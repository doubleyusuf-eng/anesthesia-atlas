VERI.sorular = VERI.sorular || {};
VERI.sorular['far05-1'] = {
  no: 1, kok: 'Structural isomerism, tautomerism and geometric isomerism', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 46–47]]',
  onermeler: [
    { t: 'In structural isomers, the atoms are connected in the same order.', d: false, n: 'They share a molecular formula but differ in how their atoms are connected. [[K3 s. 46]]' },
    { t: 'At physiological pH, midazolam forms a non-ionised seven-membered ring.', d: true, n: 'This structure, formed at pH 7.4, is lipid soluble. [[K3 s. 46]]' },
    { t: 'Methoxamine acts mainly through β-adrenoceptors.', d: false, n: 'The effect of methoxamine is mediated mainly by α-adrenoceptors. [[K3 s. 46]]' },
    { t: 'In the trans arrangement, the compared groups lie on the same side of the plane.', d: false, n: 'Groups on the same side are cis. Groups on opposite sides are trans. [[K3 s. 47]]' },
    { t: 'The trans-trans isomer makes up the largest share of mivacurium.', d: true, n: 'The trans-trans share is 58%, the cis-trans share 36% and the cis-cis share 6%. [[K3 s. 47]]' }
  ]
};
VERI.sorular['far05-2'] = {
  no: 2, kok: 'Chiral centres and enantiomers', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 48–49]]',
  onermeler: [
    { t: 'A quaternary nitrogen carrying four different groups can be a chiral centre.', d: true, n: 'The bonds to the four groups point towards the corners of a tetrahedron. [[K3 s. 48]]' },
    { t: 'The symbol S indicates that the plane of polarisation rotates to the left.', d: false, n: 'S denotes absolute configuration. The plane of polarisation may rotate in either direction. [[K3 s. 48]]' },
    { t: 'An enantiomer pair consists of two mirror images that cannot be superimposed.', d: true, n: 'The members of the pair are non-superimposable mirror images of each other. [[K3 s. 48]]' },
    { t: 'The potencies of the etomidate enantiomers differ markedly.', d: true, n: 'The book gives isoflurane as an example of enantiomers with similar potencies and etomidate as an example of enantiomers with markedly different potencies. [[K3 s. 49]]' },
    { t: 'All four chiral centres of atracurium are carbons.', d: false, n: 'Two are carbons and two are quaternary nitrogens. [[K3 s. 49]]' }
  ]
};
VERI.sorular['far05-3'] = {
  no: 3, kok: 'Isomers in drug preparations', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 49–50]]',
  onermeler: [
    { t: 'Propofol is an example of a racemic mixture.', d: false, n: 'Propofol has no chiral centre and no structure giving rise to geometric isomerism. [[K3 s. 49]]' },
    { t: 'In a racemic mixture, the two enantiomers are present in equal amounts.', d: true, n: 'A racemic mixture contains equal amounts of the two enantiomers. [[K3 s. 50]]' },
    { t: 'Racemisation may occur during purification.', d: true, n: 'The presence of both isomers in the atropine preparation is an example. [[K3 s. 50]]' },
    { t: 'Levobupivacaine is S-bupivacaine.', d: true, n: 'The enantiomerically pure preparation contains the S form of bupivacaine. [[K3 s. 50]]' },
    { t: 'In mixtures of multiple isomers, the proportions of the components depend on the synthesis process.', d: true, n: 'The synthesis determines the relative shares of the isomers present in the preparation. [[K3 s. 50]]' }
  ]
};

