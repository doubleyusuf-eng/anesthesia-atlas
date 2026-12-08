(function () {
  'use strict';
  const VIZ = window.VIZ;
  const sec = (ad, liste) => ({ id: 'durum', ad, liste: liste.map(ad => ({ ad, d: ad })) });
  const yatay = { vb: [640, 240], vbDar: [360, 240], hareket: true };
  const ikili = { vb: [640, 215], vbDar: [360, 400], hareket: true };
  const yazi = (S, x, y, ad, renk = 'ink') => S.t(x, y, ad, { a: 'middle', c: 'b', renk });
  const grup = (x, y, svg) => '<g transform="translate(' + x + ' ' + y + ')">' + svg + '</g>';
  function cift(S, sol, sag) {
    return S.dar ? grup(40, 0, sol) + grup(40, 205, sag) : grup(20, 5, sol) + grup(340, 5, sag);
  }
  function yol(S, d, dolgu = 'none', kenar = 'ink', kalinlik = 2) {
    return '<path d="' + d + '" fill="' + S.renk(dolgu) + '" stroke="' + S.renk(kenar) +
      '" stroke-width="' + kalinlik + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  const soluk = (faz) => (1 - Math.cos(faz * Math.PI * 2)) / 2;

  // Bronş ağacı akciğerle genişler, trakeanın üst ucu sabit kalır.
  function akciger(S, genleme) {
    const organ = yol(S, 'M-9 11 C-23 -3 -48 20 -58 52 Q-73 90 -64 118 Q-53 125 -21 112 Q-9 109 -7 88 Z', 'basic-soft', 'basic') +
      yol(S, 'M9 11 C24 -2 48 24 57 48 Q72 90 64 118 Q43 121 19 111 Q8 107 12 88 Q24 74 11 61 Z', 'basic-soft', 'basic') +
      yol(S, 'M-56 65 Q-42 70 -23 86 M-62 88 Q-45 89 -31 95 M56 68 Q39 77 28 96', 'none', 'basic', 1);
    const bronslar = 'M0 -7 V32 M0 32 L-28 56 L-42 85 M-26 54 L-44 47 M-31 63 L-24 88 M0 32 L28 56 L43 87 M25 53 L42 48 M32 64 L24 88';
    return '<g transform="scale(' + (0.91 + genleme * 0.12) + ' ' + (0.88 + genleme * 0.15) + ')">' +
      organ + yol(S, bronslar, 'none', 'basic', 6) + yol(S, bronslar, 'none', 'paper', 2.5) + '</g>' +
      yol(S, 'M-5 -18 H5 V17 H-5 Z', 'basic-soft', 'basic') +
      yol(S, 'M-5 -12 H5 M-5 -5 H5 M-5 2 H5 M-5 9 H5', 'none', 'basic', 1);
  }

  VIZ.a09f_ksenon = el => SEKIL.sahne(el, {
    ...ikili, sure: 8, baslik: 'Tidal volume and respiratory rate', secenek: sec('Respiration', ['With xenon', 'Baseline']),
    ciz(S, t, p) {
      const xe = p.durum === 'With xenon';
      const n = xe ? 2 : 4, genlik = xe ? 68 : 34, faz = t / 8;
      const iz = x => 139 - genlik * soluk(x * n);
      const noktalar = Array.from({length: 161}, (_, i) => [30 + 225*i/160, iz(i/160)]);
      const grafik = yazi(S, 140, 23, 'Tidal volume') +
        S.ok([ [26, 140], [26, 44] ], {renk:'muted'}) + S.ok([ [26, 140], [267, 140] ], {renk:'muted'}) +
        S.cizgi(noktalar, {renk:'clin', w:3}) + S.daire(30+225*faz, iz(faz), 5, {dolgu:'clin', renk:'paper'}) +
        yazi(S, 140, 178, 'Time →');
      return cift(S, yazi(S, 140, 23, xe ? 'Slow and deep' : 'Baseline breathing') +
        grup(140, 58, akciger(S, soluk(faz*n)*(xe ? 1 : 0.5))), grafik);
    },
    metin: p => p.durum === 'With xenon'
      ? 'Respiratory rate falls while tidal volume increases. Minute volume is preserved. [[K3 s. 134]]'
      : 'Compared with baseline, xenon slows and deepens breathing. [[K3 s. 134]]'
  });

  VIZ.a09f_oksijen = el => SEKIL.sahne(el, {
    ...yatay, baslik: 'Gas separation in the zeolite bed', secenek: sec('Follow the gas', ['Nitrogen', 'Oxygen']),
    ciz(S, t, p) {
      const w = S.w, m = w/2, azot = p.durum === 'Nitrogen';
      let svg = yol(S, 'M18 111 H65 Q81 111 93 84 L108 68 H'+(w-108)+' L'+(w-93)+' 84 Q'+(w-81)+' 111 '+(w-65)+' 111 H'+(w-18)+' V137 H'+(w-65)+' Q'+(w-81)+' 137 '+(w-93)+' 164 L'+(w-108)+' 180 H108 L93 164 Q81 137 65 137 H18 Z','basic-soft','basic');
      for(let x=112;x<=w-110;x+=23) {
        for(let i=0;i<3;i++){
          const y=85+i*37;
          svg += grup(x, y, yol(S,'M-8 -3 L-3 -9 L6 -7 L10 1 L4 9 L-6 7 Z','paper','basic',1.5));
        }
      }
      for(const dy of [-1,1]) {
        const son = azot ? [m-17,124+dy*32] : [w-18,124+dy*6];
        const rota = [ [19,124+dy*5], [75,124+dy*5], [108,124+dy*18], [m-33,124+dy*18], son ];
        svg += S.akis(rota,t,{renk:azot?'clin':'accent',n:5,hiz:0.16,r:3.6});
        if(azot) svg+=S.daire(...son,4,{dolgu:'clin',renk:'paper'});
      }
      return svg + yazi(S, m, 39, 'Zeolite bed') + yazi(S, 49, 163, 'Hava') +
        yazi(S, w-48, 163, '≈ %97 O₂') + yazi(S,m,220,azot?'N₂ retained on the surface':'O₂ passes through the bed');
    },
    metin: p => p.durum === 'Nitrogen' ? 'The zeolite surface adsorbs the nitrogen in the air. [[K3 s. 134]]' :
      'As nitrogen is retained, the oxygen fraction in the outlet gas reaches about 97%. [[K3 s. 134]]'
  });

  VIZ.a09f_no = el => SEKIL.sahne(el,{
    ...yatay,baslik:'NO release from the arteriolar endothelium',secenek:sec('Form of NOS',['Constitutive','Inducible']),
    ciz(S,t,p){
      const w=S.w, fazla=p.durum==='Inducible';
      let svg=yol(S,'M14 55 H'+(w-14)+' V127 H14 Z','clin-soft','none')+
        yol(S,'M14 139 H'+(w-14)+' V199 H14 Z','basic-soft','none');
      for(let i=0;i<5;i++){
        const en=(w-28)/5;
        svg+=grup(14+i*en,120,yol(S,'M0 0 Q'+en*.35+' -13 '+en*.65+' -5 L'+en+' 0 V18 Q'+en*.5+' 9 0 18 Z','paper','clin')+
          yol(S,'M'+en*.32+' 4 q8 -7 18 0 q-8 6 -18 0','clin','none'));
      }
      for(let i=0;i<4;i++){
        const x=24+i*(w-40)/4;
        svg+=grup(x,169,yol(S,'M0 9 Q24 -12 53 -3 Q30 17 0 9 Z','basic-soft','basic',1));
        const a=25+(i*(w-50)/4+t*15)%(w-54);
        svg+=grup(a,78+(i%2)*13,yol(S,'M-13 0 C-15 -9 -2 -11 10 -5 C23 4 4 13 -10 6 Z','clin-soft','clin')+yol(S,'M-6 -2 Q0 4 7 1','none','clin',1));
      }
      for(let j=0;j<(fazla?11:4);j++){
        const x=34+j*(w-65)/(fazla?10:3);
        svg+=S.akis([ [x,130],[x+5,149],[x-7,177] ],t+j*.22,{renk:'accent',n:fazla?3:2,r:3,hiz:.24});
      }
      return svg+yazi(S,w/2,36,'Arteriolar lumen')+yazi(S,w/2,225,'NO from endothelium to smooth muscle');
    },
    metin:p=>p.durum==='Constitutive'?'This form, found in endothelium, neurons, skeletal muscle, heart and platelets, is dependent on Ca²⁺/calmodulin. Continuous local NO production maintains the vasodilator tone of arterioles. [[K3 s. 135]]':
      'After induction by endotoxin or certain cytokines, endothelium, smooth muscle, myocytes, macrophages and neutrophils can produce large amounts of NO. [[K3 s. 135]]'
  });

  VIZ.a09f_helyum = el => SEKIL.sahne(el,{
    ...yatay,baslik:'Turbulent gas flow through a narrowing',secenek:sec('Inspired gas',['Heliox','Hava']),
    ciz(S,t,p){
      const w=S.w, m=w/2, heliox=p.durum==='Heliox';
      const ust='M18 88 Q'+(m-67)+' 81 '+(m-43)+' 92 C'+(m-25)+' 96 '+(m-26)+' 124 '+m+' 129 C'+(m+25)+' 136 '+(m+25)+' 102 '+(m+55)+' 94 Q'+(w-72)+' 88 '+(w-18)+' 89';
      let svg=yol(S,ust+' L'+(w-18)+' 71 Q'+(m+60)+' 64 '+m+' 70 Q'+(m-84)+' 65 18 70 Z','clin-soft','clin')+
        yol(S,'M18 155 Q'+m+' 146 '+(w-18)+' 155 v19 Q'+m+' 164 18 174 Z','basic-soft','basic');
      for(const dy of [-1,0,1]){
        const pts=Array.from({length:90},(_,i)=>{
          const u=i/89, x=18+(w-36)*u, gorge=Math.exp(-Math.pow((x-m)/35,2));
          const sillage=x>m+30?Math.sin((x-m)/10+dy)*Math.min(9,(x-m-30)/6):0;
          return [x,120+20*gorge+dy*(15-11*gorge)+sillage];
        });
        svg+=S.cizgi(pts,{renk:'basic',soluk:true,w:1})+S.akis(pts,t,{renk:'basic',n:7,r:3,hiz:heliox?.26:.14});
      }
      return svg+yazi(S,m,38,'Upper airway narrowing')+S.cizgi([ [m,45],[m,108] ],{renk:'clin',w:1.5})+
        yazi(S,m,214,heliox?'Heliox · 0.337':'Air · 1');
    },
    metin:p=>p.durum==='Heliox'?'The specific gravity of Heliox is low. In turbulent flow, velocity increases and the work of breathing falls in upper airway narrowing. [[K3 s. 137]]':
      'The specific gravity of air is 1. Through the same narrowing, turbulent flow velocity is higher with Heliox. [[K3 s. 137]]'
  });

  VIZ.a09f_karbondioksit = el => SEKIL.sahne(el,{
    ...ikili,baslik:'Effects of rising PaCO₂ on breathing and the brain',secenek:sec('PaCO₂',['Rising','Above 10 kPa']),
    ciz(S,t,p){
      const yuksek=p.durum==='Above 10 kPa';
      const beyin=yol(S,'M-69 18 C-85 12 -79 -12 -68 -17 C-71 -30 -53 -44 -41 -43 C-30 -60 -7 -58 4 -56 C18 -63 39 -50 43 -46 C63 -49 78 -30 76 -20 C92 -9 80 13 67 17 Q60 39 38 33 Q24 48 4 35 Q-17 44 -34 30 Q-58 37 -69 18 Z','clin-soft','clin')+
        yol(S,'M35 38 Q55 30 66 22 Q80 44 59 52 Q49 57 35 48 L29 65 L17 61 L19 39','clin-soft','clin')+
        yol(S,'M-58 -14 q20 4 22 -14 q4 -10 14 -12 M-22 -49 q-1 18 12 19 q12 2 5 15 M13 -43 q12 9 7 19 M44 -32 q-12 18 7 20 q12 0 14 -7 M-66 7 q13 12 26 4 M42 40 q10 4 17 -2','none','clin',1.3);
      const damar='M15 44 Q18 21 7 11 Q-2 0 -25 -4 L-43 -18 M-25 -4 L-49 2 M7 11 Q19 -4 34 -9 L48 -23 M34 -9 L57 -5 M7 11 Q-4 16 -23 15';
      return cift(S,yazi(S,140,23,yuksek?'Respiration may be depressed':'Minute volume rises')+
        grup(140,58,akciger(S,soluk(t*(yuksek?.17:.42))*(yuksek?.25:1))),
        yazi(S,140,23,yuksek?'Narcosis may develop':'Cerebral blood flow rises')+
        grup(140,99,beyin+yol(S,damar,'none','accent',3)+S.akis([ [15,44],[17,24],[7,11],[-4,4],[-25,-4],[-43,-18] ],t,{renk:'accent',n:4,r:3})));
    },
    metin:p=>p.durum==='Rising'?'The respiratory centre and peripheral chemoreceptors are stimulated. Minute volume rises and the bronchi dilate. Intracranial pressure rises together with cerebral blood flow. [[K3 s. 137]]':'When PaCO₂ exceeds 10 kPa, respiratory depression and narcosis may develop. [[K3 s. 137]]'
  });

  const urunler = {
    'Acid formation': ['H₂CO₃','H₂O + CO₂ → H₂CO₃'],
    'Neutralisation': ['Na₂CO₃','H₂CO₃ + 2 NaOH → Na₂CO₃ + 2 H₂O'],
    'Regeneration': ['CaCO₃','Na₂CO₃ + Ca(OH)₂ → CaCO₃ + 2 NaOH']
  };
  VIZ.a09f_absorban = el => SEKIL.sahne(el,{
    ...ikili,baslik:'CO₂ capture in the absorbent bed',secenek:sec('Reaction',Object.keys(urunler)),
    ciz(S,t,p){
      let hazne=yol(S,'M54 54 H112 V39 Q113 31 123 31 H164 Q177 31 177 43 V143 H194 V156 H158 V164 H116 Q104 164 104 151 V67 H54 Z','basic-soft','basic')+
        yol(S,'M110 78 H171 V142 H110 Z','paper','basic',1);
      for(let j=0;j<5;j++)for(let i=0;i<5;i++){
        hazne+=grup(116+i*11+(j%2)*2,85+j*12,yol(S,'M-4 -3 L0 -5 L5 -2 L4 4 L-2 5 L-5 1 Z','basic-soft','basic',1));
      }
      hazne+=S.akis([ [56,60],[120,60],[132,68],[130,90] ],t,{renk:'clin',n:5,r:3.8})+
        S.cizgi([ [159,108],[206,82],[232,82] ],{renk:'muted',w:1.5})+S.daire(158,108,9,{renk:'accent',dolgu:'none'});
      const urun=urunler[p.durum][0];
      const yuzey=yol(S,'M54 111 Q73 84 99 94 Q119 101 141 89 Q163 77 184 92 Q205 100 226 92 L222 132 L188 155 L92 153 L58 137 Z','basic-soft','basic')+
        yol(S,'M54 111 Q75 71 100 82 Q117 90 139 77 Q164 63 185 80 Q208 89 226 78 L226 92 Q204 101 184 92 Q164 77 141 89 Q119 101 99 94 Q74 85 54 111 Z','clin-soft','clin');
      const depo=p.durum==='Regeneration';
      const notr=p.durum==='Neutralisation';
      let detay=yuzey;
      for(let i=0;i<5;i++){
        const x=84+i*25, y=depo?106+i%2*6:82+4*Math.sin(i+t);
        if(notr) {
          // Karbonatın yanında nötralizasyonda oluşan suyu göster.
          const faz=(t*.24+i*.2)%1;
          detay+=grup(x+6,84-24*faz,yol(S,'M0 -5 Q7 3 3 5 Q-5 8 -4 2 Z','basic-soft','basic',1));
        }
        detay+=depo?grup(x,y,yol(S,'M-6 0 L-3 -7 L4 -6 L8 0 L2 7 Z','accent-soft','accent')):S.daire(x,y,4,{dolgu:'accent',renk:'paper'});
      }
      return cift(S,yazi(S,140,21,'Absorber canister')+hazne+yazi(S,140,189,'CO₂ is retained in the granule'),
        yazi(S,140,21,'Granule surface')+detay+yazi(S,140,185,urun,'accent'));
    },
    metin:p=>urunler[p.durum][1]+'. '+({'Acid formation':'CO₂ combines with water to form carbonic acid.','Neutralisation':'The carbon becomes part of sodium carbonate.','Regeneration':'The carbon stays in calcium carbonate while NaOH is re-formed.'})[p.durum]+' [[K3 s. 137]]'
  });
})();
