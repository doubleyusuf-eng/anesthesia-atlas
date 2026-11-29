(() => {
  const dal = (el, id, baslik) => {
    const yollar = KL24C[id];
    const secilen = p => yollar[Number(p.yol)];
    return SEKIL.sahne(el, {
      baslik, vb:[580,150], vbDar:[320,150],
      secenek:{id:'yol', ad:baslik, liste:yollar.map(([ad],i)=>({ad,d:String(i)}))},
      ciz(S,t,p) {
        const [, neden, sonuc] = secilen(p);
        const x = S.w/2, w = Math.min(400,S.w-12);
        const etiket = yazi => {
          if (!S.dar || yazi.length <= 30) return yazi;
          const kes = yazi.lastIndexOf(' ', 25);
          return [yazi.slice(0,kes), yazi.slice(kes+1)];
        };
        return S.kutu(x-w/2,6,w,46,{yazi:etiket(neden),renk:'basic',dolgu:'basic-soft'}) +
          S.ok([ [x,53],[x,87] ],{renk:'accent'}) +
          S.kutu(x-w/2,91,w,48,{yazi:etiket(sonuc),renk:'clin',dolgu:'clin-soft'});
      },
      metin:p=>secilen(p)[3]
    });
  };
  VIZ.kl24c_derlenme = el => dal(el,'derlenme','Derlenme bulgusu');
  VIZ.kl24c_ilac = el => dal(el,'ilac','Analjezik seçim');
  VIZ.kl24c_pca = el => dal(el,'pca','Postoperatif PCA örneği');
  VIZ.kl24c_blok = el => dal(el,'blok','Cerrahi bağlam');
  VIZ.kl24c_hareket = el => dal(el,'hareket','Mobilizasyon hedefi');
  VIZ.kl24c_ileus = el => dal(el,'ileus','İleus mekanizması');
  VIZ.kl24c_program = el => SEKIL.adim(el,{
    baslik:'ERAS programının kurulması ve yeniden değerlendirilmesi (kitaptaki 14 adım, şematik 4 evre)',
    vb:[420,240], vbDar:[320,240], oto:false,
    adimlar:KL24C.program.map(([ad,girdi,cikti,metin],i)=>({
      ad,metin,
      ciz(S) {
        const sol=8, sag=S.w-8, merkez=S.w/2, genislik=S.w-16;
        const asamalar=KL24C.program.map(([asama],j)=>{
          const x=sol+j*genislik/4+genislik/8;
          return S.daire(x,25,7,{dolgu:j===i?'clin':'paper',renk:'clin'})+
            S.t(x,55,asama,{a:'middle',c:j===i?'b':''});
        }).join('');
        return S.cizgi([ [sol+genislik/8,25],[sag-genislik/8,25] ],{renk:'line'})+
          asamalar+S.kutu(sol,78,genislik,48,{yazi:girdi,renk:'basic',dolgu:'basic-soft'})+
          S.ok([ [merkez,128],[merkez,158] ],{renk:'accent'})+
          S.kutu(sol,162,genislik,50,{yazi:cikti,renk:'clin',dolgu:'clin-soft'});
      }
    }))
  });
  VIZ.kl24c_servis = el => SEKIL.cizim(el,{
    baslik:'Erken mobilizasyon için yatak çevresi',
    giris:'Yatak yanında sandalye ve yürütece kolay erişim oturmayı, ayağa kalkmayı ve yürümeyi destekler, düşme riskini azaltmaya yardımcı olur. [[K7 s. 2122]]',
    gorunumler:[{ad:'Servis',resim:'img/klinik/24c-servis.webp',en:1024,boy:581,noktalar:[
      {x:229,y:265,ad:'Yatak',metin:'Yataktan kalkamayan hastada yatak içinde fiziksel egzersiz ve derin solunum egzersizlerini destekleyin. [[K7 s. 2122]]'},
      {x:505,y:365,ad:'Sandalye',metin:'Ameliyat günü öğleden sonra veya akşam hastayı rahat bir sandalyede oturmaya teşvik edin. [[K7 s. 2122]]'},
      {x:899,y:349,ad:'Yürüteç',metin:'Yürüteci yatağın yakınında hazır bulundurun ve aynı gün veya ertesi gün yürümeyi destekleyin. [[K7 s. 2122]]'}
    ]}]
  });
})();
