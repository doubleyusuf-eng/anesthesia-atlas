/* Fizyoloji Bölüm 31 · Kardiyak basınç–hacim halkaları (K1 İngilizce baskı s. 136–140).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz31-1'] = {
  no: 1, kok: 'Consider the left ventricular pressure–volume loop and the effects of preload and afterload.', kagit: 'Paper A · physiology, Chapter 31', kaynak: '[[K1 s. 136–137]]',
  onermeler: [
    { t: 'During isovolumetric contraction, ventricular volume decreases by one stroke volume.', d: false, n: 'False. Isovolumetric contraction is the vertical limb of the loop: pressure rises and volume does not change. Stroke volume is ejected only after the aortic valve opens, during the ejection phase. [[K1 s. 136]]' },
    { t: 'The width of the pressure–volume loop represents the stroke volume.', d: true, n: 'True. The width is the difference between end-diastolic volume and end-systolic volume: SV = LVEDV − LVESV. [[K1 s. 137]] [[K1 s. 119]]' },
    { t: 'When preload increases, LVESV also rises slightly, because the increased cardiac output raises aortic pressure, that is, afterload.', d: true, n: 'True. The main widening of the loop comes from the rise in LVEDV (Starling); the small rise in LVESV is due to the increased afterload. Systolic and diastolic blood pressure rise slightly. [[K1 s. 137]]' },
    { t: 'The EDPVR reflects the passive diastolic compliance of the left ventricle; beyond a certain preload, LVEDP rises steeply.', d: true, n: 'True. Compliance is non-linear: when the elastic proteins and connective tissue in the myocardium reach their elastic limit, a small increase in volume causes a large increase in pressure. [[K1 s. 137]]' },
    { t: 'With an increase in afterload, the net result is that the rise in LVESV is greater than the rise in LVEDV; the loop looks taller and narrower.', d: true, n: 'True. The rate and extent of sarcomere shortening decrease and LVESV rises; with the addition of venous return LVEDV also rises, but by less. SV falls slightly. [[K1 s. 137]]' },
  ],
};
VERI.sorular['fiz31-2'] = {
  no: 2, kok: 'Consider contractility and the work of the heart.', kagit: 'Paper A · physiology, Chapter 31', kaynak: '[[K1 s. 137–139]]',
  onermeler: [
    { t: 'Positive inotropy increases the slope of the end-systolic pressure–volume relationship (ESPVR) line.', d: true, n: 'True. Contractility is shown on the graph by the slope of the ESPVR; it is altered externally by the autonomic nervous system, circulating hormones or positive inotropic drugs, and is independent of preload and afterload. [[K1 s. 137–138]]' },
    { t: 'When contractility increases, LVEDV falls more than LVESV.', d: false, n: 'False. The opposite is true: LVESV falls markedly, and with the addition of venous return LVEDV falls only slightly. Because LVESV falls more, SV increases. [[K1 s. 138]]' },
    { t: 'The area enclosed within the loop represents internal work (pressure work).', d: false, n: 'False. The area of the loop (pressure × volume) represents external work, that is, stroke work. Internal work is the area between the ESPVR, the EDPVR and the isovolumetric relaxation line. [[K1 s. 138]]' },
    { t: 'The pressure–volume area (PVA) is the sum of external and internal work and correlates surprisingly well with myocardial O₂ consumption.', d: true, n: 'True. A small difference remains, because basal metabolism accounts for a small percentage of the heart\'s energy expenditure independently of mechanical work. [[K1 s. 139]]' },
    { t: 'An increase in afterload decreases myocardial O₂ requirement, even if it does not markedly increase external work.', d: false, n: 'False. An increase in afterload increases internal work; therefore myocardial O₂ requirement rises. An increase in preload increases external work, and an increase in contractility increases external work; O₂ requirement rises with all three. [[K1 s. 139]]' },
  ],
};
VERI.sorular['fiz31-3'] = {
  no: 3, kok: 'Consider the right ventricular loop and the changes in loop shape in heart failure.', kagit: 'Paper A · physiology, Chapter 31', kaynak: '[[K1 s. 139–140]]',
  onermeler: [
    { t: 'The right ventricular loop is roughly rectangular, like that of the normal left ventricle.', d: false, n: 'False. The right ventricular loop is characteristically triangular; the left ventricular loop is roughly rectangular. [[K1 s. 136, 139]]' },
    { t: 'Although it pumps the same stroke volume, the stroke work of the right ventricle is only 20–25% of that of the left ventricle.', d: true, n: 'True. Because pulmonary vascular resistance and pulmonary artery pressure are low, the right ventricle works against a much lower afterload; the area of the loop is small. [[K1 s. 139]]' },
    { t: 'In the right ventricle, ejection begins early in systole: volume falls shortly after pressure starts to rise.', d: true, n: 'True. For this reason the loop has no distinct isovolumetric contraction limb and resembles a triangle. [[K1 s. 139]]' },
    { t: 'In systolic left ventricular failure, the ESPVR slope falls; LVEDV and LVESV rise and SV falls below normal.', d: true, n: 'True. Contractility falls, the ventricle ejects less blood than normal and more blood than normal is left behind. [[K1 s. 140]]' },
    { t: 'In diastolic left ventricular failure, the ESPVR slope falls and LVEDV rises.', d: false, n: 'False. In diastolic failure the problem is reduced compliance: the EDPVR follows a different (steeper) path and the ESPVR is unchanged. LVEDP rises, and LVEDV and SV fall. [[K1 s. 139–140]]' },
  ],
};

const D31_NAV = [
  ['d31-halka', 'Left ventricular loop'], ['d31-yuk', 'Preload, afterload, contractility'], ['d31-is', 'The loop and the work of the heart'],
  ['d31-sag', 'Right ventricle'], ['d31-yetmezlik', 'Heart failure'],
  ['d31-p1', 'Part I'], ['d31-p2', 'Part II'], ['d31-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/31'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 3 · Cardiovascular physiology · Chapter 31', baslik: 'Cardiac pressure–volume loops',
  lede: 'The pressure–volume loop summarises one cardiac cycle on a single graph: the effects of preload, afterload and contractility, the work of the heart and its O₂ requirement, how the right ventricular loop differs and the type of failure can all be read from the shape of the loop. [[K1 s. 136–140]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D31_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d31-halka">
  <h2>Left ventricular pressure–volume loop</h2>
  <p class="intro">When left ventricular (LV) pressure is plotted against volume, one cycle forms a closed loop; in the normal LV the loop is roughly rectangular and is divided into four phases. [[K1 s. 136]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>One cycle around the loop</h3></div>
    <div data-viz="f31_halka"></div>
    <p class="viz-cap" aria-live="polite"><b>End-diastole.</b> The ventricle is filled with 120 mL of blood and its pressure is low (LVEDP). The mitral valve is about to close. Play the animation or step through the phases one by one. [[K1 s. 136]] [[K1 s. 119]]</p>
    <p class="viz-foot">Schematic. LVEDV 120 mL, LVESV 50 mL and SV 70 mL are typical values [[K1 s. 119]]; diastolic blood pressure 80 mmHg, systolic 120 mmHg and LVEDP ≈ 8 mmHg are representative [[K1 s. 136]]. For the timeline of the cardiac cycle, see Chapter 28 [[K1 s. 117–119]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Each corner marks a valve event. At the bottom right corner the mitral valve closes; along the vertical <b>isovolumetric contraction</b> limb, pressure rises to diastolic blood pressure without a change in volume, and the aortic valve opens. During <b>ejection</b> the stroke volume (SV) is expelled into the aorta; the peak of the upper limb is systolic blood pressure. The aortic valve closes at the top left corner. Along the vertical <b>isovolumetric relaxation</b> limb, pressure once again falls at constant volume. The mitral valve then opens, and <b>diastolic filling</b> prepares the ventricle for the next contraction. [[K1 s. 136]]</p>
    <p>The right edge of the loop is the end-diastolic volume (LVEDV), the left edge is the end-systolic volume (LVESV), and its width is the SV: 120 − 50 = 70 mL, ejection fraction 70/120 ≈ 58%. [[K1 s. 119, 137]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d31-yuk">
  <h2>How do preload, afterload and contractility change the loop?</h2>
  <p class="intro">The loop sits between two boundary lines: the end-diastolic corner lies on the EDPVR curve and the end-systolic corner lies on the ESPVR line; the three determinants move these corners in different directions. [[K1 s. 137–138]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Change the three determinants and watch the loop</h3></div>
    <div data-viz="f31_yuk"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> LVEDV 120 mL, LVESV 50 mL, SV 70 mL. Choose a condition, or change preload, afterload and contractility with the sliders; the faint loop shows the normal reference loop. [[K1 s. 136–138]]</p>
    <p class="viz-foot">Schematic model: ESPVR linear, EDPVR exponential; half of the blood left in the ventricle is added to the next filling (addition of venous return). The direction of each change follows the textbook [[K1 s. 137–138]]; the numbers are representative.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl">
      <thead><tr><th>Change</th><th>Mechanism</th><th>Loop</th></tr></thead>
      <tbody>
        <tr><td><b>Preload ↑</b><br>(LVEDV, volume before contraction)</td><td>Sarcomeres stretched more in diastole contract more forcefully (Starling's law). The increased output raises aortic pressure, that is, afterload. [[K1 s. 136–137]]</td><td>LVEDV and SV rise and the loop widens; LVESV rises slightly; systolic and diastolic pressure rise slightly; LVEDP rises along the EDPVR. [[K1 s. 137]]</td></tr>
        <tr><td><b>Afterload ↑</b><br>(e.g. diastolic aortic pressure ↑)</td><td>Afterload is the stress that develops in the LV wall during ejection: the force that opposes myocyte shortening. When it rises, the rate and extent of sarcomere shortening decrease, less blood is ejected and LVESV rises; when venous return is added LVEDV rises, SV increases through Starling's mechanism and LVEDV approaches normal. [[K1 s. 137]]</td><td>Systolic and diastolic pressure rise; the rise in LVESV is greater than the rise in LVEDV; SV falls slightly; the loop is taller and narrower. [[K1 s. 137–138]]</td></tr>
        <tr><td><b>Contractility ↑</b><br>(positive inotropy)</td><td>Altered externally by the autonomic nervous system, circulating hormones or positive inotropic drugs; independent of preload and afterload. A more forceful contraction ejects additional blood. [[K1 s. 137–138]]</td><td>ESPVR slope increases; LVESV falls; with the addition of venous return LVEDV falls slightly; because LVESV falls more, SV increases. [[K1 s. 138]]</td></tr>
      </tbody>
    </table>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The key to reading the figure is the corners. Preload shifts the end-diastolic corner to the right along the EDPVR; afterload makes ejection end at a higher pressure, so the end-systolic corner moves up and to the right along the same ESPVR; contractility, by contrast, steepens the ESPVR itself, and the end-systolic corner moves to the left. In every case SV is the horizontal distance between the two corners. [[K1 s. 137–138]]</p>
    <p>The <b>EDPVR</b> (end-diastolic pressure–volume relationship) reflects the passive diastolic compliance of the LV. Compliance is non-linear: beyond a certain preload the elastic proteins and connective tissue in the myocardium reach their elastic limit and LVEDP rises steeply. [[K1 s. 137]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> In its afterload example the book says that the rise in LVEDV "increases contractility"; the Starling mechanism does not change contractility (the ESPVR slope), it increases the force of contraction along the same ESPVR. Contractility, as the book also says, is independent of preload and afterload.</div>
</section>

<section class="wrap blk ders-sec" id="d31-is">
  <h2>The loop and the work of the heart</h2>
  <p class="intro">The mechanical work of the heart is measured by two areas: the inside of the loop shows external work, and the triangle to the left of the loop between the ESPVR and the EDPVR shows internal work. [[K1 s. 138]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>External work, internal work and O₂ requirement</h3></div>
    <div data-viz="f31_is"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> The area of the loop is external work (stroke work); the area between the ESPVR, the EDPVR and the isovolumetric relaxation line is internal work. Their sum is the PVA. Increase preload, afterload or contractility: which area grows? [[K1 s. 138–139]]</p>
    <p class="viz-foot">Schematic: the areas are calculated from the model of the previous figure and shown as a percentage of normal. The direction of each change follows the textbook [[K1 s. 139]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>External work</b> (stroke work) is the energy spent to expel blood from the ventricle under pressure; in one cycle it equals the area inside the loop (pressure × volume). <b>Internal work</b> ("pressure work") is spent during isovolumetric contraction: because the myofilaments do not shorten, this potential energy is converted to heat in diastole. [[K1 s. 138]]</p>
    <p>Total work, that is the <b>pressure–volume area</b> (PVA), correlates surprisingly well with myocardial O₂ consumption. Most of the energy of the heart goes to mechanical work; a small percentage supports basal metabolism, and this accounts for the small difference between PVA and O₂ consumption. [[K1 s. 139]]</p>
    <p>In the figure the two areas change independently of each other; therefore estimating O₂ requirement from stroke work alone is misleading. All three determinants increase O₂ requirement: preload increases external work; afterload may not markedly increase external work but increases internal work; contractility may not increase internal work but increases external work. [[K1 s. 139]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book defines external work as "kinetic energy"; the area of the loop is pressure–volume work, and the kinetic energy gained by the blood at rest is only ≈ 1% of this. Internal work (potential energy) is likewise the elastic energy stored in the contracted myocardium at end-systole and converted to heat during relaxation.</div>
</section>

<section class="wrap blk ders-sec" id="d31-sag">
  <h2>Right ventricular loop</h2>
  <p class="intro">The right ventricle (RV) ejects the same stroke volume at a much lower pressure; its loop is characteristically triangular. [[K1 s. 139]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Both ventricles on the same axes</h3></div>
    <div data-viz="f31_sag"></div>
    <p class="viz-cap" aria-live="polite"><b>Same scale.</b> Both ventricles eject 70 mL, but the RV loop remains a small triangle at the base of the LV loop. Its area represents stroke work and is 20–25% of the LV loop area. Enlarge the RV loop and examine its corners. [[K1 s. 139]]</p>
    <p class="viz-foot">Schematic: the RV loop is drawn in the 0–30 mmHg range [[K1 s. 139]]; the corner values are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>In the figure the two loops have the same width but very different heights: the whole difference comes from pressure. Because pulmonary vascular resistance, and therefore pulmonary artery pressure, is low, the RV works against a much lower afterload. Ejection begins early in systole: volume falls shortly after RV pressure starts to rise, so the loop has no distinct isovolumetric limb. [[K1 s. 139]]</p>
    <p>In the RV, stroke work makes up a larger part of total work than in the LV. For this reason the RV fails more readily in pulmonary hypertension than the LV does in systemic hypertension. [[K1 s. 140]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d31-yetmezlik">
  <h2>The loop in heart failure</h2>
  <p class="intro">Left ventricular failure is systolic, diastolic or mixed; systolic failure alters the ESPVR and diastolic failure alters the EDPVR. [[K1 s. 140]] [[K1 s. 132]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Which pressure–volume relationship has changed?</h3></div>
    <div data-viz="f31_yetmezlik"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> LVEDV 120 mL, LVESV 50 mL, SV 70 mL, EF ≈ 58%. Choose systolic or diastolic failure. [[K1 s. 119, 140]]</p>
    <p class="viz-foot">Schematic model (the same as the previous model); compensatory mechanisms are not shown. The direction of each change follows the textbook [[K1 s. 139–140]]; in systolic failure EF is below 45% [[K1 s. 132]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>SV falls in both forms of failure, but the loop changes in different directions: in systolic failure the loop shifts to the right and narrows; in diastolic failure its right edge is pulled to the left and its bottom right corner (LVEDP) rises. What makes the distinction is which corner moves along which boundary line. [[K1 s. 139–140]]</p>
  </div>
  <div class="cols" style="margin-top:14px">
    <div class="card"><span class="tag crit">Systolic failure</span>
      <p style="margin-top:8px">Contractility falls: the slope of the ESPVR decreases. The LV ejects a below-normal SV, LVESV stays higher than normal and LVEDV rises. [[K1 s. 140]]</p>
    </div>
    <div class="card"><span class="tag warn">Diastolic failure</span>
      <p style="margin-top:8px">LV compliance falls: the EDPVR follows a different (steeper) path and the ESPVR is unchanged. LVEDP rises, and LVEDV and SV fall. [[K1 s. 139–140]]</p>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d31-p1">
  <h2>In Part I</h2>
  <p class="intro">MTF questions most often ask about the phases and corners of the loop, the direction in which preload, afterload and contractility change LVEDV, LVESV and SV, the meaning of the EDPVR and ESPVR, which area is external and which is internal work, PVA and O₂ consumption, the shape of the right ventricular loop and the difference between systolic and diastolic failure. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz31-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz31-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz31-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d31-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Can you draw and explain the pressure–volume loop of the left ventricle? How does the loop change when afterload increases? What does the loop tell you about myocardial O₂ consumption?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Axes and four phases.</b> The x axis is LV volume (mL), the y axis is LV pressure (mmHg). Diastolic filling, isovolumetric contraction, ejection, isovolumetric relaxation; at the corners the mitral valve closes, the aortic valve opens, the aortic valve closes, the mitral valve opens. [[K1 s. 136]]</li>
    <li><b>Numbers.</b> LVEDV 120 mL, LVESV 50 mL, SV 70 mL (the width of the loop), EF ≈ 58%; the aortic valve opens at diastolic pressure and the peak of ejection is at systolic blood pressure. [[K1 s. 119, 136–137]]</li>
    <li><b>Boundary lines.</b> The EDPVR reflects passive diastolic compliance and rises steeply at large volumes (elastic proteins, connective tissue); the slope of the ESPVR is contractility. [[K1 s. 137–138]]</li>
    <li><b>Afterload.</b> Wall stress during ejection; when it rises, the rate and extent of sarcomere shortening decrease, LVESV rises, and with venous return LVEDV rises by less; SV falls slightly, and the loop is tall and narrow. Compare with preload (LVEDV ↑, loop widens) and contractility (ESPVR steepens, LVESV ↓). [[K1 s. 137–138]]</li>
    <li><b>Work and O₂.</b> External work is the area of the loop; internal work is the area between the ESPVR, the EDPVR and the isovolumetric relaxation line; their sum, the PVA, correlates well with myocardial O₂ consumption (basal metabolism accounts for the small difference). Afterload increases internal work, preload and contractility increase external work; all three raise O₂ requirement. [[K1 s. 138–139]]</li>
    <li><b>Expand.</b> The RV loop is triangular and low-pressure, with stroke work 20–25% of that of the LV; the RV tolerates pulmonary hypertension poorly. In systolic failure the ESPVR flattens, in diastolic failure the EDPVR steepens. [[K1 s. 139–140]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. What you draw here is the loop itself: label the axes, draw the EDPVR curve along the lower edge and the ESPVR line passing through the top left corner, write the valve events at the four corners, and LVESV, LVEDV and SV on the edges. For afterload add a second, taller and narrower loop on the same ESPVR; shade the internal work triangle.</div>
    <div class="note plain"><b>Possible follow-up questions.</b> How does increasing preload or increasing contractility change the loop? Why is contractility independent of preload and afterload? Why does the EDPVR steepen at large volumes? Which area is external and which is internal work, and why does PVA not fully account for O₂ consumption? Why is the RV loop triangular, and why does the RV tolerate pulmonary hypertension poorly? How are systolic and diastolic failure distinguished on the loop? All the answers are in the sections above. [[K1 s. 137–140]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d31-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>The normal LV loop is roughly rectangular: diastolic filling, isovolumetric contraction, ejection and isovolumetric relaxation; its width is the SV (120 − 50 = 70 mL). [[K1 s. 136–137]] [[K1 s. 119]]</li>
    <li>The EDPVR shows passive compliance and steepens beyond a certain preload; the slope of the ESPVR is contractility. [[K1 s. 137–138]]</li>
    <li>Preload ↑: LVEDV and SV ↑, LVESV slightly ↑. Afterload ↑: LVESV ↑ more than LVEDV, SV slightly ↓, loop tall and narrow. Contractility ↑: LVESV ↓, LVEDV slightly ↓, SV ↑. [[K1 s. 137–138]]</li>
    <li>External work is the area of the loop; internal work (pressure work) is the area between the ESPVR, the EDPVR and the isovolumetric relaxation line, and it is converted to heat in diastole. [[K1 s. 138]]</li>
    <li>PVA = external work + internal work; it correlates well with myocardial O₂ consumption. Preload and contractility increase external work, afterload increases internal work; all three raise O₂ requirement. [[K1 s. 139]]</li>
    <li>The RV loop is triangular, its pressure is low and ejection begins early; its stroke work is 20–25% of that of the LV, but its share of total work is greater than in the LV, which is why the RV fails readily in pulmonary hypertension. [[K1 s. 139–140]]</li>
    <li>Systolic failure: ESPVR flattens, LVEDV and LVESV ↑, SV ↓. Diastolic failure: EDPVR steepens, ESPVR unchanged, LVEDP ↑, LVEDV and SV ↓. [[K1 s. 139–140]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="31"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/30">← Chapter 30 · Starling's law and cardiac dysfunction</a>
    <a href="#/dersler/fizyoloji/32">Next: Chapter 32 · Cardiac ischaemia →</a>
  </nav>
</section>`,
};
