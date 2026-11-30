(function () {
  'use strict';
  const VIZ = window.VIZ;
  const kaynak = (s) => ' [[K8 C2 s. ' + s + ']]';

  function resim(el, dosya, baslik, sayfa, noktalar) {
    return SEKIL.cizim(el, {
      baslik, giris: 'Sahnedeki numaralardan birini seçin.' + kaynak(sayfa),
      gorunumler: [{ ad: baslik, en: 1024, boy: 683, resim: 'img/agri/02a-' + dosya + '.webp', noktalar }]
    });
  }

  VIZ.ag02a_palyatif = (el) => resim(el, 'hospis', 'Evde hospis ziyareti', 67, [
    { x: 103, y: 225, ad: 'Ziyaretçi hemşire', metin: 'Hemşire evde klinik bakımı izler. Aile günün her saatinde telefonla hemşirelik desteğine ulaşabilir.' + kaynak(67) },
    { x: 376, y: 295, ad: 'Hasta', metin: 'Hasta için öncelik ağrının ve diğer sıkıntıların hafifletilmesidir. Evde kontrol edilemeyen belirtilerde kısa süreli yatış mümkündür.' + kaynak(67) },
    { x: 408, y: 500, ad: 'Bakım yatağı', metin: 'Hastanın gereksinimine uygun yatak ve yürüteç, hospis kapsamında sağlanabilen ekipmandandır.' + kaynak(67) },
    { x: 880, y: 327, ad: 'Bakım veren yakın', metin: 'Aile desteği hasta yaşarken başlar. Hospis, ölümden sonra bir yıl boyunca yas danışmanlığı da sunar.' + kaynak(67) }
  ]);

  const senaryolar = [
    { ad: 'En iyi', etiket: ['Bakımevine geçiş', 'Eve dönebilme'], metin: 'Kaynağın örneğinde en iyi cerrahi sonuç bile uzun bir ameliyat, 1–3 hafta yoğun bakım ve ardından bakımevine geçiş içerir. Destekleyici bakımda ağrı kontrolü, vedalaşma ve eve dönüş mümkün olabilir.' },
    { ad: 'En olası', etiket: ['Uzayan yoğun bakım', 'Aileyle zaman'], metin: 'Cerrahi için olası sonuç kötü uca yakındır. Örnekte yoğun bakım 2–6 hafta, yaşam beklentisi 2–3 aydır. Destekleyici bakımda halsizlik sürebilir, ancak ağrı kontrolü ve ailenin bir araya gelmesi için zaman olabilir.' },
    { ad: 'En kötü', etiket: ['YBÜ’de ölüm', 'Ölümün yakınlığı'], metin: 'Cerrahi sonrası komplikasyonlar hastanın ailesiyle görüşemeden yoğun bakımda ölmesine yol açabilir. Destekleyici bakımın kötü ucunda kalan zaman çok kısadır.' }
  ];
  VIZ.ag02a_karar = (el) => SEKIL.sahne(el, {
    baslik: 'İki tedavinin olası sonuç aralıkları', vb: [640, 265], vbDar: [360, 265],
    secenek: { id: 'sonuc', ad: 'Senaryo', liste: senaryolar.map((s, i) => ({ d: String(i), ad: s.ad })) },
    ciz(S, t, p) {
      const i = Number(p.sonuc);
      return ['Cerrahi', 'Destekleyici bakım'].map((ad, k) => {
        const x = (k + 0.5) * S.w / 2;
        const ys = [61, k ? 133 : 171, 207];
        const renk = k ? 'basic' : 'clin';
        return S.t(x, 24, ad, { a: 'middle', c: 'b' })
          + S.cizgi([ [x, ys[0]], [x, ys[2]] ], { renk, w: 3 })
          + S.daire(x, ys[i], 22, { dolgu: renk + '-soft', renk })
          + '<g transform="translate(' + x + ' 61)" fill="' + S.renk(renk) + '"><path d="M0 -14 L4 -4 L15 -4 L6 3 L9 14 L0 8 L-9 14 L-6 3 L-15 -4 L-4 -4Z"/></g>'
          + '<ellipse cx="' + x + '" cy="' + ys[1] + '" rx="14" ry="7" fill="' + S.renk(renk) + '"/>'
          + S.kutu(x - 8, 199, 16, 16, { r: 0, renk, dolgu: renk })
          + S.t(x, 251, senaryolar[i].etiket[k], { a: 'middle', c: 'b k' });
      }).join('');
    },
    metin: (p) => senaryolar[p.sonuc].metin + kaynak(69)
  });

  VIZ.ag02a_iletisim = (el) => SEKIL.adim(el, {
    baslik: 'Hastanın bilgi paylaşımı tercihi', vb: [640, 240], vbDar: [360, 240], oto: false,
    adimlar: [
      { ad: 'Tercihi sor', metin: 'Aile tanının saklanmasını istiyorsa önce kaygısını dinleyin. Sonra hastanın bilgiyi nasıl almak istediğini kendisine sorun.' + kaynak(72) },
      { ad: 'Kendisi ister', metin: 'Hasta bilgiyi doğrudan almak istiyorsa istediği ayrıntı düzeyini belirleyin ve anlayabileceği bir dille paylaşın.' + kaynak('72–74') },
      { ad: 'Vekil ister', metin: 'Hasta bilgiyi bir yakınının almasını ve kararları onun vermesini tercih edebilir. Kimi seçtiğini hastanın kendisinden öğrenin.' + kaynak(72) }
    ],
    ortak(S, i) {
      const x = S.w / 2;
      const elmas = [ [x, 10], [x + 83, 65], [x, 120], [x - 83, 65], [x, 10] ];
      return S.cizgi(elmas, { renk: 'accent', dolgu: 'accent-soft' })
        + S.t(x, 61, ['Bilgiyi kendisi', 'almak istiyor mu?'], { a: 'middle', c: 'b' })
        + ['Evet', 'Hayır'].map((ad, k) => {
          const hedef = x * (k ? 1.5 : 0.5), renk = i === k + 1 ? 'accent' : 'muted';
          return S.ok([ [x, 121], [x, 144], [hedef, 144], [hedef, 179] ], { renk })
            + S.t(hedef, 135, ad, { a: 'middle', c: 'b' })
            + S.kutu(hedef - 79, 182, 158, 48, { yazi: k ? ['Seçtiği vekili', 'görüşmeye kat'] : ['Hasta ile', 'doğrudan görüş'], renk, dolgu: i === k + 1 ? 'accent-soft' : 'paper' });
        }).join('');
    }
  });

  VIZ.ag02a_protokol = (el) => resim(el, 'gorusme', 'Ciddi hastalık görüşmesinin ortamı', '72–74', [
    { x: 601, y: 105, ad: 'Özel görüşme alanı', metin: 'SPIKES görüşmesinden önce herkesin sığacağı sessiz ve özel bir yer hazırlayın.' + kaynak(74) },
    { x: 133, y: 308, ad: 'Hasta', metin: 'Önce hastanın hastalığını nasıl anladığını sorun. Ardından ne kadar ayrıntı istediğini öğrenin.' + kaynak('73–74') },
    { x: 410, y: 305, ad: 'Hasta yakını', metin: 'Yakına hastanın yaşamında neye değer verdiğini sorun. Yanıtı için zaman bırakın ve eklemek istediklerini dinleyin.' + kaynak(74) },
    { x: 917, y: 327, ad: 'Görüşmeyi yürüten hekim', metin: 'Duyguyu kabul edin. Hastanın önceliklerini özetleyip birlikte kararlaştırdığınız sonraki adımı açıklayın.' + kaynak('73–74') }
  ]);

  const gruplar = {
    sagkalim: { ad: 'Sağkalım', hemsire: [45, 38, 17], hekim: [14, 57, 29], n: '26 ve 7', sekil: '52.8' },
    kalite: { ad: 'Yaşam kalitesi', hemsire: [41, 44, 15], hekim: [32, 59, 9], n: '45 ve 26', sekil: '52.9' }
  };
  VIZ.ag02a_prognoz = (el) => SEKIL.grafik(el, {
    baslik: 'Altıncı ayda sağ kalan hastaların kendi değerlendirmesi', vb: [640, 328], vbDar: [360, 325],
    secenek: { id: 'grup', ad: 'Ekibin kuşku duyduğu sonuç', liste: Object.entries(gruplar).map(([d, g]) => ({ d, ad: g.ad })) },
    x: { min: 0, max: 3, ad: 'Hastanın kendi durumunu değerlendirmesi' },
    y: { min: 0, max: 70, ad: 'Yanıt verenler (%)', adimlar: [0, 20, 40, 60] },
    ek(S, p, X, Y) {
      const g = gruplar[p.grup], w = (X(1) - X(0)) * 0.25;
      return ['İyi', 'Zayıf', 'Kötü'].map((ad, j) => {
        const orta = X(j + 0.5);
        return S.t(orta, Y(0) + 20, ad, { a: 'middle', c: 'b' }) + [g.hemsire[j], g.hekim[j]].map((v, k) => {
          const x = orta + (k ? 0.62 : -0.62) * w, renk = k ? 'clin' : 'basic';
          return S.kutu(x - w / 2, Y(v), w, Y(0) - Y(v), { dolgu: renk, renk, r: 2 })
            + S.t(x, Y(v) - 7, String(v), { a: 'middle', c: 'b k' });
        }).join('');
      }).join('');
    },
    okuma(p) {
      const g = gruplar[p.grup];
      return 'Her çiftte soldaki sütun hemşirenin, sağdaki sütun hekimin tedavinin yararını kuşkulu bulduğu gruptur (sırasıyla ' + g.n + ' hasta). Yüzdeler altıncı ayda sağ kalanların yanıt dağılımıdır.' + kaynak(75);
    }
  });
})();
