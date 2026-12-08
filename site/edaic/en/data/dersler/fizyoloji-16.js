/* Fizyoloji Bölüm 16 · Akciğerde ventilasyon–perfüzyon zonları (K1 İngilizce baskı s. 71–73).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır (komşu bölümlerden alınan sayılar kendi sayfalarıyla). */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz16-1'] = {
  no: 1, kok: 'For the West zones of the upright lung:', kagit: 'Paper A · physiology, Chapter 16', kaynak: '[[K1 s. 71]]',
  onermeler: [
    { t: 'Zone 1 lies at the base of the lung.', d: false, n: 'False. Zones are numbered from top to bottom: zone 1 is at the apex and zone 3 at the base. [[K1 s. 71]]' },
    { t: 'In zone 3, both pulmonary arterial pressure and pulmonary venous pressure are higher than alveolar pressure.', d: true, n: 'True. In zone 3, Pa > Pv > PA; the capillary stays open throughout the cardiac cycle. [[K1 s. 71]]' },
    { t: 'In zone 2, capillary blood flow is determined by the arterial–venous pressure difference.', d: false, n: 'False. In zone 2, alveolar pressure exceeds venous pressure and compresses the venous end of the capillary; flow is determined by the arterial–alveolar pressure difference. The arterial–venous difference is the determinant in zone 3. [[K1 s. 71]]' },
    { t: 'In zone 3, capillary blood flow is continuous throughout the cardiac cycle.', d: true, n: 'True. Because arterial and venous pressures stay above alveolar pressure, flow continues in both systole and diastole. [[K1 s. 71–72]]' },
    { t: 'In the healthy lung, the region between the apex and the hilum behaves like zone 2.', d: true, n: 'True. In the healthy lung, the region below the hilum behaves like zone 3 and the region between apex and hilum like zone 2; zone 1 is absent in the normal lung. [[K1 s. 71]]' },
  ],
};
VERI.sorular['fiz16-2'] = {
  no: 2, kok: 'For West zone 1:', kagit: 'Paper A · physiology, Chapter 16', kaynak: '[[K1 s. 71–72]]',
  onermeler: [
    { t: 'Alveolar pressure is higher than systolic pulmonary arterial pressure.', d: true, n: 'True. In zone 1, PA > Pa > Pv: alveolar pressure exceeds even systolic pulmonary arterial pressure and the capillary is completely compressed. [[K1 s. 71]]' },
    { t: 'It is found at the apex in a healthy, unanaesthetised, spontaneously breathing adult.', d: false, n: 'False. In a healthy, unanaesthetised person, alveolar pressure is close to atmospheric pressure (0 ± 2 cmH₂O) and does not exceed systolic pulmonary arterial pressure; zone 1 is absent in the normal lung. [[K1 s. 71–72]]' },
    { t: 'It can appear in haemorrhagic shock.', d: true, n: 'True. When pulmonary arterial pressure falls abnormally, even a normal alveolar pressure can exceed it. [[K1 s. 72]]' },
    { t: 'The V̇/Q̇ ratio is low because the apical alveoli are not ventilated.', d: false, n: 'False. Perfusion stops but the apical alveoli continue to be ventilated; the V̇/Q̇ ratio is high and alveolar dead space is large. [[K1 s. 71]]' },
    { t: 'Alveoli in zone 1 create a right-to-left shunt.', d: false, n: 'False. Zone 1 alveoli are ventilated but not perfused: this is alveolar dead space, and the ventilation to those alveoli is wasted. Right-to-left shunt arises in low V̇/Q̇ regions, where perfusion exceeds ventilation. [[K1 s. 69, 72]]' },
  ],
};
VERI.sorular['fiz16-3'] = {
  no: 3, kok: 'For measurement of pulmonary capillary wedge pressure (PCWP) with a pulmonary artery catheter (PAC):', kagit: 'Paper A · physiology, Chapter 16', kaynak: '[[K1 s. 72–73]]',
  onermeler: [
    { t: 'For an accurate measurement, the catheter tip must be wedged in a pulmonary artery branch in West zone 2.', d: false, n: 'False. The tip must be wedged in zone 3: an uninterrupted, static column of blood extending to the left atrium is present only in zone 3, where capillary flow is continuous. [[K1 s. 72]]' },
    { t: 'There must be an uninterrupted, static column of blood between the catheter and the left atrium.', d: true, n: 'True. The measured pressure can reflect left atrial pressure only if this column is present. [[K1 s. 72]]' },
    { t: 'Because most pulmonary blood flow goes to zone 3, the tip of a flow-directed catheter usually comes to lie in zone 3.', d: true, n: 'True. Because the catheter is floated by blood flow, it tends to go where flow is greatest, that is, to zone 3. [[K1 s. 72]]' },
    { t: 'A rise in PCWP of more than 25% when PEEP is increased by 10 cmH₂O confirms that the tip is in zone 3.', d: false, n: 'False. The opposite: in the bedside test given in the book, a rise of more than 25% suggests that the tip is probably not in zone 3. Outside zone 3 the reading follows alveolar pressure and is therefore markedly affected by the PEEP increase (Atlas note). [[K1 s. 73]]' },
    { t: 'When the balloon tip is inflated, it is carried by blood flow through the right ventricle and wedges in a branch of the pulmonary arterial tree.', d: true, n: 'True. When the balloon is inflated, the catheter is "floated" by the flow through the right ventricle into the pulmonary arterial tree and wedges in a branch. [[K1 s. 72]]' },
  ],
};

