(function () {
  'use strict';
  const VIZ = window.VIZ;
  const boyut = {vb:[600,174], vbDar:[340,174]};
  const orta = {a:'middle',c:'b'};

  function kutu(S, y, metin, vurgu) {
    const w = Math.min(S.w-26, 380);
    return S.kutu((S.w-w)/2,y,w,43,{renk:vurgu?'clin':'basic',dolgu:vurgu?'clin-soft':'basic-soft'}) +
      S.t(S.w/2,y+27,metin,orta);
  }
  function baglanti(S, durum) {
    const x = S.w/2;
    return kutu(S,22,durum[1],false) + S.ok([[x,65],[x,104]],{renk:'muted'}) +
      kutu(S,110,durum[2],true);
  }
  function secim(el, id, baslik, ciz = baglanti) {
    const durumlar = KL08A_SEMALAR[id];
    return SEKIL.sahne(el,{...boyut,baslik,
      secenek:{id:'secim',ad:baslik,liste:durumlar.map(([ad],i)=>({d:String(i),ad}))},
      ciz:(S,t,p)=>ciz(S,durumlar[p.secim],Number(p.secim)),
      metin:p=>durumlar[p.secim][3]
    });
  }
  function adim(el, id, baslik, ciz = baglanti) {
    return SEKIL.adim(el,{...boyut,baslik,oto:false,
      adimlar:KL08A_SEMALAR[id].map((durum,i)=>({
        ad:durum[0], metin:durum[3], ciz:S=>ciz(S,durum,i)
      }))
    });
  }
  function basincDongusu(S,durum,i) {
    if(i===3) return baglanti(S,durum);
    const x = S.w/2;
    const noktalar = [[x,34],[x+87,129],[x-87,129]];
    const etiketler = ['İKB ↑','İskemi','Ödem'];
    let svg = S.ok([[x+29,51],[x+65,101]],{renk:i===0?'clin':'muted'}) +
      S.ok([[x+48,129],[x-46,129]],{renk:i===1?'clin':'muted'}) +
      S.ok([[x-67,104],[x-27,54]],{renk:i===2?'clin':'muted'});
    noktalar.forEach(([cx,cy],j)=>{
      svg += S.kutu(cx-37,cy-17,74,35,{dolgu:i===j?'clin-soft':'basic-soft',renk:i===j?'clin':'basic'}) +
        S.t(cx,cy+5,etiketler[j],orta);
    });
    return svg;
  }
  function havaYolu(S,durum,i) {
    const x=S.w/2;
    const alt=i===3?'Arteriyel dolaşım':i===2?'Çıkış yolu tıkalı':i===1?'Pulmoner basınç ↑':'Pulmoner emilim';
    return S.t(x,22,'Açık ven',orta)+S.ok([[x,28],[x,51]],{renk:'basic'})+
      kutu(S,56,'Sağ kalp',false)+
      S.ok([[x,100],[x,128]],{renk:i===3?'crit':'clin'})+
      (i===3?S.t(x+14,119,'PFO',{renk:'crit'}):'')+
      S.t(x,155,alt,orta);
  }
  function resim(el,id,dosya,baslik,boy,giris) {
    return SEKIL.cizim(el,{baslik,giris,gorunumler:[{ad:baslik,resim:dosya,en:1024,boy,
      noktalar:KL08A_RESIMLER[id].map(([x,y,ad,metin])=>({x,y,ad,metin}))
    }]});
  }

  VIZ.kl08a_basinc = el => adim(el,'basinc','Basınç, iskemi ve ödem',basincDongusu);
  VIZ.kl08a_tedavi = el => secim(el,'tedavi','Tedaviyi belirleyen durum');
  VIZ.kl08a_kitle = el => secim(el,'kitle','Kitlenin yerleşimi ve bulgular');
  VIZ.kl08a_induksiyon = el => secim(el,'induksiyon','İndüksiyonda risk');
  VIZ.kl08a_uyanma = el => adim(el,'uyanma','Kapanış ve uyanma');
  VIZ.kl08a_oturus = el => resim(el,'oturus','img/klinik/08a-oturus.webp','Yarı oturur pozisyon',683,'Boyun, sırt, kollar ve bacakların desteklendiği yerleri inceleyin. [[K7 s. 1117]]');
  VIZ.kl08a_hava = el => secim(el,'hava','Hava girişinin sonucu',havaYolu);
  VIZ.kl08a_kateter = el => resim(el,'kateter','img/klinik/08a-kateter.webp','Kavoatriyal bileşke',683,'Şematik kesitte kateterin deliklerini ve sağ atriyuma açılan damarın sınırını bulun. [[K7 s. 1119]]');
  VIZ.kl08a_doppler = el => resim(el,'doppler','img/klinik/08a-doppler.webp','Prekordiyal Doppler',936,'Sternuma göre probun hangi tarafta olduğunu belirleyin. [[K7 s. 1120]]');
  VIZ.kl08a_mudahale = el => adim(el,'mudahale','Venöz hava embolisinde müdahale');
  VIZ.kl08a_stereo = el => adim(el,'stereo','Kortikal haritalama evreleri');
})();
