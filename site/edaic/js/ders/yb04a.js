(function () {
  'use strict';
  const VIZ = window.VIZ;
  const boyut = { vb: [560, 204], vbDar: [340, 204] };
  function satirlar(metin) {
    const satirlar = [''];
    for (const kelime of metin.split(' ')) {
      const son = satirlar.length - 1;
      if (satirlar[son].length + kelime.length > 30) satirlar.push(kelime);
      else satirlar[son] = (satirlar[son] + ' ' + kelime).trim();
    }
    return satirlar;
  }
  function dal(el, id, baslik, ekCiz) {
    const dallar = YB04A_DALLAR[id];
    return SEKIL.sahne(el, {
      ...boyut, baslik,
      secenek: {id:'secim', ad:baslik, liste:dallar.map(([ad])=>({ad, d:ad}))},
      ciz(S, t, p) {
        const dal = dallar.find(d=>d[0] === p.secim);
        if (ekCiz) return ekCiz(S, dal);
        const w = Math.min(S.w - 12, 410), x = (S.w - w)/2, orta = S.w/2;
        return dal.slice(1,4).map((yazi,i)=>{
          const y = 5+i*72;
          const ok = i ? S.ok([ [orta,y-22], [orta,y-2] ],{renk:'muted'}) : '';
          return ok + S.kutu(x,y,w,47,{yazi:S.dar ? satirlar(yazi) : yazi,renk:i===2?'clin':'basic',dolgu:i===2?'clin-soft':'basic-soft'});
        }).join('');
      },
      metin:p=>dallar.find(d=>d[0] === p.secim)[4],
    });
  }
  VIZ.yb04a_gaz = el => dal(el,'gaz','Gaz değişimindeki baskın bozukluk');
  VIZ.yb04a_odem = el => dal(el,'odem','Ödemin mekanizması');
  VIZ.yb04a_ventilator = el => dal(el,'ventilator','Ventilatörde koruyucu hedefler');
  VIZ.yb04a_ani = el => dal(el,'ani','Ani pulmoner ödemin tetikleyicileri');
  VIZ.yb04a_ards = el => dal(el,'ards','Bariyer hasarının evreleri');
  VIZ.yb04a_duman = el => dal(el,'duman','Hasarın yeri ve zamanı');
  VIZ.yb04a_gazlar = el => dal(el,'gazlar','Toksik gazın hedefi');
  VIZ.yb04a_tip = el => dal(el,'tip','Enfarktüsün klinik bağlamı');
  VIZ.yb04a_kalp = el => dal(el,'kalp','Koroner dolaşım bölgeleri');
  VIZ.yb04a_bobrek = el => dal(el,'bobrek','Akut işlev kaybının değerlendirilmesi');
  VIZ.yb04a_su = el => dal(el,'su','Alveol ile kapiller arasında su hareketi',(S,d)=>{
    const tatli = d[0]==='Tatlı su', kuru = d[0]==='Aspirasyon yok';
    const x = S.w/2, sol = x-90, sag = x+90;
    const yol = tatli ? [ [sol+44,100],[sag-44,100] ] : [ [sag-44,100],[sol+44,100] ];
    return S.t(x,22,d[1],{a:'middle',c:'b'}) +
      S.daire(sol,100,43,{renk:'basic',dolgu:kuru?'paper':'basic-soft'}) +
      S.t(sol,105,'Alveol',{a:'middle'}) +
      S.kutu(sag-43,70,86,60,{yazi:'Kapiller',renk:'clin',dolgu:'clin-soft'}) +
      (kuru ? '' : S.ok(yol,{renk:'accent',w:4})+S.t(x,84,'Su',{a:'middle'})) +
      S.t(x,175,d[3],{a:'middle',c:'b'});
  });
  VIZ.yb04a_co = el => dal(el,'co','Karboksihemoglobinin yarı ömrü',(S,d)=>{
    const x = 18, en = S.w-36, hava = d[0]==='Oda havası';
    const uzunluk = en*(hava ? 1 : 72/(5*60));
    return S.t(x,36,'COHb’nin yarısının ayrılma süresi',{c:'b'}) +
      S.kutu(x,74,en,36,{renk:'line',dolgu:'paper'}) +
      S.kutu(x,74,uzunluk,36,{renk:'clin',dolgu:'clin-soft'}) +
      S.t(x,149,d[2],{c:'b'}) + S.t(x,181,d[1]);
  });
  VIZ.yb04a_kurtarma = el => {
    const adimlar = YB04A_DALLAR.kurtarma.map(([ad,bulgu,eylem,sonuc,metin])=>({
      ad, metin, ciz:S=>{
        const x=S.w/2;
        return S.t(x,35,bulgu,{a:'middle'})+S.ok([ [x,52],[x,77] ],{renk:'muted'})+
          S.kutu(8,82,S.w-16,50,{yazi:eylem,renk:'clin',dolgu:'clin-soft'})+
          S.t(x,173,sonuc,{a:'middle',c:'b'});
      },
    }));
    return SEKIL.adim(el,{...boyut,baslik:'Sudan kurtarılan hastada kararlar',oto:false,adimlar});
  };
  function resim(el,dosya,baslik,kirp,noktalar,giris) {
    return SEKIL.cizim(el,{baslik,giris,gorunumler:[{ad:baslik,resim:dosya,en:1024,boy:683,kirp,noktalar}]});
  }
  VIZ.yb04a_bronkoskop = el => resim(el,'img/yogun/04a-bronkoskop.webp','Tüp yüklü bronkoskop',[0,96,1024,410],[
    {x:69,y:225,ad:'Fleksibl bronkoskop',metin:'Üst hava yolu ve trakeobronşiyal ağaç bronkoskopiyle incelenebilir. [[K7 s. 2469]]'},
    {x:440,y:383,ad:'Bronkoskop üzerine yüklenmiş tüp',metin:'Entübe edilmemiş hastada ödem hava yolunu tehdit ederse hızla ilerletilebilmesi için trakeal tüp bronkoskop üzerine yüklenebilir. [[K7 s. 2470]]'},
    {x:932,y:400,ad:'Bronkoskopun serbest ucu',metin:'Bronkoskopi inhalasyon hasarının tanısına yardım eder, hava yolunun açıklığı tehdit altındaysa entübasyona hızla geçilebilir. [[K7 s. 2470]]'},
  ],'Bronkoskopu ve onun üzerine geçirilmiş trakeal tüpü bulun. [[K7 s. 2470]]');
  VIZ.yb04a_pron = el => resim(el,'img/yogun/04a-pron.webp','Yüzüstü ventilasyon',[0,187,1024,345],[
    {x:352,y:291,ad:'Yüzüstü gövde',metin:'ARDS’de yüzüstü pozisyonda ventilasyon oksijenlenmeyi iyileştirebilir. [[K7 s. 2465]]'},
    {x:122,y:369,ad:'Hava yolu bağlantısı',metin:'ARDS’de hastaların çoğunda entübasyon ve mekanik ventilasyon gerekir. [[K7 s. 2465]]'},
  ],'Yüzüstü pozisyonu ve ventilasyon bağlantısını inceleyin. [[K7 s. 2465]]');
})();
