(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.yb02b_komp = el => SEKIL.grafik(el, {
    baslik: 'PaCO₂ and the expected bicarbonate rise', vb: [640, 275], vbDar: [325, 250],
    x: { min: 40, max: 60, ad: 'PaCO₂ (mmHg)', adimlar: [40, 50, 60] },
    y: { min: 0, max: 8, ad: 'HCO₃⁻ rise (mEq/L)', adimlar: [0, 2, 4, 6, 8] },
    param: [{ id: 'co2', ad: 'PaCO₂', min: 40, max: 60, adim: 1, deger: 50, birim: 'mmHg' }],
    egriler: [
      { f: x => (x - 40) / 10, renk: 'basic' },
      { f: x => 4 * (x - 40) / 10, renk: 'accent', kesik: true },
    ],
    // Etiketleri kılavuz çizgisinden uzak tut.
    ek: (S, p, X, Y) => {
      const x = p.co2 < 52 ? 55 : 48;
      return S.t(X(x), Y(0.4*(x-40))-24, 'Chronic', {...orta, renk:'accent'}) +
        S.t(X(x), Y((x-40)/10)-12, 'Acute', {...orta, renk:'basic'});
    },
    dikey: p => [{ x: p.co2 }],
    noktalar: p => [ { x: p.co2, y: (p.co2 - 40) / 10, renk: 'basic' }, { x: p.co2, y: 4 * (p.co2 - 40) / 10, renk: 'accent' } ],
    okuma: p => {
      const artis = (p.co2 - 40) / 10;
      return `At a PaCO₂ of ${p.co2} mmHg, the expected HCO₃⁻ rise relative to 40 mmHg is about <b>${artis.toLocaleString('en-GB')} mEq/L</b> in the acute setting and <b>${(4 * artis).toLocaleString('en-GB')} mEq/L</b> in the chronic setting. [[K7 s. 2223]]`;
    },
  });
  const sayi = n => n.toLocaleString('en-GB', { maximumFractionDigits: 2 });
  const secim = (ad, liste) => ({ id: 'durum', ad, liste: liste.map((ad, i) => ({ ad, d: String(i) })) });
  const orta = { a: 'middle', c: 'b' };
  function yol(S, d, renk, dolgu, w = 2) {
    return '<path d="' + d + '" fill="' + S.renk(dolgu) + '" stroke="' + S.renk(renk) +
      '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }

  VIZ.yb02b_etki = el => SEKIL.grafik(el, {
    baslik: 'Change in plasma potassium as pH falls', vb: [600, 270], vbDar: [350, 260],
    x: { min: 0, max: 0.1, ad: 'pH fall from baseline', adimlar: [0, 0.05, 0.1] },
    y: { min: 0, max: 0.6, ad: 'K⁺ rise (mEq/L)', adimlar: [0, 0.3, 0.6] },
    param: [{ id: 'dus', ad: 'pH fall', min: 0, max: 0.1, adim: 0.01, deger: 0.1 }],
    egriler: [{ f: x => 6 * x, renk: 'clin' }],
    dikey: p => [{ x: p.dus }], noktalar: p => [{ x: p.dus, y: 6 * p.dus, renk: 'clin' }],
    okuma: p => 'A pH fall of ' + sayi(p.dus) + ' units raises plasma K⁺ by about <b>' +
      sayi(6 * p.dus) + ' mEq/L</b>. [[K7 s. 2221]]',
  });

  VIZ.yb02b_vent = el => SEKIL.sahne(el, {
    baslik: 'Removal of CO₂ from the alveolus', vb: [540, 225], vbDar: [350, 225], hareket: true,
    secenek: secim('Alveolar ventilation', ['Hypoventilation', 'When ventilation increases']),
    ciz: (S, t, p) => {
      const iyi = p.durum === '1';
      const merkez = S.w / 2;
      const genislik = 1 + Math.sin(t * 2) * (iyi ? 0.055 : 0.012);
      let s = '<g transform="translate(' + merkez + ' 0)">';
      // Açık alveol boynu, çevresindeki kapiller yatak ve eritrositler.
      s += yol(S, 'M-90 108 C-114 216 105 231 96 109', 'clin', 'none', 21) +
        yol(S, 'M-90 108 C-114 216 105 231 96 109', 'clin-soft', 'none', 16);
      for (const [x, y, r] of [ [-83,149,50], [-49,177,22], [4,187,0], [52,179,-20], [88,151,-65] ]) {
        s += '<ellipse cx="'+x+'" cy="'+y+'" rx="9" ry="4" transform="rotate('+r+' '+x+' '+y+')" fill="'+S.renk('clin')+'"/>';
      }
      s += '<g transform="scale('+genislik+' 1)">' +
        yol(S, 'M-15 22 L-15 61 C-17 76 -63 61 -78 94 C-102 146 -45 176 0 176 C55 177 92 149 82 106 C74 70 26 78 17 61 L17 22', 'basic', 'basic-soft', 3) + '</g>';
      const akim = [ [-52,174], [-42,149], [-27,135], [-6,103], [0,71], [0,24] ];
      s += S.ok(akim, {renk:'clin', w:1.5}) + S.akis(akim,t,{renk:'clin',n:iyi?7:3,hiz:iyi?0.38:0.13});
      s += S.t(31,37,'CO₂ ↑',{renk:'clin'}) + S.t(26,122,'Alveolus',{a:'middle'}) +
        S.t(0,218,'Pulmonary capillary',orta) + '</g>';
      return s;
    },
    metin: p => p.durum === '0' ? 'If alveolar ventilation is inadequate while production continues, CO₂ accumulates. [[K7 s. 2221–2222]]' :
      'Increasing ventilation increases CO₂ elimination. In chronic hypercapnia the target is the patient’s usual PaCO₂. [[K7 s. 2224–2225]]',
  });

  // K7 örneğinde Na⁺ sabit. Klorür ya sabit kalır ya da kaybı bire bir karşılar.
  const acik = (dus, klor) => 140 - (klor + (24 - dus));
  VIZ.yb02b_acik = el => SEKIL.grafik(el, {
    baslik: 'Fall in bicarbonate and plasma anion gap', vb: [620, 324], vbDar: [350, 310],
    x: { min: 0, max: 12, ad: 'HCO₃⁻ fall (mEq/L)', adimlar: [0, 4, 8, 12] },
    y: { min: 0, max: 24, ad: 'Anion gap (mEq/L)', adimlar: [0, 7, 12, 14, 20, 24] },
    param: [{ id: 'dus', ad: 'HCO₃⁻ fall', min: 0, max: 12, adim: 1, deger: 8, birim: 'mEq/L' }],
    egriler: [
      { f: x => acik(x, 104), renk: 'clin' },
      { f: x => acik(x, 104 + x), renk: 'basic', kesik: true },
    ],
    noktalar: p => [
      { x: p.dus, y: acik(p.dus, 104), renk: 'clin' },
      { x: p.dus, y: 12, renk: 'basic' },
    ],
    ek: (S, p, X, Y) => {
      const x = X(p.dus);
      return '<rect x="' + X(0) + '" y="' + Y(14) + '" width="' + (X(12)-X(0)) +
        '" height="' + (Y(7)-Y(14)) + '" fill="' + S.renk('basic') + '" opacity="0.10"/>' +
        S.cizgi([ [x,Y(12)], [x,Y(12+p.dus)] ], { renk: 'muted', kesik: true, w: 1.5 }) +
        S.t(X(0)+9,Y(22),'Cl⁻ constant',{c:'b',renk:'clin'}) +
        S.t(X(12)-8,Y(9),'Cl⁻ rises',{a:'end',c:'b',renk:'basic'}) +
        S.t(X(0)+9,Y(9),'Normal range',{c:'k'});
    },
    okuma: p => {
      const bik = 24 - p.dus;
      return 'With Na⁺ at 140 mEq/L, assume HCO₃⁻ is ' + bik + ' mEq/L. [[K7 s. 2226–2227]] ' +
        'If Cl⁻ remains constant, the gap is 140 − (104 + ' + bik + ') = <b>' + acik(p.dus,104) + ' mEq/L</b>. [[K7 s. 2227–2228]] ' +
        'If the rise in Cl⁻ offsets the loss of HCO₃⁻, the gap remains 140 − (' + (104+p.dus) + ' + ' + bik + ') = <b>12 mEq/L</b>. [[K7 s. 2229]]';
    },
  });

  VIZ.yb02b_asit = el => SEKIL.cizim(el, {
    baslik:'Effects of toxins on respiration, the retina and the renal tubules',
    giris:'Select a structure to explore the effect of the exposure on respiration or tissue. [[K7 s. 2229]]',
    gorunumler:[{ad:'Target organs', resim:'../img/yogun/02b-hedef.webp', en:1024,boy:342,
      noktalar:[
        {x:87,y:189,ad:'Respiration · salicylate',metin:'The lungs represent increased ventilation. Salicylate stimulates respiration, and in adults respiratory alkalosis is often superimposed on the metabolic acidosis. [[K7 s. 2229]]'},
        {x:598,y:86,ad:'Retina · methanol',metin:'Formic acid, produced by the slow oxidation of methanol, is toxic to the retina. [[K7 s. 2229]]'},
        {x:847,y:179,ad:'Tubule · ethylene glycol',metin:'Glycolic acid is the main cause of the acidosis. Oxalate derived from it can precipitate in the tubular lumen. [[K7 s. 2229]]'},
      ]}],
  });

  VIZ.yb02b_idrar = el => SEKIL.sahne(el, {
    baslik:'Ammonium and chloride in tubular fluid',vb:[540,220],vbDar:[350,220],hareket:true,
    secenek:secim('Response to the acid load',['Appropriate excretion','Inadequate excretion']),
    ciz:(S,t,p) => {
      const w=S.w, uygun=p.durum==='0';
      let s=S.t(12,23,'Cross-section of a renal tubule') + S.t(w-12,23,'Towards the urine →',{a:'end'});
      for (const ust of [true,false]) {
        const y=ust?57:158, yon=ust?1:-1;
        for(let x=(w-Math.floor(w/36)*36)/2;x+35<=w;x+=36) {
          s+=yol(S,'M'+x+' '+y+'q18 '+(-yon*9)+' 35 0l-2 '+(yon*17)+'q-15 '+(yon*9)+' -32 0Z','basic','basic-soft',1);
          s+=S.daire(x+16,y+yon*7,3,{renk:'basic',dolgu:'basic'});
        }
      }
      const n=uygun?6:2;
      for(const [y,ad,renk] of [ [96,'NH₄⁺','clin'], [123,'Cl⁻','accent'] ]) {
        s+=S.t(15,y+5,ad,{c:'b',renk});
        s+=S.akis([ [69,y],[w-20,y] ],t,{renk,n,hiz:0.18,r:5});
      }
      return s+S.t(w/2,202,uygun?'Urine anion gap < 0':'Urine anion gap > 0',orta);
    },
    metin:p=>p.durum==='0'?'More Cl⁻ is excreted with NH₄⁺. This increased urinary excretion of ammonium and chloride makes the urine anion gap negative. [[K7 s. 2229]]':
      'If H⁺ or NH₄⁺ secretion is inadequate, the urine anion gap may remain positive despite systemic acidosis. [[K7 s. 2229]]',
  });

  VIZ.yb02b_rta = el => SEKIL.cizim(el, {
    baslik:'Site of the acidification defect in the nephron',
    giris:'When proximal and distal defects coexist, the book classifies this as type 3 RTA. [[K7 s. 2230]]',
    gorunumler:[{ad:'Nephron',resim:'../img/yogun/02b-nefron.webp',en:1024,boy:683,noktalar:[
      {x:391,y:169,ad:'Proximal tubule',metin:'In type 2 RTA, filtered HCO₃⁻ cannot be adequately reabsorbed. [[K7 s. 2230]]'},
      {x:782,y:143,ad:'Distal tubule',metin:'In type 1 RTA, distal H⁺ secretion is impaired. [[K7 s. 2230]]'},
      {x:951,y:292,ad:'Response to aldosterone',metin:'Type 4 RTA is associated with aldosterone deficiency or renal insensitivity to it. [[K7 s. 2230]]'},
    ]}],
  });

  VIZ.yb02b_tedavi = el => SEKIL.adim(el,{
    baslik:'Decision on alkali after ventilation has been corrected',vb:[560,230],vbDar:[350,230],oto:false,
    ortak:(S,i)=>{
      const x=S.w/2,sol=x/2,sag=x+sol;
      let s=S.t(x,19,'Correct the respiratory component',orta)+S.ok([ [x,26],[x,50] ],{renk:'basic'});
      s+=S.cizgi([ [x,51],[x+89,85],[x,119],[x-89,85],[x,51] ],{renk:'accent',dolgu:'accent-soft'})+
        S.t(x,90,'pH < 7.20 mi?',orta);
      for(const [merkez,ad,eylem,etkin] of [ [sol,'Yes',['Assess the need','for alkali'],i===0],[sag,'No',['Continue','cause-directed treatment'],i===1] ]) {
        const renk=etkin?'accent':'muted';
        s+=S.ok([ [x,119],[x,135],[merkez,135],[merkez,162] ],{renk}) +
          S.t(merkez+(merkez<x?-8:8),130,ad,{a:'middle',renk}) +
          S.kutu(merkez-78,164,156,55,{yazi:eylem,renk,dolgu:etkin?'accent-soft':'paper'});
      }
      return s;
    },
    adimlar:[
      {ad:'pH remains low',metin:'If pH stays below 7.20, alkali may be needed. If alkali is given, monitor pH and PaCO₂ with serial blood gases. [[K7 s. 2231]]'},
      {ad:'pH at or above the threshold',metin:'Treatment of the underlying process continues. A pH above 7.25 is usually sufficient to remove the adverse physiological effects. [[K7 s. 2231]]'},
    ],
  });

  VIZ.yb02b_doz = el => SEKIL.grafik(el,{
    baslik:'Effect of the distribution fraction in a 70 kg patient with a base deficit of 10 mEq/L',vb:[600,295],vbDar:[350,270],
    x:{min:25,max:60,ad:'Estimated distribution fraction (%)',adimlar:[25,30,40,50,60]},
    y:{min:0,max:420,ad:'NaHCO₃ (mEq)',adimlar:[0,105,210,420]},
    param:[{id:'pay',ad:'Distribution fraction',min:25,max:60,adim:1,deger:30,birim:'%'}],
    egriler:[
      {f:x=>7*x,renk:'basic'},
      {f:x=>3.5*x,renk:'clin',kesik:true},
    ],
    ek: (S, p, X, Y) => {
      const x = p.pay < 46 ? 52 : 39;
      return S.t(X(x), Y(7*x)-19, 'Total', {...orta, renk:'basic'}) +
        S.t(X(x), Y(3.5*x)-14, 'First 50%', {...orta, renk:'clin'});
    },
    dikey:p=>[{x:p.pay}],noktalar:p=>[{x:p.pay,y:7*p.pay,renk:'basic'},{x:p.pay,y:3.5*p.pay,renk:'clin'}],
    okuma:p=>'70 kg × '+p.pay+'\x25'+' = '+sayi(0.7*p.pay)+' L. With a base deficit of 10 mEq/L, the total is <b>'+
      sayi(7*p.pay)+' mEq</b> and the first half is <b>'+sayi(3.5*p.pay)+' mEq</b>. Further requirements are assessed with blood gases. [[K7 s. 2232]]',
  });

  VIZ.yb02b_anestezi = el => SEKIL.sahne(el,{
    baslik:'Sympathetic support and ventricular contraction in acidaemia',vb:[540,228],vbDar:[350,228],hareket:true,
    secenek:secim('Sympathetic tone',['Support maintained','Tone falling']),
    ciz:(S,t,p)=>{
      const az=p.durum==='1';
      const kasilma=(1-Math.cos(t*3))/2;
      const daralma=1-kasilma*(az?0.09:0.27);
      const x=S.w/2-35;
      let s='<g transform="translate('+x+' 9)">';
      // Uzun eksende sol ventrikül, çıkış yolu, papiller kas ve mitral yaprakçıklar.
      s+=yol(S,'M-41 49 C-21 63 6 59 15 39 L17 4 Q30 0 42 5 L36 48 C60 88 54 146 12 186 Q2 199 -8 189 C-38 171 -77 98 -60 60Z','clin','clin-soft',3);
      s+='<g transform="translate(0 48) scale('+daralma+' '+(1-(1-daralma)*0.45)+')">'+
        yol(S,'M-40 11 Q-18 24 9 10 L19 -31 L31 -29 L23 8 C50 66 17 115 6 127 C-11 107 -49 65 -48 32Z','clin','paper',2)+
        yol(S,'M-32 15 L-23 39 L-13 21 M-10 22 L-5 36 L4 18 M-22 40 L-26 76 M-5 36 L12 84','clin','none',1.5)+'</g>';
      s+=S.ok([ [25,40],[29,9] ],{renk:'basic'})+
        S.t(66,94,['Contraction',az?'weakens':'supported'],{c:'b'})+
        S.t(0,209,'Left ventricle',orta)+'</g>';
      return s;
    },
    metin:p=>p.durum==='0'?'The sympathoadrenal response counteracts the direct depressant effect of acidaemia on the myocardium. The amplitude of contraction is schematic. [[K7 s. 2220–2221]]':
      'An anaesthetic that rapidly reduces sympathetic tone can unmask circulatory depression. [[K7 s. 2233]]',
  });
})();
