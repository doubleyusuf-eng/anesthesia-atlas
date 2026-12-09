(function () {
  'use strict';
  const VIZ = window.VIZ;
  const mid = { a: 'middle', c: 'b' };
  const path = (S, d, fill, stroke, width = 2) =>
    `<path d="${d}" fill="${S.renk(fill)}" stroke="${S.renk(stroke)}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
  function tube(S, d, color, width) {
    return path(S, d, 'none', color, width) + path(S, d, 'none', color + '-soft', width - 4);
  }

  VIZ.kl04c_induksiyon = (el) => SEKIL.adim(el, {
    baslik: 'Haemodynamic response after a stimulus', vb: [560, 336], vbDar: [360, 336], oto: false,
    ortak(S, i) {
      const x = S.w / 2, left = x - (S.dar ? 96 : 145), right = 2 * x - left;
      const decision = (cx, y, label, active) => path(S,
        `M${cx} ${y-33} l84 33 -84 33 -84 -33 Z`, active ? 'accent-soft' : 'paper', active ? 'accent' : 'muted')
        + S.t(cx, y-3, label, { ...mid, c:'k b', lh:15 });
      const edge = (points, selected) => S.ok(points, { renk: selected ? 'accent' : 'muted', w: selected ? 3 : 1.5 });
      const action = (cx,y,words,selected) => S.kutu(cx-76,y,152,43,{ yazi:words, yc:'k b', renk:selected?'accent':'line', dolgu:selected?'accent-soft':'paper' });
      return decision(x,42,['Did BP or HR','rise suddenly?'],true)
        + edge([ [x-84,42],[left,42],[left,102] ], i===0)
        + edge([ [x+84,42],[right,42],[right,125] ], i!==0)
        + S.t(left+5,88,'Yes') + S.t(right-5,88,'No',{a:'end'})
        + action(left,104,['Give extra anaesthetic,','reassess'],i===0)
        + decision(right,160,['BP fall','>%20 mi?'],i!==0)
        + edge([ [right,193],[right,254] ],i===1)
        + edge([ [right-84,160],[left,160],[left,254] ],i===2)
        + S.t(right-5,235,'Yes',{a:'end'}) + S.t(left+5,235,'No')
        + action(right,257,['Usually','give a vasopressor'],i===1)
        + action(left,257,['Assess the next','stimulus'],i===2);
    },
    adimlar: [
      {ad:'Sudden rise', metin:'A sudden rise in heart rate (HR) or blood pressure (BP) suggests light anaesthesia. Extra anaesthetic may be needed before the next stimulus. [[K7 s. 841]]'},
      {ad:'Marked fall', metin:'A vasopressor is usually needed when blood pressure falls by more than 20%. [[K7 s. 841]]'},
      {ad:'Other response', metin:'Values that stay stable without a sudden rise, or that show a smaller fall, suggest the patient may be ready for the next stimulus. [[K7 s. 841]]'}
    ]
  });
  /* ---------- 2) Heparin doz-yanıt eğrisi (Şekil 22-14) ---------- */
  // Şekil 22–14'ün işaretleri eksenlerden yaklaşık okunmuştur.
  const bazalACT = 110, ilkACT = 410, ilkDoz = 3;
  const doz = act => ilkDoz * (act - bazalACT) / (ilkACT - bazalACT);
  const okunanACT = p => p.mod === 'kalan' ? p.act : p.hedef;
  VIZ.kl04c_heparin = (el) => SEKIL.grafik(el, {
    baslik: 'Heparin dose–ACT line and reading the vertical axis',
    vb: [620, 320], vbDar: [380, 350],
    x: {min:0, max:500, ad:'ACT (s)', adimlar:[0,100,200,300,400,500]},
    y: {min:0, max:4, ad:'Total heparin (mg/kg)', adimlar:[0,1,2,3,4]},
    secenek:{id:'mod',ad:'Reading',liste:[{d:'kalan',ad:'Remaining effect'},{d:'ek',ad:'Additional dose'}]},
    param:[{id:'act',ad:'Last measured ACT',min:110,max:410,adim:10,deger:350,birim:'sn'},
      {id:'hedef',ad:'Target ACT',min:420,max:480,adim:10,deger:480,birim:'sn'}],
    egriler:[{f:x=>x>=bazalACT ? doz(x) : NaN, renk:'basic'}],
    ek:(S,p,X,Y)=>{
      const c=okunanACT(p), d=doz(c);
      let s=S.cizgi([ [X(c),Y(0)],[X(c),Y(d)],[X(0),Y(d)] ],{renk:'clin',kesik:true});
      if(p.mod==='ek') {
        s+=S.cizgi([ [X(ilkACT),Y(ilkDoz)],[X(c),Y(ilkDoz)] ],{renk:'muted',kesik:true})
          + S.ok([ [X(c),Y(ilkDoz)],[X(c),Y(d)] ],{renk:'clin',cift:true});
      }
      return s+S.t(X(c)+7,Y(d)+19,'C',{c:'b',renk:'clin'});
    },
    noktalar:p=>[{x:bazalACT,y:0,ad:'A'},{x:ilkACT,y:ilkDoz,ad:'B'},{x:okunanACT(p),y:doz(okunanACT(p)),renk:'clin'}],
    okuma:p=>{
      const c=okunanACT(p), mg=value=>value.toFixed(1);
      return p.mod==='kalan'
        ? `A shows the baseline ACT and B the measurement after the first dose. If the last ACT is ${c} s, reading to the left from C estimates the remaining heparin effect at about <b>${mg(doz(c))} mg/kg</b>. [[K7 s. 850–851]]`
        : `For a target ACT of ${c} s, the total dose on the line is about ${mg(doz(c))} mg/kg. The vertical difference between C and B corresponds to an additional dose of <b>${mg(doz(c)-ilkDoz)} mg/kg</b>. [[K7 s. 851]]`;
    }
  });

  /* ---------- 3) KPB kanülasyon resmi (SEKIL.cizim) ---------- */
  VIZ.kl04c_kanulasyon = (el) => SEKIL.cizim(el, {
    baslik: 'CPB cannulation sites and circuit connections',
    giris: 'Schematic drawing. Tap the numbered points to examine the placement of the cannulae, clamps and CPB circuit components. [[K7 s. 847–852]]',
    gorunumler: [{
      ad: 'Heart and CPB circuit',
      resim: '../img/klinik/04c-kpb-devre.webp',
      en: 1024, boy: 765,
      noktalar: [
        { x: 343, y: 260, ad: 'Arterial inflow cannula (ascending aorta)', metin: 'Usually placed first in the ascending aorta; systolic BP is lowered to 90–100 mmHg, no air bubbles must remain, and the jet may cause dissection or direct blood preferentially into the innominate artery. [[K7 s. 847]]' },
        { x: 282, y: 294, ad: 'Aortic cross-clamp', metin: 'Placed on the ascending aorta proximal to the arterial inflow cannula; in severe aortic regurgitation urgent aortic cross-clamping and cardioplegia may be needed. [[K7 s. 848]][[K7 s. 852]]' },
        { x: 277, y: 332, ad: 'Antegrade cardioplegia catheter', metin: 'Delivers cardioplegia to the coronary circulation from the aortic root proximal to the aortic cross-clamp. [[K7 s. 852]]' },
        { x: 268, y: 456, ad: 'Two-stage venous cannula (RA + IVC)', metin: 'Inserted through the right atrial appendage; one opening lies in the right atrium and the other end in the inferior vena cava (usually sufficient for CABG and aortic valve surgery). [[K7 s. 847–848]]' },
        { x: 205, y: 460, ad: 'Retrograde cardioplegia catheter', metin: 'Advanced from the right atrium into the coronary sinus to deliver retrograde cardioplegia to the myocardium. [[K7 s. 852]]' },
        { x: 912, y: 650, ad: 'Venous reservoir', metin: 'When CPB is started the level should rise and flow should be increased; if the level falls, check the cannula position, clamp, kinking or air lock. [[K7 s. 848]]' },
        { x: 912, y: 474, ad: 'Main pump', metin: 'In adults flow is gradually increased to 2–2.5 L/min/m² (50–60 mL/kg/min); during deep hypothermia at 20°C, 1.2 L/min/m² may be sufficient. [[K7 s. 849]][[K7 s. 851]]' },
        { x: 912, y: 336, ad: 'Membrane oxygenator / heat exchanger', metin: 'During CPB 0.5–0.75% isoflurane can be given through the oxygenator; during rewarming the inflow blood must not be more than 2°C warmer than the core. [[K7 s. 854]]' },
        { x: 925, y: 188, ad: 'Arterial line filter', metin: 'Inflow line pressure should stay <300 mmHg; >300 mmHg may indicate a clogged filter, line obstruction or aortic dissection. [[K7 s. 850]]' }
      ]
    }]
  });


  VIZ.kl04c_baslatma = (el) => SEKIL.sahne(el, {
    baslik: 'Venous drainage and reservoir balance', vb:[540,256], vbDar:[360,256], hareket:true,
    secenek:{id:'donus',ad:'Venous return',liste:[{d:'acik',ad:'Free'},{d:'dar',ad:'Restricted'}]},
    ciz(S,t,p) {
      const open = p.donus==='acik', x=S.w/2-30, pump=S.w-60;
      const phase = Math.min(t/5,1);
      const level = 137 + (open ? -36 : 35)*phase;
      const inlet = `M18 83 H${x-45} Q${x-27} 83 ${x-27} 100 V119`;
      const out = `M${x} 195 V210 Q${x} 220 ${x+12} 220 H${pump-27} Q${pump-14} 220 ${pump-14} 203 V165`;
      let s=tube(S,inlet,'basic',14)+tube(S,out,'clin',14)
        +tube(S,`M${pump+18} 152 H${S.w-10}`,'clin',14);
      s+=path(S,`M${x-42} 66 h84 v93 q0 14 -17 21 l-20 14 h-10 l-20 -14 q-17 -7 -17 -21 Z`,'paper','basic',3);
      // Alt koni boşalsa bile çizilen serbest yüzey gövde sınırları içinde kalır.
      const z=Math.min(level,156);
      s+=path(S,`M${x-39} ${z} q20 -3 39 0 t39 0 V158 q0 12 -16 19 l-20 14 h-6 l-20 -14 q-16 -7 -16 -19 Z`,'clin-soft','clin');
      s+=tube(S,`M${x-44} 83 h11 q9 0 9 10 v9`,'basic',9)
        +S.akis([ [x-24,104],[x-24,z] ],t,{renk:'basic',r:2,n:open?3:1,hiz:open?.4:.1});
      for(let k=0;k<4;k++) s+=path(S,`M${x+28} ${88+k*17} h10`,'none','basic',1);
      s+=S.akis([ [18,83],[x-48,83] ],t,{renk:'basic',n:open?5:2,hiz:open?.35:.09,r:3})
        +S.akis([ [x+10,220],[pump-28,220] ],t,{renk:'clin',n:4,hiz:.3,r:3});
      if(!open) s+=path(S,`M${x-69} 68 l8 11 7 -11 M${x-69} 97 l8 -11 7 11`,'none','warn',4);
      s+=S.daire(pump,158,31,{renk:'clin',dolgu:'paper',w:3})
        +path(S,`M${pump-16} 177 a24 24 0 1 1 38 -24`,'none','clin',5)
        +`<g transform="rotate(${t*75} ${pump} 158)">`
        +path(S,`M${pump-14} 158 h28`,'none','muted',9)
        +S.daire(pump-14,158,7,{renk:'clin'})+S.daire(pump+14,158,7,{renk:'clin'})+'</g>';
      return s+S.t(15,54,'Venous line',{c:'b'})+S.t(x,42,'Reservoir',mid)
        +S.t(pump,103,'Pump',mid)+S.t(x,248,open?'Level rises ↑':'Level falls ↓',mid);
    },
    metin:p=>p.donus==='acik'?'Once arterial inflow is confirmed and the venous clamp is opened, the reservoir fills. With adequate return, pump flow is increased gradually. [[K7 s. 848]]':'If venous return cannot keep up with pump output, the level falls. The pump is slowed and the cannula position, clamp, kinking and air lock are checked. [[K7 s. 848]]'
  });

  VIZ.kl04c_gaz = (el) => SEKIL.sahne(el, {
    baslik:'Blood gases and cerebral blood flow at the patient\'s temperature', vb:[540,220], vbDar:[360,220], hareket:true,
    secenek:{id:'mod',ad:'Temperature and method',liste:[{d:'baz',ad:'37°C'},{d:'alfa',ad:'25°C · α-stat'},{d:'ph',ad:'25°C · pH-stat'}]},
    ciz(S,t,p) {
      const cold=p.mod==='alfa', extra=p.mod==='ph', x=S.w/2, w=S.w;
      const h=cold?11:extra?23:17;
      const trunk=`M24 114 C${x-34} 114 ${x-18} 125 ${x+10} 111`;
      const upper=`M${x} 115 Q${x+31} 107 ${x+50} 82 T${w-20} 65`;
      const lower=`M${x} 115 Q${x+28} 111 ${x+58} 131 T${w-20} 150`;
      let s=tube(S,upper,'clin',h*.78)+tube(S,lower,'clin',h*.85)+tube(S,trunk,'clin',h);
      for(const y of [65,150]) {
        const pts=[ [x,115],[x+25,y===65?102:118],[x+55,y===65?78:130],[w-65,y===65?65:148],[w-21,y] ];
        s+=S.akis(pts,t,{n:cold?3:extra?8:5,r:2.8,renk:'clin',hiz:cold?.13:extra?.33:.2});
      }
      s+=S.akis([ [24,114],[x-45,117],[x,115] ],t,{n:cold?3:extra?7:4,renk:'clin',r:3,hiz:cold?.14:extra?.34:.22});
      // Liflerin içinden gaz, çevresinden kan geçer. Kılıf ve iki gaz kolektörü kesitte görünür.
      const bx=26,bw=S.dar?80:106;
      s+=tube(S,`M${bx+bw/2} 56 V80`,'basic',10)
        +path(S,`M${bx} 89 Q${bx} 77 ${bx+13} 77 H${bx+bw-13} Q${bx+bw} 77 ${bx+bw} 89 V139 Q${bx+bw} 151 ${bx+bw-14} 151 H${bx+14} Q${bx} 151 ${bx} 139 Z`,'clin-soft','clin')
        +path(S,`M${bx+3} 90 h${bw-6} M${bx+3} 137 h${bw-6}`,'none','basic');
      for(let k=1;k<=7;k++) {
        const fx=bx+k*bw/8;
        s+=tube(S,`M${fx} 91 v45`,'basic',4);
      }
      if(extra) s+=S.akis([ [bx+bw/2,57],[bx+bw/2,134] ],t,{renk:'basic',n:4,r:3,hiz:.28});
      s+=S.t(bx+bw/2,172,'Oxygenator',{a:'middle',c:'k'});
      return s+S.t(14,36,extra?'Gas + CO₂':'Gas inlet',{c:'b'})+S.t(w-16,37,'Cerebral circulation',{a:'end',c:'b'})
        +S.t(x,196,`PaCO₂ ${cold?'≈23':'40'} mmHg   ·   pH ${cold?'7,60':'7,40'}`,mid);
    },
    metin:p=>p.mod==='baz'?'In the starting example the patient temperature is 37°C, PaCO₂ 40 mmHg and pH 7.40. [[K7 s. 853]]':p.mod==='alfa'?'At 25°C, with total CO₂ content unchanged, PaCO₂ falls to about 23 mmHg. Cerebral blood flow falls in line with reduced metabolic demand and autoregulation appears preserved. [[K7 s. 852–854]]':'At 25°C, CO₂ can be added to maintain temperature-corrected targets. Cerebral blood flow exceeds the level needed to meet cerebral oxygen demand and may allow the brain to cool more evenly before arrest. [[K7 s. 853]]'
  });

  VIZ.kl04c_koruma = (el) => SEKIL.cizim(el,{
    baslik:'Assessing atheroma with epiaortic ultrasound',
    giris:'In the longitudinal view of the ascending aorta, examine the probe position and the relationship of the atheroma to the lumen. [[K7 s. 855]]',
    gorunumler:[{ad:'Longitudinal view',resim:'../img/klinik/04c-epiaortik.webp',en:1024,boy:683,noktalar:[
      {x:666,y:345,ad:'Epiaortic probe',metin:'Epiaortic echocardiography is the most sensitive and specific method for identifying patients at high risk from aortic atheroma in coronary bypass surgery. [[K7 s. 855]]'},
      {x:340,y:312,ad:'Atheromatous plaque',metin:'Reducing aortic manipulation and the number of clamp applications may lower the risk of atheromatous embolism. [[K7 s. 855]]'},
      {x:575,y:480,ad:'Ascending aortic wall',metin:'Limiting the number of graft connections on the aortic surface and using a sutureless proximal anastomosis may help reduce embolism. [[K7 s. 855]]'}
    ]}]
  });

  VIZ.kl04c_ayrilma = (el) => SEKIL.sahne(el,{
    baslik:'Pulmonary venous return during lung inflation',vb:[540,270],vbDar:[360,270],hareket:true,
    secenek:{id:'akc',ad:'Lung',liste:[{d:'once',ad:'Before inflation'},{d:'sonra',ad:'During inflation'}]},
    ciz(S,t,p) {
      const inflated=p.akc==='sonra', x=S.w/2-165;
      const lungScale=inflated?1.06:.88;
      let s=`<g transform="translate(${x} 0)">`;
      s+=`<g transform="translate(126 116) scale(${lungScale}) translate(-126 -116)">`
        +path(S,'M107 40 C93 38 61 62 43 97 C28 127 19 176 25 205 Q65 197 107 203 C124 195 129 171 118 146 Q104 128 119 113 C135 91 127 46 107 40Z','basic-soft','basic',2.8)
        +path(S,'M37 167 Q72 149 112 88','none','basic',1.4)
        +tube(S,'M139 60 Q141 88 105 107 L77 139','basic',10)
        +tube(S,'M106 107 Q103 89 92 76','basic',6)
        +tube(S,'M92 125 Q79 129 61 127','basic',6)+'</g>';
      const vessel='M64 168 Q88 155 108 146 Q139 134 157 123 Q174 112 210 113';
      s+=tube(S,vessel,'clin',inflated?11:17)+tube(S,'M77 91 Q94 119 122 137','clin',8);
      s+=path(S,'M207 78 Q227 62 246 77 Q264 90 259 111 Q257 122 252 128 C286 128 292 149 284 175 Q274 214 246 235 Q216 210 202 181 Q188 155 211 131 Q193 117 194 102 Q193 89 207 78Z','clin-soft','clin',3)
        +path(S,'M209 132 Q219 139 227 149 L229 134 M250 129 Q245 144 238 148','none','clin',3)
        +path(S,'M260 146 Q281 161 249 214 Q221 188 213 165','none','clin',2);
      s+=S.akis([ [72,164],[111,145],[155,124],[180,115],[214,113] ],t,{n:inflated?6:2,hiz:inflated?.29:.09,r:3,renk:'clin'});
      for(let i=0;i<(inflated?2:6);i++){
        const bx=i<3?212+i*11:225+(i-3)*11, by=i<3?95+(i%2)*7:161+(i%2)*9;
        s+=S.daire(bx,by+Math.sin(t+i)*2,4,{dolgu:'paper',renk:'basic'});
      }
      return s+S.t(64,24,'Lung',mid)+S.t(247,48,'Left atrium',mid)
        +S.t(152,198,['Pulmonary','vein'],{a:'middle',c:'k'})+S.t(247,259,'Left ventricle',mid)+'</g>';
    },
    metin:p=>p.akc==='once'?'When the aortic clamp is released, air may remain in the left atrium and ventricle. TEE shows the remaining air. [[K7 s. 855–856]]':'Inflating the lungs squeezes the pulmonary vessels. Blood returning to the left heart helps to expel the air. The first inflation is done while watching the surgical field, as overdistension may affect the internal mammary artery graft. [[K7 s. 856]]'
  });
})();
