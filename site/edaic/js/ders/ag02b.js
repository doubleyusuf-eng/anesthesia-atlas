(function () {
  'use strict';
  const VIZ = window.VIZ;
  const seyir = [
    { ad: 'Ani ölüm', renk: 'clin', f: x => .89 * Math.min(1, (1 - x) * 38),
      bilgi: 'İşlev uzun süre yüksek kalır. Son değişim ani ve ağırdır.' },
    { ad: 'Terminal hastalık', renk: 'accent', f: x => .84 * (1 - x ** 6),
      bilgi: 'Korunmuş işlevi, hastalığın son döneminde hızlanan ve sürekli ilerleyen bir kayıp izler.' },
    { ad: 'Organ yetmezliği', renk: 'warn', f: x => (.85 - .47 * x - .23 * Math.sin(3 * Math.PI * x) ** 8) * Math.min(1, (1 - x) * 14),
      bilgi: 'KOAH veya kalp yetmezliğinde her belirgin düşüş bir dekompansasyonu temsil eder. Krizler arasında işlev kısmen geri kazanılabilir.' },
    { ad: 'Kırılganlık', renk: 'basic', f: x => .29 - .23 * x,
      bilgi: 'İşlev daha başlangıçta sınırlıdır. Azalma yavaştır ve ölüm öncesindeki değişim daha az belirgindir.' }
  ];

  function paneller(S) {
    const w = S.dar ? 180 : 320, h = S.dar ? 124 : 128;
    const grafikler = seyir.map((s, i) => {
      const sol = (i % 2) * w + 14, ust = Math.floor(i / 2) * h;
      const x = u => sol + 8 + u * (w - 42);
      const y = v => ust + h - 24 - v * (h - 52);
      const iz = Array.from({ length: 121 }, (_, k) => [x(k / 120), y(s.f(k / 120))]);
      return S.t(sol + 6, ust + 19, s.ad, { c: 'b', renk: s.renk })
        + S.cizgi([ [x(0), y(1)], [x(0), y(0)], [x(1), y(0)] ], { renk: 'muted', w: 1 })
        + S.cizgi(iz, { renk: s.renk, w: 3 })
        + S.daire(x(1), y(s.f(1)), 3, { dolgu: s.renk, renk: s.renk })
        + S.t(x(1), y(0) + 17, 'Ölüm', { a: 'end', c: 'k m' });
    });
    return '<g class="ag02b-paneller">' + grafikler.join('') + '</g>';
  }

  VIZ.ag02b_yorunge = (el) => SEKIL.grafik(el, {
    baslik: 'İşlevin zaman içindeki seyri', vb: [640, 265], vbDar: [360, 255],
    x: { min: 0, max: 1, ad: 'Zaman' }, y: { min: 0, max: 1, ad: 'İşlev düzeyi' },
    secenek: { id: 'tip', ad: 'Yörünge', liste: [{ d: 'tumu', ad: 'Tümü' }, ...seyir.map((s, i) => ({ d: String(i), ad: s.ad }))] },
    egriler: seyir.map((s, i) => ({ f: s.f, renk: s.renk, w: 4, goster: p => Number(p.tip) === i })),
    ek: (S, p, X, Y) => p.tip === 'tumu' ? paneller(S) : S.t(X(0) + 6, Y(.98) + 5, 'Yüksek', { c: 'k m' })
      + S.t(X(0) + 6, Y(.02) - 4, 'Düşük', { c: 'k m' })
      + S.daire(X(1), Y(seyir[p.tip].f(1)), 4, { dolgu: seyir[p.tip].renk })
      + S.t(X(1), Y(0) + 20, 'Ölüm', { a: 'end', c: 'k' }),
    okuma: p => (p.tip === 'tumu' ? 'Dikey eksende işlev aşağıdan yukarıya artar. Zaman soldan sağa ilerler. Bir seyir seçerek eksenleri ve eğriyi büyütün.' : seyir[p.tip].bilgi) + ' [[K8 C2 s. 75–76]]'
  });

  VIZ.ag02b_agri = (el) => SEKIL.cizim(el, {
    baslik: 'Deri altı infüzyon hattının kesiti',
    giris: 'Hattı dış bağlantıdan deri altındaki ucuna kadar izleyin. [[K8 C2 s. 77]]',
    gorunumler: [{ ad: 'Doku kesiti', resim: 'img/agri/02b-infuzyon.webp', en: 1024, boy: 683, noktalar: [
      { x: 239, y: 110, ad: 'İnfüzyon hattı', metin: 'Oral ilaç alamayan ve damar erişimi güç hastada tekrarlayan kanülasyon girişimlerini azaltabilir. [[K8 C2 s. 77]]' },
      { x: 802, y: 415, ad: 'Deri altındaki uç', metin: 'Opioid bu uçtan deri altı dokuya verilir. Uygulama yolu değiştirilirken en uygun doz dönüşüm oranı tartışmalıdır. [[K8 C2 s. 77]]' },
      { x: 553, y: 470, ad: 'Subkutan yağ dokusu', metin: 'Bazı antiemetikler, nöroleptikler ve sıvılar için de subkutan yol kullanılabilir. [[K8 C2 s. 77]]' }
    ] }]
  });

  VIZ.ag02b_semptom = (el) => SEKIL.cizim(el, {
    baslik: 'Emeziste korteks, beyin sapı ve gastrointestinal yol',
    giris: 'Hareket, anksiyete ve mide stazı aynı belirtiyi farklı yollarla başlatabilir. [[K8 C2 s. 81]]',
    gorunumler: [{ ad: 'Beyin ve mide', resim: 'img/agri/02b-emezis.webp', en: 1024, boy: 525, noktalar: [
      { x: 221, y: 62, ad: 'Serebral korteks', metin: 'Anksiyete kortikal yoldan bulantıyı tetikleyebilir. Şekil 52.12 bu yolu GABA ile ilişkilendirir. [[K8 C2 s. 81]]' },
      { x: 361, y: 431, ad: 'Beyin sapı', metin: 'Kemoreseptör tetik bölgesi (dopamin, serotonin) ilaç ve biyokimyasal değişikliklere, vestibüler çekirdek (histamin, asetilkolin) harekete yanıt verir. Artmış intrakraniyal basınç da şekilde bir girdidir. Kusma merkezinde histamin, asetilkolin ve serotonin rol alır. [[K8 C2 s. 81]]' },
      { x: 904, y: 350, ad: 'Gastrointestinal yol', metin: 'Gastrik staz, kabızlık ve bağırsak tıkanıklığı gastrointestinal girdiyi uyarabilir. Bu yolda dopamin ve serotonin yer alır. [[K8 C2 s. 81]]' }
    ] }]
  });

  VIZ.ag02b_olum = (el) => SEKIL.grafik(el, {
    baslik: 'Ekstübasyondan ölüme kadar gözlenen süre',
    vb: [640, 185], vbDar: [360, 190],
    x: { min: 0, max: 934, ad: 'Ekstübasyondan sonra geçen süre (dakika)', adimlar: [0, 300, 600, 900] },
    y: { min: 0, max: 1, ad: '' },
    secenek: { id: 'gorunum', ad: 'Süre', liste: [
      { d: 'ortalama', ad: 'Aralık ve ortalama' }, { d: 'aralik', ad: 'Yalnız aralık' }
    ] },
    ek: (S, p, X, Y) => {
      const sol = X(4), sag = X(934), orta = X(153), y = 75;
      const uc = x => S.cizgi([ [x, y - 9], [x, y + 9] ], { renk: 'basic', w: 3 });
      let iz = S.cizgi([ [X(0), Y(0)], [sag, Y(0)] ], { renk: 'muted', w: 1 })
        + S.cizgi([ [sol, y], [sag, y] ], { renk: 'basic', w: 5 })
        + uc(sol) + uc(sag)
        + S.t(sol, y + 32, 'En kısa: 4', { c: 'b', renk: 'basic' })
        + S.t(sag, y + 32, 'En uzun: 934', { a: 'end', c: 'b', renk: 'basic' });
      if (p.gorunum === 'ortalama') {
        iz += S.cizgi([ [orta, y - 27], [orta, y] ], { renk: 'clin' })
          + S.daire(orta, y, 6, { dolgu: 'clin', renk: 'paper', w: 2 })
          + S.t(orta, y - 35, 'Ortalama: 153', { a: 'middle', c: 'b', renk: 'clin' });
      }
      return iz;
    },
    okuma: p => (p.gorunum === 'ortalama'
      ? '74 hastada ortalama süre 153 dakikaydı. Ortalama, gözlenen aralığın kısa süreli ucuna daha yakındır.'
      : 'Seride en erken ölüm ekstübasyondan 4 dakika, en geç ölüm 934 dakika sonra görüldü. Çizginin iki ucu bu gözlemleri gösterir.') + ' [[K8 C2 s. 84]]'
  });

  VIZ.ag02b_pediatri = (el) => SEKIL.cizim(el, {
    baslik: 'Pediatrik palyatif bakım görüşmesi',
    giris: 'Görüşmede çocuğun sorusu, ebeveynin gözlemi ve klinisyenin değerlendirmesi farklı bilgiler sağlar. [[K8 C2 s. 85]]',
    gorunumler: [{ ad: 'Çocuk ve ailesi', resim: 'img/agri/02b-pediatri.webp', en: 1024, boy: 683, noktalar: [
      { x: 477, y: 248, ad: 'Çocuğun sorusu', metin: 'On yaşındaki bir çocuk ölüm sürecinin ayrıntılarını merak edebilir. Açıklamanın içeriğini çocuğun gelişim düzeyi belirler. [[K8 C2 s. 85]]' },
      { x: 211, y: 249, ad: 'Ebeveynin gözlemi', metin: 'Geriye dönük görüşmelerde ebeveynler ağrı, yorgunluk ve nefes darlığının çocuklarına ağır sıkıntı verdiğini bildirmiştir. [[K8 C2 s. 85]]' },
      { x: 836, y: 246, ad: 'Klinisyenin değerlendirmesi', metin: 'Pediatrik hastalarda nörolojik bulgular daha yaygın bildirilmiştir. Prognoz ve tedaviyi sonlandırma kararı klinisyen için de zordur. [[K8 C2 s. 85]]' }
    ] }]
  });
})();
