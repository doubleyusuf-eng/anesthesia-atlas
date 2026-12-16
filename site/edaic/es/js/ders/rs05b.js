/* Resüsitasyon 05b — şekiller. Yerleşim: S.dar = dar ekran. Kaynak: K8 C2 s. 1164–1174. */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const v = (n) => `var(--rs05b-${n})`;
  const T = { ink: 'var(--ink)', muted: 'var(--muted)', line: 'var(--line)', paper: 'var(--paper)', accent: 'var(--accent)', ok: 'var(--ok)', warn: 'var(--warn)', crit: 'var(--crit)', oks: 'var(--ok-soft)', crits: 'var(--crit-soft)', warns: 'var(--warn-soft)', basic: 'var(--c-basic)' };
  const n1 = (x) => Math.round(x * 10) / 10;
  const P = (d, f, s, w, x) => `<path d="${d}" style="fill:${f || 'none'};stroke:${s || 'none'};stroke-width:${w || 0};stroke-linejoin:round;stroke-linecap:round;${x || ''}"/>`;
  const E = (x, y, rx, ry, f, s, w, x2) => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(Math.max(0, rx))}" ry="${n1(Math.max(0, ry))}" style="fill:${f || 'none'};stroke:${s || 'none'};stroke-width:${w || 0};${x2 || ''}"/>`;
  const R = (x, y, w, h, r, f, s, k, x2) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(Math.max(0, w))}" height="${n1(Math.max(0, h))}" rx="${r}" style="fill:${f || 'none'};stroke:${s || 'none'};stroke-width:${k || 0};${x2 || ''}"/>`;
  const G = (x, y, k, ic, ek) => `<g transform="translate(${n1(x)} ${n1(y)}) scale(${k})"${ek ? ' ' + ek : ''}>${ic}</g>`;
  const L = (pts) => 'M' + pts.map((p) => n1(p[0]) + ' ' + n1(p[1])).join('L');
  const lerp = (a, b, u) => a + (b - a) * u;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const vir = (x, b = 1) => (+x).toFixed(b).replace(/\.0$/, '').replace('.', ',');
  /* kapalı yumuşak eğri (Catmull–Rom) */
  const kapali = (p) => { const n = p.length; let d = `M${n1(p[0][0])} ${n1(p[0][1])}`; for (let i = 0; i < n; i++) { const a = p[(i + n - 1) % n], b = p[i], c = p[(i + 1) % n], e = p[(i + 2) % n]; d += `C${n1(b[0] + (c[0] - a[0]) / 6)} ${n1(b[1] + (c[1] - a[1]) / 6)} ${n1(c[0] - (e[0] - b[0]) / 6)} ${n1(c[1] - (e[1] - b[1]) / 6)} ${n1(c[0])} ${n1(c[1])}`; } return d + 'Z'; };
  const yay = (cx, cy, r, a0, a1) => { const p = (a) => [n1(cx + r * Math.sin(a)), n1(cy - r * Math.cos(a))]; const a = p(a0), b = p(a1); return `M${a[0]} ${a[1]}A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${b[0]} ${b[1]}`; };
  const dilim = (cx, cy, r, u) => (u <= 0 ? '' : u >= 1 ? E(cx, cy, r, r, T.accent, '', 0, 'opacity:.35') : P(yay(cx, cy, r, 0, u * 2 * Math.PI) + `L${cx} ${cy}Z`, T.accent, '', 0, 'opacity:.35'));

  /* ---- ortak çizimler ---- */
  const tepe = (t, c, w, a) => a * Math.exp(-((t - c) * (t - c)) / (2 * w * w));
  /* EKG: olaylar {k:'P'|'Q'|'G', t}; Q dar, G geniş QRS */
  const ekg = (t, ol, zemin) => {
    let y = zemin ? zemin(t) : 0;
    for (const e of ol) {
      const d = t - e.t; if (d < -0.15 || d > 0.6) continue;
      if (e.k === 'P') y += tepe(d, 0.045, 0.022, 0.17);
      else if (e.k === 'Q') y += tepe(d, 0.01, 0.007, -0.1) + tepe(d, 0.035, 0.012, 1) + tepe(d, 0.062, 0.01, -0.24) + (e.T === 0 ? 0 : tepe(d, 0.25, 0.04, e.T || 0.25));
      else y += tepe(d, 0.06, 0.034, 0.92) + tepe(d, 0.15, 0.036, -0.5) + (e.T === 0 ? 0 : tepe(d, 0.33, 0.055, -0.28));
    }
    return y;
  };
  const serit = (S, x, y, w, h, sure, t, ol, zemin) => {
    const g = (w * 0.2) / sure, b = y + h * 0.68, a = h * 0.5; let d = '';
    for (let i = 0; i * g <= w + 0.1; i++) d += `M${n1(x + i * g)} ${y}v${h}`;
    for (let j = 0; j * g <= h; j++) d += `M${x} ${n1(y + j * g)}h${w}`;
    const pts = []; for (let k = 0; k <= sure * 100; k++) { const tt = k / 100; pts.push([x + (tt / sure) * w, b - ekg(tt, ol, zemin) * a]); }
    const kes = clamp(Math.round(t * 100), 1, pts.length - 1), u = pts[kes];
    return R(x, y, w, h, 6, v('kagit'), v('izgara'), 1.2) + P(d, '', v('izgara'), 0.6)
      + P(L(pts.slice(kes)), '', v('murekkep'), 1.4, 'opacity:.22') + P(L(pts.slice(0, kes + 1)), '', v('murekkep'), 2)
      + (kes < pts.length - 1 ? E(u[0], u[1], 4, 4, v('kirmizi')) : '');
  };
  const olcek = (S, x, y, w, sure) => { const g = (w * 0.2) / sure; return P(`M${n1(x)} ${y - 4}v8M${n1(x)} ${y}h${n1(g)}M${n1(x + g)} ${y - 4}v8`, '', T.ink, 1.8) + S.t(x + g + 7, y + 5, '0,20 s', { c: 'k' }); };

  /* ön yüz kalp kesiti, yerel kutu 260 × 285 */
  const DUG = { sa: [74, 106], av: [112, 153], his: [128, 170] };
  const YOL = { atr: [[74, 106], [94, 116], [106, 134], [112, 153]], his: [[112, 153], [122, 160], [130, 173]], sag: [[130, 173], [146, 200], [168, 242], [140, 243], [102, 228], [68, 205], [54, 188]], sol: [[130, 173], [152, 205], [182, 247], [202, 236], [218, 205], [221, 172]] };
  const kalp = (o = {}) => {
    let s = P('M60 30V100H86V30Z', v('ven'), v('ven2'), 1.5) + P('M62 250 V196 H82 V250', v('ven'), v('ven2'), 1.5)
      + P('M126 112C122 74 126 50 148 40C172 30 196 42 200 66L199 84L180 84C180 66 170 60 160 62C150 64 148 82 150 112Z', v('arter'), v('arter2'), 1.5)
      + P('M139 42L137 18H148L149 38M158 37L159 14H170L169 38M180 43L184 20H194L190 50', v('arter'), v('arter2'), 1.5)
      + P('M104 112C102 90 104 78 116 70C132 60 150 66 172 60L176 76C158 80 140 80 132 88C126 94 126 102 126 112Z', v('ven'), v('ven2'), 1.5)
      + P('M200 96L238 88M204 116L242 114', '', v('arter2'), 13) + P('M200 96L238 88M204 116L242 114', '', v('arter'), 10)
      + P('M60 92C30 106 20 148 32 180C42 210 80 238 130 256C160 266 186 272 202 264C230 242 246 192 237 150C234 118 224 98 204 88C180 76 152 84 132 92C110 82 84 80 60 92Z', v('kas'), v('kas2'), 2)
      + P('M62 102C40 114 35 142 46 162C62 168 88 163 104 151C111 134 111 112 104 102C90 94 74 95 62 102Z', v('sagk'), v('kas2'), 1.3)
      + P('M150 102C143 114 145 132 153 143C176 150 202 147 216 135C220 118 208 102 194 98C178 94 160 96 150 102Z', v('solk'), v('kas2'), 1.3)
      + P('M50 175C72 173 96 167 112 161C124 184 142 214 161 243C130 240 88 226 64 204C54 194 49 184 50 175Z', v('sagk'), v('kas2'), 1.3)
      + P('M146 159C166 161 192 157 210 149C218 176 212 214 194 240C176 222 156 190 146 159Z', v('solk'), v('kas2'), 1.3)
      + P('M48 167Q66 178 76 184M109 156Q98 172 88 181M150 150Q164 164 172 176M214 142Q202 160 188 174', '', v('beyaz'), 3) + P('M76 184L92 214M88 181L110 224M172 176L186 214M188 174L198 208', '', v('beyaz'), 0.9);
    [YOL.atr, YOL.his, YOL.sag, YOL.sol].forEach((y) => { s += P(L(y), '', v('ileti2'), 5) + P(L(y), '', v('ileti'), 3); });
    s += E(...DUG.sa, 8, 6, v('ileti'), v('ileti2'), 1.6) + E(...DUG.av, 7, 6, o.avKapali ? T.crit : o.avIlac ? T.warn : v('ileti'), v('ileti2'), 1.6);
    return s;
  };
  const uyari = (S, yol, u) => { const p = S.boyunca(yol, u); return E(p[0], p[1], 10, 10, T.accent, '', 0, 'opacity:.3') + E(p[0], p[1], 5.5, 5.5, T.accent, v('beyaz'), 1.5); };
  const engel = (x, y) => G(x, y, 1, P('M-13 8L13 -8', '', v('beyaz'), 8) + P('M-13 8L13 -8', '', T.crit, 5));

  /* kadran: süre dilimi + işaretler */
  const saat = (S, cx, cy, r, dk, max, isr, yazi) => {
    let s = E(cx, cy + 2, r + 7, r + 7, v('metal2')) + E(cx, cy, r + 6, r + 6, v('metal'), v('metal2'), 1.5) + E(cx, cy, r, r, T.paper, T.line, 1) + R(cx - 6, cy - r - 17, 12, 11, 3, v('metal'), v('metal2'), 1.2);
    s += dilim(cx, cy, r, dk / max);
    for (let i = 0; i < 12; i++) { const a = (i / 12) * 2 * Math.PI; s += P(`M${n1(cx + (r - 2) * Math.sin(a))} ${n1(cy - (r - 2) * Math.cos(a))}L${n1(cx + (r - 6) * Math.sin(a))} ${n1(cy - (r - 6) * Math.cos(a))}`, '', T.muted, 1); }
    (isr || []).forEach((m) => { const a = (m / max) * 2 * Math.PI; s += P(`M${n1(cx + r * Math.sin(a))} ${n1(cy - r * Math.cos(a))}L${n1(cx + (r - 9) * Math.sin(a))} ${n1(cy - (r - 9) * Math.cos(a))}`, '', dk >= m ? T.crit : T.ink, 3) + S.t(cx + (r - 20) * Math.sin(a), cy - (r - 20) * Math.cos(a) + 5, m, { a: 'middle', c: 'b k' }); });
    const a = (dk / max) * 2 * Math.PI;
    s += P(`M${cx} ${cy}L${n1(cx + (r - 14) * Math.sin(a))} ${n1(cy - (r - 14) * Math.cos(a))}`, '', T.accent, 3.5) + E(cx, cy, 4.5, 4.5, T.ink);
    return s + (yazi ? S.t(cx, cy + r + 25, yazi, { a: 'middle', c: 'b k' }) : '');
  };
  const siringa = (u, sivi) => R(0, -13, 96, 26, 4, v('beyaz'), v('metal2'), 1.6) + R(lerp(90, 8, u), -11, 94 - lerp(90, 8, u), 22, 2, sivi)
    + P('M96 -7H104V-3H114V3H104V7H96Z', v('metal'), v('metal2'), 1.2) + R(lerp(86, 4, u), -11, 6, 22, 2, v('murekkep')) + R(lerp(86, 4, u) - 70, -3, 70, 6, 1, v('metal'), v('metal2'), 1) + R(lerp(86, 4, u) - 74, -13, 6, 26, 2, v('metal'), v('metal2'), 1) + R(-5, -20, 6, 40, 2, v('metal'), v('metal2'), 1) + P('M20 -13v6M34 -13v9M48 -13v6M62 -13v9M76 -13v6', '', v('metal2'), 1.2);
  const karar = (S, x, y, w, h, yazi, on) => P(`M${x} ${y - h}L${x + w} ${y}L${x} ${y + h}L${x - w} ${y}Z`, on ? 'var(--accent-soft)' : T.paper, on ? T.accent : T.line, 2) + `<g style="opacity:${on ? 1 : 0.6}">${S.t(x, y + 5, yazi, { a: 'middle', c: 'b k' })}</g>`;
  const yol = (S, pts, on) => S.ok(pts, on ? { renk: 'accent', w: 3.5 } : { renk: 'muted', w: 1.5, soluk: true });

  /* beyin, yan görünüş (alın solda), yerel 200 × 165 */
  const beyin = (renk) => P('M112 108C116 126 116 142 112 162H132C132 144 138 130 144 112Z', renk || v('beyin'), v('beyin2'), 1.8)
    + E(158, 124, 30, 19, renk || v('beyin'), v('beyin2'), 1.8) + P('M132 118Q158 106 184 118M130 125Q158 115 187 125M133 132Q158 124 184 132', '', v('beyin2'), 1.1)
    + P('M20 92C6 70 20 36 54 21C90 3 142 7 168 33C190 54 197 84 184 104C172 116 156 112 144 111C130 116 118 114 106 118C92 131 64 132 50 119C42 112 36 110 34 102C28 102 23 98 20 92Z', renk || v('beyin'), v('beyin2'), 2.2)
    + P('M34 102C52 98 74 92 92 84C108 78 120 74 132 72', '', v('beyin2'), 2.4) + P('M106 8C98 26 110 40 100 54C96 62 98 70 94 80M124 8C116 26 128 40 118 54C114 62 116 68 112 74M86 14C80 28 88 42 78 56C74 64 78 72 70 88', '', v('beyin2'), 1.5)
    + P('M24 66C38 58 50 60 74 50M34 44C48 40 60 44 80 34M26 84C40 76 54 80 70 70M54 24C62 30 74 28 84 22M146 16C138 30 150 44 140 56C150 64 166 58 174 70M164 34C160 46 172 52 182 56M128 92C146 84 158 92 184 86M58 110C76 108 96 102 124 96M120 58C134 62 138 76 152 78', '', v('beyin2'), 1.3);
  /* beyin enine kesiti (görüntü) */
  const kesit = (cx, cy, r, tur) => {
    const sag = (k) => P(`M${cx + k * 3} ${cy - r * 0.34}C${cx + k * r * 0.24} ${cy - r * 0.42} ${cx + k * r * 0.26} ${cy - r * 0.16} ${cx + k * r * 0.1} ${cy}C${cx + k * r * 0.2} ${cy + r * 0.1} ${cx + k * r * 0.34} ${cy + r * 0.3} ${cx + k * r * 0.26} ${cy + r * 0.38}C${cx + k * r * 0.12} ${cy + r * 0.3} ${cx + k * 3} ${cy + r * 0.1} ${cx + k * 3} ${cy - r * 0.34}Z`, v('kara'));
    let s = E(cx, cy, r * 0.9, r * 1.08, v('kara'), v('parlak'), r * 0.1) + E(cx, cy, r * 0.8, r * 0.98, v('doku'));
    let d = ''; for (let i = 0; i < 22; i++) { const a = (i / 22) * 2 * Math.PI + 0.14, b = a + 0.12; d += `M${n1(cx + r * 0.8 * Math.sin(a))} ${n1(cy - r * 0.98 * Math.cos(a))}Q${n1(cx + r * 0.7 * Math.sin(b))} ${n1(cy - r * 0.86 * Math.cos(b))} ${n1(cx + r * 0.6 * Math.sin(a))} ${n1(cy - r * 0.74 * Math.cos(a))}`; }
    s += P(d, '', v('kara'), Math.max(0.8, r * 0.028)) + P(`M${cx} ${n1(cy - r)}V${n1(cy - r * 0.4)}M${cx} ${n1(cy + r * 0.45)}V${n1(cy + r)}`, '', v('parlak'), 1.2) + sag(1) + sag(-1);
    if (tur === 'kan') s += P(kapali([ [cx + r * 0.3, cy - r * 0.26], [cx + r * 0.56, cy - r * 0.22], [cx + r * 0.62, cy + r * 0.06], [cx + r * 0.46, cy + r * 0.26], [cx + r * 0.28, cy + r * 0.08]]), v('beyaz'), v('parlak'), 1);
    if (tur === 'dif') for (let i = 0; i < 12; i++) { const a = (i / 12) * 2 * Math.PI + 0.25; s += E(cx + r * 0.68 * Math.sin(a), cy - r * 0.84 * Math.cos(a), r * 0.12, r * 0.07, v('beyaz'), '', 0, 'opacity:.9'); }
    return s;
  };

  /* ---------- 1) nalokson ---------- */
  const opioid = (x, y, k = 1) => G(x, y, k, E(0, 0, 11, 7.5, T.crit, v('beyaz'), 1.4) + E(-3.5, -2, 3, 1.7, v('beyaz'), '', 0, 'opacity:.55'));
  const nalok = (x, y, k = 1) => G(x, y, k, P('M-11 -7H11L0 10Z', T.ok, v('beyaz'), 1.4) + P('M-5 -3.5H4', '', v('beyaz'), 1.6, 'opacity:.6'));
  VIZ.rs05b_nalokson = (el) => SEKIL.sahne(el, {
    baslik: 'Recuperación de la respiración al desplazar la naloxona al opioide en el receptor µ', vb: [640, 350], vbDar: [380, 522], hareket: true, sure: 6,
    secenek: { id: 'd', ad: 'Dosis de naloxona', liste: [{ d: 'yok', ad: 'Sin naloxona' }, { d: 'az', ad: '0,04–0,4 mg' }, { d: 'cok', ad: '2 mg' }] },
    ciz: (S, t, p) => {
      const W = S.dar ? 372 : 350, zy = S.dar ? 150 : 205, nal = { yok: [], az: [1, 3, 4], cok: [0, 1, 2, 3, 4, 5] }[p.d];
      let s = '';
      const ara = 9.6; // zar: çift sıra fosfolipit
      for (let x = 6; x < W; x += ara) { const s1 = 1.6 * Math.sin(x * 0.5 + t * 2); s += P(`M${n1(x - 2)} ${zy}q${n1(s1)} 10 0 19M${n1(x + 2)} ${zy}q${n1(-s1)} 10 0 19M${n1(x - 2)} ${zy + 46}q${n1(s1)} -11 0 -21M${n1(x + 2)} ${zy + 46}q${n1(-s1)} -11 0 -21`, '', v('zar2'), 1.1) + E(x, zy - 2, 4.4, 4.4, v('zar'), v('zar2'), 0.9) + E(x, zy + 48, 4.4, 4.4, v('zar'), v('zar2'), 0.9); }
      const rx = (i) => 34 + i * ((W - 60) / 5.2);
      for (let i = 0; i < 6; i++) {
        const x = rx(i);
        s += G(x, zy, 1, P('M-21 -24C-22 -8 -19 4 -19 22C-19 44 -14 58 -8 62C-3 64 3 64 8 62C14 58 19 44 19 22C19 4 22 -8 21 -24C20 -32 13 -32 12 -24C10 -12 6 -7 0 -7C-6 -7 -10 -12 -12 -24C-13 -32 -20 -32 -21 -24Z', v('res'), v('res2'), 1.8) + P('M-11 4C-13 20 -9 38 -10 52M0 2C-2 20 2 38 0 56M11 4C13 20 9 38 10 52', '', v('res2'), 1.5, 'opacity:.6'));
        s += nal.includes(i) ? nalok(x, zy - 20) : opioid(x, zy - 17);
      }
      const serbest = (i, f) => { const a = t * 1.05 + i * 2.1; return f(24 + ((i * 67 + 30) % (W - 50)) + 10 * Math.sin(a), zy - 98 + ((i * 29) % 40) + 7 * Math.cos(a * 1.3), 0.85); };
      for (let i = 0; i < 4; i++) s += serbest(i, opioid);
      const nn = { yok: 0, az: 3, cok: 7 }[p.d]; for (let i = 0; i < nn; i++) s += serbest(i + 5, nalok);
      s += S.t(S.dar ? 8 : 6, zy + 84, 'Receptor µ', { c: 'b k' });
      const ly = S.dar ? 22 : 40; s += opioid(16, ly - 5) + S.t(34, ly, 'Opioide', { c: 'b k' }) + (nn ? nalok(112, ly - 6) + S.t(130, ly, 'Naloxona', { c: 'b k' }) : '');
      /* akciğer + monitör */
      const per = { yok: 0, az: 3, cok: 3 }[p.d], vol = (tt) => (per ? Math.pow((1 - Math.cos((2 * Math.PI * tt) / per)) / 2, 1.4) : 0), u = vol(t);
      const ax = S.dar ? 4 : 390, ay = S.dar ? 258 : 4, ak = S.dar ? 0.88 : 1;
      const kol = per ? v('akc') : v('metal');
      const loblar = P('M84 52C62 38 40 70 30 108C21 138 21 162 29 172C48 161 70 159 87 166C93 140 93 90 84 52Z', kol, v('akc2'), 2) + P('M116 52C138 38 160 70 170 108C179 138 179 162 171 172C154 161 138 159 125 164C131 148 119 138 112 126C109 96 109 70 116 52Z', kol, v('akc2'), 2)
        + P('M32 104C52 112 72 108 90 104M27 144C46 128 66 122 88 106M169 108C152 122 134 130 120 146', '', v('akc2'), 1.4) + P('M97 62C90 76 80 82 62 86M86 78C74 96 62 108 48 120M88 78C84 104 76 124 64 144M103 62C112 78 122 82 140 86M116 80C128 96 138 108 152 124M114 80C120 100 128 118 142 144', '', v('akc2'), 2.2, 'opacity:.6');
      s += G(ax, ay, ak, `<g transform="translate(100 60) scale(${n1(100 + 9 * u) / 100}) translate(-100 -60)">${loblar}</g>` + P('M92 6V48L84 60L92 66L100 56L108 66L116 60L108 48V6Z', v('beyaz'), v('akc2'), 1.8) + P('M93 14h14M93 22h14M93 30h14M93 38h14', '', v('akc2'), 1.5) + P(`M12 190Q56 ${n1(166 + 14 * u)} 100 ${n1(182 + 10 * u)}Q146 ${n1(166 + 14 * u)} 190 190`, '', v('kas2'), 5));
      s += S.t(S.dar ? 92 : 490, S.dar ? 446 : 216, per ? 'Respuesta posible' : 'Sin respiración', { a: 'middle', c: 'b k', renk: per ? 'ok' : 'crit' });
      const mx = S.dar ? 192 : 376, my = S.dar ? 272 : 232, mw = S.dar ? 182 : 250, mh = S.dar ? 156 : 108;
      s += R(mx, my, mw, mh, 10, v('metal'), v('metal2'), 2) + R(mx + 8, my + 8, mw - 16, mh - 16, 5, v('ekran'));
      const iz = (f, y0, a, renk) => { const pts = []; const N = 220; for (let i = 0; i <= N; i++) { const tt = (i / N) * 6; pts.push([mx + 12 + (i / N) * (mw - 24), y0 - a * f(tt)]); } const k = clamp(Math.round((t / 6) * N), 1, N); return P(L(pts.slice(k)), '', renk, 1.2, 'opacity:.3') + P(L(pts.slice(0, k + 1)), '', renk, 2.2); };
      const nab = []; for (let i = 0; i < 8; i++) nab.push(0.3 + i * 0.75);
      const nabiz = (tt) => nab.reduce((q, c) => q + tepe(tt, c, 0.06, 1) + tepe(tt, c + 0.2, 0.07, 0.4), 0);
      const y1 = my + mh * 0.47, y2 = my + mh * 0.86;
      s += iz(nabiz, y1, mh * 0.2, v('iz')) + iz(vol, y2, mh * 0.2, v('iz2')) + `<g class="rs05b-ek">${S.t(mx + 14, my + 22, 'Pulso', { c: 'b k' })}${S.t(mx + 14, y1 + 18, 'Respiración', { c: 'b k' })}</g>`;
      if (p.d === 'cok') s += S.rozet(S.dar ? 284 : 225, S.dar ? 462 : 310, 'Riesgo de abstinencia', { dolgu: 'warn-soft', renk: 'warn', w: 138 });
      if (S.dar) s += S.t(190, 505, p.d === 'yok' ? 'Ocupación esquemática del receptor' : p.d === 'az' ? 'Naloxona en parte de los receptores' : 'Ejemplo esquemático; la respuesta puede variar', { a: 'middle', c: 'k m' });
      return s;
    },
    metin: (p) => ({
      yok: `<b>Hay pulso, no hay respiración.</b> Abra la vía aérea y apoye la ventilación ${K8(1164)}.`,
      az: `<b>Inicio empírico IV/IM: 0,04–0,4 mg.</b> El objetivo es restablecer la respiración y evitar una abstinencia grave. Reevalúe entre dosis; la dosis ideal se desconoce ${K8(1164)}.`,
      cok: `<b>Si la primera respuesta es insuficiente,</b> se repite la dosis o se sube a 2 mg IV/IM. Empezar con una dosis baja busca evitar la abstinencia ${K8(1164)}.`
    }[p.d])
  });

  /* ---------- 2) inme ---------- */
  const sedye = (x, y) => G(x, y, 1, P('M-34 0H34M-26 0L18 20M26 0L-18 20M-30 20H30', '', v('metal2'), 3) + E(-22, 25, 5, 5, v('murekkep'), v('metal'), 1.5) + E(22, 25, 5, 5, v('murekkep'), v('metal'), 1.5)
    + R(-36, -8, 72, 8, 3, v('metal'), v('metal2'), 1.2) + P('M-35 -8C-36 -18 -30 -20 -20 -18L-16 -8Z', v('beyaz'), v('metal2'), 1.2) + P('M-18 -8C-18 -22 -4 -24 8 -20C18 -17 28 -20 34 -8Z', v('ortu'), v('res2'), 1.4) + P('M-6 -19Q-4 -14 -7 -8M10 -18Q13 -13 11 -8', '', v('res2'), 1));
  VIZ.rs05b_inme = (el) => SEKIL.sahne(el, {
    baslik: 'El recorrido del paciente con ictus en los 60 minutos posteriores a la llegada a urgencias', vb: [640, 430], vbDar: [380, 640],
    secenek: { id: 'd', ad: 'TC y decisión', liste: [{ d: 'aday', ad: 'Sin hemorragia · candidato' }, { d: 'degil', ad: 'Sin hemorragia · no candidato' }, { d: 'kan', ad: 'Con hemorragia' }] },
    param: [{ id: 'm', ad: 'Tras llegar a urgencias', min: 0, max: 60, adim: 1, deger: 0, birim: 'min' }],
    ciz: (S, t, p) => {
      const m = p.m, dar = S.dar, W = S.w; let s = '';
      s += saat(S, dar ? 88 : 86, dar ? 98 : 100, 66, m, 60, [10, 25, 45, 60], `minuto ${m}`);
      /* BT ekranı */
      const bx = dar ? 198 : 190, by = dar ? 22 : 22, bw = dar ? 172 : 136;
      s += R(bx, by, bw, 150, 8, v('metal'), v('metal2'), 2) + R(bx + 7, by + 7, bw - 14, 136, 4, v('ekran')) + (dar ? '' : R(bx + bw / 2 - 12, by + 150, 24, 10, 2, v('metal2')));
      s += m > 25 ? kesit(bx + bw / 2, by + 75, 54, p.d === 'kan' && m > 25 ? 'kan' : '') : `<g class="rs05b-ek">${S.t(bx + bw / 2, by + 80, 'TC pendiente', { a: 'middle', c: 'k' })}</g>`;
      if (m > 25 && p.d === 'kan') s += P(`M${bx + bw - 14} ${by + 34}L${bx + bw / 2 + 32} ${by + 62}`, '', T.crit, 2.5);
      /* koridor */
      const F = dar ? 344 : 400, ist = [0.13, 0.38, 0.63, 0.88].map((u) => u * W);
      s += R(0, F, W, 8, 2, v('metal'), v('metal2'), 1) + P(`M0 ${F - 118}H${W}`, '', T.line, 1.5) + P(ist.slice(1).map((x, i) => `M${n1((x + ist[i]) / 2)} ${F - 118}V${F - 92}`).join(''), '', T.line, 3);
      const k = dar ? 0.8 : 1, A = (i, ic) => `<g style="opacity:${[m <= 10, m > 10 && m <= 25, m > 25 && m <= 45, m > 45][i] ? 1 : 0.5}">${G(ist[i], F, k, ic)}</g>`;
      s += A(0, R(-30, -108, 60, 42, 5, v('metal'), v('metal2'), 1.6) + R(-25, -103, 50, 32, 2, v('ekran')) + P('M-23 -88h10l3 -10l4 18l4 -12l3 4h22', '', v('iz'), 1.8) + P('M-23 -78q5 -6 10 0t10 0t10 0t10 0', '', v('iz2'), 1.4) + P('M-42 0V-100H-34', '', v('metal2'), 3) + P('M-40 -98h12v20q-6 6 -12 0z', v('sivi'), v('metal2'), 1.2));
      s += A(1, R(-34, -108, 68, 44, 5, T.paper, T.line, 1.6) + G(-12, -87, 1, P('M-12 12L8 -8', '', v('metal2'), 4) + P('M2 -16L16 -2L11 3L-3 -11Z', v('murekkep'), v('metal2'), 1)) + G(18, -86, 1, R(-4, -16, 8, 22, 3, v('metal'), v('metal2'), 1.2) + P('M-4 6L-9 18H9L4 6Z', v('ileti'), '', 0, 'opacity:.8')));
      s += A(2, P('M-50 0V-84C-50 -106 -38 -114 0 -114C38 -114 50 -106 50 -84V0Z', v('beyaz'), v('metal2'), 2) + E(0, -50, 32, 32, v('ekran'), v('metal2'), 4) + E(0, -50, 26, 26, '', v('iz2'), 1, 'opacity:.6') + R(-43, -26, 9, 14, 2, v('metal'), v('metal2'), 1) + E(38, -20, 3, 3, v('iz')));
      s += A(3, P('M-30 0V-112H-14', '', v('metal2'), 3) + P('M-24 -110h20v30q-10 8 -20 0z', v('sivi'), v('metal2'), 1.4) + P('M-14 -76V-54', '', v('sivi'), 2) + R(-32, -58, 34, 24, 4, v('metal'), v('metal2'), 1.5) + R(-28, -54, 18, 10, 1, v('ekran')) + R(16, -104, 24, 32, 2, v('beyaz'), v('metal2'), 1.4) + P('M20 -96h16M20 -89h16M20 -82h10', '', v('metal2'), 1.4));
      const kp = [[0, 0.1], [10, 0.17], [15, 0.34], [25, 0.42], [30, 0.6], [45, 0.66], [50, 0.83], [60, 0.89]]; let x = 0.89;
      for (let i = 0; i < kp.length - 1; i++) if (m >= kp[i][0] && m <= kp[i + 1][0]) { x = lerp(kp[i][1], kp[i + 1][1], (m - kp[i][0]) / (kp[i + 1][0] - kp[i][0])); break; }
      s += G(x * W, F - 30 * k, k, sedye(0, 0));
      [['Urgencias', '≤10 min'], ['Exploración', '≤25 min'], ['TC', '≤45 min'], ['Decisión', '≤60 min']].forEach(([a, b], i) => { const on = [m <= 10, m > 10 && m <= 25, m > 25 && m <= 45, m > 45][i]; s += S.t(ist[i], F - 126, a, { a: 'middle', c: 'b k', renk: on ? 'accent' : 'muted' }) + S.t(ist[i], F + 24, b, { a: 'middle', c: 'k', renk: on ? 'ink' : 'muted' }); });
      /* karar ağacı */
      const g = m > 45, kan = g && p.d === 'kan', ad = g && p.d === 'aday', de = g && p.d === 'degil';
      const dx = dar ? 78 : 386, d1 = dar ? 430 : 52, d2 = dar ? 540 : 152, ox = dar ? 190 : 486;
      const uc = [[d1, kan, ['Neurólogo o', 'neurocirujano'], 0], [d2 - (dar ? 22 : 32), ad, ['tPA; 24 h', 'sin antitrombóticos'], 1], [d2 + (dar ? 62 : 40), de, ['Aspirina'], 2]];
      s += yol(S, [[dx + 58, d1], [ox, d1]], kan) + yol(S, [[dx, d1 + 32], [dx, d2 - 32]], ad || de) + yol(S, [[dx + 50, d2 - 5], [dx + 64, uc[1][0]], [ox, uc[1][0]]], ad) + yol(S, dar ? [[dx, d2 + 32], [dx, uc[2][0]], [ox, uc[2][0]]] : [[dx + 50, d2 + 5], [dx + 64, uc[2][0]], [ox, uc[2][0]]], de);
      s += karar(S, dx, d1, 58, 32, '¿Hemorragia?', g) + karar(S, dx, d2, 52, 32, '¿Candidato?', ad || de);
      s += S.t(dx + (dar ? 74 : 62), d1 - 8, 'sí', { c: 'k m' }) + S.t(dx + 8, (d1 + d2) / 2 + 5, 'no', { c: 'k m' });
      uc.forEach(([y, on, yz, i]) => {
        const ic = [P('M-14 8C-18 -8 -8 -18 4 -17C16 -16 20 -4 15 8C10 14 -8 14 -14 8Z', v('beyin'), v('beyin2'), 1.6) + P('M-8 -6q6 4 4 10M2 -14q2 8 -3 14M10 -8q-4 6 0 12', '', v('beyin2'), 1.3), P('M-9 -18h18v5l-3 4h-12l-3 -4z', v('metal'), v('metal2'), 1.2) + R(-11, -9, 22, 27, 4, v('beyaz'), v('metal2'), 1.4) + R(-9, 3, 18, 13, 2, v('sivi')), E(0, 2, 16, 11, v('metal2')) + E(0, -1, 16, 11, v('beyaz'), v('metal2'), 1.5) + P('M-11 -1H11', '', v('metal2'), 1.3)][i];
        s += `<g style="opacity:${on ? 1 : 0.45}">${G(ox + 24, y, 1, ic)}${S.t(ox + 48, y + (yz.length > 1 ? -3 : 5), yz, { c: on ? 'b k' : 'k' })}</g>`;
      });
      return s;
    },
    metin: (p) => {
      const m = p.m, b = `<b>Minuto ${m}.</b> `;
      if (m <= 10) return b + `ABC, signos vitales, O₂ si hay hipoxemia, vía IV, extracción de una muestra de sangre, glucemia y cribado neurológico. Se avisa al equipo de ictus, se solicita una TC urgente y se hace un ECG de 12 derivaciones ${K8(1165)}.`;
      if (m <= 25) return b + `Se revisa la historia y se precisa la hora de inicio. La exploración se hace con la escala de ictus de los NIH o la escala neurológica canadiense ${K8(1165)}.`;
      if (m <= 45) return b + `Se interpreta la TC. Una sola pregunta: ¿hay hemorragia? ${K8(1165)}`;
      return b + { aday: `Sin hemorragia y el paciente sigue siendo candidato: se habla de beneficios y riesgos y, si lo acepta, se administra tPA. Durante las 24 h siguientes no se dan anticoagulantes ni antiagregantes ${K8(1165)}.`, degil: `Sin hemorragia pero no candidato a fibrinolíticos: se administra aspirina y se inicia la vía del ictus ${K8(1165)}.`, kan: `Hemorragia (zona brillante en la TC): se consulta con un neurólogo o neurocirujano, se valora el traslado si no hay posibilidad y se inicia la vía del ictus ${K8(1165)}.` }[p.d];
    }
  });

  /* ---------- 3) AV blok ve atropin ---------- */
  function vurular(d, atr) {
    const B = []; let i;
    if (d === 'bir') for (i = 0; i < 5; i++) B.push({ p: 0.2 + i * 0.95, q: 0.52 + i * 0.95 });
    if (d === 'm1') { const pr = atr ? [0.18, 0.22, 0.26, 0.3, 0.34, 0] : [0.2, 0.3, 0.4, 0], a = atr ? 0.64 : 0.86; for (i = 0; 0.2 + i * a < 4.6; i++) { const r = pr[i % pr.length]; B.push({ p: 0.2 + i * a, q: r ? 0.2 + i * a + r : null, yer: 'av' }); } }
    if (d === 'm2') for (i = 0; i < 6; i++) B.push({ p: 0.2 + i * 0.8, q: i % 3 === 2 ? null : 0.38 + i * 0.8, yer: 'his' });
    if (d === 'uc') { for (i = 0; i < 7; i++) B.push({ p: 0.15 + i * 0.7, q: null, yer: 'his' }); [0.55, 2.2, 3.85].forEach((q) => B.push({ q, g: 1 })); }
    if (d === 'nk') for (i = 0; i < 3; i++) B.push({ p: 0.35 + i * 1.6, q: 0.52 + i * 1.6 });
    return B;
  }
  VIZ.rs05b_blok = (el) => {
    let atr = false;
    const dur = SEKIL.sahne(el, {
      baslik: 'Lugar del bloqueo AV y zona de acción de la atropina', vb: [640, 350], vbDar: [380, 560], hareket: true, sure: 5,
      secenek: { id: 'd', ad: 'Ritmo', liste: [{ d: 'bir', ad: 'Primer grado' }, { d: 'm1', ad: 'Mobitz I' }, { d: 'm2', ad: 'Mobitz II' }, { d: 'uc', ad: 'Tercer grado' }, { d: 'nk', ad: 'Corazón trasplantado' }] },
      ciz: (S, t, p) => {
        const dar = S.dar, k = dar ? 1.04 : 1.14, ox = dar ? 74 : 64, oy = dar ? 0 : 8, nk = p.d === 'nk';
        const X = (a) => ox + a * k, Y = (b) => oy + b * k;
        let h = kalp();
        const B = vurular(p.d, atr), blk = ['m1', 'm2', 'uc'].includes(p.d);
        const vag = [[[30, 8], [38, 40], [52, 72], [68, 100]], [[30, 8], [42, 46], [58, 84], [92, 124], [106, 146]]];
        vag.forEach((y) => { if (!nk) h += P(L(y), '', v('ileti2'), 4.4) + P(L(y), '', v('ileti'), 2.6); });
        if (nk) h += P('M30 8L38 40', '', v('ileti2'), 4.4) + P('M30 8L38 40', '', v('ileti'), 2.6) + P('M42 54L52 72L68 100M46 60L58 84L92 124L106 146', '', T.muted, 1.8, 'stroke-dasharray:4 5') + P('M29 43L48 37M31 51L50 45', '', T.crit, 3);
        if (atr) [[DUG.sa, nk], [DUG.av, nk]].forEach(([c]) => { h += E(c[0], c[1], 21, 19, nk ? 'none' : T.ok, nk ? T.muted : T.ok, 3, nk ? 'stroke-dasharray:4 4' : 'fill-opacity:.25'); });
        if (p.d === 'uc') h += engel(124, 164);
        B.forEach((b) => {
          if (b.p != null) {
            const d = t - b.p, av = b.q != null ? b.q - b.p - 0.03 : 0.3;
            if (d >= 0 && d < 0.12) h += uyari(S, YOL.atr, d / 0.12);
            else if (d >= 0.12 && d < av) h += uyari(S, b.yer === 'his' && b.q == null ? YOL.his : YOL.atr, b.yer === 'his' && b.q == null ? clamp((d - 0.12) / 0.06, 0, 0.6) : 1);
            if (b.q == null && d > 0.14 && d < 0.75 && p.d !== 'uc') h += b.yer === 'av' ? engel(...DUG.av) : engel(127, 168);
          }
          if (b.q != null) { const d = t - b.q; if (b.g) { if (d >= 0 && d < 0.4) h += uyari(S, YOL.sag.slice(1), d / 0.4) + uyari(S, YOL.sol.slice(1), d / 0.4); } else if (d >= -0.03 && d < 0.26) h += d < 0.04 ? uyari(S, YOL.his, (d + 0.03) / 0.07) : uyari(S, YOL.sag, (d - 0.04) / 0.22) + uyari(S, YOL.sol, (d - 0.04) / 0.22); }
        });
        let s = G(ox, oy, k, h);
        const et = (a, b, yz, q) => P(L([ [X(q[0]), Y(q[1])], [X(a), Y(b)]]), '', T.ink, 1.2) + S.t(X(a) - 4, Y(b) + 5, yz, { a: 'end', c: 'b k' });
        s += et(dar ? 20 : 22, 88, dar ? ['Nodo', 'SA'] : 'Nodo SA', [66, 104]) + et(dar ? 12 : 18, 196, dar ? ['Nodo', 'AV'] : 'Nodo AV', [106, 156]) + et(58, 262, 'His–Purkinje', [150, 211]) + S.t(X(24), Y(dar ? 22 : 16), 'Vago', { a: 'end', c: 'k m' });
        if (nk) s += S.t(X(dar ? 2 : 4), Y(50), dar ? 'cortado' : 'cortado', { a: 'middle', c: 'b k', renk: 'crit' });
        const ex = dar ? 10 : 362, ey = dar ? 352 : 110, ew = dar ? 360 : 268, eh = dar ? 124 : 112;
        const ol = []; B.forEach((b) => { if (b.p != null) ol.push({ k: 'P', t: b.p }); if (b.q != null) ol.push({ k: b.g ? 'G' : 'Q', t: b.q, T: 0.22 }); });
        s += serit(S, ex, ey, ew, eh, 5, t, ol) + olcek(S, ex + 4, ey + eh + 18, ew, 5);
        B.forEach((b) => { if (b.p != null) { const x = ex + ((b.p + 0.045) / 5) * ew; s += P(`M${n1(x)} ${ey + eh - 5}v-9`, '', b.q == null && p.d !== 'uc' ? T.crit : T.basic, 2.5); } });
        s += S.t(ex + ew, ey + eh + 23, 'líneas inferiores: onda P', { a: 'end', c: 'k m' });
        const not = { bir: 'PR >0,20 s, toda P se conduce', m1: 'PR creciente, luego falta un QRS', m2: 'PR fijo, ausencia súbita de un QRS', uc: 'P y QRS independientes, QRS ancho', nk: 'Bradicardia sinusal' }[p.d];
        s += S.t(ex + ew / 2, ey - 12, not, { a: 'middle', c: 'b k' });
        if (blk) s += S.t(ex + ew / 2, ey + eh + 50, p.d === 'm1' ? 'Bloqueo: nodo AV' : p.d === 'm2' ? 'Bloqueo: His–Purkinje' : 'Sin conducción auriculoventricular', { a: 'middle', c: 'b k', renk: 'crit' });
        if (atr) s += S.rozet(dar ? 190 : ex + ew / 2, dar ? 546 : 40, { bir: 'Vigilar si no hay síntomas', m1: 'La conducción puede mejorar', m2: 'No se espera respuesta', uc: 'No se espera respuesta', nk: 'Sin inervación vagal' }[p.d], { dolgu: p.d === 'm1' ? 'ok-soft' : 'warn-soft', renk: p.d === 'm1' ? 'ok' : 'warn', w: 218 });
        return s;
      },
      metin: (p) => ({
        bir: `<b>Primer grado.</b> La conducción se enlentece, pero no se pierde ningún latido. Por lo general es benigno ${K8('1164–1165')}.`,
        m1: `<b>Mobitz I.</b> El bloqueo está en el nodo AV; suele ser transitorio y asintomático ${K8(1165)}.`,
        m2: `<b>Mobitz II.</b> El bloqueo suele estar por debajo del nodo AV y puede progresar a bloqueo completo: prepare el marcapasos ${K8('1165–1166')}.`,
        uc: `<b>Tercer grado.</b> Aurículas y ventrículos laten por separado. En el bloqueo completo con QRS ancho de nueva aparición, la atropina no es de elección ${K8('1165–1166')}.`,
        nk: `<b>Corazón trasplantado.</b> No hay inervación vagal, por lo que la atropina es ineficaz ${K8(1166)}.`
      }[p.d] + (atr ? (p.d === 'bir' ? ` En el paciente asintomático no hace falta atropina ${K8(1166)}.` : p.d === 'm1' ? ` Si hay síntomas, según K8, atropina 0,5 mg IV cada 3–5 minutos, hasta un máximo de 3 mg ${K8(1166)}.` : ` No se puede confiar en la atropina ${K8(1166)}.`) : ''))
    });
    const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = 'Mostrar el efecto de la atropina'; b.setAttribute('aria-pressed', 'false');
    (el.querySelector('.btn-row') || el.querySelector('.sk-alt')).prepend(b);
    b.addEventListener('click', () => { atr = !atr; b.setAttribute('aria-pressed', atr); b.textContent = atr ? 'Quitar la atropina' : 'Mostrar el efecto de la atropina'; const z = el.querySelector('[data-s][aria-pressed="true"]'); if (z) z.click(); });
    return dur;
  };

  /* ---------- 4) adenozin ---------- */
  const aflut = (t) => { const u = (t / 0.22) % 1; return 0.2 * (u < 0.7 ? 1 - (2 * u) / 0.7 : -1 + (2 * (u - 0.7)) / 0.3); };
  const afib = (t) => 0.05 * Math.sin(t * 43) + 0.045 * Math.sin(t * 57.3 + 1) + 0.035 * Math.sin(t * 31.7 + 2.2);
  const dizi = (bas, arl) => { const o = []; let x = bas; arl.forEach((a) => { o.push(x); x += a; }); return o; };
  const RIT = {
    psvt: { ol: [...dizi(0.15, [0.36, 0.36, 0.36, 0.36, 0.36, 0.36, 0.36]).map((t) => ({ k: 'Q', t, T: 0.16 })), ...[3.5, 4.35, 5.2, 6.05, 6.9].flatMap((t) => [{ k: 'P', t }, { k: 'Q', t: t + 0.16 }])], kapa: [2.4, 3.6] },
    flut: { z: aflut, ol: [...dizi(0.2, Array(5).fill(0.44)), ...dizi(4.6, Array(8).fill(0.44)).filter((t) => t < 7.7)].map((t) => ({ k: 'Q', t, T: 0 })), kapa: [2.4, 4.5] },
    af: { z: afib, ol: [...dizi(0.15, [0.5, 0.34, 0.62, 0.4, 0.3]), ...dizi(4.6, [0.42, 0.66, 0.36, 0.54, 0.4, 0.5])].map((t) => ({ k: 'Q', t, T: 0.14 })), kapa: [2.4, 4.5] },
    wpw: { z: afib, ol: dizi(0.1, [0.46, 0.36, 0.52, 0.4, 0.44, 0.3, 0.27, 0.34, 0.26, 0.3, 0.25, 0.33, 0.27, 0.29, 0.35, 0.26, 0.3, 0.27, 0.32, 0.28, 0.3, 0.27, 0.31, 0.29, 0.26]).filter((t) => t < 7.7).map((t) => ({ k: 'G', t, T: 0 })), kapa: [2.4, 4.5] }
  };
  VIZ.rs05b_adenozin = (el) => SEKIL.sahne(el, {
    baslik: 'Cuatro ritmos durante el bloqueo AV transitorio con adenosina', vb: [640, 400], vbDar: [380, 485], hareket: true, sure: 8,
    secenek: { id: 'd', ad: 'Ritmo', liste: [{ d: 'psvt', ad: 'TSVP' }, { d: 'flut', ad: 'Flúter auricular' }, { d: 'af', ad: 'Fibrilación auricular' }, { d: 'wpw', ad: 'WPW + FA · riesgo' }] },
    ciz: (S, t, p) => {
      const dar = S.dar, r = RIT[p.d], kap = t >= r.kapa[0] && t < r.kapa[1], k = dar ? 0.86 : 0.86, ox = dar ? -8 : 46, oy = 4;
      let h = kalp({ avIlac: kap });
      const don = (cx, cy, rx, ry, hiz, w) => { const a = t * hiz; let q = E(cx, cy, rx, ry, '', T.accent, w, 'opacity:.55'); for (let i = 0; i < 3; i++) { const b = a - i * 0.45; q += E(cx + rx * Math.cos(b), cy + ry * Math.sin(b), 5.5 - i, 5.5 - i, T.accent, v('beyaz'), 1.2, `opacity:${1 - i * 0.28}`); } return q; };
      const ven = (g) => { let q = ''; r.ol.forEach((o) => { if (o.k === 'P') { const d = t - o.t; if (d >= 0 && d < 0.14) q += uyari(S, YOL.atr, d / 0.14); } else { const d = t - o.t; if (d > -0.02 && d < 0.22) q += uyari(S, g ? [[222, 168], [214, 210], [190, 246]] : YOL.sag, (d + 0.02) / 0.24) + uyari(S, g ? [[222, 168], [160, 204], [110, 214], [60, 190]] : YOL.sol, (d + 0.02) / 0.24); } }); return q; };
      if (p.d === 'psvt' && t < r.kapa[0]) h += don(112, 153, 15, 12, 17.5, 3);
      if (p.d === 'flut') h += don(75, 131, 26, 24, 28.5, 4);
      if (p.d === 'af' || p.d === 'wpw') [[64, 122], [88, 112], [80, 146], [166, 112], [196, 118], [178, 134]].forEach(([x, y], i) => { const u = (t * 2.6 + i * 0.37) % 1; h += E(x, y, 3 + 11 * u, 3 + 9 * u, '', T.accent, 2.4, `opacity:${n1((1 - u) * 10) / 10}`); });
      if (p.d === 'wpw') h += P('M212 132C232 134 236 150 222 168', '', v('ileti2'), 8) + P('M212 132C232 134 236 150 222 168', '', v('ileti'), 5) + S.akis([[212, 132], [228, 138], [231, 152], [222, 168]], t, { renk: 'crit', n: 2, hiz: kap ? 3.6 : 2.4, r: 4 });
      h += ven(p.d === 'wpw');
      if (kap) h += E(112, 153, 22, 19, 'none', T.warn, 4) + engel(120, 164);
      let s = G(ox, oy, k, h);
      const X = (a) => ox + a * k, Y = (b) => oy + b * k;
      if (kap) s += S.t(dar ? 6 : 34, Y(266), 'Nodo AV bloqueado', { c: 'b k', renk: 'warn' }) + P(L([[dar ? 60 : 92, Y(252)], [X(104), Y(170)]]), '', T.warn, 1.6);
      if (p.d === 'wpw') s += dar ? S.t(212, 152, ['Vía', 'accesoria'], { c: 'b k' }) + P(L([[209, 150], [X(236), Y(150)]]), '', T.ink, 1.2) : S.t(X(262), Y(158), 'Vía accesoria', { c: 'b k' }) + P(L([ [X(258), Y(152)], [X(234), Y(150)]]), '', T.ink, 1.2);
      /* Yalnız PSVT örneğinde uygulama gösterilir. */
      if (p.d === 'psvt') {
      const sx = dar ? 250 : 440, sk = dar ? 0.74 : 1.1, u1 = clamp((t - 1.6) / 0.35, 0, 1), u2 = clamp((t - 2) / 0.6, 0, 1), sy = dar ? 28 : 34, s2 = dar ? 78 : 104;
      const bx = sx + 113 * sk, hat = dar ? [[bx, sy], [372, sy], [372, 166]] : [[bx, sy], [600, sy], [600, 178]];
      const h2 = [[bx, s2], [hat[1][0], s2]];
      s += P(L(hat), '', v('metal2'), 6) + P(L(h2), '', v('metal2'), 6) + P(L(hat), '', u1 > 0 ? T.warn : v('beyaz'), 3.4) + P(L(h2), '', u2 > 0 ? v('sivi') : v('beyaz'), 3.4) + E(hat[1][0], s2, 7, 7, T.basic, v('beyaz'), 1.5);
      s += G(sx, sy, sk, siringa(1 - u1, T.warn)) + G(sx, s2, sk, siringa(1 - u2, v('sivi')));
      s += S.t(dar ? 264 : sx + 54, sy + (dar ? 29 : 38), dar ? 'Adenosina 6 mg' : 'Adenosina 6 mg, rápida', { a: dar ? '' : 'middle', c: 'b k' }) + S.t(dar ? 264 : sx + 54, s2 + (dar ? 29 : 38), 'Salino 20 mL', { a: dar ? '' : 'middle', c: 'b k' }) + S.t(dar ? 366 : 592, dar ? 164 : 176, 'IV', { a: 'end', c: 'k m' });
      }
      if (p.d === 'wpw') s += S.rozet(dar ? 286 : 494, 204, 'No administrar adenosina', { dolgu: 'crit-soft', renk: 'crit', w: 156 });
      const ex = dar ? 8 : 12, ey = dar ? 292 : 262, ew = dar ? 364 : 616, eh = dar ? 130 : 104;
      const ax = ex + (2 / 8) * ew;
      s += serit(S, ex, ey, ew, eh, 8, t, r.ol, r.z) + P(`M${ax} ${ey - 6}V${ey + eh}`, '', T.warn, 2.5, 'stroke-dasharray:6 4') + S.t(ax, ey - 11, p.d === 'wpw' ? 'Ejemplo de riesgo' : 'Adenosina', { a: 'middle', c: 'b k', renk: 'warn' });
      s += R(ex + (r.kapa[0] / 8) * ew, ey, ((r.kapa[1] - r.kapa[0]) / 8) * ew, eh, 0, T.warn, '', 0, 'opacity:.14');
      const sonuc = { psvt: ['rápido, regular, estrecho', 'ritmo sinusal'], flut: ['conducción 2:1', dar ? 'ondas F y luego 2:1' : 'ondas F en dientes de sierra y de nuevo 2:1'], af: ['irregular, estrecho', dar ? 'base visible, persiste la FA' : 'ondas de fibrilación al descubierto, la FA continúa'], wpw: ['irregular, ancho', 'puede acelerarse aún más'] }[p.d];
      s += S.t(ex, ey + eh + 20, sonuc[0], { c: 'k' }) + S.t(ex + ew, ey + eh + 20, sonuc[1], { a: 'end', c: 'b k' });
      if (dar) s += olcek(S, ex + 2, ey + eh + 46, ew, 8);
      return s;
    },
    metin: (p) => ({
      psvt: `<b>TSVP.</b> Se rompe el circuito de reentrada del nodo AV y vuelve el ritmo sinusal; si no vuelve, 12 mg ${K8('1166, 1169')}.`,
      flut: `<b>Flúter auricular.</b> El ritmo no revierte, pero cuando los QRS se espacian se ve el mecanismo subyacente. Si no hay preexcitación y el paciente es apto, puede valorarse verapamilo, diltiazem o un betabloqueante ${K8('1166–1167, 1169')}.`,
      af: `<b>Fibrilación auricular.</b> El ritmo no revierte, pero aparecen las ondas de fibrilación. Si no hay preexcitación y el paciente es apto, puede valorarse verapamilo, diltiazem o un betabloqueante ${K8('1166–1167, 1169')}.`,
      wpw: `<b>WPW + FA.</b> Es un ejemplo de peligro. La adenosina puede acelerar mucho el ritmo. Para la FA con preexcitación, consulte la Nota del Atlas situada sobre la tabla de fármacos ${K8(1169)}.`
    }[p.d])
  });

  /* ---------- 5) prokainamid ---------- */
  VIZ.rs05b_prokainamid = (el) => SEKIL.grafik(el, {
    baslik: 'Dosis acumulada y máxima durante la carga de procainamida', vb: [640, 380], vbDar: [380, 420],
    x: { min: 0, max: 100, ad: 'Tiempo (min)', adimlar: [0, 20, 40, 60, 80, 100] }, y: { min: 0, max: 2000, ad: 'Dosis (mg)', adimlar: [0, 400, 800, 1200, 1600, 2000] },
    param: [{ id: 'kg', ad: 'Peso corporal', min: 50, max: 110, adim: 5, deger: 70, birim: 'kg' }, { id: 'h', ad: 'Ritmo de infusión', min: 20, max: 50, adim: 5, deger: 20, birim: 'mg/min' }],
    egriler: [{ f: (x, p) => Math.min(p.h * x, 17 * p.kg), renk: 'accent', w: 3.5 }],
    yatay: (p) => [{ y: 17 * p.kg, renk: 'crit' }], dikey: (p) => [{ x: (17 * p.kg) / p.h, renk: 'accent' }],
    noktalar: (p) => [{ x: (17 * p.kg) / p.h, y: 17 * p.kg, renk: 'crit' }],
    ek: (S, p, X, Y) => {
      const D = 17 * p.kg, x = D / p.h, sol = x > 45; let s = P(L([ [X(0), Y(0)], [X(x), Y(D)], [X(x), Y(0)]]) + 'Z', 'var(--accent-soft)', '', 0, 'opacity:.6');
      s += S.t(sol ? X(2) : X(99), Y(D) - 9, 'Máximo 17 mg/kg', { a: sol ? '' : 'end', c: 'b k', renk: 'crit' });
      s += S.t(X(x) + (x > 38 ? -8 : 8), Y(D) - 29, `${D} mg · ${vir(x)} min`, { a: x > 38 ? 'end' : '', c: 'b k' });
      const w = X(100) - X(58), ix = X(58), iy = Y(740), ih = Y(40) - iy, q = (g) => { const pts = []; for (let i = 0; i <= 120; i++) { const u = (i / 120) * 0.4 - 0.1; pts.push([ix + 6 + (i / 120) * (w - 12), iy + ih * 0.74 - ih * 0.42 * (tepe(u / g, 0.01, 0.009, -0.14) + tepe(u / g, 0.04, 0.014, 1) + tepe(u / g, 0.072, 0.012, -0.36))]); } return L(pts); };
      s += R(ix, iy, w, ih, 8, T.paper, T.line, 1.4) + P(q(1), '', T.muted, 2, 'stroke-dasharray:4 3') + P(q(1.5), '', T.crit, 2.6) + S.t(ix + w / 2, iy + 17, S.dar ? 'QRS +50%: parar' : 'QRS +50%: parar', { a: 'middle', c: 'b k', renk: 'crit' });
      return s;
    },
    okuma: (p) => `<b>${p.kg} kg, ${p.h} mg/min:</b> el máximo es de ${17 * p.kg} mg y se alcanza en ${vir((17 * p.kg) / p.h)} minutos. Si se suprime la arritmia, aparece hipotensión o el QRS se alarga un 50%, deténgase antes del máximo ${K8('1169–1170')}. Mantenimiento 1–4 mg/min ${K8(1168)}.`
  });

  /* ---------- 6) akut koroner sendrom ---------- */
  VIZ.rs05b_aks = (el) => {
    const dur = SEKIL.sahne(el, {
      baslik: 'Vía coronaria según el patrón del ECG y la duración de los síntomas', vb: [640, 440], vbDar: [380, 640],
      secenek: { id: 'd', ad: 'ECG', liste: [{ d: 'st', ad: 'ST ↑ / bloqueo de rama izquierda (BRI) nuevo o presuntamente nuevo' }, { d: 'dep', ad: 'Descenso del ST / inversión dinámica de la onda T' }, { d: 'nor', ad: 'Normal / no diagnóstico' }] },
      param: [{ id: 's', ad: 'Duración de síntomas', min: 0, max: 24, adim: 1, deger: 3, birim: 'horas' }],
      ciz: (S, t, p) => {
        const dar = S.dar; let s = '';
        const ex = dar ? 8 : 12, ey = 12, ew = dar ? 224 : 360, eh = 146, b = ey + eh * 0.66, a = 84; let d = '';
        for (let x = 0; x <= ew; x += 14) d += `M${ex + x} ${ey}v${eh}`; for (let y = 0; y <= eh; y += 14) d += `M${ex} ${ey + y}h${ew}`;
        const st = { st: 0.34, dep: -0.2, nor: 0 }[p.d], tt = { st: 0.5, dep: -0.26, nor: 0.28 }[p.d], pts = [];
        const sg = (u) => 1 / (1 + Math.exp(-u * 130));
        for (let i = 0; i <= 300; i++) { const u = (i / 300) * 0.85; pts.push([ex + (i / 300) * ew, b - a * (tepe(u, 0.14, 0.024, 0.15) + tepe(u, 0.262, 0.008, -0.1) + tepe(u, 0.29, 0.012, 1) + tepe(u, 0.318, 0.009, p.d === 'st' ? 0 : -0.22) + st * sg(u - 0.315) * (1 - sg((u - 0.5) * 0.28)) + tepe(u, 0.52, 0.045, tt - (p.d === 'st' ? 0.22 : 0)))]); }
        const jx = ex + (0.335 / 0.85) * ew, jy = b - a * st;
        s += R(ex, ey, ew, eh, 6, v('kagit'), v('izgara'), 1.2) + P(d, '', v('izgara'), 0.6) + P(`M${ex} ${b}H${ex + ew}`, '', v('kirmizi'), 1.4, 'stroke-dasharray:6 5') + P(L(pts), '', v('murekkep'), 3);
        if (st) s += P(`M${n1(jx + 14)} ${b}V${n1(jy)}`, '', v('kirmizi'), 3) + E(jx, jy, 5, 5, v('kirmizi'), v('beyaz'), 1.5);
        /* koroner enine kesit */
        const cx = dar ? 306 : 488, cy = 84, tik = p.d === 'st', kr = dar ? 0.82 : 1;
        if (tik) s += `<g>` + G(cx, cy, kr, E(0, 0, 66, 64, v('plak'), v('arter2'), 1.2) + E(0, 0, 56, 54, v('arter'), v('arter2'), 2) + E(0, 0, 50, 48, v('kas'), '', 0, 'opacity:.6') + E(0, 0, 43, 41, v('solk'), v('arter2'), 1.5)
          + (tik ? P('M-43 0C-42 26 -18 42 6 40C30 38 42 18 42 2C30 18 12 24 -6 18C-22 12 -32 2 -43 0Z', v('plak'), v('arter2'), 1) + P(kapali([[-40, -4], [-28, -28], [-4, -40], [24, -32], [40, -8], [38, 6], [14, 22], [-10, 16], [-28, 6]]), v('arter2'), v('kas2'), 1) + P('M-30 -8Q-10 -26 14 -30M-22 4Q4 -12 34 -12M-6 12Q12 4 30 2M-14 -32Q-4 -10 -8 12M14 -32Q18 -10 12 18', '', v('plak'), 1.2, 'opacity:.75') : E(0, 0, 38, 36, v('beyaz')))) + '</g>';
        s += tik ? S.t(cx, 168, 'Posible oclusión', { a: 'middle', c: 'b k' }) : S.t(cx, 168, dar ? ['El ECG por sí solo', 'no muestra el vaso'] : 'El ECG por sí solo no muestra el vaso', { a: 'middle', c: 'k m' });
        /* ağaç */
        const tT = p.d === 'st', er = tT && p.s <= 12, gec = tT && p.s > 12, ns = p.d === 'dep', no = p.d === 'nor';
        const minik = (x, y, max, yz, on) => `<g style="opacity:${on ? 1 : 0.35}">${saat(S, x, y, 26, max, 120, [], null)}${S.t(x, y + 49, yz, { a: 'middle', c: 'b k', lh: 16 })}</g>`;
        const kateter = P('M-26 10C-12 10 -10 -2 2 -2H6', '', v('metal2'), 3) + P('M4 -2C8 -12 24 -12 28 -2C24 8 8 8 4 -2Z', v('sivi'), v('res2'), 1.5) + P('M28 -2H40', '', v('metal2'), 2);
        const yatak = P('M-28 12V-12M28 12V-2M-28 4H28', '', v('metal2'), 3) + P('M-26 2C-26 -8 -20 -9 -12 -7V2Z', v('beyaz'), v('metal2'), 1) + P('M-12 2V-5Q8 -10 26 -2V2Z', v('ortu'), v('res2'), 1.2) + R(4, -32, 28, 18, 3, v('ekran'), v('metal2'), 1.4) + P('M7 -22h6l2 -5l3 9l2 -4h8', '', v('iz'), 1.4);
        const uc = (x, y, ic, yz, on) => `<g style="opacity:${on ? 1 : 0.4}">${G(x, y, 1, ic)}${S.t(x + 48, y + (yz.length > 1 ? -3 : 5), yz, { c: on ? 'b k' : 'k' })}</g>`;
        if (!dar) {
          s += yol(S, [[70, 258], [70, 232], [224, 232]], tT) + yol(S, [[118, 290], [384, 324]], ns) + yol(S, [[70, 322], [70, 404], [384, 404]], no) + yol(S, [[344, 232], [418, 232]], er) + yol(S, [[284, 264], [284, 324], [384, 324]], gec);
          s += karar(S, 70, 290, 52, 32, 'ECG', true) + karar(S, 284, 232, 60, 32, '¿≤12 horas?', tT);
          s += S.t(82, 223, 'ST ↑ / BRI nuevo', { c: 'k', renk: tT ? 'accent' : 'muted' }) + S.t(134, 316, 'ST ↓ / T− dinámica', { c: 'k', renk: ns ? 'accent' : 'muted' }) + S.t(82, 395, 'Normal / no diagnóstico', { c: 'k', renk: no ? 'accent' : 'muted' }) + S.t(352, 224, 'sí', { c: 'k m' }) + S.t(292, 284, 'no', { c: 'k m' });
          s += minik(456, 230, 90, 'Puerta-balón 90 min', er) + minik(580, 230, 30, 'Puerta-aguja 30 min', er) + uc(424, 326, kateter, ['Estrategia invasiva temprana', '(valorar si hay alto riesgo)'], gec || ns) + uc(424, 404, yatak, ['Unidad de dolor torácico', 'o cama monitorizada'], no);
        } else {
          s += yol(S, [[66, 262], [66, 298]], tT) + yol(S, [[118, 230], [358, 230], [358, 496], [330, 496]], ns) + yol(S, [[14, 230], [8, 230], [8, 600], [30, 600]], no) + yol(S, [[126, 330], [168, 330]], er) + yol(S, [[66, 362], [66, 474]], gec);
          s += karar(S, 66, 230, 52, 32, 'ECG', true) + karar(S, 66, 330, 60, 32, '¿≤12 horas?', tT);
          s += S.t(76, 284, 'ST ↑ / BRI nuevo', { c: 'k', renk: tT ? 'accent' : 'muted' }) + S.t(136, 221, 'ST ↓ / T− dinámica', { c: 'k', renk: ns ? 'accent' : 'muted' }) + S.t(20, 562, 'Normal / no diagnóstico', { c: 'k', renk: no ? 'accent' : 'muted' }) + S.t(128, 321, 'sí', { c: 'k m' }) + S.t(74, 400, 'no', { c: 'k m' });
          s += minik(202, 336, 90, ['Puerta-balón', '90 min'], er) + minik(300, 336, 30, ['Puerta-aguja', '30 min'], er) + uc(66, 498, kateter, ['Estrategia invasiva temprana', '(valorar si hay alto riesgo)'], gec || ns) + uc(66, 606, yatak, ['Unidad de dolor torácico', 'o cama monitorizada'], no);
        }
        return s;
      },
      metin: (p) => p.d === 'st' ? (p.s <= 12 ? `<b>IAMCEST, ${p.s} h.</b> No retrase la reperfusión. La elección del método depende de los criterios relativos al paciente y al centro: objetivo puerta-balón de 90 minutos y puerta-aguja de 30 minutos ${K8(1171)}.` : `<b>IAMCEST, ${p.s} h (>12).</b> Si la troponina es alta o el paciente es de alto riesgo, se valora una estrategia invasiva temprana: dolor isquémico refractario, cambios del ST recurrentes o persistentes, TV, inestabilidad hemodinámica, insuficiencia cardiaca ${K8(1171)}.`)
        : p.d === 'dep' ? `<b>SCASEST de alto riesgo.</b> Si la troponina es alta o el paciente es de alto riesgo, se valora una estrategia invasiva temprana: dolor isquémico refractario, cambios del ST recurrentes o persistentes, TV, inestabilidad hemodinámica, insuficiencia cardiaca ${K8(1171)}.`
          : `<b>SCA de riesgo bajo o intermedio.</b> Se valora el ingreso en una unidad de dolor torácico o en una cama adecuada para la monitorización y una posible intervención ${K8(1171)}.`
    });
    el.addEventListener('click', (e) => { const z = e.target.closest('[data-s]'); if (z) el.querySelector('input[data-k="s"]').disabled = z.dataset.s !== 'st'; });
    return dur;
  };

  /* ---------- 7) sıcaklık–metabolizma ---------- */
  const cmr = (x) => 100 - 6 * (37 - x);
  VIZ.rs05b_ttm = (el) => SEKIL.grafik(el, {
    baslik: 'Temperatura cerebral y tasa metabólica cerebral', vb: [640, 360], vbDar: [380, 400],
    x: { min: 30, max: 38, ad: 'Temperatura cerebral (°C)', adimlar: [30, 32, 34, 36, 38] }, y: { min: 50, max: 110, ad: 'Tasa metabólica cerebral (%)', adimlar: [50, 60, 70, 80, 90, 100] },
    param: [{ id: 'c', ad: 'Temperatura', min: 32, max: 37, adim: 0.5, deger: 36, birim: '°C' }],
    bolgeler: () => [{ x1: 32, x2: 36, renk: 'basic-soft' }], dikey: () => [{ x: 33, renk: 'muted' }, { x: 36, renk: 'muted' }],
    egriler: [{ f: (x) => (x <= 37.001 ? cmr(x) : NaN), renk: 'accent', w: 3.5 }], noktalar: (p) => [{ x: p.c, y: cmr(p.c), renk: 'crit' }],
    ek: (S, p, X, Y) => {
      const m = cmr(p.c), k = S.dar ? 0.5 : 0.64, bx = X(33) + (S.dar ? 10 : 42), by = Y(S.dar ? 70 : 73);
      const renk = `color-mix(in oklch, ${v('arter')} ${Math.round(((m - 64) / 36) * 70)}%, ${v('ortu')})`;
      return P(L([ [X(p.c), Y(m)], [X(p.c), Y(50)]]), '', T.crit, 1.6, 'stroke-dasharray:3 4') + P(L([ [X(30), Y(m)], [X(p.c), Y(m)]]), '', T.crit, 1.6, 'stroke-dasharray:3 4') + G(bx, by, k, beyin(renk)) + S.t(X(p.c) - 10, Y(m) - 12, `${vir(m)}%`, { a: 'end', c: 'b', renk: 'crit' })
        + S.t(X(34), Y(106.5), 'Objetivo K8: 32–36 °C', { a: 'middle', c: 'b k', renk: 'basic' });
    },
    okuma: (p) => `<b>${vir(p.c)} °C:</b> la tasa metabólica cerebral es de aproximadamente ${vir(cmr(p.c))}%. Cada descenso de 1 °C la reduce un 6% ${K8(1170)}. En el estudio TTM (939 pacientes) no se encontraron diferencias neurológicas entre 33 y 36 °C ${K8(1172)}.`
  });

  /* ---------- 8) soğutma araçları (resim) ---------- */
  VIZ.rs05b_sogutma = (el) => SEKIL.cizim(el, {
    baslik: 'Comparación de los métodos de enfriamiento',
    giris: `Los métodos se muestran juntos para compararlos. El punto de entrada del catéter en el vaso queda bajo el paño. ${K8(1172)}`,
    gorunumler: [{ ad: 'Lateral', resim: '../img/resus/05b-sogutma.webp', en: 1024, boy: 683, noktalar: [
      { x: 550, y: 401, ad: 'Conexión del catéter intravascular de intercambio de calor', metin: `El catéter es el método más eficaz para alcanzar el objetivo poco después de la RCE; puede combinarse con el enfriamiento superficial. Conlleva riesgo de lesión vascular, hemorragia y trombosis ${K8(1172)}.` },
      { x: 923, y: 332, ad: 'Consola con retroalimentación', metin: `El servocontrol o la retroalimentación interna reducen la probabilidad de descender por debajo del objetivo ${K8(1172)}.` },
      { x: 174, y: 250, ad: 'Enfriamiento intranasal', metin: `Los sistemas con retroalimentación de K8 alcanzan el objetivo más rápido que la manta de aire, las bolsas de hielo y el ventilador ${K8(1172)}.` },
      { x: 651, y: 341, ad: 'Manta de enfriamiento por aire', metin: `Enfriamiento superficial: alcanza el objetivo más despacio ${K8(1172)}.` },
      { x: 176, y: 319, ad: 'Bolsa de hielo', metin: `Enfriamiento superficial: no hay retroalimentación y es más probable sobrepasar el objetivo ${K8(1172)}.` },
      { x: 102, y: 96, ad: 'Ventilador', metin: `Enfriamiento superficial: alcanza el objetivo más despacio ${K8(1172)}.` }
    ] }]
  });

  /* ---------- 9) PaCO2 ve serebral arteriyol ---------- */
  VIZ.rs05b_paco2 = (el) => SEKIL.sahne(el, {
    baslik: 'Efectos de la PaCO₂ sobre el calibre arteriolar y el flujo sanguíneo cerebrales', vb: [640, 350], vbDar: [380, 540], hareket: true, sure: 60,
    param: [{ id: 'c', ad: 'PaCO₂', min: 20, max: 60, adim: 1, deger: 40, birim: 'mmHg' }],
    ciz: (S, t, p) => {
      const dar = S.dar, u = (p.c - 20) / 40, r = lerp(13, 42, u), du = lerp(24, 10, u); let s = '';
      /* beyin */
      const bk = dar ? 0.9 : 0.94, bx = dar ? 4 : 4, by = dar ? 2 : 4;
      s += G(bx, by, bk, beyin(`color-mix(in oklch, ${v('arter')} ${Math.round(lerp(0, 42, u))}%, ${v('beyin')})`) + P('M96 118C92 100 88 92 94 84C108 66 122 58 138 34M108 66C96 52 86 44 72 36M120 56C138 58 152 60 168 66', '', v('arter2'), n1(lerp(2.4, 6, u))) + P('M96 118C92 100 88 92 94 84C108 66 122 58 138 34M108 66C96 52 86 44 72 36M120 56C138 58 152 60 168 66', '', v('arter'), n1(lerp(1.2, 4.4, u))));
      const qx = bx + 128 * bk, qy = by + 48 * bk; s += E(qx, qy, 14, 14, 'none', T.accent, 2.6);
      /* büyütülmüş damar */
      const wx = dar ? 8 : 10, wy = dar ? 176 : 178, ww = dar ? 364 : 436, wh = 156, my = wy + wh / 2;
      s += P(`M${qx - 13} ${qy + 6}L${wx + 6} ${wy}M${qx + 13} ${qy + 6}L${wx + ww - 6} ${wy}`, '', T.accent, 1.4, 'stroke-dasharray:4 4') + R(wx, wy, ww, wh, 14, v('beyin'), T.accent, 2.2);
      const dal = (y0, k) => { const a = []; for (let i = 0; i <= 24; i++) a.push([wx + 2 + (i / 24) * (ww - 4), y0 + k * Math.sin(i * 0.9) * 1.2]); return a; };
      const bant = (ic, dis, f, st) => P(L([...dal(my - dis, 1), ...dal(my - ic, 1).reverse()]) + 'Z', f, st, 1.2) + P(L([...dal(my + ic, 1), ...dal(my + dis, 1).reverse()]) + 'Z', f, st, 1.2);
      s += R(wx + 2, my - r, ww - 4, 2 * r, 0, v('solk')) + bant(r, r + du, v('kas'), v('kas2')) + bant(r, r + 3.5, v('plak'), v('arter2'));
      for (let i = 0; i < 15; i++) { const x = wx + 18 + i * ((ww - 34) / 14); [-1, 1].forEach((k) => { s += E(x + (k > 0 ? 8 : 0), my + k * (r + 3 + du / 2), lerp(5.5, 9, u), lerp(4.6, 2.2, u), v('kas2'), '', 0, 'opacity:.75'); }); }
      const n = dar ? 12 : 15, hiz = lerp(18, 70, u), bo = ww + 20, sat = r > 26 ? 3 : r > 18 ? 2 : 1;
      for (let i = 0; i < n; i++) { const x = wx - 8 + ((i * (bo / n) + t * hiz) % bo), y = my + (sat === 1 ? 0 : sat === 2 ? (i % 2 ? 1 : -1) * r * 0.42 : ((i % 3) - 1) * r * 0.6) + Math.sin(i * 3 + t) * 1.2; if (x < wx + 12 || x > wx + ww - 12) continue; s += E(x, y, 10, 6.4, v('arter'), v('arter2'), 1.3) + E(x, y, 4.4, 2.2, v('arter2'), '', 0, 'opacity:.45'); }
      s += S.t(dar ? 204 : 206, dar ? 24 : 30, 'Arteriola', { c: 'b k' }) + S.t(dar ? 204 : 206, dar ? 46 : 52, p.c < 35 ? 'se estrecha, el flujo cae' : p.c > 45 ? 'hipercapnia' : 'rango normal', { c: 'k', renk: p.c < 35 || p.c > 45 ? 'crit' : 'ok' });
      /* ölçekler */
      const sut = (x, yt, yb, a, b, h1, h2, ad, hed, val) => { const Yy = (q) => yb - ((q - a) / (b - a)) * (yb - yt); let q = R(x - 9, yt - 6, 18, yb - yt + 12, 9, v('beyaz'), v('metal2'), 1.6) + R(x - 8, Yy(h2), 16, Yy(h1) - Yy(h2), 2, T.ok, '', 0, 'opacity:.45'); for (let m = a; m <= b; m += 10) q += P(`M${x + 9} ${n1(Yy(m))}h6`, '', T.muted, 1.3) + S.t(x + 19, Yy(m) + 5, m, { c: 'k m' }); if (val != null) q += E(x, Yy(val), 11, 11, p.c < 35 || p.c > 45 ? T.crit : T.ok, v('beyaz'), 2.5); return q + S.t(x - 12, yt - 20, ad, { c: 'b k' }) + S.t(x + 19, hed[1] ? Yy((h1 + h2) / 2) + 5 : 0, '', {}); };
      if (!dar) { s += sut(490, 60, 290, 20, 60, 35, 45, 'PaCO₂', [1], p.c) + sut(580, 118, 290, 20, 50, 30, 40, 'ETCO₂', [1], null) + S.t(478, 322, '35–45', { c: 'b k', renk: 'ok' }) + S.t(568, 322, '30–40', { c: 'b k', renk: 'ok' }) + S.t(540, 342, 'objetivo (mmHg)', { a: 'middle', c: 'k m' }); }
      else {
        const yat = (y, a, b, h1, h2, ad, val) => { const Xx = (q) => 78 + ((q - a) / (b - a)) * 276; let q = R(70, y - 9, 292, 18, 9, v('beyaz'), v('metal2'), 1.6) + R(Xx(h1), y - 8, Xx(h2) - Xx(h1), 16, 2, T.ok, '', 0, 'opacity:.45'); for (let m = a; m <= b; m += 10) q += S.t(Xx(m), y + 27, m, { a: 'middle', c: 'k m' }); if (val != null) q += E(Xx(val), y, 11, 11, p.c < 35 || p.c > 45 ? T.crit : T.ok, v('beyaz'), 2.5); return q + S.t(6, y + 5, ad, { c: 'b k' }) + S.t(Xx((h1 + h2) / 2), y - 17, `hedef ${h1}–${h2}`, { a: 'middle', c: 'b k', renk: 'ok' }); };
        s += yat(386, 20, 60, 35, 45, 'PaCO₂', p.c) + yat(470, 20, 60, 30, 40, 'ETCO₂', null) + S.t(216, 525, 'mmHg', { a: 'middle', c: 'k m' });
      }
      return s;
    },
    metin: (p) => p.c < 35 ? `<b>PaCO₂ ${p.c} mmHg.</b> Vasoconstricción cerebral: en las zonas mal perfundidas el flujo disminuye aún más ${K8(1172)}.` : p.c > 45 ? `<b>PaCO₂ ${p.c} mmHg.</b> La hipercapnia, al igual que la hipocapnia, se asocia a mal resultado neurológico ${K8(1172)}.` : `<b>PaCO₂ ${p.c} mmHg.</b> Rango normal recomendado: PaCO₂ 35–45 o ETCO₂ 30–40 mmHg, teniendo en cuenta la corrección por temperatura ${K8(1172)}.`
  });

  /* ---------- 10) yatak başı ultrason ---------- */
  let benek = ''; for (let i = 0; i < 46; i++) benek += `<circle cx="${(i * 37.3) % 48}" cy="${(i * 23.9 + i * i * 1.7) % 48}" r="${0.5 + ((i * 7) % 10) / 9}" style="fill:var(--rs05b-parlak);opacity:${0.12 + ((i * 13) % 10) / 26}"/>`;
  const USGDEF = `<defs><pattern id="rs05b-benek" width="48" height="48" patternUnits="userSpaceOnUse">${benek}</pattern></defs>`;
  const sektor = (cx, cy, R0, a, id, ic) => { const d = `M${cx} ${cy}L${n1(cx - R0 * Math.sin(a))} ${n1(cy + R0 * Math.cos(a))}A${R0} ${R0} 0 0 0 ${n1(cx + R0 * Math.sin(a))} ${n1(cy + R0 * Math.cos(a))}Z`; return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${P(d, v('ekran'))}${P(d, 'url(#rs05b-benek)', '', 0, 'opacity:.35')}${ic}</g>${P(d, '', v('metal2'), 1.2)}`; };
  VIZ.rs05b_usg = (el) => SEKIL.sahne(el, {
    baslik: 'Aspecto ecográfico a pie de cama de las causas de parada', vb: [640, 370], vbDar: [380, 560], hareket: true, sure: 6,
    secenek: { id: 'd', ad: 'Causa', liste: [{ d: 'tam', ad: 'Taponamiento' }, { d: 'pe', ad: 'Embolia pulmonar' }, { d: 'isk', ad: 'Isquemia aguda' }, { d: 'hip', ad: 'Hipovolemia' }, { d: 'plv', ad: 'Pleura' }] },
    ciz: (S, t, p) => {
      const dar = S.dar, f = (t % 1.2) / 1.2, c = f < 0.42 ? Math.sin((f / 0.42) * Math.PI) : 0, dias = f >= 0.42 ? Math.sin(((f - 0.42) / 0.58) * Math.PI) : 0; // c: ventrikül sistolü
      const ek = (x) => `<g class="rs05b-ek">${x}</g>`, bok = (p1, p2) => S.ok([p1, p2], { renk: 'crit', w: 3.2 });
      let s = USGDEF + R(0, 0, S.w, S.h, 12, v('kara'));
      if (p.d === 'plv') {
        const w = dar ? 360 : 380, x0 = 10, y0 = dar ? 34 : 26, h = dar ? 286 : 326, py = y0 + 118, kay = 13 * Math.sin((t / 3) * 2 * Math.PI);
        s += `<clipPath id="rs05b-lin"><rect x="${x0}" y="${y0}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#rs05b-lin)">` + R(x0, y0, w, h, 0, v('ekran'));
        for (let i = 0; i < 7; i++) s += P(`M${x0} ${y0 + 12 + i * 10}q${w / 4} ${i % 2 ? 5 : -5} ${w / 2} 0t${w / 2} 0`, '', v('doku'), i % 3 ? 3 : 5, 'opacity:.8');
        s += R(x0, py, w, h, 0, v('doku'), '', 0, 'opacity:.35') + `<g transform="translate(${n1(kay)} 0)">${R(x0 - 40, py, w + 80, h, 0, 'url(#rs05b-benek)')}${P(`M${x0 - 40} ${py}Q${x0 + w / 2} ${py - 8} ${x0 + w + 40} ${py}`, '', v('beyaz'), 5, 'stroke-dasharray:44 3 22 2')}${P(`M${x0 + w * 0.47} ${py - 2}L${x0 + w * 0.42} ${py + 240}H${x0 + w * 0.56}L${x0 + w * 0.5} ${py - 2}Z`, v('beyaz'), '', 0, 'opacity:.5')}${P(`M${x0 + w * 0.61} ${py}l4 40`, '', v('beyaz'), 5, 'opacity:.6')}</g>`;
        [0.15, 0.85].forEach((u) => { const x = x0 + w * u; s += P(`M${x - 40} ${py - 34}L${x - 50} ${py + 260}H${x + 50}L${x + 40} ${py - 34}Z`, v('kara'), '', 0, 'opacity:.88') + P(`M${x - 40} ${py - 30}C${x - 30} ${py - 56} ${x + 30} ${py - 56} ${x + 40} ${py - 30}`, '', v('parlak'), 6); });
        s += '</g>';
        s += ek(S.t(x0 + w * 0.15, py - 2, 'Costilla', { a: 'middle', c: 'b k' }) + S.t(x0 + w * 0.85, py - 2, 'Costilla', { a: 'middle', c: 'b k' }) + S.t(x0 + w * 0.5, py - 16, 'Pleura móvil', { a: 'middle', c: 'b k' }) + S.t(x0 + w * 0.5, py + 142, 'Línea B', { a: 'middle', c: 'b k' })) + S.ok([ [x0 + w * 0.38, py + 22], [x0 + w * 0.62, py + 22]], { renk: 'ok', w: 3, cift: true });
        const mx = dar ? 40 : 410, my = dar ? 356 : 66, mw = dar ? 300 : 218, mh = dar ? 150 : 220, k2 = mh * 0.48;
        s += R(mx, my, mw, mh, 4, v('ekran'), v('metal2'), 1.4); for (let i = 1; i < 8; i++) s += P(`M${mx + 2} ${n1(my + (i * k2) / 8)}h${mw - 4}`, '', v('doku'), i % 2 ? 4 : 2);
        s += R(mx + 1, my + k2, mw - 2, mh - k2 - 1, 0, v('doku'), '', 0, 'opacity:.45') + R(mx + 1, my + k2, mw - 2, mh - k2 - 1, 0, 'url(#rs05b-benek)') + P(`M${mx + 1} ${my + k2}h${mw - 2}`, '', v('beyaz'), 4.5);
        s += ek(S.t(mx + mw / 2, my - 10, 'Modo M: signo de la orilla del mar', { a: 'middle', c: 'b k' }) + S.t(dar ? 190 : 519, dar ? 530 : 322, ['Pleuras en contacto:', 'sin neumotórax local'], { a: 'middle', c: 'b' }));
        return s;
      }
      const pe = p.d === 'pe', hip = p.d === 'hip', isk = p.d === 'isk', tam = p.d === 'tam';
      const LV = pe ? [[204, 112], [236, 138], [246, 176], [240, 218], [236, 226], [198, 226], [204, 190], [206, 146]] : [[194, 104], [228, 124], [246, 170], [240, 216], [234, 226], [180, 226], [176, 180], [178, 130]];
      const RVv = pe ? [[180, 108], [194, 146], [192, 190], [186, 224], [104, 224], [80, 184], [96, 138], [140, 108]] : [[156, 128], [162, 172], [166, 222], [114, 222], [106, 186], [122, 150]];
      const ki = (pts, amp, k = 1) => { const mx = pts.reduce((q, a) => q + a[0], 0) / pts.length, my = pts.reduce((q, a) => q + a[1], 0) / pts.length; return pts.map((a, i) => { const u = k * (1 - (typeof amp === 'function' ? amp(i) : amp)); return [mx + (a[0] - mx) * u, my + (a[1] - my) * u]; }); };
      const lv = ki(LV, (i) => (isk && (i === 1 || i === 2) ? 0 : (hip ? 0.42 : 0.26)) * c, hip ? 0.66 : 1), rv = ki(RVv, (i) => (pe ? (i === 5 || i === 6 ? 0 : i === 7 || i === 0 ? 0.24 : 0.1) : 0.26) * c, hip ? 0.66 : 1);
      const la = ki([[184, 238], [234, 238], [246, 266], [228, 298], [196, 300], [178, 268]], 0.16 * dias, hip ? 0.72 : 1);
      let ra = ki(pe ? [[104, 236], [174, 236], [172, 268], [156, 302], [116, 302], [90, 268]] : [[112, 236], [168, 236], [170, 266], [156, 296], [122, 298], [102, 266]], 0.1 * (tam ? 0 : dias), hip ? 0.72 : 1);
      const kollaps = tam ? Math.max(c, f > 0.9 ? (f - 0.9) * 5 : f < 0.1 ? (0.1 - f) * 5 : 0) : 0;
      if (tam) ra = ra.map((a, i) => [a[0] + (i === 5 ? 42 : i === 4 ? 20 : 0) * kollaps, a[1] - (i === 4 ? 8 : 0) * kollaps]);
      let dis = pe ? [[196, 88], [240, 106], [264, 154], [264, 218], [264, 268], [240, 312], [176, 312], [110, 314], [76, 276], [80, 222], [60, 182], [80, 124], [134, 90]] : [[192, 82], [236, 100], [268, 152], [264, 216], [262, 268], [240, 312], [196, 314], [154, 310], [114, 310], [86, 270], [92, 218], [88, 180], [108, 134], [150, 102]];
      if (tam) dis = dis.map((a, i) => (i === 9 ? [a[0] + 36 * kollaps, a[1]] : i === 8 ? [a[0] + 16 * kollaps, a[1] - 6 * kollaps] : a));
      dis = ki(dis, 0.05 * c, hip ? 0.86 : tam ? 0.93 : 1);
      let h = '';
      if (tam) h += P(kapali([[190, 58], [246, 82], [290, 146], [294, 220], [286, 284], [246, 328], [176, 336], [106, 328], [64, 280], [58, 210], [74, 130], [130, 76]]), v('kara'), v('parlak'), 4.5);
      else h += P(kapali(ki(dis, -0.03)), v('kara'), v('parlak'), 2.6);
      h += P(kapali(dis), v('doku')) + P(kapali(dis), 'url(#rs05b-benek)', v('parlak'), 1.2);
      [lv, rv, la, ra].forEach((q) => { h += P(kapali(q), v('kara'), v('parlak'), 2); });
      const ac = c > 0.05 ? 0 : 12; // kapaklar diyastolde açılır
      const kapak = (a, b) => { const m = (a[0] + b[0]) / 2; return P(`M${n1(a[0])} ${n1(a[1])}L${n1(m - 3 - ac)} ${n1(a[1] - 8 - ac)}M${n1(b[0])} ${n1(b[1])}L${n1(m + 3 + ac)} ${n1(b[1] - 8 - ac)}`, '', v('beyaz'), 3.4); };
      h += kapak([lv[5][0] - 3, 232], [lv[4][0] + 3, 232]) + (pe ? kapak([rv[4][0] - 3, 231], [rv[3][0] + 3, 231]) : kapak([rv[3][0] - 3, 230], [rv[2][0] + 3, 230]));
      if (isk) h += P(`M${n1(lv[0][0] + 14)} ${n1(lv[0][1] + 2)}Q${n1(lv[1][0] + 6)} ${n1(lv[1][1] + 4)} ${n1(lv[2][0] + 2)} ${n1(lv[2][1] + 6)}`, '', T.crit, 6);
      if (pe) h += P(`M${n1(rv[6][0] + 2)} ${n1(rv[6][1] - 6)}Q${n1(rv[5][0] + 1)} ${n1(rv[5][1] - 26)} ${n1(rv[5][0])} ${n1(rv[5][1] + 8)}`, '', T.crit, 6);
      const ok = dar ? 0.84 : 0.86, ox = dar ? 39 : 45, oy = dar ? 12 : 36, X = (a) => ox + a * ok, Y = (b) => oy + b * ok;
      s += G(ox, oy, ok, sektor(180, 14, 330, 0.74, 'rs05b-sek', h));
      const or = (q) => [q.reduce((z, a) => z + a[0], 0) / q.length, q.reduce((z, a) => z + a[1], 0) / q.length];
      s += ek([[lv, 'VI'], [rv, 'VD'], [la, 'AI'], [ra, 'AD']].map(([q, a]) => { const m = or(q); return S.t(X(m[0]), Y(m[1]) + 5, a, { a: 'middle', c: 'b k' }); }).join(''));
      if (tam) s += `<g style="opacity:${n1((0.35 + 0.65 * kollaps) * 10) / 10}">${bok([X(26), Y(250)], [X(ra[5][0] - 12), Y(266)])}</g>`;
      if (pe) s += bok([X(8), Y(176)], [X(70), Y(168)]);
      if (isk) s += bok([X(dar ? 318 : 322), Y(130)], [X(258), Y(144)]);
      /* kısa eksen */
      const kx = dar ? 98 : 512, ky = dar ? 338 : 48, kk = dar ? 0.8 : 0.98, D = pe ? 1 : 0, kr = (hip ? 0.6 : 1) * 34 * (1 - (hip ? 0.4 : 0.22) * c);
      const ring = (r, d) => { const q = []; for (let i = 0; i < 16; i++) { const a = (i / 16) * 2 * Math.PI; let x = r * Math.cos(a), y = r * Math.sin(a); if (d) x = Math.max(x, -r * 0.42); q.push([22 + x, 112 + y]); } return q; };
      let g2 = P(kapali(pe ? [[10, 58], [-40, 64], [-74, 112], [-40, 160], [10, 166], [2, 112]] : ki([[6, 62], [-34, 76], [-52, 112], [-34, 150], [6, 162], [-18, 112]], 0.1 * c, hip ? 0.86 : 1)), v('kara'), v('parlak'), 3);
      g2 += P(kapali(ring(hip ? 46 : 54, D)), v('doku')) + P(kapali(ring(hip ? 46 : 54, D)), 'url(#rs05b-benek)', v('parlak'), 1.6) + P(kapali(ring(kr, D)), v('kara'), v('parlak'), 2);
      if (tam) g2 = E(0, 112, 88, 76, v('kara'), v('parlak'), 3.5) + g2;
      if (isk) g2 += P('M44 86Q60 100 57 122', '', T.crit, 6);
      s += G(kx, ky, kk, sektor(0, 0, 208, 0.62, 'rs05b-kisa', g2));
      s += ek(S.t(kx, dar ? 532 : 34, 'Eje corto', { a: 'middle', c: 'b k' }) + S.t(dar ? 60 : 64, dar ? 24 : 28, dar ? ['Apical', 'cuatro cámaras'] : ['Apical', 'cuatro cámaras'], { a: 'middle', c: 'b k' }));
      const yz = { tam: ['Banda anecoica: líquido', 'Colapso de AD'], pe: ['VD: >30 mm', '(eje largo paraesternal)', 'Segmento medio inmóvil', 'VI en forma de D'], isk: ['Acinesia regional', 'El resto se contrae'], hip: ['Cavidades pequeñas', 'Contracción vigorosa'] }[p.d];
      s += ek(S.t(dar ? 276 : 506, dar ? 436 - yz.length * 6 : 290, yz, { a: 'middle', c: 'b k', lh: 21 }));
      return s;
    },
    metin: (p) => ({
      tam: `<b>Taponamiento.</b> El tamaño del derrame no establece el diagnóstico. El colapso de la aurícula derecha apoya el diagnóstico de taponamiento ${K8(1173)}.`,
      pe: `<b>Embolia pulmonar.</b> Signo de McConnell: la parte media de la pared libre del ventrículo derecho está inmóvil y el ápex es normal. El aplanamiento del tabique sugiere una embolia masiva aguda ${K8(1173)}.`,
      isk: `<b>Isquemia aguda.</b> Se busca una nueva alteración regional de la motilidad parietal ${K8(1173)}.`,
      hip: `<b>Hipovolemia grave.</b> La ecografía valora con rapidez la volemia y la respuesta a la fluidoterapia; las medidas estáticas pueden confundir ${K8(1173)}.`,
      plv: `<b>Pleura.</b> El signo de la orilla del mar, la línea B, la cola de cometa y el pulso pulmonar muestran que las dos pleuras están en contacto y descartan el neumotórax en esa zona ${K8(1173)}.`
    }[p.d])
  });

  /* ---------- 11) nöroprognoz zaman çizgisi ---------- */
  const TB = 36; // örnek zamanlama: TTM ve yeniden ısıtma bitişi (saat)
  const testler = (ttm) => [
    { id: 'pup', ad: 'Pupila', a: 72, b: 168, yz: '≥72 h · 0–1%', uz: 'ausencia del reflejo pupilar a la luz (0–1%)' },
    { id: 'mi', ad: 'Estatus mioclónico', a: 0, b: 72, yz: '0–72 h · 0%', uz: 'estatus mioclónico (0%)' },
    { id: 'eeg', ad: 'EEG', a: 72, b: 168, yz: ttm ? 'Sin reactividad · 0%' : 'Brote-sup. · 0%', uz: ttm ? 'ausencia continua de reactividad en el EEG 72 horas tras la parada y brote-supresión persistente tras el recalentamiento (0%)' : 'brote-supresión junto con otros hallazgos (0%)' },
    { id: 'ssep', ad: 'PESS', a: ttm ? TB + 24 : 24, b: ttm ? TB + 72 : 72, yz: '1%', uz: 'ausencia bilateral de N20 (1%)' },
    { id: 'bt', ad: 'TC', a: 0, b: 2, yz: ttm ? 'datos de pacientes sin TTM' : '0–2 h · con otras pruebas', uz: 'reducción de la relación entre sustancia gris y sustancia blanca en la TC (con otras pruebas)', sol: ttm },
    { id: 'mr', ad: 'RM', a: 48, b: 144, yz: ttm ? 'Datos sin TTM' : 'Con otras pruebas', uz: 'restricción de la difusión en la RM (con otras pruebas)', sol: ttm }
  ];
  const simge = { // 44 × 36 yerel, merkez 0,0
    pup: (t) => { const isik = (t % 2) > 0.9; return P('M-21 0C-12 -14 12 -14 21 0C12 14 -12 14 -21 0Z', v('beyaz'), v('murekkep'), 1.8) + E(0, 0, 10, 10, v('res'), v('res2'), 1.4) + E(0, 0, 7, 7, v('murekkep')) + E(2.5, -2.5, 1.7, 1.7, v('beyaz')) + (isik ? P('M15 -16L3 -3L8 4Z', v('ileti'), '', 0, 'opacity:.75') : '') + P('M15 -17L21 -23', '', v('metal2'), 5); },
    mi: (t) => { const q = []; for (let i = 0; i <= 60; i++) { const u = i / 60, w = (u * 4 + t * 0.8) % 1; q.push([-20 + u * 40, (w < 0.45 ? Math.sin(i * 2.6) * 13 * Math.sin((w / 0.45) * Math.PI) : Math.sin(i * 3) * 0.8)]); } return R(-22, -17, 44, 34, 4, v('ekran'), v('metal2'), 1.4) + P(L(q), '', v('iz'), 1.5); },
    eeg: (t) => { const s = (k) => { const q = []; for (let i = 0; i <= 60; i++) { const u = i / 60, w = (u * 1.5 + t * 0.35) % 1; q.push([-20 + u * 40, k + (w < 0.3 ? Math.sin(i * 2.1 + k) * 5.5 : Math.sin(i) * 0.4)]); } return P(L(q), '', v('iz2'), 1.3); }; return R(-22, -17, 44, 34, 4, v('ekran'), v('metal2'), 1.4) + s(-9) + s(1) + s(11); },
    ssep: () => R(-22, -17, 44, 34, 4, v('ekran'), v('metal2'), 1.4) + P('M-19 -6h12c3 0 4 -10 7 -10s4 22 8 22s5 -10 11 -11', '', v('metal'), 1.3, 'stroke-dasharray:3 2.5') + P('M-19 9q6 -1.5 12 0t12 0t13 0', '', T.crit, 2.4),
    bt: () => P('M-20 17V-8C-20 -15 -14 -18 0 -18C14 -18 20 -15 20 -8V17Z', v('beyaz'), v('metal2'), 1.6) + E(0, -1, 11, 11, v('ekran'), v('metal2'), 2) + R(-26, 8, 34, 5, 2, v('ortu'), v('res2'), 1),
    mr: () => R(-19, -18, 38, 36, 3, v('kara'), v('metal2'), 1) + kesit(0, 0, 15, 'dif')
  };
  VIZ.rs05b_prognoz = (el) => SEKIL.sahne(el, {
    baslik: 'Ventanas de tiempo en las que son válidas las pruebas de neuropronóstico', vb: [640, 500], vbDar: [380, 610], hareket: true, sure: 12,
    secenek: { id: 'd', ad: 'Manejo de la temperatura', liste: [{ d: 'yok', ad: 'Sin TTM' }, { d: 'var', ad: 'Con TTM' }] },
    param: [{ id: 's', ad: 'Cronología de ejemplo', min: 0, max: 168, adim: 1, deger: 48, birim: 'horas' }],
    ciz: (S, t, p) => {
      const dar = S.dar, ttm = p.d === 'var', kr = ttm ? TB + 72 : 72, x0 = dar ? 58 : 166, x1 = dar ? 368 : 622, X = (h) => x0 + (h / 168) * (x1 - x0), yT = 46, yS = dar ? 150 : 152, sh = dar ? 64 : 48, yA = yS + 6 * sh + 4;
      let s = R(X(kr), 30, X(168) - X(kr), yA - 30, 0, T.oks, '', 0, 'opacity:.8') + P(`M${n1(X(kr))} 30V${yA}`, '', T.ok, 2.5);
      s += S.t(X(168) - 2, 22, dar ? 'Ventana de decisión' : `Decisión: ${ttm ? '72 horas tras el fin del TTM' : 'Tras 72 horas'}`, { a: 'end', c: 'b k', renk: 'ok' });
      /* sıcaklık şeridi */
      const sic = (h) => (ttm ? 37 - 4 * (h < 2 ? h / 2 : h < 26 ? 1 : h < TB ? 1 - (h - 26) / (TB - 26) : 0) : 37), Yt = (c) => yT + ((37 - c) / 4) * 48 + 6, ci = [];
      for (let h = 0; h <= 168; h += 2) ci.push([X(h), Yt(sic(h))]);
      s += P(L(ci), '', ttm ? v('ven') : v('arter'), 3.5) + G(dar ? 2 : 34, 40, dar ? 0.25 : 0.4, beyin(`color-mix(in oklch, ${v('ven')} ${Math.round(((37 - sic(p.s)) / 4) * 70)}%, ${v('beyin')})`));
      s += S.t(dar ? 4 : 20, dar ? 98 : 122, 'Temperatura', { c: 'k m' });
      if (ttm) s += R(X(26), yT, X(TB) - X(26), 62, 0, T.warn, '', 0, 'opacity:.18') + E(X(TB), Yt(37), 5, 5, T.warn, v('beyaz'), 1.5) + S.t(X(TB) + 6, dar ? 92 : 90, 'Fin del TTM', { c: 'b k', renk: 'warn' }) + S.t(X(TB) + 6, dar ? 108 : 107, dar ? '(ejemplo)' : '(tiempo de ejemplo)', { c: 'k m' }) + P(`M${n1(X(TB))} 118H${n1(X(kr))}M${n1(X(TB))} 113v10M${n1(X(kr))} 113v10`, '', T.ok, 2) + S.t((X(TB) + X(kr)) / 2, 136, '72 horas', { a: 'middle', c: 'b k', renk: 'ok' });
      else s += P(`M${n1(X(0))} 98H${n1(X(72))}M${n1(X(0))} 93v10M${n1(X(72))} 93v10`, '', T.ok, 2) + S.t(X(36), 88, 'Espere 72 horas', { a: 'middle', c: 'b k', renk: 'ok' });
      s += P(`M${n1(X(120))} ${dar ? 78 : 72}H${n1(X(168))}`, '', T.accent, 4) + S.t(X(144), dar ? 96 : 92, dar ? ['Días', '5–7'] : 'la mayoría de los clínicos', { a: 'middle', c: 'k', lh: 16 }) + (dar ? '' : S.t(X(144), 108, 'días 5–7', { a: 'middle', c: 'b k' }));
      for (let g = 0; g <= 7; g++) s += P(`M${n1(X(g * 24))} ${yS - 4}V${yA}`, '', T.line, 1) + S.t(X(g * 24), yA + 17, g * 24, { a: 'middle', c: 'k m' });
      const ix = X(p.s); s += P(`M${n1(ix)} 32V${yA}`, '', T.crit, 2.5);
      testler(ttm).forEach((b, i) => {
        const y = yS + i * sh, by = dar ? y + 27 : y + 9, bh = 28, on = !b.sol && p.s >= b.a && p.s <= b.b, w = Math.max(4, X(b.b) - X(b.a)), ic = w > b.yz.length * (dar ? 7.4 : 7.6) + 10;
        s += P(`M${dar ? 4 : 8} ${y + 1}H${x1}`, '', T.line, 1) + `<g style="opacity:${on ? 1 : b.sol ? 0.35 : 0.6}">${G(dar ? 27 : 34, dar ? y + 38 : y + 24, dar ? 0.98 : 1, simge[b.id](on ? t : 0.2))}</g>`;
        s += S.t(dar ? x0 : 64, dar ? y + 20 : y + 29, b.ad === 'Estatus mioclónico' && !dar ? 'Estatus miocl.' : b.ad, { c: on ? 'b k' : 'k', renk: b.sol ? 'muted' : 'ink' });
        s += R(X(b.a), by, w, bh, 5, on ? T.accent : 'var(--accent-soft)', b.sol ? T.muted : T.accent, 1.5, b.sol ? 'opacity:.35;stroke-dasharray:4 4' : '');
        s += ic ? `<g class="rs05b-bant">${S.t(X(b.a) + w / 2, by + 19, b.yz, { a: 'middle', c: 'b k', renk: on ? 'paper' : b.sol ? 'muted' : 'ink' })}</g>` : S.t(X(b.b) + 7, by + 19, b.yz, { c: 'b k', renk: b.sol ? 'muted' : 'ink' });
      });
      s += P(`M${x0} ${yA}H${x1}`, '', T.ink, 1.8) + S.t((x0 + x1) / 2, yA + 36, 'Horas (en el ejemplo, parada ≈ RCE)', { a: 'middle', c: 'k' });
      s += P(`M${n1(ix - 7)} 28H${n1(ix + 7)}L${n1(ix)} 40Z`, T.crit);
      return s;
    },
    metin: (p) => {
      const ttm = p.d === 'var', kr = ttm ? TB + 72 : 72, g = testler(ttm).filter((b) => !b.sol && p.s >= b.a && p.s <= b.b);
      return `<b>Hora ${p.s}.</b> Hallazgos comunicados en este intervalo en K8: ${g.length ? g.map((b) => b.uz).join('; ') : 'yok'} ${K8(1174)}. ` + (p.s < kr ? `<b>Demasiado pronto para decidir:</b> el efecto de los sedantes y relajantes musculares puede alterar la exploración ${K8(1173)}.` : `<b>Si se han descartado los efectos de los fármacos, puede hacerse una valoración multimodal</b> ${K8('1172–1173')}; no se base en una sola prueba${p.s >= 120 ? ', la mayoría de los clínicos completan la valoración final en los días 5–7 ' + K8(1173) : ''}.`);
    }
  });

  /* ---------- 12) yatak başı nörolojik değerlendirme (resim) ---------- */
  VIZ.rs05b_yatak = (el) => SEKIL.cizim(el, {
    baslik: 'Valoración a pie de cama en el coma tras la parada',
    giris: `Toque una de las cuatro fuentes de información; ninguna permite decidir por sí sola ${K8(1174)}.`,
    gorunumler: [{ ad: 'Lateral', resim: '../img/resus/05b-yatak.webp', en: 1024, boy: 683, noktalar: [
      { x: 238, y: 183, ad: 'Reflejo pupilar a la luz', metin: `Su ausencia a las ≥72 horas es el hallazgo de la exploración clínica con la tasa de falsos positivos más baja (0–1%). La ausencia del reflejo corneal también indica mal pronóstico ${K8(1174)}.` },
      { x: 128, y: 220, ad: 'Electrodos de EEG', metin: `En el paciente con TTM, ausencia continua de reactividad a estímulos externos 72 horas tras la parada y brote-supresión persistente tras el recalentamiento: falsos positivos 0% ${K8(1174)}.` },
      { x: 711, y: 567, ad: 'Estimulación del nervio mediano (PESS)', metin: `Se busca la respuesta cortical N20 al estímulo. Su ausencia bilateral predice un mal resultado: falsos positivos 1% ${K8(1174)}.` },
      { x: 431, y: 534, ad: 'Brazo: mioclonías y postura', metin: `El estatus mioclónico consiste en sacudidas continuas y repetidas durante más de 30 minutos; falsos positivos 0% en las primeras 72 horas. La postura en extensión también es un mal signo ${K8(1174)}.` }
    ] }]
  });
})();
