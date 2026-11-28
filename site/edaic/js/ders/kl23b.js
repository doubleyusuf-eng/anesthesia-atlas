(function () {
  'use strict';
  const VIZ = window.VIZ;
  const boyut = {vb:[340,180], vbDar:[340,180]};
  const orta = {a:'middle', c:'b'};
  const secenek = (ad, liste) => ({id:'secim', ad, liste:liste.map((ad,i)=>({ad, d:String(i)}))});
  const kutu = (S,x,y,w,h,yazi,vurgu=false) => S.kutu(x,y,w,h,{yazi,renk:vurgu?'clin':'line',dolgu:vurgu?'clin-soft':'paper'});
  VIZ.kl23b_dallar = el => SEKIL.sahne(el,{
    ...boyut, baslik:'Korddan terminal dallara', secenek:secenek('Kordu seçin',['Lateral','Medial','Posterior']),
    ciz(S,t,p) {
      const [kord,dal,devam] = [
        ['Lateral kord',['Median sinirin','lateral dalı'],'Müskülokütanöz'],
        ['Medial kord',['Median sinirin','medial dalı'],'Ulnar'],
        ['Posterior kord',['Aksiller sinir'],'Radial']
      ][p.secim];
      return kutu(S,90,8,160,38,kord,true) + S.ok([[170,46],[170,63],[86,63],[86,102]],{renk:'clin'})
        + S.ok([[170,63],[254,63],[254,102]],{renk:'clin'})
        + kutu(S,6,105,160,58,dal) + kutu(S,174,105,160,58,[devam,'sinir']);
    },metin:p=>KL23B_OKUMA.dallar[p.secim]
  });

  VIZ.kl23b_halkalar = el => SEKIL.sahne(el,{
    ...boyut, baslik:'İnterskalen kesitte üç halkanın kimliği',
    secenek:secenek('Olası anatomiyi seçin',['Kökler','Kök ve kökçükler','Trunkuslar']),
    ciz(S,t,p) {
      const adlar = [['C5','C6','C7'],['C5','C6 A','C6 B'],['Üst trunkus','Orta trunkus','Alt trunkus']][p.secim];
      let svg = S.t(15,22,'Yüzeyel') + S.t(15,164,'Derin');
      adlar.forEach((ad,i)=>{
        const y = 29+i*56;
        svg += S.daire(112,y,19,{renk:'muted',dolgu:'clin-soft',w:3}) +
          S.cizgi([[135,y],[162,y]],{renk:'muted'}) + S.t(174,y+5,ad,{c:'b'});
      });
      return svg;
    },metin:p=>KL23B_OKUMA.halkalar[p.secim]
  });

  VIZ.kl23b_yayilim = el => SEKIL.sahne(el,{
    ...boyut, baslik:'İnterskalen blokta amaç ve hacim', secenek:secenek('Amacı seçin',['Ameliyat sonrası analjezi','Cerrahi anestezi']),
    ciz(S,t,p) {
      const cerrahi = p.secim === '1';
      return kutu(S,30,8,280,38,cerrahi?'Cerrahi anestezi':'Ameliyat sonrası analjezi')
        + S.ok([[170,46],[170,62]],{renk:'clin'})
        + kutu(S,83,65,174,40,cerrahi?'20–30 mL':'10 mL',true)
        + S.ok([[170,105],[170,122]],{renk:'clin'})
        + kutu(S,12,125,316,45,cerrahi?'Frenik blok olasılığı artar':'Hedef çevresinde yayılımı izle');
    },metin:p=>KL23B_OKUMA.yayilim[p.secim]
  });

  VIZ.kl23b_pencere = el => SEKIL.adim(el,{
    ...boyut, oto:false, baslik:'Supraklaviküler kesitte hedefin bulunması',
    adimlar:['Arter ve kaburga','Pleksus','Köşe cebi'].map((ad,i)=>({
      ad,metin:KL23B_OKUMA.pencere[i],
      ciz(S) {
        let s = S.daire(194,80,37,{renk:'crit',dolgu:'crit-soft'}) + S.t(194,85,'Arter',orta)
          + S.kutu(70,123,180,25,{yazi:'İlk kaburga'}) + S.t(75,24,'Posterolateral',orta);
        if(i>=1) {
          for(const [x,y] of [[114,48],[134,45],[151,55],[118,67],[137,69],[149,85]])
            s+=S.daire(x,y,8,{renk:'clin',dolgu:'clin-soft'});
        }
        if(i===2) s+=S.daire(151,105,6,{renk:'accent',dolgu:'accent'})+S.ok([[22,99],[85,99],[143,105]],{renk:'accent'})+S.t(16,89,'Cep');
        return s;
      }
    }))
  });

  VIZ.kl23b_secim = el => SEKIL.sahne(el,{
    ...boyut, baslik:'Cerrahi alandan hedefe', secenek:secenek('Alan veya amacı seçin',['Omuz','Dirsek','Kateter','Lateral önkol']),
    ciz(S,t,p) {
      const yol = [
        ['Omuzun tamamı','İnterskalen','C3–C4 ve T2 alanlarını değerlendir'],
        ['Dirsek','Supraklaviküler','Alt trunkusa yayılımı doğrula'],
        ['Dirsek ve distalinde kateter','İnfraklaviküler','Arter ile posterior kord arası'],
        ['Lateral önkol','Aksiller','Müskülokütanöz siniri ayrıca bul']
      ][p.secim];
      return kutu(S,20,6,300,35,yol[0]) + S.ok([[170,42],[170,61]],{renk:'clin'})
        + kutu(S,60,64,220,38,yol[1],true) + S.ok([[170,103],[170,122]],{renk:'clin'})
        + kutu(S,4,125,332,45,yol[2]);
    },metin:p=>KL23B_OKUMA.secim[p.secim]
  });

  function resim(el,id,dosya,baslik,en,boy,ad,noktalar) {
    return SEKIL.cizim(el,{baslik,giris:KL23B_OKUMA[id][0],
      gorunumler:[{ad,resim:dosya,en,boy,
        noktalar:noktalar.map(([x,y,ad],i)=>({x,y,ad,metin:KL23B_OKUMA[id][i]}))}]});
  }
  VIZ.kl23b_kose = el => resim(el,'kose','img/klinik/23b-kose.webp','Supraklaviküler girişte iğnenin doğrultusu',1024,525,'Renkli kesit',[
    [440,400,'İlk kaburga'],[571,240,'Subklaviyen arter'],[421,213,'Pleksus divizyonları'],
    [318,247,'Düzlem içi iğne']
  ]);
  VIZ.kl23b_kordlar = el => resim(el,'kordlar','img/klinik/23b-kordlar.webp','Kordların aksiller arterle ilişkisi',1024,512,'Parasagittal kesit',[
    [466,263,'Aksiller arter'],[784,279,'Aksiller ven'],[352,272,'Lateral kord'],
    [586,275,'Medial kord'],[468,365,'Posterior kord']
  ]);
  VIZ.kl23b_pozisyon = el => resim(el,'pozisyon','img/klinik/23b-pozisyon.webp','Aksiller blok için sağ kolun pozisyonu',1024,683,'Üstten görünüm',[
    [608,143,'Başın yönü'],[245,353,'Abdüksiyondaki üst kol'],[354,386,'Sağ aksilla']
  ]);
})();
