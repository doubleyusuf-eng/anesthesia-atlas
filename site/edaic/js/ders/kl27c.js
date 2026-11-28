(function () {
  'use strict';
  const VIZ = window.VIZ;

  // Dar ekranda da her sonuç kendi satırında kalır.
  function akis(S, satirlar) {
    const x = S.w / 2;
    return satirlar.map((yazi, i) => {
      const y = 8 + 63 * i;
      const kutu = S.kutu(12, y, S.w - 24, 44, {
        yazi, renk: i === 2 ? 'clin' : 'line', dolgu: i === 2 ? 'clin-soft' : 'paper'
      });
      return kutu + (i < 2 ? S.ok([[x, y + 45], [x, y + 61]], { renk: 'accent' }) : '');
    }).join('');
  }

  function sema(el, baslik, dallar, sirali = false) {
    const boyut = { baslik, vb: [520, 186], vbDar: [316, 186] };
    if (sirali) {
      return SEKIL.adim(el, { ...boyut, oto: false,
        adimlar: dallar.map(([ad, yol, metin]) => ({ ad, metin, ciz: S => akis(S, yol) }))
      });
    }
    return SEKIL.sahne(el, { ...boyut,
      secenek: { id: 'dal', ad: baslik, liste: dallar.map(([ad], i) => ({ ad, d: String(i) })) },
      ciz: (S, t, p) => akis(S, dallar[p.dal][1]),
      metin: p => dallar[p.dal][2]
    });
  }

  VIZ.kl27c_fark = el => sema(el, 'Anestezi tekniği ve deneyim', [
    ['Genel anestezi', ['Ameliyatı hatırlama', 'Anestezik sunumunu sorgula', 'Ekspirasyon sonu gaz ve doz kaydı'],
      'Genel anestezi sırasında hatırlama bildirildiğinde volatil ajan sunumunu, olası vaporizatör arızasını ve ilaç uygulama kaydını gözden geçirin. [[K7 s. 2347–2348]]'],
    ['Uyanık paralizisi', ['Hareketsizken uyanık olma', 'Uygulama sırasını sorgula', 'Etiket ve indüksiyon sırası'],
      'Paralizanın indüksiyondan önce verilmiş olması, özellikle etiketleme ve ilaç uygulama hatasını düşündürür. [[K7 s. 2347]]'],
    ['Sedasyon', ['Girişimi hatırlama', 'Beklenen bilinç düzeyi', 'Hastanın beklentisini konuş'],
      'Monitörize bakımda sedasyon sırasında algı korunabilir, hastanın beklentisi işlemden önce açıklığa kavuşturulmalıdır. [[K7 s. 2347]]']
  ]);

  VIZ.kl27c_spinal = el => sema(el, 'Spinal bloktan arreste', [
    ['Erken uyarı', ['Geniş sempatik blok', 'Vagal tonusun baskınlaşması', 'Kalp hızı ve basınç düşer'],
      'Kalp hızıyla birlikte basıncın da giderek düşmesi arrest öncesinde tarif edilen seyirdir. [[K7 s. 2350]]'],
    ['Bradikardi', ['Kalp hızında düşüş', 'Erken atropin', 'Derin bradikardiyi önleme'],
      'Erken atropin, giderek ağırlaşan bradikardi döngüsünü kesebilir. [[K7 s. 2350]]'],
    ['Hipotansiyon', ['Basınçta düşüş', 'Kademeli vazoaktif destek', 'Efedrin veya epinefrin'],
      'Kitap hipotansiyon için efedrin, epinefrin veya diğer vazoaktif ilaçların kademeli dozlarını tarif eder. [[K7 s. 2350]]'],
    ['Arrest', ['Kardiyopulmoner arrest', 'Ventilasyon desteği ve KPR', 'Tam resüsitasyon dozları'],
      'K7, spinal anestezi sırasındaki bu arrest tablosunda ventilasyon ve KPR ile birlikte gecikmeden tam resüsitasyon dozunda atropin ve epinefrin bildirir. [[K7 s. 2350]]']
  ], true);

  VIZ.kl27c_isitme = el => sema(el, 'İşitme kaybının mekanizması', [
    ['Dural ponksiyon', ['Dural ponksiyon öyküsü', 'Olası BOS kaçağı', 'Düşük frekansta işitme kaybı'],
      'Dural ponksiyondan sonra düşük frekansta işitme kaybı sürüyorsa epidural kan yaması yakınmayı giderebilir. [[K7 s. 2351]]'],
    ['Genel anestezi', ['Genel anestezi öyküsü', 'Orta kulak veya damar hasarı', 'Ototoksik ilaçları da sorgula'],
      'Barotravma ve vasküler hasarın yanında aminoglikozid veya kıvrım diüretiği gibi ilaçlarla karşılaşmayı araştırın. [[K7 s. 2351]]']
  ]);

  VIZ.kl27c_tip = el => sema(el, 'Aşırı duyarlılık tipleri', [
    ['Tip I', ['Mast hücresinde IgE', 'Antijenle çapraz bağ', 'Degranülasyon'],
      'Ani ürtikerde antijen, mast hücresi üzerindeki komşu IgE moleküllerini birleştirerek mediyatör salınımını tetikleyebilir. [[K7 s. 2351–2353]]'],
    ['Tip II', ['Hücre yüzeyindeki antijen', 'IgG ve klasik kompleman yolu', 'Hücre lizisi'],
      'Hemolitik transfüzyon reaksiyonu hücre yüzeyini hedefleyen sitotoksik reaksiyona örnektir. [[K7 s. 2351]]'],
    ['Tip III', ['Dokuda antijen-antikor kompleksi', 'Kompleman ve nötrofil göçü', 'Yerel doku hasarı'],
      'Serum hastalığında olduğu gibi çöken immün kompleksler, kompleman ve nötrofiller aracılığıyla dokuyu zedeleyebilir. [[K7 s. 2351–2352]]'],
    ['Tip IV', ['Önceden karşılaşılan antijen', 'Duyarlanmış CD4+ T lenfositi', 'Gecikmiş hücresel yanıt'],
      'Kontakt dermatit gecikmiş hücresel reaksiyonun örneklerinden biridir. [[K7 s. 2352]]']
  ]);

  VIZ.kl27c_odem = el => sema(el, 'Anjiyoödemin olası nedeni', [
    ['Mast hücresi bulguları', ['Önce hava yolunu değerlendir', 'Ürtiker, kaşıntı veya kızarma', 'Tetikleyiciyi uzaklaştır'],
      'Hava yolunu gerekiyorsa güvenceye alın ve mast hücresi bulgularında olası uyaranı uzaklaştırarak epinefrin ve sıvı desteğini değerlendirin. [[K7 s. 2356]]'],
    ['C1-INH eksikliği', ['Önce hava yolunu değerlendir', 'Mast hücresi bulguları yok', 'C1-INH ve kinin yolu'],
      'Yetersiz C1 inhibitörü düşünüldüğünde C1-INH replasmanı, bradikinin reseptörü veya kallikreine yönelik seçenekler öne çıkar. [[K7 s. 2355–2356]]'],
    ['ACE inhibitörü / ARB', ['Önce hava yolunu değerlendir', 'Ürtiker yok, ilaç öyküsü var', 'Sorumlu ilacı kes'],
      'ACE inhibitörü veya anjiyotensin reseptör blokeri (ARB) ile ilişkili atakta sorumlu ilaç kesilir ve hava yolu gereksinimine göre yönetilir. [[K7 s. 2356]]']
  ]);

  VIZ.kl27c_ana = el => sema(el, 'Anafilakside organ tutulumu', [
    ['Üst hava yolu', ['Farenks, larenks ve trakea', 'Mukoza ödemi', 'Üst hava yolu obstrüksiyonu'],
      'Üst hava yolunda ödem asfiksiye kadar ilerleyebilir. [[K7 s. 2356–2357]]'],
    ['Alt hava yolu', ['Bronş düz kası ve mukoza', 'Bronkospazm ve ödem', 'Alt hava yolu obstrüksiyonu'],
      'H1 reseptörü aracılı kasılma ve mukozal ödem hava geçişini sınırlar. [[K7 s. 2357]]'],
    ['Dolaşım', ['Sıvı kaçağı ve vazodilatasyon', 'Hipovolemi ve düşük direnç', 'Hipoperfüzyon'],
      'Arteriyel hipoksemi koroner hipoperfüzyona eşlik ederse iskemi ve aritmi gelişebilir. [[K7 s. 2357]]']
  ]);

  VIZ.kl27c_tedavi = el => sema(el, 'Akut tedavi sırası', [
    ['Maruziyet', ['Anafilaksi kuşkusu', 'İlaç uygulamasını durdur', '%100 oksijen'],
      'Serum triptazı tanıyı destekler, tedavi reaksiyonun şiddetine göre hemen başlatılır. [[K7 s. 2358]]'],
    ['Epinefrin', ['Reaksiyonun şiddeti', 'Uygun epinefrin dozu ve yolu', 'Gerektiğinde erişkin infüzyonu'],
      'Kitap doz ve uygulama yolu seçimini reaksiyonun şiddetine bağlar, erişkinde epinefrin infüzyonu gerekebilir. [[K7 s. 2358–2359]]'],
    ['Destek', ['Hava yolu ve dolaşım', 'Entübasyonu değerlendir', 'İntravenöz sıvı bolusu'],
      'Kitabın akut tedavi tablosunda hava yolunun değerlendirilmesiyle birlikte intravenöz sıvı bolusu yer alır. [[K7 s. 2358]]'],
    ['Yardımcı tedavi', ['Akut destek', 'Antihistaminikler', 'Kortikosteroid seçenekleri'],
      'K7, antihistaminikleri ve kortikosteroidleri epinefrin, oksijen, hava yolu ve sıvı desteğinden sonra listeler. [[K7 s. 2358–2359]]']
  ], true);

  VIZ.kl27c_tetik = el => sema(el, 'Perioperatif tetikleyiciler', [
    ['Kas gevşetici', ['Önceki uygulama yok', 'Günlük ürünlerle duyarlanma', 'Amonyum iyonları'],
      'Kas gevşeticiyi ilk kez alan kişide bile başka ürünlerdeki amonyum iyonlarıyla duyarlanma olasılığı öne sürülmüştür. [[K7 s. 2359]]'],
    ['Lateks', ['Tekrarlayan kateterizasyon', 'Kronik lateks teması', 'Gecikmiş başlangıç olasılığı'],
      'İlk lateks temasından bir saatten uzun süre sonra başlayan reaksiyon ilaçlara veya kan ürünlerine yanlış bağlanabilir. [[K7 s. 2360]]'],
    ['Vankomisin', ['Baş ve gövdede kızarma', 'İnfüzyon ve histamin salınımı', 'Arteriyel hipotansiyon'],
      'Vankomisin infüzyonundaki kızarma ve hipotansiyonun yanı sıra gerçek anafilaksi olasılığı da vardır. [[K7 s. 2361]]']
  ]);

  VIZ.kl27c_goz = el => SEKIL.cizim(el, {
    baslik: 'Göz kapaklarının korunması', giris: 'Kapakları bilinç kaybından sonra ve entübasyondan önce kapatmak abrazyon riskini azaltabilir. [[K7 s. 2348]]',
    gorunumler: [{ ad: 'Göz kapaklarının korunması', resim: 'img/klinik/27c-goz.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 246, y: 269, ad: 'Kapak bandı', metin: 'Bant veya saydam yapışkan örtü, göz kapağını güvenle kapalı tutmak için kullanılır. [[K7 s. 2348]]' },
        { x: 855, y: 328, ad: 'Kapalı kapak aralığı', metin: 'Maske, örtü, hat ve yastıkların gözle doğrudan temasından kaçınılır. [[K7 s. 2348]]' }
      ]
    }]
  });

  VIZ.kl27c_pron = el => SEKIL.cizim(el, {
    baslik: 'Yüzüstü omurga cerrahisinde pozisyon', giris: 'Yüzüstü pozisyonda uzayan omurga girişimi ve venöz çıkışı bozan karın basısı İON ile ilişkilendirilmiştir. [[K7 s. 2349]]',
    gorunumler: [{ ad: 'Yüzüstü omurga cerrahisinde pozisyon', resim: 'img/klinik/27c-pron.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 94, y: 287, ad: 'Göz çevresi', metin: 'Göz üzerinde doğrudan bası bulunmasa da iskemik optik nöropati gelişebilir. [[K7 s. 2349]]' },
        { x: 411, y: 293, ad: 'Karın alt yüzü', metin: 'Karnın sıkışması venöz çıkışı bozabilir ve uzayan omurga ameliyatında İON riskine katkıda bulunabilir. [[K7 s. 2349]]' },
        { x: 415, y: 195, ad: 'Omurga cerrahisi alanı', metin: 'Enstrümantasyon cerrahisinde sürenin 6 saati ve kan kaybının 1 L’yi aşması İON ile ilişkilendirilmiştir. [[K7 s. 2349]]' }
      ]
    }]
  });
})();
