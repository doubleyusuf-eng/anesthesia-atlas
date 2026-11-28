(() => {
  'use strict';
  const VIZ = window.VIZ;
  const box = (S, y, label, color = 'basic') => S.kutu(16, y, S.w - 32, 44, {
    yazi: label, renk: color, dolgu: color + '-soft'
  });
  const flow = (S, labels) => labels.map((label, i) => {
    const y = 8 + i * 61;
    return (i ? S.ok([ [S.w / 2, y - 16], [S.w / 2, y - 1] ], {renk: 'muted'}) : '') +
      box(S, y, label, i === labels.length - 1 ? 'clin' : 'basic');
  }).join('');

  // Altyazılar, sayfanın betiksiz okunabilen kaynaklı paragraflarından gelir.
  function panel(el, names, draw, sequential = false) {
    const captions = Array.from(el.children, node => node.innerHTML);
    const settings = {vb: [560, 186], vbDar: [340, 186], baslik: el.closest('.viz').querySelector('h3').textContent};
    if (sequential) {
      return SEKIL.adim(el, {...settings, oto: false, adimlar: names.map((ad, i) => ({
        ad, metin: captions[i], ciz: S => draw(S, i)
      }))});
    }
    return SEKIL.sahne(el, {...settings,
      secenek: {id: 'dal', ad: 'Karşılaştırma', liste: names.map((ad, i) => ({ad, d: String(i)}))},
      ciz: (S, t, p) => draw(S, Number(p.dal)), metin: p => captions[Number(p.dal)]
    });
  }
  VIZ.kl23g_boyun = el => panel(el, ['Deri dalları','Motor dallar'], (S, i) => flow(S, i ?
    ['C1–C4 ön dalları','Üç ana motor dal',['Frenik sinir · Ansa servikalis','Arka boyun kaslarına adsız dal']] :
    ['C1–C4 ön dalları','Dört kutanöz dal',['Küçük oksipital · Büyük auriküler','Transvers servikal · Supraklaviküler']]));
  VIZ.kl23g_yuzey = el => panel(el, ['Mastoide doğru','Klavikulaya doğru','Ultrasonla'], (S, i) => flow(S, [
    ['Kasın arka kenarında orta nokta','Kraniyale · cilt altı','5–10 mL'],
    ['Aynı arka kenar','Kaudale · cilt altı','Ek 5–10 mL'],
    ['Kasın üzerinde enine kesit','Derindeki hipoekoik dallar','5–10 mL · hidrodiseksiyon']
  ][i]));
  VIZ.kl23g_derin = el => panel(el, ['C6’yı tanı','Kökleri bul','Yayılımı izle'], (S, i) => flow(S, [
    ['Krikoid kıkırdak hizası','Belirgin ön tüberkül','C6 transvers çıkıntısı'],
    ['Mastoide doğru tara','C5 → C4 → C3 → C2','Hedef kökler: C2, C3, C4'],
    ['Kan için aspirasyon','Her kök çevresine 5 mL','C2’den C1’e beklenen yayılım']
  ][i]), true);
  VIZ.kl23g_govde = el => panel(el, ['Nöraksiyel','İnterkostal','Fasyal plan'], (S, i) => flow(S, [
    ['Spinal veya epidural yaklaşım','Toraks · abdomen · pelvis','Duvar ve viseral organlar'],
    ['Seçilen interkostal sinir','Tek torakal dermatom','Daha geniş alan: ayrı enjeksiyonlar'],
    ['Fasyal aralığa enjeksiyon','Aynı tarafta geniş yayılım hedefi','Gövde duvarı analjezisi']
  ][i]));
  VIZ.kl23g_inter = el => panel(el, ['Demeti tanı','Kenarı geç','Aspirasyon'], (S, i) => flow(S, [
    ['Kaburganın alt oluğu','İç ve en iç interkostal kaslar arası','Demette genellikle en altta sinir'],
    ['İğnenin kemiğe teması','Alt kenarı sıyır','Yaklaşık 0,25 cm ilerle'],
    ['Kan veya hava için aspirasyon','Her düzeyde 3–5 mL','Çoklu düzey: sistemik emilime dikkat']
  ][i]), true);
  VIZ.kl23g_alan = el => panel(el, ['Mastektomi','Aksiller diseksiyon','İnguinal herni','Ventral herni'], (S, i) => {
    if (i > 1) return flow(S, i === 2 ?
      ['İnguinal herni onarımı','Üst sınır: T10','Alt sınır: L2'] :
      ['Ventral herni onarımı','Cerrahi alanın düzeyi','Sağ ve sol tarafa enjeksiyon']);
    const levels = ['C7','C8','T1','T2','T3','T4','T5','T6'];
    const width = (S.w - 16) / levels.length;
    const center = k => 8 + (k + 0.5) * width;
    let svg = S.t(8, 22, 'Hedef dermatomlar', {c: 'b'});
    levels.forEach((level, k) => {
      const active = i === 1 || k >= 3;
      svg += S.kutu(8 + k * width, 38, width - 3, 40, {
        yazi: level, dolgu: active ? 'basic-soft' : 'paper', renk: active ? 'basic' : 'line'
      });
    });
    const injections = i === 1 ? [3, 4, 6] : [4, 6];
    injections.forEach(k => {
      const x = center(k);
      svg += S.ok([ [x, 118], [x, 81] ], {renk: 'clin'});
      svg += S.t(x, 139, levels[k], {a: 'middle', c: 'b', renk: 'clin'});
    });
    return svg + S.t(8, 173, 'Oklar: enjeksiyon düzeyleri', {c: 'm'});
  });
  VIZ.kl23g_pv = el => panel(el, ['Yüzey işaretleri','Parasagittal','Enine'], (S, i) => flow(S, [
    ['Transvers çıkıntıya temas','Kaudale yönel · 1 cm ilerle','Düzey başına 5 mL'],
    ['Kaudalden kraniyale','Kostotransvers bağı geç','5–10 mL · plevra öne itilir'],
    ['Lateralden mediale','Kostotransvers bağı geç','5–10 mL · plevra öne itilir']
  ][i]));
  VIZ.kl23g_esp = el => panel(el, ['Üst toraks','Alt toraks','Enjeksiyon'], (S, i) => {
    if (i === 2) return flow(S, ['Kas ile transvers çıkıntı arası','30–50 mL','Kraniyale ve kaudale yayılım']);
    return box(S, 8, i ? 'Latissimus dorsi' : 'Trapez ve romboid kaslar') +
      box(S, 55, 'Erektör spina') + S.t(S.w / 2, 122, 'HEDEF PLAN', {a: 'middle', c: 'b', renk: 'clin'}) +
      box(S, 136, 'Transvers çıkıntı', 'clin');
  });
  VIZ.kl23g_pecs = el => panel(el, ['PECS I','PECS II'], (S, i) => {
    const width = S.w - 32;
    const muscle = (y, label) => S.kutu(16, y, width, 32, {yazi: label, dolgu: 'basic-soft', renk: 'basic'});
    const fluid = y => S.kutu(52, y, S.w - 104, 28, {yazi: '10–15 mL', dolgu: 'clin-soft', renk: 'clin', r: 14});
    return muscle(4, 'Pektoralis majör') + fluid(38) + muscle(69, 'Pektoralis minör') +
      (i ? fluid(104) : '') + muscle(136, 'Serratus anterior');
  });
  VIZ.kl23g_pektoral = el => SEKIL.cizim(el, {
    baslik: 'Pektoral enjeksiyon planları', giris: 'Mavi sıvı alanları, PECS II’de ayrı ayrı hedeflenen iki kas aralığını gösterir. [[K7 s. 1952–1953]]',
    gorunumler: [{ad: 'Şematik kesit', resim: 'img/klinik/23g-pecs.webp', en: 1024, boy: 683,
      noktalar: [
        {x: 240, y: 201, ad: 'Pektoralis majör', metin: 'İlk enjeksiyon majör kasın derin yüzünde, pektoralis minörle arasındaki plana yapılır. [[K7 s. 1952]]'},
        {x: 472, y: 265, ad: 'PECS I planı', metin: 'Buradaki 10–15 mL enjeksiyon medial ve lateral pektoral sinirleri hedefler. [[K7 s. 1952]]'},
        {x: 730, y: 325, ad: 'Pektoralis minör', metin: 'İkinci plana ulaşmak için ilk enjeksiyondan sonra iğne minör kası geçer. [[K7 s. 1952–1953]]'},
        {x: 486, y: 385, ad: 'PECS II’nin ek planı', metin: 'Minör ile serratus anterior arasına ek 10–15 mL lokal anestezik verilir. [[K7 s. 1952–1953]]'},
        {x: 674, y: 469, ad: 'Serratus anterior', metin: 'Serratus anterior, pektoral kasların derininde ve kaburgaların yüzeyinde seçilir. [[K7 s. 1952]]'},
        {x: 226, y: 588, ad: 'Kaburga kesiti', metin: 'Pektoral kaslar tutunma yerlerine doğru izlendiğinde serratus anterior üçüncü ve dördüncü kaburgalar üzerinde görülür. [[K7 s. 1952]]'}
      ]}]
  });
  VIZ.kl23g_sap = el => SEKIL.cizim(el, {
    baslik: 'SAP bloğunda pozisyon', giris: 'Yüzüstü pozisyonda omuz abdüksiyonu, baş arkasındaki kol ve lateral prob yerleşimini bulun. [[K7 s. 1954–1955]]',
    gorunumler: [{ad: 'Yüzüstü pozisyon', resim: 'img/klinik/23g-sap.webp', en: 1024, boy: 512,
      noktalar: [
        {x: 340, y: 281, ad: 'Blok tarafındaki omuz', metin: 'Hasta yüzüstü yatarken blok yapılacak taraftaki omuz abdüksiyona getirilir. [[K7 s. 1954]]'},
        {x: 157, y: 157, ad: 'Kolun konumu', metin: 'Aynı taraftaki kol başın arkasına alınır. [[K7 s. 1954]]'},
        {x: 439, y: 371, ad: 'Lineer prob', metin: 'Prob önce sagittal yerleşimle dördüncü veya beşinci kaburgaya kadar sayar; bu kaburgalar enine kesitte tutularak orta aksiller hatta kaydırılır ve sonunda koronale yakın konuma gelir. Resimdeki prob yeri ve yönü şematiktir. [[K7 s. 1954–1955]]'}
      ]}]
  });
})();
