(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.kl18c_secim = (el) => SEKIL.sahne(el, {
    baslik: 'Sezaryende anestezi seçimi, teknik karşılaştırması ve doğum zaman eşikleri',
    vb: [640, 250],
    vbDar: [360, 300],
    secenek: {
      id: 'kars',
      ad: 'Başlık',
      liste: [
        { d: 'rejyonal', ad: 'Rejyonal vs GA' },
        { d: 'spinal', ad: 'Spinal vs Epidural' },
        { d: 'zaman', ad: 'Kritik süreler' }
      ]
    },
    ciz: (S, t, p) => {
      const d = S.dar;
      if (p.kars === 'rejyonal') {
        if (d) {
          return [
            S.kutu(14, 14, 332, 92, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Rejyonal Anestezi (İlk Tercih)', 'Daha az fetal ilaç maruziyeti · düşük aspirasyon riski', 'Uyanık anne · postop spinal opioid olanağı'], yc: 'b' }),
            S.kutu(14, 120, 332, 84, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Genel Anestezi Riskleri', 'Hava yolu: entübe/ventile edememe · aspirasyon', 'Daha keskin hemodinamik dalgalanma (preklampsi!)'], yc: 'b' }),
            S.kutu(14, 218, 332, 66, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Zorunlu Önlem', 'Her blokta GA’ya hazır ol + 30 dk içinde antasit'], yc: 'k' })
          ].join('');
        }
        return [
          S.kutu(20, 20, 286, 134, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Rejyonal Anestezi Avantajları', '1. Daha az fetal depresan maruziyeti', '2. Düşük maternal aspirasyon riski', '3. Doğuma tanıklık eden uyanık anne', '4. Postoperatif spinal opioid olanağı'], yc: 'b' }),
          S.kutu(334, 20, 286, 134, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Mortalite Nedenleri', 'GA ölümleri: başarısız entübasyon/ventilasyon', 'veya aspirasyon pnömoniti (VL öncesi veriler)', 'Rejyonal ölümler: aşırı dermatomal yayılım', 'veya lokal anestezik toksisitesi'], yc: 'b' }),
          S.kutu(20, 170, 600, 60, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Her Sezaryende Sabit Güvenlik Kuralı', 'Rejyonal seçilse bile her an GA’ya hazır olunmalı ve cerrahi öncesi 30 dk içinde partikülsüz antasit verilmelidir'], yc: 'b' })
        ].join('');
      }
      if (p.kars === 'spinal') {
        if (d) {
          return [
            S.kutu(14, 14, 332, 122, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Spinal Anestezi (Elektif İlk Tercih)', 'Daha hızlı ve öngörülebilir başlangıç', 'Daha yoğun (tam) blok · düşük toplam doz', 'Ciddi sistemik LA toksisitesi riski yok'], yc: 'b' }),
            S.kutu(14, 152, 332, 122, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Sürekli Epidural Anestezi', 'Duyu seviyesi üzerinde sürekli kontrol', 'Cerrahi uzarsa ek doz ve postop kateter', 'KSE: ikisinin avantajlarını birleştirir'], yc: 'b' })
          ].join('');
        }
        return [
          S.kutu(20, 24, 286, 198, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Tek Enjeksiyonlu Spinal', '• ABD’de elektif sezaryende en yaygın yöntem', '• Daha hızlı ve öngörülebilir blok başlangıcı', '• Daha yoğun ve eksiksiz (dense) blok', '• Küçük doz sayesinde sistemik toksisite yok'], yc: 'b' }),
          S.kutu(334, 24, 286, 198, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Sürekli Epidural ve KSE', '• Duyu düzeyinde sürekli titre edilebilir kontrol', '• Cerrahi uzadığında ek doz olanağı', '• Postop infüzyon veya morfin yolu sağlar', '• KSE: yoğun spinal + esnek epidural kateter'], yc: 'b' })
        ].join('');
      }
      if (d) {
        return [
          S.kutu(14, 14, 332, 124, { renk: 'basic', dolgu: 'basic-soft', yazi: ['İndüksiyon → Doğum Süresi (≤10 dk)', 'Modern düşük IV dozlarda doğum 10 dk içinde', 'gerçekleşirse ilaca bağlı fetal depresyon', 'genellikle klinik açıdan anlamlı değildir'], yc: 'b' }),
          S.kutu(14, 154, 332, 124, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Uterus İnsizyonu → Doğum (>3 dk RİSK!)', 'Anestezi türünden bağımsız olarak >3 dakika', 'sürerse yenidoğan Apgar skorları ve', 'pH değerleri düşer'], yc: 'b' })
        ].join('');
      }
      return [
        S.kutu(20, 24, 286, 198, { renk: 'basic', dolgu: 'basic-soft', yazi: ['İndüksiyon → Doğum ≤10 Dakika', 'Genel anestezide sınırlı IV indüksiyon dozları', 'sayesinde doğum ≤10 dk içinde gerçekleşirse', 'ilaca bağlı yenidoğan depresyonu genellikle', 'klinik açıdan önemsizdir'], yc: 'b' }),
        S.kutu(334, 24, 286, 198, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Uterus İnsizyonu → Doğum ≤3 Dakika', 'İster genel ister rejyonal anestezi altında', 'uterus insizyonundan >3 dakika sonra', 'doğurtulan bebeklerde Apgar skorları ve', 'pH değerleri daha düşüktür'], yc: 'b' })
      ].join('');
    },
    metin: (p) => {
      if (p.kars === 'rejyonal') return 'Rejyonal anestezi aspirasyon ve hava yolu riskini azaltarak maternal morbidite ve mortaliteyi düşürür [[K7 s. 1624–1625]].';
      if (p.kars === 'spinal') return 'Spinal daha yoğun ve hızlı blok verirken sürekli epidural seviye kontrolü ve cerrahi içi ek doz olanağı sağlar [[K7 s. 1625]].';
      return 'Uterus insizyonu–doğum süresinin <code>3 dakikayı</code> aşması tüm anestezi tekniklerinde Apgar ve pH değerlerini düşürür [[K7 s. 1626]].';
    }
  });

  VIZ.kl18c_lud = (el) => SEKIL.cizim(el, {
    baslik: 'Sezaryende sol uterin yer değiştirme (LUD) ve aortokaval dekompresyon',
    giris: 'Sağ kalça altına konulan kamanın uterusu sola kaydırarak damar basısını nasıl kaldırdığını incelemek için numaralı noktalara dokunun [[K7 s. 1626, 1633]].',
    gorunumler: [
      {
        ad: 'Aksiyal L3–L4 kesiti',
        resim: 'img/klinik/18c-lud.webp',
        en: 1024,
        boy: 765,
        noktalar: [
          { x: 180, y: 560, ad: 'Sağ kalça altı kama', metin: 'Hastanın sağ kalçası altına yerleştirilen kama gövdeyi sola eğerek sol uterin yer değiştirme (LUD) sağlar [[K7 s. 1626, 1633]].' },
          { x: 429, y: 443, ad: 'Vena kava inferior (dekomprese)', metin: 'Sırtüstü gebede uterus sola deplase edilir; sağ kalça kaması bunu sağlar [[K7 s. 1626, 1633]]. Kava basısının fizyolojisi Gebelikte maternal fizyoloji dersindedir (şematik).' },
          { x: 649, y: 511, ad: 'Abdominal aort', metin: 'Aort, omurganın solunda ve önündedir; sola deplasman sırasında uterus bu bölgeye kayar (şematik kesit) [[K7 s. 1626]].' },
          { x: 610, y: 300, ad: 'Sola yer değiştirmiş gebe uterus', metin: 'Spinal enjeksiyondan sonra sırtüstü pozisyonda sola deplase edilir ve %40–50 ek oksijen verilmelidir [[K7 s. 1626]].' },
          { x: 520, y: 471, ad: 'Lomber vertebra korpusu', metin: 'Büyük damarlar lomber vertebra korpusunun önünde yer alır; kama ile pelvis sağdan yükselir (şematik kesit) [[K7 s. 1633]].' },
          { x: 830, y: 675, ad: 'Ameliyat masası düzeyi', metin: 'Kama yanında hafif Trendelenburg T4 blok düzeyini kolaylaştırabilir; aşırı Trendelenburg gaz değişimini bozabilir [[K7 s. 1626]].' }
        ]
      }
    ]
  });

  VIZ.kl18c_hava = (el) => SEKIL.sahne(el, {
    baslik: 'Obez gebede rampa pozisyonu ve başarısız entübasyon algoritması',
    vb: [640, 260],
    vbDar: [360, 310],
    secenek: {
      id: 'bolum',
      ad: 'Görünüm',
      liste: [
        { d: 'rampa', ad: 'Obez rampa (Şekil 41–2)' },
        { d: 'alg1', ad: 'Algoritma: Yetersiz vent.' },
        { d: 'alg2', ad: 'Algoritma: Yeterli vent.' }
      ]
    },
    ciz: (S, t, p) => {
      const d = S.dar;
      if (p.bolum === 'rampa') {
        if (d) {
          return [
            S.kutu(14, 14, 332, 126, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Düz Sırtüstü Pozisyon (Hatalı)', 'Baş ekstansiyonunu engeller', 'Büyük memeler laringoskop sapını tıkar'], yc: 'b' }),
            S.kutu(14, 156, 332, 134, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Omuz Yükseltmeli Rampa (Şekil 41–2)', 'Servikal omurgada hafif fleksiyon', 'Atlanto-oksipital eklemde iyi ekstansiyon', '+ kısa saplı laringoskop ve videolaringoskop'], yc: 'b' })
          ].join('');
        }
        return [
          S.kutu(20, 24, 286, 206, { renk: 'crit', dolgu: 'crit-soft', yazi: ['A. Normal Sırtüstü Pozisyon', '• Baş ekstansiyonunu kısıtlar', '• Obez ve kısa boyunlu gebede laringoskopi zorlaşır', '• Büyük memeler standart laringoskop sapını engeller', '• Hava yolu ödemi ve tam dişler riski artırır'], yc: 'b' }),
          S.kutu(334, 24, 286, 206, { renk: 'ok', dolgu: 'ok-soft', yazi: ['B. Omuz Yükseltme / Rampa Pozisyonu', '• Omuzların altı desteklenerek yükseltilir', '• Servikal omurgada hafif fleksiyon sağlanır', '• Atlanto-oksipital eklem ekstansiyonu optimize olur', '• Ek olarak kısa saplı laringoskop + VL hazır tutulur'], yc: 'b' })
        ].join('');
      }
      if (p.bolum === 'alg1') {
        if (d) {
          return [
            S.kutu(14, 14, 332, 74, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Başarısız Entübasyon → Yardım Çağır', 'O2 ile yüz maskesi + krikoid VEYA LMA + krikoid'], yc: 'b' }),
            S.ok([[180, 92], [180, 120]], { renk: 'crit' }),
            S.kutu(14, 124, 332, 76, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Ventilasyon Yetersizse (Kurtarma)', 'LMA + krikoid / Combitube / Transtrakeal jet'], yc: 'b' }),
            S.ok([[180, 204], [180, 224]], { renk: 'crit' }),
            S.kutu(14, 228, 332, 68, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Hâlâ Yetersiz → Cerrahi Hava Yolu', 'Krikotirotomi / Trakeotomi + Bebeği Doğurt'], yc: 'b' })
          ].join('');
        }
        return [
          S.kutu(20, 18, 600, 56, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Başarısız Entübasyon: Yardım Çağır → Maske + Krikoid Bası VEYA LMA + Krikoid Bası', 'Ventilasyon ve oksijenasyon YETERSİZ kalırsa cerrahi dışı acil hava yollarına geçilir'], yc: 'b' }),
          S.ok([[320, 78], [320, 102]], { renk: 'crit' }),
          S.kutu(20, 106, 286, 124, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Cerrahi Dışı Kurtarma (Krikoid Sürer)', '• Yerinde değilse LMA + krikoid bası', '• Özofagotrakeal Combitube', '• Transtrakeal jet ventilasyon (TTJV)'], yc: 'b' }),
          S.ok([[310, 168], [332, 168]], { renk: 'crit' }),
          S.kutu(334, 106, 286, 124, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Başarısız Olursa Acil Cerrahi Hava Yolu', '• Krikotirotomi VEYA', '• Trakeotomi', '→ Bebeği doğurt'], yc: 'b' })
        ].join('');
      }
      if (d) {
        return [
          S.kutu(14, 14, 332, 72, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Maske veya LMA ile Ventilasyon Yeterli', 'Fetüsün durumuna göre yol ikiye ayrılır'], yc: 'b' }),
          S.kutu(14, 102, 332, 82, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Fetal Distres YOK', 'Hastayı uyandır → uyanık entübasyon veya rejyonal'], yc: 'b' }),
          S.kutu(14, 200, 332, 96, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Fetal Distres VAR', 'O2 içinde halotan/sevofluran (spontan solunum)', 'LMA+krikoid (içinden entübasyon) → Yeterliyse doğurt'], yc: 'b' })
        ].join('');
      }
      return [
        S.kutu(20, 18, 600, 52, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Maske + Krikoid Bası veya LMA ile Ventilasyon ve Oksijenasyon YETERLİ', 'Fetal değerlendirme sonucu ameliyata devam veya uyanma kararını belirler (Şekil 41–3)'], yc: 'b' }),
        S.kutu(20, 88, 286, 144, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Fetal Distres YOKSA', '1. Hastayı uyandır', '2. Topikal/rejyonal ile uyanık entübasyon', 'VEYA rejyonal anestezi uygula'], yc: 'b' }),
        S.kutu(334, 88, 286, 144, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Fetal Distres VARSA', '• O2 içinde sevofluran (tercih) / halotan', '• Mümkünse spontan ventilasyon + LMA (+ krikoid)', '• LMA içinden entübasyon düşün; yeterliyse doğurt'], yc: 'b' })
      ].join('');
    },
    metin: (p) => {
      if (p.bolum === 'rampa') return 'Obez gebede omuz altı rampa pozisyonu servikal fleksiyon ve atlanto-oksipital ekstansiyon sağlayarak laringoskopiyi kolaylaştırır [[K7 s. 1629–1630]].';
      if (p.bolum === 'alg1') return 'Can’t intubate–can’t ventilate durumunda zaman kaybetmeden cerrahi dışı (LMA/Combitube/TTJV) ve başarısızlıkta cerrahi hava yoluna geçilir [[K7 s. 1631–1632]].';
      return 'Fetal distres yoksa anne uyandırılır; fetal distres varsa krikoid basılı ventilasyon/LMA eşliğinde sevofluran + oksijenle bebek doğurtulur; bu dalda ventilasyon yetersizleşirse cerrahi dışı hava yolu basamağına dönülür [[K7 s. 1631–1632]].';
    }
  });

  VIZ.kl18c_rsi = (el) => SEKIL.adim(el, {
    baslik: 'Sezaryende önerilen 10 adımlık genel anestezi tekniği ve uterotonikler',
    vb: [640, 230],
    vbDar: [360, 260],
    oto: false,
    adimlar: [
      {
        ad: 'Adım 1–3: Hazırlık',
        metin: 'Sağ kalça altı kama ile LUD verilir; monitörizasyon sırasında 3–5 dakika %100 O2 ile denitrojenasyon yapılır ve cerrahi alan örtülür [[K7 s. 1633]].',
        ciz: (S) => {
          if (S.dar) {
            return [
              S.kutu(14, 18, 332, 108, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Pozisyon ve Örtme', 'Sağ kalça altı kama → sola deplasman', 'Cerrahlar hazır olunca indüksiyona başlanır'], yc: 'b' }),
              S.kutu(14, 140, 332, 100, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Denitrojenasyon (Preoksijenasyon)', 'Monitörler bağlanırken 3–5 dakika %100 O2', '(30–45 dk önce 30 mL 0,3 M Na sitrat verilir)'], yc: 'b' })
            ].join('');
          }
          return [
            S.kutu(20, 24, 286, 182, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Adım 1 ve 3: LUD + Cerrahi Hazırlık', '• Sağ kalça altına kama yerleştirilir', '• Hasta sırtüstü ve sola deplasedir', '• Cerrahlar bıçak elde hazır olunca indüksiyon'], yc: 'b' }),
            S.kutu(334, 24, 286, 182, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Adım 2: Preoksijenasyon', '• 3–5 dakika boyunca %100 oksijen verilir', '• Önceden 30 mL 0,3 M sodyum sitrat uygulanır', '• Ek risk varsa IV ranitidin/metoklopramid'], yc: 'b' })
          ].join('');
        }
      },
      {
        ad: 'Adım 4–5: RSI & Vent.',
        metin: 'Krikoid basıyla propofol 2 mg/kg (hipovolemide ketamin 1–2 mg/kg) + süksinilkolin 1,5 mg/kg verilir; tüp doğrulanınca başlanır ve PaCO2 <25 mm Hg önlenir [[K7 s. 1633]].',
        ciz: (S) => {
          if (S.dar) {
            return [
              S.kutu(14, 18, 332, 108, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Krikoid Basılı Hızlı Seri İndüksiyon', 'Propofol 2 mg/kg (hipovolemide ketamin 1–2 mg/kg)', '+ Süksinilkolin 1,5 mg/kg · metoheksital/etomidat ek yararsız'], yc: 'b' }),
              S.kutu(14, 140, 332, 100, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Tüp Doğrulaması ve PaCO2 Hedefi', 'Tüp yeri doğrulanmadan cerrahi başlamaz', 'PaCO2 <25: uterus kan akımı ↓, fetal asidoz'], yc: 'b' })
            ].join('');
          }
          return [
            S.kutu(20, 24, 286, 182, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Adım 4: Hızlı Seri İndüksiyon (RSI)', '• Krikoid bası eşliğinde:', '• Propofol 2 mg/kg veya ketamin 1–2 mg/kg', '• + Süksinilkolin 1,5 mg/kg IV'], yc: 'b' }),
            S.kutu(334, 24, 286, 182, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Adım 5: Başlangıç ve Ventilasyon', '• Cerrahiye ETT doğrulandıktan sonra başlanır', '• Aşırı hiperventilasyon (PaCO2 <25 mm Hg)', 'uterus kan akımını azaltır, fetal asidozla ilişkili'], yc: 'b' })
          ].join('');
        }
      },
      {
        ad: 'Adım 6–7: İdame & Oksitosin',
        metin: 'Doğuma dek 1 MAC volatil (%50 O2/hava), doğum sonrası %70 N2O + 0,75 MAC volatil ve yavaş 0,3–1 IU oksitosin bolusu + 5–10 IU/saat infüzyon verilir [[K7 s. 1633]].',
        ciz: (S) => {
          if (S.dar) {
            return [
              S.kutu(14, 18, 332, 108, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Doğum Öncesi ve Sonrası İdame', 'Doğuma dek: %50 O2/hava + ≤1 MAC volatil', 'Doğum sonrası: ≤%70 N2O + 0,75 MAC (MgSO4 bloğu uzatır)'], yc: 'b' }),
              S.kutu(14, 140, 332, 100, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Kanıta Dayalı Oksitosin ve Amnezi', '1 dk içinde yavaş 0,3–1 IU IV bolus → 5–10 IU/sa × 4 sa', 'Amnezi için ek IV opioid / propofol / benzodiazepin'], yc: 'b' })
            ].join('');
          }
          return [
            S.kutu(20, 24, 286, 182, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Adım 6: Volatil & Nöromüsküler İdame', '• Doğum öncesi: %50 hava/O2 + ≤1 MAC volatil', '• Doğum sonrası: ≤%70 N2O + 0,75 MAC volatil', '• MgSO4 orta etki gevşeticileri uzatabilir'], yc: 'b' }),
            S.kutu(334, 24, 286, 182, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Adım 7: Oksitosin Rejimi (Düşük Risk)', '• 1 dakikada yavaş 0,3–1 IU IV bolus', '• Sonrasında 4 saat 5–10 IU/saat IV infüzyon', '• Ek IV ajanlarla uyanıklık/amnezi güvencesi'], yc: 'b' })
          ].join('');
        }
      },
      {
        ad: 'Adım 8–10: Atoni & Çıkış',
        metin: 'Uterus kasılmazsa halojenli kesilip opioid ve ikinci basamak uterotonik verilir; çıkışta orogastrik aspirasyon, tam dönüş ve uyanık ekstübasyon yapılır [[K7 s. 1633–1634]].',
        ciz: (S) => {
          if (S.dar) {
            return [
              S.kutu(14, 18, 332, 108, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Uterus Atonisi Yönetimi (Adım 8)', 'Halojenliyi kes + opioid ekle', 'Metilergonovin 0,2 mg veya 15-metil PGF2α 0,25 mg IM'], yc: 'b' }),
              S.kutu(14, 140, 332, 100, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Güvenli Derlenme (Adım 9–10)', 'Orogastrik tüple mide aspirasyonu + tüpü çek', 'Tam kas gücü dönüşü + TAM UYANIK ekstübasyon'], yc: 'b' })
            ].join('');
          }
          return [
            S.kutu(20, 24, 286, 182, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Adım 8: Dirençli Uterus Atonisi', '• Halojenli ajanı kes + IV opioid ver', '• Metilergonovin 0,2 mg/100 mL SF (10 dk)', '• veya 15-metil PGF2α (Hemabate) 0,25 mg IM'], yc: 'b' }),
            S.kutu(334, 24, 286, 182, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Adım 9–10: Aspirasyondan Korunma', '• Çıkış öncesi orogastrik tüple mide içeriğini aspire et', '• Kas gevşeticiyi tamamen geri döndür, tüpü çıkar', '• Hasta tam uyanıkken ekstübe et'], yc: 'b' })
          ].join('');
        }
      }
    ]
  });

  VIZ.kl18c_acil = (el) => SEKIL.sahne(el, {
    baslik: 'Acil sezaryen karar ağacı: gerçek "crash" vs hızlı rejyonal blok',
    vb: [640, 250],
    vbDar: [360, 300],
    secenek: {
      id: 'acil',
      ad: 'Aciliyet düzeyi',
      liste: [
        { d: 'crash', ad: 'Gerçek acil ("crash")' },
        { d: 'kismi', ad: 'Süre varsa (hızlı rejyonal)' },
        { d: 'kriter', ad: 'Fetal distres (Tablo 41–5)' }
      ]
    },
    ciz: (S, t, p) => {
      const d = S.dar;
      if (p.acil === 'crash') {
        if (d) {
          return [
            S.kutu(14, 14, 332, 82, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Gerçek Acil Endikasyonlar', 'Masif kanama (previa/akreta/rüptür)', 'Umbilikal kord prolapsusu · Ağır fetal distres'], yc: 'b' }),
            S.kutu(14, 110, 332, 84, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Hızlı Genel Anestezi Protokolü', '%100 O2 ile 4 maksimal soluk preoksijenasyon', 'Hipovolemide 1 mg/kg ketamin + süksinilkolin'], yc: 'b' }),
            S.kutu(14, 208, 332, 74, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Zor Hava Yolu Önlemi', 'Videolaringoskop ve kurtarma gereçleri hazır'], yc: 'k' })
          ].join('');
        }
        return [
          S.kutu(20, 20, 600, 62, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Gerçek Acil ("Crash C-Section"): Obstetrisyenle Anlık İletişim Şart', 'Masif maternal kanama, kord prolapsusu veya şiddetli fetal distres'], yc: 'b' }),
          S.kutu(20, 102, 286, 122, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Hızlı GA İndüksiyonu', '• Monitör bağlanırken 4 maksimal soluk %100 O2', '• Hipotansif/hipovolemikte propofol yerine', '  1 mg/kg ketamin + süksinilkolin RSI'], yc: 'b' }),
          S.kutu(334, 102, 286, 122, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Hava Yolu ve Kanama Hazırlığı', '• Videolaringoskopi hemen erişilebilir olmalı', '• Rejyonal blok ağır hipovolemide/hipotansiyonda', '  sorunlu olabilir'], yc: 'b' })
        ].join('');
      }
      if (p.acil === 'kismi') {
        if (d) {
          return [
            S.kutu(14, 14, 332, 82, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Ameliyathanede FKH Yeniden Değerlendirmesi', 'Yalancı pozitif FKH şüphesi ek süre tanıyabilir'], yc: 'b' }),
            S.kutu(14, 110, 332, 84, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Özellikle Savunulan Hasta Grubu', 'Öngörülen zor hava yolu veya yüksek aspirasyon riski', '(ağır hipovolemi veya hipotansiyon yoksa)'], yc: 'b' }),
            S.kutu(14, 208, 332, 74, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Hızlı Rejyonal Seçenekler', '%3 kloroprokain · alkalileştirilmiş %2 lidokain · spinal'], yc: 'k' })
          ].join('');
        }
        return [
          S.kutu(20, 20, 600, 62, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Kısıtlı Gecikmeye İzin Veren Aciller: Gereksiz Genel Anesteziden Kaçınma', 'Ameliyathanede sürdürülen fetal izlem rejyonal anestezi için zaman bulunduğunu gösterebilir'], yc: 'b' }),
          S.kutu(20, 102, 286, 122, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Hızlı Rejyonal Endikasyonları', '• Öngörülen zor hava yolu', '• Yüksek pulmoner aspirasyon riski', '• Şiddetli hipovolemi/hipotansiyon bulunmaması'], yc: 'b' }),
          S.kutu(334, 102, 286, 122, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Kullanılan Hızlı Rejyonal Yöntemler', '• Kateter varsa %3 kloroprokain veya', '  alkalileştirilmiş %2 lidokain top-up', '• Kateter yoksa hızlı spinal anestezi'], yc: 'b' })
        ].join('');
      }
      if (d) {
        return [
          S.kutu(14, 14, 332, 100, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Güven Vermeyen FKH Örüntüsü (Tablo 41–5)', 'Tekrarlayan geç deselerasyonlar', 'Geç/derin deselerasyon + değişkenlik kaybı', 'Sürekli <80 atım/dakika fetal kalp hızı'], yc: 'b' }),
          S.kutu(14, 128, 332, 148, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Ek Fetal Distres Göstergeleri', '• Fetal skalp kanı pH <7,20', '• Mekonyumla boyanmış amniyotik sıvı', '• İntrauterin büyüme kısıtlılığı (IUGR)', 'Yalancı pozitiflik yüksek: ameliyathanede tekrar bak'], yc: 'b' })
        ].join('');
      }
      return [
        S.kutu(20, 20, 286, 204, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Fetal Kalp Hızı Bulguları (Tablo 41–5)', '• Tekrarlayan geç deselerasyonlar', '• Geç veya derin deselerasyonlarla birlikte', '  atımdan atıma değişkenlik kaybı', '• Sürekli <80 atım/dakika fetal kalp hızı'], yc: 'b' }),
        S.kutu(334, 20, 286, 204, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Biyokimyasal ve Ek Bulgular', '• Fetal skalp pH’ı <7,20', '• Mekonyumla boyanmış amniyotik sıvı', '• İntrauterin büyüme kısıtlılığı', 'Not: FKH paternlerinin yalancı pozitifliği yüksektir'], yc: 'b' })
      ].join('');
    },
    metin: (p) => {
      if (p.acil === 'crash') return 'Gerçek acilde %100 oksijenle <code>4 maksimal soluk</code> hızlı denitrojenasyon sağlar; hipotansif/hipovolemik hastada <code>1 mg/kg ketamin</code> propofolün yerine kullanılabilir [[K7 s. 1634]].';
      if (p.acil === 'kismi') return 'Ameliyathanede FKH yeniden doğrulandığında ek süre varsa <code>%3 kloroprokain</code> veya alkalileştirilmiş <code>%2 lidokain</code>le rejyonal blok uygulanabilir [[K7 s. 1635]].';
      return 'Fetal distres bulgularının yalancı pozitifliği yüksek olduğundan skalp pH (<7,20) veya fetal pulse oksimetriyle doğrulanması ve ameliyathanede izlemin sürmesi gereksiz GA’yı azaltabilir [[K7 s. 1634–1635]].';
    }
  });
})();
