(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak çizim yardımcıları ---------- */
  const P = (S, d, fill, stroke, w = 1.6, ek = '') =>
    `<path d="${d}" style="fill:${S.renk(fill || 'none')};stroke:${S.renk(stroke || 'none')};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ek}"/>`;
  const R = (S, x, y, w, h, fill, stroke, rx = 2, sw = 1.2, ek = '') =>
    `<rect x="${S.f(x)}" y="${S.f(y)}" width="${S.f(w)}" height="${S.f(h)}" rx="${rx}" style="fill:${S.renk(fill || 'none')};stroke:${S.renk(stroke || 'none')};stroke-width:${sw}${ek}"/>`;
  const E = (S, x, y, rx, ry, fill, stroke, sw = 1.4, op = 1) =>
    `<ellipse cx="${S.f(x)}" cy="${S.f(y)}" rx="${S.f(rx)}" ry="${S.f(ry)}" style="fill:${S.renk(fill || 'none')};stroke:${S.renk(stroke || 'none')};stroke-width:${sw};opacity:${op}"/>`;
  const G = (x, y, k, ic, op = 1) => `<g transform="translate(${x} ${y}) scale(${k})" style="opacity:${op}">${ic}</g>`;
  const ARTI = 'M-5 -13h10v8h8v10h-8v8h-10v-8h-8v-10h8Z';
  /* karar eşkenar dörtgeni */
  function elmas(S, cx, cy, hw, hh, yazi, o = {}) {
    return P(S, `M${cx} ${cy - hh}L${cx + hw} ${cy}L${cx} ${cy + hh}L${cx - hw} ${cy}Z`, o.dolgu || 'paper', o.renk || 'line', o.w || 1.6)
      + S.t(cx, cy + 5 - ((yazi.length - 1) * 16) / 2, yazi, { a: 'middle', c: 'b k', lh: 16 });
  }
  /* onay / ret rozeti */
  function isaret(S, x, y, durum) {
    const r = durum === 1 ? 'ok' : durum === 0 ? 'crit' : 'muted';
    const ic = durum === 1 ? `M${x - 4.5} ${y}l3 3.5 6-7` : durum === 0 ? `M${x - 4} ${y - 4}l8 8M${x + 4} ${y - 4}l-8 8` : `M${x - 4} ${y}h8`;
    return S.daire(x, y, 10, { dolgu: r === 'muted' ? 'chip' : r + '-soft', renk: r, w: 1.4 }) + P(S, ic, 'none', r, 2.2);
  }

  /* ---------- 1) günübirlik cerrahi ortamı: binalar + hazır kaynaklar ---------- */
  VIZ.kl21a_ortam = (el) => SEKIL.sahne(el, {
    baslik: 'Elección del entorno de cirugía ambulatoria', vb: [640, 360], vbDar: [380, 460], hareket: true, sure: 6,
    secenek: { id: 'm', ad: 'Entorno asistencial', liste: ORT_SIR.map((d) => ({ d, ad: ORTAM[d].ad })) },
    ciz: ortamCiz,
    metin: (p) => ORTAM[p.m].metin
  });

  function binaOfis(S, F, K) {
    let s = R(S, -46, -74, 92, 74, F, K, 3) + R(S, -52, -81, 104, 8, K, K, 2, 1);
    [-62, -40].forEach((y) => [-36, -8, 20].forEach((x) => { s += R(S, x, y, 16, 13, 'paper', K, 1.5, 1); }));
    return s + R(S, -9, -23, 18, 23, 'paper', K, 1.5, 1);
  }
  function binaASC(S, F, K) {
    let s = R(S, -62, -58, 124, 58, F, K, 3) + R(S, -67, -65, 134, 8, K, K, 2, 1);
    [-54, -38, 22, 38].forEach((x) => { s += R(S, x, -46, 14, 14, 'paper', K, 1.5, 1); });
    s += P(S, 'M-26 -34L26 -34L32 -27L-32 -27Z', K, K, 1);
    return s + R(S, -14, -26, 28, 26, 'accent-soft', K, 1.5, 1) + P(S, 'M0 -26V0', 'none', K, 1);
  }
  function binaKule(S, F, K, x0, w, h) {
    let s = R(S, x0, -h, w, h, F, K, 3) + R(S, x0 - 4, -h - 7, w + 8, 8, K, K, 2, 1);
    for (let y = -h + 12; y < -30; y += 22) for (let x = x0 + 8; x < x0 + w - 14; x += 20) s += R(S, x, y, 12, 11, 'paper', K, 1.5, 1);
    s += G(x0 + w / 2, -h - 22, 1, P(S, ARTI, 'crit', 'crit', 1));
    return s + R(S, x0 + w / 2 - 15, -24, 30, 24, 'accent-soft', K, 1.5, 1);
  }
  function binaHastaneASC(S, F, K) {
    let s = binaKule(S, F, K, 2, 60, 112);
    s += R(S, -66, -50, 64, 50, F, K, 3) + R(S, -70, -56, 70, 7, K, K, 2, 1);
    [-58, -40].forEach((x) => { s += R(S, x, -40, 13, 13, 'paper', K, 1.5, 1); });
    return s + R(S, -24, -22, 18, 22, 'accent-soft', K, 1.5, 1) + R(S, -4, -34, 8, 18, K, K, 1, 1);
  }
  const binaHastane = (S, F, K) => binaKule(S, F, K, -54, 108, 132);
  function ambulans(S) {
    return P(S, 'M-34 10L-34 -16L10 -16L10 -6L22 -6L34 4L34 10Z', 'paper', 'ink', 1.6)
      + R(S, 13, -3, 12, 7, 'accent-soft', 'ink', 1, 1) + G(-12, -3, 0.6, P(S, ARTI, 'crit', 'crit', 1))
      + S.daire(-20, 12, 6, { dolgu: 'ink', renk: 'ink' }) + S.daire(22, 12, 6, { dolgu: 'ink', renk: 'ink' });
  }
  const IKON = {
    hy: (S) => R(S, -26, -24, 12, 40, 'line', 'ink', 4, 1.4) + R(S, -32, -30, 26, 14, 'ink', 'ink', 2, 1)
      + R(S, -29, -27, 20, 8, 'accent-soft', 'none', 1, 0)
      + P(S, 'M-14 12C8 12 24 4 32 -10L27 -12C20 0 6 6 -14 6Z', 'line', 'ink', 1.4),
    kat: (S) => P(S, 'M-8 -26A28 28 0 1 0 -8 26', 'none', 'muted', 8) + R(S, -16, -34, 18, 10, 'basic-soft', 'ink', 2, 1.2)
      + R(S, -16, 24, 18, 8, 'basic-soft', 'ink', 2, 1.2) + R(S, -36, -4, 74, 6, 'paper', 'ink', 2, 1.3) + R(S, 18, 2, 7, 18, 'line', 'ink', 1, 1),
    yat: (S) => R(S, -32, -8, 64, 10, 'basic-soft', 'ink', 3, 1.3) + E(S, -22, -11, 9, 4, 'paper', 'ink', 1.2)
      + R(S, -37, -22, 6, 32, 'line', 'ink', 2, 1.2) + R(S, 31, -14, 6, 24, 'line', 'ink', 2, 1.2)
      + P(S, 'M-34 6H34M-28 6V14M28 6V14', 'none', 'ink', 1.6) + S.daire(-28, 17, 3.5, { dolgu: 'ink' }) + S.daire(28, 17, 3.5, { dolgu: 'ink' }),
    nak: (S) => ambulans(S)
  };
  const KAYNAK = [ ['hy', 'Equipo para vía aérea difícil', ['Equipo para', 'vía aérea difícil']], ['kat', 'Hemodinámica · stent', ['Hemodinámica', '· stent']],
    ['yat', 'Posibilidad de ingreso', ['Posibilidad', 'de ingreso']], ['nak', 'Protocolo de traslado', ['Protocolo', 'de traslado']]];
  const ORTAM = {
    ofis: { ad: 'En consulta', kisa: 'Consulta', dar: ['En', 'consulta'], bina: binaOfis, renk: 'warn', k: { hy: 0, kat: 0, yat: 0, nak: 1 },
      metin: 'La anestesia en consulta se aplica con frecuencia en procedimientos estéticos y dentales; el paciente con vía aérea difícil no es un candidato adecuado para la consulta. La acreditación exige equipo de urgencia, fármacos de SVA, dantroleno, emulsión lipídica IV, protocolo de traslado y un acuerdo de ingreso/aceptación en un hospital cercano; ante una complicación, el paciente se traslada al hospital en ambulancia. [[K7 s. 1754–1755]][[K7 s. 1771]]' },
    bagimsiz: { ad: 'ASC independiente', kisa: 'ASC independiente', dar: ['ASC', 'independiente'], bina: binaASC, renk: 'accent', k: { hy: 1, kat: 0, yat: 0, nak: 1 },
      metin: 'En un centro de cirugía ambulatoria (ASC) independiente pueden aceptarse pacientes ASA 3 bien controlados; la vía aérea difícil solo se maneja si se dispone de mascarilla laríngea de intubación, videolaringoscopio, personal experimentado adicional y capacidad para realizar una traqueostomía o cricotiroidotomía urgente. Servicios hospitalarios como la sala de hemodinámica y el stent urgente no están disponibles de inmediato. [[K7 s. 1755–1756]][[K7 s. 1771]]' },
    hastane_asc: { ad: 'ASC hospitalario', kisa: 'ASC hospitalario', dar: ['ASC', 'hospitalario'], bina: binaHastaneASC, renk: 'ok', k: { hy: 1, kat: 1, yat: 1, nak: 2 },
      metin: 'El ASC integrado en el hospital ofrece al paciente con comorbilidad inestable, como insuficiencia cardiaca descompensada o hipertensión no controlada, tanto la comodidad ambulatoria como los recursos del hospital; si se necesita más atención es posible el ingreso, pero el coste aumenta. [[K7 s. 1756]]' },
    yatak: { ad: 'Hospital / ingreso', kisa: 'Hospital (ingreso)', dar: ['Hospital', '(ingreso)'], bina: binaHastane, renk: 'crit', k: { hy: 1, kat: 1, yat: 1, nak: 2 },
      metin: 'Los pacientes ASA 4–5 en general no son candidatos ambulatorios; si hay preocupación por el manejo de la vía aérea, o si el procedimiento conlleva riesgo de hemorragia o de compromiso de la vía aérea, o requiere cuidados postoperatorios especiales, el paciente se trata mejor en el entorno hospitalario. [[K7 s. 1755–1756]]' }
  };
  const ORT_SIR = ['ofis', 'bagimsiz', 'hastane_asc', 'yatak'];
  function ortamCiz(S, t, p) {
    const dar = S.dar, sec = ORTAM[p.m];
    const L = dar ? { cx: [50, 140, 238, 332], by: 150, k: 0.62, ok: 16 } : { cx: [80, 236, 398, 558], by: 212, k: 1, ok: 24 };
    let s = '';
    /* üstte kaynak–maliyet ekseni */
    s += S.ok([ [16, L.ok], [S.w - 16, L.ok] ], { renk: 'muted', w: 1.6 });
    s += S.t(S.w / 2, L.ok - 6, dar ? 'recursos hospitalarios y coste →' : 'recursos hospitalarios · flexibilidad de ingreso · coste →', { a: 'middle', c: 'k m' });
    /* zemin ve yol */
    s += P(S, `M10 ${L.by}H${S.w - 10}`, 'none', 'line', 2);
    s += P(S, `M10 ${L.by + 10}H${S.w - 10}`, 'none', 'line', 1, ';stroke-dasharray:10 8');
    ORT_SIR.forEach((k, i) => {
      const on = k === p.m, o = ORTAM[k];
      s += G(L.cx[i], L.by, L.k, o.bina(S, on ? o.renk + '-soft' : 'paper', on ? o.renk : 'muted'), on ? 1 : 0.55);
      if (on) s += P(S, `M${L.cx[i] - 40} ${L.by + 4}H${L.cx[i] + 40}`, 'none', o.renk, 4);
      s += S.t(L.cx[i], L.by + (dar ? 22 : 26), dar ? o.dar : o.kisa, { a: 'middle', c: on ? 'b k' : 'k m', lh: 17 });
    });
    /* hareket: nakil (ambulans) ya da hastane içi yatış */
    const i = ORT_SIR.indexOf(p.m), u = ((t || 0) / 6) % 1;
    if (i < 2) {
      const yol = [ [L.cx[i] + 20, L.by + 10], [L.cx[3] - 30, L.by + 10] ];
      const q = S.boyunca(yol, u);
      s += S.akis(yol, t, { renk: 'crit', n: 3, hiz: 0.16, r: 3 });
      s += G(S.f(q[0]), S.f(q[1] - 8), dar ? 0.45 : 0.6, ambulans(S));
    } else if (i === 2) {
      s += S.akis([ [L.cx[2] - 30 * L.k, L.by - 12 * L.k], [L.cx[2] + 30 * L.k, L.by - 12 * L.k], [L.cx[2] + 30 * L.k, L.by - 80 * L.k] ], t, { renk: 'ok', n: 3, hiz: 0.25, r: 3 });
    }
    /* seçilen ortamda hazır kaynaklar */
    const py = dar ? 196 : 250, ph = dar ? 256 : 100;
    s += R(S, 10, py, S.w - 20, ph, 'paper', sec.renk, 10, 1.6);
    s += S.t(22, py + 20, sec.kisa + ': ¿disponible en el centro?', { c: 'b k' });
    KAYNAK.forEach(([id, ad, adDar], j) => {
      const x = dar ? (j % 2 ? 278 : 100) : 120 + j * 150, y = dar ? py + 70 + Math.floor(j / 2) * 118 : py + 52;
      const d = sec.k[id];
      s += G(x, y, 1, IKON[id](S), d === 0 ? 0.4 : 1) + isaret(S, x + 40, y - 22, d);
      s += S.t(x, y + (dar ? 46 : 44), dar ? adDar : ad, { a: 'middle', c: 'k' + (d === 0 ? ' m' : '') });
    });
    return s;
  }

  /* ---------- 2) STOP-Bang göstergesi ve SAMBA karar ağacı (Şekil 44–1) ---------- */
  VIZ.kl21a_stopbang = (el) => SEKIL.sahne(el, {
    baslik: 'Cribado con STOP-Bang y árbol de decisión de la SAMBA para la AOS', vb: [640, 364], vbDar: [380, 612],
    secenek: { id: 'd', ad: 'Escenario clínico', liste: Object.keys(SAMBA).map((d) => ({ d, ad: SAMBA[d].ad })) },
    param: [{ id: 'sb', ad: 'Número de respuestas afirmativas de STOP-Bang', min: 0, max: 8, adim: 1, deger: 4, birim: '/ 8' }],
    ciz: stopbangCiz,
    metin: (p) => {
      const tier = p.sb >= 5 ? '5–8 respuestas afirmativas indican una alta probabilidad de AOS de moderada a grave. [[K7 s. 1761]]' : p.sb >= 3 ? '3 o más respuestas afirmativas indican un riesgo alto de AOS. [[K7 s. 1761]]' : 'Menos de 3 respuestas afirmativas indican un riesgo bajo de AOS; la rama de «AOS probable» (línea discontinua) no se aplica a este paciente. [[K7 s. 1761]]';
      return tier + ' ' + SAMBA[p.d].metin;
    }
  });

  const SB_HARF = ['S', 'T', 'O', 'P', 'B', 'A', 'N', 'G'];
  const SB_KUSAK = (i) => (i < 2 ? 'ok' : i < 4 ? 'warn' : 'crit');
  function sbGosterge(S, cx, cy, r, sb) {
    const th = 26;
    let s = '';
    const nk = (a, rr) => [cx + rr * Math.cos(a), cy + rr * Math.sin(a)];
    for (let i = 0; i < 8; i++) {
      const a0 = Math.PI + (i * Math.PI) / 8 + 0.012, a1 = Math.PI + ((i + 1) * Math.PI) / 8 - 0.012;
      const [x1, y1] = nk(a0, r), [x2, y2] = nk(a1, r), [x3, y3] = nk(a1, r - th), [x4, y4] = nk(a0, r - th);
      const on = i < sb, z = SB_KUSAK(i);
      s += `<path d="M${S.f(x1)} ${S.f(y1)}A${r} ${r} 0 0 1 ${S.f(x2)} ${S.f(y2)}L${S.f(x3)} ${S.f(y3)}A${r - th} ${r - th} 0 0 0 ${S.f(x4)} ${S.f(y4)}Z" style="fill:${S.renk(on ? z : z + '-soft')};stroke:${S.renk(z)};stroke-width:1.2;opacity:${on ? 1 : 0.55}"/>`;
      const [lx, ly] = nk((a0 + a1) / 2, r + 15);
      s += S.t(lx, ly + 5, SB_HARF[i], { a: 'middle', c: on ? 'b' : 'm' });
    }
    [ [2, '3'], [4, '5']].forEach(([k, e]) => {
      const a = Math.PI + (k * Math.PI) / 8, [x1, y1] = nk(a, r + 4), [x2, y2] = nk(a, r - th - 6), [tx, ty] = nk(a, r - th - 18);
      s += P(S, `M${S.f(x1)} ${S.f(y1)}L${S.f(x2)} ${S.f(y2)}`, 'none', 'ink', 2) + S.t(tx, ty + 5, '≥' + e, { a: 'middle', c: 'b k' });
    });
    const a = Math.PI + (sb * Math.PI) / 8, [nx, ny] = nk(a, r - th - 32);
    s += P(S, `M${cx} ${cy}L${S.f(nx)} ${S.f(ny)}`, 'none', 'ink', 3.4) + S.daire(cx, cy, 7, { dolgu: 'ink', renk: 'ink' });
    return s;
  }
  const SAMBA = {
    bilinen: { ad: 'AOS conocida · con CPAP', kol: 'L', d1: true, d2: true,
      metin: 'En un paciente con AOS conocida, si las enfermedades concomitantes están optimizadas y puede usar CPAP tras el alta, puede continuarse con la cirugía ambulatoria. [[K7 s. 1763]]' },
    bilinen_yok: { ad: 'AOS conocida · sin CPAP', kol: 'L', d1: true, d2: false,
      metin: 'Si el paciente con AOS conocida no puede usar CPAP tras el alta, el árbol de decisión pasa a la rama no apta para cirugía ambulatoria; la SASM también recomienda mantener la PAP prescrita durante los periodos de sueño mientras dure el ingreso. [[K7 s. 1762–1763]]' },
    olasi: { ad: 'AOS probable · analgesia sin opioides', kol: 'R', d1: true, d2: true,
      metin: 'En un paciente con AOS probable, si las enfermedades concomitantes están optimizadas y el dolor postoperatorio puede controlarse sobre todo con analgésicos no opioides, puede considerarse la cirugía ambulatoria. [[K7 s. 1763]]' },
    olasi_opioid: { ad: 'AOS probable · opioide necesario', kol: 'R', d1: true, d2: false,
      metin: 'Si en un paciente con AOS probable el dolor no puede controlarse con métodos no opioides, el árbol de decisión pasa a la rama no ambulatoria; los opioides pueden aumentar el riesgo de complicaciones respiratorias en estos pacientes. [[K7 s. 1763–1764]]' },
    kontrolsuz: { ad: 'Comorbilidad no optimizada', kol: 'B', d1: false, d2: null,
      metin: 'El paciente con AOS conocida o probable cuyas enfermedades concomitantes no están optimizadas no es apto para cirugía ambulatoria; se considera una evaluación cardiopulmonar adicional y optimización (SASM: síndromes de hipoventilación, hipertensión pulmonar grave, hipoxemia en reposo). [[K7 s. 1762–1763]]' }
  };
  function sambaAgac(S, L, p) {
    const sc = SAMBA[p.d], { x0, x1, cL, cR, hw, hh, y0 } = L;
    const zayif = sc.kol === 'R' && p.sb < 3;
    const yD1 = y0 + (S.dar ? 122 : 116), yD2 = y0 + (S.dar ? 214 : 198), yY = y0 + (S.dar ? 270 : 248), yK = y0 + (S.dar ? 324 : 296);
    const kenar = (pts, aktif, renk) => S.ok(pts, aktif ? { renk, w: 3, kesik: zayif } : { renk: 'line', w: 1.4 });
    const mid = (x0 + x1) / 2;
    let s = S.kutu(x0 + 4, y0, x1 - x0 - 8, 30, { yazi: 'AOS · plan de cirugía ambulatoria', yc: 'b k', dolgu: 'basic-soft', renk: 'basic' });
    [ ['L', cL, 'AOS conocida'], ['R', cR, 'AOS probable · SB ≥3']].forEach(([k, c, ad]) => {
      const aktif = sc.kol === k || sc.kol === 'B';
      s += kenar([ [mid, y0 + 30], [mid, y0 + 38], [c, y0 + 38], [c, y0 + 45] ], aktif, 'accent');
      s += S.rozet(c, y0 + 58, ad, { dolgu: aktif ? 'accent-soft' : 'paper', renk: aktif ? 'accent' : 'line', w: S.dar ? 166 : 150 });
      s += kenar([ [c, y0 + 70], [c, yD1 - hh] ], aktif, 'accent');
      s += elmas(S, c, yD1, hw, hh, ['¿Comorbilidad', 'optimizada?'], { dolgu: aktif ? 'paper' : 'paper', renk: aktif ? 'accent' : 'line', w: aktif ? 2.2 : 1.4 });
      const ev1 = aktif && sc.d1, ev2 = ev1 && sc.kol === k && sc.d2;
      const ray = k === 'L' ? c - hw : c + hw, yon = k === 'L' ? 'start' : 'end', tx = k === 'L' ? ray + 4 : ray - 4;
      s += kenar([ [c, yD1 + hh], [c, yD2 - hh] ], ev1, 'ok') + S.t(c + 7, yD1 + hh + 14, 'Sí', { c: 'k b', renk: ev1 ? 'ok' : 'muted' });
      s += elmas(S, c, yD2, hw, hh, k === 'L' ? ['CPAP', '¿Puede usarla?'] : ['¿Analgesia', 'sin opioides?'], { renk: ev1 ? 'accent' : 'line', w: ev1 ? 2.2 : 1.4 });
      s += kenar([ [c, yD2 + hh], [c, yY] ], ev2, 'ok') + S.t(c + 7, yD2 + hh + 13, 'Sí', { c: 'k b', renk: ev2 ? 'ok' : 'muted' });
      s += S.kutu(c - 62, yY, 124, 34, { yazi: 'Apto para cirugía amb.', yc: 'b k', dolgu: ev2 ? 'ok-soft' : 'paper', renk: ev2 ? 'ok' : 'line', w: ev2 ? 2.4 : 1.2, kesik: ev2 && zayif });
      const h1 = aktif && !sc.d1, h2 = ev1 && sc.kol === k && sc.d2 === false;
      s += P(S, `M${ray} ${yD1}V${yD2}`, 'none', h1 ? 'crit' : 'line', h1 ? 3 : 1.4);
      s += kenar([ [ray, yD2], [ray, yK] ], h1 || h2, 'crit');
      s += S.t(tx, yD1 + hh + 14, 'No', { a: yon, c: 'k b', renk: h1 ? 'crit' : 'muted' });
      s += S.t(tx, yD2 + hh + 13, 'No', { a: yon, c: 'k b', renk: h2 ? 'crit' : 'muted' });
    });
    const red = sc.d1 === false || sc.d2 === false;
    s += S.kutu(x0 + 4, yK, x1 - x0 - 8, 32, { yazi: 'No apto para cirugía ambulatoria', yc: 'b k', dolgu: red ? 'crit-soft' : 'paper', renk: red ? 'crit' : 'line', w: red ? 2.4 : 1.2, kesik: red && zayif });
    return s;
  }
  function stopbangCiz(S, t, p) {
    const dar = S.dar, z = p.sb >= 5 ? 'crit' : p.sb >= 3 ? 'warn' : 'ok';
    const tier = p.sb >= 5 ? '5–8: AOS moderada-grave probable' : p.sb >= 3 ? '≥3: riesgo alto de AOS' : '<3: riesgo bajo de AOS';
    let s = '';
    if (dar) {
      s += S.t(16, 20, 'STOP-Bang', { c: 'b' }) + S.t(364, 20, p.sb + ' / 8 positivos', { a: 'end', c: 'b' });
      s += sbGosterge(S, 190, 168, 118, p.sb);
      s += S.rozet(190, 204, tier, { dolgu: z + '-soft', renk: z, w: 270 });
      s += S.t(190, 236, 'Figura 44–1 · Árbol de decisión de la SAMBA', { a: 'middle', c: 'b k m' });
      s += sambaAgac(S, { x0: 8, x1: 372, cL: 104, cR: 276, hw: 84, hh: 40, y0: 250 }, p);
    } else {
      s += R(S, 8, 8, 266, 348, 'paper', 'line', 12, 1.2);
      s += S.t(22, 32, 'STOP-Bang', { c: 'b' }) + S.t(260, 32, p.sb + ' / 8', { a: 'end', c: 'b' });
      s += sbGosterge(S, 141, 192, 106, p.sb);
      s += S.rozet(141, 228, tier, { dolgu: z + '-soft', renk: z, w: 236 });
      [ ['ok', '<3 riesgo bajo'], ['warn', '≥3 riesgo alto de AOS'], ['crit', '5–8 AOS moderada-grave probable']].forEach(([r, y], k) => {
        s += R(S, 26, 262 + k * 28, 14, 14, r + '-soft', r, 3, 1.4) + S.t(48, 274 + k * 28, y, { c: 'k' });
      });
      s += sambaAgac(S, { x0: 284, x1: 636, cL: 376, cR: 544, hw: 76, hh: 34, y0: 16 }, p);
    }
    return s;
  }

  /* ---------- 3) CIED ve elektrocerrahi: akım yolu, EMI ve EKG ---------- */
  VIZ.kl21a_cied = (el) => SEKIL.sahne(el, {
    baslik: 'DCIE y electrocirugía: recorrido de la corriente, IEM y manejo', vb: [640, 336], vbDar: [380, 548], hareket: true, sure: 8,
    secenek: { id: 'c', ad: 'Elegir caso', liste: Object.keys(CIED).map((d) => ({ d, ad: CIED[d].ad })) },
    ciz: ciedCiz,
    metin: (p) => CIED[p.c].metin
  });

  const KALP = 'M-22 -46C-58 -44 -66 -6 -56 22C-46 50 -8 66 34 74C52 76 66 62 64 40C72 2 58 -34 28 -48C14 -54 -6 -52 -22 -46Z';
  const CIED = {
    icd: { ad: 'DAI · monopolar', cihaz: 'DAI', tip: [118, 236], mono: true, mod: ['Funciones antitaquicardia', 'suspendidas'], mr: 'warn',
      plan: [ ['Antes', 'suspender antitaquicardia'], ['Durante', 'monitor + desfibrilador listo'], ['Después', '¿sigue desactivado? → interrogar']],
      metin: 'Según la guía ASA de 2020, si la electrocirugía puede causar interferencia electromagnética (IEM), las funciones antitaquicardia del DAI se suspenden mientras el paciente permanezca en un entorno monitorizado; durante este tiempo siempre hay un desfibrilador externo disponible. [[K7 s. 1764–1765]]' },
    pacer: { ad: 'Dependiente de marcapasos · por encima del ombligo', cihaz: 'Dependiente de marcapasos', tip: [118, 236], mono: true, mod: ['Modo de estimulación', 'asíncrono'], mr: 'accent',
      plan: [ ['Antes', 'estimulación → modo asíncrono'], ['Durante', 'placa: corriente lejos del DCIE'], ['Después', 'interrogar si hubo IEM cercana']],
      metin: 'Si se planifica electrocirugía monopolar por encima del ombligo, en el paciente dependiente de marcapasos la estimulación se pasa al modo asíncrono; la placa de retorno se coloca de modo que la corriente no pase cerca del dispositivo ni de los cables. En el ECG, pese a la interferencia, los estímulos a intervalos fijos continúan. [[K7 s. 1765]]' },
    bipolar: { ad: 'Electrocirugía bipolar', cihaz: 'DCIE', tip: [118, 236], mono: false, mod: ['Electrocirugía', 'bipolar (preferible)'], mr: 'ok',
      plan: [ ['Antes', 'elegir bipolar si es posible'], ['Durante', 'corriente entre las dos puntas'], ['Después', 'ver criterios de interrogación']],
      metin: 'La ASA recomienda la electrocirugía bipolar cuando sea posible. [[K7 s. 1765]] Que la corriente del dibujo permanezca entre las dos puntas es una explicación esquemática del mecanismo; el libro solo contiene la recomendación.' },
    yakin: { ad: 'Cerca del generador · urgencia', cihaz: 'DCIE (urgencia)', tip: [262, 98], mono: true, mod: ['Dispositivo', 'no evaluado'], mr: 'crit',
      plan: [ ['Antes', 'urgencia: sin evaluación'], ['Durante', 'IEM cerca del generador/cable'], ['Después', 'interrogar el dispositivo']],
      metin: 'El dispositivo se interroga en el postoperatorio si se operó de urgencia sin oportunidad de evaluación, si se sospecha que la función antitaquicardia quedó desactivada o que se administró tratamiento, o si hubo interferencias electromagnéticas importantes o un procedimiento invasivo cerca del generador o de los cables, o grandes desplazamientos de líquidos. [[K7 s. 1765]]' }
  };
  function ekg(S, x0, x1, y0, h, t, c) {
    const T = 4, n = 220, by = y0 + h * 0.62, A = h * 0.5;
    const pace = c === 'pacer', gur = CIED[c].mono;
    const v = (tt) => {
      const f = tt % 0.8;
      let y = 0;
      if (pace) {
        if (f > 0.25 && f < 0.36) y = 0.85 * Math.sin(((f - 0.25) / 0.11) * Math.PI);
        if (f > 0.48 && f < 0.66) y -= 0.25 * Math.sin(((f - 0.48) / 0.18) * Math.PI);
      } else {
        if (f > 0.08 && f < 0.18) y = 0.12 * Math.sin(((f - 0.08) / 0.1) * Math.PI);
        if (f > 0.235 && f < 0.255) y = -0.12;
        if (f >= 0.255 && f < 0.285) y = 1 - Math.abs(f - 0.27) * 50;
        if (f >= 0.285 && f < 0.305) y = -0.25;
        if (f > 0.42 && f < 0.6) y = 0.25 * Math.sin(((f - 0.42) / 0.18) * Math.PI);
      }
      if (gur && tt < 2.4) y += 0.32 * Math.sin(tt * 210) + 0.18 * Math.sin(tt * 97);
      return y;
    };
    const pts = [];
    for (let k = 0; k <= n; k++) { const tt = (k / n) * T; pts.push([x0 + (k / n) * (x1 - x0), by - A * v(tt)]); }
    let s = R(S, x0 - 6, y0, x1 - x0 + 12, h, 'paper', 'line', 6, 1.2);
    if (gur) s += R(S, x0, y0 + 3, (2.4 / T) * (x1 - x0), h - 6, 'warn-soft', 'none', 3, 0);
    s += S.cizgi(pts, { renk: 'ink', w: 1.5 });
    if (pace) for (let b = 0; b < 5; b++) { const x = x0 + ((b * 0.8 + 0.24) / T) * (x1 - x0); s += P(S, `M${S.f(x)} ${S.f(by + 6)}V${S.f(y0 + 6)}`, 'none', 'accent', 1.8); }
    const cx = x0 + (((t || 0) % T) / T) * (x1 - x0);
    s += R(S, cx, y0 + 2, 6, h - 4, 'paper', 'none', 0, 0);
    if (gur) s += S.t(x0, y0 + h + 16, 'con el bisturí activo: artefacto de IEM', { c: 'k m' });
    return s;
  }
  function ciedSahne(S, t, c) {
    const o = CIED[c], icd = c === 'icd', gx = 300, gy = 66, T = o.tip;
    const acik = ((t || 0) % 4) < 2.4;
    let s = '';
    /* kalp (önden) */
    s += G(165, 150, 1, P(S, KALP, 'crit-soft', 'crit', 1.8)
      + P(S, 'M-12 -48C-14 -88 34 -98 42 -66L42 -42', 'none', 'crit', 14) + P(S, 'M-12 -48C-14 -88 34 -98 42 -66L42 -42', 'none', 'crit-soft', 9)
      + R(S, -37, -96, 14, 52, 'basic-soft', 'basic', 4, 1.4)
      + P(S, 'M2 -40C6 0 16 40 34 70', 'none', 'crit', 1.2, ';stroke-dasharray:4 4')
      + P(S, 'M-56 12C-30 2 -10 -8 6 -36', 'none', 'crit', 1, ';opacity:.6'));
    s += S.t(108, 128, 'VCS', { a: 'end', c: 'k m' }) + S.t(232, 220, 'VD', { c: 'k m' });
    /* kablo ve jeneratör */
    const kablo = `M${gx - 12} ${gy - 12}C250 26 150 18 135 58L135 104C135 150 168 194 193 205`;
    s += P(S, kablo, 'none', 'ink', 2.6);
    if (icd) s += P(S, 'M139 150C146 176 166 196 186 203', 'none', 'ink', 6);
    s += S.daire(193, 205, 4, { dolgu: 'ink', renk: 'ink' });
    const gw = icd ? 58 : 46, gh = icd ? 44 : 34;
    s += R(S, gx - gw / 2, gy - gh / 2, gw, gh, 'chip', 'muted', 14, 2) + R(S, gx - gw / 2 + 4, gy - gh / 2 - 7, 20, 10, 'accent-soft', 'muted', 3, 1.2);
    s += S.t(gx + gw / 2 + 6, gy + 5, icd ? 'DAI' : 'generador', { c: 'k m' });
    /* umbilikus düzeyi */
    s += P(S, 'M10 262H370', 'none', 'muted', 1.4, ';stroke-dasharray:7 6') + S.t(370, 254, 'nivel del ombligo', { a: 'end', c: 'k m' });
    /* dağıtıcı ped */
    s += R(S, 66, 300, 92, 26, 'chip', 'muted', 7, 1.6);
    for (let k = 0; k < 5; k++) s += P(S, `M${78 + k * 17} 304V322`, 'none', 'line', 1.2);
    s += S.t(166, 318, 'placa de retorno', { c: 'k m' });
    /* elektrocerrahi kalemi */
    if (o.mono) {
      const [ax, ay] = c === 'yakin' ? [352, 168] : [36, 190];
      const kx = T[0] + (ax - T[0]) * 0.18, ky = T[1] + (ay - T[1]) * 0.18;
      s += P(S, `M${ax} ${ay}L${S.f(kx)} ${S.f(ky)}`, 'none', 'line', 10) + P(S, `M${ax} ${ay}L${S.f(kx)} ${S.f(ky)}`, 'none', 'muted', 1.2);
      s += P(S, `M${S.f(kx)} ${S.f(ky)}L${T[0]} ${T[1]}`, 'none', 'ink', 3);
      const yol = c === 'yakin' ? [T, [232, 150], [200, 212], [150, 262], [112, 300]] : [T, [T[0] - 4, T[1] + 32], [112, 300]];
      s += S.cizgi(yol, { renk: 'warn', w: 1.4, kesik: true });
      if (acik) s += S.akis(yol, t, { renk: 'warn', n: 5, hiz: 0.7, r: 3.4 });
    } else {
      s += P(S, `M40 196L${T[0] - 4} ${T[1] - 2}M44 202L${T[0] + 3} ${T[1] + 4}`, 'none', 'muted', 4) + P(S, 'M36 192L48 204', 'none', 'muted', 7);
      if (acik) s += S.akis([ [T[0] - 4, T[1] - 2], [T[0] + 3, T[1] + 4] ], t, { renk: 'warn', n: 2, hiz: 1.4, r: 2.6 });
    }
    /* EMI halkaları */
    if (acik) {
      const rmax = !o.mono ? 14 : c === 'yakin' ? 90 : 120;
      for (let k = 0; k < 3; k++) {
        const u = (((t || 0) * 0.8) + k / 3) % 1;
        s += `<circle cx="${T[0]}" cy="${T[1]}" r="${S.f(6 + u * rmax)}" style="fill:none;stroke:${S.renk('warn')};stroke-width:1.6;opacity:${S.f(1 - u)}"/>`;
      }
      if (o.mono) {
        s += S.daire(193, 205, 13, { dolgu: 'none', renk: 'warn', w: 2.4 });
        if (c === 'yakin') s += S.daire(gx, gy, 38, { dolgu: 'none', renk: 'warn', w: 2.4 });
      }
    }
    return s;
  }
  function ciedCiz(S, t, p) {
    const o = CIED[p.c], dar = S.dar;
    let s = ciedSahne(S, t, p.c);
    const defib = (x, y, k) => G(x, y, k, R(S, -34, -24, 68, 48, 'chip', 'ink', 6, 1.6) + R(S, -26, -18, 30, 20, 'paper', 'ink', 2, 1)
      + P(S, 'M-24 -6l6 0 3 -8 4 14 3 -6 6 0', 'none', 'ok', 1.4) + S.daire(18, -8, 5, { dolgu: 'crit-soft', renk: 'crit' })
      + R(S, -30, 30, 22, 12, 'line', 'ink', 4, 1.2) + R(S, 8, 30, 22, 12, 'line', 'ink', 4, 1.2)
      + P(S, 'M-19 30C-19 18 -10 26 -10 20M19 30C19 18 10 26 10 20', 'none', 'ink', 1.2), p.c === 'icd' ? 1 : 0.3);
    if (dar) {
      s += S.rozet(190, 346, o.cihaz + ' · ' + o.mod[1], { dolgu: o.mr + '-soft', renk: o.mr, w: 356 });
      s += ekg(S, 18, 362, 368, 66, t, p.c);
      o.plan.forEach(([a, b], k) => {
        const y = 478 + k * 30;
        s += S.daire(22, y - 5, 6, { dolgu: k === 1 ? 'accent' : 'accent-soft', renk: 'accent' }) + S.t(36, y, a + ':', { c: 'b k' }) + S.t(104, y, b, { c: 'k' });
      });
      s += P(S, 'M22 479V527', 'none', 'accent', 1.4, ';opacity:.5');
    } else {
      s += S.rozet(512, 22, o.cihaz, { dolgu: o.mr + '-soft', renk: o.mr, w: 236 });
      s += S.t(400, 56, o.mod[0], { c: 'k m' }) + S.t(400, 76, o.mod[1], { c: 'b' });
      s += defib(580, 84, 0.9) + S.t(580, 136, 'desfibrilador externo', { a: 'middle', c: 'k' + (p.c === 'icd' ? ' b' : ' m') });
      s += ekg(S, 402, 626, 150, 76, t, p.c);
      o.plan.forEach(([a, b], k) => {
        const y = 272 + k * 26;
        s += S.daire(404, y - 5, 6, { dolgu: k === 1 ? 'accent' : 'accent-soft', renk: 'accent' }) + S.t(418, y, a + ':', { c: 'b k' }) + S.t(476, y, b, { c: 'k' });
      });
      s += P(S, 'M404 272V316', 'none', 'accent', 1.4, ';opacity:.5');
    }
    return s;
  }

  /* ---------- 4) İntraoperatif teknik: uygulama + hedef karşılaştırması, MAC yangını ---------- */
  VIZ.kl21a_teknik = (el) => SEKIL.sahne(el, {
    baslik: 'Elección de la técnica intraoperatoria y seguridad', vb: [640, 300], vbDar: [380, 556], hareket: true, sure: 24,
    secenek: { id: 't', ad: 'Enfoque anestésico', liste: Object.keys(TEK).map((d) => ({ d, ad: TEK[d].ad })) },
    ciz: teknikCiz,
    metin: (p) => TEK[p.t].metin
  });

  function vapor(S, t) {
    let s = R(S, 40, 60, 80, 130, 'basic-soft', 'basic', 10, 1.8) + S.daire(80, 52, 24, { dolgu: 'paper', renk: 'basic', w: 1.8 })
      + P(S, `M80 52L${S.f(80 + 16 * Math.cos(-2.2))} ${S.f(52 + 16 * Math.sin(-2.2))}`, 'none', 'ink', 2.4)
      + R(S, 52, 104, 14, 66, 'paper', 'basic', 3, 1.4) + R(S, 53, 138, 12, 31, 'accent-soft', 'none', 2, 0) + R(S, 96, 166, 16, 12, 'line', 'basic', 2, 1.2);
    const tup = [ [120, 120], [176, 120], [236, 122], [262, 170], [296, 170] ];
    s += S.cizgi(tup, { renk: 'line', w: 14 }) + S.cizgi(tup, { renk: 'paper', w: 9 }) + S.cizgi(tup, { renk: 'line', w: 9, kesik: true, soluk: true });
    s += S.akis(tup, t, { renk: 'accent', n: 6, hiz: 0.25, r: 3.5 });
    return s + R(S, 296, 160, 22, 20, 'chip', 'ink', 4, 1.4) + S.t(80, 210, 'vaporizador', { a: 'middle', c: 'k m' }) + S.t(300, 200, 'al paciente', { a: 'middle', c: 'k m' });
  }
  function pompa(S, t) {
    const u = ((t || 0) % 8) / 8;
    let s = R(S, 30, 96, 170, 70, 'chip', 'muted', 8, 1.8) + R(S, 42, 108, 50, 22, 'basic-soft', 'basic', 3, 1.2) + S.daire(120, 140, 9, { dolgu: 'paper', renk: 'muted' }) + S.daire(150, 140, 9, { dolgu: 'paper', renk: 'muted' });
    const px = 66 + 30 * u;
    s += R(S, 60, 70, 112, 22, 'paper', 'ink', 4, 1.4) + R(S, px, 72, 172 - px - 2, 18, 'clin-soft', 'none', 2, 0) + R(S, px - 3, 70, 5, 22, 'ink', 'ink', 1, 1);
    s += P(S, `M${S.f(px - 3)} 81H${S.f(px - 36)}`, 'none', 'ink', 3) + R(S, px - 40, 72, 5, 18, 'ink', 'ink', 1, 1);
    const hat = [ [174, 81], [226, 82], [250, 150], [300, 150] ];
    s += S.cizgi(hat, { renk: 'ink', w: 1.6 }) + S.akis(hat, t, { renk: 'clin', n: 4, hiz: 0.2, r: 3.4 });
    return s + R(S, 298, 142, 16, 16, 'clin-soft', 'clin', 4, 1.4) + S.t(115, 190, 'bomba de jeringa (propofol)', { a: 'middle', c: 'k m' });
  }
  function blok(S, t) {
    const u = ((t || 0) % 6) / 6, yay = Math.min(1, u * 1.6);
    let s = P(S, 'M14 140C90 132 230 148 316 140', 'none', 'warn', 28) + P(S, 'M14 140C90 132 230 148 316 140', 'none', 'warn-soft', 23);
    [-6, 0, 6].forEach((d) => { s += P(S, `M18 ${140 + d}C90 ${132 + d} 230 ${148 + d} 312 ${140 + d}`, 'none', 'warn', 1, ';opacity:.55'); });
    s += E(S, 168, 138, 16 + 70 * yay, 10 + 34 * yay, 'accent-soft', 'accent', 1.2, 0.75);
    s += P(S, 'M236 26L176 120', 'none', 'ink', 2.2) + R(S, 230, 14, 14, 18, 'line', 'ink', 3, 1.2);
    const sinir = [ [18, 140], [16 + 150 - 70 * yay, 140] ];
    s += S.akis(sinir, t, { renk: 'crit', n: 3, hiz: 0.5, r: 3.4 });
    return s + S.t(40, 108, 'nervio', { c: 'k m' }) + S.t(168, 196, 'difusión del anestésico local', { a: 'middle', c: 'k m' });
  }
  function nitroz(S, t) {
    const ikinci = ((t || 0) % 8) >= 4;
    let s = P(S, 'M40 200V72C40 54 52 46 65 46C78 46 90 54 90 72V200Z', 'basic-soft', 'basic', 1.8) + R(S, 40, 84, 50, 10, 'basic', 'none', 0, 0)
      + R(S, 57, 30, 16, 16, 'line', 'ink', 3, 1.2) + P(S, 'M73 38H130', 'none', 'ink', 2.4);
    s += R(S, 130, 40, 16, 110, 'paper', 'ink', 6, 1.4) + E(S, 138, 98, 6, 4, 'basic', 'ink', 1);
    const hat = [ [138, 150], [138, 170], [300, 170] ];
    s += S.cizgi(hat, { renk: 'ink', w: 2 }) + S.akis(hat, t, { renk: 'basic', n: 4, hiz: 0.3, r: 3.4 });
    const pl = ikinci ? 14 * ((((t || 0) % 8) - 4) / 4) : 0;
    s += R(S, 214, 110, 60, 16, 'paper', 'ink', 3, 1.4) + R(S, 214 + pl, 112, 58 - pl, 12, 'ok-soft', 'none', 2, 0) + P(S, `M${S.f(214 + pl)} 118H${S.f(196 + pl)}`, 'none', 'ink', 3);
    s += P(S, 'M274 118L284 118L284 170', 'none', 'ink', 1.4);
    if (ikinci) s += S.akis([ [284, 122], [284, 170], [300, 170] ], t, { renk: 'ok', n: 3, hiz: 0.6, r: 3.4 });
    return s + S.t(65, 220, 'N₂O', { a: 'middle', c: 'b k' }) + S.t(244, 100, 'antiemético', { a: 'middle', c: 'k' + (ikinci ? ' b' : ' m') });
  }
  function yangin(S, t, cadir) {
    const u = ((t || 0) % 6) / 6, gr = Math.min(1, u * 1.5);
    let s = P(S, 'M10 200H320', 'none', 'muted', 3);
    s += cadir ? P(S, 'M10 196C30 120 90 62 170 62C246 62 300 112 320 150L320 196Z', 'clin-soft', 'clin', 1.8)
      : P(S, 'M10 196C40 176 140 172 200 174C250 176 300 180 320 184L320 196Z', 'clin-soft', 'clin', 1.8);
    s += P(S, 'M10 192C60 190 100 186 130 182', 'none', 'ink', 2) + P(S, 'M130 182l8 -4M130 182l8 4', 'none', 'ink', 2);
    if (cadir) s += E(S, 150, 160 - 40 * gr, 30 + 90 * gr, 16 + 34 * gr, 'accent-soft', 'accent', 1.2, 0.7);
    else {
      s += E(S, 146, 184, 22, 6, 'accent-soft', 'accent', 1, 0.6);
      s += S.akis([ [150, 180], [196, 150], [230, 100] ], t, { renk: 'accent', n: 4, hiz: 0.4, r: 3 });
    }
    const tx = cadir ? 248 : 236, ty = cadir ? 92 : 150;
    s += P(S, `M322 20L${tx + 10} ${ty - 10}`, 'none', 'line', 9) + P(S, `M${tx + 10} ${ty - 10}L${tx} ${ty}`, 'none', 'ink', 3);
    if (cadir && gr > 0.75) {
      s += P(S, `M${tx} ${ty + 6}C${tx - 16} ${ty - 6} ${tx - 6} ${ty - 22} ${tx + 2} ${ty - 40}C${tx + 6} ${ty - 22} ${tx + 22} ${ty - 14} ${tx + 10} ${ty + 6}Z`, 'crit', 'crit', 1.2)
        + P(S, `M${tx + 2} ${ty + 4}C${tx - 6} ${ty - 4} ${tx} ${ty - 14} ${tx + 4} ${ty - 22}C${tx + 6} ${ty - 12} ${tx + 12} ${ty - 6} ${tx + 6} ${ty + 4}Z`, 'warn', 'warn', 1);
    } else {
      s += P(S, `M${tx - 6} ${ty}h12M${tx} ${ty - 6}v12`, 'none', 'warn', 2);
    }
    s += S.rozet(165, 18, cadir ? 'paño en tienda + mucho O₂' : 'paño plano + O₂ mínimo', { dolgu: cadir ? 'crit-soft' : 'ok-soft', renk: cadir ? 'crit' : 'ok', w: 200 });
    return s + S.t(60, 218, 'cánula nasal', { a: 'middle', c: 'k m' }) + S.t(290, 218, 'electrobisturí', { a: 'middle', c: 'k m' });
  }
  const IZ = [ ['Vel. de despertar', 1], ['Probabilidad de NVPO', -1], ['Necesidad de opioides', -1], ['Rapidez del alta', 1]];
  const TEK = {
    sevo: { ad: 'Sevoflurano', ciz: vapor, kiyas: 'frente a TIVA', d: [1, 1, null, null], ek: 'sin profilaxis adicional',
      metin: 'El sevoflurano puede acelerar el despertar respecto a la TIVA, pero la probabilidad de NVPO puede ser mayor si no se administra un fármaco profiláctico adicional; los objetivos ambulatorios (despertar rápido, buena analgesia, mínimas NVPO, alta rápida) suelen entrar en conflicto. [[K7 s. 1766]]' },
    tiva: { ad: 'TIVA / propofol', ciz: pompa, kiyas: 'frente a sevoflurano', d: [-1, -1, null, null], ek: 'Sedación en AOS: riesgo de hipoxia',
      metin: 'Frente al sevoflurano sin fármaco profiláctico adicional, la probabilidad de NVPO puede ser menor con TIVA, mientras que el despertar puede ser más rápido con sevoflurano; en pacientes con AOS, el propofol para la sedación en procedimientos puede aumentar el riesgo de hipoxia. [[K7 s. 1764]][[K7 s. 1766]]' },
    rejyonal: { ad: 'Anestesia regional', ciz: blok, kiyas: 'frente a anestesia general', d: [null, -1, -1, 1], ek: '',
      metin: 'Numerosos estudios han demostrado que, en pacientes ambulatorios, la anestesia regional acelera el alta respecto a la anestesia general, en parte porque reduce las NVPO y la necesidad de opioides. [[K7 s. 1766]]' },
    n2o: { ad: 'N₂O + antiemético', ciz: nitroz, kiyas: 'frente a anestesia sin N₂O', d: [null, 1, null, null], ek: 'la diferencia desaparece al añadir un antiemético',
      metin: 'El óxido nitroso aumenta la probabilidad de NVPO; este efecto puede superarse añadiendo un antiemético profiláctico. La analgesia multimodal (anestésico local, paracetamol, AINE) reduce el uso de opioides y su contribución a las NVPO. [[K7 s. 1766]]' },
    mac: { ad: 'MAC (cabeza–cuello)', ciz: null, kiyas: '', d: [],
      metin: 'En los cuidados anestésicos monitorizados (MAC), el oxígeno suplementario crea un ambiente rico en oxígeno que facilita la ignición con el electrobisturí. En la cirugía de cabeza y cuello se administra la menor cantidad posible de O₂ (o se prescinde de él si es necesario) con cánula nasal o mascarilla y se evita que los paños formen una tienda alrededor de la cabeza. [[K7 s. 1766]]' }
  };
  function teknikCiz(S, t, p) {
    const dar = S.dar, tk = TEK[p.t];
    if (p.t === 'mac') {
      return dar ? G(25, 0, 1, yangin(S, t, true)) + G(25, 246, 1, yangin(S, t, false))
        : G(0, 40, 0.94, yangin(S, t, true)) + G(320, 40, 0.94, yangin(S, t, false));
    }
    let s = G(dar ? 25 : 0, dar ? 0 : 50, dar ? 1 : 1, tk.ciz(S, t));
    const L = dar ? { x0: 24, x1: 356, y0: 290, dy: 66, ux: 16 } : { x0: 366, x1: 624, y0: 64, dy: 62, ux: 350 };
    const cx = (L.x0 + L.x1) / 2, span = (L.x1 - L.x0) / 2 - 20;
    s += S.t(L.ux, L.y0 - 30, 'Comparación: ' + tk.kiyas, { c: 'b k' });
    IZ.forEach(([ad, iyi], k) => {
      const y = L.y0 + k * L.dy;
      let d = tk.d[k];
      if (p.t === 'n2o' && k === 1 && ((t || 0) % 8) >= 4) d = 0;
      s += S.t(L.ux, y - 10, ad, { c: 'k' + (d == null ? ' m' : ' b') });
      s += P(S, `M${L.x0} ${y + 8}H${L.x1}`, 'none', 'line', 3) + P(S, `M${cx} ${y}V${y + 16}`, 'none', 'muted', 1.6);
      s += S.t(L.x0, y + 26, 'menos', { c: 'k m' }) + S.t(L.x1, y + 26, 'más', { a: 'end', c: 'k m' });
      if (d == null) { s += S.t(cx + 8, y - 10, '— el libro no da comparación', { c: 'k m' }); return; }
      const rr = d === 0 ? 'muted' : d * iyi > 0 ? 'ok' : 'crit', mx = cx + d * span;
      if (d) s += S.ok([ [cx, y + 8], [mx, y + 8] ], { renk: rr, w: 3 });
      s += S.daire(mx, y + 8, 8, { dolgu: rr === 'muted' ? 'chip' : rr + '-soft', renk: rr, w: 2 });
    });
    if (tk.ek) s += S.t(dar ? 16 : 8, dar ? 542 : 292, '* ' + tk.ek, { c: 'k m' });
    return s;
  }

  /* ---------- 5) Derlenme evreleri: zaman şeridi + monitör, multimodal, Aldrete radarı ---------- */
  VIZ.kl21a_derlenme = (el) => SEKIL.adim(el, {
    baslik: 'Fases de la recuperación y escala de Aldrete modificada', vb: [640, 330], vbDar: [380, 484], oto: false, hareket: true, sure: 6,
    ortak: (S, i, t) => derOrtak(S, i, t),
    adimlar: DER_AD.map((ad, i) => ({ ad, metin: DER_METIN[i], ciz: (S, t) => derDetay(S, i, t) }))
  });

  const DER_AD = ['Recuperación temprana', 'NVPO y dolor', 'Aldrete modificada', 'Fases intermedia y tardía'];
  const DER_METIN = [
    'La recuperación temprana es el despertar y el retorno de los reflejos vitales; si el plan estándar de manejo de las complicaciones (dolor, NVPO) se prepara en el periodo preoperatorio, la recuperación y el alta se aceleran. [[K7 s. 1766–1767]]',
    'Si el riesgo de NVPO es alto, la profilaxis combinada (p. ej., ondansetrón + dexametasona) es más eficaz que el ondansetrón solo; el manejo del dolor se basa en el uso conjunto de técnicas regionales, opioides y AINE, y pueden añadirse gabapentinoides y paracetamol VO/rectal/IV. [[K7 s. 1767]]',
    'La escala de Aldrete modificada evalúa actividad, respiración, circulación, conciencia y saturación de oxígeno con 0–2 puntos (máximo 10); el paciente del ejemplo, con 9 puntos, cumple el umbral de salida de la URPA (≥9). [[K7 s. 1767–1768]]',
    'La fase intermedia comprende la recuperación clínica inmediata y la preparación para el alta a domicilio (PADS, Korttila). En la fase tardía, la recuperación psicológica se completa en casa. [[K7 s. 1767–1770]]'
  ];
  function ev(S, k) {
    return G(0, 0, k, P(S, 'M-22 0V-24L0 -42L22 -24V0Z', 'ok-soft', 'ok', 1.8) + P(S, 'M-28 -20L0 -46L28 -20', 'none', 'ok', 3) + R(S, -6, -16, 12, 16, 'paper', 'ok', 2, 1.4));
  }
  function derOrtak(S, i, t) {
    const dar = S.dar;
    const B = dar ? [ [8, 128], [130, 250], [252, 372]] : [ [16, 228], [232, 456], [460, 624]];
    const ad = dar ? ['Temprana', 'Intermedia', 'Tardía'] : ['Recuperación temprana', 'Recuperación intermedia', 'Recuperación tardía'];
    const aktif = [ [0], [0], [0], [1, 2]][i];
    let s = '';
    B.forEach(([a, b], k) => {
      const on = aktif.includes(k);
      s += R(S, a, 22, b - a, 28, on ? ['basic-soft', 'ok-soft', 'accent-soft'][k] : 'paper', on ? 'accent' : 'line', 8, on ? 2.2 : 1.2);
      s += S.t((a + b) / 2, 41, ad[k], { a: 'middle', c: on ? 'b k' : 'k m' });
    });
    const g1 = B[0][1] + 2, g2 = B[1][1] + 2;
    s += P(S, `M${g1} 14V58`, 'none', i === 2 ? 'accent' : 'ink', i === 2 ? 3.4 : 2) + P(S, `M${g2} 14V58`, 'none', i === 3 ? 'ok' : 'ink', i === 3 ? 3.4 : 2);
    s += S.t(g1, 76, 'Salida de URPA · Aldrete ≥9', { a: dar ? 'start' : 'middle', c: 'k' + (i === 2 ? ' b' : ' m') });
    s += S.t(g2, dar ? 96 : 76, 'a casa · PADS ≥9', { a: dar ? 'end' : 'middle', c: 'k' + (i === 3 ? ' b' : ' m') });
    const xs = [ [B[0][0] + 6, g1 - 6], [B[0][0] + 6, g1 - 6], [g1 - 6, g1 + 6], [g1 + 6, B[2][1] - 6]][i];
    const u = Math.min(1, ((t || 0) % 6) / 5);
    s += S.daire(S.lerp(xs[0], xs[1], u), 36, 6, { dolgu: 'accent', renk: 'paper', w: 1.6 });
    return s;
  }
  function monitor(S, x, y, w, h, t) {
    let s = R(S, x, y, w, h, 'chip', 'muted', 10, 2) + R(S, x + 10, y + 10, w - 20, h - 36, 'paper', 'line', 4, 1.2);
    const tr = (yb, amp, fn, renk) => {
      const pts = [];
      for (let k = 0; k <= 80; k++) { const z = k / 80, tt = z * 3 + (t || 0); pts.push([x + 16 + z * (w - 32), yb - amp * fn(tt)]); }
      return S.cizgi(pts, { renk, w: 1.6 });
    };
    const e = (tt) => { const f = tt % 1; return f > 0.3 && f < 0.36 ? 1 - Math.abs(f - 0.33) * 30 : f > 0.5 && f < 0.7 ? 0.2 * Math.sin((f - 0.5) * 15.7) : 0; };
    const hh = h - 36;
    s += tr(y + 10 + hh * 0.34, hh * 0.2, e, 'ok') + tr(y + 10 + hh * 0.66, hh * 0.12, (tt) => Math.max(0, Math.sin(tt * 6.28)) ** 2, 'accent') + tr(y + 10 + hh * 0.92, hh * 0.06, (tt) => Math.sin(tt * 1.6), 'basic');
    return s + S.daire(x + w - 20, y + h - 13, 5, { dolgu: 'ok', renk: 'ok' }) + R(S, x + 16, y + h - 18, 60, 8, 'line', 'none', 3, 0);
  }
  function plan(S, x, y) {
    let s = R(S, x, y, 140, 150, 'paper', 'ink', 8, 1.6) + R(S, x + 46, y - 8, 48, 16, 'line', 'ink', 4, 1.4);
    s += R(S, x + 16, y + 30, 26, 12, 'ok-soft', 'ok', 6, 1.2) + P(S, `M${x + 29} ${y + 30}V${y + 42}`, 'none', 'ok', 1.2);
    s += P(S, `M${x + 29} ${y + 72}c-8 10 -8 18 0 18c8 0 8 -8 0 -18Z`, 'warn-soft', 'warn', 1.4);
    s += S.t(x + 52, y + 41, 'dolor', { c: 'k b' }) + S.t(x + 52, y + 88, 'NVPO', { c: 'k b' });
    return s + S.t(x + 70, y + 130, 'plan preop', { a: 'middle', c: 'k m' });
  }
  function hub(S, cx, cy, r) {
    const n = [ ['Regional', 'ok'], ['Paracetamol', 'ok'], ['AINE', 'ok'], ['Gabapentinoide', 'basic'], ['Opioide (mínimo)', 'muted']];
    let s = '';
    n.forEach(([ad, rr], k) => {
      const a = -Math.PI / 2 + (k * 2 * Math.PI) / 5, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
      s += P(S, `M${cx} ${cy}L${S.f(x)} ${S.f(y)}`, 'none', rr, k === 4 ? 1.4 : 2.4, k === 4 ? ';stroke-dasharray:4 4' : '');
      s += S.daire(x, y, 9, { dolgu: rr === 'muted' ? 'chip' : rr + '-soft', renk: rr, w: 1.8 });
      const ax = Math.cos(a) > 0.3 ? 'start' : Math.cos(a) < -0.3 ? 'end' : 'middle', dx = ax === 'start' ? 14 : ax === 'end' ? -14 : 0;
      s += S.t(x + dx, y + (Math.sin(a) < -0.5 ? -14 : Math.sin(a) > 0.5 ? 26 : 5), ad, { a: ax, c: 'k' + (k === 4 ? ' m' : ' b') });
    });
    return s + S.daire(cx, cy, 30, { dolgu: 'clin-soft', renk: 'clin', w: 2 }) + S.t(cx, cy - 2, ['multi-', 'modal'], { a: 'middle', c: 'b k', lh: 15 });
  }
  function ponv(S, x, y) {
    const kaps = (cx, cy, r1) => R(S, cx - 26, cy - 10, 52, 20, r1 + '-soft', r1, 10, 1.6) + P(S, `M${cx} ${cy - 10}V${cy + 10}`, 'none', r1, 1.2);
    let s = kaps(x, y, 'clin') + kaps(x, y + 60, 'basic');
    s += S.t(x - 34, y + 5, 'ondansetrón', { a: 'end', c: 'k' }) + S.t(x - 34, y + 65, 'dexametasona', { a: 'end', c: 'k' });
    s += S.ok([ [x + 28, y], [x + 70, y + 26] ], { renk: 'clin', w: 2.2 }) + S.ok([ [x + 28, y + 60], [x + 70, y + 36] ], { renk: 'basic', w: 2.2 });
    s += P(S, `M${x + 78} ${y + 4}L${x + 112} ${y - 4}L${x + 146} ${y + 4}V${y + 34}C${x + 146} ${y + 54} ${x + 128} ${y + 64} ${x + 112} ${y + 70}C${x + 96} ${y + 64} ${x + 78} ${y + 54} ${x + 78} ${y + 34}Z`, 'ok-soft', 'ok', 2);
    return s + S.t(x + 112, y + 34, 'NVPO', { a: 'middle', c: 'b k' }) + S.t(x + 112, y + 92, 'combinación > fármaco único', { a: 'middle', c: 'k b' });
  }
  const ALD = [ ['Actividad', 2], ['Respiración', 2], ['Circulación', 2], ['Conciencia', 2], ['SpO₂', 1]];
  function radar(S, cx, cy, r, t) {
    const u = Math.min(1, ((t || 0) % 6) / 3);
    const nk = (k, v) => { const a = -Math.PI / 2 + (k * 2 * Math.PI) / 5; return [cx + (r * v / 2) * Math.cos(a), cy + (r * v / 2) * Math.sin(a)]; };
    let s = '';
    [1, 2].forEach((v) => { s += S.cizgi([0, 1, 2, 3, 4, 0].map((k) => nk(k, v)), { renk: 'line', w: 1.2, dolgu: v === 2 ? 'paper' : 'none' }); });
    ALD.forEach(([ad], k) => {
      const [x, y] = nk(k, 2);
      s += P(S, `M${cx} ${cy}L${S.f(x)} ${S.f(y)}`, 'none', 'line', 1);
      const [lx, ly] = nk(k, 2.42), c = lx - cx;
      s += S.t(lx, ly + 5, ad, { a: c > 10 ? 'start' : c < -10 ? 'end' : 'middle', c: 'k b' });
    });
    s += S.cizgi([0, 1, 2, 3, 4, 0].map((k) => nk(k, ALD[k][1] * u)), { renk: 'accent', w: 2.4, dolgu: 'accent-soft' });
    ALD.forEach(([, v], k) => { const [x, y] = nk(k, v * u); s += S.daire(x, y, 4, { dolgu: 'accent', renk: 'accent' }); });
    return s;
  }
  function skorCubuk(S, x, y, w, puan) {
    let s = '';
    for (let k = 0; k < 10; k++) s += R(S, x + (k * w) / 10 + 1, y, w / 10 - 2, 18, k < puan ? (k >= 8 ? 'ok' : 'accent-soft') : 'paper', k >= 8 ? 'ok' : 'line', 3, 1.2);
    s += P(S, `M${x + (8 * w) / 10} ${y - 8}V${y + 26}`, 'none', 'ink', 2) + S.t(x + (8 * w) / 10, y - 12, '≥9', { a: 'middle', c: 'b k' });
    return s + S.t(x, y + 40, '0', { c: 'k m' }) + S.t(x + w, y + 40, '10', { a: 'end', c: 'k m' });
  }
  function derDetay(S, i, t) {
    const dar = S.dar;
    if (i === 0) {
      return dar ? monitor(S, 20, 118, 340, 160, t) + plan(S, 120, 306)
        : monitor(S, 30, 104, 330, 196, t) + plan(S, 430, 128) + S.t(195, 322, 'Monitor de la URPA: despertar, reflejos, constantes vitales', { a: 'middle', c: 'k m' });
    }
    if (i === 1) return dar ? hub(S, 190, 226, 76) + ponv(S, 160, 360) : hub(S, 170, 206, 84) + ponv(S, 450, 160);
    if (i === 2) {
      const pu = Math.round(9 * Math.min(1, ((t || 0) % 6) / 3));
      return dar ? radar(S, 190, 256, 92, t) + skorCubuk(S, 40, 400, 300, pu) + S.t(190, 472, 'Aldrete ' + pu + ' / 10', { a: 'middle', c: 'b' })
        : radar(S, 180, 210, 92, t) + skorCubuk(S, 380, 196, 230, pu) + S.t(495, 160, 'Aldrete ' + pu + ' / 10', { a: 'middle', c: 'b' })
          + S.t(495, 270, pu >= 9 ? 'puede salir de la URPA' : 'continúa la vigilancia en la URPA', { a: 'middle', c: 'k b', renk: pu >= 9 ? 'ok' : 'muted' });
    }
    const u = ((t || 0) % 6) / 6;
    if (dar) {
      const yol = [ [60, 150], [60, 260], [190, 260] ];
      return S.cizgi(yol, { renk: 'ok', w: 3 }) + S.akis(yol, t, { renk: 'ok', n: 3, hiz: 0.3 }) + R(S, 40, 120, 40, 30, 'paper', 'ink', 4, 1.4)
        + S.t(90, 140, 'URPA', { c: 'k m' }) + G(214, 274, 1, ev(S, 1)) + S.t(250, 262, ['listo para casa', '(recuperación intermedia)'], { c: 'k b' })
        + S.cizgi([ [214, 300], [214, 400] ], { renk: 'accent', w: 3, kesik: true }) + S.daire(214, 420, 18 + 4 * Math.sin(u * 6.28), { dolgu: 'accent-soft', renk: 'accent', w: 2 })
        + S.t(244, 416, ['Recuperación total', 'psicológica (tardía)'], { c: 'k b' });
    }
    const yol = [ [60, 210], [300, 210] ];
    return R(S, 30, 186, 44, 48, 'paper', 'ink', 4, 1.4) + S.t(52, 256, 'URPA', { a: 'middle', c: 'k m' })
      + S.cizgi(yol, { renk: 'ok', w: 3 }) + S.akis(yol, t, { renk: 'ok', n: 3, hiz: 0.3 })
      + G(324, 230, 1.3, ev(S, 1)) + S.t(324, 262, ['listo para casa', '(recuperación intermedia)'], { a: 'middle', c: 'k b' })
      + S.cizgi([ [356, 210], [540, 210] ], { renk: 'accent', w: 3, kesik: true }) + S.daire(566, 210, 22 + 4 * Math.sin(u * 6.28), { dolgu: 'accent-soft', renk: 'accent', w: 2 })
      + S.t(566, 262, ['Recuperación total', 'psicológica (tardía)'], { a: 'middle', c: 'k b' });
  }

  /* ---------- 6) PADSS: 10 puanlık yay göstergesi + eve kapı ---------- */
  VIZ.kl21a_padss = (el) => SEKIL.sahne(el, {
    baslik: 'Calculadora interactiva del PADSS', vb: [640, 286], vbDar: [380, 480], hareket: true, sure: 8,
    secenek: { id: 'r', ad: 'Adulto acompañante responsable', liste: [{ d: 'var', ad: 'Con acompañante' }, { d: 'yok', ad: 'Sin acompañante' }] },
    param: [
      { id: 'v', ad: 'Constantes vitales', min: 0, max: 2, adim: 1, deger: 2, birim: 'puntos' },
      { id: 'a', ad: 'Nivel de actividad', min: 0, max: 2, adim: 1, deger: 2, birim: 'puntos' },
      { id: 'n', ad: 'Náuseas y vómitos', min: 0, max: 2, adim: 1, deger: 1, birim: 'puntos' },
      { id: 'p', ad: 'Dolor aceptable (1 No, 2 Sí)', min: 1, max: 2, adim: 1, deger: 2, birim: 'puntos' },
      { id: 'k', ad: 'Hemorragia quirúrgica', min: 0, max: 2, adim: 1, deger: 2, birim: 'puntos' }
    ],
    ciz: padssCiz,
    metin: (p) => {
      const skor = p.v + p.a + p.n + p.p + p.k;
      if (skor >= 9 && p.r === 'var') return `PADS total ${skor}/10 (≥9) y hay un adulto acompañante responsable: el paciente es apto para el alta a domicilio con instrucciones escritas y con el lugar y la persona de contacto. [[K7 s. 1769–1770]]`;
      if (skor >= 9) return `PADS total ${skor}/10 (≥9), pero si no hay un adulto responsable que lleve al paciente a casa y se quede con él, no se da el alta (Korttila). [[K7 s. 1769]]`;
      return `PADS total ${skor}/10 (<9): el paciente aún no está listo para irse a casa. El dolor mal controlado y las NVPO son las dos causas más frecuentes de ingreso hospitalario no planificado desde los centros ambulatorios. [[K7 s. 1769–1771]]`;
    }
  });
  /* PADSS çizim yardımcıları (VIZ çağrıldığında tanımlıdır) */
  const PADS_ET = [
    ['v', 'Constante vital', ['>40% de desv.', 'Desv. 20–40%', 'Desv. ≤20%'], 'basic'],
    ['a', 'Actividad', ['no puede andar', 'necesita ayuda', 'marcha estable'], 'accent'],
    ['n', 'Náuseas / vómitos', ['intensos', 'moderados (IM)', 'mínimos (VO)'], 'clin'],
    ['p', 'Dolor aceptable', ['', 'no', 'sí'], 'warn'],
    ['k', 'Hemorragia quirúrgica', ['>3 apósitos', '≤2 apósitos', 'mínima'], 'ok']
  ];
  function padsYay(S, cx, cy, r, p) {
    const th = 30, nk = (a, rr) => [cx + rr * Math.cos(a), cy + rr * Math.sin(a)];
    const dilim = (u0, u1, dolgu, renk, op) => {
      const a0 = Math.PI + (u0 * Math.PI) / 10 + 0.01, a1 = Math.PI + (u1 * Math.PI) / 10 - 0.01;
      const [x1, y1] = nk(a0, r), [x2, y2] = nk(a1, r), [x3, y3] = nk(a1, r - th), [x4, y4] = nk(a0, r - th);
      return `<path d="M${S.f(x1)} ${S.f(y1)}A${r} ${r} 0 0 1 ${S.f(x2)} ${S.f(y2)}L${S.f(x3)} ${S.f(y3)}A${r - th} ${r - th} 0 0 0 ${S.f(x4)} ${S.f(y4)}Z" style="fill:${S.renk(dolgu)};stroke:${S.renk(renk)};stroke-width:1.2;opacity:${op}"/>`;
    };
    let s = '', u = 0;
    for (let k = 0; k < 10; k++) s += dilim(k, k + 1, 'paper', 'line', 1);
    PADS_ET.forEach(([id, , , rr]) => { for (let k = 0; k < p[id]; k++) { s += dilim(u, u + 1, rr, rr, 0.9); u++; } });
    const a9 = Math.PI + (9 * Math.PI) / 10, [x1, y1] = nk(a9 - 0.0, r + 10), [x2, y2] = nk(a9, r - th - 8), [lx, ly] = nk(a9, r + 24);
    s += P(S, `M${S.f(x1)} ${S.f(y1)}L${S.f(x2)} ${S.f(y2)}`, 'none', 'ink', 2.4) + S.t(lx, ly + 5, '≥9', { a: 'middle', c: 'b' });
    const [l0x, l0y] = nk(Math.PI, r - th / 2), [l1x, l1y] = nk(2 * Math.PI, r - th / 2);
    s += S.t(l0x, l0y + 24, '0', { a: 'middle', c: 'k m' }) + S.t(l1x, l1y + 24, '10', { a: 'middle', c: 'k m' });
    const a = Math.PI + (u * Math.PI) / 10, [nx, ny] = nk(a, r - th - 14);
    s += P(S, `M${cx} ${cy}L${S.f(nx)} ${S.f(ny)}`, 'none', 'ink', 3.2) + S.daire(cx, cy, 7, { dolgu: 'ink', renk: 'ink' });
    return s + S.t(cx, cy - 26, u + ' / 10', { a: 'middle', c: 'b' }) + S.t(cx, cy + 26, 'PADS', { a: 'middle', c: 'k m' });
  }
  function kapi(S, x0, x1, y, t, p, skor) {
    const hazir = skor >= 9 && p.r === 'var', ref = skor >= 9 && p.r === 'yok';
    const gx = (x0 + x1) / 2 - 10, r = hazir ? 'ok' : ref ? 'warn' : 'crit';
    let s = P(S, `M${x0} ${y}H${x1 - 40}`, 'none', 'line', 6) + R(S, x0 - 6, y - 26, 34, 38, 'paper', 'ink', 4, 1.4) + S.t(x0 + 11, y + 30, 'URPA', { a: 'middle', c: 'k m' });
    s += G(x1 - 18, y + 14, 1.1, ev(S, 1), hazir ? 1 : 0.45);
    s += R(S, gx - 4, y - 34, 8, 48, 'line', 'ink', 2, 1.2);
    s += hazir ? P(S, `M${gx} ${y - 30}L${gx + 28} ${y - 60}`, 'none', 'ok', 6) : P(S, `M${gx} ${y - 8}H${gx + 70}`, 'none', r, 7);
    if (ref) s += R(S, gx + 24, y - 16, 22, 18, 'warn-soft', 'warn', 3, 1.6) + P(S, `M${gx + 29} ${y - 16}V${y - 22}a6 6 0 0 1 12 0V${y - 16}`, 'none', 'warn', 2);
    s += hazir ? S.akis([ [x0 + 30, y], [x1 - 40, y] ], t, { renk: 'ok', n: 4, hiz: 0.35 }) : S.akis([ [x0 + 30, y], [gx - 8, y] ], t, { renk: r, n: 2, hiz: 0.35 });
    const yazi = hazir ? 'alta a casa (con acompañante)' : ref ? 'sin acompañante: no sale' : 'PADS < 9: aún no';
    return s + S.t((x0 + x1) / 2, y + 40, yazi, { a: 'middle', c: 'b k', renk: r });
  }
  function padssCiz(S, t, p) {
    const dar = S.dar, skor = p.v + p.a + p.n + p.p + p.k;
    let s = '';
    const lej = (x, y, dy, xs) => PADS_ET.forEach(([id, ad, lab, rr], k) => {
      const yy = y + k * dy;
      s += R(S, x, yy - 12, 14, 14, rr, rr, 3, 1) + S.t(x + 22, yy, ad + ': ' + lab[p[id]], { c: 'k' }) + S.t(xs, yy, p[id] + ' p', { a: 'end', c: 'b k' });
    });
    if (dar) {
      s += padsYay(S, 190, 170, 140, p);
      lej(20, 232, 30, 364);
      s += kapi(S, 30, 360, 420, t, p, skor);
    } else {
      s += padsYay(S, 168, 196, 136, p);
      lej(340, 40, 28, 628);
      s += kapi(S, 350, 620, 214, t, p, skor);
    }
    return s;
  }

  VIZ.kl21a_stopbang_resim = (el) => SEKIL.cizim(el, {
    baslik: 'Corte de la vía aérea superior en pacientes obesos despiertos y bajo sedación',
    giris: 'Compare la luz de la orofaringe abierta en vigilia con el colapso hacia atrás del paladar blando y de la base de la lengua bajo sedación. [[K7 s. 1756–1764]]',
    gorunumler: [{
      ad: 'Corte en vigilia frente a sedación', resim: '../img/klinik/21a-osa-havayolu.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 732, y: 335, ad: '1. Paladar blando', metin: 'En el dibujo de sedación de la derecha, el paladar blando aparece colapsado hacia atrás (esquemático). El libro describe un riesgo de obstrucción prolongada de la vía aérea y apnea en el paciente con AOS. [[K7 s. 1756]]' },
        { x: 780, y: 318, ad: '2. Base de la lengua', metin: 'En el dibujo de la derecha, la base de la lengua colapsa hacia atrás y estrecha la luz faríngea (esquemático). En la AOS, el riesgo de hipoxia puede aumentar con la sedación para procedimientos con propofol. [[K7 s. 1764]]' },
        { x: 235, y: 358, ad: '3. Luz orofaríngea (abierta en vigilia / cerrada en el sueño)', metin: 'En el dibujo de vigilia de la izquierda la luz está abierta; a la derecha, bajo sedación, se cierra hasta una fina hendidura (esquemático). En la obesidad y la AOS pueden observarse obstrucción prolongada de la vía aérea y apnea. [[K7 s. 1756]]' },
        { x: 312, y: 325, ad: '4. Epiglotis', metin: 'El manejo de la vía aérea difícil y la parada cardiorrespiratoria figuran entre las principales causas de demandas asociadas a la AOS. [[K7 s. 1764]]' },
        { x: 272, y: 475, ad: '5. Aumento del tejido adiposo submentoniano y cervical (cuello >40 cm)', metin: 'Un perímetro del cuello >40 cm es el ítem «N» de STOP-Bang y aporta un punto. [[K7 s. 1761]]' },
        { x: 422, y: 368, ad: '6. Tráquea', metin: 'En la AOS, los opioides y el bloqueo neuromuscular pueden aumentar el riesgo de insuficiencia respiratoria postoperatoria. [[K7 s. 1764]]' }
      ]
    }]
  });

  VIZ.kl21a_cied_resim = (el) => SEKIL.cizim(el, {
    baslik: 'Electrobisturí monopolar y colocación de la placa de retorno en un paciente con DCIE',
    giris: 'Examine cómo mantener el recorrido de la corriente lejos del generador del DCIE y del cable del VD, y la preparación del desfibrilador externo. [[K7 s. 1764–1765]]',
    gorunumler: [{
      ad: 'Disposición del quirófano', resim: '../img/klinik/21a-cied-ped.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 602, y: 114, ad: '1. Generador del DCIE (bolsillo infraclavicular izquierdo)', metin: 'Si es probable una interferencia electromagnética (IEM), se suspenden las funciones antitaquicardia y el paciente se vigila en un entorno monitorizado; el recorrido de la corriente se mantiene lejos del dispositivo. [[K7 s. 1764–1765]]' },
        { x: 536, y: 205, ad: '2. Cable / punta en el VD', metin: 'La punta del cable se muestra en el ventrículo derecho (esquemático). La corriente no debe pasar cerca del generador ni de los cables. [[K7 s. 1765]]' },
        { x: 430, y: 308, ad: '3. Campo quirúrgico por encima del ombligo', metin: 'Si se planifica electrocirugía monopolar por encima del ombligo, se programa el marcapasos en modo asíncrono si el paciente depende de él. [[K7 s. 1765]]' },
        { x: 315, y: 276, ad: '4. Electrobisturí monopolar', metin: 'Si es posible, se prefiere la electrocirugía bipolar; si se usa monopolar, la placa de retorno se coloca de modo que la corriente no pase cerca del dispositivo ni de los cables. [[K7 s. 1765]]' },
        { x: 382, y: 572, ad: '5. Placa de retorno (recorrido de la corriente lejos del dispositivo)', metin: 'La placa del electrodo de retorno se coloca de modo que evite que la corriente pase cerca del generador o de los cables. [[K7 s. 1765]]' },
        { x: 935, y: 235, ad: '6. Desfibrilador externo', metin: 'Cuando se suspenden las funciones antitaquicardia del DAI, siempre debe haber un desfibrilador externo disponible. [[K7 s. 1764–1765]]' }
      ]
    }]
  });

  VIZ.kl21a_teknik_resim = (el) => SEKIL.cizim(el, {
    baslik: 'Acumulación de oxígeno y riesgo de incendio en el quirófano durante los cuidados anestésicos monitorizados en cabeza y cuello',
    giris: 'Compare la acumulación de O₂ bajo un paño en tienda con una disposición plana y abierta. [[K7 s. 1766]]',
    gorunumler: [{
      ad: 'Disposición del paño y riesgo de incendio', resim: '../img/klinik/21a-mac-yangin.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 728, y: 212, ad: '1. Cánula nasal (mínimo O₂ suplementario)', metin: 'Si en la cirugía de cabeza y cuello con MAC se necesita oxígeno suplementario, debe administrarse con el flujo más bajo posible. [[K7 s. 1766]]' },
        { x: 60, y: 295, ad: '2. Caudalímetro de O₂', metin: 'Durante los cuidados anestésicos monitorizados, el oxígeno suplementario puede crear un ambiente rico en oxígeno que facilita la ignición con el electrobisturí; si es necesario, se administra en la mínima cantidad. [[K7 s. 1766]]' },
        { x: 685, y: 130, ad: '3. Paño en tienda', metin: 'Elevar los paños como una tienda sobre la cabeza del paciente hace que el oxígeno quede atrapado bajo los paños. [[K7 s. 1766]]' },
        { x: 700, y: 300, ad: '4. Zona rica en O₂ bajo el paño', metin: 'El oxígeno acumulado bajo el paño (esquemático) mantiene el ambiente que facilita la ignición con el electrobisturí. [[K7 s. 1766]]' },
        { x: 585, y: 200, ad: '5. Lápiz de electrobisturí monopolar (fuente de ignición)', metin: 'Un ambiente rico en oxígeno facilita la ignición con los dispositivos de electrocauterio; en la cirugía de cabeza y cuello debe extremarse la precaución. [[K7 s. 1766]]' },
        { x: 765, y: 570, ad: '6. Paño plano/abierto (disposición correcta)', metin: 'Se evita que los paños formen una tienda alrededor de la cabeza del paciente; en el paño plano del dibujo no hay acumulación de humo/oxígeno (esquemático). [[K7 s. 1766]]' }
      ]
    }]
  });
})();
