(function () {
  'use strict';
  const VIZ = window.VIZ;

  // Üç olgudan biri seçildiğinde karar ağacının tamamı görünür kalır.
  function kararAgaci(el, veri) {
    return SEKIL.adim(el, {
      baslik: veri.baslik, vb: [640, 348], vbDar: [380, 360], oto: false,
      adimlar: veri.olgular.map(([ad, metin]) => ({ ad, metin })),
      ortak(S, secim) {
        const merkez = S.w / 2, sol = S.w * .245, sag = S.w - sol;
        const yari = S.dar ? 87 : 110, dy = 42;
        const ortala = { a: 'middle', c: 'b k', lh: 16 };
        function karar(x, y, satir, etkin) {
          const renk = etkin ? 'accent' : 'muted';
          return S.cizgi([ [x, y - dy], [x + yari, y], [x, y + dy], [x - yari, y], [x, y - dy] ],
            { renk, dolgu: etkin ? 'accent-soft' : 'paper' })
            + S.t(x, y - 3, satir, ortala);
        }
        function dal(x, y, hedef, bitis, ad, etkin) {
          const renk = etkin ? 'accent' : 'muted';
          return S.ok([ [x, y], [x, y + 13], [hedef, y + 13], [hedef, bitis] ],
            { renk, w: etkin ? 3.4 : 1.4 })
            + S.t(hedef + (hedef < x ? 10 : -10), y + 34, ad,
              { a: hedef < x ? 'start' : 'end', c: 'k', renk });
        }
        function sonuc(x, y, satir, etkin) {
          return S.kutu(x - yari, y, 2 * yari, 48, {
            yazi: satir, yc: 'b k', lh: 16, renk: etkin ? 'accent' : 'line',
            dolgu: etkin ? 'accent-soft' : 'paper', r: 16
          });
        }
        return karar(merkez, 50, veri.sorular[0], true)
          + dal(merkez, 92, sol, 150, veri.dallar[0], secim === 0)
          + dal(merkez, 92, sag, 138, veri.dallar[1], secim !== 0)
          + sonuc(sol, 151, veri.sonuclar[0], secim === 0)
          + karar(sag, 181, veri.sorular[1], secim !== 0)
          + dal(sag, 223, sol, 288, veri.dallar[2], secim === 1)
          + S.ok([ [sag, 223], [sag, 288] ], {renk: secim === 2 ? 'accent' : 'muted', w: secim === 2 ? 3.4 : 1.4})
          + S.t(sag + 10, 263, veri.dallar[3], {c:'k'})
          + sonuc(sol, 290, veri.sonuclar[1], secim === 1)
          + sonuc(sag, 290, veri.sonuclar[2], secim === 2);
      }
    });
  }

  VIZ.lt02_tani = (el) => kararAgaci(el, {
    baslik: 'ROSC sonrası koroner anjiyografi ve BT kararı',
    sorular: [ ['Acil KAG', 'endikasyonu?'], ['KAG’da sorumlu', 'lezyon var mı?'] ],
    dallar: ['Hayır', 'Evet', 'Hayır', 'Evet'],
    sonuclar: [ ['Baş–pelvis BT’yi', 'değerlendir'], ['Baş–pelvis BT', 've BTPA çek'], ['Gerekiyorsa', 'PKİ uygula'] ],
    olgular: [
      ['Koroner dışı neden', 'Arrest öncesi bulgular koroner dışı bir nedeni düşündürüyorsa pulmoner anjiyografiyi de içeren çift fazlı BT ile baştan pelvise kadar inceleyin. [[L02 s. 4–5]]'],
      ['KAG’da neden yok', 'Belirgin ST yükselmesi veya akut koroner oklüzyon için yüksek şüphe acil KAG’a yöneltir. Sorumlu lezyon bulunamazsa baş–pelvis BT ve BTPA çekin. [[L02 s. 4–5]]'],
      ['Sorumlu lezyon', 'Kalıcı ST yükselmesiyle kardiyak neden düşünülen hastada acil kateter laboratuvarı değerlendirmesi ve gerekiyorsa primer perkütan koroner girişim uygulanır. [[L02 s. 4–5]]']
    ]
  });

  VIZ.lt02_hemodinami = (el) => SEKIL.grafik(el, {
    baslik: 'Koruyucu ventilasyonda tidal hacim aralığı',
    vb: [640, 310], vbDar: [380, 300],
    x: { min: 40, max: 100, ad: 'İdeal vücut ağırlığı (kg)', adimlar: [40, 60, 80, 100] },
    y: { min: 0, max: 900, ad: 'Tidal hacim (mL)', adimlar: [0, 200, 400, 600, 800] },
    param: [{id: 'kg', ad: 'Örnek ideal ağırlık', min: 40, max: 100, adim: 1, deger: 70, birim: 'kg'}],
    egriler: [
      { f: x => 6 * x, renk: 'basic', kesik: true },
      { f: x => 8 * x, renk: 'clin' }
    ],
    dikey: p => [{x: p.kg}],
    ek(S, p, X, Y) {
      return S.cizgi([ [X(40), Y(240)], [X(100), Y(600)], [X(100), Y(800)], [X(40), Y(320)] ],
        {renk: 'none', dolgu:'accent-soft', soluk:true})
        + S.t(X(60), Y(480) - 10, '8 mL/kg', {a:'end', c:'b k', renk:'clin'})
        + S.t(X(60), Y(360) + 24, '6 mL/kg', {c:'b k', renk:'basic'});
    },
    noktalar: p => [{x:p.kg, y:6*p.kg, renk:'basic'}, {x:p.kg, y:8*p.kg, renk:'clin'}],
    okuma: p => 'İdeal ağırlığı ' + p.kg + ' kg olan örnek hastada 6–8 mL/kg hedefi, soluk başına <b>' + 6*p.kg + '–' + 8*p.kg + ' mL</b> tidal hacme karşılık gelir. [[L02 s. 4, 6]]'
  });

  VIZ.lt02_prognoz = (el) => kararAgaci(el, {
    baslik:'Karıştırıcılar dışlandıktan sonra ≥72 saatte GKS-M ≤5 olan hastada prognoz',
    sorular: [ ['≥2 olumsuz', 'belirteç?'], ['≥1 olumlu', 'belirteç?'] ],
    dallar:['Evet','Hayır','Evet','Hayır'],
    sonuclar: [ ['Kötü sonuç', 'çok olası'], ['İyi sonuç', 'olası'], ['Belirsiz · izle,', 'yeniden değerlendir'] ],
    olgular: [
      ['Olumsuz bulgular','Karıştırıcılar dışlandıktan sonra ≥72 saatte GKS-M ≤5 ise altı olumsuz belirteçten en az ikisinin birlikteliği kötü nörolojik sonucu çok olası kılar. Bulgular çelişiyorsa testleri yeniden değerlendirin. [[L02 s. 8–9, 29–30]]'],
      ['Olumlu bulgu','İki olumsuz belirteç yoksa GKS-M 4–5, ilk 72 saatte sürekli normal voltajlı EEG veya NSE ≤17 µg/L ya da 2–7. gün MRG’de difüzyon değişikliği olmaması iyi sonucu destekler. [[L02 s. 9]]'],
      ['Yetersiz bulgu','İki olumsuz belirteç bir arada bulunmuyorsa ve olumlu belirteç de saptanmamışsa nörolojik sonuç belirsizdir. İzleme ve yeniden değerlendirmeye devam edilir. [[L02 s. 9]]']
    ]
  });

  VIZ.lt02_uzun = (el) => kararAgaci(el, {
    baslik:'ROSC sonrası komada organ bağışı değerlendirmesine giden yollar',
    sorular: [ ['Beyin ölümü', 'bulguları?'], ['Bağımsız', 'WLST kararı?'] ],
    dallar:['Evet','Hayır','Hayır','Evet'],
    sonuclar: [ ['Tanıyı doğrula,', 'bağışı değerlendir'], ['Klinik izleme', 'devam et'], ['Dolaşımsal ölümde', 'bağışı değerlendir'] ],
    olgular: [
      ['Beyin ölümü şüphesi','Karıştırıcılar dışlandığında beyin ölümü bulguları herhangi bir zamanda araştırılabilir. Yerel mevzuata göre klinik gözlem ve gerekli doğrulama testlerinden sonra ölüm doğrulanırsa bağış değerlendirilir. [[L02 s. 9, 34]]'],
      ['Yaşam desteği sürüyor','Beyin ölümü bulgusu yoksa nörolojik prognoz kendi algoritmasıyla değerlendirilir. Yaşam desteğinin çekilmesi ayrı bir karardır. [[L02 s. 8–9, 34]]'],
      ['Yaşam sonu bakımı','Nörolojik ölüm ölçütlerini karşılamayan hastada yaşam desteğinin çekilmesine bağımsız olarak karar verilmişse, dolaşımsal ölüm gerçekleştiğinde yerel kurallara göre bağış değerlendirilir. [[L02 s. 9, 34]]']
    ]
  });

  VIZ.lt02_yenilik = (el) => SEKIL.cizim(el, {
    baslik:'Parmak probuyla oksijen satürasyonu izlemi',
    giris:'Probun ölçüm bölgesini inceleyin. ROSC sonrası oksijen titrasyonu için güvenilir bir SpO₂ ölçümü veya arter kan gazı gerekir. [[L02 s. 4]]',
    gorunumler:[{ad:'Parmak probu', resim:'img/literatur/02-oksimetre.webp', en:1024, boy:512, kirp:[370,86,595,315],
      noktalar:[
        {x:714,y:201,ad:'Işık kaynağı',metin:'Güvenilir ölçüm elde edilene kadar %100 veya mevcut en yüksek inspiratuvar oksijen kullanılır. [[L02 s. 4]]'},
        {x:714,y:306,ad:'Karşı yüzeydeki algılayıcı',metin:'Düşük kan akımı oksimetre sinyalinin niteliğini azaltabilir. [[L02 s. 4]]'},
        {x:651,y:251,ad:'Ölçüm yapılan parmak',metin:'Koyu tenli kişilerde SpO₂ gerçek arteriyel satürasyonu olduğundan yüksek gösterebilir. Güvenilir ölçümle hedef %94–98’dir. [[L02 s. 3–4]]'}
      ]}]
  });

  VIZ.lt02_sicaklik = (el) => SEKIL.cizim(el, {
    baslik:'Yüzey pediyle sıcaklık kontrolü',
    giris:'Sıcaklık probundan denetim ünitesine ve yüzey pedine uzanan geri besleme döngüsünü inceleyin. [[L02 s. 7, 18–19]]',
    gorunumler:[{ad:'Yüzey sistemi',resim:'img/literatur/02-sicaklik.webp',en:1024,boy:525,
      noktalar:[
        {x:522,y:486,ad:'Çekirdek sıcaklık probu',metin:'Sürekli ölçüm, cihazın hedef sıcaklıkla hastanın sıcaklığı arasındaki farkı izlemesini sağlar. [[L02 s. 7, 18–19]]'},
        {x:161,y:120,ad:'Denetim ünitesi',metin:'Soğutma cihazı kullanıldığında sürekli sıcaklık ölçümüne dayanan geri beslemeli bir sistem önerilir. [[L02 s. 7]]'},
        {x:806,y:267,ad:'Yüzey pedi',metin:'Yüzeyden sıcaklık kontrolü, komada ateşi önlemek için kullanılabilecek yöntemlerden biridir. [[L02 s. 7, 18–19]]'}
      ]}]
  });
})();
