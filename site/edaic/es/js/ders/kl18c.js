(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak yardımcılar ---------- */
  const yol = (S, d, dolgu, cizgi, w = 1.8, ekstra = '') =>
    `<path d="${d}" style="fill:${S.renk(dolgu)};stroke:${S.renk(cizgi)};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ekstra}"/>`;
  const karar = (S, cx, cy, hw, hh, yazi, acik) =>
    yol(S, `M${cx - hw} ${cy}L${cx} ${cy - hh}L${cx + hw} ${cy}L${cx} ${cy + hh}Z`, acik ? 'accent-soft' : 'paper', acik ? 'accent' : 'muted', acik ? 2.4 : 1.6)
    + S.t(cx, cy + 5 - ((yazi.length - 1) * 16) / 2, yazi, { a: 'middle', c: 'b k', lh: 16 });
  const eylem = (S, x, y, w, h, yazi, ren, acik, lh = 16) =>
    S.kutu(x, y, w, h, { yazi, yc: 'k', lh, renk: acik ? ren : 'line', dolgu: acik ? ren + '-soft' : 'paper', w: acik ? 2.2 : 1.4 });
  const dal = (S, pts, acik, ren = 'accent') => S.ok(pts, { renk: acik ? ren : 'muted', w: acik ? 3 : 1.4, soluk: !acik });
  const bebek = (S, x, y, col) =>
    S.daire(x, y, 12, { dolgu: 'warn-soft', renk: col, w: 2.4 })
    + `<circle cx="${S.f(x - 4)}" cy="${S.f(y - 2)}" r="1.7" style="fill:${S.renk('ink')}"/><circle cx="${S.f(x + 4)}" cy="${S.f(y - 2)}" r="1.7" style="fill:${S.renk('ink')}"/>`
    + `<path d="M${S.f(x - 5)} ${S.f(y + 4)}Q${S.f(x)} ${S.f(y + 8)} ${S.f(x + 5)} ${S.f(y + 4)}" style="fill:none;stroke:${S.renk('ink')};stroke-width:1.4;stroke-linecap:round"/>`;

  /* ---------- 1) Doğum zaman eşikleri: iki zaman çizelgesi ---------- */
  function serit(S, o) {
    const X = (v) => o.x0 + ((o.x1 - o.x0) * v) / o.max;
    const e = X(o.esik), R = S.renk, v = Math.min(o.deger * o.u, o.max);
    const zon = v <= o.esik ? 'ok' : o.sag;
    let s = `<defs><clipPath id="${o.id}"><rect x="${o.x0}" y="${o.y}" width="${o.x1 - o.x0}" height="${o.h}" rx="9"/></clipPath></defs>`;
    s += `<g style="opacity:${o.soluk ? 0.3 : 1}"><g clip-path="url(#${o.id})">`
      + `<rect x="${o.x0}" y="${o.y}" width="${S.f(e - o.x0)}" height="${o.h}" style="fill:${R('ok-soft')}"/>`
      + `<rect x="${S.f(e)}" y="${o.y}" width="${S.f(o.x1 - e)}" height="${o.h}" style="fill:${R(o.sag + '-soft')}"/></g>`
      + `<rect x="${o.x0}" y="${o.y}" width="${o.x1 - o.x0}" height="${o.h}" rx="9" style="fill:none;stroke:${R('muted')};stroke-width:1.4"/>`;
    s += `<line x1="${S.f(e)}" x2="${S.f(e)}" y1="${o.y - 6}" y2="${o.y + o.h + 6}" style="stroke:${R(o.sag)};stroke-width:2.4;stroke-dasharray:5 3"/>`;
    o.adimlar.forEach((a) => {
      const bold = a === o.esik;
      s += `<line x1="${S.f(X(a))}" x2="${S.f(X(a))}" y1="${o.y + o.h}" y2="${o.y + o.h + 5}" style="stroke:${R('muted')};stroke-width:1.2"/>`
        + S.t(X(a), o.y + o.h + 20, String(a).replace('.', ','), { a: 'middle', c: bold ? 'b k' : 'k m', renk: bold ? o.sag : undefined });
    });
    s += S.t(o.x1, o.y + o.h + 36, 'minuto', { a: 'end', c: 'k m' });
    s += S.cizgi([[X(0) + 4, o.y + o.h / 2], [X(v), o.y + o.h / 2]], { renk: zon, w: 4 });
    s += bebek(S, X(v), o.y + o.h / 2, zon);
    s += S.t(X(v), o.y - 12, S.f(o.deger * Math.min(o.u, 1)).replace('.', ',') + ' min', { a: 'middle', c: 'b k', renk: zon });
    return s + '</g>';
  }

  VIZ.kl18c_secim = (el) => SEKIL.sahne(el, {
    baslik: 'Umbrales de tiempo hasta el parto: inducción–parto e incisión uterina–parto',
    vb: [640, 316],
    vbDar: [360, 440],
    hareket: true,
    secenek: {
      id: 'teknik',
      ad: 'Anestesia',
      liste: [
        { d: 'ga', ad: 'Anestesia general' },
        { d: 'rej', ad: 'Regional (espinal / epidural)' }
      ]
    },
    param: [
      { id: 'ind', ad: 'Inducción → parto', min: 2, max: 20, adim: 1, deger: 8, birim: 'min' },
      { id: 'ins', ad: 'Incisión uterina → parto', min: 0.5, max: 8, adim: 0.5, deger: 2, birim: 'min' }
    ],
    ciz: (S, t, p) => {
      const d = S.dar, ga = p.teknik === 'ga';
      const u = Math.min(1, (t % 7) / 4.5);
      const x0 = d ? 18 : 24, x1 = d ? 342 : 616;
      const A = { S, id: 'kl18c-kA', x0, x1, h: 30, max: 20, esik: 10, adimlar: [0, 5, 10, 15, 20], sag: 'warn', deger: p.ind, u, soluk: !ga };
      const B = { S, id: 'kl18c-kB', x0, x1, h: 30, max: 8, esik: 3, adimlar: [0, 1, 2, 3, 4, 5, 6, 7, 8], sag: 'crit', deger: p.ins, u };
      const aOk = p.ind <= 10, bOk = p.ins <= 3;
      const ya = d ? 62 : 66, yb = d ? 196 : 176;
      let s = S.t(x0, ya - 32, 'Inducción → parto' + (ga ? '' : ' (solo anestesia general)'), { c: 'b' })
        + serit(S, { ...A, y: ya })
        + S.t(x0, yb - 32, 'Incisión uterina → parto (cualquier técnica)', { c: 'b' })
        + serit(S, { ...B, y: yb });
      const av = !ga ? ['No aplicable a la técnica regional', '(solo inducción de AG)'] : aOk ? ['≤10 min: depresión fetal por fármacos', 'suele carecer de relevancia clínica'] : ['>10 min: no se garantiza', 'que sea irrelevante'];
      const bv = bOk ? ['≤3 min: dentro del umbral', 'Apgar y pH conservados'] : ['>3 min: puntuaciones de Apgar', 'y pH más bajos'];
      if (d) {
        s += S.kutu(14, 290, 332, 62, { yazi: av, yc: 'k b', renk: !ga ? 'line' : aOk ? 'ok' : 'warn', dolgu: !ga ? 'paper' : aOk ? 'ok-soft' : 'warn-soft', soluk: !ga })
          + S.kutu(14, 364, 332, 62, { yazi: bv, yc: 'k b', renk: bOk ? 'ok' : 'crit', dolgu: bOk ? 'ok-soft' : 'crit-soft' });
      } else {
        s += S.kutu(24, 244, 290, 58, { yazi: av, yc: 'k b', renk: !ga ? 'line' : aOk ? 'ok' : 'warn', dolgu: !ga ? 'paper' : aOk ? 'ok-soft' : 'warn-soft', soluk: !ga })
          + S.kutu(326, 244, 290, 58, { yazi: bv, yc: 'k b', renk: bOk ? 'ok' : 'crit', dolgu: bOk ? 'ok-soft' : 'crit-soft' });
      }
      return s;
    },
    metin: (p) => {
      const rej = p.teknik === 'rej'
        ? 'En la técnica regional el feto se expone menos a fármacos depresores [[K7 s. 1625]]; el umbral de inducción solo tiene sentido en la anestesia general. '
        : 'En la anestesia general, si el parto se produce en los <code>10 min</code> siguientes a la inducción, la depresión neonatal por fármacos suele carecer de importancia clínica [[K7 s. 1626]]. ';
      return rej + 'Sea cual sea el tipo de anestesia, en los recién nacidos extraídos <code>3 min</code> después de la incisión uterina las puntuaciones de Apgar y el pH son más bajos [[K7 s. 1626]].';
    }
  });

  VIZ.kl18c_lud = (el) => SEKIL.cizim(el, {
    baslik: 'Desplazamiento uterino izquierdo (DUI) y descompresión aortocava en la cesárea',
    giris: 'Toque los puntos numerados para ver cómo la cuña bajo la cadera derecha desplaza el útero hacia la izquierda y libera la compresión vascular [[K7 s. 1626, 1633]].',
    gorunumler: [
      {
        ad: 'Corte axial L3–L4',
        resim: '../img/klinik/18c-lud.webp',
        en: 1024,
        boy: 765,
        noktalar: [
          { x: 180, y: 560, ad: 'Cuña bajo cadera dcha.', metin: 'La cuña colocada bajo la cadera derecha de la paciente inclina el tronco hacia la izquierda y consigue el desplazamiento uterino izquierdo (DUI) [[K7 s. 1626, 1633]].' },
          { x: 429, y: 443, ad: 'Vena cava inferior (descomprimida)', metin: 'En la gestante en decúbito supino el útero se desplaza hacia la izquierda; la cuña bajo la cadera derecha lo consigue [[K7 s. 1626, 1633]]. La fisiología de la compresión de la vena cava se explica en la lección de fisiología materna en el embarazo (esquemático).' },
          { x: 649, y: 511, ad: 'Aorta abdominal', metin: 'La aorta se sitúa delante de la columna y algo a su izquierda (corte esquemático); el útero se desplaza hacia la izquierda para reducir la compresión aortocava [[K7 s. 1626, 1633]].' },
          { x: 610, y: 300, ad: 'Útero gestante desplazado a la izquierda', metin: 'Tras la inyección espinal se mantiene a la paciente en decúbito supino con el útero desplazado a la izquierda y debe administrarse un 40–50% de oxígeno adicional [[K7 s. 1626]].' },
          { x: 520, y: 471, ad: 'Cuerpo vertebral lumbar', metin: 'Los grandes vasos se sitúan delante del cuerpo vertebral lumbar; con la cuña, la pelvis se eleva por el lado derecho (corte esquemático) [[K7 s. 1633]].' },
          { x: 830, y: 675, ad: 'Nivel de la mesa quirúrgica', metin: 'En la anestesia regional, un Trendelenburg leve puede facilitar alcanzar el nivel sensitivo T4; un Trendelenburg excesivo puede alterar el intercambio gaseoso [[K7 s. 1626]].' }
        ]
      }
    ]
  });

  VIZ.kl18c_hava_res = (el) => SEKIL.cizim(el, {
    baslik: 'Posiciones supina plana y en rampa en la gestante obesa',
    giris: 'Compare la relación mentón-cuello del panel superior con la posición que se obtiene en el panel inferior al apoyar los hombros [[K7 s. 1629–1630]].',
    gorunumler: [{
      ad: 'Comparación lateral', resim: '../img/klinik/18c-rampa.webp', en: 1024, boy: 768,
      noktalar: [
        { x: 88, y: 105, ad: 'Cabeza · en plano', metin: 'El decúbito supino plano puede limitar la extensión de la cabeza [[K7 s. 1630]].' },
        { x: 149, y: 196, ad: 'Región atlantooccipital · en plano', metin: 'La extensión de esta articulación de la base del cráneo puede quedar limitada [[K7 s. 1629–1630]].' },
        { x: 256, y: 312, ad: 'Mesa plana bajo hombros', metin: 'En el panel superior no hay soporte adicional que eleve los hombros [[K7 s. 1630]].' },
        { x: 214, y: 177, ad: 'Cuello · en plano', metin: 'El cuello corto es uno de los hallazgos que predicen una intubación difícil [[K7 s. 1629]].' },
        { x: 661, y: 103, ad: 'Abdomen gestante · en plano', metin: 'El contorno abdominal puede verse en ambas posiciones. La variable que se compara es la posición de la cabeza y el cuello [[K7 s. 1629–1630]].' },
        { x: 89, y: 471, ad: 'Cabeza · rampa', metin: 'Al elevar los hombros, la cabeza alcanza la extensión con más facilidad [[K7 s. 1630]].' },
        { x: 150, y: 561, ad: 'Región atlantooccipital · rampa', metin: 'La elevación del mentón muestra la extensión en la base del cráneo [[K7 s. 1630]].' },
        { x: 162, y: 672, ad: 'Apoyo bajo hombros', metin: 'Una sábana doblada eleva los hombros [[K7 s. 1630]].' },
        { x: 218, y: 551, ad: 'Cuello · rampa', metin: 'Con la columna cervical en ligera flexión, la cabeza alcanza la extensión [[K7 s. 1629–1630]].' },
        { x: 661, y: 518, ad: 'Abdomen gestante · rampa', metin: 'No hay soporte a nivel abdominal. La rampa eleva la parte superior del tronco [[K7 s. 1630]].' }
      ]
    }]
  });

  VIZ.kl18c_alg_res = (el) => SEKIL.cizim(el, {
    baslik: 'Carro de vía aérea difícil obstétrica',
    giris: 'Examine los instrumentos que se mantienen disponibles para la vía aérea difícil [[K7 s. 1629–1631]].',
    gorunumler: [{
      ad: 'Equipamiento del carro', resim: '../img/klinik/18c-havayolu-arabasi.webp', en: 1024, boy: 768,
      noktalar: [
        { x: 277, y: 91, ad: 'Videolaringoscopio', metin: 'El laringoscopio con pantalla se mantiene preparado para la intubación difícil [[K7 s. 1629–1630]].' },
        { x: 478, y: 145, ad: 'Laringoscopio de mango corto', metin: 'Las mamas grandes pueden limitar el movimiento de un mango largo. Se dejan preparados el mango corto y distintas palas [[K7 s. 1629]].' },
        { x: 258, y: 254, ad: 'TET 6 mm con fiador', metin: 'Se prepara al menos un tubo endotraqueal de 6 mm de repuesto con el fiador colocado [[K7 s. 1629]].' },
        { x: 484, y: 260, ad: 'Pinza de Magill', metin: 'Ayuda a dirigir el tubo en la intubación nasal [[K7 s. 1629]].' },
        { x: 603, y: 278, ad: 'Mascarilla laríngea (ML)', metin: 'Puede usarse para ventilar si fracasa la intubación [[K7 s. 1631]].' },
        { x: 741, y: 285, ad: 'ML de intubación', metin: 'Esta mascarilla laríngea está diseñada para la intubación [[K7 s. 1629]].' },
        { x: 186, y: 351, ad: 'Fibrobroncoscopio', metin: 'Si se prevé una vía aérea difícil, puede considerarse la intubación con fibrobroncoscopio con la paciente despierta [[K7 s. 1630]].' },
        { x: 460, y: 341, ad: 'Equipo de ventilación jet transtraqueal', metin: 'El equipamiento para vía aérea difícil debe permitir la ventilación jet transtraqueal [[K7 s. 1630]].' },
        { x: 669, y: 367, ad: 'Combitube esofagotraqueal', metin: 'Es un dispositivo de vía aérea que puede mantenerse accesible de inmediato cuando se precise [[K7 s. 1629–1630]].' },
        { x: 630, y: 469, ad: 'Kit de cricotirotomía', metin: 'Si no se logra ventilar, puede ser necesaria una vía aérea quirúrgica [[K7 s. 1631]].' }
      ]
    }]
  });

  /* ---------- 3) Rampa (omuz yükseltme) pozisyonu: yandan görünüm ---------- */
  VIZ.kl18c_hava = (el) => SEKIL.sahne(el, {
    baslik: 'Posición en rampa (elevación de los hombros) en la gestante obesa',
    vb: [640, 270],
    vbDar: [360, 330],
    param: [{ id: 'e', ad: 'Elevación de hombros', min: 0, max: 100, adim: 5, deger: 0, birim: '%' }],
    ciz: (S, t, p) => {
      const d = S.dar, e = p.e / 100, h = 38 * e, ang = 26 * e, f = S.f;
      const cilt = 'warn-soft';
      const govde = [
        // masa
        S.kutu(30, 214, 590, 16, { dolgu: 'chip', renk: 'muted', r: 4 }),
        // omuz altı destek (rampa)
        h > 0.5 ? yol(S, `M204 214L204 ${f(214 - h)}L338 ${f(214 - h)}L374 214Z`, 'basic-soft', 'basic', 2) : '',
        // boyun
        `<path d="M150 184L228 ${f(178 - h)}" style="fill:none;stroke:${S.renk('muted')};stroke-width:33;stroke-linecap:round"/>`,
        `<path d="M150 184L228 ${f(178 - h)}" style="fill:none;stroke:${S.renk(cilt)};stroke-width:29;stroke-linecap:round"/>`,
        // gövde
        yol(S, `M214 ${f(214 - h)}L214 ${f(178 - h)}C214 ${f(160 - h)} 244 ${f(152 - h)} 282 ${f(150 - h * 0.9)}C340 ${f(148 - h * 0.6)} 384 138 440 134C500 132 540 146 580 160C602 168 618 172 626 178L626 214L384 214C364 214 354 ${f(214 - h)} 338 ${f(214 - h)}Z`, 'clin-soft', 'clin', 2),
        // başın başlangıç (düz) konumu, soluk
        e > 0.05 ? `<circle cx="118" cy="176" r="33" style="fill:none;stroke:${S.renk('muted')};stroke-width:1.2;stroke-dasharray:4 4;opacity:.7"/>` : '',
        // baş (atlanto-oksipital eklem etrafında dönüyor)
        `<g transform="rotate(${f(-ang)} 150 184)">`
          + yol(S, 'M108 146Q118 124 128 146Z', cilt, 'muted', 1.6)
          + S.daire(118, 176, 33, { dolgu: cilt, renk: 'muted', w: 1.8 })
          + yol(S, 'M138 192C146 202 160 200 162 188C163 180 154 176 146 180Z', cilt, 'muted', 1.6)
          + `<circle cx="104" cy="170" r="2.4" style="fill:${S.renk('ink')}"/>`
          + `</g>`,
        // atlanto-oksipital eklem işareti
        `<circle cx="150" cy="184" r="6" style="fill:${S.renk('accent')};stroke:${S.renk('paper')};stroke-width:2"/>`
      ].join('');
      const durum = e < 0.2 ? { y: 'A · Supina plana', d: 'crit-soft', r: 'crit' } : e >= 0.6 ? { y: 'B · Rampa', d: 'ok-soft', r: 'ok' } : { y: 'Intermedia', d: 'warn-soft', r: 'warn' };
      const bar = (x, y, w, ad, v, col) =>
        S.t(x, y, ad, { c: 'k b' })
        + `<rect x="${x}" y="${y + 6}" width="${w}" height="10" rx="5" style="fill:${S.renk('paper')};stroke:${S.renk('muted')};stroke-width:1.2"/>`
        + (v > 0.02 ? `<rect x="${x}" y="${y + 6}" width="${f(w * v)}" height="10" rx="5" style="fill:${S.renk(col)}"/>` : '');
      const ext = e >= 0.6 ? 'ok' : 'clin';
      if (d) {
        return `<g transform="translate(0,14) scale(0.5625)">${govde}</g>`
          + S.rozet(180, 172, durum.y, { dolgu: durum.d, renk: durum.r })
          + bar(24, 206, 312, 'Flexión cervical', e, 'clin')
          + bar(24, 252, 312, 'Extensión atlantooccipital', e, ext)
          + S.t(24, 306, 'Círculo pálido: posición de la cabeza en decúbito supino plano', { c: 'k m' });
      }
      return govde
        + S.rozet(110, 30, durum.y, { dolgu: durum.d, renk: durum.r })
        + S.t(150, 258, 'Art. A–O', { a: 'middle', c: 'k m' })
        + S.t(272, 258, 'apoyo bajo hombros', { a: 'middle', c: 'k m' })
        + bar(400, 22, 216, 'Flexión cervical', e, 'clin')
        + bar(400, 66, 216, 'Extensión atlantooccipital', e, ext);
    },
    metin: (p) => (p.e < 20
      ? 'En decúbito supino plano la extensión de la cabeza está limitada y la intubación se dificulta en la gestante obesa de cuello corto [[K7 s. 1630]]. Desplace el control deslizante hacia la derecha para elevar los hombros.'
      : 'Al elevar los hombros, la columna cervical pasa a una ligera flexión, aumenta la extensión en la articulación atlantooccipital y la intubación se facilita [[K7 s. 1630]]. Como las mamas grandes pueden impedir el uso del mango estándar del laringoscopio, se dejan preparados el laringoscopio de mango corto y el videolaringoscopio [[K7 s. 1629–1631]].')
  });

  /* ---------- 4) Başarısız entübasyon algoritması (Şekil 41–3 mantığı) ---------- */
  VIZ.kl18c_alg = (el) => SEKIL.adim(el, {
    baslik: 'Algoritmo obstétrico de intubación fallida',
    vb: [640, 340],
    vbDar: [360, 396],
    oto: false,
    ortak: (S, i) => {
      const d = S.dar;
      const yol0 = i <= 1; // ventilasyon yeterli dalı
      const etk = (x, y, a, ak) => S.t(x, y, a, { c: 'b k', renk: ak ? 'accent' : 'muted', a: 'middle' });
      if (!d) {
        return eylem(S, 150, 6, 340, 44, ['Intubación fallida:', 'presión cricoidea + ventilación con mascarilla o ML'], 'warn', true)
          + dal(S, [ [320, 50], [320, 74] ], true)
          + karar(S, 320, 110, 124, 36, ['¿Ventilación adecuada', 'con mascarilla o ML?'], true)
          + dal(S, [ [196, 110], [165, 110], [165, 158] ], yol0, 'ok') + etk(180, 102, 'Sí', yol0)
          + karar(S, 165, 194, 120, 36, ['¿Hay sufrimiento', 'fetal?'], yol0)
          + dal(S, [ [45, 194], [45, 266] ], i === 0, 'basic') + etk(30, 236, 'No', i === 0)
          + dal(S, [ [285, 194], [285, 266] ], i === 1, 'crit') + etk(300, 236, 'Sí', i === 1)
          + eylem(S, 2, 266, 166, 68, ['Despertar:', 'intubación despierta o', 'anestesia regional'], 'basic', i === 0, 15)
          + eylem(S, 174, 266, 166, 68, ['O2 + sevoflurano,', 'presión cricoidea, parto;', 'Valorar intubar por la ML'], 'crit', i === 1, 15)
          + dal(S, [ [444, 110], [530, 110], [530, 156] ], i === 2, 'crit') + etk(480, 102, 'No', i === 2)
          + eylem(S, 430, 156, 200, 56, ['Rescate no quirúrgico:', 'VJTT · Combitube'], 'warn', i === 2)
          + dal(S, [ [530, 212], [530, 266] ], i === 2, 'crit') + etk(560, 244, 'si falla', i === 2)
          + eylem(S, 430, 266, 200, 68, ['Vía aérea quirúrgica:', 'cricotiroidotomía / traqueostomía', 'extraer al bebé'], 'crit', i === 2, 15);
      }
      return eylem(S, 2, 4, 236, 44, ['Intubación fallida:', 'presión cricoidea + mascarilla/ML'], 'warn', true)
        + dal(S, [ [120, 48], [120, 70] ], true)
        + karar(S, 120, 106, 100, 36, ['¿Vent. adecuada', 'con mascarilla/ML?'], true)
        + dal(S, [ [120, 142], [120, 176] ], yol0, 'ok') + etk(146, 164, 'Sí', yol0)
        + karar(S, 120, 212, 100, 36, ['¿Hay sufrimiento', 'fetal?'], yol0)
        + dal(S, [ [20, 212], [20, 292] ], i === 0, 'basic') + etk(46, 262, 'No', i === 0)
        + dal(S, [ [220, 212], [220, 292] ], i === 1, 'crit') + etk(196, 262, 'Sí', i === 1)
        + eylem(S, 2, 292, 176, 100, ['Despertar:', 'intubación despierta', 'o anestesia', 'regional'], 'basic', i === 0, 15)
        + eylem(S, 184, 292, 174, 100, ['O2 + sevoflurano,', 'presión cricoidea, parto;', 'Valorar', 'intubar por la ML'], 'crit', i === 1, 15)
        + dal(S, [ [220, 106], [258, 106] ], i === 2, 'crit') + etk(240, 94, 'No', i === 2)
        + eylem(S, 258, 72, 100, 68, ['Rescate', 'no quirúrgico:', 'VJTT, Combitube'], 'warn', i === 2, 15)
        + dal(S, [ [308, 140], [308, 176] ], i === 2, 'crit')
        + eylem(S, 258, 176, 100, 84, ['Cricotiroidotomía', 'o traqueostomía,', 'extraer al bebé'], 'crit', i === 2, 15);
    },
    adimlar: [
      { ad: 'Ventilación adecuada, sin sufrimiento fetal', metin: 'Si la ventilación con mascarilla o ML con presión cricoidea es adecuada y no hay sufrimiento fetal, se despierta a la paciente; se intuba a la paciente despierta (con anestesia tópica o regional) o se recurre a la anestesia regional [[K7 s. 1631]].' },
      { ad: 'Ventilación adecuada, con sufrimiento fetal', metin: 'Si la ventilación es adecuada pero hay sufrimiento fetal, se inicia el parto: agente volátil potente con oxígeno (puede ser sevoflurano, el que menos deprime la respiración) y, tras el parto, se añade N2O para reducir el volátil; la Fastrach (ML de intubación) figura entre el equipo que debe estar disponible, y su uso es la recomendación de la figura [[K7 s. 1629–1631]].' },
      { ad: 'Ventilación inadecuada', metin: 'Si tampoco se logra ventilar con mascarilla o ML, se precisa ventilación jet transtraqueal o cricotiroidotomía / traqueostomía inmediata [[K7 s. 1631]]; el Combitube es uno de los dispositivos que deben tenerse a mano [[K7 s. 1630]]. La extracción del bebé es una convención del esquema.' }
    ]
  });

  /* ---------- 5) 10 adımlık GA: anestezi kaydı çizelgesi ---------- */
  const FAZ = [
    { k: '1–3', ad: 'Preparación', o2: '100% O2', vol: 0, vl: '', n2o: 0, nl: '', ilac: ['Cuña DUI', 'Citrato Na'], dr: ['Cuña DUI, citrato Na'] },
    { k: '4–5', ad: 'Inducción', o2: '', vol: 0.5, vl: '', ramp: true, n2o: 0, nl: '', ilac: ['Propofol 2 mg/kg', '(o ketamina 1–2)', 'Succinilcolina 1,5 mg/kg'], dr: ['Propofol 2 mg/kg', 'Succinilcolina 1,5 mg/kg'] },
    { k: '6', ad: 'Hasta el parto', o2: '50% aire', vol: 1, vl: '≤1 CAM', n2o: 0, nl: '', ilac: ['PaCO2 ≥25', 'relajante', 'de acción media'], dr: ['mantener PaCO2 ≥25', 'relajante de acción media'] },
    { k: '6–7', ad: 'Tras el parto', o2: '50% aire', vol: 0.75, vl: '0,75 CAM', n2o: 0.7, nl: '≤70%', ilac: ['Oxitocina 0,3–1 UI', '(1 min) → 5–10 UI/h', '× 4 h'], dr: ['Oxitocina 0,3–1 UI', '→ 5–10 UI/h × 4 h'] },
    { k: '8', ad: 'Atonía', o2: '', vol: 0.75, vl: '0,75 CAM', n2o: 0, nl: '', ilac: ['si no hay atonía', 'se omite'], dr: ['se omite si no hay atonía'], at: ['opioide +', 'metilergometrina', '0,2 mg o', 'PGF2α 0,25 mg'], atd: ['opioide + metilergometrina', '0,2 mg / PGF2α 0,25 mg'] },
    { k: '9–10', ad: 'Despertar', o2: '', vol: 0, vl: '', n2o: 0, nl: '', ilac: ['aspiración', 'reversión completa', 'extubación', 'despierta'], dr: ['aspiración gástrica', 'extubación despierta'] }
  ];
  VIZ.kl18c_rsi = (el) => SEKIL.sahne(el, {
    baslik: 'Anestesia general en la cesárea en 10 pasos: hoja de registro anestésico',
    vb: [640, 326],
    vbDar: [360, 416],
    hareket: true,
    secenek: { id: 'atoni', ad: 'Útero', liste: [{ d: 'yok', ad: 'Contracción normal' }, { d: 'var', ad: 'Atonía (no se contrae)' }] },
    param: [{ id: 'faz', ad: 'Fase', min: 1, max: 6, adim: 1, deger: 1, birim: '/6' }],
    ciz: (S, t, p) => {
      const d = S.dar, a = +p.faz - 1, atoni = p.atoni === 'var', f = S.f, R = S.renk;
      const veri = FAZ.map((z, k) => {
        if (k === 4 && atoni) return { ...z, vol: 0, vl: 'parar', ilac: z.at, dr: z.atd };
        return z;
      });
      const nb = 2 + Math.sin(t * 4) * 0.8;
      if (d) {
        let s = '';
        veri.forEach((z, k) => {
          const y = 6 + k * 67, ak = k === a;
          s += S.kutu(4, y, 352, 61, { dolgu: ak ? 'accent-soft' : 'paper', renk: ak ? 'accent' : 'line', w: ak ? nb : 1.2, r: 8 });
          s += S.t(12, y + 22, 'Paso ' + z.k, { c: 'b k', renk: ak ? 'accent' : undefined }) + S.t(12, y + 42, z.ad, { c: 'k b' });
          const bar = (yy, ad, v, ren) => S.t(124, yy, ad, { c: 'k m' })
            + `<rect x="124" y="${yy + 10}" width="84" height="8" rx="4" style="fill:${R('paper')};stroke:${R('muted')};stroke-width:1"/>`
            + (v > 0 ? `<rect x="124" y="${yy + 10}" width="${f(84 * v)}" height="8" rx="4" style="fill:${R(ren)}"/>` : '');
          s += bar(y + 15, 'Volátil ' + z.vl, z.vol, 'clin') + bar(y + 39, 'N2O ' + z.nl, z.n2o, 'basic');
          s += S.t(222, y + 22, z.dr, { c: 'k', lh: 15 });
        });
        return s;
      }
      const cw = [70, 125, 100, 130, 95, 80], cx = [];
      let acc = 20; cw.forEach((w) => { cx.push(acc); acc += w; });
      let s = `<rect x="${cx[a]}" y="4" width="${cw[a]}" height="312" rx="8" style="fill:${R('accent-soft')};opacity:.55"/>`;
      const lane = (y, h, ad) => S.t(20, y - 6, ad, { c: 'k m' }) + `<rect x="20" y="${y}" width="600" height="${h}" rx="8" style="fill:none;stroke:${R('line')};stroke-width:1.2"/>`;
      s += lane(70, 26, 'Oxígeno') + lane(114, 48, 'Agente volátil') + lane(182, 48, 'Óxido nitroso') + lane(250, 66, 'Fármaco / uterotónico');
      veri.forEach((z, k) => {
        const x = cx[k], w = cw[k], ak = k === a;
        s += S.kutu(x + 2, 6, w - 4, 42, { yazi: ['Paso ' + z.k, z.ad], yc: 'k b', renk: ak ? 'accent' : 'line', dolgu: ak ? 'accent-soft' : 'paper', w: ak ? nb : 1.2, r: 8, lh: 15 });
        if (k) s += `<line x1="${x}" x2="${x}" y1="70" y2="316" style="stroke:${R('line')};stroke-width:1;stroke-dasharray:3 4"/>`;
        if (z.o2) s += S.t(x + w / 2, 87, z.o2, { a: 'middle', c: 'k b', renk: 'ok' });
        if (z.vol > 0) {
          const bh = 28 * z.vol;
          if (z.ramp) s += yol(S, `M${x} 162L${x + w} ${f(162 - 28)}L${x + w} 162Z`, 'clin-soft', 'clin', 1.4, ';stroke-dasharray:4 3');
          else s += `<rect x="${x + 8}" y="${f(162 - bh)}" width="${w - 16}" height="${f(bh)}" rx="4" style="fill:${R('clin-soft')};stroke:${R('clin')};stroke-width:1.6"/>`;
        }
        if (z.vl) s += S.t(x + w / 2, 134, z.vl, { a: 'middle', c: 'k b', renk: z.vl === 'parar' ? 'crit' : 'clin' });
        if (z.n2o > 0) {
          const bh = 28 * z.n2o;
          s += `<rect x="${x + 8}" y="${f(230 - bh)}" width="${w - 16}" height="${f(bh)}" rx="4" style="fill:${R('basic-soft')};stroke:${R('basic')};stroke-width:1.6"/>`;
          s += S.t(x + w / 2, 202, z.nl, { a: 'middle', c: 'k b', renk: 'basic' });
        }
        s += S.t(x + w / 2, 268 - ((z.ilac.length - 1) * 14) / 2 + (z.ilac.length < 3 ? 6 : 0), z.ilac, { a: 'middle', c: 'k' + (k === 4 && atoni ? ' b' : ''), lh: 14, renk: k === 4 && atoni ? 'crit' : undefined });
      });
      return s;
    },
    metin: (p) => {
      const a = +p.faz, atoni = p.atoni === 'var';
      const m = [
        'La paciente está en decúbito supino, con el útero desplazado a la izquierda mediante una cuña bajo la cadera derecha; debe haber recibido 30 mL de citrato sódico 0,3 M 30–45 min antes de la inducción; mientras se conectan los monitores se realiza desnitrogenación con O2 al 100% durante 3–5 min y se cubre el campo quirúrgico [[K7 s. 1629, 1633]].',
        'Cuando los cirujanos están listos, con presión cricoidea se administran propofol 2 mg/kg (ketamina 1–2 mg/kg en la hipovolemia) + succinilcolina 1,5 mg/kg; no se inicia la cirugía sin confirmar la posición del tubo y se evita que la hiperventilación reduzca la PaCO2 a <25 mm Hg [[K7 s. 1633]].',
        'Hasta el nacimiento del bebé se usa aire al 50% en O2 con un agente volátil a un máximo de 1 CAM; se emplea un relajante de acción intermedia (en las pacientes que reciben magnesio el bloqueo puede prolongarse) [[K7 s. 1633]].',
        'Tras el parto se añade N2O hasta un 70% y el volátil baja a 0,75 CAM (conserva la amnesia sin alterar la contracción uterina). En un caso electivo de bajo riesgo se administra en 1 min un bolo lento de 0,3–1 UI de oxitocina, seguido de una infusión de 5–10 UI/h durante 4 h [[K7 s. 1633]].',
        atoni
          ? 'Si el útero no se contrae con facilidad, se administra un opioide y se suspende el agente halogenado; puede añadirse metilergometrina 0,2 mg (en 100 mL de suero fisiológico en 10 min) o 15-metil PGF2α 0,25 mg IM [[K7 s. 1633–1634]].'
          : 'Si el útero se contrae bien, este paso se omite; si no, se administra un opioide, se suspende el halogenado y se añade metilergometrina o 15-metil PGF2α [[K7 s. 1633–1634]]. Para la atonía, seleccione «Atonía» en el cuadro superior.',
        'Antes del despertar se aspira el estómago con una sonda orogástrica; se revierte por completo el bloqueo neuromuscular, se retira la sonda y se extuba a la paciente totalmente despierta [[K7 s. 1634]].'
      ];
      return `<b>Fase ${a}.</b> ${m[a - 1]}`;
    }
  });

  /* ---------- 6) Acil sezaryen karar ağacı ---------- */
  VIZ.kl18c_acil = (el) => SEKIL.adim(el, {
    baslik: 'Cesárea urgente: ¿urgencia real o hay tiempo adicional?',
    vb: [640, 344],
    vbDar: [360, 424],
    oto: false,
    ortak: (S, i) => {
      const d = S.dar;
      const GA = i === 0 || i === 2, RJ = i === 1;
      const etk = (x, y, a, ak) => S.t(x, y, a, { c: 'b k', renk: ak ? 'accent' : 'muted', a: 'middle' });
      if (!d) {
        return eylem(S, 130, 6, 380, 38, ['Cesárea urgente: comunicación inmediata con el obstetra'], 'warn', true)
          + dal(S, [ [320, 44], [320, 62] ], true)
          + karar(S, 320, 98, 132, 36, ['Madre y/o feto', '¿en peligro inmediato?'], true)
          + dal(S, [ [452, 98], [536, 98], [536, 150] ], i === 0, 'crit') + etk(494, 90, 'Sí', i === 0)
          + dal(S, [ [188, 98], [150, 98], [150, 132] ], i !== 0, 'accent') + etk(168, 90, 'No', i !== 0)
          + karar(S, 150, 170, 128, 38, ['¿Hay más tiempo?', 'Verificar FCF en quirófano'], i !== 0)
          + dal(S, [ [150, 208], [150, 252] ], RJ, 'ok') + etk(172, 236, 'Sí', RJ)
          + dal(S, [ [278, 170], [370, 170], [370, 196], [436, 196] ], i === 2, 'crit') + etk(322, 162, 'No', i === 2)
          + eylem(S, 436, 150, 200, 92, ['AG rápida (ISR)', '4 insp. máximas de O2 al 100%', 'ketamina 1 mg/kg (hipovolemia)', 'Videolaringoscopio listo'], 'crit', GA, 16)
          + eylem(S, 2, 252, 300, 86, ['Anestesia regional rápida', 'Epidural: cloroprocaína al 3% o', 'lidocaína al 2% alcalinizada', 'o espinal'], 'ok', RJ, 16)
          + S.kutu(316, 262, 320, 70, { dolgu: 'paper', renk: 'muted', kesik: true, r: 8, yazi: ['Se favorece la regional si hay:', 'vía aérea difícil / alto riesgo de aspiración', 'Puede ser problemática en hipovolemia grave'], yc: 'k', lh: 15 });
      }
      return eylem(S, 10, 4, 340, 44, ['Cesárea urgente:', 'comunicación inmediata con el obstetra'], 'warn', true)
        + dal(S, [ [110, 48], [110, 64] ], true)
        + karar(S, 110, 100, 104, 36, ['¿Peligro', 'inmediato?'], true)
        + dal(S, [ [214, 100], [232, 100] ], i === 0, 'crit') + etk(200, 88, 'Sí', i === 0)
        + eylem(S, 232, 60, 126, 128, ['AG rápida (ISR)', '4 insp. máximas', '100% O2', 'ketamina 1 mg/kg', '(hipovolemia)', 'VL listo'], 'crit', GA, 16)
        + dal(S, [ [110, 136], [110, 170] ], i !== 0, 'accent') + etk(134, 158, 'No', i !== 0)
        + karar(S, 110, 206, 104, 36, ['¿Hay más', 'tiempo?'], i !== 0)
        + dal(S, [ [214, 206], [290, 206], [290, 190] ], i === 2, 'crit') + etk(252, 226, 'No', i === 2)
        + dal(S, [ [110, 242], [110, 276] ], RJ, 'ok') + etk(134, 266, 'Sí', RJ)
        + eylem(S, 4, 276, 352, 58, ['Regional rápida: epidural con cloroprocaína al 3%', 'o lidocaína al 2% alcalinizada; o espinal'], 'ok', RJ, 17)
        + S.kutu(4, 346, 352, 66, { dolgu: 'paper', renk: 'muted', kesik: true, r: 8, yazi: ['Se favorece la regional si hay vía aérea difícil', 'o alto riesgo de aspiración; en hipovolemia grave', 'o hipotensión puede ser problemática'], yc: 'k', lh: 15 });
    },
    adimlar: [
      { ad: 'Urgencia real', metin: 'Si la madre, el feto o ambos corren peligro inmediato (hemorragia masiva, prolapso de cordón, sufrimiento fetal grave) se elige anestesia general: 4 respiraciones máximas con O2 al 100% mientras se conectan los monitores, ketamina 1 mg/kg en lugar de propofol en la paciente hipotensa/hipovolémica; se dejan preparados el videolaringoscopio y el material alternativo de vía aérea [[K7 s. 1634]].' },
      { ad: 'Hay tiempo: regional', metin: 'Si no es imprescindible el parto inmediato y la monitorización en el quirófano indica que hay tiempo adicional, puede ser adecuada la anestesia epidural (cloroprocaína al 3% o lidocaína al 2% alcalinizada) o la espinal; se recomienda considerar la anestesia regional sobre todo si hay una vía aérea difícil o un alto riesgo de aspiración y puede ser problemática en la hipovolemia grave o la hipotensión [[K7 s. 1634–1635]].' },
      { ad: 'No hay tiempo: AG', metin: 'Los patrones de frecuencia cardiaca fetal tienen una tasa alta de falsos positivos; el pH del cuero cabelludo fetal o la pulsioximetría fetal y la monitorización mantenida en el quirófano pueden reducir la anestesia general innecesaria, pero si no hay tiempo adicional se aplica AG rápida [[K7 s. 1634–1635]].' }
    ]
  });
})();
