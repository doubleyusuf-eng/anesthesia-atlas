(function () {
  'use strict';

  function mountPoca(el) {
    if (!window.SEKIL) return;
    SEKIL.adim(el, {
      vb: [640, 260],
      vbDar: [360, 310],
      baslik: 'POCA Kayıt Sistemi: pediatrik perioperatif kardiyak arrest profili',
      oto: false,
      adimlar: [
        {
          ad: '1. İnsidans & Risk Grubu',
          metin: 'Anestezi ilişkili risk ~1,4/10.000; arrestlerin %55’i süt çocuklarında (<1 ay en riskli). Çoğu indüksiyonda gelişir; mortalite ASA 1–2’de %4, ASA 3–5’te %37’dir; acil cerrahi de riski artırır [[K7 s. 1689]].',
          ciz: function (S, t, m) {
            var dar = (m && m.dar) || (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 78, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Genel İnsidans & Yaş Dağılımı', 'Anestezi ilişkili: ~1,4/10.000 (%33 ASA 1–2)', 'Arrestlerin %55’i bebek · En riskli: <1 ay'] }),
                S.ok([[180, 92], [180, 114]], { renk: 'crit' }),
                S.kutu(14, 114, 332, 78, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Zamanlama ve Öncü Uyarılar', 'En sık İNDÜKSİYON sırasında ortaya çıkar', 'Öncü: Bradikardi + Hipotansiyon + ↓ SpO2'] }),
                S.ok([[180, 192], [180, 214]], { renk: 'warn' }),
                S.kutu(14, 214, 332, 78, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Mortalite & Nörolojik Sonuç', 'Mortalite %26 · Kalıcı %6 · Yok/geçici %68', 'ASA 1–2 %4 vs ASA 3–5 %37 (acil cerrahi ↑)'] })
              ].join('');
            }
            return [
              S.kutu(18, 22, 290, 96, { dolgu: 'crit-soft', renk: 'crit', yazi: ['İnsidans ve Yaş Profili', 'Risk ~1,4 / 10.000 · %33’ü ASA 1–2', 'Arrestlerin %55’i süt çocuğunda', 'En yüksek risk <1 ay yenidoğanda'] }),
              S.kutu(332, 22, 290, 96, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Zamanlama & Öncü İşaretler', 'En sık indüksiyon evresinde gelişir', 'Bradikardi · Hipotansiyon · Düşük SpO2', 'ASA ≥3 ve acil cerrahi mortaliteyi artırır'] }),
              S.ok([[163, 118], [163, 148]], { renk: 'crit' }),
              S.ok([[477, 118], [477, 148]], { renk: 'warn' }),
              S.kutu(60, 148, 520, 88, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Sonuç Dağılımı (289 POCA olgusunda 150 anestezi ilişkili arrest)', 'Mortalite %26 (ASA 1–2’de %4 vs ASA 3–5’te %37) · Kalıcı hasar %6', 'Hastaların %68’inde hasar yok veya yalnızca geçici hasar'] })
            ].join('');
          }
        },
        {
          ad: '2. İlaç & KV Mekanizma',
          metin: 'İlaç nedenli arrestlerin 2/3’ü halotan KV depresyonuna, %9’u negatif aspirasyona rağmen kaudal blokta İV lokal anestezik enjeksiyonuna bağlıydı; KV grupta >%50 doğumsal kalp hastasıdır. Dağılım: ilaç %37, KV %21, solunum %20, ekipman %7, diğer %4 [[K7 s. 1689–1690]].',
          ciz: function (S, t, m) {
            var dar = (m && m.dar) || (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 86, { dolgu: 'clin-soft', renk: 'clin', yazi: ['İlaç İlişkili Arrest (En Sık Grup)', '2/3’ü halotan kaynaklı KV depresyon', '%9’u kaudalde negatif asp. sonrası İV LA!'] }),
                S.ok([[180, 100], [180, 124]], { renk: 'clin' }),
                S.kutu(14, 124, 332, 82, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Kardiyovasküler Mekanizmalar', 'Çoğunda net neden yok (>%50 doğumsal kalp)', 'Bilinenler: Kanama · Transfüzyon · Sıvı'] }),
                S.kutu(14, 220, 332, 70, { dolgu: 'ok-soft', renk: 'ok', yazi: ['POCA dağılımı (Şekil 42–2)', 'İlaç %37 · KV %21 · Solunum %20', 'Ekipman %7 · Diğer %4'] })
              ].join('');
            }
            return [
              S.kutu(18, 28, 292, 104, { dolgu: 'clin-soft', renk: 'clin', yazi: ['İlaç İlişkili Arrestler', 'Halotan KV depresyonu: ilaç grubunun 2/3’ü', '%9: kaudal girişimde negatif aspirasyon', 'sonrası kazara İV lokal anestezik enjeksiyonu'] }),
              S.kutu(330, 28, 292, 104, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Kardiyovasküler Nedenler', 'Çoğunda net neden yok (>%50 DKH var)', 'Tanımlanabilenler: Kanama ve transfüzyon,', 'yetersiz ya da uygunsuz sıvı tedavisi'] }),
              S.kutu(60, 156, 520, 76, { dolgu: 'ok-soft', renk: 'ok', yazi: ['POCA mekanizma dağılımı (Şekil 42–2)', 'İlaç %37 · Kardiyovasküler %21 · Solunum %20 · Ekipman %7 · Diğer %4'] })
            ].join('');
          }
        },
        {
          ad: '3. Solunum & Ekipman',
          metin: 'Solunum arrestleri sıklık sırasıyla laringospazm, hava yolu obstrüksiyonu ve zor entübasyondur; ekipmanda en sık santral kateter (pnömotoraks, hemotoraks, tamponad) sorumludur [[K7 s. 1690]].',
          ciz: function (S, t, m) {
            var dar = (m && m.dar) || (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 92, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Solunum Mekanizmaları (Azalan Sıra)', '1. Laringospazm (çoğunlukla indüksiyonda)', '2. Obstrüksiyon · 3. Zor entübasyon', '(Çoğunda altta yatan major hastalık var)'] }),
                S.kutu(14, 122, 332, 80, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Ekipman İlişkili Arrest (En Sık)', 'Santral venöz kateter komplikasyonu:', 'Pnömotoraks · Hemotoraks · Tamponad'] }),
                S.kutu(14, 218, 332, 72, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Nörotoksisite & Malign Hipertermi', 'Hayvanda kaygı var; klinikte benzeri yok', 'Çocuklarda MH riski erişkinden yüksektir'] })
              ].join('');
            }
            return [
              S.kutu(18, 26, 292, 106, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Solunum Mekanizmaları (Azalan Sıra)', '1) Laringospazm (en sık indüksiyonda)', '2) Hava yolu obstrüksiyonu', '3) Zor entübasyon (çoğunda major ek hastalık)'] }),
              S.kutu(330, 26, 292, 106, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Ekipman & Diğer Riskler', 'Santral venöz kateter: pnömotoraks, hemotoraks,', 'kardiyak tamponad en sık ekipman nedenidir', 'Çocuklarda malign hipertermi riski daha yüksek'] }),
              S.kutu(60, 156, 520, 76, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Gelişimsel Nörotoksisite Değerlendirmesi', 'Hayvan çalışmalarında tutarlı kaygı var; klinik veride eşdeğer olumsuz sonuç yok'] })
            ].join('');
          }
        }
      ]
    });
  }

  function mountPreop(el) {
    if (!window.SEKIL) return;
    SEKIL.sahne(el, {
      vb: [640, 240],
      vbDar: [360, 290],
      baslik: 'Preoperatif değerlendirme: ÜSYE kararı, üfürüm–açlık ve premedikasyon',
      secenek: {
        id: 'mod',
        ad: 'Başlık',
        liste: [
          { d: 'usye', ad: 'ÜSYE Karar Ağacı' },
          { d: 'ufurum', ad: 'Üfürüm & Açlık 2-4-6' },
          { d: 'premed', ad: 'Premedikasyon Dozları' }
        ]
      },
      ciz: function (S, t, p) {
        var mod = p.mod || 'usye';
        var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
        if (mod === 'usye') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 76, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Son 2–4 Haftada Viral ÜSYE Riski', 'Hışıltı 10 kat ↑ · Laringospazm 5 kat ↑', 'Hipoksemi/atelektazi (ateş/öksürükte ↑)'] }),
              S.ok([[180, 90], [180, 114]], { renk: 'warn' }),
              S.kutu(14, 114, 332, 74, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Erteleme / Devam Üçlü Kriteri', '1. Semptom şiddeti (infeksiyöz vs alerjik)', '2. Cerrahi aciliyeti · 3. Eşlik eden hastalıklar'] }),
              S.kutu(14, 202, 332, 74, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Anestezi Verilecekse Koruma Planı', 'Antikolinerjik / albuterol · Entübasyondan kaçın', 'Nemli gaz ver · PACU izlemini uzat'] })
            ].join('');
          }
          return [
            S.kutu(18, 22, 292, 94, { dolgu: 'warn-soft', renk: 'warn', yazi: ['2–4 Haftalık Viral ÜSYE Riski', 'Hışıltı 10 kat ↑ · Laringospazm 5 kat ↑', 'Ağır öksürük, yüksek ateş veya reaktif', 'hava yolu öyküsünde risk en yüksektir'] }),
            S.kutu(330, 22, 292, 94, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Klinik Karar Eksenleri', 'Enfeksiyöz vs alerjik/vazomotor ayrımı', 'Semptom şiddeti + Cerrahi aciliyeti +', 'Altta yatan eşlik eden hastalıklar'] }),
            S.kutu(60, 138, 520, 82, { dolgu: 'ok-soft', renk: 'ok', yazi: ['ÜSYE’li Çocukta Perioperatif Strateji', 'Antikolinerjik veya inhale albuterol düşün · Mümkünse entübasyon yerine LMA', 'İnspire gazları nemlendir · PACU gözlem süresini normalden uzun tut'] })
          ].join('');
        }
        if (mod === 'ufurum') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 82, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Masum Üfürüm (>%30 normal çocukta)', 'Yumuşak, kısa sistolik ejeksiyon, yayılımsız', 'Sol üst: pulmoner akım · Sol alt: Still'] }),
              S.kutu(14, 110, 332, 80, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Kardiyoloji + EKO Endikasyonları', 'Semptomatik (beslenme/gelişme geriliği)', 'Kaba/holosistolik/diyastolik · Nabız farkı'] }),
              S.kutu(14, 204, 332, 72, { dolgu: 'clin-soft', renk: 'clin', yazi: ['ASA Açlık Kuralları (Aspirasyon ~1:1000)', 'Berrak sıvı 2 sa · Anne sütü 4 sa', 'Mama / Süt / Hafif öğün 6 sa'] })
            ].join('');
          }
          return [
            S.kutu(18, 22, 292, 98, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Masum Üfürüm (>%30 Normal Çocuk)', 'Yumuşak, kısa sistolik, yayılım yok', 'Sol üst sternal: pulmoner ejeksiyon', 'Sol alt sternal: LV→Aort (Still üfürümü)'] }),
            S.kutu(330, 22, 292, 98, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Patolojik Üfürüm (Kardiyoloji + EKO)', 'Beslenme güçlüğü, büyüme geriliği, yorgunluk', 'Şiddetli, kaba, holosistolik veya diyastolik', 'Geniş yayılım · Sıçrayıcı/zayıf nabızlar'] }),
            S.kutu(60, 142, 520, 78, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Sağlıklı Çocukta Preoperatif Açlık (2–4–6 Kuralı)', 'Berrak sıvı: 2 sa · Anne sütü: 4 sa · Mama / hafif öğün: 6 sa (aspirasyon ~1:1000)'] })
          ].join('');
        }
        if (dar) {
          return [
            S.kutu(14, 14, 332, 84, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Oral / Nazal Sedatif Premedikasyon', 'Oral midazolam 0,3–0,5 mg/kg (max 15; 20–45 dk)', 'Oral ketamin 4–6 mg/kg (+ midazolam)', 'İntranazal: Deksmedetomidin 1–2 mcg/kg'] }),
            S.kutu(14, 112, 332, 82, { dolgu: 'warn-soft', renk: 'warn', yazi: ['IM / Rektal / Transmukozal Alternatifler', 'IM: Midazolam 0,1–0,15 | Ketamin 2–3+Atropin 0,02', 'Rektal: Midazolam 0,5–1 | Metoheksital 25–30', 'Fentanil lolipop 5–15 mcg/kg (düzey uzar)'] }),
            S.kutu(14, 208, 332, 68, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Atropin & Yaş Kısıtlaması', 'Yenidoğan/hasta bebekte sedatiften kaçınılır', 'Atropin <3 ay hipotansiyon & sekresyonu azaltır'] })
          ].join('');
        }
        return [
          S.kutu(18, 22, 292, 102, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Oral ve İntranazal Premedikasyon', 'Oral midazolam: 0,3–0,5 mg/kg (maks 15 mg)', 'Yatan: düşük midazolam + oral ketamin 4–6', 'İntranazal: deksmedetomidin 1–2 mcg/kg', 'Fentanil lolipop: 5–15 mcg/kg (uzamış emilim)'] }),
          S.kutu(330, 22, 292, 102, { dolgu: 'warn-soft', renk: 'warn', yazi: ['IM / Rektal (İş Birliği Yoksa)', 'IM midazolam 0,1–0,15 mg/kg (maks 10 mg)', 'IM ketamin 2–3 mg/kg + atropin 0,02 mg/kg', 'Rektal midazolam 0,5–1 mg/kg (maks 20 mg)', 'Rektal metoheksital %10: 25–30 mg/kg'] }),
          S.kutu(60, 144, 520, 76, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Yenidoğan/Hasta Süt Çocuğu & Antikolinerjik Notu', 'Sedatif premedikasyon genellikle verilmez · Atropin (<3 ay, ÜSYE, ketamin) indüksiyonda İV tercih'] })
        ].join('');
      },
      metin: function (p) {
        var mod = p.mod || 'usye';
        if (mod === 'usye') return 'Son 2–4 haftada ÜSYE hışıltıyı 10 kat, laringospazmı 5 kat artırır; karar semptom şiddeti, aciliyet ve ek hastalığa göre verilir [[K7 s. 1691–1692]].';
        if (mod === 'ufurum') return 'Masum üfürümler >%30 çocukta görülür; ASA kuralı 2 saat berrak sıvı, 4 saat anne sütü ve 6 saat mama/hafif öğündür [[K7 s. 1692–1693]].';
        return 'Yenidoğan ve hasta süt çocuklarında sedatif premedikasyondan kaçınılır; oral midazolam 20–45 dk içinde etki gösterir [[K7 s. 1693]].';
      }
    });
  }

  function mountMonit(el) {
    if (!window.SEKIL) return;
    SEKIL.adim(el, {
      vb: [640, 240],
      vbDar: [360, 290],
      baslik: 'Pediatrik monitörizasyon, kapnografi hataları ve metabolik koruma',
      oto: false,
      adimlar: [
        {
          ad: '1. Preduktal & Isı ≥26°C',
          metin: 'Yenidoğanda preduktal SpO2 için sağ el/kulak memesi, arter kanülasyonu için sağ radyal arter seçilir; oda sıcaklığı ≥26°C tutulmalıdır [[K7 s. 1694–1695]].',
          ciz: function (S, t, m) {
            var dar = (m && m.dar) || (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 78, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Preduktal SpO2 ve Arter Tercihi', 'SpO2: Sağ el veya kulak memesi', 'Arter: Sağ radyal (karotis/retina O2)'] }),
                S.kutu(14, 108, 332, 78, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Sıcaklık Koruması ve Yanık Uyarısı', 'Ameliyathane ≥26°C · Sıcak gaz/sıvı', 'Battaniye/lamba (yanık riskine dikkat)'] }),
                S.kutu(14, 202, 332, 72, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Klinik Akustik İzlem', 'Prekordiyal / özofageal stetoskop:', 'Kalp hızı + ses kalitesi + açıklık'] })
              ].join('');
            }
            return [
              S.kutu(18, 22, 292, 96, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Preduktal İzlem (Yenidoğan)', 'SpO2 probu: Sağ el veya kulak memesi', 'Arteriyel hat: Sağ radyal (karotis/retina O2)', 'Alternatif: Femoral, sol radyal, dorsalis pedis'] }),
              S.kutu(330, 22, 292, 96, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Sıcaklık Yönetimi (MH & Hipotermi)', 'Oda ≥26°C · Gaz ve IV/irrigasyon sıvı ısıt', 'Battaniye/lamba (aşırı ısıtmada yanık önle)', 'Prekordiyal/özofageal stetoskop çok yararlı'] }),
              S.kutu(60, 140, 520, 78, { dolgu: 'basic-soft', renk: 'basic', yazi: ['İnvaziv Hat ve USG Kuralı', 'İnternal juguler kateterde USG zorunlu (arterde yardımcı) · Küçük yıkama (hava/sıvı/heparin önle)'] })
            ].join('');
          }
        },
        {
          ad: '2. Kapnografi Hatası',
          metin: '<10 kg’da mainstream hatalıdır; sidestreamde ise yüksek inspire CO2 ve düşük tepe CO2 görülür. Çözüm: distal ETT ucu örnekleme + kısa hat + 100–150 mL/dk akım [[K7 s. 1694]].',
          ciz: function (S, t, m) {
            var dar = (m && m.dar) || (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 78, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Küçük Çocukta Kapnografi Sorunu', 'Mainstream (<10 kg): doğruluğu düşüktür', 'Sidestream: Bazal ↑, Tepe CO2 ↓ (yanlış)'] }),
                S.ok([[180, 92], [180, 118]], { renk: 'ok' }),
                S.kutu(14, 118, 332, 92, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Doğruluğu Artıran 3 Teknik Adım', '1. Örnekleme ETT distal ucuna yakın', '2. Örnekleme hattını olabildiğince kısalt', '3. Çekme akımını 100–150 mL/dk düşür'] }),
                S.kutu(14, 224, 332, 52, { dolgu: 'clin-soft', renk: 'clin', yazi: ['EtCO2: Tüp yeri + debi + MH erken uyarı'] })
              ].join('');
            }
            return [
              S.kutu(18, 28, 284, 108, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Küçük Çocukta Hata Kaynakları', 'Mainstream: <10 kg’da doğruluk azalır', 'Sidestream (yan akım):', '• İnspire (bazal) CO2 yanlış YÜKSEK', '• Ekspire (tepe) CO2 yanlış DÜŞÜK'] }),
              S.ok([[302, 82], [336, 82]], { renk: 'ok' }),
              S.kutu(336, 28, 286, 108, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Düzeltici 3 Önlem', '1) ETT distal ucuna en yakın örnekleme', '2) En kısa örnekleme hattı', '3) Düşük örnekleme akımı: 100–150 mL/dk'] }),
              S.kutu(60, 158, 520, 62, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Kapnografi İşlevi: Ventilasyon yeterliliği · Kalp debisi değişimi · ETT konumu · Erken MH'] })
            ].join('');
          }
        },
        {
          ad: '3. Hipoglisemi Eşikleri',
          metin: 'Prematüre, SGA, TPN ve diyabetik anne bebekleri sık glukoz ölçümü ister: tedavi sınırı yenidoğanda <30, bebekte <40, çocukta <60, erişkinde <80 mg/dL’dir [[K7 s. 1695]].',
          ciz: function (S, t, m) {
            var dar = (m && m.dar) || (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 76, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Hipoglisemiye Yüksek Riskli Grup', 'Prematüre · SGA (gestasyon yaşı küçük)', 'TPN alan bebekler · Diyabetik anne bebeği'] }),
                S.kutu(14, 104, 332, 92, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Acil Tedavi Gerektiren Eşikler', 'Yenidoğan: <30 · Bebek: <40 mg/dL', 'Çocuk: <60 · Erişkin: <80 mg/dL'] }),
                S.kutu(14, 210, 332, 64, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Büyük Cerrahi & Transfüzyon Örneklemi', 'AKG · Hemoglobin · Potasyum · İyonize Ca'] })
              ].join('');
            }
            return [
              S.kutu(18, 26, 292, 96, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Sık Kan Şekeri İzlemi Gerekenler', 'Prematüre ve SGA yenidoğanlar', 'Total parenteral beslenme (TPN) alanlar', 'Diyabetik anne bebekleri (DMB)'] }),
              S.kutu(330, 26, 292, 96, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Acil Müdahale Eşikleri', 'Yenidoğan: <30 mg/dL | Bebek: <40 mg/dL', 'Çocuk: <60 mg/dL | Erişkin: <80 mg/dL'] }),
              S.kutu(60, 144, 520, 74, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Kritik Hasta / Büyük Cerrahi / Transfüzyon Laboratuvarı', 'Arteriyel kan gazı · Hemoglobin · Serum potasyum · İyonize kalsiyum sık izlenir'] })
            ].join('');
          }
        }
      ]
    });
  }

  function mountInduksiyon(el) {
    if (!window.SEKIL) return;
    SEKIL.sahne(el, {
      vb: [640, 240],
      vbDar: [360, 290],
      baslik: 'Pediatrik indüksiyon yolları, eksitasyon önlemleri ve acil vasküler erişim',
      secenek: {
        id: 'sec',
        ad: 'Aşama',
        liste: [
          { d: 'iv_inh', ad: 'İV vs İnhalasyon' },
          { d: 'sevo', ad: 'Sevo & Laringospazm' },
          { d: 'damar', ad: 'Zor İV & Tibial İO' }
        ]
      },
      ciz: function (S, t, p) {
        var sec = p.sec || 'iv_inh';
        var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
        if (sec === 'iv_inh') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 82, { dolgu: 'basic-soft', renk: 'basic', yazi: ['İV İndüksiyon (Yol Varsa / Aspirasyon)', 'Propofol 2–3 + NMB (veya +lido+opiyat)', 'Hızlı etki & acil yol · LMA’da NMB gerekmez'] }),
              S.kutu(14, 110, 332, 84, { dolgu: 'clin-soft', renk: 'clin', yazi: ['İnhalasyon / Steal İndüksiyon', 'EMLA ≥30–60 dk ister · Çoğunda İV yol yok', 'Oral midazolam → steal · Oturma · Aroma'] }),
              S.kutu(14, 208, 332, 68, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Özel Durum: Uyanık & İM Ketamin', 'Direnen/otizm: İM ketamin 5–10 mg/kg', 'Kritik zor hava yolu: Topikal uyanık entübasyon'] })
            ].join('');
          }
          return [
            S.kutu(18, 22, 292, 102, { dolgu: 'basic-soft', renk: 'basic', yazi: ['İntravenöz İndüksiyon', 'Propofol 2–3 mg/kg + NMB (süks. öncesi atropin)', 'Alternatif: Propofol + lidokain + opiyat (paralizansız)', 'Avantaj: Hızlı kontrol + acil ilaç yolu hazır'] }),
            S.kutu(330, 22, 292, 102, { dolgu: 'clin-soft', renk: 'clin', yazi: ['İnhalasyon İndüksiyonu (İğnesiz)', 'EMLA (30–60 dk temas) her zaman yeterli olmaz', 'Steal indüksiyon + gaz üfleme + oturma + aroma', 'Dirençli/otistik olgu: İM ketamin 5–10 mg/kg'] }),
            S.kutu(60, 144, 520, 74, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Zorunlu Uyanık Entübasyon ve Hava Yolu Desteği', 'Kritik hasta/zor hava yolunda topikal uyanık · Oral airway dili tutar · Nazalden kaçın!'] })
          ].join('');
        }
        if (sec === 'sevo') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 80, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Sevofluran Gaz Sekansları', '%70 N2O/%30 O2 + her birkaç solukta +%0,5 sevo', 'Tek/iki soluk: %60 N2O içinde %7–8 sevofluran'] }),
              S.kutu(14, 108, 332, 82, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Eksitasyon & Laringospazm Güvenliği', 'Desfluran/izofluran keskin → öksürük/laringospazm!', 'Kesintisiz 10 cm H2O PEEP genelde spazmı açar'] }),
              S.kutu(14, 204, 332, 72, { dolgu: 'warn-soft', renk: 'warn', yazi: ['İV Yokken Acil İM Kurtarma Kiti', 'İM süksinilkolin 4 mg/kg (maks 150 mg)', '+ İM atropin 0,02 mg/kg (maks 0,4 mg) hazır!'] })
            ].join('');
          }
          return [
            S.kutu(18, 22, 292, 98, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Sevofluran İndüksiyon Tekniği', '%70 N2O / %30 O2 içine +%0,5 sevofluran artışı', 'Tek/iki soluk indüksiyon: %60 N2O + %7–8 sevo', 'Desfluran & izoflurandan keskinlik nedeniyle kaçın'] }),
            S.kutu(330, 22, 292, 98, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Eksitasyon & Derin Sevo Riski', 'Eksitasyonda uyarı → laringospazm (10 cm H2O PEEP)', 'Derin sevo entübasyonda İV yoksa arrest riski', 'Maske PBV sonrası mide şişerse nazikçe OG/NG'] }),
            S.kutu(60, 140, 520, 78, { dolgu: 'warn-soft', renk: 'warn', yazi: ['İntravenöz Erişim Öncesi Hazır Acil İlaçlar', 'İM süksinilkolin 4 mg/kg (maks 150 mg) + İM atropin 0,02 mg/kg (maks 0,4 mg)'] })
          ].join('');
        }
        if (dar) {
          return [
            S.kutu(14, 14, 332, 82, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Zor İntravenöz Erişim (>2 Yaşta Kolay)', 'YBÜ bebekleri ve 1 yaş cilt altı yağı zorlaştırır', 'Ayak bileği safen veni + transillüminasyon / USG'] }),
            S.kutu(14, 110, 332, 78, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Kateter & Paradoksal Hava Embolisi', 'Transfüzyon yoksa yenidoğan/bebekte 24G yeter', 'Gizli PFO nedeniyle tüm hava kabarcıklarını çıkar!'] }),
            S.kutu(14, 202, 332, 74, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Acil Tibial İntraosseöz (İO) Yol', 'Tibia medüller sinüzoidine 18G İO iğne (PALS)', 'Tüm İV ilaçlar İV hıza yakın etkiyle verilir'] })
          ].join('');
        }
        return [
          S.kutu(18, 22, 292, 98, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Periferik Venöz Erişim İpuçları', '1 yaş yağ dokusu ve YBÜ bebeklerinde zor', 'Ayak bileği safen veninin yerleşimi sabittir', 'Transillüminasyon veya USG · 24G kateter'] }),
          S.kutu(330, 22, 292, 98, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Hava Embolisi & Acil İntraosseöz Yol', 'Gizli PFO: tüm kabarcıkları hattan uzaklaştır', 'Acil İV yoksa: Tibia medüllasına 18G İO iğne', 'PALS/ACLS standardı · İV’ye yakın etki hızı'] }),
          S.kutu(60, 140, 520, 78, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Maske Ventilasyonu Anatomi Uyarısı', 'Submandibuler yumuşak dokulara bası yapma · Nazal airway adenoid/burun kanatır → oral airway kullan'] })
        ].join('');
      },
      metin: function (p) {
        var sec = p.sec || 'iv_inh';
        if (sec === 'iv_inh') return 'İV yol yoksa sevofluran inhalasyonu ("steal induction") seçilir; EMLA 30–60 dk temas ister [[K7 s. 1695–1696]].';
        if (sec === 'sevo') return 'Eksitasyonda laringospazm 10 cm H2O PEEP ile açılır; derin sevofluran öncesi İM süksinilkolin + atropin hazır olmalıdır [[K7 s. 1697–1698]].';
        return 'Ayak bileği safen veni, transillüminasyon/USG ve PFO için kabarcıksız hat esastır; acilde 18G tibial İO yol hayat kurtarır [[K7 s. 1698]].';
      }
    });
  }

  function mountEttLma(el) {
    if (!window.SEKIL) return;
    function lmaNo(yas) {
      if (yas < 3) return '#2 (1–3 yaş)';
      if (yas < 8) return '#2,5 (3–8 yaş)';
      return '#3 (8–12 yaş)';
    }
    function fmtNum(v) {
      return Number(v).toFixed(1).replace('.', ',');
    }
    SEKIL.sahne(el, {
      vb: [640, 240],
      vbDar: [360, 300],
      baslik: 'Canlı pediatrik ETT boyut/derinlik, kaçak testi, LMA ve ventilasyon hesaplayıcısı',
      secenek: {
        id: 'grup',
        ad: 'Hasta Grubu',
        liste: [
          { d: 'yas', ad: 'Yaş Bazlı (1–12y)' },
          { d: 'term', ad: 'Term Yenidoğan' },
          { d: 'prem', ad: 'Prematüre' }
        ]
      },
      param: [
        { id: 'yas', ad: 'Yaş', min: 1, max: 12, adim: 0.5, deger: 4, ondalik: 1, birim: ' yıl' },
        { id: 'kg', ad: 'Ağırlık', min: 2, max: 50, adim: 1, deger: 16, ondalik: 0, birim: ' kg' }
      ],
      ciz: function (S, t, p) {
        var grup = p.grup || 'yas';
        var yas = Number(p.yas) || 4;
        var kg = Number(p.kg) || 16;
        var dar = (typeof window !== 'undefined' && window.innerWidth < 600);

        var kafsizTxt, kafliTxt, derinlikTxt, ventTxt, lmaTxt, yedekTxt;
        if (grup === 'prem') {
          kafsizTxt = '2,5–3,0 mm';
          kafliTxt = 'Aspirasyon riskinde küçültülmüş';
          yedekTxt = '2,0 ve 3,5 mm hazır';
          derinlikTxt = '6–9 cm · glottis + 1–2 cm';
          ventTxt = 'PCV (PIP 15–18 cm H2O) · 1 L balon';
          lmaTxt = 'LMA: tabloda yok (—)';
        } else if (grup === 'term') {
          kafsizTxt = '3,0–3,5 mm';
          kafliTxt = 'Aspirasyon riskinde küçültülmüş';
          yedekTxt = '2,5 ve 4,0 mm hazır';
          derinlikTxt = '9–10 cm · glottis + 1–2 cm';
          ventTxt = 'PCV (PIP 15–18 cm H2O) · 1 L balon';
          lmaTxt = 'LMA #1';
        } else {
          var id = 4 + yas / 4;
          var kafId = id - 0.5;
          var len = 12 + yas / 2;
          kafsizTxt = fmtNum(id) + ' mm (4 + Yaş/4)';
          kafliTxt = fmtNum(kafId) + ' mm (örnek: −0,5 mm)';
          yedekTxt = fmtNum(Math.max(2.5, id - 0.5)) + ' ve ' + fmtNum(id + 0.5) + ' mm';
          derinlikTxt = fmtNum(len) + ' cm dudakta (12 + Yaş/2)';
          ventTxt = kg < 10
            ? 'PCV (PIP 15–18 cm H2O) · <10 kg Mapleson/PCV'
            : 'VCV 6–8 mL/kg (' + Math.round(kg * 6) + '–' + Math.round(kg * 8) + ' mL) · Veya PCV';
          lmaTxt = 'LMA ' + lmaNo(yas);
        }

        if (dar) {
          return [
            S.kutu(14, 14, 332, 86, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Endotrakeal Tüp (İç Çap & Yedek)', 'Kafsız: ' + kafsizTxt, 'Kaflı öneri: ' + kafliTxt + ' · Yedek: ' + yedekTxt] }),
            S.kutu(14, 114, 332, 84, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Yerleşim, Kaçak Testi & LMA', 'Derinlik: ' + derinlikTxt, 'Kaçak testi: 15–25 cm H2O · ' + lmaTxt] }),
            S.kutu(14, 212, 332, 74, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Ventilasyon & Devre Seçimi', ventTxt, 'Kısa/sert devre · HME ölü boşluğu dikkat'] })
          ].join('');
        }
        return [
          S.kutu(18, 20, 292, 102, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Endotrakeal Tüp Boyutu', 'Kafsız: ' + kafsizTxt, 'Kaflı (küçük boy): ' + kafliTxt, 'Arabada yedek: ' + yedekTxt] }),
          S.kutu(330, 20, 292, 102, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Derinlik & LMA Boyutu', 'Dudak hizası: ' + derinlikTxt, 'Kaçak testi hedefi: 15–25 cm H2O', 'LMA boyutu: ' + lmaTxt] }),
          S.kutu(60, 142, 520, 78, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Solunum Devresi ve Ventilasyon Stratejisi (' + kg + ' kg)', ventTxt + ' · Omuz altı havlu + simit yastık + düz bleyd'] })
        ].join('');
      },
      metin: function (p) {
        var grup = p.grup || 'yas';
        var yas = Number(p.yas) || 4;
        var kg = Number(p.kg) || 16;
        if (grup === 'prem') {
          return 'Prematürede 2,5–3,0 mm tüp seçilir; glottisi 1–2 cm geçmeli, 15–25 cm H2O kaçak testi ve <10 kg için PCV (15–18 cm H2O) uygulanmalıdır [[K7 s. 1699–1701]].';
        }
        if (grup === 'term') {
          return 'Term yenidoğanda 3,0–3,5 mm tüp ve düz bleyd kullanılır; dudakta 9–10 cm (Tablo 42–6); sağ ana bronşa ilerletip sesler eşitlenince geri çekmek bir alternatiftir [[K7 s. 1697, 1699–1700]].';
        }
        var id = fmtNum(4 + yas / 4);
        var len = fmtNum(12 + yas / 2);
        return yas + ' yaş (' + kg + ' kg): Kafsız formül ≈ ' + id + ' mm (çoğu klinisyen ≥4,0 mm’de 0,5 mm küçük kaflı tüp seçer), dudak derinliği ≈ ' + len + ' cm; kaçak testi 15–25 cm H2O [[K7 s. 1699–1700]].';
      }
    });
  }

  window.VIZ = window.VIZ || {};
  window.VIZ.kl19b_poca = mountPoca;
  window.VIZ.kl19b_preop = mountPreop;
  window.VIZ.kl19b_monit = mountMonit;
  window.VIZ.kl19b_induksiyon = mountInduksiyon;
  window.VIZ.kl19b_ett_lma = mountEttLma;
})();
