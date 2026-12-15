(function () {
  'use strict';
  const VIZ = window.VIZ;
  const f1 = (v) => String(Math.round(v * 10) / 10);
  const P = (S, d, o = {}) =>
    `<path d="${d}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w ?? 1.6};opacity:${o.op ?? 1};stroke-linejoin:round;stroke-linecap:round${o.kesik ? ';stroke-dasharray:5 4' : ''}"/>`;
  const EL = (S, x, y, rx, ry, o = {}) =>
    `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w ?? 1.4};opacity:${o.op ?? 1}"/>`;
  const C = (S, x, y, r, o = {}) =>
    `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w ?? 1.6};opacity:${o.op ?? 1}"/>`;

  /* ---------- 1) Üst hava yolu anatomik karşılaştırması (SEKIL.cizim) ---------- */
  VIZ.kl19a_havayolu = (el) => SEKIL.cizim(el, {
    baslik: 'Comparación anatómica sagital de la vía aérea superior del adulto y del lactante',
    giris: 'Toque los puntos numerados para examinar las diferencias anatómicas entre la vía aérea superior del lactante (corte izquierdo) y la del adulto (corte derecho) [[K7 s. 1673–1674]].',
    gorunumler: [
      {
        ad: 'Lactante (izq.) vs adulto (der.)',
        resim: '../img/klinik/19a-havayolu.webp',
        en: 1024,
        boy: 765,
        noktalar: [
          { x: 425, y: 250, ad: 'Lactante: cabeza proporcionalmente grande', metin: 'En el lactante la cabeza es proporcionalmente mayor que en el adulto [[K7 s. 1673]].' },
          { x: 160, y: 325, ad: 'Lactante: fosas nasales estrechas (respiración nasal obligada hasta ~5 meses)', metin: 'Por las fosas nasales estrechas, los recién nacidos y los lactantes pequeños respiran obligatoriamente por la nariz hasta aproximadamente los 5 meses [[K7 s. 1670, 1673]].' },
          { x: 190, y: 405, ad: 'Lactante: lengua proporcionalmente grande', metin: 'En el lactante la lengua es proporcionalmente mayor que en el adulto [[K7 s. 1673]].' },
          { x: 245, y: 447, ad: 'Lactante: epiglotis larga', metin: 'En el lactante la epiglotis es más larga que en el adulto; la tráquea y el cuello son más cortos [[K7 s. 1673]].' },
          { x: 247, y: 492, ad: 'Lactante: laringe anterior y alta (nivel C4)', metin: 'La glotis está a la altura de C4 en el lactante y de C6 en el adulto; por eso la entrada laríngea es más alta y anterior [[K7 s. 1673]].' },
          { x: 252, y: 540, ad: 'Lactante: punto más estrecho = cartílago cricoides (<5 años)', metin: 'En menores de 5 años el punto más estrecho de la vía aérea es el anillo cricoideo subglótico; por su pequeño diámetro, incluso 1 mm de edema reduce mucho el flujo [[K7 s. 1673]].' },
          { x: 660, y: 395, ad: 'Adulto: lengua proporcionalmente pequeña', metin: 'En el adulto la lengua es proporcionalmente menor y las fosas nasales son más anchas [[K7 s. 1673]].' },
          { x: 745, y: 500, ad: 'Adulto: laringe más baja y posterior (C6); punto más estrecho en la glotis', metin: 'En el adulto la glotis está a la altura de la vértebra C6 y el punto más estrecho de la vía aérea es la apertura de las cuerdas vocales (glotis) [[K7 s. 1673]].' },
          { x: 752, y: 650, ad: 'Adulto: tráquea y cuello más largos', metin: 'En el adulto la tráquea y el cuello son más largos y el diámetro traqueal es mayor; 1 mm de edema de la mucosa reduce el área de sección transversal menos que en el lactante [[K7 s. 1673]].' }
        ]
      }
    ]
  });

  /* ---------- 2) Solunum mekaniği, trakea ödemi, hız bağımlı kalp debisi & ekstübasyon ---------- */
  VIZ.kl19a_solunum_kardiyo = (el) => SEKIL.sahne(el, {
    baslik: 'Mecánica respiratoria, gasto cardiaco y riesgo asociado a la extubación en el recién nacido y el lactante',
    vb: [640, 320],
    vbDar: [360, 480],
    hareket: true,
    sure: 6,
    secenek: {
      id: 'sis',
      ad: 'Eje fisiológico',
      liste: [
        { d: 'sol', ad: 'Resp. y edema de 1 mm' },
        { d: 'kard', ad: 'GC dependiente de la FC' },
        { d: 'ekst', ad: 'Extubación e IVRS' }
      ]
    },
    param: [{ id: 'kah', ad: 'Frecuencia cardiaca (en la vista cardiaca)', min: 60, max: 180, adim: 10, deger: 140, birim: '/min' }],
    ciz: (S, t, p) => {
      const dar = S.dar;
      let s = '';
      if (p.sis === 'sol') {
        const insp = 0.5 + 0.5 * Math.sin(t * 2.4);
        /* Sol panel: Bebek vs Erişkin akciğer ve göğüs duvarı kesiti */
        const ax = 16, ay = 14, aw = dar ? 328 : 302, ah = dar ? 216 : 292;
        s += S.kutu(ax, ay, aw, ah, { dolgu: 'paper', renk: 'line', r: 10 });
        s += S.t(ax + 14, ay + 22, 'Pared torácica, CRF y consumo de O₂', { c: 'b k' });
        const cx1 = ax + aw * 0.28, cx2 = ax + aw * 0.74, cy = ay + 110;
        const rInf = 28 + insp * 5, rAd = 38 + insp * 9;
        /* Bebek akciğeri ve esnek kıkırdak kosta çizgisi (inspiryumda hafif içe çekilme) */
        const cekme = insp * 4;
        s += P(S, `M${f1(cx1 - 42 + cekme)} ${cy - 42} Q${f1(cx1 - 48 + cekme)} ${cy} ${f1(cx1 - 38 + cekme)} ${cy + 40} M${f1(cx1 + 42 - cekme)} ${cy - 42} Q${f1(cx1 + 48 - cekme)} ${cy} ${f1(cx1 + 38 - cekme)} ${cy + 40}`, { renk: 'warn', w: 3, kesik: true });
        s += P(S, `M${f1(cx1)} ${cy - 54} V${cy - 22}`, { renk: 'muted', w: 5 });
        s += P(S, `M${f1(cx1 - 4)} ${cy - 26} C${f1(cx1 - 24)} ${cy - 30} ${f1(cx1 - rInf)} ${cy + 16} ${f1(cx1 - 28)} ${cy + 34} Q${f1(cx1 - 12)} ${cy + 36} ${f1(cx1 - 4)} ${cy + 20} Z`, { dolgu: 'warn-soft', renk: 'warn', w: 1.8 });
        s += P(S, `M${f1(cx1 + 4)} ${cy - 26} C${f1(cx1 + 24)} ${cy - 30} ${f1(cx1 + rInf)} ${cy + 16} ${f1(cx1 + 28)} ${cy + 34} Q${f1(cx1 + 12)} ${cy + 36} ${f1(cx1 + 4)} ${cy + 20} Z`, { dolgu: 'warn-soft', renk: 'warn', w: 1.8 });
        s += S.t(cx1, cy + 56, 'Lactante: CRF baja', { a: 'middle', c: 'b k', renk: 'warn' });
        s += S.t(cx1, cy + 74, 'VO₂ 6–8 mL/kg/min', { a: 'middle', c: 'k', renk: 'crit' });
        /* Erişkin akciğer */
        s += P(S, `M${f1(cx2 - 50)} ${cy - 46} Q${f1(cx2 - 56)} ${cy} ${f1(cx2 - 46)} ${cy + 44} M${f1(cx2 + 50)} ${cy - 46} Q${f1(cx2 + 56)} ${cy} ${f1(cx2 + 46)} ${cy + 44}`, { renk: 'basic', w: 2.6 });
        s += P(S, `M${f1(cx2)} ${cy - 54} V${cy - 22}`, { renk: 'muted', w: 6 });
        s += P(S, `M${f1(cx2 - 4)} ${cy - 28} C${f1(cx2 - 28)} ${cy - 34} ${f1(cx2 - rAd)} ${cy + 20} ${f1(cx2 - 34)} ${cy + 40} Q${f1(cx2 - 14)} ${cy + 42} ${f1(cx2 - 4)} ${cy + 24} Z`, { dolgu: 'basic-soft', renk: 'basic', w: 1.8 });
        s += P(S, `M${f1(cx2 + 4)} ${cy - 28} C${f1(cx2 + 28)} ${cy - 34} ${f1(cx2 + rAd)} ${cy + 20} ${f1(cx2 + 34)} ${cy + 40} Q${f1(cx2 + 14)} ${cy + 42} ${f1(cx2 + 4)} ${cy + 24} Z`, { dolgu: 'basic-soft', renk: 'basic', w: 1.8 });
        s += S.t(cx2, cy + 56, 'Adulto: CRF alta', { a: 'middle', c: 'b k', renk: 'basic' });
        s += S.t(cx2, cy + 74, 'VO₂ 3–4 mL/kg/min', { a: 'middle', c: 'k', renk: 'muted' });
        s += S.t(ax + aw / 2, cy + 98, 'VT y espacio muerto/kg ≈ constantes', { a: 'middle', c: 'k m' });
        if (!dar) {
          s += S.rozet(ax + aw / 2, ay + ah - 22, 'Alvéolos maduros a los ~8 años · La hipoxia puede deprimir la respiración', { dolgu: 'crit-soft', renk: 'crit', w: aw - 16 });
        }
        /* Sağ / alt panel: 1 mm mukoza ödeminin trakea kesit alanına etkisi */
        const rx = dar ? 16 : 332, ry = dar ? 242 : 14, rw = dar ? 328 : 292, rh = dar ? 224 : 292;
        s += S.kutu(rx, ry, rw, rh, { dolgu: 'paper', renk: 'line', r: 10 });
        s += S.t(rx + 14, ry + 22, 'Efecto de 1 mm de edema de la mucosa sobre la luz', { c: 'b k' });
        const tx1 = rx + rw * 0.27, tx2 = rx + rw * 0.73, ty = ry + 102;
        const odem = 0.5 + 0.5 * Math.sin(t * 1.8);
        /* Bebek küçük halka (dış r=24, ödemle iç r=10..20) */
        s += C(S, tx1, ty, 24, { dolgu: 'crit-soft', renk: 'crit', w: 2 });
        s += C(S, tx1, ty, 20 - odem * 10, { dolgu: 'paper', renk: 'ink', w: 1.6 });
        s += S.t(tx1, ty + 44, 'Tráquea (lactante)', { a: 'middle', c: 'b k' });
        s += S.t(tx1, ty + 62, 'Área de sección muy reducida', { a: 'middle', c: 'k', renk: 'crit' });
        /* Erişkin geniş halka (dış r=42, ödemle iç r=34..38) */
        s += C(S, tx2, ty, 42, { dolgu: 'basic-soft', renk: 'basic', w: 2 });
        s += C(S, tx2, ty, 38 - odem * 6, { dolgu: 'paper', renk: 'ink', w: 1.6 });
        s += S.t(tx2, ty + 56, 'Tráquea del adulto', { a: 'middle', c: 'b k' });
        s += S.t(tx2, ty + 74, 'Reducción relativa menor', { a: 'middle', c: 'k', renk: 'muted' });
        s += S.rozet(rx + rw / 2, ry + rh - 22, 'Pocas fibras de tipo I → el diafragma se fatiga pronto', { dolgu: 'warn-soft', renk: 'warn', w: rw - 18 });
        return s;
      }
      if (p.sis === 'kard') {
        const kah = p.kah;
        const beat = Math.pow(Math.max(0, Math.sin(t * (kah / 30))), 4);
        const ax = 16, ay = 14, aw = dar ? 328 : 310, ah = dar ? 216 : 292;
        s += S.kutu(ax, ay, aw, ah, { dolgu: 'paper', renk: 'line', r: 10 });
        s += S.t(ax + 14, ay + 22, 'Ventrículo izquierdo inmaduro y rígido (volumen sistólico fijo)', { c: 'b k' });
        const hx = ax + aw * 0.45, hy = ay + 128;
        const sc = 1 - 0.06 * beat;
        /* Kalp kesiti ve kalın ventrikül duvarı */
        s += P(S, `M${hx - 54 * sc} ${hy - 28 * sc} C${hx - 62} ${hy - 72} ${hx + 16} ${hy - 72} ${hx + 34 * sc} ${hy - 26 * sc} C${hx + 66 * sc} ${hy + 14} ${hx + 24} ${hy + 68} ${hx - 12} ${hy + 74} C${hx - 56} ${hy + 66} ${hx - 62} ${hy + 12} ${hx - 54 * sc} ${hy - 28 * sc} Z`, { dolgu: 'crit-soft', renk: 'crit', w: 2.2 });
        /* Küçük sert iç lümen */
        s += P(S, `M${hx - 18} ${hy - 14} C${hx + 18} ${hy - 18} ${hx + 22} ${hy + 32} ${hx - 6} ${hy + 44} C${hx - 24} ${hy + 34} ${hx - 26} ${hy + 4} ${hx - 18} ${hy - 14} Z`, { dolgu: 'paper', renk: 'crit', w: 1.6 });
        /* Aort çıkışı ve hız bağımlı akış */
        s += P(S, `M${hx + 6} ${hy - 48} C${hx + 14} ${hy - 90} ${hx + 58} ${hy - 94} ${hx + 72} ${hy - 64}`, { renk: 'crit', w: 10 });
        s += P(S, `M${hx + 6} ${hy - 48} C${hx + 14} ${hy - 90} ${hx + 58} ${hy - 94} ${hx + 72} ${hy - 64}`, { renk: 'crit-soft', w: 6 });
        const akHiz = 0.1 + 0.5 * ((kah - 60) / 120);
        s += S.akis([ [hx + 6, hy - 48], [hx + 22, hy - 78], [hx + 56, hy - 84], [hx + 72, hy - 64] ], t, { renk: 'crit', n: 4, hiz: akHiz, r: 3.2 });
        s += S.t(hx, hy + 94, `FC: ${kah} lpm (basal neonatal ~140 lpm)`, { a: 'middle', c: 'b k', renk: kah < 100 ? 'crit' : 'ok' });
        /* Sağ / alt panel: Kalp debisi göstergesi ve hipovolemi ipucu */
        const rx = dar ? 16 : 340, ry = dar ? 242 : 14, rw = dar ? 328 : 284, rh = dar ? 224 : 292;
        s += S.kutu(rx, ry, rw, rh, { dolgu: 'paper', renk: 'line', r: 10 });
        s += S.t(rx + 14, ry + 22, 'Gasto cardiaco = volumen sistólico (fijo) × FC', { c: 'b k' });
        const debiOran = S.clamp((kah - 40) / 150, 0.12, 0.96);
        const barX = rx + 18, barY = ry + 48, barW = rw - 36;
        s += S.kutu(barX, barY, barW, 20, { dolgu: 'paper', renk: 'line', r: 10 });
        s += S.kutu(barX, barY, Math.max(16, barW * debiOran), 20, { dolgu: kah < 100 ? 'crit' : 'ok', renk: kah < 100 ? 'crit' : 'ok', r: 10 });
        s += S.t(barX, barY + 42, kah < 100 ? 'Bradicardia → caída brusca del gasto / riesgo de asistolia' : 'FC adecuada → gasto cardiaco conservado', { c: 'b k', renk: kah < 100 ? 'crit' : 'ok' });
        s += S.t(barX, barY + 68, '• La estimulación vagal, la hipoxia o la sobredosis causan bradicardia', { c: 'k' });
        s += S.t(barX, barY + 88, '• Barorreceptores inmaduros y respuesta atenuada a catecolaminas', { c: 'k' });
        s += S.t(barX, barY + 108, '• El miocardio es muy sensible a los volátiles y a los opioides', { c: 'k' });
        s += S.rozet(rx + rw / 2, ry + rh - 24, 'Hipovolemia: puede haber hipotensión SIN taquicardia', { dolgu: 'warn-soft', renk: 'warn', w: rw - 20 });
        return s;
      }
      /* ekst: Anestezi derinlik skalası ve glottis laringospazm animasyonu */
      const ph = (t % 6) / 6;
      const duzlem = ph < 0.33 ? 0 : ph < 0.68 ? 1 : 2; // 0: derin, 1: geçiş (spazm), 2: tam uyanık
      const bx = 18, by = 18, bw = S.w - 36, bh = dar ? 442 : 284;
      s += S.kutu(bx, by, bw, bh, { dolgu: 'paper', renk: 'line', r: 10 });
      s += S.t(bx + 16, by + 24, 'Plano de extubación y riesgo de laringoespasmo (esquemático)', { c: 'b k' });
      const sx = bx + 20, sw = bw - 40, sy = by + 54;
      s += S.kutu(sx, sy, sw * 0.32, 26, { dolgu: 'ok-soft', renk: 'ok', r: 6 });
      s += S.kutu(sx + sw * 0.33, sy, sw * 0.34, 26, { dolgu: 'crit-soft', renk: 'crit', r: 6 });
      s += S.kutu(sx + sw * 0.68, sy, sw * 0.32, 26, { dolgu: 'ok-soft', renk: 'ok', r: 6 });
      s += S.t(sx + sw * 0.16, sy + 18, 'Anestesia profunda', { a: 'middle', c: 'b k', renk: 'ok' });
      s += S.t(sx + sw * 0.50, sy + 18, '¡Transición superficial!', { a: 'middle', c: 'b k', renk: 'crit' });
      s += S.t(sx + sw * 0.84, sy + 18, 'Despierto del todo', { a: 'middle', c: 'b k', renk: 'ok' });
      const indX = sx + ph * sw;
      s += P(S, `M${f1(indX)} ${sy - 6} l-6 -10 h12 Z`, { dolgu: duzlem === 1 ? 'crit' : 'ok', renk: 'ink', w: 1 });
      /* Ses telleri (glottis) kesiti */
      const gx = dar ? S.w / 2 : bx + bw * 0.28, gy = by + 178;
      const gap = duzlem === 1 ? 3 : 20;
      s += C(S, gx, gy, 54, { dolgu: 'clin-soft', renk: 'clin', w: 2 });
      s += P(S, `M${gx - 6} ${gy - 42} Q${gx - 28 + (20 - gap)} ${gy} ${gx - 6} ${gy + 42} L${gx - 42} ${gy} Z`, { dolgu: 'paper', renk: 'clin', w: 2 });
      s += P(S, `M${gx + 6} ${gy - 42} Q${gx + 28 - (20 - gap)} ${gy} ${gx + 6} ${gy + 42} L${gx + 42} ${gy} Z`, { dolgu: 'paper', renk: 'clin', w: 2 });
      s += EL(S, gx, gy, gap, 32, { dolgu: duzlem === 1 ? 'crit' : 'ok-soft', renk: duzlem === 1 ? 'crit' : 'ok', w: 1.6 });
      s += S.t(gx, gy + 72, duzlem === 1 ? '¡Plano con riesgo de laringoespasmo!' : 'Glotis abierta / extremo seguro', { a: 'middle', c: 'b k', renk: duzlem === 1 ? 'crit' : 'ok' });
      /* Sağ / alt uyarılar */
      const ix = dar ? bx + 20 : bx + bw * 0.52, iy = dar ? by + 276 : by + 114;
      s += S.t(ix, iy, 'Si hubo IVRS vírica en las últimas 2–4 semanas:', { c: 'b k', renk: 'warn' });
      s += S.t(ix, iy + 24, '• Riesgo de sibilancias ↑', { c: 'k' });
      s += S.t(ix, iy + 44, '• Riesgo de laringoespasmo ↑', { c: 'k' });
      s += S.t(ix, iy + 64, '• Hipoxemia y atelectasia ↑', { c: 'k' });
      s += S.t(ix, iy + 92, 'El riesgo de la anestesia general es inversamente proporcional a la edad', { c: 'k m' });
      return s;
    },
    metin: (p) => {
      if (p.sis === 'sol') return 'La CRF baja y el elevado consumo de O₂ de 6–8 mL/kg/min provocan una hipoxemia rápida en la apnea; en una tráquea pequeña, 1 mm de edema reduce el flujo de forma drástica [[K7 s. 1670, 1673]].';
      if (p.sis === 'kard') return 'Como el volumen sistólico es fijo en el ventrículo inmaduro, el gasto cardiaco depende directamente de la frecuencia cardiaca; la hipovolemia puede manifestarse como hipotensión sin taquicardia [[K7 s. 1675–1676]].';
      return 'Una IVRS vírica en las últimas 2–4 semanas aumenta el riesgo de sibilancias, laringoespasmo, hipoxemia y atelectasia tras AG + TET; la extubación se realiza con el niño completamente despierto o en plano profundo [[K7 s. 1671–1672]].';
    }
  });

  /* ---------- 3) Termoregülasyon, nemlendirme, mikrodamla büret ve sıvı disiplini (SEKIL.cizim) ---------- */
  VIZ.kl19a_termo_renal = (el) => SEKIL.cizim(el, {
    baslik: 'Equipo pediátrico de conservación del calor, bureta de microgoteo y línea de bajo espacio muerto',
    giris: 'Toque los puntos numerados para examinar el equipo protector que se usa por la gran superficie por kilogramo y el estrecho margen de error en líquidos [[K7 s. 1670–1672, 1676–1677]].',
    gorunumler: [
      {
        ad: 'Estación de conservación de calor y líquidos',
        resim: '../img/klinik/19a-isi-buret.webp',
        en: 1024,
        boy: 687,
        noktalar: [
          { x: 270, y: 500, ad: 'Manta de calentamiento por convección', metin: 'Por la gran superficie/kg, la piel fina y la poca grasa, la pérdida de calor es rápida; incluso una hipotermia leve aumenta la RVP y causa arritmia, depresión respiratoria y retraso en el despertar [[K7 s. 1671, 1676–1677]].' },
          { x: 560, y: 425, ad: 'Unidad de aire caliente forzado y temperatura ambiente', metin: 'Un quirófano insuficientemente calentado aumenta la pérdida de calor; la termogénesis de la grasa parda (sin temblor) es limitada en el lactante prematuro o enfermo y se inhibe con los volátiles [[K7 s. 1676–1677]].' },
          { x: 426, y: 205, ad: 'Circuito respiratorio calentado y humidificado', metin: 'Los gases anestésicos fríos sin humidificar aumentan la pérdida de calor; el gas seco es uno de los factores que la incrementan, por lo que un circuito calentado y humidificado es razonable [[K7 s. 1670, 1676]].' },
          { x: 340, y: 312, ad: 'Sonda de temperatura', metin: 'Como el riesgo de hipertermia maligna y de hipotermia/hipertermia perioperatoria es mayor, debe vigilarse estrechamente la temperatura [[K7 s. 1672]].' },
          { x: 830, y: 235, ad: 'Calentador IV en línea', metin: 'Los líquidos IV y de irrigación a temperatura ambiente agravan la hipotermia; por eso se usan líquidos calentados [[K7 s. 1670, 1676]].' },
          { x: 790, y: 340, ad: 'Bureta de microgoteo (riñón y glucosa)', metin: 'La bureta con cámara de microgoteo permite una medición exacta; el margen de error en líquidos es estrecho. Aunque la función renal se acerca a la normalidad a los 6 meses, la maduración completa puede prolongarse hasta los 2 años (en el prematuro están alterados el manejo renal de Na, HCO₃ y glucosa y la capacidad de concentrar la orina). Los prematuros, los PEG, los niños con NPT y los hijos de madre diabética tienen riesgo de hipoglucemia [[K7 s. 1677]].' },
          { x: 840, y: 445, ad: 'Bomba programada y línea corta de bajo espacio muerto', metin: 'Como el margen de error es estrecho en los niños pequeños, una bomba programable o una bureta de microgoteo es útil para medir con exactitud; los fármacos se administran mediante el lavado de una línea de bajo espacio muerto para evitar una sobrecarga innecesaria de líquidos [[K7 s. 1672, 1677]].' }
        ]
      }
    ]
  });

  /* ---------- 4) Pediatrik MAC eğrileri (Tablo 42–4) & PK özeti (SEKIL.grafik) ---------- */
  const YAS_AD = ['Recién nacido (0–1 mes)', 'Lactante (1–12 meses)', 'Niño pequeño (2–12 años)', 'Adulto'];
  const MAC_VERI = {
    des: [8.5, 9.5, 7.5, 6.0],
    sevo: [3.2, 3.2, 2.5, 2.0],
    izo: [1.6, 1.85, 1.45, 1.2],
    hal: [0.9, 1.15, 0.9, 0.75]
  };
  const MAC_METIN = {
    des: ['8–9', '9–10', '7–8', '6'],
    sevo: ['3,2', '3,2', '2,5', '2'],
    izo: ['1,6', '1,8–1,9', '1,3–1,6', '1,2'],
    hal: ['0,90', '1,1–1,2', '0,9', '0,75']
  };
  const interp = (arr, x) => {
    const i = Math.min(2, Math.max(0, Math.floor(x))), u = x - i;
    return arr[i] + (arr[i + 1] - arr[i]) * u;
  };
  VIZ.kl19a_inh_iv = (el) => SEKIL.grafik(el, {
    baslik: 'CAM pediátrica aproximada por edad (Tabla 42–4) y diferencias farmacocinéticas',
    vb: [640, 340],
    vbDar: [380, 420],
    x: { min: 0, max: 3, ad: 'Grupo de edad (0: RN · 1: lactante · 2: niño · 3: adulto)', adimlar: [0, 1, 2, 3] },
    y: { min: 0, max: 16, ad: 'CAM (% atm)', adimlar: [0, 2, 4, 6, 8, 10, 12, 14] },
    secenek: {
      id: 'mod',
      ad: 'Enfoque',
      liste: [
        { d: 'tumu', ad: 'Todos los volátiles (CAM)' },
        { d: 'sevo', ad: 'Excepción del sevoflurano' },
        { d: 'iv', ad: 'Agente IV y diferencia de compartimentos' }
      ]
    },
    param: [{ id: 'yas', ad: 'Edad', min: 0, max: 3, adim: 1, deger: 1, birim: '' }],
    dikey: (p) => [{ x: p.yas, ad: YAS_AD[p.yas].split(' ')[0], renk: 'accent' }],
    egriler: [
      { f: (x) => interp(MAC_VERI.des, x), ad: 'Desflurano', adYer: 0.72, renk: 'warn', w: 2.4, goster: (p) => p.mod !== 'sevo' },
      { f: (x) => interp(MAC_VERI.sevo, x), ad: 'Sevoflurano (¡meseta!)', adYer: 0.22, renk: 'ok', w: 3.4 },
      { f: (x) => interp(MAC_VERI.izo, x), ad: 'Isoflurano', adYer: 0.50, renk: 'basic', w: 2.2, goster: (p) => p.mod !== 'sevo' },
      { f: (x) => interp(MAC_VERI.hal, x), ad: 'Halotano', adYer: 0.85, renk: 'muted', kesik: true, w: 2.0, goster: (p) => p.mod !== 'sevo' }
    ],
    noktalar: (p) => [
      { x: p.yas, y: MAC_VERI.sevo[p.yas], renk: 'ok' },
      ...(p.mod !== 'sevo' ? [
        { x: p.yas, y: MAC_VERI.des[p.yas], renk: 'warn' },
        { x: p.yas, y: MAC_VERI.izo[p.yas], renk: 'basic' },
        { x: p.yas, y: MAC_VERI.hal[p.yas], renk: 'muted' }
      ] : [])
    ],
    ek: (S, p, X, Y) => {
      const bw = S.dar ? 196 : 234, bx = Math.min(X(3) - bw - 4, S.dar ? X(0.95) : X(1.5)), by = Y(15.8);
      let s = S.kutu(bx, by, bw, 104, { dolgu: 'paper', renk: 'line', r: 8 });
      if (p.mod === 'iv') {
        s += S.t(bx + 10, by + 18, 'Farmacocinética y fármacos IV en niños', { c: 'b k', renk: 'clin' });
        s += S.t(bx + 10, by + 37, '• Agua 70–75% (adulto 50–60%)', { c: 'k' });
        s += S.t(bx + 10, by + 55, '• Bupivacaína libre ↑ (unión a prot. ↓)', { c: 'k' });
        s += S.t(bx + 10, by + 73, '• Tiopental: 3–4 vs 5–6 mg/kg', { c: 'k' });
        s += S.t(bx + 10, by + 91, '• Propofol en UCI: ¡riesgo de SIP!', { c: 'k', renk: 'crit' });
      } else {
        s += S.t(bx + 10, by + 18, YAS_AD[p.yas], { c: 'b k', renk: 'accent' });
        s += S.t(bx + 10, by + 37, `Des: ${MAC_METIN.des[p.yas]}% · Sevo: ${MAC_METIN.sevo[p.yas]}%`, { c: 'k' });
        s += S.t(bx + 10, by + 55, `Iso: ${MAC_METIN.izo[p.yas]}% · Halo: ${MAC_METIN.hal[p.yas]}%`, { c: 'k' });
        s += S.t(bx + 10, by + 74, 'Sevo: recién nacido = lactante (3,2%)', { c: 'b k', renk: 'ok' });
        s += S.t(bx + 10, by + 92, 'VM/CRF ↑ → FA/FI ↑ rápido', { c: 'k m' });
      }
      return s;
    },
    okuma: (p) => {
      if (p.mod === 'sevo') {
        return `${YAS_AD[p.yas]}: la CAM del sevoflurano es de ${MAC_METIN.sevo[p.yas]}%; a diferencia de los demás halogenados, no se puede demostrar un aumento de la CAM entre el recién nacido y el lactante, y por su alto índice terapéutico se prefiere en la inducción [[K7 s. 1671, 1684–1685]].`;
      }
      if (p.mod === 'iv') {
        return `El agua corporal total del 70–75% en los recién nacidos aumenta el Vd de los fármacos hidrosolubles; la baja unión a proteínas incrementa la toxicidad de la bupivacaína libre, y la sedación prolongada con propofol en UCI no se recomienda por el síndrome de infusión de propofol (SIP) [[K7 s. 1683, 1685–1686]].`;
      }
      return `${YAS_AD[p.yas]}: desflurano ${MAC_METIN.des[p.yas]}%, sevoflurano ${MAC_METIN.sevo[p.yas]}%, isoflurano ${MAC_METIN.izo[p.yas]}%, halotano ${MAC_METIN.hal[p.yas]}% (Tabla 42–4; el N₂O parece reducir menos la CAM del sevoflurano/desflurano en el niño) [[K7 s. 1684]].`;
    }
  });

  /* ---------- 5) Kas gevşetici seçimi ve süksinilkolin güvenliği (dallanan karar ağacı) ---------- */
  VIZ.kl19a_kasgevsetici = (el) => SEKIL.adim(el, {
    baslik: 'Elección del relajante muscular pediátrico y algoritmo de seguridad de la succinilcolina',
    vb: [640, 365],
    vbDar: [360, 495],
    oto: false,
    ortak: (S, i) => {
      const dar = S.dar, x = S.w / 2, hw = dar ? 80 : 76;
      const eskenar = (cx, cy, metin, on) =>
        `<path d="M${cx} ${cy - 28} l${hw} 28 -${hw} 28 -${hw} -28 Z" style="fill:${S.renk(on ? 'accent-soft' : 'paper')};stroke:${S.renk(on ? 'accent' : 'muted')};stroke-width:${on ? 2.2 : 1.4};stroke-linejoin:round"/>`
        + S.t(cx, cy - (metin.length > 1 ? 3 : -4), metin, { a: 'middle', c: 'k b', lh: 14 });
      const kutu = (cx, y, w, h, metin, col, on) =>
        S.kutu(cx - w / 2, y, w, h, { yazi: metin, yc: 'k b', lh: 14, dolgu: on ? col + '-soft' : 'paper', renk: on ? col : 'line', w: on ? 2.2 : 1.4 });
      const lx = dar ? 92 : 162, rx = dar ? 268 : 484;
      let s = '';
      /* Karar 1 */
      s += eskenar(x, 38, ['¿ISR (estómago lleno) o', 'espasmo refractario?'], true);
      s += S.ok([ [x - hw, 38], [lx, 38], [lx, 90] ], { renk: i <= 1 ? 'ok' : 'muted', w: i <= 1 ? 2.6 : 1.5 });
      s += S.ok([ [x + hw, 38], [rx, 38], [rx, 90] ], { renk: i >= 2 ? 'warn' : 'muted', w: i >= 2 ? 2.6 : 1.5 });
      s += S.t(dar ? 18 : lx + 6, 31, 'No (rutina)', { c: 'k' }) + S.t(dar ? 342 : rx - 6, 31, 'Sí (urgencia)', { a: 'end', c: 'k b' });
      /* Sol dal: Karar 2 (Yenidoğan hepatik immatürite?) */
      s += eskenar(lx, 120, ['¿Recién nacido?', '(inmadurez hepática)'], i <= 1);
      const slx = 76, srx = 240;
      if (dar) {
        s += S.ok([ [lx - 40, 148], [86, 174] ], { renk: i === 1 ? 'basic' : 'muted', w: i === 1 ? 2.4 : 1.4 });
        s += kutu(86, 176, 156, 52, ['Atracurio / cisatrac.', 'Independiente del hígado'], 'basic', i === 1);
        s += S.ok([ [lx + 40, 148], [268, 174] ], { renk: i === 0 ? 'ok' : 'muted', w: i === 0 ? 2.4 : 1.4 });
        s += kutu(268, 176, 156, 52, ['Rocuronio 0,6 mg/kg IV', 'No despolarizante más rápido'], 'ok', i === 0);
      } else {
        s += S.ok([ [lx - hw, 120], [slx, 120], [slx, 184] ], { renk: i === 1 ? 'basic' : 'muted', w: i === 1 ? 2.6 : 1.5 });
        s += S.t(slx + 6, 158, 'Sí', { c: 'k' });
        s += kutu(slx, 186, 138, 54, ['Atracurio / cisatrac.', 'Independiente del hígado', '(DE95 0,25 / 0,05)'], 'basic', i === 1);
        s += S.ok([ [lx, 148], [lx, 170], [srx, 170], [srx, 184] ], { renk: i === 0 ? 'ok' : 'muted', w: i === 0 ? 2.6 : 1.5 });
        s += S.t(srx - 6, 164, 'No (niño mayor)', { a: 'end', c: 'k' });
        s += kutu(srx, 186, 146, 54, ['Rocuronio 0,6 mg/kg', 'Intubación rutinaria', 'Sugammadex + neuroestimulador'], 'ok', i === 0);
      }
      /* Sağ dal: Karar 3 (IV yol var mı?) */
      s += eskenar(rx, 120, ['¿Acceso venoso', 'disponible?'], i >= 2);
      if (dar) {
        s += S.ok([ [rx - 30, 148], [88, 258] ], { renk: i === 2 ? 'clin' : 'muted', w: i === 2 ? 2.4 : 1.4 });
        s += kutu(88, 260, 156, 62, ['IV: Roc 0,9–1,2', 'o atropina ≥0,1 mg +', 'Succ 2–3 / 1–1,5 mg/kg'], 'clin', i === 2);
        s += S.ok([ [rx + 30, 148], [268, 258] ], { renk: i === 2 ? 'warn' : 'muted', w: i === 2 ? 2.4 : 1.4 });
        s += kutu(268, 260, 156, 62, ['IM: Succ 4–6 (+atr 0,02)', '/ 2 intralingual o', 'Roc 1,0–1,5 mg/kg IM'], 'warn', i === 2);
      } else {
        const alx = 396, arx = 556;
        s += S.ok([ [rx - hw, 120], [alx, 120], [alx, 184] ], { renk: i === 2 ? 'clin' : 'muted', w: i === 2 ? 2.6 : 1.5 });
        s += S.t(alx + 6, 158, 'Sí', { c: 'k' });
        s += kutu(alx, 186, 142, 64, ['Roc 0,9–1,2 (≤90 min)', 'o atropina ≥0,1 + Succ', '(2–3 / 1–1,5 mg/kg)'], 'clin', i === 2);
        s += S.ok([ [rx, 148], [rx, 170], [arx, 170], [arx, 184] ], { renk: i === 2 ? 'warn' : 'muted', w: i === 2 ? 2.6 : 1.5 });
        s += S.t(arx - 4, 164, 'No', { a: 'end', c: 'k' });
        s += kutu(arx, 186, 144, 64, ['Succ 4–6 IM + atr 0,02', '/ 2 intralingual o', 'Roc 1,0–1,5 IM (3–4 min)'], 'warn', i === 2);
      }
      /* Alt güvenlik bandı: Hiperkalemik arrest + Geri döndürme */
      const ay = dar ? 344 : 272, ah = dar ? 138 : 82;
      s += S.kutu(14, ay, S.w - 28, ah, { dolgu: i === 3 ? 'crit-soft' : 'paper', renk: i === 3 ? 'crit' : 'line', r: 10, w: i === 3 ? 2.2 : 1.4 });
      s += S.t(26, ay + 22, 'Advertencia sobre la succinilcolina y reversión neuromuscular', { c: 'b k', renk: 'crit' });
      s += S.t(26, ay + 44, dar ? ['• Parada → tratar de inmediato la hiperpotasemia + RCP/CEC prolongadas', '• Evitar el uso rutinario en niños (riesgo ↑ con escoliosis por distrofia muscular)', '• Monitorizar con neuroestimulador periférico · Preferir sugammadex para roc/vec', '• Neostigmina 0,03–0,07 + anticolinérgico'] : ['• Parada tras succinilcolina → tratamiento inmediato de la hiperpotasemia + RCP prolongada, incluida la CEC si es necesario', '• La monitorización con neuroestimulador periférico es imprescindible · Preferir sugammadex para roc/vec · Neostigmina 0,03–0,07 mg/kg + anticolinérgico'], { c: 'k', lh: 19 });
      return s;
    },
    adimlar: [
      { ad: '1. Elección electiva rutinaria', metin: 'En los niños, con el corto tiempo de circulación el inicio de acción es hasta un 50% más rápido; en la intubación electiva rutinaria se evita la succinilcolina; muchos clínicos prefieren el rocuronio (0,6 mg/kg IV) [[K7 s. 1686–1688]].', ciz: () => '' },
      { ad: '2. Diferencia neonatal', metin: 'En el recién nacido, la inmadurez hepática prolonga el efecto del rocuronio, el vecuronio y el pancuronio, mientras que el atracurio (DE95 0,25) y el cisatracurio (0,05 mg/kg) conservan un efecto corto a intermedio [[K7 s. 1687–1688]].', ciz: () => '' },
      { ad: '3. ISR urgente / vías IM', metin: 'Las indicaciones generalmente aceptadas de la succinilcolina son la ISR con estómago lleno y el laringoespasmo que no responde a la ventilación con presión positiva; para evitar la parada sinusal se administra antes ≥0,1 mg de atropina; la dosis IV de succinilcolina es de 2–3 mg/kg en el lactante y de 1–1,5 mg/kg en el niño [[K7 s. 1671, 1686–1688]].', ciz: () => '' },
      { ad: '4. Parada y reversión', metin: 'En la parada cardiaca tras la succinilcolina se debe tratar de inmediato la hiperpotasemia y realizar una RCP/CEC prolongada; el bloqueo se monitoriza con un neuroestimulador periférico y, con rocuronio/vecuronio, se prefiere el sugammadex [[K7 s. 1671, 1688]].', ciz: () => '' }
    ]
  });
})();
