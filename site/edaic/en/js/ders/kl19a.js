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
    baslik: 'Sagittal anatomical comparison of the infant and adult upper airway',
    giris: 'Tap the numbered points to examine the anatomical differences between the infant upper airway (left section) and the adult upper airway (right section) [[K7 s. 1673–1674]].',
    gorunumler: [
      {
        ad: 'Infant (left) vs Adult (right)',
        resim: '../img/klinik/19a-havayolu.webp',
        en: 1024,
        boy: 765,
        noktalar: [
          { x: 425, y: 250, ad: 'Infant: proportionally large head', metin: 'In the infant the head is proportionally larger than in the adult [[K7 s. 1673]].' },
          { x: 160, y: 325, ad: 'Infant: narrow nasal passages (obligate nasal breathing until ~5 months)', metin: 'Because of the narrow nasal passages, neonates and young infants are obligate nasal breathers until about 5 months of age [[K7 s. 1670, 1673]].' },
          { x: 190, y: 405, ad: 'Infant: proportionally large tongue', metin: 'In the infant the tongue is proportionally larger than in the adult [[K7 s. 1673]].' },
          { x: 245, y: 447, ad: 'Infant: long epiglottis', metin: 'In the infant the epiglottis is longer than in the adult; the trachea and neck are shorter [[K7 s. 1673]].' },
          { x: 247, y: 492, ad: 'Infant: high anterior larynx (C4 level)', metin: 'The glottis lies at the C4 level in the infant and at C6 in the adult; the laryngeal inlet is therefore higher and more anterior [[K7 s. 1673]].' },
          { x: 252, y: 540, ad: 'Infant: narrowest point = cricoid cartilage (<5 years)', metin: 'Below 5 years of age the narrowest part of the airway is the subglottic cricoid ring; because of the small diameter, even 1 mm of oedema greatly reduces flow [[K7 s. 1673]].' },
          { x: 660, y: 395, ad: 'Adult: proportionally small tongue', metin: 'In the adult the tongue is proportionally smaller and the nasal passages are wider [[K7 s. 1673]].' },
          { x: 745, y: 500, ad: 'Adult: lower, more posterior larynx (C6); airway narrowest at glottis', metin: 'In the adult the glottis lies at the C6 vertebral level and the narrowest point of the airway is the glottic opening between the vocal cords [[K7 s. 1673]].' },
          { x: 752, y: 650, ad: 'Adult: longer trachea and neck', metin: 'In the adult the trachea and neck are longer and the tracheal diameter is wider; 1 mm of mucosal oedema narrows the cross-sectional area less than in the infant [[K7 s. 1673]].' }
        ]
      }
    ]
  });

  /* ---------- 2) Solunum mekaniği, trakea ödemi, hız bağımlı kalp debisi & ekstübasyon ---------- */
  VIZ.kl19a_solunum_kardiyo = (el) => SEKIL.sahne(el, {
    baslik: 'Respiratory mechanics, cardiac output and extubation risk in the neonate and infant',
    vb: [640, 320],
    vbDar: [360, 480],
    hareket: true,
    sure: 6,
    secenek: {
      id: 'sis',
      ad: 'Physiological axis',
      liste: [
        { d: 'sol', ad: 'Respiration & 1 mm oedema' },
        { d: 'kard', ad: 'Rate-dependent cardiac output' },
        { d: 'ekst', ad: 'Extubation & URTI' }
      ]
    },
    param: [{ id: 'kah', ad: 'Heart rate (in the cardiac view)', min: 60, max: 180, adim: 10, deger: 140, birim: '/min' }],
    ciz: (S, t, p) => {
      const dar = S.dar;
      let s = '';
      if (p.sis === 'sol') {
        const insp = 0.5 + 0.5 * Math.sin(t * 2.4);
        /* Sol panel: Bebek vs Erişkin akciğer ve göğüs duvarı kesiti */
        const ax = 16, ay = 14, aw = dar ? 328 : 302, ah = dar ? 216 : 292;
        s += S.kutu(ax, ay, aw, ah, { dolgu: 'paper', renk: 'line', r: 10 });
        s += S.t(ax + 14, ay + 22, 'Chest wall, FRC and O₂ consumption', { c: 'b k' });
        const cx1 = ax + aw * 0.28, cx2 = ax + aw * 0.74, cy = ay + 110;
        const rInf = 28 + insp * 5, rAd = 38 + insp * 9;
        /* Bebek akciğeri ve esnek kıkırdak kosta çizgisi (inspiryumda hafif içe çekilme) */
        const cekme = insp * 4;
        s += P(S, `M${f1(cx1 - 42 + cekme)} ${cy - 42} Q${f1(cx1 - 48 + cekme)} ${cy} ${f1(cx1 - 38 + cekme)} ${cy + 40} M${f1(cx1 + 42 - cekme)} ${cy - 42} Q${f1(cx1 + 48 - cekme)} ${cy} ${f1(cx1 + 38 - cekme)} ${cy + 40}`, { renk: 'warn', w: 3, kesik: true });
        s += P(S, `M${f1(cx1)} ${cy - 54} V${cy - 22}`, { renk: 'muted', w: 5 });
        s += P(S, `M${f1(cx1 - 4)} ${cy - 26} C${f1(cx1 - 24)} ${cy - 30} ${f1(cx1 - rInf)} ${cy + 16} ${f1(cx1 - 28)} ${cy + 34} Q${f1(cx1 - 12)} ${cy + 36} ${f1(cx1 - 4)} ${cy + 20} Z`, { dolgu: 'warn-soft', renk: 'warn', w: 1.8 });
        s += P(S, `M${f1(cx1 + 4)} ${cy - 26} C${f1(cx1 + 24)} ${cy - 30} ${f1(cx1 + rInf)} ${cy + 16} ${f1(cx1 + 28)} ${cy + 34} Q${f1(cx1 + 12)} ${cy + 36} ${f1(cx1 + 4)} ${cy + 20} Z`, { dolgu: 'warn-soft', renk: 'warn', w: 1.8 });
        s += S.t(cx1, cy + 56, 'Infant: low FRC', { a: 'middle', c: 'b k', renk: 'warn' });
        s += S.t(cx1, cy + 74, 'VO₂ 6–8 mL/kg/min', { a: 'middle', c: 'k', renk: 'crit' });
        /* Erişkin akciğer */
        s += P(S, `M${f1(cx2 - 50)} ${cy - 46} Q${f1(cx2 - 56)} ${cy} ${f1(cx2 - 46)} ${cy + 44} M${f1(cx2 + 50)} ${cy - 46} Q${f1(cx2 + 56)} ${cy} ${f1(cx2 + 46)} ${cy + 44}`, { renk: 'basic', w: 2.6 });
        s += P(S, `M${f1(cx2)} ${cy - 54} V${cy - 22}`, { renk: 'muted', w: 6 });
        s += P(S, `M${f1(cx2 - 4)} ${cy - 28} C${f1(cx2 - 28)} ${cy - 34} ${f1(cx2 - rAd)} ${cy + 20} ${f1(cx2 - 34)} ${cy + 40} Q${f1(cx2 - 14)} ${cy + 42} ${f1(cx2 - 4)} ${cy + 24} Z`, { dolgu: 'basic-soft', renk: 'basic', w: 1.8 });
        s += P(S, `M${f1(cx2 + 4)} ${cy - 28} C${f1(cx2 + 28)} ${cy - 34} ${f1(cx2 + rAd)} ${cy + 20} ${f1(cx2 + 34)} ${cy + 40} Q${f1(cx2 + 14)} ${cy + 42} ${f1(cx2 + 4)} ${cy + 24} Z`, { dolgu: 'basic-soft', renk: 'basic', w: 1.8 });
        s += S.t(cx2, cy + 56, 'Adult: high FRC', { a: 'middle', c: 'b k', renk: 'basic' });
        s += S.t(cx2, cy + 74, 'VO₂ 3–4 mL/kg/min', { a: 'middle', c: 'k', renk: 'muted' });
        s += S.t(ax + aw / 2, cy + 98, 'TV and dead space per kg ≈ constant', { a: 'middle', c: 'k m' });
        if (!dar) {
          s += S.rozet(ax + aw / 2, ay + ah - 22, 'Alveoli mature at ~8 years · Hypoxia may depress breathing', { dolgu: 'crit-soft', renk: 'crit', w: aw - 16 });
        }
        /* Sağ / alt panel: 1 mm mukoza ödeminin trakea kesit alanına etkisi */
        const rx = dar ? 16 : 332, ry = dar ? 242 : 14, rw = dar ? 328 : 292, rh = dar ? 224 : 292;
        s += S.kutu(rx, ry, rw, rh, { dolgu: 'paper', renk: 'line', r: 10 });
        s += S.t(rx + 14, ry + 22, 'Effect of 1 mm of mucosal oedema on the lumen', { c: 'b k' });
        const tx1 = rx + rw * 0.27, tx2 = rx + rw * 0.73, ty = ry + 102;
        const odem = 0.5 + 0.5 * Math.sin(t * 1.8);
        /* Bebek küçük halka (dış r=24, ödemle iç r=10..20) */
        s += C(S, tx1, ty, 24, { dolgu: 'crit-soft', renk: 'crit', w: 2 });
        s += C(S, tx1, ty, 20 - odem * 10, { dolgu: 'paper', renk: 'ink', w: 1.6 });
        s += S.t(tx1, ty + 44, 'Infant trachea', { a: 'middle', c: 'b k' });
        s += S.t(tx1, ty + 62, 'Cross-sectional area markedly reduced', { a: 'middle', c: 'k', renk: 'crit' });
        /* Erişkin geniş halka (dış r=42, ödemle iç r=34..38) */
        s += C(S, tx2, ty, 42, { dolgu: 'basic-soft', renk: 'basic', w: 2 });
        s += C(S, tx2, ty, 38 - odem * 6, { dolgu: 'paper', renk: 'ink', w: 1.6 });
        s += S.t(tx2, ty + 56, 'Adult trachea', { a: 'middle', c: 'b k' });
        s += S.t(tx2, ty + 74, 'Narrowing is relatively small', { a: 'middle', c: 'k', renk: 'muted' });
        s += S.rozet(rx + rw / 2, ry + rh - 22, 'Few type I muscle fibres → diaphragm tires quickly', { dolgu: 'warn-soft', renk: 'warn', w: rw - 18 });
        return s;
      }
      if (p.sis === 'kard') {
        const kah = p.kah;
        const beat = Math.pow(Math.max(0, Math.sin(t * (kah / 30))), 4);
        const ax = 16, ay = 14, aw = dar ? 328 : 310, ah = dar ? 216 : 292;
        s += S.kutu(ax, ay, aw, ah, { dolgu: 'paper', renk: 'line', r: 10 });
        s += S.t(ax + 14, ay + 22, 'Immature stiff left ventricle (fixed stroke volume)', { c: 'b k' });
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
        s += S.t(hx, hy + 94, `HR: ${kah}/min (neonatal baseline ~140/min)`, { a: 'middle', c: 'b k', renk: kah < 100 ? 'crit' : 'ok' });
        /* Sağ / alt panel: Kalp debisi göstergesi ve hipovolemi ipucu */
        const rx = dar ? 16 : 340, ry = dar ? 242 : 14, rw = dar ? 328 : 284, rh = dar ? 224 : 292;
        s += S.kutu(rx, ry, rw, rh, { dolgu: 'paper', renk: 'line', r: 10 });
        s += S.t(rx + 14, ry + 22, 'Cardiac output = Stroke volume (fixed) × HR', { c: 'b k' });
        const debiOran = S.clamp((kah - 40) / 150, 0.12, 0.96);
        const barX = rx + 18, barY = ry + 48, barW = rw - 36;
        s += S.kutu(barX, barY, barW, 20, { dolgu: 'paper', renk: 'line', r: 10 });
        s += S.kutu(barX, barY, Math.max(16, barW * debiOran), 20, { dolgu: kah < 100 ? 'crit' : 'ok', renk: kah < 100 ? 'crit' : 'ok', r: 10 });
        s += S.t(barX, barY + 42, kah < 100 ? 'Bradycardia → abrupt fall in output / risk of asystole' : 'Adequate HR → cardiac output maintained', { c: 'b k', renk: kah < 100 ? 'crit' : 'ok' });
        s += S.t(barX, barY + 68, '• Vagal stimulation, hypoxia or overdose causes bradycardia', { c: 'k' });
        s += S.t(barX, barY + 88, '• Immature baroreceptors & blunted catecholamine response', { c: 'k' });
        s += S.t(barX, barY + 108, '• Myocardium is highly sensitive to volatiles & opioids', { c: 'k' });
        s += S.rozet(rx + rw / 2, ry + rh - 24, 'Hypovolaemia: hypotension WITHOUT tachycardia may occur', { dolgu: 'warn-soft', renk: 'warn', w: rw - 20 });
        return s;
      }
      /* ekst: Anestezi derinlik skalası ve glottis laringospazm animasyonu */
      const ph = (t % 6) / 6;
      const duzlem = ph < 0.33 ? 0 : ph < 0.68 ? 1 : 2; // 0: derin, 1: geçiş (spazm), 2: tam uyanık
      const bx = 18, by = 18, bw = S.w - 36, bh = dar ? 442 : 284;
      s += S.kutu(bx, by, bw, bh, { dolgu: 'paper', renk: 'line', r: 10 });
      s += S.t(bx + 16, by + 24, 'Extubation plane and risk of laryngospasm (schematic)', { c: 'b k' });
      const sx = bx + 20, sw = bw - 40, sy = by + 54;
      s += S.kutu(sx, sy, sw * 0.32, 26, { dolgu: 'ok-soft', renk: 'ok', r: 6 });
      s += S.kutu(sx + sw * 0.33, sy, sw * 0.34, 26, { dolgu: 'crit-soft', renk: 'crit', r: 6 });
      s += S.kutu(sx + sw * 0.68, sy, sw * 0.32, 26, { dolgu: 'ok-soft', renk: 'ok', r: 6 });
      s += S.t(sx + sw * 0.16, sy + 18, 'Deep anaesthesia', { a: 'middle', c: 'b k', renk: 'ok' });
      s += S.t(sx + sw * 0.50, sy + 18, 'Light transitional plane (!)', { a: 'middle', c: 'b k', renk: 'crit' });
      s += S.t(sx + sw * 0.84, sy + 18, 'Fully awake', { a: 'middle', c: 'b k', renk: 'ok' });
      const indX = sx + ph * sw;
      s += P(S, `M${f1(indX)} ${sy - 6} l-6 -10 h12 Z`, { dolgu: duzlem === 1 ? 'crit' : 'ok', renk: 'ink', w: 1 });
      /* Ses telleri (glottis) kesiti */
      const gx = dar ? S.w / 2 : bx + bw * 0.28, gy = by + 178;
      const gap = duzlem === 1 ? 3 : 20;
      s += C(S, gx, gy, 54, { dolgu: 'clin-soft', renk: 'clin', w: 2 });
      s += P(S, `M${gx - 6} ${gy - 42} Q${gx - 28 + (20 - gap)} ${gy} ${gx - 6} ${gy + 42} L${gx - 42} ${gy} Z`, { dolgu: 'paper', renk: 'clin', w: 2 });
      s += P(S, `M${gx + 6} ${gy - 42} Q${gx + 28 - (20 - gap)} ${gy} ${gx + 6} ${gy + 42} L${gx + 42} ${gy} Z`, { dolgu: 'paper', renk: 'clin', w: 2 });
      s += EL(S, gx, gy, gap, 32, { dolgu: duzlem === 1 ? 'crit' : 'ok-soft', renk: duzlem === 1 ? 'crit' : 'ok', w: 1.6 });
      s += S.t(gx, gy + 72, duzlem === 1 ? 'Risk of laryngospasm!' : 'Glottis open / safe end', { a: 'middle', c: 'b k', renk: duzlem === 1 ? 'crit' : 'ok' });
      /* Sağ / alt uyarılar */
      const ix = dar ? bx + 20 : bx + bw * 0.52, iy = dar ? by + 276 : by + 114;
      s += S.t(ix, iy, 'If viral URTI within the last 2–4 weeks:', { c: 'b k', renk: 'warn' });
      s += S.t(ix, iy + 24, '• Risk of wheezing ↑', { c: 'k' });
      s += S.t(ix, iy + 44, '• Risk of laryngospasm ↑', { c: 'k' });
      s += S.t(ix, iy + 64, '• Hypoxaemia and atelectasis ↑', { c: 'k' });
      s += S.t(ix, iy + 92, 'General anaesthesia risk is inversely related to age', { c: 'k m' });
      return s;
    },
    metin: (p) => {
      if (p.sis === 'sol') return 'Low FRC and a high O₂ consumption of 6–8 mL/kg/min cause rapid hypoxaemia during apnoea; in a small trachea, 1 mm of oedema dramatically reduces flow [[K7 s. 1670, 1673]].';
      if (p.sis === 'kard') return 'Because stroke volume is fixed in the immature ventricle, cardiac output depends directly on heart rate; hypovolaemia may present as hypotension without tachycardia [[K7 s. 1675–1676]].';
      return 'A viral URTI within the preceding 2–4 weeks increases the risk of wheezing, laryngospasm, hypoxaemia and atelectasis after GA + ETT; the patient is extubated either when fully awake or under deep anaesthesia [[K7 s. 1671–1672]].';
    }
  });

  /* ---------- 3) Termoregülasyon, nemlendirme, mikrodamla büret ve sıvı disiplini (SEKIL.cizim) ---------- */
  VIZ.kl19a_termo_renal = (el) => SEKIL.cizim(el, {
    baslik: 'Paediatric heat-conservation equipment, microdrip burette and low-dead-space line',
    giris: 'Tap the numbered points to examine the protective equipment used because of the large surface area per kilogram and the narrow margin for fluid error [[K7 s. 1670–1672, 1676–1677]].',
    gorunumler: [
      {
        ad: 'Heat and fluid conservation station',
        resim: '../img/klinik/19a-isi-buret.webp',
        en: 1024,
        boy: 687,
        noktalar: [
          { x: 270, y: 500, ad: 'Convective warming blanket', metin: 'Because of the large surface area/kg, thin skin and little fat, heat loss is rapid; even mild hypothermia causes increased PVR, arrhythmias, respiratory depression and delayed emergence [[K7 s. 1671, 1676–1677]].' },
          { x: 560, y: 425, ad: 'Forced-air warming unit & ambient temperature', metin: 'An inadequately warmed operating theatre increases heat loss; brown-fat thermogenesis (non-shivering) is limited in the premature/sick infant and is inhibited by volatiles [[K7 s. 1676–1677]].' },
          { x: 426, y: 205, ad: 'Heated and humidified breathing circuit', metin: 'Cold, unhumidified anaesthetic gases increase heat loss; dry gas is one of the factors that increase heat loss, so a heated–humidified circuit makes sense [[K7 s. 1670, 1676]].' },
          { x: 340, y: 312, ad: 'Temperature probe', metin: 'Because the risk of malignant hyperthermia and of perioperative hypothermia/hyperthermia is higher, temperature must be monitored closely [[K7 s. 1672]].' },
          { x: 830, y: 235, ad: 'In-line IV fluid warmer', metin: 'IV and irrigation fluids at room temperature aggravate hypothermia; warmed fluids are therefore used [[K7 s. 1670, 1676]].' },
          { x: 790, y: 340, ad: 'Microdrip burette (kidney & glucose)', metin: 'A burette with a microdrip chamber allows accurate measurement; the margin for fluid error is narrow. Although the kidney approaches normal function at 6 months, full maturation may take up to 2 years (in the premature infant Na, HCO₃, glucose handling and concentrating ability are poor). Premature infants, SGA infants, infants on TPN and infants of diabetic mothers are at risk of hypoglycaemia [[K7 s. 1677]].' },
          { x: 840, y: 445, ad: 'Programmable pump & short low-dead-space line', metin: 'Because the margin for error is narrow in young children, a programmable pump or microdrip burette helps ensure accurate measurement; drugs are flushed through a low-dead-space line to avoid unnecessary fluid load [[K7 s. 1672, 1677]].' }
        ]
      }
    ]
  });

  /* ---------- 4) Pediatrik MAC eğrileri (Tablo 42–4) & PK özeti (SEKIL.grafik) ---------- */
  const YAS_AD = ['Neonate (0–1 month)', 'Infant (1–12 months)', 'Young child (2–12 years)', 'Adult'];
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
    baslik: 'Approximate paediatric MAC values by age (Table 42–4) and PK differences',
    vb: [640, 340],
    vbDar: [380, 420],
    x: { min: 0, max: 3, ad: 'Age group (0: Neonate · 1: Infant · 2: Child · 3: Adult)', adimlar: [0, 1, 2, 3] },
    y: { min: 0, max: 16, ad: 'MAC (% atm)', adimlar: [0, 2, 4, 6, 8, 10, 12, 14] },
    secenek: {
      id: 'mod',
      ad: 'Focus',
      liste: [
        { d: 'tumu', ad: 'All volatiles (MAC)' },
        { d: 'sevo', ad: 'Sevoflurane exception' },
        { d: 'iv', ad: 'IV agent & compartment difference' }
      ]
    },
    param: [{ id: 'yas', ad: 'Age group', min: 0, max: 3, adim: 1, deger: 1, birim: '' }],
    dikey: (p) => [{ x: p.yas, ad: YAS_AD[p.yas].split(' ')[0], renk: 'accent' }],
    egriler: [
      { f: (x) => interp(MAC_VERI.des, x), ad: 'Desflurane', adYer: 0.72, renk: 'warn', w: 2.4, goster: (p) => p.mod !== 'sevo' },
      { f: (x) => interp(MAC_VERI.sevo, x), ad: 'Sevoflurane (plateau!)', adYer: 0.22, renk: 'ok', w: 3.4 },
      { f: (x) => interp(MAC_VERI.izo, x), ad: 'Isoflurane', adYer: 0.50, renk: 'basic', w: 2.2, goster: (p) => p.mod !== 'sevo' },
      { f: (x) => interp(MAC_VERI.hal, x), ad: 'Halothane', adYer: 0.85, renk: 'muted', kesik: true, w: 2.0, goster: (p) => p.mod !== 'sevo' }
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
        s += S.t(bx + 10, by + 18, 'Paediatric PK & IV agents', { c: 'b k', renk: 'clin' });
        s += S.t(bx + 10, by + 37, '• Water 70–75% (adult 50–60%)', { c: 'k' });
        s += S.t(bx + 10, by + 55, '• Free bupivacaine ↑ (protein binding ↓)', { c: 'k' });
        s += S.t(bx + 10, by + 73, '• Thiopental: 3–4 vs 5–6 mg/kg', { c: 'k' });
        s += S.t(bx + 10, by + 91, '• Propofol in ICU: risk of PRIS!', { c: 'k', renk: 'crit' });
      } else {
        s += S.t(bx + 10, by + 18, YAS_AD[p.yas], { c: 'b k', renk: 'accent' });
        s += S.t(bx + 10, by + 37, `Des: ${MAC_METIN.des[p.yas]}% · Sevo: ${MAC_METIN.sevo[p.yas]}%`, { c: 'k' });
        s += S.t(bx + 10, by + 55, `Iso: ${MAC_METIN.izo[p.yas]}% · Hal: ${MAC_METIN.hal[p.yas]}%`, { c: 'k' });
        s += S.t(bx + 10, by + 74, 'Sevo: neonate = infant (3.2%)', { c: 'b k', renk: 'ok' });
        s += S.t(bx + 10, by + 92, 'MV/FRC ↑ → rapid rise in FA/FI', { c: 'k m' });
      }
      return s;
    },
    okuma: (p) => {
      if (p.mod === 'sevo') {
        return `${YAS_AD[p.yas]}: the MAC of sevoflurane is ${MAC_METIN.sevo[p.yas]}%; unlike the other halogenated agents, no increase in MAC between neonates and infants can be demonstrated, and because of its high therapeutic index it is preferred for induction [[K7 s. 1671, 1684–1685]].`;
      }
      if (p.mod === 'iv') {
        return `In neonates, total body water of 70–75% increases the Vd of water-soluble drugs. Reduced protein binding increases the free fraction of bupivacaine and the risk of toxicity, and prolonged propofol sedation in the ICU is not recommended because of PRIS [[K7 s. 1683, 1685–1686]].`;
      }
      return `${YAS_AD[p.yas]}: Desflurane ${MAC_METIN.des[p.yas]}%, Sevoflurane ${MAC_METIN.sevo[p.yas]}%, Isoflurane ${MAC_METIN.izo[p.yas]}%, Halothane ${MAC_METIN.hal[p.yas]}% (Table 42–4; N₂O appears to lower the MAC of sevoflurane/desflurane less in children) [[K7 s. 1684]].`;
    }
  });

  /* ---------- 5) Kas gevşetici seçimi ve süksinilkolin güvenliği (dallanan karar ağacı) ---------- */
  VIZ.kl19a_kasgevsetici = (el) => SEKIL.adim(el, {
    baslik: 'Choice of paediatric muscle relaxant and suxamethonium safety algorithm',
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
      s += eskenar(x, 38, ['Full-stomach RSI /', 'refractory laryngospasm?'], true);
      s += S.ok([ [x - hw, 38], [lx, 38], [lx, 90] ], { renk: i <= 1 ? 'ok' : 'muted', w: i <= 1 ? 2.6 : 1.5 });
      s += S.ok([ [x + hw, 38], [rx, 38], [rx, 90] ], { renk: i >= 2 ? 'warn' : 'muted', w: i >= 2 ? 2.6 : 1.5 });
      s += S.t(dar ? 18 : lx + 6, 31, 'No (routine)', { c: 'k' }) + S.t(dar ? 342 : rx - 6, 31, 'Yes (emergency)', { a: 'end', c: 'k b' });
      /* Sol dal: Karar 2 (Yenidoğan hepatik immatürite?) */
      s += eskenar(lx, 120, ['Neonate?', '(hepatic immat.)'], i <= 1);
      const slx = 76, srx = 240;
      if (dar) {
        s += S.ok([ [lx - 40, 148], [86, 174] ], { renk: i === 1 ? 'basic' : 'muted', w: i === 1 ? 2.4 : 1.4 });
        s += kutu(86, 176, 156, 52, ['Atracurium / cisatrac.', 'Liver-independent'], 'basic', i === 1);
        s += S.ok([ [lx + 40, 148], [268, 174] ], { renk: i === 0 ? 'ok' : 'muted', w: i === 0 ? 2.4 : 1.4 });
        s += kutu(268, 176, 156, 52, ['Rocuronium 0.6 mg/kg IV', 'Fastest onset among non-depolarising agents'], 'ok', i === 0);
      } else {
        s += S.ok([ [lx - hw, 120], [slx, 120], [slx, 184] ], { renk: i === 1 ? 'basic' : 'muted', w: i === 1 ? 2.6 : 1.5 });
        s += S.t(slx + 6, 158, 'Yes', { c: 'k' });
        s += kutu(slx, 186, 138, 54, ['Atracurium / cisatrac.', 'Liver-independent', '(ED95 0.25 / 0.05)'], 'basic', i === 1);
        s += S.ok([ [lx, 148], [lx, 170], [srx, 170], [srx, 184] ], { renk: i === 0 ? 'ok' : 'muted', w: i === 0 ? 2.6 : 1.5 });
        s += S.t(srx - 6, 164, 'No (older child)', { a: 'end', c: 'k' });
        s += kutu(srx, 186, 146, 54, ['Rocuronium 0.6 mg/kg', 'Routine intubation', 'Sugammadex + PNS'], 'ok', i === 0);
      }
      /* Sağ dal: Karar 3 (IV yol var mı?) */
      s += eskenar(rx, 120, ['IV access', 'available?'], i >= 2);
      if (dar) {
        s += S.ok([ [rx - 30, 148], [88, 258] ], { renk: i === 2 ? 'clin' : 'muted', w: i === 2 ? 2.4 : 1.4 });
        s += kutu(88, 260, 156, 62, ['IV: Roc 0.9–1.2', 'or ≥0.1 mg atropine +', 'Sux 2–3 / 1–1.5 mg/kg'], 'clin', i === 2);
        s += S.ok([ [rx + 30, 148], [268, 258] ], { renk: i === 2 ? 'warn' : 'muted', w: i === 2 ? 2.4 : 1.4 });
        s += kutu(268, 260, 156, 62, ['IM: Sux 4–6 (+atr 0.02)', '/ 2 intralingual ya da', 'Roc 1.0–1.5 mg/kg IM'], 'warn', i === 2);
      } else {
        const alx = 396, arx = 556;
        s += S.ok([ [rx - hw, 120], [alx, 120], [alx, 184] ], { renk: i === 2 ? 'clin' : 'muted', w: i === 2 ? 2.6 : 1.5 });
        s += S.t(alx + 6, 158, 'Yes', { c: 'k' });
        s += kutu(alx, 186, 142, 64, ['Roc 0.9–1.2 (≤90 min)', 'or ≥0.1 atropine + Sux', '(2–3 / 1–1,5 mg/kg)'], 'clin', i === 2);
        s += S.ok([ [rx, 148], [rx, 170], [arx, 170], [arx, 184] ], { renk: i === 2 ? 'warn' : 'muted', w: i === 2 ? 2.6 : 1.5 });
        s += S.t(arx - 4, 164, 'No', { a: 'end', c: 'k' });
        s += kutu(arx, 186, 144, 64, ['Sux 4–6 IM + atr 0.02', '/ 2 intralingual ya da', 'Roc 1.0–1.5 IM (3–4 min)'], 'warn', i === 2);
      }
      /* Alt güvenlik bandı: Hiperkalemik arrest + Geri döndürme */
      const ay = dar ? 344 : 272, ah = dar ? 138 : 82;
      s += S.kutu(14, ay, S.w - 28, ah, { dolgu: i === 3 ? 'crit-soft' : 'paper', renk: i === 3 ? 'crit' : 'line', r: 10, w: i === 3 ? 2.2 : 1.4 });
      s += S.t(26, ay + 22, 'Suxamethonium warning & neuromuscular reversal', { c: 'b k', renk: 'crit' });
      s += S.t(26, ay + 44, dar ? ['• Arrest → treat hyperkalaemia immediately + prolonged CPR/CPB', '• Avoid routine use in children (risk ↑ with scoliosis due to muscular dystrophy)', '• PNS monitoring · Sugammadex preferred for Roc/vec', '• Neostigmine 0.03–0.07 + anticholinergic'] : ['• Arrest after suxamethonium → immediate treatment of hyperkalaemia + prolonged CPR, including CPB if necessary', '• PNS monitoring essential · Sugammadex preferred for Roc/vec · Neostigmine 0.03–0.07 mg/kg + anticholinergic'], { c: 'k', lh: 19 });
      return s;
    },
    adimlar: [
      { ad: '1. Routine elective choice', metin: 'In children, because of the short circulation time, onset is up to 50% faster; suxamethonium is avoided for routine elective intubation; many clinicians prefer rocuronium (0.6 mg/kg IV) [[K7 s. 1686–1688]].', ciz: () => '' },
      { ad: '2. Neonatal difference', metin: 'In the neonate, hepatic immaturity prolongs the action of rocuronium, vecuronium and pancuronium, whereas atracurium (ED95 0.25) and cisatracurium (0.05 mg/kg) retain a short-to-intermediate duration of action [[K7 s. 1687–1688]].', ciz: () => '' },
      { ad: '3. Emergency RSI / IM routes', metin: 'The generally accepted indications for suxamethonium are full-stomach RSI and laryngospasm unresponsive to PPV; ≥0.1 mg atropine is given beforehand to prevent sinus arrest; IV suxamethonium is 2–3 mg/kg in infants and 1–1.5 mg/kg in children [[K7 s. 1671, 1686–1688]].', ciz: () => '' },
      { ad: '4. Arrest & reversal', metin: 'Cardiac arrest after suxamethonium requires immediate treatment of hyperkalaemia + prolonged CPR/CPB; the block is monitored with PNS and sugammadex is preferred for rocuronium/vecuronium [[K7 s. 1671, 1688]].', ciz: () => '' }
    ]
  });
})();
