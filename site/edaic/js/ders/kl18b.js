(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.kl18b_sinir = (el) => SEKIL.sahne(el, {
    baslik: 'Doğum evreleri ve perineal blok yolakları',
    vb: [640, 250],
    vbDar: [360, 300],
    secenek: {
      id: 'evre',
      ad: 'Evre / teknik',
      liste: [
        { d: 'evre1', ad: '1. evre (T10–L1)' },
        { d: 'evre2', ad: '2. evre (T10–S4)' },
        { d: 'pudendal', ad: 'Pudendal blok' },
        { d: 'terk', ad: 'Paraservikal & kaudal' }
      ]
    },
    ciz: (S, t, p) => {
      const d = S.dar;
      if (p.evre === 'evre1') {
        if (d) {
          return [
            S.kutu(14, 14, 332, 74, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Birinci Evre: Uterus ve Serviks Ağrısı', 'Visseral afferentler → T10–L1 arka boynuz'], yc: 'b' }),
            S.ok([[180, 92], [180, 122]], { renk: 'basic' }),
            S.kutu(14, 126, 332, 72, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Önerilen Nöroaksiyel Yöntemler', 'PIEB · Sürekli epidural · PCEA · KSE'], yc: 'b' }),
            S.kutu(14, 214, 332, 68, { renk: 'ok', dolgu: 'ok-soft', yazi: ['T10–L1 Duyusal Blokaj Yeterlidir', 'Perineal S2–S4 gerilmesi henüz başlamamıştır'], yc: 'k' })
          ].join('');
        }
        return [
          S.kutu(20, 20, 600, 64, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Birinci Evre Ağrısı: Uterus Kontraksiyonu ve Servikal Dilatasyon', 'Sempatik afferent lifler ile T10–L1 segmentlerine taşınır'], yc: 'b' }),
          S.ok([[320, 88], [320, 120]], { renk: 'basic' }),
          S.kutu(20, 124, 286, 98, { renk: 'clin', dolgu: 'clin-soft', yazi: ['İlk Tercih Teknikler', 'PIEB ve sürekli epidural analjezi', 'Vajinal doğuma/sezaryene dönüşe hazır'], yc: 'b' }),
          S.kutu(334, 124, 286, 98, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Dermatomal Hedef: T10–L1', 'Düşük konsantrasyon + opioid sinerjisi', 'Motor blok ve ıkınma kaybı minimaldir'], yc: 'b' })
        ].join('');
      }
      if (p.evre === 'evre2') {
        if (d) {
          return [
            S.kutu(14, 14, 332, 74, { renk: 'accent', dolgu: 'accent-soft', yazi: ['İkinci Evre: Perineal Gerilme Eklenir', 'T10–L1 (uterus) + S2–S4 (pudendal somatik)'], yc: 'b' }),
            S.ok([[180, 92], [180, 122]], { renk: 'accent' }),
            S.kutu(14, 126, 332, 72, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Epidural Uzatma (Top-up)', 'Yarı oturur/oturur pozisyonda 10–15 mL ek doz'], yc: 'b' }),
            S.kutu(14, 214, 332, 68, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Doğumdan Hemen Önce Başlanırsa', 'Tek enjeksiyonlu spinal (eyer bloğu) veya KSE'], yc: 'k' })
          ].join('');
        }
        return [
          S.kutu(20, 20, 600, 64, { renk: 'accent', dolgu: 'accent-soft', yazi: ['İkinci Evre Ağrısı: Pelvik Taban ve Perine Gerilmesi', 'Uterus (T10–L1) + Pudendal somatik afferentler (S2–S4) → T10–S4 hedefi'], yc: 'b' }),
          S.ok([[320, 88], [320, 120]], { renk: 'accent' }),
          S.kutu(20, 124, 286, 98, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Kateter Varsa: Epidural Uzatma', 'Yarı oturur/oturur pozisyonda sakral yayılım', '5 dk test dozu sonrası 10–15 mL ek karışım'], yc: 'b' }),
          S.kutu(334, 124, 286, 98, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Katetersiz Acil / Geç Başlangıç', 'Tek enjeksiyonlu epidural, KSE veya', 'Girişimsel doğumda eyer (saddle) bloğu'], yc: 'b' })
        ].join('');
      }
      if (p.evre === 'pudendal') {
        if (d) {
          return [
            S.kutu(14, 14, 332, 74, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Bilateral Transvajinal Pudendal Blok', 'Koback iğnesi / Iowa trompeti → spina iskiadika altı'], yc: 'b' }),
            S.ok([[180, 92], [180, 122]], { renk: 'basic' }),
            S.kutu(14, 126, 332, 72, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Derinlik ve Lokal Anestezik', 'Sakrospinöz ligamandan 1–1,5 cm · 10 mL %1 lidokain'], yc: 'b' }),
            S.kutu(14, 214, 332, 68, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Olası Komplikasyonlar', 'İntravasküler enjeksiyon · hematom · apse'], yc: 'k' })
          ].join('');
        }
        return [
          S.kutu(20, 20, 600, 64, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Pudendal Sinir Bloğu + Perine İnfiltrasyonu', 'İkinci evrede diğer yöntemler yetersiz kaldığında veya uygulanmadığında'], yc: 'b' }),
          S.kutu(20, 108, 286, 114, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Anatomi ve Doz', 'Iowa trompeti fetüsü/vajinayı korur', 'Sakrospinöz ligamandan 1–1,5 cm derinlik', 'Negatif aspirasyonla 10 mL %1 lidokain / %2 kloroprokain'], yc: 'b' }),
          S.kutu(334, 108, 286, 114, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Komplikasyon Riski', 'İntravasküler enjeksiyon', 'Retroperitoneal hematom', 'Retropsoas veya subgluteal apse'], yc: 'b' })
        ].join('');
      }
      if (d) {
        return [
          S.kutu(14, 14, 332, 126, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Paraservikal Blok (Terk Edildi)', 'Uterus arterine yakın enjeksiyon →', 'Vazokonstriksiyon + uteroplasental yetmezlik', '→ Yüksek fetal bradikardi ve LA düzeyi'], yc: 'b' }),
          S.kutu(14, 156, 332, 126, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Obstetrik Kaudal Blok (Terk Edildi)', 'T10–L1 için çok yüksek hacim gerektirir', 'Erken pelvik kas paralizisi → baş rotasyonu bozulur', 'Kazara fetal ponksiyon riski'], yc: 'b' })
        ].join('');
      }
      return [
        S.kutu(20, 24, 286, 198, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Paraservikal Pleksus Bloğu (Artık Kullanılmaz)', 'Enjeksiyon yeri uterus arterine çok yakındır', 'Uterin arter vazokonstriksiyonu yapar', 'Uteroplasental yetmezlik gelişir', 'Fetal kanda LA yükselir → fetal bradikardi'], yc: 'b' }),
        S.kutu(334, 24, 286, 198, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Obstetrik Kaudal Blok (Terk Edildi)', 'Lomber epidurale göre çok daha az esnektir', 'Üst lomber/alt torakal blok için aşırı hacim gerekir', 'Pelvik kasların erken paralizisi fetal baş rotasyonunu bozar', 'Kazara fetal ponksiyon riski taşır'], yc: 'b' })
      ].join('');
    },
    metin: (p) => {
      if (p.evre === 'evre1') return 'Birinci evre analjezisinde <code>T10–L1</code> blokajı yeterlidir; PIEB ve sürekli epidural en etkili yöntemlerdir [[K7 s. 1612]].';
      if (p.evre === 'evre2') return 'İkinci evrede perineal S2–S4 liflerinin katılımıyla blokaj <code>T10–S4</code> dermatomlarına genişletilmelidir [[K7 s. 1612, 1618]].';
      if (p.evre === 'pudendal') return 'Pudendal blokta iğne kılavuzu derinliği sınırlar; her iki tarafa <code>10 mL %1 lidokain</code> veya <code>%2 kloroprokain</code> verilir [[K7 s. 1609]].';
      return 'Paraservikal blok fetal bradikardi, kaudal blok ise büyük hacim gereksinimi ve pelvik paralizi nedeniyle artık kullanılmamaktadır [[K7 s. 1609, 1612]].';
    }
  });

  VIZ.kl18b_opioid = (el) => SEKIL.adim(el, {
    baslik: 'Spinal opioid rejimleri, sinerji ve antikoagülan bekleme süreleri',
    vb: [640, 230],
    vbDar: [360, 260],
    oto: false,
    adimlar: [
      {
        ad: 'Saf opioid endikasyonu',
        metin: 'Sempatektomiyi tolere edemeyen ağır kalp hastaları ve hipovolemide meperidin dışında motor/sempatik blok olmadan analjezi sağlar [[K7 s. 1610]].',
        ciz: (S) => {
          if (S.dar) {
            return [
              S.kutu(14, 18, 332, 108, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Sempatektomiyi Tolere Edemeyen Hastalar', 'Orta-ağır aort darlığı · Fallot tetralojisi', 'Eisenmenger sendromu · Pulmoner HT · Hipovolemi'], yc: 'b' }),
              S.kutu(14, 140, 332, 100, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Saf Opioid Avantaj ve Sınırı', 'Motor blok/ikınma kaybı yok; perine gevşemez', 'Yan etkide nalokson 0,1–0,2 mg/saat IV'], yc: 'b' })
            ].join('');
          }
          return [
            S.kutu(20, 24, 286, 182, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Yüksek Riskli Kardiyak & Hipovolemik Gebeler', 'Orta–ağır aort stenozu', 'Fallot tetralojisi & Eisenmenger sendromu', 'Pulmoner hipertansiyon & belirgin hipovolemi'], yc: 'b' }),
            S.kutu(334, 24, 286, 182, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Saf Opioid Profili', 'Sempatik ve motor blok yok (meperidin hariç)', 'Tekli epidural ED50: fentanil 124 mcg, sufentanil 21 mcg', 'Kaşıntı/depresyon: nalokson 0,1–0,2 mg/saat IV'], yc: 'b' })
          ].join('');
        }
      },
      {
        ad: 'İntratekal dozlar',
        metin: 'İntratekal morfin yavaş (45–60 dk) başlar; fentanil 12,5 mcg veya sufentanil 5 mcg eklenmesi başlangıcı 5 dakikaya çeker [[K7 s. 1611]].',
        ciz: (S) => {
          if (S.dar) {
            return [
              S.kutu(14, 18, 332, 108, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Tek Doz ve Kombine İntratekal', 'Morfin 0,1–0,3 mg → 45–60 dk başlar, 4–6 sa', '+ Fentanil 12,5 mcg / Sufentanil 5 mcg → 5 dk'], yc: 'b' }),
              S.kutu(14, 140, 332, 100, { renk: 'ok', dolgu: 'ok-soft', yazi: ['İntratekal Kateter Aralıklı Bolus', 'Meperidin 10–15 mg · Fentanil 12,5–25 mcg', 'veya Sufentanil 3–10 mcg'], yc: 'b' })
            ].join('');
          }
          return [
            S.kutu(20, 24, 286, 182, { renk: 'clin', dolgu: 'clin-soft', yazi: ['İntratekal Tek Enjeksiyon', 'Morfin 0,1–0,3 mg: 45–60 dk başlar (4–6 saat)', 'Morfin 0,1–0,25 mg + Fentanil 12,5 mcg', '(veya Sufentanil 5 mcg): 5 dakikada etki'], yc: 'b' }),
            S.kutu(334, 24, 286, 182, { renk: 'ok', dolgu: 'ok-soft', yazi: ['İntratekal Kateter Bolusları', 'Meperidin 10–15 mg · Fentanil 12,5–25 mcg', 'Sufentanil 3–10 mcg', 'Hipotansiyon ağrı azalmasına/katekolamin düşüşüne bağlı'], yc: 'b' })
          ].join('');
        }
      },
      {
        ad: 'Epidural dozlar',
        metin: '≥7,5 mg epidural morfin gecikmiş solunum depresyonu riski nedeniyle önerilmez; düşük morfin + lipofilik opioid kombinasyonu 4–5 saat sürer [[K7 s. 1611]].',
        ciz: (S) => {
          if (S.dar) {
            return [
              S.kutu(14, 18, 332, 108, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Kaçınılan Yüksek Doz', 'Epidural morfin ≥7,5 mg ÖNERİLMEZ', '12–24 saat gecikmiş solunum depresyonu riski'], yc: 'b' }),
              S.kutu(14, 140, 332, 100, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Lipofilik ve Kombine Epidural', 'Fentanil 50–150 mcg / Sufentanil 10–20 mcg (1–2 sa)', 'Morfin 2,5 mg + Fentanil 25–50 mcg (4–5 sa)'], yc: 'b' })
            ].join('');
          }
          return [
            S.kutu(20, 24, 286, 182, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Epidural Morfin ≥7,5 mg (Önerilmez)', 'Başlangıç 30–60 dk, yalnızca erken 1. evre', '12–24 saate dek uzayan analjezi ve', 'gecikmiş solunum depresyonu riski taşır'], yc: 'b' }),
            S.kutu(334, 24, 286, 182, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Tercih Edilen Epidural Opioidler', 'Meperidin 50–100 mg (1–3 saat)', 'Fentanil 50–150 / Sufentanil 10–20 mcg (5–10 dk)', 'Morfin 2,5 mg + Fentanil 25–50 mcg (4–5 saat)'], yc: 'b' })
          ].join('');
        }
      },
      {
        ad: 'Sinerji & Antikoagülan',
        metin: 'Seyreltik bupivakain/ropivakain + opioid sinerjisi motor bloğu azaltır; UFH sonrası 4–6 saat, DMAH sonrası 10–12 saat beklenir [[K7 s. 1612, 1616]].',
        ciz: (S) => {
          if (S.dar) {
            return [
              S.kutu(14, 18, 332, 108, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Lokal Anestezik + Opioid Sinerjisi', 'Bupivakain/Ropivakain %0,0625–%0,125', '+ Fentanil 2–3 veya Sufentanil 0,3–0,5 mcg/mL'], yc: 'b' }),
              S.kutu(14, 140, 332, 100, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Antikoagülan & VBAC Kuralları', 'SC UFH: 4–6 saat · DMAH: 10–12 saat bekle', 'VBAC kontrendikasyon DEĞİLDİR'], yc: 'b' })
            ].join('');
          }
          return [
            S.kutu(20, 24, 286, 182, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Sinerjik Karışımlar (Standart)', '%0,0625: "yürüyen epidural" (motor blok yok)', 'Opioidsiz %0,25 bupivakain / %0,2 ropivakain', 'ıkınma gücünü zayıflatabilir'], yc: 'b' }),
            S.kutu(334, 24, 286, 182, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Kontrendikasyon & Antikoagülasyon', 'Mutlak: ret, enfeksiyon, koagülopati, hipovolemi, alerji', 'SC UFH 4–6 sa · DMAH 10–12 sa bekle', 'VBAC kontrendike değil; epinefrinle Apgar farkı yok'], yc: 'b' })
          ].join('');
        }
      }
    ]
  });

  VIZ.kl18b_epidural = (el) => SEKIL.cizim(el, {
    baslik: 'Lomber epidural iğne yolu ve anatomik katmanlar (sagittal kesit)',
    giris: 'Şematik çizim. Numaralı anatomik katmanlara veya epidural iğne bileşenlerine dokunarak direnç kaybı ve kateter kurallarını inceleyin [[K7 s. 1614–1616]].',
    gorunumler: [
      {
        ad: 'Sagittal kesit',
        resim: 'img/klinik/18b-epidural.webp',
        en: 1024,
        boy: 765,
        noktalar: [
          { x: 696, y: 240, ad: 'Cilt ve subkütan doku', metin: 'Orta hat L3–4 veya L4–5 girişi; gebede lomber epidural aralığın deriden ortalama derinliği 6 cm’dir [[K7 s. 1614]].' },
          { x: 660, y: 240, ad: 'Supraspinöz ligaman', metin: 'Çoğu klinisyen orta hat yaklaşımını, azınlık paramediyan yaklaşımı tercih eder [[K7 s. 1614]].' },
          { x: 600, y: 430, ad: 'İnterspinöz ligaman', metin: 'Spinoz çıkıntılar arasındaki lifli doku; iğne iki elle 2–3 mm adımlarla veya sürekli basınçla ilerletilir [[K7 s. 1614–1615]].' },
          { x: 522, y: 320, ad: 'Ligamentum flavum', metin: 'İğne ucu bu bağı geçip epidural aralığa girince direnç kaybı hissedilir [[K7 s. 1614–1615]].' },
          { x: 486, y: 468, ad: 'Epidural aralık', metin: 'Direnç kaybı için >2–3 mL hava enjeksiyonu yamalı blok ve baş ağrısı yapabilir [[K7 s. 1614]].' },
          { x: 512, y: 419, ad: 'Epidural iğne ucu', metin: 'Eğimli uç dura mater önünde durur; obstetride istem dışı ıslak ponksiyon oranı %0,25–%9’dur [[K7 s. 1613–1615]].' },
          { x: 493, y: 180, ad: 'Epidural kateter', metin: 'Çok delikli kateter 4–6 cm (tek delikli 3–5 cm) ilerletilir; <5 cm obezitede çıkabilir, aşırı uzunluk düğümlenme/ven riskini artırır [[K7 s. 1616]].' },
          { x: 465, y: 265, ad: 'Dura ve araknoid mater', metin: 'İstem dışı delinirse kateter sürekli spinal (%0,0625–%0,125 bupivakain + 2–3 mcg/mL fentanil, 1–3 mL/saat) olarak kullanılabilir veya seviye değiştirilir [[K7 s. 1615–1616]].' },
          { x: 415, y: 360, ad: 'Subaraknoid BOS ve kauda ekuina', metin: 'KSE’de uzun spinal iğne epidural iğnenin içinden bu aralığa ilerletilir [[K7 s. 1622–1623]].' },
          { x: 275, y: 350, ad: 'Vertebra korpusu ve disk', metin: 'Ultrason epidural aralığın derinliğini ve en iyi iğne açısını öngörmeye yardım eder; yararı en çok obezlerde belirgindir [[K7 s. 1614]].' }
        ]
      }
    ]
  });

  VIZ.kl18b_aktivasyon = (el) => SEKIL.adim(el, {
    baslik: 'Epidural aktivasyon, test dozu yorumlama ve idame yöntemleri',
    vb: [640, 230],
    vbDar: [360, 260],
    oto: false,
    adimlar: [
      {
        ad: '1. Test dozu',
        metin: 'Kasılma arasında 3 mL %1,5 lidokain + 1:200 000 epinefrin verilir; intratekal yerleşim (%0,5–%2,5) 2–5 dakikada saptanır [[K7 s. 1617, 1619]].',
        ciz: (S) => {
          if (S.dar) {
            return [
              S.kutu(14, 18, 332, 108, { renk: 'warn', dolgu: 'warn-soft', yazi: ['3 mL %1,5 Lidokain + 1:200 000 Epinefrin', 'Kasılma ARASINDA ver (yalancı taşikardi önlemi)', 'İntratekal test: duyu 2–3 dk, motor 3–5 dk'], yc: 'b' }),
              S.kutu(14, 140, 332, 100, { renk: 'crit', dolgu: 'crit-soft', yazi: ['İntravasküler Yerleşim (%5–%15)', '15–20 mcg epi → 30–60 sn’de +20–30 atım/dk', 'Kasılma/β-bloker maskeler: SSS bulgusu sor'], yc: 'b' })
            ].join('');
          }
          return [
            S.kutu(20, 24, 286, 182, { renk: 'warn', dolgu: 'warn-soft', yazi: ['İntratekal Dışlama Test Dozları', 'Lidokain 45–60 mg (%1,5 · 3 mL)', 'Bupivakain 7,5–10 mg · Ropivakain 6–8 mg', 'Kloroprokain 100 mg → duyu 2–3, motor 3–5 dk'], yc: 'b' }),
            S.kutu(334, 24, 286, 182, { renk: 'crit', dolgu: 'crit-soft', yazi: ['İntravasküler Dışlama (%5–%15 risk)', '15–20 mcg epinefrin → 30–60 sn +20–30 atım/dk', 'Gebede ağrı/β-bloker nedeniyle yanıltıcı olabilir', 'Tinnitus, baş dönmesi, metalik tat aktif sorgulanır'], yc: 'b' })
          ].join('');
        }
      },
      {
        ad: '2. 1. evre yüklemesi',
        metin: '5 dakika sonra bulgu yoksa sırtüstü + sola deplasmanda 5+5 mL (10 mL) karışım verilir ve 20–30 dk sık vital izlem yapılır [[K7 s. 1617–1618]].',
        ciz: (S) => {
          if (S.dar) {
            return [
              S.kutu(14, 18, 332, 108, { renk: 'clin', dolgu: 'clin-soft', yazi: ['5 Dakika İzlem Sonrası Yükleme', 'Sırtüstü + sola uterus deplasmanı', '1–2 dk arayla 5 mL + 5 mL (toplam 10 mL)'], yc: 'b' }),
              S.kutu(14, 140, 332, 100, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Başlangıç Bolus İçeriği ve İzlem', '%0,1–0,2 ropi veya %0,0625–0,125 bupivakain', '+ 50–100 mcg fentanil · 20–30 dk pulse ox + KB'], yc: 'b' })
            ].join('');
          }
          return [
            S.kutu(20, 24, 286, 182, { renk: 'clin', dolgu: 'clin-soft', yazi: ['T10–L1 İçin Fraksiyone Yükleme', '5 dk test gözlemi sonrası her doz ≤5 mL', 'Sırtüstü + sola uterus deplasmanı (LUD)', '%0,1–0,2 ropi veya %0,0625–0,125 bup + opioid'], yc: 'b' }),
            S.kutu(334, 24, 286, 182, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Aktivasyon Sonrası Güvenlik İzlemi', '20–30 dakika veya stabil olana dek sık KB/KAH', 'Pulse oksimetri zorunlu', 'Basınç/SpO2 düşerse yüz maskesiyle O2'], yc: 'b' })
          ].join('');
        }
      },
      {
        ad: '3. İdame & kateter göçü',
        metin: 'PCEA toplam ilacı azaltabilir, PIEB memnuniyeti artırabilir; analjezi kaybı damar göçünü, yükselen motor blok dura erozyonunu gösterir [[K7 s. 1618]].',
        ciz: (S) => {
          if (S.dar) {
            return [
              S.kutu(14, 18, 332, 108, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Sürekli İnfüzyon, PCEA ve PIEB', 'Sürekli: 10 (5–15) mL/sa · PCEA: 5 mL/5–10 dk kilit', 'PIEB: bazalsız 30 dk’da bir 6 mL %0,0625 bupivakain'], yc: 'b' }),
              S.kutu(14, 140, 332, 100, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Geç Kateter Göçü Uyarıları', 'Analjezi kaybı → kan damarına göç olabilir', 'İlerleyici motor + yükselen duyu → dura erozyonu'], yc: 'b' })
            ].join('');
          }
          return [
            S.kutu(20, 24, 286, 182, { renk: 'ok', dolgu: 'ok-soft', yazi: ['İdame Rejimleri', 'Sürekli infüzyon: 10 mL/sa (aralık 5–15 mL/sa)', 'PCEA: 5 mL bolus, 5–10 dk kilit, 0–12 bazal, 15–25 sınır', 'PIEB: bazalsız q30dk 6 mL (memnuniyet artar)'], yc: 'b' }),
            S.kutu(334, 24, 286, 182, { renk: 'crit', dolgu: 'crit-soft', yazi: ['İnfüzyon Sırasında Kateter Göçü', 'İntravasküler göç → etkili analjezinin kaybı', '(belirgin toksisite olmadan önce gelişebilir)', 'Dura erozyonu → yavaş artan motor + duyu bloğu'], yc: 'b' })
          ].join('');
        }
      },
      {
        ad: '4. 2. evre uzatması',
        metin: 'Yarı oturur/oturur pozisyonda 3 mL test sonrası 10–15 mL ek karışım 5 mL’lik artışlarla verilir; her doz bir test dozudur [[K7 s. 1618–1619]].',
        ciz: (S) => {
          if (S.dar) {
            return [
              S.kutu(14, 18, 332, 108, { renk: 'accent', dolgu: 'accent-soft', yazi: ['S2–S4 Dermatomlarını Ekleme', 'Oturur / yarı oturur pozisyon + 3 mL test dozu', '5 dk sonra 1–2 dk arayla ≤5 mL’lik 10–15 mL doz'], yc: 'b' }),
              S.kutu(14, 140, 332, 100, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Enjeksiyon Sonrası Yakın Monitörizasyon', 'Sırtüstü + sola uterus deplasmanı', 'İlk 15 dk 1–2 dk’da bir, sonra 5 dk’da bir vital'], yc: 'b' })
            ].join('');
          }
          return [
            S.kutu(20, 24, 286, 182, { renk: 'accent', dolgu: 'accent-soft', yazi: ['2. Evre Aktivasyon Adımları', '1. Yarı oturur / oturur pozisyon aldır', '2. Kasılma arasında 3 mL test dozu yap, 5 dk bekle', '3. 10–15 mL karışımı 1–2 dk’da en fazla 5 mL ver'], yc: 'b' }),
            S.kutu(334, 24, 286, 182, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Sırtüstü Dönüş ve İzlem', 'Sırtüstü yatır + uterusu sola yer değiştir', 'İlk 15 dakika: 1–2 dakikada bir KB/KAH', '15. dakikadan sonra: 5 dakikada bir izlem'], yc: 'b' })
          ].join('');
        }
      }
    ]
  });

  VIZ.kl18b_komplikasyon = (el) => SEKIL.sahne(el, {
    baslik: 'Nöroaksiyel doğum analjezisinde kritik komplikasyon yönetimi',
    vb: [640, 250],
    vbDar: [360, 300],
    secenek: {
      id: 'komp',
      ad: 'Komplikasyon',
      liste: [
        { d: 'hipo', ad: 'Hipotansiyon' },
        { d: 'last', ad: 'İntravasküler LAST' },
        { d: 'yuksek', ad: 'Yüksek spinal' },
        { d: 'pdph', ad: 'PDPH & Ateş' }
      ]
    },
    ciz: (S, t, p) => {
      const d = S.dar;
      if (p.komp === 'hipo') {
        if (d) {
          return [
            S.kutu(14, 14, 332, 74, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Tanım: SKB >%20 Düşüş veya <100 mm Hg', 'Sempatik blok + aortokaval bası + dik pozisyon'], yc: 'b' }),
            S.kutu(14, 102, 332, 86, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Tedavi: IV Fenilefrin 40–120 mcg', 'Sola uterus deplasmanı + ek O2 + IV sıvı bolusu'], yc: 'b' }),
            S.kutu(14, 202, 332, 80, { renk: 'ink', dolgu: 'chip', yazi: ['Preload ve Trendelenburg', 'Rutin ön yükleme etkisiz; baş aşağı pozisyon tartışmalı'], yc: 'k' })
          ].join('');
        }
        return [
          S.kutu(20, 20, 600, 64, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Hipotansiyon: Başlangıç SKB’de >%20 Düşüş veya SKB <100 mm Hg', 'Temel neden sempatik tonus kaybıdır; aortokaval bası ve oturur/yarı oturur pozisyonla şiddetlenir'], yc: 'b' }),
          S.kutu(20, 106, 286, 118, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Birincil Müdahale', 'IV fenilefrin bolusları (40–120 mcg)', 'Uterusun sola yer değiştirilmesi (LUD)', 'Ek oksijen ve uygun IV sıvı bolusu'], yc: 'b' }),
          S.kutu(334, 106, 286, 118, { renk: 'ink', dolgu: 'chip', yazi: ['Önlem ve Pozisyon Uyarısı', 'Uygun hidrasyon şarttır ancak epidural öncesi', 'rutin kristalloid preload hipotansiyonu önlemez', 'Trendelenburg akciğer gaz değişimini bozabilir'], yc: 'b' })
        ].join('');
      }
      if (p.komp === 'last') {
        if (d) {
          return [
            S.kutu(14, 14, 332, 74, { renk: 'crit', dolgu: 'crit-soft', yazi: ['İntravasküler Enjeksiyon Bulguları', 'Tinnitus, baş dönmesi, perioral uyuşma, metalik tat'], yc: 'b' }),
            S.kutu(14, 102, 332, 86, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Lidokain / Kloroprokain → Nöbet', 'Propofol 20–50 mg IV + hava yolu / oksijenasyon'], yc: 'b' }),
            S.kutu(14, 202, 332, 80, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Bupivakain Kollapsı', '%20 Intralipid + kademeli epinefrin + amiodaron'], yc: 'b' })
          ].join('');
        }
        return [
          S.kutu(20, 20, 600, 64, { renk: 'crit', dolgu: 'crit-soft', yazi: ['İntravasküler Lokal Anestezik Toksisitesi (LAST)', 'Küçük ve fraksiyone dozlar (≤5 mL) felaketten önce erken yakalamayı sağlar'], yc: 'b' }),
          S.kutu(20, 106, 286, 118, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Lidokain / Kloroprokain Toksisitesi', 'Genellikle nöbetlerle kendini gösterir', 'Propofol 20–50 mg nöbeti sonlandırır', 'Hava yolu + O2; entübasyon nadiren gerekir'], yc: 'b' }),
          S.kutu(334, 106, 286, 118, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Bupivakain Kardiyak Kollapsı', 'Asidoz ve hipoksi resüsitasyonu ağırlaştırır', 'Derhal %20 Intralipid + kademeli epinefrin', 'Ventriküler aritmi: ilk tercih amiodaron'], yc: 'b' })
        ].join('');
      }
      if (p.komp === 'yuksek') {
        if (d) {
          return [
            S.kutu(14, 14, 332, 74, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Yüksek Spinal: Aspirasyon Genellikle Başarısız', 'Sırtüstü + LUD yatır; BAŞI YÜKSELTME'], yc: 'b' }),
            S.kutu(14, 102, 332, 86, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Vazopresör ve Solunum Kurtarma', 'Fenilefrin; ağırsa epinefrin (10–50 mcg)/vazopressin', 'Diyafram paralizisinde entübasyon + %100 O2'], yc: 'b' }),
            S.kutu(14, 202, 332, 80, { renk: 'accent', dolgu: 'accent-soft', yazi: ['Subdural Enjeksiyon İpucu', 'Gecikmiş başlangıçlı çok yüksek yamalı/tek taraflı blok'], yc: 'k' })
          ].join('');
        }
        return [
          S.kutu(20, 20, 600, 64, { renk: 'crit', dolgu: 'crit-soft', yazi: ['İstem Dışı İntratekal Enjeksiyon: BAŞ YÜKSELTİLMEZ', 'İlaç verildikten sonra aspirasyon başarısız kalır; başı yükseltmek serebral kan akımını bozar'], yc: 'b' }),
          S.kutu(20, 106, 286, 118, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Kardiyovasküler ve Solunum Desteği', 'Sırtüstü + LUD + IV sıvı + fenilefrin', 'Ağır hipotansiyon: epinefrin 10–50 mcg veya', 'vazopressin 0,4–2,0 Ü · Paralizide entübasyon'], yc: 'b' }),
          S.kutu(334, 106, 286, 118, { renk: 'accent', dolgu: 'accent-soft', yazi: ['Subdural Blok Ayırıcı Tanısı', 'Gecikmiş başlangıçlı, beklenmedik yükseklikte', 've sıklıkla yamalı ya da tek taraflı blok', 'Yüksek spinalle aynı şekilde yönetilir'], yc: 'b' })
        ].join('');
      }
      if (d) {
        return [
          S.kutu(14, 14, 332, 82, { renk: 'basic', dolgu: 'basic-soft', yazi: ['PDPH: Düşük İKB + Serebral Vazodilatasyon', 'Kafein yoksunluğu/migreni dışla · 1–6 hf subdural hematom!'], yc: 'b' }),
          S.kutu(14, 110, 332, 84, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Kafein 500 mg/1 L @ 200 mL/sa · Kan Yaması 10–20 mL', 'Profilaktik yama YOK (%25–50 gerekmez); 24 sa bekleme'], yc: 'b' }),
          S.kutu(14, 208, 332, 74, { renk: 'ink', dolgu: 'chip', yazi: ['Maternal Ateş (K7 Görüşü)', 'Yüksek VKİ, nulliparite ve uzamış eylemle ilişkilidir'], yc: 'k' })
        ].join('');
      }
      return [
        S.kutu(20, 20, 286, 204, { renk: 'basic', dolgu: 'basic-soft', yazi: ['PDPH Tedavisi ve Kan Yaması', 'Hafif: yatak istirahati, hidrasyon, oral analjezik', 'Kafein Na-benzoat (500 mg / 1 L @ 200 mL/saat)', 'Orta–şiddetli: epidural kan yaması 10–20 mL', 'Profilaktik yama yok; 1–6 hf subdural hematom riski'], yc: 'b' }),
        S.kutu(334, 20, 286, 204, { renk: 'ink', dolgu: 'chip', yazi: ['Maternal Ateş ve Koryoamniyonit Ayrımı', 'Ateş sıklıkla koryoamniyonit sanılıp sepsis taraması başlatır', 'K7: epiduralin doğrudan sıcaklık veya yenidoğan', 'sepsisini artırdığına dair açık kanıt yoktur', 'Yüksek VKİ, nulliparite ve uzamış eylemle ilişkilidir'], yc: 'b' })
      ].join('');
    },
    metin: (p) => {
      if (p.komp === 'hipo') return 'Hipotansiyonda birincil tedavi IV <code>fenilefrin (40–120 mcg)</code>, sola uterus deplasmanı, ek oksijen ve sıvı bolusudur [[K7 s. 1620]].';
      if (p.komp === 'last') return 'Bupivakain toksisitesinde derhal <code>%20 Intralipid</code> ve kademeli epinefrin başlanır; ventriküler aritmide <code>amiodaron</code> seçilir [[K7 s. 1620]].';
      if (p.komp === 'yuksek') return 'Yüksek spinal blokta baş kesinlikle yükseltilmez; ağır hipotansiyonda epinefrin veya vazopressin ve solunum paralizisinde entübasyon gerekir [[K7 s. 1621]].';
      return 'PDPH için <code>10–20 mL</code> epidural kan yaması (profilaktik olmadan) etkilidir; 1–6 hafta sonra gelişen baş ağrısında subdural hematom düşünülmelidir [[K7 s. 1621]].';
    }
  });

  VIZ.kl18b_kse = (el) => SEKIL.sahne(el, {
    baslik: 'KSE, DPE, eyer bloğu ve vajinal doğumda acil genel anestezi karşılaştırması',
    vb: [640, 250],
    vbDar: [360, 300],
    secenek: {
      id: 'mod',
      ad: 'Teknik',
      liste: [
        { d: 'kse', ad: 'KSE ve DPE' },
        { d: 'eyer', ad: 'Eyer bloğu (Spinal)' },
        { d: 'ga', ad: 'Vajinal doğumda GA' }
      ]
    },
    ciz: (S, t, p) => {
      const d = S.dar;
      if (p.mod === 'kse') {
        if (d) {
          return [
            S.kutu(14, 14, 332, 86, { renk: 'clin', dolgu: 'clin-soft', yazi: ['KSE (Kombine Spinal–Epidural)', '2,5 mg bupivakain / 3–4 mg ropivakain', '+ 10–12,5 mcg fentanil veya 5 mcg sufentanil'], yc: 'b' }),
            S.kutu(14, 114, 332, 78, { renk: 'basic', dolgu: 'basic-soft', yazi: ['DPE (Dura Ponksiyonlu Epidural)', '24–27G kalem uçlu · intratekal ilaç yok'], yc: 'b' }),
            S.kutu(14, 206, 332, 76, { renk: 'warn', dolgu: 'warn-soft', yazi: ['İğne İçinden İğne Güvenliği', '≤25G ile delikten kateter geçişi ihmal edilebilir'], yc: 'k' })
          ].join('');
        }
        return [
          S.kutu(20, 20, 286, 114, { renk: 'clin', dolgu: 'clin-soft', yazi: ['KSE Doz ve Avantajları', 'Anında etki + erken eylemde minimal engel', '2,5 mg bupivakain / 3–4 mg ropivakain', '+ Fentanil 10–12,5 mcg veya sufentanil 5 mcg'], yc: 'b' }),
          S.kutu(334, 20, 286, 114, { renk: 'basic', dolgu: 'basic-soft', yazi: ['DPE Tekniği (Modifikasyon)', '24–27G kalem uçlu iğne (Whitacre, Sprotte, Gertie Marx)', 'Dura delinir ancak intratekal ilaç verilmez', 'Daha az yan etkiyle analjezi kalitesini artırabilir'], yc: 'b' }),
          S.kutu(20, 152, 600, 74, { renk: 'warn', dolgu: 'warn-soft', yazi: ['İğne İçinden İğne Dikkat Noktaları', 'SF ile BOS karışabilir · ≤25G ile kateterin delikten geçme riski ihmal edilebilir olsa da', 'dural delik epidural ilaç geçişini güçlendirdiğinden aspirasyon ve yavaş titrasyon şarttır'], yc: 'b' })
        ].join('');
      }
      if (p.mod === 'eyer') {
        if (d) {
          return [
            S.kutu(14, 14, 332, 74, { renk: 'accent', dolgu: 'accent-soft', yazi: ['Eyer Bloğu: Girişimsel Vajinal Doğum', '≤22G kalem uçlu iğne (Whitacre, Sprotte, Gertie Marx)'], yc: 'b' }),
            S.kutu(14, 102, 332, 86, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Hiperbarik Dozlar + Opioid', 'Tetrakain 3–4 mg · Bupivakain 2,5–5 mg · Lidokain 20–40 mg', '+ Fentanil 12,5–25 mcg veya Sufentanil 5–7,5 mcg'], yc: 'b' }),
            S.kutu(14, 202, 332, 80, { renk: 'ok', dolgu: 'ok-soft', yazi: ['3 Dakika Bekleme Kuralı', 'İntratekal enjeksiyondan 3 dk sonra litotomi + LUD'], yc: 'b' })
          ].join('');
        }
        return [
          S.kutu(20, 20, 600, 64, { renk: 'accent', dolgu: 'accent-soft', yazi: ['Eyer Bloğu (Doğumdan Hemen Önce Spinal Anestezi)', '≤22 gauge kalem uçlu spinal iğne PDPH olasılığını azaltır; daha yüksek dozla T10 düzeyi alınır'], yc: 'b' }),
          S.kutu(20, 106, 286, 118, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Hiperbarik Lokal Anestezik + Opioid', 'Tetrakain 3–4 mg veya bupivakain 2,5–5 mg', 'veya lidokain 20–40 mg', '+ Fentanil 12,5–25 mcg / sufentanil 5–7,5 mcg'], yc: 'b' }),
          S.kutu(334, 106, 286, 118, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Zamanlama ve Pozisyon', 'Hiperbarik intratekal enjeksiyondan', '3 dakika sonra pozisyon verilir', 'Ardından uterus sola deplase edilerek litotomi'], yc: 'b' })
        ].join('');
      }
      if (d) {
        return [
          S.kutu(14, 14, 332, 76, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Önce Mevcut Kateteri Değerlendir', 'Alkalileştirilmiş %2 lidokain veya %3 kloroprokain'], yc: 'b' }),
          S.kutu(14, 104, 332, 84, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Fetal ve Doğum Acilleri (Tablo 41–3)', '2. evre fetal distres · Makat · Versiyon-ekstraksiyon'], yc: 'b' }),
          S.kutu(14, 202, 332, 80, { renk: 'accent', dolgu: 'accent-soft', yazi: ['Acil Uterus Gevşemesi Gerektirenler', 'Tetanik kasılma · Retansiyone plasenta · İnverte uterus'], yc: 'b' })
        ].join('');
      }
      return [
        S.kutu(20, 20, 600, 64, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Vajinal Doğumda Genel Anestezi (Aspirasyon Riski Nedeniyle Kaçınılır)', 'Kateter yerindeyse ve zaman varsa alkalileştirilmiş %2 lidokain veya %3 kloroprokain verilir'], yc: 'b' }),
        S.kutu(20, 106, 286, 118, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Doğum ve Fetal Aciller (Tablo 41–3)', '• İkinci evrede fetal distres', '• Makat ekstraksiyonu', '• Versiyon ve ekstraksiyon'], yc: 'b' }),
        S.kutu(334, 106, 286, 118, { renk: 'accent', dolgu: 'accent-soft', yazi: ['Acil Uterus Gevşemesi Gerektirenler', '• Tetanik uterus kontraksiyonları', '• Retansiyone plasentanın elle çıkarılması', '• İnverte uterusun yerine yerleştirilmesi'], yc: 'b' })
      ].join('');
    },
    metin: (p) => {
      if (p.mod === 'kse') return 'KSE ve DPE’de <code>24–27G</code> kalem uçlu iğne seçilir; DPE daha az yan etkiyle analjezi kalitesini artırabilir [[K7 s. 1622–1623]].';
      if (p.mod === 'eyer') return 'Eyer bloğunda hiperbarik enjeksiyondan <code>3 dakika</code> sonra hasta sola uterus deplasmanıyla litotomi pozisyonuna getirilir [[K7 s. 1623]].';
      return 'Vajinal doğumda genel anestezi nadirdir; endikasyonların çoğu acil uterus gevşemesi gereksinimine dayanır [[K7 s. 1623–1624]].';
    }
  });
})();
