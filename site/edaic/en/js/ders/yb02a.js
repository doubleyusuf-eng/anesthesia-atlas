(function () {
  'use strict';
  const VIZ = window.VIZ;
  const GOR = () => YB02A_GORUNUM;
  const sayi = (n, basamak = 2) => n.toLocaleString('en-GB', {maximumFractionDigits:basamak});
  const hidrojen = ph => 10 ** (9 - ph);
  const ac = (t, s = 2.2) => { const k = Math.max(0, Math.min(1, t / s)); return k * k * (3 - 2 * k); };

  /* ---------- küçük çizim yardımcıları ---------- */
  const P = (S, d, st, fi = 'none', w = 1.6, op = 1, kesik) =>
    `<path d="${d}" style="fill:${S.renk(fi)};stroke:${S.renk(st)};stroke-width:${w};opacity:${op};stroke-linejoin:round;stroke-linecap:round${kesik ? ';stroke-dasharray:5 4' : ''}"/>`;
  const G = (tr, c) => `<g transform="${tr}">${c}</g>`;
  const E = (S, cx, cy, rx, ry, st, fi, w = 1.4, op = 1) =>
    `<ellipse cx="${S.f(cx)}" cy="${S.f(cy)}" rx="${rx}" ry="${ry}" style="fill:${S.renk(fi)};stroke:${S.renk(st)};stroke-width:${w};opacity:${op}"/>`;
  // Hale kenarlı kimyasal etiket: dolgulu zemin üstünde de okunur.
  const C = (S, x, y, s, renk = 'ink', a = 'middle', c = 'b k') =>
    `<g style="stroke:${S.renk('paper')};stroke-width:4px;stroke-linejoin:round;paint-order:stroke">${S.t(x, y, s, {a, c, renk})}</g>`;
  const eritrosit = (S, x, y, op = 1) => E(S, x, y, 10, 5.5, 'crit', 'crit-soft', 1.3, op) + E(S, x, y, 4, 2, 'none', 'paper', 1, .55 * op);

  /* ---------- 1. pH – H⁺ eğrisi ---------- */
  VIZ.yb02a_ph = el => SEKIL.grafik(el, {
    baslik:'Arterial pH and H⁺ concentration', vb:[610,300], vbDar:[340,290],
    x:{min:6.8, max:7.8, ad:'Arterial pH', adimlar:[6.8,7.1,7.4,7.8]},
    y:{min:0, max:160, ad:'H⁺ (nEq/L)', adimlar:[16,40,80,160]},
    param:[{id:'ph', ad:'pH', min:6.8, max:7.8, adim:0.01, deger:7.4}],
    bolgeler:() => [{x1:7.35, x2:7.45, renk:'ok-soft', ad:'normal'}],
    egriler:[{f:hidrojen, renk:'clin'}],
    ek:(S,p,X,Y) => S.cizgi([ [X(7.1),Y(hidrojen(7.1))], [X(7.5),Y(hidrojen(7.5))] ], {renk:'accent', w:2, kesik:true}) +
      C(S, X(7.47), Y(S.dar ? 96 : 100), S.dar ? '≈ linear' : '7.10–7.50 ≈ linear', 'accent', 'start'),
    noktalar:p => [{x:p.ph, y:hidrojen(p.ph)}],
    dikey:p => [{x:p.ph}],
    okuma:p => `For pH ${p.ph.toFixed(2)}, [H⁺] is about <b>${sayi(hidrojen(p.ph),1)} nEq/L</b>. The dashed line shows that the curve is almost linear between 7.10 and 7.50. [[K7 s. 2204–2205]]`
  });

  /* ---------- 2. Güçlü iyon farkı: gamblegram + Stewart değişkenleri ---------- */
  function blok(S, x, y, w, h, ad, renk, on, kesik) {
    const op = on ? 1 : .38;
    return `<rect x="${S.f(x)}" y="${S.f(y)}" width="${w}" height="${S.f(h)}" rx="2" style="fill:${S.renk(renk + '-soft')};stroke:${S.renk(renk)};stroke-width:${on ? 2 : 1.2};opacity:${op}${kesik ? ';stroke-dasharray:4 3' : ''}"/>` +
      `<g style="opacity:${on ? 1 : .55}">${S.t(x + w / 2, y + h / 2 + 5, ad, {a:'middle', c:'b k'})}</g>`;
  }
  function parantez(S, x, y1, y2, ad, on) {
    return P(S, `M${x - 6} ${y1} H${x} V${y2} H${x - 6}`, on ? 'accent' : 'muted', 'none', on ? 2.2 : 1.4, on ? 1 : .6) +
      S.t(x + 6, (y1 + y2) / 2 + 5, ad, {c:'b k', renk:on ? 'accent' : 'muted'});
  }
  function gamble(S, sel) {
    const B = 300, kat = [['Na⁺',210],['K⁺',18],['Ca²⁺',18],['Mg²⁺',18]];
    const an = [['Cl⁻',162,'s','basic'],['Lactate⁻',18,'s','basic'],['HCO₃⁻',42,'c','clin'],['A⁻',24,'a','warn'],['SIG',18,'g','crit']];
    let s = '', y = B;
    kat.forEach(([ad,h]) => { y -= h; s += blok(S, 50, y, 90, h, ad, 'basic', sel === 's'); });
    y = B;
    const yer = {};
    an.forEach(([ad,h,g,r]) => { y -= h; yer[ad] = [y, y + h]; s += blok(S, 160, y, 90, h, ad, r, g === sel || (sel === 's' && g === 'g'), g === 'g'); });
    s += parantez(S, 262, yer['HCO₃⁻'][1], yer['A⁻'][0], 'SIDe', sel !== 's');
    s += parantez(S, 262, yer.SIG[1] - 1, yer.SIG[0], 'SIG', sel === 's');
    s += parantez(S, 316, yer['HCO₃⁻'][1], yer.SIG[0], 'SIDa', sel === 's');
    s += S.t(95, 322, 'Cations', {a:'middle', c:'b k'}) + S.t(205, 322, 'Anions', {a:'middle', c:'b k'});
    return s;
  }
  function stewart(S, sel, t) {
    const dug = [['s','SID',28],['c','PaCO₂',95],['a','Aᴛᴏᴛ',162]];
    let s = '';
    dug.forEach(([d,ad,y]) => {
      const on = d === sel, hedef = [216, 95 + (y - 95) * .35];
      s += S.ok([ [104,y], hedef ], {renk:on ? 'clin' : 'muted', w:on ? 2.6 : 1.4, soluk:!on});
      if (on) s += S.akis([ [104,y], hedef ], t, {renk:'clin', n:3, r:3.6, hiz:.45});
      s += S.rozet(60, y, ad, {w:86, dolgu:on ? 'clin-soft' : 'paper', renk:on ? 'clin' : 'line'});
    });
    s += S.daire(252, 95, 33, {renk:'accent', dolgu:'accent-soft', w:2}) + S.t(252, 101, 'H⁺', {a:'middle', c:'b'}) +
      S.t(252, 146, 'dependent variable', {a:'middle', c:'k m'}) + S.t(252, 168, 'H₂O ⇌ H⁺ + OH⁻', {a:'middle', c:'k'});
    const den = {s:'Na⁺ + K⁺ + Ca²⁺ + Mg²⁺ − Cl⁻ − lactate⁻', c:'CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻', a:'Aᴛᴏᴛ = HA + A⁻ (phosphate, protein)'}[sel];
    return s + S.t(170, 198, den, {a:'middle', c:'b k', renk:'clin'});
  }
  VIZ.yb02a_iyon = el => SEKIL.sahne(el, {
    baslik:'Strong ion difference and the three independent variables', vb:[640,332], vbDar:[360,545], hareket:true,
    secenek:{id:'d', ad:'Independent variable', liste:[{d:'s',ad:'Strong ions'},{d:'c',ad:'CO₂'},{d:'a',ad:'Weak acids'}]},
    ciz:(S,t,p) => gamble(S, p.d) + G(S.dar ? 'translate(10 336)' : 'translate(290 56)', stewart(S, p.d, t)),
    metin:p => GOR().iyon[{s:0,c:1,a:2}[p.d]].metin
  });

  /* ---------- 3. Basit bozuklukların tanısı: dallanan algoritma ---------- */
  const YAPRAK = [
    ['primary HCO₃⁻ ↓','Metabolic acidosis','response: PaCO₂ ↓'],
    ['primary PaCO₂ ↑','Respiratory acidosis','response: HCO₃⁻ ↑'],
    ['primary PaCO₂ ↓','Respiratory alkalosis','response: HCO₃⁻ ↓'],
    ['primary HCO₃⁻ ↑','Metabolic alkalosis','response: PaCO₂ ↑']
  ];
  function karo(S, cx, cy, w, h, satir, on) {
    return P(S, `M${cx} ${cy - h / 2} L${cx + w / 2} ${cy} L${cx} ${cy + h / 2} L${cx - w / 2} ${cy} Z`, on ? 'accent' : 'line', on ? 'accent-soft' : 'paper', on ? 2.2 : 1.4) +
      S.t(cx, cy - (satir.length - 1) * 8 + 5, satir, {a:'middle', c:'b k', lh:16});
  }
  function yaprak(S, cx, y, w, h, i, on) {
    const [a,b,c] = YAPRAK[i];
    return S.kutu(cx - w / 2, y, w, h, {renk:on ? 'clin' : 'line', dolgu:on ? 'clin-soft' : 'paper', r:12, w:on ? 2.2 : 1.4}) +
      S.t(cx, y + 20, a, {a:'middle', c:'k m'}) + S.t(cx, y + 41, b, {a:'middle', c:'b k', renk:on ? 'ink' : 'ink'}) + S.t(cx, y + 60, c, {a:'middle', c:'k'});
  }
  const kenar = (S, pts, on, t) => S.ok(pts, {renk:on ? 'clin' : 'muted', w:on ? 2.6 : 1.4, soluk:!on}) + (on ? S.akis(pts, t, {renk:'clin', n:2, r:3.4, hiz:.4}) : '');
  function tani(S, i, t) {
    const sol = i < 2;
    let s = '';
    if (!S.dar) {
      const lx = [85,240,400,555];
      s += kenar(S, [ [235,36],[165,36],[165,92] ], sol, t) + kenar(S, [ [405,36],[475,36],[475,92] ], !sol, t);
      s += S.t(200, 28, 'pH < 7,35', {a:'middle', c:'b k', renk:sol ? 'clin' : 'muted'}) + S.t(440, 28, 'pH > 7,45', {a:'middle', c:'b k', renk:!sol ? 'clin' : 'muted'});
      lx.forEach((x, j) => { const px = j < 2 ? 165 : 475; s += kenar(S, [ [px,151],[px,166],[x,166],[x,180] ], j === i, t); });
      s += karo(S, 320, 36, 170, 58, ['Arterial','pH?'], true) + karo(S, 165, 122, 160, 58, ['Acidaemia','primary?'], sol) + karo(S, 475, 122, 160, 58, ['Alkalaemia','primary?'], !sol);
      lx.forEach((x, j) => { s += yaprak(S, x, 182, 146, 70, j, j === i); });
      return s;
    }
    s += kenar(S, [ [105,34],[96,34],[96,94] ], sol, t) + kenar(S, [ [255,34],[264,34],[264,94] ], !sol, t);
    s += S.t(40, 26, '< 7,35', {a:'middle', c:'b k', renk:sol ? 'clin' : 'muted'}) + S.t(320, 26, '> 7,45', {a:'middle', c:'b k', renk:!sol ? 'clin' : 'muted'});
    s += kenar(S, [ [96,150],[96,172] ], i === 0, t) + kenar(S, [ [21,122],[5,122],[5,292],[16,292] ], i === 1, t);
    s += kenar(S, [ [264,150],[264,172] ], i === 2, t) + kenar(S, [ [339,122],[355,122],[355,292],[344,292] ], i === 3, t);
    s += karo(S, 180, 34, 150, 56, ['Arterial','pH?'], true) + karo(S, 96, 122, 150, 56, ['Acidaemia','primary?'], sol) + karo(S, 264, 122, 150, 56, ['Alkalaemia','primary?'], !sol);
    s += yaprak(S, 96, 174, 160, 72, 0, i === 0) + yaprak(S, 96, 256, 160, 72, 1, i === 1) + yaprak(S, 264, 174, 160, 72, 2, i === 2) + yaprak(S, 264, 256, 160, 72, 3, i === 3);
    return s;
  }
  VIZ.yb02a_tani = el => SEKIL.sahne(el, {
    baslik:'Diagnostic flow for a simple acid–base disorder', vb:[640,262], vbDar:[360,338], hareket:true,
    secenek:{id:'d', ad:'Blood gas pattern', liste:GOR().tani.map((g,i) => ({d:String(i), ad:g.ad}))},
    ciz:(S,t,p) => tani(S, +p.d, t),
    metin:p => GOR().tani[+p.d].metin
  });

  /* ---------- 4. Tamponların zamanlaması: bölmeler + logaritmik zaman ekseni ---------- */
  const ZD = {
    gen:{cap:[24,96], ara:[96,300], hucre:[385,105,72,80], kemik:[478,28,148,156], ust:22, alt:188, ex:[44,600], ey:240, vb:[640,292]},
    dar:{cap:[10,62], ara:[62,168], hucre:[264,56,84,46], kemik:[178,116,172,84], ust:12, alt:200, ex:[24,336], ey:252, vb:[360,302]}
  };
  const logx = (L, dk) => L.ex[0] + (L.ex[1] - L.ex[0]) * Math.log10(1 + dk) / Math.log10(7201);
  function kemik(S, x, y, w, h, on) {
    let s = P(S, `M${x + 10} ${y} H${x + w - 10} Q${x + w} ${y} ${x + w} ${y + 12} V${y + h - 12} Q${x + w} ${y + h} ${x + w - 10} ${y + h} H${x + 10} Q${x} ${y + h} ${x} ${y + h - 12} V${y + 12} Q${x} ${y} ${x + 10} ${y} Z`, 'muted', 'line', on ? 2 : 1.3, on ? 1 : .55);
    const delik = [[.18,.25,.09,.12],[.45,.2,.12,.1],[.75,.3,.1,.14],[.3,.6,.13,.11],[.62,.62,.1,.13],[.85,.72,.07,.1],[.12,.8,.07,.09]];
    delik.forEach(([a,b,rx,ry]) => { s += E(S, x + a * w, y + b * h, rx * w, ry * h, 'muted', 'paper', 1, on ? 1 : .55); });
    return s;
  }
  function bolmeler(S, L, i) {
    const [c0,c1] = L.cap, [a0,a1] = L.ara, [hx,hy,hrx,hry] = L.hucre, [kx,ky,kw,kh] = L.kemik;
    const cm = (c0 + c1) / 2, op = k => i === k ? 1 : .55;
    let s = `<rect x="${a0}" y="${L.ust}" width="${a1 - a0}" height="${L.alt - L.ust}" style="fill:${S.renk('warn-soft')};opacity:${.55 * op(1) + .15}"/>`;
    for (let y = L.ust + 18; y < L.alt - 8; y += 26) s += P(S, `M${a0 + 8} ${y} q12 -7 24 0` + ' t24 0'.repeat(Math.max(0, Math.floor((a1 - a0 - 16) / 24) - 1)), 'warn', 'none', 1.1, .45 * op(1));
    s += `<rect x="${c0}" y="${L.ust}" width="${c1 - c0}" height="${L.alt - L.ust}" style="fill:${S.renk('crit-soft')};opacity:${.75 * op(0)}"/>` +
      P(S, `M${c0} ${L.ust} V${L.alt} M${c1} ${L.ust} V${L.alt}`, 'crit', 'none', 2.4, op(0));
    for (let y = L.ust + 22, k = 0; y < L.alt - 6; y += 34, k++) s += eritrosit(S, cm + (k % 2 ? 7 : -7), y, op(0));
    s += P(S, `M${hx - hrx} ${hy} C${hx - hrx} ${hy - hry * 1.05} ${hx + hrx * .6} ${hy - hry * 1.1} ${hx + hrx} ${hy - hry * .25} C${hx + hrx * 1.05} ${hy + hry * .6} ${hx + hrx * .3} ${hy + hry} ${hx - hrx * .2} ${hy + hry} C${hx - hrx * .8} ${hy + hry} ${hx - hrx} ${hy + hry * .5} ${hx - hrx} ${hy} Z`, 'basic', 'basic-soft', i === 2 ? 2 : 1.4, op(2)) +
      E(S, hx + hrx * .15, hy - hry * .12, hrx * .32, hry * .34, 'basic', 'paper', 1.3, op(2)) + E(S, hx + hrx * .2, hy - hry * .1, 4, 4, 'none', 'basic', 1, op(2));
    s += kemik(S, kx, ky, kw, kh, i === 2);
    const yz = S.dar ? L.alt + 18 : L.alt + 20;
    s += S.t(cm, yz, 'Plasma', {a:'middle', c:'b k'}) + S.t((a0 + a1) / 2, yz, 'Interstitium', {a:'middle', c:'b k'}) +
      C(S, hx - hrx * .15, hy + hry * .72, 'Intracellular', 'ink') + C(S, kx + kw / 2, ky + kh - 10, 'Bone', 'ink');
    // logaritmik zaman ekseni
    const [x0,x1] = L.ex, ey = L.ey;
    s += P(S, `M${x0} ${ey} H${x1}`, 'ink', 'none', 1.6);
    const bx = logx(L, 1080);
    s += `<rect x="${S.f(bx)}" y="${ey - 7}" width="${S.f(x1 - bx)}" height="14" rx="7" style="fill:${S.renk('ok-soft')};stroke:${S.renk('ok')};stroke-width:1;opacity:.8"/>` +
      S.t((bx + x1) / 2, ey - 13, 'kidney', {a:'middle', c:'k', renk:'ok'});
    const cent = [[0,'immediate','start'],[17.5,'15–20 dk','middle'],[180,'2–4 sa','middle'],[1080,'12–24 sa','middle'],[7200,'5 days','end']];
    cent.forEach(([dk,ad,a], k) => {
      const x = logx(L, dk);
      s += P(S, `M${x} ${ey - 5} V${ey + 5}`, 'ink', 'none', 1.4) + S.t(x, ey + 21 + (S.dar && k % 2 ? 17 : 0), ad, {a, c:'k m'});
    });
    return s;
  }
  function zamanAkis(S, L, i, t) {
    const [c0,c1] = L.cap, [a0,a1] = L.ara, [hx,hy,hrx] = L.hucre, [kx,ky,kw,kh] = L.kemik, cm = (c0 + c1) / 2;
    let s = '';
    if (i === 0) s += S.akis([ [cm,L.ust - 6],[cm,L.alt] ], t, {renk:'crit', n:6, r:4, hiz:.35});
    if (i === 1) [.25,.5,.75].forEach((u,k) => { const y = L.ust + (L.alt - L.ust) * u; s += S.akis([ [cm,y],[a1 - 18,y + (k - 1) * 8] ], t + k * .3, {renk:'crit', n:3, r:4, hiz:.3}); });
    if (i === 2) {
      const giris = [hx - hrx + 4, hy];
      s += S.akis([ [a0 + 40,hy + 6], giris ], t, {renk:'crit', n:3, r:4, hiz:.35}) +
        S.akis([ [hx - hrx + 20, hy - 18], [a1 - 30, hy - 26] ], t, {renk:'warn', n:2, r:4, hiz:.3}) +
        S.akis([ [a0 + 60, ky + kh * .55], [kx + 6, ky + kh * .55] ], t, {renk:'crit', n:3, r:4, hiz:.35}) +
        S.akis([ [kx + 10, ky + kh * .3], [a1 - 26, ky + kh * .25] ], t, {renk:'ok', n:2, r:4, hiz:.3}) +
        C(S, (a0 + a1) / 2 + (S.dar ? 10 : 30), hy - 32, 'K⁺ leaves', 'warn') + C(S, (a0 + a1) / 2 + (S.dar ? 0 : 30), ky + kh * .25 - 10, 'Na⁺ · Ca²⁺', 'ok');
    }
    const dk = [0,17.5,180][i], x = logx(L, dk), ad = ['Plasma HCO₃⁻ · Hb','Interstitial HCO₃⁻','Proteins · bone'][i];
    s += S.daire(x, L.ey, 8, {renk:'paper', dolgu:'crit', w:2}) + C(S, x, L.ey - 16, ad, 'crit', i === 0 ? 'start' : 'middle');
    return s;
  }
  VIZ.yb02a_zaman = el => SEKIL.adim(el, {
    baslik:'Distribution of the acid load among the compartments', vb:ZD.gen.vb, vbDar:ZD.dar.vb, hareket:true, oto:false,
    ortak:(S,i) => bolmeler(S, S.dar ? ZD.dar : ZD.gen, i),
    adimlar:GOR().zaman.map((g,i) => ({ad:g.ad, metin:g.metin, ciz:(S,t) => zamanAkis(S, S.dar ? ZD.dar : ZD.gen, i, t)}))
  });

  /* ---------- 5. HCl ve CO₂ yükü: kapiller–alveol modeli + ölçülen değerler ---------- */
  const YUK = {
    '0':{pa:40, hc:24, h:40, ph:'7,40', hc_s:'24', den:'24 × 40 / 24 = 40 nEq/L · pH 7,40', tep:'CO₂ + H₂O ⇌ H⁺ + HCO₃⁻'},
    '1':{pa:40, hc:21, h:45.7, ph:'7,34', hc_s:'21', den:'24 × 40 / 21 = 45,7 nEq/L · pH 7,34', tep:'H⁺ + HCO₃⁻ → H₂O + CO₂ ↑'},
    '2':{pa:80, hc:24.00004, h:80, ph:'7,10', hc_s:'24,00004', den:'24 × 80 / 24 = 80 nEq/L · pH 7,10', tep:'CO₂ + H₂O → H⁺ + HCO₃⁻ (1:1)'}
  };
  function reaksiyon(S, d, t) {
    let s = P(S, 'M112 66 C82 66 70 34 98 20 C116 4 156 2 178 10 C204 0 248 6 252 30 C272 46 252 68 228 66 Z', 'basic', 'basic-soft', 1.6) +
      S.t(176, 42, 'Alveolus', {a:'middle', c:'k m'});
    s += `<rect x="10" y="80" width="320" height="60" style="fill:${S.renk('crit-soft')};opacity:.7"/>` + P(S, 'M10 80 H330 M10 140 H330', 'crit', 'none', 2.2) +
      S.t(14, 158, 'Capillary blood', {c:'k m'});
    const nHc = d === '1' ? 7 : 8;
    for (let k = 0; k < nHc; k++) {
      const x = 22 + ((k * 39 + t * 14) % 300), y = 98 + (k % 2) * 22;
      s += S.daire(x, y, 5.5, {renk:'paper', dolgu:'basic', w:1.2});
    }
    if (d === '0') {
      s += S.akis([ [176,92],[176,50] ], t, {renk:'muted', n:2, r:4.5, hiz:.3}) + S.akis([ [196,50],[196,92] ], t, {renk:'muted', n:2, r:4.5, hiz:.3});
      [60,250].forEach((x,k) => { s += S.daire(x + ((t * 10) % 40), 110 + k * 6, 4.5, {renk:'paper', dolgu:'crit', w:1.2}); });
    } else if (d === '1') {
      s += S.akis([ [10,110],[170,110] ], t, {renk:'crit', n:4, r:4.5, hiz:.4}) +
        S.akis([ [176,110],[176,40],[214,4] ], t, {renk:'muted', n:3, r:4.5, hiz:.35}) +
        S.ok([ [222,14],[248,-4] ], {renk:'muted', w:2}) + S.t(260, 4, 'exhaled', {c:'k m'});
    } else {
      for (let k = 0; k < 6; k++) s += S.daire(118 + k * 22, 30 + (k % 2) * 16, 4.5, {renk:'paper', dolgu:'muted', w:1.2});
      s += S.akis([ [150,56],[150,104] ], t, {renk:'muted', n:3, r:4.5, hiz:.3}) + S.akis([ [210,56],[210,104] ], t + .5, {renk:'muted', n:3, r:4.5, hiz:.3});
      for (let k = 0; k < 4; k++) s += S.daire(40 + ((k * 75 + t * 10) % 280), 118 - (k % 2) * 14, 4.5, {renk:'paper', dolgu:'crit', w:1.2});
      s += S.rozet(292, 40, 'CO₂ accumulates', {w:96, dolgu:'warn-soft', renk:'warn'});
    }
    s += S.t(170, 182, YUK[d].tep, {a:'middle', c:'b k'});
    [['H⁺','crit',60],['HCO₃⁻','basic',150],['CO₂','muted',250]].forEach(([ad,r,x]) => {
      s += S.daire(x - 14, 203, 5, {renk:'paper', dolgu:r, w:1.2}) + S.t(x - 4, 208, ad, {c:'k'});
    });
    return s;
  }
  function gostergeler(S, d, t) {
    const b = YUK['0'], v = YUK[d], k = d === '0' ? 1 : ac(t);
    const kol = [['PaCO₂','mmHg',b.pa,v.pa,90,'basic',String(v.pa)],['HCO₃⁻','mEq/L',b.hc,v.hc,30,'clin',v.hc_s],['H⁺','nEq/L',b.h,v.h,90,'crit',sayi(v.h,1)]];
    let s = '';
    kol.forEach(([ad,birim,b0,b1,mx,r,yazi], j) => {
      const x = 45 + j * 90, y0 = 34, H = 140, deger = S.lerp(b0, b1, k), h = H * deger / mx;
      s += `<rect x="${x - 20}" y="${y0}" width="40" height="${H}" rx="6" style="fill:${S.renk('paper')};stroke:${S.renk('line')};stroke-width:1.4"/>` +
        `<rect x="${x - 20}" y="${S.f(y0 + H - h)}" width="40" height="${S.f(h)}" rx="6" style="fill:${S.renk(r + '-soft')};stroke:${S.renk(r)};stroke-width:1.6"/>` +
        P(S, `M${x - 26} ${S.f(y0 + H - H * b0 / mx)} H${x + 26}`, 'ink', 'none', 1.3, .8, true) +
        S.t(x, 24, yazi, {a:'middle', c:'b k'}) + S.t(x, 196, ad, {a:'middle', c:'b k'}) + S.t(x, 213, birim, {a:'middle', c:'k m'});
    });
    return s + S.t(135, 238, v.den, {a:'middle', c:'b k', renk:'clin'});
  }
  VIZ.yb02a_yuk = el => SEKIL.sahne(el, {
    baslik:'Comparison of an HCl load and a CO₂ load', vb:[640,252], vbDar:[360,482], hareket:true,
    secenek:{id:'d', ad:'Experiment', liste:GOR().yuk.map((g,i) => ({d:String(i), ad:g.ad}))},
    ciz:(S,t,p) => G(S.dar ? 'translate(10 10)' : 'translate(0 18)', reaksiyon(S, p.d, t)) + G(S.dar ? 'translate(45 240)' : 'translate(360 6)', gostergeler(S, p.d, t)),
    metin:p => GOR().yuk[+p.d].metin
  });

  /* ---------- 6. Metabolik bozuklukta beklenen PaCO₂ bandı ---------- */
  const alt = x => x < 24 ? 40 - 1.5 * (24 - x) : 40 + .25 * (x - 24);
  const ust = x => x < 24 ? 40 - (24 - x) : 40 + (x - 24);
  VIZ.yb02a_solunum = el => SEKIL.grafik(el, {
    baslik:'Expected PaCO₂ for a given plasma HCO₃⁻', vb:[610,320], vbDar:[350,320],
    x:{min:10, max:38, ad:'Plasma HCO₃⁻ (mEq/L)', adimlar:[10,17,24,31,38]},
    y:{min:15, max:60, ad:'PaCO₂ (mmHg)', adimlar:[20,30,40,55]},
    param:[{id:'h', ad:'Plasma HCO₃⁻', min:10.5, max:37.5, adim:0.5, deger:21, birim:'mEq/L'}],
    egriler:[{f:ust, renk:'clin', w:2.4}, {f:alt, renk:'clin', w:2.4, kesik:true}],
    yatay:() => [{y:55, ad:'≈ 55 mmHg upper limit', renk:'warn'}],
    ek:(S,p,X,Y) => {
      const ptsU = [], ptsA = [];
      for (let x = 10; x <= 38.001; x += .5) { ptsU.push([X(x), Y(ust(x))]); ptsA.push([X(x), Y(alt(x))]); }
      const d = 'M' + ptsU.concat(ptsA.reverse()).map(q => S.f(q[0]) + ' ' + S.f(q[1])).join('L') + 'Z';
      return `<path d="${d}" style="fill:${S.renk('clin-soft')};opacity:.75;stroke:none"/>` +
        S.daire(X(10.5), Y(24), 5, {renk:'paper', dolgu:'warn', w:1.6}) + C(S, X(10.5) + 9, Y(24) - 9, 'example: 24', 'warn', 'start') +
        S.t(X(24) + 5, Y(15) - 8, '24 / 40', {c:'k m'});
    },
    noktalar:p => [{x:p.h, y:alt(p.h), renk:'clin'}, {x:p.h, y:ust(p.h), renk:'clin'}],
    dikey:p => [{x:p.h}],
    okuma:p => {
      const az = p.h < 24, fark = Math.abs(24 - p.h), a = Math.min(alt(p.h), ust(p.h)), u = Math.max(alt(p.h), ust(p.h));
      if (!fark) return 'The baseline values are taken as 24 mEq/L and 40 mmHg. [[K7 s. 2213]]';
      return `HCO₃⁻ is ${sayi(p.h)} mEq/L (a ${sayi(fark)} mEq/L ${az ? 'azalma' : 'rise'} from 24). Expected PaCO₂ is approximately <b>${sayi(a)}–${sayi(u)} mmHg</b>. ` +
        (az ? 'The slope is a fall of 1–1.5 mmHg for each 1 mEq/L. [[K7 s. 2214]]' : 'The slope is a rise of 0.25–1 mmHg for each 1 mEq/L; because hypoxaemia limits the response, PaCO₂ does not usually exceed 55 mmHg. [[K7 s. 2215]]') + ' [[K7 s. 2213]]';
    }
  });

  /* ---------- 7–8. Tübül hücresi kesiti: lümen · fırçamsı kenar · hücre · peritübüler kapiller ---------- */
  function tubul(S, ust) {
    let s = `<rect x="8" y="22" width="86" height="280" style="fill:${S.renk('warn-soft')};opacity:.65"/>` + P(S, 'M8 22 V302', 'muted', 'none', 1.2, .7, true);
    for (let y = 36; y <= 292; y += 13) s += P(S, `M112 ${y} H101 a4 4 0 0 1 0 -8 H112`, 'basic', 'basic-soft', 1);
    s += P(S, 'M112 26 H252 Q262 26 262 36 V286 Q262 296 252 296 H112 Z', 'basic', 'basic-soft', 1.8) +
      P(S, 'M108 26 H116 M108 296 H116', 'ink', 'none', 4);
    s += `<rect x="284" y="22" width="68" height="280" style="fill:${S.renk('crit-soft')};opacity:.7"/>` + P(S, 'M284 22 V302 M352 22 V302', 'crit', 'none', 2.2);
    [44,82,184,222,268].forEach((y,k) => { s += eritrosit(S, 318 + (k % 2 ? 9 : -9), y); });
    s += S.t(50, 15, 'Lumen', {a:'middle', c:'b k'}) + S.t(187, 15, ust, {a:'middle', c:'b k'}) + S.t(318, 15, 'Blood', {a:'middle', c:'b k'}) +
      S.ok([ [40,302],[40,322] ], {renk:'muted', w:1.8}) + S.t(52, 322, 'Urine', {c:'k m'});
    return s;
  }
  // Hücre içi karbonik anhidraz tepkimesi: H⁺ lümene, HCO₃⁻ kana
  function hucreTepkime(S, t, yeni) {
    return C(S, 200, 226, 'CO₂ + H₂O') + S.ok([ [200,210],[200,190] ], {renk:'ink', w:1.6}) + S.t(214, 205, 'KA', {c:'k m'}) +
      C(S, 200, 180, 'H₂CO₃') + S.ok([ [186,166],[164,146] ], {renk:'crit', w:1.6}) + S.ok([ [214,166],[234,146] ], {renk:'basic', w:1.6}) +
      C(S, 154, 140, 'H⁺', 'crit') + C(S, 240, 140, 'HCO₃⁻', 'basic') +
      S.ok([ [262,128],[296,128] ], {renk:'basic', w:2}) + S.akis([ [244,128],[318,128],[318,300] ], t, {renk:'basic', n:4, r:4, hiz:.3}) +
      C(S, 318, 156, 'HCO₃⁻', 'basic') + (yeni ? C(S, 318, 174, 'new', 'clin') : '');
  }
  const tasiyici = S => `<rect x="104" y="92" width="16" height="44" rx="8" style="fill:${S.renk('clin-soft')};stroke:${S.renk('clin')};stroke-width:1.6"/>`;
  function hSalgi(S, t, na) {
    return tasiyici(S) + S.ok([ [140,124],[66,124],[44,148] ], {renk:'crit', w:2}) + S.akis([ [140,124],[66,124],[44,148] ], t, {renk:'crit', n:3, r:3.6, hiz:.4}) +
      (na ? S.ok([ [70,102],[150,102] ], {renk:'ok', w:2}) + C(S, 58, 107, 'Na⁺', 'ok') : '');
  }
  function bobrekCiz(S, i, t) {
    let s = tubul(S, 'Tubular cell') + hucreTepkime(S, t, i > 0) + hSalgi(S, t, i < 2);
    if (i === 0) {
      s += S.ok([ [38,26],[38,48] ], {renk:'basic', w:1.6}) + C(S, 38, 66, 'HCO₃⁻', 'basic') + S.ok([ [38,74],[38,156] ], {renk:'basic', w:1.6}) +
        C(S, 40, 178, 'H₂CO₃') + S.ok([ [40,186],[40,204] ], {renk:'ink', w:1.6}) + S.t(56, 200, 'KA', {c:'k m'}) +
        C(S, 48, 226, 'CO₂ + H₂O') + S.ok([ [88,221],[154,221] ], {renk:'muted', w:2}) + S.akis([ [84,221],[156,221] ], t, {renk:'muted', n:2, r:4, hiz:.35});
    } else if (i === 1) {
      s += S.ok([ [38,26],[38,48] ], {renk:'basic', w:1.6}) + C(S, 38, 66, 'HPO₄²⁻', 'basic') + S.ok([ [38,74],[38,156] ], {renk:'basic', w:1.6}) +
        C(S, 42, 178, 'H₂PO₄⁻', 'crit') + S.ok([ [40,188],[40,296] ], {renk:'crit', w:1.8}) + S.akis([ [40,188],[40,300] ], t, {renk:'crit', n:3, r:4, hiz:.3});
    } else {
      s += E(S, 205, 268, 46, 17, 'warn', 'warn-soft', 1.6) + P(S, 'M168 268 l8 -9 l8 16 l8 -16 l8 16 l8 -16 l8 16 l8 -16 l8 16 l8 -9', 'warn', 'none', 1, .55) +
        C(S, 205, 273, 'Glutamine') + S.ok([ [160,262],[120,244],[70,236] ], {renk:'ok', w:2}) + S.akis([ [160,262],[120,244],[66,236] ], t, {renk:'ok', n:3, r:3.8, hiz:.35}) +
        C(S, 132, 240, 'NH₃', 'ok') + S.ok([ [44,156],[42,246] ], {renk:'crit', w:1.6}) + C(S, 40, 266, 'NH₄⁺', 'crit') +
        S.akis([ [40,272],[40,300] ], t, {renk:'crit', n:2, r:4, hiz:.3}) + P(S, 'M62 284 H96', 'crit', 'none', 1.6, .8, true) + C(S, 80, 290, '✕', 'crit');
    }
    return s;
  }
  function bobrekPanel(S, i) {
    const sat = ['HCO₃⁻ → HCO₃⁻ reclaimed','HPO₄²⁻ → H₂PO₄⁻ · new HCO₃⁻','NH₃ → NH₄⁺ · new HCO₃⁻'];
    const not = ['Proximal 80–90% · distal 10–20%','pK 6.8 · exhausted at urine pH 4.4','Acidaemia increases NH₃ production'];
    let s = S.t(0, 14, 'Acceptor of H⁺ in the lumen', {c:'b k'});
    sat.forEach((a,k) => {
      const y = 42 + k * 32, on = k === i;
      s += `<rect x="-4" y="${y - 19}" width="254" height="28" rx="8" style="fill:${S.renk(on ? 'clin-soft' : 'paper')};stroke:${S.renk(on ? 'clin' : 'line')};stroke-width:${on ? 1.8 : 1}"/>` +
        S.t(8, y, (k + 1) + '. ' + a, {c:on ? 'b k' : 'k', renk:on ? 'ink' : 'muted'});
    });
    return s + S.t(0, 146, not[i], {c:'k', renk:'clin'});
  }
  VIZ.yb02a_bobrek = el => SEKIL.adim(el, {
    baslik:'Proton secretion by the tubular cell and proton acceptors in the lumen', vb:[640,340], vbDar:[360,505], hareket:true, oto:false,
    adimlar:GOR().bobrek.map((g,i) => ({ad:g.ad, metin:g.metin, ciz:(S,t) => G(S.dar ? 'translate(0 8)' : 'translate(8 8)', bobrekCiz(S, i, t)) + G(S.dar ? 'translate(52 350)' : 'translate(388 100)', bobrekPanel(S, i))}))
  });

  function alkaliCiz(S, d, t) {
    let s = tubul(S, d === '2' ? 'Distal tubular cell' : 'Proximal tubular cell');
    if (d === '0') {
      s += S.ok([ [38,26],[38,48] ], {renk:'basic', w:1.6}) + C(S, 40, 66, 'HCO₃⁻ ↑', 'basic') +
        S.ok([ [38,76],[38,296] ], {renk:'basic', w:2.4}) + S.akis([ [38,76],[38,300] ], t, {renk:'basic', n:8, r:4.2, hiz:.3}) +
        tasiyici(S) + S.ok([ [70,114],[150,114] ], {renk:'basic', w:1.4, soluk:true}) + C(S, 200, 160, 'rapidly', 'muted') + C(S, 200, 180, 'can be excreted', 'muted');
    } else {
      s += hucreTepkime(S, t, true) + hSalgi(S, t, d === '1');
      if (d === '1') {
        s += S.ok([ [70,80],[150,80] ], {renk:'basic', w:1.4, soluk:true}) + C(S, 58, 85, 'Cl⁻', 'muted') +
          C(S, 52, 200, 'Cl⁻ < 10', 'warn') + C(S, 52, 218, 'mEq/L', 'warn') + C(S, 318, 206, 'Volume ↓', 'crit');
      } else {
        s += `<rect x="104" y="58" width="16" height="22" rx="5" style="fill:${S.renk('ok-soft')};stroke:${S.renk('ok')};stroke-width:1.6"/>` +
          S.ok([ [70,69],[150,69] ], {renk:'ok', w:2}) + C(S, 58, 74, 'Na⁺', 'ok') + S.t(130, 150, 'ATP', {c:'k m'});
        const hex = (x, y) => P(S, `M${x - 8} ${y} l4 -7 h8 l4 7 l-4 7 h-8 Z`, 'clin', 'clin-soft', 1.6);
        const q = S.boyunca([ [330,60],[226,60] ], (t * .25) % 1);
        s += hex(q[0], q[1]) + E(S, 214, 60, 13, 9, 'clin', 'paper', 1.6) + C(S, 214, 44, 'Aldosterone', 'clin');
      }
    }
    return s;
  }
  function alkaliPanel(S, d) {
    const sev = {'0':[.5,.85,.55], '1':[.85,.15,.12], '2':[.85,.15,.55]}[d];
    let s = S.t(0, 14, 'Result (schematic)', {c:'b k'});
    ['Blood HCO₃⁻','Urine HCO₃⁻','Urine Cl⁻'].forEach((ad,k) => {
      const y = 50 + k * 40, r = ['clin','basic','warn'][k];
      s += S.t(0, y + 5, ad, {c:'b k'}) + `<rect x="110" y="${y - 7}" width="140" height="14" rx="7" style="fill:${S.renk('paper')};stroke:${S.renk('line')};stroke-width:1.2"/>` +
        `<rect x="110" y="${y - 7}" width="${S.f(140 * sev[k])}" height="14" rx="7" style="fill:${S.renk(r + '-soft')};stroke:${S.renk(r)};stroke-width:1.4"/>`;
    });
    s += P(S, 'M152 126 V148', 'warn', 'none', 2) + S.t(152, 166, '10 mEq/L', {a:'middle', c:'k', renk:'warn'});
    return s;
  }
  VIZ.yb02a_alkali = el => SEKIL.sahne(el, {
    baslik:'Conditions in which bicarbonate is excreted and conserved', vb:[640,340], vbDar:[360,520], hareket:true,
    secenek:{id:'d', ad:'Condition', liste:GOR().alkali.map((g,i) => ({d:String(i), ad:g.ad}))},
    ciz:(S,t,p) => G(S.dar ? 'translate(0 8)' : 'translate(8 8)', alkaliCiz(S, p.d, t)) + G(S.dar ? 'translate(52 346)' : 'translate(388 92)', alkaliPanel(S, p.d)),
    metin:p => GOR().alkali[+p.d].metin
  });

  /* ---------- 9. Baz fazlası: standart koşullarda titrasyon ---------- */
  function titrasyon(S, be, t) {
    const baz = be < 0, mik = Math.abs(be), k = mik ? ac(t, 3) : 1, r = baz ? 'basic' : 'warn';
    let s = S.t(66, 16, 'Standard conditions', {a:'middle', c:'b k'}) +
      S.rozet(66, 42, '37 °C', {w:124, dolgu:'paper', renk:'line'}) + S.rozet(66, 76, 'SO₂ 100%', {w:124, dolgu:'paper', renk:'line'}) +
      S.rozet(66, 110, 'PaCO₂ 40 mmHg', {w:124, dolgu:'paper', renk:'line'}) + S.rozet(66, 150, 'Hb is measured', {w:124, dolgu:'warn-soft', renk:'warn'});
    // büret
    const bos = mik ? 22 + 100 * (mik / 15) * k : 22;
    s += `<rect x="168" y="${S.f(bos)}" width="16" height="${S.f(150 - bos)}" style="fill:${S.renk(mik ? r + '-soft' : 'paper')}"/>` +
      `<rect x="166" y="10" width="20" height="142" rx="4" style="fill:none;stroke:${S.renk('muted')};stroke-width:1.8"/>`;
    for (let y = 24; y <= 140; y += 12) s += P(S, `M166 ${y} h${y % 36 === 0 ? 9 : 5}`, 'muted', 'none', 1);
    s += P(S, 'M171 152 L176 172 L181 152', 'muted', 'paper', 1.6) + `<rect x="158" y="156" width="36" height="8" rx="3" style="fill:${S.renk('line')};stroke:${S.renk('muted')};stroke-width:1.2"/>` +
      S.t(196, 34, mik ? (baz ? 'base' : 'acid') : '—', {c:'b k', renk:mik ? r : 'muted'});
    if (mik && k < 1) s += S.akis([ [176,176],[176,232] ], t, {renk:r, n:2, r:4, hiz:.9});
    // beher ve kan örneği
    s += P(S, 'M120 228 H232 V282 Q232 292 222 292 H130 Q120 292 120 282 Z', 'none', 'crit-soft', 0) +
      P(S, 'M116 198 V284 Q116 296 128 296 H224 Q236 296 236 284 V198', 'muted', 'none', 2) + C(S, 176, 268, 'Blood sample');
    // pH ölçeği
    const yph = 150 - Math.max(-110, Math.min(110, be * 6.5)) * (1 - k);
    s += `<rect x="282" y="36" width="16" height="114" rx="4" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:1"/>` +
      `<rect x="282" y="150" width="16" height="114" rx="4" style="fill:${S.renk('crit-soft')};stroke:${S.renk('crit')};stroke-width:1"/>` +
      P(S, 'M276 150 H304', 'ink', 'none', 2) + S.t(290, 28, 'alkali', {a:'middle', c:'k m'}) + S.t(290, 282, 'acidic', {a:'middle', c:'k m'}) +
      P(S, `M300 ${S.f(yph)} l12 -7 v14 Z`, 'ink', 'accent', 1.4) + C(S, S.dar ? 276 : 316, S.dar ? 140 : 145, 'pH 7,40', 'ink', S.dar ? 'end' : 'start');
    return s;
  }
  function bePanel(S, be) {
    const X = v => 125 + v * 125 / 15;
    return S.t(0, 14, 'Base excess (mEq/L)', {c:'b k'}) +
      `<rect x="0" y="40" width="125" height="18" rx="4" style="fill:${S.renk('crit-soft')};stroke:${S.renk('crit')};stroke-width:1"/>` +
      `<rect x="125" y="40" width="125" height="18" rx="4" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:1"/>` +
      P(S, 'M125 34 V64', 'ink', 'none', 1.6) + S.t(0, 82, '−15', {c:'k m'}) + S.t(125, 82, '0', {a:'middle', c:'k m'}) + S.t(250, 82, '+15', {a:'end', c:'k m'}) +
      P(S, `M${S.f(X(be))} 38 l-7 -12 h14 Z`, 'ink', 'accent', 1.4) +
      S.t(62, 106, 'metabolic acidosis', {a:'middle', c:'k', renk:'crit'}) + S.t(188, 106, 'metabolic alkalosis', {a:'middle', c:'k', renk:'basic'});
  }
  VIZ.yb02a_baz = el => SEKIL.sahne(el, {
    baslik:'Base excess: the addition needed to return to pH 7.40', vb:[640,300], vbDar:[360,432], hareket:true, sure:5,
    param:[{id:'be', ad:'Base excess', min:-15, max:15, adim:1, deger:-8, birim:'mEq/L'}],
    ciz:(S,t,p) => G(S.dar ? 'translate(0 2)' : 'translate(12 2)', titrasyon(S, p.be, t)) + G(S.dar ? 'translate(55 312)' : 'translate(380 110)', bePanel(S, p.be)),
    metin:p => p.be < 0 ? GOR().baz[0].metin + ` Add approximately <b>${-p.be} mEq/L of base</b> to the selected sample.` :
      p.be > 0 ? GOR().baz[1].metin + ` Add approximately <b>${p.be} mEq/L of acid</b> to the selected sample.` :
      'When base excess is zero, no acid or base needs to be added to bring a sample under standard conditions to pH 7.40. [[K7 s. 2220]]'
  });
  VIZ.yb02a_kangazi_res = el => SEKIL.cizim(el, {
    baslik:'Arterial blood gas sample and analyser',
    giris:'Select a point to examine the measured and calculated values.',
    gorunumler:[{ad:'Blood gas kit', resim:'../img/yogun/02a-kangazi.webp', en:1024, boy:683, noktalar:[
      {x:320, y:180, ad:'Heparinised syringe', metin:'pH and PaCO₂ are measured in the arterial blood sample. [[K7 s. 2211]]'},
      {x:527, y:298, ad:'Capped arterial blood sample', metin:'HCO₃⁻ is calculated from the measured pH and PaCO₂. [[K7 s. 2211]]'},
      {x:808, y:456, ad:'Sample inlet of the analyser', metin:'pH and PaCO₂ are measured. HCO₃⁻ and base excess are calculated. The haemoglobin concentration is also measured for the calculation of base excess. [[K7 s. 2211]] [[K7 s. 2220]]'}
    ]}]
  });

  VIZ.yb02a_nefron_res = el => SEKIL.cizim(el, {
    baslik:'Tubules of the nephron and the peritubular capillary',
    giris:'Select a structure to follow the path of the filtered bicarbonate and the secreted proton.',
    gorunumler:[{ad:'Nephron', resim:'../img/yogun/02a-nefron.webp', en:1024, boy:683, noktalar:[
      {x:460, y:140, ad:'Glomerulus and Bowman’s capsule', metin:'HCO₃⁻ filtered in the glomerulus passes into the tubular fluid. [[K7 s. 2216]]'},
      {x:206, y:102, ad:'Proximal tubule', metin:'80–90% of the filtered HCO₃⁻ load is reabsorbed here together with Na⁺. The tubular cells produce NH₃ from glutamine. [[K7 s. 2216]] [[K7 s. 2218]]'},
      {x:155, y:191, ad:'Brush border', metin:'On the luminal surface, carbonic anhydrase speeds up the conversion of H₂CO₃ to CO₂ and water. [[K7 s. 2216]]'},
      {x:415, y:644, ad:'Loop of Henle', metin:'The filtrate passes from the proximal tubule to the loop of Henle and from there to the distal tubule. 80–90% of HCO₃⁻ reabsorption takes place before the loop, and the remaining 10–20% in the distal tubule. [[K7 s. 2216]]'},
      {x:729, y:162, ad:'Distal tubule', metin:'The remaining 10–20% of the HCO₃⁻ load is reabsorbed here. The H⁺ pump can work independently of Na⁺, and the urine pH can fall to 4.4. Aldosterone increases distal H⁺ secretion. [[K7 s. 2216]] [[K7 s. 2220]]'},
      {x:918, y:371, ad:'Collecting duct', metin:'H⁺ secreted into the lumen is excreted in urine as H₂PO₄⁻ and NH₄⁺; NH₄⁺ is trapped within the tubule. [[K7 s. 2217–2219]]'},
      {x:707, y:74, ad:'Peritubular capillary', metin:'HCO₃⁻ formed in the tubular cell passes into the blood. [[K7 s. 2216]]'}
    ]}]
  });
})();
