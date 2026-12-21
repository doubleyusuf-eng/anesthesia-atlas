(function () {
  'use strict';

  function mountSiviHesap(el) {
    if (!window.SEKIL) return;
    function idame421(kg) {
      if (kg <= 10) return kg * 4;
      if (kg <= 20) return 40 + (kg - 10) * 2;
      return 60 + (kg - 20) * 1;
    }
    SEKIL.sahne(el, {
      vb: [640, 248],
      vbDar: [360, 302],
      baslik: 'Canlı pediatrik 4-2-1 idame, açlık defisiti ve EBV/transfüzyon hesaplayıcısı',
      secenek: {
        id: 'yas',
        ad: 'Hasta Grubu',
        liste: [
          { d: 'bebek', ad: 'Süt Çocuğu (1–12 ay)' },
          { d: 'term', ad: 'Term Yenidoğan' },
          { d: 'prem', ad: 'Prematüre' },
          { d: 'cocuk', ad: 'Büyük Çocuk' }
        ]
      },
      param: [
        { id: 'kg', ad: 'Ağırlık', min: 2, max: 50, adim: 0.5, deger: 5, ondalik: 1, birim: ' kg' },
        { id: 'aclik', ad: 'Açlık süresi', min: 0, max: 8, adim: 1, deger: 4, ondalik: 0, birim: ' sa' }
      ],
      ciz: function (S, t, p) {
        var kg = Number(p.kg) || 5;
        var aclik = Number(p.aclik) || 0;
        var yas = p.yas || 'bebek';
        var dar = (typeof window !== 'undefined' && window.innerWidth < 600);

        var idame = Math.round(idame421(kg));
        var acik = Math.round(idame * aclik);
        var s1 = Math.round(idame + acik * 0.5);
        var s2 = Math.round(idame + acik * 0.25);

        var ebvPerKg = yas === 'prem' ? 100 : (yas === 'term' ? 87.5 : (yas === 'bebek' ? 80 : 70));
        var ebvAd = yas === 'prem' ? '100' : (yas === 'term' ? '85–90' : (yas === 'bebek' ? '80' : 'erişkin 65–75'));
        var ebv = Math.round(kg * ebvPerKg);
        var hctHedef = (yas === 'prem' || yas === 'term') ? '%40’a dek (prematüre/hasta yd.)' : (yas === 'cocuk' ? '%20–26 (sağlıklı)' : 'kitapta ayrı eşik yok');
        var siviOneri = yas === 'prem' ? 'D5 1/4 NS (Na yükü sınırlı) · 6–8 mg/kg/dk glukoz'
          : (yas === 'term' ? 'D5 1/4 NS (Na yükü sınırlı) · 6 mg/kg/dk glukoz' : 'D5 1/2 NS + 20 KCl · Açık için RL/1/2 NS');
        var tdpDoz = Math.round(kg * 10) + '–' + Math.round(kg * 15) + ' mL';
        var plkUnite = (kg / 10).toFixed(1).replace('.', ',') + ' Ü';

        if (dar) {
          return [
            S.kutu(14, 14, 332, 84, { dolgu: 'basic-soft', renk: 'basic', yazi: ['4-2-1 İdame ve Açlık Defisiti', 'İdame: ' + idame + ' mL/sa · Toplam açık: ' + acik + ' mL', '1. sa: ' + s1 + ' mL/sa · 2–3. sa: ' + s2 + ' mL/sa'] }),
            S.kutu(14, 112, 332, 82, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Sıvı Seçimi ve Dekstroz Uyarısı', siviOneri, 'Dekstroz bolus verme! Hiperglisemi↑'] }),
            S.kutu(14, 208, 332, 80, { dolgu: 'crit-soft', renk: 'crit', yazi: ['EBV (~' + ebv + ' mL) & Masif Kayıp', 'Hedef Hct: ' + hctHedef, 'TDP/Plk: ' + tdpDoz + ' · Plk/Kriyo: ' + plkUnite] })
          ].join('');
        }
        return [
          S.kutu(18, 22, 292, 102, { dolgu: 'basic-soft', renk: 'basic', yazi: ['4:2:1 İdame & %50–25–25 Defisit', 'Saatlik idame: ' + idame + ' mL/sa', acik + ' mL açık → 1. sa: ' + s1 + ' | 2–3. sa: ' + s2 + ' mL/sa', 'Dehidratasyonda taşikardisiz hipotansiyon!'] }),
          S.kutu(330, 22, 292, 102, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Kan Hacmi & Transfüzyon (' + kg + ' kg)', 'EBV (' + ebvAd + ' mL/kg): ~' + ebv + ' mL', 'Hedef Hct: ' + hctHedef, 'TDP/Plk: ' + tdpDoz + ' · Plk/Kriyo: ' + plkUnite] }),
          S.kutu(60, 146, 520, 78, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Sıvı Tipi ve Üçüncü Boşluk (Atravmatik 0–2 vs Travmatik 6–10 mL/kg/sa RL)', siviOneri + ' · Yüklenme: göz kapağı kıvrımı silinir, Na↓'] })
        ].join('');
      },
      metin: function (p) {
        var kg = Number(p.kg) || 5;
        var aclik = Number(p.aclik) || 0;
        var idame = Math.round(idame421(kg));
        var acik = Math.round(idame * aclik);
        var s1 = Math.round(idame + acik * 0.5);
        var s2 = Math.round(idame + acik * 0.25);
        return kg + ' kg, ' + aclik + ' sa açlık: İdame ' + idame + ' mL/sa, açık ' + acik + ' mL → 1. saatte ' + s1 + ' mL, 2. ve 3. saatlerde ' + s2 + '’şer mL verilir (dekstroz bolus verilmez) [[K7 s. 1702–1703]].';
      }
    });
  }

  function mountKaudal(el) {
    if (!window.SEKIL) return;
    SEKIL.cizim(el, {
      baslik: 'Pediatrik kaudal anestezi anatomisi ve iğne ilerletme tekniği',
      giris: 'Şematik sagittal pediatrik lumbosakral kesit üzerinde dural kese ucunu ve güvenli kaudal iğne girişini incelemek için noktalara tıklayın [[K7 s. 1704–1705]].',
      gorunumler: [
        {
          ad: 'Sagittal kesit',
          resim: 'img/klinik/19c-kaudal.webp',
          en: 1024,
          boy: 683, kirp: [114, 0, 800, 683],
          noktalar: [
            {
              x: 521,
              y: 296,
              ad: 'Dural kesenin alt ucu',
              metin: 'Sakrokoksigeal membran geçildikten sonra iğne yalnızca birkaç mm ilerletilir; böylece dural keseye girilmez, aspirasyonla BOS yokluğu doğrulanır [[K7 s. 1704]].'
            },
            {
              x: 528,
              y: 410,
              ad: 'Kaudal epidural boşluk ve iğne ucu',
              metin: 'Kısa eğimli 22G iğneyle epidural boşluğa girilince kan/BOS aspirasyonu kontrol edilir ve 1:200.000 epinefrinli 2 mL test dozuyla (taşikardi yokluğu) İV yerleşim dışlanır [[K7 s. 1704–1705]].'
            },
            {
              x: 551,
              y: 482,
              ad: 'Sakrokoksigeal ligament/membran ("pat" hissi)',
              metin: 'İğne ligamenti karakteristik bir "pat" (pop) hissiyle geçer; direnç kaybı kullanılırsa hava embolisini önlemek için enjektör hava yerine salinle doldurulmalıdır [[K7 s. 1704]].'
            },
            {
              x: 574,
              y: 423,
              ad: 'Sakral hiatus ve arka sakral kornu sınırı',
              metin: 'Sakral hiatus çevresinde enfeksiyon, koagülopati veya anatomik anomali kaudal bloğa kontrendikedir; işlem lateral pozisyonda hafif anestezi altında yapılır [[K7 s. 1704]].'
            },
            {
              x: 465,
              y: 414,
              ad: 'Sakrumun ön gövdesi',
              metin: 'Membran geçildikten hemen sonra iğne açısının düşürülmemesi ön sakral kemik gövdesine girmeye yol açabilir [[K7 s. 1704]].'
            },
            {
              x: 613,
              y: 516,
              ad: '22G iğne giriş açısı ve ajan hacmi',
              metin: '%0,125–0,25 bupivakain veya %0,2 ropivakain: sakral blok 0,5 mL/kg, orta torasik blok 1,25 mL/kg (4–12 sa etki); tek dozda idrar retansiyonu sorun değildir [[K7 s. 1705]].'
            }
          ]
        }
      ]
    });
  }

  function mountSedasyon(el) {
    if (!window.SEKIL) return;
    SEKIL.sahne(el, {
      vb: [640, 240],
      vbDar: [360, 290],
      baslik: 'Ameliyathane içi ve dışı girişimler için pediatrik sedasyon yönetimi',
      secenek: {
        id: 'sec',
        ad: 'Konu',
        liste: [
          { d: 'standart', ad: 'Standart & Riskler' },
          { d: 'ajanlar', ad: 'İlaç Karşılaştırması' },
          { d: 'goruntu', ad: 'Görüntüleme & TCI' }
        ]
      },
      ciz: function (S, t, p) {
        var sec = p.sec || 'standart';
        var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
        if (sec === 'standart') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 78, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Sedasyon Spektrumu (Aynı Standart!)', 'Anksiyoliz → Orta → Derin → Genel anestezi', 'Açlık, hazırlık, monitörizasyon tamamen aynı'] }),
              S.kutu(14, 108, 332, 80, { dolgu: 'crit-soft', renk: 'crit', yazi: ['En Sık Komplikasyonlar', 'Orta/derin: Hava yolu obstrüksiyonu + hipovent.', 'Derin/genel: Kardiyovasküler depresyon'] }),
              S.kutu(14, 204, 332, 72, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Çoklu Ajan Uyarısı', 'Sinerjistik solunum ve KV depresyon nedeniyle', 'birden çok ajanda dozlar azaltılmalıdır'] })
            ].join('');
          }
          return [
            S.kutu(18, 24, 292, 98, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Eşit Güvenlik Standardı Zorunluluğu', 'Görüntüleme, bronkoskopi, endoskopi, kateter', 'Orta/derin sedasyon = Genel anestezi standardı', '(Açlık · Preop değerlendirme · Monitör · PACU)'] }),
            S.kutu(330, 24, 292, 98, { dolgu: 'crit-soft', renk: 'crit', yazi: ['En Sık Sedasyon Riskleri', 'Orta/derin: Hava yolu obstrüksiyonu,', 'hipoventilasyon ve oksijen desatürasyonu', 'Derin sedasyon: Kardiyovasküler depresyon'] }),
            S.kutu(60, 146, 520, 72, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Kombine İlaç Kuralı: Birden çok sedatif birlikte verilirse sinerjistik solunum/KV depresyon için dozları azalt'] })
          ].join('');
        }
        if (sec === 'ajanlar') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 82, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Kloral Hidrat (25–100 mg/kg PO/Rektal)', 'Yavaş başlar (≤60 dk) · Yarı ömür 8–11 saat', 'Yüksek dozlarda aritmi riski → KÖTÜ SEÇİM'] }),
              S.kutu(14, 110, 332, 78, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Midazolam (0,5 PO / 0,1–0,15 İV mg/kg)', 'En önemli avantaj: Flumazenil ile geri döner', 'Çoklu ajanla birlikte doz düşürülmelidir'] }),
              S.kutu(14, 202, 332, 74, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Propofol (En Yararlı Sedatif-Hipnotik)', 'Pediatrik YBÜ sedasyonu için onaylı değildir!', 'Yalnız genel anestezi eğitimli ekip + O2/izlem'] })
            ].join('');
          }
          return [
            S.kutu(18, 22, 292, 102, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Kaçınılan Ajan: Kloral Hidrat', '25–100 mg/kg PO/rektal · Etki ≤60 dk', 'Uzun yarı ömür (8–11 sa) → uzamış somnolans', 'Orta sedasyonda kardiyak aritmi eğilimi!'] }),
            S.kutu(330, 22, 292, 102, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Tercih Edilenler: Midazolam & Propofol', 'Midazolam 0,5 PO / 0,1–0,15 İV (flumazenil!)', 'Propofol açık ara en yararlı ajan (LMA uyumlu)', 'YBÜ’de ve anestezi eğitimsiz kullanım onaylı değil'] }),
            S.kutu(60, 146, 520, 74, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Zorunlu Monitör: Propofol ve tüm ajanlarda O2 desteği + hava yolu/ventilasyon yakın takibi şarttır'] })
          ].join('');
        }
        if (dar) {
          return [
            S.kutu(14, 14, 332, 82, { dolgu: 'ok-soft', renk: 'ok', yazi: ['İntranazal Deksmedetomidin (Görüntüleme)', 'İV erişim olmayan veya gerekmeyen bebeklerde', 'hareketsiz görüntüleme için çok yararlıdır'] }),
            S.kutu(14, 110, 332, 80, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Bilgisayar Kontrollü Propofol (Diprifusor)', 'ABD dışında hedef konsantrasyonu sabit tutan', 'TCI pompayla sedasyonda sık kullanılır'] }),
            S.kutu(14, 204, 332, 72, { dolgu: 'warn-soft', renk: 'warn', yazi: ['LMA ve Havayolu Toleransı', 'Yüksek propofol dozlarında LMA genellikle', 'iyi tolere edilir'] })
          ].join('');
        }
        return [
          S.kutu(18, 24, 292, 98, { dolgu: 'ok-soft', renk: 'ok', yazi: ['İV Yolu Olmayan Bebekte Görüntüleme', 'İntranazal deksmedetomidin iğnesiz pratiktir', 'Özellikle MRG/BT için bebeklerde hareketsiz', 'sedasyon sağlar · Yaşamsal bulgu izlenir'] }),
          S.kutu(330, 24, 292, 98, { dolgu: 'basic-soft', renk: 'basic', yazi: ['TCI Diprifusor ve LMA Desteği', 'ABD dışında Diprifusor hedef etki alanı pompaları', 'Yüksek propofol dozları LMA’yı kolay tolere eder', 'Ek O2 + hava yolu/ventilasyon izlemi zorunlu'] }),
          S.kutu(60, 144, 520, 74, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Girişim Sonrası Bakım: Sedasyon sonrası derlenme de genel anesteziyle aynı PACU standartlarında yürütülür'] })
        ].join('');
      },
      metin: function (p) {
        var sec = p.sec || 'standart';
        if (sec === 'standart') return 'Orta ve derin sedasyonda da genel anesteziyle aynı açlık, hazırlık ve monitörizasyon kuralları geçerlidir [[K7 s. 1706]].';
        if (sec === 'ajanlar') return 'Kloral hidrat 8–11 saat yarı ömrü ve aritmi riskiyle kötü bir seçimdir; propofol ise yalnız anestezi eğitimli ekipçe verilmelidir [[K7 s. 1707]].';
        return 'İntranazal deksmedetomidin İV erişimi olmayan süt çocuklarının görüntüleme incelemelerinde etkilidir [[K7 s. 1707]].';
      }
    });
  }

  function mountLaringospazm(el) {
    if (!window.SEKIL) return;
    SEKIL.adim(el, {
      vb: [640, 248],
      vbDar: [360, 300],
      baslik: 'Laringospazm önleme ve adım adım acil tedavi algoritması',
      oto: false,
      adimlar: [
        {
          ad: '1. Risk & Ekstübasyon',
          metin: 'Superior laringeal sinir uyarısıyla ~1:50 anestezide (en sık 1–3 aylık bebeklerde; ÜSYE ve pasif sigara↑) görülür. Tam uyanık veya derin ekstübasyon arasında kalan hafif düzlem en tehlikelidir [[K7 s. 1708]].',
          ciz: function (S) {
            var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 84, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Mekanizma & Yüksek Risk Grubu', 'Superior laringeal sinir uyarısı → larenks spazmı', 'Sıklık: ~1:50 anestezi · En sık: 1–3 aylık bebek', 'Tetikleyen: Yakın ÜSYE + pasif tütün dumanı'] }),
                S.kutu(14, 114, 332, 82, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Güvenli Ekstübasyon İki Uçta Yapılır', '• Tam uyanık (gözler açık)', '• Derin plan (spontan soluyor, öksürmüyor)'] }),
                S.kutu(14, 212, 332, 74, { dolgu: 'crit-soft', renk: 'crit', yazi: ['DAHA TEHLİKELİ DÜZLEM: Ara / Hafif Plan!', 'Bu aralıkta ekstübasyondan kaçınılır'] })
              ].join('');
            }
            return [
              S.kutu(18, 24, 292, 102, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Patofizyoloji ve İnsidans', 'Superior laringeal sinir uyarısı → istemsiz spazm', 'Çocuklarda ~1:50 · En sık 1–3 aylık bebekler', 'Risk: Yakın dönem ÜSYE + pasif sigara dumanı'] }),
              S.kutu(330, 24, 292, 102, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Ekstübasyon Zamanlaması (OR / PACU)', 'Ya TAM UYANIK (gözleri açarken) veya', 'DERİN ANESTEZİ (spontan, öksürük/yutkunma yok)', 'Her iki protokol arasında kanıtlı üstünlük yok'] }),
              S.kutu(60, 148, 520, 76, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Kritik Kural: Uyanık ile derin plan arasındaki hafif düzlemde ekstübasyondan kaçın!'] })
            ].join('');
          }
        },
        {
          ad: '2. Mekanik & İlaç Açma',
          metin: 'İlk adım nazik PBV + çene öne itme (jaw thrust), çözülmüyorsa İV propofol ile derinleştirme ve İV lidokain (1–1,5 mg/kg) uygulanmasıdır [[K7 s. 1708]].',
          ciz: function (S) {
            var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 80, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Basamak 1: Mekanik ve Fiziksel Açma', 'Nazik pozitif basınçlı ventilasyon', '+ Belirgin çene öne itme (jaw thrust)'] }),
                S.ok([[180, 94], [180, 118]], { renk: 'warn' }),
                S.kutu(14, 118, 332, 82, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Basamak 2: Anesteziyi Derinleştirme', 'Yanıt yoksa İV propofol bolusu ile derinleştir', 'veya İV lidokain (1–1,5 mg/kg) uygula'] }),
                S.kutu(14, 214, 332, 72, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Derlenme (PACU) Koruma Pozisyonu', 'Somnolan çocuğu lateral yatır + ebeveyn yanı'] })
              ].join('');
            }
            return [
              S.kutu(18, 28, 284, 104, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Basamak 1: Konservatif Müdahale', 'Nazik pozitif basınçlı ventilasyon', '+ Çenenin öne itilmesi (jaw thrust)', '(sıra didaktiktir; kitap seçenekleri sayar)'] }),
              S.ok([[302, 80], [336, 80]], { renk: 'warn' }),
              S.kutu(336, 28, 286, 104, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Basamak 2: Farmakolojik Derinleştirme', 'İV propofol ile anestezinin derinleştirilmesi', 've/veya İV lidokain (1–1,5 mg/kg)', 'Yanıt yoksa kas gevşetici (Basamak 3)'] }),
              S.kutu(60, 156, 520, 72, { dolgu: 'basic-soft', renk: 'basic', yazi: ['PACU Güvenliği: Somnolan çocuğu sekresyonların vokal kordlardan akması için LATERAL yatır!'] })
            ].join('');
          }
        },
        {
          ad: '3. Kas Gevşetici Kurtarma',
          metin: 'Konservatif adımlar başarısızsa İV süksinilkolin (0,5–1 mg/kg) veya rokuronyum (0,4 mg/kg) + kontrollü ventilasyon; İV yol yoksa atropinle İM süksinilkolin (4–6 mg/kg) verilir [[K7 s. 1708]].',
          ciz: function (S) {
            var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 86, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Basamak 3 (İV Yol Varsa): Paralizi', 'İV süksinilkolin (0,5–1 mg/kg) VEYA', 'İV rokuronyum (0,4 mg/kg) + kontrollü PBV'] }),
                S.ok([[180, 100], [180, 124]], { renk: 'crit' }),
                S.kutu(14, 124, 332, 86, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Basamak 3 (İV Yol Yoksa): İM Kurtarma', 'Konservatif önlemler yetmezse:', 'İM süksinilkolin (4–6 mg/kg) + atropin'] }),
                S.kutu(14, 224, 332, 62, { dolgu: 'ok-soft', renk: 'ok', yazi: ['PACU Uyanma: Aile başucunda kaygıyı azaltır'] })
              ].join('');
            }
            return [
              S.kutu(18, 28, 292, 106, { dolgu: 'crit-soft', renk: 'crit', yazi: ['İntravenöz Kurtarma (Paralizi + PBV)', 'İV süksinilkolin: 0,5–1 mg/kg (hızlı kırma)', 'veya İV rokuronyum: 0,4 mg/kg', 'Ardından kontrollü ventilasyon sağlanır'] }),
              S.kutu(330, 28, 292, 106, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Damar Yolu Yoksa (İM Alternatif)', 'Konservatif yöntemler başarısız kalırsa:', 'İM süksinilkolin (4–6 mg/kg) + atropin', '(kabul edilebilir alternatif)'] }),
              S.kutu(60, 156, 520, 70, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Uyanma Psikolojisi: Çocuk bilinci açılmaya başladığında ebeveynlerin başucunda olması kaygıyı azaltır'] })
            ].join('');
          }
        }
      ]
    });
  }

  function mountKrupAgri(el) {
    if (!window.SEKIL) return;
    SEKIL.sahne(el, {
      vb: [640, 240],
      vbDar: [360, 292],
      baslik: 'Entübasyon sonrası krup tedavisi ve pediatrik multimodal ağrı protokolleri',
      secenek: {
        id: 'sec',
        ad: 'Bölüm',
        liste: [
          { d: 'krup', ad: 'Postintübasyon Krup' },
          { d: 'agri', ad: 'Multimodal & HKA' },
          { d: 'epi', ad: 'Epidural İnfüzyon' }
        ]
      },
      ciz: function (S, t, p) {
        var sec = p.sec || 'krup';
        var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
        if (sec === 'krup') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 86, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Krup Risk Faktörleri (Krikoid Ödem)', '1–4 yaş · Büyük tüp (10–25 cm kaçak yoksa)', 'Tekrar entübasyon · Baş-boyun · Tüp hareketi'] }),
              S.kutu(14, 114, 332, 74, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Zamanlama Farkı (Laringospazm vs Krup)', 'Laringospazm hemen; krup ≤3 sa içinde gelişir'] }),
              S.kutu(14, 202, 332, 76, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Önleme & Etkili Tedavi', 'Önleme: İV deksametazon 0,25–0,5 mg/kg', 'Tedavi: Nebülize rasemik epinefrin (%2,25)'] })
            ].join('');
          }
          return [
            S.kutu(18, 22, 292, 102, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Krup Risk Faktörleri (Krikoid Bölge)', '1–4 yaş · 10–25 cm H2O’da kaçak vermeyen tüp', 'Tekrarlayan girişim · Uzun & baş-boyun cerrahisi', 'Tüp yerindeyken öksürme / başın hareketi'] }),
            S.kutu(330, 22, 292, 102, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Zamanlama & Özgün Tedavi', 'Laringospazmdan geç, hemen hep ≤3 sa çıkar', 'Önleme: İV deksametazon 0,25–0,5 mg/kg', 'Tedavi: 0,25–0,5 mL %2,25 rasemik epi (+2,5 mL SF)'] }),
            S.kutu(60, 146, 520, 74, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Koruyucu Tüp İlkesi: Uygun boyutlu tüpte 10–25 cm H2O basınçta hafif gaz kaçağı bulunması krup riskini azaltır'] })
          ].join('');
        }
        if (sec === 'agri') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 88, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Parenteral Opioidler & Multimodal Destek', 'Fentanil 1–2 mcg/kg · Morfin 0,05–0,1 mg/kg', 'Hidromorfon 15 mcg/kg · Ketorolak 0,5–0,75 mg/kg', '+ İV deksmedetomidin + asetaminofen'] }),
              S.kutu(14, 110, 332, 84, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Hasta Kontrollü Analjezi (≥5 Yaş!)', '10 dk kilit: Morfin 20 mcg/kg | H.morfon 5 mcg/kg', 'Bazal infüzyon solunum depresyonunu artırır!'] }),
              S.kutu(14, 208, 332, 68, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Diğer Uygulama Yolları', 'Morfin SC verilebilir · Hemşire/ebeveyn kontrollü: tartışmalı'] })
            ].join('');
          }
          return [
            S.kutu(18, 22, 292, 102, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Parenteral & Opioid Koruyucu Rejim', 'Fentanil 1–2 mcg/kg · Morfin 0,05–0,1 mg/kg', 'Hidromorfon 15 mcg/kg (subkutan morfin de var)', 'Ketorolak 0,5–0,75 mg/kg + deksmed. + asetaminofen'] }),
            S.kutu(330, 22, 292, 102, { dolgu: 'clin-soft', renk: 'clin', yazi: ['HKA / PCA (5 Yaş Kadar Küçükte Bile)', '10 dk kilitlenme: Morfin 20 | Hidromorfon 5 mcg/kg', 'Bazal 0–12 / 0–3 mcg/kg/sa: solunum depr.↑', 'Hemşire/ebeveyn kontrollü analjezi yaygın/tartışmalı'] }),
            S.kutu(60, 146, 520, 74, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Multimodal İlke: Rejyonal teknik + asetaminofen/ketorolak/deksmedetomidin opioid gereksinimini azaltır'] })
          ].join('');
        }
        if (dar) {
          return [
            S.kutu(14, 14, 332, 84, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Epidural Analjezi Karışımları', '%0,1–0,125 bupivakain veya %0,1–0,2 ropivakain', '+ Fentanil 2–2,5 mcg/mL (veya morfin/hidromorfon)'] }),
            S.kutu(14, 112, 332, 78, { dolgu: 'basic-soft', renk: 'basic', yazi: ['İnfüzyon Hızı ve Kateter Konumu', 'Kateter seviyesi & kiloya göre: 0,1–0,4 mL/kg/sa'] }),
            S.kutu(14, 204, 332, 72, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Periferik Sürekli Kateterler', 'Çocuklarda erişkine göre daha seyrek seçilir'] })
          ].join('');
        }
        return [
          S.kutu(18, 24, 292, 98, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Lokal Anestezik + Opioid Karışımı', '%0,1–0,125 bupivakain veya %0,1–0,2 ropivakain', '+ 2–2,5 mcg/mL fentanil (veya morfin/hidromorfon)'] }),
          S.kutu(330, 24, 292, 98, { dolgu: 'basic-soft', renk: 'basic', yazi: ['İnfüzyon Hızı & Sinir Kateterleri', 'Önerilen hız: 0,1–0,4 mL/kg/saat', '(Kateter seviyesi, kilo ve konsantrasyona göre)'] }),
          S.kutu(60, 144, 520, 74, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Karşılaştırma: Sürekli periferik sinir bloğu infüzyonları çocuklarda erişkinlerden daha seyrek kullanılır'] })
        ].join('');
      },
      metin: function (p) {
        var sec = p.sec || 'krup';
        if (sec === 'krup') return 'Postintübasyon krup ≤3 saatte çıkar; önlemede İV deksametazon (0,25–0,5 mg/kg), tedavide nebülize rasemik epinefrin kullanılır [[K7 s. 1708–1709]].';
        if (sec === 'agri') return 'HKA 5 yaştan itibaren uygulanabilir (10 dk kilitle morfin 20 mcg/kg veya hidromorfon 5 mcg/kg); bazal infüzyon solunum depresyonunu artırır [[K7 s. 1709]].';
        return 'Postop epidural infüzyon %0,1–0,125 bupivakain/%0,1–0,2 ropivakain + 2–2,5 mcg/mL fentanil ile 0,1–0,4 mL/kg/saat hızında verilir [[K7 s. 1709]].';
      }
    });
  }

  window.VIZ = window.VIZ || {};
  window.VIZ.kl19c_sivi_hesap = mountSiviHesap;
  window.VIZ.kl19c_kaudal = mountKaudal;
  window.VIZ.kl19c_sedasyon = mountSedasyon;
  window.VIZ.kl19c_laringospazm = mountLaringospazm;
  window.VIZ.kl19c_krup_agri = mountKrupAgri;
})();
