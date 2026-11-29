(function () {
  'use strict';
  const VIZ = window.VIZ;
  const ortakBoyut = [320, 190];
  const orta = {a: 'middle', c: 'b'};

  function adimlar(el, id, baslik, adlar, ciz) {
    return SEKIL.adim(el, {
      baslik, vb: ortakBoyut, oto: false,
      adimlar: adlar.map((ad, i) => ({ad, metin: KL25B_OKUMA[id][i], ciz: S => ciz(S, i)}))
    });
  }

  function akis(S, girdi, islem, sonuc) {
    return S.kutu(12, 8, 296, 44, {yazi: girdi}) +
      S.ok([ [160, 54], [160, 75] ], {renk: 'accent'}) +
      S.kutu(12, 78, 296, 40, {yazi: islem, dolgu: 'chip'}) +
      S.ok([ [160, 120], [160, 140] ], {renk: 'accent'}) +
      S.kutu(12, 143, 296, 41, {yazi: sonuc, renk: 'accent', dolgu: 'accent-soft'});
  }

  function akiSec(el, id, baslik, dallar) {
    return adimlar(el, id, baslik, dallar.map(d => d[0]), (S, i) => akis(S, ...dallar[i].slice(1)));
  }

  VIZ.kl25b_grup = el => {
    const gruplar = ['A', 'B', 'AB', 'O'];
    const antijenler = [ ['A'], ['B'], ['A','B'], [] ];
    const antikorlar = ['Anti-B','Anti-A','Anti-A/B yok','Anti-A ve anti-B'];
    return adimlar(el, 'grup', 'Eritrositteki antijen ve serumdaki antikor', gruplar, (S, i) => {
      const yuzey = antijenler[i].map((antijen, j, tumu) => {
        const x = tumu.length === 1 ? 83 : 61 + 44*j;
        const y = tumu.length === 1 ? 47 : 54;
        return S.daire(x, y, 13, {dolgu: 'basic-soft', renk: 'basic'}) + S.t(x,y+5,antijen,orta);
      }).join('');
      return S.t(83,24,'Eritrosit',orta) + S.t(239,24,'Serum',orta) +
        S.daire(83,92,46,{dolgu:'crit-soft',renk:'crit'}) + yuzey +
        S.t(83,99,gruplar[i]+' grubu',orta) +
        S.kutu(165,62,148,60,{dolgu:'accent-soft', renk:'accent', yazi:antikorlar[i]}) +
        S.t(160,169,i === 3 ? 'Yüzeyde A ve B antijeni yok' : 'Yüzey antijeni: '+antijenler[i].join(' ve '),orta);
    });
  };

  VIZ.kl25b_test = el => akiSec(el, 'test', 'Uyumluluk testinde örnek ve sonuç', [
    ['İleri ABO','Hastanın eritrositleri','Anti-A ve anti-B ile ayrı test','Eritrositin ABO grubu'],
    ['Ters ABO','Hastanın serumu','ABO grubu bilinen eritrositler','İleri gruplamayı doğrulama'],
    ['Rh','Hastanın eritrositleri + anti-D','D var mı?','D pozitif → Rh pozitif'],
    ['Tarama','Alıcı serumu + panel eritrositi','Bağlı antikor varsa + antiglobulin','Aglütinasyon → pozitif tarama'],
    ['Çapraz','Alıcı serumu + donör eritrositi','Seçilen üniteyle karşılaştırma','Üniteye karşı antikor araştırması']
  ]);

  VIZ.kl25b_karar = el => akiSec(el, 'karar', 'Hazırlık süresi ve eritrosit seçimi', [
    ['Negatif tarama','Planlı · antikor taraması negatif','ABO ve Rh uyumlu ünite','Ciddi hemoliz &lt; 1/10.000'],
    ['Yüksek risk','Pozitif tarama veya yüksek risk','Tam çapraz karşılaştırma','Seyrek antikorları da saptama'],
    ['Acil · grup kesin','Hızlı kan kaybı · grup biliniyor','Kısaltılmış çapraz karşılaştırma','ABO doğrulaması &lt; 5 dk'],
    ['Acil · grup belirsiz','Hızlı kan kaybı · grup kesin değil','Sonuç beklenemiyor','O Rh-negatif eritrosit']
  ]);

  VIZ.kl25b_banka = el => akiSec(el, 'banka', 'Tam kandan bileşen hazırlama', [
    ['Eritrosit','Tam kan','Santrifüj → eritrosit tabakası','≈250 mL · hematokrit %70'],
    ['Trombosit','İlk ayırmadan kalan üst sıvı','Yeniden santrifüj','Trombosit + 50–70 mL plazma'],
    ['TDP','Trombosit ayrıldıktan sonra plazma','Hızlı dondurma','TDP · labil faktör V ve VIII'],
    ['Kriyopresipitat','Taze donmuş plazma','Yavaş çözme → çökeltiyi ayırma','Faktör VIII ve fibrinojen']
  ]);

  VIZ.kl25b_set = el => SEKIL.cizim(el, {
    baslik:'Eritrosit ünitesi ve transfüzyon setinin filtresi',
    giris:'Üniteyi hastayla eşleştirin ve pıhtı ile artıkları tutan filtreyi bulun. [[K7 s. 2266]]',
    gorunumler:[{ad:'Transfüzyon seti',resim:'img/klinik/25b-transfuzyon-seti.webp', en:1024, boy:1024,
      noktalar:[
        {x:510,y:254,ad:'Eritrosit ünitesi',metin:KL25B_OKUMA.set[0]},
        {x:511,y:721,ad:'Set içi filtre',metin:KL25B_OKUMA.set[1]}
      ]}]
  });

  VIZ.kl25b_plazma = el => {
    const adlar = ['Başlangıç','Bir ünite','Hedef'];
    const olculer = ['10–15 mL/kg','%2–3','Normalin %30’u'];
    const aciklama = ['Başlangıçta verilen plazma hacmi','Erişkinde her faktör için artış','Amaçlanan faktör konsantrasyonu'];
    return adimlar(el, 'plazma', 'Plazma tedavisinde üç farklı ölçü', adlar, (S,i) =>
      adlar.map((ad,j) => S.kutu(4+j*106,16,100,38,{
        yazi:ad, dolgu:i===j?'accent-soft':'paper', renk:i===j?'accent':'line'
      })).join('') + S.ok([ [54+i*106,55],[160,83] ],{renk:'accent'}) +
      S.kutu(10,86,300,55,{yazi:olculer[i],renk:'accent',dolgu:'accent-soft'}) +
      S.t(160,171,aciklama[i],orta));
  };

  VIZ.kl25b_hucre = el => akiSec(el, 'hucre', 'Hücre desteği için klinik gerekçe', [
    ['Kanama','Kanama var','Trombosit sayısı veya işlevi düşük','Trombosit transfüzyonu'],
    ['Profilaksi','Spontan veya cerrahi kanama riski','Trombosit sayısı ve işlem türü','Profilaktik trombositi değerlendir'],
    ['Enfeksiyon','Nötropeni + bakteriyel enfeksiyon','Antibiyotiğe yanıt yok','Granülosit desteğini değerlendir']
  ]);

  VIZ.kl25b_travma = el => akiSec(el, 'travma', 'Kanamada bileşen ve faktör seçimi', [
    ['Erken travma','Ağır travma · erken resüsitasyon','Eritrosit + TDP + trombosit','1 : 1 : 1'],
    ['Bileşen seçimi','Perioperatif koagülopati','Uygun laboratuvar testi + algoritma','TDP / trombosit / kriyopresipitat'],
    ['Faktör desteği','Perioperatif koagülopati ve kanama','Beklenen yarar > olası tromboz riski','Faktör konsantresini değerlendir']
  ]);
})();
