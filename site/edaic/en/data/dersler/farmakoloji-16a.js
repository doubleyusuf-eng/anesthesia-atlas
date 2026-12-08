VERI.sorular = VERI.sorular || {};
VERI.sorular['far16a-1'] = {
  no: 1, kok: 'Sodium nitroprusside and its metabolites', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 257–259]]',
  onermeler: [
    { t: 'SNP maintains cardiac output through a direct positive inotropic effect.', d: false, n: 'Output is maintained by reflex tachycardia. [[K3 s. 257]] SNP does not directly affect contractility. [[K3 s. 257]]' },
    { t: 'In cyanide toxicity, mixed venous oxygen saturation may rise.', d: true, n: 'Cyanide binding to cytochrome oxidase impairs tissue oxygen utilisation. [[K3 s. 258]]' },
    { t: 'Most thiocyanate is converted back to cyanide in erythrocytes.', d: false, n: 'Thiocyanate can be converted back to cyanide in erythrocytes, but most SCN is excreted in the urine. [[K3 s. 258]]' },
    { t: 'Dicobalt edetate chelates cyanide ions.', d: true, n: 'The target of dicobalt edetate is the CN⁻ ion. [[K3 s. 258]]' },
    { t: 'The main action of sodium thiosulphate is to form methaemoglobin.', d: false, n: 'Thiosulphate supplies a sulphydryl group for thiocyanate production. [[K3 s. 259]]' },
  ],
};
VERI.sorular['far16a-2'] = {
  no: 2, kok: 'Glyceryl trinitrate and the isosorbide nitrates', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 259–261]]',
  onermeler: [
    { t: 'GTN predominantly dilates the venous capacitance vessels.', d: true, n: 'The venous effect predominates and preload falls. [[K3 s. 259]]' },
    { t: 'Polyvinyl chloride sets are preferred for GTN infusion.', d: false, n: 'Because polyvinyl chloride absorbs GTN, polyethylene sets are preferred. [[K3 s. 259]]' },
    { t: 'The effect of sublingual GTN lasts 30–60 minutes.', d: true, n: 'The effect begins within 3 minutes and lasts 30–60 minutes. [[K3 s. 260]]' },
    { t: 'Isosorbide dinitrate escapes hepatic first-pass metabolism.', d: false, n: 'ISDN is converted to two mononitrates by extensive first-pass metabolism. [[K3 s. 260]]' },
    { t: 'The oral bioavailability of isosorbide 5-mononitrate is 100%.', d: true, n: 'ISMN does not undergo hepatic first-pass metabolism. [[K3 s. 261]]' },
  ],
};
VERI.sorular['far16a-3'] = {
  no: 3, kok: 'Effects and elimination of nicorandil', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 261–262]]',
  onermeler: [
    { t: 'Nicorandil closes ATP-sensitive potassium channels in arterioles.', d: false, n: 'Nicorandil opens these channels in both the arterioles and the heart. [[K3 s. 261]]' },
    { t: 'The nitrate group of nicorandil increases cGMP in venous smooth muscle.', d: true, n: 'The nitrate group stimulates guanylate cyclase and produces venous relaxation. [[K3 s. 261]]' },
    { t: 'Long-term nicorandil administration is not associated with tolerance.', d: true, n: 'Unlike long-term nitrate therapy, long-term nicorandil therapy is not associated with tolerance. [[K3 s. 261]]' },
    { t: 'The elimination half-life of nicorandil is 1 hour.', d: true, n: 'Although the half-life is 1 hour, the effect may last up to 12 hours. [[K3 s. 262]]' },
    { t: 'In renal impairment, the duration of action of nicorandil is not prolonged.', d: true, n: 'Renal impairment does not prolong the duration of action or the half-life. [[K3 s. 262]]' },
  ],
};

