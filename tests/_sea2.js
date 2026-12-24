const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({viewport:{width:1300,height:1000}});
  await pg.addInitScript(() => { let x = 777; Math.random = () => ((x = (x * 1103515245 + 12345) % 2147483648) / 2147483648); });
  pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('file:///tmp/claude-0/w/sea/concept.html');
  await pg.evaluate(() => {
    showView('TAC'); $('n').value=25; reset();
    ships.push(mkE({id:'X0',cls:'T'},SLOT_ORDER[0],cmd())); ships.push(mkE({id:'X1',cls:'FL'},SLOT_ORDER[1],cmd())); $('bs').click();
    /* ---- tenger: mélykék alap + tónusos hullámvölgyek (+ opcionális eső) ---- */
    window.mkSea = (W, H, wx, rain) => {
      const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
      let seed = 1234 + wx * 99; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      const noise = (gw, gh) => { const a = []; for (let i = 0; i < gw * gh; i++) a.push(rnd()); return (x, y) => {
        const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, s = t => t*t*(3-2*t);
        const v = (i, j) => a[((j % gh + gh) % gh) * gw + ((i % gw + gw) % gw)];
        const a0 = v(xi, yi) + (v(xi + 1, yi) - v(xi, yi)) * s(fx), a1 = v(xi, yi + 1) + (v(xi + 1, yi + 1) - v(xi, yi + 1)) * s(fx);
        return a0 + (a1 - a0) * s(fy); }; };
      const n1 = noise(64, 64), n2 = noise(64, 64), n3 = noise(64, 64);
      const wind = 0.35, ca = Math.cos(wind), sa = Math.sin(wind);
      // alapszín időjárásonként: tiszta égnél mély tengerkék, viharban szürkés-sötét
      const base = [[26,62,112],[24,57,103],[23,50,88],[22,43,72],[20,36,58]][wx];
      const amp = [0.25, 0.35, 0.55, 0.75, 0.9][wx];       // a tónus-hullámzás ereje
      const img = g.createImageData(W, H), d = img.data;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const u = x * ca + y * sa, v = -x * sa + y * ca;
        const sw = n1(u / 90, v / 26) * 0.55 + n2(u / 40, v / 12) * 0.3 + n3(u / 14, v / 6) * 0.15;
        const r = Math.sin(v / (9 - wx) + sw * 6) * 0.5 + 0.5;
        const k = ((sw - 0.5) + (r - 0.5) * 0.3) * amp;     // -0.5..0.5 körül
        const f = 1 + k * 0.9, gr = (rnd() - 0.5) * 6;       // világosít / mélyít + finom szemcse
        const i4 = (y * W + x) * 4;
        d[i4] = base[0] * f + gr; d[i4+1] = base[1] * f + gr; d[i4+2] = base[2] * f + gr; d[i4+3] = 255;
      }
      g.putImageData(img, 0, 0);
      if (rain) { // finom, ferde esőcsíkok (mint a mintajátékban)
        const nR = [0, 0, 600, 1500, 2600][wx];
        g.lineWidth = 0.7;
        for (let i = 0; i < nR; i++) {
          const x = rnd() * W, y = rnd() * H, L = 6 + rnd() * 10;
          g.strokeStyle = 'rgba(200,215,235,' + (0.08 + rnd() * 0.1) + ')';
          g.beginPath(); g.moveTo(x, y); g.lineTo(x - L * 0.35, y + L); g.stroke();
        }
      }
      return c;
    };
  });
  const shot = async (name, wx, mode) => {
    await pg.evaluate(([wx, mode]) => {
      $('wx').value = wx; const cv = $('cv');
      window.SEATEX = mode ? { c: mkSea(cv.width, cv.height, wx, mode == 2), a: 1 } : null;
      draw();
    }, [wx, mode]);
    const url = await pg.evaluate(() => $('cv').toDataURL('image/png'));
    require('fs').writeFileSync('/tmp/claude-0/w/sea/' + name + '.png', Buffer.from(url.split(',')[1], 'base64'));
  };
  for (const wx of [1, 4]) { await shot('b' + wx + '_ton', wx, 1); await shot('b' + wx + '_eso', wx, 2); }
  await b.close();
})();
