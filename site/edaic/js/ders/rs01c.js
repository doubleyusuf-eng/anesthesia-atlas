(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = { a: 'middle', c: 'b' };
  const boyut = h => ({ vb: [520, h], vbDar: [330, h] });

  function secim(el, id, baslik, h, ciz, param) {
    const kayit = RS01C_OKUMA[id];
    return SEKIL.sahne(el, {
      ...boyut(h), baslik, param,
      secenek: { id: 'kip', ad: baslik, liste: kayit.map(([ad], i) => ({ ad, d: String(i) })) },
      ciz: (S, t, p) => ciz(S, Number(p.kip), p),
      metin: p => kayit[Number(p.kip)][1],
    });
  }

  function karar(S, girdi, sonuc) {
    const x = S.w / 2;
    return S.kutu(12, 8, S.w - 24, 50, { yazi: girdi, dolgu: 'basic-soft', renk: 'basic' }) +
      S.ok([ [x, 61], [x, 87] ], { renk: 'clin' }) +
      S.kutu(12, 91, S.w - 24, 56, { yazi: sonuc, dolgu: 'clin-soft', renk: 'clin' });
  }

  function zaman(el, id, baslik, basamaklar) {
    return SEKIL.adim(el, {
      ...boyut(193), baslik, oto: false,
      adimlar: RS01C_OKUMA[id].map(([ad, metin], i) => ({
        ad, metin, ciz(S) {
          const aralik = (S.w - 72) / (basamaklar.length - 1);
          let yol = S.cizgi([ [36, 174], [S.w - 36, 174] ], { renk: 'line' });
          basamaklar.forEach((_, j) => {
            yol += S.daire(36 + j * aralik, 174, i === j ? 8 : 5, {
              renk: i === j ? 'clin' : 'muted', dolgu: i === j ? 'clin' : 'paper',
            });
          });
          return karar(S, ...basamaklar[i]) + yol;
        },
      })),
    });
  }

  VIZ.rs01c_derinlik = el => secim(el, 'derinlik', 'Yanığın alt sınırı', 190, (S, i) => {
    const sol = 16, gen = S.w - 32;
    const alt = [49, 96, 144][i];
    return S.kutu(sol, 18, gen, 32, { yazi: 'Epidermis', dolgu: 'basic-soft', r: 2 }) +
      S.kutu(sol, 50, gen, 96, { yazi: 'Dermis', dolgu: 'clin-soft', r: 2 }) +
      S.kutu(sol + 15, 18, 34, alt - 18, { dolgu: 'warn-soft', renk: 'warn', r: 2 }) +
      S.ok([ [sol + 32, 21], [sol + 32, alt - 2] ], { renk: 'crit', w: 3 }) +
      S.t(S.w / 2, 177, ['I · Yüzeysel', 'II · Kısmi kalınlık', 'III · Tam kalınlık'][i], orta);
  });

  VIZ.rs01c_sok = el => zaman(el, 'sok', 'Majör yanıktan sonra dolaşım', [
    ['Şiddetli vazokonstriksiyon', ['İlk 30 dakikada debide', '%50’ye kadar düşüş']],
    ['Yeterli kristalloid replasmanı', ['48 saat içinde kardiyak işlevin', 'normale dönmesi']],
    ['İyileşmenin metabolik yükü', 'Hiperdinamik dolaşım'],
  ]);

  VIZ.rs01c_alan = el => secim(el, 'alan', 'Dokuzlar Kuralı', 211, (S, i) => {
    const bolgeler = ['Baş', 'Bir kol', 'Gövde', 'Bir bacak'];
    const yuzler = i ? ['%9 / %9', '%4,5 / %4,5', '%18 / %13', '%7 / %7'] :
      ['%4,5 / %4,5', '%4,5 / %4,5', '%18 / %18', '%9 / %9'];
    let c = S.t(16, 22, 'Bölge', { c: 'b' }) + S.t(S.w - 16, 22, 'Ön / arka', { a: 'end', c: 'b' });
    bolgeler.forEach((ad, j) => {
      const y = 51 + j * 30;
      c += S.t(16, y, ad) + S.t(S.w - 16, y, yuzler[j], { a: 'end' }) +
        S.cizgi([ [16, y + 8], [S.w - 16, y + 8] ], { renk: 'line', w: 1 });
    });
    return c + S.t(S.w / 2, 186, i ? 'Ayrıca her kalça %2,5' : 'Perine %1', orta);
  });

  VIZ.rs01c_hacim = el => secim(el, 'hacim', 'İlk günün hacmi ve süresi', 207, (S, i, p) => {
    const katsayi = i === 0 ? 4 : 2;
    const toplam = katsayi * p.alan;
    const birim = ' mL/kg';
    const w = S.w - 36, bolme = 18 + w / 3;
    return S.t(S.w / 2, 26, 'İlk gün: ' + katsayi + ' × ' + p.alan + ' = ' + toplam + birim, orta) +
      S.t(18, 60, 'Yaralanmadan sonra geçen süre') +
      S.kutu(18, 70, w / 3, 44, { yazi: '8 saat', renk: 'basic', dolgu: 'basic-soft', r: 2 }) +
      S.kutu(bolme, 70, 2 * w / 3, 44, { yazi: '16 saat', renk: 'clin', dolgu: 'clin-soft', r: 2 }) +
      S.t(18 + w / 6, 139, toplam / 2 + birim, orta) +
      S.t(bolme + w / 3, 139, toplam / 2 + birim, orta) +
      S.t(S.w / 2, 181, ['Plan tam verilirse ikinci gün', toplam / 2 + birim], orta);
  }, [{ id: 'alan', ad: 'İkinci ve üçüncü derece yanık alanı', min: 20, max: 100, adim: 1, deger: 20, birim: '%' }]);

  VIZ.rs01c_mesane = el => SEKIL.cizim(el, {
    baslik: 'Foley kateterinden transdüsere', giris: 'Kateterin drenaj hattından ayrılan yan bağlantısı basınç ölçümünü sağlar. [[K7 s. 1559]]',
    gorunumler: [{ ad: 'Dış bağlantılar', resim: 'img/resus/01c-mesane.webp', en: 1024, boy: 683,
      noktalar: [ [275, 247], [511, 195], [835, 245], [790, 555] ].map(([x, y], i) => {
        const [ad, metin] = RS01C_OKUMA.mesane[i];
        return { x, y, ad, metin };
      }),
    }],
  });

  VIZ.rs01c_hava = el => secim(el, 'hava', 'Muayeneden hava yolu kararına', 159, (S, i) => {
    const yollar = [
      ['Yüz veya burun kıllarında yanık', ['Sesi, solunumu ve bilinci değerlendir', 'Tek başına entübasyon gerektirmez']],
      ['Ses kısıklığı, dispne veya takipne', ['Acil hava yolu yönetimi', 'Ventilasyon ve oksijen']],
      [['Duman inhalasyonu', 've bilinç değişikliği'], ['CO ve siyanürü düşün', 'Entübasyon ve yüksek oksijen']],
    ];
    return karar(S, ...yollar[i]);
  });

  VIZ.rs01c_dusme = el => secim(el, 'dusme', 'Yaşlı hastada düşme öyküsü', 159, (S, i) => {
    const yollar = [
      ['Ayakta durma yüksekliğinden düşme', ['Kafa içi kanama, kırık', 'veya büyük damar yaralanması']],
      ['Yaralanma şiddeti eşleştirildiğinde', ['65 yaş üzerinde ölüm riski', 'bazı çalışmalarda iki kat']],
      ['Oral antikoagülan kullanımı', ['Daha düşük GKS', '30 günlük ölüm riskini öngörür']],
    ];
    return karar(S, ...yollar[i]);
  });

  VIZ.rs01c_triyaj = el => secim(el, 'triyaj', 'Başvuru yükü ve kurum kapasitesi', 159, (S, i) =>
    i === 0 ? karar(S, 'Aynı olaydan birden fazla başvuru', ['Kaynakları kısa süreli kaydır', 'Olağan işleyiş sürebilir']) :
      karar(S, ['Başvurular kullanılabilir', 'kaynağı aşıyor'], ['Triyaj ve merkezler arası yönlendirme', 'Elektif cerrahide kesinti']));

  VIZ.rs01c_vaka = el => zaman(el, 'vaka', 'Abdominal travmada karar anları', [
    [ ['60/34 mmHg', 'FAST ile serbest sıvı'], ['Cerrah ve kan hazır', 'Hızlı seri indüksiyon']],
    ['Laparotomide dolaşım çöküşü', ['Kanama kontrolü ve 1:1:1', 'Sistolik 82 mmHg ile eksplorasyon']],
    [ ['Hb 7,0 g/dL', 'Hiperkoagülasyon'], ['Eritrosit : plazma : trombosit', '3:1:1']],
    [ ['Kanama kontrol altında', 'Sistolik basınç 70 mmHg'], ['TEG normal, Hb 10,0 g/dL', 'Olguda düşük doz vazopresör']],
  ]);
})();
