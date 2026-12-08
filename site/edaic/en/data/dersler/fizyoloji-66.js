/* Fizyoloji Bölüm 66 · Karaciğer işlevi (K1 İngilizce baskı s. 299–306).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz66-1'] = {
  no: 1, kok: 'Regarding the metabolic and exocrine functions of the liver:', kagit: 'Paper A · physiology, Chapter 66', kaynak: '[[K1 s. 299–300]]',
  onermeler: [
    { t: 'The liver can store about 1000 g of glucose as glycogen.', d: false, n: 'False. The liver stores at most about 100 g of glucose as glycogen. [[K1 s. 299]]' },
    { t: 'Glucagon stimulates both glycogenolysis and gluconeogenesis from amino acids, lactate and glycerol.', d: true, n: 'True. Between meals, glucose falls, insulin decreases and glucagon is released; the liver breaks down glycogen and makes glucose from non-carbohydrate precursors. [[K1 s. 299]]' },
    { t: 'Ammonia released by deamination is detoxified in the liver by conversion to urea or glutamine.', d: true, n: 'True. The other product of deamination, the keto acid, can be used to generate energy, synthesise another amino acid or support gluconeogenesis. [[K1 s. 300]]' },
    { t: 'The gallbladder concentrates bile to about half its volume.', d: false, n: 'False. Hepatocytes make about 1000 mL of bile per day; the gallbladder concentrates it to one fifth of its volume. [[K1 s. 300]]' },
    { t: 'Essential amino acids can be synthesised in the liver from keto acids by transamination.', d: false, n: 'False. Transamination makes only non-essential amino acids; essential amino acids cannot be synthesised in the body and come only from the diet. [[K1 s. 300]]' },
  ],
};
VERI.sorular['fiz66-2'] = {
  no: 2, kok: 'Regarding bilirubin metabolism and jaundice:', kagit: 'Paper A · physiology, Chapter 66', kaynak: '[[K1 s. 300–302]]',
  onermeler: [
    { t: 'Unconjugated bilirubin is insoluble in water and is transported in the blood bound to albumin.', d: true, n: 'True. This is why it is not filtered by the glomerulus. [[K1 s. 300–301]]' },
    { t: 'The enzyme that conjugates bilirubin to glucuronic acid is glucuronosyltransferase; its activity is reduced in Gilbert\'s syndrome.', d: true, n: 'True. In Gilbert\'s syndrome and neonatal jaundice (immature enzyme), unconjugated bilirubin is raised in plasma. [[K1 s. 300–301]]' },
    { t: 'In pre-hepatic jaundice, the urine dipstick test is positive for bilirubin.', d: false, n: 'False. The excess is unconjugated bilirubin; because it is not water soluble it is not filtered and the dipstick is negative. [[K1 s. 301]]' },
    { t: 'Urobilinogen gives faeces their brown colour.', d: false, n: 'False. The colour comes from stercobilin, formed by oxidation of urobilinogen; urobilinogen that is reabsorbed and excreted by the kidney gives urine its yellow colour. [[K1 s. 300–301]]' },
    { t: 'In jaundice due to a common bile duct stone, the stools are pale.', d: true, n: 'True. Because conjugated bilirubin does not reach the gut, urobilinogen and stercobilin are not formed; the urine dipstick test, however, is positive. [[K1 s. 301–302]]' },
  ],
};
VERI.sorular['fiz66-3'] = {
  no: 3, kok: 'Regarding drug metabolism and liver function tests:', kagit: 'Paper A · physiology, Chapter 66', kaynak: '[[K1 s. 303–305]]',
  onermeler: [
    { t: 'The products of phase 1 reactions are always pharmacologically inactive.', d: false, n: 'False. Phase 1 metabolites may be active, sometimes even more active than the parent drug. [[K1 s. 303]]' },
    { t: 'Phenytoin, carbamazepine and rifampicin induce liver enzymes.', d: true, n: 'True. Inducers: phenytoin, carbamazepine, barbiturates, rifampicin, chronic alcohol use and smoking (PC BRAS). [[K1 s. 303]]' },
    { t: 'Erythromycin speeds up the metabolism of ciclosporin and lowers its level.', d: false, n: 'False. Erythromycin is an enzyme inhibitor; it slows ciclosporin metabolism and can lead to toxicity. [[K1 s. 303]]' },
    { t: 'In acute liver injury, PT is a better indicator of synthetic function than serum albumin.', d: true, n: 'True. The factors that determine PT have half-lives of less than 24 hours; the half-life of albumin is 30 days. [[K1 s. 304–305]]' },
    { t: 'Serum NH₃ level correlates closely with the clinical severity of hepatic encephalopathy.', d: false, n: 'False. NH₃ is thought to cause encephalopathy, but the serum level does not correlate well with clinical severity. [[K1 s. 305]]' },
  ],
};

const D66_NAV = [
  ['d66-rezerv', 'Reserve and regeneration'], ['d66-metab', 'Metabolic functions'], ['d66-safra', 'Bile'], ['d66-bilirubin', 'Bilirubin'],
  ['d66-sarilik', 'Jaundice'], ['d66-endokrin', 'Endocrine and immune functions'], ['d66-sentez', 'Synthesis'], ['d66-ilac', 'Drug metabolism'],
  ['d66-ilacklinik', 'What affects drug metabolism'], ['d66-diger', 'Other functions'], ['d66-siroz', 'Cirrhosis'], ['d66-kft', 'Function tests'],
  ['d66-kings', 'King\'s College criteria'],
  ['d66-p1', 'Part I'], ['d66-p2', 'Part II'], ['d66-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/66'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 5 · Chapter 66', baslik: 'Liver function',
  lede: 'The liver is a strategic biochemical organ that synthesises and removes a large number of molecules. The most important topics for the anaesthetist are drug metabolism, clotting factors, bilirubin and the physiology of cirrhosis. [[K1 s. 299–305]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D66_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d66-rezerv">
  <h2>Large reserve, regeneration and classification of functions</h2>
  <p class="intro">The healthy liver has two distinctive features: it keeps working even when most of the tissue is lost, and it rebuilds the lost mass. [[K1 s. 299]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The liver after resection</h3></div>
    <div data-viz="f66_rejen"></div>
    <p class="viz-cap" aria-live="polite"><b>No resection.</b> The whole liver mass is in place. Increase the proportion removed or play the living-donor transplant animation. [[K1 s. 299]]</p>
    <p class="viz-foot">Schematic; 80%, three quarters, 50–60% and 6–8 weeks are from the book, the shape of the growth curve is representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Reserve.</b> Even if 80% of the liver is removed, the remaining tissue can maintain all physiological functions. <b>Regeneration.</b> Unlike other organs, a liver from which up to three quarters has been resected returns to its normal mass by active mitosis. [[K1 s. 299]]</p>
    <p>This ability is used in living-donor transplantation: four segments of the right lobe (50–60% of the liver mass) are transferred from donor to recipient. The donor's remaining liver reaches full size in 6–8 weeks, and the recipient's takes somewhat longer; in the end both have a normal-sized, fully functioning liver. [[K1 s. 299]]</p>
    <p>The functions fall roughly into seven groups: <b>metabolic, exocrine, endocrine, immune, synthetic, hepatic clearance of drugs</b> and <b>other</b> functions. The sections below follow this order. [[K1 s. 299]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d66-metab">
  <h2>Metabolic functions: carbohydrate, fat and protein</h2>
  <p class="intro">The liver keeps plasma glucose constant, burns, makes and packages fat, and breaks down amino acids and renders the nitrogen harmless; insulin and glucagon set the direction in the fed and fasting states. [[K1 s. 299–300]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Hepatocyte metabolism in fed and fasting states, and pathways of protein metabolism</h3></div>
    <div data-viz="f66_metab"></div>
    <p class="viz-cap" aria-live="polite"><b>Fed.</b> Plasma glucose rises and the pancreas releases insulin; the hepatocyte converts excess glucose to glycogen and makes triglyceride from the rest. Select a state. [[K1 s. 299]]</p>
    <p class="viz-foot">Schematic hepatocyte; arrow thicknesses are representative. Detailed biochemistry: Chapter 77.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Carbohydrate.</b> Like every cell, the hepatocyte produces energy by converting glucose to pyruvate (glycolysis). After a meal, insulin stimulates storage of excess glucose as glycogen (glycogenesis); at most about 100 g of glucose is stored this way. Between meals, insulin falls and glucagon rises: the liver breaks down glycogen (glycogenolysis) and makes glucose from non-carbohydrate precursors such as amino acids, lactate and glycerol (gluconeogenesis). [[K1 s. 299]]</p>
    <p><b>Fat.</b> Lipid is the body's most efficient energy store. Free fatty acids are burned by β-oxidation in the hepatocyte mitochondria. The liver makes triglyceride and cholesterol from excess glucose; cholesterol is a building block of the cell membrane and the precursor of steroid hormones and bile salts. Apolipoproteins made here package cholesterol and triglyceride as LDL, VLDL and HDL. [[K1 s. 299]]</p>
    <p><b>Protein.</b> Deamination removes the amino group of an amino acid; the remaining carbon skeleton (keto acid) can yield energy in the citric acid cycle, be converted into another amino acid or serve as a substrate for gluconeogenesis, while the other product, ammonia (NH₃), is detoxified by conversion to urea or glutamine. Transamination makes non-essential amino acids by transferring the amino group of one amino acid to a keto acid; essential amino acids come only from the diet. The liver synthesises most plasma proteins other than immunoglobulins and some hormones. [[K1 s. 300]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d66-safra">
  <h2>Exocrine function: bile and fat absorption</h2>
  <p class="intro">The exocrine product of the liver is bile; without the bile salts it contains, dietary fat cannot be digested. [[K1 s. 300]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>How do bile salts make fat absorbable?</h3></div>
    <div data-viz="f66_misel"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Bile.</b> Hepatocytes make about 1000 mL of bile per day; the gallbladder concentrates it to one fifth of its volume. Press "Next". [[K1 s. 300]]</p>
    <p class="viz-foot">Schematic; droplet and micelle sizes are not to scale.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The main components of bile are water, electrolytes, bile salts, bile pigment, cholesterol and phospholipids. Bile acids are formed by oxidation of cholesterol; bile salts are their Na⁺ and K⁺ salts. [[K1 s. 300]]</p>
    <p>The key property is the amphipathic structure: one end of a bile salt is hydrophobic and the other hydrophilic. This allows it to break large fat droplets into small droplets and form micelles; without micelles, pancreatic lipase cannot reach the fat in the core. The fat-soluble vitamins A, D, E and K are also absorbed by the same micellar route. [[K1 s. 300]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d66-bilirubin">
  <h2>Bilirubin metabolism</h2>
  <p class="intro">Bile is the main route of excretion for bilirubin (bile pigment), a breakdown product of haemoglobin; the liver's job is to conjugate water-insoluble bilirubin so that it can be excreted. [[K1 s. 300–301]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From red cell to faeces and urine: eleven steps</h3></div>
    <div data-viz="f66_bilirubin"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Hb breakdown.</b> Old or damaged red cells are trapped in the spleen and their haemoglobin is broken down. Press "Next" or select a step. [[K1 s. 300]]</p>
    <p class="viz-foot">Schematic organ map; step numbers are the same as in the book's figure, quantities are not shown.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The useful parts of haemoglobin are recovered: globin is broken down to amino acids, and iron binds to transferrin and goes to the bone marrow for erythropoiesis (Chapter 74). The porphyrin ring, however, cannot be reused; in splenic macrophages it is oxidised to biliverdin and then reduced to bilirubin. [[K1 s. 300]]</p>
    <p>The key step is conjugation. Unconjugated bilirubin is water insoluble, is transported bound to albumin and is not filtered by the glomerulus. When the hepatocyte binds it to glucuronic acid with <b>glucuronosyltransferase</b>, it becomes water soluble and can be excreted into bile. In the large bowel, bacteria make urobilinogen: the part that is oxidised gives faeces their brown colour as stercobilin, and the part that is reabsorbed and escapes the liver is excreted by the kidney and gives urine its yellow colour. [[K1 s. 300–301]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book states that almost all conjugated bilirubin in the small intestine is reabsorbed; in fact, polar conjugated bilirubin is poorly absorbed from the gut, and it is mainly urobilinogen that enters the enterohepatic circulation. Also, iron released from haem binds to transferrin as Fe³⁺, not Fe²⁺ (the book also says this on p. 302).</div>
</section>

<section class="wrap blk ders-sec" id="d66-sarilik">
  <h2>Clinical importance: jaundice</h2>
  <p class="intro">Jaundice is plasma bilirubin above 30 µmol/L; the cause is either excessive red cell breakdown or a disorder anywhere along the excretory pathway. [[K1 s. 301]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Type of jaundice: where is the pathway blocked?</h3></div>
    <div data-viz="f66_sarilik"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> Bilirubin flows from the spleen to the liver and, with bile, to the gut; it does not accumulate in plasma. Select a type of jaundice. [[K1 s. 300–301]]</p>
    <p class="viz-foot">Schematic; the laboratory rows show only the findings stated in the book.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>One rule explains the whole picture: only water-soluble <b>conjugated</b> bilirubin is filtered by the glomerulus and makes the urine dipstick test positive. [[K1 s. 301–302]]</p>
    <p><b>Pre-hepatic:</b> in transfusion-related haemolytic anaemia, sickle cell crisis or malaria, the bilirubin produced far exceeds the liver's conjugating capacity; unconjugated bilirubin rises and the dipstick is negative. Although they are anatomically in the liver, <b>conjugation disorders</b> are often included in this group: neonatal jaundice (immature glucuronosyltransferase) and Gilbert's syndrome (a common genetic disorder with reduced enzyme activity). [[K1 s. 301]]</p>
    <p><b>Post-hepatic:</b> conjugated bilirubin that cannot be excreted into bile, for example because of a stone obstructing the common bile duct, passes into the systemic circulation; urine bilirubin is positive, urobilinogen and stercobilin are not formed because it does not reach the gut, and the stools are pale. <b>Hepatocellular:</b> in cirrhosis, acute viral hepatitis and paracetamol toxicity, hepatocyte necrosis and disruption of the biliary tree reduce both conjugation and excretion; which bilirubin predominates depends on the relative degree of the two injuries. [[K1 s. 301–302]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book gives the jaundice threshold (&gt; 30) and the creatinine in the King's College criteria (&gt; 300) in "pmol/L"; the correct unit is µmol/L. This lesson uses µmol/L.</div>
</section>

<section class="wrap blk ders-sec" id="d66-endokrin">
  <h2>Endocrine and immune functions</h2>
  <p class="intro">Blood from the gut and pancreas passes through the liver before entering the systemic circulation: the liver filters micro-organisms from this blood and secretes, activates or breaks down hormones. [[K1 s. 302]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>As portal blood passes through the liver</h3></div>
    <div data-viz="f66_kapi"></div>
    <p class="viz-cap" aria-live="polite"><b>Micro-organisms.</b> Bacteria, viruses and parasites passing from the gut into the portal vein are phagocytosed by the Kupffer cells lining the sinusoids. Select "Insulin". [[K1 s. 302]]</p>
    <p class="viz-foot">Schematic sinusoid; particle numbers are representative, only the "up to half" proportion is from the book.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Endocrine role</th><th>Examples</th></tr></thead>
    <tbody>
      <tr><td><b>Hormone secretion</b></td><td>Angiotensinogen, thrombopoietin, hepcidin (Chapter 74), insulin-like growth factor 1 (IGF-1)</td></tr>
      <tr><td><b>Making hormone-binding proteins</b></td><td>Thyroxine-binding globulin, sex hormone-binding globulin</td></tr>
      <tr><td><b>Hormone activation</b></td><td>T₄ → active T₃ or inactive reverse T₃ (Chapter 81); first step of vitamin D activation (25-hydroxylation of cholecalciferol)</td></tr>
      <tr><td><b>Hormone breakdown</b></td><td>Aldosterone, ADH, oestrogen; up to half of the insulin released by the pancreas into the portal vein</td></tr>
    </tbody>
  </table></div>
  <div class="blk-body" style="margin-top:16px">
    <p>Kupffer cells are specialised macrophages lining the sinusoids (Chapter 65). Like other macrophages, they also initiate inflammation by secreting pro-inflammatory cytokines. The liver is also a key part of innate immunity: it synthesises complement proteins and C-reactive protein. [[K1 s. 302]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d66-sentez">
  <h2>Synthetic function: clotting and transport proteins</h2>
  <p class="intro">Listing what the liver does not make is shorter than listing what it does; for anaesthesia the most important are the clotting factors and the drug-binding proteins. [[K1 s. 302]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Plasma proteins made by the liver</h3></div>
    <div data-viz="f66_sentez"></div>
    <p class="viz-cap" aria-live="polite"><b>Haemostasis.</b> Factors I (fibrinogen), II (prothrombin), V, VII, IX, X and XI, antithrombin III, protein C and protein S are made in the liver. Touch a protein or select "No vitamin K". [[K1 s. 302]]</p>
    <p class="viz-foot">Schematic classification map.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The <b>vitamin K-dependent factors</b> are II, VII, IX, X, protein C and protein S: vitamin K is the cofactor for the γ-carboxylation in their synthesis. [[K1 s. 302]]</p>
    <p><b>Transport proteins:</b> albumin (Chapter 76); among the α-globulins, haptoglobin (binds free Hb in haemolysis), ceruloplasmin (copper) and thyroxine-binding globulin; among the β-globulins, transferrin (Fe³⁺) and sex hormone-binding globulin (androgens, oestrogens); and α₁-acid glycoprotein, which carries basic and neutral drugs. The <b>immunoglobulins</b>, the most important subgroup of γ-globulins, are made not in the liver but in plasma cells (Chapter 75). [[K1 s. 302]]</p>
    <p><b>α₁-antitrypsin</b> is a serine protease inhibitor; it protects tissues from enzymes such as neutrophil elastase released by activated inflammatory cells. In genetic deficiency, elastase destroys elastic tissue in the lung and COPD develops even in non-smokers; chronic inflammation in the liver progresses to cirrhosis. [[K1 s. 302–303]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d66-ilac">
  <h2>The three phases of drug metabolism</h2>
  <p class="intro">The liver makes fat-soluble drugs water soluble step by step and eliminates them: phase 1 modifies, phase 2 conjugates, phase 3 pumps out. [[K1 s. 303]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The path of a drug molecule in the hepatocyte</h3></div>
    <div data-viz="f66_faz"></div>
    <p class="viz-cap" aria-live="polite"><b>Entry.</b> The fat-soluble drug enters the hepatocyte; in this form it cannot be excreted in urine or bile. Press "Next". [[K1 s. 303]]</p>
    <p class="viz-foot">Schematic molecule; the polarity colour is representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Phase 1 (modification):</b> cytochrome P450 enzymes make the drug more polar (hydrophilic) by oxidation, reduction and hydrolysis. The metabolite may be active, even more active than the parent drug; if sufficiently water soluble it is excreted here, otherwise it passes to phase 2. [[K1 s. 303]]</p>
    <p><b>Phase 2 (conjugation):</b> the drug or the phase 1 product is bound to glucuronic acid, acetate or sulphate (glucuronidation, acetylation, sulphation); the product is a water-soluble metabolite ready for excretion in bile or urine. <b>Phase 3 (excretion):</b> in this recently described phase, metabolites are excreted into bile in an ATP-dependent manner. [[K1 s. 303]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d66-ilacklinik">
  <h2>Clinical importance: what affects drug metabolism</h2>
  <p class="intro">The same drug is broken down at very different rates from patient to patient; the two main reasons are genetic differences in phase 1 and phase 2 enzymes and other drugs that induce or inhibit P450. [[K1 s. 303]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>How do genotype and drug interactions change plasma levels?</h3></div>
    <div data-viz="f66_cyp"></div>
    <p class="viz-cap" aria-live="polite"><b>Codeine · normal metaboliser.</b> The prodrug codeine is converted to morphine by CYP2D6; the morphine level reaches the analgesic range. Select a phenotype or interaction. [[K1 s. 303]]</p>
    <p class="viz-foot">Model: curves are representative; only the proportions (6%, 1–2%) are from the book.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Codeine.</b> In about 6% of white patients CYP2D6 is inactive or non-functional: they get no analgesia from codeine, but nausea and constipation often still occur. 1–2% are ultra-rapid metabolisers and their plasma morphine rises rapidly; a baby breastfed by such a mother can suffer opioid overdose through the milk, which is why codeine is no longer recommended in breastfeeding mothers. [[K1 s. 303]]</p>
    <p><b>Acetylation.</b> Patients are divided into fast and slow acetylators; the half-life of acetylated drugs such as isoniazid differs greatly accordingly. <b>Alcohol</b> is broken down by two phase 1 oxidations (alcohol dehydrogenase, acetaldehyde dehydrogenase); about 50% of people of Chinese origin lack active acetaldehyde dehydrogenase, so acute intoxication from slow ethanol breakdown and facial flushing from raised acetaldehyde levels are common. [[K1 s. 303]]</p>
  </div>
  <div class="cols" style="margin-top:12px">
    <div class="card"><h3>Inducers · "PC BRAS"</h3><p>Phenytoin, carbamazepine, barbiturates (especially phenobarbital), rifampicin, alcohol (chronic use), smoking (induces CYP1A2, which breaks down olanzapine and aminophylline). Example: in a patient taking an enzyme inducer, the oral contraceptive is broken down rapidly, creating a risk of pregnancy. [[K1 s. 303]]</p></div>
    <div class="card"><h3>Inhibitors · "OA DEVICES"</h3><p>Omeprazole, allopurinol, disulfiram, erythromycin, valproate, isoniazid, cimetidine, ethanol (acute alcohol intake), sulphonamides. Example: in a patient given erythromycin as a prokinetic in intensive care, ciclosporin breakdown slows and toxicity may develop. [[K1 s. 303]]</p></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d66-diger">
  <h2>Other functions: storage, blood formation, blood reservoir</h2>
  <p class="intro">In addition, the liver is a storage organ, the site of blood formation in the foetus and a blood reservoir that empties with sympathetic stimulation. [[K1 s. 304]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Three additional roles</h3></div>
    <div data-viz="f66_diger"></div>
    <p class="viz-cap" aria-live="polite"><b>Storage.</b> The liver stores glycogen and is the main storage site for iron, copper and the fat-soluble vitamins. Touch a role. [[K1 s. 304]]</p>
    <p class="viz-foot">Schematic; only 250 mL is from the book.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>In the first three months of pregnancy, the foetal liver is the main site of erythropoiesis. In the adult, Kupffer cells clear old or damaged red cells from the circulation, but the spleen does most of this work. With sympathetic stimulation, the liver can release up to 250 mL of venous blood into the systemic circulation (Chapter 65). [[K1 s. 304]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d66-siroz">
  <h2>Cirrhosis and portal hypertension</h2>
  <p class="intro">Whatever the cause, chronic inflammation and scarring turn the liver into a disorganised mixture of fibrosis and regeneration, cirrhosis; the result is both loss of function and portal hypertension. [[K1 s. 304]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Portal pressure and its consequences as fibrosis increases</h3></div>
    <div data-viz="f66_portal"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal liver.</b> The portal vein is a low-pressure system: 5–10 mmHg. Increase the fibrosis. [[K1 s. 304]]</p>
    <p class="viz-foot">Model: the fibrosis–pressure relationship is representative; 5–10 mmHg and the &gt; 12 mmHg threshold are from the book.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Causes:</b> viral hepatitis, alcohol, steatohepatitis, metabolic diseases (Wilson's disease, haemochromatosis), biliary diseases (primary biliary cirrhosis, primary sclerosing cholangitis) and autoimmune hepatitis. [[K1 s. 304]]</p>
    <p><b>Loss of function:</b> carbohydrate metabolism is impaired (hyper- or hypoglycaemia); protein synthesis falls (coagulopathy; hypoalbuminaemia, which predisposes to oedema and alters protein binding of drugs); drug metabolism may be markedly slowed; NH₃ is not adequately cleared and hepatic encephalopathy develops. [[K1 s. 304]]</p>
    <p><b>Portal hypertension</b> (&gt; 12 mmHg): fibrosis distorts and obstructs the sinusoids, increasing resistance to flow. High venous hydrostatic pressure drives fluid into the peritoneal cavity (ascites); because of the stagnant fluid and relative immunosuppression, ascites carries a high risk of infection. Because blood from the spleen drains into the portal vein, the spleen becomes congested and enlarged; excess platelets and red cells are trapped, and thrombocytopenia and anaemia develop. Collaterals open between the portal and systemic circulations: oesophageal and rectal varices, caput medusae. Oesophageal varices in particular can bleed catastrophically after mechanical injury; because nitrogenous molecules bypass the liver and enter the systemic circulation, the risk of encephalopathy also rises. [[K1 s. 304]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d66-kft">
  <h2>Liver function tests</h2>
  <p class="intro">Liver function tests (LFTs) are used to diagnose and monitor liver disease, but because of the large reserve they may stay normal until function is markedly reduced. They fall into three groups: synthetic, clearance and enzyme tests. [[K1 s. 304–305]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Which synthetic test is affected first in acute injury?</h3></div>
    <div data-viz="f66_kft"></div>
    <p class="viz-cap" aria-live="polite"><b>Day 0.</b> Acute injury begins and synthesis stops. Advance the time: short-lived clotting factors fall immediately, albumin falls slowly. [[K1 s. 304–305]]</p>
    <p class="viz-foot">Model: synthesis is assumed to stop completely; the 30-day and &lt; 24-hour half-lives are from the book, the PT curve is representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Synthetic tests: albumin and prothrombin time (PT).</b> The plasma half-life of albumin is 30 days; hypoalbuminaemia is a useful measure in chronic disease, but because of the long half-life, capillary leak and protein breakdown it is a poor indicator in acute illness. PT tests the extrinsic pathway (Chapter 72) and depends on factors II, V, VII and X and fibrinogen, all made in the liver; because their half-lives are less than 24 hours, it is an effective measure in acute failure. [[K1 s. 304–305]]</p>
    <p><b>Clearance tests: bilirubin and NH₃.</b> NH₃, which is normally converted to urea in the liver, rises in the serum in severe dysfunction. Small, uncharged and osmotically active, NH₃ crosses the blood–brain barrier and causes cerebral oedema and encephalopathy; however, the serum level does not correlate well with the clinical severity of encephalopathy. [[K1 s. 305]]</p>
  </div>
  <div class="tbl-wrap" style="margin-top:12px"><table class="tbl">
    <thead><tr><th>Enzyme</th><th>Where it is found</th><th>What it suggests</th></tr></thead>
    <tbody>
      <tr><td><b>ALP</b></td><td>Biliary canalicular membrane of the hepatocyte; also kidney, bone, placenta</td><td>Biliary disease; more than 3 times normal suggests intra- or extrahepatic biliary obstruction</td></tr>
      <tr><td><b>γ-GT</b></td><td>Hepatocytes surrounding the canaliculi; a similar tissue distribution to that of ALP, but very little γ-GT in bone</td><td>Biliary obstruction; distinguishes whether a raised ALP comes from bone or liver. A γ-GT disproportionately raised relative to ALP or ALT suggests alcohol misuse</td></tr>
      <tr><td><b>ALT</b></td><td>Hepatocyte cytosol</td><td>Widespread hepatocellular injury; for example centrilobular necrosis in paracetamol poisoning</td></tr>
    </tbody>
  </table></div>
  <p class="small muted" style="margin-top:8px">Enzyme tests help in the definitive diagnosis of hepatic dysfunction. [[K1 s. 305]]</p>
</section>

<section class="wrap blk ders-sec" id="d66-kings">
  <h2>Clinical importance: King's College criteria</h2>
  <p class="intro">Paracetamol poisoning is common and liver transplantation means lifelong immunosuppression; it is therefore necessary to predict which patient will deteriorate and need a life-saving transplant. [[K1 s. 305]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Paracetamol poisoning: should transplantation be considered?</h3></div>
    <div data-viz="f66_kcc"></div>
    <p class="viz-cap" aria-live="polite"><b>Criteria not met.</b> Arterial pH is 7.3 or above; none of the three criteria is met. Change the values. [[K1 s. 305]]</p>
    <p class="viz-foot">Thresholds are from the book; slider ranges are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The King's College criteria identify patients at risk of a poor outcome after paracetamol poisoning, and LFTs are part of this prediction. Transplantation is considered if either arterial pH is &lt; 7.3 or all three of the following are present: PT &gt; 100 s (INR &gt; 6.5), serum creatinine &gt; 300 µmol/L and grade III–IV hepatic encephalopathy. [[K1 s. 305]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d66-p1">
  <h2>In Part I</h2>
  <p class="intro">Topics asked in MTFs: reserve and regeneration of the liver, glucose and protein metabolism, bile salts and micelles, the steps of bilirubin metabolism and types of jaundice, proteins made and not made in the liver, vitamin K-dependent factors, phases of drug metabolism, enzyme inducers and inhibitors, portal hypertension, LFTs and the King's College criteria. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz66-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz66-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz66-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d66-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Describe the path of bilirubin in the body. How do the urine and stool findings distinguish the type of jaundice in a jaundiced patient?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Source.</b> Old red cells are broken down in the spleen: globin → amino acids, iron → transferrin → bone marrow; porphyrin ring → biliverdin → bilirubin. [[K1 s. 300]]</li>
    <li><b>Transport.</b> Unconjugated bilirubin is water insoluble, is carried to the liver bound to albumin and is not filtered by the glomerulus. [[K1 s. 300–301]]</li>
    <li><b>Conjugation.</b> In the hepatocyte it is bound to glucuronic acid by glucuronosyltransferase, becomes water soluble and is excreted with bile into the small intestine. [[K1 s. 300]]</li>
    <li><b>Gut and kidney.</b> Colonic bacteria make urobilinogen: stercobilin gives faeces their brown colour, and urobilinogen that is reabsorbed and escapes the liver gives urine its yellow colour. [[K1 s. 300–301]]</li>
    <li><b>Definition and types.</b> Jaundice: bilirubin &gt; 30 µmol/L. Pre-hepatic (haemolysis; conjugation disorders: neonatal, Gilbert's) → unconjugated, dipstick negative. [[K1 s. 301]]</li>
    <li><b>Post-hepatic and hepatocellular.</b> Common bile duct stone → conjugated, dipstick positive, pale stools. Cirrhosis, viral hepatitis, paracetamol → mixed; the predominant type depends on the relative degree of hepatocyte and biliary tract injury. [[K1 s. 301–302]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Draw four boxes: spleen, liver, gut, kidney. Draw arrows for "unconjugated + albumin" from spleen to liver, "conjugated (bile)" from liver to gut, "urobilinogen → stercobilin (faeces)" in the colon, and "urobilinogen (urine)" from gut to portal vein and kidney; then put a cross at the point blocked in each type of jaundice. [[K1 s. 300–302]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why is Gilbert's syndrome counted as pre-hepatic? Why is PT, rather than albumin, checked in acute liver failure? Which clotting factors are vitamin K-dependent? Which drugs induce P450? What are the consequences of portal hypertension? All the answers are in the sections above. [[K1 s. 301–305]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d66-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Function continues even if 80% is removed; the liver regenerates even if three quarters is resected; in a living donor the remaining liver reaches full size in 6–8 weeks. [[K1 s. 299]]</li>
    <li>Insulin stimulates glycogenesis (≤ 100 g), glucagon stimulates glycogenolysis and gluconeogenesis; NH₃ is converted to urea or glutamine; apart from immunoglobulins, most plasma proteins come from the liver. [[K1 s. 299–300]]</li>
    <li>Bile 1000 mL/day, concentrated fivefold in the gallbladder; micelles formed by amphipathic bile salts are essential for lipase action and for absorption of A, D, E, K. [[K1 s. 300]]</li>
    <li>Bilirubin: formed in the spleen, transported bound to albumin, conjugated by glucuronosyltransferase; stercobilin colours the faeces, urobilinogen the urine. Only conjugated bilirubin passes into the urine. [[K1 s. 300–302]]</li>
    <li>Vitamin K-dependent: II, VII, IX, X, protein C, protein S. α₁-antitrypsin deficiency causes COPD and cirrhosis. [[K1 s. 302–303]]</li>
    <li>Phase 1 P450 (oxidation, reduction, hydrolysis), phase 2 conjugation, phase 3 ATP-dependent biliary excretion. Inducers PC BRAS, inhibitors OA DEVICES; CYP2D6 converts codeine to morphine. [[K1 s. 303]]</li>
    <li>Portal pressure is normally 5–10 mmHg, portal hypertension &gt; 12 mmHg: ascites, splenomegaly, varices, encephalopathy. [[K1 s. 304]]</li>
    <li>In acute injury PT (factor half-life &lt; 24 h), in chronic disease albumin (30 days); King's: pH &lt; 7.3 or PT &gt; 100 s + creatinine &gt; 300 µmol/L + grade III–IV encephalopathy. [[K1 s. 304–305]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="66"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/65">← Chapter 65 · The liver: anatomy and blood supply</a>
    <a href="#/dersler/fizyoloji/67">Next: Chapter 67 · Renal function, anatomy and blood flow →</a>
  </nav>
</section>`,
};
