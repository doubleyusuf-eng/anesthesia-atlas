(() => {
  function dallariCiz(el, id, baslik) {
    return SEKIL.adim(el, {
      baslik, vb:[580,188], vbDar:[320,188], oto:false,
      adimlar:AG01B_DALLAR[id].map(([ad, uyaran, araci, sonuc, metin]) => ({
        ad, metin,
        ciz(S) {
          const genislik = Math.min(360,S.w - 16);
          const sol = (S.w - genislik) / 2;
          const orta = S.w / 2;
          const kutu = (y, yazi, dolgu, renk) => S.kutu(sol,y,genislik,40,{yazi,dolgu,renk});
          const ok = y => S.ok([ [orta,y], [orta,y+16] ],{renk:'muted'});
          return kutu(8,uyaran,'paper','line') + ok(50)
            + kutu(70,araci,'basic-soft','basic') + ok(112)
            + kutu(132,sonuc,'accent-soft','accent');
        }
      }))
    });
  }

  VIZ.ag01b_uc = el => dallariCiz(el,'uc','Dokunun uyarıya yanıtı');
  VIZ.ag01b_kimya = el => dallariCiz(el,'kimya','P maddesinin hedefleri');
  VIZ.ag01b_cevre = el => dallariCiz(el,'cevre','Periferik duyarlılaşma yolları');
  VIZ.ag01b_merkez = el => SEKIL.adim(el,{
    baslik:'Dorsal boynuzda girdi ve yanıt', vb:[580,220], vbDar:[320,220], oto:false,
    adimlar:AG01B_DALLAR.merkez.map(([ad,girdi,araci,sonuc,metin],i)=>({
      ad, metin,
      ciz(S) {
        const orta = S.w/2;
        if (i !== 0) {
          const kutu = (y,ad,dolgu) => S.kutu(12,y,S.w-24,44,{yazi:ad,dolgu});
          return kutu(12,girdi,'paper') + S.ok([ [orta,58],[orta,80] ])
            + kutu(82,araci,'basic-soft') + S.ok([ [orta,128],[orta,150] ])
            + kutu(152,sonuc,'accent-soft');
        }
        // Şiddeti sabit uyarılar ve göreli deşarj sıklığı, ölçeksiz.
        const x = v => 14 + (S.w-28)*v;
        const iz = (y,vurular,renk) => {
          const noktalar = [ [x(0),y] ];
          for (const v of vurular) noktalar.push([x(v)-2,y],[x(v),y-20],[x(v)+2,y]);
          noktalar.push([x(1),y]);
          return S.cizgi(noktalar,{renk,w:2});
        };
        return S.t(14,28,'Aynı şiddette C lifi uyarıları')
          + iz(74,[.10,.32,.54],'basic')
          + S.t(14,114,'WDR nöronunun deşarjı')
          + iz(166,[.12,.34,.37,.56,.59,.62,.65,.71,.80,.91],'accent')
          + S.t(14,203,'Şematik zaman akışı →');
      }
    }))
  });
  VIZ.ag01b_kronik = el => dallariCiz(el,'kronik','Nöropatik ağrı mekanizmaları');
  VIZ.ag01b_stres = el => dallariCiz(el,'stres','Sistemik stres yanıtı');
  VIZ.ag01b_olcum = el => dallariCiz(el,'olcum','Ağrı ölçüm aracı seçimi');
  VIZ.ag01b_psiko = el => dallariCiz(el,'psiko','Psikososyal değerlendirme aracı seçimi');
  VIZ.ag01b_emg = el => SEKIL.cizim(el,{
    baslik:'İğne elektrodun kas içindeki kayıt yeri',
    giris:'İğne elektrotla seçilen kasın elektriksel etkinliği kaydedilir. [[K7 s. 2000]]',
    gorunumler:[{ad:'Kasta kayıt',resim:'img/agri/01b-emg.webp',en:1024,boy:683,
      noktalar:[
        {x:511,y:184,ad:'İğne elektrot',metin:'İğne EMG’sinde elektrot tek bir kastaki potansiyelleri kaydeder. [[K7 s. 2000]]'},
        {x:511,y:464,ad:'Kas içindeki uç',metin:'Elektrodun bulunduğu kas önce istirahatte, sonra hasta kası hareket ettirirken değerlendirilir. [[K7 s. 2000]]'},
        {x:710,y:530,ad:'İncelenen kas',metin:'Kas bozukluğunda genlik ve süre değişiklikleri ile polifazik potansiyeller görülebilir. [[K7 s. 2000]]'}
      ]}]
  });
})();

