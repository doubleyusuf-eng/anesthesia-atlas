/* Bölüm 72: yalnız SEKIL kiti ayarları ve kit yardımcılarıyla özgün çizimler. */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  // Dikey okuma: telefon ve masaüstünde aynı sıra, yalnız kutu genişliği değişir.
  const zincir = (S, satirlar, vurgu = -1, bagla = true) => {
    const w = S.dar ? 308 : 480, x = (S.w - w) / 2, cx = S.w / 2;
    return satirlar.map((yazi, i) => {
      const y = 18 + i * 92;
      return (i && bagla ? S.ok([[cx, y - 23], [cx, y - 4]], {renk:'accent'}) : '') +
        S.kutu(x,y,w,66,{yazi,renk:i===vurgu?'accent':'line',dolgu:i===vurgu?'accent-soft':'paper'});
    }).join('');
  };
  const sec = (liste) => ({id:'durum',ad:'Mechanism to show',liste:liste.map(([d,ad])=>({d,ad}))});

  VIZ.f72_denge = (el) => SEKIL.sahne(el, {
    baslik:'Comparison of intact endothelium and injured vessel',vb:[640,396],vbDar:[360,396],
    secenek:sec([['saglam','Intact endothelium'],['hasar','Vessel injury']]),
    ciz:(S,t,p)=>zincir(S,p.durum==='saglam' ? [
      ['NO + PGI₂; ADPase','Platelet activation ↓'],
      ['Heparan → antithrombin','Xa and thrombin inhibition'],
      ['Thrombomodulin → protein C/S','Va and VIIIa inhibition'],
      ['t-PA → plasmin','Fibrin cleared from surface']
    ] : [
      ['Collagen + vWF + TF','Local response begins'],
      ['Vasoconstriction','Flow and blood loss ↓'],
      ['Platelet aggregation','Soft plug'],
      ['Thrombin → fibrin mesh','Stable clot']
    ],p.durum==='saglam'?0:3,p.durum!=='saglam'),
    metin:p=>p.durum==='saglam' ? 'These are not sequential steps but simultaneous brakes: platelet inhibition, anticoagulation and fibrinolysis. [[K1 s. 341]]' : 'Reduced flow → platelet plug → fibrin support; the response must be confined to the injured site. [[K1 s. 341–342]]'
  });

  const tikacCiz = (S,i) => {
    const cx=S.w/2, xs=[cx-100,cx,cx+100];
    let s=S.t(cx,28,['Vessel lumen',i===0?'Collagen exposed':'Platelet response'],{a:'middle',c:'b'});
    s+=S.kutu(18,280,S.w-36,52,{yazi:'Subendothelial collagen',dolgu:'basic-soft',renk:'basic'});
    s+=S.cizgi([[18,260],[cx-128,260]],{w:8,renk:'clin'})+S.cizgi([[cx+128,260],[S.w-18,260]],{w:8,renk:'clin'});
    xs.forEach((x,k)=>{
      if (i===0 && k!==1) return;
      s+=S.daire(x,208,27,{dolgu:i?'accent-soft':'paper',renk:'accent'});
      if(i>0) for(let n=0;n<8;n++) {const a=n*Math.PI/4;s+=S.cizgi([[x+28*Math.cos(a),208+28*Math.sin(a)],[x+36*Math.cos(a),208+36*Math.sin(a)]],{renk:'accent'});}
      s+=S.t(x,213,'T',{a:'middle',c:'b'});
      if(k===1) s+=S.cizgi([[x,240],[x,280]],{renk:'basic',w:4})+S.t(x+12,270,'vWF',{c:'b'});
    });
    if(i===0) s+=S.ok([[cx,86],[cx,168]],{renk:'accent'})+S.t(cx+12,120,['Adhesion','vWF bridge'],{c:'k'});
    if(i===1) s+=S.kutu(cx-140,76,280,62,{yazi:['ADP → new platelets','5-HT + TXA₂ → constriction'],dolgu:'warn-soft',renk:'warn'})+S.ok([[cx,142],[cx,165]],{renk:'warn'});
    if(i>=2) {
      s+=S.cizgi([[xs[0]+30,208],[xs[1]-30,208]],{renk:'clin',w:5})+S.cizgi([[xs[1]+30,208],[xs[2]-30,208]],{renk:'clin',w:5});
      s+=S.t(cx,100,['On Gp IIb/IIIa','fibrinogen + vWF bridges'],{a:'middle',c:'b'});
    }
    if(i===3) {
      for(let k=0;k<4;k++) s+=S.cizgi([[cx-133,167+k*19],[cx+133,239-k*19]],{renk:'ok',w:2});
      s+=S.t(cx,363,['Thrombin → fibrin','XIIIa → cross-link'],{a:'middle',c:'b',renk:'ok'});
    } else s+=S.t(cx,363,i===2?'Soft plug':i===1?'Platelet activation increases':'First layer adheres',{a:'middle',c:'b'});
    return s;
  };
  VIZ.f72_tikac = (el) => SEKIL.adim(el, {
    baslik:'Four steps in platelet plug formation',vb:[640,410],vbDar:[360,410],oto:false,
    adimlar:[
      {ad:'Adhesion',metin:'vWF anchors the first platelets to the exposed collagen; the receptor correction is below. [[K1 s. 342–343]]',ciz:S=>tikacCiz(S,0)},
      {ad:'Activation',metin:'ADP activates additional platelets, which become stellate. Serotonin and thromboxane constrict the vessel. [[K1 s. 342]]',ciz:S=>tikacCiz(S,1)},
      {ad:'Aggregation',metin:'Fibrinogen/vWF bridges via Gp IIb/IIIa link neighbouring platelets: this step is aggregation. [[K1 s. 342–343]]',ciz:S=>tikacCiz(S,2)},
      {ad:'Fibrin support',metin:'Thrombin forms fibrin. Factor XIIIa cross-links the fibrin and stabilises the soft plug. [[K1 s. 342, 345]]',ciz:S=>tikacCiz(S,3)}
    ]
  });

  const anti = {
    aspirin:{sat:[['Membrane phospholipids','Thromboxane synthesis pathway'],['Aspirin ⊣ COX','Irreversible inhibition'],['Thromboxane A₂ ↓','Activation and constriction ↓']],metin:'Endothelium renews its COX within hours; the aspirin effect in platelets lasts about 7 days. [[K1 s. 343–344]]'},
    adp:{sat:[['Clopidogrel / ticagrelor','Prasugrel'],['ADP receptor blocked','Activation signal falls'],['Gp IIb/IIIa response ↓','Aggregation ↓']],metin:'ADP blockade reduces activation of new platelets and the Gp IIb/IIIa response. [[K1 s. 344]]'},
    gp:{sat:[['Tirofiban / abciximab','Gp IIb/IIIa inhibition'],['Fibrinogen binding ↓','Cell-to-cell bridges ↓'],['Platelet aggregation ↓']],metin:'Gp IIb/IIIa blockade prevents fibrinogen bridges. [[K1 s. 344]]'},
    pde:{sat:[['Dipyridamole ⊣ PDE','cAMP breakdown falls'],['Platelet cAMP ↑','ADP release ↓'],['Aggregation ↓','Thromboxane synthesis ↓']],metin:'One of the possible mechanisms of dipyridamole: PDE inhibition → rise in cAMP → reduced ADP release. [[K1 s. 344]]'}
  };
  VIZ.f72_antiagregan = (el) => SEKIL.sahne(el, {
    baslik:'Steps targeted by antiplatelet drugs',vb:[640,302],vbDar:[360,302],secenek:sec([['aspirin','Aspirin'],['adp','ADP blockade'],['gp','Gp IIb/IIIa'],['pde','Dipyridamole']]),
    ciz:(S,t,p)=>zincir(S,anti[p.durum].sat,1),metin:p=>anti[p.durum].metin
  });

  VIZ.f72_caglayan = (el) => SEKIL.adim(el, {
    baslik:'Classical coagulation pathways and feedback',vb:[640,396],vbDar:[360,396],oto:false,
    adimlar:[
      {ad:'Extrinsic',metin:'The extrinsic pathway starts with TF and activation of factor VII. TF–VIIa activates factor X. PT assesses the extrinsic and common pathways. [[K1 s. 344, 346–347]]',ciz:S=>zincir(S,[['Injury → TF contact'],['VII → VIIa','TF–VIIa complex'],['X → Xa'],['Common pathway','II → IIa → fibrin']],1)},
      {ad:'Intrinsic',metin:'In the contact pathway, XII, XI and IX are activated in sequence; IXa–VIIIa with Ca²⁺ and PF3 activates X. APTT assesses this pathway and the common pathway. [[K1 s. 344, 347]]',ciz:S=>zincir(S,[['Contact with a negatively charged surface','XII → XIIa'],['XI → XIa','IX → IXa'],['IXa + VIIIa + Ca²⁺ + PF3','X → Xa'],['Common pathway','II → IIa → fibrin']],2)},
      {ad:'Common pathway',metin:'The Xa–Va complex generates thrombin; thrombin converts fibrinogen to fibrin and activates XIII. XIIIa forms covalent cross-links. [[K1 s. 344–345]]',ciz:S=>zincir(S,[['Xa + Va + Ca²⁺ + PF3'],['Prothrombin (II)','Thrombin (IIa) forms'],['Fibrinogen → fibrin','Thrombin also converts XIII to XIIIa'],['Cross-link by XIIIa','Stable fibrin clot']],3)},
      {ad:'Feedback',metin:'The upper pair amplifies coagulation and the lower pair limits it. The effect of thrombin depends on the surface to which it binds. [[K1 s. 341, 345]]',ciz:S=>{
        const w=S.dar?308:480,x=(S.w-w)/2,cx=S.w/2;
        let s='';
        [['Thrombin → activation of V and VIII'],['More thrombin','Positive feedback'],['Thrombin + thrombomodulin','Protein C activation'],['Activated protein C + S','Va and VIIIa inhibition']].forEach((a,i)=>{
          const y=18+i*92;
          if(i===1||i===3)s+=S.ok([[cx,y-23],[cx,y-4]],{renk:i===1?'warn':'ok'});
          s+=S.kutu(x,y,w,66,{yazi:a,dolgu:i<2?'warn-soft':'ok-soft',renk:i<2?'warn':'ok'});
        });return s;
      }}
    ]
  });

  const hucre = (S,i) => {
    const cx=S.w/2,w=S.dar?316:520,x=(S.w-w)/2;
    let s=S.kutu(x,45,w,118,{dolgu:i===0?'accent-soft':'paper',renk:'accent',r:24});
    s+=S.t(cx,72,'TF-bearing cell surface',{a:'middle',c:'b'});
    s+=S.t(cx,104,['TF–VIIa → IXa and Xa','Xa + Va → a little thrombin'],{a:'middle'});
    s+=S.ok([[cx,170],[cx,232]],{renk:'accent',w:3});
    s+=S.t(cx+12,194,i===0?'A little thrombin':'Priming signal',{c:'k'});
    s+=S.kutu(x,243,w,124,{dolgu:i>0?'clin-soft':'paper',renk:'clin',r:28,soluk:i===0});
    s+=S.t(cx,270,'Activated platelet surface',{a:'middle',c:'b'});
    s+=S.t(cx,300,i===0?['Preparation for the next phase']:i===1?['V and VIII activation','IXa / VIIIa / Xa / Va accumulate']:['IXa–VIIIa → Xa','Xa–Va → abundant thrombin'],{a:'middle'});
    s+=S.t(cx,401,i===2?['Fibrin + XIIIa','Cross-linked clot']:i===1?['For large-scale production','factors on the same surface']:['Initiation','Small thrombin response'],{a:'middle',c:'b',renk:i===2?'ok':'ink'});
    return s;
  };
  VIZ.f72_hucre = (el) => SEKIL.adim(el, {
    baslik:'Three phases of cell-based coagulation',vb:[640,450],vbDar:[360,450],oto:false,
    adimlar:[
      {ad:'Initiation',metin:'The TF-bearing surface produces a small thrombin response and begins to prime platelets. [[K1 s. 345–346]]',ciz:S=>hucre(S,0)},
      {ad:'Amplification',metin:'The first thrombin activates platelets and factors. The active platelet surface is prepared for abundant thrombin production. [[K1 s. 345–346]]',ciz:S=>hucre(S,1)},
      {ad:'Propagation',metin:'Abundant thrombin forms on the activated platelet surface; fibrin and XIIIa firm up the clot. [[K1 s. 346]]',ciz:S=>hucre(S,2)}
    ]
  });

  VIZ.f72_kalitsal = (el) => SEKIL.sahne(el, {
    baslik:'Functions impaired in haemophilia A and von Willebrand disease',vb:[640,302],vbDar:[360,302],secenek:sec([['a','Haemophilia A'],['v','von Willebrand']]),
    ciz:(S,t,p)=>zincir(S,p.durum==='a' ? [['Factor VIII deficiency'],['Platelet plug forms','Fibrin support inadequate'],['Bleeding prolonged','Joint or intracerebral bleeding']] : [['vWF reduced or dysfunctional'],['Collagen–platelet bridge ↓','Protection of VIII ↓'],['Plug + coagulation affected','Mucosal bleeding / bruising']],1),
    metin:p=>p.durum==='a'?'VIII deficiency impairs fibrin support; VIII is used in severe cases and DDAVP in suitable mild cases. [[K1 s. 345]]':'Both functions of vWF are impaired; DDAVP can be used in suitable cases, and VIII concentrate containing vWF in severe bleeding. [[K1 s. 345]]'
  });

  const testler={
    pt:{s:[['Plasma + tissue factor'],['Extrinsic + common pathway','VII; II, X and fibrinogen'],['Measurement: clotting time','PT → standardisation as INR']],m:'PT: can be prolonged by warfarin, vitamin K deficiency, liver disease and DIC; the ISI correction of the INR is given in the drug note below. [[K1 s. 346–347]]'},
    aptt:{s:[['Plasma + phospholipid','Contact activator such as silica'],['Intrinsic + common pathway','VIII, IX, XI, XII; II, X, I'],['Measurement: clotting time','APTT']],m:'APTT: can be prolonged by UFH, VIII/IX deficiency, low VIII due to vWF deficiency, and DIC; with LMWH it is usually not prolonged. The factor lists are those the book specifically names, not a complete inventory. [[K1 s. 347]]'},
    tt:{s:[['Plasma + thrombin'],['Fibrinogen → fibrin'],['Measurement: clotting time','TT']],m:'TT tests the conversion of fibrinogen; it is prolonged in fibrinogen deficiency, for example in DIC. [[K1 s. 347]]'},
    kanama:{s:[['Standard incision'],['Platelet plug forms'],['Time until bleeding stops','Bleeding time']],m:'Bleeding time assesses platelet function; it is rarely performed because it does not predict surgical bleeding. [[K1 s. 347]]'}
  };
  VIZ.f72_test = (el) => SEKIL.sahne(el, {
    baslik:'Reagent and measured function in clotting tests',vb:[640,302],vbDar:[360,302],secenek:sec([['pt','PT'],['aptt','APTT'],['tt','TT'],['kanama','Bleeding time']]),
    ciz:(S,t,p)=>zincir(S,testler[p.durum].s,1),metin:p=>testler[p.durum].m
  });

  const ilac={
    v:{s:[['Warfarin','Vitamin K antagonism'],['Functional II, VII, IX, X ↓','Protein C and S ↓'],['Reversal in severe bleeding','Vitamin K + PCC']],m:'Warfarin is monitored with PT/INR; the book lists it as the oral option for patients with mechanical heart valves. [[K1 s. 347]]'},
    d:{s:[['Dabigatran'],['Direct thrombin inhibition'],['Reversal options','Idarucizumab / haemodialysis']],m:'Dabigatran targets thrombin; idarucizumab is the specific reversal agent, and the book also mentions haemodialysis. [[K1 s. 347–348]]'},
    x:{s:[['Rivaroxaban / apixaban','Edoxaban'],['Direct Xa inhibition'],['2019: andexanet footnote','Rivaroxaban / apixaban']],m:'The andexanet footnote is historical; the update is below, and the book pairs no reversal agent with edoxaban. [[K1 s. 347–348]]'}
  };
  VIZ.f72_antikoagulan = (el) => SEKIL.sahne(el, {
    baslik:'Targets of oral anticoagulants and the reversal agents named in the book',vb:[640,302],vbDar:[360,302],secenek:sec([['v','Warfarin'],['d','Dabigatran'],['x','Xa inhibitors']]),
    ciz:(S,t,p)=>zincir(S,ilac[p.durum].s,1),metin:p=>ilac[p.durum].m
  });

  const tegCiz=(S,i)=>{
    const cx=S.w/2,left=30,right=S.w-26,mid=255, end=[0.34,0.72,1][i];
    let s=S.kutu(cx-132,18,264,76,{yazi:['Rotating cuvette ↔ fibrin ↔ pin','Torsion of the wire is measured'],renk:'basic',dolgu:'basic-soft'});
    s+=S.t(left,132,'Mechanical strength of the clot',{c:'b'});
    s+=S.cizgi([[left,mid],[right,mid]],{renk:'line',kesik:true});
    s+=S.ok([[left,359],[right,359]],{renk:'muted'})+S.t(right,384,'Time (schematic)',{a:'end'});
    const ust=[],alt=[];
    for(let k=0;k<=100;k++) {const u=k/100;if(u>end)break;const gen=u<0.18?0:u<0.6?75*(1-Math.exp(-(u-0.18)*9)):75*Math.exp(-(u-0.6)*2.2);const x=left+u*(right-left);ust.push([x,mid-gen]);alt.push([x,mid+gen]);}
    s+=S.cizgi(ust,{renk:'accent',w:3})+S.cizgi(alt,{renk:'accent',w:3});
    s+=S.t(cx,424,[['Onset delay','Trace still narrow'],['Clot strengthens','Trace widens'],['Fibrinolysis','Trace narrows']][i],{a:'middle',c:'b'});
    return s;
  };
  VIZ.f72_teg=(el)=>SEKIL.adim(el,{
    baslik:'Schematic formation of a thromboelastogram',vb:[640,470],vbDar:[360,470],oto:false,
    adimlar:[
      {ad:'Onset',metin:'The wire twists very little until fibrin links the cuvette and the pin. [[K1 s. 348]]',ciz:S=>tegCiz(S,0)},
      {ad:'Strengthening',metin:'As the fibrin links strengthen, the wire twists further and the trace widens. [[K1 s. 348]]',ciz:S=>tegCiz(S,1)},
      {ad:'Lysis',metin:'In fibrinolysis the trace narrows; no numerical clinical threshold can be derived from the schematic drawing. [[K1 s. 348]]',ciz:S=>tegCiz(S,2)}
    ]
  });

  VIZ.f72_fibrinoliz = (el) => SEKIL.sahne(el, {
    baslik:'Thrombolytic and antifibrinolytic effects on the fibrinolytic pathway',vb:[640,440],vbDar:[360,440],
    secenek:sec([['dogal','Physiological'],['tromboliz','Thrombolysis'],['txa','Tranexamic acid']]),
    ciz:(S,t,p)=>{
      const cx=S.w/2,w=S.dar?308:480,x=(S.w-w)/2;
      let s=S.kutu(x,15,w,62,{yazi:['Liver → plasminogen','Incorporated into the clot mesh'],dolgu:'basic-soft',renk:'basic'});
      s+=S.ok([[cx,82],[cx,162]],{renk:p.durum==='txa'?'line':'accent',kesik:p.durum==='txa'});
      s+=S.t(cx+13,108,p.durum==='txa'?['TXA','inhibits']:p.durum==='tromboliz'?['Alteplase /','streptokinase ↑']:['Endothelium','t-PA'],{c:'b'});
      if(p.durum==='txa')s+=S.cizgi([[cx-12,124],[cx+12,124]],{renk:'crit',w:4});
      s+=S.kutu(x,172,w,55,{yazi:'Plasmin',dolgu:'accent-soft',renk:'accent'});
      s+=S.ok([[cx,232],[cx,267]],{renk:'accent'});
      const boz=p.durum==='txa'?0:p.durum==='tromboliz'?4:2;
      for(let k=0;k<5;k++) {
        s+=S.cizgi([[cx-115,282+k*13],[cx+(k<boz?-20:115),334-k*13]],{renk:'ok',w:2});
        if(k<boz)s+=S.cizgi([[cx+62,282+k*13],[cx+90,292+k*13]],{renk:'warn',w:2});
      }
      s+=S.t(cx,375,p.durum==='txa'?['Fibrin mesh is better preserved','Fibrinolysis ↓']:['Cross-linked fibrin is broken down','FDPs → including D-dimer'],{a:'middle',c:'b'});
      return s;
    },
    metin:p=>p.durum==='txa'?'Tranexamic acid blocks plasminogen activation; it reduces dissolution of the formed fibrin mesh. [[K1 s. 348–349]]':p.durum==='tromboliz'?'Alteplase and streptokinase dissolve existing fibrin by increasing plasmin formation. [[K1 s. 348]]':'Endothelial t-PA drives plasmin formation; slow fibrinolysis leaves time for healing. [[K1 s. 348]]'
  });
})();
