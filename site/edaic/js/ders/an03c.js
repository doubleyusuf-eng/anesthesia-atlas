(function () {
  'use strict';
  const VIZ = window.VIZ;
  const nokta = (x,y,ad,metin) => ({x,y,ad,metin});

  VIZ.an03c_konus = el => SEKIL.cizim(el, {
    baslik:'Konus medullaris, filum terminale ve kauda ekuina', giris:'Arkadan görünümde ortadaki ince filumu çevresindeki sinir köklerinden ayırın. [[K5 s. 137–138]]',
    gorunumler:[{ad:'Arkadan',resim:'img/anatomi/03c-konus.webp',en:1024,boy:1536,noktalar:[
      nokta(510,420,'Konus medullaris','Omuriliğin incelen alt ucudur ve erişkinde ortalama L1–L2 diski hizasındadır. [[K5 s. 137]]'),
      nokta(510,862,'Filum terminale','Konusun ucundan aşağıya devam eden parlak iplik esas olarak piadan oluşur. [[K5 s. 137]]'),
      nokta(736,860,'Kauda ekuina','Lomber ve sakral sinir kökleri kendi intervertebral foramenlerine doğru iner. [[K5 s. 137]]')
    ]}]
  });
  VIZ.an03c_ventrikuller = el => SEKIL.cizim(el, {
    baslik:'BOS boşluklarının yandan görünümü', giris:'Lateral ventrikülden başlayarak üçüncü ventrikülü, akueduktu ve dördüncü ventrikülü izleyin. [[K5 s. 136]]',
    gorunumler:[{ad:'Sol yandan oblik',resim:'img/anatomi/03c-ventrikuller.webp',en:1024,boy:683,noktalar:[
      nokta(402,62,'Lateral ventrikül','Lateral ventrikülün koroid pleksusu BOS üretimine katılır. [[K5 s. 136]]'),
      nokta(350,276,'Üçüncü ventrikül','Lateral ventriküllerden gelen sıvı Monro foramenlerinden bu boşluğa geçer. [[K5 s. 136]]'),
      nokta(570,402,'Akuedukt','Üçüncü ventrikül ile dördüncü ventrikülü bağlayan kanaldır. [[K5 s. 136]]'),
      nokta(601,524,'Dördüncü ventrikül','BOS buradan ortada Magendie ve yanlarda Luschka açıklıklarıyla subaraknoid aralığa çıkar. [[K5 s. 136]]')
    ]}]
  });

  const meninks = { ad:'Arkadan açılmış kanal', resim:'img/anatomi/03c-meninks.webp', en:1024, boy:1229 };
  VIZ.an03c_katman = el => SEKIL.cizim(el, {
    baslik:'Vertebral kanalın arka duvarından omuriliğe',
    giris:'Arkadan açılan kanalda sarı bağdan başlayıp öne, omurilik yüzeyine doğru ilerleyin. [[K5 s. 130–132]]',
    gorunumler:[{...meninks, noktalar:[
      nokta(513,103,'Sarı bağ','Laminalarla birlikte epidural aralığın arka sınırını oluşturur. [[K5 s. 132]]'),
      nokta(516,206,'Epidural aralık','Dural keseyi dışarıdan destekleyen yağ bu aralıkta bulunur. [[K5 s. 131]]'),
      nokta(714,455,'Dura','Yana kaldırılmış fibröz kılıf, kraniyal duranın meningeal katının devamıdır. [[K5 s. 130–131]]'),
      nokta(456,437,'Araknoid','İnce zar duranın iç yüzünü döşer. [[K5 s. 131]] Birbirine bakan yüzleri yalnızca ince bir seröz sıvı tabakası ayırır. [[K5 s. 132]]'),
      nokta(540,533,'Subaraknoid aralık','Araknoid ile pia arasında BOS bulunur. [[K5 s. 131–132]]'),
      nokta(472,818,'Pia','Damar taşıyan pia omurilik yüzeyine tutunur ve oluklarına girer. [[K5 s. 131]]')
    ]}]
  });
  VIZ.an03c_epidural = el => SEKIL.cizim(el, {
    baslik:'Epidural ve intratekal hedefler',
    giris:'Arkadan öne doğru sıra sarı bağ, epidural aralık, dura, araknoid, subaraknoid aralık ve piadır. [[K5 s. 130–132]] Numaralar iki tekniğin doku hedeflerini gösterir. [[K5 s. 132–135]]',
    gorunumler:[{...meninks, noktalar:[
      nokta(513,103,'Sarı bağda direnç','Tuohy iğnesi sarı bağda ilerlerken enjektördeki serum fizyolojiğe sürekli basınç uygulanır. [[K5 s. 135]]'),
      nokta(516,206,'Epidural aralıkta direnç kaybı','İğne ağzı bağdan çıktığında direnç aniden azalır. [[K5 s. 135]] İnce epidural kateter dura dışında ilerletilir. [[K5 s. 135]]'),
      nokta(540,533,'Kombine teknikte intratekal hedef','İnce spinal iğne Tuohy içinden geçer. [[K5 s. 135]] İntratekal ilaç subaraknoid aralıktaki BOS’a ulaşır. [[K5 s. 132–135]]')
    ]}]
  });

  VIZ.an03c_akis = el => SEKIL.sahne(el, {
    baslik:'Araknoid villusta basınç farkı ve BOS emilimi',
    vb:[640,330], vbDar:[360,390], hareket:true,
    secenek:{id:'basinc', ad:'BOS ve venöz sinüs basınçları', liste:[
      {d:'yuksek',ad:'BOS basıncı daha yüksek'}, {d:'esit',ad:'Basınçlar eşit'}
    ]},
    metin:p => p.basinc === 'yuksek'
      ? 'BOS basıncı venöz basıncı aştığında sıvı, villustan venöz sinüse geçer. Kraniyal villuslar BOS’un yaklaşık beşte dördünü geri emer. [[K5 s. 136]]'
      : 'Basınçlar eşitlendiğinde villustan sinüse pasif emilimi sağlayan basınç farkı ortadan kalkar. [[K5 s. 136]]',
    ciz:(S,t,p) => {
      const x = S.dar ? 25 : 12;
      const etiketler = ['Venöz sinüs','Araknoid villus','Subaraknoid aralık'];
      const hedefler = [ [271,77], [197,147], [57,289] ];
      const yol = [ [83,291], [121,274], [145,244], [149,213], [151,180],
        [166,145], [187,116], [215,94], [229,75], [246,62] ];
      const akim = p.basinc === 'yuksek';
      let svg = `<g transform="translate(${x} 6)"><image href="img/anatomi/03c-bos-akisi.webp" width="310" height="314"/>`;
      if (akim) {
        svg += S.ok(yol,{renk:'basic',w:2.6}) + S.akis(yol,t,{renk:'basic',n:5,r:4.6,hiz:0.14});
      }
      hedefler.forEach(([cx,cy],i) => {
        if (!S.dar) {
          svg += S.cizgi([ [cx,cy], [297,cy], [322,cy] ],{renk:'muted',w:1.4});
          svg += S.t(334,cy+5,etiketler[i],{c:'b'});
        }
        svg += S.rozet(cx,cy,String(i+1),{w:24,dolgu:'paper',renk:'ink'});
      });
      svg += '</g>';
      if (S.dar) {
        svg += S.t(10,343,'1  Venöz sinüs',{c:'k b'}) + S.t(162,343,'2  Araknoid villus',{c:'k b'})
          + S.t(10,373,'3  Subaraknoid aralık',{c:'k b'});
      }
      return svg;
    }
  });

  VIZ.an03c_duzey = el => SEKIL.cizim(el, {
    baslik:'Konus ucunun vertebra gövdelerine göre düzeyi',
    giris:'Solda erişkin, sağda yenidoğan görülüyor. Her iki görünümde gövdeleri yukarıdan aşağıya L1, L2, L3 olarak sayın. [[K5 s. 137–138]]',
    gorunumler:[{ad:'Sagittal karşılaştırma', resim:'img/anatomi/03c-duzey.webp', en:1024, boy:683, noktalar:[
      nokta(329,234,'Erişkinde konus ucu','Ortalama sonlanma L1–L2 diskidir. [[K5 s. 137–138]] Bireysel düzey T12 ile L3 arasında değişebilir. [[K5 s. 137–138]]'),
      nokta(735,552,'Yenidoğanda konus ucu','Konus üçüncü lomber vertebra gövdesinin alt kenarına ulaşır. [[K5 s. 137–138]]')
    ]}]
  });

  const damarLevhasi = { resim:'img/anatomi/03c-damar.webp', en:1024, boy:512 };
  const enineKesit = { ...damarLevhasi, ad:'Enine kesit', kirp:[0,0,625,512] };
  VIZ.an03c_kesit = el => SEKIL.cizim(el, {
    baslik:'Omuriliğin temel kesit planı',
    giris:'Arka yüz üstte, ön yüz alttadır. Ön median fissürden merkeze doğru bakın. [[K5 s. 139–140]]',
    gorunumler:[{...enineKesit, noktalar:[
      nokta(441,154,'Arka boynuz','İnce arka boynuzun tepesinde substantia gelatinosa yer alır. [[K5 s. 140]]'),
      nokta(441,299,'Ön boynuz','Geniş ön boynuzun büyük hücreleri motor nöronlardır. [[K5 s. 140]]'),
      nokta(323,243,'Santral kanal','Gri cevherin merkezindeki dar kanal BOS içerir. [[K5 s. 140]]'),
      nokta(134,235,'Beyaz cevher','Gri cevheri çevreler ve büyük ölçüde uzunlamasına uzanan miyelinli liflerden oluşur. [[K5 s. 140]]')
    ]}]
  });

  VIZ.an03c_yollar = el => SEKIL.cizim(el, {
    baslik:'Omurilikte inen ve çıkan yollar',
    giris:'Noktalar beyaz cevherdeki yol bölgelerini gösterir. Her yolun omuriliğe giriş veya çıkış tarafını çapraz yaptığı düzeyle ilişkilendirin. [[K5 s. 140–141]]',
    gorunumler:[{...enineKesit, noktalar:[
      nokta(495,159,'Lateral piramidal yol','Motor korteksten gelen lifler medullada piramidal çaprazı yapar, karşı omurilik yarısında iner ve ön boynuzun motor hücreleriyle sinaps kurar. [[K5 s. 140]]'),
      nokta(357,107,'Arka kolon','Arka kökten giren liflerin çoğu çaprazlaşmadan aynı tarafta medullaya yükselir ve oradaki çekirdeklerde sinaps yapar. [[K5 s. 141]] Sinapstan sonra karşıya geçen lifler talamusa ulaşır. [[K5 s. 141]]'),
      nokta(530,250,'Lateral spinotalamik yol','Arka kökten giren aferentler bir veya iki segment yükselerek arka boynuzda sinaps yapar. [[K5 s. 141]] Ardından lifler omurilikte çaprazlaşır ve karşı taraftan talamusa yükselir. [[K5 s. 141]]')
    ]}]
  });

  VIZ.an03c_damar = el => SEKIL.cizim(el, {
    baslik:'Omuriliğin arteriyel beslenmesi',
    giris:'Kesitte ön ve arka spinal arterleri, önden görünümde büyük radiküler arterin ön spinal artere katıldığı yeri bulun. [[K5 s. 142–145]]',
    gorunumler:[
      {...enineKesit, noktalar:[
        nokta(322,458,'Ön spinal arter','Foramen magnumda iki vertebral arterden gelen birer dal birleşir. [[K5 s. 142]] Oluşan arter ön median fissür boyunca iner ve arka gri kolonların önünde kalan omuriliği besler. [[K5 s. 142]]'),
        nokta(192,83,'Arka spinal arterler','Her yanda arka alt serebellar arterden çıkan bir veya iki damar arka gri ve beyaz kolonları besler. [[K5 s. 143]]')
      ]},
      {...damarLevhasi, ad:'Önden görünüm', kirp:[630,0,394,512], noktalar:[
        nokta(906,182,'Adamkiewicz arteri','Bu büyük ön radiküler arter çoğunlukla soldan gelir. [[K5 s. 144]] Ön ve arka spinal arterleri destekler ve omuriliğin alt üçte ikisinin kanlanmasının büyük bölümünü sağlayabilir. [[K5 s. 144–145]]')
      ]}
    ]
  });
  const lezyonLevhasi = {resim:'img/anatomi/03c-lezyon.webp',en:1024,boy:683};
  const solBacak = [709,412], sagBacak = [871,412];
  VIZ.an03c_lezyon = el => SEKIL.cizim(el, {
    baslik:'Sol omurilik hemiseksiyonu ve lezyon altındaki kayıp',
    giris:'Pembe alan sol hemiseksiyonu gösterir. İlk nokta kesilen yolu, ikinci nokta arkadan bakılan ekstremitede işlev kaybının tarafını gösterir. [[K5 s. 140–141]] [[K5 s. 146]]',
    gorunumler:[
      {...lezyonLevhasi, ad:'Hareket', noktalar:[
        nokta(121,222,'Sol lateral piramidal yol','Motor lifler medullada çapraz yaptıktan sonra omurilikte iner. [[K5 s. 140]]'),
        nokta(...solBacak,'Solda paralizi','Sol piramidal yolun kesilmesi lezyonun altında sol ekstremitede paraliziye yol açar. [[K5 s. 146]]')
      ]},
      {...lezyonLevhasi, ad:'Pozisyon', noktalar:[
        nokta(271,181,'Sol arka kolon','Pozisyon bilgisini taşıyan lifler omurilikte aynı tarafta yükselir. [[K5 s. 141]]'),
        nokta(...solBacak,'Solda pozisyon duyusu kaybı','Paralize ekstremitede pozisyon ve hareket duyusuyla dokunsal ayırt etme kaybolur. [[K5 s. 146]]')
      ]},
      {...lezyonLevhasi, ad:'Ağrı ve sıcaklık', noktalar:[
        nokta(70,394,'Sol lateral spinotalamik yol','Sağdan gelen ağrı ve sıcaklık lifleri omurilikte çapraz yaparak sol tarafta yükselir. [[K5 s. 141]]'),
        nokta(...sagBacak,'Sağda ağrı ve sıcaklık kaybı','Ağrı ve sıcaklık duyusu lezyonun karşı tarafındaki, motor işlevi korunmuş ekstremitede kaybolur. [[K5 s. 146]]')
      ]}
    ]
  });
})();
