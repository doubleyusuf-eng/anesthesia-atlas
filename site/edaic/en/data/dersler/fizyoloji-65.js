/* Fizyoloji Bölüm 65 · Karaciğer: anatomi ve kanlanma (K1 İngilizce baskı s. 295–298).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz65-1'] = {
  no: 1, kok: 'Regarding the blood supply of the liver:', kagit: 'Paper A · physiology, Chapter 65', kaynak: '[[K1 s. 295]]',
  onermeler: [
    { t: 'At rest the liver receives about 25% of cardiac output, that is about 1500 mL/min of blood.', d: true, n: 'True. The liver is the largest solid organ of the body and receives this large volume. [[K1 s. 295]]' },
    { t: 'The hepatic arteries supply about one third of liver blood flow and about half of its oxygen requirement.', d: true, n: 'True. Hepatic arterial flow is about 500 mL/min; the other half of the oxygen comes from the portal vein. [[K1 s. 295]]' },
    { t: 'Portal vein blood flow is about 500 mL/min and accounts for a minority of hepatic blood flow.', d: false, n: 'False. Portal vein flow is about 1000 mL/min and accounts for most of the blood flow to the liver. [[K1 s. 295]]' },
    { t: 'The oxygen saturation of portal blood is lower in the fed state than in the fasted state.', d: true, n: 'True. It is about 85% when fasting and about 70% when fed; saturation is low because the blood has passed through the abdominal organs. [[K1 s. 295]]' },
    { t: 'The term "portal vein" describes a vein that connects a capillary network directly to the heart.', d: false, n: 'False. A portal vein connects two capillary systems: the capillary networks of the intestine, stomach, spleen and pancreas, and the capillary network of the liver. [[K1 s. 295]]' },
  ],
};
VERI.sorular['fiz65-2'] = {
  no: 2, kok: 'Regarding the regulation of liver blood flow and how it changes during surgery:', kagit: 'Paper A · physiology, Chapter 65', kaynak: '[[K1 s. 295–296]]',
  onermeler: [
    { t: 'The smooth muscle in the portal vein wall keeps portal flow constant by autoregulation, like the hepatic artery.', d: false, n: 'False. The portal vein has very little smooth muscle; flow is proportional to the pressure gradient across the portal vein. [[K1 s. 295]]' },
    { t: 'In the hepatic arterial buffer response the mediator is adenosine, and the response is semi-reciprocal.', d: true, n: 'True. When portal flow falls, the hepatic artery maintains total flow by adenosine-mediated vasodilatation; the reverse does not occur, that is, when hepatic arterial flow falls the portal vein cannot compensate. [[K1 s. 295]]' },
    { t: 'Hepatic arterial autoregulation fails when mean arterial pressure falls below 60 mmHg.', d: true, n: 'True. Below this pressure hepatic arterial flow becomes pressure-dependent. [[K1 s. 295]]' },
    { t: 'Hypocapnia increases portal vein blood flow.', d: false, n: 'False. Hypocapnia decreases portal vein flow; hypercapnia increases it. [[K1 s. 296]]' },
    { t: 'Retraction of the liver with a retractor and packs during surgery reduces blood flow more than all anaesthetic factors.', d: true, n: 'True. Surgical retraction and packing reduce flow markedly more than positive pressure ventilation, volatile agents or neuraxial block. [[K1 s. 296]]' },
  ],
};
VERI.sorular['fiz65-3'] = {
  no: 3, kok: 'Regarding the anatomy and cells of the liver and zone 3 injury:', kagit: 'Paper A · physiology, Chapter 65', kaynak: '[[K1 s. 296–298]]',
  onermeler: [
    { t: 'Zone 1 of the acinus is the region closest to the portal triads, with the best oxygenation, and gluconeogenesis is concentrated there.', d: true, n: 'True. The most energy-demanding processes (gluconeogenesis, β-oxidation of fatty acids) occur in zone 1. [[K1 s. 296]]' },
    { t: 'In the classical hepatic lobule the portal triad lies at the centre and branches of the hepatic vein at the six corners.', d: false, n: 'False. It is the opposite: a branch of the hepatic vein lies at the centre and a hepatic triad (portal venule, hepatic arteriole, bile duct) at each of the six corners. [[K1 s. 296]]' },
    { t: 'Kupffer cells are specialised macrophages lining the walls of the hepatic sinusoids.', d: true, n: 'True. They destroy bacteria and foreign material in venous blood from the gastrointestinal tract and clear aged erythrocytes and leucocytes from the circulation. [[K1 s. 297]]' },
    { t: 'Sinusoidal lining cells are joined by tight junctions, which makes the sinusoids a low-permeability barrier.', d: false, n: 'False. These cells have very large fenestrae and no tight junctions; for this reason the sinusoid wall is highly permeable. [[K1 s. 297]]' },
    { t: 'The toxic metabolite of paracetamol, NAPQI, accumulates in zone 3 of the acinus.', d: true, n: 'True. Zone 3 is the main site of drug metabolism; toxic metabolites produced by cytochrome P450 damage the local hepatocytes. [[K1 s. 298]]' },
  ],
};

const D65_NAV = [
  ['d65-kanlanma', 'Dual blood supply'], ['d65-duzen', 'Regulation of flow'], ['d65-ameliyat', 'Respiration and surgery'],
  ['d65-makro', 'Gross anatomy'], ['d65-mikro', 'Lobule, acinus, zones'], ['d65-hucre', 'Cells and sinusoid'], ['d65-nekroz', 'Centrilobular necrosis'],
  ['d65-p1', 'Part I'], ['d65-p2', 'Part II'], ['d65-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/65'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 5 · Chapter 65', baslik: 'Liver: anatomy and blood supply',
  lede: 'The liver receives a quarter of cardiac output through two separate vessels; this dual supply determines both how flow is regulated and where injury occurs. Under the microscope the same organ is described by two different units, the lobule and the acinus. [[K1 s. 295–298]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D65_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d65-kanlanma">
  <h2>Dual blood supply: one artery, one vein</h2>
  <p class="intro">Unlike other organs, the liver receives its blood from two sources: a small amount of oxygen-rich arterial blood and a large amount of oxygen-poor portal venous blood. [[K1 s. 295]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Two sources, two roles</h3></div>
    <div data-viz="f65_cift"></div>
    <p class="viz-cap" aria-live="polite"><b>Fasting.</b> Portal blood saturation is about 85%. Total flow is 1500 mL/min: hepatic arteries 500 mL/min, portal vein 1000 mL/min. The artery supplies half of the oxygen and the portal vein the other half. Select “Fed”. [[K1 s. 295]]</p>
    <p class="viz-foot">Flow and saturation values are from the book; vessel widths and particle speed are schematic.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The liver is the largest solid organ of the body; the largest organ overall is the skin. At rest it receives about 25% of cardiac output, that is about 1500 mL/min of blood. The right and left hepatic arteries bring one third of this flow (500 mL/min) but meet half of the oxygen requirement. [[K1 s. 295]]</p>
    <p>The name <b>portal</b> describes a vein that connects two capillary systems: blood in the portal vein flows from the capillary networks of the abdominal organs (intestines, stomach, spleen, pancreas) to the capillary network of the liver. Because the blood has passed through these organs, its saturation is low. [[K1 s. 295]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d65-duzen">
  <h2>Regulation of flow: intrinsic and extrinsic</h2>
  <p class="intro">Because there are two sources, regulation of liver blood flow is more complex than in other organs: the hepatic artery adjusts its own flow, the portal vein cannot, and the sympathetic system affects both. [[K1 s. 295]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Hepatic arterial buffer response</h3></div>
    <div data-viz="f65_tampon"></div>
    <p class="viz-cap" aria-live="polite"><b>Rest.</b> Hepatic artery 500 mL/min, portal vein 1000 mL/min, total 1500 mL/min. Reduce portal flow: adenosine causes the hepatic artery to dilate, maintaining total flow. Then reduce hepatic arterial flow and see that the portal vein cannot respond. [[K1 s. 295]]</p>
    <p class="viz-foot">The size of the buffer response is not quantified in the book; the partial compensation in the model is schematic. The starting values are from the book.</p>
  </div>
  <div class="cols" style="margin-top:16px">
    <div class="card">
      <span class="tag basic">Intrinsic</span>
      <p style="margin-top:8px">Like other arterial systems, hepatic arterial flow stays relatively constant despite changes in arterial pressure through <b>autoregulation</b> (Chapter 34). Below a mean arterial pressure of 60 mmHg autoregulation fails and flow becomes pressure-dependent. [[K1 s. 295]]</p>
      <p>The portal vein, in contrast, has very little smooth muscle and cannot regulate its flow in this way. Portal flow is proportional to the pressure gradient across the portal vein. [[K1 s. 295]]</p>
    </div>
    <div class="card">
      <span class="tag clin">Extrinsic</span>
      <p style="margin-top:8px">The hepatic vessels are innervated by the sympathetic nervous system. Increased sympathetic activity in the hepatic artery causes <b>vasoconstriction</b>. [[K1 s. 295]]</p>
      <p>More important is the effect on the portal vein, portal venules and hepatic veins: about <b>500 mL</b> of blood is stored in these capacitance vessels, and sympathetic stimulation increases tone and returns about <b>250 mL</b> of it to the circulation. Together with the splanchnic capacitance vessels, about <b>1000 mL</b> of blood can be mobilised during physiological stress. [[K1 s. 295]]</p>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d65-ameliyat">
  <h2>Respiration, anaesthesia and surgery</h2>
  <p class="intro">Hepatic venous flow changes inversely with intrathoracic pressure; what disturbs flow most during surgery is not the anaesthetic but the surgeon's hand. [[K1 s. 295–296]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Liver blood flow during surgery</h3></div>
    <div data-viz="f65_ameliyat"></div>
    <p class="viz-cap" aria-live="polite"><b>Spontaneous breathing, inspiration.</b> Negative intrathoracic pressure increases hepatic venous flow; the reverse occurs in expiration. Switch the factors on one by one and watch how flow changes. [[K1 s. 295–296]]</p>
    <p class="viz-foot">The directions (increase/decrease) are from the book; the bar lengths are qualitative and schematic, as the book gives no numbers for these effects. The only exception: surgical retraction reduces flow markedly more than any of the anaesthetic factors.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>In spontaneous breathing, hepatic venous flow increases in inspiration because of negative intrathoracic pressure and decreases in expiration. Positive pressure ventilation <b>reduces</b> hepatic venous flow because it raises intrathoracic pressure; PEEP lowers flow in the same way. [[K1 s. 295]]</p>
    <p>Other anaesthetic factors during surgery: volatile agents and vasopressors reduce hepatic arterial flow; <b>hypocapnia</b> reduces portal vein flow and <b>hypercapnia</b> increases it; neuraxial block reduces liver blood flow to a similar extent as general anaesthesia. The surgical factor outweighs all of these: retraction and packing of the liver reduce flow markedly more. [[K1 s. 296]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d65-makro">
  <h2>Gross anatomy: appearance or function?</h2>
  <p class="intro">The liver is divided in two different ways: by its outer appearance (morphological) and by its vascular supply (functional); the second is the one useful in surgery. [[K1 s. 296]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The same liver on two maps</h3></div>
    <div data-viz="f65_makro"></div>
    <p class="viz-cap" aria-live="polite"><b>Morphological map.</b> The falciform ligament divides the liver into a right (much larger) and a left anatomical lobe. Viewed from below, two small lobes can be seen between the right and left lobes: the caudate (posterior) and quadrate (inferior) lobes. Switch to the functional map. [[K1 s. 296]]</p>
    <p class="viz-foot">Schematic map: segment borders and the liver outline are representative and do not show true proportions. Numbering and adjacency follow the order in the book.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Morphological anatomy is of little use in hepatobiliary surgery. The <b>Couinaud classification</b> divides the liver into eight functionally independent units: each has its own supply from branches of the hepatic artery and portal vein, its own hepatic venous drainage and its own biliary drainage. The segments are numbered clockwise from 1 to 8, starting at the caudate lobe. Their surgical value is this: each unit can keep functioning normally when its neighbours are removed. [[K1 s. 296]]</p>
    <p>The point where the portal vein, common bile duct and hepatic artery enter the liver is called the <b>hilum</b> or <b>porta hepatis</b>. <b>Cantlie’s line</b> runs from the gallbladder fossa to the inferior vena cava. This imaginary line separates the functional right and left halves of the liver; this line is not the falciform ligament. The vessels of the porta hepatis divide into their right and left branches exactly at this point. [[K1 s. 296]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Atlas note.</b> The book calls the Couinaud units "eight lobes"; the established term is "eight segments", and the word lobe is confused with the morphological lobes. The content is the same: eight functionally independent segments. [[K1 s. 296]]</div>
</section>

<section class="wrap blk ders-sec" id="d65-mikro">
  <h2>Lobule, acinus and the three oxygen zones</h2>
  <p class="intro">Microscopic structure is also described in two ways: the classical histological unit is the lobule, and today's functional unit is the acinus. [[K1 s. 296]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From portal triad to terminal vein: as oxygen falls</h3></div>
    <div data-viz="f65_asinus"></div>
    <p class="viz-cap" aria-live="polite"><b>Lobule view.</b> A branch of the hepatic vein lies at the centre of the hexagon; at each of its six corners lies a hepatic triad: portal venule, hepatic arteriole and bile duct. From the central vein outwards, columns of hepatocytes and hepatic sinusoids extend radially. Switch to the acinus view and let the blood flow. [[K1 s. 296]]</p>
    <p class="viz-foot">Schematic: zone borders are drawn sharply but are gradual in reality. The book gives no numerical values for oxygen tension for the zones; the indicator is a qualitative gradient.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The liver is made up of tens of thousands of lobules. The elliptical <b>acinus</b> carries a terminal branch of the hepatic vein at each of its two ends and two portal triads at the midpoints of its lateral borders. Blood flows from the portal triad to the terminal vein; the further a hepatocyte is from the triad, the lower the oxygen tension. For this reason every acinus has three oxygenation zones. [[K1 s. 296]]</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Zone</th><th>Location</th><th>Oxygen</th><th>Processes</th></tr></thead>
    <tbody>
      <tr><td><b>Zone 1</b></td><td>Closest to the two portal triads</td><td>Best oxygenated</td><td>Most energy-demanding: gluconeogenesis, β-oxidation of fatty acids</td></tr>
      <tr><td><b>Zone 2</b></td><td>Intermediate region</td><td>Intermediate</td><td>Processes of both zone 1 and zone 3</td></tr>
      <tr><td><b>Zone 3</b></td><td>Closest to the terminal vein</td><td>Lowest oxygen tension</td><td>Least energy-demanding: glycolysis, drug metabolism</td></tr>
    </tbody>
  </table></div>
  <p class="small muted" style="margin-top:8px">[[K1 s. 296–297]]</p>
  <div class="note plain" style="margin-top:14px"><b>Atlas note.</b> The classical hexagonal lobule model comes from studies of pig liver; in humans the structure is more irregular and few well-demarcated lobules exist. The book's statement of "abundant connective tissue" for the human liver is misleading: in humans the connective tissue bounding the lobules is <i>less</i> prominent than in the pig, which is why lobules cannot be distinguished. [[K1 s. 296]]</div>
</section>

<section class="wrap blk ders-sec" id="d65-hucre">
  <h2>Cells, canaliculus and sinusoid</h2>
  <p class="intro">The liver has two main cell types: the hepatocyte, which does the work, and the Kupffer cell, which cleans the blood; both operate around the sinusoid. [[K1 s. 297]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Sinusoid, hepatocyte column and bile canaliculus</h3></div>
    <div data-viz="f65_sinuzoid"></div>
    <p class="viz-cap" aria-live="polite"><b>Arrangement.</b> Hepatocytes are arranged in columns; bile canaliculi lie within the column and blood-filled hepatic sinusoids on either side. Touch an element or start the flow: blood flows from the hepatic arteriole and portal venule to the branch of the hepatic vein, and bile flows in the opposite direction. [[K1 s. 297]]</p>
    <p class="viz-foot">Schematic section; cell and fenestra proportions are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>By mass, hepatocytes make up 60% of the liver and Kupffer cells 10%; besides these there are non-parenchymal cells: sinusoidal lining cells, perisinusoidal cells and biliary epithelial cells. [[K1 s. 297]]</p>
    <p><b>Hepatocytes</b> occupy about 80% of liver volume and carry out a wide range of metabolic, synthetic and exocrine functions (Chapter 66). The bile they secrete passes from the canaliculi to the bile ductules and then to the bile ducts; the bile ducts join and leave the liver as the common hepatic duct. [[K1 s. 297]]</p>
    <p>Sinusoidal lining cells have very large fenestrae and no tight junctions; the wall is therefore highly permeable (Chapter 36). Nutrients, drugs and toxins in the blood are filtered through these cells into the perisinusoidal space, where they come into contact with the hepatocytes. The <b>Kupffer cells</b> lining the sinusoid wall are specialised macrophages: they destroy bacteria and foreign material in venous blood from the gastrointestinal tract and also clear aged erythrocytes and leucocytes from the circulation. [[K1 s. 297]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Atlas note.</b> The book spells these cells "Kuppfer"; the correct spelling is <b>Kupffer</b>. The sinusoid lining is also formed of endothelial cells, not epithelial cells; the book's term "sinusoidal epithelial cells" is not an established term. [[K1 s. 297]]</div>
</section>

<section class="wrap blk ders-sec" id="d65-nekroz">
  <h2>Clinical importance: centrilobular necrosis and halothane</h2>
  <p class="intro">Because zone 3 is both the region receiving the least oxygen and the one metabolising the most drugs, injury in severe liver disease starts exactly here. [[K1 s. 297–298]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Halothane: two pathways, two types of hepatitis</h3></div>
    <div data-viz="f65_halotan"></div>
    <p class="viz-cap" aria-live="polite"><b>Oxidative pathway.</b> Halothane is broken down in zones 2 and 3 by cytochrome P450 mainly through the oxidative pathway; the product is trifluoroacetic acid. Run the reductive pathway and the type II pathway step by step. [[K1 s. 298]]</p>
    <p class="viz-foot">The diagram shows the logic of the pathways; proportions ("a small amount via the reductive pathway") are limited to the book's qualitative statement. The only number reported for type II is the 50% mortality.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Centrilobular necrosis</b> (zone 3 of the acinus) is a common histological finding in severe liver disease and arises in two ways. <b>Hypoxic injury:</b> because of their distance from the portal triad, zone 3 hepatocytes are the cells most vulnerable to hypoxic injury; centrilobular necrosis is common on liver biopsy in severe sepsis with liver dysfunction. <b>Drug metabolism:</b> zone 3 is the main site of drug metabolism; toxic metabolites produced by the cytochrome P450 system damage the local hepatocytes, and in paracetamol overdose the toxic metabolite NAPQI accumulates in this zone. [[K1 s. 297–298]]</p>
    <p><b>Halothane hepatitis</b> illustrates both mechanisms together. <b>Type I</b> is a mild, transient postoperative rise in serum liver enzymes: a small proportion of halothane undergoes reductive metabolism alongside the oxidative pathway. The relatively hypoxic environment of zone 3 favours this reductive pathway, which generates free radicals that damage hepatocytes. <b>Type II</b> is a rare complication of halothane anaesthesia with 50% mortality; its mechanism is autoimmune: trifluoroacetyl metabolites bind to hepatocyte proteins in zone 3 to form a hapten complex that stimulates the immune system, the antibodies produced target these hepatocyte–metabolite complexes, and the result is widespread centrilobular necrosis and fulminant liver failure. [[K1 s. 298]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d65-p1">
  <h2>In Part I</h2>
  <p class="intro">Topics asked in MTFs: the share of cardiac output and the flows of the two vessels, the fasting–fed difference in portal saturation, the autoregulation threshold, the hepatic arterial buffer response and adenosine, the volumes in capacitance vessels, the effect of ventilation and carbon dioxide, Couinaud and Cantlie, the centre–periphery arrangement of lobule and acinus, the processes of the three zones, the proportions of hepatocytes and Kupffer cells, zone 3 injury and the two types of halothane hepatitis. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz65-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz65-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz65-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d65-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Describe the blood supply of the liver. How does your anaesthetic management affect liver blood flow in a patient undergoing liver resection?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Size.</b> Largest solid organ; 25% of cardiac output at rest, about 1500 mL/min. [[K1 s. 295]]</li>
    <li><b>Two sources.</b> Hepatic arteries 500 mL/min (one third of flow, half of the oxygen); portal vein 1000 mL/min, saturation 85% fasting and 70% fed; the portal vein connects two capillary systems. [[K1 s. 295]]</li>
    <li><b>Intrinsic regulation.</b> Autoregulation in the hepatic artery, which fails below a mean arterial pressure of 60 mmHg; very little smooth muscle in the portal vein, flow proportional to the pressure gradient; hepatic arterial buffer response via adenosine, semi-reciprocal. [[K1 s. 295]]</li>
    <li><b>Extrinsic regulation.</b> Sympathetic stimulation: vasoconstriction in the hepatic artery; 250 mL of the 500 mL in the capacitance vessels returns to the circulation, 1000 mL together with the splanchnic vessels. [[K1 s. 295]]</li>
    <li><b>Respiration.</b> Hepatic venous flow increases in spontaneous inspiration; positive pressure ventilation and PEEP reduce it. [[K1 s. 295]]</li>
    <li><b>Surgery.</b> Volatile agents and vasopressors reduce arterial flow; hypocapnia reduces portal flow, hypercapnia increases it; neuraxial block reduces total hepatic blood flow as much as general anaesthesia; retraction and packing reduce it more than all of these. [[K1 s. 296]]</li>
    <li><b>Conclusion.</b> Zone 3 is the region most vulnerable to reduced oxygen delivery: hypoxic and toxic metabolite injury appear here as centrilobular necrosis. [[K1 s. 297–298]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Draw the liver as a rectangle; on its left two arrows: the hepatic artery (500 mL/min, high SaO₂) and the portal vein (1000 mL/min, 85% fasting / 70% fed), and on its right the hepatic vein (1500 mL/min). Next to the hepatic artery draw an arrow showing adenosine-mediated vasodilatation during the buffer response, and next to the portal vein the note "very little smooth muscle". [[K1 s. 295]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why does the buffer response work in one direction only? How do hypocapnia and hypercapnia affect portal flow? How are the acinus and lobule delimited differently? Why is paracetamol injury centrilobular? How do you distinguish the two types of halothane hepatitis? What volume does sympathetic stimulation return to the circulation? All the answers are in the sections above. [[K1 s. 295–298]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d65-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>25% of cardiac output at rest (≈1500 mL/min): hepatic arteries 500 mL/min and half of the oxygen, portal vein 1000 mL/min and saturation 85% fasting, 70% fed. [[K1 s. 295]]</li>
    <li>Autoregulation in the hepatic artery collapses below a mean arterial pressure of 60 mmHg; the portal vein has very little smooth muscle and flow is proportional to the pressure gradient. [[K1 s. 295]]</li>
    <li>The hepatic arterial buffer response is semi-reciprocal: when portal flow falls the artery dilates via adenosine, but not the reverse. [[K1 s. 295]]</li>
    <li>Sympathetic stimulation returns about 250 mL of the 500 mL in the capacitance vessels to the circulation; together with the splanchnic vessels 1000 mL is mobilised. [[K1 s. 295]]</li>
    <li>Positive pressure ventilation, PEEP, volatile agents, vasopressors, hypocapnia and neuraxial block reduce flow; hypercapnia increases portal flow; surgical retraction reduces it more than all of these. [[K1 s. 295–296]]</li>
    <li>The morphological division (falciform ligament, right and left lobes, caudate and quadrate lobes) is of no use in surgery; Couinaud's eight independent segments and Cantlie’s line are useful. [[K1 s. 296]]</li>
    <li>The lobule has a hepatic vein branch at its centre and a hepatic triad at each of its six corners; the acinus has a terminal vein at each end and two portal triads in the middle. [[K1 s. 296]]</li>
    <li>Zone 1 is best oxygenated and performs energy-demanding work (gluconeogenesis, β-oxidation); zone 3 has the lowest oxygen tension and is the site of glycolysis and drug metabolism, so hypoxic and toxic injury (NAPQI, halothane) causes centrilobular necrosis. [[K1 s. 296–298]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="65"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/64">← Chapter 64 · Gastrointestinal digestion and absorption</a>
    <a href="#/dersler/fizyoloji/66">Next: Chapter 66 · Liver function →</a>
  </nav>
</section>`,
};
