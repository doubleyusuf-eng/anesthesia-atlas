(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak çizim yardımcıları ---------- */
  const f1 = (v) => String(Math.round(v * 10) / 10);
  const CIFT = /(-?\d+(?:\.\d+)?)[ ,]+(-?\d+(?:\.\d+)?)/g;
  /* hz: tasarım koordinatını ekrana taşıyan eşleme; d() yalnız mutlak M/L/C/Q/Z yollarını dönüştürür */
  const hz = (pf, k = 1) => ({ k, p: pf, d: (s) => s.replace(CIFT, (m, a, b) => { const q = pf(+a, +b); return f1(q[0]) + ' ' + f1(q[1]); }) });
  const olcek = (k, ox, oy, x0 = 0, y0 = 0) => hz((x, y) => [ox + (x - x0) * k, oy + (y - y0) * k], k);
  const ic = (H, k, dx, dy, ayna) => hz((x, y) => H.p(dx + (ayna ? 230 - x : x) * k, dy + y * k), H.k * k);
  const yol = (S, d, dolgu, renk, w = 1.8, op = 1, kesik) =>
    `<path d="${d}" style="fill:${S.renk(dolgu || 'none')};stroke:${S.renk(renk || 'none')};stroke-width:${f1(w)};opacity:${op};stroke-linejoin:round;stroke-linecap:round${kesik ? ';stroke-dasharray:5 4' : ''}"/>`;
  const elips = (S, x, y, rx, ry, dolgu, renk, w = 1.2, op = 1) =>
    `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" style="fill:${S.renk(dolgu || 'none')};stroke:${S.renk(renk || 'none')};stroke-width:${w};opacity:${op}"/>`;
  const boru = (S, d, renk, w) => yol(S, d, null, renk, w) + yol(S, d, null, renk + '-soft', Math.max(1, w - 4));
  const nokta = (S, x, y, r, renk, op = 1) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" style="fill:${S.renk(renk)};stroke:${S.renk('paper')};stroke-width:1;opacity:${op}"/>`;
  const etiket = (S, q, s, o) => S.t(q[0], q[1], s, o);
  const akisH = (S, H, pts, t, o) => S.akis(pts.map((q) => H.p(q[0], q[1])), t, o);
  /* yumru (tümör) yolu: merkez, yarıçap, girinti */
  const yumru = (S, H, cx, cy, r, oran = 0.85) => {
    const pts = [];
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * 2 * Math.PI, rr = r * (1 + 0.08 * Math.sin(3 * a) + 0.05 * Math.cos(5 * a));
      pts.push(H.p(cx + rr * Math.cos(a), cy + rr * oran * Math.sin(a)));
    }
    return S.d(pts) + 'Z';
  };

  /* Böbrek + adrenal bez (yerel kutu 0..230 × 0..250); korteks dışta, medulla içte */
  const BOBREK = 'M60 112C22 118 14 205 56 228C92 246 158 240 176 206C166 188 150 178 152 162C154 146 168 136 176 122C160 98 100 100 60 112Z';
  const PELVIS = 'M174 160C150 158 132 166 130 176C128 188 146 194 172 190';
  const URETER = 'M160 192C166 206 170 222 172 244';
  const KORTEKS = 'M50 118C54 72 92 34 120 28C146 46 172 82 180 120C148 104 88 102 50 118Z';
  const MEDULLA = 'M82 106C90 80 108 60 120 54C134 70 146 88 152 106C128 98 104 98 82 106Z';
  function bez(S, H, o = {}) {
    let s = yol(S, H.d(BOBREK), 'basic-soft', 'basic', 1.8);
    s += yol(S, H.d(PELVIS), 'paper', 'basic', 1.3) + yol(S, H.d(URETER), null, 'basic', Math.max(1.5, 4 * H.k));
    const op = o.atrofi ? 0.35 : 1;
    s += yol(S, H.d(KORTEKS), 'warn-soft', 'warn', 1.8, op, o.atrofi);
    s += yol(S, H.d(MEDULLA), 'clin-soft', 'clin', 1.3, op);
    if (o.adenom) s += yol(S, yumru(S, H, 154, 90, 13, 0.9), 'crit-soft', 'crit', 1.6);
    if (o.tumor) s += yol(S, yumru(S, H, 116, 62, 40), 'crit-soft', 'crit', 1.8);
    return s;
  }

  /* ---------- 1) Adrenal bez, RAAS ve distal tübül (mekanizma animasyonu) ---------- */
  VIZ.kl14c_adrenal = (el) => SEKIL.sahne(el, {
    baslik: 'Adrenal gland, renin–aldosterone axis and distal tubule', vb: [640, 330], vbDar: [360, 628], hareket: true,
    secenek: { id: 'm', ad: 'Select a condition', liste: [
      { d: 'normal', ad: 'Normal physiology' }, { d: 'primer', ad: 'Primary' }, { d: 'sekonder', ad: 'Secondary' }, { d: 'eksik', ad: 'Deficiency' }] },
    ciz: adrCiz, metin: (p) => ADR_METIN[p.m]
  });
  const ADR = {
    normal: { ren: 0.5, ald: 0.5, kor: 0.5, sonuc: 'Na⁺ and water retained, K⁺ and H⁺ excreted', renk: 'ok', neden: null },
    primer: { ren: 0.12, ald: 0.95, kor: 0.5, sonuc: 'ECF ↑ · K⁺ ↓ · metabolic alkalosis', renk: 'crit',
      neden: ['Source: unilateral adenoma (Conn), bilateral', 'hyperplasia, very rarely carcinoma'] },
    sekonder: { ren: 0.95, ald: 0.9, kor: 0.5, sonuc: 'ECF ↑ · K⁺ ↓ · metabolic alkalosis', renk: 'crit',
      neden: ['Causes of raised renin: CHF, cirrhosis with ascites, nephrotic', 'syndrome, renal artery stenosis'] },
    eksik: { ren: null, ald: 0.08, kor: 0.08, sonuc: 'Hypovolaemia · Na⁺ ↓ · K⁺ ↑ · acidosis', renk: 'warn',
      neden: ['Atrophy/destruction of both glands: cortisol also deficient;', 'isolated mineralocorticoid deficiency is very rare'] }
  };
  const ADR_METIN = {
    normal: 'The cortex secretes aldosterone, cortisol (≈20 mg/day without stress) and androgens; the medulla produces catecholamines, 80% of which is adrenaline. [[K7 s. 1426–1427]] The renin–angiotensin system (especially angiotensin III), ACTH, acidosis and hyperkalaemia stimulate aldosterone secretion; aldosterone causes reabsorption of Na⁺ and water and secretion of K⁺ and H⁺ in the distal tubule and collecting duct. [[K7 s. 1427]]',
    primer: 'In primary aldosteronism, aldosterone rises independently of renin; renin is suppressed (dashed arrow). Hypokalaemia, hypertension and a raised aldosterone/renin ratio are typical. [[K7 s. 1428]] The net effect is volume expansion, a fall in K⁺ and metabolic alkalosis. [[K7 s. 1427]]',
    sekonder: 'In secondary hyperaldosteronism the stimulus comes from the kidney: plasma renin activity is high together with aldosterone. Preoperative spironolactone corrects the disturbances, and orthostatic changes indicate volume status. [[K7 s. 1428]]',
    eksik: 'Atrophy or destruction of both adrenal glands reduces aldosterone and cortisol together; Na⁺ is lost in the urine and K⁺ and H⁺ are retained. [[K7 s. 1428–1430]] This picture is accompanied by hyponatraemia, hypovolaemia, hypotension, hyperkalaemia and metabolic acidosis. [[K7 s. 1429–1430]]'
  };
  function gosterge(S, x, y, w, ad, v) {
    const lab = S.dar ? 104 : 92, lx = x + lab, lw = w - lab - 26;
    let s = S.t(x, y + 13, ad, { c: 'k b' });
    s += S.kutu(lx, y, lw, 16, { r: 8, dolgu: 'paper', renk: 'line' });
    s += yol(S, `M${f1(lx + lw / 2)} ${y - 4}L${f1(lx + lw / 2)} ${y + 20}`, null, 'muted', 1.2, 1, true);
    if (v == null) return s + S.t(lx + lw + 8, y + 13, '—', { c: 'k m' });
    const col = v > 0.8 ? 'crit' : v < 0.2 ? 'warn' : 'ok';
    s += S.kutu(lx, y, Math.max(16, lw * v), 16, { r: 8, dolgu: col, renk: col });
    return s + S.t(lx + lw + 8, y + 13, v > 0.8 ? '↑' : v < 0.2 ? '↓' : 'N', { c: 'b', renk: col });
  }
  function tubul(S, x, y, w, t, st, eks) {
    const a = st.ald;
    let s = S.t(x, y - 10, 'Distal tubule and collecting duct', { c: 'k b' });
    s += S.kutu(x, y, w, 40, { r: 18, dolgu: 'paper', renk: 'basic' });
    s += S.t(x + w - 10, y + 26, 'lumen → urine', { a: 'end', c: 'k m' });
    const n = Math.floor(w / 54), cw = w / n;
    for (let i = 0; i < n; i++) {
      s += S.kutu(x + i * cw + 2, y + 44, cw - 4, 50, { r: 12, dolgu: 'basic-soft', renk: 'basic', w: 1.2 });
      s += elips(S, x + i * cw + cw / 2, y + 72, 9, 6, 'basic', 'basic', 1, 0.45);
    }
    s += S.kutu(x, y + 104, w, 36, { r: 18, dolgu: 'crit-soft', renk: 'crit' });
    s += S.t(x + 10, y + 127, 'Peritubular capillary', { c: 'k m' });
    const hiz = 0.25 + 0.35 * a;
    [0.14, 0.4, 0.66].forEach((u, i) => {
      const xi = x + w * u, xk = xi + w * 0.08;
      if (!eks) s += S.akis([ [xi, y + 18], [xi, y + 122]], t + i * 0.7, { renk: 'basic', n: Math.max(1, Math.round(1 + a * 3)), hiz, r: 4.5 });
      if (!eks) s += S.akis([ [xk, y + 122], [xk, y + 18]], t + i * 0.4, { renk: i % 2 ? 'crit' : 'warn', n: Math.max(1, Math.round(a * 3)), hiz, r: 4 });
    });
    if (eks) {
      s += S.akis([ [x + 12, y + 20], [x + w - 12, y + 20]], t, { renk: 'basic', n: 7, hiz: 0.18, r: 4.5 });
      for (let i = 0; i < 7; i++) s += nokta(S, x + w * (0.5 + i * 0.07), y + 122 + (i % 2 ? -6 : 6), 4, i % 2 ? 'crit' : 'warn');
    }
    const ly = y + 160, lg = eks ? ['Na⁺ loss', 'K⁺ retained', 'H⁺ retained'] : ['Na⁺ reabsorbed', 'K⁺ excreted', 'H⁺ excreted'];
    ['basic', 'warn', 'crit'].forEach((c, i) => {
      const lx = x + i * (S.dar ? 116 : 108);
      s += nokta(S, lx + 5, ly - 5, 5, c) + S.t(lx + 15, ly, lg[i], { c: 'k' });
    });
    s += S.t(x, ly + 24, st.sonuc, { c: 'b k', renk: st.renk });
    if (st.neden) s += S.t(x, ly + 46, st.neden, { c: 'k m', lh: 17 });
    return s;
  }
  function adrCiz(S, t, p) {
    const m = p.m, st = ADR[m], dar = S.dar;
    const H = dar ? olcek(1, 40, 4) : olcek(1, 20, 30);
    let s = '';
    /* renin → anjiyotensin halkası (böbrekten kortekse) */
    const lev = st.ren == null ? 0.35 : st.ren;
    s += S.ok([ [22, 176], [4, 176], [4, 24], [78, 24], [80, 62]].map((q) => H.p(q[0], q[1])),
      { renk: m === 'sekonder' ? 'crit' : 'muted', w: 1.2 + 3 * lev, kesik: m === 'primer' || m === 'eksik', soluk: m === 'eksik' });
    s += etiket(S, H.p(10, 16), 'Renin → AT II/III', { c: 'k b', renk: m === 'sekonder' ? 'crit' : 'muted' });
    s += bez(S, H, { adenom: m === 'primer', atrofi: m === 'eksik' });
    /* aldosteron oku */
    const yolA = dar ? [H.p(172, 96), [336, 100], [336, 410]] : [H.p(172, 96), [262, 126], [262, 170], [298, 170]];
    s += S.ok(yolA, { renk: 'warn', w: 1.2 + 3.4 * st.ald, soluk: m === 'eksik' });
    s += S.t(dar ? 222 : 196, dar ? 94 : 120, 'Aldosterone', { c: 'k b', renk: 'warn' });
    /* göstergeler */
    const gx = dar ? 10 : 300, gw = dar ? 316 : 320, gy = dar ? 262 : 10;
    s += gosterge(S, gx, gy, gw, 'Renin', st.ren) + gosterge(S, gx, gy + 22, gw, 'Aldosterone', st.ald) + gosterge(S, gx, gy + 44, gw, 'Cortisol', st.kor);
    s += tubul(S, dar ? 10 : 300, dar ? 350 : 100, dar ? 340 : 320, t, st, m === 'eksik');
    /* korteks / medulla lejantı */
    const by = dar ? 600 : 296;
    s += nokta(S, (dar ? 10 : 20) + 5, by - 5, 5, 'warn') + nokta(S, (dar ? 10 : 20) + 5, by + 13, 5, 'clin');
    s += S.t((dar ? 10 : 20) + 15, by, dar ? ['Cortex: aldosterone, cortisol and androgens', 'Medulla: 80% adrenaline'] : ['Cortex: aldosterone, cortisol, androgens', 'Medulla: catecholamines, 80% adrenaline'], { c: 'k', lh: 18 });
    return s;
  }

  /* ---------- 2) Hidrokortizon stres dozu: iki rejimin 24 saatlik toplam dozu ---------- */
  VIZ.kl14c_steroid = (el) => SEKIL.grafik(el, {
    baslik: 'Hydrocortisone stress dose: total dose of the two regimens', vb: [640, 340], vbDar: [380, 400],
    x: { min: 0, max: 24, ad: 'Hours after the start of surgery', adimlar: [0, 8, 16, 24] },
    y: { min: 0, max: 350, ad: 'Total hydrocortisone (mg)', adimlar: [0, 100, 200, 300] },
    secenek: { id: 'r', ad: 'Regimen', liste: [{ d: 'iki', ad: 'Two regimens' }, { d: 'gel', ad: 'Conventional' }, { d: 'dus', ad: 'Low dose' }] },
    param: [{ id: 'h', ad: 'Selected hour', min: 0, max: 24, adim: 1, deger: 12, birim: 'h' }],
    egriler: [
      { f: (x) => gel(x), renk: 'clin', w: 3, goster: (p) => p.r !== 'dus' },
      { f: (x) => dus(x), renk: 'ok', w: 3, goster: (p) => p.r !== 'gel' },
      { f: (x) => endo(x), renk: 'muted', kesik: true }
    ],
    dikey: (p) => [{ x: p.h, ad: `${p.h} sa` }],
    noktalar: (p) => [
      ...(p.r !== 'dus' ? [{ x: p.h, y: gel(p.h), renk: 'clin' }] : []),
      ...(p.r !== 'gel' ? [{ x: p.h, y: dus(p.h), renk: 'ok' }] : [])
    ],
    ek: (S, p, X, Y) => {
      let s = S.cizgi([ [X(0), Y(300)], [X(24), Y(300)] ], { renk: 'crit', w: 1.5, kesik: true });
      s += S.t(X(0.4), Y(300) - 8, S.dar ? 'Max. stress >300 mg/day' : 'Daily cortisol >300 mg at maximal stress', { c: 'k', renk: 'crit' });
      if (p.r !== 'dus') [0, 8, 16].forEach((h, i) => {
        s += S.ok([ [X(h) + 1, Y(100 * i) - 2], [X(h) + 1, Y(100 * (i + 1)) + 6]], { renk: 'clin', w: 2.4 });
        s += S.t(X(h) + 7, Y(100 * (i + 1)) + 16, i ? (S.dar ? '100' : '100 mg IV') : (S.dar ? '100 conventional' : 'Conventional: 100 mg IV'), { c: 'k b', renk: 'clin' });
      });
      if (p.r !== 'gel') {
        s += S.t(X(0) + 7, Y(25) - 8, S.dar ? '25 low dose' : 'Low dose: 25 mg at induction', { c: 'k b', renk: 'ok' });
        s += S.t(X(S.dar ? 15 : 17), Y(dus(17)) + (S.dar ? 26 : -12), S.dar ? '+100/24 h' : '+100 mg / 24 h infusion', { c: 'k b', renk: 'ok', a: 'middle' });
      }
      s += S.t(X(23.6), Y(endo(23.6)) - 8, S.dar ? '≈20 mg/day' : 'basal endogenous production ≈20 mg/day', { c: 'k', renk: 'muted', a: 'end' });
      return s;
    },
    okuma: (p) => {
      const h = p.h, g = gel(h), d = Math.round(dus(h)), e = Math.round(endo(h));
      const a = p.r !== 'dus' ? `conventional regimen <b>${g} mg</b>` : '', b = p.r !== 'gel' ? `low-dose regimen <b>${d} mg</b>` : '';
      return `Total hydrocortisone given up to hour ${h}: ${[a, b].filter(Boolean).join(', ')}; unstressed endogenous production over the same time is ≈${e} mg. [[K7 s. 1430]] The conventional regimen is 100 mg every 8 hours starting on the morning of surgery, because cortisol secretion at maximal stress can exceed 300 mg/day; the low-dose regimen (25 mg at induction, then 100 mg over 24 hours) gives equal or higher cortisol levels and is suitable in diabetic patients. [[K7 s. 1430]]`;
    }
  });
  const gel = (x) => (x >= 24 ? 300 : 100 * (Math.floor(x / 8) + 1));
  const dus = (x) => 25 + (100 * x) / 24;
  const endo = (x) => (20 * x) / 24;

  /* ---------- 3) Feokromositoma: katekolamin, α₁ reseptör, monitör (mekanizma animasyonu) ---------- */
  VIZ.kl14c_feo = (el) => SEKIL.sahne(el, {
    baslik: 'Phaeochromocytoma: catecholamines, α₁ receptor and haemodynamics', vb: [640, 336], vbDar: [360, 530], hareket: true,
    secenek: { id: 'd', ad: 'Stage', liste: [
      { d: 'yok', ad: 'Without blockade' }, { d: 'alfa', ad: '1 α-blockade' }, { d: 'beta', ad: '2 α + β' },
      { d: 'manip', ad: '3 Manipulation' }, { d: 'lig', ad: '4 Vein ligation' }, { d: 'yanlis', ad: 'Wrong: beta without alpha' }] },
    ciz: feoCiz, metin: (p) => FEO_METIN[p.d]
  });
  const FEO = {
    yok: { cat: 1, a: 0, b: 0, r: 10, kb: 'yuksek', kh: 2.0,
      d: 'Paroxysmal HT, headache, sweating, palpitations', dd: ['Paroxysmal HT, headache,', 'sweating, palpitations'] },
    alfa: { cat: 1, a: 1, b: 0, r: 28, kb: 'normal', kh: 1.9,
      d: 'Phenoxybenzamine: BP ↓, plasma volume ↑, Hct ↓ (hidden anaemia)', dd: ['Phenoxybenzamine: BP ↓,', 'plasma volume ↑, Hct ↓'] },
    beta: { cat: 1, a: 1, b: 1, r: 28, kb: 'normal', kh: 1.15,
      d: 'Beta-blocker only after alpha-blockade is well established', dd: ['Beta-blocker only after alpha-blockade', 'is well established'] },
    yanlis: { cat: 1, a: 0, b: 1, r: 7, kb: 'cok', kh: 1.15,
      d: 'Beta-blockade without alpha-blockade → devastating hypertension', dd: ['Beta-blockade without alpha-blockade →', 'devastating hypertension'] },
    manip: { cat: 2.2, a: 1, b: 1, r: 18, kb: 'dalga', kh: 1.5,
      d: 'Phentolamine · nitroprusside · nicardipine · clevidipine', dd: ['Phentolamine · nitroprusside ·', 'nicardipine · clevidipine'] },
    lig: { cat: 0, a: 1, b: 1, r: 24, kb: 'dusuk', kh: 1.2, lig: 1, vp: 1,
      d: 'Hypotension → volume + phenylephrine / noradrenaline', dd: ['Hypotension → volume +', 'phenylephrine / noradrenaline'] }
  };
  const FEO_METIN = {
    yok: 'Catecholamines released from the tumour stimulate arteriolar α₁ receptors: vessels constrict and the heart rate rises. Paroxysmal hypertension, headache, sweating and palpitations are the main findings; an undiagnosed tumour may present with unexpected hypertension and tachycardia during abdominal manipulation. [[K7 s. 1431]]',
    alfa: 'The non-competitive alpha-blocker phenoxybenzamine corrects hypertension and chronic hypovolaemia; the fall in haematocrit as circulating volume expands may reveal an underlying anaemia. Adequacy is assessed by resting and orthostatic BP, heart rate, ventricular ectopy and ECG evidence of ischaemia. [[K7 s. 1431]]',
    beta: 'If heart rate needs to be controlled, beta-blockade is started only after alpha-blockade is well established; the rate slows on the monitor and BP stays normal. [[K7 s. 1431]]',
    yanlis: 'Beta-blockade started without alpha-blockade can trigger devastating hypertension in a patient with phaeochromocytoma: alpha receptors remain unblocked, vessels are constricted, pressure is very high. [[K7 s. 1431]]',
    manip: 'Catecholamine release increases at induction and during tumour manipulation; invasive arterial pressure is monitored and intubation is not attempted until deep anaesthesia is achieved. Phentolamine, nitroprusside, nicardipine or clevidipine are used; ephedrine, hypoventilation, large ketamine boluses, halothane and high-dose atracurium or morphine are avoided. [[K7 s. 1432]]',
    lig: 'When the tumour vein is ligated, the flow of catecholamines stops; hypovolaemia, ongoing adrenergic blockade and tolerance to high catecholamine concentrations cause hypotension. Volume is assessed by echocardiography or non-invasive monitoring of cardiac output or stroke volume, and a phenylephrine or noradrenaline infusion is often required. [[K7 s. 1432]]'
  };
  function feoTumor(S, H, t, st) { /* tasarım kutusu 10..240 × 10..300 */
    const B = ic(H, 0.75, 10, 70);
    let s = yol(S, H.d('M200 24L226 24L226 300L200 300Z'), 'basic-soft', 'basic', 1.6);
    s += boru(S, H.d('M120 103L202 103'), 'basic', Math.max(7, 12 * H.k));
    s += bez(S, B, { tumor: true });
    if (st.lig) s += yol(S, H.d('M161 90L161 116'), null, 'ink', 4) + yol(S, H.d('M171 90L171 116'), null, 'ink', 4);
    if (st.cat > 0) s += akisH(S, H, [ [98, 104], [200, 104], [213, 104], [213, 26]], t, { renk: 'accent', n: Math.round(4 * st.cat), hiz: st.cat > 1.5 ? 0.3 : 0.18, r: 4 });
    s += etiket(S, H.p(14, 56), 'Phaeochromocytoma', { c: 'k b', renk: 'crit' });
    s += etiket(S, H.p(213, 18), 'IVC', { c: 'k b', a: 'middle' });
    if (!S.dar) s += etiket(S, H.p(165, 132), st.lig ? 'Vein ligated' : 'Adrenal vein', { c: 'k', a: 'middle', renk: st.lig ? 'ink' : 'muted' });
    else if (st.lig) s += etiket(S, H.p(120, 150), 'Vein ligated', { c: 'k b' });
    return s;
  }
  function feoArteriol(S, H, t, st) { /* tasarım kutusu 262..448 × 40..260 */
    const cy = 150, x1 = 262, x2 = 448, dw = 16, k = H.k;
    const r = st.r + Math.sin(t * st.kh * 2 * Math.PI) * 1.2;
    let s = '';
    s += yol(S, H.d(`M${x1} ${cy - r}L${x2} ${cy - r}L${x2} ${cy + r}L${x1} ${cy + r}Z`), 'crit-soft', null, 0, 0.45);
    [ [cy - r - dw, cy - r], [cy + r, cy + r + dw]].forEach(([a, b]) => {
      s += yol(S, H.d(`M${x1} ${a}L${x2} ${a}L${x2} ${b}L${x1} ${b}Z`), 'warn-soft', 'warn', 1.4);
      for (let x = x1 + 12; x < x2 - 6; x += 22) { const q = H.p(x, (a + b) / 2); s += elips(S, q[0], q[1], 9 * k, 3.4 * k, 'warn', null, 0, 0.55); }
    });
    for (let x = x1 + 18; x < x2 - 8; x += 30) {
      [ [cy - r, 1], [cy + r, -1]].forEach(([yy, sg]) => {
        s += yol(S, H.d(`M${x} ${yy}L${x} ${yy + 6 * sg}L${x - 4} ${yy + 11 * sg}M${x} ${yy + 6 * sg}L${x + 4} ${yy + 11 * sg}`), null, 'clin', 1.6);
        const q = H.p(x, yy + 12 * sg);
        if (st.a) s += S.kutu(q[0] - 3.5, q[1] - 3.5, 7, 7, { r: 1.5, dolgu: 'ok', renk: 'ok', w: 1, soluk: st.vp });
        else if (st.cat > 0 && Math.sin(t * 3 + x) > -0.3) s += nokta(S, q[0], q[1], 3.6, 'accent');
      });
    }
    if (st.cat > 0) [-0.4, 0.4].forEach((o, i) => { s += akisH(S, H, [ [x1, cy + r * o], [x2, cy + r * o]], t + i, { renk: 'accent', n: Math.max(1, Math.round(3 * st.cat)), hiz: 0.22, r: 3.6 }); });
    if (st.vp) s += akisH(S, H, [ [x1, cy], [x2, cy]], t, { renk: 'ok', n: 4, hiz: 0.22, r: 4 });
    s += etiket(S, H.p(355, 58), 'Arteriole · α₁ receptor', { c: 'k b', a: 'middle' });
    const dur = st.r < 12 ? ['Vessel constricted', 'crit'] : st.r < 22 ? ['Constriction continues', 'warn'] : ['Vessel dilated', 'ok'];
    s += etiket(S, H.p(355, 244), dur[0], { c: 'k b', a: 'middle', renk: dur[1] });
    if (st.a) { const q = H.p(300, 270); s += S.rozet(q[0], q[1], 'α-blocker', { dolgu: 'ok-soft', renk: 'ok' }); }
    if (st.vp) { const q = H.p(410, 270); s += S.rozet(q[0], q[1], 'vasopressor', { dolgu: 'ok-soft', renk: 'ok' }); }
    return s;
  }
  const KB = { dusuk: [0.16, 0.38, 'warn', '↓ hypotension'], normal: [0.3, 0.6, 'ok', 'normal'], yuksek: [0.5, 0.84, 'crit', '↑ hypertension'], cok: [0.62, 0.98, 'crit', '↑↑ devastating HT'] };
  function abp(ph) { if (ph < 0.12) return Math.sin((ph / 0.12) * Math.PI / 2); const v = Math.exp(-(ph - 0.12) * 3.2); return v + 0.08 * Math.exp(-Math.pow((ph - 0.36) / 0.03, 2)); }
  function ekg(ph) {
    const g = (c, w, a) => a * Math.exp(-Math.pow((ph - c) / w, 2));
    return g(0.1, 0.025, 0.12) + g(0.22, 0.008, -0.1) + g(0.25, 0.01, 1) + g(0.28, 0.01, -0.25) + g(0.5, 0.05, 0.25);
  }
  function monitor(S, x, y, w, h, t, st) {
    let s = S.kutu(x, y, w, h, { r: 10, dolgu: 'paper', renk: 'line' });
    let sv = st.kb, lv;
    if (sv === 'dalga') { const e = Math.pow(Math.max(0, Math.sin(t * 1.3)), 2); lv = [0.3 + 0.32 * e, 0.6 + 0.38 * e, 'crit', 'sudden swings']; } else lv = KB[sv];
    const ya = y + 30, ha = h * 0.36, ye = ya + ha + 30, he = h * 0.18, N = 90;
    s += S.t(x + 10, y + 20, 'Arterial pressure', { c: 'k b' });
    [KB.normal[0], KB.normal[1]].forEach((v) => { s += yol(S, `M${x + 8} ${f1(ya + ha * (1 - v))}L${x + w - 8} ${f1(ya + ha * (1 - v))}`, null, 'muted', 1, 0.7, true); });
    const pa = [], pe = [];
    for (let i = 0; i <= N; i++) {
      const tau = t - 3 * (1 - i / N), ph = (((tau * st.kh) % 1) + 1) % 1, xx = x + 8 + (w - 16) * (i / N);
      pa.push([xx, ya + ha * (1 - (lv[0] + (lv[1] - lv[0]) * abp(ph)))]);
      pe.push([xx, ye + he * 0.7 - he * 0.75 * ekg(ph)]);
    }
    s += S.cizgi(pa, { renk: lv[2], w: 2.2 }) + S.cizgi(pe, { renk: 'basic', w: 1.8 });
    s += S.t(x + 10, ye - 12, 'ECG', { c: 'k b' });
    const atim = Math.exp(-Math.pow((((t * st.kh) % 1) - 0.25) / 0.08, 2));
    s += S.daire(x + 52, ye - 17, 4 + 2.5 * atim, { dolgu: 'crit', renk: 'paper', w: 1 });
    if (st.b) s += S.rozet(x + w - 46, ye - 17, 'β-blocker', { dolgu: 'basic-soft', renk: 'basic' });
    s += S.t(x + 10, y + h - 30, `BP: ${lv[3]}`, { c: 'k b', renk: lv[2] });
    s += S.t(x + 10, y + h - 11, `Heart rate: ${st.kh > 1.7 ? 'tachycardia' : st.kh > 1.3 ? 'increased' : 'controlled'}`, { c: 'k b', renk: st.kh > 1.7 ? 'crit' : 'ink' });
    return s;
  }
  function feoCiz(S, t, p) {
    const st = FEO[p.d], dar = S.dar;
    const A = dar ? olcek(0.7, 10, 6, 10, 10) : olcek(1, 0, 0);
    const B = dar ? olcek(0.85, 180, 6, 262, 40) : olcek(1, 0, 0);
    let s = feoTumor(S, A, t, st) + feoArteriol(S, B, t, st);
    s += dar ? monitor(S, 10, 230, 340, 244, t, st) : monitor(S, 466, 22, 166, 270, t, st);
    s += dar ? S.t(10, 500, st.dd, { c: 'b k', lh: 18, renk: p.d === 'yanlis' ? 'crit' : 'ink' })
      : S.t(20, 324, st.d, { c: 'b k', renk: p.d === 'yanlis' ? 'crit' : 'ink' });
    return s;
  }

  /* ---------- 4) Morbid obezite: FRC – kapanma kapasitesi, diyafram ve alveoller ---------- */
  VIZ.kl14c_obezite = (el) => SEKIL.sahne(el, {
    baslik: 'FRC, closing capacity and position in obesity', vb: [640, 336], vbDar: [360, 540], hareket: true,
    secenek: { id: 'poz', ad: 'Position', liste: Object.keys(POZ).map((d) => ({ d, ad: POZ[d].ad })) },
    param: [{ id: 'vki', ad: 'Body mass index (BMI)', min: 22, max: 50, adim: 1, deger: 42, birim: 'kg/m²' }],
    ciz: obCiz,
    metin: (p) => {
      const F = frcOf(p), alt = F < CC;
      const sin = `BMI = kg / m²; K7 defines ≥24 kg/m² as overweight, ≥30 as obese and >40 as severely (morbidly) obese. [[K7 s. 1432–1433]] `;
      const mek = alt
        ? `At this BMI and in the <b>${POZ[p.poz].ad.toLowerCase()}</b> position, FRC falls below closing capacity: during normal tidal breathing dependent alveoli close at end-expiration, causing V/Q mismatch and hypoxaemia. [[K7 s. 1433]]`
        : `At this BMI and in the <b>${POZ[p.poz].ad.toLowerCase()}</b> position, FRC is still above closing capacity. Chest wall fat reduces compliance and increased abdominal mass pushes the diaphragm upwards; the supine and Trendelenburg positions increase this fall. [[K7 s. 1433]]`;
      const poz = p.poz === 'otur' ? ' The 45° modified sitting position postoperatively improves ventilation and oxygenation. [[K7 s. 1436]]' : '';
      return sin + mek + poz + ' Volumes are schematic.';
    }
  });
  const POZ = { otur: { ad: 'sits up 45°', d: 0 }, sirt: { ad: 'Supine', d: 0.08 }, trend: { ad: 'Trendelenburg', d: 0.13 } };
  const CC = 0.4, VT = 0.12;
  const frcOf = (p) => 0.6 - (p.vki - 22) * 0.006 - POZ[p.poz].d;
  function obSinif(v) {
    if (v > 40) return ['Severe (morbid) obesity', 'crit'];
    if (v >= 30) return ['Obesity', 'warn'];
    if (v >= 24) return ['Overweight (K7)', 'basic'];
    return ['Below the overweight threshold', 'ok'];
  }
  const hacim = (F, tau) => F + (VT * (1 - Math.cos((2 * Math.PI * tau) / 4))) / 2;
  function spiro(S, x0, x1, yb, hh, t, F) {
    const Y = (v) => yb - v * hh;
    let s = yol(S, `M${x0} ${Y(1)}L${x0} ${yb}L${x1} ${yb}`, null, 'line', 1.4);
    s += S.kutu(x0, Y(CC), x1 - x0, yb - Y(CC), { r: 0, dolgu: 'crit-soft', renk: 'crit-soft', w: 0.5 });
    s += S.t(x0 + 8, yb - 10, 'Airway closure zone', { c: 'k', renk: 'crit' });
    s += yol(S, `M${x0} ${f1(Y(CC))}L${x1} ${f1(Y(CC))}`, null, 'crit', 1.8, 1, true);
    s += S.t(x1 - 4, Y(CC) + 18, 'Closing capacity', { c: 'k b', a: 'end', renk: 'crit' });
    s += yol(S, `M${x0} ${f1(Y(F))}L${x1} ${f1(Y(F))}`, null, 'basic', 1.6);
    s += S.t(x0 + 8, Y(F) - 8, 'FRC', { c: 'k b', renk: 'basic' });
    s += S.t(x0 - 8, (Y(1) + yb) / 2, 'Lung volume', { c: 'k m', a: 'middle', r: -90 });
    const N = 160, pts = [];
    for (let i = 0; i <= N; i++) { const tau = t - 12 * (1 - i / N); pts.push([x0 + (x1 - x0) * (i / N), Y(hacim(F, tau)), hacim(F, tau)]); }
    s += S.cizgi(pts, { renk: 'ink', w: 2.2 });
    let seg = [];
    pts.forEach((q) => { if (q[2] < CC) seg.push(q); else { if (seg.length > 1) s += S.cizgi(seg, { renk: 'crit', w: 3.4 }); seg = []; } });
    if (seg.length > 1) s += S.cizgi(seg, { renk: 'crit', w: 3.4 });
    const son = pts[N];
    s += S.daire(son[0], son[1], 5, { dolgu: son[2] < CC ? 'crit' : 'accent', renk: 'paper', w: 2 });
    s += S.t(x0 + 8, Y(F + VT) - 10, 'Tidal breathing', { c: 'k m' });
    return s;
  }
  function akciger(S, H, t, p, F) { /* tasarım kutusu 420..630 × 80..320 */
    const v = hacim(F, t), push = S.clamp(((p.vki - 22) / 28) * 0.6 + (POZ[p.poz].d / 0.13) * 0.4, 0, 1);
    const ap = 262 - push * 34, th = 3 + (p.vki - 22) * 0.55;
    let s = '';
    s += yol(S, H.d(`M430 ${ap + 18}C470 ${ap - 4} 566 ${ap - 4} 606 ${ap + 18}L606 318L430 318Z`), 'warn-soft', 'warn', 1.2, 0.8);
    s += etiket(S, H.p(518, 306), 'Increased abdominal mass', { c: 'k b', a: 'middle', renk: 'warn' });
    s += yol(S, H.d(`M${428 - th} 100L428 100L428 ${ap + 18}L${428 - th} ${ap + 18}Z`), 'warn-soft', 'warn', 1, 0.9);
    s += yol(S, H.d(`M608 100L${608 + th} 100L${608 + th} ${ap + 18}L608 ${ap + 18}Z`), 'warn-soft', 'warn', 1, 0.9);
    s += yol(S, H.d(`M470 96C444 116 434 180 434 ${ap + 16}C470 ${ap - 6} 566 ${ap - 6} 602 ${ap + 16}C602 180 592 116 566 96C546 86 490 86 470 96Z`), 'basic-soft', 'basic', 1.6);
    s += yol(S, H.d(`M432 ${ap + 17}C470 ${ap - 5} 566 ${ap - 5} 604 ${ap + 17}`), null, 'clin', 3.4);
    const br = [ [518, 82, 518, 126], [518, 126, 482, 150], [518, 126, 554, 150], [482, 150, 462, 138], [482, 150, 474, 186], [554, 150, 574, 138], [554, 150, 562, 186]];
    br.forEach(([a, b, c, d]) => { s += yol(S, H.d(`M${a} ${b}L${c} ${d}`), null, 'basic', Math.max(1.5, 4 * H.k)); });
    const kapali = v < CC, k = H.k;
    [ [456, 132, 0], [580, 132, 0], [472, 198, 1], [564, 198, 1]].forEach(([x, y, bag]) => {
      const q = H.p(x, y);
      if (bag && kapali) { [-9, 0, 9].forEach((o) => { s += elips(S, q[0] + o * k, q[1] + (o ? 2 : -3) * k, 6 * k, 2.2 * k, 'crit-soft', 'crit', 1.2); }); }
      else { const rr = 8 * k * (0.85 + 0.35 * (v - F) / VT); [ [-7, 3], [7, 3], [0, -6]].forEach(([ox, oy]) => { s += S.daire(q[0] + ox * k, q[1] + oy * k, rr, { dolgu: 'paper', renk: 'basic', w: 1.3 }); }); }
    });
    s += etiket(S, H.p(430 - th - 2, 92), 'Chest wall fat', { c: 'k', renk: 'warn' });
    s += etiket(S, H.p(612, ap + 4), 'Diaphragm', { c: 'k b', a: 'end', renk: 'clin' });
    return s;
  }
  function obCiz(S, t, p) {
    const W = S.w, dar = S.dar, v = p.vki, [snf, col] = obSinif(v), F = frcOf(p);
    let s = '';
    const barX = 16, barW = W - 32, barY = 30, xOf = (z) => barX + ((z - 20) / 30) * barW;
    s += S.t(barX, 18, `BMI ${v} kg/m² · ${snf}`, { c: 'b k', renk: col });
    [ [20, 24, 'ok'], [24, 30, 'basic'], [30, 40, 'warn'], [40, 50, 'crit']].forEach(([a, b, c]) => { s += S.kutu(xOf(a), barY, xOf(b) - xOf(a), 14, { r: 3, dolgu: c + '-soft', renk: c }); });
    s += S.daire(xOf(v), barY + 7, 8, { dolgu: col, renk: 'paper', w: 2 });
    [24, 30, 40].forEach((e) => { s += S.t(xOf(e), barY + 30, String(e), { a: 'middle', c: 'k m' }); });
    if (dar) {
      s += spiro(S, 34, 344, 290, 200, t, F);
      s += akciger(S, hz((x, y) => [62 + (x - 420) * 1.12, 304 + (y - 80) * 0.95], 1), t, p, F);
    } else {
      s += spiro(S, 40, 400, 322, 240, t, F);
      s += akciger(S, olcek(1, 0, 0), t, p, F);
    }
    if (F < CC) s += S.rozet(dar ? 190 : 220, dar ? 92 : 98, 'FRC < closing capacity · V/Q ↓', { dolgu: 'crit-soft', renk: 'crit' });
    return s;
  }

  /* ---------- 5) Karsinoid: portal geçiş, sistemik kaçış ve sağ kalp (mekanizma animasyonu) ---------- */
  VIZ.kl14c_karsinoid = (el) => SEKIL.sahne(el, {
    baslik: 'Carcinoid: portal passage, systemic escape and the right heart', vb: [640, 350], vbDar: [360, 290], hareket: true,
    secenek: { id: 'k', ad: 'Tumour site', liste: [{ d: 'gi', ad: 'Gut (portal)' }, { d: 'met', ad: 'Liver metastasis' }, { d: 'over', ad: 'Ovary / lung' }] },
    param: [{ id: 'salim', ad: 'Tumour stimulation (relative)', min: 1, max: 5, adim: 1, deger: 2 }],
    ciz: karCiz,
    metin: (p) => KAR[p.k] + (p.salim >= 4
      ? ' Surgical manipulation of the tumour and large boluses of histamine-releasing drugs (morphine, atracurium) increase release; somatostatin (of which octreotide is a long-acting analogue) reduces the release of vasoactive products. [[K7 s. 1437–1438]]'
      : ' Raise the slider to see release during manipulation. Diagnosis: urinary 5-HIAA, plasma chromogranin A. [[K7 s. 1437]]')
  });
  const KAR = {
    gi: 'Products of gastrointestinal carcinoid tumours travel via the portal vein to the liver and are largely broken down there; therefore most patients undergoing resection do not develop carcinoid syndrome. [[K7 s. 1437]]',
    met: 'Liver metastases bypass the portal circulation: serotonin, kallikrein and histamine reach the IVC and right heart via the hepatic vein. Plaques form on the valves and myocardium; tricuspid and pulmonary valve involvement is typical. [[K7 s. 1437]]',
    over: 'Products of extra-intestinal tumours such as those of the lung or ovary enter the systemic circulation without passing through the liver; flushing, bronchospasm, watery diarrhoea, BP swings (often hypotension) and supraventricular arrhythmia are seen. [[K7 s. 1437]]'
  };
  const MED = [ ['Serotonin', 'accent'], ['Kallikrein', 'warn'], ['Histamine', 'crit']];
  const KALP_YOL = [ [451, 134], [451, 100], [468, 70], [540, 140], [586, 96], [586, 30]];
  function karCiz(S, t, p) {
    const dar = S.dar, k = p.k, sis = k !== 'gi', n = 1 + p.salim;
    const H = dar ? olcek(0.55, 6, 100, 0, 20) : olcek(1, 0, 0);
    let s = '';
    /* üst bilgi: etkiler ve mediyatör lejantı */
    if (sis) {
      const ch = ['Flushing', 'Bronchospasm', 'Diarrhoea', 'BP swings', 'SVT'];
      const yer = dar ? [ [52, 22], [160, 22], [258, 22], [80, 52], [192, 52]] : [ [54, 26], [158, 26], [252, 26], [92, 54], [196, 54]];
      ch.forEach((c, i) => { s += S.rozet(yer[i][0], yer[i][1], c, { dolgu: 'crit-soft', renk: 'crit' }); });
    } else s += S.rozet(dar ? 180 : 170, dar ? 34 : 40, 'Breakdown in the liver → no syndrome', { dolgu: 'ok-soft', renk: 'ok' });
    MED.forEach(([ad, c], i) => { const x = (dar ? 14 : 20) + i * (dar ? 112 : 104), y = dar ? 82 : 84; s += nokta(S, x + 5, y - 5, 5, c) + S.t(x + 15, y, ad, { c: 'k' }); });
    /* yapılar */
    s += boru(S, H.d('M40 300C70 262 112 334 150 292C184 254 214 330 252 292'), 'warn', Math.max(9, 18 * H.k));
    s += boru(S, H.d('M150 286C170 252 228 236 282 206'), 'basic', Math.max(7, 12 * H.k));
    s += yol(S, H.d('M200 150C226 112 330 100 392 120C408 128 404 150 384 168C350 196 292 214 244 210C214 206 194 186 200 150Z'), 'clin-soft', 'clin', 1.8);
    s += boru(S, H.d('M384 138C404 136 424 134 444 134'), 'basic', Math.max(7, 12 * H.k));
    s += yol(S, H.d('M440 92L462 92L462 330L440 330Z'), 'basic-soft', 'basic', 1.5);
    s += boru(S, H.d('M584 100C588 72 590 48 586 22'), 'crit', Math.max(7, 12 * H.k));
    s += yol(S, H.d('M432 92C420 62 446 34 478 38C506 42 514 74 500 96C488 108 446 110 432 92Z'), 'crit-soft', 'crit', 1.8);
    s += yol(S, H.d('M498 98C520 84 572 82 598 104C612 126 590 170 552 190C532 170 506 140 498 98Z'), 'crit-soft', 'crit', 1.8);
    s += yol(S, H.d('M492 88L502 100M508 86L502 100'), null, 'ink', 2) + yol(S, H.d('M578 98L586 90M594 98L586 90'), null, 'ink', 2);
    s += yol(S, yumru(S, H, 110, 300, 13), 'accent-soft', 'accent', 1.6);
    if (k === 'over') s += elips(S, ...H.p(560, 300), 22 * H.k, 14 * H.k, 'accent-soft', 'accent', 1.6) + boru(S, H.d('M538 300L462 300'), 'basic', Math.max(6, 10 * H.k));
    if (k === 'met') [ [330, 150, 12], [362, 134, 9], [296, 178, 10]].forEach(([x, y, r]) => { s += yol(S, yumru(S, H, x, y, r), 'accent-soft', 'accent', 1.4); });
    if (sis) [ [496, 92], [506, 92], [580, 94], [592, 94]].forEach(([x, y]) => { const q = H.p(x, y); s += S.daire(q[0], q[1], Math.max(3, 5 * H.k), { dolgu: 'warn', renk: 'warn', w: 1 }); });
    /* mediyatör akışı */
    MED.forEach(([, c], i) => {
      const o = { renk: c, n, hiz: 0.14 + 0.02 * p.salim, r: dar ? 3.4 : 4.2 };
      if (k === 'gi') s += akisH(S, H, [ [110, 292], [150, 286], [210, 246], [282, 206], [300, 176]], t + i * 1.3, o);
      if (k === 'met') s += akisH(S, H, [ [330, 150], [384, 138], [444, 134], ...KALP_YOL], t + i * 1.3, o);
      if (k === 'over') s += akisH(S, H, [ [560, 300], [462, 300], [451, 300], ...KALP_YOL.slice(1)], t + i * 1.3, o);
    });
    if (k === 'gi') [ [294, 168], [306, 182], [286, 186]].forEach(([x, y]) => { const q = H.p(x, y); s += yol(S, `M${f1(q[0] - 4)} ${f1(q[1] - 4)}L${f1(q[0] + 4)} ${f1(q[1] + 4)}M${f1(q[0] + 4)} ${f1(q[1] - 4)}L${f1(q[0] - 4)} ${f1(q[1] + 4)}`, null, 'ok', 2); });
    /* etiketler */
    s += etiket(S, H.p(300, 128), 'Liver', { c: 'k b', a: 'middle', renk: 'clin' });
    s += etiket(S, H.p(dar ? 230 : 214, 258), 'Portal vein', { c: 'k', renk: 'basic' });
    s += etiket(S, H.p(470, 250), 'IVC', { c: 'k b', renk: 'basic' });
    s += etiket(S, H.p(556, 212), 'Right heart', { c: 'k b', a: 'middle', renk: 'crit' });
    s += etiket(S, H.p(40, 340), 'Gut + tumour', { c: 'k' });
    if (!dar) s += etiket(S, H.p(576, 22), 'Pulmonary artery', { c: 'k', a: 'end' });
    if (k === 'over') s += etiket(S, H.p(560, 336), 'Ovarian tumour', { c: 'k b', a: 'middle', renk: 'accent' });
    if (sis && !dar) s += etiket(S, H.p(630, 126), ['Tricuspid and', 'pulmonary valve', 'plaques'], { c: 'k', a: 'end', renk: 'warn', lh: 15 });
    return s;
  }

  /* ---------- 6) MEN: endokrin organ haritası, olgu ve cerrahi sıra ---------- */
  VIZ.kl14c_men = (el) => SEKIL.sahne(el, {
    baslik: 'MEN: map of endocrine organs, case and surgical sequence', vb: [640, 390], vbDar: [360, 270], hareket: true,
    secenek: { id: 'm', ad: 'Select a heading', liste: [
      { d: 'vaka', ad: 'Case (36 years)' }, { d: 'men1', ad: 'MEN 1' }, { d: 'men2a', ad: 'MEN 2a' }, { d: 'men2b', ad: 'MEN 2b (3)' }, { d: 'sira', ad: 'Surgical sequence' }] },
    ciz: menCiz, metin: (p) => MEN_METIN[p.m]
  });
  const MEN_ORG = ['hip', 'muk', 'tir', 'par', 'pan', 'adr'];
  const MEN_Y = { hip: 40, muk: 98, tir: 142, par: 176, pan: 248, adr: 306 };
  const MEN = {
    men1: { hip: ['Pituitary tumour'], par: ['Parathyroid tumour'], pan: ['Pancreas: gastrinoma, insulinoma', ['Pancreas: gastrinoma,', 'insulinoma']] },
    men2a: { tir: ['Medullary thyroid carcinoma', ['Medullary thyroid Ca']], par: ['Hyperparathyroidism'], adr: ['Phaeochromocytoma'] },
    men2b: { muk: ['Multiple mucosal neuromas', ['Mucosal neuromas']], tir: ['Medullary thyroid carcinoma', ['Medullary thyroid Ca']], adr: ['Phaeochromocytoma'] },
    vaka: { tir: [ ['Nodule + calcitonin ↑ → medullary thyroid Ca', 'Diarrhoea: calcitonin or other peptides'], ['Nodule + calcitonin ↑']],
      par: ['Hypercalcaemia → primary hyperparathyroidism', ['Hypercalcaemia → HPT']],
      adr: [ ['Headache + 240/140 mmHg at induction,', '140/min, PVCs → undiagnosed phaeochromocytoma?'], ['Crisis: 240/140 mmHg', '→ phaeochromocytoma?']] },
    sira: { adr: [ ['First: control the phaeochromocytoma medically', 'and remove it at the first operation'], ['Phaeo first: medical', 'control + resection']],
      tir: [ ['Then: thyroidectomy / parathyroid surgery'], ['Then thyroid surgery']] }
  };
  const MEN_METIN = {
    vaka: 'A 36-year-old woman with a thyroid nodule, diarrhoea, headache, hypercalcaemia and a raised calcitonin level presents for total thyroidectomy. At induction, her BP rises to 240/140 mmHg and her heart rate to 140/min, with frequent PVCs; surgery is cancelled, an arterial line is placed, and IV esmolol and nicardipine are given. [[K7 s. 1438–1439]] The hypercalcaemia is caused not by calcitonin but by the accompanying primary hyperparathyroidism. [[K7 s. 1439]]',
    men1: 'MEN type 1: tumours of the pancreas (gastrinoma, insulinoma), pituitary and parathyroids. [[K7 s. 1439]]',
    men2a: 'MEN type 2a: medullary thyroid carcinoma, phaeochromocytoma and hyperparathyroidism; this pattern matches the patient’s presentation. [[K7 s. 1439]]',
    men2b: 'MEN type 2b (type 3): medullary thyroid carcinoma, phaeochromocytoma and multiple mucosal neuromas. [[K7 s. 1439]]',
    sira: 'In MEN, phaeochromocytoma may consist of several small tumours; it is controlled medically before surgery and removed first if several operations are planned. Because the condition is hereditary, family members are screened for phaeochromocytoma, thyroid cancer and hyperparathyroidism. [[K7 s. 1439–1440]]'
  };
  function menCiz(S, t, p) {
    const dar = S.dar, M = MEN[p.m], H = dar ? olcek(0.72, 10, 4, 100, 0) : olcek(1.1, 30, 4, 100, 0);
    const on = (o) => !!M[o], op = (o) => (on(o) ? 1 : 0.4), pw = 1.8 + (Math.sin(t * 3) + 1) * 0.6;
    const cz = (o, d, dolgu, renk) => yol(S, H.d(d), dolgu, on(o) ? 'accent' : renk, on(o) ? pw : 1.4, op(o));
    let s = '';
    /* hipofiz */
    s += yol(S, H.d('M178 50C190 68 230 68 242 50'), null, 'muted', 1.6, op('hip')) + yol(S, H.d('M210 12L210 30'), null, 'basic', 3, op('hip'));
    s += cz('hip', 'M192 38C192 26 228 26 228 38C228 52 192 52 192 38Z', 'basic-soft', 'basic');
    /* mukoza */
    s += cz('muk', 'M150 98C165 86 180 110 195 98C210 86 225 110 240 98C255 86 262 104 270 98L270 114L150 114Z', 'crit-soft', 'crit');
    if (on('muk')) [ [172, 96], [214, 94], [250, 97]].forEach(([x, y]) => { const q = H.p(x, y); s += S.daire(q[0], q[1], 5 * H.k, { dolgu: 'accent', renk: 'paper', w: 1 }); });
    /* trakea, tiroit, paratiroitler */
    s += yol(S, H.d('M198 124L222 124L222 200L198 200Z'), 'paper', 'line', 1.2, 0.8);
    s += cz('tir', 'M206 150C190 118 160 122 160 152C160 178 186 188 204 166Z', 'clin-soft', 'clin');
    s += cz('tir', 'M214 150C230 118 260 122 260 152C260 178 234 188 216 166Z', 'clin-soft', 'clin');
    s += cz('tir', 'M200 154L220 154L220 168L200 168Z', 'clin-soft', 'clin');
    [ [170, 138], [250, 138], [172, 172], [248, 172]].forEach(([x, y]) => { const q = H.p(x, y); s += elips(S, q[0], q[1], 6 * H.k, 4.5 * H.k, 'warn', on('par') ? 'accent' : 'warn', on('par') ? 2 : 1, op('par')); });
    /* pankreas */
    s += cz('pan', 'M140 244C150 226 190 230 230 234C262 236 286 226 296 236C300 248 280 254 250 256C210 260 170 268 148 262C138 258 136 250 140 244Z', 'ok-soft', 'ok');
    /* böbrekler + adrenaller */
    [ic(H, 0.34, 108, 270), ic(H, 0.34, 234, 270, true)].forEach((B) => {
      s += `<g style="opacity:${on('adr') ? 1 : 0.35}">${bez(S, B, { tumor: on('adr') })}</g>`;
    });
    /* etiketler ve kılavuz çizgiler */
    const kenar = { hip: 232, muk: 274, tir: 262, par: 254, pan: 300, adr: 316 };
    MEN_ORG.forEach((o) => {
      if (!M[o]) return;
      const yazi = dar && M[o][1] ? M[o][1] : M[o][0], y = MEN_Y[o];
      const a = H.p(kenar[o], y), b = H.p(318, y);
      s += yol(S, `M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}`, null, 'accent', 1.2);
      const ty = Array.isArray(yazi) ? yazi : [yazi];
      s += S.t(b[0] + 6, b[1] + 5, ty, { c: 'k b', lh: dar ? 17 : 16, renk: p.m === 'sira' ? 'ink' : 'ink' });
    });
    if (p.m === 'sira') {
      [ ['adr', '1'], ['tir', '2']].forEach(([o, n]) => { const q = H.p(o === 'adr' ? 210 : 210, o === 'adr' ? 282 : 112); s += S.daire(q[0], q[1], 11, { dolgu: 'accent', renk: 'paper', w: 2 }) + S.t(q[0], q[1] + 5, n, { c: 'b k', a: 'middle', renk: 'paper' }); });
      /* soyağacı: aile taraması */
      const px = dar ? 196 : 470, py = dar ? 24 : 24, z = 13;
      s += yol(S, `M${px + z} ${py + z / 2}L${px + 56} ${py + z / 2}M${px + 34} ${py + z / 2}L${px + 34} ${py + 32}M${px + 6} ${py + 32}L${px + 70} ${py + 32}`, null, 'ink', 1.4);
      s += S.kutu(px, py, z, z, { r: 0, dolgu: 'paper', renk: 'ink' }) + S.daire(px + 62, py + z / 2, z / 2, { dolgu: 'accent', renk: 'ink' });
      [ [6, 0, 0], [38, 1, 1], [70, 0, 2]].forEach(([dx, kare, i]) => {
        const x = px + dx, y = py + 32;
        s += yol(S, `M${x} ${y}L${x} ${y + 10}`, null, 'ink', 1.4);
        s += kare ? S.daire(x, y + 10 + z / 2, z / 2, { dolgu: 'accent', renk: 'ink' }) : S.kutu(x - z / 2, y + 10, z, z, { r: 0, dolgu: i === 2 ? 'paper' : 'paper', renk: 'ink' });
      });
      s += S.t(px, py + 76, dar ? 'Family screening' : ['Family screening:', 'phaeo, thyroid Ca, HPT'], { c: 'k b', lh: 16 });
    }
    return s;
  }

  VIZ.kl14c_adrenal_resim = (el) => SEKIL.cizim(el, {
    baslik: 'Adrenal glands above the kidneys and a cortex–medulla section',
    giris: 'Examine the position of the glands above the kidneys and the separation of outer cortex and inner medulla in cross-section. [[K7 s. 1426–1427]]',
    gorunumler: [{
      ad: 'Anterior anatomical view and section', resim: '../img/klinik/14c-adrenal.webp', en: 1024, boy: 1024,
      noktalar: [
        { x: 262, y: 318, ad: 'Right adrenal gland', metin: 'The gland lies on the upper pole of the right kidney; the cortex secretes androgens, mineralocorticoids and glucocorticoids, and the medulla secretes catecholamines. [[K7 s. 1426]]' },
        { x: 518, y: 294, ad: 'Left adrenal gland', metin: 'The gland on the upper pole of the left kidney; both glands have a cortex and a medulla. [[K7 s. 1426]]' },
        { x: 830, y: 418, ad: 'Adrenal cortex (section)', metin: 'The outer part, the cortex, secretes aldosterone (mineralocorticoid), cortisol (glucocorticoid) and androgens; the androgens have almost no importance for anaesthetic management. [[K7 s. 1426–1427]]' },
        { x: 852, y: 468, ad: 'Adrenal medulla', metin: 'The inner part, the medulla, secretes catecholamines, mainly adrenaline, with small amounts of noradrenaline and dopamine. [[K7 s. 1426]]' },
        { x: 878, y: 548, ad: 'Adrenal vein', metin: 'The vein leaving the gland; in phaeochromocytoma, once the tumour\'s venous drainage is ligated the main problem is hypotension. [[K7 s. 1432]]' },
        { x: 566, y: 392, ad: 'Upper pole of the kidney', metin: 'The glands lie at the upper pole of the kidneys; the kidney is shown in the picture only to indicate position. [[K7 s. 1426]]' }
      ]
    }]
  });

  VIZ.kl14c_obezite_resim = (el) => SEKIL.cizim(el, {
    baslik: 'Ramped position and CPAP during recovery in morbid obesity',
    giris: 'Examine the ear–sternal notch alignment on the intubation ramp and postoperative CPAP support in the 45° sitting position. [[K7 s. 1435–1436]]',
    gorunumler: [{
      ad: 'Positions at induction and recovery', resim: '../img/klinik/14c-rampa.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 220, y: 468, ad: 'Intubation ramp (wedge pillows)', metin: 'The intubation ramp is very useful in the obese patient; in the picture the head and shoulders are raised with wedge pillows. [[K7 s. 1435]]' },
        { x: 170, y: 384, ad: 'Ear–sternal notch alignment', metin: 'The picture schematically shows the ramped position that aligns the external auditory meatus with the sternal notch (not described in the book). [[K7 s. 1435]]' },
        { x: 125, y: 490, ad: 'Videolaryngoscope', metin: 'If intubation looks difficult, videolaryngoscopy or fibreoptic bronchoscopy is used. [[K7 s. 1435]]' },
        { x: 670, y: 400, ad: '45° semi-sitting position', metin: 'The 45° modified sitting position improves ventilation and oxygenation. [[K7 s. 1436]]' },
        { x: 760, y: 185, ad: 'CPAP mask', metin: 'The risk of postoperative hypoxaemia can persist for days; oxygen or CPAP should be routinely considered. In patients with OSA, CPAP is considered until they can protect the airway. [[K7 s. 1436]][[K7 s. 1434]]' },
        { x: 412, y: 398, ad: 'Increased abdominal mass', metin: 'Increased abdominal mass pushes the diaphragm cephalad and reduces lung volumes in a manner similar to restrictive disease. [[K7 s. 1433]]' }
      ]
    }]
  });

  VIZ.kl14c_karsinoid_resim = (el) => SEKIL.cizim(el, {
    baslik: 'Right heart valve and endocardial involvement in carcinoid heart disease',
    giris: 'Examine the plaques forming on the right heart valves and myocardium in carcinoid syndrome. [[K7 s. 1437]]',
    gorunumler: [{
      ad: 'Anterior section of the right heart', resim: '../img/klinik/14c-karsinoid-kalp.webp', en: 1024, boy: 1024,
      noktalar: [
        { x: 290, y: 470, ad: 'Right atrium', metin: 'Carcinoid syndrome is associated with right heart disease; the right atrium is opened in the picture. [[K7 s. 1437]]' },
        { x: 340, y: 608, ad: 'Thickened tricuspid valve', metin: 'Plaque formation and sometimes tumour deposits are seen on the tricuspid valve. [[K7 s. 1437]]' },
        { x: 545, y: 745, ad: 'Right ventricular endocardial plaque', metin: 'Plaque formation on the valves and myocardium is the mechanism of carcinoid right heart disease. [[K7 s. 1437]]' },
        { x: 490, y: 425, ad: 'Thickened pulmonary valve', metin: 'Plaque formation and sometimes tumour deposits are seen on the pulmonary valve. [[K7 s. 1437]]' },
        { x: 600, y: 215, ad: 'Pulmonary artery', metin: 'The outflow vessel beyond the pulmonary valve; the disease involves the right heart. [[K7 s. 1437]]' },
        { x: 290, y: 800, ad: 'Inferior vena cava', metin: 'Extra-intestinal tumours and liver metastases bypass the portal circulation; their products cause systemic symptoms. [[K7 s. 1437]]' }
      ]
    }]
  });
})();
