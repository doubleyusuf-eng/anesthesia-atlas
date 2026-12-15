(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = {a: 'middle', c: 'b'};
  const kOrta = {a: 'middle', c: 'k'};
  const R = Math.PI / 180;

  /* ---------- ortak çizim parçaları ---------- */
  const P = (S, d, dolgu, renk, w = 1.6, ek = '') =>
    `<path d="${d}" style="fill:${S.renk(dolgu)};stroke:${S.renk(renk)};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ek}"/>`;
  const op = (s, o) => `<g style="opacity:${o}">${s}</g>`;
  const don = (x, y, a, s) => `<g transform="rotate(${S2(a)} ${S2(x)} ${S2(y)})">${s}</g>`;
  const S2 = v => (Math.round(v * 10) / 10).toString();

  // Bikonkav eritrosit: koyu halka, soluk merkez.
  function eritrosit(S, x, y, r, o = {}) {
    return S.daire(x, y, r, {dolgu: 'crit-soft', renk: o.renk || 'crit', w: o.w || 1.6}) +
      `<circle cx="${S2(x)}" cy="${S2(y)}" r="${S2(r * 0.74)}" style="fill:${S.renk('crit')};opacity:.28"/>` +
      `<circle cx="${S2(x)}" cy="${S2(y)}" r="${S2(r * 0.4)}" style="fill:${S.renk('crit-soft')}"/>`;
  }
  const AG_RENK = {A: 'basic', B: 'clin', D: 'warn', x: 'warn'};
  // Antijen başı: A üçgen, B daire, D ve diğerleri eşkenar dörtgen.
  function bas(S, x, y, a, tur, k = 1) {
    const c = AG_RENK[tur], u = [Math.cos(a), Math.sin(a)], v = [-u[1], u[0]];
    const q = (du, dv) => [x + (u[0] * du + v[0] * dv) * k, y + (u[1] * du + v[1] * dv) * k];
    if (tur === 'A') return S.cizgi([q(5, 0), q(-3, 4), q(-3, -4), q(5, 0)], {renk: c, dolgu: c, w: 1.2});
    if (tur === 'B') return S.daire(x, y, 3.8 * k, {dolgu: c, renk: c, w: 1});
    return S.cizgi([q(4.5, 0), q(0, 3.6), q(-4.5, 0), q(0, -3.6), q(4.5, 0)], {renk: c, dolgu: c, w: 1.2});
  }
  function antijen(S, x, y, r, a, tur, k = 1) {
    const c = Math.cos(a), s = Math.sin(a);
    return S.cizgi([ [x + r * c, y + r * s], [x + (r + 5 * k) * c, y + (r + 5 * k) * s] ], {renk: AG_RENK[tur], w: 1.5}) +
      bas(S, x + (r + 9 * k) * c, y + (r + 9 * k) * s, a, tur, k);
  }
  function antijenli(S, x, y, r, turler, n, k = 1, bas0 = -90) {
    let s = eritrosit(S, x, y, r);
    if (!turler.length) return s;
    for (let j = 0; j < n; j++) s += antijen(S, x, y, r, (bas0 + j * 360 / n) * R, turler[j % turler.length], k);
    return s;
  }
  // IgM pentameri: beş kol, uçları çatallı.
  function igm(S, x, y, k, renk, rot = 0) {
    let s = '';
    for (let j = 0; j < 5; j++) {
      const a = (rot + j * 72) * R, c = Math.cos(a), si = Math.sin(a);
      const ex = x + c * 11 * k, ey = y + si * 11 * k;
      s += S.cizgi([ [x + c * 3 * k, y + si * 3 * k], [ex, ey] ], {renk, w: 1.8}) +
        S.cizgi([ [ex + Math.cos(a + 0.6) * 5 * k, ey + Math.sin(a + 0.6) * 5 * k], [ex, ey], [ex + Math.cos(a - 0.6) * 5 * k, ey + Math.sin(a - 0.6) * 5 * k] ], {renk, w: 1.8});
    }
    return s + S.daire(x, y, 3 * k, {dolgu: renk, renk});
  }
  // IgG: sap (x,y)'den a yönüne, iki kol.
  function igg(S, x, y, a, k, renk) {
    const c = Math.cos(a), si = Math.sin(a), mx = x + c * 8 * k, my = y + si * 8 * k;
    return S.cizgi([ [x, y], [mx, my] ], {renk, w: 2}) +
      S.cizgi([ [mx + Math.cos(a + 0.55) * 7 * k, my + Math.sin(a + 0.55) * 7 * k], [mx, my], [mx + Math.cos(a - 0.55) * 7 * k, my + Math.sin(a - 0.55) * 7 * k] ], {renk, w: 2});
  }
  // Kan ürünü torbası: üstte asma mühürü, katmanlar alttan üste [oran, renk].
  function torba(S, x, y, w, h, kat, o = {}) {
    const r = Math.min(12, w / 5), iy = y + 14;
    const govde = `M${x + 6} ${iy}H${x + w - 6}Q${x + w} ${iy} ${x + w} ${iy + 8}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${iy + 8}Q${x} ${iy} ${x + 6} ${iy}Z`;
    let s = P(S, govde, 'paper', 'none', 0);
    const ix = x + 3, iw = w - 6, ih = h - 22;
    let yy = y + h - 3;
    kat.forEach(([fr, renk], k) => {
      const hh = ih * fr;
      if (hh <= 0.2) return;
      if (k === 0) s += P(S, `M${ix} ${yy - hh}H${ix + iw}V${yy - r + 3}Q${ix + iw} ${yy} ${ix + iw - r + 3} ${yy}H${ix + r - 3}Q${ix} ${yy} ${ix} ${yy - r + 3}Z`, renk, 'none', 0);
      else s += `<rect x="${S2(ix)}" y="${S2(yy - hh)}" width="${S2(iw)}" height="${S2(hh)}" style="fill:${S.renk(renk)}"/>`;
      yy -= hh;
    });
    if (o.ic) s += o.ic;
    s += P(S, govde, 'none', o.renk || 'muted', o.kalin ? 2.6 : 1.8);
    s += `<rect x="${S2(x + 4)}" y="${S2(y + 2)}" width="${S2(w - 8)}" height="11" rx="3" style="fill:${S.renk('chip')};stroke:${S.renk('muted')};stroke-width:1.2"/>` +
      S.daire(x + w / 2, y + 7.5, 2.6, {dolgu: 'paper', renk: 'muted', w: 1});
    if (o.cikis) s += `<rect x="${S2(x + w / 2 - 4)}" y="${S2(y + h - 1)}" width="8" height="9" rx="2" style="fill:${S.renk('chip')};stroke:${S.renk('muted')};stroke-width:1.2"/>`;
    return s;
  }
  // Torba içi desenler
  const kristal = (S, x, y, w, h) => [ [0.3, 0.3], [0.7, 0.45], [0.4, 0.7], [0.75, 0.8] ].map(([a, b]) => {
    const cx = x + a * w, cy = y + b * h;
    return [0, 60, 120].map(d => S.cizgi([ [cx - 6 * Math.cos(d * R), cy - 6 * Math.sin(d * R)], [cx + 6 * Math.cos(d * R), cy + 6 * Math.sin(d * R)] ], {renk: 'basic', w: 1.3})).join('');
  }).join('');
  const girdap = (S, x, y, w, h) => [ [0.3, 0.4], [0.65, 0.55], [0.4, 0.78] ].map(([a, b]) => {
    const cx = x + a * w, cy = y + b * h;
    return P(S, `M${cx - 9} ${cy}Q${cx - 4} ${cy - 7} ${cx} ${cy}T${cx + 9} ${cy}`, 'none', 'warn', 1.4);
  }).join('');

  /* ---------- 1) ABO: eritrosit antijeni, serum antikoru, verilecek eritrositle karşılaşma ---------- */
  const GRUPLAR = [ {d: 'A', ag: ['A'], anti: ['B']}, {d: 'B', ag: ['B'], anti: ['A']}, {d: 'AB', ag: ['A', 'B'], anti: []}, {d: 'O', ag: [], anti: ['A', 'B']} ];
  VIZ.kl25b_grup = el => SEKIL.sahne(el, {
    baslik: 'Grupo ABO: antígeno del hematíe, anticuerpo del suero y compatibilidad',
    vb: [640, 330], vbDar: [360, 520], hareket: true, sure: 24,
    secenek: {id: 'g', ad: 'Grupo del receptor', liste: GRUPLAR.map(g => ({d: g.d, ad: g.d + ''}))},
    ciz(S, t, p) {
      const G = GRUPLAR.find(g => g.d === p.g), D = S.dar;
      let s = '';
      // Alıcı eritrositi
      const ex = D ? 88 : 105, ey = D ? 118 : 138, er = D ? 50 : 60;
      s += S.t(ex, 24, 'Hematíes del receptor', orta) + antijenli(S, ex, ey, er, G.ag, 10, 1.15);
      s += S.t(ex, ey + er + (D ? 34 : 38), G.d + '', orta) +
        S.t(ex, ey + er + (D ? 54 : 58), G.ag.length ? 'antígeno ' + G.ag.join(' y ') + ' de superficie' : 'sin antígeno A ni B', {a: 'middle', c: 'k m'});
      // Serum (plazma) ve IgM antikorları
      const sx = D ? 190 : 210, sw = D ? 160 : 190, sy = 42, sh = D ? 170 : 200;
      s += S.t(sx + sw / 2, 24, 'Suero del receptor', orta) +
        P(S, `M${sx + 20} ${sy}C${sx + sw * 0.4} ${sy - 8} ${sx + sw * 0.7} ${sy + 6} ${sx + sw - 16} ${sy + 4}Q${sx + sw} ${sy + 8} ${sx + sw} ${sy + 28}V${sy + sh - 22}Q${sx + sw} ${sy + sh} ${sx + sw - 22} ${sy + sh}C${sx + sw * 0.6} ${sy + sh + 6} ${sx + sw * 0.3} ${sy + sh - 6} ${sx + 18} ${sy + sh}Q${sx} ${sy + sh} ${sx} ${sy + sh - 20}V${sy + 22}Q${sx} ${sy} ${sx + 20} ${sy}Z`, 'warn-soft', 'warn', 1.4);
      if (G.anti.length) {
        for (let k = 0; k < 6; k++) {
          const tur = G.anti[k % G.anti.length];
          const bx = sx + sw * (0.22 + 0.28 * (k % 3)) + Math.sin(t * 0.7 + k * 1.7) * 9;
          const by = sy + sh * (k < 3 ? 0.3 : 0.7) + Math.cos(t * 0.6 + k) * 8;
          s += igm(S, bx, by, D ? 1.05 : 1.2, AG_RENK[tur], t * 12 + k * 20);
        }
      } else s += S.t(sx + sw / 2, sy + sh / 2 - 4, ['No se esperan anti-A', 'ni anti-B naturales'], {a: 'middle', c: 'k m', lh: 18});
      s += S.t(sx + sw / 2, sy + sh + (D ? 24 : 30), G.anti.length ? G.anti.map(a => 'anti-' + a).join(' + ') + ' (IgM)' : 'sin anticuerpos', {a: 'middle', c: 'b k'});
      // Verilecek eritrositler
      const dx = D ? [48, 136, 224, 312] : [462, 582, 462, 582], dy = D ? [316, 316, 316, 316] : [86, 86, 214, 214], dr = D ? 17 : 22;
      s += S.t(D ? 180 : 522, D ? 262 : 24, 'Hematíes a administrar', orta);
      GRUPLAR.forEach((V, k) => {
        const uyumsuz = V.ag.some(a => G.anti.includes(a)), x = dx[k], y = dy[k];
        if (uyumsuz) {
          const bag = V.ag.find(a => G.anti.includes(a));
          s += antijenli(S, x - dr * 0.55, y - dr * 0.4, dr * 0.75, V.ag, 6, 0.75, -60) + antijenli(S, x + dr * 0.6, y + dr * 0.35, dr * 0.75, V.ag, 6, 0.75, 0) +
            igm(S, x + 1, y - 1, 0.85, AG_RENK[bag], t * 8) +
            S.daire(x, y, dr * 1.6, {dolgu: 'none', renk: 'crit', w: 1.4, soluk: false});
        } else {
          s += antijenli(S, x, y, dr * 0.8, V.ag, 6, 0.75) +
            P(S, `M${x + dr * 0.95} ${y - dr * 0.95}l5 6 10 -12`, 'none', 'ok', 2.6);
        }
        s += S.t(x, y + dr * 1.6 + 17, V.d, {a: 'middle', c: 'b'}) +
          S.t(x, y + dr * 1.6 + 34, uyumsuz ? 'aglutinación' : 'compatible', {a: 'middle', c: 'k b', renk: uyumsuz ? 'crit' : 'ok'});
      });
      // Lejant
      const ly = D ? 440 : 312;
      const lx = D ? [30, 190, 30] : [28, 168, 308];
      const lyy = D ? [ly, ly, ly + 34] : [ly, ly, ly];
      s += bas(S, lx[0] + 6, lyy[0] - 5, -90 * R, 'A', 1.4) + S.t(lx[0] + 20, lyy[0], 'antígeno A', {c: 'k'}) +
        bas(S, lx[1] + 6, lyy[1] - 5, 0, 'B', 1.3) + S.t(lx[1] + 20, lyy[1], 'antígeno B', {c: 'k'}) +
        igm(S, lx[2] + 8, lyy[2] - 5, 0.6, 'muted') + S.t(lx[2] + 24, lyy[2], 'IgM: el color indica el antígeno diana', {c: 'k'});
      return s;
    },
    metin: p => KL25B_OKUMA.grup[GRUPLAR.findIndex(g => g.d === p.g)] +
      ' Si se administran hematíes incompatibles, el anticuerpo natural se une al antígeno extraño, activa el complemento y puede producirse hemólisis intravascular. [[K7 s. 2263]]'
  });

  /* ---------- 2) Uyumluluk testleri: tüp + büyütülmüş görünüm ---------- */
  const DAG = Array.from({length: 16}, (_, k) => [((k * 37) % 17) / 17 - 0.5, ((k * 53) % 19) / 19]);
  function tup(S, x, y, w, h, o, t) {
    const r = w / 2, ly = y + h * 0.26, alt = y + h - r;
    let s = P(S, `M${x - r + 2.5} ${ly}V${alt}A${r - 2.5} ${r - 2.5} 0 0 0 ${x + r - 2.5} ${alt}V${ly}Z`, o.sivi, 'none', 0);
    const u = o.kume ? S.clamp((t - 0.5) / 2.2, 0, 1) : 0;
    DAG.forEach(([fx, fy], k) => {
      const dx = x + fx * (w - 14), dy = ly + 9 + fy * (h - (ly - y) - 22) + Math.sin(t * 1.3 + k) * 1.4;
      const a = k * 2.4, rr = Math.sqrt(k) * 2.7;
      const tx = x + Math.cos(a) * rr, ty = y + h - 8 - Math.abs(Math.sin(a)) * rr * 0.8;
      s += `<circle cx="${S2(S.lerp(dx, tx, u))}" cy="${S2(S.lerp(dy, ty, u))}" r="3.3" style="fill:${S.renk('crit')}"/>`;
    });
    s += P(S, `M${x - r} ${y}V${alt}A${r} ${r} 0 0 0 ${x + r} ${alt}V${y}`, 'none', 'muted', 2) +
      S.cizgi([ [x - r - 4, y], [x + r + 4, y] ], {renk: 'muted', w: 3});
    return o.soluk ? op(s, 0.35) : s;
  }
  function buyutme(S, cx, cy, Rr, tur, t) {
    let s = S.daire(cx, cy, Rr, {dolgu: 'paper', renk: 'muted', w: 1.6});
    const k = Rr / 88, er = 21 * k;
    if (tur === 'yok') {
      [ [-36, -28], [30, -30], [-4, 34] ].forEach(([a, b], j) => { s += antijenli(S, cx + a * k + Math.sin(t + j) * 2, cy + b * k, er, ['A'], 7, 0.8 * k + 0.2); });
      return s;
    }
    if (tur === 'coombs') {
      const u1 = S.clamp((t - 0.3) / 1.2, 0, 1), u2 = S.clamp((t - 2) / 1.2, 0, 1), d = (38 - 9 * u2) * k;
      [-1, 1].forEach(sg => {
        const x = cx + sg * d;
        s += antijenli(S, x, cy, er, ['x'], 6, 0.85 * k + 0.15, sg > 0 ? 180 : 0);
        for (let j = 0; j < 6; j++) {
          const a = ((sg > 0 ? 180 : 0) + j * 60) * R, rr = er + 9 * (0.85 * k + 0.15);
          s += op(igg(S, x + Math.cos(a) * (rr + 4), cy + Math.sin(a) * (rr + 4), a, k, 'clin'), u1);
        }
      });
      const ux = cx, ax = d - er - 26 * k;
      s += op(S.cizgi([ [ux - ax, cy], [ux + ax, cy] ], {renk: 'accent', w: 3}) + S.daire(ux, cy, 4 * k, {dolgu: 'accent', renk: 'accent'}), u2);
      s += S.t(cx, cy - Rr + 24 * k, u2 > 0.5 ? 'puente de antiglobulina' : 'IgG recubre la célula', {a: 'middle', c: 'k b', renk: u2 > 0.5 ? 'accent' : 'clin'});
      return s;
    }
    const kum = S.clamp((t - 0.5) / 2, 0, 1);
    const yer = [ [-30, -20], [30, -16], [-2, 30] ];
    const pos = yer.map(([a, b]) => [cx + a * k * (1.5 - 0.5 * kum), cy + b * k * (1.5 - 0.5 * kum)]);
    pos.forEach(([x, y], j) => { s += antijenli(S, x, y, er, [tur], 7, 0.8 * k + 0.2, j * 25); });
    const ab = tur === 'A' ? 'basic' : tur === 'B' ? 'clin' : 'warn';
    [ [0, 1], [1, 2], [0, 2] ].forEach(([a, b], j) => {
      s += op(igm(S, (pos[a][0] + pos[b][0]) / 2, (pos[a][1] + pos[b][1]) / 2, 0.85 * k, ab, j * 30 + t * 10), kum);
    });
    return s;
  }
  const TESTLER = [
    {ad: 'ABO directo', tup: [ {ust: ['Hem. pac.', '+ anti-A'], sivi: 'basic-soft', kume: 1}, {ust: ['Hem. pac.', '+ anti-B'], sivi: 'clin-soft'} ], zoom: 'A', sonuc: 'antígeno A presente → grupo A'},
    {ad: 'ABO inverso', tup: [ {ust: ['Suero paciente', '+ hematíes A'], sivi: 'warn-soft'}, {ust: ['Suero paciente', '+ hematíes B'], sivi: 'warn-soft', kume: 1} ], zoom: 'B', sonuc: 'Anti-B en el suero → se confirma A'},
    {ad: 'Rh', tup: [ {ust: ['Hem. pac.', '+ anti-D'], sivi: 'warn-soft', kume: 1}, {ust: ['Si fuera Rh(–):', 'suero + hematíes D(+)'], sivi: 'warn-soft', soluk: 1} ], zoom: 'D', sonuc: 'antígeno D presente → Rh positivo'},
    {ad: 'Cribado', tup: [ {ust: ['Suero paciente', '+ hem. panel'], sivi: 'warn-soft'}, {ust: ['Después', '+ antiglobulina'], sivi: 'accent-soft', kume: 1} ], zoom: 'coombs', sonuc: 'Anticuerpo unido al hematíe → cribado positivo'},
    {ad: 'Prueba cruzada', tup: [ {ust: ['Suero del receptor', '+ hem. donante'], sivi: 'warn-soft'} ], torba: 1, zoom: 'yok', sonuc: 'Sin aglutinación → unidad compatible'}
  ];
  VIZ.kl25b_test = el => SEKIL.adim(el, {
    baslik: 'Prueba de compatibilidad en tubo y vista ampliada', vb: [640, 300], vbDar: [360, 520], hareket: true, oto: false,
    adimlar: TESTLER.map((T, i) => ({
      ad: T.ad, metin: KL25B_OKUMA.test[i] + (i < 3 ? ' En este ejemplo, el paciente es del grupo A, Rh positivo.' : ''),
      ciz(S, t) {
        const D = S.dar, xs = D ? [90, 270] : [100, 236], y = 72, w = D ? 40 : 44, h = D ? 118 : 128;
        const zx = D ? 180 : 480, zy = D ? 340 : 132, zr = D ? 86 : 90;
        let s = '';
        T.tup.forEach((o, j) => {
          const x = xs[j];
          s += S.t(x, 30, o.ust[0], {a: 'middle', c: 'k b'}) + S.t(x, 48, o.ust[1], kOrta) + tup(S, x, y, w, h, o, t);
          if (!o.soluk) s += S.t(x, y + h + 24, o.kume ? 'aglutinación' : 'sin aglutinación', {a: 'middle', c: 'k b', renk: o.kume ? 'crit' : 'muted'});
        });
        if (T.torba) {
          const x = xs[1];
          s += S.t(x, 30, 'Unidad del donante', {a: 'middle', c: 'k b'}) + S.t(x, 48, 'unidad elegida', kOrta) +
            torba(S, x - 34, 64, 68, 104, [ [0.9, 'crit'] ], {cikis: true}) +
            S.ok([ [x - 40, 150], [xs[0] + w / 2 + 8, 150] ], {renk: 'crit', w: 1.6, kesik: true});
        }
        const kaynak = T.tup.findIndex(o => o.kume);
        const kx = xs[kaynak < 0 ? 0 : kaynak] + w / 2;
        s += S.cizgi(D ? [ [xs[kaynak < 0 ? 0 : kaynak], y + h + 34], [zx, zy - zr] ] : [ [kx, y + h - 14], [zx - zr, zy] ], {renk: 'muted', w: 1.2, kesik: true});
        s += buyutme(S, zx, zy, zr, T.zoom, t);
        s += S.t(zx, D ? zy + zr + 30 : 22, 'vista ampliada', {a: 'middle', c: 'k m'});
        s += S.t(zx, D ? zy + zr + 56 : zy + zr + 32, T.sonuc, {a: 'middle', c: 'b', renk: 'accent'});
        if (i === 3) s += S.rozet(D ? 180 : 168, D ? 104 : 268, '45 min');
        return s;
      }
    }))
  });

  /* ---------- 3) Hazırlık süresi: gerçek karar ağacı ---------- */
  const YAPRAK = [ ['Grupo + cribado,', 'compatible ABO/Rh'], ['Prueba cruzada', 'completa'], ['Prueba cruzada', 'abreviada'], ['Hematíes O', 'Rh negativo'] ];
  const SURE = ['45 min', '45 min + coste', '&lt; 5 min', 'sin esperar'];
  VIZ.kl25b_karar = el => SEKIL.adim(el, {
    baslik: 'Elección de hematíes según el tiempo de preparación', vb: [640, 340], vbDar: [360, 420], oto: false,
    ortak(S, i) {
      const D = S.dar, sol = i < 2, kenar = (pts, on) => S.ok(pts, {renk: on ? 'accent' : 'muted', w: on ? 3 : 1.5});
      const karo = (cx, cy, hw, hh, yazi, on) => P(S, `M${cx} ${cy - hh}L${cx + hw} ${cy}L${cx} ${cy + hh}L${cx - hw} ${cy}Z`, on ? 'accent-soft' : 'paper', on ? 'accent' : 'muted') +
        S.t(cx, cy + 5 - (yazi.length - 1) * 8, yazi, {a: 'middle', c: 'k b', lh: 16});
      const yaprak = (x, y, w, k) => S.kutu(x, y, w, 50, {yazi: YAPRAK[k], yc: 'k b', renk: i === k ? 'accent' : 'line', dolgu: i === k ? 'accent-soft' : 'paper'});
      let s = '';
      if (!D) {
        s += karo(320, 46, 100, 38, ['¿Pierde sangre', 'con rapidez?'], true) +
          kenar([ [220, 46], [160, 46], [160, 112] ], sol) + kenar([ [420, 46], [480, 46], [480, 112] ], !sol) +
          S.t(200, 38, 'No', {a: 'end', c: 'k b'}) + S.t(440, 38, 'Sí', {c: 'k b'}) +
          karo(160, 152, 100, 38, ['¿Cribado negativo,', 'riesgo bajo?'], sol) +
          karo(480, 152, 100, 38, ['¿ABO/Rh', 'conocidos con certeza?'], !sol);
        [160, 480].forEach((cx, j) => {
          s += kenar([ [cx, 190], [cx, 206], [cx - 80, 206], [cx - 80, 232] ], i === j * 2) + kenar([ [cx, 190], [cx, 206], [cx + 80, 206], [cx + 80, 232] ], i === j * 2 + 1) +
            S.t(cx - 86, 224, 'Sí', {a: 'end', c: 'k'}) + S.t(cx + 86, 224, 'No', {c: 'k'});
        });
        [80, 240, 400, 560].forEach((x, k) => { s += yaprak(x - 72, 236, 144, k) + S.rozet(x, 312, SURE[k], {dolgu: i === k ? 'accent-soft' : 'chip', renk: i === k ? 'accent' : 'line'}); });
      } else {
        s += karo(180, 44, 96, 38, ['¿Pierde sangre', 'con rapidez?'], true) +
          kenar([ [180, 82], [180, 96], [95, 96], [95, 110] ], sol) + kenar([ [180, 82], [180, 96], [265, 96], [265, 110] ], !sol) +
          S.t(132, 90, 'No', {a: 'end', c: 'k b'}) + S.t(228, 90, 'Sí', {c: 'k b'}) +
          karo(95, 152, 80, 42, ['¿Cribado', 'negativo y', 'riesgo bajo?'], sol) +
          karo(265, 152, 80, 42, ['¿ABO/Rh', 'conocidos', 'con certeza?'], !sol);
        [ [95, 0, 8], [265, 2, 352] ].forEach(([cx, k0, kx]) => {
          s += kenar([ [cx, 194], [cx, 222] ], i === k0) + S.t(cx + 6, 212, 'Sí', {c: 'k'}) +
            kenar([ [cx + (kx < 180 ? -80 : 80), 152], [kx, 152], [kx, 351], [kx + (kx < 180 ? 7 : -7), 351] ], i === k0 + 1) +
            S.t(kx + (kx < 180 ? 4 : -4), 318, 'No', {a: kx < 180 ? 'start' : 'end', c: 'k'});
          s += yaprak(cx - 80, 224, 160, k0) + S.rozet(cx, 288, SURE[k0], {dolgu: i === k0 ? 'accent-soft' : 'chip', renk: i === k0 ? 'accent' : 'line'}) +
            yaprak(cx - 80, 326, 160, k0 + 1) + S.rozet(cx, 392, SURE[k0 + 1], {dolgu: i === k0 + 1 ? 'accent-soft' : 'chip', renk: i === k0 + 1 ? 'accent' : 'line'});
        });
      }
      return s;
    },
    adimlar: ['Cribado negativo', 'Riesgo alto', 'Urgente · grupo conocido', 'Urgente · grupo incierto'].map((ad, k) => ({ad, metin: KL25B_OKUMA.karar[k]}))
  });

  /* ---------- 4) Kan bankası: santrifüj, dondurma, yavaş çözme ---------- */
  function rotor(S, x, y, r, aci, tur) {
    if (tur === 'kar') return [0, 60, 120].map(d => {
      const c = Math.cos(d * R), s = Math.sin(d * R);
      return S.cizgi([ [x - r * c, y - r * s], [x + r * c, y + r * s] ], {renk: 'basic', w: 3}) +
        [-1, 1].map(sg => S.cizgi([ [x + sg * r * 0.62 * c - 9 * s, y + sg * r * 0.62 * s + 9 * c], [x + sg * r * 0.85 * c, y + sg * r * 0.85 * s], [x + sg * r * 0.62 * c + 9 * s, y + sg * r * 0.62 * s - 9 * c] ], {renk: 'basic', w: 2.4})).join('');
    }).join('');
    if (tur === 'coz') return P(S, `M${x - 8} ${y - r}h16v${r * 1.35}a16 16 0 1 1 -16 0z`, 'paper', 'muted', 2) +
      `<rect x="${S2(x - 3.5)}" y="${S2(y - r * 0.45)}" width="7" height="${S2(r * 0.85)}" style="fill:${S.renk('crit')}"/>` + S.daire(x, y + r * 0.55, 11, {dolgu: 'crit', renk: 'crit'}) +
      [ -1, 1 ].map(sg => P(S, `M${x + sg * 30} ${y - 18}q6 8 0 16t0 16`, 'none', 'warn', 2)).join('');
    let s = S.daire(x, y, r, {dolgu: 'chip', renk: 'muted', w: 2});
    let ic = '';
    for (let j = 0; j < 4; j++) {
      const a = j * 90;
      ic += `<g transform="rotate(${a} ${S2(x)} ${S2(y)})"><rect x="${S2(x - 7)}" y="${S2(y - r + 6)}" width="14" height="${S2(r * 0.55)}" rx="5" style="fill:${S.renk('paper')};stroke:${S.renk('muted')};stroke-width:1.3"/><rect x="${S2(x - 5)}" y="${S2(y - r + 6 + r * 0.3)}" width="10" height="${S2(r * 0.23)}" rx="3" style="fill:${S.renk('crit')}"/></g>`;
    }
    s += don(x, y, aci, ic) + S.daire(x, y, 7, {dolgu: 'muted', renk: 'muted'});
    return s;
  }
  const BANKA = [
    {g: 'Sangre total', c: 'Hematíes', i: 'Centrifugación', tur: 'rotor', bilgi: ['≈250 mL · Hto 70%', 'con salino ≈350 mL', '1–6 °C', 'CPDA-1: 35 días', 'AS-1 / AS-3: 6 semanas']},
    {g: 'Sobrenadante', c: 'Plaquetas', i: 'Nueva centrifugación', tur: 'rotor', bilgi: ['50–70 mL de plasma', '20–24 °C · 5 días', '1 unidad de aféresis =', '6–8 unidades de sangre total']},
    {g: 'Plasma ≈200 mL', c: 'PFC', i: 'Congelación rápida', tur: 'kar', bilgi: ['F V y F VIII', 'conservados', 'tras descongelar', 'administrar en 24 h']},
    {g: 'PFC', c: 'Crioprecipitado', i: 'Descongelación lenta', tur: 'coz', bilgi: ['precipitado gelatinoso', 'F VIII + fibrinógeno', 'se puede', 'recongelar']}
  ];
  VIZ.kl25b_banka = el => SEKIL.adim(el, {
    baslik: 'De una unidad de sangre total a los componentes', vb: [640, 300], vbDar: [360, 470], hareket: true, oto: false,
    adimlar: BANKA.map((B, k) => ({
      ad: B.c, metin: KL25B_OKUMA.banka[k],
      ciz(S, t) {
        const D = S.dar, u = S.clamp(t / 3, 0, 1);
        const gx = D ? 30 : 24, gy = D ? 54 : 64, gw = D ? 104 : 106, gh = D ? 150 : 176;
        const px = D ? 262 : 232, py = D ? 128 : 150, pr = D ? 44 : 48;
        const cw = k === 3 ? (D ? 76 : 84) : gw, ch = k === 3 ? (D ? 112 : 124) : gh;
        const cx = D ? 30 : 336, cy = D ? 274 + (gh - ch) : gy + (gh - ch);
        let s = '', g, c;
        if (k === 0) g = [ [S.lerp(0.92, 0.5, u), 'crit'], [0.04 * u, 'paper'], [0.42 * u, 'warn-soft'] ];
        else if (k === 1) g = [ [0.09 * u, 'warn'], [0.83 - 0.09 * u, 'warn-soft'] ];
        else g = [ [0.86, k === 3 ? 'basic-soft' : 'warn-soft'] ];
        if (k === 0) c = [ [0.88, 'crit'] ];
        else if (k === 1) c = [ [0.5, 'warn-soft'] ];
        else if (k === 2) c = [ [0.86, 'basic-soft'] ];
        else c = [ [0.2 * u, 'paper'], [0.5 - 0.2 * u, 'warn-soft'] ];
        s += S.t(gx + gw / 2, gy - 14, B.g, orta) + torba(S, gx, gy, gw, gh, g, {ic: k === 3 ? kristal(S, gx, gy + 20, gw, gh - 20) : ''});
        const aci = B.tur === 'rotor' ? (t < 3 ? t * t * 140 : 1260) : 0;
        s += rotor(S, px, py, pr, aci, B.tur) + S.t(px, py + pr + 28, B.i, orta);
        s += S.ok(D ? [ [gx + gw + 10, py], [px - pr - 8, py] ] : [ [gx + gw + 10, py], [px - pr - 10, py] ], {renk: 'accent', w: 2.4});
        s += S.ok(D ? [ [px - 16, py + pr + 40], [cx + cw + 14, cy + 6] ] : [ [px + pr + 10, py], [cx - 10, py] ], {renk: 'accent', w: 2.4});
        const ic = k === 1 ? girdap(S, cx, cy + 20, cw, ch - 20) : k === 2 ? kristal(S, cx, cy + 20, cw, ch - 20) : '';
        s += op(S.t(cx + cw / 2, cy - 14, B.c, {a: 'middle', c: 'b', renk: 'accent'}) + torba(S, cx, cy, cw, ch, c, {ic, renk: 'accent', kalin: true}), S.lerp(0.6, 1, u));
        const bx = cx + cw + (D ? 22 : 20), by = cy + (D ? 22 : 26);
        s += B.bilgi.map((l, j) => S.t(bx, by + j * 24, l, {c: j < 2 ? 'k b' : 'k'})).join('');
        return s;
      }
    }))
  });

  /* ---------- 5) Taze donmuş plazma: doz, ünite yanıtı, hedef ---------- */
  VIZ.kl25b_plazma = el => SEKIL.grafik(el, {
    baslik: 'Número de unidades de PFC y nivel de factores de coagulación', vb: [640, 340], vbDar: [380, 400],
    x: {min: 0, max: 10, ad: 'PFC administrado (ud.)', adimlar: [0, 2, 4, 6, 8, 10]},
    y: {min: 0, max: 60, ad: 'Factores (% de lo normal)', adimlar: [0, 10, 20, 30, 40, 50, 60]},
    param: [
      {id: 'kg', ad: 'Peso', min: 40, max: 120, adim: 5, deger: 70, birim: 'kg'},
      {id: 'b', ad: 'Nivel inicial de factores', min: 0, max: 28, adim: 1, deger: 10, birim: '%'},
      {id: 'a', ad: 'Aumento por unidad', min: 2, max: 3, adim: 0.5, deger: 2.5, birim: '%'}
    ],
    bolgeler: p => [{x1: 10 * p.kg / 200, x2: 15 * p.kg / 200, renk: 'basic-soft', ad: '10–15 mL/kg'}],
    egriler: [
      {f: (x, p) => p.b + 2 * x, renk: 'muted', kesik: true, w: 1.6},
      {f: (x, p) => p.b + 3 * x, renk: 'muted', kesik: true, w: 1.6},
      {f: (x, p) => p.b + p.a * x, renk: 'clin', w: 3.4}
    ],
    yatay: () => [{y: 30, renk: 'ok'}],
    noktalar: p => { const n = (30 - p.b) / p.a; return n > 0 && n <= 10 ? [{x: n, y: 30, renk: 'ok'}] : []; },
    ek: (S, p, X, Y) => { const n = (30 - p.b) / p.a; return (n > 0 && n <= 10 ? S.t(X(n) + (n > 6 ? -12 : 12), Y(30) + 24, '≈' + S2(n).replace('.', ',') + ' unidades', {a: n > 6 ? 'end' : 'start', c: 'b k', renk: 'ok'}) : '') + S.t(X(0.15), Y(30) - 8, 'objetivo: 30% de lo normal', {c: 'k b', renk: 'ok'}) + S.t(X(9.6), Y(p.b + 3 * 9.6) - 8, '3%/unidad', {a: 'end', c: 'k m'}) + S.t(X(9.6), Y(p.b + 2 * 9.6) + 18, '2%/unidad', {a: 'end', c: 'k m'}); },
    okuma: p => {
      const n = (30 - p.b) / p.a, v1 = 10 * p.kg, v2 = 15 * p.kg, f = v => S2(v).replace('.', ',');
      const yanit = p.b >= 30 ? 'El nivel de factores ya está en el objetivo.' :
        `El objetivo del 30% se alcanza con ≈${f(n)} unidades (≈${Math.round(n * 200)} mL, ≈${f(n * 200 / p.kg)} mL/kg).`;
      return `En el adulto, cada unidad aumenta cada factor un 2–3% y el objetivo es el 30% de lo normal. [[K7 s. 2266]] La dosis inicial de 10–15 mL/kg equivale, para ${p.kg} kg, a ${v1}–${v2} mL (≈${f(v1 / 200)}–${f(v2 / 200)} unidades). [[K7 s. 2266]] ${yanit} Como volumen de la unidad se han tomado ≈200 mL de plasma obtenidos de una unidad de sangre total. [[K7 s. 2265]]`;
    }
  });

  /* ---------- 6) Trombosit sayısı ölçeği ve ünite yanıtı ---------- */
  const TR_MAX = 200;
  const trBolge = v => v < 10 ? 'el riesgo de hemorragia espontánea es considerable y está indicada la transfusión profiláctica de plaquetas' :
    v < 20 ? 'En el umbral de 10–20 mil/µL: se considera la profilaxis por el riesgo de hemorragia espontánea' :
      v < 50 ? 'Por debajo de 50 mil/µL: aumenta la pérdida de sangre en la operación y con frecuencia se administra profilaxis antes del procedimiento' :
        'Por encima de 50 mil/µL: si la función es normal, pueden realizarse cirugía menor y parto vaginal';
  VIZ.kl25b_hucre = el => SEKIL.sahne(el, {
    baslik: 'Recuento de plaquetas, umbrales y aumento esperado por unidad', vb: [640, 330], vbDar: [360, 560],
    secenek: {id: 'u', ad: 'Producto', liste: [ {d: 'tam', ad: 'De sangre total'}, {d: 'af', ad: 'Unidad de aféresis'} ]},
    param: [
      {id: 's', ad: 'Recuento inicial de plaquetas', min: 5, max: 100, adim: 5, deger: 15, birim: 'mil/µL'},
      {id: 'n', ad: 'Unid. administradas', min: 1, max: 6, adim: 1, deger: 4}
    ],
    ciz(S, t, p) {
      const D = S.dar, gx = D ? 34 : 70, gw = D ? 30 : 38, top = 36, bot = D ? 330 : 296;
      const Yv = v => bot - (bot - top) * Math.sqrt(S.clamp(v, 0, TR_MAX) / TR_MAX);
      const [lo, hi] = p.u === 'tam' ? [5, 10] : [30, 60];
      const a = p.s + p.n * lo, b = p.s + p.n * hi;
      let s = '';
      [ [0, 10, 'crit', 1], [10, 20, 'crit-soft', 1], [20, 50, 'warn-soft', 1], [50, TR_MAX, 'ok-soft', 1] ].forEach(([v1, v2, r]) => {
        s += `<rect x="${gx}" y="${S2(Yv(v2))}" width="${gw}" height="${S2(Yv(v1) - Yv(v2))}" style="fill:${S.renk(r)};opacity:${r === 'crit' ? 0.55 : 1}"/>`;
      });
      s += S.kutu(gx, top, gw, bot - top, {dolgu: 'none', renk: 'muted', r: 6});
      [0, 10, 20, 50, 100, 200].forEach(v => { s += S.cizgi([ [gx - 6, Yv(v)], [gx, Yv(v)] ], {renk: 'muted', w: 1.4}) + S.t(gx - 9, Yv(v) + 5, String(v), {a: 'end', c: 'k m'}); });
      s += S.t(gx + gw / 2, top - 12, 'mil/µL (escala de raíz cuadrada)', {a: 'middle', c: 'k m'});
      // Eşik etiketleri
      const lx = gx + gw + (D ? 46 : 58);
      const etiket = D ?
        [ [Yv(12), ['&lt; 10–20 mil:', 'sangrado espontáneo', '→ profilaxis'], 'crit'], [Yv(33), ['&lt; 50 mil: en cirugía', 'aumenta el sangrado'], 'warn'], [Yv(110), ['&gt; 50 mil, función normal:', 'cirugía menor,', 'parto vaginal'], 'ok'] ] :
        [ [Yv(11), ['&lt; 10–20 mil: riesgo de hemorragia espontánea', '→ plaquetas profilácticas'], 'crit'], [Yv(34), ['&lt; 50 mil: aumenta la pérdida de sangre en la operación', '→ profilaxis antes del procedimiento'], 'warn'], [Yv(110), ['&gt; 50 mil y función normal:', 'cirugía menor, parto vaginal'], 'ok'] ];
      etiket.forEach(([y, l, r]) => { s += S.cizgi([ [gx + gw + 4, y], [lx - 6, y] ], {renk: r, w: 1.2}) + S.t(lx, y - (l.length - 1) * 8 + 5, l, {c: 'k', lh: 16, renk: 'ink'}); });
      // Önce işareti ve sonrası aralığı
      const y0 = Yv(p.s), ya = Yv(a), yb = Yv(b), ax = gx + gw + 12;
      s += P(S, `M${gx - 2} ${y0}l-12 -8v16z`, 'ink', 'ink', 1) +
        `<rect x="${ax - 5}" y="${S2(yb)}" width="10" height="${S2(Math.max(3, ya - yb))}" rx="4" style="fill:${S.renk('accent')};opacity:.85"/>` +
        S.ok([ [ax + 12, y0], [ax + 12, (ya + yb) / 2] ], {renk: 'accent', w: 2});
      // Üniteler
      const ux = D ? 20 : 430, uy = D ? 380 : 70, uw = D ? 320 : 190;
      const bw = p.u === 'tam' ? 30 : 50, bh = p.u === 'tam' ? 44 : 72, sira = Math.max(1, Math.floor(uw / (bw + 10)));
      s += S.t(ux + uw / 2, uy - 16, `${p.n} × ${p.u === 'tam' ? 'unidad obtenida de sangre total' : 'unidad de aféresis'}`, orta);
      for (let k = 0; k < p.n; k++) {
        const bx = ux + (k % sira) * (bw + 10) + (uw - Math.min(p.n, sira) * (bw + 10) + 10) / 2, by = uy + Math.floor(k / sira) * (bh + 12);
        s += torba(S, bx, by, bw, bh, [ [0.8, 'warn-soft'] ], {ic: girdap(S, bx - bw * 0.15, by + 12, bw * 1.2, bh - 14)});
      }
      const satir = Math.ceil(p.n / sira), alt = uy + satir * (bh + 12) + 14;
      s += S.t(ux + uw / 2, alt, `cada una +${lo}–${hi} mil/µL`, {a: 'middle', c: 'k b', renk: 'accent'}) +
        S.t(ux + uw / 2, alt + 22, `Después ≈${a}–${b} mil/µL`, {a: 'middle', c: 'b', renk: 'accent'});
      if (p.u === 'af') s += S.t(ux + uw / 2, alt + 44, '1 aféresis = 6–8 unidades de sangre total', {a: 'middle', c: 'k m'});
      return s;
    },
    metin: p => {
      const [lo, hi] = p.u === 'tam' ? [5, 10] : [30, 60], a = p.s + p.n * lo, b = p.s + p.n * hi;
      return `<b>Inicialmente ${p.s} mil/µL:</b> ${trBolge(p.s)}. [[K7 s. 2267]] ${p.n} Con cada ${p.u === 'tam' ? 'unidad preparada a partir de sangre total' : 'unidad de aféresis'} se espera un aumento de ${lo}–${hi} mil/µL y el resultado es ≈${a}–${b} mil/µL. [[K7 s. 2267]] ` + KL25B_OKUMA.hucre[0];
    }
  });

  /* ---------- 7) Kanamada bileşen: 1:1:1, teste dayalı, faktör ---------- */
  function vial(S, x, y, w, h, renk, toz) {
    return `<rect x="${S2(x + w * 0.18)}" y="${S2(y)}" width="${S2(w * 0.64)}" height="${S2(h * 0.12)}" rx="3" style="fill:${S.renk(renk)};stroke:${S.renk('muted')};stroke-width:1.2"/>` +
      P(S, `M${x + w * 0.28} ${y + h * 0.12}V${y + h * 0.2}Q${x} ${y + h * 0.22} ${x} ${y + h * 0.34}V${y + h - 6}Q${x} ${y + h} ${x + 6} ${y + h}H${x + w - 6}Q${x + w} ${y + h} ${x + w} ${y + h - 6}V${y + h * 0.34}Q${x + w} ${y + h * 0.22} ${x + w * 0.72} ${y + h * 0.2}V${y + h * 0.12}Z`, 'paper', 'muted', 1.8) +
      (toz ? P(S, `M${x + 3} ${y + h * 0.78}Q${x + w / 2} ${y + h * 0.72} ${x + w - 3} ${y + h * 0.78}V${y + h - 6}Q${x + w - 3} ${y + h - 3} ${x + w - 8} ${y + h - 3}H${x + 8}Q${x + 3} ${y + h - 3} ${x + 3} ${y + h - 6}Z`, 'chip', 'line', 1) :
        `<rect x="${S2(x + 3)}" y="${S2(y + h * 0.5)}" width="${S2(w - 6)}" height="${S2(h * 0.5 - 4)}" rx="4" style="fill:${S.renk(renk + '-soft')}"/>`);
  }
  function ampul(S, x, y, w, h) {
    return P(S, `M${x + w / 2} ${y}Q${x + w * 0.85} ${y + h * 0.1} ${x + w * 0.62} ${y + h * 0.26}Q${x + w * 0.5} ${y + h * 0.3} ${x + w * 0.62} ${y + h * 0.34}Q${x + w} ${y + h * 0.4} ${x + w} ${y + h * 0.5}V${y + h - 6}Q${x + w} ${y + h} ${x + w - 6} ${y + h}H${x + 6}Q${x} ${y + h} ${x} ${y + h - 6}V${y + h * 0.5}Q${x} ${y + h * 0.4} ${x + w * 0.38} ${y + h * 0.34}Q${x + w * 0.5} ${y + h * 0.3} ${x + w * 0.38} ${y + h * 0.26}Q${x + w * 0.15} ${y + h * 0.1} ${x + w / 2} ${y}Z`, 'paper', 'muted', 1.8) +
      `<rect x="${S2(x + 3)}" y="${S2(y + h * 0.58)}" width="${S2(w - 6)}" height="${S2(h * 0.42 - 4)}" rx="4" style="fill:${S.renk('ok-soft')}"/>`;
  }
  function isitici(S, x, y, w, h, yan) {
    return S.kutu(x, y, w, h, {dolgu: 'chip', renk: 'muted', r: 8}) +
      [0.25, 0.5, 0.75].map(f => P(S, `M${x + w * f} ${y + h - 8}q-5 -6 0 -12t0 -12`, 'none', 'crit', 1.8)).join('') +
      (yan ? S.t(x + w + 10, y + h / 2 + 5, ['calentador', '37 °C'], {c: 'k b', lh: 17}) : S.t(x + w / 2, y - 8, 'calentador 37 °C', {a: 'middle', c: 'k b'}));
  }
  function kanul(S, x, y, dikey) {
    return dikey ? `<rect x="${S2(x - 8)}" y="${S2(y)}" width="16" height="18" rx="3" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:1.4"/>` + S.cizgi([ [x, y + 18], [x, y + 46] ], {renk: 'muted', w: 2.4}) :
      `<rect x="${S2(x)}" y="${S2(y - 8)}" width="18" height="16" rx="3" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:1.4"/>` + S.cizgi([ [x + 18, y], [x + 46, y] ], {renk: 'muted', w: 2.4});
  }
  function teg(S, x, y, w, h, u) {
    let ust = [], alt = [];
    const n = Math.max(2, Math.round(60 * u));
    for (let k = 0; k <= n; k++) {
      const f = k / 60, xx = x + f * w;
      const a = f < 0.22 ? 0 : (h * 0.42) * (1 - Math.exp(-(f - 0.22) * 7)) * (f > 0.75 ? 1 - (f - 0.75) * 0.6 : 1);
      ust.push([xx, y - a]); alt.push([xx, y + a]);
    }
    return S.cizgi([ [x, y], [x + w, y] ], {renk: 'line', w: 1}) + S.cizgi(ust, {renk: 'clin', w: 2.2}) + S.cizgi(alt, {renk: 'clin', w: 2.2});
  }
  VIZ.kl25b_travma = el => SEKIL.sahne(el, {
    baslik: 'Elección de componentes y factores en la hemorragia', vb: [640, 330], vbDar: [360, 520], hareket: true, sure: 18,
    secenek: {id: 'm', ad: 'Situación', liste: [ {d: 'oran', ad: 'Inicio del trauma 1:1:1'}, {d: 'test', ad: 'Según pruebas'}, {d: 'faktor', ad: 'Factor y antifibrinolítico'} ]},
    ciz(S, t, p) {
      const D = S.dar;
      let s = '';
      if (p.m === 'faktor') {
        const xs = D ? [40, 150, 266] : [60, 180, 304], y0 = D ? 40 : 60;
        s += vial(S, xs[0], y0, 62, 104, 'basic', true) + vial(S, xs[1], y0, 62, 104, 'clin', true) + ampul(S, xs[2] + 12, y0 - 6, 34, 112);
        [ ['CCP', 'concentrado de factores'], ['rFVIIa', 'factor recombinante'], ['ATX / ACEA', 'antifibrinolítico'] ].forEach(([a, b], k) => {
          const cx = k === 2 ? xs[2] + 29 : xs[k] + 31;
          s += S.t(cx, y0 + 132, a, orta) + S.t(cx, y0 + 152, D ? b.split(' ')[0] : b, kOrta);
        });
        // Terazi: yarar ağır basarsa faktör eklenir
        const bx = D ? 180 : 520, by = D ? 300 : 116, L = D ? 110 : 92;
        const aci = -9 * (1 - Math.exp(-t * 0.9) * Math.cos(t * 3));
        const c = Math.cos(aci * R), si = Math.sin(aci * R);
        const uc = [ [bx - L * c, by - L * si], [bx + L * c, by + L * si] ];
        s += P(S, `M${bx} ${by}V${by + (D ? 140 : 160)}M${bx - 40} ${by + (D ? 140 : 160)}H${bx + 40}`, 'none', 'muted', 3) +
          S.cizgi([uc[0], uc[1]], {renk: 'ink', w: 3.2}) + S.daire(bx, by, 6, {dolgu: 'ink', renk: 'ink'});
        uc.forEach(([x, y], k) => {
          const py = y + 46;
          s += S.cizgi([ [x, y], [x - 26, py] ], {renk: 'muted', w: 1.2}) + S.cizgi([ [x, y], [x + 26, py] ], {renk: 'muted', w: 1.2}) +
            P(S, `M${x - 32} ${py}Q${x} ${py + 18} ${x + 32} ${py}Z`, 'chip', 'muted', 1.6) +
            (k === 0 ? P(S, `M${x - 18} ${py - 1}L${x - 13} ${py - 26}H${x + 13}L${x + 18} ${py - 1}Z`, 'ok-soft', 'ok', 1.6) :
              P(S, `M${x - 11} ${py - 1}L${x - 8} ${py - 15}H${x + 8}L${x + 11} ${py - 1}Z`, 'crit-soft', 'crit', 1.6)) +
            S.t(x, py + 34, k === 0 ? 'beneficio esperado' : 'riesgo de trombosis', {a: 'middle', c: 'k b', renk: k === 0 ? 'ok' : 'crit'});
        });
        s += S.t(bx, by - (D ? 40 : 52), 'beneficio &gt; riesgo → añadir', {a: 'middle', c: 'b', renk: 'accent'});
        return s;
      }
      const test = p.m === 'test';
      const urun = test ? [ ['CH', 'crit', 1], ['PFC', 'warn-soft', 0], ['Plq', 'warn-soft', 0], ['Crio', 'basic-soft', 0] ] : [ ['CH', 'crit', 1], ['PFC', 'warn-soft', 1], ['Plq', 'warn-soft', 1] ];
      const n = urun.length, bw = D ? (test ? 64 : 80) : (test ? 70 : 84), bh = D ? 84 : 96, bt = 34;
      const xs = D ? (test ? [48, 136, 224, 312] : [60, 180, 300]) : (test ? [74, 164, 254, 344] : [90, 210, 330]);
      const mx = D ? 180 : (test ? 210 : 210), my = D ? 200 : 214, acik = !test || t > 6;
      s += S.cizgi([ [xs[0] - bw / 2 - 16, 22], [xs[n - 1] + bw / 2 + 16, 22] ], {renk: 'muted', w: 3});
      urun.forEach(([ad, r, hep], k) => {
        const x = xs[k], kh = ad === 'Crio' ? bh * 0.68 : bh, kw = ad === 'Crio' ? bw * 0.72 : bw;
        s += S.cizgi([ [x, 22], [x, bt + 4] ], {renk: 'muted', w: 1.6}) +
          torba(S, x - kw / 2, bt, kw, kh, [ [0.86, r] ], {cikis: true, ic: ad === 'Plq' ? girdap(S, x - kw / 2, bt + 18, kw, kh - 18) : ''});
        const hat = [ [x, bt + kh + 8], [x, my - 30], [mx + (k - (n - 1) / 2) * 8, my] ];
        s += S.cizgi(hat, {renk: 'line', w: 3.2});
        if (hep || acik) s += S.akis(hat, t, {renk: r === 'crit' ? 'crit' : r === 'basic-soft' ? 'basic' : 'warn', n: 3, hiz: 0.35, r: 3.6});
        s += S.t(x + 8, bt + kh + (D ? 22 : 26), ad, {c: 'k b'});
        if (!hep) {
          const vy = my - 44;
          s += S.daire(x, vy, 8, {dolgu: acik ? 'ok-soft' : 'paper', renk: acik ? 'ok' : 'muted', w: 1.6}) +
            S.cizgi(acik ? [ [x, vy - 6], [x, vy + 6] ] : [ [x - 6, vy], [x + 6, vy] ], {renk: acik ? 'ok' : 'muted', w: 2});
        }
      });
      // Ortak hat → ısıtıcı → damar yolu
      if (D) {
        s += S.cizgi([ [mx, my], [mx, 236] ], {renk: 'line', w: 3.2}) + isitici(S, mx - 46, 236, 92, 40, true) + S.cizgi([ [mx, 276], [mx, 300] ], {renk: 'line', w: 3.2}) + kanul(S, mx, 300, true) +
          S.akis([ [mx, my], [mx, 300] ], t, {renk: 'crit', n: 3, hiz: 0.5, r: 3.6}) + S.t(mx + 16, 336, 'vía venosa', {c: 'k m'});
      } else {
        s += S.cizgi([ [mx, my], [mx, 254], [420, 254] ], {renk: 'line', w: 3.2}) + isitici(S, 420, 232, 82, 44) + S.cizgi([ [502, 254], [560, 254] ], {renk: 'line', w: 3.2}) + kanul(S, 560, 254) +
          S.akis([ [mx, my], [mx, 254], [560, 254] ], t, {renk: 'crit', n: 5, hiz: 0.3, r: 3.6}) + S.t(590, 284, 'vía venosa', {a: 'middle', c: 'k m'});
      }
      if (test) {
        const px = D ? 30 : 430, py = D ? 362 : 40, pw = D ? 300 : 196, ph = D ? 130 : 150;
        s += S.kutu(px, py, pw, ph, {dolgu: 'paper', renk: 'muted', r: 10}) + S.t(px + pw / 2, py + 22, 'TEG · ROTEM · Sonoclot', {a: 'middle', c: 'k b'}) +
          teg(S, px + 16, py + ph / 2 + 12, pw - 32, ph - 40, S.clamp(t / 6, 0, 1)) +
          S.t(px + pw / 2, py + ph + 22, acik ? 'Se inicia la transfusión del componente según el resultado' : 'Prueba a pie de cama en curso', {a: 'middle', c: 'k b', renk: acik ? 'ok' : 'muted'});
        if (!D) s += S.cizgi([ [px, py + ph - 20], [xs[n - 1] + 20, my - 44] ], {renk: 'muted', w: 1.2, kesik: true});
      } else {
        const k = 1 + Math.floor(t / 3) % 6, cx = D ? 180 : 540;
        s += S.t(cx, D ? 410 : 92, '1 : 1 : 1', {a: 'middle', c: 'buyuk', renk: 'accent'}) +
          S.t(cx, D ? 440 : 124, `${k} CH · ${k} PFC · ${k} Plq`, {a: 'middle', c: 'k b'}) +
          S.t(cx, D ? 462 : 146, 'Por cada CH, una unidad', {a: 'middle', c: 'k m'}) + S.t(cx, D ? 482 : 166, 'de PFC y otra de Plq', {a: 'middle', c: 'k m'});
      }
      return s;
    },
    metin: p => p.m === 'oran' ? KL25B_OKUMA.travma[0] + ' La sangre debe calentarse a 37 °C durante la infusión. [[K7 s. 2266]]' :
      p.m === 'test' ? KL25B_OKUMA.travma[1] + ' Para decidir sobre el PFC y las plaquetas puede usarse el análisis de coagulación a pie de cama, como TEG, ROTEM o Sonoclot. [[K7 s. 2266]]' :
        KL25B_OKUMA.travma[2] + ' Para reducir la pérdida de sangre se suele administrar como profilaxis ácido tranexámico (ATX) o ácido épsilon-aminocaproico (ACEA). [[K7 s. 2268]]'
  });

  /* ---------- 8) Resim: ünite ve set filtresi ---------- */
  VIZ.kl25b_set = el => SEKIL.cizim(el, {
    baslik: 'Unidad de hematíes, filtro del equipo de transfusión y línea de calentamiento',
    giris: 'Compruebe que la unidad corresponde al paciente y localice el filtro de 170 µm, el calentador de sangre a 37 °C y la vía venosa. [[K7 s. 2266]]',
    gorunumler: [
      {ad: 'Equipo de transfusión', resim: '../img/klinik/25b-transfuzyon-seti.webp', en: 1024, boy: 1024,
        noktalar: [
          {x: 510, y: 254, ad: 'Unidad de hematíes', metin: KL25B_OKUMA.set[0]},
          {x: 511, y: 721, ad: 'Filtro en línea', metin: KL25B_OKUMA.set[1]},
          {x: 462, y: 950, ad: 'Línea hacia el paciente', metin: 'En la transfusión intraoperatoria, la sangre debe calentarse a 37 °C durante la infusión. [[K7 s. 2266]] Omitir el calentamiento, sobre todo si se van a administrar más de 2–3 unidades, puede causar hipotermia profunda. [[K7 s. 2266]]'}
        ]},
      {ad: 'Línea de calentamiento', resim: '../img/klinik/25b-isitici-hat.webp', en: 683, boy: 1024,
        noktalar: [
          {x: 341, y: 200, ad: 'Unidad de hematíes', metin: KL25B_OKUMA.set[0]},
          {x: 341, y: 450, ad: 'Filtro de 170 µm', metin: KL25B_OKUMA.set[1]},
          {x: 341, y: 740, ad: 'Calentador (37 °C)', metin: 'En la transfusión intraoperatoria, la sangre se calienta a 37 °C durante la infusión, sobre todo si se van a administrar más de 2–3 unidades; de lo contrario puede producirse hipotermia profunda. [[K7 s. 2266]] La hipotermia y el bajo nivel de 2,3-DPG en la sangre almacenada pueden desplazar conjuntamente la curva de disociación hemoglobina–oxígeno de forma marcada hacia la izquierda. [[K7 s. 2266]]'},
          {x: 416, y: 968, ad: 'Acceso venoso', metin: 'El paciente quirúrgico necesita volumen además de hematíes; para el volumen adicional puede administrarse simultáneamente cristaloide o coloide por una segunda vía venosa. [[K7 s. 2266]]'}
        ]}
    ]
  });

  /* ---------- 9) Resim: kan bankası bileşenleri ---------- */
  VIZ.kl25b_bilesenler = el => SEKIL.cizim(el, {
    baslik: 'Componentes sanguíneos separados de la sangre total',
    giris: 'Compare el volumen, el contenido y las características de conservación del concentrado de hematíes (CH), el plasma fresco congelado, las plaquetas y el crioprecipitado. [[K7 s. 2265]]',
    gorunumler: [{ ad: 'Bolsas de componentes', resim: '../img/klinik/25b-bilesenler.webp', en: 1024, boy: 687, noktalar: [
      { x: 145, y: 345, ad: 'Hematíes (≈250 mL, Hto 70%)', metin: 'Se separan por centrifugación de una unidad de sangre total; se conservan a 1–6 °C (35 días con CPDA-1, 6 semanas con AS-1/3). [[K7 s. 2265]]' },
      { x: 398, y: 345, ad: 'PFC (≈200 mL, congelación rápida)', metin: 'Se congela con rapidez para conservar los factores lábiles V y VIII; debe administrarse en las 24 h siguientes a su descongelación. [[K7 s. 2265]]' },
      { x: 650, y: 365, ad: 'Plaquetas (50–70 mL de plasma)', metin: 'Se obtienen por nueva centrifugación del plasma sobrenadante o por aféresis; se conservan 5 días a 20–24 °C. [[K7 s. 2265]]' },
      { x: 880, y: 415, ad: 'Crioprecipitado (F VIII + fibrinógeno)', metin: 'El precipitado formado al descongelar lentamente el PFC se separa y se vuelve a congelar; es rico en factor VIII y fibrinógeno. [[K7 s. 2265]]' }
    ] }]
  });
})();
