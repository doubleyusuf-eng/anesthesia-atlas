(function () {
  'use strict';
  const VIZ = window.VIZ;

  function karar(el, id, ad) {
    const dallar = RS01B_DALLAR[id];
    return SEKIL.sahne(el, {
      baslik: ad, vb: [540, 211], vbDar: [320, 211],
      secenek: {id: 'dal', ad, liste: dallar.map(([etiket], i) => ({ad: etiket, d: String(i)}))},
      ciz(S, t, p) {
        const klinikYol = dallar[Number(p.dal)].slice(1, 4);
        const renkler = ['basic', 'clin', 'accent'];
        return klinikYol.map((satir, i) => {
          const y = 6 + 73 * i;
          const kutu = S.kutu(3, y, S.w - 6, 51, {
            yazi: satir.replace(/</g, '&lt;'), renk: renkler[i], dolgu: renkler[i] + '-soft'
          });
          return kutu + (i < 2 ? S.ok([ [S.w/2, y+52], [S.w/2, y+70] ], {renk:'muted'}) : '');
        }).join('');
      },
      metin: p => dallar[Number(p.dal)][4]
    });
  }

  function resim(el, id, dosya, baslik, boy, giris, kirp) {
    const noktalar = RS01B_RESIM[id].map(([x,y,ad,metin]) => ({x,y,ad,metin}));
    return SEKIL.cizim(el, {baslik, giris, gorunumler: [{
      ad:baslik, resim:dosya, en:1024, boy, kirp, noktalar
    }]});
  }

  VIZ.rs01b_tibia = el => resim(el, 'tibia', 'img/resus/01b-tibia.webp', 'Proksimal tibiada kemik içi yol', 1536,
    'Cihazın gövdesini, ilik boşluğundaki ucu ve girişin bulunduğu kemiği seçin. [[K7 s. 1546]]', [65,0,860,670]);
  VIZ.rs01b_kanama = el => karar(el, 'kanama', 'Resüsitasyona yanıtı seçin');
  VIZ.rs01b_lezyon = el => karar(el, 'lezyon', 'Primer yaralanmayı seçin');
  VIZ.rs01b_epidural = el => karar(el, 'epidural', 'Hematoma uygun karar dalını seçin');
  VIZ.rs01b_ikincil = el => karar(el, 'ikincil', 'Perfüzyon önceliğini belirleyin');
  VIZ.rs01b_izlem = el => karar(el, 'izlem', 'İzlem koşulunu seçin');
  VIZ.rs01b_tedavi = el => karar(el, 'tedavi', 'İKB’yi etkileyen değişkeni seçin');
  VIZ.rs01b_kolon = el => resim(el, 'kolon', 'img/resus/01b-kolon.webp', 'Vertebra gövdesi ve arka elemanlar', 683,
    'Gövdenin ön bölümünden spinöz çıkıntıya doğru kolonları izleyin. [[K7 s. 1553]]');
  VIZ.rs01b_ikinci = el => karar(el, 'ikinci', 'İlk görüntüleme bulgusunu seçin');
  VIZ.rs01b_kord = el => karar(el, 'kord', 'Yaralanma örüntüsünü seçin');

  VIZ.rs01b_perfuzyon = el => SEKIL.sahne(el, {
    baslik:'OAB’den İKB çıkarılınca kalan serebral perfüzyon basıncı',
    vb:[540,190], vbDar:[320,190],
    secenek:{id:'oab', ad:'Örnek OAB', liste:[{ad:'90 mmHg',d:'90'},{ad:'60 mmHg',d:'60'}]},
    param:[{id:'ikb', ad:'İKB', min:20, max:25, adim:5, deger:20, birim:'mmHg'}],
    ciz(S,t,p) {
      const oab = Number(p.oab), spb = oab - p.ikb;
      const birim = (S.w-36)/90, en = birim*oab, kalan = birim*spb;
      return S.t(18,27,'OAB  '+oab+' mmHg',{c:'b'}) +
        S.kutu(18,40,en,30,{renk:'basic',dolgu:'basic-soft'}) +
        S.kutu(18,82,kalan,30,{renk:'clin',dolgu:'clin-soft'}) +
        S.kutu(18+kalan,82,birim*p.ikb,30,{renk:'warn',dolgu:'warn-soft'}) +
        S.t(18,138,'SPB  '+spb,{renk:'clin',c:'b'}) +
        S.t(18+en,138,'İKB  '+p.ikb,{a:'end',renk:'ink',c:'b'}) +
        S.t(S.w/2,172,oab+' − '+p.ikb+' = '+spb+' mmHg',{a:'middle',c:'b'});
    },
    metin:p => 'Örnek OAB '+p.oab+' mmHg ve İKB '+p.ikb+' mmHg iken hesaplanan SPB '+(Number(p.oab)-p.ikb)+' mmHg’dir. [[K7 s. 1551]]'
  });
})();
