(function () {
  'use strict';
  const VIZ = window.VIZ;
  const boyut = {vb:[560,186], vbDar:[320,186]};
  const orta = {a:'middle', c:'b'};
  function kutu(S, y, yazi, etkin) {
    const en = Math.min(S.w - 24, 380);
    return S.kutu((S.w-en)/2, y, en, 42, {
      yazi, renk:etkin ? 'clin' : 'line', dolgu:etkin ? 'clin-soft' : 'paper',
    });
  }
  function ok(S, ust, alt) {
    const x = S.w/2;
    return S.ok([ [x,ust], [x,alt] ], {renk:'clin'});
  }
  function secim(el, ad, baslik, ciz) {
    const dallar = KL24A_DALLAR[ad];
    return SEKIL.sahne(el, {
      ...boyut, baslik,
      secenek:{id:'dal', ad:baslik, liste:dallar.map(([etiket]) => ({ad:etiket, d:etiket}))},
      ciz(S, t, p) {
        const dal = dallar.find(([etiket]) => etiket === p.dal);
        return ciz(S, dal);
      },
      metin:p => dallar.find(([etiket]) => etiket === p.dal)[3],
    });
  }
  function zincir(S, [ad, ara, sonuc]) {
    return kutu(S, 3, ad, false) + ok(S, 46, 68) +
      kutu(S, 70, ara, false) + ok(S, 113, 135) + kutu(S, 137, sonuc, true);
  }

  VIZ.kl24a_program = el => secim(el, 'program', 'Sonuç ölçütü', (S, [, olcum, yorum]) =>
    S.t(S.w/2, 24, 'ERAS uygulandıktan sonra', orta) +
    kutu(S, 43, olcum, false) + ok(S, 86, 120) + kutu(S, 122, yorum, true));

  VIZ.kl24a_ekip = el => {
    const dallar = KL24A_DALLAR.ekip;
    return SEKIL.adim(el, {
      ...boyut, baslik:'Ameliyat kararından bakımın devrine', oto:false,
      adimlar:dallar.map(([ad, , , metin]) => ({ad, metin})),
      ortak(S, i) {
        const x = 24, en = S.w - 66;
        let icerik = S.cizgi([ [x,30], [x,154] ], {renk:'muted'});
        dallar.forEach(([, evre, hedef], k) => {
          const y = 30 + 62*k;
          icerik += S.daire(x,y,7,{renk:'clin',dolgu:k <= i ? 'clin' : 'paper'});
          icerik += S.kutu(44,y-24,en,48,{yazi:k === i ? [evre,hedef] : evre,
            renk:k === i ? 'clin' : 'line',dolgu:k === i ? 'clin-soft' : 'paper'});
        });
        return icerik;
      },
    });
  };
  VIZ.kl24a_stres = el => secim(el,'stres','Girişim',zincir);
  VIZ.kl24a_risk = el => secim(el,'risk','Değerlendirme amacı',zincir);
  VIZ.kl24a_aliskanlik = el => secim(el,'aliskanlik','Görüşme konusu',zincir);
  VIZ.kl24a_icecek = el => secim(el,'icecek','Bulguyu değiştiren koşul',zincir);
  VIZ.kl24a_zaman = el => secim(el,'zaman','İndüksiyona göre zaman',(S, [ad, , aciklama]) => {
    const ilk = 40, son = S.w - 52, iki = ilk + (son - ilk)/3;
    const y = 82, aralik = ad === 'Maltodekstrin örneği';
    const konum = aralik ? (ilk + iki)/2 : iki;
    let cizim = S.ok([ [ilk,y], [son+12,y] ], {renk:'muted'});
    if (aralik) cizim += S.cizgi([ [ilk,y], [iki,y] ], {renk:'clin',w:7});
    for (const [x, etiket] of [ [ilk,'−3 sa'], [iki,'−2 sa'], [son,'İndüksiyon'] ]) {
      cizim += S.cizgi([ [x,y+3], [x,y+14] ], {renk:'ink'}) + S.t(x,y+35,etiket,orta);
    }
    return cizim + S.daire(konum,y,5,{dolgu:'clin',renk:'clin'}) +
      S.t(S.w/2,38,aciklama,orta) + S.t(S.w/2,163,aralik ? 'Çalışmada kullanılan zaman aralığı' : 'Berrak sıvı için son zaman',orta);
  });
  VIZ.kl24a_mide = el => secim(el,'mide','MR ile incelenen koşul',(S, [ad, girdi, sonuc]) => {
    const aclik = ad === 'Gece boyu açlık';
    return kutu(S, 7, girdi, false) + ok(S, 51, 83) +
      kutu(S, 85, aclik ? 'MR ile hacim ölçümü' : '2 saat sonra MR', false) +
      S.t(S.w/2,161,aclik ? 'Ortalama rezidüel hacim: 21 mL' : sonuc,orta);
  });
})();
