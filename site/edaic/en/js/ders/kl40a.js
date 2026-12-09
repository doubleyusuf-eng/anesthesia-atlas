(function () {
  'use strict';
  const VIZ = window.VIZ;
  const secim = (ad, adlar) => ({ id: 'durum', ad, liste: adlar.map((ad, i) => ({ ad, d: String(i) })) });
  const yol = (S, d, dolgu, kenar, w = 2) =>
    `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(kenar)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const etiket = (S, x, y, ad) => S.t(x, y, ad, { a: 'middle', c: 'b' });
  const sahne = { vb: [460, 242], vbDar: [360, 242], hareket: true };
  const ortala = (S, svg) => `<g transform="translate(${(S.w - 360) / 2} 0)">${svg}</g>`;

  VIZ.kl40a_yaklasim = (el) => SEKIL.cizim(el, {
    baslik: 'Choosing the vessel for cordocentesis', giris: 'In this cross-section of the cord near its placental insertion, identify the vessel reached by the needle. [[K8 C2 s. 485]]',
    gorunumler: [{ ad: 'Cord section', resim: '../img/klinik/40a-kord.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 734, y: 218, ad: 'Umbilical vein', metin: 'This lumen is the target for blood sampling and red cell transfusion. [[K8 C2 s. 485]]' },
        { x: 632, y: 283, ad: 'Needle tip', metin: 'During infusion, Doppler helps to assess whether the tip stays within the vessel. [[K8 C2 s. 485]]' },
        { x: 516, y: 479, ad: 'Umbilical artery', metin: 'Arterial puncture can cause prolonged bleeding and fetal bradycardia through spasm. [[K8 C2 s. 485]]' },
        { x: 798, y: 470, ad: 'Second umbilical artery', metin: 'In the cord section, the two arteries lie next to the same vein. [[K8 C2 s. 485]]' }
      ] }]
  });

  VIZ.kl40a_figsit = (el) => SEKIL.sahne(el, {
    ...sahne, baslik: 'From the apex to the aortic annulus', secenek: secim('Balloon', ['Deflated', 'Balloon dilatation']),
    ciz(S, t, p) {
      const acik = p.durum === '1';
      const genislik = acik ? 3 + 6 * (1 - Math.cos(t * 2)) / 2 : 2.8;
      const kapak = acik ? genislik : 2;
      let s = yol(S, 'M92 213 C66 175 71 116 114 85 Q143 64 167 84 L206 59 L238 23 Q255 8 274 24 L286 39 Q267 35 257 52 L228 88 C227 157 189 201 99 224 Z', 'clin-soft', 'clin');
      s += yol(S, 'M103 200 C100 151 114 103 149 102 Q173 111 192 89 L231 56 L246 69 L212 108 C202 146 163 172 103 200Z', 'paper', 'clin');
      s += yol(S, `M208 72 Q214 74 ${219-kapak} ${79-kapak} M235 92 Q228 83 ${222+kapak} ${81+kapak}`, 'none', 'clin', 5);
      s += yol(S, 'M52 240 L179 121', 'none', 'muted', 6) + yol(S, 'M52 240 L179 121', 'none', 'paper', 2);
      s += yol(S, 'M76 217 L238 63 Q256 37 268 39', 'none', 'ink');
      s += `<ellipse cx="221" cy="80" rx="27" ry="${genislik}" transform="rotate(-44 221 80)" stroke="${S.renk('accent')}" fill="${S.renk('accent-soft')}"/>`;
      s += etiket(S, 74, 55, 'Left ventricle') + S.cizgi([ [81,62],[125,111] ], {renk:'muted',w:1});
      s += etiket(S, 293, 134, 'Balloon') + S.cizgi([ [290,119],[242,84] ], {renk:'muted',w:1});
      s += etiket(S, 242, 206, 'Apex') + S.cizgi([ [213,201],[106,207] ], {renk:'muted',w:1});
      return ortala(S,s);
    },
    metin: p => p.durum === '0' ? 'The guidewire crosses the narrow valve. The axis of the cannula, extending from the apex along the outflow tract, directs the balloon to the annulus. [[K8 C2 s. 486]]' : 'The balloon inflated at the annulus widens the valve orifice. During the procedure, the balloon is inflated and deflated several times. [[K8 C2 s. 486]]'
  });

  VIZ.kl40a_luto = (el) => SEKIL.cizim(el, {
    baslik: 'Radiofrequency electrode for TRAP', giris: 'Follow the long axis of the device and find the part that delivers energy for ablation. [[K8 C2 s. 488]]',
    gorunumler: [{ad:'Electrode',resim:'../img/klinik/40a-rfa.webp',en:1024,boy:683,noktalar:[
      {x:953,y:98,ad:'Deployed electrode tips',metin:'In the acardiac twin, the tissue at the base of the cord is targeted. Echogenicity may increase on ultrasound in the area where energy is delivered. [[K8 C2 s. 488]]'},
      {x:517,y:350,ad:'Percutaneous electrode shaft',metin:'The electrode is advanced under ultrasound guidance. The measure of success is cessation of flow to the acardiac twin. [[K8 C2 s. 488]]'}
    ]}]
  });

  VIZ.kl40a_ttts = (el) => SEKIL.sahne(el, {
    ...sahne, baslik:'Venous return from the cotyledon', secenek: secim('Vascular connection',['Paired','Interfetal AV','After laser']),
    ciz(S,t,p) {
      const normal = p.durum === '0', kapali = p.durum === '2';
      let s = yol(S,'M12 115 Q76 82 159 96 T348 106 Q350 172 318 179 Q300 188 277 178 Q233 211 193 184 Q151 210 114 184 Q42 206 12 154Z','clin-soft','clin');
      const giris = [ [52,63],[66,89],[110,107],[142,126],[154,153] ];
      const cikis = normal ? [ [198,152],[177,119],[133,96],[88,79],[79,61] ] : [ [198,152],[216,121],[251,103],[290,90],[307,61] ];
      for (const [hat,renk] of [ [giris,'basic'],[cikis,'clin'] ]) {
        s += S.cizgi(hat,{renk,w:10}) + S.cizgi(hat,{renk:renk+'-soft',w:6});
        if (!kapali) s += S.akis(hat,t,{renk,n:3,r:2.7});
      }
      for(let i=0;i<4;i++) s += yol(S,`M154 153 Q${157+i*6} ${119+i*15} 177 ${145+i*6} T198 152`,'none','accent',2);
      if(kapali) s += yol(S,'M108 96l-8 19 M118 101l-8 19','none','warn',4);
      s += etiket(S,65,43,'Twin A') + etiket(S,299,43,'Twin B') + etiket(S,180,224,'Placental cotyledon');
      return ortala(S,s);
    },
    metin:p=>['The arterial inflow and venous return belong to the same twin. Blood returns after gas and nutrient exchange in the cotyledon. [[K8 C2 s. 489]]','Blood from the donor\'s artery passes through the cotyledon into the recipient\'s vein. If this one-way transfer is not balanced sufficiently, TTTS can develop. [[K8 C2 s. 489]]','Laser closes the shared vessel. Transfer between the twins through this route stops. Selective treatment aims to preserve blood flow through normal cotyledons. [[K8 C2 s. 490]]'][p.durum]
  });

  VIZ.kl40a_feto = (el) => SEKIL.sahne(el, {
    ...sahne, baslik:'Outflow of fetal lung fluid',secenek:secim('Trachea',['Open','Balloon in place','Balloon removed']),
    ciz(S,t,p) {
      const kapali = p.durum === '1', genis = p.durum !== '0';
      let s = '';
      for(const taraf of [1,-1]) {
        s += `<g transform="translate(180 0) scale(${taraf * (genis ? 1.06 : 0.83)} 1)">`;
        s += yol(S,'M-20 93 C-36 67 -76 99 -91 136 Q-111 182 -105 200 Q-87 210 -59 193 Q-29 182 -17 165 Q-10 147 -18 128Z','basic-soft','basic');
        for(const d of ['M0 100Q-18 119 -53 143L-73 173','M-38 135Q-67 134 -77 148','M-54 143L-48 168','M-25 125Q-35 112 -47 107']) s += yol(S,d,'none','basic',4);
        s += '</g>';
      }
      s += yol(S,'M172 26L172 93L145 120L153 129L180 104L207 129L215 120L188 93L188 26','paper','basic');
      for(let y=30;y<92;y+=9) s += yol(S,`M173 ${y} Q180 ${y+2} 187 ${y}`,'none','line',2);
      for(const x of [150,210]) s += S.akis([ [x,124],[180,98],[180,kapali?75:22] ],t,{renk:'basic',n:4,r:2.5});
      if(kapali) s += `<ellipse cx="180" cy="64" rx="8.5" ry="15" fill="${S.renk('warn-soft')}" stroke="${S.renk('warn')}" stroke-width="2"/>`;
      s += etiket(S,272,63,kapali?'Balloon':'Fluid outflow')+S.cizgi([ [232,67],[191,64] ],{renk:'muted',w:1});
      return ortala(S,s);
    },metin:p=>['The fluid secreted by the fetal lungs passes through the trachea into the amniotic cavity. [[K8 C2 s. 492]]','When the balloon blocks the outlet, the fluid remains in the lung. The increased hydrostatic pressure promotes expansion of the hypoplastic lung. [[K8 C2 s. 492]]','Removing the balloon before birth restores fluid outflow. Type II pneumocyte function and surfactant production may improve. [[K8 C2 s. 492–493]]'][p.durum]
  });

  VIZ.kl40a_mmc = (el) => SEKIL.sahne(el, {
    ...sahne,baslik:'Covering exposed neural tissue',secenek:secim('Defect',['Open','Covered']),
    ciz(S,t,p) {
      const ortulu = p.durum === '1';
      let s = yol(S,'M12 82 Q65 69 113 79L140 95 Q180 117 221 94L246 77Q300 68 348 81 L348 194Q180 230 12 194Z','clin-soft','clin');
      s += yol(S,'M118 160Q115 130 99 117L104 105Q134 111 143 140Q179 160 217 139Q226 112 255 103L261 115Q239 129 238 161Q219 187 180 187Q138 187 118 160Z','warn-soft','warn',3);
      s += yol(S,'M136 101 Q148 87 165 98 Q179 106 194 97 Q211 87 224 101Q213 120 180 120Q149 120 136 101Z','accent-soft','accent',3);
      if(ortulu) s += yol(S,'M112 80Q145 67 181 74T248 77L245 86Q213 90 179 84T113 88Z','clin-soft','clin',3);
      for(const x of [152,180,208]) s += S.akis([ [x,38],[x-4,53],[x,ortulu?66:91] ],t,{renk:'basic',n:2});
      s += etiket(S,180,26,'Amniotic fluid')+etiket(S,180,235,'Vertebral section');
      s += S.t(14,54,ortulu?'Cover':'Neural tissue',{c:'k'}) + S.cizgi([ [79,51],[ortulu?135:150,ortulu?76:102] ],{renk:'muted',w:1});
      return ortala(S,s);
    },metin:p=>p.durum==='0'?'A defect in the posterior bone and covering tissues leaves the meninges and spinal cord exposed. Contact with fluid and mechanical trauma are possible causes of secondary damage. [[K8 C2 s. 493]]':'Prenatal closure separates the neural tissue from the amniotic environment. The aim is to limit further damage to neural tissue already affected by the developmental defect. [[K8 C2 s. 493–494]]'
  });
})();
