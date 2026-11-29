(() => {
  'use strict';
  const VIZ = window.VIZ;
  const boyut = {vb:[580,215], vbDar:[340,215]};
  const orta = {a:'middle'};
  const secenek = (ad, liste) => ({id:'dal', ad, liste:liste.map((etiket,i) => ({ad:etiket,d:String(i)}))});

  function satirlaraBol(S, etiket) {
    const satirlar = [''];
    for (const kelime of etiket.split(' ')) {
      const son = satirlar.length-1;
      const aday = (satirlar[son] + ' ' + kelime).trim();
      if (S.dar && aday.length > 29 && satirlar[son]) satirlar.push(kelime);
      else satirlar[son] = aday;
    }
    return satirlar.map(S.esc);
  }

  function zincir(S, satir) {
    const genislik = Math.min(S.w - 16, 415), x = (S.w - genislik) / 2;
    return satir.slice(1,4).map((etiket,i) => {
      const y = 9 + i * 72;
      return S.kutu(x,y,genislik,47,{yazi:satirlaraBol(S,etiket),renk:i === 2 ? 'clin' : 'line',dolgu:i === 2 ? 'clin-soft' : 'paper'}) +
        (i < 2 ? S.ok([ [S.w/2,y+48],[S.w/2,y+69] ],{renk:'accent'}) : '');
    }).join('');
  }
  function dal(el, id, baslik) {
    const satirlar = YB05C_SEMA[id];
    return SEKIL.sahne(el,{...boyut,baslik,secenek:secenek(baslik,satirlar.map(s => s[0])),
      ciz:(S,t,p) => zincir(S,satirlar[p.dal]),metin:p => satirlar[p.dal][4]});
  }
  function sira(el,id,baslik) {
    return SEKIL.adim(el,{...boyut,baslik,oto:false,
      adimlar:YB05C_SEMA[id].map(s => ({ad:s[0],metin:s[4],ciz:S => zincir(S,s)}))});
  }
  VIZ.yb05c_cevrim = el => dal(el,'cevrim','Çevrim ölçütü');
  VIZ.yb05c_frekans = el => dal(el,'frekans','Yüksek frekans yöntemi');
  VIZ.yb05c_havayolu = el => sira(el,'havayolu','Hava yolu yönetiminin evreleri');
  VIZ.yb05c_destek = el => dal(el,'destek','Destek düzeyi');
  VIZ.yb05c_alarm = el => dal(el,'alarm','Basınç ve eşlik eden bulgu');
  VIZ.yb05c_hazirlik = el => sira(el,'hazirlik','Ayırmadan önce değerlendirme');
  VIZ.yb05c_yontem = el => dal(el,'yontem','Ayırma yöntemi');
  VIZ.yb05c_titrasyon = el => sira(el,'titrasyon','Basınç, dolaşım ve titrasyon');
  VIZ.yb05c_sekresyon = el => dal(el,'sekresyon','Atelektaziye eşlik eden bulgu');

  const nokta = (x,y,ad,metin) => ({x,y,ad,metin});
  VIZ.yb05c_tparca = el => SEKIL.cizim(el,{
    baslik:'T-parçasının üç kolu',giris:'T-parçasında spontan soluk, mekanik soluk verilmeden gözlenir. [[K7 s. 2541]]',
    gorunumler:[{ad:'Bağlantılar',resim:'img/yogun/05c-t-parcasi.webp',en:1024,boy:683,noktalar:[
      nokta(244,217,'Proksimal giriş','Nemlendirilmiş oksijen–hava karışımı bu kıvrımlı hortumdan T-parçasına girer. [[K7 s. 2541]]'),
      nokta(513,352,'Hastaya bağlantı','T-parçası bu koldan doğrudan endotrakeal tüpe veya trakeostomi tüpüne bağlanır. [[K7 s. 2541]]'),
      nokta(924,218,'Distal çıkış','Gaz bu koldan çıkar, inspirasyon sırasında sisin bütünü geriye çekiliyorsa giriş akımı yetersizdir. [[K7 s. 2541]]')
    ]}]
  });
  VIZ.yb05c_pozisyon = el => SEKIL.cizim(el,{
    baslik:'Yoğun bakımda iki hasta pozisyonu',giris:'Pozisyon seçimi pnömoni riski ve oksijenasyon gereksinimine bağlıdır. [[K7 s. 2538]]',
    gorunumler:[{ad:'Yandan',resim:'img/yogun/05c-pozisyon.webp',en:1024,boy:683,noktalar:[
      nokta(330,142,'Baş yukarı','Mekanik ventilasyon alan kritik hastada baş yukarı pozisyon ventilatör ilişkili pnömoni riskini azaltmak için kullanılır. [[K7 s. 2538]]'),
      nokta(338,484,'Yüzüstü','Oksijenasyonu iyileştirmek için yüzüstü pozisyon gerekebilir, kitap COVID-19 hastalarını örnek verir. [[K7 s. 2538]]')
    ]}]
  });

  VIZ.yb05c_iz = el => SEKIL.sahne(el,{
    ...boyut, baslik:'Hava yolu basıncının zaman içindeki değişimi',
    secenek:secenek('Soluk ve gaz akımı',['Mekanik + PEEP','Yetersiz istem akımı','Yeterli CPAP akımı']),
    ciz(S,t,p) {
      const sol=28, sag=S.w-20, baz=111, gen=sag-sol;
      const dalga = Array.from({length:161},(_,i) => {
        const u=i/160, faz=u*2%1;
        let yukseklik=0;
        if (p.dal === '0') yukseklik = faz<0.44 ? 55*Math.sin(Math.PI*faz/0.44) : 0;
        if (p.dal === '1') yukseklik = faz<0.48 ? -30*Math.sin(Math.PI*faz/0.48) : 0;
        return [sol+gen*u,baz-yukseklik];
      });
      return S.t(sol,21,'Hava yolu basıncı') +
        S.ok([ [sol,169],[sol,34] ],{renk:'muted'}) +
        S.ok([ [sol,169],[sag,169] ],{renk:'muted'}) +
        S.cizgi([ [sol,baz],[sag,baz] ],{renk:'muted',kesik:true}) +
        S.t(sag,21,'Kesikli: ekspirasyon basıncı',{a:'end'}) +
        S.cizgi(dalga,{renk:'clin',w:3}) + S.t(S.w/2,198,'Zaman',orta);
    },
    metin:p => [
      'Mekanik inspirasyonda hava yolu basıncı yükselir, ekspirasyon sonunda ayarlanmış pozitif basınç korunur. [[K7 s. 2542–2544]]',
      'Spontan inspirasyonda istem valfinin akımı yetersiz kalırsa basınç ekspirasyon düzeyinin altına iner ve hastanın inspirasyon işi artabilir. [[K7 s. 2543–2544]]',
      'Yeterli sürekli veya istem akımıyla spontan inspirasyonda belirgin basınç düşüşü görülmez, her iki fazda aynı pozitif basınç korunur. [[K7 s. 2542–2544]]'
    ][p.dal]
  });

  VIZ.yb05c_egri = el => SEKIL.sahne(el,{
    ...boyut,baslik:'Akciğerin şematik basınç–hacim eğrisi',
    secenek:secenek('Eğri bölgesi',['Açılma öncesi','Alveoller açılırken','Aşırı gerilme']),
    ciz(S,t,p) {
      const x=u => 30+(S.w-58)*u, y=u => 168-118/(1+Math.exp(-9*(u-.5)));
      const aralik=[ [0,.25],[.32,.66],[.77,1] ][p.dal];
      const yol=(a,b) => Array.from({length:70},(_,i) => {
        const u=a+(b-a)*i/69; return [x(u),y(u)];
      });
      const u=(aralik[0]+aralik[1])/2;
      return S.t(22,19,'Hacim') + S.ok([ [27,178],[27,29] ],{renk:'muted'}) +
        S.ok([ [27,178],[S.w-15,178] ],{renk:'muted'}) +
        S.cizgi(yol(0,1),{renk:'muted'}) + S.cizgi(yol(...aralik),{renk:'clin',w:5}) +
        S.daire(x(u),y(u),5,{renk:'clin',dolgu:'paper'}) + S.t(S.w/2,202,'Basınç',orta);
    },
    metin:p => [
      'Düşük hacimde alveollerin bir kısmı kapanmıştır, eğrinin bu bölgesinde basınç artışıyla kazanılan hacim küçüktür. [[K7 s. 2544–2545]]',
      'Alt bükülme noktasının üzerinde alveoller yeniden açılır, küçük basınç değişikliği daha büyük hacim değişikliği oluşturur. [[K7 s. 2544–2545]]',
      'Basınç daha da artarsa aşırı gerilen alveollerde hacim kazancı azalır, eğim ve kompliyans düşer. [[K7 s. 2545]]'
    ][p.dal]
  });
})();
