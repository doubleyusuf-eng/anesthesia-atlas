VERI.sorular = VERI.sorular || {};
(() => {
  const soru = (no, kok, kaynak, onermeler) => ({
    no, kok, kagit: 'Paper B · Intensive care', kaynak, onermeler: onermeler.map(([t,d,n]) => ({t,d,n}))
  });
  VERI.sorular['yb05a-1'] = soru(1,'Indications for oxygen therapy and monitoring','[[K7 s. 2505–2509]]',[
    ['The PaO₂ threshold for starting oxygen is the same in the neonate and the adult.',false,'In the book the threshold is below 50 mmHg in the neonate and below 60 mmHg in the adult. [[K7 s. 2505]]'],
    ['Positive pressure may be needed to reopen collapsed alveoli.',true,'Increasing the oxygen concentration alone may not be enough. [[K7 s. 2505]]'],
    ['With a nasal cannula, a constant inlet flow gives a constant FiO₂.',false,'As the patient\'s inspiratory flow changes, the amount of room air added to the mixture changes. [[K7 s. 2506–2508]]'],
    ['Supplemental oxygen is recommended before bronchoscopy.',true,'Bronchoscopy can cause arterial desaturation. [[K7 s. 2506]]'],
    ['In infants the cannula flow is kept the same as in adults.',false,'Because the infant\'s minute ventilation is low, the flow is reduced proportionally. [[K7 s. 2509]]']
  ]);
  VERI.sorular['yb05a-2'] = soru(2,'Reservoir and air entrainment','[[K7 s. 2510–2514]]',[
    ['The reservoir bag should stay partly full during inspiration.',true,'For this purpose the oxygen inflow is kept high enough. [[K7 s. 2510]]'],
    ['The appearance of a self-inflating bag confirms the oxygen supply.',false,'The bag looks the same even when it draws in room air. [[K7 s. 2511]]'],
    ['FiO₂ can rise when the air entrainment ports of a Venturi adapter are covered.',true,'Closing the openings reduces the amount of air entering the mixture. [[K7 s. 2512–2513]]'],
    ['In a Venturi mask the inlet flow equals the total flow at every setting.',false,'For example, at an FiO₂ setting of 0.28 with an oxygen inflow of 6 L/min, the total flow is 68 L/min. [[K7 s. 2512]]'],
    ['Mist at the end of a T-piece that disappears during inspiration suggests insufficient flow.',true,'The mist at the distal opening is used to observe whether the flow is adequate. [[K7 s. 2514]]']
  ]);
  VERI.sorular['yb05a-3'] = soru(3,'Oxygen exposure','[[K7 s. 2515–2518]]',[
    ['A multiplace hyperbaric chamber is usually pressurised with pure oxygen.',false,'The chamber is pressurised with air, and the patient receives pure oxygen by a separate route. [[K7 s. 2515]]'],
    ['Supplemental oxygen can mask desaturation in opioid-induced hypoventilation.',true,'Saturation may not fall even when respiration slows markedly. [[K7 s. 2516]]'],
    ['Alveolar oxygen tension is important in pulmonary oxygen toxicity.',true,'The association with lung injury is stronger for alveolar oxygen tension than for arterial oxygen tension. [[K7 s. 2517]]'],
    ['Hypoxia is also a risk factor for retinopathy of prematurity.',true,'Both hyperoxia and hypoxia are risk factors. [[K7 s. 2503]]'],
    ['Convulsions can occur during hyperbaric oxygen exposure.',true,'Central nervous system toxicity can occur at oxygen pressures of two atmospheres and above. [[K7 s. 2518]]']
  ]);
})();
const YB05A = {
  hipoksi: [
    ['Hypoxic','Arterial oxygenation','Low barometric pressure (high altitude) or an FiO₂ below 0.21 (equipment failure) limits the inspired oxygen. [[K7 s. 2505]] Alveolar hypoventilation in drug overdose and COPD exacerbation, and diffusion defects in emphysema and pulmonary fibrosis, may contribute. [[K7 s. 2505]] Asthma and pulmonary embolism are examples of ventilation/perfusion mismatch; atelectasis and cyanotic congenital heart disease are examples of right-to-left shunt. [[K7 s. 2505]]'],
    ['Circulatory','Blood flow to tissue','Cardiac output falls in severe heart failure and dehydration. [[K7 s. 2505]] In sepsis and the systemic inflammatory response syndrome the problem may lie at the level of the microcirculation. [[K7 s. 2505]]'],
    ['Haemic','O₂-carrying capacity','In anaemia the amount of haemoglobin is reduced. [[K7 s. 2505]] In carboxyhaemoglobinaemia and methaemoglobinaemia, the oxygen-carrying function of haemoglobin is impaired. [[K7 s. 2505]]'],
    ['Demand','Tissue oxygen consumption','Increased oxygen consumption in fever and seizures is an example of demand hypoxia. [[K7 s. 2505]]'],
    ['Histotoxic','Cellular utilisation','Cellular utilisation of the oxygen that reaches the tissue is impaired. [[K7 s. 2505]] Cyanide toxicity, raised tumour necrosis factor and late sepsis belong to this group. [[K7 s. 2505]]']
  ],
  karar: [
    ['Fixed FiO₂','Variable room-air fraction','Premixed / high flow','If a constant concentration is needed while inspiratory demand changes, use a flow sufficient to supply the whole breath or a sufficiently large reservoir of premixed gas. [[K7 s. 2506–2507]]'],
    ['High demand','Inspiratory flow >40 L/min','High-flow system','When a patient\'s inspiratory flow exceeds the fixed low oxygen flow, more room air is drawn in to complete the breath. [[K7 s. 2506–2508]] An inspiratory flow requirement above 40 L/min is a reason to choose a high-flow system. [[K7 s. 2507]]'],
    ['Stable breathing','Predictable breaths','Low flow may be considered','If the breathing pattern is stable and other ventilation criteria are met, a fixed oxygen flow that supplies only part of the inspired volume may be sufficient. [[K7 s. 2506–2507]]']
  ],
  venturi: [
    ['0,24',4,97],['0,28',6,68],['0,30',6,54],['0,35',8,45],['0,40',12,50],
    ['0,50',12,33],['0,70',12,19],['0,80',12,16],['1,00',12,12]
  ],
  bebek: [
    ['0,25','0,35'],['0,50','0,45'],['0,75','0,60'],['1,00','0,68']
  ],
  maske: [
    [608,375,'Exhalation valve','In a non-rebreather mask, at least one exhalation port has a thin flap valve. [[K7 s. 2510]]'],
    [430,574,'Bag–mask connection','The one-way valve between the bag and the mask distinguishes this system from the partial rebreather mask. [[K7 s. 2510]]'],
    [425,1090,'Reservoir','Adjust the flow so that the bag stays at least partly full during inspiration. [[K7 s. 2510]]'],
    [551,563,'Oxygen inflow','The typical minimum oxygen flow to keep the reservoir full is 10–15 L/min. [[K7 s. 2510]]']
  ],
  baslik: [
    [96,186,'Gas inlet','The air and oxygen mixture is passed through a heated humidifier and delivered to the hood. [[K7 s. 2515]]'],
    [391,268,'Neck opening','The neck opening is not completely sealed; the continuous gas flow removes CO₂ from the hood. [[K7 s. 2515]]'],
    [734,309,'Trunk outside the hood','Because only the head is enclosed, the infant\'s trunk remains accessible for care. [[K7 s. 2514]]']
  ],
  jet: [
    [512,1420,'Narrow oxygen line','Source oxygen reaches the mixing jet through a narrow-bore line. [[K7 s. 2512]]'],
    [462,1147,'Air entrainment window','The ratio of air entrained here to oxygen determines the concentration of the inspired mixture. [[K7 s. 2512]]'],
    [501,405,'Open mask','The aim is to provide high flow with a set FiO₂ around the nose and mouth. [[K7 s. 2512]]']
  ],
  gaz: [
    ['Heliox','Low density','Upper airway resistance','The most commonly used mixture is 79% helium and 21% oxygen, and its density is about 40% of that of pure oxygen. [[K7 s. 2515]]'],
    ['Nitric oxide','Direct effect','Pulmonary vessel','Inhaled nitric oxide is given for direct, selective pulmonary vasodilatation. [[K7 s. 2505]]'],
    ['Hyperbaric O₂','Pressure chamber','High O₂ tension','A chamber that provides an oxygen tension above ambient pressure is used. [[K7 s. 2515]] At sea level the ambient barometric pressure is 760 mmHg. [[K7 s. 2515]]']
  ],
  atel: [
    ['Nitrogen is washed out','High FiO₂','Alveolar nitrogen falls','In a region with a low ventilation/perfusion ratio, a high oxygen concentration can remove nitrogen. [[K7 s. 2516]]'],
    ['Gas is absorbed','Capillary gas tension ↓','Alveolar gas is absorbed','A fall in gas tension in the pulmonary capillary blood increases uptake of alveolar gas, and absorption atelectasis may develop. [[K7 s. 2516]]'],
    ['Shunt develops','Perfusion continues','A–a gradient widens','If an area that has lost its ventilation remains perfused, intrapulmonary shunt and venous admixture increase, and the alveolar–arterial oxygen gradient may progressively widen. [[K7 s. 2516]]']
  ]
};
(() => {
  const nav = [
    ['end','Hypoxia and indications for oxygen'],['kanul','Cannula and flow'],['maske','Masks'],['jet','Venturi and bag'],
    ['sis','Nebuliser and hood'],['gaz','Other gas therapies'],['risk','Toxicity'],['p1','Part I'],['p2','Part II'],['ozet','Summary']
  ];
  function figure(id,title,caption) {
    return `<figure class="viz yb05a-sekil"><h3>${title}</h3><div data-viz="yb05a_${id}"></div><figcaption class="viz-cap">${caption}</figcaption></figure>`;
  }
  function table(title,headers,rows,page) {
    return `<table class="yb05a-tablo"><caption>${title} [[K7 s. ${page}]]</caption><thead><tr>${headers.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map((v,i)=>i?`<td>${v}</td>`:`<th scope="row">${v}</th>`).join('')}</tr>`).join('')}</tbody></table>`;
  }
  SAYFALAR['dersler/yogun/05a'] = {
    grup:'dersler', eyebrow:'Intensive care · Chapter 5 · Lesson 05a', baslik:'Medical gas therapy and oxygen therapy devices',
    lede:'You have set the oxygen flow. If the patient takes the next breath faster, which device can maintain the same oxygen concentration? How would you recognise this at the bedside?',
    html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id,ad],i)=>`<button type="button" data-scroll="yb05a-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="yb05a-end"><h2>At which step did hypoxia develop?</h2>
<p class="intro">The aim of oxygen therapy is to prevent or correct hypoxaemia or tissue hypoxia. [[K7 s. 2505]] Increasing the inspired oxygen fraction (FiO₂) alone may not solve either problem. [[K7 s. 2505]]</p>
<table class="tbl yb05a-tablo"><caption>Type of hypoxia and the step that fails [[K7 s. 2505]]</caption><tbody>${YB05A.hipoksi.map(([ad,basamak])=>`<tr><th scope="row">${ad}</th><td>${basamak}</td></tr>`).join('')}</tbody></table>
${figure('hipoksi','Find the step in the oxygen pathway that is failing',YB05A.hipoksi[0][2])}
<details><summary>Compare the five types of hypoxia with clinical examples</summary><ul>${YB05A.hipoksi.map(([ad,,metin])=>`<li><b>${ad} hipoksi.</b> ${metin}</li>`).join('')}</ul></details>
<p>Continuous positive airway pressure (CPAP) or positive end-expiratory pressure (PEEP) may be needed to reopen collapsed alveoli. [[K7 s. 2505]] Marked hypercapnia may require ventilatory support. [[K7 s. 2505]] To remove gases trapped in vessels or body cavities, such as nitrogen, high-concentration oxygen, sometimes at hyperbaric pressure, may be considered. [[K7 s. 2505]]</p>
<h3>Decision based on values measured on room air</h3>
${table('Alternative thresholds for supplemental oxygen given in the book',['Patient','Oxygen pressure','Saturation'],[
    ['Adult, child, infant older than 1 month','PaO₂ &lt;60 mmHg (8 kPa)','SaO₂ or SpO₂ &lt;90%'],
    ['Neonate','PaO₂ &lt;50 mmHg (6.7 kPa) or capillary PO₂ &lt;40 mmHg (5.3 kPa)','SaO₂ &lt;88%']
  ],2505)}
<p>If the history and physical examination suggest hypoxaemia or hypoxia, oxygen may be indicated even without a measurement confirming that a threshold has been crossed. [[K7 s. 2505–2506]] For the physiological basis of hypoxia, see the lesson <a href="#/dersler/fizyoloji/14">Hypoxia and shunts</a>.</p>
<ul><li><b>Perioperative period.</b> Under general anaesthesia the functional residual capacity falls and ventilation/perfusion mismatch increases, so PaO₂ often falls and supplemental oxygen is given. [[K7 s. 2506]] Because tracheal suction or bronchoscopy frequently causes arterial desaturation, oxygen should be given before the procedure. [[K7 s. 2506]]</li>
<li><b>COPD.</b> In patients whose resting PaO₂ at sea level is below 60 mmHg, there is evidence that supplemental oxygen prolongs survival. [[K7 s. 2506]] It may also have a mild benefit on mean pulmonary artery pressure and on dyspnoea reported by the patient. [[K7 s. 2506]] <a href="#/dersler/klinik/05b">COPD and restrictive lung diseases</a></li></ul>
<details><summary>Scope of respiratory care and topics later in the chapter</summary>
<p>Respiratory care covers both treatment and diagnostic tests. [[K7 s. 2504]] Treatments include medical gases, aerosolised medicines, airway management, mechanical ventilation, positive pressure, intensive care monitoring and cardiopulmonary rehabilitation. [[K7 s. 2504]] Chest physiotherapy includes aerosols, clearance of secretions, reopening of atelectatic lung, and preservation of function during surgery or illness. [[K7 s. 2504]]</p>
<p>Examples of diagnostic services are pulmonary function testing, arterial blood gas analysis and assessment of sleep-disordered breathing. [[K7 s. 2504]] The American Association for Respiratory Care defines these procedures in its clinical practice guidelines. [[K7 s. 2504]]</p>
<ul><li>In conventional pressure-controlled ventilation the tidal volume (V<sub>T</sub>) may vary, whereas some modes combine pressure control with delivery of a preset volume. [[K7 s. 2503]] As in pressure support, the peak pressure is controlled, but a mandatory rate and an inspiratory time are chosen. [[K7 s. 2503]] In the book's description, flow stops when the target pressure is reached, and the set inspiratory time determines the switch to expiration. [[K7 s. 2503]] <a href="#/dersler/yogun/05b">Ventilator modes</a></li>
<li>Orotracheal and nasotracheal tubes appear relatively safe for at least 2–3 weeks; if left longer they carry a risk of subglottic stenosis. [[K7 s. 2503]] For longer ventilation, a switch to a cuffed tracheostomy tube is generally recommended. [[K7 s. 2503]]</li>
<li>The main effect of PEEP is to increase the functional residual capacity. [[K7 s. 2504]] At low lung volume, appropriate PEEP or CPAP keeps lung volume above closing capacity during tidal breathing, improving compliance and ventilation/perfusion distribution. [[K7 s. 2504]] In ARDS, 6 mL/kg with the plateau pressure kept below 30 cmH₂O was associated with lower mortality than 12 mL/kg. [[K7 s. 2504]] Pulmonary barotrauma is more frequent when PEEP or CPAP exceeds 20 cmH₂O. [[K7 s. 2504]]</li>
<li>Maximal inspiration sustained with an incentive spirometer can help trigger coughing, prevent atelectasis and preserve lung volume. [[K7 s. 2504]] <a href="#/dersler/yogun/05c">Positive pressure and respiratory care</a></li></ul></details></section>

<section class="wrap blk ders-sec" id="yb05a-kanul"><h2>Why does the same flow give a different FiO₂ with a cannula?</h2>
<p class="intro">A low-flow device delivers a fixed oxygen flow, and the patient makes up the rest of the breath from room air. [[K7 s. 2506]] With a nasal cannula, oxygen accumulates in the nasopharynx at the end of expiration, and when inspiration begins this oxygen enters the trachea together with the entrained air. [[K7 s. 2507]]</p>
${figure('bebek','Choose the cannula flow in an infant and read the measured FiO₂','The values are the mean FiO₂ of gas sampled from the hypopharynx. [[K7 s. 2509]]')}
<h3>Flow requirement when choosing a device</h3>
${figure('karar','Choose the system that meets the patient\'s needs',YB05A.karar[0][3])}
<details><summary>Read the three reasons for the choice together</summary><ul>${YB05A.karar.map(([ad,,,metin])=>`<li><b>${ad}.</b> ${metin}</li>`).join('')}</ul></details>
<p>Oxygen can be supplied from a high-pressure cylinder, a central pipeline, a concentrator or a liquid oxygen source. [[K7 s. 2504–2505]] Besides the maximum flow of the device and the range of FiO₂ it can deliver, the patient's tolerance, the presence and type of an artificial airway, and the need for humidification and aerosol also determine the choice. [[K7 s. 2506]]</p>
<ul><li><b>Variable performance.</b> Pure oxygen is generally given at a fixed flow, and the diluting effect of room air changes as ventilatory demand changes. [[K7 s. 2506]] For low flow, the book describes a stable breathing pattern, minute ventilation ≤8–10 L/min, respiratory rate ≥20/min, V<sub>T</sub> ≤0.8 L and normal inspiratory flow (10–30 L/min). [[K7 s. 2506–2507]]</li>
<li><b>Fixed performance.</b> The set mixture is delivered at a continuous high flow or from a sufficiently large reservoir of premixed gas. [[K7 s. 2507]] The aim is to maintain the selected FiO₂ even when the breathing pattern or minute ventilation changes. [[K7 s. 2507]] A need for a fixed FiO₂, or an inspiratory flow requirement above 40 L/min, is an indication for a high-flow system. [[K7 s. 2507]]</li></ul>
<h3>Placement and limits of the nasal cannula</h3>
<p>The cannula may be a single-ended soft tube held over the ears by an elastic band, or a dual-prong model that delivers flow to both nostrils and is adjusted under the chin. [[K7 s. 2507]] Adult, child and infant sizes exist, and it is connected to the flowmeter by narrow-bore tubing. [[K7 s. 2507]] Adjust the tubing so that it does not cause pressure sores on the ears, cheeks and nose. [[K7 s. 2507]]</p>
<p>It is often preferred for long-term oxygen therapy and allows speaking, eating and drinking. [[K7 s. 2507]] For ease of use and appearance, it can be fitted to a spectacle frame. [[K7 s. 2507]] Because the flow continues during expiration, about 80% of the gas is wasted in this phase. [[K7 s. 2507]]</p>
<p>In the adult, FiO₂ is determined together by the oxygen flow, the nasopharyngeal volume and the inspiratory flow, the last of which depends on V<sub>T</sub> and inspiratory time. [[K7 s. 2507]] In quiet breathing, each 1 L/min of oxygen adds about two percentage points to the baseline 21%, and about 30% can be reached at 4 L/min. [[K7 s. 2507]] When the flow is ≥10 L/min, 40% or more can be achieved. [[K7 s. 2507]]</p>
<p>However, a jet flow above 5 L/min is poorly tolerated because it causes nasal discomfort, mucosal drying and crusting. [[K7 s. 2507–2508]] In acute tachypnoea, measurements from healthy adults can be misleading; as V<sub>T</sub> increases and inspiration shortens, the oxygen is diluted more. [[K7 s. 2508]] Changes in the relative contributions of mouth and nasal breathing and in inspiratory flow can alter FiO₂ by as much as 40%. [[K7 s. 2508]]</p>
<p>Titrate the flow according to vital signs, pulse oximetry or arterial blood gas. [[K7 s. 2508]] In some COPD patients who are hypoxaemic on room air but hypoventilate even with a low oxygen flow, cannula flows below 2 L/min may be appropriate. [[K7 s. 2508–2509]]</p>
<p>An infant cannula can be used during breastfeeding without interrupting oxygen delivery and causes less trauma to the face and nose than a mask. [[K7 s. 2509]] Because minute ventilation is small, the flow is reduced proportionally, and a pressure-compensated flowmeter that is accurate below 3 L/min is generally required. [[K7 s. 2509]]</p>
${table('Hypopharyngeal sampling in the infant',['Cannula flow (L/min)','Mean FiO₂'],YB05A.bebek,2509)}
<p><b>Nasal mask.</b> An option between the cannula and the face mask; its edge sits on the upper lip and surrounds the external nose. [[K7 s. 2509]] In the adult it delivers oxygen equivalent to a cannula at low flow. [[K7 s. 2509]] Because it does not cause sores around the nostrils and does not jet dry gas into the nose, it may increase comfort and adherence to treatment in some patients. [[K7 s. 2509]]</p></section>

<section class="wrap blk ders-sec" id="yb05a-maske"><h2>What do the reservoir and the valve change in a mask?</h2>
<p class="intro">The only part of a simple mask that holds gas is its body; adding a bag under the chin increases the volume of oxygen available during inspiration. [[K7 s. 2509–2510]] The valves, the facial seal and the speed of breathing determine how the bag fills and how much air enters from the room. [[K7 s. 2510]]</p>
${figure('maske','Trace the gas pathway in the non-rebreather mask','Find the connection between the mask and the bag and the side exhalation valve. [[K7 s. 2510]]')}
<ul><li><b>Simple mask.</b> A light, single-use plastic body covers the mouth and nose and is held by an elastic head strap. [[K7 s. 2509]] It rarely fits the face completely; the size of the leak, the oxygen flow and the breathing pattern determine the share of room air that leaks in. [[K7 s. 2509]] Exhaled CO₂ accumulates in the mask body along with oxygen, so a minimum flow of about 5 L/min is needed to limit rebreathing and the resulting work of breathing. [[K7 s. 2509]]</li>
<li><b>Expected oxygen.</b> In normal breathing, FiO₂ is about 0.30–0.60 with 5–10 L/min, and it is difficult to predict the exact concentration for a single flow. [[K7 s. 2510]] A small tidal volume or slow breathing can raise the concentration, and with high flow and ideal conditions FiO₂ can approach 0.7–0.8. [[K7 s. 2510]]</li>
<li><b>Who is it suitable for?</b> It suits transport, a recovery unit or emergency department use where a concentration the cannula cannot reach is needed for a short time. [[K7 s. 2510]] Prolonged use is uncomfortable, the voice is muffled, and eating and drinking become difficult. [[K7 s. 2509]] It is not the first choice in profound hypoxaemia, in tachypnoea, or in a patient who cannot protect the airway against aspiration. [[K7 s. 2510]]</li>
<li><b>Partial rebreather mask.</b> In both types with a reservoir, the light, transparent plastic bag under the chin is single-use and generally holds less than 600 mL of gas. [[K7 s. 2510]] Part of the exhaled tidal volume fills the bag; because this gas mostly comes from the dead space, significant CO₂ rebreathing is generally not seen. [[K7 s. 2510]]</li>
<li><b>Non-rebreather mask.</b> Valves are added between the bag and the mask and to at least one exhalation port. [[K7 s. 2510]] With rapid inspiration, room air can enter from the edge even while the bag is still full; the small reservoir and the leak at the face limit FiO₂. [[K7 s. 2510]]</li></ul>
<p>Both reservoir masks can be used in a patient with marked hypoxaemia whose spontaneous minute ventilation is relatively normal. [[K7 s. 2510]] At the bedside, watch the bag especially during inspiration, and keep the flow high enough to prevent the bag from collapsing completely. [[K7 s. 2510]] With a well-fitting partial rebreather mask, FiO₂ can be 0.35–0.60 up to 10 L/min, and with ≥15 L/min under ideal breathing conditions it can approach 1.0. [[K7 s. 2510]]</p>
${table('Flow–FiO₂ pairings reported for each device (Table 58–2)',['Device','O₂ inflow (L/min)','FiO₂ range'],[
    ['Cannula','1','0,21–0,24'],['Cannula','2','0,23–0,28'],['Cannula','3','0,27–0,34'],['Cannula','4','0,31–0,38'],['Cannula','5–6','0,32–0,44'],
    ['Simple mask','5–6','0,30–0,45'],['Simple mask','7–8','0,40–0,60'],['Reservoir mask','5','0,35–0,50'],
    ['Partial rebreather','7','0,35–0,75'],['Partial rebreather','15','0,65–1,00'],['Non-rebreather','7–15','0,40–1,00']
  ],2508)}
<p>Interpret the measurement ranges in this table together with the patient's inspiratory demand and the mask leak. [[K7 s. 2508–2510]]</p></section>

<section class="wrap blk ders-sec" id="yb05a-jet"><h2>How is a fixed FiO₂ maintained at high flow?</h2>
<p class="intro">A patient with marked dyspnoea who breathes in a gasping pattern may benefit from a fixed-performance high-flow system. [[K7 s. 2511]] The Venturi mask draws ambient air into the oxygen jet to deliver a predetermined mixture around the nose and mouth. [[K7 s. 2512]]</p>
${figure('jet','Where do oxygen and room air meet in a Venturi mask?','Select the air opening in the mixer and the narrow line that brings the oxygen. [[K7 s. 2512]]')}
<p>The air inlets may be fixed or adjustable, and the manufacturer usually states the minimum oxygen inflow for the selected setting. [[K7 s. 2512]] A patient who needs a higher FiO₂ than a cannula can provide, and a COPD patient who may hypoventilate with moderate oxygen, are candidates for this mask. [[K7 s. 2512]] The FiO₂ actually received may deviate from the expected setting by up to 6%. [[K7 s. 2512]]</p>
${figure('akim','How does the total flow change with the FiO₂ setting?','Choose a setting and compare the oxygen inflow with the total flow of the mixture. [[K7 s. 2512]]')}
${table('Minimum inflow and total outflow for the chosen setting in an air-entraining mask (Table 58–3)',['FiO₂','O₂ inflow (L/min)','Total (L/min)'],YB05A.venturi,2512)}
<p>For example, with the same 12 L/min oxygen inflow, an FiO₂ setting of 0.40 gives a total flow of 50 L/min, whereas at a setting of 0.80 the total flow is 16 L/min. [[K7 s. 2512]] Therefore, looking only at the number on the flowmeter does not show whether the mask meets the patient's demand. [[K7 s. 2512–2513]]</p>
<ul><li><b>Check the air openings.</b> If the patient's hand, a sheet or condensation blocks the air inlet, FiO₂ may rise. [[K7 s. 2513]]</li>
<li><b>Keep the mask on the face.</b> In an unstable hypoxaemic patient, interruption of treatment can be life-threatening; explain the importance of continuous use to the patient and carers. [[K7 s. 2513]]</li>
<li><b>Measure the response.</b> It is difficult to measure the inspired FiO₂ directly; assess the adequacy of the mask flow from the respiratory rate together with pulse oximetry or arterial blood gas. [[K7 s. 2513]]</li></ul>
<details><summary>From the table to the bedside: what reaches the patient when the setting changes?</summary>
<p>When FiO₂ 0.24 is selected, entrained air is added to the 4 L/min of oxygen from the cylinder, and 97 L/min of mixture reaches the mask. [[K7 s. 2512]] When the setting is raised to 0.28, the required oxygen inflow rises to 6 L/min, but the total gas reaching the mask falls to 68 L/min. [[K7 s. 2512]]</p>
<p>In another comparison, the inflow is 6 L/min at both the 0.28 and 0.30 settings, and the outputs are 68 and 54 L/min respectively. [[K7 s. 2512]] Because different amounts of air can be entrained with the same flowmeter value, when the setting is changed both the inflow and the mixture flow must be read again. [[K7 s. 2512]]</p>
<p>In the FiO₂ 1.0 row, the 12 L/min inflow and the 12 L/min total flow are equal. [[K7 s. 2512]] Even when the setting is high, whether the patient receives enough gas with this flow is judged from the respiratory rate and the oxygenation response. [[K7 s. 2512–2513]]</p></details>
<h3>Manual ventilation bags</h3>
<p>The self-inflating bag has a volume of about 1.5 L and generally carries a reservoir at the oxygen inlet. [[K7 s. 2511]] The anaesthesia bag is a non-self-inflating reservoir of 1, 2 or 3 L that takes gas from its tail end. [[K7 s. 2511]] With both systems, the mask must fit the face comfortably and without leak for manual ventilation, and the design of the inspiratory and expiratory valves may vary. [[K7 s. 2511]]</p>
<ul><li><b>Anaesthesia bag.</b> Provide a flow high enough that the reservoir does not deflate significantly. [[K7 s. 2511]] As breathing changes, especially when it is difficult to maintain a seal between the mask and the face, the oxygen flow and the outlet valve may need frequent adjustment. [[K7 s. 2511]] Check the setting of the spring-loaded valve to prevent over-distension of the bag. [[K7 s. 2511]]</li>
<li><b>Self-inflating bag.</b> In both single-use and reusable models, gas generally flows in one direction, and under suitable conditions a fixed FiO₂ above 0.9 can be reached. [[K7 s. 2511]] Spontaneous inspiration alone does not open the tail inlet valve; the valve opens through the negative pressure created as the squeezed bag re-expands. [[K7 s. 2511]] If oxygen is insufficient, room air is drawn in and FiO₂ falls, and the outward appearance of the bag does not reveal this. [[K7 s. 2511]]</li></ul>
<p>With both bags FiO₂ can approach 1.0, but for a spontaneously breathing patient to receive only the gas in the system, a facial seal and a full reservoir are both needed. [[K7 s. 2511]]</p></section>

<section class="wrap blk ders-sec" id="yb05a-sis"><h2>Nebuliser, blender and oxygen hood</h2>
<p class="intro">In an air-entraining nebuliser, raising FiO₂ can reduce the total output flow. [[K7 s. 2513]] The mist coming from the distal end of the T-piece shows whether enough gas remains during inspiration. [[K7 s. 2514]]</p>
${figure('sis','Watch the distal end of the T-piece during inspiration','Disappearance of the mist visible at the end during inspiration indicates insufficient flow. [[K7 s. 2514]]')}
<p>High-output large-volume nebulisers are used to deliver aerosol while providing some control over FiO₂, especially after extubation. [[K7 s. 2513]] The pneumatic jet and the adjustable opening determine how much room air enters the mixture. [[K7 s. 2513]] In many of these devices, the maximum oxygen flow at a source pressure of 50 psi is 15 L/min. [[K7 s. 2513]]</p>
<p>At the 100% setting no air is added and the output is only 15 L/min, so only a patient breathing slowly with a small tidal volume can receive pure oxygen. [[K7 s. 2513]] High-flow, high-FiO₂ nebulisers were developed to overcome this limitation. [[K7 s. 2513]] At the more commonly used settings of 0.30–0.50, the entrained air lowers FiO₂ while raising the total output to 40–50 L/min. [[K7 s. 2513]]</p>
${table('Examples from the device table for the Venturi mask and jet nebuliser (Table 58–2)',['FiO₂','O₂ inflow (L/min)','Total (L/min)'],[
    ['0,24','4–6',15],['0,28','4–6',45],['0,35','8–10',45],['0,40','8–10',33],['0,50','8–12',33]
  ],2508)}
<p>If the oxygen inflow and the air/oxygen ratio are known, the total output can be calculated. [[K7 s. 2513]] The nebuliser can be connected with wide-bore tubing to a tracheostomy dome or collar, a face tent or a T-piece. [[K7 s. 2513]] In an open system the gas escapes freely around the patient's face or from the distal opening of the T-piece. [[K7 s. 2513]]</p>
<ul><li><b>Secondary air entrainment.</b> Because there is no valve, the patient may additionally draw in room air. [[K7 s. 2513]] Using a reservoir bag before the T-piece, or a reservoir tube distal to it, keeps a larger volume of gas ready than the nebuliser is delivering at that moment. [[K7 s. 2513]]</li>
<li><b>Condensation.</b> Water collecting in the tubing can increase resistance and may even stop the gas flow completely. [[K7 s. 2514]] If sterile water droplets irritate the airway and cause bronchospasm or laryngospasm, switch to heated, non-aerosol humidification. [[K7 s. 2514]]</li></ul>
<details><summary>How do you follow the gas pathway when the mist disappears?</summary>
<ol><li>Look at the distal opening during inspiration; if the mist coming out disappears from view, the patient is drawing more gas than the device delivers. [[K7 s. 2514]] In a valveless circuit room air can make up the difference, so the setting on the nebuliser may not show exactly the mixture the patient breathes. [[K7 s. 2513–2514]]</li>
<li>Assess the oxygen inflow and the selected mixture together; when air entrainment is reduced, the total gas volume also falls. [[K7 s. 2513]] If a high FiO₂ requirement is accompanied by high inspiratory demand, a high-output nebuliser can overcome this limitation. [[K7 s. 2513]]</li>
<li>Check the tubing leading to the patient; condensed water can restrict or stop the passage of gas. [[K7 s. 2514]] Distinguish the position of the reservoirs used to increase the volume of gas ready for inspiration: the bag is at the inlet of the T-piece, whereas the reservoir tube is on its distal side. [[K7 s. 2513]]</li></ol></details>
<h3>Setting flow and concentration separately</h3>
<p>A dual air–oxygen flowmeter or an air–oxygen blender can be used for oxygen delivery, in stand-alone CPAP devices and in systems added to ventilators. [[K7 s. 2514]] Unlike an air-entraining nebuliser, this system maintains total flow when FiO₂ exceeds 0.4, and the flow to the patient and FiO₂ can be set independently of each other. [[K7 s. 2514]] A large reservoir bag, or continuous flows from 50 L/min to above 100 L/min, can be used. [[K7 s. 2514]]</p>
<p>An aerosol mask, a face tent or a well-fitting non-rebreather mask can be connected to the blender. [[K7 s. 2514]] A sealed mask can be fitted with a reservoir and a safety valve that allows breathing if the blender fails. [[K7 s. 2514]] A ventilator-type heated humidifier is required for high flow, and humidification is an advantage in reactive airways. [[K7 s. 2514]] These flows are suitable for applying CPAP or bilevel positive airway pressure (BiPAP) in a spontaneously breathing patient. [[K7 s. 2514]]</p>
<h3>Oxygen hood in the neonate</h3>
${figure('baslik','Find where gas enters and leaves the hood','Examine the relationship of the hood to the neck and access to the trunk. [[K7 s. 2514–2515]]')}
<p>For short-term treatment of a neonate or an immobile infant who cannot tolerate a face device, a hood enclosing only the head can be used. [[K7 s. 2514]] Access to the trunk is preserved, and a standard incubator or radiant warmer can be used. [[K7 s. 2514]] For a mobile infant who needs prolonged treatment, a cannula, a face mask or a tent covering the whole bed leaves more room to move. [[K7 s. 2514]]</p>
<ul><li><b>Preparing the gas.</b> Air and oxygen are generally combined in a blender and passed through a heated humidifier. [[K7 s. 2515]] Because the noise of most jet nebulisers exceeds 65 dB and may cause hearing loss in the neonate, nebulisers are avoided in the hood. [[K7 s. 2515]]</li>
<li><b>Removing CO₂.</b> Hoods vary in size, from a simple Plexiglas box to models with elaborate systems for sealing the neck opening. [[K7 s. 2515]] The system is not completely sealed; to remove CO₂ the continuous flow must be &gt;7 L/min, and an inflow of 10–15 L/min is adequate in most patients. [[K7 s. 2515]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb05a-gaz"><h2>Heliox, nitric oxide and hyperbaric oxygen</h2>
<p class="intro">The choice of medical gas depends on the therapeutic aim. [[K7 s. 2504–2505]] In partial upper airway obstruction a low-density mixture can ease the work of breathing, whereas inhaled nitric oxide is used to dilate the pulmonary vessels selectively. [[K7 s. 2505]]</p>
<table class="tbl yb05a-tablo"><caption>Sites of action of medical gases</caption><thead><tr><th>Gas</th><th>Property</th><th>Target</th></tr></thead><tbody>
<tr><th>Heliox</th><td>Low density</td><td>Narrowed upper airway [[K7 s. 2515]]</td></tr>
<tr><th>Nitric oxide</th><td>Selective vasodilatation</td><td>Pulmonary vessel [[K7 s. 2505]]</td></tr>
<tr><th>Hyperbaric O₂</th><td>Pressure chamber</td><td>High oxygen tension [[K7 s. 2515]]</td></tr>
</tbody></table>
${figure('gaz','Select the gas and identify the property used in treatment',YB05A.gaz[0][3])}
<ul><li><b>Delivery of heliox.</b> Standard helium–oxygen mixtures are available in large pressurised cylinders. [[K7 s. 2515]] With the most commonly used mixture of 79% helium and 21% oxygen, the pressure needed for ventilation through a small-diameter endotracheal tube can fall markedly. [[K7 s. 2515]] In a patient with a partially obstructed airway, the work of breathing may be reduced compared with the conventional oxygen–nitrogen mixture. [[K7 s. 2505]] [[K7 s. 2515]]</li>
<li><b>Until definitive treatment.</b> It can relieve acute distress in upper airway obstruction due to subglottic oedema, a foreign body or a tracheal tumour. [[K7 s. 2515]] Its benefit is less convincing for lower airway obstruction due to COPD or acute asthma. [[K7 s. 2515]]</li>
<li><b>Bronchodilator nebulisation.</b> A helium mixture can also be used to drive a small-volume nebuliser in asthma. [[K7 s. 2515]] With heliox, the flow needs to be raised to 11 L/min instead of the usual 6–8 L/min with oxygen. [[K7 s. 2515]]</li></ul>
<h3>How does oxygen reach the patient in a pressure chamber?</h3>
<p>In hyperbaric treatment the patient is exposed to an oxygen tension that exceeds the ambient barometric pressure. [[K7 s. 2515]] A monoplace chamber is generally pressurised with 100% oxygen. [[K7 s. 2515]] In a large chamber that can hold several patients and healthcare staff, the ambient air is pressurised, and the patient receives 100% oxygen by mask, hood or endotracheal tube. [[K7 s. 2515]]</p>
<p>Conditions in which hyperbaric oxygen has been shown to improve outcomes include decompression sickness, some gas embolisms, gas gangrene, anaerobic bacterial infections, carbon monoxide poisoning and selected chronic wounds. [[K7 s. 2515–2516]]</p></section>

<section class="wrap blk ders-sec" id="yb05a-risk"><h2>How are the unwanted effects of oxygen distinguished?</h2>
<p class="intro">Breathing a high concentration for a short time causes relatively few complications. [[K7 s. 2505]] For respiratory and non-respiratory toxicity, the patient's susceptibility, the FiO₂ given and the duration of exposure all matter together. [[K7 s. 2516]]</p>
${figure('atel','Progress from nitrogen washout to shunt',YB05A.atel[0][3])}
<h3>Ventilation may fall while saturation is maintained</h3>
<p>In a COPD patient with chronic CO₂ retention, the respiratory drive may become partly dependent on persisting relative hypoxaemia. [[K7 s. 2516]] According to the book, raising arterial oxygen tension to the usual level in these patients can trigger severe hypoventilation. [[K7 s. 2516]] In a patient receiving opioids, arterial desaturation may not be seen under supplemental oxygen despite a marked fall in respiratory rate. [[K7 s. 2516]] In this situation pulse oximetry alone is inadequate for detecting opioid-induced respiratory depression. [[K7 s. 2516]]</p>
<p><b>Absorption atelectasis.</b> When nitrogen is washed out, uptake of the gas within the alveolus into the blood can result in volume loss and collapse in an area with a low ventilation/perfusion ratio. [[K7 s. 2516]] For the effect of shunt on gas exchange, see the lesson <a href="#/dersler/fizyoloji/15">Ventilation–perfusion relationships</a>.</p>
<h3>Lung injury and defence</h3>
<ul><li><b>Exposure.</b> The partial pressure of the inspired oxygen and the duration of exposure determine lung injury, and alveolar tension matters more than arterial tension. [[K7 s. 2517]] The book states that 100% oxygen is generally considered safe for up to 10–20 hours, and that beyond this, more than 50–60% is undesirable because of lung toxicity. [[K7 s. 2517]]</li>
<li><b>Cell injury.</b> A high oxygen concentration increases the likelihood of forming superoxide, reactive hydroxyl species, singlet oxygen and hydrogen peroxide within the cell. [[K7 s. 2517]] These reactive metabolites damage the cell by reacting with DNA, proteins and lipids. [[K7 s. 2517]]</li>
<li><b>Enzymes.</b> Superoxide dismutase converts superoxide to hydrogen peroxide, and then catalase converts the peroxide to water. [[K7 s. 2517]] Antioxidants and free-radical scavengers may provide additional protection, but there is no good clinical evidence that they prevent pulmonary toxicity. [[K7 s. 2517]]</li>
<li><b>Clinical picture.</b> In some patients the first sign is tracheobronchitis, and in the neonate lung toxicity presents as bronchopulmonary dysplasia. [[K7 s. 2517]] In experimental animals, oxygen-induced lung injury produces a picture indistinguishable from acute respiratory distress syndrome. [[K7 s. 2517]]</li></ul>
<h3>Retinopathy of prematurity</h3>
<p>Retinopathy of prematurity, formerly called retrolental fibroplasia, is a disorder of retinal neovascularisation that develops in the great majority of survivors born before 28 weeks of gestation. [[K7 s. 2517]] Disorganised vessel proliferation and fibrosis can progress to retinal detachment and even blindness. [[K7 s. 2517]] In about 80% of cases it regresses without loss of vision from detachment or scarring. [[K7 s. 2517]]</p>
<p>In the 1940s and 1950s, when premature infants were given unmonitored high FiO₂ (&gt;0.5), the disease was very common. [[K7 s. 2517]] Hyperoxia and hypoxia are not regarded as the primary cause; both are risk factors. [[K7 s. 2503]] The complexity of accompanying conditions such as low birth weight and sepsis increases the risk. [[K7 s. 2503]]</p>
<p>Retinopathy correlates better with arterial oxygen tension than with alveolar tension. [[K7 s. 2517–2518]] For a premature infant receiving oxygen, the book recommends a PaO₂ of 50–80 mmHg (6.6–10.6 kPa). [[K7 s. 2518]] If an arterial saturation of 96–99% is needed for cardiopulmonary reasons, the necessary oxygen is not withheld out of concern for starting or worsening retinopathy. [[K7 s. 2518]]</p>
<details><summary>Distinguish three separate clinical questions in the premature infant</summary>
<ul><li><b>Starting treatment.</b> The PaO₂, SaO₂ or capillary PO₂ thresholds given for the neonate are meant for assessing the need for oxygen. [[K7 s. 2505]] Each of these measurements has its own threshold. [[K7 s. 2505]]</li>
<li><b>Monitoring treatment.</b> For a premature infant receiving oxygen, the book's range of 50–80 mmHg refers to arterial oxygen tension. [[K7 s. 2518]] When assessing retinal risk, birth weight and accompanying conditions are also taken into account. [[K7 s. 2503]]</li>
<li><b>Special requirement.</b> In an infant who needs a high arterial saturation for cardiopulmonary reasons, the 96–99% value describes this special requirement. [[K7 s. 2518]] In this case, concern about causing or worsening retinopathy is not a reason to withhold oxygen. [[K7 s. 2518]]</li></ul></details>
<h3>Hyperbaric toxicity and fire</h3>
<ul><li>Under hyperbaric conditions, toxicity accelerates as the partial pressure of the inspired oxygen rises, and the risk and severity depend on both pressure and duration. [[K7 s. 2518]] If the oxygen partial pressure remains above 0.5 atmosphere for a long time, retrosternal burning, cough and chest tightness may begin, and with continued exposure lung function progressively deteriorates. [[K7 s. 2518]]</li>
<li>When the oxygen pressure is ≥2 atmospheres, central nervous system toxicity can also be seen. [[K7 s. 2518]] Behavioural change, nausea, vertigo, muscle twitching or convulsions may develop. [[K7 s. 2518]]</li>
<li>Oxygen strongly supports combustion, and oxygen-enriched gas mixtures spreading into the environment increase the danger of fire and explosion. [[K7 s. 2518]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb05a-p1"><h2>Part I · Multiple true–false</h2><p>Evaluate each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="yb05a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb05a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb05a-3"></div></div></section>
<section class="wrap blk ders-sec" id="yb05a-p2"><h2>Part II · SOE 4 · Intensive care and resuscitation</h2>
<div class="card soe-soru"><span class="tag basic">Opening question</span><p>You are assessing a COPD patient who is hypoxaemic on room air and prone to hypoventilation with moderate oxygen. [[K7 s. 2508–2509]] [[K7 s. 2512]] If oxygen saturation does not respond as expected during treatment with a Venturi mask, what would you check in the patient and on the device?</p></div>
<h3>Answer outline</h3><ol class="iskelet"><li>Assess the baseline oxygenation, the respiratory rate and the breathing pattern; marked hypercapnia on arterial blood gas may require ventilatory support. [[K7 s. 2505]] [[K7 s. 2513]]</li>
<li>Select the minimum oxygen inflow needed for the target FiO₂; the air entrained by the jet contributes to the total flow. [[K7 s. 2512]]</li>
<li>Check that the mask stays on the face and that the air inlet ports are not blocked by a sheet, a hand or condensation. [[K7 s. 2513]]</li>
<li>Monitor the respiratory rate together with SpO₂ or arterial blood gas to assess whether the patient's flow requirement is being met. [[K7 s. 2513]]</li></ol>
<div class="note"><b>Draw / Explain.</b> Draw the narrow oxygen line, the air inlet and the total flow towards the mask. [[K7 s. 2512]] Explain why, with an oxygen inflow of 12 L/min, the total flow is 33 and 16 L/min at FiO₂ settings of 0.50 and 0.80 respectively. [[K7 s. 2512]]</div>
<div class="note plain"><b>Further questions.</b> At which point of the breathing cycle do you watch the bag in a reservoir mask? [[K7 s. 2510]] Why does a full self-inflating bag not confirm an adequate oxygen supply? [[K7 s. 2511]] What problem can a normal SpO₂ conceal in a patient receiving opioids? [[K7 s. 2516]]</div></section>
<section class="wrap blk ders-sec" id="yb05a-ozet"><h2>Summary</h2><ul class="ozet">
<li>With a cannula, FiO₂ can change as tidal volume and inspiratory time change; adjust treatment according to the measured response. [[K7 s. 2507–2508]]</li>
<li>With a reservoir mask, check the gas remaining during inspiration; with a Venturi mask, check the total flow and make sure the air inlets stay open. [[K7 s. 2510]] [[K7 s. 2512–2513]]</li>
<li>Mist at the end of a T-piece that disappears with inspiration indicates insufficient flow. [[K7 s. 2514]]</li>
<li>Alveolar oxygen tension is the more decisive factor in lung toxicity, and arterial oxygen tension in retinopathy of prematurity. [[K7 s. 2517–2518]]</li></ul>
<div data-viz="tamam" data-modul="yogun" data-bolum="05a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/yogun/04c">← Intensive care infections and septic shock</a><a href="#/dersler/yogun/05b">Next: Mechanical ventilation: ventilator classification and modes →</a></nav></section>`
  };
})();
