(function () {
  'use strict';
  const VIZ = window.VIZ;

  // Dikey düzen aynı neden–sonuç ilişkisini dar ekranda da tek sütunda tutar.
  function yol(S, etiketler) {
    const aralik = S.h / etiketler.length;
    const genislik = Math.min(410, S.w - 24);
    return etiketler.map((etiket, i) => {
      const y = i * aralik + 4;
      const yukseklik = aralik - 25;
      const renk = i === etiketler.length - 1 ? 'clin' : 'accent';
      const kutu = S.kutu((S.w-genislik)/2, y, genislik, yukseklik, {
        yazi:etiket, renk, dolgu:renk+'-soft'
      });
      return kutu + (i < etiketler.length - 1
        ? S.ok([ [S.w/2,y+yukseklik+2],[S.w/2,y+aralik-3]], {renk:'muted'}) : '');
    }).join('');
  }

  function secim(el, id, baslik, yollar) {
    const satirlar = KL04A_OKUMA[id];
    const yukseklik = Math.max(...yollar.map(y => y.length)) * 61;
    return SEKIL.sahne(el, {
      baslik, vb:[560,yukseklik], vbDar:[350,yukseklik],
      secenek:{id:'secim',ad:baslik,liste:satirlar.map(([ad],i)=>({ad,d:String(i)}))},
      ciz:(S,t,p)=>yol(S,yollar[p.secim]), metin:p=>satirlar[p.secim][1]
    });
  }

  function resim(el,id,baslik,dosya,boy,yerler) {
    return SEKIL.cizim(el, {baslik,giris:KL04A_OKUMA[id][0][1],
      gorunumler:[{ad:baslik,resim:dosya,en:1024,boy,
        noktalar:KL04A_OKUMA[id].map(([ad,metin],i)=>({ad,metin,x:yerler[i][0],y:yerler[i][1]}))}]
    });
  }

  VIZ.kl04a_devre = el => secim(el,'devre','Pompanın devredeki yeri',[
    ['Venöz kanül → rezervuar','Oksijenatör → ısı değiştirici','Roller pompa','Arter filtresi → arter kanülü'],
    ['Venöz kanül → rezervuar','Santrifüj pompa','Oksijenatör → ısı değiştirici','Arter filtresi → arter kanülü']
  ]);
  VIZ.kl04a_pompa = el => resim(el,'pompa','Roller pompa başı','img/klinik/04a-roller.webp',1024,[[512,493],[188,491],[516,871]]);
  VIZ.kl04a_yardim = el => resim(el,'yardim','Sol ventrikül venti','img/klinik/04a-vent.webp',1273,[[120,202],[614,277],[615,479],[566,858]]);
  VIZ.kl04a_sogutma = el => {
    const turler = [[30,35,'Pompa dolaşımı sürdürür'],[20,32,'Pompa dolaşımı sürdürür'],[15,18,'Kalp ve pompa durur']];
    return SEKIL.sahne(el,{
      baslik:'Çekirdek sıcaklık aralıkları', vb:[540,205], vbDar:[350,205],
      secenek:{id:'tur',ad:'Soğutma yaklaşımı',liste:KL04A_OKUMA.sogutma.map(([ad],i)=>({d:String(i),ad}))},
      ciz:(S,t,p)=>{
        const [alt,ust,sonuc]=turler[p.tur];
        const x=d=>34+(d-15)*(S.w-68)/20;
        return S.t(S.w/2,27,'Çekirdek sıcaklık (°C)',{a:'middle',c:'b'})
          +S.cizgi([[x(15),85],[x(35),85]],{renk:'line',w:7})
          +S.cizgi([[x(alt),85],[x(ust),85]],{renk:'clin',w:9})
          +[alt,ust].map(d=>S.daire(x(d),85,6,{renk:'clin',dolgu:'paper'})
            +S.t(x(d),65,String(d),{a:'middle',c:'b'})).join('')
          +S.kutu(14,125,S.w-28,60,{yazi:p.tur==='2'?[sonuc,'En çok 60 dakika']:sonuc,dolgu:'clin-soft',renk:'clin'});
      },metin:p=>KL04A_OKUMA.sogutma[p.tur][1]
    });
  };
  VIZ.kl04a_koruma = el => secim(el,'koruma','İskeminin mekanizması',[
    ['Koroner akım kesilir','Anaerobik metabolizma','Fosfat depoları ↓ · asidoz ↑'],
    ['Ventrikül distansiyonu',['Gereksinim ↑','Subendokardiyal akım ↓'],'Oksijen sunumu yetersiz kalabilir'],
    ['Klemp açılır','Düşük basınç veya greft sorunu','Koroner sunum yetersiz kalabilir']
  ]);
  VIZ.kl04a_pleji = el => secim(el,'pleji','Kardiyopleji dağılımı',[
    ['Klemp ile kapak arasındaki aorta','Koroner arterler','İleri darlık distalinde dağılım ↓'],
    ['Sağ atriyumdan kateter','Koroner sinüs','Retrograd perfüzyon'],
    ['Proksimal aorta + koroner sinüs','Antegrad ve retrograd uygulama','Distal yatağı koruma amacı']
  ]);
  VIZ.kl04a_antegrad = el => resim(el,'antegrad','Antegrad kardiyopleji kateteri','img/klinik/04a-antegrad.webp',1121,[[464,269],[441,625],[600,715],[477,921]]);
  VIZ.kl04a_donus = el => {
    const evreler = ['Klemp açılmadan basıncı azalt','İlk hedef ≈ 40 mmHg','Kademeli artış ≈ 70 mmHg','Boş kalpte toparlanma · 5–10 dk'];
    return SEKIL.adim(el,{baslik:'Reperfüzyon sırası',vb:[560,244],vbDar:[350,244],oto:false,
      ortak:(S,i)=>evreler.map((ad,j)=>{
        const y=5+j*60;
        return S.kutu(12,y,S.w-24,42,{yazi:ad,dolgu:i===j?'clin-soft':'paper',renk:i===j?'clin':'line',w:i===j?3:1})
          +(j<3?S.ok([ [S.w/2,y+43],[S.w/2,y+58]],{renk:'muted'}):'');
      }).join(''),
      adimlar:KL04A_OKUMA.donus.map(([ad,metin])=>({ad,metin}))
    });
  };
  VIZ.kl04a_yanit = el => secim(el,'yanit','Kan ve devre teması',[
    ['Devre yüzeyi','Alternatif (C3) ve klasik yol','Kompleman aktivasyonu'],
    ['Trombosit yüzeyi','Glikoprotein reseptör kaybı','İşlev bozukluğu ve kanama eğilimi'],
    ['Mekanik temas','Lökosit aktivasyonu','Sistemik inflamatuvar yanıt']
  ]);
  VIZ.kl04a_ilac = el => secim(el,'ilac','Konsantrasyonun yönü',[
    ['Devreye başlangıç sıvısı katılır','Dağılım hacmi ↑','Çoğu hidrofilik ilaçta düzey ↓'],
    ['Fentanil veya sufentanil','KPB başlangıcı','Kan düzeyinde sınırlı değişim'],
    ['Sabit infüzyon','Eliminasyon ve metabolizma ↓','Kan düzeyi zamanla ↑']
  ]);
  VIZ.kl04a_guven = el => secim(el,'guven','Manevra ve dolaşım',[
    ['Kalp veya kavaların manipülasyonu','Ventrikül doluşu ↓','Hipotansiyon'],
    ['Aort cerrahisinde klemp kapanır','Sol ventrikül ard yükü ↑','İskemi veya akut yetersizlik'],
    ['Aort cerrahisinde klemp açılır','Ard yük ↓ · vazodilatasyon','Ağır hipotansiyon riski']
  ]);
})();
