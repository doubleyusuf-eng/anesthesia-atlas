(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak çizim yardımcıları ---------- */
  const P = (S, d, fill, stroke, w = 2, ek = '') =>
    `<path d="${d}" style="fill:${S.renk(fill)};stroke:${S.renk(stroke)};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ek}"/>`;
  const boru = (S, d, renk, w) => P(S, d, 'none', renk, w) + P(S, d, 'none', renk + '-soft', w - 4);
  const ort = { a: 'middle' };
  /* mermi biçimli ventrikül boşluğu: düz taban (kapak düzlemi) yT, apeks yT+L */
  function mermi(S, xc, yT, w, L, adx = 0) {
    const f = S.f, yA = yT + L;
    return `M${f(xc - w)} ${f(yT)} C${f(xc - w)} ${f(yT + L * 0.62)} ${f(xc + adx - w * 0.55)} ${f(yA)} ${f(xc + adx)} ${f(yA)} C${f(xc + adx + w * 0.55)} ${f(yA)} ${f(xc + w)} ${f(yT + L * 0.62)} ${f(xc + w)} ${f(yT)} Z`;
  }
  const elips = (S, cx, cy, rx, ry) => `M${S.f(cx - rx)} ${S.f(cy)} a${S.f(rx)} ${S.f(ry)} 0 1 0 ${S.f(2 * rx)} 0 a${S.f(rx)} ${S.f(ry)} 0 1 0 ${S.f(-2 * rx)} 0 Z`;
  const sistolFaz = (t, T) => (1 - Math.cos((2 * Math.PI * t) / T)) / 2;
  /* yatay gösterge: ölçek, hedef bandı, ibre */
  function gosterge(S, x, y, w, o) {
    const X = (v) => x + ((v - o.min) / (o.max - o.min)) * w;
    let s = S.kutu(x, y, w, 12, { r: 6, dolgu: 'paper', renk: 'line' });
    if (o.bant) s += S.kutu(X(o.bant[0]), y, X(o.bant[1]) - X(o.bant[0]), 12, { r: 4, dolgu: o.bantRenk || 'ok-soft', renk: o.bantCizgi || 'ok' });
    (o.isaret || []).forEach((v) => { s += S.cizgi([[X(v), y + 12], [X(v), y + 18]], { renk: 'muted', w: 1.2 }) + S.t(X(v), y + 32, String(v), { a: 'middle', c: 'k m' }); });
    const xv = X(S.clamp(o.deger, o.min, o.max));
    s += P(S, `M${S.f(xv)} ${y - 2} l-7 -11 h14 Z`, o.renk || 'accent', 'paper', 1.2);
    if (o.ad) s += S.t(x, y - 10, o.ad, { c: 'b k' });
    return s;
  }

  /* TEE orta özofageal dört boşluk görünümü (şematik): sektör, atriyumlar, RV, LV */
  function teeKalp(S, cx, top, k, h, t, renkler) {
    const R = 218 * k, ac = 42 * Math.PI / 180, f = S.f;
    const sx = R * Math.sin(ac), sy = R * Math.cos(ac);
    const sek = `M${f(cx)} ${f(top)} L${f(cx - sx)} ${f(top + sy)} A${f(R)} ${f(R)} 0 0 0 ${f(cx + sx)} ${f(top + sy)} Z`;
    const T = 0.9, c = sistolFaz(t, T);
    const yT = top + 112 * k;
    const wL = 34 * k * h.lv * (1 - h.efL * c), LL = 104 * k * h.lv * (1 - h.efL * c * 0.55);
    const xL = cx + 5 * k + wL, duvL = 8 * k * (1 + h.efL * 1.8 * c);
    const wR = 27 * k * h.rv * (1 - h.efR * c), LR = 90 * k * h.rv * (1 - h.efR * c * 0.55);
    const xR = cx - 5 * k - wR, duvR = 5 * k * (1 + h.efR * 1.5 * c);
    let s = `<defs><clipPath id="kl04d-tee-k"><path d="${sek}"/></clipPath></defs>`;
    s += P(S, sek, 'basic-soft', 'line', 1.4, ';opacity:.55');
    s += '<g clip-path="url(#kl04d-tee-k)">';
    // atriyumlar (sektörün tepesine yakın)
    s += P(S, elips(S, cx + 34 * k, top + 80 * k, 30 * k, 26 * k), 'paper', 'clin', 3 * k + 1);
    s += P(S, elips(S, cx - 30 * k, top + 84 * k, 25 * k, 23 * k), 'paper', 'clin', 3 * k + 1);
    // ventriküller: dış duvar + boşluk
    s += P(S, mermi(S, xR, yT, wR + duvR, LR + duvR, (wR + duvR) * 0.35), renkler.rvD, renkler.rv, 1.6);
    s += P(S, mermi(S, xR, yT, wR, LR, wR * 0.35), 'paper', 'none', 0);
    s += P(S, mermi(S, xL, yT, wL + duvL, LL + duvL), renkler.lvD, renkler.lv, 1.6);
    s += P(S, mermi(S, xL, yT, wL, LL), 'paper', 'none', 0);
    // kapaklar: diyastolde açık, sistolde kapalı
    const ac2 = 1 - c;
    const yap = (x0, x1) => {
      const m = (x0 + x1) / 2, d = ac2 * 18 * k;
      return P(S, `M${f(x0)} ${f(yT)} L${f(m - 2 - d * 0.2)} ${f(yT + 4 * k + d)}`, 'none', 'ink', 2) + P(S, `M${f(x1)} ${f(yT)} L${f(m + 2 + d * 0.2)} ${f(yT + 4 * k + d)}`, 'none', 'ink', 2);
    };
    s += yap(xL - wL, xL + wL) + yap(xR - wR, xR + wR);
    s += '</g>';
    s += S.t(cx + 34 * k, top + 85 * k, 'LA', { a: 'middle', c: 'b k' }) + S.t(cx - 30 * k, top + 89 * k, 'RA', { a: 'middle', c: 'b k' });
    s += S.t(xL, yT + LL * 0.55, 'LV', { a: 'middle', c: 'b' }) + S.t(xR + wR * 0.1, yT + LR * 0.55, 'RV', { a: 'middle', c: 'b' });
    return s;
  }

  /* ---------- 1) Tablo 22-2: KPB'den ayırma hemodinamik alt grupları ---------- */
  const GRUP = {
    g1: {
      ad: 'Group I · Strong', renk: 'ok', tedavi: 'No treatment needed: wean from CPB immediately',
      h: { lv: 1, rv: 1, efL: 0.2, efR: 0.18 }, prof: [[1, 1], [1, 1], [1, 1], [1, 1], [1, 1]],
      metin: 'Group I patients with good ventricular function quickly achieve good blood pressure and cardiac output; in Table 22–2 all values are normal and treatment is "None", and the patient can be weaned from CPB immediately. [[K7 s. 857–858]]'
    },
    g2: {
      ad: 'Group II · Hypovolaemic', renk: 'warn', tedavi: 'Volume (bolus via aortic cannula)',
      h: { lv: 0.76, rv: 0.78, efL: 0.26, efR: 0.22 }, prof: [[0, 0], [0, 0], [0, 0], [0, 0], [0, 2]],
      metin: 'Hypovolaemic patients with preserved myocardial function respond rapidly to a blood bolus through the aortic cannula, and most maintain good BP and output with an LV filling pressure <10–15 mmHg; if filling pressure rises without an increase in BP/output with volume, suspect ventricular dysfunction (TEE makes the diagnosis easier). [[K7 s. 858]]'
    },
    g3a: {
      ad: 'Group IIIA · LV failure', renk: 'crit', tedavi: 'Inotrope; IABP, LVAD',
      h: { lv: 1.3, rv: 1, efL: 0.05, efR: 0.14 }, prof: [[0, 0], [1, 2], [2, 2], [0, 0], [0, 2]],
      metin: 'If the heart contracts sluggishly and progressively dilates during weaning, CPB is restarted and an inotrope is given (adrenaline, dopamine, dobutamine; milrinone if there is no response or if EF was poor from the outset); with high SVR, afterload is reduced with nitroprusside, clevidipine or milrinone, and if drugs are insufficient an IABP or LVAD is considered. [[K7 s. 858–859]]'
    },
    g3b: {
      ad: 'Group IIIB · RV failure', renk: 'crit', tedavi: 'Inotrope, pulmonary vasodilator; RVAD',
      h: { lv: 0.92, rv: 1.45, efL: 0.14, efR: 0.05 }, prof: [[0, 0], [2, 2], [1, 2], [0, 0], [1, 2]],
      metin: 'In Group IIIB right ventricular failure the CVP is high and TEE shows a dilated RV; treatment is inotropes, pulmonary vasodilators (inhaled NO, PGE1 or inhaled milrinone) and, in resistant cases, an RVAD; ischaemia, valve dysfunction and shunts must always be looked for in low output. [[K7 s. 858–859]][[K7 s. 861]]'
    },
    g4: {
      ad: 'Group IV · Vasodilated', renk: 'basic', tedavi: 'Vasoconstrictor, volume',
      h: { lv: 0.86, rv: 0.86, efL: 0.32, efR: 0.28 }, prof: [[0, 0], [0, 1], [0, 1], [2, 2], [0, 0]],
      metin: 'Hyperdynamic patients separate quickly from CPB but are hypotensive with very low SVR, good contractility and often a low haematocrit (<22%); off CPB, arterial pressure is raised with diuresis, red cell transfusions and vasoconstrictors. [[K7 s. 858]]'
    }
  };
  const PROF_AD = ['Blood pressure', 'CVP', 'PCWP', 'Cardiac output', 'SVR'];

  function profil(S, x, y, w, g, sat) {
    const z = w / 3, bolge = ['Low', 'Normal', 'High'];
    let s = '';
    bolge.forEach((b, i) => { s += S.t(x + z * i + z / 2, y - 8, b, { a: 'middle', c: 'k m' }); });
    PROF_AD.forEach((ad, r) => {
      const yy = y + r * sat;
      s += S.t(x - 10, yy + 15, ad, { a: 'end', c: 'b k' });
      [0, 1, 2].forEach((i) => { s += S.kutu(x + z * i + 1, yy + 2, z - 2, sat - 10, { r: 5, dolgu: i === 1 ? 'ok-soft' : 'paper', renk: 'line', w: 1 }); });
      const [a, b] = g.prof[r];
      s += S.kutu(x + z * a + 6, yy + 7, z * (b - a + 1) - 12, sat - 20, { r: 9, dolgu: g.renk, renk: g.renk, w: 1 });
      if (b > a) s += S.t(x + z * (a + b + 1) / 2, yy + sat / 2 + 1, 'variable', { a: 'middle', c: 'k b', renk: 'paper' });
    });
    return s;
  }

  function grupCiz(S, t, p) {
    const g = GRUP[p.g];
    const rk = {
      lv: p.g === 'g3a' ? 'crit' : 'clin', lvD: p.g === 'g3a' ? 'crit-soft' : 'clin-soft',
      rv: p.g === 'g3b' ? 'crit' : 'clin', rvD: p.g === 'g3b' ? 'crit-soft' : 'clin-soft'
    };
    let s = '';
    if (S.dar) {
      s += teeKalp(S, 190, 8, 0.82, g.h, t, rk);
      s += S.t(190, 206, 'TEE · mid-oesophageal four-chamber view', { a: 'middle', c: 'k m' });
      s += profil(S, 150, 240, 222, g, 36);
      s += S.rozet(190, 436, g.tedavi, { dolgu: g.renk + '-soft', renk: g.renk });
    } else {
      s += teeKalp(S, 146, 10, 0.98, g.h, t, rk);
      s += S.t(146, 246, 'TEE · mid-oesophageal four-chamber view', { a: 'middle', c: 'k m' });
      s += profil(S, 392, 36, 234, g, 40);
      s += S.rozet(509, 262, g.tedavi, { dolgu: g.renk + '-soft', renk: g.renk });
      s += S.t(146, 280, g.ad, { a: 'middle', c: 'b', renk: g.renk });
    }
    return s;
  }

  VIZ.kl04d_gruplar = (el) => SEKIL.sahne(el, {
    baslik: 'Haemodynamic subgroups after CPB (Table 22-2)',
    vb: [640, 296], vbDar: [380, 456], hareket: true,
    secenek: {
      id: 'g', ad: 'Haemodynamic subgroup',
      liste: [{ d: 'g1', ad: 'I · Strong' }, { d: 'g2', ad: 'II · Hypovolaemic' }, { d: 'g3a', ad: 'IIIA · LV failure' }, { d: 'g3b', ad: 'IIIB · RV failure' }, { d: 'g4', ad: 'IV · Vasodilated' }]
    },
    ciz: grupCiz,
    metin: (p) => GRUP[p.g].metin
  });

  /* ---------- 2) Şekil 22-15: 1:2 IABP kontrpulsasyonu ---------- */
  const IABP = {
    ideal: { ad: 'Ideal (1:2)', renk: 'ok', vi: 0.36, pk: 134, vd: 1.0, bed: 52, pkA: 112, etiket: 'Diastolic flow ↑ · afterload ↓',
      metin: 'In ideal 1:2 counterpulsation the balloon in the descending aorta (just distal to the left subclavian artery) inflates at the dicrotic notch (1), augmenting diastolic pressure and coronary flow; it deflates fully just before LV ejection (2), slightly lowering end-diastolic pressure and the systolic pressure of the following beat (A). [[K7 s. 859–860]]' },
    erken_sis: { ad: 'Early inflation', renk: 'crit', vi: 0.24, pk: 140, vd: 1.0, bed: 54, pkA: 116, etiket: 'Afterload ↑ · aortic regurgitation ↑',
      metin: 'Inflating the balloon before the dicrotic notch (before the aortic valve closes) increases left ventricular afterload and worsens aortic regurgitation. [[K7 s. 859]]' },
    gec_sis: { ad: 'Late inflation', renk: 'warn', vi: 0.56, pk: 110, vd: 1.0, bed: 56, pkA: 114, etiket: 'Diastolic augmentation ↓',
      metin: 'Delaying inflation beyond the dicrotic notch reduces diastolic blood pressure augmentation and the contribution to coronary perfusion. [[K7 s. 859]]' },
    erken_son: { ad: 'Early deflation', renk: 'warn', vi: 0.36, pk: 134, vd: 0.8, bed: 50, pkA: 120, etiket: 'Poor augmentation and afterload reduction',
      metin: 'Deflating the balloon earlier than necessary before left ventricular ejection makes both diastolic augmentation and afterload reduction less effective. [[K7 s. 859]]' },
    gec_son: { ad: 'Late deflation', renk: 'crit', vi: 0.36, pk: 134, vd: 1.07, bed: 90, pkA: 126, etiket: 'Resistance to ejection · afterload ↑',
      metin: 'The balloon must be fully deflated just before left ventricular ejection; delayed deflation increases afterload and makes the next ventricular ejection harder. [[K7 s. 859–860]]' }
  };
  const ED0 = 66;
  function sistol(v, ed, pk) {
    if (v < 0.12) return ed + (pk - ed) * Math.sin((Math.PI / 2) * (v / 0.12));
    if (v < 0.33) return pk - (pk - 92) * Math.pow((v - 0.12) / 0.21, 1.4);
    if (v < 0.355) return 92 - (6 * (v - 0.33)) / 0.025;
    return 86 + (6 * Math.min(v - 0.355, 0.025)) / 0.025;
  }
  const diyastol = (v, edSon) => 92 - (92 - edSon) * Math.pow(Math.max(0, v - 0.38) / 0.62, 0.85);
  const yalin = (v) => (v < 0.38 ? sistol(v, ED0, 120) : diyastol(v, ED0));
  function iabpBasinc(u, z) {
    const o = IABP[z];
    if (u < 1) {
      const v = u;
      if (v < o.vi) return yalin(v);
      const p0 = yalin(o.vi), r = 0.07;
      if (v < o.vi + r) return p0 + (o.pk - p0) * Math.sin((Math.PI / 2) * ((v - o.vi) / r));
      if (o.vd > 1) return o.pk - (o.pk - o.bed) * ((v - o.vi - r) / (1 - o.vi - r));
      const once = o.pk - 38;
      if (v < o.vd - 0.07) return o.pk - (o.pk - once) * ((v - o.vi - r) / (o.vd - 0.07 - o.vi - r));
      if (v < o.vd) return once - (once - o.bed) * Math.sin((Math.PI / 2) * ((v - (o.vd - 0.07)) / 0.07));
      return o.bed + (diyastol(v, ED0) - o.bed) * Math.min(1, (v - o.vd) / 0.14);
    }
    const v = u - 1;
    return v < 0.38 ? sistol(v, iabpBasinc(0.9999, z), o.pkA) : diyastol(v, ED0);
  }
  /* aort kavsi + inen aorta + balon (yerel koordinat 0..190 × 0..250) */
  function aortBalon(S, ox, oy, t, u, o, sisik) {
    let s = `<g transform="translate(${ox} ${oy})">`;
    const merkez = 'M40 240 C40 150 46 70 92 58 C138 46 158 76 158 118 L158 252';
    s += boru(S, 'M70 64 C66 46 62 30 60 12', 'crit', 11) + boru(S, 'M96 57 C96 40 96 26 96 10', 'crit', 11) + boru(S, 'M124 58 C128 42 132 28 136 12', 'crit', 11);
    s += boru(S, merkez, 'crit', 26);
    s += boru(S, 'M34 226 C24 230 16 236 8 246', 'crit', 9);
    s += P(S, 'M28 242 Q40 232 52 242', 'none', 'ink', 2);
    // kateter + balon
    s += P(S, 'M158 210 L158 252', 'none', 'ink', 2.2);
    const bw = 4 + 13 * sisik;
    s += S.kutu(158 - bw / 2, 128, bw, 88, { r: bw / 2, dolgu: 'accent-soft', renk: 'accent', w: 2 });
    // akım: şişikken geriye (köke ve koronerlere), sistolde ileri
    const geri = [[158, 128], [158, 108], [140, 64], [96, 58], [52, 78], [40, 150], [40, 224], [20, 236], [8, 246]];
    const ileri = [[40, 236], [40, 150], [52, 78], [96, 58], [140, 64], [158, 110], [158, 250]];
    if (sisik > 0.5) s += S.akis(geri, t, { renk: 'accent', n: 6, hiz: 0.9, r: 3.4 });
    else if ((u % 1) < 0.36) s += S.akis(ileri, t, { renk: 'crit', n: 6, hiz: 1.1, r: 3.4 });
    s += S.t(140, 176, 'Balloon', { a: 'end', c: 'b k', renk: 'accent' });
    s += S.t(66, 112, ['Left', 'subclavian a.'], { c: 'k m', lh: 15 });
    s += S.ok([[110, 100], [130, 34]], { renk: 'muted', w: 1.2 });
    s += S.t(4, 266, 'Coronary', { c: 'k m' });
    return s + '</g>';
  }

  function iabpCiz(S, t, p) {
    const z = p.z, o = IABP[z], dar = S.dar;
    const ox = dar ? 46 : 52, ow = dar ? 318 : 362, oy = 28, oh = dar ? 160 : 200;
    const X = (u) => ox + (u / 2) * ow;
    const Y = (mm) => oy + oh - ((mm - 40) / 110) * oh;
    let s = '';
    [50, 100, 150].forEach((v) => { s += `<line x1="${ox}" x2="${ox + ow}" y1="${S.f(Y(v))}" y2="${S.f(Y(v))}" class="sk-izgara"/>` + S.t(ox - 6, Y(v) + 5, String(v), { a: 'end', c: 'k m' }); });
    s += `<path d="M${ox} ${oy}V${oy + oh}H${ox + ow}" class="sk-eksen"/>`;
    s += S.t(ox - 34, oy + oh / 2, 'mmHg', { a: 'middle', c: 'k m', r: -90 });
    // şişik pencere
    const x1 = X(o.vi), x2 = X(o.vd);
    s += `<rect x="${S.f(x1)}" y="${oy}" width="${S.f(x2 - x1)}" height="${oh}" style="fill:var(--accent-soft);opacity:.55"/>`;
    const ref = [], akt = [];
    for (let k = 0; k <= 200; k++) { const u = (k / 200) * 1.999; ref.push([X(u), Y(yalin(u % 1))]); akt.push([X(u), Y(iabpBasinc(u, z))]); }
    s += S.cizgi(ref, { renk: 'muted', w: 1.6, kesik: true }) + S.cizgi(akt, { renk: o.renk, w: 3 });
    const etk = (u, ad, dy = -10) => S.t(X(u), Y(iabpBasinc(u, z)) + dy, ad, { a: 'middle', c: 'b k' });
    s += etk(0.12, 'N') + etk(o.vi + 0.08, 'B', -12) + etk(1.12, 'A');
    const nokta = (u, n, rk) => S.daire(X(u), Y(iabpBasinc(u, z)), 9, { dolgu: rk, renk: 'paper', w: 2 }) + S.t(X(u), Y(iabpBasinc(u, z)) + 4.5, n, { a: 'middle', c: 'b k', renk: 'paper' });
    s += nokta(o.vi, '1', 'accent') + nokta(o.vd, '2', 'ink');
    // zaman imleci
    const T = 1.8, u = ((t % T) / T) * 2;
    const yuk = (a, b, w) => S.clamp((u - a) / w, 0, 1) * (1 - S.clamp((u - b) / w, 0, 1));
    const sisik = yuk(o.vi, o.vd, 0.06);
    s += S.cizgi([[X(u), oy], [X(u), oy + oh]], { renk: 'ink', w: 1.2 });
    s += S.daire(X(u), Y(iabpBasinc(u, z)), 4.5, { dolgu: 'ink', renk: 'paper', w: 1.5 });
    s += S.t(ox + ow, oy + oh + 18, 'Dashed: unassisted trace', { a: 'end', c: 'k m' });
    if (dar) {
      s += aortBalon(S, 18, 218, t, u, o, sisik);
      s += S.t(232, 250, sisik > 0.5 ? 'Balloon inflated' : 'Balloon deflated', { c: 'b', renk: sisik > 0.5 ? 'accent' : 'muted' });
      s += S.t(232, 276, sisik > 0.5 ? ['Blood returns to the root and', 'to the coronaries'] : ['Ejection', 'engelsiz'], { c: 'k', lh: 18 });
      s += S.t(232, 340, o.ad, { c: 'b', renk: o.renk });
      s += S.t(232, 362, o.etiket.split(' · '), { c: 'k', lh: 18 });
    } else {
      s += aortBalon(S, 436, 10, t, u, o, sisik);
      s += S.rozet(ox + ow / 2, 296, o.etiket, { dolgu: o.renk + '-soft', renk: o.renk });
      s += S.t(531, 304, sisik > 0.5 ? 'Balloon inflated → coronary flow ↑' : 'Balloon deflated → ejection unobstructed', { a: 'middle', c: 'k b', renk: sisik > 0.5 ? 'accent' : 'muted' });
    }
    return s;
  }

  VIZ.kl04d_iabp = (el) => SEKIL.sahne(el, {
    baslik: '1:2 IABP counterpulsation and balloon timing',
    vb: [640, 316], vbDar: [380, 490], hareket: true,
    secenek: { id: 'z', ad: 'Balloon timing', liste: Object.keys(IABP).map((d) => ({ d, ad: IABP[d].ad })) },
    ciz: iabpCiz,
    metin: (p) => IABP[p.z].metin
  });

  /* ---------- 3) Tablo 22-3: adrenerjik/PDE profili → kalp ve damar yanıtı ---------- */
  const ILAC = {
    epi: { ad: 'Adrenaline', a: [1, 2, 3], b: 3, d: 0, pde: 0, doz: ['0,01–0,03', '0,04–0,1', '>0,1'], birim: 'mcg/kg/min', bolus: '2–10 mcg',
      metin: 'Adrenaline is the most powerful inotrope; when other agents fail it raises both cardiac output and systemic blood pressure. At low doses it acts mainly on β receptors, and α effects become prominent as the dose increases; for the same rise in stroke volume it may cause the same degree of tachycardia as dobutamine or less. [[K7 s. 860–861]]' },
    ne: { ad: 'Noradrenaline', a: 3, b: 2, d: 0, pde: 0, doz: ['0,01–0,1'], birim: 'mcg/kg/min', bolus: '—',
      metin: 'Noradrenaline is useful for raising SVR, but at increasing doses it may impair splanchnic and renal blood flow; it is used with PDE inhibitors to prevent an excessive fall in systemic pressure. [[K7 s. 861]]' },
    dob: { ad: 'Dobutamine', a: 0, b: 2, d: 0, pde: 0, doz: ['2–20'], birim: 'mcg/kg/min', bolus: '—',
      metin: 'Unlike dopamine, dobutamine does not increase filling pressures and may be associated with less tachycardia; it often increases cardiac output without significantly changing blood pressure. [[K7 s. 860–861]]' },
    dop: { ad: 'Dopamine', a: [1, 2, 2], b: 2, d: 1, pde: 0, doz: ['2–10', '10–20', '10–20'], birim: 'mcg/kg/min', bolus: '—',
      metin: 'Dopamine is sometimes more effective at raising blood pressure than cardiac output; compared with dobutamine it may raise filling pressures and heart rate more. In Table 22–3 its α effect increases when the dose goes from 2–10 to 10–20 mcg/kg/min, and it also has an indirect effect. [[K7 s. 860–861]]' },
    fe: { ad: 'Phenylephrine', a: 3, b: 0, d: 0, pde: 0, doz: ['10–50 mcg/dk'], birim: '', bolus: '50–200 mcg',
      metin: 'In Table 22–3 phenylephrine has marked α activity only (bolus 50–200 mcg, infusion 10–50 mcg/min); it has no β, indirect or PDE effect. [[K7 s. 861]]' },
    efe: { ad: 'Ephedrine', a: 1, b: 2, d: 1, pde: 0, doz: ['—'], birim: '', bolus: '5–25 mg',
      metin: 'In Table 22–3 ephedrine is listed as a 5–25 mg bolus; it has mild α, moderate β and mild indirect effects. [[K7 s. 861]]' },
    iso: { ad: 'Isoprenaline', a: 0, b: 3, d: 0, pde: 0, doz: ['0,01–0,1'], birim: 'mcg/kg/min', bolus: '1–4 mcg',
      metin: 'In Table 22–3 isoprenaline is a pure β-agonist with marked activity (bolus 1–4 mcg, infusion 0.01–0.1 mcg/kg/min). [[K7 s. 861]]' },
    mil: { ad: 'Milrinone', a: 0, b: 0, d: 0, pde: 3, doz: ['0,375–0,75'], birim: 'mcg/kg/min', bolus: '50 mcg/kg',
      metin: 'Milrinone (and inamrinone) are selective PDE inhibitors with arterial and venous dilator properties; in chronic heart failure they do not markedly increase myocardial O₂ consumption. Combined with a β-agonist they give at least additive inotropy, and noradrenaline may be added to prevent excessive hypotension. [[K7 s. 860–861]]' },
    vp: { ad: 'Vasopressin', a: 0, b: 0, d: 0, pde: 0, v: 3, doz: ['2–8 units/h'], birim: '', bolus: '1–2 units',
      metin: 'Arginine vasopressin raises vascular tone without adrenergic or PDE effects (all 0 in Table 22–3); it is used for low SVR resistant to noradrenaline. Methylene blue or vitamin C has been reported for vasodilatation resistant to both. [[K7 s. 861]]' }
  };
  const ILAC_SIRA = ['epi', 'ne', 'dob', 'dop', 'fe', 'efe', 'iso', 'mil', 'vp'];
  const alfa = (m, p) => (Array.isArray(m.a) ? m.a[Math.min(p.doz, m.a.length) - 1] : m.a);

  function damar(S, x, y, w, yari, t, hiz) {
    const f = S.f;
    let s = '';
    const duv = 13;
    // kas tabakası: üst ve alt duvar, düz kas hücreleri iğ biçimli
    const ust = `M${x} ${f(y - yari - duv)} H${x + w} V${f(y - yari)} H${x} Z`, alt = `M${x} ${f(y + yari)} H${x + w} V${f(y + yari + duv)} H${x} Z`;
    s += P(S, ust, 'crit-soft', 'crit', 1.4) + P(S, alt, 'crit-soft', 'crit', 1.4);
    for (let i = 0; i < Math.floor(w / 26); i++) {
      const cx = x + 13 + i * 26;
      s += P(S, `M${f(cx - 11)} ${f(y - yari - duv / 2)} Q${f(cx)} ${f(y - yari - duv / 2 - 4)} ${f(cx + 11)} ${f(y - yari - duv / 2)} Q${f(cx)} ${f(y - yari - duv / 2 + 4)} ${f(cx - 11)} ${f(y - yari - duv / 2)} Z`, 'crit', 'none', 0, ';opacity:.45');
      s += P(S, `M${f(cx - 11)} ${f(y + yari + duv / 2)} Q${f(cx)} ${f(y + yari + duv / 2 - 4)} ${f(cx + 11)} ${f(y + yari + duv / 2)} Q${f(cx)} ${f(y + yari + duv / 2 + 4)} ${f(cx - 11)} ${f(y + yari + duv / 2)} Z`, 'crit', 'none', 0, ';opacity:.45');
    }
    s += `<rect x="${x}" y="${f(y - yari)}" width="${w}" height="${f(2 * yari)}" style="fill:var(--crit-soft);opacity:.35"/>`;
    [-0.45, 0, 0.45].forEach((k, j) => { s += S.akis([[x + 4, y + k * yari], [x + w - 4, y + k * yari]], t + j * 0.3, { renk: 'crit', n: 4, hiz, r: 3 }); });
    return s;
  }
  function olcer(S, x, y, w, ad, n, rk) {
    let s = S.t(x, y, ad, { c: 'b k' });
    for (let i = 0; i < 3; i++) s += S.kutu(x + i * (w / 3), y + 8, w / 3 - 4, 14, { r: 4, dolgu: i < n ? rk : 'paper', renk: i < n ? rk : 'line', w: 1 });
    s += S.t(x + w, y, n ? '+'.repeat(n) : '0', { a: 'end', c: 'b k', renk: n ? rk : 'muted' });
    return s;
  }
  function ilacCiz(S, t, p) {
    const m = ILAC[p.d], dar = S.dar;
    const a = alfa(m, p), b = m.b, pde = m.pde, v = m.v || 0;
    const ino = Math.min(3, b + pde), kas = Math.max(a, v);
    const T = 1.0 - 0.07 * b - 0.03 * pde;
    const h = { lv: 1, rv: 1, efL: 0.08 + 0.06 * ino, efR: 0.06 + 0.05 * ino };
    const yari = S.clamp(24 - 4.5 * kas + 5 * pde, 9, 34);
    const kalp = (cx, top, k) => {
      const c = sistolFaz(t, T);
      const yT = top + 30 * k;
      const wL = 36 * k * (1 - h.efL * c), LL = 110 * k * (1 - h.efL * c * 0.5), duv = 9 * k * (1 + 1.6 * h.efL * c);
      const wR = 28 * k * (1 - h.efR * c), LR = 92 * k * (1 - h.efR * c * 0.5);
      let s = P(S, mermi(S, cx - 6 * k - wR, yT, wR + 5 * k, LR + 5 * k, wR * 0.35), 'clin-soft', 'clin', 1.4) + P(S, mermi(S, cx - 6 * k - wR, yT, wR, LR, wR * 0.35), 'paper', 'none', 0);
      s += P(S, mermi(S, cx + 6 * k + wL, yT, wL + duv, LL + duv), 'clin-soft', 'clin', 1.6) + P(S, mermi(S, cx + 6 * k + wL, yT, wL, LL), 'paper', 'none', 0);
      s += S.t(cx + 6 * k + wL, yT + LL * 0.5, 'LV', { a: 'middle', c: 'b k' }) + S.t(cx - 6 * k - wR * 0.8, yT + LR * 0.5, 'RV', { a: 'middle', c: 'b k' });
      return s;
    };
    const hizlar = ['slow', 'mid', 'fast'];
    let s = '';
    if (dar) {
      s += kalp(92, 4, 0.92) + S.t(92, 166, 'Contraction ' + '↑'.repeat(ino || 0) + (ino ? '' : '—'), { a: 'middle', c: 'b k', renk: ino ? 'clin' : 'muted' });
      s += damar(S, 190, 82, 180, yari, t, 0.35 + 0.08 * (3 - kas) + 0.06 * pde);
      s += S.t(280, 30, 'Arteriole', { a: 'middle', c: 'b k' });
      s += S.t(280, 152, kas ? 'Constriction ' + '↑'.repeat(kas) : pde ? 'Dilatation ↑' : 'Tone unchanged', { a: 'middle', c: 'b k', renk: kas ? 'crit' : pde ? 'ok' : 'muted' });
      s += olcer(S, 14, 206, 166, 'α', a, 'crit') + olcer(S, 200, 206, 166, 'β', b, 'clin');
      s += olcer(S, 14, 256, 166, 'Indirect', m.d, 'warn') + olcer(S, 200, 256, 166, 'PDE inh.', pde, 'basic');
      s += S.t(14, 318, 'Table 22–3 dose', { c: 'b k' });
      s += S.t(14, 342, 'Bolus: ' + m.bolus, { c: 'k' });
      s += S.t(14, 364, 'Infusion: ' + m.doz[Math.min(p.doz, m.doz.length) - 1] + (m.birim ? ' ' + m.birim : ''), { c: 'k' });
      if (v) s += S.t(14, 392, 'Table 22–3: α/β/indirect/PDE all 0', { c: 'k', renk: 'crit' });
      s += S.t(14, 416, 'HR: ' + hizlar[b > 2 ? 2 : b > 0 ? 1 : 0], { c: 'k m' });
    } else {
      s += kalp(118, 6, 1.05) + S.t(118, 184, 'Contraction ' + (ino ? '↑'.repeat(ino) : '—'), { a: 'middle', c: 'b', renk: ino ? 'clin' : 'muted' });
      s += S.t(118, 204, 'Heart rate: ' + hizlar[b > 2 ? 2 : b > 0 ? 1 : 0], { a: 'middle', c: 'k m' });
      s += damar(S, 254, 96, 370, yari, t, 0.25 + 0.06 * (3 - kas) + 0.05 * pde);
      s += S.t(439, 32, 'Arteriole (systemic vascular resistance)', { a: 'middle', c: 'b k' });
      s += S.t(439, 172, kas ? 'Constriction ' + '↑'.repeat(kas) + ' → SVR ↑' : pde ? 'Arterial/venous dilatation → SVR ↓' : 'No marked effect on tone', { a: 'middle', c: 'b k', renk: kas ? 'crit' : pde ? 'ok' : 'muted' });
      s += olcer(S, 24, 240, 128, 'α', a, 'crit') + olcer(S, 176, 240, 128, 'β', b, 'clin') + olcer(S, 328, 240, 128, 'Indirect', m.d, 'warn') + olcer(S, 480, 240, 128, 'PDE inh.', pde, 'basic');
      s += S.t(24, 296, 'Table 22–3 · bolus ' + m.bolus + ' · infusion ' + m.doz[Math.min(p.doz, m.doz.length) - 1] + (m.birim ? ' ' + m.birim : ''), { c: 'k m' });
      if (v) s += S.t(616, 296, 'Table 22–3: α/β/indirect/PDE all 0', { a: 'end', c: 'k b', renk: 'crit' });
    }
    return s;
  }

  VIZ.kl04d_ilac = (el) => SEKIL.sahne(el, {
    baslik: 'Receptor profile of vasoactive agents and cardiovascular response (Table 22-3)',
    vb: [640, 310], vbDar: [380, 430], hareket: true,
    secenek: { id: 'd', ad: 'Drug', liste: ILAC_SIRA.map((d) => ({ d, ad: ILAC[d].ad })) },
    param: [{ id: 'doz', ad: 'Dose step (adrenaline, dopamine)', min: 1, max: 3, adim: 1, deger: 1 }],
    ciz: ilacCiz,
    metin: (p) => {
      const m = ILAC[p.d];
      const bant = Array.isArray(m.a) ? ` Selected step: <b>${m.doz[Math.min(p.doz, m.doz.length) - 1]} ${m.birim}</b>, α ${'+'.repeat(alfa(m, p))}.` : '';
      return m.metin + bant;
    }
  });

  /* ---------- 4) Baypas sonrası kanül, protamin ve süregelen kanama ---------- */
  function siringa(S, x, y, w, u) {
    // yatay şırınga; u: pistonun ilerleme oranı
    let s = S.kutu(x, y, w, 22, { r: 4, dolgu: 'paper', renk: 'ink', w: 1.6 });
    s += `<rect x="${S.f(x + 3 + u * (w - 20))}" y="${y + 3}" width="${S.f((1 - u) * (w - 20))}" height="16" style="fill:var(--basic-soft)"/>`;
    s += S.kutu(x + u * (w - 20) - 4, y + 2, 6, 18, { r: 2, dolgu: 'ink', renk: 'ink', w: 1 });
    s += S.cizgi([[x + u * (w - 20) - 1, y + 11], [x - 26 + u * (w - 20), y + 11]], { renk: 'ink', w: 3 });
    s += S.cizgi([[x - 26 + u * (w - 20), y + 2], [x - 26 + u * (w - 20), y + 20]], { renk: 'ink', w: 3 });
    s += S.cizgi([[x + w, y + 11], [x + w + 12, y + 11]], { renk: 'ink', w: 3 });
    return s;
  }
  function tup(S, x, y, w, h, dolu, pihti, rk) {
    const f = S.f, r = w / 2;
    const d = `M${x} ${y} V${f(y + h - r)} A${f(r)} ${f(r)} 0 0 0 ${f(x + w)} ${f(y + h - r)} V${y}`;
    const sv = y + h * 0.3;
    let s = `<path d="M${x + 1} ${f(sv)} V${f(y + h - r)} A${f(r - 1)} ${f(r - 1)} 0 0 0 ${f(x + w - 1)} ${f(y + h - r)} V${f(sv)} Z" style="fill:var(--crit-soft)"/>`;
    if (pihti > 0) s += `<path d="M${x + 1} ${f(sv)} V${f(y + h - r)} A${f(r - 1)} ${f(r - 1)} 0 0 0 ${f(x + w - 1)} ${f(y + h - r)} V${f(sv)} Z" style="fill:var(--crit);opacity:${f(0.25 + 0.6 * pihti)}"/>`;
    if (pihti >= 1) for (let i = 0; i < 4; i++) s += P(S, `M${x + 3} ${f(sv + 8 + i * 9)} L${x + w - 3} ${f(sv + 3 + i * 9)}`, 'none', 'paper', 1.2);
    for (let i = 0; i < dolu; i++) s += S.daire(x + w / 2, y + 8 + i * 0, 2.6 + i * 0.9, { dolgu: rk, renk: rk, w: 0.5 });
    s += P(S, d, 'none', 'ink', 1.8);
    return s;
  }

  const KOAG_ADIM = [
    {
      ad: 'Cannulae and target',
      metin: 'After bypass, systolic pressure is kept <140 mmHg; the atrial cannula(e) are removed before the aortic cannula so that the aortic cannula can be used for rapid volume replacement if needed. A final haematocrit ≥25% is targeted; reservoir blood is given through the aortic cannula or washed with a cell-saver and given IV. [[K7 s. 862]]',
      ciz: (S, t) => {
        const dar = S.dar, faz = Math.min(1, (t % 8) / 3);
        const ox = dar ? 24 : 30, oy = dar ? 40 : 44;
        let s = `<g transform="translate(${ox} ${oy}) scale(.9)">`;
        // kalp (önden), sağ atriyum, çıkan aorta
        s += P(S, 'M70 120 C40 170 70 250 150 290 C220 260 260 200 240 140 C220 100 120 90 70 120 Z', 'clin-soft', 'clin', 2);
        s += P(S, elips(S, 70, 150, 38, 44), 'clin-soft', 'clin', 2);
        s += boru(S, 'M150 120 C150 80 160 40 200 30 C240 22 262 40 266 70', 'crit', 30);
        s += S.t(70, 156, 'RA', { a: 'middle', c: 'b k' }) + S.t(160, 220, 'Heart', { a: 'middle', c: 'b k' });
        // venöz (atriyal) kanül: önce çıkar
        const ven = 1 - faz;
        if (ven > 0.02) s += boru(S, `M${S.f(S.lerp(70, 0, 1 - ven))} ${S.f(S.lerp(150, 70, 1 - ven))} L0 70`, 'basic', 12);
        s += S.t(-10, 46, faz < 1 ? ['1. Atrial cannula', 'remove first'] : ['1. Atrial cannula', 'out ✓'], { c: 'b k', renk: 'basic', lh: 16 });
        // aort kanülü: yerinde, hacim akışı
        s += boru(S, 'M196 34 L250 -8', 'clin', 12);
        if (faz >= 1) s += S.akis([[250, -8], [196, 34], [170, 60]], t, { renk: 'crit', n: 4, hiz: 0.8, r: 3.2 });
        s += S.t(150, -26, '2. Aortic cannula last', { c: 'b k', renk: 'clin' });
        s += '</g>';
        const gx = dar ? 24 : 360, gy = dar ? 320 : 70, gw = dar ? 330 : 250;
        s += gosterge(S, gx, gy, gw, { ad: 'Systolic BP (mmHg)', min: 80, max: 180, bant: [80, 140], deger: 160 - 35 * faz, isaret: [100, 140, 180] });
        s += gosterge(S, gx, gy + 76, gw, { ad: 'Final haematocrit (%)', min: 15, max: 35, bant: [25, 35], deger: 21 + 5 * faz, isaret: [15, 25, 35] });
        s += S.t(gx, gy + 150, ['Reservoir blood: via aortic cannula', 'or washed in a cell salvage device and given IV'], { c: 'k', lh: 18 });
        return s;
      }
    },
    {
      ad: 'Protamine binding',
      metin: 'Positively charged protamine binds and inactivates negatively charged heparin; the complexes are cleared by the reticuloendothelial system. Slow (5–10 min) infusion is usually well tolerated; ACT is repeated 3–5 min after the infusion ends. [[K7 s. 863–864]]',
      ciz: (S, t) => {
        const dar = S.dar, W = S.w, f = S.f;
        let s = '';
        const yS = dar ? 30 : 30;
        s += siringa(S, 40, yS, dar ? 120 : 150, Math.min(1, (t % 10) / 8));
        s += S.t(30, yS + 46, 'Protamine (+) · 5–10 min', { c: 'b k', renk: 'basic' });
        // RES hücresi (sağda)
        const rx = W - (dar ? 70 : 90), ry = dar ? 300 : 170;
        s += P(S, `M${rx - 46} ${ry} C${rx - 50} ${ry - 40} ${rx - 6} ${ry - 56} ${rx + 26} ${ry - 38} C${rx + 58} ${ry - 20} ${rx + 52} ${ry + 30} ${rx + 20} ${ry + 44} C${rx - 10} ${ry + 56} ${rx - 44} ${ry + 34} ${rx - 46} ${ry} Z`, 'ok-soft', 'ok', 2);
        s += S.daire(rx + 4, ry + 2, 12, { dolgu: 'ok', renk: 'ok', w: 1 });
        s += S.t(rx + 4, ry + 74, ['Reticulo-', 'endothelial system'], { a: 'middle', c: 'k b', lh: 15 });
        // heparin zincirleri ve protamin
        const n = 4;
        for (let i = 0; i < n; i++) {
          const u = ((t / 7) + i / n) % 1;
          const x0 = dar ? 40 : 80, x1 = rx - 40;
          const yy = dar ? 130 + i * 38 : 132 + i * 38 + (i % 2) * 6;
          const bag = S.clamp((u - 0.15) / 0.25, 0, 1);
          const git = S.clamp((u - 0.45) / 0.45, 0, 1);
          const x = S.lerp(x0, x1, git) + (dar ? 10 : 30);
          const op = 1 - S.clamp((u - 0.88) / 0.12, 0, 1);
          let z = `<g style="opacity:${f(op)}">`;
          const zincir = [];
          for (let k = 0; k < 6; k++) zincir.push([x + k * 14, yy + Math.sin(k * 1.3 + i) * 5]);
          z += S.cizgi(zincir, { renk: 'warn', w: 3 });
          zincir.forEach((q) => { z += S.daire(q[0], q[1], 5.5, { dolgu: 'warn-soft', renk: 'warn', w: 1.4 }) + S.t(q[0], q[1] + 4, '−', { a: 'middle', c: 'b k', renk: 'warn' }); });
          // protamin yaklaşır ve oturur
          const px = S.lerp(x + 30, x + 35, bag), py = S.lerp(yy - 40, yy - 13, bag);
          z += P(S, `M${f(px - 18)} ${f(py)} Q${f(px)} ${f(py - 10)} ${f(px + 18)} ${f(py)}`, 'none', 'basic', 4);
          [-14, 0, 14].forEach((dx) => { z += S.daire(px + dx, py - (dx ? 3 : 6), 5, { dolgu: 'basic-soft', renk: 'basic', w: 1.3 }) + S.t(px + dx, py - (dx ? 3 : 6) + 4, '+', { a: 'middle', c: 'b k', renk: 'basic' }); });
          z += '</g>';
          s += z;
        }
        s += S.t(dar ? 40 : 80, dar ? 300 : 304, 'Heparin (−) chain', { c: 'b k', renk: 'warn' });
        s += S.rozet(dar ? 190 : 470, dar ? 410 : 38, 'ACT 3–5 min after the end', { dolgu: 'accent-soft', renk: 'accent' });
        return s;
      }
    },
    {
      ad: 'Titration wells',
      metin: 'In automated heparin–protamine titration, different amounts of protamine are added to wells containing blood samples; the well with the best-matched protamine/heparin ratio clots first, while clotting is prolonged in wells with too much or too little protamine. The dose is found by multiplying the concentration of the first clotting tube by the calculated blood volume. [[K7 s. 863]]',
      ciz: (S, t) => {
        const dar = S.dar, u = (t % 9);
        const n = 5, tw = dar ? 40 : 52, gap = dar ? 26 : 56, x0 = dar ? 28 : 78, y0 = dar ? 40 : 46, th = dar ? 150 : 150;
        const sure = [4.4, 3.0, 1.6, 3.0, 4.4];
        let s = '';
        for (let i = 0; i < n; i++) {
          const x = x0 + i * (tw + gap);
          const pihti = S.clamp(u / sure[i], 0, 1);
          s += tup(S, x, y0, tw, th, i + 1, pihti, 'basic');
          const bx = y0 + th + 22;
          s += S.kutu(x - 4, bx, tw + 8, 10, { r: 5, dolgu: 'paper', renk: 'line', w: 1 });
          s += `<rect x="${x - 4}" y="${bx}" width="${S.f((tw + 8) * S.clamp(u / 4.4, 0, 1) * (pihti < 1 ? 1 : sure[i] / 4.4))}" height="10" rx="5" style="fill:var(--${i === 2 ? 'ok' : 'muted'})"/>`;
          if (pihti >= 1 && i === 2) s += S.rozet(x + tw / 2, y0 - 18, 'First clot', { dolgu: 'ok-soft', renk: 'ok' });
        }
        const xs = x0, xe = x0 + 4 * (tw + gap) + tw;
        s += S.ok([[xs, y0 + th + 56], [xe, y0 + th + 56]], { renk: 'basic', w: 2 });
        s += S.t(xs, y0 + th + 76, 'az', { c: 'k m' }) + S.t(xe, y0 + th + 76, 'too much', { a: 'end', c: 'k m' }) + S.t((xs + xe) / 2, y0 + th + 76, 'Protamine amount', { a: 'middle', c: 'b k', renk: 'basic' });
        s += S.t((xs + xe) / 2, y0 + th + 44, 'Clotting time', { a: 'middle', c: 'k m' });
        s += S.rozet(S.w / 2, dar ? 376 : 300, dar ? 'Dose = protamine concentration in the first tube to clot × blood volume' : 'Dose = protamine concentration in the first tube to clot × blood volume', { dolgu: 'accent-soft', renk: 'accent' });
        return s;
      }
    },
    {
      ad: 'Rebound and heparinase',
      metin: 'Heparin rebound is explained by redistribution of peripheral heparin into the circulation and the short persistence of protamine in the blood; if ACT has not returned to normal, a further 25–50 mg of protamine may be needed; hypothermia (<35 °C) worsens impaired haemostasis and should be corrected. If the conventional ACT and the heparinase ACT are the same, there is no residual heparin requiring protamine. [[K7 s. 864]]',
      ciz: (S, t) => {
        const dar = S.dar, u = Math.min(1, (t % 8) / 5);
        const x = dar ? 20 : 150, w = dar ? 300 : 360;
        let s = '';
        const cift = (y, baslik, konv, hep, sonuc, rk) => {
          let z = S.t(x, y, baslik, { c: 'b', renk: rk });
          [['Conventional ACT', konv, 'crit'], ['Heparinase ACT', hep, 'ok']].forEach(([ad, L, r], j) => {
            const yy = y + 16 + j * 38;
            z += S.t(x, yy + 13, ad, { c: 'k' });
            const bx = x + (dar ? 150 : 170), bw = w - (dar ? 150 : 170);
            z += S.kutu(bx, yy, bw, 18, { r: 9, dolgu: 'paper', renk: 'line', w: 1 });
            z += `<rect x="${bx}" y="${yy}" width="${S.f(bw * L * u)}" height="18" rx="9" style="fill:var(--${r})"/>`;
          });
          z += S.t(x, y + 104, sonuc, { c: 'b k', renk: rk });
          return z;
        };
        s += cift(24, 'A · Residual heparin (rebound)', 0.95, 0.45, '→ Extra protamine 25–50 mg', 'warn');
        s += cift(dar ? 170 : 160, 'B · The two ACTs are the same', 0.5, 0.48, '→ No heparin: look for platelet / factor problem', 'basic');
        // termometre
        const tx = dar ? 330 : 590, ty = dar ? 330 : 40;
        if (!dar) {
          s += S.kutu(tx - 7, ty, 14, 170, { r: 7, dolgu: 'paper', renk: 'ink' });
          s += S.daire(tx, ty + 186, 16, { dolgu: 'crit', renk: 'ink' });
          s += `<rect x="${tx - 3}" y="${ty + 100}" width="6" height="80" style="fill:var(--crit)"/>`;
          s += S.cizgi([[tx - 18, ty + 100], [tx + 10, ty + 100]], { renk: 'warn', w: 2 });
          s += S.t(tx - 22, ty + 105, '35°C', { a: 'end', c: 'b k', renk: 'warn' });
          s += S.t(tx, ty + 228, 'Hypothermia', { a: 'middle', c: 'k b' });
          s += S.t(tx, ty + 246, 'impairs haemostasis', { a: 'middle', c: 'k m' });
        } else {
          s += S.rozet(190, 330, 'Temperature <35°C → warm first', { dolgu: 'warn-soft', renk: 'warn' });
        }
        return s;
      }
    },
    {
      ad: 'Bleeding decision tree',
      metin: 'Diffuse oozing despite adequate haemostasis with a normal ACT indicates a need for platelets, a prolonged PT/aPTT (FV, FVIII) indicates FFP, fibrinogen <100 mg/dL indicates cryoprecipitate, and lysis on TEG indicates ε-aminocaproic acid/tranexamic acid. In massive bleeding, empirical treatment may be needed without waiting for tests; the last resort is factor VII or PCC. [[K7 s. 864–865]]',
      ciz: (S) => {
        const dar = S.dar;
        const kd = (cx, cy, yazi, w = 92, h = 34) => P(S, `M${cx} ${cy - h} L${cx + w} ${cy} L${cx} ${cy + h} L${cx - w} ${cy} Z`, 'accent-soft', 'accent', 2) + S.t(cx, cy - (yazi.length - 1) * 7.5 + 5, yazi, { a: 'middle', c: 'b k', lh: 15 });
        const ey = (x, y, w, h, yazi, rk) => S.kutu(x, y, w, h, { r: 8, dolgu: rk + '-soft', renk: rk, yazi, yc: 'b k', lh: 15 });
        let s = '';
        if (!dar) {
          s += S.rozet(98, 20, 'Ongoing bleeding', { dolgu: 'crit-soft', renk: 'crit' });
          s += S.ok([[98, 32], [98, 56]], { renk: 'ink' });
          s += kd(98, 90, ['Temperature', '<35°C?']);
          s += S.ok([[190, 90], [262, 90]], { renk: 'ink' }) + S.t(226, 82, 'yes', { a: 'middle', c: 'k m' });
          s += ey(264, 72, 120, 36, 'Warm the patient', 'warn');
          s += S.ok([[98, 124], [98, 152]], { renk: 'ink' }) + S.t(106, 142, 'no', { c: 'k m' });
          s += kd(98, 186, ['ACT >', 'heparinase ACT?']);
          s += S.ok([[190, 186], [262, 186]], { renk: 'ink' }) + S.t(226, 178, 'yes', { a: 'middle', c: 'k m' });
          s += ey(264, 168, 150, 36, 'Protamine 25–50 mg', 'basic');
          s += S.ok([[98, 220], [98, 246]], { renk: 'ink' }) + S.t(106, 238, 'no', { c: 'k m' });
          s += kd(98, 280, ['Laboratory', '/ TEG?'], 92, 30);
          const L = [['Normal ACT', '+ oozing', '→ Platelets'], ['PT/aPTT ↑', '(FV, FVIII)', '→ FFP'], ['Fibrinogen', '<100 mg/dL', '→ Cryo'], ['TEG lysis', '→ EACA', '/ TXA']];
          s += S.cizgi([[190, 280], [206, 280]], { renk: 'ink', w: 1.4 });
          L.forEach((y, i) => { s += ey(208 + i * 106, 252, 100, 60, y, i === 3 ? 'crit' : 'clin'); });
          s += S.rozet(530, 20, 'Massive bleeding: empirical treatment', { dolgu: 'crit-soft', renk: 'crit' });
          s += S.rozet(530, 52, 'Last resort: FVII / PCC', { dolgu: 'paper', renk: 'line' });
          s += S.rozet(530, 120, 'Selected: DDAVP 0.3 mcg/kg', { dolgu: 'paper', renk: 'line' });
        } else {
          s += S.rozet(110, 18, 'Ongoing bleeding', { dolgu: 'crit-soft', renk: 'crit' });
          s += S.ok([[110, 30], [110, 52]], { renk: 'ink' });
          s += kd(110, 86, ['Temperature', '<35°C?'], 86, 32);
          s += S.ok([[196, 86], [232, 86]], { renk: 'ink' });
          s += ey(234, 68, 136, 36, 'Warm the patient', 'warn');
          s += S.ok([[110, 118], [110, 146]], { renk: 'ink' }) + S.t(118, 138, 'no', { c: 'k m' });
          s += kd(110, 180, ['ACT >', 'hep.-ACT?'], 86, 32);
          s += S.ok([[196, 180], [232, 180]], { renk: 'ink' });
          s += ey(234, 154, 136, 52, ['Protamine', '25–50 mg'], 'basic');
          s += S.ok([[110, 212], [110, 240]], { renk: 'ink' }) + S.t(118, 232, 'no', { c: 'k m' });
          s += kd(110, 272, ['Lab / TEG?'], 86, 30);
          s += S.t(232, 76, 'yes', { c: 'k m' }) + S.t(214, 172, 'yes', { c: 'k m' });
          const L = [['Normal ACT + oozing', '→ Platelets'], ['PT/aPTT ↑', '→ FFP'], ['Fbg <100 mg/dL', '→ Cryo'], ['TEG lysis', '→ EACA / TXA']];
          s += S.ok([[110, 302], [110, 318]], { renk: 'ink' });
          L.forEach((y, i) => { s += ey(6 + (i % 2) * 188, 322 + Math.floor(i / 2) * 60, 180, 52, y, i === 3 ? 'crit' : 'clin'); });
          s += S.rozet(190, 460, 'Massive bleeding: empirical · last resort FVII/PCC', { dolgu: 'crit-soft', renk: 'crit' });
        }
        return s;
      }
    }
  ];

  VIZ.kl04d_koagulasyon = (el) => SEKIL.adim(el, {
    baslik: 'Cannulae, protamine and ongoing bleeding after bypass',
    vb: [640, 316], vbDar: [380, 480], hareket: true, oto: false,
    adimlar: KOAG_ADIM
  });

  /* ---------- 5) Baypas sonrası anestezi, YBÜ nakli ve erken izlem ---------- */
  function dalga(S, x, y, w, h, t, tur, rk) {
    const pts = [], hiz = 70;
    for (let i = 0; i <= 120; i++) {
      const xx = x + (i / 120) * w;
      const ph = (((xx - x) + t * hiz) / 70) % 1;
      let v = 0;
      if (tur === 'ecg') v = ph < 0.08 ? 0.12 * Math.sin((ph / 0.08) * Math.PI) : ph < 0.14 ? 0 : ph < 0.16 ? -0.15 : ph < 0.19 ? 1 : ph < 0.22 ? -0.3 : ph < 0.4 ? 0 : ph < 0.55 ? 0.25 * Math.sin(((ph - 0.4) / 0.15) * Math.PI) : 0;
      else if (tur === 'art') v = ph < 0.12 ? Math.sin((ph / 0.12) * Math.PI / 2) : ph < 0.33 ? 1 - 0.45 * ((ph - 0.12) / 0.21) : ph < 0.36 ? 0.5 : 0.55 - 0.5 * ((ph - 0.36) / 0.64);
      else v = ph < 0.18 ? Math.sin((ph / 0.18) * Math.PI / 2) : 1 - 0.85 * ((ph - 0.18) / 0.82) + 0.08 * Math.sin(((ph - 0.18) / 0.3) * Math.PI) * (ph < 0.48 ? 1 : 0);
      pts.push([xx, y + h - v * h]);
    }
    return S.cizgi(pts, { renk: rk, w: 2.2 });
  }
  function tupO2(S, x, y) {
    return P(S, `M${x} ${y + 24} Q${x} ${y + 10} ${x + 14} ${y + 10} Q${x + 28} ${y + 10} ${x + 28} ${y + 24} V${y + 110} Q${x + 28} ${y + 116} ${x + 22} ${y + 116} H${x + 6} Q${x} ${y + 116} ${x} ${y + 110} Z`, 'ok-soft', 'ok', 2)
      + S.kutu(x + 9, y, 10, 10, { r: 2, dolgu: 'ink', renk: 'ink' }) + S.daire(x + 14, y - 4, 5, { dolgu: 'paper', renk: 'ink' });
  }
  function balon(S, x, y) {
    return P(S, `M${x} ${y + 30} C${x} ${y + 8} ${x + 70} ${y + 4} ${x + 78} ${y + 26} C${x + 82} ${y + 40} ${x + 70} ${y + 56} ${x + 40} ${y + 54} C${x + 14} ${y + 52} ${x} ${y + 46} ${x} ${y + 30} Z`, 'basic-soft', 'basic', 2)
      + S.kutu(x + 78, y + 22, 18, 10, { r: 2, dolgu: 'paper', renk: 'ink' }) + P(S, `M${x + 96} ${y + 18} q16 2 18 16 q-2 12 -18 14 Z`, 'paper', 'ink', 1.6)
      + S.kutu(x - 18, y + 24, 18, 12, { r: 3, dolgu: 'paper', renk: 'ink' });
  }
  function laringoskop(S, x, y) {
    return S.kutu(x, y, 16, 64, { r: 4, dolgu: 'line', renk: 'ink' }) + P(S, `M${x + 16} ${y + 4} H${x + 30} Q${x + 70} ${y + 8} ${x + 82} ${y + 34}`, 'none', 'ink', 5) + P(S, `M${x + 16} ${y + 4} H${x + 30} Q${x + 70} ${y + 8} ${x + 82} ${y + 34}`, 'none', 'paper', 2);
  }
  function ett(S, x, y) {
    return P(S, `M${x} ${y} Q${x + 70} ${y - 6} ${x + 90} ${y + 52}`, 'none', 'ink', 8) + P(S, `M${x} ${y} Q${x + 70} ${y - 6} ${x + 90} ${y + 52}`, 'none', 'paper', 4)
      + P(S, elips(S, x + 86, y + 36, 7, 10), 'basic-soft', 'basic', 1.4) + S.kutu(x - 10, y - 6, 12, 12, { r: 2, dolgu: 'paper', renk: 'ink' });
  }
  function pompa(S, x, y, akar, t) {
    let s = S.kutu(x, y, 86, 54, { r: 6, dolgu: 'paper', renk: 'ink' }) + S.kutu(x + 8, y + 8, 40, 18, { r: 3, dolgu: akar ? 'ok-soft' : 'crit-soft', renk: 'line', w: 1 });
    s += S.kutu(x + 8, y + 32, 70, 12, { r: 3, dolgu: 'basic-soft', renk: 'basic', w: 1 });
    s += S.daire(x + 66, y + 17, 6, { dolgu: akar ? (Math.floor(t * 2) % 2 ? 'ok' : 'paper') : 'crit', renk: 'ink', w: 1 });
    return s;
  }
  const YBU_ADIM = [
    {
      ad: 'Anaesthesia during surgical closure',
      metin: 'If a continuous IV technique is not in use, moderate-dose isoflurane or propofol is added; for hypertension unresponsive to an opioid combined with a volatile anaesthetic or propofol, a vasodilator is started (Table 22–4), and fenoldopam may improve early renal function by increasing renal blood flow. For transfer, either morphine 10 mg or hydromorphone 2 mg is combined with propofol or dexmedetomidine. [[K7 s. 865]]',
      ciz: (S, t) => {
        const dar = S.dar, x0 = dar ? 40 : 60, w = dar ? 320 : 540, y0 = 30, h = dar ? 170 : 170;
        const u = Math.min(1, (t % 10) / 7);
        const sbp = (k) => (k < 0.3 ? 0.55 + 0.05 * Math.sin(k * 30) : k < 0.55 ? 0.55 + 0.35 * ((k - 0.3) / 0.25) : k < 0.62 ? 0.9 : 0.9 - 0.32 * Math.min(1, (k - 0.62) / 0.18) + 0.03 * Math.sin(k * 40));
        let s = `<path d="M${x0} ${y0}V${y0 + h}H${x0 + w}" class="sk-eksen"/>`;
        s += S.t(x0 - 10, y0 + h / 2, 'Systolic BP', { a: 'middle', c: 'k m', r: -90 });
        if (!dar) s += S.t(x0 + w, y0 + h + 40, 'time →', { a: 'end', c: 'k m' });
        const bol = (a, b, ad, rk) => `<rect x="${S.f(x0 + a * w)}" y="${y0}" width="${S.f((b - a) * w)}" height="${h}" style="fill:${S.renk(rk)};opacity:.5"/>` + S.t(x0 + ((a + b) / 2) * w, y0 + h + 20, ad, { a: 'middle', c: 'k b' });
        s += bol(0, 0.3, dar ? 'Volatile/propofol' : 'Isoflurane / propofol', 'basic-soft') + bol(0.3, 0.62, dar ? 'Resistant HTN' : 'Unresponsive HTN', 'warn-soft') + bol(0.62, 1, 'Vasodilator', 'ok-soft');
        const pts = [];
        for (let i = 0; i <= 100 * u; i++) { const k = i / 100; pts.push([x0 + k * w, y0 + h - sbp(k) * h]); }
        if (pts.length > 1) s += S.cizgi(pts, { renk: 'crit', w: 3 });
        s += dar ? S.t(x0 + 0.64 * w, y0 + 18, 'Table 22–4', { c: 'k b', renk: 'ok' }) : S.t(x0 + 0.63 * w, y0 + 18, ['Table 22–4: clevidipine, nicardipine,', 'GTN, nitroprusside, fenoldopam'], { c: 'k', renk: 'ok', lh: 16 });
        const yy = y0 + h + 48;
        s += pompa(S, x0, yy, true, t) + S.t(x0 + 96, yy + 22, 'Propofol / dexmedetomidine', { c: 'k b' }) + S.t(x0 + 96, yy + 42, 'Stopped on waking in the ICU', { c: 'k m' });
        s += S.rozet(dar ? x0 + 150 : x0 + 440, dar ? yy + 80 : yy + 28, 'Morphine 10 mg / hydromorphone 2 mg', { dolgu: 'clin-soft', renk: 'clin' });
        return s;
      }
    },
    {
      ad: 'Transfer safety',
      metin: 'Transfer to the ICU carries a risk of monitor failure, inadvertent drug overdose, interruption of infusions or haemodynamic instability. Minimum monitoring is ECG, arterial blood pressure and pulse oximetry; portable pumps, a full O₂ cylinder and a self-inflating bag, a spare ETT, a laryngoscope, suxamethonium and emergency drugs are prepared before the operation ends. [[K7 s. 865–866]]',
      ciz: (S, t) => {
        const dar = S.dar, mx = dar ? 14 : 20, mw = dar ? 352 : 330, my = 12, mh = 170;
        let s = S.kutu(mx, my, mw, mh, { r: 10, dolgu: 'paper', renk: 'ink', w: 2.4 });
        [['ECG', 'ecg', 'ok'], ['Arterial line', 'art', 'crit'], ['SpO₂', 'spo', 'basic']].forEach(([ad, tur, rk], i) => {
          const yy = my + 14 + i * 52;
          s += S.t(mx + 10, yy + 16, ad, { c: 'b k', renk: rk });
          s += dalga(S, mx + 62, yy, mw - 74, 34, t, tur, rk);
        });
        if (dar) {
          s += tupO2(S, 20, 214) + S.t(34, 350, 'O₂ cylinder', { a: 'middle', c: 'k' });
          s += balon(S, 84, 224) + S.t(140, 300, 'Ambu bag', { a: 'middle', c: 'k' });
          s += laringoskop(S, 238, 216) + S.t(276, 300, 'Laryngoscope', { a: 'middle', c: 'k' });
          s += ett(S, 90, 330) + S.t(130, 410, 'Spare ETT', { a: 'middle', c: 'k' });
          s += pompa(S, 230, 326, true, t) + S.t(272, 400, 'Pumps', { a: 'middle', c: 'k' });
          s += S.rozet(190, 440, 'Suxamethonium + emergency drugs', { dolgu: 'crit-soft', renk: 'crit' });
        } else {
          s += tupO2(S, 380, 20) + S.t(394, 156, 'O₂ cylinder', { a: 'middle', c: 'k' });
          s += balon(S, 450, 40) + S.t(506, 116, 'Ambu bag', { a: 'middle', c: 'k' });
          s += laringoskop(S, 380, 190) + S.t(420, 278, 'Laryngoscope', { a: 'middle', c: 'k' });
          s += ett(S, 490, 194) + S.t(540, 278, 'Spare ETT', { a: 'middle', c: 'k' });
          s += pompa(S, 30, 200, true, t) + pompa(S, 130, 200, true, t + 0.3) + S.t(122, 276, 'Portable infusion pumps', { a: 'middle', c: 'k' });
          s += S.rozet(530, 140, 'Suxamethonium', { dolgu: 'crit-soft', renk: 'crit' });
          s += S.rozet(170, 302, 'Minimum: ECG + arterial pressure + SpO₂', { dolgu: 'accent-soft', renk: 'accent' });
        }
        return s;
      }
    },
    {
      ad: 'First hours in the ICU',
      metin: 'In the ICU, the ETT is first connected to the ventilator and breath sounds are checked, then a standard handover is given. Mechanical ventilation and propofol/dexmedetomidine sedation continue for 1–12 h; in the first hours, relative hypovolaemia, hypertension despite analgesia (vasodilator/esmolol) and hypokalaemia/hypomagnesaemia are managed. Extubation is performed when muscle paralysis has worn off and haemodynamics are stable. [[K7 s. 866–867]]',
      ciz: (S, t) => {
        const dar = S.dar, x0 = dar ? 132 : 200, w = dar ? 232 : 420, y0 = 34, sat = dar ? 50 : 44;
        const X = (h) => x0 + (h / 12) * w;
        let s = '';
        (dar ? [0, 6, 12] : [0, 1, 6, 12]).forEach((h) => { s += `<line x1="${S.f(X(h))}" x2="${S.f(X(h))}" y1="${y0 - 6}" y2="${y0 + 5 * sat}" class="sk-izgara"/>` + S.t(X(h), y0 - 12, h + ' sa', { a: 'middle', c: 'k m' }); });
        const satir = (i, ad, a, b, rk, solan) => {
          const yy = y0 + i * sat;
          let z = S.t(x0 - 10, yy + sat / 2 + 3, ad, { a: 'end', c: 'b k' });
          z += `<rect x="${S.f(X(a))}" y="${yy + 8}" width="${S.f(X(b) - X(a))}" height="${sat - 18}" rx="7" style="fill:${S.renk(rk)}"/>`;
          if (solan) z += `<rect x="${S.f(X(solan[0]))}" y="${yy + 8}" width="${S.f(X(solan[1]) - X(solan[0]))}" height="${sat - 18}" rx="7" style="fill:${S.renk(rk)};opacity:.35"/>`;
          return z;
        };
        s += satir(0, dar ? 'Ventilation' : 'Mechanical ventilation', 0, 1, 'basic', [1, 12]);
        s += satir(1, dar ? 'Sedation' : 'Propofol / dexmed.', 0, 1, 'clin', [1, 12]);
        s += satir(2, dar ? 'Hypovolaemia' : 'Relative hypovolaemia', 0, 3, 'warn-soft');
        s += satir(3, dar ? 'HTN treatment' : 'HTN: vasodilator/esmolol', 0, 12, 'crit-soft');
        s += satir(4, 'K⁺ / Mg²⁺', 0, 12, 'ok-soft');
        const cur = (t % 10) / 10 * 12;
        s += S.cizgi([[X(cur), y0 - 4], [X(cur), y0 + 5 * sat]], { renk: 'ink', w: 1.6 });
        s += S.t(dar ? 20 : X(1) + 6, y0 + 5 * sat + 22, dar ? '1–12 h ventilation (depending on the patient)' : '1–12 h ventilation (depending on patient and operation)', { c: 'k m' });
        const ey = y0 + 5 * sat + 40;
        s += S.rozet(dar ? 190 : x0 + w / 2, ey + 12, 'Extubation: paralysis worn off + stable', { dolgu: 'ok-soft', renk: 'ok' });
        if (!dar) s += S.t(x0 + w / 2, ey + 44, 'Obese, elderly, lung disease: FRC ↓ and diaphragm dysfunction', { a: 'middle', c: 'k m' });
        return s;
      }
    },
    {
      ad: 'Drainage and tamponade',
      metin: 'Without a haemostatic defect, chest drain output >250–300 mL/h (10 mL/kg/h) in the first 2 hours is excessive and may require re-exploration; thereafter >100 mL/h is also worrying. Inadequately drained bleeding can cause cardiac tamponade requiring urgent reopening of the chest. [[K7 s. 866]]',
      ciz: (S, t) => {
        const dar = S.dar, x0 = dar ? 58 : 70, w = dar ? 304 : 540, y0 = 22, h = dar ? 250 : 220;
        const X = (sa) => x0 + (sa / 6) * w, Y = (ml) => y0 + h - (ml / 400) * h;
        let s = '';
        [0, 100, 200, 300, 400].forEach((v) => { s += `<line x1="${x0}" x2="${x0 + w}" y1="${S.f(Y(v))}" y2="${S.f(Y(v))}" class="sk-izgara"/>` + S.t(x0 - 8, Y(v) + 5, String(v), { a: 'end', c: 'k m' }); });
        [0, 1, 2, 3, 4, 5, 6].forEach((v) => { s += S.t(X(v), y0 + h + 18, String(v), { a: 'middle', c: 'k m' }); });
        s += `<path d="M${x0} ${y0}V${y0 + h}H${x0 + w}" class="sk-eksen"/>`;
        s += S.t(x0 + w / 2, y0 + h + 38, 'Hours in the ICU', { a: 'middle', c: 'k' });
        s += S.t(14, y0 + h / 2, 'mL/sa', { a: 'middle', c: 'k', r: -90 });
        // eşikler
        s += `<rect x="${x0}" y="${S.f(Y(300))}" width="${S.f(X(2) - x0)}" height="${S.f(Y(250) - Y(300))}" style="fill:var(--crit-soft)"/>`;
        s += S.cizgi([[X(2), Y(100)], [x0 + w, Y(100)]], { renk: 'crit', w: 2, kesik: true });
        s += S.t(X(0.1), Y(250) + 18, '>250–300 (first 2 h)', { c: 'b k', renk: 'crit' });
        s += S.t(x0 + w - 4, Y(100) - 8, '>100 afterwards', { a: 'end', c: 'b k', renk: 'crit' });
        const u = Math.min(1, (t % 10) / 7) * 6;
        const egri = (fn, rk, ad) => { const pts = []; for (let i = 0; i <= 60; i++) { const sa = (i / 60) * 6; if (sa > u) break; pts.push([X(sa), Y(fn(sa))]); } let z = pts.length > 1 ? S.cizgi(pts, { renk: rk, w: 3 }) : ''; if (u > 5.4 && ad) z += S.t(X(5.9), Y(fn(5.9)) - 8, ad, { a: 'end', c: 'b k', renk: rk }); return z; };
        s += egri((sa) => 150 * Math.exp(-sa / 1.6) + 25, 'ok', 'Expected decline');
        s += egri((sa) => 330 - 30 * sa, 'crit', 'Excessive: exploration');
        s += egri((sa) => (sa < 2.6 ? 190 - 20 * sa : Math.max(4, 138 - 260 * (sa - 2.6))), 'warn', '');
        if (u > 3.2) s += S.rozet(X(dar ? 3.9 : 3.6), Y(40), 'Undrained bleeding → tamponade?', { dolgu: 'warn-soft', renk: 'warn' });
        return s;
      }
    }
  ];

  VIZ.kl04d_ybunakil = (el) => SEKIL.adim(el, {
    baslik: 'Anaesthesia after bypass, ICU transfer and early monitoring',
    vb: [640, 316], vbDar: [380, 460], hareket: true, oto: false,
    adimlar: YBU_ADIM
  });

  /* ---------- 6) OPCAB ve perkütan kapak girişimleri ---------- */
  const GIRISIM = {
    opcab_d: { ad: 'OPCAB · Distal', renk: 'basic',
      metin: 'At the OPCAB distal anastomosis, the Octopus stabiliser lifts and fixes the anastomosis site by suction rather than pressing it downward (Figure 22–16); if needed, an intraluminal shunt protects coronary flow. Heparin is given at the full CPB dose, the CPB machine is kept ready; IV fluid loading and intermittent or continuous vasopressor support may be needed. [[K7 s. 867–868]]' },
    opcab_p: { ad: 'OPCAB · Proximal', renk: 'warn',
      metin: 'When a partial clamp is placed on the aorta for the proximal anastomosis, a vasodilator may be needed to lower SBP to 90–100 mmHg; IV glyceryl trinitrate is often chosen because it relieves myocardial ischaemia. OPCAB may reduce neurological complications and transfusion requirements. [[K7 s. 868]]' },
    tavr: { ad: 'TAVR', renk: 'crit',
      metin: 'In percutaneous aortic valve replacement the patient is taken to a hybrid operating theatre; while the valve is positioned under angiographic guidance, rapid ventricular pacing is used to prevent ventricular ejection. General anaesthesia or sedation may be used; under GA, TEE excludes paravalvular leak and damage to the adjacent mitral valve. [[K7 s. 868]]' },
    mitra: { ad: 'Mitral clip', renk: 'accent',
      metin: 'In catheter-based mitral repair, a clip advanced into the left atrium by transseptal puncture joins the anterior and posterior leaflets, creating a double-orifice valve. TEE confirms the reduction in regurgitation and the absence of iatrogenic mitral stenosis; advanced echocardiography skills are required. [[K7 s. 869]]' }
  };
  const KALP_ON = 'M-70 -60 C-110 -10 -80 90 20 140 C90 110 120 30 100 -40 C80 -90 -30 -100 -70 -60 Z';

  function opcabD(S, t, cx, cy) {
    const f = S.f, c = sistolFaz(t, 0.85), dx = 3 * c, dy = -4 * c, sc = 1 + 0.035 * c;
    let s = `<g transform="translate(${f(cx + dx)} ${f(cy + dy)}) scale(${f(sc)})">`;
    s += P(S, KALP_ON, 'clin-soft', 'clin', 2.4);
    s += P(S, 'M-26 -78 C-34 -20 -20 50 30 128', 'none', 'crit', 7) + P(S, 'M-26 -78 C-34 -20 -20 50 30 128', 'none', 'crit-soft', 3);
    s += P(S, 'M-30 -10 C-60 10 -80 40 -86 60', 'none', 'crit', 4);
    s += '</g>';
    // sabitlenmiş bölge (hareket etmez)
    s += P(S, elips(S, cx - 24, cy + 20, 30, 34), 'clin-soft', 'none', 0);
    s += P(S, `M${cx - 32} ${cy - 16} C${cx - 30} ${cy + 6} ${cx - 26} ${cy + 30} ${cx - 16} ${cy + 56}`, 'none', 'crit', 7);
    s += P(S, `M${cx - 31} ${cy + 4} C${cx - 29} ${cy + 18} ${cx - 26} ${cy + 32} ${cx - 22} ${cy + 42}`, 'none', 'basic', 3, ';stroke-dasharray:4 3');
    // Octopus ayakları (vantuzlu)
    const ayak = (ox) => {
      let z = P(S, `M${cx + ox - 6} ${cy - 18} C${cx + ox - 8} ${cy + 10} ${cx + ox - 2} ${cy + 36} ${cx + ox + 6} ${cy + 58}`, 'none', 'ink', 9) + P(S, `M${cx + ox - 6} ${cy - 18} C${cx + ox - 8} ${cy + 10} ${cx + ox - 2} ${cy + 36} ${cx + ox + 6} ${cy + 58}`, 'none', 'line', 5);
      for (let i = 0; i < 4; i++) z += S.daire(cx + ox - 6 + i * 3.2, cy - 10 + i * 20, 4.2, { dolgu: 'paper', renk: 'ink', w: 1.4 });
      return z;
    };
    s += ayak(-44) + ayak(-4);
    // eklemli kol
    s += P(S, `M${cx - 22} ${cy - 22} L${cx + 30} ${cy - 80} L${cx + 120} ${cy - 110}`, 'none', 'ink', 7) + P(S, `M${cx - 22} ${cy - 22} L${cx + 30} ${cy - 80} L${cx + 120} ${cy - 110}`, 'none', 'line', 3);
    [[cx - 22, cy - 22], [cx + 30, cy - 80], [cx + 120, cy - 110]].forEach(([x, y]) => { s += S.daire(x, y, 6, { dolgu: 'paper', renk: 'ink', w: 1.6 }); });
    s += P(S, `M${cx - 24} ${cy - 20} Q${cx - 80} ${cy - 70} ${cx - 120} ${cy - 96}`, 'none', 'basic', 2, ';stroke-dasharray:5 4');
    s += S.akis([[cx - 30, cy - 24], [cx - 80, cy - 66], [cx - 120, cy - 96]], t, { renk: 'basic', n: 4, hiz: 0.5, r: 2.6 });
    s += S.t(cx - 118, cy - 104, 'Vacuum', { c: 'k b', renk: 'basic' });
    s += S.t(cx + 60, cy - 128, 'Octopus arm', { c: 'k b' });
    s += S.t(cx - 100, cy + 70, 'LAD', { a: 'end', c: 'k b', renk: 'crit' });
    s += S.ok([[cx - 96, cy + 62], [cx - 32, cy + 34]], { renk: 'muted', w: 1.2 });
    s += S.t(cx + 54, cy + 40, ['Intraluminal', 'shunt'], { c: 'k', renk: 'basic', lh: 15 });
    return s;
  }
  function opcabP(S, t, cx, cy) {
    let s = '';
    s += `<g transform="translate(${cx} ${cy + 40}) scale(.8)">` + P(S, KALP_ON, 'clin-soft', 'clin', 2.4) + '</g>';
    s += boru(S, `M${cx - 10} ${cy - 20} C${cx - 10} ${cy - 80} ${cx + 10} ${cy - 120} ${cx + 70} ${cy - 124} C${cx + 120} ${cy - 128} ${cx + 140} ${cy - 100} ${cx + 140} ${cy - 60}`, 'crit', 40);
    // yan klemp: çıkan aortanın ön duvarından bir bölüm
    const kap = Math.min(1, (t % 6) / 2);
    s += P(S, `M${cx - 34} ${cy - 92} Q${cx - 50} ${cy - 70} ${cx - 34} ${cy - 48}`, 'none', 'ink', 5);
    s += P(S, `M${cx - 34} ${cy - 92} Q${cx - 18 + 8 * (1 - kap)} ${cy - 70} ${cx - 34} ${cy - 48}`, 'none', 'ink', 5);
    s += P(S, `M${cx - 34} ${cy - 92} L${cx - 140} ${cy - 128}`, 'none', 'ink', 6) + P(S, `M${cx - 34} ${cy - 48} L${cx - 140} ${cy - 120 + 8 * (1 - kap)}`, 'none', 'ink', 6);
    s += S.daire(cx - 140, cy - 124, 7, { dolgu: 'paper', renk: 'ink' });
    // ven grefti
    s += boru(S, `M${cx - 36} ${cy - 70} C${cx - 90} ${cy - 40} ${cx - 60} ${cy + 40} ${cx - 10} ${cy + 80}`, 'basic', 13);
    s += S.t(cx - 140, cy - 140, 'Partial (side) clamp', { c: 'k b' });
    s += S.t(cx + 60, cy - 150, 'Ascending aorta', { a: 'middle', c: 'k b', renk: 'crit' });
    s += S.t(cx - 100, cy + 20, ['Graft'], { a: 'end', c: 'k b', renk: 'basic', lh: 15 });
    return s;
  }
  function tavrCiz(S, t, cx, cy) {
    const f = S.f, ph = (t % 9) / 9, pace = ph > 0.33 && ph < 0.66, ac = S.clamp((ph - 0.36) / 0.22, 0, 1);
    let s = '';
    // LV çıkış yolu, aort kökü ve çıkan aorta (uzun eksen)
    s += P(S, `M${cx - 70} ${cy + 140} C${cx - 74} ${cy + 80} ${cx - 40} ${cy + 40} ${cx - 30} ${cy + 20} C${cx - 52} ${cy} ${cx - 52} ${cy - 30} ${cx - 30} ${cy - 46} L${cx - 26} ${cy - 150} L${cx + 26} ${cy - 150} L${cx + 30} ${cy - 46} C${cx + 52} ${cy - 30} ${cx + 52} ${cy} ${cx + 30} ${cy + 20} C${cx + 40} ${cy + 40} ${cx + 80} ${cy + 80} ${cx + 76} ${cy + 140}`, 'crit-soft', 'crit', 2.4);
    s += S.t(cx, cy + 130, 'LV', { a: 'middle', c: 'b' }) + S.t(cx + 40, cy - 120, 'Aorta', { c: 'k b', renk: 'crit' });
    // kılavuz tel
    s += P(S, `M${cx} ${cy - 160} L${cx} ${cy + 80} Q${cx} ${cy + 120} ${cx - 24} ${cy + 116} Q${cx - 40} ${cy + 106} ${cx - 20} ${cy + 92}`, 'none', 'ink', 1.6);
    // kalsifik yaprakçıklar (itilir)
    const yw = 30 - 8 * ac;
    s += P(S, `M${cx - 30} ${cy + 18} L${cx - 30 + yw * 0.6} ${cy - 16}`, 'none', 'muted', 4) + P(S, `M${cx + 30} ${cy + 18} L${cx + 30 - yw * 0.6} ${cy - 16}`, 'none', 'muted', 4);
    // stent kapak: kafes genişler
    const w = 10 + 22 * ac, top = cy - 34, bot = cy + 26;
    let ag = '';
    for (let i = 0; i <= 4; i++) { const x = cx - w + (i * 2 * w) / 4; ag += `M${f(x)} ${top} L${f(x + (i < 4 ? w / 4 : -w / 4))} ${f((top + bot) / 2)} L${f(x)} ${bot} `; }
    s += P(S, `M${f(cx - w)} ${top} H${f(cx + w)} V${bot} H${f(cx - w)} Z`, 'paper', 'ink', 1.6, ';fill-opacity:.4');
    s += P(S, ag, 'none', 'ink', 1.3);
    if (ac > 0 && ac < 1) s += P(S, elips(S, cx, (top + bot) / 2, w - 3, 26), 'accent-soft', 'accent', 1.2, ';opacity:.7');
    s += S.t(cx + 46, cy + 6, ['Stent', 'Valve'], { c: 'k b', lh: 15 });
    return { s, pace, ph };
  }
  function izPacing(S, x, y, w, t) {
    // son 4 sn'lik EKG + arter basıncı izi; 9 sn döngünün ortasında hızlı pacing, arter basıncı düzleşir
    const ekg = [], art = [];
    for (let i = 0; i <= 220; i++) {
      const k = i / 220, tt = t - (1 - k) * 4, xx = x + k * w;
      const ph = (((tt % 9) + 9) % 9) / 9, pz = ph > 0.33 && ph < 0.66;
      const per = pz ? 0.33 : 0.9, q = (((tt % per) + per) % per) / per;
      let e = 0, a;
      if (pz) { e = q < 0.04 ? 30 : q < 0.5 ? -9 * Math.sin((q - 0.04) / 0.46 * Math.PI) : 0; a = 0.3 + 0.05 * Math.sin(q * Math.PI * 2); }
      else { e = q > 0.18 && q < 0.21 ? 26 : q > 0.21 && q < 0.24 ? -6 : q > 0.4 && q < 0.55 ? 5 * Math.sin((q - 0.4) / 0.15 * Math.PI) : 0; a = q < 0.2 ? 0.3 : q < 0.32 ? 0.3 + 0.7 * Math.sin((q - 0.2) / 0.12 * Math.PI / 2) : 1 - 0.7 * ((q - 0.32) / 0.68); }
      ekg.push([xx, y + 30 - e]);
      art.push([xx, y + 110 - a * 50]);
    }
    let s = S.t(x, y - 6, 'ECG', { c: 'b k', renk: 'ok' }) + S.cizgi(ekg, { renk: 'ok', w: 2 });
    s += S.t(x, y + 54, 'Arterial line', { c: 'b k', renk: 'crit' }) + S.cizgi(art, { renk: 'crit', w: 2 });
    return s;
  }
  function mitraCiz(S, t, cx, cy) {
    const ph = (t % 10) / 10, f = S.f;
    const ilerle = S.clamp(ph / 0.35, 0, 1), kapa = S.clamp((ph - 0.45) / 0.2, 0, 1);
    let s = '';
    // RA, LA, LV, RV (şematik dört boşluk, önden)
    s += P(S, elips(S, cx - 62, cy - 50, 50, 42), 'basic-soft', 'basic', 2);
    s += P(S, elips(S, cx + 52, cy - 58, 54, 40), 'clin-soft', 'clin', 2);
    s += P(S, mermi(S, cx + 52, cy - 18, 50, 120), 'clin-soft', 'clin', 2);
    s += P(S, mermi(S, cx - 58, cy - 12, 44, 100, 18), 'basic-soft', 'basic', 2);
    s += P(S, `M${cx - 6} ${cy - 92} L${cx - 6} ${cy - 18}`, 'none', 'ink', 3);
    // IVC
    s += boru(S, `M${cx - 112} ${cy + 140} L${cx - 112} ${cy + 80}`, 'basic', 22);
    // mitral yaprakçıklar: klipe kadar açık-kapalı sallanır, sonra uçlar birleşir
    const sal = (1 - kapa) * 14 * Math.sin(t * 6);
    const lx = cx + 52 - 48, rx = cx + 52 + 48, my = cy - 18;
    const uc = kapa * 1;
    s += P(S, `M${lx} ${my} Q${lx + 20} ${my + 18} ${f(S.lerp(cx + 40 + sal, cx + 50, uc))} ${f(my + 30)}`, 'none', 'ink', 3.4);
    s += P(S, `M${rx} ${my} Q${rx - 20} ${my + 18} ${f(S.lerp(cx + 64 - sal, cx + 54, uc))} ${f(my + 30)}`, 'none', 'ink', 3.4);
    // MR jeti (klipten önce)
    if (kapa < 1) s += P(S, `M${cx + 52} ${my + 20} Q${cx + 30} ${my - 30} ${cx + 70} ${my - 64}`, 'none', 'warn', 6 * (1 - kapa), ';opacity:.7;stroke-dasharray:3 4');
    // kateter: IVC → RA → septum → LA → mitral
    const yol = [[cx - 112, cy + 140], [cx - 112, cy - 10], [cx - 70, cy - 48], [cx - 6, cy - 62], [cx + 40, cy - 56], [cx + 52, cy - 30], [cx + 52, my + 26]];
    const uzun = S.clamp(0.45 + ilerle * 0.55, 0, 1);
    const pts = [];
    for (let i = 0; i <= 40; i++) pts.push(S.boyunca(yol, (i / 40) * uzun));
    s += S.cizgi(pts, { renk: 'ink', w: 5 }) + S.cizgi(pts, { renk: 'accent-soft', w: 2 });
    const uc2 = pts[pts.length - 1];
    if (ilerle >= 1) {
      const ac = 12 * (1 - kapa);
      s += P(S, `M${f(uc2[0])} ${f(uc2[1] - 6)} L${f(uc2[0] - ac - 2)} ${f(uc2[1] + 8)} M${f(uc2[0])} ${f(uc2[1] - 6)} L${f(uc2[0] + ac + 2)} ${f(uc2[1] + 8)}`, 'none', 'accent', 4);
    }
    s += S.daire(cx - 6, cy - 62, 5, { dolgu: 'accent', renk: 'paper', w: 1.5 });
    s += S.t(cx - 62, cy - 44, 'RA', { a: 'middle', c: 'b k' }) + S.t(cx + 72, cy - 66, 'LA', { a: 'middle', c: 'b k' }) + S.t(cx + 52, cy + 66, 'LV', { a: 'middle', c: 'b k' });
    s += S.t(cx - 10, cy - 110, ['Transseptal', 'puncture'], { a: 'middle', c: 'k b', renk: 'accent', lh: 15 });
    return { s, kapa };
  }
  function kisaEksen(S, x, y, kapa) {
    let s = P(S, elips(S, x, y, 46, 30), 'paper', 'line', 1.6);
    if (kapa < 1) s += P(S, elips(S, x, y, 38, 10 + 8 * (1 - kapa)), 'crit-soft', 'crit', 2);
    else s += P(S, elips(S, x - 20, y, 16, 12), 'crit-soft', 'crit', 2) + P(S, elips(S, x + 20, y, 16, 12), 'crit-soft', 'crit', 2) + S.kutu(x - 4, y - 8, 8, 16, { r: 2, dolgu: 'accent', renk: 'accent' });
    s += S.t(x, y + 50, kapa < 1 ? 'Single orifice + MR' : 'Double orifice', { a: 'middle', c: 'k b', renk: kapa < 1 ? 'warn' : 'ok' });
    return s + S.t(x, y - 40, 'TEE short axis', { a: 'middle', c: 'k m' });
  }

  function opcabCiz(S, t, p) {
    const dar = S.dar, g = GIRISIM[p.m];
    const cx = dar ? 200 : 210, cy = dar ? 170 : 160;
    let s = '';
    if (p.m === 'opcab_d') {
      s += opcabD(S, t, cx, cy);
      const k = Math.min(1, (t % 8) / 5);
      const gx = dar ? 24 : 430, gy = dar ? 340 : 70;
      s += gosterge(S, gx, gy, dar ? 330 : 190, { ad: 'Blood pressure (schematic)', min: 0, max: 10, deger: 3 + 3.5 * k, renk: 'basic' });
      s += S.t(gx, gy + 40, k < 1 ? 'BP ↓ when the heart is positioned' : '↑ with fluid + vasopressor', { c: 'k b', renk: k < 1 ? 'warn' : 'ok' });
      if (!dar) {
        s += S.rozet(525, 170, 'Full CPB-dose heparin', { dolgu: 'basic-soft', renk: 'basic' });
        s += S.rozet(525, 206, 'CPB machine ready', { dolgu: 'paper', renk: 'line' });
        s += S.rozet(525, 242, 'Volatile + morphine: protection', { dolgu: 'paper', renk: 'line' });
      } else s += S.rozet(190, 420, 'Full-dose heparin · CPB ready', { dolgu: 'basic-soft', renk: 'basic' });
    } else if (p.m === 'opcab_p') {
      s += opcabP(S, t, cx, cy + 20);
      const k = Math.min(1, (t % 6) / 3);
      const gx = dar ? 24 : 420, gy = dar ? 340 : 80, gw = dar ? 330 : 200;
      s += gosterge(S, gx, gy, gw, { ad: 'Systolic BP (mmHg)', min: 60, max: 160, bant: [90, 100], bantRenk: 'warn-soft', bantCizgi: 'warn', deger: 140 - 45 * k, renk: 'warn', isaret: [60, 90, 100, 160] });
      s += S.rozet(dar ? 190 : 520, dar ? 420 : 170, 'IV glyceryl trinitrate', { dolgu: 'warn-soft', renk: 'warn' });
      if (!dar) s += S.t(520, 210, ['During clamping', 'target 90–100'], { a: 'middle', c: 'k', lh: 17 });
    } else if (p.m === 'tavr') {
      const r = tavrCiz(S, t, dar ? 110 : 160, dar ? 180 : 160);
      s += r.s;
      if (dar) s += izPacing(S, 200, 60, 166, t); else s += izPacing(S, 330, 40, 290, t);
      s += S.rozet(dar ? 282 : 475, dar ? 240 : 200, r.pace ? (dar ? 'Rapid pacing' : 'Rapid ventricular pacing') : 'No pacing', { dolgu: r.pace ? 'crit-soft' : 'paper', renk: r.pace ? 'crit' : 'line' });
      s += dar ? S.t(206, 276, r.pace ? ['Ejection stops,', 'valve is deployed'] : ['Normal', 'ejeksiyon'], { c: 'k m', lh: 18 }) : S.t(475, 234, r.pace ? 'Ejection stops, valve is deployed' : 'Normal ejection', { a: 'middle', c: 'k m' });
      if (dar) s += S.rozet(190, 430, 'TEE under GA: paravalvular leak, mitral', { dolgu: 'accent-soft', renk: 'accent' });
      else s += S.rozet(475, 300, 'TEE under GA: leak + mitral', { dolgu: 'accent-soft', renk: 'accent' });
    } else {
      const r = mitraCiz(S, t, dar ? 170 : 190, dar ? 180 : 150);
      s += r.s;
      s += kisaEksen(S, dar ? 190 : 510, dar ? 380 : 120, r.kapa);
      if (!dar) s += S.rozet(510, 240, 'TEE: MR ↓ · no iatrogenic MS', { dolgu: 'accent-soft', renk: 'accent' });
    }
    if (!dar) s += S.t(20, 300, g.ad, { c: 'b', renk: g.renk });
    return s;
  }

  VIZ.kl04d_opcab_tavr = (el) => SEKIL.sahne(el, {
    baslik: 'OPCAB and percutaneous valve procedures',
    vb: [640, 312], vbDar: [380, 450], hareket: true,
    secenek: { id: 'm', ad: 'Procedure', liste: [{ d: 'opcab_d', ad: 'OPCAB · Distal' }, { d: 'opcab_p', ad: 'OPCAB · Proximal' }, { d: 'tavr', ad: 'TAVR (aortic)' }, { d: 'mitra', ad: 'Mitral clip' }] },
    ciz: opcabCiz,
    metin: (p) => GIRISIM[p.m].metin
  });

  VIZ.kl04d_iabp_res = (el) => SEKIL.cizim(el, {
    baslik: 'Position of the intra-aortic balloon pump in the aorta',
    giris: 'Mark the position of the balloon in the descending aorta, just distal to the left subclavian artery. [[K7 s. 860]]',
    gorunumler: [{
      ad: 'Anatomical position',
      resim: '../img/klinik/04d-iabp-konum.webp',
      en: 1024, boy: 1372,
      noktalar: [
        { x: 592, y: 215, ad: 'Origin of the left subclavian artery', metin: 'The balloon is placed in the descending aorta, just distal to the left subclavian artery. [[K7 s. 860]]' },
        { x: 565, y: 315, ad: 'Upper tip of the balloon', metin: 'The upper tip of the balloon lies just distal to the left subclavian artery (placement in Figure 22–15). [[K7 s. 860]]' },
        { x: 545, y: 520, ad: 'Inflated balloon (descending thoracic aorta)', metin: 'It inflates at the dicrotic notch (1) and deflates fully as left ventricular ejection begins (2). [[K7 s. 860]]' },
        { x: 605, y: 755, ad: 'Renal arteries', metin: 'The figure shows the placement; the renal arteries are not discussed separately in the book, and the balloon sits in the descending aorta. [[K7 s. 860]]' },
        { x: 345, y: 1215, ad: 'Femoral artery access', metin: 'The diagram shows the catheter passing from below through the iliofemoral arteries into the descending aorta; the access route is not described separately in the book. [[K7 s. 859–860]]' },
        { x: 455, y: 405, ad: 'Aortic root and coronary ostia', metin: 'Inflation after the dicrotic notch augments diastolic pressure and coronary flow. [[K7 s. 859]]' }
      ]
    }]
  });

  VIZ.kl04d_ybunakil_res = (el) => SEKIL.cizim(el, {
    baslik: 'ICU transfer bed and mandatory equipment',
    giris: 'Identify the monitoring and emergency equipment attached to the bed for transfer from the operating theatre to intensive care. [[K7 s. 865–866]]',
    gorunumler: [{
      ad: 'Transfer equipment',
      resim: '../img/klinik/04d-ybu-nakil.webp',
      en: 1024, boy: 687,
      noktalar: [
        { x: 176, y: 168, ad: 'Portable monitor', metin: 'During transfer, at least the ECG, invasive arterial pressure and SpO₂ are monitored continuously. [[K7 s. 866]]' },
        { x: 705, y: 112, ad: 'Infusion pumps', metin: 'Infusion pumps are prepared before the operation ends; the aim is that drug infusions are not interrupted en route and that there are no dosing errors. [[K7 s. 866]]' },
        { x: 193, y: 425, ad: 'Full oxygen cylinder', metin: 'A full oxygen cylinder with a self-inflating bag must be ready. [[K7 s. 866]]' },
        { x: 845, y: 315, ad: 'Self-inflating bag', metin: 'A self-inflating bag for ventilation is prepared before transfer. [[K7 s. 866]]' },
        { x: 345, y: 445, ad: 'Spare ETT and laryngoscope', metin: 'A spare endotracheal tube and laryngoscope travel with the patient. [[K7 s. 866]]' },
        { x: 420, y: 465, ad: 'Emergency drugs (suxamethonium)', metin: 'Suxamethonium and emergency resuscitation drugs accompany the patient. [[K7 s. 866]]' },
        { x: 688, y: 515, ad: 'Chest drain collection unit', metin: 'In the first 2 hours, drainage >250–300 mL/h (10 mL/kg/h) is excessive and may require re-exploration; thereafter >100 mL/h is also worrying. [[K7 s. 866]]' }
      ]
    }]
  });

  VIZ.kl04d_opcab_octopus_res = (el) => SEKIL.cizim(el, {
    baslik: 'Epicardial suction stabiliser (Octopus) in OPCAB surgery',
    giris: 'Examine the placement of the suction stabiliser and the shunt during LAD anastomosis on the beating heart. [[K7 s. 867–868]]',
    gorunumler: [{
      ad: 'Surgical field',
      resim: '../img/klinik/04d-opcab-octopus.webp',
      en: 1024, boy: 1024,
      noktalar: [
        { x: 492, y: 505, ad: 'Stabiliser suction feet', metin: 'Suction fixes and lifts the anastomosis site without pressing it down, so haemodynamics are better preserved. [[K7 s. 867]]' },
        { x: 760, y: 405, ad: 'Articulated arm', metin: 'The articulated arm carrying the stabiliser (Figure 22–16, schematic); the fixation detail is not described in the book. [[K7 s. 867–868]]' },
        { x: 542, y: 525, ad: 'LAD and arteriotomy', metin: 'The distal anastomosis is sutured on this vessel; the region stabilised between the feet is shown. [[K7 s. 867–868]]' },
        { x: 543, y: 590, ad: 'Intraluminal shunt', metin: 'The surgeon may use an intraluminal shunt to maintain coronary blood flow while the distal anastomoses are sutured. [[K7 s. 868]]' },
        { x: 645, y: 745, ad: 'Graft (schematic)', metin: 'IV fluid loading and a vasopressor may be needed while the distal anastomoses are sutured. [[K7 s. 868]]' },
        { x: 165, y: 510, ad: 'Sternal retractor', metin: 'The frame holding the sternum open is shown schematically; it is not described separately in the book. In this operation heparin is usually given at the full CPB dose and the CPB machine is kept ready. [[K7 s. 867]]' },
        { x: 925, y: 265, ad: 'Vacuum line', metin: 'The stabiliser works by suction; its line is connected to a vacuum source. [[K7 s. 867]]' }
      ]
    }]
  });
})();
