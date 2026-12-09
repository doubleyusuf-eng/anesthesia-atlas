(function () {
  'use strict';
  const VIZ = window.VIZ;
  const hacim = hafta => 11.2 * hafta - 209.4;

  VIZ.kl40b_fetal = el => SEKIL.grafik(el, {
    baslik: 'Estimated fetal blood volume by gestational week',
    vb: [640, 295], vbDar: [360, 270],
    x: { min: 22, max: 40, ad: 'Gestational week', adimlar: [22, 26, 30, 34, 38, 40] },
    y: { min: 0, max: 250, ad: 'Blood volume (mL)', adimlar: [0, 50, 100, 150, 200, 250] },
    param: [{ id: 'hafta', ad: 'Gestational week', min: 22, max: 40, adim: 1, deger: 28 }],
    egriler: [{ f: hacim, renk: 'clin' }],
    dikey: p => [{ x: p.hafta }],
    noktalar: p => [{ x: p.hafta, y: hacim(p.hafta), renk: 'clin' }],
    okuma: p => p.hafta + ' weeks: estimated fetal blood volume 11.2 × ' + p.hafta + ' − 209,4 = <strong>' +
      hacim(p.hafta).toLocaleString('en-GB', {maximumFractionDigits: 1}) + ' mL</strong>. [[K8 C2 s. 499]]'
  });

  VIZ.kl40b_acik = el => SEKIL.sahne(el, {
    baslik: 'Effect of cord compression on the umbilical vein lumen and blood flow',
    vb: [640, 215], vbDar: [360, 215], hareket: true,
    secenek: { id: 'kord', ad: 'Umbilical cord', liste: [
      { d: 'serbest', ad: 'Free cord' }, { d: 'basi', ad: 'Cord compression' }
    ] },
    ciz(S, t, p) {
      const w = S.dar ? 360 : 640, daralma = p.kord === 'basi';
      const merkez = u => 106 - 13 * Math.sin(2 * Math.PI * u);
      const yaricap = u => 21 - (daralma ? 18 * Math.exp(-Math.pow((u - 0.5) / 0.13, 2)) : 0);
      const kenar = (yon, dis) => Array.from({length: 61}, (_, i) => {
        const u = i / 60;
        return [15 + (w - 30) * u, merkez(u) + yon * (yaricap(u) + dis)];
      });
      const duvar = (dis, dolgu, renk) => S.cizgi([...kenar(-1, dis), ...kenar(1, dis).reverse(), kenar(-1, dis)[0]], { dolgu, renk });
      let s = duvar(8, 'clin-soft', 'clin') + duvar(0, 'paper', 'clin');
      for (let i = 0; i < (daralma ? 5 : 9); i++) {
        const u = (t * (daralma ? 0.06 : 0.14) + i / (daralma ? 5 : 9)) % 1;
        const x = 15 + u * (w - 30), y = merkez(u) + Math.sin(i * 2) * yaricap(u) * 0.36;
        const r = Math.min(4.2, yaricap(u) * 0.45);
        s += '<ellipse cx="' + x + '" cy="' + y + '" rx="8" ry="' + r + '" fill="var(--crit)" />';
      }
      s += S.t(15, 177, 'Placenta', {c:'b'}) + S.t(w - 15, 177, 'Fetus', {a:'end', c:'b'})
        + S.ok([ [95,172], [w - 80,172] ], {renk:'clin'});
      if (daralma) s += S.ok([ [w/2,48], [w/2,90] ], {renk:'crit'})
        + S.ok([ [w/2,153], [w/2,122] ], {renk:'crit'});
      return s + S.t(w / 2, 28, daralma ? 'External compression narrows the lumen' : 'Umbilical vein · longitudinal section', {a:'middle', c:'b'});
    },
    metin: p => p.kord === 'basi' ? 'The cord may be compressed during fetal manipulation. If fetal circulation is compromised, the compression is released and the placental connection is checked. [[K8 C2 s. 500]]' :
      'Follow the blood returning from the placenta to the fetus. In open surgery, keeping the cord free helps preserve the fetoplacental circulation. [[K8 C2 s. 500, 506]]'
  });

  function exitAgaci(S, kol) {
    const w = S.dar ? 360 : 640, x = w / 2, y = 105;
    const sol = w / 4, sag = w - sol, yarim = S.dar ? 100 : 130;
    let s = S.t(x, 24, 'Tube position confirmed by capnography', {a:'middle', c:'b'})
      + S.ok([ [x,32], [x,51] ], {renk:'muted'})
      + S.cizgi([ [x,53], [x+yarim,y], [x,157], [x-yarim,y], [x,53] ], {dolgu:'basic-soft', renk:'basic'})
      + S.t(x,100,['With ventilation', 'SpO₂ > 90%?'], {a:'middle', c:'b'});
    for (const [k, bx, etiket, eylem, renk] of [
      ['evet', sol, 'Yes', ['Clamp the cord', 'Complete the delivery'], 'ok'],
      ['hayir', sag, 'No', ['With the cord unclamped', 'Start ECMO'], 'crit']
    ]) {
      const yon = k === 'evet' ? -1 : 1, dis = k === 'evet' ? 20 : w - 20;
      s += S.ok([ [x + yon * yarim,y], [dis,y], [dis,190], [bx,190], [bx,207] ], {renk, soluk: kol && kol !== k})
        + S.t(bx,180,etiket,{a:'middle', c:'b', renk})
        + S.kutu(bx - (sol - 10), 211, 2 * (sol - 10), 66, {yazi:eylem, dolgu:renk+'-soft', renk, w:kol === k ? 3 : 1.5});
    }
    return s;
  }

  VIZ.kl40b_exit = el => SEKIL.adim(el, {
    baslik:'Response to ventilation and the decision to clamp the cord during EXIT', vb:[640,290], vbDar:[360,290], oto:false,
    adimlar:[
      {ad:'Decision', ciz:S=>exitAgaci(S), metin:'Before ventilation, fetal SpO₂ may be 40–70%. Assess the tube position and the oxygenation response to ventilation together. [[K8 C2 s. 507]]'},
      {ad:'Adequate rise', ciz:S=>exitAgaci(S,'evet'), metin:'When SpO₂ rises above 90% with lung ventilation, placental support can be withdrawn. Uterine tone is restored with delivery. [[K8 C2 s. 507]]'},
      {ad:'Inadequate rise', ciz:S=>exitAgaci(S,'hayir'), metin:'If oxygenation does not rise sufficiently despite correct intubation, placental support is maintained for ECMO. Cannulation and the start of support come before clamping the cord. [[K8 C2 s. 507]]'}
    ]
  });

  const tipler = [
    {ad:'Type I', d:'M200 166 Q185 154 185 170 Q184 181 199 184 C211 195 235 212 250 195 C267 199 281 182 274 168 C283 151 262 137 247 144 Q224 137 211 157Z',
      metin:'Most of the mass is external. The presacral extension is small. This location is suitable for fetal resection.'},
    {ad:'Type II', d:'M207 165 C201 140 194 121 177 122 C157 118 150 141 158 158 Q157 176 181 181 Q201 178 217 191 C232 205 258 208 265 193 C285 187 276 161 261 154 Q236 139 215 158Z',
      metin:'A significant intrapelvic component accompanies the external mass. On the section, follow the area in front of the sacrum and the external contour together.'},
    {ad:'Type III', d:'M205 158 C194 136 193 94 181 73 C181 53 157 48 144 60 C122 60 120 86 129 99 Q121 122 140 140 C137 161 155 183 182 180 Q211 180 225 193 C247 201 258 180 243 167 Q228 155 210 161Z',
      metin:'The external component is visible, but most of the mass lies within the pelvis. Its upper limit extends towards the abdomen.'},
    {ad:'Type IV', d:'M192 156 C205 142 186 125 186 111 C182 92 159 93 151 109 Q136 117 145 137 C138 154 151 172 170 170 Q188 176 192 156Z',
      metin:'A completely presacral mass does not extend outside the body. This type is not considered suitable for fetal resection.'}
  ];
  VIZ.kl40b_skt = el => SEKIL.sahne(el, {
    baslik:'Intrapelvic and external location of the mass according to Altman types',
    vb:[540,272], vbDar:[360,263], hareket:true,
    secenek:{id:'tip',ad:'Altman type',liste:tipler.map((v,i)=>({ad:v.ad,d:String(i)}))},
    ciz(S,t,p) {
      const tip = tipler[p.tip], x = S.dar ? 0 : 90;
      let s = '<g transform="translate('+x+' 0)">';
      const yol = (d, fill, stroke, w=2) => '<path d="'+d+'" fill="'+S.renk(fill)+'" stroke="'+S.renk(stroke)+'" stroke-width="'+w+'" stroke-linejoin="round"/>';
      s += yol('M87 35 Q91 72 79 102 Q69 129 79 163 Q83 190 110 201 L122 229 L176 229 Q176 204 199 196 Q224 189 227 171 Q240 145 232 112 Q223 76 232 35','clin-soft','clin');
      s += yol('M107 128 Q96 116 88 134 Q83 155 99 159 Q111 158 114 144Z','basic-soft','basic');
      s += yol(tip.d,'accent-soft','accent',2.7);
      // Sagittal sakrum ve koksiks, ön konkavite sola bakar.
      const kemikler = [ [206,38,0], [209,58,-3], [212,78,-7], [214,97,-13], [212,115,-20], [208,131,-29], [201,145,-39] ];
      for (const [cx,cy,a] of kemikler) {
        s += '<g transform="translate('+cx+' '+cy+') rotate('+a+')">'+
          yol('M-10 0 Q0 -4 11 0 L12 11 Q4 16 -8 13Z','paper','muted')+'</g>';
      }
      s += yol('M198 154 Q198 164 187 169 L191 158Z','paper','muted');
      const damar = [ [167,117], [170,132], [180,148], [190,157] ];
      s += S.cizgi(damar,{renk:'clin',w:3}) + S.akis(damar,t,{renk:'crit',n:2,r:2.5,hiz:0.28});
      s += S.t(78,23,'Ant.',{c:'k m'}) + S.t(231,23,'Post.',{c:'k m'});
      s += S.t(251,84,'Sacrum',{c:'k'}) + S.cizgi([ [248,88], [222,89] ],{renk:'muted',w:1});
      s += S.t(180,251,tip.ad+' · sacrococcygeal mass',{a:'middle',c:'b',renk:'accent'});
      return s + '</g>';
    },
    metin:p=>tipler[p.tip].metin+' [[K8 C2 s. 495]]'
  });

  VIZ.kl40b_cpam = el => SEKIL.cizim(el, {
    baslik:'Section of a thoracoamniotic shunt', giris:'Find the inner end of the shunt, the wall it crosses and its outer end. [[K8 C2 s. 497]]',
    gorunumler:[{ad:'Section',resim:'../img/klinik/40b-sant.webp',en:1024,boy:683,noktalar:[
      {x:212,y:365,ad:'Macrocyst',metin:'Draining a dominant fluid-filled cyst can relieve pressure on the lung and mediastinum. [[K8 C2 s. 496–497]]'},
      {x:265,y:402,ad:'Inner end of the shunt',metin:'The inner end lies in the cavity to be drained. Separate cysts may not drain through the same shunt. [[K8 C2 s. 497]]'},
      {x:556,y:349,ad:'Catheter crossing the chest wall',metin:'The catheter creates an uninterrupted pathway between the cyst and the amniotic cavity. Displacement can obstruct drainage. [[K8 C2 s. 497]]'},
      {x:908,y:375,ad:'End in the amniotic cavity',metin:'Fluid draining from the outer end enters the amniotic cavity. The shunt may allow definitive resection to be postponed until after birth. [[K8 C2 s. 497]]'}
    ]}]
  });

  VIZ.kl40b_donanim = el => SEKIL.cizim(el, {
    baslik:'EXIT airway equipment',giris:'Select three instruments from the sterile airway set and examine their functions. [[K8 C2 s. 506–507]]',
    gorunumler:[{ad:'Top view',resim:'../img/klinik/40b-exit.webp',en:1024,boy:683,noktalar:[
      {x:203,y:211,ad:'Direct laryngoscope',metin:'Once the head and shoulders are delivered, the airway can be assessed by direct laryngoscopy. Laryngoscopes and tubes of different sizes are kept ready. [[K8 C2 s. 506]]'},
      {x:489,y:319,ad:'Endotracheal tube',metin:'Capnography is used to assess tube position. A rise in oxygen saturation shows the effect of ventilation once it begins. [[K8 C2 s. 507]]'},
      {x:880,y:235,ad:'Flexible bronchoscope',metin:'Flexible and rigid neonatal bronchoscopes are part of EXIT airway preparation. [[K8 C2 s. 506]]'}
    ]}]
  });
})();
