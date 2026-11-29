(function () {
  'use strict';
  const VIZ = window.VIZ;
  const escape = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  function satirlar(etiket) {
    const sonuc = [''];
    for (const kelime of etiket.split(' ')) {
      const i = sonuc.length-1;
      if (sonuc[i].length + kelime.length > 29) sonuc.push(kelime);
      else sonuc[i] += (sonuc[i] ? ' ' : '') + kelime;
    }
    return sonuc.map(escape);
  }
  function yol(el, id, baslik) {
    const yollar = YB04B_YOLLAR[id];
    return SEKIL.sahne(el, {
      baslik, vb:[560,204], vbDar:[320,204],
      secenek:{id:'dal', ad:baslik, liste:yollar.map((r,i)=>({ad:escape(r[0]), d:String(i)}))},
      ciz(S,t,p) {
        const dal = yollar[p.dal];
        const merkez = S.w/2;
        const genislik = Math.min(410,S.w-12);
        let svg = '';
        for (let i=0;i<3;i++) {
          const y = 6 + i*69;
          if (i) svg += S.ok([ [merkez,y-22],[merkez,y-2] ],{renk:'muted'});
          svg += S.kutu(merkez-genislik/2,y,genislik,44,{
            yazi:satirlar(dal[i+1]), renk:i===2?'clin':'basic', dolgu:i===2?'clin-soft':'basic-soft'
          });
        }
        return svg;
      },
      metin:p=>yollar[p.dal][4]
    });
  }
  VIZ.yb04b_per = el => yol(el,'per','Perfüzyon mekanizması');
  VIZ.yb04b_post = el => yol(el,'post','Tıkanıklığın düzeyi');
  VIZ.yb04b_fena = el => yol(el,'fena','İdrar örüntüsü');
  VIZ.yb04b_hasar = el => yol(el,'hasar','Etkilenen yapı');
  VIZ.yb04b_hacim = el => {
    const dallar = YB04B_YOLLAR.hacim;
    return SEKIL.sahne(el,{
      baslik:'Günlük idrar hacmi sınıfları',vb:[500,176],vbDar:[320,176],
      secenek:{id:'sinif',ad:'Hacim sınıfı',liste:dallar.map((r,i)=>({ad:r[0],d:String(i)}))},
      ciz(S,t,p) {
        const x = S.w/2;
        const i = Number(p.sinif);
        const sol = 16, sag = S.w-16;
        // Nitel aralıklar: anüri bölgesi oligüri aralığının içinde kalır.
        const sinir1 = sol+(sag-sol)*0.22, sinir2 = sol+(sag-sol)*0.67;
        const bas = i===2 ? sinir2 : sol;
        const son = [sinir1,sinir2,sag][i];
        return S.t(x,25,'Günlük idrar hacmi (mL)',{a:'middle'}) +
          S.cizgi([ [sol,64],[sag,64] ],{renk:'line',w:8}) +
          S.cizgi([ [bas,64],[son,64] ],{renk:'clin',w:8}) +
          [ [sinir1,'100'],[sinir2,'400'] ].map(([konum,ad])=>
            S.cizgi([ [konum,53],[konum,76] ],{renk:'ink'})+S.t(konum,99,ad,{a:'middle'})
          ).join('') +
          S.kutu(8,118,S.w-16,44,{yazi:dallar[i][2]+' · '+escape(dallar[i][1]),dolgu:'clin-soft',renk:'clin'});
      },
      metin:p=>dallar[p.sinif][4]
    });
  };
  VIZ.yb04b_destek = el => yol(el,'destek','Klinik bulgu');
  VIZ.yb04b_sepsis = el => yol(el,'sepsis','Sistemik yanıt');
  VIZ.yb04b_kateter = el => SEKIL.cizim(el,{
    baslik:'Çift lümenli renal replasman kateteri',
    giris:'Renal replasman için genellikle çift lümenli venöz kateter kullanılır. [[K7 s. 2480]]',
    gorunumler:[{ad:'Kateter',resim:'img/yogun/04b-kateter.webp',en:1024,boy:342,noktalar:[
      {x:75,y:125,ad:'Birinci lümen bağlantısı',metin:'Bu bağlantı çift lümenli kateterin iki yolundan birine açılır. [[K7 s. 2480]]'},
      {x:75,y:227,ad:'İkinci lümen bağlantısı',metin:'İkinci bağlantı aynı venöz kateterin diğer lümenine açılır. [[K7 s. 2480]]'},
      {x:605,y:173,ad:'Venöz kateter',metin:'Çift lümenli kateter için internal juguler, subklavyen veya femoral ven kullanılabilir. [[K7 s. 2480]]'}
    ]}]
  });
})();
