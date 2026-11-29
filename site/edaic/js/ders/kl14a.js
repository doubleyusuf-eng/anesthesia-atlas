(function () {
  'use strict';
  const VIZ = window.VIZ;
  function akis(S, satir) {
    const genislik = Math.min(S.w - 24, 464);
    const sol = (S.w - genislik) / 2;
    let svg = '';
    for (let k = 0; k < 3; k++) {
      const y = 8 + 76 * k;
      const orta = S.w / 2;
      if (k) svg += S.ok([[orta, y - 22], [orta, y - 3]], {renk:'accent'});
      svg += S.kutu(sol, y, genislik, 52, {
        yazi:satir[k+1], renk:k === 2 ? 'clin' : 'line', dolgu:k === 2 ? 'clin-soft' : 'paper'
      });
    }
    return svg;
  }
  function secim(el, ad, baslik) {
    const yollar = KL14A_YOLLAR[ad];
    return SEKIL.sahne(el, {
      baslik, vb:[600,222], vbDar:[350,222],
      secenek:{id:'dal', ad:baslik, liste:yollar.map(([etiket],i)=>({d:String(i), ad:etiket}))},
      ciz:(S,t,p)=>akis(S,yollar[p.dal]), metin:p=>yollar[p.dal][4]
    });
  }
  VIZ.kl14a_doku = el => secim(el,'doku','Hedef dokuyu seçin');
  VIZ.kl14a_kriz = el => secim(el,'kriz','Akut tabloyu seçin');
  VIZ.kl14a_dka = el => SEKIL.adim(el, {
    baslik:'DKA tedavisinin bileşenleri', vb:[600,222], vbDar:[350,222], oto:false,
    adimlar:KL14A_YOLLAR.dka.map(satir=>({ad:satir[0], metin:satir[4], ciz:S=>akis(S,satir)}))
  });
  VIZ.kl14a_risk = el => secim(el,'risk','Muayene alanını seçin');
  VIZ.kl14a_ilac = el => secim(el,'ilac','Kullanılan ilacı seçin');
  VIZ.kl14a_yol = el => secim(el,'yol','İnsülin uygulama yolunu seçin');
  VIZ.kl14a_sodyum = el => SEKIL.grafik(el,{
    baslik:'Hiperglisemide ölçülen sodyumun düşüşü', vb:[640,340], vbDar:[360,340],
    x:{min:0,max:200,ad:'Glukoz artışı (mg/dL)',adimlar:[0,100,200]},
    y:{min:0,max:3.2,ad:'Na⁺ düşüşü (mEq/L)',adimlar:[0,1.6,3.2]},
    param:[{id:'artis',ad:'Plazma glukozundaki artış',min:0,max:200,adim:1,deger:100,birim:'mg/dL'}],
    egriler:[{f:x=>1.6*x/100,ad:'Düşüş miktarı',adYer:0.60,renk:'clin'}],
    noktalar:p=>[{x:p.artis,y:1.6*p.artis/100,renk:'clin'}],
    okuma:p=>'Glukoz '+p.artis+' mg/dL yükseldiğinde ölçülen sodyumdaki beklenen düşüş yaklaşık '+(1.6*p.artis/100).toLocaleString('tr-TR',{maximumFractionDigits:2})+' mEq/L olur. [[K7 s. 1409]]'
  });
  VIZ.kl14a_zaman = el => SEKIL.sahne(el,{
    baslik:'İnsülinin etkisi ne zaman başlar, tepeye ulaşır ve biter?', vb:[620,220], vbDar:[350,220],
    secenek:{id:'tip',ad:'Preparat',liste:KL14A_ZAMAN.map((z,i)=>({d:String(i),ad:z.ad}))},
    ciz:(S,t,p)=>{
      const z = KL14A_ZAMAN[p.tip];
      const sol = 88, sag = S.w - 22;
      const son = z.aralik[2][1];
      const x = dk => sol + (sag-sol)*dk/son;
      let svg = '';
      ['Başlangıç','Tepe','Bitiş'].forEach((ad,i)=>{
        const [ilk, sonDk] = z.aralik[i];
        const y = 35 + 47*i;
        svg += S.t(sol-9,y+5,ad,{a:'end'}) + S.cizgi([[sol,y],[sag,y]],{renk:'line'});
        svg += S.cizgi([[x(ilk),y],[x(sonDk),y]],{renk:'clin',w:7});
      });
      const y = 166;
      svg += S.cizgi([[sol,y],[sag,y]],{renk:'ink'});
      for (const dk of [0,son/2,son]) {
        svg += S.cizgi([[x(dk),y],[x(dk),y+5]],{renk:'ink'});
        svg += S.t(x(dk),y+23,(dk/60).toLocaleString('tr-TR'),{a:'middle'});
      }
      return svg + S.t((sol+sag)/2,215,'Enjeksiyondan sonra (saat)',{a:'middle'});
    },
    metin:p=>KL14A_ZAMAN[p.tip].metin
  });
  VIZ.kl14a_cihaz = el => SEKIL.cizim(el,{
    baslik:'Yatak başı glukometre', giris:'Örneğin uygulandığı şeridi ve sonucun okunduğu ekranı seçin. [[K7 s. 1407]] [[K7 s. 1415]]',
    gorunumler:[{ad:'Önden',resim:'img/klinik/14a-glukometre.webp',en:1024,boy:1024,noktalar:[
      {ad:'Ölçüm şeridi',x:512,y:965,metin:'Kitapta betimlenen cihaz, bir damla kan uygulanan glukoz oksidaz emdirilmiş şeritteki renk değişimini ölçer. [[K7 s. 1415]]'},
      {ad:'Sonuç ekranı',x:512,y:275,metin:'Yeni cihazlar örnek tam kan olsa bile hesapladıkları plazma glukozunu gösterir. [[K7 s. 1407]]'}
    ]}]
  });
})();
