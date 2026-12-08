VERI.sorular = VERI.sorular || {};
VERI.sorular['far12a-1'] = {
  no: 1, kok: 'Transmission at the neuromuscular junction', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 182–183]]',
  onermeler: [
    {t:'In en plaque innervation, many Aγ terminals reach the muscle fibre.', d:false, n:'In en plaque innervation, the muscle fibre receives a single terminal from a fast Aα neuron. [[K3 s. 182]]'},
    {t:'Binding of the first ACh molecule increases the affinity of the second α subunit for ACh.', d:true, n:'Binding of the first ACh molecule facilitates binding of the second. [[K3 s. 182]]'},
    {t:'The nicotinic receptor channel is permeable only to Na⁺.', d:false, n:'The channel is permeable to K⁺ and Ca²⁺ as well as Na⁺. [[K3 s. 183]]'},
    {t:'The esteratic site of acetylcholinesterase binds the ester group of ACh.', d:true, n:'The esteratic site binds the ester group and the anionic site binds the quaternary ammonium group. [[K3 s. 183]]'},
    {t:'The Ca²⁺ that initiates contraction is released from synaptic vesicles in the muscle fibre.', d:false, n:'The impulse reaching the T tubules causes Ca²⁺ release from the sarcoplasmic reticulum. [[K3 s. 183]]'}
  ]
};
VERI.sorular['far12a-2'] = {
  no: 2, kok: 'Nerve stimulator, single twitch, tetanus and post-tetanic count', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 184–185]]',
  onermeler: [
    {t:'The negative electrode is placed directly over the nerve.', d:true, n:'The negative electrode is placed directly over the nerve and the positive electrode where it cannot stimulate the muscle. [[K3 s. 184]]'},
    {t:'To interpret a single twitch, the baseline height must be known.', d:true, n:'The decrease is assessed relative to the twitch height before the block. [[K3 s. 184]]'},
    {t:'In a partial depolarising block, the tetanic response fades over time.', d:false, n:'The response is weaker, but its strength remains constant throughout tetanus. [[K3 s. 185]]'},
    {t:'In the post-tetanic count, more twitches indicate a deeper block.', d:false, n:'The number of twitches is inversely proportional to the depth of block. [[K3 s. 185]]'},
    {t:'Tetanic stimulation may affect the subsequent TOF assessment.', d:true, n:'The effect, which can last up to six minutes, may make the block appear shallower than it is. [[K3 s. 185]]'}
  ]
};
VERI.sorular['far12a-3'] = {
  no: 3, kok: 'Interpretation of train-of-four and double-burst stimulation', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 186]]',
  onermeler: [
    {t:'The TOF ratio is found by dividing the height of the first twitch by that of the fourth.', d:false, n:'The denominator is the T1 height and the numerator is the T4 height. [[K3 s. 186]]'},
    {t:'The TOF count is the number of twitches produced by the train-of-four stimulus.', d:true, n:'The number of responses is used to assess the degree of deep non-depolarising block. [[K3 s. 186]]'},
    {t:'In a partial depolarising block, the TOF ratio is 1.', d:true, n:'Although the four twitches become smaller, their heights remain equal. [[K3 s. 184]] [[K3 s. 186]]'},
    {t:'In DBS, the two bursts of stimuli are 0.75 s apart.', d:true, n:'The interval between bursts is 0.75 s and the interval between stimuli within a burst is 20 ms. [[K3 s. 186]]'},
    {t:'In mechanical measurement, the sensitivity of DBS does not exceed that of TOF.', d:true, n:'The purpose of DBS is to make mild residual block easier to detect by touch. [[K3 s. 186]]'}
  ]
};