const A05_NAV = [['yapi','Structure and pH'],['geometri','Cis and trans'],['kiralite','R and S'],['preparat','Preparations'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];

SAYFALAR['dersler/farmakoloji/05'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 1 · Chapter 5', baslik: 'Isomerism',
  lede: 'The same molecular formula can correspond to different arrangements of atoms and, at times, to very different drug effects. [[K3 s. 46]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A05_NAV.map(([id,ad],i) => `<button type="button" data-scroll="a05-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a05-yapi">
  <h2>Structural isomerism and tautomerism</h2>
  <p class="intro">Isomers have the same molecular formula. [[K3 s. 46]] In structural isomers the order in which the atoms are bonded differs, whereas in stereoisomers the bonds are preserved and the three-dimensional arrangement changes. [[K3 s. 46]]</p>
  <div class="viz"><div class="viz-head"><h3>Midazolam as pH changes</h3></div><div data-viz="a05_ph"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. [[K3 s. 46]]</p></div>
  <p><b>Tautomerism</b> is the dynamic interconversion between two forms of the same molecule. [[K3 s. 46]] It is often triggered by a change in the physical environment. [[K3 s. 46]] In midazolam, ring formation increases lipid solubility, facilitates passage across the blood-brain barrier and speeds arrival at the site of action in the central nervous system. [[K3 s. 46]] Morphine and thiopental, in turn, show keto-enol interconversion. [[K3 s. 46]]</p>
  <p>Depending on the degree of structural similarity, the effects of two isomers may be the same or very different. [[K3 s. 46]]</p>
  <div class="tbl-wrap"><table class="tbl a05-tablo"><thead><tr><th>Structural isomer pair</th><th>Pharmacological comparison</th></tr></thead><tbody>
    <tr><td>Isoflurane and enflurane<br>C₃H₂ClF₅O [[K3 s. 47]]</td><td>Both are volatile anaesthetics. [[K3 s. 46]]</td></tr>
    <tr><td>Prednisolone and aldosterone</td><td>Prednisolone has both glucocorticoid and mineralocorticoid activity. [[K3 s. 46]] In aldosterone, the mineralocorticoid effect predominates. [[K3 s. 46]]</td></tr>
    <tr><td>Isoprenaline and methoxamine</td><td>Their cardiovascular effects differ. [[K3 s. 46]] Isoprenaline acts through β-adrenoceptors, methoxamine mainly through α-adrenoceptors. [[K3 s. 46]]</td></tr>
    <tr><td>Dihydrocodeine and dobutamine<br>C₁₈H₂₃NO₃ [[K3 s. 47]]</td><td>Despite the shared formula, their pharmacological effects differ markedly. [[K3 s. 46]]</td></tr>
  </tbody></table></div>
</section>
<section class="wrap blk ders-sec" id="a05-geometri">
  <h2>Geometric isomerism</h2>
  <p class="intro">Stereoisomerism may be geometric or optical. [[K3 s. 46]] In geometric isomerism, a double bond or a ring restricts the free rotation of the attached groups. [[K3 s. 47]]</p>
  <div class="viz"><div class="viz-head"><h3>Identify the arrangement of each ring in mivacurium</h3></div><div data-viz="a05_halka"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic oblique view. A and B mark the two groups compared in each ring. [[K3 s. 47]]</p></div>
  <p>The two atoms carrying the different groups are often carbons. [[K3 s. 47]] If the groups lie on the same side of the plane defined by the double bond or ring, the arrangement is <b>cis</b>; if they lie on opposite sides, it is <b>trans</b>. [[K3 s. 47]]</p>
  <p>In bis-benzylisoquinolinium muscle relaxants such as mivacurium, an ester-containing carbon chain links two identical heterocyclic groups. [[K3 s. 47]] Because each group contains one planar ring, the arrangement of each ring is indicated by a separate prefix. [[K3 s. 47]] In the figure, read the first prefix from the left-hand ring and the second from the right-hand ring. In mivacurium, trans-trans accounts for 58%, cis-trans for 36% and cis-cis for 6%. [[K3 s. 47]] Cisatracurium is an example of the cis-cis arrangement. [[K3 s. 47]]</p>
</section>
<section class="wrap blk ders-sec" id="a05-kiralite">
  <h2>Optical isomerism and chiral centres</h2>
  <p class="intro">When four different chemical groups are attached to a carbon or a quaternary nitrogen, the bonds point towards the corners of a tetrahedron. [[K3 s. 48]] The two arrangements of this chiral centre are non-superimposable mirror images. [[K3 s. 48]]</p>
  <div class="viz"><div class="viz-head"><h3>Tell R from S by following the atomic numbers</h3></div><div data-viz="a05_yon"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. The group with the lowest atomic number points away from the observer. [[K3 s. 48]]</p></div>
  <p>In the figure, first place the group with the lowest atomic number at the back. [[K3 s. 48]] If, following the remaining three atoms from highest to lowest, you move clockwise, you are looking at the R form; if you move anticlockwise, it is the S form. [[K3 s. 48]]</p>
  <p>For a single chiral centre, <b>R (rectus)</b> and <b>S (sinister)</b> define the absolute spatial arrangement. [[K3 s. 48]] These two forms are enantiomers of each other. [[K3 s. 48]] The older terms dextro (d, +) and laevo (l, −) indicate rotation of the plane of polarisation to the right and left, respectively. [[K3 s. 48]] The S form may rotate the plane of polarisation in either direction. [[K3 s. 48]]</p>
  <ul>
    <li><b>Drugs with a single centre.</b> Warfarin, ketamine, etomidate, isoflurane and halothane have R and S forms. [[K3 s. 48]] Bupivacaine and ropivacaine also belong to this group. [[K3 s. 49]]</li>
    <li><b>Effect.</b> The three-dimensional arrangement generally determines pharmacodynamics at the molecular level. [[K3 s. 48]] For receptor-mediated effects, the activity of the enantiomers may differ markedly. [[K3 s. 48]] If the effect depends on a physicochemical property, similar activity is expected. [[K3 s. 48]]</li>
    <li><b>Potency.</b> The potency of the two enantiomers is similar for isoflurane and very different for etomidate. [[K3 s. 49]]</li>
  </ul>
  <h3>More than one chiral centre</h3>
  <p>With more than one chiral centre, not all stereoisomers are mirror images of each other; the book uses the term diastereoisomer for these. [[K3 s. 49]] Two carbons and two quaternary nitrogens of atracurium are chiral centres. [[K3 s. 49]] For these four centres there are theoretically 16 arrangements, but because of internal symmetry only 10 distinct structures occur. [[K3 s. 49]]</p>
  <div class="note plain"><b>Atlas note.</b> The book gives the upper limit as n². The correct figure is at most 2ⁿ stereoisomers for n independent chiral centres.</div>
  <div class="note plain"><b>Atlas note.</b> The book collectively calls multi-centre isomers diastereoisomers. Strictly, within this set, pairs that are mirror images are enantiomers, and pairs of stereoisomers that are not mirror images of each other are diastereoisomers.</div>
</section>
<section class="wrap blk ders-sec" id="a05-preparat">
  <h2>Which isomers are present in the preparation?</h2>
  <p class="intro">Many anaesthetic drugs are supplied as isomer mixtures. [[K3 s. 50]] Sevoflurane, propofol and dopamine, however, have neither a chiral centre nor a structure giving rise to geometric isomerism. [[K3 s. 49]]</p>
  <div class="viz"><div class="viz-head"><h3>Choose the bupivacaine preparation</h3></div><div data-viz="a05_karisim"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic composition. The symbols represent the chiral centre of each enantiomer. [[K3 s. 50]]</p></div>
  <p>In nature, because of enzyme selectivity, chiral molecules are generally found as a single isomer (for example D-glucose). [[K3 s. 50]] For medical use, purification often leads to racemisation, which is why the atropine preparation contains both isomers. [[K3 s. 50]]</p>
  <div class="tbl-wrap"><table class="tbl a05-tablo"><thead><tr><th>Preparation</th><th>Composition and examples</th></tr></thead><tbody>
    <tr><td>Racemic mixture</td><td>The two enantiomers of a drug with a single chiral centre are present in equal amounts. [[K3 s. 50]] Examples include isoflurane, warfarin, bupivacaine, ketamine and adrenaline. [[K3 s. 50]]</td></tr>
    <tr><td>Enantiomerically pure preparation</td><td>Producing only the most active or least toxic isomer may offer a clinical advantage. [[K3 s. 50]] Examples are R-etomidate, S-bupivacaine (levobupivacaine), S-ropivacaine, S-ketamine, S-ketoprofen (dexketoprofen), S-medetomidine (dexmedetomidine) and R-noradrenaline. [[K3 s. 50]]</td></tr>
    <tr><td>Multiple-isomer mixture</td><td>All or some of the possible geometric and optical isomers of complex carbon structures may be present in the preparation. [[K3 s. 50]] The synthesis process determines their proportions. [[K3 s. 50]] The book's list includes vecuronium, pancuronium, atracurium, ephedrine, morphine, fentanyl and remifentanil. [[K3 s. 50]]</td></tr>
  </tbody></table></div>
  <div class="note plain"><b>Atlas note.</b> The book gives fentanyl and remifentanil as examples of multiple-isomer mixtures. In fact, neither parent compound has a stereocentre in its standard structure that would give rise to such isomers.</div>
  <p>Even when the proportions in the mixture are equal, the pharmacodynamic and pharmacokinetic contributions of the isomers may differ greatly. [[K3 s. 50]] A single isomer may be responsible for a side effect or toxicity. [[K3 s. 50]]</p>
</section>
<section class="wrap blk ders-sec" id="a05-p1">
  <h2>Part I · MTF</h2><p>Mark each statement as true or false.</p>
  <div class="viz"><div data-viz="mtf" data-q="far05-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far05-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far05-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a05-p2">
  <h2>Part II · SOE 2 · Pharmacology</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p>How would you classify isomers by atom connectivity and spatial arrangement? Explain using the mivacurium and bupivacaine preparations.</p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>Start from the shared molecular formula. Structural isomers differ in atom connectivity. Stereoisomers have the same connectivity. [[K3 s. 46]]</li>
    <li>In geometric isomerism, restricted rotation holds the groups on the same or opposite sides. [[K3 s. 47]]</li>
    <li>For the two rings of mivacurium, give the proportions: trans-trans 58%, cis-trans 36% and cis-cis 6%. [[K3 s. 47]]</li>
    <li>In optical isomerism, a single chiral centre gives the R and S forms, which are mirror images of each other. [[K3 s. 48]]</li>
    <li>In racemic bupivacaine the two enantiomers are present in equal shares, whereas levobupivacaine contains only the S form. [[K3 s. 50]] An equal share does not mean an equal effect. [[K3 s. 50]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Draw.</b> Branch from the shared formula into structural isomers and stereoisomers. [[K3 s. 46]] On the stereoisomer branch, show the side view of the mivacurium rings and the R/S pair of bupivacaine. [[K3 s. 47–49]] Below the bupivacaine drawing, separate the racemic and pure S preparations. [[K3 s. 50]]</div>
  <div class="note plain"><b>Possible follow-up questions.</b> Does the symbol S indicate the direction of optical rotation? [[K3 s. 48]] Why does atracurium have only 10 distinct structures? [[K3 s. 49]] How does pH affect arrival of midazolam at its site of action? [[K3 s. 46]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a05-ozet">
  <h2>Summary</h2><ul class="ozet">
    <li>Differences in atom connectivity distinguish structural isomers. When connectivity is the same, differences in spatial arrangement distinguish stereoisomers. [[K3 s. 46]]</li>
    <li>At pH 7.4, midazolam switches to a ring form that is lipid soluble. [[K3 s. 46]]</li>
    <li>For cis and trans, look at which side of the plane the groups lie on. [[K3 s. 47]]</li>
    <li>R/S indicates the absolute configuration, whereas (+)/(−) indicates the direction in which polarised light is rotated. [[K3 s. 48]]</li>
    <li>Internal symmetry can reduce the number of distinct stereoisomers. [[K3 s. 49]]</li>
    <li>In a racemic mixture the two enantiomers are present in equal shares; in a pure preparation only the chosen isomer is present. [[K3 s. 50]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="05"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/04">← 4 · Drug interactions</a><a href="#/dersler/farmakoloji/06a">Next: 06a · Mathematical concepts →</a></nav>
</section>`
};
