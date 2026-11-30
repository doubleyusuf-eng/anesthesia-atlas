(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.kl41a_etik = (el) => SEKIL.cizim(el, {
    baslik: 'Yoğun bakım görüşmesinde hasta, hekim ve boş yatak',
    giris: 'Bir noktayı seçin. Bireysel bakım hedefini, hekimin yükümlülüğünü ve kıt kaynağın dağıtımını karşılaştırın. [[K8 C1 s. 274–275]]',
    gorunumler: [{ ad: 'Yoğun bakım', resim: 'img/klinik/41a-yogun-bakim.webp', en: 1024, boy: 512,
      noktalar: [
        { x: 68, y: 213, ad: 'Hasta · bakım hedefi', metin: 'Hastanın tedaviden ne beklediğini kendisinden öğrenin. Başkalarına sağlayacağı yarar, bu kişinin özerk kararının yerini tutamaz. [[K8 C1 s. 274–275]]' },
        { x: 326, y: 187, ad: 'Hekim · bireye karşı görev', metin: 'Hekim, hasta için yararlı gördüğü seçeneği açıklarken hastanın kendi amaçlarına ve bedeni üzerindeki karar hakkına saygı gösterir. [[K8 C1 s. 274–275]]' },
        { x: 693, y: 246, ad: 'Yatak · kaynak dağıtımı', metin: 'Yoğun bakım kaynağını paylaştırırken aynı kaynağa ihtiyaç duyan diğer kişilerin çıkarları da hesaba katılır. [[K8 C1 s. 274–275]]' }
      ] }]
  });

  VIZ.kl41a_gebe = (el) => SEKIL.cizim(el, {
    baslik: 'Doğum analjezisi için hasta ile göz hizasında görüşme',
    giris: 'Doğum sırasında değişen isteğin nasıl ele alınacağını hasta ve hekim açısından inceleyin. [[K8 C1 s. 280]]',
    gorunumler: [{ ad: 'Doğumda görüşme', resim: 'img/klinik/41a-dogum.webp', en: 1024, boy: 525,
      noktalar: [
        { x: 268, y: 155, ad: 'Hasta · güncel tercih', metin: 'Önceki epidural reddi ile doğumda dile getirilen analjezi isteği çatışabilir. Önce kadının o anda ne istediğini ve gerekçesini dinleyin. [[K8 C1 s. 280]]' },
        { x: 344, y: 224, ad: 'Gebelik · bedensel bütünlük', metin: 'Fetal yarar dikkate alınırken gebe kadının kendi bakımına karar verme hakkı korunur. Doğum ağrısı tek başına kapasite kaybı göstermez. [[K8 C1 s. 279–280]]' },
        { x: 771, y: 167, ad: 'Anestezist · önceki talimat', metin: 'Kurum Ulysses direktiflerini standart olarak izlemeyecekse bu yaklaşım mümkünse doğumdan önce hastaya açıklanır. [[K8 C1 s. 280]]' }
      ] }]
  });

  // Ağaçtaki bütün yollar görünür kalır. Seçilen klinik durum kendi yolunu vurgular.
  function kararAgaci(el, baslik, sorular, sonuclar, durumlar) {
    const ikiKarar = sorular.length === 2;
    return SEKIL.adim(el, {
      baslik, vb: [640, ikiKarar ? 370 : 224], vbDar: [380, ikiKarar ? 384 : 232], oto: false,
      adimlar: durumlar.map(({ ad, metin }) => ({ ad, metin })),
      ortak(S, secim) {
        const orta = S.w / 2, sol = S.w * 0.25, sag = S.w * 0.75;
        const yariEn = S.dar ? 86 : 122, yariBoy = 43;
        const kutuEn = S.dar ? 157 : 213;
        function karar(x, y, satirlar, etkin) {
          const stil = { renk: etkin ? 'accent' : 'muted', dolgu: etkin ? 'accent-soft' : 'paper' };
          return S.cizgi([ [x, y - yariBoy], [x + yariEn, y], [x, y + yariBoy], [x - yariEn, y], [x, y - yariBoy] ], stil)
            + S.t(x, y - 3, satirlar, { a: 'middle', c: 'b' });
        }
        function sonuc(x, y, sira) {
          const etkin = sira === secim;
          return S.kutu(x - kutuEn / 2, y - 28, kutuEn, 56, {
            yazi: sonuclar[sira], renk: etkin ? 'accent' : 'muted', dolgu: etkin ? 'accent-soft' : 'paper', w: etkin ? 3 : 1
          });
        }
        function dal(x, y, hedefX, hedefY, ad, etkin) {
          const dirsek = y + 23;
          return S.ok([ [x, y], [x, dirsek], [hedefX, dirsek], [hedefX, hedefY] ], {
            renk: etkin ? 'accent' : 'muted', w: etkin ? 3 : 1.4, kesik: !etkin
          }) + S.t((x + hedefX) / 2, dirsek - 7, ad, { a: 'middle', c: 'k b' });
        }
        let ciz = karar(orta, 50, sorular[0], true)
          + dal(orta, 93, sol, 152, 'Evet', secim === 0)
          + sonuc(sol, 182, 0);
        if (!ikiKarar) return ciz + dal(orta, 93, sag, 152, 'Hayır', secim === 1) + sonuc(sag, 182, 1);
        ciz += dal(orta, 93, sag, 139, 'Hayır', secim > 0) + karar(sag, 184, sorular[1], secim > 0);
        // İkinci kararın sağ dalı dış kenardan geri döner.
        const dis = S.w - 5;
        return ciz + dal(sag, 227, sol, 294, 'Evet', secim === 1) + sonuc(sol, 324, 1)
          + S.ok([ [sag + yariEn, 184], [dis, 184], [dis, 263], [sag, 263], [sag, 294] ], {
            renk: secim === 2 ? 'accent' : 'muted', w: secim === 2 ? 3 : 1.4, kesik: secim !== 2
          }) + S.t((sag + dis) / 2, 256, 'Hayır', { a: 'middle', c: 'k b' }) + sonuc(sag, 324, 2);
      }
    });
  }

  VIZ.kl41a_kapasite = (el) => kararAgaci(el, 'Kapasite ve aciliyet',
    [ ['Kapasite', 'var mı?'], ['İşlem', 'bekleyebilir mi?'] ],
    [ ['Onamı veya', 'reddi izle'], ['Engeli gider,', 'yeniden değerlendir'], ['Vekile başvur', 'veya yararı gözet'] ],
    [
      { ad: 'Kapasite var', metin: 'Tedavi acil olsa bile karar verebilen hastanın bilgilendirilmiş reddi geçerlidir. [[K8 C1 s. 276]]' },
      { ad: 'Elektif işlem', metin: 'Karar veremeyen hastada, zaman varsa geri döndürülebilir engeli tedavi edin. Gerekirse uzman görüşü alıp kapasiteyi yeniden değerlendirin. [[K8 C1 s. 276]]' },
      { ad: 'Bekleyemeyen işlem', metin: 'Kapasite yoksa ve işlem bekleyemiyorsa vekile başvurun. Bunun mümkün olmadığı koşullarda hastanın yararına hareket etmek gerekebilir. [[K8 C1 s. 276]]' }
    ]);

  VIZ.kl41a_ozel = (el) => kararAgaci(el, 'Bilgilendirme sonrası gebelik testi kararı',
    [ ['Hasta testi', 'istiyor mu?'] ], [ ['Onam al,', 'testi yap'], ['Reddi kabul et,', 'testi yapma'] ],
    [
      { ad: 'Testi istiyor', metin: 'Riskler ve yararlar konuşulduktan sonra testi isteyen hasta bilgilendirilmiş onam verebilir. Gebeliği öğrenmek elektif ameliyat kararını değiştirebilir. [[K8 C1 s. 279]]' },
      { ad: 'Testi reddediyor', metin: 'Hasta olası sonuçları anlayarak testi reddedebilir. Hekimin kişisel kaygısı zorunlu test veya mahremiyet ihlali için yeterli gerekçe değildir. [[K8 C1 s. 279]]' }
    ]);

  VIZ.kl41a_hata = (el) => kararAgaci(el, 'Tıbbi hatanın açıklanması',
    [ ['Hasta zarar', 'gördü mü?'] ], [ ['Olayı hastaya', 'açıkla'], ['Açıklamayı', 'değerlendir'] ],
    [
      { ad: 'Zarar oluştu', metin: 'Hastanın yaşadığı zararı ve sonraki tedavinin neden gerektiğini anlayabilmesi için gerekli olguları açıklayın. [[K8 C1 s. 281]]' },
      { ad: 'Zarar oluşmadı', metin: 'Aktarılan AMA kuralları zararsız hata için aynı yükümlülüğü getirmez. Ramak kala olayı konuşmak güveni ve ortak kararı destekleyebilir. [[K8 C1 s. 281]]' }
    ]);
})();
