(function () {
  'use strict';
  const VIZ = window.VIZ;

  function resim(el, id, dosya, baslik, boy, giris, kirp) {
    const noktalar = RS01B_RESIM[id].map(([x,y,ad,metin]) => ({x,y,ad,metin}));
    return SEKIL.cizim(el, {baslik, giris, gorunumler: [{
      ad:baslik, resim:dosya, en:1024, boy, kirp, noktalar
    }]});
  }

  VIZ.rs01b_tibia = el => resim(el, 'tibia', '../img/resus/01b-tibia.webp', 'Intraosseous route in the proximal tibia', 1536,
    'Select the body of the device, the tip in the marrow cavity and the bone at the insertion site. [[K7 s. 1546]]', [65,0,860,670]);

  VIZ.rs01b_kolon = el => resim(el, 'kolon', '../img/resus/01b-kolon.webp', 'Vertebral body and posterior elements', 683,
    'Trace the columns from the anterior part of the body to the spinous process. [[K7 s. 1553]]');

  function yol(S, d, dolgu, renk, en = 2) {
    return `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${en}" stroke-linejoin="round" stroke-linecap="round"/>`;
  }

  // Her görünümde iki olası sonuç da görünür. Kalın ok seçili olguyu izler.
  function kararAgaci(el, id, baslik, sorular) {
    return SEKIL.adim(el, {
      baslik, vb:[540,255], vbDar:[360,255], oto:false,
      adimlar: RS01B_DALLAR[id].map(([ad,,,,metin], i) => ({
        ad, metin,
        ciz(S) {
          const [baglam, soru, evet, hayir, secili] = sorular[i];
          const x = S.w / 2;
          let svg = S.t(x, 22, baglam, {a:'middle', c:'b'});
          svg += yol(S, `M${x} 37 l130 50 -130 50 -130 -50 Z`, 'basic-soft', 'basic');
          svg += S.t(x, 92 - (soru.length - 1) * 8.5, soru, {a:'middle', c:'b'});
          [evet, hayir].forEach((sonuc, k) => {
            const hedef = S.w * (k ? .75 : .25), etkin = k === secili;
            const renk = etkin ? 'clin' : 'muted';
            const sap = x + (k ? 65 : -65);
            svg += S.ok([ [sap,112], [sap,147], [hedef,147], [hedef,184] ], {renk, w:etkin ? 3.5 : 1.4});
            svg += S.t(hedef + (k ? -9 : 9), 173, k ? 'No' : 'Yes', {a:k ? 'end' : 'start', renk});
            const en = S.w / 2 - 12;
            svg += S.kutu(hedef-en/2,187,en,60,{yazi:sonuc, renk, yc:etkin ? 'b' : '', dolgu:etkin ? 'clin-soft' : 'paper'});
          });
          return svg;
        }
      }))
    });
  }

  const tampon = ['Profound hypotension · compression and transfusion', ['Profound hypotension','persisting?'],
    ['Consider direct','aortic compression'], ['Readiness to resume surgery','should be assessed']];
  const nakil = ['Perfusion cannot be maintained · after packing', ['Is the inaccessible','bleeding source suitable','for catheter treatment?'],
    ['Interventional radiology','Discuss transfer'], ['Discuss stabilisation','in intensive care']];
  VIZ.rs01b_kanama = el => kararAgaci(el,'kanama','Response to compression in damage control surgery',[
    [...tampon,1], [...tampon,0], [...nakil,0], [...nakil,1]
  ]);

  const bosalt = ['Emergency surgery','decompression'];
  const izle = ['Assess feasibility of','examination and monitoring'];
  VIZ.rs01b_epidural = el => kararAgaci(el,'epidural','Management of epidural haematoma by location',[
    ['Above the tentorium', ['Volume','>30 mL?'], bosalt, izle, 0],
    ['In the posterior fossa', ['Volume','>10 mL?'], bosalt, izle, 0],
    ['Small haematoma · normal neurological examination', ['Are serial examinations','and emergency surgery','available?'],
      ['Close observation','can be considered'], ['Urgent neurosurgical','assessment'], 0]
  ]);

  const oncelik = ['Circulation in head injury', ['Is there life-threatening','active bleeding?'],
    ['Control bleeding','first'], ['In isolated TBI,','if MAP < 60 mmHg,','support circulation']];
  VIZ.rs01b_ikincil = el => kararAgaci(el,'ikincil','Choosing priorities in secondary injury',[
    [...oncelik,1], [...oncelik,0],
    ['Oxygenation in head injury', ['PaO₂','<60 mmHg?'], ['Correct hypoxaemia','early'], ['Continue oxygenation','monitoring'], 0]
  ]);

  const monitor = ['ICP monitoring','indication'];
  VIZ.rs01b_izlem = el => kararAgaci(el,'izlem','Table 39–1 and invasive monitoring',[
    ['Neurological assessment', ['Is consciousness intact and','is the patient awake?'], ['Serial examination'], ['Monitoring criteria','should be assessed'], 0],
    ['GCS ≤ 8 after resuscitation', ['Is the admission CT','abnormal?'], monitor, ['Additional risk factors','should be assessed'], 0],
    ['GCS ≤ 8 · normal admission CT', ['Are at least two','of the three additional findings present?'], monitor, ['Other indications','should be assessed'], 0],
    ['Before invasive monitoring', ['Bleeding diathesis','or anticoagulation','present?'], ['According to the book,','avoid invasive monitoring'], ['Monitoring criteria','should be assessed'], 0]
  ]);

  function secimliSahne(el, id, baslik, boy, ciz) {
    const dallar = RS01B_DALLAR[id];
    return SEKIL.sahne(el, {
      baslik, vb:[420,boy], vbDar:[360,boy], hareket:true, sure:8,
      secenek:{id:'tur', ad:baslik, liste:dallar.map(([ad], i) => ({ad,d:String(i)}))},
      ciz:(S,t,p) => `<g transform="translate(${(S.w-360)/2} 0)">${ciz(S,t,Number(p.tur))}</g>`,
      metin:p => {
        const [,,ara,sonuc,metin] = dallar[Number(p.tur)];
        if (id === 'lezyon' && p.tur === '2') return ara + ' · ' + sonuc + '. [[K7 s. 1550]] ' + metin;
        if (id === 'tedavi' && p.tur === '2') return dallar[2][1] + '. [[K7 s. 1552]] ' + metin;
        return metin;
      }
    });
  }

  // Aksiyel kesitte iki hemisfer aynı yöne bakar. Lezyon yalnız ilgili katmanda belirir.
  function beyinKesiti(S,t,i) {
    const dis = 'M180 12 C239 9 282 57 280 128 C280 188 240 225 180 227 C119 225 81 187 80 128 C78 59 121 10 180 12Z';
    const yari = 'M177 25 C154 16 139 30 130 36 Q114 37 113 52 Q94 61 99 79 Q85 91 94 108 Q84 127 96 142 Q89 159 104 170 Q105 189 122 192 Q130 208 146 206 Q160 221 176 212 Q182 189 178 153 Q174 123 179 99 Q181 68 177 25Z';
    const oluk = 'M130 36q-4 14 9 20m-26-4q14 1 14 17m-28 10q17-8 25 7m-30 22q11-11 23-1t17 3m-38 32q19 3 24-13m-16 41q14-4 15-15m3 37q14-2 17-15m7 29q-1-11 12-21m-6-143q13 8 9 20m-19 24q14 6 10 21m-11 39q11-5 17 6';
    const kuvvet = (1-Math.cos(t*Math.PI/4))/2;
    let s = yol(S,dis,'warn-soft','muted',3);
    for (const ters of [false,true]) {
      const daralma = !ters && i < 2 ? .12 + .09*kuvvet : 0;
      const g = ters ? 'translate(360 0) scale(-1 1)' : `translate(${180*daralma} 0) scale(${1-daralma} 1)`;
      s += `<g transform="${g}">`+yol(S,yari,'clin-soft','clin')+yol(S,oluk,'none','clin',1.15)
        +yol(S,'M160 90 Q170 96 174 117 Q170 126 165 137 Q167 121 158 115 Q152 111 160 90Z','paper','muted',1)+'</g>';
    }
    if (i===0) s += yol(S,`M146 28 Q88 67 88 120 Q88 178 134 202 Q${79+19*kuvvet} 149 104 99 Q111 55 146 28Z`,'crit','crit');
    if (i===1) s += yol(S,`M101 67 Q77 112 97 159 Q${119+10*kuvvet} 109 101 67Z`,'crit','crit');
    if (i===0) s += yol(S,'M146 27 Q87 64 86 119 Q86 172 134 203','none','basic',2);
    if (i===1) s += yol(S,`M146 27 Q119 39 101 67 Q${119+10*kuvvet} 109 97 159 Q107 187 134 203`,'none','basic',2);
    if (i===2) s += yol(S,'M131 40q5-8 11-2l6-3 4 8 7 4-5 7 2 7-8-2-4 7-7-7-8 1 2-8-5-5Z','crit-soft','crit',2+kuvvet*2);
    if (i===3) {
      for (const [x,y] of [ [144,67],[203,64],[143,154],[223,125],[207,174] ]) {
        s += `<g transform="translate(${x} ${y})">`+yol(S,'M-11 -9q7 8 9 8m5 3q4 5 10 7','none','crit',2)
          +yol(S,'M-2 -4l-2 4 3 1 -2 4','none','warn',2+kuvvet)+'</g>';
      }
    }
    const ad = ['Subdural · blood spreading over the surface','Epidural · limited collection of blood','Focus of bleeding within the parenchyma','Scattered axonal disruptions'][i];
    return s + S.t(180,254,ad,{a:'middle',c:'b'});
  }
  VIZ.rs01b_lezyon = el => secimliSahne(el,'lezyon','Location of primary injury on the section',267,beyinKesiti);

  VIZ.rs01b_perfuzyon = el => SEKIL.grafik(el,{
    baslik:'Mean arterial pressure and cerebral perfusion pressure',
    vb:[540,280], vbDar:[360,275],
    x:{min:60,max:90,ad:'MAP (mmHg)',adimlar:[60,70,80,90]},
    y:{min:30,max:80,ad:'CPP (mmHg)',adimlar:[30,40,50,60,70,80]},
    param:[{id:'ikb', ad:'ICP', min:20,max:25,adim:1,deger:20,birim:'mmHg'}],
    secenek:{id:'oab',ad:'Example MAP',liste:[{d:'90',ad:'90 mmHg'},{d:'60',ad:'60 mmHg'}]},
    egriler:[{f:(oab,p)=>oab-p.ikb,renk:'basic'}],
    ek:(S,p,X,Y)=>S.t(X(61),Y(75),'CPP = MAP − ICP',{c:'b',renk:'basic'}),
    noktalar:p=>[{x:+p.oab,y:+p.oab-p.ikb,renk:'clin'}],
    okuma:p=>`At the selected point MAP is ${p.oab} mmHg and ICP is ${p.ikb} mmHg. The calculated CPP is ${p.oab} − ${p.ikb} = ${p.oab-p.ikb} mmHg. [[K7 s. 1551]]`
  });

  function damar(S,t,i) {
    if (i===3) {
      const pts = [];
      for (let x=18; x<=340; x+=1) {
        const faz = (x + t*15) % 120;
        const zarf = faz < 44 ? Math.sin(faz*Math.PI/44)**.7 : .018;
        pts.push([x,111 + zarf*(29*Math.sin(faz*.82)+15*Math.sin(faz*1.8)+9*Math.cos(faz*.37))]);
      }
      return S.t(18,34,'Pentobarbital · EEG',{c:'b'}) +
        yol(S,'M18 70H342 M18 111H342 M18 152H342','none','line',1) +
        S.cizgi(pts,{renk:'clin',w:2.3}) + S.t(180,193,'Suppression between clusters of activity',{a:'middle'});
    }
    const r = [11,34,24][i];
    let s = S.t(180,28,['Vasoconstriction','Vasodilatation','Osmotic water shift'][i],{a:'middle',c:'b'});
    // Longitudinal kesit: düz kaslı duvar, endotel sınırı ve eritrositler.
    for (const yon of [-1,1]) {
      const kenar = 111+yon*26, merkez = 111+yon*r;
      s += yol(S,`M16 ${kenar} C80 ${kenar} 95 ${merkez} 149 ${merkez} H211 C260 ${merkez} 286 ${kenar} 344 ${kenar} l0 ${yon*9} C280 ${kenar+yon*9} 260 ${merkez+yon*9} 211 ${merkez+yon*9} H149 C95 ${merkez+yon*9} 80 ${kenar+yon*9} 16 ${kenar+yon*9}Z`,'clin-soft','clin');
      for (let x=138; x<=222; x+=14) s += yol(S,`M${x} ${merkez+yon*3}l5 ${yon*3}`,'none','clin',1);
    }
    const n = [4,9,6][i], hiz=[18,38,28][i];
    for(let k=0;k<n;k++) {
      const x=24+(k*318/n+t*hiz)%318, y=111+Math.sin(k*4)*r*.36;
      s += `<g transform="translate(${x} ${y}) rotate(-12)">`+
        yol(S,'M-8 0C-8-5 8-5 8 0S-8 5-8 0Z','crit-soft','crit',1.5)+
        yol(S,'M-3 0q3 2 6 0','none','crit',1)+'</g>';
    }
    if(i===2) {
      for(const x of [80,160,240]) {
        for(const yan of [-1,1]) {
          const pts=[ [x,111+yan*67],[x+12,111+yan*16] ];
          s += S.ok(pts,{renk:'basic',w:1.6}) + S.akis(pts,t,{renk:'basic',n:1,r:3,hiz:.45});
        }
      }
    }
    return s + S.t(180,196,['Blood flow ↓   ·   ICP ↓','Blood flow ↑   ·   ICP ↑','Water from brain tissue into the vessel'][i],{a:'middle',c:'b'});
  }
  VIZ.rs01b_tedavi = el => secimliSahne(el,'tedavi','Mechanisms of ICP treatment',210,damar);

  function omurga(S,t,i) {
    let s = '', y=12;
    const konum = [];
    for(let k=0;k<24;k++) {
      const servikal = k<7, lomber = k>=19;
      const h = servikal ? 6.7 : lomber ? 11 : 8.2;
      const w = servikal ? 14 : lomber ? 25 : 19;
      const x = 121+9*Math.sin(k*.37-2);
      const alan = i===0 ? k<=7 : i===1 ? true : i===2 ? k>=17 : k>=7;
      const renk = alan ? 'basic' : 'muted';
      konum.push([x,y]);
      s += `<g transform="translate(${x} ${y})">`+
        yol(S,`M0 0 Q${w/2} 2 ${w} 0 L${w+1} ${h-1} Q${w/2} ${h-2} 0 ${h}Z`,alan?'basic-soft':'paper',renk,1.15)+
        yol(S,`M${w} 2 q6 -4 9 -1 l12 6 -12 -2 q-5 -4 -9 0Z`,alan?'basic-soft':'paper',renk,1)+
        yol(S,`M1 ${h+1}q${w/2} -1 ${w-2} -1`,'none','line',1)+'</g>';
      y+=h+2.3;
    }
    const aralik = (ilk,son,ad) => {
      const ust=konum[ilk][1], alt=konum[son][1]+5;
      return yol(S,`M102 ${ust}h-7V${alt}h7`,'none','basic')+
        S.t(86,(ust+alt)/2+5,ad,{a:'end',c:'b'});
    };
    s+=aralik(0,6,'Cervical')+aralik(7,18,'Thoracic')+aralik(19,23,'Lumbar');
    if(i!==2) {
      const ilk=i===3 ? 7 : 0, son=i===0 ? 7 : 23;
      const iz=konum.slice(ilk,son+1).map(([x,y])=>[x-5,y+3]);
      s+=S.akis(iz,t,{renk:'basic',n:1,hiz:.22,r:3});
    }
    const aranan = [7,12,17,19][i], [,ust] = konum[aranan];
    if(i===2 || i===1) {
      const [x,y0]=konum[aranan];
      s+=yol(S,`M${x+4} ${y0}l5 3 -3 2 6 3`,'none','crit',2.4);
    }
    const hedef = [180,194,194,190][i];
    s+=yol(S,`M${konum[aranan][0]+45} ${ust+4}H${hedef}`,'none','clin');
    if(i===2) {
      const pad = konum[23][1]-ust;
      const pts=[ [hedef,ust+9],[hedef,ust+pad] ];
      s+=S.ok(pts,{renk:'clin'})+S.akis(pts,t,{n:2,renk:'clin',r:3});
    }
    const etiket=[['Upper edge of T1','should be visible on the film'],['If there is one fracture,','screen the other levels','Second fracture 10–15%'],['T11–L3 region','Second fracture','caudally: 40% probability'],['Bilateral calcaneal fractures','The thoracolumbar spine','should be assessed']][i];
    return s + S.t(hedef+6,Math.min(ust+6,215),etiket,{c:'b',lh:18});
  }
  VIZ.rs01b_ikinci = el => secimliSahne(el,'ikinci','Area to examine along the spine',268,omurga);

  VIZ.rs01b_kord = el => SEKIL.sahne(el,{
    baslik:'Perfusion in incomplete spinal cord injury',vb:[425,232],vbDar:[360,232],hareket:true,
    secenek:{id:'basinc',ad:'Circulation',liste:[{ad:'Perfusion maintained',d:'koru'},{ad:'Hypotension persists',d:'dusuk'}]},
    ciz(S,t,p) {
      const dusuk=p.basinc==='dusuk';
      const ilerleme=dusuk ? Math.min(1,t/3) : 0;
      let s = yol(S,'M180 31C156 24 112 31 94 54C69 84 74 126 105 146C126 161 151 166 173 159L180 138L186 159C216 167 247 155 264 138C287 113 283 77 265 55C245 31 207 24 180 31Z','basic-soft','basic',2.6);
      s+=yol(S,'M180 32v45m0 67v-14','none','basic',1.3);
      const gri='M179 94C161 92 148 57 126 46C134 67 149 82 145 96C139 105 117 111 120 126C122 140 147 138 159 124Q168 114 180 115';
      s+=yol(S,gri+'L180 94Z','clin-soft','clin',1.6)+
        `<g transform="translate(360 0) scale(-1 1)">`+yol(S,gri+'L180 94Z','clin-soft','clin',1.6)+'</g>';
      s+=`<g transform="translate(118 114) scale(${1+ilerleme*.8})">`+
        yol(S,'M-14 -3q-2-13 8-13t16-2q9 4 5 12t4 12q-5 9-14 6t-13-2q-8-2-6-13Z','warn-soft','warn',2)+'</g>';
      const giris=[ [181,184],[181,159],[182,142],[180,124] ];
      s+=S.cizgi(giris,{renk:'clin',w:6})+S.cizgi(giris,{renk:'clin-soft',w:3});
      for (const yan of [-1,1]) {
        const dal=[ [180,127],[180+yan*14,116],[180+yan*29,111],[180+yan*42,112] ];
        s+=S.cizgi(dal,{renk:'clin',w:3})+S.akis(dal,t,{renk:'crit',n:dusuk?1:3,r:2.3,hiz:dusuk?.14:.48});
      }
      s+=S.akis(giris,t,{renk:'crit',n:dusuk?1:3,r:2.6,hiz:dusuk?.14:.48});
      s+=S.t(180,211,dusuk?'Risk of extension with hypoperfusion':'Ischaemic area · incomplete lesion',{a:'middle',c:'b'});
      return `<g transform="translate(${(S.w-360)/2} 0)">${s}</g>`;
    },
    metin:p=>p.basinc==='dusuk'?'Hypotension can extend the ischaemic area in a partially injured spinal cord. The yellow area schematically shows the tissue at risk. [[K7 s. 1554–1555]]':'In an incomplete lesion, the aim of maintaining perfusion is to prevent the existing neurological deficit from worsening. [[K7 s. 1554]]'
  });
})();
