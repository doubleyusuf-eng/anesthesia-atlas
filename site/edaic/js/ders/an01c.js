(function () {
  'use strict';
  const VIZ = window.VIZ;
  const nokta = (x, y, ad, metin) => ({ x, y, ad, metin });

  VIZ.an01c_iskelet = (el) => SEKIL.cizim(el, {
    baslik: 'Larinks iskeletinin ön ve arka yüzleri',
    giris: 'Önden tiroid ile krikoid arasındaki bağı, arkadan krikoid üzerinde duran aritenoid çiftini bulun. [[K5 s. 25–26]]',
    gorunumler: [{ ad: 'Önden', resim: 'img/anatomi/01c-on.webp', en: 1024, boy: 1024, noktalar: [
      nokta(505, 167, 'Hiyoid gövdesi', 'Hiyoid, tirohiyoid membranın üst tutunma yeridir. [[K5 s. 26]]'),
      nokta(653, 243, 'Tirohiyoid membran', 'İnternal laringeal dal ve üst laringeal damarlar bu membranı birlikte deler. [[K5 s. 26]]'),
      nokta(508, 380, 'Tiroid çentiği', 'Üstte iki laminanın ayrıldığı orta çizgi girintisidir. [[K5 s. 24]]'),
      nokta(377, 484, 'Tiroid laminası', 'İki lamina önde birleşerek kalkan biçimli tiroid kıkırdağı oluşturur. [[K5 s. 24]]'),
      nokta(506, 660, 'Krikotiroid bağ', 'Tiroidin alt kenarı ile krikoid ark arasındaki bu yumuşak alan ön boyunda palpe edilebilir. [[K5 s. 29–30]]'),
      nokta(535, 753, 'Krikoid ark', 'Öndeki dar ark arkada geniş bir laminayla devam eder. [[K5 s. 25]]'),
      nokta(473, 820, 'Krikotrakeal bağ', 'Krikoidi birinci trakea halkasına bağlar. [[K5 s. 26]]'),
      nokta(541, 873, 'Birinci trakea halkası', 'Halka krikoidin altından palpe edilir ve perkütan giriş için sıklıkla bunun altındaki aralık kullanılır. [[K5 s. 33]]'),
    ] }, { ad: 'Arkadan', resim: 'img/anatomi/01c-arka.webp', en: 1024, boy: 936, noktalar: [
      nokta(506, 170, 'Epiglot', 'Yukarı ve arkaya uzanan serbest ucu girişin üzerinde yer alır. [[K5 s. 25]]'),
      nokta(842, 109, 'Tiroidin üst boynuzu', 'Her laminanın arka kenarının üst ucu bir boynuz oluşturur. [[K5 s. 25]]'),
      nokta(358, 344, 'Kornikulat kıkırdak', 'Aritenoid piramidinin tepesindeki küçük nodüldür. [[K5 s. 26]]'),
      nokta(656, 442, 'Aritenoid kıkırdak', 'Piramidin tabanı krikoid laminanın üst yan bölümüne oturur. [[K5 s. 25]]'),
      nokta(264, 461, 'Lateral kas çıkıntısı', 'Posterior ve lateral krikoaritenoid kasların tutunduğu yan çıkıntıdır. [[K5 s. 25]]'),
      nokta(486, 686, 'Krikoid lamina', 'Krikoidin arka yüzündeki dörtgen lamina sağ ve sol aritenoid için eklem yüzü taşır. [[K5 s. 25]]'),
      nokta(780, 730, 'Tiroidin alt boynuzu', 'Alt boynuzun iç yüzündeki faset krikoidle eklem yapar. [[K5 s. 25]]'),
    ] }],
  });

  VIZ.an01c_glottis = (el) => SEKIL.cizim(el, {
    baslik: 'Laringoskopik görünüm, ön taraf üstte',
    giris: 'Tellerin önde birleştiği noktayı ve arkada ayrı duran uçlarını izleyin. [[K5 s. 39]]',
    gorunumler: [{ ad: 'Üstten', resim: 'img/anatomi/01c-glottis.webp', en: 1024, boy: 1024, noktalar: [
      nokta(340, 72, 'Dil kökü', 'Dil kökü laringoskopide ilk görülen yapılardandır. [[K5 s. 39]]'),
      nokta(691, 178, 'Vallekula', 'Orta glossoepiglottik kıvrımın iki yanındaki ceplerden biridir. [[K5 s. 25]]'),
      nokta(506, 123, 'Orta glossoepiglottik kıvrım', 'Orta çizgideki mukoza kıvrımı epiglotun ön yüzünden dile geçer. [[K5 s. 25]]'),
      nokta(415, 295, 'Epiglot', 'Larinks girişinin ön sınırını epiglotun arka yüzü oluşturur. [[K5 s. 39]]'),
      nokta(510, 335, 'Epiglottik tüberkül', 'Epiglotun arka yüzünün alt bölümündeki kabarıklıktır. [[K5 s. 25]]'),
      nokta(205, 450, 'Ariepiglottik kıvrım', 'Girişin yan kenarı epiglotun yanından posteromediale doğru ilerler. [[K5 s. 39]]'),
      nokta(623, 490, 'Vestibüler kıvrım', 'Yalancı ses telinin altında vestibüler bağ uzanır. [[K5 s. 29]]'),
      nokta(404, 640, 'Vokal kıvrım', 'Parlak tel, öndeki tiroid açısından arkadaki aritenoidin vokal çıkıntısına gider. [[K5 s. 39]]'),
      nokta(502, 579, 'Rima glottidis', 'Teller arasındaki üçgenin tepesi öne bakar. [[K5 s. 39]]'),
      nokta(504, 697, 'Trakea halkası', 'Açıklıktan bakıldığında derinde üstteki iki ya da üç halka seçilebilir. [[K5 s. 39]]'),
    ] }],
  });

  VIZ.an01c_katman = (el) => SEKIL.cizim(el, {
    baslik: 'Larinksin yan duvarı, arkadan görülen koronal kesit',
    giris: 'Mukoza altındaki fibröz çatıyı larinks sinüsü üst ve alt kata ayırır. [[K5 s. 29]]',
    gorunumler: [{ ad: 'Koronal kesit', resim: 'img/anatomi/01c-katman.webp', en: 1024, boy: 683, noktalar: [
      nokta(286, 142, 'Kuadrangüler membran', 'Üst kat, ariepiglottik kıvrıma ve larinks girişine destek verir. [[K5 s. 29]]'),
      nokta(332, 254, 'Vestibüler kıvrım', 'Kuadrangüler membranın kalınlaşan alt kenarı vestibüler bağdır. [[K5 s. 29]] Bu bağ üstteki yalancı ses telini destekler. [[K5 s. 29]]'),
      nokta(346, 306, 'Larinks sinüsü', 'Arkadan açılan larinkste vestibüler kıvrım ile vokal kıvrım arasında yarık biçiminde görülür. [[K5 s. 27]]'),
      nokta(663, 149, 'Sakkül', 'Sinüsün ön kısmından yukarı uzanan bu kör kese, vestibüler kıvrımla tiroid laminasının iç yüzü arasındadır. [[K5 s. 29]]'),
      nokta(681, 345, 'Vokal kıvrım', 'Krikovokal membranın serbest üst kenarı vokal bağı oluşturur. [[K5 s. 28–29]] Bu bağın desteklediği gerçek ses telinin gerginliği ses üretimi sırasında değişir. [[K5 s. 33–35]]'),
      nokta(669, 455, 'Krikovokal membran', 'Alt katın elastik lifleri krikoidin üst kenarından vokal bağa doğru yükselir. [[K5 s. 29]]'),
    ] }],
  });

  VIZ.an01c_erisim = (el) => SEKIL.cizim(el, {
    baslik: 'Ön boyunda krikotiroid oluk ve üst trakea halkaları',
    giris: 'Tiroid çentiğinden başlayıp orta çizgi boyunca krikoide, ardından trakea halkalarına inin. [[K5 s. 24–26]]',
    gorunumler: [{ ad: 'Önden diseksiyon', resim: 'img/anatomi/01c-erisim.webp', en: 1024, boy: 1121, noktalar: [
      nokta(506, 127, 'Tiroid çentiği', 'İki tiroid laminasının birleştiği yerdeki üst girintidir. [[K5 s. 24]]'),
      nokta(401, 330, 'Tiroid laminası', 'Laminayı aşağı izleyince tiroidin alt kenarına ulaşılır. [[K5 s. 24–25]]'),
      nokta(555, 504, 'Tiroidin alt kenarı', 'Palpe edilen yumuşak oluğun üst sınırıdır. [[K5 s. 29]]'),
      nokta(509, 589, 'Krikotiroid bağ', 'Oluk bu bağın üzerindedir. [[K5 s. 29]] K5’in cerrahi tarifinde bağdaki kesi genişletilir ve küçük bir tüple ventilasyon sağlanır. [[K5 s. 30]]'),
      nokta(516, 724, 'Krikoidin ön arkı', 'Oluğun alt sınırını krikoid oluşturur. [[K5 s. 29]]'),
      nokta(467, 863, 'Birinci trakea halkası', 'Krikoidin altında palpe edilen ilk halkadır. [[K5 s. 31–33]]'),
      nokta(548, 928, 'İlk iki halka arası', 'Perkütan trakeostomi için sık kullanılan düzeydir. [[K5 s. 33]]'),
    ] }],
  });

  const hareketler = {
    ac: { ad: 'Abdüksiyon', kas: 'Posterior krikoaritenoid', aci: 32, kayma: 4, derinlik: 0,
      metin: 'Posterior krikoaritenoid aritenoidleri dışa döndürür. Vokal çıkıntılar birbirinden uzaklaşınca glottis açılır. [[K5 s. 35]]' },
    kapa: { ad: 'Addüksiyon', kas: 'Lateral krikoaritenoid ve interaritenoid', aci: -23, kayma: -16, derinlik: 0,
      metin: 'Lateral krikoaritenoidin içe döndürdüğü vokal çıkıntılar orta hatta yaklaşır. İnteraritenoid, arkada kalan aralığın kapanmasına yardım eder. [[K5 s. 35]]' },
    ger: { ad: 'Gerilme', kas: 'Krikotiroid', aci: 0, kayma: 0, derinlik: 23,
      metin: 'Krikoid lamina geriye eğilince üzerindeki aritenoidler de geriye gider. Öndeki sabit tutunma ile vokal çıkıntılar arasındaki mesafe artar ve teller gerilir. [[K5 s. 35]]' },
    gevse: { ad: 'Gevşeme', kas: 'Tiroaritenoid', aci: 0, kayma: 0, derinlik: -24,
      metin: 'Tiroaritenoid, aritenoidi öne çeker. Vokal çıkıntı tiroid açısına yaklaşırken tel kısalır ve gevşer. [[K5 s. 35]]' },
  };

  // Yerel çizim düzleminde ön komissür orta hatta sabittir. Her telin arka ucu
  // aynı taraftaki kıkırdağın vokal çıkıntısıyla aynı dönüşümü izler.
  function glottisModeli(hal, oran) {
    const aci = hal.aci * oran * Math.PI / 180;
    const merkezX = 27 + hal.kayma * oran;
    const merkezY = 185 + hal.derinlik * oran;
    const x = merkezX + 25 * Math.sin(aci);
    const y = merkezY - 25 * Math.cos(aci);
    const gevseme = Math.max(0, -hal.derinlik * oran) / 4;
    const duvar = '<path class="an01c-duvar" d="M0 38 Q33 50 62 107 Q87 161 72 207 Q57 228 11 218 L0 213 Z"/>'
      + `<path class="an01c-kas" d="M0 48 Q41 68 60 128 Q76 174 64 195 Q53 207 ${merkezX} ${merkezY} L${x} ${y} Z"/>`
      + [0, 1, 2, 3].map(i => `<path class="an01c-lif" d="M${8+i*2} ${59+i*2} Q${28+i*8} 109 ${merkezX+8+i*4} ${merkezY-8+i*2}"/>`).join('');
    const kivrim = `<path class="an01c-tel" d="M0 48 Q${x/2 + gevseme} ${(48+y)/2} ${x} ${y} Q${x+4} ${y+7} ${x+12} ${y+6} Q${x/2+12+gevseme} 95 0 48Z"/>`
      + `<g transform="translate(${merkezX} ${merkezY}) rotate(${hal.aci*oran})"><path class="an01c-kikirdak" d="M0 -25 Q5 -17 10 -10 L24 -2 Q25 1 17 3 L9 5 Q7 15 -4 14 Q-12 13 -11 5 Q-9 -6 0 -25Z"/><path class="an01c-faset" d="M0 -20 Q3 -6 8 -3 L0 9 Q-7 8 -6 3Z"/></g>`;
    // Koyu lümen, iki kıvrımın serbest kenarları ve arka duvarla sınırlıdır.
    const bosluk = `M0 48 Q${x/2+gevseme} ${(48+y)/2} ${x} ${y} L${merkezX} ${merkezY+8} Q0 ${merkezY+16} ${-merkezX} ${merkezY+8} L${-x} ${y} Q${-x/2-gevseme} ${(48+y)/2} 0 48Z`;
    return duvar + `<g transform="scale(-1 1)">${duvar}</g><path class="an01c-lumen" d="${bosluk}"/>`
      + [1, -1].map(yon => `<g transform="scale(${yon} 1)">${kivrim}</g>`).join('');
  }

  VIZ.an01c_hareket = el => SEKIL.sahne(el, {
    baslik: 'Ses tellerinin üstten hareket modeli', vb: [640, 275], vbDar: [360, 275],
    hareket: true, sure: 4,
    secenek: { id: 'hal', ad: 'Hareket', liste: Object.entries(hareketler).map(([d, h]) => ({ d, ad: h.ad })) },
    ciz: (S, t, p) => {
      const hal = hareketler[p.hal];
      const oran = (1 + Math.cos(t * Math.PI / 2)) / 2;
      const uzaklik = S.dar ? 85 : 125;
      return [ { x: S.w/2-uzaklik, oran: 0, ad: 'Başlangıç' }, { x: S.w/2+uzaklik, oran, ad: hal.ad } ].map(g =>
        S.t(g.x, 24, g.ad, { a: 'middle', c: 'b' })
        + `<g transform="translate(${g.x} 0)">${glottisModeli(hal, g.oran)}</g>`).join('')
        + S.t(S.w/2, 259, hal.kas, { a: 'middle', c: 'k' });
    },
    metin: p => hareketler[p.hal].metin,
  });

  VIZ.an01c_dolasim = el => SEKIL.cizim(el, {
    baslik: 'Önden larinks ve lenf düğümleri',
    giris: 'Yeşil lenf yollarını boynun yanındaki zincire ve ön orta çizgideki küçük düğümlere kadar izleyin. [[K5 s. 36]]',
    gorunumler: [{ ad: 'Önden', resim: 'img/anatomi/01c-lenf.webp', en: 1024, boy: 936, noktalar: [
      nokta(752, 182, 'Üst derin servikal düğümler', 'Supraglottik bölgenin lenfi üst laringeal ven boyunca bu gruba ulaşır. [[K5 s. 36]]'),
      nokta(700, 662, 'Alt derin servikal düğümler', 'Ses tellerinin altındaki lenf damarları alt laringeal veni izleyerek zincirin alt bölümüne ulaşır. [[K5 s. 36]]'),
      nokta(512, 570, 'Prelaringeal düğüm', 'Alt larinksin ön bölümünden gelen lenfin ek drenaj yollarından biridir. [[K5 s. 36]]'),
      nokta(512, 744, 'Pretrakeal düğüm', 'Alt larinksin ön bölümündeki lenfin bir kısmı trakeanın önündeki küçük düğümlere gider. [[K5 s. 36]]'),
    ] }],
  });

  VIZ.an01c_sinir = el => SEKIL.cizim(el, {
    baslik: 'Alt tiroid arteri ile rekürren laringeal sinirin çaprazlaşması',
    giris: 'Sarı siniri aşağıdan yukarı izleyin. Bu örnekte sinir alt tiroid arterinin arkasından geçer. [[K5 s. 37–38]]',
    gorunumler: [{ ad: 'Tiroid yatağı', resim: 'img/anatomi/01c-sinir.webp', en: 1024, boy: 973, noktalar: [
      nokta(486, 866, 'Rekürren laringeal sinir', 'Sinir trakeoözofageal olukta yükselirken üzerini tiroidin lateral lobu örter. [[K5 s. 37]]'),
      nokta(372, 288, 'Tiroidin lateral lobu', 'Sinir bu lobun örttüğü oluktan geçer ve alt tiroid arteriyle yakın komşuluk kurar. [[K5 s. 38]]'),
      nokta(695, 612, 'Alt tiroid arteri', 'Arter ortak karotisin arkasından mediale doğru geçerek beze ulaşır. [[K5 s. 37]]'),
      nokta(527, 584, 'Sinir ve arterin kesişimi', 'Bu resimde sinir arterin arkasındadır. Sinir arterin önünden veya terminal dalları arasından da geçebilir. Sağda üç durumun olasılığı eşittir, solda arkadan geçiş daha olasıdır. [[K5 s. 37–38]]'),
    ] }],
  });

  VIZ.an01c_derece = (el) => SEKIL.cizim(el, {
    baslik: 'Direkt laringoskopide Cormack–Lehane dereceleri',
    giris: 'Glottisin ve epiglotun ne kadarının seçilebildiğine göre görünüm dört dereceye ayrılır. [[K5 s. 41]]',
    gorunumler: [
      ['Derece 1', [120, 74, 264, 364], nokta(251, 322, 'Tüm yapılar', 'Glottik açıklığın tamamı dahil tüm yapılar görünür. [[K5 s. 41]]')],
      ['Derece 2', [636, 74, 264, 364], nokta(763, 388, 'Arka glottis', 'Glottik açıklığın yalnız arka bölümü seçilir. [[K5 s. 41]]')],
      ['Derece 3', [120, 586, 264, 364], nokta(250, 715, 'Yalnız epiglot', 'Epiglot görülür, glottis görüş alanının dışında kalır. [[K5 s. 41]]')],
      ['Derece 4', [636, 586, 264, 364], nokta(769, 798, 'Görüş kapalı', 'Görüş alanında tanınabilir hiçbir larinks yapısı yoktur. [[K5 s. 41]]')],
    ].map(([ad, kirp, alan]) => ({
      ad, kirp, resim: 'img/anatomi/01c-derece.webp', en: 1024, boy: 1024, noktalar: [alan],
    })),
  });
})();
