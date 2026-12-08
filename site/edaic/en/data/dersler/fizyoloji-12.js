/* Fizyoloji Bölüm 12 · Statik akciğer hacimleri (K1 İngilizce baskı s. 50–55).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. Bileşen tarifleri: docs/tasarim/fiz12.md */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz12-1'] = {
  no: 1, kok: 'For lung volumes and capacities (using the book\'s values for a standing 70 kg man):', kagit: 'Paper A · physiology, Chapter 12', kaynak: '[[K1 s. 50–52]]',
  onermeler: [
    { t: 'Vital capacity includes the residual volume.', d: false, n: 'False. Vital capacity is the sum of ERV + VT + IRV (4500 mL). Of the four capacities, those that include the residual volume are FRC (RV + ERV) and TLC (RV + ERV + VT + IRV). [[K1 s. 50]]' },
    { t: 'Functional residual capacity is the sum of the residual volume and the expiratory reserve volume.', d: true, n: 'True. FRC = RV + ERV = 1500 + 1500 = 3000 mL. [[K1 s. 50]]' },
    { t: 'Inspiratory capacity is the sum of the tidal volume and the inspiratory reserve volume and is about 3000 mL.', d: true, n: 'True. IC = VT + IRV = 500 + 2500 = 3000 mL; that is, the volume that can be inspired from FRC up to TLC. [[K1 s. 50]]' },
    { t: 'Total lung capacity can be measured directly by spirometry.', d: false, n: 'False. The residual volume stays in the lung after maximal expiration and never reaches the spirometer; therefore TLC and FRC, which include it, cannot be measured directly by spirometry. Gas dilution, body plethysmography or multiple-breath N₂ washout is needed. [[K1 s. 52]]' },
    { t: 'In a 70 kg adult the normal tidal volume is about 7 mL/kg.', d: true, n: 'True. Normal VT is about 500 mL, i.e. 7 mL/kg. The target in lung-protective ventilation is 6 mL/kg; the conventional strategy was 12 mL/kg. [[K1 s. 51]]' },
  ],
};
VERI.sorular['fiz12-2'] = {
  no: 2, kok: 'Regarding functional residual capacity (FRC):', kagit: 'Paper A · physiology, Chapter 12', kaynak: '[[K1 s. 51–52]]',
  onermeler: [
    { t: 'At FRC the inward elastic recoil of the lung is equal and opposite to the outward spring of the chest wall.', d: true, n: 'True. At end-expiration the respiratory muscles are relaxed and the two forces are in balance; FRC is the starting point of tidal breathing. [[K1 s. 51]]' },
    { t: 'General anaesthesia reduces FRC only during controlled ventilation.', d: false, n: 'False. Anaesthesia reduces FRC whether ventilation is spontaneous or controlled. The cause is unknown; it is thought to be related to reduced rib cage muscle tone and loss of physiological PEEP. [[K1 s. 51]]' },
    { t: 'Emphysema reduces FRC by increasing inward elastic recoil.', d: false, n: 'False. In emphysema the elastic tissue of the lung is destroyed and inward recoil is reduced; the balance is reached at a higher volume and FRC increases ("barrel chest"). [[K1 s. 51–52]]' },
    { t: 'Pulmonary vascular resistance is lowest at the level of FRC.', d: true, n: 'True. At FRC lung compliance is highest and pulmonary vascular resistance is lowest. [[K1 s. 51]]' },
    { t: 'Moving to the supine position increases FRC.', d: false, n: 'False. Lying supine alone reduces FRC; according to the book the reduction is 1000 mL (3000 mL standing, about 2000 mL supine). [[K1 s. 51–52]]' },
  ],
};
VERI.sorular['fiz12-3'] = {
  no: 3, kok: 'Regarding the measurement of FRC and closing capacity:', kagit: 'Paper A · physiology, Chapter 12', kaynak: '[[K1 s. 53–55]]',
  onermeler: [
    { t: 'Body plethysmography also measures the gas trapped behind closed airways.', d: true, n: 'True. Plethysmography, based on Boyle\'s law, accounts for all the gas in the lung, including trapped gas; this is how it differs from gas dilution. [[K1 s. 53]]' },
    { t: 'The helium dilution method overestimates FRC when there is air trapping in COPD.', d: false, n: 'False. Helium dilution underestimates FRC. Helium cannot reach alveoli that no longer communicate with the mouth, so the gas trapped in them is excluded from the calculation. [[K1 s. 53]]' },
    { t: 'The multiple-breath N₂ washout test ends when the expired N₂ concentration falls below 1%.', d: true, n: 'True. At this point almost all the N₂ in the lung has been replaced by O₂; FRC is calculated from the volume of N₂ in the collected gas. [[K1 s. 54]]' },
    { t: 'Closing capacity is the sum of the residual volume and the closing volume.', d: true, n: 'True. CC is a capacity, i.e. the sum of two volumes: RV + closing volume. It is measured by Fowler\'s method (single-breath N₂ washout). [[K1 s. 55]]' },
    { t: 'Closing capacity increases with age and reaches FRC at a younger age in the supine position than when standing.', d: true, n: 'True. According to the book, CC reaches the level of FRC at age 45 supine and 60 standing; because FRC is lower supine, the crossover occurs earlier. [[K1 s. 55]]' },
  ],
};

