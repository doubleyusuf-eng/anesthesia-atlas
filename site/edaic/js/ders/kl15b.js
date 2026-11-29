(function () {
  'use strict';
  const VIZ = window.VIZ;

  function resim(el, id, dosya, baslik, boy, giris, kirp) {
    const noktalar = KL15B_NOKTA[id].map(([x, y, ad, metin]) => ({x, y, ad, metin}));
    const gorunum = {ad: baslik, resim: dosya, en: 1024, boy, noktalar};
    // Medial kantusta birbirine yakın işaretler ikinci, büyütülmüş görünümde seçilir.
    const gorunumler = id === 'goz' ? [
      {...gorunum, ad: 'Giriş bölgeleri', noktalar: [noktalar[0], noktalar[3], noktalar[4]]},
      {...gorunum, ad: 'Medial kantus', kirp, noktalar: noktalar.slice(1, 4)}
    ] : [gorunum];
    return SEKIL.cizim(el, {baslik, giris, gorunumler});
  }

  function karar(el, id, baslik, secim) {
    const dallar = KL15B_DALLAR[id];
    return SEKIL.sahne(el, {
      baslik, vb: [580, 192], vbDar: [320, 192],
      secenek: {id: 'dal', ad: secim, liste: dallar.map(([ad], i) => ({ad, d: String(i)}))},
      ciz(S, t, p) {
        const [, durum, neden, sonuc] = dallar[p.dal];
        const x = S.w / 2;
        const genislik = Math.min(355, S.w - 16);
        const kutu = (y, ad, renk) => S.kutu(x-genislik/2, y, genislik, 42,
          {yazi: ad, renk, dolgu: renk+'-soft'});
        const ok = y => S.ok([[x, y], [x, y+16]], {renk: 'muted'});
        return kutu(5, durum, 'basic') + ok(49) + kutu(69, neden, 'accent') +
          ok(113) + kutu(133, sonuc, 'clin');
      },
      metin: p => dallar[p.dal][4]
    });
  }

  VIZ.kl15b_goz = el => resim(el, 'goz', 'img/klinik/15b-goz.webp', 'Sağ gözün yüzey işaretleri', 512, 'İnferotemporal ve medial peribulber girişlerin konjonktivadaki yerleri farklıdır. [[K7 s. 1457–1458]]', [655,195,245,210]);
  VIZ.kl15b_orbita = el => resim(el, 'orbita', 'img/klinik/15b-orbita.webp', 'Orbitada kas konisi', 525, 'Ekstraoküler kasların oluşturduğu koni, retrobulber ve peribulber hedefleri ayırır. [[K7 s. 1454–1457]]');
  VIZ.kl15b_kanul = el => resim(el, 'kanul', 'img/klinik/15b-kanul.webp', 'Sub-Tenon kanülü', 342, 'Künt, kıvrımlı kanül gözün eğriliğini izleyen episkleral yola yerleştirilir. [[K7 s. 1458]]');
  VIZ.kl15b_damla = el => SEKIL.adim(el, {
    vb: [540, 150], vbDar: [320, 150], baslik: 'Damladan jele', oto: false,
    adimlar: KL15B_DALLAR.damla.map(([ad, , ayrinti, sonuc, metin], i) => ({
      ad, metin, ciz(S) {
        const x = S.w / 2;
        let svg = S.t(x, 25, ayrinti, {a: 'middle', c: 'b'});
        for (let n = 0; n < 5; n++) {
          const etkin = i > 0 || n === 0;
          svg += S.daire(x+(n-2)*45, 65, 12, {renk: 'clin', dolgu: etkin ? 'clin' : 'paper'});
        }
        return svg + S.kutu(x-145, 102, 290, 36, {yazi: sonuc, dolgu: 'clin-soft', renk: 'clin'});
      }
    }))
  });
  VIZ.kl15b_mide = el => karar(el, 'mide', 'Mide hacmi ve asitliği', 'Hedefi seçin');
  VIZ.kl15b_yayilim = el => karar(el, 'yayilim', 'Retrobulber blok sonrası yayılım', 'Hangi bulgu gelişti?');
  VIZ.kl15b_sedasyon = el => karar(el, 'sedasyon', 'İşlem evresi ve sedasyon', 'Hangi durumdayız?');
  VIZ.kl15b_denge = el => karar(el, 'denge', 'Göz ve mide açısından çatışan hedefler', 'Hangi önlem tartışılıyor?');
  VIZ.kl15b_hava = el => karar(el, 'hava', 'Hava yolunu koruma kararları', 'Hangi evredesiniz?');
})();
