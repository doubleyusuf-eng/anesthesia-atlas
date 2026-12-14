(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak çizim yardımcıları ---------- */
  const n1 = (v) => (Math.round(v * 10) / 10).toString();
  const P = (S, d, o = {}) => `<path d="${d}" style="fill:${S.renk(o.f || 'none')};stroke:${S.renk(o.s || 'ink')};stroke-width:${o.w ?? 1.6};opacity:${o.op ?? 1};stroke-linejoin:round;stroke-linecap:round${o.k ? ';stroke-dasharray:' + o.k : ''}"/>`;
  const E = (S, cx, cy, rx, ry, o = {}) => `<ellipse cx="${n1(cx)}" cy="${n1(cy)}" rx="${n1(rx)}" ry="${n1(ry)}" style="fill:${S.renk(o.f || 'none')};stroke:${S.renk(o.s || 'ink')};stroke-width:${o.w ?? 1.6};opacity:${o.op ?? 1}${o.k ? ';stroke-dasharray:' + o.k : ''}"/>`;
  const R = (S, x, y, w, h, o = {}) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(Math.max(0, w))}" height="${n1(Math.max(0, h))}" rx="${o.r ?? 3}" style="fill:${S.renk(o.f || 'none')};stroke:${S.renk(o.s || 'none')};stroke-width:${o.w ?? 1.2};opacity:${o.op ?? 1}${o.k ? ';stroke-dasharray:' + o.k : ''}"/>`;
  const G = (tr, ic) => `<g transform="${tr}">${ic}</g>`;
  const KEMIK = { f: 'warn-soft', s: 'muted', w: 1.4 };
  const METAL = { f: 'line', s: 'ink', w: 1.3 };
  const POLI = { f: 'paper', s: 'muted', w: 1.2 };
  /* noktayı (cx,cy) çevresinde SVG yönünde (saat yönü +) a derece döndür */
  const rp = (x, y, a, cx, cy) => {
    const r = (a * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r);
    return [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c];
  };
  /* yarım küre kabuk (asetabuler kap / kep): açıklık 'yon' derece yönüne bakar */
  const kubbe = (cx, cy, r1, r2, yon) => {
    const dis = [], ic = [];
    for (let i = 0; i <= 24; i++) {
      const f = ((yon + 90 + (180 * i) / 24) * Math.PI) / 180;
      dis.push([cx + r1 * Math.cos(f), cy + r1 * Math.sin(f)]);
      ic.unshift([cx + r2 * Math.cos(f), cy + r2 * Math.sin(f)]);
    }
    return 'M' + dis.concat(ic).map((q) => n1(q[0]) + ' ' + n1(q[1])).join('L') + 'Z';
  };
  /* serum torbası (alt ucunda port) */
  const torba = (x, y, w, h) => `M${x + 6} ${y}L${x + w - 6} ${y}Q${x + w} ${y} ${x + w} ${y + 6}L${x + w} ${y + h - 14}Q${x + w} ${y + h} ${x + w / 2 + 6} ${y + h}L${x + w / 2 + 3} ${y + h + 9}L${x + w / 2 - 3} ${y + h + 9}L${x + w / 2 - 6} ${y + h}Q${x} ${y + h} ${x} ${y + h - 14}L${x} ${y + 6}Q${x} ${y} ${x + 6} ${y}Z`;

  /* =====================================================================
     1) Ağır RA: lateral servikal kesit (C1–C2) + glottis üstten görünüm
     ===================================================================== */
  function omurga(S, p, t) {
    const ra = p.d === 'ra', a = -p.f * 10;
    const dx = ra ? -(6 + Math.max(0, p.f) * 34) : 0, dy = ra ? 12 : 0;
    const T = (x, y) => rp(x + dx, y + dy, a, 165, 150);
    let s = '';
    /* sabit omurlar: C2 (dens ile), C3, C4 */
    s += P(S, 'M186 168L232 172L232 190L186 196Z', { f: 'warn-soft', s: 'muted', w: 1, op: 0.35 });
    s += P(S, 'M138 214L138 160C138 151 142 147 148 145L148 110C148 99 152 93 158 93C164 93 168 99 168 110L168 146C176 148 184 152 186 160L186 214C170 219 152 219 138 214Z', KEMIK);
    s += P(S, 'M232 166C254 160 282 166 298 180C304 190 298 200 286 201C266 203 246 197 232 190Z', KEMIK);
    s += P(S, 'M139 217C155 221 172 221 187 217L188 226C172 230 155 230 140 226Z', { f: 'basic-soft', s: 'basic', w: 1 });
    s += P(S, 'M188 236L234 236L234 252L188 256Z', { f: 'warn-soft', s: 'muted', w: 1, op: 0.35 });
    s += P(S, 'M140 228C156 232 172 232 188 228L189 266C173 270 156 270 141 266Z', KEMIK);
    s += P(S, 'M234 230C256 226 280 234 292 246C296 256 288 262 276 260C258 258 244 254 234 250Z', KEMIK);
    s += P(S, 'M141 269C157 273 173 273 189 269L190 278C174 282 157 282 142 278Z', { f: 'basic-soft', s: 'basic', w: 1 });
    s += P(S, 'M142 280C158 284 174 284 190 280L191 318L143 318Z', KEMIK);
    s += P(S, 'M236 284C258 280 280 288 292 300L292 318L236 318Z', KEMIK);
    /* omurilik / beyin sapı: C1 arka arkı kanala girerse posterior kenar daralır */
    const Ae = T(224, 130);
    const on = [], arka = [];
    let bas = 0;
    for (let y = 0; y <= 318; y += 6) {
      const ax = y < 60 ? 166 + (y / 60) * 6 : y <= 150 ? 172 : y < 176 ? 172 + ((y - 150) / 26) * 24 : 196;
      const nom = y < 60 ? 48 - (y / 60) * 16 : 32;
      let px = ax + nom;
      const uz = Math.abs(y - Ae[1]);
      if (uz < 24) {
        const lim = Ae[0] - 3 + Math.pow(uz / 24, 2) * 40;
        if (lim < px) { bas = Math.max(bas, px - lim); px = Math.max(ax + 8, lim); }
      }
      on.push([ax, y]); arka.unshift([px, y]);
    }
    const sikis = bas > 3;
    s += P(S, S.d(on.concat(arka)) + 'Z', { f: sikis ? 'crit-soft' : 'clin-soft', s: sikis ? 'crit' : 'clin', w: 1.4 });
    /* kafa tabanı + C1 (birlikte hareket eder) */
    s += G(`rotate(${n1(a)} 165 150) translate(${n1(dx)} ${n1(dy)})`,
      P(S, 'M70 6L104 4L160 86L148 96Z', KEMIK)
      + P(S, 'M214 98C232 90 252 70 266 42C276 22 288 10 302 6L316 18C304 30 292 52 280 80C266 106 246 116 220 114Z', KEMIK)
      + P(S, 'M140 116L226 118L226 142L140 142Z', { f: 'warn-soft', s: 'muted', w: 1, op: 0.3 })
      + E(S, 128, 128, 12, 15, KEMIK)
      + E(S, 250, 130, 26, 11, KEMIK)
      + P(S, 'M150 95L214 100', { s: 'accent', w: 1.4, k: '4 4' }));
    /* vertebral arter (lateral düzlem, kesik çizgi) */
    const va = [ [204, 318], [205, 200], [208, 168], T(214, 150), T(240, 146), T(262, 138), T(258, 122), T(232, 116), T(204, 104), T(190, 70), T(186, 20)];
    const kotu = ra && p.f > 0.3;
    s += P(S, S.d(va), { s: 'crit', w: 2, k: '5 4', op: 0.75 });
    s += S.akis(va, t, { renk: 'crit', n: kotu ? 2 : 5, hiz: kotu ? 0.08 : 0.35, r: 3.2, ters: true });
    /* ADI */
    const c1 = T(140, 128);
    if (148 - c1[0] > 5) s += S.ok([ [c1[0], c1[1]], [148, c1[1]]], { renk: 'accent', w: 1.5, cift: true });
    const etk = (x, y, m, o = {}) => S.t(x, y, m, { c: 'k', ...o });
    const c1o = T(116, 130), c1a = T(272, 162), fm = T(144, 84), vaL = T(270, 136);
    s += etk(c1o[0], c1o[1], 'Arco ant. C1', { a: 'end' });
    s += etk((c1[0] + 148) / 2, c1[1] + 34, 'IAD', { a: 'middle', c: 'k b', renk: 'accent' });
    s += etk(c1a[0], c1a[1], 'Arco post. C1', { a: 'middle' });
    s += etk(fm[0], fm[1], 'Agujero magno', { a: 'end', renk: 'accent' });
    s += etk(162, 196, 'C2', { a: 'middle', c: 'k b' }) + etk(164, 252, 'C3', { a: 'middle', c: 'k b' }) + etk(166, 304, 'C4', { a: 'middle', c: 'k b' });
    s += etk(157, 132, 'Odontoides', { a: 'middle', c: 'k b', r: -90 });
    s += etk(vaL[0], vaL[1] - 20, 'a. vertebral', { renk: 'crit' });
    s += etk(213, 300, 'Médula espinal', { a: 'end', r: -90, renk: sikis ? 'crit' : 'clin' });
    s += S.rozet(64, 236, sikis ? 'Compresión medular' : 'Canal permeable', { dolgu: sikis ? 'crit-soft' : 'ok-soft', renk: sikis ? 'crit' : 'ok' });
    return s;
  }
  function glottis(S, p, t) {
    const ra = p.d === 'ra', cx = 130;
    const b = (Math.sin((2 * Math.PI * t) / 3) + 1) / 2;
    const w = ra ? 10 + 3 * b : 18 + 30 * b;
    let s = S.t(cx, 10, 'Glotis desde arriba (ant. ↑)', { a: 'middle', c: 'k m' });
    s += P(S, 'M70 50C40 94 40 200 70 250C100 286 160 286 190 250C220 200 220 94 190 50', { f: 'crit-soft', s: 'crit', w: 1.2, op: 0.55 });
    s += P(S, 'M66 50C88 20 172 20 194 50C178 42 82 42 66 50Z', KEMIK);
    s += P(S, `M${cx} 66L${n1(cx - w)} 226L${n1(cx + w)} 226Z`, { f: 'basic-soft', s: 'basic', w: 1 });
    s += P(S, `M${cx - 2} 64L${n1(cx - w)} 228L${n1(cx - w - 20)} 222L${cx - 12} 62Z`, POLI);
    s += P(S, `M${cx + 2} 64L${n1(cx + w)} 228L${n1(cx + w + 20)} 222L${cx + 12} 62Z`, POLI);
    const ar = ra ? { f: 'crit-soft', s: 'crit', w: 2 } : { f: 'warn-soft', s: 'muted', w: 1.4 };
    s += E(S, cx - w - 8, 240, 15, 13, ar) + E(S, cx + w + 8, 240, 15, 13, ar);
    s += S.akis([ [cx, 30], [cx, 140], [cx, 236]], t, { renk: 'basic', n: ra ? 2 : 5, hiz: ra ? 0.2 : 0.55, r: 3.5 });
    s += S.t(cx + 70, 38, 'Epiglotis', { c: 'k' });
    s += S.t(n1(cx - w - 24), 150, 'Cuerda vocal', { a: 'end', c: 'k' });
    s += S.t(cx, 276, ra ? 'Aritenoides fijos' : 'Aritenoides', { a: 'middle', c: 'k', renk: ra ? 'crit' : 'ink' });
    s += S.rozet(cx, 304, ra ? 'Glotis estrecha · estridor' : 'Se abre al inspirar', { dolgu: ra ? 'crit-soft' : 'ok-soft', renk: ra ? 'crit' : 'ok' });
    return s;
  }
  VIZ.kl17b_ra = (el) => SEKIL.sahne(el, {
    baslik: 'Artritis reumatoide grave: inestabilidad C1–C2 y artritis cricoaritenoidea',
    vb: [640, 350], vbDar: [360, 690], hareket: true, sure: 6,
    secenek: { id: 'd', ad: 'Hasta', liste: [{ d: 'n', ad: 'Normal' }, { d: 'ra', ad: 'AR grave' }] },
    param: [{ id: 'f', ad: 'Cuello (− extensión · + flexión)', min: -1, max: 1, adim: 0.1, deger: 0 }],
    ciz: (S, t, p) => S.dar
      ? G('translate(14 12)', omurga(S, p, t)) + G('translate(50 362)', glottis(S, p, t))
      : G('translate(14 18)', omurga(S, p, t)) + G('translate(372 16)', glottis(S, p, t)),
    metin: (p) => {
      if (p.d === 'n') return 'En el esquema de la columna normal, C1 está alineada con la odontoides. El intervalo atlantodental (entre el arco anterior y la odontoides) es estrecho. La médula espinal y la arteria vertebral no están comprimidas. La glotis se representa abierta durante la inspiración. El libro solo indica que, en la inestabilidad, la apófisis odontoides puede protruir en el agujero magno, alterar el flujo vertebral y comprimir la médula espinal o el tronco encefálico. Seleccione <b>AR grave</b> y lleve el cuello a flexión. [[K7 s. 1511–1512]]';
      const fl = p.f > 0.3;
      return (fl
        ? '<b>AR grave, flexión:</b> en la subluxación atlantoaxoidea, C1 se desliza hacia delante sobre la odontoides y aumenta el intervalo atlantodental; la odontoides avanza hacia el agujero magno, se produce compresión de la médula espinal o del tronco encefálico entre la odontoides y el arco posterior de C1 y el flujo vertebral se altera. '
        : '<b>AR grave:</b> la subluxación puede permanecer oculta en reposo; al llevar el cuello a flexión, C1 se desliza hacia delante y el canal se estrecha. ')
        + 'Como la inestabilidad puede ser asintomática, en la AR que requiere esteroides o metotrexato se obtiene una radiografía lateral cervical en flexión y extensión; si hay inestabilidad se mantiene la estabilización en línea durante la videolaringoscopia o la laringoscopia con fibra óptica. A la derecha, artritis cricoaritenoidea: aritenoides inmóviles y glotis estrecha; la ronquera o el estridor inspiratorio son una señal de alarma y puede haber obstrucción tras la extubación incluso con un tubo pequeño. [[K7 s. 1511–1512]]';
    }
  });

  /* =====================================================================
     2) THA: protez parçaları, çıkık mekanizması, yüzey yenileme
     ===================================================================== */
  function kalca(S, p, t) {
    const tip = p.tip, x = p.x;
    const esik = tip === 'rev' ? 55 : 85;
    const cikik = tip !== 'yuzey' && x > esik;
    const u = cikik ? (x - esik) / (100 - esik) : 0;
    const zorlu = tip !== 'yuzey' && x > esik - 15;
    let s = '';
    /* hemipelvis + obturator foramen */
    s += P(S, 'M18 30C70 4 160 8 214 34C236 50 232 84 214 106C200 120 188 124 184 128C190 150 186 172 176 186C160 206 140 226 112 234C84 240 58 232 46 214C36 198 42 178 54 166C40 140 26 100 18 30Z', KEMIK);
    s += E(S, 100, 196, 22, 15, { f: 'paper', s: 'muted', w: 1.2 });
    /* asetabuler kap */
    if (tip === 'yuzey') s += P(S, kubbe(150, 150, 36, 30, 45), METAL);
    else {
      s += P(S, kubbe(150, 150, 38, 33, 45), { ...METAL, s: zorlu ? 'crit' : 'ink', w: zorlu ? 2.4 : 1.3 });
      s += P(S, kubbe(150, 150, 33, 28, 45), POLI);
    }
    /* femur + implant grubu: addüksiyon yönünde döner, eşik aşılınca baş kaptan kalkar */
    const ang = x * 0.22;
    let fem = P(S, 'M200 222C206 206 220 196 234 188C244 172 266 166 280 178C290 190 284 212 268 226C266 252 264 282 264 320L216 320C216 290 214 262 210 244C207 234 203 228 200 222Z', KEMIK);
    if (tip === 'yuzey') {
      fem += P(S, 'M140 170C160 186 186 210 206 228L234 190C212 176 184 150 164 134Z', KEMIK);
      fem += E(S, 150, 150, 25, 25, KEMIK);
      fem += P(S, kubbe(150, 150, 29, 25, 45), METAL);
      fem += P(S, 'M152 152L176 176', { s: 'ink', w: 4 });
      fem += P(S, 'M178 200L204 172', { s: 'crit', w: 1.8, k: '4 3' });
    } else {
      if (tip === 'primer') fem += P(S, 'M216 200L256 192L252 316L228 318Z', { f: 'clin-soft', s: 'clin', w: 1 });
      fem += P(S, tip === 'rev' ? 'M222 198L250 194L246 318L234 318Z' : 'M222 198L250 194L246 306L234 308Z', METAL);
      fem += P(S, 'M150 150L230 204', { s: 'ink', w: 16 }) + P(S, 'M150 150L230 204', { s: 'line', w: 12 });
      fem += E(S, 150, 150, 26, 26, METAL);
    }
    s += G(`translate(${n1(46 * u)} ${n1(36 * u)}) rotate(${n1(ang)} 150 150)`, fem);
    /* hareket: yüzey yenilemede metal artık, revizyonda kanama damlaları */
    if (tip === 'yuzey') {
      for (let i = 0; i < 9; i++) {
        const fz = t * 1.6 + i * 0.7;
        s += `<circle cx="${n1(176 + 10 * Math.cos(fz) + (i % 3) * 8)}" cy="${n1(176 + 9 * Math.sin(fz * 1.3) + Math.floor(i / 3) * 7)}" r="2" style="fill:${S.renk('ink')};opacity:.65"/>`;
      }
      s += E(S, 212, 140, 22, 15, { f: 'crit-soft', s: 'crit', w: 1.2, k: '4 3', op: 0.8 });
      s += S.t(238, 128, 'Pseudotumor', { c: 'k', renk: 'crit' });
      s += S.t(150, 222, 'Fx. cuello fem.', { a: 'middle', c: 'k', renk: 'crit' });
    }
    if (tip === 'rev') s += S.akis([ [206, 210], [204, 260], [200, 318]], t, { renk: 'crit', n: 5, hiz: 0.5, r: 4 });
    if (tip === 'primer') s += S.t(272, 262, 'Cemento', { c: 'k', renk: 'clin' });
    s += S.t(150, 98, tip === 'yuzey' ? 'Cotilo metálico' : 'Cotilo + polietileno', { a: 'middle', c: 'k' });
    if (tip !== 'yuzey') s += S.t(110, 274, tip === 'rev' ? 'Vástago femoral largo' : 'Cabeza femoral + vástago', { a: 'middle', c: 'k' });
    else s += S.t(110, 274, 'Cabeza conservada + casquete', { a: 'middle', c: 'k' });
    if (cikik) s += S.rozet(250, 56, 'LUXADA', { dolgu: 'crit-soft', renk: 'crit' });
    return s;
  }
  function kalcaPanel(S, p) {
    const x0 = 372, Wb = 210, sc = Wb / 25;
    const bar = (y, ad, v, deg, sec) => S.t(x0, y, ad, { c: 'k' })
      + R(S, x0, y + 6, Wb, 20, { f: 'paper', s: 'line' })
      + R(S, x0, y + 6, v * sc, 20, { f: sec ? 'crit' : 'muted', op: sec ? 0.85 : 0.45 })
      + S.t(x0 + v * sc + 8, y + 21, deg, { c: 'k b', renk: sec ? 'crit' : 'muted' });
    let s = S.t(x0, 24, 'Incidencia de luxación de la prótesis de cadera', { c: 'b' });
    s += bar(48, 'Tras ATC primaria', 3, '3%', p.tip === 'primer');
    s += bar(96, 'Tras revisión', 20, '20%', p.tip === 'rev');
    s += S.t(x0, 158, 'Probabilidad de revisión (relativa)', { c: 'b' });
    const bar2 = (y, ad, v, deg, sec) => S.t(x0, y, ad, { c: 'k' })
      + R(S, x0, y + 6, v * 90, 20, { f: sec ? 'accent' : 'muted', op: sec ? 0.85 : 0.45 })
      + S.t(x0 + v * 90 + 8, y + 21, deg, { c: 'k b', renk: sec ? 'accent' : 'muted' });
    s += bar2(182, 'ATC convencional', 1, '1×', p.tip !== 'yuzey') + bar2(230, 'Recubrimiento', 2, '≈2×', p.tip === 'yuzey');
    s += S.t(x0, 292, 'Movimientos extremos que aumentan el riesgo de luxación', { c: 'b' });
    const zorlu = p.tip !== 'yuzey' && p.x > (p.tip === 'rev' ? 40 : 70);
    ['Flexión', 'Rotación interna', 'Aducción'].forEach((m, i) => {
      s += S.rozet(S.dar ? x0 + 52 + i * 108 : x0 + 38 + i * 82, 316, m, { dolgu: zorlu ? 'crit-soft' : 'paper', renk: zorlu ? 'crit' : 'line', w: S.dar ? 102 : 78 });
    });
    return s;
  }
  VIZ.kl17b_tha = (el) => SEKIL.sahne(el, {
    baslik: 'Prótesis de cadera: componentes, mecanismo de luxación y recubrimiento',
    vb: [640, 340], vbDar: [360, 690], hareket: true, sure: 8,
    secenek: { id: 'tip', ad: 'Técnica', liste: [{ d: 'primer', ad: 'ATC primaria' }, { d: 'rev', ad: 'ATC de revisión' }, { d: 'yuzey', ad: 'Recubrimiento' }] },
    param: [{ id: 'x', ad: 'Flexión + rotación interna + aducción de la cadera', min: 0, max: 100, adim: 5, deger: 20, birim: '%' }],
    ciz: (S, t, p) => S.dar
      ? G('translate(14 4)', kalca(S, p, t)) + G('translate(-358 342)', kalcaPanel(S, p))
      : G('translate(10 10)', kalca(S, p, t)) + kalcaPanel(S, p),
    metin: (p) => {
      const esik = p.tip === 'rev' ? 55 : 85;
      const cik = p.tip !== 'yuzey' && p.x > esik
        ? ' <b>Luxación:</b> la prótesis de cadera se luxa con menos fuerza; la reducción cerrada suele hacerse fuera del quirófano, con la monitorización básica de la ASA y el equipo de vía aérea, bajo anestesia general intravenosa breve; si los músculos están muy contraídos puede administrarse succinilcolina transitoriamente, y el resultado se confirma con una radiografía. [[K7 s. 1516]]'
        : ' Aumente el valor con el control deslizante: la flexión excesiva, la rotación interna y la aducción aumentan el riesgo de luxación; tenga esto en cuenta al colocar al paciente en intervenciones posteriores. [[K7 s. 1516]]';
      if (p.tip === 'primer') return '<b>ATC estándar:</b> en general, en decúbito lateral se extrae la cabeza femoral, se fresa el acetábulo y se coloca el cotilo (cementado o no cementado), y se introduce en el canal femoral la cabeza con su vástago. Tres complicaciones potencialmente mortales: síndrome de implantación de cemento óseo, hemorragia intra- y postoperatoria y enfermedad tromboembólica venosa. Luxación tras la ATC primaria: 3%. [[K7 s. 1512–1513, 1516]]' + cik;
      if (p.tip === 'rev') return '<b>ATC de revisión:</b> la pérdida de sangre es mucho mayor que en la primera intervención; la anestesia neuroaxial (incluso con PAM similar), la normotermia, la donación autóloga preoperatoria y la recuperación intraoperatoria de sangre, la vitamina B12, la vitamina K y el hierro o la eritropoyetina pueden reducir la necesidad de transfusión. Luxación tras la revisión: 20%. [[K7 s. 1514–1516]]' + cik;
      return '<b>Recubrimiento:</b> la cabeza femoral permanece en su sitio y se cubre con un casquete metálico (implante híbrido metal–metal); al luxarla y recolocarla, su irrigación puede alterarse teóricamente. La probabilidad de revisión es aproximadamente 2 veces la de la ATC convencional: aflojamiento aséptico y, sobre todo en mujeres, fractura del cuello femoral. Los restos metálicos del desgaste pueden causar acumulación de líquido y pseudotumor; se recomienda vigilar el cobalto y el cromo séricos. [[K7 s. 1513–1514]]';
    }
  });

  /* =====================================================================
     3) Diz: artroskopi, total ve parsiyel artroplasti, turnike açılması
     ===================================================================== */
  function diz(S, p, t) {
    const tip = p.tip, acik = p.tur >= 1;
    let s = '';
    /* femoral arter ve ven (şematik, medialde) */
    const art = [ [56, 0], [58, 150], [62, 320]], ven = [ [74, 320], [72, 150], [70, 0]];
    const alt = (y) => !acik && y > 58;
    s += P(S, 'M56 0L58 58', { s: 'crit', w: 6 }) + P(S, 'M58 58L58 150L62 320', { s: 'crit', w: 6, op: acik ? 1 : 0.25 });
    s += P(S, 'M70 0L70.4 58', { s: 'basic', w: 7 }) + P(S, 'M70.4 58L72 150L74 320', { s: 'basic', w: 7, op: acik ? 1 : 0.25 });
    s += S.akis(art, t, { renk: 'paper', n: 6, hiz: 0.35, r: 2 }).split('<circle').filter(Boolean).map((c) => '<circle' + c).filter((c) => { const m = /cy="([\d.]+)"/.exec(c); return !(m && alt(+m[1])); }).join('');
    s += S.akis(ven, t, { renk: 'paper', n: 6, hiz: 0.35, r: 2 }).split('<circle').filter(Boolean).map((c) => '<circle' + c).filter((c) => { const m = /cy="([\d.]+)"/.exec(c); return !(m && alt(+m[1])); }).join('');
    /* kemikler */
    s += P(S, 'M100 0L160 0C162 50 168 90 186 118C198 136 200 160 190 176C182 186 168 188 158 182C148 176 142 164 130 164C118 164 112 176 102 182C92 188 80 176 84 160C86 140 92 128 100 116C104 96 98 50 100 0Z', KEMIK);
    s += P(S, 'M84 198C110 194 150 194 194 198C198 212 190 228 176 238C166 246 162 270 162 320L106 320C106 270 102 246 92 238C80 228 78 212 84 198Z', KEMIK);
    s += P(S, 'M188 240C196 238 202 242 202 250L198 320L186 320L184 252C183 246 184 242 188 240Z', KEMIK);
    const kikM = 'M86 170C88 182 96 188 104 186C112 184 118 176 124 170', kikL = 'M136 170C142 178 152 188 162 188C176 188 188 178 190 168';
    const tibM = 'M86 196C100 194 112 194 126 195', tibL = 'M134 195C152 194 172 194 192 196';
    const kik = { s: 'accent', w: 4, op: 0.7 };
    if (tip === 'art') {
      s += P(S, kikM, kik) + P(S, kikL, kik) + P(S, tibM, kik) + P(S, tibL, kik);
      s += P(S, 'M82 190L104 192L84 200Z', { f: 'basic-soft', s: 'basic', w: 1 }) + P(S, 'M196 190L174 192L194 200Z', { f: 'basic-soft', s: 'basic', w: 1 });
      s += P(S, 'M262 132L166 186', { s: 'ink', w: 7 }) + P(S, 'M262 132L166 186', { s: 'line', w: 4 }) + E(S, 268, 129, 9, 7, METAL);
      for (let i = 0; i < 7; i++) {
        const u = ((t * 0.25 + i / 7) % 1);
        s += `<circle cx="${n1(130 + (i - 3) * 14 * u * 1.4)}" cy="${n1(190 + Math.sin(i * 2.1) * 4 * u)}" r="${n1(2 + 2 * u)}" style="fill:${S.renk('ok')};opacity:${n1(1 - u * 0.7)}"/>`;
      }
      s += S.t(232, 112, 'Artroscopio', { c: 'k' }) + S.t(130, 220, 'AL intraarticular', { a: 'middle', c: 'k', renk: 'ok' });
    } else if (tip === 'tka') {
      s += P(S, 'M84 150C80 172 90 190 104 192C118 192 124 178 130 174C138 178 146 194 160 192C176 190 194 178 194 150L184 150C184 170 172 182 160 182C150 182 142 170 130 164C118 170 112 182 102 182C94 182 92 168 94 150Z', METAL);
      s += P(S, 'M84 194C110 197 150 197 194 194L195 205L83 205Z', POLI);
      s += R(S, 82, 205, 114, 8, { f: 'line', s: 'ink', w: 1.3, r: 2 }) + P(S, 'M128 213L140 213L138 262L130 262Z', METAL);
      s += S.t(214, 160, 'Componente femoral', { c: 'k' }) + S.t(214, 204, S.dar ? ['Polietileno +', 'platillo tibial'] : 'Polietileno + platillo tibial', { c: 'k', lh: 18 });
    } else {
      s += P(S, kikL, kik) + P(S, tibL, kik);
      s += P(S, 'M196 190L174 192L194 200Z', { f: 'basic-soft', s: 'basic', w: 1 });
      s += P(S, 'M84 150C80 172 90 190 104 192C118 192 126 182 128 172L120 170C118 176 112 182 104 182C96 182 92 168 94 150Z', METAL);
      s += P(S, 'M84 194L128 196L128 205L83 205Z', POLI) + R(S, 82, 205, 47, 8, { f: 'line', s: 'ink', w: 1.3, r: 2 });
      s += S.t(222, 160, 'Solo medial', { c: 'k' }) + S.t(222, 178, 'compartimento', { c: 'k' });
    }
    /* turnike */
    s += R(S, 36, 30, 186, 28, { f: acik ? 'paper' : 'warn-soft', s: 'warn', w: 1.8, r: 8, k: acik ? '5 4' : '' });
    s += S.t(129, 49, acik ? 'Torniquete desinflado' : 'Torniquete neumático inflado', { a: 'middle', c: 'k b', renk: 'warn' });
    if (acik && tip !== 'art') {
      s += S.akis([ [72, 240], [71, 120], [70, 0]], t, { renk: 'ink', n: 4, hiz: 0.45, r: 4 });
      s += S.rozet(130, 14, 'Émbolos → hipotensión sistémica', { dolgu: 'crit-soft', renk: 'crit' });
    }
    s += S.t(52, 300, 'A', { a: 'end', c: 'k b', renk: 'crit' }) + S.t(84, 300, 'V', { c: 'k b', renk: 'basic' });
    s += S.t(130, 100, 'Fémur', { a: 'middle', c: 'k m' }) + S.t(134, 290, 'Tibia', { a: 'middle', c: 'k m' });
    return s;
  }
  function dizPanel(S, p) {
    const x0 = 372;
    let s = S.t(x0, 24, 'Clave de colores', { c: 'b' });
    [ ['Hueso', 'warn-soft', 'muted'], ['Cartílago / menisco', 'accent-soft', 'accent'], ['Componente metálico', 'line', 'ink'], ['Inserto de polietileno', 'paper', 'muted']].forEach(([ad, f, k], i) => {
      s += R(S, x0, 38 + i * 26, 18, 16, { f, s: k, w: 1.2 }) + S.t(x0 + 28, 51 + i * 26, ad, { c: 'k' });
    });
    const roz = {
      art: [ ['Ambulatoria', 'basic'], ['Torniquete opcional', 'warn'], ['Neuroaxial: el alta puede retrasarse', 'warn'], ['AL intraarticular + adyuvante', 'ok']],
      tka: [ ['Supino', 'basic'], ['Neuroaxial recomendada', 'ok'], ['ATX preincisión', 'ok'], ['Posible SICO (menos que en ATC)', 'crit']],
      par: [ ['Abordaje con ahorro muscular', 'basic'], ['Movilización precoz', 'ok'], ['Alta el mismo día en pacientes seleccionados', 'ok'], ['Catéter para BNP continuo', 'accent']]
    }[p.tip];
    s += S.t(x0, 172, 'En esta técnica', { c: 'b' });
    roz.forEach(([m, r], i) => { s += S.rozet(x0 + 125, 196 + i * 34, m, { dolgu: r + '-soft', renk: r, w: 250 }); });
    return s;
  }
  VIZ.kl17b_diz = (el) => SEKIL.sahne(el, {
    baslik: 'Rodilla: artroscopia, artroplastia total y parcial, liberación del torniquete',
    vb: [640, 336], vbDar: [360, 690], hareket: true, sure: 12,
    secenek: { id: 'tip', ad: 'Técnica', liste: [{ d: 'art', ad: 'Artroscopia' }, { d: 'tka', ad: 'Prótesis total (ATR)' }, { d: 'par', ad: 'Prótesis parcial' }] },
    param: [{ id: 'tur', ad: 'Torniquete (0 inflado · 1 desinflado)', min: 0, max: 1, adim: 1, deger: 0 }],
    ciz: (S, t, p) => S.dar
      ? G('translate(36 10)', diz(S, p, t)) + G('translate(-356 350)', dizPanel(S, p))
      : G('translate(40 8)', diz(S, p, t)) + dizPanel(S, p),
    metin: (p) => {
      const tur = p.tur >= 1;
      if (p.tip === 'art') return 'La <b>artroscopia de rodilla</b> suele ser ambulatoria; puede usarse un torniquete neumático para un campo exangüe, pero no es obligatorio. Las opciones son AG, anestesia neuroaxial, bloqueo periférico o sedación con AL intraarticular o periarticular; tras la anestesia neuroaxial el alta puede retrasarse. La bupivacaína o la ropivacaína intraarticulares dan analgesia durante unas horas; los opioides, la clonidina, el ketorolaco, la adrenalina y la neostigmina prolongan la duración. [[K7 s. 1517–1518]]' + (tur ? ' Torniquete desinflado: la circulación se restablece.' : '');
      if (p.tip === 'tka') return 'La <b>artroplastia total de rodilla</b> se realiza en decúbito supino; el torniquete limita la pérdida de sangre y se recomienda ácido tranexámico antes de la incisión. En comparación con la AG, la técnica neuroaxial reduce las infecciones, la LRA, los eventos pulmonares y tromboembólicos y las caídas. En la prótesis femoral, el SICO es menos probable que en la ATC. ' + (tur ? 'Al <b>desinflar el torniquete</b>, los émbolos liberados a la circulación pueden contribuir a la hipotensión sistémica. ' : 'Desinfle el torniquete para ver la liberación de émbolos. ') + 'El dolor tras la ATR es más intenso y prolongado que tras la ATC. [[K7 s. 1518–1519]]';
      return 'La <b>prótesis parcial de rodilla (unicompartimental)</b> y los abordajes mínimamente invasivos que preservan el músculo reducen la lesión del cuádriceps; en el paciente adecuado son posibles una estancia corta o el alta el mismo día. Los bloqueos nerviosos periféricos de inyección única o continuos facilitan la rehabilitación precoz; la infusión continua por catéter acelera el cumplimiento de los criterios de alta y exige atención por parte del equipo las 24 horas del día, los 7 días de la semana y los 365 días del año. [[K7 s. 1520]]' + (tur ? ' La animación de émbolos al desinflar el torniquete es una extensión esquemática del mecanismo descrito en el libro para la ATR (el libro no lo indica de forma específica para la artroplastia unicompartimental). [[K7 s. 1519]]' : '');
    }
  });

  /* ---------- 4) Şezlong (beach-chair) pozisyonu (SEKIL.cizim) ---------- */
  VIZ.kl17b_beachchair = (el) => SEKIL.cizim(el, {
    baslik: 'Posición de silla de playa en la cirugía de hombro',
    giris: 'Dibujo esquemático. Toque los puntos numerados o la lista para revisar la posición de silla de playa, la altura a la que se mide la presión arterial y las reglas de analgesia del hombro. [[K7 s. 1521–1522]]',
    gorunumler: [
      {
        ad: 'Vista lateral',
        resim: '../img/klinik/17b-beachchair.webp',
        en: 1024,
        boy: 765,
        noktalar: [
          { x: 315, y: 140, ad: 'Fijación de cabeza y cuello', metin: 'Las intervenciones de hombro se realizan en posición sentada (silla de playa) o, con menos frecuencia, en decúbito lateral; la posición de silla de playa puede reducir la perfusión cerebral. [[K7 s. 1521]]' },
          { x: 374, y: 148, ad: 'Meato auditivo externo (nivel cerebral)', metin: 'En la posición de silla de playa se han descrito ceguera, ictus e incluso muerte encefálica; la presión arterial debe valorarse siempre con exactitud a nivel cerebral. [[K7 s. 1521]]' },
          { x: 479, y: 148, ad: 'Transductor arterial (nivel del tronco encefálico)', metin: 'Si el cirujano solicita hipotensión controlada, debe usarse monitorización intraarterial de la presión arterial y el transductor debe colocarse a la altura del tronco encefálico (meato auditivo externo). [[K7 s. 1521]]' },
          { x: 376, y: 266, ad: 'Campo quirúrgico del hombro y bloqueo/catéter', metin: 'El bloqueo interescalénico (con o sin catéter) es el ideal; el bloqueo del tronco superior, el bloqueo supraclavicular o el bloqueo combinado de los nervios supraescapular y axilar son alternativas. No se recomienda la infusión intraarticular glenohumeral directa de bupivacaína por la condrólisis; un catéter subacromial o perineural ofrece analgesia durante 48–72 horas. [[K7 s. 1521–1522]]' },
          { x: 428, y: 292, ad: 'Manguito de PANI en la parte superior del brazo (preferido)', metin: 'En la monitorización no invasiva de la presión arterial, el manguito debe colocarse en la parte superior del brazo. [[K7 s. 1521]]' },
          { x: 348, y: 368, ad: 'Elevación del tronco (posición sentada)', metin: 'La posición sentada (silla de playa) puede reducir la perfusión cerebral; incluso con anestesia general, un bloqueo nervioso periférico o del plexo braquial aporta relajación muscular y una analgesia intra- y postoperatoria eficaz. [[K7 s. 1521–1522]]' },
          { x: 736, y: 492, ad: 'Advertencia PANI en pantorrilla (diferencia de +40 mmHg)', metin: 'Como la presión arterial sistólica medida en la pantorrilla puede ser 40 mmHg más alta que la braquial en el mismo paciente, en la posición de silla de playa no debe colocarse el manguito en la pantorrilla. [[K7 s. 1521]]' }
        ]
      }
    ]
  });

  /* =====================================================================
     5) Yehova şahidi: kesintisiz ANH devresi ve ağır aneminin fizyolojisi
     ===================================================================== */
  function anh(S, p, t) {
    const k = p.k, D = S.dar;
    const L = D
      ? { cx: 180, cy: 132, rx: 118, ry: 78, kr: [14, 8, 46, 64], bx: [28, 108, 188, 268], by: 300, bw: 56, bh: 84, man: 420, st: [150, 468] }
      : { cx: 150, cy: 176, rx: 112, ry: 92, kr: [18, 18, 52, 66], bx: [320, 386, 452, 518], by: 64, bw: 54, bh: 92, man: 200, st: [580, 250] };
    let s = '';
    /* dolaşım halkası */
    const halka = [];
    for (let i = 0; i <= 48; i++) { const f = (i / 48) * 2 * Math.PI; halka.push([L.cx + L.rx * Math.cos(f), L.cy + L.ry * Math.sin(f)]); }
    s += P(S, S.d(halka), { s: 'crit', w: 26, op: 0.9 - k * 0.12 }) + P(S, S.d(halka), { s: 'crit-soft', w: 19 });
    s += S.akis(halka, t, { renk: 'crit', n: 12 - 2 * k, hiz: 0.08, r: 4.5 });
    if (k > 0) s += S.akis(halka, t + 0.37, { renk: 'basic', n: 2 * k, hiz: 0.08, r: 4 });
    s += S.t(L.cx, L.cy - 6, 'Circulación del paciente', { a: 'middle', c: 'b' });
    s += S.t(L.cx, L.cy + 16, k === 0 ? 'Hto preop 47%' : 'Dilución normovolémica', { a: 'middle', c: 'k', renk: k === 0 ? 'ink' : 'basic' });
    /* kristalloid / kolloid torbası */
    const [kx, ky, kw, kh] = L.kr;
    s += P(S, torba(kx, ky, kw, kh), { f: 'basic-soft', s: 'basic', w: 1.4 });
    const kHat = D ? [ [kx + kw / 2, ky + kh + 9], [kx + kw / 2, 84], [L.cx - L.rx * 0.72, L.cy - L.ry * 0.7]] : [ [kx + kw / 2, ky + kh + 9], [kx + kw / 2, 104], [L.cx - L.rx * 0.72, L.cy - L.ry * 0.7]];
    s += P(S, S.d(kHat), { s: 'basic', w: 2.4 });
    if (k > 0) s += S.akis(kHat, t, { renk: 'basic', n: 3, hiz: 0.5, r: 3 });
    s += S.t(D ? kx + kw + 8 : kx + kw + 8, ky + 16, ['Cristaloide /', 'coloide'], { c: 'k', renk: 'basic', lh: 15 });
    /* kesintisiz hat ve ANH torbaları */
    const cik = D ? [L.cx, L.cy + L.ry] : [L.cx + L.rx, L.cy];
    const hat = D ? [cik, [L.cx, L.man]] : [cik, [L.bx[0] - 20, L.cy], [L.bx[0] - 20, L.man + 30]];
    const yat = D ? [ [L.bx[0] + L.bw / 2, L.man], [L.bx[3] + L.bw / 2, L.man]] : [ [L.bx[0] - 20, L.man + 30], [L.bx[3] + L.bw / 2, L.man + 30]];
    s += P(S, S.d(hat), { s: 'muted', w: 3 }) + P(S, S.d(yat), { s: 'muted', w: 3 });
    L.bx.forEach((bx, i) => {
      const dolu = i < k, by = L.by, alt = by + L.bh + 9;
      const yHat = D ? L.man : L.man + 30;
      s += P(S, `M${bx + L.bw / 2} ${alt}L${bx + L.bw / 2} ${yHat}`, { s: 'muted', w: 3 });
      s += P(S, torba(bx, by, L.bw, L.bh), dolu ? { f: 'crit', s: 'crit', w: 1.4, op: 0.85 } : { f: 'paper', s: 'muted', w: 1.4, k: '4 3' });
      s += S.t(bx + L.bw / 2, by - 8, `${i + 1}`, { a: 'middle', c: 'k b' });
    });
    if (k > 0) {
      const hedef = L.bx[k - 1] + L.bw / 2;
      const yol = D ? [cik, [L.cx, L.man], [hedef, L.man], [hedef, L.by + L.bh + 9]] : [cik, [L.bx[0] - 20, L.cy], [L.bx[0] - 20, L.man + 30], [hedef, L.man + 30], [hedef, L.by + L.bh + 9]];
      s += S.akis(yol, t, { renk: 'crit', n: 4, hiz: 0.35, r: 3.5 });
    }
    s += D ? S.t(170, L.by - 44, ['Bolsas de HNA', '(hasta 4 unidades)'], { a: 'end', c: 'k b', lh: 17 })
      : S.t(L.bx[0], L.by - 30, 'Bolsas con anticoagulante (hasta 4 unidades)', { c: 'k b' });
    s += D ? S.rozet(180, L.man + 24, 'Conexión continua con la circulación', { dolgu: 'ok-soft', renk: 'ok' })
      : S.rozet(420, L.man + 56, 'Conexión continua con la circulación', { dolgu: 'ok-soft', renk: 'ok' });
    /* reddedilen: depolanmış otolog kan */
    const [sx, sy] = L.st;
    s += P(S, torba(sx, sy, 44, 64), { f: 'crit-soft', s: 'muted', w: 1.4 });
    s += P(S, `M${sx - 6} ${sy - 4}L${sx + 50} ${sy + 72}M${sx + 50} ${sy - 4}L${sx - 6} ${sy + 72}`, { s: 'crit', w: 3.5 });
    s += D ? S.t(sx + 60, sy + 26, ['Sangre autóloga', 'almacenada: rechazada'], { c: 'k', renk: 'crit', lh: 17 })
      : S.t(sx - 8, sy + 46, ['Sangre autóloga', 'almacenada: rechazada'], { a: 'end', c: 'k', renk: 'crit', lh: 15 });
    return s;
  }
  function anemi(S, p, t) {
    const k = p.k, D = S.dar, u = k / 4;
    let s = '';
    const vx0 = D ? 16 : 24, vx1 = D ? 344 : 330, vy = D ? 96 : 150, r = 26 + 10 * u;
    s += S.t(vx0, D ? 22 : 40, 'Arteriola (corte longitudinal)', { c: 'k m' });
    s += R(S, vx0, vy - r, vx1 - vx0, 2 * r, { f: 'crit-soft', r: 0, op: 0.9 - 0.4 * u });
    s += P(S, `M${vx0} ${n1(vy - r)}L${vx1} ${n1(vy - r)}M${vx0} ${n1(vy + r)}L${vx1} ${n1(vy + r)}`, { s: 'crit', w: 4 });
    const nh = 16 - 3 * k;
    for (let i = 0; i < nh; i++) {
      const yy = vy + (((i * 37) % 9) - 4) * (r / 6);
      s += S.akis([ [vx0, yy], [vx1, yy]], t + i * 0.53, { renk: 'crit', n: 1, hiz: 0.15 + 0.1 * u, r: 6 });
    }
    s += S.ok([ [vx0 + 10, vy + r + 22], [vx1 - 10, vy + r + 22]], { renk: 'muted', w: 1.4 + 2.6 * u });
    s += S.t((vx0 + vx1) / 2, vy + r + 44, k === 0 ? 'Viscosidad y tono normales' : 'Viscosidad ↓ · vasodilatación → RVS ↓, flujo ↑', { a: 'middle', c: 'k', renk: k ? 'accent' : 'muted' });
    if (k === 4) s += S.rozet((vx0 + vx1) / 2, vy - r - 22, 'Hb < 5 g/dL (umbral del libro)', { dolgu: 'crit-soft', renk: 'crit' });
    /* yanıt göstergeleri: merkezden sola (↓) ya da sağa (↑) dolan çubuklar */
    const gx = D ? 16 : 372, gy = D ? 238 : 36, tx = D ? 206 : 516, tw = D ? 136 : 112, sat = D ? 38 : 33;
    s += S.t(gx, gy - 8, 'Respuesta en normovolemia (↓ izq. · ↑ der.)', { c: 'k b' });
    const sat_ = [ ['Viscosidad', -1], ['RVS', -1], ['VS', 1], ['GC', 1], ['PA y FC', 0], ['Flujo coronario/cerebral', 1], ['SvO₂', -1], ['Sangrado en sábana', k === 4 ? 1 : 0]];
    sat_.forEach(([ad, yon], i) => {
      const y = gy + 18 + i * sat, cxm = tx + tw / 2;
      s += S.t(gx, y + 5, ad, { c: 'k' });
      s += R(S, tx, y - 7, tw, 14, { f: 'paper', s: 'line', r: 7 }) + P(S, `M${cxm} ${y - 10}L${cxm} ${y + 10}`, { s: 'muted', w: 1 });
      const L = (tw / 2 - 2) * (ad === 'Sangrado en sábana' ? (k === 4 ? 1 : 0) : u);
      if (yon > 0) s += R(S, cxm, y - 5, L, 10, { f: 'ok', r: 5, op: 0.85 });
      else if (yon < 0) s += R(S, cxm - L, y - 5, L, 10, { f: ad === 'SvO₂' ? 'warn' : 'basic', r: 5, op: 0.85 });
      else s += R(S, cxm - 6, y - 5, 12, 10, { f: 'muted', r: 5, op: 0.6 });
    });
    return s;
  }
  VIZ.kl17b_yehova = (el) => SEKIL.sahne(el, {
    baslik: 'Testigo de Jehová: circuito de hemodilución continuo y fisiología de la anemia grave',
    vb: [640, 330], vbDar: [360, 560], hareket: true, sure: 20,
    secenek: { id: 'v', ad: 'Vista', liste: [{ d: 'anh', ad: 'Circuito de HNA continuo' }, { d: 'anemi', ad: 'Fisiología de la anemia grave' }] },
    param: [{ id: 'k', ad: 'Grado de dilución (unidades extraídas para la HNA · escala esquemática)', min: 0, max: 4, adim: 1, deger: 2 }],
    ciz: (S, t, p) => (p.v === 'anh' ? anh(S, p, t) : anemi(S, p, t)),
    metin: (p) => p.v === 'anh'
      ? `<b>Hemodilución normovolémica aguda (HNA):</b> algunos testigos de Jehová la aceptan siempre que la sangre permanezca en todo momento conectada con la circulación. Justo antes de la cirugía se extraen hasta 4 unidades de sangre en bolsas con anticoagulante conectadas de forma continua al paciente; se repone el volumen con el coloide o cristaloide aceptado y la sangre se reinfunde según se necesite (unidades extraídas actualmente: ${p.k}). También puede aceptarse la recuperación intraoperatoria de sangre en las mismas condiciones; en cambio, no se acepta la sangre autóloga preoperatoria separada y almacenada. [[K7 s. 1523–1524]]`
      : `<b>Anemia grave${p.k === 4 ? ' (Hb &lt;5 g/dL)' : ''}:</b> si se mantiene la normovolemia y no hay una disfunción orgánica grave previa, la anemia grave se tolera sorprendentemente bien. La viscosidad disminuye, la RVS desciende con la vasodilatación y el flujo aumenta; con el incremento del volumen sistólico el gasto cardiaco se eleva, y la PA y la FC se mantienen relativamente estables. Si no hay EAC ni estenosis carotídea, el flujo coronario y cerebral aumenta; el descenso de la SvO₂ indica una mayor extracción tisular de O₂. En la anemia extrema, la coagulopatía dilucional puede causar sangrado difuso de la herida. Con Hb &lt;5 g/dL se optimizan el gasto cardiaco, el aporte y el consumo de O₂. [[K7 s. 1524–1525]]`
  });
})();
