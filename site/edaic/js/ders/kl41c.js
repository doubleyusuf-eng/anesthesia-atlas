(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = { a: 'middle' };

  // Kaynakta iki modelin de eksenleri nitel. Çizim koordinatları test puanı değildir.
  const seyir = [
    { ad: 'Kararlı', renk: 'ink', yol: 'M0 85 H100', metin: 'Çoğunluk başlangıçtaki bilişsel seyrini sürdürür.' },
    { ad: 'İyileşme', renk: 'ok', yol: 'M0 85 H30 C40 85 44 42 58 42 H100', metin: 'Ağrı azalıp hareketlilik arttığında bazı kişiler başlangıç düzeyinin üstüne çıkar.' },
    { ad: 'Derlenme', renk: 'basic', yol: 'M0 85 H28 C31 85 31 151 37 151 S47 85 61 85 H100', metin: 'Akut düşüş yaşayanların çoğu toparlar. Bazılarında bilişsel gerileme daha sonra yeniden başlar.' },
    { ad: 'Süren kayıp', renk: 'crit', yol: 'M0 65 L28 85 C32 90 32 150 38 150 S49 111 58 115 L100 172', metin: 'Ameliyata zaten gerileyen bir seyirle giren az sayıda kişide tam derlenme görülmeyebilir.' }
  ];
  VIZ.kl41c_zaman = el => SEKIL.sahne(el, {
    baslik: 'Göreceli bilişsel yeteneğin ameliyat çevresindeki seyri', vb: [640, 240], vbDar: [360, 240],
    secenek: { id: 'tip', ad: 'İzlenecek seyir', liste: seyir.map((s,i) => ({d:String(i), ad:s.ad})) },
    ciz(S,t,p) {
      const gen = S.w - 62, x = u => 27 + u * gen;
      let svg = S.t(15, 21, 'Göreceli bilişsel yetenek ↑', { c:'b' });
      const etiketler = ['Bazal', 'Cerrahi', '1–3 ay', '1–5 yıl'];
      [0, 0.3, 0.61, 1].forEach((u,i) => {
        svg += S.cizgi([ [x(u), 38], [x(u), 196] ], { renk:'line', kesik:true })
          + S.t(x(u), 219, etiketler[i], orta);
      });
      const sec = Number(p.tip);
      for (const i of [...seyir.keys()].filter(i => i !== sec).concat(sec)) {
        const s = seyir[i];
        svg += '<path transform="translate(27 0) scale('+gen/100+' 1)" d="'+s.yol+'" fill="none" stroke="'+S.renk(i === sec ? s.renk : 'muted')+'" opacity="'+(i === sec ? 1 : 0.34)+'" stroke-width="'+(i === sec ? 4 : 1.4)+'" vector-effect="non-scaling-stroke"/>';
      }
      return svg;
    },
    metin: p => seyir[p.tip].metin+' [[K8 C2 s. 1082]]'
  });

  const sorular = [ ['Akut başlangıç', 've dalgalanma?'], ['Dikkatsizlik', 'var mı?'], ['Dağınık düşünce', 'veya bilinç değişimi?'] ];
  VIZ.kl41c_cam = el => SEKIL.adim(el, {
    baslik:'CAM taramasında olası karar yolları', vb:[520,410], vbDar:[360,410], oto:false,
    ortak(S, sec) {
      const x = S.dar ? 117 : 175, sag = S.w - 52, r = S.dar ? 107 : 133;
      let svg = '';
      sorular.forEach((satir,i) => {
        const y = 47 + 115*i, renk = i === sec ? 'accent' : 'muted';
        svg += S.cizgi([ [x,y-42],[x+r,y],[x,y+42],[x-r,y],[x,y-42] ],{renk,dolgu:i===sec?'accent-soft':'paper'})
          + S.t(x,y-3,satir,orta)
          + S.cizgi([ [x+r,y],[sag,y] ],{renk:'muted'})
          + S.t((x+r+sag)/2,y-7,'Hayır',orta)
          + S.ok([ [x,y+43],[x,y+70] ],{renk:'basic'})
          + S.t(x+8,y+63,'Evet',{renk:'basic'});
      });
      return svg + S.ok([ [sag,47],[sag,348] ],{renk:'muted'})
        + S.kutu(x-68,348,136,43,{yazi:'CAM pozitif',renk:'basic',dolgu:'basic-soft'})
        + S.kutu(sag-51,348,102,43,{yazi:'CAM negatif'});
    },
    adimlar:[
      {ad:'Başlangıç',metin:'Başlangıcın akut olması ve bulguların dalgalanması birlikte aranır. Bu ölçüt yoksa CAM karşılanmaz. [[K8 C2 s. 1081]]'},
      {ad:'Dikkat',metin:'Dikkatsizlik ikinci zorunlu bulgudur. Yoksa diğer belirtiler tek başına CAM sonucunu pozitife çevirmez. [[K8 C2 s. 1081]]'},
      {ad:'Düşünce ve bilinç',metin:'İlk iki ölçüt varsa dağınık düşünce veya bilinç düzeyinde değişimden herhangi biri pozitif sonuç için yeterlidir. [[K8 C2 s. 1081]]'}
    ]
  });

  VIZ.kl41c_onlem = el => SEKIL.cizim(el, {
    baslik:'Hastanın çevresine yeniden yönelmesine yardımcı olan araçlar',
    giris:'Bir aracı seçerek hastaya hangi duyuyu veya yönelim ipucunu geri kazandırdığını inceleyin. [[K8 C2 s. 1084]]',
    gorunumler:[{ad:'Yatak başı',resim:'img/klinik/41c-bakim.webp',en:1024,boy:512,noktalar:[
      {x:137,y:323,ad:'Gözlük',metin:'Hastanın kendi gözlüğüne erişmesi çevresini tanımasına yardımcı olur. [[K8 C2 s. 1084]]'},
      {x:507,y:290,ad:'İşitme cihazı',metin:'İşitme desteğini geri vermek, aile ve bakım ekibiyle iletişim kurarak yeniden yönelmeyi kolaylaştırır. [[K8 C2 s. 1084]]'},
      {x:841,y:216,ad:'Saat',metin:'Görülebilen bir saat zaman yönelimini destekler. Takvim ve tanıdık eşyalar aynı bakım planına eklenebilir. [[K8 C2 s. 1084]]'}
    ]}]
  });
  VIZ.kl41c_mekanizma = el => SEKIL.cizim(el, {
    baslik:'Beyin kapilleri, mikroglia ve nöron arasındaki ilişki',
    giris:'Dolaşımdan beyin dokusuna doğru ilerleyerek cerrahi inflamasyon hipotezinde her yapının yerini inceleyin. [[K8 C2 s. 1088–1090]]',
    gorunumler:[{ad:'Kapiller ve beyin dokusu',resim:'img/klinik/41c-bariyer.webp',en:1024,boy:525,noktalar:[
      {x:465,y:100,ad:'Damar lümeni',metin:'Doku hasarını izleyen bağışıklık yanıtının habercileri dolaşımla taşınır. [[K8 C2 s. 1088]]'},
      {x:655,y:148,ad:'Kapiller duvar',metin:'Kan-beyin bariyeri periferik yanıtın beyne ulaşmasını sınırlar. Yaş veya önceden var olan inflamasyon geçirgenliği artırabilir. [[K8 C2 s. 1088]]'},
      {x:185,y:334,ad:'Mikroglia',metin:'Deneylerde cerrahi sonrası mikroglia ve astrosit aktivasyonuna beyin sitokinlerinde artış eşlik eder. [[K8 C2 s. 1089]]'},
      {x:719,y:335,ad:'Nöron',metin:'Glia ile nöron arasındaki sinyalleşmenin değişmesi, hassas beyinde geçici sinaptik işlev kaybına katkıda bulunabilir. [[K8 C2 s. 1089–1090]]'}
    ]}]
  });

  const belirtecler = [
    {ad:'BOS Aβ₄₂', renk:'accent', orta:0.20, not:'BOS Aβ₄₂ düşerken anormallik artar.'},
    {ad:'Amiloid PET', renk:'clin', orta:0.33, not:'Plaklara bağlanan ligandın PET sinyali erken dönemde artar.'},
    {ad:'BOS tau', renk:'basic', orta:0.47, not:'Tau değişikliği modelde amiloid bulgularından sonra gelir.'},
    {ad:'MR / FDG PET', renk:'warn', orta:0.60, not:'Yapısal MR ve FDG PET nörodejenerasyonu izler.'},
    {ad:'Biliş', renk:'ink', orta:0.76, not:'Klinik işlev kaybı belirginleştiğinde altta yatan patoloji yıllardır sürüyor olabilir.'}
  ];
  VIZ.kl41c_belirtec = el => SEKIL.sahne(el,{
    baslik:'Biyobelirteç anormalliği ve bilişsel kaybın göreceli sırası',vb:[640,230],vbDar:[360,230],
    secenek:{id:'sec',ad:'Vurgulanan ölçüm',liste:belirtecler.map((b,i)=>({d:String(i),ad:b.ad}))},
    ciz(S,t,p) {
      const sol=23,sag=S.w-24;
      let svg=S.t(sol,23,'Anormallik derecesi ↑',{c:'b'})
        + S.ok([ [sol,181],[sag,181] ],{renk:'muted'})
        + S.t(sol,207,'Normal biliş')+S.t(S.w/2,207,'Hafif bozukluk',orta)+S.t(sag,207,'Demans',{a:'end'});
      belirtecler.forEach((b,i)=>{
        const egri=Array.from({length:101},(_,k)=>{
          const u=k/100, yanit=v=>1/(1+Math.exp(-11*(v-b.orta)));
          const oran=(yanit(u)-yanit(0))/(yanit(1)-yanit(0));
          return [sol+u*(sag-sol),174-131*oran];
        });
        const sec = i === Number(p.sec);
        svg+=S.cizgi(egri,{renk:sec?b.renk:'muted',w:sec?4:1.4,soluk:!sec});
      });
      return svg;
    },metin:p=>belirtecler[p.sec].not+' Şematik zaman ölçeği on yıllardır. [[K8 C2 s. 1086]]'
  });
})();
