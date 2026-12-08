/* Fizyoloji Bölüm 64 · Gastrointestinal sindirim ve emilim (K1 İngilizce baskı s. 289–294).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz64-1'] = {
  no: 1, kok: 'Consider the following statements about the structure of the small intestine and carbohydrate absorption.', kagit: 'Paper A · physiology, Chapter 64', kaynak: '[[K1 s. 289–290]]',
  onermeler: [
    { t: 'Vitamin B12 and bile salts are absorbed in the duodenum.', d: false, n: 'False. Both are absorbed in the terminal ileum; it is iron that is absorbed in the duodenum. [[K1 s. 289]]' },
    { t: 'Microvilli give the epithelium its brush border appearance. The absorptive surface area of the small intestine exceeds 250 m².', d: true, n: 'True. The surface is enlarged by the valvulae conniventes, villi and microvilli; the intestine is only 7 m long. [[K1 s. 289]]' },
    { t: 'Glucose and galactose enter the enterocyte by secondary active transport via SGLT1.', d: true, n: 'True. SGLT1 requires the low intracellular Na⁺ concentration maintained by the basolateral Na⁺/K⁺-ATPase. [[K1 s. 290]]' },
    { t: 'Fructose enters the enterocyte by co-transport with Na⁺.', d: false, n: 'False. Fructose enters by facilitated diffusion, not by Na⁺ co-transport; pentoses enter by simple diffusion. [[K1 s. 290]]' },
    { t: 'The single venule in each villus carries blood to the thoracic duct.', d: false, n: 'False. The venule carries blood to the liver via the portal vein; it is the lacteal that carries chylomicrons to the thoracic duct. [[K1 s. 289–290]]' },
  ],
};
VERI.sorular['fiz64-2'] = {
  no: 2, kok: 'Consider the following statements about the digestion and absorption of protein and fat.', kagit: 'Paper A · physiology, Chapter 64', kaynak: '[[K1 s. 290–291]]',
  onermeler: [
    { t: 'Trypsin and chymotrypsin break polypeptides down to single amino acids.', d: false, n: 'False. They break them down only as far as dipeptides and tripeptides; the brush border peptidases split these into single amino acids. [[K1 s. 290–291]]' },
    { t: 'Dipeptides and tripeptides are absorbed by H⁺-linked co-transport and are broken down to amino acids inside the enterocyte.', d: true, n: 'True. This too is secondary active transport; amino acids leave the cell across the basolateral membrane by facilitated diffusion. [[K1 s. 291]]' },
    { t: 'Pancreatic lipase acts only on the surface of lipid droplets.', d: true, n: 'True. That is why bile salts are needed to break large droplets into small ones: the surface on which lipase can work increases. [[K1 s. 291]]' },
    { t: 'Bile salts are absorbed into the enterocyte together with the lipid in the micelle.', d: false, n: 'False. Lipid crosses into the enterocyte by simple diffusion; bile salts remain in the lumen and are absorbed in the terminal ileum, returning to the liver. [[K1 s. 291]]' },
    { t: 'Chylomicrons are released into the lacteals and reach the systemic circulation via the thoracic duct.', d: true, n: 'True. Triglyceride is re-synthesised in the enterocyte and packaged with cholesterol, phospholipid and apolipoprotein. [[K1 s. 291]]' },
  ],
};
VERI.sorular['fiz64-3'] = {
  no: 3, kok: 'Consider the following statements about pancreatic secretion and small intestinal motility.', kagit: 'Paper A · physiology, Chapter 64', kaynak: '[[K1 s. 291–294]]',
  onermeler: [
    { t: 'Enterokinase in the duodenum converts trypsinogen to trypsin.', d: true, n: 'True. Trypsin then activates chymotrypsinogen and more trypsinogen (autocatalysis). [[K1 s. 291–292]]' },
    { t: 'Secretin stimulates HCO₃⁻ secretion from duct cells, and cholecystokinin stimulates enzyme secretion from acinar cells.', d: true, n: 'True. Acidic chyme stimulates secretin release, and chyme containing fat or protein stimulates CCK release. Both hormones slow gastric emptying. [[K1 s. 293]]' },
    { t: 'CFTR, which is defective in cystic fibrosis, is the basolateral Na⁺/H⁺ exchanger of the duct cell.', d: false, n: 'False. CFTR is the Cl⁻ channel in the luminal membrane; it returns Cl⁻ to the lumen for HCO₃⁻–Cl⁻ exchange. [[K1 s. 292–293]]' },
    { t: 'The migrating motor complex occurs every 90 minutes in the fed state.', d: false, n: 'False. It occurs in the fasted state; segmental and propulsive contractions occur in the fed state. [[K1 s. 293]]' },
    { t: 'Erythromycin is used as a prokinetic in intensive care because it is a motilin agonist.', d: true, n: 'True. Motilin is released from the duodenal mucosa every 90 minutes during fasting and initiates the migrating motor complex. [[K1 s. 294]]' },
  ],
};

const D64_NAV = [
  ['d64-yapi', 'Structure of the small intestine'], ['d64-kh', 'Carbohydrates'], ['d64-protein', 'Proteins'], ['d64-yag', 'Fats'],
  ['d64-pankreas', 'Pancreatic enzymes'], ['d64-hco3', 'HCO₃⁻ secretion'], ['d64-kontrol', 'Control of secretion'],
  ['d64-motilite', 'Fed and fasted states'], ['d64-dalga', 'Control of motility'],
  ['d64-p1', 'Part I'], ['d64-p2', 'Part II'], ['d64-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/64'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 5 · Chapter 64', baslik: 'Gastrointestinal digestion and absorption',
  lede: 'Digestion is the breakdown of large food molecules into building blocks that can be absorbed: carbohydrate into monosaccharides, protein into amino acids and short peptides, triglyceride into fatty acids and monoglyceride. Most absorption takes place in the small intestine, whose surface area exceeds 250 m². [[K1 s. 289–291]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D64_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d64-yapi">
  <h2>The digestive tract and the structure of the small intestine</h2>
  <p class="intro">The digestive tract is a tube about 9 m long running from the mouth to the anus; most absorption takes place in the small intestine, which is 7 m long but whose folds increase its surface area to over 250 m². [[K1 s. 289]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From tract to microvillus: four zoom levels</h3></div>
    <div data-viz="f64_yapi"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Tract.</b> Mouth, oesophagus, stomach, small and large intestine. Accessory organs: the teeth and tongue mix food with saliva; the salivary glands, liver, gallbladder and pancreas release secretions that help break down food chemically and enzymatically. Touch a segment or zoom in. [[K1 s. 289]]</p>
    <p class="viz-foot">Schematic drawing; proportions are representative. Length and surface area values are from the book.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Three parts, different sites of absorption.</b> The small intestine consists of the duodenum, jejunum and ileum. Most nutrients are absorbed in the jejunum; iron in the duodenum, vitamin B12 and bile salts in the terminal ileum, and fat and water throughout the intestine. [[K1 s. 289]]</p>
  </div>
  <div class="tbl-wrap" style="margin-top:12px"><table class="tbl">
    <thead><tr><th>Layer (outside to inside)</th><th>Contents and function</th></tr></thead>
    <tbody>
      <tr><td><b>Adventitia</b></td><td>Loose connective tissue.</td></tr>
      <tr><td><b>Muscularis externa</b></td><td>Longitudinal smooth muscle outside, circular inside; their coordinated contractions produce peristalsis. The <b>myenteric plexus</b> (enteric nervous system) lying between them coordinates contraction.</td></tr>
      <tr><td><b>Submucosa</b></td><td><b>Meissner's plexus</b> (the secondary enteric plexus), blood and lymphatic vessels, elastic connective tissue.</td></tr>
      <tr><td><b>Mucosa</b></td><td><b>Muscularis mucosae:</b> constantly agitates the mucosa, increasing contact with the contents and preventing adhesion. <b>Lamina propria:</b> vessels and immune cells; in the ileum, lymphoid nodules called Peyer's patches. <b>Epithelium:</b> the absorptive cells, the enterocytes.</td></tr>
    </tbody>
  </table></div>
  <div class="blk-body" style="margin-top:12px">
    <p><b>What enlarges the surface.</b> The valvulae conniventes are folds of mucosa projecting into the lumen; on them are finger-like villi, and on the villi are microscopic microvilli. The hairy appearance of the microvilli on the villus gives the "brush border" its name. Between the villi are goblet cells, which secrete mucus, and crypts, which secrete the brush border enzymes and house stem cells. [[K1 s. 289]]</p>
    <p><b>Three vessels in each villus.</b> A single arteriole forms a capillary network at the tip; the network drains into a single venule and the blood travels to the liver via the portal vein. A single lymphatic capillary, the lacteal, carries absorbed fat as chylomicrons to the thoracic duct. [[K1 s. 289–290]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d64-kh">
  <h2>Carbohydrates</h2>
  <p class="intro">The three main classes of nutrient (carbohydrate, amino acid/protein, fat) are digested and absorbed by very different routes; carbohydrate polymers (e.g. starch) must be broken down to monosaccharides before they can be absorbed. [[K1 s. 290]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From starch to blood: the route of carbohydrate</h3></div>
    <div data-viz="f64_kh"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Mouth.</b> Salivary amylase breaks complex carbohydrates down into smaller polymers and monosaccharides. Press Next. [[K1 s. 290]]</p>
    <p class="viz-foot">Schematic enterocyte; transporter numbers and rates are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>In the duodenum, pancreatic amylase continues the breakdown. The final step is carried out by the brush border enzymes (sucrase, maltase, lactase), which are integral membrane proteins attached to the villi: for example, sucrase splits sucrose into glucose and fructose. A person who lacks the enzyme cannot digest that sugar; lactose intolerance is caused by lactase deficiency. Humans have no enzyme that splits cellulose, which passes through the tract unchanged. [[K1 s. 290]]</p>
    <p>There are three routes across the luminal membrane. Glucose and galactose are transported by secondary active transport <b>only</b> via SGLT1 (the sodium–glucose linked transporter); this requires a low intracellular Na⁺ concentration, which is maintained by the basolateral Na⁺/K⁺-ATPase. Fructose enters by facilitated diffusion and pentoses by simple diffusion. Inside the cell, glucose and galactose pass down their concentration gradient across the basolateral membrane via GLUT-2 (facilitated diffusion) into the capillaries; because monosaccharides are osmotically active, water is absorbed too. [[K1 s. 290]]</p>
  </div>
  <div class="card" style="margin-top:12px"><span class="tag clin">Clinical importance</span>
    <p style="margin-top:8px"><b>Oral rehydration therapy (ORT).</b> Worldwide, diarrhoea is the second most common cause of death in children under 5 years; what kills is not the diarrhoea itself but dehydration. ORT reduces the need for intravenous fluid in moderate and severe dehydration. The solution is essentially water, NaCl and glucose: Na⁺–glucose co-transport draws large amounts of water in with it and replaces some of the Na⁺ lost. According to the book, ORT contains no potassium; hypokalaemia may develop after prolonged diarrhoea and oral treatment. [[K1 s. 290]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The standard WHO oral rehydration solution contains 20 mmol/L of potassium; the statement "contains no potassium" is true only for home-made salt–sugar solutions.</div>
</section>

<section class="wrap blk ders-sec" id="d64-protein">
  <h2>Proteins</h2>
  <p class="intro">Proteins must be broken down into single amino acids, dipeptides and tripeptides before they are absorbed; digestion begins in the stomach and is completed in the duodenum and at the brush border. [[K1 s. 290–291]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From protein to amino acid: four stations</h3></div>
    <div data-viz="f64_protein"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Stomach.</b> Chief cells secrete pepsinogen; the low pH converts it to pepsin. Pepsin cleaves peptide bonds to make shorter polypeptides. Press Next. [[K1 s. 290]]</p>
    <p class="viz-foot">Schematic; chain lengths are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>In the duodenum the two most important peptidases are the pancreatic trypsin and chymotrypsin; they cleave polypeptides down to dipeptides and tripeptides, not as far as single amino acids. The final cleavage is carried out by the brush border peptidases attached to the villi. [[K1 s. 290–291]]</p>
    <p>Single amino acids enter by Na⁺-linked co-transport, like glucose; neutral, basic and acidic amino acids have separate transporters. Short peptides of two to three amino acids enter by H⁺-linked co-transport (again secondary active) and are broken down to amino acids inside the cell. Amino acids leave across the basolateral membrane by facilitated diffusion; because they are osmotically active, water is absorbed with them. [[K1 s. 291]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d64-yag">
  <h2>Fats</h2>
  <p class="intro">Most dietary fat is triglyceride (three fatty acids attached to a glycerol backbone), with small amounts of phospholipid, cholesterol and fat-soluble vitamins; because it is insoluble in water, triglyceride must first be split into small droplets and then broken down. [[K1 s. 291]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Droplet size and lipase: from emulsification to chylomicron</h3></div>
    <div data-viz="f64_yag"></div>
    <p class="viz-cap" aria-live="polite"><b>Emulsification.</b> In an aqueous environment triglyceride collects in large droplets; bile acids coat the droplets and progressively break them into smaller droplets. Increase the bile salt. [[K1 s. 291]]</p>
    <p class="viz-foot">Model: as the same volume of fat is divided into smaller droplets, the total surface area increases. The model shows the rate of lipase activity as proportional to this area. Numbers are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Bile acids are made in the liver, stored in the gallbladder and released into the duodenum. Pancreatic lipase splits each triglyceride into two free fatty acids and one 2-monoglyceride, but works only on the droplet surface; breaking up the droplets increases the surface available to lipase. The fatty acids and monoglycerides released form, with bile salts, small mixed spheres, the <b>micelles</b>. [[K1 s. 291]]</p>
    <p>When a micelle touches the enterocyte, the lipid is absorbed by simple diffusion. Bile salts remain in the lumen, are absorbed in the terminal ileum, return to the liver and are reused. In the enterocyte, fatty acids and monoglycerides are re-formed into triglyceride in the endoplasmic reticulum; packaged with cholesterol, phospholipid and apolipoprotein, a cellular tag, they become a <b>chylomicron</b>. Chylomicrons pass into the lacteal and, via the lymph, through the thoracic duct into the systemic circulation. [[K1 s. 291]]</p>
  </div>
  <div class="card" style="margin-top:12px"><span class="tag clin">Clinical importance</span>
    <p style="margin-top:8px"><b>Lipase inhibitors.</b> Orlistat, used for weight loss, inhibits lingual and pancreatic lipase: triglyceride cannot be broken down into fatty acid and monoglyceride, so it is excreted undigested in the faeces, causing steatorrhoea. Steatorrhoea is also the main sign of pancreatic insufficiency. [[K1 s. 291]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d64-pankreas">
  <h2>Pancreas: enzymes and acute pancreatitis</h2>
  <p class="intro">The pancreas is both an endocrine and an exocrine gland; most of its tissue makes 1.5 L of pancreatic juice a day, which drains into the duodenum through the pancreatic duct. Peptidases are secreted as proenzymes and are activated only in the duodenum. [[K1 s. 291–292]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The trypsin cascade: in the duodenum and inside the pancreas</h3></div>
    <div data-viz="f64_tripsin"></div>
    <p class="viz-cap" aria-live="polite"><b>Duodenum.</b> Enterokinase converts trypsinogen to trypsin; trypsin activates chymotrypsinogen and more trypsinogen. As trypsin activates more trypsinogen (autocatalysis), trypsin activity rises exponentially. Press Play. [[K1 s. 291–292]]</p>
    <p class="viz-foot">Model: autocatalysis is drawn as a simple exponential rise; the time and quantity axes are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Endocrine part:</b> the islets of Langerhans, which make up only 1–2% of the mass, are the sole source of glucagon (α cells), insulin (β cells) and pancreatic polypeptide (PP cells), and one of the main sources of somatostatin (δ cells). <b>Exocrine part:</b> acinar cells secrete the digestive enzymes, and duct (ductal) cells secrete HCO₃⁻ and water. [[K1 s. 291]]</p>
  </div>
  <div class="tbl-wrap" style="margin-top:12px"><table class="tbl">
    <thead><tr><th>Acinar product</th><th>Activation</th><th>Function</th></tr></thead>
    <tbody>
      <tr><td><b>Trypsinogen</b> → trypsin</td><td>Enterokinase in the duodenum; then autocatalysis</td><td>Powerful peptidase; activates chymotrypsinogen, prophospholipase A2 and proelastase</td></tr>
      <tr><td><b>Chymotrypsinogen</b> → chymotrypsin</td><td>Trypsin</td><td>Peptidase</td></tr>
      <tr><td><b>Pancreatic α-amylase</b></td><td>—</td><td>Breaks large polysaccharides into small polymers (starch → maltose); has no effect on cellulose</td></tr>
      <tr><td><b>Pancreatic lipase</b></td><td>—</td><td>Triglyceride → free fatty acid + 2-monoglyceride</td></tr>
    </tbody>
  </table></div>
  <div class="card" style="margin-top:12px"><span class="tag clin">Clinical importance</span>
    <p style="margin-top:8px"><b>Acute pancreatitis</b> is inflammation of the pancreas ranging from a mild, self-limiting illness to multiple organ failure; its most common causes are alcohol and gallstones. Whatever the cause, the problem is inappropriate activation of proenzymes inside the pancreas. One of the distinctive features of severe pancreatitis is haemorrhagic necrosis: phospholipase A2 digests cell membrane phospholipids (necrosis) and elastase digests the vessel wall (bleeding). Mediators released from the digested cells (especially TNF-α and IL-1) cause a severe systemic inflammatory response syndrome; lipase escaping into the interstitium digests retroperitoneal fat, producing flank discolouration (Grey Turner’s sign) and periumbilical discolouration (Cullen’s sign). [[K1 s. 292]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d64-hco3">
  <h2>The duct cell: HCO₃⁻ secretion</h2>
  <p class="intro">The duct cells make the inorganic part of pancreatic juice; HCO₃⁻ neutralises the gastric acid reaching the duodenum, otherwise many pancreatic enzymes would be denatured by acid. [[K1 s. 292]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>HCO₃⁻ production in the duct cell</h3></div>
    <div data-viz="f64_hco3"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · CO₂ enters.</b> CO₂ diffuses from the blood into the duct cell. Press Next. [[K1 s. 293]]</p>
    <p class="viz-foot">Schematic cell; ion numbers are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The mechanism resembles gastric acid secretion and uses carbonic anhydrase (CA). In the reaction catalysed by CA, CO₂ and water form H₂CO₃, which dissociates into H⁺ and HCO₃⁻; the two ions go separate ways. HCO₃⁻ passes down its concentration gradient across the luminal membrane into the duct lumen in exchange for Cl⁻; Cl⁻ returns to the lumen through a separate Cl⁻ channel, <b>CFTR</b>. This is the channel that is defective in cystic fibrosis. [[K1 s. 292–293]]</p>
    <p>H⁺ is expelled across the basolateral membrane into the capillaries in exchange for Na⁺; this exchange, as in many cellular processes, is driven by the low intracellular Na⁺ created by the Na⁺/K⁺-ATPase. Because HCO₃⁻ is osmotically active, water also passes into the duct. [[K1 s. 293]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d64-kontrol">
  <h2>Control of pancreatic secretion</h2>
  <p class="intro">Between meals very little pancreatic juice is secreted; when food enters the stomach, and especially when chyme enters the duodenum, secretion is strongly stimulated. Control is both neural and hormonal. [[K1 s. 293]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Signals to the pancreas by phase of the meal</h3></div>
    <div data-viz="f64_kontrol"></div>
    <p class="viz-cap" aria-live="polite"><b>Between meals.</b> Very little pancreatic juice is secreted. Select a phase. [[K1 s. 293]]</p>
    <p class="viz-foot">Schematic; the heights of the secretion bars are a qualitative comparison, as the book gives no numbers.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Stimulus</th><th>Source and trigger</th><th>Effect on the pancreas</th><th>Other effects</th></tr></thead>
    <tbody>
      <tr><td><b>Vagus</b></td><td>Cephalic phase (anticipation of a meal)</td><td>Small increase in acinar activity</td><td>—</td></tr>
      <tr><td><b>Gastrin</b></td><td>G cells of the stomach; gastric distension</td><td>Acinar enzyme secretion: preparation for the arrival of carbohydrate, protein and fat</td><td>Acid secretion from parietal cells</td></tr>
      <tr><td><b>Cholecystokinin (CCK)</b></td><td>Duodenal mucosal cells; chyme containing fat or protein</td><td>Acinar enzyme secretion</td><td>Bile production in the liver increases, the gallbladder contracts, gastric emptying slows</td></tr>
      <tr><td><b>Secretin</b></td><td>Duodenal mucosa; acidic chyme</td><td>HCO₃⁻ from duct cells (neutralises the chyme)</td><td>Gastric emptying slows</td></tr>
    </tbody>
  </table></div>
  <p class="small muted" style="margin-top:8px">[[K1 s. 293]]</p>
</section>

<section class="wrap blk ders-sec" id="d64-motilite">
  <h2>Small intestinal motility in the fed and fasted states</h2>
  <p class="intro">In the fed state the small intestine does two jobs: mixing the chyme with enzymes and bile salts, and propelling it towards the large intestine; two types of contraction correspond to the two jobs. In the fasted state a separate pattern, the migrating motor complex, operates. [[K1 s. 293]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Segmental contractions, propulsive contractions and the migrating motor complex</h3></div>
    <div data-viz="f64_motilite"></div>
    <p class="viz-cap" aria-live="polite"><b>Segmental contraction.</b> The chyme is mixed but does not advance. Select a contraction type. [[K1 s. 293]]</p>
    <p class="viz-foot">Schematic section of intestine; the fasting cycle is shown with time compressed.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Segmental contractions:</b> the circular muscle of neighbouring segments closes off one compartment of intestine, and then the longitudinal muscle contracts and relaxes continuously; the chyme is mixed with enzymes without advancing, and its contact with the brush border increases, which eases absorption. <b>Propulsive:</b> the circular muscle behind the bolus and the longitudinal muscle contract in a highly coordinated way and drive the chyme forward; each peristaltic wave lasts only a few seconds and advances a few centimetres per second. [[K1 s. 293]]</p>
    <p><b>Fasting:</b> contractions are infrequent and irregular; but every 90 minutes an intense, coordinated period of contraction, the <b>migrating motor complex (MMC)</b>, spreads from the duodenum to the ileocaecal valve, sweeping the whole length of the small intestine and carrying undigested chyme to the colon. [[K1 s. 293]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d64-dalga">
  <h2>Control of motility: slow waves, nerves, hormones</h2>
  <p class="intro">Smooth muscle contracts when the membrane potential crosses threshold; slow waves alone do not reach threshold, but when the small depolarisation produced by a bolus is combined with the next slow wave, a spike potential and contraction occur. [[K1 s. 293–294]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Slow wave, distension and spike potential</h3></div>
    <div data-viz="f64_dalga"></div>
    <p class="viz-cap" aria-live="polite"><b>No bolus.</b> The slow waves stay below threshold; there is no contraction. Add a bolus. [[K1 s. 294]]</p>
    <p class="viz-foot">Model: the resting potential and slow wave frequency are from the book; wave amplitude, threshold level and the size of the autonomic effect are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The resting membrane potential of small intestinal smooth muscle is negative, as in nerve cells (–40 to –70 mV). When threshold is crossed, Na⁺ and Ca²⁺ enter through voltage-gated channels, the membrane depolarises and contraction begins. The membrane potential normally oscillates 20–30 times per minute (slow waves); these waves coordinate depolarisation and contraction. When a bolus stretches the wall, neurotransmitter is released, a small depolarisation occurs and the next slow wave crosses threshold. [[K1 s. 293–294]]</p>
    <p>The <b>enteric nervous system</b> is an extensive system that governs the GI tract: afferent and efferent neurones are gathered in the myenteric (Auerbach's) and submucosal (Meissner's) plexuses. It works semi-autonomously and receives autonomic input. The sympathetic system inhibits the enteric system through synapses in the prevertebral ganglia, reducing motility and secretion, and lowers intestinal blood flow by splanchnic vasoconstriction. The parasympathetic system increases motility and secretion via the vagus; it is therefore called the "rest and digest" system. [[K1 s. 294]]</p>
    <p><b>Hormones.</b> CCK and secretin alter gastric motility; the endocrine control of intestinal motility is less well understood. <b>Motilin</b> is released from the duodenal mucosa every 90 minutes during fasting and initiates the MMC; the stimulus for its release is unknown. Erythromycin is a motilin agonist; this is why it is used as a prokinetic in intensive care. <b>Vasoactive intestinal peptide (VIP)</b> increases water and electrolyte secretion in the small intestine and stimulates motility; a VIPoma, which produces excess VIP, therefore usually presents with watery diarrhoea. [[K1 s. 294]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The slow wave frequency in the human small intestine is not 20–30 per minute: it is ≈ 12/min in the duodenum and ≈ 8/min in the terminal ileum, decreasing down the tract.</div>
</section>

<section class="wrap blk ders-sec" id="d64-p1">
  <h2>In Part I</h2>
  <p class="intro">What is asked in MTFs: the parts of the small intestine and the sites of absorption (iron, B12, bile salts), the wall layers and the structures that enlarge the surface, the vessels of the villus, SGLT1–GLUT-2 and the route of fructose, ORT, how far peptidases cleave, micelle and chylomicron, orlistat, activation of trypsinogen, enzyme-mediated tissue damage in pancreatitis, the duct cell and CFTR, gastrin–CCK–secretin, segmental and propulsive contractions and the MMC, the slow wave, motilin and VIP. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz64-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz64-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz64-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d64-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"How is dietary fat digested and absorbed? Why does a patient with pancreatic insufficiency, or one taking orlistat, develop steatorrhoea?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time is 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>What is digested?</b> Most dietary fat is triglyceride (glycerol + three fatty acids); small amounts of phospholipid, cholesterol and fat-soluble vitamins. It is insoluble in water and collects in large droplets. [[K1 s. 291]]</li>
    <li><b>Emulsification.</b> Bile acids, made in the liver and released from the gallbladder, coat the droplets and break them into smaller droplets. [[K1 s. 291]]</li>
    <li><b>Lipase.</b> Pancreatic lipase splits triglyceride into two free fatty acids + a 2-monoglyceride; it works only on the droplet surface, which is why bile is needed. [[K1 s. 291]]</li>
    <li><b>Micelle and absorption.</b> Fatty acid + monoglyceride + bile salt = micelle; lipid crosses into the enterocyte by simple diffusion, and bile salts are absorbed in the terminal ileum and return to the liver. [[K1 s. 291]]</li>
    <li><b>In the enterocyte.</b> Triglyceride is re-formed in the endoplasmic reticulum; with cholesterol, phospholipid and apolipoprotein it becomes a chylomicron; lacteal → lymph → thoracic duct → systemic circulation. [[K1 s. 289–291]]</li>
    <li><b>Steatorrhoea.</b> Orlistat inhibits lingual and pancreatic lipase; in pancreatic insufficiency lipase is reduced: triglyceride is not broken down, not absorbed, and is excreted in the faeces. [[K1 s. 291]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Draw a single strip from lumen to lymph: large droplet → small droplets with bile → lipase (at the surface) → micelle → enterocyte (diffusion; triglyceride in the ER; chylomicron) → lacteal → thoracic duct. For bile salt, add a separate arrow that stays in the lumen and goes to the terminal ileum. [[K1 s. 291]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> By which transporters are glucose and amino acids absorbed? How does ORT work? Where and how is trypsinogen activated, and what happens if it is activated inside the pancreas? How does the duct cell secrete HCO₃⁻, and what does cystic fibrosis disrupt? What do secretin and CCK stimulate? What is the migrating motor complex, and why is erythromycin a prokinetic? All the answers are in the sections above. [[K1 s. 290–294]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d64-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>The small intestine (7 m; duodenum, jejunum, ileum) absorbs most nutrients in the jejunum; iron in the duodenum, B12 and bile salts in the terminal ileum; folds, villi and microvilli increase the surface area to over 250 m². [[K1 s. 289]]</li>
    <li>In the villus: arteriole → capillary → venule → portal vein; lacteal → thoracic duct. [[K1 s. 289–290]]</li>
    <li>Carbohydrate: amylases + brush border enzymes; glucose/galactose by SGLT1 (Na⁺, secondary active), fructose by facilitated and pentose by simple diffusion; exit by GLUT-2; water follows (the basis of ORT). [[K1 s. 290]]</li>
    <li>Protein: pepsin → trypsin/chymotrypsin (as far as di-/tripeptides) → brush border peptidases; amino acids enter with Na⁺, short peptides with H⁺. [[K1 s. 290–291]]</li>
    <li>Fat: emulsification with bile → lipase at the surface → micelle → diffusion → triglyceride in the ER → chylomicron → lacteal; orlistat and pancreatic insufficiency cause steatorrhoea. [[K1 s. 291]]</li>
    <li>Pancreas: 1.5 L/day; enterokinase → trypsin → autocatalysis; premature activation inside the pancreas = acute pancreatitis (PLA2 necrosis, elastase bleeding, lipase retroperitoneal fat). [[K1 s. 291–292]]</li>
    <li>Duct cell: HCO₃⁻ via CA, luminal exchange with Cl⁻ and CFTR (cystic fibrosis), basolateral Na⁺/H⁺; secretin stimulates HCO₃⁻ secretion, and CCK and gastrin stimulate enzyme secretion. [[K1 s. 292–293]]</li>
    <li>Fed state: segmental contractions mix the chyme and propulsive contractions move it forwards; fasted state: MMC every 90 minutes with motilin; slow wave + distension → spike potential; sympathetic input reduces motility and vagal input increases it. [[K1 s. 293–294]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="64"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/63">← Chapter 63 · Stomach and vomiting</a>
    <a href="#/dersler/fizyoloji/65">Next: Chapter 65 · Liver: anatomy and blood supply →</a>
  </nav>
</section>`,
};
