(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* Ortak yardımcı: başlıklı çok satırlı kutu */
  function kutuBlok(S, x, y, w, h, baslik, satirlar, o = {}) {
    let s = S.kutu(x, y, w, h, { dolgu: o.dolgu || 'clin-soft', renk: o.renk || 'clin', w: o.w || 1.6 });
    s += S.t(x + 12, y + 21, baslik, { c: 'b', renk: o.baslikRenk || 'ink' });
    satirlar.forEach((l, j) => {
      s += S.t(x + 12, y + 43 + 18 * j, l, { c: 'k' });
    });
    return s;
  }

  /* ---------- 1) Akciğer nakli: 4 aşamalı hazırlık ve indüksiyon ---------- */
  const NK_AD = ['1. Aday ve organ', '2. İlaç ve açlık', '3. İzlem ve TEE', '4. İndüksiyon'];
  const NK_METIN = [
    'Akciğer nakli alıcı yokluğuyla değil uygun organ bulunmasıyla sınırlıdır; adaylarda istirahatte PaO₂ < 50 mmHg, ilerleyici CO₂ retansiyonu ve ventilatör ya da ECMO desteği görülebilir. [[K7 s. 1061]]',
    'Acil planlama nedeniyle açlık süresi kısa kalabilir; berrak antasit, H₂ blokeri veya metoklopramid düşünülür, premedikasyon yalnız ameliyathanede gözetim altında verilir. [[K7 s. 1062]]',
    'Sıkı asepsi uygulanır; hasta düz yatamayabileceğinden santral venöz yol indüksiyon sonrası açılabilir. PFO varsa yüksek sağ atriyum basıncı paradoks emboli riski doğurur; TEE RV ve pulmoner ven akımını izler. [[K7 s. 1062]]',
    'Ketamin, etomidat veya opioid ile ani hipotansiyondan kaçınılır; NMB sonrası PCV ile VT < 6 mL/kg ve SaO₂ > %92 hedeflenir, hiperkarbi/asidoz akut sağ kalp yetmezliği yapabilir. [[K7 s. 1062]]'
  ];

  VIZ.kl06d_nakil_akis = (el) => SEKIL.adim(el, {
    baslik: 'Akciğer naklinde preoperatiften indüksiyona 4 adım',
    vb: [640, 290],
    vbDar: [360, 410],
    oto: false,
    ortak: (S, ak) => {
      let s = '';
      const w = S.dar ? 164 : 144;
      NK_AD.forEach((ad, k) => {
        const on = k === ak;
        const x = S.dar ? 10 + (k % 2) * 176 : 10 + k * 158;
        const y = S.dar ? 8 + Math.floor(k / 2) * 46 : 10;
        s += S.kutu(x, y, w, 36, { yazi: ad, dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2.4 : 1.5 });
        if (!S.dar && k < 3) s += S.ok([[x + w + 2, y + 18], [x + 12 + w, y + 18]], { renk: 'muted' });
      });
      return s;
    },
    adimlar: NK_AD.map((ad, i) => ({
      ad,
      metin: NK_METIN[i],
      ciz: (S) => {
        const W = S.w, y0 = S.dar ? 112 : 68, x = 10, w = W - 20;
        const cw = S.dar ? w : (w - 14) / 2;
        if (i === 0) {
          const a = ['İstirahat hipoksemisi: PaO₂ < 50 mmHg', 'İlerleyici CO₂ retansiyonu çok yaygın', 'Ventilatör veya ECMO desteği olabilir'];
          const b = ['Uygun organ bulunması sınırlayıcıdır', 'Organ çıkarım–nakil ekibi eşgüdümü', 'Greft iskemi süresini en aza indirir'];
          return S.dar
            ? kutuBlok(S, x, y0, w, 126, 'Alıcı klinik tablosu', a, { dolgu: 'warn-soft', renk: 'warn' }) +
              kutuBlok(S, x, y0 + 138, w, 126, 'Zamanlama ve koordinasyon', b, { dolgu: 'clin-soft', renk: 'clin' })
            : kutuBlok(S, x, y0, cw, 196, 'Alıcı klinik tablosu', a, { dolgu: 'warn-soft', renk: 'warn' }) +
              kutuBlok(S, x + cw + 14, y0, cw, 196, 'Zamanlama ve koordinasyon', b, { dolgu: 'clin-soft', renk: 'clin' });
        }
        if (i === 1) {
          const a = ['Acil cerrahi → açlık süresi kısa olabilir', 'Berrak antasit, H₂ blokeri, metoklopramid', 'Preoperatif oral siklosporin verilebilir'];
          const b = ['Premedikasyon yalnız ameliyathanede', 'Doğrudan gözetim ve monitörizasyonla', 'İmmünosüpresan + antibiyotik: insizyon öncesi'];
          return S.dar
            ? kutuBlok(S, x, y0, w, 126, 'Aspirasyon ve ilaç hazırlığı', a, { dolgu: 'basic-soft', renk: 'basic' }) +
              kutuBlok(S, x, y0 + 138, w, 126, 'Zamanlama kuralları', b, { dolgu: 'ok-soft', renk: 'ok' })
            : kutuBlok(S, x, y0, cw, 196, 'Aspirasyon ve ilaç hazırlığı', a, { dolgu: 'basic-soft', renk: 'basic' }) +
              kutuBlok(S, x + cw + 14, y0, cw, 196, 'Zamanlama kuralları', b, { dolgu: 'ok-soft', renk: 'ok' });
        }
        if (i === 2) {
          const a = ['Tüm invaziv işlemlerde sıkı asepsi', 'Uyanıkken düz yatamama → indüksiyon sonrası CVP', 'PFO: yüksek RA basıncı → paradoks emboli'];
          const b = ['TEE: sağ ventrikül işlevi', 'TEE: interatriyal septum bütünlüğü', 'TEE: anastomoz sonrası pulmoner ven akımı'];
          return S.dar
            ? kutuBlok(S, x, y0, w, 126, 'Damar yolu ve emboli riski', a, { dolgu: 'crit-soft', renk: 'crit' }) +
              kutuBlok(S, x, y0 + 138, w, 126, 'Perioperatif TEE hedefleri', b, { dolgu: 'clin-soft', renk: 'clin' })
            : kutuBlok(S, x, y0, cw, 196, 'Damar yolu ve emboli riski', a, { dolgu: 'crit-soft', renk: 'crit' }) +
              kutuBlok(S, x + cw + 14, y0, cw, 196, 'Perioperatif TEE hedefleri', b, { dolgu: 'clin-soft', renk: 'clin' });
        }
        const a = ['Ketamin, etomidat, opioid (hipotansiyonsuz)', 'Laringoskopi için NMB + tolere edilen volatil', 'Permisif hiperkapni; hiperkarbi/asidoz RV yetmezliği!'];
        const b = ['Basınç kontrollü ventilasyon (PCV)', 'Tidal hacim < 6 mL/kg', 'Hedef oksijenlenme: SaO₂ > %92'];
        return S.dar
          ? kutuBlok(S, x, y0, w, 126, 'Hemodinami ve ajan seçimi', a, { dolgu: 'crit-soft', renk: 'crit' }) +
            kutuBlok(S, x, y0 + 138, w, 126, 'Akciğer koruyucu ventilasyon', b, { dolgu: 'ok-soft', renk: 'ok' })
          : kutuBlok(S, x, y0, cw, 196, 'Hemodinami ve ajan seçimi', a, { dolgu: 'crit-soft', renk: 'crit' }) +
            kutuBlok(S, x + cw + 14, y0, cw, 196, 'Akciğer koruyucu ventilasyon', b, { dolgu: 'ok-soft', renk: 'ok' });
      }
    }))
  });

  /* ---------- 2) Tek akciğer nakli: anastomozlar, KPB/ECMO ve kesilen 3 sistem ---------- */
  const GREFT_SEC = [
    { d: 'anastomoz', ad: '3 anastomoz' },
    { d: 'kpb', ad: 'KPB / ECMO' },
    { d: 'noron', ad: 'Nöral kesinti' },
    { d: 'lenf', ad: 'Lenfatik kayıp' },
    { d: 'brons', ad: 'Bronşiyal damar' }
  ];
  const GREFT_METIN = {
    anastomoz: 'Alıcı akciğeri çıkarıldıktan sonra pulmoner arter, pulmoner venleri içeren sol atriyal manşet ve bronş anastomoz edilir; bronş sütür hattı fleksibl bronkoskopiyle incelenir. [[K7 s. 1063]]',
    kpb: 'Tek akciğer kollapsı ve PA klemplemesine yanıt izlenir; kalıcı hipoksemi (SpO₂ < %88) veya sağ kalp yetmezliği KPB/ECMO gerektirebilir. Milrinon ve inhale NO kullanılır; ECMO giderek tercih edilir. [[K7 s. 1063]]',
    noron: 'Nöral innervasyon kesilmesine karşın solunum paterni ve hipoksik pulmoner vazokonstriksiyon (HPV) normal kalır; buna karşın karinanın altında öksürük refleksi kaybolur ve hiperreaktivite görülebilir. [[K7 s. 1063–1064]]',
    lenf: 'Lenfatik drenajın kesilmesi ekstravasküler akciğer suyunu artırır ve grefti pulmoner ödeme yatkın kılar; bu nedenle sıvı yüklenmesinden kaçınılmalıdır. [[K7 s. 1064]]',
    brons: 'Bronşiyal arter dolaşımının kesilmesi bronşiyal sütür hattını iskemik ayrışmaya yatkın hâle getirir; nakil sonrası en düşük PIP ve PaO₂ > 60 mmHg için en düşük FiO₂ hedeflenir. [[K7 s. 1063–1064]]'
  };

  VIZ.kl06d_greft = (el) => SEKIL.sahne(el, {
    baslik: 'Nakledilen akciğerde 3 anastomoz, destek ölçütleri ve kesilen 3 sistem',
    vb: [640, 285],
    vbDar: [360, 410],
    secenek: { id: 'g', ad: 'İncele', liste: GREFT_SEC },
    metin: (p) => GREFT_METIN[p.g],
    ciz: (S, t, p) => {
      const d = S.dar, g = p.g;
      const gx = d ? 10 : 12, gy = 10, gw = d ? 340 : 300, gh = d ? 190 : 265;
      let s = S.kutu(gx, gy, gw, gh, { dolgu: 'paper', renk: 'line' });
      s += S.t(gx + 12, gy + 22, 'Donör akciğer hilusu (şematik)', { c: 'b k', renk: 'muted' });

      // Şematik hiler yapılar
      const bx = gx + (d ? 185 : 155), by = gy + 68;
      // 1. Bronş
      s += S.kutu(gx + 22, by - 14, bx - gx - 22, 26, { dolgu: g === 'anastomoz' || g === 'brons' ? 'accent-soft' : 'clin-soft', renk: g === 'anastomoz' || g === 'brons' ? 'accent' : 'clin', yazi: 'Bronş anastomozu', yc: 'k' });
      // 2. Pulmoner arter
      s += S.kutu(gx + 22, by + 26, bx - gx - 22, 26, { dolgu: g === 'anastomoz' || g === 'kpb' ? 'basic-soft' : 'paper', renk: g === 'anastomoz' || g === 'kpb' ? 'basic' : 'line', yazi: 'Pulmoner arter', yc: 'k' });
      // 3. Sol atriyal manşet (PV)
      s += S.kutu(gx + 22, by + 66, bx - gx - 22, 26, { dolgu: g === 'anastomoz' ? 'ok-soft' : 'paper', renk: g === 'anastomoz' ? 'ok' : 'line', yazi: 'Sol atriyal manşet (PV)', yc: 'k' });
      // Greft parankimi sağda
      s += S.kutu(bx + 10, gy + 40, gw - (bx - gx) - 22, gh - 54, { dolgu: g === 'lenf' ? 'warn-soft' : 'clin-soft', renk: g === 'lenf' ? 'warn' : 'clin', yazi: ['Nakil', 'akciğer'], yc: 'b' });

      // Kesilen üç sistem rozetleri
      if (g === 'noron') {
        s += S.cizgi([[gx + 16, by - 22], [bx + 4, by - 22]], { renk: 'crit', w: 2.5, kesik: true });
        s += S.rozet(bx - 20, by - 22, 'Sinir ✕', { dolgu: 'crit-soft', renk: 'crit' });
      }
      if (g === 'lenf') {
        s += S.cizgi([[gx + 16, by + 105], [bx + 4, by + 105]], { renk: 'warn', w: 2.5, kesik: true });
        s += S.rozet(bx - 20, by + 105, 'Lenf ✕', { dolgu: 'warn-soft', renk: 'warn' });
      }
      if (g === 'brons') {
        s += S.rozet(bx - 10, by - 14, 'Bronşiyal a. ✕', { dolgu: 'crit-soft', renk: 'crit' });
      }

      // Bilgi kutusu
      const kx = d ? 10 : 326, ky = d ? 212 : 10, kw = d ? 340 : 302, kh = d ? 186 : 265;
      if (g === 'anastomoz') {
        s += kutuBlok(S, kx, ky, kw, kh, 'Anastomozlar ve bronkoskopi', [
          '1. Pulmoner arter anastomozu',
          '2. Sol atriyal manşet (pulmoner venler)',
          '3. Bronş anastomozu',
          'Sütür hattı fleksibl bronkoskopiyle görülür',
          'Kalp–akciğer: median sternotomi + KPB'
        ], { dolgu: 'accent-soft', renk: 'accent' });
      } else if (g === 'kpb') {
        s += kutuBlok(S, kx, ky, kw, kh, 'KPB veya ECMO gereksinimi', [
          'PA klempleme sonrası SpO₂ < %88',
          'veya sağ kalp yetmezliği',
          'İnotrop destek: milrinon',
          'Pulmoner vazodilatör: inhale NO',
          'ECMO, KPB’ye giderek tercih edilir'
        ], { dolgu: 'basic-soft', renk: 'basic' });
      } else if (g === 'noron') {
        s += kutuBlok(S, kx, ky, kw, kh, 'Nöral denervasyon sonucu', [
          'Solunum paterni etkilenmez (normal)',
          'Hipoksik pulmoner vazokonstriksiyon normal',
          'Karina altında öksürük refleksi YOK',
          'Bronşiyal hiperreaktivite görülebilir'
        ], { dolgu: 'crit-soft', renk: 'crit' });
      } else if (g === 'lenf') {
        s += kutuBlok(S, kx, ky, kw, kh, 'Lenfatik drenaj kaybı', [
          'Ekstravasküler akciğer suyu artar',
          'Pulmoner ödem riski belirgin yükselir',
          'Sıvı yüklenmesinden mutlaka kaçınılır',
          'Rejeksiyon–enfeksiyon ayrımı: sık',
          'bronkoskopi, transbronşiyal biyopsi, lavaj'
        ], { dolgu: 'warn-soft', renk: 'warn' });
      } else {
        s += kutuBlok(S, kx, ky, kw, kh, 'Bronşiyal dolaşım ve koruma', [
          'Bronşiyal arterler kesilir',
          'Sütür hattında iskemik ayrışma riski',
          'En düşük yeterli tepe inspiratuvar basınç',
          'PaO₂ > 60 mmHg için en düşük FiO₂',
          'Frenik, vagus, sol RLN hasarına dikkat'
        ], { dolgu: 'crit-soft', renk: 'crit' });
      }
      return s;
    }
  });

  /* ---------- 3) Özofagus cerrahisi: preoperatif risk profili ---------- */
  const OZ_SEC = [
    { d: 'tumor', ad: 'Tümör / CA' },
    { d: 'reflu', ad: 'GÖRH / Barrett' },
    { d: 'motilite', ad: 'Akalazya / Skleroz' },
    { d: 'buji', ad: 'ÇLT ve buji' }
  ];
  const OZ_METIN = {
    tumor: 'Özofagus tümörlerinin çoğunu skuamöz hücreli karsinom oluşturur; çoğu distaldedir. Anemi ve kilo kaybının yanında sigara ve alkol öyküsü nedeniyle KOAH, KAH ve karaciğer disfonksiyonu aranmalıdır. [[K7 s. 1064–1065]]',
    reflu: 'Dirençli özofajit, darlık, tekrarlayan aspirasyon veya Barrett özofagusu cerrahi endikasyondur (Nissen, Belsey, Hill, Collis–Nissen). Preoperatif antireflü proflaksisi ve hızlı seri indüksiyon uygulanır. [[K7 s. 1065]]',
    motilite: 'Akalazya genellikle izoledir; sistemik sklerozda (skleroderma) böbrek, kalp ve akciğer tutulumu ile Raynaud fenomeni değerlendirilir. Krikofaringeal disfonksiyon sıklıkla Zenker divertikülü yapar. [[K7 s. 1065]]',
    buji: 'Torakoskopi veya torakotomi içeren girişimlerde çift lümenli tüp kullanılır; cerrahın isteğiyle özofagusa geniş çaplı buji ilerletilirken faringeal veya özofageal yaralanmadan kaçınılmalıdır. [[K7 s. 1065–1066]]'
  };

  VIZ.kl06d_ozofagus_risk = (el) => SEKIL.sahne(el, {
    baslik: 'Özofagus hastalığına göre preoperatif risk ve anestezi hazırlığı',
    vb: [640, 275],
    vbDar: [360, 390],
    secenek: { id: 'o', ad: 'Hasta grubu', liste: OZ_SEC },
    metin: (p) => OZ_METIN[p.o],
    ciz: (S, t, p) => {
      const d = S.dar, o = p.o;
      const x = 10, w = d ? 340 : 302;
      if (o === 'tumor') {
        return kutuBlok(S, x, 14, w, d ? 172 : 246, 'Özofagus tümörleri', [
          'En sık: skuamöz hücreli karsinom',
          'Daha az: adenokarsinom · Nadir: leiomiyom',
          'Çoğu distal özofagusta yerleşir',
          'Klinik: disfaji, anemi, kilo kaybı',
          'Tedavi palyatif veya küratif olabilir'
        ], { dolgu: 'clin-soft', renk: 'clin' }) +
        kutuBlok(S, d ? 10 : 326, d ? 198 : 14, w, d ? 176 : 246, 'Sigara ve alkol taraması', [
          'Kronik obstrüktif akciğer hastalığı (KOAH)',
          'Koroner arter hastalığı (KAH)',
          'Karaciğer disfonksiyonu',
          'Kronik aspirasyon → pulmoner fibrozis',
          'Yatarken öksürük ve hışıltıya dikkat'
        ], { dolgu: 'warn-soft', renk: 'warn' });
      }
      if (o === 'reflu') {
        return kutuBlok(S, x, 14, w, d ? 172 : 246, 'Reflü cerrahisi endikasyonları', [
          'Medikal tedaviye dirençli özofajit',
          'Özofageal darlık veya tekrarlayan aspirasyon',
          'Barrett özofagusu (kolumnar epitel)',
          'Ameliyatlar: Nissen, Belsey, Hill,',
          'Collis–Nissen (sıklıkla laparoskopik)'
        ], { dolgu: 'basic-soft', renk: 'basic' }) +
        kutuBlok(S, d ? 10 : 326, d ? 198 : 14, w, d ? 176 : 246, 'Aspirasyondan korunma', [
          'Metoklopramid düşünülebilir',
          'H₂-reseptör blokeri veya PPI',
          'Sodyum sitrat (berrak antasit)',
          'Hızlı seri indüksiyon (RSI) zorunlu',
          'Yakınmalar düz yatınca artar'
        ], { dolgu: 'crit-soft', renk: 'crit' });
      }
      if (o === 'motilite') {
        return kutuBlok(S, x, 14, w, d ? 172 : 246, 'Motilite ve divertikül', [
          'Akalazya: genellikle izole bulgu',
          'Servikal veya distal özofagomiyotomi',
          'Krikofaringeal disfonksiyon:',
          'nörojenik / miyojenik nedenler',
          'Sıklıkla Zenker divertikülü ile sonuçlanır'
        ], { dolgu: 'clin-soft', renk: 'clin' }) +
        kutuBlok(S, d ? 10 : 326, d ? 198 : 14, w, d ? 176 : 246, 'Sistemik skleroz (skleroderma)', [
          'Yaygın kollajen–vasküler hastalık',
          'Böbrek tutulumu değerlendirilmeli',
          'Kalp tutulumu değerlendirilmeli',
          'Akciğer tutulumu değerlendirilmeli',
          'Raynaud fenomeni sık eşlik eder'
        ], { dolgu: 'warn-soft', renk: 'warn' });
      }
      return kutuBlok(S, x, 14, w, d ? 172 : 246, 'Hava yolu ve izolasyon', [
        'Torakoskopi veya torakotomide',
        'Çift lümenli endotrakeal tüp (ÇLT)',
        'Basit endoskopi / dilatasyon / stent',
        'girişimlerinde ortak risk: aspirasyon',
        'Yatarken regürjitasyon sorgulanmalı'
      ], { dolgu: 'basic-soft', renk: 'basic' }) +
      kutuBlok(S, d ? 10 : 326, d ? 198 : 14, w, d ? 176 : 246, 'Özofageal buji uyarısı', [
        'Cerrahi gereği anestezistten',
        'geniş çaplı buji ilerletmesi istenebilir',
        'Faringeal yaralanma riski vardır',
        'Özofageal yaralanma riski vardır',
        'İlerletirken büyük dikkat gerekir'
      ], { dolgu: 'crit-soft', renk: 'crit' });
    }
  });

  /* ---------- 4) Özofajektomi yaklaşımları ve kolonik interpozisyon ---------- */
  const OZJ_AD = ['1. Yaklaşımlar', '2. Künt diseksiyon', '3. Kolonik greft', '4. Sıvı ve postop'];
  const OZJ_METIN = [
    'Transhiyatal yaklaşımda üst karın ve sol boyun kesisi, torasik yaklaşımda ise posterolateral torakotomi, karın ve sol boyun kesisi yapılır; bazı bölümlerde laparoskopi/VATS kullanılır ve doğrudan arter izlemi endikedir. [[K7 s. 1064–1066]]',
    'Transhiyatal özofajektomide substernal ve diyafragmatik ekartörler kalp işlevini bozabilir; kör künt diseksiyon sırasında cerrahın eli kardiyak doluşu engelleyerek derin hipotansiyon ve belirgin vagal uyarı yapabilir. [[K7 s. 1066]]',
    'Kolonik interpozisyonda pediküllü kolon grefti posterior mediastinumdan boyuna çekilir; greft canlılığı için yeterli kan basıncı, kalp debisi ve hemoglobin korunmalıdır, ilerleyici metabolik asidoz iskemi habercisidir. [[K7 s. 1065–1066]]',
    'Hem aşırı hem yetersiz sıvı sonucu olumsuz etkiler; atım hacmi değişkenliği gibi ölçümlerle hedefe yönelik sıvı tedavisi yararlıdır. Postoperatif dönemde akciğer koruyucu ventilasyon ve multimodal analjezi uygulanır. [[K7 s. 1066]]'
  ];

  VIZ.kl06d_ozofajektomi = (el) => SEKIL.adim(el, {
    baslik: 'Özofajektomi yaklaşımları, hemodinamik tuzaklar ve kolonik interpozisyon',
    vb: [640, 285],
    vbDar: [360, 410],
    oto: false,
    ortak: (S, ak) => {
      let s = '';
      const w = S.dar ? 164 : 144;
      OZJ_AD.forEach((ad, k) => {
        const on = k === ak;
        const x = S.dar ? 10 + (k % 2) * 176 : 10 + k * 158;
        const y = S.dar ? 8 + Math.floor(k / 2) * 46 : 10;
        s += S.kutu(x, y, w, 36, { yazi: ad, dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2.4 : 1.5 });
        if (!S.dar && k < 3) s += S.ok([[x + w + 2, y + 18], [x + 12 + w, y + 18]], { renk: 'muted' });
      });
      return s;
    },
    adimlar: OZJ_AD.map((ad, i) => ({
      ad,
      metin: OZJ_METIN[i],
      ciz: (S) => {
        const W = S.w, y0 = S.dar ? 112 : 68, x = 10, w = W - 20, cw = S.dar ? w : (w - 14) / 2;
        if (i === 0) {
          return S.dar
            ? kutuBlok(S, x, y0, w, 126, 'Transhiyatal (künt)', ['1. Üst abdominal insizyon', '2. Sol servikal insizyon', 'Doğrudan arter basıncı izlemi endike'], { dolgu: 'basic-soft', renk: 'basic' }) +
              kutuBlok(S, x, y0 + 138, w, 126, 'Torasik / Minimal invaziv', ['Posterolateral torakotomi + karın + sol boyun', 'Laparoskopi + VATS kombinasyonu', 'Rekonstrüksiyon: mide çekme / kolon'], { dolgu: 'clin-soft', renk: 'clin' })
            : kutuBlok(S, x, y0, cw, 196, 'Transhiyatal (künt)', ['1. Üst abdominal insizyon', '2. Sol servikal insizyon', 'Doğrudan arter basıncı izlemi endikedir'], { dolgu: 'basic-soft', renk: 'basic' }) +
              kutuBlok(S, x + cw + 14, y0, cw, 196, 'Torasik / Minimal invaziv', ['Posterolateral torakotomi + karın + sol boyun', 'Laparoskopi ve VATS kombinasyonu', 'Mide toraksa çekilir veya kolon grefti'], { dolgu: 'clin-soft', renk: 'clin' });
        }
        if (i === 1) {
          return S.dar
            ? kutuBlok(S, x, y0, w, 126, 'Mekanik kardiyak bası', ['Substernal / diyafragmatik ekartörler', 'Kör künt diseksiyonda cerrahın eli', 'Kardiyak doluş engellenir → derin hipotansiyon'], { dolgu: 'crit-soft', renk: 'crit' }) +
              kutuBlok(S, x, y0 + 138, w, 126, 'Otonom refleks ve yönetim', ['Belirgin vagal uyarı oluşabilir', 'Bası geçicidir', 'Arter hattından anlık basınç takibi'], { dolgu: 'warn-soft', renk: 'warn' })
            : kutuBlok(S, x, y0, cw, 196, 'Mekanik kardiyak bası', ['Substernal ve diyafragmatik ekartörler', 'Posterior mediastinumda kör künt diseksiyon', 'Cerrahın eli kardiyak doluşu engeller', '→ Geçici ama derin hipotansiyon'], { dolgu: 'crit-soft', renk: 'crit' }) +
              kutuBlok(S, x + cw + 14, y0, cw, 196, 'Otonom refleks ve monitörizasyon', ['Diseksiyon belirgin vagal uyarı oluşturabilir', 'Cerrahın eli bası yaptıkça geçicidir', 'İnvaziv arter basıncıyla anlık tanı'], { dolgu: 'warn-soft', renk: 'warn' });
        }
        if (i === 2) {
          return S.dar
            ? kutuBlok(S, x, y0, w, 126, 'Greft canlılığı koşulları', ['Uzun işlem: pediküllü kolon posterior mediastende', 'Yeterli kan basıncı ve kalp debisi', 'Yeterli hemoglobin konsantrasyonu'], { dolgu: 'ok-soft', renk: 'ok' }) +
              kutuBlok(S, x, y0 + 138, w, 126, 'İskemi alarmı', ['İlerleyici metabolik asidoz', 'Kolonik greft iskemisinin habercisidir', 'Kan gazı seri olarak izlenmelidir'], { dolgu: 'crit-soft', renk: 'crit' })
            : kutuBlok(S, x, y0, cw, 196, 'Greft canlılığı koşulları', ['Pediküllü kolon posterior mediastinumdan boyuna', 'Uzun süreli cerrahi işlem', 'Yeterli kan basıncı korunmalı', 'Kalp debisi ve hemoglobin sürdürülmeli'], { dolgu: 'ok-soft', renk: 'ok' }) +
              kutuBlok(S, x + cw + 14, y0, cw, 196, 'İskemi alarmı: metabolik asidoz', ['İlerleyici metabolik asidoz', 'Greft iskemisinin erken habercisi olabilir', 'Perfüzyon ve Hb hemen optimize edilir'], { dolgu: 'crit-soft', renk: 'crit' });
        }
        return S.dar
          ? kutuBlok(S, x, y0, w, 126, 'Hedefe yönelik sıvı tedavisi', ['Hem fazla hem yetersiz sıvı zararlıdır', 'Atım hacmi değişkenliği (SVV) gibi ölçütler', 'Hedefe yönelik tedavi yararlı olabilir'], { dolgu: 'basic-soft', renk: 'basic' }) +
            kutuBlok(S, x, y0 + 138, w, 126, 'Postoperatif dönem', ['Akciğer koruyucu ventilasyon', 'Multimodal perioperatif analjezi'], { dolgu: 'ok-soft', renk: 'ok' })
          : kutuBlok(S, x, y0, cw, 196, 'Hedefe yönelik sıvı tedavisi', ['Hem fazla hem yetersiz sıvı sonucu bozar', 'Atım hacmi değişkenliği ile yönlendirme', 'Hedefe yönelik tedavi yararlı olabilir'], { dolgu: 'basic-soft', renk: 'basic' }) +
            kutuBlok(S, x + cw + 14, y0, cw, 196, 'Postoperatif dönem', ['Akciğer koruyucu ventilasyon sürdürülür', 'Multimodal perioperatif analjezi uygulanır'], { dolgu: 'ok-soft', renk: 'ok' });
      }
    }))
  });

  /* ---------- 5) Mediastinal kitle anatomisi (SEKIL.cizim + GPT Image) ---------- */
  const nokta = (x, y, ad, metin) => ({ x, y, ad, metin });
  VIZ.kl06d_mediasten_anatomi = (el) => SEKIL.cizim(el, {
    baslik: 'Ön mediastinal kitle ve bası altındaki yapılar',
    giris: 'Şematik çizim. Kitlenin sıkıştırdığı yapıları ve indüksiyon risklerini görmek için numaralı noktalara dokunun. [[K7 s. 1066–1067]]',
    gorunumler: [{
      ad: 'Ön kesit',
      resim: 'img/klinik/06d-mediasten-kitle.webp',
      en: 1024,
      boy: 1024,
      noktalar: [
        nokta(454, 372, 'Ön mediastinal kitle', 'En sık lenfomalar sorumludur; primer pulmoner veya mediastinal neoplaziler de yol açabilir. Belirgin basıda doku tanısından önce ampirik steroid, RT veya KT düşünülebilir. [[K7 s. 1067–1068]]'),
        nokta(404, 425, 'Vena kava süperior', 'Kaval bası baş, boyun ve kollarda venöz dolgunluk ve ödem (SVK sendromu) oluşturur; üst ekstremite venöz drenajı güvensizleştiğinden alt ekstremiteye geniş IV yol açılır. [[K7 s. 1067–1068]]'),
        nokta(508, 398, 'Distal trakea ve karina', 'Tıkanma noktası tipik olarak trakeal tüp ucunun distalindedir; proksimal bası dispne, distal bası balgamsız öksürük yapar ve spontan solunumun kaybı tam obstrüksiyonu tetikleyebilir. [[K7 s. 1066–1067]]'),
        nokta(568, 452, 'Ana bronşlar', 'Asemptomatik bası bile indüksiyon sonrası ağır obstrüksiyona ilerleyebilir; toraks BT, akım–hacim halkaları ve fleksibl bronkoskopi basının yerini ve şiddetini belirler. [[K7 s. 1067–1068]]'),
        nokta(642, 395, 'Aort arkusu ve büyük damarlar', 'Mediastinal kitle büyük damarlarla komşudur; üst vücut venöz basısı ile pozitif basınçlı ventilasyon birlikte derin kardiyovasküler kollapsı tetikleyebilir. [[K7 s. 1067, 1069]]'),
        nokta(565, 558, 'Pulmoner arter çıkışı ve sağ kalp', 'Kalbin doğrudan mekanik kompresyonu ve üst vücut venöz dönüşünün engellenmesi kalp debisini belirgin biçimde düşürür. [[K7 s. 1067]]'),
        nokta(545, 705, 'Kalp ve perikard boşluğu', 'Malignitelerde perikard invazyonu ve sıvı birikimi kalp debisini daha da azaltır; ekokardiyogram kalp işlevini ve perikard sıvısını değerlendirmede yararlıdır. [[K7 s. 1067]]')
      ]
    }]
  });

  /* ---------- 6) Mediastinal kitlede 6 adımlı genel anestezi yönetimi ---------- */
  const MK_AD = ['1. Premedikasyon', '2. Monitör / IV', '3. Hava yolu', '4. İndüksiyon', '5. İdame', '6. Ekstübasyon'];
  const MK_METIN = [
    'Premedikasyon verilecekse yalnızca bir antikolinerjik uygulanır; yatmak basıyı artırdığından hasta ek oksijenle yarı dik pozisyonda ameliyathaneye taşınır. [[K7 s. 1068]]',
    'Standart monitörlere ek arter kateteri yararlıdır ancak küçük çocukta indüksiyon sonrası takılır; üst vücut drenajı güvensiz olduğundan alt ekstremiteye en az bir geniş IV kateter konur. [[K7 s. 1068]]',
    'İşbirliği yapan hastada preoksijenasyon sonrası spiralli tüple uyanık entübasyon en güvenli seçenek olabilir; öksürme/ıkınma tam tıkanmayı tetikleyebilir, spiralli tüpü basının ötesine geçirmek bunu aşar. [[K7 s. 1068]]',
    'Spontan ventilasyon ve hemodinami korunarak NMB öncesi ventile edilebilirlik doğrulanır; %100 O₂ ile IV ketamin, sevofluran veya küçük artan propofol/etomidat verilir, indüksiyon öncesi sıvı yüklenir. [[K7 s. 1069]]',
    'İdame tekniği hastanın hemodinamik durumuna uyarlanır; entübasyondan sonra nöromüsküler blokaj öksürme ve ıkınmayı önlemek için kullanılır. [[K7 s. 1069]]',
    'İşlem sonunda hasta, fleksibl bronkoskopiyle veya kaf indirildiğinde tüp çevresinde hava kaçağı görülerek obstrüksiyonun düzeldiği doğrulanana dek entübe bırakılır. [[K7 s. 1069]]'
  ];

  VIZ.kl06d_mediasten_yonetim = (el) => SEKIL.adim(el, {
    baslik: 'Hava yolu obstrüksiyonu ve SVK sendromunda 6 adımlı genel anestezi',
    vb: [640, 285],
    vbDar: [360, 420],
    oto: false,
    ortak: (S, ak) => {
      let s = '';
      const w = S.dar ? 106 : 95;
      MK_AD.forEach((ad, k) => {
        const on = k === ak;
        const x = S.dar ? 10 + (k % 3) * 114 : 10 + k * 105;
        const y = S.dar ? 8 + Math.floor(k / 3) * 44 : 10;
        s += S.kutu(x, y, w, 34, { yazi: ad, yc: 'k', dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2.4 : 1.5 });
      });
      return s;
    },
    adimlar: MK_AD.map((ad, i) => ({
      ad,
      metin: MK_METIN[i],
      ciz: (S) => {
        const W = S.w, y0 = S.dar ? 108 : 64, x = 10, w = W - 20, cw = S.dar ? w : (w - 14) / 2;
        const ic = [
          [
            ['Güvenli yaklaşım', ['Yalnız bir antikolinerjik (gerekirse)', 'Yarı dik pozisyonda transport', 'Sürekli ek oksijen desteği'], 'ok'],
            ['Kaçınılacak hata', ['Sedatif premedikasyon verme', 'Hastayı sırtüstü düz yatırma', 'Yatış obstrüksiyonu kötüleştirir'], 'crit']
          ],
          [
            ['Damar yolu ve arter', ['Alt ekstremitede ≥ 1 geniş IV kateter', 'Küçük çocukta arter hattı indüksiyon sonrası', 'Standart monitörler hazır'], 'basic'],
            ['Neden alt ekstremite?', ['SVK basısı üst drenajı bozar', 'Üst vücut venöz drenajı güvenilmez', 'Hızlı sıvı/ilaç alt yoldan güvenlidir'], 'warn']
          ],
          [
            ['Uyanık / bronkoskopik yol', ['Uyumlu hastada uyanık + spiralli tüp', 'Fleksibl bronkoskop ile bası yeri görülür', 'Spiralli tüp basının ötesine geçirilir', 'Uyumsuz hastada: sevofluran indüksiyonu'], 'ok'],
            ['Kritik tuzak: öksürük', ['Öksürme/ıkınma plevral basıncı artırır', 'İntratorasik trakeal bası derinleşir', '→ Tam hava yolu tıkanması tetiklenir'], 'crit']
          ],
          [
            ['3 güvenli indüksiyon seçeneği', ['1. IV ketamin (düşük debide stabil)', '2. Volatil ajanla (sevofluran) indüksiyon', '3. Küçük artan propofol / etomidat', '+ %100 O₂ ve ön sıvı yüklemesi'], 'ok'],
            ['NMB ve PBV uyarısı', ['NMB öncesi ventile edilebilirliği doğrula', 'Spontan solunumu koru', 'PBV kaval basıda derin hipotansiyon yapar'], 'crit']
          ],
          [
            ['İntraoperatif idame', ['Ajan seçimi hemodinamiye uyarlanır', 'Entübasyon sonrası NMB eklenir', 'Amaç: öksürme ve ıkınmayı önlemek'], 'clin'],
            ['Ek destek', ['İndüksiyon öncesi sıvı yüklemesi', 'ventrikül doluşunu kısmen destekler'], 'basic']
          ],
          [
            ['Ekstübasyon ölçütleri', ['Düzelme kanıtlanana dek entübe bırak', '1. Fleksibl bronkoskopiyle açıklık', '2. Kaf indirilince tüp çevresi hava kaçağı'], 'ok'],
            ['Erken ekstübasyon riski', ['Obstrüksiyon düzelmeden ekstübe etme', 'Düzelme kanıtı: bronkoskopi / kaçak'], 'crit']
          ]
        ][i];
        return S.dar
          ? kutuBlok(S, x, y0, w, 140, ic[0][0], ic[0][1], { dolgu: `${ic[0][2]}-soft`, renk: ic[0][2] }) +
            kutuBlok(S, x, y0 + 152, w, 140, ic[1][0], ic[1][1], { dolgu: `${ic[1][2]}-soft`, renk: ic[1][2] })
          : kutuBlok(S, x, y0, cw, 200, ic[0][0], ic[0][1], { dolgu: `${ic[0][2]}-soft`, renk: ic[0][2] }) +
            kutuBlok(S, x + cw + 14, y0, cw, 200, ic[1][0], ic[1][1], { dolgu: `${ic[1][2]}-soft`, renk: ic[1][2] });
      }
    }))
  });
})();
