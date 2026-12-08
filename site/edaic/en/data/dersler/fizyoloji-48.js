/* Fizyoloji Bölüm 48 · Serebral kan akımı (K1 İngilizce baskı s. 202–205).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz48-1'] = {
  no: 1, kok: 'Regarding cerebral blood flow (CBF) and autoregulation:', kagit: 'Paper A · physiology, Chapter 48', kaynak: '[[K1 s. 202]]',
  onermeler: [
    { t: 'In adults, CBF is about 25% of resting cardiac output.', d: false, n: 'False. CBF is about 15% of resting cardiac output (≈ 750 mL/min). [[K1 s. 202]]' },
    { t: 'Cerebral perfusion pressure is found by subtracting intracranial pressure from mean arterial pressure.', d: true, n: 'True. CPP = MAP − ICP; also CPP = CBF × CVR. [[K1 s. 202]]' },
    { t: 'At a CPP of 50–150 mmHg, CBF remains constant at about 50 mL/100 g/min.', d: true, n: 'True. This property is called autoregulation. [[K1 s. 202]]' },
    { t: 'In the myogenic mechanism, cerebral arterioles vasodilate when wall tension increases.', d: false, n: 'False. When wall tension rises, arterioles vasoconstrict and CVR increases; when tension falls, they vasodilate. [[K1 s. 202]]' },
    { t: 'In a patient with chronic hypertension, the autoregulation curve shifts to the left.', d: false, n: 'False. The curve shifts to the right in chronic hypertension and to the left in the neonate. [[K1 s. 202]]' },
  ],
};
VERI.sorular['fiz48-2'] = {
  no: 2, kok: 'Regarding cerebral ischaemia, flow–metabolism coupling and blood gases:', kagit: 'Paper A · physiology, Chapter 48', kaynak: '[[K1 s. 203–204]]',
  onermeler: [
    { t: 'When CBF falls below 20 mL/100 g/min, cell membrane ion pumps fail and transmembrane electrochemical gradients are lost.', d: true, n: 'True. Cell death occurs below 10 mL/100 g/min. [[K1 s. 203]]' },
    { t: 'CBF in grey matter is lower than in white matter.', d: false, n: 'False. CBF is 70 mL/100 g/min in grey matter and only 20 in white matter. [[K1 s. 203]]' },
    { t: 'Status epilepticus and fever increase global CBF.', d: true, n: 'True. Both increase total CMR; global CBF is coupled to total metabolism. [[K1 s. 203]]' },
    { t: 'When PaCO₂ is above 8 kPa, further increases in PaCO₂ continue to increase CBF.', d: false, n: 'False. Above 8 kPa the arteries are already maximally dilated; a further increase changes neither CVR nor CBF. [[K1 s. 203]]' },
    { t: 'When PaO₂ falls below 8 kPa, cerebral arterioles vasodilate and CBF increases markedly.', d: true, n: 'True. At normal PaO₂ levels, O₂ has little effect on the arterioles. [[K1 s. 204]]' },
  ],
};
VERI.sorular['fiz48-3'] = {
  no: 3, kok: 'Regarding the effects of drugs on CBF and the measurement of CBF:', kagit: 'Paper A · physiology, Chapter 48', kaynak: '[[K1 s. 204–205]]',
  onermeler: [
    { t: 'N₂O is a cerebral vasoconstrictor that reduces CMR.', d: false, n: 'False. N₂O is a potent cerebral vasodilator and also increases CMR; CBF increases markedly. [[K1 s. 204]]' },
    { t: 'Propofol, thiopental and etomidate reduce CMR and therefore also reduce CBF.', d: true, n: 'True. Flow–metabolism coupling is preserved; ketamine, however, increases CMR and may increase CBF. [[K1 s. 204]]' },
    { t: 'Jugular bulb catheterisation provides information about regional blood flow within the brain.', d: false, n: 'False. It estimates the overall adequacy of CBF in the ipsilateral hemisphere; it gives no regional information. [[K1 s. 204]]' },
    { t: 'Above about 1 MAC, volatile agents increase CBF through cerebral arteriolar vasodilatation.', d: true, n: 'True. At this level the reduction in CMR is already maximal; below 1 MAC the two effects balance and CBF is unchanged. [[K1 s. 204]]' },
    { t: 'The Kety–Schmidt technique uses the Fick principle and measures only global CBF.', d: true, n: 'True. Global CBF is calculated from arterial and jugular venous N₂O concentrations; it is essentially a research method. [[K1 s. 205]]' },
  ],
};

const D48_NAV = [
  ['d48-temel', 'CPP and CVR'], ['d48-oto', 'Autoregulation'], ['d48-iskemi', 'Ischaemic thresholds'], ['d48-esles', 'Flow–metabolism'],
  ['d48-gaz', 'CO₂ and O₂'], ['d48-hct', 'Haematocrit and autonomic control'], ['d48-ilac', 'Drugs'], ['d48-olcum', 'Measurement'],
  ['d48-p1', 'Part I'], ['d48-p2', 'Part II'], ['d48-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/48'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 4 · Neurophysiology · Chapter 48', baslik: 'Cerebral blood flow',
  lede: 'The brain receives about 15% of cardiac output and keeps this flow constant over a wide pressure range; metabolism, blood gases and anaesthetic drugs, however, change the flow. [[K1 s. 202–204]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D48_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d48-temel">
  <h2>What determines CBF: CPP and CVR</h2>
  <p class="intro">Cerebral blood flow (CBF) is the ratio of cerebral perfusion pressure (CPP) to cerebral vascular resistance (CVR). [[K1 s. 202]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From MAP and ICP to CPP, from CPP and CVR to CBF</h3></div>
    <div data-viz="f48_cpp"></div>
    <p class="viz-cap" aria-live="polite"><b>MAP 90, ICP 10 mmHg.</b> CPP = 90 − 10 = 80 mmHg. Change MAP, ICP or resistance. [[K1 s. 202]]</p>
    <p class="viz-foot">The equations are from the book; the MAP, ICP and resistance values are representative. Autoregulation is switched off in this panel (see the next section).</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>In adults, CBF is about 15% of resting cardiac output (≈ 750 mL/min). CBF is expressed per unit mass of brain tissue. Its normal value is 50 mL/100 g/min. [[K1 s. 202]]</p>
    <p>CPP is the net pressure difference that drives blood through the cerebral circulation and depends on both mean arterial pressure (MAP) and intracranial pressure (ICP): <b>CPP = MAP − ICP</b>. Its relation to resistance: <b>CPP = CBF × CVR</b>. [[K1 s. 202]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d48-oto">
  <h2>Autoregulation</h2>
  <p class="intro">While CPP is between 50 and 150 mmHg, CBF remains constant at about 50 mL/100 g/min; this property of the brain is called autoregulation. [[K1 s. 202]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Autoregulation curve and arteriolar diameter</h3></div>
    <div data-viz="f48_oto"></div>
    <p class="viz-cap" aria-live="polite"><b>CPP 80 mmHg, normotensive.</b> You are on the plateau: arteriolar diameter is intermediate, CBF ≈ 50 mL/100 g/min. Adjust the CPP slider or change the patient group. [[K1 s. 202]]</p>
    <p class="viz-foot">Schematic curve; the limits of 50 and 150 mmHg and the plateau value of 50 mL/100 g/min are from the book, the size of the shift is representative [[K1 s. 202]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The mechanism is most probably myogenic: when wall tension rises the arterioles constrict, and when it falls they dilate; CVR thus rises and falls to maintain flow (Chapter 34). [[K1 s. 202]]</p>
    <p>Outside the range the protection ends. When CPP exceeds 150 mmHg, CBF increases in direct proportion to CPP; below 50 mmHg, CBF falls below normal and cerebral ischaemia develops. The curve shifts to the right in chronic hypertension and to the left in the neonate. [[K1 s. 202]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> According to recent studies, the lower limit varies widely between individuals and is higher than 50 mmHg in most adults (≈ 60–70 mmHg); the plateau is also not perfectly flat. The classic range for the exam is 50–150 mmHg.</div>
</section>

<section class="wrap blk ders-sec" id="d48-iskemi">
  <h2>What happens to neurones when CBF falls?</h2>
  <p class="intro">The brain is more sensitive than any other organ in the body even to brief ischaemia: as CBF falls, O₂ delivery decreases and cell injury progresses in stages. [[K1 s. 203]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>CBF thresholds: from acidosis to cell death</h3></div>
    <div data-viz="f48_esik"></div>
    <p class="viz-cap" aria-live="polite"><b>CBF 50 mL/100 g/min.</b> Normal flow; neurones intact. Reduce the flow. [[K1 s. 203]]</p>
    <p class="viz-foot">The thresholds are from the book [[K1 s. 203]]; the neurone drawing is schematic.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Example: as in a vasovagal episode, a fall of CBF to 30 mL/100 g/min for only 5 seconds causes loss of consciousness. Thresholds: &lt; 50 cellular acidosis, &lt; 40 impaired protein synthesis, &lt; 30 cellular oedema, &lt; 20 failure of membrane ion pumps and loss of transmembrane electrochemical gradients, &lt; 10 mL/100 g/min cell death. [[K1 s. 203]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d48-esles">
  <h2>Flow–metabolism coupling</h2>
  <p class="intro">Although total CBF stays at ≈ 50 mL/100 g/min, blood is directed to the metabolically most active regions; total CBF is also coupled to total metabolism. [[K1 s. 203]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Local and global coupling</h3></div>
    <div data-viz="f48_esles"></div>
    <p class="viz-cap" aria-live="polite"><b>Rest.</b> Grey matter receives 70 and white matter 20 mL/100 g/min. Activate a region or choose a global state. [[K1 s. 203]]</p>
    <p class="viz-foot">Schematic; 70, 20 and 50 mL/100 g/min are from the book, the size of the change is representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>In the active region, vasodilator metabolites (CO₂, H⁺, K⁺, adenosine) accumulate; local flow and O₂ delivery increase. Status epilepticus and fever, which increase the cerebral metabolic rate (CMR), increase CBF; general anaesthesia and hypothermia, which reduce CMR, reduce CBF. [[K1 s. 203]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d48-gaz">
  <h2>CO₂ and O₂</h2>
  <p class="intro">Besides local metabolites, PaCO₂, PaO₂ and haematocrit also affect vascular tone and hence CVR. [[K1 s. 203]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Effect of PaCO₂ and PaO₂ on CBF</h3></div>
    <div data-viz="f48_gaz"></div>
    <p class="viz-cap" aria-live="polite"><b>PaCO₂ 5.3 kPa, PaO₂ 13 kPa.</b> Normal CBF. Change PaCO₂ or PaO₂. [[K1 s. 203–204]]</p>
    <p class="viz-foot">Schematic curves; the breakpoints of 3.5 and 8 kPa (CO₂) and 8 kPa (O₂) are from the book, the slope is representative [[K1 s. 203–204]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>CO₂:</b> hypercapnia dilates the arterioles, CVR falls and CBF increases; hypocapnia does the opposite. The relationship is approximately linear between 3.5 and 8 kPa. Above 8 kPa the arteries are already maximally dilated and below 3.5 kPa maximally constricted; further change does not alter vessel diameter. At very low PaCO₂, alkalosis can shift the oxyhaemoglobin curve to the left and reduce O₂ release to the brain; tissue hypoxia dilates the arteries and CBF increases. In chronic hypercapnia the curve shifts to the right. [[K1 s. 203–204]]</p>
    <p><b>O₂:</b> at normal PaO₂ it has little effect on the arterioles; when PaO₂ falls below 8 kPa, early vasodilatation markedly increases CBF. [[K1 s. 204]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d48-hct">
  <h2>Haematocrit and the autonomic nervous system</h2>
  <p class="intro">A low haematocrit increases flow but each millilitre of blood carries less O₂; the best balance is reached at a haematocrit of 0.3. [[K1 s. 204]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Haematocrit: viscosity, CBF and O₂ delivery</h3></div>
    <div data-viz="f48_hct"></div>
    <p class="viz-cap" aria-live="polite"><b>Haematocrit 0.45.</b> Viscosity high, CBF normal. Reduce the haematocrit. [[K1 s. 204]]</p>
    <p class="viz-foot">Model; the curves are schematic, only the optimum of 0.3 is from the book [[K1 s. 204]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>According to the Hagen–Poiseuille equation, flow increases as viscosity falls (Chapter 34); a marked fall in haematocrit can reduce viscosity and increase CBF, but less haemoglobin (Hb) means less O₂. [[K1 s. 204]]</p>
    <p><b>Autonomic nervous system:</b> under normal conditions the effect of neurogenic control on autoregulation is small compared with the vasomotor, chemical and metabolic mechanisms. [[K1 s. 204]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d48-ilac">
  <h2>Clinical importance: effects of drugs on CBF</h2>
  <p class="intro">Anaesthetic drugs change CBF in two ways: through CMR (coupling) and directly through arteriolar tone. [[K1 s. 204]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Choose a drug: CMR, vascular tone and net CBF</h3></div>
    <div data-viz="f48_ilac"></div>
    <p class="viz-cap" aria-live="polite"><b>Propofol.</b> CMR falls; because of coupling, CBF also falls. Choose a drug. [[K1 s. 204]]</p>
    <p class="viz-foot">Arrow lengths show direction only; the MAC threshold is approximate [[K1 s. 204]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Propofol, thiopental and etomidate reduce CMR and therefore CBF; ketamine increases CMR and may increase CBF. Volatile agents are the only group that uncouples CMR and CBF: while reducing CMR, they dilate the arterioles. Below about 1 MAC the two effects balance and CBF is unchanged; above it the reduction in CMR is maximal and CBF increases through vasodilatation. Sevoflurane has the lowest vasodilator tendency. [[K1 s. 204]]</p>
    <p>N₂O is a potent vasodilator and also increases CMR; CBF increases markedly. Opioids have no significant effect on CMR or CBF. [[K1 s. 204]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d48-olcum">
  <h2>How is CBF measured?</h2>
  <p class="intro">Two methods are used most often in the clinic: transcranial Doppler and jugular bulb catheterisation; the rest are imaging or research methods. [[K1 s. 204–205]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Five methods: what does each measure, what can it not tell?</h3></div>
    <div data-viz="f48_olcum"></div>
    <p class="viz-cap" aria-live="polite"><b>Transcranial Doppler.</b> A probe over the temple measures blood velocity in the middle cerebral artery using the Doppler principle; from this the CBF of one cerebral hemisphere is estimated. Choose a method. [[K1 s. 204]]</p>
    <p class="viz-foot">Schematic section of the head.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <ul>
      <li><b>Transcranial Doppler:</b> by far the most common clinical method; it is also used to detect emboli during carotid endarterectomy and to recognise vasospasm after subarachnoid haemorrhage. [[K1 s. 204]]</li>
      <li><b>Jugular bulb catheterisation:</b> the bulb is the dilatation of the internal jugular vein just below the base of the skull. As with central venous access, the catheter is inserted using the Seldinger technique, with the needle directed towards the head; O₂ tension, Hb O₂ saturation and lactate are measured. It shows the overall adequacy of CBF in the ipsilateral hemisphere and gives no regional information. [[K1 s. 204]]</li>
      <li><b>fMRI and PET:</b> they locate active regions through flow–metabolism coupling; fMRI distinguishes O₂-rich from O₂-poor blood, PET uses a radioactive glucose analogue. [[K1 s. 204–205]]</li>
      <li><b>Research methods:</b> the Kety–Schmidt technique applies the Fick principle with arterial and jugular venous N₂O concentrations and measures only global CBF. The decay of injected radioactive xenon-133 is followed with a gamma camera and gives regional CBF. [[K1 s. 205]]</li>
    </ul>
  </div>
</section>

<section class="wrap blk ders-sec" id="d48-p1">
  <h2>In Part I</h2>
  <p class="intro">Asked in MTFs: 15% and 50 mL/100 g/min, CPP = MAP − ICP, the 50–150 mmHg autoregulation range and the shift of the curve, the myogenic mechanism, ischaemic thresholds, grey/white matter flow, the effects of PaCO₂ (3.5–8 kPa) and PaO₂ (8 kPa), haematocrit 0.3, drug effects and the limits of the measurement methods. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz48-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz48-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz48-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d48-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Which factors regulate cerebral blood flow? Could you draw the autoregulation curve and describe the effect of anaesthetic drugs on this flow?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Numbers and equations.</b> CBF is 15% of cardiac output (≈ 750 mL/min), 50 mL/100 g/min; CPP = MAP − ICP = CBF × CVR. [[K1 s. 202]]</li>
    <li><b>Autoregulation.</b> CBF constant at CPP 50–150 mmHg; myogenic mechanism; pressure-dependent above 150, ischaemia below 50; shift to the right in chronic hypertension, to the left in the neonate. [[K1 s. 202]]</li>
    <li><b>Ischaemic thresholds.</b> &lt; 50 acidosis, &lt; 40 impaired protein synthesis, &lt; 30 oedema, &lt; 20 ion pump failure, &lt; 10 cell death; loss of consciousness at 30 for 5 seconds. [[K1 s. 203]]</li>
    <li><b>Flow–metabolism coupling.</b> Grey 70, white 20 mL/100 g/min; CO₂, H⁺, K⁺, adenosine; status epilepticus and fever increase CBF, whereas general anaesthesia and hypothermia reduce it. [[K1 s. 203]]</li>
    <li><b>Blood gases, haematocrit, autonomic system.</b> CBF varies linearly with PaCO₂ at 3.5–8 kPa; PaO₂ &lt; 8 kPa vasodilatation; haematocrit 0.3 optimum; neurogenic control has little effect. [[K1 s. 203–204]]</li>
    <li><b>Drugs.</b> Propofol, thiopental, etomidate reduce CBF; ketamine may increase it; volatile agents uncouple CBF from CMR (&lt; 1 MAC, CBF unchanged; &gt; 1 MAC, CBF increased; least vasodilatation with sevoflurane); N₂O markedly increases CBF; opioids have no significant effect on CBF. [[K1 s. 204]]</li>
    <li><b>Measurement.</b> Transcranial Doppler, jugular bulb; fMRI, PET; Kety–Schmidt, xenon-133. [[K1 s. 204–205]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Put CPP (0–200 mmHg) on the horizontal axis and CBF on the vertical axis; draw a flat plateau at 50 mL/100 g/min between 50 and 150 mmHg, and shift the chronic hypertension curve to the right. Add beside it the PaCO₂–CBF curve (linear between 3.5 and 8 kPa) and the PaO₂–CBF curve (rising below 8 kPa). [[K1 s. 202–203]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why does hyperventilation reduce CBF, and why is excess harmful? Why is hypotension more dangerous in a patient with chronic hypertension? Which volatile agent would you choose in neuroanaesthesia? What can the jugular bulb sample not tell you? All the answers are in the sections above. [[K1 s. 202–204]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d48-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>The brain receives ≈ 15% of cardiac output; normal CBF is 50 mL/100 g/min and is determined by CPP/CVR (CPP = MAP − ICP). [[K1 s. 202]]</li>
    <li>Autoregulation keeps CBF constant by a myogenic mechanism over a CPP range of 50–150 mmHg; the curve shifts to the right in chronic hypertension and to the left in the neonate. [[K1 s. 202]]</li>
    <li>The brain is the organ most sensitive to ischaemia: as flow falls from 50 to 10 mL/100 g/min, acidosis, impaired protein synthesis, oedema, pump failure and cell death follow. [[K1 s. 203]]</li>
    <li>Flow is coupled to metabolism both regionally and globally; the mediators of local coupling are vasodilator metabolites. [[K1 s. 203]]</li>
    <li>CBF changes linearly with PaCO₂ between 3.5 and 8 kPa; it increases markedly when PaO₂ falls below 8 kPa; the best haematocrit is 0.3. [[K1 s. 203–204]]</li>
    <li>IV induction agents (except ketamine) reduce CBF; volatiles uncouple and increase it above 1 MAC, N₂O increases it markedly, opioids do not affect it. [[K1 s. 204]]</li>
    <li>Transcranial Doppler (one hemisphere, emboli, vasospasm) and jugular bulb sampling (overall adequacy of flow in the ipsilateral hemisphere) are used clinically; Kety–Schmidt measures global and xenon-133 regional flow. [[K1 s. 204–205]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="48"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/47">← Chapter 47 · Blood–brain barrier</a>
    <a href="#/dersler/fizyoloji/49">Next: Chapter 49 · Intracranial pressure and head injury →</a>
  </nav>
</section>`,
};
