(function () {
  'use strict';
  const VIZ = window.VIZ;
  VIZ.an02b_bolunme = el => SEKIL.cizim(el, {
    baslik: 'Gelişen kalpte bölünme', giris: 'Ortak atriyoventriküler açıklığı, atriyumu ve çıkış yolunu ayrı kesitlerde inceleyin. [[K5 s. 92–93]]',
    gorunumler: [
      { ad: 'AV açıklık', resim: 'img/anatomi/02b-septasyon.webp', en: 1024, boy: 437, kirp: [0, 12, 330, 408],
        noktalar: [
          { x: 166, y: 218, ad: 'Endokardiyal yastıklar', metin: 'Dorsal ve ventral yastıklar orta hatta birleşerek ortak atriyoventriküler açıklığı ikiye ayırır. [[K5 s. 92]]' },
          { x: 82, y: 218, ad: 'Sağ açıklık', metin: 'Birleşen yastıkların sağında triküspit açıklık kalır. [[K5 s. 92]]' },
          { x: 245, y: 219, ad: 'Sol açıklık', metin: 'Yastıkların solundaki geçit mitral açıklıktır. [[K5 s. 92]]' },
        ] },
      { ad: 'Atriyum', resim: 'img/anatomi/02b-septasyon.webp', en: 1024, boy: 437, kirp: [334, 23, 402, 382],
        noktalar: [
          { x: 569, y: 141, ad: 'Foramen sekundum', metin: 'Septum primum ortak atriyumun tavanından ve arka duvarından iner. [[K5 s. 92]] Yastıklarla birleşmeden önce üst bölümünde foramen sekundum oluşur. [[K5 s. 92]]' },
          { x: 459, y: 224, ad: 'Septum sekundum', metin: 'Primumun sağındaki ikinci yaprak aşağı uzanır ve serbest alt kenarı primumdaki deliği örter. [[K5 s. 92]]' },
          { x: 426, y: 277, ad: 'Serbest alt kenar', metin: 'Örtüşen iki yaprak, kanın sağ atriyumdan sol atriyuma geçebildiği kapaklı yolu, foramen ovaleyi oluşturur. [[K5 s. 92–93]]' },
        ] },
      { ad: 'Çıkış yolu', resim: 'img/anatomi/02b-septasyon.webp', en: 1024, boy: 437, kirp: [739, 0, 285, 437],
        noktalar: [
          { x: 881, y: 167, ad: 'Spiral septum', metin: 'Trunkus arteriozusu bölen spiral septum aşağı büyüyüp ventriküller arasındaki kaslı septumla birleşir. [[K5 s. 93]]' },
          { x: 849, y: 40, ad: 'Pulmoner trunkus', metin: 'Ortak çıkış ayrılınca sağ ventrikülden gelen kan pulmoner trunkusa yönelir. [[K5 s. 93]]' },
          { x: 966, y: 24, ad: 'Aort', metin: 'Sol ventrikülün çıkışı aorta açılır. [[K5 s. 93]]' },
        ] },
    ],
  });

  VIZ.an02b_ark = el => SEKIL.cizim(el, {
    baslik: 'Rekürren laringeal sinirin dönüşü', giris: 'Her tarafta vagusu bulun ve dalının larinkse doğru döndüğü yeri seçin. [[K5 s. 94–95]]',
    gorunumler: [
      { ad: 'Sağ', resim: 'img/anatomi/02b-rekurren.webp', en: 1024, boy: 512, kirp: [0, 0, 425, 508],
        noktalar: [
          { x: 225, y: 140, ad: 'Sağ vagus', metin: 'Larinkse giden rekürren dal vagustan ayrılır. [[K5 s. 94]]' },
          { x: 141, y: 258, ad: 'Sağ subklavyen arter', metin: 'Beşinci ark ile distal altıncı ark gerileyince sağdaki dönüşü dördüncü arkın türevi olan subklavyen arter belirler. [[K5 s. 94]]' },
          { x: 240, y: 323, ad: 'Sağ rekürren sinir', metin: 'Sağda sinir, dördüncü arkın türevi olan sağ subklavyen arterin etrafında kıvrılır. [[K5 s. 94]]' },
        ] },
      { ad: 'Sol', resim: 'img/anatomi/02b-rekurren.webp', en: 1024, boy: 512, kirp: [500, 0, 524, 510],
        noktalar: [
          { x: 836, y: 83, ad: 'Sol vagus', metin: 'Sol rekürren laringeal sinir vagusun bir dalıdır. [[K5 s. 94]]' },
          { x: 661, y: 210, ad: 'Aort arkı', metin: 'Aort arkı, kendisinden çok daha küçük olan ligamentum arteriozumun üzerinden geçer. [[K5 s. 94–95]]' },
          { x: 766, y: 303, ad: 'Ligamentum arteriozum', metin: 'Pulmoner trunkusla bağlantılı kalan sol altıncı ark dorsal aortla bağlantısını korur: fetüste duktus arteriozusu, erişkinde bu bağı oluşturur. [[K5 s. 94–95]]' },
          { x: 808, y: 294, ad: 'Sol rekürren sinir', metin: 'Solda sinir, ligamentum arteriozumun çevresinde bir halka oluşturmayı sürdürür. [[K5 s. 94–95]]' },
        ] },
    ],
  });

  // İki yerel kesit aynı evreyi gösterir. Lümenler açıkken akım yolu süreklidir.
  const evreMetni = {
    fetal: 'Alt kavadan gelen kan sağ atriyumdan foramen ovale yoluyla sola geçer. [[K5 s. 95]] Pulmoner trunkustaki kanın çoğu duktus arteriozus üzerinden inen aorta yönelir. [[K5 s. 96]]',
    kapali: 'Akciğerler genişlediğinde sağ atriyum basıncı düşer, sol atriyum basıncı yükselir. Yapraklar birbirine yaslanır. [[K5 s. 96]] Oksijen geriliminin artmasıyla duktus kasılır ve akım kesilir. Anatomik kapanma 2–3 ayda tamamlanır. [[K5 s. 96]]',
  };

  function atriyum(S, t, acik) {
    const doku = S.renk('clin-soft'), kenar = S.renk('clin');
    const yaprak = acik ? 'Q154 109 190 76 Q192 117 164 151' : 'Q154 111 155 76 Q143 110 164 151';
    const yol = [ [57,158], [83,145], [112,139], [136,132], [150,124], [156,107], [167,88], [179,68], [218,63] ];
    return S.t(150, 17, 'Foramen ovale', {a:'middle', c:'b'})
      + `<path d="M24 115 C18 69 47 39 91 37 Q124 35 145 44 Q192 22 231 41 C277 62 283 107 271 145 Q256 179 210 182 Q178 182 152 161 Q111 185 70 177 Q31 170 24 115Z" fill="${doku}" stroke="${kenar}" stroke-width="2"/>
        <path d="M35 111 C30 74 58 49 95 48 Q120 47 135 52 Q132 90 135 117 Q139 130 146 116 Q158 86 155 53 C207 25 269 59 263 112 Q266 163 220 171 Q182 178 164 151 ${yaprak} Q153 165 146 150 C110 181 47 173 35 127Z" fill="${S.renk('paper')}" stroke="${kenar}" stroke-width="1.5"/>`
      + (acik ? S.ok(yol, {renk:'basic'}) + S.akis(yol,t,{renk:'basic',n:4,hiz:0.17,r:3.5}) : '')
      + S.t(83,92,'Sağ atriyum',{a:'middle',c:'k'})
      + S.t(221,134,'Sol atriyum',{a:'middle',c:'k'})
      + S.t(150,210,acik ? 'Kapakçık açık' : 'Yapraklar temas eder',{a:'middle',c:'b k'});
  }

  function arterler(S, t, acik) {
    // Duktus pulmoner bifurkasyonu aort istmusuna bağlar.
    const boru = (d, kalinlik, renk) =>
      `<path d="${d}" fill="none" stroke="${S.renk(renk)}" stroke-width="${kalinlik}"/>`;
    const pulmoner = 'M91 168 Q104 132 102 104 Q99 79 67 56';
    const aort = 'M176 47 Q227 48 230 91 L232 168';
    const kanal = 'M102 108 C139 115 185 99 229 85';
    const yol = [ [94,162], [100,140], [103,112], [122,109], [149,107], [179,100], [205,93], [227,88], [230,105], [232,161] ];
    const akciger = [ [93,161], [100,138], [102,111], [99,94], [90,77], [69,57] ];
    return S.t(150,17,'Duktus arteriozus',{a:'middle',c:'b'})
      + boru(kanal,acik ? 24 : 16,'clin')
      + boru(pulmoner,34,'basic') + boru(aort,41,'clin')
      + boru(pulmoner,24,'paper') + boru(aort,30,'paper')
      + (acik ? boru(kanal,15,'paper') : '')
      + S.ok(acik ? yol : akciger,{renk:'basic'})
      + S.akis(acik ? yol : akciger,t,{renk:'basic',n:5,hiz:0.15,r:3.5})
      + S.t(56,42,'Akciğere',{a:'middle',c:'k'})
      + S.t(78,189,'Pulmoner trunkus',{a:'middle',c:'k'})
      + S.t(235,189,'İnen aort',{a:'middle',c:'k'})
      + S.t(150,210,acik ? 'Duktus açık' : 'Duktus kasılır',{a:'middle',c:'b k'});
  }

  VIZ.an02b_fetus = el => SEKIL.sahne(el, {
    baslik: 'Foramen ovale ve duktus arteriozusta akım', vb: [640,232], vbDar: [320,458],
    hareket: true,
    secenek: {id:'evre', ad:'Dolaşım', liste:[{d:'fetal',ad:'Fetüste'},{d:'kapali',ad:'Doğum sonrası'}]},
    metin: p => evreMetni[p.evre],
    ciz: (S,t,p) => {
      const acik = p.evre === 'fetal';
      return `<g transform="translate(10 7)">${atriyum(S,t,acik)}</g>
        <g transform="translate(${S.dar ? '10 236' : '330 7'})">${arterler(S,t,acik)}</g>`;
    },
  });

  VIZ.an02b_fallot = el => SEKIL.cizim(el, {
    baslik: 'Fallot tetralojisinde ventrikül çıkışları',
    giris: 'Septumun üst kenarını bulun. Açıklığın ve aort kökünün iki ventrikülle ilişkisini inceleyin. [[K5 s. 97]]',
    gorunumler: [{ad:'Önden açılmış ventriküller', resim:'img/anatomi/02b-fallot.webp', en:1024, boy:936,
      noktalar: [
        {x:333,y:238,ad:'Dar pulmoner çıkış',metin:'Spiral septum trunkusu eşit olmayan böler ve pulmoner trunkus daralır. [[K5 s. 97]]'},
        {x:532,y:210,ad:'Ata binen aort',metin:'Geniş aort kökü septumun iki yanına açılır. Sağ ventriküldeki desatüre kan doğrudan aorta geçebilir. [[K5 s. 97]]'},
        {x:485,y:389,ad:'Ventriküler septal defekt',metin:'Yer değiştiren septum interventriküler septumu kapatamaz. Sağ ventrikülden gelen desatüre kan bu defektten sol ventriküle geçer. [[K5 s. 97]]'},
        {x:81,y:524,ad:'Sağ ventrikül hipertrofisi',metin:'Dar pulmoner çıkışa karşı çalışan sağ ventrikülün kas duvarı kalınlaşır. [[K5 s. 97]]'},
      ]}],
  });

  VIZ.an02b_kilif = el => SEKIL.cizim(el, {
    baslik: 'Sağ karotis kılıfı', giris: 'Ön taraf üsttedir. Damarları ve iki siniri seçin. [[K5 s. 99]]',
    gorunumler: [{ ad: 'Enine kesit', resim: 'img/anatomi/02b-kilif.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 354, y: 336, ad: 'İnternal juguler ven', metin: 'Ven, alt boyunda ana karotisin lateralinde ve onunla aynı kılıfta seyreder. [[K5 s. 99]]' },
        { x: 677, y: 321, ad: 'Ana karotis arteri', metin: 'Karotis nabzı sternokleidomastoidin medial kenarının medialinde hissedilebilir. [[K5 s. 104]]' },
        { x: 520, y: 415, ad: 'Vagus', metin: 'Vagus, ven ile arter arasındaki aralığın arka bölümündedir. [[K5 s. 99]]' },
        { x: 439, y: 495, ad: 'Servikal sempatik zincir', metin: 'Zincir, ortak kılıfın hemen arkasından yukarı çıkar. [[K5 s. 99]]' },
      ] }],
  });
  VIZ.an02b_venler = el => SEKIL.cizim(el, {
    baslik: 'Brakiyosefalik venlerin birleşmesi', giris: 'Önden bakarken hastanın sağı solda kalır. Bir damarı seçerek yolunu izleyin. [[K5 s. 100–101]]',
    gorunumler: [{ ad: 'Önden', resim: 'img/anatomi/02b-venler.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 315, y: 120, ad: 'Sağ internal juguler ven', metin: 'Sigmoid sinüs juguler foramende internal juguler ven olarak devam eder. [[K5 s. 98]]' },
        { x: 176, y: 324, ad: 'Sağ subklavyen ven', metin: 'Aksiller venin devamı olan damar anterior skalenin medial kenarında internal jugulerle birleşir. [[K5 s. 100]]' },
        { x: 345, y: 418, ad: 'Sağ brakiyosefalik ven', metin: 'Yaklaşık 3 cm uzunluğundaki ven manubriumun sağ kenarı arkasında aşağı iner. [[K5 s. 100]]' },
        { x: 705, y: 120, ad: 'Sol internal juguler ven', metin: 'Klavikulanın sternal ucunun arkasında subklavyen vene katılır. [[K5 s. 98]]' },
        { x: 829, y: 323, ad: 'Sol subklavyen ven', metin: 'Torasik kanalın son ucu solda bu vene açılır. [[K5 s. 100]]' },
        { x: 538, y: 420, ad: 'Sol brakiyosefalik ven', metin: 'Yaklaşık 6 cm uzunluğundadır ve manubriumun arkasından oblik geçer. [[K5 s. 101]]' },
        { x: 382, y: 605, ad: 'Superior vena kava', metin: 'İki brakiyosefalik ven birinci kostal kıkırdağın alt kenarında birleşir. [[K5 s. 101]]' },
      ] }],
  });

  VIZ.an02b_kesit = el => SEKIL.cizim(el, {
    baslik: 'Juguler giriş ve kateter ucunun konumu', giris: 'Boyun kesitinde ultrasonla tanınan yapıları, ikinci görünümde kateter ucunun kava ile ilişkisini seçin. [[K5 s. 102–103]]',
    gorunumler: [
      { ad: 'Boyun kesiti', resim: 'img/anatomi/02b-juguler-kesit.webp', en: 1024, boy: 683, kirp: [0, 0, 850, 468],
        noktalar: [
          { x: 452, y: 78, ad: 'Deri', metin: 'Kesitin yüzeyindeki ince tabaka deridir. [[K5 s. 102]]' },
          { x: 398, y: 129, ad: 'Deri altı', metin: 'İğne deriyi geçtikten sonra deri altı dokusundan ilerler. [[K5 s. 102]]' },
          { x: 354, y: 390, ad: 'İğne ucu', metin: 'Uç internal juguler ven lümenindedir ve ultrasonla gerçek zamanlı izlenebilir. [[K5 s. 102–103]]' },
          { x: 241, y: 366, ad: 'İnternal juguler ven', metin: 'İğnenin girdiği ven, sağ alt boyunda ana karotisin lateralindedir. [[K5 s. 99]] [[K5 s. 102]]' },
          { x: 542, y: 403, ad: 'Karotis arteri', metin: 'Vene komşu karotis aynı ultrason kesitinde ayırt edilir. [[K5 s. 102–103]]' },
        ] },
      { ad: 'Kateter ucu', resim: 'img/anatomi/02b-kaval-uc.webp', en: 1024, boy: 683, kirp: [398, 25, 280, 465],
        noktalar: [
          { x: 441, y: 155, ad: 'Superior vena kava', metin: 'Juguler ve subklavyen yollardan ilerletilen santral kateterin hedef damarı superior vena kavadır. [[K5 s. 103]]' },
          { x: 467, y: 281, ad: 'Kateter ucu', metin: 'Uç vena kava superior içinde, sağ atriyuma girdiği noktada durur. [[K5 s. 103]]' },
          { x: 530, y: 395, ad: 'Sağ atriyum', metin: 'Kateter ucu, vena kava superiorun sağ atriyuma girdiği noktada kava içinde yerleştirilmelidir. [[K5 s. 103]]' },
        ] },
    ],
  });
})();
