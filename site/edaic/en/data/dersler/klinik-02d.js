VERI.sorular = VERI.sorular || {};
VERI.sorular['kl02d-1'] = {
  no:1, kok:'Monitor findings after intubation', kagit:'Paper B · Clinical anaesthesia', kaynak:'[[K7 s. 618–624]]',
  onermeler:[
    {t:'Adequate oxygenation during jet ventilation excludes the possibility of hypercapnia.',d:false,n:'Carbon dioxide may accumulate even when oxygenation is adequate. [[K7 s. 618]]'},
    {t:'A sudden fall in end-tidal carbon dioxide may be caused by a circuit leak.',d:true,n:'Consider a leak, pulmonary embolism and a sudden fall in cardiac output as possible causes. [[K7 s. 620]]'},
    {t:'With neck flexion the tube tip usually moves away from the carina.',d:false,n:'Flexion usually moves the tube tip closer to the carina. [[K7 s. 624]]'},
    {t:'The cuff of a tube that is too shallow can be palpated over the thyroid cartilage.',d:true,n:'A cuff felt at laryngeal level suggests inadequate depth. [[K7 s. 624]]'},
    {t:'A fall in airway pressure is a typical finding with a kinked tube.',d:false,n:'Kinking can raise the pressure, whereas a fall suggests a leak or accidental extubation. [[K7 s. 620]]'}
  ]
};
VERI.sorular['kl02d-2'] = {
  no:2, kok:'Extubation and laryngeal reflexes', kagit:'Paper B · Clinical anaesthesia', kaynak:'[[K7 s. 620–625]]',
  onermeler:[
    {t:'Breath-holding on pharyngeal suction suggests light anaesthesia.',d:true,n:'Coughing or breath-holding shows that the response to stimulation persists. [[K7 s. 620]]'},
    {t:'In awake extubation, coughing against the tube can raise intraocular pressure.',d:true,n:'The pressure rise that accompanies coughing also affects intraocular pressure. [[K7 s. 620]]'},
    {t:'Hoarseness after extubation may result from recurrent laryngeal nerve injury.',d:true,n:'Vocal cord paralysis affects both the voice and protection from aspiration. [[K7 s. 623]]'},
    {t:'Applying local anaesthetic gel to the tracheal tube reduces postoperative sore throat.',d:false,n:'Studies have not shown a reduction, and some have reported more symptoms. [[K7 s. 623]]'},
    {t:'Strong inspiratory effort during laryngospasm can lead to pulmonary oedema.',d:true,n:'The large negative intrathoracic pressure generated against a closed airway can cause oedema. [[K7 s. 625]]'}
  ]
};
VERI.sorular['kl02d-3'] = {
  no:3, kok:'Submandibular abscess and awake intubation', kagit:'Paper B · Clinical anaesthesia', kaynak:'[[K7 s. 628–634]]',
  onermeler:[
    {t:'An infection confined to the floor of the mouth usually precludes nasal intubation.',d:false,n:'The nasal route can usually be used, whereas hypopharyngeal involvement extending to the level of the hyoid makes translaryngeal passage difficult. [[K7 s. 628]]'},
    {t:'Glycopyrronium bromide reduces upper airway secretions without crossing the blood–brain barrier.',d:true,n:'This property supports the choice of premedication in this case. [[K7 s. 630]]'},
    {t:'Transtracheal lidocaine injection is given at the end of inspiration.',d:false,n:'The source describes injection at end-expiration after the intratracheal position has been confirmed. [[K7 s. 631]]'},
    {t:'Benzocaine spray can cause methaemoglobinaemia.',d:true,n:'The authors prefer lidocaine because of this risk. [[K7 s. 632]]'},
    {t:'After fibreoptic passage through an intubating laryngeal mask, the position can be confirmed by seeing the carina.',d:true,n:'If ventilation is adequate, the bronchoscope loaded with the tube is passed through the mask and the carina is seen. [[K7 s. 634]]'}
  ]
};

