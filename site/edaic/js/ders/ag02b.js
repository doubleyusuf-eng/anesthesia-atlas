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
      { x: 361, y: 431, ad: 'Beyin sapı', metin: 'Kemoreseptör tetik bölgesi ilaç ve biyokimyasal değişikliklere, vestibüler yol harekete yanıt verir. Kusma merkezinde histamin, asetilkolin ve serotonin rol alır. [[K8 C2 s. 81]]' },
      { x: 904, y: 350, ad: 'Gastrointestinal yol', metin: 'Gastrik staz, kabızlık ve bağırsak tıkanıklığı gastrointestinal girdiyi uyarabilir. Bu yolda dopamin ve serotonin yer alır. [[K8 C2 s. 81]]' }
    ] }]
  });

  function karar(S, blok) {
    const w = S.dar ? 360 : 640, orta = w / 2, sol = w / 4, sag = 3 * w / 4;
    const stil = { a: 'middle', c: 'b' };
    const dal = (x, ad, satirlar, etkin) => {
      const renk = etkin ? 'clin' : 'muted';
      return S.ok([ [orta + (x < orta ? -83 : 83), 75], [x, 75], [x, 168] ], { renk, w: etkin ? 3 : 1.5 })
        + S.t(x + (x < orta ? 27 : -25), 142, ad, { ...stil, renk })
        + S.kutu(x - 81, 170, 162, 80, { dolgu: etkin ? 'clin-soft' : 'paper', renk, yazi: satirlar });
    };
    return S.cizgi([ [orta, 15], [orta + 83, 75], [orta, 135], [orta - 83, 75], [orta, 15] ], { dolgu: 'basic-soft', renk: 'basic' })
      + S.t(orta, 71, ['Mevcut blok', 'sürüyor mu?'], stil)
      + dal(sol, 'Hayır', ['Ağrı ve dispneyi', 'değerlendir'], !blok)
      + dal(sag, 'Evet', ['Aşırı yük yoksa', 'derlenmeyi bekle'], blok);
  }

  VIZ.ag02b_olum = (el) => SEKIL.adim(el, {
    baslik: 'Yaşam desteği çekilirken ekstübasyon öncesi karar', vb: [640, 265], vbDar: [360, 265],
    adimlar: [
      { ad: 'Blok sürüyor', ciz: S => karar(S, true), metin: 'Blok, sıkıntının davranışsal belirtilerini örtebilir. Hasta için aşırı yük oluşturmadığı sürece ekstübasyondan önce nöromüsküler işlevin geri dönmesi beklenir. [[K8 C2 s. 85]]' },
      { ad: 'Blok yok', ciz: S => karar(S, false), metin: 'Ekstübasyon için paralizi başlatılmaz. Ağrı ve dispne için opioid, kaygı ve ajitasyon için benzodiazepin hastanın bulgularına göre kullanılır. [[K8 C2 s. 83, 85]]' }
    ]
  });

  VIZ.ag02b_pediatri = (el) => SEKIL.cizim(el, {
    baslik: 'Pediatrik palyatif bakım görüşmesi',
    giris: 'Görüşmede çocuğun sorusu, ebeveynin gözlemi ve klinisyenin değerlendirmesi farklı bilgiler sağlar. [[K8 C2 s. 85]]',
    gorunumler: [{ ad: 'Çocuk ve ailesi', resim: 'img/agri/02b-pediatri.webp', en: 1024, boy: 683, noktalar: [
      { x: 477, y: 248, ad: 'Çocuğun sorusu', metin: 'On yaşındaki bir çocuk ölüm sürecinin ayrıntılarını merak edebilir. Açıklamanın içeriğini çocuğun gelişim düzeyi belirler. [[K8 C2 s. 85]]' },
      { x: 211, y: 249, ad: 'Ebeveynin gözlemi', metin: 'Geriye dönük görüşmelerde ebeveynler ağrı, yorgunluk ve nefes darlığının çocuklarına ağır sıkıntı verdiğini bildirmiştir. [[K8 C2 s. 85]]' },
      { x: 836, y: 246, ad: 'Klinisyenin değerlendirmesi', metin: 'Çocuğun nörolojik belirtileri ve hastalığın belirsiz seyri bakım planına dahil edilir. [[K8 C2 s. 85]]' }
    ] }]
  });
})();
