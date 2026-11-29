(function () {
  'use strict';
  const VIZ = window.VIZ;
  const boyut = {vb:[590,222], vbDar:[336,222]};

  // Aynı ok yönü hem geniş hem dar ekranda neden → ara basamak → sonuç olarak okunur.
  function akis(S, yol) {
    const gen = Math.min(S.w - 12, 430);
    const sol = (S.w - gen) / 2;
    return yol.map((yazi, i) => {
      const y = 6 + i * 80;
      const renk = ['basic','accent','clin'][i];
      const ok = i ? S.ok([ [S.w/2,y-32], [S.w/2,y-3] ], {renk:'muted'}) : '';
      let etiket = yazi;
      if (S.dar && yazi.length > 30) {
        const bosluk = yazi.lastIndexOf(' ', 27);
        etiket = [yazi.slice(0,bosluk), yazi.slice(bosluk+1)];
      }
      return ok + S.kutu(sol,y,gen,48,{yazi:etiket,renk,dolgu:renk+'-soft'});
    }).join('');
  }

  function secim(el, id, baslik, soru) {
    const dallar = YB03_DALLAR[id];
    return SEKIL.sahne(el,{
      ...boyut, baslik,
      secenek:{id:'durum', ad:soru, liste:dallar.map(dal => ({ad:dal.ad, d:dal.ad}))},
      ciz:(S,t,p) => akis(S,dallar.find(dal => dal.ad === p.durum).yol),
      metin:p => dallar.find(dal => dal.ad === p.durum).metin
    });
  }

  VIZ.yb03_yakit = el => SEKIL.adim(el,{
    ...boyut, baslik:'Depolamadan keton kullanımına', oto:false,
    adimlar:YB03_DALLAR.yakit.map(dal => ({ad:dal.ad, metin:dal.metin, ciz:S => akis(S,dal.yol)}))
  });
  VIZ.yb03_zaman = el => secim(el,'zaman','Beslenmeye başlama zamanı','Başlangıç durumunu seçin');
  VIZ.yb03_yol = el => secim(el,'yol','Enteral ve parenteral yol seçimi','Enteral alımın durumunu seçin');
  VIZ.yb03_risk = el => secim(el,'risk','Beslenme komplikasyonunun gelişimi','Sorunun kaynağını seçin');
  VIZ.yb03_formul = el => secim(el,'formul','Formülün hastaya uygunluğu','Klinik özelliği seçin');
  VIZ.yb03_ameliyat = el => secim(el,'ameliyat','Girişim öncesi beslenme kararı','Besinin verildiği yolu seçin');
  VIZ.yb03_glukoz = el => secim(el,'glukoz','İnfüzyon kararının metabolik sonucu','İnfüzyon kararını seçin');

  VIZ.yb03_tup = el => SEKIL.cizim(el,{
    baslik:'Pilor ötesine uzanan nazoenteral tüp',
    giris:'Tüpü mideden pilor geçişine ve duodenumdaki ucuna kadar izleyin. [[K7 s. 2314]]',
    gorunumler:[{ad:'Önden',resim:'img/yogun/03-postpilorik.webp',en:1024,boy:1024,noktalar:YB03_NOKTA.tup}]
  });
  VIZ.yb03_kateter = el => SEKIL.cizim(el,{
    baslik:'Vena kava süperiorda TPN kateteri',
    giris:'Saydam damar modelinde kateterin ucunu ve içinde bulunduğu vena kava süperioru bulun. [[K7 s. 2314]]',
    gorunumler:[{ad:'Santral ven lümeni',resim:'img/yogun/03-kava.webp',en:1024,boy:1024,kirp:[200,80,624,780],noktalar:YB03_NOKTA.kateter}]
  });
})();
