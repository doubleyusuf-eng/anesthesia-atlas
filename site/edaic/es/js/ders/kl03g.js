(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ================= ortak yardımcılar ================= */
  const f = (v) => (Math.round(+v * 10) / 10).toString();
  const G = (S, ox, oy, sc) => ({ S, sc, P: (x, y) => [ox + x * sc, oy + y * sc] });
  const LP = (g, a) => a.map((p) => g.P(p[0], p[1]));
  const KAS = 'var(--kl03g-kas)', KAS2 = 'var(--kl03g-kas2)';
  // taban koordinatlı SVG yolunu ekrana taşı (yalnız mutlak M/L/C/Q/Z komutları)
  const P2 = (g, d) => d.replace(/(-?\d+(?:\.\d+)?)[ ,]+(-?\d+(?:\.\d+)?)/g, (m, x, y) => { const p = g.P(+x, +y); return f(p[0]) + ' ' + f(p[1]); });
  const pth = (S, d, o = {}) => `<path d="${d}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'muted')};stroke-width:${o.w || 1.4};opacity:${o.op ?? 1};stroke-linejoin:round;stroke-linecap:round${o.kesik ? ';stroke-dasharray:5 4' : ''}"/>`;
  const yol = (g, d, o) => pth(g.S, P2(g, d), o);
  // köşeleri yuvarlatılmış çoklu çizgi (ekran koordinatı)
  const yumus = (P, r) => {
    let d = `M${f(P[0][0])} ${f(P[0][1])}`;
    for (let i = 1; i < P.length - 1; i++) {
      const a = P[i - 1], b = P[i], c = P[i + 1];
      const l1 = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, l2 = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1;
      const r1 = Math.min(r, l1 / 2), r2 = Math.min(r, l2 / 2);
      d += `L${f(b[0] - (b[0] - a[0]) * r1 / l1)} ${f(b[1] - (b[1] - a[1]) * r1 / l1)}Q${f(b[0])} ${f(b[1])} ${f(b[0] + (c[0] - b[0]) * r2 / l2)} ${f(b[1] + (c[1] - b[1]) * r2 / l2)}`;
    }
    const z = P[P.length - 1];
    return d + `L${f(z[0])} ${f(z[1])}`;
  };
  // damar: iki kenarlı boru + parlak orta çizgi
  const tup = (g, pts, col, w, o = {}) => {
    const S = g.S, d = yumus(LP(g, pts), 12 * g.sc), ww = (w || 13) * g.sc, op = o.soluk ? 0.3 : 1;
    const st = (c, sw, op2) => `<path d="${d}" style="fill:none;stroke:${S.renk(c)};stroke-width:${f(sw)};opacity:${op2};stroke-linecap:round;stroke-linejoin:round"/>`;
    return st(o.cizgi || 'muted', ww + 3, op) + st(col, ww, op) + st('paper', Math.max(1, ww * 0.2), 0.35 * op);
  };
  const tx = (g, x, y, s, o) => { const p = g.P(x, y); return g.S.t(p[0], p[1], s, o); };
  const okg = (g, pts, renk, w, o = {}) => g.S.ok(LP(g, pts), Object.assign({ renk, w: w || 3 }, o));
  const akg = (g, pts, t, renk, o) => g.S.akis(LP(g, pts), t, Object.assign({ renk, r: 3 }, o));
  const rz = (g, x, y, s, o) => { const p = g.P(x, y); return g.S.rozet(p[0], p[1], s, o); };
  const ell = (S, cx, cy, rx, ry, o = {}) => `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'ink')};stroke-width:${o.w || 1.6};opacity:${o.op ?? 1}${o.kesik ? ';stroke-dasharray:5 4' : ''}"/>`;
  const ellg = (g, cx, cy, rx, ry, o) => { const p = g.P(cx, cy); return ell(g.S, p[0], p[1], rx * g.sc, ry * g.sc, o); };
  const no = (g, x, y, n, akt) => rz(g, x, y, String(n), { w: 22, dolgu: akt ? 'accent' : 'paper', renk: akt ? 'accent' : 'muted', yazi: akt ? 'paper' : 'ink' });
  const rzW = (s) => Math.round(String(s).length * 7.4 + 18);
  const rozet = (S, x, y, s, renk) => S.rozet(x + rzW(s) / 2, y, s, { w: rzW(s), dolgu: renk + '-soft', renk });
  const lejant = (S, x, y, items, sec, lh) => items.map((m, i) => S.t(x, y + i * (lh || 19), m, { c: i === sec ? 'b k' : 'k', renk: i === sec ? 'accent' : null })).join('');
  // yarım daire gösterge (u: 0–1)
  const gosterge = (S, x, y, r, u, ad, renk, alt) => {
    const k = S.clamp(u, 0, 1);
    const arc = (u0, u1, c) => { const a0 = Math.PI * (1 - u0), a1 = Math.PI * (1 - u1); return `<path d="M${f(x + Math.cos(a0) * r)} ${f(y - Math.sin(a0) * r)}A${r} ${r} 0 0 1 ${f(x + Math.cos(a1) * r)} ${f(y - Math.sin(a1) * r)}" style="fill:none;stroke:${S.renk(c)};stroke-width:7;stroke-linecap:round"/>`; };
    const a = Math.PI * (1 - k);
    return arc(0, 1, 'line') + (k > 0.01 ? arc(0, k, renk) : '') + S.cizgi([[x, y], [x + Math.cos(a) * (r - 6), y - Math.sin(a) * (r - 6)]], { renk: 'ink', w: 2.5 }) + S.daire(x, y, 3.5, { dolgu: 'ink', renk: 'ink' }) +
      S.t(x, y + 19, ad, { a: 'middle', c: 'b k' }) + (alt ? S.t(x, y + 35, alt, { a: 'middle', c: 'k', renk }) : '');
  };
  // yatay akım çubuğu
  const cubuk = (S, x, y, w, v, ad, renk) => S.t(x, y - 6, ad, { c: 'k' }) + S.kutu(x, y, w, 12, { dolgu: 'line', renk: 'line', r: 6 }) + S.kutu(x, y, Math.max(8, w * S.clamp(v, 0, 1)), 12, { dolgu: renk, renk, r: 6 });

  /* ================= gerçek biçimli kalp kesiti (önden, hastaya karşıdan) ================= */
  const V = {
    SVC: [[30, 14], [30, 70]], IVC: [[2, 198], [2, 112], [18, 102]], PV1: [[218, 80], [184, 82]], PV2: [[218, 102], [184, 100]],
    Ao: [[111, 126], [111, 46], [124, 30], [146, 27], [162, 36], [172, 56]], PA: [[88, 126], [88, 54], [76, 40], [52, 38]], PAs: [[88, 62], [104, 52]]
  };
  const CH = {
    RA: 'M16 74 C16 64 28 60 40 62 C56 59 80 62 90 68 C95 72 95 78 95 84 L95 109 C95 113 92 115 88 115 L28 115 C20 115 14 108 14 98 Z',
    LA: 'M105 84 C105 74 112 66 124 64 C140 61 172 62 182 70 C187 76 187 84 187 90 L187 108 C187 113 183 115 178 115 L112 115 C108 115 105 112 105 109 Z',
    KUT: 'M12 118 L191 118 C195 150 181 186 134 205 C108 199 80 199 54 192 C29 183 14 158 12 118 Z',
    RV: 'M22 123 L95 123 C95 141 96 158 99 176 C90 186 72 188 56 182 C38 174 26 154 22 123 Z',
    RVk: 'M32 130 L89 130 C89 143 90 156 92 167 C84 175 72 177 61 172 C46 165 35 150 32 130 Z',
    RVh: 'M60 132 L90 132 C90 146 90 156 92 164 C84 170 72 168 66 160 C61 152 60 142 60 132 Z',
    LV: 'M105 123 L181 123 C185 147 173 176 134 196 C122 190 112 184 106 176 C104 158 104 141 105 123 Z',
    LVh: 'M110 129 L140 129 C142 141 137 153 127 162 C118 156 112 148 110 129 Z'
  };
  const KAPAK = { T: ['M30 116 C34 124 42 128 50 127', 'M82 116 C78 124 68 128 60 127'], M: ['M118 116 C122 124 130 128 138 127', 'M170 116 C166 124 156 128 148 127'] };

  function kalp(g, o = {}) {
    const S = g.S, r = o.renk || {}, sol = o.soluk || {}, cv = o.cerceve || {}, yok = o.yok || [];
    const op = (k) => (sol[k] ? 0.3 : 1);
    const yolV = (k) => (o.swap && (k === 'Ao' || k === 'PA') ? V[k === 'Ao' ? 'PA' : 'Ao'] : V[k]);
    const oda = (k, d, def) => yol(g, d, { dolgu: r[k] || def, renk: cv[k] || 'muted', w: cv[k] ? 3 : 1.3, op: op(k) });
    let s = '';
    if (!yok.includes('SVC')) s += tup(g, V.SVC, r.SVC || 'basic-soft', 13, { soluk: sol.SVC });
    if (!yok.includes('IVC')) s += tup(g, V.IVC, r.IVC || 'basic-soft', 13, { soluk: sol.IVC });
    if (!yok.includes('PV')) s += tup(g, V.PV1, r.PV || 'crit-soft', 9) + tup(g, V.PV2, r.PV || 'crit-soft', 9);
    s += yol(g, CH.RA, { renk: KAS, w: 7 * g.sc }) + yol(g, CH.LA, { renk: KAS, w: 7 * g.sc });
    s += oda('RA', CH.RA, 'basic-soft') + oda('LA', CH.LA, 'crit-soft');
    s += yol(g, CH.KUT, { dolgu: KAS, renk: KAS2, w: 1.6 });
    s += oda('RV', o.kucukRV ? CH.RVh : o.kalinRV ? CH.RVk : CH.RV, 'basic-soft') + oda('LV', o.kucukLV ? CH.LVh : CH.LV, 'crit-soft');
    const ky = o.kapakYok || [];
    ['T', 'M'].forEach((k) => { if (!ky.includes(k)) s += KAPAK[k].map((d) => yol(g, d, { renk: 'ink', w: 1.5 })).join(''); });
    if (!yok.includes('PA')) s += (o.swap ? '' : tup(g, V.PAs, r.PA || 'basic-soft', 10, { soluk: sol.PA })) + tup(g, yolV('PA'), r.PA || 'basic-soft', o.paW || 13, { soluk: sol.PA });
    if (!yok.includes('Ao')) s += tup(g, yolV('Ao'), r.Ao || 'crit-soft', o.aoW || 13, { soluk: sol.Ao });
    if (o.etiket !== false) {
      const kisa = S.dar || o.kisa, gz = o.gizle || [], pos = o.pos || {};
      const L = (k, x, y, str, a) => (gz.includes(k) ? '' : tx(g, (pos[k] || [x, y])[0], (pos[k] || [x, y])[1], str, { a, c: 'k' }));
      s += L('RA', 48, 96, kisa ? 'AD' : 'Aurícula derecha', 'middle') + L('LA', 150, 96, kisa ? 'AI' : 'Aurícula izquierda', 'middle');
      s += L('RV', 60, 156, kisa ? 'VD' : 'Ventrículo derecho', 'middle') + L('LV', 142, 156, kisa ? 'VI' : 'Ventrículo izquierdo', 'middle');
      s += L('SVC', 22, 12, 'VCS', 'end') + L('IVC', 9, 196, 'VCI', 'start') + L('PV', 204, 73, 'VP', 'middle');
      s += L('PA', 58, 27, o.swap ? 'Aorta' : 'PA', 'middle') + L('Ao', 150, 19, o.swap ? 'PA' : 'Aorta', 'middle');
    }
    return s;
  }
  // boru içinde daralma (c merkez, u boru yönü, w boru genişliği, n içeri girme 0–w/2)
  const darTup = (g, c, u, w, n, renk) => {
    const L = Math.hypot(u[0], u[1]), ux = u[0] / L, uy = u[1] / L, vx = -uy, vy = ux, h = w / 2, b = 7;
    const ucg = (sg) => {
      const e = [c[0] + vx * h * sg, c[1] + vy * h * sg], ic = [c[0] + vx * (h - n) * sg, c[1] + vy * (h - n) * sg];
      return [[e[0] - ux * b, e[1] - uy * b], ic, [e[0] + ux * b, e[1] + uy * b]];
    };
    return g.S.cizgi(LP(g, ucg(1)), { renk: renk || 'warn', dolgu: renk || 'warn', w: 1.2 }) + g.S.cizgi(LP(g, ucg(-1)), { renk: renk || 'warn', dolgu: renk || 'warn', w: 1.2 });
  };
  const psDar = (g, n, y) => darTup(g, [88, y || 108], [0, 1], 13, Math.min(6.5, n));
  const PDA = (g, o = {}) => tup(g, [[110, 68], [89, 68]], o.renk || 'accent-soft', 8, { soluk: o.soluk, cizgi: o.cizgi });
  const delik = (g, x, y, rx, ry, akt, renk) => ellg(g, x, y, rx, ry, { dolgu: akt ? (renk || 'accent') : 'paper', renk: akt ? (renk || 'accent') : 'muted', w: 1.4 });
  const ASD = (g, akt) => delik(g, 100, 95, 4.5, 8, akt);
  const VSD = (g, akt, r) => delik(g, 100.5, 142, 4.5, r || 9, akt);
  const AKIS = {
    ven: [[30, 16], [30, 80], [44, 104], [52, 140], [78, 156], [88, 120], [88, 52], [76, 40], [54, 38]],
    art: [[216, 91], [160, 96], [148, 140], [120, 152], [111, 118], [111, 46], [124, 30], [146, 27], [162, 36], [172, 56]],
    pa: [[88, 120], [88, 52], [76, 40], [54, 38]], ao: [[111, 118], [111, 46], [124, 30], [146, 27], [162, 36], [172, 56]]
  };
  const Z = (S) => (S.dar ? { g: G(S, 46, 26, 1.3), px: 12, py: 322, pw: 356 } : { g: G(S, 66, 28, 1.36), px: 396, py: 26, pw: 234 });
  const subklavyen = (g, col) => tup(g, [[124, 31], [122, 4]], col || 'crit-soft', 7);
  const BTT = (g) => tup(g, [[122, 6], [90, 0], [62, 6], [58, 36]], 'ok', 6) + subklavyen(g);

  /* ================= 1. sınıflama: grup başına mekanizma ================= */
  const SNM = {
    o: 'Los defectos que obstruyen la salida del ventrículo izquierdo (coartación aórtica, estenosis aórtica) producen insuficiencia cardiaca congestiva; en la salida derecha hay estenosis de la válvula pulmonar. [[K7 s. 779–780]]',
    s: 'La sangre oxigenada vuelve al corazón derecho a través de una CIV, una CIA o un DAP; si el flujo pulmonar aumenta de forma notable, predomina la insuficiencia cardiaca. [[K7 s. 779–780]]',
    a: 'La sangre desoxigenada pasa a la circulación sistémica y produce cianosis; en el Fallot, la atresia pulmonar y la atresia tricúspide el flujo pulmonar disminuye. [[K7 s. 779]] [[K7 s. 781]]',
    b: 'En la transposición, el truncus, el ventrículo único, la doble salida del ventrículo derecho, el drenaje venoso pulmonar anómalo total y el corazón izquierdo hipoplásico, el flujo pulmonar aumenta a pesar del cortocircuito de derecha a izquierda. [[K7 s. 779–781]]',
    e: 'Seis defectos que permiten llegar a la edad adulta sin tratamiento: válvula aórtica bicúspide, coartación aórtica, estenosis de la válvula pulmonar, CIA ostium secundum, CIV y DAP. [[K7 s. 779]]'
  };
  const fAoYol = [[101, 142], [107, 124], [111, 104], [111, 46], [124, 30], [146, 27], [162, 36], [172, 56]];
  VIZ.kl03g_siniflama = (el) => SEKIL.sahne(el, {
    vb: [640, 330], vbDar: [380, 560], hareket: true, sure: 12,
    secenek: { id: 'k', ad: 'Grupo', liste: [{ d: 'o', ad: 'Obstrucción' }, { d: 's', ad: 'Izquierda-derecha' }, { d: 'a', ad: 'Derecha-izquierda, flujo ↓' }, { d: 'b', ad: 'Derecha-izquierda, flujo ↑' }, { d: 'e', ad: 'Hasta la edad adulta' }] },
    ciz: (S, t, p) => {
      const { g, px, py, pw } = Z(S), k = p.k;
      let s = '';
      if (k === 'o') {
        s += kalp(g, {});
        s += psDar(g, 4.5) + darTup(g, [111, 110], [0, 1], 13, 4) + darTup(g, [167, 45], [10, 19], 13, 5);
        s += akg(g, AKIS.ven, t, 'basic', { n: 6, hiz: 0.12 }) + akg(g, AKIS.art, t, 'crit', { n: 6, hiz: 0.1 });
        s += no(g, 186, 44, 1, 1) + no(g, 124, 108, 2, 1) + no(g, 74, 108, 3, 1);
      } else if (k === 's') {
        s += kalp(g, { paW: 17 }) + PDA(g, { renk: 'crit-soft', cizgi: 'accent' }) + ASD(g, 1) + VSD(g, 1);
        s += okg(g, [[118, 95], [82, 95]], 'crit', 3) + okg(g, [[124, 142], [78, 142]], 'crit', 3) + okg(g, [[108, 68], [91, 68]], 'crit', 2.5);
        s += akg(g, AKIS.ven, t, 'basic', { n: 5, hiz: 0.12 }) + akg(g, AKIS.pa, t, 'crit', { n: 4, hiz: 0.3 }) + akg(g, AKIS.art, t, 'crit', { n: 5, hiz: 0.1 });
      } else if (k === 'a') {
        s += kalp(g, { yok: ['Ao'], kalinRV: true, paW: 8 }) + psDar(g, 5) + VSD(g, 1) + tup(g, fAoYol, 'accent-soft', 14);
        s += okg(g, [[66, 152], [92, 146], [104, 128]], 'basic', 3);
        s += akg(g, [[30, 16], [30, 80], [52, 140], [92, 146], [107, 124], [111, 46], [124, 30], [146, 27], [162, 36]], t, 'basic', { n: 6, hiz: 0.12 });
        s += akg(g, AKIS.pa, t, 'basic', { n: 2, hiz: 0.2 }) + akg(g, [[216, 91], [160, 96], [148, 140], [118, 140], [111, 104], [111, 46], [124, 30], [146, 27]], t, 'crit', { n: 5, hiz: 0.1 });
      } else if (k === 'b') {
        s += kalp(g, { swap: true, paW: 17, renk: { Ao: 'basic-soft', PA: 'crit-soft' } }) + PDA(g, { renk: 'accent-soft', cizgi: 'accent' }) + ASD(g, 1);
        s += okg(g, [[114, 95], [86, 95]], 'accent', 2.5, { cift: true }) + okg(g, [[108, 68], [91, 68]], 'accent', 2.5, { cift: true });
        s += akg(g, AKIS.ven, t, 'basic', { n: 6, hiz: 0.12 }) + akg(g, AKIS.art, t, 'crit', { n: 9, hiz: 0.12 });
      } else {
        s += kalp(g, {}) + PDA(g, { renk: 'accent-soft', cizgi: 'accent' }) + ASD(g, 1) + VSD(g, 1);
        s += psDar(g, 3.5) + darTup(g, [167, 45], [10, 19], 13, 4);
        s += yol(g, 'M104.5 112 Q111 104 117.5 112', { renk: 'accent', w: 2.5 });
        [[1, 124, 108], [2, 186, 44], [3, 74, 108], [4, 100, 82], [5, 100, 166], [6, 100, 56]].forEach(([n, x, y]) => { s += no(g, x, y, n, 1); });
      }
      if (k === 'e') {
        s += S.t(px, py + 8, 'Supervivencia hasta la edad adulta sin tratamiento', { c: 'b k' });
        const L = ['1  Válvula aórtica bicúspide', '2  Coartación aórtica', '3  Estenosis de la válvula pulmonar', '4  CIA ostium secundum', '5  CIV', '6  DAP'];
        s += S.dar ? lejant(S, px, py + 34, L.slice(0, 3)) + lejant(S, px + 180, py + 34, L.slice(3)) : lejant(S, px, py + 36, L, -1, 22);
        return s;
      }
      const Q = { o: [0.5, 0.5], s: [0.95, 0.5], a: [0.22, 0.5], b: [0.95, 0.5] }[k];
      s += S.t(px, py + 8, 'Flujo (esquemático)', { c: 'k m' });
      s += cubuk(S, px, py + 36, pw, Q[0], 'Flujo pulmonar (Qp)', 'basic') + cubuk(S, px, py + 76, pw, Q[1], 'Flujo sistémico (Qs)', 'crit');
      const sn = { o: ['Insuficiencia cardiaca', 'warn'], s: ['Insuficiencia cardiaca', 'warn'], a: ['Cianosis', 'basic'], b: ['Cianosis', 'basic'] }[k];
      s += rozet(S, px, py + 116, sn[0], sn[1]);
      const L = { o: ['1  Coartación aórtica', '2  Estenosis aórtica', '3  Estenosis de la válvula pulmonar'], s: ['CIV · CIA · DAP', 'La sangre oxigenada vuelve al corazón derecho'], a: ['Fallot · atresia pulmonar', 'atresia tricúspide'], b: ['Transposición (dibujada) · truncus', 'ventrículo único · SCIH y otros'] }[k];
      s += lejant(S, px, py + 152, L);
      return s;
    },
    metin: (p) => SNM[p.k]
  });

  /* ================= 2. eritrositoz (gerçek eğri; korunur) ================= */
  const eKap = (x) => 20 + 1.5 * (x - 40), eVis = (x) => Math.min(100, 10 * Math.exp(0.045 * (x - 40))), eSun = (x) => Math.max(0, eKap(x) * (1 - 1.4 * eVis(x) / 100));
  VIZ.kl03g_eritrositoz = (el) => SEKIL.grafik(el, {
    vb: [640, 340], vbDar: [380, 380],
    x: { min: 40, max: 80, ad: 'Hematocrito (%)', adimlar: [40, 50, 60, 65, 70, 80] }, y: { min: 0, max: 100, ad: 'Valor relativo (esquemático)', adimlar: [0, 50, 100] },
    param: [{ id: 'h', ad: 'Hematocrito', min: 40, max: 80, adim: 1, deger: 58, birim: '%' }],
    secenek: { id: 'b', ad: 'Síntomas de hiperviscosidad', liste: [{ d: '0', ad: 'Sin síntomas' }, { d: '1', ad: 'Con síntomas' }] },
    egriler: [{ f: eKap, ad: 'Capacidad de transporte de oxígeno', renk: 'ok' }, { f: eVis, ad: 'Viscosidad sanguínea', renk: 'warn' }, { f: eSun, ad: 'Aporte de oxígeno', renk: 'accent', w: 4 }],
    noktalar: (p) => [{ x: p.h, y: eSun(p.h), ad: 'Seleccionado' }],
    dikey: () => [{ x: 65, ad: '65%' }],
    okuma: (p) => {
      const rz2 = (a, c) => `<b style="color:var(--${c})">${a}.</b> `;
      const not = '<br><small>Eritropoyetina ↑ (riñón) → masa eritrocitaria ↑ [[K7 s. 780]]</small>';
      if (p.b === '1') return rz2('Eritrocitosis descompensada', 'crit') + 'No se ha logrado el equilibrio; hay síntomas de hiperviscosidad y riesgo de trombosis, sobre todo de ictus. La deshidratación agrava el riesgo; el mayor riesgo se da en niños menores de 4 años. [[K7 s. 780]]' + not;
      if (p.h < 65) return rz2('Eritrocitosis compensada', 'ok') + 'La oxigenación tisular ha vuelto a la normalidad, el hematocrito es estable y por lo general inferior al 65%; por lo general no se recomienda la flebotomía. [[K7 s. 780]]' + not;
      return rz2('Límite', 'warn') + 'El criterio del libro para no recomendar la flebotomía es la ausencia de síntomas junto con un hematocrito inferior al 65%; en este paciente no se cumple el segundo criterio. [[K7 s. 780]]' + not;
    }
  });

  /* ================= 3. cerrahiden sağ kalanlarda sorunlar: kalpteki yerleri ================= */
  const SOR = [
    { d: 'ar', ad: 'Arritmia', yer: [36, 60], m: 'Las arritmias figuran entre los problemas más frecuentes en quienes sobreviven a la cirugía de una cardiopatía congénita. Antes de la intervención se evalúa el ritmo cardiaco. [[K7 s. 781–782]]' },
    { d: 'hx', ad: 'Hipoxemia', yer: [178, 28], r: ['Alto riesgo: enfermedad cianótica', 'crit'], m: 'La mezcla de sangre desoxigenada en la aorta produce hipoxemia; la cardiopatía congénita cianótica es un criterio de alto riesgo en la cirugía no cardiaca. [[K7 s. 782]] La hipoxemia crónica provoca eritrocitosis. [[K7 s. 780]]' },
    { d: 'ph', ad: 'HTP', yer: [80, 28], r: ['Criterio de alto riesgo', 'crit'], m: 'El flujo pulmonar aumentado durante mucho tiempo eleva de forma irreversible la RVP y el ventrículo derecho se hipertrofia; la hipertensión pulmonar primaria o secundaria es un criterio de alto riesgo. [[K7 s. 782]] [[K7 s. 784]]' },
    { d: 'sn', ad: 'Shunt residual', yer: [100, 166], r: ['Riesgo intermedio: cortocircuito intracardiaco', 'warn'], m: 'Tras la reparación puede persistir un cortocircuito; el cortocircuito intracardiaco es un criterio de riesgo intermedio en la cirugía no cardiaca. [[K7 s. 782]]' },
    { d: 'pe', ad: 'Embolia paradójica', yer: [100, 82], m: 'Sea cual sea la dirección del cortocircuito, se eliminan con esmero las burbujas de aire y las partículas de los líquidos intravenosos; de lo contrario puede producirse una embolia paradójica cerebral o coronaria. [[K7 s. 784]]' },
    { d: 'en', ad: 'Endocarditis', yer: [160, 138], m: 'La endocarditis bacteriana es uno de los problemas frecuentes de los supervivientes; incluso tras la corrección completa del defecto se valora por separado la necesidad de profilaxis antibiótica. [[K7 s. 781–782]]' }
  ];
  const ekg = (S, x, y, w, t) => {
    const beats = [0.04, 0.2, 0.31, 0.55, 0.64, 0.86];
    let d = `M${f(x)} ${f(y)}`;
    beats.forEach((b, i) => { const bx = x + b * w; d += `L${f(bx - 6)} ${f(y)}L${f(bx - 3)} ${f(y + 4)}L${f(bx)} ${f(y - 30 + (i % 2) * 6)}L${f(bx + 3)} ${f(y + 8)}L${f(bx + 6)} ${f(y)}`; if (i % 2 === 0) d += `L${f(bx + 16)} ${f(y)}Q${f(bx + 22)} ${f(y - 8)} ${f(bx + 28)} ${f(y)}`; });
    d += `L${f(x + w)} ${f(y)}`;
    const cx = x + ((t * 0.12) % 1) * w;
    return S.kutu(x - 6, y - 44, w + 12, 62, { dolgu: 'paper', renk: 'line', r: 8 }) + pth(S, d, { renk: 'ok', w: 2 }) + S.daire(cx, y - 2, 4, { dolgu: 'accent', renk: 'paper', w: 1 });
  };
  VIZ.kl03g_risk = (el) => SEKIL.sahne(el, {
    vb: [640, 330], vbDar: [380, 560], hareket: true, sure: 12,
    secenek: { id: 'r', ad: 'Problema', liste: SOR.map((z) => ({ d: z.d, ad: z.ad })) },
    ciz: (S, t, p) => {
      const { g, px, py, pw } = Z(S), k = p.r, si = SOR.findIndex((z) => z.d === k);
      let s = kalp(g, { kalinRV: k === 'ph', paW: k === 'ph' ? 18 : 13, renk: k === 'hx' ? { Ao: 'accent-soft' } : {}, cerceve: k === 'ph' ? { RV: 'warn' } : {} });
      s += ASD(g, k === 'pe');
      s += g.S.cizgi(LP(g, [[100.5, 132], [100.5, 152]]), { renk: 'ok', w: 4 * g.sc });
      if (k === 'ar') { const q = g.P(36, 70), pu = 6 + 3 * Math.abs(Math.sin(t * 4)); s += g.S.daire(q[0], q[1], pu, { dolgu: 'warn', renk: 'warn', w: 1 }) + yol(g, 'M36 70 C50 90 70 104 92 118', { renk: 'warn', w: 1.6, kesik: true }); }
      if (k === 'hx') { s += VSD(g, 1, 6) + okg(g, [[70, 150], [96, 144], [106, 126]], 'basic', 2.5) + akg(g, AKIS.ao, t, 'basic', { n: 4, hiz: 0.15 }) + akg(g, AKIS.ao, t + 3, 'crit', { n: 4, hiz: 0.15 }); }
      if (k === 'ph') { s += yol(g, 'M70 36 Q76 26 84 38', { renk: 'warn', w: 3 }) + yol(g, 'M80 48 Q74 44 70 46', { renk: 'warn', w: 3 }); }
      if (k === 'sn') { s += yol(g, 'M100.5 140 L100.5 144', { renk: 'paper', w: 4 * g.sc }) + akg(g, [[126, 142], [100, 142], [76, 142]], t, 'crit', { n: 4, hiz: 0.35 }); }
      if (k === 'pe') { const yolPe = LP(g, [[2, 196], [2, 112], [18, 102], [60, 98], [100, 95], [140, 98], [150, 140], [118, 152], [111, 110], [111, 46], [124, 30], [122, 2]]); const b = S.boyunca(yolPe, (t * 0.1) % 1); s += S.daire(b[0], b[1], 6, { dolgu: 'paper', renk: 'basic', w: 2 }) + subklavyen(g) + S.cizgi(yolPe, { renk: 'accent', w: 1.4, kesik: true }); }
      if (k === 'en') { [[158, 128, 4], [163, 132, 3.2], [154, 133, 2.8], [160, 136, 2.4]].forEach(([x, y, r]) => { s += g.S.daire(...g.P(x, y), r * g.sc, { dolgu: 'warn', renk: 'crit', w: 1 }); }); }
      SOR.forEach((z, i) => { s += no(g, z.yer[0], z.yer[1], i + 1, i === si); });
      const L = SOR.map((z, i) => (i + 1) + '  ' + z.ad);
      s += S.dar ? lejant(S, px, py + 6, L.slice(0, 3), si) + lejant(S, px + 180, py + 6, L.slice(3), si - 3) : lejant(S, px, py + 6, L, si);
      const my = py + (S.dar ? 84 : 142);
      if (k === 'ar') s += ekg(S, px + 6, my + 50, pw - 12, t);
      if (k === 'hx') s += gosterge(S, px + pw / 2, my + 52, 34, 0.35, 'SpO₂', 'basic', 'baja');
      if (k === 'ph') s += gosterge(S, px + pw / 2, my + 52, 34, 0.88, 'RVP', 'warn', 'alta');
      if (k === 'sn') s += rozet(S, px, my + 20, 'Fuga por el borde del parche', 'crit');
      if (k === 'pe') s += rozet(S, px, my + 20, 'Aire / partículas en la vía i.v.', 'basic') + rozet(S, px, my + 54, '→ cerebro, coronarias', 'crit');
      if (k === 'en') s += rozet(S, px, my + 20, 'Vegetación en la válvula', 'warn');
      const rr = SOR[si].r;
      if (rr) s += rozet(S, px, my + (S.dar ? 118 : 112), rr[0], rr[1]);
      return s;
    },
    metin: (p) => SOR.find((z) => z.d === p.r).m
  });

  /* ================= 4. pulmoner stenoz ================= */
  const psKalp = (g, t) => {
    let s = kalp(g, { yok: ['PA'], kalinRV: true, cerceve: { RV: 'warn' } });
    s += tup(g, V.PAs, 'basic-soft', 10) + tup(g, [[88, 126], [88, 100]], 'basic-soft', 13) + tup(g, [[88, 60], [76, 42], [52, 38]], 'basic-soft', 13);
    s += yol(g, 'M81.5 102 C74 90 70 74 78 62 C82 55 94 55 98 62 C106 74 102 90 94.5 102 Z', { dolgu: 'basic-soft', renk: 'muted', w: 1.5 });
    s += yol(g, 'M81.5 108 Q83 98 87 95', { renk: 'warn', w: 3 }) + yol(g, 'M94.5 108 Q93 98 89 95', { renk: 'warn', w: 3 });
    s += akg(g, [[60, 160], [86, 150], [88, 120], [88, 96], [88, 64]], t, 'basic', { n: 5, hiz: 0.35 });
    s += ASD(g, 1) + okg(g, [[84, 95], [118, 95]], 'basic', 2.2, { kesik: true });
    return s;
  };
  VIZ.kl03g_ps = (el) => SEKIL.sahne(el, {
    vb: [640, 330], vbDar: [380, 560], hareket: true, sure: 10,
    secenek: { id: 'k', ad: 'Vista', liste: [{ d: 'a', ad: 'Anatomía' }, { d: 'h', ad: 'Objetivo anestésico' }] },
    ciz: (S, t, p) => {
      const { g, px, py, pw } = Z(S);
      let s = psKalp(g, t);
      if (p.k === 'a') {
        [[1, 36, 182], [2, 70, 104], [3, 108, 58], [4, 120, 84]].forEach(([n, x, y]) => { s += no(g, x, y, n, 1); });
        s += lejant(S, px, py + 6, ['1  Hipertrofia concéntrica del VD', '2  Válvula con abombamiento y velos fusionados', '3  Dilatación postestenótica', '4  FOP/CIA: derecha-izquierda (posible)']);
        const by = py + (S.dar ? 104 : 112), bw = pw - 20;
        s += S.t(px, by, 'Presión sistólica (esquemática)', { c: 'k m' });
        s += cubuk(S, px, by + 26, bw, 0.95, 'Ventrículo derecho', 'warn') + cubuk(S, px, by + 66, bw, 0.32, 'Arteria pulmonar', 'basic');
        const x1 = px + bw * 0.32, x2 = px + bw * 0.95, yb = by + 98;
        s += S.ok([[x1, yb], [x2, yb]], { renk: 'crit', w: 2, cift: true }) + S.t((x1 + x2) / 2, yb + 20, 'Grave: > 60–80 mm Hg', { a: 'middle', c: 'b k', renk: 'crit' });
      } else {
        s += okg(g, [[30, -2], [30, 22]], 'ok', 4) + okg(g, [[2, 214], [2, 190]], 'ok', 4) + yol(g, 'M58 40 C58 30 72 26 80 34', { renk: 'warn', w: 3 });
        const gy = py + 50, d = pw / 3;
        s += gosterge(S, px + d / 2, gy, 30, 0.62, 'FC', 'ok', 'normal–ligeramente ↑') + gosterge(S, px + d * 1.5, gy, 30, 0.82, 'Precarga', 'ok', '↑') + gosterge(S, px + d * 2.5, gy, 30, 0.18, 'RVP', 'warn', '↑ evitar');
        s += lejant(S, px, gy + 76, ['La taquicardia excesiva altera el llenado ventricular', 'Hipoxemia, hipercapnia → RVP ↑']);
      }
      return s;
    },
    metin: (p) => (p.k === 'a' ? 'La válvula suele estar deformada, bicúspide o tricúspide; los velos están parcialmente fusionados, con abombamiento sistólico en la ecocardiografía. En la estenosis grave el gradiente supera 60–80 mm Hg según la edad; si hay FOP o CIA puede haber un cortocircuito de derecha a izquierda. [[K7 s. 783]]' : 'El gasto cardiaco depende de una frecuencia cardiaca elevada, pero un aumento excesivo altera el llenado ventricular; el objetivo es una frecuencia cardiaca normal o ligeramente elevada, una precarga aumentada y evitar el aumento de la RVP. En el paciente sintomático el primer tratamiento suele ser la valvuloplastia percutánea con balón. [[K7 s. 783]]')
  });

  /* ================= 5. SVR/PVR dengesi ================= */
  VIZ.kl03g_denge = (el) => SEKIL.sahne(el, {
    vb: [640, 330], vbDar: [380, 600], hareket: true, sure: 10,
    param: [{ id: 'd', ad: 'Defecto (0 pequeño – 1 grande)', min: 0, max: 1, adim: 0.05, deger: 0.2 }, { id: 'o', ad: 'Cociente RVS/RVP', min: 0.5, max: 4, adim: 0.1, deger: 2.5 }],
    ciz: (S, t, p) => {
      const { g, px, py, pw } = Z(S), rest = p.d < 0.4, o = p.o;
      const q = rest ? 1 + p.d * 1.5 : o;
      let s = kalp(g, { paW: S.clamp(10 + (q - 1) * 4, 9, 19) });
      s += VSD(g, 1, 3 + p.d * 11);
      let dir = 1, w, col = 'crit', cift = false;
      if (rest) w = 1.5 + p.d * 8; else if (o > 1.1) w = Math.min(9, 2 + (o - 1) * 2.5); else if (o < 0.9) { dir = -1; col = 'basic'; w = 2 + (1 / o - 1) * 3; } else { cift = true; col = 'accent'; w = 3; }
      const pts = dir > 0 ? [[134, 142], [70, 142]] : [[70, 142], [134, 142]];
      s += okg(g, pts, col, w, { cift });
      if (!cift) s += akg(g, pts, t, col, { n: 4, hiz: 0.35 });
      s += akg(g, AKIS.pa, t, 'basic', { n: Math.round(S.clamp(2 + q * 2, 2, 9)), hiz: 0.25 }) + akg(g, AKIS.ao, t, 'crit', { n: Math.round(S.clamp(6 / Math.max(q, 0.6), 2, 8)), hiz: 0.25 });
      // terazi
      const cx = px + pw / 2, by = py + 46, bl = Math.min(86, pw / 2 - 30), dy = S.clamp(Math.log2(o) * 14, -18, 18);
      const L = [cx - bl, by + dy], R = [cx + bl, by - dy];
      const kefe = (x, y, ad, c) => S.cizgi([[x, y], [x - 20, y + 20]], { renk: 'muted', w: 1 }) + S.cizgi([[x, y], [x + 20, y + 20]], { renk: 'muted', w: 1 }) + pth(S, `M${f(x - 28)} ${f(y + 20)} Q${f(x)} ${f(y + 42)} ${f(x + 28)} ${f(y + 20)} Z`, { dolgu: c + '-soft', renk: c, w: 1.6 }) + S.t(x, y + 54, ad, { a: 'middle', c: 'b', renk: c });
      s += `<g style="opacity:${rest ? 0.3 : 1}">` + pth(S, `M${f(cx - 12)} ${f(by + 34)} L${f(cx)} ${f(by)} L${f(cx + 12)} ${f(by + 34)} Z`, { dolgu: 'line', renk: 'muted' }) + S.cizgi([L, R], { renk: 'ink', w: 4 }) + kefe(L[0], L[1], 'RVS', 'crit') + kefe(R[0], R[1], 'RVP', 'basic') + '</g>';
      const ty = py + 150;
      s += S.t(px, ty, 'Qp/Qs ≈ ' + S.f(q).replace('.', ','), { c: 'b a' }) + S.t(px, ty + 20, q > 1.05 ? '> 1: izquierda-derecha' : q >= 0.95 ? '= 1: sin cortocircuito o equilibrado' : '< 1: derecha-izquierda', { c: 'k' });
      s += cubuk(S, px, ty + 50, pw, S.clamp(q / 3, 0.05, 1), 'Qp', 'basic') + cubuk(S, px, ty + 86, pw, 1 / 3, 'Qs', 'crit');
      s += rozet(S, px, ty + 124, rest ? 'Restrictivo (pequeño)' : 'No restrictivo (grande)', rest ? 'ok' : 'warn');
      return s;
    },
    metin: (p) => {
      const e = ' Sea cual sea la dirección del cortocircuito, se eliminan el aire y las partículas de los líquidos i.v. [[K7 s. 784]]';
      if (p.d < 0.4) return 'En una conexión pequeña el tamaño del orificio determina el flujo; la balanza queda desactivada. [[K7 s. 784]]' + e;
      if (p.o > 1.1) return 'El aumento de la RVS respecto a la RVP incrementa el cortocircuito de izquierda a derecha; como la poscarga del ventrículo derecho es normalmente el 5% de la del izquierdo, incluso una pequeña diferencia de presión aumenta mucho el flujo pulmonar. [[K7 s. 783–784]]' + e;
      if (p.o < 0.9) return 'El aumento de la RVP respecto a la RVS favorece el cortocircuito de derecha a izquierda. [[K7 s. 784]]' + e;
      return 'Si la RVS y la RVP son parecidas, en un defecto no restrictivo el flujo es bidireccional y equilibrado; el Qp/Qs se acerca a 1. [[K7 s. 783–784]]' + e;
    }
  });

  /* ================= 6. Eisenmenger ================= */
  const akcigerYol = (x, y, w, h) => `M${f(x + w * 0.56)} ${f(y)} C${f(x + w * 0.98)} ${f(y + h * 0.06)} ${f(x + w)} ${f(y + h * 0.62)} ${f(x + w * 0.93)} ${f(y + h)} L${f(x + w * 0.08)} ${f(y + h)} C${f(x - w * 0.02)} ${f(y + h * 0.7)} ${f(x + w * 0.12)} ${f(y + h * 0.08)} ${f(x + w * 0.56)} ${f(y)} Z`;
  VIZ.kl03g_eisenmenger = (el) => SEKIL.adim(el, {
    vb: [640, 380], vbDar: [380, 680], hareket: true, oto: false,
    adimlar: [
      { ad: 'Shunt izq. → dcha.', metin: 'Como la presión del lado izquierdo es alta, la sangre fluye de izquierda a derecha y el flujo pulmonar aumenta. [[K7 s. 783]]' },
      { ad: 'Congestión pulmonar', metin: 'El agua pulmonar extravascular aumenta; el intercambio de gases se altera, la distensibilidad disminuye y aumenta el trabajo respiratorio. La aurícula izquierda dilatada comprime el bronquio izquierdo y los vasos distendidos comprimen bronquios pequeños. [[K7 s. 784]]' },
      { ad: 'RVP ↑ irreversible', metin: 'Con los años, los cambios vasculares elevan de forma irreversible la RVP; el ventrículo derecho se hipertrofia y las presiones derechas aumentan progresivamente. [[K7 s. 784]]' },
      { ad: 'Inversión del shunt', metin: 'Cuando la presión del corazón derecho supera la del izquierdo, el cortocircuito pasa a ser de derecha a izquierda: síndrome de Eisenmenger. [[K7 s. 784]]' }
    ],
    ortak: (S, i, t) => {
      const { g, px, py, pw } = Z(S);
      let s = kalp(g, { kalinRV: i >= 2, paW: [17, 18, 14, 11][i], cerceve: i >= 2 ? { RV: 'warn' } : {}, renk: i === 3 ? { Ao: 'accent-soft' } : {} });
      s += VSD(g, 1, 9);
      const pts = i === 3 ? [[70, 142], [134, 142]] : [[134, 142], [70, 142]], col = i === 3 ? 'basic' : 'crit';
      s += okg(g, pts, col, [6, 5, 2, 5][i], { soluk: i === 2 }) + (i === 2 ? '' : akg(g, pts, t, col, { n: 4, hiz: 0.35 }));
      s += akg(g, AKIS.pa, t, 'basic', { n: [8, 8, 4, 2][i], hiz: 0.25 });
      if (i === 3) s += akg(g, AKIS.ao, t, 'basic', { n: 3, hiz: 0.2 }) + rz(g, 196, 30, 'Cianosis', { w: 80, dolgu: 'basic-soft', renk: 'basic' });
      // akciğer penceresi
      const lw = S.dar ? 220 : pw, lh = 140, lx = S.dar ? px + 68 : px, ly = py;
      s += pth(S, akcigerYol(lx, ly, lw, lh), { dolgu: 'paper', renk: 'muted', w: 1.6 }) + S.t(lx + lw * 0.56, ly + 18, 'Corte pulmonar', { a: 'middle', c: 'k m' });
      const ax = lx + lw * 0.36, ay = ly + 82, R = i === 1 ? 36 : 32, med = [5, 5, 15, 18][i];
      s += S.daire(ax, ay, R, { dolgu: KAS, renk: KAS2, w: 1.4 }) + S.daire(ax, ay, R - med, { dolgu: i === 3 ? 'accent-soft' : 'basic-soft', renk: 'muted', w: 1.2 });
      s += S.daire(ax, ay, R - med + 2, { dolgu: 'none', renk: 'warn', w: i >= 2 ? 2 : 0.8 });
      s += S.t(ax, ay + R + 16, 'Arteriola', { a: 'middle', c: 'k' });
      const bx = lx + lw * 0.76, bry = i === 1 ? 10 : 18;
      s += ell(S, bx, ay, 22, bry + 6, { dolgu: 'paper', renk: 'muted', w: 4 }) + ell(S, bx, ay, 16, bry, { dolgu: 'line', renk: 'muted', w: 1 }) + S.t(bx, ay + 42, 'Bronquio', { a: 'middle', c: 'k' });
      if (i === 1) { [[-50, -30], [-6, -40], [26, 34], [-52, 30], [40, -34], [-20, 46]].forEach(([dx, dy]) => { s += S.daire(ax + dx + 20, ay + dy, 3.5, { dolgu: 'basic-soft', renk: 'basic', w: 1 }); }); s += S.ok([[ax + R + 2, ay], [bx - 22, ay]], { renk: 'warn', w: 2 }); }
      // basınç çubukları
      const yb = ly + lh + 36, P = [[1, 0.25], [1, 0.35], [1, 0.72], [0.82, 1]][i];
      s += cubuk(S, px, yb, pw, P[0], 'Presión del VI', 'crit') + cubuk(S, px, yb + 38, pw, P[1], 'Presión del VD', i === 3 ? 'crit' : 'warn');
      const ry = yb + 66;
      if (i === 1) s += S.dar ? rozet(S, px, ry + 8, 'Intercambio de gases ↓', 'warn') + rozet(S, px + 150, ry + 8, 'Distensibilidad ↓', 'warn') + rozet(S, px, ry + 40, 'Trabajo resp. ↑', 'warn') : rozet(S, px, ry + 8, 'Intercambio de gases ↓', 'warn') + rozet(S, px + 136, ry + 8, 'Distensibilidad ↓', 'warn');
      if (i === 2) s += rozet(S, px, ry + 8, 'La media se engrosa · RVP ↑', 'warn');
      if (i === 3) s += rozet(S, px, ry + 8, 'P. derecha > P. izquierda', 'crit');
      // zaman şeridi
      const x0 = S.dar ? 20 : 40, x1 = S.dar ? 360 : 360, tyy = S.dar ? 652 : 352;
      s += S.ok([[x0, tyy], [x1, tyy]], { renk: 'muted', w: 2 }) + S.t(x0, tyy + 20, 'Nacimiento', { c: 'k' }) + S.t((x0 + x1) / 2, tyy + 20, 'unos años', { a: 'middle', c: 'k' }) + S.t(x1, tyy + 20, 'enfermedad avanzada', { a: 'end', c: 'k' });
      s += S.daire(x0 + [0.08, 0.4, 0.7, 0.93][i] * (x1 - x0), tyy, 7, { dolgu: 'accent', renk: 'accent' });
      return s;
    }
  });

  /* ================= 7. ASD: açılmış sağ atriyum ================= */
  const ASDM = {
    s: 'Es el tipo más frecuente; suele ser una lesión aislada en la región de la fosa oval, con un orificio único o varios orificios (CIA fenestrada); a veces la vena pulmonar superior derecha drena de forma anómala. [[K7 s. 784]]',
    v: 'Está en la parte superior del tabique, cerca de la vena cava superior; una o varias de las venas pulmonares derechas desembocan con frecuencia en la vena cava superior. [[K7 s. 784–785]]',
    p: 'Está en la parte inferior del tabique, justo por encima de las válvulas mitral y tricúspide; en la mayoría hay una hendidura en el velo anterior de la mitral, el cortocircuito suele ser grande y puede aparecer una insuficiencia mitral importante. [[K7 s. 785]]'
  };
  VIZ.kl03g_asd = (el) => SEKIL.sahne(el, {
    vb: [640, 320], vbDar: [380, 520], hareket: true, sure: 8,
    secenek: { id: 'k', ad: 'Tipo de CIA', liste: [{ d: 's', ad: 'Secundum' }, { d: 'v', ad: 'Seno venoso' }, { d: 'p', ad: 'Primum' }] },
    ciz: (S, t, p) => {
      const d = S.dar, k = p.k, g = G(S, d ? 4 : 14, d ? 6 : 8, d ? 0.88 : 1);
      let s = '';
      if (k === 'v') s += tup(g, [[380, 28], [310, 30], [272, 40]], 'crit-soft', 12);
      s += yol(g, 'M70 60 C110 20 250 14 300 50 C340 80 350 150 330 210 C310 262 230 290 150 282 C90 276 50 240 44 180 C38 130 44 90 70 60 Z', { dolgu: 'basic-soft', renk: KAS, w: 12 * g.sc });
      s += yol(g, 'M150 74 C220 62 284 92 292 150 C298 200 262 232 204 236 C156 238 122 210 118 162 C116 112 126 80 150 74 Z', { dolgu: KAS, renk: KAS2, w: 1, op: 0.45 });
      s += ellg(g, 252, 50, 34, 15, { dolgu: 'basic', renk: 'muted', op: 0.55 }) + tx(g, 252, 26, 'Orif. VCS', { a: 'middle', c: 'k' });
      s += ellg(g, 104, 252, 32, 17, { dolgu: 'basic', renk: 'muted', op: 0.55 }) + yol(g, 'M74 236 Q104 222 140 238', { renk: KAS2, w: 3 }) + tx(g, 104, 286, 'Orif. VCI', { a: 'middle', c: 'k' });
      s += ellg(g, 170, 254, 11, 7, { dolgu: 'basic', renk: 'muted', op: 0.55 }) + tx(g, 176, 276, 'Seno coronario', { c: 'k m' });
      s += ellg(g, 286, 246, 46, 20, { dolgu: 'paper', renk: 'ok', w: 2.5 }) + yol(g, 'M244 244 Q262 254 280 246 M282 246 Q296 236 316 238 M280 246 Q290 258 312 256', { renk: 'ok', w: 1.6 }) + tx(g, 300, 282, 'Tricúspide', { a: 'middle', c: 'k' });
      s += ellg(g, 206, 150, 36, 30, { dolgu: 'none', renk: KAS2, w: 4 }) + tx(g, 206, 196, 'Fosa oval', { a: 'middle', c: 'k m' });
      const del = (x, y, rx, ry) => ellg(g, x, y, rx, ry, { dolgu: 'crit-soft', renk: 'accent', w: 2.5 });
      const jet = (x, y, tx2, ty2) => akg(g, [[x, y], [tx2, ty2]], t, 'crit', { n: 4, hiz: 0.4 });
      if (k === 's') { s += del(206, 150, 17, 14) + del(232, 172, 5, 5) + jet(206, 150, 150, 200) + tup(g, [[372, 70], [330, 64]], 'crit-soft', 8, { soluk: true }) + tx(g, 366, 94, 'VP sup. dcha. (a veces)', { a: 'end', c: 'k m' }); }
      if (k === 'v') { s += del(240, 86, 15, 12) + jet(240, 86, 180, 120) + tx(g, 330, 16, 'VP derecha → VCS', { a: 'middle', c: 'b k', renk: 'crit' }); }
      if (k === 'p') { s += del(250, 214, 22, 10) + jet(250, 214, 190, 190); }
      // yan panel
      const px = d ? 12 : 400, py = d ? 300 : 30;
      if (k === 's') {
        s += S.t(px, py, 'Orificio único o fenestrado', { c: 'b k' });
        const sx = px + 50, sy = py + 64;
        s += ell(S, sx, sy, 40, 32, { dolgu: KAS, renk: KAS2, w: 1.4, op: 0.7 }) + ell(S, sx, sy, 15, 13, { dolgu: 'crit-soft', renk: 'accent', w: 2 }) + S.t(sx, sy + 50, 'único', { a: 'middle', c: 'k' });
        s += ell(S, sx + 110, sy, 40, 32, { dolgu: KAS, renk: KAS2, w: 1.4, op: 0.7 }) + [[-14, -8], [8, -12], [-4, 10], [16, 8], [-20, 12]].map(([a, b]) => ell(S, sx + 110 + a, sy + b, 5, 5, { dolgu: 'crit-soft', renk: 'accent', w: 1.5 })).join('') + S.t(sx + 110, sy + 50, 'fenestrado', { a: 'middle', c: 'k' });
      } else if (k === 'v') {
        s += S.t(px, py, 'Tabique superior, junto a la VCS', { c: 'b k' });
        const G2 = G(S, px + 10, py + 20, 1);
        s += tup(G2, [[60, 0], [60, 110]], 'basic-soft', 22) + tup(G2, [[180, 30], [120, 40], [70, 46]], 'crit-soft', 12) + tup(G2, [[180, 70], [120, 70], [70, 72]], 'crit-soft', 12);
        s += S.t(px + 70, py + 146, 'VCS', { a: 'middle', c: 'k' }) + S.t(px + 160, py + 112, 'VP derechas', { a: 'middle', c: 'k', renk: 'crit' });
      } else {
        s += S.t(px, py, 'Válvula mitral (desde la aurícula izquierda)', { c: 'b k' });
        const mx = px + 100, my = py + 74;
        s += ell(S, mx, my, 70, 46, { dolgu: 'paper', renk: KAS2, w: 6 });
        s += pth(S, `M${mx - 62} ${my - 6} Q${mx} ${my - 52} ${mx + 62} ${my - 6} Q${mx} ${my + 4} ${mx - 62} ${my - 6} Z`, { dolgu: 'crit-soft', renk: 'muted', w: 1.4 });
        s += pth(S, `M${mx - 62} ${my + 2} Q${mx} ${my + 44} ${mx + 62} ${my + 2} Q${mx} ${my + 12} ${mx - 62} ${my + 2} Z`, { dolgu: 'crit-soft', renk: 'muted', w: 1.4 });
        s += pth(S, `M${mx - 6} ${my - 38} L${mx} ${my - 4} L${mx + 6} ${my - 38}`, { dolgu: 'paper', renk: 'crit', w: 2.5 });
        s += S.t(mx, my + 64, 'Hendidura en el velo anterior', { a: 'middle', c: 'b k', renk: 'crit' });
      }
      s += rozet(S, px, py + (d ? 176 : 196), 'Anestesia: evitar RVS ↑', 'ok');
      return s;
    },
    metin: (p) => ASDM[p.k] + ' Si no hay insuficiencia cardiaca, la respuesta a los fármacos no cambia de forma notable. [[K7 s. 785]]'
  });

  /* ================= 8. VSD: sağ ventrikülden septum ================= */
  const VSDY = {
    m: { x: 132, y: 132, j: [60, 40], ad: 'Membranosa (infracristal)' },
    s: { x: 272, y: 66, j: [-30, 50], ad: 'Supracristal' },
    i: { x: 104, y: 214, j: [70, 10], ad: 'De entrada' },
    u: { x: 214, y: 196, j: [-50, 40], ad: 'Muscular' }
  };
  const VSDM = {
    m: 'La más frecuente; posterior, por delante del velo septal tricuspídeo (infracristal). [[K7 s. 785]]',
    u: 'Segunda en frecuencia; en la parte media o apical del tabique, con un orificio único o varios (queso suizo); las pequeñas pueden cerrarse en la infancia. [[K7 s. 785]]',
    s: 'En el tabique subpulmonar; como la valva coronaria derecha puede prolapsar en el defecto, con frecuencia se acompaña de insuficiencia aórtica. [[K7 s. 785]]',
    i: 'En la entrada del ventrículo; por su desarrollo y localización es similar a los defectos septales AV. [[K7 s. 785]]'
  };
  VIZ.kl03g_vsd = (el) => SEKIL.sahne(el, {
    vb: [640, 340], vbDar: [380, 560], hareket: true, sure: 8,
    secenek: { id: 'k', ad: 'Sede de CIV', liste: [{ d: 'm', ad: 'Membranosa' }, { d: 'u', ad: 'Muscular' }, { d: 's', ad: 'Supracristal' }, { d: 'i', ad: 'De entrada' }] },
    param: [{ id: 'b', ad: 'Tamaño del defecto (0 pequeño – 1 grande)', min: 0, max: 1, adim: 0.1, deger: 0.3 }],
    ciz: (S, t, p) => {
      const d = S.dar, k = p.k, g = G(S, d ? 44 : 20, d ? 30 : 26, d ? 0.86 : 0.98), b = p.b;
      let s = '';
      s += yol(g, 'M40 120 C40 80 70 62 110 66 L246 62 C266 42 290 24 318 22 C348 22 362 42 356 66 C350 102 340 140 330 180 C315 240 260 290 200 296 C140 300 80 270 56 220 C44 190 40 150 40 120 Z', { dolgu: 'basic-soft', renk: KAS, w: 12 * g.sc });
      s += yol(g, 'M246 64 C268 46 292 30 318 30 C340 32 348 48 344 66 C330 70 300 76 260 84 Z', { dolgu: 'paper', renk: 'none', op: 0.55 });
      s += ellg(g, 318, 26, 30, 9, { dolgu: 'paper', renk: 'muted', w: 1.6 }) + yol(g, 'M290 26 Q304 36 318 26 Q332 36 346 26', { renk: 'muted', w: 1.4 }) + tx(g, 318, 8, 'Válvula pulmonar', { a: 'middle', c: 'k' });
      s += yol(g, 'M112 94 C160 70 232 74 304 92 C310 100 304 110 294 110 C232 96 168 94 120 114 C110 112 106 100 112 94 Z', { dolgu: KAS, renk: KAS2, w: 1.4 }) + tx(g, 156, 104, 'Cresta', { a: 'middle', c: 'k b' });
      s += yol(g, 'M206 106 C218 150 228 200 244 252', { renk: KAS, w: 13 * g.sc }) + yol(g, 'M206 106 C218 150 228 200 244 252', { renk: KAS2, w: 1 });
      ['M120 268 Q140 250 150 270', 'M170 276 Q186 256 198 280', 'M262 250 Q284 236 292 256', 'M290 210 Q308 200 316 216', 'M84 238 Q104 226 112 244'].forEach((dd) => { s += yol(g, dd, { renk: KAS2, w: 3 }); });
      s += yol(g, 'M58 92 C50 130 52 190 74 240', { renk: 'ok', w: 3 }) + yol(g, 'M58 100 C86 120 96 160 84 210 C76 214 70 212 66 206', { dolgu: 'ok-soft', renk: 'ok', w: 1.6 });
      s += yol(g, 'M78 160 L120 236 M82 186 L120 236 M74 204 L120 236', { renk: 'ok', w: 1 }) + ellg(g, 122, 240, 8, 12, { dolgu: KAS, renk: KAS2, w: 1 });
      s += tx(g, 36, 160, ['Velo', 'septal', 'tricuspídeo'], { a: 'end', c: 'k', lh: 14 });
      const del = (x, y, r, akt) => ellg(g, x, y, r, r * 0.85, { dolgu: akt ? 'crit-soft' : 'paper', renk: akt ? 'accent' : 'muted', w: akt ? 2.5 : 1.2, kesik: !akt });
      const r0 = 6 + b * 12;
      ['m', 's', 'i'].forEach((id) => { s += del(VSDY[id].x, VSDY[id].y, id === k ? r0 : 9, id === k); });
      [[214, 196], [258, 176], [180, 236], [242, 224], [196, 168]].forEach(([x, y], j) => { s += del(x, y, k === 'u' ? (j ? r0 * 0.5 : r0 * 0.75) : 6, k === 'u'); });
      const Y = VSDY[k];
      s += akg(g, [[Y.x, Y.y], [Y.x + Y.j[0], Y.y + Y.j[1]]], t, 'crit', { n: Math.round(2 + b * 5), hiz: 0.3 + b * 0.4, r: 3 + b * 1.5 });
      if (k === 's') { s += tup(g, [[272, 4], [268, -16]], 'crit-soft', 22) + yol(g, 'M260 8 Q270 30 284 8', { dolgu: 'crit-soft', renk: 'crit', w: 2 }) + okg(g, [[300, 0], [284, 20]], 'crit', 2) + tx(g, 300, -6, 'Valva coronaria derecha', { c: 'k', renk: 'crit' }); }
      const px = d ? 12 : 412, py = d ? 304 : 40;
      s += rozet(S, px, py, 'CIV: hasta el 25–35% de las CC', 'accent');
      s += S.t(px, py + 38, Y.ad, { c: 'b', renk: 'accent' });
      s += S.t(px, py + 64, b < 0.5 ? 'Restrictiva: cortocircuito pequeño de izquierda a derecha' : 'Grande: shunt según RVP', { c: 'k' });
      const tl = b < 0.5 ? [['Vigilancia médica: ECG + eco', 'ok']] : [['Cirugía antes de Eisenmenger', 'warn']];
      if (b < 0.5 && (k === 'u')) tl.push(['Puede cerrarse en la infancia', 'ok']);
      if (k === 's') tl.push(['Insuficiencia aórtica', 'crit']);
      tl.forEach(([m, c], i) => { s += rozet(S, px, py + 96 + i * 34, m, c); });
      return s;
    },
    metin: (p) => VSDM[p.k] + (p.b < 0.5 ? ' Las CIV pequeñas se vigilan médicamente; se sigue la hipertrofia ventricular derecha con ECG y el defecto con ecocardiografía. [[K7 s. 785]]' : ' Las CIV grandes se cierran quirúrgicamente antes de que se desarrollen enfermedad vascular pulmonar y fisiología de Eisenmenger. [[K7 s. 785–786]]')
  });

  /* ================= 9. AVSD, PDA, PAPVR ================= */
  VIZ.kl03g_diger = (el) => SEKIL.sahne(el, {
    vb: [640, 330], vbDar: [380, 520], hareket: true, sure: 12,
    secenek: { id: 'k', ad: 'Lesión', liste: [{ d: 'v', ad: 'Defecto septal AV' }, { d: 'p', ad: 'DAP' }, { d: 'a', ad: 'DVPAP' }] },
    ciz: (S, t, p) => {
      const { g, px, py } = Z(S), k = p.k;
      let s = '', L = [], R = [];
      if (k === 'v') {
        s += kalp(g, { kapakYok: ['T', 'M'], paW: 16 });
        s += yol(g, 'M95 100 L95 116 M105 100 L105 116 M95 118 L95 140 M105 118 L105 140', { renk: 'paper', w: 3 });
        s += ellg(g, 100, 118, 9, 24, { dolgu: 'crit-soft', renk: 'accent', w: 2 });
        s += yol(g, 'M28 116 C50 128 80 124 96 118 C112 124 150 128 172 116', { renk: 'warn', w: 3 });
        s += okg(g, [[134, 98], [70, 98]], 'crit', 3) + okg(g, [[134, 140], [70, 140]], 'crit', 3);
        s += akg(g, [[134, 98], [70, 98]], t, 'crit', { n: 3, hiz: 0.3 }) + akg(g, [[134, 140], [70, 140]], t, 'crit', { n: 3, hiz: 0.3 });
        s += okg(g, [[150, 140], [150, 104]], 'warn', 2.5) + okg(g, [[46, 140], [46, 104]], 'warn', 2.5);
        L = ['Válvula AV común y anómala (amarillo)', 'Cortocircuito de izquierda a derecha a dos niveles', 'Flechas amarillas: insuficiencia mitral y tricuspídea']; R = [['Frecuente en el S. de Down', 'warn']];
      } else if (k === 'p') {
        s += kalp(g, { paW: 16 }) + PDA(g, { renk: 'crit-soft', cizgi: 'accent' }) + okg(g, [[108, 68], [91, 68]], 'crit', 2.5);
        s += akg(g, [[111, 68], [88, 68], [88, 52], [76, 40], [54, 38]], t, 'crit', { n: 4, hiz: 0.3 }) + akg(g, AKIS.ven, t, 'basic', { n: 5, hiz: 0.12 });
        L = ['Conexión aorta–arteria pulmonar principal', 'Restrictivo o no restrictivo']; R = [['Deterioro en el prematuro', 'warn'], ['Reparación toracoscópica posterior', 'ok']];
      } else {
        s += kalp(g, {});
        const gir = [[18, 92, 'Aurícula derecha'], [30, 40, 'VCS'], [4, 150, 'VCI'], [64, 110, 'Seno coronario']];
        const ix = Math.floor(t / 3) % 4, sec = gir[ix];
        s += tup(g, [[-30, sec[1] - 6], [-10, sec[1]], [sec[0], sec[1]]], 'crit-soft', 8) + akg(g, [[-30, sec[1] - 6], [-10, sec[1]], [sec[0], sec[1]]], t, 'crit', { n: 3, hiz: 0.4 });
        gir.forEach((q, j) => { const c = g.P(q[0], q[1]); s += S.daire(c[0], c[1], j === ix ? 6 : 4.5, { dolgu: j === ix ? 'crit' : 'paper', renk: j === ix ? 'crit' : 'muted', w: 1.4 }); });
        s += tx(g, -30, sec[1] - 16, 'Vena pulmonar derecha', { c: 'k', renk: 'crit' });
        L = ['Posibles desembocaduras (puntos):', 'aurícula derecha, VCS, VCI, seno coronario', 'Ahora: ' + sec[2]]; R = [['Curso similar al de la CIA secundum', 'ok']];
      }
      s += lejant(S, px, py + 6, L);
      R.forEach(([m, c], i) => { s += rozet(S, px, py + 78 + i * 34, m, c); });
      return s;
    },
    metin: (p) => ({
      v: 'Defectos auricular y ventricular contiguos, con frecuencia con válvulas AV muy anómalas; la insuficiencia mitral y tricuspídea aumenta la sobrecarga de volumen. El cortocircuito es primero de izquierda a derecha; a medida que aumenta la hipertensión pulmonar, aparece Eisenmenger con cianosis marcada. [[K7 s. 786]]',
      p: 'Cortocircuito de izquierda a derecha restrictivo o no restrictivo; los objetivos son los mismos que en la CIA y la CIV. [[K7 s. 786]]',
      a: 'Cortocircuito variable de izquierda a derecha; el curso suele ser excelente, similar al de la CIA secundum. El drenaje venoso anómalo total obstructivo es una urgencia quirúrgica inmediatamente después del nacimiento. [[K7 s. 786]]'
    }[p.k])
  });

  /* ================= 10. obstrüksiyon şantı sabitler ================= */
  const kmsSant = (ob, o) => { const F = ob / 100; return S0c(F + (1 - F) * S0c((3 - o) / 2.5) * 0.7); };
  const S0c = (v) => Math.max(0, Math.min(1, v));
  VIZ.kl03g_karmasik = (el) => SEKIL.sahne(el, {
    vb: [640, 330], vbDar: [380, 580], hareket: true, sure: 8,
    param: [{ id: 'ob', ad: 'Obstrucción de la salida', min: 0, max: 100, adim: 5, deger: 40, birim: '%' }, { id: 'o', ad: 'Cociente RVS/RVP', min: 0.5, max: 3, adim: 0.1, deger: 1.5 }],
    ciz: (S, t, p) => {
      const { g, px, py, pw } = Z(S), ob = p.ob, at = ob >= 100, sh = kmsSant(ob, p.o);
      let s = kalp(g, { yok: ['Ao'], kalinRV: true, paW: at ? 9 : 13 - ob / 20, renk: { Ao: 'accent-soft' } });
      s += psDar(g, ob / 100 * 6.5) + VSD(g, 1) + tup(g, fAoYol, 'accent-soft', 14);
      s += PDA(g, { soluk: !at, renk: 'accent-soft', cizgi: at ? 'accent' : 'muted' });
      if (at) s += okg(g, [[108, 68], [91, 68]], 'accent', 3) + akg(g, [[110, 68], [88, 68], [88, 52], [76, 40], [54, 38]], t, 'accent', { n: 4, hiz: 0.3 }) + rz(g, 46, 104, 'Atresia', { w: 62, dolgu: 'warn-soft', renk: 'warn' });
      else s += akg(g, [[60, 160], [86, 150], [88, 120], [88, 52], [76, 40], [54, 38]], t, 'basic', { n: Math.max(1, Math.round(5 * (1 - sh))), hiz: 0.25 });
      s += okg(g, [[66, 152], [92, 146], [104, 128]], 'basic', 1.5 + sh * 6) + akg(g, [[66, 152], [92, 146], [104, 128], [111, 100], [111, 46]], t, 'basic', { n: Math.max(1, Math.round(sh * 6)), hiz: 0.25 });
      // iç grafik: şant – SVR/PVR
      const gx = px + 52, gy = py + 14, gw = pw - 60, gh = S.dar ? 150 : 170;
      const X = (o) => gx + (o - 0.5) / 2.5 * gw, Y = (v) => gy + gh - v * gh;
      s += S.cizgi([[gx, gy], [gx, gy + gh], [gx + gw, gy + gh]], { renk: 'muted', w: 1.4 });
      s += S.t(gx - 8, gy + 10, ['Shunt', 'de derecha', 'a izquierda'], { a: 'end', c: 'k m', lh: 14 }) + S.t(gx + gw, gy + gh + 30, 'RVS/RVP →', { a: 'end', c: 'k m' }) + S.t(gx, gy + gh + 16, '0,5', { a: 'middle', c: 'k' }) + S.t(gx + gw, gy + gh + 16, '3', { a: 'middle', c: 'k' });
      [0, 50, 100].forEach((o2) => { const pts = []; for (let o = 0.5; o <= 3.001; o += 0.25) pts.push([X(o), Y(kmsSant(o2, o))]); s += S.cizgi(pts, { renk: 'muted', w: 1, kesik: true }); });
      const cur = []; for (let o = 0.5; o <= 3.001; o += 0.1) cur.push([X(o), Y(kmsSant(ob, o))]);
      s += S.kutu(gx + 1, Y(ob / 100), gw - 1, gh - (Y(ob / 100) - gy), { dolgu: 'warn-soft', renk: 'none', r: 0 });
      s += S.cizgi(cur, { renk: 'basic', w: 3.5 }) + S.daire(X(p.o), Y(sh), 6, { dolgu: 'accent', renk: 'paper', w: 2 });
      s += S.t(gx + 6, Y(ob / 100) + 16 > gy + gh ? gy + gh - 4 : Y(ob / 100) + 16, ob > 8 ? 'parte fija' : '', { c: 'k', renk: 'warn' });
      s += S.t(px, gy + gh + 56, 'Obstrucción ' + ob+'\x25' + ' · RVS/RVP ' + S.f(p.o).replace('.', ','), { c: 'b k' });
      if (at) s += rozet(S, px, gy + gh + 86, 'La vida depende del cortocircuito distal (DAP)', 'warn');
      return s;
    },
    metin: (p) => (p.ob < 30 ? 'En la obstrucción leve el cociente RVS/RVP influye en la magnitud del cortocircuito: la curva es empinada. [[K7 s. 787]]' : p.ob < 100 ? 'A medida que aumenta la obstrucción, crece la parte fija y la curva se aplana; la dirección y el tamaño del cortocircuito quedan fijados. La sangre fluye hacia el lado no obstruido. [[K7 s. 787]]' : 'En la atresia el cortocircuito está proximal a la válvula atrésica y es totalmente fijo; la vida depende de un cortocircuito distal por el que la sangre fluye en sentido inverso (generalmente DAP, FOP, CIA o CIV). [[K7 s. 787]]')
  });

  /* ================= 11. Fallot ================= */
  function fallotKalp(g, n, o = {}) {
    let s = kalp(g, Object.assign({ yok: ['Ao'], kalinRV: true, paW: 9, cerceve: { RV: 'warn' } }, o));
    s += psDar(g, n, 112) + yol(g, 'M80 128 C84 122 88 120 92 122', { renk: KAS2, w: 5 * g.sc });
    s += o.yama ? g.S.cizgi(LP(g, [[100.5, 130], [100.5, 154]]), { renk: 'ok', w: 5 * g.sc }) : VSD(g, 1, 10);
    s += tup(g, fAoYol, o.aoRenk || 'accent-soft', 14);
    return s;
  }
  VIZ.kl03g_fallot = (el) => SEKIL.adim(el, {
    vb: [640, 340], vbDar: [380, 560], oto: false, hareket: true,
    adimlar: [
      { ad: 'Cuatro componentes', metin: 'Obstrucción de la salida del ventrículo derecho (en la mayoría, estenosis infundibular por hipertrofia del músculo subpulmonar, la cresta supraventricular), hipertrofia ventricular derecha y CIV sobre la que cabalga la aorta. En al menos el 20–25% hay estenosis pulmonar y en una minoría, obstrucción supravalvular; la válvula es con frecuencia bicúspide y rara vez atrésica. [[K7 s. 787]]' },
      { ad: 'Cortocircuito fijo y variable', metin: 'A la aorta se eyectan tanto sangre desoxigenada del ventrículo derecho como sangre oxigenada del ventrículo izquierdo. La parte fija la determina la gravedad de la obstrucción y la variable, la RVS y la RVP. [[K7 s. 787]]' },
      { ad: 'Obstrucción dinámica', metin: 'El tono simpático aumenta la obstrucción infundibular. Esta obstrucción es probablemente la responsable de las crisis hipercianóticas en los pacientes muy pequeños. [[K7 s. 787]]' },
      { ad: 'Cirugía', metin: 'En la paliación, para aumentar el flujo pulmonar se coloca un injerto sintético entre la arteria subclavia y la arteria pulmonar del mismo lado (cortocircuito BTT modificado). En la corrección completa se cierra la CIV, se reseca el músculo infundibular obstructivo y, si es necesario, se realiza una valvulotomía o valvuloplastia. [[K7 s. 787–788]]' },
      { ad: 'Objetivos anestésicos', metin: 'Se mantienen el volumen intravascular y la RVS; se evitan los factores que elevan la RVP, como la acidosis o una presión excesiva en la vía aérea. La ketamina se usa con frecuencia porque preserva o aumenta la RVS. El cortocircuito de derecha a izquierda retrasa la captación de los anestésicos inhalatorios y puede acelerar el efecto de los fármacos intravenosos. [[K7 s. 788]]' },
      { ad: 'Crisis hipercianótica', metin: 'Se administran líquidos intravenosos y fenilefrina (5 mcg/kg): se preserva el volumen, la RVS aumenta y el cortocircuito de derecha a izquierda disminuye (la parte variable del cortocircuito depende de la RVS y la RVP [[K7 s. 787]]); los β-bloqueantes (p. ej., propranolol) pueden resolver el espasmo infundibular. [[K7 s. 788]]' }
    ],
    ortak: (S, i, t) => {
      const d = S.dar;
      let s = '';
      if (i === 3) {
        const sc = d ? 0.78 : 1.12, g1 = G(S, d ? 30 : 40, d ? 30 : 34, sc), g2 = G(S, d ? 30 : 360, d ? 300 : 34, sc);
        s += fallotKalp(g1, 5, { etiket: false }) + BTT(g1) + akg(g1, [[124, 31], [122, 6], [90, 0], [62, 6], [58, 36]], t, 'crit', { n: 3, hiz: 0.3 });
        s += kalp(g2, { yok: ['Ao'], kalinRV: true, etiket: false }) + g2.S.cizgi(LP(g2, [[100.5, 130], [100.5, 154]]), { renk: 'ok', w: 5 * sc }) + tup(g2, fAoYol, 'crit-soft', 14);
        s += akg(g2, AKIS.pa, t, 'basic', { n: 4, hiz: 0.25 }) + akg(g2, fAoYol.slice(1), t, 'crit', { n: 4, hiz: 0.2 });
        const t1 = d ? [12, 262] : [40, 296], t2 = d ? [12, 532] : [360, 296];
        s += S.t(t1[0], t1[1], 'a  Cortocircuito BTT modificado (injerto verde)', { c: 'b k' }) + S.t(t2[0], t2[1], 'b  Corrección completa: parche de la CIV (verde)', { c: 'b k' });
        s += S.t(t2[0], t2[1] + 18, 'Músculo infundibular resecado', { c: 'k m' });
        return s;
      }
      const { g, px, py, pw } = Z(S);
      if (i === 0) {
        s += fallotKalp(g, 4.5);
        [[1, 70, 112], [2, 36, 182], [3, 120, 160], [4, 126, 78]].forEach(([n, x, y]) => { s += no(g, x, y, n, 1); });
        s += lejant(S, px, py + 6, ['1  Obstrucción de la salida del VD', '    (estenosis infundibular)', '2  Hipertrofia del VD', '3  CIV', '4  Aorta cabalgante']);
      } else if (i === 1) {
        s += fallotKalp(g, 4.5);
        s += akg(g, [[52, 150], [92, 146], [105, 126], [111, 100], [111, 46], [124, 30], [146, 27]], t, 'basic', { n: 5, hiz: 0.2 }) + akg(g, [[150, 150], [118, 144], [111, 110], [111, 46], [124, 30], [146, 27]], t, 'crit', { n: 5, hiz: 0.2 });
        s += akg(g, AKIS.pa, t, 'basic', { n: 2, hiz: 0.2 });
        s += S.t(px, py + 8, 'Shunt dcha. → izq.', { c: 'b k' });
        const bw = pw, by = py + 26;
        s += S.kutu(px, by, bw * 0.55, 24, { dolgu: 'warn-soft', renk: 'warn', r: 6 }) + S.kutu(px + bw * 0.55, by, bw * 0.45, 24, { dolgu: 'basic-soft', renk: 'basic', r: 6, kesik: true });
        s += S.t(px, by + 44, ['Fija: gravedad', 'de la obstrucción'], { c: 'k', renk: 'warn', lh: 16 }) + S.t(px + bw, by + 44, ['Variable:', 'RVS y RVP'], { a: 'end', c: 'k', renk: 'basic', lh: 16 });
        s += rozet(S, px, by + 106, 'Sangre mezclada en la aorta', 'accent');
      } else if (i === 2) {
        const n = 4 + 2.4 * (0.5 + 0.5 * Math.sin(t * 2.4));
        s += fallotKalp(g, n);
        s += yol(g, 'M74 124 C78 116 84 114 90 116', { renk: 'warn', w: 3 + n }) + akg(g, AKIS.pa, t, 'basic', { n: 2, hiz: 0.2 });
        const cx = px + 6;
        s += rozet(S, cx, py + 12, 'Tono simpático ↑', 'warn') + S.ok([[cx + 60, py + 26], [cx + 60, py + 50]], { renk: 'muted', w: 2 }) + rozet(S, cx, py + 64, 'Estrechamiento infundibular ↑', 'warn') + S.ok([[cx + 60, py + 78], [cx + 60, py + 102]], { renk: 'muted', w: 2 }) + rozet(S, cx, py + 116, 'Crisis hipercianótica', 'crit');
      } else if (i === 4) {
        s += fallotKalp(g, 4.5) + okg(g, [[30, -4], [30, 18]], 'ok', 4) + akg(g, AKIS.ao, t, 'crit', { n: 3, hiz: 0.2 });
        const gy = py + 48, dd = pw / 3;
        s += gosterge(S, px + dd / 2, gy, 30, 0.72, 'Volumen', 'ok', 'mantener') + gosterge(S, px + dd * 1.5, gy, 30, 0.78, 'RVS', 'ok', 'mantener / ↑') + gosterge(S, px + dd * 2.5, gy, 30, 0.2, 'RVP', 'warn', '↑ evitar');
        s += lejant(S, px, gy + 74, ['Ketamina i.m./i.v.: RVS mantenida', 'Sin acidosis ni presión alta en la vía aérea', 'Evitar relajantes que liberen histamina']);
      } else {
        const u = (t % 9) / 9, n = 6.2 - 3 * Math.min(1, u * 1.6);
        s += fallotKalp(g, n, { aoRenk: u < 0.4 ? 'basic-soft' : 'accent-soft' });
        s += okg(g, [[66, 152], [92, 146], [104, 128]], 'basic', 7 - 4 * Math.min(1, u * 1.6)) + akg(g, AKIS.pa, t, 'basic', { n: Math.round(2 + u * 5), hiz: 0.25 });
        s += rz(g, 30, -4, '1', { w: 22, dolgu: 'ok', renk: 'ok', yazi: 'paper' }) + rz(g, 160, 16, '2', { w: 22, dolgu: 'ok', renk: 'ok', yazi: 'paper' }) + rz(g, 62, 120, '3', { w: 22, dolgu: 'warn', renk: 'warn', yazi: 'paper' });
        s += rozet(S, px, py + 12, '1  Líquido i.v. → volumen', 'ok') + rozet(S, px, py + 46, '2  Fenilefrina 5 mcg/kg', 'ok') + S.t(px + 26, py + 76, 'RVS ↑ → shunt ↓', { c: 'k' }) + rozet(S, px, py + 104, '3  β-bloqueante (propranolol)', 'warn') + S.t(px + 26, py + 134, 'espasmo infundibular ↓', { c: 'k' });
      }
      return s;
    }
  });

  /* ================= 12. triküspit atrezisi ve Fontan ================= */
  VIZ.kl03g_fontan = (el) => SEKIL.adim(el, {
    vb: [640, 330], vbDar: [380, 600], hareket: true, oto: false,
    adimlar: [
      { ad: 'Nacimiento', metin: 'La sangre solo sale de la aurícula derecha por un FOP o una CIA; para llegar al pulmón se necesita un DAP o una CIV. La cianosis es evidente al nacer y su gravedad depende del flujo pulmonar; la supervivencia en las primeras etapas de la vida depende de la infusión de PGE₁ (DAP abierto) y, si es necesario, de la septostomía auricular con balón. [[K7 s. 788]]' },
      { ad: 'Shunt BTT modificado', metin: 'En la cianosis grave se necesita precozmente un cortocircuito BTT modificado. [[K7 s. 788]]' },
      { ad: 'Glenn bidireccional', metin: 'La vena cava superior se conecta a la arteria pulmonar principal; en algunos centros se realiza antes del Fontan o en su lugar. [[K7 s. 788]]' },
      { ad: 'Fontan modificado', metin: 'El retorno venoso se dirige a la circulación pulmonar; la sangre venosa sistémica fluye por el pulmón hasta la aurícula izquierda sin la ayuda del ventrículo derecho. El éxito depende de una presión venosa sistémica alta, una RVP baja y una presión baja en la aurícula izquierda; en el Fontan fallido puede ser necesario un trasplante cardiaco. [[K7 s. 788]]' }
    ],
    ortak: (S, i, t) => {
      const { g, px, py, pw } = Z(S);
      const yok = i === 2 ? ['SVC'] : i === 3 ? ['SVC', 'IVC'] : [];
      let s = kalp(g, { kucukRV: true, kisa: true, pos: { RV: [76, 154] }, kapakYok: ['T'], yok, paW: i === 0 ? 9 : 12, renk: { RV: 'line', PA: i >= 2 ? 'basic-soft' : 'accent-soft' } });
      s += g.S.cizgi(LP(g, [[30, 118], [82, 118]]), { renk: 'warn', w: 6 * g.sc }) + tx(g, 34, 132, 'Atresia', { a: 'middle', c: 'k b', renk: 'warn' });
      s += ASD(g, 1) + okg(g, [[78, 95], [124, 95]], 'basic', 2.5) + akg(g, [[30, 30], [30, 80], [80, 95], [124, 95]], t, 'basic', { n: i >= 2 ? 1 : 3, hiz: 0.25 });
      if (i === 0) s += PDA(g, { renk: 'accent-soft', cizgi: 'accent' }) + okg(g, [[108, 68], [91, 68]], 'accent', 2.5) + akg(g, [[111, 68], [88, 68], [88, 52], [76, 40], [54, 38]], t, 'accent', { n: 3, hiz: 0.3 });
      if (i === 1) s += PDA(g, { soluk: true }) + BTT(g) + akg(g, [[124, 31], [122, 6], [90, 0], [62, 6], [58, 36]], t, 'accent', { n: 3, hiz: 0.3 });
      if (i >= 2) { s += tup(g, [[30, 4], [30, 30], [52, 38]], 'ok', 12) + akg(g, [[30, 4], [30, 30], [52, 38], [76, 40]], t, 'basic', { n: 3, hiz: 0.25 }); s += yol(g, 'M24 60 L36 60', { renk: 'muted', w: 3 }); }
      if (i === 3) s += tup(g, [[2, 198], [2, 48], [30, 34]], 'ok', 12) + akg(g, [[2, 198], [2, 48], [30, 34], [52, 38], [76, 40]], t, 'basic', { n: 5, hiz: 0.18 });
      if (i < 3) {
        const R = [[['PGE₁: DAP abierto', 'accent'], ['± septostomía auricular con balón', 'accent']], [['Injerto: subclavia → AP', 'ok']], [['VCS directamente a la AP', 'ok']]][i];
        s += S.t(px, py + 8, 'Origen del flujo pulmonar', { c: 'k m' });
        s += S.t(px, py + 32, ['DAP', 'Injerto BTT', 'VCS (Glenn)'][i], { c: 'b', renk: 'accent' });
        R.forEach(([m, c], j) => { s += rozet(S, px, py + 66 + j * 34, m, c); });
        return s;
      }
      // basınç merdiveni
      s += S.t(px, py + 8, 'Flujo pasivo: diferencia de presión', { c: 'b k' });
      const by = py + 196, bw = 46, gap = (pw - 3 * bw) / 2, H = [150, 104, 40], ad = [['Venas', 'sistémicas'], ['Arteria', 'pulmonar'], ['Aurícula', 'izquierda']], c = ['ok', 'basic', 'crit'];
      H.forEach((h, j) => { const x = px + j * (bw + gap); s += S.kutu(x, by - h, bw, h, { dolgu: c[j] + '-soft', renk: c[j], r: 4 }) + S.t(x + bw / 2, by + 18, ad[j], { a: 'middle', c: 'k', lh: 15 }); });
      s += S.ok([[px + bw / 2, by - 150 - 8], [px + bw + gap + bw / 2, by - 104 - 8], [px + 2 * (bw + gap) + bw / 2, by - 40 - 8]], { renk: 'accent', w: 2.5 });
      s += S.t(px + bw / 2, by - 166, 'alta', { a: 'middle', c: 'k b', renk: 'ok' }) + S.t(px + 2 * (bw + gap) + bw / 2, by - 56 - 8, 'baja', { a: 'middle', c: 'k b', renk: 'crit' });
      s += S.t(px + 1.5 * bw + 1.5 * gap + 6, by - 110, 'RVP baja', { a: 'middle', c: 'k b', renk: 'basic' });
      return s;
    }
  });

  /* ================= 13. TGA, onarımlar, trunkus ================= */
  VIZ.kl03g_tga = (el) => SEKIL.sahne(el, {
    vb: [640, 330], vbDar: [380, 580], hareket: true, sure: 12,
    secenek: { id: 'k', ad: 'Circulación o reparación', liste: [{ d: 't', ad: 'TGA (sin reparar)' }, { d: 'a', ad: 'Intercambio arterial' }, { d: 's', ad: 'Senning' }, { d: 'r', ad: 'Rastelli' }, { d: 'x', ad: 'Truncus' }] },
    param: [{ id: 'v', ad: 'CIV presente (0 no, 1 sí)', min: 0, max: 1, adim: 1, deger: 0 }],
    ciz: (S, t, p) => {
      const { g, px, py, pw } = Z(S), k = p.k;
      let s = '', not = [];
      if (k === 't') {
        s += kalp(g, { swap: true, renk: { Ao: 'basic-soft', PA: 'crit-soft' } });
        s += akg(g, AKIS.ven, t, 'basic', { n: 6, hiz: 0.12 }) + akg(g, AKIS.art, t, 'crit', { n: 6, hiz: 0.12 });
        s += PDA(g, { renk: 'accent-soft', cizgi: 'accent' }) + okg(g, [[108, 68], [91, 68]], 'accent', 2.5, { cift: true }) + ASD(g, 1) + okg(g, [[114, 95], [86, 95]], 'accent', 2.5, { cift: true });
        if (p.v >= 1) s += VSD(g, 1, 9) + okg(g, [[118, 142], [82, 142]], 'accent', 2.5, { cift: true });
        not = ['Cuerpo → AD → VD → aorta', 'Pulmón → AI → VI → AP', 'Mezcla: foramen oval, DAP' + (p.v >= 1 ? ', CIV' : '')];
      } else if (k === 'a') {
        s += kalp(g, {});
        s += yol(g, 'M80 92 L96 92 M103 92 L119 92', { renk: 'warn', w: 2.5, kesik: true });
        s += g.S.daire(...g.P(104, 106), 4 * g.sc, { dolgu: 'ok', renk: 'ok' }) + g.S.daire(...g.P(118, 106), 4 * g.sc, { dolgu: 'ok', renk: 'ok' });
        if (p.v >= 1) s += g.S.cizgi(LP(g, [[100.5, 130], [100.5, 154]]), { renk: 'ok', w: 5 * g.sc });
        s += akg(g, AKIS.ven, t, 'basic', { n: 6, hiz: 0.12 }) + akg(g, AKIS.art, t, 'crit', { n: 6, hiz: 0.12 });
        not = ['1  Las grandes arterias se seccionan y se intercambian', '2  Coronarias a la antigua raíz de la AP (verde)', '3  Se cierra la CIV si existe'];
      } else if (k === 's') {
        s += kalp(g, { swap: true, renk: { Ao: 'crit-soft', PA: 'basic-soft' } }) + ASD(g, 1);
        s += yol(g, 'M30 76 C60 70 92 110 130 104 C150 100 168 92 180 96', { renk: 'ok', w: 4 });
        s += akg(g, [[216, 91], [150, 90], [100, 95], [60, 104], [52, 140], [78, 156], [88, 120], [88, 52], [76, 40]], t, 'crit', { n: 6, hiz: 0.12 }) + akg(g, [[30, 20], [30, 80], [80, 112], [130, 112], [148, 140], [120, 152], [111, 118], [111, 46], [124, 30]], t, 'basic', { n: 6, hiz: 0.12 });
        not = ['Túnel (verde): sangre venosa pulmonar', 'Por la CIA al VD → aorta', 'El VD sigue siendo el ventrículo sistémico'];
      } else if (k === 'r') {
        s += kalp(g, { swap: true, renk: { Ao: 'crit-soft', PA: 'basic-soft' } });
        s += darTup(g, [111, 110], [0, 1], 13, 4.5) + yol(g, 'M104 92 L118 106 M118 92 L104 106', { renk: 'ink', w: 3 });
        s += yol(g, 'M100 132 C96 120 92 116 88 112', { renk: 'ok', w: 5 * g.sc });
        s += tup(g, [[62, 126], [56, 80], [70, 60], [104, 56]], 'ok', 8);
        s += akg(g, [[150, 150], [100, 136], [88, 112], [88, 52]], t, 'crit', { n: 4, hiz: 0.2 }) + akg(g, [[50, 160], [62, 126], [56, 80], [70, 60], [104, 56]], t, 'basic', { n: 4, hiz: 0.2 });
        not = ['1  Parche de la CIV: VI → aorta', '2  Se liga la AP proximal (✕)', '3  VD → AP: conducto valvulado'];
      } else {
        s += kalp(g, { yok: ['Ao', 'PA'] }) + VSD(g, 1, 10);
        s += tup(g, [[100, 140], [100, 60]], 'accent-soft', 17) + tup(g, [[100, 64], [126, 30], [148, 27], [164, 36], [172, 56]], 'accent-soft', 13) + tup(g, [[100, 74], [76, 52], [52, 50]], 'accent-soft', 11);
        s += tx(g, 112, 86, 'Truncus', { c: 'k b' });
        s += akg(g, [[60, 160], [100, 140], [100, 64], [126, 30], [148, 27]], t, 'basic', { n: 3, hiz: 0.2 }) + akg(g, [[150, 150], [100, 140], [100, 74], [76, 52], [52, 50]], t, 'crit', { n: 3, hiz: 0.2 });
        // PVR – zaman iç grafiği
        const gx = px + 10, gy = py + 10, gw = pw - 20, gh = S.dar ? 110 : 120;
        s += S.cizgi([[gx, gy], [gx, gy + gh], [gx + gw, gy + gh]], { renk: 'muted', w: 1.4 }) + S.t(gx + 6, gy + 12, 'RVP', { c: 'k b' }) + S.t(gx + gw, gy + gh + 16, 'tiempo →', { a: 'end', c: 'k m' });
        const yy = (v) => gy + gh - v * gh;
        const egri = []; for (let u = 0; u <= 1.001; u += 0.05) egri.push([gx + u * gw, yy(u < 0.25 ? 0.85 - u * 2.6 : u < 0.5 ? 0.2 : 0.2 + (u - 0.5) * 1.4)]);
        s += S.cizgi(egri, { renk: 'basic', w: 3 });
        s += S.t(gx + 4, gy + gh + 16, 'nacimiento', { c: 'k' });
        s += rozet(S, px, gy + gh + 44, 'RVP ↓ → Qp ↑ → insuficiencia cardiaca', 'warn');
        s += rozet(S, px, gy + gh + 78, 'Sin tratamiento: RVP ↑, cianosis', 'crit');
        s += S.t(px, gy + gh + 114, ['Reparación: parche de la CIV, se separa la AP,', 'conducto VD → AP (Rastelli)'], { c: 'k m', lh: 17 });
        return s;
      }
      const lg = [['basic', 'Desoxigenada'], ['crit', 'Oxigenada'], ['accent', 'Mezcla']];
      lg.forEach(([c, m], j) => { const x = px + (S.dar ? j * 116 : 0), y = py + (S.dar ? 0 : j * 22); s += S.daire(x + 6, y, 6, { dolgu: c, renk: c }) + S.t(x + 18, y + 5, m, { c: 'k' }); });
      s += lejant(S, px, py + (S.dar ? 34 : 84), not);
      return s;
    },
    metin: (p) => ({
      t: 'La aorta sale del ventrículo derecho y la arteria pulmonar del izquierdo; la vida depende de la mezcla a través del foramen oval y del DAP. La CIV aumenta la mezcla y reduce la hipoxemia; por lo general se necesita PGE₁. [[K7 s. 789]]',
      a: 'La aorta se reconecta al ventrículo izquierdo y la arteria pulmonar al derecho; las arterias coronarias se reimplantan en la antigua raíz de la arteria pulmonar; si existe, se cierra la CIV. [[K7 s. 789]]',
      s: 'Si el intercambio arterial no es posible: con la pared auricular se construye un túnel. La sangre venosa pulmonar pasa por la CIA al ventrículo derecho y se eyecta a la circulación sistémica. [[K7 s. 789]]',
      r: 'La TGA con CIV y estenosis pulmonar imita al Fallot, pero la obstrucción está en el ventrículo izquierdo; se pone un parche en la CIV, se dirige el flujo de salida del ventrículo izquierdo a la aorta, se liga la AP proximal y el ventrículo derecho se conecta a la AP con un conducto valvulado. [[K7 s. 789]]',
      x: 'Un único tronco sobre la CIV; ambos ventrículos eyectan hacia él. Tras el nacimiento, al descender la RVP, el flujo pulmonar aumenta mucho y aparece insuficiencia cardiaca; si no se trata, la RVP aumenta y se desarrollan cianosis y fisiología de Eisenmenger. [[K7 s. 789]]'
    }[p.k])
  });

  /* ================= 14. HLHS ================= */
  VIZ.kl03g_hlhs = (el) => SEKIL.sahne(el, {
    vb: [640, 330], vbDar: [380, 520], hareket: true, sure: 10,
    secenek: { id: 'k', ad: 'Abordaje', liste: [{ d: 'd', ad: 'Anatomía nativa' }, { d: 'n', ad: 'Norwood' }, { d: 'h', ad: 'Híbrido' }] },
    ciz: (S, t, p) => {
      const { g, px, py, pw } = Z(S), k = p.k, ng = k === 'n';
      let s = kalp(g, { kucukLV: true, kisa: true, yok: ng ? ['Ao', 'PA'] : [], aoW: 6, paW: 15, renk: { LA: 'crit-soft', PA: 'accent-soft' }, pos: { LV: [128, 172], RV: [56, 156] } });
      if (!ng) s += darTup(g, [111, 112], [0, 1], 6, 3);
      let not = [];
      if (k === 'd') {
        s += PDA(g, { renk: 'accent-soft', cizgi: 'accent' }) + okg(g, [[91, 68], [108, 68]], 'accent', 2.5);
        s += akg(g, [[60, 160], [86, 150], [88, 120], [88, 68], [111, 68], [111, 46], [124, 30], [146, 27], [162, 36]], t, 'accent', { n: 6, hiz: 0.15 });
        not = ['VI hipoplásico, válvula aórtica atrésica', 'Flujo aórtico (casi) totalmente por el DAP', 'El VD bombea sangre a ambas circulaciones'];
      } else if (k === 'n') {
        s += tup(g, V.PAs, 'basic-soft', 10) + tup(g, [[90, 126], [90, 52], [104, 34], [126, 27], [148, 27], [164, 36], [172, 56]], 'accent-soft', 17, { cizgi: 'ok' });
        s += BTT(g) + tup(g, [[62, 6], [58, 36], [52, 38]], 'basic-soft', 9);
        s += akg(g, [[60, 160], [86, 150], [90, 120], [90, 52], [104, 34], [126, 27], [148, 27], [164, 36]], t, 'accent', { n: 6, hiz: 0.15 }) + akg(g, [[124, 31], [122, 6], [90, 0], [62, 6], [58, 36]], t, 'accent', { n: 3, hiz: 0.3 });
        not = ['AP principal + aorta hipoplásica = nueva aorta', 'El VD pasa a ser la bomba sistémica', 'El cortocircuito BTT aporta el flujo pulmonar'];
      } else {
        s += PDA(g, { renk: 'ok-soft', cizgi: 'ok' });
        for (let j = 0; j < 4; j++) s += S.cizgi(LP(g, [[92 + j * 5, 63], [97 + j * 5, 73]]), { renk: 'ok', w: 1.6 });
        s += okg(g, [[91, 68], [108, 68]], 'accent', 2.5);
        s += ellg(g, 66, 39, 3, 9, { dolgu: 'warn', renk: 'warn' }) + ellg(g, 98, 56, 3, 8, { dolgu: 'warn', renk: 'warn' });
        s += akg(g, [[60, 160], [86, 150], [88, 120], [88, 68], [111, 68], [111, 46], [124, 30], [146, 27], [162, 36]], t, 'accent', { n: 6, hiz: 0.15 });
        not = ['Bandas en las ramas de la AP (amarillo): flujo ↓', 'Endoprótesis en el DAP (malla verde)', 'Flujo sistémico por el DAP con endoprótesis'];
      }
      const kaynak = { d: 'DAP', n: 'nueva aorta', h: 'DAP con endoprótesis' }[k];
      s += S.t(px, py + 8, 'Flujo a la aorta', { c: 'k m' }) + rozet(S, px, py + 34, kaynak, 'accent');
      s += lejant(S, px, py + 76, not);
      return s;
    },
    metin: (p) => ({
      d: 'Atresia de la válvula aórtica y marcada hipoplasia del ventrículo izquierdo; el ventrículo derecho eyecta con normalidad a la arteria pulmonar y todo el flujo que entra en la aorta, o casi todo, procede del DAP. [[K7 s. 790]]',
      n: 'Con la aorta hipoplásica y la arteria pulmonar principal se construye una nueva aorta, el flujo pulmonar se aporta mediante un cortocircuito BTT y el ventrículo derecho pasa a ser la bomba sistémica. [[K7 s. 790]]',
      h: 'Para reducir el flujo pulmonar se coloca una banda en las arterias pulmonares y, para asegurar el flujo sistémico, se implanta una endoprótesis en el DAP. [[K7 s. 790]]'
    }[p.k])
  });

  /* ================= 15. Klinik resimler (SEKIL.cizim) ================= */
  VIZ.kl03g_vsd_res = (el) => SEKIL.cizim(el, {
    baslik: 'Localizaciones de la CIV desde el ventrículo derecho',
    giris: 'Localice las cuatro posiciones de la CIV en la cara del tabique interventricular mediante referencias anatómicas. [[K7 s. 785]]',
    gorunumler: [{ ad: 'Corte del ventrículo derecho', resim: '../img/klinik/03g-vsd-sag-ventrikul.webp', en: 1024, boy: 765,
      noktalar: [
        { x: 485, y: 320, ad: 'Región membranosa (infracristal)', metin: 'Es el tipo de CIV más frecuente; es posterior y está por delante del velo septal tricuspídeo. [[K7 s. 785]]' },
        { x: 625, y: 225, ad: 'Región supracristal (subpulmonar)', metin: 'Está debajo de la válvula pulmonar; por el prolapso de la valva coronaria derecha con frecuencia se acompaña de insuficiencia aórtica. [[K7 s. 785]]' },
        { x: 435, y: 395, ad: 'Región de entrada', metin: 'Se sitúa por debajo de las válvulas tricúspide y mitral; por su desarrollo es similar a los defectos septales AV. [[K7 s. 785]]' },
        { x: 595, y: 415, ad: 'Tabique muscular medio/apical', metin: 'Es la segunda en frecuencia; puede ser única o múltiple y las pequeñas pueden cerrarse en la infancia. [[K7 s. 785]]' },
        { x: 515, y: 235, ad: 'Cresta supraventricular', metin: 'Los nombres «infracristal» y «supracristal» de los defectos proceden de que están debajo o encima de este arco muscular. [[K7 s. 785]]' },
        { x: 680, y: 90, ad: 'Válvula pulmonar', metin: 'Forma el límite superior del tracto de salida y conecta el ventrículo derecho con el tronco pulmonar. [[K7 s. 785]]' },
        { x: 345, y: 320, ad: 'Válvula tricúspide', metin: 'Su velo septal es la referencia principal para localizar los defectos membranosos y de entrada. [[K7 s. 785]]' }
      ] }]
  });

  VIZ.kl03g_fallot_res = (el) => SEKIL.cizim(el, {
    baslik: 'Cuatro componentes anatómicos de la tetralogía de Fallot',
    giris: 'Examine en el corte la estenosis de la salida del ventrículo derecho, la hipertrofia, la CIV y la aorta cabalgante. [[K7 s. 787]]',
    gorunumler: [{ ad: 'Corte anterior', resim: '../img/klinik/03g-fallot.webp', en: 1024, boy: 1372,
      noktalar: [
        { x: 578, y: 640, ad: 'Estenosis infundibular', metin: 'La estenosis por hipertrofia del músculo subpulmonar es dinámica y se considera responsable de las crisis hipercianóticas. [[K7 s. 787]]' },
        { x: 598, y: 745, ad: 'Válvula pulmonar y tracto de salida', metin: 'En al menos el 20–25% de los casos hay además estenosis de la válvula pulmonar o, raramente, estenosis supravalvular. [[K7 s. 787]]' },
        { x: 320, y: 1085, ad: 'Pared hipertrófica del ventrículo derecho', metin: 'El ventrículo derecho, que trabaja contra una resistencia elevada del tracto de salida, se hipertrofia de forma marcada. [[K7 s. 787]]' },
        { x: 510, y: 785, ad: 'CIV', metin: 'Por el amplio defecto del tabique superior, la sangre desoxigenada se mezcla con la sangre de la aorta mediante un cortocircuito de derecha a izquierda. [[K7 s. 787]]' },
        { x: 450, y: 560, ad: 'Aorta cabalgante', metin: 'La aorta ancha se sitúa sobre el defecto y recibe sangre de los dos ventrículos, izquierdo y derecho. [[K7 s. 787]]' },
        { x: 755, y: 935, ad: 'Ventrículo izquierdo', metin: 'A través de la CIV, el ventrículo izquierdo comparte con el derecho la presión y la eyección sistémica. [[K7 s. 787]]' },
        { x: 280, y: 690, ad: 'Aurícula derecha', metin: 'La sangre venosa sistémica pasa de la aurícula derecha al ventrículo derecho hipertrófico. [[K7 s. 787]]' }
      ] }]
  });

  VIZ.kl03g_fontan_res = (el) => SEKIL.cizim(el, {
    baslik: 'Conexiones del Fontan extracardiaco modificado',
    giris: 'Examine la conexión directa de las venas sistémicas con las arterias pulmonares sin soporte ventricular. [[K7 s. 788]]',
    gorunumler: [{ ad: 'Vista anterior externa', resim: '../img/klinik/03g-fontan.webp', en: 1024, boy: 1372,
      noktalar: [
        { x: 345, y: 415, ad: 'Conexión VCS–AP derecha (Glenn)', metin: 'El retorno venoso de la parte superior del cuerpo va directamente a la arteria pulmonar derecha mediante la anastomosis de Glenn bidireccional. [[K7 s. 788]]' },
        { x: 225, y: 720, ad: 'Injerto extracardiaco de la VCI', metin: 'El retorno venoso de la parte inferior del cuerpo se dirige a la arteria pulmonar mediante un injerto tubular que pasa por fuera de la aurícula derecha. [[K7 s. 788]]' },
        { x: 715, y: 462, ad: 'AP derecha e izquierda', metin: 'Como la sangre fluye sin ventrículo derecho, una RVP baja y una presión baja en la aurícula izquierda son vitales. [[K7 s. 788]]' },
        { x: 720, y: 960, ad: 'Ventrículo izquierdo', metin: 'El ventrículo izquierdo, único ventrículo funcional, sostiene toda la circulación sistémica. [[K7 s. 788]]' },
        { x: 535, y: 310, ad: 'Aorta', metin: 'El flujo sistémico se aporta a la aorta desde el único ventrículo funcional; el éxito depende de una presión venosa sistémica alta. [[K7 s. 788]]' },
        { x: 805, y: 555, ad: 'Aurícula izquierda y venas pulmonares', metin: 'El aumento de la presión en la aurícula izquierda reduce de inmediato el gradiente de presión que impulsa el flujo transpulmonar pasivo. [[K7 s. 788]]' }
      ] }]
  });
})();