const KL02D_RESIMLER = (() => {
  const nokta = (x,y,ad,metin)=>({x,y,ad,metin});
  return {
    tel_res:{
      baslik:'Catheter, wire and tube in the Seldinger technique',
      giris:'Follow the same cricothyroid entry site in three views. [[K7 s. 616–618]]',
      gorunumler:[
        {ad:'Catheter',resim:'../img/klinik/02d-tel.webp',en:1024,boy:342,kirp:[0,0,336,342],noktalar:[
          nokta(222,49,'Hyoid','For a superior laryngeal nerve block, palpate the greater horn of the hyoid. [[K7 s. 631]]'),
          nokta(220,121,'Thyroid cartilage','The cricothyroid membrane lies below this cartilage. [[K7 s. 616]]'),
          nokta(221,169,'Cricothyroid membrane','The catheter passes through this membrane. [[K7 s. 616]]'),
          nokta(220,213,'Cricoid cartilage','The membrane lies between this cartilage and the thyroid cartilage. [[K7 s. 616]]'),
          nokta(224,270,'Tracheal rings','The catheter passes through the membrane and enters the tracheal lumen. [[K7 s. 616]]'),
          nokta(261,200,'Catheter','Aspiration of air into the syringe shows that the trachea has been entered. [[K7 s. 616]]')
        ]},
        {ad:'Guidewire',resim:'../img/klinik/02d-tel.webp',en:1024,boy:342,kirp:[340,0,338,342],noktalar:[
          nokta(418,178,'Guidewire','The wire is advanced through the catheter into the trachea. [[K7 s. 616]]')
        ]},
        {ad:'Dilator and tube',resim:'../img/klinik/02d-tel.webp',en:1024,boy:342,kirp:[680,0,344,342],noktalar:[
          nokta(974,286,'Dilator','The tapered tip advances over the wire and widens the entry path. [[K7 s. 616]]'),
          nokta(809,187,'Airway tube','After the dilator has been passed over the wire, the airway tube is placed. [[K7 s. 616]]')
        ]}
      ]
    },
    blok_res:{
      baslik:'Three block sites for awake intubation',
      giris:'Select the three targets in the mouth and neck. [[K7 s. 630–631]]',
      gorunumler:[{ad:'Lateral view',resim:'../img/klinik/02d-blok.webp',en:1024,boy:936,noktalar:[
        nokta(598,312,'Base of the palatoglossal arch','Bilateral injection at the base of the anterior tonsillar pillar blocks the branches of the glossopharyngeal nerve. [[K7 s. 630–631]]'),
        nokta(669,436,'Thyrohyoid membrane','The internal branch of the superior laryngeal nerve is targeted 1 cm below the greater horn of the hyoid. [[K7 s. 631]]'),
        nokta(498,729,'Cricothyroid membrane','For a transtracheal block, pass through this membrane and aspirate air to confirm that the needle is in the tracheal lumen. [[K7 s. 631]]')
      ]}]
    },
    boyun:{baslik:'Two different membranes in the front of the neck',giris:'In front-of-neck access the cricothyroid membrane is crossed. [[K7 s. 616]] The internal branch of the superior laryngeal nerve pierces the thyrohyoid membrane. [[K7 s. 631]]',
    gorunumler:[{ad:'Anterior view',resim:'../img/klinik/02d-boyun.webp',en:1024,boy:683,noktalar:[
      nokta(510,113,'Hyoid','The first step in the superior laryngeal nerve block described is to locate the hyoid bone. [[K7 s. 631]]'),
      nokta(489,169,'Thyrohyoid membrane','The internal branch of the superior laryngeal nerve crosses this membrane. [[K7 s. 631]]'),
      nokta(507,302,'Thyroid cartilage','A cuff palpable at this level suggests inadequate tube depth. [[K7 s. 624]]'),
      nokta(508,431,'Cricothyroid membrane','In surgical cricothyrotomy, this is the membrane that is opened with a horizontal incision to place the airway tube. [[K7 s. 616]]')
    ]}]},
    stabilizasyon:{baslik:'Head support for in-line stabilisation',giris:'In the book\'s example of laryngoscopy with suspected cervical injury, a team member holds the head and neck still. [[K7 s. 629]]',
    gorunumler:[{ad:'Head support',resim:'../img/klinik/02d-stabilizasyon.webp',en:1024,boy:1086,noktalar:[
      nokta(320,300,'Manual support','One person holds the head still to prevent head and neck movement during laryngoscopy. [[K7 s. 629]]'),
      nokta(666,681,'Cervical collar','In the practice described by the book, an existing cervical collar is left in place. [[K7 s. 629]]'),
      nokta(169,566,'Backboard','During laryngoscopy the patient is supported on a backboard. [[K7 s. 629]]')
    ]}]},
    maske:{baslik:'Intubating laryngeal mask',giris:'If ventilation is adequate, the channel of the mask allows a bronchoscope loaded with a tube to be advanced into the trachea. [[K7 s. 634]]',
    gorunumler:[{ad:'External appearance of the device',resim:'../img/klinik/02d-laringeal-maske.webp',en:1024,boy:683,noktalar:[
      nokta(71,101,'Proximal opening','Once ventilation through the mask is adequate, the fibreoptic bronchoscope loaded with an ETT enters the mask channel here. [[K7 s. 634]]'),
      nokta(282,408,'Intubation channel','The bronchoscope and the ETT loaded over it can be advanced through the channel of the mask. [[K7 s. 634]]'),
      nokta(800,576,'Laryngeal mask','When videolaryngoscopy and bougie intubation fail, the book recommends trying an intubating laryngeal mask. [[K7 s. 634]]')
    ]}]}
  };
})();

