(function () {
  'use strict';
  const VIZ = window.VIZ;

  function akcigerSemasi(S, ust) {
    const x = S.w/2;
    const akis = (y, ad, agirlik, renk) => {
      const uzunluk = agirlik ? 115 : 48;
      return S.t(x-12,y,ad,{a:'end'}) + S.ok([[x+2,y-5],[x+2+uzunluk,y-5]],{renk,w:agirlik ? 5 : 2});
    };
    return S.t(x,25,ust ? 'Üstteki akciğer' : 'Alttaki akciğer',{a:'middle',c:'b'}) +
      akis(66,'Ventilasyon',ust,'basic') + akis(104,'Perfüzyon',!ust,'clin') +
      S.kutu(8,132,S.w-16,42,{yazi:ust ? 'Ölü boşluk ventilasyonu artar' : 'Şanta bağlı hipoksemi riski',dolgu:'accent-soft'});
  }
  function ritimSemasi(S) {
    const x = S.w/2;
    const iz = [[-143,95],[-106,95],[-98,88],[-86,95],[-54,95],[-48,102],[-40,44],[-31,112],[-22,95],[28,95],[43,78],[56,80],[71,95],[143,95]];
    return S.cizgi(iz.map(([dx,y])=>[x+dx,y]),{renk:'clin',w:3}) +
      S.t(x-41,30,'R',{a:'middle',c:'b'}) + S.ok([[x+9,48],[x+9,85]],{renk:'accent'}) +
      S.t(x+17,50,'Şok',{c:'b'}) + S.t(x,144,'R’den 20 ms sonra',{a:'middle',c:'b'}) +
      S.t(x,172,'Şematik EKG',{a:'middle',c:'m'});
  }
  function karar(el, ad, baslik) {
    const dallar = KL12A_DALLAR[ad];
    return SEKIL.sahne(el, {
      baslik, vb:[600,194], vbDar:[320,194],
      secenek:{id:'dal', ad:baslik, liste:dallar.map(([etiket],i)=>({ad:etiket,d:String(i)}))},
      ciz(S,t,p) {
        if (ad === 'akciger') return akcigerSemasi(S,p.dal === '1');
        if (ad === 'eswl' && p.dal === '2') return ritimSemasi(S);
        const [,ilk,ara,son] = dallar[p.dal];
        const genislik = Math.min(S.w-12, 420), x = (S.w-genislik)/2;
        const kutu = (y, etiket, renk) => {
          let yazi = etiket;
          if (S.dar && etiket.length > 28) {
            const orta = etiket.indexOf(' ', Math.floor(etiket.length/2)-3);
            if (orta > 0) yazi = [etiket.slice(0,orta),etiket.slice(orta+1)];
          }
          return S.kutu(x,y,genislik,40,{yazi,renk,dolgu:renk+'-soft'});
        };
        const merkez = S.w/2;
        const ok = y => S.ok([[merkez,y],[merkez,y+18]],{renk:'muted'});
        return kutu(7,ilk,'basic')+ok(49)+kutu(72,ara,'accent')+ok(114)+kutu(137,son,'clin');
      },
      metin:p=>dallar[p.dal][4]
    });
  }
  function resim(el,ad,dosya,boy,baslik,giris) {
    const noktalar = KL12A_RESIM[ad].map(([x,y,ad,metin])=>({x,y,ad,metin}));
    return SEKIL.cizim(el,{baslik,giris,gorunumler:[{ad:baslik,resim:dosya,en:1024,boy,noktalar}]});
  }
  VIZ.kl12a_secim = el => karar(el,'secim','Sistoskopi için anestezi seçimi');
  VIZ.kl12a_litotomi = el => resim(el,'litotomi','img/klinik/12a-litotomi.webp',683,'Litotomi pozisyonu','Bacak desteğinin ve el korumasının yerini inceleyin. [[K7 s. 1297–1298]]');
  VIZ.kl12a_donus = el => karar(el,'donus','Pozisyon değişikliğine yanıt');
  VIZ.kl12a_rezeksiyon = el => karar(el,'rezeksiyon','Rezeksiyon tekniği ve irrigasyon');
  VIZ.kl12a_sendrom = el => karar(el,'sendrom','TURP sendromunda tedavi');
  VIZ.kl12a_ayirim = el => karar(el,'ayirim','TURP sırasında ayırıcı bulgular');
  VIZ.kl12a_litotriptor = el => resim(el,'litotriptor','img/klinik/12a-litotriptor.webp',683,'Elektromanyetik başlık','Titreşen metal plakadan temas jeline kadar dalganın yolunu izleyin. [[K7 s. 1307]]');
  VIZ.kl12a_tas = el => karar(el,'tas','Taş tedavisi seçenekleri');
  VIZ.kl12a_akciger = el => karar(el,'akciger','Lateral pozisyonda gaz değişimi');
  VIZ.kl12a_eswl = el => karar(el,'eswl','Litotripsi koşulları');
  VIZ.kl12a_bobrek = el => resim(el,'bobrek','img/klinik/12a-bobrek.webp',512,'Böbrek destekli lateral fleksiyon','Desteklerin yerini ve bacakların konumunu inceleyin. [[K7 s. 1310]]');
})();
