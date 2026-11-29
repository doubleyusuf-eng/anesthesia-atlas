(function () {
  'use strict';
  const VIZ = window.VIZ;
  function karar(el, ad, baslik) {
    const dallar = AG01F_DALLAR[ad];
    const dal = p => dallar.find(d => d.ad === p.secim);
    return SEKIL.sahne(el, {
      baslik, vb:[480,185], vbDar:[320,185],
      secenek:{id:'secim', ad:baslik, liste:dallar.map(d => ({ad:d.ad, d:d.ad}))},
      ciz(S,t,p) {
        const x = S.w / 2;
        return dal(p).yol.map((etiket,i) => {
          const y = 5 + i * 64;
          const ok = i ? S.ok([ [x,y-23],[x,y-3] ],{renk:'clin'}) : '';
          return ok + S.kutu(x-123,y,246,40,{yazi:etiket, renk:i===2?'clin':'line', dolgu:i===2?'clin-soft':'paper'});
        }).join('');
      },
      metin:p => dal(p).soru + '<details class="ag01f-yanit"><summary>Yanıtı kontrol et</summary><p>' + dal(p).metin + '</p></details>'
    });
  }
  VIZ.ag01f_amac = el => karar(el,'amac','Bloğun amacı');
  VIZ.ag01f_dallar = el => karar(el,'dallar','Trigeminal dal');
  VIZ.ag01f_komsu = el => karar(el,'komsu','Komşu sinir');
  VIZ.ag01f_ense = el => karar(el,'ense','Oksipital sinir');
  VIZ.ag01f_yayilim = el => karar(el,'yayilim','Bölge ve amaç');

  VIZ.ag01f_gasser = el => SEKIL.adim(el,{
    baslik:'Gasser gangliyonu bloğunun adımları',vb:[480,165],vbDar:[320,165],oto:false,
    adimlar:AG01F_GASSER.map((adim,i)=>({
      ad:adim.ad, metin:adim.metin,
      ciz(S) {
        const x=S.w/2;
        const iz=AG01F_GASSER.map((_,j)=>S.daire(x+(j-1.5)*36,17,6,
          {renk:j<=i?'clin':'line',dolgu:j<=i?'clin':'paper'})).join('');
        return iz+S.kutu(x-138,36,276,42,{yazi:adim.etiket[0]})+
          S.ok([ [x,79],[x,105] ],{renk:'clin'})+
          S.kutu(x-138,108,276,42,{yazi:adim.etiket[1],renk:'clin',dolgu:'clin-soft'});
      }
    }))
  });

  function resim(el, ad, dosya, baslik, boy, noktalar) {
    return SEKIL.cizim(el, {baslik, giris:AG01F_RESIM[ad][0],
      gorunumler:[{ad:baslik, resim:dosya,en:1024,boy,
        noktalar:noktalar.map(([x,y,etiket],i)=>({x,y,ad:etiket,metin:AG01F_RESIM[ad][i]}))}]
    });
  }
  VIZ.ag01f_yuz = el => resim(el,'yuz','img/agri/01f-yuz.webp','Yüzün kemik işaretleri',1121,[
    [670,375,'Supraorbital çentik'],[669,622,'İnfraorbital foramen'],[645,977,'Mental foramen']
  ]);
  VIZ.ag01f_skapula = el => resim(el,'skapula','img/agri/01f-skapula.webp','Skapula, arkadan görünüm',1064,[
    [550,162,'Supraskapular çentik'],[225,165,'Supraskapular fossa']
  ]);
  VIZ.ag01f_pozisyon = el => resim(el,'pozisyon','img/agri/01f-pozisyon.webp','Servikal blok pozisyonu',683,[
    [415,162,'Başın yönü'],[509,604,'Dik gövde']
  ]);
})();
