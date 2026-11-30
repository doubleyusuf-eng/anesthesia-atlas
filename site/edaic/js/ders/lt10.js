(function () {
  'use strict';
  const VIZ = window.VIZ;
  const ortala = { a: 'middle', c: 'b' };
  const asamalar = [
    { ad: 'Tarama', toplam: 5244, ana: 574, diger: 4670, kollar: ['Tam metin', 'Tarama dışı'], ust: 'Taranan kayıt' },
    { ad: 'Uygunluk', toplam: 574, ana: 99, diger: 475, kollar: ['Dahil edilen', 'Dışlanan'], ust: 'İncelenen tam metin' },
    { ad: 'Çalışma türü', toplam: 99, ana: 61, diger: 38, kollar: ['Randomize çalışma', 'Sistematik derleme'], ust: 'Dahil edilen çalışma' }
  ];
  VIZ.lt10_kanit = el => SEKIL.sahne(el, {
    baslik: 'Ana taramada çalışma seçimi', vb: [640, 206], vbDar: [360, 206],
    secenek: { id: 'asama', ad: 'Seçim aşaması', liste: asamalar.map((a, i) => ({ d: String(i), ad: a.ad })) },
    ciz(S, t, p) {
      const a = asamalar[p.asama], w = S.w, pad = 12, aralik = 22;
      const pay = (w - pad * 2 - aralik) * a.ana / a.toplam;
      const ayrim = pad + pay, son = w - pad;
      function serit(sol, sag, kayma, renk) {
        return '<path fill="' + S.renk(renk) + '" d="M' + sol + ' 51 H' + sag +
          ' V76 C' + sag + ' 106 ' + (sag + kayma) + ' 106 ' + (sag + kayma) + ' 133 V142 H' + (sol + kayma) +
          ' V133 C' + (sol + kayma) + ' 106 ' + sol + ' 106 ' + sol + ' 76 Z"/>';
      }
      return S.t(w/2, 30, a.ust + ' · ' + a.toplam, ortala)
        + serit(pad + aralik/2, ayrim + aralik/2, -aralik/2, 'basic')
        + serit(ayrim + aralik/2, son - aralik/2, aralik/2, 'clin')
        + S.t(pad, 169, String(a.ana), { c: 'b', renk: 'basic' }) + S.t(pad, 190, a.kollar[0])
        + S.t(son, 169, String(a.diger), { a: 'end', c: 'b', renk: 'clin' }) + S.t(son, 190, a.kollar[1], { a: 'end' });
    },
    metin: p => {
      const a = asamalar[p.asama];
      return a.ust + ' sayısı ' + a.toplam + '. Şeritlerin genişliği bu aşamadaki iki grubun payını gösterir. [[L12 s. 4]]';
    }
  });

  // İki yol da görünür. Etkin dalın çizgisi kalın ve sürekli, diğerininki kesiktir.
  function karar(el, cfg) {
    return SEKIL.adim(el, {
      baslik: cfg.soru.join(' '), vb: [640, 300], vbDar: [380, 300], oto: false,
      adimlar: cfg.dallar,
      ortak(S, etkin) {
        const w = S.w, orta = w/2, yari = S.dar ? 122 : 130;
        let svg = S.t(orta, 22, cfg.evre, { ...ortala, renk: 'clin' })
          + S.cizgi([ [orta, 37], [orta+yari, 88], [orta, 139], [orta-yari, 88], [orta, 37] ],
            { renk: 'basic', dolgu: 'basic-soft' })
          + S.t(orta, 84, cfg.soru, ortala);
        cfg.dallar.forEach((dal, i) => {
          const x = i ? 3*w/4 : w/4, yon = i ? 1 : -1;
          const kenar = orta + yon * yari * .5, renk = etkin === i ? 'accent' : 'muted';
          svg += S.ok([ [kenar, 114], [x, 152], [x, 192] ], { renk, w: etkin === i ? 3.4 : 1.6, kesik: etkin !== i })
            + S.t(x + yon * 13, 178, i ? 'Hayır' : 'Evet', { a: i ? 'start' : 'end', c: 'b', renk })
            + S.kutu(i*w/2+5, 197, w/2-10, 82, { yazi: dal.eylem, renk, dolgu: etkin === i ? 'accent-soft' : 'paper', yc: 'b', lh: 19 });
        });
        return svg;
      }
    });
  }
  VIZ.lt10_zaman = el => karar(el, {
    evre: 'Bebek doğduktan sonra', soru: ['Önceden oral', 'parasetamol aldı mı?'],
    dallar: [
      { ad: 'Almış', eylem: ['NSAİİ', '+ IV deksametazon', '8–10 mg'], metin: 'Kontrendikasyon yoksa NSAİİ ve IV deksametazon verilir. [[L12 s. 5]]' },
      { ad: 'Almamış', eylem: ['IV parasetamol', '+ NSAİİ', '+ IV deksametazon', '8–10 mg'], metin: 'Ameliyat öncesi oral doz alınmadıysa doğum sonrasında IV parasetamol de verilir. [[L12 s. 5]]' }
    ]
  });
  VIZ.lt10_yol = el => karar(el, {
    evre: 'Elektif sezaryen · nöroaksiyel anestezi', soru: ['Primer teknik', 'epidural mi?'],
    dallar: [
      { ad: 'Epidural', eylem: ['Epidural morfin', '2–3 mg veya', 'epidural diamorfin', '2–3 mg'], metin: 'Primer anestezide kullanılan epidural kateter uzun etkili opioid için alternatif yol sağlar. [[L12 s. 2]]' },
      { ad: 'Spinal', eylem: ['İntratekal morfin', '50–100 µg veya', 'intratekal diamorfin', '300 µg'], metin: 'İntratekal morfini 100 µg’ın üzerine çıkarmak ağrı puanını iyileştirmez ve advers etkileri artırır. [[L12 s. 13]]' }
    ]
  });
  VIZ.lt10_derlenme = el => karar(el, {
    evre: 'Servis · düzenli parasetamol + NSAİİ', soru: ['Kurtarma analjezisi', 'gerekiyor mu?'],
    dallar: [
      { ad: 'Ek analjezi gerekli', eylem: ['Temel rejimi sürdür', '+ oral opioid'], metin: 'Kontrendikasyon yoksa düzenli temel analjezi sürer. Kurtarma için veya önerilen diğer yöntemler uygulanamadığında oral opioid kullanılabilir. [[L12 s. 5]]' },
      { ad: 'Ağrı kontrol altında', eylem: ['Temel rejimi sürdür', 'Oral veya IV'], metin: 'Kontrendikasyon yoksa parasetamol ve bir NSAİİ oral veya intravenöz yoldan düzenli verilir. [[L12 s. 5]]' }
    ]
  });
  VIZ.lt10_alternatif = el => SEKIL.cizim(el, {
    baslik: 'Yaraya lokal anestezik uygulama araçları',
    giris: 'Uzun etkili nöroaksiyel opioid verilmediyse lokal anestezik yaraya tek doz veya sürekli infüzyonla uygulanabilir. [[L12 s. 2]]',
    gorunumler: [{ ad: 'Yara analjezisi', resim: 'img/literatur/10-yara.webp', en: 1024, boy: 683, noktalar: [
      { x: 210, y: 368, ad: 'İnfiltrasyon enjektörü', metin: 'Tek doz seçeneğinde lokal anestezik yara yerine infiltre edilir. [[L12 s. 2]]' },
      { x: 582, y: 287, ad: 'İnfüzyon pompası', metin: 'Sürekli yara infüzyonu, tek doz infiltrasyona alternatiftir. [[L12 s. 5]]' },
      { x: 492, y: 598, ad: 'Yara kateteri', metin: 'Sürekli uygulamada lokal anestezik yara yerine verilir. [[L12 s. 5]]' }
    ] }]
  });
  VIZ.lt10_destek = el => SEKIL.cizim(el, {
    baslik: 'Abdominal korse ve TENS cihazı',
    giris: 'Korse ve transkütan elektriksel sinir uyarımı (TENS) sezaryen sonrası destek seçenekleridir. [[L12 s. 2]]',
    gorunumler: [{ ad: 'Ameliyat sonrası destek', resim: 'img/literatur/10-destek.webp', en: 1024, boy: 683, noktalar: [
      { x: 247, y: 361, ad: 'Abdominal korse', metin: 'İki meta-analizde korse ile 24 ve 48 saatte sıkıntı azaldı. Ağrı puanında azalma yalnız birinde saptandı. [[L12 s. 12]]' },
      { x: 580, y: 365, ad: 'TENS cihazı', metin: 'TENS, analjeziye ek olarak düşünülebilir. [[L12 s. 2]]' },
      { x: 908, y: 477, ad: 'Cilt elektrodu', metin: 'TENS ile 24 saatte ağrı puanı ve toplam analjezik gereksinimi daha düşüktü. [[L12 s. 12]]' }
    ] }]
  });
})();
