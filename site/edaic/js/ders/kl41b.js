(function () {
  'use strict';
  const VIZ = window.VIZ;

  // Dikey yol bir sonraki soruya, sağ dal kararın sonucuna gider.
  function kararAgaci(el, baslik, kararlar, son, yollar) {
    return SEKIL.adim(el, {
      baslik, vb: [570, 320], vbDar: [370, 320], oto: false,
      ortak(S, secim) {
        const x = S.dar ? 100 : 165;
        const sag = S.dar ? 289 : 432;
        const dalEn = S.dar ? 152 : 215;
        const yariEn = S.dar ? 94 : 137;
        const renk = 'accent';
        let svg = '';
        kararlar.forEach((k, i) => {
          const y = 50 + i * 118;
          const etkin = i <= secim;
          const dal = i === secim;
          svg += S.cizgi([ [x, y - 43], [x + yariEn, y], [x, y + 43], [x - yariEn, y], [x, y - 43] ],
            { renk: etkin ? renk : 'line', dolgu: etkin ? 'accent-soft' : 'paper' });
          svg += S.t(x, y - 3, k.soru, { a: 'middle', c: 'b k', lh: 14 });
          // Küçük ekranda kol etiketleri okun üstünde durur.
          const giris = sag - dalEn / 2;
          svg += S.ok([ [x + yariEn, y], [giris, y] ], { renk: dal ? renk : 'muted' });
          svg += S.t(giris + 8, y - 28, k.dal, { renk: dal ? renk : 'muted', c: 'k' });
          svg += S.kutu(giris, y - 21, dalEn, 42, { yazi: k.sonuc, yc: 'b k', lh: 14,
            renk: dal ? renk : 'line', dolgu: dal ? 'accent-soft' : 'paper' });
          const alt = i === 0 ? y + 75 : 265;
          svg += S.ok([ [x, y + 44], [x, alt] ], { renk: secim > i ? renk : 'muted' });
          svg += S.t(x + 9, (y + 44 + alt) / 2 + 4, k.devam, { c: 'k' });
        });
        return svg + S.kutu(x - yariEn, 265, 2 * yariEn, 43, { yazi: son, yc: 'b k', lh: 14,
          renk: secim === 2 ? renk : 'line', dolgu: secim === 2 ? 'accent-soft' : 'paper' });
      },
      adimlar: yollar.map(([ad, metin]) => ({ ad, metin }))
    });
  }

  VIZ.kl41b_vekil = (el) => kararAgaci(el, 'Vekil onayının sınırı', [
    { soru: ['Mahkeme kararı', 'gerekli mi?'], dal: 'Evet', sonuc: ['Mahkeme emrini', 'doğrula'], devam: 'Hayır' },
    { soru: ['Atanmış sağlık', 'vekili var mı?'], dal: 'Evet', sonuc: ['Vekâlet yetkisini', 'doğrula'], devam: 'Hayır' }
  ], ['Yerel yasal sıraya göre', 'yetkili yakını belirle'], [
    ['Mahkeme', 'Hasta kendi adına karar veremiyorsa önce işlem için vekil onayının yeterli olup olmadığını araştırın. Birçok eyalette kısırlaştırma ve EKT mahkeme incelemesi gerektirir. [[K8 C1 s. 282]]'],
    ['Atanmış vekil', 'Mahkemece atanmış vasinin yetkisini kontrol edin. Sağlık vekâletnamesi, aile yakınlığına dayanan yetkinin önüne geçer. [[K8 C1 s. 282]]'],
    ['Aile', 'Yakınlık sırası ve aynı sıradaki kişilerin anlaşması yerel hukuka göre değerlendirilir. Karara hastanın değerleri yön verir. [[K8 C1 s. 282]]']
  ]);

  VIZ.kl41b_dnar = (el) => kararAgaci(el, 'Hasta ile kararlaştırılan perioperatif DNAR planı', [
    { soru: ['Tüm girişimleri', 'kabul ediyor mu?'], dal: 'Evet', sonuc: ['Askıya alma', 'anlaşmasını yaz'], devam: 'Hayır' },
    { soru: ['Bazı girişimleri', 'kabul ediyor mu?'], dal: 'Evet', sonuc: ['Kabul edilen', 'işlemleri yaz'], devam: 'Hayır' }
  ], ['DNAR kararını sürdür'], [
    ['Askıya alma', 'Hasta, beklenen yararları ve olası sonuçları değerlendirdikten sonra perioperatif resüsitasyonu kabul edebilir. Ekip görüşmenin sonucunu bilmelidir. [[K8 C1 s. 282–283]]'],
    ['Sınırlama', 'Entübasyon, vazoaktif ilaç, doğru akım şoku ve göğüs basısını ayrı ayrı konuşun. Anlaşmanın kapsamını ve iyileşme olmazsa uygulanacak sınırları kaydedin. [[K8 C1 s. 282–283]]'],
    ['Sürdürme', 'Hasta resüsitasyon istemiyorsa direktifi koruyun. Yarar beklenen izlem ve rutin anestezi desteği kendi amaçlarına göre değerlendirilir. [[K8 C1 s. 283]]']
  ]);

  VIZ.kl41b_yasamsonu = (el) => SEKIL.cizim(el, {
    baslik: 'Destek çekilirken konforun sürdürülmesi',
    giris: 'Her cihazın hangi bakım hedefine hizmet ettiğini inceleyin. [[K8 C1 s. 284]]',
    gorunumler: [{ ad: 'Yatak başı', resim: 'img/klinik/41b-destek.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 410, y: 96, ad: 'Ventilatör', metin: 'Solunum desteğine bağımlılık, bilinç ve hastanın istekleri çekilme planını belirler. Aileyi gözleyebileceği değişikliklere hazırlayın. [[K8 C1 s. 284]]' },
        { x: 708, y: 215, ad: 'İnfüzyon pompası', metin: 'Ventilasyon çekilirken ağrı ve dispne tedavisi sürer. Dayanılmaz yakınmalarda sürekli sedasyon ayrıca hasta veya uygun vekille görüşülür. [[K8 C1 s. 284]]' }
      ] }]
  });

  VIZ.kl41b_cied = (el) => SEKIL.cizim(el, {
    baslik: 'İmplante edilebilir kardiyoverter defibrilatör',
    giris: 'ICD üzerinde yaşam sonu görüşmesine konu olan tedaviyi inceleyin. [[K8 C1 s. 284–285]]',
    gorunumler: [{ ad: 'Tek elektrotlu ICD', resim: 'img/klinik/41b-icd.webp', en: 1024, boy: 683, kirp: [0, 130, 1024, 415],
      noktalar: [
        { x: 151, y: 348, ad: 'Jeneratör', metin: 'İmplante edilmiş bir cihazın tedavisi de hasta hedefleri değişince yeniden değerlendirilebilir. DNAR kaydı tek başına kapatma talebi sayılmaz. [[K8 C1 s. 285]]' },
        { x: 914, y: 310, ad: 'Şok elektrodu', metin: 'Yaşamın son saatlerindeki şoklar acı verebilir. Hasta sıkıntısını ifade edemeden önce şok tedavisiyle ilgili tercihlerini görüşün. [[K8 C1 s. 284–285]]' }
      ] }]
  });

  VIZ.kl41b_ret = (el) => kararAgaci(el, 'Vicdani itirazın sınırları', [
    { soru: ['Yerleşik standart', 'mı reddediliyor?'], dal: 'Evet', sonuc: ['Mesleki standardı', 'yerine getir'], devam: 'Hayır' },
    { soru: ['Ciddi bir değer', 'çatışması var mı?'], dal: 'Evet', sonuc: ['Çekilmeyi görüş,', 'erişimi gözet'], devam: 'Hayır' }
  ], ['Kararlaştırılan bakımı sürdür'], [
    ['Mesleki standart', 'Bilgilendirilmiş onam sorumluluğu kişisel tercihe bırakılamaz. [[K8 C1 s. 289]]'],
    ['Vicdani itiraz', 'ASA, tedaviyi sınırlayan direktiflerle ciddi değer çatışmasında çekilmeyi tanır. Ekiple önceden görüşün. Sevk yükümlülüğü yerel hukuka bağlıdır. [[K8 C1 s. 283]] [[K8 C1 s. 289]]'],
    ['Bakımı sürdürme', 'Hekimin değerlerinin hastanın tercihlerinin önüne geçmesi özellikle kırılgan grupların bakıma erişimini güçleştirir. [[K8 C1 s. 289]]']
  ]);
})();
