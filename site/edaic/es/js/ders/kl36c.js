/* Ders 36c: Pediatrik nöroaksiyel bloklar — şekiller (K8 C2 s. 823–830) */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const R = (r) => (String(r).startsWith('url(') ? r : SEKIL.renk(r));
  const V = (n) => `var(--kl36c-${n})`;
  const n1 = (v) => (Math.round(v * 10) / 10).toString();
  const tr = (v, b = 1) => (Math.round(v * 10 ** b) / 10 ** b).toString().replace('.', ',');
  const kes = (v, a, b) => Math.max(a, Math.min(b, v));
  const ara = (a, b, u) => a + (b - a) * u;
  const k8 = (s) => ` [[K8 C2 s. ${s}]]`;
  const TAU = Math.PI * 2;
  const rast = (i) => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

  /* ---- küçük çizim yardımcıları ---- */
  const yol = (d, f = 'none', s = 'none', w = 1.6, o = 1, ek = '') => `<path d="${d}" style="fill:${R(f)};stroke:${R(s)};stroke-width:${w};opacity:${o};stroke-linejoin:round;stroke-linecap:round;${ek}"/>`;
  const elp = (x, y, a, b, f = 'none', s = 'none', w = 1.6, o = 1) => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(Math.max(0, a))}" ry="${n1(Math.max(0, b))}" style="fill:${R(f)};stroke:${R(s)};stroke-width:${w};opacity:${o}"/>`;
  const dik = (x, y, w, h, f, s = 'none', r = 0, sw = 1.6, o = 1) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(Math.max(0, w))}" height="${n1(Math.max(0, h))}" rx="${r}" style="fill:${R(f)};stroke:${R(s)};stroke-width:${sw};opacity:${o}"/>`;
  const gr = (x, y, ic, s = 1, o = 1, don = 0) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(don)}) scale(${s})" style="opacity:${o}">${ic}</g>`;
  const D = (P) => 'M' + P.map((p) => n1(p[0]) + ' ' + n1(p[1])).join('L');
  const yumusak = (P) => { let d = `M${n1(P[0][0])} ${n1(P[0][1])}`; for (let i = 1; i < P.length - 1; i++) d += `Q${n1(P[i][0])} ${n1(P[i][1])} ${n1((P[i][0] + P[i + 1][0]) / 2)} ${n1((P[i][1] + P[i + 1][1]) / 2)}`; const s = P[P.length - 1]; return d + `L${n1(s[0])} ${n1(s[1])}`; };
  const yumNokta = (P) => { const C = [P[0]]; let a = P[0]; for (let i = 1; i < P.length - 1; i++) { const b = [(P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2]; for (let j = 1; j <= 6; j++) { const u = j / 6, v = 1 - u; C.push([v * v * a[0] + 2 * u * v * P[i][0] + u * u * b[0], v * v * a[1] + 2 * u * v * P[i][1] + u * u * b[1]]); } a = b; } C.push(P[P.length - 1]); return C; };
  const hale = (ic) => `<g class="kl36c-h">${ic}</g>`;
  const isik = (ic) => `<g class="kl36c-e">${ic}</g>`;
  /* etiket: hedef = [hx, hy, çizgi başı dx, dy] */
  const etk = (S, x, y, s, hedef, a = 'middle') => (hedef ? S.cizgi([[x + (hedef[2] || 0), y + (hedef[3] != null ? hedef[3] : 5)], [hedef[0], hedef[1]]], { renk: 'ink', w: 1.1 }) + S.daire(hedef[0], hedef[1], 2.4, { dolgu: 'ink', w: 0.5 }) : '') + hale(S.t(x, y, s, { a, c: 'k' }));
  /* iğne: kök (hub) x1,y1 → uç x2,y2 */
  const igne = (x1, y1, x2, y2, w = 4, o = {}) => {
    const ang = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, L = Math.hypot(x2 - x1, y2 - y1), h = w / 2;
    const uc = o.tuohy ? `M14 ${-h}H${n1(L - 9)}Q${n1(L - 1)} ${-h} ${n1(L)} ${n1(h * o.tuohy * 2.2)}L${n1(L - 8)} ${h}H14Z` : `M14 ${-h}H${n1(L - w * 1.8)}L${n1(L)} ${h}H14Z`;
    return `<g transform="translate(${n1(x1)} ${n1(y1)}) rotate(${n1(ang)})">` + yol(uc, V('metal'), V('metalkenar'), 1)
      + (o.kanat ? yol('M3 -16Q8 -18 9 -6V6Q8 18 3 16Z', 'clin', 'ink', 1) : '')
      + yol(`M-12 -6H4L16 ${-h - 0.8}V${h + 0.8}L4 6H-12Z`, 'clin', 'ink', 1.1) + dik(-16, -8, 5, 16, 'clin', 'ink', 1.5, 1.1) + '</g>';
  };
  /* enjektör: ağız (0,0), gövde +x yönünde; u = doluluk 0–1 */
  const enjektor = (x, y, L, h, u, don = 0, renk = 'clin') => {
    const g = 12, s = h / 2, son = g + 6 + u * (L - 12);
    let c = dik(son, -2.5, L * 0.5 + 10, 5, V('metal'), V('metalkenar'), 1, 1) + dik(son + L * 0.5 + 8, -s - 2, 5, h + 4, V('govde'), V('metalkenar'), 2, 1);
    c += yol(`M0 -3H${g}V${-s}H${g + L}V${s}H${g}V3H0Z`, V('cam'), V('metalkenar'), 1.4) + dik(g + 1.5, -s + 2, son - g - 1.5, h - 4, renk, 'none', 1, 0, 0.75);
    c += dik(son - 1, -s + 1.5, 7, h - 3, V('metalkenar'), 'none', 1.5, 0) + dik(g + L - 2, -s - 6, 4, h + 12, V('cam'), V('metalkenar'), 1.5, 1.2);
    let m = ''; for (let i = 1; i < 10; i++) m += `M${n1(g + i * L / 10)} ${-s}v${i % 5 ? 4 : 7}`;
    return gr(x, y, c + yol(m, 'none', V('metalkenar'), 1), 1, 1, don);
  };
  const yagTane = (n, x0, x1, yf, renk, r, o, b = 0) => { let s = ''; for (let i = 0; i < n; i++) { const x = ara(x0, x1, rast(i + b)), [a, c] = yf(x); s += elp(x, ara(a, c, 0.12 + 0.76 * rast(i + 50 + b)), r * (0.7 + 0.6 * rast(i + 90 + b)), r * 0.8, renk, V('sinirkenar'), 0.5, o); } return s; };

  /* ikinci seçenek dizisi (kit tek seçenek taşır) */
  const ikili = (el, ek, kur) => {
    const d = { v: ek.liste[0].d };
    el.innerHTML = `<div class="kl36c-ek"><div class="seg" role="group" aria-label="${ek.ad}">${ek.liste.map((o, i) => `<button type="button" data-e="${o.d}" aria-pressed="${i === 0}">${o.ad}</button>`).join('')}</div></div><div class="kl36c-ic"></div>`;
    const ic = el.querySelector('.kl36c-ic'), son = SEKIL.sahne(ic, kur(d));
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-e]'); if (!b) return;
      d.v = b.dataset.e;
      el.querySelectorAll('[data-e]').forEach((z) => z.setAttribute('aria-pressed', z === b));
      ic.querySelector('[data-s][aria-pressed="true"]').click();
    });
    return son;
  };

  /* ---- omurga (yandan; ön solda, arka sağda): T1–S5 ---- */
  const SEV = [];
  [['T', 12, 1], ['L', 5, 1.35], ['S', 5, 0.95]].forEach(([h, n, g]) => { for (let i = 1; i <= n; i++) SEV.push({ ad: h + i, h, g }); });
  { const top = SEV.reduce((a, s) => a + s.g, 0); let u = 0; SEV.forEach((s) => { s.u1 = u; u += s.g / top; s.u2 = u; s.u = (s.u1 + s.u2) / 2; }); }
  const sevU = (ad) => SEV.find((s) => s.ad === ad).u1;
  const omurga = (ox, oy, H) => {
    const W = H * 0.085, A = H * 0.042;
    const eg = (u) => A * (u < 0.51 ? Math.sin(Math.PI * u / 0.51) : u < 0.8 ? -0.6 * Math.sin(Math.PI * (u - 0.51) / 0.29) : 0.5 * Math.sin(Math.PI * kes((u - 0.8) / 0.2, 0, 1)) - 1.1 * ((u - 0.8) / 0.2) ** 3);
    const gen = (u) => W * (u < 0.51 ? ara(0.62, 0.9, u / 0.51) : u < 0.8 ? ara(0.9, 1.08, (u - 0.51) / 0.29) : ara(1.02, 0.32, kes((u - 0.8) / 0.2, 0, 1)));
    const kan = (u) => ({ x: ox + eg(u) + gen(u) / 2 + 1, c: W * (u < 0.8 ? 0.56 : ara(0.54, 0.28, kes((u - 0.8) / 0.2, 0, 1))), y: oy + u * H });
    const serit = (u1, u2, a, b) => { const L = [], Q = [], N = 26; for (let i = 0; i <= N; i++) { const k = kan(ara(u1, u2, i / N)); L.push([k.x + k.c * a, k.y]); Q.unshift([k.x + k.c * b, k.y]); } return D(L.concat(Q)) + 'Z'; };
    const iz = (u1, u2, f, N = 24) => { const P = []; for (let i = 0; i <= N; i++) { const k = kan(ara(u1, u2, i / N)); P.push([k.x + k.c * f, k.y]); } return P; };
    const ciz = (ilac = '') => {
      let s = yol(serit(0, 1, 0, 1), V('yag'), V('kemikkenar'), 0.7) + ilac + yol(serit(0, 0.865, 0.2, 0.7), V('bos'), V('dura'), 0.9) + yol(serit(0, 0.56, 0.33, 0.57), V('nervio'), 'none', 0);
      SEV.forEach((v) => {
        const h = (v.u2 - v.u1) * H, g = gen(v.u), x = ox + eg(v.u), y = oy + v.u * H, k = kan(v.u), x2 = k.x + k.c + 1;
        const ai = (eg(v.u2) - eg(v.u1)) / h;
        const sk = v.h === 'S' ? 1 : 0.78;
        s += yol(`M${n1(x - g / 2 - ai * h * sk / 2)} ${n1(y - h * sk / 2)}Q${n1(x)} ${n1(y - h * sk / 2 + h * 0.07)} ${n1(x + g / 2 - ai * h * sk / 2)} ${n1(y - h * sk / 2)}Q${n1(x + g / 2 - 1)} ${n1(y)} ${n1(x + g / 2 + ai * h * sk / 2)} ${n1(y + h * sk / 2)}Q${n1(x)} ${n1(y + h * sk / 2 - h * 0.07)} ${n1(x - g / 2 + ai * h * sk / 2)} ${n1(y + h * sk / 2)}Q${n1(x - g / 2 + 2)} ${n1(y)} ${n1(x - g / 2 - ai * h * sk / 2)} ${n1(y - h * sk / 2)}Z`, V('kemik'), V('kemikkenar'), H > 200 ? 1.1 : 0.7);
        if (v.h === 'T') s += yol(`M${n1(x2)} ${n1(y - h * 0.3)}L${n1(x2 + W * 0.75)} ${n1(y + h * 0.55)}L${n1(x2 + W * 0.68)} ${n1(y + h * 0.85)}L${n1(x2)} ${n1(y + h * 0.25)}Z`, V('kemik'), V('kemikkenar'), 0.8);
        else if (v.h === 'L') s += yol(`M${n1(x2)} ${n1(y - h * 0.26)}L${n1(x2 + W * 0.8)} ${n1(y - h * 0.16)}Q${n1(x2 + W * 0.95)} ${n1(y + h * 0.1)} ${n1(x2 + W * 0.8)} ${n1(y + h * 0.34)}L${n1(x2)} ${n1(y + h * 0.24)}Z`, V('kemik'), V('kemikkenar'), 0.8);
        else if (v.ad !== 'S5') s += yol(`M${n1(x2)} ${n1(y - h * 0.48)}Q${n1(x2 + W * 0.42)} ${n1(y)} ${n1(x2)} ${n1(y + h * 0.48)}Z`, V('kemik'), V('kemikkenar'), 0.8);
      });
      const q = kan(1);
      return s + yol(`M${n1(q.x - W * 0.3)} ${n1(q.y + 1)}Q${n1(q.x - W * 0.15)} ${n1(q.y + H * 0.02)} ${n1(q.x - W * 0.5)} ${n1(q.y + H * 0.045)}Q${n1(q.x - W * 0.62)} ${n1(q.y + H * 0.02)} ${n1(q.x - W * 0.3)} ${n1(q.y + 1)}Z`, V('kemik'), V('kemikkenar'), 0.8);
    };
    return { kan, serit, iz, ciz, W };
  };
  const tarama = (id, renk) => `<pattern id="${id}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="3" height="7" style="fill:${R(renk)}"/></pattern>`;

  /* ---- lomber omurun enine kesiti (arka yukarıda; (0,0) kanal ortası) ---- */
  const KANAL = 'M0 -52Q42 -26 45 12Q44 40 0 42Q-44 40 -45 12Q-42 -26 0 -52Z';
  const kesit = (dy, o = {}) => {
    const yari = (f) => [[11, -124, 11, -100], [14, -74, 14, -74], [34, -58, 56, -40], [78, -46, 80, -24], [104, -34, 120, -22], [126, -12, 114, -6], [84, 0, 64, 22], [66, 34, 70, 46], [98, 70, 88, 104], [72, 138, 0, 138]].map(([a, b, c, d]) => `Q${f * a} ${b} ${f * c} ${d}`).join('');
    let s = `<path fill-rule="evenodd" d="M0 -130${yari(1)}L0 138L0 -130ZM0 -130${yari(-1)}L0 138L0 -130Z" style="fill:${V('kemik')};stroke:none"/>`;
    s += yol(`M0 -130${yari(1)}`, 'none', V('kemikkenar'), 1.6) + yol(`M0 -130${yari(-1)}`, 'none', V('kemikkenar'), 1.6);
    for (let i = 0; i < 46; i++) { const a = rast(i) * TAU, r = Math.sqrt(rast(i + 200)); s += elp(74 * r * Math.cos(a), 92 + 38 * r * Math.sin(a), 2.6, 2, 'none', V('kemikkenar'), 0.6, 0.35); }
    s += yol(KANAL, V('yag'), V('kemikkenar'), 1.4);
    s += yagTane(26, -38, 38, (x) => [-46 + Math.abs(x) * 0.75, -18], V('banda'), 3, 0.7);
    if (o.ilac) s += `<clipPath id="${o.id}"><path d="${KANAL}"/></clipPath><g clip-path="url(#${o.id})">${o.ilac === 'dos' ? dik(-50, -55, 100, 100, 'clin', 'none', 0, 0, 0.8) : yol('M4 -60H60V50H14Q24 10 4 -60Z', 'clin', 'none', 0, 0.8)}</g>`;
    [-1, 1].forEach((f) => {
      const d = `M${f * 24} ${8 + dy}Q${f * 52} 8 ${f * 72} 18L${f * 112} 40`;
      if (o.kok) s += yol(d, 'none', V('sinirkenar'), 9) + yol(d, 'none', V('nervio'), 6.5) + (o.ilac === 'dos' || (o.ilac && f === 1) ? yol(`M${f * 46} 2Q${f * 62} 4 ${f * 88} 16M${f * 42} 22Q${f * 58} 22 ${f * 80} 34`, 'none', 'clin', 5, 0.85) : '');
      s += yol(`M${f * 43} -8Q${f * 34} -28 ${f * 3} -46`, 'none', V('sinirkenar'), 10) + yol(`M${f * 43} -8Q${f * 34} -28 ${f * 3} -46`, 'none', V('banda'), 7);
    });
    const ky = 6 + dy * 1.2;
    s += elp(0, 6 + dy, 31, 26, V('bos'), V('dura'), 2.4);
    if (o.kok) {
      for (let i = 0; i < 5; i++) for (let j = -2; j <= 2; j++)
        s += elp(j * 8 + (i % 2) * 3, ky - 14 + i * 7, 2.3, 2, V('nervio'), V('sinirkenar'), 0.7);
      return s;
    }
    s += elp(0, ky, 18, 13.5, V('nervio'), V('sinirkenar'), 1.4)
      + yol(`M0 ${n1(ky - 1.5)}Q-5 ${n1(ky - 3)} -8 ${n1(ky - 10)}Q-11 ${n1(ky - 4)} -7 ${n1(ky + 1)}Q-13 ${n1(ky + 5)} -8 ${n1(ky + 8)}Q-3 ${n1(ky + 7)} 0 ${n1(ky + 2)}Q3 ${n1(ky + 7)} 8 ${n1(ky + 8)}Q13 ${n1(ky + 5)} 7 ${n1(ky + 1)}Q11 ${n1(ky - 4)} 8 ${n1(ky - 10)}Q5 ${n1(ky - 3)} 0 ${n1(ky - 1.5)}Z`, V('sinirkenar'), 'none', 0, 0.75);
    for (let i = 0; i < 5; i++) s += [-1, 1].map((f) => elp(f * (19 + (i % 2) * 5), ky - 8 + i * 5, 2, 1.8, V('nervio'), V('sinirkenar'), 0.7)).join('');
    return s;
  };

  /* ================= 1. sakral hiatus ve yaş (ölçekli boyuna kesit) ================= */
  VIZ.kl36c_hiatus = (el) => SEKIL.sahne(el, {
    baslik: 'Corte longitudinal medio del sacro y su cambio con la edad', vb: [640, 376], vbDar: [360, 318],
    param: [{ id: 'yas', ad: 'Edad', min: 0, max: 12, adim: 1, deger: 1, birim: 'edad' }],
    ciz: (S, t, p) => {
      const m = S.dar ? 4.6 : 7, x0 = S.dar ? -51 : -65, sag = x0 + S.w / m, y0 = 74;
      const X = (x) => (x - x0) * m, Y = (y) => y0 + y * m;
      const kay = kes((p.yas - 1) / 5, 0, 1), es = kes((p.yas - 5) / 7, 0, 1), yag = kes((p.yas - 4) / 5, 0, 1);
      const eg = (x) => 4.5 * es * (((x + 25) / 35) ** 2 - 0.51);
      const P = (x, y) => [X(x), Y(y + eg(x))];
      const ust = (x) => 13.2 - 0.03 * Math.min(0, x) * -1 * 0.6, alt = (x) => 21 - Math.min(0, x) * 0.035;
      const ser = (a, b, fu, fa, n = 24) => { const U = [], L = []; for (let i = 0; i <= n; i++) { const x = ara(a, b, i / n); U.push(P(x, fu(x))); L.unshift(P(x, fa(x))); } return D(U.concat(L)) + 'Z'; };
      let s = `<clipPath id="kl36c-hi"><rect x="0" y="0" width="${S.w}" height="${S.h}"/></clipPath><g clip-path="url(#kl36c-hi)">` + dik(0, Y(0), S.w, 37 * m, V('bag')) + dik(0, Y(0), S.w, 9.5 * m, V('yag')) + dik(0, Y(0), S.w, 2 * m, V('piel')) + yol(`M0 ${Y(0)}H${S.w}`, 'none', V('kemikkenar'), 1.6) + yol(`M0 ${Y(2)}H${S.w}`, 'none', V('kemikkenar'), 0.8, 0.6);
      for (let i = 0; i < 46; i++) s += elp(X(ara(x0, sag, rast(i + 7))), Y(3 + 5.6 * rast(i + 77)), m * 0.85, m * 0.6, 'none', V('kemikkenar'), 0.6, 0.35);
      /* kanal, yağ, kese */
      const memb = ara(14, 7, es), agiz = (x) => ust(x) + Math.max(0, x) * ara(0.46, 0.62, es);
      s += yol(ser(x0, memb, (x) => agiz(x), alt), V('yag'), V('kemikkenar'), 0.8);
      s += yagTane(Math.round(ara(20, 95, yag)), Math.max(x0, -60), 5, (x) => [agiz(x) + 1 + eg(x), alt(x) - 0.6 + eg(x)], yag > 0.4 ? V('banda') : V('yag'), ara(0.55, 0.95, yag), ara(0.55, 1, yag)).replace(/<ellipse cx="([-\d.]+)" cy="([-\d.]+)" rx="([\d.]+)" ry="([\d.]+)"/g, (_, a, b, c, d) => `<ellipse cx="${n1(X(+a))}" cy="${n1(Y(+b))}" rx="${n1(c * m)}" ry="${n1(d * m)}"`);
      const kk = [], ka = []; for (let i = 0; i <= 14; i++) { const x = ara(x0 - 1, -32.4, i / 14); kk.push(P(x, 15.1)); ka.unshift(P(x, 20.2)); }
      const uc = P(-30, 17.6), uu = P(-30.1, 15.1), ua = P(-30.1, 20.2);
      s += yol(`${D(kk)}Q${n1(uu[0])} ${n1(uu[1])} ${n1(uc[0])} ${n1(uc[1])}Q${n1(ua[0])} ${n1(ua[1])} ${ka.map((q) => n1(q[0]) + ' ' + n1(q[1])).join('L')}Z`, V('bos'), V('dura'), 2);
      for (let i = 0; i < 4; i++) s += yol(D([P(x0, 16 + i), P(-44, 16.2 + i * 0.9), P(-33, 17 + i * 0.35)]), 'none', V('sinirkenar'), 1, 0.75);
      s += yol(D([P(-30, 17.6), P(-15, 18.6), P(5, 20), P(13, 20.6)]), 'none', V('dura'), 1.3, 0.75);
      /* ilaç yayılımı */
      const son = ara(x0 + 1, -15, yag); for (let i = 0; i < 26; i++) { const x = ara(-3, son, i / 25); s += elp(...P(x, ara(agiz(x) + 0.7, x < -29 ? 14.9 : 17.2, rast(i + 31))), m * 0.5, m * 0.5, 'clin', 'paper', 0.8); }
      /* cisimler S1–S5 ve arka arklar */
      const bos = ara(1.3, 0, kay);
      s += yol(ser(x0, 13.5, (x) => alt(x) + 0.6, (x) => ara(31.5, 27.5, kes((x + 40) / 54, 0, 1))), V('disk'), 'none', 0);
      for (let i = -1; i < 5; i++) {
        const a = -57 + i * 14 + bos, b = -43 + i * 14 - bos, k1 = a === a && a < x0 ? x0 - 1 : a; if (b < x0) continue;
        const al = (x) => ara(32, 28, kes((x + 40) / 54, 0, 1));
        s += yol(ser(k1, b, alt, al, 8), V('kemik'), V('kemikkenar'), kay > 0.95 ? 0.6 : 1.6);
        const q = P((Math.max(a, x0) + b) / 2, 27); if (i >= 0) s += S.t(q[0], q[1], 'S' + (i + 1), { a: 'middle', c: 'k b' });
      }
      for (let i = 0; i < 4; i++) {
        const a = Math.max(x0 - 1, -57 + i * 14 + ara(2.4, 0.2, kay)), b = -43 + i * 14 - ara(2.4, 0.2, kay) - (i === 3 ? 1 - ara(2.4, 0.2, kay) : 0); if (b < x0) continue;
        s += yol(ser(a, b, (x) => 12.9 - 3.6 * Math.sin(Math.PI * kes((x - a) / (b - a), 0.12, 0.88)), (x) => ust(x), 8), V('kemik'), V('kemikkenar'), 1.4);
      }
      /* membran, koksiks */
      const m1 = P(-0.4, ust(0) - 0.8), m2 = P(memb, agiz(memb) - 0.2);
      if (es > 0) s += yol(ser(memb, 14, (x) => agiz(memb) - 1.8, alt, 6), V('kemik'), V('kemikkenar'), 1.4);
      s += S.cizgi([m1, m2], { renk: V('sinirkenar'), w: m * 1.5 }) + S.cizgi([m1, m2], { renk: V('banda'), w: m * 1.05 });
      s += yol(`M${P(15, 20.8)}Q${P(21, 20)} ${P(sag - 1.5, 25)}Q${P(21, 28)} ${P(15, 27)}Z`.replace(/(\d),(\d)/g, '$1 $2'), V('kemik'), V('kemikkenar'), 1.4);
      /* iğne: 25 mm, ölçekli */
      const th = 43 * Math.PI / 180, ix = X(16), iy = Y(0), ux = X(16 - 25 * Math.cos(th)), uy = Y(25 * Math.sin(th));
      s += igne(ix + 17 * Math.cos(th), iy - 17 * Math.sin(th), ux, uy, S.dar ? 3 : 4);
      s += '</g>';
      /* cetveller */
      const cz = (a, b, yy) => S.ok([[X(a), yy], [X(b), yy]], { renk: 'ink', w: 1.5, cift: true });
      const yb = Y(33.5) + 6;
      s += yol(`M${X(-30)} ${uc[1] + 4}V${yb + 4}M${X(0)} ${m1[1] + 4}V${yb + 4}`, 'none', 'ink', 1, 0.6, 'stroke-dasharray:3 3') + cz(-30, 0, yb);
      s += hale(S.t(X(-15), yb + 19, '≈30 mm (13,6–54,7)', { a: 'middle', c: 'k b' }));
      if (p.yas >= 1 && p.yas <= 7) { const cx = X(x0) + (S.dar ? 10 : 16); s += S.ok([[cx, Y(0)], [cx, Y(21 + eg(x0 + 2))]], { renk: 'basic', w: 2, cift: true }) + hale(S.t(6, 20, 'Piel–pared anterior: 21 mm (10–39)', { c: 'k b' })); }
      s += etk(S, X(S.dar ? -42 : -46), 52, 'Saco dural', [...P(S.dar ? -40 : -44, 17.5)]) + etk(S, X(-18), 52, 'Grasa epidural', [...P(-17, 16)]);
      s += etk(S, X(S.dar ? 4 : 2), S.dar ? 40 : 32, 'Hiato sacro', [...P(2.2, 16)]);
      s += etk(S, S.w - 6, yb + 19, S.dar ? ['Membrana', 'sacrococcígea'] : 'Membrana sacrococcígea', [...[m1[0] * 0.25 + m2[0] * 0.75, m1[1] * 0.25 + m2[1] * 0.75], S.dar ? -60 : -80, -12], 'end');
      s += hale(S.t(X(20.5), Y(26.6), 'Cóccix', { a: 'middle', c: 'k' })) + hale(S.t(S.w - 6, Y(0) - (S.dar ? 46 : 52), 'Aguja 25 mm', { a: 'end', c: 'k b', renk: 'clin' }));
      if (p.yas > 7) s += S.rozet(S.dar ? 126 : 130, S.h - 14, 'Fracaso sobre todo en >7 años', { dolgu: 'warn-soft', renk: 'warn' });
      return s;
    },
    metin: (p) => `<b>${p.yas} años.</b> ` + (p.yas <= 1 ? 'Las cinco vértebras sacras se distinguen por separado; la grasa es fluida y el fármaco se distribuye a gran distancia.' : p.yas <= 6 ? 'Con la carga de la bipedestación se fusionan los centros de osificación; el hiato aún es favorable.' : 'El eje del sacro cambia, el hiato es difícil de encontrar y puede cerrarse; la grasa densa reduce la extensión. Tasa global de fracaso (total o parcial): 3–11%.') + ' 30 mm es la distancia del vértice del hiato al saco dural (10 meses–18 años).' + k8(824)
  });

  /* ================= 2. kaudal: resim ================= */
  VIZ.kl36c_kaudal = (el) => SEKIL.cizim(el, {
    baslik: 'Referencias del bloqueo caudal y las dos posiciones de la aguja',
    giris: `Dirección cefálica a la izquierda y caudal a la derecha. En el segundo dibujo, las posiciones sucesivas de la misma aguja se muestran por separado. Se cambia de dirección en una sola punción.${k8('824–825')}`,
    gorunumler: [
      { ad: 'Referencias', resim: '../img/klinik/36c-kaudal-nirengi.webp', en: 1024, boy: 1024, noktalar: [
        { x: 375, y: 313, ad: 'Espina ilíaca posterosuperior (superior)', metin: `Se supone que las dos prominencias y el hiato forman un triángulo equilátero.${k8(825)}` },
        { x: 375, y: 708, ad: 'Espina ilíaca posterosuperior (inferior)', metin: `Si la palpación no basta, este triángulo no ayuda a encontrar el hiato.${k8(824)}` },
        { x: 231, y: 510, ad: 'Línea de las espinosas', metin: `Siga esta línea con la mano hasta el nivel de la articulación sacrococcígea.${k8(824)}` },
        { x: 806, y: 450, ad: 'Cuerno sacro', metin: `Los dos cuernos limitan el hiato a cada lado.${k8(824)}` },
        { x: 814, y: 512, ad: 'Hiato sacro', metin: `La abertura en V se debe a la falta de fusión del arco de S5 y, con frecuencia, de S4; la membrana sacrococcígea la cubre.${k8(824)}` }
      ] },
      { ad: 'Dirección de la aguja', resim: '../img/klinik/36c-kaudal-igne.webp', en: 1024, boy: 1024, kirp: [114, 176, 884, 656], noktalar: [
        { x: 676, y: 450, ad: 'Primera posición', metin: `En la primera posición la aguja es perpendicular a la piel. La línea tenue solo indica la dirección.${k8(825)}` },
        { x: 741, y: 638, ad: 'Membrana sacrococcígea', metin: `Al perforar la membrana se cambia la dirección.${k8(825)}` },
        { x: 637, y: 625, ad: 'Segunda posición', metin: `La aguja se orienta en sentido cefálico.${k8(825)}` },
        { x: 361, y: 657, ad: 'Extremo del saco dural', metin: `Su distancia al vértice del hiato es de 30 mm de media entre los 10 meses y los 18 años (13,6–54,7 mm). Inyectar el fármaco tras perforar la duramadre puede causar colapso circulatorio o apnea.${k8(824)}` },
        { x: 480, y: 661, ad: 'Grasa epidural', metin: `En el lactante es fluida; con la edad se densifica y la extensión disminuye.${k8(824)}` }
      ] }
    ]
  });

  /* ================= 3. ultrason: enine ve boyuna ================= */
  const BENEK = (() => { let s = ''; for (let i = 0; i < 420; i++) s += `<ellipse cx="${n1(480 * rast(i))}" cy="${n1(294 * rast(i + 500))}" rx="${n1(2 + 5 * rast(i + 900))}" ry="1.3" style="fill:${V('us2')};opacity:${n1(0.05 + 0.1 * rast(i + 1300) + 0.15)}"/>`; return s; })();
  const parlak = (d, w = 4, o = 1) => yol(d, 'none', V('us2'), w * 3, 0.16 * o) + yol(d, 'none', V('us2'), w * 1.7, 0.4 * o) + yol(d, 'none', V('isik'), w * 0.75, o);
  const girdap = (cx, cy, a, b, t, n = 22) => { let s = ''; for (let i = 0; i < n; i++) { const h = (i % 3 ? 1 : -1) * (1.6 + rast(i) * 1.6), f = rast(i + 9) * TAU + t * h, r = 0.25 + 0.7 * rast(i + 40); s += elp(cx + a * r * Math.cos(f), cy + b * r * Math.sin(f), 2.6, 1.8, V('isik'), 'none', 0, 0.85); } return s; };
  VIZ.kl36c_us = (el) => ikili(el, { ad: 'Inyección', liste: [{ d: 'once', ad: 'Antes de puncionar' }, { d: 'enj', ad: 'Inyección' }] }, (d) => ({
    baslik: 'Imágenes ecográficas transversal y longitudinal del hiato sacro', vb: [640, 326], vbDar: [360, 366], hareket: true, sure: 10,
    secenek: { id: 'duzlem', ad: 'Plano', liste: [{ d: 'en', ad: 'Transversal' }, { d: 'boy', ad: 'Longitudinal' }] },
    ciz: (S, t, p) => {
      const en = p.duzlem === 'en', inj = d.v === 'enj', g = inj ? kes(t / 3, 0, 1) : 0;
      const gx = S.dar ? 6 : 152, gy = S.dar ? 112 : 16, k = S.dar ? 0.725 : 1, kw = 480 * k, kh = (S.dar ? 336 : 294) * k;
      const M = (x, y) => [gx + x * k, gy + y * k];
      let u = dik(0, 0, 480, 340, 'black') + BENEK + (S.dar ? dik(0, 290, 480, 50, 'black', 'none', 0, 0, 0.9) : '');
      u += parlak('M0 9Q240 15 480 9', 4) + parlak('M0 24Q240 30 480 24', 1.5, 0.6);
      if (en) {
        const kalk = 16 * g;
        [140, 340].forEach((x) => { u += yol(`M${x - 36} 112Q${x - 24} 78 ${x} 78Q${x + 24} 78 ${x + 36} 112L${x + 52} 340H${x - 52}Z`, 'black', 'none', 0, 0.94) + parlak(`M${x - 36} 112Q${x - 24} 78 ${x} 78Q${x + 24} 78 ${x + 36} 112`, 6); });
        const bd = `M172 ${100 - kalk * 0.4}Q240 ${88 - kalk * 1.6} 308 ${100 - kalk * 0.4}`;
        u += yol(`${bd}L314 158Q240 168 166 158Z`, 'black', 'none', 0, 0.96);
        if (inj) u += `<clipPath id="kl36c-us-c1"><path d="${bd}L314 158Q240 168 166 158Z"/></clipPath><g clip-path="url(#kl36c-us-c1)">${girdap(240, 128 - kalk / 2, 66, 30 + kalk / 2, t)}</g>`;
        u += parlak(bd, 5) + parlak('M160 158Q240 170 320 158', 5) + yol('M166 172Q240 182 314 172L324 340H156Z', 'black', 'none', 0, 0.8);
      } else {
        const in_ = 26 * g;
        const pd = (x) => 112 + in_ * Math.sin(Math.PI * kes((x + 40) / 250, 0, 1)), PD = []; for (let x = 0; x <= 150; x += 10) PD.push([x, x < 130 ? pd(x) : ara(pd(130), 148, ((x - 130) / 20) ** 2)]);
        const AD = [[150, 148], [143, 168], [120, 174], [0, 174]];
        u += yol('M0 88H235L252 84L430 150L440 206H0Z', 'black', 'none', 0, 0.75);
        [[14, 80], [90, 156], [166, 236]].forEach(([a, b]) => { u += parlak(`M${a} 80Q${(a + b) / 2} 58 ${b} 80`, 5, 0.9); });
        u += yol(D(PD) + AD.map((q) => `L${q[0]} ${q[1]}`).join('') + 'Z', 'black', 'none', 0, 0.9);
        for (let i = 0; i < 5; i++) u += yol(`M0 ${134 + i * 8 + in_ * 0.3}Q80 ${138 + i * 6 + in_ * 0.35} 142 ${150 + i * 2}`, 'none', V('us2'), 1.2, 0.6);
        u += yol('M150 150Q280 172 420 196', 'none', V('us2'), 1.4, 0.6);
        u += parlak(D(PD), 2.6) + parlak(D(AD), 2.6);
        if (inj) { for (let i = 0; i < 34; i++) { const x = 270 - ((rast(i) * 250 + t * 26 * (0.6 + rast(i + 5))) % 250) * g; const yu = x > 240 ? 108 : 90; u += elp(x, ara(yu, x < 150 ? pd(x) - 5 : 158, rast(i + 60)) + 2 * Math.sin(t * 4 + i), 2.6, 1.8, V('isik'), 'none', 0, 0.8 * g); } }
        [[8, 92], [100, 186], [194, 280], [288, 366], [374, 440]].forEach(([a, b], i) => { u += yol(`M${a} ${212 + i}H${b}L${b} 340H${a}Z`, 'black', 'none', 0, 0.75) + parlak(`M${a} ${208 + i}Q${(a + b) / 2} ${216 + i} ${b} ${208 + i}`, 4.5); });
        u += yol('M244 74L436 140', 'none', V('us2'), 30, 0.18) + yol('M244 74L436 140', 'none', V('us2'), 17, 0.75) + yol('M246 71L434 135M246 78L434 143', 'none', V('isik'), 2, 0.8);
        if (inj) u += yol('M452 8L268 118', 'none', 'black', 9, 0.7) + parlak('M452 8L268 118', 3.4) + yol('M440 40L280 136M434 56L290 142', 'none', V('us2'), 1.4, 0.35);
      }
      let s = dik(gx - 5, gy - 5, kw + 10, kh + 10, V('govde'), 'ink', 10, 1.4) + `<clipPath id="kl36c-us-c"><rect width="480" height="${n1(kh / k)}" rx="6"/></clipPath><g transform="translate(${gx} ${gy}) scale(${k})"><g clip-path="url(#kl36c-us-c)">${u}</g></g>`;
      const e = (x, y, yz, o = {}) => { const [a, b] = M(x, y); return isik(S.t(a, b, yz, { a: o.a || 'middle', c: o.c || 'k' })); };
      if (en) {
        s += e(240, 60, 'Membrana sacrococcígea') + e(S.dar ? 70 : 76, 66, S.dar ? ['Cuerno', 'sacro'] : 'Cuerno sacro') + e(S.dar ? 412 : 404, 66, S.dar ? ['Cuerno', 'sacro'] : 'Cuerno sacro') + (inj ? '' : e(240, 136, 'Hiato sacro', { c: 'k b' })) + e(240, 208, ['Borde posterior de la cara', 'pélvica del sacro']);
        if (inj) s += e(240, S.dar ? 290 : 270, 'El espacio se expande, turbulencia');
      } else {
        s += e(398, S.dar ? 176 : 168, 'Membrana', { c: 'k b' }) + e(26, 106, 'PD', { c: 'k b' }) + e(26, 196, 'AD', { c: 'k b' }) + e(S.dar ? 225 : 215, inj ? 190 : 136, 'Espacio epidural') + e(240, 246, 'Sacro') + e(10, 52, '← Cabeza', { a: 'start' }) + (inj ? e(S.dar ? 372 : 386, 38, 'Aguja', { a: 'end', c: 'k b' }) : '');
        if (inj && g > 0.6) { const [a, b] = M(S.dar ? 360 : 372, S.dar ? 300 : 268); s += S.rozet(a, b, 'Signo de éxito', { dolgu: 'ok-soft', renk: 'ok' }); }
      }
      /* prob konumu: sakrumun arkadan görünüşü */
      const ik = yol('M-44 -38Q0 -50 44 -38Q46 -14 30 10Q18 34 8 42H-8Q-18 34 -30 10Q-46 -14 -44 -38Z', V('kemik'), V('kemikkenar'), 1.5)
        + [-24, -8, 8].map((y, i) => yol(`M-4 ${y - 5}Q0 ${y - 9} 4 ${y - 5}V${y + 5}Q0 ${y + 8} -4 ${y + 5}Z`, V('kemik'), V('kemikkenar'), 1.2) + [-1, 1].map((f) => elp(f * (21 - i * 4), y, 3.6, 3, V('kemikkenar'), 'none', 0, 0.8)).join('')).join('')
        + yol('M-7 40Q-9 26 0 21Q9 26 7 40Z', V('yag'), V('kemikkenar'), 1.2) + elp(-9, 33, 3.4, 6, V('kemik'), V('kemikkenar'), 1.2) + elp(9, 33, 3.4, 6, V('kemik'), V('kemikkenar'), 1.2) + yol('M-6 45H6L3 60Q0 64 -3 60Z', V('kemik'), V('kemikkenar'), 1.2)
        + `<g transform="translate(0 30) rotate(${en ? 0 : 90})">${dik(-26, -7, 52, 14, 'accent', 'ink', 6, 1.4, 0.8)}</g>`;
      s += S.dar ? gr(62, 50, ik, 0.82) + S.t(124, 46, 'Pos. de la sonda', { c: 'k b' }) + S.t(124, 66, en ? 'entre los cuernos, transversal' : 'línea media, longitudinal', { c: 'k' }) : gr(72, 96, ik, 1.15) + S.t(72, 196, 'Pos. de la sonda', { a: 'middle', c: 'k b' }) + S.t(72, 216, en ? ['entre los cuernos,', 'transversal'] : ['línea media,', 'longitudinal'], { a: 'middle', c: 'k' });
      return s;
    },
    metin: (p) => p.duzlem === 'en'
      ? `<b>Transversal.</b> El hiato queda entre dos líneas brillantes: arriba, la membrana sacrococcígea; abajo, el sacro.${k8(823)}${d.v === 'enj' ? ` Durante la inyección el espacio caudal se expande y se ve turbulencia local.${k8(824)}` : ''}`
      : `<b>Longitudinal.</b> La membrana es una banda gruesa y brillante inclinada hacia caudal; la aguja se ve mejor en este plano.${k8(824)} PD: duramadre posterior, AD: duramadre anterior.${k8(826)}${d.v === 'enj' ? ` El desplazamiento de la duramadre durante la dosis de prueba con suero salino indicó el éxito con una sensibilidad del 96,5% y una especificidad del 100%.${k8(825)}` : ''}`
  }));

  /* ================= 4. kaudal hacim ve düzey ================= */
  const serit22 = (x, oy, H, w, renkFn) => SEV.map((v, i) => { const [f, o] = renkFn(v, i); return dik(x, oy + v.u1 * H, w, (v.u2 - v.u1) * H - 1, 'paper', 'line', 1.5, 0.8) + (f ? dik(x, oy + v.u1 * H, w, (v.u2 - v.u1) * H - 1, f, 'none', 1.5, 0, o) : ''); }).join('');
  const idx = (ad) => SEV.findIndex((v) => v.ad === ad);
  VIZ.kl36c_volum = (el) => SEKIL.sahne(el, {
    baslik: 'Volumen caudal y límite superior del bloqueo sensitivo', vb: [640, 452], vbDar: [360, 452],
    secenek: { id: 'rejim', ad: 'Pauta', liste: [{ d: 'arm', ad: 'Armitage' }, { d: 'hong', ad: 'Hong: dos pautas' }] },
    param: [{ id: 'v', ad: 'Volumen', min: 0.5, max: 1.5, adim: 0.25, deger: 1, birim: 'mL/kg' }],
    ciz: (S, t, p) => {
      el.classList.toggle('kl36c-hong', p.rejim === 'hong');
      let s = `<defs>${tarama('kl36c-tr1', 'clin')}${tarama('kl36c-tr2', 'crit')}</defs>`;
      if (p.rejim === 'arm') {
        const ox = S.dar ? 66 : 190, oy = 22, H = 350, O = omurga(ox, oy, H), sx = ox + 92, b = p.v === 0.75, yok = p.v === 1.5 || b;
        const ust = p.v <= 0.75 ? 'S1' : p.v === 1 ? 'L1' : 'T6', iu = idx(ust);
        const ilac = yok ? '' : yol(O.serit(sevU(ust), 0.985, 0, 1), 'clin', 'none', 0, 0.9) + (p.v === 1.25 ? yol(O.serit(sevU('T1'), sevU('T4'), 0, 1), 'url(#kl36c-tr2)', 'none', 0) : '');
        s += O.ciz(ilac);
        ['T1', 'T4', 'T6', 'T10', 'L1', 'L5', 'S1', 'S5'].forEach((a) => { const v = SEV[idx(a)]; s += S.t(S.dar ? 40 : ox - 34, oy + v.u * H + 5, a, { a: 'end', c: 'k' + (a === ust && !yok ? ' b' : ' m') }); });
        s += serit22(sx, oy, H, 26, (v, i) => yok ? [null, 0] : i >= iu ? ['clin', 0.85] : p.v === 1.25 && i < idx('T4') ? ['url(#kl36c-tr2)', 0.8] : [null, 0]);
        s += S.t(sx + 13, 14, 'Bloqueo sensitivo', { a: 'middle', c: 'k b' });
        const bx = sx + 34, par = (a, z, yz, c = 'k') => { const y1 = oy + sevU(a) * H + 3, y2 = oy + SEV[idx(z)].u2 * H - 4; return yol(`M${bx} ${y1}Q${bx + 8} ${y1} ${bx + 8} ${y1 + 8}V${y2 - 8}Q${bx + 8} ${y2} ${bx} ${y2}`, 'none', 'muted', 1.4) + S.t(bx + 16, (y1 + y2) / 2 + (Array.isArray(yz) ? -3 : 5), yz, { c }); };
        s += par('S1', 'S5', S.dar ? ['Dermatomas', 'sacros'] : 'Dermatomas sacros', iu <= idx('S1') && !yok ? 'k b' : 'k m') + par('L1', 'L5', S.dar ? ['Dermatomas', 'lumbares'] : 'Dermatomas lumbares', iu <= idx('L1') && !yok ? 'k b' : 'k m');
        s += par('T6', 'T12', p.v === 1.25 ? ['Al menos hasta', 'el tórax medio'] : 'Torácico', p.v === 1.25 ? 'k b' : 'k m');
        if (p.v === 1.25) s += par('T1', 'T3', ['Puede superar', 'T4 (extensión excesiva)']);
        if (yok) s += S.t(bx + 4, oy + 40, b ? ['0,75 mL/kg', 'fuera del esquema'] : ['1,5 mL/kg', 'fuera del esquema →', 'Véase Hong'], { c: 'k b', renk: 'warn' });
        const yl = oy + sevU('L1') * H; s += S.cizgi([[ox - 26, yl], [S.w - 8, yl]], { renk: 'warn', w: 2, kesik: true }) + hale(S.t(S.w - 8, yl - 7, S.dar ? '1 mL/kg: límite preferido' : '1 mL/kg: límite superior preferido', { a: 'end', c: 'k b', renk: 'warn' }));
        const q = O.kan(0.985), ex = ox + 78, ey = 424;
        s += yol(`M${n1(q.x + q.c * 0.85)} ${n1(q.y - 4)}Q${ex - 34} ${ey - 4} ${ex} ${ey}`, 'none', V('metalkenar'), 5) + yol(`M${n1(q.x + q.c * 0.85)} ${n1(q.y - 4)}Q${ex - 34} ${ey - 4} ${ex} ${ey}`, 'none', yok ? V('cam') : 'clin', 2.6);
        s += enjektor(ex, ey, S.dar ? 108 : 190, 30, p.v / 1.5) + hale(S.t(ex + (S.dar ? 64 : 106), ey + 5, tr(p.v, 2) + ' mL/kg', { a: 'middle', c: 'b' }));
        return s;
      }
      const H = 250, oy = 46, yar = S.w / 2, bas = S.dar ? 26 : 100;
      [['0,15% · 1,5 mL/kg', 'T6', 'T3', 'T11'], ['0,225% · 1 mL/kg', 'T11', 'T8', 'L2']].forEach(([ad, o, yu, al], j) => {
        const ox = bas + j * yar, O = omurga(ox, oy, H), rx = ox + 58, Y = (a) => oy + SEV[idx(a)].u * H;
        s += O.ciz(yol(O.serit(sevU(yu), sevU(o), 0, 1), 'clin', 'none', 0, 0.35) + yol(O.serit(sevU(o), 0.985, 0, 1), 'clin', 'none', 0, 0.9));
        s += serit22(rx, oy, H, 20, (v, i) => i >= idx(o) ? ['clin', 0.85] : i >= idx(yu) ? ['clin', 0.35] : [null, 0]);
        s += S.t(j * yar + (S.dar ? 88 : 152), 20, ad, { a: 'middle', c: 'k b' });
        const xx = rx + 28; s += S.ok([[xx, Y(yu)], [xx, Y(al)]], { renk: 'clin', w: 2, cift: true }) + S.cizgi([[rx - 4, oy + sevU(o) * H], [xx + 8, oy + sevU(o) * H]], { w: 2.4 });
        s += S.t(xx + 12, oy + sevU(o) * H + 6, o, { c: 'b' }) + S.t(xx + 8, Y(yu) - 2, yu, { c: 'k m' }) + S.t(xx + 8, Y(al) + 14, al, { c: 'k m' });
      });
      const x1 = S.dar ? 12 : 60, x2 = S.w - (S.dar ? 14 : 60), X = (v) => x1 + (x2 - x1) * v / 600;
      s += S.t(x1, 338, 'Tiempo hasta necesitar el primer analgésico (min)', { c: 'k b' });
      [[554.5, '1,5 mL/kg: 554,5 min', 0.9], [363, '1 mL/kg: 363 min', 0.55]].forEach(([v, yz, o], i) => { s += dik(x1, 350 + i * 32, X(v) - x1, 25, 'clin', 'ink', 4, 1, o) + hale(S.t(x1 + 10, 368 + i * 32, yz, { c: 'k b' })); });
      s += yol(`M${x1} 416H${x2}` + [0, 200, 400, 600].map((v) => `M${n1(X(v))} 416v6`).join(''), 'none', 'muted', 1.4) + [0, 200, 400, 600].map((v) => S.t(X(v), 437, v, { a: v === 0 ? 'start' : v === 600 ? 'end' : 'middle', c: 'k m' })).join('');
      return s;
    },
    metin: (p) => (p.rejim === 'hong' ? '<b>Hong.</b> A los dos grupos se les dio ropivacaína 2,25 mg/kg. Con mayor volumen y menor concentración, el bloqueo alcanzó un nivel más alto (T6, intervalo T3–T11) y se tardó más en necesitar el primer analgésico. Es una pauta de investigación; supera el límite preferido de 1 mL/kg.'
      : p.v === 0.5 ? '<b>0,5 mL/kg:</b> todos los dermatomas sacros.' : p.v === 0.75 ? '<b>0,75 mL/kg:</b> el esquema no da valor para este volumen.' : p.v === 1 ? '<b>1 mL/kg:</b> todos los dermatomas sacros y lumbares. Deténgase aquí la mayoría de las veces.' : p.v === 1.25 ? '<b>1,25 mL/kg:</b> el límite superior es al menos el tórax medio; puede haber extensión excesiva por encima de T4. Por eso se prefiere no superar 1 mL/kg.' : '<b>1,5 mL/kg</b> no figura en el esquema de Armitage; vea el resultado con baja concentración en la opción «Hong».') + k8(825)
  });

  /* ================= 5. pozisyon ve kord ================= */
  const pozSimge = (otur) => {
    const n = 9; let s = '';
    for (let i = 0; i < n; i++) { const f = -1.02 + i * 2.04 / (n - 1), x = 46 * Math.cos(f) - 30, y = 46 * Math.sin(f); s += gr(x, y, dik(-7, -4, 12, 8, V('kemik'), V('kemikkenar'), 2, 1) + dik(6, -1.8, 8, 3.6, V('kemik'), V('kemikkenar'), 1.4, 0.9), 1, 1, f * 180 / Math.PI); }
    s += yol('M-18 40Q-2 34 2 46Q0 60 -16 60Q-30 56 -18 40Z', V('kemik'), V('kemikkenar'), 1.2);
    return otur ? gr(0, -4, s, 0.82) + dik(-44, 46, 84, 8, V('govde'), 'ink', 3, 1.2) : gr(0, -2, s, 0.82, 1, -90) + dik(-52, 26, 104, 8, V('govde'), 'ink', 3, 1.2);
  };
  const belArka = (S, ust, bant) => {
    let s = '';
    [-1, 1].forEach((f) => { s += yol(`M${f * 34} 70Q${f * 46} ${ust + 18} ${f * 84} ${ust}Q${f * 128} ${ust - 2} ${f * 146} ${ust + 40}Q${f * 150} ${ust + 74} ${f * 118} 104Q${f * 92} 128 ${f * 66} 126Q${f * 40} 104 ${f * 34} 70Z`, V('kemik'), V('kemikkenar'), 1.6) + yol(`M${f * 56} ${ust + 30}Q${f * 88} ${ust + 12} ${f * 130} ${ust + 34}`, 'none', V('kemikkenar'), 1, 0.45); });
    s += yol('M-42 34Q0 24 42 34Q44 70 24 104Q10 130 0 138Q-10 130 -24 104Q-44 70 -42 34Z', V('kemik'), V('kemikkenar'), 1.6) + [62, 82, 100].map((y, i) => [-1, 1].map((f) => elp(f * (21 - i * 4), y, 3.6, 3, V('kemikkenar'), 'none', 0, 0.7)).join('')).join('');
    [[-82, 'L3'], [-42, 'L4'], [-2, 'L5']].forEach(([y, ad]) => {
      s += yol(`M0 ${y - 17}Q14 ${y - 12} 22 ${y - 10}L58 ${y - 10}Q64 ${y - 4} 56 ${y - 1}L26 ${y + 3}Q28 ${y + 15} 19 ${y + 17}Q12 ${y + 10} 0 ${y + 10}Q-12 ${y + 10} -19 ${y + 17}Q-28 ${y + 15} -26 ${y + 3}L-56 ${y - 1}Q-64 ${y - 4} -58 ${y - 10}L-22 ${y - 10}Q-14 ${y - 12} 0 ${y - 17}Z`, V('kemik'), V('kemikkenar'), 1.4) + yol(`M-5 ${y - 9}Q0 ${y - 13} 5 ${y - 9}L6 ${y + 14}Q0 ${y + 20} -6 ${y + 14}Z`, V('kemik'), V('kemikkenar'), 1.6) + S.t(72, y, ad, { c: 'k m' });
    });
    s += yol('M-5 38Q0 34 5 38L5 54Q0 59 -5 54Z', V('kemik'), V('kemikkenar'), 1.6) + hale(S.t(13, 54, 'S1', { c: 'k m' }));
    if (bant) s += dik(-150, ust - 22, 300, 44, 'warn', 'none', 4, 0, 0.25);
    return s + S.cizgi([[-156, ust], [156, ust]], { renk: 'clin', w: 2.6, kesik: true });
  };
  VIZ.kl36c_kord = (el) => {
    el.classList.add('kl36c-gizli');
    let bas = -13, hed = -13, sim = -13;
    return ikili(el, { ad: 'Edad', liste: [{ d: 'inf', ad: 'Hasta 1 año' }, { d: 'buy', ad: 'Niño mayor' }] }, (d) => ({
      baslik: 'Efecto de la posición sobre la médula y la línea de Tuffier', vb: [640, 366], vbDar: [360, 662], hareket: true,
      secenek: { id: 'poz', ad: 'Posición', liste: [{ d: 'o', ad: 'Sentado' }, { d: 'y', ad: 'Lateral, flexionado' }] },
      ciz: (S, t, p) => {
        const otur = p.poz === 'o', h = otur ? -13 : 8; if (h !== hed) { bas = sim; hed = h; }
        const u = kes(t / 0.4, 0, 1); sim = ara(bas, hed, u * u * (3 - 2 * u)); if (u >= 1) bas = hed;
        const cx = S.dar ? 150 : 152, cy = S.dar ? 168 : 178, r = otur ? 'warn' : 'ok', k = 1.1;
        let s = gr(cx, cy, kesit(sim), k);
        const y1 = cy - 42 * k, y2 = cy + (6 + sim - 26) * k;
        s += S.cizgi([[cx, y1], [cx, y2]], { renk: r, w: 5 }) + S.cizgi([[cx - 10, y1], [cx + 10, y1]], { renk: r, w: 2.5 }) + S.cizgi([[cx - 10, y2], [cx + 10, y2]], { renk: r, w: 2.5 });
        const ex = S.dar ? 354 : 312;
        s += etk(S, ex, 30, ['Espacio epidural', otur ? 'se estrecha' : 'se ensancha'], [cx + 4, (y1 + y2) / 2, -60, 22], 'end') + etk(S, 6, 60, ['Ligamento', 'amarillo'], [cx - 26 * k, cy - 30 * k, 48, 20], 'start');
        s += etk(S, ex, cy + 108, 'Médula', [cx + 10, cy + (8 + sim * 1.2) * k, -50, -13], 'end') + etk(S, 6, cy + 108, 'Duramadre', [cx - 26 * k, cy + (18 + sim) * k, 16, -13], 'start');
        s += hale(S.t(cx, cy + 102 * k, 'Cuerpo vertebral', { a: 'middle', c: 'k' })) + S.t(cx, 16, 'Posterior', { a: 'middle', c: 'k m' });
        const bx = S.dar ? 180 : 478, by = S.dar ? 514 : 200, inf = d.v === 'inf', tuf = inf ? 27 : -20;
        s += gr(bx, by, belArka(S, tuf, !otur), S.dar ? 1.02 : 1);
        s += S.t(S.dar ? 180 : 478, S.dar ? 374 : 20, 'Lumbar, por detrás', { a: 'middle', c: 'k b' });
        s += hale(S.t(bx - 156, by + tuf - 30, 'Línea de Tuffier', { c: 'k', renk: 'clin' })) + S.rozet(bx + 122, by + tuf - 34, inf ? 'L5–S1' : 'L4–L5', { dolgu: 'clin-soft', renk: 'clin' });
        if (!otur) s += S.t(bx, S.dar ? 396 : 42, 'La flexión modifica el nivel en el 58,3% de los pacientes', { a: 'middle', c: 'k b', renk: 'warn' });
        s += gr(S.dar ? 316 : 292, S.dar ? 94 : 330, pozSimge(otur), 0.72);
        return s;
      },
      metin: (p) => (p.poz === 'o' ? '<b>Sentado.</b> La médula se desplaza hacia atrás y se acerca a los arcos vertebrales; reconocer el espacio epidural resulta más difícil.' : '<b>Lateral, flexionado.</b> La médula se aleja del ligamento amarillo y el espacio epidural se ensancha; es la posición preferida para el catéter.') + (d.v === 'inf' ? ' Hasta 1 año de edad, la línea de Tuffier pasa por L5–S1.' : ' En el niño mayor y en el adulto, la línea de Tuffier pasa por L4–L5.') + k8(826)
    }));
  };

  /* ================= 6. karar ağacı ================= */
  const AG = { 1: { e: 3, h: 2 }, 2: { e: 'kau', h: 'lom' }, 3: { e: 4, h: 'lka' }, 4: { e: 'tor', h: 'uzu' } };
  const SORU = { 1: ['¿Se necesita', 'catéter?'], 2: ['¿Lactante', 'o niño', 'pequeño?'], 3: ['¿Hay que bloquear', 'un dermatoma', 'torácico alto?'], 4: ['¿Experiencia', 'en epidural', 'torácica?'] };
  const SON = {
    kau: { ad: ['Caudal,', 'inyección única'], dar: ['Caudal,', 'dosis única'], r: 'ok', g: 0.97, m: 'Cuando se planea una dosis única en cirugía infraumbilical, en el lactante y el niño pequeño la vía más habitual es la caudal.' },
    lom: { ad: ['Epidural', 'lumbar'], r: 'ok', g: 0.683, m: 'En el paciente mayor se usa la vía lumbar.' },
    lka: { ad: ['Catéter', 'lumbar'], r: 'ok', g: 0.683, k: 0.56, m: 'Si se piensa en un catéter, a cualquier edad se prefiere la vía lumbar: se reduce el riesgo, aunque raro, de contaminación por la proximidad del ano.' },
    tor: { ad: ['Epidural', 'torácica'], r: 'ok', g: 0.32, k: 0.24, m: 'Es la vía más fiable para un nivel torácico alto; exige experiencia porque puede haber lesión medular.' },
    uzu: { ad: ['Catéter largo', 'por vía caudal'], r: 'warn', g: 0.97, k: 0.24, m: 'Si no hay experiencia en epidural torácica en el lactante, algunos autores proponen esta vía. El avance largo desde la vía caudal también exige experiencia. Incluso en manos expertas, casi el 30% de los catéteres acaban en un lugar equivocado: compruebe la posición de la punta.' }
  };
  const miniOmurga = (kod, aktif) => {
    const o = SON[kod], H = 112, O = omurga(0, 0, H), q = O.kan(o.g), px = q.x + q.c * 0.85;
    let s = O.ciz();
    if (o.k) { const P = O.iz(o.g, o.k, 0.85, 40); s += yol(D(P), 'none', 'paper', 4.2) + yol(D(P), 'none', o.r === 'warn' ? 'warn' : 'clin', 2.6) + elp(P[40][0], P[40][1], 3, 3, o.r === 'warn' ? 'warn' : 'clin', 'ink', 0.8); }
    const dy = o.g > 0.9 ? 3 : kod === 'tor' ? 20 : 4;
    s += `<g transform="translate(${n1(px + 34)} ${n1(q.y + dy)})"><g transform="rotate(${n1(Math.atan2(-dy, -34) * 180 / Math.PI)})">${dik(0, -1, Math.hypot(34, dy), 2, V('metal'), V('metalkenar'), 0.6, 0.7) + dik(-9, -4, 10, 8, 'clin', 'ink', 1.5, 0.8)}</g></g>`;
    if (kod === 'kau' || kod === 'lom') s += yol(O.serit(kod === 'kau' ? 0.8 : 0.5, kod === 'kau' ? 0.97 : 0.8, 0.72, 1), 'clin', 'none', 0, 0.9);
    return s;
  };
  VIZ.kl36c_secim = (el) => {
    let cev = [], sessiz = false;
    const iz = () => { const g = [1]; cev.forEach((c) => g.push(AG[g[g.length - 1]][c])); return g; };
    const simdi = () => { const g = iz(); return g[g.length - 1]; };
    el.addEventListener('click', (e) => {
      if (sessiz) return;
      const y = e.target.closest('[data-yon]'), b = e.target.closest('[data-s]');
      if (y) { const [dg, c] = y.dataset.yon.split('-'); if (String(simdi()) === dg) { cev.push(c); sessiz = true; el.querySelector('[data-s="b"]').click(); sessiz = false; } }
      else if (b) { if (b.dataset.s === 'b') cev = []; else if (AG[simdi()]) cev.push(b.dataset.s); }
    }, true);
    const son = SEKIL.sahne(el, {
      baslik: 'Caudal, lumbar o torácica: árbol de decisión', vb: [640, 462], vbDar: [360, 732],
      secenek: { id: 's', ad: 'Respuesta', liste: [{ d: 'e', ad: 'Sí' }, { d: 'h', ad: 'No' }, { d: 'b', ad: '↺ Reiniciar' }] },
      ciz: (S) => {
        const g = iz(), n = simdi(), dar = S.dar;
        const K = dar ? { 1: [180, 52], 2: [90, 170], 3: [268, 170], 4: [246, 482] } : { 1: [118, 54], 2: [118, 186], 3: [368, 54], 4: [516, 186] };
        const E = dar ? { kau: [46, 268], lom: [134, 268], lka: [226, 268], tor: [176, 556], uzu: [300, 556] } : { kau: [60, 286], lom: [186, 286], lka: [316, 286], tor: [444, 286], uzu: [576, 286] };
        const dw = dar ? 86 : 100, dh = 46;
        const Y = dar ? {
          '1-h': [[94, 52], [90, 52], [90, 122]], '1-e': [[266, 52], [268, 52], [268, 122]],
          '2-e': [[70, 206], [46, 224], [46, 262]], '2-h': [[112, 204], [134, 222], [134, 262]], '3-h': [[248, 206], [226, 224], [226, 262]], '3-e': [[354, 170], [355, 170], [355, 482], [334, 482]],
          '4-e': [[222, 516], [176, 530], [176, 550]], '4-h': [[270, 516], [300, 530], [300, 550]]
        } : {
          '1-h': [[118, 100], [118, 138]], '1-e': [[218, 54], [266, 54]], '2-e': [[96, 222], [60, 244], [60, 280]], '2-h': [[140, 222], [186, 244], [186, 280]],
          '3-h': [[368, 100], [368, 232], [316, 248], [316, 280]], '3-e': [[468, 54], [516, 54], [516, 138]], '4-e': [[494, 222], [444, 244], [444, 280]], '4-h': [[538, 222], [576, 244], [576, 280]]
        };
        const YZ = dar ? { '1-h': [66, 84], '1-e': [294, 84], '2-e': [22, 248], '2-h': [160, 248], '3-h': [200, 248], '3-e': [330, 330], '4-e': [150, 540], '4-h': [330, 538] } : { '1-h': [146, 124], '1-e': [242, 42], '2-e': [36, 262], '2-h': [212, 262], '3-h': [344, 176], '3-e': [544, 98], '4-e': [420, 262], '4-h': [604, 262] };
        let s = '';
        Object.keys(Y).forEach((key) => {
          const [a, c] = key.split('-'), i = g.findIndex((z) => String(z) === a), sec = i >= 0 && cev[i] === c, acik = String(n) === a, ev = c === 'e' ? 'Sí' : 'No';
          const [x, y] = YZ[key];
          s += S.ok(Y[key], { renk: sec ? 'accent' : 'muted', w: sec ? 3.4 : 1.8, soluk: !sec && !acik });
          s += acik ? `<g data-yon="${key}" role="button" aria-label="${ev}">${S.rozet(x, y, ev, { w: 50 })}</g>` : `<g style="opacity:${sec ? 1 : 0.4}">${hale(S.t(x, y + 5, ev, { a: 'middle', c: 'k' + (sec ? ' b' : '') }))}</g>`;
        });
        [1, 2, 3, 4].forEach((k) => {
          const [x, y] = K[k], act = k === n, gec = g.includes(k), L = SORU[k];
          s += `<g style="opacity:${gec ? 1 : 0.5}">` + yol(`M${x - dw} ${y}L${x} ${y - dh}L${x + dw} ${y}L${x} ${y + dh}Z`, act ? 'accent-soft' : 'paper', gec ? 'accent' : 'muted', act ? 3 : 1.8) + S.t(x, y + 5 - (L.length - 1) * 8, L, { a: 'middle', c: 'k' + (act ? ' b' : ''), lh: 16 }) + '</g>';
        });
        Object.keys(E).forEach((k) => {
          const [x, y] = E[k], act = n === k, o = SON[k], yz = (dar && o.dar) || o.ad;
          s += `<g style="opacity:${act ? 1 : 0.5}">` + dik(x - (dar ? 43 : 60), y, dar ? 86 : 120, dar ? 168 : 170, act ? o.r + '-soft' : 'paper', act ? o.r : 'line', 10, act ? 3 : 1.4) + gr(x - 14, y + 10, miniOmurga(k), 0.97) + S.t(x, y + 141, yz, { a: 'middle', c: 'k b', lh: 16 }) + '</g>';
        });
        return s;
      },
      metin: () => { const n = simdi(); return AG[n] ? `<b>${SORU[n].join(' ')}</b> Pulse Sí o No.${k8(827)}` : `<b>${SON[n].ad.join(' ')}.</b> ${SON[n].m}${k8(n === 'uzu' ? '824–825, 827' : 827)}`; }
    });
    const dzn = () => el.querySelectorAll('[data-s]').forEach((b) => { b.setAttribute('aria-pressed', 'false'); if (b.dataset.s !== 'b') b.disabled = !AG[simdi()]; });
    el.addEventListener('click', dzn); dzn();
    return son;
  };

  /* ================= 7. ciltten hedefe mesafe ================= */
  const MES = {
    spinal: [15, 19.5, 23.5, 29, 33.5, 37, 40.5, 43.5, 46, 48.5, 51, 53, 55, 57, 59, 61.5, 64, 67.5],
    lomber: [12, 17, 21, 26, 30, 33, 36, 39, 41, 43.5, 46, 48, 50, 52, 54, 55, 56.5, 60],
    torasik: [15, 18.5, 22, 25, 26.5, 28.5, 30.5, 32.5, 34, 35.5, 36, 38, 38.5, 39, 40, 40.5, 41, 42.5],
    sakral: [12, 14, 17.5, 20, 21.5, 23, 24.5, 26, 28, 29.5, 30.5, 32, 33.5, 34, 35, 35.5, 37, 39],
    kaudal: [8, 9.5, 11, 12, 13, 14, 14, 14.5, 15, 15.5, 15.5, 16, 16, 16.5, 16.5, 17.5, 18, 20]
  };
  const mes = (k) => (x) => { if (x < 5 || x > 90) return NaN; const i = Math.min(16, Math.floor(x / 5 - 1)); return ara(MES[k][i], MES[k][i + 1], x / 5 - 1 - i); };
  VIZ.kl36c_mesafe = (el) => SEKIL.grafik(el, {
    baslik: 'Distancias de la piel a los espacios epidural y subaracnoideo según el peso', vb: [640, 380], vbDar: [360, 430],
    x: { min: 0, max: 100, ad: 'Peso (kg)', adimlar: [0, 20, 40, 60, 80, 100] }, y: { min: 0, max: 80, ad: 'Distancia (mm)', adimlar: [0, 20, 40, 60, 80] },
    param: [{ id: 'kg', ad: 'Peso', min: 5, max: 90, adim: 5, deger: 10, birim: 'kg' }],
    egriler: [{ f: (x) => (x <= 80 ? x : NaN), renk: 'warn', kesik: true, w: 2 }, { f: mes('spinal'), renk: 'basic', w: 2 }, { f: mes('torasik'), renk: 'accent', w: 2 }, { f: mes('sakral'), renk: 'muted', w: 2 }, { f: mes('lomber'), renk: 'clin', w: 4.5 }, { f: mes('kaudal'), renk: 'ok', w: 4.5 }],
    dikey: (p) => [{ x: p.kg }],
    noktalar: (p) => [['spinal', 'basic'], ['torasik', 'accent'], ['sakral', 'muted'], ['lomber', 'clin'], ['kaudal', 'ok']].map(([k, r]) => ({ x: p.kg, y: mes(k)(p.kg), renk: r })),
    ek: (S, p, X, Y) => {
      const L = (x, y, s, r, a = 'middle') => hale(S.t(X(x), Y(y), s, { a, c: 'k b', renk: r }));
      let s = L(S.dar ? 82 : 83, 68, 'Raquídea', 'basic') + L(80, 48.5, S.dar ? 'Lumbar' : 'Epidural lumbar', 'clin') + L(S.dar ? 60 : 60, S.dar ? 40.5 : 40.5, S.dar ? 'Torácica' : 'Epidural torácica', 'accent') + L(80, 28, S.dar ? 'Sacra' : 'Epidural sacra', 'muted') + L(80, 10.5, 'Caudal', 'ok') + L(S.dar ? 70 : 72, 76, 'Estimación: 1 mm/kg', 'warn', 'end');
      /* cilt kesiti: iğne derinliği lomber değere ayarlı */
      const d = mes('lomber')(p.kg), x1 = X(2.5), x2 = X(S.dar ? 34 : 31), y1 = Y(70), y2 = Y(46), m = (y2 - y1 - 8) / 62, w = x2 - x1, xi = x1 + w * 0.38, yd = y1 + d * m;
      s += dik(x1, y1, w, y2 - y1, V('bag'), 'none', 4) + dik(x1, y1, w, Math.max(5, d * m * 0.35), V('yag')) + dik(x1, y1, w, 3.5, V('piel')) + dik(x1, yd - 3, w, 3, V('sinirkenar')) + dik(x1, yd, w, Math.min(5, y2 - yd), V('banda')) + dik(x1, yd + 5, w, y2 - yd - 5, V('bos')) + dik(x1, y1, w, y2 - y1, 'none', V('kemikkenar'), 4, 1.2);
      s += gr(xi, y1 - 13, dik(-1.3, 0, 2.6, 13 + d * m, V('metal'), V('metalkenar'), 0.5, 0.8) + dik(-5, -8, 10, 11, 'clin', 'ink', 2, 1)) + hale(S.t(xi + 12, y1 - 8, `Lumbar ${tr(d)} mm`, { c: 'k b', renk: 'clin' }));
      return s;
    },
    okuma: (p) => `<b>${p.kg} kg:</b> lumbar ≈${tr(mes('lomber')(p.kg))} mm, caudal ≈${tr(mes('kaudal')(p.kg))} mm. Es una lectura aproximada del gráfico; la distancia caudal pasa de solo ≈8 mm a ≈20 mm entre 5 kg y 90 kg.${k8(824)} La estimación de 1 mm/kg da ${p.kg} mm; esta regla solo es útil entre los 6 meses y los 10 años.${k8(827)}`
  });

  /* ================= 8. epidural kateter uzunluğu ================= */
  const kateterYol = (cm, x0, y0, m) => {
    const L = cm * m, P = [[x0, y0]];
    if (cm <= 3) { for (let x = 4; x <= L; x += 4) P.push([x0 - x, y0 + 1.5 * Math.sin(x / 26)]); return P; }
    if (cm < 4) { const ek = (cm - 3) / 0.5; for (let x = 4; x <= 3 * m; x += 3) P.push([x0 - x, y0 + (x > 34 ? 8 * ek : 1.5) * Math.sin((x - 34) / 11)]); return P; }
    if (cm < 5.5) { for (let x = 4; x <= 2.6 * m; x += 3) P.push([x0 - x, y0 + 7 * Math.sin(x / 13)]); const a = P[P.length - 1], k = (cm - 3.4) / 1.6; return P.concat([[a[0] - 12, y0 + 9], [a[0] - 20 - 6 * k, y0 + 4], [a[0] - 26 - 14 * k, y0 + 1]]); }
    const c = [x0 - 2.5 * m, y0 + 1]; for (let x = 4; x <= 2 * m; x += 4) P.push([x0 - x, y0 + 3 * Math.sin(x / 14)]);
    for (let i = 0; i <= 44; i++) { const f = i / 44 * TAU * 1.5; P.push([c[0] + 22 * Math.cos(f) + 5 * Math.cos(2 * f), c[1] + 11 * Math.sin(2 * f)]); }
    P.push([c[0] - 38, c[1] - 6]); if (cm > 5.5) P.push([c[0] - 56, c[1] + 4]);
    return P;
  };
  VIZ.kl36c_kateter = (el) => SEKIL.sahne(el, {
    baslik: 'Aguja epidural lumbar, pérdida de resistencia y avance del catéter', vb: [640, 440], vbDar: [360, 580], hareket: true, sure: 8,
    param: [{ id: 'cm', ad: 'Catéter en el espacio', min: 0, max: 6, adim: 0.5, deger: 3, birim: 'cm' }],
    ciz: (S, t, p) => {
      const k = S.dar ? 0.837 : 1, cm = p.cm, x0 = 326, y0 = 250, m = 38, risk = cm > 3, sap = cm >= 4 && cm < 5.5, dug = cm >= 5.5;
      let u = dik(0, 122, 430, 258, V('bag')) + dik(0, 122, 430, 26, V('yag')) + dik(0, 116, 430, 9, V('piel')) + yol('M0 116H430', 'none', V('kemikkenar'), 1.4);
      for (let i = 0; i < 40; i++) u += elp(430 * rast(i), 129 + 16 * rast(i + 60), 5, 3.6, 'none', V('kemikkenar'), 0.6, 0.4);
      for (let i = 0; i < 40; i++) u += yol(`M${i * 11 + 2} 152L${i * 11 + 12} 228`, 'none', V('kemikkenar'), 0.7, 0.3);
      u += dik(0, 236, 430, 32, V('yag')) + yagTane(60, 4, 426, () => [239, 264], V('banda'), 3.4, 0.85);
      u += dik(0, 226, 430, 11, V('banda'), V('sinirkenar'), 0, 1.2);
      [-40, 96, 232, 368].forEach((x) => { u += yol(`M${x + 16} 160Q${x + 46} 148 ${x + 78} 160Q${x + 88} 190 ${x + 84} 232Q${x + 46} 242 ${x + 4} 232Q${x + 6} 190 ${x + 16} 160Z`.replace(/M.*/, (z) => (x === 232 ? `M248 160Q264 150 284 160Q294 190 296 232Q264 242 236 232Q240 190 248 160Z` : z)), V('kemik'), V('kemikkenar'), 1.6); });
      u += dik(0, 268, 430, 72, V('bos'), V('dura'), 0, 2.2);
      for (let i = 0; i < 8; i++) u += yol(`M0 ${280 + i * 7}Q210 ${278 + i * 7 + 4 * Math.sin(t * 0.8 + i)} 430 ${283 + i * 7}`, 'none', V('sinirkenar'), 3.4) + yol(`M0 ${280 + i * 7}Q210 ${278 + i * 7 + 4 * Math.sin(t * 0.8 + i)} 430 ${283 + i * 7}`, 'none', V('nervio'), 2.2);
      u += yol('M0 340H430', 'none', V('dura'), 2);
      [[0, 78], [92, 212], [226, 346], [360, 432]].forEach(([a, b]) => { u += dik(a - (a ? 0 : 10), 348, b - a, 50, V('kemik'), V('kemikkenar'), 7, 1.6); });
      /* kök ve foramen */
      u += elp(186, 252, 17, 12.5, V('bos'), V('kemikkenar'), 2.4) + elp(186, 252, 9, 7, V('nervio'), V('sinirkenar'), 1.6);
      /* ilaç */
      const yay = cm > 0 ? kes((t - 0.6) / 3.2, 0, 1) : 0, Kp = cm > 0 ? kateterYol(cm, x0, y0, m) : [[x0, y0]], uc = Kp[Kp.length - 1];
      if (cm > 0) for (let i = 0; i < 46; i++) { const r = yay * (0.15 + 0.85 * rast(i)), f = (rast(i + 70) < 0.5 ? -1 : 1) * (sap || dug ? 26 : risk ? 60 : 108) * r; const x = uc[0] + f, y = 240 + 25 * rast(i + 20); if (x < 428 && x > 2) u += elp(x, y, 3.2, 2.8, 'clin', 'none', 0, 0.75 * yay); }
      if (cm > 0) u += yol(yumusak(Kp), 'none', 'ink', 6) + yol(yumusak(Kp), 'none', dug ? 'crit' : risk ? 'warn' : 'clin', 4) + elp(uc[0], uc[1], 3.4, 3.4, 'paper', 'ink', 1.2);
      /* Tuohy iğnesi */
      const ax = 344, ay = 100;
      if (cm > 0) u += yol(`M${ax + 2} ${ay - 16}C${ax + 6} 40 ${ax + 30} 24 430 34`, 'none', 'ink', 5) + yol(`M${ax + 2} ${ay - 16}C${ax + 6} 40 ${ax + 30} 24 430 34`, 'none', 'clin', 3);
      u += igne(ax, ay, x0 + 3, y0 + 6, 7, { tuohy: 1, kanat: true });
      let not = '';
      if (cm === 0) {
        const dir = 1 - 0.45 * kes((t - 1.2) / 1.6, 0, 1), ay2 = kes((t - 3.4) / 1, 0, 1), a = -83;
        u += enjektor(ax + 2 + 46 * ay2, ay - 17 - 4 * ay2, 52, 22, dir, a + 50 * ay2, V('bosk'));
        not = t < 1.2 ? 'Prueba de resistencia con SF' : t < 3.4 ? 'Pérdida de resistencia: el suero salino entra con facilidad' : 'Jeringa desconectada: sin sangre, sin LCR';
      }
      let s = `<clipPath id="kl36c-kt"><rect width="430" height="398"/></clipPath><g transform="scale(${k})"><g clip-path="url(#kl36c-kt)">${u}</g></g>`;
      const e = (x, y, yz, h, a) => etk(S, x * k, y * k, yz, h && [h[0] * k, h[1] * k, h[2] || 0, h[3]], a);
      if (cm === 0) s += hale(S.t(8, 24, not, { c: 'k b', renk: t < 3.4 ? 'ink' : 'ok' }));
      else s += hale(S.t(8, 24, dug ? 'Anudamiento' : sap ? 'Riesgo de extensión unilateral' : risk ? 'Acodamiento' : 'Catéter que avanza recto', { c: 'b', renk: dug ? 'crit' : risk ? 'warn' : 'ok' }));
      s += e(10, S.dar ? 62 : 60, 'Ligamento amarillo', [60, 231], 'start') + e(S.dar ? 188 : 176, S.dar ? 88 : 88, 'Espacio epidural', [142, 246]) + hale(S.t(8 * k, 318 * k, 'Cola de caballo, LCR', { c: 'k' })) + hale(S.t(40 * k, 200 * k, S.dar ? 'Apófisis' : 'Apófisis espinosa', { a: 'middle', c: 'k' })) + hale(S.t(152 * k, 380 * k, 'Cuerpo vertebral', { a: 'middle', c: 'k' })) + hale(S.t(8, 138 * k, '← Cabeza', { c: 'k b' }));
      /* enine kesit */
      const kx = S.dar ? 92 : 540, ky = S.dar ? 448 : 150, sc = S.dar ? 0.72 : 0.76;
      s += gr(kx, ky, kesit(0, { kok: true, ilac: yay > 0.15 ? (sap || dug ? 'sag' : 'dos') : 0, id: 'kl36c-kt2' }), sc);
      const dg = cm === 0 ? ['Corte transversal'] : sap || dug ? ['Extensión', 'unilateral'] : risk ? ['Riesgo de', 'extensión irregular'] : ['Extensión', 'bilateral'];
      s += S.dar ? S.t(194, 372, dg, { c: 'k b', renk: risk ? 'warn' : 'ink' }) : S.t(kx, 294, dg, { a: 'middle', c: 'k b', renk: risk ? 'warn' : 'ink' });
      /* cetvel */
      const cx = S.dar ? 196 : 452, cw = S.dar ? 150 : 170, cy = S.dar ? 470 : 366, X = (v) => cx + cw * v / 6;
      s += dik(cx, cy, cw, 18, V('cam'), V('metalkenar'), 3, 1.2) + dik(X(2), cy, X(3) - X(2), 18, 'ok', 'none', 0, 0, 0.55) + dik(X(3), cy, X(6) - X(3), 18, 'warn', 'none', 0, 0, 0.28);
      for (let v = 0; v <= 6; v++) s += S.cizgi([[X(v), cy], [X(v), cy + 9]], { w: 1.2 }) + S.t(X(v), cy + 36, v, { a: 'middle', c: 'k m' });
      s += S.cizgi([[X(3), cy - 8], [X(3), cy + 22]], { renk: 'crit', w: 3 }) + S.t(X(3), cy - 14, 'Máximo 3 cm', { a: 'middle', c: 'k b', renk: 'crit' }) + yol(`M${n1(X(cm))} ${cy + 18}l-6 -0l6 -11l6 11Z`, 'clin', 'ink', 1) + S.t(cx + cw / 2, cy + 56, 'Longitud en el espacio (cm)', { a: 'middle', c: 'k' });
      return s;
    },
    metin: (p) => (p.cm === 0 ? `<b>Pérdida de resistencia.</b> Al entrar la aguja en el espacio, el suero salino avanza con facilidad. Al desconectar la jeringa no debe salir sangre ni LCR.${k8(827)}` : p.cm <= 3 ? `<b>${tr(p.cm)} cm.</b> El catéter no pasa de 3 cm, por lo que está dentro del límite.${k8(827)} La longitud habitual es de 2–3 cm.${k8(824)}` : `<b>${tr(p.cm)} cm.</b> Riesgo de acodamiento, anudamiento y extensión unilateral o irregular.${k8(827)}`) + ' La relación entre la longitud y cada complicación es esquemática.'
  });

  /* ================= 9. infüzyon hızı ================= */
  const BANT = [{ ad: 'Menor de 4 meses', mg: '0,2', u: 0.2, a: 0.15, b: 0.3 }, { ad: '4–18 meses', mg: '0,25', u: 0.25, a: 0.2, b: 0.4 }, { ad: 'Mayor de 18 meses', mg: '0,3–0,375', u: 0.375, l: 0.3, a: 0.3, b: 0.6 }];
  const bant = (ay) => BANT[ay < 4 ? 0 : ay <= 18 ? 1 : 2];
  const hiz = (p) => bant(p.ay)[p.kons] * p.kg;
  VIZ.kl36c_infuzyon = (el) => SEKIL.sahne(el, {
    baslik: 'Bomba de infusión epidural: velocidad máxima según la edad y el peso', vb: [640, 400], vbDar: [360, 590], hareket: true,
    secenek: { id: 'kons', ad: 'Concentración', liste: [{ d: 'a', ad: '0,125%' }, { d: 'b', ad: '0,0625%' }] },
    param: [{ id: 'ay', ad: 'Edad', min: 0, max: 48, adim: 1, deger: 3, birim: 'meses' }, { id: 'kg', ad: 'Peso', min: 2, max: 20, adim: 0.5, deger: 5, birim: 'kg' }],
    ciz: (S, t, p) => {
      const b = bant(p.ay), h = hiz(p), dar = S.dar;
      /* pompa */
      const px = dar ? 18 : 16, py = 16, pw = dar ? 324 : 330;
      let s = dik(px, py + 46, pw, 128, V('govde'), 'ink', 14, 1.8) + dik(px + 6, py + 52, pw - 12, 116, 'none', 'paper', 10, 1.2, 0.5);
      s += dik(px + 16, py + 78, 176, 80, V('ekran'), 'ink', 8, 1.4);
      const is = (x, y, yz, c, r) => `<g class="${c || ''}">${S.t(x, y, yz, { c: 'k', renk: r || V('iz') })}</g>`;
      s += is(px + 28, py + 98, 'Máximo') + is(px + 28, py + 126, tr(h, 3) + ' mL/h', 'kl36c-buyuk') + is(px + 28, py + 148, p.kons === 'a' ? 'Bupivacaína 0,125%' : 'Bupivacaína 0,0625%', '', V('us2'));
      for (let i = 0; i < 6; i++) s += dik(px + 208 + (i % 3) * 34, py + 84 + Math.floor(i / 3) * 30, 26, 22, 'paper', V('metalkenar'), 5, 1.2) + yol([`M${0} 5V-5M-4 -1L0 -5L4 -1`, 'M0 -5V5M-4 1L0 5L4 1', 'M-4 -5L5 0L-4 5Z', 'M-4 -4H4V4H-4Z', 'M-5 0H5', 'M-5 0H5M0 -5V5'][i].replace(/^/, ''), 'none', 'ink', 1.6).replace('<path', `<path transform="translate(${px + 221 + (i % 3) * 34} ${py + 95 + Math.floor(i / 3) * 30})"`);
      s += elp(px + 214, py + 152, 4.5, 4.5, 'ok', 'ink', 1, 0.6 + 0.4 * Math.sin(t * 4)) + S.t(px + 226, py + 157, 'en marcha', { c: 'k' });
      const dol = 0.92 - ((t * h * 0.0035) % 0.7);
      s += dik(px + 26, py + 8, 26, 40, V('metal'), V('metalkenar'), 4, 1.2) + enjektor(px + 8, py + 28, 170, 34, dol) + dik(px + 92, py + 2, 22, 48, V('metal'), V('metalkenar'), 5, 1.2, 0.9) + dik(px + 14 + dol * 158 + 100, py + 4, 18, 48, V('govde'), 'ink', 4, 1.4);
      /* yaş–tavan grafiği */
      const gx = dar ? 48 : 404, gw = dar ? 298 : 222, gy = dar ? 248 : 34, gh = dar ? 116 : 150, X = (a) => gx + gw * a / 48, Y = (v) => gy + gh - gh * v / 0.4;
      s += S.t(gx - 34, gy - 12, 'Velocidad máxima (mg/kg/h)', { c: 'k b' });
      [0, 0.1, 0.2, 0.3, 0.4].forEach((v) => { s += S.cizgi([[gx, Y(v)], [gx + gw, Y(v)]], { renk: 'line', w: 1 }) + S.t(gx - 6, Y(v) + 5, tr(v), { a: 'end', c: 'k m' }); });
      s += dik(X(18), Y(0.375), X(48) - X(18), Y(0.3) - Y(0.375), 'clin', 'none', 0, 0, 0.35) + yol(`M${gx} ${Y(0)}V${Y(0.2)}H${X(4)}V${Y(0.25)}H${X(18)}V${Y(0.3)}H${X(48)}V${Y(0)}Z`, 'clin-soft', 'none', 0, 0.8) + S.cizgi([[gx, Y(0.2)], [X(4), Y(0.2)], [X(4), Y(0.25)], [X(18), Y(0.25)], [X(18), Y(0.375)], [X(48), Y(0.375)]], { renk: 'clin', w: 3 }) + S.cizgi([[X(18), Y(0.3)], [X(48), Y(0.3)]], { renk: 'clin', w: 1.6, kesik: true });
      s += S.cizgi([[gx, gy], [gx, gy + gh], [gx + gw, gy + gh]], { renk: 'muted', w: 1.6 }) + [4, 18, 48].map((a) => S.t(X(a), gy + gh + 18, a, { a: a === 48 ? 'end' : 'middle', c: 'k m' })).join('') + S.t(gx + gw / 2 + 24, gy + gh + 18, 'Edad (meses)', { a: 'middle', c: 'k' });
      const yx = X(p.ay); s += S.cizgi([[yx, Y(0)], [yx, Y(b.u)]], { renk: 'ink', w: 2, kesik: true }) + S.daire(yx, Y(b.u), 6, { dolgu: 'clin', renk: 'paper', w: 2 }) + hale(S.t(kes(yx + 8, gx, gx + gw - 64), Y(b.u) + 24, b.mg, { c: 'b' }));
      /* sırt kesiti: cilt, çıkıntılar, boşluk; kateter */
      const bx = dar ? 6 : 372, by = dar ? 424 : 250, bw = dar ? 348 : 258, bh = 140, cxk = bx + bw * 0.66;
      let d = dik(bx, by, bw, bh, V('bag')) + dik(bx, by, bw, 24, V('yag')) + dik(bx, by, bw, 7, V('piel')) + dik(bx, by + 70, bw, 24, V('yag')) + yagTane(34, bx, bx + bw, () => [by + 73, by + 91], V('banda'), 2.8, 0.85) + dik(bx, by + 63, bw, 8, V('banda'), V('sinirkenar'), 0, 1) + dik(bx, by + 94, bw, 46, V('bos'), V('dura'), 0, 1.8) + dik(bx - 4, by + 104, bw + 8, 22, V('nervio'), V('sinirkenar'), 0, 1.2);
      for (let i = -1; i < 6; i++) { const x = cxk + 14 + i * 64 - 128; d += yol(`M${x + 6} ${by + 32}Q${x + 20} ${by + 25} ${x + 36} ${by + 32}L${x + 42} ${by + 66}H${x}Z`, V('kemik'), V('kemikkenar'), 1.4); }
      s += `<clipPath id="kl36c-inf"><rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="10"/></clipPath><g clip-path="url(#kl36c-inf)">${d}</g>`;
      const ka = [[cxk, by], [cxk - 3, by + 40], [cxk - 8, by + 72], [cxk - 24, by + 82], [cxk - 84, by + 82]];
      const hat = dar ? [[px + 8, py + 28], [4, py + 60], [5, 390], [40, 400], [cxk - 70, 402], [cxk - 8, 406], ...ka] : [[px + 8, py + 28], [6, py + 60], [7, 250], [60, 300], [200, 296], [300, 226], [cxk - 70, 232], [cxk - 10, 236], ...ka];
      s += yol(yumusak(hat), 'none', 'ink', 5.5) + yol(yumusak(hat), 'none', V('cam'), 3.6) + S.akis(yumNokta(hat), t, { renk: 'clin', n: 14, hiz: 0.015 + 0.02 * h, r: 2.6 });
      const fx = dar ? 120 : 130, fy = dar ? 401 : 299; s += gr(fx, fy, dik(-16, -5, 32, 10, V('metal'), V('metalkenar'), 2, 1) + elp(0, 0, 13, 13, V('cam'), V('metalkenar'), 1.6) + elp(0, 0, 8, 8, 'none', V('metalkenar'), 1)) + S.t(fx, dar ? 0 : fy + 32, dar ? '' : 'Filtro', { a: 'middle', c: 'k m' });
      s += yol(`M${n1(cxk - 84)} ${by + 82}m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0`, 'clin', 'ink', 1) + [0, 1, 2].map((i) => { const u = (t * 0.35 + i / 3) % 1; return elp(cxk - 84, by + 82, 8 + 46 * u, 4 + 6 * u, 'none', 'clin', 2, 1 - u); }).join('');
      s += hale(S.t(bx + 10, by + 88, 'Epidural', { c: 'k' })) + hale(S.t(bx + 10, by + 120, 'Médula', { c: 'k' })) + hale(S.t(bx + 10, by + 20, 'Piel', { c: 'k' }));
      if (dar) s += S.t(24, 211, `${tr(b[p.kons], 2)} mL/kg/h × ${tr(p.kg)} kg`, { c: 'b' }); else s += S.t(20, 224, `${tr(b[p.kons], 2)} mL/kg/h × ${tr(p.kg)} kg`, { c: 'b' });
      return s;
    },
    metin: (p) => { const b = bant(p.ay); return `<b>${b.ad}:</b> como máximo ${b.mg} mg/kg/h; con la solución elegida, ${tr(b[p.kons], 2)} mL/kg/h, para ${tr(p.kg)} kg de peso, <b>${tr(hiz(p), 3)} mL/h</b>. El volumen se calcula a partir de la tabla y da ${tr(b[p.kons] * (p.kons === 'a' ? 1.25 : 0.625), 4)} mg/kg/h. Con levobupivacaína es igual.${k8(828)}${p.ay < 3 ? ` Si se usa ropivacaína, no pase de 36 horas.${k8(828)}` : ''}`; }
  });

  /* ================= 10. torasik epidural: iğne açısı ================= */
  VIZ.kl36c_torasik = (el) => SEKIL.sahne(el, {
    baslik: 'Apófisis espinosas torácicas según la edad y ángulo de la aguja de Tuohy', vb: [600, 400], vbDar: [360, 400],
    param: [{ id: 'yas', ad: 'Edad', min: 0, max: 14, adim: 1, deger: 0, birim: 'edad' }],
    ciz: (S, t, p) => {
      const f = 45 * kes((p.yas - 0) / 14, 0, 1) * (p.yas < 1 ? 0 : 1), r = f * Math.PI / 180, ox = S.dar ? 0 : 130, cs = Math.cos(r), sn = Math.sin(r);
      const cil = 286, H = 400, l = ara(74, 118, kes(p.yas / 14, 0, 1));
      let u = dik(-140, 0, cil + 140, H, V('bag')) + dik(cil - 24, 0, 24, H, V('yag')) + dik(cil - 6, 0, 8, H, V('piel')) + yol(`M${cil + 2} 0V${H}`, 'none', V('kemikkenar'), 1.6);
      for (let i = 0; i < 34; i++) u += elp(cil - 15 + 6 * rast(i), 8 + i * 12, 4, 5, 'none', V('kemikkenar'), 0.6, 0.4);
      for (let i = -14; i < 34; i++) u += yol(`M166 ${i * 14}L${cil - 26} ${n1(i * 14 + (cil - 192) * Math.tan(r))}`, 'none', V('kemikkenar'), 0.7, 0.28);
      u += dik(96, 0, 58, H, V('yag')) + yagTane(58, 143, 152, () => [4, H - 4], V('banda'), 2.8, 0.9, 11).replace(/cy="([\d.]+)"/g, 'cy="$1"') + dik(102, 0, 38, H, V('bos'), V('dura'), 0, 2) + dik(109, -4, 23, H + 8, V('nervio'), V('sinirkenar'), 0, 1.5);
      u += yol(`M120.500 0V${H}`, 'none', V('sinirkenar'), 1, 0.5) + dik(153, 0, 9, H, V('banda'), V('sinirkenar'), 0, 1);
      for (let i = -1; i < 4; i++) {
        const y = 92 + i * 104;
        u += dik(14, y - 34, 80, 78, V('kemik'), V('kemikkenar'), 8, 1.6) + yol(`M22 ${y - 22}Q54 ${y - 16} 86 ${y - 22}M22 ${y + 32}Q54 ${y + 26} 86 ${y + 32}`, 'none', V('kemikkenar'), 0.9, 0.4) + dik(18, y + 47, 72, 20, V('disk'), V('kemikkenar'), 6, 1.1);
        const w = 19, ic = (a, b) => `${n1(160 + a * cs - b * sn)} ${n1(y + a * sn + b * cs)}`;
        u += yol(`M156 ${y - 30}L${ic(16, -w)}L${ic(l - 8, -w * 0.62)}Q${ic(l + 5, 0)} ${ic(l - 8, w * 0.62)}L${ic(16, w)}L156 ${y + 28}Q151 ${y} 156 ${y - 30}Z`, V('kemik'), V('kemikkenar'), 1.7);
      }
      /* iğne: iki çıkıntının arasından, onlara koşut */
      const tx = 147, ty = 144, d = (cil - tx) / cs, hx = tx + (d + 34) * cs, hy = ty + (d + 34) * sn, cy = ty + d * sn;
      u += yol(`M${tx} ${ty + 1}Q146 ${ty - 8} 146.500 ${ty - 20}V30`, 'none', 'ink', 5) + yol(`M${tx} ${ty + 1}Q146 ${ty - 8} 146.500 ${ty - 20}V30`, 'none', 'clin', 3.2);
      u += igne(hx, hy, tx, ty, 6, { tuohy: 0.6, kanat: true });
      /* açı yayı: cildin kaudal yüzü ile iğne arası */
      const R_ = 46, a1 = [cil + 2, cy + R_], a2 = [cil + 2 + R_ * cs, cy + R_ * sn];
      u += S.cizgi([[cil + 2, cy], [cil + 2, cy + R_ + 12]], { renk: 'clin', w: 2.4 }) + yol(`M${n1(a1[0])} ${n1(a1[1])}A${R_} ${R_} 0 0 0 ${n1(a2[0])} ${n1(a2[1])}`, 'none', 'clin', 2.6);
      u += `<circle cx="141" cy="${ty}" r="15" style="fill:none;stroke:${R('crit')};stroke-width:2.6;stroke-dasharray:5 3"/>`;
      let s = `<clipPath id="kl36c-to"><rect x="${S.dar ? 0 : -130}" y="0" width="${S.dar ? 360 : 600}" height="400"/></clipPath><g transform="translate(${ox} 0)"><g clip-path="url(#kl36c-to)">${u}</g></g>`;
      const ac = p.yas < 1 ? '90°' : p.yas === 14 ? '45°' : null;
      s += ac ? hale(S.t(ox + cil + (S.dar ? 70 : 44), cy + (ac === '90°' ? 54 : 72), ac, { a: S.dar ? 'end' : 'start', c: 'b', renk: 'clin' })) : hale(S.t(S.dar ? 354 : ox + cil + 14, Math.min(388, cy + 72), S.dar ? 'ángulo intermedio' : 'ángulo intermedio (esquemático)', { a: S.dar ? 'end' : 'start', c: 'k', renk: 'clin' }));
      const q = S.dar ? 354 : 590;
      s += S.t(q, 18, '↑ Cabeza', { a: 'end', c: 'k b' }) + (S.dar ? '' : S.t(q, 40, ['Fuera de la piel', '(posterior)'], { a: 'end', c: 'k m' }));
      s += etk(S, ox + 54, 98, 'Cuerpo vertebral', null) + etk(S, ox + 8, 24, 'Médula', [ox + 120, 40, 54, -3], 'start') + etk(S, ox + 8, 190, ['Riesgo de', 'lesión medular'], [ox + 128, 154, 60, -13], 'start') + etk(S, ox + 272, 24, 'Catéter epidural', [ox + 147, 40, -108, 0], 'end') + etk(S, ox + 278, 376, 'Ligamento amarillo', [ox + 158, 356, -118, -10], 'end');
      return s;
    },
    metin: (p) => (p.yas < 1 ? '<b>Menor de 1 año.</b> Las apófisis son paralelas entre sí; la entrada se parece a la lumbar y la aguja es perpendicular a la línea de las apófisis espinosas.' : p.yas === 14 ? '<b>Niño mayor.</b> La técnica se aproxima a la del adulto; la aguja se orienta en sentido cefálico con un ángulo de hasta 45 grados respecto a la piel.' : `<b>${p.yas} años.</b> Con el crecimiento y las curvas de la columna, la aguja se inclina cada vez más en sentido cefálico; el ángulo intermedio es esquemático.`) + ' Hay riesgo de lesión medular.' + k8(p.yas < 1 ? '826, 828' : 828)
  });

  /* ================= 11. BOS hacmi ve spinal payı ================= */
  const BOS = { yd: { ad: 'Recién nacido', v: 10, yz: '>10', pay: 0.5, p: '≈ la mitad' }, inf: { ad: 'Lactante', v: 4, yz: '4', pay: 0.5, p: '≈ la mitad' }, coc: { ad: 'Niño', v: 3, yz: '3', pay: 0.5, p: 'mitad en niños pequeños' }, yet: { ad: 'Adulto', v: 2, yz: '1,5–2', pay: 0.25, p: '25%' } };
  const beyin = (o) => {
    let s = yol('M30 92C18 40 62 4 120 6C182 8 214 48 208 92C204 118 186 128 168 130L158 152Q150 166 150 190C152 250 168 290 160 340Q158 356 152 366Q146 356 144 340C148 290 130 250 130 192Q130 172 122 152C104 142 96 136 84 134C56 132 36 120 30 92Z', V('bos'), V('dura'), 2.4);
    if (o) s += yol('M129.500 168Q151 162 151.500 168Q149 180 150 190C152 250 168 290 160 340Q158 356 152 366Q146 356 144 340C148 290 130 250 130 192Z', V('bosk'), 'none', 0, 0.85);
    s += yol('M40 90C30 48 68 16 120 18C172 20 202 52 197 88C194 106 178 110 160 108C140 112 124 120 106 118C92 128 70 124 60 112C48 110 42 102 40 90Z', V('cerebro'), V('beyinkenar'), 1.6);
    s += ['M58 40Q72 50 66 66Q58 78 70 88', 'M86 24Q92 40 84 52Q80 64 94 70', 'M116 20Q112 36 122 46Q132 54 124 68', 'M148 23Q142 40 152 50Q160 60 150 72', 'M176 40Q164 50 172 62Q182 72 172 86', 'M44 82Q58 84 62 98', 'M100 104Q112 96 128 102', 'M190 72Q182 80 186 94'].map((d) => yol(d, 'none', V('beyinkenar'), 1.5, 0.7)).join('');
    s += yol('M86 84Q112 60 146 78Q156 86 148 92Q134 76 112 84Q98 94 90 94Z', V('bosk'), V('dura'), 1.2) + yol('M122 92Q128 106 130 124Q138 134 140 148', 'none', V('bosk'), 4);
    s += yol('M158 112Q188 108 190 122Q184 140 162 138Q148 128 158 112Z', V('cerebro'), V('beyinkenar'), 1.5) + yol('M158 118Q174 116 186 120M156 125Q172 124 186 127M158 131Q170 131 178 133', 'none', V('beyinkenar'), 1, 0.7);
    s += yol('M112 118Q126 114 144 118Q150 130 146 150Q144 168 145 190C147 240 157 272 155 296Q153 304 151 296C149 270 135 240 135 192Q134 160 122 142Q108 134 112 118Z', V('nervio'), V('sinirkenar'), 1.5);
    return s + yol('M152 300Q151 330 152 356M154 298Q157 326 155 350M150 296Q147 324 148 342', 'none', V('sinirkenar'), 1.1);
  };
  VIZ.kl36c_bos = (el) => SEKIL.sahne(el, {
    baslik: 'Volumen de LCR según el peso y su proporción en el canal espinal', vb: [640, 400], vbDar: [360, 420], hareket: true,
    secenek: { id: 'yas', ad: 'Edad', liste: Object.entries(BOS).map(([d, o]) => ({ d, ad: d === 'inf' ? 'Lactante <15 kg' : o.ad })) },
    ciz: (S, t, p) => {
      const o = BOS[p.yas], dar = S.dar, k = dar ? 0.7 : 1;
      let s = gr(dar ? -14 : 10, dar ? 62 : 18, beyin(true), k);
      const cx = dar ? 200 : 330, cw = dar ? 84 : 130, y0 = dar ? 372 : 362, pm = dar ? 25 : 26, Y = (v) => y0 - v * pm, sp = o.v * o.pay;
      s += dik(cx - 4, Y(12) - 8, cw + 8, 12 * pm + 14, V('cam'), V('metalkenar'), 8, 1.8, 0.8) + dik(cx - 16, y0 + 5, cw + 32, 8, V('cam'), V('metalkenar'), 4, 1.6);
      s += dik(cx, Y(o.v), cw, (o.v - sp) * pm, V('bos'), 'none', 0) + dik(cx, Y(sp), cw, sp * pm, V('bosk'), 'none', 0, 0, 0.85) + S.cizgi([[cx, Y(sp)], [cx + cw, Y(sp)]], { renk: V('dura'), w: 2, kesik: true }) + elp(cx + cw / 2, Y(o.v), cw / 2, 5, V('bos'), V('dura'), 1.6);
      if (p.yas === 'yd') s += S.ok([[cx + cw / 2, Y(10) - 8], [cx + cw / 2, Y(11.7)]], { renk: V('dura'), w: 3.4 });
      if (p.yas === 'yet') s += dik(cx, Y(2), cw, 0.5 * pm, 'paper', V('dura'), 0, 1, 0.55);
      for (let v = 0; v <= 12; v += 2) s += S.cizgi([[cx - 4, Y(v)], [cx + 8, Y(v)]], { renk: V('metalkenar'), w: 1.3 }) + S.t(cx - 10, Y(v) + 5, v, { a: 'end', c: 'k m' });
      const yuk = Math.max(2, sp * pm - 8);
      for (let i = 0; i < 18; i++) { const x = cx + 8 + (cw - 16) * ((i + 0.5) / 18 + 0.02 * Math.sin(t * 0.8 + i)), y = y0 - 4 - yuk * (0.5 + 0.48 * Math.sin(t * (0.35 + 0.3 * rast(i)) + rast(i + 30) * TAU)); s += elp(x, y, 3.2, 3.2, 'clin', 'paper', 0.8); }
      const lx = cx + cw + 12;
      s += S.t(cx + cw / 2, Y(12) - 20, dar ? ['LCR (mL/kg)'] : 'Volumen de LCR (mL/kg)', { a: 'middle', c: 'k b' }) + `<g class="kl36c-buyuk">${S.t(lx, Y(o.v) + (p.yas === 'yet' ? -8 : 8), o.yz, { c: 'b' })}</g>` + (dar ? '' : S.t(lx, Y(o.v) + (p.yas === 'yet' ? 12 : 28), 'mL/kg', { c: 'k' }));
      const ys = p.yas === 'yet' ? y0 - 2 : Math.max(Y(sp / 2) - 4, 0);
      s += S.t(lx, dar && p.yas !== 'yd' ? y0 - 22 : ys, dar ? ['Espinal:', p.yas === 'yet' ? '25%' : 'mitad'] : `Fracción espinal: ${o.p}`, { c: 'k b', renk: V('dura') });
      if (!dar) s += elp(lx + 5, Y(11.4), 4, 4, 'clin', 'paper', 1) + S.t(lx + 16, Y(11.4) + 5, 'Misma dosis de fármaco', { c: 'k' });
      else s += elp(14, 400, 4, 4, 'clin', 'paper', 1) + S.t(24, 405, 'Misma dosis de fármaco', { c: 'k' });
      s += etk(S, dar ? 8 : 24, dar ? 26 : 250, 'LCR intracraneal', dar ? [70, 70, 40, 5] : [107, 146, 40, -13], 'start') + etk(S, dar ? 6 : 24, dar ? 300 : 316, 'LCR espinal', dar ? [87, 250, 50, -13] : [152, 270, 76, -5], 'start');
      return s;
    },
    metin: (p) => ({ yd: '<b>Recién nacido.</b> El LCR supera los 10 mL/kg y aproximadamente la mitad se encuentra en el canal espinal: el mismo fármaco se diluye más y la dosis en mg/kg aumenta.', inf: '<b>Lactante, menos de 15 kg.</b> El LCR es de 4 mL/kg y aproximadamente la mitad está en el canal espinal.', coc: '<b>Niño.</b> LCR 3 mL/kg; la proporción espinal es de aproximadamente la mitad en el niño pequeño. El libro no da la proporción para el niño mayor.', yet: '<b>Adulto.</b> LCR 1,5–2 mL/kg, proporción espinal del 25%: el fármaco se diluye poco y la dosis en mg/kg baja.' })[p.yas] + k8(829)
  });

  /* ================= 12. spinal: resim ================= */
  VIZ.kl36c_spinal = (el) => SEKIL.cizim(el, {
    baslik: 'Anestesia raquídea en el lactante sentado y en decúbito lateral',
    giris: `A la izquierda, sentado; a la derecha, posición lateral. Pulse un número o un nombre.${k8(829)}`,
    gorunumler: [{ ad: 'Dos posiciones', resim: '../img/klinik/36c-spinal.webp', en: 1024, boy: 683, noktalar: [
      { x: 121, y: 296, ad: 'Sentado: manos del ayudante', metin: `La posición sentada es una de las dos opciones para la anestesia raquídea.${k8(829)}` },
      { x: 246, y: 436, ad: 'Sentado: punción', metin: `En el lactante la médula y el saco dural terminan más abajo.${k8(829)} La técnica es parecida a la punción lumbar.${k8(829)}` },
      { x: 275, y: 480, ad: 'LCR en el pabellón de la aguja', metin: `En el lactante en decúbito supino la presión del LCR es baja; la aguja se avanza despacio y antes de avanzar se comprueba el reflujo de LCR.${k8(829)}` },
      { x: 714, y: 427, ad: 'De lado: dorso', metin: `En decúbito lateral, la flexión aleja la médula del ligamento amarillo.${k8(826)}` },
      { x: 805, y: 434, ad: 'De lado: punción', metin: `La técnica es parecida a la punción lumbar.${k8(829)}` }
    ] }]
  });
})();
