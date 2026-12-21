(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak yardımcılar ---------- */
  const yol = (S, d, o = {}) => `<path d="${d}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w || 2};opacity:${o.op ?? 1}${o.kesik ? ';stroke-dasharray:6 5' : ''}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const grp = (x, y, ic) => `<g transform="translate(${x} ${y})">${ic}</g>`;
  // İki panel: genişte yan yana (305 px), darda alt alta.
  const iki = (S, A, B, hA) => (S.dar ? grp(37, 8, A) + grp(37, hA + 22, B) : grp(10, 8, A) + grp(325, 8, B));
  const vbIki = (hA, hB) => ({ vb: [640, Math.max(hA, hB) + 16], vbDar: [380, hA + hB + 30] });
  const virg = (v, n = 1) => (+v).toFixed(n).replace('.', ',');
  const panel = (S, w, h) => S.kutu(0, 0, w, h, { dolgu: 'paper', renk: 'line', r: 12 });
  const ornek = (a, b, n, fn) => { const p = []; for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; p.push(fn(x)); } return p; };
  // Basit eksen takımı: ox, oy sol alt köşe; W, H boyut
  function eksen(S, ox, oy, W, H, xAd, yAd, xTik) {
    let s = S.cizgi([ [ox, oy - H], [ox, oy], [ox + W, oy] ], { renk: 'muted', w: 1.6 });
    (xTik || []).forEach(([x, l]) => { s += S.cizgi([ [x, oy], [x, oy + 5] ], { renk: 'muted', w: 1.2 }) + S.t(x, oy + 19, l, { a: 'middle', c: 'k m' }); });
    if (xAd) s += S.t(ox + W, oy + (xTik ? 38 : 18), xAd, { a: 'end', c: 'k m' });
    if (yAd) s += S.t(ox - 10, oy - H / 2, yAd, { a: 'middle', c: 'k m', r: -90 });
    return s;
  }

  /* =========================================================
     1) Perioperatif ilaç takvimi (gün gün)  [[K7 s. 1728]]
     ========================================================= */
  const ORAL = 2; // normal oral alımın döndüğü gün (şematik)
  const ILAC = {
    bb: {
      ad: 'β-bloqueante', alt: 'tratamiento crónico', renk: 'ok', durum: () => 'al',
      metin: 'El tratamiento crónico con β-bloqueantes se mantiene en el perioperatorio; su retirada puede causar hipertensión, taquicardia y lesión miocárdica. [[K7 s. 1728]]'
    },
    sglt3: {
      ad: 'SGLT-2 · 3 días', alt: 'cana-/dapa-/empagliflozina', renk: 'warn',
      durum: (g) => (g <= -4 || g >= ORAL ? 'al' : g >= 0 ? 'izle' : 'kes'),
      metin: 'La canagliflozina, la dapagliflozina y la empagliflozina se suspenden al menos 3 días antes de la cirugía para reducir el riesgo de cetoacidosis diabética, incluida la euglucémica. [[K7 s. 1728]]'
    },
    sglt4: {
      ad: 'Ertugliflozina · 4 días', alt: 'inhibidor del SGLT-2', renk: 'warn',
      durum: (g) => (g <= -5 || g >= ORAL ? 'al' : g >= 0 ? 'izle' : 'kes'),
      metin: 'La ertugliflozina se suspende al menos 4 días antes de la cirugía; se monitoriza y se maneja la glucemia hasta que se reanude la ingesta oral normal, y después puede reiniciarse el fármaco. [[K7 s. 1728]]'
    },
    stent: {
      ad: 'Antiagregante', alt: 'stent cardiaco', renk: 'crit', durum: (g) => (g === 0 ? 'kilit' : 'al'),
      metin: 'En el paciente con stent, el manejo se coordina entre cirujano, cardiólogo y anestesiólogo; el tratamiento antiagregante/anticoagulante nunca se suspende sin consultarlo con los médicos de atención primaria. [[K7 s. 1728]]'
    }
  };
  const DURUM_MET = {
    al: 'se toma el fármaco.',
    kes: 'el fármaco debe estar ya suspendido (para reducir el riesgo de cetoacidosis).',
    izle: 'fármaco suspendido; se monitoriza y se maneja la glucemia hasta que se reanude la ingesta oral normal.',
    kilit: 'el tratamiento continúa; la decisión de suspenderlo no se toma de forma aislada, sino consultando a los médicos de atención primaria.'
  };
  const gunAd = (g) => (g < 0 ? `${-g} días antes de la cirugía` : g === 0 ? 'Día de la cirugía' : `${g} días después de la cirugía`);
  function kapsul(S, x, y, renk) {
    return `<g transform="rotate(-32 ${x} ${y})">`
      + yol(S, `M${x} ${y - 5.5}H${x - 6}A5.5 5.5 0 0 0 ${x - 6} ${y + 5.5}H${x}Z`, { dolgu: renk, renk, w: 1.4 })
      + yol(S, `M${x} ${y - 5.5}H${x + 6}A5.5 5.5 0 0 1 ${x + 6} ${y + 5.5}H${x}Z`, { dolgu: renk + '-soft', renk, w: 1.4 }) + '</g>';
  }
  const damla = (S, x, y) => yol(S, `M${x} ${y - 8}C${x + 6} ${y - 1} ${x + 6} ${y + 6} ${x} ${y + 6}C${x - 6} ${y + 6} ${x - 6} ${y - 1} ${x} ${y - 8}Z`, { dolgu: 'clin-soft', renk: 'clin', w: 1.6 });
  const kilit = (S, x, y) => yol(S, `M${x - 4.5} ${y - 2}V${y - 6}A4.5 4.5 0 0 1 ${x + 4.5} ${y - 6}V${y - 2}`, { renk: 'crit', w: 2 })
    + S.kutu(x - 7, y - 2, 14, 11, { dolgu: 'crit', renk: 'crit', r: 2 });
  function ilacCiz(S, t, p) {
    const W = S.w, H = S.h, dar = S.dar;
    const X = (g) => (dar ? 40 + (g + 6) * 30 : 214 + (g + 6) * 40);
    const rowY = (i) => (dar ? 110 + i * 60 : 92 + i * 50);
    let s = '';
    // ameliyat sütunu ve oral alım çizgisi
    s += S.kutu(X(0) - 15, 40, 30, H - 46, { dolgu: 'accent-soft', renk: 'none', r: 8 });
    s += S.t(X(0), 30, 'Cirugía', { a: 'middle', c: 'b k', renk: 'accent' });
    s += S.cizgi([ [X(ORAL), 66], [X(ORAL), H - 8] ], { renk: 'clin', w: 1.4, kesik: true });
    s += S.t(X(ORAL), 30, dar ? 'oral' : 'ingesta oral', { a: 'middle', c: 'k', renk: 'clin' });
    if (!dar) s += S.t(14, 58, 'Día respecto a la cirugía', { c: 'k m' });
    for (let g = -6; g <= 4; g++) s += S.t(X(g), 58, g > 0 ? '+' + g : g < 0 ? '−' + (-g) : '0', { a: 'middle', c: g === 0 ? 'b k' : 'k m' });
    Object.keys(ILAC).forEach((k, i) => {
      const d = ILAC[k], y = rowY(i), sec = p.ilac === k;
      if (sec) s += S.kutu(6, y - (dar ? 38 : 24), W - 12, dar ? 54 : 44, { dolgu: d.renk + '-soft', renk: d.renk, r: 10, w: 1.2 });
      if (dar) s += S.t(14, y - 18, d.ad, { c: 'b k', renk: d.renk });
      else { s += S.t(16, y - 2, d.ad, { c: 'b', renk: d.renk }); s += S.t(16, y + 15, d.alt, { c: 'k m' }); }
      s += S.cizgi([ [X(-6), y], [X(4), y] ], { renk: 'line', w: 1.2 });
      for (let g = -6; g <= 4; g++) {
        const du = d.durum(g), x = X(g);
        if (du === 'al') s += kapsul(S, x, y, d.renk);
        else if (du === 'izle') s += damla(S, x, y);
        else if (du === 'kilit') s += kapsul(S, x - 7, y + 4, d.renk) + kilit(S, x + 6, y - 6);
        else s += S.cizgi([ [x - 5, y - 5], [x + 5, y + 5] ], { renk: 'muted', w: 1.6 }) + S.cizgi([ [x - 5, y + 5], [x + 5, y - 5] ], { renk: 'muted', w: 1.6 });
      }
    });
    // seçili gün imleci
    const xc = X(p.gun);
    s += S.cizgi([ [xc, 66], [xc, H - 8] ], { renk: 'accent', w: 2.2 });
    s += yol(S, `M${xc - 6} 64L${xc + 6} 64L${xc} 72Z`, { dolgu: 'accent', renk: 'accent', w: 1 });
    return s;
  }
  VIZ.kl20a_ilac = (el) => SEKIL.sahne(el, {
    baslik: 'Calendario perioperatorio de fármacos', vb: [640, 272], vbDar: [380, 320],
    secenek: { id: 'ilac', ad: 'Grupo de fármacos', liste: Object.keys(ILAC).map((d) => ({ d, ad: ILAC[d].ad })) },
    param: [{ id: 'gun', ad: 'Día (respecto a la cirugía)', min: -6, max: 4, adim: 1, deger: -3 }],
    ciz: ilacCiz,
    metin: (p) => {
      const d = ILAC[p.ilac], du = d.durum(p.gun);
      const ek = du === 'al' && p.gun >= ORAL && p.ilac.startsWith('sglt') ? 'la ingesta oral normal se ha reanudado; puede reiniciarse el fármaco.' : DURUM_MET[du];
      return `${d.metin} <b>${gunAd(p.gun)}:</b> ${ek} [[K7 s. 1728]]`;
    }
  });

  /* =========================================================
     2) Mini-Cog puanı + Makary kırılganlık puanı  [[K7 s. 1731–1733]]
     ========================================================= */
  function saat(S, cx, cy, r, normal) {
    let s = S.daire(cx, cy, r, { dolgu: 'paper', renk: 'ink', w: 2.4 });
    for (let i = 1; i <= 12; i++) {
      const a = normal ? (i * 30 - 90) * Math.PI / 180 : (-84 + i * 13) * Math.PI / 180;
      const rr = normal ? r - 14 : i % 2 ? r - 14 : r - 32;
      s += S.t(cx + rr * Math.cos(a), cy + rr * Math.sin(a) + 5, String(i), { a: 'middle', c: 'k' });
      if (normal) s += S.cizgi([ [cx + (r - 4) * Math.cos(a), cy + (r - 4) * Math.sin(a)], [cx + r * Math.cos(a), cy + r * Math.sin(a)] ], { renk: 'muted', w: 1.4 });
    }
    if (normal) {
      const ah = (11 + 10 / 60) * 30 - 90, am = 10 * 6 - 90;
      const u = (deg, L) => [cx + L * Math.cos(deg * Math.PI / 180), cy + L * Math.sin(deg * Math.PI / 180)];
      s += S.cizgi([ [cx, cy], u(ah, r * 0.48)], { renk: 'ink', w: 4 }) + S.cizgi([ [cx, cy], u(am, r * 0.74)], { renk: 'ink', w: 2.6 });
    } else {
      s += S.cizgi([ [cx, cy], [cx + 4, cy - r * 0.35] ], { renk: 'ink', w: 2.6 });
    }
    return s + S.daire(cx, cy, 3.5, { dolgu: 'ink', renk: 'ink' });
  }
  function miniCog(S, p) {
    const soz = p.soz, sa = p.saat >= 1 ? 2 : 0, top = soz + sa;
    let s = panel(S, 305, 290) + S.t(14, 24, 'Mini-Cog', { c: 'b', renk: 'accent' });
    s += saat(S, 80, 126, 60, sa === 2);
    s += S.t(80, 210, `Reloj: ${sa} puntos`, { a: 'middle', c: 'b k', renk: sa ? 'ok' : 'crit' });
    for (let j = 0; j < 3; j++) {
      const on = j < soz, y = 56 + j * 44;
      s += S.kutu(160, y, 132, 34, { dolgu: on ? 'ok-soft' : 'paper', renk: on ? 'ok' : 'muted', kesik: !on, r: 8 });
      s += S.t(172, y + 22, `Palabra ${j + 1}`, { c: 'k', renk: on ? 'ink' : 'muted' });
      s += on ? S.cizgi([ [262, y + 17], [269, y + 24], [281, y + 10] ], { renk: 'ok', w: 3 }) : S.t(272, y + 23, '?', { a: 'middle', c: 'b', renk: 'muted' });
    }
    s += S.t(226, 210, `Recuerdo: ${soz}/3`, { a: 'middle', c: 'b k', renk: 'ok' });
    for (let i = 0; i <= 5; i++) {
      const x = 14 + i * 46.2, on = i === top;
      s += S.kutu(x, 228, 43, 26, { dolgu: i < 3 ? 'crit-soft' : i === 3 ? 'warn-soft' : 'ok-soft', renk: on ? 'accent' : 'line', w: on ? 3 : 1.2, r: 6 });
      s += S.t(x + 21.5, 246, String(i), { a: 'middle', c: on ? 'b' : 'k' });
    }
    s += S.t(14, 278, `Total ${top}/5`, { c: 'b k' }) + S.t(291, 278, 'corte < 3', { a: 'end', c: 'k m' });
    return s;
  }
  function ikon(S, k, x, y, c) {
    if (k === 0) { // tartı
      return S.kutu(x - 17, y + 4, 34, 10, { dolgu: c + '-soft', renk: c, r: 3 }) + S.daire(x, y - 6, 9, { dolgu: 'paper', renk: c, w: 2 })
        + S.cizgi([ [x, y - 6], [x - 5, y - 11] ], { renk: c, w: 2 }) + S.cizgi([ [x, y + 3], [x, y + 4] ], { renk: c, w: 3 });
    }
    if (k === 1) { // el dinamometresi
      return S.daire(x, y - 9, 8, { dolgu: 'paper', renk: c, w: 2 }) + S.cizgi([ [x, y - 9], [x + 4, y - 13] ], { renk: c, w: 1.8 })
        + S.cizgi([ [x, y - 1], [x, y + 4] ], { renk: c, w: 3 }) + yol(S, `M${x - 14} ${y + 4}H${x + 14}`, { renk: c, w: 4 })
        + yol(S, `M${x - 12} ${y + 8}Q${x} ${y + 22} ${x + 12} ${y + 8}`, { renk: c, w: 4 });
    }
    if (k === 2) { // pil
      return S.kutu(x - 16, y - 8, 30, 16, { dolgu: 'paper', renk: c, r: 3, w: 2 }) + S.kutu(x + 14, y - 4, 4, 8, { dolgu: c, renk: c, r: 1 })
        + S.kutu(x - 13, y - 5, 7, 10, { dolgu: c, renk: c, r: 1.5 });
    }
    if (k === 3) { // ayak izi
      const iz = (ax, ay) => `<ellipse cx="${ax}" cy="${ay}" rx="4.5" ry="8" style="fill:${S.renk(c)}"/><ellipse cx="${ax}" cy="${ay + 12}" rx="3.6" ry="3.6" style="fill:${S.renk(c)}"/>`;
      return iz(x - 7, y - 2) + iz(x + 7, y - 12);
    }
    // kronometre
    return S.daire(x, y + 2, 13, { dolgu: 'paper', renk: c, w: 2 }) + S.kutu(x - 3, y - 16, 6, 5, { dolgu: c, renk: c, r: 1 })
      + S.cizgi([ [x, y + 2], [x + 6, y - 5] ], { renk: c, w: 2 }) + S.cizgi([ [x + 9, y - 10], [x + 12, y - 13] ], { renk: c, w: 2 });
  }
  const MAK_AD = ['Pérdida de peso', 'Debilidad', 'Agotamiento', 'Actividad', 'Lentitud'];
  function makary(S, p) {
    const m = p.mak;
    let s = panel(S, 305, 290) + S.t(14, 24, 'Fragilidad de Makary', { c: 'b', renk: 'warn' });
    MAK_AD.forEach((ad, i) => {
      const x = 34 + i * 59, on = i < m;
      s += S.daire(x, 82, 24, { dolgu: on ? 'warn-soft' : 'chip', renk: on ? 'warn' : 'line', w: on ? 2.2 : 1.2 });
      s += ikon(S, i, x, 82, on ? 'warn' : 'muted');
      s += S.t(x, i % 2 ? 146 : 126, ad, { a: 'middle', c: on ? 'b k' : 'k m' });
    });
    const sw = 277 / 3, sinif = m <= 1 ? 0 : m <= 3 ? 1 : 2;
    ['ok', 'warn', 'crit'].forEach((c, j) => {
      s += S.kutu(14 + j * sw, 190, sw, 26, { dolgu: c + '-soft', renk: j === sinif ? c : 'line', w: j === sinif ? 2.6 : 1, r: 6 });
      s += S.t(14 + j * sw + sw / 2, 208, ['0–1', '2–3', '4–5'][j], { a: 'middle', c: 'b k', renk: c });
      s += S.t(14 + j * sw + sw / 2, 236, ['no frágil', 'medio', 'frágil'][j], { a: 'middle', c: 'k m' });
    });
    const xn = 14 + (m + 0.5) * 277 / 6;
    s += yol(S, `M${xn - 7} 174L${xn + 7} 174L${xn} 186Z`, { dolgu: 'accent', renk: 'accent', w: 1 });
    s += S.t(xn, 168, `${m}/5`, { a: 'middle', c: 'b k', renk: 'accent' });
    s += S.rozet(152.5, 266, ['No frágil', 'Intermedio (prefragilidad)', 'Frágil'][sinif], { dolgu: 'paper', renk: ['ok', 'warn', 'crit'][sinif], yazi: ['ok', 'warn', 'crit'][sinif] });
    return s;
  }
  VIZ.kl20a_deger = (el) => SEKIL.sahne(el, {
    baslik: 'Mini-Cog y puntuación de fragilidad de Makary', ...vbIki(290, 290),
    param: [
      { id: 'soz', ad: 'Palabras recordadas sin pistas', min: 0, max: 3, adim: 1, deger: 2 },
      { id: 'saat', ad: 'Dibujo del reloj (0 anormal · 2 normal)', min: 0, max: 2, adim: 2, deger: 0 },
      { id: 'mak', ad: 'Criterios de Makary cumplidos', min: 0, max: 5, adim: 1, deger: 2 }
    ],
    ciz: (S, t, p) => iki(S, miniCog(S, p), makary(S, p), 290),
    metin: (p) => {
      const top = p.soz + (p.saat >= 1 ? 2 : 0), m = p.mak;
      const mc = top < 3 ? 'positivo en el cribado de demencia con el punto de corte validado (puntuación < 3)' : top < 4 ? 'positivo solo con el punto de corte < 4 recomendado para mayor sensibilidad' : 'cribado negativo';
      const mk = m <= 1 ? 'no frágil (0–1)' : m <= 3 ? 'fragilidad intermedia / prefragilidad (2–3)' : 'frágil (4–5)';
      return `<b>Mini-Cog ${top}/5:</b> cada palabra recordada sin pistas vale 1 punto, el reloj normal 2 puntos y el reloj anormal 0 puntos; resultado: ${mc}. [[K7 s. 1731]] <b>Makary ${m}/5:</b> ${mk}; los criterios son pérdida de peso, debilidad, agotamiento, baja actividad física y lentitud. [[K7 s. 1733]]`;
    }
  });

  /* =========================================================
     3) Diyastolik disfonksiyon: Doppler E ve doku Doppler E′  [[K7 s. 1736–1737]]
     ========================================================= */
  function pwDalga(S, x0, wb, yB, k, E, A) { // mitral giriş (taban üstü)
    const e1 = x0 + 0.36 * wb, eP = x0 + 0.43 * wb, e2 = x0 + 0.64 * wb, a1 = x0 + 0.72 * wb, aP = x0 + 0.79 * wb, a2 = x0 + 0.9 * wb;
    const hE = E * k, hA = A * k;
    return yol(S, `M${e1} ${yB}C${e1 + 4} ${yB - hE * 0.7} ${eP - 6} ${yB - hE} ${eP} ${yB - hE}C${eP + 10} ${yB - hE} ${e2 - 14} ${yB - hE * 0.2} ${e2} ${yB}Z`, { dolgu: 'basic-soft', renk: 'basic', w: 2 })
      + yol(S, `M${a1} ${yB}C${a1 + 3} ${yB - hA * 0.7} ${aP - 5} ${yB - hA} ${aP} ${yB - hA}C${aP + 6} ${yB - hA} ${a2 - 6} ${yB - hA * 0.3} ${a2} ${yB}Z`, { dolgu: 'basic-soft', renk: 'basic', w: 2 });
  }
  function tdiDalga(S, x0, wb, yT, k, Ep) { // lateral anülüs doku Doppleri: s′ yukarı, e′ ve a′ aşağı
    const hs = 6 * k, he = Ep * k, ha = 5 * k;
    const s1 = x0 + 0.06 * wb, s2 = x0 + 0.3 * wb, e1 = x0 + 0.36 * wb, eP = x0 + 0.44 * wb, e2 = x0 + 0.6 * wb, a1 = x0 + 0.72 * wb, aP = x0 + 0.8 * wb, a2 = x0 + 0.9 * wb;
    return yol(S, `M${s1} ${yT}Q${(s1 + s2) / 2} ${yT - hs * 2} ${s2} ${yT}`, { dolgu: 'chip', renk: 'muted', w: 1.8 })
      + yol(S, `M${e1} ${yT}C${e1 + 4} ${yT + he * 0.8} ${eP - 5} ${yT + he} ${eP} ${yT + he}C${eP + 8} ${yT + he} ${e2 - 8} ${yT + he * 0.3} ${e2} ${yT}Z`, { dolgu: 'accent-soft', renk: 'accent', w: 2 })
      + yol(S, `M${a1} ${yT}C${a1 + 3} ${yT + ha * 0.8} ${aP - 4} ${yT + ha} ${aP} ${yT + ha}C${aP + 5} ${yT + ha} ${a2 - 5} ${yT + ha * 0.3} ${a2} ${yT}Z`, { dolgu: 'accent-soft', renk: 'accent', w: 2 });
  }
  function ekoPanel(S, t, E, Ep) {
    const yB = 134, kP = 0.72, yT = 176, kT = 4.2, wb = 138;
    let s = S.kutu(0, 0, 305, 290, { dolgu: 'chip', renk: 'line', r: 12 });
    s += S.t(12, 22, 'Flujo mitral · Doppler PW', { c: 'b k', renk: 'basic' });
    [50, 100].forEach((v) => { s += S.cizgi([ [12, yB - v * kP], [18, yB - v * kP] ], { renk: 'muted', w: 1 }) + S.t(22, yB - v * kP + 5, String(v), { c: 'k m' }); });
    s += S.cizgi([ [12, yB], [296, yB] ], { renk: 'muted', w: 1.2 });
    s += S.cizgi([ [12, yT], [296, yT] ], { renk: 'muted', w: 1.2 });
    [5, 10, 15].forEach((v) => { s += S.cizgi([ [12, yT + v * kT], [18, yT + v * kT] ], { renk: 'muted', w: 1 }) + S.t(22, yT + v * kT + 5, '−' + v, { c: 'k m' }); });
    for (let b = 0; b < 2; b++) {
      const x0 = 12 + b * wb;
      s += pwDalga(S, x0, wb, yB, kP, Math.min(E, 130), 55) + tdiDalga(S, x0, wb, yT, kT, Math.min(Ep, 16));
      s += S.cizgi([ [x0 + 0.43 * wb, yB - Math.min(E, 130) * kP], [x0 + 0.43 * wb, yT + Math.min(Ep, 16) * kT] ], { renk: 'line', w: 1, kesik: true });
    }
    const xe = 12 + wb + 0.43 * wb;
    s += S.t(xe + 10, yB - Math.min(E, 130) * kP + 6, `E ${virg(E, E % 1 ? 1 : 0)}`, { c: 'b k', renk: 'basic' });
    s += S.t(xe + 10, yT + Math.min(Ep, 16) * kT + 4, `E′ ${virg(Ep, 2).replace(/,?0+$/, '')}`, { c: 'b k', renk: 'accent' });
    s += S.t(12 + 0.79 * wb, yB - 55 * kP - 6, 'A', { a: 'middle', c: 'k m' }) + S.t(12 + 0.8 * wb, yT + 5 * kT + 18, 'A′', { a: 'middle', c: 'k m' });
    const xs = 12 + ((t % 3) / 3) * 284;
    s += S.cizgi([ [xs, 34], [xs, 262] ], { renk: 'accent', w: 1.6 });
    s += S.t(12, 280, 'Anillo lateral · Doppler tisular', { c: 'b k', renk: 'accent' });
    return s;
  }
  const pvN = (v) => 0.06 + 0.32 * (Math.exp(2 * v) - 1) / (Math.exp(2) - 1);
  const pvS = (v) => 0.06 + 0.9 * (Math.exp(3.4 * v) - 1) / (Math.exp(3.4) - 1);
  function oranPanel(S, t, E, Ep) {
    const r = E / Ep;
    const dur = r > 15 ? { c: 'crit', ad: 'PTDVI ↑ (> 15)' } : r < 8 ? { c: 'ok', ad: 'Normal (< 8)' } : { c: 'warn', ad: 'Zona intermedia (8–15)' };
    let s = panel(S, 305, 290) + S.t(14, 24, `E/E′ = ${virg(r)}`, { c: 'b', renk: dur.c });
    const bx = (v) => 14 + Math.min(v, 25) / 25 * 277;
    s += S.kutu(bx(0), 36, bx(8) - bx(0), 18, { dolgu: 'ok-soft', renk: 'ok', r: 4, w: 1 });
    s += S.kutu(bx(8), 36, bx(15) - bx(8), 18, { dolgu: 'chip', renk: 'line', r: 0, w: 1 });
    s += S.kutu(bx(15), 36, bx(25) - bx(15), 18, { dolgu: 'crit-soft', renk: 'crit', r: 4, w: 1 });
    s += S.t(bx(8), 72, '8', { a: 'middle', c: 'k m' }) + S.t(bx(15), 72, '15', { a: 'middle', c: 'k m' });
    s += yol(S, `M${bx(r) - 7} 30L${bx(r) + 7} 30L${bx(r)} 42Z`, { dolgu: dur.c, renk: dur.c, w: 1 }) + S.cizgi([ [bx(r), 40], [bx(r), 56] ], { renk: dur.c, w: 2.6 });
    s += S.rozet(152.5, 96, dur.ad, { dolgu: 'paper', renk: dur.c, yazi: dur.c });
    // diyastolik basınç–hacim ilişkisi (şematik)
    const ox = 44, oy = 262, W = 240, H = 136;
    const X = (v) => ox + v * W, Y = (pp) => oy - pp * H;
    s += eksen(S, ox, oy, W, H, 'Vol. del VI', 'PTDVI');
    const akt = r > 15 ? 's' : 'n';
    s += S.cizgi(ornek(0, 1, 30, (v) => [X(v), Y(pvN(v))]), { renk: 'ok', w: akt === 'n' ? 3 : 1.6, soluk: akt !== 'n' && r > 15 });
    s += S.cizgi(ornek(0, 0.97, 30, (v) => [X(v), Y(pvS(v))]), { renk: 'crit', w: akt === 's' ? 3 : 1.6, soluk: r < 8 });
    s += S.t(X(1) - 2, Y(pvN(1)) - 8, 'normal', { a: 'end', c: 'k', renk: 'ok' }) + S.t(X(0.86) - 8, Y(pvS(0.97)) + 6, 'rígido', { a: 'end', c: 'b k', renk: 'crit' });
    const f = akt === 's' ? pvS : pvN, v1 = 0.72, v2 = 0.86;
    s += S.cizgi([ [X(v1), oy], [X(v1), Y(f(v1))], [ox, Y(f(v1))] ], { renk: 'muted', w: 1, kesik: true });
    s += S.cizgi([ [X(v2), oy], [X(v2), Y(f(v2))], [ox, Y(f(v2))] ], { renk: 'muted', w: 1, kesik: true });
    s += S.ok([ [ox + 6, Y(f(v1))], [ox + 6, Y(f(v2))] ], { renk: akt === 's' ? 'crit' : 'ok', w: 2.4 });
    s += S.t(ox + 12, (Y(f(v1)) + Y(f(v2))) / 2 + 5, 'ΔP', { c: 'b k', renk: akt === 's' ? 'crit' : 'ok' });
    s += S.t((X(v1) + X(v2)) / 2, oy - 6, 'ΔV', { a: 'middle', c: 'b k' });
    const vv = 0.08 + 0.86 * ((t % 3) / 3);
    s += S.daire(X(vv), Y(f(vv)), 5.5, { dolgu: akt === 's' ? 'crit' : 'ok', renk: 'paper', w: 1.5 });
    return s;
  }
  VIZ.kl20a_diyastol = (el) => SEKIL.sahne(el, {
    baslik: 'Doppler E, Doppler tisular E′ y relación E/E′', ...vbIki(290, 290), hareket: true, sure: 6,
    secenek: { id: 'kip', ad: 'Modo de medición', liste: [{ d: 'ornek', ad: 'Ejemplo del libro (90,9 / 6,95)' }, { d: 'ozel', ad: 'Probar con deslizadores' }] },
    param: [
      { id: 'e', ad: 'Velocidad pico E transmitral', min: 40, max: 130, adim: 1, deger: 91, birim: 'cm/s' },
      { id: 'ep', ad: 'E′ del anillo lateral', min: 4, max: 16, adim: 0.5, deger: 7, birim: 'cm/s' }
    ],
    ciz: (S, t, p) => {
      const E = p.kip === 'ornek' ? 90.9 : p.e, Ep = p.kip === 'ornek' ? 6.95 : p.ep;
      return iki(S, ekoPanel(S, t, E, Ep), oranPanel(S, t, E, Ep), 290);
    },
    metin: (p) => {
      if (p.kip === 'ornek') return 'En el ejemplo del libro, la velocidad pico E del Doppler PW transmitral es de 90,9 cm/s y la velocidad E′ del Doppler tisular del anillo mitral lateral es de 6,95 cm/s (E/E′ ≈ 13,1). Una relación E/E′ > 15 es compatible con una PTDVI elevada y disfunción diastólica, y < 8 con una función diastólica normal. En un ventrículo rígido, un pequeño aumento de volumen produce un gran aumento de la PTDVI. [[K7 s. 1736–1737]]';
      const r = p.e / p.ep;
      return r > 15
        ? `E/E′ = ${virg(r)} (> 15): PTDVI elevada y disfunción diastólica. Un pequeño cambio de volumen produce un gran aumento de presión; la carga perioperatoria de líquidos puede causar congestión pulmonar. [[K7 s. 1736–1737]]`
        : r < 8
          ? `E/E′ = ${virg(r)} (< 8): compatible con una función diastólica normal. [[K7 s. 1736]]`
          : `E/E′ = ${virg(r)}: se sitúa entre los umbrales del libro, < 8 (normal) y > 15 (PTDVI elevada). [[K7 s. 1736]]`;
    }
  });

  /* =========================================================
     4) Kapanma kapasitesi ve FRC: yaş eğrisi + küçük hava yolu  [[K7 s. 1738]]
     ========================================================= */
  const frcOt = (a) => 3.0 + 0.006 * (a - 20);
  const frcSu = (a) => frcOt(a) - 0.7;
  const ccF = (a) => 2.45 + 0.041 * (a - 45); // supin 45 ve oturur 65 yaşta FRC'yi keser (kitap eşikleri)
  const VT = 0.5, NEFES = 4;
  const hacimT = (frc, t) => frc + VT * (0.5 - 0.5 * Math.cos(2 * Math.PI * t / NEFES));
  function ccGrafik(S, t, p) {
    const ox = 46, oy = 236, W = 248, H = 196;
    const X = (a) => ox + (a - 20) / 70 * W, Y = (v) => oy - (v - 1) / 3.4 * H;
    let s = panel(S, 305, 290) + S.t(14, 24, 'Capacidad de cierre y CRF con la edad', { c: 'b k' });
    s += eksen(S, ox, oy, W, H, 'Edad (años)', 'Volumen pulmonar', [ [X(20), '20'], [X(40), '40'], [X(60), '60'], [X(80), '80'] ]);
    const sup = p.poz === 'supin', frc = sup ? frcSu : frcOt;
    s += S.cizgi(ornek(20, 90, 14, (a) => [X(a), Y(frcOt(a))]), { renk: 'basic', w: sup ? 1.6 : 3, soluk: sup });
    s += S.cizgi(ornek(20, 90, 14, (a) => [X(a), Y(frcSu(a))]), { renk: 'basic', w: sup ? 3 : 1.6, kesik: true, soluk: !sup });
    s += S.cizgi(ornek(20, 90, 14, (a) => [X(a), Y(Math.min(ccF(a), 4.4))]), { renk: 'crit', w: 3 });
    s += S.t(X(22), Y(frcOt(22)) - 8, 'CRF sentado', { c: 'k', renk: 'basic' });
    s += S.t(X(90), Y(frcSu(90)) + 20, 'CRF supino', { a: 'end', c: 'k', renk: 'basic' });
    s += S.t(X(30), Y(ccF(30)) + 18, 'CC', { c: 'b k', renk: 'crit' });
    [ [45, frcSu(45)], [65, frcOt(65)] ].forEach(([a, v]) => {
      s += S.daire(X(a), Y(v), 5, { dolgu: 'crit', renk: 'paper', w: 1.5 }) + S.t(X(a) - 8, Y(v) - 8, String(a), { a: 'end', c: 'b k', renk: 'crit' });
    });
    const xa = X(p.yas), f0 = frc(p.yas), v = hacimT(f0, t), cc = ccF(p.yas);
    s += S.cizgi([ [xa, oy], [xa, oy - H] ], { renk: 'accent', w: 1.6, kesik: true });
    s += S.kutu(xa - 5, Y(f0 + VT), 10, Y(f0) - Y(f0 + VT), { dolgu: 'basic-soft', renk: 'basic', r: 3, w: 1 });
    s += S.daire(xa, Y(v), 5.5, { dolgu: v < cc ? 'crit' : 'ok', renk: 'paper', w: 1.5 });
    return s;
  }
  function hvYolu(S, t, p) {
    const f0 = (p.poz === 'supin' ? frcSu : frcOt)(p.yas), v = hacimT(f0, t), cc = ccF(p.yas);
    const kapali = v < cc, cy = 132;
    const dar = kapali ? 1.5 : 11, vf = (v - f0) / VT;
    let s = panel(S, 305, 290);
    s += S.t(14, 24, kapali ? 'Volumen < CC: vía aérea cerrada' : 'Volumen > CC: vía aérea abierta', { c: 'b k', renk: kapali ? 'crit' : 'ok' });
    // kapiller (giriş venöz, çıkış oksijenli ya da değil)
    const kap1 = [ [14, 252], [80, 244], [140, 212], [190, 184] ], kap2 = [ [190, 184], [236, 178], [270, 202], [292, 242] ];
    s += S.cizgi(kap1, { renk: 'basic', w: 13 }) + S.cizgi(kap2, { renk: kapali ? 'basic' : 'crit', w: 13 });
    s += S.akis(kap1.concat(kap2.slice(1)), t, { renk: 'paper', n: 7, r: 2.6, hiz: 0.25 });
    // alveoller
    const r = 20 + 7 * vf, ac = [ [-22, -20], [20, -26], [30, 12], [-12, 22], [6, -2] ];
    ac.forEach(([dx, dy]) => { s += S.daire(214 + dx * (0.8 + 0.3 * vf), cy + dy * (0.8 + 0.3 * vf), r, { dolgu: kapali ? 'chip' : 'accent-soft', renk: 'clin', w: 2 }); });
    // terminal bronşiyol (iki kenarlı boru), kapanan bölüm 120–176
    const ust = [ [14, cy - 11], [112, cy - 11], [138, cy - dar], [168, cy - dar], [188, cy - 9] ];
    const alt = [ [14, cy + 11], [112, cy + 11], [138, cy + dar], [168, cy + dar], [188, cy + 9] ];
    s += yol(S, S.d(ust) + 'L' + alt.slice().reverse().map((q) => q.join(' ')).join('L') + 'Z', { dolgu: 'accent-soft', renk: 'none' });
    s += S.cizgi(ust, { renk: 'clin', w: 4 }) + S.cizgi(alt, { renk: 'clin', w: 4 });
    if (!kapali) s += S.akis([ [14, cy], [120, cy], [196, cy], [214, cy] ], t, { renk: 'accent', n: 5, r: 3.4, hiz: 0.5, ters: Math.sin(2 * Math.PI * t / NEFES) < 0 });
    else s += S.cizgi([ [140, cy - 18], [166, cy + 18] ], { renk: 'crit', w: 2.4 }) + S.cizgi([ [140, cy + 18], [166, cy - 18] ], { renk: 'crit', w: 2.4 });
    s += S.t(14, cy - 22, 'Vía aérea pequeña', { c: 'k m' }) + S.t(214, 62, 'Alvéolos', { a: 'middle', c: 'k m' });
    s += S.t(14, 280, 'Capilares', { c: 'k m' }) + S.t(292, 280, kapali ? 'Desajuste V/Q' : 'V/Q adecuada', { a: 'end', c: 'b k', renk: kapali ? 'crit' : 'ok' });
    return s;
  }
  VIZ.kl20a_solunum = (el) => SEKIL.sahne(el, {
    baslik: 'Capacidad de cierre, CRF y cierre de la vía aérea pequeña con la edad', ...vbIki(290, 290), hareket: true,
    secenek: { id: 'poz', ad: 'Posición', liste: [{ d: 'supin', ad: 'Supino (umbral 45 años)' }, { d: 'sentado', ad: 'Sentado (umbral 65 años)' }] },
    param: [{ id: 'yas', ad: 'Edad del paciente', min: 20, max: 90, adim: 1, deger: 60, birim: 'años' }],
    ciz: (S, t, p) => iki(S, ccGrafik(S, t, p), hvYolu(S, t, p), 290),
    metin: (p) => {
      const sup = p.poz === 'supin', esik = sup ? 45 : 65, f0 = (sup ? frcSu : frcOt)(p.yas), cc = ccF(p.yas);
      const kismi = cc > f0 && cc < f0 + VT, tam = cc >= f0 + VT;
      if (cc <= f0) return `${p.yas} años, ${sup ? 'supino' : 'sentado'}: la capacidad de cierre está por debajo de la CRF; las vías aéreas pequeñas permanecen abiertas durante la respiración corriente. Con la edad disminuye la elasticidad pulmonar; aumentan el VR, la CRF y la CC. [[K7 s. 1738]]`;
      return `${p.yas} años, ${sup ? 'supino' : 'sentado'}: la capacidad de cierre supera la CRF (en esta posición el umbral es de ${esik} años). Cuando el volumen pulmonar desciende por debajo de la CC ${kismi ? 'durante una parte de la respiración corriente' : tam ? 'durante toda la respiración corriente' : ''}, algunas vías aéreas se cierran; el desajuste ventilación–perfusión reduce la PaO₂. Medidas: preoxigenación más prolongada, FiO₂ más alta, PEEP y higiene bronquial. [[K7 s. 1738]]`;
    }
  });

  /* =========================================================
     5) Metabolik ve endokrin değişimler  [[K7 s. 1727]][[K7 s. 1739]]
     ========================================================= */
  const yk = (yas) => Math.max(0, Math.min(1, (yas - 20) / 70));
  function isiDengesi(S, t, k) {
    let s = panel(S, 305, 270) + S.t(14, 24, 'Balance térmico', { c: 'b k', renk: 'warn' });
    const yL = 116 + 50 * k, ys = 116 + 34 * k;
    // giriş borusu ve ısı üretimi akımı
    s += S.cizgi([ [14, 48], [96, 48], [96, 62] ], { renk: 'muted', w: 9 });
    const wIn = 14 - 8 * k;
    s += S.kutu(96 - wIn / 2, 64, wIn, yL - 64, { dolgu: 'warn', renk: 'none', r: 2 });
    s += S.akis([ [96, 64], [96, yL] ], t, { renk: 'paper', n: 4, r: 2, hiz: 0.6 });
    s += S.t(108, 78, 'Producción de calor', { c: 'k', renk: 'warn' });
    // kap
    s += yol(S, `M42 ${yL}H198V218Q198 244 172 244H68Q42 244 42 218Z`, { dolgu: 'warn-soft', renk: 'none' });
    s += yol(S, 'M40 64V218Q40 246 68 246H172Q200 246 200 218V64', { renk: 'ink', w: 2.6 });
    s += S.cizgi([ [42, yL], [198, yL] ], { renk: 'warn', w: 2 });
    s += S.t(120, 232, 'Temperatura central', { a: 'middle', c: 'b k', renk: 'warn' });
    // ayar noktası
    s += S.cizgi([ [34, ys], [206, ys] ], { renk: 'accent', w: 2, kesik: true });
    s += S.t(194, ys - 7, 'punto de ajuste', { a: 'end', c: 'k', renk: 'accent' });
    // çıkış: ısı kaybı
    s += S.cizgi([ [200, 214], [292, 214] ], { renk: 'muted', w: 10 });
    s += S.cizgi([ [204, 214], [292, 214] ], { renk: 'basic', w: 3 + 6 * k });
    s += S.akis([ [204, 214], [292, 214] ], t, { renk: 'paper', n: 4, r: 2, hiz: 0.3 + 0.4 * k });
    s += S.t(292, 200, 'Pérdida de calor', { a: 'end', c: 'k', renk: 'basic' });
    return s;
  }
  function kiloGrafik(S, yas) {
    const ox = 34, oy = 226, W = 258, H = 170;
    const X = (a) => ox + (a - 20) / 70 * W, Y = (v) => oy - v * H;
    const kilo = (a) => 0.88 - 0.5 * Math.pow((a - 60) / 45, 2);
    const vo2 = (a) => 0.66 - 0.4 * (a - 20) / 70;
    let s = panel(S, 305, 270) + S.t(14, 24, 'Peso y consumo de O₂', { c: 'b k' });
    s += eksen(S, ox, oy, W, H, 'Edad (años)', 'Valor relativo', [ [X(20), '20'], [X(40), '40'], [X(60), '60'], [X(80), '80'] ]);
    s += S.cizgi(ornek(20, 90, 28, (a) => [X(a), Y(kilo(a))]), { renk: 'clin', w: 3 });
    s += S.cizgi(ornek(20, 90, 14, (a) => [X(a), Y(vo2(a))]), { renk: 'basic', w: 3 });
    s += S.daire(X(60), Y(kilo(60)), 5, { dolgu: 'clin', renk: 'paper' }) + S.t(X(60), Y(kilo(60)) - 12, 'pico ≈ 60 años', { a: 'middle', c: 'b k', renk: 'clin' });
    s += S.t(X(34), Y(vo2(34)) + 46, 'VO₂ basal/máx.', { c: 'k', renk: 'basic' });
    s += S.t(X(22), Y(kilo(22)) + 20, 'Peso', { c: 'k', renk: 'clin' });
    s += S.cizgi([ [X(yas), oy], [X(yas), oy - H] ], { renk: 'accent', w: 1.6, kesik: true });
    s += S.daire(X(yas), Y(kilo(yas)), 4.5, { dolgu: 'accent', renk: 'paper' }) + S.daire(X(yas), Y(vo2(yas)), 4.5, { dolgu: 'accent', renk: 'paper' });
    return s;
  }
  function glukozGrafik(S, k) {
    const ox = 34, oy = 226, W = 258, H = 176;
    const X = (x) => ox + x * W, Y = (v) => oy - v * H;
    const egri = (A, tau) => (x) => 0.33 + A * (x / tau) * Math.exp(1 - x / tau);
    const genc = egri(0.32, 0.18), yasli = egri(0.32 + 0.34 * k, 0.18 + 0.14 * k);
    const siki = (x) => Math.max(0.06, yasli(x) - (0.4 + 0.25 * k) / (1 + Math.exp(-(x - 0.42) / 0.06)));
    let s = panel(S, 305, 270) + S.t(14, 24, 'Tras una carga de glucosa', { c: 'b k' });
    s += S.kutu(ox, Y(0.42), W, Y(0.25) - Y(0.42), { dolgu: 'ok-soft', renk: 'none', r: 0 });
    s += S.t(ox + W - 4, Y(0.25) - 6, 'intervalo normal estricto', { a: 'end', c: 'k', renk: 'ok' });
    s += S.cizgi([ [ox, Y(0.72)], [ox + W, Y(0.72)] ], { renk: 'warn', w: 1.4, kesik: true }) + S.t(ox + W - 4, Y(0.72) - 6, 'hiperglucemia', { a: 'end', c: 'k', renk: 'warn' });
    s += S.cizgi([ [ox, Y(0.15)], [ox + W, Y(0.15)] ], { renk: 'crit', w: 1.4, kesik: true }) + S.t(ox + W - 4, Y(0.15) + 17, 'hipoglucemia', { a: 'end', c: 'k', renk: 'crit' });
    s += eksen(S, ox, oy, W, H, 'Tiempo', 'Glucemia');
    s += S.cizgi(ornek(0, 1, 40, (x) => [X(x), Y(genc(x))]), { renk: 'ok', w: 2.4 });
    s += S.cizgi(ornek(0, 1, 40, (x) => [X(x), Y(yasli(x))]), { renk: 'clin', w: 3 });
    s += S.cizgi(ornek(0.3, 1, 30, (x) => [X(x), Y(siki(x))]), { renk: 'crit', w: 2.4, kesik: true });
    const tp = 0.18 + 0.14 * k;
    s += S.t(X(tp) + 8, Y(yasli(tp)) - 6, 'mayor', { c: 'b k', renk: 'clin' });
    s += S.t(X(0.3) + 4, Y(genc(0.3)) + 20, 'joven', { c: 'k', renk: 'ok' });
    s += S.t(X(0.5) - 8, Y(siki(0.5)) + 4, 'objetivo estricto', { a: 'end', c: 'k', renk: 'crit' });
    return s;
  }
  function diyabetWaffle(S, yas) {
    let s = panel(S, 305, 270) + S.t(14, 24, '> 70 años: diabetes ≈ 15%', { c: 'b k', renk: 'clin' });
    const on = yas > 70;
    for (let i = 0; i < 20; i++) {
      const c = i % 5, r = Math.floor(i / 5), x = 36 + c * 48, y = 42 + r * 44, dol = on && i < 3;
      s += S.kutu(x, y, 38, 36, { dolgu: dol ? 'clin' : 'chip', renk: dol ? 'clin' : 'line', r: 8, w: 1.2 });
    }
    s += S.t(152.5, 230, on ? '≈ 3 de 20 pacientes' : 'Proporción en mayores de 70 años', { a: 'middle', c: 'k', renk: on ? 'clin' : 'muted' });
    s += S.rozet(80, 252, 'Neuropatía', { dolgu: 'paper', renk: 'clin', yazi: 'clin' }) + S.rozet(212, 252, 'Disfunción autonómica', { dolgu: 'paper', renk: 'clin', yazi: 'clin' });
    return s;
  }
  function betaGrafik(S, k) {
    const ox = 34, oy = 226, W = 258, H = 170;
    const X = (x) => ox + x * W, Y = (v) => oy - v * H;
    const sig = (x, e, m) => m / (1 + Math.exp(-(x - e) / 0.07));
    let s = panel(S, 305, 270) + S.t(14, 24, 'Dosis–respuesta a β-agonistas', { c: 'b k' });
    s += eksen(S, ox, oy, W, H, 'Dosis (log)', 'Respuesta de la FC');
    s += S.cizgi(ornek(0, 1, 40, (x) => [X(x), Y(sig(x, 0.38, 0.95))]), { renk: 'ok', w: 2.4 });
    s += S.cizgi(ornek(0, 1, 40, (x) => [X(x), Y(sig(x, 0.38 + 0.2 * k, 0.95 - 0.35 * k))]), { renk: 'warn', w: 3 });
    s += S.t(X(0.49) - 8, Y(0.8), 'joven', { a: 'end', c: 'k', renk: 'ok' });
    s += S.t(X(0.98), Y(0.95 - 0.35 * k) + 20, 'mayor', { a: 'end', c: 'b k', renk: 'warn' });
    return s;
  }
  function stresBar(S, k) {
    let s = panel(S, 305, 270) + S.t(14, 24, 'Magnitud de respuesta', { c: 'b k' });
    const oy = 206, H = 150;
    s += S.cizgi([ [20, oy], [286, oy] ], { renk: 'muted', w: 1.6 });
    const bars = [ [44, 1, 'ok'], [100, 1 - 0.1 * k, 'ok'], [176, 1, 'warn'], [232, 1 - 0.35 * k, 'warn'] ];
    bars.forEach(([x, v, c], i) => {
      s += S.kutu(x, oy - v * H, 40, v * H, { dolgu: i % 2 ? c : c + '-soft', renk: c, r: 4 });
      s += S.t(x + 20, oy + 18, i % 2 ? 'mayor' : 'joven', { a: 'middle', c: 'k m' });
    });
    s += S.t(92, oy + 40, 'Estrés neuroendocrino', { a: 'middle', c: 'b k', renk: 'ok' }) + S.t(92, oy + 58, 'en gran medida conservado', { a: 'middle', c: 'k m' });
    s += S.t(224, oy + 40, 'β-adrenérgica', { a: 'middle', c: 'b k', renk: 'warn' }) + S.t(224, oy + 58, 'la respuesta disminuye', { a: 'middle', c: 'k m' });
    return s;
  }
  const MET_METIN = {
    isi: 'La producción de calor disminuye, la pérdida de calor aumenta y el centro hipotalámico de regulación de la temperatura puede reajustarse a un nivel más bajo; el paciente mayor es propenso a la hipotermia. El consumo basal y máximo de oxígeno disminuye; la mayoría de las personas alcanzan su peso máximo hacia los 60 años y después pierden peso. [[K7 s. 1728]][[K7 s. 1739]]',
    glukoz: 'La diabetes está presente en aproximadamente el 15% de los pacientes de más de 70 años; la neuropatía y la disfunción autonómica son especialmente problemáticas. El aumento de la resistencia a la insulina dificulta evitar la hiperglucemia ante cargas de glucosa; sin embargo, intentar mantener la glucemia en un intervalo normal estricto puede provocar hipoglucemia y malos resultados. [[K7 s. 1739]]',
    beta: 'En el adulto mayor sano, la respuesta neuroendocrina al estrés se conserva en gran medida o está, como máximo, ligeramente disminuida; en cambio, la respuesta a los agentes β-adrenérgicos disminuye con la edad. [[K7 s. 1739]]'
  };
  VIZ.kl20a_metabolik = (el) => SEKIL.sahne(el, {
    baslik: 'Cambios metabólicos, termorreguladores y endocrinos en el paciente mayor', ...vbIki(270, 270), hareket: true,
    secenek: { id: 'alan', ad: 'Tema', liste: [{ d: 'isi', ad: 'Calor y energía' }, { d: 'glukoz', ad: 'Diabetes y glucosa' }, { d: 'beta', ad: 'Estrés y respuesta β' }] },
    param: [{ id: 'yas', ad: 'Edad', min: 20, max: 90, adim: 1, deger: 75, birim: 'años' }],
    ciz: (S, t, p) => {
      const k = yk(p.yas);
      if (p.alan === 'isi') return iki(S, isiDengesi(S, t, k), kiloGrafik(S, p.yas), 270);
      if (p.alan === 'glukoz') return iki(S, glukozGrafik(S, k), diyabetWaffle(S, p.yas), 270);
      return iki(S, betaGrafik(S, k), stresBar(S, k), 270);
    },
    metin: (p) => MET_METIN[p.alan]
  });

  /* =========================================================
     6) Böbrek, karaciğer ve beslenme  [[K7 s. 1739–1740]]
     ========================================================= */
  function bobrek(S, t, k) {
    let s = panel(S, 305, 270) + S.t(14, 24, 'Masa renal y flujo sanguíneo', { c: 'b k', renk: 'clin' });
    const sc = 1 - 0.28 * k, cx = 178, cy = 142;
    const d = 'M-30 -78C25 -96 66 -52 62 0C58 54 22 96 -30 78C-56 68 -50 34 -26 18C-14 10 -14 -10 -26 -18C-50 -34 -56 -68 -30 -78Z';
    s += `<g transform="translate(${cx} ${cy}) scale(${sc})">` + yol(S, d, { dolgu: 'clin-soft', renk: 'clin', w: 2.6 / sc })
      + yol(S, 'M-14 -62C24 -74 50 -40 46 0C42 40 18 70 -14 62', { renk: 'clin', w: 1.2 / sc, kesik: true }) + '</g>';
    const n = Math.round(12 - 6 * k);
    for (let i = 0; i < n; i++) {
      const a = (-70 + i * (140 / 11)) * Math.PI / 180;
      s += S.daire(cx + 2 * sc + 44 * sc * Math.cos(a), cy + 60 * sc * Math.sin(a), 4, { dolgu: 'crit-soft', renk: 'crit', w: 1.2 });
    }
    const wA = 10 - 5 * k;
    s += S.cizgi([ [14, cy - 8], [80, cy - 8], [cx - 24 * sc, cy - 4] ], { renk: 'crit', w: wA });
    s += S.akis([ [14, cy - 8], [80, cy - 8], [cx - 24 * sc, cy - 4] ], t, { renk: 'paper', n: 3, r: 2, hiz: 0.3 + 0.3 * (1 - k) });
    s += S.cizgi([ [cx - 22 * sc, cy + 10], [80, cy + 14], [14, cy + 14] ], { renk: 'basic', w: 8 });
    s += S.t(14, cy - 20, 'arteria renal', { c: 'k', renk: 'crit' }) + S.t(14, cy + 36, 'vena renal', { c: 'k', renk: 'basic' });
    s += S.t(14, 256, `Glomérulos ↓ · flujo ↓`, { c: 'k m' });
    return s;
  }
  function crGrafik(S, yas) {
    const ox = 34, oy = 224, W = 258, H = 160;
    const X = (a) => ox + (a - 20) / 70 * W, Y = (v) => oy - v * H;
    const L = [
      { f: (a) => 1 - 0.5 * (a - 20) / 70, ad: 'TFG / ClCr', c: 'crit', dy: -8 },
      { f: (a) => 0.8 - 0.24 * (a - 20) / 70, ad: 'Músculo y prod. de Cr', c: 'warn', dy: 20 },
      { f: () => 0.46, ad: 'Creatinina sérica', c: 'ok', dy: -8 },
      { f: (a) => 0.2 + 0.36 * (a - 20) / 70, ad: 'BUN', c: 'clin', dy: 18 }
    ];
    let s = panel(S, 305, 270) + S.t(14, 24, 'Paradoja de la creatinina', { c: 'b k' });
    s += eksen(S, ox, oy, W, H, 'Edad (años)', 'Valor relativo', [ [X(20), '20'], [X(40), '40'], [X(60), '60'], [X(80), '80'] ]);
    L.forEach((l) => { s += S.cizgi(ornek(20, 90, 10, (a) => [X(a), Y(l.f(a))]), { renk: l.c, w: 3, kesik: l.c === 'ok' }); s += S.t(X(21), Y(l.f(21)) + l.dy, l.ad, { c: 'k', renk: l.c }); });
    s += S.cizgi([ [X(yas), oy], [X(yas), oy - H] ], { renk: 'accent', w: 1.6, kesik: true });
    L.forEach((l) => { s += S.daire(X(yas), Y(l.f(yas)), 4.5, { dolgu: l.c, renk: 'paper', w: 1.4 }); });
    return s;
  }
  function nefron(S, t, k) {
    let s = panel(S, 305, 270) + S.t(14, 24, 'Nefrona: túbulo y respuesta hormonal', { c: 'b k', renk: 'clin' });
    const yolN = [ [58, 62], [86, 58], [100, 72], [118, 54], [136, 70], [146, 88], [146, 214], [160, 230], [176, 214], [176, 104], [194, 84], [210, 92], [224, 70], [236, 62] ];
    s += S.daire(40, 64, 22, { dolgu: 'paper', renk: 'clin', w: 2.4 });
    s += yol(S, 'M30 60c4 -10 12 -10 14 0s10 10 12 0M30 70c4 10 12 10 14 0s10 -10 12 0', { renk: 'crit', w: 2.4 });
    s += S.cizgi(yolN, { renk: 'clin', w: 12 }) + S.cizgi(yolN, { renk: 'clin-soft', w: 7 });
    s += S.cizgi([ [236, 50], [236, 250] ], { renk: 'clin', w: 14 }) + S.cizgi([ [236, 50], [236, 250] ], { renk: 'clin-soft', w: 9 });
    s += S.akis(yolN.concat([ [236, 62], [236, 250] ]), t, { renk: 'clin', n: 8, r: 2.6, hiz: 0.12 });
    const hw = 1.4 + 2.6 * (1 - k);
    s += S.ok([ [292, 172], [250, 172] ], { renk: 'accent', w: hw }) + S.t(296, 162, 'ADH', { a: 'end', c: 'b k', renk: 'accent' });
    s += S.ok([ [292, 112], [250, 104] ], { renk: 'accent', w: hw }) + S.t(298, 84, ['Aldos-', 'terona'], { a: 'end', c: 'b k', renk: 'accent', lh: 15 });
    s += S.ok([ [136, 82], [116, 104] ], { renk: 'clin', w: 1.4 + 2.4 * (1 - k) }) + S.t(112, 122, 'Glucosa', { a: 'end', c: 'k', renk: 'clin' });
    s += S.t(132, 246, 'Manejo del Na⁺', { a: 'end', c: 'k', renk: 'clin' });
    s += S.t(236, 266, 'conducto colector', { a: 'middle', c: 'k m' });
    return s;
  }
  function terazi(S, t, k) {
    let s = panel(S, 305, 270) + S.t(14, 24, 'Margen de seguridad estrecho', { c: 'b k', renk: 'crit' });
    const kol = (cy, solAd, sagAd, faz) => {
      const a = (3 + 9 * k) * Math.sin(2 * Math.PI * t / 5 + faz) * Math.PI / 180, L = 90, cx = 152;
      const x1 = cx - L * Math.cos(a), y1 = cy - L * Math.sin(a), x2 = cx + L * Math.cos(a), y2 = cy + L * Math.sin(a);
      let q = yol(S, `M${cx - 14} ${cy + 46}L${cx} ${cy}L${cx + 14} ${cy + 46}Z`, { dolgu: 'chip', renk: 'muted', w: 1.6 });
      q += S.cizgi([ [x1, y1], [x2, y2] ], { renk: 'ink', w: 4 });
      [ [x1, y1, solAd], [x2, y2, sagAd] ].forEach(([x, y, ad]) => {
        q += S.cizgi([ [x, y], [x - 18, y + 26] ], { renk: 'muted', w: 1.2 }) + S.cizgi([ [x, y], [x + 18, y + 26] ], { renk: 'muted', w: 1.2 });
        q += yol(S, `M${x - 24} ${y + 26}Q${x} ${y + 40} ${x + 24} ${y + 26}Z`, { dolgu: 'crit-soft', renk: 'crit', w: 1.6 });
        q += S.t(x, y + 58, ad, { a: 'middle', c: 'b k', renk: 'crit' });
      });
      return q;
    };
    s += kol(64, 'Deshidratación', 'Sobrecarga hídrica', 0) + kol(172, 'Hipopotasemia', 'Hiperpotasemia', 1.6);
    s += S.rozet(152.5, 258, 'El uso frecuente de diuréticos lo agrava', { dolgu: 'paper', renk: 'warn', yazi: 'warn' });
    return s;
  }
  function karaciger(S, t, k) {
    let s = panel(S, 305, 270) + S.t(14, 24, 'Masa y flujo hepáticos', { c: 'b k', renk: 'clin' });
    const sc = 1 - 0.25 * k;
    const d = 'M-118 -10C-120 -50 -70 -72 -10 -70C40 -68 90 -52 122 -40C130 -36 126 -28 116 -24C80 -8 40 8 0 24C-30 38 -60 56 -86 50C-110 44 -118 24 -118 -10Z';
    s += `<g transform="translate(150 112) scale(${sc})">` + yol(S, d, { dolgu: 'warn-soft', renk: 'warn', w: 2.6 / sc })
      + yol(S, 'M26 -68C18 -40 14 -10 10 18', { renk: 'warn', w: 1.4 / sc, kesik: true }) + `<ellipse cx="-34" cy="40" rx="9" ry="14" transform="rotate(-20 -34 40)" style="fill:${S.renk('ok-soft')};stroke:${S.renk('ok')};stroke-width:${2 / sc}"/>` + '</g>';
    const wP = 12 - 6 * k, wA = 6 - 3 * k;
    s += S.cizgi([ [132, 210], [132, 150] ], { renk: 'basic', w: wP }) + S.cizgi([ [156, 210], [156, 150] ], { renk: 'crit', w: wA });
    s += S.akis([ [132, 210], [132, 150] ], t, { renk: 'paper', n: 3, r: 2, hiz: 0.4 }) + S.akis([ [156, 210], [156, 150] ], t, { renk: 'paper', n: 3, r: 1.6, hiz: 0.5 });
    s += S.t(122, 226, 'vena porta', { a: 'end', c: 'k', renk: 'basic' }) + S.t(166, 226, 'arteria hepática', { c: 'k', renk: 'crit' });
    const cikis = 1 - 0.45 * k;
    s += S.ok([ [264, 96], [294, 76] ], { renk: 'clin', w: 1.5 + 4 * cikis }) + S.ok([ [264, 124], [294, 146] ], { renk: 'clin', w: 1.5 + 4 * cikis });
    s += S.t(292, 56, 'albúmina', { a: 'end', c: 'k', renk: 'clin' }) + S.t(292, 172, 'biotransformación', { a: 'end', c: 'k', renk: 'clin' });
    s += S.rozet(152.5, 254, 'Colinesterasa plasmática ↓ (varones mayores)', { dolgu: 'paper', renk: 'warn', yazi: 'warn' });
    return s;
  }
  function beslenme(S) {
    let s = panel(S, 305, 270) + S.t(14, 24, 'Riesgo nutricional grave', { c: 'b k', renk: 'crit' });
    const G = [
      { ad: 'IMC (kg/m²)', min: 14, max: 30, esik: 18.5, alt: true, tik: [14, 18.5, 25, 30] },
      { ad: 'Albúmina sérica (g/dL)', min: 1.5, max: 5, esik: 3, alt: true, tik: [2, 3, 4, 5] },
      { ad: 'Pérdida de peso involuntaria en 6 meses (%)', min: 0, max: 20, esik: 10, alt: false, tik: [0, 10, 20] }
    ];
    G.forEach((g, i) => {
      const y = 70 + i * 70, x0 = 20, w = 266, X = (v) => x0 + (v - g.min) / (g.max - g.min) * w;
      s += S.t(x0, y - 12, g.ad, { c: 'b k' });
      s += S.kutu(x0, y, w, 16, { dolgu: 'ok-soft', renk: 'line', r: 4, w: 1 });
      const r1 = g.alt ? x0 : X(g.esik), r2 = g.alt ? X(g.esik) : x0 + w;
      s += S.kutu(r1, y, r2 - r1, 16, { dolgu: 'crit-soft', renk: 'crit', r: 4, w: 1.2 });
      s += S.cizgi([ [X(g.esik), y - 4], [X(g.esik), y + 20] ], { renk: 'crit', w: 2.4 });
      g.tik.forEach((v) => { s += S.t(X(v), y + 34, virg(v, v % 1 ? 1 : 0), { a: 'middle', c: v === g.esik ? 'b k' : 'k m', renk: v === g.esik ? 'crit' : undefined }); });
    });
    s += S.t(152.5, 262, 'Zona roja: umbral del libro superado', { a: 'middle', c: 'k m' });
    return s;
  }
  const RG_METIN = {
    cr: 'El flujo sanguíneo y la masa renales (número de glomérulos, longitud de los túbulos) disminuyen con la edad; la TFG y el aclaramiento de creatinina descienden. Como también disminuyen la masa muscular y la producción de creatinina, la creatinina sérica no cambia, mientras que el nitrógeno ureico en sangre aumenta de forma gradual. Con fármacos y técnicas nefrotóxicos aumenta el riesgo de insuficiencia renal aguda posoperatoria; la eliminación de fármacos disminuye. [[K7 s. 1739–1740]]',
    sivi: 'Se deterioran el manejo del Na⁺ y la capacidad de concentración y dilución; disminuyen la respuesta a la ADH y a la aldosterona y la reabsorción de glucosa. El paciente mayor es propenso tanto a la deshidratación como a la sobrecarga de líquidos, y tanto a la hipopotasemia como a la hiperpotasemia; el uso frecuente de diuréticos lo agrava. [[K7 s. 1739–1740]]',
    gi: 'La masa hepática y el flujo sanguíneo hepático disminuyen con la edad; como la función disminuye en proporción a la masa, se reducen la biotransformación y la producción de albúmina, y la colinesterasa plasmática es baja en los varones mayores. Riesgo nutricional grave según NSQIP/AGS: IMC < 18,5 kg/m², albúmina sérica < 3 g/dL, pérdida de peso involuntaria > 10% en 6 meses. [[K7 s. 1740]]'
  };
  VIZ.kl20a_renal_gi = (el) => SEKIL.sahne(el, {
    baslik: 'Riñón, hígado y riesgo nutricional', ...vbIki(270, 270), hareket: true,
    secenek: { id: 'alan', ad: 'Sistema', liste: [{ d: 'cr', ad: 'Paradoja de la creatinina' }, { d: 'sivi', ad: 'Líquidos y electrolitos' }, { d: 'gi', ad: 'Hígado y nutrición' }] },
    param: [{ id: 'yas', ad: 'Edad', min: 20, max: 90, adim: 1, deger: 75, birim: 'años' }],
    ciz: (S, t, p) => {
      const k = yk(p.yas);
      if (p.alan === 'cr') return iki(S, bobrek(S, t, k), crGrafik(S, p.yas), 270);
      if (p.alan === 'sivi') return iki(S, nefron(S, t, k), terazi(S, t, k), 270);
      return iki(S, karaciger(S, t, k), beslenme(S), 270);
    },
    metin: (p) => RG_METIN[p.alan]
  });

  VIZ.kl20a_kirilganlik_resim = (el) => SEKIL.cizim(el, {
    baslik: 'Evaluación preoperatoria de la fragilidad: fuerza de prensión y velocidad de la marcha',
    giris: 'Observe cómo se miden en el paciente mayor la fuerza de prensión con dinamómetro de mano y la velocidad de la marcha cronometrada. [[K7 s. 1733]]',
    gorunumler: [{
      ad: 'Pruebas de debilidad y de lentitud', resim: '../img/klinik/20a-kirilganlik.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 362, y: 174, ad: 'Esfera del dinamómetro de mano (fuerza de prensión)', metin: 'La debilidad es uno de los cinco criterios de la puntuación de fragilidad de Makary; el dibujo del dinamómetro de mano es un ejemplo del atlas. [[K7 s. 1733]]' },
        { x: 190, y: 326, ad: 'Codo a 90°, sentado', metin: 'En la figura el paciente está sentado con el codo flexionado unos 90°; el libro no describe esta postura de medición, es un dibujo del atlas. En el libro, la debilidad es uno de los criterios de Makary. [[K7 s. 1733]]' },
        { x: 552, y: 576, ad: 'Cinta de inicio del recorrido de marcha', metin: 'La lentitud (marcha lenta) es uno de los criterios de Makary; el recorrido marcado es un dibujo del atlas, y el libro no da la distancia. [[K7 s. 1733]]' },
        { x: 945, y: 576, ad: 'Cinta de meta (lentitud: velocidad de la marcha)', metin: 'Recorrer el trayecto con lentitud constituye el criterio de lentitud en la puntuación de fragilidad; 4–5 puntos indican fragilidad. [[K7 s. 1733]]' },
        { x: 935, y: 213, ad: 'Cronómetro', metin: 'Los cinco criterios son pérdida de peso, debilidad, agotamiento, baja actividad física y lentitud; el cronómetro es un dibujo del atlas. [[K7 s. 1733]]' }
      ]
    }]
  });

  VIZ.kl20a_preoks_resim = (el) => SEKIL.cizim(el, {
    baslik: 'Preoxigenación y cierre de la vía aérea dependiente en el paciente mayor',
    giris: 'Observe la preoxigenación con FiO₂ alta mediante una mascarilla facial hermética y el efecto de la capacidad de cierre en decúbito supino. [[K7 s. 1738]]',
    gorunumler: [{
      ad: 'Preoxigenación en decúbito supino', resim: '../img/klinik/20a-preoksijenasyon.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 712, y: 245, ad: 'Mascarilla facial hermética', metin: 'El libro recomienda una preoxigenación más prolongada antes de la inducción para prevenir la hipoxia en el anciano; el ajuste hermético de la mascarilla es un dibujo del atlas. [[K7 s. 1738]]' },
        { x: 575, y: 224, ad: 'Bolsa reservorio y circuito (FiO₂ alta)', metin: 'El libro incluye el aumento de la concentración inspirada de oxígeno durante la anestesia entre las medidas; la bolsa y el circuito son un dibujo del atlas. [[K7 s. 1738]]' },
        { x: 335, y: 165, ad: 'Máquina de anestesia (PEEP)', metin: 'La presión positiva al final de la espiración (PEEP) se incluye entre las medidas para prevenir la hipoxia perioperatoria en el anciano. [[K7 s. 1738]]' },
        { x: 212, y: 540, ad: 'Pulsioxímetro', metin: 'Los cambios de la capacidad de cierre y de la CRF reducen la presión arterial de oxígeno de forma variable; por eso tiene sentido la monitorización de la SpO₂ (la monitorización es un comentario del atlas). [[K7 s. 1738]]' },
        { x: 545, y: 360, ad: 'Regiones pulmonares dependientes', metin: 'En decúbito supino, a los 45 años la capacidad de cierre supera la CRF; algunas vías aéreas se cierran durante una parte de la respiración corriente normal y se produce un desajuste ventilación–perfusión. El énfasis en la región dependiente es un dibujo del atlas. [[K7 s. 1738]]' },
        { x: 385, y: 355, ad: 'Decúbito supino', metin: 'La capacidad de cierre supera la CRF a los 45 años en decúbito supino y a los 65 años en sedestación. [[K7 s. 1738]]' }
      ]
    }]
  });

  VIZ.kl20a_eko_resim = (el) => SEKIL.cizim(el, {
    baslik: 'Ventana apical de cuatro cámaras de la ETT y volúmenes de muestra del Doppler diastólico',
    giris: 'Haga clic en los puntos para ver los lugares de muestreo del flujo transmitral (E/A) y del Doppler tisular del anillo lateral (E′) en un ventrículo izquierdo engrosado. [[K7 s. 1736–1737]]',
    gorunumler: [{
      ad: 'Corte apical de la ETT', resim: '../img/klinik/20a-eko.webp', en: 1024, boy: 687, kirp: [266, 57, 488, 421],
      noktalar: [
        { x: 570, y: 182, ad: '1. Sonda (ventana apical)', metin: 'El libro da las mediciones Doppler (Figura 43–2); la ventana apical y la posición de la sonda son un dibujo del atlas. [[K7 s. 1737]]' },
        { x: 535, y: 290, ad: '2. Ventrículo izquierdo (pared engrosada)', metin: 'En la disfunción diastólica el ventrículo no puede relajarse, su distensibilidad disminuye y las presiones de llenado aumentan; el grosor de la pared es un dibujo del atlas. [[K7 s. 1736]]' },
        { x: 462, y: 240, ad: '3. Aurícula izquierda', metin: 'En la disfunción diastólica, la contribución auricular al llenado ventricular es aún más importante; el agrandamiento auricular predispone a la fibrilación y al aleteo auriculares. [[K7 s. 1737]]' },
        { x: 495, y: 258, ad: '4. Extremos de las valvas mitrales (Doppler PW E/A)', metin: 'La velocidad pico E del flujo diastólico transmitral (Figura 43–2A: 90,9 cm/s) se mide aquí; la posición del volumen de muestra es un dibujo del atlas. [[K7 s. 1737]]' },
        { x: 497, y: 232, ad: '5. Anillo mitral lateral (Doppler tisular E′)', metin: 'La velocidad del anillo mitral lateral se mide con Doppler tisular (E′ 6,95 cm/s); una E/E′ > 15 indica una presión telediastólica del ventrículo izquierdo elevada y < 8 una función diastólica normal. [[K7 s. 1736–1737]]' },
        { x: 650, y: 410, ad: '6. Decúbito lateral izquierdo', metin: 'El decúbito lateral izquierdo es la postura habitual para la ETT; el libro no la describe, es un dibujo del atlas. Los valores Doppler del libro están en la Figura 43–2. [[K7 s. 1737]]' }
      ]
    }]
  });
})();
