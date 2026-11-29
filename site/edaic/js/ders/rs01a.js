(function () {
  'use strict';
  const VIZ = window.VIZ;
  const alan = {vb:[590,210], vbDar:[320,210]};
  const orta = {a:'middle',c:'b'};
  const okuma = (id,i) => RS01A_OKUMA[id][i][1];

  function akis(S, etiketler) {
    const x = S.w/2, w = Math.min(S.w-26,390);
    return etiketler.map((ad,i)=>{
      const y = 8+i*69;
      return (i ? S.ok([ [x,y-17],[x,y-3] ],{renk:'clin'}) : '') +
        S.kutu(x-w/2,y,w,49,{yazi:Array.isArray(ad)?ad.map(S.esc):S.esc(ad),renk:i===2?'clin':'line',dolgu:i===2?'clin-soft':'paper'});
    }).join('');
  }
  function adimlar(el,id,baslik,yollar) {
    return SEKIL.adim(el,{...alan,baslik,oto:false,adimlar:RS01A_OKUMA[id].map(([ad,metin],i)=>({
      ad,metin,ciz:S=>akis(S,yollar[i])
    }))});
  }
  function secim(el,id,baslik,ciz) {
    return SEKIL.sahne(el,{...alan,baslik,secenek:{id:'durum',ad:baslik,
      liste:RS01A_OKUMA[id].map(([ad],i)=>({ad,d:String(i)}))},
      ciz:(S,t,p)=>ciz(S,Number(p.durum)),metin:p=>okuma(id,Number(p.durum))});
  }
  function resim(el,id,baslik,ad,yol,boy,noktalar,kirp) {
    return SEKIL.cizim(el,{baslik,giris:'Yapıyı seçip açıklamasını okuyun. '+(id==='toraks'?'[[K7 s. 1534]]':id==='king'?'[[K7 s. 1532–1533]]':'[[K7 s. 1532]]'),
      gorunumler:[{ad,resim:yol,en:1024,boy,kirp,noktalar:noktalar.map(([x,y],i)=>({
        x,y,ad:RS01A_OKUMA[id][i][0],metin:okuma(id,i)
      }))}]});
  }
  VIZ.rs01a_tarama = el=>adimlar(el,'tarama','Birincil değerlendirme',[
    ['Hava yolu','Temel yaşam desteği','Oksijenasyonu yeniden değerlendir'],
    ['Solunum','Tepe basıncı ve tidal hacim','Ani kollapsta pnömotoraksı ara'],
    ['Dolaşım','Nabız ve kan basıncı','Basılabilir kanamayı durdur'],
    ['Nörolojik durum','Bilinç, pupiller, yan farkı','Beyin ve omuriliği değerlendir'],
    ['Yaralanmaların yaygınlığı','Tam ekspojur','Muayene boyunca ısıyı koru']
  ]);
  VIZ.rs01a_boyun = el=>resim(el,'boyun','Manuel doğrusal stabilizasyon','Baş ucundan','img/resus/01a-boyun.webp',683,[ [350,242],[504,258],[502,395] ]);
  VIZ.rs01a_king = el=>resim(el,'king','King LT manşetleri ve ventilasyon açıklığı','Yandan','img/resus/01a-king.webp',512,[ [502,272],[698,268],[890,267] ]);
  VIZ.rs01a_toraks = el=>resim(el,'toraks','Ön göğüs duvarında yüzey işaretleri','Önden','img/resus/01a-toraks.webp',768,[ [306,51],[306,184] ],[105,0,812,393]);

  VIZ.rs01a_arrest = el=>secim(el,'arrest','Resüsitatif torakotomi kararı',(S,i)=>akis(S,[
    'Nabız ve kan basıncı alınamıyor',i?'Penetran travma + organize ritim':'Künt travma',
    i?['Torakotomi düşünülebilir','Mortalite çok yüksek']:['Acil torakotominin sağkalım','yararı gösterilmemiş']
  ]));

  const fastOlcut = [
    'Kitabın tanımladığı yüksek risk örüntüsü için serbest sıvı ile birlikte en az iki ek ölçüt gerekir. [[K7 s. 1536]]',
    'Serbest sıvıya en az iki ölçüt eşlik ediyor: yüksek mortalite, koagülopati ve masif transfüzyon gereksinimi beklenir, cerrahi kanama kontrolü geciktirilmemelidir. [[K7 s. 1536]]'
  ];
  VIZ.rs01a_fast = el=>SEKIL.sahne(el,{...alan,baslik:'FAST bulgusu ve eşlik eden klinik ölçütler',
    secenek:{id:'sivi',ad:'FAST bulgusu',liste:[{ad:'Serbest sıvı var',d:'var'},{ad:'Serbest sıvı yok',d:'yok'}]},
    param:[{id:'olcut',ad:'Eşlik eden ölçüt sayısı',min:0,max:3,adim:1,deger:2}],
    ciz:(S,t,p)=>akis(S,[p.sivi==='var'?'Serbest sıvı var':'Serbest sıvı yok',
      ['Penetran travma · sistolik <90 mmHg','Kalp hızı >120/dk · karşılanan: '+p.olcut],
      p.sivi==='var'&&p.olcut>=2?'Acil cerrahi kanama kontrolü':['Bu bulgular yüksek risk','örüntüsünü tamamlamıyor']]),
    metin:p=>fastOlcut[Number(p.sivi==='var'&&p.olcut>=2)]
  });

  const siniflar = [
    ['<%15','Nabız ve basınç korunur','Hızlı kontrol yeterli olabilir'],
    ['%15–30','Taşikardi, diyastolik basınç ↑','İntravenöz sıvı replasmanı'],
    ['%30–40','Hipotansiyon, metabolik asidoz','Kan transfüzyonu'],
    ['>%40','Derin hipotansiyon, yanıtsızlık','Kanama kontrolü + DCR']
  ];
  VIZ.rs01a_kayip = el=>secim(el,'kayip','Kan kaybının sınıfı',(S,i)=>akis(S,siniflar[i]));

  const hacimOranlari = [
    ['Başlangıç hacmi','80 kg × 70 mL/kg','5.600 mL'],
    ['Sınıf I','5.600 mL × %15 = 840 mL','Kayıp <840 mL'],
    ['Sınıf II','5.600 mL × %15–30','840–1.680 mL'],
    ['Sınıf III','5.600 mL × %30–40','1.680–2.240 mL'],
    ['Sınıf IV','5.600 mL × %40 = 2.240 mL','Kayıp >2.240 mL']
  ];
  VIZ.rs01a_hacim = el=>secim(el,'hacim','Erişkinde sınıf ve hacim',(S,i)=>akis(S,hacimOranlari[i]));
  VIZ.rs01a_baz = el=>secim(el,'baz','Baz açığı ve koagülopati sıklığı',(S,i)=>{
    const oran=i?20:2, sol=26, genislik=S.w-sol*2;
    return S.t(S.w/2,34,'Koagülopati gelişen hastalar',orta)+
      S.kutu(sol,72,genislik,30,{renk:'line',dolgu:'paper'})+
      S.kutu(sol,72,genislik*oran/20,30,{renk:'clin',dolgu:'clin-soft'})+
      S.t(sol,131,'0')+S.t(S.w-sol,131,'%20',{a:'end'})+
      S.t(S.w/2,174,'Gözlenen sıklık: %'+oran,orta);
  });
  VIZ.rs01a_uyum = el=>secim(el,'uyum','Eritrosit uygunluğuna göre ürün seçimi',(S,i)=>akis(S,[
    ['Ağır kanama','Acil gereksinim azaldı','Çapraz karşılaştırılmamış kan'][i],
    ['Beklemeye zaman yok','Hastanın grubu belirlendi','O Rh-negatif miktarı >8 ünite'][i],
    ['Acil O Rh-negatif','Gruba özgü → çapraz karşılaştırılmış','K7: O Rh-negatif ile devam'][i]
  ]));

  VIZ.rs01a_tic = el=>adimlar(el,'tic','Koagülopati ve hiperfibrinoliz',[
    ['Endotel: trombomodulin','Trombin bağlanır','Fibrin oluşumu azalır'],
    ['Trombin + trombomodulin','Protein C etkinleşir','V ve VIII üzerinden trombin azalır'],
    ['Aktive protein C','PAI-1 azalır, tPA etkinliği artar','Plazmin mevcut fibrini parçalar']
  ]);
  VIZ.rs01a_txa = el=>adimlar(el,'txa','CRASH-II uygulama sırası',[
    ['Yaralanma','İlk 3 saat içinde tedavi başlangıcı','Kanamadan ölümde azalma'],
    ['Tedavinin başlangıcı','1 g yükleme','10 dakikada uygulama'],
    ['Yükleme tamamlanınca','1 g idame','8 saatte infüzyon']
  ]);
  VIZ.rs01a_urun = el=>secim(el,'urun','Kan ürünlerinin katkısı',(S,i)=>akis(S,[
    'Hasar kontrol resüsitasyonu',['Eritrosit','Taze donmuş plazma','Trombosit ve kriyopresipitat'][i],
    ['Dokuya oksijen sunumu','Fibrinojen ile faktör V ve VIII',['Erken ihtiyaç değişebilir','Trombosit ve fibrinojeni değerlendir']][i]
  ]));

  VIZ.rs01a_teg = el=>secim(el,'teg','TEG izinde pıhtının seyri',(S,i)=>{
    const x=u=>20+u*(S.w-40);
    const erken=i===3;
    function genlik(u) {
      if(u<0.21) return 0;
      if(u<0.58) return 46*Math.sin((u-0.21)/0.37*Math.PI/2);
      const basla=erken?0.58:0.77;
      return u<=basla?46:46*(1-0.85*((u-basla)/(1-basla))**1.25);
    }
    const merkez=106, secilen=[0.13,0.32,0.58,0.83][i];
    let svg=S.t(S.w/2,24,['Enzimatik evre','Genişleme eğimi (α)','Maksimum amplitüd (MA)','Artmış fibrinoliz'][i],orta);
    for(const yon of [-1,1]) {
      const yol=Array.from({length:111},(_,k)=>[x(k/110),merkez+yon*genlik(k/110)]);
      svg+=S.cizgi(yol,{renk:'clin',w:3});
    }
    const xx=x(secilen), yy=genlik(secilen);
    svg+=S.cizgi([ [xx,50],[xx,161] ],{renk:'muted',kesik:true});
    svg+=S.daire(xx,merkez-yy,5,{dolgu:'accent',renk:'accent'});
    if(i===2) svg+=S.ok([ [xx,merkez-yy],[xx,merkez+yy] ],{cift:true,renk:'accent'});
    return svg+S.ok([ [20,177],[S.w-20,177] ],{renk:'muted'})+S.t(S.w/2,200,'Zaman · şematik iz',orta);
  });
  VIZ.rs01a_mtp = el=>adimlar(el,'mtp','Masif transfüzyon protokolü',[
    ['Yetkili ekip üyesi','Kan bankasında protokolü etkinleştir','Öngörülen oranlarda ürün hazırla'],
    ['Kan kaybı sürüyor','Ürünleri gereksinime göre ver','Hemostatik desteği sürdür'],
    ['Cerrahi kanama kontrolü','Ürün veren ekibe hemen bildir','Transfüzyon hızını yeniden değerlendir']
  ]);
})();
