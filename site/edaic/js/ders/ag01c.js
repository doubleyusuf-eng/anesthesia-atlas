(function () {
  'use strict';
  const VIZ = window.VIZ;
  const boyut = {vb:[580,192], vbDar:[320,192]};
  const secim = (ad, liste) => ({id:'dal', ad, liste:liste.map((ad,i)=>({ad,d:String(i)}))});
  function akis(S, satirlar) {
    const w = Math.min(360, S.w - 18), x = (S.w - w) / 2;
    return satirlar.map((ad,i) => {
      const y = 6 + i*65;
      return (i ? S.ok([ [S.w/2,y-20],[S.w/2,y-2] ],{renk:'clin'}) : '') +
        S.kutu(x,y,w,44,{yazi:ad,dolgu:i===2?'clin-soft':'paper',renk:i===2?'clin':'line'});
    }).join('');
  }
  function dallar(el, baslik, soru, adlar, yollar, metinler) {
    return SEKIL.sahne(el, {...boyut, baslik, secenek:secim(soru, adlar),
      ciz:(S,t,p)=>akis(S,yollar[Number(p.dal)]), metin:p=>metinler[Number(p.dal)]
    });
  }

  VIZ.ag01c_sinir = el => dallar(el,'Tuzaklanmada lif ve belirti','Hangi lifler etkileniyor?',
    ['Duyu','Motor','Karma'], [
      ['Dar geçitte sinir basısı','Duyu alanını izleyin','Distalde ağrı ve uyuşma'],
      ['Dar geçitte sinir basısı','İnnerve edilen kasları sınayın','Güçsüzlük'],
      ['Dar geçitte sinir basısı','Duyu alanı ve kas gücü','Duyu ve motor bulgular']
    ], AG01C_OKUMA.sinir);

  const tetikAdlari = ['Yaralanma','Spazm','Latent dönem','Yeni stres'];
  VIZ.ag01c_tetik = el => SEKIL.adim(el,{...boyut, baslik:'Tetik noktanın seyri', oto:false,
    adimlar:tetikAdlari.map((ad,i)=>({ad,metin:AG01C_OKUMA.tetik[i],ciz:S=>akis(S,[
      ['Akut yaralanma','Tetik nokta etkinleşir','Uyarıyla ağrı'],
      ['Etkin tetik nokta','Ağrı ve kas spazmı','Ağrı sürer'],
      ['Akut atak yatışır','Latent tetik nokta','Hassasiyet sürebilir'],
      ['Latent tetik nokta','Yeni stres','Yeniden etkinleşme']
    ][i])}))
  });

  VIZ.ag01c_puan = el => SEKIL.sahne(el,{...boyut,baslik:'WPI ve SS puan koşulu',
    secenek:secim('Yaygın Ağrı İndeksi',['WPI 3–6','WPI ≥7']),
    param:[{id:'ss',ad:'SS puanı · iki eşik arasında',min:5,max:9,adim:1,deger:5}],
    ciz(S,t,p) {
      const esik=p.dal==='0'?9:5;
      return akis(S,[p.dal==='0'?'WPI 3–6':'WPI ≥7','Gereken SS ≥'+esik,
        p.ss>=esik?'Puan koşulu karşılanıyor':'Puan koşulu karşılanmıyor']);
    },
    metin:p=>AG01C_OKUMA.puan[Number(p.dal)]
  });

  function resim(el, ad, dosya, boy, koordinatlar, etiketler, metinler) {
    return SEKIL.cizim(el,{baslik:ad,giris:metinler[0],gorunumler:[{
      ad, resim:dosya,en:1024,boy,
      noktalar:koordinatlar.map(([x,y],i)=>({x,y,ad:etiketler[i],metin:metinler[i+1]}))
    }]});
  }
  VIZ.ag01c_patrick = el => resim(el,'Patrick testi','img/agri/01c-patrick.webp',512,
    [ [461,356],[448,55],[166,230] ],['Karşı dizdeki topuk','Bükülü dize bası','Kalça'],AG01C_OKUMA.patrick);
  VIZ.ag01c_bazivertebral = el => resim(el,'L4 · aksiyel görünüm','img/agri/01c-bazivertebral.webp',683,
    [ [260,354],[552,176],[510,251] ],['Trokar','Kıvrımlı prob ucu','Cismin arka sınırı'],AG01C_OKUMA.bazivertebral);
  VIZ.ag01c_bacak = el => resim(el,'Düz bacak kaldırma','img/agri/01c-duz-bacak.webp',512,
    [ [449,221],[710,118],[508,374] ],['Ekstansiyonda diz','Ayak bileği','Karşı bacak'],AG01C_OKUMA.bacak);

  VIZ.ag01c_konum = el => dallar(el,'L4–L5 hernisinin konumu','Herni nerede?',
    ['Santral','Lateral'], [
      ['L4–L5 diski','Santral herni','L5 kökü'],
      ['L4–L5 diski','Lateral herni','L4 kökü']
    ],AG01C_OKUMA.konum);
  VIZ.ag01c_stenoz = el => dallar(el,'Stenoz şiddeti ve yaklaşım','Klinik tabloyu seçin',
    ['Hafif–orta','Orta–ağır','Ağır ve çok düzeyli'], [
      ['Radiküler yakınma','Epidural steroid düşünülebilir','Fizik tedaviye tolerans'],
      ['Santral kanal basısı','MILD düşünülebilir','Lamina ve ligamentum flavum'],
      ['Çok düzeyli ağır belirtiler','Cerrahi değerlendirme','Dekompresyon gerekebilir']
    ],AG01C_OKUMA.stenoz);
  VIZ.ag01c_enfeksiyon = el => dallar(el,'Enfeksiyonda klinik öncelik','Başvuru biçimini seçin',
    ['Kronik','Akut','Akut güçsüzlük'], [
      ['Kronik bel ağrısı','Ateş ve lökositoz olmayabilir','Spinal tüberküloz olasılığı'],
      ['Akut ağrı ve ateş','İnflamasyon bulguları','Gecikmeden antibiyotik'],
      ['Akut spinal enfeksiyon','Akut güçsüzlük eklenir','Acil cerrahi girişim']
    ],AG01C_OKUMA.enfeksiyon);
})();