// Şekil kurulunca bu metinlerden yalnız seçilen yol görünür.
const KL02D_SEMALAR = {
  tel:[
    ['Entry','Cricothyroid membrane','Catheter into the trachea','The catheter attached to a syringe is advanced through the cricothyroid membrane. [[K7 s. 616]] Being able to aspirate air into the syringe before passing the wire shows that the tip is in the trachea. [[K7 s. 616]]'],
    ['Guide','Catheter lumen','Wire into the trachea','The guidewire is advanced through the catheter into the trachea. [[K7 s. 616]] When the catheter is removed, the wire preserves the entry path, and an incision is made in the skin at the point where the wire enters. [[K7 s. 617]]'],
    ['Dilatation','Dilator over the wire','Airway tube','The dilator is advanced over the guidewire. [[K7 s. 616]] The tube and introducer are passed together over the wire and placed in the trachea. [[K7 s. 618]]']
  ],
  monitor:[
    ['Saturation ↓','Oxygen and ventilation','Listen to both lungs','While checking the circuit, compare breath sounds on both sides of the chest. [[K7 s. 619]] In children, consider endobronchial intubation in particular. In obese patients, consider low functional residual capacity and atelectasis. [[K7 s. 619]]'],
    ['ETCO₂ ↓','Circulation or circuit','Embolism · leak','In a sudden drop, pulmonary thromboembolism and venous air embolism are in the differential diagnosis. [[K7 s. 620]] Another event that abruptly lowers cardiac output, or a circuit leak, can produce the same signal. [[K7 s. 620]]'],
    ['ETCO₂ ↑','Elimination or production','Absorbent and circuit','In hypoventilation, elimination may be inadequate. [[K7 s. 620]] Look for increased production in sepsis and malignant hyperthermia, and for exhausted absorbent or a fault in the circuit. [[K7 s. 620]]'],
    ['Pressure ↑','Tube patency','Lung compliance','Check patency by suctioning the tube. [[K7 s. 620]] Auscultation can help to distinguish bronchospasm, oedema, a tube in a bronchus or pneumothorax. [[K7 s. 620]]'],
    ['Pressure ↓','Circuit integrity','Is the tube still in place?','If a lower airway pressure is seen in the same circuit, look for a leak. [[K7 s. 620]] Accidental extubation can also cause this change. [[K7 s. 620]]']
  ],
  derinlik:[
    ['Oesophagus','Passage through the cords','CO₂ in expiration','See the tube pass between the cords and look for CO₂ in the expired gas. [[K7 s. 623]] Gurgling heard over the stomach and absence of bilateral breath sounds are warning signs of oesophageal placement. [[K7 s. 623]]'],
    ['Too deep','Main bronchus','Unilateral breath sounds','Even if tracheal placement had been confirmed earlier, breath sounds becoming unilateral suggest bronchial intubation. [[K7 s. 623–624]] Not feeling the cuff at the sternal notch during inflation, a stiffening reservoir bag and a high peak pressure support this possibility. [[K7 s. 624]]'],
    ['Too shallow','Cuff in the larynx','Slipping into the hypopharynx','If the cuff is felt over the thyroid cartilage during inflation, the tube may not have been advanced far enough. [[K7 s. 624]] The cuff may injure the larynx, and the tube tip may slip upwards into the hypopharynx. [[K7 s. 624]]']
  ],
  duzey:[
    ['Coughing','Light anaesthesia','Postpone extubation','A patient who responds to pharyngeal suction by coughing or holding their breath is at high risk of laryngospasm. [[K7 s. 620]] Avoid extubation during this transition from deep anaesthesia to wakefulness. [[K7 s. 620]]'],
    ['No response','Deep anaesthesia','Weigh the aspiration risk','No response to stimulation suggests deep anaesthesia. [[K7 s. 620]] This option may be considered if the effects of coughing are undesirable, but the aspiration risk and the ability to protect the airway afterwards must be taken into account. [[K7 s. 620–621]]'],
    ['Purposeful movement','Awake patient','Prepare for coughing','Eye opening or purposeful movement is a clue to adequate wakefulness. [[K7 s. 620]] Consider the pressure rises caused by coughing on the tube, and bronchospasm, especially in an asthmatic patient. [[K7 s. 620]]']
  ],
  cikis:[
    ['Readiness','Muscle strength and depth of anaesthesia','Suction the pharynx','Show that the effect of the neuromuscular blocker has worn off sufficiently. [[K7 s. 620]] In both deep and awake extubation, the pharynx is cleared to reduce the risk of aspirating blood and secretions. [[K7 s. 621]]'],
    ['Oxygen','While the tube is in place','%100 oksijen','After the tube is out, it may not be possible to re-establish the airway. [[K7 s. 621]] As a precaution, the patient is ventilated with 100% oxygen while the tube is still in the trachea. [[K7 s. 621]]'],
    ['Removing the tube','Release the tie · deflate the cuff','One smooth movement','Release the tape or tie securing the tube immediately before extubation and deflate the cuff. [[K7 s. 621]] After removing the tube in a single smooth movement, place an oxygen mask on the face. [[K7 s. 621]]'],
    ['Transfer','Face mask','Move to the recovery area','After the tube is removed, the route by which oxygen is given changes. [[K7 s. 621]] Oxygen by face mask continues during transfer to the post-anaesthesia care area. [[K7 s. 621]]']
  ],
  perfuzyon:[
    ['Leak ceases','Generally ≥20 mmHg','Local flow falls by 75%','In routine positive-pressure ventilation, even a cuff inflated only enough to seal reduces blood flow at the site of contact. [[K7 s. 623]] The book reports the fall in tracheal mucosal blood flow under these conditions as 75%. [[K7 s. 623]]'],
    ['Capillary compression','About 30 mmHg','Ischaemic injury','Sustained pressure on sensitive tissues can cause ischaemia when it exceeds the capillary-arteriolar pressure of about 30 mmHg. [[K7 s. 622–623]] Inflammation may be followed by ulceration, granulation and stenosis. [[K7 s. 623]]'],
    ['Perfusion falling','Hypotension or added pressure','Mucosal flow may stop','With further cuff inflation or induced hypotension, mucosal blood flow may cease completely. [[K7 s. 623]] When assessing pressure at the same site, the patient\'s circulatory state is also important. [[K7 s. 623]]']
  ],
  zaman:[
    ['Intubation','Blade and tube passage','Trauma · reflex response','At the time of intubation, look for malposition as well as dental and soft tissue trauma. [[K7 s. 621]] Cuff puncture and laryngospasm may also be seen at this stage. [[K7 s. 622]]'],
    ['Tube in place','Pressure and displacement','Mucosa · tube patency','Even if the tube appears fixed, the cuff may slip to laryngeal level or bronchial intubation may occur. [[K7 s. 622]] Ulceration at contact surfaces and tube obstruction are different problems of the same period. [[K7 s. 622]]'],
    ['Tube removed','Voice and airway','Oedema · aspiration','Hoarseness may result from vocal cord paralysis or a granuloma. [[K7 s. 622]] Assess oedema and stenosis, which affect airway patency, and laryngeal dysfunction, which affects swallowing safety. [[K7 s. 622]]']
  ],
  spazm:[
    ['Trigger','Secretions or tube','Closure of the glottis','Sensory stimulation of the superior laryngeal nerve can produce strong, involuntary contraction of the laryngeal muscles. [[K7 s. 625]] At extubation, passage of the tube or secretions in the pharynx can trigger this reflex. [[K7 s. 625]]'],
    ['First response','Mask and bag','Gentle positive pressure','The book\'s options are gentle positive-pressure ventilation with 100% oxygen or intravenous lidocaine 1–1.5 mg/kg. [[K7 s. 625]] Vigorous inspiration against a closed airway can lead to negative-pressure pulmonary oedema. [[K7 s. 625]]'],
    ['Spasm and hypoxia','Suxamethonium','Controlled ventilation','If the spasm persists and hypoxia develops, suxamethonium 0.25–0.5 mg/kg may be needed. [[K7 s. 625]] The aim is to relax the laryngeal muscles so that controlled ventilation becomes possible. [[K7 s. 625]]']
  ],
  vaka:[
    ['Trismus','Limited mouth opening','Plan awake intubation','In the abscess case, trismus restricts mouth opening and computed tomography shows the airway displaced to the left. [[K7 s. 629]] Even if a mask seal looks achievable, these are reasons to postpone induction. [[K7 s. 629]]'],
    ['Risk of pus aspiration','Aspiration risk','Preserve the reflexes','Drainage of the abscess into the mouth increases the possibility of aspiration pneumonia. [[K7 s. 628]] In a patient at this risk, it may be more appropriate to limit local anaesthesia to the nasal passages. [[K7 s. 632]]'],
    ['Swelling of the neck','Distorted anatomy','Experienced surgical team','In theory, either a wire or a catheter could be passed retrogradely, but the swelling and anatomical distortion in this case make the procedure difficult. [[K7 s. 632–633]] It is important that experienced help is immediately available. [[K7 s. 633]]']
  ],
  blok:[
    ['Oropharynx','Palatoglossal arch','Glossopharyngeal branches','The branches carrying sensation from the posterior third of the tongue and the oropharynx are targeted bilaterally. [[K7 s. 630]] 2 mL of local anaesthetic is given at the base of the anterior tonsillar pillar on each side. [[K7 s. 630]]'],
    ['Superior laryngeal','Greater horn of the hyoid','Thyrohyoid membrane','Locate the site where the internal branch pierces the thyrohyoid membrane relative to the greater horn of the hyoid. [[K7 s. 631]] The book describes 3 mL of 2% lidocaine 1 cm below the horn on each side. [[K7 s. 631]]'],
    ['Trachea','Cricothyroid membrane','End-expiration','Air entering the syringe as the membrane is crossed confirms the tracheal position. [[K7 s. 631]] The 4 mL of 4% lidocaine given at end-expiration is distributed by the following inspiration and cough. [[K7 s. 631]]']
  ],
  kurtarma:[
    ['Videolaryngoscopy with a bougie failed','Intubating mask','Assess ventilation','If an unanticipated difficult airway prevents intubation with a videolaryngoscope and bougie, an intubating laryngeal mask is tried. [[K7 s. 634]] Ventilation through the mask must be adequate for the subsequent fibreoptic passage. [[K7 s. 634]]'],
    ['Ventilation adequate','FOB and tube through the mask','See the carina','The ETT is first loaded onto the fibreoptic bronchoscope, and the bronchoscope is guided through the laryngeal mask into the trachea. [[K7 s. 634]] The carina is seen at the end of the trachea to confirm placement. [[K7 s. 634]]'],
    ['Cannot oxygenate','Cannot intubate either','Front-of-neck access','In the branch where ventilation remains inadequate, if both intubation and oxygenation fail, an airway through the front of the neck is needed. [[K7 s. 616]] The book recommends that the local team practise its preferred method in simulation before an emergency. [[K7 s. 619]]']
  ]
};

