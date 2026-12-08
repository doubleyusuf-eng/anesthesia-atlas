/* Fizyoloji Bölüm 49 · İntrakraniyal basınç ve kafa travması (K1 İngilizce baskı s. 206–210).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz49-1'] = {
  no: 1, kok: 'Regarding intracranial pressure (ICP) and its measurement:', kagit: 'Paper A · physiology, Chapter 49', kaynak: '[[K1 s. 206]]',
  onermeler: [
    { t: 'An external ventricular drain (EVD) measures ICP accurately during CSF drainage.', d: false, n: 'False. The EVD must be clamped to measure ICP; CSF cannot be drained during measurement. [[K1 s. 206]]' },
    { t: 'In a normal adult resting supine, ICP is 5–15 mmHg.', d: true, n: 'True. ICP also fluctuates with the cardiac and respiratory cycles. [[K1 s. 206]]' },
    { t: 'Subarachnoid and subdural probes measure more accurately than an EVD but have high infection rates.', d: false, n: 'False. These probes have low infection rates, but they are less accurate, are prone to blockage and require regular flushing. They have largely fallen out of use. [[K1 s. 206]]' },
    { t: 'In the normal brain, coughing, straining and sneezing can transiently raise ICP to 50 mmHg.', d: true, n: 'True. These rises are transient. [[K1 s. 206]]' },
    { t: 'If an intraparenchymal probe drifts during prolonged use, it can be re-zeroed in situ.', d: false, n: 'False. It is zeroed at insertion and cannot be recalibrated in situ; it measures only the pressure of the tissue where it lies. [[K1 s. 206]]' },
  ],
};
VERI.sorular['fiz49-2'] = {
  no: 2, kok: 'Regarding the Monro–Kellie hypothesis and raised ICP:', kagit: 'Paper A · physiology, Chapter 49', kaynak: '[[K1 s. 206–208]]',
  onermeler: [
    { t: 'Brain tissue (≈ 1400 g) makes up about 80% of the intracranial volume.', d: true, n: 'True. CSF (≈ 150 mL) and blood (≈ 150 mL) each account for about 10%. [[K1 s. 206]]' },
    { t: 'When intracranial volume increases, the first compensation is a marked fall in CSF production.', d: false, n: 'False. The CSF production rate stays about the same; CSF is displaced into the spinal subarachnoid space and its absorption through the arachnoid villi increases. [[K1 s. 207]]' },
    { t: 'When intracranial pressure rises, the dural venous sinuses are compressed and venous blood is pushed into the internal jugular vein.', d: true, n: 'True. This is the second compensatory pathway that reduces intracranial blood volume. [[K1 s. 207]]' },
    { t: 'The most common cranial nerve palsy in raised ICP is abducens (VI) palsy, because of its long intracranial course.', d: true, n: 'True. Pupillary dilatation, by contrast, results from compression of the oculomotor nerve (III). [[K1 s. 207]]' },
    { t: 'The bradycardia of the Cushing response occurs because brainstem ischaemia directly stimulates the vagal nuclei.', d: false, n: 'False. Ischaemia increases sympathetic outflow from the vasomotor area; arterial baroreceptors cause reflex bradycardia in response to the systemic hypertension. [[K1 s. 207]]' },
  ],
};
VERI.sorular['fiz49-3'] = {
  no: 3, kok: 'Regarding traumatic brain injury (TBI):', kagit: 'Paper A · physiology, Chapter 49', kaynak: '[[K1 s. 209–210]]',
  onermeler: [
    { t: 'A penetrating head injury can be closed if the dura remains intact.', d: false, n: 'False. A penetrating head injury is open by definition; the closed/open distinction applies to blunt trauma. [[K1 s. 209]]' },
    { t: 'A post-resuscitation GCS score of 9–12 indicates moderate TBI, with a mortality of about 10%.', d: true, n: 'True. Mortality is 0.1% in mild TBI (13–15) and about 50% in severe TBI (3–8). [[K1 s. 209]]' },
    { t: 'In primary brain injury, blood vessels are damaged more easily than neurones.', d: false, n: 'False. Neuronal tissue is more susceptible to injury than blood vessels; this is why injuries with vessel rupture are often accompanied by diffuse axonal injury. [[K1 s. 209]]' },
    { t: 'In TBI, hypoxaemia is defined as PaO₂ < 8 kPa and is associated with a worse outcome.', d: true, n: 'True. Hypoxaemia increases CBF and therefore ICP. [[K1 s. 210]]' },
    { t: 'Hyperglycaemia after TBI is associated with a worse outcome; insulin is typically started at a plasma glucose of 11 mmol/L.', d: true, n: 'True. Hyperglycaemia is common with the stress response to trauma. [[K1 s. 210]]' },
  ],
};

const D49_NAV = [
  ['d49-icp', 'ICP and its measurement'], ['d49-monro', 'Monro–Kellie'], ['d49-bulgu', 'Signs and symptoms'], ['d49-cushing', 'Cushing and coning'],
  ['d49-azalt', 'Reducing ICP'], ['d49-sinif', 'Classification'], ['d49-hasar', 'Primary and secondary injury'], ['d49-yonetim', 'TBI management'],
  ['d49-p1', 'Part I'], ['d49-p2', 'Part II'], ['d49-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/49'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 4 · Neurophysiology · Chapter 49', baslik: 'Intracranial pressure and head injury',
  lede: 'The skull is a rigid box: when one of its contents grows, compensation is quickly exhausted, ICP rises and cerebral perfusion is threatened. In head injury, the aim is to prevent this sequence from causing secondary brain injury. [[K1 s. 206–210]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D49_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d49-icp">
  <h2>What is intracranial pressure and how is it measured?</h2>
  <p class="intro">ICP is the hydrostatic pressure inside the skull; it reflects the pressure of the CSF and the brain parenchyma. In a normal adult resting supine it is 5–15 mmHg; it cannot be estimated and is measured only invasively. [[K1 s. 206]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Three ways of measuring, and the ICP trace</h3></div>
    <div data-viz="f49_olcum"></div>
    <p class="viz-cap" aria-live="polite"><b>External ventricular drain (EVD).</b> A catheter placed in the lateral ventricle is the gold standard for measuring ICP. The drain must be clamped during measurement, so CSF cannot be drained at the same time. Choose a method or press "Cough". [[K1 s. 206]]</p>
    <p class="viz-foot">Schematic coronal section; the shape of the trace is representative. The 5–15 and 50 mmHg values are from the book [[K1 s. 206]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>ICP fluctuates with the cardiac and respiratory cycles; even in the normal brain, coughing, straining and sneezing transiently raise it to 50 mmHg. [[K1 s. 206]]</p>
    <div class="tbl-wrap"><table class="tbl">
      <thead><tr><th>Method</th><th>Advantage</th><th>Disadvantage</th></tr></thead>
      <tbody>
        <tr><td><b>EVD</b></td><td>Gold standard; drains CSF for diagnosis and treatment (lowers ICP), and intrathecal drugs can be given</td><td>Difficult to insert if the ventricle is small or displaced; frequently blocks; infection risk up to 5%</td></tr>
        <tr><td><b>Intraparenchymal probe</b></td><td>Fibre-optic-tipped catheter through a small burr hole; much easier to insert than an EVD, and possible even if the ventricle is compressed; accuracy close to that of an EVD and a much lower infection rate</td><td>Zeroed at insertion, cannot be recalibrated in situ (drift as little as 1 mmHg over 5 days has been found); measures only the pressure of the tissue where it lies and may not reflect global ICP</td></tr>
        <tr><td><b>Subarachnoid / subdural probe</b></td><td>Low infection rate</td><td>Largely abandoned: less accurate, blocks, needs regular flushing</td></tr>
      </tbody>
    </table></div>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> Non-invasive methods such as ultrasound measurement of the optic nerve sheath diameter and transcranial Doppler are used to estimate a rise in ICP. However, they do not replace invasive measurement for determining the ICP value.</div>
</section>

<section class="wrap blk ders-sec" id="d49-monro">
  <h2>The Monro–Kellie hypothesis: a fixed box, limited compensation</h2>
  <p class="intro">The skull is a rigid box of fixed volume: if the volume of one of its contents increases, ICP rises unless one or both of the others shrink by the same amount. [[K1 s. 206]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>An expanding mass: compensation, decompensation, herniation</h3></div>
    <div data-viz="f49_monro"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> Brain ≈ 1400 g (80%), CSF ≈ 150 mL (10%), arterial and venous blood ≈ 150 mL (10%). Enlarge the mass. [[K1 s. 206]]</p>
    <p class="viz-foot">Model: the curve and the volume axis are schematic (inspired by Figure 49.1); the proportions of the compartments are from the book [[K1 s. 206–207]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The compartment whose volume increases: <b>brain tissue</b> locally (tumour, abscess) or diffusely (cerebral oedema); <b>CSF</b> in hydrocephalus (Chapter 46); <b>blood</b> in haemorrhage (extradural, subdural, intraparenchymal) or venous sinus thrombosis. [[K1 s. 206]]</p>
    <p>The flat part of the curve reflects two mechanisms with limited compensatory capacity: CSF is displaced into the spinal subarachnoid space (production stays the same, absorption through the arachnoid villi increases) and compressed dural venous sinuses send blood into the internal jugular vein. When these are exhausted ICP rises rapidly; two catastrophic options remain: a reduction in arterial blood volume or the parenchyma being pushed through the foramen magnum. [[K1 s. 207]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d49-bulgu">
  <h2>Signs and symptoms of raised ICP</h2>
  <p class="intro">Headache and vomiting come first; as pressure rises consciousness is impaired, and as the brain shifts, cranial nerve and brainstem signs develop. [[K1 s. 207]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From the head to the brainstem: which sign comes from where?</h3></div>
    <div data-viz="f49_bulgu"></div>
    <p class="viz-cap" aria-live="polite"><b>Headache.</b> Worse in the morning; aggravated by straining and lying flat. Select a symptom or sign. [[K1 s. 207]]</p>
    <p class="viz-foot">Schematic sagittal section.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Symptoms:</b> headache that is worse in the morning and aggravated by straining and lying flat; nausea and vomiting. <b>Signs:</b> a tense, bulging fontanelle in neonates and infants; papilloedema; altered consciousness. [[K1 s. 207]]</p>
    <p>In severe intracranial hypertension the brain shifts: abducens (VI) palsy is the most common, because of its long intracranial course; compression of the oculomotor (III) nerve dilates the pupil; finally the Cushing triad appears: systemic hypertension, bradycardia and an abnormal breathing pattern. [[K1 s. 207]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d49-cushing">
  <h2>The Cushing triad and coning</h2>
  <p class="intro">The Cushing response is a late response to rising ICP: since CPP = MAP − ICP, the only way to perfuse the brainstem while ICP is rising is to raise MAP. [[K1 s. 207]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>MAP, CPP and heart rate as ICP rises</h3></div>
    <div data-viz="f49_cushing"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Baseline.</b> ICP is normal, CPP = MAP − ICP is adequate; autoregulation keeps CBF constant. Step through. [[K1 s. 207]]</p>
    <p class="viz-foot">Model: the MAP, ICP and heart rate values are representative; the CPP threshold of 50 mmHg and the CBF of 50 mL/100 g/min are from the book [[K1 s. 207]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>When CPP falls below 50 mmHg the cerebral arterioles are maximally dilated, autoregulation fails and CBF falls below the "normal" value of 50 mL/100 g/min (Chapter 48). When the brainstem becomes ischaemic, the vasomotor area greatly increases sympathetic outflow; intense systemic arteriolar vasoconstriction causes hypertension and restores brainstem flow. Arterial baroreceptors respond to this hypertension with reflex bradycardia. [[K1 s. 207]]</p>
    <p>If ICP continues to rise, the cerebellar tonsils are forced through the foramen magnum (tonsillar herniation, coning) and crush the brainstem: irregular breathing and apnoea from compression of the respiratory centre, loss of consciousness (GCS usually 3–5), and hypotension from compression of the vasomotor centre. The Cushing reflex is a desperate attempt to maintain CPP; unless there is rapid intervention (and often even then) brainstem death is inevitable. [[K1 s. 207–208]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> 50 mL/100 g/min is the average normal CBF; falling below it does not mean immediate ischaemia. Neuronal function generally begins to fail below ≈ 20 mL/100 g/min and cell death below ≈ 10 mL/100 g/min.</div>
</section>

<section class="wrap blk ders-sec" id="d49-azalt">
  <h2>How is ICP reduced?</h2>
  <p class="intro">The reverse of Monro–Kellie: if the volume of one or more of the three compartments is reduced, ICP falls. [[K1 s. 208]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Which compartment, which intervention?</h3></div>
    <div data-viz="f49_azalt"></div>
    <p class="viz-cap" aria-live="polite"><b>CSF: drainage via an EVD.</b> It works even if hydrocephalus is not the cause; even a few millilitres of CSF markedly lower ICP. Choose an intervention. [[K1 s. 208]]</p>
    <p class="viz-foot">Model: the diagram shows all causes of raised ICP (haematoma, tumour, abscess, oedema, large ventricles) together; the ICP reductions are representative and do not compare the effectiveness of the interventions.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Blood.</b> If the cause is a haematoma, it is evacuated urgently. Venous and arterial blood are considered separately. Venous blood serves no further purpose within the skull and must drain away: because the dural sinuses have no valves, flow depends only on the pressure difference between the sinuses and the right atrium. This difference is preserved by a neutral head position, with neck collars and tight ETT ties removed (so the jugular vein is not kinked), 30° head-up and the lowest PEEP; positive intrathoracic pressure reduces the difference, so PEEP is reduced to the lowest value that gives adequate oxygenation. A muscle relaxant prevents coughing and straining, which transiently raise intrathoracic pressure. [[K1 s. 208]]</p>
    <p>Arterial blood must meet the metabolic needs of the brain; any excess only raises ICP, and the target is "just enough" CBF. Because of flow–metabolism coupling, lowering CMR lowers CBF: a seizure greatly increases CMR and is stopped rapidly with a benzodiazepine and an antiepileptic; propofol, thiopental or midazolam lower CMR below normal. Hypoxaemia and hypercapnia cause arteriolar dilatation: PaO₂ is kept &gt; 10 kPa and PaCO₂ 4.5–5.0 kPa. [[K1 s. 208]]</p>
    <p><b>Parenchyma.</b> Osmotherapy with mannitol or hypertonic saline reduces extracellular fluid volume in the brain and temporarily lowers severely raised ICP; oedema around a tumour is reduced with dexamethasone, or the tumour is removed; an abscess is drained and antibiotics given. If everything fails, decompressive craniectomy is performed: a bone flap is removed, the skin is closed and the brain expands upwards through the defect. [[K1 s. 208–209]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d49-sinif">
  <h2>How is head injury classified?</h2>
  <p class="intro">Head injury is any trauma to the head, whether or not there is brain injury; it is classified by mechanism and associated injuries and, if there is traumatic brain injury (TBI), additionally by severity and by area. [[K1 s. 209]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Classification tree and severity by GCS</h3></div>
    <div data-viz="f49_sinif"></div>
    <p class="viz-cap" aria-live="polite"><b>Mechanism.</b> Blunt (road traffic accident, fall), penetrating (gunshot, stabbing) or, in a military setting, blast. Touch a branch or a GCS value. [[K1 s. 209]]</p>
    <p class="viz-foot">The severity limits and mortality rates are from the book [[K1 s. 209]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Blunt trauma is closed (dura intact) or open (dura torn; brain and CSF exposed to environmental microorganisms); penetrating trauma is open by definition. Head injury may occur alone or together with other injuries. [[K1 s. 209]]</p>
    <p>The severity of TBI is determined by the post-resuscitation GCS on arrival at hospital: mild 13–15 (mortality 0.1%, good prognosis), moderate 9–12 (≈ 10%), severe 3–8 (≈ 50%); many survivors are left severely disabled. By area, damage is focal (extradural haematoma, contusion) or diffuse (diffuse axonal injury, hypoxic brain injury); the two often coexist. [[K1 s. 209]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d49-hasar">
  <h2>Primary and secondary brain injury</h2>
  <p class="intro">Primary injury occurs at the moment of impact and is irreversible; secondary injury develops over hours to days and is the target of medical and surgical effort. [[K1 s. 209]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From impact to days: the timeline of injury</h3></div>
    <div data-viz="f49_hasar"></div>
    <p class="viz-cap" aria-live="polite"><b>Moment of impact.</b> Mechanical forces stretch and shear neuronal and vascular tissue: primary injury. Move the timeline forwards. [[K1 s. 209]]</p>
    <p class="viz-foot">Schematic time axis; the neurone numbers and the size of the secondary ring are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Neuronal tissue is damaged more easily than vessels; this is why injuries with vessel rupture, such as extradural haematoma or traumatic subarachnoid haemorrhage, are often accompanied by diffuse axonal injury. In secondary injury, injured cells initiate inflammation, and oedema and a rise in ICP develop; the mechanisms are blood–brain barrier damage, cerebral oedema, raised ICP, seizures, ischaemia and infection. [[K1 s. 209]]</p>
    <p>The way to reduce primary injury is prevention: speed limits, safe driving, airbags, seat belts, and helmets for cyclists and motorcyclists. Treatment, on the other hand, aims to prevent secondary injury and protect as many neurones as possible. [[K1 s. 209]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d49-yonetim">
  <h2>Approach to the patient with TBI and medical management</h2>
  <p class="intro">Patients with TBI often have more urgent life-threatening injuries: both in the emergency department and pre-hospital, the multidisciplinary team uses an ABCDE approach, immobilising the spine and treating the life-threatening problem first; after resuscitation the patient is rapidly taken for brain imaging to guide management. [[K1 s. 209–210]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Five "normals": what happens when a value slips?</h3></div>
    <div data-viz="f49_hedef"></div>
    <p class="viz-cap" aria-live="polite"><b>All values on target.</b> To prevent secondary brain injury and lower ICP, medical management maintains normoxia, normotension, normocapnia, normoglycaemia and normothermia. Move a slider. [[K1 s. 210]]</p>
    <p class="viz-foot">The target limits are from the book [[K1 s. 210]]; with an ICP monitor in place, ICP is assumed to be 20 mmHg (representative). The hypoglycaemia limit of 4 mmol/L and the MAP upper limit of 110 mmHg are representative; the inner graph is the CBF–PaCO₂ model of Chapter 48.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Normoxia.</b> Hypoxaemia (PaO₂ &lt; 8 kPa) worsens outcome through CBF and ICP; its causes are airway obstruction, chest injury and aspiration pneumonia. In the initial phase every trauma patient is given high-flow O₂, and a patient at risk of hypoxaemia (e.g. low GCS) is intubated early. [[K1 s. 210]]</p>
    <p><b>Normotension.</b> A CPP &lt; 50 mmHg impairs autoregulation, CBF falls and ischaemia develops. In intensive care, where ICP is measured, CPP is kept &gt; 60 mmHg; because there is no ICP monitor on arrival, the AAGBI recommends MAP &gt; 80 mmHg: first with fluid, with blood if haemorrhage is suspected. Even a single episode of systolic blood pressure &lt; 90 mmHg worsens outcome. Hypertension is also harmful: the response to laryngoscopy can raise MAP above the upper limit of autoregulation and increase CBF and ICP; the sympathetic response to intubation is suppressed (e.g. pretreatment with a potent opioid). [[K1 s. 210]]</p>
    <p><b>Normocapnia.</b> CBF changes linearly with PaCO₂ (Chapter 48): hypercapnia raises CBF above 50 mL/100 g/min and increases ICP, hypocapnia lowers it below this and causes ischaemia; the AAGBI recommends a PaCO₂ of 4.5–5.0 kPa. <b>Normoglycaemia.</b> The brain normally uses only glucose; stress hyperglycaemia is associated with a worse outcome, and insulin is typically started at 11 mmol/L. Hypoglycaemia is rarely a direct result of TBI, but in an insulin-dependent diabetic it may be the cause of the accident; it increases cellular acidosis and, if prolonged, causes neuronal death. [[K1 s. 210]]</p>
    <p><b>Normothermia.</b> Pyrexia (core body temperature &gt; 37.6 °C) increases CMR, CBF and ICP; it is treated immediately with an antipyretic (paracetamol) and external cooling. <b>Venous drainage:</b> 30° head-up, neutral head position, loose ETT ties, lowest PEEP. [[K1 s. 210]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d49-p1">
  <h2>In Part I</h2>
  <p class="intro">MTF questions cover: normal ICP and its transient rises, the advantages and disadvantages of measurement methods, the Monro–Kellie proportions and compensatory pathways, signs and symptoms (cranial nerves VI and III), the mechanism of the Cushing triad, coning, ways of reducing ICP and the target values, severity and mortality by GCS, primary and secondary injury, and the five "normals" in TBI. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz49-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz49-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz49-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d49-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Explain the Monro–Kellie hypothesis. Why does ICP rise in a patient with a severe head injury, what happens when it rises, and how would you lower it?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Definition and measurement.</b> Hydrostatic pressure inside the head; normal 5–15 mmHg, transiently up to 50 with coughing. Invasive only: EVD is the gold standard (must be clamped, infection up to 5%), intraparenchymal probe (easy, cannot be recalibrated in situ, local). [[K1 s. 206]]</li>
    <li><b>Monro–Kellie.</b> Rigid box: brain 80%, CSF 10%, blood 10%. If one increases and another does not decrease, ICP rises; compensation: CSF to the spinal space, venous blood to the jugular vein. Then the curve steepens. [[K1 s. 206–207]]</li>
    <li><b>Signs and symptoms.</b> Morning headache, vomiting; papilloedema, impaired consciousness, fontanelle in infants; VI palsy, mydriasis from III compression. [[K1 s. 207]]</li>
    <li><b>Cushing and coning.</b> CPP = MAP − ICP; at CPP &lt; 50 autoregulation fails; brainstem ischaemia → sympathetic hypertension → baroreceptor bradycardia; in tonsillar herniation apnoea, GCS 3–5, hypotension. [[K1 s. 207–208]]</li>
    <li><b>Lowering ICP.</b> CSF: EVD. Blood: evacuate haematoma; venous drainage (30°, neutral head, loose ties, lowest PEEP, muscle relaxant); arterial: lower CMR (treat seizures, propofol, thiopental, midazolam), PaO₂ &gt; 10, PaCO₂ 4.5–5.0 kPa. Parenchyma: mannitol/hypertonic saline, dexamethasone, abscess drainage. Last resort decompressive craniectomy. [[K1 s. 208–209]]</li>
    <li><b>Preventing secondary injury in TBI.</b> ABCDE, spinal immobilisation, imaging. Normoxia (PaO₂ &lt; 8 kPa worsens outcome), normotension (MAP &gt; 80, CPP &gt; 60, suppress the response to laryngoscopy), normocapnia, normoglycaemia (insulin at 11 mmol/L), normothermia (treat &gt; 37.6 °C). [[K1 s. 209–210]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guidance recommends starting the answer with a diagram [[S6 s. 11]]. Put the mass volume on the horizontal axis and ICP (mmHg) on the vertical axis: draw a curve that steepens after a long flat section, mark the "decompensation point" at the elbow, and pressures that cause focal and global ischaemia above. Next to it add a skull box with three compartments (brain 80%, CSF 10%, blood 10%). [[K1 s. 206–207]]</div>
    <div class="note plain"><b>Likely follow-up questions.</b> Why is the EVD clamped during measurement? Why does bradycardia occur in the Cushing triad? How does PEEP affect ICP? Why can hyperventilation be harmful? Why is penetrating trauma always open? Can primary injury be prevented? All the answers are in the sections above. [[K1 s. 206–210]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d49-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Normal ICP is 5–15 mmHg; it can be measured only invasively: the EVD is the gold standard and therapeutic, the intraparenchymal probe is easy but local and cannot be recalibrated. [[K1 s. 206]]</li>
    <li>Monro–Kellie: brain, CSF and blood share a rigid box; when displacement of CSF and venous blood is exhausted, ICP rises rapidly. [[K1 s. 206–207]]</li>
    <li>The Cushing triad (hypertension, bradycardia, abnormal breathing) is a late response to brainstem ischaemia; coning is followed by apnoea, deep coma and hypotension. [[K1 s. 207–208]]</li>
    <li>ICP is lowered by shrinking the compartments: CSF drainage, easing venous flow, control of CMR and PaCO₂, osmotherapy; last resort decompressive craniectomy. [[K1 s. 208–209]]</li>
    <li>TBI severity is determined by the post-resuscitation GCS: 13–15, 9–12, 3–8; mortality 0.1%, ≈ 10%, ≈ 50%. [[K1 s. 209]]</li>
    <li>Primary injury is irreversible and prevention is the best approach; the target of treatment is secondary injury. [[K1 s. 209]]</li>
    <li>The five "normals" in TBI: no hypoxaemia (PaO₂ &lt; 8 kPa), MAP &gt; 80 mmHg (CPP &gt; 60 if ICP is measured), PaCO₂ 4.5–5.0 kPa, insulin if glucose exceeds 11 mmol/L, treatment of pyrexia (&gt; 37.6 °C); venous drainage is preserved. [[K1 s. 210]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="49"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/48">← Chapter 48 · Cerebral blood flow</a>
    <a href="#/dersler/fizyoloji/50">Next: Chapter 50 · Spinal cord →</a>
  </nav>
</section>`,
};
