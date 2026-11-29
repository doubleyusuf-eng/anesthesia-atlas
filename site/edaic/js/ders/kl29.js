(function () {
  'use strict';
  const VIZ = window.VIZ;
  const alan = { vb: [560, 232], vbDar: [320, 232] };
  const kutu = (S, x, y, w, h, metin, etkin) => S.kutu(x, y, w, h, {
    yazi: metin, dolgu: etkin ? 'clin-soft' : 'paper', renk: etkin ? 'clin' : 'line',
  });

  // Her seçim farklı bir gözlem, doğrulama veya sonuç yolunu açar.
  function yol(S, satirlar) {
    const x = S.w / 2;
    return satirlar.map((metin, i) => {
      const y = 7 + i * 79;
      const ok = i ? S.ok([ [x, y - 22], [x, y - 2] ], { renk: 'clin' }) : '';
      return ok + kutu(S, 12, y, S.w - 24, 55, metin, i === satirlar.length - 1);
    }).join('');
  }

  function secimli(el, id, baslik, yollar) {
    const dallar = KL29_SEKIL[id];
    return SEKIL.sahne(el, {
      ...alan, baslik,
      secenek: { id: 'dal', ad: baslik, liste: dallar.map(([ad], i) => ({ ad, d: String(i) })) },
      ciz: (S, t, p) => yol(S, yollar[p.dal]),
      metin: p => dallar[p.dal][1],
    });
  }

  VIZ.kl29_kanit = el => secimli(el, 'kanit', 'Güvenlik kaygısından araştırma sonucuna', [
    ['Spinal sonrası iki parapleji', '10.098 hastanın izlemi', ['Bir ağır kalıcı sekel', 'Tanı: spinal menenjiyom']],
    ['Karaciğer hasarı kaygısı', 'Dönemin ajanlarıyla karşılaştırma', ['Görece güvenli', 'Özgül hepatit sorusu açık']],
    ['Ventilasyon aksilikleri', ['Temel izlem standardı', 'Ekshale gazda karbondioksit'], ['Daha az beyin hasarı veya ölüm', 'Standartlarla ilişkili gözlem']],
  ]);

  VIZ.kl29_sistem = el => secimli(el, 'sistem', 'Hata hangi düzeyde inceleniyor?', [
    ['Performans hatası', 'Çalışanın performansına odaklan', 'Eğitim ve bireysel denetim'],
    ['Performans hatası', 'Katkıda bulunan etkenleri bul', ['Süreci değiştir', 'İstenmeyen değişkenliği azalt']],
  ]);

  VIZ.kl29_protokol = el => secimli(el, 'protokol', 'Girişime göre güvenlik kontrolü', [
    ['Hasta · işlem · bölge · hekim', 'Onam · donanım · görüntüler', ['Profilaksi gerekiyor mu?', 'Doğru antibiyotik ve zaman']],
    ['İlk blok öncesi duraklama', 'İkinci blok için yeni pozisyon', 'Tekrar dur ve doğrula'],
    ['Her kateter öncesi kontrol', ['El hijyeni · bariyerler', 'Klorheksidin · steril örtüler'], ['Demette daha az eksik', 'Enfeksiyon sıklığı azalabilir']],
  ]);

  VIZ.kl29_iletisim = el => secimli(el, 'iletisim', 'Hangi bilgi hangi hatayı önler?', [
    ['Perfüzyon sonlandı', 'Protamin başladığını ekibe bildir', ['Pompa aspiratörünü kullanma', 'Ek heparinsiz perfüzyona dönme']],
    ['Planlanan ameliyat', 'Doğru ve eksiksiz bildirim', ['Uygun cerrahi aletlerin hazırlığı', 'Uygun bölgesel anestezi']],
    ['Ekip üyesinin güvenlik kaygısı', 'Kaygıyı dile getirme', 'Zararı önlemek için işlemi durdurma'],
  ]);

  VIZ.kl29_olcum = el => secimli(el, 'olcum', 'Ölçümün niteliği', [
    ['Cerrahi bakım', ['Cerrahi alan enfeksiyonu', 'Perioperatif ölüm'], 'Hastada gözlenen sonuç'],
    ['Ameliyat öncesi profilaksi', 'Antibiyotiğin seçimi ve zamanı', 'Anestezi için dolaylı gösterge'],
    ['Kolorektal cerrahi sonrası', 'Derlenme ünitesinde sıcaklık', 'Anestezi için dolaylı gösterge'],
  ]);

  VIZ.kl29_bildirim = el => SEKIL.adim(el, {
    ...alan, baslik: 'Kitapta anlatılan PQRS zaman çizelgesi', oto: false,
    adimlar: KL29_SEKIL.bildirim.map(([ad, metin]) => ({ ad, metin })),
    ortak(S, etkin) {
      const etiket = ['Bildirim yapanlara prim', 'Zorunlu bildirim', 'Bildirmeyene %0,5 kesinti'];
      const x = 38;
      return S.ok([ [x, 30], [x, 201] ], { renk: 'muted' }) + etiket.map((ad, i) => {
        const y = 38 + i * 77;
        return S.daire(x, y, i === etkin ? 9 : 5, { dolgu: i === etkin ? 'clin' : 'paper', renk: 'clin' }) +
          kutu(S, x + 22, y - 28, S.w - x - 35, 56, [KL29_SEKIL.bildirim[i][0], ad], i === etkin);
      }).join('');
    },
  });

  VIZ.kl29_pdsa = el => SEKIL.adim(el, {
    vb: [560, 248], vbDar: [320, 248], baslik: 'PDSA çevriminde etkin basamak', oto: false,
    adimlar: KL29_SEKIL.pdsa.map(([ad, metin]) => ({ ad, metin })),
    ortak(S, etkin) {
      const w = (S.w - 50) / 2;
      const sag = S.w - w - 6;
      const ust = 30, alt = 151, h = 62;
      const yerler = [ [6, ust], [sag, ust], [sag, alt], [6, alt] ];
      const solX = 6 + w / 2, sagX = sag + w / 2;
      const oklar = [
        [ [6 + w, ust + h / 2], [sag - 2, ust + h / 2] ],
        [ [sagX, ust + h], [sagX, alt - 2] ],
        [ [sag, alt + h / 2], [8 + w, alt + h / 2] ],
        [ [solX, alt], [solX, ust + h + 2] ],
      ];
      const adlar = [ ['Planla', 'Hedef ve ölçüt'], ['Uygula', 'Değişikliği dene'], ['İncele', 'Sonucu ölç'], ['Harekete geç', 'Planı geliştir'] ];
      return yerler.map(([x,y], i) =>
        S.ok(oklar[i], { renk: i === etkin ? 'clin' : 'muted', w: i === etkin ? 3 : 1.5 }) +
        kutu(S, x, y, w, h, adlar[i], i === etkin)).join('');
    },
  });
})();
