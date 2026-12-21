(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.lt01_yenilik = (el) => SEKIL.cizim(el, {
    baslik: 'Önden ve sol yandan görülen göğüste anterolateral ped çifti',
    giris: 'İlk şok için göğsün ön yüzündeki pedi ve sol koltuk altının hizasındaki lateral pedi bulun. [[L01 s. 7, 19–20]]',
    gorunumler: [{
      ad: 'Anterolateral', resim: 'img/literatur/01-ped.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 290, y: 268, ad: 'Sağ infraklaviküler ped', metin: 'Hastanın sağında, klavikulanın altında ve sternumun lateralindedir. [[L01 s. 19–20]]' },
        { x: 629, y: 478, ad: 'Sol midaksiller ped', metin: 'Apikal ped sol yan göğüs duvarında, koltuk altının hemen altında midaksiller hat üzerindedir. [[L01 s. 7, 19–20]]' }
      ]
    }]
  });

  VIZ.lt01_havayolu = (el) => SEKIL.cizim(el, {
    baslik: 'Balon-maske düzeneğinde maske, hasta valfi ve sıkma balonu',
    giris: 'Maskeden başlayarak soluk veren düzeneğin parçalarını seçin. [[L01 s. 8, 25]]',
    gorunumler: [{
      ad: 'Balon-maske', resim: 'img/literatur/01-maske.webp', en: 1024, boy: 512,
      noktalar: [
        { x: 125, y: 333, ad: 'Yüz maskesi', metin: 'Yüzle sızdırmaz temas ve açık bir hava yolu etkili ventilasyon için gereklidir. [[L01 s. 8, 25]]' },
        { x: 169, y: 217, ad: 'Hasta valfi', metin: 'İki kişilik teknikte bir uygulayıcı iki eliyle maskeyi oturtur ve hava yolunu açık tutar. [[L01 s. 8, 25]]' },
        { x: 450, y: 220, ad: 'Sıkma balonu', metin: 'Diğer uygulayıcı balonu sıkar. Soluğu yaklaşık bir saniyede, göğsü görünür biçimde kaldıracak kadar verir. [[L01 s. 8, 25]]' }
      ]
    }]
  });

  // Seçilen olgunun yolu kalın, alternatifler ince çizilir.
  function akisPlani(S) {
    const m = S.w / 2, l = m / 2, r = m + l;
    const w = S.dar ? 168 : 228;
    const yazi = (x,y,s,renk='ink') => S.t(x,y,s,{a:'middle',c:'b k',renk});
    const ok = (pts,on=true) => S.ok(pts,{renk:on?'clin':'muted', w:on?3:1.4});
    function karar(x,y,s,on=true) {
      const a = x === m ? (S.dar ? 112 : 144) : w/2;
      return S.cizgi([ [x,y-48],[x+a,y],[x,y+48],[x-a,y],[x,y-48] ],
        {dolgu:on?'basic-soft':'paper',renk:on?'basic':'muted'})
        + yazi(x,y+(Array.isArray(s)?-4:5),s);
    }
    function eylem(x,y,s,on=true,gen=w) {
      return S.kutu(x-gen/2,y-24,gen,48,{yazi:s,yc:'b k',renk:on?'clin':'line',
        dolgu:on?'clin-soft':'paper',w:on?2.4:1.5});
    }
    function ayrim(y,s,dal,sol='Evet',sag='Hayır') {
      const a = S.dar ? 112 : 144;
      return karar(m,y,s,dal!==null) + [l,r].map((x,i)=>{
        const d=i?1:-1, on=dal===i;
        return ok([ [m+d*a,y],[m+d*(l+46),y],[m+d*(l+46),y+48],[x,y+48],[x,y+73] ],on)
          + yazi(x,y+40,i?sag:sol,on?'clin':'muted');
      }).join('');
    }
    return {m,l,r,yazi,ok,karar,eylem,ayrim};
  }

  VIZ.lt01_onleme = (el) => SEKIL.adim(el, {
    baslik:'Hastanede ilk değerlendirme ve şok kararı', vb:[640,458], vbDar:[380,458], oto:false,
    adimlar:[
      ['Arrest · VF','Yaşam bulgusu yoksa veya kuşkuluysa ekip çağrısı, bası ve defibrilatörün getirilmesi eşzamanlı yürütülür. VF’de şoktan hemen sonra basıya dönün. [[L01 s. 5, 14]]'],
      ['Arrest · asistoli','Asistolide şok vermeyin. Basıları hemen sürdürün ve mümkün olan en kısa sürede adrenalin verin. [[L01 s. 5, 8, 14]]'],
      ['Yaşam bulgusu var','ABCDE ile sorunları tanıyıp tedavi edin. Hastayı monitöre bağlayın ve gerekirse acil müdahale ekibini çağırın. [[L01 s. 14]]']
    ].map(([ad,metin],i)=>({ad,metin,ciz(S){
      const {m,l,r,yazi,ok,ayrim,eylem}=akisPlani(S), arrest=i!==2;
      return yazi(m,19,'Yardım çağır · Yanıtı ve solunumu değerlendir')
        + ok([ [m,26],[m,45] ]) + ayrim(96,['Yaşam bulgusu','var mı?'],arrest?0:1,'Hayır¹','Evet')
        + eylem(l,195,['KPR başlat','Arrest ekibini çağır'],arrest)
        + eylem(r,195,['ABCDE uygula','Sorunları tedavi et'],!arrest)
        + ok([ [r,219],[r,249] ],!arrest) + eylem(r,275,['Monitörize et','IV yol aç'],!arrest)
        + ok([ [l,219],[l,243],[m,243],[m,279] ],arrest)
        + yazi(l,264,'Pedleri tak',arrest?'clin':'muted')
        + ayrim(330,['Şok gerekli','mi?'],arrest?i:null)
        + eylem(l,429,['Şok ver','Basıya dön'],i===0)
        + eylem(r,429,'Basıya dön',i===1);
    }}))
  });

  VIZ.lt01_als = (el) => SEKIL.adim(el, {
    baslik:'Ritim analizi, iki dakikalık KPR döngüsü ve ROSC', vb:[640,440], vbDar:[380,440], oto:false,
    adimlar:[
      ['VF / nabızsız VT','Tek şoktan sonra ritmi kontrol etmek için beklemeden basıya dönün. Üçüncü şoktan sonra adrenalin ve amiodaron verin. [[L01 s. 5, 7–8]]'],
      ['NEA / asistoli','Basıyı hemen sürdürün ve mümkün olan en kısa sürede 1 mg adrenalin verin. Her iki dalda da geri döndürülebilir nedenleri araştırıp tedavi edin. [[L01 s. 5, 8]]'],
      ['ROSC','Spontan dolaşım geri döndüğünde KPR döngüsünden çıkın. ABCDE ile değerlendirin ve arrestin nedenini tedavi edin. [[L01 s. 5]]']
    ].map(([ad,metin],i)=>({ad,metin,ciz(S){
      const {m,l,r,yazi,ok,karar,eylem}=akisPlani(S), devam=i!==2;
      const a=S.dar?112:144, b=S.dar?78:100;
      return yazi(m,20,'KPR · Defibrilatörü bağla')
        + ok([ [m,27],[m,48] ]) + karar(m,99,['Şoklanabilir','ritim mi?'],devam)
        + [l,r].map((x,j)=>{
          const d=j?1:-1, on=i===j;
          return ok([ [m+d*a,99],[m+d*(l+46),99],[m+d*(l+46),155],[x,155],[x,185] ],on)
            + yazi(x,145,j?'Hayır':'Evet',on?'clin':'muted')
            + eylem(x,211,j?['NEA / asistoli','Erken adrenalin']:['VF / nabızsız VT','Tek şok'],on,b*2)
            + ok([ [x,235],[x,263],[m+d*30,263],[m+d*30,281] ],on);
        }).join('')
        + eylem(m,307,'Hemen 2 dk KPR',devam,192)
        + ok([ [m-96,307],[9,307],[9,56],[m-55,56],[m-55,75] ],devam)
        + yazi(m-139,346,'Ritme dön',devam?'clin':'muted')
        + ok([ [m,331],[m,383] ],!devam) + yazi(m+49,363,'ROSC',!devam?'clin':'muted')
        + eylem(m,409,'ABCDE · Nedeni tedavi et',!devam,238);
    }}))
  });

  const sonuclar = [
    { ad: 'Kalıcı ROSC', or: 0.89, alt: 0.80, ust: 0.99, yorum: 'IO önceliği ile kalıcı ROSC olasılığı daha düşük olabilir.' },
    { ad: '30 günlük sağkalım', or: 0.99, alt: 0.84, ust: 1.17, yorum: '30 günlük sağkalımda IO önceliğinin üstünlüğü gösterilmemiştir.' },
    { ad: 'İyi nörolojik sonuç', or: 1.07, alt: 0.88, ust: 1.30, yorum: 'Otuzuncu günde veya taburculukta iyi nörolojik sonuçla sağkalım için güven aralığı 1’i içerir.' }
  ];
  const sayi = (n) => n.toFixed(2).replace('.', ',');
  VIZ.lt01_ilac = (el) => SEKIL.grafik(el, {
    baslik: 'IO öncelikli ve IV öncelikli erişim için odds oranları ve %95 güven aralıkları',
    vb: [640, 316], vbDar: [380, 316],
    secenek: { id: 'sonuc', ad: 'Sonucu incele', liste: sonuclar.map((s, i) => ({ d: String(i), ad: s.ad })) },
    x: { min: 0.76, max: 1.34, ad: 'Odds oranı (IO öncelikli / IV öncelikli)', adimlar: [0.8, 0.9, 1, 1.1, 1.2, 1.3] },
    y: { min: 0, max: 3.4, ad: '' },
    dikey: () => [{ x: 1, renk: 'muted' }],
    ek(S, p, X, Y) {
      return sonuclar.map((s, i) => {
        const y = Y(2.65 - i);
        const renk = i === +p.sonuc ? 'clin' : 'muted';
        return '<g style="paint-order:stroke;stroke:var(--paper);stroke-width:5px;stroke-linejoin:round">'
          + S.t(X(0.78), y - 18, s.ad + ' · ' + sayi(s.or), { c: 'b k', renk }) + '</g>'
          + S.cizgi([ [X(s.alt), y], [X(s.ust), y] ], { renk, w: 3 })
          + [s.alt, s.ust].map((n) => S.cizgi([ [X(n), y - 5], [X(n), y + 5] ], { renk })).join('')
          + S.kutu(X(s.or) - 5, y - 5, 10, 10, { r: 0, renk, dolgu: renk });
      }).join('');
    },
    okuma(p) {
      const s = sonuclar[p.sonuc];
      return s.ad + ' için OR ' + sayi(s.or) + ' (%95 GA ' + sayi(s.alt) + '–' + sayi(s.ust) + '). ' + s.yorum + ' [[L01 s. 28–29]]';
    }
  });

  VIZ.lt01_aritmi = (el) => SEKIL.adim(el, {
    baslik:'Nabızlı taşiaritmide QRS ve bradikardide asistoli riski',vb:[640,425],vbDar:[380,425],oto:false,
    adimlar:[
      ['İnstabil taşiaritmi','Şok, ağır veya süren hipotansiyonla senkop, miyokard iskemisi, ağır kalp yetersizliği veya ROSC’nin hemen sonrası senkronize şok dalına yönlendirir. Bilinçli hastada sedasyon veya anestezi sağlayın. [[L01 s. 37]]'],
      ['Stabil · geniş QRS','QRS süresi 0,12 saniye veya üzerindeyse geniş QRS yolunu izleyin. Düzensiz ritimde preeksitasyonlu AF veya polimorfik VT olasılığını değerlendirin. [[L01 s. 37]]'],
      ['Stabil · dar QRS','Dar ve düzenli taşiaritmide vagal manevralarla başlayın. Dar ve düzensiz ritimde atriyal fibrilasyon olasıdır. [[L01 s. 37]]'],
      ['Bradi · yanıtsız','Uygun hastada 500 µg IV atropine yanıt yetersizse geçici destek sağlayın ve transvenöz pacing için uzman çağırın. Kalp naklinde veya geniş QRS ile yüksek dereceli AV blokta atropinden kaçının. [[L01 s. 10, 38]]'],
      ['Bradi · risk var','Yakın zamanda asistoli, Mobitz II blok, geniş QRS’li tam blok veya 3 saniyeyi aşan ventriküler duraklama asistoli riski taşır. Geçici destekle birlikte transvenöz pacing planlayın. [[L01 s. 38]]'],
      ['Bradi · risk yok','Yaşamı tehdit eden bulgu yoksa veya başlangıç tedavisine yeterli yanıt alınmışsa asistoli riskini değerlendirin. Risk bulgusu yoksa hastayı gözlemleyin. [[L01 s. 38]]']
    ].map(([ad,metin],i)=>({ad,metin,ciz(S){
      const {m,l,r,yazi,ok,ayrim,eylem}=akisPlani(S);
      const bradi=i>=3, ilk=i%3===0;
      return yazi(m,19,bradi?'Bradikardi · Başlangıç tedavisi sonrası':'Nabızlı taşiaritmi · ABCDE')
        + ok([ [m,26],[m,45] ])
        + ayrim(96,bradi?['Yanıt','yetersiz mi?']:['İnstabilite','var mı?'],ilk?0:1)
        + eylem(l,195,bradi?['Geçici destek ver','Uzman çağır']:['Senkronize','kardiyoversiyon'],ilk)
        + eylem(r,195,bradi?['Asistoli riskini','değerlendir']:['QRS süresini','ölç'],!ilk)
        + ok([ [r,219],[r,235],[m,235],[m,243] ],!ilk)
        + ayrim(294,bradi?['Risk bulgusu','var mı?']:['QRS','≥ 0,12 sn mi?'],ilk?null:i%3-1)
        + eylem(l,393,bradi?['Geçici destek ver','Uzman çağır']:['Geniş QRS','Düzeni değerlendir'],i%3===1)
        + eylem(r,393,bradi?'Hastayı izle':['Dar QRS','Düzeni değerlendir'],i%3===2);
    }}))
  });
})();
