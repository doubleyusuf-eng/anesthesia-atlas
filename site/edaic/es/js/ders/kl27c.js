(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak çizim yardımcıları ---------- */
  const f = (v) => (Math.round(v * 10) / 10).toString();
  const cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const sm = (v) => { v = cl(v, 0, 1); return v * v * (3 - 2 * v); };
  const Lg = (x, a) => 1 / (1 + Math.exp(-(x - a) * 70));
  const P = (S, d, fill, stroke, w = 2, op = 1, kesik = false) =>
    `<path d="${d}" style="fill:${S.renk(fill || 'none')};stroke:${S.renk(stroke || 'none')};stroke-width:${w};opacity:${op};stroke-linejoin:round;stroke-linecap:round${kesik ? ';stroke-dasharray:5 4' : ''}"/>`;
  const C = (S, x, y, r, fill, stroke, w = 1.5, op = 1) =>
    `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" style="fill:${S.renk(fill || 'none')};stroke:${S.renk(stroke || 'none')};stroke-width:${w};opacity:${op}"/>`;
  const E = (S, x, y, rx, ry, fill, stroke, w = 1.5, op = 1, rot = 0) =>
    `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" transform="rotate(${f(rot)} ${f(x)} ${f(y)})" style="fill:${S.renk(fill || 'none')};stroke:${S.renk(stroke || 'none')};stroke-width:${w};opacity:${op}"/>`;
  const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}Q${f(x + w)} ${f(y)} ${f(x + w)} ${f(y + r)}V${f(y + h - r)}Q${f(x + w)} ${f(y + h)} ${f(x + w - r)} ${f(y + h)}H${f(x + r)}Q${f(x)} ${f(y + h)} ${f(x)} ${f(y + h - r)}V${f(y + r)}Q${f(x)} ${f(y)} ${f(x + r)} ${f(y)}Z`;
  const yer = (x, y, ic, op = 1) => `<g transform="translate(${f(x)} ${f(y)})" opacity="${op}">${ic}</g>`;
  function yol(pts, kapali = true) {
    const n = pts.length; let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
    const son = kapali ? n : n - 1;
    for (let i = 0; i < son; i++) {
      const p0 = pts[kapali ? (i - 1 + n) % n : Math.max(i - 1, 0)], p1 = pts[i];
      const p2 = pts[kapali ? (i + 1) % n : i + 1], p3 = pts[kapali ? (i + 2) % n : Math.min(i + 2, n - 1)];
      d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
    }
    return d + (kapali ? 'Z' : '');
  }
  const hucre = (cx, cy, rx, ry, dal = 0.06, faz = 0, n = 16) => yol(Array.from({ length: n }, (_, k) => {
    const a = (k / n) * 2 * Math.PI, r = 1 + dal * Math.sin(3 * a + faz) + dal * 0.6 * Math.cos(5 * a + 2 * faz);
    return [cx + rx * r * Math.cos(a), cy + ry * r * Math.sin(a)];
  }));
  const sar = (s, n) => {
    const out = []; let l = '';
    s.split(' ').forEach((w) => { if ((l + ' ' + w).trim().length > n && l) { out.push(l); l = w; } else l = (l + ' ' + w).trim(); });
    if (l) out.push(l);
    return out;
  };
  function antikor(S, x, y, ang, o = {}) {
    const L = o.L || 11, a = o.a || 9, ex = x + L * Math.cos(ang), ey = y + L * Math.sin(ang);
    const t1 = [ex + a * Math.cos(ang - 0.6), ey + a * Math.sin(ang - 0.6)], t2 = [ex + a * Math.cos(ang + 0.6), ey + a * Math.sin(ang + 0.6)];
    return { s: P(S, `M${f(x)} ${f(y)}L${f(ex)} ${f(ey)}M${f(t1[0])} ${f(t1[1])}L${f(ex)} ${f(ey)}L${f(t2[0])} ${f(t2[1])}`, 'none', o.renk || 'basic', o.w || 3, o.op ?? 1), t1, t2 };
  }
  const elmas = (S, x, y, r, renk = 'accent', op = 1) => P(S, `M${f(x)} ${f(y - r)}L${f(x + r)} ${f(y)}L${f(x)} ${f(y + r)}L${f(x - r)} ${f(y)}Z`, renk, 'ink', 1, op);
  const bag = (S, x1, y1, x2, y2) => P(S, `M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}`, 'none', 'muted', 1.1);
  const engel = (S, x1, y1, x2, y2, renk = 'crit') => {
    const a = Math.atan2(y2 - y1, x2 - x1), px = 8 * Math.cos(a + Math.PI / 2), py = 8 * Math.sin(a + Math.PI / 2);
    return P(S, `M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}M${f(x2 - px)} ${f(y2 - py)}L${f(x2 + px)} ${f(y2 + py)}`, 'none', renk, 2.6);
  };
  const carpi = (S, x, y, r = 11) => P(S, `M${f(x - r)} ${f(y - r)}L${f(x + r)} ${f(y + r)}M${f(x + r)} ${f(y - r)}L${f(x - r)} ${f(y + r)}`, 'none', 'crit', 3.4);
  const kalp = (S, x, y, k = 1, op = 1) => `<g transform="translate(${f(x)} ${f(y)}) scale(${f(k)}) rotate(-12)" opacity="${op}">`
    + P(S, 'M0 -12C-9 -26 -32 -21 -30 -2C-28 14 -9 25 4 33C14 22 31 8 29 -7C27 -23 8 -25 0 -12Z', 'crit-soft', 'crit', 1.8)
    + P(S, 'M-2 -14C-4 -30 12 -36 22 -28', 'none', 'crit', 5) + P(S, 'M-2 -14C2 -4 6 10 4 33', 'none', 'crit', 1, 0.5) + '</g>';

  /* ---------- 1) Farkındalık: hipnotik etki ve kas gevşemesinin zaman ilişkisi ---------- */
  const FARK = {
    dogru: { hyp: (x) => Lg(x, 0.1) - Lg(x, 0.9), nmb: (x) => Lg(x, 0.22) - Lg(x, 0.8), olay: [[0.1, 'Hipnótico'], [0.22, 'Relajante muscular']],
      metin: 'El hipnótico produce primero la pérdida de conciencia y el relajante muscular actúa después; mientras el efecto hipnótico no caiga por debajo del umbral, la parálisis no coincide con un episodio de conciencia intraoperatoria (inferencia). Administre el volátil a un nivel que produzca amnesia y registre la concentración de gas al final de la espiración y las dosis de fármacos amnésicos. [[K7 s. 2347–2348]] Las curvas son esquemáticas.' },
    ters: { hyp: (x) => Lg(x, 0.38) - Lg(x, 0.9), nmb: (x) => Lg(x, 0.1) - Lg(x, 0.8), olay: [[0.1, 'Relajante muscular'], [0.38, 'Hipnótico']], pencere: 'Parálisis con conciencia',
      metin: 'Si el relajante muscular se administra antes de la inducción, el paciente queda paralizado estando despierto. La mayoría de los expedientes de parálisis con conciencia se atribuyeron a un error de etiquetado o en el orden de administración. [[K7 s. 2347]]' },
    vap: { hyp: (x) => Lg(x, 0.1) - 0.62 * Lg(x, 0.45) + 0.62 * Lg(x, 0.72) - Lg(x, 0.9), nmb: (x) => Lg(x, 0.2) - Lg(x, 0.8), olay: [[0.1, 'Hipnótico'], [0.45, 'Fallo del vaporizador']], pencere: 'Conciencia',
      metin: 'Con un fallo del vaporizador, el anestésico inhalado se aporta de forma insuficiente; como la relajación muscular persiste, el paciente no puede manifestarlo con movimiento. El movimiento puede indicar profundidad insuficiente (la parálisis puede enmascararlo; inferencia). La monitorización con BIS no ha reducido la incidencia de conciencia intraoperatoria en comparación con el uso de una concentración adecuada de agente volátil. [[K7 s. 2347–2348]]' },
    sed: { hyp: (x) => 0.42 * (Lg(x, 0.1) - Lg(x, 0.9)), nmb: () => 0, olay: [[0.1, 'Sedación']], pencere: 'Cabe esperar percepción',
      metin: 'En la sedación moderada o los cuidados anestésicos monitorizados, el efecto hipnótico queda por debajo del umbral de pérdida de conciencia; cabe esperar que se perciba el entorno y debe hablarse de ello con el paciente antes del procedimiento. [[K7 s. 2347]]' }
  };
  VIZ.kl27c_fark = (el) => SEKIL.sahne(el, {
    baslik: 'Relación temporal entre el efecto hipnótico y la relajación muscular', vb: [640, 340], vbDar: [360, 440], hareket: true, sure: 10,
    secenek: { id: 's', ad: 'Situación', liste: [{ d: 'dogru', ad: 'Orden correcto' }, { d: 'ters', ad: 'Relajante primero' }, { d: 'vap', ad: 'Fallo del vaporizador' }, { d: 'sed', ad: 'Sedación' }] },
    ciz: (S, t, p) => {
      const K = FARK[p.s], x0 = 16, x1 = S.w - 16, X = (u) => x0 + u * (x1 - x0);
      const a1 = 58, h1 = S.dar ? 170 : 118, a2 = a1 + h1 + 46, h2 = S.dar ? 88 : 68, eks = a2 + h2, thr = 0.6;
      const Y1 = (v) => a1 + h1 - v * h1 * 0.9, Y2 = (v) => a2 + h2 - v * h2 * 0.9;
      let s = '';
      // farkındalık penceresi
      const pen = []; let bas = null;
      for (let k = 0; k <= 200; k++) {
        const u = k / 200, h = K.hyp(u), c = p.s === 'sed' ? h > 0.1 && h < thr : K.nmb(u) > 0.5 && h < thr;
        if (c && bas === null) bas = u;
        if ((!c || k === 200) && bas !== null) { pen.push([bas, u]); bas = null; }
      }
      pen.forEach(([u1, u2]) => {
        s += S.kutu(X(u1), a1 - 6, X(u2) - X(u1), eks - a1 + 6, { dolgu: p.s === 'sed' ? 'warn-soft' : 'crit-soft', renk: p.s === 'sed' ? 'warn' : 'crit', kesik: true, r: 6 });
        s += S.t((X(u1) + X(u2)) / 2, a1 + 16, K.pencere, { a: 'middle', c: 'b k', renk: p.s === 'sed' ? 'warn' : 'crit' });
      });
      // izler
      const iz = (fn, Y, base, renk) => {
        const pts = []; for (let k = 0; k <= 120; k++) pts.push([X(k / 120), Y(fn(k / 120))]);
        return P(S, `M${f(X(0))} ${f(base)}L` + pts.map((q) => f(q[0]) + ' ' + f(q[1])).join('L') + `L${f(X(1))} ${f(base)}Z`, renk + '-soft', 'none', 0, 0.75) + S.cizgi(pts, { renk, w: 3 });
      };
      s += S.cizgi([[x0, a1 + h1], [x1, a1 + h1]], { renk: 'line', w: 1.4 }) + S.cizgi([[x0, a2 + h2], [x1, a2 + h2]], { renk: 'line', w: 1.4 });
      s += iz(K.hyp, Y1, a1 + h1, 'basic') + iz(K.nmb, Y2, a2 + h2, 'clin');
      s += S.cizgi([[x0, Y1(thr)], [x1, Y1(thr)]], { renk: 'muted', w: 1.4, kesik: true }) + S.t(X(S.dar ? 0.5 : 0.3), Y1(thr) - 6, 'umbral de inconsciencia', { a: 'middle', c: 'k m' });
      s += S.t(x0, a1 - 14, 'Efecto hipnótico', { c: 'b', renk: 'basic' }) + S.t(x0, a2 - 12, 'Relajación muscular', { c: 'b', renk: 'clin' });
      // olaylar
      K.olay.forEach(([u, ad], i) => {
        const x = X(u), a = x < 80 ? null : x > S.w - 80 ? 'end' : 'middle';
        s += P(S, `M${f(x)} ${f(eks + 4)}l-6 10h12Z`, 'accent', 'none') + S.t(a ? x : x - 6, eks + 30 + (i % 2) * 18, ad, { a: a || undefined, c: 'k b' });
      });
      // imleç ve durum
      const u = cl(t / 10, 0, 1), h = K.hyp(u), n = K.nmb(u), xc = X(u);
      s += S.cizgi([[xc, a1 - 6], [xc, eks]], { renk: 'accent', w: 2 }) + C(S, xc, Y1(h), 6, 'basic', 'paper', 2) + C(S, xc, Y2(n), 6, 'clin', 'paper', 2);
      const durum = h >= thr ? ['Inconsciente', 'ok-soft', 'ok'] : n > 0.5 ? ['Despierto e inmóvil', 'crit-soft', 'crit'] : ['Consciente', 'warn-soft', 'warn'];
      const w = durum[0].length * 7.6 + 16;
      s += S.rozet(x1 - w / 2, 16, durum[0], { dolgu: durum[1], renk: durum[2] });
      return s;
    },
    metin: (p) => FARK[p.s].metin
  });

  /* ---------- 2) Spinal anestezi: T4 blok, karşılıksız vagus, kalp hızı ve basınç eğilimi ---------- */
  const dusH = (m) => 1 - 0.42 * Math.pow(cl(m / 33, 0, 1), 1.4), dusB = (m) => 1 - 0.47 * Math.pow(cl(m / 33, 0, 1), 1.25);
  const egilim = (dus, m, mud, hedef, yok) => {
    if (!yok) return m <= mud ? dus(m) : dus(mud) + (hedef - dus(mud)) * (1 - Math.exp(-(m - mud) / 2));
    return m <= 33 ? dus(m) : m < 36 ? (dus(33) * (36 - m)) / 3 : 0;
  };
  function omurga(S, blok, hr, t) { // yerel alan ≈ 230 × 300
    const cx = 58, y0 = 34, ad = 14.4, n = 18, yb = y0 + n * ad, zx = cx + 58;
    const adi = (i) => (i === 0 ? 'C7' : i <= 12 ? 'T' + i : 'L' + (i - 12));
    const yBl = y0 + blok * ad;
    let s = P(S, `M${cx + 20} ${y0 - 16}V${f(yb)}Q${cx + 29} ${f(yb + 16)} ${cx + 38} ${f(yb)}V${y0 - 16}`, 'basic-soft', 'basic', 1.6);
    s += P(S, rr(cx + 17, yBl, 50, yb - yBl + 10, 6), 'clin-soft', 'clin', 1.2, 0.8, true);
    for (let i = 0; i < n; i++) {
      const y = y0 + i * ad, h = ad * 0.74;
      s += P(S, `M${cx - 16} ${f(y)}Q${cx} ${f(y + 2.5)} ${cx + 16} ${f(y)}L${cx + 15} ${f(y + h)}Q${cx} ${f(y + h - 2.5)} ${cx - 15} ${f(y + h)}Z`, 'paper', 'muted', 1.3);
      s += E(S, zx, y + h / 2, 4.5, 3.4, i >= blok ? 'clin-soft' : 'warn-soft', i >= blok ? 'clin' : 'warn', 1.2, i >= blok ? 0.5 : 1);
      if ([0, 4, 12, 17].includes(i)) s += S.t(cx - 22, y + h / 2 + 5, adi(i), { a: 'end', c: 'k m' });
    }
    s += P(S, `M${zx} ${y0 - 6}V${f(yb)}`, 'none', 'warn', 1.4, 0.7);
    // sempatik lifler ve vagus
    const hx = 182, hy = y0 + 4 * ad;
    for (let i = 1; i <= 4; i++) s += P(S, `M${zx + 4} ${f(y0 + i * ad + 5)}Q${zx + 30} ${f(y0 + i * ad + 5)} ${hx - 26} ${f(hy + 2)}`, 'none', 'warn', 1.6, i >= blok ? 0.25 : 1, true);
    const vag = [[150, 0], [156, 18], [170, 34], [184, 46], [186, hy - 26]];
    s += S.cizgi(vag, { renk: 'accent', w: 3 }) + S.akis(vag, t, { renk: 'accent', n: 3, hiz: 0.6, r: 3.5 });
    const atim = hr > 0.02 ? 1 + 0.07 * Math.pow(Math.max(0, Math.sin(2 * Math.PI * t * hr * 1.2)), 6) : 1;
    s += kalp(S, hx, hy + 6, atim, hr > 0.02 ? 1 : 0.45);
    s += S.t(164, 12, 'Vago', { c: 'b k', renk: 'accent' }) + S.t(zx + 12, yb - 34, 'Bloqueo ' + adi(blok), { c: 'b k', renk: 'clin' });
    s += S.t(zx + 12, yb + 4, ['Cadena', 'simpática'], { c: 'k m', lh: 15 }) + S.t(cx + 29, yb + 32, 'Saco dural', { a: 'middle', c: 'k m' });
    return s;
  }
  function egilimGrafik(S, W, H, p, m) {
    const l = 30, r = W - 12, top = 30, bot = H - 50, X = (v) => l + (v / 40) * (r - l), Y = (v) => bot - (v / 1.15) * (bot - top);
    const yok = p.m === 'yok';
    let s = '';
    if (yok) s += P(S, rr(X(36), top, X(40) - X(36), bot - top, 0), 'crit-soft', 'none', 0, m >= 36 ? 0.9 : 0.25);
    [0, 10, 20, 30, 40].forEach((v) => { s += `<line x1="${f(X(v))}" x2="${f(X(v))}" y1="${top}" y2="${bot}" class="sk-izgara"/>` + S.t(X(v), bot + 18, String(v), { a: 'middle', c: 'k m' }); });
    s += `<path d="M${l} ${top}V${bot}H${r}" class="sk-eksen"/>`;
    s += S.cizgi([[l, Y(1)], [r, Y(1)]], { renk: 'muted', w: 1, kesik: true }) + S.t(l + 6, Y(1) - 6, 'inicio', { c: 'k m' });
    s += S.t((l + r) / 2, H - 10, 'Tras la inducción espinal (min)', { a: 'middle', c: 'k' }) + S.t(12, (top + bot) / 2, 'Tendencia (esquemática)', { a: 'middle', c: 'k', r: -90 });
    const iz = (dus, mud, hedef, renk) => { const pts = []; for (let k = 0; k <= 160; k++) { const v = (k / 160) * m; pts.push([X(v), Y(egilim(dus, v, mud, hedef, yok))]); } return S.cizgi(pts, { renk, w: 3 }); };
    s += iz(dusH, 12, 0.97, 'clin') + iz(dusB, 14, 0.92, 'basic');
    s += S.cizgi([[l + 8, 14], [l + 30, 14]], { renk: 'clin', w: 3 }) + S.t(l + 36, 19, 'FC', { c: 'k b' }) + S.cizgi([[l + 128, 14], [l + 150, 14]], { renk: 'basic', w: 3 }) + S.t(l + 156, 19, 'PA', { c: 'k b' });
    if (yok) {
      if (m >= 36) s += S.cizgi([[X(36), top], [X(36), bot]], { renk: 'crit', w: 2, kesik: true }) + S.t(X(36) - 6, top + 40, ['Parada', 'media: min 36'], { a: 'end', c: 'b k', renk: 'crit' }) + S.t((X(36) + X(40)) / 2, bot - 10, 'RCP', { a: 'middle', c: 'b k', renk: 'crit' });
    } else {
      if (m >= 12) s += S.ok([[X(12), top + 8], [X(12), Y(egilim(dusH, 12, 12, 0.97, false)) - 8]], { renk: 'clin', w: 1.6 }) + S.t(X(12), top + 2, 'Atropina', { a: 'middle', c: 'b k', renk: 'clin' });
      if (m >= 14) s += S.ok([[X(14) + 40, Y(0.5)], [X(14) + 4, Y(egilim(dusB, 14, 14, 0.92, false)) + 6]], { renk: 'basic', w: 1.6 }) + S.t(X(14) + 44, Y(0.5) + 5, 'Efedrina / adrenalina', { c: 'b k', renk: 'basic' });
    }
    s += C(S, X(m), Y(egilim(dusH, m, 12, 0.97, yok)), 5.5, 'clin', 'paper', 2) + C(S, X(m), Y(egilim(dusB, m, 14, 0.92, yok)), 5.5, 'basic', 'paper', 2);
    return s;
  }
  VIZ.kl27c_spinal = (el) => SEKIL.sahne(el, {
    baslik: 'Frecuencia cardiaca y presión arterial tras el bloqueo espinal', vb: [640, 330], vbDar: [360, 650], hareket: true, sure: 12, dongu: false,
    secenek: { id: 'm', ad: 'Evolución', liste: [{ d: 'yok', ad: 'Intervención tardía' }, { d: 'erken', ad: 'Atropina precoz + vasoactivo' }] },
    ciz: (S, t, p) => {
      const m = cl(t / 12, 0, 1) * 40, blok = Math.round(13 - 9 * sm(m / 10));
      const hr = egilim(dusH, m, 12, 0.97, p.m === 'yok');
      return S.dar ? yer(70, 8, omurga(S, blok, hr, t)) + yer(0, 340, egilimGrafik(S, 356, 300, p, m))
        : yer(4, 12, omurga(S, blok, hr, t)) + yer(250, 10, egilimGrafik(S, 386, 314, p, m));
    },
    metin: (p, t) => {
      const m = cl(t / 12, 0, 1) * 40;
      if (m < 12) return 'El bloqueo asciende hasta T4; bajo un bloqueo simpático extenso, el tono vagal queda sin oposición y la frecuencia cardiaca y la presión arterial descienden juntas, de forma progresiva. En los 14 expedientes cerrados esta evolución precedió a la parada. [[K7 s. 2350]]';
      if (p.m === 'erken') return 'El tratamiento rápido y adecuado de la bradicardia y la hipotensión debería reducir la probabilidad de bradicardia grave, bloqueo cardiaco completo o parada; la atropina precoz puede evitar el deterioro y, en la hipotensión, se administran efedrina, adrenalina y otros fármacos vasoactivos en dosis escalonadas. Los tiempos son esquemáticos. [[K7 s. 2350]]';
      if (m < 36) return 'Si se retrasa la intervención, la bradicardia y la hipotensión se agravan; inmediatamente antes de la parada se observaron con mayor frecuencia bradicardia, hipotensión y cianosis. [[K7 s. 2350]]';
      return 'En la serie, la parada se produjo en promedio 36 minutos después de la inducción espinal. Se aplicaron soporte ventilatorio, efedrina, atropina, RCP y adrenalina; la reanimación duró en promedio 10,9 minutos y 10 pacientes quedaron en coma. [[K7 s. 2350]]';
    }
  });

  /* ---------- 3) İşitme: dural delik, kan yaması ve kulak ---------- */
  function lomber(S, p, t) { // yerel ≈ 250 × 300
    let s = '';
    [[16, 26, 94], [16, 154, 96]].forEach(([x, y, h]) => { s += P(S, `M${x} ${y}Q${x + 36} ${y + 6} ${x + 72} ${y}Q${x + 68} ${y + h / 2} ${x + 72} ${y + h}Q${x + 36} ${y + h - 6} ${x} ${y + h}Q${x + 5} ${y + h / 2} ${x} ${y}Z`, 'paper', 'muted', 1.5); });
    s += P(S, 'M18 124Q52 118 86 124Q90 137 86 150Q52 156 18 150Q14 137 18 124Z', 'accent-soft', 'accent', 1.2, 0.8);
    s += P(S, 'M108 0V300H150V0Z', 'basic-soft', 'none', 0);
    for (let k = 0; k < 4; k++) s += P(S, `M${116 + k * 9} 6C${112 + k * 9} 90 ${122 + k * 9} 190 ${116 + k * 9} 296`, 'none', 'basic', 1, 0.45);
    s += P(S, 'M108 0V300', 'none', 'basic', 2.2) + P(S, 'M150 0V132M150 148V300', 'none', 'basic', 2.2);
    [[176, 30, 90], [176, 170, 90]].forEach(([x, y, h]) => { s += P(S, `M${x} ${y}C${x + 20} ${y - 6} ${x + 50} ${y + 8} ${x + 58} ${y + h / 2 - 8}C${x + 50} ${y + h - 6} ${x + 20} ${y + h} ${x} ${y + h}Z`, 'paper', 'muted', 1.5); });
    s += P(S, 'M172 122V158', 'none', 'warn', 4, 0.8) + P(S, 'M238 0V300', 'none', 'warn', 8, 0.35);
    s += P(S, 'M246 140H150', 'none', 'ink', 1.4, 0.6, true);
    if (p.y === 'dp') s += S.akis([[151, 140], [160, 150], [163, 200], [163, 260]], t, { renk: 'basic', n: 5, hiz: 0.45, r: 3.6 }) + S.t(196, 290, 'Fuga de LCR', { a: 'middle', c: 'b k', renk: 'basic' });
    if (p.y === 'kan') s += P(S, hucre(163, 140, 11, 34, 0.08, 1), 'crit-soft', 'crit', 1.6) + S.t(160, 196, ['Parche', 'hemático'], { c: 'b k', renk: 'crit', lh: 15 });
    s += S.t(129, 66, 'LCR', { a: 'middle', c: 'b' }) + S.t(52, 80, 'L3', { a: 'middle', c: 'k m' }) + S.t(52, 208, 'L4', { a: 'middle', c: 'k m' });
    s += bag(S, 151, 140, 180, 140) + S.t(182, 136, ['Orificio', 'dural'], { c: 'k b', lh: 15 });
    return s;
  }
  function kulak(S, p, t) { // yerel ≈ 360 × 300
    let s = P(S, hucre(185, 150, 172, 132, 0.04, 2), 'line', 'none', 0, 0.22);
    s += P(S, 'M362 128C320 124 292 132 264 136L264 166C292 168 320 176 362 172', 'paper', 'muted', 1.6);
    const ga = p.y === 'ga';
    s += P(S, 'M204 104C230 92 256 102 260 128L260 174C256 198 230 206 210 198C196 186 196 116 204 104Z', ga ? 'warn-soft' : 'paper', ga ? 'warn' : 'muted', ga ? 2.2 : 1.4);
    s += P(S, 'M263 130Q252 151 263 172', 'none', 'accent', 3);
    s += P(S, 'M256 150L244 118', 'none', 'ink', 3) + C(S, 242, 112, 7, 'paper', 'ink', 1.6) + C(S, 228, 110, 7, 'paper', 'ink', 1.6) + P(S, 'M226 116L222 140', 'none', 'ink', 3);
    s += P(S, 'M222 142L208 140M222 150L208 152M208 136V156', 'none', 'ink', 2.2);
    s += P(S, 'M214 198L150 286M232 198L168 292', 'none', 'muted', 1.6);
    [[150, 74, 22, 34, 0], [170, 70, 34, 18, 0], [138, 92, 18, 30, -30]].forEach(([x, y, rx, ry, rt]) => { s += E(S, x, y, rx, ry, 'none', 'basic-soft', 7, 0.9, rt) + E(S, x, y, rx, ry, 'none', 'basic', 1, 0.6, rt); });
    s += P(S, hucre(184, 124, 20, 16, 0.08), 'basic-soft', 'basic', 1.2);
    const sp = []; const N = 120, tmax = 2.6 * 2 * Math.PI;
    for (let k = 0; k <= N; k++) { const a = (k / N) * tmax, r = 54 - 42 * (k / N); sp.push([128 + r * Math.cos(a), 160 + r * Math.sin(a) * 0.9]); }
    s += P(S, yol(sp, false), 'none', 'basic', 17) + P(S, yol(sp, false), 'none', 'basic-soft', 13);
    const ap = sp.slice(Math.round(N * 0.72));
    const nab = 0.55 + 0.45 * Math.sin(t * 4);
    if (p.y === 'dp') s += P(S, yol(ap, false), 'none', 'crit', 13, nab);
    if (p.y === 'kan') s += P(S, yol(ap, false), 'none', 'ok', 13, 0.9);
    s += S.t(128, 228, 'Cóclea', { a: 'middle', c: 'b' });
    if (!ga) s += bag(S, 128, 162, 40, 238) + S.t(6, 252, ['Vértice:', 'frecuencia baja'], { c: 'k b', lh: 15, renk: p.y === 'dp' ? 'crit' : 'ink' });
    if (!ga) s += bag(S, 182, 160, 214, 236) + S.t(216, 248, ['Base:', 'frecuencia alta'], { c: 'k m', lh: 15 });
    s += S.t(300, 118, 'Conducto auditivo ext.', { a: 'middle', c: 'k m' }) + S.t(228, 92, ga ? 'Barotraumatismo del oído medio' : 'Oído medio', ga ? { a: 'middle', c: 'k b', renk: 'warn' } : { a: 'middle', c: 'k m' });
    if (ga) {
      s += P(S, 'M60 300C80 270 96 240 112 206', 'none', 'crit', 3.4) + S.t(16, 220, ['Daño', 'vascular'], { c: 'k b', renk: 'crit', lh: 15 });
      [[294, 222, 20], [322, 238, -15], [298, 256, 35]].forEach(([x, y, a]) => { s += `<g transform="rotate(${a} ${x} ${y})">` + P(S, rr(x - 14, y - 6, 28, 12, 6), 'clin-soft', 'clin', 1.4) + P(S, `M${x} ${y - 6}V${y + 6}`, 'none', 'clin', 1.2) + '</g>'; });
      s += S.ok([[286, 230], [190, 196]], { renk: 'clin', w: 1.6 }) + S.t(318, 286, ['Fármaco', 'ototóxico'], { a: 'middle', c: 'k b', renk: 'clin', lh: 15 });
    }
    return s;
  }
  const ISIT = {
    dp: 'Tras una punción dural, hasta el 50% de los pacientes pueden presentar pérdida auditiva en frecuencias bajas. Una posible causa es la fuga de LCR. [[K7 s. 2351]]',
    kan: 'Si persiste la hipoacusia, el parche hemático epidural puede aliviarla al detener la fuga de LCR. [[K7 s. 2351]]',
    ga: 'La pérdida tras la anestesia general es menos predecible: se consideran el barotraumatismo del oído medio, el daño vascular o fármacos ototóxicos como los aminoglucósidos, los diuréticos de asa, los antiinflamatorios no esteroideos y los antineoplásicos. [[K7 s. 2351]]'
  };
  VIZ.kl27c_isitme = (el) => SEKIL.sahne(el, {
    baslik: 'Orificio dural, parche hemático y oído interno', vb: [640, 310], vbDar: [360, 620], hareket: true, sure: 8,
    secenek: { id: 'y', ad: 'Historia', liste: [{ d: 'dp', ad: 'Punción dural' }, { d: 'kan', ad: 'Parche hemático epidural' }, { d: 'ga', ad: 'Anestesia general' }] },
    ciz: (S, t, p) => {
      const op = p.y === 'ga' ? 0.35 : 1;
      return S.dar ? yer(56, 4, lomber(S, p, t), op) + yer(-2, 316, kulak(S, p, t)) : yer(4, 6, lomber(S, p, t), op) + yer(278, 6, kulak(S, p, t));
    },
    metin: (p) => ISIT[p.y]
  });

  /* ---------- 4) Aşırı duyarlılık tipleri: hücre düzeyi ---------- */
  function tip1(S, u, t) {
    const cx = 180, cy = 164, rx = 112, ry = 76;
    let s = P(S, hucre(cx, cy, rx, ry, 0.03, 1), 'clin-soft', 'clin', 2) + P(S, hucre(cx, cy + 10, 32, 24, 0.1, 2), 'clin', 'none', 0, 0.3);
    const deg = sm((u - 0.5) / 0.4);
    for (let i = 0; i < 26; i++) {
      const r = Math.sqrt((i + 0.5) / 26) * 0.82, a = i * 2.4;
      if (r < 0.34) continue;
      const k = i % 2 === 0 ? 1 + 0.75 * deg : 1;
      s += C(S, cx + rx * r * k * Math.cos(a), cy + ry * r * k * Math.sin(a), 4.2, 'accent', 'paper', 0.8, i % 2 === 0 ? 1 - 0.5 * deg : 1);
    }
    const bag2 = sm(u / 0.4);
    [-140, -90, -40].forEach((d, k) => {
      const tips = [];
      [-9, 9].forEach((o) => {
        const th = ((d + o) * Math.PI) / 180, x = cx + rx * Math.cos(th), y = cy + ry * Math.sin(th);
        const ab = antikor(S, x, y, Math.atan2(Math.sin(th) / ry, Math.cos(th) / rx), { L: 12, a: 9 });
        s += ab.s; tips.push(o < 0 ? ab.t2 : ab.t1);
      });
      const hx = (tips[0][0] + tips[1][0]) / 2, hy = (tips[0][1] + tips[1][1]) / 2;
      const ax = S.lerp(hx + (k - 1) * 30, hx, bag2), ay = S.lerp(-6, hy, bag2);
      if (u > 0.4) s += P(S, `M${f(tips[0][0])} ${f(tips[0][1])}L${f(hx)} ${f(hy)}L${f(tips[1][0])} ${f(tips[1][1])}`, 'none', 'accent', 2.4);
      s += elmas(S, ax, ay, 7);
    });
    s += S.t(cx, 258, 'Mastocito', { a: 'middle', c: 'b' }) + S.t(8, 70, ['IgE', '(en el receptor Fc)'], { c: 'k b', renk: 'basic', lh: 15 }) + bag(S, 64, 92, 88, 112);
    s += S.t(292, 26, 'Antígeno', { c: 'k b', renk: 'accent' });
    if (deg > 0.1) s += S.t(352, 150, ['Histamina,', 'triptasa'], { a: 'end', c: 'k b', lh: 15, renk: 'clin' });
    return s;
  }
  function tip2(S, u, t) {
    const cx = 180, cy = 168, rx = 120, ry = 60, liz = sm((u - 0.75) / 0.2);
    let s = `<g opacity="${f(1 - 0.65 * liz)}">` + P(S, hucre(cx, cy, rx, ry, 0.015, 0), 'crit-soft', 'crit', 2) + E(S, cx, cy, 58, 26, 'paper', 'none', 0, 0.45) + '</g>';
    const yak = 40 * (1 - sm(u / 0.3));
    [-150, -120, -90, -60, -30].forEach((d) => {
      const th = (d * Math.PI) / 180, x = cx + rx * Math.cos(th), y = cy + ry * Math.sin(th), n = Math.atan2(Math.sin(th) / ry, Math.cos(th) / rx);
      s += C(S, x, y, 4.5, 'warn', 'paper', 1);
      const bx = x + (22 + yak) * Math.cos(n), by = y + (22 + yak) * Math.sin(n);
      s += antikor(S, bx, by, n + Math.PI, { L: 12, a: 10, renk: 'basic' }).s;
      if (u > 0.35) { for (let k = 0; k < 6; k++) s += C(S, bx + 6 * Math.cos(k * 1.047) + 4 * Math.cos(n), by + 6 * Math.sin(k * 1.047) + 4 * Math.sin(n), 3.2, 'ok-soft', 'ok', 1); }
    });
    if (u > 0.6) [200, 230, 270, 320, 345, 15].forEach((d) => { const th = (d * Math.PI) / 180; s += C(S, cx + rx * Math.cos(th), cy + ry * Math.sin(th), 5, 'paper', 'ink', 2.2); });
    if (liz > 0) for (let k = 0; k < 10; k++) { const a = k * 0.63 + 0.2, r = 1 + 0.35 * liz; s += C(S, cx + rx * r * Math.cos(a) * 0.9, cy + ry * r * Math.sin(a) * 0.9, 3, 'crit', 'none', 0, liz); }
    s += S.t(cx, 252, 'Hematíe', { a: 'middle', c: 'b' }) + S.t(10, 120, ['Antígeno', 'de superficie'], { c: 'k b', renk: 'warn', lh: 15 }) + bag(S, 56, 134, 76, 136);
    s += S.t(300, 40, 'IgG', { c: 'k b', renk: 'basic' });
    if (u > 0.35) s += S.t(30, 52, ['C1 → vía clásica', 'del complemento'], { c: 'k b', renk: 'ok', lh: 15 });
    if (u > 0.75) s += S.t(352, 214, 'Lisis', { a: 'end', c: 'b', renk: 'crit' });
    return s;
  }
  const kompleks = (S, x, y) => antikor(S, x - 12, y + 6, -0.5, { L: 7, a: 7, w: 2.4 }).s + antikor(S, x + 12, y + 6, -2.6, { L: 7, a: 7, w: 2.4 }).s + antikor(S, x, y - 12, 1.57, { L: 7, a: 7, w: 2.4 }).s + elmas(S, x - 5, y - 1, 5) + elmas(S, x + 6, y + 2, 5);
  function tip3(S, u, t) {
    let s = P(S, 'M0 146H360V250H0Z', 'warn-soft', 'none', 0, 0.45);
    s += P(S, 'M0 34H360V52H0Z', 'crit-soft', 'crit', 1.2) + P(S, 'M0 128H360V146H0Z', 'crit-soft', 'crit', 1.2);
    for (let k = 0; k < 4; k++) { const x = ((t * 36 + k * 95) % 360) + 6; if (x < 344) s += kompleks(S, x, 74 + (k % 2) * 26); }
    const dep = sm((u - 0.15) / 0.2), hasar = sm((u - 0.7) / 0.25);
    [[90, 168], [190, 178], [290, 166]].forEach(([x, y], k) => {
      s += E(S, x, y + 8, 40, 26, 'crit-soft', 'none', 0, 0.8 * hasar);
      s += `<g opacity="${f(dep)}">${kompleks(S, x, y)}</g>`;
      if (u > 0.35) for (let j = 0; j < 5; j++) s += C(S, x + 22 * Math.cos(j * 1.26 + 0.4), y + 14 * Math.sin(j * 1.26 + 0.4), 3, 'ok-soft', 'ok', 1);
      const g = sm((u - 0.4) / 0.3), nx = x + 26, ny = S.lerp(96, y + 34, g);
      if (u > 0.38) {
        s += P(S, hucre(nx, ny, 15, 13, 0.1, k), 'paper', 'clin', 1.6) + C(S, nx - 5, ny - 2, 3.6, 'clin', 'none', 0, 0.7) + C(S, nx + 1, ny + 3, 3.6, 'clin', 'none', 0, 0.7) + C(S, nx + 6, ny - 3, 3.6, 'clin', 'none', 0, 0.7);
        if (hasar > 0) for (let j = 0; j < 6; j++) { const a = j * 1.05 + t; s += C(S, nx + (16 + 12 * hasar) * Math.cos(a), ny + (14 + 10 * hasar) * Math.sin(a), 2.2, 'clin', 'none', 0, hasar); }
      }
    });
    s += S.t(8, 24, 'Luz del vaso', { c: 'k b', renk: 'crit' }) + S.t(8, 246, 'Tejido', { c: 'k m' });
    s += S.t(352, 24, 'Inmunocomplejo', { a: 'end', c: 'k b', renk: 'accent' });
    if (u > 0.35) s += S.t(352, 246, 'Complemento · neutrófilo', { a: 'end', c: 'k b', renk: 'clin' });
    return s;
  }
  function tip4(S, u, t) {
    let s = P(S, hucre(96, 150, 62, 50, 0.18, 1), 'warn-soft', 'warn', 1.8) + P(S, hucre(84, 154, 20, 15, 0.1), 'warn', 'none', 0, 0.35);
    s += P(S, 'M152 140L162 140', 'none', 'ink', 2.4) + elmas(S, 168, 140, 6);
    const g = sm(u / 0.35), tx = S.lerp(300, 196, g), ty = S.lerp(70, 132, g);
    s += C(S, tx, ty, 32, 'basic-soft', 'basic', 1.8) + C(S, tx + 2, ty + 2, 22, 'basic', 'none', 0, 0.3);
    const lk = sm((u - 0.4) / 0.4);
    const mak = [[296, 206], [318, 118]];
    mak.forEach(([x, y], k) => {
      const b = 1 + 0.35 * lk;
      s += P(S, hucre(x, y, 24 * b, 18 * b, 0.2, k + 2), 'clin-soft', 'clin', 1.6) + C(S, x - 4, y + 2, 7 * b, 'clin', 'none', 0, 0.35);
      if (lk > 0) for (let j = 0; j < 4; j++) { const v = (t * 0.5 + j / 4) % 1; s += C(S, S.lerp(tx, x, v), S.lerp(ty, y, v), 2.8, 'basic', 'none', 0, lk); }
    });
    const saat = 302, sy = 40, a = t * 1.2;
    s += C(S, saat, sy, 16, 'paper', 'muted', 1.6) + P(S, `M${saat} ${sy}L${f(saat + 11 * Math.sin(a))} ${f(sy - 11 * Math.cos(a))}M${saat} ${sy}L${f(saat + 7 * Math.sin(a / 12))} ${f(sy - 7 * Math.cos(a / 12))}`, 'none', 'ink', 2);
    s += S.t(saat - 24, sy + 5, 'Tardío', { a: 'end', c: 'k b' });
    s += S.t(96, 226, ['Célula presentadora', 'de antígeno'], { a: 'middle', c: 'k b', lh: 15, renk: 'warn' }) + S.t(tx, ty - 40, 'T CD4+', { a: 'middle', c: 'k b', renk: 'basic' });
    if (lk > 0.2) s += S.t(296, 250, 'Macrófago', { a: 'middle', c: 'k b', renk: 'clin' }) + S.t(236, 194, 'Linfocina', { a: 'middle', c: 'k m' });
    return s;
  }
  const TIP = {
    t1: { ciz: tip1, ad: 'Tipo I · Inmediato', sat: [['Mediador', 'IgE, mastocito y basófilo'], ['Resultado', 'Degranulación, liberación de mediadores'], ['Ejemplo', 'Atopia, urticaria–angioedema, anafilaxia']],
      metin: 'El antígeno une los extremos Fab de moléculas de IgE vecinas sobre el mastocito; con la degranulación se liberan histamina, triptasa, carboxipeptidasas y proteoglucanos. [[K7 s. 2352–2353]]' },
    t2: { ciz: tip2, ad: 'Tipo II · Citotóxico', sat: [['Mediador', 'IgG, C1 y vía clásica del complemento'], ['Diana', 'Antígeno de superficie celular'], ['Ejemplo', 'Reacción hemolítica transfusional, anemia hemolítica autoinmune, TIH']],
      metin: 'La IgG que fija el complemento (fija C1) se une al antígeno de la superficie celular, activa la vía clásica del complemento y la célula sufre lisis. [[K7 s. 2351–2352]]' },
    t3: { ciz: tip3, ad: 'Tipo III · Inmunocomplejos', sat: [['Mediador', 'Complejo de antígeno con IgG o IgM'], ['Efector', 'Complemento, quimiotaxis, neutrófilo'], ['Ejemplo', 'Reacción de Arthus, enfermedad del suero, neumonitis aguda por hipersensibilidad']],
      metin: 'Los inmunocomplejos depositados en el tejido activan el complemento; los neutrófilos atraídos por factores quimiotácticos dañan el tejido con enzimas lisosomales y productos tóxicos. [[K7 s. 2351–2352]]' },
    t4: { ciz: tip4, ad: 'Tipo IV · Tardío', sat: [['Mediador', 'Linfocito T CD4+ previamente sensibilizado'], ['Resultado', 'Respuesta celular'], ['Ejemplo', 'Dermatitis de contacto, reacción de tipo tuberculínico, neumonitis crónica por hipersensibilidad']],
      metin: 'Los linfocitos T CD4+ sensibilizados en un encuentro previo dirigen la respuesta tardía mediada por células; también se ve en la tuberculosis, la histoplasmosis y la esquistosomiasis. [[K7 s. 2352]] La célula presentadora de antígeno, la linfocina y el macrófago se muestran de forma esquemática como parte de la inmunología general (estos detalles no figuran en K7).' }
  };
  function bilgi(S, T, gen) {
    const n = Math.floor(gen / (S.dar ? 8.4 : 7.2));
    let s = S.t(0, 18, T.ad, { c: 'b' }), y = 50;
    T.sat.forEach(([k, v]) => {
      s += S.t(0, y, k, { c: 'k m' });
      const sat = sar(v, n); s += S.t(0, y + 20, sat, { c: 'k b', lh: S.dar ? 19 : 17 }); y += 34 + sat.length * (S.dar ? 19 : 17);
    });
    return s;
  }
  VIZ.kl27c_tip = (el) => SEKIL.sahne(el, {
    baslik: 'Mecanismo de los tipos de hipersensibilidad', vb: [640, 280], vbDar: [360, 520], hareket: true, sure: 6, dongu: false,
    secenek: { id: 'k', ad: 'Tipo', liste: [{ d: 't1', ad: 'Tipo I' }, { d: 't2', ad: 'Tipo II' }, { d: 't3', ad: 'Tipo III' }, { d: 't4', ad: 'Tipo IV' }] },
    ciz: (S, t, p) => {
      const T = TIP[p.k], u = cl(t / 5, 0, 1);
      return S.dar ? yer(0, 0, T.ciz(S, u, t)) + yer(14, 276, bilgi(S, T, 330)) : yer(0, 10, T.ciz(S, u, t)) + yer(388, 18, bilgi(S, T, 246));
    },
    metin: (p) => TIP[p.k].metin
  });

  /* ---------- 5) Anjiyoödem: kinin yolu, mast hücresi ve ilaçların etki yeri (Şekil 54–8) ---------- */
  const boncuk = (S, x, y, n, renk, op = 1, ara = 10) => { let s = P(S, `M${x} ${y}H${x + (n - 1) * ara}`, 'none', renk, 1.6, op); for (let k = 0; k < n; k++) s += C(S, x + k * ara, y + (k % 2 ? 2 : -2), 4.6, renk + '-soft', renk, 1.2, op); return s; };
  function kinin(S, p, u, t) { // yerel ≈ 360 × 320
    const mast = p.o === 'mast', ace = p.o === 'ace', hae = p.o === 'hae', ko = mast ? 0.3 : 1;
    let s = S.rozet(180, 14, '1 · Primero la vía aérea', { dolgu: 'accent-soft', renk: 'accent', w: 160 });
    let k = boncuk(S, 20, 66, 13, 'basic') + S.t(20, 48, 'Cininógeno', { c: 'k b' });
    k += P(S, 'M182 50A20 20 0 1 1 182 82L198 66Z', 'warn-soft', 'warn', 1.6) + S.t(198, 48, 'Calicreína', { a: 'middle', c: 'k b', renk: 'warn' });
    k += P(S, hucre(306, 66, 16, 13, 0.1), 'ok-soft', 'ok', 1.6, hae ? 0.35 : 1, hae) + S.t(306, 48, hae ? 'C1-INH ↓' : 'C1-INH', { a: 'middle', c: 'k b', renk: hae ? 'crit' : 'ok' }) + engel(S, 288, 66, 222, 66, 'ok');
    k += S.ok([[96, 76], [110, 120], [128, 162]], { renk: 'muted', w: 1.6 }) + P(S, 'M186 84Q160 112 108 116', 'none', 'warn', 1.4, 1, true);
    const fazla = ace || hae ? Math.round(1 + 2 * u) : 0;
    k += boncuk(S, 120, 176, 9, 'clin') + S.t(160, 160, 'Bradicinina', { a: 'middle', c: 'k b', renk: 'clin' });
    for (let j = 1; j <= fazla; j++) k += boncuk(S, 120 + j * 6, 176 + j * 13, 9, 'clin', 0.75);
    k += P(S, 'M286 166C296 154 318 154 326 168C330 180 318 192 304 190L300 176L288 182C282 178 282 172 286 166Z', 'basic-soft', 'basic', 1.6) + S.t(306, 150, 'ECA', { a: 'middle', c: 'k b', renk: 'basic' });
    k += S.ok([[208, 176], [280, 176]], { renk: 'basic', w: 1.4 }) + boncuk(S, 296, 214, 3, 'muted', 0.8, 9) + boncuk(S, 328, 222, 2, 'muted', 0.8, 9) + S.t(312, 244, 'inactiva', { a: 'middle', c: 'k m' });
    s += yer(0, 0, k, ko);
    // endotel zarı ve B2 reseptörü
    s += P(S, 'M14 262H346M14 274H346', 'none', 'muted', 2) + P(S, 'M14 262H346V274H14Z', 'line', 'none', 0, 0.35);
    let r = 'M146 252';
    for (let j = 0; j < 7; j++) r += j % 2 ? `C${150 + j * 9} 292 ${156 + j * 9} 292 ${158 + j * 9} 252` : `C${150 + j * 9} 244 ${156 + j * 9} 244 ${158 + j * 9} 284`;
    s += P(S, r, 'none', 'clin', 2.6, ko) + S.t(240, 300, 'Receptor B2', { c: 'k b', renk: 'clin' }) + S.t(14, 300, 'Endotelio', { c: 'k m' });
    s += S.ok([[168, 192 + fazla * 13], [176, 244]], { renk: 'clin', w: 1.8, soluk: mast });
    // mast hücresi
    const mo = mast ? 1 : 0.3;
    let mh = P(S, hucre(46, 196, 32, 26, 0.08, 2), 'clin-soft', 'clin', 1.6);
    for (let j = 0; j < 9; j++) { const a = j * 0.7, d = mast ? 1 + 0.5 * sm(u) * (j % 2) : 1; mh += C(S, 46 + 18 * d * Math.cos(a), 196 + 14 * d * Math.sin(a), 3.2, 'accent', 'paper', 0.8); }
    mh += S.t(46, 158, 'Mastocito', { a: 'middle', c: 'k b' }) + S.ok([[60, 222], [80, 252]], { renk: 'accent', w: 1.8 }) + S.t(86, 240, 'Histamina', { c: 'k b', renk: 'accent' });
    s += yer(0, 0, mh, mo);
    // ilaç hedefleri
    const ilac = (x, y, ad, doz, renk = 'clin') => S.rozet(x, y, ad, { dolgu: renk + '-soft', renk }) + (doz ? S.t(x, y + 26, doz, { a: 'middle', c: 'k b', renk }) : '');
    if (hae) {
      s += engel(S, 198, 108, 198, 88) + ilac(198, 118, 'Ecalantida', '30 mg SC');
      s += S.ok([[306, 89], [306, 83]], { renk: 'ok', w: 2 }) + ilac(306, 100, 'Reemplazo', '20 U/kg', 'ok');
      s += engel(S, 224, 226, 204, 250) + ilac(246, 214, 'Icatibant', '');
      s += S.t(246, 238, '30 mg SC', { a: 'middle', c: 'k b', renk: 'clin' });
    }
    if (ace) {
      s += carpi(S, 306, 176, 14) + ilac(234, 124, 'Suspender IECA/ARA-II', '', 'crit');
      s += S.ok([[262, 204], [290, 188]], { renk: 'ok', w: 2 }) + ilac(226, 214, 'PFC → ECA ↑', '', 'ok');
    }
    if (mast) s += S.t(14, 318, S.dar ? ['Retirar el desencadenante · adrenalina · líquidos IV', 'salbutamol · antihistamínico · corticoide'] : 'Retirar el desencadenante · adrenalina · líquidos IV · salbutamol · antihistamínico · esteroide', { c: 'k b', renk: 'clin', lh: 18 });
    return s;
  }
  function deri(S, p, u, t) { // yerel ≈ 270 × 320
    const sis = sm(u) * 26, top = 40 - sis;
    let s = P(S, `M0 52Q135 ${f(top - 6)} 270 52V300H0Z`, 'warn-soft', 'none', 0, 0.35);
    s += P(S, `M0 52Q135 ${f(top - 6)} 270 52V68Q135 ${f(top + 10)} 0 68Z`, 'warn-soft', 'warn', 1.4);
    s += P(S, `M0 120Q135 ${f(104 - sis)} 270 120V300H0Z`, 'basic-soft', 'none', 0, 0.15 + 0.45 * sm(u));
    if (p.o === 'mast') [[60, 50], [130, top + 6], [206, 48]].forEach(([x, y]) => { s += E(S, x, y - 2, 16, 6, 'crit-soft', 'crit', 1.4) + E(S, x, y - 2, 7, 2.5, 'paper', 'none', 0, 0.8); });
    s += P(S, 'M0 210H270M0 238H270', 'none', 'crit', 2.4) + P(S, 'M0 212H270V236H0Z', 'crit-soft', 'none', 0, 0.6);
    [60, 135, 210].forEach((x) => { s += P(S, `M${x - 6} 210H${x + 6}`, 'none', 'paper', 4); });
    [60, 135, 210].forEach((x, j) => { s += S.akis([[x, 214], [x + (j - 1) * 14, 170], [x + (j - 1) * 30, 120]], t, { renk: 'basic', n: 3, hiz: 0.35 + 0.4 * sm(u), r: 3.4 }); });
    s += S.t(135, 24 - sis * 0.4, p.o === 'mast' ? 'Urticaria + edema' : 'Sin urticaria', { a: 'middle', c: 'k b', renk: p.o === 'mast' ? 'crit' : 'muted' });
    s += S.t(8, 94, 'Piel', { c: 'k m' }) + S.t(135, 160, ['Edema subcutáneo', 'profundo, sin fóvea'], { a: 'middle', c: 'k b', lh: 16, renk: 'basic' });
    s += S.t(135, 262, 'Capilar · permeabilidad ↑', { a: 'middle', c: 'k b', renk: 'crit' });
    return s;
  }
  const ODEM = {
    mast: 'Vía del mastocito: la urticaria, el prurito, el enrojecimiento, la hipotensión o la sensación de desvanecimiento la sugieren. Retire el desencadenante (fármaco, AINE, contraste, látex); el esquema incluye acceso venoso, adrenalina, líquidos IV, salbutamol inhalado, antihistamínico y glucocorticoide. [[K7 s. 2355–2356]]',
    ace: 'La ECA inactiva la bradicinina; con la inhibición de la ECA, la bradicinina se acumula y se produce un angioedema mediado por cininas. Se suspende el fármaco responsable; puede administrarse plasma fresco congelado para aumentar el nivel de ECA. La adrenalina, los antihistamínicos y los glucocorticoides, aunque su eficacia no está demostrada, se siguen utilizando. [[K7 s. 2355–2356]]',
    hae: 'Si el inhibidor de C1 funcional es insuficiente, se produce angioedema hereditario. La ecalantida bloquea la calicreína y el icatibant, el receptor de bradicinina; el reemplazo de C1-INH suprime la síntesis de cininas. [[K7 s. 2355–2356]]'
  };
  VIZ.kl27c_odem = (el) => SEKIL.sahne(el, {
    baslik: 'Vías de las cininas y del mastocito en el angioedema', vb: [640, 330], vbDar: [360, 676], hareket: true, sure: 6,
    secenek: { id: 'o', ad: 'Causa', liste: [{ d: 'mast', ad: 'Mastocito' }, { d: 'ace', ad: 'IECA / ARA-II' }, { d: 'hae', ad: 'Déficit de C1-INH' }] },
    ciz: (S, t, p) => {
      const u = cl(t / 5, 0, 1);
      return S.dar ? yer(0, 0, kinin(S, p, u, t)) + yer(45, 352, deri(S, p, u, t)) : yer(0, 4, kinin(S, p, u, t)) + yer(370, 4, deri(S, p, u, t));
    },
    metin: (p) => ODEM[p.o]
  });

  /* ---------- 6) Anafilakside hava yolu ve dolaşım ---------- */
  function ustYol(S, u) {
    const cx = 170, cy = 132, rl = 70 - 44 * u;
    let s = '';
    const a1 = (145 * Math.PI) / 180, a2 = (395 * Math.PI) / 180, pt = (r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    const o1 = pt(104, a1), o2 = pt(104, a2), i1 = pt(88, a1), i2 = pt(88, a2);
    s += C(S, cx, cy, 88, 'crit-soft', 'crit', 1.2, 0.35 + 0.55 * u);
    s += P(S, `M${f(o1[0])} ${f(o1[1])}A104 104 0 1 1 ${f(o2[0])} ${f(o2[1])}L${f(i2[0])} ${f(i2[1])}A88 88 0 1 0 ${f(i1[0])} ${f(i1[1])}Z`, 'basic-soft', 'basic', 1.6);
    s += P(S, `M${f(o1[0])} ${f(o1[1])}Q${cx} ${cy + 118} ${f(o2[0])} ${f(o2[1])}`, 'none', 'warn', 4);
    s += P(S, hucre(cx, cy, rl, rl * 0.92, 0.03 + 0.06 * u, 1), 'paper', 'ink', 1.2);
    s += S.t(cx, cy + 5, 'Luz', { a: 'middle', c: 'k m' });
    s += S.t(cx, 16, 'Anillo cartilaginoso', { a: 'middle', c: 'k b', renk: 'basic' }) + bag(S, cx + 60, cy - 50, 270, 70) + S.t(272, 66, ['Edema de', 'mucosa'], { c: 'k b', renk: 'crit', lh: 15 });
    s += S.t(cx, 262, 'Pared membranosa posterior', { a: 'middle', c: 'k m' });
    const alan = Math.round(Math.pow(rl / 70, 2) * 100);
    s += yer(318, 50, P(S, rr(0, 0, 18, 160, 6), 'paper', 'line', 1.4) + P(S, rr(0, 160 - 1.6 * alan, 18, 1.6 * alan, 6), alan < 40 ? 'crit' : 'ok', 'none', 0, 0.8) + S.t(9, 182, alan + '\x25', { a: 'middle', c: 'k b' }) + S.t(9, -10, 'Área', { a: 'middle', c: 'k m' }));
    return s;
  }
  function altYol(S, u, t) {
    const cx = 170, cy = 136;
    let s = P(S, hucre(cx, cy, 104, 100, 0.04, 3), 'paper', 'line', 1.4);
    const rm = 84 - 20 * u;
    for (let k = 0; k < 14; k++) { const a = (k / 14) * 2 * Math.PI; s += E(S, cx + rm * Math.cos(a), cy + rm * Math.sin(a), 13, 5.5, 'warn-soft', 'warn', 1.2, 1, (a * 180) / Math.PI + 90); }
    s += C(S, cx, cy, rm - 8, 'crit-soft', 'crit', 1, 0.4 + 0.5 * u);
    const pts = []; for (let k = 0; k < 40; k++) { const a = (k / 40) * 2 * Math.PI, r = 58 - 32 * u + (3 + 8 * u) * Math.cos(10 * a); pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
    s += P(S, yol(pts), 'paper', 'ink', 1.2);
    if (u > 0.3) [[-10, 6], [12, -8], [4, 14]].forEach(([dx, dy], k) => { s += P(S, hucre(cx + dx * (1 - 0.5 * u), cy + dy * (1 - 0.5 * u), 7, 5, 0.2, k), 'accent-soft', 'accent', 1, sm((u - 0.3) / 0.3)); });
    s += S.t(cx, 22, ['Músculo liso (H1 → contracción)'], { a: 'middle', c: 'k b', renk: 'warn' }) + bag(S, cx + 72, cy - 30, 272, 92) + S.t(274, 88, ['Edema de', 'mucosa'], { c: 'k b', renk: 'crit', lh: 15 });
    if (u > 0.4) s += S.t(cx, 262, 'Secreción de moco ↑', { a: 'middle', c: 'k b', renk: 'accent' });
    return s;
  }
  function dolasim(S, u, t) {
    const d = 26 + 26 * u;
    let s = P(S, 'M0 168H360V262H0Z', 'warn-soft', 'none', 0, 0.3);
    s += P(S, `M14 ${f(72 - d / 2 - 8)}H346V${f(72 - d / 2)}H14Z`, 'crit-soft', 'crit', 1.4) + P(S, `M14 ${f(72 + d / 2)}H346V${f(72 + d / 2 + 8)}H14Z`, 'crit-soft', 'crit', 1.4);
    s += P(S, `M14 ${f(72 - d / 2)}H346V${f(72 + d / 2)}H14Z`, 'crit-soft', 'none', 0, 0.35);
    for (let k = 0; k < 7; k++) { const x = 14 + ((t * 50 + k * 50) % 332); s += E(S, x, 72 + ((k % 3) - 1) * d * 0.22, 7, 4, 'crit', 'none', 0, 0.7); }
    s += P(S, 'M14 150H346M14 168H346', 'none', 'crit', 2) + P(S, 'M14 151H346V167H14Z', 'crit-soft', 'none', 0, 0.5);
    const ac = 4 + 10 * u;
    [80, 180, 280].forEach((x, j) => { s += P(S, `M${f(x - ac)} 168H${f(x + ac)}`, 'none', 'paper', 4); s += S.akis([[x, 160], [x + (j - 1) * 10, 200], [x + (j - 1) * 26, 246]], t, { renk: 'basic', n: 3, hiz: 0.2 + 0.5 * u, r: 3.4 }); });
    s += S.t(14, 20, 'Dilatación arteriolar (H2) → RVS ↓', { c: 'k b', renk: 'crit' }) + S.t(14, 140, 'Capilar', { c: 'k m' }) + S.t(346, 258, 'Fuga de líquido → hipovolemia', { a: 'end', c: 'k b', renk: 'basic' });
    return s;
  }
  const ANA = {
    ust: { ciz: (S, u) => ustYol(S, u), zincir: ['Histamina, leucotrieno, BK-A, PAF', 'Permeabilidad vascular ↑', 'Edema de faringe, laringe y tráquea → obstrucción de la vía aérea superior'],
      metin: 'El angioedema de la faringe, la laringe y la tráquea obstruye la vía aérea superior; la muerte puede deberse a asfixia. La histamina, los leucotrienos, la BK-A y el factor activador de plaquetas aumentan la permeabilidad vascular. [[K7 s. 2356–2357]] El área de la luz es esquemática.' },
    alt: { ciz: altYol, zincir: ['Histamina', 'H1 → se contrae el músculo liso bronquial', 'Broncoespasmo + edema de mucosa → obstrucción de la vía aérea inferior'],
      metin: 'La activación del receptor H1 contrae el músculo liso bronquial; con el edema de mucosa y el aumento de la secreción de moco se estrecha la vía aérea inferior. [[K7 s. 2357]]' },
    dol: { ciz: dolasim, zincir: ['Histamina, BK-A → bradicinina', 'H2 → vasodilatación, taquicardia, contractilidad ↑', 'Fuga de líquido + RVS ↓ → shock circulatorio'],
      metin: 'La fuga de líquido hacia la piel y las vísceras causa hipovolemia y la dilatación arteriolar, un descenso de la resistencia vascular sistémica. La hipoperfusión coronaria y la hipoxemia arterial llevan a arritmia e isquemia miocárdica, y el shock prolongado, a acidosis láctica. [[K7 s. 2357]]' }
  };
  function zincir(S, z, gen) {
    const n = Math.floor(gen / (S.dar ? 8.4 : 7.2));
    let s = '', y = 8;
    const ikon = [
      (yy) => P(S, `M14 ${yy + 2}L26 ${yy - 6}L36 ${yy + 3}L32 ${yy + 16}L18 ${yy + 16}Z`, 'accent-soft', 'accent', 1.6) + P(S, `M36 ${yy + 3}L46 ${yy - 2}`, 'none', 'accent', 1.6),
      (yy) => P(S, `M8 ${yy + 2}H48M8 ${yy + 12}H48`, 'none', 'muted', 1.6) + P(S, `M16 ${yy - 6}C18 ${yy + 20} 22 ${yy + 20} 24 ${yy - 6}C26 ${yy + 20} 30 ${yy + 20} 32 ${yy - 6}C34 ${yy + 20} 38 ${yy + 20} 40 ${yy - 6}`, 'none', 'clin', 2.2),
      (yy) => C(S, 28, yy + 5, 13, 'crit-soft', 'crit', 1.6) + P(S, `M22 ${yy - 1}L34 ${yy + 11}M34 ${yy - 1}L22 ${yy + 11}`, 'none', 'crit', 2)
    ];
    z.forEach((v, k) => {
      const sat = sar(v, n);
      s += ikon[k](y + 6) + S.t(62, y + 14, sat, { c: 'k b', lh: S.dar ? 19 : 17 });
      const h = Math.max(36, sat.length * (S.dar ? 19 : 17) + 14);
      if (k < 2) s += S.ok([[28, y + 22], [28, y + h + 2]], { renk: 'muted', w: 1.6 });
      y += h + 14;
    });
    return s;
  }
  VIZ.kl27c_ana = (el) => SEKIL.sahne(el, {
    baslik: 'Vía aérea y circulación en la anafilaxia', vb: [640, 290], vbDar: [360, 560], hareket: true, sure: 6, dongu: false,
    secenek: { id: 'a', ad: 'Sistema', liste: [{ d: 'ust', ad: 'Vía aérea superior' }, { d: 'alt', ad: 'Vía aérea inferior' }, { d: 'dol', ad: 'Circulación' }] },
    ciz: (S, t, p) => {
      const A = ANA[p.a], u = sm(cl(t / 5, 0, 1));
      return S.dar ? yer(0, 6, A.ciz(S, u, t)) + yer(10, 296, zincir(S, A.zincir, 330)) : yer(0, 10, A.ciz(S, u, t)) + yer(380, 30, zincir(S, A.zincir, 250));
    },
    metin: (p) => ANA[p.a].metin
  });

  /* ---------- 7) Akut tedavi (Tablo 54–8): basamak ve donanım ---------- */
  function sol(S, i, t) { // yerel ≈ 330 × 320
    const op = (k) => (k === i ? 1 : 0.32);
    let s = '';
    // IV sıvı ve basınçlı torba
    let a = P(S, 'M58 4V18', 'none', 'muted', 2) + P(S, 'M28 18H88Q96 18 96 26V112Q96 128 80 134L66 140H50L36 134Q20 128 20 112V26Q20 18 28 18Z', 'paper', 'muted', 1.6);
    a += P(S, 'M22 54H94V112Q94 126 80 132L66 138H50L36 132Q22 126 22 112Z', 'basic-soft', 'none', 0, 0.9) + S.t(58, 92, 'Líquido IV', { a: 'middle', c: 'k b' });
    if (i === 3) a += P(S, 'M12 30H104V120Q104 140 84 144H32Q12 140 12 120Z', 'none', 'accent', 2.4, 1, true) + P(S, 'M104 100Q124 100 126 116', 'none', 'accent', 1.6) + E(S, 130, 128, 9, 13, 'accent-soft', 'accent', 1.6);
    a += P(S, 'M58 140V150', 'none', 'muted', 3) + P(S, rr(50, 150, 16, 40, 5), 'paper', 'muted', 1.4) + P(S, 'M51 178H65V186Q65 189 62 189H54Q51 189 51 186Z', 'basic-soft', 'none', 0);
    const hz = i === 3 ? 2.6 : 0.8; a += C(S, 58, 156 + ((t * hz) % 1) * 20, 2.6, 'basic', 'none', 0);
    s += yer(0, 0, a, op(3));
    // ana hat ve kanül
    let h = P(S, 'M58 190V236C58 258 74 268 96 268H300', 'none', 'muted', 7) + P(S, 'M58 190V236C58 258 74 268 96 268H300', 'none', 'paper', 3.4);
    h += P(S, rr(300, 261, 16, 14, 3), 'accent-soft', 'accent', 1.4) + P(S, 'M316 268H330', 'none', 'muted', 3) + S.t(316, 296, 'Cánula IV', { a: 'middle', c: 'k m' });
    s += h;
    // şüpheli ilaç
    let d = P(S, 'M134 22H166Q172 22 172 28V78Q172 90 160 92H140Q128 90 128 78V28Q128 22 134 22Z', 'paper', 'muted', 1.5) + P(S, 'M130 54H170V78Q170 88 160 90H140Q130 88 130 78Z', 'clin-soft', 'none', 0);
    d += P(S, 'M150 92V102', 'none', 'muted', 3) + P(S, rr(144, 102, 12, 28, 4), 'paper', 'muted', 1.3) + P(S, 'M150 130V268', 'none', 'muted', 3.4) + P(S, rr(142, 196, 16, 22, 3), 'line', 'muted', 1.3);
    if (i !== 0) d += C(S, 150, 106 + ((t * 0.8) % 1) * 16, 2.2, 'clin', 'none', 0);
    else d += carpi(S, 150, 207, 13);
    d += S.t(150, 14, 'Fármaco sospechoso', { a: 'middle', c: 'k b', renk: i === 0 ? 'crit' : 'ink' });
    s += yer(0, 0, d, op(0));
    // epinefrin enjektörü
    const py = i === 2 ? 172 + 52 * sm(t / 3) : 172;
    let e = P(S, rr(222, 150, 28, 4, 2), 'paper', 'ink', 1.4) + P(S, `M234 154V${f(py)}H238V154Z`, 'paper', 'ink', 1.2);
    e += P(S, rr(225, 168, 22, 80, 4), 'paper', 'ink', 1.5) + P(S, `M226 ${f(py + 6)}H246V246H226Z`, 'clin-soft', 'none', 0) + P(S, rr(226, py, 20, 6, 2), 'ink', 'none', 0, 0.8);
    e += P(S, rr(216, 166, 40, 5, 2), 'paper', 'ink', 1.3);
    for (let k = 0; k < 7; k++) e += P(S, `M240 ${178 + k * 10}H246`, 'none', 'muted', 1);
    e += P(S, 'M236 248V262', 'none', 'ink', 2.4) + P(S, 'M236 262V268', 'none', 'muted', 3);
    e += S.t(258, 186, 'Adrenalina', { c: 'k b', renk: 'clin' }) + S.t(258, 206, ['0,01–0,5 mg', 'IV o IM', 'Perfusión', '1–5 µg/min'], { c: 'k', lh: 16 });
    s += yer(0, 0, e, op(2));
    return s;
  }
  function sag(S, i, t) { // yerel ≈ 300 × 320
    const op = (k) => (k === i ? 1 : 0.32);
    let s = '';
    const fy = i === 1 ? 42 : 150;
    let o = P(S, rr(30, 26, 24, 148, 10), 'paper', 'muted', 1.6);
    for (let k = 0; k < 9; k++) o += P(S, `M54 ${40 + k * 14}H${k % 2 ? 48 : 44}`, 'none', 'muted', 1);
    o += C(S, 42, fy, 8, 'ok-soft', 'ok', 1.6) + P(S, rr(36, 174, 12, 10, 2), 'line', 'muted', 1) + C(S, 42, 196, 11, 'ok-soft', 'ok', 1.8) + P(S, 'M36 196H48', 'none', 'ok', 2);
    const cik = [[42, 26], [42, 12], [80, 8], [110, 30], [118, 80]];
    o += S.cizgi(cik, { renk: 'muted', w: 6 }) + S.cizgi(cik, { renk: 'paper', w: 2.6 });
    if (i === 1) o += S.akis(cik, t, { renk: 'ok', n: 5, hiz: 0.8, r: 3 });
    o += S.t(118, 100, '→ circuito', { a: 'middle', c: 'k m' }) + S.t(42, 228, '100% O₂', { a: 'middle', c: 'k b', renk: 'ok' });
    s += yer(0, 0, o, op(1));
    let tb = P(S, rr(170, 30, 16, 16, 3), 'paper', 'ink', 1.4);
    const ett = 'M178 46C178 120 200 182 262 212';
    tb += P(S, ett, 'none', 'muted', 10) + P(S, ett, 'none', 'paper', 6) + P(S, 'M258 208L272 218L262 222Z', 'muted', 'muted', 1);
    tb += E(S, 238, 200, 18, 10, 'basic-soft', 'basic', 1.4, 0.9, 28) + P(S, 'M182 104C200 100 214 92 220 80', 'none', 'basic', 1.2) + E(S, 224, 74, 6, 9, 'basic-soft', 'basic', 1.2, 1, 30);
    tb += S.t(232, 128, ['Tubo', 'endotraqueal'], { c: 'k m', lh: 15 });
    s += yer(0, 0, tb, op(3));
    let v = '';
    [['clin', 10], ['basic', 36], ['warn', 62]].forEach(([r, x]) => {
      v += P(S, rr(x, 244, 20, 9, 2), r, 'none', 0) + P(S, rr(x + 3, 253, 14, 5, 1), 'line', 'none', 0) + P(S, rr(x, 258, 20, 46, 5), 'paper', 'muted', 1.4) + P(S, rr(x + 2, 282, 16, 20, 4), r + '-soft', 'none', 0);
    });
    v += S.t(96, 256, ['Difenhidramina 50–75 mg IV', 'Ranitidina 150 mg IV', 'Hidrocortisona ≤200 mg IV', 'o metilprednisolona 1–2 mg/kg'], { c: 'k', lh: 17 });
    s += yer(0, 0, v, op(4));
    return s;
  }
  VIZ.kl27c_tedavi = (el) => SEKIL.adim(el, {
    baslik: 'Pasos del tratamiento agudo en la anafilaxia', vb: [640, 320], vbDar: [360, 660], hareket: true, oto: false,
    ortak: (S, i, t) => (S.dar ? yer(12, 8, sol(S, i, t)) + yer(4, 340, sag(S, i, t)) : yer(4, 2, sol(S, i, t)) + yer(340, 2, sag(S, i, t))),
    adimlar: [
      { ad: 'Detener', metin: 'Suspenda de inmediato la administración del fármaco responsable. El tratamiento se inicia sin demora y se elige según la gravedad de la reacción; la triptasa sérica ayuda a confirmar el diagnóstico. [[K7 s. 2358]]' },
      { ad: 'Oxígeno', metin: 'Administre oxígeno al 100%. [[K7 s. 2358]]' },
      { ad: 'Adrenalina', metin: 'La tabla de K7 da para la adrenalina un intervalo de 0,01–0,5 mg IV o IM; la dosis y la vía se eligen según la gravedad de la reacción y en el adulto puede ser necesaria una perfusión de 1–5 µg/min. [[K7 s. 2358–2359]]' },
      { ad: 'Vía aérea y líquidos', metin: 'Valore la necesidad de intubación y administre un bolo de líquido intravenoso. [[K7 s. 2358]]' },
      { ad: 'Fármacos complementarios', metin: 'La tabla incluye difenhidramina 50–75 mg IV, ranitidina 150 mg IV e hidrocortisona, como máximo 200 mg IV, o metilprednisolona 1–2 mg/kg. [[K7 s. 2358–2359]]' }
    ]
  });

  /* ---------- 8) Tetikleyiciler: kaynak payı, sıklık ve başlangıç zamanı ---------- */
  function halka(S, cx, cy, R, r, dilim) {
    let s = '', a0 = -Math.PI / 2;
    dilim.forEach(([v, renk]) => {
      const a1 = a0 + (v / 100) * 2 * Math.PI, b = a1 - a0 > Math.PI ? 1 : 0, pt = (rr2, a) => `${f(cx + rr2 * Math.cos(a))} ${f(cy + rr2 * Math.sin(a))}`;
      s += P(S, `M${pt(R, a0)}A${R} ${R} 0 ${b} 1 ${pt(R, a1)}L${pt(r, a1)}A${r} ${r} 0 ${b} 0 ${pt(r, a0)}Z`, renk + (renk === 'line' ? '' : '-soft'), renk === 'line' ? 'muted' : renk, 1.6);
      const am = (a0 + a1) / 2; s += S.t(cx + ((R + r) / 2) * Math.cos(am), cy + ((R + r) / 2) * Math.sin(am) + 5, v + '\x25', { a: 'middle', c: 'b k' });
      a0 = a1;
    });
    return s + S.t(cx, cy - 2, '789', { a: 'middle', c: 'b' }) + S.t(cx, cy + 18, 'casos', { a: 'middle', c: 'k m' });
  }
  function logSatir(S, sat, eks, o) {
    const { x0, x1, d0, d1 } = o, X = (v) => x0 + ((Math.log10(v) - d0) / (d1 - d0)) * (x1 - x0);
    let s = '';
    for (let d = d0; d <= d1; d++) s += `<line x1="${f(X(Math.pow(10, d)))}" x2="${f(X(Math.pow(10, d)))}" y1="${o.y0 - 8}" y2="${o.y1}" class="sk-izgara"/>` + S.t(X(Math.pow(10, d)), o.y1 + 18, o.et(d), { a: 'middle', c: 'k m' });
    s += `<path d="M${x0} ${o.y1}H${x1}" class="sk-eksen"/>` + S.t((x0 + x1) / 2, o.y1 + 40, eks, { a: 'middle', c: 'k' });
    sat.forEach((r, k) => {
      const y = o.y0 + k * o.ara;
      s += S.t(o.etX, y + (S.dar ? -12 : 5), r.ad, { a: S.dar ? undefined : 'end', c: 'k b' });
      if (r.b != null) s += P(S, rr(X(r.a), y - 7, Math.max(8, X(r.b) - X(r.a)), 14, 7), r.renk + '-soft', r.renk, 1.6);
      else s += C(S, X(r.a), y, 7, r.renk, 'paper', 2);
      s += S.t((r.b != null ? X(r.b) : X(r.a)) + 12, y + 5, r.yaz, { c: 'k b', renk: r.renk });
    });
    return s;
  }
  const TET = {
    kaynak: { metin: 'En 789 reacciones anafilácticas y anafilactoides, las fuentes más frecuentes son los bloqueantes neuromusculares (58%), el látex (17%) y los antibióticos (15%); el 10% restante corresponde a otras fuentes. [[K7 s. 2356]] Se ha propuesto una sensibilización por iones de amonio presentes en otros productos incluso en quien recibe un relajante muscular por primera vez. [[K7 s. 2359]]' },
    siklik: { metin: 'Se produce un caso de anafilaxia por cada 3.500–20.000 anestesias. [[K7 s. 2356]] Se producen reacciones alérgicas a los relajantes musculares en aproximadamente uno de cada 6.500 pacientes, al propofol en uno de cada 60.000 y al tiopental en uno de cada 30.000. La anafilaxia por látex afecta aproximadamente a uno de cada 10.000 niños. [[K7 s. 2359–2360]] La escala es logarítmica; hacia la derecha el suceso es más raro.' },
    blak: { metin: 'El 1–4% de las administraciones de betalactámicos acaba en reacción alérgica; la fuente indica que el 0,004–0,015% de estas reacciones es anafilaxia (el denominador es la reacción, no la administración). En la población, la alergia a la penicilina llega al 2%. Se han descrito tasas de sensibilidad cruzada a las cefalosporinas del 2–7% y de hasta el 50% en pacientes con antecedentes de anafilaxia por penicilina, aunque estas cifras probablemente están sobrestimadas. [[K7 s. 2360–2361]]' },
    zaman: { metin: 'La anafilaxia comienza minutos después de la exposición en la persona sensible. [[K7 s. 2356]] La reacción al látex puede comenzar más de una hora después del primer contacto y por ello atribuirse erróneamente al fármaco o al hemoderivado; el tratamiento agudo es el mismo. [[K7 s. 2360]]' }
  };
  VIZ.kl27c_tetik = (el) => SEKIL.sahne(el, {
    baslik: 'Desencadenantes de la anafilaxia perioperatoria', vb: [640, 320], vbDar: [360, 470],
    secenek: { id: 'g', ad: 'Vista', liste: [{ d: 'kaynak', ad: '789 casos' }, { d: 'siklik', ad: 'Frecuencia por agente' }, { d: 'blak', ad: 'Tasas con β-lactámicos' }, { d: 'zaman', ad: 'Momento de inicio' }] },
    ciz: (S, t, p) => {
      const D = S.dar;
      if (p.g === 'kaynak') {
        const dl = [[58, 'clin'], [17, 'accent'], [15, 'basic'], [10, 'line']], ad = ['Bloqueante neuromuscular', 'Látex', 'Antibiótico', 'Otros'];
        let s = D ? halka(S, 180, 150, 120, 66, dl) : halka(S, 170, 160, 128, 70, dl);
        ad.forEach((a, k) => { const x = D ? 40 : 348, y = D ? 306 + k * 36 : 104 + k * 40, r = dl[k][1]; s += C(S, x, y - 5, 9, r === 'line' ? 'line' : r + '-soft', r === 'line' ? 'muted' : r, 1.6) + S.t(x + 18, y, `${a} · ${dl[k][0]}%`, { c: 'b' }); });
        return s;
      }
      if (p.g === 'siklik') {
        const sat = [{ ad: 'Anafilaxia en la anestesia', a: 3500, b: 20000, renk: 'crit', yaz: '1/3.500–20.000' }, { ad: 'Relajante muscular', a: 6500, renk: 'clin', yaz: '1/6.500' },
          { ad: 'Látex (niños)', a: 10000, renk: 'accent', yaz: '1/10.000' }, { ad: 'Tiopental', a: 30000, renk: 'basic', yaz: '1/30.000' }, { ad: 'Propofol', a: 60000, renk: 'basic', yaz: '1/60.000' }];
        return logSatir(S, sat, '1 de cada N anestesias (log) · más rara hacia la derecha', D ? { x0: 16, x1: 300, y0: 40, y1: 400, ara: 72, d0: 3, d1: 5, etX: 16, et: (d) => '1/' + ['1.000', '10.000', '100.000'][d - 3] }
          : { x0: 200, x1: 520, y0: 30, y1: 260, ara: 48, d0: 3, d1: 5, etX: 186, et: (d) => '1/' + ['1.000', '10.000', '100.000'][d - 3] });
      }
      if (p.g === 'blak') {
        const sat = [{ ad: 'Anafilaxia en una reacción a betalactámicos', a: 0.004, b: 0.015, renk: 'crit', yaz: '0,004–0,015%' }, { ad: 'Anafilaxia por penicilina', a: 0.01, renk: 'crit', yaz: '0,01%' },
          { ad: 'Reacción alérgica a betalactámicos', a: 1, b: 4, renk: 'clin', yaz: '1–4%' }, { ad: 'Alergia a la penicilina en la población', a: 2, renk: 'basic', yaz: '≤ 2%' },
          { ad: 'Cruzada a cefalosporinas', a: 2, b: 7, renk: 'accent', yaz: '2–7%' }, { ad: 'Cruzada si hubo anafilaxia', a: 50, renk: 'warn', yaz: '≤ 50%' }];
        const et = (d) => ['0,001', '0,01', '0,1', '1', '10', '100'][d + 3] + '\x25';
        return logSatir(S, sat, 'Tasa (%, log)', D ? { x0: 16, x1: 290, y0: 40, y1: 420, ara: 62, d0: -3, d1: 2, etX: 16, et } : { x0: 220, x1: 540, y0: 26, y1: 262, ara: 40, d0: -3, d1: 2, etX: 206, et });
      }
      const x0 = D ? 20 : 150, x1 = D ? 340 : 610, X = (m) => x0 + (m / 120) * (x1 - x0), y1 = D ? 300 : 240;
      let s = '';
      [0, 30, 60, 90, 120].forEach((m) => { s += `<line x1="${f(X(m))}" x2="${f(X(m))}" y1="40" y2="${y1}" class="sk-izgara"/>` + S.t(X(m), y1 + 18, String(m), { a: 'middle', c: 'k m' }); });
      s += `<path d="M${x0} ${y1}H${x1}" class="sk-eksen"/>` + S.t((x0 + x1) / 2, y1 + 40, 'Tras la primera exposición (min, esquemático)', { a: 'middle', c: 'k' });
      const r1 = D ? 100 : 100, r2 = D ? 210 : 180;
      s += S.t(D ? x0 : x0 - 14, D ? r1 - 30 : r1 + 5, 'Fármaco IV', { a: D ? undefined : 'end', c: 'b' }) + P(S, rr(X(0), r1 - 14, X(10) - X(0), 28, 8), 'crit-soft', 'crit', 1.6) + S.t(X(10) + 10, r1 + 5, 'en minutos', { c: 'k b', renk: 'crit' });
      s += S.t(D ? x0 : x0 - 14, D ? r2 - 30 : r2 + 5, 'Látex', { a: D ? undefined : 'end', c: 'b' }) + P(S, rr(X(60), r2 - 14, X(120) - X(60), 28, 8), 'warn-soft', 'warn', 1.6, 1, true) + S.ok([[X(60), r2], [X(118), r2]], { renk: 'warn', w: 2 });
      s += S.cizgi([[X(60), 40], [X(60), y1]], { renk: 'warn', w: 2, kesik: true }) + S.t(X(60) + 6, 56, '1 h', { c: 'k b', renk: 'warn' }) + S.t(X(60) + 8, r2 + 40, ['Puede comenzar', '> 1 h después'], { c: 'k b', renk: 'warn', lh: 16 });
      return s;
    },
    metin: (p) => TET[p.g].metin
  });

  /* ---------- 9) Resimler (GPT Image) ---------- */
  VIZ.kl27c_goz = (el) => SEKIL.cizim(el, {
    baslik: 'Protección de los párpados', giris: 'Cerrar los párpados tras la pérdida de conciencia y antes de la intubación puede reducir el riesgo de abrasión. [[K7 s. 2348]]',
    gorunumler: [{ ad: 'Protección de los párpados', resim: '../img/klinik/27c-goz.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 246, y: 269, ad: 'Cinta palpebral', metin: 'Se usa cinta o un apósito adhesivo transparente para mantener el párpado cerrado con seguridad. [[K7 s. 2348]]' },
        { x: 855, y: 328, ad: 'Hendidura palpebral cerrada', metin: 'Se evita el contacto directo de la mascarilla, los campos, las líneas y las almohadillas con el ojo. [[K7 s. 2348]]' }
      ]
    }]
  });

  VIZ.kl27c_pron = (el) => SEKIL.cizim(el, {
    baslik: 'Posición en la cirugía de columna en decúbito prono', giris: 'En decúbito prono, una intervención de columna prolongada y la compresión abdominal que dificulta el drenaje venoso se han asociado con NOI. [[K7 s. 2349]]',
    gorunumler: [{ ad: 'Posición en la cirugía de columna en decúbito prono', resim: '../img/klinik/27c-pron.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 94, y: 287, ad: 'Zona periocular', metin: 'Puede aparecer neuropatía óptica isquémica aunque no haya presión directa sobre el ojo. [[K7 s. 2349]]' },
        { x: 411, y: 293, ad: 'Cara inferior del abdomen', metin: 'La compresión del abdomen puede dificultar el drenaje venoso y contribuir al riesgo de NOI en una cirugía de columna prolongada. [[K7 s. 2349]]' },
        { x: 415, y: 195, ad: 'Zona de cirugía de columna', metin: 'En la cirugía con instrumentación, una duración superior a 6 h y una pérdida de sangre superior a 1 L se han asociado con NOI. [[K7 s. 2349]]' }
      ]
    }]
  });

  VIZ.kl27c_odem_resim = (el) => SEKIL.cizim(el, {
    baslik: 'Puntos de estrechamiento anatómico en el angioedema de la vía aérea superior',
    giris: 'El edema de la lengua, el paladar blando, la epiglotis y la hendidura glótica puede obstruir con rapidez la vía aérea superior. [[K7 s. 2355]]',
    gorunumler: [{
      ad: 'Corte sagital · vía aérea superior', resim: '../img/klinik/27c-anjiyoodem-hava-yolu.webp', en: 1024, boy: 768,
      noktalar: [
        { x: 380, y: 445, ad: '1. Lengua hinchada', metin: 'La lengua, como el tejido subcutáneo, puede ser sitio de angioedema; K7 menciona la mucosa de la faringe y la laringe para la vía aérea (el detalle de la lengua es una inferencia). [[K7 s. 2355]]' },
        { x: 478, y: 405, ad: '2. Paladar blando y úvula', metin: 'El edema de la mucosa de la faringe puede poner en peligro rápidamente la vía aérea; el detalle del paladar blando y la úvula es esquemático. [[K7 s. 2355]]' },
        { x: 488, y: 520, ad: '3. Epiglotis y pliegues aritenoepiglóticos', metin: 'El edema de la mucosa de la laringe puede poner en peligro rápidamente la vía aérea; la muerte puede deberse a asfixia. [[K7 s. 2355–2356]]' },
        { x: 474, y: 598, ad: '4. Hendidura glótica (estrechada)', metin: 'El edema en la laringe produce obstrucción de la vía aérea superior; en el tratamiento, lo primero es el manejo de la vía aérea. [[K7 s. 2355–2357]]' },
        { x: 490, y: 682, ad: '5. Mucosa traqueal', metin: 'El angioedema de la tráquea también produce obstrucción de la vía aérea superior. [[K7 s. 2357]]' },
        { x: 282, y: 412, ad: '6. Labio', metin: 'El angioedema es una hinchazón profunda, sin fóvea, que afecta al tejido subcutáneo; puede verse en los labios y la cara y la afectación de la vía aérea se valora aparte (inferencia). [[K7 s. 2355]]' }
      ]
    }]
  });

  VIZ.kl27c_tedavi_resim = (el) => SEKIL.cizim(el, {
    baslik: 'Respuesta aguda en quirófano ante la anafilaxia',
    giris: 'Suspenda de inmediato el posible desencadenante, suministre oxígeno al 100%, administre adrenalina e inicie la perfusión de cristaloides a presión. [[K7 s. 2358–2359]]',
    gorunumler: [{
      ad: 'Disposición del quirófano', resim: '../img/klinik/27c-anafilaksi-tedavi.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 790, y: 295, ad: '1. Línea de antibiótico cerrada (pinza de rodillo)', metin: 'La perfusión del posible fármaco o antibiótico responsable se detiene en cuanto se sospecha. [[K7 s. 2358]]' },
        { x: 162, y: 232, ad: '2. Flotador del caudalímetro de O₂', metin: 'Se aplica de inmediato oxígeno al 100% ante el riesgo de broncoespasmo e hipoxia. [[K7 s. 2358]]' },
        { x: 368, y: 286, ad: '3. Tubo endotraqueal', metin: 'Se valoran la permeabilidad de la vía aérea y la necesidad de intubación; el edema de la vía aérea superior puede progresar con rapidez. [[K7 s. 2357–2358]]' },
        { x: 670, y: 148, ad: '4. Bolsa de perfusión a presión', metin: 'Se administra un bolo rápido de líquido IV para corregir la hipovolemia por fuga capilar y vasodilatación. [[K7 s. 2357–2358]]' },
        { x: 345, y: 578, ad: '5. Jeringa de adrenalina', metin: 'Ocupa el tercer lugar en la tabla de K7; la tabla da 0,01–0,5 mg IV/IM según la gravedad y, si es necesario, una perfusión de 1–5 µg/min. [[K7 s. 2358–2359]]' },
        { x: 408, y: 560, ad: '6. Viales de fármacos complementarios', metin: 'El bloqueante H1/H2 y los corticoides se añaden tras la adrenalina, el O₂ al 100% y la reanimación con líquidos. [[K7 s. 2358–2359]]' }
      ]
    }]
  });
})();
