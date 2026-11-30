(function () {
  'use strict';
  const VIZ = window.VIZ;

  // Puanlar ayrık olduğundan iki puan arasında risk kestirimi yapılmaz.
  function riskGrafigi(modeller, baslik) {
    const satirSayisi = Math.max(...modeller.map(m => m.risk.length));
    return {
      baslik, vb: [640, 300], vbDar: [360, 310],
      secenek: { id: 'model', ad: 'Risk modeli', liste: modeller.map(m => ({ d: m.ad, ad: m.ad })) },
      x: { min: 0, max: 100, ad: 'Tahmini risk (%)', adimlar: [0, 20, 40, 60, 80, 100] },
      y: { min: 0, max: satirSayisi, ad: 'Puan' },
      ek(S, p, X, Y) {
        const model = modeller.find(m => m.ad === p.model);
        const aralik = satirSayisi / model.risk.length;
        const yukseklik = (Y(0) - Y(aralik)) * 0.54;
        return model.risk.map((risk, puan) => {
          const y = Y(satirSayisi - (puan + 0.5) * aralik);
          return S.t(X(0) - 10, y + 5, String(puan), { a: 'end', c: 'b' })
            + `<rect x="${X(0)}" y="${y - yukseklik / 2}" width="${X(risk) - X(0)}" height="${yukseklik}" rx="3" fill="${S.renk(model.renk)}"/>`
            + S.t(X(risk) + 6, y + 5, '%' + risk, { c: 'b k' });
        }).join('');
      },
      okuma(p) {
        return modeller.find(m => m.ad === p.model).metin;
      }
    };
  }

  VIZ.lt09_risk = (el) => SEKIL.grafik(el, riskGrafigi([
    { ad: 'Apfel · PONV', risk: [10, 20, 40, 60, 80], renk: 'basic',
      metin: 'Ameliyat sonrası bulantı ve kusma riski iki Apfel puanında yaklaşık %40, dört puanda %80’dir. [[L10 s. 2]]' },
    { ad: 'Apfel · PDNV', risk: [10, 20, 30, 50, 60, 80], renk: 'clin',
      metin: 'Taburculuk sonrası risk, derlenme ünitesindeki opioid kullanımı ve bulantıyı da içeren ayrı bir skorla hesaplanır. [[L10 s. 3]] Bu modelde iki puanın karşılığı yaklaşık %30’dur. [[L10 s. 2]]' }
  ], 'Erişkinde Apfel puanı ve tahmini risk'));

  VIZ.lt09_azalt = (el) => SEKIL.cizim(el, {
    baslik: 'Anestezi idamesinde değiştirilebilir riskler',
    giris: 'Pompadaki enjektörü veya sıvı torbasını seçin. [[L10 s. 3–4]]',
    gorunumler: [{ ad: 'İnfüzyon düzeneği', resim: 'img/literatur/09-idame.webp', en: 1024, boy: 525,
      noktalar: [
        { x: 333, y: 376, ad: 'Propofol enjektörü', metin: 'Propofolle total intravenöz anestezide PONV riski, volatil anesteziye bir 5-HT₃ antagonisti veya droperidol eklenmesiyle elde edilen riske benzerdir (A1). [[L10 s. 3]]' },
        { x: 870, y: 184, ad: 'Kristalloid torbası', metin: 'Ek intravenöz kristalloid verilmesi PONV riskini azaltır (A1). [[L10 s. 4]]' }
      ] }]
  });

  // İki seçenekte de karar ve her iki sonuç görünür. Seçili olgu kendi yolunu vurgular.
  function kararAgaci(baslik, soru, dallar) {
    return {
      baslik, vb: [640, 240], vbDar: [360, 244], oto: false,
      adimlar: dallar.map((dal, secim) => ({
        ad: dal.ad, metin: dal.metin,
        ciz(S) {
          const orta = S.w / 2;
          const karar = [ [orta, 8], [orta + 93, 55], [orta, 102], [orta - 93, 55], [orta, 8] ];
          let svg = S.cizgi(karar, { renk: 'basic', dolgu: 'basic-soft' })
            + S.t(orta, 51, soru, { a: 'middle', c: 'b' });
          dallar.forEach((d, i) => {
            const x = S.w * (i ? 0.75 : 0.25);
            const renk = i === secim ? 'clin' : 'muted';
            const genislik = S.dar ? 166 : 244;
            svg += S.ok([ [orta, 103], [orta, 119], [x, 119], [x, 164] ], { renk, w: i === secim ? 3 : 1.5 })
              + S.t(x + (i ? -12 : 12), 148, d.yanit, { a: i ? 'end' : 'start', renk, c: 'b' })
              + S.kutu(x - genislik / 2, 168, genislik, 65, { yazi: d.eylem, renk,
                dolgu: i === secim ? 'clin-soft' : 'paper', yc: 'b k', w: i === secim ? 3 : 1 });
          });
          return svg;
        }
      }))
    };
  }

  VIZ.lt09_koru = (el) => SEKIL.adim(el, kararAgaci('Risk taşıyan erişkinde profilaksi', ['En az üç', 'risk etkeni?'], [
    { ad: '1–2 etken', yanit: 'Hayır', eylem: ['İki ajan ver', 'Riski azalt'],
      metin: 'Bir veya iki risk etkeninde iki antiemetik ve başlangıç riskini azaltan önlemler birlikte uygulanır. [[L10 s. 8]]' },
    { ad: '≥3 etken', yanit: 'Evet', eylem: ['Üç veya dört ajan', 'Riski en aza indir'],
      metin: 'Kılavuz algoritması üç veya dört ajan gösterir. [[L10 s. 8]] Ek ajanların kanıtı sınırlıdır. [[L10 s. 6]] Değiştirilebilir risklerin azaltılması özellikle önemlidir. [[L10 s. 6–7]]' }
  ]));

  VIZ.lt09_tedavi = (el) => SEKIL.adim(el, kararAgaci('PONV geliştiğinde kurtarma seçimi', ['Profilaksi', 'aldı mı?'], [
    { ad: 'Profilaksi almış', yanit: 'Evet', eylem: ['Farklı sınıftan', 'antiemetik ver'],
      metin: 'Profilaksi başarısızsa farklı bir sınıf seçilir. [[L10 s. 7]] Alternatif yoksa ve altı saatten uzun süre geçtiyse 5-HT₃ antagonisti veya bütirofenonun ikinci dozu düşünülebilir. [[L10 s. 7]] Uzun etkili palonosetron, aprepitant ve fosaprepitant PACU’da yinelenmez. [[L10 s. 7]]' },
    { ad: 'Profilaksi almamış', yanit: 'Hayır', eylem: ['Ondansetron veya', 'droperidol ver'],
      metin: 'Önceden antiemetik almayan hastada ondansetron 4–8 mg veya droperidol 1–1,25 mg etkili kurtarma seçenekleridir (A3). [[L10 s. 7]]' }
  ]));

  VIZ.lt09_cocuk = (el) => SEKIL.grafik(el, riskGrafigi([
    { ad: 'VPOP', risk: [5, 6, 13, 21, 36, 48, 52], renk: 'basic',
      metin: 'VPOP modelinde yaşın puan ağırlığı değişir. [[L10 s. 9]] Üç puanda tahmini postoperatif kusma riski %21’dir. [[L10 s. 9]]' },
    { ad: 'POVOC', risk: [9, 10, 30, 55, 70], renk: 'clin',
      metin: 'POVOC modelinde dört ölçütün her biri bir puan getirir. [[L10 s. 9]] Üç puanda tahmini postoperatif kusma riski %55’tir. [[L10 s. 9]]' }
  ], 'Çocukta puana göre postoperatif kusma riski'));

  VIZ.lt09_kurum = (el) => SEKIL.cizim(el, {
    baslik: 'Derlenmede kurtarmaya erişim',
    giris: 'Derlenme alanında semptomu, bakım ekibini ve kurtarma ilacına erişimi inceleyin. [[L10 s. 7–8, 11]]',
    gorunumler: [{ ad: 'Derlenme alanı', resim: 'img/literatur/09-derlenme.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 275, y: 301, ad: 'Semptomun fark edilmesi', metin: 'Profilaksiye rağmen derlenmede bulantı veya kusma gelişen hastanın zamanında kurtarma tedavisine erişmesi sağlanır. [[L10 s. 7, 11]]' },
        { x: 572, y: 193, ad: 'Bakım ekibi', metin: 'Kurtarma ajanını seçerken ekip daha önce uygulanan profilaksinin sınıfını ve veriliş zamanını dikkate alır. [[L10 s. 7]]' },
        { x: 891, y: 279, ad: 'Kurtarma ilacına erişim', metin: 'Kurum, multimodal profilaksinin yanı sıra zamanında kurtarma tedavisini de bakım yoluna dahil eder. [[L10 s. 11]]' }
      ] }]
  });
})();