(() => {
  // Her metin parçası tek bir kaynak sayfasına veya sayfa aralığına bağlıdır.
  const bilgi = (sayfa, metin) => metin.split(/(?<=\.)\s+/u)
    .map(cumle => cumle + ' [[K7 s. ' + sayfa + ']]').join(' ');
  const kart = (ad, sayfa, metin) => '<div class="card"><h3>'+ad+'</h3><p>'+bilgi(sayfa,metin)+'</p></div>';
  const sekil = (id, ad) => '<div class="viz"><div class="viz-head">'+ad+'</div><div data-viz="kl02d_'+id+'">'+(KL02D_RESIMLER[id] ? KL02D_RESIMLER[id].gorunumler[0].noktalar.map(n=>'<p><b>'+n.ad+'</b> '+n.metin+'</p>').join('') : '')+(KL02D_SEMALAR[id] || []).map(([ad,,,metin])=>'<p><b>'+ad+'</b> '+metin+'</p>').join('')+'</div><p class="viz-cap"></p></div>';
  const nav = [['fona','Front-of-neck access'],['izlem','Monitor findings'],['konum','Tube position'],['ekstubasyon','Extubation'],['hasar','Complications'],['refleks','Reflex responses'],['vaka','Abscess case'],['blok','Awake intubation'],['kurtarma','Rescue plan'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
  SAYFALAR['dersler/klinik/02d'] = {
    grup:'dersler', eyebrow:'Clinical · Chapter 2 · Lesson 02d', baslik:'Surgical airway, extubation, complications and difficult airway management',
    lede:'If saturation falls after the tube is placed, what do you check first? How do you proceed to induction in a patient with trismus without losing the airway?',
    html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id,ad],i)=>'<button type="button" data-scroll="kl02d-'+id+'"><span>'+String(i+1).padStart(2,'0')+'</span>'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl02d-fona"><h2>When is a front-of-neck airway needed?</h2>
<p class="intro">${bilgi(616,'When intubation and oxygenation both fail, front-of-neck access (FONA) is needed. In selected patients, access can also be obtained beforehand in anticipation of this situation.')}</p>
${sekil('boyun','Tell the membranes apart')}
${sekil('tel','Role of the guidewire in the Seldinger kit')}
${sekil('tel_res','Catheter, wire and tube in the Seldinger technique')}
<p>${bilgi(616,'Tracheostomy is mostly an elective surgical procedure. Emergency options include surgical cricothyrotomy, catheter or needle cricothyrotomy, transtracheal jet ventilation and retrograde intubation.')}</p>
<div class="kl02d-kartlar">
${kart('Scalpel access', '616–619','In surgical cricothyrotomy, the cricothyroid membrane is opened with a horizontal incision and an airway tube is placed. The Difficult Airway Society approach reported in the book favours a scalpel, a bougie and a small endotracheal tube (ETT) for front-of-neck access.')}
${kart('Wire-guided access','616–618','In the Seldinger kit, a catheter attached to a syringe is passed through the membrane into the trachea. When air is aspirated, the guidewire is advanced, the catheter is removed and an incision is made at the site where the wire enters. The dilator is advanced over the wire, then the tube is placed in the trachea together with its introducer.')}
${kart('Giving oxygen through a catheter',618,'A 16 G or 14 G intravenous cannula attached to a syringe is advanced through the membrane towards the carina and air is aspirated. If a jet system is available it is connected, the cannula is secured and oxygen is delivered in short bursts of one second each. Pressure may push the cannula out, and delivering oxygen subcutaneously can cause severe emphysema.')}
${kart('Expiratory pathway',618,'An exit for the delivered gas is necessary to prevent barotrauma. Subcutaneous or mediastinal emphysema may develop, and carbon dioxide may accumulate even when oxygenation appears adequate. After temporary ventilation with the jet, a surgical airway or tracheal intubation is usually needed. The book reports that scalpel cricothyrotomy is increasingly preferred to the jet technique in rescue.')}
${kart('If no jet system is available',618,'The book describes attaching a 3 mL syringe to the catheter with its plunger removed, and fitting the connector of a 7.0 mm internal diameter ETT into the barrel. A breathing circuit or a self-inflating bag can be attached here. This arrangement also needs an adequate outlet for expiration.')}
${kart('Retrograde route','618–619','The wire inside the catheter passed through the membrane is directed cephalad and brought out of the mouth or nose. The end in the neck is held with a clamp to prevent it from slipping back through the membrane. The wire is passed through a fibreoptic bronchoscope (FOB) loaded with a tube, helping placement and confirmation. Alternatively, a small ETT is advanced over the wire and the wire is withdrawn once the position is achieved. An epidural needle and catheter passed through the membrane can also replace the wire.')}
</div><p>${bilgi(619,'It is especially recommended to practise the locally preferred methods in simulation so that the team can use a technique it knows in an emergency.')}</p>
<a href="#/dersler/anatomi/01c">Review the anatomy of the larynx →</a></section>

<section class="wrap blk ders-sec" id="kl02d-izlem"><h2>Which signal changed after the tube was placed?</h2>
<p class="intro">${bilgi(619,'Immediately after placing the tube, auscultate both lungs for breath sounds. Waveform end-tidal carbon dioxide (ETCO₂) measurement is the gold standard, but cardiac output must be present for CO₂ to be produced.')}</p>
${sekil('monitor','Select the change on the monitor')}
<div class="kl02d-kartlar">
${kart('Saturation is falling',619,'Advancement of the tube into a bronchus is a common cause, especially in infants and small children. Check whether the oxygen source is on, whether the patient is being ventilated and whether the circuit is intact. Almost any lung disease can cause ventilation/perfusion mismatch.')}
${kart('Compare the lungs',619,'When looking for bilateral breath sounds, listen for wheezes, rhonchi and crackles. If the cause is unclear, an intraoperative chest radiograph or bedside ultrasonography may be needed. Fibreoptic bronchoscopy both shows the position of the tube and allows mucus plugs to be cleared.')}
${kart('Intervention for oxygenation',619,'In bronchospasm, a bronchodilator is given and inhalational anaesthesia is deepened. In an obese patient, reduced functional residual capacity and atelectasis may contribute to desaturation. Applying positive end-expiratory pressure may improve oxygenation.')}
${kart('ETCO₂ is falling',620,'If ETCO₂ falls suddenly, consider pulmonary thromboembolism and venous air embolism. Other causes that abruptly reduce cardiac output, and a circuit leak, are also investigated.')}
${kart('ETCO₂ is rising',620,'Hypoventilation, increased CO₂ production in malignant hyperthermia or sepsis, exhausted CO₂ absorbent and a fault in the breathing circuit are different possibilities.')}
${kart('Airway pressure is changing',620,'A rise suggests obstruction or kinking of the tube, or reduced lung compliance. Tube patency is checked by suctioning. On auscultation, look for signs of bronchospasm, pulmonary oedema, bronchial intubation and pneumothorax. If pressure falls, look for a circuit leak or accidental extubation.')}
</div></section>

<section class="wrap blk ders-sec" id="kl02d-konum"><h2>Is the tube seen in the trachea at the correct depth?</h2>
<p class="intro">${bilgi('623–624','Seeing the tube pass through the vocal cords helps to exclude oesophageal intubation. A tube that has entered the trachea may nevertheless have advanced into a main bronchus or have its cuff remaining in the larynx.')}</p>
${sekil('derinlik','Match the position with the findings')}
<div class="kl02d-kartlar">
${kart('Oesophagus',623,'Unrecognised oesophageal intubation can have devastating consequences. Watch the tube pass between the cords, listen over both hemithoraces and listen for gurgling over the stomach during ventilation. Expired CO₂ is the most reliable automatic indicator. A chest radiograph, airway ultrasonography or FOB can help with confirmation.')}
${kart('Main bronchus','623–624','A tube advanced too deep usually enters the right main bronchus, because the angle the right bronchus makes with the trachea is less acute than on the left. Unilateral breath sounds, unexpected hypoxia, not feeling the cuff at the sternal notch during inflation and a stiff bag are clues. Peak inspiratory pressure may rise. At a high inspired oxygen concentration, pulse oximetry does not reliably show this error.')}
${kart('Movement of the larynx and neck',624,'A cuff felt over the thyroid cartilage suggests that the tube is too shallow. Laryngeal trauma and slipping of the tube tip into the hypopharynx are possible. The minimum assessment includes lung auscultation, routine capnography and, when needed, cuff palpation. When position changes, the placement is confirmed again. Neck extension or lateral rotation usually moves the tip away from the carina, whereas flexion brings it closer.')}
</div>
${sekil('hareket','In which direction does neck movement carry the tube tip?')}
<p class="viz-foot">Schematic illustration · Tube position is checked when the patient is repositioned. [[K7 s. 624]]</p>
<div class="kl02d-kartlar">
${kart('Recognise perforation',624,'Forceful attempts are avoided. Oesophageal intubation can lead to rupture and mediastinitis. Severe sore throat, fever, sepsis and subcutaneous air noticed as crepitus are warning signs. Early intervention is needed to prevent death. When oesophageal perforation is suspected, an ENT or thoracic surgery opinion is recommended. Repeated forceful attempts, or excessive pressure from the cuff on the undersurface of the cords, can injure the vocal cords.')}
</div></section>

<section class="wrap blk ders-sec" id="kl02d-ekstubasyon"><h2>Choosing the right moment for extubation</h2>
<p class="intro">${bilgi(620,'The patient is usually extubated either under deep anaesthesia or when awake. With either option, adequate recovery from neuromuscular block must be shown first.')}</p>
${sekil('duzey','How does the response to pharyngeal suction change the decision?')}
<div class="kl02d-kartlar">
${kart('Light anaesthesia',620,'Breath-holding or coughing during pharyngeal suction suggests light anaesthesia. Because the risk of laryngospasm increases in this period between deep anaesthesia and wakefulness, removal of the tube is avoided. A complete absence of response to stimulation is consistent with deep anaesthesia. Eye opening or purposeful movement, on the other hand, suggests adequate wakefulness for extubation.')}
${kart('The burden of awake extubation',620,'When an awake patient coughs against the tube, heart rate and both central venous and arterial pressures rise. Intracranial, intra-abdominal and intraocular pressures also rise. The wound may dehisce or bleeding may increase. In an asthmatic patient, the presence of the tube while awake may trigger bronchospasm.')}
${kart('Reducing the response','620–621','To limit the effects of coughing, some practitioners give intravenous lidocaine 1.5 mg/kg 1–2 minutes before suction and extubation. In a patient who cannot tolerate these effects, deep extubation may be preferred. For this choice, the aspiration risk must be low and no difficulty is expected in maintaining airway patency after the tube is out.')}
</div>
${sekil('cikis','Order of extubation and transfer')}
<div class="kl02d-kartlar">
${kart('Before the tube is removed',621,'The pharynx is thoroughly suctioned to reduce the risk of aspirating blood and secretions. Because difficulty may be experienced in re-establishing the airway after the tube is removed, the patient is ventilated with 100% oxygen. Immediately before extubation, release the tape or tie securing the tube and deflate the cuff.')}
${kart('During removal and transfer',621,'The tube is withdrawn in a single smooth movement. Oxygen is given by face mask and continued throughout transfer to the post-anaesthesia care area.')}
</div></section>
<section class="wrap blk ders-sec" id="kl02d-hasar"><h2>Recognising complications by when they occur</h2>
<p class="intro">${bilgi('621–622','Complications of laryngoscopy and intubation can occur at the time of intubation, while the tube is in place or after extubation. In addition to hypoxia and hypercarbia, assess malposition, dental and airway trauma, reflex responses and equipment failures.')}</p>
${sekil('zaman','Timeline of complications')}
<div class="kl02d-kartlar">
${kart('Laryngoscopy and tube passage','621–622','The tube may enter the oesophagus or a bronchus, and the cuff may remain in the larynx or be punctured. A metal blade and a rigid tube can be associated with dental damage, lip, tongue or mucosal laceration, sore throat, mandibular dislocation or retropharyngeal dissection. Hypoxia, hypercarbia, hypertension, tachycardia, raised intracranial and intraocular pressure and laryngospasm may be seen in this period. Dental injury is a common cause of compensation claims, although the amounts claimed are usually small.')}
${kart('While the tube is in place',622,'The tube may be dislodged accidentally, advance into a bronchus or the cuff may slip to laryngeal level. Mucosal inflammation and ulceration, abrasion of the nose, tube obstruction, and fire or explosion are complications of this period.')}
${kart('After the tube is out',622,'Oedema and stenosis may develop in the glottis, subglottis or trachea. Vocal cord granuloma or paralysis may underlie hoarseness. Besides laryngeal dysfunction and aspiration, laryngospasm and negative-pressure pulmonary oedema may be seen.')}
</div>
${sekil('perfuzyon','Effect of pressure on mucosal blood flow')}
<div class="kl02d-kartlar">
${kart('Cuff pressure and perfusion','622–623','If external pressure exceeds the capillary-arteriolar pressure (about 30 mmHg), ischaemia, inflammation, ulceration, granulation and eventually stenosis may develop. Even the lowest cuff pressure that prevents a leak in positive-pressure ventilation (generally at least 20 mmHg) reduces tracheal blood flow at the contact site by 75%. Further inflation of the cuff or induced hypotension may abolish mucosal flow completely.')}
${kart('Croup in a child',623,'Croup caused by glottic, laryngeal or tracheal oedema after intubation can be severe, especially in a child. The benefit of corticosteroids in preventing oedema after extubation is debated. A commonly used example is dexamethasone 0.2 mg/kg, maximum 12 mg.')}
${kart('Voice and throat complaints',623,'If the recurrent laryngeal nerve is injured by cuff pressure or other trauma, vocal cord paralysis, hoarseness and aspiration risk result. Obesity, multiple intubation attempts and long duration of anaesthesia appear to be associated with hoarseness. Applying water-soluble lubricant or local anaesthetic gel to the tube tip or cuff has not reduced complaints, and in some studies increased them. Less sore throat has been reported with tubes of size 6.5 in women and 7.0 in men.')}
${kart('Before trying again',623,'In difficult intubation, repeated laryngoscopy may cause periglottic oedema. Mask ventilation may become impossible even if it was initially effective.')}
${kart('Assess the equipment',625,'Valve and cuff damage is not uncommon, and the tube is carefully inspected before it is placed. Kinking, an aspirated foreign body, or secretions that thicken and dry in the lumen can block the tube. In an environment rich in oxygen or nitrous oxide, diathermy or laser can ignite a polyvinyl chloride tube.')}
</div></section>

<section class="wrap blk ders-sec" id="kl02d-refleks"><h2>Response to an airway stimulus</h2>
<p class="intro">${bilgi('624–625','Under light general anaesthesia, laryngoscopy and intubation cause hypertension and tachycardia. Haemodynamic changes are usually smaller when a laryngeal mask is placed.')}</p>
${sekil('spazm','From stimulus to ventilation in laryngospasm')}
<div class="kl02d-kartlar">
${kart('Haemodynamic response','624–625','Intravenous propofol, lidocaine, an opioid, a beta blocker or deeper inhalational anaesthesia shortly before laryngoscopy can attenuate the response. Drugs that can limit transient hypertension include sodium nitroprusside, glyceryl trinitrate, esmolol, nicardipine and clevidipine. Ventricular premature beats in particular may point to light anaesthesia. Intracranial and intraocular pressures may also rise.')}
${kart('Closure of the glottis',625,'Sensory stimulation of the superior laryngeal nerve can cause strong, involuntary contraction of the laryngeal muscles. Pharyngeal secretions and passage of the tube through the larynx at extubation are triggers. Extubation under deep anaesthesia or when fully awake is often protective, but spasm can rarely develop in an awake patient too.')}
${kart('Restoring ventilation',625,'Gentle positive-pressure ventilation is given with 100% oxygen using a mask and anaesthetic bag, or intravenous lidocaine (1–1.5 mg/kg) is given. If the spasm persists and hypoxia develops, suxamethonium (0.25–0.5 mg/kg) may be needed to relax the laryngeal muscles and allow controlled ventilation. A small dose of propofol or another anaesthetic may be added to this.')}
${kart('Breathing against a closed glottis',625,'In a patient struggling to breathe, the large negative intrathoracic pressure can lead to pulmonary oedema. This complication is seen especially in healthy and physically strong patients. After prolonged intubation and general anaesthesia, suppression of laryngeal reflexes facilitates aspiration.')}
${kart('Bronchospasm',625,'Another reflex response that intubation can trigger is bronchospasm. It is most often seen in asthmatic patients and is sometimes a clue to endobronchial intubation.')}
${kart('COVID-19 and protecting the team',626,'Intubation generates aerosols and exposes nearby staff to the risk of infection. Putting on and taking off personal protective equipment should be practised before the actual procedure. At the time the book was written, the early-intubation approach was giving way to more supplemental oxygen and awake proning, which may reduce the need for intubation. The initial recommendations included videolaryngoscopy, avoiding awake procedures where possible, and rapid sequence induction to avoid bag-mask ventilation. The authors stress that recommendations may change and ask that current national infection control recommendations be consulted.')}
</div></section>

<section class="wrap blk ders-sec" id="kl02d-vaka"><h2>Case · Right submandibular abscess</h2>
<p class="intro">${bilgi(626,'A 47-year-old man with a long history of tobacco and alcohol use is brought in for emergency drainage of a right submandibular abscess.')}</p>
${sekil('vaka','See how the examination finding changes the plan')}
<div class="card"><h3>Examination and imaging</h3><p>${bilgi(629,'There is swelling under the mandible and trismus limiting mouth opening. A mask appears likely to fit the face. On head and neck CT, the infection has spread along the tissue planes and displaced the airway to the left.')}</p></div>
<p>${bilgi('626–627','In an abnormal airway, direct laryngoscopy and oral intubation after induction of general anaesthesia may be dangerous or even impossible. History, head and neck examination and previous anaesthetic records are assessed together. Severe facial deformity may impair the mask seal. In hypopharyngeal disease, patency may depend on muscle tone while awake. In these two groups, apnoea caused by induction, sedation or paralysis is generally avoided until the airway is secured.')}</p>
<h3>Conditions associated with difficult intubation</h3>
<div class="kl02d-kartlar">
${kart('Mass and infection','627–628','Cystic hygroma, haemangioma and haematoma are examples that can produce a mass effect. Haematoma can also occur after neck surgery. Submandibular or peritonsillar abscess and epiglottitis are examples of infection.')}
${kart('Congenital conditions and anatomy','627–628','Difficulty may be seen with Pierre Robin, Treacher Collins and Goldenhar syndromes, laryngeal atresia and craniofacial dysostosis. Micrognathia, prognathism, a large tongue, a high-arched palate, a short neck and prominent upper incisors are anatomical clues.')}
${kart('Trauma and restricted movement','627–628','Fracture of the larynx, mandible or maxilla, inhalation burns and cervical spine injury are associated with difficulty. Obesity and a foreign body are also on the list. Rheumatoid arthritis, ankylosing spondylitis and halo traction can restrict neck extension. Rheumatoid arthritis can also immobilise the arytenoids.')}
${kart('Measurement and observation',628,'Neck extension below 35° and a distance of less than 7 cm between the tip of the mandible and the hyoid suggest that laryngoscopy may be difficult. A sternomental distance below 12.5 cm with the head in full extension and the mouth closed is also a clue. Failure to see the uvula well when the tongue is voluntarily protruded is important. No examination technique is definitive, and signs of difficulty may be subtle.')}
${kart('Extent of the infection',628,'In temporomandibular joint restriction not expected to resolve with paralysis, a nasal fibreoptic route is considered. An infection confined to the floor of the mouth does not usually obstruct nasal passage. If the hypopharynx is involved down to the level of the hyoid, every translaryngeal procedure becomes difficult.')}
${kart('Obstruction and aspiration',628,'Chest retraction and stridor suggest obstruction, and agitation, restlessness, anxiety or lethargy suggest hypoxia. Recent food intake or drainage of pus from the abscess into the mouth increases the possibility of aspiration pneumonia. In these conditions, techniques that abolish laryngeal reflexes, such as topical anaesthesia, are avoided.')}
</div>
${sekil('stabilizasyon','Head support for in-line stabilisation')}
<div class="kl02d-kartlar">
${kart('Cervical spine','628–629','Cervical arthritis or a previous fusion can make the sniffing position difficult. Fibreoptic intubation may be considered in these patients and in trauma patients whose neck is unstable or has not yet been assessed and cleared. The alternative is laryngoscopy with manual in-line stabilisation. In the book\'s example, one person holds the head and neck of the patient on a backboard without moving them, and the existing collar is left in place. A second person applies cricoid pressure and a third performs laryngoscopy and intubation.')}
</div></section>

<section class="wrap blk ders-sec" id="kl02d-blok"><h2>Planning an awake intubation</h2>
<p class="intro">${bilgi(629,'In this case, mouth opening is limited and the position and shape of the glottis have changed. Induction is postponed until the airway is secured.')}</p>
${sekil('blok','Local anaesthesia options by sensory territory')}
${sekil('blok_res','Three block sites for awake intubation')}
<p>${bilgi(629,'Oral or nasal intubation can be performed in an awake or anaesthetised patient with direct, fibreoptic or video-assisted visualisation. For this patient, awake fibreoptic intubation, awake videolaryngoscopy or awake use of an optical stylet are options. The choice depends on the available equipment and on the team\'s experience and preference.')} <a href="#/dersler/klinik/02c">Review intubation techniques →</a></p>
<div class="kl02d-kartlar">
${kart('Preparation and communication','629–630','An emergency surgical airway may be needed. An experienced team including the surgeon is present in the operating theatre, and the equipment is opened and ready. The neck may be prepared and draped. Explaining every planned step to the patient usually improves cooperation.')}
${kart('Premedication',630,'Loss of consciousness or impairment of airway reflexes can result in obstruction or aspiration. Glycopyrronium bromide is a suitable option because it reduces upper airway secretions without crossing the blood–brain barrier. Parenteral sedatives are titrated very carefully. Dexmedetomidine and ketamine are options that can preserve respiratory effort.')}
${kart('Glossopharyngeal block','630–631','The lingual and some pharyngeal branches of the glossopharyngeal nerve are targeted for sensation of the posterior third of the tongue and the oropharynx. The tongue is pulled aside with a tongue depressor, and 2 mL of local anaesthetic is given on each side at the base of the palatoglossal arch (anterior tonsillar pillar) with a 25 G spinal needle. These lingual branches are different from the lingual nerve, a branch of the trigeminal nerve.')}
${kart('Superior laryngeal nerve block',631,'For anaesthesia of the airway below the epiglottis, bilateral superior laryngeal nerve blocks and a transtracheal block can be used together. 3 mL of 2% lidocaine is infiltrated 1 cm below each greater horn of the hyoid. This point is where the internal branch of the superior laryngeal nerve crosses the thyrohyoid membrane.')}
${kart('Transtracheal block',631,'With the neck extended, the cricothyroid membrane is identified and crossed. Once the intratracheal position is confirmed by air aspiration, 4 mL of 4% lidocaine is given into the trachea at end-expiration. The deep inspiration and cough that follow distribute the drug through the trachea.')}
${kart('Tolerance and loss of reflexes','631–632','Blocks can make it easier for the awake patient to tolerate the tube. Suppression of protective cough and swallowing reflexes increases the aspiration risk. Topical anaesthesia of the pharynx can rarely impair reflex control of glottic diameter and cause transient obstruction. A simpler option is to have the patient inhale atomised lidocaine for a few minutes before the procedure, as in outpatient bronchoscopy.')}
${kart('Nasal preparation in the case',632,'Because of the aspiration risk, it may be more appropriate to limit local anaesthesia to the nasal passages. 4% cocaine has no advantage over a mixture of 4% lidocaine with 0.25% phenylephrine and can cause cardiovascular side effects. The maximum safe dose of local anaesthetic is calculated in advance and not exceeded. Application to the nasal mucosa with cotton-tipped applicators continues until a nasal airway lubricated with lidocaine gel can be placed with minimal discomfort. Because benzocaine spray can cause methaemoglobinaemia, the authors prefer lidocaine.')}
</div></section>
<section class="wrap blk ders-sec" id="kl02d-kurtarma"><h2>If the first technique fails</h2>
<p class="intro">${bilgi(634,'An unexpected difficult airway can occur in elective surgery and also in emergency intubation in the intensive care unit, the emergency department or on the ward.')}</p>
${sekil('kurtarma','Follow the ventilation decision in the rescue pathway')}
${sekil('maske','Examine the intubating laryngeal mask')}
<p>${bilgi(634,'If videolaryngoscopy fails despite an attempt with an intubating bougie, an intubating laryngeal mask is tried. If the mask provides adequate ventilation, an FOB loaded with an ETT can be advanced through the mask into the trachea. Seeing the carina confirms the position.')}</p>
<div class="kl02d-kartlar">
${kart('Case-specific hazard',632,'In a patient who has not been paralysed, laryngospasm can develop even while awake, and positive-pressure mask ventilation may become impossible. Even if the spasm is resolved with suxamethonium, relaxation of the pharyngeal muscles may close the upper airway. If the patient still cannot be ventilated, emergency cricothyrotomy may be life-saving.')}
${kart('Limit of the retrograde technique','632–633','A retrograde guidewire or epidural catheter can be directed cephalad and retrieved from the mouth or nose. After the ETT passed over it enters the larynx, the guide is withdrawn. Passing the wire through the FOB suction channel, or through the lumen of a re-intubation stylet loaded with an ETT, may ease the turn of the tube at the laryngeal inlet thanks to the thick shaft. In this patient, swelling of the neck and distorted anatomy make retrograde attempts difficult. In anticipated exceptional difficulty, experienced help should be immediately available.')}
</div>
<h3>What should a portable difficult airway trolley contain?</h3>
<ul>
<li>${bilgi(633,'Rigid blades in designs and sizes other than those routinely used, fibreoptic intubation equipment and various video and indirect laryngoscopes are recommended for visualisation.')}</li>
<li>${bilgi(633,'ETTs and laryngeal masks of different sizes and devices to guide the tube are kept available. A semi-rigid stylet, a hollow stylet that allows jet ventilation, a lighted stylet and forceps that guide the distal tip of the tube are examples.')}</li>
<li>${bilgi(633,'A retrograde intubation kit and at least one device suitable for non-surgical emergency ventilation are recommended. A transtracheal jet ventilator, a hollow jet stylet or a Combitube are examples of this second group.')}</li>
<li>${bilgi(633,'Cricothyrotomy equipment for emergency surgical access and a detector of expired CO₂ are also on the list. The contents of the trolley are adapted to the needs, experience and preferences of the practitioner and the institution.')}</li>
</ul></section>

<section class="wrap blk ders-sec" id="kl02d-p1"><h2>Part I · Multiple true–false</h2><p>Assess each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl02d-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl02d-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl02d-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl02d-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>A 47-year-old patient with a right submandibular abscess has trismus, and the airway is displaced to the left on CT. [[K7 s. 626–629]] A mask seal appears possible. [[K7 s. 629]] How do you secure the airway before drainage?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>I review previous anaesthetic records, assess mouth opening, look for signs of obstruction, hypoxia and pus draining into the mouth, and ask about recent food intake. [[K7 s. 626–628]]</li>
<li>Because of displacement of the glottis and trismus, I postpone induction and, depending on experience and equipment, choose an awake fibreoptic, video or optical stylet technique. [[K7 s. 629]]</li>
<li>I explain the plan to the patient, consider glycopyrronium bromide for secretions, and titrate parenteral sedation carefully. [[K7 s. 630]] Because of the aspiration risk, I consider limiting local anaesthesia to the nose. [[K7 s. 632]]</li>
<li>I call the surgeon to theatre and prepare the neck and an open surgical airway set. [[K7 s. 629–630]] Swelling of the neck may also make retrograde wire passage difficult. [[K7 s. 633]]</li></ol>
<div class="note"><b>Draw/Explain.</b> In the awake attempt, start from closure of the glottis. [[K7 s. 632]] Show why ventilation may still not be possible after the loss of pharyngeal tone following suxamethonium, and at what point surgical access is needed. [[K7 s. 632]]</div>
<div class="note plain"><b>Follow-up questions</b><ul><li>If you feel the cuff over the thyroid cartilage, what tube position do you suspect? [[K7 s. 624]]</li><li>If hypoxia develops while laryngospasm persists at extubation, what do you do? [[K7 s. 625]]</li><li>Under what conditions do you proceed with an FOB through an intubating laryngeal mask? [[K7 s. 634]]</li></ul></div></section>
<section class="wrap blk ders-sec" id="kl02d-ozet"><h2>Summary</h2><ul class="ozet">
<li>If intubation and oxygenation both fail, front-of-neck access is needed. [[K7 s. 616]]</li>
<li>Waveform capnography and bilateral auscultation complement each other in assessing tube position. [[K7 s. 619]] Check the depth of the tube again when the patient is repositioned. [[K7 s. 624]]</li>
<li>Before extubation, assess together recovery of muscle strength, the level of anaesthesia, the risk of aspiration, and the likelihood of being able to protect the airway once the tube is out. [[K7 s. 620–621]]</li>
<li>In submandibular abscess and trismus, plan to secure the airway before induction and prepare for surgical rescue with an experienced team. [[K7 s. 629–630]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="02d"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/02c">← Direct, nasotracheal and flexible fibreoptic intubation</a><a href="#/dersler/klinik/03a">Next: Preoperative cardiac risk assessment in non-cardiac surgery →</a></nav></section>`
  };
})();
