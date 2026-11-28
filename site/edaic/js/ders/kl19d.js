(function () {
  'use strict';

  function mountPremVolv(el) {
    if (!window.SEKIL) return;
    SEKIL.sahne(el, {
      vb: [640, 240],
      vbDar: [360, 290],
      baslik: 'Prematürite, postoperatif apne eşikleri ve malrotasyon/volvulus yönetimi',
      secenek: {
        id: 'sec',
        ad: 'Durum',
        liste: [
          { d: 'rop', ad: 'Prematürite & ROP' },
          { d: 'apne', ad: 'PCA Apne İzlemi' },
          { d: 'volv', ad: 'Volvulus & Aks' }
        ]
      },
      ciz: function (S, t, p) {
        var sec = p.sec || 'rop';
        var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
        if (sec === 'rop') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 78, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Prematürite (<37 hf) vs SGA (<5. Persentil)', 'RDS (sürfaktan), BPD, PDA → KKY, NEK, İKH', 'Kernikterus, hipotermi, konjenital anomali↑'] }),
              S.kutu(14, 106, 332, 84, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Prematüre Retinopatisi (ROP) & O2', 'Dalgalanan O2, yüksek O2’den zararlı olabilir', 'PCA <44 hf: SpO2 izle · PaO2 60–80 mm Hg tut'] }),
              S.kutu(14, 204, 332, 72, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Anestezi Seçimi & CMV Koruması', 'Opioid temelli anestezi (volatil depresyon↓)', 'Yalnız lökositi azaltılmış ES (CMV önlemi)'] })
            ].join('');
          }
          return [
            S.kutu(18, 22, 292, 100, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Prematürite (<37 hf) Organ Kırılganlığı', 'SGA (<5. persentil) bebekten ayrılır · çoğu <1000 g', 'RDS (ekzojen sürfaktan), apne, BPD, PDA şantı', 'NEK, İKH, hipotermi, enfeksiyon, kernikterus'] }),
            S.kutu(330, 22, 292, 100, { dolgu: 'crit-soft', renk: 'crit', yazi: ['ROP ve Oksijen Titrasyonu (PCA <44 hf)', 'Dalgalanan O2 düzeyi aşırı O2’den zararlı olabilir', 'Normal PaO2 60–80 mm Hg · Hava/O2 karıştır', 'Aşırı FiO2 kronik akciğer hastalığını artırır'] }),
            S.kutu(60, 144, 520, 74, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Anestezik & Kan Koruması: Opioid temelli anestezi + yalnız lökoredukte ES (CMV önlemi)'] })
          ].join('');
        }
        if (sec === 'apne') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 82, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Postoperatif Apne (PCA <50 / 60 Hafta)', 'İlk 24 saat obstrüktif + santral apne atakları', 'Riskler: Düşük GY, anemi <%30, hipotermi, sepsis'] }),
              S.kutu(14, 110, 332, 84, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Erteleme & Zorunlu İzlem Eşikleri', 'Elektif ertele: PCA ≥50 hf (BPD/apne: 6 ay)', '<50 hf: 12–24 sa SpO2 · 50–60 hf: ≥2 sa PACU'] }),
              S.kutu(14, 208, 332, 68, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Farmakolojik Apne Profilaksisi', 'İV kafein (10 mg/kg) veya aminofilin düşürür'] })
            ].join('');
          }
          return [
            S.kutu(18, 22, 292, 100, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Postoperatif Apne Risk Faktörleri', 'PCA <50 (veya <60) haftada 24 saate dek apne', 'Doğumda düşük gestasyon yaşı · Anemi <%30', 'Hipotermi · Sepsis · Nörolojik anormallik'] }),
            S.kutu(330, 22, 292, 100, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Zorunlu Gözlem & Cerrahi Zamanlama', 'Elektifi ertele: PCA ≥50 hf (BPD/apnede 6 ay)', 'Erkense <50 hf: 12–24 sa SpO2 monitörizasyonu', 'PCA 50–60 hf arası: PACU’da ≥2 sa yakın gözlem'] }),
            S.kutu(60, 144, 520, 74, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Profilaksi: İV kafein (10 mg/kg) veya İV aminofilin postoperatif apne riskini azaltır'] })
          ].join('');
        }
        if (dar) {
          return [
            S.kutu(14, 14, 332, 78, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Malrotasyon (1:500) & Orta Bağırsak Volvulusu', '1/3’ü ilk haftada · Mortalite %25’e kadar çıkar', 'Safralı kusma, asidoz, şok, kanlı ishal (infarkt)'] }),
            S.kutu(14, 106, 332, 82, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Anestezik Yönetimi (Gerçek Cerrahi Acil!)', 'NG/OG + sıvı/kan + asidoz düzelt · RSI / uyanık', 'Opioid temelli anestezi + arter/santral hat'] }),
            S.kutu(14, 202, 332, 74, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Abdominal Kompartman Sendromu (AKS)', 'Ventilasyon↓, venöz dönüş↓, ABH → Gecikmiş kapama', '+ 24–48 saat sonra ikinci bakış laparotomisi'] })
          ].join('');
        }
        return [
          S.kutu(18, 22, 292, 100, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Klinik Tablo (Mortalite %25’e Dek)', 'SMA çevresinde dönüş (1:500) · 1/3 ilk haftada', 'Safralı kusma · Distansiyon · Metabolik asidoz', 'Kanlı ishal = bağırsak infarktı · Üst GİS grafi'] }),
          S.kutu(330, 22, 292, 100, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Perioperatif Acil Strateji', 'NG/OG dekompresyon · Antibiyotik · Sıvı/kan', 'RSI (veya uyanık entübasyon) · Opioid anestezi', 'Arteriyel/santral hat · Postop ventilasyon'] }),
          S.kutu(60, 144, 520, 74, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Kapatma Sorunu: Bağırsak ödemi AKS yaparsa geç fasya kapama + 24–48 sa’te ikinci bakış laparotomisi'] })
        ].join('');
      },
      metin: function (p) {
        var sec = p.sec || 'rop';
        if (sec === 'rop') return 'Prematürelerde ROP için dalgalanan O2’den kaçınılır (PaO2 60–80 mm Hg, PCA <44 hf sürekli SpO2) ve yalnız lökoredukte kan verilir [[K7 s. 1710–1711]].';
        if (sec === 'apne') return 'PCA <50 haftada 12–24 sa SpO2 izlemi zorunludur (50–60 hf ≥2 sa PACU); İV kafein (10 mg/kg) apne riskini düşürür [[K7 s. 1711]].';
        return 'Volvulus %25 mortaliteli cerrahi acildir: RSI/uyanık entübasyon, asidoz düzeltmesi ve ödem varsa gecikmiş kapama + 24–48 sa second-look gerekir [[K7 s. 1712]].';
      }
    });
  }

  function mountCdhTef(el) {
    if (!window.SEKIL) return;
    SEKIL.adim(el, {
      vb: [640, 248],
      vbDar: [360, 300],
      baslik: 'Konjenital diyafram hernisi (CDH) ve trakeoözofageal fistül (TEF) yönetimi',
      oto: false,
      adimlar: [
        {
          ad: '1. CDH Fizyoloji & Ventilasyon',
          metin: 'CDH (%90 sol Bochdalek) esas olarak pulmoner hipoplazi ve pulmoner hipertansiyondan (%40–50 mortalite) bozulur; stabilizasyonda PIP <30 cm H2O, HFOV, İNO ve gerekirse VA-ECMO uygulanır [[K7 s. 1713–1714]].',
          ciz: function (S) {
            var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 82, { dolgu: 'crit-soft', renk: 'crit', yazi: ['CDH (%90 Sol Bochdalek · 1:3000–5000)', 'Hipoksemi + kayık karın + toraksta bağırsak', 'Esas sorun: Pulmoner hipoplazi + PHT (%40–50 ex)'] }),
                S.kutu(14, 110, 332, 86, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Stabilizasyon (Cerrahi Öncesi Hedef)', 'Basınç sınırlı / HFOV · İNO · VA-ECMO', 'Permisif: Postduktal PaCO2 <65, SpO2 >%85'] }),
                S.kutu(14, 210, 332, 76, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Ameliyat İçi Ventilasyon Kuralları', 'NG tak · Yüksek PBV verme · N2O KONTRENDİKE!', 'Tepe basınç (PIP) <30 cm H2O · Preduktal AKG'] })
              ].join('');
            }
            return [
              S.kutu(18, 22, 292, 102, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Patofizyoloji (%90 Sol Bochdalek)', 'Hipoksemi · Kayık karın · Toraksta bağırsak', 'Pulmoner hipoplazi + PHT (kitle etkisinden ağır)', 'Hemen daima bağırsak malrotasyonu eşlik eder'] }),
              S.kutu(330, 22, 292, 102, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Stabilizasyon ve Yoğun Bakım', 'Permisif hiperkapni (<65) + Preduktal SpO2 >%85', 'HFOV · İnhale NO (sağkalım artışsız) · VA-ECMO', 'Prenatal intrauterin cerrahi sonuç iyileştirmez'] }),
              S.kutu(60, 146, 520, 76, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Anestezi Kuralı: NG dekompresyon · Kas gevşeticisiz entübasyon · N2O YASAK · PIP <30 cm H2O!'] })
            ].join('');
          }
        },
        {
          ad: '2. CDH Pnömotoraks Uyarısı',
          metin: 'CDH onarımında kompliyans, kan basıncı veya SpO2’nin aniden düşmesi kontralateral (genelde sağ) pnömotoraksı gösterir (göğüs tüpü!); onarım sonrası hipoplazik akciğeri agresif şişirme zararlıdır [[K7 s. 1714]].',
          ciz: function (S) {
            var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 86, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Ani Kompliyans, KB ve Oksijenasyon Düşüşü!', 'Kontralateral (genelde SAĞ) pnömotoraks uyarısı', 'Acil tedavi: Derhal göğüs tüpü yerleştirilmesi'] }),
                S.ok([[180, 100], [180, 124]], { renk: 'crit' }),
                S.kutu(14, 124, 332, 82, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Onarım Sonrası Akciğer Genişletme Yasağı', 'Subkostal insizyonla bağırsak karına indirilir', 'İpsilateral akciğeri agresif şişirme ZARARLIDIR'] }),
                S.kutu(14, 220, 332, 66, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Prognoz: Pulmoner hipoplazi ve ek anomali düzeyi'] })
              ].join('');
            }
            return [
              S.kutu(18, 28, 292, 104, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Ameliyat İçi Ani Çöküş Senaryosu', 'Kompliyans ↓ + Kan basıncı ↓ + SpO2 ↓', '= KONTRALATERAL (genelde sağ) PNÖMOTORAKS', 'Acil çözüm: Karşı tarafa hemen göğüs tüpü!'] }),
              S.kutu(330, 28, 292, 104, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Cerrahi Redüksiyon Sonrası Altın Kural', 'Etkilenen taraf subkostal insizyon + diyafram', 'Hipoplazik ipsilateral akciğeri zorla şişirmeye', 'çalışmak ZARARLIDIR!'] }),
              S.kutu(60, 156, 520, 70, { dolgu: 'basic-soft', renk: 'basic', yazi: ['İzlem: Umbilikal arter kateteri yoksa AKG örneklemesi mutlaka PREDUKTAL arterden alınır'] })
            ].join('');
          }
        },
        {
          ad: '3. TEF Tip IIIB & ETT Konumu',
          metin: 'TEF’in %90’ı Tip IIIB’dir (3 C + VATER/VACTERL). Entübasyon öncesi PBV yasaktır; ideal ETT ucu fistül distali / karina proksimalindedir, sol aksilla prekordiyal stetoskopu retraksiyonu yakalar [[K7 s. 1714–1716]].',
          ciz: function (S) {
            var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 82, { dolgu: 'basic-soft', renk: 'basic', yazi: ['TEF Tip IIIB (%90) + 3 C & VATER/VACTERL', 'Kör üst poş + alt trakeal fistül (mide şişer)', 'Baş yukarı · Üst poş aspirasyonu · Pnömoni tedavi'] }),
                S.kutu(14, 110, 332, 86, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Hava Yolu Hedefi (Pre-entübasyon PBV YASAK)', 'Genelde uyanık, paralizansız entübasyon!', 'ETT ucu: FİSTÜL DİSTALİ — KARİNA PROKSİMALİ'] }),
                S.kutu(14, 210, 332, 76, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Sağ Ekstraplevral Torakotomi (Sol Yan)', 'Sol aksillada stetoskop (ana bronş basısı↓SpO2)', 'Postop: Boyun ekstansiyonu & özofagus sondası YASAK'] })
              ].join('');
            }
            return [
              S.kutu(18, 22, 292, 102, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Tip IIIB (%90) ve Preoperatif Hazırlık', 'Beslenmede 3 C (boğulma, öksürük, siyanoz)', 'VATER / VACTERL (kardiyak, vertebra, anal, limb)', 'Baş yukarı + poş aspirasyonu + lokal gastrostomi'] }),
              S.kutu(330, 22, 292, 102, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Entübasyon & Torakotomi Monitörizasyonu', 'Öncesinde PBV yok · Uyanık, paralizansız entübe', 'ETT ucu: Fistülün distalinde, karina proksimalinde', 'Sağ torakotomide sol aksillada stetoskop + arter'] }),
              S.kutu(60, 146, 520, 76, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Postoperatif Koruma: Boyun ekstansiyonu ve özofagus aspirasyonu/enstrümantasyonu anastomozu yırtar!'] })
            ].join('');
          }
        }
      ]
    });
  }

  function mountKarin(el) {
    if (!window.SEKIL) return;
    SEKIL.sahne(el, {
      vb: [640, 240],
      vbDar: [360, 290],
      baslik: 'Karın duvarı defektleri (omfalosel/gastroşizis) ve pilor stenozu yönetimi',
      secenek: {
        id: 'sec',
        ad: 'Patoloji',
        liste: [
          { d: 'duvar', ad: 'Omfalosel vs Gastroşizis' },
          { d: 'silo', ad: 'Silastic Silo Eşikleri' },
          { d: 'pilor', ad: 'Pilor Stenozu & Asidüri' }
        ]
      },
      ciz: function (S, t, p) {
        var sec = p.sec || 'duvar';
        var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
        if (sec === 'duvar') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 82, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Omfalosel (Umbilikus Tabanı · KESE VAR)', 'Sıklıkla Trizomi 21, CDH, kardiyak ve mesane', 'anomalileriyle birliktedir'] }),
              S.kutu(14, 110, 332, 82, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Gastroşizis (Lateral · KESE YOK)', 'Genellikle izole bulgudur ancak kesesiz olduğu', 'için hipotermi, enfeksiyon ve dehidratasyon ağır!'] }),
              S.kutu(14, 206, 332, 70, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Ortak Plan: 38. Hf Elektif C/S + Acil Onarım', 'NG ile dekompresyon · N2O kullanma · Kas gevşetici'] })
            ].join('');
          }
          return [
            S.kutu(18, 22, 292, 98, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Omfalosel Özellikleri', 'Yerleşim: Umbilikus tabanı · HERNİ KESESİ VAR', 'Sık ek anomaliler: Trizomi 21, CDH,', 'kalp ve mesane malformasyonları'] }),
            S.kutu(330, 22, 292, 98, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Gastroşizis Özellikleri', 'Yerleşim: Umbilikus laterali · KESE YOK', 'Çoğunlukla izole; ancak kesesiz olduğu için', 'hipotermi, enfeksiyon ve dehidratasyon daha ağır'] }),
            S.kutu(60, 142, 520, 76, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Anestezi: Preop NG dekompresyon · N2O kaçın · Bağırsak redüksiyonunda kas gevşemesi gerekir'] })
          ].join('');
        }
        if (sec === 'silo') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 76, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Primer Kapama Neden Tehlikelidir?', 'Tek aşamalı kapatma abdominal kompartman', 'sendromuna (AKS) yol açabilir'] }),
              S.kutu(14, 104, 332, 96, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Aşamalı Silastic "Silo" Kapama Eşikleri', '• İntragastrik veya intravezikal basınç > 20 cm H2O', '• Tepe inspiratuvar basınç (PIP) > 35 cm H2O', '• End-tidal CO2 > 50 mm Hg'] }),
              S.kutu(14, 214, 332, 64, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Postop: 1–2 gün YBÜ’de entübe ayırma süreci'] })
            ].join('');
          }
          return [
            S.kutu(18, 24, 292, 100, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Tek Aşamalı Kapama Riski vs Silo', 'Primer kapama AKS yapabileceğinden çoğu kez', 'önerilmez; geçici Silastic “silo” ve birkaç', 'gün sonra tam kapama gerekebilir'] }),
            S.kutu(330, 24, 292, 100, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Aşamalı Kapama İçin Önerilen 3 Ölçüt', '1) İntragastrik / intravezikal basınç > 20 cm H2O', '2) Tepe inspiratuvar basınç (PIP) > 35 cm H2O', '3) Soluk sonu CO2 (EtCO2) > 50 mm Hg'] }),
            S.kutu(60, 146, 520, 74, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Postoperatif Seyir: Yenidoğan entübe kalır ve sonraki 1–2 günde YBÜ’de ventilatörden ayrılır'] })
          ].join('');
        }
        if (dar) {
          return [
            S.kutu(14, 14, 332, 82, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Metabolik Tablo (ASLA Acil Cerrahi Değil!)', 'Kusma → K+, Cl-, H+, Na+ kaybı → alkaloz', 'Geç dönemde Na+ koruma uğruna paradoksik asidüri!'] }),
            S.kutu(14, 110, 332, 84, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Preop Zorunlu Hazırlık', 'RL yerine KCl ekli NaCl ile düzelt', 'NG/OG ile supin + lateralde boşalt (kontrast!)'] }),
            S.kutu(14, 208, 332, 68, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Postop Risk: Devam eden BOS / arteriyel', 'alkaloz nedeniyle PACU’da solunum depresyonu↑'] })
          ].join('');
        }
        return [
          S.kutu(18, 22, 292, 102, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Hipokloremik Metabolik Alkaloz Seyri', 'Başta böbrek NaHCO3 atarak kompanse eder', 'Dehidratasyon/hiponatremi artınca Na+ tutmak', 'için idrarla H+ atar = PARADOKSİK ASİDÜRİ'] }),
          S.kutu(330, 22, 292, 102, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Preoperatif Kural (Cerrahi Ertelenir!)', 'KCl ekli NaCl ile tam hidrasyon (RL değil!)', 'Supin & lateralde NG/OG + kontrast aspirasyonu', 'Uyanık entübasyon, RSI veya seçilmiş inhalasyon'] }),
          S.kutu(60, 146, 520, 74, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Derlenme Uyarısı: Arter pH düzelse bile kalıcı BOS alkalozu nedeniyle postop hipoventilasyon riski artar'] })
        ].join('');
      },
      metin: function (p) {
        var sec = p.sec || 'duvar';
        if (sec === 'duvar') return 'Gastroşiziste koruyucu kese olmadığından hipotermi ve dehidratasyon daha ağırdır; omfaloselde ise ek anomaliler sıktır [[K7 s. 1716]].';
        if (sec === 'silo') return 'İntragastrik/vezikal basınç >20 cm H2O, PIP >35 cm H2O veya EtCO2 >50 mm Hg ise Silastic silo ile aşamalı kapama yapılır [[K7 s. 1716]].';
        return 'Pilor stenozu cerrahi acil değildir: KCl ekli NaCl ile düzeltilip mide supin+lateral boşaltılmalıdır; postop BOS alkalozuna bağlı hipoventilasyona dikkat! [[K7 s. 1717]].';
      }
    });
  }

  function mountUstHavayolu(el) {
    if (!window.SEKIL) return;
    SEKIL.sahne(el, {
      vb: [640, 240],
      vbDar: [360, 294],
      baslik: 'Çocuklarda akut üst hava yolu acilleri, tonsillektomi ve miringotomi',
      secenek: {
        id: 'sec',
        ad: 'Acil',
        liste: [
          { d: 'krup_epig', ad: 'Krup, Yabancı Cisim & Epiglottit' },
          { d: 'tonsil', ad: 'Tonsillektomi & Kanama' },
          { d: 'miringo', ad: 'Miringotomi & Düğme Pil' }
        ]
      },
      ciz: function (S, t, p) {
        var sec = p.sec || 'krup_epig';
        var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
        if (sec === 'krup_epig') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 78, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Enfeksiyöz Krup (3 ay–3 yaş · Subglottik)', 'Havlar öksürük · Yavaş · O2, nem, İV dekza 0,25–0,5', 'Rasemik epi · Nadiren entübasyon (yorgunluk/siyanoz)'] }),
              S.kutu(14, 106, 332, 92, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Akut Epiglottit / Supraglottit (Hib · 2–6y / Erişkin)', 'Stridor, salya, disfaji, oturma · Başparmak grafi', 'Laringoskopi İNDÜKSİYON ÖNCESİ YASAK · Trakeostomi!', 'Oturur inhalasyon + 0,5–1 küçük ETT (sonra nazal)'] }),
              S.kutu(14, 212, 332, 68, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Yabancı Cisim (6 ay–5y): Supraglottik→stridor', 'Subglottik→hışıltı · Hafif manipülasyon tam tıkar!'] })
            ].join('');
          }
          return [
            S.kutu(18, 20, 292, 102, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Enfeksiyöz Krup & Yabancı Cisim', 'Krup (3 ay–3y): O2 + nem + rasemik epi + İV dekza', 'Yabancı cisim (6 ay–5y): Üst→stridor, Alt→hışıltı', 'Üstte inhalasyon+endoskopi; altta rijit/fleksibl'] }),
            S.kutu(330, 20, 292, 102, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Akut Epiglottit (Acil Hava Yolu Planı)', 'Stridor, salya, ses kısıklığı, dik oturma tercihi', 'Öncesinde trakeostomi hazır · Laringoskopi YASAK!', 'Oturur volatil+O2 → 0,5–1 küçük oral ETT (→nazal)'] }),
            S.kutu(60, 144, 520, 74, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Ortak Tehlike: Epiglottit ve supraglottik yabancı cisimde indüksiyon öncesi uyarı tam tıkanma yaratabilir!'] })
          ].join('');
        }
        if (sec === 'tonsil') {
          if (dar) {
            return [
              S.kutu(14, 14, 332, 82, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Adenotonsillektomi (OSAS & RAE Tüpü)', 'Obstrüksiyon/apne varsa PBV’ye dek paralizi YOK', 'RAE / zırhlı ETT ağız ekartörü kıvrılmasını önler'] }),
              S.kutu(14, 110, 332, 82, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Ekstübasyon & PACU İzlem (<3 Yaş Yatar)', 'Mide aspirasyonu · Aspirasyonu önlemek için UYANIK', 'Kanama alarmı: Huzursuzluk, solukluk, taşikardi'] }),
              S.kutu(14, 206, 332, 74, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Kanama Reoperasyonu Altın Sırası', 'Hava yolu obstrüksiyonu yoksa: ÖNCE hacim replasmanı', 'Sonra NG ile mide boşaltma + Hızlı Seri İndüksiyon!'] })
            ].join('');
          }
          return [
            S.kutu(18, 22, 292, 100, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Tonsillektomi İndüksiyon & Ekstübasyon', 'Akut enfeksiyon/koagülopati varsa cerrahiyi ertele', 'OSAS/apne: PBV doğrulanana dek paralizan verme', 'RAE/zırhlı tüp · Mide aspirasyonu · Uyanık ekstüb.'] }),
            S.kutu(330, 22, 292, 100, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Post-tonsillektomi Kanaması Reoperasyonu', 'Gizli kan kaybı: Huzursuzluk, solukluk, taşikardi', 'Acil obstrüksiyon yoksa: ÖNCE İV hacmi yerine koy', 'Sonra NG ile mideyi boşalt + RSI ile entübe et!'] }),
            S.kutu(60, 144, 520, 74, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Yatış Kriteri: <3 yaş, uyku apnesi ve yakın enfeksiyon postop ilk gece hastane izlemi gerektirir'] })
          ].join('');
        }
        if (dar) {
          return [
            S.kutu(14, 14, 332, 84, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Lityum Düğme Pil Aspirasyonu / Yutulması', 'Büyük çap + yüksek voltaj/akım → hızlı ağır', 'doku yanığı! DERHAL acil çıkarılmalıdır'] }),
            S.kutu(14, 112, 332, 82, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Miringotomi & Tüp (10–15 dk Günübirlik)', 'Kısa maruziyet: N2O orta kulak difüzyonu sorun değil', 'Sağlıklı çocukta genelde İV yol gerekmez'] }),
            S.kutu(14, 208, 332, 68, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Hava Yolu Tercihi: Yüz maskesi veya LMA', '(Entübasyona bağlı laringospazmı önler)'] })
          ].join('');
        }
        return [
          S.kutu(18, 24, 292, 98, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Düğme Pil Yabancı Cismi (Acil Durum)', 'Genişleyen pil çapı tıkanma/takılma riskini artırdı', 'Lityum pil yüksek akım/voltajıyla hızla yakar', 'Hava yolu veya özofagustan DERHAL çıkarılmalıdır'] }),
          S.kutu(330, 24, 292, 98, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Miringotomi ve Timpanostomi Tüpü', '10–15 dk günübirlik işlem · İnhalasyon + maske/LMA', 'N2O difüzyonu timpanoplastideki gibi sorun değil', 'Kanama yok & sağlıklıysa İV erişim gerekmez'] }),
          S.kutu(60, 144, 520, 74, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Sık Eşlik Eden Durum: Tekrarlayan otit öyküsü nedeniyle bu çocuklarda cerrahi günü ÜSYE sıktır'] })
        ].join('');
      },
      metin: function (p) {
        var sec = p.sec || 'krup_epig';
        if (sec === 'krup_epig') return 'Epiglottitte indüksiyon öncesi laringoskopi laringospazm yapar; trakeostomi hazırlığıyla oturur inhalasyon ve 0,5–1 küçük ETT seçilir [[K7 s. 1718–1719]].';
        if (sec === 'tonsil') return 'Tonsillektomi kanamasında hava yolu tıkalı değilse önce volüm yerine konur, ardından NG ile mide boşaltılıp RSI uygulanır [[K7 s. 1720]].';
        return 'Lityum düğme piller hızla ağır doku yanığı yapar (acil çıkarma!); miringotomide kısa süre nedeniyle N2O difüzyonu sorun oluşturmaz [[K7 s. 1718, 1721]].';
      }
    });
  }

  function mountOzel(el) {
    if (!window.SEKIL) return;
    SEKIL.adim(el, {
      vb: [640, 244],
      vbDar: [360, 296],
      baslik: 'Down sendromu, kistik fibrozis ve skolyozda anestezik ilkeler',
      oto: false,
      adimlar: [
        {
          ad: '1. Trizomi 21 (Down)',
          metin: 'Kısa boyun, büyük dil, subglottik stenoz (yaştan küçük ETT!), atlantooksipital instabilite (entübasyonda boyun fleksiyonundan kaçın!) ve %40 KKH (hava kabarcıksız İV hat!) öne çıkar [[K7 s. 1721–1722]].',
          ciz: function (S) {
            var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 84, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Hava Yolu & Servikal Omurga Tehlikesi', 'Kısa boyun, büyük dil, stenoz → KÜÇÜK ETT', 'Atlantooksipital laksite: FLEKSİYON YASAK!'] }),
                S.kutu(14, 112, 332, 82, { dolgu: 'warn-soft', renk: 'warn', yazi: ['%40 Konjenital Kalp Hastalığı & Ekler', 'Endokardiyal yastık defekti/VSD · TEF · Nöbet', 'Sağ→sol şant: İV hattan kabarcıkları temizle'] }),
                S.kutu(14, 208, 332, 74, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Postoperatif Takip', 'Postoperatif stridor ve apne çok sıktır; SGA/prematüre'] })
              ].join('');
            }
            return [
              S.kutu(18, 22, 292, 102, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Hava Yolu ve Boyun Güvenliği', 'Kısa boyun · Büyük dil · Zor hava yolu (bebekte↑)', 'Subglottik stenoz → yaş tahmininden KÜÇÜK ETT', 'Atlantooksipital laksite: Boynu flekse etme!'] }),
              S.kutu(330, 22, 292, 102, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Kardiyak & Sistemik Birliktelikler', '%40 KKH (endokardiyal yastık defekti ve VSD)', 'TEF · Kronik akciğer enfeksiyonu · Hipotoni · Nöbet', 'Sıklıkla prematüre ve SGA doğarlar'] }),
              S.kutu(60, 146, 520, 74, { dolgu: 'basic-soft', renk: 'basic', yazi: ['İV Güvenlik & PACU: Hava kabarcığı embolisi (şant!) önlenir; postop stridor ve apne sık izlenir'] })
            ].join('');
          }
        },
        {
          ad: '2. Kistik Fibrozis',
          metin: 'Koyu viskoz sekresyonlar bronşektazi ve ağır hastada uzamış inhalasyon indüksiyonu yapar; öksürük/mukus uyarısını önlemek için derin anestezi altında entübasyon ve sık aspirasyon şarttır [[K7 s. 1722]].',
          ciz: function (S) {
            var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 82, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Patofizyoloji (Ekzokrin Bez Hastalığı)', 'Koyu mukus + siliyer yetersizlik → bronşektazi', 'SFT: ↑ RV & hava yolu direnci · ↓ VC & akım hızı'] }),
                S.kutu(14, 110, 332, 84, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Anestezi İndüksiyon & Entübasyon', 'Ağır hastalıkta inhalasyon indüksiyonu UZAYABİLİR', 'Derin anestezi olmadan ENTÜBE ETME (mukus/öksürük!)'] }),
                S.kutu(14, 208, 332, 74, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Aspirasyon & Solunum Fizyoterapisi', 'Anestezi sırası/ekstübasyon öncesi aspirasyon + antibiyotik'] })
              ].join('');
            }
            return [
              S.kutu(18, 22, 292, 102, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Pulmoner ve GİS Etkileri', 'Koyu sekresyon → pnömoni, hışıltı, bronşektazi', '↑ RV & direnç · ↓ Vital kapasite & ekspiratuvar akım', 'Malabsorpsiyon → dehidratasyon ve elektrolit kaybı'] }),
              S.kutu(330, 22, 292, 102, { dolgu: 'warn-soft', renk: 'warn', yazi: ['İndüksiyon ve Hava Yolu Yönetimi', 'Ağır akciğer tutulumunda inhalasyon indüksiyonu uzar', 'Hasta DERİN anesteziye girmeden entübe etme!', 'Antikolinerjik seçiminin belirgin farkı görülmemiştir'] }),
              S.kutu(60, 146, 520, 74, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Sonucu İyileştirenler: Aspirasyon + bronkodilatör + insentif spirometri + postüral drenaj + antibiyotik'] })
            ].join('');
          }
        },
        {
          ad: '3. Skolyoz & Kas Distrofisi',
          metin: 'Skolyoz restriktif PHT/RV hipertrofisine yol açar (↑ PaCO2 ağır hastalık!); cerrahide SSEP/MEP veya uyandırma testi yapılır; müsküler distrofide süksinilkolin (hiperkalemi/kontraktür) ve MH riski kritiktir [[K7 s. 1722–1723]].',
          ciz: function (S) {
            var dar = (typeof window !== 'undefined' && window.innerWidth < 600);
            if (dar) {
              return [
                S.kutu(14, 14, 332, 82, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Kardiyopulmoner Etki (↓ Akciğer Hacmi)', 'Kronik hipoksi → ↑ PVR → PHT + RV hipertrofisi', 'V/Q uyumsuzluğu ↓ PaO2 · ↑ PaCO2 = AĞIR HASTALIK'] }),
                S.kutu(14, 110, 332, 82, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Cerrahi Riskler & Spinal Kord İzlemi', 'Yüzüstü pozisyon + majör kan kaybı + parapleji', 'İzlem: SSEP / MEP veya intraoperatif uyandırma testi'] }),
                S.kutu(14, 206, 332, 76, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Müsküler Distrofiye Bağlı Skolyoz!', 'Süksinilkolin → hiperkalemi, miyoglobinüri, kontraktür', '+ Aritmi & malign hipertermi yatkınlığı (Atlas notu!)'] })
              ].join('');
            }
            return [
              S.kutu(18, 22, 292, 102, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Solunum/Kalp & Preop İnceleme', '↓ Akciğer hacimleri & göğüs duvarı kompliyansı', 'V/Q bozukluğu → ↓ PaO2; ↑ PaCO2 ağır hastalık!', 'Kronik hipoksi→PHT/RVH · SFT, AKG, EKG değerlendir'] }),
              S.kutu(330, 22, 292, 102, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Düzeltici Cerrahi & Nöromonitör', 'Yüzüstü pozisyon + majör kanama + parapleji riski', 'Omurilik: SSEP/MEP veya intraoperatif uyandırma', 'Ağır solunum hastaları postop entübe kalabilir'] }),
              S.kutu(60, 146, 520, 74, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Müsküler Distrofi Uyarısı: Süksinilkolin KESİN KAÇIN (hiperkalemi, miyoglobinüri, kontraktür, aritmi/MH)'] })
            ].join('');
          }
        }
      ]
    });
  }

  window.VIZ = window.VIZ || {};
  window.VIZ.kl19d_prem_volv = mountPremVolv;
  window.VIZ.kl19d_cdh_tef = mountCdhTef;
  window.VIZ.kl19d_karin = mountKarin;
  window.VIZ.kl19d_usthavayolu = mountUstHavayolu;
  window.VIZ.kl19d_ozel = mountOzel;
})();
