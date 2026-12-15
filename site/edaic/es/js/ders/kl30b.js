/* Klinik 30b şekilleri. Tarif: docs/tasarim/kl30b.md */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const K = (s) => `[[K8 C2 s. ${s}]]`;
  const R = SEKIL.renk;
  const { clamp, lerp, f } = SEKIL.yardim(false);
  const virgul = (v, n = 1) => v.toFixed(n).replace('.', ',');

  /* ---------- ortak çizim parçaları ---------- */
  const mix = (a, b, y) => `color-mix(in srgb, ${R(a)} ${y}%, ${R(b)})`;
  const KAS = mix('crit', 'paper', 42), MUKOZA = mix('crit', 'paper', 24), YAG = mix('warn', 'paper', 34),
    KEMIK = mix('warn', 'paper', 13), KOYU = (y) => `color-mix(in srgb, ${R('crit')} ${y}%, black)`, KARACIGER = KOYU(52), CELIK = mix('muted', 'paper', 34), CELIK_A = mix('muted', 'paper', 14), KIRMIZI = mix('crit', 'paper', 70);
  const P = (d, o = {}) => `<path d="${d}" style="fill:${o.f || 'none'};stroke:${o.s || 'none'};stroke-width:${o.w || 1.6};stroke-linejoin:round;stroke-linecap:${o.uc || 'round'}${o.da ? ';stroke-dasharray:' + o.da : ''}${o.o != null ? ';opacity:' + o.o : ''}"${o.x ? ' ' + o.x : ''}/>`;
  const E = (x, y, a, b, o = {}) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(a)}" ry="${f(b)}" style="fill:${o.f || 'none'};stroke:${o.s || 'none'};stroke-width:${o.w || 1.4}${o.da ? ';stroke-dasharray:' + o.da : ''}${o.o != null ? ';opacity:' + o.o : ''}"/>`;
  const Q = (x, y, w, h, r, o = {}) => `<rect x="${f(x)}" y="${f(y)}" width="${f(Math.max(0, w))}" height="${f(Math.max(0, h))}" rx="${r}" style="fill:${o.f || 'none'};stroke:${o.s || 'none'};stroke-width:${o.w || 1.4}${o.o != null ? ';opacity:' + o.o : ''}"/>`;
  const G = (ic, tr, o) => `<g${tr ? ` transform="${tr}"` : ''}${o != null ? ` style="opacity:${o}"` : ''}>${ic}</g>`;
  const kirp = (id, d, ic) => `<clipPath id="kl30b-${id}"><path d="${d}"/></clipPath><g clip-path="url(#kl30b-${id})">${ic}</g>`;
  /* noktalardan geçen yumuşak eğri (Catmull-Rom) */
  const orn = (p, n = 9) => {
    const c = [];
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i - 1] || p[i], b = p[i], d = p[i + 1], e = p[i + 2] || d;
      for (let k = 0; k < n; k++) {
        const u = k / n, u2 = u * u, u3 = u2 * u;
        c.push([0, 1].map((j) => 0.5 * (2 * b[j] + (d[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * u2 + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * u3)));
      }
    }
    c.push(p[p.length - 1]);
    return c;
  };
  const yol = (p) => 'M' + p.map((q) => f(q[0]) + ' ' + f(q[1])).join('L');
  /* iki kenarlı boru: duvar + lümen */
  const boru = (p, w, o = {}) => { const d = yol(orn(p)); return P(d, { s: o.dis || R('crit'), w: w + (o.k || 5), uc: o.uc || 'butt', o: o.o }) + P(d, { s: o.ic || MUKOZA, w, uc: o.uc || 'butt', o: o.o }); };
  /* körüklü hortum */
  const hortum = (p, w, t) => boru(p, w, { dis: R('muted'), ic: CELIK_A, k: 3 }) + P(yol(orn(p)), { s: CELIK, w: w - 1, da: '2 4', uc: 'butt' });
  const SOL = 'M44 22C36 10 24 14 16 34C8 54 4 74 8 90C20 84 34 84 44 88C46 70 45 40 44 22Z', SAG = 'M56 22C64 10 76 14 84 34C92 54 96 74 92 90C80 84 68 84 60 89C62 78 54 70 55 58C57 46 56 34 56 22Z';
  /* önden iki akciğer; dolu 0–1 = çizilen dolum */
  const akciger = (id, x, y, w, dolu, o = {}) => {
    const k = w / 100, ust = lerp(92, 12, dolu);
    const ic = `<rect x="0" y="0" width="100" height="100" style="fill:${MUKOZA}"/><rect x="0" y="${f(ust)}" width="100" height="100" style="fill:${R(o.renk || 'basic')};opacity:.62"/>`
      + P('M42 36C36 44 30 50 22 58M36 43C32 40 28 36 25 32M33 49C34 60 32 70 28 78M58 36C64 44 70 50 78 58M64 43C68 40 72 36 75 32M67 49C66 60 70 70 76 78', { s: R('paper'), w: 2, o: 0.85 });
    return G(P('M50 -4V24L42 37M50 24L58 37', { s: R('muted'), w: 8, uc: 'butt' }) + P('M50 -4V24L42 37M50 24L58 37', { s: R('paper'), w: 4.5, uc: 'butt' }) + P('M50 -2V24', { s: R('muted'), w: 7, da: '1.4 3.6', uc: 'butt' })
      + kirp(id, SOL + SAG, ic) + P(SOL + SAG, { s: R(o.cizgi || 'ink'), w: 1.5 / k }), `translate(${f(x)} ${f(y)}) scale(${f(k * 100) / 100})`);
  };
  const ekran = (x, y, w, h) => Q(x, y, w, h, 14, { f: CELIK, s: R('muted') }) + Q(x + 9, y + 9, w - 18, h - 27, 6, { f: R('paper'), s: R('line') }) + E(x + w - 22, y + h - 9, 4, 4, { f: R('ok') }) + P(`M${x + 20} ${y + h - 9}h34`, { s: R('muted'), w: 3 });
  /* yuvarlak basınç göstergesi */
  const manometre = (S, x, y, r, ust, deger, o = {}) => {
    const a = (v) => (-210 + (v / ust) * 240) * Math.PI / 180, n = (v, q) => [x + q * Math.cos(a(v)), y + q * Math.sin(a(v))];
    let s = E(x, y, r + 6, r + 6, { f: CELIK, s: R('muted'), w: 2 }) + E(x, y, r, r, { f: R('paper'), s: R('line') });
    for (let v = 0; v <= ust; v += 5) { const b = v % 20 === 0; s += P(yol([n(v, r - 3), n(v, r - (b ? 11 : 7))]), { s: R('ink'), w: b ? 2 : 1 }); if (b) { const q = n(v, r - 20); s += S.t(q[0], q[1] + 5, String(v), { a: 'middle', c: 'k m' }); } }
    if (deger != null) s += P(yol([n(deger, -9), n(deger, r - 9)]), { s: R('crit'), w: 3 });
    return s + E(x, y, 4.5, 4.5, { f: R('ink') });
  };

  /* ---------- 1 · uyku çalışması ---------- */
  VIZ.kl30b_uyku = (el) => SEKIL.sahne(el, {
    baslik: 'Estudio del sueño, probabilidad de ventilación difícil con mascarilla y tendencia de la SpO₂ en la inducción', vb: [640, 372], vbDar: [380, 678], hareket: true,
    param: [{ id: 'a', ad: 'IAH', min: 0, max: 60, adim: 1, deger: 20 }, { id: 'c', ad: 'Nivel de CPAP', min: 4, max: 16, adim: 1, deger: 8 }],
    ciz: (S, t, p) => {
      const g = 25, dk = 318 - g, hizli = p.a > 30, zorMaske = p.c > 10;
      /* yumuşak doku bloğu (yüz çizilmez) */
      let s = P('M128 22C118 60 122 80 120 104C118 150 124 190 128 222C134 270 170 300 196 336H392V22Z', { f: YAG, s: R('warn'), w: 2 });
      s += P('M140 30C134 66 136 84 134 104C132 150 138 190 142 216C148 262 184 296 206 336H380V30Z', { f: mix('crit', 'paper', 14) });
      for (let k = 0; k < 5; k++) s += Q(344, 60 + k * 55, 40, 44, 7, { f: KEMIK, s: R('muted') }) + Q(347, 105 + k * 55, 34, 9, 4, { f: mix('basic', 'paper', 25) });
      /* hava yolu lümeni: burun → farenks → trakea */
      s += P(`M120 78C170 66 250 62 296 74C322 84 322 110 322 130V250L316 336H272L268 262C262 250 270 236 284 228L${f(dk)} 196C${f(dk - 4)} 170 ${f(dk - 4)} 150 ${f(dk - 8)} 128C276 106 220 102 120 104Z`, { f: R('paper'), s: R('crit'), w: 2 });
      s += P('M150 80C180 84 215 82 246 78M160 92C190 95 220 93 250 89', { s: MUKOZA, w: 6 });
      /* sert ve yumuşak damak, dil, epiglot */
      s += P('M136 112C180 106 226 108 250 112L250 119C222 116 180 116 138 121Z', { f: KEMIK, s: R('muted') });
      s += P(`M248 111C268 112 284 122 ${f(dk - 4)} 152C${f(dk - 6)} 160 ${f(dk - 12)} 160 ${f(dk - 16)} 152C274 134 262 124 248 120Z`, { f: KAS, s: R('crit') });
      const dil = `M146 166C160 128 226 120 262 136C${f(dk - 14)} 150 ${f(dk)} 176 ${f(dk - 1)} 200C${f(dk - 3)} 224 270 240 240 238C196 236 156 222 146 166Z`;
      s += P(dil, { f: KAS, s: R('crit'), w: 2 }) + kirp('lengua', dil, [0, 1, 2, 3, 4].map((k) => P(`M${176 + k * 12} 240C${186 + k * 15} 200 ${176 + k * 19} 164 ${160 + k * 26} 128`, { s: R('crit'), w: 1, o: 0.45 })).join(''));
      s += P('M268 250C274 232 288 222 298 214C304 226 296 242 280 254Z', { f: mix('warn', 'paper', 45), s: R('warn') });
      for (let k = 0; k < 5; k++) s += Q(264 + k * 0.8, 270 + k * 14, 8, 9, 3, { f: mix('basic', 'paper', 45), s: R('basic'), w: 1 });
      s += P('M270 262L296 268M320 262L300 268', { s: R('crit'), w: 4 });
      /* dar aralık ölçüsü */
      s += S.cizgi([[dk, 184], [322, 184]], { renk: 'basic', w: 5 });
      const nefes = orn([[122, 90], [210, 88], [292, 92], [321 - g / 2, 140], [320 - g / 2, 200], [298, 246], [294, 334]]);
      s += S.akis(nefes, t, { renk: 'basic', n: 7, hiz: 0.2, r: 3.6 });
      /* maske, hortum, CPAP cihazı */
      s += hortum([[60, 300], [26, 250], [20, 170], [40, 116], [66, 94]], 13);
      s += P('M66 78C76 58 100 50 112 46L116 140C98 134 76 120 66 108Z', { f: mix('basic', 'paper', 20), s: R('basic'), w: 2.4 });
      s += P('M112 44C122 50 122 60 118 74C116 96 116 112 121 128C123 136 120 142 114 142', { s: CELIK, w: 9 }) + P('M112 44C122 50 122 60 118 74C116 96 116 112 121 128C123 136 120 142 114 142', { s: R('muted'), w: 1.2 });

      s += Q(34, 286, 92, 66, 12, { f: CELIK, s: R('muted'), w: 2 }) + Q(44, 295, 52, 30, 5, { f: R('paper'), s: R('line') }) + S.t(70, 316, String(p.c), { a: 'middle', c: 'b', renk: zorMaske ? 'warn' : 'ink' }) + E(111, 311, 8, 8, { f: R('paper'), s: R('muted') }) + P('M111 311l4 -5', { s: R('ink'), w: 2 }) + S.t(70, 343, 'CPAP', { a: 'middle', c: 'k' });
      s += S.t(206, 186, 'lengua', { a: 'middle', c: 'b' }) + S.t(186, 60, 'nariz', { a: 'middle', c: 'k' }) + S.t(240, 320, 'tráquea', { a: 'middle', c: 'k' });
      if (S.dar) s = G(s, 'translate(-6 0) scale(.97)');
      /* indüksiyon monitörü */
      const m = ekran(408, 14, 226, 168) + S.t(426, 44, 'SpO₂', { c: 'b', renk: 'basic' }) + S.cizgi([[466, 54], [466, 148]], { renk: 'muted', w: 1.4, kesik: true }) + S.t(472, 150, 'inducción', { c: 'k m' })
        + P(hizli ? 'M424 64H474C496 66 506 82 516 108C522 124 528 134 534 136' : 'M424 64H490C530 66 570 74 618 92', { s: R(hizli ? 'crit' : 'basic'), w: 3.6 });
      /* iki eşik ölçeği */
      const olcek = (y, ad, v, a, b, e) => { const X = (q) => 414 + ((q - a) / (b - a)) * 206, ust = v > e; return S.t(414, y - 12, ad, { c: 'b k' }) + Q(414, y, 206, 10, 5, { f: mix('basic', 'paper', 30) }) + Q(X(e), y, 620 - X(e), 10, 5, { f: R(ad === 'IAH' ? 'crit-soft' : 'warn-soft') }) + P(`M${f(X(e))} ${y - 5}v20`, { s: R('ink'), w: 2 }) + S.t(X(e), y + 30, String(e), { a: 'middle', c: 'k b' }) + E(X(v), y + 5, 8, 8, { f: R(ust ? (ad === 'IAH' ? 'crit' : 'warn') : 'basic'), s: R('paper'), w: 2 }); };
      const al = olcek(214, 'IAH', p.a, 0, 60, 30) + S.t(620, 202, hizli ? 'desaturación rápida' : '', { a: 'end', c: 'b k', renk: 'crit' }) + olcek(296, 'Nivel de CPAP', p.c, 4, 16, 10) + S.t(620, 284, zorMaske ? '¿Vent. difícil con mascarilla?' : '', { a: 'end', c: 'b k', renk: 'warn' });
      return s + G(m + al, S.dar ? 'translate(-332 340)' : '');
    },
    metin: (p) => {
      const a = p.a > 30, c = p.c > 10;
      return `<b>IAH ${p.a}${a ? ' (superior a 30)' : ''}:</b> ${a ? 'hay riesgo de desaturación rápida y grave en la inducción' : 'este criterio no avisa de desaturación'} ${K(360)}. <b>Nivel de CPAP ${p.c}${c ? ' (superior a 10)' : ''}:</b> ${c ? 'la ventilación con mascarilla puede ser difícil' : 'este criterio no indica dificultad para ventilar con mascarilla'} ${K(360)}. El corte y la curva son esquemáticos; por debajo de los umbrales tampoco se descarta el riesgo.`;
    }
  });

  /* ---------- 2 · pozisyon (resim) ---------- */
  VIZ.kl30b_pozisyon = (el) => {
    const gor = [
      { ad: 'Rampa', resim: '../img/klinik/30b-rampa.webp', en: 1024, boy: 683, noktalar: [
        { x: 134, y: 185, ad: 'Oreja (conducto auditivo externo)', metin: `Debe estar en el mismo plano horizontal que el esternón ${K(362)}.` },
        { x: 235, y: 185, ad: 'Esternón (ext. sup.)', metin: `Es el otro extremo de la alineación. En la obesidad mórbida, la visión laríngea en la rampa es mejor que en la posición de olfateo ${K(362)}.` },
        { x: 322, y: 163, ad: 'Tórax', metin: `Antes de la preoxigenación se lleva a una inclinación de 25–30°; si hace falta, después se añade Trendelenburg inverso ${K(363)}.` },
        { x: 99, y: 304, ad: 'Rampa de mantas', metin: `Se hace con mantas y sábanas o con un dispositivo de posicionamiento ya preparado ${K(362)}.` },
        { x: 190, y: 218, ad: 'Cuello', metin: `Un cuello corto y grueso y el exceso de tejido blando en la faringe pueden dificultar la laringoscopia ${K(361)}.` }] },
      { ad: 'Puntos de presión', resim: '../img/klinik/30b-basi.webp', en: 1024, boy: 683, noktalar: [
        { x: 604, y: 289, ad: 'Región glútea', metin: `En decúbito supino, la presión sobre esta zona puede causar rabdomiólisis, insuficiencia renal y muerte ${K(361)}.` },
        { x: 213, y: 231, ad: 'Hombro y brazo', metin: `Para mantener la posición anatómica puede hacer falta un soporte adicional en el reposabrazos ${K(365)}.` },
        { x: 700, y: 229, ad: 'Cinturón de seguridad', metin: `Se puede mantener al paciente sujeto durante la sedación y el sueño ${K(365)}.` },
        { x: 511, y: 263, ad: 'Almohadilla junto a la cadera', metin: `Un soporte tipo saco de arena, junto con el cinturón, puede evitar el deslizamiento ${K(365)}.` },
        { x: 512, y: 460, ad: 'Columna de la mesa', metin: `La mesa debe soportar el peso del paciente ${K(365)}.` }] }];
    const bitir = SEKIL.cizim(el, { baslik: 'Rampa y puntos de presión sobre la mesa en el paciente obeso', giris: `Toque un número o un nombre. En la vista de rampa, la línea discontinua une la oreja con el esternón; esta línea debe ser horizontal ${K(362)}.`, gorunumler: gor });
    /* kulak–sternum hizası: kit yeniden çizdikçe eklenir */
    const hiza = () => {
      const sv = el.querySelector('.sk-cz-svg'), im = sv && sv.querySelector('image');
      if (!im || !/30b-rampa/.test(im.getAttribute('href')) || sv.querySelector('.kl30b-hiza')) return;
      const [a, b] = gor[0].noktalar, e = (b.y - a.y) / (b.x - a.x), y = (x) => a.y + e * (x - a.x);
      im.insertAdjacentHTML('afterend', `<path class="kl30b-hiza" d="M${a.x - 90} ${f(y(a.x - 90))}L${b.x + 150} ${f(y(b.x + 150))}" style="fill:none;stroke:var(--accent);stroke-width:4;stroke-dasharray:14 9"/>`);
    };
    hiza();
    const gz = new MutationObserver(hiza);
    gz.observe(el.querySelector('.sk-cz-res'), { childList: true });
    return () => { gz.disconnect(); bitir(); };
  };

  /* ---------- 3 · güvenli apne ---------- */
  const APNE = {
    a: { esik: '90%', alt: 'Fin: SpO₂ 90%', kol: [{ ad: 'Obeso', T: 3, belirsiz: true, yaz: 'menos de 3 min', w: 62 }, { ad: 'IMC normal', T: 6, yaz: '6 min', w: 84 }],
      m: `Tras la desnitrogenación con oxígeno al 100%, la SpO₂ baja al 90% en menos de 3 minutos en el obeso y en 6 minutos con IMC normal ${K(362)}. No se da un momento exacto para el obeso; por eso el final de la barra es incierto.` },
    b: { esik: 'hipoksemi', alt: 'Fin de la apnea sin hipoxemia', kol: [{ ad: 'Control', T: 2, yaz: '2 min', w: 66 }, { ad: 'CPAP + PEEP', T: 3, yaz: '3 min', w: 78, bas: true }],
      m: `CPAP en la preoxigenación y, tras la inducción, PEEP con mascarilla y ventilación mecánica: la apnea sin hipoxemia se alarga de 2 a 3 minutos ${K(362)}. En cambio, 3 minutos de CPAP de 7,5 cmH₂O en decúbito supino no cambiaron el tiempo en que la SpO₂ baja al 90% ${K(362)}.` },
    c: { esik: '92%', alt: 'Fin: SpO₂ 92%', kol: [{ ad: 'Supino', T: 2, yaz: '2 min', poz: 0 }, { ad: 'Espalda elevada 30°', T: 2.5, yaz: '2,5 min', poz: 1 }, { ad: 'Trendelenburg inverso 30°', T: 3, yaz: '3 min', poz: 2 }],
      m: `Tras la intubación se administra una mezcla de oxígeno al 50% y aire al 50% durante 5 minutos y luego se desconecta el circuito. El descenso al 92% tarda 2 minutos en decúbito supino; con la espalda elevada 30° tarda 30 segundos más y con Trendelenburg inverso de 30°, 1 minuto más ${K(363)}.` }
  };
  /* ameliyat masası: baş solda; poz 0 düz, 1 sırt yukarıda, 2 tümü eğik. Üstünde yandan akciğer */
  const masa = (S, x, y, poz, dolu, bitti) => {
    const ak = 'M-46 -9C-44 -24 -26 -30 -12 -26C-6 -22 -4 -14 -3 -8C-16 -5 -34 -5 -46 -9Z';
    const ust = G(Q(-66, -6, 66, 8, 4, { f: mix('basic', 'ink', 60) }) + Q(-64, -15, 15, 10, 5, { f: R('paper'), s: R('muted') }) + kirp('masa' + poz, ak, `<rect x="-50" y="-32" width="50" height="30" style="fill:${MUKOZA}"/><rect x="-50" y="${f(lerp(-5, -29, dolu))}" width="50" height="40" style="fill:${R('basic')};opacity:.62"/>`) + P(ak, { s: R(bitti ? 'crit' : 'ink'), w: 1.5 }), poz === 1 ? 'rotate(30)' : '');
    const alt = Q(0, -6, 52, 8, 4, { f: mix('basic', 'ink', 60) });
    return P(`M${x - 22} ${y + 36}H${x + 22}M${x} ${y + 34}V${y + 4}`, { s: R('muted'), w: 7 }) + G(ust + alt, `translate(${x} ${y})${poz === 2 ? ' rotate(30)' : ''}`) + (poz ? P(`M${x - 40} ${y}H${x - 6}`, { s: R('accent'), w: 1.4, da: '4 3' }) + S.t(x - 46, y + 18, '30°', { a: 'middle', c: 'b k', renk: 'accent' }) : '');
  };
  VIZ.kl30b_apne = (el) => SEKIL.sahne(el, {
    baslik: 'Tiempo hasta cada umbral de saturación de oxígeno durante la apnea', vb: [640, 396], vbDar: [380, 410],
    secenek: { id: 'c', ad: 'Estudio', liste: [{ d: 'a', ad: 'Obeso / IMC normal' }, { d: 'b', ad: 'CPAP + PEEP' }, { d: 'c', ad: 'Posición' }] },
    param: [{ id: 't', ad: 'Tiempo en apnea', min: 0, max: 7, adim: 0.1, deger: 1.5, birim: 'min' }],
    ciz: (S, _t, p) => {
      const c = APNE[p.c], n = c.kol.length, x0 = S.dar ? 132 : 176, x1 = S.w - 20, X = (v) => lerp(x0, x1, v / 7), ust = 46, H = 300 / n, taban = ust + 300;
      let s = `<linearGradient id="kl30b-gec" x1="0" x2="1"><stop offset="0.45" style="stop-color:${R('basic')}"/><stop offset="1" style="stop-color:${R('crit')}"/></linearGradient>`;
      for (let v = 0; v <= 7; v++) s += S.cizgi([[X(v), ust], [X(v), taban]], { renk: 'line', w: 1 }) + S.t(X(v), taban + 18, String(v), { a: 'middle', c: 'k m' });
      c.kol.forEach((k, i) => {
        const y = ust + i * H, b = p.t >= k.T, dolu = clamp(1 - (p.t / k.T) * 0.92, 0.04, 1), sy = y + H / 2 + 4;
        if (k.poz != null) s += masa(S, S.dar ? 70 : 82, sy + 2, k.poz, dolu, b);
        else {
          const ax = (S.dar ? 60 : 78) - k.w / 2;
          s += akciger('ap' + i, ax, sy - k.w / 2, k.w, dolu, { cizgi: b ? 'crit' : 'ink' });
          if (k.bas) s += S.ok([[ax + k.w / 2, sy - k.w / 2 - 26], [ax + k.w / 2, sy - k.w / 2 - 6]], { renk: 'accent', w: 3 });
          if (k.ad === 'Obeso') s += P(`M${ax - 4} ${sy + k.w * 0.46}Q${ax + k.w / 2} ${sy + k.w * 0.28} ${ax + k.w + 4} ${sy + k.w * 0.46}`, { s: KAS, w: 6 });
        }
        s += S.t(x0, sy - 24, k.ad, { c: 'b k' }) + S.t(x1, sy - 24, k.yaz, { a: 'end', c: 'b', renk: b ? 'crit' : 'basic' });
        s += Q(x0, sy - 13, x1 - x0, 26, 6, { f: R('crit-soft') }) + `<rect x="${x0}" y="${f(sy - 13)}" width="${f(X(k.T) - x0)}" height="26" rx="6" style="fill:${k.belirsiz ? 'url(#kl30b-gec)' : R('basic')}"/>`;
        if (p.t > 0) s += Q(x0, sy + 17, X(Math.min(p.t, 7)) - x0, 4, 2, { f: R(b ? 'crit' : 'accent') });
        s += P(`M${f(X(k.T))} ${f(sy - 18)}v36`, { s: R('crit'), w: 3, da: k.belirsiz ? '4 4' : '' });
      });
      const cx = X(p.t), r = clamp(cx, 34, S.w - 40);
      s += S.cizgi([[cx, 34], [cx, taban]], { renk: 'ink', w: 2 }) + Q(r - 34, 6, 68, 28, 14, { f: R('ink') }) + S.t(r, 25, virgul(p.t) + ' min', { a: 'middle', c: 'b k', renk: 'paper' });
      return s + S.t(S.dar ? S.w / 2 : (x0 + x1) / 2, taban + 42, c.alt, { a: 'middle', c: 'k' });
    },
    metin: (p) => `${APNE[p.c].m} El relleno azul del pulmón representa de forma esquemática la reserva de oxígeno; no es una medición.`
  });

  /* ---------- 4 · PEEP ve rekruitman ---------- */
  const PEEP = {
    yok: { m: `<b>Sin PEEP.</b> Durante la anestesia, las unidades de intercambio gaseoso pueden cerrarse ${K(362)}. Aquí se dibujan cerrados los alvéolos de la zona posterior.` },
    p10: { m: `<b>PEEP de 10 cmH₂O.</b> Bajo bloqueo neuromuscular mejora la mecánica respiratoria, sube la PaO₂ y baja la diferencia A–a de oxígeno; el beneficio es más marcado en el obeso que en las personas de peso normal ${K(363)}.` },
    r55: { m: `<b>Primero abrir, después mantener abierto.</b> Una insuflación continua de 10 segundos hasta 55 cmH₂O y después PEEP previenen la atelectasia y mejoran la oxigenación; ninguna de las dos por sí sola protege tanto ${K(363)}. El libro no da el valor de PEEP del estudio.` },
    l50: { m: `<b>Reclutamiento repetido de 50 cmH₂O + PEEP de 12 cmH₂O en el neumoperitoneo.</b> En el estudio, la PaO₂ aumentó, pero apareció hipotensión que requirió vasopresor ${K(363)}.` },
    l15: { m: `<b>PEEP de 15 ± 1 cmH₂O en el neumoperitoneo.</b> Se conserva la CRF normal; hizo falta un expansor del volumen intravascular ${K(363)}.` }
  };
  const ara = (t, a, b) => { const u = clamp((t - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
  const peepDurum = (m, t) => {
    if (m === 'p10') return { b: 10, o: 0.62 };
    if (m === 'r55') return { b: t < 11 ? 55 * ara(t, 0.2, 1) : null, o: lerp(0.08, 0.96, ara(t, 1, 3.8)), sn: clamp((t - 1) / 10, 0, 1), sonra: t >= 11 };
    if (m === 'l50') { const d = (x) => ara(t, x, x + 0.5) * (1 - ara(t, x + 1.5, x + 2)); return { b: lerp(12, 50, Math.max(d(0.4), d(3))), o: 0.08 + 0.45 * ara(t, 0.7, 1.9) + 0.4 * ara(t, 3.3, 4.5) }; }
    if (m === 'l15') return { b: 15, o: 0.86 };
    return { b: 0, o: 0.06 };
  };
  VIZ.kl30b_peep = (el) => SEKIL.sahne(el, {
    baslik: 'Diafragma y alvéolos posteriores en un corte del tronco con el paciente en decúbito supino', vb: [640, 372], vbDar: [380, 694], hareket: true, sure: 14,
    secenek: { id: 'm', ad: 'Intervención', liste: [{ d: 'yok', ad: 'Sin PEEP' }, { d: 'p10', ad: 'PEEP 10' }, { d: 'r55', ad: 'Reclutamiento 55 + PEEP' }, { d: 'l50', ad: 'Laparoscopia: 50 + PEEP 12' }, { d: 'l15', ad: 'Laparoscopia: PEEP 15' }] },
    ciz: (S, t, p) => {
      const d = peepDurum(p.m, t), pn = p.m[0] === 'l', nef = Math.sin(t * 2.1), xd = (pn ? 112 : 150) + nef * 3 + (d.b || 0) * 0.25, ky = pn ? 18 : 44;
      /* gövde kesiti: ön üstte, sırt masada, baş yönü solda */
      let s = Q(0, 292, 392, 15, 6, { f: mix('basic', 'ink', 55) }) + P(`M2 74C60 54 140 50 204 64C250 ${ky - 10} 340 ${ky - 20} 390 ${ky + 18}V292H2Z`, { f: YAG, s: R('warn'), w: 2 });
      const bosluk = `M2 100C60 78 140 76 206 90C262 ${ky + 24} 330 ${ky + 18} 390 ${ky + 46}V240H2Z`;
      s += P(bosluk, { f: pn ? mix('accent', 'paper', 16) : MUKOZA, s: KAS, w: 7 });
      for (let k = 0; k < 10; k++) s += Q(6 + k * 39, 246, 32, 26, 5, { f: KEMIK, s: R('muted') }) + P(`M${22 + k * 39} 272l6 14`, { s: KEMIK, w: 8 }) + (k < 9 ? Q(38 + k * 39, 249, 6, 20, 3, { f: mix('basic', 'paper', 35) }) : '');
      for (let k = 0; k < 5; k++) s += E(26 + k * 40, 83 - Math.sin(k / 4 * 3) * 7 + (k === 0 ? 4 : 0), 8, 5, { f: KEMIK, s: R('muted') });
      /* karın organları */
      const ak = `M28 166C26 122 48 94 98 90C140 86 180 88 200 94C${f(xd)} 112 ${f(xd)} 190 236 234C170 238 92 238 56 232C36 226 28 196 28 166Z`;
      const ic = pn ? 24 : 0;
      s += P(`M206 ${100 + ic}C${f(xd + 12)} ${118 + ic / 2} ${f(xd + 12)} 188 238 232C262 236 276 214 270 178C268 148 258 ${116 + ic} 206 ${100 + ic}Z`, { f: KARACIGER, s: R('crit') });
      s += kirp('karin', bosluk, [[[284, 112], [318, 98], [352, 112], [386, 104]], [[290, 146], [326, 136], [354, 150], [388, 142]], [[286, 182], [320, 172], [350, 184], [388, 176]], [[284, 216], [322, 208], [354, 220], [388, 212]]].map((q) => boru(q.map((z) => [z[0], z[1] + ic * 0.5 * (1 - (z[1] - 100) / 130)]), 22, { k: 4, uc: 'round' })).join('')) + P(bosluk, { s: KAS, w: 7 });
      /* akciğer, bağımlı bölgede atelektazi */
      const kal = lerp(64, 5, d.o);
      s += kirp('akp', ak, `<rect x="0" y="60" width="260" height="190" style="fill:${mix('basic', 'paper', 34)}"/>` + P('M30 150L86 148M86 148C112 128 128 118 158 108M86 148C116 150 132 154 152 160M86 148C104 170 122 188 152 206M112 130C108 118 104 110 96 104M112 176C104 190 96 200 84 210', { s: R('paper'), w: 6 }) + P(`M0 ${f(240 - kal)}C40 ${f(232 - kal)} 70 ${f(246 - kal)} 110 ${f(238 - kal)}S190 ${f(232 - kal)} 250 ${f(240 - kal)}V250H0Z`, { f: KOYU(60), o: 0.8 }));
      s += P(ak, { s: R('basic'), w: 2 }) + boru([[0, 152], [34, 151]], 13, { dis: R('muted'), ic: R('paper'), k: 4 });
      s += P(`M203 92C${f(xd + 5)} 112 ${f(xd + 5)} 190 238 236`, { s: KIRMIZI, w: 6 });
      if (pn) s += G(Q(-5, -44, 10, 62, 3, { f: CELIK, s: R('muted') }) + Q(-10, -54, 20, 14, 4, { f: mix('accent', 'paper', 60), s: R('accent') }), 'translate(316 60) rotate(14)') + S.t(252, 84, 'gas', { c: 'b k', renk: 'accent' });
      s += S.t(100, 122, 'pulmón', { a: 'middle', c: 'b k' }) + S.t(10, 328, '← cabeza', { c: 'k m' }) + S.t(196, 328, 'diafragma', { a: 'middle', c: 'k' }) + S.cizgi([[196, 314], [173.69 + 0.27 * (xd + 5), 221.33]], { renk: 'ink', w: 1.2 });
      const bag = S.dar ? [[126, 214], [126, 366]] : [[126, 216], [440, 80]];
      /* büyüteç: alveol kümesi */
      let b = E(514, 108, 94, 94, { f: R('paper'), s: R('accent'), w: 3 });
      const yer = [[-54, -8], [-40, 38], [0, 58], [42, 36], [54, -10], [2, 12]];
      b += P(yol(orn([[514, 18], [516, 52], [514, 96]])), { s: R('basic'), w: 17, uc: 'butt' }) + yer.map((q) => P(`M514 94L${514 + q[0]} ${108 + q[1]}`, { s: R('basic'), w: 11 })).join('');
      const acik = yer.map((_, k) => clamp(d.o * 6 - k, 0, 1));
      yer.forEach((q, k) => { const o = acik[k], r = lerp(11, 25, o) * (1 + 0.03 * nef * o), cx = 514 + q[0], cy = 108 + q[1], z = [];
        for (let i = 0; i <= 54; i++) { const a = i / 54 * 2 * Math.PI, rr = r * (1 + (o > 0.5 ? 0.03 : 0.13) * (Math.sin(a * 5 + k) + 0.7 * Math.sin(a * 3 + 2 * k))); z.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]); }
        b += P(yol(z) + 'Z', { f: o > 0.5 ? mix('basic', 'paper', 22) : KOYU(60), s: R(o > 0.5 ? 'basic' : 'crit'), w: 2 }) + P(`M${f(cx - r - 3)} ${f(cy + r * 0.5)}Q${f(cx)} ${f(cy + r * 1.35)} ${f(cx + r + 3)} ${f(cy + r * 0.5)}`, { s: KIRMIZI, w: 3 }); });
      b += yer.map((q, k) => acik[k] > 0.5 ? P(`M514 94L${f(514 + q[0] * 0.8)} ${f(108 + q[1] * 0.8)}`, { s: mix('basic', 'paper', 22), w: 7 }) : '').join('') + P('M515 20L514 96', { s: mix('basic', 'paper', 22), w: 11, uc: 'butt' });
      b += S.t(514, 224, 'alvéolos de la zona posterior', { a: 'middle', c: 'k' });
      /* basınç göstergesi ve sonuç okları */
      b += manometre(S, 462, 300, 50, 60, d.b);
      if (d.sn) b += `<circle cx="462" cy="300" r="62" pathLength="100" transform="rotate(-90 462 300)" style="fill:none;stroke:${R('accent')};stroke-width:6;stroke-dasharray:${f(d.sn * 100)} 100"/>`;
      const bi = d.sonra ? 'PEEP' : `${p.m === 'l15' ? '15 ± 1' : Math.round(d.b)}`;
      b += S.t(462, 336, bi, { a: 'middle', c: 'b k' }) + S.t(540, 258, 'cmH₂O', { c: 'k m' });
      if (d.sn) b += S.t(540, 282, Math.floor(d.sn * 10) + ' s', { c: 'b', renk: 'accent' });
      const iyi = { p10: 'PaO₂ ↑', r55: 'atelectasia ↓', l50: 'PaO₂ ↑', l15: 'CRF normal' }[p.m];
      if (iyi && d.o > 0.5) b += S.t(540, 308, iyi, { c: 'b', renk: 'ok' });
      if (p.m === 'l50' && d.o > 0.5) b += S.t(540, 332, ['presión', 'arterial ↓'], { c: 'b', renk: 'crit' });
      if (p.m === 'l15') b += S.t(540, 332, ['volumen', 'requerido'], { c: 'b k', renk: 'warn' });
      return s + S.cizgi(bag, { renk: 'accent', w: 1.6, kesik: true }) + E(126, 212, 15, 15, { s: R('accent'), w: 2.5 }) + G(b, S.dar ? 'translate(-344 336)' : '');
    },
    metin: (p) => PEEP[p.m].m
  });

  /* ---------- 5 · doz ağırlığı ---------- */
  const ILAC = [['pb', 'Propofol: inicio', 'i', `La dosis inicial de propofol se basa en el PCI ${K(364)}; para la dosis de mantenimiento se usa otro peso de referencia.`], ['pi', 'Propofol: mantenimiento', 't', `El mantenimiento del propofol se basa en el PCT ${K(364)}.`],
    ['sb', 'Sufentanilo: inicio', 't', `La dosis inicial de sufentanilo se basa en el PCT ${K(364)}; para la dosis de mantenimiento se usa otro peso de referencia.`], ['si', 'Sufentanilo: mantenimiento', 'i', `El mantenimiento del sufentanilo se basa en el PCI ${K(364)}.`],
    ['re', 'Remifentanilo', 'i', `El remifentanilo se dosifica según el PCI ${K(364)}. La fuente no da un peso aparte para el mantenimiento.`],
    ['rb', 'Rocuronio, vecuronio', 'i', `La dosis inicial se basa en el PCI ${K(364)}.`], ['ri', 'Roc/vec: dosis extra', '', `La dosis adicional se ajusta según una monitorización neuromuscular estrecha, sin basarse en el peso ${K(364)}.`],
    ['su', 'Sugammadex', 'i', `El libro indica calcular la dosis según el PCI ${K(364)}. La ficha técnica es distinta; véase la Nota del Atlas más abajo.`],
    ['mi', 'Midazolam', 't', ''], ['fe', 'Fentanilo', 't', ''], ['sk', 'Succinilcolina', 't', ''], ['ci', 'Cisatracurio', 't', '']];
  VIZ.kl30b_doz = (el) => SEKIL.sahne(el, {
    baslik: 'Peso de dosificación ilustrado con un corte abdominal y una balanza', vb: [640, 330], vbDar: [380, 524],
    secenek: { id: 'i', ad: 'Fármaco y fase', liste: ILAC.map((x) => ({ d: x[0], ad: x[1] })) },
    param: [{ id: 'T', ad: 'PCT (total)', min: 110, max: 220, adim: 1, deger: 150, birim: 'kg' }, { id: 'I', ad: 'PCI (ideal)', min: 45, max: 85, adim: 1, deger: 65, birim: 'kg' }],
    ciz: (S, _t, p) => {
      const sec = ILAC.find((x) => x[0] === p.i)[2], k = 10.1, rT = k * Math.sqrt(p.T), rI = k * Math.sqrt(p.I), rY = k * Math.sqrt(1.2 * p.I), y = 268 - rT * 0.7, kay = (rT - rY) * 0.7 * 0.45, cx = S.dar ? 190 : 164, yc = y + kay;
      const soluk = (a) => (sec && sec !== a ? 0.4 : 1);
      /* tartı tablası */
      let s = Q(cx - 130, 270, 260, 16, 7, { f: CELIK, s: R('muted'), w: 2 }) + P(`M${cx - 110} 288h220l8 14h-236Z`, { f: CELIK_A, s: R('muted') });
      /* gövde kesiti: cilt, yağ, kas, omur, organlar */
      s += G(E(cx, y, rT, rT * 0.7, { f: YAG, s: KAS, w: 3 }) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => { const a = i / 12 * 6.283, q = (u) => [cx + lerp(rY, rT, u) * Math.cos(a), lerp(yc, y, u) + lerp(rY, rT, u) * 0.7 * Math.sin(a)]; return P(yol([q(0.25), q(0.85)]), { s: R('warn'), w: 1.2, o: 0.45 }); }).join(''), '', soluk('t'));
      s += G(E(0, 0, 1, 0.7, { f: KAS, s: R('crit'), w: 0.02 }) + E(0, -0.04, 0.85, 0.54, { f: MUKOZA, s: R('crit'), w: 0.012 })
        + P('M-0.78 -0.1C-0.76 -0.42 -0.3 -0.56 0.12 -0.46C0.2 -0.34 -0.06 -0.2 -0.22 -0.06C-0.36 0.1 -0.52 0.26 -0.68 0.2C-0.76 0.14 -0.8 0.02 -0.78 -0.1Z', { f: KARACIGER, s: R('crit'), w: 0.015 })
        + [[0.36, -0.3], [0.56, -0.2], [0.4, -0.08], [0.64, 0.02], [0.2, -0.16], [0.46, 0.12]].map((q) => E(q[0], q[1], 0.12, 0.1, { f: mix('crit', 'paper', 30), s: R('crit'), w: 0.018 }) + E(q[0], q[1], 0.05, 0.035, { f: R('paper') })).join('')
        + [-1, 1].map((i) => E(i * 0.27, 0.36, 0.12, 0.13, { f: KAS, s: R('crit'), w: 0.012 }) + P(`M${i * 0.46} 0.16C${i * 0.64} 0.14 ${i * 0.7} 0.36 ${i * 0.52} 0.4C${i * 0.44} 0.38 ${i * 0.5} 0.3 ${i * 0.46} 0.27C${i * 0.42} 0.24 ${i * 0.42} 0.18 ${i * 0.46} 0.16Z`, { f: KOYU(66), s: R('crit'), w: 0.012 })).join('')
        + E(0.08, 0.12, 0.055, 0.055, { f: R('crit') }) + E(-0.1, 0.13, 0.07, 0.05, { f: R('basic') })
        + P('M-0.09 0.46L-0.3 0.54M0.09 0.46L0.3 0.54M0 0.48V0.64', { s: KEMIK, w: 0.07 }) + E(0, 0.32, 0.16, 0.13, { f: KEMIK, s: R('muted'), w: 0.014 }) + E(0, 0.49, 0.06, 0.045, { f: R('warn-soft'), s: R('muted'), w: 0.014 }), `translate(${f(cx)} ${f(yc)}) scale(${f(rI)})`, soluk('i'));
      s += E(cx, yc, rY, rY * 0.7, { s: R('ink'), w: 1.6, da: '5 4' });
      if (sec === 'i') s += E(cx, yc, rI, rI * 0.7, { s: R('accent'), w: 5 });
      if (sec === 't') s += E(cx, y, rT, rT * 0.7, { s: R('accent'), w: 5 });
      s += S.t(cx, 322, 'áreas proporcionales al peso', { a: 'middle', c: 'k m' });
      /* kadran 0–240 kg */
      const ox = 492, oy = 178, r = 100, n = (v, q) => { const a = Math.PI * (1 - v / 240); return [ox + q * Math.cos(a), oy - q * Math.sin(a)]; };
      let b = P(`M${ox - r - 10} ${oy + 14}V${oy}A${r + 10} ${r + 10} 0 0 1 ${ox + r + 10} ${oy}V${oy + 14}Z`, { f: CELIK, s: R('muted'), w: 2 }) + P(`M${ox - r} ${oy + 6}V${oy}A${r} ${r} 0 0 1 ${ox + r} ${oy}V${oy + 6}Z`, { f: R('paper'), s: R('line') });
      for (let v = 0; v <= 240; v += 10) { const bu = v % 60 === 0; b += P(yol([n(v, r - 2), n(v, r - (bu ? 13 : 7))]), { s: R('ink'), w: bu ? 2.2 : 1 }); if (bu) { const q = n(v, r - 26); b += S.t(q[0], q[1] + 5, String(v), { a: 'middle', c: 'k m' }); } }
      [[p.I, 'PCI', 12, 'i'], [1.2 * p.I, 'MCM', 30, 'y'], [p.T, 'PCT', 12, 't']].forEach(([v, ad, dis, kod]) => { const q = n(v, r + dis + 6), on = sec === kod; b += P(yol([n(v, r - 4), n(v, r + dis)]), { s: R(on ? 'accent' : 'ink'), w: on ? 5 : 2 }) + S.t(q[0], q[1], ad, { a: v < 120 ? 'end' : v < 132 ? 'middle' : 'start', c: 'b k', renk: on ? 'accent' : 'ink' }); });
      const dv = sec === 'i' ? p.I : sec === 't' ? p.T : null;
      if (dv != null) b += P(yol([n(dv, -14), n(dv, r - 16)]), { s: R('crit'), w: 4 });
      b += E(ox, oy, 8, 8, { f: R('ink') });
      b += S.t(ox, 216, p.i === 'su' ? 'Miller (la ficha técnica difiere)' : 'Peso de dosificación', { a: 'middle', c: 'k' }) + `<g class="kl30b-buyuk">${S.t(ox, 246, dv != null ? dv + ' kg' : 'Control del BNM', { a: 'middle', c: 'b', renk: 'accent' })}</g>` + S.t(ox, 276, `MCM ≈ 1,2 × ${p.I} = ${virgul(1.2 * p.I)} kg`, { a: 'middle', c: 'k' });
      return S.dar ? G(s + G(b, 'translate(-302 290)'), 'translate(0 -52)') : s + b;
    },
    metin: (p) => { const x = ILAC.find((z) => z[0] === p.i), ag = x[2] === 'i' ? `PCI, ${p.I} kg` : x[2] === 't' ? `PCT, ${p.T} kg` : 'según control del BNM'; return `<b>${x[1]}: ${ag}.</b> ${x[3] || `La fuente dosifica este fármaco según el PCT y no da un peso aparte para el mantenimiento ${K(364)}.`} El corte es esquemático: el borde naranja es la grasa y la línea discontinua, la MCM.`; }
  });

  /* ---------- 6 · epidural ---------- */
  VIZ.kl30b_epidural = (el) => SEKIL.sahne(el, {
    baslik: 'Extensión epidural en un paciente de peso normal y en uno con obesidad', vb: [640, 420], vbDar: [380, 420], hareket: true,
    param: [{ id: 'v', ad: 'Volumen relativo (esquemático)', min: 0, max: 100, adim: 1, deger: 45 }],
    ciz: (S, t, p) => {
      const v = p.v / 100, d = S.dar;
      const panel = (id, x0, obez) => {
        const bw = d ? 28 : 54, g = obez ? 8 : 17, xs = x0 + 8 + bw + 5, sw = d ? 24 : 32, xe = xs + sw, xf = xe + g, sl = d ? 34 : 56, xy = xf + sl + 10, xc = xy + (obez ? (d ? 44 : 92) : (d ? 12 : 22)), ust = 34, alt = 322, ad = 41.2;
        let s = Q(x0 + 4, ust, xy - x0 - 4, alt - ust, 0, { f: mix('crit', 'paper', 34) }) + Q(xy, ust, xc - xy, alt - ust, 0, { f: YAG }) + P(`M${xc} ${ust}V${alt}`, { s: KAS, w: 5, uc: 'butt' });
        for (let y = ust + 16; y < alt - 16; y += 26) for (let x = xy + 9; x < xc - 8; x += 17) s += E(x, y + ((x - xy) % 2) * 8, 7, 9, { s: R('warn'), w: 1, o: 0.5 });
        for (let k = 0; k < 7; k++) { const y = ust + k * ad;
          s += P(`M${x0 + 8} ${f(y + 3)}Q${x0 + 13} ${f(y + 16)} ${x0 + 8} ${f(y + 30)}H${x0 + 8 + bw}Q${x0 + 3 + bw} ${f(y + 16)} ${x0 + 8 + bw} ${f(y + 3)}Z`, { f: KEMIK, s: R('muted') }) + Q(x0 + 8, y + 31.5, bw, 8.5, 4, { f: mix('basic', 'paper', 32), s: R('basic'), w: 0.8 });
          s += P(`M${xf + 3} ${f(y + 4)}C${xf + sl * 0.5} ${f(y + 6)} ${xf + sl * 0.8} ${f(y + 15)} ${xf + sl} ${f(y + 24)}C${xf + sl} ${f(y + 34)} ${xf + sl * 0.75} ${f(y + 34)} ${xf + sl * 0.6} ${f(y + 29)}C${xf + sl * 0.4} ${f(y + 23)} ${xf + 12} ${f(y + 22)} ${xf + 3} ${f(y + 21)}Z`, { f: KEMIK, s: R('muted') }); }
        /* kese, sinir kökleri, epidural boşluk */
        s += Q(xs, ust, sw, alt - ust, 0, { f: mix('basic', 'paper', 22) }) + [0.2, 0.4, 0.6, 0.8].map((u) => P(`M${f(xs + sw * u)} ${ust}C${f(xs + sw * u + 3)} 130 ${f(xs + sw * u - 3)} 230 ${f(xs + sw * u)} ${alt}`, { s: mix('warn', 'ink', 70), w: 1.6, o: 0.75 })).join('');
        s += Q(xe, ust, g, alt - ust, 0, { f: R('paper') });
        const C = 2150, yi = 237, uc = yi - 22, yu = Math.max(ust + 4, uc - v * C * 0.66 / g), ya = Math.min(alt - 2, uc + v * C * 0.3 / g);
        if (v > 0) s += Q(xe + 1, yu, g - 2, ya - yu, 4, { f: R('clin'), o: 0.82 }) + S.akis([[xe + g / 2, uc], [xe + g / 2, yu]], t, { renk: 'clin-soft', n: 5, hiz: 0.22, r: obez ? 2.2 : 3.2 });
        s += P(`M${xs} ${ust}V${alt}M${xe} ${ust}V${alt}`, { s: R('basic'), w: 2.4, uc: 'butt' }) + P(`M${xf} ${ust}V${alt}`, { s: R('warn'), w: 3, uc: 'butt' });
        /* kateter: spinöz çıkıntılar arasından */
        const kat = orn([[xc + 14, yi + 4], [xc - 4, yi + 2], [xf + sl * 0.5, yi - 1], [xf + 2, yi + 1], [xe + g / 2, yi - 8], [xe + g / 2, uc]]);
        s += P(yol(kat), { s: R('ink'), w: 4.4 }) + P(yol(kat), { s: R('accent'), w: 2.4 });
        if (v > 0) s += S.cizgi([[xe - 7, yu], [xf + 9, yu]], { renk: 'clin', w: 3.4 });
        s += S.t(x0 + 6, 20, obez ? 'Obeso' : 'Peso normal', { c: 'b' });
        s += S.cizgi([[xe + g / 2, alt - 4], [xe + g / 2, alt + 10]], { renk: 'ink', w: 1.4 }) + S.t(xe + g / 2, alt + 25, 'espacio epidural', { a: 'middle', c: 'k' });
        if (obez && !d) s += S.t((xy + xc) / 2 + 5, 130, 'grasa subcutánea', { a: 'middle', c: 'k b', r: -90 });
        const yuk = obez && v > 0.72;
        if (yuk) s += (d ? '' : akciger('ep', xc + 10, 38, 50, 0.25, { cizgi: 'crit', renk: 'crit' }));
        /* eşit hacimli enjektör */
        const L = d ? 54 : 82, ex = x0 + (d ? 14 : 30), bx = ex + L + 8, ey = 372, pl = v * L;
        s += P(`M${bx + L} ${ey + 9}h16`, { s: R('muted'), w: 5 }) + Q(bx, ey, L, 18, 3, { f: R('paper'), s: R('muted'), w: 2 }) + P(`M${bx} ${ey - 5}v28`, { s: R('muted'), w: 4 }) + Q(bx + pl, ey + 2, L - pl - 1, 14, 2, { f: R('clin'), o: 0.8 });
        s += P(`M${f(bx + pl - L)} ${ey + 9}H${f(bx + pl - 4)}`, { s: CELIK, w: 7, uc: 'butt' }) + P(`M${f(bx + pl - L)} ${ey - 1}v20`, { s: R('muted'), w: 5 }) + Q(bx + pl - 5, ey + 1, 7, 16, 2, { f: R('ink') });
        for (let k = 1; k < 6; k++) s += P(`M${f(bx + k * L / 6)} ${ey}v6`, { s: R('muted'), w: 1.2 });
        return s + (yuk ? S.t(x0 + (d ? 4 : 40), 411, 'dificultad respiratoria ↑', { c: 'b k', renk: 'crit' }) : S.t(x0 + (d ? 14 : 40), 411, 'mismo volumen', { c: 'k m' }));
      };
      return panel('n', d ? 0 : 10, false) + panel('o', d ? 178 : 312, true);
    },
    metin: (p) => `El espacio epidural es más estrecho en la obesidad; con el mismo volumen, el fármaco puede extenderse más hacia arriba ${K(364)}. ${p.v > 72 ? `Un bloqueo alto causa en el paciente obeso una dificultad respiratoria más grave ${K(364)}.` : 'Aumente el volumen y compare los dos límites superiores.'} El control deslizante no muestra una dosis clínica ni un umbral de bloqueo. El catéter puede salirse del espacio epidural y puede hacer falta una aguja larga ${K(364)}.`
  });

  /* ---------- 7 · oksijen altında hipoventilasyon ---------- */
  const NEFES = { n: [0.2, 1.8, 3.4, 5, 6.6, 8.2, 9.8, 11.4], a: [0.2, 1.8, 4.6, 8.6], x: [0.2, 1.8] };
  VIZ.kl30b_monitor = (el) => SEKIL.sahne(el, {
    baslik: 'Tendencia de la SpO₂ y capnograma al disminuir la respiración', vb: [640, 356], vbDar: [380, 590], hareket: true, sure: 12,
    secenek: { id: 's', ad: 'Respiración', liste: [{ d: 'a', ad: 'Respiración reducida' }, { d: 'x', ad: 'Apnea' }, { d: 'n', ad: 'Respiración normal' }] },
    param: [{ id: 'o', ad: 'Oxígeno suplementario (izquierda: apagado, derecha: encendido)', min: 0, max: 1, adim: 1, deger: 1 }],
    ciz: (S, t, p) => {
      const N = NEFES[p.s], ac = p.o > 0.5, sol = N.find((b) => t >= b && t < b + 1.4), hac = sol == null ? 0 : Math.sin((t - sol) / 1.4 * Math.PI), kk = p.s === 'a' && t > 3 ? 0.05 : 0.11;
      const w = 138 * (1 + kk * hac), ax = 112 - w / 2;
      /* duvar oksijen akış ölçeri */
      let s = Q(14, 14, 44, 18, 4, { f: CELIK, s: R('muted') }) + P('M36 32V44', { s: R('muted'), w: 7 }) + P('M24 44H48L45 122H27Z', { f: mix('basic', 'paper', 12), s: R('muted'), w: 2 }) + [0, 1, 2, 3, 4].map((k) => P(`M27 ${56 + k * 14}h6`, { s: R('muted'), w: 1.4 })).join('') + E(37, ac ? 70 : 114, 5.5, 5.5, { f: R('ink') }) + Q(22, 122, 28, 16, 4, { f: CELIK, s: R('muted') }) + E(56, 130, 6, 8, { f: R('basic'), s: R('muted') }) + S.t(64, 26, ac ? 'Con O₂' : 'Sin O₂', { c: 'b k', renk: ac ? 'basic' : 'muted' });
      const h = orn([[36, 138], [34, 168], [66, 168], [78, 120], [94, 92], [110, 96]]);
      s += P(yol(h), { s: R('muted'), w: 6 }) + P(yol(h), { s: mix('basic', 'paper', 25), w: 3.4 }) + (ac ? S.akis(h, t, { renk: 'basic', n: 6, hiz: 0.35, r: 3 }) : '');
      const or = orn([[116, 96], [134, 78], [176, 66], [224, 70]]);
      s += akciger('mo', ax, 108, w, ac ? 0.95 : 0.6) + E(112, 102, 13, 8, { f: CELIK_A, s: R('muted'), w: 2 });
      const ornek = S.dar ? orn([[116, 96], [160, 80], [250, 96], [290, 200], [290, 262]]) : or;
      s += P(yol(ornek), { s: R('warn'), w: 3 }) + S.t(S.dar ? 200 : 130, S.dar ? 72 : 60, S.dar ? 'Línea de muestreo de CO₂' : 'Muestreo de CO₂', { c: 'k', renk: 'warn' });
      if (sol != null && !S.dar) s += S.ok(hac > 0 && t - sol < 0.7 ? [[112, 262], [112, 276]] : [[112, 276], [112, 262]], { renk: 'basic', w: 2.4 });
      s += S.t(112, S.dar ? 254 : 296, sol != null ? 'respira' : p.s === 'x' && t >= 3.2 ? 'apne' : 'pausa', { a: 'middle', c: 'b k', renk: sol != null ? 'basic' : p.s === 'x' && t >= 3.2 ? 'crit' : 'muted' });
      /* monitör */
      const x0 = 224, W = 408, xa = x0 + 22, wa = W - 44, X = (q) => xa + q / 12 * wa;
      let m = ekran(x0, 10, W, 336);
      const t0 = { n: 99, a: ac ? 9.4 : 4.6, x: ac ? 7.4 : 3.9 }[p.s], hz = { n: 0, a: ac ? 5 : 6, x: ac ? 11 : 9 }[p.s], duy = 180, spo = (q) => Math.min(44, Math.max(0, q - t0) * hz);
      const ciz = (fn, r) => { const al = (son) => { const z = []; for (let q = 0; q <= son + 0.001; q += 0.05) z.push([X(q), fn(q)]); return yol(z); }; return P(al(12), { s: R(r), w: 1.6, o: 0.3 }) + (t > 0.05 ? P(al(t), { s: R(r), w: 2.8 }) : ''); };
      if (p.s !== 'n') m += Q(X(3.2), 24, X(12) - X(3.2), 292, 4, { f: mix('warn', 'paper', 10) }) + S.cizgi([[X(3.2), 24], [X(3.2), 316]], { renk: 'warn', w: 1.6, kesik: true }) + S.t(X(12) - 6, 42, p.s === 'a' ? 'respira menos' : 'deja de respirar', { a: 'end', c: 'b k', renk: 'warn' });
      m += S.t(xa, 42, 'Onda de pulso', { c: 'b k', renk: 'basic' }) + ciz((q) => { const u = (q * 1.25) % 1; return 92 - 34 * (Math.exp(-Math.pow((u - 0.22) / 0.11, 2)) + 0.42 * Math.exp(-Math.pow((u - 0.52) / 0.12, 2))); }, 'basic');
      m += S.t(xa, 124, 'Tendencia SpO₂', { c: 'b k', renk: 'ok' }) + S.cizgi([[xa, 142], [xa + wa, 142]], { renk: 'line', w: 1.2, kesik: true }) + ciz((q) => 142 + spo(q), spo(t) > 4 ? 'crit' : 'ok');
      m += S.t(xa, 222, 'Capnograma', { c: 'b k', renk: 'warn' }) + S.cizgi([[xa, 304], [xa + wa, 304]], { renk: 'line', w: 1.2 });
      m += ciz((q) => { const b = N.find((z) => q >= z && q < z + 1.4); if (b == null) return 302; const u = (q - b) / 1.4; return u < 0.5 ? 302 : u < 0.6 ? 302 - 56 * (u - 0.5) / 0.1 : u < 0.94 ? 246 - 6 * (u - 0.6) / 0.34 : 240 + 62 * (u - 0.94) / 0.06; }, 'warn');
      m += S.cizgi([[X(t), 50], [X(t), 314]], { renk: 'muted', w: 1 });
      return s + (S.dar ? G(m, 'translate(6 262) scale(.9) translate(-224 -10)') : m);
    },
    metin: (p) => {
      const ac = p.o > 0.5;
      if (p.s === 'n') return `En cada respiración se ve una onda de CO₂. La capnometría vigila directamente la respiración ${K(365)}. Seleccione arriba «Respiración reducida» o «Apnea».`;
      const k = p.s === 'a' ? 'Las ondas del capnograma se espacian de inmediato' : 'El capnograma se aplana de inmediato';
      return ac ? `<b>Con oxígeno suplementario:</b> ${k}, mientras que la SpO₂ no cambia durante un tiempo. El oxígeno suplementario puede retrasar el diagnóstico de hipoventilación; por eso la capnometría es crítica ${K(365)}.` : `<b>Sin oxígeno suplementario:</b> ${k} y la SpO₂ baja antes. Active el aporte de oxígeno y compare el retraso. El oxígeno suplementario puede retrasar el diagnóstico ${K(365)}.`;
    }
  });

  /* ---------- 8 · tıkalı Roux-en-Y ---------- */
  const ROUX = [[151, 112], [155, 150], [150, 195], [128, 234], [127, 280], [152, 308], [192, 318]],
    ORTAK1 = [[192, 318], [226, 338], [262, 330], [292, 346], [280, 374], [230, 378], [184, 370]], ORTAK2 = [[184, 370], [140, 366], [96, 376], [50, 372], [14, 382]],
    OZO = [[150, 6], [151, 30], [150, 62]];
  const POS = 'M142 56C130 66 126 92 136 108C142 115 160 115 166 108C176 92 172 66 158 56Z';
  const rouxAnat = (S, i, t) => {
    const tik = i >= 1 && i <= 3, bos = i === 3, w = tik ? 27 : 18, dolu = tik ? R('clin') : MUKOZA, sv = mix('clin', 'paper', 58);
    let s = P('M98 62C92 40 104 20 124 12', { s: R('muted'), w: 20, uc: 'butt' }) + P('M98 62C92 40 104 20 124 12', { s: R('paper'), w: 14, uc: 'butt' }) + P('M98 62C92 40 104 20 120 14', { s: R('basic'), w: 18, da: '3 5', uc: 'butt', o: 0.6 });
    /* kalıntı mide, duodenum, biliyopankreatik uzuv */
    s += boru([[112, 188], [82, 184], [62, 210], [68, 246], [106, 258], [160, 250], [206, 248], [238, 264], [238, 296], [192, 318]], 15);
    s += P('M196 62C220 42 256 58 260 102C264 152 232 194 184 202C154 208 128 204 110 198V178C130 182 154 178 170 162C192 142 188 100 188 74Z', { f: mix('crit', 'paper', 32), s: R('crit'), w: 2.4 }) + P('M208 68C236 84 240 136 206 170M222 66C252 94 246 150 202 184M196 92C206 124 198 148 176 170', { s: R('crit'), w: 1.4, o: 0.5 }) + P('M110 176V200', { s: R('crit'), w: 6 });
    /* ortak kanal, Roux kolu, özofagus, poş */
    s += boru(ORTAK2, tik ? 10 : 18) + boru(ORTAK1, w, { ic: tik ? sv : MUKOZA }) + boru(ROUX, w, { ic: tik ? sv : MUKOZA }) + boru(OZO, tik && !bos ? 16 : 11, { ic: tik && !bos ? sv : MUKOZA });
    s += P(POS, { f: tik ? (bos ? mix('clin', 'paper', 22) : R('clin')) : MUKOZA, s: R('crit'), w: 2.6 });
    /* halkasal kıvrımlar */
    if (tik) orn(ROUX, 3).slice(2, -1).forEach((q) => { s += E(q[0], q[1], 9, 1.6, { s: R('clin'), w: 1.2, o: 0.6 }); });
    /* zımba ve dikiş hatları */
    s += P('M173 62C179 78 177 98 169 112', { s: R('ink'), w: 3.4, da: '2 4', uc: 'butt' }) + P('M190 70C186 90 190 110 192 126', { s: R('ink'), w: 3.4, da: '2 4', uc: 'butt' });
    const dr = i === 3 ? 'warn' : i === 4 ? 'ok' : 'ink';
    s += P(`M${151 - w / 2 - 5} 113H${151 + w / 2 + 5}`, { s: R(dr), w: i >= 3 ? 7 : 5, da: '3 3', uc: 'butt' }) + P('M182 306L202 330', { s: R('ink'), w: 4, da: '3 3', uc: 'butt' });
    if (tik) s += P('M184 352V388', { s: R('crit'), w: 8 }) + S.t(174, 396, 'obstrucción', { a: 'end', c: 'b k', renk: 'crit' });
    const tam = orn(OZO).concat(orn(ROUX), orn(ORTAK1), orn(ORTAK2));
    if (i === 0) s += S.akis(tam, t, { renk: 'clin', n: 13, hiz: 0.05, r: 4.4 });
    if (i === 1 || i === 2) s += S.akis(orn(OZO).concat(orn(ROUX)), t, { renk: 'clin-soft', n: 8, hiz: 0.07, r: 4, ters: true });
    if (i === 1 || i === 2) s += S.ok(orn([[154, 34], [150, 10], [124, 8], [104, 26], [98, 50]]), { renk: 'crit', w: 3 });
    if (i >= 3) { const tup = orn([[168, 0], [154, 14], [151, 40], [150, 70], [152, 98]]); s += P(yol(tup), { s: R('ink'), w: 6 }) + P(yol(tup), { s: R('warn'), w: 3.6 }) + S.akis(tup, t, { renk: 'clin', n: 4, hiz: 0.35, r: 2.6, ters: true }) + S.t(174, 16, 'sonda', { c: 'b k', renk: 'warn' }); }
    s += S.t(88, 80, 'tráquea', { a: 'end', c: 'k' }) + S.t(122, 100, 'bolsa gástrica', { a: 'end', c: 'b k' }) + S.t(268, 108, ['estómago', 'remanente'], { c: 'k' }) + S.t(48, 166, 'duodeno', { a: 'middle', c: 'k' }) + S.t(106, 300, 'asa de Roux', { a: 'end', c: 'b k' }) + S.t(254, 278, ['asa', 'biliopancreática'], { c: 'k' }) + S.t(312, 350, 'canal', { c: 'k' }) + S.t(312, 366, 'común', { c: 'k' });
    return s + S.cizgi([[120, 172], [116, 179]], { renk: 'ink', w: 1.2 }) + S.t(116, 166, 'píloro', { a: 'middle', c: 'k' });
  };
  const rouxMercek = (S, i, t) => {
    const x = 512, daire = `M${x - 100} 130a100 100 0 1 0 200 0a100 100 0 1 0 -200 0Z`, ters = i === 1, on = i === 4;
    const duv = (k) => `M${x - 62} 10V72C${x - 62} 100 ${x - 34 + k} 112 ${x - 30 + k} 128C${x - 34 + k} 150 ${x - 44 + k} 168 ${x - 42} 260H${x + 42}C${x + 44 - k} 168 ${x + 34 - k} 150 ${x + 30 - k} 128C${x + 34 - k} 112 ${x + 62} 100 ${x + 62} 72V10Z`;
    let ic = `<rect x="${x - 110}" y="10" width="220" height="250" style="fill:${R('paper')}"/>` + P(duv(0), { f: ters ? mix('clin', 'paper', 50) : MUKOZA, s: R('crit'), w: 11 }) + P(duv(0), { s: KAS, w: 6 });
    for (let k = 0; k < 4; k++) ic += P(`M${x - 34} ${168 + k * 17}Q${x} ${178 + k * 17} ${x + 34} ${168 + k * 17}`, { s: R('crit'), w: 1.6, o: 0.55 });
    if (!on) ic += S.akis([[x - 12, 40], [x - 6, 128], [x - 14, 228]], t, { renk: 'clin', n: 5, hiz: 0.2, r: 6, ters }) + S.akis([[x + 22, 40], [x + 8, 128], [x + 18, 228]], t + 0.7, { renk: 'clin', n: 5, hiz: 0.2, r: 6, ters });
    for (let k = -4; k <= 4; k++) ic += P(`M${x + k * 9 - 3} ${124 + (16 - k * k) * 0.35}l6 9`, { s: R(on ? 'ok' : 'ink'), w: on ? 4 : 3 });
    if (on) { const tp = `M${x} 10V96`; ic += P(tp, { s: R('ink'), w: 14 }) + P(tp, { s: R('warn'), w: 10 }) + [40, 60, 80].map((y) => E(x, y, 2.6, 4, { f: R('ink') })).join(''); }
    return (S.dar ? '' : S.cizgi([[176, 113], [270, 122], [412, 130]], { renk: 'accent', w: 1.5, kesik: true })) + kirp('mer', daire, ic) + P(daire, { s: R('accent'), w: 3.4 }) + (on ? '' : S.ok(ters ? [[x + 82, 160], [x + 82, 100]] : [[x + 82, 100], [x + 82, 160]], { renk: ters ? 'crit' : 'ok', w: 3 }))
      + S.t(x, 254, on ? 'Línea de sutura reparada, sonda de drenaje' : ters ? 'Posible reflujo' : 'Gastroyeyunostomía: sin píloro', { a: 'middle', c: 'b k' });
  };
  const rouxKarar = (S, i, t) => {
    const x = 512, sec = i === 3, kucuk = (cx, bos) => G(boru([[cx, 178], [cx, 196]], bos ? 9 : 14, { ic: bos ? MUKOZA : mix('clin', 'paper', 58) }) + boru([[cx, 262], [cx, 284]], 22, { ic: mix('clin', 'paper', 58) }) + P(`M${cx - 12} 194C${cx - 34} 206 ${cx - 36} 246 ${cx - 18} 262H${cx + 18}C${cx + 36} 246 ${cx + 34} 206 ${cx + 12} 194Z`, { f: bos ? mix('clin', 'paper', 20) : R('clin'), s: R('crit'), w: 3 }) + P(`M${cx - 18} 263H${cx + 18}`, { s: R(bos ? 'warn' : 'ink'), w: bos ? 7 : 5, da: '3 3', uc: 'butt' })
      + (bos ? P(`M${cx} 168V246`, { s: R('ink'), w: 6 }) + P(`M${cx} 168V246`, { s: R('warn'), w: 3.6 }) : S.ok([[cx, 232], [cx, 172]], { renk: 'crit', w: 4 })), '', sec && !bos ? 0.5 : 1);
    return S.cizgi([[x - 60, 88], [x - 70, 88], [x - 70, 150]], { renk: sec ? 'accent' : 'ink', w: sec ? 4 : 2 }) + S.ok([[x - 70, 110], [x - 70, 160]], { renk: sec ? 'accent' : 'ink', w: sec ? 4 : 2 }) + S.ok([[x + 60, 88], [x + 70, 88], [x + 70, 160]], { renk: 'ink', w: 2, soluk: sec })
      + P(`M${x} 6L${x + 124} 60L${x} 114L${x - 124} 60Z`, { f: R('accent-soft'), s: R('accent'), w: 2.4 }) + S.t(x, 49, ['¿Vaciar la bolsa', 'antes de la inducción?', '(con el cirujano)'], { a: 'middle', c: 'b k' })
      + S.t(x - 82, 142, 'Sí', { a: 'end', c: 'b', renk: sec ? 'accent' : 'ink' }) + S.t(x + 82, 142, 'No', { c: 'b' })
      + kucuk(x - 70, true) + kucuk(x + 70, false) + S.t(x - 64, 304, ['puede bajar la presión,', 'la sutura', 'puede romperse'], { a: 'middle', c: 'k' }) + S.t(x + 64, 304, ['la bolsa puede seguir llena;', 'persiste el riesgo', 'de aspiración'], { a: 'middle', c: 'k' });
  };
  const rouxAdim = (i, sag) => (S, t) => rouxAnat(S, i, t) + G(sag(S, i, t), S.dar ? 'translate(-322 406)' : '');
  VIZ.kl30b_roux = (el) => SEKIL.adim(el, {
    baslik: 'Obstrucción del intestino delgado tras un bypass gástrico en Y de Roux y decisión sobre si vaciar la bolsa', vb: [640, 400], vbDar: [380, 756], hareket: true, oto: false,
    adimlar: [
      { ad: 'Tránsito normal', metin: `El contenido pasa de la bolsa pequeña directamente al asa de Roux y de ahí al canal común. El píloro permanece en el estómago remanente; no existe entre la bolsa y el asa de Roux ${K(366)}.`, ciz: rouxAdim(0, rouxMercek) },
      { ad: 'Obstrucción', metin: `Cuando se obstruye el intestino delgado, el contenido puede refluir a la bolsa y al esófago; puede producirse aspiración ${K(366)}. El lugar de la obstrucción es aquí esquemático.`, ciz: rouxAdim(1, rouxMercek) },
      { ad: 'Decisión', metin: `Una sonda nasogástrica u orogástrica colocada con cuidado justo antes de la inducción puede reducir la presión de la bolsa; hay riesgo de romper una línea de sutura reciente pero intacta. La decisión la toman juntos el anestesista y el cirujano ${K(366)}.`, ciz: rouxAdim(2, rouxKarar) },
      { ad: 'Sí: sonda', metin: `La sonda desciende a la bolsa y la vacía; la línea de sutura, en color de alerta, queda en riesgo. En la rama «No», la bolsa puede seguir llena y persiste el riesgo de aspiración ${K(366)}.`, ciz: rouxAdim(3, rouxKarar) },
      { ad: 'Laparotomía', metin: `La línea de sutura dehiscente puede repararse en la laparotomía; la sonda puede dejarse para drenaje ${K(366)}.`, ciz: rouxAdim(4, rouxMercek) }
    ]
  });

  /* ---------- 9 · albümin ---------- */
  VIZ.kl30b_albumin = (el) => SEKIL.sahne(el, {
    baslik: 'Fracciones de fármaco unido y libre al bajar la albúmina', vb: [640, 350], vbDar: [380, 400], hareket: true,
    param: [{ id: 'a', ad: 'Albúmina sérica (izquierda: normal, derecha: baja)', min: 0, max: 100, adim: 1, deger: 20 }],
    ciz: (S, t, p) => {
      const W = S.w, N = 9, n = Math.round(lerp(N, 3, p.a / 100)), top = 20, bagli = 2 * n, serb = top - bagli, y1 = 44, y2 = 198;
      let s = Q(0, 0, W, 350, 0, { f: mix('crit', 'paper', 9) });
      /* doku hücreleri */
      for (let k = 0; k < Math.ceil(W / 92) + 1; k++) s += P(`M${k * 92 - 30} ${252}q42 -14 84 2q8 26 -4 48q-40 12 -80 0q-10 -24 0 -50Z`, { f: mix('warn', 'paper', 20), s: mix('warn', 'paper', 60) }) + E(k * 92 + 12, 278, 13, 9, { f: mix('basic', 'paper', 45), s: R('basic') });
      /* damar: lümen + iki endotel duvarı (aralıklı) */
      s += Q(0, y1, W, y2 - y1, 0, { f: mix('warn', 'paper', 12) });
      for (let k = 0; k <= Math.ceil(W / 64); k++) [y1 - 8, y2 + 8].forEach((y) => { s += P(`M${k * 64 - 28} ${y}q4 -9 26 -9t28 9q-4 9 -28 9t-26 -9Z`, { f: KIRMIZI, s: R('crit') }) + E(k * 64, y, 9, 3.6, { f: KOYU(60) }); });
      const X = (u) => ((u % 1) + 1) % 1 * (W + 60) - 30;
      for (let k = 0; k < 4; k++) { const x = X(k / 4 + 0.1 + t * 0.045), y = [104, 160, 122, 180][k]; s += E(x, y, 19, 12, { f: KIRMIZI, s: R('crit'), o: 0.45 }) + E(x, y, 9, 4.5, { f: mix('crit', 'paper', 35), o: 0.6 }); }
      const ilac = (x, y, b) => `<circle cx="${f(x)}" cy="${f(y)}" r="6" style="fill:${R(b ? 'clin' : 'accent')};stroke:${R('paper')};stroke-width:1.6"/>`;
      /* albümin: kalp biçimli, iki bağlanma cebi */
      for (let k = 0; k < n; k++) { const x = X((k * 0.618) % 1 + t * 0.035), y = 88 + (k * 37) % 92, a = 14 * Math.sin(t * 0.6 + k);
        s += G(P('M0 15C-19 10 -28 -4 -20 -13C-12 -20 -3 -13 0 -6C3 -13 12 -20 20 -13C28 -4 19 10 0 15Z', { f: mix('basic', 'paper', 62), s: R('basic'), w: 2 }) + ilac(-12, -5, true) + ilac(12, -5, true), `translate(${f(x)} ${f(y)}) rotate(${f(a)})`); }
      /* serbest ilaç: bir bölümü plazmada, bir bölümü endotel aralığından dokuya */
      for (let k = 0; k < serb; k++) {
        if (k % 2) { const g0 = 64 * (1 + ((k * 3) % Math.floor(W / 64 - 1))) + 32, u = ((t * 0.13 + k * 0.37) % 1 + 1) % 1, yy = lerp(y2 - 40, 316, u); s += ilac(g0 + (yy > y2 + 20 ? 10 * Math.sin(k + u * 4) : (1 - clamp((yy - y2 + 40) / 34, 0, 1)) * -26), yy, false); }
        else s += ilac(X((k * 0.41 + 0.07) % 1 + t * 0.05), 84 + (k * 53) % 104, false);
      }
      s += S.t(12, 68, 'plasma', { c: 'b k' }) + S.t(12, 240, 'tejido', { c: 'b k' }) + S.t(W - 12, 68, 'flujo →', { a: 'end', c: 'k' });
      /* sayım */
      const L = S.dar ? 400 : 350, yl = S.dar ? 344 : 336;
      s += Q(0, 320, W, L - 320, 0, { f: R('paper') });
      const say = (x, y, r, ad) => ilac(x, y, r) + S.t(x + 12, y + 5, ad, { c: 'b k' });
      s += say(14, yl, true, `fármaco unido a la albúmina: ${bagli}/${top}`);
      return s + (S.dar ? say(14, yl + 28, false, `fármaco libre: ${serb}/${top}`) : say(340, yl, false, `fármaco libre: ${serb}/${top}`));
    },
    metin: (p) => `En el esquema, con el fármaco total constante, al bajar la albúmina aumenta la fracción de fármaco libre ${K(366)}. En la malnutrición grave se tiene en cuenta que los fármacos se unirán menos a la albúmina ${K(366)}. Los puntos contados son un ejemplo, no una medición.`
  });
})();
