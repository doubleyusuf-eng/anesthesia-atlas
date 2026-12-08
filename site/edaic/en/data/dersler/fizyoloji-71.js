/* Fizyoloji Bölüm 71 · Miksiyon (K1 İngilizce baskı s. 338–340).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz71-1'] = {
  no: 1, kok: 'Consider the structure of the lower urinary tract and the storage phase:', kagit: 'Paper A · physiology, Chapter 71', kaynak: '[[K1 s. 338]]',
  onermeler: [
    { t: 'The detrusor receives its sympathetic innervation via the pelvic splanchnic nerves.', d: false, n: 'False. Sympathetic fibres arrive via the hypogastric nerve and parasympathetic fibres via the pelvic splanchnic nerves; the detrusor is therefore under involuntary control. [[K1 s. 338]]' },
    { t: 'The internal urethral sphincter is an extension of the detrusor smooth muscle and is under sympathetic control.', d: true, n: 'True. The IUS surrounds the urethra where it joins the bladder. [[K1 s. 338]]' },
    { t: 'The external urethral sphincter is striated muscle and is under voluntary control via the pudendal nerve.', d: true, n: 'True. It surrounds the urethra distal to the IUS in women and distal to the prostate in men. [[K1 s. 338]]' },
    { t: 'During the storage phase, stimulation of β3-adrenoceptors in the fundus and body relaxes the detrusor.', d: true, n: 'True. The pontine storage centre increases sympathetic outflow; the detrusor relaxes while the IUS contracts, and the bladder fills without leaking. [[K1 s. 338]]' },
    { t: 'Stimulation of α1-adrenergic receptors in the bladder neck relaxes the IUS.', d: false, n: 'False. α1 stimulation produces tonic contraction of the IUS; it is the detrusor that relaxes (β3). [[K1 s. 338]]' },
  ],
};
VERI.sorular['fiz71-2'] = {
  no: 2, kok: 'Consider bladder filling and the micturition reflex:', kagit: 'Paper A · physiology, Chapter 71', kaynak: '[[K1 s. 338–339]]',
  onermeler: [
    { t: 'When bladder volume exceeds 400 mL, wall compliance increases markedly.', d: false, n: 'False. Compliance is high at low volumes; above 400 mL it falls markedly and pressure rises rapidly. [[K1 s. 338]]' },
    { t: 'Stretch receptors are activated when intravesical pressure exceeds about 10 cmH₂O and volume exceeds about 200 mL.', d: true, n: 'True. The first desire to void is also felt at about 200 mL. [[K1 s. 338–339]]' },
    { t: 'The guarding reflex is reflex relaxation of the EUS during transient detrusor contractions.', d: false, n: 'False. The guarding reflex is reflex contraction of the EUS, which prevents leakage of urine during these contractions. [[K1 s. 339]]' },
    { t: 'The bladder becomes painful at about 350–400 mL.', d: false, n: 'False. At 350–400 mL it feels uncomfortably full; pain begins at about 700 mL. [[K1 s. 339]]' },
    { t: 'The micturition reflex is mediated by parasympathetic cholinergic neurones arising from S2–S4 and is self-regenerative.', d: true, n: 'True. Detrusor contraction stimulates the stretch receptors further, which in turn produces more contraction. [[K1 s. 338]]' },
  ],
};
VERI.sorular['fiz71-3'] = {
  no: 3, kok: 'Consider spinal cord injury and postoperative urinary retention (POUR):', kagit: 'Paper A · physiology, Chapter 71', kaynak: '[[K1 s. 339–340]]',
  onermeler: [
    { t: 'Detrusor–sphincter dyssynergia causes incomplete bladder emptying and increases the risk of urinary tract infection.', d: true, n: 'True. In the hyperreflexia phase, detrusor contractions are not sustained and the EUS contracts reflexly. [[K1 s. 339]]' },
    { t: 'In the acute phase of spinal shock, the conscious perception of a full bladder is preserved.', d: false, n: 'False. The bladder becomes atonic and conscious perception of a full bladder is lost; the result is acute retention and overflow incontinence. [[K1 s. 339]]' },
    { t: 'POUR complicates about 15% of surgical procedures.', d: true, n: 'True. There is no standard definition; clinical criteria and evidence of a full bladder (>500 mL) are used. [[K1 s. 339]]' },
    { t: 'In POUR, catheterisation is usually performed when bladder volume exceeds 400 mL.', d: false, n: 'False. Catheterisation, the standard treatment, is usually performed when volume exceeds 600 mL. [[K1 s. 340]]' },
    { t: 'Opioid use increases the risk of POUR about 1.5-fold.', d: true, n: 'True. Other risk factors: a history of lower urinary tract symptoms, anorectal surgery and inguinal hernia repair, fluid >750 mL and neuraxial block. [[K1 s. 339–340]]' },
  ],
};

const D71_NAV = [
  ['d71-yapi', 'Bladder and sphincters'], ['d71-depo', 'Continence and storage'], ['d71-dolum', 'Filling and pressure'],
  ['d71-refleks', 'Reflexes and voluntary voiding'], ['d71-spinal', 'Spinal cord injury'], ['d71-pour', 'POUR'],
  ['d71-p1', 'Part I'], ['d71-p2', 'Part II'], ['d71-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/71'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 6 · Chapter 71', baslik: 'Micturition',
  lede: 'The bladder retains urine as long as outlet resistance exceeds the pressure inside. Two pontine centres, the sympathetic and parasympathetic systems and a voluntary sphincter work together to maintain this balance. Anaesthesia readily disrupts it. [[K1 s. 338–340]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D71_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d71-yapi">
  <h2>The bladder, the detrusor and the two sphincters</h2>
  <p class="intro">The bladder is a muscular sac in the pelvis that stores and expels urine: urine arrives from the kidney via the ureter and leaves via the urethra; two sphincters hold the outlet closed. [[K1 s. 338]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Which nerve supplies each structure, and is control voluntary?</h3></div>
    <div data-viz="f71_yapi"></div>
    <p class="viz-cap" aria-live="polite"><b>Detrusor.</b> Smooth muscle made of spiral, longitudinal and circular bundles. Sympathetic fibres arrive via the hypogastric nerve and parasympathetic fibres via the pelvic splanchnic nerves: involuntary control. Touch another structure. [[K1 s. 338]]</p>
    <p class="viz-foot">Schematic section; the difference between the female and male urethra is shown only for the position of the EUS.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The ureters, bladder and urethra are lined by <b>urothelium</b>, a barrier highly impermeable to ions, solutes and water. The <b>internal urethral sphincter (IUS)</b> is an extension of the detrusor at the bladder neck and is under sympathetic control. The <b>external urethral sphincter (EUS)</b> is striated muscle: it is under voluntary control via the pudendal nerve. [[K1 s. 338]]</p>
    <p>The compliance of the detrusor is unusually high: as the bladder fills, the muscle relaxes and stretches, and pressure rises little. This property is called <b>viscoelasticity</b>. [[K1 s. 338]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Atlas note.</b> The book states that the urothelium is the same as the epithelium lining the renal collecting duct and renal pelvis. The renal pelvis is lined by urothelium, whereas the collecting duct is lined by simple cuboidal–columnar epithelium. [[K1 s. 338]]</div>
</section>

<section class="wrap blk ders-sec" id="d71-depo">
  <h2>Continence and the storage phase</h2>
  <p class="intro">Continence is the ability to hold urine without leaking until a suitable time: urine does not leak as long as outlet resistance exceeds intravesical pressure. [[K1 s. 338]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Storage: a relaxing sac, a closing neck</h3></div>
    <div data-viz="f71_depo"></div>
    <p class="viz-cap" aria-live="polite"><b>Sympathetic outflow on.</b> β3 stimulation relaxes the detrusor in the fundus and body, and α1 stimulation tonically contracts the IUS at the bladder neck: outlet resistance exceeds intravesical pressure, so urine does not leak. Switch the sympathetic outflow off and see the difference. [[K1 s. 338]]</p>
    <p class="viz-foot">The model is schematic: the pressure and resistance bars are qualitative; the book gives no numbers for this balance.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Continence is governed by two pontine centres: the <b>storage centre</b> and the <b>micturition centre</b>. During the storage phase, the storage centre increases sympathetic outflow; detrusor relaxation and IUS contraction are coordinated, and the bladder fills without leaking. [[K1 s. 338]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d71-dolum">
  <h2>Pressure and sensation as the bladder fills</h2>
  <p class="intro">The bladder fills for a long time at low pressure; above 400 mL the wall stiffens and pressure rises rapidly. [[K1 s. 338]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Volume–pressure curve and sensation of fullness</h3></div>
    <div data-viz="f71_dolum"></div>
    <p class="viz-cap" aria-live="polite"><b>100 mL.</b> Compliance is high and pressure is below 10 cmH₂O. The stretch receptors are inactive. Increase the volume. [[K1 s. 338]]</p>
    <p class="viz-foot">The shape of the curve is schematic. From the book: the threshold of 10 cmH₂O at about 200 mL, the fall in compliance at 400 mL and the sensation thresholds (200, 350–400, 700 mL).</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>As the radius grows, wall tension rises according to the <b>law of Laplace</b> (Chapter 20). When pressure exceeds 10 cmH₂O (about 200 mL), the stretch receptors in the wall are activated; higher brain centres interpret this signal as a sensation of fullness. As the bladder fills, the micturition reflex occurs more frequently and the detrusor contracts more strongly. [[K1 s. 338–339]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d71-refleks">
  <h2>The micturition reflex, the guarding reflex and voluntary control</h2>
  <p class="intro">When the bladder is stretched, the spinal cord triggers two reflexes: one promotes bladder emptying and the other urine retention. The brain determines which predominates. [[K1 s. 338–339]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From stretch to voiding: the circuit step by step</h3></div>
    <div data-viz="f71_devre"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Stretch.</b> When pressure exceeds 10 cmH₂O, the stretch receptors in the wall fire; the afferent signal travels via the hypogastric nerve to the lumbar spinal cord. Press the Next button. [[K1 s. 338]]</p>
    <p class="viz-foot">Schematic circuit; the pathways described in the book are shown, while the number of neurones and the distances are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The <b>micturition reflex</b> activates parasympathetic cholinergic neurones arising from S2–S4; the detrusor contracts transiently. The reflex is self-regenerative: contraction stimulates the stretch receptors further, which in turn produces more contraction. The <b>guarding reflex</b> contracts the EUS reflexly during these transient contractions and prevents leakage. [[K1 s. 338–339]]</p>
    <p>When the reflex becomes strong enough, if the higher centres do not inhibit it, it opens the EUS reflexly: <b>involuntary micturition</b>. This is the situation in infants and young children, whose pontine micturition centre is immature. [[K1 s. 339]]</p>
    <p><b>Voluntary postponement:</b> if voiding is inconvenient, the frontal cortex tells the pontine centres to increase sympathetic outflow and decrease parasympathetic outflow; the detrusor relaxes and the IUS contracts. As the reflex strengthens, the pons also makes the EUS contract tonically; the person can also squeeze the EUS voluntarily. <b>Voluntary voiding:</b> the abdominal muscles contract, raising intravesical pressure and stretching the wall; at the same time the pontine micturition centre triggers the reflex and inhibits the EUS. [[K1 s. 339]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Atlas note.</b> The main afferent pathway of the micturition reflex reaches the sacral spinal cord via the pelvic nerves; the hypogastric–lumbar pathway is accessory. The efferent limb of the guarding reflex runs in the pudendal nerve, which also has a sacral origin.</div>
</section>

<section class="wrap blk ders-sec" id="d71-spinal">
  <h2>Clinical relevance: spinal cord injury and the neurogenic bladder</h2>
  <p class="intro">Full continence and full emptying depend on intact autonomic input; a complete spinal cord injury above the sacral level interrupts these pathways. [[K1 s. 339]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The bladder after injury: two phases</h3></div>
    <div data-viz="f71_spinal"></div>
    <p class="viz-cap" aria-live="polite"><b>Intact spinal cord.</b> Sympathetic and parasympathetic inputs are active and the brain–pons connection is intact: the bladder fills without leaking and empties completely. Select the phases in turn. [[K1 s. 339]]</p>
    <p class="viz-foot">The time axis is qualitative; the book defines spinal shock only as "the weeks following the injury".</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Spinal shock</b> (first weeks): flaccid paralysis and loss of reflexes below the level of injury. The bladder loses both autonomic inputs and becomes atonic, and the perception of fullness is lost; EUS activity, however, is markedly increased. The result is acute retention; in an overfilled bladder, high pressure exceeds outlet resistance and <b>overflow incontinence</b> occurs. A catheter is placed to prevent acute kidney injury; this injury used to be the main cause of death in acute spinal cord injury. [[K1 s. 339]]</p>
    <p><b>Hyperreflexia and spasticity</b>: the detrusor responds to stretch with a strong reflex contraction; the bladder fills and empties spontaneously (<b>automatic bladder</b>). Because the contractions are not sustained and the EUS contracts reflexly (<b>detrusor–sphincter dyssynergia</b>), emptying remains incomplete and the risk of infection rises. [[K1 s. 339]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d71-pour">
  <h2>Clinical relevance: postoperative urinary retention</h2>
  <p class="intro">POUR is the inability to void after surgery despite a full bladder, and it complicates about 15% of surgical procedures. [[K1 s. 339]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Diagnostic threshold, risk factors, catheter</h3></div>
    <div data-viz="f71_pour"></div>
    <p class="viz-cap" aria-live="polite"><b>350 mL by ultrasound.</b> The threshold for evidence of a full bladder is >500 mL. Increase the volume and select the risk factors. [[K1 s. 339]]</p>
    <p class="viz-foot">The risk indicator is qualitative; opioid use is the only factor for which the book quantifies the increase in risk (1.5-fold).</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>There is no standard definition; two criteria are usually used together: <b>clinical</b> (sensation of fullness, suprapubic pain, a palpable bladder) and <b>evidence of a full bladder</b> (a volume >500 mL on ultrasound or on measurement of residual urine after catheterisation). [[K1 s. 339]]</p>
    <p><b>Risk factors:</b> pre-existing lower urinary tract symptoms; anorectal surgery and inguinal hernia repair; intraoperative intravenous fluid exceeding 750 mL; neuraxial block; opioid analgesia (risk 1.5-fold). [[K1 s. 339–340]]</p>
    <p>Spinal anaesthesia, especially with an intrathecal opioid, increases the risk markedly compared with general anaesthesia: the autonomic signal to the detrusor is interrupted, producing a state similar to spinal cord injury. A low-dose or short-acting (e.g. prilocaine) intrathecal local anaesthetic reduces the risk. The standard treatment is catheterisation, usually when volume exceeds 600 mL; it relieves discomfort and prevents kidney injury and infection. [[K1 s. 340]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d71-p1">
  <h2>In Part I</h2>
  <p class="intro">Topics tested in MTF questions include innervation of the detrusor and sphincters, the effects of β3 and α1, the 10 cmH₂O / 200 mL threshold, the fall in compliance at 400 mL, the sensation thresholds, the micturition and guarding reflexes, spinal shock versus hyperreflexia, the frequency of POUR, the diagnostic and catheter thresholds, and the risk factors. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz71-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz71-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz71-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d71-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Describe the control of bladder storage and emptying. A patient who underwent inguinal hernia repair under spinal anaesthesia has been unable to void for six hours: why, and what do you do?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time is 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Structure.</b> Detrusor (smooth muscle; sympathetic hypogastric, parasympathetic pelvic splanchnic), IUS (extension of the detrusor, sympathetic), EUS (striated, pudendal, voluntary). [[K1 s. 338]]</li>
    <li><b>Continence.</b> Outlet resistance > intravesical pressure; pontine storage and micturition centres. [[K1 s. 338]]</li>
    <li><b>Storage.</b> Sympathetic outflow: β3 relaxes the detrusor, α1 contracts the IUS; thanks to viscoelasticity pressure stays low, and above 400 mL compliance falls. [[K1 s. 338]]</li>
    <li><b>Reflexes.</b> Stretch receptors at 10 cmH₂O / 200 mL; S2–S4 parasympathetic micturition reflex (self-regenerative) and the guarding reflex that contracts the EUS; sensation thresholds 200, 350–400, 700 mL. [[K1 s. 338–339]]</li>
    <li><b>Voluntary control.</b> For postponement, frontal cortex → pons: sympathetic up, parasympathetic down, EUS contracts tonically. For voiding, the abdominal muscles raise pressure, and the pontine centre triggers the reflex and inhibits the EUS. [[K1 s. 339]]</li>
    <li><b>The case.</b> POUR: clinical criteria + >500 mL on ultrasound. Risk: inguinal hernia surgery, spinal anaesthesia (higher risk with an intrathecal opioid), fluid >750 mL, opioid (×1.5), history of lower urinary tract symptoms. [[K1 s. 339–340]]</li>
    <li><b>Treatment.</b> Catheterisation, usually at >600 mL; to prevent it, a low-dose or short-acting (prilocaine) intrathecal local anaesthetic. [[K1 s. 340]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Draw the bladder as a circle, with the IUS and EUS as two rings beneath it. On the left, the spinal cord: from the lumbar level the hypogastric nerve (sympathetic: β3 detrusor relaxes, α1 IUS contracts), from S2–S4 the pelvic nerve (parasympathetic: detrusor contracts), from the sacral level the pudendal nerve (EUS). Above, a pons and cortex box. Beside it add the volume–pressure curve with marks at 200 / 400 / 700 mL. [[K1 s. 338–339]]</div>
    <div class="note plain"><b>Likely follow-up questions.</b> Why is the compliance of the detrusor high? What is the guarding reflex for? Why does an infant void involuntarily? Why do both retention and incontinence occur in spinal shock? What is detrusor–sphincter dyssynergia? Why does spinal anaesthesia cause POUR? All the answers are in the sections above. [[K1 s. 338–340]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d71-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>The detrusor and IUS are smooth muscle under autonomic (involuntary) control; the EUS is striated and voluntary via the pudendal nerve. [[K1 s. 338]]</li>
    <li>Urine does not leak as long as outlet resistance exceeds intravesical pressure; in storage, sympathetic outflow relaxes the detrusor via β3 and contracts the IUS via α1. [[K1 s. 338]]</li>
    <li>The viscoelastic bladder fills at low pressure up to 400 mL; 10 cmH₂O (≈200 mL) is the threshold for stretch receptors and the first desire to void, 350–400 mL is uncomfortable, and 700 mL is painful. [[K1 s. 338–339]]</li>
    <li>The micturition reflex (S2–S4, parasympathetic cholinergic) is self-regenerative; the guarding reflex contracts the EUS and prevents leakage during transient contractions. [[K1 s. 338–339]]</li>
    <li>Postponement is provided by the cortex–pons axis and voluntary contraction of the EUS; in voiding, the abdominal muscles and the pontine micturition centre work together. In infants, voiding is involuntary because the pons is immature. [[K1 s. 339]]</li>
    <li>Complete spinal cord injury above the sacral level: first an atonic bladder, retention and overflow incontinence (a catheter prevents kidney injury); then an automatic bladder and detrusor–sphincter dyssynergia. [[K1 s. 339]]</li>
    <li>POUR complicates ≈15% of surgical procedures; >500 mL for diagnosis, usually >600 mL for catheterisation in treatment; spinal anaesthesia, opioid (×1.5), fluid >750 mL, and anorectal surgery and inguinal hernia repair increase the risk. [[K1 s. 339–340]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="71"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/ek70">← Supplementary lesson · Acid–base compensation: intracellular buffers, in vitro and in vivo buffer lines</a>
    <a href="#/dersler/fizyoloji/72">Next: Chapter 72 · Haemostasis →</a>
  </nav>
</section>`,
};
