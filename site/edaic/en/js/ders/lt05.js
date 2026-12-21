(function () {
  'use strict';
  const VIZ = window.VIZ;
  const sayi = n => n.toLocaleString('en-GB', { maximumFractionDigits: 1 });

  function dalOku(S,yol, x, y, ad, secili) {
    const renk = secili ? 'basic' : 'muted';
    return S.ok(yol,{renk,w:secili ? 3.6 : 1.5,kesik:!secili})
      + S.t(x,y,ad,{a:'middle',c:'k b',renk});
  }
  function hedef(S,grup,sonuc,x,y,i) {
    const w = S.dar ? 140 : Math.min(182,S.w/(grup.sorular.length+1)-12), etkin = sonuc === i;
    return S.kutu(x-w/2,y-29,w,58,{r:14,renk:etkin?'clin':'line',
      dolgu:etkin?'clin-soft':'paper',w:etkin?3:1.5,
      yazi:grup.sonuclar[i][0],yc:etkin?'b k':'k'});
  }

  // Her düğümün ilk yanıtı bir eyleme, ikincisi sonraki soruya gider.
  function dallar(S, grup, sonuc) {
    const n = grup.sorular.length, dar = S.dar;
    const aralik = S.w / (n + 1), r = dar ? 84 : Math.min(106, aralik/2 - 21);
    let svg = '';
    grup.sorular.forEach(([soru,yan,ileri],i)=>{
      const x = dar ? 88 : (i+.5)*aralik, y = dar ? 56+i*142 : 60;
      const son = i === n-1, etkin = i <= sonuc;
      svg += S.cizgi([ [x-r,y],[x,y-51],[x+r,y],[x,y+51],[x-r,y] ],
        {renk:etkin?'basic':'line',dolgu:etkin?'basic-soft':'paper',w:etkin?2.5:1.5})
        + S.t(x,y-4,soru,{a:'middle',c:'k b'});
      if (dar) {
        svg += dalOku(S,[ [x+r,y],[214,y] ],193,y-10,yan,i===sonuc) + hedef(S,grup,sonuc,286,y,i)
          + dalOku(S,[ [x,y+51],[x,y+(son?96:90)] ],x+37,y+76,ileri,i<sonuc);
        if (son) svg += hedef(S,grup,sonuc,x,y+126,n);
      } else {
        svg += dalOku(S,[ [x,y+51],[x,169] ],x+29,145,yan,i===sonuc) + hedef(S,grup,sonuc,x,200,i);
        const yol = son ? [ [x+r,y],[x+aralik,y],[x+aralik,169] ] :
          [ [x+r,y],[x+aralik-r-1,y] ];
        svg += dalOku(S,yol,x+aralik/2+(son?r/2:0),y-9,ileri,i<sonuc);
        if (son) svg += hedef(S,grup,sonuc,x+aralik,200,n);
      }
    });
    return svg;
  }

  function sec(panel) {
    const kutular = Array.from(panel.querySelectorAll('select'));
    const ilk = kutular.findIndex(k=>k.selectedIndex===0);
    const sonuc = ilk<0 ? kutular.length : ilk;
    kutular.forEach((k,j)=>{ k.disabled=j>sonuc; });
    return sonuc;
  }

  function algoritma(el,baslik,gruplar) {
    const alan = document.createElement('div');
    alan.className = 'lt05-secim';
    const paneller = gruplar.map(g=>{
      const panel = document.createElement('div');
      panel.innerHTML = g.sorular.map(([soru,yan,ileri])=>
        '<label>'+soru.join(' ')+'<select><option>'+yan+'</option><option selected>'+ileri+'</option></select></label>'
      ).join('');
      alan.append(panel);
      return panel;
    });
    const temizle = SEKIL.adim(el,{
      baslik,oto:false,
      vb:dar=>{
        const i = Number(el.querySelector('[data-i][aria-pressed="true"]').dataset.i);
        return dar ? [360,142*gruplar[i].sorular.length+76] : [720,240];
      },
      adimlar:gruplar.map((g,i)=>({
        ad:g.ad,
        get metin(){return g.sonuclar[sec(paneller[i])][1]+' '+g.not;},
        ciz:S=>{
          paneller.forEach((p,j)=>{p.hidden=i!==j;});
          return dallar(S,g,sec(paneller[i]));
        }
      }))
    });
    el.querySelector('.sk-ust').after(alan);
    if(gruplar.length===1) el.querySelector('.sk-ust').hidden=true;
    el.querySelector('.sk-alt').hidden=true;
    alan.onchange=()=>el.querySelector('[data-i][aria-pressed="true"]').click();
    return temizle;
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
      const y=181;
      svg+=S.cizgi([ [x,y-7],[x,y],[sag,y],[sag,y-7] ],{renk:'basic',w:2.5})
        +S.t(Math.min((x+sag)/2,sag-40),y-8,p.gun+' days',{a:'middle',c:'b',renk:'basic'});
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

  VIZ.lt05_antikoag = el => algoritma(el,'Oral anticoagulants and bleeding risk',[
    {ad:'Minor bleeding risk',
      sorular:[ [ ['Twice-daily','dosing?'],'Yes','No'] ],
      sonuclar:[
        [ ['Evening dose','can be omitted'],'The evening dose of dabigatran or apixaban 24 h before surgery may be omitted. [[L11 s. 18]]'],
        [ ['Once-daily dose','DAPT'],'Continue once-daily rivaroxaban or edoxaban. [[L11 s. 18]]']
      ],not:'This branch applies to direct oral anticoagulants (NOACs). [[L11 s. 18]]'},
    {ad:'Low bleeding risk',
      sorular:[ [ ['Is it','a NOAC?'],'Yes','No'] ],
      sonuclar:[
        [ ['24 h','interruption'],'Stop the direct oral anticoagulant 24 h before surgery. [[L11 s. 18]]'],
        [ ['Low INR','or short break'],'A vitamin K antagonist (VKA) may be continued at a low INR or interrupted briefly. [[L11 s. 18]]']
      ],not:''},
    {ad:'High bleeding risk',
      sorular:[
        [ ['Mechanical valve','and VKA?'],'Yes','No'],
        [ ['Thrombotic risk','high?'],'No','Yes'],
        [ ['Postponement','possible?'],'Yes','No']
      ],
      sonuclar:[
        [ ['VKA:','bridge'],'Patients taking a VKA for a mechanical valve proceed directly to bridging. [[L11 s. 18]]'],
        [ ['NOAC: 48 h','interruption'],'For patients at low thrombotic risk, a 48 h interruption is shown only for NOACs. [[L11 s. 18]]'],
        [ ['Surgery:','postpone'],'If thrombotic risk is high, first consider whether surgery can be postponed. [[L11 s. 18]]'],
        [ ['VKA / NOAC','bridge'],'If postponement is impossible, Figure 1 of the guideline shows bridging for a VKA or NOAC. [[L11 s. 18]]']
      ],not:'The high-risk branch includes stroke within the last 3 months, a high risk of recurrent venous thromboembolism, left ventricular apical thrombus and atrial fibrillation with a very high risk of stroke. [[L11 s. 18]]'}
  ]);

  VIZ.lt05_ikili = el => algoritma(el,'Dual antiplatelet therapy and surgery',[
    {ad:'Dual therapy',
      sorular:[
        [ ['Bleeding risk','high?'],'No','Yes'],
        [ ['Thrombotic risk','high?'],'No','Yes'],
        [ ['Time-','sensitive?'],'No','Yes']
      ],
      sonuclar:[
        [ ['Continue','DAPT'],'Continue dual therapy unless bleeding risk is high. [[L11 s. 20]]'],
        [ ['Continue ASA','Stop P2Y₁₂ inhibitor'],'If bleeding risk is high and thrombotic risk is low, continue aspirin and stop the P2Y₁₂ inhibitor. [[L11 s. 20]]'],
        [ ['Surgery:','postpone'],'If both risks are high, postpone surgery that is not time-sensitive. [[L11 s. 20]]'],
        [ ['Bridge with','GPI / cangrelor'],'If both risks are high and surgery is time-sensitive, Figure 2 shows bridging with a GPI or cangrelor. [[L11 s. 20]]']
      ],not:'Select the high thrombotic risk branch if fewer than 6 months have elapsed since PCI or fewer than 12 months since acute coronary syndrome, or if the risk of stent thrombosis is high. [[L11 s. 20]]'}
  ]);

  VIZ.lt05_bakim = el => SEKIL.cizim(el, {
    baslik:'Observing gait at the pre-operative consultation',
    giris:'Walking performance and balance are parts of the physical frailty examination. [[L11 s. 22–23]]',
    gorunumler:[{ad:'Side view',resim:'../img/literatur/05-kirilganlik.webp',en:1024,boy:683,noktalar:[
      {x:222,y:609,ad:'Gait',metin:'Slowing of gait is one of the findings of physical frailty. [[L11 s. 22–23]]'},
      {x:337,y:287,ad:'Patient',metin:'Daily activity, exhaustion and unintentional weight loss are also assessed. [[L11 s. 23]]'},
      {x:785,y:188,ad:'Assessing clinician',metin:'If a frailty phenotype is present on examination, the Clinical Frailty Scale is used and a geriatric assessment is requested. [[L11 s. 7]]'}
    ]}]
  });

  VIZ.lt05_mide = el => algoritma(el,'GLP-1 agonist, last dose and day of procedure',[
    {ad:'Last dose',
      sorular:[
        [ ['Daily','dosing?'],'Yes','No'],
        [ ['For glycaemic','control?'],'Yes','No']
      ],
      sonuclar:[
        [ ['Last dose','the day before'],'For daily oral or subcutaneous treatment, omit the dose on the day of the procedure. [[L11 s. 7, 26–27]]'],
        [ ['At least 1 week','before'],'For glycaemic control, give the last weekly injection at least one week before the procedure. [[L11 s. 26–27]]'],
        [ ['At least 2 weeks','before'],'For obesity, give the last weekly injection at least two weeks before the procedure. [[L11 s. 26–27]]']
      ],not:'For both regimens, consider a clear fluid diet for the 24 h before the procedure. [[L11 s. 7, 26]]'},
    {ad:'Day of procedure',
      sorular:[
        [ ['Urgent and','cannot wait?'],'Yes','No'],
        [ ['Gastric US','possible?'],'No','Yes'],
        [ ['Solids / excess','fluid on US?'],'Yes','No']
      ],
      sonuclar:[
        [ ['Rapid sequence','intubation'],'For an emergency procedure that cannot be postponed, explain the risk of aspiration and perform rapid sequence induction with endotracheal intubation. [[L11 s. 7, 26–27]]'],
        [ ['Explain the risk','Perform RSI'],'If gastric ultrasound is unavailable, the guideline describes explaining the risk of aspiration and performing rapid sequence induction with intubation. [[L11 s. 27]]'],
        [ ['Discuss','aspiration risk'],'If ultrasound shows solid content or excess fluid, discuss the high aspiration risk with the patient before deciding to proceed with sedation or general anaesthesia. [[L11 s. 7, 26]]'],
        [ ['No contents','detected'],'Ultrasound is used to look for solids or excess fluid. [[L11 s. 27]]']
      ],not:'The absence of gastrointestinal symptoms does not exclude a full stomach. [[L11 s. 7, 26–27]]'}
  ]);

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
