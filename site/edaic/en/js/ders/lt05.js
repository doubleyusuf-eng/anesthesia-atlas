(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = { a: 'middle', c: 'b' };
  const sayi = n => n.toLocaleString('en-GB', { maximumFractionDigits: 1 });

  // Dikey hat bir sonraki karara, yan dal ise o koşulun eylemine gider.
  function kararAgaci(S, satirlar, son, secili) {
    const x = S.dar ? 86 : 166, r = S.dar ? 78 : 110;
    const sag = S.dar ? 223 : 386, kutuEn = S.w - sag - 6;
    const aralik = 104;
    let svg = '';
    function eylem(x0, y, en, etiket, etkin) {
      return S.kutu(x0, y - 26, en, 52, {
        yazi: etiket, yc: 'k b', renk: etkin ? 'clin' : 'line',
        dolgu: etkin ? 'clin-soft' : 'paper', w: etkin ? 3 : 1.5
      });
    }
    satirlar.forEach(([soru, yanit, devam, sonuc], i) => {
      const y = 46 + i * aralik, etkin = secili === i || secili == null;
      svg += S.cizgi([ [x-r,y], [x,y-40], [x+r,y], [x,y+40], [x-r,y] ], {
        dolgu: 'basic-soft', renk: 'basic'
      }) + S.t(x, y - (soru.length-1)*8 + 4, soru, { ...orta, c: 'k b' });
      svg += S.ok([ [x+r,y], [sag-3,y] ], { renk: etkin ? 'clin' : 'muted' })
        + S.t((x+r+sag)/2, y-8, yanit, { a:'middle', c:'k' })
        + eylem(sag,y,kutuEn,sonuc,etkin);
      const alt = i === satirlar.length-1 ? y+aralik-26 : y+aralik-40;
      svg += S.ok([ [x,y+40], [x,alt] ], { renk:'basic' })
        + S.t(x+9,y+58,devam,{c:'k'});
    });
    return svg + eylem(6,46+satirlar.length*aralik,2*x-12,son,secili == null || secili === satirlar.length);
  }

  VIZ.lt05_zaman = el => SEKIL.sahne(el, {
    vb:[640,195], vbDar:[360,205], baslik:'The thirty days before surgery',
    param:[{id:'gun', ad:'First consultation · time to surgery',min:1,max:30,adim:1,deger:30,birim:'days'}],
    ciz(S,t,p) {
      const sol=20, sag=S.w-24, X=d=>sag-(sag-sol)*d/30;
      let svg=S.t(sol,27,'Evaluation window',{c:'b'})
        + S.t(sag,27,'Surgery',{a:'end',c:'b'});
      for(let d=30;d>0;d--) {
        const w=(sag-sol)/30;
        svg+=S.kutu(X(d),68,w-1,34,{r:2,renk:'line',dolgu:d<=2?'clin':d<=p.gun?'basic-soft':'paper'});
      }
      const x=X(p.gun);
      svg+=S.daire(x,58,5,{dolgu:'basic',renk:'basic'})
        + S.cizgi([ [x,59],[x,105] ],{renk:'basic'})
        + S.ok([ [sag,37],[sag,66] ],{renk:'ink'})
        + S.t(sol,125,'30 days before',{c:'k'})
        + S.cizgi([ [X(2),104],[X(2),151],[sag-126,151] ],{renk:'clin'})
        + S.t(sag-131,156,'Last 48 hours',{a:'end',c:'b',renk:'clin'});
      return svg;
    },
    metin:p=>'Time from the selected first consultation to surgery (days): '+p.gun+'. Seeing a high-risk patient at the start of the window leaves time to adjust treatment. In the last 48 hours, the anaesthetist responsible for the case updates the evaluation. [[L11 s. 6]]'
  });

  const vo2 = d => 0.43*d+9.6;
  VIZ.lt05_risk = el => SEKIL.grafik(el, {
    baslik:'DASI score and estimated oxygen consumption', vb:[640,305], vbDar:[360,295],
    x:{min:0,max:58.2,ad:'DASI (points)',adimlar:[0,20,34,50,58.2]},
    y:{min:0,max:40,ad:'Estimated VO₂ max (mL/kg/min)',adimlar:[0,10,20,30,40]},
    param:[{id:'d',ad:'DASI',min:0,max:58.2,adim:0.1,deger:34,birim:'points'}],
    bolgeler:()=>[{x1:0,x2:34,renk:'clin-soft'}], dikey:()=>[{x:34,renk:'clin'}],
    egriler:[{f:vo2,renk:'basic'}], noktalar:p=>[{x:p.d,y:vo2(p.d),renk:'clin'}],
    okuma:p=>'DASI '+sayi(p.d)+' points: estimated VO₂ max '+sayi(vo2(p.d))+' mL/kg/min, estimated capacity '+sayi(vo2(p.d)/3.5)+' METs. The shaded range (≤34 points) was associated with complications in the study cited by the guideline. [[L11 s. 10]]'
  });

  VIZ.lt05_solunum = el => SEKIL.cizim(el, {
    baslik:'Mouth opening and oropharyngeal examination',
    giris:'The inter-incisor distance and the Mallampati view give different information. [[L11 s. 14]]',
    gorunumler:[{ad:'Front view',resim:'../img/literatur/05-havayolu.webp',en:1024,boy:936,noktalar:[
      {x:466,y:266,ad:'Upper incisor',metin:'In the mouth-opening examination, the distance between the upper and lower incisors is assessed. [[L11 s. 14]]'},
      {x:545,y:791,ad:'Lower incisor',metin:'An inter-incisor distance of less than 3 cm is recorded in the airway assessment. [[L11 s. 14]]'},
      {x:512,y:402,ad:'Uvula',metin:'In the Mallampati examination, the visibility of the oropharynx is assessed. The airway plan rests on the results of several tests. [[L11 s. 13–14]]'}
    ]}]
  });

  VIZ.lt05_antikoag = el => SEKIL.adim(el, {
    vb:dar=>[dar ? 360 : 640, el.querySelector('[data-i="2"]')?.getAttribute('aria-pressed') === 'true' ? 390 : 190],baslik:'Managing oral anticoagulation according to bleeding risk',oto:false,
    adimlar:[
      {ad:'Minor bleeding risk',metin:'For dabigatran and apixaban, the evening dose 24 hours before surgery can be omitted. Once-daily rivaroxaban and edoxaban are continued. [[L11 s. 18]]',
        ciz:S=>kararAgaci(S,[ [
          ['NOAC twice','daily?'],'Yes','No',['Evening dose','can be omitted']
        ]],['Continue once-daily dosing'])},
      {ad:'Low bleeding risk',metin:'The direct oral anticoagulant is stopped for 24 hours. A vitamin K antagonist can be continued at a low INR or stopped for a short time. [[L11 s. 18]]',
        ciz:S=>kararAgaci(S,[ [ ['Is the drug','a NOAC?'],'Yes','No',['24 h','interruption']]],['VKA: low INR','or short break'])},
      {ad:'High bleeding risk',metin:'A patient with a mechanical valve taking a VKA goes directly to the bridging branch. In other patients at high thrombotic risk, first assess whether surgery can be postponed. If it cannot, the algorithm indicates bridging for patients taking either a VKA or a NOAC. [[L11 s. 18]]',
        ciz:S=>kararAgaci(S,[
          [ ['Mechanical valve','and VKA?'],'Yes','No',['VKA:','bridge'] ],
          [ ['Thrombotic risk','high?'],'No','Yes',['NOAC: 48 h','interruption'] ],
          [ ['Postponement','possible?'],'Yes','No',['Surgery:','postpone'] ]
        ],['VKA or NOAC:','bridge'])}
    ]
  });

  VIZ.lt05_ikili = el => SEKIL.adim(el, {
    baslik:'Four decision paths in dual antiplatelet therapy',vb:[640,390],vbDar:[360,390],oto:false,
    ortak:(S,i)=>kararAgaci(S,[
      [ ['Bleeding risk','high?'],'No','Yes',['Continue','DAPT'] ],
      [ ['Thrombotic risk','high?'],'No','Yes',['Continue ASA','Stop P2Y12 inhibitor'] ],
      [ ['Time-','sensitive?'],'No','Yes',['Surgery:','postpone'] ]
    ],['Bridge with','GPI / cangrelor'],i),
    adimlar:[
      {ad:'DAPT continues',metin:'If there is no high bleeding risk, dual therapy is continued. [[L11 s. 20]]'},
      {ad:'ASA continues',metin:'If high bleeding risk is accompanied by low thrombotic risk, aspirin is continued and the P2Y12 inhibitor is stopped. [[L11 s. 20]]'},
      {ad:'Postponement',metin:'Less than 6 months since PCI, or less than 12 months since acute coronary syndrome, or a high risk of stent thrombosis, leads to this branch. Surgery that is not time-sensitive is postponed. [[L11 s. 20]]'},
      {ad:'Bridging',metin:'If both risks are high and the procedure is time-sensitive, the guideline algorithm indicates bridging with a GPI or cangrelor. [[L11 s. 20]]'}
    ]
  });

  VIZ.lt05_bakim = el => SEKIL.cizim(el, {
    baslik:'Observing gait at the pre-operative consultation',
    giris:'Walking performance and balance are parts of the physical frailty examination. [[L11 s. 22–23]]',
    gorunumler:[{ad:'Side view',resim:'../img/literatur/05-kirilganlik.webp',en:1024,boy:683,noktalar:[
      {x:222,y:609,ad:'Gait',metin:'Slowing of gait is one of the findings of physical frailty. [[L11 s. 22–23]]'},
      {x:337,y:287,ad:'Patient',metin:'Daily activity, exhaustion and unintentional weight loss are also assessed. [[L11 s. 23]]'},
      {x:785,y:188,ad:'Assessing clinician',metin:'If a frailty phenotype is present on examination, the Clinical Frailty Scale is used and a geriatric assessment is requested. [[L11 s. 7]]'}
    ]}]
  });

  VIZ.lt05_mide = el => SEKIL.adim(el, {
    baslik:'Last dose of a GLP-1 agonist and aspiration risk',vb:[640,288],vbDar:[360,288],oto:false,
    adimlar:[
      {ad:'Last dose',metin:'In daily treatment, the dose is omitted on the day of the procedure. The last dose of a weekly injection is given at least one week before the procedure for glycaemic control and at least two weeks before the procedure for obesity. [[L11 s. 26–27]]',
        ciz:S=>kararAgaci(S,[
          [ ['Used every','day?'],'Yes','Weekly',['Last dose','day before'] ],
          [ ['For glycaemic','control?'],'Yes','Obesity',['Last dose at least','1 week before'] ]
        ],['Last dose at least','2 weeks before'])},
      {ad:'Day of procedure',metin:'Gastric contents may remain even in an asymptomatic patient. A clear-fluid diet for the previous 24 hours and, if possible, gastric ultrasound on the day of the procedure are considered. If contents are seen, the aspiration risk is discussed with the patient before deciding to proceed. [[L11 s. 7, 26–27]]',
        ciz:S=>kararAgaci(S,[
          [ ['Urgent and','cannot be postponed?'],'Yes','No',['Rapid sequence induction','and intubation'] ],
          [ ['Contents on','US?'],'Yes','No',['Discuss aspiration risk','with the patient'] ]
        ],['Assess','clinical risk'])}
    ]
  });

  VIZ.lt05_keton = el => SEKIL.sahne(el, {
    baslik:'Transport of sodium and glucose at the brush border of the proximal tubule',
    vb:[640,280],vbDar:[360,280],hareket:true,sure:6,
    secenek:{id:'durum',ad:'Transporter',liste:[{d:'blok',ad:'SGLT2 inhibition'},{d:'acik',ad:'Reabsorption'}]},
    ciz(S,t,p) {
      const x=S.w/2, blok=p.durum==='blok';
      let svg=S.t(12,24,'Tubular lumen',{c:'b'});
      // Apikal yüzeyi tek konturda çizen mikrovilluslar, ortada taşıyıcıya yer bırakır.
      let zar='M0 165';
      for(let k=2;k<S.w-12;k+=14){
        if(Math.abs(k-x)<38) continue;
        zar+=' L'+k+' 165 v-29 q0 -10 5 -10 t5 10 v29';
      }
      svg+='<path d="'+zar+' H'+S.w+' V275 H0 Z" fill="'+S.renk('basic-soft')+'" stroke="'+S.renk('basic')+'" stroke-width="1.8"/>';
      for(const yon of [-1,1]) {
        svg+='<g transform="translate('+x+' 157) scale('+yon+' 1)"><path d="M6 -26 C18 -38 36 -20 28 -4 C21 9 34 22 19 33 Q9 41 6 26 Q13 8 4 -3 Q-4 -13 6 -26Z" fill="'+S.renk('clin-soft')+'" stroke="'+S.renk('clin')+'" stroke-width="3"/></g>';
      }
      const yol=blok?[ [x-84,50],[x-15,93],[x+12,112],[x+98,57] ]:[ [x-84,50],[x-12,102],[x,147],[x,184],[x+45,215] ];
      svg+=S.ok(yol,{renk:'muted',w:1.5,kesik:true});
      for(let i=0;i<3;i++){
        const [gx,gy]=S.boyunca(yol,(t/6+i/3)%1);
        svg+=S.daire(gx-5,gy-5,4,{dolgu:'basic',renk:'basic'})
          +'<path d="m'+(gx+3)+' '+gy+' 3 -5 h6 l3 5 -3 5 h-6Z" fill="'+S.renk('accent')+'"/>';
      }
      if(blok) svg+='<path d="M'+(x-12)+' 125 q-7 -15 3 -18 q6 -2 12 6 l12 -4 q11 0 7 10 l-6 10 -10 -2 -6 8Z" fill="'+S.renk('warn')+'" stroke="'+S.renk('ink')+'"/>';
      svg+=S.t(12,258,'Proximal tubular cell',{c:'b'})
        +S.t(x+40,190,'SGLT2',{c:'k b',renk:'clin'})
        +S.t(S.w-10,24,'Na⁺  ●    Glucose  ⬢',{a:'end',c:'k'});
      return svg;
    },
    metin:p=>p.durum==='blok'
      ?'When the transporter is inhibited, reabsorption of sodium and glucose decreases. Ketoacidosis can develop while blood glucose stays relatively normal. [[L11 s. 27]]'
      :'SGLT2 in the proximal tubule mediates reabsorption of filtered sodium and glucose from the lumen. [[L11 s. 27]]'
  });
})();
