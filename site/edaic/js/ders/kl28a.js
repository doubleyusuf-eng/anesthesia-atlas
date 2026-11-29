(function () {
  'use strict';
  const VIZ = window.VIZ;

  // Şemanın erişilebilir metni sayfada da bulunur. Kit kurulurken aynı içerik
  // seçilebilir dallara dönüşür; kaynak düğmelerini açıklamada koruruz.
  function satirlaraAyir(etiket, sinir) {
    const satirlar = [''];
    for (const kelime of etiket.split(' ')) {
      const i = satirlar.length - 1;
      const aday = (satirlar[i] + ' ' + kelime).trim();
      if (satirlar[i] && aday.length > sinir) satirlar.push(kelime);
      else satirlar[i] = aday;
    }
    return satirlar;
  }

  function karar(el, baslik) {
    const dallar = Array.from(el.querySelectorAll('[data-kl28a-secim]'), satir => ({
      ad: satir.dataset.kl28aSecim,
      dugumler: satir.querySelector('b').textContent.split(' → '),
      metin: satir.querySelector('p').innerHTML
    }));
    return SEKIL.sahne(el, {
      baslik, vb: [636, 122], vbDar: [320, 204],
      secenek: {id:'dal', ad:baslik, liste:dallar.map((dal,i) => ({d:String(i), ad:dal.ad}))},
      ciz(S, t, p) {
        return dallar[p.dal].dugumler.map((etiket,i) => {
          const x = S.dar ? 8 : 5 + 217*i;
          const y = S.dar ? 4 + 73*i : 20;
          const w = S.dar ? 304 : 190;
          const h = S.dar ? 52 : 82;
          const renk = ['basic', 'clin', 'accent'][i];
          const yazi = satirlaraAyir(etiket, S.dar ? 28 : 19).map(s => S.esc(s));
          const kutu = S.kutu(x,y,w,h,{renk, dolgu:renk+'-soft', yazi});
          if (i === 2) return kutu;
          const ok = S.dar
            ? [ [160,y+h+2], [160,y+70] ]
            : [ [x+w+2,61], [x+214,61] ];
          return kutu + S.ok(ok,{renk:'muted'});
        }).join('');
      },
      metin: p => dallar[p.dal].metin
    });
  }

  VIZ.kl28a_yol = el => karar(el, 'Günübirlik derlenme yolu');
  VIZ.kl28a_hiz = el => karar(el, 'Ajan ve maruziyetin uyanmaya etkisi');
  VIZ.kl28a_bulgu = el => karar(el, 'Erken bulgunun ayırıcı tanısı');
  VIZ.kl28a_tani = el => karar(el, 'Gecikmiş uyanmada ayırt edici bulgu');
  VIZ.kl28a_nakil = el => karar(el, 'Ameliyathaneden çıkış ve nakil kararı');

  VIZ.kl28a_yatak = el => SEKIL.cizim(el, {
    baslik:'PACU yatağında izlem ve müdahale araçları',
    giris:'Yatak çevresinde hastaya, monitöre ve infüzyon araçlarına erişim sağlanmalıdır. [[K7 s. 2424]]',
    gorunumler:[{
      ad:'Yatak başı', resim:'img/klinik/28a-yatak.webp', en:1024, boy:683,
      noktalar:[
        {x:107,y:100,ad:'Hasta monitörü',metin:'Birinci fazda EKG, SpO₂ ve otomatik noninvaziv kan basıncı her hastada izlenir. [[K7 s. 2424]]'},
        {x:455,y:94,ad:'Oksijen',metin:'Her yatak için en az bir oksijen çıkışı bulunmalıdır. [[K7 s. 2424]]'},
        {x:662,y:159,ad:'Aspirasyon sistemi',metin:'Her yatağın en az bir aspirasyon çıkışı olmalıdır. [[K7 s. 2424]]'},
        {x:779,y:109,ad:'Elektrik prizi',metin:'Çok sayıda prizden en az biri yedek acil güç kaynağına bağlı olmalıdır. [[K7 s. 2424]]'},
        {x:919,y:205,ad:'İnfüzyon pompası',metin:'PACU’da infüzyon pompaları bulunmalı ve düzenli olarak kontrol edilmelidir. [[K7 s. 2425]]'}
      ]
    }]
  });
  VIZ.kl28a_pozisyon = el => SEKIL.cizim(el, {
    baslik:'Nakilde baş aşağı, sırtı yükseltilmiş ve lateral pozisyonlar',
    giris:'Hipovolemi, pulmoner işlev bozukluğu ve üst hava yoluna kanama riski farklı nakil pozisyonlarından yarar görebilir. [[K7 s. 2428]]',
    gorunumler:[{
      ad:'Transport sedyesi', resim:'img/klinik/28a-pozisyon.webp', en:1024, boy:1121,
      noktalar:[
        {x:218,y:180,ad:'Baş aşağı · Trendelenburg',metin:'Baş ucunun ayaklardan aşağıda olduğu bu pozisyon hipovoleminin yönetiminde yararlıdır. [[K7 s. 2428]]'},
        {x:254,y:527,ad:'Sırt desteği yükseltilmiş',metin:'Altta yatan pulmoner işlev bozukluğunda hastanın sırtını yükselterek taşımak yararlıdır. [[K7 s. 2428]]'},
        {x:327,y:850,ad:'Lateral · yan yatış',metin:'Kusma veya üst hava yolu kanaması riski yüksekse yan yatış drenajı kolaylaştırır ve obstrüksiyonu önlemeye yardımcı olur. [[K7 s. 2428]]'}
      ]
    }]
  });
})();
