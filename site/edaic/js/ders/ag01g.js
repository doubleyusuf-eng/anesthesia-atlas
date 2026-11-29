(() => {
  const VIZ = window.VIZ;
  // Tüm seçimler görünür kalır; yalnız seçilen yolun ilişkisi açılır.
  function dallanma(el, ad, ortak) {
    const yollar = AG01G_YOL[ad];
    return SEKIL.sahne(el, {
      baslik: ortak, vb: [590, 230], vbDar: [330, 256],
      secenek: {id: 'yol', ad: ortak, liste: yollar.map(([etiket]) => ({ad: etiket, d: etiket}))},
      ciz(S, t, p) {
        const i = yollar.findIndex(y => y[0] === p.yol);
        const [, ilk, son] = yollar[i];
        const x = S.w / 2, ayrac = S.dar ? 130 : 180;
        const merkez = k => (k + 0.5) * S.w / yollar.length;
        const secili = merkez(i);
        let svg = S.t(x, 22, ortak, {a:'middle', c:'b'});
        yollar.forEach(([etiket], k) => {
          const xx = merkez(k), etkin = k === i;
          svg += S.cizgi([ [x,31], [x,42], [xx,42], [xx,55] ], {renk:etkin ? 'clin' : 'line'});
          const satir = S.dar && etiket.length > 11 ? etiket.split(' ') : etiket;
          svg += S.kutu(xx - S.w/6 + 4, 55, S.w/3 - 8, 45, {yazi:satir, renk:etkin?'clin':'line', dolgu:etkin?'clin-soft':'paper'});
        });
        svg += S.ok([ [secili,101], [secili,114], [x,114], [x,128] ], {renk:'clin'});
        if (S.dar) {
          svg += S.kutu(x-ayrac,130,2*ayrac,42,{yazi:ilk});
          svg += S.ok([ [x,175], [x,194] ],{renk:'clin'});
          return svg + S.kutu(x-ayrac,196,2*ayrac,45,{yazi:son,dolgu:'clin-soft',renk:'clin'});
        }
        svg += S.kutu(x-200,131,400,35,{yazi:ilk});
        svg += S.ok([ [x,168], [x,183] ],{renk:'clin'});
        return svg + S.kutu(x-200,185,400,38,{yazi:son,dolgu:'clin-soft',renk:'clin'});
      },
      metin: p => yollar.find(y => y[0] === p.yol)[3]
    });
  }

  VIZ.ag01g_faset = el => dallanma(el, 'faset', 'Faset kaynaklı ağrının araştırılması');
  VIZ.ag01g_tonus = el => dallanma(el, 'tonus', 'Sempatik etkinin sınanması');
  VIZ.ag01g_stellat = el => dallanma(el, 'stellat', 'Stellat blokta konum ve yanıt');
  VIZ.ag01g_toraks = el => dallanma(el, 'toraks', 'Torakal hedef ve izlem');
  VIZ.ag01g_colyak = el => dallanma(el, 'colyak', 'Çölyak blokta konum doğrulama');
  VIZ.ag01g_pelvis = el => dallanma(el, 'pelvis', 'Ağrının kaynağı ve hedef');

  VIZ.ag01g_yayilim = el => dallanma(el, 'yayilim', 'Faset girişiminde istenmeyen etkiler');
  VIZ.ag01g_celyanetki = el => dallanma(el, 'celyanetki', 'Çölyak blok sonrası belirtiler');

  VIZ.ag01g_hipogastrik = el => SEKIL.adim(el, {
    baslik:'Superior hipogastrik blokta işlem sırası', vb:[580,180], vbDar:[330,180], oto:false,
    adimlar:AG01G_YOL.hipogastrik.map(([ad, referans, hedef, metin], i) => ({
      ad, metin,
      ciz(S) {
        const x = S.w/2;
        let svg = S.cizgi([ [x-66,22], [x+66,22] ], {renk:'line'});
        AG01G_YOL.hipogastrik.forEach((_, k) => {
          svg += S.daire(x-66+k*44,22,7,{renk:k<=i?'clin':'line',dolgu:k<=i?'clin':'paper'});
        });
        return svg + S.kutu(x-140,47,280,40,{yazi:referans}) +
          S.ok([ [x,90], [x,112] ],{renk:'clin'}) +
          S.kutu(x-140,115,280,46,{yazi:hedef,renk:'clin',dolgu:'clin-soft'});
      }
    }))
  });

  function resim(el, ad) {
    const g = AG01G_RESIM[ad];
    return SEKIL.cizim(el, {
      baslik:g.baslik, giris:g.giris,
      gorunumler:[{ad:g.baslik, resim:g.resim, en:1024, boy:g.boy,
        noktalar:g.noktalar.map(([x,y,etiket,metin]) => ({x,y,ad:etiket,metin}))}]
    });
  }
  VIZ.ag01g_fasetkemik = el => resim(el, 'faset');
  VIZ.ag01g_sakrum = el => resim(el, 'sakrum');
  VIZ.ag01g_litotomi = el => resim(el, 'litotomi');
})();
