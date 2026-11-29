(function () {
  'use strict';
  const VIZ = window.VIZ;
  const boyut = { vb:[600,205], vbDar:[320,205] };
  // Her seçimde hem klinik yol hem de o yola ait açıklama değişir.
  function karar(el, baslik, secimler) {
    return SEKIL.sahne(el, {
      ...boyut, baslik,
      secenek:{ id:'dal', ad:baslik, liste:secimler.map(([ad],i)=>({ad,d:String(i)})) },
      ciz(S,t,p) {
        const [,bulgu,sonuc] = secimler[p.dal];
        const en = Math.min(S.w-28,380), sol=(S.w-en)/2, orta=S.w/2;
        return S.kutu(sol,12,en,63,{yazi:bulgu,renk:'basic',dolgu:'basic-soft'})+
          S.ok([[orta,78],[orta,113]],{renk:'accent'})+
          S.kutu(sol,118,en,69,{yazi:sonuc,renk:'clin',dolgu:'clin-soft'});
      },
      metin:p=>secimler[p.dal][3]
    });
  }
  VIZ.kl09a_risk = el => karar(el,'Cerrahi veya perioperatif bulgu',[
    ['Açık kalp','Hava, pıhtı veya aterom','Serebral emboli','Açık kalp cerrahisi sonrası inme çoğunlukla emboliye bağlanır. [[K7 s. 1146]]'],
    ['Torasik aort',['Uzamış dolaşım durması','veya karotise yakın klemp'],'Serebral iskemi','Torasik aort cerrahisinde akım kesintisine bağlı iskemi ve emboli olası mekanizmalardır. [[K7 s. 1146]]'],
    ['Hipotansiyon','Uzamış hipoperfüzyon',['Sınır bölge infarktı','veya arter trombozu'],'Kalp-damar cerrahisi dışındaki ameliyatlarda açıklamalardan biri sürekli düşük kan basıncıdır. [[K7 s. 1146]]'],
    ['Hipertansiyon','Uzamış yüksek basınç',['İntraserebral kanama','veya bariyer hasarı ve ödem'],'Yüksek basınç intraserebral kanamaya yol açabilir, süreklilik kazanırsa kan-beyin bariyeri bozulabilir. [[K7 s. 1146]]'],
    ['Atriyal fibrilasyon','Atriyumda pıhtı oluşumu','Serebral emboli','Perioperatif atriyal fibrilasyon serebral emboli için bir kaynak oluşturabilir. [[K7 s. 1146]]']
  ]);
  VIZ.kl09a_gia = el => karar(el,'Hangi belirti geçici olarak ortaya çıktı?',[
    ['Afazi',['Afazi, tek taraflı görme kaybı','veya bir ekstremitede güçsüzlük'],'Karotis dolaşımı','Bir ekstremitede uyuşma da karotis hastalığını düşündürebilir. [[K7 s. 1147]]'],
    ['Ataksi',['Ataksi, dizartri veya','iki taraflı görme bozukluğu'],'Vertebrobaziler dolaşım','Baş dönmesi, iki taraflı güçsüzlük ve amnezi de vertebrobaziler kökeni düşündürür. [[K7 s. 1147]]']
  ]);
  VIZ.kl09a_sant = el => SEKIL.cizim(el,{
    baslik:'Klemplenen kesimi geçen geçici şant',giris:'Geçici şant, klemplenen damar kesimini geçerek beyne kan taşır. [[K7 s. 1148]]',
    gorunumler:[{ad:'Damar penceresi',resim:'img/klinik/09a-sant.webp',en:1024,boy:512,noktalar:[
      {x:150,y:246,ad:'Kan girişi',metin:'Şant kanı klemplenen kesimin önünden alır. [[K7 s. 1148]]'},
      {x:495,y:267,ad:'Geçici şant',metin:'Açık tromboendarterektomide cerrah karotis akımını sürdürmek için şant kullanabilir. [[K7 s. 1148]]'},
      {x:877,y:148,ad:'Beyne giden kol',metin:'Şant üzerinden gelen kan beyne doğru ilerler, ancak yeterli akım emboli olasılığını ortadan kaldırmaz. [[K7 s. 1148]]'}
    ]}]
  });
  VIZ.kl09a_akim = el => SEKIL.sahne(el,{
    vb:[560,242],vbDar:[320,242],baslik:'Serebral basınç ve akım ilişkisi',
    secenek:{id:'kip',ad:'Otoregülasyon',liste:[{ad:'Normal',d:'normal'},{ad:'Kronik hipertansiyon',d:'ht'},{ad:'Serebral iskemi',d:'iskemi'}]},
    ciz(S,t,p){
      const x = u=>32+(S.w-58)*u;
      const yollar={
        normal:[[0,190],[.23,110],[.68,110],[.91,38]],
        ht:[[.13,190],[.37,120],[.79,120],[1,56]],
        iskemi:[[.23,174],[.76,52]]
      };
      const cizgi=(kip,opt)=>S.cizgi(yollar[kip].map(([u,y])=>[x(u),y]),opt);
      return S.t(14,22,'Serebral kan akımı',{c:'b'})+
        S.ok([[29,194],[29,32]],{renk:'muted'})+
        S.ok([[29,194],[S.w-12,194]],{renk:'muted'})+
        S.t(S.w/2,225,'Serebral perfüzyon basıncı',{a:'middle',c:'b'})+
        (p.kip==='normal'?'':cizgi('normal',{renk:'muted',kesik:true,w:2}))+
        cizgi(p.kip,{renk:'accent',w:4});
    },
    metin:p=>({
      normal:'Şematik çizim, eksenlerde ölçek yok. Normal eğride perfüzyon basıncı bir aralık boyunca artarken serebral akım yaklaşık sabit kalır. [[K7 s. 1149]]',
      ht:'Kesikli çizgi normal ilişkiyi gösterir, kronik hipertansiyonda plato sağa kayar. [[K7 s. 1149]]',
      iskemi:'Kesikli normal eğriden farklı olarak iskemik dokuda akım basınçla birlikte değişebilir. [[K7 s. 1148–1149]]'
    })[p.kip]
  });
  VIZ.kl09a_sivi = el => karar(el,'Serum sodyumu ve plazma hacmi',[
    ['Na düşük · hacim korunmuş',['Hiponatremi','Hacim normal veya artmış'],['Uygunsuz ADH salınımı','Sıvı kısıtlaması'],'İdrar hem sodyumdan zengin hem de konsantredir. [[K7 s. 1150]]'],
    ['Na düşük · hacim düşük',['Hiponatremi','Hacim azalmış'],['Serebral tuz kaybı','İzotonik veya hipertonik salin'],'İdrar sodyumu yüksekken idrar osmolalitesi normal ya da yüksek olabilir. [[K7 s. 1150]]'],
    ['Na yüksek · hacim düşük',['Hipernatremi','Hacim azalmış'],['Santral diabetes insipidus','Hipotonik salin ve vazopressin'],'Serum hiperosmolarken idrar seyreltiktir. [[K7 s. 1150]]']
  ]);
  VIZ.kl09a_tip = el => karar(el,'Başlangıç ve bilinç durumunu seçin',[
    ['Fokal · bilinç açık','Bölgesel başlangıç, bilinç açık','Basit parsiyel nöbet','Motor, duyusal, otonom veya psikiyatrik bulgu odağın yerine göre değişir. [[K7 s. 1151]]'],
    ['Fokal · bilinç etkilenmiş','Bölgesel başlangıç, bilinç bozuk','Kompleks parsiyel nöbet','Kitap bu grupta psikomotor veya temporal lob nöbeti terimlerini de kullanır. [[K7 s. 1151]]'],
    ['Fokal · yayılma','Başta tek odak, ardından yayılma','Sekonder jeneralize tonik-klonik','Başlangıçtaki yerel etkinlik sonradan jeneralize olabilir. [[K7 s. 1151]]'],
    ['Jeneralize','Başlangıçtan itibaren iki taraflı',['Absans veya motor tipe','göre sınıflama'],'Absansta kısa bilinç kesintisi tek bulgu olabilir. [[K7 s. 1151]]']
  ]);
  VIZ.kl09a_tedavi = el => SEKIL.adim(el,{
    ...boyut,oto:false,baslik:'Cerrahi hastada akut tonik-klonik nöbet',
    adimlar:[
      ['Önceliği belirle',['Hava yolunu açık tut','Oksijenasyonu sağla'],'Nöbet sırasında ilk öncelik hava yolu açıklığı ve yeterli oksijenasyondur. [[K7 s. 1152]]'],
      ['Nöbeti sonlandır',['IV propofol veya','IV benzodiazepin'],'Kitabın intravenöz seçenekleri propofol 50–100 mg, diazepam 5–10 mg veya midazolam 1–5 mg’dır. [[K7 s. 1152]]'],
      ['İdameyi sürdür',['Perioperatif antiepileptik tedavi','Terapötik düzeyi koru'],'Antiepileptikler perioperatif dönem boyunca sürdürülmelidir. [[K7 s. 1152]]']
    ].map(([ad,yazi,metin],i)=>({ad,metin,ciz(S){
      const orta=S.w/2, etiket=['Hava yolu','Akut tedavi','İdame'];
      let res='';
      etiket.forEach((isim,k)=>{
        const x=S.w*(k+.5)/3;
        if(k<2)res+=S.cizgi([[x+12,42],[x+S.w/3-12,42]],{renk:'line'});
        res+=S.daire(x,42,10,{renk:k===i?'accent':'line',dolgu:k===i?'accent':'paper'})+S.t(x,75,isim,{a:'middle'});
      });
      return res+S.kutu(orta-Math.min(144,orta-10),108,Math.min(288,S.w-20),70,{yazi,renk:'clin',dolgu:'clin-soft'});
    }}))
  });
})();
