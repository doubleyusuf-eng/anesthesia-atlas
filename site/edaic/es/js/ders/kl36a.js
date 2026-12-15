/* Klinik 36a şekilleri: 2 resim (cizim), 5 mekanizma (sahne), 4 eğri (grafik). Kaynak: K8 C2 s. 808–816 */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const { RM } = window.VIZ_YARDIM;
  const K = (s) => `[[K8 C2 s. ${s}]]`;
  const f = (v) => (Math.round(v * 10) / 10).toString();
  const vir = (v, n = 1) => v.toFixed(n).replace('.', ',');
  const hf = (v) => vir(v, v % 1 ? 1 : 0);
  const R = (k) => { const v = Math.sin((k + 1) * 12.9898) * 43758.5453; return v - Math.floor(v); };
  const lerp = (a, b, u) => a + (b - a) * u;
  const kis = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const yum = (u) => { u = kis(u); return u * u * (3 - 2 * u); };
  const st = (o) => { const r = window.SEKIL.renk; return `style="fill:${r(o.dolgu)};stroke:${r(o.renk)};stroke-width:${o.w ?? 1.6};opacity:${o.op ?? 1};stroke-linecap:round;stroke-linejoin:round${o.kesik ? ';stroke-dasharray:' + (o.kesik === true ? '5 5' : o.kesik) : ''}"`; };
  const P = (d, o = {}) => `<path d="${d}" ${st(o)}/>`;
  const E = (x, y, rx, ry, o = {}) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" ${st(o)}${o.r ? ` transform="rotate(${f(o.r)} ${f(x)} ${f(y)})"` : ''}/>`;
  const G = (x, y, s, ic) => `<g transform="translate(${f(x)} ${f(y)})${s !== 1 ? ` scale(${s})` : ''}">${ic}</g>`;
  const ilac = (x, y, o = {}) => E(x, y, o.r || 4.6, o.r || 4.6, { dolgu: o.renk || 'clin', renk: 'paper', w: 1.2, op: o.op });
  const imlec = (x1, y1, x2, y2) => P(`M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}`, { renk: 'muted', w: 1.1 }) + E(x2, y2, 2.2, 2.2, { dolgu: 'muted' });

  /* ---------- 1. omurga: resim ---------- */
  VIZ.kl36a_omurga = (el) => SEKIL.cizim(el, {
    baslik: 'Sección sagital media de la columna lumbosacra del recién nacido y del adulto',
    giris: `Primero localice el extremo de la médula y del saco dural en el recién nacido y después pase a la vista del adulto. ${K(808)}`,
    gorunumler: [
      { ad: 'Recién nacido', resim: '../img/klinik/36a-omurga-yenidogan.webp', en: 1024, boy: 1536, noktalar: [
        { x: 486, y: 638, ad: 'Cono medular', metin: `En el recién nacido termina en L3 o L4. Aumenta el riesgo de traumatismo directo de la médula; evite en lo posible los abordajes epidurales por encima de L3. ${K('808, 810')}` },
        { x: 385, y: 1185, ad: 'Fin del saco dural', metin: `Termina en S3 o S4. Puede puncionarse la duramadre por error; compruebe si hay fuga de LCR en cualquier abordaje, incluido el caudal. ${K('808, 810')}` },
        { x: 300, y: 468, ad: 'Cuerpo vertebral cartilaginoso', metin: `Ofrece poca resistencia a la aguja afilada; el centro de osificación puede lesionarse. Use una aguja corta de bisel corto y no fuerce ante la resistencia. ${K('809–810')}` },
        { x: 319, y: 1008, ad: 'Espacio sacro no fusionado', metin: `Los espacios entre las vértebras sacras están abiertos. El abordaje epidural sacro intervertebral puede usarse durante toda la infancia. ${K(810)}` },
        { x: 381, y: 1281, ad: 'Hiato sacro', metin: `No crece y, con la edad, se hace relativamente más pequeño. Después de los 6–8 años cuesta más localizarlo y aumenta la tasa de fracaso del bloqueo caudal. ${K(810)}` },
        { x: 478, y: 999, ad: 'Grasa epidural', metin: `Es muy fluida hasta los 6–7 años; el anestésico local se extiende ampliamente en sentido longitudinal y circunferencial. ${K('809, 811')}` },
        { x: 262, y: 208, ad: 'Curvatura única', metin: `Al nacer hay una sola curvatura; antes de los 6 meses la aguja epidural se mantiene en la misma dirección en todos los niveles. La lordosis cervical se forma a los 3–6 meses y la lumbar a los 8–9. ${K('809–810')}` },
        { x: 354, y: 904, ad: 'Nivel de la línea de Tuffier: L5–S1', metin: `En el lactante la línea corta la columna en L5 o por debajo; pasa por el espacio L5–S1 en lugar de L4–L5. ${K(810)}` }
      ] },
      { ad: 'Adulto', resim: '../img/klinik/36a-omurga-eriskin.webp', en: 1024, boy: 1536, noktalar: [
        { x: 399, y: 366, ad: 'Cono medular', metin: `Termina en L1. Este nivel solo se alcanza al final del primer año. ${K(808)}` },
        { x: 412, y: 1094, ad: 'Fin del saco dural', metin: `Termina en S2; en el recién nacido, en S3 o S4. ${K(808)}` },
        { x: 211, y: 619, ad: 'Lordosis lumbar', metin: `Empieza a formarse a los 8–9 meses. Después de los 6 meses la dirección de la aguja epidural cambia según las curvaturas de la columna. ${K('809–810')}` },
        { x: 215, y: 838, ad: 'Nivel de la línea de Tuffier: L4–L5', metin: `Cuando las crestas ilíacas se osifican y crecen, la línea pasa por el espacio L4–L5. ${K(810)}` },
        { x: 337, y: 1155, ad: 'Sacro fusionado', metin: `Aquí no existen los espacios sacros abiertos del niño. ${K(810)}` },
        { x: 383, y: 1271, ad: 'Hiato sacro', metin: `Es relativamente pequeño; después de los 6–8 años cuesta más localizarlo. ${K(810)}` }
      ] }
    ]
  });

  /* ---------- 2. miyelin ve epidural yayılım ---------- */
  function aksonPaneli(S, t, yet, kons) {
    const n = yet ? 8 : 3, d = yet ? 6 : 4, ust = 196, alt = 254, sol = 134, sag = 186;
    const esik = yet ? 2 : 1, tam = kons >= esik;
    const dolu = tam ? 3 : kons >= 1.5 ? 2 : 1;
    const tOn = yet ? 5 : 2, tOff = yet ? 14 : 8, blok = t >= tOn && t < tOff;
    let s = P(`M0 ${ust}H320V${alt}H0Z`, { dolgu: 'basic-soft' });
    /* miyelin: dış sarım boğuma en yakın biter */
    [[0, sol, 1], [320, sag, -1]].forEach(([x0, xe, y]) => {
      [[ust, -1], [alt, 1]].forEach(([ym, v]) => {
        const h = n * d + 3;
        s += P(`M${x0} ${ym}V${ym + v * h}H${xe - y * 12}Q${xe} ${ym + v * h} ${xe} ${ym}Z`, { dolgu: 'warn-soft' });
        for (let k = 0; k < n; k++) {
          const x = xe - y * (n - 1 - k) * 4.5, yy = ym + v * (k + 1) * d;
          s += P(`M${x0} ${yy}H${f(x - y * 9)}Q${f(x)} ${yy} ${f(x)} ${ym + v * 2}`, { renk: 'warn', w: yet ? 2.4 : 1.6, op: 0.85 });
        }
      });
    });
    /* akson zarı: çift çizgi */
    [ust, alt].forEach((y) => { s += P(`M0 ${y}H320`, { renk: 'basic', w: 5 }) + P(`M0 ${y}H320`, { renk: 'paper', w: 1.6 }); });
    /* aksiyon potansiyeli: ilerleyen depolarizasyon */
    const u = RM ? 0.4 : (t * 0.55) % 1, dur = blok && tam;
    const px = dur ? Math.min(u * 320, 138) : u * 320;
    const pop = dur ? kis(1 - (u * 320 - 120) / 60) : blok && px > 160 ? 0.4 : 1;
    s += E(px, 225, 34, 22, { dolgu: 'accent', op: 0.25 * pop }) + E(px, 225, 20, 14, { dolgu: 'accent', op: 0.65 * pop }) + P(`M${f(px - 8)} 225h14m-5 -5l5 5l-5 5`, { renk: 'paper', w: 2.2, op: pop });
    /* sodyum kanalları */
    const kx = [145, 160, 175];
    kx.forEach((x) => [ust, alt].forEach((y) => { s += `<rect x="${x - 6.5}" y="${y - 10}" width="5" height="20" rx="2.5" ${st({ dolgu: 'basic', renk: 'paper', w: 0.8 })}/><rect x="${x + 1.5}" y="${y - 10}" width="5" height="20" rx="2.5" ${st({ dolgu: 'basic', renk: 'paper', w: 0.8 })}/>`; }));
    /* ilaç parçacıkları */
    const N = Math.round(kons * 7), depo = yet ? Math.min(8, Math.round(kons * 4)) : 2;
    for (let k = 0; k < N; k++) {
      const sx = 22 + R(k) * 276, sy = 50 + R(k + 40) * 62, w = RM ? 0 : Math.sin(t * 1.6 + k) * 4;
      let x = sx + w, y = sy + (RM ? 0 : Math.cos(t * 1.3 + k * 2) * 3), op = 1;
      if (k < dolu) {
        const a = yum((t - tOn * 0.35) / (tOn * 0.65)), c = yum((t - tOff) / 1.6), hx = kx[(k + 1) % 3];
        x = lerp(x, hx, a); y = lerp(y, ust, a);
        if (c > 0) { y = lerp(ust, 60, c); op = 1 - c; }
      } else if (k < dolu + depo) {
        const j = k - dolu, sg = j % 2, mx = sg ? 204 + R(k + 9) * 100 : 14 + R(k + 9) * 100, my = ust - 4 - R(k + 70) * (n * d - 6);
        const a = yum((t - 0.6) / (tOn * 0.8)), rel = yum((t - (yet ? 8 + j * 0.6 : 5 + j)) / 1.6);
        x = lerp(x, mx, a); y = lerp(y, my, a);
        if (rel > 0) { x = lerp(mx, 160, rel); y = lerp(my, ust - 16, rel); op = 1 - rel * 0.9; }
      } else op = kis(1 - (t - tOff + 3) / 4, 0.12, 1);
      s += ilac(x, y, { op });
    }
    /* süre çubuğu */
    const X = (v) => 10 + (v / 17) * 300;
    s += `<rect x="10" y="346" width="300" height="9" rx="4.5" ${st({ dolgu: 'line' })}/><rect x="${f(X(tOn))}" y="346" width="${f(X(tOff) - X(tOn))}" height="9" rx="4.5" ${st({ dolgu: 'clin', op: tam ? 1 : 0.35 })}/>`;
    s += P(`M${f(X(Math.min(t, 17)))} 340v21`, { renk: 'ink', w: 2.4 });
    s += S.t(10, 375, 'fármaco administrado', { c: 'k m' }) + S.t(310, 375, tam ? 'duración del bloqueo' : 'bloqueo parcial', { a: 'end', c: 'b k', renk: 'clin' });
    s += S.t(10, 18, 'Fibra nerviosa, nódulo de Ranvier', { c: 'b' });
    s += imlec(262, 138, 250, ust - (yet ? 24 : 7)) + S.t(264, 134, 'Mielina', { c: 'k' });
    s += imlec(100, 322, 143, alt + 8) + S.t(96, 326, 'Canal de sodio', { c: 'k', a: 'end' });
    return s;
  }
  function epiduralPaneli(S, t, yet) {
    const cx = 145, cy = 172;
    let s = S.t(0, 18, 'Espacio epidural, corte transversal', { c: 'b' });
    const kemik = { dolgu: yet ? 'chip' : 'basic-soft', renk: 'muted', w: 1.8 };
    /* vertebra: gövde, pedikül, transvers ve spinöz çıkıntı */
    s += P('M88 78C86 44 112 34 145 34S204 44 202 78C203 100 206 108 218 126C240 124 262 128 276 140C282 150 272 158 258 156C238 154 228 168 218 190C204 222 172 232 160 250C156 272 156 292 152 302Q145 310 138 302C134 292 134 272 130 250C118 232 86 222 72 190C62 168 52 154 32 156C18 158 8 150 14 140C28 128 50 124 72 126C84 108 87 100 88 78Z', kemik);
    s += yet ? P('M100 62q45 -14 90 0M100 76q45 -12 90 0M104 90q40 -8 82 0', { renk: 'muted', w: 1, op: 0.5 }) : E(cx, 70, 26, 15, { dolgu: 'chip', renk: 'muted', w: 1.3 });
    s += E(cx, cy, 62, 50, { dolgu: 'paper', renk: 'muted', w: 1.8 });
    /* sinir kökleri ve gevşek kılıf */
    const kok = (y) => [[cx + y * 26, cy + 4], [cx + y * 62, cy + 14], [cx + y * 100, cy + 40], [cx + y * 136, cy + 84]];
    [-1, 1].forEach((y) => { const k = kok(y), d = `M${k[0]}Q${k[1]} ${k[2]}T${k[3]}`; s += P(d, { renk: 'muted', w: yet ? 19 : 27 }) + P(d, { renk: 'paper', w: yet ? 16 : 24 }) + P(d, { renk: 'warn', w: 10 }) + P(d, { renk: 'warn-soft', w: 6.5 }); });
    /* yağ: çocukta gevşek damlacık, erişkinde sık lobül */
    const ny = yet ? 22 : 26;
    for (let k = 0; k < ny; k++) { const a = (k / ny) * 6.283, q = k % 2 ? 0.84 : 0.7, o = RM || yet ? 0 : Math.sin(t + k) * 1.5; if (Math.abs(Math.sin(a) - 0.12) < 0.2) continue; s += E(cx + Math.cos(a) * 62 * q + o, cy + Math.sin(a) * 50 * q, yet ? 7.6 : 4.4, yet ? 6.6 : 4.4, { dolgu: 'warn-soft', renk: 'warn', w: yet ? 1.4 : 0.9 }); }
    /* dural kese ve kauda equina */
    s += E(cx, cy, 33, 25, { dolgu: 'basic-soft', renk: 'basic', w: 2.6 });
    for (let k = 0; k < 12; k++) { const a = k * 2.4, q = 5 + k * 1.5; s += E(cx + Math.cos(a) * q * 1.15, cy + Math.sin(a) * q * 0.85, 2.7, 2.7, { dolgu: 'warn-soft', renk: 'warn', w: 1 }); }
    /* ilaç */
    const ac = yum(t / (yet ? 4 : 2.5)), yay = yet ? 0.75 : 3.0, n = yet ? 13 : 28;
    for (let k = 0; k < n; k++) { const a = Math.PI / 2 + ((k / (n - 1)) * 2 - 1) * yay * ac, q = 0.64 + R(k + 5) * 0.26, o = RM ? 0 : Math.sin(t * 1.4 + k) * 0.02; s += ilac(cx + Math.cos(a + o) * 62 * q, cy + Math.sin(a + o) * 50 * q, { r: 3.8 }); }
    if (!yet && ac > 0.8) [-1, 1].forEach((y) => { const b = kok(y).map((p, i) => [p[0], p[1] + (i ? 9 : 4)]); const eg = []; for (let i = 0; i <= 10; i++) { const u = i / 10; eg.push([lerp(b[0][0] + y * 22, b[3][0], u), lerp(b[0][1] + 10, b[3][1] - 8, u * u * 0.5 + u * 0.5)]); } s += S.akis(eg, t, { renk: 'clin', n: 6, hiz: 0.16, r: 3.8 }); });
    s += imlec(232, 66, 187, 140) + S.t(234, 62, 'Epidural', { c: 'k' }) + S.t(234, 78, 'grasa', { c: 'k' });
    s += imlec(50, 72, 119, 158) + S.t(48, 66, 'Duramadre', { a: 'middle', c: 'k' });
    s += imlec(232, 292, 254, 226) + S.t(228, 306, 'Vaina de la raíz', { a: 'middle', c: 'k' });
    s += S.t(cx, 342, yet ? 'Difusión limitada, poca fuga por las raíces' : 'Se extiende ampliamente y se filtra por las raíces', { a: 'middle', c: 'b k', renk: 'clin' });
    if (!yet) s += S.t(cx, 362, 'volumen: hasta 1,25 mL/kg', { a: 'middle', c: 'k' });
    return s;
  }
  VIZ.kl36a_miyelin = (el) => SEKIL.sahne(el, {
    baslik: 'Grosor de la mielina y difusión epidural, lactante y adulto', vb: [640, 380], vbDar: [360, 776], hareket: true, sure: 17,
    secenek: { id: 'y', ad: 'Paciente', liste: [{ d: 'i', ad: 'Lactante' }, { d: 'e', ad: 'Adulto' }] },
    param: [{ id: 'c', ad: 'Concentración relativa', min: 1, max: 4, adim: 0.5, deger: 1, birim: 'veces' }],
    ciz: (S, t, p) => { const z = RM ? 7 : t, e = p.y === 'e'; return G(S.dar ? 20 : 6, 0, 1, aksonPaneli(S, z, e, p.c)) + (S.dar ? P('M20 388H340', { renk: 'line' }) : '') + G(S.dar ? 35 : 344, S.dar ? 402 : 0, 1, epiduralPaneli(S, z, e)); },
    metin: (p) => p.y === 'i'
      ? `<b>Lactante.</b> La mielina fina retiene poco fármaco: el bloqueo empieza pronto y se disipa antes. Basta una solución diluida para el bloqueo. La grasa fluida y la vaina laxa favorecen la difusión del fármaco a distancia y su fuga a lo largo de las raíces. ${K('809, 811')}`
      : `<b>Adulto, ${vir(p.c)} veces.</b> ${p.c >= 2 ? 'En el modelo, la conducción se interrumpe.' : 'En el modelo el bloqueo es incompleto; para obtener la calidad del lactante se necesita al menos el doble.'} El fármaco retenido en la mielina se libera después y prolonga el efecto. ${K(809)}`
  });

  /* ---------- 3. dorsal boynuz ---------- */
  VIZ.kl36a_agri = (el) => SEKIL.sahne(el, {
    baslik: 'Sinapsis entre la fibra C y la neurona del asta dorsal en el recién nacido', vb: [640, 400], vbDar: [360, 450], hareket: true, sure: 6,
    param: [{ id: 'h', ad: 'Tras el nacimiento', min: 0, max: 4, adim: 0.5, deger: 0, birim: 'semana' }],
    ciz: (S, t, p) => {
      const g = kis(p.h / 2), D = S.dar, u = RM ? 1 : t / 6;
      const C = D ? { bx: 92, by: 150, brx: 46, bry: 44, pl: 160, sx: 232, sr: 40, kom: [[326, 92], [326, 214]], iz: 290, ix: 34, iw: 306 }
        : { bx: 226, by: 150, brx: 66, bry: 52, pl: 318, sx: 418, sr: 54, kom: [[572, 88], [572, 214]], iz: 296, ix: 60, iw: 550 };
      const sure = lerp(0.78, 0.26, g), ates = u > 0.12 && u < 0.12 + sure, par = RM ? 0.5 : ates ? 0.55 + 0.45 * Math.abs(Math.sin(t * 14)) : 0.08;
      let s = '';
      /* komşu nöronlar ve taşma */
      const noron = (x, y, r, op) => { let d = ''; for (let k = 0; k < 6; k++) { const a = k * 1.047 + 0.4, b = a + 0.5; d += `${k ? 'L' : 'M'}${f(x + Math.cos(a - 0.22) * r)} ${f(y + Math.sin(a - 0.22) * r)}L${f(x + Math.cos(a) * r * 2)} ${f(y + Math.sin(a) * r * 1.9)}L${f(x + Math.cos(a + 0.2) * r)} ${f(y + Math.sin(a + 0.2) * r)}Q${f(x + Math.cos(b) * r * 0.78)} ${f(y + Math.sin(b) * r * 0.78)} `; const c = a + 1.047 - 0.22; d += `${f(x + Math.cos(c) * r)} ${f(y + Math.sin(c) * r)}`; } return P(d + 'Z', { dolgu: 'basic-soft', renk: 'basic', w: 1.8 }) + (op ? P(d + 'Z', { dolgu: 'crit', op }) : '') + E(x, y, r * 0.42, r * 0.42, { dolgu: 'paper', renk: 'basic', w: 1.4 }); };
      const tas = par * 0.7 * (1 - g);
      C.kom.forEach(([x, y]) => { s += noron(x, y, D ? 13 : 20, tas); });
      /* dorsal boynuz nöronu: soma, dendrit, sinaps sonrası zar */
      const { sx, sr, by, pl } = C, pb = 62;
      const gov = `M${pl} ${by - pb}C${pl + 14} ${by - pb + 4} ${pl + 22} ${by - sr} ${sx - 10} ${by - sr}C${sx + 10} ${by - sr} ${sx + sr * 0.7} ${by - sr - 8} ${sx + sr * 1.15} ${by - sr - 24}L${sx + sr * 1.3} ${by - sr - 14}C${sx + sr} ${by - sr * 0.6} ${sx + sr} ${by - 14} ${sx + sr * 1.7} ${by - 7}L${sx + sr * 1.7} ${by + 7}C${sx + sr} ${by + 14} ${sx + sr} ${by + sr * 0.6} ${sx + sr * 1.3} ${by + sr + 14}L${sx + sr * 1.15} ${by + sr + 24}C${sx + sr * 0.7} ${by + sr + 8} ${sx + 10} ${by + sr} ${sx - 10} ${by + sr}C${pl + 22} ${by + sr} ${pl + 14} ${by + pb - 4} ${pl} ${by + pb}Q${pl + 7} ${by} ${pl} ${by - pb}Z`;
      s += P(gov, { dolgu: 'basic-soft', renk: 'basic', w: 2.4 }) + P(gov, { dolgu: 'crit', op: par * lerp(0.6, 0.28, g) }) + E(sx, by, sr * 0.4, sr * 0.4, { dolgu: 'paper', renk: 'basic', w: 1.8 }) + E(sx, by, 5, 5, { dolgu: 'basic' });
      /* C lifi: ince miyelinsiz akson ve uç */
      const ak = `M0 ${by - 9}C${C.bx * 0.35} ${by - 12} ${C.bx - C.brx * 1.25} ${by - 8} ${C.bx - C.brx * 0.7} ${by - C.bry * 0.75}C${C.bx - 4} ${by - C.bry * 1.15} ${C.bx + C.brx} ${by - C.bry} ${C.bx + C.brx} ${by}C${C.bx + C.brx} ${by + C.bry} ${C.bx - 4} ${by + C.bry * 1.15} ${C.bx - C.brx * 0.7} ${by + C.bry * 0.75}C${C.bx - C.brx * 1.25} ${by + 8} ${C.bx * 0.35} ${by + 12} 0 ${by + 9}`;
      s += P(ak, { dolgu: 'clin-soft', renk: 'clin', w: 2.4 });
      if (u < 0.14 && !RM) s += E((u / 0.14) * C.bx, by, 16, 7, { dolgu: 'clin', op: 0.6 });
      for (let k = 0; k < 9; k++) { const a = k * 2.4, q = 0.22 + 0.5 * Math.sqrt(k / 9), x = C.bx + 4 + Math.cos(a) * C.brx * q, y = by + Math.sin(a) * C.bry * q; s += E(x, y, 7.5, 7.5, { dolgu: 'paper', renk: 'clin', w: 1.5 }) + [[-2, -1.5], [2.4, -1], [0, 2.6]].map(([i, j]) => E(x + i, y + j, 1.5, 1.5, { dolgu: 'crit' })).join(''); }
      /* substans P: aralığa salınım */
      const ara = C.bx + C.brx + 2, nP = 18;
      for (let k = 0; k < nP; k++) { const v = RM ? R(k) : kis((u - 0.12 - R(k) * 0.12) / 0.14); const op = RM ? 1 : v <= 0 ? 0 : u < 0.12 + sure ? 1 : kis(1 - (u - 0.12 - sure) / 0.1); if (op > 0) s += E(lerp(ara, pl - 7, v), by + (R(k + 30) * 2 - 1) * lerp(24, 54, v), 2.8, 2.8, { dolgu: 'crit', op }); }
      /* reseptörler: 12 → 5 */
      const nr = Math.round(lerp(12, 5, g));
      for (let k = 0; k < nr; k++) { const y = by - 55 + (110 * k) / (nr - 1), x = pl + 3 - Math.abs(y - by) * 0.035; s += P(`M${f(x + 9)} ${f(y)}H${f(x - 1)}M${f(x - 6)} ${f(y - 3.8)}Q${f(x - 1)} ${f(y - 3.4)} ${f(x - 1)} ${f(y)}Q${f(x - 1)} ${f(y + 3.4)} ${f(x - 6)} ${f(y + 3.8)}`, { renk: 'basic', w: 2.2 }); }
      /* inhibitör lif: üstten iner, olgunlaştıkça dolar */
      const iy = by - sr - 13, inh = `M${sx - 4} 28C${sx - 16} 46 ${sx + 6} ${iy - 26} ${sx - 6} ${iy - 9}`;
      s += P(inh, { renk: 'ok', w: lerp(2, 7, g), op: lerp(0.45, 1, g), kesik: g < 1 ? '6 7' : 0 }) + P(`M${sx - 24} ${iy + 10}Q${sx - 24} ${iy - 10} ${sx - 6} ${iy - 10}T${sx + 12} ${iy + 10}Q${sx - 6} ${iy + 6} ${sx - 24} ${iy + 10}Z`, { dolgu: g < 1 ? 'paper' : 'ok', renk: 'ok', w: 2, op: lerp(0.5, 1, g) });
      if (g > 0.4) s += S.akis([[sx - 4, 30], [sx - 5, iy - 10]], t, { renk: 'ok', n: 2, hiz: 0.5, r: 3 });
      /* yanıt izi */
      const { iz, ix, iw } = C, tab = iz + 78, son = RM ? 1 : u;
      const T = (v) => ix + v * iw;
      s += P(`M${ix} ${tab}H${ix + iw}`, { renk: 'line', w: 1.5 });
      let d = `M${ix} ${tab}`;
      for (let v = 0.13; v < 0.12 + sure && v < son; v += lerp(0.018, 0.028, g)) { const q = (v - 0.12) / sure, h = lerp(62, 38, g) * Math.pow(1 - q, 0.45); d += `L${f(T(v) - 2.5)} ${tab}L${f(T(v))} ${f(tab - h)}L${f(T(v) + 2)} ${tab + 4}L${f(T(v) + 4)} ${tab}`; }
      s += P(d + `L${f(T(son))} ${tab}`, { renk: 'crit', w: 1.8 });
      s += P(`M${f(T(0.1))} ${tab + 18}v-11m-4 5l4 -5l4 5`, { renk: 'clin', w: 2 }) + S.t(T(0.1) + 10, tab + 21, 'estímulo', { c: 'k', renk: 'clin' });
      s += S.t(ix, iz - 4, 'Respuesta neuronal', { c: 'b k' }) + S.t(ix + iw, tab + 21, 'tiempo', { a: 'end', c: 'k m' });
      /* etiketler */
      s += S.t(D ? 6 : 14, by - 22, 'Fibra C', { c: 'b k', renk: 'clin' });
      s += imlec(D ? 112 : 250, by + 80, ara + 8, by + 40) + S.t(D ? 106 : 244, by + 96, 'Sustancia P', { a: 'middle', c: 'k' });
      s += imlec(pl + 34, by + 94, pl + 2, by + 52) + S.t(pl + 38, by + 108, 'Receptor', { a: D ? 'start' : 'start', c: 'k' });
      s += S.t(sx - 2, 18, 'Vía inhibidora', { a: 'middle', c: 'b k', renk: 'ok' });
      s += D ? S.t(354, 52, 'Neurona vecina', { a: 'end', c: 'k m' }) : S.t(572, 38, 'Neurona vecina', { a: 'middle', c: 'k m' });
      return s;
    },
    metin: (p) => p.h < 2
      ? `<b>${p.h ? hf(p.h) + '.ª semana' : 'Al nacer'}.</b> Hay muchos receptores y el control inhibidor es inmaduro. Es probable que la abundante sustancia P despolarice también las neuronas vecinas; la respuesta es exagerada y prolongada. ${K(809)}`
      : `<b>Semana ${hf(p.h)}.</b> Los receptores de sustancia P han disminuido y el control inhibidor se ha desarrollado; la reacción exagerada se apaga. La conexión de la fibra C no madura antes de la segunda semana. ${K(809)}`
  });

  /* ---------- 4. kapillerde bağlanma ---------- */
  const agp = (x, y, r, dolu) => { const a = `M${f(-r * 0.36)} ${f(-r * 0.93)}L${f(-r * 0.26)} ${f(-r * 0.1)}Q0 ${f(r * 0.2)} ${f(r * 0.26)} ${f(-r * 0.1)}L${f(r * 0.36)} ${f(-r * 0.93)}A${r} ${r} 0 1 1 ${f(-r * 0.36)} ${f(-r * 0.93)}Z`; return G(x, y, 1, [[150, 1.55], [90, 1.6], [30, 1.55]].map(([d, q]) => { const c = Math.cos(d * 0.01745), v = Math.sin(d * 0.01745); return P(`M${f(c * r * 0.9)} ${f(v * r * 0.9)}L${f(c * r * q)} ${f(v * r * q)}`, { renk: 'basic', w: 1.6 }) + E(c * r * q, v * r * q, 2.2, 2.2, { dolgu: 'basic' }); }).join('') + P(a, { dolgu: 'basic', renk: 'paper', w: 1.2 }) + (dolu ? ilac(0, -r * 0.28) : '')); };
  const hsa = (x, y, dolu) => G(x, y, 1, P('M-17 -5C-15 -15 -5 -13 0 -8C5 -13 15 -15 17 -5C19 5 8 12 0 14C-8 12 -19 5 -17 -5Z', { dolgu: 'ok', renk: 'paper', w: 1.2 }) + (dolu ? ilac(0, -11) : ''));
  const alyuvar = (x, y, b, ac, dolu) => G(x, y, b, `<g transform="rotate(${ac})">` + P('M-25 0C-26 -12 -13 -12 0 -8C13 -12 26 -12 25 0C26 12 13 12 0 8C-13 12 -26 12 -25 0Z', { dolgu: 'crit', op: 0.82 }) + E(0, 0, 11, 4.5, { dolgu: 'crit-soft', op: 0.55 }) + '</g>' + (dolu ? ilac(0, 0, { r: 4.6 / b }) : ''));
  const KAN = { y: { ad: 'Recién nacido', ery: 9, b: 1.2, eb: 4, a: 3, h: 3, hb: 2, agp: '0,2–0,3 g/L' }, i: { ad: 'Lactante', ery: 3, b: 0.95, eb: 2, a: 5, h: 3, hb: 2, agp: 'menor que en el adulto' }, e: { ad: 'Adulto', ery: 6, b: 0.95, eb: 4, a: 8, h: 6, hb: 3, agp: '0,7–1,0 g/L' } };
  VIZ.kl36a_baglanma = (el) => SEKIL.sahne(el, {
    baslik: 'Unión del anestésico local en los capilares', vb: [640, 370], vbDar: [360, 420], hareket: true,
    secenek: { id: 'y', ad: 'Edad', liste: [{ d: 'y', ad: 'Recién nacido' }, { d: 'i', ad: 'Lactante' }, { d: 'e', ad: 'Adulto' }] },
    param: [{ id: 's', ad: 'Estrés, infección (esquema)', min: 0, max: 3, adim: 1, deger: 0 }],
    ciz: (S, t, p) => {
      const D = S.dar, W = S.w, q = KAN[p.y], na = Math.min(q.a + p.s, 15 - q.eb - q.hb), v1 = D ? 138 : 128, v2 = D ? 318 : 292, bos = Math.max(1, 16 - q.eb - na - q.hb);
      let s = '';
      /* hedef doku: nöron ve kalp kası */
      const et = kis(bos / 9);
      s += P(`M0 34H${W}V${v1 - 14}H0Z`, { dolgu: 'chip', op: 0.6 }) + P(`M0 34H${W}V${v1 - 14}H0Z`, { dolgu: 'crit', op: et * 0.14 });
      const nx = D ? 62 : 120, ny = 76;
      s += P(`M${nx - 24} ${ny - 8}L${nx - 50} ${ny - 24}L${nx - 18} ${ny - 18}L${nx - 8} ${ny - 34}L${nx + 4} ${ny - 18}Q${nx + 20} ${ny - 16} ${nx + 26} ${ny - 4}L${D ? nx + 84 : nx + 170} ${ny - 3}V${ny + 3}L${nx + 25} ${ny + 5}Q${nx + 14} ${ny + 18} ${nx} ${ny + 17}L${nx - 16} ${ny + 30}L${nx - 16} ${ny + 13}L${nx - 48} ${ny + 14}Z`, { dolgu: 'basic-soft', renk: 'basic', w: 1.8 }) + E(nx, ny, 8, 8, { dolgu: 'paper', renk: 'basic' });
      const mx = D ? 198 : 400, mw = D ? 156 : 224;
      [[0, 0], [14, 26]].forEach(([dx, dy]) => { s += `<rect x="${mx - dx + 8}" y="${48 + dy}" width="${mw - 14}" height="22" rx="7" ${st({ dolgu: 'crit-soft', renk: 'crit', w: 1.4 })}/>`; for (let k = 1; k * 9 < mw - 22; k++) s += P(`M${mx - dx + 10 + k * 9} ${51 + dy}v16`, { renk: 'crit', w: 1.2, op: 0.4 }); s += E(mx - dx + mw / 2, 59 + dy, 10, 5, { dolgu: 'crit', op: 0.6 }); });
      s += S.t(nx - 40, 24, 'Cerebro', { c: 'b k' }) + S.t(mx + 8, 24, 'Miocardio', { c: 'b k' });
      /* kapiller: endotel duvarı, yassı çekirdekler */
      s += P(`M0 ${v1}H${W}V${v2}H0Z`, { dolgu: 'crit-soft', op: 0.5 });
      [v1, v2].forEach((y) => { const hc = D ? 120 : 160; for (let x = -30; x < W; x += hc) s += P(`M${x + 3} ${y + 4}C${x + hc * 0.3} ${y + 4} ${x + hc * 0.35} ${y - 7} ${x + hc / 2} ${y - 7}S${x + hc * 0.7} ${y + 4} ${x + hc - 3} ${y + 4}L${x + hc - 3} ${y - 4}C${x + hc * 0.75} ${y - 5} ${x + hc * 0.68} ${y - 13} ${x + hc / 2} ${y - 13}S${x + hc * 0.25} ${y - 5} ${x + 3} ${y - 4}Z`, { dolgu: 'crit-soft', renk: 'crit', w: 1.4 }) + E(x + hc / 2, y - 9, 12, 3.6, { dolgu: 'crit', op: 0.7 }); });
      /* akan hücre ve proteinler: üç şerit */
      const H = v2 - v1, kay = (x0, hiz) => { const L = W + 90; return ((x0 * L + (RM ? 0 : t * hiz)) % L) - 45; };
      const ys = [0.27, 0.53, 0.79];
      for (let k = 0; k < q.ery; k++) s += alyuvar(kay(k / q.ery + 0.04, 26), v1 + H * (ys[(k * 2) % 3] + (R(k) - 0.5) * 0.05), q.b * (D ? 0.85 : 1), (R(k + 4) - 0.5) * 46, k < q.eb);
      for (let k = 0; k < na; k++) s += agp(kay(k / na + 0.1, 17), v1 + H * ([0.22, 0.7, 0.46][k % 3] + 0.03), D ? 10 : 12, true);
      for (let k = 0; k < q.h; k++) s += hsa(kay(k / q.h + 0.19, 14), v1 + H * [0.84, 0.36, 0.6][k % 3], k < q.hb);
      /* serbest ilaç duvarı geçer */
      for (let k = 0; k < bos; k++) { const u = RM ? (k + 0.5) / bos : (t * 0.13 + k / bos) % 1, x0 = 24 + (W - 48) * ((k + 0.5) / bos); s += ilac(x0 + Math.sin(u * 5 + k) * 9, lerp(v1 + H * 0.6, 56, yum(u)), { r: 5.2, op: u > 0.9 ? (1 - u) * 10 : 1 }); }
      /* gösterge: gerçek şekillerle */
      const ly = v2 + 34;
      const L = D ? [[18, ly], [190, ly], [18, ly + 40], [190, ly + 40]] : [[24, ly + 8], [222, ly + 8], [340, ly + 8], [490, ly + 8]];
      s += agp(L[0][0] + 4, L[0][1], 10, true) + S.t(L[0][0] + 26, L[0][1] + 5, D ? 'AGP' : `AGP ${q.agp}`, { c: 'k' });
      s += G(L[1][0], L[1][1], 1, hsa(0, 0, true)) + S.t(L[1][0] + 24, L[1][1] + 5, 'Albúmina', { c: 'k' });
      s += alyuvar(L[2][0] + 4, L[2][1], 0.8, 0, true) + S.t(L[2][0] + 30, L[2][1] + 5, 'Eritrocito', { c: 'k' });
      s += ilac(L[3][0], L[3][1], { r: 5.2 }) + S.t(L[3][0] + 14, L[3][1] + 5, 'Fármaco libre', { c: 'b k', renk: 'clin' });
      if (D) s += S.t(W / 2, v2 + 98, `AGP: ${q.agp}`, { a: 'middle', c: 'b k', renk: 'basic' });
      return s;
    },
    metin: (p) => (p.y === 'y' ? `<b>Recién nacido.</b> La AGP es de 0,2–0,3 g/L y la albúmina también es baja. El hematocrito puede superar el 70%; los eritrocitos grandes retienen el fármaco y reducen la C<sub>máx</sub> tras una dosis única, y después lo liberan y prolongan la semivida.`
      : p.y === 'i' ? '<b>Lactante.</b> La AGP no alcanza el nivel del adulto antes de 1 año. En la anemia fisiológica el depósito eritrocitario también se reduce; cuando las proteínas se saturan, la protección disminuye.'
        : '<b>Adulto.</b> La AGP es de 0,7–1,0 g/L. Su afinidad por los anestésicos locales es 5000–10 000 veces mayor que la de la albúmina; queda poco fármaco libre. El eritrocito retiene el 20–30% de la dosis total.')
      + (p.s ? ' La AGP aumenta con el estrés y puede reducir el fármaco libre, pero ese aumento no justifica subir la dosis.' : '') + ` ${K(811)}`
  });

  /* ---------- 5. emilim ---------- */
  const dor = (t, T) => (t <= 0 ? 0 : (t / T) * Math.exp(1 - t / T));
  const EM = { b: { ad: 'Bupivacaína', T: 30 }, l: { ad: 'Levobupivacaína, menor de 3 meses', T: 50 }, r: { ad: 'Ropivacaína, lactante', T: 120 } };
  VIZ.kl36a_emilim = (el) => SEKIL.grafik(el, {
    baslik: 'Nivel plasmático tras la inyección caudal', vb: [640, 350], vbDar: [380, 380],
    x: { min: 0, max: 240, ad: 'Tras la inyección (min)', adimlar: [0, 30, 60, 120, 180, 240] }, y: { min: 0, max: 1.25, ad: 'Nivel plasmático relativo', adimlar: [] },
    secenek: { id: 'i', ad: 'Fármaco', liste: [{ d: 'r', ad: 'Ropivacaína, lactante' }, { d: 'l', ad: 'Levobupivacaína, < 3 meses' }, { d: 'b', ad: 'Bupivacaína' }] },
    param: [{ id: 'c', ad: 'Salida de la URPA', min: 30, max: 240, adim: 5, deger: 90, birim: 'min' }],
    bolgeler: (p) => [{ x1: 0, x2: p.c, renk: 'ok-soft' }, { x1: p.c, x2: 240, renk: 'warn-soft' }],
    egriler: ['b', 'l', 'r'].flatMap((k) => [{ f: (x) => dor(x, EM[k].T), renk: 'muted', kesik: true, w: 1.8, goster: (p) => p.i !== k }, { f: (x) => dor(x, EM[k].T), renk: 'clin', w: 3.6, goster: (p) => p.i === k }]),
    noktalar: (p) => [{ x: EM[p.i].T, y: 1, renk: 'crit' }],
    ek: (S, p, X, Y) => {
      const T = EM[p.i].T, gec = p.c < T, yx = X(p.c), yak = T > 100 ? Math.abs(p.c - T) < 42 : p.c > T && p.c < T + 60;
      const al = []; for (let k = 0; k <= 60; k++) { const x = lerp(p.c, 240, k / 60); al.push([X(x), Y(dor(x, T))]); }
      return S.cizgi([[yx, Y(0)], ...al, [X(240), Y(0)]], { dolgu: 'warn', renk: 'none', soluk: true, w: 0 })
        + S.cizgi([[yx, Y(0)], [yx, Y(1.25)]], { renk: 'ink', w: 2.2 }) + (p.c > 45 ? S.t(yx - 7, Y(1.17), 'URPA', { a: 'end', c: 'b k' }) : '') + (p.c < 205 ? S.t(yx + 7, Y(1.17), 'En planta', { c: 'b k' }) : '')
        + S.t(yak ? yx + 8 : X(T) + (T > 100 ? 0 : 12), Y(1.05), `T<tspan dy="4" style="font-size:.75em">máx</tspan><tspan dy="-4"> ${T} min</tspan>`, { a: !yak && T > 100 ? 'middle' : 'start', c: 'b k', renk: 'crit' }) + (gec ? S.rozet(X(p.c) + (X(240) - X(p.c)) / 2, Y(0.1), 'pico en planta', { dolgu: 'paper', renk: 'crit' }) : '');
    },
    okuma: (p) => { const e = EM[p.i]; return `<b>${e.ad}: T<sub>máx</sub> ${p.i === 'r' ? 'hasta 2 horas' : p.i === 'b' ? 'unos 30 min' : '50 min (30 en niños mayores)'}.</b> ${p.c < e.T ? 'En este ejemplo el pico llega tras salir de la URPA.' : p.c === e.T ? 'En este ejemplo la salida y el pico coinciden.' : 'En este ejemplo el pico llega antes de la salida.'}${p.i === 'l' ? ' En menores de 2 años, tras una dosis caudal de 2 mg/kg, la C<sub>máx</sub> es de 0,41–2,42 µg/mL.' : ''} ${K(811)}`; }
  });

  /* ---------- 6. tekrar dozu ---------- */
  const siringa = (x, y, h, oran, verildi, sol) => {
    const w = 24, dol = oran * h * 0.84, al = y + h, pis = verildi ? al - 4 : al - dol;
    let s = P(`M${x} ${al + 10}V${al + 30}`, { renk: 'muted', w: 2 }) + P(`M${x - 5} ${al}h10l-2 11h-6Z`, { dolgu: 'muted' });
    s += `<rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="4" ${st({ dolgu: 'paper', renk: 'ink', w: 1.8 })}/>`;
    if (!verildi) s += `<rect x="${x - w / 2 + 2}" y="${f(pis)}" width="${w - 4}" height="${f(dol - 2)}" rx="2" ${st({ dolgu: 'clin', op: sol ? 0.35 : 0.9 })}/>`;
    for (let k = 1; k < 6; k++) s += P(`M${x + w / 2} ${f(al - (k / 6) * h * 0.84)}h${k === 3 || k === 2 ? -10 : -6}`, { renk: 'ink', w: 1 });
    s += `<rect x="${x - w / 2 + 2}" y="${f(pis - 7)}" width="${w - 4}" height="7" rx="2" ${st({ dolgu: 'ink' })}/>`;
    s += P(`M${x} ${f(pis - 7)}V${f(pis - h * 0.84 - 4)}M${x - 11} ${f(pis - h * 0.84 - 4)}h22`, { renk: 'muted', w: 3.4 }) + P(`M${x - w / 2 - 6} ${y}h${w + 12}`, { renk: 'ink', w: 3 });
    return s;
  };
  const TK = { l3: { g: 'Lidocaína, mepivacaína, prilocaína', T: 20, d: [[0, 1, '1'], [30, 1 / 3, '⅓'], [60, 1 / 6, '⅙']] }, l2: { g: 'Lidocaína, mepivacaína, prilocaína, cloroprocaína', T: 20, d: [[0, 1, '1'], [60, 0.5, '½']] }, b3: { g: 'Bupivacaína, levobupivacaína, ropivacaína', T: 30, d: [[0, 1, '1'], [45, 1 / 3, '⅓'], [90, 1 / 6, '⅙']] }, b2: { g: 'Bupivacaína, levobupivacaína, ropivacaína', T: 30, d: [[0, 1, '1'], [90, 0.5, '½']] } };
  VIZ.kl36a_tekrar = (el) => SEKIL.sahne(el, {
    baslik: 'Momento y cantidad de las redosis epidurales', vb: [640, 446], vbDar: [360, 446],
    secenek: { id: 'k', ad: 'Grupo de fármacos y segunda dosis', liste: [{ d: 'l3', ad: 'Grupo de lidocaína · ⅓' }, { d: 'l2', ad: 'Grupo de lidocaína · ½' }, { d: 'b3', ad: 'Grupo de bupivacaína · ⅓' }, { d: 'b2', ad: 'Grupo de bupivacaína · ½' }] },
    param: [{ id: 't', ad: 'Tiempo transcurrido', min: 0, max: 210, adim: 5, deger: 70, birim: 'min' }],
    ciz: (S, _, p) => {
      const D = S.dar, q = TK[p.k], l = D ? 34 : 56, sg = D ? 340 : 616, X = (v) => l + (v / 210) * (sg - l), y0 = 222, Y = (c) => y0 - c * 88;
      const top = (x, tam) => q.d.reduce((a, [z, m]) => a + (tam ? 1 : m) * dor(x - z, q.T), 0);
      const yol = (bit, tam) => { const r = []; for (let x = 0; x <= bit + 0.01; x += 1.5) r.push([X(x), Y(top(x, tam))]); return r; };
      let s = `<rect x="${l}" y="${f(Y(1.1))}" width="${sg - l}" height="${f(Y(0.9) - Y(1.1))}" ${st({ dolgu: 'ok-soft' })}/>`;
      s += P(`M${l} 14V${y0}H${sg}`, { renk: 'ink', w: 1.6 }) + S.t(D ? 14 : 24, 124, 'Nivel plasmático', { a: 'middle', c: 'k', r: -90 });
      s += S.cizgi(yol(210, true), { renk: 'crit', w: 2, kesik: true });
      s += S.cizgi(yol(210), { renk: 'clin', w: 2, soluk: true });
      if (p.t) { const a = yol(p.t); s += S.cizgi([[X(0), y0], ...a, [a[a.length - 1][0], y0]], { renk: 'none', dolgu: 'clin-soft', w: 0 }) + S.cizgi(a, { renk: 'clin', w: 3.6 }); }
      s += S.t(sg - 4, Y(1) + 5, 'Rango del primer pico', { a: 'end', c: 'b k', renk: 'ok' });
      s += S.t(sg - 4, 22, 'Dosis completa cada vez', { a: 'end', c: 'b k', renk: 'crit' });
      const ay = 376, sy = 282;
      s += P(`M${l} ${ay}H${sg}`, { renk: 'ink', w: 2.4 });
      for (let v = 0; v <= 210; v += 30) s += P(`M${f(X(v))} ${ay}v6`, { renk: 'ink', w: 1.4 });
      q.d.forEach(([z, m, ad], k) => { const ver = p.t >= z; s += P(`M${f(X(z))} ${ay - 8}V${f(Y(0))}`, { renk: 'line', w: 1.2, kesik: '3 4' }); s += siringa(X(z), sy, 64, m, ver && !(k === 0 && p.t === 0), false); s += S.t(X(z), ay + 40, ad, { a: 'middle', c: 'b', renk: 'clin' }); s += S.t(X(z), ay + 22, D ? `${z}` : `${z}. dk`, { a: 'middle', c: 'b k' }); });
      s += P(`M${f(X(p.t))} 30V${ay + 4}`, { renk: 'accent', w: 2.2 }) + E(X(p.t), ay, 5, 5, { dolgu: 'accent', renk: 'paper' });
      s += S.t((l + sg) / 2, ay + 62, D ? 'Minuto más temprano y proporción de la primera dosis' : 'Momento más temprano y proporción de la primera dosis', { a: 'middle', c: 'k m' });
      return s;
    },
    metin: (p) => { const q = TK[p.k], s = q.d.find(([z]) => z > p.t), yarim = p.k.endsWith('2'); return `<b>${q.g}.</b> La segunda dosis es ${yarim ? 'la mitad' : 'un tercio'} de la primera, como pronto en el minuto ${q.d[1][0]}. ${yarim ? 'La tercera dosis no está definida en la fuente.' : 'Tras el mismo intervalo, la tercera dosis es un sexto de la primera.'} ${s ? `Faltan ${s[0] - p.t} minutos para la siguiente inyección del esquema.` : 'Se ha alcanzado el momento de la última inyección mostrada.'} ${K('811–812')}`; }
  });

  /* ---------- 7. infüzyon ---------- */
  const IN = { k: { ad: 'Menor de 4 meses', b: 0.2, r: 0.2 }, o: { ad: 'Lactante mayor de 4 meses', b: 0.25, r: 0.25 }, a: { ad: 'Adolescente', b: 0.3, r: 0.4 } };
  VIZ.kl36a_infuzyon = (el) => SEKIL.grafik(el, {
    baslik: 'El nivel plasmático alcanza la meseta durante la infusión continua', vb: [640, 360], vbDar: [380, 400],
    x: { min: 0, max: 72, ad: 'Tiempo de infusión (h)', adimlar: [0, 24, 48, 72] }, y: { min: 0, max: 3.4, ad: 'Nivel plasmático relativo', adimlar: [] },
    secenek: { id: 'h', ad: 'Paciente', liste: [{ d: 'k', ad: '< 4 meses' }, { d: 'o', ad: '> 4 meses, lactante' }, { d: 'a', ad: 'Adolescente' }] },
    param: [{ id: 'v', ad: 'Velocidad', min: 0.1, max: 0.5, adim: 0.05, deger: 0.2, birim: 'mg/kg/h' }],
    ek: (S, p, X, Y) => {
      const satir = (y, ad, renk, kesik) => S.cizgi([[X(2), y], [X(9), y]], { renk, kesik, w: 3 }) + S.t(X(11), y + 5, ad, { c: 'b k', renk });
      return satir(Y(3.15), 'Ropivacaína', 'ok', false)
        + satir(Y(2.88), p.h === 'a' ? 'Bupivacaína, levobupivacaína' : 'Bupivacaína racémica', 'clin', p.h === 'o');
    },
    egriler: [
      { f: (x, p) => (1 - Math.exp(-x / 6)) * p.v / IN[p.h].r, renk: 'ok', w: 3.4 },
      { f: (x, p) => 1.6 * (1 - Math.exp(-x / 45)) * p.v / IN[p.h].b, renk: 'clin', w: 3.4, goster: (p) => p.h === 'k' },
      { f: (x, p) => 1.6 * (1 - Math.exp(-x / 45)) * p.v / IN[p.h].b, renk: 'clin', w: 2.6, kesik: true, goster: (p) => p.h === 'o' },
      { f: (x, p) => (1 - Math.exp(-x / 6)) * p.v / IN[p.h].b, renk: 'clin', w: 3.4, goster: (p) => p.h === 'a' }
    ],
    dikey: () => [{ x: 24 }, { x: 48 }],
    okuma: (p) => {
      const g = IN[p.h], as = p.h === 'a' ? (p.v > 0.4001 ? 'Supera la velocidad recomendada de ambos grupos.' : p.v > 0.3001 ? 'Supera la velocidad indicada para bupivacaína y levobupivacaína.' : 'No se superan las velocidades aproximadas del libro.') : p.v > g.b + 0.0001 ? 'Esta velocidad supera el límite.' : 'No se supera el límite superior.';
      return `<b>${g.ad}.</b> ${p.h === 'a' ? 'Bupivacaína y levobupivacaína, unos 0,3 mg/kg/h; ropivacaína, unos 0,4 mg/kg/h.' : `Bupivacaína o equivalente: como máximo ${vir(g.b, p.h === 'o' ? 2 : 1)} mg/kg/h.`} ${as} ${p.h !== 'a' ? 'No se trazó la curva de levobupivacaína porque los datos de meseta son contradictorios.' : ''} ${p.h === 'k' ? 'La concentración de bupivacaína racémica sigue aumentando incluso a las 48 horas y puede producir toxicidad con velocidades dentro del límite; el libro prefiere levobupivacaína o ropivacaína.' : p.h === 'o' ? 'El problema de la meseta con la bupivacaína racémica a veces dura hasta los 9 meses.' : 'El objetivo es el estado estacionario a las 24 horas. Cada curva se traza con la velocidad recomendada para su propio fármaco.'} ${K(812)}`;
    }
  });

  /* ---------- 8. CYP ---------- */
  const enzim = (x, y, ak, dik, o = {}) => G(x, y, o.s || 1, `<g transform="rotate(${dik ? 90 : 0})">` + P('M-27 -10C-8 -8 -8 8 -27 10C-30 24 -12 31 4 28C24 27 34 14 31 -2C30 -20 14 -30 -4 -28C-18 -28 -30 -22 -27 -10Z', ak > 0.6 ? { dolgu: o.renk || 'accent', renk: 'ink', w: 1.8 } : ak > 0.25 ? { dolgu: 'accent-soft', renk: o.renk || 'accent', w: 1.8 } : { dolgu: 'paper', renk: 'muted', w: 1.6, kesik: '4 4' }) + P('M8 -18C20 -14 24 -2 18 10M0 18q8 4 14 0', { renk: ak > 0.6 ? 'paper' : 'muted', w: 1.8, op: 0.6 }) + '</g>');
  VIZ.kl36a_cyp = (el) => SEKIL.sahne(el, {
    baslik: 'Metabolismo de las aminoamidas en el hepatocito', vb: [640, 420], vbDar: [360, 600], hareket: true,
    secenek: { id: 'k', ad: 'Fármaco y edad', liste: [{ d: 'bb', ad: 'Bupivacaína, lactante' }, { d: 'by', ad: 'Bupivacaína, adulto' }, { d: 'rb', ad: 'Ropi-/levobupivacaína, lactante' }, { d: 'ry', ad: 'Ropi-/levobupivacaína, adulto' }] },
    ciz: (S, t, p) => {
      const D = S.dar, bebek = p.k[1] === 'b', bupi = p.k[0] === 'b';
      const ak = bebek ? [0.1, 1, 0.4] : [1, 0.1, 1], fz = bebek ? [0.35, 1] : [1, 1];
      const en = D ? [[66, 232], [180, 232], [294, 232]] : [[262, 92], [262, 210], [262, 328]], f2 = D ? [[104, 410], [256, 410]] : [[452, 132], [452, 290]];
      let s = '';
      /* sinüzoid, hepatosit, safra kanalikülü */
      if (D) {
        s += P('M0 4H360V62H0Z', { dolgu: 'crit-soft' }) + P('M0 4H360', { renk: 'crit', w: 3 }) + P('M0 64H360', { renk: 'crit', w: 4, kesik: '26 12' });
        s += P('M26 80H334Q350 80 350 98V500Q350 518 334 518H26Q10 518 10 500V98Q10 80 26 80Z', { dolgu: 'chip', renk: 'muted', w: 2.2 });
        s += P('M0 536H360V590H0Z', { dolgu: 'ok-soft' }) + P('M0 536H360M0 590H360', { renk: 'ok', w: 2.6 });
      } else {
        s += P('M4 0H72V420H4Z', { dolgu: 'crit-soft' }) + P('M4 0V420', { renk: 'crit', w: 3 }) + P('M74 0V420', { renk: 'crit', w: 4, kesik: '30 13' });
        s += P('M112 12H528L554 40V380L528 408H112L90 380V40Z', { dolgu: 'chip', renk: 'muted', w: 2.4 });
        s += P('M572 0H634V420H572Z', { dolgu: 'ok-soft' }) + P('M572 0V420M634 0V420', { renk: 'ok', w: 2.6 });
      }
      for (let k = 0; k < 4; k++) { const u = ((k / 4) + (RM ? 0.1 : t * 0.05)) % 1; s += D ? alyuvar(u * 420 - 30, k % 2 ? 24 : 44, 0.72, 12 * k) : alyuvar(k % 2 ? 28 : 50, u * 480 - 30, 0.72, 70 + 12 * k); }
      /* çekirdek ve mitokondri */
      const [cx, cy, cr] = D ? [123, 136, 26] : [140, 352, 32];
      s += E(cx, cy, cr, cr, { dolgu: 'basic-soft', renk: 'basic', w: 2 }) + E(cx, cy, cr - 4, cr - 4, { renk: 'basic', w: 1, kesik: '8 4' }) + E(cx + 6, cy - 5, 8, 8, { dolgu: 'basic', op: 0.6 });
      (D ? [[50, 484, -10], [318, 470, 70]] : [[500, 376, -8], [380, 40, 10]]).forEach(([x, y, a]) => { s += `<g transform="translate(${x} ${y}) rotate(${a})">` + E(0, 0, 25, 12, { dolgu: 'warn-soft', renk: 'warn', w: 1.6 }) + P('M-18 0l5 -7l5 14l5 -14l5 14l5 -14l5 14l5 -10', { renk: 'warn', w: 1.3 }) + '</g>'; });
      /* endoplazmik retikulum: enzimlerin gömülü olduğu kıvrımlı zar */
      [-1, 0, 1].forEach((k) => { let d = ''; if (D) { for (let x = 22; x <= 338; x += 4) d += `${d ? 'L' : 'M'}${x} ${f(232 + k * 17 + Math.sin(x / 13 + k) * 3.5)}`; } else for (let y = 46; y <= 392; y += 4) d += `${d ? 'L' : 'M'}${f(262 + k * 17 + Math.sin(y / 13 + k) * 3.5)} ${y}`; s += P(d, { renk: 'basic', w: 9, op: 0.35 }) + P(d, { renk: 'paper', w: 4.5, op: 0.8 }); });
      /* yollar */
      const gir = (i) => (D ? [[en[i][0], 34], [en[i][0], en[i][1] - 20]] : [[40, en[i][1] - 8], [100, en[i][1]], [en[i][0] - 20, en[i][1]]]);
      const ara = (i, j) => (D ? [[en[i][0], en[i][1] + 72], [en[i][0], 322], [f2[j][0], 362], [f2[j][0], f2[j][1] - 20]] : [[en[i][0] + 22, en[i][1]], [350, en[i][1]], [400, f2[j][1]], [f2[j][0] - 20, f2[j][1]]]);
      const cik = (j) => (D ? [[f2[j][0], f2[j][1] + 68], [f2[j][0], 556]] : [[f2[j][0] + 22, f2[j][1]], [600, f2[j][1]]]);
      const ana = bupi ? (bebek ? 1 : 0) : 2, yavas = !bupi && bebek;
      const aktif = [ana].concat(!bupi ? [0] : []);
      aktif.forEach((i) => [0, 1].forEach((j) => { s += S.cizgi(ara(i, j), { renk: 'muted', w: i === ana ? 2 : 1, kesik: true, soluk: fz[j] < 0.5 || i !== ana }); }));
      [0, 1].forEach((j) => { s += S.cizgi(cik(j), { renk: 'muted', w: 2, kesik: true, soluk: fz[j] < 0.5 }); });
      en.forEach(([x, y], i) => { s += enzim(x, y, ak[i], D, {}); });
      f2.forEach(([x, y], j) => { s += enzim(x, y, fz[j], D, { renk: 'ok', s: 0.92 }); });
      /* moleküller */
      s += S.akis(gir(ana), t, { renk: 'clin', n: yavas ? 2 : 5, hiz: yavas ? 0.1 : 0.28, r: 5.2 });
      if (aktif.length > 1) s += S.akis(gir(0), t, { renk: 'clin', n: 1, hiz: bebek ? 0.05 : 0.2, r: 5.2 });
      if (yavas) for (let k = 0; k < 9; k++) { const a = k % 3, b = Math.floor(k / 3), w = RM ? 0 : Math.sin(t * 2 + k) * 1.5, [x, y] = en[2]; s += D ? ilac(x - 13 + a * 13 + w, y - 46 - b * 13, { r: 5.2 }) : ilac(x - 52 - b * 13, y - 13 + a * 13 + w, { r: 5.2 }); }
      [0, 1].forEach((j) => { const az = fz[j] < 0.5; s += S.akis(ara(ana, j), t, { renk: 'accent', n: yavas ? 1 : az ? 1 : 3, hiz: yavas ? 0.08 : az ? 0.12 : 0.24, r: 4.6 }) + S.akis(cik(j), t, { renk: 'ok', n: yavas || az ? 1 : 3, hiz: yavas ? 0.08 : az ? 0.12 : 0.3, r: 4.6 }); });
      /* etiketler */
      const ad = ['CYP3A4', 'CYP3A7', 'CYP1A2'], dz = (a) => (a > 0.6 ? 'alta' : 'baja');
      en.forEach(([x, y], i) => { s += D ? S.t(x, y + 48, ad[i], { a: 'middle', c: 'b k' }) + S.t(x, y + 64, dz(ak[i]), { a: 'middle', c: 'k m' }) : S.t(x, y + 46, `${ad[i]} <tspan style="font-weight:400">${dz(ak[i])}</tspan>`, { a: 'middle', c: 'b k' }); });
      ['Glucurónido', 'Sulfato'].forEach((a, j) => { const [x, y] = f2[j]; s += D ? S.t(x, y + 44, a, { a: 'middle', c: 'b k' }) + S.t(x, y + 60, fz[j] < 0.5 ? 'inmadura' : 'eficaz', { a: 'middle', c: 'k m' }) : S.t(x, y + 46, a, { a: 'middle', c: 'b k' }) + S.t(x, y + 62, fz[j] < 0.5 ? 'inmadura' : 'eficaz', { a: 'middle', c: 'k m' }); });
      if (D) s += S.t(20, 98, 'Hepatocito', { c: 'b k' }) + S.t(20, 190, 'Fase I', { c: 'b k', renk: 'accent' }) + S.t(180, 378, 'Fase II', { a: 'middle', c: 'b k', renk: 'ok' }) + S.rozet(60, 24, 'Sinusoide', { dolgu: 'paper', renk: 'crit' }) + S.rozet(180, 576, 'Excreción', { dolgu: 'paper', renk: 'ok' });
      else s += S.t(114, 34, 'Hepatocito', { c: 'b k' }) + S.t(262, 34, 'Fase I', { a: 'middle', c: 'b k', renk: 'accent' }) + S.t(452, 84, 'Fase II', { a: 'middle', c: 'b k', renk: 'ok' }) + S.rozet(40, 18, 'Sinusoide', { dolgu: 'paper', renk: 'crit', w: 70 }) + S.rozet(603, 18, 'Excreción', { dolgu: 'paper', renk: 'ok', w: 58 });
      return s;
    },
    metin: (p) => ({
      bb: `<b>Bupivacaína, lactante.</b> Hay un déficit de CYP3A4; la CYP3A7 fetal, muy activa, actúa con una eficacia casi igual. La glucuronidación es inmadura y la sulfoconjugación es bastante eficaz. ${K(813)}`,
      by: `<b>Bupivacaína, adulto.</b> Se metaboliza sobre todo por CYP3A4. El producto de la fase II es hidrosoluble, no tóxico y se elimina con facilidad. ${K(813)}`,
      rb: `<b>Ropivacaína y levobupivacaína, lactante.</b> La CYP1A2 no es plenamente funcional antes del tercer año: el aclaramiento disminuye y el T<sub>máx</sub> se retrasa. Solo con ropivacaína aumenta la C<sub>máx</sub>, que permanece dentro de límites aceptables. ${K(813)}`,
      ry: `<b>Ropivacaína y levobupivacaína, adulto.</b> Se usa sobre todo CYP1A2 y, en menor medida, CYP3A4. ${K(813)}`
    }[p.k])
  });

  /* ---------- 9. serbest düzey ---------- */
  const SB = { b: { ad: 'Bupivacaína', alt: 0.3, ust: 0.5, y: 0.05, e: 0.3, g: 'Recién nacido' }, l: { ad: 'Levobupivacaína', alt: 0.3, ust: 0.5, y: 0.05, e: 0.6, g: 'Lactante' }, r: { ad: 'Ropivacaína', alt: 0.06, ust: 0.06, y: 0.06, e: 0.6, g: 'Lactante' } };
  VIZ.kl36a_serbest = (el) => SEKIL.grafik(el, {
    baslik: 'Del nivel plasmático total al nivel libre', vb: [640, 370], vbDar: [380, 400],
    x: { min: 0, max: 5, ad: 'Nivel total (µg/mL)', adimlar: [0, 1, 2, 3, 4, 5] }, y: { min: 0, max: 1.5, ad: 'Nivel libre (µg/mL)', adimlar: [0, 0.3, 0.6, 0.9, 1.2, 1.5] },
    secenek: { id: 'i', ad: 'Fármaco', liste: [{ d: 'b', ad: 'Bupivacaína' }, { d: 'l', ad: 'Levobupivacaína' }, { d: 'r', ad: 'Ropivacaína' }] },
    param: [{ id: 't', ad: 'Nivel total', min: 0, max: 5, adim: 0.1, deger: 2, birim: 'µg/mL' }],
    egriler: [
      { f: (x, p) => (x * SB[p.i].ust > 1.5 ? NaN : x * SB[p.i].ust), renk: 'clin', w: 2.6, goster: (p) => p.i !== 'r' },
      { f: (x, p) => x * SB[p.i].alt, renk: 'clin', w: 2.6, goster: (p) => p.i !== 'r' },
      { f: (x, p) => x * SB[p.i].y, renk: 'basic', w: 3.2 }
    ],
    ek: (S, p, X, Y) => {
      const q = SB[p.i]; let s = `<rect x="${f(X(0))}" y="${f(Y(1.5))}" width="${f(X(5) - X(0))}" height="${f(Y(q.e) - Y(1.5))}" ${st({ dolgu: 'crit', op: 0.08 })}/>`;
      if (p.i !== 'r') { s += S.cizgi([[X(0), Y(0)], [X(3), Y(1.5)], [X(5), Y(1.5)]], { dolgu: 'clin', renk: 'none', soluk: true, w: 0 }); }
      s += P(`M${f(X(p.t))} ${f(Y(0))}V${f(Y(1.5))}`, { renk: 'ink', w: 1.6, kesik: '4 4' });
      s += P(`M${f(X(0))} ${f(Y(q.e))}H${f(X(5))}`, { renk: 'crit', w: 2, kesik: '7 5' }) + S.t(X(5) - 5, Y(q.e) - 7, `umbral ${vir(q.e)}`, { a: 'end', c: 'b k', renk: 'crit' });
      if (p.i !== 'r') {
        const a = Math.min(p.t * q.alt, 1.5), b = Math.min(p.t * q.ust, 1.5);
        s += P(`M${f(X(p.t))} ${f(Y(a))}V${f(Y(b))}`, { renk: 'clin', w: 9 });
        s += S.t(X(3.7), Y(1.3), q.g, { a: 'middle', c: 'b k', renk: 'clin' }) + S.t(X(4.3), Y(0.07), 'Adulto', { a: 'middle', c: 'b k', renk: 'basic' });
      } else s += S.t(X(3.4), Y(0.4), 'Igual en lactantes y adultos', { a: 'middle', c: 'b k', renk: 'basic' });
      return s;
    },
    noktalar: (p) => [{ x: p.t, y: p.t * SB[p.i].y, renk: 'basic' }],
    okuma: (p) => {
      const q = SB[p.i], a = p.t * q.alt, b = p.t * q.ust, y = p.t * q.y;
      const on = p.i === 'r' ? `En el lactante y en el adulto el nivel libre es de ${vir(y, 2)} µg/mL: en ambos la unión es del 94%.` : `${q.g === 'Lactante' ? 'En el lactante' : 'En el recién nacido'}, nivel libre ${vir(a, 2)}–${vir(b, 2)}; en el adulto, ${vir(y, 2)} µg/mL.`;
      const ee = b > q.e + 1e-9 ? (a > q.e + 1e-9 ? ' El intervalo calculado queda por encima del umbral del adulto.' : ' El extremo superior del intervalo calculado supera el umbral del adulto.') : Math.abs(b - q.e) < 1e-9 ? ' El valor superior es igual al umbral del adulto.' : ' El valor calculado queda por debajo del umbral del adulto.';
      return `<b>${q.ad}, total ${vir(p.t)} µg/mL.</b> ${on}${ee} Este modelo usa datos de voluntarios adultos y no demuestra seguridad en el niño${p.i === 'b' ? '; también se han notificado niveles totales superiores a 4 µg/mL sin signos clínicos' : ''}. ${K('813–814')}`;
    }
  });

  /* ---------- 10. epidural morfin ---------- */
  const dorukSaat = 10 / 60;
  const egim = (p) => (3.3 - 1) / p.e;
  VIZ.kl36a_opioid = (el) => SEKIL.grafik(el, {
    baslik: 'Nivel plasmático y en LCR tras morfina epidural', vb: [640, 370], vbDar: [380, 400],
    x: { min: 0, max: 30, ad: 'Tras la morfina epidural (h)', adimlar: [0, 6, 12, 18, 24, 30] }, y: { min: 0, max: 3.7, ad: 'Nivel relativo (log, esquema)', adimlar: [] },
    param: [{ id: 'e', ad: 'LCR: hasta el umbral', min: 12, max: 24, adim: 1, deger: 18, birim: 'h' }],
    bolgeler: () => [{ x1: 12, x2: 24, renk: 'accent-soft' }],
    egriler: [
      { f: (x, p) => { const v = 3.3 * (1 - Math.exp(-x / 0.25)) - egim(p) * x; return v < 0 ? NaN : v; }, renk: 'basic', w: 3.6 },
      { f: (x, p) => { const v = x < dorukSaat ? (0.72 * x) / dorukSaat : 0.72 - egim(p) * (x - dorukSaat); return v < 0 ? NaN : v; }, renk: 'crit', w: 3 }
    ],
    noktalar: (p) => [{ x: dorukSaat, y: 0.72, renk: 'crit' }, { x: p.e, y: 1, renk: 'basic' }],
    ek: (S, p, X, Y) => {
      const a = []; for (let k = 0; k <= 60; k++) { const x = (p.e * k) / 60; a.push([X(x), Y(Math.max(1, 3.3 * (1 - Math.exp(-x / 0.25)) - egim(p) * x))]); }
      return S.cizgi([[X(0), Y(1)], ...a, [X(p.e), Y(1)]], { dolgu: 'basic', renk: 'none', w: 0, soluk: true })
        + P(`M${f(X(0))} ${f(Y(1))}H${f(X(30))}`, { renk: 'ink', w: 1.8, kesik: '7 5' })
        + S.t(X(30) - 4, Y(1) - 9, S.dar ? '≈ 10 ng/mL' : 'nivel mínimo eficaz ≈ 10 ng/mL', { a: 'end', c: 'b k' })
        + P(`M${f(X(p.e))} ${f(Y(1))}V${f(Y(0))}`, { renk: 'basic', w: 1.6, kesik: '4 4' })
        + S.t(X(18), Y(3.45), S.dar ? ['Tiempo para bajar', 'del umbral'] : 'Tiempo para bajar del umbral', { a: 'middle', c: 'k' })
        + S.t(X(4.4), Y(3.3 - egim(p) * 3) - 8, 'LCR', { c: 'b', renk: 'basic' })
        + S.t(X(dorukSaat) + 12, Y(0.72) - 2, 'Plasma, pico a los 10 min', { c: 'b k', renk: 'crit' });
    },
    okuma: (p) => `<b>En el modelo, el nivel en LCR desciende hasta el umbral a las ${p.e} h.</b> El pico plasmático llega a los 10 minutos, pero es demasiado bajo para la analgesia; el nivel en LCR tarda 12–24 horas en descender por debajo del umbral de eficacia. Con una sobredosis de morfina, la depresión respiratoria es tardía y progresiva: vigile el prurito generalizado, la sedación y la bradipnea. ${K(814)}`
  });

  /* ---------- 11. teknik seçimi: resim ---------- */
  const tek = (x, y, ad, yer, kol, yr, us, kat) => ({ x, y, ad, metin: `${yer} Facilidad ${kol}, beneficio–riesgo ${yr}, viabilidad ecográfica ${us}, catéter ${kat}. ${K(816)}` });
  VIZ.kl36a_teknik = (el) => SEKIL.cizim(el, {
    baslik: 'Lugares de bloqueo en el niño, vista anterior y posterior',
    giris: `Los números indican zonas aproximadas de la superficie. El punto de entrada de la aguja no puede determinarse con este esquema. Cuantas más cruces, más favorable es la valoración. ${K(816)}`,
    gorunumler: [
      { ad: 'Anterior', resim: '../img/klinik/36a-cocuk-blok.webp', en: 1024, boy: 683, kirp: [0, 0, 512, 683], noktalar: [
        tek(242, 60, 'Trigeminal superficial', 'Bloqueos faciales.', '++++', '++++', 'baja', 'no'),
        tek(290, 75, 'Maxilar supracigomático', 'Bloqueos faciales.', '+++', '+++', 'baja', 'raramente'),
        tek(277, 130, 'Interescalénico', 'Miembro superior.', '++', '++', 'baja', 'raramente'),
        tek(224, 157, 'Infraclavicular', 'Miembro superior.', '+++', '+++', 'baja', 'sí'),
        tek(318, 190, 'Axilar', 'Miembro superior.', '++++', '++++', 'fácil', 'raramente'),
        tek(239, 263, 'Vaina del recto', 'Tronco.', '++++', '+++', 'fácil', 'no'),
        tek(299, 259, 'Plano del músculo transverso del abdomen (TAP)', 'Tronco.', '++++', '+++', 'fácil', 'raramente'),
        tek(215, 296, 'Ilioinguinal–iliohipogástrico', 'Tronco.', '++++', '+++', 'fácil', 'raramente'),
        tek(289, 329, 'Femoral', 'Miembro inferior.', '+++', '++++', 'fácil', 'sí'),
        tek(256, 354, 'Peniano', 'Tronco.', '++++', '++++', 'baja', 'no')
      ] },
      { ad: 'Posterior', resim: '../img/klinik/36a-cocuk-blok.webp', en: 1024, boy: 683, kirp: [512, 0, 512, 683], noktalar: [
        tek(768, 200, 'Epidural torácica', 'Central.', '+++', '+++', 'difícil', 'sí'),
        tek(797, 225, 'Paravertebral torácico', 'Tronco.', '++', '+', 'difícil', 'sí'),
        tek(768, 267, 'Epidural lumbar', 'Central.', '+++', '+++', 'difícil', 'sí'),
        tek(803, 282, 'Compartimento del psoas', 'Miembro inferior.', '+++', '++', 'difícil', 'raramente'),
        tek(768, 322, 'Caudal', 'Central.', '+++', '++++', 'fácil', 'raramente'),
        tek(732, 370, 'Ciático subglúteo', 'Miembro inferior.', '+++', '++++', 'fácil', 'sí'),
        tek(727, 477, 'Ciático poplíteo', 'Miembro inferior.', '+++', '++++', 'fácil', 'sí')
      ] }
    ]
  });
})();
