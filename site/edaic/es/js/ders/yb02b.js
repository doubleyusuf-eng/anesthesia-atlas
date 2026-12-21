(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.yb02b_komp = el => SEKIL.grafik(el, {
    baslik: 'PaCO₂ y aumento esperado de bicarbonato', vb: [640, 275], vbDar: [325, 250],
    x: { min: 40, max: 60, ad: 'PaCO₂ (mmHg)', adimlar: [40, 50, 60] },
    y: { min: 0, max: 8, ad: 'Aumento de HCO₃⁻ (mEq/L)', adimlar: [0, 2, 4, 6, 8] },
    param: [{ id: 'co2', ad: 'PaCO₂', min: 40, max: 60, adim: 1, deger: 50, birim: 'mmHg' }],
    egriler: [
      { f: x => (x - 40) / 10, renk: 'basic' },
      { f: x => 4 * (x - 40) / 10, renk: 'accent', kesik: true },
    ],
    // Etiketleri kılavuz çizgisinden uzak tut.
    ek: (S, p, X, Y) => {
      const x = p.co2 < 52 ? 55 : 48;
      return S.t(X(x), Y(0.4*(x-40))-24, 'Crónico', {...orta, renk:'accent'}) +
        S.t(X(x), Y((x-40)/10)-12, 'Agudo', {...orta, renk:'basic'});
    },
    dikey: p => [{ x: p.co2 }],
    noktalar: p => [ { x: p.co2, y: (p.co2 - 40) / 10, renk: 'basic' }, { x: p.co2, y: 4 * (p.co2 - 40) / 10, renk: 'accent' } ],
    okuma: p => {
      const artis = (p.co2 - 40) / 10;
      return `Con una PaCO₂ de ${p.co2} mmHg, el aumento esperado de HCO₃⁻ respecto a 40 mmHg es de aproximadamente <b>${artis.toLocaleString('es-ES')} mEq/L</b> en la fase aguda y de <b>${(4 * artis).toLocaleString('es-ES')} mEq/L</b> en la crónica. [[K7 s. 2223]]`;
    },
  });
  const sayi = n => n.toLocaleString('es-ES', { maximumFractionDigits: 2 });
  const secim = (ad, liste) => ({ id: 'durum', ad, liste: liste.map((ad, i) => ({ ad, d: String(i) })) });
  const orta = { a: 'middle', c: 'b' };
  function yol(S, d, renk, dolgu, w = 2) {
    return '<path d="' + d + '" fill="' + S.renk(dolgu) + '" stroke="' + S.renk(renk) +
      '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }

  VIZ.yb02b_etki = el => SEKIL.grafik(el, {
    baslik: 'Variación del potasio que acompaña al descenso del pH', vb: [600, 270], vbDar: [350, 260],
    x: { min: 0, max: 0.1, ad: 'Caída del pH respecto al basal', adimlar: [0, 0.05, 0.1] },
    y: { min: 0, max: 0.6, ad: 'Aumento de K⁺ (mEq/L)', adimlar: [0, 0.3, 0.6] },
    param: [{ id: 'dus', ad: 'Caída del pH', min: 0, max: 0.1, adim: 0.01, deger: 0.1 }],
    egriler: [{ f: x => 6 * x, renk: 'clin' }],
    dikey: p => [{ x: p.dus }], noktalar: p => [{ x: p.dus, y: 6 * p.dus, renk: 'clin' }],
    okuma: p => 'Si el pH cae ' + sayi(p.dus) + ' unidades, el K⁺ plasmático aumenta aproximadamente <b>' +
      sayi(6 * p.dus) + ' mEq/L</b>. [[K7 s. 2221]]',
  });

  VIZ.yb02b_vent = el => SEKIL.sahne(el, {
    baslik: 'Eliminación de CO₂ desde el alvéolo', vb: [540, 225], vbDar: [350, 225], hareket: true,
    secenek: secim('Ventilación alveolar', ['Hipoventilación', 'Mayor ventilación']),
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
      s += S.t(31,37,'CO₂ ↑',{renk:'clin'}) + S.t(26,122,'Alvéolo',{a:'middle'}) +
        S.t(0,218,'Capilar pulmonar',orta) + '</g>';
      return s;
    },
    metin: p => p.durum === '0' ? 'Si la producción continúa y la ventilación alveolar es insuficiente, el CO₂ se acumula. [[K7 s. 2221–2222]]' :
      'Al aumentar la ventilación, aumenta la eliminación de CO₂. En la hipercapnia crónica el objetivo es la PaCO₂ habitual del paciente. [[K7 s. 2224–2225]]',
  });

  // K7 örneğinde Na⁺ sabit. Klorür ya sabit kalır ya da kaybı bire bir karşılar.
  const acik = (dus, klor) => 140 - (klor + (24 - dus));
  VIZ.yb02b_acik = el => SEKIL.grafik(el, {
    baslik: 'Descenso del bicarbonato e hiato aniónico plasmático', vb: [620, 324], vbDar: [350, 310],
    x: { min: 0, max: 12, ad: 'Caída de HCO₃⁻ (mEq/L)', adimlar: [0, 4, 8, 12] },
    y: { min: 0, max: 24, ad: 'Hiato aniónico (mEq/L)', adimlar: [0, 7, 12, 14, 20, 24] },
    param: [{ id: 'dus', ad: 'Caída de HCO₃⁻', min: 0, max: 12, adim: 1, deger: 8, birim: 'mEq/L' }],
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
        S.t(X(0)+9,Y(22),'Cl⁻ fijo',{c:'b',renk:'clin'}) +
        S.t(X(12)-8,Y(9),'Cl⁻ sube',{a:'end',c:'b',renk:'basic'}) +
        S.t(X(0)+9,Y(9),'Rango normal',{c:'k'});
    },
    okuma: p => {
      const bik = 24 - p.dus;
      return 'Con Na⁺ de 140 mEq/L, supongamos un HCO₃⁻ de ' + bik + ' mEq/L. [[K7 s. 2226–2227]] ' +
        'Si el Cl⁻ se mantiene constante, el hiato es 140 − (104 + ' + bik + ') = <b>' + acik(p.dus,104) + ' mEq/L</b>. [[K7 s. 2227–2228]] ' +
        'Si el aumento del Cl⁻ compensa la pérdida de HCO₃⁻, el hiato se mantiene en 140 − (' + (104+p.dus) + ' + ' + bik + ') = <b>12 mEq/L</b>. [[K7 s. 2229]]';
    },
  });

  VIZ.yb02b_asit = el => SEKIL.cizim(el, {
    baslik:'Relación de los tóxicos con la respiración, la retina y el túbulo',
    giris:'Seleccione una estructura para examinar el efecto de la exposición sobre la respiración o el tejido. [[K7 s. 2229]]',
    gorunumler:[{ad:'Órganos diana', resim:'../img/yogun/02b-hedef.webp', en:1024,boy:342,
      noktalar:[
        {x:87,y:189,ad:'Resp. · salicilato',metin:'Los pulmones representan el aumento de la ventilación. El salicilato estimula la respiración y, en adultos, a la acidosis metabólica suele sumarse una alcalosis respiratoria. [[K7 s. 2229]]'},
        {x:598,y:86,ad:'Retina · metanol',metin:'El ácido fórmico, que se forma por la oxidación lenta del metanol, es tóxico para la retina. [[K7 s. 2229]]'},
        {x:847,y:179,ad:'Túbulo · etilenglicol',metin:'La causa principal de la acidosis es el ácido glicólico. El oxalato derivado de él puede precipitar en la luz tubular. [[K7 s. 2229]]'},
      ]}],
  });

  VIZ.yb02b_idrar = el => SEKIL.sahne(el, {
    baslik:'Amonio y cloruro en el líquido tubular',vb:[540,220],vbDar:[350,220],hareket:true,
    secenek:secim('Respuesta a la carga ácida',['Excr. adecuada','Excr. insuficiente']),
    ciz:(S,t,p) => {
      const w=S.w, uygun=p.durum==='0';
      let s=S.t(12,23,'Corte tubular') + S.t(w-12,23,'Hacia la orina →',{a:'end'});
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
      return s+S.t(w/2,202,uygun?'Hiato aniónico urinario < 0':'Hiato aniónico urinario > 0',orta);
    },
    metin:p=>p.durum==='0'?'Aumenta el Cl⁻ que se elimina junto con el NH₄⁺. El aumento conjunto de amonio y cloruro hace negativo el hiato aniónico urinario. [[K7 s. 2229]]':
      'Si la secreción de H⁺ o de NH₄⁺ es insuficiente, el hiato aniónico urinario puede seguir siendo positivo a pesar de la acidosis sistémica. [[K7 s. 2229]]',
  });

  VIZ.yb02b_rta = el => SEKIL.cizim(el, {
    baslik:'Localización del defecto de acidificación en la nefrona',
    giris:'Si coexisten un defecto proximal y otro distal, el libro clasifica el cuadro como ATR de tipo 3. [[K7 s. 2230]]',
    gorunumler:[{ad:'Nefrona',resim:'../img/yogun/02b-nefron.webp',en:1024,boy:683,noktalar:[
      {x:391,y:169,ad:'Túbulo proximal',metin:'En la ATR de tipo 2 no se reabsorbe suficiente HCO₃⁻ filtrado. [[K7 s. 2230]]'},
      {x:782,y:143,ad:'Túbulo distal',metin:'En la ATR de tipo 1 está alterada la secreción distal de H⁺. [[K7 s. 2230]]'},
      {x:951,y:292,ad:'Respuesta a la aldosterona',metin:'La ATR de tipo 4 se asocia con déficit de aldosterona o insensibilidad renal a ella. [[K7 s. 2230]]'},
    ]}],
  });

  VIZ.yb02b_tedavi = el => SEKIL.adim(el,{
    baslik:'Decisión sobre el álcali tras corregir la ventilación',vb:[560,230],vbDar:[350,230],oto:false,
    ortak:(S,i)=>{
      const x=S.w/2,sol=x/2,sag=x+sol;
      let s=S.t(x,19,'Corregir el componente respiratorio',orta)+S.ok([ [x,26],[x,50] ],{renk:'basic'});
      s+=S.cizgi([ [x,51],[x+89,85],[x,119],[x-89,85],[x,51] ],{renk:'accent',dolgu:'accent-soft'})+
        S.t(x,90,'¿pH < 7,20?',orta);
      for(const [merkez,ad,eylem,etkin] of [ [sol,'Sí',['Valorar la necesidad','de álcali'],i===0],[sag,'No',['Mantener el tto.','etiológico'],i===1] ]) {
        const renk=etkin?'accent':'muted';
        s+=S.ok([ [x,119],[x,135],[merkez,135],[merkez,162] ],{renk}) +
          S.t(merkez+(merkez<x?-8:8),130,ad,{a:'middle',renk}) +
          S.kutu(merkez-78,164,156,55,{yazi:eylem,renk,dolgu:etkin?'accent-soft':'paper'});
      }
      return s;
    },
    adimlar:[
      {ad:'El pH sigue bajo',metin:'Si el pH permanece por debajo de 7,20, puede ser necesario un álcali. Si se administra, se vigilan el pH y la PaCO₂ con gasometrías seriadas. [[K7 s. 2231]]'},
      {ad:'pH igual o superior al umbral',metin:'Continúa el tratamiento del proceso subyacente. Un pH superior a 7,25 suele bastar para eliminar los efectos fisiológicos adversos. [[K7 s. 2231]]'},
    ],
  });

  VIZ.yb02b_doz = el => SEKIL.grafik(el,{
    baslik:'Efecto de la fracción de distribución en un paciente de 70 kg con déficit de bases de 10 mEq/L',vb:[600,295],vbDar:[350,270],
    x:{min:25,max:60,ad:'Fracción de distr. estimada (%)',adimlar:[25,30,40,50,60]},
    y:{min:0,max:420,ad:'NaHCO₃ (mEq)',adimlar:[0,105,210,420]},
    param:[{id:'pay',ad:'Fracción de distr.',min:25,max:60,adim:1,deger:30,birim:'%'}],
    egriler:[
      {f:x=>7*x,renk:'basic'},
      {f:x=>3.5*x,renk:'clin',kesik:true},
    ],
    ek: (S, p, X, Y) => {
      const x = p.pay < 46 ? 52 : 39;
      return S.t(X(x), Y(7*x)-19, 'Total', {...orta, renk:'basic'}) +
        S.t(X(x), Y(3.5*x)-14, '50% inicial', {...orta, renk:'clin'});
    },
    dikey:p=>[{x:p.pay}],noktalar:p=>[{x:p.pay,y:7*p.pay,renk:'basic'},{x:p.pay,y:3.5*p.pay,renk:'clin'}],
    okuma:p=>'70 kg × '+p.pay+'\x25'+' = '+sayi(0.7*p.pay)+' L. Con un déficit de bases de 10 mEq/L, el total es de <b>'+
      sayi(7*p.pay)+' mEq</b> y la primera mitad, de <b>'+sayi(3.5*p.pay)+' mEq</b>. La necesidad posterior se valora con gasometría. [[K7 s. 2232]]',
  });

  VIZ.yb02b_anestezi = el => SEKIL.sahne(el,{
    baslik:'Apoyo simpático y contracción ventricular en la acidemia',vb:[540,228],vbDar:[350,228],hareket:true,
    secenek:secim('Tono simpático',['Apoyo mantenido','El tono disminuye']),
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
        S.t(66,94,['Contracción',az?'se debilita':'se sostiene'],{c:'b'})+
        S.t(0,209,'VI',orta)+'</g>';
      return s;
    },
    metin:p=>p.durum==='0'?'La respuesta simpatoadrenal contrarresta el efecto depresor directo de la acidemia sobre el miocardio. La amplitud de la contracción es esquemática. [[K7 s. 2220–2221]]':
      'Un anestésico que reduzca con rapidez el tono simpático puede acentuar la depresión circulatoria. [[K7 s. 2233]]',
  });
})();
