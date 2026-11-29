(function () {
  'use strict';
  const VIZ = window.VIZ;
  // Her seçim, klinik koşulu ve karşılık gelen kararı birlikte gösterir.
  function karar(el, baslik, dallar) {
    return SEKIL.sahne(el, {
      baslik, vb: [640, 172], vbDar: [360, 172],
      secenek: { id: 'dal', ad: baslik, liste: dallar.map((dal, i) => ({ d: String(i), ad: dal.ad })) },
      ciz(S, t, p) {
        const dal = dallar[p.dal];
        const orta = S.w / 2;
        return S.kutu(12, 8, S.w - 24, 54, { yazi: dal.kosul, dolgu: 'paper' })
          + S.ok([ [orta, 63], [orta, 90] ], { renk: 'accent' })
          + S.kutu(12, 92, S.w - 24, 68, { yazi: dal.sonuc, dolgu: 'accent-soft', renk: 'accent' });
      },
      metin: p => dallar[p.dal].metin
    });
  }
  VIZ.lt10_kanit = el => karar(el, 'Kanıt değerlendirmesi', [
    { ad:'Hasta grubu', kosul:'Elektif sezaryen', sonuc:'Nöroaksiyel anestezi', metin:'Acil sezaryen veya genel anesteziyle yapılan doğum çalışmaları ana değerlendirme dışında tutuldu. [[L12 s. 1]]' },
    { ad:'Klinik önem', kosul:'Ağrı şiddetinde değişim', sonuc:['Görsel analog ölçekte >10 mm','veya sayısal ölçekte 1 puan'], metin:'Panel klinik önem eşiğine ek olarak istatistiksel anlamlılık aradı. [[L12 s. 3]]' },
    { ad:'Karar', kosul:'Etkinlik, yan etkiler, uygulanabilirlik', sonuc:'Modifiye Delphi uzlaşısı', metin:'Geniş çalışma grubu öneri taslağını değerlendirdi ve uzlaşı sonrasında metni onayladı. [[L12 s. 3]]' }
  ]);
  VIZ.lt10_zaman = el => karar(el, 'Ameliyat öncesi parasetamol', [
    { ad:'Oral doz alınmış', kosul:'Ameliyattan önce oral parasetamol', sonuc:['Doğum sonrası','NSAİİ + IV deksametazon 8–10 mg'], metin:'İntravenöz parasetamol basamağı, ameliyat öncesinde oral parasetamol almayan hastaya ayrılır. [[L12 s. 5]]' },
    { ad:'Doz alınmamış', kosul:'Ameliyat öncesi parasetamol yok', sonuc:['Doğum sonrası IV parasetamol','NSAİİ + IV deksametazon 8–10 mg'], metin:'Kontrendikasyon yoksa eksik parasetamol dozu doğum sonrasında intravenöz verilir. [[L12 s. 5]]' }
  ]);
  VIZ.lt10_yol = el => karar(el, 'Primer anestezi', [
    { ad:'Spinal', kosul:'İntratekal uzun etkili opioid', sonuc:['Morfin 50–100 µg','veya diamorfin 300 µg'], metin:'İntratekal morfinde 100 µg’ın üzerine çıkıldığında ağrı puanında ek iyileşme gösterilmemiştir ve advers etkiler artar. [[L12 s. 13]]' },
    { ad:'Epidural', kosul:'Primer anestezi için epidural kateter', sonuc:['Epidural morfin 2–3 mg','veya diamorfin 2–3 mg'], metin:'Primer teknik epiduralse uzun etkili opioid epidural yoldan verilebilir. [[L12 s. 2]]' }
  ]);
  VIZ.lt10_alternatif = el => karar(el, 'Uzun etkili nöroaksiyel opioid', [
    { ad:'Verildi', kosul:'Uzun etkili nöroaksiyel opioid var', sonuc:'Düzenli temel analjezi', metin:'İntratekal morfine plan bloğu eklemenin tutarlı bir ek analjezik yararı gösterilememiştir. [[L12 s. 9]]' },
    { ad:'Verilmedi · yara', kosul:'Uzun etkili nöroaksiyel opioid yok', sonuc:['Tek doz yara infiltrasyonu','veya sürekli yara infüzyonu'], metin:'Lokal anesteziği yara yerine uygulamak, plan bloğuna bir alternatiftir. [[L12 s. 2]]' },
    { ad:'Verilmedi · blok', kosul:'Uzun etkili nöroaksiyel opioid yok', sonuc:['Deneyim ve pozisyona göre','bölgesel blok seçimi'], metin:'Quadratus lumborum, TAP, erektör spina, ilioinguinal/iliohipogastrik veya transversalis fasya bloğu seçilebilir. [[L12 s. 2]]' }
  ]);
  VIZ.lt10_derlenme = el => karar(el, 'Serviste analjezik gereksinimi', [
    { ad:'Düzenli rejim', kosul:'Kontrendikasyon yok', sonuc:['Parasetamol + bir NSAİİ','oral veya intravenöz'], metin:'İki temel ilaç ameliyattan sonra düzenli sürdürülür. [[L12 s. 5]]' },
    { ad:'Ek analjezi', kosul:'Kurtarma analjezisi gerekiyor', sonuc:'Oral opioid', metin:'Önerilen diğer yaklaşımlar uygulanamıyorsa da oral opioid bir seçenektir. [[L12 s. 5]]' }
  ]);
  VIZ.lt10_destek = el => karar(el, 'Tamamlayıcı girişim', [
    { ad:'Cerrahi', kosul:'İnsizyon ve kapatma', sonuc:['Joel-Cohen insizyonu','Peritonu kapatmama'], metin:'Beşinci öneri insizyon ve periton kararlarına abdominal korseyi de dahil eder. [[L12 s. 2]]' },
    { ad:'Korse', kosul:'Abdominal korse', sonuc:'24 ve 48 saatte daha az sıkıntı', metin:'İki meta-analizde sıkıntı azalırken ağrı puanlarında azalma yalnız birinde saptandı. [[L12 s. 12]]' },
    { ad:'TENS', kosul:'Analjeziye ek TENS', sonuc:['24 saatte daha düşük ağrı puanı','Orta kesinlikli kanıt'], metin:'Meta-analizde toplam analjezik gereksinimi de azaldı. [[L12 s. 12]]' }
  ]);
})();
