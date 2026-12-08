/* Fizyoloji Bölüm 61 · Göz ve göz içi basınç (K1 İngilizce baskı s. 276–278).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz61-1'] = {
  no: 1, kok: 'On the structure of the eyeball and the retina:', kagit: 'Paper A · physiology, Chapter 61', kaynak: '[[K1 s. 276–277]]',
  onermeler: [
    { t: 'The choroid is the dense fibrous outer layer of the eyeball.', d: false, n: 'False. The fibrous outer layer is the sclera; the choroid is the middle vascular layer that supplies nutrients to the sclera and retina. [[K1 s. 276]]' },
    { t: 'Rods are the most numerous photoreceptors and cannot distinguish different wavelengths of light.', d: true, n: 'True. Rods are highly sensitive to light and work mainly in dim light; colour is detected by cones. [[K1 s. 276]]' },
    { t: 'The posterior chamber is the space behind the lens and contains vitreous humour.', d: false, n: 'False. The posterior chamber is the triangular space between the iris, lens and ciliary body and contains aqueous humour; the space behind the lens is the vitreous chamber. [[K1 s. 276]]' },
    { t: 'The fovea is a small depression with a high density of cones and provides the visual acuity needed for tasks such as reading.', d: true, n: 'True. [[K1 s. 276]]' },
    { t: 'Only cones are found on the optic disc; therefore the optic disc is the site of highest visual acuity.', d: false, n: 'False. The optic disc contains neither rods nor cones; this forms the physiological blind spot. [[K1 s. 277]]' },
  ],
};
VERI.sorular['fiz61-2'] = {
  no: 2, kok: 'On the blood supply and innervation of the eye:', kagit: 'Paper A · physiology, Chapter 61', kaynak: '[[K1 s. 276–277]]',
  onermeler: [
    { t: 'The arterial blood supply of the eyeball comes from a single source, the ophthalmic artery.', d: true, n: 'True. Its branches are the central retinal artery, the anterior ciliary arteries and the posterior ciliary artery. [[K1 s. 276–277]]' },
    { t: 'Sensation of the cornea is carried by the lacrimal branch of the ophthalmic division of the trigeminal nerve.', d: false, n: 'False. The lacrimal branch innervates the conjunctiva; the nasociliary branch innervates the cornea, sclera, iris and ciliary body. [[K1 s. 277]]' },
    { t: 'Parasympathetic postganglionic fibres pass from the ciliary ganglion via the short ciliary nerve to the sphincter pupillae and the ciliary muscle.', d: true, n: 'True. The result is miosis and accommodation; the preganglionic neurones arise from the Edinger–Westphal nucleus. [[K1 s. 277]]' },
    { t: 'Sympathetic preganglionic neurones synapse in the ciliary ganglion.', d: false, n: 'False. They arise from the T1 root and synapse in the superior cervical ganglion; the postganglionic fibres ascend on the internal carotid artery. [[K1 s. 277]]' },
    { t: 'The superior oblique muscle is innervated by the trochlear nerve and the lateral rectus muscle by the abducens nerve.', d: true, n: 'True. The remaining extraocular muscles (superior, inferior and medial rectus, inferior oblique) are innervated by the oculomotor nerve. [[K1 s. 277]]' },
  ],
};
VERI.sorular['fiz61-3'] = {
  no: 3, kok: 'On intraocular pressure (IOP) and anaesthesia:', kagit: 'Paper A · physiology, Chapter 61', kaynak: '[[K1 s. 277–278]]',
  onermeler: [
    { t: 'About 80% of aqueous humour is formed by plasma ultrafiltration and 20% by active transport of Na⁺.', d: false, n: 'False. The proportions are the other way round: active Na⁺ transport dependent on Na⁺/K⁺-ATPase accounts for 80% and ultrafiltration for 20%. [[K1 s. 277]]' },
    { t: 'Absorption of aqueous humour is directly related to the difference between IOP and episcleral venous pressure.', d: true, n: 'True. The canal of Schlemm opens directly into the episcleral veins. [[K1 s. 278]]' },
    { t: 'Coughing, straining and vomiting can raise IOP by 30–40 mmHg.', d: true, n: 'True. A rise in venous pressure reduces aqueous drainage; deep extubation or replacing the ETT with an LMA can reduce the risk of coughing. [[K1 s. 278]]' },
    { t: 'Hypercapnia lowers IOP through choroidal vasoconstriction.', d: false, n: 'False. Hypercapnia causes choroidal vasodilatation and raises IOP slightly. [[K1 s. 278]]' },
    { t: 'Suxamethonium can raise IOP by up to 10 mmHg for 5–10 minutes.', d: true, n: 'True. The mechanism is unknown; rocuronium may be the best choice for rapid sequence induction in a patient with a penetrating eye injury who has not fasted. [[K1 s. 278]]' },
  ],
};

const D61_NAV = [
  ['d61-kure', 'The eyeball'], ['d61-retina', 'Retina and optic disc'], ['d61-sinir', 'Blood supply and nerves'], ['d61-horner', 'Stellate ganglion block and Horner’s syndrome'],
  ['d61-gib', 'IOP and aqueous humour'], ['d61-penetran', 'Penetrating eye injury'],
  ['d61-p1', 'Part I'], ['d61-p2', 'Part II'], ['d61-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/61'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 4 · Chapter 61', baslik: 'The eye and intraocular pressure',
  lede: 'The eyeball is a sphere with three layers and three chambers; the pressure inside it is determined largely by the balance between production and drainage of aqueous humour. In an open globe injury, the anaesthetist aims to prevent sudden rises in intraocular pressure. [[K1 s. 276–278]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D61_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d61-kure">
  <h2>The eyeball: three layers, three chambers, two fluids</h2>
  <p class="intro">The eyeball is roughly spherical: sclera outside, choroid in the middle, retina inside; its interior is divided into three chambers that contain two different fluids. [[K1 s. 276]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Section through the eyeball</h3></div>
    <div data-viz="f61_kure"></div>
    <p class="viz-cap" aria-live="polite"><b>Sclera.</b> Dense, fibrous outer layer; gives the eye structure and protection. It has two openings: one anteriorly for the cornea and one posteriorly for the optic nerve. Select a structure. [[K1 s. 276]]</p>
    <p class="viz-foot">Schematic section; proportions are representative.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Chamber</th><th>Boundaries</th><th>Contents</th></tr></thead>
    <tbody>
      <tr><td><b>Anterior chamber</b></td><td>Between the cornea and the iris</td><td rowspan="2"><b>Aqueous humour:</b> a watery, optically clear solution of water and electrolytes, similar to extracellular fluid</td></tr>
      <tr><td><b>Posterior chamber</b></td><td>Triangular space between the iris, lens and ciliary body</td></tr>
      <tr><td><b>Vitreous chamber</b></td><td>Behind the lens</td><td><b>Vitreous humour:</b> a transparent gel made of a three-dimensional collagen network, hyaluronic acid and water</td></tr>
    </tbody>
  </table></div>
  <p class="small muted" style="margin-top:8px">[[K1 s. 276]]</p>
</section>

<section class="wrap blk ders-sec" id="d61-retina">
  <h2>Retina, fovea and optic disc</h2>
  <p class="intro">The retina has two types of photoreceptor. Rods detect dim light, and cones provide bright-light and colour vision. Ganglion cells carry the signal to the brain. [[K1 s. 276]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Light level: which receptor is working?</h3></div>
    <div data-viz="f61_retina"></div>
    <p class="viz-cap" aria-live="polite"><b>Bright light.</b> Red, green and blue cones are active and together provide colour vision. Reduce the light level. [[K1 s. 276]]</p>
    <p class="viz-foot">Model: activity levels are qualitative; the book gives no numbers.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Rods are the most numerous photoreceptors and are extremely sensitive to light, but they cannot distinguish wavelengths. The axons of the ganglion cells form the optic nerve (cranial nerve II); visual signals are relayed at synapses in the lateral geniculate nucleus before reaching the occipital lobe. [[K1 s. 276]]</p>
    <p>The <b>fovea</b> is a small depression densely packed with cones and gives the acuity needed for tasks such as reading. The <b>optic disc</b> is the head of the optic nerve: the ganglion axons leave the retina here, and on fundoscopy it is seen as a pale orange disc. Because it has no rods or cones, there is a small gap in the visual field of each eye, the physiological <b>blind spot</b>; we do not notice it because the brain "fills in" the gap with the surrounding colours and patterns. [[K1 s. 276–277]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d61-sinir">
  <h2>Blood supply and nerves</h2>
  <p class="intro">The blood supply of the eyeball comes from a single source, the ophthalmic artery; in addition to the optic nerve, which carries visual signals, the eye has four other types of innervation: sensory, parasympathetic, sympathetic and motor. [[K1 s. 276–277]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Nerve pathways of the eye</h3></div>
    <div data-viz="f61_sinir"></div>
    <p class="viz-cap" aria-live="polite"><b>Sensory.</b> Ophthalmic division of the trigeminal nerve (V1): the lacrimal branch innervates the conjunctiva; the nasociliary branch innervates the cornea, sclera, iris and ciliary body. Select a pathway. [[K1 s. 277]]</p>
    <p class="viz-foot">Schematic pathway map; anatomical positions are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Blood.</b> The branches of the ophthalmic artery are the central retinal artery, the anterior ciliary arteries and the posterior ciliary artery; venous blood drains through the central retinal vein and the vortex veins. [[K1 s. 276–277]]</p>
    <p><b>The pupil is controlled by two muscles:</b> parasympathetic fibres contract the sphincter pupillae and cause miosis; sympathetic fibres contract the dilator pupillae and cause mydriasis. Parasympathetic fibres also change the shape of the lens through the ciliary muscle (accommodation); sympathetic fibres also go to the superior tarsal muscle of the upper eyelid. [[K1 s. 277]]</p>
    <p><b>Extraocular muscles:</b> the abducens nerve (VI) supplies the lateral rectus (abduction), the trochlear nerve (IV) supplies the superior oblique (intorsion), and the oculomotor nerve (III) supplies the superior, inferior and medial recti and the inferior oblique. According to the book, the main elevator of the upper eyelid, levator palpebrae superioris, is innervated by the facial nerve (VII). [[K1 s. 277]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> This is an error in the book: levator palpebrae superioris is innervated by the oculomotor nerve (III, superior division); the facial nerve innervates orbicularis oculi, which closes the eyelid. Ptosis in Horner’s syndrome is partial because the oculomotor nerve (III) still supplies the levator.</div>
</section>

<section class="wrap blk ders-sec" id="d61-horner">
  <h2>Clinical relevance: stellate ganglion block and Horner’s syndrome</h2>
  <p class="intro">When the sympathetic pathway to the eye is blocked, Horner’s syndrome appears; in a stellate ganglion block it is the sign that confirms the block has worked. [[K1 s. 277]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Before and after the block</h3></div>
    <div data-viz="f61_horner"></div>
    <p class="viz-cap" aria-live="polite"><b>No block.</b> Sympathetic tone drives the dilator pupillae, the superior tarsal muscle and the sweat glands. Press "Apply block". [[K1 s. 277]]</p>
    <p class="viz-foot">The diagram shows one side of the face. The severity of the signs is illustrative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The stellate ganglion is a collection of sympathetic nerves formed by the fusion of the inferior cervical and first thoracic ganglia; it lies immediately in front of the body of the C7 vertebra. A local anaesthetic block is performed for sympathetically mediated chronic pain arising from the arm, neck, face and heart, or to reduce the symptoms of Raynaud’s syndrome. [[K1 s. 277]]</p>
    <p>The Horner triad: <b>miosis</b> (block of the dilator pupillae), <b>partial ptosis</b> (block of the superior tarsal muscle; partial because the main elevator, the levator, still works) and <b>anhidrosis</b> (sympathetic stimulation of the sweat glands is lost). [[K1 s. 277]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d61-gib">
  <h2>Intraocular pressure and aqueous humour</h2>
  <p class="intro">Intraocular pressure (IOP) is the tissue pressure of the contents of the eye and normally measures 10–20 mmHg; because the vitreous volume is relatively constant, IOP is determined mainly by the balance between production and drainage of aqueous humour. [[K1 s. 277]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Pathway of aqueous humour and pressure balance</h3></div>
    <div data-viz="f61_akoz"></div>
    <p class="viz-cap" aria-live="polite"><b>Production.</b> The ciliary body secretes aqueous humour into the posterior chamber: 80% by active Na⁺ transport dependent on Na⁺/K⁺-ATPase, 20% by plasma ultrafiltration. Change production and episcleral venous pressure. [[K1 s. 277]]</p>
    <p class="viz-foot">Model: IOP is calculated from the balance between production and drainage that depends on the pressure difference; the numbers are representative, only the normal range of 10–20 mmHg is from the book.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Aqueous humour passes from the posterior chamber through the narrow gap between the lens and the iris, enters the anterior chamber through the pupil, circulates there and filters through the trabecular meshwork into the canal of Schlemm. The canal opens directly into the episcleral veins: absorption is directly proportional to the difference between IOP and venous pressure. Therefore, when venous pressure rises, drainage falls and IOP increases. [[K1 s. 277–278]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d61-penetran">
  <h2>Clinical relevance: penetrating eye injury</h2>
  <p class="intro">An acute rise in IOP can push the contents of the eye out through the traumatic opening; in anaesthesia the aim is to prevent such sudden rises. [[K1 s. 278]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>What raises IOP during anaesthesia, and the countermeasures</h3></div>
    <div data-viz="f61_artis"></div>
    <p class="viz-cap" aria-live="polite"><b>Laryngoscopy.</b> The sympathetic response can raise IOP by 10–20 mmHg. Countermeasure: add a potent opioid or use an LMA instead of intubation. Select an event and a countermeasure. [[K1 s. 278]]</p>
    <p class="viz-foot">The size of the rises is from the book; the shape and duration of the curve (except for suxamethonium) are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Coughing, straining and vomiting raise episcleral venous pressure and reduce drainage, so IOP can rise by 30–40 mmHg; deep extubation on emergence or replacing the ETT with an LMA reduces this risk. Tube ties can compress the jugular veins; the ETT or LMA should be secured with tape, and a head-up position lowers episcleral venous pressure further. [[K1 s. 278]]</p>
    <p>Suxamethonium raises IOP by up to 10 mmHg for 5–10 minutes through an unknown mechanism. These patients are often not fasted; for rapid sequence induction, rocuronium may be the best choice. Hypercapnia raises IOP slightly through choroidal vasodilatation. Apart from suxamethonium, the causes of raised IOP are the same as those of raised intracranial pressure (<a href="#/dersler/fizyoloji/49">Chapter 49</a>). [[K1 s. 278]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d61-p1">
  <h2>In Part I</h2>
  <p class="intro">Topics tested in MTF questions: the layers and chambers of the eyeball, the difference between rods and cones, the fovea and optic disc, the branches of the ophthalmic artery, the sensory, autonomic and motor nerves of the eye, the Horner triad, the normal IOP range, the relative contributions of the two mechanisms of aqueous humour production, aqueous humour drainage, and anaesthetic events that raise IOP. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz61-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz61-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz61-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d61-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"What is intraocular pressure and how is it generated? What would you consider when anaesthetising a patient with a penetrating eye injury who has not fasted?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time is 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Definition.</b> Tissue pressure of the contents of the eye; normal 10–20 mmHg. Vitreous volume is relatively constant, so IOP is determined by the balance between production and drainage of aqueous humour. [[K1 s. 277]]</li>
    <li><b>Anatomy.</b> Sclera, choroid, retina; aqueous humour in the anterior and posterior chambers, vitreous gel in the vitreous chamber. [[K1 s. 276]]</li>
    <li><b>Production.</b> Ciliary body: 80% active Na⁺ transport dependent on Na⁺/K⁺-ATPase, 20% ultrafiltration; into the posterior chamber. [[K1 s. 277]]</li>
    <li><b>Drainage.</b> Gap between lens and iris → pupil → anterior chamber → trabecular meshwork → canal of Schlemm → episcleral veins; absorption is proportional to the IOP − venous pressure difference. [[K1 s. 277–278]]</li>
    <li><b>Acute rises.</b> Laryngoscopy +10–20 mmHg; coughing, straining, vomiting +30–40 mmHg; suxamethonium ≤ 10 mmHg, 5–10 min; hypercapnia slight rise. [[K1 s. 278]]</li>
    <li><b>Countermeasures.</b> Potent opioid or LMA; deep extubation or ETT→LMA exchange; secure the tube with tape instead of ties; head-up; rocuronium for rapid sequence induction. [[K1 s. 278]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Draw the anterior half of the eyeball: cornea, iris, lens, ciliary body; show arrows from the posterior chamber through the pupil to the anterior chamber, then to the trabecular meshwork in the angle and the canal of Schlemm, and show the canal opening into an episcleral vein. Label production "80% active / 20% ultrafiltration". [[K1 s. 276–278]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why does venous pressure raise IOP? Suxamethonium or rocuronium? Why is the ptosis in Horner’s syndrome partial? Why does the blind spot exist, and why do we not notice it? In what way are the causes of raised IOP similar to those of raised intracranial pressure? The answers to all of them are in the sections above. [[K1 s. 277–278]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d61-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Layers: sclera (structure, protection), choroid (nutrition), retina (rods, cones, ganglion cells); chambers: anterior and posterior (aqueous), vitreous (gel). [[K1 s. 276]]</li>
    <li>Rods are numerous and highly sensitive to light. They provide vision in dim light but cannot distinguish colours. Three types of cone provide bright-light and colour vision. The fovea has a high density of cones. The optic disc lacks photoreceptors and forms the blind spot. [[K1 s. 276–277]]</li>
    <li>The single source of arterial blood is the ophthalmic artery; the veins are the central retinal and vortex veins. [[K1 s. 276–277]]</li>
    <li>V1 sensory; Edinger–Westphal → III → ciliary ganglion → miosis and accommodation; T1 → superior cervical ganglion → mydriasis and superior tarsal muscle; VI lateral rectus, IV superior oblique, the rest III. [[K1 s. 277]]</li>
    <li>The confirmatory sign of a stellate ganglion block is the Horner triad: miosis, partial ptosis, anhidrosis. [[K1 s. 277]]</li>
    <li>IOP 10–20 mmHg; active Na⁺ transport accounts for 80% of aqueous humour production and ultrafiltration for 20%. Aqueous humour drains through the canal of Schlemm into the episcleral veins. [[K1 s. 277–278]]</li>
    <li>Laryngoscopy +10–20, coughing/vomiting +30–40, suxamethonium ≤ +10 mmHg (5–10 min), hypercapnia slight rise; the aim in an open globe injury is to prevent these rises. [[K1 s. 278]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="61"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/ek60">← Supplementary lesson · Peripheral mechanisms of pain</a>
    <a href="#/dersler/fizyoloji/62">Next: Chapter 62 · Saliva, oesophagus and swallowing →</a>
  </nav>
</section>
`,
};
