(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.yb02b_komp = el => SEKIL.grafik(el, {
    baslik: 'PaCO₂ ve beklenen bikarbonat artışı', vb: [640, 275], vbDar: [325, 250],
    x: { min: 40, max: 60, ad: 'PaCO₂ (mmHg)', adimlar: [40, 50, 60] },
    y: { min: 0, max: 8, ad: 'HCO₃⁻ artışı (mEq/L)', adimlar: [0, 2, 4, 6, 8] },
    param: [{ id: 'co2', ad: 'PaCO₂', min: 40, max: 60, adim: 1, deger: 50, birim: 'mmHg' }],
    egriler: [
      { f: x => (x - 40) / 10, renk: 'basic' },
      { f: x => 4 * (x - 40) / 10, renk: 'accent', kesik: true },
    ],
    // Etiketleri kılavuz çizgisinden uzak tut.
    ek: (S, p, X, Y) => {
      const x = p.co2 < 52 ? 55 : 48;
      return S.t(X(x), Y(0.4*(x-40))-24, 'Kronik', {...orta, renk:'accent'}) +
        S.t(X(x), Y((x-40)/10)-12, 'Akut', {...orta, renk:'basic'});
    },
    dikey: p => [{ x: p.co2 }],
    noktalar: p => [ { x: p.co2, y: (p.co2 - 40) / 10, renk: 'basic' }, { x: p.co2, y: 4 * (p.co2 - 40) / 10, renk: 'accent' } ],
    okuma: p => {
      const artis = (p.co2 - 40) / 10;
      return `PaCO₂ ${p.co2} mmHg iken 40 mmHg’ye göre beklenen HCO₃⁻ artışı akut durumda yaklaşık <b>${artis.toLocaleString('tr-TR')} mEq/L</b>, kronik durumda <b>${(4 * artis).toLocaleString('tr-TR')} mEq/L</b> olur. [[K7 s. 2223]]`;
    },
  });
  const sayi = n => n.toLocaleString('tr-TR', { maximumFractionDigits: 2 });
  const secim = (ad, liste) => ({ id: 'durum', ad, liste: liste.map((ad, i) => ({ ad, d: String(i) })) });
  const orta = { a: 'middle', c: 'b' };
  function yol(S, d, renk, dolgu, w = 2) {
    return '<path d="' + d + '" fill="' + S.renk(dolgu) + '" stroke="' + S.renk(renk) +
      '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }

  VIZ.yb02b_etki = el => SEKIL.grafik(el, {
    baslik: 'pH düşüşüne eşlik eden potasyum değişimi', vb: [600, 270], vbDar: [350, 260],
    x: { min: 0, max: 0.1, ad: 'Başlangıca göre pH düşüşü', adimlar: [0, 0.05, 0.1] },
    y: { min: 0, max: 0.6, ad: 'K⁺ artışı (mEq/L)', adimlar: [0, 0.3, 0.6] },
    param: [{ id: 'dus', ad: 'pH düşüşü', min: 0, max: 0.1, adim: 0.01, deger: 0.1 }],
    egriler: [{ f: x => 6 * x, renk: 'clin' }],
    dikey: p => [{ x: p.dus }], noktalar: p => [{ x: p.dus, y: 6 * p.dus, renk: 'clin' }],
    okuma: p => 'pH düşüşü ' + sayi(p.dus) + ' birim olduğunda plazma K⁺ artışı yaklaşık <b>' +
      sayi(6 * p.dus) + ' mEq/L</b> olur. [[K7 s. 2221]]',
  });

  VIZ.yb02b_vent = el => SEKIL.sahne(el, {
    baslik: 'Alveolden CO₂ uzaklaştırılması', vb: [540, 225], vbDar: [350, 225], hareket: true,
    secenek: secim('Alveoler ventilasyon', ['Hipoventilasyon', 'Ventilasyon artınca']),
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
      s += S.t(31,37,'CO₂ ↑',{renk:'clin'}) + S.t(26,122,'Alveol',{a:'middle'}) +
        S.t(0,218,'Pulmoner kapiller',orta) + '</g>';
      return s;
    },
    metin: p => p.durum === '0' ? 'Üretim sürerken alveoler ventilasyon yetersiz kalırsa CO₂ birikir. [[K7 s. 2221–2222]]' :
      'Ventilasyon artırıldığında CO₂ atılımı artar. Kronik hiperkapnide hedef hastanın alışılmış PaCO₂ düzeyidir. [[K7 s. 2224–2225]]',
  });

  // K7 örneğinde Na⁺ sabit. Klorür ya sabit kalır ya da kaybı bire bir karşılar.
  const acik = (dus, klor) => 140 - (klor + (24 - dus));
  VIZ.yb02b_acik = el => SEKIL.grafik(el, {
    baslik: 'Bikarbonat düşüşü ve plazma anyon açığı', vb: [620, 324], vbDar: [350, 310],
    x: { min: 0, max: 12, ad: 'HCO₃⁻ düşüşü (mEq/L)', adimlar: [0, 4, 8, 12] },
    y: { min: 0, max: 24, ad: 'Anyon açığı (mEq/L)', adimlar: [0, 7, 12, 14, 20, 24] },
    param: [{ id: 'dus', ad: 'HCO₃⁻ düşüşü', min: 0, max: 12, adim: 1, deger: 8, birim: 'mEq/L' }],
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
        S.t(X(0)+9,Y(22),'Cl⁻ sabit',{c:'b',renk:'clin'}) +
        S.t(X(12)-8,Y(9),'Cl⁻ artar',{a:'end',c:'b',renk:'basic'}) +
        S.t(X(0)+9,Y(9),'Normal aralık',{c:'k'});
    },
    okuma: p => {
      const bik = 24 - p.dus;
      return 'Na⁺ 140 mEq/L iken HCO₃⁻ düzeyi ' + bik + ' mEq/L olsun. [[K7 s. 2226–2227]] ' +
        'Cl⁻ sabit kalırsa açık 140 − (104 + ' + bik + ') = <b>' + acik(p.dus,104) + ' mEq/L</b> olur. [[K7 s. 2227–2228]] ' +
        'Cl⁻ artışı HCO₃⁻ kaybını karşılarsa açık 140 − (' + (104+p.dus) + ' + ' + bik + ') = <b>12 mEq/L</b> kalır. [[K7 s. 2229]]';
    },
  });

  VIZ.yb02b_asit = el => SEKIL.cizim(el, {
    baslik:'Toksinlerin solunum, retina ve tübülle ilişkisi',
    giris:'Bir yapı seçerek maruziyetin solunuma veya dokuya etkisini inceleyin. [[K7 s. 2229]]',
    gorunumler:[{ad:'Hedef organlar', resim:'img/yogun/02b-hedef.webp', en:1024,boy:342,
      noktalar:[
        {x:87,y:189,ad:'Solunum · salisilat',metin:'Akciğerler artan ventilasyonu temsil eder. Salisilat solunumu uyarır ve erişkinlerde metabolik asidoza sıklıkla solunumsal alkaloz eklenir. [[K7 s. 2229]]'},
        {x:598,y:86,ad:'Retina · metanol',metin:'Metanolün yavaş oksidasyonuyla oluşan formik asit retinaya toksiktir. [[K7 s. 2229]]'},
        {x:847,y:179,ad:'Tübül · etilen glikol',metin:'Asidozun başlıca nedeni glikolik asittir. Ondan türeyen oksalat tübül lümeninde çökebilir. [[K7 s. 2229]]'},
      ]}],
  });

  VIZ.yb02b_idrar = el => SEKIL.sahne(el, {
    baslik:'Tübül sıvısında amonyum ve klorür',vb:[540,220],vbDar:[350,220],hareket:true,
    secenek:secim('Asit yüküne yanıt',['Uygun atılım','Yetersiz atılım']),
    ciz:(S,t,p) => {
      const w=S.w, uygun=p.durum==='0';
      let s=S.t(12,23,'Tübül kesiti') + S.t(w-12,23,'İdrara doğru →',{a:'end'});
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
      return s+S.t(w/2,202,uygun?'İdrar anyon açığı < 0':'İdrar anyon açığı > 0',orta);
    },
    metin:p=>p.durum==='0'?'NH₄⁺ ile birlikte atılan Cl⁻ artar. Amonyumun klorürle birlikte artması idrar anyon açığını negatif yapar. [[K7 s. 2229]]':
      'H⁺ veya NH₄⁺ sekresyonu yetersizse sistemik asidoza rağmen idrar anyon açığı pozitif kalabilir. [[K7 s. 2229]]',
  });

  VIZ.yb02b_rta = el => SEKIL.cizim(el, {
    baslik:'Nefronda asitleştirme kusurunun yeri',
    giris:'Proksimal ve distal kusurlar birlikteyse kitap bunu tip 3 RTA olarak sınıflandırır. [[K7 s. 2230]]',
    gorunumler:[{ad:'Nefron',resim:'img/yogun/02b-nefron.webp',en:1024,boy:683,noktalar:[
      {x:391,y:169,ad:'Proksimal tübül',metin:'Tip 2 RTA’da filtre edilen HCO₃⁻ yeterince geri emilemez. [[K7 s. 2230]]'},
      {x:782,y:143,ad:'Distal tübül',metin:'Tip 1 RTA’da distal H⁺ sekresyonu aksar. [[K7 s. 2230]]'},
      {x:951,y:292,ad:'Aldosterona yanıt',metin:'Tip 4 RTA aldosteron eksikliği veya renal duyarsızlıkla ilişkilidir. [[K7 s. 2230]]'},
    ]}],
  });

  VIZ.yb02b_tedavi = el => SEKIL.adim(el,{
    baslik:'Ventilasyon düzeltildikten sonra alkali kararı',vb:[560,230],vbDar:[350,230],oto:false,
    ortak:(S,i)=>{
      const x=S.w/2,sol=x/2,sag=x+sol;
      let s=S.t(x,19,'Solunumsal bileşeni düzelt',orta)+S.ok([ [x,26],[x,50] ],{renk:'basic'});
      s+=S.cizgi([ [x,51],[x+89,85],[x,119],[x-89,85],[x,51] ],{renk:'accent',dolgu:'accent-soft'})+
        S.t(x,90,'pH < 7,20 mi?',orta);
      for(const [merkez,ad,eylem,etkin] of [ [sol,'Evet',['Alkali ihtiyacını','değerlendir'],i===0],[sag,'Hayır',['Nedene yönelik','tedaviyi sürdür'],i===1] ]) {
        const renk=etkin?'accent':'muted';
        s+=S.ok([ [x,119],[x,135],[merkez,135],[merkez,162] ],{renk}) +
          S.t(merkez+(merkez<x?-8:8),130,ad,{a:'middle',renk}) +
          S.kutu(merkez-78,164,156,55,{yazi:eylem,renk,dolgu:etkin?'accent-soft':'paper'});
      }
      return s;
    },
    adimlar:[
      {ad:'pH düşük kalıyor',metin:'pH 7,20 altında kalıyorsa alkali gerekebilir. Verilirse seri kan gazıyla pH ve PaCO₂ izlenir. [[K7 s. 2231]]'},
      {ad:'pH eşiğin üzerinde veya eşit',metin:'Altta yatan sürecin tedavisi sürer. pH’nın 7,25’i aşması olumsuz fizyolojik etkileri gidermek için genellikle yeterlidir. [[K7 s. 2231]]'},
    ],
  });

  VIZ.yb02b_doz = el => SEKIL.grafik(el,{
    baslik:'70 kg ve 10 mEq/L baz açığında dağılım payının etkisi',vb:[600,295],vbDar:[350,270],
    x:{min:25,max:60,ad:'Tahmini dağılım payı (%)',adimlar:[25,30,40,50,60]},
    y:{min:0,max:420,ad:'NaHCO₃ (mEq)',adimlar:[0,105,210,420]},
    param:[{id:'pay',ad:'Dağılım payı',min:25,max:60,adim:1,deger:30,birim:'%'}],
    egriler:[
      {f:x=>7*x,renk:'basic'},
      {f:x=>3.5*x,renk:'clin',kesik:true},
    ],
    ek: (S, p, X, Y) => {
      const x = p.pay < 46 ? 52 : 39;
      return S.t(X(x), Y(7*x)-19, 'Toplam', {...orta, renk:'basic'}) +
        S.t(X(x), Y(3.5*x)-14, 'İlk %50', {...orta, renk:'clin'});
    },
    dikey:p=>[{x:p.pay}],noktalar:p=>[{x:p.pay,y:7*p.pay,renk:'basic'},{x:p.pay,y:3.5*p.pay,renk:'clin'}],
    okuma:p=>'70 kg × %'+p.pay+' = '+sayi(0.7*p.pay)+' L. Baz açığının büyüklüğü 10 mEq/L olduğunda toplam <b>'+
      sayi(7*p.pay)+' mEq</b>, ilk yarı <b>'+sayi(3.5*p.pay)+' mEq</b> eder. Sonraki gereksinim kan gazıyla değerlendirilir. [[K7 s. 2232]]',
  });

  VIZ.yb02b_anestezi = el => SEKIL.sahne(el,{
    baslik:'Asidemide sempatik destek ve ventrikül kasılması',vb:[540,228],vbDar:[350,228],hareket:true,
    secenek:secim('Sempatik tonus',['Destek sürüyor','Tonus azalıyor']),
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
        S.t(66,94,['Kasılma',az?'zayıflar':'desteklenir'],{c:'b'})+
        S.t(0,209,'Sol ventrikül',orta)+'</g>';
      return s;
    },
    metin:p=>p.durum==='0'?'Sempatoadrenal yanıt asideminin miyokardı doğrudan baskılayan etkisine karşı koyar. Kasılma genliği şematiktir. [[K7 s. 2220–2221]]':
      'Sempatik tonusu hızla azaltan bir anestezik dolaşım depresyonunu belirginleştirebilir. [[K7 s. 2233]]',
  });
})();
