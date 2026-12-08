/* Fizyoloji Bölüm 30 · Starling yasası ve kardiyak işlev bozukluğu (K1 İngilizce baskı s. 131–135).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz30-1'] = {
  no: 1, kok: 'For the Frank–Starling law and the length–tension relationship:', kagit: 'Paper A · physiology, Chapter 30', kaynak: '[[K1 s. 131–132]]',
  onermeler: [
    { t: 'Extrinsic neural or humoral stimulation is required for an increase in preload to raise stroke volume.', d: false, n: 'False. The Frank–Starling mechanism is an intrinsic property of the heart: when left ventricular preload rises with other factors constant, stroke volume increases without any need for neural or humoral regulation. [[K1 s. 131]]' },
    { t: 'The greatest contractile force in a cardiac sarcomere occurs at a length of about 2.2 μm.', d: true, n: 'True. At this length the number of actin–myosin cross-bridges is high and the thin filaments do not overlap. In the normal heart this length corresponds to an LVEDP of about 10–12 mmHg. [[K1 s. 131]]' },
    { t: 'When the sarcomere is stretched to 3.6 μm, the number of cross-bridges is greatest and active tension is highest.', d: false, n: 'False. At 3.6 μm actin and myosin do not overlap at all; the active tension generated is zero. Any stretch above 2.2 μm reduces the number of cross-bridges and the contractile force. [[K1 s. 131]]' },
    { t: 'When the sarcomere is shorter than 2.2 μm, tension falls; the thin filaments overlap, energy is expended doing work against friction and the sarcomere is distorted.', d: true, n: 'True. When end-diastolic volume is reduced and the sarcomere stretches less, these are the two reasons the book gives: contractile energy lost doing work against friction, and distortion of the sarcomere. [[K1 s. 131]]' },
    { t: 'If the left ventricle ejected only 1 mL less blood than the right ventricle with each beat, more than 3 L of extra blood would accumulate in the pulmonary circulation in one hour.', d: true, n: 'True. The most important consequence of the Frank–Starling mechanism is that it matches the stroke volumes of the two ventricles; a larger right ventricular stroke volume increases pulmonary blood flow and LVEDV, thereby increasing left ventricular stroke volume. [[K1 s. 132]]' },
  ],
};
VERI.sorular['fiz30-2'] = {
  no: 2, kok: 'For the classification of heart failure:', kagit: 'Paper A · physiology, Chapter 30', kaynak: '[[K1 s. 132–133]]',
  onermeler: [
    { t: 'Thyrotoxicosis and pregnancy can cause high-output heart failure.', d: true, n: 'True. In high-output failure the problem is the increased O₂ demand of the tissues; the book gives these two examples. [[K1 s. 132]]' },
    { t: 'Progressive pump failure of the left ventricle leading to right ventricular failure is called high-output heart failure.', d: false, n: 'False. This condition is called congestive heart failure. In high-output failure the cardiac output is normal but tissue demand is high. [[K1 s. 132]]' },
    { t: 'Annual mortality in systolic heart failure is lower than in diastolic heart failure.', d: false, n: 'False. Annual mortality in systolic failure is about 20% and is higher than that of many cancers; in diastolic failure it is 8%. Morbidity is marked in both groups. [[K1 s. 132–133]]' },
    { t: 'A chronically increased afterload first causes compensatory concentric hypertrophy of the left ventricle.', d: true, n: 'True. Examples are systemic hypertension and aortic stenosis. When the afterload keeps rising, compensation by hypertrophy fails, stroke volume falls and LVEDV rises. [[K1 s. 132]]' },
    { t: 'The fourth heart sound heard in diastolic heart failure shows that the contribution of atrial contraction to ventricular filling has disappeared.', d: false, n: 'False. On the contrary: in these patients the contribution of atrial contraction to filling is large, which is why a fourth heart sound can be heard. When atrial fibrillation develops this contribution is lost and filling falls markedly. [[K1 s. 133]]' },
  ],
};
VERI.sorular['fiz30-3'] = {
  no: 3, kok: 'For compensated and decompensated heart failure:', kagit: 'Paper A · physiology, Chapter 30', kaynak: '[[K1 s. 133–135]]',
  onermeler: [
    { t: 'In compensated heart failure cardiac output is reduced because ventricular function is impaired.', d: false, n: 'False. In compensated failure ventricular function is impaired, but cardiac output is normal thanks to sympathetic stimulation and increased blood volume. The state in which output falls is decompensated failure. [[K1 s. 133–134]]' },
    { t: 'Atrial and brain natriuretic peptides, produced by the heart, increase sodium retention in the kidney and so raise preload.', d: false, n: 'False. ANP and BNP cause natriuresis; they partly counterbalance the increase in plasma volume brought by the renin–angiotensin–aldosterone axis. [[K1 s. 134]]' },
    { t: 'Over time, a reduction in β-receptors (downregulation) reduces the response of the heart to sympathetic activity.', d: true, n: 'True. Sympathetic stimulation maintains output by increasing contractility and heart rate, but with chronic stimulation β-receptors are downregulated and the response weakens. [[K1 s. 134]]' },
    { t: 'By Laplace\'s law, a ventricle with a larger radius generates a higher pressure with the same wall tension.', d: false, n: 'False. With the same active tension, a ventricle with a large radius generates a lower pressure. A dilated heart is at a mechanical disadvantage: it must do more work for the same pressure. [[K1 s. 134]]' },
    { t: 'In paroxysmal nocturnal dyspnoea, blood redistributed from the legs on lying supine increases venous return and worsens pulmonary oedema.', d: true, n: 'True. Because the left ventricle cannot increase its output further, blood backs up in the pulmonary circulation; pulmonary oedema increases at night. [[K1 s. 135]]' },
  ],
};

const D30_NAV = [
  ['d30-yasa', 'Starling\'s law'], ['d30-sarkomer', 'Length–tension'], ['d30-esleme', 'Matching ventricular stroke volumes'],
  ['d30-yetersizlik', 'Heart failure'], ['d30-sisdia', 'Systolic and diastolic'], ['d30-kompanse', 'Compensated failure'],
  ['d30-dekompanse', 'Decompensated failure'], ['d30-sonuc', 'Forward and backward'],
  ['d30-p1', 'Part I'], ['d30-p2', 'Part II'], ['d30-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/30'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 3 · Cardiovascular physiology · Chapter 30', baslik: 'Starling\'s law and cardiac dysfunction',
  lede: 'The more the ventricle fills, the more strongly it contracts; this intrinsic property matches the stroke volumes of the two ventricles. In heart failure the curve moves down, the body first compensates, then the sarcomeres become overstretched and both forward and backward failure develop. [[K1 s. 131–135]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D30_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d30-yasa">
  <h2>The Frank–Starling law</h2>
  <div class="blk-body">
    <p>The force of ventricular contraction depends on the resting fibre length: with other factors constant, if left ventricular preload increases, stroke volume (SV) increases too; no neural or humoral regulation is needed for this. [[K1 s. 131]]</p>
  </div>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Frank–Starling curve: filling pressure and inotropy</h3></div>
    <div data-viz="f30_egri"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal ventricle, LVEDP 10 mmHg.</b> The curve is steep at first and flattens at high pressures. Adjust LVEDP and select an inotropic state: positive inotropy moves the curve up, negative inotropy moves it down. [[K1 s. 131]]</p>
    <p class="viz-foot">Schematic curves; the axes are as in Figure 30.1 of the book (LVEDP 0–20 mmHg, SV 0–100 mL) [[K1 s. 131]]. The definition of contractility is in Chapter 29 [[K1 s. 121]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The true preload is the left ventricular end-diastolic volume (LVEDV), but it is difficult to measure; left ventricular end-diastolic pressure (LVEDP) is often used instead. The relationship between SV and LVEDP is not linear: the same rise in pressure produces a large increase in SV at low filling pressures and a small increase at high filling pressures. Factors that change contractility shift the curve itself: at the same LVEDP, SV is higher with positive inotropy and lower with negative inotropy. [[K1 s. 131]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d30-sarkomer">
  <h2>The length–tension relationship: why does the sarcomere prefer 2.2 μm?</h2>
  <div class="blk-body">
    <p>The mechanism of the law is not fully understood; the traditional explanation is that the actin–myosin overlap in diastole determines how many cross-bridges will form in contraction. [[K1 s. 131]]</p>
  </div>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Stretch the sarcomere and watch the tension</h3></div>
    <div data-viz="f30_sarkomer"></div>
    <p class="viz-cap" aria-live="polite"><b>2.2 μm · maximum tension.</b> The number of cross-bridges is high and the thin filaments do not overlap. In the normal heart this length corresponds to LVEDP ≈ 10–12 mmHg. Use the slider to shorten or stretch the sarcomere. [[K1 s. 131–132]]</p>
    <p class="viz-foot">Schematic sarcomere; the values of 2.2 and 3.6 μm are from the book, while filament lengths and the left limb of the curve are representative [[K1 s. 131–132]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Below 2.2 μm the thin filaments overlap: energy is lost doing work against friction and the sarcomere is distorted. Above 2.2 μm fewer cross-bridges form and contraction weakens; this does not happen in the normal heart but can occur in ventricular failure. At 3.6 μm no overlap remains and the active tension is zero. [[K1 s. 131]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d30-esleme">
  <h2>The most important consequence: the stroke volumes of the two ventricles are matched</h2>
  <div class="blk-body">
    <p>The Frank–Starling mechanism matches the volumes ejected by the right and left ventricles on each beat. [[K1 s. 132]]</p>
  </div>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>If the left ventricle ejects 1 mL less, what accumulates in the lungs?</h3></div>
    <div data-viz="f30_esleme"></div>
    <p class="viz-cap" aria-live="polite"><b>Starling off · difference 1 mL/beat.</b> The left ventricle ejects 1 mL less than the right with each beat; the excess accumulates in the pulmonary circulation and exceeds 3 L in one hour. Switch Starling on: the accumulated blood raises LVEDV, the left ventricle ejects more and the accumulation stops. [[K1 s. 132]]</p>
    <p class="viz-foot">Model: accumulation = difference × heart rate × time; heart rate is adjustable, ventricle drawings are schematic. "1 mL/beat → more than 3 L in one hour" is from the book [[K1 s. 132]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The chain operates as follows: venous return to the right ventricle increases → right SV increases → pulmonary flow and LVEDV increase → left SV also increases. Without the mechanism, even a tiny difference would fill the lungs with blood within hours. [[K1 s. 132]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d30-yetersizlik">
  <h2>What is heart failure and how is it classified?</h2>
  <div class="blk-body">
    <p>Heart failure is the inability of the heart to provide enough cardiac output (CO) to meet the needs of the tissues. [[K1 s. 132]]</p>
  </div>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Heart failure map</h3></div>
    <div data-viz="f30_sinif"></div>
    <p class="viz-cap" aria-live="polite"><b>Classification.</b> Heart failure may be high-output or low-output. Low-output failure can affect either ventricle or progress from left to right (congestive failure). Pump dysfunction may be systolic or diastolic. Tap a box for details. [[K1 s. 132]]</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>In <b>high-output</b> failure the cardiac output is normal but the O₂ demand is high (thyrotoxicosis, pregnancy). In <b>low-output</b> failure demand is normal and output is not enough; either ventricle may fail in isolation. If progressive left ventricular failure also leads to right ventricular failure (RVF), this is called <b>congestive heart failure</b>. [[K1 s. 132]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> In high-output failure the output is often above normal; the problem is that even this high output cannot meet the increased demand.</div>
</section>

<section class="wrap blk ders-sec" id="d30-sisdia">
  <h2>Systolic and diastolic failure</h2>
  <div class="blk-body">
    <p>In systolic failure the ventricle cannot contract strongly enough; in diastolic failure it cannot fill adequately. The result of both is the same: SV falls. [[K1 s. 132–133]]</p>
  </div>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The ventricle that cannot contract and the one that cannot fill</h3></div>
    <div data-viz="f30_sisdia"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal ventricle.</b> SV 70 mL at an LVEDV of 120 mL. Select systolic failure: the curve moves down. Select diastolic failure: the curve stays in place but the ventricle cannot fill; raise the heart rate and switch on atrial fibrillation. [[K1 s. 133]]</p>
    <p class="viz-foot">The normal LVEDV of 120 mL and SV of 70 mL are from the book (Figure 30.3) [[K1 s. 133]]; the failure curves, the filling-pressure curve and the size of the atrial contribution are schematic.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>In <b>systolic failure</b> the ejection fraction (EF) is below 45%; annual mortality is about 20%, higher than that of many cancers. There are two causes. In myocyte dysfunction (ischaemia, myocarditis, Duchenne muscular dystrophy, post-infarction scar) SV falls, LVEDV rises and the heart enlarges (cardiomegaly). In chronically increased afterload (systemic hypertension, aortic stenosis) concentric hypertrophy develops first; when the afterload keeps rising, compensation fails, SV falls and LVEDV rises. [[K1 s. 132]]</p>
    <p>Whatever the cause, the heart requires more energy to maintain a normal SV: myocardial O₂ demand rises and cardiac reserve falls. When demand rises, as in exercise, low output and increased O₂ demand feed each other and the failure worsens (positive feedback). [[K1 s. 132]]</p>
    <p>In <b>diastolic failure</b> ventricular compliance is reduced: either relaxation is impaired (ischaemic heart disease, restrictive cardiomyopathy) or there is pathological hypertrophy (hypertension, hypertrophic obstructive cardiomyopathy, aortic stenosis). Filling is impaired and SV falls. [[K1 s. 132–133]]</p>
    <p>Because the atrial contribution to filling is large, a fourth heart sound may be heard. Atrial fibrillation abolishes this contribution. A high heart rate shortens diastolic filling time and LVEDV falls further; rate control with a β-blocker or a Ca²⁺ channel blocker helps prevent this. [[K1 s. 133]] Diastolic failure is increasingly recognised and often coexists with systolic failure; its annual mortality is 8% and its morbidity is marked. [[K1 s. 133]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book's 45% threshold is outdated: the 2021 ESC guideline defines heart failure with EF ≤ 40% as reduced (HFrEF), 41–49% as mildly reduced and ≥ 50% as preserved EF (HFpEF). Today's equivalent of diastolic failure is largely HFpEF.</div>
</section>

<section class="wrap blk ders-sec" id="d30-kompanse">
  <h2>Compensated heart failure</h2>
  <div class="blk-body">
    <p>In compensated failure ventricular function is impaired, but two mechanisms keep cardiac output normal: sympathetic stimulation and an increase in blood volume. [[K1 s. 133–134]]</p>
  </div>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The two mechanisms that rescue cardiac output</h3></div>
    <div data-viz="f30_kompanse"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Normal ventricle.</b> LVEDV 120 mL, SV 70 mL. Follow the steps: failing ventricle, sympathetic stimulation, increased blood volume and the counterbalancing effect of the natriuretic peptides. [[K1 s. 133–134]]</p>
    <p class="viz-foot">Schematic; the shape of the curves is based on Figure 30.4 of the book, intermediate values and heart rate are representative [[K1 s. 133]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Sympathetic stimulation</b> increases both contractility and heart rate; cardiac output is maintained even though SV is slightly reduced. Over time β-receptor numbers fall (downregulation) and the heart responds less to this stimulation. [[K1 s. 134]]</p>
    <p><b>With an increase in blood volume</b>, the falling output reduces renal blood flow (RBF); the kidneys increase plasma volume through the renin–angiotensin–aldosterone (RAA) axis. The increased preload raises SV by Starling's law. Atrial natriuretic peptide (ANP) and brain natriuretic peptide (BNP), secreted by the heart, partly counterbalance this through natriuresis. [[K1 s. 134]]</p>
    <p>The figure shows the combination of the two effects: on the curve raised by sympathetic stimulation, SV is slightly reduced and LVEDV slightly increased; but this increase is far smaller than the increase that would have been needed for the same SV without sympathetic stimulation. The increased heart rate makes up for the reduced SV. [[K1 s. 133]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d30-dekompanse">
  <h2>Decompensated heart failure: the descending limb of the curve</h2>
  <div class="blk-body">
    <p>As the disease progresses, the heart cannot eject a normal SV despite compensation; output falls and decompensated heart failure begins. [[K1 s. 134]]</p>
  </div>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>SV and pressure as the ventricle dilates</h3></div>
    <div data-viz="f30_dekomp"></div>
    <p class="viz-cap" aria-live="polite"><b>LVEDV 120 mL.</b> The sarcomeres are close to their optimal length. Increase LVEDV: beyond the peak the sarcomeres are overstretched and each additional increment of filling reduces SV; the enlarging ventricle generates a lower pressure with the same wall tension. [[K1 s. 134]]</p>
    <p class="viz-foot">Schematic; the shape of the curve is based on Figure 30.5 [[K1 s. 134]]. The radius is calculated from the volume of a sphere, and pressure by Laplace's law, P = 2T/r (T constant) [[K1 s. 83, 134]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>When the sarcomeres are stretched beyond the optimum length, the tension generated in contraction falls; increasing preload now reduces SV. Moreover, by Laplace's law (Chapter 20), a left ventricle with a large radius generates a lower pressure than a small one with the same active tension: the dilated heart has to do more work for the same pressure. [[K1 s. 134]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d30-sonuc">
  <h2>Clinical consequences: forward and backward failure</h2>
  <div class="blk-body">
    <p>The effects of decompensated failure fall into two groups: blood cannot be pumped forward adequately (forward failure) and it backs up upstream of the failing ventricle (backward failure). [[K1 s. 134]]</p>
  </div>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Forward and backward effects of heart failure</h3></div>
    <div data-viz="f30_sonuc"></div>
    <p class="viz-cap" aria-live="polite"><b>Forward failure.</b> The left ventricle cannot pump enough blood to meet the metabolic needs of the body: the kidney, muscles and coronary circulation are affected. Select the backward direction or tap an organ. [[K1 s. 134]]</p>
    <p class="viz-foot">Schematic circulation map; arrows show only the sequence. Capillary fluid exchange (Starling forces) is in Chapter 36 [[K1 s. 135, 158]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Forward.</b> Falling RBF impairs renal function and activates the RAA axis; plasma volume increases further and backward failure worsens. The left ventricle cannot meet the O₂ demand of exercise, causing fatigue; as failure worsens, fatigue starts first with the slightest effort and then at rest; the New York Heart Association (NYHA) classification reflects this. Acute left ventricular dysfunction can lead to cardiogenic shock: falling output reduces coronary flow, and ischaemia reduces contractility and output further; a vicious circle is established. [[K1 s. 134]]</p>
    <p><b>Backward.</b> The rise in LVEDV raises atrial pressure. As left atrial pressure rises, pulmonary interstitial pressure increases; Starling forces favour fluid leaving the vessels at the lung bases: pulmonary oedema and dyspnoea. Chronically high pulmonary venous pressure increases right ventricular afterload and can cause RVF. On lying supine at night, blood from the legs increases venous return; because the left ventricle cannot increase its output, the oedema worsens: paroxysmal nocturnal dyspnoea. [[K1 s. 134–135]]</p>
    <p>When right atrial pressure rises, central venous pressure increases; fluid leaves the vessels first in dependent regions: ankle and sacral oedema. In advanced RVF, ascites and hepatomegaly develop, together with liver dysfunction (e.g. coagulopathy). Gut wall oedema reduces nutrient absorption (cardiac cachexia) and drug absorption, and facilitates bacterial translocation; the vasodilator cytokines that result may cause further cardiac decompensation. [[K1 s. 135]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book states that bacteria produce the cytokines; in fact the vasodilator cytokines (e.g. TNF-α, IL-6) are produced by host immune cells responding to translocated bacteria and endotoxin.</div>
</section>

<section class="wrap blk ders-sec" id="d30-p1">
  <h2>In Part I</h2>
  <p class="intro">This chapter is tested in MTF questions through numbers and classifications: 2.2 and 3.6 μm, the 10–12 mmHg LVEDP corresponding to the optimum, "1 mL/beat → more than 3 L in an hour", examples of high- and low-output failure, the definition of congestive failure, the EF threshold for systolic failure and the mortality rates for systolic and diastolic failure (20% and 8%), the fourth heart sound, the two mechanisms of compensated failure, how natriuretic peptides affect volume regulation, Laplace's law and the forward and backward consequences. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz30-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz30-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz30-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d30-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Define Starling's law of the heart and draw its curve. How does the curve change in heart failure and how does the body compensate for this?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening question. Preparation time is 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Definition.</b> The force of contraction depends on the resting fibre length; with other factors constant, when preload (LVEDV) rises, SV increases without extrinsic regulation. Because LVEDV is difficult to measure, LVEDP is used; the relationship is not linear. [[K1 s. 131]]</li>
    <li><b>Mechanism.</b> The length–tension relationship: maximum tension at ≈ 2.2 μm (LVEDP ≈ 10–12 mmHg); in a shorter sarcomere the thin filaments overlap (friction, distortion); in a longer one cross-bridges decrease; at 3.6 μm tension is zero. State that the mechanism is not fully understood. [[K1 s. 131]]</li>
    <li><b>Importance.</b> It matches the SV of the two ventricles; a difference of 1 mL/beat would cause more than 3 L of blood to accumulate in the pulmonary circulation in one hour. [[K1 s. 132]]</li>
    <li><b>Heart failure.</b> Definition; high- and low-output; RVF, LVF, congestive. Systolic (EF &lt; 45%; myocyte damage or chronically increased afterload; annual mortality ≈ 20%) and diastolic (reduced compliance; S4, effect of AF and tachycardia; mortality 8%). [[K1 s. 132–133]]</li>
    <li><b>Change in the curve.</b> In systolic failure the curve moves down: lower SV at the same LVEDV. Increased energy and O₂ demand reduce reserve, and a vicious circle develops during exertion. [[K1 s. 132–133]]</li>
    <li><b>Compensation.</b> Sympathetic stimulation (contractility and rate; β-receptor reduction over time) and increased blood volume (RBF ↓ → RAA → preload ↑ → Starling; ANP/BNP counterbalance by natriuresis). [[K1 s. 133–134]]</li>
    <li><b>Decompensation and clinical features.</b> Overstretched sarcomere: descending limb of the curve; mechanical disadvantage by Laplace's law. Forward consequences (kidney, exercise/NYHA, cardiogenic shock) and backward consequences (pulmonary oedema, PND, RVF, peripheral oedema, ascites, hepatomegaly, gut oedema). [[K1 s. 134–135]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. The most efficient drawing here is the Frank–Starling curve: LVEDV (or LVEDP) on the x axis, SV on the y axis; the normal curve, with the positive inotropy curve above it and the negative below. Then add the low curve of the failing ventricle, the curve raised by sympathetic compensation and the decompensated curve descending after the peak, and mark the normal point (120 mL, 70 mL).</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why does the sarcomere generate no tension at all at 3.6 μm? Why is atrial fibrillation bad in diastolic failure and how is it prevented? What do natriuretic peptides do in compensation? Why is a dilated heart at a mechanical disadvantage? How does paroxysmal nocturnal dyspnoea arise? All the answers are in the sections above. [[K1 s. 131–135]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d30-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Frank–Starling law: when preload (LVEDV; in practice LVEDP) rises, SV increases intrinsically; the relationship is not linear, and inotropy moves the curve up or down. [[K1 s. 131]]</li>
    <li>Length–tension: maximum tension at ≈ 2.2 μm (LVEDP ≈ 10–12 mmHg); filament overlap in a short sarcomere, loss of cross-bridges in a long one; tension is zero at 3.6 μm. [[K1 s. 131]]</li>
    <li>The most important consequence of the mechanism is that it matches the SV of the two ventricles (a difference of 1 mL/beat → more than 3 L in an hour). [[K1 s. 132]]</li>
    <li>Heart failure is high- or low-output; RVF, LVF or congestive; systolic (EF &lt; 45%, mortality ≈ 20%/year) or diastolic (compliance ↓, S4, worsening with AF and tachycardia, mortality 8%/year). [[K1 s. 132–133]]</li>
    <li>In compensated failure output is normal: sympathetic stimulation (β-receptor reduction over time) and increased blood volume by the RAA axis; ANP and BNP counterbalance by natriuresis. [[K1 s. 133–134]]</li>
    <li>In decompensated failure the sarcomere is overstretched and extra preload reduces SV; by Laplace's law a large ventricle generates a lower pressure with the same tension. [[K1 s. 134]]</li>
    <li>Forward: renal failure and the RAA axis, exercise intolerance (NYHA), the coronary vicious circle in cardiogenic shock. Backward: pulmonary oedema, PND, RVF, ankle and sacral oedema, ascites, hepatomegaly, coagulopathy, gut oedema and cachexia. [[K1 s. 134–135]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="30"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/29">← Chapter 29 · Cardiac output and its measurement</a>
    <a href="#/dersler/fizyoloji/31">Next: Chapter 31 · Cardiac pressure–volume loops →</a>
  </nav>
</section>`,
};
