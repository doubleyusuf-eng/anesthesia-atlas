(function () {
  'use strict';
  const VIZ = window.VIZ;
  const boyut = {vb:[560,218], vbDar:[324,218]};
  const merkez = {a:'middle', c:'b'};
  // Her seçimin neden, ara basamak ve sonucu birlikte değişir.
  function yol(el, baslik, secim, dallar) {
    return SEKIL.sahne(el, {...boyut, baslik,
      secenek:{id:'dal', ad:secim, liste:dallar.map((dal,i)=>({d:String(i),ad:dal.ad}))},
      ciz(S,t,p) {
        const dal = dallar[p.dal], x = S.w / 2;
        return dal.satirlar.map((yazi,i)=>{
          const y = 8 + i * 74;
          const ok = i ? S.ok([ [x,y-24], [x,y-3] ],{renk:'muted'}) : '';
          return ok + S.kutu(12,y,S.w-24,48,{yazi,renk:i===2?'clin':'accent',dolgu:i===2?'clin-soft':'accent-soft'});
        }).join('');
      },
      metin:p=>dallar[p.dal].metin
    });
  }

  const zamanlar = [
    {ad:'Başlangıç', oran:'%20', grup:'Elektif total eklem artroplastisi', bulgu:'Başlangıçta bilişsel bozukluk', metin:'Elektif artroplasti çalışmasında bozukluk cerrahiden önce de saptandı. [[K7 s. 1741]]'},
    {ad:'İlk hafta', oran:'%30’a kadar', grup:'Ameliyat geçiren yaşlı hastalar', bulgu:'Nörodavranışsal testte bozulma', metin:'İlk haftadaki test, başlangıç ölçümü olmadan kaybın ne zaman başladığını göstermez. [[K7 s. 1741]]'},
    {ad:'Üç aya kadar', oran:'%10–15', grup:'Majör cerrahi geçiren 60 yaş üstü', bulgu:'Bazı çalışmalarda saptanan POCD', metin:'Majör cerrahi sonrası oran farklı bir hasta grubuna aittir. [[K7 s. 1744]]'}
  ];
  VIZ.kl20b_zaman = el => SEKIL.adim(el,{...boyut,baslik:'Bilişsel değerlendirme zamanları',oto:false,
    adimlar:zamanlar.map((evre,i)=>({ad:evre.ad,metin:evre.metin,ciz(S){
      const x=S.w/2, konum=[40,x,S.w-40];
      return S.cizgi([ [40,34],[S.w-40,34] ],{renk:'line'}) +
        konum.map((u,j)=>S.daire(u,34,i===j?10:6,{dolgu:i===j?'accent':'paper',renk:'accent'})).join('') +
        S.t(x,78,evre.ad,merkez) + S.kutu(12,94,S.w-24,48,{yazi:evre.oran,dolgu:'clin-soft',renk:'clin'}) +
        S.t(x,169,evre.grup,merkez) + S.t(x,196,evre.bulgu,{a:'middle'});
    }}))
  });
  VIZ.kl20b_risk = el => yol(el,'Deliryuma yatkınlık ve tetikleyiciler','Dönemi seçin',[
    {ad:'Ameliyat öncesi',satirlar:['Başlangıçtaki yatkınlık','Bellek yakınması veya demans','Bilişsel durumu sorgula'],metin:'Ameliyat öncesindeki bellek yakınması, hafif bilişsel bozukluk ve demans yatkınlık etkenleridir. [[K7 s. 1742]]'},
    {ad:'Ameliyat sırası',satirlar:['Cerrahi ve anestezi','Şok, hipotansiyon veya aritmi','Tetikleyicileri değerlendir'],metin:'Dolaşım sorunları, ameliyatın özellikleri ve uygulanan ilaçlar intraoperatif risk değerlendirmesine girer. [[K7 s. 1742]]'},
    {ad:'Ameliyat sonrası',satirlar:['Postoperatif tetikleyiciler','Erken hipoksemi veya geç enfeksiyon','Komplikasyonları araştır'],metin:'Erken komplikasyonlarla daha sonra gelişen sorunlar ayrı değerlendirilir, ağrı her iki dönemde de yer alır. [[K7 s. 1742]]'}
  ]);
  VIZ.kl20b_dagilim = el => SEKIL.sahne(el,{...boyut,baslik:'Aynı doz ve farklı dağılım hacimleri',
    secenek:{id:'coz',ad:'Çözünürlük',liste:[{d:'su',ad:'Suda çözünen'},{d:'yag',ad:'Yağda çözünen'}]},
    ciz(S,t,p) {
      const su = p.coz === 'su', x = S.w/2;
      const genislik = su ? 104 : 228;
      let svg = S.t(x,25,su?'Toplam vücut suyu azalır':'Yağ dokusunun payı artar',merkez);
      svg += S.kutu(x-genislik/2,48,genislik,82,{renk:'accent',dolgu:'accent-soft'});
      // Aynı sembolik ilaç miktarı, seçilen dağılım hacmine yayılır.
      for (const pay of [-0.32,0,0.32]) {
        for (const y of [70,104]) svg += S.daire(x+pay*genislik,y,5,{renk:'clin',dolgu:'clin'});
      }
      return svg + S.t(x,160,su?'Dağılım hacmi küçülür':'Dağılım hacmi genişler',merkez) +
        S.t(x,193,su?'Plazma düzeyi artabilir':'Plazma düzeyi düşebilir',merkez);
    },
    metin:p=>p.coz==='su'?'Şemada noktalar aynı dozu, daralan alan daha küçük dağılım hacmini temsil eder. [[K7 s. 1745]]':
      'Şemada aynı doz daha geniş bir hacme yayılır, plazma düzeyinin düşmesi teorik bir beklentidir. [[K7 s. 1745]]'
  });
  VIZ.kl20b_volatil = el => yol(el,'İnhalasyon anestezisinde başlangıç ve derlenme','Koşulu seçin',[
    {ad:'Düşük debi',satirlar:['İndüksiyon','Kalp debisi düşük','Başlangıç hızlanır'],metin:'Debi düşük olduğunda inhalasyon anestezisinin etkisi daha hızlı başlar. [[K7 s. 1746]]'},
    {ad:'V/Q bozukluğu',satirlar:['İndüksiyon',['Belirgin ventilasyon/perfüzyon','bozukluğu'],'Başlangıç gecikir'],metin:'Belirgin ventilasyon/perfüzyon uyumsuzluğunda inhalasyonla başlangıç gecikir. [[K7 s. 1746]]'},
    {ad:'Uyanma',satirlar:['Volatil ajanla anestezi','Artmış yağ ve azalmış gaz değişimi','Derlenme uzayabilir'],metin:'Pulmoner gaz değişimi ve ajanın dağılım hacmi derlenmeyi etkiler. [[K7 s. 1746]]'}
  ]);
  VIZ.kl20b_femur = el => SEKIL.cizim(el,{baslik:'Subtrokanterik femur kırığı',giris:'Kırık hattını seçin.',
    gorunumler:[{ad:'Proksimal femur',resim:'img/klinik/20b-subtrokanterik.webp',en:1024,boy:1024,noktalar:[
      {x:515,y:541,ad:'Subtrokanterik kırık hattı',metin:'Bu kırıkta gizli kan kaybı 1 L’yi aşabilir ve propofolle indüksiyon sırasında arter basıncı belirgin düşebilir. [[K7 s. 1749]]'}
    ]}]
  });
  VIZ.kl20b_karar = el => yol(el,'Kalça kırığında anestezi seçenekleri','Klinik durumu seçin',[
    {ad:'İş birliği var',satirlar:['Hasta hareketsiz kalabiliyor','Spinal veya epidural blok','Hedef duyusal düzey T10'],metin:'Kalça cerrahisinde nöroaksiyel teknik için hastanın ameliyat boyunca hareketsiz kalabilmesi gerekir. [[K7 s. 1748]]'},
    {ad:'Pozisyon güç',satirlar:['Kırık tarafına yatmak ağrılı','İntratekal solüsyon seçimi','Hipobarik veya izobarik seçenek'],metin:'Bu solüsyonlar hastanın kırık üzerine yatmasını önleyebilir. [[K7 s. 1749]]'},
    {ad:'Rejyonali istemiyor',satirlar:['Genel anestezi seçeneği','Yatakta indüksiyon ve entübasyon','Ardından ameliyat masasına transfer'],metin:'Entübasyondan sonra transfer, ağrılı pozisyon değişikliğini önler. [[K7 s. 1749]]'}
  ]);
})();
