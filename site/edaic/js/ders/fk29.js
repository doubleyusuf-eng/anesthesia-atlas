(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = { a: 'middle', c: 'b' };
  const sag = { a: 'end' };
  const tr = x => x.toLocaleString('tr-TR', { maximumFractionDigits: 1 });
  const sec = (ad, adlar) => ({ id: 'kip', ad, liste: adlar.map(ad => ({ ad, d: ad })) });
  const sahne = (el, baslik, ayar) => SEKIL.sahne(el, { baslik, vb: [600, 242], vbDar: [360, 242], ...ayar });
  const grafik = (el, baslik, ayar) => SEKIL.grafik(el, { baslik, vb: [600, 308], vbDar: [360, 290], ...ayar });
  const ciz = (S, x, y, u, v, renk = 'muted', w = 1.5, kesik = false) =>
    S.cizgi([ [x, y], [u, v] ], { renk, w, kesik });
  const nokta = (S, x, y, r, renk) => S.daire(x, y, r, { renk, dolgu: renk, w: 1 });
  const cubuk = (S, x, y, w, h, renk) => S.kutu(x, y, w, h, { r: 1, dolgu: renk, renk, w: 1 });
  const ornekle = (a, b, fn, n = 100) => Array.from({ length: n + 1 }, (_, i) => fn(a + (b - a) * i / n));
  const can = z => Math.exp(-z * z / 2);
  const yogunluk = (x, m, ss) => can((x - m) / ss) / (ss * Math.sqrt(2 * Math.PI));
  const degerEkseni = { min: -4, max: 4, ad: 'Ölçülen değer →' };
  const siklikEkseni = { min: 0, max: 1.18, ad: 'Göreli sıklık' };

  VIZ.fk29_hata = el => sahne(el, 'Tekrarlı ölçümler ve biriken gözlemler', {
    hareket: true, sure: 10, secenek: sec('Hata türü', ['Rastgele', 'Sistematik']),
    ciz(S, t, p) {
      const merkez = S.w / 2, sistematik = p.kip === 'Sistematik';
      const sapmalar = [-1, 1, 0, -2, 1, 0, 2, -1, 0, 1, -1, 0];
      const ilerleme = Math.min(sapmalar.length, t * 1.15 + 4);
      const yigin = new Map();
      let svg = S.t(18, 24, 'Ölçüm izi') + S.t(merkez, 51, 'Referans', orta) +
        ciz(S, merkez, 57, merkez, 213, 'muted', 1.5, true) +
        ciz(S, 28, 90, S.w - 28, 90, 'line', 3) +
        ciz(S, 28, 213, S.w - 28, 213) + S.t(18, 236, 'Biriken ölçümler');
      sapmalar.forEach((d, i) => {
        const x = merkez + (sistematik ? 1.6 : d) * (S.w - 80) / 6;
        const n = yigin.get(x) || 0;
        yigin.set(x, n + 1);
        const u = Math.min(1, Math.max(0, ilerleme - i));
        if (!u) return;
        const y = S.lerp(90, 208 - 8 * n, u);
        svg += nokta(S, x, y, 3.6, 'basic');
        if (i === Math.ceil(ilerleme) - 1) {
          svg += ciz(S, merkez, 84, x, 84, 'clin', 3) + nokta(S, x, 90, 6, 'clin');
        }
      });
      return svg;
    },
    metin: p => p.kip === 'Rastgele' ? 'Her okuma izden dağılıma düşer. Tekrarlar referansın iki yanında birikir. [[K6 s. 453]]' :
      'Aynı sistematik sapma her okumayı referansın aynı tarafına taşır. [[K6 s. 453]]',
  });

  const tasarimlar = {
    'Kesitsel': 'Tek bir zaman kesitinde hastalık durumu ve diğer özellikler birlikte ölçülür. [[K6 s. 454]]',
    'Olgu-kontrol': 'Olgular ve kontroller bugün seçilir. Geçmişteki maruziyetleri araştırılır. [[K6 s. 454]]',
    'Kohort': 'Maruziyeti tanımlanan grup ileriye doğru izlenir ve yeni olgular belirlenir. [[K6 s. 454]]',
    'Randomize': 'Katılımcılar rastgele iki kola atanır. İzlem sonunda müdahale ve kontrol sonuçları karşılaştırılır. [[K6 s. 455]]',
  };
  VIZ.fk29_tasarim = el => sahne(el, 'Araştırma zaman şeritleri', {
    secenek: sec('Tasarım', Object.keys(tasarimlar)),
    ciz(S, t, p) {
      const sol = 34, son = S.w - 34, ortaX = S.w / 2;
      const kesit = p.kip === 'Kesitsel', geri = p.kip === 'Olgu-kontrol', atama = p.kip === 'Randomize';
      let svg = S.ok([ [sol, 203], [son, 203] ]) + S.t(sol, 229, 'Önce') + S.t(son, 229, 'Sonra', sag);
      if (kesit) svg += cubuk(S, ortaX - 10, 46, 20, 140, 'basic-soft') + S.t(ortaX, 31, 'Ölçüm anı', orta);
      else {
        svg += S.t(sol, 31, geri ? 'Maruziyet öyküsü' : atama ? 'Atama' : 'Maruziyet') +
          S.t(son, 31, geri ? 'Olgu / kontrol' : 'Sonuç', sag);
      }
      for (let i = 0; i < 6; i++) {
        const y = 62 + i * 22, renk = i < 3 ? 'basic' : 'clin';
        const yol = atama ? [ [sol, 116], [sol + 33, 116], [ortaX - 15, y], [son, y] ] : [ [sol, y], [son, y] ];
        svg += kesit ? S.cizgi(yol, { renk: 'line' }) : S.ok(geri ? yol.slice().reverse() : yol, { renk, w: 2 });
        svg += nokta(S, kesit ? ortaX : geri ? son : sol, atama ? 116 : y, 5, renk);
      }
      if (atama) svg += S.t(son, 53, 'Müdahale', sag) + S.t(son, 194, 'Kontrol', sag);
      return svg;
    }, metin: p => tasarimlar[p.kip],
  });

  const oranlar = { 'Eşit': 1, 'Daha az': 0.5, 'Daha çok': 1.5 };
  VIZ.fk29_olum = el => sahne(el, 'Mortalite oranının iki ölçeği', {
    secenek: sec('Gözlenen ölüm sayısı', Object.keys(oranlar)),
    ciz(S, t, p) {
      const oran = oranlar[p.kip], birim = (S.w - 80) / 1.5;
      return S.t(28, 32, 'Beklenen') + cubuk(S, 28, 43, birim, 20, 'basic') +
        S.t(28, 99, 'Gözlenen') + cubuk(S, 28, 109, birim * oran, 20, 'clin') +
        ciz(S, 28 + birim, 38, 28 + birim, 151, 'muted', 1.5, true) +
        S.t(S.w * 0.28, 186, 'SMR', orta) + S.t(S.w * 0.72, 186, 'HSMR', orta) +
        S.t(S.w * 0.28, 215, tr(oran), orta) + S.t(S.w * 0.72, 215, tr(100 * oran), orta);
    }, metin: p => 'Gözlenen / beklenen = ' + tr(oranlar[p.kip]) + '. Aynı oran hastane ölçeğinde 100 ile çarpılır. [[K6 s. 455–456]]',
  });

  VIZ.fk29_kanit = el => sahne(el, 'Bağımsız tahminler ve ortak etki', {
    secenek: sec('Çalışma sonuçları', ['Birbirine yakın', 'Daha dağınık']),
    ciz(S, t, p) {
      const x = f => 122 + (S.w - 157) * f;
      const tahmin = p.kip === 'Birbirine yakın' ? [0.48, 0.57, 0.66] : [0.25, 0.57, 0.89];
      let svg = ciz(S, x(.57), 34, x(.57), 183, 'muted', 1.5, true);
      tahmin.forEach((v, i) => {
        const y = 42 + i * 39;
        svg += S.t(16, y + 5, 'Çalışma ' + ['A', 'B', 'C'][i]) +
          ciz(S, x(v - .1), y, x(v + .1), y, 'basic', 2.5) +
          cubuk(S, x(v) - 5, y - 5, 10, 10, 'basic');
      });
      const m = x(.57), y = 169;
      return svg + ciz(S, 15, 143, S.w - 15, 143, 'line') + S.t(16, y + 5, 'Ortak tahmin') +
        S.cizgi([ [m-10,y], [m,y-7], [m+10,y], [m,y+7], [m-10,y] ], { renk: 'clin', dolgu: 'clin' }) +
        S.ok([ [x(0), 201], [x(1), 201] ]) + S.t((x(0) + x(1)) / 2, 230, 'Etki büyüklüğü', orta);
    }, metin: () => 'Kareler bağımsız çalışmaların tahminlerini, yatay çizgiler belirsizliği gösterir. Bu eşit ağırlıklı şemada ortak tahmin baklavanın merkezindedir. [[K6 s. 456]]',
  });

  VIZ.fk29_veri = el => sahne(el, 'Oran ve sıra ölçekleri', {
    secenek: sec('Ölçek', ['Ağırlık', 'Ağrı puanı']),
    ciz(S, t, p) {
      if (p.kip === 'Ağırlık') {
        const birim = (S.w - 94) / 3;
        return [1, 3].map((n, i) => {
          const y = 66 + i * 77;
          let s = S.t(24, y - 12, n * 40 + ' kg');
          for (let j = 0; j < n; j++) s += cubuk(S, 24 + j * birim, y, birim - 2, 28, 'basic');
          return s;
        }).join('');
      }
      let svg = '';
      for (let i = 0; i <= 5; i++) {
        const x = 27 + i * (S.w - 54) / 5, y = 105, renk = i === 2 || i === 4 ? 'clin' : 'muted';
        svg += S.daire(x, y, 18, { renk, dolgu: 'paper' }) + nokta(S,x-6,y-5,1.5,renk) + nokta(S,x+6,y-5,1.5,renk) +
          S.cizgi(ornekle(-1, 1, u => [x + 9*u, y+5+(1-u*u)*(5-2*i)], 16), { renk }) + S.t(x, 146, String(i), orta);
      }
      const pos = i => 27 + i * (S.w - 54) / 5;
      return svg + S.ok([ [pos(4), 166], [pos(2), 166] ], { renk: 'clin' }) + S.t(S.w/2, 212, 'İki sıra geriye', orta);
    }, metin: p => p.kip === 'Ağırlık' ? '120 kg, 40 kg’ın üç katıdır. Her parça aynı kütleyi temsil eder. [[K6 s. 457]]' :
      'Puan 4’ten 2’ye iner. Sıra değişimi ağrı şiddetinin yarıya indiğini göstermez. [[K6 s. 457–458]]',
  });

  const bicimler = {
    'Simetrik': x => can(x),
    'Sağa çarpık': x => can((x + 1.4) / (x < -1.4 ? .53 : 1.75)),
    'Sola çarpık': x => can((x - 1.4) / (x > 1.4 ? .53 : 1.75)),
    'İki tepeli': x => can((x+1.45)/.66) + .86*can((x-1.5)/.78),
    'Çok tepeli': x => .8*can((x+2.1)/.48) + can(x/.53) + .68*can((x-2.2)/.52),
  };
  function alan(S, X, Y, a, b, fn, renk) {
    return S.cizgi([ [X(a), Y(0)], ...ornekle(a,b,x => [X(x),Y(fn(x))]), [X(b),Y(0)] ],
      { dolgu: renk, renk, w: 1 });
  }
  VIZ.fk29_dagilim = el => grafik(el, 'Sıklık ve dağılımın biçimi', {
    secenek: sec('Dağılım', Object.keys(bicimler)), x: degerEkseni, y: siklikEkseni,
    ek(S,p,X,Y) {
      const fn = bicimler[p.kip];
      return alan(S,X,Y,-4,4,fn,'basic-soft') + S.cizgi(ornekle(-4,4,x => [X(x),Y(fn(x))]), { renk: 'basic', w: 3 });
    }, okuma: p => ({
      'Simetrik': 'Merkezin iki yanındaki sıklıklar birbirini yansıtır.',
      'Sağa çarpık': 'Tepe solda, uzun kuyruk yüksek değerler yönündedir.',
      'Sola çarpık': 'Tepe sağda, uzun kuyruk düşük değerler yönündedir.',
      'İki tepeli': 'İki ayrı değer çevresinde sıklık artar.',
      'Çok tepeli': 'Eğri boyunca ikiden çok yerel tepe görülür.',
    })[p.kip] + ' [[K6 s. 459]]',
  });

  VIZ.fk29_kutu = el => sahne(el, 'Sıralı ölçümler ve beş konum', {
    secenek: sec('Vurgulanan bölüm', ['Ortadaki yarı', 'Alt çeyrek', 'Üst çeyrek', 'Aralık']),
    ciz(S,t,p) {
      const x = v => 26 + v*(S.w-52);
      const veri = [0,.10,.15,.20,.23,.27,.34,.38,.43,.46,.49,.52,.55,.59,.63,.65,.69,.75,.8,.89,1];
      const q = [veri[0],veri[5],veri[10],veri[15],veri[20]];
      const sinir = {'Ortadaki yarı':[1,3], 'Alt çeyrek':[0,1], 'Üst çeyrek':[3,4], 'Aralık':[0,4]}[p.kip];
      const a = q[sinir[0]], b = q[sinir[1]];
      let svg = S.t(22,30,'Sıralı ölçümler') + ciz(S,x(0),65,x(1),65,'line');
      veri.forEach(v => { svg += nokta(S,x(v),65,3.4,v>=a && v<=b ? 'clin' : 'muted'); });
      q.forEach(v => { svg += ciz(S,x(v),76,x(v),132,'line',1.5,true); });
      return svg + ciz(S,x(0),141,x(1),141) + cubuk(S,x(q[1]),121,x(q[3])-x(q[1]),40,'basic-soft') +
        ciz(S,x(q[1]),121,x(q[1]),161,'basic') + ciz(S,x(q[3]),121,x(q[3]),161,'basic') +
        ciz(S,x(q[2]),121,x(q[2]),161,'ink',3) +
        [0,1].map(v => ciz(S,x(v),129,x(v),153)).join('') + ciz(S,x(a),185,x(b),185,'clin',4) +
        S.t(S.w/2,222,p.kip === 'Ortadaki yarı' ? 'Çeyrekler arası aralık' : p.kip,orta);
    }, metin: p => ({
      'Ortadaki yarı':'Kutu, alt ve üst çeyrek arasını kapsar. İç çizgi medyandır.',
      'Alt çeyrek':'Vurgulanan bölüm en küçük değerden alt çeyreğe uzanır.',
      'Üst çeyrek':'Vurgulanan bölüm üst çeyrekten en büyük değere uzanır.',
      'Aralık':'Bıyıkların uçları bu gösterimde en küçük ve en büyük ölçümlerdir.',
    })[p.kip] + ' [[K6 s. 458–459]]',
  });

  VIZ.fk29_normal = el => grafik(el, 'IQ dağılımında merkezî alan', {
    secenek: sec('Ortalamadan uzaklık', ['±1 SS','±1,96 SS','±2 SS','±3 SS']),
    x: { min:-3.6,max:3.6,ad:'IQ · ortalamadan uzaklık (SS)',adimlar:[-3,-2,-1,0,1,2,3] }, y: siklikEkseni,
    ek(S,p,X,Y) {
      const [z, yuzde] = normalAlan(p.kip);
      return alan(S,X,Y,-z,z,can,'basic-soft') + S.cizgi(ornekle(-3.6,3.6,x => [X(x),Y(can(x))]),{renk:'basic',w:3}) +
        [-z,z].map(v => ciz(S,X(v),Y(0),X(v),Y(can(v)),'clin',2)).join('') + S.t(X(0),Y(.45),'%' + yuzde,orta);
    }, okuma: p => 'Seçili sınırlar arasında gözlemlerin yaklaşık %' + normalAlan(p.kip)[1] + '’i yer alır. [[K6 s. 460–461]]',
  });
  function normalAlan(kip) {
    return {'±1 SS':[1,'68'], '±1,96 SS':[1.96,'95'], '±2 SS':[2,'95,4'], '±3 SS':[3,'99,7']}[kip];
  }

  VIZ.fk29_karar = el => grafik(el, 'Karar sınırı ve iki hata alanı', {
    secenek: sec('H₀ reddi için eşik',['Orta','Daha düşük','Daha yüksek']),
    x: {min:-4,max:6,ad:'Test istatistiği →'}, y:{min:0,max:1.32,ad:'Göreli sıklık'},
    ek(S,p,X,Y) {
      const esik = {'Orta':1,'Daha düşük':.4,'Daha yüksek':1.6}[p.kip];
      const alternatif = x => can(x-2);
      return alan(S,X,Y,esik,6,can,'clin-soft') + alan(S,X,Y,-4,esik,alternatif,'basic-soft') +
        S.cizgi(ornekle(-4,6,x => [X(x),Y(can(x))]),{renk:'clin',w:3}) +
        S.cizgi(ornekle(-4,6,x => [X(x),Y(alternatif(x))]),{renk:'basic',w:3,kesik:true}) +
        S.t(X(0),Y(1.06),'H₀',orta) + S.t(X(2),Y(1.06),'H₁',orta) +
        ciz(S,X(esik),Y(0),X(esik),Y(1.18),'muted',1.5) + S.t(X(esik),Y(1.21),'Eşik',orta) +
        S.t(X(esik)-7,Y(.044),'β',sag) + S.t(X(esik)+7,Y(.044),'α');
    }, okuma: p => (p.kip === 'Daha düşük' ? 'Eşik sola kayınca yanlış pozitif alanı (α) büyür, yanlış negatif alanı (β) küçülür.' :
      p.kip === 'Daha yüksek' ? 'Eşik sağa kayınca α küçülür, β büyür.' : 'Eşiğin sağında H₀ altındaki alan α, solunda H₁ altındaki alan β’dır.') + ' [[K6 s. 463–465]]',
  });

  VIZ.fk29_guc = el => sahne(el, 'Hedef fark ve toplam örneklem', {
    param: [{id:'gun',ad:'Hedef süre',min:90,max:98,adim:8,deger:90,birim:'gün'}],
    ciz(S,t,p) {
      const x = v => 26 + (S.w-70)*v/2474;
      let svg = S.t(26,28,'Hedef fark') + S.t(S.w-24,28,'Toplam kişi',sag);
      [98,2474].forEach((n,i) => {
        const y = 68 + i*76, secili = p.gun === (i ? 98 : 90);
        svg += S.t(26,y,(i ? '2' : '10') + ' gün') + S.t(S.w-24,y,tr(n),sag) +
          ciz(S,26,y+19,x(2474),y+19,'line',3) + ciz(S,26,y+19,x(n),y+19,secili ? 'clin' : 'muted',6) +
          nokta(S,x(n),y+19,6,secili ? 'clin' : 'muted');
      });
      return svg + S.t(S.w/2,216,'Başlangıç süresi · 100 gün',orta);
    }, metin: p => (p.gun===90 ? '10 günlük fark için iki kolda toplam 98 kişi gerekir (kol başına 49).' :
      '2 günlük farkı saptamak için hesaplanan toplam örneklem 2474 kişidir.') + ' [[K6 s. 470–471]]',
  });

  const inhaler = kip => kip === 'Belirgin ayrışma' ? [ [100,20],[2,20] ] : [ [10,20],[5,30] ];
  VIZ.fk29_inhaler = el => grafik(el, 'PEFR değişiminin dağılımı', {
    secenek: sec('Deneme sonucu',['Belirgin ayrışma','Örtüşme']),
    x:{min:-90,max:175,ad:'PEFR değişimi',adimlar:[0,50,100,150]}, y:{min:0,max:.027,ad:'Olasılık yoğunluğu'},
    egriler: ['basic','clin'].map((renk,i) => ({ renk, kesik:!!i, f:(x,p) => yogunluk(x,...inhaler(p.kip)[i]) })),
    ek(S,p,X,Y) {
      return inhaler(p.kip).map(([m,ss],i) => {
        const renk = i ? 'clin' : 'basic', y = yogunluk(m,m,ss);
        return ciz(S,X(m),Y(0),X(m),Y(y),renk,1,true) +
          S.t(X(m),Y(y)-10,i ? 'Plasebo' : 'İlaç',{a:'middle',renk,c:'b'});
      }).join('');
    }, okuma: p => (p.kip === 'Örtüşme' ? 'İlaç 10 ± 20, plasebo 5 ± 30 (ortalama ± SS). Daha geniş plasebo eğrisi ilaç grubuyla örtüşür (p = 0,16).' :
      'İlaç 100 ± 20, plasebo 2 ± 20 (ortalama ± SS). Eğriler aynı genişliktedir ve merkezleri ayrıdır (p &lt; 0,0001).') + ' [[K6 s. 466–467]]',
  });

  VIZ.fk29_sprey = el => sahne(el, 'Aynı risk ekseninde iki grup', {
    secenek: sec('Örneklem',['20 000 fok','100 fok']),
    ciz(S,t,p) {
      const buyuk = p.kip === '20 000 fok', n = buyuk ? 10000 : 50;
      const sayilar = buyuk ? [680,600] : [4,2], x = v => 29 + v*(S.w-65)/8;
      let svg = '';
      const risk = sayilar.map(v => 100*v/n);
      sayilar.forEach((v,i) => {
        const y = 59+i*70, renk = i ? 'clin' : 'basic';
        svg += S.t(22,y-18,(i ? 'Sprey' : 'Plasebo')+' · '+tr(v)+' / '+tr(n)) +
          ciz(S,x(0),y,x(8),y,'line',2) + nokta(S,x(risk[i]),y,6,renk) +
          ciz(S,x(risk[i]),y+8,x(risk[i]),171,renk,1,true);
      });
      svg += ciz(S,x(risk[1]),171,x(risk[0]),171,'ink',3);
      return svg + ciz(S,x(0),194,x(8),194,'muted') +
        [0,2,4,6,8].map(v => ciz(S,x(v),191,x(v),198) + S.t(x(v),216,'%'+v,orta)).join('') +
        S.t(S.w/2,234,'Risk farkı · '+tr(risk[0]-risk[1])+' yüzde puan',orta);
    }, metin: p => (p.kip === '20 000 fok' ? 'Saldırı riski plaseboda %6,8, spreyde %6,0’dır (p = 0,02).' :
      'Saldırı riski plaseboda %8, spreyde %4’tür. Küçük örneklemde p = 0,4 bulunur.') + ' [[K6 s. 468–469]]',
  });

  // Şematik koordinatlar: kalıntıyı yaş eksenine dikleştirerek r = 0,6 elde et.
  const yas = Array.from({length:72},(_,i) => (i-35.5)/21);
  const sum = a => a.reduce((s,v) => s+v,0);
  let tohum = 29;
  const gurultu = yas.map(() => {
    tohum = (Math.imul(tohum, 1664525) + 1013904223) >>> 0;
    return tohum / 4294967296 - 0.5;
  });
  const ort = sum(gurultu)/yas.length, xx = sum(yas.map(x => x*x));
  const egim = sum(yas.map((x,i) => x*(gurultu[i]-ort)))/xx;
  const kalan = gurultu.map((v,i) => v-ort-egim*yas[i]);
  const olcek = Math.sqrt(xx/sum(kalan.map(v => v*v)));
  VIZ.fk29_kulak = el => grafik(el, 'Boya göre düzeltilmiş kulak uzunluğu ve yaş', {
    secenek: sec('Gösterim',['Noktalar ve doğru','Yalnız noktalar']),
    x:{min:-1.9,max:1.9,ad:'Yaş →'}, y:{min:-3.1,max:3.1,ad:'Düzeltilmiş kulak uzunluğu'},
    ek(S,p,X,Y) {
      const bulut = yas.map((x,i) => nokta(S,X(x),Y(.6*x+.8*kalan[i]*olcek),3,'basic')).join('');
      return bulut + (p.kip==='Yalnız noktalar' ? '' : ciz(S,X(-1.7),Y(-1.02),X(1.7),Y(1.02),'clin',3)) +
        S.t(X(-1.7),Y(2.55),'r = 0,6',{c:'b'});
    }, okuma: () => 'Yaş arttıkça boya göre düzeltilmiş kulak uzunluğu artma eğilimindedir. Çalışmada bildirilen r = 0,6’dır. [[K6 s. 469–470]]',
  });

  const olculer = {
    'Duyarlılık':[30,5,'Tüpü çekenler','Deliryum var'],
    'Özgüllük':[45,20,'Tüpü çekmeyenler','Deliryum yok'],
    'PPV':[30,20,'Deliryum var','Tüpü çekti'],
    'NPV':[45,5,'Deliryum yok','Tüpü çekmedi'],
  };
  VIZ.fk29_tup = el => sahne(el,'Yüz hastadan pay ve paydaya', {
    secenek: sec('Ölçü',Object.keys(olculer)),
    ciz(S,t,p) {
      const [a,b,grup,sonuc] = olculer[p.kip], adim = Math.min(18,(S.w-42)/20);
      let svg = S.t(20,30,'Payda · '+grup+' ('+(a+b)+')');
      for (let i=0;i<100;i++) {
        const x = (S.w-19*adim)/2 + (i%20)*adim, y=64+Math.floor(i/20)*20;
        svg += S.daire(x,y,adim*.32,{renk:i<a ? 'clin' : i<a+b ? 'basic' : 'line',
          dolgu:i<a ? 'clin' : i<a+b ? 'basic-soft' : 'paper',w:1.6});
      }
      return svg + S.t(20,184,'Pay · '+sonuc+' ('+a+')') + S.t(20,221,a+' / '+(a+b)+' ≈ %'+tr(100*a/(a+b)),{c:'b'});
    }, metin: p => 'Koyu dolgu payı, iki renk birlikte paydayı gösterir. Her işaret bir hastadır. [[K6 s. 471–472]]',
  });
})();