const A12A_NAV = [['kavsak','Junction'],['iletim','ACh cycle'],['uyari','Stimulation and fade'],['tof','TOF and DBS'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
SAYFALAR['dersler/farmakoloji/12a'] = {
  grup:'dersler', eyebrow:'Pharmacology · Part 2 · Chapter 12 · Lesson 12a', baslik:'Neuromuscular junction and monitoring of neuromuscular block',
  lede:'When does a muscle twitch become smaller? In which block do successive twitches fade? Follow the muscle\'s response to stimulation, starting from acetylcholine at the nerve terminal. [[K3 s. 182–186]]',
  html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${A12A_NAV.map(([id,ad],i)=>`<button type="button" data-scroll="a12a-${id}"><span>${i+1}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a12a-kavsak">
<h2>Where does the motor nerve reach the muscle fibre?</h2>
<p class="intro">At the neuromuscular junction, the motor neuron signals chemically to the skeletal muscle fibre. [[K3 s. 182]]</p>
<div class="viz"><div class="viz-head"><h3>Nerve terminals on the muscle fibre</h3></div><div data-viz="a12a_uc"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">En plaque innervation above, en grappe innervation below. [[K3 s. 182]]</p></div>
<ul><li><b>En plaque.</b> The short final part of the fast Aα neuron is unmyelinated, and its single terminal sits in the surface groove at the middle of the fibre. [[K3 s. 182]]</li>
<li><b>En grappe.</b> In the intraocular muscles, the intrinsic laryngeal muscles and some facial muscles, the terminals of slower Aγ neurons are spread over the surface. [[K3 s. 182]] For contraction, the impulse must reach all the terminals. [[K3 s. 182]]</li></ul>
<p>Nicotinic acetylcholine (ACh) receptors cluster on the shoulders of the many folds of the postsynaptic membrane. [[K3 s. 182]] Acetylcholinesterase (AChE), which hydrolyses ACh, is found in the clefts. [[K3 s. 182–183]]</p>
</section>
<section class="wrap blk ders-sec" id="a12a-iletim">
<h2>From a nerve impulse to contraction</h2>
<p class="intro">Ca²⁺ entering the nerve terminal triggers ACh release, and Ca²⁺ released from the sarcoplasmic reticulum in the muscle fibre triggers contraction. [[K3 s. 182–183]]</p>
<div class="viz"><div class="viz-head"><h3>From the vesicle to the channel in the muscle membrane</h3></div><div data-viz="a12a_dongu"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The dots show ACh in the vesicles and in the synaptic cleft. Schematic section. [[K3 s. 182–183]]</p></div>
<div class="cols"><div class="card"><h3>Synthesis and storage</h3><p>In the axoplasm, ACh is synthesised from acetyl-coenzyme A and choline and transported into small synaptic vesicles. [[K3 s. 182]] Choline comes both from the diet and from the breakdown of ACh. [[K3 s. 182]]</p><p>One action potential empties the contents of about 200 vesicles, and each vesicle contains about 10 000 ACh molecules. [[K3 s. 182]]</p></div>
<div class="card"><h3>Receptor and channel</h3><p>The adult nicotinic receptor is a 250 000 Da integral membrane protein with five subunits (2α, β, ε, δ). [[K3 s. 182]] Each of the two α subunits is 40 000 Da, and binding of the first ACh molecule increases the affinity of the second α subunit for ACh. [[K3 s. 182]]</p><p>The group on ACh and on all neuromuscular blockers that is attracted to the α subunit is the quaternary nitrogen [−N⁺(CH₃)₃]. [[K3 s. 182–183]]</p></div></div>
<p><b>From receptor current to action potential.</b> When ACh binds to the two α subunits, the central channel opens. [[K3 s. 182]] Miniature end-plate potentials produced by the passage of Na⁺, K⁺ and Ca²⁺ summate. [[K3 s. 183]] When the threshold is reached, voltage-gated Na⁺ channels open, and rapid depolarisation generates the action potential that spreads along the muscle surface. [[K3 s. 183]]</p>
<p><b>Termination of transmission.</b> The anionic site of AChE binds the positively charged quaternary ammonium group of ACh and its esteratic site binds the ester group. [[K3 s. 183]] When choline leaves, the enzyme remains acetylated and is rapidly hydrolysed, releasing acetic acid. [[K3 s. 183]]</p>
</section>
<section class="wrap blk ders-sec" id="a12a-uyari">
<h2>Apply the stimulus and assess the muscle response</h2>
<p class="intro">Five basic stimulation patterns allow the block to be assessed by observing how the muscle contracts after the motor nerve is stimulated. [[K3 s. 184]]</p>
<div class="viz"><div class="viz-head"><h3>The same stimulus sequence, different blocks</h3></div><div data-viz="a12a_sonme"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic traces on the same force scale. [[K3 s. 184–186]]</p></div>
<div class="tbl-wrap"><table class="tbl"><caption>Comparing the muscle response in partial block</caption>
<thead><tr><th scope="col">Stimulus</th><th scope="col">Depolarising block</th><th scope="col">Non-depolarising block</th></tr></thead>
<tbody><tr><th scope="row">Train-of-four</th><td>All four twitches become smaller, and their heights remain equal. [[K3 s. 184]]</td><td>Successive twitches become smaller, and T4 is lower than the first response. [[K3 s. 184]] [[K3 s. 186]]</td></tr>
<tr><th scope="row">Tetanus</th><td>Force is reduced but remains constant throughout stimulation. [[K3 s. 185]]</td><td>Despite continued stimulation, the force of contraction progressively decreases. [[K3 s. 185]]</td></tr>
<tr><th scope="row">Post-tetanic</th><td>No potentiation is seen in the following twitches. [[K3 s. 184–185]]</td><td>The responses to repeated train-of-four stimulation are transiently potentiated. [[K3 s. 184–185]]</td></tr></tbody></table></div>
<p><b>Set-up.</b> To depolarise all the nerve fibres, a supramaximal current of 60–80 mA and a stimulus lasting 0.1 ms are used. [[K3 s. 184]] Place the negative electrode directly over the nerve and the positive electrode where it will not stimulate the muscle. [[K3 s. 184]]</p>
<div class="cols"><div class="card"><h3>Single twitch</h3><p>In the simplest method, the twitch height is compared with the value before the block. [[K3 s. 184]] Partial depolarising and non-depolarising block both reduce the response, but the height is maintained until receptor occupancy reaches 75%. [[K3 s. 184]] This safety margin arises because only a small number of receptors are needed for the total end-plate potential to initiate the muscle action potential. [[K3 s. 184]]</p></div>
<div class="card"><h3>Tetanus</h3><p>When the frequency exceeds 30 Hz, the twitches fuse and the contraction becomes sustained. [[K3 s. 185]] Because the elastic resistance of the muscle does not have to be overcome again with each twitch, the response can be stronger than a single twitch. [[K3 s. 185]] Most devices deliver 0.1 ms stimuli at 50 Hz for maximum sensitivity. [[K3 s. 185]]</p></div></div>
<p>Positive feedback through presynaptic ACh receptors maintains ACh mobilisation and release during intense activity. [[K3 s. 183]] [[K3 s. 185]] Blockade of these receptors by non-depolarising relaxants may explain fade. [[K3 s. 183]]</p>
<h3>When single-twitch and TOF stimulation elicit no response</h3>
<ul><li><b>Post-tetanic potentiation.</b> The potentiation of twitches after tetanus may be due to increased ACh synthesis and mobilisation and/or increased Ca²⁺ in the nerve terminal. [[K3 s. 185]]</li>
<li><b>Post-tetanic count.</b> Start 1 Hz stimulation 3 seconds after tetanus and count the twitches. [[K3 s. 185]] The fewer the twitches, the deeper the block. [[K3 s. 185]] The count is most useful when receptor occupancy exceeds 95% and no response is obtained with single twitch or train-of-four stimulation. [[K3 s. 185]]</li>
<li><b>Timing.</b> The effect of tetanus can last up to 6 minutes, and a single twitch or TOF measurement made afterwards may make the block appear shallower than it is. [[K3 s. 185]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a12a-tof">
<h2>Height and count in train-of-four stimulation</h2>
<p class="intro">In train-of-four (TOF) stimulation, four stimuli lasting 0.1 ms each are delivered at a frequency of 2 Hz, and the baseline twitch height does not need to be known. [[K3 s. 186]]</p>
<div class="viz"><div class="viz-head"><h3>As non-depolarising block deepens</h3></div><div data-viz="a12a_tof"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative heights. The dashed line is the twitch height before the block. [[K3 s. 186]]</p></div>
<ul><li><b>Ratio.</b> Divide the height of the fourth twitch by that of the first (T4/T1). [[K3 s. 186]] The ratio is difficult to assess in practice. [[K3 s. 186]]</li>
<li><b>Count.</b> The number of twitches elicited helps assess deep non-depolarising block. [[K3 s. 186]]</li></ul>
<p><b>At what receptor occupancy does fade begin?</b> When receptor occupancy exceeds 70%, T4 begins to decrease. [[K3 s. 186]] When T4 has lost a quarter of its height, T1 also begins to decrease, and occupancy has reached 75–80%. [[K3 s. 186]]</p>
<p><b>When does the response disappear?</b> When T1 falls to about a quarter of baseline, T4 disappears and receptor occupancy has exceeded 90%. [[K3 s. 186]] At 95% occupancy, only the response to the first stimulus can be distinguished. [[K3 s. 186]]</p>
<h3>Double-burst stimulation (DBS)</h3>
<p>The two bursts are 0.75 s apart. [[K3 s. 186]] In each burst, three stimuli are delivered 20 ms apart (50 Hz), and each stimulus lasts 0.2 ms. [[K3 s. 186]]</p>
<p>The aim is to make mild residual block easier to detect by hand. [[K3 s. 186]] The book interprets equality of the two responses as the absence of clinically significant residual block, and states that in mechanical measurement DBS is not more sensitive than TOF. [[K3 s. 186]]</p>
<div class="note plain"><b>Atlas note.</b> The book interprets equality of two DBS responses as the absence of significant residual block. In fact, two responses that feel equal by hand cannot reliably exclude residual block.</div>
</section>
<section class="wrap blk ders-sec" id="a12a-p1"><h2>Part I · MTF</h2><p>Judge each statement as true or false.</p>
<div data-viz="mtf" data-q="far12a-1"></div><div data-viz="mtf" data-q="far12a-2"></div><div data-viz="mtf" data-q="far12a-3"></div></section>
<section class="wrap blk ders-sec" id="a12a-p2"><h2>Part II · SOE 2 (pharmacology)</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>In a partial block, the single twitch has become smaller. What do you compare to distinguish the type of block? If the block deepens and the TOF response is lost, how do you proceed?</p></div>
<ol class="iskelet">
<li>Interpreting a single twitch requires its baseline height, and both types of block reduce twitch height. [[K3 s. 184]]</li>
<li>In partial depolarising block, the four responses are equally reduced and the T4/T1 ratio stays at 1. [[K3 s. 184]] [[K3 s. 186]] The tetanic response does not fade, and no post-tetanic potentiation is seen. [[K3 s. 185]]</li>
<li>In partial non-depolarising block, fade is seen in the TOF and tetanic responses. [[K3 s. 184–186]] Blockade of presynaptic feedback limits ACh mobilisation. [[K3 s. 185]]</li>
<li>The TOF count assesses deep non-depolarising block, and at 95% receptor occupancy only T1 remains. [[K3 s. 186]]</li>
<li>If there is no TOF response, count the responses obtained at 1 Hz 3 seconds after tetanus. [[K3 s. 185]] Fewer twitches indicate a deeper block, and tetanus can affect subsequent measurements for up to 6 minutes. [[K3 s. 185]]</li></ol>
<p class="note"><b>Draw.</b> Draw the TOF, tetanus and post-tetanic TOF responses side by side for a control and two partial blocks. [[K3 s. 184–185]]</p>
<p><b>Possible follow-up questions</b> Why does the first twitch begin to decrease only later as the block deepens? How are the stimuli grouped in DBS? Which groups of ACh does AChE bind?</p></section>
<section class="wrap blk ders-sec" id="a12a-ozet"><h2>Summary</h2><ul class="ozet">
<li>Ca²⁺ entry at the nerve terminal triggers emptying of the ACh-filled vesicles. [[K3 s. 182]]</li>
<li>When the threshold is exceeded at the end plate, voltage-gated Na⁺ channels open and the impulse spreads over the muscle surface. [[K3 s. 183]]</li>
<li>A single twitch becomes smaller in both depolarising and non-depolarising block. [[K3 s. 184]]</li>
<li>In partial non-depolarising block, T4 is smaller than T1. [[K3 s. 186]]</li>
<li>If there is no response to single-twitch or TOF stimulation, the post-tetanic count helps to assess deep block. [[K3 s. 185]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="12a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/11b">← 11b · Individual local anaesthetics</a><a href="#/dersler/farmakoloji/12b">Next: 12b · Depolarising muscle relaxants →</a></nav>
</section>`
};
