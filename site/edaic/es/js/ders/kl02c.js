(function () {
  'use strict';
  const VIZ = window.VIZ;
  /* Kl02c şekilleri: 5 GPT Image resmi + 7 çizim
     (laringoskopik görüş, tüp yeri, ASA algoritması, DAS planları, krikotiroidotomi,
     fiberoptik yol seçimi, bronkoskopla ilerleme). Metinler KL02C_SEKILLER'den gelir. */
  const M = (id) => KL02C_SEKILLER[id];
  const ease = (u) => { u = u < 0 ? 0 : u > 1 ? 1 : u; return u * u * (3 - 2 * u); };
  const P = (S, d, o = {}) => `<path d="${d}" style="fill:${S.renk(o.f || 'none')};stroke:${S.renk(o.s || 'ink')};stroke-width:${o.w ?? 1.6};stroke-linejoin:round;stroke-linecap:round${o.op != null ? ';opacity:' + o.op : ''}${o.k ? ';stroke-dasharray:5 4' : ''}"/>`;
  const G = (x, y, ic, o = {}) => `<g transform="translate(${S2(x)} ${S2(y)})${o.r ? ` rotate(${o.r})` : ''}${o.s ? ` scale(${o.s})` : ''}"${o.op != null ? ` style="opacity:${o.op}"` : ''}>${ic}</g>`;
  const S2 = (v) => Math.round(v * 10) / 10;
  const E = (S, x, y, rx, ry, o = {}) => `<ellipse cx="${S2(x)}" cy="${S2(y)}" rx="${S2(rx)}" ry="${S2(ry)}" style="fill:${S.renk(o.f || 'paper')};stroke:${S.renk(o.s || 'ink')};stroke-width:${o.w ?? 1.4}${o.op != null ? ';opacity:' + o.op : ''}"/>`;
  /* kısa etiket çipi (yazı arka planlı) */
  const cip = (S, x, y, s, o = {}) => {
    const w = String(s).length * (S.dar ? 8.7 : 7.4) + 14, h = S.dar ? 24 : 21;
    return `<rect x="${S2(x - w / 2)}" y="${S2(y - h / 2)}" width="${S2(w)}" height="${h}" rx="${h / 2}" style="fill:${S.renk(o.f || 'paper')};stroke:${S.renk(o.s || 'line')};stroke-width:1.1;opacity:${o.op ?? 0.94}"/>` +
      S.t(x, y + (S.dar ? 5.5 : 4.6), s, { a: 'middle', c: 'k b', renk: o.y || 'ink' });
  };
  const kisalt = (pts, u) => {
    if (u >= 1) return pts;
    const out = [pts[0]]; let L = 0; const seg = [];
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
    let s = Math.max(0, u) * L;
    for (let i = 0; i < seg.length; i++) {
      if (s <= seg[i]) { const k = seg[i] ? s / seg[i] : 0; out.push([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k]); return out; }
      out.push(pts[i + 1]); s -= seg[i];
    }
    return out;
  };
  /* tüp: yarı saydam iki kenarlı boru */
  const tup = (S, pts, w, renk = 'basic', op = 1) => S.cizgi(pts, { renk, w }).replace('opacity:1', 'opacity:' + 0.55 * op) + S.cizgi(pts, { renk: renk + '-soft', w: w - 4 }).replace('opacity:1', 'opacity:' + 0.85 * op);

  /* ---------- Resimler (GPT Image) ---------- */
  const noktalar = (id, xy) => M(id).map(([ad, metin], i) => ({ x: xy[i][0], y: xy[i][1], ad, metin }));
  VIZ.kl02c_stile = el => SEKIL.cizim(el, { baslik: 'Tubo endotraqueal con fiador',
    giris: '¿Mediante qué partes comprueba la conexión, la forma y la estanqueidad del tubo? [[K7 s. 599–600]]',
    gorunumler: [{ ad: 'Tubo con fiador', resim: '../img/klinik/02c-stile.webp', en: 1024, boy: 342,
      noktalar: noktalar('stile', [[67,190],[29,126],[876,221],[930,178],[523,103]]) }] });
  VIZ.kl02c_pozisyon = el => SEKIL.cizim(el, { baslik: 'Posición de olfateo',
    giris: 'Localice el soporte de la cabeza y examine por separado la flexión del cuello y la extensión de la cabeza. [[K7 s. 600]]',
    gorunumler: [{ ad: 'Posición de olfateo', resim: '../img/klinik/02c-pozisyon.webp', en: 1024, boy: 525,
      noktalar: noktalar('pozisyon', [[224,364],[455,277],[325,244]]) }] });
  VIZ.kl02c_nazal = el => SEKIL.cizim(el, { baslik: 'Trayecto interno del tubo nasal',
    giris: 'Siga el tubo por debajo del cornete inferior hasta su extremo visible en la orofaringe. [[K7 s. 612]]',
    gorunumler: [{ ad: 'Vía nasal', resim: '../img/klinik/02c-nazal.webp', en: 1024, boy: 683, kirp: [170,85,750,573],
      noktalar: noktalar('nazal', [[343,310],[450,209],[786,591]]) }] });

  VIZ.kl02c_oral_res = el => SEKIL.cizim(el, {
    baslik: 'Posición de la hoja curva en la vallécula',
    giris: 'Avance desde la punta de la hoja hacia la epiglotis y las cuerdas vocales. [[K7 s. 602]]',
    gorunumler: [{ ad: 'Corte sagital', resim: '../img/klinik/02c-laringoskopi.webp', en: 1024, boy: 683,
      noktalar: noktalar('oral_res', [[451,426],[503,404],[551,427],[421,329],[499,202],[664,96],[639,515]]) }]
  });
  VIZ.kl02c_membran_res = el => SEKIL.cizim(el, {
    baslik: 'Membrana cricotiroidea en la cara anterior del cuello',
    giris: 'Localice los cartílagos tiroides y cricoides y seleccione la membrana situada entre ambos. [[K7 s. 568–569]]',
    gorunumler: [{ ad: 'Vista anterior', resim: '../img/klinik/02c-krikotiroid.webp', en: 1024, boy: 1536,
      noktalar: noktalar('membran_res', [[509,547],[510,723],[507,809],[513,1300],[487,1110],[509,352],[511,1465]]) }]
  });

  /* ---------- ortak anatomik parçalar ---------- */
  /* larenks iskeleti önden: (x,y) hyoidin orta noktası */
  function larinksOn(S, x, y, vurgu) {
    let s = P(S, `M${x-58} ${y} Q${x} ${y+12} ${x+58} ${y}`, { s: 'basic', w: 6 });
    s += P(S, `M${x-40} ${y+86} Q${x} ${y+108} ${x+40} ${y+86} L${x+44} ${y+117} Q${x} ${y+126} ${x-44} ${y+117} Z`,
      { f: vurgu ? 'warn-soft' : 'crit-soft', s: vurgu ? 'warn' : 'crit', w: vurgu ? 2.2 : 1.2 });
    s += P(S, `M${x-60} ${y+22} L${x-13} ${y+19} L${x} ${y+36} L${x+13} ${y+19} L${x+60} ${y+22} L${x+50} ${y+80} Q${x} ${y+110} ${x-50} ${y+80} Z`, { f: 'basic-soft', s: 'basic', w: 1.8 });
    s += P(S, `M${x-30} ${y+30} Q${x-16} ${y+60} ${x} ${y+92} M${x+30} ${y+30} Q${x+16} ${y+60} ${x} ${y+92}`, { s: 'basic', w: 1, op: 0.45 });
    s += P(S, `M${x-46} ${y+116} Q${x} ${y+126} ${x+46} ${y+116} L${x+44} ${y+138} Q${x} ${y+150} ${x-44} ${y+138} Z`, { f: 'basic-soft', s: 'basic', w: 1.8 });
    for (let i = 0; i < 5; i++) {
      const yy = y + 156 + i * 19;
      s += P(S, `M${x-38} ${yy} Q${x} ${yy+8} ${x+38} ${yy} L${x+38} ${yy+10} Q${x} ${yy+18} ${x-38} ${yy+10} Z`, { f: 'basic-soft', s: 'basic', w: 1.2, op: 0.9 });
    }
    return s;
  }
  /* laringoskop yandan: orijin = sap–bleyt eklemi; sap yukarı, Macintosh bleyt sağa ve aşağı kıvrılır */
  function laringoskop(S, k = 1) {
    let s = P(S, `M-15 -150 L15 -150 L15 -4 L-15 -4 Z`, { f: 'line', s: 'muted', w: 1.6 });
    for (let i = 0; i < 9; i++) s += P(S, `M-15 ${-140 + i * 14} L15 ${-134 + i * 14}`, { s: 'muted', w: 1, op: 0.45 });
    s += P(S, `M-18 -8 L18 -8 L18 8 L-18 8 Z`, { f: 'muted', s: 'ink', w: 1.2 });
    s += P(S, `M10 -4 C70 -14 125 0 170 48 L160 56 C120 14 66 6 10 8 Z`, { f: 'paper', s: 'muted', w: 1.6 });
    s += P(S, `M18 -5 C70 -16 116 -4 154 34 L148 20 C110 -18 66 -30 18 -20 Z`, { f: 'line', s: 'muted', w: 1.2 });
    s += `<circle cx="150" cy="42" r="${4 * k}" style="fill:${S.renk('warn')}"/>`;
    return s;
  }

  /* ---------- 1) Orotrakeal entübasyon: laringoskopik görüş (Şekil 19–27) ---------- */
  function gorus(S, cx, cy, r, adim, u) {
    let dilX = cx - 82, bleytX = cx, kalk = 34, gor = 1, gOff = 0, tupU = 0;
    if (adim === 0) { const e = ease(u * 1.2); dilX = cx - 82 * e; bleytX = cx + 78 - 78 * e; kalk = 0; gor = 0; }
    if (adim === 1) { const e = ease(u * 1.3 - 0.15); kalk = 34 * e; gor = e; }
    if (adim === 2) { gOff = -44 * (1 - ease(u * 2)); tupU = ease(u * 2 - 1); }
    if (adim === 3) tupU = 1;
    const gx = cx, gy = cy + 46 + gOff, ey = cy - 18 - kalk + (adim === 2 ? gOff * 0.3 : 0);
    const clip = 'kl02c-gorus-clip';
    let s = `<defs><clipPath id="${clip}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath></defs><g clip-path="url(#${clip})">`;
    s += `<circle cx="${cx}" cy="${cy}" r="${r}" style="fill:${S.renk('crit-soft')}"/>`;
    s += E(S, cx, cy + 70, r * 0.62, r * 0.55, { f: 'clin', s: 'crit', op: 0.28 });
    s += E(S, cx, cy + 112, 46, 30, { f: 'ink', s: 'ink', op: 0.55 });
    // glottis
    let g = E(S, gx, gy + 4, 64, 74, { f: 'crit-soft', s: 'crit', w: 1.4 });
    g += P(S, `M${gx-6} ${gy-46} Q${gx-48} ${gy} ${gx-40} ${gy+46} L${gx-30} ${gy+48} Q${gx-34} ${gy} ${gx-4} ${gy-44} Z M${gx+6} ${gy-46} Q${gx+48} ${gy} ${gx+40} ${gy+46} L${gx+30} ${gy+48} Q${gx+34} ${gy} ${gx+4} ${gy-44} Z`, { f: 'clin', s: 'crit', w: 1, op: 0.55 });
    g += P(S, `M${gx} ${gy-48} Q${gx-26} ${gy+6} ${gx-24} ${gy+44} L${gx+24} ${gy+44} Q${gx+26} ${gy+6} ${gx} ${gy-48} Z`, { f: 'ink', s: 'ink', w: 1, op: 0.82 });
    g += P(S, `M${gx-14} ${gy+20} Q${gx} ${gy+15} ${gx+14} ${gy+20} M${gx-17} ${gy+32} Q${gx} ${gy+27} ${gx+17} ${gy+32}`, { s: 'muted', w: 1.4, op: 0.7 });
    g += P(S, `M${gx-1} ${gy-48} L${gx-27} ${gy+44} L${gx-19} ${gy+46} Z M${gx+1} ${gy-48} L${gx+27} ${gy+44} L${gx+19} ${gy+46} Z`, { f: 'paper', s: 'muted', w: 1 });
    g += E(S, gx - 25, gy + 58, 15, 12, { f: 'crit-soft', s: 'crit' }) + E(S, gx + 25, gy + 58, 15, 12, { f: 'crit-soft', s: 'crit' });
    g += E(S, gx - 25, gy + 54, 5, 4, { f: 'paper', s: 'crit', op: 0.8 }) + E(S, gx + 25, gy + 54, 5, 4, { f: 'paper', s: 'crit', op: 0.8 });
    s += `<g style="opacity:${S2(0.15 + 0.85 * gor)}">${g}</g>`;
    // tüp (ses tellerinin arasından geçer)
    if (tupU > 0) {
      const bas = [cx + r + 10, cy - 30], uc = [S.lerp(bas[0], gx, tupU), S.lerp(bas[1], gy + 6, tupU)];
      const ara = [S.lerp(bas[0], uc[0], 0.55), S.lerp(bas[1], uc[1], 0.55) - 14];
      s += tup(S, [bas, ara, uc], 22, 'basic');
      s += E(S, uc[0], uc[1], 9, 7, { f: 'ink', s: 'basic', op: 0.6 });
      if (tupU >= 1) s += P(S, `M${gx-1} ${gy-48} L${gx-27} ${gy+44} M${gx+1} ${gy-48} L${gx+27} ${gy+44}`, { s: 'paper', w: 5 });
    }
    // epiglot ve vallekula
    const h = 22 + (1 - kalk / 34) * 46;
    s += P(S, `M${cx-56} ${ey+2} Q${cx} ${ey-14} ${cx+56} ${ey+2}`, { s: 'ink', w: 7, op: 0.5 });
    s += P(S, `M${cx-50} ${ey+4} Q${cx} ${ey-26} ${cx+50} ${ey+4} L${cx+36} ${ey+h*0.62} Q${cx} ${ey+h} ${cx-36} ${ey+h*0.62} Z`, { f: 'warn-soft', s: 'warn', w: 1.8 });
    // dil
    s += P(S, `M${dilX-120} ${cy-r-10} L${dilX+110} ${cy-r-10} Q${dilX+130} ${cy-70} ${dilX+70} ${cy-34} Q${dilX} ${cy-6} ${dilX-70} ${cy-34} Q${dilX-130} ${cy-70} ${dilX-120} ${cy-r-10} Z`, { f: 'crit-soft', s: 'crit', w: 2 });
    s += P(S, `M${dilX} ${cy-r} Q${dilX+4} ${cy-70} ${dilX} ${cy-28}`, { s: 'crit', w: 1.2, op: 0.6 });
    // bleyt
    const ucY = adim === 0 ? cy - 36 : ey - 6;
    s += P(S, `M${bleytX-19} ${cy-r-8} L${bleytX+19} ${cy-r-8} L${bleytX+14} ${ucY} Q${bleytX} ${ucY+7} ${bleytX-14} ${ucY} Z`, { f: 'line', s: 'muted', w: 1.6 });
    s += P(S, `M${bleytX-19} ${cy-r-8} L${bleytX-14} ${ucY}`, { s: 'muted', w: 6, op: 0.75 });
    s += `<circle cx="${bleytX + 4}" cy="${ucY - 12}" r="5" style="fill:${S.renk('warn')};opacity:.9"/>`;
    s += '</g>' + `<circle cx="${cx}" cy="${cy}" r="${r}" style="fill:none;stroke:${S.renk('ink')};stroke-width:3"/>`;
    // etiketler
    const L = [];
    if (adim === 0) L.push([dilX - 40, cy - 70, 'Lengua'], [bleytX + 10, cy - 100, 'Hoja']);
    if (adim === 1) { L.push([cx, ey - 22, 'Vallécula'], [cx, ey + 14, 'Epiglotis']); if (gor > 0.6) L.push([gx + 72, gy + 4, 'Cuerdas vocales']); }
    if (adim === 2) L.push([gx + 74, gy - 8, 'Cuerdas vocales'], [gx - 52, gy + 82, 'Aritenoides']);
    if (adim === 3) L.push([gx - 80, gy - 6, 'Cuerdas vocales'], [cx + 70, cy - 50, 'Tubo']);
    s += L.map(([x, y, a]) => cip(S, x, y, a)).join('');
    s += S.t(cx, cy + r + 22, 'Vista del operador · arriba = anterior', { a: 'middle', c: 'k m' });
    return s;
  }
  function oralSag(S, adim, u) {
    let s = '';
    if (adim <= 1) {
      s += G(70, 170, laringoskop(S), { r: 37, s: 0.8 });
      s += cip(S, 186, 74, 'Mano izq.', { s: 'clin' });
      if (adim === 0) {
        s += S.t(150, 300, ['La hoja entra por la dcha.,', 'la pestaña desvía la lengua a la izq.'], { a: 'middle', c: 'k' });
      } else {
        const e = ease(u * 1.4);
        s += S.ok([ [106, 130], [106 + 80 * e * 0.6, 130 - 80 * e * 0.8 - 6] ], { renk: 'accent', w: 3.2 });
        s += P(S, `M${40} ${120} L${232} ${264}`, { s: 'muted', w: 1.4, k: true });
        s += S.t(236, 262, 'mandíbula', { c: 'k m' });
        s += S.t(150, 30, ['Mango hacia arriba y lejos', 'del paciente, perpendicular a la mandíbula'], { a: 'middle', c: 'k b', renk: 'accent' });
        s += S.t(150, 300, ['Hoja curva: punta en la vallécula', 'Hoja recta: levanta la epiglotis'], { a: 'middle', c: 'k' });
      }
    } else if (adim === 2) {
      s += larinksOn(S, 150, 40, false);
      const e = ease(u * 2);
      s += `<circle cx="150" cy="96" r="${S2(12 + 4 * e)}" style="fill:${S.renk('accent-soft')};stroke:${S.renk('accent')};stroke-width:2"/>` + P(S, 'M143 89 L157 103 M157 89 L143 103', { s: 'accent', w: 2 });
      s += S.ok([ [226, 110], [226, 60] ], { renk: 'accent', w: 2.6 }) + S.ok([ [84, 140], [36, 140] ], { renk: 'accent', w: 2.6 });
      s += S.t(150, 14, 'BURP: presión laríngea externa', { a: 'middle', c: 'k b' });
      s += cip(S, 150, 310, 'Atrás · Arriba · Derecha', { s: 'accent', f: 'accent-soft' });
      s += S.t(238, 92, 'Arriba', { c: 'k' }) + S.t(30, 166, ['Derecha', 'del paciente'], { c: 'k' }) + cip(S, 150, 124, 'Atrás');
    } else {
      const k = ease(u * 1.3);
      s += P(S, 'M100 20 L118 96 L118 256 M200 20 L182 96 L182 256', { s: 'crit', w: 2.4 });
      s += P(S, 'M118 92 L142 104 L118 110 Z M182 92 L158 104 L182 110 Z', { f: 'paper', s: 'muted', w: 1.2 });
      for (let i = 0; i < 5; i++) s += P(S, `M118 ${140 + i * 26} Q150 ${148 + i * 26} 182 ${140 + i * 26}`, { s: 'basic', w: 1.2, op: 0.5 });
      s += tup(S, [ [150, 0], [150, 238] ], 22, 'basic');
      s += E(S, 150, 196, 13 + 18 * k, 20, { f: 'basic-soft', s: 'basic', w: 1.6, op: 0.9 });
      s += S.t(196, 104, 'Cuerdas vocales', { c: 'k' });
      s += S.t(150, 282, ['Balón bajo la laringe,', 'en la tráquea sup.'], { a: 'middle', c: 'k b' });
      s += S.t(64, 196, ['Aire mínimo hasta', 'que cese la fuga'], { a: 'middle', c: 'k', renk: 'crit' });
    }
    return s;
  }
  VIZ.kl02c_oral = el => SEKIL.adim(el, {
    baslik: 'Vista laringoscópica con hoja Macintosh', vb: [640, 350], vbDar: [360, 690], hareket: true, oto: false,
    adimlar: M('oral').map(([ad, metin], i) => ({ ad, metin, ciz: (S, t) => {
      const u = Math.min(1, t / 3);
      return S.dar ? G(0, 4, gorus(S, 180, 160, 140, i, u)) + G(30, 344, oralSag(S, i, u))
        : G(0, 4, gorus(S, 170, 162, 142, i, u)) + G(338, 16, oralSag(S, i, u));
    } }))
  });

  /* ---------- 2) Tüp yeri: hava yolu kesiti + kapnogram + tepe basıncı (Şekil 19–28) ---------- */
  const DURUM = [
    { yol: [ [130, 2], [130, 222] ], kaf: [130, 168], co2: 1, pik: 0.42 },
    { yol: [ [130, 2], [132, 80], [182, 150], [184, 300] ], kaf: [184, 214], co2: 0, pik: 0.42 },
    { yol: [ [130, 2], [130, 238], [92, 300] ], kaf: [130, 190], co2: 1, pik: 0.86 },
    { yol: [ [130, 2], [130, 150] ], kaf: [130, 70], co2: 1, pik: 0.42 }
  ];
  function havaYolu(S, d, t) {
    let s = P(S, 'M160 96 L202 96 L206 360 L164 360 Z', { f: 'warn-soft', s: 'warn', w: 1.2, k: true, op: 0.75 });
    s += P(S, 'M104 108 L104 252 Q99 268 66 334 L86 344 Q114 288 130 266 Q146 288 206 330 L222 314 Q166 266 156 252 L156 108 Z', { f: 'basic-soft', s: 'basic', w: 2 });
    for (let i = 0; i < 8; i++) s += P(S, `M104 ${120 + i * 17} Q130 ${127 + i * 17} 156 ${120 + i * 17}`, { s: 'basic', w: 1, op: 0.45 });
    s += P(S, 'M76 20 L118 18 L130 32 L142 18 L184 20 L176 74 Q130 98 84 74 Z', { f: 'basic-soft', s: 'basic', w: 1.8 });
    s += P(S, 'M96 90 Q130 98 164 90 L162 108 Q130 118 98 108 Z', { f: d.kaf[1] < 112 ? 'warn-soft' : 'basic-soft', s: d.kaf[1] < 112 ? 'warn' : 'basic', w: 1.8 });
    s += P(S, 'M58 100 L210 100', { s: 'muted', w: 1, k: true, op: 0.7 });
    s += tup(S, d.yol, 20, 'clin');
    s += E(S, d.kaf[0], d.kaf[1], 25, 11, { f: 'clin-soft', s: 'clin', w: 1.6, op: 0.85 });
    if (d.co2) s += S.akis([d.yol[d.yol.length - 1], [130, 140], [130, 0]], t, { renk: 'muted', n: 5, hiz: 0.35, r: 3.6 });
    s += S.t(214, 104, 'Cricoides', { c: 'k m' }) + S.t(212, 40, 'Tiroides', { c: 'k m' });
    s += S.t(208, 352, 'Esófago', { c: 'k', renk: 'warn', a: 'end' }) + S.t(130, 296, 'Carina', { a: 'middle', c: 'k m' });
    return s;
  }
  const co2 = (tt) => { const f = ((tt % 3) + 3) % 3 / 3; if (f < 0.42) return 0.02; if (f < 0.5) return (f - 0.42) / 0.08; if (f < 0.9) return 1 + (f - 0.5) * 0.18; if (f < 0.96) return 1.07 * (1 - (f - 0.9) / 0.06); return 0.02; };
  function izler(S, d, t, w) {
    let s = '';
    const x0 = 10, y0 = 30, h = 92;
    s += S.t(x0, y0 - 10, 'Capnograma (ETCO₂)', { c: 'k b' });
    s += P(S, `M${x0} ${y0} L${x0} ${y0+h} L${x0+w} ${y0+h}`, { s: 'muted', w: 1.2 });
    const pts = [];
    for (let i = 0; i <= 120; i++) { const x = x0 + (w * i) / 120; const tt = t - ((120 - i) / 120) * 9; pts.push([x, y0 + h - 4 - d.co2 * co2(tt) * (h - 22)]); }
    s += S.cizgi(pts, { renk: d.co2 ? 'accent' : 'crit', w: 2.6 });
    s += S.t(x0 + w, y0 + h + 18, 'tiempo', { a: 'end', c: 'k m' });
    if (!d.co2) s += cip(S, x0 + w / 2, y0 + h / 2, 'Línea plana', { s: 'crit', y: 'crit' });
    const by = y0 + h + 64;
    s += S.t(x0, by - 12, 'Presión inspiratoria máxima', { c: 'k b' });
    s += `<rect x="${x0}" y="${by}" width="${w}" height="16" rx="8" style="fill:${S.renk('ok-soft')};stroke:${S.renk('line')}"/>`;
    s += `<rect x="${x0}" y="${by}" width="${S2(w * d.pik)}" height="16" rx="8" style="fill:${S.renk(d.pik > 0.6 ? 'warn' : 'ok')}"/>`;
    s += P(S, `M${x0 + w * 0.42} ${by - 5} L${x0 + w * 0.42} ${by + 21}`, { s: 'ink', w: 1.4, k: true });
    s += S.t(x0 + w * 0.42, by + 38, 'nivel previo', { a: 'middle', c: 'k m' });
    if (d.pik > 0.6) s += cip(S, x0 + w * 0.86, by - 16, 'Aumentó', { s: 'warn', f: 'warn-soft' });
    return s;
  }
  VIZ.kl02c_kontrol = el => SEKIL.sahne(el, {
    baslik: 'Posición del tubo, capnograma y presión máxima', vb: [640, 370], vbDar: [360, 610], hareket: true, sure: 9,
    secenek: { id: 'durum', ad: 'Hallazgo', liste: M('kontrol').map(([ad], i) => ({ d: String(i), ad })) },
    ciz: (S, t, p) => {
      const d = DURUM[+p.durum];
      return S.dar ? G(50, 6, havaYolu(S, d, t)) + G(0, 372, izler(S, d, t, 330))
        : G(10, 6, havaYolu(S, d, t)) + G(290, 50, izler(S, d, t, 330));
    },
    metin: p => M('kontrol')[+p.durum][1]
  });

  /* ---------- 3) ASA zor hava yolu algoritması (Şekil 19–29) ---------- */
  function akisCiz(S, dugum, kenar, aktif) {
    let s = '';
    for (const [a, b, pts, yazi, kesik] of kenar) {
      const on = aktif.includes(a) && aktif.includes(b);
      s += S.ok(pts, { renk: on ? 'accent' : 'muted', w: on ? 2.8 : 1.4, soluk: !on, kesik });
      if (yazi) { const m = pts[1] || pts[0]; s += S.t(yazi[0], yazi[1], yazi[2], { c: 'k b', renk: on ? 'accent' : 'muted', a: yazi[3] }); }
    }
    for (const [id, tur, x, y, w, h, yazi, renk] of dugum) {
      const on = aktif.includes(id), op = on ? 1 : 0.42, rk = on ? (renk || 'accent') : 'muted';
      if (tur === 'k') {
        s += `<g style="opacity:${op}">` + S.kutu(x - w / 2, y - h / 2, w, h, { renk: rk, dolgu: on ? rk + '-soft' : 'paper', w: on ? 2 : 1.4 }) +
          S.t(x, y + 5 - ((yazi.length - 1) * (S.dar ? 18 : 15)) / 2, yazi, { a: 'middle', c: 'k b', lh: S.dar ? 18 : 15 }) + '</g>';
      } else {
        s += `<g style="opacity:${op}">` + P(S, `M${x} ${y-h/2} L${x+w/2} ${y} L${x} ${y+h/2} L${x-w/2} ${y} Z`, { f: on ? 'accent-soft' : 'paper', s: rk, w: on ? 2 : 1.4 }) +
          S.t(x, y + 5 - ((yazi.length - 1) * (S.dar ? 18 : 15)) / 2, yazi, { a: 'middle', c: 'k b', lh: S.dar ? 18 : 15 }) + '</g>';
      }
    }
    return s;
  }
  function asaSema(S) {
    if (!S.dar) return {
      d: [
        ['u1', 'k', 100, 40, 170, 44, ['Intubación con', 'paciente despierto']],
        ['u2', 'd', 100, 136, 150, 74, ['¿Tuvo', 'éxito?']],
        ['u3', 'k', 100, 252, 184, 84, ['Cancelar, otra', 'anestesia o', 'acceso invasivo'], 'warn'],
        ['i1', 'k', 350, 40, 220, 44, ['Tras la inducción,', 'intubación fallida']],
        ['i2', 'd', 350, 130, 160, 74, ['¿Basta la', 'mascarilla?']],
        ['i3', 'd', 350, 248, 160, 74, ['¿Basta el', 'DSG?']],
        ['n1', 'k', 560, 130, 136, 84, ['Vía no urgente:', 'otra técnica', 'paciente despierto'], 'ok'],
        ['a1', 'k', 350, 352, 236, 44, ['Vía urgente: ayuda, DSG'], 'crit'],
        ['a2', 'k', 350, 412, 236, 40, ['Acceso invasivo urgente'], 'crit']
      ],
      k: [
        ['u1', 'u2', [ [100, 62], [100, 97] ]], ['u2', 'u3', [ [100, 173], [100, 208] ], [108, 196, 'No']],
        ['i1', 'i2', [ [350, 62], [350, 91] ]], ['i2', 'n1', [ [430, 130], [490, 130] ], [460, 120, 'Sí', 'middle']],
        ['i2', 'i3', [ [350, 167], [350, 209] ], [358, 194, 'No']], ['i3', 'n1', [ [430, 248], [560, 248], [560, 174] ], [494, 240, 'Sí', 'middle']],
        ['i3', 'a1', [ [350, 285], [350, 328] ], [358, 312, 'No']], ['a1', 'a2', [ [350, 374], [350, 390] ]],
        ['n1', 'a1', [ [612, 172], [612, 352], [470, 352] ], [606, 300, 'si ya no basta', 'end'], true]
      ] };
    return {
      d: [
        ['u1', 'k', 90, 34, 150, 52, ['Intubación con', 'paciente despierto']],
        ['u2', 'd', 90, 128, 150, 80, ['¿Tuvo', 'éxito?']],
        ['u3', 'k', 282, 128, 150, 106, ['Cancelar, otra', 'anestesia o', 'acceso', 'invasivo'], 'warn'],
        ['i1', 'k', 180, 236, 330, 52, ['Tras la inducción,', 'intubación fallida']],
        ['i2', 'd', 96, 340, 160, 84, ['¿Basta la', 'mascarilla?']],
        ['i3', 'd', 96, 470, 160, 84, ['¿Basta el', 'DSG?']],
        ['n1', 'k', 278, 340, 146, 110, ['Vía no urgente:', 'otra técnica', 'paciente despierto'], 'ok'],
        ['a1', 'k', 180, 576, 330, 50, ['Vía urgente: ayuda, DSG'], 'crit'],
        ['a2', 'k', 180, 640, 330, 46, ['Acceso invasivo urgente'], 'crit']
      ],
      k: [
        ['u1', 'u2', [ [90, 60], [90, 88] ]], ['u2', 'u3', [ [165, 128], [205, 128] ], [184, 118, 'No', 'middle']],
        ['i1', 'i2', [ [96, 262], [96, 298] ]], ['i2', 'n1', [ [176, 340], [205, 340] ], [190, 328, 'Sí', 'middle']],
        ['i2', 'i3', [ [96, 382], [96, 428] ], [104, 412, 'No']], ['i3', 'n1', [ [176, 470], [278, 470], [278, 395] ], [228, 462, 'Sí', 'middle']],
        ['i3', 'a1', [ [96, 512], [96, 551] ], [104, 540, 'No']], ['a1', 'a2', [ [180, 601], [180, 617] ]],
        ['n1', 'a1', [ [344, 395], [344, 576], [345, 576] ], [338, 520, 'yetersizse', 'end'], true]
      ] };
  }
  const ASA_YOL = [['u1', 'u2', 'u3'], ['i1', 'i2', 'n1'], ['i1', 'i2', 'i3', 'n1'], ['i1', 'i2', 'i3', 'a1', 'a2']];
  VIZ.kl02c_asa = el => SEKIL.sahne(el, {
    baslik: 'Algoritmo de la ASA para la vía aérea difícil', vb: [640, 440], vbDar: [360, 676],
    secenek: { id: 'durum', ad: 'Situación', liste: M('asa').map(([ad], i) => ({ d: String(i), ad })) },
    ciz: (S, t, p) => { const A = asaSema(S); return akisCiz(S, A.d, A.k, ASA_YOL[+p.durum]); },
    metin: p => M('asa')[+p.durum][1]
  });

  /* ---------- 4) DAS 2015 planları (Şekil 19–30A/B) ---------- */
  const ikon = {
    A: (S) => G(0, 0, laringoskop(S), { r: 37, s: 0.24 }),
    B: (S) => P(S, 'M4 -16 C18 -30 40 -18 34 0 C30 14 6 14 2 0 C0 -6 2 -12 4 -16 Z', { f: 'basic-soft', s: 'basic', w: 1.6 }) +
      P(S, 'M10 -6 C14 -12 26 -12 28 -4 C28 4 14 6 10 -2 Z', { f: 'paper', s: 'basic', w: 1 }) + P(S, 'M30 -12 C40 -22 46 -30 44 -44', { s: 'basic', w: 7, op: 0.6 }),
    C: (S) => P(S, 'M2 12 C4 -6 14 -26 22 -30 C30 -26 40 -6 42 12 C30 18 14 18 2 12 Z', { f: 'basic-soft', s: 'basic', w: 1.6 }) +
      P(S, 'M2 12 C14 20 30 20 42 12', { s: 'basic', w: 4, op: 0.6 }) + P(S, 'M14 -28 L30 -28 L30 -38 L14 -38 Z', { f: 'line', s: 'muted', w: 1.2 }),
    D: (S) => P(S, 'M-6 8 L26 -2 L28 4 L-4 14 Z', { f: 'line', s: 'muted', w: 1.4 }) + P(S, 'M26 -2 L44 -10 Q52 -8 46 0 L28 4 Z', { f: 'paper', s: 'ink', w: 1.4 })
  };
  function dasCiz(S, aktif, t) {
    const dar = S.dar, X = dar ? { rozet: 34, ikon: 62, yazi: 106, karar: 100, sonX: 184, sonW: 168 } : { rozet: 74, ikon: 106, yazi: 168, karar: 412, sonX: 500, sonW: 136 };
    const satir = dar ? 168 : 104, y0 = dar ? 30 : 34, lh = dar ? 18 : 15;
    const P4 = [
      { h: 'A', y: ['Mascarilla y laringoscopia', 'máx. 3 + 1 intentos'], son: ['Confirmar con', 'capnografía'], hayir: 'Intubación fallida' },
      { h: 'B', y: ['DSG de 2.ª generación', 'máx. 3 intentos'], son: ['PARE, PIENSE:', 'despertar · intubar', 'vía DSG · continuar', '· vía aérea quirúrgica'], hayir: 'DSG fallido' },
      { h: 'C', y: ['Último intento con mascarilla', 'dos personas, ayudas'], son: ['Despertar', 'al paciente'], hayir: 'Declarar NINO' },
      { h: 'D', y: ['Acceso frontal del cuello', 'cricotirotomía con bisturí'], son: null }
    ];
    let s = `<rect x="${dar ? 6 : 16}" y="14" width="${dar ? 10 : 16}" height="${S2(y0 + 3 * satir + 30)}" rx="6" style="fill:${S.renk('ok-soft')};stroke:${S.renk('ok')};stroke-width:1"/>`;
    s += S.akis([ [dar ? 11 : 24, 18], [dar ? 11 : 24, y0 + 3 * satir + 40] ], t, { renk: 'ok', n: 7, hiz: 0.12, r: dar ? 3 : 4 });
    if (!dar) s += `<text transform="translate(44 ${y0 + 1.5 * satir + 40}) rotate(-90)" text-anchor="middle" class="sk-t sk-k sk-b" style="fill:${S.renk('ok')}">Mantener la oxigenación</text>`;
    P4.forEach((p, i) => {
      const y = y0 + i * satir, on = i === aktif, op = on ? 1 : 0.45, rk = on ? 'accent' : 'muted';
      let g = `<circle cx="${X.rozet}" cy="${y + 16}" r="${on ? 20 + 2 * Math.sin(t * 4) : 19}" style="fill:${S.renk(on ? 'accent' : 'paper')};stroke:${S.renk(rk)};stroke-width:2"/>`;
      g += S.t(X.rozet, y + 22, p.h, { a: 'middle', c: 'b', renk: on ? 'paper' : 'ink' });
      g += G(X.ikon, y + 22, ikon[p.h](S), { s: dar ? 0.9 : 1 });
      g += S.t(X.yazi, y + 12, p.y, { c: 'k b', lh });
      if (p.son) {
        const ky = dar ? y + 82 : y + 16, kw = dar ? 44 : 46;
        g += P(S, `M${X.karar} ${ky-28} L${X.karar+kw} ${ky} L${X.karar} ${ky+28} L${X.karar-kw} ${ky} Z`, { f: on ? 'accent-soft' : 'paper', s: rk, w: 1.8 });
        g += S.t(X.karar, ky + 5, '¿Éxito?', { a: 'middle', c: 'k b' });
        if (!dar) g += S.ok([ [X.yazi + 175, y + 16], [X.karar - kw - 2, ky] ], { renk: rk, w: 1.6 });
        else g += S.ok([ [X.karar, y + 44], [X.karar, ky - 30] ], { renk: rk, w: 1.6 });
        const sh = p.son.length * lh + 14, sy = dar ? ky - sh / 2 : Math.max(4, ky - sh / 2);
        g += S.ok([ [X.karar + kw, ky], [X.sonX - 2, ky] ], { renk: on ? 'ok' : 'muted', w: 1.8 }) + S.t((X.karar + kw + X.sonX) / 2, ky - 7, 'Sí', { a: 'middle', c: 'k', renk: 'ok' });
        g += S.kutu(X.sonX, sy, X.sonW, sh, { renk: on ? 'ok' : 'line', dolgu: on ? 'ok-soft' : 'paper' }) + S.t(X.sonX + X.sonW / 2, sy + lh + 2, p.son, { a: 'middle', c: 'k b', lh });
        const ny = y0 + (i + 1) * satir - 4;
        g += S.ok([ [X.karar, ky + 28], [X.karar, ny - 10], [X.rozet, ny - 10], [X.rozet, ny - 2] ], { renk: on ? 'crit' : 'muted', w: 1.8 });
        g += S.t(dar ? X.karar + 8 : X.karar - 8, ny - 16, 'No · ' + p.hayir, { a: dar ? 'start' : 'end', c: 'k b', renk: on ? 'crit' : 'muted' });
      } else {
        if (!dar) g += S.ok([ [X.yazi + 190, y + 16], [X.yazi + 230, y + 16] ], { renk: rk, w: 1.8 });
        const bx = dar ? X.yazi : X.yazi + 236, by = dar ? y + 40 : y, bw = dar ? 240 : 180;
        g += S.kutu(bx, by, bw, 34, { renk: on ? 'crit' : 'line', dolgu: on ? 'crit-soft' : 'paper' }) + S.t(bx + bw / 2, by + 22, 'Bisturí · bujía · tubo', { a: 'middle', c: 'k b' });
      }
      s += `<g style="opacity:${op}">${g}</g>`;
    });
    return s;
  }
  VIZ.kl02c_das = el => SEKIL.adim(el, {
    baslik: 'DAS 2015: intubación difícil imprevista', vb: [640, 400], vbDar: [360, 624], hareket: true, oto: false,
    adimlar: M('das').map(([ad, metin], i) => ({ ad, metin, ciz: (S, t) => dasCiz(S, i, t) }))
  });

  /* ---------- 5) Plan D: bistüri–buji–tüp krikotiroidotomi ---------- */
  function sagittal(S, vurgu) {
    let s = P(S, 'M30 0 C22 80 16 160 24 240 C28 300 36 330 40 360', { s: 'warn', w: 2.2 });
    s += P(S, 'M30 0 C22 80 16 160 24 240 C28 300 36 330 40 360 L66 360 L62 0 Z', { f: 'warn-soft', s: 'none', w: 0, op: 0.55 });
    s += P(S, 'M70 18 C60 60 56 100 62 140 L76 140 C70 100 72 60 82 20 Z', { f: 'basic-soft', s: 'basic', w: 1.8 });
    s += P(S, 'M66 142 L64 170', { s: vurgu ? 'warn' : 'clin', w: vurgu ? 5 : 3 });
    s += P(S, 'M80 170 Q125 150 170 122 L172 200 Q125 202 82 196 Z', { f: 'basic-soft', s: 'none', op: 0.35 });
    s += P(S, 'M60 172 L80 170 L82 196 L62 198 Z', { f: 'basic-soft', s: 'basic', w: 1.8 });
    s += P(S, 'M168 118 L192 116 L196 200 L172 202 Z', { f: 'basic-soft', s: 'basic', w: 1.8 });
    for (let i = 0; i < 6; i++) s += `<rect x="64" y="${212 + i * 24}" width="18" height="14" rx="6" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:1.4"/>`;
    s += P(S, 'M176 0 C174 40 172 80 170 118 M184 204 L184 360', { s: 'crit', w: 2 });
    s += P(S, 'M196 204 L226 204 L226 360 L196 360 Z', { f: 'crit-soft', s: 'crit', w: 1.2, op: 0.8 });
    s += S.t(130, 300, 'Tráquea', { a: 'middle', c: 'k m' }) + S.t(230, 300, ['Eso-', 'fagus'], { c: 'k m' });
    s += S.t(90, 112, 'Tiroides', { c: 'k m' }) + S.t(200, 160, 'Cricoides', { c: 'k m' });
    return s;
  }
  const BUJI = [ [-110, 112], [10, 150], [86, 160], [116, 196], [124, 260], [128, 340] ];
  function bisturi(S, aci) {
    const k = Math.max(0.12, aci);
    return P(S, 'M-120 146 L32 146 L32 158 L-120 158 Z', { f: 'line', s: 'muted', w: 1.4 }) +
      `<g transform="translate(32 152) scale(1 ${S2(k)}) translate(-32 -152)">${P(S, 'M30 144 L96 150 Q74 168 30 166 Z', { f: 'paper', s: 'ink', w: 1.4 })}</g>`;
  }
  function membranSag(S, i, u) {
    let s = '';
    if (i === 0) {
      s += S.t(170, 24, 'Material necesario', { a: 'middle', c: 'b' });
      s += G(150, -70, bisturi(S, 1), { s: 0.9 }) + cip(S, 170, 108, 'Bisturí n.º 10');
      s += S.cizgi([ [20, 150], [290, 150], [310, 140] ], { renk: 'warn', w: 5 }) + cip(S, 170, 176, 'Bujía (punta curva)');
      s += tup(S, [ [20, 224], [300, 224] ], 20, 'basic') + E(S, 262, 224, 18, 15, { f: 'basic-soft', s: 'basic', op: 0.9 });
      s += P(S, 'M22 212 L36 212 L36 236 L22 236 Z', { f: 'line', s: 'muted' }) + cip(S, 170, 256, 'Tubo de 6 mm con balón');
      s += S.t(170, 300, ['Mantener O₂ al 100% por vía aérea superior,', 'bloqueo neuromuscular,', 'cuello en extensión'], { a: 'middle', c: 'k', lh: S.dar ? 18 : 15 });
      return s;
    }
    let g = sagittal(S, i === 2);
    if (i === 1) {
      const e = ease(u * 1.3);
      g += P(S, `M27 250 L${S2(27 - 6 * e)} ${S2(250 - 160 * e)}`, { s: 'crit', w: 3.6 });
      g += S.ok([ [8, 250], [4, 110] ], { renk: 'crit', w: 1.4 }) + S.t(-2, 190, ['de caudal', 'a craneal'], { a: 'end', c: 'k', renk: 'crit' });
      s += G(90, 0, g) + cip(S, 262, 20, 'Incisión vertical de 8–10 cm', { s: 'crit', y: 'crit' }) + cip(S, 262, 48, 'Disección roma', { s: 'muted' }) + cip(S, 262, 76, 'Identificar y fijar la laringe', { s: 'muted' });
      return s;
    }
    if (i === 2) {
      const a = ease(u / 0.3), r = ease((u - 0.3) / 0.2), b = ease((u - 0.5) / 0.5);
      g += G((1 - a) * -60, 0, bisturi(S, r));
      if (b > 0) g += S.cizgi(kisalt(BUJI, b), { renk: 'warn', w: 5 });
      s += G(90, 0, g);
      if (r > 0.05 && r < 0.98) s += cip(S, 262, 110, 'Girar 90°', { s: 'accent' });
      s += cip(S, 262, 20, r > 0.5 ? 'Filo hacia caudal' : 'Corte transversal de la membrana', { s: 'accent', f: 'accent-soft' });
      if (b > 0.3) s += cip(S, 262, 48, 'Bujía a lo largo de la hoja', { s: 'warn', f: 'warn-soft' });
      return s;
    }
    const e = ease(u * 1.4), k = ease((u - 0.6) / 0.4);
    g += S.cizgi(BUJI, { renk: 'warn', w: 5 }) + tup(S, kisalt(BUJI.slice(0, 5), 0.25 + 0.75 * e), 20, 'basic');
    if (k > 0) g += E(S, 121, 236, 10 + 10 * k, 18, { f: 'basic-soft', s: 'basic', op: 0.9 });
    s += G(90, 0, g) + cip(S, 262, 20, 'Tubo sobre la bujía', { s: 'basic', f: 'basic-soft' });
    if (k > 0.2) {
      const pts = []; for (let j = 0; j <= 45; j++) pts.push([16 + j * 2, 320 - 26 * co2(j / 45 * 6 + u * 3)]);
      s += S.cizgi(pts, { renk: 'accent', w: 2.2 }) + S.t(60, 344, 'Capnografía', { a: 'middle', c: 'k b', renk: 'accent' });
    }
    return s;
  }
  function membranOn(S, i, u) {
    let s = larinksOn(S, 120, 40, i !== 1);
    s += S.t(190, 132, 'Tiroides', { c: 'k m' }) + S.t(190, 186, 'Cricoides', { c: 'k m' });
    if (i === 0) s += cip(S, 120, 312, 'Membrana cricotiroidea', { s: 'warn', f: 'warn-soft' }) + S.ok([ [120, 298], [120, 160] ], { renk: 'warn', w: 1.4 });
    if (i === 1) {
      const e = ease(u * 1.3);
      s += P(S, `M120 ${290} L120 ${290 - 230 * e}`, { s: 'crit', w: 3.4 });
      s += S.ok([ [178, 290], [178, 60] ], { renk: 'muted', w: 1.2, cift: true }) + S.t(184, 250, '8–10 cm', { c: 'k b' });
    }
    if (i === 2) s += P(S, `M${120 - 34 * ease(u * 3)} 145 L${120 + 34 * ease(u * 3)} 145`, { s: 'crit', w: 3.4 }) + cip(S, 120, 312, 'Incisión transversal', { s: 'crit', y: 'crit' });
    if (i === 3) s += `<circle cx="120" cy="145" r="11" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:3"/><circle cx="120" cy="145" r="5" style="fill:${S.renk('ink')}"/>` + cip(S, 120, 312, 'Tubo de 6 mm por la membrana', { s: 'basic', f: 'basic-soft' });
    s += S.t(120, 18, 'Vista anterior', { a: 'middle', c: 'k b' });
    return s;
  }
  VIZ.kl02c_membran = el => SEKIL.adim(el, {
    baslik: 'Plan D: técnica de bisturí, bujía y tubo', vb: [640, 370], vbDar: [360, 720], hareket: true, oto: false,
    adimlar: M('membran').map(([ad, metin], i) => ({ ad, metin, ciz: (S, t) => {
      const u = Math.min(1, t / 3.5);
      return S.dar ? G(60, 0, membranOn(S, i, u)) + G(-14, 340, membranSag(S, i, u))
        : G(0, 10, membranOn(S, i, u)) + G(270, 0, membranSag(S, i, u));
    } }))
  });

  /* ---------- 6) Fiberoptik yol seçimi: hava yolu lümen haritası ---------- */
  const NAZAL = [ [0, 92], [150, 90], [232, 100], [252, 160], [248, 230], [246, 316] ];
  const ORAL = [ [0, 152], [110, 150], [200, 160], [244, 200], [248, 260], [246, 316] ];
  const SECIM = [
    { bilinc: 'Intubación con', yol: 'Oral o nasal', tumor: 1 },
    { bilinc: 'Bajo anestesia', yol: 'Oral o nasal' },
    { bilinc: 'Despierto · si se niega, bajo anestesia', yol: 'Oral o nasal', boyun: 1 },
    { bilinc: 'Según la situación', yol: 'Oral', kirik: 1 },
    { bilinc: 'Según la situación', yol: 'Nasal', agiz: 1 }
  ];
  function yolHarita(S, d, t) {
    let s = '';
    const agiz = d.agiz ? 1 : 0;
    s += P(S, 'M20 40 C90 30 170 30 236 44', { s: 'muted', w: 2.4 });
    if (d.kirik) s += P(S, 'M100 22 L112 40 L104 50 L118 64 M54 40 L48 58 L60 70', { s: 'crit', w: 2.6 });
    s += P(S, 'M20 64 C90 58 190 58 240 66 L262 100 L262 260 L240 260 L238 196 L232 152 Q218 112 200 108 L20 108 Z', { f: 'basic-soft', s: 'none', op: 0.6 });
    s += P(S, 'M20 64 C90 58 190 58 240 66 L262 100 L262 340', { s: 'crit', w: 2 });
    for (let i = 0; i < 3; i++) s += P(S, `M${70 + i * 10} ${70 + i * 12} Q${130 + i * 6} ${60 + i * 12} ${190 - i * 6} ${76 + i * 11}`, { s: 'crit', w: 5, op: 0.35 });
    s += P(S, 'M24 108 L200 108 L200 120 L24 120 Z', { f: 'line', s: 'muted', w: 1.2 });
    s += P(S, 'M200 108 Q228 114 234 154 L224 156 Q216 128 200 120 Z', { f: 'crit-soft', s: 'crit', w: 1.2 });
    const ag = d.agiz ? 146 : 170;
    s += P(S, `M20 ${ag} C90 ${ag - 8} 190 ${ag - 16} 238 ${ag + 34} L240 260 L240 300 L20 300 Z`, { f: 'crit-soft', s: 'crit', w: 1.6 });
    s += P(S, 'M14 112 L28 112 L26 134 L16 134 Z', { f: 'paper', s: 'muted', w: 1.2 });
    s += P(S, `M14 ${ag + 12} L28 ${ag + 12} L26 ${ag - 8} L16 ${ag - 8} Z`, { f: 'paper', s: 'muted', w: 1.2 });
    s += P(S, 'M240 260 L262 260 L260 340 L242 340 Z', { f: 'basic-soft', s: 'basic', w: 1.6 });
    s += P(S, 'M264 262 L284 262 L284 340 L264 340 Z', { f: 'warn-soft', s: 'warn', w: 1, op: 0.6 });
    for (let i = 0; i < 7; i++) s += `<rect x="290" y="${60 + i * 40}" width="38" height="32" rx="7" style="fill:${S.renk(d.boyun ? 'accent-soft' : 'paper')};stroke:${S.renk(d.boyun ? 'accent' : 'muted')};stroke-width:${d.boyun ? 2 : 1.4}"/>` + `<rect x="294" y="${93 + i * 40}" width="30" height="6" rx="3" style="fill:${S.renk('line')}"/>`;
    if (d.tumor) s += P(S, 'M262 150 C240 140 228 166 236 186 C242 202 262 204 262 190 Z', { f: 'crit-soft', s: 'crit', w: 1.8 });
    const nazalOn = d.yol !== 'Oral', oralOn = d.yol !== 'Nasal';
    s += S.cizgi(NAZAL, { renk: nazalOn ? 'ink' : 'crit', w: nazalOn ? 4 : 2, kesik: !nazalOn, soluk: !nazalOn });
    s += S.cizgi(ORAL, { renk: oralOn ? 'ink' : 'crit', w: oralOn ? 4 : 2, kesik: !oralOn, soluk: !oralOn });
    if (!nazalOn) s += P(S, 'M96 80 L116 100 M116 80 L96 100', { s: 'crit', w: 3.4 });
    if (!oralOn) s += P(S, 'M96 140 L116 160 M116 140 L96 160', { s: 'crit', w: 3.4 });
    if (d.bilinc.startsWith('Intubación con')) s += S.akis([ [251, 336], [251, 240], [251, 336] ], t, { renk: 'ok', n: 4, hiz: 0.18, r: 3.6 });
    s += S.t(40, 84, 'Nariz', { c: 'k m' }) + S.t(40, 146, 'Boca', { c: 'k m' }) + S.t(309, 50, 'Columna', { a: 'middle', c: 'k m' });
    if (d.kirik) s += cip(S, 110, 14, 'Fractura', { s: 'crit', y: 'crit' });
    if (d.tumor) s += cip(S, 196, 176, 'Masa', { s: 'crit', y: 'crit' });
    if (d.agiz) s += cip(S, 66, 180, 'Apertura reducida', { s: 'crit', y: 'crit' });
    if (d.boyun) s += cip(S, 286, 352, 'Movimiento mínimo', { s: 'accent', f: 'accent-soft' });
    return s;
  }
  function secimKart(S, d, w) {
    const sat = (y, ad, deger, renk) => S.t(0, y, ad, { c: 'k m' }) + cip(S, w / 2, y + 26, deger, { s: renk, f: renk + '-soft' });
    return sat(0, 'Consciencia', d.bilinc, d.bilinc.startsWith('Intubación con') ? 'ok' : 'basic') + sat(70, 'Vía de entrada', d.yol, 'accent');
  }
  VIZ.kl02c_secim = el => SEKIL.sahne(el, {
    baslik: 'Consciencia y vía de entrada en la intubación con fibroscopio', vb: [640, 360], vbDar: [360, 520], hareket: true, sure: 6,
    secenek: { id: 'durum', ad: 'Situación', liste: M('secim').map(([ad], i) => ({ d: String(i), ad })) },
    ciz: (S, t, p) => {
      const d = SECIM[+p.durum];
      return S.dar ? G(10, 4, yolHarita(S, d, t), { s: 1.0 }) + G(20, 394, secimKart(S, d, 320))
        : G(16, 4, yolHarita(S, d, t)) + G(392, 110, secimKart(S, d, 230));
    },
    metin: p => M('secim')[+p.durum][1]
  });

  /* ---------- 7) Bronkoskopla ilerleme (Şekil 19–24A, 19–33) ---------- */
  function trakea(S) {
    let s = P(S, 'M90 10 L130 74 L130 290 Q124 310 84 360 L104 370 Q138 326 150 306 Q162 326 196 370 L216 360 Q176 310 170 290 L170 74 L210 10', { s: 'crit', w: 2.2 });
    s += P(S, 'M90 10 L130 74 L130 290 Q124 310 84 360 L104 370 Q138 326 150 306 Q162 326 196 370 L216 360 Q176 310 170 290 L170 74 L210 10 Z', { f: 'crit-soft', s: 'none', op: 0.45 });
    s += P(S, 'M130 70 L146 80 L130 86 Z M170 70 L154 80 L170 86 Z', { f: 'paper', s: 'muted', w: 1.2 });
    for (let i = 0; i < 11; i++) s += P(S, `M130 ${100 + i * 18} Q150 ${106 + i * 18} 170 ${100 + i * 18}`, { s: 'crit', w: 1.2, op: 0.5 });
    s += S.t(222, 84, 'Cuerdas vocales', { c: 'k m' }) + S.t(184, 318, 'Carina', { c: 'k m' });
    return s;
  }
  function gorunum(S, cx, cy, r, tur, t) {
    const clip = 'kl02c-fob-clip';
    let s = `<defs><clipPath id="${clip}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath></defs>`;
    if (tur === 'kesit') {
      s += `<circle cx="${cx}" cy="${cy}" r="${r}" style="fill:${S.renk('line')};stroke:${S.renk('ink')};stroke-width:3"/>`;
      s += `<circle cx="${cx}" cy="${cy}" r="${r - 8}" style="fill:${S.renk('paper')};stroke:${S.renk('muted')};stroke-width:1.2"/>`;
      s += `<circle cx="${cx - 36}" cy="${cy + 26}" r="17" style="fill:${S.renk('warn-soft')};stroke:${S.renk('warn')};stroke-width:1.6"/><circle cx="${cx + 36}" cy="${cy + 26}" r="17" style="fill:${S.renk('warn-soft')};stroke:${S.renk('warn')};stroke-width:1.6"/>`;
      s += `<circle cx="${cx - 26}" cy="${cy - 22}" r="24" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:1.6"/>`;
      s += `<circle cx="${cx + 30}" cy="${cy - 24}" r="20" style="fill:${S.renk('ok-soft')};stroke:${S.renk('ok')};stroke-width:1.8"/>`;
      for (const [a, b] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) s += `<circle cx="${cx + a * (r - 16)}" cy="${cy + b * (r - 16)}" r="4" style="fill:${S.renk('ink')}"/>`;
      s += S.akis([ [cx + 30, cy - 40], [cx + 30, cy - 8] ], t, { renk: 'ok', n: 3, hiz: 0.8, r: 3 });
      s += cip(S, cx - 26, cy - 22, 'Imagen') + cip(S, cx + 30, cy - 50, 'Canal · O₂', { s: 'ok' }) + cip(S, cx, cy + 56, 'Haces de luz', { s: 'warn' });
      return s;
    }
    s += `<g clip-path="url(#${clip})"><circle cx="${cx}" cy="${cy}" r="${r}" style="fill:${S.renk('crit-soft')}"/>`;
    if (tur === 'glottis') {
      s += P(S, `M${cx-60} ${cy-50} Q${cx} ${cy-80} ${cx+60} ${cy-50} L${cx+40} ${cy-30} Q${cx} ${cy-44} ${cx-40} ${cy-30} Z`, { f: 'warn-soft', s: 'warn', w: 1.6 });
      s += P(S, `M${cx} ${cy-30} Q${cx-24} ${cy+10} ${cx-22} ${cy+44} L${cx+22} ${cy+44} Q${cx+24} ${cy+10} ${cx} ${cy-30} Z`, { f: 'ink', s: 'ink', op: 0.82 });
      s += P(S, `M${cx-1} ${cy-30} L${cx-25} ${cy+42} L${cx-17} ${cy+44} Z M${cx+1} ${cy-30} L${cx+25} ${cy+42} L${cx+17} ${cy+44} Z`, { f: 'paper', s: 'muted', w: 1 });
      s += E(S, cx - 24, cy + 58, 14, 11, { f: 'crit-soft', s: 'crit' }) + E(S, cx + 24, cy + 58, 14, 11, { f: 'crit-soft', s: 'crit' });
    } else {
      for (let i = 0; i < 4; i++) s += E(S, cx, cy + 6, r * (0.95 - i * 0.17), r * (0.86 - i * 0.16), { f: 'none', s: 'crit', w: 2.2, op: 0.6 });
      s += P(S, `M${cx-40} ${cy+8} Q${cx-24} ${cy-14} ${cx-4} ${cy+6} Q${cx-16} ${cy+30} ${cx-40} ${cy+8} Z M${cx+4} ${cy+6} Q${cx+24} ${cy-14} ${cx+40} ${cy+8} Q${cx+16} ${cy+30} ${cx+4} ${cy+6} Z`, { f: 'ink', s: 'ink', op: 0.8 });
      s += P(S, `M${cx-3} ${cy-4} L${cx+3} ${cy-4} L${cx+2} ${cy+22} L${cx-2} ${cy+22} Z`, { f: 'paper', s: 'crit', w: 1 });
      if (tur === 'tup') s += `<circle cx="${cx}" cy="${cy}" r="${r - 4}" style="fill:none;stroke:${S.renk('basic')};stroke-width:22;opacity:.55"/>`;
    }
    s += `</g><circle cx="${cx}" cy="${cy}" r="${r}" style="fill:none;stroke:${S.renk('ink')};stroke-width:3"/>`;
    return s;
  }
  function fobSol(S, i, u) {
    let s = trakea(S);
    const fobY = [40, S.lerp(40, 150, ease(u)), S.lerp(150, 284, ease(u)), 284, 284][i];
    const ettY = [16, 16, 16, S.lerp(16, 244, ease(u)), 244][i];
    s += tup(S, [ [150, 0], [150, ettY] ], 34, 'basic');
    s += S.cizgi([ [150, 0], [150, fobY] ], { renk: 'ink', w: 7 });
    s += `<circle cx="150" cy="${S2(fobY)}" r="4.5" style="fill:${S.renk('accent')}"/>`;
    if (i === 0) s += S.akis([ [150, fobY], [150, fobY + 46] ], u * 10, { renk: 'ok', n: 4, hiz: 0.5, r: 3.4 }) + cip(S, 228, 46, 'Flujo de O₂', { s: 'ok' });
    if (i === 4) s += S.ok([ [226, 244], [226, 304] ], { renk: 'accent', w: 1.6, cift: true }) + P(S, 'M166 244 L232 244 M166 304 L232 304', { s: 'accent', w: 1, k: true }) + cip(S, 264, 274, '3 cm', { s: 'accent', f: 'accent-soft' });
    s += cip(S, 66, 30, 'ETT', { s: 'basic' }) + cip(S, 66, 140, 'Broncoscopio');
    return s;
  }
  function fobSag(S, i, u) {
    const tur = ['kesit', 'glottis', 'karina', 'karina', 'tup'][i];
    let s = S.t(150, 16, i === 0 ? 'Sección del broncoscopio' : 'Imagen del broncoscopio', { a: 'middle', c: 'k b' });
    s += gorunum(S, 150, 124, 98, tur, u * 10);
    if (i === 1) {
      const ini = (x, kivrik, iyi) => P(S, kivrik ? `M${x} 260 C${x + 40} 260 ${x + 10} 310 ${x + 60} 312` : `M${x} 286 L${x + 80} 286`, { s: 'ink', w: 5 }) +
        S.t(x + 40, 330, iyi ? ['Cuerpo recto:', 'la punta gira en el mismo sentido'] : ['Cuerpo curvo:', 'se pierde la rotación'], { a: 'middle', c: 'k', renk: iyi ? 'ok' : 'crit', lh: S.dar ? 18 : 15 });
      s += ini(20, false, true) + ini(176, true, false) + P(S, 'M240 262 L262 284 M262 262 L240 284', { s: 'crit', w: 2.6 });
    }
    if (i === 2) s += cip(S, 150, 252, 'Anillos + carina = en la tráquea', { s: 'ok', f: 'ok-soft' });
    if (i === 3) {
      s += tup(S, [ [30, 290], [110, 290] ], 22, 'basic') + P(S, 'M110 279 L124 301', { s: 'basic', w: 2 });
      s += tup(S, [ [176, 290], [252, 290], [270, 300] ], 22, 'basic');
      for (let k = 0; k < 9; k++) s += P(S, `M${184 + k * 8} 280 L${188 + k * 8} 300`, { s: 'basic', w: 1.4 });
      s += S.t(70, 326, ['Estándar:', 'puede atascarse en ángulo cerrado'], { a: 'middle', c: 'k', renk: 'crit', lh: S.dar ? 18 : 15 }) + S.t(222, 326, ['Armado:', 'más flexible'], { a: 'middle', c: 'k', renk: 'ok', lh: S.dar ? 18 : 15 });
    }
    if (i === 4) s += cip(S, 150, 252, 'Punta del tubo y carina en la misma imagen', { s: 'basic', f: 'basic-soft' });
    return s;
  }
  VIZ.kl02c_fob = el => SEKIL.adim(el, {
    baslik: 'Avance del broncoscopio y del tubo hasta la tráquea', vb: [640, 380], vbDar: [360, 744], hareket: true, oto: false,
    adimlar: M('fob').map(([ad, metin], i) => ({ ad, metin, ciz: (S, t) => {
      const u = Math.min(1, t / 3.5);
      return S.dar ? G(20, 4, fobSol(S, i, u)) + G(30, 384, fobSag(S, i, u))
        : G(10, 4, fobSol(S, i, u)) + G(330, 12, fobSag(S, i, u));
    } }))
  });
})();