(() => {
  VIZ.ag01b_vas = el => SEKIL.sahne(el,{
    baslik:'İşaretin ağrısız uca uzaklığı', vb:[580,120], vbDar:[320,120],
    param:[{id:'mesafe',ad:'Çizgideki işaret',min:0,max:10,adim:0.1,deger:0,birim:'cm'}],
    ciz(S,t,p) {
      const sol = 18, sag = S.w-18;
      const x = sol + (sag-sol)*p.mesafe/10;
      return S.t(sol,28,'Ağrı yok') + S.t(sag,28,'En kötü ağrı',{a:'end'})
        + S.cizgi([ [sol,60],[sag,60] ],{renk:'muted'})
        + S.cizgi([ [sol,60],[x,60] ],{renk:'accent',w:5})
        + S.daire(x,60,7,{dolgu:'accent',renk:'paper'})
        + S.t(S.w/2,100,'Ölçeğin uzunluğu: 10 cm',{a:'middle'});
    },
    metin:p => `Ağrısız uçtan seçilen işarete olan ${p.mesafe.toFixed(1).replace('.',',')} cm mesafe, çizgide gösterilen ağrı şiddetini verir. [[K7 s. 1997]]`
  });

  const kayit = [
    ['Latans','Uyaran ile kas yanıtının başlangıcı arasındaki gecikme, bu sinirdeki en hızlı motor liflerin iletimi hakkında bilgi verir. [[K7 s. 2000]]'],
    ['Genlik','Kastan kaydedilen yanıtın genliği sinirin işlevsel motor ünite sayısını yansıtır. [[K7 s. 2000]]'],
    ['Süre','Kas yanıtının süresi, sinir içinde farklı hızlarla ileten liflerin hızlarının dağılımını yansıtır. [[K7 s. 2000]]']
  ];
  VIZ.ag01b_motor = el => SEKIL.sahne(el,{
    baslik:'Bileşik motor yanıtta zaman ve genlik',vb:[580,170],vbDar:[320,170],
    secenek:{id:'olcu',ad:'Kayıtta göster',liste:kayit.map(([ad])=>({ad,d:ad}))},
    ciz(S,t,p) {
      const x = kesir => 12+(S.w-24)*kesir;
      const iz = [ [0,85],[.29,85],[.33,82],[.39,39],[.42,32],[.46,55],[.49,90],[.55,111],[.61,103],[.70,85],[1,85] ];
      let s = S.cizgi(iz.map(([k,y])=>[x(k),y]),{renk:'basic',w:3})
        + S.t(x(0),28,'Uyarı') + S.ok([ [x(.03),36],[x(.03),78] ],{renk:'muted'});
      if (p.olcu === 'Genlik') {
        s += S.ok([ [x(.42),85],[x(.42),32] ],{renk:'accent',cift:true})
          + S.cizgi([ [x(.29),85],[x(.47),85] ],{renk:'muted',kesik:true});
      } else {
        const a = x(p.olcu === 'Latans' ? .03 : .29);
        const b = x(p.olcu === 'Latans' ? .29 : .70);
        s += S.ok([ [a,135],[b,135] ],{renk:'accent',cift:true})
          + [a,b].map(u=>S.cizgi([ [u,88],[u,136] ],{renk:'muted',kesik:true})).join('');
      }
      return s + S.t(S.w/2,159,p.olcu,{c:'b',a:'middle'});
    },
    metin:p=>kayit.find(([ad])=>ad===p.olcu)[1]
  });
})();
