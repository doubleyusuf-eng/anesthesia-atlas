(function () {
  'use strict';
  const VIZ = window.VIZ;
  const boyut = {vb: [480, 206], vbDar: [330, 206]};
  const merkez = {a: 'middle', c: 'b'};
  const secenek = (ad, liste) => ({id: 'kip', ad, liste: liste.map((ad, i) => ({ad, d: String(i)}))});

  // Her seçimde bulgudan klinik karara giden üç basamak birlikte değişir.
  function yol(el, baslik, yollar) {
    return SEKIL.sahne(el, {...boyut, baslik, secenek: secenek(baslik, yollar.map(y => y[0])),
      ciz(S, t, p) {
        const x = S.w / 2;
        const satir = yollar[p.kip];
        return ['basic', 'clin', 'accent'].map((renk, i) => {
          const y = 8 + i * 68;
          const ok = i ? S.ok([ [x, y - 23], [x, y - 3] ], {renk: 'muted'}) : '';
          return ok + S.kutu(x - 151, y, 302, 42, {renk, dolgu: renk + '-soft', yazi: satir[i + 1]});
        }).join('');
      },
      metin: p => yollar[p.kip][4]
    });
  }

  VIZ.kl23a_secim = el => yol(el, 'Hasta özelliği', [
    ['Ek hastalık', 'Genel anestezi riski', 'Birden çok ek hastalık', 'Rejyonal tekniği değerlendir', 'Genel anestezi riski yüksekse rejyonal tekniğin yararları daha ağır basabilir. [[K7 s. 1863]]'],
    ['Opioid intoleransı', 'Opioide bağlı sorunlar', 'Apne veya bulantı riski', 'Opioid gereksinimini azalt', 'Obstrüktif uyku apnesi veya bulantı riski yüksek hastada opioid tüketimini azaltan analjezi yararlı olabilir. [[K7 s. 1863]]'],
    ['Uzamış ağrı', 'Ağrının beklenen süresi', 'Tek enjeksiyonu aşan ağrı', 'Perinöral infüzyonu düşün', 'Tek enjeksiyonun etkisi geçtikten sonra oral ilaçlarla giderilemeyecek ağrı bekleniyorsa kateter düşünülebilir. [[K7 s. 1873]]']
  ]);

  VIZ.kl23a_harita = el => yol(el, 'Cerrahi saha', [
    ['Omuz', 'Omuz ve proksimal humerus', 'İnterskalen yaklaşım', 'Frenik sinir etkilenebilir', 'Aynı tarafta frenik blok hemen her zaman gelişir; solunum rezervi ve karşı diyafragmanın işlevi önemlidir. [[K7 s. 1860–1861]]'],
    ['Medial kol', 'Dirsek üstünde medial kol', 'Brakiyal pleksus bloğu', 'T2 alanını ayrıca değerlendir', 'Brakiyal pleksus bloğu interkostobrakiyal alanı korur; medial üst kol cerrahisinde alan bloğu eklenebilir. [[K7 s. 1861]] [[K7 s. 1866]]'],
    ['Medial ayak bileği', 'Ayak ve ayak bileği', 'Popliteal siyatik blok', 'Safen alanını kontrol et', 'Siyatik blok medial bacak ve ayak bileğini kapsamaz; safen veya femoral blok diz altındaki anesteziyi tamamlar. [[K7 s. 1862]]']
  ]);

  VIZ.kl23a_risk = el => yol(el, 'Klinik bulgu', [
    ['Parestezi', 'Blok sonrası hafif parestezi', 'Subjektif duyu azalması', 'Bilgilendir ve aralıklı izle', 'Bu hafif yakınmalar çoğu zaman kendiliğinden geriler. [[K7 s. 1864–1865]]'],
    ['Motor kayıp', 'Süren motor kayıp', 'Cerrahi ekiple görüş', 'Nörolojik incelemeyi düşün', 'Duyunun tümden kaybı ve şiddetli ağrı da nöroloji görüşü ve sinir iletim çalışması gerektirebilir. [[K7 s. 1865]]'],
    ['Kollaps', 'Toksisiteye bağlı kollaps', 'Yardım çağır ve KPR başlat', 'Azaltılmış adrenalin ve lipid', 'Adrenalini kademeli verin, intravenöz lipid emülsiyonu uygulayın; diğer önlemler başarısızsa kardiyopulmoner baypasa hazırlanın. [[K7 s. 1865]]']
  ]);

  VIZ.kl23a_uyari = el => yol(el, 'Motor yanıt hangi akımda?', [
    ['0,2 mA altında', 'Motor yanıt < 0,2 mA', 'İntranöral konum kuşkusu', 'Kesin yerleşim ölçütü yok', 'Bu eşikteki kasılmanın iğne ucunun sinir içinde olduğunu gösterdiğine ilişkin kanıt sınırlıdır. [[K7 s. 1868]]'],
    ['0,2–0,5 mA', 'Motor yanıt 0,2–0,5 mA', 'Sık kullanılan enjeksiyon aralığı', 'Bölünmüş dozlar ve aspirasyon', 'Çoğu uygulayıcı bu aralıkta motor yanıt aldığında lokal anesteziği verir; erişkinde çoğu blokta toplam hacim 30–40 mL’dir. [[K7 s. 1868]]'],
    ['0,5 mA ölçütü', 'Motor yanıt için < 0,5 mA', 'Yaygın kullanılan hedef', 'Her blok için kanıt sınırlı', 'İğnenin daha düşük akımda yanıt alınana dek yönlendirilmesi yaygındır; tek bir akım tüm girişimler için doğrulanmamıştır. [[K7 s. 1868]]']
  ]);

  VIZ.kl23a_kollaps = el => SEKIL.adim(el, {
    ...boyut, baslik: 'Sistemik toksisiteye bağlı kollapsta kararlar', oto: false,
    adimlar: [
      ['Tanı', 'Nöbet veya kollaps', 'Sistemik toksisiteyi tanı', 'Lokal anesteziğin damar içine verilmesi veya damar çevresinden emilmesiyle nöbet ya da dolaşım kollapsı gelişebilir. [[K7 s. 1865]] Destek önlemlerini hemen başlatın. [[K7 s. 1865]]'],
      ['Destek', 'Dolaşım kollapsı', 'Yardım ve resüsitasyon', 'Kardiyovasküler kollapsta yardım çağırın ve kardiyopulmoner resüsitasyona başlayın. [[K7 s. 1865]]'],
      ['İlaç seçimi', 'Azaltılmış adrenalin dozları', 'İntravenöz lipid emülsiyonu', 'Adrenalini azaltılmış dozlarda kademeli verin ve intravenöz lipid emülsiyonunu infüze edin. [[K7 s. 1865]]'],
      ['Kaçınılacak ilaçlar', 'Antiaritmik olarak lidokain', 'Beta bloker, KKB, vazopressin', 'Lidokaini antiaritmik olarak kullanmaktan, beta blokerlerden, kalsiyum kanal blokerlerinden ve vazopressinden kaçının. [[K7 s. 1865]]'],
      ['Yanıtsız kollaps', 'Diğer önlemler başarısız', 'Baypas için hazırlık', 'Diğer girişimlere karşın kollaps sürüyorsa kardiyopulmoner baypas için hazırlanın. [[K7 s. 1865]]']
    ].map(([ad, bulgu, eylem, metin]) => ({ad, metin, ciz(S) {
      const x = S.w / 2;
      return S.kutu(x-149,26,298,44,{yazi:bulgu,renk:'clin',dolgu:'clin-soft'}) +
        S.ok([ [x,75], [x,108] ],{renk:'muted'}) +
        S.kutu(x-149,116,298,46,{yazi:eylem,renk:'accent',dolgu:'accent-soft'});
    }}))
  });

  VIZ.kl23a_problar = el => SEKIL.cizim(el, {
    baslik: 'Lineer ve konveks ultrason probları',
    giris: 'Temas yüzünü seçerek iğneden dönen ses ile prob geometrisi arasındaki ilişkiyi inceleyin. [[K7 s. 1869–1870]]',
    gorunumler: [{ad: 'Temas yüzleri', resim: 'img/klinik/23a-problar.webp', en: 1024, boy: 683,
      noktalar: [
        {x: 280, y: 62, ad: 'Lineer dizi', metin: 'Lineer prob görüntü geometrisini korur; iğne dik ilerlediğinde iğnenin görünürlüğü azalır. [[K7 s. 1869]]'},
        {x: 682, y: 30, ad: 'Konveks dizi', metin: 'Derin hedefte eğri dizi, dik ilerleyen iğneden daha fazla sesin proba dönmesini sağlayabilir. [[K7 s. 1869–1870]]'}
      ]}]
  });

  VIZ.kl23a_duzlem = el => SEKIL.sahne(el, {...boyut, baslik: 'İğne ile ses düzleminin kesişimi (şematik)',
    secenek: secenek('İğne yaklaşımı', ['Düzlem içi', 'Düzlem dışı']),
    ciz(S, t, p) {
      const x = S.w / 2;
      const ic = p.kip === '0';
      let resim = S.kutu(12, 38, S.w - 24, 151, {renk: 'line', dolgu: 'paper'}) +
        S.t(x, 24, 'Ses düzlemindeki görüntü', merkez) +
        S.daire(x + 31, 127, 23, {renk: 'basic', dolgu: 'basic-soft'});
      for (const [dx, dy] of [ [-8,-6], [7,-7], [0,7] ]) {
        resim += S.daire(x + 31 + dx, 127 + dy, 4, {renk: 'basic', dolgu: 'basic'});
      }
      return resim + (ic ? S.cizgi([ [x-115,55], [x+6,113] ], {renk:'accent',w:5}) :
        S.daire(x+6,113,5,{renk:'accent',dolgu:'accent'})) +
        S.t(x-60, 142, ic ? 'İğne gövdesi' : 'Kesişim', merkez) + S.t(x+31, 175, 'Sinir', merkez);
    },
    metin: p => p.kip === '0' ? 'İğne ses düzlemi boyunca ilerler; gövdeyi hedefe yaklaşırken izlemek mümkündür. [[K7 s. 1869–1870]]' :
      'İğne ses düzlemini keser; kesişim görüntüsü tek başına gövdenin tüm seyrini göstermez. [[K7 s. 1869–1870]]'
  });

  VIZ.kl23a_kateter = el => SEKIL.cizim(el, {
    baslik: 'Perinöral kateterin perkütan seyri',
    giris: 'Kateteri cilt girişinden sinirin yanındaki ucuna kadar izleyin. [[K7 s. 1871–1872]]',
    gorunumler: [{ad: 'Doku kesiti', resim: 'img/klinik/23a-kateter.webp', en: 1024, boy: 683,
      noktalar: [
        {x: 162, y: 186, ad: 'Cilt girişi', metin: 'Kateter perkütan olarak yerleştirilir. [[K7 s. 1871–1872]]'},
        {x: 654, y: 455, ad: 'Kateter ucu', metin: 'Lokal anestezik sinire komşu kateterden verilerek bloğun süresi uzatılır. [[K7 s. 1871–1872]]'},
        {x: 900, y: 484, ad: 'Periferik sinir', metin: 'Hedef, kateter ucunun periferik sinirin yanında kalmasıdır. [[K7 s. 1871–1872]]'}
      ]}]
  });

  VIZ.kl23a_fasya = el => SEKIL.sahne(el, {...boyut, baslik: 'Perinöral ve fasyal yayılım',
    secenek: secenek('Lokal anesteziğin hedefi', ['Sinir çevresi', 'Fasyal plan']),
    ciz(S, t, p) {
      const plan = p.kip === '1', x = S.w / 2;
      let resim = S.t(x, 24, plan ? 'Plan boyunca yayılım' : 'Tek sinir çevresinde yayılım', merkez);
      for (const y of [65, 145]) {
        resim += S.cizgi([ [15,y], [S.w-15,y] ], {renk:'muted',w:3});
      }
      resim += plan ? S.kutu(24,77,S.w-48,55,{renk:'clin',dolgu:'clin-soft',r:24}) :
        S.daire(x,105,27,{renk:'clin',dolgu:'clin-soft'});
      for (const konum of [.23,.5,.77]) {
        resim += S.daire(S.w*konum,105,11,{renk:'basic',dolgu:'basic'});
      }
      return resim + S.t(x,178,'Şematik · daireler: plandaki sinirler',merkez);
    },
    metin: p => p.kip === '0' ? 'Doğrudan çevresine enjeksiyon yapıldığında belirli siniri bloke etme olasılığı daha yüksektir. [[K7 s. 1874]]' :
      'Plana verilen yüksek hacim birden çok sinire ulaşabilir; belirli bir sinirde bloğun başarısı daha az öngörülebilir. [[K7 s. 1874]]'
  });
})();
