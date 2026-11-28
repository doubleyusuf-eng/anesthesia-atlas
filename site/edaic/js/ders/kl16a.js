(function () {
  'use strict';
  const VIZ = window.VIZ;
  const boyut = {vb:[520,190], vbDar:[328,190]};
  const ortala = {a:'middle',c:'b'};
  const kutu = (S,y,ad,dolgu='paper') => S.kutu(10,y,S.w-20,42,{yazi:ad,dolgu});
  const dikeyOk = (S,x,y1,y2,renk,w=2) => S.ok([[x,y1],[x,y2]],{renk,w});
  function secim(ad, adlar) {
    return {id:'sec',ad,liste:adlar.map((etiket,i)=>({ad:etiket,d:String(i)}))};
  }
  function cizim(el, resim, baslik, gorunum, boy, noktalar, kirp) {
    return SEKIL.cizim(el, {baslik, giris:'Bir yapıyı seçerek açıklamasını okuyun.',
      gorunumler:[{ad:gorunum, resim, en:1024, boy, kirp,
        noktalar:noktalar.map(([x,y,etiket,metin])=>({x,y,ad:etiket,metin}))}]});
  }

  VIZ.kl16a_karar = el => SEKIL.sahne(el,{...boyut,baslik:'İndüksiyon öncesi iki hava yolu kararı',
    secenek:secim('Öngörülen güçlük',['İkisi de olası','Maske güç','Entübasyon güç','İkisi de güç']),
    ciz(S,t,p) {
      const maske = p.sec==='1' || p.sec==='3';
      const entubasyon = p.sec==='2' || p.sec==='3';
      const gen = (S.w-28)/2;
      const sol = 8+gen/2, sag = S.w-sol;
      return S.kutu(8,10,gen,62,{yazi:['Maske ventilasyonu',maske?'Olasılığı düşük':'Olası'],dolgu:maske?'warn-soft':'basic-soft'})+
        S.kutu(S.w-8-gen,10,gen,62,{yazi:['Entübasyon',entubasyon?'Olasılığı düşük':'Olası'],dolgu:entubasyon?'warn-soft':'basic-soft'})+
        S.cizgi([[sol,72],[sol,90],[sag,90],[sag,72]],{renk:'muted'})+
        dikeyOk(S,S.w/2,90,111,'accent')+
        S.kutu(8,114,S.w-16,62,{yazi:maske||entubasyon?['İndüksiyondan önce','hava yolunu güvenceye al']:['Cerrahla birlikte','ventilasyon yöntemini seç'],dolgu:'accent-soft'});
    },
    metin:p=>KL16A_METIN.karar[+p.sec]
  });

  VIZ.kl16a_jet = el => SEKIL.sahne(el,{...boyut,baslik:'Manuel jet ventilasyonunda akım yönü',
    secenek:secim('Solunum evresi',['İnspirasyon','Ekspirasyon']),
    ciz(S,t,p) {
      const giris=p.sec==='0', sag=S.w-20, orta=S.w/2;
      const yon=giris?[[25,100],[sag,100]]:[[sag,100],[25,100]];
      return S.t(orta,25,giris?'Oksijen jeti · 30–50 psi':'Jet kapalı · Pasif çıkış',ortala)+
        (giris?S.ok([[orta-54,55],[orta,100]],{renk:'basic'})+S.t(orta-60,56,'Oda havası',{a:'end'}):'')+
        S.ok(yon,{renk:'accent',w:4})+S.t(18,129,'Glottis')+S.t(sag,129,'Akciğer',{a:'end'})+
        S.rozet(orta,164,giris?'1–2 saniye':'4–6 saniye');
    },metin:p=>KL16A_METIN.jet[+p.sec]
  });

  VIZ.kl16a_mlt = el => cizim(el,'img/klinik/16a-mlt.webp','Mikrolaringeal tüp','Yandan',342,[
    [510,249,'Erişkin uzunluğunda dar gövde',KL16A_METIN.mlt[0]],
    [905,198,'Yüksek hacimli kaf',KL16A_METIN.mlt[1]],
    [37,168,'Ventilasyon bağlantısı',KL16A_METIN.mlt[2]]
  ],[0,38,1024,258]);

  VIZ.kl16a_dolasim = el => SEKIL.sahne(el,{...boyut,baslik:'Sabit anestezi altında değişen uyarı',
    secenek:secim('İşlem evresi',['Laringoskopi','Uyarana ara']),
    ciz(S,t,p) {
      const yogun=p.sec==='0';
      return kutu(S,22,yogun?'Yoğun cerrahi uyarı':'Çok az cerrahi uyarı','basic-soft')+
        dikeyOk(S,S.w/2,66,116,'muted')+
        S.t(S.w/2+10,95,'Sabit anestezi')+
        kutu(S,121,yogun?'Hipertansiyon':'Hipotansiyon','warn-soft');
    },metin:p=>KL16A_METIN.dolasim[+p.sec]
  });

  VIZ.kl16a_isik = el => SEKIL.sahne(el,{...boyut,baslik:'Dokuda göreli lazer etkisi',
    secenek:secim('Lazer türü',['CO₂','YAG']),
    ciz(S,t,p) {
      const yuzey=65, son=p.sec==='0'?90:145;
      return S.kutu(12,yuzey,S.w-24,112,{dolgu:'clin-soft',r:2})+
        S.t(22,yuzey+23,'Doku')+S.t(20,yuzey-8,'Yüzey')+
        dikeyOk(S,S.w/2,21,son,'accent',5)+
        S.t(S.w/2+10,38,p.sec==='0'?'10.600 nm':'1064 / 1320 nm')+
        S.t(S.w/2,son+23,p.sec==='0'?'Yüzeysel etki':'Daha derin etki',ortala);
    },metin:p=>KL16A_METIN.isik[+p.sec]
  });

  VIZ.kl16a_tup = el => cizim(el,'img/klinik/16a-lazer.webp','Lazere dirençli tüpün distal bölümü','Proksimalden distale',683,[
    [135,343,'Metal gövde',KL16A_METIN.tup[0]],
    [389,279,'Proksimal kaf',KL16A_METIN.tup[1]],
    [707,281,'Distal kaf',KL16A_METIN.tup[2]]
  ],[0,175,1024,335]);

  const basamaklar = [
    ['Durdur','Ventilasyonu durdur','Yanan tüpü çıkar'],
    ['Akımı kes','Hava ve oksijeni kes','Devreyi cihazdan ayır'],
    ['Söndür','Çıkarılan tüpü suya daldır','Hava yolundaki alevi söndür'],
    ['Ventile et','Yüz maskesiyle ventile et','Yeniden entübe et'],
    ['Hasarı ara','Bronkoskopi ve parça kontrolü','Seri grafiler ve arter kan gazı'],
    ['Tedaviyi tart','Bronş lavajı ve steroid','Gerekliliğini değerlendir']
  ];
  VIZ.kl16a_yangin = el => SEKIL.adim(el,{...boyut,baslik:'Hava yolu yangınında müdahale',oto:false,
    adimlar:basamaklar.map(([ad,ilk,son],i)=>({ad,metin:KL16A_METIN.yangin[i],
      ciz:S=>kutu(S,33,ilk,'warn-soft')+dikeyOk(S,S.w/2,76,109,'accent')+kutu(S,113,son,'accent-soft')
    }))
  });

  VIZ.kl16a_sinus = el => cizim(el,'img/klinik/16a-sinus.webp','Sinüslerin orbitaya komşuluğu','Koronal kesit (şematik)',683,[
    [376,200,'Orbitanın medial duvarı',KL16A_METIN.sinus[0]],
    [439,207,'Etmoid hücreler',KL16A_METIN.sinus[1]],
    [207,462,'Maksiller sinüs',KL16A_METIN.sinus[2]]
  ]);

  VIZ.kl16a_zaman = el => SEKIL.adim(el,{...boyut,baslik:'Burunda topikal anestezi ve kokain emilimi',oto:false,
    adimlar:['Uygula','Teması sürdür','Sistemik tepe'].map((ad,i)=>({ad,metin:KL16A_METIN.zaman[i],
      ciz(S) {
        const x=[33,33+(S.w-66)/3,S.w-33];
        return S.t(S.w/2,26,['Topikal uygulama','Enstrümantasyon öncesi','İntranazal kokain'][i],ortala)+
          S.cizgi([[x[0],87],[x[2],87]],{renk:'muted'})+x.map((xj,j)=>S.daire(xj,87,i===j?9:5,{dolgu:i===j?'accent':'paper'})).join('')+
          S.t(x[0],119,'Başlangıç',{a:'middle'})+S.t(x[1],119,'10 dk',{a:'middle'})+S.t(x[2],119,'30 dk',{a:'middle'})+
          S.t(S.w/2,165,['Mukozaya temas','En az 10 dakika bekleme','Kanda en yüksek düzey'][i],ortala);
      }
    }))
  });
})();
