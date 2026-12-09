(function () {
  'use strict';
  const VIZ = window.VIZ;
  const secim = (ad, adlar) => ({id:'durum', ad, liste:adlar.map((ad,i)=>({ad,d:String(i)}))});
  const etiket = {a:'middle', c:'b'};
  const dizi = (n, ciz) => Array.from({length:n}, (_,i)=>ciz(i)).join('');
  const yol = (S,d,dolgu='none',renk='ink',w=1.8) =>
    `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const boru = (S,d,w=12) => yol(S,d,'none','muted',w+3)+yol(S,d,'none','paper',w);
  const damla = (S,x,y,r) => `<g transform="translate(${x} ${y}) scale(${r})">`+
    yol(S,'M0 -1.6 C-.25 -.75 -1 0 -.87 .56 Q-.72 1.4 .18 1.28 Q1.65 1 .65 -.42 Z','basic-soft','basic',.22)+'</g>';
  const akis = (S,pts,t,ayar={}) => S.akis(pts,t,{renk:'basic',hiz:.21,r:2.8,...ayar});
  function sahne(el, cfg) {
    return SEKIL.sahne(el,{...cfg,vb:[460,235],vbDar:[360,235],hareket:true,
      ciz:(S,t,p)=>`<g transform="translate(${(S.w-360)/2} 0)">${cfg.ciz(S,t,p)}</g>`});
  }

  VIZ.fk07_bulut = el => sahne(el,{
    baslik:'Rising moist air',secenek:secim('Air mass',['At altitude','At the surface']),
    metin:p=>p.durum==='1'?'As radiation warms the surface water, water evaporates into the air above it. [[K6 s. 122–123]]':'Rising air expands and cools. [[K6 s. 123]] When water vapour condenses on dust in the air, cloud droplets become visible. [[K6 s. 123]]',
    ciz:(S,t,p)=>{
      const ust=p.durum==='0';
      let s=yol(S,'M5 180 Q35 166 68 178 T133 177 T201 176 T267 177 T355 174 V224 H5Z','basic-soft','basic');
      for(const x of [18,100,201,279]) s+=yol(S,`M${x} 193 q14 -5 26 0 t24 0`,'none','basic',1);
      s+=S.daire(42,50,17,{dolgu:'warn-soft',renk:'warn'})+
        dizi(8,i=>`<g transform="rotate(${i*45} 42 50)">${yol(S,'M42 20v7','none','warn',2)}</g>`);
      s+=S.ok([ [52,79],[87,153] ],{renk:'warn'})+S.t(28,112,'Radiation');
      s+=yol(S,'M99 166 Q124 134 132 92 T164 26 M174 166 Q156 125 186 84 T255 23','none','line');
      for(const dx of [0,16,32]) s+=akis(S,[ [112+dx,173],[133+dx,137],[134+dx,109],[148+dx,81], [169+dx,55] ],t+dx/20,{n:5});
      if(ust){
        s+=yol(S,'M153 64 Q132 51 149 38 Q156 28 170 32 Q177 10 198 19 Q218 0 236 23 Q261 16 271 38 Q295 43 285 59 Q278 68 255 65Z','basic-soft','basic');
        s+=dizi(7,i=>S.daire(161+i*17,47+5*Math.sin(i*2),4,{dolgu:'paper',renk:'basic'})+
          S.daire(161+i*17,47+5*Math.sin(i*2),1,{dolgu:'muted',renk:'muted'}));
      }
      return s+S.t(223,101,ust?'Condensation':'Water vapour')+S.t(180,216,'Water surface',etiket);
    }
  });

  VIZ.fk07_ciy = el => sahne(el,{
    baslik:'Regnault hygrometer',secenek:secim('Silver surface',['Before dew','First dew']),
    metin:p=>p.durum==='0'?'Air bubbles pass through the ether. [[K6 s. 126]] As the ether evaporates it draws in heat and the silver tube cools. [[K6 s. 126]]':'When the first water droplet appears on the outside of the silver tube, the thermometer reading gives the dew point. [[K6 s. 126]]',
    ciz:(S,t,p)=>{
      const ciy=p.durum==='1';
      let s=yol(S,'M111 48 Q161 38 212 48 L209 171 Q205 201 161 204 Q118 201 114 172Z','chip','muted',3);
      s+=yol(S,'M119 110 Q145 103 171 110 T204 109 L202 171 Q197 190 163 196 Q126 192 122 170Z','warn-soft','warn');
      s+=boru(S,'M54 30 H119 Q137 30 137 47 V155 Q137 161 144 161',7);
      s+=yol(S,'M173 28 Q177 18 181 28 V154 Q190 171 177 177 Q165 173 173 154Z','paper','muted');
      s+=yol(S,`M177 167V${ciy?94:72}`,'none','clin',3)+dizi(9,i=>yol(S,`M181 ${36+i*11}h5`,'none','muted',1));
      s+=dizi(5,i=>{const u=(t*.37+i/5)%1;return S.daire(147+Math.sin(u*8)*3,161-u*52,2+u*3,{dolgu:'paper',renk:'warn'});});
      s+=akis(S,[ [155,105],[149,82],[156,59],[151,29],[160,17] ],t,{n:4,renk:'warn'});
      if(ciy) s+=damla(S,213,132,6);
      return s+S.t(24,19,'Air')+S.t(67,138,'Ether',{a:'middle'})+yol(S,'M88 134h39','none','warn',1)+
        S.t(226,ciy?136:111,ciy?'First water droplet':'Silver surface')+S.t(180,226,'Regnault hygrometer',etiket);
    }
  });

  VIZ.fk07_ter = el => sahne(el,{
    baslik:'Sweat evaporating on the skin surface',secenek:secim('Relative humidity at 24 °C',['%0','%100']),
    metin:p=>p.durum==='0'?'Sweat takes heat from the skin as it evaporates. [[K6 s. 127]] In the book’s 24 °C example the perceived temperature is 21 °C. [[K6 s. 127]]':'In saturated air, evaporative cooling by sweat stops. [[K6 s. 127]] The same 24 °C environment feels like 27 °C. [[K6 s. 127]]',
    ciz:(S,t,p)=>{
      const kuru=p.durum==='0';
      // Bir ter damlasının kendini yenileyen buharlaşma döngüsü.
      const evre = (t / 4) % 1;
      const hacim = kuru ? 1 - evre * .82 : 1;
      let s = yol(S,'M10 127 Q66 123 118 127 T226 126 T350 127 V218 H10Z','clin-soft','clin');
      s += yol(S,'M10 127 Q65 123 118 127 T226 126 T350 127 V137 Q333 130 320 140 T291 138 T260 139 T230 139 T198 138 T165 139 T132 140 T99 139 T66 138 T35 139 Q20 144 10 138Z','warn-soft','clin',1.2);
      // İnce kıvrımlı kanal yüzeyde tek bir gözenekle açılır.
      const kanal = 'M151 127 C146 133 159 134 151 140 S148 152 154 157 C164 167 162 169 149 172 C121 175 127 200 145 201 C169 203 177 181 157 178 C143 175 133 186 142 191 C158 201 177 190 174 177 C171 162 145 162 139 175';
      s += boru(S,kanal,4);
      const genislik = (kuru ? 37 : 74) * Math.sqrt(hacim);
      const yukseklik = (kuru ? 24 : 19) * hacim;
      s += yol(S,`M${151-genislik} 126 Q130 ${126-yukseklik} 151 ${126-yukseklik} T${151+genislik} 126 Q153 129 ${151-genislik} 126Z`,'basic-soft','basic');
      if(kuru){
        for(const yon of [-1,0,1]){
          const iz = [ [151+yon*9,126-yukseklik],[151+yon*19,86],[151+yon*31,67],[151+yon*48,43] ];
          s += akis(S,iz,t,{n:3,r:2.5});
        }
        s += S.ok([ [64,173],[76,156],[98,142],[121,131] ],{renk:'warn',w:2.5}) +
          S.t(39,195,'Skin heat') + S.t(233,80,'Water vapour');
      } else {
        s += S.t(235,81,'Sweat film') + yol(S,'M251 88l-34 31','none','basic',1.3);
      }
      return s + S.t(180,24,kuru?'Feels like 21 °C':'Feels like 27 °C',etiket) +
        S.t(228,190,'Sweat gland') + yol(S,'M177 187h45','none','muted',1);

    }
  });

  VIZ.fk07_cevrim = el => sahne(el,{
    baslik:'Water and heat transfer in an HMEF',secenek:secim('Phase of the respiratory cycle',['Expiration','Inspiration']),
    metin:p=>p.durum==='0'?'In moist gas leaving the patient, water condenses on the hygroscopic surface. [[K6 s. 128]] The heat released warms the element. [[K6 s. 128]]':'Dry gas from the circuit passes through the warm, moist element. [[K6 s. 128]] The water evaporates and the gas reaching the patient gains heat and moisture. [[K6 s. 128]]',
    ciz:(S,t,p)=>{
      const eksp=p.durum==='0';
      let s=yol(S,'M13 97 H68 C85 97 87 62 108 61 H249 Q266 63 276 87 Q280 97 293 97 H347 V131 H293 Q280 131 274 143 Q262 167 248 168 H108 Q91 168 80 143 Q75 131 68 131 H13Z','paper','muted',3);
      s+=yol(S,'M112 66H202V163H112Z','warn-soft','warn');
      s+=dizi(7,i=>yol(S,`M113 ${74+i*13} q12 -6 24 0 t23 0 t23 0 t17 0`,'none','warn',1.6));
      s+=yol(S,'M215 66 l4 95 5 -95 5 95 5 -95 5 95 5 -95','none','muted',2);
      for(const y of [108,123]){
        s+=akis(S,[ [18,y],[98,y],[183,y],[255,y],[342,y] ],t,{ters:!eksp,n:8,renk:'muted',r:2});
        s+=akis(S,[ [18,y-4],[85,y-4],[119,y-4],[142,y+(y===108?-17:17)] ],t,{ters:!eksp,n:5,r:3.6});
      }
      s+=dizi(4,i=>damla(S,140+i*15,88+(i%2)*44,2.8+1.6*(eksp?1:-1)*Math.sin(t*2)));
      return s+S.t(20,84,'Patient')+S.t(340,84,'Circuit',{a:'end'})+
        S.ok(eksp?[ [85,34],[273,34] ]:[ [273,34],[85,34] ],{renk:'basic'})+
        S.t(132,195,'Hygroscopic element',etiket)+S.t(243,195,'Filter',{a:'middle'});
    }
  });

  // Her iki kesitte de aynı banyo, hortum ve hasta ucu kullanılır.
  function banyo(S,t,aktif,sicaklik){
    let s=yol(S,'M22 84 Q22 73 34 73 H111 Q125 73 125 87 V155 Q125 168 111 169 H37 Q22 168 22 154Z','paper','muted',3);
    s+=yol(S,'M27 112 Q42 107 59 112 T91 112 T120 110 V154 Q119 164 111 164 H39 Q27 163 27 153Z','basic-soft','basic');
    s+=boru(S,'M11 47 H45 Q53 47 53 56 V145 Q53 150 62 150',7);
    s+=akis(S,[ [12,47],[45,47],[53,56],[53,145],[62,150] ],t,{n:5,renk:'muted',r:2});
    s+=dizi(5,i=>{
      const u=(t*.43+i/5)%1;
      return S.daire(65+u*5+Math.sin(u*7)*2,150-39*u,1.6+3*u,{dolgu:'paper',renk:'basic'});
    });
    const hortum='M102 74 V57 Q102 48 114 48 H143 C168 48 174 108 202 108 S239 47 262 47 H344';
    s+=boru(S,hortum,15);
    // Körüklü hortumun kesiti. Gaz lümende ilerlerken kondens alt duvarı izler.
    const gazYolu = [ [103,67],[103,51],[114,48],[144,48],[158,61],[179,96],[192,106],[204,108],[218,99],[237,69],[251,51],[263,47],[341,47] ];
    for(let j=1;j<32;j++){
      const u=j/33;
      const [x,y]=S.boyunca(gazYolu,u);
      const [xx,yy]=S.boyunca(gazYolu,u+.005);
      const aci=Math.atan2(yy-y,xx-x)*180/Math.PI;
      s+=`<g transform="translate(${x} ${y}) rotate(${aci})">`+
        yol(S,'M0 -9q3 1 0 3 M0 6q3 2 0 3','none','muted',1.3)+'</g>';
    }
    s+=akis(S,gazYolu,t,{n:9,renk:'muted',r:2.3});
    s+=yol(S,'M197 114v13h-11l4 36q12 11 24 0l4-36h-11v-13','paper','muted',2);
    s+=yol(S,'M191 151q11 3 22 0l-2 11q-9 6 -17 0Z','basic-soft','basic',1.3);
    const kondens = [ [242,73],[233,88],[221,105],[210,113],[202,115],[202,130],[202,150] ];
    for(let j=0;j<3;j++){
      const u=(t*.27+j/3)%1;
      const [x,y]=S.boyunca(kondens,u);
      s+=damla(S,x,y,1.6+u*2.1);
    }
    s+=S.ok([ [267,47],[286,47] ],{renk:'muted'});
    if(aktif){
      s+=yol(S,'M29 173 H119 L115 184 H33Z','warn-soft','warn');
      s+=yol(S,'M38 178 h8 l4 -3 6 6 6 -6 6 6 6 -6 6 6 6 -6 6 6 5 -3 h10','none','warn');
      s+=yol(S,'M304 28h7v18l-3 6 -4 -6Z','warn-soft','warn');
      s+=S.cizgi([ [308,27],[350,27],[350,211],[75,211],[75,185] ],{renk:'warn',kesik:true,w:1.4});
      s+=S.daire(198,206,9,{dolgu:'paper',renk:'warn'})+yol(S,'M198 206l4 -5','none','warn',2);
      s+=S.t(198,232,'Thermostat',etiket);
    }
    return s+S.t(85,103,sicaklik?sicaklik+' °C':'Water',etiket)+
      S.t(11,29,'Dry gas')+S.t(345,75,'Patient end',{a:'end'})+
      S.t(202,188,'Water trap',etiket);
  }
  VIZ.fk07_banyo = el => sahne(el,{
    baslik:'Gas pathway and water trap',secenek:secim('Set-up',['Passive','Active']),
    metin:p=>p.durum==='0'?'Gas picks up water vapour as it bubbles through the water. [[K6 s. 129]] Water that cools and condenses in the tubing collects in the trap at the low point. [[K6 s. 129–131]]':'The heater keeps the bath warm. [[K6 s. 129]] The thermostat uses temperature feedback from the thermistor to adjust the water temperature. [[K6 s. 130]]',
    ciz:(S,t,p)=>banyo(S,t,p.durum==='1')
  });
  VIZ.fk07_sicaklik = el => sahne(el,{
    baslik:'Temperature control in an active bath',
    secenek:secim('Bath temperature',['40 °C','60 °C']),
    metin:p=>p.durum==='0'?'At about 40 °C the risk of burns is lower. [[K6 s. 130]] The bath may favour the growth of microorganisms. [[K6 s. 130]]':'At 60 °C the risk of bacterial contamination falls. [[K6 s. 130]] The thermistor gives feedback to the thermostat and so prevents burning of the patient’s airway. [[K6 s. 130]]',
    ciz:(S,t,p)=>{
      const ilik=p.durum==='0';
      let s=banyo(S,t,true,ilik?40:60);
      if(ilik){
        s+=dizi(5,i=>`<g transform="translate(${72+(i%3)*15} ${130+Math.floor(i/3)*18}) rotate(${i*35})">`+
          yol(S,'M-3 -2q-4 2 0 4h5q4 -2 0 -4Z','clin-soft','clin',1.3)+'</g>');
      }else{
        s+=S.daire(308,43,16,{dolgu:'none',renk:'warn',w:2});
        s+=S.t(279,19,'Thermistor',{a:'middle',renk:'warn'});
      }
      return s;
    }
  });

  const caplar=['5–10 µm','3–<5 µm','1–<3 µm','Under 1 µm','Far below 1 µm'];
  const birikim=['Upper airway','Deep airway','Alveolus','Alveolus','Exhalation'];
  const capNotlari=['Deposition in the upper airways predominates.','Below 5 µm the effect of gravity diminishes and droplets travel deeper into the lung.','Droplets below 3 µm can reach the alveoli.','The book regards droplets below 1 µm as ideal for alveolar delivery.','When the diameter falls far below 1 µm, the particle can be breathed back out.'];
  VIZ.fk07_damla = el => sahne(el,{
    baslik:'Course of a droplet in the airway',secenek:secim('Droplet diameter',caplar),
    metin:p=>capNotlari[+p.durum]+' [[K6 s. 132]]',
    ciz:(S,t,p)=>{
      const i=+p.durum;
      let s=yol(S,'M49 87 L45 73 Q38 72 41 67 L33 64 Q29 62 37 54 L46 39 Q53 14 83 18 Q116 19 119 53 Q118 71 102 82 L104 114 L74 114 L73 91 Q57 98 49 87Z','clin-soft','muted');
      s+=yol(S,'M45 49q6 -4 12 -1 M95 58q9 -8 10 1t-8 11','none','muted',1.6);
      s+=yol(S,'M37 64 Q56 51 79 57 Q92 60 91 75 L91 111','none','paper',8);
      s+=yol(S,'M83 110 Q67 99 52 116 Q30 141 28 184 Q28 197 48 193 L76 182 Q87 177 85 154Z M101 110 Q118 102 131 120 Q147 140 158 181 Q161 194 145 193 L112 182 Q99 175 101 155Z','clin-soft','clin');
      s+=yol(S,'M47 172l-8 8m12-11 3 12m6-23 1 12m7-21 6 12m0-17-1-15m59 34 15 8m-16-11 1 13m-13-22-2 15m-4-20 4-16m-14 7 1-13','none','muted',1.4);
      s+=boru(S,'M91 93 V132 M91 132 Q80 139 65 151 L48 174 M91 132 Q104 138 118 151 L137 173',7);
      s+=boru(S,'M118 151l16 4 9 9 M65 151l-15 2 -9 10',3);
      for(let j=0;j<5;j++)s+=yol(S,`M87 ${101+j*6}h8`,'none','muted',1);
      s+=S.cizgi([ [138,169],[203,98] ],{kesik:true,renk:'line'})+S.cizgi([ [141,178],[205,172] ],{kesik:true,renk:'line'});
      s+=yol(S,'M194 130 L215 130 Q214 108 232 107 Q229 83 249 84 Q267 72 276 92 Q297 82 306 102 Q327 99 332 120 Q349 135 332 150 Q332 170 311 173 Q307 190 286 181 Q271 196 255 184 Q231 190 227 169 Q213 167 215 147 H194','clin-soft','clin',2.3);
      s+=yol(S,'M232 107q11 0 14 10 M276 92q-6 10 -4 19 M306 102q-10 5 -11 15 M332 150q-11 1 -18 -8 M286 181q-4 -9 2 -17 M255 184q5 -13 -1 -21','none','clin');
      s+=yol(S,'M217 128q8 -8 16 -6m-2 -14q-5 9 2 14m15 -35q-3 9 3 14m53 75q-10 -4 -9 -12m-80 -18q12 0 14 12m99 -35q-10 -4 -14 1','none','clin',1.5);
      const ust=[ [27,62],[52,58],[72,58],[86,64] ];
      const derin=ust.concat([ [91,77],[91,132],[104,140],[118,151],[134,155] ]);
      const tam=derin.concat([ [142,164] ]);
      const hedef=i===0 ? ust.concat([ [90,67] ]) : i===1 ? derin.concat([ [142,162] ]) : tam;
      const geri=i===4;
      const yaricap=[4,3,2.5,2,1.7][i];
      // Çökelen parçacık duvarda bekler. En küçük sınıf aynı yolu geri izler.
      const evre=(t/6)%1;
      const soluk=geri ? 1-Math.abs(2*evre-1) : evre;
      function tanecik(iz,ilerleme,r){
        const [x,y]=S.boyunca(iz,ilerleme);
        return S.daire(x,y,r,{dolgu:'accent',renk:'paper',w:.9});
      }
      s+=S.cizgi(hedef,{renk:'accent',w:1.3,kesik:true});
      if(i<2){
        for(let j=0;j<3;j++){
          s+=tanecik(hedef,Math.min(1,((evre+j/3)%1)*1.55),yaricap);
        }
      }else{
        const alveolYolu=[ [196,139],[223,139],[248,132],[279,132],[300,118],[314,105] ];
        s+=S.cizgi(alveolYolu,{renk:'accent',w:1.3,kesik:true});
        if(soluk<.56) s+=tanecik(hedef,soluk/.56,yaricap);
        else s+=tanecik(alveolYolu,Math.min(1,(soluk-.56)/(geri ? .44 : .28)),yaricap+1);
      }
      if(geri){
        const disari=evre>=.5;
        s+=S.ok(disari?[ [59,44],[21,47] ]:[ [21,47],[59,44] ],{renk:'accent'});
      }
      return s+S.t(269,62,'Alveoli',etiket)+S.t(180,222,geri?(evre<.5?'Inspiration':'Exhalation'):birikim[i],etiket);
    }
  });

  const besleme=['Negative pressure','Powered','Independent supply'];
  VIZ.fk07_koruma = el => sahne(el,{
    baslik:'Air supply of the respirator',secenek:secim('Air supply',besleme),
    metin:p=>['As the user breathes in, ambient air passes through the filter of the tight-fitting facepiece. [[K6 s. 133–134]]','In a powered system a fan draws ambient air through the filter and delivers it to the user. [[K6 s. 134]]','Breathing apparatus requires breathing-quality air from an independent source such as a pipeline, cylinder or compressor. [[K6 s. 134]]'][+p.durum],
    ciz:(S,t,p)=>{
      const i=+p.durum;
      let s=yol(S,'M315 179 Q302 161 311 143 Q337 122 339 88 Q339 47 310 34 Q279 19 254 35 Q232 47 234 72 L220 92 Q215 98 230 99 L227 109 Q233 115 229 120 Q227 138 245 139 L253 166 L232 181 Q276 200 315 179Z','clin-soft','muted');
      s+=yol(S,'M235 70q7 -5 14 0 M305 91q15 -10 13 5t-12 15','none','muted');
      s+=yol(S,'M225 84 Q261 81 318 73 M236 133 Q278 122 319 109','none','muted',3);
      s+=yol(S,'M232 78 Q223 81 214 93 Q197 103 202 121 Q210 137 237 139 Q246 131 242 120 Q229 110 232 78Z','basic-soft','basic',2.4);
      if(i===0){
        s+=dizi(5,j=>yol(S,`M${205+j*3} ${108-j*2}l9 17`,'none','basic',1));
        s+=akis(S,[ [61,109],[138,110],[200,113],[227,109] ],t,{n:9});
        s+=S.t(96,85,'Ambient air',etiket)+S.t(181,165,'Facepiece filter',etiket);
      }else{
        s+=boru(S,'M110 123 C139 123 130 168 158 165 S177 120 204 119',10);
        s+=akis(S,[ [109,123],[122,128],[137,159],[153,165],[169,158],[183,132],[197,121],[227,112] ],t,{n:6});
        if(i===1){
          s+=yol(S,'M26 99 Q26 88 39 88 H91 Q106 88 110 106 L114 135 H36 Q26 135 26 123Z','chip','muted');
          s+=yol(S,'M33 96l3 31 4 -31 4 31 4 -31 4 31','none','basic');
          s+=`<g transform="translate(82 112) rotate(${t*110})">`+
            dizi(4,j=>`<g transform="rotate(${90*j})">${yol(S,'M0 0 Q-7 -7 -4 -16 Q7 -19 7 -12 Q6 -6 0 0Z','basic-soft','basic',1)}</g>`)+'</g>';
          s+=S.t(69,163,'Filter and fan',etiket)+S.ok([ [7,112],[23,112] ],{renk:'basic'});
        }else{
          s+=yol(S,'M50 92 Q48 78 63 72 V63 H76 V72 Q91 78 89 92 V166 Q88 176 69 176 Q50 176 50 166Z','basic-soft','basic',2.4);
          s+=boru(S,'M69 64 V54 H92 V117 Q92 123 110 123',5);
          s+=S.daire(88,55,9,{dolgu:'paper',renk:'muted'})+yol(S,'M88 55l4 -4','none','ink',1);
          s+=S.t(69,202,'Air cylinder',etiket);
        }
      }
      return s;
    }
  });
  VIZ.fk07_oran = el => SEKIL.grafik(el, {
    vb:[540,270],vbDar:[360,248], baslik:'Relative humidity at constant temperature',
    x:{min:0,max:44,ad:'Water content (mg/L)',adimlar:[0,22,44]},
    y:{min:0,max:100,ad:'Relative humidity (%)',adimlar:[0,50,100]},
    param:[{id:'su',ad:'Water content',min:0,max:44,adim:1,deger:22,birim:'mg/L'}],
    egriler:[{f:x=>100*x/44,renk:'basic'}],
    noktalar:p=>[{x:p.su,y:100*p.su/44}],
    dikey:p=>[{x:p.su}], yatay:p=>[{y:100*p.su/44}],
    okuma:p=>`With a saturation value of 44 mg/L, a gas containing ${p.su} mg/L of water has a relative humidity of ${(100*p.su/44).toLocaleString('en-GB',{maximumFractionDigits:1})}%. [[K6 s. 123–124]] [[K6 s. 127]]`
  });

  const nokta = (x,y,ad,metin) => ({x,y,ad,metin});
  VIZ.fk07_higrometre = el => SEKIL.cizim(el,{
    baslik:'Wet and dry bulb hygrometer',giris:'Examine the bare bulb for the ambient temperature and the wick-covered bulb for the effect of evaporation. [[K6 s. 124–125]]',
    gorunumler:[{ad:'Front',resim:'../img/fizik/07-higrometre.webp',en:1024,boy:1536,noktalar:[
      nokta(400,1065,'Dry bulb','The bare glass thermometer gives the ambient temperature. [[K6 s. 124]]'),
      nokta(624,1055,'Wet bulb','Evaporation from the water-saturated wick cools this bulb. [[K6 s. 124]]'),
      nokta(618,1170,'Wick','The wick keeps the wet bulb supplied with water. [[K6 s. 124–125]]'),
      nokta(624,651,'Wet column','At equilibrium, relative humidity is found from the dry and wet bulb readings using a psychrometric chart. [[K6 s. 124]]')
    ]}]
  });
  VIZ.fk07_hmef = el => SEKIL.cizim(el,{
    baslik:'Longitudinal section of an HMEF',giris:'In the section, find the hygroscopic element and the filter through which the gas passes. [[K6 s. 128–129]]',
    gorunumler:[{ad:'Section',resim:'../img/fizik/07-hmef.webp',en:1024,boy:437,noktalar:[
      nokta(510,68,'Closed housing','The HMEF is placed in the breathing system close to the patient end. [[K6 s. 128]]'),
      nokta(418,219,'Hygroscopic element','Water in the expired gas condenses on this surface and the element gains heat. [[K6 s. 128]]'),
      nokta(683,224,'Filter','The book specifies a 0.2 µm filter to protect the circuit from contamination. [[K6 s. 129]]')
    ]}]
  });
  VIZ.fk07_jet = el => SEKIL.cizim(el,{
    baslik:'Cross-section showing how a jet nebuliser works',giris:'Bring the paths of the pressurised gas and the liquid drug together at the capillary orifice. [[K6 s. 132]]',
    gorunumler:[{ad:'Side section',resim:'../img/fizik/07-jet.webp',en:1024,boy:683,noktalar:[
      nokta(379,114,'Gas outlet orifice','Pressurised gas passes through a small hole and flows rapidly across the capillary orifice. [[K6 s. 132]]'),
      nokta(513,305,'Capillary tube','The tube dips into the liquid and the low pressure at the orifice draws liquid up the tube. [[K6 s. 132]]'),
      nokta(578,593,'Liquid drug','The drug to be nebulised is carried in liquid form. [[K6 s. 132]]'),
      nokta(763,101,'Droplets','The carrier gas entrains the drug droplets as an aerosol. [[K6 s. 131–132]]')
    ]}]
  });
})();
