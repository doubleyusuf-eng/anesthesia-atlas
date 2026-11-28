(function () {
  'use strict';
  const VIZ = window.VIZ;
  const dosyalar = {
    stile:'img/klinik/02c-stile.webp', pozisyon:'img/klinik/02c-pozisyon.webp',
    nazal:'img/klinik/02c-nazal.webp'
  };
  function resim(el, id, baslik, giris, boy, konumlar, kirp) {
    const noktalar = KL02C_SEKILLER[id].map(([ad, metin], i) => ({
      x: konumlar[i][0], y: konumlar[i][1], ad, metin
    }));
    return SEKIL.cizim(el, {baslik, giris, gorunumler: [{
      ad: baslik, resim: dosyalar[id], en: 1024, boy, noktalar, kirp
    }]});
  }
  VIZ.kl02c_stile = el => resim(el, 'stile', 'Stileli endotrakeal tüp',
    'Tüpün bağlantısını, biçimini ve sızdırmazlığını hangi parçalar üzerinden kontrol edersiniz? [[K7 s. 599–600]]',
    342, [[67,190],[29,126],[876,221],[930,178],[523,103]]);
  VIZ.kl02c_pozisyon = el => resim(el, 'pozisyon', 'Koklama pozisyonu',
    'Baş desteğini bulun, ardından boyundaki fleksiyon ile başın ekstansiyonunu ayrı ayrı inceleyin. [[K7 s. 600]]',
    525, [[224,364],[455,277],[325,244]]);
  VIZ.kl02c_nazal = el => resim(el, 'nazal', 'Nazal tüpün iç güzergâhı',
    'Tüpü alt konkanın altından orofarenkste görülen ucuna kadar izleyin. [[K7 s. 612]]',
    683, [[343,310],[450,209],[786,591]], [170,85,750,573]);

  const boyut = {vb:[540,180], vbDar:[320,180]};
  function kutu(S, y, yazi, etkin) {
    const w = Math.min(S.w - 16, 350);
    return S.kutu((S.w-w)/2, y, w, 48, {yazi, renk:etkin?'clin':'line', dolgu:etkin?'clin-soft':'paper'});
  }
  function yoluCiz(S, yol) {
    const x = S.w / 2;
    return kutu(S,15,yol[0],false) + S.ok([[x,66],[x,103]],{renk:'clin'}) + kutu(S,108,yol[1],true);
  }
  function secim(el, id, baslik) {
    const liste = KL02C_SEKILLER[id].map(([ad], i) => ({ad, d:String(i)}));
    return SEKIL.sahne(el, {...boyut, baslik, secenek:{id:'durum', ad:baslik, liste},
      ciz:(S,t,p)=>yoluCiz(S,KL02C_YOLLAR[id][p.durum]),
      metin:p=>KL02C_SEKILLER[id][p.durum][1]
    });
  }
  function sira(el, id, baslik) {
    return SEKIL.adim(el, {...boyut, baslik, oto:false,
      adimlar:KL02C_SEKILLER[id].map(([ad,metin],i)=>({
        ad, metin, ciz:S=>yoluCiz(S,KL02C_YOLLAR[id][i])
      }))
    });
  }
  VIZ.kl02c_oral = el => sira(el,'oral','Orotrakeal entübasyonun basamakları');
  VIZ.kl02c_kontrol = el => secim(el,'kontrol','Tüp yerleşimini hangi bulguyla değerlendiriyorsunuz?');
  VIZ.kl02c_asa = el => secim(el,'asa','ASA şemasında girişim ve ventilasyon durumu');
  VIZ.kl02c_membran = el => secim(el,'membran','Plan D’de palpasyon bulgusu ve işlem');
  VIZ.kl02c_secim = el => secim(el,'secim','Fiberoptik yaklaşımı belirleyen klinik durum');
  VIZ.kl02c_fob = el => sira(el,'fob','Fiberoptik bronkoskop ve tüpün ilerletilmesi');
  VIZ.kl02c_das = el => SEKIL.adim(el, {
    baslik:'DAS planları ve her planın çıkışları', vb:[580,220], vbDar:[320,220], oto:false,
    adimlar:KL02C_SEKILLER.das.map(([ad,metin],i)=>({
      ad, metin, ciz(S) {
        const [hedef,basari,gecis] = KL02C_YOLLAR.das[i];
        if (i===3) {
          return kutu(S,5,hedef,false)+S.ok([ [S.w/2,54],[S.w/2,75]],{renk:'clin'})+
            kutu(S,77,basari,true)+S.ok([ [S.w/2,127],[S.w/2,149]],{renk:'clin'})+kutu(S,151,gecis,false);
        }
        const x=S.w/2, merkez=[S.w*.25,S.w*.75], w=x-12;
        let svg=kutu(S,14,hedef,true);
        for (const [j,dal] of [basari,gecis].entries()) {
          const renk=j?'warn':'ok';
          svg+=S.ok([[x,64],[x,90],[merkez[j],90],[merkez[j],122]],{renk});
          svg+=S.kutu(merkez[j]-w/2,125,w,68,{yazi:dal.split(' → '),renk,dolgu:renk+'-soft'});
        }
        return svg;
      }
    }))
  });
})();
