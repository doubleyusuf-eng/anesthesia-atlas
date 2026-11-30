(function () {
  'use strict';
  const VIZ = window.VIZ;

  // İki olguyu aynı ağaçta tutarak yalnız seçilen yolu vurgula.
  function dallar(S, soru, sonuclar, secili) {
    const orta = S.w / 2;
    const yariEn = S.dar ? 130 : 156;
    const karar = [ [orta, 8], [orta + yariEn, 68], [orta, 128], [orta - yariEn, 68], [orta, 8] ];
    let svg = S.cizgi(karar, { dolgu: 'basic-soft', renk: 'basic' })
      + S.t(orta, 64, soru, { a: 'middle', c: 'b' });
    sonuclar.forEach((satirlar, i) => {
      const x = S.w * (i ? 0.745 : 0.255);
      const y = 128 - Math.abs(x - orta) * 60 / yariEn;
      const sec = i === secili;
      const renk = sec ? 'accent' : 'muted';
      svg += S.ok([ [x, y], [x, 168] ], { renk, w: sec ? 3.5 : 1.6 })
        + S.t(x + 8, 149, i ? 'Hayır' : 'Evet', { c: 'b k', renk })
        + S.kutu(x - S.w * 0.233, 174, S.w * 0.466, 62, { renk, dolgu: sec ? 'accent-soft' : 'paper' })
        + S.t(x, 201, satirlar, { a: 'middle', c: sec ? 'b k' : 'k' });
    });
    return svg;
  }

  function olgular(soru, sonuclar, olgu) {
    return {
      baslik: soru.join(' '), vb: [600, 249], vbDar: [360, 249], oto: false,
      adimlar: olgu.map(([ad, metin], i) => ({
        ad, metin, ciz: (S) => dallar(S, soru, sonuclar, i)
      }))
    };
  }

  VIZ.lt06_anemi = (el) => SEKIL.grafik(el, {
    baslik: 'Anemi tedavisi için ayrılan süre',
    vb: [620, 245], vbDar: [360, 260],
    x: { min: 0, max: 8, ad: 'Tedavi başlangıcından itibaren hafta', adimlar: [0, 1, 2, 3, 8] },
    y: { min: 0, max: 3, ad: '' },
    secenek: { id: 'yol', ad: 'Tedavi yolu', liste: [
      { d: 'iv', ad: 'Parenteral uyarım' }, { d: 'oral', ad: 'Oral demir' }
    ] },
    ek(S, p, X, Y) {
      const araliklar = [
        { ad: 'Parenteral uyarım', id: 'iv', alt: 1, ust: 2, y: 2 },
        { ad: 'Oral düzeltme', id: 'oral', alt: 3, ust: 8, y: 0.65 }
      ];
      return araliklar.map((a) => {
        const etkin = p.yol === a.id;
        const renk = etkin ? 'accent' : 'muted';
        const y = Y(a.y);
        return S.t(X(0) + 6, y - 21, a.ad + ' · ' + a.alt + '–' + a.ust + ' hafta', { c: etkin ? 'b' : 'k', renk })
          + S.cizgi([ [X(a.alt), y], [X(a.ust), y] ], { renk, w: etkin ? 8 : 3 })
          + [a.alt, a.ust].map((v) => S.daire(X(v), y, 5, { renk, dolgu: 'paper' })).join('');
      }).join('');
    },
    okuma: (p) => p.yol === 'iv'
      ? 'Komplike olmayan anemide parenteral eritropoez uyarımından sonra 1–2 hafta ayrılması önerilir (2C). [[L04 s. 5]]'
      : 'Demir eksikliği anemisinin oral tedavisinde ve karmaşık anemi nedenlerinde 3–8 hafta gerekebilir (2C). [[L04 s. 5]]'
  });

  VIZ.lt06_antitrombotik = (el) => SEKIL.adim(el, olgular(
    ['Kreatinin klirensi', '>50 mL/dk mı?'],
    [ ['Son dozdan sonra', '3 gün bekle'], ['Son dozdan sonra', '5 gün bekle'] ],
    [ ['Klirens >50', 'Orta veya yüksek kanama riskli girişimde dabigatranın son dozundan sonra 3 gün beklenir. Köprüleme önerilmez (1C). [[L04 s. 6]]'],
      ['Klirens 30–50', 'Kreatinin klirensi 30–50 mL/dk ise son doz ile orta veya yüksek kanama riskli girişim arasında 5 gün bırakılır. Köprüleme önerilmez (1C). [[L04 s. 6]]'] ]
  ));

  VIZ.lt06_komorbid = (el) => SEKIL.adim(el, olgular(
    ['Faktör inhibitörü', 'var mı?'],
    [ ['rFVIIa veya', 'aktive PCC'], ['Eksik faktörün', 'konsantresi'] ],
    [ ['İnhibitör var', 'İnhibitörlü hemofilide rekombinant aktive faktör VII veya aktive protrombin kompleks konsantresi düşünülür (2C). [[L04 s. 6]]'],
      ['İnhibitör yok', 'Hemofili A veya B’de majör kanama ya da majör cerrahi için plazma kaynaklı veya rekombinant faktör konsantresiyle replasman önerilir (1C). [[L04 s. 6]]'] ]
  ));

  VIZ.lt06_kalp_ort = (el) => SEKIL.cizim(el, {
    baslik: 'Trokanterik femur kırığının intramedüller tespiti',
    giris: 'Kırık hattı ile implantın kemik içindeki seyrini noktalar üzerinden inceleyin. [[L04 s. 7]]',
    gorunumler: [{ ad: 'Önden kesit', resim: 'img/literatur/06-kalca.webp', en: 1024, boy: 1536,
      noktalar: [
        { x: 452, y: 593, ad: 'Trokanterik kırık hattı', metin: 'Kılavuz, perioperatif komplikasyonları azaltmak için kalça kırığının 48 saat içinde tedavisini önerir (1B). [[L04 s. 7]]' },
        { x: 590, y: 835, ad: 'İntramedüller çivi', metin: 'Trokanterik femur kırığında proksimal intramedüller çivileme kan kaybını azaltabilir (1B). [[L04 s. 7]]' },
        { x: 325, y: 283, ad: 'Femur başına uzanan vida', metin: 'Çizimde proksimal tespit, femur boynunu geçerek başın içinde sonlanır. [[L04 s. 7]]' }
      ] }]
  });

  VIZ.lt06_visseral_gis = (el) => SEKIL.cizim(el, {
    baslik: 'Özofagus varisinde endoskopik bant ligasyonu',
    giris: 'Genişlemiş ven ile bandın kavradığı varisi karşılaştırın. [[L04 s. 8]]',
    gorunumler: [{ ad: 'Endoskopik bakış', resim: 'img/literatur/06-varis.webp', en: 1024, boy: 683,
      kirp: [156, 0, 708, 683], noktalar: [
        { x: 245, y: 281, ad: 'Özofagus varisi', metin: 'Akut varis kanamasında erken girişimsel endoskopiyle birlikte splanknik vazokonstriksiyon sağlayan ilaç önerilir (1B). [[L04 s. 8]]' },
        { x: 730, y: 422, ad: 'Ligasyon bandı', metin: 'Sirozda varis kanamasının ikincil profilaksisinde endoskopik bant ligasyonu beta blokerle birlikte önerilir (1C). [[L04 s. 8]]' },
        { x: 690, y: 380, ad: 'Bantlanmış varis', metin: 'İlaç ve bant ligasyonuyla ilk kanama kontrolü sağlandıktan sonra seçilmiş yüksek riskli siroz hastalarında endoskopiden sonraki 72 saat içinde TIPS düşünülebilir (2C). [[L04 s. 8]]' }
      ] }]
  });

  VIZ.lt06_obst_masif = (el) => SEKIL.adim(el, olgular(
    ['Hipofibrinojenemi', 'gösterildi mi?'],
    [ ['Fibrinojen', 'replasmanı yap'], ['Ampirik fibrinojen', 'verme'] ],
    [ ['Eksiklik belgeli', 'Devam eden postpartum kanamada hipofibrinojenemi saptanırsa fibrinojen replasmanı önerilir (1B). [[L04 s. 9]]'],
      ['Eksiklik gösterilmedi', 'Pre-emptif fibrinojen önerilmez. Kanama sürerken fibrinojen >2 g/L veya FIBTEM A5 >12 mm ise replasman endikasyonu yoktur (1B). [[L04 s. 9]]'] ]
  ));
})();
