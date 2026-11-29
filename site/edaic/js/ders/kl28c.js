(function () {
  'use strict';

  // Sayfada basılı kalan okuma sırasını ve kaynakları etkileşimli görünümde de kullan.
  function dallar(el) {
    return Array.from(el.querySelectorAll('.kl28c-dal'), dal => ({
      ad: dal.querySelector('b').textContent,
      yol: Array.from(dal.querySelectorAll('li'), li => li.textContent),
      kaynak: dal.querySelector('span').innerHTML,
      metin: dal.querySelector('p').innerHTML,
    }));
  }

  function satirlaraAyir(metin, sinir) {
    const satirlar = [''];
    for (const kelime of metin.split(' ')) {
      const son = satirlar.length - 1;
      const aday = [satirlar[son], kelime].filter(Boolean).join(' ');
      if (satirlar[son] && aday.length > sinir) satirlar.push(kelime);
      else satirlar[son] = aday;
    }
    return satirlar.map(s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;'));
  }

  function akis(S, yol) {
    const genislik = S.w - 24;
    return yol.map((metin, i) => {
      const y = 6 + 78 * i;
      const bag = i ? S.ok([ [S.w / 2, y - 21], [S.w / 2, y - 2]], { renk: 'muted' }) : '';
      return bag + S.kutu(12, y, genislik, 54, {
        yazi: satirlaraAyir(metin, S.dar ? 29 : 42),
        dolgu: ['chip', 'paper', 'clin-soft'][i],
        renk: i === 2 ? 'clin' : 'line',
      });
    }).join('');
  }

  function kur(el, baslik) {
    const secimler = dallar(el);
    return SEKIL.sahne(el, {
      baslik, vb: [480, 224], vbDar: [320, 224],
      secenek: { id: 'dal', ad: baslik, liste: secimler.map((s, i) => ({ d: String(i), ad: s.ad })) },
      ciz: (S, t, p) => akis(S, secimler[p.dal].yol),
      metin: p => secimler[p.dal].kaynak + ' ' + secimler[p.dal].metin,
    });
  }

  VIZ.kl28c_hava = el => kur(el, 'Solunum sesi ve hava yolu açıklığı');
  VIZ.kl28c_vent = el => kur(el, 'Solunum örüntüsü ve ventilasyon desteği');
  VIZ.kl28c_oks = el => kur(el, 'Oksijen yanıtı ve ventilasyon desteği');
  VIZ.kl28c_dusuk = el => kur(el, 'Hipotansiyona eşlik eden bulgu ve ilk müdahale');
  VIZ.kl28c_yuksek = el => kur(el, 'Hipertansiyonun şiddetine göre yaklaşım');
  VIZ.kl28c_ritim = el => kur(el, 'Ritim bozukluğu ve tetikleyiciler');
  VIZ.kl28c_kriz = el => kur(el, 'Tiroid fırtınasında tedavi hedefleri');
  VIZ.kl28c_vaka = el => SEKIL.adim(el, {
    baslik: 'Femur kırığı vakasında klinik seyir', vb: [480, 224], vbDar: [320, 224], oto: false,
    adimlar: dallar(el).map(s => ({
      ad: s.ad, metin: s.kaynak + ' ' + s.metin, ciz: S => akis(S, s.yol),
    })),
  });

  VIZ.kl28c_cihaz = el => SEKIL.cizim(el, {
    baslik: 'Oral ve nazal hava yolları',
    giris: 'Çeneyi öne alma ve başı geriye eğme manevrasına oral veya nazal hava yolu eklenebilir. [[K7 s. 2440]]',
    gorunumler: [{ ad: 'Cihazlar', resim: 'img/klinik/28c-hava-yollari.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 344, y: 278, ad: 'Oral hava yolu', metin: 'Oral hava yolu dilin geriye düşmesine bağlı tıkanmayı giderebilir ve glottise kadar açıklık sağlayabilir. [[K7 s. 2439–2440]]' },
        { x: 740, y: 275, ad: 'Nazal hava yolu', metin: 'Uyanmakta olan hasta özellikle lidokainli kaydırıcıyla nazal yolu daha iyi tolere edebilir ve ısırmaya bağlı diş travması olasılığı azalabilir. [[K7 s. 2440]]' },
      ] }],
  });
  VIZ.kl28c_pozisyon = el => SEKIL.cizim(el, {
    baslik: 'Yarı oturur pozisyonda desteklenen hasta',
    giris: 'Yarı oturur pozisyon derlenmede fonksiyonel rezidüel kapasitenin korunmasına yardımcı olur. [[K7 s. 2444]]',
    gorunumler: [{ ad: 'Yandan', resim: 'img/klinik/28c-yari-oturur.webp', en: 1024, boy: 525,
      noktalar: [
        { x: 284, y: 172, ad: 'Yükseltilmiş gövde', metin: 'Üst karın ve göğüs cerrahisinden sonra daha belirgin azalan fonksiyonel rezidüel kapasiteyi korumak için yarı oturur pozisyon yardımcıdır. [[K7 s. 2444]]' },
        { x: 176, y: 199, ad: 'Eğimli sırt desteği', metin: 'Burada amaç akciğer hacmini korumaktır. [[K7 s. 2444]] Akciğer grafisi çekileceğinde kitap mümkünse hastanın dik oturmasını önerir. [[K7 s. 2445]]' },
      ] }],
  });
})();
