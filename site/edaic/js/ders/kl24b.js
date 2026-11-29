(function () {
  'use strict';
  const VIZ = window.VIZ;
  const boyut = {vb:[590,225], vbDar:[316,225]};

  // Dikey yol her seçenekte aynı konumda okunur. Uzun etiketleri sözcük sınırında böl.
  function satirlar(metin) {
    const satir = [''];
    for (const kelime of metin.split(' ')) {
      const i = satir.length - 1;
      if (satir[i] && satir[i].length + kelime.length > 28) satir.push(kelime);
      else satir[i] += (satir[i] ? ' ' : '') + kelime;
    }
    return satir.map(s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'));
  }
  function yolCiz(S, yol) {
    const en = Math.min(S.w - 16, 410), x = (S.w - en) / 2, orta = S.w / 2;
    return yol.map((etiket, i) => {
      const y = 5 + i * 78;
      const ok = i ? S.ok([ [orta,y-19], [orta,y-3] ], {renk:'clin'}) : '';
      return ok + S.kutu(x,y,en,55,{yazi:satirlar(etiket), renk:i === 2 ? 'clin' : 'line', dolgu:i === 2 ? 'clin-soft' : 'paper'});
    }).join('');
  }
  function dallar(el, id, baslik) {
    const secimler = KL24B_YOLLAR[id];
    return SEKIL.sahne(el, {...boyut, baslik,
      secenek:{id:'dal', ad:baslik, liste:secimler.map((s,i) => ({d:String(i), ad:s.ad}))},
      ciz:(S,t,p) => yolCiz(S, secimler[p.dal].yol),
      metin:p => secimler[p.dal].metin
    });
  }
  VIZ.kl24b_zaman = el => SEKIL.adim(el, {...boyut, oto:false, baslik:'Profilaksi zaman çizelgesi',
    adimlar:KL24B_YOLLAR.zaman.map(s => ({ad:s.ad, metin:s.metin, ciz:S => yolCiz(S,s.yol)}))
  });
  VIZ.kl24b_stres = el => dallar(el,'stres','Stres yanıtının yolu');
  VIZ.kl24b_blok = el => dallar(el,'blok','Blok ve ilaç seçimi');
  VIZ.kl24b_ilac = el => dallar(el,'ilac','Adjuvan seçimi');
  VIZ.kl24b_derlenme = el => dallar(el,'derlenme','Klinik öncelik');
  VIZ.kl24b_doku = el => dallar(el,'doku','Doku oksijenlenmesi');
  VIZ.kl24b_sivi = el => SEKIL.sahne(el, {
    vb:[590,225], vbDar:[316,225], baslik:'RELIEF kollarında kristalloid hızı',
    secenek:{id:'kol', ad:'Sıvı stratejisi', liste:KL24B_YOLLAR.sivi.map((s,i) => ({d:String(i),ad:s.ad}))},
    ciz(S,t,p) {
      if (p.kol === '2') return yolCiz(S,KL24B_YOLLAR.sivi[2].yol);
      const genislik = S.w - 32;
      const degerler = [5,8];
      return degerler.map((deger,i) => {
        const y = 26 + 85*i, secili = Number(p.kol) === i;
        const etiket = i === 0 ? 'Kısıtlayıcı · ≤5 mL/kg/sa' : 'Liberal · 8 mL/kg/sa';
        return S.t(16,y,etiket,{c:'b'}) +
          S.kutu(16,y+12,genislik*deger/8,25,{renk:secili?'clin':'line',dolgu:secili?'clin-soft':'paper'});
      }).join('') + S.t(S.w/2,206,'Kısıtlayıcı çubuk üst sınırı gösterir.',{a:'middle'});
    },
    metin:p => KL24B_YOLLAR.sivi[p.kol].metin
  });
  VIZ.kl24b_kayip = el => dallar(el,'kayip','Replasman gereksinimi');
  VIZ.kl24b_omurga = el => SEKIL.cizim(el,{
    baslik:'Torakal epidural bölge seçimi',
    giris:'Noktalar toraks, üst abdomen ve alt abdomen girişimlerinde kateter için düşünülen torakal bölgeleri şematik olarak gösterir. [[K7 s. 2108]]',
    gorunumler:[{ad:'Arkadan · torakal omurga',resim:'img/klinik/24b-torakal.webp',en:1024,boy:1536,
      noktalar:KL24B_BOLGELER.map((bolge,i) => ({...bolge,x:512,y:[330,752,1210][i]}))}]
  });
})();
