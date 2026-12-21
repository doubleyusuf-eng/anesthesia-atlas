(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak yardımcılar ---------- */
  const yol = (S, d, dolgu, cizgi, w = 1.8, ekstra = '') =>
    `<path d="${d}" style="fill:${S.renk(dolgu)};stroke:${S.renk(cizgi)};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ekstra}"/>`;
  const karar = (S, cx, cy, hw, hh, yazi, acik) =>
    yol(S, `M${cx - hw} ${cy}L${cx} ${cy - hh}L${cx + hw} ${cy}L${cx} ${cy + hh}Z`, acik ? 'accent-soft' : 'paper', acik ? 'accent' : 'muted', acik ? 2.4 : 1.6)
    + S.t(cx, cy + 5 - ((yazi.length - 1) * 16) / 2, yazi, { a: 'middle', c: 'b k', lh: 16 });
  const eylem = (S, x, y, w, h, yazi, ren, acik, lh = 16) =>
    S.kutu(x, y, w, h, { yazi, yc: 'k', lh, renk: acik ? ren : 'line', dolgu: acik ? ren + '-soft' : 'paper', w: acik ? 2.2 : 1.4 });
  const dal = (S, pts, acik, ren = 'accent') => S.ok(pts, { renk: acik ? ren : 'muted', w: acik ? 3 : 1.4, soluk: false });
  // Her iki kadranda bir tur aynı süreyi gösterir.
  function saat(S, x, y, ad, dk, esik, renk, aktif) {
    const aci = v => v * 15;
    const ton = dk > esik ? 'crit' : renk;
    let g = `<g transform="translate(${x} ${y})">`
      + S.t(0, -109, ad, { a:'middle', c:'b' })
      + S.kutu(-7,-89,14,15,{r:2,renk:'muted'})
      + S.kutu(-13,-95,26,9,{r:3,renk:'muted',dolgu:'line'})
      + S.daire(0,0,78,{renk:'muted',dolgu:'line'})
      + S.daire(0,0,73,{renk:'paper',w:3});
    const yay = (r, v, c, w) => `<circle r="${r}" transform="rotate(-90)" stroke-dasharray="${v*Math.PI*r/12} ${2*Math.PI*r}" style="fill:none;stroke:${S.renk(c)};stroke-width:${w}"/>`;
    g += yay(64,24,'line',9) + yay(64,esik,renk+'-soft',9);
    for (let k=0;k<24;k++) {
      g += `<g transform="rotate(${aci(k)})">` + S.cizgi([ [0,-70],[0,k%3 ? -66 : -60] ],{renk:'muted',w:1.4}) + '</g>';
    }
    g += yay(53,dk,ton,6)
      + `<g transform="rotate(${aci(esik)})">` + yol(S,'M-6 -76 H6 L0 -60 Z',renk,renk) + '</g>'
      + `<g transform="rotate(${aci(dk)})">` + yol(S,'M-3 10 L0 -56 L3 10 Z',ton,ton) + '</g>'
      + S.daire(0,0,5,{renk:ton,w:3})
      + S.t(0,102,aktif ? dk.toFixed(1)+' min' : 'Waiting',{a:'middle',c:'b',renk:ton})
      + S.t(0,124,'Threshold  '+esik+' min',{a:'middle',c:'b k',renk});
    return g+'</g>';
  }

  VIZ.kl18c_secim = (el) => SEKIL.sahne(el, {
    baslik:'Time from induction and uterine incision to delivery',
    vb:[640,335], vbDar:[360,333], hareket:true, sure:9,
    secenek:{id:'teknik',ad:'Anaesthesia',liste:[{d:'ga',ad:'General'},{d:'rej',ad:'Regional'}]},
    param:[
      {id:'once',ad:'Induction → incision',min:1,max:14,adim:1,deger:6,birim:'min'},
      {id:'ins',ad:'Incision → delivery',min:0.5,max:8,adim:0.5,deger:2,birim:'min'}
    ],
    ciz:(S,t,p)=>{
      const ga=p.teknik==='ga', bas=ga?p.once:0, son=bas+p.ins;
      const dk=son*Math.min(1,t/6), w=S.w, orta=w/2;
      const x=v=>34+(w-68)*v/son;
      let g=ga?saat(S,w/4,135,'Induction',dk,10,'basic',true):'';
      g+=saat(S,ga?w*0.75:orta,135,S.dar?'Uterine incision':'Uterine incision',Math.max(0,dk-bas),3,'clin',dk>=bas);
      if(ga) g+=S.cizgi([ [34,284],[x(bas),284] ],{renk:'basic',w:7});
      return g+S.cizgi([ [x(bas),284],[w-34,284] ],{renk:'clin',w:7})
        +S.daire(x(bas),284,5,{renk:'clin'})
        +S.daire(x(dk),284,8,{renk:'ink',w:3})
        +S.t(orta,317,dk>=son?'Delivery':dk<bas?'Before incision':'After incision',{a:'middle',c:'b'});
    },
    metin:p=>{
      const n=p.once+p.ins, fmt=v=>String(v);
      el.querySelector('[data-k="once"]').closest("label").hidden=p.teknik==='rej';
      const a=p.teknik==='rej'?'Fetal drug exposure is lower with regional anaesthesia [[K7 s. 1625]]. ':
        '<b>Induction to delivery '+fmt(n)+' dk.</b> '+(n<=10?'Within the first 10 minutes, drug-induced fetal depression is usually clinically insignificant':'The interval exceeds 10 minutes. The source gives no risk estimate for this interval')+' [[K7 s. 1626]]. ';
      return a+'<b>Incision to delivery '+fmt(p.ins)+' dk.</b> '+(p.ins>3?'This interval exceeds 3 minutes. With either technique, Apgar scores and pH are lower in this group':'This interval does not exceed the 3-minute threshold associated with lower Apgar scores and pH')+' [[K7 s. 1626]].';
    }
  });

  VIZ.kl18c_lud = (el) => SEKIL.cizim(el, {
    baslik: 'Left uterine displacement (LUD) and aortocaval decompression in caesarean delivery',
    giris: 'Tap the numbered points to examine how a wedge under the right hip shifts the uterus to the left and relieves vascular compression [[K7 s. 1626, 1633]].',
    gorunumler: [
      {
        ad: 'Schematic axial section',
        resim: '../img/klinik/18c-lud.webp',
        en: 1024,
        boy: 765,
        noktalar: [
          { x: 180, y: 560, ad: 'Wedge under right hip', metin: 'A wedge placed under the patient\'s right hip tilts the trunk to the left and provides left uterine displacement (LUD) [[K7 s. 1626, 1633]].' },
          { x: 429, y: 443, ad: 'Inferior vena cava (decompressed)', metin: 'In the supine parturient, a wedge under the right hip displaces the uterus to the left [[K7 s. 1626, 1633]]. The cross-section is schematic [[K7 s. 1626, 1633]].' },
          { x: 649, y: 511, ad: 'Abdominal aorta', metin: 'The aorta lies in front of and slightly to the left of the vertebral column (schematic section); the uterus is displaced to the left to reduce aortocaval compression [[K7 s. 1626, 1633]].' },
          { x: 610, y: 300, ad: 'Gravid uterus displaced to the left', metin: 'After spinal injection the patient lies supine with the uterus displaced to the left and 40%–50% supplemental oxygen should be given [[K7 s. 1626]].' },
          { x: 520, y: 471, ad: 'Lumbar vertebral body', metin: 'The great vessels lie in front of the lumbar vertebral body; with the wedge the pelvis is raised on the right (schematic section) [[K7 s. 1633]].' },
          { x: 830, y: 675, ad: 'Operating table level', metin: 'In regional anaesthesia a slight Trendelenburg position may help to reach the T4 sensory level; excessive Trendelenburg may impair gas exchange [[K7 s. 1626]].' }
        ]
      }
    ]
  });

  VIZ.kl18c_hava_res = (el) => SEKIL.cizim(el, {
    baslik: 'Flat supine and ramped positions in the obese pregnant woman',
    giris: 'Compare the chin-neck relationship in the upper panel with the position produced when the shoulders are supported in the lower panel [[K7 s. 1629–1630]].',
    gorunumler: [{
      ad: 'Side view', resim: '../img/klinik/18c-rampa.webp', en: 1024, boy: 768,
      noktalar: [
        { x: 128, y: 102, ad: 'Head · flat', metin: 'Flat supine positioning may restrict head extension [[K7 s. 1630]].' },
        { x: 202, y: 208, ad: 'Atlanto-occipital region · flat', metin: 'Extension may remain limited at this joint at the base of the skull [[K7 s. 1629–1630]].' },
        { x: 357, y: 313, ad: 'Flat table under the shoulders', metin: 'In the upper panel there is no additional support raising the shoulders [[K7 s. 1630]].' },
        { x: 265, y: 180, ad: 'Neck · flat', metin: 'A short neck is one of the findings that predict difficult intubation [[K7 s. 1629]].' },
        { x: 791, y: 108, ad: 'Gravid abdomen · flat', metin: 'The abdominal contour can be seen in both positions. The variable being compared is the position of the head and neck [[K7 s. 1629–1630]].' },
        { x: 124, y: 430, ad: 'Head · ramped', metin: 'When the shoulders are elevated, the head extends more easily [[K7 s. 1630]].' },
        { x: 193, y: 508, ad: 'Atlanto-occipital region · ramped', metin: 'The raised chin shows extension at the base of the skull [[K7 s. 1630]].' },
        { x: 289, y: 660, ad: 'Support under the shoulders', metin: 'The ramp elevates the shoulders [[K7 s. 1630]].' },
        { x: 271, y: 488, ad: 'Neck · ramped', metin: 'The head is extended while the cervical spine is in slight flexion [[K7 s. 1629–1630]].' },
        { x: 723, y: 548, ad: 'Gravid abdomen · ramped', metin: 'There is no support at abdominal level. The ramp elevates the upper trunk [[K7 s. 1630]].' }
      ]
    }]
  });

  VIZ.kl18c_alg_res = (el) => SEKIL.cizim(el, {
    baslik: 'Obstetric difficult airway trolley',
    giris: 'Examine the equipment kept ready for a difficult airway [[K7 s. 1629–1631]].',
    gorunumler: [{
      ad: 'Equipment on the trolley', resim: '../img/klinik/18c-havayolu-arabasi.webp', en: 1024, boy: 768,
      noktalar: [
        { x: 277, y: 91, ad: 'Video laryngoscope', metin: 'A laryngoscope with a screen is kept ready for difficult intubation [[K7 s. 1629–1630]].' },
        { x: 478, y: 145, ad: 'Short-handled laryngoscope', metin: 'Large breasts may restrict movement of a long handle. A short handle and different blades are kept ready [[K7 s. 1629]].' },
        { x: 260, y: 248, ad: '6 mm tube with stylet', metin: 'At least one spare 6 mm endotracheal tube is prepared with a stylet in place [[K7 s. 1629]].' },
        { x: 480, y: 268, ad: 'Magill forceps', metin: 'Helps to guide the tube during nasal intubation [[K7 s. 1629]].' },
        { x: 603, y: 278, ad: 'Laryngeal mask airway (LMA)', metin: 'Can be used for ventilation in failed intubation [[K7 s. 1631]].' },
        { x: 741, y: 285, ad: 'Intubating LMA', metin: 'This laryngeal mask is designed for intubation [[K7 s. 1629]].' },
        { x: 194, y: 352, ad: 'Fibreoptic bronchoscope', metin: 'When a difficult airway is anticipated, awake fibreoptic intubation may be considered [[K7 s. 1630]].' },
        { x: 460, y: 341, ad: 'Transtracheal jet ventilation set', metin: 'Difficult airway equipment should allow transtracheal jet ventilation [[K7 s. 1630]].' },
        { x: 669, y: 367, ad: 'Oesophageal-tracheal Combitube', metin: 'An airway device that can be kept immediately accessible when needed [[K7 s. 1629–1630]].' },
        { x: 640, y: 455, ad: 'Cricothyrotomy set', metin: 'When ventilation cannot be achieved, a surgical airway may be needed [[K7 s. 1631]].' }
      ]
    }]
  });

  VIZ.kl18c_hava = (el) => SEKIL.sahne(el,{
    baslik:'Chin-to-chest distance and shoulder support',
    vb:[640,465],vbDar:[360,279],
    secenek:{id:'konum',ad:'Position',liste:[{d:'r',ad:'Ramped'},{d:'d',ad:'Flat supine'}]},
    ciz:(S,t,p)=>{
      const r=p.konum==='r', k=S.w/640, y=r?334:0;
      const boy=r?420:334;
      const nokta=(x,b,u,v,ad)=>S.cizgi([ [x,b],[u,v] ],{renk:'paper',w:5}) + S.cizgi([ [x,b],[u,v] ],{renk:'ink',w:2})
        +S.daire(x,b,5,{renk:'ink',dolgu:'paper'})
        +S.kutu(u-32,v-25,64,23,{dolgu:'paper',renk:'paper'})+S.t(u,v-8,ad,{a:'middle',c:'b'});
      return `<svg width="${S.w}" height="${boy*k}" viewBox="0 ${y} 640 ${boy}" overflow="hidden"><image href="../img/klinik/18c-rampa.webp" width="1024" height="768"/></svg>`
        +nokta((r?310:325)*k,(r?65:109)*k,S.w*.65,34,'Chin')
        +(r?nokta(272*k,352*k,98*k,401*k,'Wedge'):'')
        +S.t(S.w/2,boy*k+29,r?'Head extension with shoulder support':'Chin close to chest',{a:'middle',c:'b',renk:r?'basic':'clin'});
    },
    metin:p=>p.konum==='r'?'Elevating the shoulders slightly flexes the neck. Extending the head at the atlanto-occipital joint facilitates intubation [[K7 s. 1630]].':'Lying flat may limit head extension in an obese parturient with a short neck [[K7 s. 1629–1630]].'
  });

  /* ---------- 4) Başarısız entübasyon algoritması (Şekil 41–3 mantığı) ---------- */
  VIZ.kl18c_alg = (el) => SEKIL.adim(el, {
    baslik: 'Obstetric failed intubation algorithm',
    vb: [640, 340],
    vbDar: [360, 370],
    oto: false,
    ortak: (S, i) => {
      const d = S.dar;
      const yol0 = i <= 1; // ventilasyon yeterli dalı
      const etk = (x, y, a, ak) => S.t(x, y, a, { c: 'b k', renk: ak ? 'accent' : 'muted', a: 'middle' });
      if (!d) {
        return eylem(S, 150, 6, 340, 44, ['Failed intubation:', 'cricoid pressure + ventilation by mask or LMA'], 'warn', true)
          + dal(S, [ [320, 50], [320, 74] ], true)
          + karar(S, 320, 110, 124, 36, ['Ventilation','adequate?'], true)
          + dal(S, [ [196, 110], [165, 110], [165, 158] ], yol0, 'ok') + etk(180, 102, 'Yes', yol0)
          + karar(S, 165, 194, 120, 36, ['Fetal distress', 'present?'], yol0)
          + dal(S, [ [45, 194], [45, 266] ], i === 0, 'basic') + etk(75, 236, 'No', i === 0)
          + dal(S, [ [285, 194], [285, 266] ], i === 1, 'crit') + etk(312, 236, 'Yes', i === 1)
          + eylem(S, 2, 266, 166, 56, ['Wake the patient', 'Awake intubation'], 'basic', i === 0)
          + eylem(S, 174, 266, 166, 56, ['O₂ + volatile agent','Proceed to delivery'], 'crit', i === 1)
          + dal(S, [ [444,110],[510,110],[510,178] ], i===2,'crit') + etk(486,100,'No',i===2)
          + eylem(S,392,178,236,72,['Jet ventilation or','emergency cricothyrotomy','or tracheostomy'],'crit',i===2);
      }
      return eylem(S, 2, 4, 236, 44, ['Failed intubation:', 'cricoid pressure + mask/LMA'], 'warn', true)
        + dal(S, [ [120, 48], [120, 70] ], true)
        + karar(S, 120, 106, 100, 36, ['Ventilation','adequate?'], true)
        + dal(S, [ [120, 142], [120, 176] ], yol0, 'ok') + etk(146, 164, 'Yes', yol0)
        + karar(S, 120, 212, 100, 36, ['Fetal distress', 'present?'], yol0)
        + dal(S, [ [20, 212], [20, 292] ], i === 0, 'basic') + etk(46, 262, 'No', i === 0)
        + dal(S, [ [220, 212], [220, 292] ], i === 1, 'crit') + etk(196, 262, 'Yes', i === 1)
        + eylem(S, 2, 292, 176, 64, ['Wake the patient','Awake intubation'], 'basic', i === 0)
        + eylem(S, 184, 292, 174, 64, ['O₂ + volatile agent','Proceed to delivery'], 'crit', i === 1)
        + dal(S, [ [220,106],[291,106],[291,138] ], i===2,'crit') + etk(258,96,'No',i===2)
        + eylem(S,228,138,130,124,['Jet ventilation','or emergency','krikotirotomi','or','trakeostomi'],'crit',i===2,19);
    },
    adimlar: [
      { ad: 'Adequate ventilation, no distress', metin: 'If ventilation is adequate and there is no fetal distress, wake the patient. Proceed to awake intubation under topical or regional local anaesthesia [[K7 s. 1631]].' },
      { ad: 'Adequate ventilation, distress present', metin: 'If ventilation is adequate but the fetus is distressed, proceed to delivery using a potent volatile agent in oxygen. Sevoflurane may cause the least respiratory depression. After delivery, add N2O and reduce the volatile agent concentration. Have the Fastrach (intubating LMA) available [[K7 s. 1629–1631]].' },
      { ad: 'Inadequate ventilation', metin: 'If ventilation also fails with a mask or LMA, transtracheal jet ventilation or immediate cricothyrotomy or tracheostomy is required [[K7 s. 1631]]. Have a Combitube available [[K7 s. 1630]]. ' }
    ]
  });

  /* ---------- 5) 10 adımlık GA: anestezi kaydı çizelgesi ---------- */
  VIZ.kl18c_rsi = (el) => SEKIL.sahne(el, {
    baslik:'General anaesthetic record showing agent concentrations in relation to delivery and uterine atony',
    vb:[640,345],vbDar:[360,362],
    secenek:{id:'atoni',ad:'Uterus',liste:[{d:'yok',ad:'Contracting normally'},{d:'var',ad:'Atony'}]},
    param:[{id:'faz',ad:'Stage',min:1,max:6,adim:1,deger:4,birim:'/6'}],
    ciz:(S,t,p)=>{
      const at=p.atoni==='var', w=S.w, a=p.faz-1;
      const ad=['Preparation','RSI','Maintenance','After delivery','Tone','Emergence'];
      const x=i=>w*(i+.5)/6;
      const met=(u,v,b,c='ink')=>S.t(u,v,b,{a:'middle',c:'b k',renk:c});
      let g=S.cizgi([ [x(0),22],[x(5),22] ],{renk:'line',w:4});
      ad.forEach((z,i)=>{
        g+=S.daire(x(i),22,7,{dolgu:i===a?'accent':'paper',renk:i===a?'accent':'muted',w:3})
          +met(x(i),51,i===3 && S.dar?['Delivery','complete']:z,i===a?'accent':'muted');
      });
      // Ayrı birimler, ayrı ölçekler. Boş alanlar sıfır ölçümü değildir.
      const merkez=i=>w*(i+.5)/3;
      const seri=(i,y,v,etiket,renk)=>{
        const u=merkez(i), h=v*53;
        return S.kutu(u-w/10,y-h,w/5,Math.max(1,h),{r:3,dolgu:renk+'-soft',renk,w:2})
          +met(u,y-h-8,etiket,renk);
      };
      if(a>=2 && a<=4) g+=`<rect x="${(a-2)*w/3}" y="79" width="${w/3}" height="261" rx="9" style="fill:${S.renk('accent-soft')};opacity:.55"/>`;
      return g+met(merkez(0),104,'Until delivery')+met(merkez(1),104,'After delivery')+met(merkez(2),104,at?'Atony':'Good tone')
        +S.cizgi([ [8,199],[w-8,199] ],{renk:'line'})
        +seri(0,199,1,'≤1 MAC','clin')+seri(1,199,.75,'0,75 MAC','clin')
        +(at?seri(2,199,0,'Stop','crit'):met(merkez(2),171,['No extra','step'],'muted'))
        +met(w/2,221,'Volatile agent','clin')
        +seri(1,306,.7,'≤70%','basic')
        +S.cizgi([ [8,307],[w-8,307] ],{renk:'line'})
        +met(w/2,331,'N₂O may be added','basic');
    },
    metin: (p) => {
      const a = +p.faz, atoni = p.atoni === 'var';
      const m = [
        'The patient lies supine with a wedge under the right hip to displace the uterus to the left; 30 mL 0.3 M sodium citrate should have been given 30–45 min before induction, denitrogenation with 100% O2 for 3–5 min is performed while the monitors are attached, and the surgical field is draped [[K7 s. 1629, 1633]].',
        'When the surgeons are ready, propofol 2 mg/kg (ketamine 1–2 mg/kg in hypovolaemia) + suxamethonium 1.5 mg/kg is given with cricoid pressure; surgery does not start until tracheal tube placement is confirmed, and hyperventilation to a PaCO2 <25 mm Hg is avoided [[K7 s. 1633]].',
        'Until the baby is delivered, up to 1 MAC volatile agent in 50% air / O2; an intermediate-acting relaxant is used (the block may be prolonged in women receiving magnesium) [[K7 s. 1633]].',
        'After delivery, up to 70% N2O is added and the volatile is reduced to 0.75 MAC (preserves amnesia, does not impair uterine contraction). In a low-risk elective case, a slow 0.3–1 IU oxytocin bolus over 1 min is given, followed by a 5–10 IU/h infusion for 4 h [[K7 s. 1633]].',
        atoni
          ? 'If the uterus does not contract readily, an opioid is given and the halogenated agent is stopped; methylergometrine 0.2 mg (in 100 mL normal saline over 10 min) or 15-methyl PGF2α 0.25 mg IM may be added [[K7 s. 1633–1634]].'
          : 'Skip this step if the uterus contracts well. Otherwise give an opioid, stop the halogenated agent and add methylergometrine or 15-methyl PGF2α [[K7 s. 1633–1634]]. ',
        'Before emergence the stomach is aspirated with an orogastric tube; neuromuscular block is fully reversed, the gastric tube is removed and the patient is extubated fully awake [[K7 s. 1634]].'
      ];
      return `<b>Stage ${a}.</b> Blank areas on the schematic record contain no measurements [[K7 s. 1633–1634]]. ${m[a - 1]}`;
    }
  });

  /* ---------- 6) Acil sezaryen karar ağacı ---------- */
  VIZ.kl18c_acil = (el) => SEKIL.adim(el, {
    baslik: 'Emergency caesarean delivery: true emergency or is there extra time?',
    vb: [640, 344],
    vbDar: [360, 348],
    oto: false,
    ortak: (S, i) => {
      const d = S.dar;
      const GA = i === 0 || i === 2, RJ = i === 1;
      const etk = (x, y, a, ak) => S.t(x, y, a, { c: 'b k', renk: ak ? 'accent' : 'muted', a: 'middle' });
      if (!d) {
        return eylem(S, 130, 6, 380, 38, ['Emergency caesarean: immediate communication with the obstetrician'], 'warn', true)
          + dal(S, [ [320, 44], [320, 62] ], true)
          + karar(S, 320, 98, 132, 36, ['Immediate risk','present?'], true)
          + dal(S, [ [452, 98], [536, 98], [536, 150] ], i === 0, 'crit') + etk(494, 90, 'Yes', i === 0)
          + dal(S, [ [188, 98], [150, 98], [150, 132] ], i !== 0, 'accent') + etk(168, 90, 'No', i !== 0)
          + karar(S, 150, 170, 128, 38, ['Extra time','present?'], i !== 0)
          + dal(S, [ [150, 208], [150, 252] ], RJ, 'ok') + etk(172, 236, 'Yes', RJ)
          + dal(S, [ [278, 170], [370, 170], [370, 196], [436, 196] ], i === 2, 'crit') + etk(322, 162, 'No', i === 2)
          + eylem(S,436,150,200,92,['Rapid general anaesthesia','(RSI)'],'crit',GA)
          + eylem(S,2,252,300,64,['Consider regional anaesthesia','Epidural or spinal'],'ok',RJ);
      }
      return eylem(S, 10, 4, 340, 44, ['Emergency caesarean:', 'immediate communication with the obstetrician'], 'warn', true)
        + dal(S, [ [110, 48], [110, 64] ], true)
        + karar(S, 110, 100, 104, 36, ['Immediate risk','present?'], true)
        + dal(S, [ [214, 100], [232, 100] ], i === 0, 'crit') + etk(200, 88, 'Yes', i === 0)
        + eylem(S,232,60,126,128,['Rapid general','anestezi','(RSI)'],'crit',GA,19)
        + dal(S, [ [110, 136], [110, 170] ], i !== 0, 'accent') + etk(134, 158, 'No', i !== 0)
        + karar(S, 110, 206, 104, 36, ['Extra time', 'present?'], i !== 0)
        + dal(S, [ [214, 206], [290, 206], [290, 190] ], i === 2, 'crit') + etk(252, 226, 'No', i === 2)
        + dal(S, [ [110, 242], [110, 276] ], RJ, 'ok') + etk(134, 266, 'Yes', RJ)
        + eylem(S,4,276,352,58,['Consider regional anaesthesia','Epidural or spinal'],'ok',RJ,19);
    },
    adimlar: [
      { ad: 'True emergency', metin: 'If the mother, the fetus or both are in immediate danger (massive haemorrhage, cord prolapse, severe fetal distress), general anaesthesia is chosen: 4 maximal breaths of 100% O2 while the monitors are attached, ketamine 1 mg/kg instead of propofol in a hypotensive/hypovolaemic patient; a video laryngoscope and alternative airway equipment are kept ready [[K7 s. 1634]].' },
      { ad: 'Time available: regional', metin: 'If immediate delivery is not essential and monitoring in the operating theatre shows that there is extra time, epidural (3% chloroprocaine or alkalinised 2% lidocaine) or spinal may be appropriate; it is especially advocated in a difficult airway or high aspiration risk, and may be problematic in severe hypovolaemia/hypotension [[K7 s. 1634–1635]].' },
      { ad: 'No time: GA', metin: 'Fetal heart rate patterns have a high false-positive rate; scalp pH or fetal pulse oximetry and continued monitoring in the operating theatre may reduce unnecessary general anaesthesia, but if there is no extra time, rapid GA is performed [[K7 s. 1634–1635]].' }
    ]
  });
})();
