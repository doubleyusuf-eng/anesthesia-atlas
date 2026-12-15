/* Klinik 38b: elektrofizyoloji laboratuvarı. Kalp deseni (önden koronal kesit, hastanın sağı solda) bütün sahnelerde ortaktır. */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const R1 = (v) => Math.round(v * 10) / 10;
  const KAS = 'var(--kb-kas)', KENAR = 'var(--kb-kenar)', VEN = 'var(--kb-ven)', ART = 'var(--kb-art)', KAN = 'var(--kb-kan)',
    METAL = 'var(--kb-metal)', METAL2 = 'var(--kb-metal2)', SKAR = 'var(--kb-skar)', AKC = 'var(--kb-akc)', KILIF = 'var(--kb-kilif)';
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const ez = (u) => { u = cl(u); return u * u * (3 - 2 * u); };
  const gs = (x, m, s) => Math.exp(-(((x - m) / s) ** 2));
  const mod = (a, b) => ((a % b) + b) % b;

  /* yol çizimi: d, dolgu, çizgi, kalınlık */
  const yl = (d, o = {}) => `<path d="${d}" style="fill:${o.f || 'none'};stroke:${o.s || 'none'};stroke-width:${o.w || 1};stroke-linecap:${o.uc || 'round'};stroke-linejoin:round;opacity:${o.op ?? 1}${o.k ? ';stroke-dasharray:' + o.k : ''}${o.eo ? ';fill-rule:evenodd' : ''}"/>`;
  const cm = (c) => `color-mix(in srgb, ${c})`;
  const grup = (x, y, k, s) => `<g transform="translate(${R1(x)} ${R1(y)}) scale(${k})">${s}</g>`;

  /* Catmull–Rom ile yumuşatılmış nokta dizisi */
  function yol(P, n = 10) {
    const out = [];
    for (let i = 0; i < P.length - 1; i++) {
      const a = P[i - 1] || P[i], b = P[i], c = P[i + 1], e = P[i + 2] || c;
      for (let k = 0; k < n; k++) {
        const u = k / n, g = (j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - e[j]) * u * u + (3 * b[j] - a[j] - 3 * c[j] + e[j]) * u * u * u);
        out.push([g(0), g(1)]);
      }
    }
    out.push(P[P.length - 1]);
    return out;
  }
  const kes = (S, pts, u0, u1) => { const o = []; for (let i = 0; i <= 60; i++) o.push(S.boyunca(pts, u0 + (u1 - u0) * i / 60)); return o; };

  /* ---------- ortak kalp deseni (320 × 340) ----------
     o: s septum, l yan duvar, r sağ ventrikül kasılması (0–1); acik: kapak açık mı; ileti: ileti sistemi;
        akt: [{x, y, r0, r1, atr, ven, renk, op}] kas duvarında yayılan uyarı; ust: ÜVK'nin üst ucu */
  const LAyol = 'M172 172C160 140 172 108 205 102C240 96 276 112 278 140C279 158 262 167 248 168L182 176Z';
  const AORT = 'M165 186C138 120 128 48 176 32C218 20 246 44 248 86';
  const PV = ['M266 122C284 114 298 110 318 108', 'M270 146C288 148 300 150 320 153'];
  function kalp(id, o = {}) {
    const s = o.s || 0, l = o.l || 0, r = o.r || 0, u = o.ust ?? -6;
    const RA = `M74 ${u}L74 80C44 96 34 150 50 196L50 346L82 346L82 212C87 214 92 210 96 206L148 182C152 150 140 105 104 78L104 ${u}Z`;
    const RAkas = 'M74 80C44 96 34 150 50 196M82 212C87 214 92 210 96 206M148 182C152 150 140 105 104 78';
    const RV = `M100 211L152 187C160 215 ${R1(176 - 4 * s)} 255 ${R1(195 - 3 * s)} ${R1(291 - 5 * r)}C${R1(165 + 4 * r)} ${R1(297 - 15 * r)} ${R1(112 + 16 * r)} ${R1(270 - 13 * r)} 100 211Z`;
    const LV = `M182 182L250 173C${R1(264 - 20 * l)} 215 ${R1(257 - 22 * l)} 265 ${R1(237 - 5 * l + 3 * s)} ${R1(292 - 5 * (s + l))}C${R1(222 + 8 * s)} ${R1(290 - 6 * s)} ${R1(195 + 17 * s)} 245 182 182Z`;
    const DIS = `M90 207C${R1(84 + 7 * r)} 250 ${R1(116 + 7 * r)} ${R1(300 - 5 * r)} 162 312C196 322 234 338 256 314C${R1(288 - 7 * l)} 278 ${R1(294 - 10 * l)} 215 268 164C240 164 190 172 160 178Z`;
    let c = '', g = '';
    (o.akt || []).forEach((a, i) => {
      if (a.r1 <= 0) return;
      const r0 = Math.max(0, a.r0), hl = (q) => `M${a.x - q} ${a.y}a${q} ${q} 0 1 0 ${2 * q} 0a${q} ${q} 0 1 0 ${-2 * q} 0Z`;
      c += `<clipPath id="kl38b-${id}-k${i}"><path d="${hl(R1(a.r1))}${r0 > 0 ? hl(R1(r0)) : ''}" clip-rule="evenodd"/></clipPath>`;
    });
    const akt = (tur, ciz) => (o.akt || []).map((a, i) => (a.r1 > 0 && a[tur] ? `<g clip-path="url(#kl38b-${id}-k${i})">${ciz(a.renk || 'var(--accent)', a.op ?? 1)}</g>` : '')).join('');
    g += yl(AORT, { s: KENAR, w: 33, uc: 'butt' }) + yl(AORT, { s: cm(`${KAS} 55%, ${ART}`), w: 30, uc: 'butt' }) + yl(AORT, { s: ART, w: 22, uc: 'butt' });
    PV.forEach((p) => { g += yl(p, { s: KENAR, w: 17, uc: 'butt' }) + yl(p, { s: KAS, w: 14.5, uc: 'butt' }) + yl(p, { s: ART, w: 9.5, uc: 'butt' }); });
    g += yl(LAyol, { s: KENAR, w: 17 }) + yl(LAyol, { s: KAS, w: 14.5 }) + yl(RA, { s: KENAR, w: 13 }) + yl(RA, { s: KAS, w: 10.5 }) + yl(RAkas, { s: KENAR, w: 15 }) + yl(RAkas, { s: KAS, w: 12.5 });
    g += akt('atr', (k, op) => yl(LAyol, { s: k, w: 14.5, op }) + yl(RAkas, { s: k, w: 12.5, op }));
    g += yl(LAyol, { f: ART }) + PV.map((p) => yl(p, { s: ART, w: 9.5, uc: 'butt' })).join('') + yl(RA, { f: VEN });
    g += yl(DIS + RV + LV, { f: KAS, eo: 1 }) + akt('ven', (k, op) => yl(DIS + RV + LV, { f: k, eo: 1, op })) + yl(DIS, { s: KENAR, w: 2 });
    g += yl(RV, { f: VEN, s: KENAR, w: 1.4 }) + yl(LV, { f: ART, s: KENAR, w: 1.4 });
    /* trabeküller ve papiller kas izlenimi */
    g += yl(`M${R1(124 + 8 * r)} ${R1(262 - 8 * r)}L137 246M${R1(146 + 5 * r)} ${R1(280 - 9 * r)}L154 262M${R1(176)} ${R1(287 - 8 * r)}L172 270`, { s: KAS, w: 4.5 });
    g += yl(`M${R1(250 - 16 * l)} 262L${R1(238 - 12 * l)} 236M${R1(212 + 10 * s)} 268L${R1(216 + 7 * s)} 242`, { s: KAS, w: 7 });
    /* kapak ağızları ve yaprakçıklar */
    g += yl('M103 201L143 182L148 193L107 213Z', { f: VEN }) + yl('M191 168L240 163L242 180L194 186Z', { f: ART });
    const yap = o.acik ? 'M103 207C110 216 114 226 118 234M146 188C142 200 142 210 144 220M192 177C198 190 204 202 208 214M241 170C240 184 236 198 232 210'
      : 'M103 207C112 214 120 211 126 205M146 188C142 199 134 205 126 205M192 177C200 189 211 188 217 180M241 170C238 184 228 188 217 180';
    g += yl(yap, { s: KENAR, w: 2.6 });
    if (o.ileti) {
      g += yl('M78 94C100 110 130 140 147 174M78 94C78 132 98 154 147 174M78 94C56 130 70 180 147 174', { s: 'var(--accent)', w: 1.4, k: '3 3' })
        + yl('M147 176L164 193M164 193C174 222 182 256 190 283M164 193C186 226 206 262 226 300C246 312 270 290 276 240M190 283C172 302 130 290 104 246', { s: 'var(--accent)', w: 2 })
        + `<circle cx="78" cy="94" r="6" style="fill:var(--accent);stroke:var(--paper);stroke-width:1.5"/><circle cx="147" cy="176" r="5" style="fill:var(--accent);stroke:var(--paper);stroke-width:1.5"/>`;
    }
    return `<defs>${c}</defs>${g}`;
  }

  /* titreşimli uyarı cephesi: sarmal */
  function sarmal(x, y, r, a, renk, op = 1) {
    const p = [];
    for (let i = 0; i <= 16; i++) { const q = a + (i / 16) * 4.4, rr = r * (0.3 + 0.7 * i / 16); p.push([x + rr * Math.cos(q), y + rr * Math.sin(q)]); }
    const n = p.length - 1, e = p[n], b = p[n - 1], th = Math.atan2(e[1] - b[1], e[0] - b[0]);
    const k = (da) => `${R1(e[0] - 7 * Math.cos(th + da))} ${R1(e[1] - 7 * Math.sin(th + da))}`;
    return yl('M' + p.map((q) => R1(q[0]) + ' ' + R1(q[1])).join('L'), { s: renk, w: 3.4, op }) + yl(`M${k(0.6)}L${R1(e[0])} ${R1(e[1])}L${k(-0.6)}`, { s: renk, w: 3, op });
  }

  /* ICD / pil jeneratörü (64 × 58) */
  function jenerator(x, y, o = {}) {
    return `<g transform="translate(${x} ${y})">${o.isik ? `<rect x="-7" y="-7" width="76" height="76" rx="24" style="fill:var(--accent);opacity:${R1(o.isik * 5) / 10}"/>` : ''}
      <path d="M10 0H52Q62 0 62 10V18H0V10Q0 0 10 0Z" style="fill:${KILIF};stroke:${METAL2};stroke-width:1.6"/>
      <path d="M0 18H62V38Q62 62 36 62H26Q0 62 0 38Z" style="fill:${METAL};stroke:${METAL2};stroke-width:1.6"/>
      <path d="M8 24H30" style="stroke:var(--paper);stroke-width:3;opacity:.45;stroke-linecap:round"/>
      <circle cx="12" cy="9" r="4" style="fill:${METAL2}"/><circle cx="28" cy="9" r="4" style="fill:${METAL2}"/></g>`;
  }
  /* elektrot: yalıtkan + iletken; bobin: [u0, u1] şok bobini */
  function elektrot(S, pts, o = {}) {
    let g = S.cizgi(pts, { renk: METAL2, w: o.w || 5 }) + S.cizgi(pts, { renk: o.renk || KILIF, w: (o.w || 5) - 2 });
    if (o.bobin) {
      const b = kes(S, pts, o.bobin[0], o.bobin[1]);
      g += S.cizgi(b, { renk: METAL2, w: 8 }) + yl(S.d(b), { s: o.bobinRenk || METAL, w: 6, k: '2 2.4', uc: 'butt' });
    }
    const e = pts[pts.length - 1];
    if (o.uc !== false) g += `<circle cx="${R1(e[0])}" cy="${R1(e[1])}" r="4.6" style="fill:${o.ucRenk || METAL2};stroke:var(--paper);stroke-width:1.4"/>`;
    return g;
  }
  const parla = (x, y, r, op, renk = 'var(--accent)') => `<circle cx="${R1(x)}" cy="${R1(y)}" r="${R1(r)}" style="fill:${renk};opacity:${R1(op * 5.5) / 10}"/><circle cx="${R1(x)}" cy="${R1(y)}" r="${R1(r * 0.5)}" style="fill:${renk};opacity:${R1(op * 9) / 10}"/>`;

  /* kayan monitör izi: f(zaman) ≈ −1…1; sağ kenar = son */
  function serit(x, y, w, h, f, son, pencere, o = {}) {
    const n = Math.max(Math.round(w / 1.6), Math.ceil(pencere * 160)), oy = o.orta ?? 0.62, gen = h * (o.gen ?? 0.46);
    let d = '';
    for (let i = 0; i <= n; i++) {
      const z = son - pencere + (pencere * i) / n;
      if (o.sinir != null && z > o.sinir) break;
      const v = f(z); if (v == null) continue;
      d += (d ? 'L' : 'M') + R1(x + (w * i) / n) + ' ' + R1(cl(y + h * oy - v * gen, y + 4, y + h - 4));
    }
    let iz = '';
    for (let q = x + 20; q < x + w; q += 20) iz += `M${q} ${y}V${y + h}`;
    for (let q = y + 20; q < y + h; q += 20) iz += `M${x} ${q}H${x + w}`;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:var(--screen);stroke:var(--screen-line);stroke-width:1.5"/>` + yl(iz, { s: 'var(--screen-line)', w: 1, op: 0.75 }) + yl(d, { s: o.renk || '#5BE08C', w: 2.3 });
  }

  /* model EKG'ler */
  const vuru = (b) => 0.13 * gs(b, 0.1, 0.028) - 0.12 * gs(b, 0.228, 0.01) + gs(b, 0.25, 0.013) - 0.24 * gs(b, 0.275, 0.012) + 0.26 * gs(b, 0.48, 0.055);
  const qrs = (b) => -0.1 * gs(b, -0.022, 0.01) + gs(b, 0, 0.013) - 0.22 * gs(b, 0.025, 0.012);
  const vfIz = (z) => (0.36 * Math.sin(29 * z) + 0.28 * Math.sin(38.6 * z + 1) + 0.22 * Math.sin(21 * z + 2)) * (0.75 + 0.35 * Math.sin(3.1 * z));
  const EKG = {
    sinus: (z) => vuru(mod(z, 0.8)),
    odak: (z) => { const b = mod(z, 0.42); return 0.2 * gs(b, 0.05, 0.022) + qrs(b - 0.16) + 0.2 * gs(b, 0.3, 0.035); },
    aks: (z) => { const b = mod(z, 0.38); return qrs(b - 0.08) - 0.2 * gs(b, 0.19, 0.016) + 0.2 * gs(b, 0.27, 0.035); },
    flatter: (z) => 0.17 - 0.36 * mod(z * 5, 1) + 0.95 * qrs(mod(z, 0.4) - 0.13),
    af: (z) => {
      let v = 0.05 * (Math.sin(41 * z) + Math.sin(53 * z + 1) + Math.sin(67 * z + 2));
      const k0 = Math.round(z / 0.55);
      for (let k = k0 - 2; k <= k0 + 2; k++) { const b = z - k * 0.55 - 0.14 * Math.sin(k * 2.4) - 0.08 * Math.sin(k * 5.1); v += qrs(b) + 0.14 * gs(b, 0.2, 0.045); }
      return v;
    },
    vt: (z) => { const q = 2 * Math.PI * mod(z, 0.34) / 0.34; return 0.72 * Math.sin(q) + 0.2 * Math.sin(2 * q + 0.6); },
    tors: (z) => Math.sin(2 * Math.PI * z / 0.25) * (Math.sin(Math.PI * z / 2)) * 0.95,
    vf: vfIz
  };

  /* kit sahnesine ek düğme; durağan (azaltılmış hareket / duraklatılmış) hâlde de yeniden çizdirir */
  function dugme(el, ad, fn) {
    let row = el.querySelector('.sk-alt .btn-row');
    if (!row) { row = document.createElement('div'); row.className = 'btn-row'; el.querySelector('.sk-alt').appendChild(row); }
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'btn'; b.textContent = ad;
    b.addEventListener('click', (e) => { e.stopPropagation(); fn(); const s = el.querySelector('[data-s][aria-pressed="true"]'); if (s) s.click(); });
    row.prepend(b);
    return b;
  }

  /* ---------- 1) odak ve devre ---------- */
  VIZ.kl38b_devre = (el) => {
    const st = { r: null, abl: false }; let btn = null;
    const HALKA = {
      aks: yol([[150, 180], [172, 232], [206, 290], [250, 306], [278, 250], [272, 196], [262, 160], [266, 124], [222, 104], [172, 122], [156, 150], [150, 180]], 8),
      flatter: yol([[144, 168], [134, 112], [94, 88], [56, 112], [46, 165], [62, 202], [92, 204], [144, 168]], 8),
      vt: yol([[278, 216], [288, 232], [282, 254], [266, 252], [262, 232], [278, 216]], 8)
    };
    const KAT = {
      odak: yol([[66, 350], [66, 270], [68, 205], [98, 162], [140, 142], [178, 138], [224, 130], [258, 120]]),
      aks: yol([[66, 350], [66, 270], [68, 205], [98, 162], [140, 142], [178, 138], [222, 142], [256, 162]]),
      flatter: yol([[66, 350], [66, 280], [60, 214], [70, 184], [86, 192], [88, 206]])
    };
    const AFy = [[66, 122], [104, 120], [62, 172], [118, 166], [198, 130], [232, 146], [252, 122]], VFy = [[112, 240], [140, 282], [172, 232], [196, 302], [244, 310], [271, 262], [268, 202], [218, 250]];
    const BILGI = {
      sinus: ['Ritmo sinusal', '60–100/min'], odak: ['Taquicardia focal', 'se propaga desde un único foco pequeño'], aks: ['Circuito de vía accesoria', 'entre aurícula y ventrículo'],
      flatter: ['Aleteo auricular, conducción 2:1', 'aurícula 300 · ventrículo 150 lpm'], af: ['Fibrilación auricular', 'sin onda P, intervalos irregulares'], vt: ['TV monomorfa', 'QRS ancho y uniforme'],
      tors: ['Torsades de pointes', 'amplitud y eje cambian en forma de huso'], vf: ['Fibrilación ventricular', 'QRS no identificable']
    };
    const MET = {
      sinus: `El impulso normal sale del nodo sinusal a 60–100 lpm y se retrasa en el nodo AV. ${K8(256)}`,
      odak: `En una arritmia focal, el impulso anormal nace en una zona pequeña. ${K8(256)}`,
      aks: `La vía accesoria puede formar un circuito grande entre la aurícula y el ventrículo. ${K8(256)}`,
      flatter: `Las ondas de aleteo son de 250–350/min; con conducción 2:1, la frecuencia ventricular suele ser de 150 lpm. ${K8(257)}`,
      af: `La FA es la taquiarritmia de complejo estrecho más frecuente en la población general. ${K8(257)}`,
      vt: `En la cardiopatía coronaria, el circuito de reentrada suele estar en el miocardio ventricular. ${K8(257)}`,
      tors: `Las torsades son una TV polimorfa; pueden aparecer por fármacos o alteraciones electrolíticas. ${K8(257)}`,
      vf: `En la FV hay numerosas ondas dispersas al azar; supone el 80–85% de las muertes cardiacas súbitas. ${K8(258)}`
    };
    const bitir = SEKIL.sahne(el, {
      vb: [640, 372], vbDar: [380, 530], hareket: true, baslik: 'Origen de la arritmia en el corazón y su aspecto en el ECG',
      secenek: { id: 'r', ad: 'Ritmo', liste: [{ d: 'sinus', ad: 'Sinusal' }, { d: 'odak', ad: 'Foco' }, { d: 'aks', ad: 'Vía accesoria' }, { d: 'flatter', ad: 'Aleteo' }, { d: 'af', ad: 'FA' }, { d: 'vt', ad: 'TV monomorfa' }, { d: 'tors', ad: 'Torsades' }, { d: 'vf', ad: 'FV' }] },
      metin: (p) => (st.abl && st.r === p.r ? `Si el catéter inactiva con éxito el foco o la vía, la arritmia puede terminar. ${K8(256)}` : MET[p.r]),
      ciz: (S, t, p) => {
        if (p.r !== st.r) { st.r = p.r; st.abl = false; }
        const ablOlur = !!KAT[p.r]; if (btn) btn.disabled = !ablOlur || st.abl;
        const z = t * 0.45, son = st.abl && t > 2.2, zk = 2.2 * 0.45, r = son ? 'sinus' : p.r;
        const akt = [], ekle = (x, y, b, hiz, en, tur) => { const q = b * hiz; if (b > 0 && q - en < 260) akt.push({ x, y, r1: q, r0: q - en, [tur]: 1 }); };
        const zs = son ? z - zk : z; let ust = '';
        if (r === 'sinus') { const b = mod(zs, 0.8); ekle(78, 94, b - 0.03, 1300, 90, 'atr'); ekle(186, 262, b - 0.21, 1200, 100, 'ven'); }
        if (r === 'odak') { const b = mod(z, 0.42); ekle(262, 116, b, 1300, 80, 'atr'); ekle(186, 262, b - 0.14, 1200, 100, 'ven'); ust += parla(262, 116, 9 + 4 * Math.sin(z * 15), 0.9, 'var(--crit)'); }
        if (r === 'flatter') ekle(186, 262, mod(z, 0.4) - 0.1, 1200, 100, 'ven');
        if (r === 'vt') ekle(276, 234, mod(z, 0.34), 900, 110, 'ven');
        if (r === 'tors') { const a = Math.PI * z / 2; ekle(200 + 70 * Math.cos(a), 250 + 45 * Math.sin(a), mod(z, 0.25), 1100, 90, 'ven'); }
        if (HALKA[r]) {
          const T = { aks: 0.38, flatter: 0.2, vt: 0.34 }[r], H = HALKA[r], u = mod(z / T, 1);
          ust += S.cizgi(H, { renk: 'crit', w: 2, kesik: true });
          for (let k = 16; k >= 0; k--) { const q = S.boyunca(H, mod(u - k * 0.014, 1)), m = (r === 'vt' ? 4 : 7) * (1 - k / 20); ust += `<circle cx="${R1(q[0])}" cy="${R1(q[1])}" r="${R1(m)}" style="fill:var(--crit);opacity:${R1((1 - k / 18) * 10) / 10}"/>`; }
        }
        if (p.r === 'aks') ust = yl('M260 156C270 164 274 172 276 184', { s: 'var(--c-clin)', w: 7 }) + ust;
        if (r === 'vt') ust = yl('M274 224C281 222 284 234 279 244C273 250 267 244 269 234Z', { f: SKAR, s: METAL2, w: 1.4 }) + ust;
        if (r === 'af') AFy.forEach((q, i) => { ust += sarmal(q[0] + 5 * Math.sin(z * 3 + i * 2), q[1] + 5 * Math.cos(z * 2.3 + i), 11 + (i % 3) * 2, z * (i % 2 ? 11 : -9) + i, 'var(--crit)'); });
        if (r === 'vf') VFy.forEach((q, i) => { ust += sarmal(q[0] + 6 * Math.sin(z * 2.7 + i * 2), q[1] + 6 * Math.cos(z * 2.1 + i), 12 + (i % 3) * 2, z * (i % 2 ? 10 : -8) + i, 'var(--crit)'); });
        if (st.abl && KAT[p.r]) {
          const K = KAT[p.r], e = K[K.length - 1], u = ez(t / 1.2);
          if (t > 1.2) ust += `<circle cx="${e[0]}" cy="${e[1]}" r="${R1(9 * ez((t - 1.2) / 1))}" style="fill:${SKAR};stroke:var(--crit);stroke-width:2.5"/>`;
          const b = kes(S, K, 0, Math.max(0.05, u)), m = b[60];
          ust += S.cizgi(b, { renk: METAL2, w: 6.5 }) + S.cizgi(b, { renk: KILIF, w: 4 }) + `<circle cx="${R1(m[0])}" cy="${R1(m[1])}" r="5" style="fill:${METAL2};stroke:var(--paper);stroke-width:1.5"/>`;
          if (t > 1.2 && t < 2.2) ust += parla(e[0], e[1], 15 + 3 * Math.sin(t * 30), 0.8);
        }
        const ox = S.dar ? 26 : 4, oy = S.dar ? 8 : 12;
        let g = grup(ox, oy, 1, kalp('devre', { ileti: 1, akt }) + ust);
        const et = (x, y, s, o) => { g += S.t(ox + x, oy + y, s, { c: 'b k', ...o }); };
        if (r === 'sinus' && !st.abl) { et(92, 128, ['Nodo', 'sinusal'], { a: 'middle', lh: 15 }); et(136, 186, 'Nodo AV', { a: 'end' }); et(218, 140, 'Aurícula izquierda', { a: 'middle' }); et(222, 232, ['Ventrículo', 'izquierdo'], { a: 'middle' }); }
        if (r === 'odak') et(250, 148, 'Foco', { a: 'end', renk: 'crit' });
        if (p.r === 'aks' && !st.abl) et(228, 154, 'Vía accesoria', { a: 'middle', renk: 'clin' });
        if (r === 'vt') et(254, 226, 'Circuito', { a: 'end' });
        const B = st.abl ? (son ? ['Ritmo sinusal', 'origen destruido'] : [BILGI[p.r][0], 'ablación en curso']) : BILGI[p.r];
        const sx = S.dar ? 8 : 342, sy = S.dar ? 390 : 112, sw = S.dar ? 364 : 288, sh = S.dar ? 100 : 130;
        const F = (q) => (st.abl && q > zk ? (q - zk < 0.12 ? 0 : EKG.sinus(q - zk)) : EKG[p.r](q));
        g += S.t(sx, sy - 12, B[0], { c: 'b' }) + serit(sx, sy, sw, sh, F, z, S.dar ? 2.6 : 2.3) + S.t(sx, sy + sh + 22, B[1], { c: 'k m' });
        return g;
      }
    });
    btn = dugme(el, 'Aplicar ablación', () => { st.abl = true; });
    btn.disabled = true;
    return bitir;
  };

  /* ---------- 2) resenkronizasyon ---------- */
  VIZ.kl38b_crt = (el) => {
    const st = { son: 'k', g: 0 };
    const cep = [[300, -24], [262, -36], [190, -36], [120, -34], [92, -14]];
    const eRA = yol([...cep, [90, 40], [84, 92], [70, 142], [86, 156], [108, 138], [112, 116]]);
    const eRV = yol([...cep, [88, 40], [84, 110], [98, 172], [126, 214], [154, 258], [186, 284]]);
    const eLV = yol([...cep, [93, 40], [96, 110], [112, 170], [142, 184], [196, 180], [250, 172], [276, 186], [286, 222], [283, 254]]);
    const VENA = 'M300 -24C240 -40 160 -42 120 -34C98 -30 89 -14 89 8';
    const SATIR = [['VS', 1], ['Presión de pulso', 1], ['IC', 1], ['Fracción de eyección', 1], ['T. de llenado', 1], ['PCP', -1], ['Insuficiencia mitral', -1], ['Consumo de energía', 0]];
    const T = 2.4, kas = (f, b) => { const q = (f - b) / 0.34; return q > 0 && q < 1 ? Math.sin(Math.PI * q) : 0; };
    return SEKIL.sahne(el, {
      vb: [640, 452], vbDar: [380, 892], hareket: true, baslik: 'Disincronía y estimulación biventricular',
      secenek: { id: 'c', ad: 'TRC', liste: [{ d: 'k', ad: 'TRC apagada' }, { d: 'a', ad: 'TRC encendida' }] },
      metin: (p) => (p.c === 'a' ? `La estimulación simultánea aumenta el volumen sistólico y el índice cardiaco, y no aumenta el consumo de energía del miocardio. ${K8(259)} El tiempo de llenado se alarga, y la presión capilar pulmonar (PCP) y la insuficiencia mitral disminuyen. ${K8(256)}` : `La contracción descoordinada reduce la eficacia del ventrículo. ${K8(256)}`),
      ciz: (S, t, p) => {
        const ac = p.c === 'a'; if (p.c !== st.son) { st.bas = st.g; st.son = p.c; }
        st.g = S.lerp(st.bas || 0, ac ? 1 : 0, ez(t / 0.9));
        const f = mod(t === 99 ? 1.0 : t, T) / T, bs = 0.3, bl = ac ? 0.3 : 0.52;
        const s = kas(f, bs), l = kas(f, bl), r = kas(f, bs + 0.02), sist = f > bs + 0.02 && f < bl + 0.3;
        const akt = [], q = (f - bs + 0.05) * 620;
        if (q > 0 && f < 0.85) {
          const op = f > 0.68 ? (0.85 - f) / 0.17 : 1;
          if (ac) { akt.push({ x: 188, y: 284, r0: 0, r1: Math.min(q, 108), ven: 1, op, renk: 'var(--c-basic)' }); akt.push({ x: 284, y: 250, r0: 0, r1: Math.min(q, 96), ven: 1, op, renk: 'var(--c-clin)' }); }
          else akt.push({ x: 168, y: 222, r0: 0, r1: Math.min(Math.max(0, q) * 0.62, 190), ven: 1, op, renk: 'var(--c-basic)' });
        }
        if (f > 0.04 && f < 0.28) akt.push({ x: 112, y: 116, r0: (f - 0.04) * 900 - 80, r1: (f - 0.04) * 900, atr: 1 });
        let ek = '';
        if (sist) {
          const k = ac ? 0.3 : 1, n = Math.sin(Math.PI * cl((f - bs) / (bl + 0.3 - bs)));
          ek += yl(`M213 178C${R1(204 - 10 * k)} ${R1(168 - 20 * k * n)} ${R1(206 - 8 * k)} ${R1(160 - 42 * k * n)} 216 ${R1(158 - 46 * k * n)}C${R1(228 + 8 * k)} ${R1(160 - 42 * k * n)} ${R1(228 + 10 * k)} ${R1(168 - 20 * k * n)} 221 178Z`, { f: KAN, op: 0.8 });
          ek += S.akis([[158, 160], [140, 110], [136, 66], [152, 42], [176, 32], [216, 28], [240, 48], [248, 84]], t, { n: ac ? 7 : 4, r: ac ? 5.6 : 3.4, hiz: ac ? 0.9 : 0.6, renk: KAN });
        }
        const el2 = elektrot(S, eRA, { w: 4.4, ucRenk: 'var(--accent)' }) + elektrot(S, eLV, { w: 4.4, ucRenk: 'var(--c-clin)' }) + elektrot(S, eRV, { w: 4.4, ucRenk: 'var(--c-basic)' });
        const at = f > 0.02 && f < 0.1 ? parla(112, 116, 15, 0.9) : '';
        const vt = ac && f > bs - 0.06 && f < bs + 0.05 ? parla(186, 284, 18, 0.9, 'var(--c-basic)') + parla(283, 254, 18, 0.9, 'var(--c-clin)') : '';
        const vena = yl(VENA, { s: KENAR, w: 25, uc: 'butt' }) + yl(VENA, { s: VEN, w: 20, uc: 'butt' });
        const ox = S.dar ? 4 : 2, oy = 66, k = 0.98;
        let g = grup(ox, oy, k, vena + kalp('crt', { s, l, r, acik: !sist, akt }) + yl('M80 0H98', { s: VEN, w: 12, uc: 'butt' }) + ek + el2 + at + vt + jenerator(296, -56));
        if (!ac && sist) g += S.t(ox + 258 * k, oy + 130 * k, 'IMi', { a: 'middle', c: 'b k', renk: 'crit' });
        /* elektrot anahtarı */
        const ly = S.dar ? 424 : 438, anah = [['Aurícula derecha', 'var(--accent)', 10], ['Ápex del VD', 'var(--c-basic)', 118], ['Pared lateral del VI', 'var(--c-clin)', S.dar ? 10 : 262]];
        anah.forEach((a, i) => { const y = ly + (S.dar && i === 2 ? 22 : 0); g += `<circle cx="${a[2] + 5}" cy="${y - 5}" r="5.5" style="fill:${a[1]}"/>` + S.t(a[2] + 16, y, a[0], { c: 'k' }); });
        /* duvar hareketi */
        const X = S.dar ? 10 : 384, W = S.dar ? 360 : 246, Y = S.dar ? 476 : 24;
        g += S.t(X, Y, 'Contracción de las paredes', { c: 'b k' });
        const iz = (b, y, renk) => { const a = []; for (let i = 0; i <= 80; i++) a.push([X + W * i / 80, y - 34 * kas(i / 80, b)]); return S.cizgi([[X, y], [X + W, y]], { renk: 'line', w: 1 }) + S.cizgi(a, { renk, w: 3 }); };
        g += iz(bs, Y + 52, 'basic') + iz(bl, Y + 102, 'clin') + S.t(X, Y + 40, 'Tabique', { c: 'k', renk: 'basic' }) + S.t(X, Y + 90, 'Pared lateral', { c: 'k', renk: 'clin' });
        [[bs, Y + 18], [bl, Y + 68]].forEach((b) => { const x = X + W * (b[0] + 0.17); g += S.cizgi([[x, b[1] - 4], [x, Y + 102]], { renk: 'muted', w: 1.2, kesik: true }); });
        g += S.cizgi([[X + W * f, Y + 8], [X + W * f, Y + 106]], { renk: 'accent', w: 2 });
        /* etkiler: orta çizgi = CRT kapalı */
        const Y2 = Y + 140, bx = X + W - 54;
        g += S.t(X, Y2, ac ? 'Sentido del cambio con la TRC' : 'Línea: TRC apagada (basal)', { c: 'b k' }) + S.cizgi([[bx, Y2 + 8], [bx, Y2 + 20 + 30 * SATIR.length]], { renk: 'muted', w: 1.5 });
        SATIR.forEach((a, i) => {
          const y = Y2 + 28 + i * 30, w = 46 * a[1] * st.g, c = a[1] > 0 ? 'var(--ok)' : 'var(--c-basic)';
          g += S.t(X, y + 5, a[0], { c: 'k' });
          g += `<rect x="${bx - 46}" y="${y - 8}" width="92" height="16" rx="4" style="fill:var(--line);opacity:.55"/>` + S.cizgi([[bx, y - 10], [bx, y + 10]], { renk: 'muted', w: 2 });
          if (a[1]) g += `<rect x="${R1(Math.min(bx, bx + w))}" y="${y - 8}" width="${R1(Math.abs(w))}" height="16" rx="4" style="fill:${c}"/>`;
          if (st.g > 0.85) g += S.t(a[1] < 0 ? bx + 12 : a[1] ? bx - 12 : bx, y + 5, a[1] > 0 ? '↑' : a[1] < 0 ? '↓' : 'No aumenta', { a: 'middle', c: 'b' });
        });
        return g;
      }
    });
  };

  /* ---------- 3) pacing ve defibrilasyon ---------- */
  VIZ.kl38b_sok = (el) => {
    const st = { m: null, n: 0, gecmis: [], sonuc: null }; let btn = null;
    const YER = [[110, 240], [138, 280], [168, 222], [186, 270], [214, 312], [254, 300], [272, 254], [268, 200]];
    const hat = yol([[89, -10], [88, 50], [84, 110], [98, 172], [124, 214], [152, 256], [185, 283]]);
    const cap = 114, uz = (q) => Math.hypot(q[0] - 152, q[1] - 252);
    const bitir = SEKIL.sahne(el, {
      vb: [640, 350], vbDar: [380, 568], hareket: true, baslik: 'Tejido activado por la estimulación y la desfibrilación',
      secenek: { id: 'm', ad: 'Estímulo', liste: [{ d: 'p', ad: 'Estimulación (diástole)' }, { d: 'd', ad: 'Desfibrilación (FV)' }] },
      metin: (p, t) => {
        if (p.m === 'p') return `En la diástole basta estimular una masa pequeña; la onda se propaga por sí sola. ${K8(260)}`;
        const x = `La descarga debe interrumpir a la vez la mayoría de los numerosos frentes de onda. La misma energía puede tener éxito una vez y fracasar otra. ${K8(260)}`;
        return st.sonuc == null || t < 1.4 ? x : (st.sonuc ? '<b>Descarga eficaz.</b> ' : '<b>Descarga ineficaz. La FV continúa.</b> ') + 'Vea el otro resultado posible con la misma energía. ' + x;
      },
      ciz: (S, t, p) => {
        if (p.m !== st.m) { st.m = p.m; st.sonuc = null; }
        if (btn) btn.disabled = p.m === 'p';
        const akt = []; let ust = '';
        const vuruAkt = (b) => { const q = b * 240; if (q > 0) akt.push({ x: 185, y: 283, r0: q - 95, r1: q, ven: 1 }); };
        const pace = p.m === 'p', atis = st.sonuc != null && !pace;
        if (pace) { const b = mod(t, 2.2); if (b < 0.35) ust += parla(185, 283, 13, 1 - b * 1.5); vuruAkt(b - 0.1); }
        else {
          const R = cap;
          if (atis && t < 0.5) akt.push({ x: 152, y: 252, r0: 0, r1: R, ven: 1, op: 1 - t * 1.2 });
          if (!atis) ust += `<circle cx="152" cy="252" r="${R}" style="fill:none;stroke:var(--accent);stroke-width:2;stroke-dasharray:7 5"/>`;
          YER.forEach((q, i) => {
            let op = 1;
            if (atis) { const ic = uz(q) < R; op = ic ? (st.sonuc ? 0 : ez((t - 1.4) / 1.2)) : (st.sonuc ? 1 - ez(t / 0.6) : 1); }
            if (op > 0.03) ust += sarmal(q[0] + 4 * Math.sin(t * 1.4 + i * 2), q[1] + 4 * Math.cos(t * 1.1 + i), 11 + (i % 3) * 1.5, t * (i % 2 ? 5 : -4.2) + i, 'var(--crit)', op);
          });
          if (atis && st.sonuc && t > 1.2) vuruAkt(mod(t * 0.55 - 0.6, 0.8) / 0.55 - 0.38);
        }
        const k = S.dar ? 1.35 : 1.5, ox = S.dar ? -62 : -100, oy = S.dar ? -150 : -172;
        let g = grup(ox, oy, k, kalp('sok', { akt }) + elektrot(S, hat, { w: 6, bobin: [0.66, 0.93], bobinRenk: !pace && atis && t < 0.5 ? 'var(--accent)' : METAL }) + ust);
        const X = S.dar ? 10 : 372, W = S.dar ? 360 : 258, Y = S.dar ? 354 : 104;
        const T0 = t * 0.55, F = pace ? (z) => { const b = mod(z, 1.21); return gs(b, 0.04, 0.006) * 0.55 + 0.8 * gs(b, 0.12, 0.035) - 0.4 * gs(b, 0.21, 0.04) + 0.22 * gs(b, 0.45, 0.07); }
          : atis ? (z) => (z < 0 ? vfIz(z) : z < 0.04 ? 1.2 : z < 0.1 ? -0.5 : st.sonuc ? (z < 0.6 ? 0 : EKG.sinus(z - 0.6)) : vfIz(z) * (0.35 + 0.65 * ez((z - 0.1) / 1.2))) : vfIz;
        g += S.t(X, Y - 10, pace ? 'Ritmo estimulado' : 'ECG', { c: 'b k' }) + serit(X, Y, W, 84, F, T0, 2.4, { orta: 0.55, gen: 0.42 });
        if (!pace) {
          const y = Y + 132; g += S.t(X, y - 18, 'Últimos 5 intentos', { c: 'b k' });
          for (let i = 0; i < 5; i++) {
            const d = st.gecmis[i], x = X + 20 + i * (S.dar ? 66 : 52), gor = d && !(i === st.gecmis.length - 1 && t < 1.4);
            g += S.daire(x, y + 10, 16, { dolgu: gor ? (d.s ? 'ok-soft' : 'crit-soft') : 'paper', renk: gor ? (d.s ? 'ok' : 'crit') : 'line' });
            if (gor) g += yl(d.s ? `M${x - 7} ${y + 10}L${x - 2} ${y + 16}L${x + 8} ${y + 3}` : `M${x - 6} ${y + 4}L${x + 6} ${y + 16}M${x + 6} ${y + 4}L${x - 6} ${y + 16}`, { s: d.s ? 'var(--ok)' : 'var(--crit)', w: 3 }) + S.t(x, y + 44, d.s ? 'Revertida' : 'FV', { a: 'middle', c: 'k m' });
          }
          g += S.t(X, y + 64, 'Misma energía, resultados de ejemplo', { c: 'k m' });
        } else g += S.t(X, Y + 110, ['El estímulo comienza en la punta del electrodo', 'y se propaga por el músculo.'], { c: 'k' });
        return g;
      }
    });
    btn = dugme(el, 'Dar descarga', () => {
      st.sonuc = st.n++ % 2 === 0;
      st.gecmis.push({ s: st.sonuc }); if (st.gecmis.length > 5) st.gecmis.shift();
    });
    btn.disabled = true;
    return bitir;
  };

  /* ---------- 4) yöntem seçimi ---------- */
  VIZ.kl38b_secim = (el) => {
    /* küçük cihaz ikonları (72 × 60) */
    const IKON = [
      (S) => grup(2, 2, 0.6, jenerator(0, 4)) + elektrot(S, yol([[12, 8], [26, -2], [50, 4], [58, 26], [52, 46], [66, 54]]), { w: 4 }),
      (S) => grup(2, 2, 0.6, jenerator(0, 4)) + elektrot(S, yol([[12, 8], [26, -2], [50, 4], [58, 26], [52, 46], [66, 54]]), { w: 4, bobin: [0.5, 0.85] }),
      (S) => { const a = yol([[2, 50], [22, 46], [42, 30], [70, 8]]), b = kes(S, a, 0, 0.66), e = b[60]; return S.cizgi(b, { renk: METAL2, w: 15 }) + S.cizgi(b, { renk: KILIF, w: 12 }) + S.cizgi(a, { renk: METAL2, w: 5 }) + parla(e[0], e[1], 9, 0.8, 'var(--crit)'); },
      (S) => { const a = yol([[2, 12], [20, 22], [34, 44], [54, 48], [62, 28]]); let g = S.cizgi(a, { renk: METAL2, w: 6 }) + S.cizgi(a, { renk: KILIF, w: 3.6 }); [0.74, 0.82, 0.9].forEach((u) => { const q = S.boyunca(a, u); g += S.daire(q[0], q[1], 3.4, { dolgu: METAL, renk: METAL2, w: 1 }); }); return g + S.daire(62, 26, 5.5, { dolgu: METAL2, renk: 'paper' }) + parla(62, 18, 8, 0.6, 'var(--crit)'); }
    ];
    const AD = [['Marcapasos'], ['DAI'], ['Extracción', 'de electrodos'], ['Ablación']];
    const SORU = [['¿Está crítico o inestable', 'o precisa sedación', 'profunda?'], ['¿No tolera el decúbito horizontal,', 'necesita vigilancia estrecha', 'o está muy ansioso?']];
    const SON = [
      [['Anestesia local', '+ sedación'], ['Valorar cuidados anestésicos monitorizados,', 'rara vez anestesia general']],
      [['Local + midazolam, fentanilo;', 'anestesia más profunda para la prueba'], ['Posible anestesia general', '± línea arterial']],
      [['Anestesia general, monitorización', 'invasiva, sangre preparada'], ['Posible cirugía', 'cardiaca urgente']],
      [['Suele usarse anestesia general,', 'monitorización estándar'], ['Opción:', 'VJAF']]
    ];
    const MET = {
      '0h': `La mayoría de los marcapasos se implanta con anestesia local y sedación. ${K8(261)}`,
      '0e': `En el paciente crítico, inestable o que necesita sedación profunda pueden ser necesarios cuidados anestésicos monitorizados con un anestesiólogo; la anestesia general rara vez es necesaria. ${K8(261)}`,
      '1h': `Al anestésico local suelen añadirse midazolam y fentanilo; para la prueba dolorosa del dispositivo pueden ser necesarias sedación profunda o anestesia general. ${K8(262)} Los parches externos se colocan en todos los pacientes. ${K8(262)}`,
      '1e': `En el paciente que no puede permanecer en decúbito horizontal mucho tiempo, que necesita vigilancia estrecha durante la prueba o que está muy ansioso, puede considerarse la anestesia general; puede añadirse una línea arterial. ${K8(262)} Los parches externos se colocan en todos los pacientes. ${K8(262)}`,
      '2': `La anestesia general con monitorización invasiva es la opción prudente; con frecuencia se hacen pruebas cruzadas y existe la posibilidad de cirugía cardiaca urgente. ${K8('261–262')}`,
      '3': `En la mayoría de los casos se aseguran anestesia general, monitorización estándar y un acceso vascular adecuado. ${K8(263)} La VJAF es una opción sólida. ${K8(264)}`
    };
    return SEKIL.sahne(el, {
      vb: [640, 520], vbDar: [380, 450], baslik: 'Técnica anestésica según el procedimiento y el paciente',
      secenek: { id: 'y', ad: 'Procedimiento y paciente', liste: [{ d: '0h', ad: 'Marcapasos · procedimiento estándar' }, { d: '0e', ad: 'Marcapasos · paciente crítico' }, { d: '1h', ad: 'DAI · candidato a cuidados anestésicos monitorizados' }, { d: '1e', ad: 'DAI · no tolera el decúbito horizontal' }, { d: '2', ad: 'Extracción de electrodos' }, { d: '3', ad: 'Ablación' }] },
      metin: (p) => MET[p.y],
      ciz: (S, t, p) => {
        const n = +p.y[0], d = p.y[1];
        const baklava = (x, y, w, h, s, on) => yl(`M${x - w} ${y}L${x} ${y - h}L${x + w} ${y}L${x} ${y + h}Z`, { f: on ? 'var(--accent-soft)' : 'var(--paper)', s: on ? 'var(--accent)' : 'var(--muted)', w: on ? 2.4 : 1.6 }) + `<g class="kl38b-yalin">${S.t(x, y - 11, s, { a: 'middle', c: on ? 'b k' : 'k', lh: 16 })}</g>`;
        const son = (x, y, w, h, s, on) => S.kutu(x, y, w, h, { dolgu: on ? 'ok-soft' : 'paper', renk: on ? 'ok' : 'muted', w: on ? 2.6 : 1.4, r: 14 }) + `<g class="kl38b-yalin">${S.t(x + w / 2, y + h / 2 - (s.length - 1) * 8 + 5, s, { a: 'middle', c: on ? 'b k' : 'k', lh: 16 })}</g>`;
        const ok = (a, on) => S.ok(a, { renk: on ? 'accent' : 'muted', w: on ? 3 : 1.6 });
        const op = (on, s) => `<g style="opacity:${on ? 1 : 0.55}">${s}</g>`;
        let g = '';
        if (S.dar) {
          for (let i = 0; i < 4; i++) {
            const x = i * 94 + 4, on = i === n;
            g += (on ? S.kutu(x, 4, 90, 104, { dolgu: 'accent-soft', renk: 'accent', w: 2, r: 12 }) : '') + op(on, grup(x + 10, 12, 1, IKON[i](S)) + `<g class="kl38b-yalin">${S.t(x + 45, AD[i].length > 1 ? 84 : 92, AD[i], { a: 'middle', c: 'b k', lh: 15 })}</g>`);
          }
          const x0 = n * 94 + 49;
          if (n < 2) {
            g += ok([[x0, 108], [x0, 124], [190, 124], [190, 142]], 1) + baklava(190, 212, 160, 70, SORU[n], 1);
            [['h', 92, 'No'], ['e', 288, 'Sí']].forEach((b, i) => { const on = d === b[0]; g += ok([[190, 282], [190, 304], [b[1], 304], [b[1], 336]], on) + S.t(b[1], 298, b[2], { a: 'middle', c: 'b k', renk: on ? 'accent' : 'muted' }); g += op(on, son(b[1] - 90, 340, 180, 74, n === 1 && i === 0 ? ['Local + midazolam,', 'fentanilo; anestesia más', 'profunda para la prueba'] : SON[n][i], on)); });
            if (n === 1) g += S.t(190, 438, 'En ambos casos: parches externos colocados', { a: 'middle', c: 'b k', renk: 'crit' });
          } else {
            g += ok([[x0, 108], [x0, 130], [190, 130], [190, 160]], 1) + son(70, 164, 240, 80, SON[n][0], 1) + ok([[190, 244], [190, 290]], 1) + son(95, 294, 190, 70, SON[n][1], 1);
          }
          return g;
        }
        for (let i = 0; i < 4; i++) {
          const cy = 66 + i * 130, on = i === n;
          if (i) g += S.cizgi([[10, cy - 65], [630, cy - 65]], { renk: 'line', w: 1 });
          g += op(on, grup(34, cy - 44, 1, IKON[i](S)) + S.t(70, cy + 34, AD[i].length > 1 ? 'Extracción de electrodos' : AD[i], { a: 'middle', c: 'b k' }));
          if (i === 1) g += op(on, S.rozet(70, cy + 54, 'parches externos colocados', { dolgu: 'crit-soft', renk: 'crit', yazi: 'ink' }));
          if (i < 2) {
            g += op(on, ok([[128, cy], [154, cy]], on) + baklava(264, cy, 108, 58, SORU[i], on));
            [['h', -32, 'No'], ['e', 32, 'Sí']].forEach((b, j) => { const y = on && d === b[0]; g += op(y, ok([[j ? 264 + 54 : 264 + 54, cy + (j ? 29 : -29)], [392, cy + b[1]]], y) + S.t(368, cy + b[1] + (j ? 17 : -8), b[2], { a: 'middle', c: 'b k' }) + son(396, cy + b[1] - 25, 236, 50, SON[i][j], y)); });
          } else g += op(on, ok([[128, cy], [166, cy]], on) + son(170, cy - 28, 222, 56, SON[i][0], on) + ok([[392, cy], [432, cy]], on) + son(436, cy - 28, 196, 56, SON[i][1], on));
        }
        return g;
      }
    });
  };

  /* ---------- 5) ICD implantasyon salonu (resim) ---------- */
  VIZ.kl38b_salon = (el) => SEKIL.cizim(el, {
    baslik: 'Equipo de implante de DAI en un maniquí de entrenamiento',
    giris: `Toque un número y lea por qué esa pieza está ahí. ${K8(262)}`,
    gorunumler: [{
      ad: 'Quirófano', resim: '../img/klinik/38b-salon.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 288, y: 382, ad: 'Parche externo del desfibrilador', metin: `Es necesario en todos los implantes de DAI; si falla el dispositivo implantado, la descarga se administra por aquí. ${K8(262)}` },
        { x: 896, y: 501, ad: 'Desfibrilador externo', metin: `Con anestesia general, el desfibrilador y el marcapasos transcutáneo deben estar disponibles de inmediato. ${K8(261)}` },
        { x: 297, y: 306, ad: 'Entrada del electrodo en la bolsa del dispositivo', metin: `Al abordar la vía subclavia puede aparecer neumotórax; también se observan perforación y taponamiento. ${K8(262)}` },
        { x: 393, y: 323, ad: 'Electrodo de ECG', metin: `Se utiliza un ECG de cinco derivaciones. ${K8(262)}` },
        { x: 596, y: 501, ad: 'Pulsioxímetro', metin: `Forma parte de la monitorización estándar. ${K8(262)}` },
        { x: 485, y: 493, ad: 'Línea arterial', metin: `En la anestesia general puede añadirse a la monitorización estándar; proporciona una vigilancia hemodinámica estrecha durante la prueba. ${K8(262)}` },
        { x: 234, y: 98, ad: 'Bomba de infusión', metin: `La FE suele ser inferior al 30%; puede ser necesario un vasopresor. ${K8(262)}` },
        { x: 201, y: 366, ad: 'Conexión del tubo traqueal', metin: `En el paciente que no puede estar tumbado mucho tiempo o que necesita vigilancia estrecha se considera la anestesia general. ${K8(262)}` }
      ]
    }]
  });

  /* ---------- 6) defibrilasyon eşiği testi ---------- */
  VIZ.kl38b_dft = (el) => {
    const hat = yol([[300, -24], [262, -36], [190, -36], [120, -34], [92, -14], [88, 50], [84, 110], [98, 172], [124, 214], [152, 256], [185, 283]]);
    const VENA = 'M300 -24C240 -40 160 -42 120 -34C98 -30 89 -14 89 8';
    const ped = (x, y, a, isik) => `<g transform="translate(${x} ${y}) rotate(${a})">${isik ? `<rect x="-38" y="-48" width="76" height="96" rx="20" style="fill:var(--accent);opacity:${R1(isik * 6) / 10}"/>` : ''}<rect x="-29" y="-39" width="58" height="78" rx="13" style="fill:var(--paper);stroke:${METAL2};stroke-width:2"/><rect x="-21" y="-31" width="42" height="62" rx="8" style="fill:${METAL};opacity:.75"/><path d="M-13 -20H13M-13 -8H13M-13 4H13M-13 16H13" style="stroke:var(--paper);stroke-width:1.6;opacity:.7"/><circle cx="0" cy="-35" r="5" style="fill:var(--crit)"/></g>`;
    const VFb = 2.4, SOK = 5.4, DIS = 8.4;
    return SEKIL.sahne(el, {
      vb: [640, 352], vbDar: [380, 652], hareket: true, sure: 13, dongu: false, baslik: 'Desarrollo de la prueba del umbral de desfibrilación',
      secenek: { id: 's', ad: 'Resultado', liste: [{ d: 'b', ad: 'Descarga interna eficaz' }, { d: 'f', ad: 'Descarga interna ineficaz' }] },
      metin: (p, t) => (t < (p.s === 'b' ? SOK : DIS) ? `La prueba muestra si el dispositivo puede terminar la arritmia. ${K8(262)}` : p.s === 'b' ? `El dispositivo terminó la arritmia por sí mismo. ${K8(262)} Como la descarga puede ser muy dolorosa, pueden ser necesarias sedación profunda o anestesia general. ${K8(262)}` : `La descarga interna no bastó; se administra una descarga por los parches externos colocados de antemano. ${K8(262)}`),
      ciz: (S, t, p) => {
        const don = (p.s === 'b' ? SOK : DIS) + 0.5, vf = t > VFb && t < don;
        const ekg = (z) => {
          if (z < 0) return null;
          if (z < VFb) return EKG.sinus(z);
          if (z >= SOK && z < SOK + 0.06) return 1.3; if (z >= SOK + 0.06 && z < SOK + 0.14) return -0.8;
          if (p.s === 'f' && z >= DIS && z < DIS + 0.06) return 1.3; if (p.s === 'f' && z >= DIS + 0.06 && z < DIS + 0.14) return -0.8;
          return z < don - 0.36 ? vfIz(z * 0.8) : z < don ? 0 : EKG.sinus(z - don);
        };
        const art = (z) => {
          if (z < 0) return null;
          const nab = (b) => { b = mod(b, 0.8); return b < 0.16 ? ez(b / 0.16) : Math.exp(-(b - 0.16) * 2.4) * 0.85 + 0.15 * gs(b, 0.38, 0.04) + 0.15 * (1 - b / 0.8) * 0.5; };
          const a = z < VFb + 0.3 ? 1 : z < don + 0.3 ? 0 : 0.35 + 0.65 * ez((z - don - 0.3) / 2.6);
          const taban = z < VFb + 0.25 ? 0.25 : z < don + 0.3 ? -0.45 + 0.7 * Math.exp(-(z - VFb - 0.25) * 0.9) : -0.35 + 0.6 * ez((z - don - 0.3) / 2.6);
          return taban + a * 0.85 * nab((z < don ? z : z - don) - 0.3);
        };
        const ic = t > SOK && t < SOK + 0.5 ? 1 - (t - SOK) * 2 : 0, dis = p.s === 'f' && t > DIS && t < DIS + 0.5 ? 1 - (t - DIS) * 2 : 0, akt = [];
        if (ic || dis) akt.push({ x: 185, y: 250, r0: 0, r1: dis ? 220 : 190, ven: 1, atr: dis ? 1 : 0, op: ic || dis });
        else if (!vf) { const z = t < VFb ? mod(t, 0.8) : mod(t - don, 0.8), q = (z - 0.2) * 700; if (q > 0 && q < 320) akt.push({ x: 186, y: 262, r0: q - 90, r1: q, ven: 1 }); const a = (z - 0.03) * 900; if (a > 0 && a < 330) akt.push({ x: 78, y: 94, r0: a - 80, r1: a, atr: 1 }); }
        let ust = '';
        if (vf && !ic && !dis) [[110, 240], [138, 280], [172, 228], [214, 312], [262, 296], [280, 244], [274, 196]].forEach((q, i) => { ust += sarmal(q[0], q[1], 12 + (i % 3) * 2, t * (i % 2 ? 6 : -5) + i, 'var(--crit)'); });
        if (ic) ust += yl('M160 262C230 220 290 120 326 8M150 250C190 150 260 60 318 6', { s: 'var(--accent)', w: 4, k: '10 7', op: ic });
        const k = S.dar ? 0.72 : 0.68, ox = S.dar ? 64 : 34, oy = S.dar ? 62 : 62;
        let g = '';
        if (dis) g += yl(`M${ox - 30} ${oy + 40}L${ox + 300 * k} ${oy + 255 * k}L${ox + 250 * k} ${oy + 340 * k}L${ox - 30} ${oy + 120}Z`, { f: 'var(--accent)', op: dis * 0.55 });
        g += grup(ox, oy, k, yl(VENA, { s: KENAR, w: 25, uc: 'butt' }) + yl(VENA, { s: VEN, w: 20, uc: 'butt' }) + kalp('dft', { akt }) + yl('M80 0H98', { s: VEN, w: 12, uc: 'butt' }) + elektrot(S, hat, { w: 6, bobin: [0.82, 0.96], bobinRenk: ic ? 'var(--accent)' : METAL }) + ust + jenerator(296, -56, { isik: ic }));
        g += grup(ox, oy, k, yl('M-14 82C-40 40 -30 -20 -20 -60', { s: METAL2, w: 4 }) + yl('M318 246C352 220 350 150 372 130', { s: METAL2, w: 4 }) + ped(-10, 118, -8, dis) + ped(316, 282, 18, dis));
        const X = S.dar ? 8 : 296, W = S.dar ? 364 : 336, Y1 = S.dar ? 384 : 62, H = S.dar ? 88 : 92, Y2 = Y1 + H + 34;
        g += S.t(ox + 312 * k, oy - 46 + (S.dar ? 4 : 0), 'DAI', { a: 'middle', c: 'b k' }) + S.t(ox + (S.dar ? -14 : -2) * k, oy + 182 * k, 'Parche externo', { a: 'middle', c: 'b k' });
        g += S.t(X, Y1 - 10, 'ECG', { c: 'b k' }) + serit(X, Y1, W, H, ekg, 13, 13, { sinir: t, orta: 0.6, gen: 0.42 });
        g += S.t(X, Y2 - 10, 'Presión arterial', { c: 'b k' }) + serit(X, Y2, W, H, art, 13, 13, { sinir: t, orta: 0.62, gen: 0.48, renk: '#FF7A85' });
        g += S.t(X + W, Y2 + H + 18, 'tiempo →', { a: 'end', c: 'k m' });
        const isaret = (z, ad, renk, a = 'middle') => { if (t < z) return; const x = X + W * z / 13; g += yl(`M${R1(x)} ${Y1 + 2}V${Y1 + H - 2}M${R1(x)} ${Y2 + 2}V${Y2 + H - 2}`, { s: `var(--${renk})`, w: 2, k: '5 4' }) + S.t(x, Y1 - 10, ad, { a, c: 'b k', renk }); };
        isaret(VFb, 'FV', 'crit'); isaret(SOK, 'Descarga interna', 'accent'); if (p.s === 'f') isaret(DIS, 'Descarga externa', 'accent');
        const durum = t < VFb ? 'Ritmo sinusal' : t < SOK - 1.2 ? 'FV inducida' : t < SOK ? 'El dispositivo detecta la FV' : t < don ? (p.s === 'b' ? 'Descarga interna administrada' : t < DIS ? 'Descarga interna ineficaz, la FV persiste' : 'Descarga por el parche externo') : 'Ritmo sinusal restablecido';
        g += S.t(X, Y2 + H + (S.dar ? 42 : 18), durum, { c: 'b', renk: vf ? 'crit' : 'ok' });
        return g;
      }
    });
  };

  /* ---------- 7) lazer kılıfı ile elektrot çıkarma ---------- */
  VIZ.kl38b_lazer = (el) => {
    const st = { d: null };
    const BAS = { n: 46, v: 49, m: 88, k: 70 };
    const MET = {
      n: `La energía de la punta quema la cicatriz adherida a la pared del electrodo a lo largo de su borde. ${K8(262)}`,
      v: `Si la vena se desgarra, la sangre sale del vaso. ${K8(262)} Esta posibilidad hace de la anestesia general con monitorización invasiva la opción prudente. ${K8(262)}`,
      m: `El desgarro del miocardio puede provocar taponamiento. ${K8(262)} El equipo busca los primeros signos de colapso circulatorio; puede ser necesaria una cirugía cardiaca urgente. ${K8(262)}`,
      k: `El riesgo de rotura del electrodo es uno de los motivos para considerar la anestesia general con monitorización invasiva. ${K8(262)}`
    };
    const ON = { v: 49, m: 88, k: 70 };
    return SEKIL.sahne(el, {
      vb: [640, 464], vbDar: [380, 480], hareket: true, baslik: 'Extracción de electrodos con vaina láser',
      secenek: { id: 'd', ad: 'Evolución', liste: [{ d: 'n', ad: 'Sin incidencias' }, { d: 'v', ad: 'Desgarro de la vena' }, { d: 'm', ad: 'Desgarro del miocardio, taponamiento' }, { d: 'k', ad: 'Rotura del electrodo' }] },
      param: [{ id: 'v', ad: 'Avance y retirada esquemáticos', min: 0, max: 100, adim: 1, deger: 46, ondalik: 0 }],
      metin: (p) => (ON[p.d] && p.v < ON[p.d] ? 'Avance un poco más la vaina. ' : '') + (p.d === 'n' && p.v > 90 ? `El electrodo se ha liberado y se retira por el interior de la vaina. ${K8(262)}` : MET[p.d]),
      ciz: (S, t, p) => {
        if (p.d !== st.d) {
          st.d = p.d; p.v = BAS[p.d];
          const i = el.querySelector('[data-k="v"]'), o = el.querySelector('[data-o="v"]'); if (i) { i.max = ON[p.d] || 100; i.value = p.v; } if (o) o.textContent = p.v;
        }
        const olay = ON[p.d] && p.v >= ON[p.d], m = olay ? ez(t / 2.6) : 0, T = p.d === 'm' ? m : 0;
        /* damar–kalp iç boşluğu; tamponadda serbest duvarlar içe çöker */
        const ay = -26 * T, ax = -22 * T, rx = 22 * T;
        const VENU = 'M646 34L250 40C172 44 130 70 130 130L130 196M646 92L268 98C222 102 206 122 206 152L206 196';
        const RAd = `M130 196C${95 + rx} 215 ${85 + rx} 270 ${100 + rx} 312C${112 + rx} 350 ${132 + rx * 0.6} 366 142 372M190 ${374 + ay * 0.3}C214 ${372 + ay * 0.6} 232 ${360 + ay * 0.6} 242 ${350 + ay * 0.6}M206 196C240 205 262 235 265 266`;
        const RVd = `M265 270C330 252 424 266 ${504 + ax * 0.6} ${326 + ay * 0.3}C${540 + ax} ${354 + ay * 0.6} ${528 + ax} ${394 + ay} ${484 + ax} ${396 + ay}C384 ${404 + ay} 296 ${396 + ay} 242 ${350 + ay * 0.6}`;
        const BOS = `M646 34L250 40C172 44 130 70 130 130L130 196C${95 + rx} 215 ${85 + rx} 270 ${100 + rx} 312C${112 + rx} 350 ${132 + rx * 0.6} 366 142 372L142 480L190 480L190 ${374 + ay * 0.3}C214 ${372 + ay * 0.6} 232 ${360 + ay * 0.6} 242 ${350 + ay * 0.6}C296 ${396 + ay} 384 ${404 + ay} ${484 + ax} ${396 + ay}C${528 + ax} ${394 + ay} ${540 + ax} ${354 + ay * 0.6} ${504 + ax * 0.6} ${326 + ay * 0.3}C424 266 330 252 265 266C262 235 240 205 206 196L206 152C206 122 222 102 268 98L646 92Z`;
        const IVC = 'M142 372V480M190 374V480';
        const PER = 'M118 196C62 212 50 290 76 350C92 388 116 402 140 402M192 408C300 438 440 438 516 420C572 400 584 350 536 306C480 258 340 232 276 238';
        const PERic = 'M118 196C62 212 50 290 76 350C92 388 116 402 140 402L192 408C300 438 440 438 516 420C572 400 584 350 536 306C480 258 340 232 276 238L262 230L206 200Z';
        const duvar = (d, w) => yl(d, { s: KENAR, w: w + 3, uc: 'butt' }) + yl(d, { s: KAS, w, uc: 'butt' });
        let g = '';
        if (T) g += yl(PERic, { f: KAN, op: 0.25 + 0.6 * T }); else g += yl(PERic, { f: 'var(--c-basic-soft)', op: 0.5 });
        g += yl(PER, { s: METAL2, w: 3.2 });
        g += duvar(IVC, 11) + duvar(VENU, 11) + duvar(RAd, 15) + duvar(RVd, 30) + yl(BOS, { f: VEN }) + yl(BOS, { s: KENAR, w: 1.2, op: 0.7 });
        g += yl(`M262 270C276 290 280 306 282 320M244 ${346 + ay * 0.6}C258 ${340 + ay * 0.5} 272 ${336 + ay * 0.4} 284 ${332 + ay * 0.4}`, { s: KENAR, w: 3.4 });
        g += yl(`M352 ${392 + ay}L362 ${372 + ay}M410 ${394 + ay}L416 ${374 + ay}M440 ${288}L432 308`, { s: KAS, w: 7 });
        /* elektrot yolu */
        const ux = 494 + ax, uy = 366 + ay * 0.7;
        const L = yol([[646, 64], [520, 66], [400, 68], [270, 70], [190, 76], [154, 104], [143, 140], [141, 176], [142, 214], [158, 262], [200, 304], [262, 316], [340, 330], [420, 350 + ay * 0.4], [ux, uy]], 12);
        const bul = (x, y) => { let en = 9e9, r = 0; for (let i = 0; i <= 200; i++) { const q = S.boyunca(L, i / 200), d = Math.hypot(q[0] - x, q[1] - y); if (d < en) { en = d; r = i / 200; } } return r; };
        const sk = [[bul(158, 98), bul(146, 124)], [bul(142, 146), bul(141, 176)], [bul(141, 192), bul(148, 236)], [bul(ux - 34, uy - 8), 1]];
        const uk = cl(Math.min(p.v, ON[p.d] || 100) / 88), cek = p.d === 'n' ? ez((p.v - 90) / 10) : 0, kirik = p.d === 'k' && olay, uKir = bul(320, 326);
        const ks = cek ? 1 - cek * 0.97 : uk;
        /* kılıf ven yırtığında duvara sapar */
        const kp = kes(S, L, 0, Math.max(0.03, ks));
        if (p.d === 'v' && olay) { const a = kp.length; for (let i = a - 14; i < a; i++) { const w = ez((i - a + 14) / 13); kp[i] = [kp[i][0] - 18 * w * Math.min(1, t / 0.6), kp[i][1] + 2 * w]; } }
        const uc = kp[60], uc0 = kp[57], th = Math.atan2(uc[1] - uc0[1], uc[0] - uc0[0]);
        /* skar kütleleri */
        sk.forEach((a, i) => {
          const er = cl((uk - a[0]) / (a[1] - a[0])), b = kes(S, L, a[0] + (a[1] - a[0]) * er, a[1]);
          const dx = i < 3 ? -8 : 2, dy = i < 3 ? -3 : 8, tum = kes(S, L, a[0], a[1]).map((q) => [q[0] + dx, q[1] + dy]);
          g += S.cizgi(tum, { renk: SKAR, w: 8, soluk: false });
          if (er < 1) g += yl(S.d(b.map((q) => [q[0] + dx * 0.55, q[1] + dy * 0.55])), { s: METAL2, w: 29, op: 0.55 }) + yl(S.d(b.map((q) => [q[0] + dx * 0.55, q[1] + dy * 0.55])), { s: SKAR, w: 26 }) + yl(S.d(b.map((q) => [q[0] + dx * 1.1, q[1] + dy * 1.1])), { s: METAL2, w: 1.4, k: '7 4', op: 0.7 }) + yl(S.d(b.map((q) => [q[0] + dx * 0.1 + 7, q[1] + dy * 0.1 - 2])), { s: METAL2, w: 1.4, k: '5 5', op: 0.7 });
        });
        /* elektrot */
        const tel = (a, b) => { const q = kes(S, L, a, b); return S.cizgi(q, { renk: METAL2, w: 9 }) + S.cizgi(q, { renk: KILIF, w: 6 }) + S.cizgi(q, { renk: 'accent', w: 1.8 }); };
        const uE = Math.max(0.01, 1 - cek);
        if (kirik) {
          g += tel(0, uKir - 0.03 - 0.04 * m) + tel(uKir, 1);
          const q = S.boyunca(L, uKir - 0.015); g += yl(`M${R1(q[0] - 3)} ${R1(q[1] - 16)}L${R1(q[0] + 4)} ${R1(q[1] - 4)}L${R1(q[0] - 4)} ${R1(q[1] + 4)}L${R1(q[0] + 3)} ${R1(q[1] + 16)}`, { s: 'var(--crit)', w: 3 });
        } else g += tel(0, uE);
        const e = S.boyunca(L, kirik ? 1 : uE); g += S.daire(e[0], e[1], 6.5, { dolgu: METAL2, renk: 'paper', w: 1.5 });
        /* kılıf: saydam gövde + parlayan uç halkası */
        g += yl(S.d(kp), { s: METAL2, w: 25, uc: 'butt', op: 0.85 }) + yl(S.d(kp), { s: KILIF, w: 21, uc: 'butt', op: 0.82 }) + yl(S.d(kp), { s: METAL2, w: 21, uc: 'butt', k: '1.5 7', op: 0.4 });
        const yak = sk.some((a) => uk > a[0] - 0.012 && uk < a[1] + 0.005) && !cek;
        g += `<g transform="translate(${R1(uc[0])} ${R1(uc[1])}) rotate(${R1(th * 57.3)})"><ellipse cx="0" cy="0" rx="5" ry="13" style="fill:none;stroke:var(--crit);stroke-width:4"/>${yak ? [-11, 11].map((q) => `<path d="M4 ${q}H${R1(19 + 4 * Math.sin(t * 22 + q))}M4 ${q * 0.8}L17 ${q * 1.35}" style="stroke:var(--crit);stroke-width:2.4;stroke-linecap:round"/>`).join('') : ''}</g>`;
        /* kanama */
        if (p.d === 'v' && olay) {
          const x = uc[0] - 8, y = uc[1]; g += yl(`M${R1(x)} ${R1(y - 14)}C${R1(x - 50 * m)} ${R1(y - 44 * m)} ${R1(x - 96 * m)} ${R1(y - 6)} ${R1(x - 78 * m)} ${R1(y + 34 * m)}C${R1(x - 56 * m)} ${R1(y + 66 * m)} ${R1(x - 12 * m)} ${R1(y + 46 * m)} ${R1(x)} ${R1(y + 14)}Z`, { f: KAN, op: 0.85 }) + yl(`M${R1(x + 4)} ${R1(y - 13)}V${R1(y + 13)}`, { s: KAN, w: 12, uc: 'butt' });
          g += S.akis([[uc[0] + 22, uc[1] - 4], [uc[0], uc[1]], [uc[0] - 60 * m, uc[1] + 6]], t, { renk: KAN, n: 4, r: 4, hiz: 0.8 });
        }
        if (T) g += yl(`M${R1(ux + 6)} ${R1(uy + 12)}L${R1(ux + 20)} ${R1(uy + 52)}`, { s: KAN, w: 13, uc: 'butt' }) + S.akis([[ux - 30, uy - 6], [ux + 6, uy + 14], [ux + 22, uy + 50]], t, { renk: KAN, n: 4, r: 4.5, hiz: 0.8 });
        if (cek) g += S.ok([[430, 64], [560, 62]], { renk: 'accent', w: 4 });
        const k = S.dar ? 0.6 : 1, P = (x, y) => [x * k - (S.dar ? 4 : 0), y * k + (S.dar ? 4 : 0)];
        let out = grup(S.dar ? -4 : 0, S.dar ? 4 : 0, k, g);
        const et = (x, y, s, o = {}) => { const q = P(x, y); out += S.t(q[0], q[1], s, { c: 'b k', ...o }); };
        et(470, 22, 'Vaina desde la bolsa', { a: 'middle' }); et(224, S.dar ? 168 : 160, 'VCS'); out += S.cizgi([P(220, 155), P(183, 155)], { renk: 'ink', w: 1.5 }); et(S.dar ? 166 : 170, 340, 'Aurícula derecha', { a: 'middle' }); et(388, 304, 'Ventrículo derecho', { a: 'middle' });
        if (p.d === 'v' && olay) et(S.dar ? 14 : 10, S.dar ? 34 : 52, S.dar ? ['Desgarro', 'de la vena'] : 'Desgarro de la vena', { renk: 'crit', lh: 15 });
        if (kirik) et(330, S.dar ? 236 : 286, 'Rotura', { a: 'middle', renk: 'crit' });
        if (T) et(400, S.dar ? 462 : 456, 'Sangre en el pericardio', { a: 'middle', renk: 'crit' });
        /* sağ üst: kılıf ucunun enine kesiti ya da arter basıncı */
        const ix = S.dar ? 92 : 470, iy = S.dar ? 376 : 176;
        if (p.d === 'm') {
          const X = S.dar ? 10 : 330, W = S.dar ? 360 : 300, Y = S.dar ? 318 : 132, nab = (b) => { b = mod(b, 0.8); return b < 0.16 ? ez(b / 0.16) : Math.exp(-(b - 0.16) * 2.6) * 0.95; }, z = t * 0.6;
          out += S.t(X, Y - 8, 'Presión arterial', { c: 'b k' }) + serit(X, Y, W, S.dar ? 100 : 84, (q) => { const a = olay ? 1 - 0.78 * ez(Math.max(0, q) / 1.6) : 1; return -0.5 + 0.35 * a + a * nab(q); }, z, 3.4, { orta: 0.6, gen: 0.5, renk: '#FF7A85' });
        } else {
          const acik = cl((uk - sk[0][0]) / (sk[2][1] - sk[0][0])), r = 46;
          out += `<circle cx="${ix}" cy="${iy}" r="${r + 10}" style="fill:${KAS};stroke:${KENAR};stroke-width:2"/><circle cx="${ix}" cy="${iy}" r="${r}" style="fill:${VEN};stroke:${KENAR};stroke-width:1.2"/>`;
          const cx = ix - 17, cy = iy + 8;
          out += yl(`M${ix - r + 1} ${iy - 12}C${ix - 30} ${iy - 30} ${ix + 4} ${iy - 24} ${cx + 22} ${cy - 8}C${cx + 28} ${cy + 12} ${cx + 10} ${cy + 28} ${ix - 24} ${iy + 38}C${ix - 40} ${iy + 28} ${ix - 48} ${iy + 8} ${ix - r + 1} ${iy - 12}Z`, { f: SKAR, s: METAL2, w: 1.2 });
          if (acik > 0.02 && ks > sk[0][0]) out += S.daire(cx, cy, 19, { dolgu: KILIF, renk: 'crit', w: 3.2 }) + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = i * Math.PI / 4 + t; return `<circle cx="${R1(cx + 19 * Math.cos(a))}" cy="${R1(cy + 19 * Math.sin(a))}" r="2.6" style="fill:var(--crit)"/>`; }).join('');
          out += S.daire(cx, cy, 10, { dolgu: KILIF, renk: METAL2, w: 2.2 }) + S.daire(cx, cy, 3.6, { dolgu: 'accent', renk: 'accent' });
          const tx = ix + r + 20; out += S.t(tx, iy - 26, 'Corte de la vena', { c: 'b k' });
          [ [SKAR, 'cicatriz'], ['var(--accent)', 'electrodo'], ['var(--crit)', 'punta de la vaina']].forEach((a, i) => { out += `<circle cx="${tx + 5}" cy="${iy - 5 + i * 21}" r="5.5" style="fill:${a[0]};stroke:${METAL2};stroke-width:1"/>` + S.t(tx + 16, iy + i * 21, a[1], { c: 'k' }); });
        }
        return out;
      }
    });
  };

  /* ---------- 8) RF ısınması ---------- */
  VIZ.kl38b_rf = (el) => SEKIL.grafik(el, {
    vb: [640, 400], vbDar: [380, 420], baslik: 'Distancia al electrodo y calentamiento relativo',
    x: { min: 1, max: 4, ad: 'Distancia relativa (r/r₀)', adimlar: [1, 1.5, 2, 2.5, 3, 3.5, 4] }, y: { min: 0, max: 100, ad: 'Calentamiento relativo (%)', adimlar: [0, 25, 50, 75, 100] },
    param: [{ id: 'r', ad: 'Distancia', min: 1, max: 4, adim: 0.1, deger: 2, birim: 'veces' }],
    egriler: [{ f: (x) => 100 / x ** 4, renk: 'crit', w: 3.5 }],
    noktalar: (p) => [{ x: p.r, y: 100 / p.r ** 4, renk: 'accent' }],
    ek: (S, p, X, Y) => {
      const x0 = X(S.dar ? 1.85 : 2.05), x1 = X(3.96), y0 = Y(74), y1 = Y(27), c = (x0 + x1) / 2, a = S.dar ? 15 : 18, W = x1 - x0, n = [];
      const yy = (q) => `M${R1(c - q)} ${R1(y0)}A${R1(q)} ${R1(q)} 0 0 0 ${R1(c + q)} ${R1(y0)}Z`;
      let g = `<defs><clipPath id="kl38b-rf-b"><rect x="${R1(x0)}" y="${R1(y0)}" width="${R1(W)}" height="${R1(y1 - y0)}" rx="6"/></clipPath></defs>`;
      g += `<rect x="${R1(x0)}" y="${R1(Y(99))}" width="${R1(W)}" height="${R1(y0 - Y(99) + 8)}" rx="6" style="fill:${VEN}"/>`;
      let lif = ''; for (let i = 0; i < 9; i++) { const y = y0 + 8 + i * ((y1 - y0) / 9); lif += `M${R1(x0)} ${R1(y)}C${R1(x0 + W * 0.3)} ${R1(y + 7)} ${R1(x0 + W * 0.6)} ${R1(y - 7)} ${R1(x1)} ${R1(y + 3)}`; }
      g += `<rect x="${R1(x0)}" y="${R1(y0)}" width="${R1(W)}" height="${R1(y1 - y0)}" rx="6" style="fill:${KAS}"/><g clip-path="url(#kl38b-rf-b)">${yl(lif, { s: KENAR, w: 1.6, op: 0.45 })}${yl(yy(a * 2.45), { f: KAN, op: 0.75 })}${yl(yy(a * 1.75), { f: SKAR, s: 'var(--paper)', w: 1 })}</g>` + yl(`M${R1(x0)} ${R1(y0)}H${R1(x1)}`, { s: KENAR, w: 3.5 });
      /* kateter: gövde, halka elektrotlar, metal uç */
      const ust = Y(99);
      g += `<path d="M${R1(c - a)} ${R1(ust)}V${R1(y0 - 22)}H${R1(c + a)}V${R1(ust)}Z" style="fill:${KILIF};stroke:${METAL2};stroke-width:1.6"/><rect x="${R1(c - a)}" y="${R1(ust + 8)}" width="${2 * a}" height="10" style="fill:${METAL2}"/><path d="M${R1(c - a)} ${R1(y0 - 24)}H${R1(c + a)}V${R1(y0 - 6)}A${a} ${a} 0 0 1 ${R1(c - a)} ${R1(y0 - 6)}Z" style="fill:${METAL};stroke:${METAL2};stroke-width:1.6"/>`;
      /* kaydırıcıdaki uzaklık */
      const q = a * p.r; for (let i = 0; i <= 24; i++) { const t = Math.PI * i / 24; n.push([c + q * Math.cos(t), Math.min(y1, y0 + q * Math.sin(t))]); }
      g += S.cizgi(n, { renk: 'paper', w: 5 }) + S.cizgi(n, { renk: 'accent', w: 2.6, kesik: true });
      const ly = Y(22) + 4; g += `<circle cx="${R1(x0 + 7)}" cy="${R1(ly - 5)}" r="6" style="fill:${SKAR};stroke:${METAL2}"/>` + S.t(x0 + 19, ly, 'necrosis de coagulación', { c: 'k' });
      const x2 = S.dar ? x0 : x0 + 174, y2 = S.dar ? ly + 19 : ly; g += `<circle cx="${R1(x2 + 7)}" cy="${R1(y2 - 5)}" r="6" style="fill:${KAN}"/>` + S.t(x2 + 19, y2, 'hemorragia, inflamación', { c: 'k' });
      g += S.t(x0 + 8, ust + 18, S.dar ? ['300–', '750 kHz'] : '300–750 kHz', { c: 'b k', lh: 15 });
      return g;
    },
    okuma: (p) => { const v = 100 / p.r ** 4, b = (q, n) => q.toFixed(n).replace('.', ','); return `Distancia <b>${b(p.r, 1)} veces</b> → calentamiento relativo <b>${b(v, 2)}%</b>${Math.abs(p.r - 2) < 0.01 ? ' (1/16)' : ''}. El calentamiento es inversamente proporcional a la cuarta potencia del radio; por eso la lesión es pequeña. ${K8(262)}`; }
  });

  /* ---------- 9) haritalama ve ablasyon kateterleri (resim) ---------- */
  VIZ.kl38b_kateter = (el) => SEKIL.cizim(el, {
    baslik: 'Catéteres de mapeo y ablación en la aurícula izquierda',
    giris: `El catéter de ECI en la aurícula derecha guía los catéteres de mapeo y ablación que pasan a la aurícula izquierda. Toque un número. ${K8(263)}`,
    gorunumler: [{
      ad: 'Corte del corazón', resim: '../img/klinik/38b-kateter.webp', en: 1024, boy: 1024,
      noktalar: [
        { x: 223, y: 362, ad: 'Catéter de ECI', metin: `Proporciona imágenes desde la aurícula derecha; los demás catéteres se colocan bajo su guía. ${K8(263)}` },
        { x: 717, y: 272, ad: 'Catéter de mapeo circular', metin: `Sus electrodos permiten identificar el origen de la arritmia. El éxito depende de localizarlo con precisión. ${K8('262–263')}` },
        { x: 697, y: 333, ad: 'Punta del catéter de ablación', metin: `Se pone en contacto directo con el objetivo y desde ahí administra la energía de radiofrecuencia. ${K8('262–263')}` },
        { x: 560, y: 232, ad: 'Aurícula izquierda', metin: `Cavidad a la que llegan los catéteres de mapeo y ablación. ${K8(263)}` },
        { x: 616, y: 412, ad: 'Pared posterior de la AI', metin: `La mayor estabilidad que aporta la VJAF se ha demostrado sobre todo en esta zona. ${K8(264)}` },
        { x: 147, y: 365, ad: 'Aurícula derecha', metin: `Cavidad por la que entran los tres catéteres al corazón; el catéter de ECI permanece aquí. ${K8(263)}` }
      ]
    }]
  });

  /* ---------- 10) HFJV ve kateter teması ---------- */
  VIZ.kl38b_hfjv = (el) => SEKIL.sahne(el, {
    vb: [640, 462], vbDar: [380, 400], hareket: true, baslik: 'Contacto del catéter con ventilación convencional y con VJAF',
    secenek: { id: 'v', ad: 'Ventilación', liste: [{ d: 'k', ad: 'Convencional' }, { d: 'h', ad: 'VJAF' }] },
    metin: (p) => (p.v === 'k' ? `Un movimiento respiratorio amplio desplaza el objetivo. Comparación esquemática. ${K8(264)}` : `La VJAF proporciona un entorno más estable, sobre todo en la pared posterior de la aurícula; en los estudios se ha acortado la duración del procedimiento. ${K8(264)}`),
    ciz: (S, t, p) => {
      const jet = p.v === 'h', hac = (z) => (jet ? 0.34 + 0.035 * Math.sin(z * 34) : (1 - Math.cos(z * 2 * Math.PI / 3.4)) / 2);
      const z = t === 99 ? 1.5 : t, s = hac(z), dy = (jet ? s - 0.34 : s) * 44, dx = (jet ? s - 0.34 : s) * 16;
      const temas = (q) => (jet ? 0.86 + 0.03 * Math.sin(q * 34) : cl(1 - hac(q) / 0.5) * 0.86);
      const tm = temas(z);
      /* akciğer: önde sol atriyum arka duvarına komşu */
      const b = 1 + 0.085 * (s - 0.3), by = 34 * (jet ? s - 0.1 : s);
      const AKC_D = `M396 22C372 60 ${352 + dx} 110 ${354 + dx} 170C${354 + dx} 216 ${346 + dx} 250 350 ${R1(286 + by)}C440 ${R1(262 + by)} 540 ${R1(272 + by)} 612 ${R1(304 + by)}C${R1(624 * b - 8)} 220 600 90 520 30C480 2 420 -4 396 22Z`;
      let g = yl(AKC_D, { f: AKC, s: KENAR, w: 2.4 });
      const al = []; for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) { const x = 378 + i * 25 + (j % 2) * 12, y = 50 + j * (25 + by * 0.07); if (x + y * 0.1 < 600 && !(x < 400 && y < 70) && !(x > 520 && y < 110)) al.push([x, y]); }
      g += al.map((q) => `<circle cx="${R1(q[0])}" cy="${R1(q[1])}" r="${R1(7 + 4 * s)}" style="fill:var(--paper);opacity:.34;stroke:${KENAR};stroke-width:.9"/>`).join('');
      const br = `M478 -20V70M478 70C460 100 436 120 412 ${R1(140 + by * 0.3)}M478 70C500 110 520 150 552 ${R1(196 + by * 0.5)}M478 84C480 130 468 180 450 ${R1(232 + by * 0.7)}M508 128C500 170 504 210 516 ${R1(246 + by * 0.8)}M444 112C440 140 420 170 404 ${R1(200 + by * 0.5)}`;
      g += yl(br, { s: KENAR, w: 13 }) + yl(br, { s: 'var(--paper)', w: 9 });
      if (jet) { for (let i = 0; i < 4; i++) { const u = mod(t * 5 + i / 4, 1); g += yl(`M${R1(470 - 1)} ${R1(-8 + u * 70)}h16`, { s: 'var(--c-clin)', w: 4, op: 1 - u * 0.8 }); } }
      else g += S.akis([[478, -14], [478, 70], [462, 98], [420, 132]], t, { n: 5, hiz: 0.45, renk: 'clin', ters: Math.sin(z * 2 * Math.PI / 3.4) < 0, r: 4.5 });
      /* diyafram */
      g += yl(`M330 ${R1(300 + by)}C430 ${R1(268 + by)} 550 ${R1(280 + by)} 632 ${R1(322 + by)}`, { s: KENAR, w: 8 }) + yl(`M330 ${R1(300 + by)}C430 ${R1(268 + by)} 550 ${R1(280 + by)} 632 ${R1(322 + by)}`, { s: KAS, w: 5 });
      /* sol atriyum: ön duvar sabit, arka duvar solunumla kayar */
      const LA = `M120 ${R1(150)}C112 84 166 46 ${R1(224 + dx * 0.4)} ${R1(48 + dy * 0.5)}C${R1(290 + dx)} ${R1(50 + dy)} ${R1(318 + dx)} ${R1(100 + dy)} ${R1(318 + dx)} ${R1(160 + dy)}C${R1(318 + dx)} ${R1(222 + dy)} ${R1(282 + dx * 0.8)} ${R1(258 + dy * 0.8)} ${R1(214 + dx * 0.3)} ${R1(258 + dy * 0.5)}C150 ${R1(258 + dy * 0.2)} 126 206 120 150Z`;
      const ARKA = `M${R1(268 + dx * 0.8)} ${R1(62 + dy * 0.8)}C${R1(304 + dx)} ${R1(80 + dy)} ${R1(318 + dx)} ${R1(118 + dy)} ${R1(318 + dx)} ${R1(160 + dy)}C${R1(318 + dx)} ${R1(202 + dy)} ${R1(300 + dx)} ${R1(234 + dy)} ${R1(266 + dx * 0.8)} ${R1(250 + dy * 0.8)}`;
      g += yl(LA, { s: KENAR, w: 27 }) + yl(LA, { s: KAS, w: 24 }) + yl(LA, { f: ART, s: KENAR, w: 1.2 });
      g += yl(ARKA, { s: 'var(--accent)', w: 3 });
      /* Aynı hedefin solunumla yer değiştirmesi */
      g += S.daire(321 + dx, 164 + dy, 5, { dolgu: 'accent', renk: 'paper', w: 1.5 });
      /* kateter: septumdan geçer, ucu uzayda sabit */
      const tx = 312 + (jet ? dx : Math.min(dx, 8)), ty = 164 + (jet ? dy : 0), K = yol([[16, 300], [60, 268], [112, 222], [168, 190], [236, 172], [tx, ty]]);
      g += S.cizgi(K, { renk: METAL2, w: 12 }) + S.cizgi(K, { renk: KILIF, w: 8.5 });
      [0.78, 0.84, 0.9].forEach((u) => { const q = S.boyunca(K, u); g += S.daire(q[0], q[1], 5.6, { dolgu: METAL, renk: METAL2, w: 1.2 }); });
      g += `<rect x="${R1(tx - 12)}" y="${R1(ty - 7)}" width="18" height="14" rx="7" style="fill:${METAL2};stroke:var(--paper);stroke-width:1.4"/>`;
      if (tm > 0.25) g += parla(tx + 6, ty, 14, tm * 0.8, 'var(--crit)');
      const k = S.dar ? 0.6 : 0.92, ox = S.dar ? -4 : 22, oy = S.dar ? 16 : 22, Q = (x, y) => [ox + x * k, oy + y * k];
      let o = grup(ox, oy, k, g);
      const et = (x, y, m, c = {}) => { const q = Q(x, y); o += S.t(q[0], q[1], m, { a: 'middle', c: 'b k', ...c }); };
      et(206, 112, 'Aurícula izquierda'); et(S.dar ? 540 : 548, 130, 'Pulmón'); et(S.dar ? 250 : 262, 24, 'Pared posterior', { renk: 'accent' }); et(S.dar ? 78 : 60, S.dar ? 330 : 326, 'Catéter');
      const Y = S.dar ? 246 : 352, W = S.dar ? 364 : 624, H = S.dar ? 56 : 42, b2 = S.dar ? 24 : 20;
      const X = 8, lx = S.dar ? 0 : 118;
      const sat = (i, ad, f, renk) => { const y = Y + i * (H + b2); if (S.dar) o += S.t(X, y - 6, ad, { c: 'b k' }); else o += S.t(X, y + H / 2 + 5, ad, { c: 'b k' }); o += serit(X + lx, y, W - lx, H, f, z, 7, { orta: 0.86, gen: 0.72, renk }); };
      sat(0, 'Volumen pulmonar', hac, '#6FB7FF'); sat(1, 'Contacto con el objetivo', temas, '#FFC857');
      return o;
    }
  });
})();
