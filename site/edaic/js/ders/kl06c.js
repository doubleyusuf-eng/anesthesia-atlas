(function () {
  'use strict';
  const VIZ = window.VIZ;
  // Uzun kavram adlarını dar görünümde de kutunun içinde tut.
  function satirlar(ad) {
    const satir = [''];
    for (const kelime of ad.split(' ')) {
      const i = satir.length - 1;
      if ((satir[i] + ' ' + kelime).length > 25) satir.push(kelime);
      else satir[i] = (satir[i] + ' ' + kelime).trim();
    }
    return satir;
  }
  function baglanti(S, veri) {
    const kutu = (y, ad, renk) => S.kutu(12, y, S.w-24, 58, {
      yazi:satirlar(ad), renk, dolgu:renk+'-soft', lh:19
    });
    return kutu(6, veri[1], 'basic') +
      S.ok([ [S.w/2,65],[S.w/2,86]], {renk:'muted'}) +
      kutu(89, veri[2], 'clin');
  }
  const boyut = {vb:[520,155],vbDar:[320,155]};
  function secim(el, id, baslik) {
    const dallar = KL06C_SEKIL[id];
    return SEKIL.sahne(el, {...boyut, baslik,
      secenek:{id:'dal',ad:baslik,liste:dallar.map((dal,i)=>({d:String(i),ad:dal[0]}))},
      ciz:(S,t,p)=>baglanti(S,dallar[p.dal]),
      metin:p=>dallar[p.dal][3]
    });
  }
  function sira(el, id, baslik) {
    return SEKIL.adim(el,{...boyut, baslik, oto:false,
      adimlar:KL06C_SEKIL[id].map(adim=>({
        ad:adim[0], metin:adim[3], ciz:S=>baglanti(S,adim)
      }))
    });
  }
  VIZ.kl06c_kanama = el => secim(el,'kanama','Hava yolu durumu');
  VIZ.kl06c_bul = el => secim(el,'bul','Klinik durum');
  VIZ.kl06c_izolasyon = el => secim(el,'izolasyon','İzolasyon endikasyonu');
  VIZ.kl06c_trakea = el => sira(el,'trakea','Ağır trakeal darlıkta indüksiyon');
  VIZ.kl06c_anastomoz = el => sira(el,'anastomoz','Ventilasyon yolunun değişimi');
  VIZ.kl06c_jet = el => sira(el,'jet','Jet ventilasyonunda kateter ve kaf');
  VIZ.kl06c_vats = el => secim(el,'vats','Cerrahi yaklaşım');
  VIZ.kl06c_bronkoskop = el => secim(el,'bronkoskop','Oksijenasyon veya ventilasyon yöntemi');
  VIZ.kl06c_mediasten = el => SEKIL.sahne(el,{
    vb:[520,215], vbDar:[320,215], baslik:'Mediastinoskopide eşzamanlı izlem',
    secenek:{id:'kol',ad:'İzlem amacı',liste:[{ad:'Sistemik basınç',d:'sol'},{ad:'Arter basısı',d:'sag'}]},
    ciz(S,t,p) {
      const genislik = S.w/2-12;
      const dal = (x, ad, sonuc, etkin) => {
        const renk = etkin ? 'clin' : 'line';
        const orta = x+genislik/2;
        return S.ok([ [S.w/2,45],[S.w/2,55],[orta,55],[orta,69]],{renk}) +
          S.kutu(x,72,genislik,40,{yazi:ad,renk,dolgu:etkin?'clin-soft':'paper'}) +
          S.ok([ [orta,114],[orta,131]],{renk}) +
          S.kutu(x,136,genislik,62,{yazi:sonuc,renk,dolgu:etkin?'clin-soft':'paper'});
      };
      return S.kutu(S.w/2-88,4,176,40,{yazi:'Mediastinoskopi',renk:'basic',dolgu:'basic-soft'}) +
        dal(6,'Sol kol',['Sistemik','arter basıncı'],p.kol==='sol') +
        dal(S.w/2+6,'Sağ el',['İnnominat','arter basısı'],p.kol==='sag');
    },
    metin:p=>KL06C_SEKIL.mediasten[p.kol==='sol'?0:1][3]
  });
  VIZ.kl06c_lavaj = el => sira(el,'lavaj','Tek taraflı lavaj');
  function resim(el,id,ad,boy,dosya,konumlar) {
    const veri = KL06C_RESIM[id];
    return SEKIL.cizim(el,{baslik:ad,giris:veri.giris,gorunumler:[
      {ad, resim:dosya,en:1024,boy,
        noktalar:veri.noktalar.map(([x,y,ad,metin],i)=>{
          if (konumlar) [x,y] = konumlar[i];
          return {x,y,ad,metin};
        })}
    ]});
  }
  VIZ.kl06c_saha = el => resim(el,'saha','Cerrahi sahadan ventilasyon',1121,'img/klinik/06c-saha.webp');
  VIZ.kl06c_lateral = el => resim(el,'lateral','Lateral dekübit',683,'img/klinik/06c-lateral.webp',[[495,260],[294,295]]);
  VIZ.kl06c_boyun = el => resim(el,'boyun','Ameliyat sonrası fleksiyon',683,'img/klinik/06c-boyun.webp');
})();
