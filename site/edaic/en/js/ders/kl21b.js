(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak çizim yardımcıları ---------- */
  const P = (S, d, o = {}) => `<path d="${d}" style="fill:${S.renk(o.f || 'none')};stroke:${S.renk(o.s || 'ink')};stroke-width:${o.w ?? 1.6};opacity:${o.o ?? 1};stroke-linejoin:round;stroke-linecap:round${o.k ? ';stroke-dasharray:' + o.k : ''}"/>`;
  const R = (S, x, y, w, h, o = {}) => `<rect x="${S.f(x)}" y="${S.f(y)}" width="${S.f(w)}" height="${S.f(h)}" rx="${o.r ?? 4}" style="fill:${S.renk(o.f || 'paper')};stroke:${S.renk(o.s || 'ink')};stroke-width:${o.w ?? 1.4};opacity:${o.o ?? 1}${o.k ? ';stroke-dasharray:' + o.k : ''}"/>`;
  const E = (S, cx, cy, rx, ry, o = {}) => `<ellipse cx="${S.f(cx)}" cy="${S.f(cy)}" rx="${S.f(rx)}" ry="${S.f(ry)}" style="fill:${S.renk(o.f || 'paper')};stroke:${S.renk(o.s || 'ink')};stroke-width:${o.w ?? 1.4};opacity:${o.o ?? 1}${o.k ? ';stroke-dasharray:' + o.k : ''}"/>`;
  const G = (ic, o = {}) => `<g${o.tr ? ` transform="${o.tr}"` : ''}${o.o != null ? ` style="opacity:${o.o}"` : ''}>${ic}</g>`;
  const yol = (pts) => 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
  /* damar/tüp: iki kenarlı boru */
  const tup = (S, d, renk, w) => P(S, d, { s: renk, w }) + P(S, d, { s: renk + '-soft', w: Math.max(1, w - 4) });
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const faz = (t, T) => (t > 0 && t % T === 0 ? T - 0.01 : t % T);
  const gs = (u, m, s) => Math.exp(-0.5 * ((u - m) / s) ** 2);
  const etiket = (S, x, y, s, renk) => S.rozet(x, y, s, { w: s.replace(/<[^>]+>/g, '').length * (S.dar ? 8.6 : 7.4) + 16, dolgu: renk + '-soft', renk });

  /* dalga biçimleri (tau saniye) */
  const ekg = (tau, per = 0.85) => { const u = ((tau % per) + per) % per / per; return 0.12 * gs(u, 0.12, 0.03) - 0.12 * gs(u, 0.235, 0.012) + gs(u, 0.26, 0.012) - 0.28 * gs(u, 0.285, 0.012) + 0.25 * gs(u, 0.5, 0.05); };
  const vf = (tau) => 0.45 * Math.sin(2 * Math.PI * 4.3 * tau) + 0.28 * Math.sin(2 * Math.PI * 6.1 * tau + 1) + 0.15 * Math.sin(2 * Math.PI * 2.7 * tau);
  const AF_VURU = [0.2, 0.75, 1.15, 1.95, 2.4, 3.3, 3.7];
  const af = (tau) => { const u = ((tau % 4) + 4) % 4; let v = 0.07 * Math.sin(2 * Math.PI * 7 * tau) + 0.05 * Math.sin(2 * Math.PI * 11.3 * tau); AF_VURU.forEach((b) => { v += gs(u, b, 0.012) - 0.25 * gs(u, b + 0.025, 0.012); }); return v; };
  const arter = (tau, per = 0.85) => { const u = ((tau % per) + per) % per / per; let v; if (u < 0.12) v = Math.sin((Math.PI / 2) * u / 0.12); else if (u < 0.34) v = 1 - 0.42 * (u - 0.12) / 0.22; else v = 0.58 * (1 - (u - 0.34) / 0.66) ** 1.3 + 0.06 * gs(u, 0.4, 0.03); return v; };
  const kapno = (tau, per = 4) => { const u = ((tau % per) + per) % per / per; if (u < 0.45) return 0; if (u < 0.52) return 0.9 * (u - 0.45) / 0.07; if (u < 0.92) return 0.9 + 0.1 * (u - 0.52) / 0.4; if (u < 0.97) return 1 - (u - 0.92) / 0.05; return 0; };
  /* kayan monitör izi: fn(tau) → değer; taban: 0..1 alttan, değilse -1..1 ortadan */
  function iz(S, x, y, w, h, t, fn, o = {}) {
    const n = 90, v = o.v || 70, pts = [];
    for (let i = 0; i <= n; i++) {
      const xx = x + (w * i) / n, tau = t - (w - (w * i) / n) / v, val = fn(tau);
      pts.push([xx, o.taban ? y + h - 4 - cl(val, -0.1, 1.1) * (h - 8) : y + h / 2 - cl(val, -1.2, 1.2) * (h / 2 - 4)]);
    }
    return S.cizgi(pts, { renk: o.renk || 'ok', w: o.w || 1.8 });
  }
  function monitor(S, x, y, w, h, t, izler) {
    let s = R(S, x, y, w, h, { f: 'paper', s: 'line', r: 8, w: 1.6 });
    const sh = (h - 12) / izler.length;
    izler.forEach((z, k) => {
      const yy = y + 6 + k * sh;
      s += P(S, `M${x + 8} ${yy + sh}H${x + w - 8}`, { s: 'line', w: 0.8 });
      s += iz(S, x + 8, yy + 18, w - 16, sh - 22, t, z.fn, { renk: z.renk, taban: z.taban, v: z.v });
      s += S.t(x + 12, yy + 14, z.ad, { c: 'k b', renk: z.renk });
    });
    return s;
  }

  /* =====================================================================
     1) Uzak işlem odası: üç risk kategorisi + ASA Closed Claims
     ===================================================================== */
  const ST_SEC = {
    genel: {
      ad: 'Overview',
      metin: 'NORA units are often built without anaesthesia services in mind, so the working space is cramped and access to the patient is limited; these settings remote from the operating theatre require planning in advance, and the standard of care is the same as in the theatre. In the ASA Closed Claims database, NORA claims involve more severe injuries. Monitored anaesthesia care was the primary technique in more than half of these claims. Many claims arose from inadequate oxygenation or ventilation during endoscopy. [[K7 s. 1772–1773]]'
    },
    hasta: {
      ad: 'Patient',
      metin: 'Patient factors are comorbidities, airway assessment, fasting status and monitoring; NORA patients are often among the sickest inpatients. [[K7 s. 1772–1773]]'
    },
    ortam: {
      ad: 'Environment',
      metin: 'Environmental issues are anaesthesia equipment, emergency equipment, and magnetic field and radiation hazards. The ASA guideline requires an oxygen source with backup, suction, scavenging of waste gases, adequate monitoring, safe electrical sockets, battery-backed lighting, a resuscitation trolley with defibrillator, and two-way communication. [[K7 s. 1772–1773]]'
    },
    islem: {
      ad: 'Procedure',
      metin: 'Procedure-related characteristics are duration, level of discomfort, patient position and surgical support; the team performing the procedure often does not know what safe anaesthesia requires (“just give a little propofol”) and does not know how to help when difficulties arise. [[K7 s. 1772–1773]]'
    }
  };
  function odaCiz(S, t, sel, ox, oy, k) {
    const M = (x, y) => [ox + k * x, oy + k * y];
    const op = (c) => (sel === 'genel' || sel === c ? 1 : 0.25);
    /* zemin + duvarlar (kapı solda altta) */
    let zem = R(S, 0, 0, 450, 300, { f: 'paper', s: 'none', r: 2 })
      + R(S, 6, 6, 142, 182, { f: 'none', s: 'muted', w: 1.2, k: '5 4', r: 6 })
      + P(S, 'M0 232V0H450V300H0V286', { s: 'ink', w: 6 })
      + P(S, 'M0 286L50 286', { s: 'muted', w: 2 }) + P(S, 'M50 286A54 54 0 0 0 0 232', { s: 'muted', w: 1, k: '4 3' });
    /* ortam: cihaz ve altyapı */
    let ort = '';
    ort += R(S, 14, 14, 66, 88, { f: 'line', s: 'ink', r: 6 }) + R(S, 20, 20, 14, 26, { f: 'warn-soft', s: 'warn', r: 3 })
      + R(S, 38, 20, 36, 22, { f: 'paper', s: 'ink', r: 3 }) + E(S, 56, 72, 13, 13, { f: 'basic-soft', s: 'basic' })
      + P(S, 'M50 72h12M56 66v12', { s: 'basic', w: 1.2 });
    ort += tup(S, 'M80 46 C122 46 118 140 152 146', 'muted', 7) + tup(S, 'M80 60 C114 60 108 152 152 157', 'muted', 7);
    ort += R(S, 98, 2, 10, 8, { f: 'ok', s: 'ok', r: 2 }) + E(S, 104, 28, 9, 9, { f: 'ok-soft', s: 'ok' }) + R(S, 101, 15, 6, 6, { f: 'ok', s: 'ok', r: 1 });
    ort += R(S, 122, 6, 16, 22, { f: 'paper', s: 'ink', r: 4 }) + R(S, 123, 18, 14, 9, { f: 'clin-soft', s: 'none', r: 2 });
    ort += P(S, 'M30 102 C30 118 12 120 3 120', { s: 'muted', w: 3, k: '3 3' });
    ort += R(S, 2, 144, 7, 14, { f: 'paper', s: 'ink', r: 1 }) + R(S, 2, 168, 7, 14, { f: 'paper', s: 'ink', r: 1 });
    ort += E(S, 236, 152, 30, 30, { f: 'warn-soft', s: 'warn', o: 0.55, k: '3 3' }) + E(S, 236, 152, 10, 10, { f: 'paper', s: 'warn' });
    ort += R(S, 292, 2, 22, 10, { f: 'paper', s: 'ink', r: 2 }) + R(S, 294, 4, 12, 6, { f: 'ok', s: 'none', r: 1 });
    ort += R(S, 12, 196, 58, 32, { f: 'crit-soft', s: 'crit', r: 4 }) + P(S, 'M12 207H70M12 218H70', { s: 'crit', w: 1 })
      + R(S, 22, 186, 26, 16, { f: 'paper', s: 'ink', r: 3 }) + P(S, 'M26 195l4 0 2-5 3 9 2-4 6 0', { s: 'ok', w: 1.2 });
    ort += R(S, 86, 292, 18, 8, { f: 'paper', s: 'ink', r: 2 }) + P(S, 'M89 296q6-6 12 0', { s: 'ink', w: 1.4 });
    /* radyasyon: C-kol tüpünden yayılan alan */
    ort += E(S, 310, 152, 70, 62, { f: 'warn-soft', s: 'warn', o: 0.35 + 0.15 * Math.sin(t * 3), k: '6 4' });
    /* işlem: C-kol, görüntü kulesi, işlem ekibi alanı, saat */
    let isl = R(S, 250, 196, 192, 98, { f: 'clin-soft', s: 'clin', o: 0.45, k: '6 4', r: 8 });
    isl += R(S, 284, 206, 52, 64, { f: 'line', s: 'ink', r: 6 })
      + P(S, 'M298 206L298 116 Q298 100 310 100 Q322 100 322 116 L322 206', { f: 'paper', s: 'ink', w: 2 })
      + E(S, 310, 116, 16, 16, { f: 'line', s: 'ink' }) + E(S, 310, 116, 9, 9, { f: 'paper', s: 'muted' });
    isl += R(S, 382, 30, 58, 76, { f: 'line', s: 'ink', r: 5 }) + R(S, 387, 36, 48, 28, { f: 'paper', s: 'ink', r: 2 }) + R(S, 387, 70, 48, 28, { f: 'paper', s: 'ink', r: 2 })
      + P(S, 'M392 50q8-10 16 0t16 0', { s: 'clin', w: 1.4 }) + E(S, 411, 84, 8, 8, { f: 'clin-soft', s: 'clin' });
    const a = t * 0.8;
    isl += E(S, 428, 150, 14, 14, { f: 'paper', s: 'clin', w: 2 }) + P(S, `M428 150L${(428 + 10 * Math.sin(a)).toFixed(1)} ${(150 - 10 * Math.cos(a)).toFixed(1)}`, { s: 'clin', w: 2 }) + P(S, 'M428 150L428 142', { s: 'clin', w: 2.4 });
    /* hasta: masa, örtü, hava yolu, monitör */
    let has = R(S, 150, 128, 210, 48, { f: 'line', s: 'muted', r: 6 }) + R(S, 176, 131, 180, 42, { f: 'basic-soft', s: 'basic', r: 5 })
      + E(S, 163, 152, 10, 15, { f: 'paper', s: 'muted' });
    const pul = 0.5 + 0.5 * Math.sin(t * 2.2);
    has += E(S, 163, 152, 14 + 5 * pul, 19 + 5 * pul, { f: 'none', s: 'basic', o: 0.6, w: 1.4 });
    has += R(S, 96, 196, 58, 40, { f: 'paper', s: 'ink', r: 4 }) + P(S, 'M125 236V262M112 262h26', { s: 'ink', w: 1.6 })
      + iz(S, 100, 199, 50, 18, t, (u) => ekg(u), { renk: 'ok', w: 1.3, v: 40 }) + iz(S, 100, 215, 50, 18, t, (u) => arter(u), { renk: 'basic', w: 1.3, v: 40, taban: true });
    let g = zem + G(ort, { o: op('ortam') }) + G(isl, { o: op('islem') }) + G(has, { o: op('hasta') });
    let s = G(g, { tr: `translate(${ox} ${oy}) scale(${k})` });
    /* etiketler (ölçeksiz) */
    const L = (x, y, yazi, c) => { const m = M(x, y); return etiket(S, m[0], m[1], yazi, c); };
    if (sel === 'genel') {
      s += L(255, 152, 'Patient', 'basic') + L(48, 118, 'Environment', 'warn') + L(345, 262, 'Procedure', 'clin');
      const m = M(78, 176); s += S.t(m[0], m[1], 'narrow field', { a: 'middle', c: 'k m' });
    } else if (sel === 'hasta') {
      s += L(268, 152, 'Comorbidity', 'basic') + L(163, 112, 'Airway', 'basic') + L(268, 196, 'Fasting status', 'basic') + L(125, 280, 'Monitoring', 'basic');
    } else if (sel === 'ortam') {
      s += L(80, 105, 'Anaesthetic machine', 'warn') + L(166, 34, 'O₂ + backup · suction', 'warn') + L(111, 241, 'Resuscitation trolley + defib.', 'warn')
        + L(248, 153, 'Light + battery', 'warn') + L(379, 103, 'Radiation', 'warn') + L(150, 284, 'Communication', 'warn');
    } else {
      s += L(400, 218, 'Duration', 'clin') + L(310, 82, 'Discomfort', 'clin') + L(290, 170, 'Position', 'clin') + L(339, 284, 'Surgical support', 'clin');
    }
    return s;
  }
  function claims(S, dar) {
    let s = '';
    if (!dar) {
      s += S.t(10, 120, 'ASA Closed Claims', { c: 'b k' }) + S.t(10, 142, 'Injury severity', { c: 'k m' })
        + S.t(10, 162, 'AH', { c: 'k' }) + R(S, 50, 151, 48, 13, { f: 'basic-soft', s: 'basic', r: 3 })
        + S.t(10, 182, 'NORA', { c: 'k b', renk: 'crit' }) + R(S, 50, 171, 96, 13, { f: 'crit-soft', s: 'crit', r: 3 });
      s += S.daire(34, 226, 20, { dolgu: 'none', renk: 'line', w: 8 })
        + P(S, 'M34 206 A20 20 0 1 1 27.8 245', { s: 'crit', w: 8 }) + S.t(34, 231, '>½', { a: 'middle', c: 'k b' })
        + S.t(64, 222, 'MAC', { c: 'b k' }) + S.t(64, 240, 'of claims', { c: 'k m' });
      s += R(S, 10, 262, 46, 38, { f: 'paper', s: 'line', r: 4 }) + P(S, 'M14 272 q4-6 8 0 t8 2 t8 8 t8 10', { s: 'crit', w: 1.6 })
        + S.t(64, 278, 'Endoscopy:', { c: 'k b' }) + S.t(64, 296, 'O₂/vent. ↓', { c: 'k', renk: 'crit' });
    } else {
      s += S.t(10, 330, 'ASA Closed Claims · injury severity', { c: 'b k' })
        + S.t(10, 356, 'AH', { c: 'k' }) + R(S, 66, 345, 70, 14, { f: 'basic-soft', s: 'basic', r: 3 })
        + S.t(10, 380, 'NORA', { c: 'k b', renk: 'crit' }) + R(S, 66, 369, 150, 14, { f: 'crit-soft', s: 'crit', r: 3 });
      s += S.daire(32, 414, 18, { dolgu: 'none', renk: 'line', w: 7 }) + P(S, 'M32 396 A18 18 0 1 1 26.4 431.1', { s: 'crit', w: 7 })
        + S.t(32, 419, '>½', { a: 'middle', c: 'k b' }) + S.t(58, 410, 'MAC', { c: 'b k' }) + S.t(58, 428, 'of claims', { c: 'k m' });
      s += R(S, 196, 396, 40, 34, { f: 'paper', s: 'line', r: 4 }) + P(S, 'M200 406 q4-6 7 0 t7 2 t7 8 t7 10', { s: 'crit', w: 1.6 })
        + S.t(244, 410, 'Endoscopy:', { c: 'k b' }) + S.t(244, 428, 'O₂/vent. ↓', { c: 'k', renk: 'crit' });
    }
    return s;
  }
  VIZ.kl21b_standart = (el) => SEKIL.sahne(el, {
    baslik: 'Remote procedure room: three risk categories', vb: [640, 322], vbDar: [380, 444], hareket: true, sure: 12,
    secenek: { id: 'k', ad: 'Focus', liste: Object.keys(ST_SEC).map((d) => ({ d, ad: ST_SEC[d].ad })) },
    ciz: (S, t, p) => {
      const dar = S.dar;
      let s = '';
      if (!dar) {
        s += R(S, 10, 16, 140, 68, { f: 'accent-soft', s: 'accent', r: 8 }) + S.t(80, 36, 'Operating theatre', { a: 'middle', c: 'b k' })
          + R(S, 46, 52, 68, 16, { f: 'paper', s: 'muted', r: 4 }) + E(S, 80, 60, 13, 13, { f: 'warn-soft', s: 'warn', o: 0.6 });
        const kor = [ [150, 50], [165, 50], [165, 276], [180, 276] ];
        s += S.cizgi(kor, { renk: 'line', w: 12 }) + S.akis(kor, t, { renk: 'accent', n: 3, hiz: 0.08, r: 4 });
        s += claims(S, false) + odaCiz(S, t, p.k, 180, 14, 1);
      } else {
        s += R(S, 10, 6, 140, 50, { f: 'accent-soft', s: 'accent', r: 8 }) + S.t(80, 27, 'Operating theatre', { a: 'middle', c: 'b k' })
          + R(S, 52, 34, 56, 12, { f: 'paper', s: 'muted', r: 3 });
        const kor = [ [150, 30], [180, 30], [180, 62], [16, 62], [16, 272], [30, 272] ];
        s += S.cizgi(kor, { renk: 'line', w: 10 }) + S.akis(kor, t, { renk: 'accent', n: 3, hiz: 0.06, r: 3.5 });
        s += odaCiz(S, t, p.k, 30, 76, 0.76) + claims(S, true);
      }
      return s;
    },
    metin: (p) => ST_SEC[p.k].metin
  });

  /* =====================================================================
     2) Sedasyon derinliği sürekliliği (Tablo 44–10) + kurtarma
     ===================================================================== */
  const SED = [
    { d: 'min', ad: 'Minimal', kisa: 'Minimal', col: 'ok', ya: 0, yaAd: 'Normal response', hy: 1, hyAd: ['Unaffected'], vA: 1, vP: 4, vAd: ['Unaffected'], kA: 1, kAd: ['Unaffected'],
      metin: 'In minimal sedation the patient responds normally to verbal stimulation; airway, spontaneous ventilation and cardiovascular function are unaffected. [[K7 s. 1774]]' },
    { d: 'orta', ad: 'Moderate', kisa: 'Moderate', col: 'basic', ya: 1, yaAd: 'Purposeful response', hy: 0.9, hyAd: ['Intervention', 'not required'], vA: 0.9, vP: 4.4, vAd: ['Adequate'], kA: 1, kAd: ['Usually', 'preserved'],
      metin: 'In moderate sedation there is a purposeful response to verbal or tactile stimulation; no airway intervention is needed, spontaneous ventilation is adequate and cardiovascular function is usually maintained. Non-anaesthesia practitioners give sedation in about 40% of procedures in the USA. [[K7 s. 1773–1774]]' },
    { d: 'derin', ad: 'Deep', kisa: 'Deep', col: 'warn', ya: 2, yaAd: 'Delayed purposeful response', hy: 0.45, hyAd: ['Intervention', 'may be needed'], vA: 0.55, vP: 6, vAd: ['Inadequate', 'possible'], kA: 0.95, kAd: ['Usually', 'preserved'],
      metin: 'In deep sedation a purposeful response is obtained only after repeated or painful stimulation; airway intervention may be required and spontaneous ventilation may be inadequate. If light/moderate sedation progresses to this level unintentionally, the practitioner must be able to rescue the patient. [[K7 s. 1774]]' },
    { d: 'ga', ad: 'General anaesthesia', kisa: 'GA', col: 'crit', ya: 3, yaAd: 'Not rousable', hy: 0.12, hyAd: ['Often', 'intervention required'], vA: 0.28, vP: 8, vAd: ['Often', 'inadequate'], kA: 0.68, kAd: ['May be impaired'],
      metin: 'In general anaesthesia the patient cannot be roused even by painful stimulation; the airway often requires intervention, spontaneous ventilation is frequently inadequate and cardiovascular function may be impaired. Policies must ensure timely arrival of an anaesthesia team able to rescue the airway. [[K7 s. 1774]]' }
  ];
  function uyaranIkon(S, x, y, k, renk) {
    if (k === 0) return P(S, `M${x - 6} ${y - 6}q6 6 0 12M${x} ${y - 10}q10 10 0 20M${x + 6} ${y - 14}q14 14 0 28`, { s: renk, w: 1.8 });
    if (k === 1) return E(S, x, y, 4, 4, { f: renk, s: renk }) + E(S, x, y, 9, 9, { f: 'none', s: renk }) + E(S, x, y, 14, 14, { f: 'none', s: renk, o: 0.5 });
    if (k === 2) return P(S, `M${x + 3} ${y - 14}L${x - 6} ${y + 1}L${x + 1} ${y + 1}L${x - 3} ${y + 14}L${x + 8} ${y - 3}L${x + 1} ${y - 3}Z`, { f: renk + '-soft', s: renk, w: 1.6 });
    return E(S, x, y, 11, 11, { f: 'none', s: renk, w: 2 }) + P(S, `M${x - 8} ${y + 8}L${x + 8} ${y - 8}`, { s: renk, w: 2 });
  }
  const UY_AD = ['Voice', 'Voice/touch', 'Repeated/painful stimulation', 'No response to pain'];
  function sedPanel(S, i, a, x, y, w, h, t) {
    let s = R(S, x, y, w, h, { f: 'paper', s: 'line', r: 10 });
    const cx = x + w / 2;
    const durum = (sat) => S.t(cx, y + h - (sat.length === 2 ? 26 : 10), sat, { a: 'middle', c: 'k b', renk: a.col, lh: 16 });
    if (i === 0) {
      s += S.t(x + 10, y + 20, 'Response', { c: 'b k' });
      const ys = (h - 34) / 4;
      UY_AD.forEach((ad, k) => {
        const on = k === a.ya, yy = y + 32 + ys * k + ys / 2 - 4;
        s += G(uyaranIkon(S, x + 24, yy, k, on ? a.col : 'muted') + S.t(x + 44, yy + 5, ad, { c: on ? 'k b' : 'k m', renk: on ? a.col : undefined }), { o: on ? 1 : 0.55 });
      });
      return s;
    }
    if (i === 1) {
      s += S.t(x + 10, y + 20, 'Airway', { c: 'b k' });
      const cy = y + 26 + (h - 78) / 2 + 6, sol = 0.04 * Math.sin(t * (2 * Math.PI) / a.vP);
      s += E(S, cx, cy, 52, 40, { f: 'clin-soft', s: 'clin', w: 1.6 }) + E(S, cx, cy + 30, 26, 8, { f: 'clin', s: 'clin', o: 0.25 })
        + E(S, cx, cy - 2, 30, Math.max(1.2, 24 * (a.hy + sol)), { f: 'paper', s: 'ink', w: 1.6 });
      return s + durum(a.hyAd);
    }
    const ekX = x + 10, ekY = y + 30, ekW = w - 20, ekH = h - 84;
    s += R(S, ekX, ekY, ekW, ekH, { f: 'none', s: 'line', r: 4, w: 1 });
    if (i === 2) {
      s += S.t(x + 10, y + 20, 'Ventilation', { c: 'b k' });
      s += iz(S, ekX + 2, ekY + 2, ekW - 4, ekH - 4, t, (u) => a.vA * kapno(u, a.vP), { renk: 'basic', taban: true, v: 30 });
      s += S.t(x + w - 10, y + 20, 'CO₂', { a: 'end', c: 'k m' });
      return s + durum(a.vAd);
    }
    s += S.t(x + 10, y + 20, 'Circulation', { c: 'b k' });
    s += iz(S, ekX + 2, ekY + 2, ekW - 4, ekH - 4, t, (u) => 0.08 + a.kA * 0.9 * arter(u), { renk: 'crit', taban: true, v: 55 });
    s += S.t(x + w - 10, y + 20, 'Arterial', { a: 'end', c: 'k m' });
    return s + durum(a.kAd);
  }
  function kurtarIkon(S, k, x, y, renk) {
    if (k === 0) return R(S, x - 14, y - 5, 30, 10, { f: renk + '-soft', s: renk, r: 2 }) + P(S, `M${x - 14} ${y}H${x - 24}M${x - 24} ${y - 6}V${y + 6}M${x + 16} ${y}H${x + 28}`, { s: renk, w: 1.6 });
    if (k === 1) return E(S, x - 8, y, 15, 10, { f: renk + '-soft', s: renk }) + R(S, x + 7, y - 4, 7, 8, { f: 'paper', s: renk, r: 1 }) + P(S, `M${x + 14} ${y - 9}L${x + 26} ${y - 13}L${x + 26} ${y + 13}L${x + 14} ${y + 9}Z`, { f: 'paper', s: renk });
    if (k === 2) return R(S, x - 14, y - 12, 6, 24, { f: renk + '-soft', s: renk, r: 2 }) + P(S, `M${x - 8} ${y - 4}H${x + 2}Q${x + 20} ${y - 4} ${x + 20} ${y + 14}`, { s: renk, w: 6 }) + P(S, `M${x - 8} ${y - 4}H${x + 2}Q${x + 20} ${y - 4} ${x + 20} ${y + 14}`, { s: 'paper', w: 2 });
    return E(S, x, y, 13, 13, { f: renk + '-soft', s: renk }) + P(S, `M${x} ${y}V${y - 8}M${x} ${y}L${x + 6} ${y + 4}`, { s: renk, w: 1.8 }) + P(S, `M${x + 16} ${y - 10}l8 -4M${x + 17} ${y}h9`, { s: renk, w: 1.6 });
  }
  const KUR_AD = [ ['Reversal', '(BZD, opioid)'], ['Bag–mask'], ['Airway', 'adjunct'], ['Anaesthesia', 'team']];
  VIZ.kl21b_sedasyon = (el) => SEKIL.sahne(el, {
    baslik: 'Depth-of-sedation continuum', vb: [640, 362], vbDar: [380, 604], hareket: true, sure: 24,
    secenek: { id: 'd', ad: 'Level', liste: SED.map((a) => ({ d: a.d, ad: a.ad })) },
    ciz: (S, t, p) => {
      const dar = S.dar, W = S.w, i = SED.findIndex((a) => a.d === p.d), a = SED[i];
      let s = '';
      const bx = 10, bw = (W - 20) / 4, by = 30, bh = 34;
      /* hedef aralığı (anestezi dışı uygulayıcı) */
      s += P(S, `M${bx + 4} 24V18H${bx + 2 * bw - 4}V24`, { s: 'muted', w: 1.4 }) + S.t(bx + bw, 13, dar ? 'Non-anaesthesia practitioner' : 'Goal of the non-anaesthesia practitioner', { a: 'middle', c: 'k m' });
      SED.forEach((b, k) => {
        const x = bx + k * bw, on = k === i;
        s += P(S, `M${x} ${by}H${x + bw - 9}L${x + bw} ${by + bh / 2}L${x + bw - 9} ${by + bh}H${x}L${x + (k ? 9 : 0)} ${by + bh / 2}Z`, { f: b.col + '-soft', s: on ? b.col : 'line', w: on ? 2.6 : 1.2 });
        s += S.t(x + bw / 2 + 2, by + 22, dar ? b.kisa : b.ad, { a: 'middle', c: on ? 'b k' : 'k', renk: on ? b.col : undefined });
      });
      if (i >= 2) {
        const x1 = bx + i * bw + bw / 2, x0 = bx + bw * 1.5, yy = by + bh + 4;
        s += S.ok([ [x1, yy], [x1, yy + 12], [x0, yy + 12], [x0, yy + 2] ], { renk: 'crit', w: 2 });
        s += S.t((x0 + x1) / 2, yy + 28, 'rescue', { a: 'middle', c: 'k b', renk: 'crit' });
      }
      const pw = dar ? (W - 30) / 2 : (W - 50) / 4, ph = dar ? 156 : 172, py0 = dar ? 104 : 104;
      for (let k = 0; k < 4; k++) {
        const x = dar ? 10 + (k % 2) * (pw + 10) : 10 + k * (pw + 10), y = dar ? py0 + Math.floor(k / 2) * (ph + 10) : py0;
        s += sedPanel(S, k, a, x, y, pw, ph, t);
      }
      const ky = dar ? py0 + 2 * (ph + 10) + 4 : py0 + ph + 12, kw = dar ? (W - 20) / 2 : (W - 20) / 4, kh = dar ? 64 : 66;
      const kOn = i >= 2;
      for (let k = 0; k < 4; k++) {
        const x = 10 + (dar ? (k % 2) : k) * kw, y = ky + (dar ? Math.floor(k / 2) * kh : 0), renk = kOn ? 'crit' : 'muted';
        s += G(R(S, x + 2, y, kw - 4, kh - 6, { f: kOn ? 'crit-soft' : 'paper', s: kOn ? 'crit' : 'line', r: 8, o: kOn ? 0.5 : 1 })
          + G(kurtarIkon(S, k, 0, 0, renk), { tr: `translate(${x+28} ${y+(kh-6)/2}) scale(0.78)` })
          + S.t(x + 58, y + (KUR_AD[k].length === 2 ? 25 : 34), KUR_AD[k], { c: 'k b', renk: kOn ? 'crit' : undefined, lh: 16 }), { o: kOn ? 1 : 0.6 });
      }
      return s;
    },
    metin: (p) => SED.find((a) => a.d === p.d).metin
  });

  /* =====================================================================
     3) NORA birimlerine özgü mekanizmalar + monitör
     ===================================================================== */
  /* kalp: önden dört odacıklı şematik kesit (yerel 0..260 × 0..240) */
  function kalp(S, o = {}) {
    const HO = 'M78 62 C48 70 36 120 52 158 C70 198 128 226 176 214 C214 204 230 160 218 118 C208 82 182 60 150 58 C126 50 98 54 78 62 Z';
    let s = '';
    const pe = o.perf || 0, sc = 1.05 + 0.1 * pe;
    s += G(P(S, HO, { f: pe > 0 ? 'warn-soft' : 'paper', s: 'muted', w: 1.4 / sc, k: '5 3' }), { tr: `translate(${135 * (1 - sc)} ${136 * (1 - sc)}) scale(${sc})` });
    s += tup(S, 'M73 0 L74 70', 'basic', 15) + tup(S, 'M34 240 L46 184 L62 130', 'basic', 16);
    s += tup(S, 'M148 126 C134 90 122 50 116 0', 'crit', 17);
    s += P(S, HO, { f: o.flas ? 'warn-soft' : 'crit-soft', s: o.flas ? 'warn' : 'crit', w: 2 });
    s += P(S, 'M62 78 C50 96 52 124 70 132 C92 140 112 126 112 104 C112 82 92 68 76 70 Z', { f: 'basic-soft', s: 'basic', w: 1.4 });
    s += P(S, 'M66 146 C78 180 112 204 150 206 L140 142 C118 138 90 140 66 146 Z', { f: 'basic-soft', s: 'basic', w: 1.4 });
    s += P(S, 'M128 74 C124 96 140 108 166 108 C192 108 204 94 200 78 C194 64 170 62 150 64 C140 66 130 68 128 74 Z', { f: 'paper', s: 'crit', w: 1.4 });
    s += P(S, 'M130 72 C116 64 116 50 128 48 C140 48 143 60 138 70 Z', { f: o.laa ? 'accent-soft' : 'paper', s: o.laa ? 'accent' : 'crit', w: 1.4 });
    s += P(S, 'M152 140 L160 204 C188 202 210 180 212 152 C214 132 198 118 176 118 C164 120 154 128 152 140 Z', { f: 'paper', s: 'crit', w: 1.4 });
    s += P(S, 'M70 138 L104 136M156 116 L190 114', { s: 'ink', w: 2.2 });
    return s;
  }
  const kalpEt = (S) => S.t(70, 104, 'RA', { a: 'middle', c: 'k m' }) + S.t(102, 176, 'RV', { a: 'middle', c: 'k m' }) + S.t(168, 92, 'LA', { a: 'middle', c: 'k m' }) + S.t(184, 166, 'LV', { a: 'middle', c: 'k m' });
  const BIRIM = {
    gi: {
      ad: 'GI endoscopy', sure: 10,
      metin: 'Patients undergoing GI endoscopy include healthy people attending for screening and seriously ill patients with fulminant cholangitis, sepsis, bleeding or obstruction; the disease, comorbidities and procedure determine the technique (sedation or general anaesthesia) and the monitoring. Many Closed Claims cases arose from inadequate oxygenation/ventilation in endoscopy. [[K7 s. 1773]][[K7 s. 1776]]',
      ciz: (S, t) => {
        const d = cl((t - 2) / 6);
        let s = S.t(10, 20, 'Pharyngeal section (from above)', { c: 'b k' });
        s += P(S, 'M40 150 C40 70 120 40 185 40 C250 40 330 70 330 150 C330 215 270 250 185 250 C100 250 40 215 40 150 Z', { f: 'clin-soft', s: 'clin', w: 1.6 });
        s += E(S, 185, 220, 52, 26, { f: 'line', s: 'muted' }) + S.t(185, 226, 'Spine', { a: 'middle', c: 'k m' });
        s += E(S, 185, 92, 70, Math.max(2, 34 * (1 - 0.88 * d)), { f: 'paper', s: 'ink', w: 1.8 });
        s += E(S, 185, 168, 30, 18, { f: 'warn-soft', s: 'warn' }) + E(S, 185, 168, 12, 12, { f: 'ink', s: 'ink' }) + E(S, 181, 164, 3, 3, { f: 'paper', s: 'none' });
        s += S.t(270, 70, 'Airway', { c: 'k b' }) + S.t(222, 174, 'Endoscope', { c: 'k b', renk: 'warn' });
        s += R(S, 60, 262, 250, 10, { f: 'line', s: 'none', r: 5 }) + R(S, 60, 262, 250 * (0.3 + 0.7 * d), 10, { f: 'crit', s: 'none', r: 5 })
          + S.t(318, 271, 'depth', { c: 'k m' });
        return s;
      },
      izler: [
        { ad: 'Capnogram', renk: 'basic', taban: true, v: 30, fn: (u) => (1 - 0.8 * cl((u - 2) / 6)) * kapno(u, 3.5 + 3 * cl((u - 2) / 6)) },
        { ad: 'Plethysmography (SpO₂)', renk: 'ok', taban: true, v: 55, fn: (u) => (1 - 0.6 * cl((u - 4) / 5)) * (0.15 + 0.8 * arter(u)) }
      ],
      not: (t) => (t > 4 ? 'Oxygenation/ventilation ↓' : 'Sedation deepening')
    },
    kat: {
      ad: 'Catheter / TAVR', sure: 9,
      metin: 'Cardiologists give sedation for routine catheterisation themselves; for significant comorbidities such as morbid obesity, a qualified anaesthesia practitioner is required. Aortic stents sometimes require general anaesthesia, and hybrid rooms combine open and catheter-based repair; TAVR is increasingly done with local anaesthesia + sedation. [[K7 s. 1776–1777]]',
      ciz: (S, t) => {
        const ilerle = cl(t / 4), ac = cl((t - 5) / 2);
        let s = S.t(10, 20, 'TAVR via the femoral route', { c: 'b k' });
        const AORT = 'M92 176 C88 120 92 72 120 52 C150 32 196 34 220 56 C238 74 240 110 240 150 L240 236';
        s += P(S, 'M30 250 C10 210 30 170 70 168 C110 166 126 196 120 230 C116 256 70 270 30 250 Z', { f: 'crit-soft', s: 'crit', w: 1.8 }) + S.t(70, 222, 'LV', { a: 'middle', c: 'k m' });
        s += tup(S, AORT, 'crit', 26) + tup(S, 'M240 236 L206 270M240 236 L276 270', 'crit', 18);
        s += S.t(124, 104, 'Aorta', { c: 'k m' });
        const yolK = [ [282, 280], [272, 266], [240, 236], [240, 150], [238, 100], [220, 56], [180, 38], [130, 46], [100, 80], [92, 130], [92, 172] ];
        const uc = S.boyunca(yolK, ilerle);
        const parca = []; for (let u = 0; u <= ilerle + 1e-6; u += 0.02) parca.push(S.boyunca(yolK, Math.min(u, ilerle)));
        s += S.cizgi(parca, { renk: 'ink', w: 2.2 });
        const r = 7 + 9 * ac;
        s += G(R(S, uc[0] - r, uc[1] - 8, 2 * r, 16, { f: 'accent-soft', s: 'accent', r: 3, w: 1.6 }) + P(S, `M${uc[0] - r} ${uc[1] - 8}L${uc[0]} ${uc[1] + 8}L${uc[0] + r} ${uc[1] - 8}M${uc[0] - r} ${uc[1] + 8}L${uc[0]} ${uc[1] - 8}L${uc[0] + r} ${uc[1] + 8}`, { s: 'accent', w: 1.2 }));
        s += P(S, 'M80 178 L104 174', { s: 'ink', w: 2.4 }) + S.t(284, 262, 'Femoral', { c: 'k m' }) + S.t(125, 196, ac > 0.5 ? 'Valve deployed' : 'Valve stent', { c: 'k b', renk: 'accent' });
        s += S.t(258, 130, ['Aortic stent:', 'sometimes GA'], { c: 'k', lh: 16 });
        return s;
      },
      izler: [
        { ad: 'ECG', renk: 'ok', fn: (u) => ekg(u) },
        { ad: 'Arterial pressure', renk: 'crit', taban: true, fn: (u) => 0.1 + 0.85 * arter(u) }
      ],
      not: () => 'Increasing use of local anaesthesia + sedation'
    },
    ep: {
      ad: 'EP ablation', sure: 10,
      metin: 'Catheter-based arrhythmia ablation often requires general anaesthesia or deep sedation; heart failure creates haemodynamic difficulty. Sudden hypotension may herald pericardial tamponade due to cardiac perforation by the catheter; because anaesthetics can affect arrhythmia inducibility, units have protocols according to the rhythm. [[K7 s. 1777]]',
      ciz: (S, t) => {
        const ilerle = cl(t / 2.5), pe = cl((t - 3.2) / 4);
        let s = G(kalp(S, { perf: pe }) + kalpEt(S), { tr: 'translate(40 26)' });
        const yolK = [ [40 + 34, 26 + 240], [40 + 46, 26 + 184], [40 + 66, 26 + 128], [40 + 88, 26 + 150], [40 + 84, 26 + 186], [40 + 66 - 10 * cl((t - 2.5) / 0.7), 26 + 192 + 8 * cl((t - 2.5) / 0.7)] ];
        const parca = []; for (let u = 0; u <= ilerle + 1e-6; u += 0.02) parca.push(S.boyunca(yolK, Math.min(u, ilerle)));
        s += S.cizgi(parca, { renk: 'ink', w: 2.6 });
        const uc = parca[parca.length - 1]; s += E(S, uc[0], uc[1], 4, 4, { f: 'warn', s: 'ink' });
        s += S.t(8, 14, 'Ablation catheter', { c: 'b k' });
        if (pe > 0) s += S.t(268, 206, ['Pericardial', 'fluid accumulation', '→ tamponad'], { c: 'k b', renk: 'warn', lh: 16 });
        s += S.t(268, 60, 'Pericardium', { c: 'k m' });
        return s;
      },
      izler: [
        { ad: 'ECG', renk: 'ok', fn: (u) => ekg(u, 0.85 - 0.25 * cl((u - 3.2) / 4)) },
        { ad: 'Arterial pressure', renk: 'crit', taban: true, fn: (u) => 0.1 + (0.85 - 0.6 * cl((u - 3.2) / 4)) * arter(u, 0.85 - 0.25 * cl((u - 3.2) / 4)) }
      ],
      not: (t) => (t > 3.5 ? 'Sudden hypotension → tamponade?' : 'Catheter in the right ventricle')
    },
    icd: {
      ad: 'ICD testing', sure: 9,
      metin: 'After the ICD is placed, the device is tested by inducing ventricular fibrillation; because the defibrillation shock is frightening and very uncomfortable, deeper sedation is required for the test. [[K7 s. 1777]]',
      ciz: (S, t) => {
        const flas = t > 5 && t < 5.4;
        let s = G(kalp(S, { flas }) + kalpEt(S), { tr: 'translate(30 26)' });
        s += R(S, 262, 30, 46, 32, { f: 'line', s: 'ink', r: 12, w: 1.8 }) + R(S, 268, 24, 20, 8, { f: 'paper', s: 'ink', r: 2 });
        const lead = 'M272 30 C230 14 150 16 104 22 L104 96 C110 140 130 180 150 212';
        s += P(S, lead, { s: 'ink', w: 2.2 }) + P(S, 'M120 160 C128 180 138 196 150 212', { s: 'warn', w: 6 });
        s += S.t(262, 84, 'ICD', { c: 'k b' }) + S.t(176, 282, 'Shock coil', { c: 'k b', renk: 'warn' });
        if (flas) s += P(S, 'M300 120 L284 150 L298 150 L282 182', { s: 'warn', w: 3 });
        return s;
      },
      izler: [
        { ad: 'ECG', renk: 'ok', fn: (u) => (u < 2.5 || u > 5.4 ? ekg(u) : u < 5 ? 0.8 * vf(u) : 1.2 * gs(u, 5.1, 0.03) - 1.1 * gs(u, 5.16, 0.03)) },
        { ad: 'Arterial pressure', renk: 'crit', taban: true, fn: (u) => 0.1 + (u > 2.8 && u < 5.6 ? 0.05 * Math.sin(u * 30) : 0.85 * arter(u)) }
      ],
      not: (t) => (t < 2.5 ? 'Sinus rhythm' : t < 5 ? 'VF induced' : t < 5.6 ? 'Shock!' : 'Sinus rhythm restored')
    },
    kv: {
      ad: 'TOE + cardioversion', sure: 10,
      metin: 'For cardioversion in atrial fibrillation, short-acting IV anaesthetics are given; TOE is often required beforehand to exclude a left atrial appendage clot, and the anaesthesia team may also provide sedation for this. Whether sedation or general anaesthesia with or without intubation is needed is decided by patient assessment. [[K7 s. 1777]]',
      ciz: (S, t) => {
        const tara = t < 4;
        let s = G(P(S, 'M196 -4 L196 250', { s: 'muted', w: 22, o: 0.25 }) + P(S, 'M196 -4 L196 250', { s: 'muted', w: 1.2, k: '4 4' })
          + kalp(S, { laa: tara }) + kalpEt(S), { tr: 'translate(40 26)' });
        s += R(S, 228, 26, 16, 70, { f: 'line', s: 'ink', r: 6 }) + E(S, 236, 102, 9, 9, { f: 'ink', s: 'ink' });
        if (tara) {
          const sw = 0.25 * Math.sin(t * 2);
          const a0 = Math.PI - 0.35 + sw, a1 = Math.PI + 0.35 + sw, rr = 90;
          const q = (an) => (236 + rr * Math.cos(an)).toFixed(1) + ' ' + (102 - rr * Math.sin(an)).toFixed(1);
          s += P(S, `M236 102 L${q(a0)} A${rr} ${rr} 0 0 0 ${q(a1)} Z`, { f: 'accent-soft', s: 'accent', w: 1, o: 0.6 });
        }
        s += S.t(252, 40, ['TOE probe', '(in the oesophagus)'], { c: 'k b', lh: 16 });
        s += S.t(8, 14, tara ? 'Left atrial appendage being scanned' : 'No clot → synchronised shock', { c: 'b k', renk: tara ? 'accent' : 'warn' });
        if (t > 6 && t < 6.4) s += P(S, 'M300 150 L284 180 L298 180 L282 212', { s: 'warn', w: 3 });
        return s;
      },
      izler: [
        { ad: 'ECG', renk: 'ok', fn: (u) => (u < 6 ? af(u) : u < 6.4 ? 1.2 * gs(u, 6.1, 0.03) - 1.1 * gs(u, 6.16, 0.03) : ekg(u)) },
        { ad: 'Arterial pressure', renk: 'crit', taban: true, fn: (u) => { if (u >= 6.4) return 0.1 + 0.85 * arter(u); const m = ((u % 4) + 4) % 4; let v = 0.1; AF_VURU.forEach((b, j) => { const d = m - b - 0.04; if (d >= 0 && d < 0.6) v = Math.max(v, 0.1 + (0.55 + 0.3 * (j % 2)) * arter(d, 0.85)); }); return v; } }
      ],
      not: (t) => (t < 6 ? 'Atrial fibrillation' : 'Sinus rhythm')
    },
    ybu: {
      ad: 'ICU tracheostomy', sure: 10,
      metin: 'In a critically ill patient who cannot tolerate transfer to the operating theatre, bedside tracheostomy, urgent chest/abdominal exploration or endoscopy is performed; the ICU ventilator and monitors are generally used, with muscle relaxant + IV agents. The endotracheal tube is not withdrawn from the trachea until end-tidal CO₂ is measured from the new tracheostomy tube. [[K7 s. 1778]]',
      ciz: (S, t) => {
        let s = S.t(10, 20, 'Trachea (lateral view in section, anterior on the right)', { c: 'b k' });
        s += P(S, 'M200 30 C214 30 222 40 226 54 L230 270 L300 270 L300 30 Z', { f: 'warn-soft', s: 'none', o: 0.5 }) + P(S, 'M300 30 L300 270', { s: 'warn', w: 2 });
        s += P(S, 'M150 40 L150 270M200 40 L200 270', { s: 'clin', w: 3 });
        for (let y = 60; y < 268; y += 20) s += P(S, `M200 ${y} q8 6 0 12`, { s: 'clin', w: 4 }) + P(S, `M150 ${y} q-6 6 0 12`, { s: 'clin', w: 2, o: 0.6 });
        s += R(S, 140, 28, 70, 18, { f: 'clin-soft', s: 'clin', r: 6 }) + S.t(110, 40, 'Larynx', { a: 'end', c: 'k m' });
        s += R(S, 200, 132, 100, 22, { f: 'paper', s: 'none', r: 0 }) + P(S, 'M200 132H300M200 154H300', { s: 'muted', w: 1, k: '3 3' });
        const geri = cl(t / 2), tak = cl((t - 2) / 2), cik = cl((t - 6.5) / 2);
        const tip = 210 - 90 * geri - 260 * cik;
        if (cik < 1) s += G(P(S, `M175 30 L175 ${Math.max(30, tip)}`, { s: 'basic', w: 12 }) + P(S, `M175 30 L175 ${Math.max(30, tip)}`, { s: 'paper', w: 7 }) + E(S, 175, tip - 14, 16, 10, { f: 'basic-soft', s: 'basic' }), { o: 1 - cik });
        if (tak > 0) {
          const TR = [ [330, 143], [300, 143], [214, 143], [184, 160], [175, 190], [175, 228] ];
          const kes = []; for (let u = 0; u <= tak + 1e-6; u += 0.03) kes.push(S.boyunca(TR, Math.min(u, tak)));
          s += S.cizgi(kes, { renk: 'accent', w: 12 }) + S.cizgi(kes, { renk: 'paper', w: 7 });
          s += R(S, 296, 118, 8, 50, { f: 'accent-soft', s: 'accent', r: 3 });
          if (tak >= 1) s += E(S, 175, 208, 14, 9, { f: 'accent-soft', s: 'accent' });
        }
        s += S.t(110, 92, 'ETT', { a: 'end', c: 'k b', renk: 'basic' }) + S.t(210, 94, 'Tracheostomy', { c: 'k b', renk: 'accent' }) + S.t(312, 182, 'Stoma', { c: 'k m' });
        return s;
      },
      izler: [
        { ad: 'ETCO₂ · tracheostomy tube', renk: 'accent', taban: true, v: 30, fn: (u) => (u < 4.2 ? 0 : kapno(u - 4.2 + 1.3, 2.5)) }
      ],
      not: (t) => (t < 2 ? 'ETT withdrawn above the stoma' : t < 4.2 ? 'Tracheostomy tube being placed' : t < 6.5 ? 'ETCO₂ seen' : 'ETT can now be removed')
    }
  };
  VIZ.kl21b_birimler = (el) => SEKIL.sahne(el, {
    baslik: 'Hazards specific to NORA units', vb: [640, 300], vbDar: [380, 470], hareket: true, sure: 10,
    secenek: { id: 'b', ad: 'Unit', liste: Object.keys(BIRIM).map((d) => ({ d, ad: BIRIM[d].ad })) },
    ciz: (S, t, p) => {
      const b = BIRIM[p.b], dar = S.dar, tt = faz(t, b.sure);
      let s = G(b.ciz(S, tt), { tr: dar ? 'translate(4 4) scale(0.98)' : 'translate(0 0)' });
      const mx = dar ? 10 : 396, my = dar ? 300 : 16, mw = dar ? 360 : 234, mh = dar ? 140 : 236;
      s += monitor(S, mx, my, mw, mh, tt, b.izler);
      s += S.t(mx + mw / 2, my + mh + 20, b.not(tt), { a: 'middle', c: 'k b', renk: 'crit' });
      return s;
    },
    metin: (p) => BIRIM[p.b].metin
  });

  /* =====================================================================
     4) MRG ünitesi kat planı (SEKIL.cizim, GPT Image)
     ===================================================================== */
  VIZ.kl21b_mrg = (el) => SEKIL.cizim(el, {
    baslik: 'Successive safety zones and equipment layout in the MRI unit',
    giris: 'Schematic drawing. Touch the numbered rooms and equipment to explore MRI and NORA safety principles; for magnet and quench physics, see Physics lesson 25. [[K7 s. 1772–1773]][[K7 s. 1778]]',
    gorunumler: [{
      ad: 'Bird\'s-eye plan',
      resim: '../img/klinik/21b-mrg-zon.webp',
      en: 1024,
      boy: 577,
      noktalar: [
        { x: 186, y: 300, ad: 'Outer reception and general access area', metin: 'Because remote units are usually designed without anaesthesia services in mind, they require advance planning, a dedicated time slot and two-way communication. [[K7 s. 1772–1773]]' },
        { x: 342, y: 232, ad: 'Pre-scan patient preparation room', metin: 'Deep sedation or general anaesthesia (intubation/supraglottic airway) is planned for children and for adults with claustrophobia, developmental disability, or inability to lie flat or remain still; patients are asked about implants. [[K7 s. 1777–1778]]' },
        { x: 502, y: 205, ad: 'Resuscitation trolley and defibrillator', metin: 'According to ASA standards, a resuscitation trolley, defibrillator and emergency drugs must be available in NORA areas; ferromagnetic parts must not be brought into the magnetic field. [[K7 s. 1772–1773]][[K7 s. 1778]]' },
        { x: 612, y: 268, ad: 'Control and monitoring room', metin: 'Adequate monitoring equipment, safe electrical sockets, backup lighting and a working area must be provided; all equipment must be positioned safely in relation to the magnetic field. [[K7 s. 1772–1773]][[K7 s. 1778]]' },
        { x: 805, y: 232, ad: 'MRI scan room and magnet bore', metin: 'All ferromagnetic materials must be kept away from the magnetic field (for example, policies preventing oxygen cylinders from being projected into the scanner); the patient must not have implants that could interact, such as a pacemaker, vascular clip, ICD or infusion pump. [[K7 s. 1778]]' },
        { x: 939, y: 345, ad: 'Magnet-compatible anaesthesia and oxygen equipment', metin: 'Anaesthesia equipment compatible with the magnet in use, suction, scavenging of waste gases and a reliable oxygen source with backup are required. [[K7 s. 1772–1773]][[K7 s. 1778]]' },
        { x: 806, y: 112, ad: 'Cryogen venting and facility safety', metin: 'Magnetic field hazards must be addressed and applicable facility and safety regulations complied with; for superconducting magnet and quench physics, see Physics lesson 25. [[K7 s. 1773]]' }
      ]
    }]
  });

  /* =====================================================================
     5) TIPS: portal hipertansiyon → stent → 8 L parasentez (PICD)
     ===================================================================== */
  const portal = [ [202,291], [196,246], [183,205], [154,183], [125,171] ];
  const hepatik = [ [146,94], [181,84], [216,77], [248,66] ];
  const kava = [ [248,273], [251,180], [248,66], [248,18] ];
  const sinus = [ [125,171], [94,163], [75,149], [83,139], [72,130], [91,119], [111,107], [146,94] ];
  const kanal = [ [125,171], ...hepatik ];
  const durumlar = {
    once: ['Portal hypertension', 'Follow portal blood through the sinusoids to the hepatic vein. When the shunt opens, some blood bypasses this network. [[K7 s. 1779]]'],
    asit: ['Paracentesis', 'In this case, approximately 8 L of ascitic fluid is drained before stent placement. [[K7 s. 1780]] Large-volume paracentesis may activate the renin–angiotensin axis and further dilate arterioles. Albumin may attenuate these circulatory effects. [[K7 s. 1780]]'],
    tel: ['Catheter route', 'Access is usually via the internal jugular vein. [[K7 s. 1779]] From the catheter tip, trace the planned intrahepatic tract between the hepatic and portal veins. [[K7 s. 1779]]'],
    acik: ['Stent open', 'The mesh stent creates a low-resistance pathway. [[K7 s. 1779]] Some or all portal blood flow is diverted to the inferior vena cava, immediately lowering portal pressure. Partial diversion is shown here. [[K7 s. 1779]]']
  };

  // Yerel eksen boyunca iki yönde örülmüş, açık uçlu stent.
  function orgu(S, boy, r) {
    let s = R(S, 0, -r, boy, 2*r, { f:'ok-soft', s:'ok', r:1, w:2 });
    for (let j = 0; j < 8; j++) {
      const x = boy*j/8, dx = boy/8;
      s += P(S, `M${x} ${-r}l${dx} ${2*r} M${x} ${r}l${dx} ${-2*r}`, {s:'ok', w:1.2, o:0.72});
    }
    for (const x of [0,boy]) s += E(S,x,0,r/4,r,{s:'ok',f:'ok-soft'});
    return s;
  }
  function tipsOrgan(S,t,d) {
    const acik = d === 'acik', tel = d === 'tel';
    const et = (x,y,ad,renk='ink') => S.t(x,y,ad,{c:'b',renk});
    let s = '';
    if (d === 'asit' || d === 'once') {
      const h = 62*(1 - (d === 'asit' ? cl(t/5) : 0));
      s += P(S,`M14 ${286-h} q36 -8 72 0 t72 0 t72 0 t72 0 t72 0 L374 286 Q182 322 14 286Z`,{s:'basic',f:'basic-soft',o:0.65});
      s += et(33,279,'Ascites','basic');
    }
    const lob = 'M21 195 C15 127 27 82 79 63 Q137 39 211 55 Q247 62 276 67 C308 73 369 61 365 88 C360 117 308 151 278 161 Q244 173 211 163 Q194 160 182 178 C158 202 145 196 117 209 C64 238 28 249 21 195Z';
    s += P(S,lob,{f:'clin-soft',s:'clin',w:2.2});
    s += P(S,'M29 184 Q28 58 181 59 Q43 77 29 184 M30 219 Q80 220 139 192 Q52 247 30 219 M216 61 Q239 101 212 151 Q227 98 216 61',{f:'clin',s:'none',o:0.18});
    s += P(S,'M260 151 Q317 147 354 96 Q308 136 260 151',{f:'clin',s:'none',o:0.23});
    s += tup(S,yol(kava),'basic',23);
    for (const path of ['M248 66 Q285 89 324 91 M288 84 L314 108','M181 84 Q165 79 142 74 M111 107 L71 95','M248 66 Q220 95 208 123'])
      s += tup(S,path,'basic',8);
    for (const path of ['M183 205 Q197 156 264 135 L310 123 M267 134 L283 114','M125 171 Q83 183 55 197 M94 163 L54 166'])
      s += tup(S,path,'accent',9);
    // Bitişik sinüzoidlerin uçları aynı iki ven dalında birleşir.
    for (let j=-2;j<=2;j++) {
      const x = 74+j*12;
      s += P(S,`M94 163 Q${x-16} 156 ${x} 147 t0 -15 Q${x-12} 123 111 107`,{s:'clin',w:2.7,o:0.7});
    }
    s += tup(S,yol(sinus.slice(0,2)),'accent',11) + tup(S,yol(sinus.slice(6)),'basic',10);
    s += tup(S,yol(portal),'accent',17) + tup(S,yol(hepatik),'basic',16);
    if (acik) s += G(orgu(S,80,10),{tr:'translate(125 171) rotate(-74.75)'});
    s += S.akis(kava,t,{renk:'basic',n:6,hiz:0.25,r:3.6});
    s += S.akis(portal,t,{renk:'accent',n:4,hiz:0.38,r:3.8});
    s += S.akis(sinus,t,{renk:'clin',n:acik?2:5,hiz:0.18,r:3});
    if (tel) {
      const route = [ [248,6], ...hepatik.slice().reverse(), [125,171] ];
      const u = cl(t/4.5);
      const pts = Array.from({length:81},(_,j)=>S.boyunca(route,u*j/80));
      s += P(S,yol(pts),{s:'ink',w:6})+P(S,yol(pts),{s:'paper',w:2});
      s += E(S,...pts[80],4,4,{s:'ink',f:'warn'});
    } else {
      s += S.akis(acik ? kanal : hepatik,t,{renk:acik?'ok':'basic',n:acik?6:3,hiz:0.34,r:3.9});
    }
    // Durağan oklar büyük damarlardaki yönü, kesikli çizgi büyütülen alanı belirtir.
    s += S.ok([ [197,260],[191,233] ],{renk:'accent',w:2.5})
      + S.ok([ [249,165],[249,137] ],{renk:'basic',w:2.5});
    if(acik) s+=S.ok([ [132,149],[140,119] ],{renk:'ok',w:3});
    s += et(14,26,'Hepatic vein','basic') + P(S,'M96 34 L137 91',{s:'basic'});
    s += et(268,30,'IVC ↑','basic') + et(268,218,'Portal vein','accent') + P(S,'M263 223 L204 236',{s:'accent'});
    s += et(14,317,'Sinusoids','clin') + P(S,'M20 298 L8 284 V143 L49 139',{s:'clin'});
    if (acik || tel) s += et(268,264,acik?'Stent':'Catheter',acik?'ok':'ink') +
      P(S,'M260 259 H230 L143 134',{s:acik?'ok':'ink',k:'4 4'});
    return s;
  }

  function ayrinti(S,t,d) {
    const label = (y,a,c='ink')=>S.t(120,y,a,{a:'middle',c:'b',renk:c});
    if (d==='asit') {
      const u=cl(t/5), r=15+11*u;
      let s=label(20,'≈ 8 L paracentesis');
      s+=P(S,'M8 41 H53 V59 M30 58 H76 L83 72 V151 Q83 162 72 162 H34 Q23 162 23 151 V72 Z',{s:'basic',w:3});
      s+=R(S,27,157-85*u,52,85*u,{f:'basic',s:'none',r:4,o:0.6});
      s+=S.akis([ [8,41],[53,41],[53,68] ],Math.min(t,5),{n:3,renk:'basic',r:3});
      s+=E(S,174,108,40,40,{s:'crit',f:'crit-soft',w:3})+E(S,174,108,r,r,{s:'crit',f:'paper',w:3});
      for(let j=0;j<12;j++) s+=G(E(S,174,75,5,2,{s:'crit',f:'crit',o:0.55}),{tr:`rotate(${30*j} 174 108)`});
      return s+label(194,'Arteriole may dilate','crit');
    }
    const acik=d==='acik', tel=d==='tel';
    let s=label(20,tel?'Jugular access':acik?'Low-resistance shunt':'Sinusoidal network');
    const akim=[ [18,109],[221,109] ];
    const uc=210-179*cl((t-2.3)/2.2);
    if (acik) s+=G(orgu(S,156,28),{tr:'translate(42 109)'});
    else if (tel) {
      s+=P(S,'M29 109 H210',{s:'muted',k:'5 6'});
      s+=P(S,`M225 109 H${uc}`,{s:'ink',w:10})+P(S,`M225 109 H${uc}`,{s:'paper',w:4});
    } else {
      for(let j=-2;j<=2;j++){
        const y=109+j*23;
        const pts=[ [29,109],[62,y],[88,y-6],[110,y+4],[135,y-4],[164,y+4],[211,109] ];
        s+=tup(S,yol(pts),'clin',7)+S.akis(pts,t,{n:3,hiz:0.13,r:3,renk:'clin'});
      }
    }
    s+=tup(S,'M16 109 H40','accent',32)+tup(S,'M200 109 H224','basic',32);
    if(acik) s+=S.akis(akim,t,{n:5,hiz:0.38,r:6,renk:'ok'});
    // Yakın planda kanın ve kateterin zıt yönlerini duraklatıldığında da göster.
    const renk = tel?'ink':acik?'ok':'clin';
    const yon = tel ? [ [174,174],[66,174] ] : [ [66,174],[174,174] ];
    s+=S.ok(yon,{renk,w:2.8});
    if(tel) {
      s+=E(S,uc,109,5,5,{s:'ink',f:'warn',w:2});
    }
    s+=S.t(6,58,'Portal',{c:'b',renk:'accent'})+S.t(234,58,'Hepatic',{a:'end',c:'b',renk:'basic'});
    return s+label(198,tel?'Catheter direction':acik?'Portal pressure ↓':'High portal pressure',tel?'ink':acik?'ok':'accent');
  }
  VIZ.kl21b_tips = (el) => SEKIL.sahne(el,{
    baslik:'Portal flow before and after TIPS',vb:[640,336],vbDar:[380,555],hareket:true,sure:9,
    secenek:{id:'d',ad:'Condition',liste:Object.entries(durumlar).map(([d,v])=>({d,ad:v[0]}))},
    ciz:(S,t,p)=>tipsOrgan(S,t,p.d)+G(ayrinti(S,t,p.d),{tr:S.dar?'translate(70 340)':'translate(394 64)'}),
    metin:p=>durumlar[p.d][1]
  });

  VIZ.kl21b_oda = (el) => SEKIL.cizim(el,{
    baslik:'Access to the head of the patient in the endoscopy suite',
    giris:'Start at the head of the patient and locate the equipment to check before the procedure. [[K7 s. 1772–1773]]',
    gorunumler:[{ad:'Before the procedure',resim:'../img/klinik/21b-oda.webp',en:1024,boy:683,noktalar:[
      {x:241,y:323,ad:'Head end',metin:'Limited working space may restrict access to the patient. [[K7 s. 1772]]'},
      {x:148,y:142,ad:'Patient monitor',metin:'The same monitoring standards apply at a remote site as in the operating theatre. [[K7 s. 1772–1773]]'},
      {x:166,y:355,ad:'Breathing circuit',metin:'Check the anaesthetic equipment before the procedure. [[K7 s. 1772–1773]]'},
      {x:50,y:375,ad:'Reserve oxygen cylinder',metin:'A backup oxygen supply must be available. [[K7 s. 1772–1773]]'},
      {x:550,y:137,ad:'Suction canister',metin:'Suction must be available at the procedure site. [[K7 s. 1772–1773]]'},
      {x:349,y:106,ad:'Wall telephone',metin:'Check that two-way communication is available. [[K7 s. 1772–1773]]'},
      {x:880,y:377,ad:'Defibrillator',metin:'A resuscitation trolley and defibrillator must be ready. [[K7 s. 1772–1773]]'}
    ]}]
  });
})();
