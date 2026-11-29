(function () {
  'use strict';
  const VIZ = window.VIZ;
  // Bulgudan yoruma ve klinik sonuca giden seçili dalı gösterir.
  function karar(el, baslik, soru, dallar) {
    return SEKIL.sahne(el, {
      baslik, vb: [560, 214], vbDar: [320, 214],
      secenek: { id: 'bulgu', ad: soru, liste: dallar.map((dal, i) => ({ ad: dal.ad, d: String(i) })) },
      ciz(S, t, p) {
        const dal = dallar[p.bulgu], orta = S.w / 2;
        const kutu = (y, yazi, renk) => S.kutu(14, y, S.w - 28, 46, { yazi, renk, dolgu: renk + '-soft' });
        const ok = y => S.ok([ [orta, y], [orta, y + 20] ], { renk: 'muted' });
        return kutu(5, dal.bulgu, 'basic') + ok(52) + kutu(75, dal.yorum, 'accent') +
          ok(122) + kutu(145, dal.sonuc, 'clin');
      },
      metin: p => dallar[p.bulgu].metin,
    });
  }

  VIZ.ag01d_dagilim = el => karar(el, 'Diyabetik nöropatide tutulum', 'Dağılım seçin', [
    { ad:'Simetrik', bulgu:'Eldiven-çorap dağılımı', yorum:'Periferik polinöropati', sonuc:'Duyu kaybı → tekrarlayan travma',
      metin:'Gece artabilen ağrıya parestezi veya dizestezi eşlik eder ve propriosepsiyon kaybı yürüyüşü bozabilir. [[K7 s. 2017]]' },
    { ad:'Fokal', bulgu:'Ani düşük ayak veya düşük el', yorum:'Tek periferik sinir tutulumu', sonuc:'Çoğu kez birkaç haftalık seyir',
      metin:'Diyabetik mononöropati kraniyal sinir felci şeklinde de ortaya çıkabilir. [[K7 s. 2017]]' },
    { ad:'Otonom', bulgu:'Gecikmiş mide boşalması', yorum:'Otonom nöropati', sonuc:'Ortostatik hipotansiyon eşlik edebilir',
      metin:'İshal ve özofagus motilitesinde bozukluk da otonom tutulumla ilişkilidir. [[K7 s. 2017]]' },
  ]);

  VIZ.ag01d_tip = el => karar(el, 'CRPS tipini belirleyin', 'Belgelenmiş sinir hasarı', [
    { ad:'Yok', bulgu:'Yanıcı bölgesel ağrı ve allodini', yorum:'Belgelenmiş sinir hasarı yok', sonuc:['CRPS tip 1','Refleks sempatik distrofi'],
      metin:'Tip 1 ve tip 2’de otonom bulgular ile tedaviye yanıt benzerdir. [[K7 s. 2017–2018]]' },
    { ad:'Var', bulgu:'Yanıcı bölgesel ağrı ve allodini', yorum:'Sinir hasarı belgelenmiş', sonuc:'CRPS tip 2 · kozalji',
      metin:'Büyük sinir travması sonrası kozaljide vazomotor ve sudomotor bozukluklar ağrıya eşlik edebilir. [[K7 s. 2018]]' },
  ]);

  const donemler = [
    { ad:'Öncü ağrı', zaman:'48–72 saat önce', metin:'Arka kök gangliyonunda latent kalan virüs yeniden etkinleştiğinde ağrı sıklıkla döküntüden önce başlar. [[K7 s. 2019]]' },
    { ad:'Döküntü', zaman:'1–2 hafta', metin:'Veziküllerin dermatomal dağılımı tipiktir ve antiviral tedavi döküntünün süresini kısaltır. [[K7 s. 2019–2020]]' },
    { ad:'Olası nevralji', zaman:'Aylar–yıllar', metin:'Döküntü iyileştikten sonra süren şiddetli radiküler ağrı PHN ile uyumludur. [[K7 s. 2020]]' },
  ];
  VIZ.ag01d_seyir = el => SEKIL.adim(el, {
    baslik:'Zosterin klinik seyri', vb:[520,192], vbDar:[320,192], oto:false,
    adimlar:donemler,
    ortak(S, secili) {
      const y = i => 33 + i * 61;
      let svg = S.cizgi([ [26,y(0)], [26,y(2)] ], { renk:'line', w:3 });
      donemler.forEach((d, i) => {
        const renk = i === secili ? 'accent' : 'muted';
        svg += S.daire(26,y(i),8,{ renk, dolgu:i === secili ? 'accent' : 'paper' }) +
          S.t(49,y(i)-3,d.ad,{ c:'b', renk }) + S.t(49,y(i)+19,d.zaman);
      });
      return svg;
    },
  });

  VIZ.ag01d_atak = el => karar(el, 'Baş ağrısı örüntüleri', 'Ağrıyı seçin', [
    { ad:'Bant gibi', bulgu:'Sıkıştırıcı · sıklıkla iki taraflı', yorum:'Saatler–günler · boyun gerginliği', sonuc:'Gerilim tipi baş ağrısı',
      metin:'Şiddeti yavaşça artan ve dalgalanan ağrıya duygusal stres veya depresyon eşlik edebilir. [[K7 s. 2022]]' },
    { ad:'Zonklayıcı', bulgu:'Zonklama · sıklıkla tek taraflı', yorum:'4–72 saat · fotofobi ve bulantı', sonuc:'Migren',
      metin:'Geçici nörolojik belirtilerin ağrıdan önce gelmesi klasik migreni düşündürür. [[K7 s. 2022–2023]]' },
    { ad:'Göz çevresinde', bulgu:'Tek taraflı periorbital ağrı', yorum:'30–120 dakika · yaşarma ve pitoz', sonuc:'Küme baş ağrısı',
      metin:'Aynı kümede 4–8 hafta boyunca günde 1–3 atak görülebilir. [[K7 s. 2023]]' },
  ]);

  VIZ.ag01d_yuz = el => karar(el, 'Temporal arterit ve trigeminal nevralji', 'Ağrı örüntüsünü seçin', [
    { ad:'Şakakta hassasiyet', bulgu:'Saatler içinde başlayan şakak ağrısı', yorum:'Saçlı deride hassasiyet → arterit', sonuc:'Görmeyi korumak için erken steroid',
      metin:'Oftalmik arter tutulduğunda görme kaybı gelişebilir. [[K7 s. 2024]]' },
    { ad:'Dokunmayla atak', bulgu:'V2 veya V3 alanında elektrik çarpması', yorum:'Saniyeler–dakikalar → nevralji', sonuc:'Karbamazepin · agranülositoz riski',
      metin:'Belirli bir noktaya temasla ağrının tetiklenmesi trigeminal nevralji için tipiktir. [[K7 s. 2024]]' },
  ]);

  VIZ.ag01d_temas = el => SEKIL.cizim(el, {
    baslik:'Trigeminal kökün beyin sapından çıkışında damar teması',
    giris:'Superior serebellar arterin beyin sapından çıkan trigeminal sinire basısı nevralji nedenlerinden biridir. [[K7 s. 2024]]',
    gorunumler:[{
      ad:'Kök çıkışının yakından görünümü', resim:'img/agri/01d-trigeminal.webp', en:1024, boy:683,
      noktalar:[
        { x:545, y:183, ad:'Superior serebellar arter', metin:'Bu arterin trigeminal sinire basısı nevraljiye yol açabilir. [[K7 s. 2024]]' },
        { x:695, y:274, ad:'Trigeminal sinir', metin:'Nevraljide ağrı genellikle V2 veya V3 dağılımındadır. [[K7 s. 2024]]' },
        { x:456, y:261, ad:'Kök çıkışında temas', metin:'Basının görülebildiği yer sinirin beyin sapından çıkışıdır. [[K7 s. 2024]]' },
      ],
    }],
  });

  VIZ.ag01d_karin = el => karar(el, 'Karın ağrısının kaynağı', 'TAP yanıtını veya olası kaynağı seçin', [
    { ad:'Rahatlama var', bulgu:'TAP bloğu sonrası rahatlama', yorum:'Karın duvarı kaynağını destekler', sonuc:['Anterior kutanöz sinir bloğu','veya tetik nokta enjeksiyonu'],
      metin:'Duvar kaynaklı ağrıdan şüphelenildiğinde ultrason eşliğinde TAP bloğu hem tanıya hem tedaviye katkı sağlayabilir. [[K7 s. 2024–2025]]' },
    { ad:'Rahatlama yok', bulgu:'Lokal anestezik etki süresince ağrı', yorum:'Visseral ve santral köken olası', sonuc:'İki olasılığı da değerlendirin',
      metin:'TAP bloğu ile rahatlamama visseral ve santral kökeni birbirinden ayırmaz. [[K7 s. 2025]]' },
    { ad:'Visseral', bulgu:'Visseral kaynak düşünülüyor', yorum:'Çölyak veya splanknik blok', sonuc:'Ardından olası splanknik ablasyon',
      metin:'Visseral ağrı sinir bloğuna ve ardından splanknik radyofrekans ablasyona yanıt verebilir. [[K7 s. 2025]]' },
    { ad:'Santral', bulgu:'Santral kaynak ön planda', yorum:'Multidisipliner tedavi', sonuc:'Danışmanlık ve biyogeribildirim',
      metin:'Baskın kaynak santral ise danışmanlık ve biyogeribildirim eğitimi yararlı olabilir. [[K7 s. 2025]]' },
  ]);

  VIZ.ag01d_basamak = el => karar(el, 'Kanser ağrısında oral basamaklar', 'Ağrı şiddetini seçin', [
    { ad:'Hafif', bulgu:'Hafif ağrı', yorum:'Oral nonopioid', sonuc:'Aspirin, parasetamol veya NSAİİ',
      metin:'Kitaptaki üç basamaklı yaklaşımda hafif ağrıda nonopioid analjezikler yer alır. [[K7 s. 2025]]' },
    { ad:'Orta', bulgu:'Orta şiddette ağrı', yorum:'“Zayıf” oral opioid', sonuc:'Kodein veya oksikodon',
      metin:'Kitap orta basamak için kodein veya oksikodonu örnek verir. [[K7 s. 2025]]' },
    { ad:'Şiddetli', bulgu:'Şiddetli ağrı', yorum:'Güçlü opioid', sonuc:'Morfin veya hidromorfon',
      metin:'Tedavi çoğunlukla sabit saatlerde verilir ve araya giren ağrı için kısa etkili ek ilaç hazır tutulur. [[K7 s. 2025]]' },
  ]);
})();
