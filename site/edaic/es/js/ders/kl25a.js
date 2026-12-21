(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak çizim yardımcıları ---------- */
  const P = (S, d, fill, stroke, w = 1.6, op) =>
    `<path d="${d}" style="fill:${S.renk(fill || 'none')};stroke:${S.renk(stroke || 'none')};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${op != null ? ';opacity:' + op : ''}"/>`;
  const EL = (S, cx, cy, rx, ry, fill, stroke, w = 1.4, op) =>
    `<ellipse cx="${S.f(cx)}" cy="${S.f(cy)}" rx="${S.f(rx)}" ry="${S.f(ry)}" style="fill:${S.renk(fill || 'none')};stroke:${S.renk(stroke || 'none')};stroke-width:${w}${op != null ? ';opacity:' + op : ''}"/>`;
  const G = (x, y, ic) => `<g transform="translate(${x} ${y})">${ic}</g>`;
  const vg = (x, n = 0) => (+x).toFixed(n).replace('.', ',');
  const hs = (k) => { const s = Math.sin(k * 12.9898 + 78.233) * 43758.5453; return s - Math.floor(s); };
  const fr = (x) => x - Math.floor(x);
  const yuv = (pts) => { /* kapalı yumuşak eğri (orta nokta kuadratik) */
    const n = pts.length, m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    let d = `M${m(pts[n - 1], pts[0]).map((v) => v.toFixed(1)).join(' ')}`;
    pts.forEach((q, i) => { const e = m(q, pts[(i + 1) % n]); d += ` Q${q[0].toFixed(1)} ${q[1].toFixed(1)} ${e[0].toFixed(1)} ${e[1].toFixed(1)}`; });
    return d + 'Z';
  };
  const hucre = (cx, cy, rx, ry, tohum) => yuv(Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2, k = 1 + (hs(tohum * 10 + i) - 0.5) * 0.14;
    return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k];
  }));

  /* serum torbası: dol 0–1 */
  function torba(S, x, y, w, h, dol, renk) {
    const yb = y + h * 0.9;
    let s = P(S, `M${x + w * 0.42} ${y - 4} h${w * 0.16}`, 'none', 'muted', 2);
    s += P(S, `M${x + w * 0.2} ${y} H${x + w * 0.8} Q${x + w} ${y} ${x + w} ${y + h * 0.14} V${y + h * 0.74} Q${x + w} ${yb} ${x + w * 0.62} ${yb} H${x + w * 0.38} Q${x} ${yb} ${x} ${y + h * 0.74} V${y + h * 0.14} Q${x} ${y} ${x + w * 0.2} ${y} Z`, 'paper', 'muted', 1.4);
    if (dol > 0.01) {
      const yl = y + h * 0.1 + (1 - Math.min(dol, 1)) * h * 0.66;
      s += P(S, `M${x + 1.8} ${yl} H${x + w - 1.8} V${y + h * 0.74} Q${x + w - 1.8} ${yb - 1.6} ${x + w * 0.62} ${yb - 1.6} H${x + w * 0.38} Q${x + 1.8} ${yb - 1.6} ${x + 1.8} ${y + h * 0.74} Z`, renk + '-soft', 'none', 0);
      s += P(S, `M${x + 2} ${yl} H${x + w - 2}`, 'none', renk, 1.2);
    }
    s += P(S, `M${x + w * 0.44} ${yb} V${y + h} M${x + w * 0.56} ${yb} V${y + h}`, 'none', 'muted', 1.4);
    return s;
  }

  /* dereceli silindir: oran 0–1 */
  function silindir(S, x, y, w, h, oran, renk, cizik = 5) {
    let s = '';
    const ys = y + h - Math.min(oran, 1.04) * h;
    if (oran > 0.005) s += P(S, `M${x + 1.5} ${ys + 3} Q${x + w / 2} ${ys - 2} ${x + w - 1.5} ${ys + 3} V${y + h} Q${x + w - 1.5} ${y + h + 5} ${x + w - 6} ${y + h + 5} H${x + 6} Q${x + 1.5} ${y + h + 5} ${x + 1.5} ${y + h} Z`, renk + '-soft', renk, 1.2);
    s += P(S, `M${x - 4} ${y} H${x} V${y + h} Q${x} ${y + h + 6} ${x + 6} ${y + h + 6} H${x + w - 6} Q${x + w} ${y + h + 6} ${x + w} ${y + h} V${y} H${x + w + 4}`, 'none', 'muted', 1.6);
    s += P(S, `M${x - 6} ${y + h + 9} H${x + w + 6}`, 'none', 'muted', 3);
    for (let k = 1; k < cizik; k++) s += P(S, `M${x} ${y + h - (k / cizik) * h} h${k % 2 ? 5 : 9}`, 'none', 'muted', 1);
    return s;
  }

  /* kapiller: endotel hücreleri, aralarında yarıklar */
  function kapiler(S, x0, x1, yc, r, L = 62) {
    const gap = 6, yarik = [];
    let s = P(S, `M${x0} ${yc - r} H${x1} V${yc + r} H${x0} Z`, 'crit-soft', 'none', 0, 0.55);
    for (let xs = x0; xs < x1 - 10; xs += L) {
      const xe = Math.min(xs + L - gap, x1), m = (xs + xe) / 2;
      s += P(S, `M${xs} ${yc - r} H${xe} V${yc - r - 5} Q${m} ${yc - r - 16} ${xs} ${yc - r - 5} Z`, 'basic-soft', 'basic', 1.2);
      s += P(S, `M${xs} ${yc + r} H${xe} V${yc + r + 5} Q${m} ${yc + r + 16} ${xs} ${yc + r + 5} Z`, 'basic-soft', 'basic', 1.2);
      s += EL(S, m, yc - r - 7, 8, 3.2, 'basic', 'none', 0, 0.5) + EL(S, m, yc + r + 7, 8, 3.2, 'basic', 'none', 0, 0.5);
      if (xe < x1 - 4) yarik.push(xe + gap / 2);
    }
    return { s, yarik };
  }

  /* arter basıncı dalgası (0–1), dikrotik çentikli */
  function ab(u) {
    const b = 0.075;
    if (u < 0.1) return b + (1 - b) * Math.sin((u / 0.1) * Math.PI / 2);
    if (u < 0.32) return 1 - 0.45 * (u - 0.1) / 0.22;
    if (u < 0.36) return 0.55 - 0.07 * (u - 0.32) / 0.04;
    if (u < 0.42) return 0.48 + 0.08 * Math.sin(((u - 0.36) / 0.06) * Math.PI);
    return b + (0.48 - b) * Math.exp(-(u - 0.42) * 6);
  }

  /* ---------- 1) İntravasküler hacim durumu: monitör, VCİ, idrar, doku ---------- */
  const BULGU = {
    hafif: {
      ad: 'Pérdida 5%', kh: 92, sis: 118, dia: 74, ppv: 0.05, vci: 0.62, kol: 0.3, idr: 0.7, renk: 'basic',
      khY: 'FC normal o ↑', kbY: 'PA normal', idY: 'Algo disminuida', dkY: 'Mucosa seca', bilinc: 'Conciencia normal',
      metin: 'En la pérdida leve (5%) de líquido las mucosas están secas y el flujo urinario está ligeramente disminuido; la conciencia es normal y todavía no hay cambios ortostáticos. [[K7 s. 2248–2249]]'
    },
    orta: {
      ad: 'Pérdida 10%', kh: 110, sis: 104, dia: 66, ppv: 0.14, vci: 0.42, kol: 0.55, idr: 0.42, renk: 'warn',
      khY: 'FC >100 lpm', kbY: 'PA algo ↓|varía al respirar', idY: 'Disminuida', dkY: 'Mucosa muy seca', bilinc: 'Letárgico · cambio ortostático',
      metin: 'En la pérdida moderada (10%) de líquido las mucosas están muy secas y el paciente está letárgico; se observan cambios ortostáticos de la FC y la PA y variación respiratoria de la presión arterial. [[K7 s. 2248–2249]]'
    },
    agir: {
      ad: 'Pérdida 15%', kh: 132, sis: 82, dia: 52, ppv: 0.22, vci: 0.24, kol: 0.8, idr: 0.14, renk: 'crit',
      khY: 'FC >120 lpm', kbY: 'PA disminuida', idY: 'Muy disminuida', dkY: 'Extremadamente seca', bilinc: 'Marcadamente deprimida',
      metin: 'En la pérdida grave (15%) la conciencia está marcadamente deprimida, el pulso es >120 lpm y la presión arterial está disminuida; en el cambio ortostático la FC aumenta >15 lpm y la PA desciende >10 mmHg; la acidosis láctica progresa y en la ecografía la vena cava puede verse colapsada. [[K7 s. 2248–2249]]'
    },
    akut: {
      ad: 'Hemorragia aguda', kh: 116, sis: 96, dia: 60, ppv: 0.17, vci: 0.32, kol: 0.65, idr: 0.35, renk: 'crit',
      khY: 'Plenitud del pulso ↓', kbY: 'PA ↓ con presión|positiva y anestésicos', idY: 'Disminuida', dkY: 'Hto sin cambios al inicio', bilinc: '',
      metin: 'En la hipovolemia secundaria a hemorragia aguda, como no hay tiempo para que el líquido extravascular pase al interior del vaso, la Hb y el Hto iniciales suelen permanecer sin cambios; en la operación orientan la plenitud del pulso, la diuresis y la respuesta de la PA a la ventilación con presión positiva. [[K7 s. 2248–2249]][[K7 s. 2257]]'
    },
    hiper: {
      ad: 'Hipervolemia', kh: 104, sis: 132, dia: 84, ppv: 0.02, vci: 1, kol: 0.06, idr: 1.4, renk: 'clin',
      khY: 'ICC tardía: taquicardia', kbY: 'Presión del pulso|yugular ↑', idY: 'Aumentada (riñón normal)', dkY: 'Edema con fóvea', bilinc: '',
      metin: 'En un paciente con función cardiaca, hepática y renal normal, el edema con fóvea (presacro en el paciente encamado, pretibial en el que deambula) y el aumento del flujo urinario indican exceso de agua extracelular; en la insuficiencia cardiaca congestiva en fase tardía se observan taquicardia, taquipnea, crepitantes y secreción espumosa rosada, y en la radiografía líneas B de Kerley. [[K7 s. 2248–2249]]'
    }
  };

  function arterIzi(S, b, t, x0, x1, y0, y1) {
    const pmin = 30, pmax = 150, Yp = (pp) => y1 - ((pp - pmin) / (pmax - pmin)) * (y1 - y0);
    let s = P(S, `M${x0} ${y0} H${x1} V${y1} H${x0} Z`, 'chip', 'line', 1, 0.6);
    [60, 100, 140].forEach((v) => { s += P(S, `M${x0} ${Yp(v)} H${x1}`, 'none', 'line', 1, 0.8) + S.t(x0 + 4, Yp(v) - 3, String(v), { c: 'k m' }); });
    const pen = 6, per = 60 / b.kh, pts = [];
    for (let x = x0; x <= x1; x += 2) {
      const tau = t - pen + ((x - x0) / (x1 - x0)) * pen;
      const u = fr(tau / per), sol = 1 - b.ppv * (0.5 + 0.5 * Math.sin((2 * Math.PI * tau) / 4));
      pts.push([x, Yp(b.dia * (0.92 + 0.08 * sol) + (b.sis - b.dia) * sol * ab(u))]);
    }
    s += S.cizgi(pts, { renk: 'crit', w: 2.2 });
    s += S.daire(pts[pts.length - 1][0], pts[pts.length - 1][1], 3.5, { dolgu: 'crit', renk: 'paper' });
    return s;
  }

  function vciPanel(S, b, t, x, y, w, h) {
    const yc = y + h * 0.55, ax = x + w * 0.5;
    let s = P(S, `M${ax} ${y + 14} L${x + 6} ${y + h - 6} Q${ax} ${y + h + 14} ${x + w - 6} ${y + h - 6} Z`, 'muted', 'none', 0, 0.12);
    const dmax = h * 0.34, sol = 0.5 + 0.5 * Math.sin((2 * Math.PI * t) / 4);
    const d = dmax * b.vci * (1 - b.kol * 0.75 * sol) + 2;
    const xa = x + w - 62, x0 = x + 14;
    /* hepatik ven dalı */
    s += P(S, `M${xa - 70} ${yc - d / 2 - 1} Q${xa - 90} ${y + 34} ${xa - 120} ${y + 26}`, 'none', 'basic', Math.max(5, d * 0.45));
    s += P(S, `M${xa - 70} ${yc - d / 2 - 1} Q${xa - 90} ${y + 34} ${xa - 120} ${y + 26}`, 'none', 'basic-soft', Math.max(2, d * 0.45 - 3));
    /* VCİ uzun eksen + sağ atriyum */
    s += P(S, `M${x0} ${yc - d / 2} C${xa - 60} ${yc - d / 2} ${xa - 30} ${yc - d / 2 - 4} ${xa} ${yc - d * 0.55 - 6} L${xa} ${yc + d * 0.55 + 6} C${xa - 30} ${yc + d / 2 + 4} ${xa - 60} ${yc + d / 2} ${x0} ${yc + d / 2} Z`, 'basic-soft', 'basic', 2);
    const ra = 20 + 14 * b.vci * (1 - 0.3 * b.kol * sol);
    s += P(S, hucre(xa + 26, yc, ra + 6, ra * 0.9 + 8, 3), 'basic-soft', 'basic', 2);
    s += S.akis([[x0 + 4, yc], [xa + 20, yc]], t, { renk: 'basic', n: 4, hiz: 0.08 + 0.12 * b.vci, r: 2.6 });
    s += S.t(x0, y + 10, 'Eco subcostal · VCI eje largo', { c: 'k b' });
    s += S.t(xa + 26, yc + ra + 28, 'Aurícula derecha', { a: 'middle', c: 'k m' });
    s += S.t(x0, y + h + 4, b.vci < 0.5 ? 'VCI casi colapsada' : b.vci > 0.9 ? 'VCI llena' : 'VCI fina, colapsa al respirar', { c: 'k', renk: b.vci < 0.5 ? 'crit' : 'ink' });
    return s;
  }

  function idrarPanel(S, b, t, x, y, w, h) {
    const cx = x + w / 2, cy0 = y + 52, ch = h - 74, cw = Math.min(54, w - 34);
    let s = S.t(x, y + 10, 'Diuresis', { c: 'k b' });
    s += P(S, `M${cx} ${y + 18} V${cy0 - 8}`, 'none', 'warn', 5) + P(S, `M${cx} ${y + 18} V${cy0 - 8}`, 'none', 'paper', 2);
    const per = 1.6 / b.idr, u = fr(t / per);
    if (u < 0.6) {
      const yd = cy0 - 4 + (u / 0.6) * (ch * 0.4);
      s += P(S, `M${cx} ${yd - 6} Q${cx + 4} ${yd} ${cx} ${yd + 3} Q${cx - 4} ${yd} ${cx} ${yd - 6} Z`, 'warn', 'warn', 1);
    }
    const lev = Math.min(0.92, 0.12 + 0.5 * b.idr * (0.6 + 0.4 * fr(t / 12)));
    s += silindir(S, cx - cw / 2, cy0, cw, ch, lev, 'warn', 6);
    s += S.t(cx, y + h + 4, b.idY, { a: 'middle', c: 'k', renk: b.idr < 0.3 ? 'crit' : b.idr > 1 ? 'clin' : 'ink' });
    return s;
  }

  function dokuPanel(S, b, t, x, y, w, h, key) {
    let s = S.t(x, y + 10, key === 'akut' ? 'Hto (antes / justo después)' : 'Corte de piel y tejido', { c: 'k b' });
    if (key === 'akut') {
      [0, 1].forEach((k) => {
        const tx = x + w * 0.32 + k * w * 0.32, ty = y + 26, th = h - 46, hct = 0.4;
        s += P(S, `M${tx - 8} ${ty} H${tx + 8} V${ty + th} H${tx - 8} Z`, 'warn-soft', 'muted', 1.4);
        s += P(S, `M${tx - 7} ${ty + th * (1 - hct)} H${tx + 7} V${ty + th - 8} H${tx - 7} Z`, 'crit', 'none', 0, 0.85);
        s += P(S, `M${tx - 8} ${ty + th - 8} H${tx + 8} V${ty + th} H${tx - 8} Z`, 'muted', 'none', 0);
        s += S.t(tx, ty + th + 18, k ? 'después' : 'antes', { a: 'middle', c: 'k m' });
      });
      s += P(S, `M${x + w * 0.2} ${y + 26 + (h - 46) * 0.6} H${x + w * 0.8}`, 'none', 'crit', 1.4) ;
      s += S.t(x, y + h + 4, b.dkY, { c: 'k', renk: 'crit' });
      return s;
    }
    const kat = key === 'hiper' ? 1 : key === 'hafif' ? 0.7 : key === 'orta' ? 0.55 : 0.42;
    const yt = y + 34, ta = h - 54, kalin = ta * (0.55 + 0.45 * kat);
    const kir = key === 'hiper' ? 0 : (1 - kat) * 5;
    const xs = x + 4, xe = x + w - 4;
    let ust = `M${xs} ${yt}`;
    for (let xx = xs; xx <= xe; xx += 4) {
      let yy = yt + Math.sin(xx * 0.9) * kir * 0.6;
      if (key === 'hiper') { const dx = (xx - (xs + xe) / 2) / 14; yy = yt + 9 * Math.exp(-dx * dx); }
      ust += ` L${xx} ${yy}`;
    }
    s += P(S, `${ust} L${xe} ${yt + kalin} L${xs} ${yt + kalin} Z`, key === 'hiper' ? 'accent-soft' : 'warn-soft', 'none', 0, key === 'hiper' ? 0.8 : 0.55);
    s += P(S, ust, 'none', 'clin', 3);
    s += P(S, ust.replace(/L(\S+) (\S+)/g, (m0, a, c) => `L${a} ${(+c + 7).toFixed(1)}`).replace(/^M(\S+) (\S+)/, (m0, a, c) => `M${a} ${(+c + 7).toFixed(1)}`), 'none', 'clin-soft', 2);
    /* kılcal halka */
    const ky = yt + kalin * 0.55;
    s += P(S, `M${xs + 8} ${ky + 8} C${xs + 30} ${ky - 18} ${xe - 30} ${ky - 18} ${xe - 8} ${ky + 8}`, 'none', 'crit', 3, 0.7);
    /* interstisyel sıvı */
    const n = Math.round(4 + 14 * kat * kat);
    for (let k = 0; k < n; k++) {
      const px = xs + 6 + hs(k + 3) * (xe - xs - 12), py = yt + 12 + hs(k + 40) * (kalin - 18) + Math.sin(t * 1.5 + k) * 1.5;
      s += S.daire(px, py, 2.2, { dolgu: 'accent', renk: 'paper', w: 0.6 });
    }
    s += S.t(x, y + h + 4, b.dkY, { c: 'k', renk: key === 'hiper' ? 'clin' : key === 'agir' ? 'crit' : 'ink' });
    return s;
  }

  VIZ.kl25a_bulgular = (el) => SEKIL.sahne(el, {
    baslik: 'Presión arterial, VCI, diuresis y tejidos según el estado volémico',
    vb: [640, 360], vbDar: [360, 600], hareket: true,
    secenek: { id: 'd', ad: 'Estado volémico', liste: Object.keys(BULGU).map((d) => ({ d, ad: BULGU[d].ad })) },
    ciz: (S, t, p) => {
      const b = BULGU[p.d], dar = S.dar;
      let s = '';
      if (dar) {
        s += S.t(10, 16, 'Presión arterial (mmHg) · ventilación con presión positiva', { c: 'k b' });
        s += arterIzi(S, b, t, 10, 350, 26, 138);
        s += S.t(10, 160, b.ad + ' · ' + b.khY, { c: 'k b', renk: b.renk });
        s += S.t(10, 180, b.kbY.replace('|', ' '), { c: 'k' });
        if (b.bilinc) s += S.t(10, 200, b.bilinc, { c: 'k m' });
        s += vciPanel(S, b, t, 10, 216, 340, 150);
        s += idrarPanel(S, b, t, 10, 404, 150, 166);
        s += dokuPanel(S, b, t, 180, 404, 170, 166, p.d);
        return s;
      }
      s += S.t(16, 16, 'Presión arterial (mmHg) · ventilación con presión positiva', { c: 'k b' });
      s += arterIzi(S, b, t, 16, 470, 26, 140);
      s += S.t(484, 44, b.ad, { c: 'b', renk: b.renk });
      s += S.t(484, 70, b.khY, { c: 'k b', renk: b.renk });
      s += S.t(484, 92, b.kbY.split('|'), { c: 'k', lh: 16 });
      if (b.bilinc) s += S.t(484, 132, b.bilinc.split(' · '), { c: 'k m', lh: 16 });
      s += vciPanel(S, b, t, 16, 170, 300, 150);
      s += idrarPanel(S, b, t, 334, 170, 120, 160);
      s += dokuPanel(S, b, t, 470, 170, 156, 160, p.d);
      return s;
    },
    metin: (p) => BULGU[p.d].metin
  });

  /* ---------- 2) Frank–Starling ve SVV grafiği ---------- */
  function svFn(x, kom) {
    return kom === 'dusuk' ? 60 * (1 - Math.exp(-0.042 * x)) : 95 * (1 - Math.exp(-0.045 * x));
  }
  VIZ.kl25a_starling = (el) => SEKIL.grafik(el, {
    baslik: 'Curva de respuesta a la precarga de Frank–Starling y variabilidad del volumen sistólico',
    vb: [640, 340], vbDar: [370, 370],
    x: { min: 0, max: 100, ad: 'Precarga ventricular (% esquemático)', adimlar: [0, 25, 50, 75, 100] },
    y: { min: 0, max: 110, ad: 'Volumen sistólico (VS, esquemático)', adimlar: [0, 25, 50, 75, 100] },
    secenek: { id: 'k', ad: 'Distensibilidad ventricular', liste: [{ d: 'norm', ad: 'Distensibilidad normal' }, { d: 'dusuk', ad: 'Distensibilidad baja' }] },
    param: [{ id: 'on', ad: 'Nivel de precarga', min: 15, max: 90, adim: 5, deger: 30, birim: '%' }],
    bolgeler: () => [
      { x1: 0, x2: 48, renk: 'accent-soft', ad: 'Rama empinada (hay respuesta)' },
      { x1: 48, x2: 100, renk: 'clin-soft', ad: 'Meseta (sin respuesta)' }
    ],
    egriler: [
      { f: (x) => svFn(x, 'norm'), ad: 'Corazón normal', adYer: 0.84, renk: 'accent', w: 3 },
      { f: (x) => svFn(x, 'dusuk'), ad: 'Distensibilidad baja', adYer: 0.84, renk: 'warn', kesik: true, w: 2.5 }
    ],
    dikey: (p) => [{ x: p.on, ad: 'Precarga ' + p.on + '%', renk: 'muted' }],
    noktalar: (p) => [{ x: p.on, y: svFn(p.on, p.k), ad: '', renk: p.k === 'dusuk' ? 'warn' : 'accent' }],
    ek: (S, p, X, Y) => {
      const x1 = Math.max(5, p.on - 7), x2 = Math.min(98, p.on + 7);
      const y1 = svFn(x1, p.k), y2 = svFn(x2, p.k);
      const svv = ((y2 - y1) / ((y1 + y2) / 2)) * 100;
      const yanitli = svv >= 15;
      const renk = yanitli ? 'ok' : svv >= 10 ? 'warn' : 'crit';
      let s = S.cizgi([[X(x1), Y(y1)], [X(x2), Y(y1)], [X(x2), Y(y2)]], { renk, w: 2, kesik: true });
      s += S.daire(X(x1), Y(y1), 4.5, { dolgu: renk, renk: 'paper' });
      s += S.daire(X(x2), Y(y2), 4.5, { dolgu: renk, renk: 'paper' });
      const bx = S.dar ? 175 : 420, by = S.dar ? 232 : 210, bw = S.dar ? 176 : 196;
      s += S.kutu(bx, by, bw, 56, { dolgu: renk + '-soft', renk });
      s += S.t(bx + bw / 2, by + 22, 'VVS (%) ≈ ' + S.f(svv).replace('.', ','), { a: 'middle', c: 'b', renk });
      s += S.t(bx + bw / 2, by + 42, yanitli ? 'Respuesta a líquidos probable' : svv >= 10 ? 'Zona límite (10–15%)' : 'Meseta: VVS en el rango normal', { a: 'middle', c: 'k' });
      return s;
    },
    okuma: (p) => {
      const y1 = svFn(Math.max(5, p.on - 7), p.k), y2 = svFn(Math.min(98, p.on + 7), p.k);
      const svv = ((y2 - y1) / ((y1 + y2) / 2)) * 100;
      const paop = p.k === 'dusuk'
        ? 'Con distensibilidad baja, una PCP <15 mmHg puede asociarse a hipovolemia relativa; >18 mmHg sugiere sobrecarga.'
        : 'Con distensibilidad normal del VI, una PCP <8 mmHg indica hipovolemia y >18 mmHg, sobrecarga del ventrículo izquierdo.';
      return `<b>VVS esquemática ≈ ${(Math.round(svv * 10) / 10).toFixed(1).replace('.', ',')}%.</b> En la ventilación controlada, la VVS normal es <10–15%; con valores más altos es probable la respuesta a líquidos. ${paop} [[K7 s. 2250]]`;
    }
  });

  /* ---------- 3) Kristalloid / kolloid: kapiller → interstisyum → hücre ---------- */
  const KR_VERI = {
    dengeli: {
      ad: 'Cristaloide equilibrado', renk: 'accent', ivsOran: 0.25, issOran: 0.75, icsOran: 0, t12: 't½ 20–30 min', cl: [98, 112], clAd: 'PlasmaLyte 98 · lactato de Ringer 109 · Ringer acetato 112',
      metin: 'Las soluciones electrolíticas equilibradas se distribuyen por todo el espacio extracelular (semivida intravascular 20–30 min); como contienen lactato, acetato o gluconato en lugar de cloruro, reducen el riesgo de acidosis hiperclorémica con grandes volúmenes. [[K7 s. 2246]][[K7 s. 2251–2253]]'
    },
    salin: {
      ad: 'NaCl al 0,9%', renk: 'warn', ivsOran: 0.25, issOran: 0.75, icsOran: 0, t12: 't½ 20–30 min', cl: [154, 154], clAd: 'NaCl al 0,9% 154 · sin HCO₃⁻',
      metin: 'El suero fisiológico también se distribuye por el espacio extracelular; en grandes volúmenes, el alto contenido en cloruro y la ausencia de bicarbonato pueden contribuir a la acidosis metabólica hiperclorémica y a la LRA perioperatoria; se prefiere en la alcalosis hipoclorémica y para diluir el CH. [[K7 s. 2252]]'
    },
    d5w: {
      ad: 'G5%', renk: 'basic', ivsOran: 0.08, issOran: 0.25, icsOran: 0.67, t12: 'agua libre', cl: [0, 0], clAd: 'G5%: sin Cl⁻',
      metin: 'El G5% se usa para reponer déficits de agua libre y como líquido de mantenimiento en pacientes con restricción de sodio; las soluciones hipotónicas se administran despacio para evitar la hemólisis (las proporciones de distribución intracelular son esquemáticas y el libro no las indica). [[K7 s. 2252]]'
    },
    kolloid: {
      ad: 'Coloide', renk: 'clin', ivsOran: 0.85, issOran: 0.15, icsOran: 0, t12: 't½ 3–6 h', cl: [145, 154], clAd: 'Vehículo salino: Cl⁻ 145–154',
      metin: 'Los coloides permanecen en gran parte dentro del vaso al mantener la presión oncótica (semivida 3–6 h); cubren el déficit intravascular con 1/3–1/4 del volumen de cristaloide, pero como la mayoría se presenta en suero fisiológico también pueden causar acidosis hiperclorémica. [[K7 s. 2246]][[K7 s. 2251]][[K7 s. 2253–2254]]'
    }
  };

  function dagilimSahne(S, d, key, v, t, x0, x1, yc, r, isAlt, hucreY, hrx, hry) {
    const kap = kapiler(S, x0, x1, yc, r);
    const isUst = yc + r + 16;
    const ivs = v * d.ivsOran, iss = v * d.issOran, ics = v * d.icsOran;
    const odem = (key === 'dengeli' || key === 'salin') && v > 4;
    let s = P(S, `M${x0 - 6} ${isUst} H${x1 + 6} V${isAlt} H${x0 - 6} Z`, odem ? 'crit-soft' : 'basic-soft', 'none', 0, odem ? 0.55 : 0.22);
    for (let k = 0; k < 4; k++) {
      const yy = isUst + 14 + k * ((isAlt - isUst - 20) / 3);
      let dd = `M${x0} ${yy}`;
      for (let xx = x0; xx <= x1; xx += 18) dd += ` Q${xx + 9} ${yy + (k % 2 ? 5 : -5) * (odem ? 1.6 : 1)} ${xx + 18} ${yy}`;
      s += P(S, dd, 'none', 'muted', 1, 0.45);
    }
    const e = S.clamp(((t % 10) - 0.6) / 3.4, 0, 1);
    const hx = [x0 + (x1 - x0) * 0.17, x0 + (x1 - x0) * 0.5, x0 + (x1 - x0) * 0.83];
    const sis = 1 + 0.16 * (ics / 4) * e;
    hx.forEach((cx, k) => {
      s += P(S, hucre(cx, hucreY, hrx * sis, hry * sis, k + 1), 'clin-soft', 'clin', 1.6);
      s += EL(S, cx + 8, hucreY - 2, hrx * 0.24, hry * 0.32, 'clin', 'none', 0, 0.35);
    });
    s += kap.s;
    /* infüzyon kateteri */
    s += P(S, `M${x0 - 2} ${yc - r - 40} Q${x0 - 2} ${yc} ${x0 + 26} ${yc}`, 'none', 'muted', 8) + P(S, `M${x0 - 2} ${yc - r - 40} Q${x0 - 2} ${yc} ${x0 + 26} ${yc}`, 'none', 'paper', 4);
    s += S.akis([[x0 - 2, yc - r - 40], [x0, yc - 10], [x0 + 26, yc]], t, { renk: d.renk, n: 3, hiz: 0.35, r: 2.6 });
    const N = Math.max(3, Math.round(v * 6)), nI = Math.round(N * d.ivsOran), nS = Math.round(N * d.issOran);
    const rr = key === 'kolloid' ? 5.5 : 3.4;
    const L = (a, b, u) => [S.lerp(a[0], b[0], u), S.lerp(a[1], b[1], u)];
    for (let k = 0; k < N; k++) {
      const h1 = hs(k + 1), h2 = hs(k + 31);
      const lum = [x0 + 24 + fr(h1 + t * 0.05) * (x1 - x0 - 40), yc + (h2 - 0.5) * r * 1.3];
      let q = lum;
      if (k >= nI) {
        const tx = x0 + 18 + h1 * (x1 - x0 - 36);
        const yar = kap.yarik.reduce((a, b) => (Math.abs(b - tx) < Math.abs(a - tx) ? b : a), kap.yarik[0] || x0);
        const yk = [yar, yc + r + 8];
        if (k < nI + nS) {
          const hed = [tx + Math.sin(t * 1.3 + k) * 2, isUst + 8 + h2 * (isAlt - isUst - 16)];
          q = e < 0.5 ? L(lum, yk, e * 2) : L(yk, hed, (e - 0.5) * 2);
        } else {
          const hc = hx[k % 3], giris = [hc, hucreY - hry * sis + 4];
          const hed = [hc + (h1 - 0.5) * hrx * 1.1 * sis, hucreY + (h2 - 0.5) * hry * 1.1 * sis];
          q = e < 0.35 ? L(lum, yk, e / 0.35) : e < 0.65 ? L(yk, giris, (e - 0.35) / 0.3) : L(giris, hed, (e - 0.65) / 0.35);
        }
      }
      s += S.daire(q[0], q[1], rr, { dolgu: d.renk, renk: 'paper', w: 1 });
    }
    s += S.t(x0 + 34, yc - r - 22, 'Capilar (plasma) · ' + d.t12, { c: 'k b' });
    s += S.t(x0 + 2, isUst + 26, 'Intersticio (LIS)', { c: 'k m' });
    s += S.t(x0 + 2, hucreY + hry + 22, 'Intracelular (LIC)', { c: 'k m' });
    if (odem) s += S.t(x1, isAlt - 6, '>4–5 L rápido: edema tisular', { a: 'end', c: 'k b', renk: 'crit' });
    return { s, ivs, iss, ics };
  }

  function klOlcek(S, d, key, x0, x1, y) {
    const X = (c) => x0 + (c / 160) * (x1 - x0);
    let s = S.t(x0, y - 22, 'Cl⁻ (mmol/L)', { c: 'k b' });
    s += P(S, `M${X(94)} ${y - 8} H${X(111)} V${y + 8} H${X(94)} Z`, 'ok-soft', 'ok', 1);
    s += P(S, `M${x0} ${y} H${x1}`, 'none', 'muted', 2);
    [0, 50, 100, 150].forEach((c) => { s += P(S, `M${X(c)} ${y - 4} V${y + 4}`, 'none', 'muted', 1.4) + S.t(X(c), y + 20, String(c), { a: 'middle', c: 'k m' }); });
    s += S.t(X(102), y - 12, 'plasma', { a: 'middle', c: 'k m' });
    const r = key === 'salin' || key === 'kolloid' ? 'warn' : d.renk;
    const a = X(d.cl[0]), b = Math.max(X(d.cl[1]), a + 6);
    s += P(S, `M${a} ${y - 6} H${b} V${y + 6} H${a} Z`, r, r, 1.5, 0.85);
    s += P(S, `M${(a + b) / 2} ${y + 24} L${(a + b) / 2 - 6} ${y + 34} H${(a + b) / 2 + 6} Z`, r, 'none', 0);
    s += S.t(key === 'd5w' ? x0 : x1, y + 50, d.clAd, { a: key === 'd5w' ? 'start' : 'end', c: 'k', renk: r });
    return s;
  }

  VIZ.kl25a_kristalloid = (el) => SEKIL.sahne(el, {
    baslik: 'Distribución del líquido infundido entre los capilares, el intersticio y las células',
    vb: [640, 340], vbDar: [360, 600], hareket: true,
    secenek: { id: 's', ad: 'Tipo de líquido', liste: [['dengeli', 'Cristaloide equilibrado'], ['salin', 'NaCl al 0,9%'], ['d5w', 'G5%'], ['kolloid', 'Coloide']].map(([d, ad]) => ({ d, ad })) },
    param: [{ id: 'v', ad: 'Volumen infundido', min: 0.5, max: 6.0, adim: 0.5, deger: 2.0, birim: 'L' }],
    ciz: (S, t, p) => {
      const d = KR_VERI[p.s], dar = S.dar;
      let s = '';
      const sil = (bx, by, bh, sp, D) => {
        [['Plasma', D.ivs, 'accent'], ['LIS', D.iss, (p.s === 'dengeli' || p.s === 'salin') && p.v > 4 ? 'crit' : 'basic'], ['LIC', D.ics, 'clin']].forEach(([ad, val, r], k) => {
          const x = bx + k * sp;
          s += silindir(S, x, by, 34, bh, val / 5, r, 5);
          s += S.t(x + 17, by - 10, vg(val, 1) + ' L', { a: 'middle', c: 'k b' });
          s += S.t(x + 17, by + bh + 28, ad, { a: 'middle', c: 'k' });
        });
      };
      if (dar) {
        const D = dagilimSahne(S, d, p.s, p.v, t, 24, 344, 82, 20, 210, 252, 42, 26);
        s += D.s;
        s += S.t(10, 338, 'Distribución de ' + vg(p.v, 1) + ' L del líquido (esquemática)', { c: 'k b' });
        sil(40, 368, 96, 106, D);
        s += klOlcek(S, d, p.s, 20, 340, 540);
        return s;
      }
      const D = dagilimSahne(S, d, p.s, p.v, t, 34, 440, 78, 20, 220, 276, 54, 30);
      s += D.s;
      s += S.t(470, 20, vg(p.v, 1) + ' L: distribución', { c: 'k b' });
      sil(478, 52, 110, 52, D);
      s += klOlcek(S, d, p.s, 470, 628, 254);
      return s;
    },
    metin: (p) => {
      const d = KR_VERI[p.s];
      return `Distribución esquemática: de ${vg(p.v, 1)} L, ≈${vg(p.v * d.ivsOran, 1)} L permanecen en el espacio intravascular. ` + d.metin;
    }
  });

  /* ---------- 4) Kolloidler: molekül ve etki mekanizması ---------- */
  function molekul(S, i, x, y) {
    if (i === 0) return P(S, hucre(x, y, 8, 6, 7), 'clin-soft', 'clin', 1.4) + P(S, `M${x - 4} ${y} q2 -4 4 0 t4 0`, 'none', 'clin', 1.2);
    if (i === 1) {
      let s = '';
      const pts = [[-12, 2], [-6, -2], [0, 2], [6, -2], [12, 2], [3, 8]];
      s += P(S, `M${x - 12} ${y + 2} L${x - 6} ${y - 2} L${x} ${y + 2} L${x + 6} ${y - 2} L${x + 12} ${y + 2} M${x} ${y + 2} L${x + 3} ${y + 8}`, 'none', 'basic', 1.2);
      pts.forEach(([a, b]) => { s += S.daire(x + a, y + b, 2.6, { dolgu: 'basic-soft', renk: 'basic', w: 1 }); });
      return s;
    }
    if (i === 2) {
      let s = P(S, `M${x - 15} ${y} L${x - 9} ${y - 3} L${x - 3} ${y} L${x + 3} ${y - 3} L${x + 9} ${y} L${x + 15} ${y - 3}`, 'none', 'warn', 1.2);
      [-15, -9, -3, 3, 9, 15].forEach((a, k) => {
        const b = k % 2 ? -3 : 0;
        if (k % 2 === 0) s += P(S, `M${x + a} ${y + b} l0 6`, 'none', 'warn', 1.4);
        s += S.daire(x + a, y + b, 2.7, { dolgu: 'warn-soft', renk: 'warn', w: 1 });
      });
      return s;
    }
    return P(S, `M${x - 13} ${y} q3 -6 6 0 t6 0 t6 0 t6 0`, 'none', 'accent', 2.6);
  }

  function kolOrtak(S, i, t) {
    const x0 = 14, x1 = S.w - 14, yc = 56, r = 22;
    let s = kapiler(S, x0, x1, yc, r, 64).s;
    for (let k = 0; k < (S.dar ? 6 : 9); k++) {
      const x = x0 + 22 + fr(hs(k + 4) + t * 0.04) * (x1 - x0 - 44);
      const y = yc + (hs(k + 17) - 0.5) * r * 1.1;
      s += molekul(S, i, x, y);
    }
    s += S.t(x0, 110, S.dar ? 'La molécula permanece en el vaso · semivida 3–6 h' : 'La molécula grande no atraviesa la hendidura endotelial → presión oncótica, semivida intravascular 3–6 h', { c: 'k m' });
    return s;
  }

  /* her adımda iki blok (yerel 290 × 190) */
  const KOL_BLOK = [
    [
      (S, t) => {
        let s = S.t(0, 12, 'Albúmina 5% · 25% · FPP 5%', { c: 'k b' });
        s += P(S, `M14 58 V160 Q14 172 26 172 H158 Q170 172 170 160 V58`, 'accent-soft', 'none', 0, 0.55);
        for (let k = 0; k < 3; k++) s += P(S, `M${40 + k * 45} 186 q-5 -5 0 -10 t0 -10`, 'none', 'crit', 1.6, 0.4 + 0.6 * fr(t * 0.8 + k * 0.33));
        s += P(S, `M14 40 V160 Q14 172 26 172 H158 Q170 172 170 160 V40`, 'none', 'muted', 2);
        s += P(S, `M14 ${58 + Math.sin(t * 2) * 1.5} q20 -4 39 0 t39 0 t39 0 t39 0`, 'none', 'accent', 1.4);
        s += P(S, `M72 84 V146 Q72 156 82 156 H102 Q112 156 112 146 V84 Q112 76 100 72 V62 H84 V72 Q72 76 72 84 Z`, 'paper', 'muted', 1.6);
        s += P(S, `M74 104 H110 V146 Q110 154 102 154 H82 Q74 154 74 146 Z`, 'warn-soft', 'none', 0);
        s += P(S, `M81 52 H103 V62 H81 Z`, 'clin', 'none', 0);
        s += P(S, `M214 36 V150`, 'none', 'muted', 10) + P(S, `M214 36 V150`, 'none', 'paper', 6) + P(S, `M214 ${150 - 92} V150`, 'none', 'crit', 4);
        s += S.daire(214, 160, 9, { dolgu: 'crit', renk: 'muted' });
        s += S.t(230, 64, '60°C', { c: 'b', renk: 'crit' }) + S.t(230, 86, '≥10 h', { c: 'k b' });
        s += S.t(92, 196, 'Riesgo de transmisión de hepatitis/virus ↓', { a: 'middle', c: 'k' });
        return s;
      },
      (S, t) => {
        let s = S.t(0, 12, 'FPP: + α- y β-globulinas', { c: 'k b' });
        s += torba(S, 6, 30, 40, 56, 0.7, 'warn');
        s += P(S, `M20 92 H32 V120 Q26 126 20 120 Z`, 'paper', 'muted', 1.4);
        const u = fr(t * 2.2);
        s += S.daire(26, 96 + u * 18, 2.2, { dolgu: 'warn', renk: 'warn', w: 0.5 });
        s += P(S, `M26 124 V176 H64`, 'none', 'muted', 3);
        const x0 = 64, x1 = 286, y0 = 34, y1 = 150, pts = [];
        for (let x = x0; x <= x1; x += 2) {
          const k = (x - x0) / (x1 - x0), env = 1 - 0.45 / (1 + Math.exp(-(k - 0.5) * 10));
          pts.push([x, y1 - 10 - (y1 - y0 - 20) * env * (0.35 + 0.65 * ab(fr(k * 9)))]);
        }
        s += P(S, `M${x0} ${y0} H${x1} V${y1} H${x0} Z`, 'chip', 'line', 1, 0.6) + S.cizgi(pts, { renk: 'crit', w: 2 });
        const kx = x0 + fr(t / 6) * (x1 - x0);
        s += P(S, `M${kx} ${y0} V${y1}`, 'none', 'muted', 1, 0.6);
        s += S.t(x0, y0 - 5, 'Presión arterial', { c: 'k m' });
        s += S.t(x1, 170, '>10 mL/min: infusión rápida', { a: 'end', c: 'k b', renk: 'warn' });
        s += S.t(x1, 192, 'Reacción alérgica hipotensiva', { a: 'end', c: 'k', renk: 'crit' });
        return s;
      }
    ],
    [
      (S, t) => {
        let s = S.t(0, 12, 'Dextrano 40 · 70: microcirculación', { c: 'k b' });
        s += P(S, `M0 32 H290 M0 132 H290`, 'none', 'crit', 3, 0.7) + P(S, `M0 34 H290 V130 H0 Z`, 'crit-soft', 'none', 0, 0.35);
        for (let k = 0; k < 7; k++) s += EL(S, 30 + k * 8, 82, 5, 15, 'crit-soft', 'crit', 1.3);
        for (let k = 0; k < 6; k++) {
          const x = 160 + fr(hs(k + 2) + t * 0.06) * 120, y = 50 + hs(k + 9) * 64;
          s += EL(S, x, y, 13, 9, 'crit-soft', 'crit', 1.3) + EL(S, x, y, 5, 3.5, 'crit', 'none', 0, 0.25);
        }
        s += P(S, `M100 82 H140`, 'none', 'muted', 2) + P(S, `M140 82 l-8 -5 v10 Z`, 'muted', 'none', 0);
        for (let k = 0; k < 3; k++) s += EL(S, 20 + k * 30, 128, 6, 3, 'warn', 'warn', 1) + P(S, `M${20 + k * 30} 125 V${118}`, 'none', 'warn', 1.2);
        for (let k = 0; k < 3; k++) s += EL(S, 180 + k * 34, 112 - fr(t * 0.3 + k / 3) * 30, 6, 3, 'warn', 'warn', 1);
        s += S.t(0, 154, 'Agregación eritrocitaria ↓ · viscosidad ↓', { c: 'k' });
        s += S.t(0, 174, 'FvW ↓ · adhesión plaquetaria ↓', { c: 'k' });
        s += S.t(0, 194, 'Flujo microvascular ↑, trombosis ↓', { c: 'k b', renk: 'ok' });
        return s;
      },
      (S, t) => {
        let s = S.t(0, 12, 'Dextrano 1 (Promit) hapteno', { c: 'k b' });
        const ak = (x, y, renk) => P(S, `M${x} ${y + 44} V${y + 14} L${x - 20} ${y - 8} M${x} ${y + 14} L${x + 20} ${y - 8}`, 'none', renk, 6) + P(S, `M${x} ${y + 44} V${y + 14} L${x - 20} ${y - 8} M${x} ${y + 14} L${x + 20} ${y - 8}`, 'none', renk + '-soft', 2.5);
        s += ak(60, 50, 'clin') + molekul(S, 1, 40, 34) + molekul(S, 1, 80, 34);
        s += P(S, `M60 22 l3 -8 l3 8 l8 -3 l-5 7 l7 5 l-9 0 l-2 8 l-3 -8 l-8 1 l6 -6 l-6 -6 Z`, 'crit', 'none', 0, 0.5 + 0.5 * Math.abs(Math.sin(t * 3)));
        s += ak(210, 50, 'clin') + S.daire(190, 42, 4, { dolgu: 'ok', renk: 'ok' }) + S.daire(230, 42, 4, { dolgu: 'ok', renk: 'ok' });
        s += molekul(S, 1, 210, 14 - Math.abs(Math.sin(t)) * 6);
        s += S.t(60, 118, 'Anafilaxia', { a: 'middle', c: 'k b', renk: 'crit' }) + S.t(210, 118, 'El hapteno se une primero', { a: 'middle', c: 'k b', renk: 'ok' });
        s += S.t(0, 154, '>20 mL/kg/día: dificulta el tipaje sanguíneo', { c: 'k', renk: 'crit' });
        s += S.t(0, 172, 'Tiempo de hemorragia prolongado, sangrado', { c: 'k', renk: 'crit' });
        s += S.t(0, 194, 'Riesgo de LRA: no administrar en ancianos, críticos o con enfermedad renal', { c: 'k b', renk: 'crit' });
        return s;
      }
    ],
    [
      (S, t) => {
        let s = S.t(0, 12, 'Hidroxietilalmidón: vía de eliminación', { c: 'k b' });
        s += molekul(S, 2, 30, 50) + molekul(S, 2, 40, 112);
        const ag = 0.35 + 0.3 * Math.abs(Math.sin(t * 3));
        s += P(S, `M96 82 L${96 + 18 * Math.cos(ag)} ${82 - 18 * Math.sin(ag)} A18 18 0 1 0 ${96 + 18 * Math.cos(ag)} ${82 + 18 * Math.sin(ag)} Z`, 'ok-soft', 'ok', 1.6);
        s += molekul(S, 2, 132, 82);
        s += S.t(96, 118, 'amilasa', { a: 'middle', c: 'k m' });
        s += S.akis([[150, 82], [196, 82]], t, { renk: 'warn', n: 4, hiz: 0.4, r: 2.6 });
        s += P(S, `M232 34 C268 30 284 64 276 96 C268 132 236 140 222 120 C214 108 226 96 214 84 C204 74 210 38 232 34 Z`, 'crit-soft', 'crit', 2);
        s += P(S, `M214 88 Q204 104 206 150`, 'none', 'warn', 3);
        s += S.t(0, 154, 'Molécula grande: la amilasa la degrada primero', { c: 'k' });
        s += S.t(0, 174, 'Molécula pequeña: eliminación renal', { c: 'k' });
        s += S.t(0, 194, '6–10% · PM 200–670 · SM 0,4–0,7', { c: 'k b' });
        return s;
      },
      (S, t) => {
        let s = S.t(0, 12, 'Riesgos del HES', { c: 'k b' });
        s += P(S, `M40 30 C70 26 84 56 78 84 C72 114 46 120 34 104 C28 94 38 84 28 74 C20 66 24 34 40 30 Z`, 'crit-soft', 'crit', 2);
        s += P(S, `M42 58 l10 10 M52 58 l-10 10`, 'none', 'crit', 2.6);
        s += S.t(52, 140, 'Nefrotóxico', { a: 'middle', c: 'k b', renk: 'crit' });
        const n = 7 - Math.round(3 * fr(t / 5));
        for (let k = 0; k < n; k++) s += S.daire(120 + k * 11, 52, 4.5, { dolgu: 'basic-soft', renk: 'basic', w: 1.2 });
        s += S.t(120, 34, 'Antígeno del FvW ↓', { c: 'k' });
        s += S.daire(240, 74, 26, { dolgu: 'paper', renk: 'muted', w: 2 }) + P(S, `M234 44 h12 M240 44 v4`, 'none', 'muted', 2.4);
        const a = (t * 1.4) % (Math.PI * 2);
        s += P(S, `M240 74 L${240 + 20 * Math.sin(a)} ${74 - 20 * Math.cos(a)}`, 'none', 'crit', 2.4);
        s += S.t(196, 120, 'TP prolongado', { c: 'k' });
        s += S.t(120, 92, 'Sangrado', { c: 'k b', renk: 'crit' });
        s += S.t(0, 166, 'No administrar en ancianos, críticos o con riesgo de LRA', { c: 'k b', renk: 'crit' });
        s += S.t(0, 188, 'Alergia rara; más barato que la albúmina', { c: 'k m' });
        return s;
      }
    ],
    [
      (S, t) => {
        let s = S.t(0, 12, 'Gelatina (p. ej., Gelofusine)', { c: 'k b' });
        s += P(S, hucre(110, 92, 68, 52, 5), 'warn-soft', 'warn', 2);
        s += EL(S, 96, 96, 20, 15, 'warn', 'none', 0, 0.35);
        for (let k = 0; k < 16; k++) {
          const a = hs(k + 50) * Math.PI * 2, rr = 22 + hs(k + 70) * 32;
          s += S.daire(110 + Math.cos(a) * rr, 92 + Math.sin(a) * rr * 0.7, 3.2, { dolgu: 'crit', renk: 'crit', w: 0.5 });
        }
        for (let k = 0; k < 5; k++) {
          const u = fr(t * 0.35 + k / 5);
          s += S.daire(176 + u * 100, 70 + k * 10 + Math.sin(u * 6 + k) * 6, 3, { dolgu: 'crit', renk: 'paper', w: 0.8 });
        }
        s += molekul(S, 3, 30, 36) + molekul(S, 3, 210, 150);
        s += S.t(222, 60, 'histamina', { c: 'k', renk: 'crit' });
        s += S.t(110, 162, 'Mastocito', { a: 'middle', c: 'k m' });
        s += S.t(0, 186, 'Alergia mediada por histamina · no disponible en EE. UU.', { c: 'k b', renk: 'crit' });
        return s;
      },
      (S, t) => {
        let s = S.t(0, 12, 'Vehículo: NaCl al 0,9%', { c: 'k b' });
        s += torba(S, 6, 32, 44, 62, 0.8, 'warn');
        s += P(S, `M28 98 V118 H80`, 'none', 'muted', 3);
        s += P(S, `M80 100 H220 M80 136 H220`, 'none', 'crit', 3, 0.7) + P(S, `M80 102 H220 V134 H80 Z`, 'crit-soft', 'none', 0, 0.35);
        const n = 4 + Math.round(5 * fr(t / 6));
        for (let k = 0; k < n; k++) s += S.daire(90 + fr(hs(k) + t * 0.08) * 124, 110 + hs(k + 5) * 18, 3.4, { dolgu: 'warn', renk: 'paper', w: 0.8 });
        for (let k = 0; k < 9 - n; k++) s += S.daire(90 + fr(hs(k + 20) + t * 0.08) * 124, 110 + hs(k + 25) * 18, 3.4, { dolgu: 'accent', renk: 'paper', w: 0.8 });
        s += S.t(80, 92, 'Cl⁻ ↑ (amarillo) · HCO₃⁻ ↓ (azul)', { c: 'k' });
        s += S.t(66, 40, 'Cl⁻ 145–154', { c: 'k b', renk: 'warn' }) + S.t(66, 60, 'mEq/L', { c: 'k m' });
        const cx = 256, cy = 140;
        s += P(S, `M${cx - 26} ${cy} A26 26 0 0 1 ${cx + 26} ${cy}`, 'none', 'line', 6);
        s += P(S, `M${cx - 26} ${cy} A26 26 0 0 1 ${cx - 18.4} ${cy - 18.4}`, 'none', 'crit', 6);
        const aci = Math.PI * (0.85 - 0.25 * fr(t / 6));
        s += P(S, `M${cx} ${cy} L${cx + 22 * Math.cos(aci)} ${cy - 22 * Math.sin(aci)}`, 'none', 'ink', 2.4);
        s += S.t(cx, cy + 18, 'pH', { a: 'middle', c: 'k m' });
        s += S.t(0, 190, 'Acidosis metabólica hiperclorémica', { c: 'k b', renk: 'warn' });
        return s;
      }
    ]
  ];
  const KOL_AD = ['Albúmina y FPP', 'Dextrano', 'Hidroxietilalmidón (HES)', 'Gelatina y vehículo'];
  const KOL_METIN = [
    'La albúmina (5% y 25%) y la fracción proteica plasmática (5%, p. ej., Plasmanate) se calientan al menos 10 h a 60°C para reducir el riesgo de transmisión viral; como la FPP contiene además α- y β-globulinas, puede provocar una reacción alérgica hipotensiva, sobre todo con la infusión rápida (>10 mL/min). [[K7 s. 2254]]',
    'El dextrano 40 (PM 40.000) y el 70 (PM 70.000) reducen la viscosidad, el antígeno del FvW, la adhesión plaquetaria y la agregación eritrocitaria, y mejoran el flujo tras la cirugía microvascular; >20 mL/kg/día alteran la determinación del grupo sanguíneo y pueden causar sangrado, y conllevan riesgo de LRA; el dextrano 1 (Promit), un hapteno que se une a los anticuerpos antidextrano, puede prevenir la anafilaxia grave. [[K7 s. 2254]]',
    'El hidroxietilalmidón (6–10%, PM 200–670, sustitución molar 0,4–0,7) es un expansor plasmático potente y más barato que la albúmina; las moléculas pequeñas se eliminan por el riñón y las grandes se degradan antes con amilasa; reduce el FvW, prolonga el TP, puede causar sangrado y, por ser nefrotóxico, no debe administrarse a pacientes con riesgo de LRA. [[K7 s. 2254–2255]]',
    'Las gelatinas (p. ej., Gelofusine) se asocian a reacciones alérgicas mediadas por histamina y no están disponibles en EE. UU.; como la mayoría de los coloides se presenta en suero fisiológico (Cl⁻ 145–154 mEq/L), pueden causar acidosis metabólica hiperclorémica. [[K7 s. 2254]]'
  ];

  VIZ.kl25a_kolloid = (el) => SEKIL.adim(el, {
    baslik: 'Moléculas de coloide dentro del vaso: mecanismos de acción y efectos adversos',
    vb: [640, 340], vbDar: [360, 560], hareket: true, oto: false,
    ortak: (S, i, t) => kolOrtak(S, i, t || 0),
    adimlar: KOL_AD.map((ad, i) => ({
      ad, metin: KOL_METIN[i],
      ciz: (S, t) => S.dar
        ? G(30, 132, KOL_BLOK[i][0](S, t || 0)) + G(30, 350, KOL_BLOK[i][1](S, t || 0))
        : G(14, 128, KOL_BLOK[i][0](S, t || 0)) + G(336, 128, KOL_BLOK[i][1](S, t || 0))
    }))
  });

  /* ---------- 5) 4-2-1 idame eğrisi ve açlık açığı ---------- */
  const idameF = (x) => 4 * Math.min(x, 10) + 2 * Math.max(0, Math.min(x - 10, 10)) + Math.max(0, x - 20);
  VIZ.kl25a_idame = (el) => SEKIL.grafik(el, {
    baslik: 'Regla 4-2-1: mantenimiento horario según el peso y déficit por ayuno',
    vb: [640, 340], vbDar: [370, 400],
    x: { min: 0, max: 100, ad: 'Peso corporal (kg)', adimlar: [0, 10, 20, 40, 60, 80, 100] },
    y: { min: 0, max: 150, ad: 'Mantenimiento (mL/h)', adimlar: [0, 40, 60, 100, 140] },
    secenek: { id: 'r', ad: 'Régimen de ayuno', liste: [{ d: 'klasik', ad: 'Ayuno nocturno tradicional' }, { d: 'guncel', ad: 'Actual: líquidos claros hasta 2 h antes' }] },
    param: [
      { id: 'kg', ad: 'Peso corporal', min: 5, max: 100, adim: 5, deger: 70, birim: 'kg' },
      { id: 'saat', ad: 'Duración del ayuno', min: 0, max: 12, adim: 1, deger: 8, birim: 'h' }
    ],
    bolgeler: () => [
      { x1: 0, x2: 10, renk: 'accent-soft', ad: '×4' },
      { x1: 10, x2: 20, renk: 'basic-soft', ad: '×2' },
      { x1: 20, x2: 100, renk: 'clin-soft', ad: '×1' }
    ],
    egriler: [
      { f: (x) => (x <= 10 ? 4 * x : NaN), renk: 'accent', w: 4 },
      { f: (x) => (x >= 10 && x <= 20 ? idameF(x) : NaN), renk: 'basic', w: 4 },
      { f: (x) => (x >= 20 ? idameF(x) : NaN), ad: '+1 mL/kg/h (>20 kg)', adYer: 0.22, renk: 'clin', w: 4 }
    ],
    dikey: (p) => [{ x: p.kg, ad: p.kg + ' kg', renk: 'muted' }],
    yatay: (p) => [{ y: idameF(p.kg), ad: idameF(p.kg) + ' mL/h', renk: 'accent' }],
    noktalar: (p) => [
      { x: 25, y: 65, renk: 'basic' },
      { x: 70, y: 110, renk: 'basic' },
      { x: p.kg, y: idameF(p.kg), renk: 'accent' }
    ],
    ek: (S, p, X, Y) => {
      const id = idameF(p.kg), acik = p.r === 'guncel' ? 0 : id * p.saat;
      const bw = S.dar ? 40 : 46, bh = S.dar ? 64 : 76;
      const bx = S.dar ? X(44) : X(58), by = Y(52) - 8;
      let s = torba(S, bx, by, bw, bh, acik / 1400, p.r === 'guncel' ? 'ok' : 'warn');
      const tx = bx + bw + 10;
      s += S.t(tx, by + 14, 'Déficit por ayuno', { c: 'k b' });
      s += S.t(tx, by + 36, p.r === 'guncel' ? '≈0 mL' : S.dar ? `${acik} mL` : `${id} × ${p.saat} = ${acik} mL`, { c: 'b', renk: p.r === 'guncel' ? 'ok' : 'warn' });
      if (!S.dar) s += S.t(tx, by + 58, p.r === 'guncel' ? 'Déficit casi nulo' : 'el déficit real es menor', { c: 'k m' });
      s += S.t(X(25) + 8, Y(65) + 18, '25 kg → 65', { c: 'k m' });
      s += S.t(X(70) - 4, Y(110) - 12, '70 kg → 110', { a: 'end', c: 'k m' });
      return s;
    },
    okuma: (p) => {
      const idame = idameF(p.kg);
      return p.r === 'guncel'
        ? `En un paciente de ${p.kg} kg, el mantenimiento con la regla 4-2-1 es de ${idame} mL/h; con el régimen actual, que permite líquidos claros/carga de hidratos de carbono hasta 2 h antes, esencialmente no se produce déficit por ayuno. [[K7 s. 2255–2256]]`
        : `En un paciente de ${p.kg} kg, un ayuno clásico de ${p.saat} h da teóricamente un déficit de ${idame * p.saat} mL; sin embargo, como los riñones conservan líquido, el déficit real es menor. [[K7 s. 2255–2256]]`;
    }
  });

  /* ---------- 6) İzin verilebilir kan kaybı: Hct tüpleri, eritrosit hacmi, aspiratör, kompres ---------- */
  const EBV_GRUP = {
    kadin: ['Mujer adulta · 65', 65],
    erkek: ['Hombre adulto · 75', 75],
    bebek: ['Lactante · 80', 80],
    yenidogan: ['Recién nacido a término · 85', 85],
    premature: ['Prematuro · 95', 95]
  };

  function hctTup(S, x, y, h, hct, ad) {
    let s = P(S, `M${x - 9} ${y} H${x + 9} V${y + h} H${x - 9} Z`, 'warn-soft', 'muted', 1.4);
    const hy = y + h - 10 - (h - 10) * hct / 60;
    s += P(S, `M${x - 8} ${hy} H${x + 8} V${y + h - 10} H${x - 8} Z`, 'crit', 'none', 0, 0.85);
    s += P(S, `M${x - 8} ${hy - 1.5} H${x + 8}`, 'none', 'paper', 1.6);
    s += P(S, `M${x - 9} ${y + h - 10} H${x + 9} V${y + h} H${x - 9} Z`, 'muted', 'none', 0);
    const y24 = y + h - 10 - (h - 10) * 24 / 60;
    s += P(S, `M${x - 14} ${y24} H${x + 14}`, 'none', 'warn', 1.4);
    s += S.t(x, y + h + 18, ad[0], { a: 'middle', c: 'k m' }) + S.t(x, y + h + 36, ad[1], { a: 'middle', c: 'k b' });
    return s;
  }

  function aspirator(S, x, y, w, h, ml) {
    const cap = 3000, fr0 = Math.min(ml / cap, 1);
    let s = P(S, `M${x + w / 2} ${y - 6} V${y - 22} Q${x + w / 2} ${y - 30} ${x + w / 2 + 12} ${y - 30} H${x + w + 14}`, 'none', 'muted', 3);
    s += P(S, `M${x - 3} ${y - 8} H${x + w + 3} V${y} H${x - 3} Z`, 'muted', 'none', 0);
    s += silindir(S, x, y, w, h, fr0, 'crit', 6);
    [1000, 2000, 3000].forEach((v) => { s += S.t(x - 6, y + h - (v / cap) * h + 5, String(v / 1000) + ' L', { a: 'end', c: 'k m' }); });
    return s;
  }

  function kompresler(S, x, y, n, sut, sp, pw, ph) {
    let s = '';
    const gos = Math.min(n, sut * 4);
    for (let k = 0; k < gos; k++) {
      const px = x + (k % sut) * sp, py = y + Math.floor(k / sut) * (ph + 8);
      s += P(S, `M${px} ${py + 2} Q${px + pw / 2} ${py - 2} ${px + pw} ${py + 2} V${py + ph - 2} Q${px + pw / 2} ${py + ph + 2} ${px} ${py + ph - 2} Z`, 'crit-soft', 'crit', 1.1);
      s += P(S, `M${px + pw / 3} ${py + 1} V${py + ph - 1} M${px + 2 * pw / 3} ${py + 1} V${py + ph - 1} M${px} ${py + ph / 2} H${px + pw}`, 'none', 'crit', 0.7, 0.5);
    }
    if (n > gos) s += S.t(x + sut * sp, y + 3 * (ph + 8) + ph - 2, '+' + (n - gos), { c: 'k b', renk: 'crit' });
    return s;
  }

  function torbaSira(S, x, y, n, sp, w, h, renk, enCok) {
    let s = '';
    for (let k = 0; k < Math.min(n, enCok); k++) s += torba(S, x + k * sp, y, w, h, 0.85, renk);
    if (n > enCok) s += S.t(x + enCok * sp + 2, y + h * 0.6, '+' + (n - enCok), { c: 'k b' });
    return s;
  }

  VIZ.kl25a_abl = (el) => SEKIL.sahne(el, {
    baslik: 'Pérdida de sangre permitida: del volumen eritrocitario al número de compresas y bolsas',
    vb: [640, 350], vbDar: [360, 640],
    secenek: { id: 'g', ad: 'Volemia (mL/kg)', liste: Object.keys(EBV_GRUP).map((d) => ({ d, ad: EBV_GRUP[d][0] })) },
    param: [
      { id: 'kg', ad: 'Peso corporal', min: 3, max: 120, adim: 1, deger: 85, birim: 'kg' },
      { id: 'h0', ad: 'Hto preop', min: 28, max: 55, adim: 1, deger: 35, birim: '%' },
      { id: 'ht', ad: 'Hto objetivo', min: 20, max: 35, adim: 1, deger: 30, birim: '%' }
    ],
    ciz: (S, t, p) => {
      const mlKg = EBV_GRUP[p.g][1];
      const ht = Math.min(p.ht, p.h0);
      const ebv = Math.round(p.kg * mlKg);
      const rbc0 = Math.round(ebv * p.h0 / 100), rbct = Math.round(ebv * ht / 100);
      const kayip = Math.max(0, rbc0 - rbct), abl = kayip * 3, kr3 = abl * 3;
      const nKom = Math.round(abl / 125);
      const dar = S.dar;
      /* eritrosit hacmi sütunu */
      const sutun = (x, y, w, h) => {
        const ol = h / Math.max(ebv, 1);
        let s = P(S, `M${x} ${y} H${x + w} V${y + h} H${x} Z`, 'warn-soft', 'muted', 1.4);
        const r0 = rbc0 * ol, rk = kayip * ol;
        s += P(S, `M${x} ${y + h - r0} H${x + w} V${y + h} H${x} Z`, 'crit', 'none', 0, 0.8);
        if (rk > 0.5) s += P(S, `M${x} ${y + h - r0} H${x + w} V${y + h - r0 + rk} H${x} Z`, 'paper', 'crit', 1.6) +
          P(S, `M${x} ${y + h - r0} L${x + w} ${y + h - r0 + rk}`, 'none', 'crit', 1);
        const lx = x + w + 8;
        s += S.t(lx, y + 10, `Volemia est. ${ebv} mL`, { c: 'k b' });
        s += S.t(lx, y + 32, `${p.kg} kg × ${mlKg}`, { c: 'k m' });
        s += S.t(lx, y + h - r0 + 14, `VE perdido ${kayip}`, { c: 'k b', renk: 'crit' });
        s += S.t(lx, y + h - r0 + 34, `${rbc0} − ${rbct}`, { c: 'k m' });
        s += S.t(lx, y + h - 6, `VE objetivo ${rbct}`, { c: 'k' });
        return s;
      };
      let s = '';
      if (dar) {
        s += S.t(10, 16, 'Hct', { c: 'k b' });
        s += hctTup(S, 26, 28, 180, p.h0, ['Preop', p.h0 + '\x25']) + hctTup(S, 66, 28, 180, ht, ['Objetivo', ht + '\x25']);
        s += S.t(96, 16, 'Volemia', { c: 'k b' });
        s += sutun(102, 28, 40, 180);
        s += S.t(10, 288, `× 3 → ABL ${abl} mL`, { c: 'b', renk: 'crit' });
        s += aspirator(S, 52, 322, 50, 130, abl);
        s += S.t(130, 310, `≈ ${nKom} compresas de lap. empapadas`, { c: 'k b' });
        s += kompresler(S, 130, 324, nKom, 6, 34, 28, 22);
        s += S.t(130, 456, '100–150 mL cada una', { c: 'k m' });
        s += S.t(10, 496, `Cristaloide 3× hasta la ABL: ${kr3} mL`, { c: 'k b', renk: 'accent' });
        s += torbaSira(S, 14, 508, Math.ceil(kr3 / 1000), 26, 20, 32, 'accent', 11);
        s += S.t(10, 576, `o coloide 1:1: ${abl} mL`, { c: 'k b', renk: 'clin' });
        s += torbaSira(S, 14, 588, Math.ceil(abl / 1000), 26, 20, 32, 'clin', 11);
        return s;
      }
      s += S.t(14, 18, 'Hct', { c: 'k b' });
      s += hctTup(S, 30, 32, 210, p.h0, ['Preop', p.h0 + '\x25']) + hctTup(S, 74, 32, 210, ht, ['Objetivo', ht + '\x25']);
      s += S.t(104, 270, '— 24%', { c: 'k', renk: 'warn' });
      s += S.t(112, 18, 'Volemia', { c: 'k b' });
      s += sutun(118, 32, 40, 210);
      s += S.ok([[268, 178], [306, 178]], { renk: 'crit', w: 2.4 });
      s += S.t(286, 168, '×3', { a: 'middle', c: 'b', renk: 'crit' });
      s += aspirator(S, 336, 92, 56, 150, abl);
      s += S.t(364, 274, `ABL ${abl} mL`, { a: 'middle', c: 'b', renk: 'crit' });
      s += S.t(364, 294, `${ebv ? Math.round(abl * 100 / ebv) : 0}% de la volemia estimada`, { a: 'middle', c: 'k m' });
      s += S.t(426, 18, `≈ ${nKom} compresas de laparotomía empapadas`, { c: 'k b' });
      s += kompresler(S, 426, 32, nKom, 6, 30, 26, 20);
      s += S.t(426, 156, '100–150 mL cada una', { c: 'k m' });
      s += S.t(426, 190, `Cristaloide 3×: ${kr3} mL`, { c: 'k b', renk: 'accent' });
      s += torbaSira(S, 430, 202, Math.ceil(kr3 / 1000), 22, 17, 28, 'accent', 8);
      s += S.t(426, 266, `o coloide 1:1: ${abl} mL`, { c: 'k b', renk: 'clin' });
      s += torbaSira(S, 430, 278, Math.ceil(abl / 1000), 22, 17, 28, 'clin', 8);
      s += S.t(426, 338, 'Superado el umbral, 1:1 con CH', { c: 'k m' });
      return s;
    },
    metin: (p) => {
      const [, mlKg] = EBV_GRUP[p.g];
      const ht = Math.min(p.ht, p.h0);
      const ebv = Math.round(p.kg * mlKg);
      const rbc0 = Math.round(ebv * p.h0 / 100), rbct = Math.round(ebv * ht / 100);
      const abl = Math.max(0, rbc0 - rbct) * 3;
      return `En un paciente de ${p.kg} kg, la volemia estimada es de ${ebv} mL; con un descenso del Hto del ${p.h0}% al ${ht}%, la pérdida de sangre permitida es de ${abl} mL (ejemplo del libro: mujer de 85 kg, 35%→30%: 828 mL; se considera transfundir con >800 mL). Una compresa de laparotomía empapada contiene 100–150 mL de sangre; la línea naranja es el umbral cada vez más adoptado de Hto ≤24%. [[K7 s. 2257]][[K7 s. 2259–2261]]`;
    }
  });

  /* ---------- 7–8) Klinik hacim değerlendirmesi resimleri ---------- */
  VIZ.kl25a_vciresim = (el) => SEKIL.cizim(el, {
    baslik: 'Valoración de la vena cava inferior mediante ecografía subcostal',
    giris: 'En la ecografía pueden verse en la hipovolemia una vena cava casi colapsada o cavidades cardiacas no completamente llenas; la imagen sirve de orientación anatómica y el diámetro del vaso es esquemático. [[K7 s. 2249]]',
    gorunumler: [{ ad: 'Corte sagital subcostal', resim: '../img/klinik/25a-vci-usg.webp', en: 1024, boy: 765, kirp: [61, 0, 902, 765], noktalar: [
      { x: 502, y: 275, ad: '1. Sonda convexa (subcostal)', metin: 'La ecografía se utiliza en la valoración del volumen; la posición de la sonda es esquemática y el libro no la describe por separado. [[K7 s. 2249]]' },
      { x: 410, y: 470, ad: '2. Hígado', metin: 'Punto de orientación: la VCI asciende por detrás del hígado; el libro no lo describe por separado.' },
      { x: 480, y: 412, ad: '3. Vena cava inferior', metin: 'En la ecografía puede verse en la hipovolemia una vena cava casi colapsada; en esta imagen el diámetro se ha dibujado normal. [[K7 s. 2249]]' },
      { x: 515, y: 442, ad: '4. Desembocadura de la vena hepática', metin: 'Punto de orientación: la vena hepática desemboca en la VCI; el libro no indica el nivel de medición.' },
      { x: 312, y: 378, ad: '5. Aurícula derecha', metin: 'En la hipovolemia, la ecografía puede mostrar cavidades cardiacas no completamente llenas. [[K7 s. 2249]]' },
      { x: 615, y: 395, ad: '6. Aorta abdominal', metin: 'Punto de orientación: la aorta discurre a la izquierda de la VCI del paciente; el libro no lo describe por separado.' }
    ] }]
  });

  VIZ.kl25a_odemresim = (el) => SEKIL.cizim(el, {
    baslik: 'Edema con fóvea pretibial y presacro',
    giris: 'El edema con fóvea y el aumento de la diuresis indican exceso de agua extracelular y posible hipervolemia en pacientes con función cardiaca, hepática y renal normal: pretibial en el que deambula, presacro en el encamado. [[K7 s. 2248]]',
    gorunumler: [{ ad: 'Región pretibial y presacra', resim: '../img/klinik/25a-gode-odem.webp', en: 1024, boy: 572, noktalar: [
      { x: 226, y: 260, ad: '1. Fóvea pretibial', metin: 'En el paciente que puede caminar, el edema con fóvea es pretibial. [[K7 s. 2248]]' },
      { x: 212, y: 345, ad: '2. Piel edematosa sobre la cara anterior de la tibia', metin: 'El edema se busca en esta zona; con función cardiaca, hepática y renal normal es un indicador de exceso de agua extracelular. [[K7 s. 2248]]' },
      { x: 748, y: 268, ad: '3. Fóvea en el tronco (encamado)', metin: 'En el paciente encamado, el edema con fóvea se busca en la región presacra; en esta imagen se ve el abdomen/flanco y no el sacro, así que tómela solo como ejemplo de la fóvea. [[K7 s. 2248]]' }
    ] }]
  });

  VIZ.kl25a_kanresim = (el) => SEKIL.cizim(el, {
    baslik: 'Instrumentos para estimar la pérdida quirúrgica de sangre en el quirófano',
    giris: 'Reste el volumen de irrigación del líquido del aspirador; valore las gasas y compresas empapadas a simple vista o pesándolas. [[K7 s. 2257]]',
    gorunumler: [{ ad: 'Disposición de la mesa', resim: '../img/klinik/25a-kan-kaybi.webp', en: 1024, boy: 765, noktalar: [
      { x: 232, y: 305, ad: '1. Recipiente de aspiración graduado', metin: 'Del volumen total aspirado siempre se resta el líquido de lavado utilizado. [[K7 s. 2257]]' },
      { x: 405, y: 295, ad: '2. Líquido de irrigación', metin: 'El volumen de las soluciones de irrigación dificulta la estimación y debe restarse. [[K7 s. 2257]]' },
      { x: 212, y: 535, ad: '3. Gasa 4×4 empapada', metin: 'Una gasa 4×4 pequeña completamente empapada de sangre contiene unos 10 mL. [[K7 s. 2257]]' },
      { x: 555, y: 495, ad: '4. Compresa de laparotomía empapada', metin: 'Una compresa de laparotomía grande completamente empapada contiene 100–150 mL de sangre. [[K7 s. 2257]]' },
      { x: 845, y: 520, ad: '5. Balanza', metin: 'Pesar las compresas y las gasas antes y después del uso aumenta la exactitud, sobre todo en los niños. [[K7 s. 2257]]' }
    ] }]
  });
})();