const D16_NAV = [
  ['d16-west', 'West zones'], ['d16-neden', 'Why do pressures vary with height?'], ['d16-zon1', 'When does zone 1 occur?'], ['d16-pac', 'PAC and PCWP'],
  ['d16-p1', 'Part I'], ['d16-p2', 'Part II'], ['d16-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/16'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 2 · Respiratory physiology · Chapter 16', baslik: 'Ventilation–perfusion zones in the lung',
  lede: 'In the upright lung, the order of pulmonary arterial, pulmonary venous and alveolar pressures changes with height; this order determines whether capillary flow is continuous, systolic only, or absent. The chapter covers West\'s three zones, the clinical situations in which zone 1 appears, and why the tip of a pulmonary artery catheter must lie in zone 3. [[K1 s. 71–73]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D16_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d16-west">
  <h2>West zones: three pressures, three zones</h2>
  <p class="intro">West divided the upright lung into three vertical zones, numbered 1 at the apex to 3 at the base; in each zone the order of pulmonary arterial (Pa), pulmonary venous (Pv) and alveolar (PA, capital A) pressures, and therefore capillary flow, is different. [[K1 s. 71]]</p>

  <div class="viz">
    <div class="viz-head"><h3>One capillary, three zones: flow through the cardiac cycle</h3></div>
    <div data-viz="f16_kapiller"></div>
    <p class="viz-cap"><b>Start at the base, zone 3:</b> pressure at both ends of the capillary exceeds alveolar pressure, so the capillary remains open and flow continues throughout the cycle. Then select the other zones. [[K1 s. 71]]</p>
    <p class="viz-foot">Schematic model; values are from the West model in the zone map below. The cycle is slowed down; the alveolar pressure in zone 1 (22 cmH₂O) is an example.</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>The rule is simple: if alveolar pressure exceeds a vascular pressure, it compresses the capillaries there. In zone 2 it compresses the venous end and flow is now determined by Pa − PA; because systolic Pa is above and diastolic Pa is below alveolar pressure, blood passes only in systole. This intermittent flow causes a mismatch between ventilation and perfusion: V̇/Q̇ rises, alveolar dead space increases and part of the ventilation is wasted. [[K1 s. 71]]</p>
  </div>
  <div class="tbl-wrap" style="margin:12px 0 10px">
    <table class="tbl">
      <thead><tr><th>Zone</th><th>Pressure order</th><th>Capillary · flow</th><th>Determinant of flow</th><th>V̇/Q̇</th><th>In the healthy lung</th></tr></thead>
      <tbody>
        <tr><th>1</th><td style="white-space:nowrap">PA &gt; Pa &gt; Pv</td><td>completely compressed · none</td><td>—</td><td>high: ventilation continues, no perfusion</td><td>absent</td></tr>
        <tr><th>2</th><td style="white-space:nowrap">Pa &gt; PA &gt; Pv</td><td>venous end compressed · systole only</td><td>Pa − PA</td><td>high</td><td>between apex and hilum</td></tr>
        <tr><th>3</th><td style="white-space:nowrap">Pa &gt; Pv &gt; PA</td><td>open · continuous</td><td>Pa − Pv (generated by the right ventricle)</td><td>—</td><td>below the hilum</td></tr>
      </tbody>
    </table>
  </div>
  <div class="blk-body">
    <p>In the upright position, both ventilation and perfusion increase from top to bottom; this was formerly attributed to gravity alone (the gravitational model), but the structural similarity of the pulmonary arteries and bronchioles is now thought to contribute as well (Chapter 15). In developing this model, West assumed that capillary flow depends on the gas pressure in the alveolus; this matters in anaesthesia because positive-pressure ventilation changes alveolar pressure markedly. [[K1 s. 71]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> When describing zone 2, the book states that the V̇/Q̇ ratio is high "in zone 3"; the context and the book's figure show that this means zone 2 (flow is continuous in zone 3). [[K1 s. 71–72]]</div>

  <div class="viz" style="margin-top:16px">
    <div class="viz-head"><h3>Which zone? Find the zone from three pressures</h3></div>
    <div data-viz="f16_zonbul"></div>
    <p class="viz-cap">In each example, rank the three pressures (cmH₂O, atlas example) and choose the zone. [[K1 s. 71]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d16-neden">
  <h2>Why do the pressures change with height?</h2>
  <p class="intro">The book attributes the zones to the lung's own weight: alveoli at the base stretch only slightly under this weight, whereas those at the apex stretch much more. [[K1 s. 71]]</p>

  <div class="viz">
    <div class="viz-head"><h3>The suspended lung: alveolar stretch and the blood column</h3></div>
    <div data-viz="f16_agirlik"></div>
    <p class="viz-cap">The lung hangs from the large airways: basal alveoli are small and lie on the compliant part of the pressure–volume curve; higher up they are pulled open and become stiffer, and at the apex they are most distended. The blood column on the right is the vascular side: in a 30 cm lung the apex-to-base difference is 30 cmH₂O (22 mmHg), whereas mean pulmonary arterial pressure is only 15 mmHg. [[K1 s. 68, 71]]</p>
    <p class="viz-foot">Static diagram; alveolar sizes are not to scale, and the zone boundary is drawn at the hilum as in the book [[K1 s. 71]].</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>According to the book, the small basal alveoli exert very little external (extramural) pressure on the vessels; both vascular pressures stay above alveolar pressure (zone 3). In alveoli that are stretched towards the top, alveolar and external pressure increase: first they can exceed venous pressure (zone 2), and at the apex, with the weight of the whole lung, even systolic pulmonary arterial pressure (zone 1). [[K1 s. 71]]</p>
    <p>In the low-pressure pulmonary circulation this hydrostatic difference is large. During exercise pulmonary arterial pressure rises and blood is distributed more evenly; in the supine position the posterior regions receive more blood flow, and in the lateral position the dependent lung receives more. [[K1 s. 68]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> In the classical West model, when there is no airflow alveolar pressure is the same everywhere in the lung; it is the vascular pressures that change with height (above the hilum they fall by ≈ 1 cmH₂O per centimetre, below it they rise) [[K1 s. 68]]. The zones are separated where these sloping lines cross the constant alveolar pressure; the map below was drawn with this model.</div>
</section>

<section class="wrap blk ders-sec" id="d16-zon1">
  <h2>When does zone 1 appear?</h2>
  <p class="intro">Zone 1 is normally absent; it appears if pulmonary arterial pressure falls abnormally or alveolar pressure rises abnormally. [[K1 s. 72]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Zone map: change the pressures and the boundaries shift</h3></div>
    <div data-viz="f16_zonlar"></div>
    <p class="viz-cap"><b>Normal, spontaneous breathing:</b> no zone 1; the region near the apex is zone 2, and most of the lung is zone 3. Try <b>Haemorrhagic shock</b>, <b>PPV</b> and <b>Shock + PPV</b>: zone 1 expands downwards from the apex. [[K1 s. 71–72]]</p>
    <p class="viz-foot">Schematic West model: lung 30 cm, 1 cmH₂O/cm [[K1 s. 68]], hilum in the middle; at the hilum Pa 25/8 (mean 15), Pv 5 mmHg [[K1 s. 146]], PA ≈ 0 [[K1 s. 72]]; the other numbers are examples. In the model, in the lower part of zone 2 diastolic Pa also exceeds PA, so flow is continuous; the zone 2/3 boundary lies slightly above the hilum (in the book, at the level of the hilum [[K1 s. 71]]).</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>In a healthy, unanaesthetised person, alveolar pressure is close to atmospheric pressure (0 ± 2 cmH₂O with breathing) and does not exceed systolic pulmonary arterial pressure. When pulmonary arterial pressure falls (haemorrhagic shock), even a normal alveolar pressure can exceed it; alveolar pressure can also rise abnormally during positive-pressure ventilation or with the high intrinsic PEEP of acute severe asthma. [[K1 s. 72]]</p>
    <p>In zone 1 alveolar dead space increases and ventilation is wasted; in acute severe asthma, the increased respiratory effort needed to compensate for this can precipitate respiratory failure. [[K1 s. 72]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d16-pac">
  <h2>Clinical importance: the pulmonary artery catheter and wedge pressure</h2>
  <p class="intro">For accurate measurement of pulmonary capillary wedge pressure (PCWP), the tip of the pulmonary artery catheter (PAC) must be wedged in a branch in West zone 3. [[K1 s. 72]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Which zone is the catheter tip in? The PEEP test</h3></div>
    <div data-viz="f16_pac"></div>
    <p class="viz-cap"><b>Tip in the lower lobe, zone 3:</b> the blood column to the left atrium is uninterrupted. Select a different catheter tip position, increase PEEP by 10 cmH₂O and watch how PCWP changes. [[K1 s. 72–73]]</p>
    <p class="viz-foot">Schematic model: left atrium 5 mmHg [[K1 s. 98]], starting PEEP 5 cmH₂O, reading at end-expiration, 1 cmH₂O/cm [[K1 s. 68]]; the effect of PEEP on pleural and left atrial pressure was ignored.</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>PCWP is one of the main pressures measured with a PAC: the balloon tip is inflated and the catheter is "floated" by the flow from the right ventricle into the pulmonary arterial tree until it wedges in a branch. An uninterrupted, static column of blood is needed between the catheter and the left atrium; this exists only in zone 3, where capillary flow is continuous. Because most pulmonary blood flow goes to zone 3, the flow-directed tip usually comes to lie in the right place. [[K1 s. 72]]</p>
  </div>
  <div class="card clin" style="margin-top:14px">
    <span class="tag clin">Bedside test</span>
    <p style="margin-top:8px">Increase PEEP by 10 cmH₂O: if PCWP rises by more than 25%, the tip is probably not in zone 3. [[K1 s. 73]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> Outside zone 3 the capillaries in between are compressed and the reading follows alveolar pressure rather than left atrial pressure (in the model: alveolar pressure at the tip + the tip-to-left-atrium hydrostatic difference); this is why a PEEP increase is transmitted to the reading. PEEP itself can also push the zone 3 boundary downwards and leave a tip in zone 2.</div>
</section>

<section class="wrap blk ders-sec" id="d16-p1">
  <h2>In Part I</h2>
  <p class="intro">In MTF questions this chapter is most often tested through pressure orders and their consequences: which pressure is greatest in which zone, which difference determines flow, whether flow is continuous or intermittent, when zone 1 appears and why it creates dead space rather than shunt, where the catheter tip must be for PCWP measurement and how this is tested. The questions below were written for this atlas; the explanation of each statement is linked to its page in the book.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz16-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz16-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz16-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d16-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"Describe the West zones of the lung with a drawing. In which situations does zone 1 appear, and what is its importance in anaesthesia and intensive care?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Framework.</b> In the upright position, ventilation and perfusion increase from top to bottom. West's gravitational model assumes that capillary flow depends on the gas pressure in the alveolus; the upright lung is divided into three vertical zones (1 at the apex, 3 at the base); three pressures: Pa, Pv and alveolar pressure PA. [[K1 s. 71]]</li>
    <li><b>Why do the pressures differ?</b> The pulmonary circulation is low-pressure (mean 15 mmHg); in a 30 cm lung the apex-to-base hydrostatic difference is 30 cmH₂O (22 mmHg); alveolar pressure is close to atmospheric pressure (0 ± 2 cmH₂O). The book also describes alveolar stretch increasing towards the top; in the West model alveolar pressure is the same everywhere and it is the vascular pressures that change (Atlas note). [[K1 s. 68, 71–72]]</li>
    <li><b>Zone 3: start from the base.</b> Pa &gt; Pv &gt; PA; capillary open, flow determined by Pa − Pv and continuous; below the hilum in the healthy lung. [[K1 s. 71]]</li>
    <li><b>Zone 2.</b> Pa &gt; PA &gt; Pv; the venous end is compressed and flow is determined by Pa − PA; systolic Pa exceeds alveolar pressure but diastolic Pa does not, so blood passes only in systole; V̇/Q̇ rises and alveolar dead space increases; between apex and hilum. [[K1 s. 71]]</li>
    <li><b>Zone 1.</b> PA &gt; Pa &gt; Pv; the capillary closes completely, perfusion stops and ventilation continues; V̇/Q̇ high, alveolar dead space; absent in the healthy lung. [[K1 s. 71]]</li>
    <li><b>When does zone 1 occur?</b> When Pa is low (haemorrhagic shock) or PA is high (positive-pressure ventilation, high intrinsic PEEP in acute severe asthma). Result: dead space and wasted ventilation; in asthma the increased effort can precipitate respiratory failure. [[K1 s. 72]]</li>
    <li><b>Finish with the clinical link: the PAC.</b> For PCWP the tip must be wedged in zone 3 (uninterrupted, static blood column to the left atrium); because most flow goes to zone 3, the tip usually lies there; if PCWP rises by more than 25% when PEEP is increased by 10 cmH₂O, the tip is probably not in zone 3. [[K1 s. 72–73]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Here the most efficient drawing is the diagram in which the upright lung is divided into three horizontal strips: in each strip a capillary passes between two alveoli, with Pa on its left, Pv on its right and alveolar pressure PA above and below. The capillary is drawn closed in zone 1, narrowed at its venous end in zone 2 and open in zone 3. Write the pressure order beside each strip and add an arrow at the side showing blood flow increasing from top to bottom.</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why is zone 1 absent in the healthy lung? Which pressure difference determines flow in zone 2? How do positive-pressure ventilation and PEEP shift the zones? Why is zone 1 dead space rather than shunt? How does the distribution of perfusion change in the supine and lateral positions and during exercise? How would you check at the bedside whether the PAC tip is in zone 3? All the answers are above. [[K1 s. 68, 71–73]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d16-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>In the upright lung, ventilation and perfusion increase from top to bottom; besides gravity, the structural similarity of airway and vascular branching also contributes. [[K1 s. 70–71]]</li>
    <li>The West model: capillary flow depends on the gas pressure in the alveolus; the upright lung is divided into three vertical zones, from 1 at the apex to 3 at the base. [[K1 s. 71]]</li>
    <li>Zone 3: Pa &gt; Pv &gt; PA; flow determined by Pa − Pv, continuous throughout the cycle; below the hilum in the healthy lung. [[K1 s. 71]]</li>
    <li>Zone 2: Pa &gt; PA &gt; Pv; the venous end is compressed, flow is determined by Pa − PA and blood passes only in systole; V̇/Q̇ and alveolar dead space increase; between apex and hilum. [[K1 s. 71]]</li>
    <li>Zone 1: PA &gt; Pa &gt; Pv; no perfusion, ventilation continues; V̇/Q̇ high, alveolar dead space; absent in the healthy lung. [[K1 s. 71]]</li>
    <li>The zones are created by the apex-to-base hydrostatic difference of about 30 cmH₂O (22 mmHg) in the low-pressure pulmonary circulation; when there is no airflow, alveolar pressure is the same everywhere (Atlas note). [[K1 s. 68]]</li>
    <li>Zone 1 forms when Pa falls (haemorrhagic shock) or PA rises (positive-pressure ventilation, intrinsic PEEP in acute severe asthma) and wastes ventilation. [[K1 s. 72]]</li>
    <li>For PCWP the catheter tip must be in zone 3; if PCWP rises by more than 25% when PEEP is increased by 10 cmH₂O, the tip is probably not in zone 3. [[K1 s. 72–73]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="16"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/15">← Chapter 15 · Ventilation–perfusion relationships</a>
    <a href="#/dersler/fizyoloji/17">Next: Chapter 17 · Oxygen delivery and demand →</a>
  </nav>
</section>`,
};
