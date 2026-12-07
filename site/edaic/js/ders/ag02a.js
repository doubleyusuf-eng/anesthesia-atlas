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
    { x: 103, y: 225, ad: 'Evde hemşirelik desteği', metin: 'Hemşire evde klinik bakımı izler. Aile günün her saatinde telefonla hemşirelik desteğine ulaşabilir.' + kaynak(67) },
    { x: 376, y: 295, ad: 'Hasta', metin: 'Kontrol altına alınamayan bulguları olan hastanın sürekli bakım ve kısa süreli hastaneye yatış hakkı vardır.' + kaynak(67) },
    { x: 242, y: 443, ad: 'Ayarlanabilir yatak', metin: 'Tıbbi ekipman, örneğin yatak ve yürüteç, hospis sigorta kapsamındadır.' + kaynak(67) },
    { x: 880, y: 327, ad: 'Aile ve yas desteği', metin: 'Ailenin ölümden sonraki bir yıl boyunca yas danışmanlığı alma hakkı vardır.' + kaynak(67) }
  ]);

  const senaryolar = [
    { ad: 'En iyi', etiket: ['Bakımevine geçiş', 'Eve dönüş olası'], metin: 'Kaynağın örneğinde en iyi cerrahi sonuç bile uzun bir ameliyat, 1–3 hafta yoğun bakım ve ardından bakımevine geçiş içerir. Destekleyici bakımda ağrı kontrolü, vedalaşma ve eve dönüş mümkün olabilir.' },
    { ad: 'En olası', etiket: ['Uzayan YBÜ yatışı', 'Aileyle zaman'], metin: 'Cerrahi için olası sonuç kötü uca yakındır. Örnekte yoğun bakım 2–6 hafta, yaşam beklentisi 2–3 aydır. Destekleyici bakımda halsizlik sürebilir, ancak ağrı kontrolü ve ailenin bir araya gelmesi için zaman olabilir.' },
    { ad: 'En kötü', etiket: ['YBÜ’de ölüm', 'Ölüm yakın'], metin: 'Cerrahi sonrası komplikasyonlar hastanın ailesiyle görüşemeden yoğun bakımda ölmesine yol açabilir. Destekleyici bakımın kötü ucunda kalan zaman çok kısadır.' }
  ];
  VIZ.ag02a_karar = (el) => SEKIL.sahne(el, {
    baslik: 'Cerrahi ve destekleyici bakım için sonuç aralıkları', vb: [640, 290], vbDar: [360, 290],
    secenek: { id: 'sonuc', ad: 'Senaryo', liste: senaryolar.map((s, i) => ({ d: String(i), ad: s.ad })) },
    ciz(S, t, p) {
      const secili = Number(p.sonuc);
      return ['Cerrahi', 'Destekleyici bakım'].map((ad, k) => {
        const x = k * S.w / 2 + (S.dar ? 19 : 36);
        const etiketX = x + (S.dar ? 22 : 36);
        const ys = [70, k ? 142 : 195, 255];
        const renk = k ? 'basic' : 'clin';
        const ayrinti = k ? ['Ağrı kontrolü', 'Halsizlik', 'Süre kısa'] : ['YBÜ: 1–3 hafta', 'YBÜ: 2–6 hafta', 'Komplikasyonlar'];
        const simgeler = [
          '<path d="M0 -12 L3.5 -4 L13 -4 L5.5 2 L8 12 L0 6 L-8 12 L-5.5 2 L-13 -4 L-3.5 -4Z"/>',
          '<ellipse rx="10" ry="5"/>',
          '<rect x="-7" y="-7" width="14" height="14"/>'
        ];
        return S.t(x - 10, 24, ad, { c: 'b', renk })
          + S.cizgi([ [x, ys[0]], [x, ys[2]] ], { renk, w: 2 })
          + ys.map((y, j) => {
            const halka = j === secili ? S.daire(x, y, 16, { renk, dolgu: renk + '-soft' }) : '';
            return halka + '<g transform="translate(' + x + ' ' + y + ')" fill="' + S.renk(renk) + '">' + simgeler[j] + '</g>'
              + S.t(etiketX, y - 1, senaryolar[j].etiket[k], { c: 'b k' })
              + S.t(etiketX, y + 17, ayrinti[j], { c: 'k m' });
          }).join('');
      }).join('');
    },
    metin: (p) => senaryolar[p.sonuc].metin + kaynak(69)
  });

  VIZ.ag02a_iletisim = (el) => SEKIL.adim(el, {
    baslik: 'Hastanın bilgi paylaşımı tercihi', vb: [640, 360], vbDar: [360, 360], oto: false,
    adimlar: [
      { ad: 'Tercihi sor', metin: 'Aile tanının saklanmasını istiyorsa önce kaygısını dinleyin. Sonra hastanın bilgiyi nasıl almak istediğini kendisine sorun.' + kaynak(72) },
      { ad: 'Kendisi ister', metin: 'Hasta bilgiyi doğrudan almak istiyorsa istediği ayrıntı düzeyini belirleyin ve anlayabileceği bir dille paylaşın.' + kaynak('72–74') },
      { ad: 'Vekil ister', metin: 'Hasta bilgiyi bir yakınının almasını ve kararları onun vermesini tercih edebilir. Hasta bir vekil karar verici de belirtebilir.' + kaynak(72) }
    ],
    ortak(S, i) {
      const x = S.w / 2;
      const sol = x * 0.49, sag = x * 1.49;
      const soru = (cx, cy, w, h, satir, renk) =>
        S.cizgi([ [cx, cy-h], [cx+w, cy], [cx, cy+h], [cx-w, cy], [cx, cy-h] ], { renk, dolgu: renk + '-soft' })
        + S.t(cx, cy - 4, satir, { a: 'middle', c: 'b k' });
      const dogrudan = i === 1 ? 'basic' : 'muted';
      const vekil = i === 2 ? 'clin' : 'muted';
      return soru(x, 62, 84, 54, ['Bilgiyi kendisi', 'almak ister mi?'], 'accent')
        + S.ok([ [x-84, 62], [sol, 62], [sol, 143] ], { renk: dogrudan })
        + S.t(sol+8, 131, 'Evet', { c: 'b k', renk: dogrudan })
        + S.kutu(sol-71, 147, 142, 49, { yazi: ['İstediği ayrıntıyı', 'hastayla paylaş'], yc: 'b k', renk: dogrudan })
        + S.ok([ [x+84, 62], [sag, 62], [sag, 143] ], { renk: vekil })
        + S.t(sag+8, 131, 'Hayır', { c: 'b k', renk: vekil })
        + soru(sag, 196, S.dar ? 82 : 96, 50, ['Bir yakınını', 'seçiyor mu?'], 'clin')
        + S.ok([ [sag, 247], [sag, 292] ], { renk: vekil })
        + S.t(sag+8, 279, 'Evet', { c: 'b k', renk: vekil })
        + S.kutu(sag-71, 297, 142, 49, { yazi: ['Seçtiği yakını', 'görüşmeye kat'], yc: 'b k', renk: vekil })
        + S.ok([ [sag-(S.dar ? 82 : 96), 196], [sol, 243], [sol, 292] ], { renk: 'muted' })
        + S.t(sol+8, 278, 'Hayır', { c: 'b k' })
        + S.kutu(sol-71, 297, 142, 49, { yazi: ['Nasıl katılmak', 'istediğini sor'], yc: 'b k', renk: 'muted' });
    }
  });

  VIZ.ag02a_protokol = (el) => resim(el, 'gorusme', 'Ciddi hastalık görüşmesinin ortamı', '72–74', [
    { x: 695, y: 230, ad: 'Kapalı kapı · mahremiyet', metin: 'SPIKES görüşmesinden önce herkesin sığacağı sessiz ve özel bir yer hazırlayın.' + kaynak(74) },
    { x: 133, y: 308, ad: 'Hasta · bilgi tercihi', metin: 'Önce hastanın hastalığını nasıl anladığını sorun. Ardından ne kadar ayrıntı istediğini öğrenin.' + kaynak('73–74') },
    { x: 410, y: 305, ad: 'Yakın · hastanın değerleri', metin: 'Yakına hastanın yaşamında neye değer verdiğini sorun. Yanıtı için zaman bırakın ve eklemek istediklerini dinleyin.' + kaynak(74) },
    { x: 730, y: 482, ad: 'Hekim · empatik yanıt', metin: 'Duyguyu kabul edin. Hastanın önceliklerini özetleyip birlikte kararlaştırdığınız sonraki adımı açıklayın.' + kaynak('73–74') }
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
