(() => {
  'use strict';
  const VIZ = window.VIZ;
  const orta = {a:'middle', c:'b'};
  function secimli(el, id, baslik, boy, ciz) {
    const durumlar = KL22A_SEKIL[id];
    return SEKIL.sahne(el, {
      baslik, vb:[550,boy], vbDar:[330,boy],
      secenek:{id:'secim', ad:baslik, liste:durumlar.map(([ad],i)=>({ad,d:String(i)}))},
      ciz:(S,t,p)=>ciz(S,Number(p.secim)), metin:p=>durumlar[p.secim][1]
    });
  }
  function zincir(S, basamaklar) {
    const w = Math.min(325,S.w-28), x = (S.w-w)/2;
    return basamaklar.map((basamak,i)=>{
      const y = 10+68*i;
      const bag = i ? S.ok([ [S.w/2,y-22],[S.w/2,y-2] ],{renk:'clin'}) : '';
      return bag + S.kutu(x,y,w,44,{yazi:basamak,dolgu:i===2?'clin-soft':'paper',renk:i===2?'clin':'line'});
    }).join('');
  }

  VIZ.kl22a_teknik = el=>secimli(el,'teknik','Uygulama biçimi',170,(S,i)=>{
    const l=28, r=S.w-28, y=115;
    let g=S.t(S.w/2,30,i===0?'Tek enjeksiyon':'Kateterden uygulama',orta)
      +S.ok([ [l,y],[r,y] ],{renk:'muted'})+S.t(r,y+29,'Zaman',{a:'end'});
    const bolus=x=>S.ok([ [x,60],[x,y-5] ],{renk:'clin',w:4});
    if(i===2) return g+S.ok([ [l+24,85],[r-16,85] ],{renk:'clin',w:6});
    g+=bolus(l+24);
    if(i===1) g+=bolus(S.w/2)+bolus(r-24);
    return g;
  });

  VIZ.kl22a_sonuc = el=>secimli(el,'sonuc','Olası sonuçlar',205,(S,i)=>zincir(S,[
    ['Solunum hareketleri serbestleşir','Oksijenlenme iyileşebilir',['Pulmoner komplikasyonlar','azalabilir']],
    ['Cerrahiye pıhtılaşma yanıtı','Hiperkoagülabilite azalabilir','Venöz tromboz azalabilir'],
    ['Sistemik opioid gereksinimi azalır','İleus süresi kısalabilir','Bağırsak işlevi erken dönebilir']
  ][i]));

  VIZ.kl22a_kalp = el=>secimli(el,'kalp','Dolaşım etkileri',205,(S,i)=>zincir(S,[
    ['Sempatik blok','Hipotansiyon ± bradikardi','Miyokard perfüzyon basıncı ↓'],
    [['Miyokard depresyonu','ve vazodilatasyon'],'Hipotansiyon','Miyokard perfüzyon basıncı ↓'],
    ['Cerrahi uyarı baskın','Hipertansiyon ve taşikardi','Miyokardın oksijen tüketimi ↑']
  ][i]));

  VIZ.kl22a_kemik = el=>SEKIL.cizim(el,{
    baslik:'Lomber omur, üstten görünüm',
    giris:'Öndeki gövdeden orta hattaki spinöz çıkıntıya kadar kemik halkayı izleyin. [[K7 s. 1792]]',
    gorunumler:[{ad:'Üstten',resim:'img/klinik/22a-lomber.webp',en:1024,boy:1024,
      noktalar:[ [510,220],[312,458],[905,585],[713,586],[614,684],[510,899],[510,496] ]
        .map(([x,y],i)=>({x,y,ad:KL22A_SEKIL.kemik[i][0],metin:KL22A_SEKIL.kemik[i][1]}))}]
  });

  VIZ.kl22a_sakrum = el=>SEKIL.cizim(el,{
    baslik:'Sakrum, arkadan görünüm',
    giris:'Posterior foramen ile orta hattaki sakral hiatusu ayırt edin. [[K7 s. 1792–1793]]',
    gorunumler:[{ad:'Arkadan',resim:'img/klinik/22a-sakrum.webp',en:1024,boy:936,
      noktalar:[ [271,317],[644,397],[508,838] ].map(([x,y],i)=>({
        x,y,ad:KL22A_SEKIL.sakrum[i][0],metin:KL22A_SEKIL.sakrum[i][1]
      }))}]
  });

  VIZ.kl22a_katman = el=>SEKIL.adim(el,{
    baslik:'Arka orta hatta katman sırası',vb:[550,285],vbDar:[330,285],oto:false,
    adimlar:KL22A_SEKIL.katman.map(([ad,metin])=>({ad,metin})),
    ortak(S,i) {
      const katlar=['Supraspinöz bağ','İnterspinöz bağ','Ligamentum flavum','Epidural aralık','Dura ve araknoid','Subaraknoid aralık'];
      const son=[2,3,5][i], x=S.w/2-95;
      let g=katlar.map((ad,j)=>S.kutu(x,8+j*45,214,39,{yazi:ad,dolgu:j===son?'clin-soft':'paper',renk:j===son?'clin':'line'})).join('');
      const y=27+son*45;
      return g+S.ok([ [x-20,8],[x-20,y],[x-2,y] ],{renk:'clin',w:3});
    }
  });

  VIZ.kl22a_yas = el=>secimli(el,'yas','Omurilik ile dural kesenin alt sınırları',235,(S,i)=>{
    const seviyeler=['L1','L3','S2','S3'], y=j=>60+j*50;
    const sol=S.w*.38, sag=S.w*.77;
    let g=S.t(sol,22,'Omurilik',orta)+S.t(sag,22,'Dural kese',orta);
    seviyeler.forEach((ad,j)=>{
      g+=S.t(18,y(j)+5,ad)+S.cizgi([ [48,y(j)],[S.w-14,y(j)] ],{renk:'line',kesik:true});
    });
    for(const [x,j,renk] of [ [sol,i,'clin'],[sag,i+2,'basic'] ]) {
      g+=S.cizgi([ [x,35],[x,y(j)] ],{renk,w:5})+S.daire(x,y(j),7,{renk,dolgu:renk});
    }
    return g;
  });

  VIZ.kl22a_damar = el=>secimli(el,'damar','Spinal arterlerin kaynağı ve besleme alanı',205,(S,i)=>zincir(S,[
    ['Vertebral arter','Tek anterior spinal arter','Kesitin ön üçte ikisi'],
    ['Posterior inferior serebellar arterler','Çift posterior spinal arter','Kesitin arka üçte biri'],
    ['Aorta','Adamkiewicz arteri','Alt omuriliğin ön bölümü']
  ][i]));
})();