const A16A_NAV = [['damar', 'Vascular response'], ['siyanur', 'SNP metabolism'], ['nitrat', 'Nitrates'], ['kanal', 'Nicorandil'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary']];
SAYFALAR['dersler/farmakoloji/16a'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 3 · Chapter 16 · Lesson 16a',
  baslik: 'Nitrovasodilators and potassium channel activators',
  lede: 'Sodium nitroprusside dilates both arteries and veins, whereas the effect of glyceryl trinitrate predominates in veins. [[K3 s. 257]] [[K3 s. 259]] Nicorandil adds potassium channel activation to the action of its nitrate group. [[K3 s. 261]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A16A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a16a-${id}"><span>${i + 1}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a16a-damar">
  <h2>Sodium nitroprusside and the vascular response</h2>
  <p class="intro">Sodium nitroprusside (SNP) is an inorganic complex and a prodrug. [[K3 s. 257]] Glyceryl trinitrate (GTN) is an organic nitrate. [[K3 s. 259]]</p>
  <div class="viz"><div class="viz-head"><h3>The same cellular pathway, different vascular responses</h3></div><div data-viz="a16a_damar"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The dashed line shows the baseline lumen boundary. Diameter changes are drawn qualitatively. [[K3 s. 257]] [[K3 s. 259]]</p></div>
  <p>With SNP, combined dilatation of arteries and veins reduces both afterload and preload in heart failure. [[K3 s. 257]]</p>
  <ul class="ozet">
    <li><b>Cardiac output.</b> Reflex tachycardia maintains output, but in heart failure the reduction in loading raises output without an increase in heart rate. [[K3 s. 257]]</li>
    <li><b>Myocardium.</b> Ventricular wall tension and oxygen consumption fall; contractility is not directly affected. [[K3 s. 257]] In some patients tachyphylaxis develops by an unclear mechanism. [[K3 s. 257]]</li>
    <li><b>Lung.</b> Inhibition of hypoxic pulmonary vasoconstriction may increase shunt, and supplemental oxygen may help. [[K3 s. 257]]</li>
    <li><b>Brain.</b> Cerebral vasodilatation and increased blood flow raise intracranial pressure. [[K3 s. 257]] During infusion, autoregulation is preserved even well below the normal pressure range. [[K3 s. 257]]</li>
    <li><b>Administration.</b> There is no oral absorption. [[K3 s. 257]] A 0.005–0.02% (50–200 μg/mL) intravenous infusion is generally used, and a dose of 0.5–6 μg.kg−1.min−1 is titrated to effect. [[K3 s. 257]]</li>
  </ul>
</section>
<section class="wrap blk ders-sec" id="a16a-siyanur">
  <h2>SNP metabolism and toxicity</h2>
  <p class="intro">SNP has a short half-life, and its effect lasts less than 10 minutes. [[K3 s. 257]] Thiocyanate is also toxic, but the main danger is free cyanide. [[K3 s. 258]]</p>
  <div class="viz"><div class="viz-head"><h3>Fate of cyanide formed in the erythrocyte</h3></div><div data-viz="a16a_siyanur"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative metabolic pathways. [[K3 s. 257–258]]</p></div>
  <p>Most of the SCN produced by the rhodanase pathway is excreted in the urine, whereas thiocyanate oxidase in the erythrocyte can convert SCN back to CN⁻. [[K3 s. 258]] The elimination half-life of SCN is 2 days and may rise to 7 days in renal impairment. [[K3 s. 258]]</p>
  <h3>Approach to cyanide toxicity</h3>
  <p>The SNP infusion is stopped and oxygen delivery to the tissues is optimised. [[K3 s. 258]]</p>
  <ul class="ozet">
    <li><b>Dicobalt edetate</b> chelates CN⁻ ions. [[K3 s. 258]]</li>
    <li><b>Sodium thiosulphate</b> supplies additional sulphydryl groups, facilitating conversion of CN⁻ to SCN, and is sometimes used prophylactically. [[K3 s. 259]]</li>
    <li><b>Sodium nitrite or amyl nitrite</b> converts oxyhaemoglobin to methaemoglobin. [[K3 s. 259]] The affinity of methaemoglobin for CN⁻ is higher than that of cytochrome oxidase. [[K3 s. 259]]</li>
  </ul>
  <p>Vitamin B₁₂ is required for cyanocobalamin formation, but its value in the acute situation is limited and it is sometimes used prophylactically. [[K3 s. 259]]</p>
  <div class="note plain"><b>Atlas note.</b> The book states that B₁₂ has little acute value; in current practice, hydroxocobalamin is one of the first-choice antidotes in acute cyanide poisoning.</div>
</section>
<section class="wrap blk ders-sec" id="a16a-nitrat">
  <h2>GTN and the isosorbide nitrates</h2>
  <p class="intro">GTN is absorbed rapidly both sublingually and from the gut, but hepatic first-pass metabolism reduces the bioavailability of an oral dose. [[K3 s. 260]]</p>
  <div class="viz"><div class="viz-head"><h3>Compare the route of administration and the nitrate</h3></div><div data-viz="a16a_nitrat"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The diagram shows the pathways schematically. Durations and proportions are taken from the translation. [[K3 s. 260–261]]</p></div>
  <p>Isosorbide dinitrate (ISDN) and isosorbide 5-mononitrate (ISMN) are used for angina prophylaxis. [[K3 s. 261]] ISMN has a half-life of 4.5 hours, much longer than that of ISDN. [[K3 s. 260]] Lactose and mannitol are added to ISDN preparations to reduce the risk of explosion. [[K3 s. 260]]</p>
  <h3>GTN preparations</h3>
  <div class="tbl-wrap a16a-tablo"><table class="tbl"><thead><tr><th scope="col">Route</th><th scope="col">Preparation and administration</th></tr></thead><tbody>
    <tr><th scope="row">Sublingual</th><td>Metered-dose aerosol spray (400 μg/dose) or 300–600 μg tablet, as required. [[K3 s. 259]]</td></tr>
    <tr><th scope="row">Buccal</th><td>A 1–5 mg modified-release tablet is placed between the upper lip and gum; a maximum of 5 mg three times daily is given. [[K3 s. 259]]</td></tr>
    <tr><th scope="row">Oral</th><td>A 2.6–10 mg modified-release tablet is swallowed; a maximum of 12.8 mg three times daily is given. [[K3 s. 259]]</td></tr>
    <tr><th scope="row">Transdermal</th><td>The patch releases 5–15 mg/24 h and is applied to a different part of the chest each time. [[K3 s. 259]] Because GTN explodes when heated, the patch is removed before DC cardioversion. [[K3 s. 259]]</td></tr>
    <tr><th scope="row">Intravenous</th><td>A clear, colourless 1–5 mg·mL−1 solution is diluted to 0.01% (100 μg/mL) and given by pump at 10–200 μg.min−1. [[K3 s. 259]] Because polyvinyl chloride absorbs GTN, a special polyethylene set is preferred. [[K3 s. 259]]</td></tr>
  </tbody></table></div>
  <div class="cols">
    <div class="card"><h3>Uses</h3><ul>
      <li>Treatment and prophylaxis of angina. [[K3 s. 259]]</li>
      <li>Left ventricular failure accompanying myocardial infarction, and use after cardiac surgery. [[K3 s. 259]]</li>
      <li>It has also been used for intraoperative blood pressure control and in oesophageal spasm. [[K3 s. 259]]</li></ul></div>
    <div class="card"><h3>When venous return falls</h3><p>Ventricular wall tension and oxygen requirement fall, and subendocardial blood flow increases. [[K3 s. 259–260]] These effects explain its use in ischaemic heart disease and heart failure. [[K3 s. 259–260]]</p><p>When preload falls, cardiac output may fall, but it may rise in heart failure. [[K3 s. 260]] Postural hypotension may occur. [[K3 s. 260]]</p></div>
  </div>
  <ul class="ozet">
    <li><b>High dose.</b> When systemic resistance falls, pressure falls further, and myocardial work and coronary perfusion pressure decrease. [[K3 s. 260]] Tachycardia shortens perfusion time, but coronary vasodilatation may directly increase flow. [[K3 s. 260]]</li>
    <li><b>Tolerance.</b> It develops within 48 hours and may be due to depletion of sulphydryl groups in vascular smooth muscle. [[K3 s. 260]] A drug-free period of a few hours every day prevents tolerance. [[K3 s. 260]] It has been suggested that an acetylcysteine infusion may prevent tolerance by supplying sulphydryl groups. [[K3 s. 260]]</li>
    <li><b>Brain and gastrointestinal tract.</b> Cerebral vasodilatation may cause a rise in intracranial pressure and headache; these are mostly a problem at the start of treatment. [[K3 s. 260]] GTN relaxes gastrointestinal sphincters, including the sphincter of Oddi. [[K3 s. 260]]</li>
    <li><b>Metabolism and blood.</b> In the liver, nitrate reductase, aided by tissue thiols (R-SH), produces glycerol dinitrate and nitrite (NO₂⁻) from GTN. [[K3 s. 260]] The active mediator NO is formed from nitrite. [[K3 s. 260]] Under certain conditions nitrite can oxidise Fe²⁺ to Fe³⁺, converting oxyhaemoglobin to methaemoglobin; GTN rarely causes methaemoglobinaemia. [[K3 s. 260]]</li>
  </ul>
</section>
<section class="wrap blk ders-sec" id="a16a-kanal">
  <h2>Nicorandil</h2>
  <p class="intro">What distinguishes nicorandil (nicotinamidoethyl nitrate) from other potassium channel activators is that it carries a nitrate group. [[K3 s. 261]]</p>
  <div class="viz"><div class="viz-head"><h3>When does the channel open, and where does the nitrate group act?</h3></div><div data-viz="a16a_kanal"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative channel and vascular responses. [[K3 s. 261]]</p></div>
  <p>Arterial and venous dilatation reduce afterload, preload, blood pressure and left ventricular end-diastolic pressure. [[K3 s. 261]]</p>
  <div class="cols"><div class="card"><h3>Administration</h3><ul>
    <li>It has been used in Japan since 1984 and was introduced in the United Kingdom in 1994. [[K3 s. 261]]</li>
    <li>The usual tablet dose is 10–30 mg twice daily. [[K3 s. 261]] It has been used experimentally by the intravenous route. [[K3 s. 261]]</li>
    <li>It is used to treat and prevent angina and to treat congestive heart failure and hypertension. [[K3 s. 261]]</li></ul></div>
    <div class="card"><h3>Kinetics</h3><ul>
    <li>Gastrointestinal absorption is good; first-pass metabolism and plasma protein binding are insignificant. [[K3 s. 262]]</li>
    <li>The main route is denitration, and 20% is excreted in the urine as metabolites. [[K3 s. 262]]</li>
    <li>The elimination half-life is 1 hour and the duration of action is up to 12 hours. [[K3 s. 262]] These times are not prolonged in renal impairment. [[K3 s. 262]]</li></ul></div></div>
  <ul class="ozet">
    <li><b>Coronary circulation.</b> Normal and collateral coronary flow improve, partly through coronary vasodilatation that does not cause a steal phenomenon. [[K3 s. 261]] Cardiac output increases in ischaemic heart disease and heart failure. [[K3 s. 261]]</li>
    <li><b>Rhythm and conduction.</b> It suppresses torsades de pointes associated with a prolonged QT interval. [[K3 s. 261]] In vitro, at high concentrations it accelerates repolarisation and shortens the action potential. [[K3 s. 261]] Contractility and atrioventricular conduction are unchanged. [[K3 s. 261]]</li>
    <li><b>Experimental ischaemia.</b> Nicorandil reduces the extent of ischaemia, but the mechanism is unclear and another, as yet undefined, cardioprotective pathway has been proposed. [[K3 s. 261]]</li>
    <li><b>Long-term use.</b> No association with tolerance is seen, and headache generally resolves as treatment continues. [[K3 s. 261]] Giant oral aphthous ulcers have been reported. [[K3 s. 261]]</li>
    <li><b>Metabolism and platelets.</b> Unlike other antihypertensives, nicorandil does not alter the lipid profile or glucose control. [[K3 s. 261]] Like the nitrates, nicorandil suppresses ADP-induced aggregation in vitro, and this effect is related to a rise in intraplatelet cGMP. [[K3 s. 261]]</li>
  </ul>
</section>
<section class="wrap blk ders-sec" id="a16a-p1">
  <h2>Part I · Multiple true–false</h2><p>Assess each statement separately and check your reasoning.</p>
  <div class="viz"><div data-viz="mtf" data-q="far16a-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far16a-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far16a-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a16a-p2">
  <h2>Part II · SOE 2 · Pharmacology</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p>Compare the vascular effects of SNP, GTN and nicorandil. How do you explain and manage a rise in mixed venous oxygen saturation together with metabolic acidosis during an SNP infusion?</p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>With SNP and GTN, NO lowers cytoplasmic Ca²⁺ via guanylate cyclase and cGMP. [[K3 s. 257]] [[K3 s. 259]]</li>
    <li>SNP dilates arteries and veins; with GTN the venous effect and the reduction in preload predominate. [[K3 s. 257]] [[K3 s. 259]]</li>
    <li>Nicorandil opens K⁺ channels in the heart and arterioles, and causes relaxation in veins through its nitrate group. [[K3 s. 261]]</li>
    <li>CN⁻ released from SNP can bind to cytochrome oxidase. [[K3 s. 257–258]] When aerobic metabolism is impaired, acidosis develops, and mixed venous saturation rises as the tissues cannot use oxygen. [[K3 s. 258]]</li>
    <li>The infusion is stopped and oxygen delivery to the tissues is optimised. [[K3 s. 258]] Dicobalt edetate chelates CN⁻. [[K3 s. 258]] Thiosulphate promotes SCN formation, and nitrites generate methaemoglobin, which can bind CN⁻. [[K3 s. 259]]</li>
  </ol>
  <div class="note"><b>Draw.</b> Show the NO–cGMP pathway for SNP and GTN, and the K⁺ channel and nitrate branches for nicorandil. [[K3 s. 257]] [[K3 s. 259]] [[K3 s. 261]] Add the rhodanase and cytochrome oxidase pathways of CN⁻ released from SNP. [[K3 s. 257–258]]</div>
  <div class="note plain"><b>Possible follow-up questions.</b> How is GTN tolerance prevented? [[K3 s. 260]] How does first-pass metabolism differ between ISDN and ISMN? [[K3 s. 260–261]] How does renal impairment affect the half-lives of SCN and nicorandil? [[K3 s. 258]] [[K3 s. 262]]</div>
</section>
<section class="wrap blk ders-sec" id="a16a-ozet">
  <h2>Summary</h2><ul class="ozet">
    <li>With SNP, preload and afterload fall in heart failure while cardiac output rises without tachycardia. [[K3 s. 257]]</li>
    <li>Cyanide impairs tissue oxygen utilisation, and the half-life of SCN may rise from 2 days to 7 days in renal impairment. [[K3 s. 258]]</li>
    <li>The venous effect of GTN reduces wall tension and oxygen requirement. [[K3 s. 259–260]]</li>
    <li>First-pass metabolism of ISDN yields the active mononitrates, and the oral bioavailability of ISMN is 100%. [[K3 s. 260–261]]</li>
    <li>Nicorandil reduces loading by two pathways: the K⁺ channel in arterioles and the nitrate group in veins. [[K3 s. 261]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="16a"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/15b">← 15b · Ventricular and mixed-action antiarrhythmics</a><a href="#/dersler/farmakoloji/16b">Next: 16b · Calcium channel antagonists and other vasodilators →</a></nav>
</section>`,
};
