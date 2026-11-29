(function () {
  'use strict';
  const VIZ = window.VIZ;

  function dalSecimi(el, id, baslik) {
    const dallar = KL04G_DALLAR[id];
    return SEKIL.sahne(el, {
      baslik, vb:[500,190], vbDar:[328,190],
      secenek:{id:'dal', ad:baslik, liste:dallar.map(([ad]) => ({ad,d:ad}))},
      ciz(S, t, p) {
        const [, ilk, ara, sonuc] = dallar.find(([ad]) => ad === p.dal);
        const x = S.w / 2;
        function kutu(y, yazi, renk, dolgu) {
          const satirlar = [''];
          for (const kelime of yazi.split(' ')) {
            const son = satirlar.length - 1;
            const yeni = (satirlar[son] + ' ' + kelime).trim();
            if (S.dar && yeni.length > 31) satirlar.push(kelime);
            else satirlar[son] = yeni;
          }
          return S.kutu(7,y,S.w-14,42,{yazi:satirlar.map(S.esc),renk,dolgu});
        }
        return kutu(4,ilk,'basic','basic-soft') +
          S.ok([[x,47],[x,68]],{renk:'muted'}) +
          kutu(71,ara,'line','paper') +
          S.ok([[x,114],[x,135]],{renk:'muted'}) +
          kutu(138,sonuc,'clin','clin-soft');
      },
      metin:p => dallar.find(([ad]) => ad === p.dal)[4]
    });
  }

  VIZ.kl04g_destek = el => dalSecimi(el,'destek','Dolaşım desteği');
  VIZ.kl04g_girisim = el => dalSecimi(el,'girisim','Yapısal girişim');
  VIZ.kl04g_emboli = el => dalSecimi(el,'emboli','Embolinin ulaştığı alan');
  VIZ.kl04g_darlik = el => dalSecimi(el,'darlik','Semptom ve karotis darlığı');
  VIZ.kl04g_basinc = el => dalSecimi(el,'basinc','Hemodinamik bulgu');
  VIZ.kl04g_klemp = el => dalSecimi(el,'klemp','Perfüzyon değerlendirmesi');
  VIZ.kl04g_enerji = el => dalSecimi(el,'enerji','Şok öncesi ritim');
  VIZ.kl04g_ped = el => SEKIL.cizim(el,{
    baslik:'Ön ve arka kardiyoversiyon pedleri',
    giris:'Her iki pedi hastanın kendi sol tarafında bulun. [[K7 s. 901]]',
    gorunumler:[{ad:'Önden ve arkadan', resim:'img/klinik/04g-ped.webp',en:1024,boy:512,
      noktalar:[
        {x:344,y:287,ad:'Ön ped',metin:'Ön ped beşinci interkostal aralıkta ventrikül apeksi üzerine yerleştirilir. [[K7 s. 901]]'},
        {x:687,y:291,ad:'Arka ped',metin:'Arka ped hastanın altında sol infraskapüler bölgede yer alır. [[K7 s. 901]]'}
      ]
    }]
  });

  VIZ.kl04g_zaman = el => SEKIL.sahne(el,{
    baslik:'Şokun EKG üzerindeki yeri',vb:[500,170],vbDar:[328,170],
    secenek:{id:'an',ad:'Şokun zamanını seçin',liste:['QRS','ST segmenti','T dalgası'].map(ad=>({ad,d:ad}))},
    ciz(S,t,p) {
      const x = u => 16 + (S.w-32)*u;
      const kayit = [[0,104],[.09,104],[.12,97],[.15,94],[.18,98],[.21,104],[.31,104],
        [.33,111],[.36,48],[.39,125],[.42,104],[.57,104],[.61,97],[.66,86],[.69,84],[.72,88],[.78,104],[1,104]];
      const uygun = p.an === 'QRS';
      const [yer,y] = uygun ? [.36,48] : p.an === 'ST segmenti' ? [.51,104] : [.69,84];
      const renk = uygun ? 'clin' : 'crit';
      return S.cizgi(kayit.map(([u,v])=>[x(u),v]),{renk:'ink',w:2.6}) +
        S.t(x(yer),16,'Şok',{a:'middle',renk}) + S.ok([[x(yer),21],[x(yer),y-7]],{renk}) +
        S.t(S.w/2,154,uygun?'QRS ile senkron':'Ventrikül fibrilasyonu riski',{a:'middle',renk});
    },
    metin:p=>p.an==='QRS'?'Senkronizasyon şokun QRS sırasında verilmesini sağlar. [[K7 s. 901–902]]':
      'Şokun '+p.an+' üzerine düşmesi ventrikül fibrilasyonu dahil daha ciddi aritmi başlatabilir. [[K7 s. 902]]'
  });
})();
