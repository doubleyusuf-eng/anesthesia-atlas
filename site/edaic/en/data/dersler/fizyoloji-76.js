/* Fizyoloji Bölüm 76 · Plazma bileşenleri (K1 İngilizce baskı s. 371–372).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz76-1'] = {
  no: 1, kok: 'For blood components and the classification of plasma proteins:', kagit: 'Paper A · physiology, Chapter 76', kaynak: '[[K1 s. 371]]',
  onermeler: [
    { t: 'Plasma makes up about 45% of blood.', d: false, n: 'False. Plasma is about 55%; the cellular components (erythrocytes, leucocytes, platelets) are about 45%. [[K1 s. 371]]' },
    { t: 'Albumin makes up about 60% of plasma proteins.', d: true, n: 'True. Globulins are about 35% and fibrinogen about 4%. [[K1 s. 371]]' },
    { t: 'All plasma proteins, including γ-globulin, are synthesised in the liver.', d: false, n: 'False. The main exception is γ-globulin; immunoglobulin, the most important γ-globulin, is made by plasma cells. [[K1 s. 371]]' },
    { t: 'Fibrinogen is about 4% of total plasma protein.', d: true, n: 'True. It is the third group of the traditional classification. [[K1 s. 371]]' },
    { t: 'Transferrin carries copper and ceruloplasmin carries iron.', d: false, n: 'False. It is the reverse: transferrin carries iron and ceruloplasmin carries copper. [[K1 s. 371]]' },
  ],
};
VERI.sorular['fiz76-2'] = {
  no: 2, kok: 'For the functions of plasma proteins and the oncotic effect of albumin:', kagit: 'Paper A · physiology, Chapter 76', kaynak: '[[K1 s. 371]]',
  onermeler: [
    { t: 'α1-acid glycoprotein mainly carries acidic drugs.', d: false, n: 'False. α1-acid glycoprotein carries basic and neutrally charged drugs; the carrier of acidic drugs (warfarin, NSAIDs) is albumin. [[K1 s. 371–372]]' },
    { t: 'Protein C and antithrombin III belong to the coagulation and anticoagulation group in the functional classification.', d: true, n: 'True. Fibrinogen is in this group too. [[K1 s. 371]]' },
    { t: 'Albumin is responsible for about 80% of intravascular oncotic pressure.', d: true, n: 'True. However, peripheral oedema is determined mainly by the oncotic gradient between the intravascular space and the interstitium. [[K1 s. 371]]' },
    { t: 'Two patients with the same serum albumin have the same degree of peripheral oedema.', d: false, n: 'False. A patient with leaky capillaries (severe sepsis) develops marked oedema, whereas a malnourished elderly patient with intact capillaries develops very little. [[K1 s. 371]]' },
    { t: 'At 67 kDa, albumin is normally too large to pass through capillary fenestrations.', d: true, n: 'True. When the capillary leaks, this barrier is lost and the oncotic gradient is disrupted. [[K1 s. 371]]' },
  ],
};
VERI.sorular['fiz76-3'] = {
  no: 3, kok: 'For albumin’s transport function and its effects on acid–base balance and calcium:', kagit: 'Paper A · physiology, Chapter 76', kaynak: '[[K1 s. 372]]',
  onermeler: [
    { t: 'Albumin carries unconjugated bilirubin.', d: true, n: 'True. Bile salts, electrolytes and free fatty acids are also carried by albumin. [[K1 s. 372]]' },
    { t: 'Giving an NSAID to a patient taking warfarin shortens the prothrombin time and lowers the INR.', d: false, n: 'False. The NSAID displaces warfarin from their shared binding site on albumin; free warfarin rises, the PT is prolonged and the INR increases. [[K1 s. 372]]' },
    { t: 'The anion gap increases in hypoalbuminaemia.', d: false, n: 'False. Albumin accounts for most of the unmeasured anions; in hypoalbuminaemia the anion gap decreases. [[K1 s. 372]]' },
    { t: 'Hypoalbuminaemia causes a mild metabolic alkalosis.', d: true, n: 'True. This is why the Stewart approach takes albumin concentration into account (Chapter 70). [[K1 s. 372]]' },
    { t: 'With its negative charge, albumin binds Ca²⁺ and thereby increases free Ca²⁺.', d: false, n: 'False. Bound Ca²⁺ is not free: albumin reduces the amount of free Ca²⁺. [[K1 s. 372]]' },
  ],
};

const D76_NAV = [
  ['d76-kan', 'Blood components'], ['d76-sinif', 'Plasma proteins'], ['d76-onkotik', 'Albumin and oedema'],
  ['d76-tasima', 'Albumin and drugs'], ['d76-yuk', 'Charge of albumin'],
  ['d76-p1', 'Part I'], ['d76-p2', 'Part II'], ['d76-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/76'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 7 · Chapter 76', baslik: 'Plasma constituents',
  lede: 'Plasma is not merely a fluid that carries cells: its proteins keep fluid in the vessels, carry drugs, and influence coagulation and acid–base balance. Albumin does most of this work. [[K1 s. 371–372]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D76_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d76-kan">
  <h2>Blood components</h2>
  <p class="intro">Plasma accounts for about 55% of blood and cells for 45%. [[K1 s. 371]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Blood in a centrifuge tube</h3></div>
    <div data-viz="f76_kan"></div>
    <p class="viz-cap" aria-live="polite"><b>Whole blood.</b> The cells are scattered throughout the plasma. Start the centrifuge. [[K1 s. 371]]</p>
    <p class="viz-foot">Schematic tube; the layers are in a 55% / 45% ratio. The thin leucocyte–platelet layer is included in the cellular 45%.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Plasma contains water, electrolytes, dissolved gases (O₂, CO₂), plasma proteins and other dissolved substances (hormones, glucose, amino acids, clotting proteins, lactic acid, urea). The cellular part consists of erythrocytes, leucocytes and platelets. [[K1 s. 371]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d76-sinif">
  <h2>Classification of plasma proteins</h2>
  <p class="intro">Plasma contains more than 500 proteins; these are classified traditionally into three groups or by function. [[K1 s. 371]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Two classifications, the same proteins</h3></div>
    <div data-viz="f76_sinif"></div>
    <p class="viz-cap" aria-live="polite"><b>Traditional classification.</b> Albumin 60%, globulins 35% (α, β, γ), fibrinogen 4%. All except γ-globulin are made in the liver. Tap a slice or switch to the functional classification. [[K1 s. 371]]</p>
    <p class="viz-foot">Percentages are from the book; they add up to 99%, and the remaining slice is not named.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Total plasma protein is 60–85 g/L. The most important γ-globulin is immunoglobulin (Ig), and it is made by plasma cells, not by the liver. [[K1 s. 371]]</p>
    <p>By function there are six groups: <b>carriers</b> (transferrin carries iron, ceruloplasmin copper, lipoproteins lipids, thyroxine-binding globulin thyroxine, α1-acid glycoprotein basic and neutral drugs), <b>enzyme inhibitors</b> (the protease inhibitor α1-antitrypsin), <b>coagulation and anticoagulation</b> (fibrinogen, protein C, antithrombin III), <b>endocrine</b> (ADH, angiotensin II), <b>immunological</b> (IgG, IgM) and <b>mixed function</b> (albumin: transport and oncotic pressure). [[K1 s. 371]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Atlas note.</b> The book's "60–85 g/dL" and "albumin 20 g/dL" are unit errors: the correct values are 60–85 g/L and 20 g/L (normal albumin is about 35–50 g/L). ADH and angiotensin II are small peptides; the liver produces angiotensinogen, the plasma protein precursor of angiotensin II.</div>
</section>

<section class="wrap blk ders-sec" id="d76-onkotik">
  <h2>Albumin, oncotic pressure and oedema</h2>
  <p class="intro">Albumin accounts for about 80% of intravascular oncotic pressure. The oncotic gradient between the intravascular space and the interstitium is more important than the albumin level in determining oedema. [[K1 s. 371]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Same albumin level, different capillaries</h3></div>
    <div data-viz="f76_odem"></div>
    <p class="viz-cap" aria-live="polite"><b>Malnourished elderly patient.</b> Albumin 20 g/L, capillary intact: albumin stays in the vessel, the gradient is preserved, and there is very little oedema. Switch to sepsis. [[K1 s. 371]]</p>
    <p class="viz-foot">Schematic capillary; molecule numbers and degree of oedema are qualitative. For the physiology of oedema see Chapter 36.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Albumin, at 67 kDa, normally cannot pass through capillary fenestrations. When the capillary leaks, this barrier is lost: two patients with the same serum albumin can have very different degrees of oedema. [[K1 s. 371]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d76-tasima">
  <h2>Transport by albumin and drug interactions</h2>
  <p class="intro">The organic and inorganic binding sites of albumin carry both endogenous substances and drugs; drugs competing for a shared site raise each other's free fraction. [[K1 s. 372]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>When an NSAID is added to warfarin</h3></div>
    <div data-viz="f76_ilac"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Equilibrium.</b> Most warfarin is bound to albumin; only the free fraction produces the effect. Press the forward button. [[K1 s. 372]]</p>
    <p class="viz-foot">Schematic; molecule numbers and indicator lengths are representative. The bars show the direction of change; the bound drug fraction, the duration or the INR value are not calculated.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Albumin carries unconjugated bilirubin, bile salts, electrolytes and free fatty acids; among drugs it carries warfarin, digoxin, NSAIDs and thiopentone. Most of these drugs compete for the same site; when the free fraction rises, toxic effects can result. [[K1 s. 372]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d76-yuk">
  <h2>The negative charge of albumin: acid–base, Ca²⁺ and free radicals</h2>
  <p class="intro">Albumin is negatively charged; this charge affects the anion gap, acid–base balance and free Ca²⁺. [[K1 s. 372]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>What changes when albumin falls?</h3></div>
    <div data-viz="f76_yuk"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal albumin.</b> Albumin accounts for a large proportion of unmeasured anions. Some Ca²⁺ is bound to it. Reduce the albumin. [[K1 s. 372]]</p>
    <p class="viz-foot">The model is qualitative; the ion columns are a schematic display that preserves charge balance, and changes in Cl⁻ and HCO₃⁻ are not calculated. In the Ca²⁺ panel only the bound fraction changes; the free Ca²⁺ level is not predicted. The book gives no figures for anion gap, pH or Ca²⁺.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Albumin contributes substantially to the anion gap (the unmeasured anions in plasma); in hypoalbuminaemia the gap narrows. Hypoalbuminaemia also causes a mild metabolic alkalosis; this is why the Stewart method takes albumin into account (Chapter 70). Because of its negative charge, albumin also binds Ca²⁺ ions and lowers free Ca²⁺. In addition, the sulphydryl groups on albumin scavenge free radicals. [[K1 s. 372]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d76-p1">
  <h2>In Part I</h2>
  <p class="intro">Topics tested in MTF questions: plasma/cell ratio, protein percentages, non-hepatic synthesis (Ig), carrier proteins, the 80% oncotic contribution, leaky capillaries, drugs carried by albumin, the warfarin–NSAID interaction, anion gap, alkalosis and Ca²⁺. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz76-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz76-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz76-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d76-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Classify the plasma proteins and describe the functions of albumin. Why does a septic patient with an albumin of 20 g/L have generalised oedema, and what happens if this patient is taking warfarin and you give them an NSAID for pain?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Blood.</b> Plasma 55% (water, electrolytes, gases, protein, other solutes), cells 45%. [[K1 s. 371]]</li>
    <li><b>Traditional classification.</b> More than 500 proteins, total 60–85 g/L; albumin 60%, globulins 35% (α, β, γ), fibrinogen 4%. The liver makes most of them; plasma cells make Ig. [[K1 s. 371]]</li>
    <li><b>Functional classification.</b> Transport, enzyme inhibition, coagulation–anticoagulation, endocrine, immunological, mixed; give one example of each. [[K1 s. 371]]</li>
    <li><b>Oncotic pressure.</b> Albumin 80%; 67 kDa, does not pass through fenestrations. In sepsis the capillary leaks and the gradient collapses: with the same albumin, far more oedema than in a patient with intact capillaries. [[K1 s. 371]]</li>
    <li><b>Transport.</b> Bilirubin, bile salts, electrolytes, free fatty acids; warfarin, digoxin, NSAIDs, thiopentone. The NSAID displaces warfarin: free warfarin ↑, PT/INR ↑, risk of bleeding. [[K1 s. 372]]</li>
    <li><b>Charge and other functions.</b> In hypoalbuminaemia anion gap ↓, mild metabolic alkalosis (Stewart); albumin binds Ca²⁺; its sulphydryl groups scavenge free radicals. [[K1 s. 372]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide suggests starting the answer with a diagram [[S6 s. 11]]. Draw a capillary: albumin circles inside, fenestrations in its wall. On the left an intact wall (albumin inside, no oedema), on the right widened gaps (albumin outside, oedema). Underneath add a bar of albumin 60% / globulin 35% / fibrinogen 4%. [[K1 s. 371]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Which protein is not made by the liver? Which protein carries basic drugs? Why does albumin stay in the vessel? How does hypoalbuminaemia affect the anion gap? Why is albumin included in the Stewart method? All the answers are in the sections above. [[K1 s. 371–372]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d76-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Blood: 55% plasma, 45% cells (erythrocytes, leucocytes, platelets). [[K1 s. 371]]</li>
    <li>Plasma protein 60–85 g/L; albumin 60%, globulins 35%, fibrinogen 4%; the liver makes all except γ-globulin (Ig). [[K1 s. 371]]</li>
    <li>Functional groups: carrier, enzyme inhibitor, coagulation–anticoagulation, endocrine, immunological, mixed (albumin). [[K1 s. 371]]</li>
    <li>Albumin provides 80% of oncotic pressure; oedema is determined by capillary integrity and the oncotic gradient. [[K1 s. 371]]</li>
    <li>Drugs bound to albumin compete: adding an NSAID to warfarin raises the INR. [[K1 s. 372]]</li>
    <li>Hypoalbuminaemia narrows the anion gap and causes a mild metabolic alkalosis; albumin binds Ca²⁺ and scavenges free radicals. [[K1 s. 372]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="76"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/ek75">← Supplementary lesson · Transplant immunology and the effect of anaesthesia on immune function</a>
    <a href="#/dersler/fizyoloji/77">Next: Chapter 77 · Metabolism →</a>
  </nav>
</section>`,
};
