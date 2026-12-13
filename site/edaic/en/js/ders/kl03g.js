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
      s += L('RA', 48, 96, kisa ? 'RA' : 'Right atrium', 'middle') + L('LA', 150, 96, kisa ? 'LA' : 'Left atrium', 'middle');
      s += L('RV', 60, 156, kisa ? 'RV' : 'Right ventricle', 'middle') + L('LV', 142, 156, kisa ? 'LV' : 'Left ventricle', 'middle');
      s += L('SVC', 22, 12, 'SVC', 'end') + L('IVC', 9, 196, 'IVC', 'start') + L('PV', 204, 73, 'PV', 'middle');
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
    o: 'Defects that obstruct left ventricular outflow (coarctation of the aorta, aortic stenosis) cause congestive heart failure; on the right, the outflow obstruction is pulmonary valve stenosis. [[K7 s. 779–780]]',
    s: 'Oxygenated blood returns to the right heart through a VSD, ASD or PDA; if pulmonary flow increases markedly, heart failure predominates. [[K7 s. 779–780]]',
    a: 'Unoxygenated blood passes into the systemic circulation and causes cyanosis; in Fallot, pulmonary atresia and tricuspid atresia, pulmonary flow is decreased. [[K7 s. 779]] [[K7 s. 781]]',
    b: 'In transposition, truncus, single ventricle, double-outlet right ventricle, total anomalous pulmonary venous return and hypoplastic left heart, pulmonary flow is increased despite the right-to-left shunt. [[K7 s. 779–781]]',
    e: 'Six defects with which patients may reach adulthood without treatment: bicuspid aortic valve, coarctation of the aorta, pulmonary valve stenosis, ostium secundum ASD, VSD and PDA. [[K7 s. 779]]'
  };
  const fAoYol = [[101, 142], [107, 124], [111, 104], [111, 46], [124, 30], [146, 27], [162, 36], [172, 56]];
  VIZ.kl03g_siniflama = (el) => SEKIL.sahne(el, {
    vb: [640, 330], vbDar: [380, 560], hareket: true, sure: 12,
    secenek: { id: 'k', ad: 'Group', liste: [{ d: 'o', ad: 'Obstruction' }, { d: 's', ad: 'Left-to-right' }, { d: 'a', ad: 'Right-to-left, flow ↓' }, { d: 'b', ad: 'Right-to-left, flow ↑' }, { d: 'e', ad: 'Survival to adulthood' }] },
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
        s += S.t(px, py + 8, 'Survival to adulthood without treatment', { c: 'b k' });
        const L = ['1  Bicuspid aortic valve', '2  Coarctation of the aorta', '3  Pulmonary valve stenosis', '4  Ostium secundum ASD', '5  VSD', '6  PDA'];
        s += S.dar ? lejant(S, px, py + 34, L.slice(0, 3)) + lejant(S, px + 180, py + 34, L.slice(3)) : lejant(S, px, py + 36, L, -1, 22);
        return s;
      }
      const Q = { o: [0.5, 0.5], s: [0.95, 0.5], a: [0.22, 0.5], b: [0.95, 0.5] }[k];
      s += S.t(px, py + 8, 'Flow (schematic)', { c: 'k m' });
      s += cubuk(S, px, py + 36, pw, Q[0], 'Pulmonary flow (Qp)', 'basic') + cubuk(S, px, py + 76, pw, Q[1], 'Systemic flow (Qs)', 'crit');
      const sn = { o: ['Heart failure', 'warn'], s: ['Heart failure', 'warn'], a: ['Cyanosis', 'basic'], b: ['Cyanosis', 'basic'] }[k];
      s += rozet(S, px, py + 116, sn[0], sn[1]);
      const L = { o: ['1  Coarctation of the aorta', '2  Aortic stenosis', '3  Pulmonary valve stenosis'], s: ['VSD · ASD · PDA', 'Oxygenated blood returns to the right heart'], a: ['Fallot · pulmonary atresia', 'tricuspid atresia'], b: ['Transposition (shown) · truncus', 'single ventricle · HLHS and others'] }[k];
      s += lejant(S, px, py + 152, L);
      return s;
    },
    metin: (p) => SNM[p.k]
  });

  /* ================= 2. eritrositoz (gerçek eğri; korunur) ================= */
  const eKap = (x) => 20 + 1.5 * (x - 40), eVis = (x) => Math.min(100, 10 * Math.exp(0.045 * (x - 40))), eSun = (x) => Math.max(0, eKap(x) * (1 - 1.4 * eVis(x) / 100));
  VIZ.kl03g_eritrositoz = (el) => SEKIL.grafik(el, {
    vb: [640, 340], vbDar: [380, 380],
    x: { min: 40, max: 80, ad: 'Haematocrit (%)', adimlar: [40, 50, 60, 65, 70, 80] }, y: { min: 0, max: 100, ad: 'Relative value (schematic)', adimlar: [0, 50, 100] },
    param: [{ id: 'h', ad: 'Haematocrit', min: 40, max: 80, adim: 1, deger: 58, birim: '%' }],
    secenek: { id: 'b', ad: 'Symptoms of hyperviscosity', liste: [{ d: '0', ad: 'No symptoms' }, { d: '1', ad: 'Symptoms present' }] },
    egriler: [{ f: eKap, ad: 'Oxygen-carrying capacity', renk: 'ok' }, { f: eVis, ad: 'Blood viscosity', renk: 'warn' }, { f: eSun, ad: 'Oxygen delivery', renk: 'accent', w: 4 }],
    noktalar: (p) => [{ x: p.h, y: eSun(p.h), ad: 'Selected' }],
    dikey: () => [{ x: 65, ad: '65%' }],
    okuma: (p) => {
      const rz2 = (a, c) => `<b style="color:var(--${c})">${a}.</b> `;
      const not = '<br><small>Erythropoietin ↑ (kidney) → red cell mass ↑ [[K7 s. 780]]</small>';
      if (p.b === '1') return rz2('Decompensated erythrocytosis', 'crit') + 'Equilibrium cannot be achieved; there are symptoms of hyperviscosity and a risk of thrombosis, especially stroke. Dehydration increases the risk; the greatest risk is in children younger than 4 years. [[K7 s. 780]]' + not;
      if (p.h < 65) return rz2('Compensated erythrocytosis', 'ok') + 'Tissue oxygenation has returned to normal, the haematocrit is stable and usually below 65%; phlebotomy is generally not recommended. [[K7 s. 780]]' + not;
      return rz2('Borderline', 'warn') + 'The book’s criterion against phlebotomy is the combination of no symptoms and a haematocrit below 65%; in this patient the second criterion is not met. [[K7 s. 780]]' + not;
    }
  });

  /* ================= 3. cerrahiden sağ kalanlarda sorunlar: kalpteki yerleri ================= */
  const SOR = [
    { d: 'ar', ad: 'Arrhythmia', yer: [36, 60], m: 'Arrhythmias are among the leading problems in survivors of congenital heart surgery; the rhythm is checked before surgery. [[K7 s. 781–782]]' },
    { d: 'hx', ad: 'Hypoxaemia', yer: [178, 28], r: ['High risk: cyanotic disease', 'crit'], m: 'Mixing of unoxygenated blood into the aorta causes hypoxaemia; cyanotic congenital heart disease is a high-risk criterion in non-cardiac surgery. [[K7 s. 782]] Chronic hypoxaemia leads to erythrocytosis. [[K7 s. 780]]' },
    { d: 'ph', ad: 'Pulmonary HT', yer: [80, 28], r: ['High-risk criterion', 'crit'], m: 'Long-standing increased pulmonary flow irreversibly raises PVR and the right ventricle hypertrophies; primary or secondary pulmonary hypertension is a high-risk criterion. [[K7 s. 782]] [[K7 s. 784]]' },
    { d: 'sn', ad: 'Residual shunt', yer: [100, 166], r: ['Intermediate risk: intracardiac shunt', 'warn'], m: 'A shunt may persist after repair; an intracardiac shunt is an intermediate-risk criterion in non-cardiac surgery. [[K7 s. 782]]' },
    { d: 'pe', ad: 'Paradoxical embolism', yer: [100, 82], m: 'Whatever the direction of the shunt, air bubbles and particles in intravenous fluids are meticulously removed; otherwise paradoxical embolism to the cerebral or coronary circulation may occur. [[K7 s. 784]]' },
    { d: 'en', ad: 'Endocarditis', yer: [160, 138], m: 'Bacterial endocarditis is one of the common problems in survivors; even after complete repair, the need for prophylactic antibiotics is assessed separately. [[K7 s. 781–782]]' }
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
    secenek: { id: 'r', ad: 'Problem', liste: SOR.map((z) => ({ d: z.d, ad: z.ad })) },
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
      if (k === 'hx') s += gosterge(S, px + pw / 2, my + 52, 34, 0.35, 'SpO₂', 'basic', 'low');
      if (k === 'ph') s += gosterge(S, px + pw / 2, my + 52, 34, 0.88, 'PVR', 'warn', 'high');
      if (k === 'sn') s += rozet(S, px, my + 20, 'Leak at the patch edge', 'crit');
      if (k === 'pe') s += rozet(S, px, my + 20, 'Air / particles in the i.v. line', 'basic') + rozet(S, px, my + 54, '→ cerebral and coronary circulations', 'crit');
      if (k === 'en') s += rozet(S, px, my + 20, 'Vegetation on the valve', 'warn');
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
    secenek: { id: 'k', ad: 'View', liste: [{ d: 'a', ad: 'Anatomy' }, { d: 'h', ad: 'Anaesthetic goal' }] },
    ciz: (S, t, p) => {
      const { g, px, py, pw } = Z(S);
      let s = psKalp(g, t);
      if (p.k === 'a') {
        [[1, 36, 182], [2, 70, 104], [3, 108, 58], [4, 120, 84]].forEach(([n, x, y]) => { s += no(g, x, y, n, 1); });
        s += lejant(S, px, py + 6, ['1  Concentric RV hypertrophy', '2  Doming valve with fused leaflets', '3  Poststenotic dilatation', '4  PFO/ASD: right-to-left (possible)']);
        const by = py + (S.dar ? 104 : 112), bw = pw - 20;
        s += S.t(px, by, 'Systolic pressure (schematic)', { c: 'k m' });
        s += cubuk(S, px, by + 26, bw, 0.95, 'Right ventricle', 'warn') + cubuk(S, px, by + 66, bw, 0.32, 'Pulmonary artery', 'basic');
        const x1 = px + bw * 0.32, x2 = px + bw * 0.95, yb = by + 98;
        s += S.ok([[x1, yb], [x2, yb]], { renk: 'crit', w: 2, cift: true }) + S.t((x1 + x2) / 2, yb + 20, 'Severe: > 60–80 mm Hg', { a: 'middle', c: 'b k', renk: 'crit' });
      } else {
        s += okg(g, [[30, -2], [30, 22]], 'ok', 4) + okg(g, [[2, 214], [2, 190]], 'ok', 4) + yol(g, 'M58 40 C58 30 72 26 80 34', { renk: 'warn', w: 3 });
        const gy = py + 50, d = pw / 3;
        s += gosterge(S, px + d / 2, gy, 30, 0.62, 'Heart rate', 'ok', 'normal–mild ↑') + gosterge(S, px + d * 1.5, gy, 30, 0.82, 'Preload', 'ok', '↑') + gosterge(S, px + d * 2.5, gy, 30, 0.18, 'PVR', 'warn', 'Avoid ↑');
        s += lejant(S, px, gy + 76, ['Excessive tachycardia impairs ventricular filling', 'Hypoxaemia, hypercarbia → PVR ↑']);
      }
      return s;
    },
    metin: (p) => (p.k === 'a' ? 'The valve is usually deformed, bicuspid or tricuspid; the leaflets are partly fused, with systolic doming on echo. In severe stenosis the gradient exceeds 60–80 mm Hg depending on age; if a PFO or ASD is present, a right-to-left shunt can occur. [[K7 s. 783]]' : 'Cardiac output depends on a high heart rate, but excessive increases impair ventricular filling; the aim is a normal or slightly high heart rate, increased preload and avoidance of a rise in PVR. In symptomatic patients the first treatment is generally percutaneous balloon valvuloplasty. [[K7 s. 783]]')
  });

  /* ================= 5. SVR/PVR dengesi ================= */
  VIZ.kl03g_denge = (el) => SEKIL.sahne(el, {
    vb: [640, 330], vbDar: [380, 600], hareket: true, sure: 10,
    param: [{ id: 'd', ad: 'Defect (0 small – 1 large)', min: 0, max: 1, adim: 0.05, deger: 0.2 }, { id: 'o', ad: 'SVR/PVR ratio', min: 0.5, max: 4, adim: 0.1, deger: 2.5 }],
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
      s += `<g style="opacity:${rest ? 0.3 : 1}">` + pth(S, `M${f(cx - 12)} ${f(by + 34)} L${f(cx)} ${f(by)} L${f(cx + 12)} ${f(by + 34)} Z`, { dolgu: 'line', renk: 'muted' }) + S.cizgi([L, R], { renk: 'ink', w: 4 }) + kefe(L[0], L[1], 'SVR', 'crit') + kefe(R[0], R[1], 'PVR', 'basic') + '</g>';
      const ty = py + 150;
      s += S.t(px, ty, 'Qp/Qs ≈ ' + S.f(q), { c: 'b a' }) + S.t(px, ty + 20, q > 1.05 ? '> 1: left-to-right' : q >= 0.95 ? '= 1: no shunt or balanced' : '< 1: right-to-left', { c: 'k' });
      s += cubuk(S, px, ty + 50, pw, S.clamp(q / 3, 0.05, 1), 'Qp', 'basic') + cubuk(S, px, ty + 86, pw, 1 / 3, 'Qs', 'crit');
      s += rozet(S, px, ty + 124, rest ? 'Restrictive (small)' : 'Nonrestrictive (large)', rest ? 'ok' : 'warn');
      return s;
    },
    metin: (p) => {
      const e = ' Whatever the direction of the shunt, air and particles are removed from i.v. fluids. [[K7 s. 784]]';
      if (p.d < 0.4) return 'In a small communication the size of the opening determines flow; the balance scale is inactive. [[K7 s. 784]]' + e;
      if (p.o > 1.1) return 'A rise in SVR relative to PVR increases the left-to-right shunt; because right ventricular afterload is normally 5% of that of the left ventricle, even a small pressure difference greatly increases pulmonary flow. [[K7 s. 783–784]]' + e;
      if (p.o < 0.9) return 'A rise in PVR relative to SVR favours a right-to-left shunt. [[K7 s. 784]]' + e;
      return 'If SVR and PVR are close to each other, flow across a nonrestrictive defect is bidirectional and balanced; Qp/Qs approaches 1. [[K7 s. 783–784]]' + e;
    }
  });

  /* ================= 6. Eisenmenger ================= */
  const akcigerYol = (x, y, w, h) => `M${f(x + w * 0.56)} ${f(y)} C${f(x + w * 0.98)} ${f(y + h * 0.06)} ${f(x + w)} ${f(y + h * 0.62)} ${f(x + w * 0.93)} ${f(y + h)} L${f(x + w * 0.08)} ${f(y + h)} C${f(x - w * 0.02)} ${f(y + h * 0.7)} ${f(x + w * 0.12)} ${f(y + h * 0.08)} ${f(x + w * 0.56)} ${f(y)} Z`;
  VIZ.kl03g_eisenmenger = (el) => SEKIL.adim(el, {
    vb: [640, 380], vbDar: [380, 680], hareket: true, oto: false,
    adimlar: [
      { ad: 'Left-to-right shunt', metin: 'Because left-sided pressure is high, blood flows from left to right and pulmonary flow increases. [[K7 s. 783]]' },
      { ad: 'Pulmonary congestion', metin: 'Extravascular lung water increases; gas exchange is impaired, compliance falls and the work of breathing increases. The enlarged left atrium compresses the left bronchus, and the distended vessels compress the small bronchi. [[K7 s. 784]]' },
      { ad: 'PVR irreversibly ↑', metin: 'Over the years, vascular changes irreversibly raise PVR; the right ventricle hypertrophies and right-sided pressures progressively increase. [[K7 s. 784]]' },
      { ad: 'The shunt reverses', metin: 'When right heart pressure exceeds left heart pressure, the shunt reverses to right-to-left: Eisenmenger syndrome. [[K7 s. 784]]' }
    ],
    ortak: (S, i, t) => {
      const { g, px, py, pw } = Z(S);
      let s = kalp(g, { kalinRV: i >= 2, paW: [17, 18, 14, 11][i], cerceve: i >= 2 ? { RV: 'warn' } : {}, renk: i === 3 ? { Ao: 'accent-soft' } : {} });
      s += VSD(g, 1, 9);
      const pts = i === 3 ? [[70, 142], [134, 142]] : [[134, 142], [70, 142]], col = i === 3 ? 'basic' : 'crit';
      s += okg(g, pts, col, [6, 5, 2, 5][i], { soluk: i === 2 }) + (i === 2 ? '' : akg(g, pts, t, col, { n: 4, hiz: 0.35 }));
      s += akg(g, AKIS.pa, t, 'basic', { n: [8, 8, 4, 2][i], hiz: 0.25 });
      if (i === 3) s += akg(g, AKIS.ao, t, 'basic', { n: 3, hiz: 0.2 }) + rz(g, 196, 30, 'Cyanosis', { w: 80, dolgu: 'basic-soft', renk: 'basic' });
      // akciğer penceresi
      const lw = S.dar ? 220 : pw, lh = 140, lx = S.dar ? px + 68 : px, ly = py;
      s += pth(S, akcigerYol(lx, ly, lw, lh), { dolgu: 'paper', renk: 'muted', w: 1.6 }) + S.t(lx + lw * 0.56, ly + 18, 'Lung section', { a: 'middle', c: 'k m' });
      const ax = lx + lw * 0.36, ay = ly + 82, R = i === 1 ? 36 : 32, med = [5, 5, 15, 18][i];
      s += S.daire(ax, ay, R, { dolgu: KAS, renk: KAS2, w: 1.4 }) + S.daire(ax, ay, R - med, { dolgu: i === 3 ? 'accent-soft' : 'basic-soft', renk: 'muted', w: 1.2 });
      s += S.daire(ax, ay, R - med + 2, { dolgu: 'none', renk: 'warn', w: i >= 2 ? 2 : 0.8 });
      s += S.t(ax, ay + R + 16, 'Arteriole', { a: 'middle', c: 'k' });
      const bx = lx + lw * 0.76, bry = i === 1 ? 10 : 18;
      s += ell(S, bx, ay, 22, bry + 6, { dolgu: 'paper', renk: 'muted', w: 4 }) + ell(S, bx, ay, 16, bry, { dolgu: 'line', renk: 'muted', w: 1 }) + S.t(bx, ay + 42, 'Bronchus', { a: 'middle', c: 'k' });
      if (i === 1) { [[-50, -30], [-6, -40], [26, 34], [-52, 30], [40, -34], [-20, 46]].forEach(([dx, dy]) => { s += S.daire(ax + dx + 20, ay + dy, 3.5, { dolgu: 'basic-soft', renk: 'basic', w: 1 }); }); s += S.ok([[ax + R + 2, ay], [bx - 22, ay]], { renk: 'warn', w: 2 }); }
      // basınç çubukları
      const yb = ly + lh + 36, P = [[1, 0.25], [1, 0.35], [1, 0.72], [0.82, 1]][i];
      s += cubuk(S, px, yb, pw, P[0], 'Left ventricular pressure', 'crit') + cubuk(S, px, yb + 38, pw, P[1], 'Right ventricular pressure', i === 3 ? 'crit' : 'warn');
      const ry = yb + 66;
      if (i === 1) s += S.dar ? rozet(S, px, ry + 8, 'Gas exchange ↓', 'warn') + rozet(S, px + 150, ry + 8, 'Compliance ↓', 'warn') + rozet(S, px, ry + 40, 'Work of breathing ↑', 'warn') : rozet(S, px, ry + 8, 'Gas exchange ↓', 'warn') + rozet(S, px + 136, ry + 8, 'Compliance ↓', 'warn');
      if (i === 2) s += rozet(S, px, ry + 8, 'Media thickens · PVR ↑', 'warn');
      if (i === 3) s += rozet(S, px, ry + 8, 'Right pressure > left pressure', 'crit');
      // zaman şeridi
      const x0 = S.dar ? 20 : 40, x1 = S.dar ? 360 : 360, tyy = S.dar ? 652 : 352;
      s += S.ok([[x0, tyy], [x1, tyy]], { renk: 'muted', w: 2 }) + S.t(x0, tyy + 20, 'Birth', { c: 'k' }) + S.t((x0 + x1) / 2, tyy + 20, 'a few years', { a: 'middle', c: 'k' }) + S.t(x1, tyy + 20, 'advanced disease', { a: 'end', c: 'k' });
      s += S.daire(x0 + [0.08, 0.4, 0.7, 0.93][i] * (x1 - x0), tyy, 7, { dolgu: 'accent', renk: 'accent' });
      return s;
    }
  });

  /* ================= 7. ASD: açılmış sağ atriyum ================= */
  const ASDM = {
    s: 'The commonest type; usually an isolated lesion in the region of the fossa ovalis, with a single opening or several (fenestrated); sometimes the right upper pulmonary vein returns abnormally. [[K7 s. 784]]',
    v: 'In the upper part of the septum, near the superior vena cava; one or more of the right pulmonary veins often drain into the superior vena cava. [[K7 s. 784–785]]',
    p: 'In the lower part of the septum, just above the mitral and tricuspid valves; in most there is a cleft in the anterior mitral leaflet, the shunt is often large and significant mitral regurgitation may develop. [[K7 s. 785]]'
  };
  VIZ.kl03g_asd = (el) => SEKIL.sahne(el, {
    vb: [640, 320], vbDar: [380, 520], hareket: true, sure: 8,
    secenek: { id: 'k', ad: 'ASD type', liste: [{ d: 's', ad: 'Secundum' }, { d: 'v', ad: 'Sinus venosus' }, { d: 'p', ad: 'Primum' }] },
    ciz: (S, t, p) => {
      const d = S.dar, k = p.k, g = G(S, d ? 4 : 14, d ? 6 : 8, d ? 0.88 : 1);
      let s = '';
      if (k === 'v') s += tup(g, [[380, 28], [310, 30], [272, 40]], 'crit-soft', 12);
      s += yol(g, 'M70 60 C110 20 250 14 300 50 C340 80 350 150 330 210 C310 262 230 290 150 282 C90 276 50 240 44 180 C38 130 44 90 70 60 Z', { dolgu: 'basic-soft', renk: KAS, w: 12 * g.sc });
      s += yol(g, 'M150 74 C220 62 284 92 292 150 C298 200 262 232 204 236 C156 238 122 210 118 162 C116 112 126 80 150 74 Z', { dolgu: KAS, renk: KAS2, w: 1, op: 0.45 });
      s += ellg(g, 252, 50, 34, 15, { dolgu: 'basic', renk: 'muted', op: 0.55 }) + tx(g, 252, 26, 'SVC orifice', { a: 'middle', c: 'k' });
      s += ellg(g, 104, 252, 32, 17, { dolgu: 'basic', renk: 'muted', op: 0.55 }) + yol(g, 'M74 236 Q104 222 140 238', { renk: KAS2, w: 3 }) + tx(g, 104, 286, 'IVC orifice', { a: 'middle', c: 'k' });
      s += ellg(g, 170, 254, 11, 7, { dolgu: 'basic', renk: 'muted', op: 0.55 }) + tx(g, 176, 276, 'Coronary sinus', { c: 'k m' });
      s += ellg(g, 286, 246, 46, 20, { dolgu: 'paper', renk: 'ok', w: 2.5 }) + yol(g, 'M244 244 Q262 254 280 246 M282 246 Q296 236 316 238 M280 246 Q290 258 312 256', { renk: 'ok', w: 1.6 }) + tx(g, 300, 282, 'Tricuspid', { a: 'middle', c: 'k' });
      s += ellg(g, 206, 150, 36, 30, { dolgu: 'none', renk: KAS2, w: 4 }) + tx(g, 206, 196, 'Fossa ovalis', { a: 'middle', c: 'k m' });
      const del = (x, y, rx, ry) => ellg(g, x, y, rx, ry, { dolgu: 'crit-soft', renk: 'accent', w: 2.5 });
      const jet = (x, y, tx2, ty2) => akg(g, [[x, y], [tx2, ty2]], t, 'crit', { n: 4, hiz: 0.4 });
      if (k === 's') { s += del(206, 150, 17, 14) + del(232, 172, 5, 5) + jet(206, 150, 150, 200) + tup(g, [[372, 70], [330, 64]], 'crit-soft', 8, { soluk: true }) + tx(g, 366, 94, 'Right upper PV (sometimes)', { a: 'end', c: 'k m' }); }
      if (k === 'v') { s += del(240, 86, 15, 12) + jet(240, 86, 180, 120) + tx(g, 330, 16, 'Right PV → SVC', { a: 'middle', c: 'b k', renk: 'crit' }); }
      if (k === 'p') { s += del(250, 214, 22, 10) + jet(250, 214, 190, 190); }
      // yan panel
      const px = d ? 12 : 400, py = d ? 300 : 30;
      if (k === 's') {
        s += S.t(px, py, 'Single or fenestrated opening', { c: 'b k' });
        const sx = px + 50, sy = py + 64;
        s += ell(S, sx, sy, 40, 32, { dolgu: KAS, renk: KAS2, w: 1.4, op: 0.7 }) + ell(S, sx, sy, 15, 13, { dolgu: 'crit-soft', renk: 'accent', w: 2 }) + S.t(sx, sy + 50, 'single', { a: 'middle', c: 'k' });
        s += ell(S, sx + 110, sy, 40, 32, { dolgu: KAS, renk: KAS2, w: 1.4, op: 0.7 }) + [[-14, -8], [8, -12], [-4, 10], [16, 8], [-20, 12]].map(([a, b]) => ell(S, sx + 110 + a, sy + b, 5, 5, { dolgu: 'crit-soft', renk: 'accent', w: 1.5 })).join('') + S.t(sx + 110, sy + 50, 'fenestration', { a: 'middle', c: 'k' });
      } else if (k === 'v') {
        s += S.t(px, py, 'Upper septum, next to the SVC', { c: 'b k' });
        const G2 = G(S, px + 10, py + 20, 1);
        s += tup(G2, [[60, 0], [60, 110]], 'basic-soft', 22) + tup(G2, [[180, 30], [120, 40], [70, 46]], 'crit-soft', 12) + tup(G2, [[180, 70], [120, 70], [70, 72]], 'crit-soft', 12);
        s += S.t(px + 70, py + 146, 'SVC', { a: 'middle', c: 'k' }) + S.t(px + 160, py + 112, 'right PVs', { a: 'middle', c: 'k', renk: 'crit' });
      } else {
        s += S.t(px, py, 'Mitral valve (from the left atrium)', { c: 'b k' });
        const mx = px + 100, my = py + 74;
        s += ell(S, mx, my, 70, 46, { dolgu: 'paper', renk: KAS2, w: 6 });
        s += pth(S, `M${mx - 62} ${my - 6} Q${mx} ${my - 52} ${mx + 62} ${my - 6} Q${mx} ${my + 4} ${mx - 62} ${my - 6} Z`, { dolgu: 'crit-soft', renk: 'muted', w: 1.4 });
        s += pth(S, `M${mx - 62} ${my + 2} Q${mx} ${my + 44} ${mx + 62} ${my + 2} Q${mx} ${my + 12} ${mx - 62} ${my + 2} Z`, { dolgu: 'crit-soft', renk: 'muted', w: 1.4 });
        s += pth(S, `M${mx - 6} ${my - 38} L${mx} ${my - 4} L${mx + 6} ${my - 38}`, { dolgu: 'paper', renk: 'crit', w: 2.5 });
        s += S.t(mx, my + 64, 'Cleft in the anterior leaflet', { a: 'middle', c: 'b k', renk: 'crit' });
      }
      s += rozet(S, px, py + (d ? 176 : 196), 'Anaesthesia: avoid SVR ↑', 'ok');
      return s;
    },
    metin: (p) => ASDM[p.k] + ' If there is no heart failure, the response to agents is not markedly altered. [[K7 s. 785]]'
  });

  /* ================= 8. VSD: sağ ventrikülden septum ================= */
  const VSDY = {
    m: { x: 132, y: 132, j: [60, 40], ad: 'Membranous (infracristal)' },
    s: { x: 272, y: 66, j: [-30, 50], ad: 'Supracristal' },
    i: { x: 104, y: 214, j: [70, 10], ad: 'Inlet' },
    u: { x: 214, y: 196, j: [-50, 40], ad: 'Muscular' }
  };
  const VSDM = {
    m: 'The commonest; posterior, in front of the septal leaflet of the tricuspid valve (infracristal). [[K7 s. 785]]',
    u: 'The second most common; in the middle or apical part of the septum, with a single opening or several (Swiss cheese); small ones may close in childhood. [[K7 s. 785]]',
    s: 'In the subpulmonary septum; aortic regurgitation often accompanies it because the right coronary cusp can prolapse into the defect. [[K7 s. 785]]',
    i: 'At the ventricular inlet; similar to AV septal defects in development and location. [[K7 s. 785]]'
  };
  VIZ.kl03g_vsd = (el) => SEKIL.sahne(el, {
    vb: [640, 340], vbDar: [380, 560], hareket: true, sure: 8,
    secenek: { id: 'k', ad: 'VSD site', liste: [{ d: 'm', ad: 'Membranous' }, { d: 'u', ad: 'Muscular' }, { d: 's', ad: 'Supracristal' }, { d: 'i', ad: 'Inlet' }] },
    param: [{ id: 'b', ad: 'Defect size (0 small – 1 large)', min: 0, max: 1, adim: 0.1, deger: 0.3 }],
    ciz: (S, t, p) => {
      const d = S.dar, k = p.k, g = G(S, d ? 44 : 20, d ? 30 : 26, d ? 0.86 : 0.98), b = p.b;
      let s = '';
      s += yol(g, 'M40 120 C40 80 70 62 110 66 L246 62 C266 42 290 24 318 22 C348 22 362 42 356 66 C350 102 340 140 330 180 C315 240 260 290 200 296 C140 300 80 270 56 220 C44 190 40 150 40 120 Z', { dolgu: 'basic-soft', renk: KAS, w: 12 * g.sc });
      s += yol(g, 'M246 64 C268 46 292 30 318 30 C340 32 348 48 344 66 C330 70 300 76 260 84 Z', { dolgu: 'paper', renk: 'none', op: 0.55 });
      s += ellg(g, 318, 26, 30, 9, { dolgu: 'paper', renk: 'muted', w: 1.6 }) + yol(g, 'M290 26 Q304 36 318 26 Q332 36 346 26', { renk: 'muted', w: 1.4 }) + tx(g, 318, 8, 'Pulmonary valve', { a: 'middle', c: 'k' });
      s += yol(g, 'M112 94 C160 70 232 74 304 92 C310 100 304 110 294 110 C232 96 168 94 120 114 C110 112 106 100 112 94 Z', { dolgu: KAS, renk: KAS2, w: 1.4 }) + tx(g, 156, 104, 'Crista', { a: 'middle', c: 'k b' });
      s += yol(g, 'M206 106 C218 150 228 200 244 252', { renk: KAS, w: 13 * g.sc }) + yol(g, 'M206 106 C218 150 228 200 244 252', { renk: KAS2, w: 1 });
      ['M120 268 Q140 250 150 270', 'M170 276 Q186 256 198 280', 'M262 250 Q284 236 292 256', 'M290 210 Q308 200 316 216', 'M84 238 Q104 226 112 244'].forEach((dd) => { s += yol(g, dd, { renk: KAS2, w: 3 }); });
      s += yol(g, 'M58 92 C50 130 52 190 74 240', { renk: 'ok', w: 3 }) + yol(g, 'M58 100 C86 120 96 160 84 210 C76 214 70 212 66 206', { dolgu: 'ok-soft', renk: 'ok', w: 1.6 });
      s += yol(g, 'M78 160 L120 236 M82 186 L120 236 M74 204 L120 236', { renk: 'ok', w: 1 }) + ellg(g, 122, 240, 8, 12, { dolgu: KAS, renk: KAS2, w: 1 });
      s += tx(g, 36, 160, ['Tricuspid', 'septal', 'leaflet'], { a: 'end', c: 'k', lh: 14 });
      const del = (x, y, r, akt) => ellg(g, x, y, r, r * 0.85, { dolgu: akt ? 'crit-soft' : 'paper', renk: akt ? 'accent' : 'muted', w: akt ? 2.5 : 1.2, kesik: !akt });
      const r0 = 6 + b * 12;
      ['m', 's', 'i'].forEach((id) => { s += del(VSDY[id].x, VSDY[id].y, id === k ? r0 : 9, id === k); });
      [[214, 196], [258, 176], [180, 236], [242, 224], [196, 168]].forEach(([x, y], j) => { s += del(x, y, k === 'u' ? (j ? r0 * 0.5 : r0 * 0.75) : 6, k === 'u'); });
      const Y = VSDY[k];
      s += akg(g, [[Y.x, Y.y], [Y.x + Y.j[0], Y.y + Y.j[1]]], t, 'crit', { n: Math.round(2 + b * 5), hiz: 0.3 + b * 0.4, r: 3 + b * 1.5 });
      if (k === 's') { s += tup(g, [[272, 4], [268, -16]], 'crit-soft', 22) + yol(g, 'M260 8 Q270 30 284 8', { dolgu: 'crit-soft', renk: 'crit', w: 2 }) + okg(g, [[300, 0], [284, 20]], 'crit', 2) + tx(g, 300, -6, 'Right coronary cusp', { c: 'k', renk: 'crit' }); }
      const px = d ? 12 : 412, py = d ? 304 : 40;
      s += rozet(S, px, py, 'VSD: up to 25–35% of CHD', 'accent');
      s += S.t(px, py + 38, Y.ad, { c: 'b', renk: 'accent' });
      s += S.t(px, py + 64, b < 0.5 ? 'Restrictive: small left-to-right shunt' : 'Large: shunt depends on PVR', { c: 'k' });
      const tl = b < 0.5 ? [['Medical follow-up: ECG + echo', 'ok']] : [['Surgery before Eisenmenger syndrome develops', 'warn']];
      if (b < 0.5 && (k === 'u')) tl.push(['May close in childhood', 'ok']);
      if (k === 's') tl.push(['Aortic regurgitation', 'crit']);
      tl.forEach(([m, c], i) => { s += rozet(S, px, py + 96 + i * 34, m, c); });
      return s;
    },
    metin: (p) => VSDM[p.k] + (p.b < 0.5 ? ' Small VSDs are managed medically; right ventricular hypertrophy is followed with an ECG and the defect with echocardiography. [[K7 s. 785]]' : ' Large VSDs are closed surgically before pulmonary vascular disease and Eisenmenger physiology develop. [[K7 s. 785–786]]')
  });

  /* ================= 9. AVSD, PDA, PAPVR ================= */
  VIZ.kl03g_diger = (el) => SEKIL.sahne(el, {
    vb: [640, 330], vbDar: [380, 520], hareket: true, sure: 12,
    secenek: { id: 'k', ad: 'Lesion', liste: [{ d: 'v', ad: 'AV septal defect' }, { d: 'p', ad: 'PDA' }, { d: 'a', ad: 'PAPVR' }] },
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
        L = ['Common, abnormal AV valve (yellow)', 'Left-to-right shunt at two levels', 'Yellow arrows: mitral, tricuspid regurgitation']; R = [['Common in Down syndrome', 'warn']];
      } else if (k === 'p') {
        s += kalp(g, { paW: 16 }) + PDA(g, { renk: 'crit-soft', cizgi: 'accent' }) + okg(g, [[108, 68], [91, 68]], 'crit', 2.5);
        s += akg(g, [[111, 68], [88, 68], [88, 52], [76, 40], [54, 38]], t, 'crit', { n: 4, hiz: 0.3 }) + akg(g, AKIS.ven, t, 'basic', { n: 5, hiz: 0.12 });
        L = ['Aorta–main pulmonary artery connection', 'Restrictive or nonrestrictive']; R = [['Deterioration in preterm infants', 'warn'], ['Thoracoscopic repair later in life', 'ok']];
      } else {
        s += kalp(g, {});
        const gir = [[18, 92, 'Right atrium'], [30, 40, 'SVC'], [4, 150, 'IVC'], [64, 110, 'Coronary sinus']];
        const ix = Math.floor(t / 3) % 4, sec = gir[ix];
        s += tup(g, [[-30, sec[1] - 6], [-10, sec[1]], [sec[0], sec[1]]], 'crit-soft', 8) + akg(g, [[-30, sec[1] - 6], [-10, sec[1]], [sec[0], sec[1]]], t, 'crit', { n: 3, hiz: 0.4 });
        gir.forEach((q, j) => { const c = g.P(q[0], q[1]); s += S.daire(c[0], c[1], j === ix ? 6 : 4.5, { dolgu: j === ix ? 'crit' : 'paper', renk: j === ix ? 'crit' : 'muted', w: 1.4 }); });
        s += tx(g, -30, sec[1] - 16, 'Right pulmonary vein', { c: 'k', renk: 'crit' });
        L = ['Possible entry sites (dots):', 'right atrium, SVC, IVC, coronary sinus', 'Now: ' + sec[2]]; R = [['Course similar to secundum ASD', 'ok']];
      }
      s += lejant(S, px, py + 6, L);
      R.forEach(([m, c], i) => { s += rozet(S, px, py + 78 + i * 34, m, c); });
      return s;
    },
    metin: (p) => ({
      v: 'Contiguous atrial and ventricular defects, often with markedly abnormal AV valves; mitral and tricuspid regurgitation increase the volume load. The shunt is first left-to-right; as pulmonary hypertension increases, Eisenmenger develops with marked cyanosis. [[K7 s. 786]]',
      p: 'Restrictive or nonrestrictive left-to-right shunt; the goals are as for ASD and VSD. [[K7 s. 786]]',
      a: 'Variable left-to-right shunt; the course is generally excellent, similar to secundum ASD. Obstructed total anomalous pulmonary venous return requires emergency surgery immediately after birth. [[K7 s. 786]]'
    }[p.k])
  });

  /* ================= 10. obstrüksiyon şantı sabitler ================= */
  const kmsSant = (ob, o) => { const F = ob / 100; return S0c(F + (1 - F) * S0c((3 - o) / 2.5) * 0.7); };
  const S0c = (v) => Math.max(0, Math.min(1, v));
  VIZ.kl03g_karmasik = (el) => SEKIL.sahne(el, {
    vb: [640, 330], vbDar: [380, 580], hareket: true, sure: 8,
    param: [{ id: 'ob', ad: 'Outflow obstruction', min: 0, max: 100, adim: 5, deger: 40, birim: '%' }, { id: 'o', ad: 'SVR/PVR ratio', min: 0.5, max: 3, adim: 0.1, deger: 1.5 }],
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
      s += S.t(gx - 8, gy + 10, ['Right-to-left', 'to the left', 'shunt'], { a: 'end', c: 'k m', lh: 14 }) + S.t(gx + gw, gy + gh + 30, 'SVR/PVR →', { a: 'end', c: 'k m' }) + S.t(gx, gy + gh + 16, '0.5', { a: 'middle', c: 'k' }) + S.t(gx + gw, gy + gh + 16, '3', { a: 'middle', c: 'k' });
      [0, 50, 100].forEach((o2) => { const pts = []; for (let o = 0.5; o <= 3.001; o += 0.25) pts.push([X(o), Y(kmsSant(o2, o))]); s += S.cizgi(pts, { renk: 'muted', w: 1, kesik: true }); });
      const cur = []; for (let o = 0.5; o <= 3.001; o += 0.1) cur.push([X(o), Y(kmsSant(ob, o))]);
      s += S.kutu(gx + 1, Y(ob / 100), gw - 1, gh - (Y(ob / 100) - gy), { dolgu: 'warn-soft', renk: 'none', r: 0 });
      s += S.cizgi(cur, { renk: 'basic', w: 3.5 }) + S.daire(X(p.o), Y(sh), 6, { dolgu: 'accent', renk: 'paper', w: 2 });
      s += S.t(gx + 6, Y(ob / 100) + 16 > gy + gh ? gy + gh - 4 : Y(ob / 100) + 16, ob > 8 ? 'fixed part' : '', { c: 'k', renk: 'warn' });
      s += S.t(px, gy + gh + 56, 'Obstruction ' + ob+'\x25' + ' · SVR/PVR ' + S.f(p.o), { c: 'b k' });
      if (at) s += rozet(S, px, gy + gh + 86, 'Survival depends on the distal shunt (PDA)', 'warn');
      return s;
    },
    metin: (p) => (p.ob < 30 ? 'With mild obstruction the SVR/PVR ratio affects the amount of shunt: the curve is steep. [[K7 s. 787]]' : p.ob < 100 ? 'As obstruction increases, the fixed part grows and the curve flattens; the direction and size of the shunt become fixed. The shunt flows toward the unobstructed side. [[K7 s. 787]]' : 'In atresia the shunt is proximal to the atretic valve and entirely fixed; survival depends on a distal shunt in which blood flows in the opposite direction (usually a PDA, PFO, ASD or VSD). [[K7 s. 787]]')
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
      { ad: 'Four components', metin: 'Right ventricular outflow obstruction (in most, infundibular stenosis from hypertrophy of the subpulmonary muscle, the crista ventricularis), right ventricular hypertrophy and a VSD overridden by the aorta. In at least 20–25% there is also pulmonary stenosis, and in a small proportion supravalvular obstruction; the valve is often bicuspid and rarely atretic. [[K7 s. 787]]' },
      { ad: 'Fixed and variable shunt', metin: 'Both unoxygenated right ventricular blood and oxygenated left ventricular blood are ejected into the aorta. The fixed part is determined by the severity of the obstruction, and the variable part by SVR and PVR. [[K7 s. 787]]' },
      { ad: 'Dynamic obstruction', metin: 'Sympathetic tone increases infundibular obstruction; this is probably responsible for hypercyanotic spells in very young patients. [[K7 s. 787]]' },
      { ad: 'Surgery', metin: 'In palliation, to increase pulmonary flow, a synthetic graft is placed between the subclavian artery and the ipsilateral pulmonary artery (modified BTT shunt). In total correction, the VSD is closed, the obstructing infundibular muscle is resected and, if necessary, valvotomy or valvuloplasty is performed. [[K7 s. 787–788]]' },
      { ad: 'Anaesthetic goals', metin: 'Intravascular volume and SVR are maintained; factors that raise PVR, such as acidosis or excessive airway pressure, are avoided. Ketamine is often used because it maintains or increases SVR. A right-to-left shunt slows the uptake of inhalational agents and may hasten the onset of action of intravenous agents. [[K7 s. 788]]' },
      { ad: 'Hypercyanotic spell', metin: 'Intravenous fluid and phenylephrine (5 mcg/kg) are given: volume is maintained, SVR rises and the right-to-left shunt decreases (the variable part of the shunt depends on SVR and PVR [[K7 s. 787]]); β-blockers (e.g. propranolol) may relieve infundibular spasm. [[K7 s. 788]]' }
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
        s += S.t(t1[0], t1[1], 'a  Modified BTT shunt (green graft)', { c: 'b k' }) + S.t(t2[0], t2[1], 'b  Total correction: VSD patch (green)', { c: 'b k' });
        s += S.t(t2[0], t2[1] + 18, 'Infundibular muscle resected', { c: 'k m' });
        return s;
      }
      const { g, px, py, pw } = Z(S);
      if (i === 0) {
        s += fallotKalp(g, 4.5);
        [[1, 70, 112], [2, 36, 182], [3, 120, 160], [4, 126, 78]].forEach(([n, x, y]) => { s += no(g, x, y, n, 1); });
        s += lejant(S, px, py + 6, ['1  RV outflow obstruction', '    (infundibular stenosis)', '2  RV hypertrophy', '3  VSD', '4  Overriding aorta']);
      } else if (i === 1) {
        s += fallotKalp(g, 4.5);
        s += akg(g, [[52, 150], [92, 146], [105, 126], [111, 100], [111, 46], [124, 30], [146, 27]], t, 'basic', { n: 5, hiz: 0.2 }) + akg(g, [[150, 150], [118, 144], [111, 110], [111, 46], [124, 30], [146, 27]], t, 'crit', { n: 5, hiz: 0.2 });
        s += akg(g, AKIS.pa, t, 'basic', { n: 2, hiz: 0.2 });
        s += S.t(px, py + 8, 'Right-to-left shunt', { c: 'b k' });
        const bw = pw, by = py + 26;
        s += S.kutu(px, by, bw * 0.55, 24, { dolgu: 'warn-soft', renk: 'warn', r: 6 }) + S.kutu(px + bw * 0.55, by, bw * 0.45, 24, { dolgu: 'basic-soft', renk: 'basic', r: 6, kesik: true });
        s += S.t(px, by + 44, ['Fixed: severity of', 'the obstruction'], { c: 'k', renk: 'warn', lh: 16 }) + S.t(px + bw, by + 44, ['Variable:', 'SVR and PVR'], { a: 'end', c: 'k', renk: 'basic', lh: 16 });
        s += rozet(S, px, by + 106, 'Mixed blood in the aorta', 'accent');
      } else if (i === 2) {
        const n = 4 + 2.4 * (0.5 + 0.5 * Math.sin(t * 2.4));
        s += fallotKalp(g, n);
        s += yol(g, 'M74 124 C78 116 84 114 90 116', { renk: 'warn', w: 3 + n }) + akg(g, AKIS.pa, t, 'basic', { n: 2, hiz: 0.2 });
        const cx = px + 6;
        s += rozet(S, cx, py + 12, 'Sympathetic tone ↑', 'warn') + S.ok([[cx + 60, py + 26], [cx + 60, py + 50]], { renk: 'muted', w: 2 }) + rozet(S, cx, py + 64, 'Infundibular narrowing ↑', 'warn') + S.ok([[cx + 60, py + 78], [cx + 60, py + 102]], { renk: 'muted', w: 2 }) + rozet(S, cx, py + 116, 'Hypercyanotic spell', 'crit');
      } else if (i === 4) {
        s += fallotKalp(g, 4.5) + okg(g, [[30, -4], [30, 18]], 'ok', 4) + akg(g, AKIS.ao, t, 'crit', { n: 3, hiz: 0.2 });
        const gy = py + 48, dd = pw / 3;
        s += gosterge(S, px + dd / 2, gy, 30, 0.72, 'Volume', 'ok', 'preserve') + gosterge(S, px + dd * 1.5, gy, 30, 0.78, 'SVR', 'ok', 'maintain / ↑') + gosterge(S, px + dd * 2.5, gy, 30, 0.2, 'PVR', 'warn', 'Avoid ↑');
        s += lejant(S, px, gy + 74, ['Ketamine i.m./i.v.: SVR maintained', 'No acidosis, no high airway pressure', 'No histamine-releasing relaxant']);
      } else {
        const u = (t % 9) / 9, n = 6.2 - 3 * Math.min(1, u * 1.6);
        s += fallotKalp(g, n, { aoRenk: u < 0.4 ? 'basic-soft' : 'accent-soft' });
        s += okg(g, [[66, 152], [92, 146], [104, 128]], 'basic', 7 - 4 * Math.min(1, u * 1.6)) + akg(g, AKIS.pa, t, 'basic', { n: Math.round(2 + u * 5), hiz: 0.25 });
        s += rz(g, 30, -4, '1', { w: 22, dolgu: 'ok', renk: 'ok', yazi: 'paper' }) + rz(g, 160, 16, '2', { w: 22, dolgu: 'ok', renk: 'ok', yazi: 'paper' }) + rz(g, 62, 120, '3', { w: 22, dolgu: 'warn', renk: 'warn', yazi: 'paper' });
        s += rozet(S, px, py + 12, '1  I.v. fluid → volume', 'ok') + rozet(S, px, py + 46, '2  Phenylephrine 5 mcg/kg', 'ok') + S.t(px + 26, py + 76, 'SVR ↑ → shunt ↓', { c: 'k' }) + rozet(S, px, py + 104, '3  β-blocker (propranolol)', 'warn') + S.t(px + 26, py + 134, 'infundibular spasm ↓', { c: 'k' });
      }
      return s;
    }
  });

  /* ================= 12. triküspit atrezisi ve Fontan ================= */
  VIZ.kl03g_fontan = (el) => SEKIL.adim(el, {
    vb: [640, 330], vbDar: [380, 600], hareket: true, oto: false,
    adimlar: [
      { ad: 'Birth', metin: 'Blood can leave the right atrium only through a PFO or ASD; a PDA or VSD is needed to reach the lungs. Cyanosis is evident at birth and its severity depends on pulmonary flow; early survival depends on a PGE₁ infusion (PDA open) and, if necessary, balloon atrial septostomy. [[K7 s. 788]]' },
      { ad: 'Modified BTT shunt', metin: 'In severe cyanosis a modified BTT shunt is needed early. [[K7 s. 788]]' },
      { ad: 'Bidirectional Glenn', metin: 'The superior vena cava is connected to the main pulmonary artery; in some centres it is done before or instead of the Fontan. [[K7 s. 788]]' },
      { ad: 'Modified Fontan', metin: 'Venous return is directed to the pulmonary circulation; systemic venous blood flows through the lungs to the left atrium without the help of the right ventricle. Success depends on a high systemic venous pressure, a low PVR and a low left atrial pressure; in a failed Fontan, heart transplantation may be needed. [[K7 s. 788]]' }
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
        const R = [[['PGE₁: PDA open', 'accent'], ['± balloon atrial septostomy', 'accent']], [['Graft: subclavian → PA', 'ok']], [['SVC directly to PA', 'ok']]][i];
        s += S.t(px, py + 8, 'Source of pulmonary flow', { c: 'k m' });
        s += S.t(px, py + 32, ['PDA', 'BTT graft', 'SVC (Glenn)'][i], { c: 'b', renk: 'accent' });
        R.forEach(([m, c], j) => { s += rozet(S, px, py + 66 + j * 34, m, c); });
        return s;
      }
      // basınç merdiveni
      s += S.t(px, py + 8, 'Passive flow: pressure difference', { c: 'b k' });
      const by = py + 196, bw = 46, gap = (pw - 3 * bw) / 2, H = [150, 104, 40], ad = [['Systemic', 'veins'], ['Pulmonary', 'artery'], ['Left', 'atrium']], c = ['ok', 'basic', 'crit'];
      H.forEach((h, j) => { const x = px + j * (bw + gap); s += S.kutu(x, by - h, bw, h, { dolgu: c[j] + '-soft', renk: c[j], r: 4 }) + S.t(x + bw / 2, by + 18, ad[j], { a: 'middle', c: 'k', lh: 15 }); });
      s += S.ok([[px + bw / 2, by - 150 - 8], [px + bw + gap + bw / 2, by - 104 - 8], [px + 2 * (bw + gap) + bw / 2, by - 40 - 8]], { renk: 'accent', w: 2.5 });
      s += S.t(px + bw / 2, by - 166, 'high', { a: 'middle', c: 'k b', renk: 'ok' }) + S.t(px + 2 * (bw + gap) + bw / 2, by - 56 - 8, 'low', { a: 'middle', c: 'k b', renk: 'crit' });
      s += S.t(px + 1.5 * bw + 1.5 * gap + 6, by - 110, 'PVR low', { a: 'middle', c: 'k b', renk: 'basic' });
      return s;
    }
  });

  /* ================= 13. TGA, onarımlar, trunkus ================= */
  VIZ.kl03g_tga = (el) => SEKIL.sahne(el, {
    vb: [640, 330], vbDar: [380, 580], hareket: true, sure: 12,
    secenek: { id: 'k', ad: 'Circulation or repair', liste: [{ d: 't', ad: 'TGA (unrepaired)' }, { d: 'a', ad: 'Arterial switch' }, { d: 's', ad: 'Senning' }, { d: 'r', ad: 'Rastelli' }, { d: 'x', ad: 'Truncus' }] },
    param: [{ id: 'v', ad: 'VSD present (0 absent, 1 present)', min: 0, max: 1, adim: 1, deger: 0 }],
    ciz: (S, t, p) => {
      const { g, px, py, pw } = Z(S), k = p.k;
      let s = '', not = [];
      if (k === 't') {
        s += kalp(g, { swap: true, renk: { Ao: 'basic-soft', PA: 'crit-soft' } });
        s += akg(g, AKIS.ven, t, 'basic', { n: 6, hiz: 0.12 }) + akg(g, AKIS.art, t, 'crit', { n: 6, hiz: 0.12 });
        s += PDA(g, { renk: 'accent-soft', cizgi: 'accent' }) + okg(g, [[108, 68], [91, 68]], 'accent', 2.5, { cift: true }) + ASD(g, 1) + okg(g, [[114, 95], [86, 95]], 'accent', 2.5, { cift: true });
        if (p.v >= 1) s += VSD(g, 1, 9) + okg(g, [[118, 142], [82, 142]], 'accent', 2.5, { cift: true });
        not = ['Body → RA → RV → aorta', 'Lungs → LA → LV → PA', 'Mixing: foramen ovale, PDA' + (p.v >= 1 ? ', VSD' : '')];
      } else if (k === 'a') {
        s += kalp(g, {});
        s += yol(g, 'M80 92 L96 92 M103 92 L119 92', { renk: 'warn', w: 2.5, kesik: true });
        s += g.S.daire(...g.P(104, 106), 4 * g.sc, { dolgu: 'ok', renk: 'ok' }) + g.S.daire(...g.P(118, 106), 4 * g.sc, { dolgu: 'ok', renk: 'ok' });
        if (p.v >= 1) s += g.S.cizgi(LP(g, [[100.5, 130], [100.5, 154]]), { renk: 'ok', w: 5 * g.sc });
        s += akg(g, AKIS.ven, t, 'basic', { n: 6, hiz: 0.12 }) + akg(g, AKIS.art, t, 'crit', { n: 6, hiz: 0.12 });
        not = ['1  Great arteries divided and switched', '2  Coronaries to the old PA root (green)', '3  VSD closed if present'];
      } else if (k === 's') {
        s += kalp(g, { swap: true, renk: { Ao: 'crit-soft', PA: 'basic-soft' } }) + ASD(g, 1);
        s += yol(g, 'M30 76 C60 70 92 110 130 104 C150 100 168 92 180 96', { renk: 'ok', w: 4 });
        s += akg(g, [[216, 91], [150, 90], [100, 95], [60, 104], [52, 140], [78, 156], [88, 120], [88, 52], [76, 40]], t, 'crit', { n: 6, hiz: 0.12 }) + akg(g, [[30, 20], [30, 80], [80, 112], [130, 112], [148, 140], [120, 152], [111, 118], [111, 46], [124, 30]], t, 'basic', { n: 6, hiz: 0.12 });
        not = ['Baffle (green): pulmonary venous blood', 'Through the ASD to the RV → aorta', 'RV remains the systemic ventricle'];
      } else if (k === 'r') {
        s += kalp(g, { swap: true, renk: { Ao: 'crit-soft', PA: 'basic-soft' } });
        s += darTup(g, [111, 110], [0, 1], 13, 4.5) + yol(g, 'M104 92 L118 106 M118 92 L104 106', { renk: 'ink', w: 3 });
        s += yol(g, 'M100 132 C96 120 92 116 88 112', { renk: 'ok', w: 5 * g.sc });
        s += tup(g, [[62, 126], [56, 80], [70, 60], [104, 56]], 'ok', 8);
        s += akg(g, [[150, 150], [100, 136], [88, 112], [88, 52]], t, 'crit', { n: 4, hiz: 0.2 }) + akg(g, [[50, 160], [62, 126], [56, 80], [70, 60], [104, 56]], t, 'basic', { n: 4, hiz: 0.2 });
        not = ['1  VSD patch: LV → aorta', '2  Proximal PA ligated (✕)', '3  RV → PA valved conduit'];
      } else {
        s += kalp(g, { yok: ['Ao', 'PA'] }) + VSD(g, 1, 10);
        s += tup(g, [[100, 140], [100, 60]], 'accent-soft', 17) + tup(g, [[100, 64], [126, 30], [148, 27], [164, 36], [172, 56]], 'accent-soft', 13) + tup(g, [[100, 74], [76, 52], [52, 50]], 'accent-soft', 11);
        s += tx(g, 112, 86, 'Truncus', { c: 'k b' });
        s += akg(g, [[60, 160], [100, 140], [100, 64], [126, 30], [148, 27]], t, 'basic', { n: 3, hiz: 0.2 }) + akg(g, [[150, 150], [100, 140], [100, 74], [76, 52], [52, 50]], t, 'crit', { n: 3, hiz: 0.2 });
        // PVR – zaman iç grafiği
        const gx = px + 10, gy = py + 10, gw = pw - 20, gh = S.dar ? 110 : 120;
        s += S.cizgi([[gx, gy], [gx, gy + gh], [gx + gw, gy + gh]], { renk: 'muted', w: 1.4 }) + S.t(gx + 6, gy + 12, 'PVR', { c: 'k b' }) + S.t(gx + gw, gy + gh + 16, 'time →', { a: 'end', c: 'k m' });
        const yy = (v) => gy + gh - v * gh;
        const egri = []; for (let u = 0; u <= 1.001; u += 0.05) egri.push([gx + u * gw, yy(u < 0.25 ? 0.85 - u * 2.6 : u < 0.5 ? 0.2 : 0.2 + (u - 0.5) * 1.4)]);
        s += S.cizgi(egri, { renk: 'basic', w: 3 });
        s += S.t(gx + 4, gy + gh + 16, 'birth', { c: 'k' });
        s += rozet(S, px, gy + gh + 44, 'PVR ↓ → Qp ↑ → heart failure', 'warn');
        s += rozet(S, px, gy + gh + 78, 'Untreated: PVR ↑, cyanosis', 'crit');
        s += S.t(px, gy + gh + 114, ['Repair: VSD patch, PA separated,', 'RV → PA conduit (Rastelli)'], { c: 'k m', lh: 17 });
        return s;
      }
      const lg = [['basic', 'Unoxygenated'], ['crit', 'Oxygenated'], ['accent', 'Mixed']];
      lg.forEach(([c, m], j) => { const x = px + (S.dar ? j * 116 : 0), y = py + (S.dar ? 0 : j * 22); s += S.daire(x + 6, y, 6, { dolgu: c, renk: c }) + S.t(x + 18, y + 5, m, { c: 'k' }); });
      s += lejant(S, px, py + (S.dar ? 34 : 84), not);
      return s;
    },
    metin: (p) => ({
      t: 'The aorta arises from the right ventricle and the pulmonary artery from the left ventricle; survival depends on mixing across the foramen ovale and PDA. A VSD increases mixing and reduces hypoxaemia; PGE₁ is generally needed. [[K7 s. 789]]',
      a: 'The aorta is reconnected to the left ventricle and the pulmonary artery to the right ventricle; the coronary arteries are reimplanted into the former pulmonary artery root; a VSD, if present, is closed. [[K7 s. 789]]',
      s: 'If an arterial switch is not possible, a baffle is made from atrial wall tissue; pulmonary venous blood passes through the ASD to the right ventricle and is ejected into the systemic circulation. [[K7 s. 789]]',
      r: 'TGA with VSD and pulmonary stenosis mimics Fallot, but the obstruction is in the left ventricle; the VSD is patched, left ventricular outflow is directed to the aorta, the proximal PA is ligated and the right ventricle is connected to the PA with a valved conduit. [[K7 s. 789]]',
      x: 'A single trunk over the VSD; both ventricles eject into it. As PVR falls after birth, pulmonary flow greatly increases and heart failure occurs; if untreated, PVR rises and cyanosis and Eisenmenger physiology develop. [[K7 s. 789]]'
    }[p.k])
  });

  /* ================= 14. HLHS ================= */
  VIZ.kl03g_hlhs = (el) => SEKIL.sahne(el, {
    vb: [640, 330], vbDar: [380, 520], hareket: true, sure: 10,
    secenek: { id: 'k', ad: 'Approach', liste: [{ d: 'd', ad: 'Native anatomy' }, { d: 'n', ad: 'Norwood' }, { d: 'h', ad: 'Hybrid' }] },
    ciz: (S, t, p) => {
      const { g, px, py, pw } = Z(S), k = p.k, ng = k === 'n';
      let s = kalp(g, { kucukLV: true, kisa: true, yok: ng ? ['Ao', 'PA'] : [], aoW: 6, paW: 15, renk: { LA: 'crit-soft', PA: 'accent-soft' }, pos: { LV: [128, 172], RV: [56, 156] } });
      if (!ng) s += darTup(g, [111, 112], [0, 1], 6, 3);
      let not = [];
      if (k === 'd') {
        s += PDA(g, { renk: 'accent-soft', cizgi: 'accent' }) + okg(g, [[91, 68], [108, 68]], 'accent', 2.5);
        s += akg(g, [[60, 160], [86, 150], [88, 120], [88, 68], [111, 68], [111, 46], [124, 30], [146, 27], [162, 36]], t, 'accent', { n: 6, hiz: 0.15 });
        not = ['LV hypoplastic, aortic valve atretic', 'Aortic flow (almost) entirely through the PDA', 'RV pumps blood through both circulations'];
      } else if (k === 'n') {
        s += tup(g, V.PAs, 'basic-soft', 10) + tup(g, [[90, 126], [90, 52], [104, 34], [126, 27], [148, 27], [164, 36], [172, 56]], 'accent-soft', 17, { cizgi: 'ok' });
        s += BTT(g) + tup(g, [[62, 6], [58, 36], [52, 38]], 'basic-soft', 9);
        s += akg(g, [[60, 160], [86, 150], [90, 120], [90, 52], [104, 34], [126, 27], [148, 27], [164, 36]], t, 'accent', { n: 6, hiz: 0.15 }) + akg(g, [[124, 31], [122, 6], [90, 0], [62, 6], [58, 36]], t, 'accent', { n: 3, hiz: 0.3 });
        not = ['Main PA + hypoplastic aorta = new aorta', 'RV becomes the systemic pump', 'BTT shunt provides pulmonary flow'];
      } else {
        s += PDA(g, { renk: 'ok-soft', cizgi: 'ok' });
        for (let j = 0; j < 4; j++) s += S.cizgi(LP(g, [[92 + j * 5, 63], [97 + j * 5, 73]]), { renk: 'ok', w: 1.6 });
        s += okg(g, [[91, 68], [108, 68]], 'accent', 2.5);
        s += ellg(g, 66, 39, 3, 9, { dolgu: 'warn', renk: 'warn' }) + ellg(g, 98, 56, 3, 8, { dolgu: 'warn', renk: 'warn' });
        s += akg(g, [[60, 160], [86, 150], [88, 120], [88, 68], [111, 68], [111, 46], [124, 30], [146, 27], [162, 36]], t, 'accent', { n: 6, hiz: 0.15 });
        not = ['Bands on the PA branches (yellow): flow ↓', 'Stent in the PDA (green mesh)', 'Systemic flow through the stented PDA'];
      }
      const kaynak = { d: 'PDA', n: 'new aorta', h: 'stented PDA' }[k];
      s += S.t(px, py + 8, 'Flow to the aorta', { c: 'k m' }) + rozet(S, px, py + 34, kaynak, 'accent');
      s += lejant(S, px, py + 76, not);
      return s;
    },
    metin: (p) => ({
      d: 'Aortic valve atresia and marked left ventricular hypoplasia; the right ventricle ejects normally into the pulmonary artery, and all or nearly all of the flow into the aorta comes through the PDA. [[K7 s. 790]]',
      n: 'A new aorta is made from the hypoplastic aorta and the main pulmonary artery, pulmonary flow is provided by a BTT shunt, and the right ventricle becomes the systemic pump. [[K7 s. 790]]',
      h: 'Bands are placed on the pulmonary arteries to reduce pulmonary flow, and a stent is placed in the PDA to provide systemic flow. [[K7 s. 790]]'
    }[p.k])
  });

  /* ================= 15. Klinik resimler (SEKIL.cizim) ================= */
  VIZ.kl03g_vsd_res = (el) => SEKIL.cizim(el, {
    baslik: 'VSD sites seen from the right ventricle',
    giris: 'Locate the four VSD sites on the interventricular septal surface using anatomical landmarks. [[K7 s. 785]]',
    gorunumler: [{ ad: 'Cross-section of the right ventricle', resim: '../img/klinik/03g-vsd-sag-ventrikul.webp', en: 1024, boy: 765,
      noktalar: [
        { x: 485, y: 320, ad: 'Membranous (infracristal) region', metin: 'The commonest VSD type; it lies posteriorly, in front of the septal leaflet of the tricuspid valve. [[K7 s. 785]]' },
        { x: 625, y: 225, ad: 'Supracristal (subpulmonary) region', metin: 'It lies below the pulmonary valve; aortic regurgitation often accompanies it because of prolapse of the right coronary cusp. [[K7 s. 785]]' },
        { x: 435, y: 395, ad: 'Inlet region', metin: 'It lies beneath the tricuspid and mitral valves; in development it is similar to AV septal defects. [[K7 s. 785]]' },
        { x: 595, y: 415, ad: 'Muscular mid/apical septum', metin: 'It is the second most common; it may be single or multiple, and small ones may close in childhood. [[K7 s. 785]]' },
        { x: 515, y: 235, ad: 'Crista supraventricularis', metin: 'The names “infracristal” and “supracristal” for defects come from their lying below or above this muscle arch. [[K7 s. 785]]' },
        { x: 680, y: 90, ad: 'Pulmonary valve', metin: 'It forms the upper border of the outflow tract and connects the right ventricle to the pulmonary trunk. [[K7 s. 785]]' },
        { x: 345, y: 320, ad: 'Tricuspid valve', metin: 'Its septal leaflet is the main landmark for locating membranous and inlet defects. [[K7 s. 785]]' }
      ] }]
  });

  VIZ.kl03g_fallot_res = (el) => SEKIL.cizim(el, {
    baslik: 'Four anatomical components of tetralogy of Fallot',
    giris: 'Examine the right ventricular outflow narrowing, hypertrophy, VSD and overriding aorta in section. [[K7 s. 787]]',
    gorunumler: [{ ad: 'Anterior section', resim: '../img/klinik/03g-fallot.webp', en: 1024, boy: 1372,
      noktalar: [
        { x: 578, y: 640, ad: 'Infundibular stenosis', metin: 'The narrowing due to subpulmonic muscle hypertrophy is dynamic and is thought to cause hypercyanotic spells. [[K7 s. 787]]' },
        { x: 598, y: 745, ad: 'Pulmonary valve and outflow tract', metin: 'In at least 20–25% of cases there is also pulmonary valve stenosis or, rarely, supravalvular narrowing. [[K7 s. 787]]' },
        { x: 320, y: 1085, ad: 'Hypertrophic right ventricular wall', metin: 'The right ventricle working against a high outflow resistance becomes markedly hypertrophic. [[K7 s. 787]]' },
        { x: 510, y: 785, ad: 'VSD', metin: 'Deoxygenated blood passes through the large defect in the upper septum and mixes with aortic blood via a right-to-left shunt. [[K7 s. 787]]' },
        { x: 450, y: 560, ad: 'Overriding aorta', metin: 'The wide aorta sits over the defect and receives blood from both the left and right ventricles. [[K7 s. 787]]' },
        { x: 755, y: 935, ad: 'Left ventricle', metin: 'Through the VSD, the left ventricle shares pressure and systemic ejection with the right ventricle. [[K7 s. 787]]' },
        { x: 280, y: 690, ad: 'Right atrium', metin: 'Systemic venous blood passes from the right atrium to the hypertrophic right ventricle. [[K7 s. 787]]' }
      ] }]
  });

  VIZ.kl03g_fontan_res = (el) => SEKIL.cizim(el, {
    baslik: 'Modified extracardiac Fontan connections',
    giris: 'Examine the connection of the systemic veins directly to the pulmonary arteries without ventricular support. [[K7 s. 788]]',
    gorunumler: [{ ad: 'External anterior view', resim: '../img/klinik/03g-fontan.webp', en: 1024, boy: 1372,
      noktalar: [
        { x: 345, y: 415, ad: 'SVC–right PA (Glenn) connection', metin: 'Upper body venous return goes directly to the right pulmonary artery through the bidirectional Glenn anastomosis. [[K7 s. 788]]' },
        { x: 225, y: 720, ad: 'Extracardiac IVC graft', metin: 'Lower body venous return is directed to the pulmonary artery by a tube graft passing outside the right atrium. [[K7 s. 788]]' },
        { x: 715, y: 462, ad: 'Right and left pulmonary arteries', metin: 'Because pulmonary blood flow does not depend on right ventricular pumping, a low PVR and a low left atrial pressure are vital. [[K7 s. 788]]' },
        { x: 720, y: 960, ad: 'Left ventricle', metin: 'The left ventricle, as the single functional ventricle, supports the whole systemic circulation. [[K7 s. 788]]' },
        { x: 535, y: 310, ad: 'Aorta', metin: 'Systemic flow is delivered into the aorta by the single functional ventricle; success depends on a high systemic venous pressure. [[K7 s. 788]]' },
        { x: 805, y: 555, ad: 'Left atrium and pulmonary veins', metin: 'A rise in left atrial pressure immediately reduces the pressure gradient driving passive transpulmonary flow. [[K7 s. 788]]' }
      ] }]
  });
})();
