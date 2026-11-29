(function () {
  'use strict';
  const VIZ = window.VIZ;
  const nokta = (x,y,ad,metin) => ({x,y,ad,metin});
  VIZ.kl12b_pozisyon = el => SEKIL.cizim(el, {
    baslik:'Pelvik cerrahide hiperekstansiyon',
    giris:'Masa kırığı, pelvis ve baş ucunun birbirine göre konumunu inceleyin. [[K7 s. 1311–1312]]',
    gorunumler:[{ad:'Yandan', resim:'img/klinik/12b-pozisyon.webp', en:1024, boy:512,
      noktalar:[
        nokta(505,226,'Masa kırığı','Hasta sırtüstü yerleştirilirken iliak krest masanın kırılma noktası üzerine getirilir. [[K7 s. 1311]]'),
        nokta(498,125,'İliak krest hizası','Masaya ekstansiyon verildiğinde iliak krest ile kosta kenarı arasındaki mesafe artar, ancak bele aşırı yük bindirilmemelidir. [[K7 s. 1311]]'),
        nokta(100,259,'Baş ucu','Ameliyat alanını yatay hale getirmek için masaya ayrıca baş aşağı eğim verilir. [[K7 s. 1311–1312]]')
      ]}]
  });
  VIZ.kl12b_trend = el => SEKIL.cizim(el, {
    baslik:'Robotik prostatektomide dik Trendelenburg',
    giris:'Baş ve boynun konumunu inceleyin, ardından ekstübasyonda hangi bulgunun önem kazanacağını düşünün. [[K7 s. 1314]]',
    gorunumler:[{ad:'Yandan',resim:'img/klinik/12b-trendelenburg.webp',en:1024,boy:1024,
      noktalar:[
        nokta(143,745,'Baş ve göz','Dik Trendelenburg göz içi basıncını artırabilir ve iskemik optik nöropati veya retina dekolmanına bağlı görme kaybı bildirilmiştir. [[K7 s. 1314]]'),
        nokta(201,738,'Boyun ve hava yolu','Baş-boyun dokularındaki ödem üst hava yolunu etkileyebilir ve ekstübasyondan sonra solunum sıkıntısı gelişebilir. [[K7 s. 1314]]'),
        nokta(800,387,'Masanın eğimi','Pelvisin görülmesi için sıklıkla 30°’yi aşan baş aşağı eğim kullanılır ve bu pozisyonda geçen süre cerraha bildirilmelidir. [[K7 s. 1314]]')
      ]}]
  });

  function secim(dallar, ad) {
    return {id:'dal', ad, liste:dallar.map(([ad])=>({ad,d:ad}))};
  }
  function akis(el, anahtar, baslik, soru) {
    const dallar = KL12B_DALLAR[anahtar];
    const secilen = p => dallar.find(([ad])=>ad===p.dal);
    return SEKIL.sahne(el, {
      baslik, vb:[520,194], vbDar:[320,194], secenek:secim(dallar,soru),
      ciz(S,t,p) {
        const [ad,neden,sonuc] = secilen(p);
        const x=S.w/2, kutu=(y,yazi,renk)=>S.kutu(12,y,S.w-24,42,{renk,dolgu:renk+'-soft',yazi});
        return kutu(6,ad,'basic') + S.ok([[x,49],[x,72]],{renk:'muted'}) +
          kutu(74,neden,'clin') + S.ok([[x,117],[x,140]],{renk:'muted'}) + kutu(142,sonuc,'accent');
      },
      metin:p=>secilen(p)[3]
    });
  }
  VIZ.kl12b_prostat = el => akis(el,'prostat','Girişime göre anestezi hazırlığı','Girişimi seçin');
  VIZ.kl12b_mesane = el => akis(el,'mesane','Rezeksiyon ve beklenen sorun','Girişimi seçin');
  VIZ.kl12b_diversiyon = el => akis(el,'diversiyon','Konduitte idrar ve elektrolitler','Bağırsak segmentini seçin');
  VIZ.kl12b_testis = el => akis(el,'testis','Orşiektomiden sonra tedavi yolu','Histoloji ve evreyi seçin');
  VIZ.kl12b_bobrek = el => akis(el,'bobrek','Böbrek tümöründe girişime hazırlık','Girişimi seçin');
  VIZ.kl12b_mayo = el => {
    const dallar = KL12B_DALLAR.mayo;
    return SEKIL.sahne(el,{
      baslik:'Mayo düzeyine göre trombüsün üst sınırı',vb:[510,216],vbDar:[320,216],
      secenek:secim(dallar,'Trombüs düzeyini seçin'),
      ciz(S,t,p) {
        const i=dallar.findIndex(([ad])=>ad===p.dal);
        const katlar=['Renal ven girişi','Hepatik venlerin altı','İntrahepatik kava','Diyaframın üstü'];
        const y=k=>177-49*k;
        let svg=S.kutu(27,11,52,189,{dolgu:'basic-soft',renk:'basic'});
        svg+=S.kutu(42,y(i),22,198-y(i),{dolgu:'clin',renk:'clin'});
        katlar.forEach((ad,k)=>{
          svg+=S.cizgi([[65,y(k)],[93,y(k)]],{renk:k===i?'clin':'line',kesik:k!==i});
          svg+=S.t(102,y(k)+5,ad,{c:k===i?'b':'',renk:k===i?'clin':'ink'});
        });
        return svg;
      },
      metin:p=>dallar.find(([ad])=>ad===p.dal)[3]
    });
  };
  VIZ.kl12b_nakil = el => {
    const dallar=KL12B_DALLAR.nakil;
    return SEKIL.adim(el, {
      baslik:'Alıcı hazırlığından reperfüzyona',vb:[500,184],vbDar:[320,184],
      adimlar:dallar.map(([ad,bulgu,hedef,metin],i)=>({ad,metin,ciz(S) {
        const x=k=>S.w*(k+0.5)/3;
        let svg=S.cizgi([[x(0),28],[x(2),28]],{renk:'line',w:3});
        dallar.forEach(([isim],k)=>{
          svg+=S.daire(x(k),28,7,{dolgu:k<=i?'clin':'paper',renk:'clin'})+
            S.t(x(k),54,isim==='Anastomoz öncesi'?['Anastomoz','öncesi']:isim,{a:'middle'});
        });
        return svg+S.kutu(12,88,S.w-24,80,{dolgu:'clin-soft',renk:'clin',yazi:[bulgu,hedef],lh:25});
      }}))
    });
  };
  VIZ.kl12b_vaka = el => akis(el,'vaka','Derlenmede hipotansiyonun ayırıcı tanısı','Muayene bulgusunu seçin');
})();