const D12_NAV = [
  ['d12-tanim', 'Volumes and capacities'], ['d12-vt', 'Tidal volume on the ventilator'], ['d12-frc', 'Why does FRC matter?'],
  ['d12-etken', 'What changes FRC'], ['d12-preoks', 'Pre-oxygenation'], ['d12-he', 'Gas dilution'],
  ['d12-pleth', 'Body plethysmography'], ['d12-n2', 'N₂ washout'], ['d12-cc', 'Closing capacity'],
  ['d12-p1', 'Part I'], ['d12-p2', 'Part II'], ['d12-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/12'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 2 · Respiratory physiology · Chapter 12', baslik: 'Static lung volumes',
  lede: 'Four volumes and four capacities are numbers that the anaesthetist uses every day. Functional residual capacity (FRC) is the oxygen store during apnoea; closing capacity (CC) is the volume at which the small airways begin to close. [[K1 s. 50–55]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D12_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d12-tanim">
  <h2>The difference between a lung volume and a lung capacity</h2>
  <p class="intro">A lung <b>volume</b> is measured directly (by spirometry or gas dilution); a <b>capacity</b> is the sum of two or more volumes, i.e. a derived value. [[K1 s. 50]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Spirogram: four volumes, four capacities</h3></div>
    <div data-viz="f12_spiro"></div>
    <p class="viz-cap" aria-live="polite">Play the recording or press a term: the range it occupies on the graph, its definition and its value appear. The "What does the spirometer measure?" view separates the volume that the spirometer cannot see. [[K1 s. 50, 52]]</p>
    <p class="viz-foot">Schematic spirogram; values are for a standing 70 kg man [[K1 s. 50]].</p>
  </div>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl f12-tbl">
      <thead><tr><th>Volume or capacity</th><th>Definition or composition</th><th class="num">Standing, 70 kg man</th></tr></thead>
      <tbody>
        <tr><td colspan="3" class="small muted"><b>Four volumes</b> · measured directly [[K1 s. 50]]</td></tr>
        <tr><th>VT <span class="small muted" style="font-weight:500">· Tidal volume</span></th><td>Air inspired with each breath in normal, quiet breathing</td><td class="num">500 mL</td></tr>
        <tr><th>IRV <span class="small muted" style="font-weight:500">· Inspiratory reserve volume</span></th><td>Air that can be inspired in addition to VT</td><td class="num">2500 mL</td></tr>
        <tr><th>ERV <span class="small muted" style="font-weight:500">· Expiratory reserve volume</span></th><td>Additional air that can be expired after a normal tidal expiration</td><td class="num">1500 mL</td></tr>
        <tr><th>RV <span class="small muted" style="font-weight:500">· Residual volume</span></th><td>Air remaining in the lung after maximal expiration</td><td class="num">1500 mL</td></tr>
        <tr><td colspan="3" class="small muted"><b>Four capacities</b> · sums of volumes, derived [[K1 s. 50]]</td></tr>
        <tr><th>FRC <span class="small muted" style="font-weight:500">· Functional residual capacity</span></th><td>RV + ERV</td><td class="num">3000 mL</td></tr>
        <tr><th>IC <span class="small muted" style="font-weight:500">· Inspiratory capacity</span></th><td>VT + IRV</td><td class="num">3000 mL</td></tr>
        <tr><th>VC <span class="small muted" style="font-weight:500">· Vital capacity</span></th><td>ERV + VT + IRV</td><td class="num">4500 mL</td></tr>
        <tr><th>TLC <span class="small muted" style="font-weight:500">· Total lung capacity</span></th><td>RV + ERV + VT + IRV</td><td class="num">6000 mL</td></tr>
      </tbody>
    </table>
  </div>
</section>

<section class="wrap blk ders-sec" id="d12-vt">
  <h2>Clinical relevance: tidal volume in mechanical ventilation</h2>
  <p class="intro">Normal VT is about 500 mL in a 70 kg adult, i.e. 7 mL/kg; on the ventilator the lung can be injured in two ways: by excessive volume and by high pressure. [[K1 s. 51]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Ventilator-associated lung injury: volume and pressure limits</h3></div>
    <div data-viz="f12_vt"></div>
    <p class="viz-cap" aria-live="polite">The scale on the left shows tidal volume (mL/kg), the one in the middle shows airway pressure; the pathway on the right summarises what to do when the protective limits are not enough. Press a marker. [[K1 s. 51]]</p>
    <p class="viz-foot">Schematic; the numbers are from the book [[K1 s. 51]].</p>
  </div>
  <div class="card clin" style="margin-top:16px">
    <p><b>Volutrauma</b> is diffuse alveolar damage caused by overdistension of the lung. The conventionally used tidal volume of 12 mL/kg is now thought to cause volutrauma and lung injury; the low-VT strategy (6 mL/kg) has been adopted in most intensive care units because it reduces mortality in acute respiratory distress syndrome (ARDS). [[K1 s. 51]]</p>
    <p style="margin-top:8px"><b>Barotrauma</b> is damage caused by high airway pressure; to prevent it, peak pressure (Ppeak) is kept below 35 and plateau pressure (Pplat) below 30 cmH₂O. [[K1 s. 51]]</p>
    <p style="margin-top:8px">In a lung with very low compliance (e.g. ARDS) these limits (VT 6 mL/kg, Pplat ≤ 30 cmH₂O) may not provide the alveolar ventilation (V̇A) needed to maintain normocapnia. In this situation, increasing VT or inspiratory pressure would risk further volutrauma and barotrauma. The approach is therefore to accept <b>permissive hypercapnia</b> as part of lung-protective ventilation. [[K1 s. 51]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d12-frc">
  <h2>Why does FRC matter?</h2>
  <p class="intro">FRC is the starting point of tidal breathing: at end-expiration, with the respiratory muscles relaxed, the inward elastic force of the lung parenchyma is exactly equal and opposite to the outward spring of the chest wall (<a href="#/dersler/fizyoloji/07">Chapter 7</a>). [[K1 s. 51]]</p>
  <div class="viz">
    <div class="viz-head"><h3>What would happen without FRC?</h3></div>
    <div data-viz="f12_onem"></div>
    <p class="viz-cap" aria-live="polite">Switch between "FRC present" and "No FRC": compare the size of the alveolus, the PAO₂ curve and the oxygenation of capillary blood. The small graph on the right shows why FRC is mechanically the optimal volume. [[K1 s. 51]]</p>
    <p class="viz-foot">Schematic and not to scale; only the directions are from the book [[K1 s. 51]].</p>
  </div>
  <p style="margin-top:14px">It is important physiologically for three reasons: [[K1 s. 51]]</p>
  <ul style="margin-top:6px">
    <li><b>O₂ buffer.</b> O₂ diffuses continuously from the alveolus into the capillaries. Without FRC, fewer alveoli would remain aerated and the lungs would contain less O₂ and PAO₂ would drop during expiration; capillary blood would be fully oxygenated only intermittently, during inspiration. [[K1 s. 51]]</li>
    <li><b>Prevents alveolar collapse.</b> If expiration continued down to the residual volume the alveoli would collapse. Atelectasis causes V̇/Q̇ mismatch and hypoxaemia; reopening atelectatic alveoli with every breath would markedly increase the work of breathing. [[K1 s. 51]]</li>
    <li><b>Optimal mechanics.</b> Lung compliance is highest and pulmonary vascular resistance is lowest at FRC (Chapter 23). [[K1 s. 51]]</li>
  </ul>
  <p style="margin-top:10px;max-width:78ch">It is critical for the anaesthetist for two reasons: beyond buffering PAO₂ fluctuations in tidal breathing, FRC is the O₂ store during periods of apnoea such as induction; and if it falls below closing capacity (CC), the small airways close and V̇/Q̇ mismatch and hypoxaemia develop. [[K1 s. 51]]</p>
</section>

<section class="wrap blk ders-sec" id="d12-etken">
  <h2>Which factors change FRC?</h2>
  <p class="intro">FRC is not fixed: surgical, anaesthetic and patient-related factors reduce or increase FRC by shifting the balance of the two forces. [[K1 s. 51]]</p>
  <div class="viz">
    <div class="viz-head"><h3>FRC is an equilibrium volume: how do factors shift the balance?</h3></div>
    <div data-viz="f12_denge"></div>
    <p class="viz-cap" aria-live="polite">Choose a position and a factor: when one of the forces changes, the equilibrium point where the two lines cross, i.e. FRC, shifts. [[K1 s. 51–52]]</p>
    <p class="viz-foot">Schematic two-spring model; the forces are not to scale. A numerical value from the book is given only for FRC standing (3000 mL) and supine (about 2000 mL) [[K1 s. 50–52]]; for the other factors only the direction is taken from the book.</p>
  </div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><span class="tag crit">FRC decreases</span>
      <ul style="margin-top:8px">
        <li><b>Position:</b> lying supine alone reduces FRC by 1000 mL. [[K1 s. 51]]</li>
        <li><b>Increased intra-abdominal pressure:</b> obesity, pregnancy, acute abdomen, laparoscopic surgery. [[K1 s. 51]]</li>
        <li><b>Anaesthesia:</b> whether ventilation is spontaneous or controlled. The cause is unknown; it is thought to be related to reduced rib cage muscle tone and loss of physiological positive end-expiratory pressure (PEEP). [[K1 s. 51]]</li>
        <li><b>Young age:</b> neonate, infant and small child. [[K1 s. 51]]</li>
        <li><b>Lung disease:</b> pulmonary fibrosis, pulmonary oedema, atelectasis, ARDS. [[K1 s. 51]]</li>
      </ul>
    </div>
    <div class="card"><span class="tag ok">FRC increases</span>
      <ul style="margin-top:8px">
        <li><b>PEEP:</b> often used to preserve FRC intraoperatively; especially in paediatric anaesthesia and after intubation, when physiological PEEP is lost (<a href="#/dersler/fizyoloji/07">Chapter 7</a>). [[K1 s. 51]]</li>
        <li><b>Emphysema:</b> elastic tissue is destroyed, inward recoil is reduced; the balance is reached at a higher volume and a "barrel chest" develops. [[K1 s. 51–52]]</li>
        <li><b>Increasing age:</b> the elderly have less elastic tissue; FRC increases as in emphysema. [[K1 s. 52]]</li>
        <li><b>Asthma:</b> air trapping and high intrinsic PEEP. [[K1 s. 52]]</li>
      </ul>
    </div>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> In the supine position and when intra-abdominal pressure rises, it is the abdominal contents pushing the diaphragm towards the chest that reduces FRC. In fibrosis, on the other hand, the inward recoil of the stiffened lung is increased.</div>
</section>

<section class="wrap blk ders-sec" id="d12-preoks">
  <h2>Clinical relevance: pre-oxygenation for general anaesthesia</h2>
  <p class="intro">In apnoea the O₂ store in the lung is depleted at the rate of consumption; pre-oxygenation enlarges this store by replacing the N₂ in FRC with O₂. [[K1 s. 52]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Apnoea at FRC: how long does the oxygen store last?</h3></div>
    <div data-viz="f12_apne"></div>
    <p class="viz-cap" aria-live="polite">Choose the inspired gas, FRC and O₂ consumption and start apnoea; "Play pre-oxygenation" shows O₂ replacing N₂. [[K1 s. 52]]</p>
    <p class="viz-foot">Model: store = FRC × alveolar O₂ fraction, time = store ÷ O₂ consumption. The fraction is 0.15 when breathing air (an FRC of 3000 mL gives the book's 450 mL lung store [[K1 s. 30, 50]]) and 0.9 after pre-oxygenation (1800 mL at 2000 mL [[K1 s. 52]]). This simple division gives 1.2 and 7.2 minutes in a supine adult; the book gives about 8 minutes. The blood store and apnoeic oxygenation are not taken into account.</p>
  </div>
  <div class="card clin" style="margin-top:16px">
    <p>A normal supine adult (FRC ≈ 2000 mL) with typical O₂ consumption (250 mL/min) uses up the O₂ in the lungs in a little over 1 minute; in a patient with reduced FRC or increased O₂ consumption critical hypoxaemia develops even faster. [[K1 s. 52]]</p>
    <p style="margin-top:8px">In pre-oxygenation the patient breathes 100% O₂ for a period before induction (traditionally 3 minutes) and the N₂ molecules in FRC are gradually replaced by O₂. The lung of the same patient, with FRC filled with O₂, contains 1800 mL of O₂ (slightly less than 2000 mL because the alveoli also contain CO₂); this store gives about 8 minutes to secure the airway before hypoxaemia begins. [[K1 s. 52]]</p>
    <p style="margin-top:8px">For every five molecules of O₂ consumed, four molecules of CO₂ are produced (respiratory quotient 0.8; Chapter 18); therefore the total volume of the lungs decreases during apnoea. If the airway is open and 100% O₂ is supplied, additional O₂ is drawn into the lung as O₂ is consumed and the time to hypoxaemia is prolonged still further. Delivering O₂ to the lung through a suction catheter during the apnoea test in brainstem death testing is based on this principle. [[K1 s. 52]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d12-he">
  <h2>What can the spirometer not measure? Gas dilution</h2>
  <p class="intro">Because the residual volume stays in the lung even after maximal expiration, it never reaches the spirometer; therefore RV and <b>FRC and TLC</b>, which include it, cannot be measured directly by spirometry, whereas all the other volumes can. FRC is calculated by one of three methods: gas dilution, body plethysmography and multiple-breath N₂ washout. [[K1 s. 52]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Helium dilution step by step</h3></div>
    <div data-viz="f12_he"></div>
    <p class="viz-cap" aria-live="polite">Follow the steps: the valve opens, He is distributed between the lung and the spirometer, C₂ is measured and FRC is calculated. Switch on "Air trapping" and see how the calculation changes. [[K1 s. 53]]</p>
    <p class="viz-foot">Schematic. The spirometer volume (3000 mL) and the initial He concentration (10%) are chosen for the example; the book gives no numbers; the equation is from the book [[K1 s. 53]].</p>
  </div>
  <p style="margin-top:14px;max-width:78ch">The patient breathes helium (He), an inert gas, from a spirometer. According to the book He does not cross the alveolar–capillary barrier; the fall in its concentration is therefore explained by distribution in the lung, not by uptake into the body. At the end of a tidal expiration the spirometer, containing a known concentration of He, is opened to the patient; the patient breathes in and out of it until the He equilibrates and the new concentration in the spirometer is measured. [[K1 s. 52–53]]</p>
  <p style="margin-top:8px;max-width:78ch">Since the number of moles = concentration × volume, the initial amount of He (spirometer volume V₁ × concentration C₁) equals the amount distributed after equilibration over the volume V₁ + FRC (new concentration C₂): [[K1 s. 53]]</p>
  <p style="margin-top:8px;font-size:18px"><b>C₁V₁ = C₂(V₁ + FRC) &nbsp;⇒&nbsp; FRC = V₁ × (C₁ − C₂) / C₂</b></p>
  <p style="margin-top:8px;max-width:78ch">If the spirometer is opened after a full inspiration (at TLC) the calculation gives TLC. The method relies on He equilibrating with all the air in the lung, i.e. on all the airways being open. In air trapping in chronic obstructive pulmonary disease (COPD), part of the alveolar air is not connected with the mouth; He cannot reach these alveoli, they are not included in the calculation and the volume comes out lower than it really is. [[K1 s. 53]]</p>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> In fact He can cross the alveolar–capillary membrane; it is chosen because its solubility in blood is very low, so the amount passing into the blood during the test is negligible.</div>
</section>

<section class="wrap blk ders-sec" id="d12-pleth">
  <h2>How is FRC calculated by body plethysmography?</h2>
  <p class="intro">Unlike gas dilution, body plethysmography measures all the gas in the lung, including gas trapped behind closed airways. Its principle is <b>Boyle's law</b>: at constant temperature, the volume of a fixed mass of gas is inversely proportional to its absolute pressure (P × V = constant). [[K1 s. 53–54]]</p>
  <div class="viz">
    <div class="viz-head"><h3>The body box: Boyle's law twice</h3></div>
    <div data-viz="f12_pleth"></div>
    <p class="viz-cap" aria-live="polite">Follow the steps: the shutter closes and the patient tries to inspire against the closed mouthpiece; mouth pressure falls while box pressure rises. First ΔV is calculated for the box, then FRC for the lung. [[K1 s. 54]]</p>
    <p class="viz-foot">Schematic. The box gas volume (500 L), ΔV and the initial pressure (101.3 kPa) are chosen for the example; the equations are from the book [[K1 s. 54]]. Pressures are absolute; the real changes are very small. Because there is no airflow when the shutter is closed, the model takes mouthpiece pressure as equal to alveolar pressure.</p>
  </div>
  <p style="margin-top:14px;max-width:78ch">The patient sits in a large airtight box (the "body box") and breathes through a mouthpiece with a shutter and a pressure transducer; there is also a pressure transducer in the wall of the box. At the end of a normal expiration, when the lung is at FRC, the shutter closes. When the patient tries to breathe in against the closed mouthpiece the anteroposterior diameter of the chest increases and the gas in the lung expands; the volume of gas surrounding the patient in the box decreases by the same amount and the pressure in the airtight box rises; the transducer in the wall measures this rise. [[K1 s. 53–54]]</p>
  <div class="cols" style="margin-top:12px">
    <div class="card"><span class="tag basic">Box first</span><p style="margin-top:8px">The box pressure P₁ and volume V₁ before the shutter closes and the box pressure P₂ after the inspiratory effort are measured; from these the change in volume in the box, ΔV, is calculated: [[K1 s. 54]]</p><p style="margin-top:8px;font-size:17px"><b>P₁V₁ = P₂(V₁ − ΔV)</b></p></div>
    <div class="card"><span class="tag basic">Then the lung</span><p style="margin-top:8px">Mouthpiece pressure is P₃ at first and P₄ after the effort; the increase in volume in the lung equals the decrease in box gas volume (ΔV). In practice a computer does all the calculations. [[K1 s. 54]]</p><p style="margin-top:8px;font-size:17px"><b>P₃ × FRC = P₄(FRC + ΔV) &nbsp;⇒&nbsp; FRC = P₄ΔV / (P₃ − P₄)</b></p></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d12-n2">
  <h2>How is FRC calculated by multiple-breath nitrogen washout?</h2>
  <p class="intro">While the patient breathes 100% O₂, the N₂ in the lung is expired breath by breath and collected; FRC is calculated from the amount of N₂ collected. [[K1 s. 54–55]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Multiple-breath N₂ washout</h3></div>
    <div data-viz="f12_n2"></div>
    <p class="viz-cap" aria-live="polite">Play the washout: the fraction of N₂ expired with each breath falls and the collected N₂ volume rises; when the fraction falls below 1% the test ends and FRC is calculated. [[K1 s. 54]]</p>
    <p class="viz-foot">Schematic: ideal mixing, no dead space, tidal volume 500 mL [[K1 s. 50]]; the initial N₂ fraction is 79%, as in dry air [[K1 s. 54]]. The calculation uses the corrected equation in the note below.</p>
  </div>
  <p style="margin-top:14px;max-width:78ch">Normally N₂ makes up 79% of dry inspired air. There is an N₂ analyser in the expiratory limb of the spirometer circuit. The patient first breathes room air; at the end of a tidal expiration (at FRC) the inspired gas is switched to 100% O₂. Starting from the next exhalation, all the expired gas passes through the analyser and is collected; as the patient breathes, the N₂ in the lung is replaced by O₂. [[K1 s. 54]]</p>
  <p style="margin-top:8px;max-width:78ch">The test ends when the expired N₂ falls below 1%, i.e. when all the N₂ in the lung has been replaced by O₂. The total volume of expired N₂ is the volume of the collected gas × the N₂ concentration in it. Like gas dilution, this method underestimates the volume when there is gas trapping. It is different from single-breath N₂ washout (Fowler's method, <a href="#/dersler/fizyoloji/11">Chapter 11</a>), which measures anatomical dead space and CC. [[K1 s. 54]]</p>
  <div class="note plain" style="margin-top:12px"><b>Atlas note (book error).</b> The book gives the equation as FRC = total expired N₂ volume × [N₂]f / [N₂]i ([N₂]f is the final and [N₂]i the initial N₂ fraction); from conservation of the amount of N₂ the correct form is <b>FRC = V(N₂) / ([N₂]i − [N₂]f) ≈ V(N₂) / [N₂]i</b>. For example, when FRC is 3000 mL, washing out from 0.79 to 0.01 collects 2340 mL of N₂ and 2340 ÷ 0.78 = 3000 mL; the form in the book gives about 30 mL. [[K1 s. 55]]</div>
</section>

<section class="wrap blk ders-sec" id="d12-cc">
  <h2>Closing capacity (CC) and emergency anaesthesia</h2>
  <p class="intro">Closing capacity is the lung volume at which the small airways at the lung bases begin to close during expiration; as long as it stays below FRC it causes no problem, but once it exceeds FRC the airways close during tidal breathing. [[K1 s. 55]]</p>
  <div class="viz">
    <div class="viz-head"><h3>When does CC exceed FRC?</h3></div>
    <div data-viz="f12_kapanma"></div>
    <p class="viz-cap" aria-live="polite">Change age and position, add factors that reduce FRC or press "RSI case"; look at which level of airways closes in the lung on the right. [[K1 s. 55]]</p>
    <p class="viz-foot">Schematic; the vertical axis is not to scale. From the book: the increase of CC with age, its reaching FRC at age 45 supine and 60 standing, and the start of closure in the basal airways [[K1 s. 55]]; the direction of the factors that reduce FRC [[K1 s. 51]]. The increase of FRC with age [[K1 s. 52]] is not shown in the model.</p>
  </div>
  <p style="margin-top:14px;max-width:78ch">The lung is affected by gravity: in an upright person the parenchyma is more stretched at the apices and more compressed at the bases. The compressed basal airways have a small radius; in active expiration they are the first to close and V̇/Q̇ mismatch begins. The volume at which this happens is CC; as a capacity it is the sum of two volumes: <b>residual volume + closing volume</b>. It is measured by Fowler's method (single-breath N₂ washout, <a href="#/dersler/fizyoloji/11">Chapter 11</a>). [[K1 s. 55]]</p>
  <p style="margin-top:8px;max-width:78ch">In a young, healthy adult CC is well below FRC. CC exceeds FRC in two ways: FRC is lower than normal (for the reasons above; e.g. in the neonate) or CC is increased (it increases with age; it reaches FRC at age 45 supine and 60 standing). Then the airways close during normal tidal breathing; the result is V̇/Q̇ mismatch and hypoxaemia. Reopening of the closed airways with every inspiration markedly increases the work of breathing; this is one of the factors that predispose the elderly and very young children to respiratory failure. [[K1 s. 55]]</p>
  <div class="card clin" style="margin-top:16px">
    <span class="tag clin">Clinical relevance · emergency anaesthesia</span>
    <p style="margin-top:8px">In a 65-year-old supine patient with an acute abdomen awaiting rapid sequence induction (RSI) for emergency laparotomy, FRC is markedly reduced (supine position, acute abdomen) and CC is increased (at 65 it routinely exceeds FRC). Even without taking into account comorbidities such as COPD or obesity, the small airways close during tidal breathing and V̇/Q̇ mismatch develops. [[K1 s. 55]]</p>
    <p style="margin-top:8px">At least 3 minutes of 100% O₂ should be given before RSI; to maximise FRC, pre-oxygenation and induction can be done with the patient in a 45° sitting position. If pre-oxygenation is inadequate, rapid and profound hypoxaemia is expected. High-flow nasal oxygen maintains oxygenation throughout apnoea and attempts at laryngoscopy. [[K1 s. 55]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d12-p1">
  <h2>In Part I</h2>
  <p class="intro">In MTF questions this chapter is mostly tested through numbers and directions: the values and composition of the four volumes and four capacities, what the spirometer cannot measure (RV, FRC, TLC), the factors that decrease and increase FRC, key figures for pre-oxygenation, how each of the three measurement methods works and how air trapping affects the results, the definition of CC and the ages at which it reaches FRC. The questions below were written for this atlas; the explanation of each statement is linked to its page in the book.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz12-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz12-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz12-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d12-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Draw the lung volumes and capacities on a spirogram. What is functional residual capacity, why is it important for the anaesthetist and how is it measured?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Definition and numbers.</b> A volume is measured directly; a capacity is the sum of two or more volumes. VT 500, IRV 2500, ERV 1500, RV 1500 mL; FRC 3000, IC 3000, VC 4500, TLC 6000 mL (standing, 70 kg man). [[K1 s. 50]]</li>
    <li><b>Draw the spirogram.</b> Quiet breaths, one maximal inspiration and one maximal expiration; write the volumes on one side and the capacities on the other. State that RV never reaches the spirometer and that RV, FRC and TLC therefore cannot be measured by spirometry. [[K1 s. 50, 52]]</li>
    <li><b>The physiology of FRC.</b> The starting point of tidal breathing: inward elastic recoil and the outward spring of the chest wall are equal and opposite. Three roles: O₂ buffer, prevention of alveolar collapse, highest compliance and lowest PVR. [[K1 s. 51]]</li>
    <li><b>For the anaesthetist.</b> O₂ store in apnoea: supine FRC ≈ 2000 mL, VO₂ 250 mL/min; a little over 1 minute when breathing air, about 8 minutes after pre-oxygenation (1800 mL O₂). In apnoea the lung volume shrinks (RQ 0.8); O₂ is drawn in through an open airway. If FRC falls below CC the small airways close. [[K1 s. 51–52]]</li>
    <li><b>What changes FRC.</b> Decreases: supine (1000 mL), raised intra-abdominal pressure, anaesthesia (spontaneous or controlled), young age, lung disease. Increases: PEEP, emphysema, increasing age, asthma. [[K1 s. 51–52]]</li>
    <li><b>Measurement.</b> Helium dilution: C₁V₁ = C₂(V₁ + FRC). Body plethysmography: Boyle's law first for the box (ΔV), then for the lung: FRC = P₄ΔV/(P₃ − P₄). Multiple-breath N₂ washout: until the expired N₂ falls below 1%. In air trapping, helium dilution and N₂ washout underestimate, whereas plethysmography measures all the gas. [[K1 s. 52–55]]</li>
    <li><b>Finish with CC.</b> CC = RV + closing volume; the basal airways close first. CC increases with age (it reaches FRC at age 45 supine and 60 standing). A 65-year-old RSI patient with an acute abdomen: FRC low, CC high; at least 3 minutes of pre-oxygenation, 45° sitting position, high-flow nasal oxygen. [[K1 s. 55]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Here the most productive drawing is the spirogram: lung volume (L) on the vertical axis, time on the horizontal axis; quiet breaths, maximal inspiration and maximal expiration. Mark the volumes and capacities with their numbers, show RV hatched and write "spirometer cannot see". If an elderly patient is asked about, add CC to the same graph as a dashed line above FRC.</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why can RV not be measured by spirometry? Why do helium dilution and plethysmography give different results in a patient with COPD? Why does mouth pressure reflect alveolar pressure in plethysmography? Why does anaesthesia reduce FRC? Why does lung volume shrink in apnoea? Why is closing capacity important in the elderly patient? What are the limits of lung-protective ventilation? All the answers are in the sections above. [[K1 s. 50–55]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d12-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>A volume is measured directly; a capacity is the sum of two or more volumes. Standing 70 kg man: VT 500, IRV 2500, ERV 1500, RV 1500 mL; FRC 3000, IC 3000, VC 4500, TLC 6000 mL. [[K1 s. 50]]</li>
    <li>Normal VT ≈ 7 mL/kg. Lung-protective ventilation: VT 6 mL/kg (conventional 12 mL/kg), Ppeak &lt; 35 and Pplat &lt; 30 cmH₂O, permissive hypercapnia if necessary; low VT reduces mortality in ARDS. [[K1 s. 51]]</li>
    <li>FRC is the volume at which inward elastic recoil and the outward spring of the chest wall are equal: O₂ buffer, prevents alveolar collapse, compliance highest and PVR lowest; it is the O₂ store in apnoea. [[K1 s. 51]]</li>
    <li>Factors that decrease FRC: supine position (1000 mL), raised intra-abdominal pressure, anaesthesia (spontaneous or controlled), young age, lung disease. Factors that increase it: PEEP, emphysema, increasing age, asthma. [[K1 s. 51–52]]</li>
    <li>In a supine adult (FRC ≈ 2000 mL, VO₂ 250 mL/min) the O₂ in the lung runs out in a little over 1 minute when breathing air; after 3 minutes of 100% O₂ the store is ≈ 1800 mL and buys about 8 minutes. Because RQ is 0.8, lung volume shrinks in apnoea; additional O₂ is drawn in through an open airway. [[K1 s. 52]]</li>
    <li>Spirometry cannot measure RV or either capacity that includes it (FRC and TLC). Helium dilution (C₁V₁ = C₂(V₁ + FRC)) and multiple-breath N₂ washout underestimate in air trapping; body plethysmography (Boyle: FRC = P₄ΔV/(P₃ − P₄)) also measures trapped gas. [[K1 s. 52–54]]</li>
    <li>N₂ washout ends when the expired N₂ falls below 1%; FRC = collected N₂ volume ÷ ([N₂]i − [N₂]f) (the equation in the book is misprinted; Atlas note). [[K1 s. 54–55]]</li>
    <li>CC = RV + closing volume; the basal airways close first. CC increases with age and reaches FRC at age 45 supine and 60 standing; in the neonate CC exceeds FRC because FRC is low. In a 65-year-old patient with an acute abdomen, before RSI: at least 3 minutes of pre-oxygenation, 45° sitting position and high-flow nasal oxygen. [[K1 s. 55]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="12"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/11">← Chapter 11 · Ventilation and dead space</a>
    <a href="#/dersler/fizyoloji/13">Next: Chapter 13 · Spirometry →</a>
  </nav>
</section>`,
};
