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
      ad: 'Visión general',
      metin: 'Como las unidades NORA suelen crearse sin prever el servicio de anestesia, el espacio para anestesia es reducido y el acceso al paciente, limitado; estos entornos alejados del quirófano exigen planificación previa y el estándar de atención es el mismo que en el quirófano. Según la base de datos ASA Closed Claims, las lesiones en las reclamaciones de NORA son más graves, en más de la mitad de los casos se emplearon cuidados anestésicos monitorizados como técnica principal y muchas reclamaciones se debieron a una oxigenación o ventilación insuficientes durante la endoscopia. [[K7 s. 1772–1773]]'
    },
    hasta: {
      ad: 'Paciente',
      metin: 'Los factores del paciente son las comorbilidades, la evaluación de la vía aérea, el estado de ayuno y la monitorización; los pacientes de NORA figuran con frecuencia entre los pacientes hospitalizados más graves. [[K7 s. 1772–1773]]'
    },
    ortam: {
      ad: 'Entorno',
      metin: 'Las cuestiones del entorno son el equipo de anestesia, el equipo de emergencia y los riesgos del campo magnético y de la radiación. La guía de la ASA exige fuente de oxígeno con respaldo, aspiración, evacuación de gases residuales, monitorización adecuada, tomas eléctricas seguras, iluminación con batería, carro de reanimación con desfibrilador y comunicación bidireccional. [[K7 s. 1772–1773]]'
    },
    islem: {
      ad: 'Procedimiento',
      metin: 'Las características del procedimiento son la duración, el grado de molestia, la posición del paciente y el apoyo quirúrgico; el equipo que realiza el procedimiento con frecuencia desconoce lo que exige una anestesia segura («ponga un poco de propofol») y no sabe cómo ayudar ante una dificultad. [[K7 s. 1772–1773]]'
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
      s += L(255, 152, 'Paciente', 'basic') + L(48, 118, 'Entorno', 'warn') + L(345, 262, 'Procedimiento', 'clin');
      const m = M(78, 176); s += S.t(m[0], m[1], 'poco espacio', { a: 'middle', c: 'k m' });
    } else if (sel === 'hasta') {
      s += L(268, 152, 'Comorbilidad', 'basic') + L(163, 112, 'Vía aérea', 'basic') + L(268, 196, 'Ayuno', 'basic') + L(125, 280, 'Monitorización', 'basic');
    } else if (sel === 'ortam') {
      s += L(46, 118, 'Máquina de anestesia', 'warn') + L(166, 34, 'O₂ + respaldo · aspiración', 'warn') + L(70, 252, 'Carro de paradas + desfib.', 'warn')
        + L(236, 112, 'Luz + batería', 'warn') + L(388, 128, 'Radiación', 'warn') + L(150, 284, 'Comunicación', 'warn');
    } else {
      s += L(400, 186, 'Duración', 'clin') + L(310, 82, 'Molestia', 'clin') + L(318, 182, 'Posición', 'clin') + L(372, 284, 'Apoyo quirúrgico', 'clin');
    }
    return s;
  }
  function claims(S, dar) {
    let s = '';
    if (!dar) {
      s += S.t(10, 120, 'ASA Closed Claims', { c: 'b k' }) + S.t(10, 142, 'Gravedad de la lesión', { c: 'k m' })
        + S.t(10, 162, 'Quir.', { c: 'k' }) + R(S, 50, 151, 48, 13, { f: 'basic-soft', s: 'basic', r: 3 })
        + S.t(10, 182, 'NORA', { c: 'k b', renk: 'crit' }) + R(S, 50, 171, 96, 13, { f: 'crit-soft', s: 'crit', r: 3 });
      s += S.daire(34, 226, 20, { dolgu: 'none', renk: 'line', w: 8 })
        + P(S, 'M34 206 A20 20 0 1 1 27.8 245', { s: 'crit', w: 8 }) + S.t(34, 231, '>½', { a: 'middle', c: 'k b' })
        + S.t(64, 222, 'MAC', { c: 'b k' }) + S.t(64, 240, 'de las reclamaciones', { c: 'k m' });
      s += R(S, 10, 262, 46, 38, { f: 'paper', s: 'line', r: 4 }) + P(S, 'M14 272 q4-6 8 0 t8 2 t8 8 t8 10', { s: 'crit', w: 1.6 })
        + S.t(64, 278, 'Endoscopia:', { c: 'k b' }) + S.t(64, 296, 'O₂/vent. ↓', { c: 'k', renk: 'crit' });
    } else {
      s += S.t(10, 330, 'ASA Closed Claims · gravedad de la lesión', { c: 'b k' })
        + S.t(10, 356, 'Quir.', { c: 'k' }) + R(S, 66, 345, 70, 14, { f: 'basic-soft', s: 'basic', r: 3 })
        + S.t(10, 380, 'NORA', { c: 'k b', renk: 'crit' }) + R(S, 66, 369, 150, 14, { f: 'crit-soft', s: 'crit', r: 3 });
      s += S.daire(32, 414, 18, { dolgu: 'none', renk: 'line', w: 7 }) + P(S, 'M32 396 A18 18 0 1 1 26.4 431.1', { s: 'crit', w: 7 })
        + S.t(32, 419, '>½', { a: 'middle', c: 'k b' }) + S.t(58, 410, 'MAC', { c: 'b k' }) + S.t(58, 428, 'de las reclamaciones', { c: 'k m' });
      s += R(S, 196, 396, 40, 34, { f: 'paper', s: 'line', r: 4 }) + P(S, 'M200 406 q4-6 7 0 t7 2 t7 8 t7 10', { s: 'crit', w: 1.6 })
        + S.t(244, 410, 'Endoscopia:', { c: 'k b' }) + S.t(244, 428, 'O₂/vent. ↓', { c: 'k', renk: 'crit' });
    }
    return s;
  }
  VIZ.kl21b_standart = (el) => SEKIL.sahne(el, {
    baslik: 'Sala de procedimientos remota: tres categorías de riesgo', vb: [640, 322], vbDar: [380, 444], hareket: true, sure: 12,
    secenek: { id: 'k', ad: 'Foco', liste: Object.keys(ST_SEC).map((d) => ({ d, ad: ST_SEC[d].ad })) },
    ciz: (S, t, p) => {
      const dar = S.dar;
      let s = '';
      if (!dar) {
        s += R(S, 10, 16, 140, 68, { f: 'accent-soft', s: 'accent', r: 8 }) + S.t(80, 36, 'Quirófano', { a: 'middle', c: 'b k' })
          + R(S, 46, 52, 68, 16, { f: 'paper', s: 'muted', r: 4 }) + E(S, 80, 60, 13, 13, { f: 'warn-soft', s: 'warn', o: 0.6 });
        const kor = [ [150, 50], [165, 50], [165, 276], [180, 276] ];
        s += S.cizgi(kor, { renk: 'line', w: 12 }) + S.akis(kor, t, { renk: 'accent', n: 3, hiz: 0.08, r: 4 });
        s += claims(S, false) + odaCiz(S, t, p.k, 180, 14, 1);
      } else {
        s += R(S, 10, 6, 140, 50, { f: 'accent-soft', s: 'accent', r: 8 }) + S.t(80, 27, 'Quirófano', { a: 'middle', c: 'b k' })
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
    { d: 'min', ad: 'Mínima', kisa: 'Mínima', col: 'ok', ya: 0, yaAd: 'Resp. normal', hy: 1, hyAd: ['No afectada'], vA: 1, vP: 4, vAd: ['No afectada'], kA: 1, kAd: ['No afectada'],
      metin: 'En la sedación mínima, el paciente responde con normalidad al estímulo verbal; la vía aérea, la ventilación espontánea y la función cardiovascular no se afectan. [[K7 s. 1774]]' },
    { d: 'orta', ad: 'Moderada', kisa: 'Moderada', col: 'basic', ya: 1, yaAd: 'Resp. dirigida', hy: 0.9, hyAd: ['Intervención', 'no requerida'], vA: 0.9, vP: 4.4, vAd: ['Adecuada'], kA: 1, kAd: ['Suele', 'mantenerse'],
      metin: 'En la sedación moderada se obtiene una respuesta dirigida al estímulo verbal o táctil; no se requiere intervención sobre la vía aérea, la ventilación espontánea es adecuada y la función cardiovascular por lo general se mantiene. Los profesionales ajenos a la anestesia administran sedación en aproximadamente el 40% de los procedimientos en EE. UU. [[K7 s. 1773–1774]]' },
    { d: 'derin', ad: 'Profunda', kisa: 'Profunda', col: 'warn', ya: 2, yaAd: 'Resp. dirigida tardía', hy: 0.45, hyAd: ['Intervención', 'puede ser necesaria'], vA: 0.55, vP: 6, vAd: ['Posiblemente', 'inadecuada'], kA: 0.95, kAd: ['Suele', 'mantenerse'],
      metin: 'En la sedación profunda la respuesta dirigida solo se obtiene tras un estímulo repetido o doloroso; puede requerirse intervención sobre la vía aérea y la ventilación espontánea puede ser inadecuada. Si la sedación leve o moderada progresa de forma involuntaria hasta este nivel, el profesional debe poder rescatar al paciente. [[K7 s. 1774]]' },
    { d: 'ga', ad: 'Anestesia general', kisa: 'AG', col: 'crit', ya: 3, yaAd: 'No despierta', hy: 0.12, hyAd: ['A menudo', 'precisa intervención'], vA: 0.28, vP: 8, vAd: ['A menudo', 'inadecuada'], kA: 0.68, kAd: ['Puede alterarse'],
      metin: 'En la anestesia general el paciente no se despierta ni con estímulo doloroso; con frecuencia se requiere intervención sobre la vía aérea, la ventilación espontánea suele ser inadecuada y la función cardiovascular puede estar alterada. Las políticas deben garantizar que el equipo de anestesia, capaz de rescatar la vía aérea, llegue a tiempo. [[K7 s. 1774]]' }
  ];
  function uyaranIkon(S, x, y, k, renk) {
    if (k === 0) return P(S, `M${x - 6} ${y - 6}q6 6 0 12M${x} ${y - 10}q10 10 0 20M${x + 6} ${y - 14}q14 14 0 28`, { s: renk, w: 1.8 });
    if (k === 1) return E(S, x, y, 4, 4, { f: renk, s: renk }) + E(S, x, y, 9, 9, { f: 'none', s: renk }) + E(S, x, y, 14, 14, { f: 'none', s: renk, o: 0.5 });
    if (k === 2) return P(S, `M${x + 3} ${y - 14}L${x - 6} ${y + 1}L${x + 1} ${y + 1}L${x - 3} ${y + 14}L${x + 8} ${y - 3}L${x + 1} ${y - 3}Z`, { f: renk + '-soft', s: renk, w: 1.6 });
    return E(S, x, y, 11, 11, { f: 'none', s: renk, w: 2 }) + P(S, `M${x - 8} ${y + 8}L${x + 8} ${y - 8}`, { s: renk, w: 2 });
  }
  const UY_AD = ['Voz', 'Voz/tacto', 'Repetido/dolor', 'No responde al dolor'];
  function sedPanel(S, i, a, x, y, w, h, t) {
    let s = R(S, x, y, w, h, { f: 'paper', s: 'line', r: 10 });
    const cx = x + w / 2;
    const durum = (sat) => S.t(cx, y + h - (sat.length === 2 ? 26 : 10), sat, { a: 'middle', c: 'k b', renk: a.col, lh: 16 });
    if (i === 0) {
      s += S.t(x + 10, y + 20, 'Respuesta', { c: 'b k' });
      const ys = (h - 34) / 4;
      UY_AD.forEach((ad, k) => {
        const on = k === a.ya, yy = y + 32 + ys * k + ys / 2 - 4;
        s += G(uyaranIkon(S, x + 24, yy, k, on ? a.col : 'muted') + S.t(x + 44, yy + 5, ad, { c: on ? 'k b' : 'k m', renk: on ? a.col : undefined }), { o: on ? 1 : 0.55 });
      });
      return s;
    }
    if (i === 1) {
      s += S.t(x + 10, y + 20, 'Vía aérea', { c: 'b k' });
      const cy = y + 26 + (h - 78) / 2 + 6, sol = 0.04 * Math.sin(t * (2 * Math.PI) / a.vP);
      s += E(S, cx, cy, 52, 40, { f: 'clin-soft', s: 'clin', w: 1.6 }) + E(S, cx, cy + 30, 26, 8, { f: 'clin', s: 'clin', o: 0.25 })
        + E(S, cx, cy - 2, 30, Math.max(1.2, 24 * (a.hy + sol)), { f: 'paper', s: 'ink', w: 1.6 });
      return s + durum(a.hyAd);
    }
    const ekX = x + 10, ekY = y + 30, ekW = w - 20, ekH = h - 84;
    s += R(S, ekX, ekY, ekW, ekH, { f: 'none', s: 'line', r: 4, w: 1 });
    if (i === 2) {
      s += S.t(x + 10, y + 20, 'Ventilación', { c: 'b k' });
      s += iz(S, ekX + 2, ekY + 2, ekW - 4, ekH - 4, t, (u) => a.vA * kapno(u, a.vP), { renk: 'basic', taban: true, v: 30 });
      s += S.t(x + w - 10, y + 20, 'CO₂', { a: 'end', c: 'k m' });
      return s + durum(a.vAd);
    }
    s += S.t(x + 10, y + 20, 'Circulación', { c: 'b k' });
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
  const KUR_AD = [['Reversión', '(BZD, opioide)'], ['Bolsa–mascarilla'], ['Dispositivo', 'auxiliar de vía aérea'], ['Equipo de anestesia', 'a tiempo']];
  VIZ.kl21b_sedasyon = (el) => SEKIL.sahne(el, {
    baslik: 'Continuo de profundidad de la sedación', vb: [640, 362], vbDar: [380, 604], hareket: true, sure: 24,
    secenek: { id: 'd', ad: 'Nivel', liste: SED.map((a) => ({ d: a.d, ad: a.ad })) },
    ciz: (S, t, p) => {
      const dar = S.dar, W = S.w, i = SED.findIndex((a) => a.d === p.d), a = SED[i];
      let s = '';
      const bx = 10, bw = (W - 20) / 4, by = 30, bh = 34;
      /* hedef aralığı (anestezi dışı uygulayıcı) */
      s += P(S, `M${bx + 4} 24V18H${bx + 2 * bw - 4}V24`, { s: 'muted', w: 1.4 }) + S.t(bx + bw, 13, dar ? 'Profesional ajeno a la anestesia' : 'Objetivo del profesional ajeno a la anestesia', { a: 'middle', c: 'k m' });
      SED.forEach((b, k) => {
        const x = bx + k * bw, on = k === i;
        s += P(S, `M${x} ${by}H${x + bw - 9}L${x + bw} ${by + bh / 2}L${x + bw - 9} ${by + bh}H${x}L${x + (k ? 9 : 0)} ${by + bh / 2}Z`, { f: b.col + '-soft', s: on ? b.col : 'line', w: on ? 2.6 : 1.2 });
        s += S.t(x + bw / 2 + 2, by + 22, dar ? b.kisa : b.ad, { a: 'middle', c: on ? 'b k' : 'k', renk: on ? b.col : undefined });
      });
      if (i >= 2) {
        const x1 = bx + i * bw + bw / 2, x0 = bx + bw * 1.5, yy = by + bh + 4;
        s += S.ok([ [x1, yy], [x1, yy + 12], [x0, yy + 12], [x0, yy + 2] ], { renk: 'crit', w: 2 });
        s += S.t((x0 + x1) / 2, yy + 28, 'rescate', { a: 'middle', c: 'k b', renk: 'crit' });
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
          + kurtarIkon(S, k, x + 34, y + (kh - 6) / 2, renk)
          + S.t(x + 68, y + (KUR_AD[k].length === 2 ? 25 : 34), KUR_AD[k], { c: 'k b', renk: kOn ? 'crit' : undefined, lh: 16 }), { o: kOn ? 1 : 0.6 });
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
  const kalpEt = (S) => S.t(70, 104, 'AD', { a: 'middle', c: 'k m' }) + S.t(102, 176, 'VD', { a: 'middle', c: 'k m' }) + S.t(168, 92, 'AI', { a: 'middle', c: 'k m' }) + S.t(184, 166, 'VI', { a: 'middle', c: 'k m' });
  const BIRIM = {
    gi: {
      ad: 'Endoscopia GI', sure: 10,
      metin: 'En la endoscopia digestiva hay tanto personas sanas que acuden al cribado como pacientes graves con colangitis fulminante, sepsis, hemorragia u obstrucción; la enfermedad, las comorbilidades y el procedimiento determinan la técnica (sedación o anestesia general) y la monitorización. Muchas reclamaciones de Closed Claims se deben a una oxigenación o ventilación insuficientes durante la endoscopia. [[K7 s. 1773]][[K7 s. 1776]]',
      ciz: (S, t) => {
        const d = cl((t - 2) / 6);
        let s = S.t(10, 20, 'Corte faríngeo (desde arriba)', { c: 'b k' });
        s += P(S, 'M40 150 C40 70 120 40 185 40 C250 40 330 70 330 150 C330 215 270 250 185 250 C100 250 40 215 40 150 Z', { f: 'clin-soft', s: 'clin', w: 1.6 });
        s += E(S, 185, 220, 52, 26, { f: 'line', s: 'muted' }) + S.t(185, 226, 'Columna', { a: 'middle', c: 'k m' });
        s += E(S, 185, 92, 70, Math.max(2, 34 * (1 - 0.88 * d)), { f: 'paper', s: 'ink', w: 1.8 });
        s += E(S, 185, 168, 30, 18, { f: 'warn-soft', s: 'warn' }) + E(S, 185, 168, 12, 12, { f: 'ink', s: 'ink' }) + E(S, 181, 164, 3, 3, { f: 'paper', s: 'none' });
        s += S.t(270, 70, 'Vía aérea', { c: 'k b' }) + S.t(222, 174, 'Endoscopio', { c: 'k b', renk: 'warn' });
        s += R(S, 60, 262, 250, 10, { f: 'line', s: 'none', r: 5 }) + R(S, 60, 262, 250 * (0.3 + 0.7 * d), 10, { f: 'crit', s: 'none', r: 5 })
          + S.t(318, 271, 'profundidad', { c: 'k m' });
        return s;
      },
      izler: [
        { ad: 'Capnograma', renk: 'basic', taban: true, v: 30, fn: (u) => (1 - 0.8 * cl((u - 2) / 6)) * kapno(u, 3.5 + 3 * cl((u - 2) / 6)) },
        { ad: 'Pletismografía (SpO₂)', renk: 'ok', taban: true, v: 55, fn: (u) => (1 - 0.6 * cl((u - 4) / 5)) * (0.15 + 0.8 * arter(u)) }
      ],
      not: (t) => (t > 4 ? 'Oxigenación/ventilación ↓' : 'La sedación se profundiza')
    },
    kat: {
      ad: 'Catéter / TAVI', sure: 9,
      metin: 'Los cardiólogos administran por sí mismos la sedación en el cateterismo de rutina; ante comorbilidades importantes, como la obesidad mórbida, se precisa un profesional de la anestesia competente. Para colocar stents aórticos a veces se necesita anestesia general, las salas híbridas combinan la reparación abierta y con catéter, y el TAVI se realiza cada vez más con anestesia local + sedación. [[K7 s. 1776–1777]]',
      ciz: (S, t) => {
        const ilerle = cl(t / 4), ac = cl((t - 5) / 2);
        let s = S.t(10, 20, 'TAVI por vía femoral', { c: 'b k' });
        const AORT = 'M92 176 C88 120 92 72 120 52 C150 32 196 34 220 56 C238 74 240 110 240 150 L240 236';
        s += P(S, 'M30 250 C10 210 30 170 70 168 C110 166 126 196 120 230 C116 256 70 270 30 250 Z', { f: 'crit-soft', s: 'crit', w: 1.8 }) + S.t(70, 222, 'VI', { a: 'middle', c: 'k m' });
        s += tup(S, AORT, 'crit', 26) + tup(S, 'M240 236 L206 270M240 236 L276 270', 'crit', 18);
        s += S.t(124, 104, 'Aorta', { c: 'k m' });
        const yolK = [ [282, 280], [272, 266], [240, 236], [240, 150], [238, 100], [220, 56], [180, 38], [130, 46], [100, 80], [92, 130], [92, 172] ];
        const uc = S.boyunca(yolK, ilerle);
        const parca = []; for (let u = 0; u <= ilerle + 1e-6; u += 0.02) parca.push(S.boyunca(yolK, Math.min(u, ilerle)));
        s += S.cizgi(parca, { renk: 'ink', w: 2.2 });
        const r = 7 + 9 * ac;
        s += G(R(S, uc[0] - r, uc[1] - 8, 2 * r, 16, { f: 'accent-soft', s: 'accent', r: 3, w: 1.6 }) + P(S, `M${uc[0] - r} ${uc[1] - 8}L${uc[0]} ${uc[1] + 8}L${uc[0] + r} ${uc[1] - 8}M${uc[0] - r} ${uc[1] + 8}L${uc[0]} ${uc[1] - 8}L${uc[0] + r} ${uc[1] + 8}`, { s: 'accent', w: 1.2 }));
        s += P(S, 'M80 178 L104 174', { s: 'ink', w: 2.4 }) + S.t(284, 262, 'Femoral', { c: 'k m' }) + S.t(150, 196, ac > 0.5 ? 'Válvula desplegada' : 'Stent valvular', { c: 'k b', renk: 'accent' });
        s += S.t(250, 130, ['Stent aórtico:', 'a veces AG'], { c: 'k', lh: 16 });
        return s;
      },
      izler: [
        { ad: 'ECG', renk: 'ok', fn: (u) => ekg(u) },
        { ad: 'Presión arterial', renk: 'crit', taban: true, fn: (u) => 0.1 + 0.85 * arter(u) }
      ],
      not: () => 'Aumenta el uso de anestesia local + sedación'
    },
    ep: {
      ad: 'Ablación en EF', sure: 10,
      metin: 'La ablación de arritmias con catéter requiere con frecuencia anestesia general o sedación profunda; la insuficiencia cardiaca plantea dificultades hemodinámicas. Una hipotensión súbita puede anunciar un taponamiento pericárdico por perforación con el catéter; como los anestésicos pueden afectar a la inducibilidad de la arritmia, las unidades tienen protocolos según el ritmo. [[K7 s. 1777]]',
      ciz: (S, t) => {
        const ilerle = cl(t / 2.5), pe = cl((t - 3.2) / 4);
        let s = G(kalp(S, { perf: pe }) + kalpEt(S), { tr: 'translate(40 26)' });
        const yolK = [ [40 + 34, 26 + 240], [40 + 46, 26 + 184], [40 + 66, 26 + 128], [40 + 88, 26 + 150], [40 + 84, 26 + 186], [40 + 66 - 10 * cl((t - 2.5) / 0.7), 26 + 192 + 8 * cl((t - 2.5) / 0.7)] ];
        const parca = []; for (let u = 0; u <= ilerle + 1e-6; u += 0.02) parca.push(S.boyunca(yolK, Math.min(u, ilerle)));
        s += S.cizgi(parca, { renk: 'ink', w: 2.6 });
        const uc = parca[parca.length - 1]; s += E(S, uc[0], uc[1], 4, 4, { f: 'warn', s: 'ink' });
        s += S.t(20, 20, 'Catéter de ablación', { c: 'b k' });
        if (pe > 0) s += S.t(268, 230, ['Líquido', 'pericárdico → taponamiento'], { c: 'k b', renk: 'warn', lh: 16 });
        s += S.t(268, 60, 'Pericardio', { c: 'k m' });
        return s;
      },
      izler: [
        { ad: 'ECG', renk: 'ok', fn: (u) => ekg(u, 0.85 - 0.25 * cl((u - 3.2) / 4)) },
        { ad: 'Presión arterial', renk: 'crit', taban: true, fn: (u) => 0.1 + (0.85 - 0.6 * cl((u - 3.2) / 4)) * arter(u, 0.85 - 0.25 * cl((u - 3.2) / 4)) }
      ],
      not: (t) => (t > 3.5 ? '¿Hipotensión súbita → taponamiento?' : 'Catéter en el VD')
    },
    icd: {
      ad: 'Prueba del DAI', sure: 9,
      metin: 'Tras implantar el DAI, el dispositivo se prueba induciendo fibrilación ventricular; como la descarga de desfibrilación asusta y resulta muy molesta, la prueba requiere una sedación más profunda. [[K7 s. 1777]]',
      ciz: (S, t) => {
        const flas = t > 5 && t < 5.4;
        let s = G(kalp(S, { flas }) + kalpEt(S), { tr: 'translate(30 26)' });
        s += R(S, 262, 30, 46, 32, { f: 'line', s: 'ink', r: 12, w: 1.8 }) + R(S, 268, 24, 20, 8, { f: 'paper', s: 'ink', r: 2 });
        const lead = 'M272 30 C230 14 150 16 104 22 L104 96 C110 140 130 180 150 212';
        s += P(S, lead, { s: 'ink', w: 2.2 }) + P(S, 'M120 160 C128 180 138 196 150 212', { s: 'warn', w: 6 });
        s += S.t(262, 84, 'DAI', { c: 'k b' }) + S.t(176, 282, 'Bobina de choque', { c: 'k b', renk: 'warn' });
        if (flas) s += P(S, 'M300 120 L284 150 L298 150 L282 182', { s: 'warn', w: 3 });
        return s;
      },
      izler: [
        { ad: 'ECG', renk: 'ok', fn: (u) => (u < 2.5 || u > 5.4 ? ekg(u) : u < 5 ? 0.8 * vf(u) : 1.2 * gs(u, 5.1, 0.03) - 1.1 * gs(u, 5.16, 0.03)) },
        { ad: 'Presión arterial', renk: 'crit', taban: true, fn: (u) => 0.1 + (u > 2.8 && u < 5.6 ? 0.05 * Math.sin(u * 30) : 0.85 * arter(u)) }
      ],
      not: (t) => (t < 2.5 ? 'Ritmo sinusal' : t < 5 ? 'FV inducida' : t < 5.6 ? '¡Descarga!' : 'Vuelve el ritmo sinusal')
    },
    kv: {
      ad: 'ETE + cardioversión', sure: 10,
      metin: 'En la fibrilación auricular, para la cardioversión se administran anestésicos IV de acción corta; antes suele necesitarse una ETE para descartar un trombo en la orejuela izquierda. El equipo de anestesia también puede administrar la sedación para la ETE. Se decide con la evaluación del paciente si requiere sedación o anestesia general con o sin intubación. [[K7 s. 1777]]',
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
        s += S.t(252, 40, ['Sonda de ETE', '(en el esófago)'], { c: 'k b', lh: 16 });
        s += S.t(20, 20, tara ? 'Exploración de la orejuela izquierda' : 'Sin trombo → descarga sincronizada', { c: 'b k', renk: tara ? 'accent' : 'warn' });
        if (t > 6 && t < 6.4) s += P(S, 'M300 150 L284 180 L298 180 L282 212', { s: 'warn', w: 3 });
        return s;
      },
      izler: [
        { ad: 'ECG', renk: 'ok', fn: (u) => (u < 6 ? af(u) : u < 6.4 ? 1.2 * gs(u, 6.1, 0.03) - 1.1 * gs(u, 6.16, 0.03) : ekg(u)) },
        { ad: 'Presión arterial', renk: 'crit', taban: true, fn: (u) => { if (u >= 6.4) return 0.1 + 0.85 * arter(u); const m = ((u % 4) + 4) % 4; let v = 0.1; AF_VURU.forEach((b, j) => { const d = m - b - 0.04; if (d >= 0 && d < 0.6) v = Math.max(v, 0.1 + (0.55 + 0.3 * (j % 2)) * arter(d, 0.85)); }); return v; } }
      ],
      not: (t) => (t < 6 ? 'Fibrilación auricular' : 'Ritmo sinusal')
    },
    ybu: {
      ad: 'Traqueostomía en UCI', sure: 10,
      metin: 'En el paciente crítico que no tolera el traslado al quirófano se realizan a pie de cama traqueostomía, exploración urgente de tórax/abdomen o endoscopia; por lo general con el ventilador y los monitores de la UCI y con relajante muscular + agentes IV. El tubo endotraqueal no se retira de la tráquea hasta medir el CO₂ al final de la espiración en la nueva cánula de traqueostomía. [[K7 s. 1778]]',
      ciz: (S, t) => {
        let s = S.t(10, 20, 'Tráquea (corte lateral, anterior a la derecha)', { c: 'b k' });
        s += P(S, 'M200 30 C214 30 222 40 226 54 L230 270 L300 270 L300 30 Z', { f: 'warn-soft', s: 'none', o: 0.5 }) + P(S, 'M300 30 L300 270', { s: 'warn', w: 2 });
        s += P(S, 'M150 40 L150 270M200 40 L200 270', { s: 'clin', w: 3 });
        for (let y = 60; y < 268; y += 20) s += P(S, `M200 ${y} q8 6 0 12`, { s: 'clin', w: 4 }) + P(S, `M150 ${y} q-6 6 0 12`, { s: 'clin', w: 2, o: 0.6 });
        s += R(S, 140, 28, 70, 18, { f: 'clin-soft', s: 'clin', r: 6 }) + S.t(110, 40, 'Laringe', { a: 'end', c: 'k m' });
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
        s += S.t(110, 92, 'TET', { a: 'end', c: 'k b', renk: 'basic' }) + S.t(312, 110, 'Traqueostomía', { c: 'k b', renk: 'accent' }) + S.t(312, 182, 'Estoma', { c: 'k m' });
        return s;
      },
      izler: [
        { ad: 'ETCO₂ · cánula de traqueostomía', renk: 'accent', taban: true, v: 30, fn: (u) => (u < 4.2 ? 0 : kapno(u - 4.2, 2.5)) }
      ],
      not: (t) => (t < 2 ? 'Se retrae el TET hasta situarlo por encima del estoma' : t < 4.2 ? 'Colocación de la cánula de traqueostomía' : t < 6.5 ? 'ETCO₂ visible' : 'Ya puede retirarse el TET')
    }
  };
  VIZ.kl21b_birimler = (el) => SEKIL.sahne(el, {
    baslik: 'Riesgos propios de las unidades NORA', vb: [640, 300], vbDar: [380, 470], hareket: true, sure: 10,
    secenek: { id: 'b', ad: 'Unidad', liste: Object.keys(BIRIM).map((d) => ({ d, ad: BIRIM[d].ad })) },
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
    baslik: 'Zonas de seguridad sucesivas y disposición del equipo en la unidad de RM',
    giris: 'Dibujo esquemático. Toque las salas numeradas y el equipo para examinar los principios de seguridad en RM y NORA; para la física del imán y del quench, véase la lección Física 25. [[K7 s. 1772–1773]][[K7 s. 1778]]',
    gorunumler: [{
      ad: 'Plano cenital',
      resim: '../img/klinik/21b-mrg-zon.webp',
      en: 1024,
      boy: 577,
      noktalar: [
        { x: 186, y: 300, ad: 'Recepción exterior y área de acceso general', metin: 'Como las unidades remotas suelen diseñarse sin prever el servicio de anestesia, requieren planificación previa, una franja horaria reservada y comunicación bidireccional. [[K7 s. 1772–1773]]' },
        { x: 342, y: 232, ad: 'Sala de preparación del paciente previa a la exploración', metin: 'En niños y en adultos con claustrofobia, discapacidad del desarrollo o incapacidad para permanecer en decúbito supino o inmóviles se planifica sedación profunda o anestesia general (intubación/dispositivo supraglótico); se interroga por la presencia de implantes. [[K7 s. 1777–1778]]' },
        { x: 502, y: 205, ad: 'Carro de reanimación y desfibrilador', metin: 'Según los estándares de la ASA, en las áreas NORA deben estar disponibles el carro de reanimación, el desfibrilador y los fármacos de emergencia; no deben introducirse piezas ferromagnéticas en el campo magnético. [[K7 s. 1772–1773]][[K7 s. 1778]]' },
        { x: 612, y: 268, ad: 'Sala de control y monitorización', metin: 'Deben asegurarse equipo de monitorización adecuado, tomas eléctricas seguras, iluminación de respaldo y espacio de trabajo; todo el equipo se dispone de forma compatible con la seguridad del campo magnético. [[K7 s. 1772–1773]][[K7 s. 1778]]' },
        { x: 805, y: 232, ad: 'Sala de exploración de RM y túnel del imán', metin: 'Todos los materiales ferromagnéticos deben mantenerse fuera del campo magnético (por ejemplo, políticas que eviten la proyección de botellas de oxígeno hacia el escáner); el paciente no debe tener implantes que puedan interactuar, como marcapasos, clips vasculares, DAI o bombas de infusión. [[K7 s. 1778]]' },
        { x: 939, y: 345, ad: 'Equipo anestésico y de oxígeno compatible con el imán', metin: 'Se requieren equipo anestésico compatible con el imán utilizado, aspiración, evacuación de gases residuales y una fuente de oxígeno fiable con respaldo. [[K7 s. 1772–1773]][[K7 s. 1778]]' },
        { x: 806, y: 112, ad: 'Evacuación de criógenos y seguridad de las instalaciones', metin: 'Deben tenerse en cuenta los riesgos del campo magnético y cumplirse las normas vigentes sobre instalaciones y seguridad; para el imán superconductor y la física del quench, véase la lección Física 25. [[K7 s. 1773]]' }
      ]
    }]
  });

  /* =====================================================================
     5) TIPS: portal hipertansiyon → stent → 8 L parasentez (PICD)
     ===================================================================== */
  const RHV = [ [330, 74], [270, 84], [198, 99], [120, 122] ];
  const LHV = [ [330, 74], [370, 82], [408, 98] ];
  const MHV = [ [330, 74], [300, 110], [262, 140] ];
  const PVA = [ [250, 322], [240, 262], [228, 212] ];
  const RPV = [ [228, 212], [192, 188], [130, 170] ];
  const LPV = [ [228, 212], [270, 180], [310, 150] ];
  const KOR = [ [244, 292], [300, 266], [370, 240], [404, 216], [411, 196] ];
  const STENT = [ [192, 186], [198, 101] ];
  function karaciger(S, t, i) {
    const stent = i === 2, akHiz = stent ? 0.5 : 0.12;
    let s = '';
    const asit = i === 3 ? 1 - cl(t / 4) : i === 0 ? 1 : 0.2;
    if (asit > 0.02) s += P(S, `M14 ${330 - 64 * asit} q30 -8 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 L434 330 L14 330 Z`, { f: 'basic-soft', s: 'basic', w: 1, o: 0.7 });
    s += R(S, 396, 104, 30, 120, { f: 'warn-soft', s: 'warn', r: 12 });
    s += P(S, 'M60 124 C70 70 160 50 260 55 C340 58 400 62 430 80 C440 95 420 115 380 140 C330 175 260 220 180 236 C110 248 60 200 60 124 Z', { f: 'clin-soft', s: 'clin', w: 2 });
    s += tup(S, 'M330 0 L330 330', 'basic', 22);
    s += E(S, 330, 14, 40, 22, { f: 'basic-soft', s: 'basic', w: 2 });
    [RHV, MHV, LHV].forEach((v) => { s += tup(S, yol(v), 'basic', 11); });
    [PVA, RPV, LPV].forEach((v) => { s += tup(S, yol(v), 'accent', 14); });
    const vk = stent ? 6 : 12;
    s += tup(S, yol(KOR), 'accent', vk);
    for (let k = 0; k < 4; k++) s += E(S, 411, 116 + k * 26, vk * 0.6, vk * 0.9, { f: 'accent-soft', s: 'accent' });
    if (stent) {
      s += tup(S, yol(STENT), 'ok', 14);
      for (let y = 106; y < 180; y += 8) s += P(S, `M189 ${y} L201 ${y + 4} L189 ${y + 8}`, { s: 'ok', w: 1.2 });
    }
    /* akış noktaları */
    if (i !== 1) {
      s += S.akis(PVA, t, { renk: 'accent', n: 3, hiz: akHiz, r: 3.5 });
      if (stent) s += S.akis([ [228, 212], [192, 188], [198, 101], [270, 84], [330, 74], [330, 30] ], t, { renk: 'ok', n: 5, hiz: 0.45, r: 3.5 });
      else {
        s += S.akis(RPV, t, { renk: 'accent', n: 2, hiz: 0.1, r: 3 }) + S.akis(LPV, t, { renk: 'accent', n: 2, hiz: 0.1, r: 3 });
        s += S.akis(KOR, t, { renk: 'crit', n: 3, hiz: 0.35, r: 3.5 });
      }
      s += S.akis([ [330, 330], [330, 30] ], t, { renk: 'basic', n: 4, hiz: 0.3, r: 3.5 });
    } else {
      const u = cl(t / 3), tel = [ [330, -10], [330, 74], [270, 84], [200, 98] ];
      const pr = []; for (let v = 0; v <= u + 1e-6; v += 0.02) pr.push(S.boyunca(tel, Math.min(v, u)));
      s += S.cizgi(pr, { renk: 'ink', w: 3 });
      if (t > 3.2) { const k = cl((t - 3.2) / 1.5); s += S.cizgi([ [199, 100], [S.lerp(199, 192, k), S.lerp(100, 186, k)] ], { renk: 'crit', w: 2.4, kesik: true }); }
    }
    return s;
  }
  const tipsEt = (S, i) => {
    let s = S.t(346, 46, 'VCI → AD', { c: 'k m' }) + S.t(100, 110, 'Vena hepática', { a: 'end', c: 'k b', renk: 'basic' })
      + S.t(110, 188, 'Vena porta', { a: 'end', c: 'k b', renk: 'accent' }) + S.t(380, 316, 'Ascitis', { c: 'k m' }) + S.t(392, 246, 'Varices', { c: 'k b', renk: 'crit' });
    if (i === 2) s += S.t(184, 146, 'Stent', { a: 'end', c: 'k b', renk: 'ok' });
    if (i === 1) s += S.t(318, 60, 'Catéter VYI', { a: 'end', c: 'k b' });
    return s;
  };
  function gosterge(S, x, y, r, v, ad) {
    const a = Math.PI * (1 - cl(v));
    let s = P(S, `M${x - r} ${y} A${r} ${r} 0 0 1 ${x} ${y - r}`, { s: 'ok', w: 8 }) + P(S, `M${x} ${y - r} A${r} ${r} 0 0 1 ${x + r * 0.71} ${y - r * 0.71}`, { s: 'warn', w: 8 })
      + P(S, `M${x + r * 0.71} ${y - r * 0.71} A${r} ${r} 0 0 1 ${x + r} ${y}`, { s: 'crit', w: 8 });
    s += P(S, `M${x} ${y} L${(x + (r - 10) * Math.cos(a)).toFixed(1)} ${(y - (r - 10) * Math.sin(a)).toFixed(1)}`, { s: 'ink', w: 2.6 }) + E(S, x, y, 4, 4, { f: 'ink', s: 'ink' });
    return s + S.t(x, y + 20, ad, { a: 'middle', c: 'k b' });
  }
  function picd(S, x, y, w, t) {
    const bos = cl(t / 4), dil = cl((t - 3) / 2) * (1 - 0.6 * cl((t - 6) / 2)), raas = cl((t - 3) / 2) * (1 - 0.6 * cl((t - 6) / 2)), alb = cl((t - 6) / 1);
    let s = '';
    s += R(S, x, y, 34, 96, { f: 'paper', s: 'ink', r: 6 }) + R(S, x + 2, y + 2 + 92 * (1 - bos), 30, 92 * bos, { f: 'basic-soft', s: 'none', r: 4 });
    for (let k = 0; k <= 8; k += 2) s += P(S, `M${x + 34} ${y + 94 - k * 11.5}h6`, { s: 'ink', w: 1 }) + S.t(x + 44, y + 99 - k * 11.5, String(k), { c: 'k m' });
    s += S.t(x + 17, y + 116, (8 * bos).toFixed(1).replace('.', ',') + ' L', { a: 'middle', c: 'k b' });
    const ax = x + w - 46, ay = y + 30;
    s += E(S, ax, ay, 26 + 10 * dil, 26 + 10 * dil, { f: 'crit-soft', s: 'crit', w: 3 }) + E(S, ax, ay, 12 + 12 * dil, 12 + 12 * dil, { f: 'paper', s: 'crit' });
    s += S.t(ax, ay + 52, ['Vasodilatación', 'arteriolar'], { a: 'middle', c: 'k', lh: 15 });
    const ry = y + 140;
    s += S.t(x, ry, 'Eje SRAA', { c: 'k b' }) + R(S, x, ry + 8, w, 12, { f: 'line', s: 'none', r: 6 }) + R(S, x, ry + 8, w * (0.2 + 0.8 * raas), 12, { f: 'crit', s: 'none', r: 6 });
    s += G(R(S, x, ry + 34, 26, 40, { f: 'warn-soft', s: 'warn', r: 6 }) + R(S, x + 8, ry + 28, 10, 7, { f: 'warn', s: 'warn', r: 2 }) + S.t(x + 34, ry + 60, 'Albúmina', { c: 'k b', renk: 'warn' }), { o: 0.3 + 0.7 * alb });
    return s;
  }
  const TIPS_ADIM = [
    { ad: 'Hipertensión portal',
      metin: 'La sangre portal que no puede atravesar los sinusoides se dirige hacia las varices; la hemorragia por varices refractaria, la ascitis refractaria, el hidrotórax hepático, el síndrome de Budd–Chiari, el síndrome hepatorrenal, el síndrome hepatopulmonar y el puente al trasplante son indicaciones del TIPS. Caso: mujer de 58 años en lista de trasplante, con cirrosis criptogénica descompensada y ascitis refractaria. [[K7 s. 1779]]', r: 0 },
    { ad: 'Paracentesis de 8 L',
      metin: 'Antes de colocar el TIPS, el radiólogo drena unos 8 L de líquido ascítico. Una paracentesis de gran volumen puede causar disfunción circulatoria inducida por la paracentesis (DCIP), con una activación marcada del eje renina–angiotensina y un aumento de la vasodilatación arteriolar de la cirrosis; la albúmina puede atenuar este efecto. [[K7 s. 1780]]', r: 3 },
    { ad: 'Vía del catéter',
      metin: 'El catéter suele introducirse por la vena yugular interna, entra en la vena hepática y pasa a través del hígado hasta la vena porta. Por la inmovilidad prolongada, el riesgo de aspiración y la comorbilidad grave, con frecuencia se recomienda la anestesia general; en el caso se realizó una inducción de secuencia rápida con etomidato, fentanilo y succinilcolina. [[K7 s. 1779–1780]]', r: 1 },
    { ad: 'Stent abierto',
      metin: 'El stent intrahepático expandible abre un canal de baja resistencia entre la vena porta y la vena hepática; el flujo portal pasa parcial o totalmente a la VCI y a la circulación sistémica, y la presión portal disminuye de inmediato. Durante la intervención se monitoriza al paciente con un catéter arterial, se realizan con frecuencia gasometrías y controles de electrolitos y coagulación, y se tienen en cuenta las alteraciones farmacocinéticas. [[K7 s. 1779–1780]]', r: 2 }
  ].map((a) => ({ ...a, ciz: (S, t) => tipsCiz(S, faz(t, 9), a.r) }));
  function tipsCiz(S, t, i) {
    const dar = S.dar, k = dar ? 0.8 : 1, ox = dar ? 14 : 0, oy = dar ? 26 : 12;
    let s = G(karaciger(S, t, i) + tipsEt(S, i), { tr: `translate(${ox} ${oy}) scale(${k})` });
    const px = dar ? 20 : 470, py = dar ? 316 : 26, pw = dar ? 340 : 160;
    if (i < 3) {
      const pb = i === 2 ? 0.95 - 0.65 * cl(t / 2) : 0.92;
      s += S.t(px, py + 4, 'Presión portal', { c: 'b k' }) + gosterge(S, px + (dar ? 80 : 80), py + 90, 60, pb, i === 2 ? 'descompresión' : 'alta');
      const ly = dar ? py + 20 : py + 150, lx = dar ? px + 180 : px;
      const sat = [ ['accent', 'Flujo portal'], ['basic', 'Flujo venoso sistémico'], ['crit', 'Desvío a varices'], ['ok', 'Flujo por stent'] ];
      sat.forEach(([r, ad], j) => { s += E(S, lx + 6, ly + 14 + j * 22, 5, 5, { f: r, s: r }) + S.t(lx + 18, ly + 19 + j * 22, ad, { c: 'k' }); });
      if (i === 1) s += S.t(dar ? lx : px, dar ? ly + 110 : py + 260, ['AG + inducción', 'de secuencia rápida'], { c: 'k b', renk: 'clin', lh: 16 });
    } else {
      s += S.t(px, py + 4, 'Mecanismo de la DCIP', { c: 'b k' }) + picd(S, px, py + 20, dar ? 300 : pw, t);
    }
    return s;
  }
  VIZ.kl21b_tips = (el) => SEKIL.adim(el, {
    baslik: 'TIPS: desviación del flujo portal y paracentesis de 8 L', vb: [640, 352], vbDar: [380, 570], oto: false, hareket: true,
    adimlar: TIPS_ADIM
  });
})();
/* Ders 21b: Ameliyathane dışı anestezi (NORA): MRG, endoskopi ve girişimsel birimler */
