(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = { a: 'middle', c: 'b' };
  const sayi = n => n.toLocaleString('tr-TR', { maximumFractionDigits: 1 });

  // Dikey hat bir sonraki karara, yan dal ise o koşulun eylemine gider.
  function kararAgaci(S, satirlar, son, secili) {
    const x = S.dar ? 86 : 166, r = S.dar ? 78 : 110;
    const sag = S.dar ? 223 : 386, kutuEn = S.w - sag - 6;
    const aralik = 104;
    let svg = '';
    function eylem(x0, y, en, etiket, etkin) {
      return S.kutu(x0, y - 26, en, 52, {
        yazi: etiket, yc: 'k b', renk: etkin ? 'clin' : 'line',
        dolgu: etkin ? 'clin-soft' : 'paper', w: etkin ? 3 : 1.5
      });
    }
    satirlar.forEach(([soru, yanit, devam, sonuc], i) => {
      const y = 46 + i * aralik, etkin = secili === i || secili == null;
      svg += S.cizgi([ [x-r,y], [x,y-40], [x+r,y], [x,y+40], [x-r,y] ], {
        dolgu: 'basic-soft', renk: 'basic'
      }) + S.t(x, y - (soru.length-1)*8 + 4, soru, { ...orta, c: 'k b' });
      svg += S.ok([ [x+r,y], [sag-3,y] ], { renk: etkin ? 'clin' : 'muted' })
        + S.t((x+r+sag)/2, y-8, yanit, { a:'middle', c:'k' })
        + eylem(sag,y,kutuEn,sonuc,etkin);
      const alt = i === satirlar.length-1 ? y+aralik-26 : y+aralik-40;
      svg += S.ok([ [x,y+40], [x,alt] ], { renk:'basic' })
        + S.t(x+9,y+58,devam,{c:'k'});
    });
    return svg + eylem(6,46+satirlar.length*aralik,2*x-12,son,secili == null || secili === satirlar.length);
  }

  VIZ.lt05_zaman = el => SEKIL.sahne(el, {
    vb:[640,195], vbDar:[360,205], baslik:'Ameliyat öncesi otuz gün',
    param:[{id:'gun', ad:'İlk görüşme · ameliyata kalan',min:1,max:30,adim:1,deger:30,birim:'gün'}],
    ciz(S,t,p) {
      const sol=20, sag=S.w-24, X=d=>sag-(sag-sol)*d/30;
      let svg=S.t(sol,27,'Değerlendirme penceresi',{c:'b'})
        + S.t(sag,27,'Ameliyat',{a:'end',c:'b'});
      for(let d=30;d>0;d--) {
        const w=(sag-sol)/30;
        svg+=S.kutu(X(d),68,w-1,34,{r:2,renk:'line',dolgu:d<=2?'clin':d<=p.gun?'basic-soft':'paper'});
      }
      const x=X(p.gun);
      svg+=S.daire(x,58,5,{dolgu:'basic',renk:'basic'})
        + S.cizgi([ [x,59],[x,105] ],{renk:'basic'})
        + S.ok([ [sag,37],[sag,66] ],{renk:'ink'})
        + S.t(sol,125,'30 gün önce',{c:'k'})
        + S.cizgi([ [X(2),104],[X(2),151],[sag-126,151] ],{renk:'clin'})
        + S.t(sag-131,156,'Son 48 saat',{a:'end',c:'b',renk:'clin'});
      return svg;
    },
    metin:p=>'Seçilen ilk görüşmeden ameliyata '+p.gun+' gün kalır. Yüksek riskli hastayı pencerenin başında görmek tedaviyi düzenlemeye zaman kazandırır. Son 48 saatte değerlendirmeyi vakayı üstlenen anestezist günceller. [[L11 s. 6]]'
  });

  const vo2 = d => 0.43*d+9.6;
  VIZ.lt05_risk = el => SEKIL.grafik(el, {
    baslik:'DASI puanı ve tahmini oksijen tüketimi', vb:[640,305], vbDar:[360,295],
    x:{min:0,max:58.2,ad:'DASI (puan)',adimlar:[0,20,34,50,58.2]},
    y:{min:0,max:40,ad:'Tahmini VO₂ maks (mL/kg/dk)',adimlar:[0,10,20,30,40]},
    param:[{id:'d',ad:'DASI',min:0,max:58.2,adim:0.1,deger:34,birim:'puan'}],
    bolgeler:()=>[{x1:0,x2:34,renk:'clin-soft'}], dikey:()=>[{x:34,renk:'clin'}],
    egriler:[{f:vo2,renk:'basic'}], noktalar:p=>[{x:p.d,y:vo2(p.d),renk:'clin'}],
    okuma:p=>'DASI '+sayi(p.d)+' puan için tahmini VO₂ maks '+sayi(vo2(p.d))+' mL/kg/dk, tahmini kapasite '+sayi(vo2(p.d)/3.5)+' MET’tir. Taralı aralık (≤34 puan), kılavuzun aktardığı çalışmada komplikasyonlarla ilişkiliydi. [[L11 s. 10]]'
  });

  VIZ.lt05_solunum = el => SEKIL.cizim(el, {
    baslik:'Ağız açıklığı ve orofarenks muayenesi',
    giris:'Kesici dişler arasındaki açıklık ve Mallampati görünümü farklı bilgileri verir. [[L11 s. 14]]',
    gorunumler:[{ad:'Önden',resim:'img/literatur/05-havayolu.webp',en:1024,boy:936,noktalar:[
      {x:466,y:266,ad:'Üst kesici diş',metin:'Ağız açıklığı muayenesinde üst ve alt kesiciler arasındaki mesafe değerlendirilir. [[L11 s. 14]]'},
      {x:545,y:791,ad:'Alt kesici diş',metin:'Kesici dişler arasındaki açıklığın 3 cm’den az olması hava yolu değerlendirmesinde kaydedilir. [[L11 s. 14]]'},
      {x:512,y:402,ad:'Uvula',metin:'Mallampati muayenesinde orofarenksin görünürlüğü değerlendirilir. Hava yolu planı birden çok testin sonucuna dayanır. [[L11 s. 13–14]]'}
    ]}]
  });

  VIZ.lt05_antikoag = el => SEKIL.adim(el, {
    vb:dar=>[dar ? 360 : 640, el.querySelector('[data-i="2"]')?.getAttribute('aria-pressed') === 'true' ? 390 : 190],baslik:'Oral antikoagülasyonda kanama riskine göre karar',oto:false,
    adimlar:[
      {ad:'Minör kanama riski',metin:'Dabigatran ve apiksaban için ameliyattan 24 saat önceki akşam dozu atlanabilir. Günde bir kez alınan rivaroksaban ve edoksaban sürdürülür. [[L11 s. 18]]',
        ciz:S=>kararAgaci(S,[ [
          ['NOAC günde','iki doz mu?'],'Evet','Hayır',['Akşam dozu','atlanabilir']
        ]],['Tek dozu sürdür'])},
      {ad:'Düşük kanama riski',metin:'Doğrudan oral antikoagülana 24 saat ara verilir. K vitamini antagonisti düşük INR ile sürdürülebilir veya kısa süre kesilebilir. [[L11 s. 18]]',
        ciz:S=>kararAgaci(S,[ [ ['İlaç NOAC','mı?'],'Evet','Hayır',['24 saat','ara ver']]],['VKA: düşük INR','veya kısa ara'])},
      {ad:'Yüksek kanama riski',metin:'Mekanik kapak ve VKA kullanan hasta doğrudan köprüleme dalına gider. Diğer yüksek tromboz risklerinde önce erteleme olanağı değerlendirilir; ertelenemiyorsa VKA ve NOAC için köprüleme yapılır. [[L11 s. 18]]',
        ciz:S=>kararAgaci(S,[
          [ ['Mekanik kapak','ve VKA?'],'Evet','Hayır',['VKA için','köprüle'] ],
          [ ['Tromboz riski','yüksek mi?'],'Hayır','Evet',['NOAC’a 48 sa','ara ver'] ],
          [ ['Erteleme','mümkün mü?'],'Evet','Hayır',['Cerrahiyi','ertele'] ]
        ],['VKA veya NOAC:','köprüle'])}
    ]
  });

  VIZ.lt05_ikili = el => SEKIL.adim(el, {
    baslik:'İkili antiplatelet tedavide dört karar yolu',vb:[640,390],vbDar:[360,390],oto:false,
    ortak:(S,i)=>kararAgaci(S,[
      [ ['Kanama riski','yüksek mi?'],'Hayır','Evet',['DAPT’yi','sürdür'] ],
      [ ['Tromboz riski','yüksek mi?'],'Hayır','Evet',['ASA’yı sürdür','P2Y12’yi kes'] ],
      [ ['Zamana','duyarlı mı?'],'Hayır','Evet',['Cerrahiyi','ertele'] ]
    ],['GPI / kangrelor','ile köprüle'],i),
    adimlar:[
      {ad:'DAPT sürer',metin:'Yüksek kanama riski yoksa ikili tedavi sürdürülür. [[L11 s. 20]]'},
      {ad:'ASA sürer',metin:'Yüksek kanama riskine düşük tromboz riski eşlik ediyorsa aspirin sürdürülür, P2Y12 inhibitörü kesilir. [[L11 s. 20]]'},
      {ad:'Erteleme',metin:'PCI üzerinden 6 aydan veya akut koroner sendromdan sonra 12 aydan az geçmiş olması ya da yüksek stent trombozu riski bu dala götürür. Zamana duyarlı olmayan cerrahi ertelenir. [[L11 s. 20]]'},
      {ad:'Köprüleme',metin:'Her iki risk yüksek ve işlem zamana duyarlıysa kılavuzun şeması GPI veya kangrelor ile köprülemeye yönlendirir. [[L11 s. 20]]'}
    ]
  });

  VIZ.lt05_bakim = el => SEKIL.cizim(el, {
    baslik:'Ameliyat öncesi görüşmede yürüyüşün gözlenmesi',
    giris:'Yürüme performansı ve denge fiziksel kırılganlık muayenesinin parçalarıdır. [[L11 s. 22–23]]',
    gorunumler:[{ad:'Yandan',resim:'img/literatur/05-kirilganlik.webp',en:1024,boy:683,noktalar:[
      {x:222,y:609,ad:'Yürüyüş',metin:'Yürümede yavaşlama fiziksel kırılganlığın bulgularından biridir. [[L11 s. 22–23]]'},
      {x:337,y:287,ad:'Hasta',metin:'Günlük etkinlik, tükenmişlik ve istemsiz kilo kaybı da değerlendirilir. [[L11 s. 23]]'},
      {x:785,y:188,ad:'Değerlendiren klinisyen',metin:'Muayenede kırılganlık fenotipi varsa Klinik Kırılganlık Ölçeği kullanılır ve geriatri değerlendirmesi istenir. [[L11 s. 7]]'}
    ]}]
  });

  VIZ.lt05_mide = el => SEKIL.adim(el, {
    baslik:'GLP-1 agonistinde son doz ve aspirasyon riski',vb:[640,288],vbDar:[360,288],oto:false,
    adimlar:[
      {ad:'Son doz',metin:'Günlük tedavide işlem günü doz atlanır. Haftalık enjeksiyonun son dozu glisemik kontrol için en az bir, obezite için en az iki hafta öncedir. [[L11 s. 26–27]]',
        ciz:S=>kararAgaci(S,[
          [ ['Her gün mü','kullanılıyor?'],'Evet','Haftalık',['Son doz','önceki gün'] ],
          [ ['Glisemik','kontrol için mi?'],'Evet','Obezite',['Son doz en az','1 hafta önce'] ]
        ],['Son doz en az','2 hafta önce'])},
      {ad:'İşlem günü',metin:'Belirtisiz hastada da mide içeriği kalabilir. Önceki 24 saat için berrak sıvı diyeti ve mümkünse işlem günü mide ultrasonu düşünülür. İçerik görülürse devam kararı öncesinde aspirasyon riski hastayla konuşulur. [[L11 s. 7, 26–27]]',
        ciz:S=>kararAgaci(S,[
          [ ['Acil ve','ertelenemez mi?'],'Evet','Hayır',['Hızlı seri indüksiyon','ve entübasyon'] ],
          [ ['US’de içerik','saptandı mı?'],'Evet','Hayır',['Aspirasyon riskini','hastayla görüş'] ]
        ],['Klinik riski','değerlendir'])}
    ]
  });

  VIZ.lt05_keton = el => SEKIL.sahne(el, {
    baslik:'Proksimal tübülün fırçamsı kenarında sodyum ve glukoz taşınması',
    vb:[640,280],vbDar:[360,280],hareket:true,sure:6,
    secenek:{id:'durum',ad:'Taşıyıcı',liste:[{d:'blok',ad:'SGLT2 inhibisyonu'},{d:'acik',ad:'Geri emilim'}]},
    ciz(S,t,p) {
      const x=S.w/2, blok=p.durum==='blok';
      let svg=S.t(12,24,'Tübül lümeni',{c:'b'});
      // Apikal yüzeyi tek konturda çizen mikrovilluslar, ortada taşıyıcıya yer bırakır.
      let zar='M0 165';
      for(let k=2;k<S.w-12;k+=14){
        if(Math.abs(k-x)<38) continue;
        zar+=' L'+k+' 165 v-29 q0 -10 5 -10 t5 10 v29';
      }
      svg+='<path d="'+zar+' H'+S.w+' V275 H0 Z" fill="'+S.renk('basic-soft')+'" stroke="'+S.renk('basic')+'" stroke-width="1.8"/>';
      for(const yon of [-1,1]) {
        svg+='<g transform="translate('+x+' 157) scale('+yon+' 1)"><path d="M6 -26 C18 -38 36 -20 28 -4 C21 9 34 22 19 33 Q9 41 6 26 Q13 8 4 -3 Q-4 -13 6 -26Z" fill="'+S.renk('clin-soft')+'" stroke="'+S.renk('clin')+'" stroke-width="3"/></g>';
      }
      const yol=blok?[ [x-84,50],[x-15,93],[x+12,112],[x+98,57] ]:[ [x-84,50],[x-12,102],[x,147],[x,184],[x+45,215] ];
      svg+=S.ok(yol,{renk:'muted',w:1.5,kesik:true});
      for(let i=0;i<3;i++){
        const [gx,gy]=S.boyunca(yol,(t/6+i/3)%1);
        svg+=S.daire(gx-5,gy-5,4,{dolgu:'basic',renk:'basic'})
          +'<path d="m'+(gx+3)+' '+gy+' 3 -5 h6 l3 5 -3 5 h-6Z" fill="'+S.renk('accent')+'"/>';
      }
      if(blok) svg+='<path d="M'+(x-12)+' 125 q-7 -15 3 -18 q6 -2 12 6 l12 -4 q11 0 7 10 l-6 10 -10 -2 -6 8Z" fill="'+S.renk('warn')+'" stroke="'+S.renk('ink')+'"/>';
      svg+=S.t(12,258,'Proksimal tübül hücresi',{c:'b'})
        +S.t(x+40,190,'SGLT2',{c:'k b',renk:'clin'})
        +S.t(S.w-10,24,'Na⁺  ●    Glukoz  ⬢',{a:'end',c:'k'});
      return svg;
    },
    metin:p=>p.durum==='blok'
      ?'Taşıyıcı inhibe edildiğinde sodyum ve glukoz geri emilimi azalır. Kan glukozu görece normal kalırken ketoasidoz gelişebilir. [[L11 s. 27]]'
      :'Proksimal tübüldeki SGLT2, filtre edilmiş sodyum ve glukozun lümenden geri emilmesine aracılık eder. [[L11 s. 27]]'
  });
})();
