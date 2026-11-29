(function () {
  'use strict';
  const VIZ = window.VIZ;

  function kutuBlok(S, x, y, w, baslik, satirlar, o = {}) {
    const h = 38 + 18 * satirlar.length;
    let s = S.kutu(x, y, w, h, { dolgu: o.dolgu || 'clin-soft', renk: o.renk || 'clin' });
    s += S.t(x + 12, y + 21, baslik, { c: 'b', renk: o.baslikRenk });
    satirlar.forEach((l, j) => { s += S.t(x + 12, y + 43 + 18 * j, l, { c: 'k' }); });
    return { s, h };
  }

  /* ---------- 1) Baş-boyun kanseri: hava yolu & damar erişimi ---------- */
  const HY_METIN = {
    uyanik: 'Hava yolu sorunu şüphesinde IV indüksiyondan kaçınılır; iş birliği yapan hastada uyanık direkt veya fiberoptik laringoskopi seçilir ve acil trakeostomi ekibi hazır tutulur. [[K7 s. 1478]]',
    inhal: 'İş birliği yapmayan hastada spontan ventilasyonu koruyan inhalasyon indüksiyonunu takiben direkt veya fiberoptik entübasyon tercih edilebilir; acil trakeostomi hazırlığı yine zorunludur. [[K7 s. 1478]]',
    trakeo: 'Birçok baş-boyun kanseri ameliyatı geçici veya kalıcı trakeostomiyle sonlandığından, indüksiyondan önce lokal anestezi altında elektif trakeostomi sıklıkla temkinli bir seçenektir. [[K7 s. 1478]]',
    flep: 'En az iki geniş IV yol, arter kanülü, sıcaklık ölçerli idrar sondası ve üflemeli ısıtıcı konur; radyal önkol flebi alınacak kola arter/IV takılmaz, santral yol cerraha danışılır. [[K7 s. 1478–1479]]'
  };
  VIZ.kl16b_havayolu = (el) => SEKIL.sahne(el, {
    baslik: 'Hava yolu ve damar erişimi karar akışı',
    vb: [640, 280],
    vbDar: [380, 400],
    secenek: {
      id: 'sen',
      ad: 'Senaryo',
      liste: [
        { d: 'uyanik', ad: 'İş birliği + zor hava yolu' },
        { d: 'inhal', ad: 'İş birliği yok' },
        { d: 'trakeo', ad: 'Elektif trakeostomi' },
        { d: 'flep', ad: 'Serbest flep & erişim' }
      ]
    },
    ciz: (S, t, p) => {
      const dar = S.dar, W = S.w;
      if (p.sen === 'flep') {
        if (dar) {
          const b1 = kutuBlok(S, 12, 14, W - 24, 'Radyal önkol flebi & damar yolu', [
            'Verici kola arter / IV kateter KONMAZ',
            'En az 2 geniş lümenli IV + arter kanülü',
            'Santral yol (IJ/SC): önce cerraha danış'
          ], { dolgu: 'warn-soft', renk: 'warn' });
          const b2 = kutuBlok(S, 12, 14 + b1.h + 14, W - 24, 'Örtme öncesi kontrol & ısı koruması', [
            'Alternatif santral: antekübital / femoral ven',
            'Kollar yanda sabitlenir → örtmeden önce test et',
            'Üflemeli sıcak hava battaniyesi + ısı ölçerli sonda'
          ], { dolgu: 'clin-soft', renk: 'clin' });
          return b1.s + b2.s + S.rozet(W / 2, 14 + b1.h + b2.h + 44, 'Hipotermi → vazokonstriksiyon → flep iskemisi', { dolgu: 'crit-soft', renk: 'crit' });
        }
        const cw = (W - 36) / 2;
        const b1 = kutuBlok(S, 12, 20, cw, 'Damar erişimi & flep kısıtlaması', [
          'En az 2 geniş IV yol + arter kanülü',
          'Radyal önkol flebi verici koluna takma',
          'Santral yol (IJ/SC): cerrahla planla',
          'Alternatifler: antekübital / femoral ven'
        ], { dolgu: 'warn-soft', renk: 'warn' });
        const b2 = kutuBlok(S, 24 + cw, 20, cw, 'Örtme öncesi & normotermi', [
          'Kollar yanlara sabitlenir',
          'Steril örtü öncesi tüm hatları kontrol et',
          'Sıcaklık ölçer özellikli idrar sondası',
          'Üflemeli sıcak hava battaniyesi şart'
        ], { dolgu: 'clin-soft', renk: 'clin' });
        return b1.s + b2.s + S.rozet(W / 2, 215, 'Hipotermi + vazokonstriksiyon serbest flep perfüzyonunu bozar', { dolgu: 'crit-soft', renk: 'crit' });
      }
      const adlar = {
        uyanik: ['İş birliği yapan hastada zor hava yolu', 'IV indüksiyondan kaçın · ERAS: beslenme + 24 sa CHO-protein', 'Uyanık direkt veya fiberoptik laringoskopi', 'Acil trakeostomi ekipmanı ve ekibi hazır'],
        inhal: ['İş birliği yapmayan hastada zor hava yolu', 'IV indüksiyondan kaçın · kooperasyon kurulamıyor', 'Spontan solunum korunarak inhalasyon indüksiyonu', 'Ardından direkt veya fiberoptik entübasyon + acil set'],
        trakeo: ['Zor hava yolu / planlı trakeostomi', 'Çoğu vaka zaten geçici/kalıcı trakeostomiyle sonlanır', 'İndüksiyon öncesi lokal anestezi altında trakeostomi', 'Genel anestezi öncesi hava yolu güvene alınır']
      };
      const [bas, s1, s2, s3] = adlar[p.sen];
      if (dar) {
        const a = kutuBlok(S, 14, 14, W - 28, bas, [s1], { dolgu: 'basic-soft', renk: 'basic' });
        const b = kutuBlok(S, 14, 14 + a.h + 26, W - 28, 'Seçilen hava yolu yöntemi', [s2], { dolgu: 'accent-soft', renk: 'accent' });
        const c = kutuBlok(S, 14, 14 + a.h + b.h + 52, W - 28, 'Güvenlik koşulu', [s3], { dolgu: 'crit-soft', renk: 'crit' });
        return a.s + S.ok([[W / 2, 14 + a.h + 2], [W / 2, 14 + a.h + 24]], { renk: 'muted' }) + b.s + S.ok([[W / 2, 14 + a.h + b.h + 28], [W / 2, 14 + a.h + b.h + 50]], { renk: 'muted' }) + c.s;
      }
      const a = kutuBlok(S, 24, 20, W - 48, bas, [s1], { dolgu: 'basic-soft', renk: 'basic' });
      const b = kutuBlok(S, 24, 108, 286, 'Hava yolu stratejisi', [s2], { dolgu: 'accent-soft', renk: 'accent' });
      const c = kutuBlok(S, 330, 108, 286, 'Acil hazırlık & güvence', [s3], { dolgu: 'crit-soft', renk: 'crit' });
      return a.s + S.ok([[167, 70], [167, 105]], { renk: 'accent' }) + S.ok([[473, 70], [473, 105]], { renk: 'crit' }) + b.s + c.s + S.rozet(W / 2, 224, 'Hava yolu sorunu şüphesinde IV indüksiyondan kaçınılabilir', { dolgu: 'warn-soft', renk: 'warn' });
    },
    metin: (p) => HY_METIN[p.sen]
  });

  /* ---------- 2) Vagus, NIM tüpü, trakeostomi ve flep ---------- */
  VIZ.kl16b_nim = (el) => SEKIL.adim(el, {
    baslik: 'Vagus dalları, NIM tüpü, trakeostomi ve flep yönetimi',
    vb: [640, 310],
    vbDar: [380, 430],
    oto: false,
    adimlar: [
      {
        ad: 'Vagus dalları',
        metin: 'Vagus; farengeal pleksus, superior laringeal (internal duyu + eksternal krikotiroid) ve tiroit arkasından geçen rekürren laringeal siniri verir. [[K7 s. 1480–1481]]',
        ciz: (S) => {
          const dar = S.dar, W = S.w;
          if (dar) {
            return [
              S.kutu(14, 14, W - 28, 44, { yazi: ['Medulla → Vagal gangliyonlar → Farengeal pleksus'], dolgu: 'basic-soft', renk: 'basic' }),
              S.ok([[W / 2, 58], [W / 2, 78]], { renk: 'basic' }),
              kutuBlok(S, 14, 80, W - 28, 'Superior laringeal sinir', [
                'İnternal: vokal kord üstü mukoza duyusu',
                'Eksternal: inf. konstriktör + krikotiroid (ses perdesi ↑)',
                'Hasar: ses kısıklığı ve ses şiddeti ↓'
              ], { dolgu: 'warn-soft', renk: 'warn' }).s,
              S.ok([[W / 2, 168], [W / 2, 188]], { renk: 'basic' }),
              kutuBlok(S, 14, 190, W - 28, 'Rekürren laringeal sinir (tiroit arkası)', [
                'Krikotiroid dışı tüm larenks kasları',
                'Tek taraflı: ses kısıklığı · Bilateral: afoni + solunum sıkıntısı'
              ], { dolgu: 'crit-soft', renk: 'crit' }).s,
              S.kutu(14, 290, W - 28, 42, { yazi: ['Distal vagus → Torasik ve abdominal organlar'], dolgu: 'paper', renk: 'line' })
            ].join('');
          }
          return [
            S.kutu(20, 16, 155, 58, { yazi: ['Medulla &', 'Vagal gangliyon'], dolgu: 'basic-soft', renk: 'basic' }),
            S.ok([[175, 45], [210, 45]], { renk: 'basic' }),
            S.kutu(212, 16, 170, 58, { yazi: ['Farengeal pleksus', '(ilk büyük dal)'], dolgu: 'paper', renk: 'line' }),
            S.cizgi([[100, 74], [100, 260]], { renk: 'basic', w: 4 }),
            S.ok([[100, 128], [195, 128]], { renk: 'warn' }),
            kutuBlok(S, 198, 92, 422, 'Superior laringeal sinir (ön boyun / tiroit cerrahisi)', [
              'İnternal dal: kord üstü larenks mukozası duyusu',
              'Eksternal dal: krikotiroid kas (vokal kıvrım germe → ses perdesi ↑)',
              'Hasar: ses kısıklığı ve ses şiddetinde azalma'
            ], { dolgu: 'warn-soft', renk: 'warn' }).s,
            S.ok([[100, 224], [195, 224]], { renk: 'crit' }),
            kutuBlok(S, 198, 188, 422, 'Rekürren laringeal sinir (tiroit bezinin hemen arkası)', [
              'Krikotiroid dışındaki tüm larenks kasları (fonasyon & glottis)',
              'Tek taraflı: ses değişikliği / kısıklık · Bilateral: afoni + solunum sıkıntısı'
            ], { dolgu: 'crit-soft', renk: 'crit' }).s,
            S.t(22, 284, 'Distal vagus (X): torasik ve abdominal iç organlara otonom motor ve duyu lifleri', { c: 'k m' })
          ].join('');
        }
      },
      {
        ad: 'NIM EMG tüpü',
        metin: 'Medtronic Xomed NIM tüpünde elektrot bandı vokal kord düzeyine konur, nondepolarizan kas gevşeticiler kontrendikedir ve lokal anestezikli kayganlaştırıcı kullanılmaz. [[K7 s. 1481–1482]]',
        ciz: (S) => {
          const dar = S.dar, W = S.w;
          if (dar) {
            return [
              kutuBlok(S, 14, 14, W - 28, 'NIM tüpü yerleştirme kuralları', [
                'Biraz daha büyük boy ETT (iyi mukozal temas)',
                'Elektrot bandı vokal kord düzeyinde + orta hatta sabitle',
                'Kayganlaştırıcıda lokal anestezik OLMAMALI'
              ], { dolgu: 'accent-soft', renk: 'accent' }).s,
              kutuBlok(S, 14, 124, W - 28, 'Kas gevşetici & NIM-Response 3.0', [
                'İndüksiyon: süksinilkolin veya gevşeticisiz propofol',
                'Nondepolarizan NMB KONTRENDİKE (EMG’yi engeller)',
                'Spinal aksesuar & fasiyal sinir için de NMB atlanabilir'
              ], { dolgu: 'crit-soft', renk: 'crit' }).s
            ].join('');
          }
          return [
            S.kutu(26, 26, 230, 240, { dolgu: 'paper', renk: 'line' }),
            S.t(141, 48, 'Vokal kord & NIM tüp şeması', { a: 'middle', c: 'b' }),
            S.cizgi([[124, 68], [124, 244]], { renk: 'basic', w: 3 }),
            S.cizgi([[158, 68], [158, 244]], { renk: 'basic', w: 3 }),
            S.kutu(120, 124, 42, 34, { dolgu: 'accent-soft', renk: 'accent' }),
            S.cizgi([[70, 141], [120, 134]], { renk: 'warn', w: 3 }),
            S.cizgi([[212, 141], [162, 134]], { renk: 'warn', w: 3 }),
            S.t(141, 145, 'EMG', { a: 'middle', c: 'b k', renk: 'accent' }),
            S.t(141, 180, 'Vokal kord teması', { a: 'middle', c: 'k', renk: 'warn' }),
            S.t(141, 214, 'Orta hatta sabitle', { a: 'middle', c: 'k m' }),
            kutuBlok(S, 278, 26, 342, 'Yerleştirme ve farmakoloji', [
              'Biraz daha büyük çaplı ETT kullan',
              'Kayganlaştırıcı lokal anestezik içermemeli',
              'Süksinilkolin veya gevşeticisiz propofol',
              'Nondepolarizan NMB KONTRENDİKE'
            ], { dolgu: 'crit-soft', renk: 'crit' }).s,
            kutuBlok(S, 278, 160, 342, 'Doğrudan sinir stimülasyonu', [
              'Boyun diseksiyonu / tiroidektomi / parotidektomi',
              'Spinal aksesuar ve fasiyal sinir koruması',
              'Sürekli EMG izlemi: NIM-Response 3.0'
            ], { dolgu: 'clin-soft', renk: 'clin' }).s
          ].join('');
        }
      },
      {
        ad: 'Trakeostomi',
        metin: 'Trakea girişinde koter varsa FiO₂ ≤%30 yapılır, kaf indirilip ETT geri çekilir, yeni trakeostomi kapnografi ve oskültasyonla doğrulandıktan sonra eski tüp çıkarılır. [[K7 s. 1482]]',
        ciz: (S) => {
          const dar = S.dar, W = S.w;
          const b = [
            ['1. Giriş öncesi', ['ETT + hipofarenksi aspire et', 'Koter varsa FiO₂ ≤%30', '(en iyisi koterle girmemek)']],
            ['2. Kesi anı', ['ETT kafını indir (bistüri riski)', 'Ucu insizyon sefaladına çek', 'Büyük kaçak: ventilasyon zor']],
            ['3. Geçiş & onay', ['Steril kaflı trakeostomi tak', 'Kapnografi + bilateral dinle', 'Sonra eski ETT’yi çıkar']],
            ['4. Yüksek PIP uyarısı', ['Yanlış konumlu tüp', 'Bronkospazm · sekresyon/debris', 'Nadiren pnömotoraks']]
          ];
          if (dar) {
            let y = 12, s = '';
            b.forEach(([t1, l1], k) => {
              const res = kutuBlok(S, 14, y, W - 28, t1, l1, { dolgu: k === 3 ? 'crit-soft' : k === 2 ? 'ok-soft' : 'clin-soft', renk: k === 3 ? 'crit' : k === 2 ? 'ok' : 'clin' });
              s += res.s; y += res.h + 10;
            });
            return s;
          }
          return [
            kutuBlok(S, 16, 18, 294, b[0][0], b[0][1], { dolgu: 'warn-soft', renk: 'warn' }).s,
            S.ok([[312, 60], [330, 60]], { renk: 'muted' }),
            kutuBlok(S, 332, 18, 292, b[1][0], b[1][1], { dolgu: 'clin-soft', renk: 'clin' }).s,
            kutuBlok(S, 16, 148, 294, b[2][0], b[2][1], { dolgu: 'ok-soft', renk: 'ok' }).s,
            S.ok([[312, 190], [330, 190]], { renk: 'muted' }),
            kutuBlok(S, 332, 148, 292, b[3][0], b[3][1], { dolgu: 'crit-soft', renk: 'crit' }).s
          ].join('');
        }
      },
      {
        ad: 'Flep & boyun',
        metin: 'Serbest flep anastomozu sonrası bazal kan basıncı korunur; vazokonstriktörler en aza indirilir, vazodilatör ve aşırı diürezden kaçınılır, hematokrit %27–30 hedeflenir. [[K7 s. 1482–1484]]',
        ciz: (S) => {
          const dar = S.dar, W = S.w;
          const s1 = [
            'Baş yukarı → transdüseri dış kulak yolunda sıfırla (VAE riski!)',
            'Karotis/juguler invazyonda hipotansiyon serebral perfüzyonu bozar',
            'Flep sonrası: bazal KB, fenilefrini azalt, vazodilatörden kaçın',
            'Hematokrit %27–30 · aşırı diürezden kaçın'
          ];
          const s2 = [
            'Karotis sinüsü/stellat gangliyon: KB dalgası, bradikardi, ↑QT',
            'Karotis kılıfına lokal anestezik infiltrasyonu hafifletir',
            'Bilateral diseksiyon → postop HT + hipoksik dürtü kaybı',
            'Hipoparatiroidizm: %49’a kadar geçici, %33’e kadar kalıcı'
          ];
          if (dar) {
            const a = kutuBlok(S, 14, 14, W - 28, 'Serebral & flep hemodinamisi', s1, { dolgu: 'clin-soft', renk: 'clin' });
            const b = kutuBlok(S, 14, 14 + a.h + 14, W - 28, 'Boyun diseksiyonu & paratiroit', s2, { dolgu: 'warn-soft', renk: 'warn' });
            return a.s + b.s;
          }
          return [
            kutuBlok(S, 16, 22, 608, 'Serebral perfüzyon ve serbest mikrovasküler flep yönetimi', s1, { dolgu: 'clin-soft', renk: 'clin' }).s,
            kutuBlok(S, 16, 152, 608, 'Radikal boyun diseksiyonu instabilitesi ve hipoparatiroidizm', s2, { dolgu: 'warn-soft', renk: 'warn' }).s
          ].join('');
        }
      }
    ]
  });

  /* ---------- 3) Maksillofasiyal cerrahi & Le Fort ---------- */
  const LF_METIN = {
    lf1: 'Le Fort I hattı şemada maksillanın alt kısmından geçer; kitabın kafa tabanı kırığı uyarısı Le Fort II ve III içindir. [[K7 s. 1487]]',
    lf2: 'Le Fort II kırığı kafa tabanı kırığı ile birlikte bulunabileceğinden nazal entübasyon dikkatle değerlendirilmelidir. [[K7 s. 1485]][[K7 s. 1487]]',
    lf3: 'Le Fort III kırığı nazal entübasyon için kontrendikasyon oluşturan kafa tabanı kırığıyla birlikte olabilir. [[K7 s. 1485]][[K7 s. 1487]]',
    tup: 'Diş ve ağız cerrahisinde kesilmiş düz ETT + esnek açılı konnektör ya da nazal RAE tüpü alın üzerinden yönlendirilir; burun açıklığında basınç nekrozu önlenmelidir. [[K7 s. 1484–1486]]',
    imf: 'Başın 90°–180° döndürülmesi tüp kıvrılması, ayrılma ve delinme riskini artırır; boğaz tamponu fiksasyon ve ekstübasyon öncesi doğrulanır, tel kesici yatak başında tutulur. [[K7 s. 1487–1488]]'
  };
  function yuzIskeleti(S, cx, lf) {
    let s = '';
    // kafatası & yüz silüeti (şematik)
    s += S.cizgi([[cx - 72, 46], [cx - 56, 22], [cx + 56, 22], [cx + 72, 46], [cx + 68, 128], [cx + 46, 212], [cx, 232], [cx - 46, 212], [cx - 68, 128], [cx - 72, 46]], { renk: 'muted', w: 2, dolgu: 'paper' });
    // kafa tabanı çizgisi
    s += S.cizgi([[cx - 66, 62], [cx + 66, 62]], { renk: lf === 'lf2' || lf === 'lf3' ? 'crit' : 'line', w: 2, kesik: true });
    s += S.t(cx, 54, 'Kafa tabanı düzlemi', { a: 'middle', c: 'k m' });
    // orbitalar
    s += S.daire(cx - 28, 86, 15, { dolgu: 'basic-soft', renk: 'muted' }) + S.daire(cx + 28, 86, 15, { dolgu: 'basic-soft', renk: 'muted' });
    // burun köprüsü ve maksilla/dişler
    s += S.cizgi([[cx, 74], [cx - 10, 124], [cx + 10, 124], [cx, 74]], { renk: 'line', w: 1.5 });
    s += S.kutu(cx - 32, 146, 64, 18, { dolgu: 'paper', renk: 'line' });
    s += S.kutu(cx - 30, 174, 60, 22, { dolgu: 'paper', renk: 'line' });
    if (lf === 'lf1') {
      s += S.cizgi([[cx - 48, 142], [cx + 48, 142]], { renk: 'accent', w: 4 });
      s += S.t(cx, 136, 'Le Fort I', { a: 'middle', c: 'b k', renk: 'accent' });
    } else if (lf === 'lf2') {
      s += S.cizgi([[cx - 46, 146], [cx - 22, 108], [cx, 76], [cx + 22, 108], [cx + 46, 146]], { renk: 'warn', w: 4 });
      s += S.t(cx, 120, 'Le Fort II', { a: 'middle', c: 'b k', renk: 'warn' });
    } else if (lf === 'lf3') {
      s += S.cizgi([[cx - 68, 92], [cx - 38, 82], [cx, 72], [cx + 38, 82], [cx + 68, 92]], { renk: 'crit', w: 4 });
      s += S.t(cx, 114, 'Le Fort III', { a: 'middle', c: 'b k', renk: 'crit' });
    }
    return s;
  }
  VIZ.kl16b_lefort = (el) => SEKIL.sahne(el, {
    baslik: 'Le Fort kırıkları, nazal entübasyon ve paylaşılan hava yolu',
    vb: [640, 300],
    vbDar: [380, 410],
    secenek: {
      id: 'gor',
      ad: 'Görünüm',
      liste: [
        { d: 'lf1', ad: 'Le Fort I' },
        { d: 'lf2', ad: 'Le Fort II' },
        { d: 'lf3', ad: 'Le Fort III' },
        { d: 'tup', ad: 'Nazal tüp tipleri' },
        { d: 'imf', ad: 'Tampon & IMF güvenliği' }
      ]
    },
    ciz: (S, t, p) => {
      const dar = S.dar, W = S.w;
      if (p.gor === 'lf1' || p.gor === 'lf2' || p.gor === 'lf3') {
        const cx = dar ? W / 2 : 155;
        let s = yuzIskeleti(S, cx, p.gor);
        const bilgi = {
          lf1: ['Le Fort I (Yatay maksiller kırık)', ['Maksillanın alt kısmında yatay hat (şematik)', 'Kitabın uyarısı Le Fort II–III için', 'Diş/ağız cerrahisinde nazal yol genellikle tercih'], 'accent'],
          lf2: ['Le Fort II (Piramidal kırık)', ['Nazal köprü ve infraorbital kenar hattı', 'Kafa tabanı kırığı eşlik edebilir', 'Nazal entübasyon dikkatle değerlendirilir!'], 'warn'],
          lf3: ['Le Fort III (Kraniofasiyal ayrılma)', ['Orbitofrontal-nazal düzeyde ayrılma', 'Kafa tabanı kırığı eşlik edebilir', 'Kafa tabanı kırığında nazal entübasyon kontrendike!'], 'crit']
        }[p.gor];
        if (dar) {
          s += kutuBlok(S, 14, 248, W - 28, bilgi[0], bilgi[1], { dolgu: bilgi[2] + '-soft', renk: bilgi[2] }).s;
        } else {
          s += kutuBlok(S, 280, 56, 340, bilgi[0], bilgi[1], { dolgu: bilgi[2] + '-soft', renk: bilgi[2] }).s;
          s += S.rozet(450, 200, p.gor === 'lf1' ? 'Burun açıklığı & nekroz kontrolü' : 'Kafa tabanı kırığı varsa nazal yoldan kaçın', { dolgu: bilgi[2] + '-soft', renk: bilgi[2] });
        }
        return s;
      }
      if (p.gor === 'tup') {
        const a = [
          'Düz ETT burun delikleri düzeyinde kesilir',
          'Esnek açılı bağlantı parçası takılır',
          'Tüp alın üzerinden sefalad yönlendirilir'
        ];
        const b = [
          'Önceden şekillendirilmiş dik açılı kıvrım',
          'Burun düzeyinden alın üzerine yönlenir',
          'Her iki tipte burun kanadı basınç nekrozunu önle!'
        ];
        if (dar) {
          const b1 = kutuBlok(S, 14, 14, W - 28, 'A: Düz ETT + esnek açılı konnektör', a, { dolgu: 'basic-soft', renk: 'basic' });
          const b2 = kutuBlok(S, 14, 14 + b1.h + 14, W - 28, 'B: Önceden şekillendirilmiş nazal RAE', b, { dolgu: 'clin-soft', renk: 'clin' });
          return b1.s + b2.s + S.rozet(W / 2, 270, 'Uzun cerrahide burun açıklığı basınç nekrozu riski', { dolgu: 'warn-soft', renk: 'warn' });
        }
        return [
          kutuBlok(S, 18, 30, 292, 'A: Kesilmiş düz ETT + açılı konnektör', a, { dolgu: 'basic-soft', renk: 'basic' }).s,
          kutuBlok(S, 330, 30, 292, 'B: Önceden şekillendirilmiş nazal RAE', b, { dolgu: 'clin-soft', renk: 'clin' }).s,
          S.rozet(W / 2, 208, 'Nazal entübasyonda burun dokularına bası ve nekroz önlenmelidir', { dolgu: 'warn-soft', renk: 'warn' })
        ].join('');
      }
      const s1 = [
        'Baş 90°–180° dönük: kıvrılma, ayrılma, aletle delinme riski',
        'ETCO₂, PIP ve özofageal stetoskopla solunum sesini izle',
        'Hava yolu yakınında koter/lazer → yangın riski artar'
      ];
      const s2 = [
        '“Boğaz tamponu çıkarıldı mı?” → IMF öncesi & ekstübasyon öncesi sor',
        'Ödem şüphesi: gece entübe tut veya Cook tüp değiştirici kullan',
        'Telleme varsa yatak başında aspiratör + tel kesici sürekli hazır'
      ];
      if (dar) {
        const b1 = kutuBlok(S, 14, 14, W - 28, 'İntraoperatif paylaşılan hava yolu', s1, { dolgu: 'warn-soft', renk: 'warn' });
        const b2 = kutuBlok(S, 14, 14 + b1.h + 14, W - 28, 'Tampon & ekstübasyon güvenliği', s2, { dolgu: 'crit-soft', renk: 'crit' });
        return b1.s + b2.s;
      }
      return [
        kutuBlok(S, 18, 22, 604, 'İntraoperatif izlem (baş anestezistten 90°–180° uzakta)', s1, { dolgu: 'warn-soft', renk: 'warn' }).s,
        kutuBlok(S, 18, 148, 604, 'Boğaz tamponu, ödem ve intermaksiller fiksasyon (IMF) güvenliği', s2, { dolgu: 'crit-soft', renk: 'crit' }).s
      ].join('');
    },
    metin: (p) => LF_METIN[p.gor]
  });

  /* ---------- 4) Orta kulak koronal anatomisi (SEKIL.cizim) ---------- */
  VIZ.kl16b_ortakulak = (el) => SEKIL.cizim(el, {
    baslik: 'Orta kulak ve temporal kemik koronal anatomisi',
    giris: 'Şematik çizim. Orta kulak ve temporal kemikteki numaralı yapılara dokunarak anestezi ve cerrahi ilişkilerini inceleyin. [[K7 s. 1488–1490]]',
    gorunumler: [{
      ad: 'Koronal kesit',
      resim: 'img/klinik/16b-orta-kulak.webp',
      en: 1024,
      boy: 765,
      noktalar: [
        { x: 245, y: 400, ad: 'Dış kulak yolu', metin: 'Baş yukarı pozisyonda serebral perfüzyon basıncını ölçmek için arteriyel basınç transdüseri dış kulak yolu (beyin) düzeyinde sıfırlanır. [[K7 s. 1482]][[K7 s. 1487]]' },
        { x: 472, y: 415, ad: 'Timpanik membran ve greft düzlemi', metin: 'Timpanoplastide cerrah grefti yerleştirdiğinde orta kulak kapalı boşluğa dönüşür; sonrasında N₂O difüzyonu pozitif basınçla, N₂O kesilmesi ise negatif basınçla grefti yerinden oynatabilir. [[K7 s. 1489]]' },
        { x: 510, y: 285, ad: 'Orta kulak boşluğu ve kemikçikler', metin: 'Stapedektomi, stapedotomi ve timpanoplastide mikroskopik görüşü korumak için 15° baş yükseltme, 1:50 000–1:200 000 epinefrin, kontrollü hipotansiyon ve öksürüksüz derin ekstübasyon kullanılır. [[K7 s. 1488–1489]]' },
        { x: 725, y: 530, ad: 'Östaki tüpü', metin: 'Normalde N₂O’ya bağlı orta kulak basınç artışını pasif gaz çıkışıyla dengeler; ancak kronik otitis media veya sinüzitte tıkalıysa N₂O işitme kaybı veya zar rüptürü yapabilir. [[K7 s. 1488–1489]]' },
        { x: 590, y: 292, ad: 'Fasiyal sinir (CN VII) ve kemik kanalı', metin: 'Glomus tümörü veya akustik nöroma rezeksiyonu gibi işlemlerde doğrudan sinir stimülasyonuyla tanınır; cerrahi ekiple görüşülmeden nöromüsküler bloker kullanılmaz. [[K7 s. 1489]]' },
        { x: 788, y: 432, ad: 'İç kulak (koklea ve semisirküler kanallar)', metin: 'İç kulak denge duyusuyla ilişkili olduğundan ameliyat sonrası vertigo ve PONV görülebilir; propofol idamesi, deksametazon, 5-HT₃ blokeri ve yürüme sırasında düşme takibi uygulanır. [[K7 s. 1489–1490]]' }
      ]
    }]
  });

  /* ---------- 5) Orta kulakta N2O dinamiği (SEKIL.grafik) ---------- */
  function n2oBasinc(x, p) {
    if (p.kip === 'yok') return 0;
    const greft = 45;
    if (p.kip === 'erken') {
      const stopT = greft - p.kes;
      if (x <= stopT) return 0.35 * (1 - Math.exp(-x / 10));
      const rem = Math.max(0, 0.35 * Math.exp(-(greft - stopT) / 10));
      if (x < greft) return 0.35 * Math.exp(-(x - stopT) / 10);
      // greft kapandıktan sonra kalan N2O azalırsa hafif negatif sapma
      return -rem * (1 - Math.exp(-(x - greft) / 12)) * 2.2;
    }
    if (p.kip === 'devam') {
      if (x < greft) return 0.35 * (1 - Math.exp(-x / 10));
      return 0.35 + 2.65 * (1 - Math.exp(-(x - greft) / 14));
    }
    // greft sonrası kesildi -> negatif basınç
    if (x < greft) return 0.35 * (1 - Math.exp(-x / 10));
    if (x < greft + 10) return 0.35 + 1.1 * (1 - Math.exp(-(x - greft) / 8));
    const peak = 0.35 + 1.1 * (1 - Math.exp(-10 / 8));
    return peak - 3.6 * (1 - Math.exp(-(x - (greft + 10)) / 12));
  }
  VIZ.kl16b_n2o = (el) => SEKIL.grafik(el, {
    baslik: 'Timpanoplastide nitröz oksit ve orta kulak basıncı',
    vb: [640, 320],
    vbDar: [380, 360],
    x: { min: 0, max: 90, ad: 'Cerrahi süre (dk · greft = 45. dk)', adimlar: [0, 15, 30, 45, 60, 75, 90] },
    y: { min: -3, max: 3, ad: 'Bağıl orta kulak basıncı', adimlar: [-3, 0, 3] },
    secenek: {
      id: 'kip',
      ad: 'N₂O stratejisi',
      liste: [
        { d: 'yok', ad: 'N₂O kullanılmaz (tercih)' },
        { d: 'erken', ad: 'Greft öncesi kes' },
        { d: 'devam', ad: 'Greft sonrası devam' },
        { d: 'gec', ad: 'Greft sonrası kes' }
      ]
    },
    param: [{ id: 'kes', ad: 'Greftten kaç dk önce kesildi (erken kesim için)', min: 0, max: 35, adim: 5, deger: 20, birim: 'dk' }],
    egriler: [{ f: n2oBasinc, ad: 'Basınç eğilimi', renk: 'accent', w: 3, adYer: 0.9 }],
    dikey: (p) => {
      const l = [{ x: 45, ad: 'Greft yerleşimi', renk: 'clin' }];
      if (p.kip === 'erken') l.push({ x: 45 - p.kes, ad: 'N₂O kesildi', renk: 'ok' });
      if (p.kip === 'gec') l.push({ x: 55, ad: 'Geç kesildi', renk: 'crit' });
      return l;
    },
    yatay: () => [{ y: 0, ad: '', renk: 'muted' }],
    bolgeler: () => [{ x1: 45, x2: 90, ad: 'Kapalı boşluk', renk: 'warn-soft' }],
    ek: (S, p, X, Y) => S.t(X(15), Y(0) + 16, 'Atmosfer dengesi', { a: 'middle', c: 'k m' }),
    okuma: (p) => {
      if (p.kip === 'yok') return 'Nitröz oksit hiç kullanılmaz (yazarların tercihi): orta kulak greft sonrası basınç dalgalanmasına maruz kalmaz. [[K7 s. 1489]]';
      if (p.kip === 'erken') {
        return p.kes < 15
          ? `Greftten yalnız ${p.kes} dk önce kesildi: yıkanma için genellikle 15–30 dk önerildiğinden bu süre yetersiz kalabilir. [[K7 s. 1489]]`
          : `Greftten ${p.kes} dk önce kesildi: önerilen 15–30 dk yıkanma penceresi sağlandığından greft sonrası basınç değişimi sınırlıdır. [[K7 s. 1489]]`;
      }
      if (p.kip === 'devam') return 'Greft sonrası N₂O devam ederse gaz kapalı boşluğa azot emiliminden hızlı difüze olur, basınç yükselir ve greft yerinden çıkabilir. [[K7 s. 1488–1489]]';
      return 'Greft konduktan sonra N₂O kesilirse gazın hızla emilmesi negatif orta kulak basıncı oluşturur ve grefti yine yerinden oynatabilir. [[K7 s. 1489]]';
    }
  });

  /* ---------- 6) Oral cerrahi işlemler ---------- */
  const OR_METIN = {
    yetki: 'İntravenöz sedasyonda veya karmaşık işlemde yetkin anestezi uygulayıcısı bulunmalı, derin sedasyon/genel anestezide bizzat yönetmelidir; ofis hazırlığı hastane standardında olmalıdır. [[K7 s. 1490]]',
    la: 'Erişkinlerde genellikle 1:100 000 epinefrinli %2 lidokain ≤12 mL veya 1:200 000 epinefrinli %0,5 bupivakain ≤8 mL kullanılır (Avrupa’da artikain); pediatrik hastalar LA toksisitesine yatkındır. [[K7 s. 1490]]',
    iv: 'Lokal öncesi küçük doz fentanil ve midazolam genellikle yeterlidir; gerekirse ek küçük dozlar, propofol infüzyonu veya kısa derin sedasyon için 20–30 mg artımlı propofol bolusları verilir. [[K7 s. 1491]]',
    hastane: 'Eşlik eden tıbbi hastalıklar, ideal olmayan hava yolu veya cerrahinin kapsamı nedeniyle risk artmışsa işlem hastane ya da günübirlik cerrahi merkezinde genel endotrakeal anesteziyle yapmak daha güvenlidir. [[K7 s. 1491]]'
  };
  VIZ.kl16b_oral = (el) => SEKIL.sahne(el, {
    baslik: 'Oral cerrahide sedasyon, doz sınırları ve ortam seçimi',
    vb: [640, 270],
    vbDar: [380, 380],
    secenek: {
      id: 'mod',
      ad: 'Başlık',
      liste: [
        { d: 'yetki', ad: 'Sedasyon & bakım standardı' },
        { d: 'la', ad: 'Lokal anestezik sınırları' },
        { d: 'iv', ad: 'IV sedasyon dozları' },
        { d: 'hastane', ad: 'Hastane seçimi' }
      ]
    },
    ciz: (S, t, p) => {
      const dar = S.dar, W = S.w;
      const veri = {
        yetki: [
          ['Hafif–orta sedasyon & hava yolu', ['İşlem genelde ≤1 saat · ısırma bloğu', 'Orofaringeal boğaz tamponu:', 'Yıkama sıvısı & dental artıkları engeller'], 'basic'],
          ['Derin sedasyon / genel anestezi', ['Yetkin anestezi uygulayıcısı zorunlu', 'İstemli ya da istemsiz derinleşmede', 'Hastane standardında ekipman & ilaç hazır'], 'warn']
        ],
        la: [
          ['Erişkin hacim üst sınırları', ['%2 lidokain (1:100 000 epi): ≤12 mL', '%0,5 bupivakain (1:200 000 epi): ≤8 mL', 'Avrupa’da artikain yaygın kullanılır'], 'clin'],
          ['Doz iletişimi ve pediatrik risk', ['Cerrah ilacı, konsantrasyonu ve hacmi', 'anestezi uygulayıcısına bildirmelidir', 'Çocuklarda aşırı doz / IV enjeksiyon LAST riski'], 'crit']
        ],
        iv: [
          ['Standart başlangıç & ekleme', ['Lokal öncesi küçük doz fentanil + midazolam', 'Gerekirse ek küçük doz fentanil/midazolam', 'veya propofol infüzyonuyla destek'], 'ok'],
          ['Kısa süreli derin sedasyon / GA', ['Erişkinlerde artımlı 20–30 mg propofol', 'Cerrahi + anestezi ekibi arasında', 'yüksek düzeyde iş birliği gerekir'], 'accent']
        ],
        hastane: [
          ['Muayenehane / klinik uygunluğu', ['Komorbiditesi olmayan hasta', 'İdeal hava yolu ve ≤1 saat küçük işlem', 'Tam donanım ve acil ilaçlar hazır'], 'ok'],
          ['Hastane / günübirlik merkez (GETA)', ['Önceden var olan tıbbi hastalıklar', 'İdeal olmayan hava yolu', 'Kapsamlı cerrahi plan → endotrakeal anestezi'], 'crit']
        ]
      }[p.mod];
      if (dar) {
        const b1 = kutuBlok(S, 14, 18, W - 28, veri[0][0], veri[0][1], { dolgu: veri[0][2] + '-soft', renk: veri[0][2] });
        const b2 = kutuBlok(S, 14, 18 + b1.h + 16, W - 28, veri[1][0], veri[1][1], { dolgu: veri[1][2] + '-soft', renk: veri[1][2] });
        return b1.s + b2.s;
      }
      return [
        kutuBlok(S, 18, 32, 292, veri[0][0], veri[0][1], { dolgu: veri[0][2] + '-soft', renk: veri[0][2] }).s,
        kutuBlok(S, 330, 32, 292, veri[1][0], veri[1][1], { dolgu: veri[1][2] + '-soft', renk: veri[1][2] }).s,
        S.rozet(W / 2, 210, 'Ofis ortamında bile hastane/günübirlik merkez bakım standardı şarttır', { dolgu: 'paper', renk: 'line' })
      ].join('');
    },
    metin: (p) => OR_METIN[p.mod]
  });

  /* ---------- 7) Olgu tartışması ---------- */
  VIZ.kl16b_olgu = (el) => SEKIL.adim(el, {
    baslik: 'Vaka yönetimi: stridordan güvenli ekstübasyona dört evre',
    vb: [640, 280],
    vbDar: [380, 410],
    oto: false,
    adimlar: [
      {
        ad: 'Stridor tanısı',
        metin: '50 yaşında erkek hastada sinüs cerrahisi sonrası PACU’da akut stridor; ayırıcı tanıda laringospazm, laringeal ödem, yabancı cisim ve vokal kord disfonksiyonu yer alır. [[K7 s. 1491]]',
        ciz: (S) => {
          const dar = S.dar, W = S.w;
          const a = ['Kan/sekresyon → superior laringeal sinir uyarısı', 'Larengeal kaslarda istemsiz spazm', 'Ayrıca: alerji, anjiyoödem, travmatik entübasyon'];
          const b = ['Yabancı cisim aspirasyonu', 'Rezidüel kas gevşetici etkisi · entübasyon travması', 'Hipokalsemik alkalotik tetani · paradoksal hareket'];
          if (dar) return kutuBlok(S, 14, 14, W - 28, 'Laringospazm & laringeal ödem', a, { dolgu: 'crit-soft', renk: 'crit' }).s + kutuBlok(S, 14, 130, W - 28, 'Yabancı cisim & kord disfonksiyonu', b, { dolgu: 'warn-soft', renk: 'warn' }).s;
          return kutuBlok(S, 18, 28, 292, 'Laringospazm & laringeal ödem', a, { dolgu: 'crit-soft', renk: 'crit' }).s + kutuBlok(S, 330, 28, 292, 'Yabancı cisim & kord disfonksiyonu', b, { dolgu: 'warn-soft', renk: 'warn' }).s + S.rozet(W / 2, 206, 'İkinci öksürük nöbeti → hemoptizi gelişti', { dolgu: 'crit-soft', renk: 'crit' });
        }
      },
      {
        ad: 'Bilinç & ilk adım',
        metin: 'Bilinci kapalı hastada hava yolu derhal güvenceye alınır; uyanık ve korunan refleksli hastada baş yükseltilir, hipertansiyon tedavi edilir ve sedasyondan kaçınılır. [[K7 s. 1491–1492]]',
        ciz: (S) => {
          const dar = S.dar, W = S.w;
          const a = ['Öğürme/öksürme ↑ venöz basınç + aspirasyon', 'Kan pH’sı fizyolojik ama hava yolu riski yüksek', 'Uyanık entübasyon veya hızlı seri indüksiyon'];
          const b = ['Yatağın başını yükselt (venöz/arteriyel basıncı düşür)', 'Sistolik hipertansiyonu IV ajanlarla agresif tedavi et', 'Sedasyondan KAÇIN · cerrah ve ameliyathaneyi uyar'];
          if (dar) return kutuBlok(S, 14, 14, W - 28, 'Bilinci baskılanmış hasta', a, { dolgu: 'crit-soft', renk: 'crit' }).s + kutuBlok(S, 14, 130, W - 28, 'Uyanık & öksürüp yutabilen hasta', b, { dolgu: 'ok-soft', renk: 'ok' }).s;
          return kutuBlok(S, 18, 28, 292, 'Bilinci baskılanmış hasta', a, { dolgu: 'crit-soft', renk: 'crit' }).s + kutuBlok(S, 330, 28, 292, 'Uyanık & öksürüp yutabilen hasta', b, { dolgu: 'ok-soft', renk: 'ok' }).s;
        }
      },
      {
        ad: 'Reoperasyon & RSI',
        metin: 'Reoperasyon öncesi yutulan kanla gizlenebilen hipovolemi düzeltilir, çapraz kan ve ikinci geniş IV hazırlanır; ketamin veya etomidatla RSI uygulanıp orogastrik tüp takılır. [[K7 s. 1492]]',
        ciz: (S) => {
          const dar = S.dar, W = S.w;
          const a = ['Vital bulgular, postüral hipotansiyon, hematokrit', 'Yutulan kan hipovolemiyi gizleyebilir!', 'Çapraz kan hazır + 2. geniş lümenli IV yol'];
          const b = ['Artık: dolu mide + hipovolemik + zor entübasyon', 'Tercih: RSI (ketamin veya etomidat — hipotansiyonu gözet)', 'Acil trakeostomi hazır · entübasyon sonrası orogastrik tüp'];
          if (dar) return kutuBlok(S, 14, 14, W - 28, 'İndüksiyon öncesi düzeltme', a, { dolgu: 'warn-soft', renk: 'warn' }).s + kutuBlok(S, 14, 130, W - 28, 'Hızlı seri indüksiyon (RSI)', b, { dolgu: 'clin-soft', renk: 'clin' }).s;
          return kutuBlok(S, 18, 28, 292, 'İndüksiyon öncesi resüsitasyon', a, { dolgu: 'warn-soft', renk: 'warn' }).s + kutuBlok(S, 330, 28, 292, 'Hızlı seri indüksiyon (RSI)', b, { dolgu: 'clin-soft', renk: 'clin' }).s;
        }
      },
      {
        ad: 'Arterler & ekstübasyon',
        metin: 'Burnu besleyen internal maksiller ve anterior etmoid arterler bağlanabilir; ekstübasyon tam uyanıklıkta yapılır, öksürüğü azaltmak için IV lidokain veya deksmedetomidin yararlıdır. [[K7 s. 1493]]',
        ciz: (S) => {
          const dar = S.dar, W = S.w;
          const a = ['İnternal maksiller arter', 'Anterior etmoid arter', 'Kontrolsüz epistaksiste ligasyon gerekebilir'];
          const b = ['Aspirasyon riski sürdüğünden tam uyanık ekstübasyon', 'Hava yolu refleksleri geri gelmiş olmalı', 'Öksürük/ıkınma kontrolü: IV lidokain veya deksmedetomidin'];
          if (dar) return kutuBlok(S, 14, 14, W - 28, 'Nazal arteriyel beslenme', a, { dolgu: 'basic-soft', renk: 'basic' }).s + kutuBlok(S, 14, 130, W - 28, 'Uyanma ve ekstübasyon', b, { dolgu: 'ok-soft', renk: 'ok' }).s;
          return kutuBlok(S, 18, 28, 292, 'Nazal arteriyel beslenme', a, { dolgu: 'basic-soft', renk: 'basic' }).s + kutuBlok(S, 330, 28, 292, 'Güvenli ekstübasyon stratejisi', b, { dolgu: 'ok-soft', renk: 'ok' }).s;
        }
      }
    ]
  });
})();
