(function () {
  'use strict';
  const VIZ = window.VIZ;
  function secenek(id,ad) {
    return {id:'dal',ad,liste:KL01A[id].map(([etiket],i)=>({ad:etiket,d:String(i)}))};
  }
  function karar(el,id,ad) {
    const dallar = KL01A[id];
    return SEKIL.sahne(el,{
      baslik:ad, vb:[500,162], vbDar:[330,162], secenek:secenek(id,ad),
      ciz(S,t,p) {
        const [,bulgu,sonuc] = dallar[p.dal];
        const orta = S.w/2;
        return S.kutu(8,8,S.w-16,48,{yazi:bulgu,renk:'basic',dolgu:'basic-soft'})+
          S.ok([[orta,58],[orta,95]],{renk:'muted'})+
          S.kutu(8,99,S.w-16,51,{yazi:sonuc,renk:'clin',dolgu:'clin-soft'});
      },
      metin:p=>dallar[p.dal][3]
    });
  }
  VIZ.kl01a_karar = el=>karar(el,'karar','Klinik durumu seçin');
  VIZ.kl01a_asa = el=>SEKIL.sahne(el,{
    baslik:'Fiziksel durum ve girişimin aciliyeti',vb:[490,175],vbDar:[330,175],
    param:[{id:'sinif',ad:'Fiziksel durum sınıfı',min:1,max:6,adim:1,deger:2}],
    secenek:{id:'zaman',ad:'Girişim',liste:[{d:'elektif',ad:'Elektif'},{d:'acil',ad:'Acil'}]},
    ciz(S,t,p) {
      const ad = KL01A.asa[p.sinif-1][1];
      const x = S.w/2;
      const aralik = (S.w-48)/5;
      let c = S.cizgi([[24,30],[S.w-24,30]],{renk:'line'});
      for(let sinif=1;sinif<=6;sinif++) {
        const konum = 24+(sinif-1)*aralik;
        const secili = sinif===p.sinif;
        c+=S.daire(konum,30,16,{renk:secili?'clin':'line',dolgu:secili?'clin-soft':'paper'})+
          S.t(konum,36,String(sinif),{a:'middle',c:'b'});
      }
      return c+S.t(x,82,ad,{a:'middle',c:'b'})+
        S.kutu(x-83,109,166,46,{yazi:'ASA '+p.sinif+(p.zaman==='acil'?'E':''),renk:'clin',dolgu:'clin-soft'});
    },
    metin:p=>KL01A.asa[p.sinif-1][3]+(p.zaman==='acil'?' '+KL01A.asa[6][3]:'')
  });
  VIZ.kl01a_oyku = el=>karar(el,'oyku','Hangi sistemi değerlendiriyorsunuz?');
  VIZ.kl01a_pihti = el=>karar(el,'pihti','Hangi tedavi kararı gerekiyor?');
  VIZ.kl01a_mide = el=>karar(el,'mide','Öğün veya reflü öyküsünü seçin');
  VIZ.kl01a_agiz = el=>SEKIL.cizim(el,{
    baslik:'Ağız muayenesi',giris:'Üst kesici dişleri ve dili muayene edin. [[K7 s. 552]]',
    gorunumler:[{ad:'Önden',resim:'img/klinik/01a-agiz.webp',en:1024,boy:683,
      noktalar:[[452,145],[510,432]].map(([x,y],i)=>({x,y,ad:KL01A.agiz[i][0],metin:KL01A.agiz[i][1]}))}]
  });
  VIZ.kl01a_lab = el=>SEKIL.sahne(el,{
    baslik:'Testte pay ve payda',vb:[490,230],vbDar:[330,230],secenek:secenek('lab','Ölçütü seçin'),
    ciz(S,t,p) {
      const i=Number(p.dal), x=74, w=(S.w-x-10)/2;
      const hucreler=['DP','YP','YN','DN'];
      const payda=[[0,2],[1,3],[0,1],[2,3]][i];
      const pay=[0,3,0,3][i];
      let c=S.t(x+w/2,23,'Hastalık var',{a:'middle'})+S.t(x+1.5*w,23,'Hastalık yok',{a:'middle'})+
        S.t(3,67,'Test (+)')+S.t(3,123,'Test (−)');
      hucreler.forEach((etiket,k)=>{
        const secili=payda.includes(k);
        c+=S.kutu(x+k%2*w,36+Math.floor(k/2)*55,w-4,49,{yazi:etiket,renk:secili?'clin':'line',dolgu:secili?'clin-soft':'paper',w:k===pay?4:1});
      });
      return c+S.t(S.w/2,174,KL01A.lab[i][2],{a:'middle',c:'b'})+
        S.t(S.w/2,199,['Dolgulu hücreler: payda','Kalın kenarlı hücre: pay'],{a:'middle'});
    },metin:p=>KL01A.lab[p.dal][3]
  });
})();
