(function () {
  'use strict';
  const VIZ = window.VIZ;
  const boyut = { vb: [340, 148], vbDar: [340, 148] };
  const orta = { a: 'middle', c: 'b' };
  const secenek = (ad, liste) => ({id:'dal', ad, liste:liste.map(ad => ({d:ad, ad}))});
  function karar(el, id, soru, kok, ozelCizim) {
    const dallar = KL22D_DALLAR[id];
    const secili = p => dallar.find(([ad]) => ad === p.dal);
    return SEKIL.sahne(el, {
      ...boyut, baslik:soru, secenek:secenek(soru,dallar.map(([ad]) => ad)),
      ciz(S,t,p) {
        const [ad,sonuc] = secili(p);
        if (ozelCizim) return ozelCizim(S, ad, sonuc);
        return S.t(170,20,kok,orta) +
          S.kutu(35,32,270,37,{yazi:ad}) + S.ok([[170,70],[170,91]],{renk:'clin'}) +
          S.kutu(12,94,316,43,{yazi:sonuc,renk:'clin',dolgu:'clin-soft'});
      },
      metin:p => secili(p)[2]
    });
  }
  function resim(el, dosya, baslik, boy, kirp, noktalar, giris) {
    return SEKIL.cizim(el, {baslik,giris,gorunumler:[{
      ad:baslik, resim:dosya, en:1024,boy,kirp,
      noktalar:noktalar.map(([x,y,ad,metin]) => ({x,y,ad,metin}))
    }]});
  }
  function basamak(el, id, baslik) {
    const dallar = KL22D_DALLAR[id];
    return SEKIL.adim(el,{
      vb:[340,130],vbDar:[340,130],baslik,
      adimlar:dallar.map(([ad,sonuc,metin],i) => ({
        ad,metin,ciz(S) {
          let c = S.cizgi([[44,31],[296,31]],{renk:'line'});
          dallar.forEach((_,j)=>{
            c += S.daire(44+84*j,31,j===i ? 11 : 7,{dolgu:j<=i ? 'clin' : 'paper',renk:'clin'});
          });
          return c + S.t(170,72,ad,orta) + S.kutu(26,85,288,36,{yazi:sonuc,dolgu:'clin-soft',renk:'clin'});
        }
      }))
    });
  }
  VIZ.kl22d_kateteryolu = el => basamak(el,'kateteryolu','Epidural kateterin yolu');
  VIZ.kl22d_bolus = el => basamak(el,'bolus','Epidural ek doz');
  VIZ.kl22d_gecis = el => basamak(el,'gecis','Kaudal giriş');
  VIZ.kl22d_duzey = el => karar(el,'duzey','Giriş bölgesini seçin','Epidural giriş');
  VIZ.kl22d_igne = el => resim(el,'img/klinik/22d-igne.webp','Epidural iğne uçları',342,[600,10,424,325],[
    [915,88,'Tuohy','En sık kullanılan epidural iğnenin künt ve hafif kıvrık ucu, ligamentum flavumu geçince durayı itebilir. [[K7 s. 1834]]'],
    [910,261,'Crawford','Alt sıradaki düz uçlu Crawford iğnesiyle dural ponksiyon olasılığı daha yüksek olabilir. [[K7 s. 1834]]']
  ],'Üstte kıvrık, altta düz uç yer alır, standart epidural iğnenin uç kavsi 15–30°’dir. [[K7 s. 1834]]');
  VIZ.kl22d_aralik = el => karar(el,'aralik','Yöntemi veya yanıltıcı durumu seçin','İğne ucunun verdiği işaret');
  VIZ.kl22d_test = el => karar(el,'test','Test dozunu hangi koşulda yorumluyorsunuz?','', (S,ad,sonuc) => {
    const spinal = ad === 'İntratekal';
    const x = spinal ? 84 : 256;
    return S.kutu(3,7,162,42,{yazi:'45 mg lidokain',renk:spinal ? 'clin' : 'line'}) +
      S.kutu(175,7,162,42,{yazi:'15 µg epinefrin',renk:spinal ? 'line' : 'clin'}) +
      S.ok([[x,50],[x,68],[170,68],[170,86]],{renk:'clin'}) +
      S.kutu(8,89,324,47,{yazi:sonuc,dolgu:'clin-soft',renk:'clin'});
  });
  VIZ.kl22d_yayilim = el => karar(el,'yayilim','Kitap örneğinde boyu değiştirin','', (S,ad,sonuc) => {
    const kisa = ad === 'Kısa boy';
    return S.t(20,23,'L4–L5 → T4', {c:'b'}) + S.t(20,54,kisa ? '1 mL / segment' : '2 mL / segment') +
      S.kutu(20,65,300,25,{r:4}) + S.kutu(20,65,kisa ? 150 : 300,25,{r:4,dolgu:'clin',renk:'clin'}) +
      S.t(20,118,sonuc,{c:'b'});
  });
  VIZ.kl22d_ilac = el => SEKIL.sahne(el,{
    vb:[340,222],vbDar:[340,222],baslik:'Konsantrasyon ve motor blok',
    secenek:secenek('Ajanı seçin',KL22D_ILAC.map(([ad])=>ad)),
    ciz(S,t,p) {
      const [,hiz,satirlar] = KL22D_ILAC.find(([ad])=>ad === p.dal);
      let c = S.t(15,23,'Başlangıç · '+hiz,{c:'b'}) + S.t(15,55,'Çözelti') + S.t(177,55,'Motor blok');
      satirlar.forEach(([oran,,motor],i) => {
        const y = 67+48*i;
        c += S.kutu(10,y,108,35,{yazi:oran}) + S.ok([[122,y+18],[155,y+18]],{renk:'clin'}) +
          S.kutu(160,y,170,35,{yazi:motor,renk:'clin',dolgu:'clin-soft'});
      });
      return c;
    },
    metin:p => {
      const [ad,hiz,satirlar] = KL22D_ILAC.find(([ad])=>ad === p.dal);
      const [dusuk,,ilk] = satirlar[0], [yuksek,,son] = satirlar[satirlar.length-1];
      return ad+' için başlangıç '+hiz.toLocaleLowerCase('tr')+' olarak sınıflanır, '+dusuk+' çözeltide motor blok '+ilk.toLocaleLowerCase('tr')+', '+yuksek+' çözeltide '+son.toLocaleLowerCase('tr')+' düzeydedir. [[K7 s. 1839]]';
    }
  });
  VIZ.kl22d_ph = el => basamak(el,'ph','Lokal anesteziğin pH değişimi');
  VIZ.kl22d_eksik = el => karar(el,'eksik','Blok dağılımını seçin','Muayenede hangi bulgu var?');
  VIZ.kl22d_hiatus = el => resim(el,'img/klinik/22d-hiatus.webp','Sakrumun alt ucu, arkadan',1229,[263,688,500,541],[
    [509,888,'Sakral hiatus','S4 ve S5 laminalarının birleşmediği alandaki açıklık sakral epidural aralığa girişi sağlar. [[K7 s. 1841]]'],
    [444,921,'Sakral boynuz','Karşı taraftaki eşiyle birlikte palpasyonda hiatusu iki yandan sınırlar. [[K7 s. 1841]]'],
    [506,1061,'Koksiks','Palpasyonda koksiksin üzerinde, iki kemik çıkıntı arasında bir çentik aranır. [[K7 s. 1841]]']
  ],'Koksiksin yukarısındaki çentik, iki sakral boynuz arasında palpe edilir. [[K7 s. 1841]]');
  VIZ.kl22d_pozisyon = el => resim(el,'img/klinik/22d-pozisyon.webp','Kaudal blok için hasta pozisyonları',683,undefined,[
    [502,103,'Çocukta yan yatış','Çocuk yan veya yüzüstü yatırılarak bir ya da iki kalçası fleksiyona alınır ve hiatus elle bulunur. [[K7 s. 1842]]'],
    [516,391,'Erişkinde yüzüstü çakı','Anorektal ameliyat için kullanılan yüzüstü çakı pozisyonunda kaudal enjeksiyon yapılabilir. [[K7 s. 1843–1844]]']
  ],'Çocukta kalça fleksiyonu ile hiatus palpe edilir, erişkinde enjeksiyon anorektal cerrahi pozisyonunda yapılabilir. [[K7 s. 1842–1844]]');
})();
