(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.kl18e_fkh = (el) => SEKIL.sahne(el, {
    baslik: 'Fetal kalp hızı (FKH) 3 kategorili sistem ve deselerasyon örüntüleri',
    vb: [640, 255],
    vbDar: [360, 305],
    secenek: {
      id: 'gor',
      ad: 'Örüntü',
      liste: [
        { d: 'tipler', ad: 'Deselerasyon (Tip I–III)' },
        { d: 'kat', ad: '3 Kategorili Sistem' },
        { d: 'skalp', ad: 'Skalp pH ve Tedavi' }
      ]
    },
    ciz: (S, t, p) => {
      const d = S.dar;
      if (p.gor === 'tipler') {
        if (d) {
          return [
            S.kutu(14, 14, 332, 82, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Erken (Tip I): Baş Kompresyonu', 'Kasılmanın tam ayna görüntüsü (vagal yanıt)', 'Genellikle fetal distresle ilişkili DEĞİLDİR'], yc: 'b' }),
            S.kutu(14, 110, 332, 84, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Geç (Tip II): Uteroplasental Yetersizlik', 'Kasılma zirvesi veya sonrasında kalp hızı düşer', 'Değişkenlik kaybı eklenirse ağır dekompansasyon!'], yc: 'b' }),
            S.kutu(14, 208, 332, 82, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Değişken (Tip III): Kord Kompresyonu', 'En sık tip · ani başlar (>30 atım/dk düşüş)', '<60 atım/dk veya >60 sn sürerse asfiksi riski'], yc: 'b' })
          ].join('');
        }
        return [
          S.kutu(16, 20, 192, 210, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Erken (Tip I)', '• Vagal yanıt:', '  baş sıkışması /', '  boyun gerilmesi', '• Kasılmanın ayna', '  görüntüsü', '• Baş inişinde normal'], yc: 'b' }),
          S.kutu(224, 20, 192, 210, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Geç (Tip II)', '• Plasental yetersizlik', '  (atriyal kemoreseptör)', '• Kasılma zirvesi', '  sonrası başlar', '• Değişkenlik yoksa', '  acil doğum!'], yc: 'b' }),
          S.kutu(432, 20, 192, 210, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Değişken (Tip III)', '• En sık deselerasyon', '• Ani başlangıç,', '  kord kompresyonu', '• <60 atım/dk ya da', '  >60 sn / >30 dk', '  sürerse asfiksi'], yc: 'b' })
        ].join('');
      }
      if (p.gor === 'kat') {
        if (d) {
          return [
            S.kutu(14, 14, 332, 82, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Kategori I (Normal)', 'Normal trase', 'Normal bazal FKH: 110–160 atım/dk'], yc: 'b' }),
            S.kutu(14, 110, 332, 82, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Kategori II (Belirsiz / İndetermine)', 'Belirsiz trase', 'Anormal fetal asit–baz durumunu öngörmez'], yc: 'b' }),
            S.kutu(14, 206, 332, 84, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Kategori III (Anormal)', 'Bazal değişkenlik YOK + tekrarlayan geç/değişken', 'desel. veya bradikardi VEYA sinüzoidal örüntü'], yc: 'b' })
          ].join('');
        }
        return [
          S.kutu(16, 20, 192, 210, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Kategori I (Normal)', '• Normal trase', '• Normal bazal FKH', '  110–160 atım/dk', '• Akselerasyon:', '  ≥15 atım/dk, >15 sn', '  (güven verici)'], yc: 'b' }),
          S.kutu(224, 20, 192, 210, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Kategori II (Belirsiz)', '• Belirsiz', '  (indetermine) trase', '• Anormal asit–baz', '  durumunu öngörmez', '• FKH yalancı pozitifliği', '  %35–50'], yc: 'b' }),
          S.kutu(432, 20, 192, 210, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Kategori III (Anormal)', '• Değişkenlik yok +', '  geç/değişken/bradikardi', '• VEYA sinüzoidal patern', '  (hipoksi, ilaç, Rh anemisi)', '• Anormal asit–bazı', '  öngörür'], yc: 'b' })
        ].join('');
      }
      if (d) {
        return [
          S.kutu(14, 14, 332, 86, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Fetal Skalp pH ve FKH Sınırlılığı', 'FKH tek başına %35–%50 yalancı pozitiflik taşır', 'Skalp pH >7,20 → canlı · <7,20 → hızlı doğum'], yc: 'b' }),
          S.kutu(14, 114, 332, 86, { renk: 'clin', dolgu: 'clin-soft', yazi: ['İntrauterin Resüsitasyon Adımları', '1. Aortokaval basıyı kaldır (LUD)', '2. Maternal O2 + IV sıvı / efedrin ver'], yc: 'b' }),
          S.kutu(14, 214, 332, 74, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Uterus Aktivitesini Azalt', 'Oksitosini durdur veya tokolitik uygula'], yc: 'k' })
        ].join('');
      }
      return [
        S.kutu(20, 20, 286, 208, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Fetal Stres (≤45 dk) & Skalp pH', '• Sağlıklı fetüs ≤45 dk hipoksiyi kalp,', '  beyin ve sürrenallere kan kaydırarak kompanse eder', '• FKH yalancı pozitifliği %35–%50’dir', '• Fetal skalp pH <7,20 → operatif doğum', '• pH yorumu FKH ile birlikte yapılmalıdır'], yc: 'b' }),
        S.kutu(334, 20, 286, 208, { renk: 'clin', dolgu: 'clin-soft', yazi: ['İntrauterin Fetüs Tedavisi', '1. Sola uterus deplasmanı (aortokaval basıyı aç)', '2. Maternal ek oksijen uygula', '3. Hipotansiyonda IV sıvı + efedrin ver', '4. Oksitosini kes / gerekirse tokolitik ver', '→ Düzelmezse derhal doğurt'], yc: 'b' })
      ].join('');
    },
    metin: (p) => {
      if (p.gor === 'tipler') return 'Erken deselerasyon baş sıkışmasına bağlı benign vagal yanıttır; değişkenliğin kaybolduğu geç deselerasyon acil doğum gerektirir [[K7 s. 1652–1655]].';
      if (p.gor === 'kat') return 'Kategori III traseler anormal fetal asit–baz durumunu öngörür; sinüzoidal örüntü fetal hipoksi, ilaçlar veya Rh izoimmünizasyonuna bağlı anemiyle ilişkilidir [[K7 s. 1651–1652]].';
      return 'Fetal resüsitasyon anne karnında LUD, oksijen, sıvı/efedrin ve oksitosinin durdurulmasıyla başlar; skalp pH &lt;7,20 hızla doğum gerektirir [[K7 s. 1650, 1655]].';
    }
  });

  VIZ.kl18e_apgar = (el) => SEKIL.sahne(el, {
    baslik: 'Etkileşimli Apgar skoru hesaplayıcısı ve 1. dakika triyajı',
    vb: [640, 230],
    vbDar: [360, 250],
    param: [
      { id: 'hr', ad: 'Kalp hızı (0:yok, 1:<100, 2:>100)', min: 0, max: 2, adim: 1, deger: 2, ondalik: 0 },
      { id: 'sol', ad: 'Solunum (0:yok, 1:düzensiz, 2:ağlıyor)', min: 0, max: 2, adim: 1, deger: 2, ondalik: 0 },
      { id: 'ton', ad: 'Kas tonusu (0:gevşek, 1:fleks., 2:aktif)', min: 0, max: 2, adim: 1, deger: 2, ondalik: 0 },
      { id: 'ref', ad: 'Refleks (0:yok, 1:buruşturma, 2:ağlama)', min: 0, max: 2, adim: 1, deger: 1, ondalik: 0 },
      { id: 'renk', ad: 'Renk (0:mavi/soluk, 1:akrosiyan., 2:pembe)', min: 0, max: 2, adim: 1, deger: 1, ondalik: 0 }
    ],
    ciz: (S, t, p) => {
      const top = Math.round(p.hr + p.sol + p.ton + p.ref + p.renk);
      let renk = 'ok', bas = 'Canlı ve Aktif Yenidoğan (8–10)', alt1 = 'Kurula, sıcak tut, ayağa vurma/sırt ovma ile hafif uyarı', alt2 = 'Burundan koanal atrezi, ağızdan özofagus atrezisi taraması';
      if (top >= 5 && top <= 7) {
        renk = 'warn'; bas = 'Hafif Asfiksi (Apgar 5–7)'; alt1 = 'Yüzüne %100 oksijen üflenirken taktil uyarım yeterlidir'; alt2 = 'Hava yolunu pozisyonla, gerekirse puarla temizle';
      } else if (top >= 3 && top <= 4) {
        renk = 'warn'; bas = 'Orta Derecede Asfiksi (Apgar 3–4)'; alt1 = 'Balon ve maske ile geçici pozitif basınçlı ventilasyon (PBV)'; alt2 = '30–60/dk hız · ilk soluk ≤40 cm H2O, sonrası ≤30 cm H2O';
      } else if (top <= 2) {
        renk = 'crit'; bas = 'Ağır Depresyon (Apgar 0–2)'; alt1 = 'DERHAL endotrakeal entübasyon uygula'; alt2 = 'KAH <60 ise (veya yanıt yoksa) göğüs kompresyonuna başla';
      }
      const d = S.dar;
      if (d) {
        return [
          S.kutu(14, 14, 332, 108, { renk, dolgu: renk + '-soft', yazi: [`TOPLAM APGAR SKORU: ${top} / 10`, bas], yc: 'b' }),
          S.kutu(14, 138, 332, 98, { renk: 'basic', dolgu: 'basic-soft', yazi: ['1. Dakika Triyaj Planı', alt1, alt2], yc: 'k' })
        ].join('');
      }
      return [
        S.kutu(20, 22, 220, 184, { renk, dolgu: renk + '-soft', yazi: [`APGAR: ${top} / 10`, `KH:${p.hr} · Sol:${p.sol} · Ton:${p.ton}`, `Ref:${p.ref} · Renk:${p.renk}`], yc: 'b' }),
        S.kutu(260, 22, 360, 184, { renk: 'basic', dolgu: 'basic-soft', yazi: [bas, alt1, alt2, '1. dk skoru sağkalımla; 5. dk skoru', 'sınırlı olarak nörolojik sonuçla ilişkilidir'], yc: 'b' })
      ].join('');
    },
    metin: (p) => {
      const top = Math.round(p.hr + p.sol + p.ton + p.ref + p.renk);
      return `Seçilen bulgularla toplam Apgar skoru <strong>${top}/10</strong>. Normal solunum 30 sn içinde başlar; KAH 120–160, solunum 30–60/dk olmalıdır [[K7 s. 1656–1660]].`;
    }
  });

  VIZ.kl18e_nrp = (el) => SEKIL.adim(el, {
    baslik: 'Neonatal resüsitasyon algoritması: PBV, entübasyon ve göğüs kompresyonu',
    vb: [640, 235],
    vbDar: [360, 265],
    oto: false,
    adimlar: [
      {
        ad: '1. İlk 30 sn & Isıtma',
        metin: 'Belirgin deprese bebekte kord erken klemplenir; term değil, tonusu zayıf ya da solumuyorsa radyan ısıtıcı altında ısıtılır, kurulanır, uyarılır ve omuz altına 2,5 cm havluyla hava yolu açılır [[K7 s. 1656–1657, 1660]].',
        ciz: (S) => {
          if (S.dar) {
            return [
              S.kutu(14, 18, 332, 108, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Doğumda İlk Değerlendirme', 'Term mi? Tonus iyi mi? Soluyor/ağlıyor mu?', 'Evet → anneyle rutin bakım · Hayır → ısıtıcı!'], yc: 'b' }),
              S.kutu(14, 140, 332, 104, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Başlangıç Adımları', 'Isıt, başa nötral pozisyon ver (2,5 cm havlu)', 'Kurula, uyar; gerekiyorsa mekonyumu yönet'], yc: 'b' })
            ].join('');
          }
          return [
            S.kutu(20, 24, 286, 186, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Genel Bakım & Isı Koruma', '• Her doğumda tek görevi bebek olan personel', '• Kafa çıkınca ağız/burun puarla temizlenir', '• Radyan ısıtıcı (hafif Trendelenburg)', '• Deprese bebekte kord erken klemplenir'], yc: 'b' }),
            S.kutu(334, 24, 286, 186, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Mekonyum Kuralı (%10–12 Doğum)', '• İnce sulu mekonyum: yalnız orofarenks puarı', '• Koyu mekonyum (deprese bebekte bile trakeal', '  aspirasyon kanıtı tartışmalı; ≤3 deneme)', '• %10 pnömotoraks riskine dikkat!'], yc: 'b' })
          ].join('');
        }
      },
      {
        ad: '2. PBV (KAH <100)',
        metin: 'Apne, gasping, %100 O2’ye karşın santral siyanoz veya KAH <100/dk varsa %100 O2 ile 30–60/dk PBV ve gerekirse 8F gastrik dekompresyon yapılır [[K7 s. 1660]].',
        ciz: (S) => {
          if (S.dar) {
            return [
              S.kutu(14, 18, 332, 108, { renk: 'warn', dolgu: 'warn-soft', yazi: ['PBV Endikasyonları (4 Ölçüt)', 'Apne · Gasping · Kalıcı santral siyanoz', 'Kalp hızı sürekli <100 atım/dakika'], yc: 'b' }),
              S.kutu(14, 140, 332, 104, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Basınç, Hız ve Değerlendirme', '30–60/dk · İlk ≤40, sonra ≤30 cm H2O', '8F gastrik tüp + göğüs hareketi / kapnografi'], yc: 'b' })
            ].join('');
          }
          return [
            S.kutu(20, 24, 286, 186, { renk: 'warn', dolgu: 'warn-soft', yazi: ['PBV Kuralları (%100 Oksijen)', '• Hız: 30–60 soluk/dakika', '• İlk soluk tepe basıncı ≤40 cm H2O', '• Devamında basınç ≤30 cm H2O', '• 8F mide dekompresyonu ventilasyonu açar'], yc: 'b' }),
            S.kutu(334, 24, 286, 186, { renk: 'clin', dolgu: 'clin-soft', yazi: ['30 Saniye Sonrası Karar', '• KAH >100 ve solunum iyi → PBV kesilir', '• Etkisiz/uzun maske veya ilaç gereksinimi', '  → endotrakeal entübasyon', '• Yanıt yoksa pnömotoraks, TEF, CDH düşün'], yc: 'b' })
          ].join('');
        }
      },
      {
        ad: '3. Entübasyon (ETT)',
        metin: 'Miller 00/0/1 bleydle <1 kg 2,5 mm, 1–2 kg 3 mm, >2 kg 3,5 mm ETT yerleştirilir; dudak düzeyi derinliği = 6 + ağırlık (kg) cm’dir [[K7 s. 1660–1661]].',
        ciz: (S) => {
          if (S.dar) {
            return [
              S.kutu(14, 18, 332, 108, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Tüp Çapı & Laringoskop (Miller 00/0/1)', '<1 kg → 2,5 mm · 1–2 kg → 3,0 mm · >2 kg → 3,5 mm', '20 cm H2O’da hafif kaçak + kapnografi teyidi'], yc: 'b' }),
              S.kutu(14, 140, 332, 104, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Tüp Derinliği ve Zor Hava Yolu', 'Dudak derinliği (cm) = 6 + ağırlık (kg)', '>2,5 kg Pierre Robin vb. → LMA no. 1 yararlı'], yc: 'b' })
            ].join('');
          }
          return [
            S.kutu(20, 24, 286, 186, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Neonatal ETT Boyut & Derinlik', '• <1 kg: 2,5 mm · 1–2 kg: 3,0 mm · >2 kg: 3,5 mm', '• Bleyd: Miller 00, 0 veya 1 (+ VL neonatal bleyd)', '• Dudaktan derinlik = 6 cm + ağırlık (kg)', '• 20 cm H2O’da küçük kaçak · sağ bronşu dışla'], yc: 'b' }),
            S.kutu(334, 24, 286, 186, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Doğrulama ve Alternatif', '• Avuç içi puls oksimetre + kapnografi şart', '• Küçük parmakla hiyoid basısı görüşü artırır', '• >2,5 kg zor entübasyonda (Pierre Robin)', '  LMA no. 1 kurtarıcı olabilir'], yc: 'b' })
          ].join('');
        }
      },
      {
        ad: '4. Kompresyon (3:1)',
        metin: '30 sn yeterli ventilasyona karşın KAH <60 (K7 metni ayrıca 60–80 yükselmiyorsa) ise iki başparmakla 1/3 AP derinlikte 3:1 kompresyon (90 kompr + 30 vent/dk) uygulanır [[K7 s. 1661–1663]].',
        ciz: (S) => {
          if (S.dar) {
            return [
              S.kutu(14, 18, 332, 108, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Göğüs Kompresyonu Endikasyonu', '30 sn %100 O2 PBV sonrası KAH <60 atım/dk', '(K7 metin: 60–80’de artmıyorsa da önerir*)'], yc: 'b' }),
              S.kutu(14, 140, 332, 104, { renk: 'warn', dolgu: 'warn-soft', yazi: ['3:1 Oranı ve Durdurma Eşiği', 'İki başparmakla çevrele · 1/3 AP çap', '90 bası + 30 soluk/dk · KAH >80’de durdur'], yc: 'b' })
            ].join('');
          }
          return [
            S.kutu(20, 24, 286, 186, { renk: 'crit', dolgu: 'crit-soft', yazi: ['İki Başparmak Tekniği (Tercih Edilir)', '• İki elle göğüs çevrelenir, başparmaklar', '  meme başları çizgisinin hemen altında', '• İki parmak tekniğine göre daha yüksek', '  sistolik ve koroner perfüzyon basıncı verir'], yc: 'b' }),
            S.kutu(334, 24, 286, 186, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Ritim ve Eşik Kuralları', '• 3:1 oran: 90 kompresyon + 30 ventilasyon/dk', '  (AHA/AAP 2025: 120 olay/dk; K7 notuna bkz.)', '• Derinlik: göğüs ön–arka çapının ~1/3’ü', '• Spontan KAH >80 atım/dk olunca durdurulur'], yc: 'b' })
          ].join('');
        }
      }
    ]
  });

  VIZ.kl18e_ilac = (el) => SEKIL.sahne(el, {
    baslik: 'Yenidoğan vasküler erişim, sıvı ve resüsitasyon ilaç dozları',
    vb: [640, 250],
    vbDar: [360, 300],
    secenek: {
      id: 'grup',
      ad: 'Başlık',
      liste: [
        { d: 'damar', ad: 'Damar yolu & Sıvı' },
        { d: 'epi', ad: 'Epinefrin & Nalokson' },
        { d: 'diger', ad: 'Bikarbonat, Ca, Glukoz' }
      ]
    },
    ciz: (S, t, p) => {
      const d = S.dar;
      if (p.grup === 'damar') {
        if (d) {
          return [
            S.kutu(14, 14, 332, 84, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Umbilikal Ven Kateteri (3,5F / 5F)', 'Uç deri altında olmalı + serbest kan dönüşü', 'Karaciğere itme → hipertonik karaciğer hasarı!'], yc: 'b' }),
            S.kutu(14, 112, 332, 86, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Hacim Resüsitasyonu (Preterm 2/3 Hipovolemi)', 'Normal KB: 1–2 kg 50/25 · >3 kg 70/40 mm Hg', '10 mL/kg LR, SF veya anneyle çapraz O(-) kan'], yc: 'b' }),
            S.kutu(14, 212, 332, 74, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Umbilikal Arter ve Dikkat', 'Sürekli KB / kan gazı; damara HAVA kaçırma!'], yc: 'k' })
          ].join('');
        }
        return [
          S.kutu(20, 20, 286, 204, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Umbilikal Ven ve Arter Erişimi', '• En kolay ve tercih edilen yol: 3,5F/5F UVK', '• Uç deri altında olmalı (serbest kan dönüşü)', '• Daha derine itilmesi karaciğer hasarı yapabilir', '• Alternatif: periferik ven / ETT · hiç hava verme'], yc: 'b' }),
          S.kutu(334, 20, 286, 204, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Hacim Tedavisi (10 mL/kg)', '• Resüsitasyon gereken pretermlerin 2/3’ü hipovolemik', '• Normal KB: 1–2 kg 50/25; >3 kg 70/40 mm Hg', '• 10 mL/kg Laktatlı Ringer, SF veya çaprazlanmış', '  O Rh-negatif kan (diğer nedenler: Ca↓, Mg↑, Gluk↓)'], yc: 'b' })
        ].join('');
      }
      if (p.grup === 'epi') {
        if (d) {
          return [
            S.kutu(14, 14, 332, 126, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Epinefrin (KAH <60 veya Asistoli)', 'Doz: 0,01–0,03 mg/kg (1:10 000’den 0,1–0,3 mL/kg)', '3–5 dk’da tekrar · ven yoksa ETT ile 1 mL SF içinde'], yc: 'b' }),
            S.kutu(14, 156, 332, 128, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Nalokson (Son 4 Saatte Maternal Opioid)', 'Doz: 0,1 mg/kg IV veya 0,2 mg/kg IM', 'UYARI: Kronik opioid kullanan annede yoksunluk!'], yc: 'b' })
          ].join('');
        }
        return [
          S.kutu(20, 24, 286, 198, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Epinefrin Protokolü', '• Endikasyon: yeterli PBV + kompresyona rağmen', '  asistoli veya spontan KAH <60 atım/dakika', '• Doz: 0,01–0,03 mg/kg (0,1–0,3 mL/kg 1:10 000)', '• 3–5 dk’da bir tekrar; UVK yoksa 1 mL SF’de ETT'], yc: 'b' }),
          S.kutu(334, 24, 286, 198, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Nalokson Protokolü', '• Endikasyon: doğumun son 4 saatinde anneye', '  verilen opioidlere bağlı yenidoğan depresyonu', '• Doz: 0,1 mg/kg IV veya 0,2 mg/kg IM', '• Kronik opioidli annenin bebeğinde yoksunluk yapar!'], yc: 'b' })
        ].join('');
      }
      if (d) {
        return [
          S.kutu(14, 14, 332, 88, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Sodyum Bikarbonat (%4,2 · 0,5 mEq/mL)', '2 mEq/kg (maks. 1 mEq/kg/dk; hipertonik İKK riski!)', 'Yalnız yeterli ventilasyon + belgeli ağır asidoz/>5 dk'], yc: 'b' }),
          S.kutu(14, 116, 332, 84, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Kalsiyum & Glukoz (Yalnız Belgelenmiş Eksikte)', 'Ca glukonat 100 mg/kg (hipokalsemi/Mg toksisitesi)', '%10 Glukoz 8 mg/kg/dk (yalnız glukoz <35 mg/dL!)'], yc: 'b' }),
          S.kutu(14, 214, 332, 72, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Dopamin & Sürfaktan', 'Dopamin 5 mcg/kg/dk · RDS’de ETT sürfaktan'], yc: 'k' })
        ].join('');
      }
      return [
        S.kutu(20, 20, 286, 204, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Sodyum Bikarbonat (%4,2 = 0,5 mEq/mL)', '• Doz: 2 mEq/kg; infüzyon ≤1 mEq/kg/dakika', '  (hızlı infüzyon hipertonisite + İKK yapar!)', '• Yalnız yeterli ventilasyon + belgeli ağır', '  metabolik asidoz veya >5 dk uzamış resüsitasyon'], yc: 'b' }),
        S.kutu(334, 20, 286, 204, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Kalsiyum, Glukoz, Dopamin ve Sürfaktan', '• Ca glukonat 100 mg/kg (CaCl2 30): Mg intoks. / Ca↓', '• %10 Glukoz 8 mg/kg/dk: yalnız glukoz <35 mg/dL', '  (hiperglisemi hipoksik nöron hasarını artırır!)', '• Dopamin 5 mcg/kg/dk; RDS’de ETT sürfaktan'], yc: 'b' })
      ].join('');
    },
    metin: (p) => {
      if (p.grup === 'damar') return 'Umbilikal ven kateteri karaciğere ilerletilmemelidir; resüsitasyon gereken prematürelerin üçte ikisi hipovolemiktir; hacim <code>10 mL/kg</code> ile verilir [[K7 s. 1663–1664]].';
      if (p.grup === 'epi') return 'Epinefrin <code>0,01–0,03 mg/kg</code> (1:10 000) 3–5 dakikada bir tekrarlanır; nalokson kronik opioid kullanan anne bebeklerinde yoksunluğu tetikler [[K7 s. 1664]].';
      return 'Hiperglisemi hipoksik nörolojik hasarı kötüleştirdiğinden glukoz yalnızca belgelenmiş hipoglisemide (&lt;35 mg/dL) verilir [[K7 s. 1664–1665]].';
    }
  });

  VIZ.kl18e_teratojen = (el) => SEKIL.sahne(el, {
    baslik: 'Gebede non-obstetrik cerrahi: teratojenik dönemler ve fetal koruma',
    vb: [640, 250],
    vbDar: [360, 300],
    secenek: {
      id: 'konu',
      ad: 'Boyut',
      liste: [
        { d: 'evr', ad: '3 Teratojen Dönem' },
        { d: 'koruma', ad: 'Fetal Koruma & Laparoskopi' }
      ]
    },
    ciz: (S, t, p) => {
      const d = S.dar;
      if (p.konu === 'evr') {
        if (d) {
          return [
            S.kutu(14, 14, 332, 78, { renk: 'basic', dolgu: 'basic-soft', yazi: ['0–2. Hafta (Pre-implantasyon)', 'Ya hep ya hiç: öldürücü etki veya hiç etkilenmez'], yc: 'b' }),
            S.kutu(14, 106, 332, 86, { renk: 'crit', dolgu: 'crit-soft', yazi: ['3–8. Hafta: EN KRİTİK DÖNEM (Organogenez)', 'İlaç maruziyeti büyük gelişimsel anomaliler yapar'], yc: 'b' }),
            S.kutu(14, 206, 332, 80, { renk: 'warn', dolgu: 'warn-soft', yazi: ['>8. Hafta (Organ Büyümesi Dönemi)', 'Küçük morfolojik / belirgin fizyolojik & büyüme geriliği'], yc: 'b' })
          ].join('');
        }
        return [
          S.kutu(16, 20, 192, 204, { renk: 'basic', dolgu: 'basic-soft', yazi: ['İlk 2 Hafta', '• Ya öldürücü etki', '  ya da hiç etkisiz', '  ("ya hep ya hiç")', '• Embriyo ya kaybedilir', '  ya da etkilenmez'], yc: 'b' }),
          S.kutu(224, 20, 192, 204, { renk: 'crit', dolgu: 'crit-soft', yazi: ['3–8. Haftalar', '• ORGANOGENEZ', '• En duyarlı dönem', '• Majör yapısal ve', '  gelişimsel anomaliler', '• Maruziyeti en aza indir'], yc: 'b' }),
          S.kutu(432, 20, 192, 204, { renk: 'warn', dolgu: 'warn-soft', yazi: ['8. Hafta Sonrası', '• Organ büyümesi', '• Minör morfolojik,', '  ancak belirgin', '  fizyolojik anomali', '  ve büyüme geriliği'], yc: 'b' })
        ].join('');
      }
      if (d) {
        return [
          S.kutu(14, 14, 332, 92, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Uteroplasental Asfiksi Tetikleyicileri', 'Maternal hipotansiyon · hipovolemi · ağır anemi', 'Hipoksemi · belirgin sempatik tonus artışı'], yc: 'b' }),
          S.kutu(14, 120, 332, 84, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Laparoskopi Güvenliği (1. Trimesterde Sık)', 'Hafif-orta maternal hiperventilasyon + düşük', 'insüflasyon basıncı + kısa süre → fetal asidoz ↓'], yc: 'b' }),
          S.kutu(14, 218, 332, 70, { renk: 'ok', dolgu: 'ok-soft', yazi: ['İlaç Maruziyeti Tutumu', 'Hayvan teratojenitesi insan verisinde net değil; N2O gereksiz'], yc: 'k' })
        ].join('');
      }
      return [
        S.kutu(20, 20, 286, 204, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Fetüs ve Gebe Riskleri (%1–2 Gebe)', '• Fizyolojik değişimler tanıyı gizler (ileri hastalık)', '• Hipotansiyon, hipovolemi, ağır anemi, hipoksemi', '  ve sempatik artış uteroplasental transferi bozar', '• Uterusa yakın cerrahi erken eylemi tetikler'], yc: 'b' }),
        S.kutu(334, 20, 286, 204, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Laparoskopi & İlaç Stratejisi', '• Apendektomi (1:1500), kolesistektomi (1:2–10k)', '• Laparoskopi güvenli: hafif-orta hiperventilasyon,', '  insüflasyon basıncı ve işlem süresini sınırla', '• N2O ve gereksiz benzodiazepinden kaçınılır'], yc: 'b' })
      ].join('');
    },
    metin: (p) => {
      if (p.konu === 'evr') return 'Teratojenite açısından en duyarlı dönem organogenezin gerçekleştiği <code>3–8. haftalar</code>dır; yine de tüm anestezik maruziyet en aza indirilmelidir [[K7 s. 1666]].';
      return 'Gebede laparoskopi güvenle yapılabilir; hafif–orta maternal hiperventilasyon ile düşük insüflasyon basıncı ve kısa süre fetal asidozu sınırlar [[K7 s. 1666]].';
    }
  });

  VIZ.kl18e_apandisit = (el) => SEKIL.adim(el, {
    baslik: 'Olgu tartışması: 24 haftalık gebede apandisit ve non-obstetrik cerrahi planı',
    vb: [640, 230],
    vbDar: [360, 260],
    oto: false,
    adimlar: [
      {
        ad: '1. Teknik: Spinal vs GA',
        metin: 'Mümkünse rejyonal anestezi (özellikle toplam ilaç yükü en az ve IV/IT kazası olmayan spinal) açık apendektomide tercih edilir; laparoskopide genel anestezi uygundur [[K7 s. 1666–1667]].',
        ciz: (S) => {
          if (S.dar) {
            return [
              S.kutu(14, 18, 332, 108, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Açık Apendektomi → Spinal Anestezi', 'Aspirasyon, zor hava yolu ve ilaç yükü ↓', 'Epiduraldeki IV/yüksek blok kaza riski yok'], yc: 'b' }),
              S.kutu(14, 140, 332, 100, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Laparoskopik Apendektomi → Genel Anestezi', 'Volatil ajan preterm eylemi baskılayabilir', 'Supinde LUD şart (tek N2O akımı azaltır)'], yc: 'b' })
            ].join('');
          }
          return [
            S.kutu(20, 24, 286, 182, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Spinal Anestezi (Açık Apendektomi)', '• Aspirasyon ve zor hava yolu riskini azaltır', '• Fetüse geçen toplam ilaç miktarı en azdır', '• Epiduraldeki istem dışı intravasküler veya', '  yüksek doz intratekal kaza riskini taşımaz'], yc: 'b' }),
            S.kutu(334, 24, 286, 182, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Genel Anestezi (Laparoskopik)', '• Laparoskopik girişimde tercih edilen teknik', '• Konfor; volatil ajan erken eylemi baskılayabilir', '• Halojenli ajan olmadan tek N2O uterin akımı azaltır', '• Supin pozisyonda daima sola uterus deplasmanı'], yc: 'b' })
          ].join('');
        }
      },
      {
        ad: '2. Fetal İzlem & Tokoliz',
        metin: '≥24 hafta gebede ameliyat hemen öncesi ve derlenmede Doppler FKH ile tokodinamometre izlemi yapılır; düzenli kasılmada ritodrin, MgSO4 veya indometazin verilir [[K7 s. 1667]].',
        ciz: (S) => {
          if (S.dar) {
            return [
              S.kutu(14, 18, 332, 108, { renk: 'basic', dolgu: 'basic-soft', yazi: ['≥24 Hafta Özel Perioperatif İzlem', 'Cerrahi hemen öncesi + derlenme döneminde', 'Doppler FKH ve tokodinamometre (uterin aktivite)'], yc: 'b' }),
              S.kutu(14, 140, 332, 100, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Erken Doğum Kasılmada Müdahale', 'Düzenli kasılmada β-agonist (ritodrin),', 'MgSO4 veya oral/rektal indometazin ile tokoliz'], yc: 'b' })
            ].join('');
          }
          return [
            S.kutu(20, 24, 286, 182, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Özel Monitörizasyon (≥24 Hafta)', '• Standart monitörlere ek olarak', '• Ameliyat hemen öncesi ve anesteziden derlenme', '  sırasında Doppler FKH + tokodinamometre izlemi'], yc: 'b' }),
            S.kutu(334, 24, 286, 182, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Uterin Kasılma Kontrolü', '• Düzenli organize kasılmalar saptanırsa:', '  erkenden β-agonist (ritodrin) eylemi durdurabilir', '• Alternatifler: magnezyum sülfat ve', '  oral veya rektal indometazin'], yc: 'b' })
          ].join('');
        }
      },
      {
        ad: '3. Zamanlama & Siyanür',
        metin: 'Tüm elektif cerrahiler doğumdan 6 hafta sonrasına ertelenir; yarı-elektif olgularda anne–fetüs dengelenir ve olgunlaşmamış fetal karaciğer siyanürü sınırlı metabolize edebileceğinden yüksek doz/uzun nitroprussidden kaçınılır [[K7 s. 1667]].',
        ciz: (S) => {
          if (S.dar) {
            return [
              S.kutu(14, 18, 332, 108, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Cerrahi Zamanlaması Kuralı', 'Tüm elektif ameliyatlar doğumdan 6 hafta sonraya', 'Yalnızca anne/fetüsü tehdit eden aciller yapılır'], yc: 'b' }),
              S.kutu(14, 140, 332, 100, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Kontrollü Hipotansiyon Uyarısı', 'Nitrogliserin/hidralazin kullanılabilir; ancak yüksek', 'doz/uzun nitroprussid → fetal SİYANÜR toksisitesi!'], yc: 'b' })
            ].join('');
          }
          return [
            S.kutu(20, 24, 286, 182, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Cerrahi Zamanlama İlkeleri', '• Elektif cerrahiler: doğumdan 6 hafta sonrasına ertelenir', '• Acil cerrahiler (apandisit vb.): her dönemde yapılır', '• Yarı-elektif/ivedi (kanser, kapak, anevrizma):', '  anne sağlığı ile fetal iyilik dengelenir'], yc: 'b' }),
            S.kutu(334, 24, 286, 182, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Özel Teknikler ve Nitroprussid Riski', '• Nitroprussid, nitrogliserin, hidralazin ve CPB', '  fetal bozulma olmadan kullanılabilmiştir', '• Olgunlaşmamış fetal karaciğer SİYANÜRÜ zor', '  metabolize ettiğinden uzun nitroprussidden kaçın'], yc: 'b' })
          ].join('');
        }
      }
    ]
  });
})();
