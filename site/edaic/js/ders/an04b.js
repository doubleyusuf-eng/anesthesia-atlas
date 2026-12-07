(() => {
  'use strict';
  const VIZ = window.VIZ;
  const nokta = (x, y, ad, metin) => ({ x, y, ad, metin });

  function gorunum(ad, dosya, boy, noktalar, kirp) {
    return { ad, resim: 'img/anatomi/04b-' + dosya + '.webp', en: 1024, boy, noktalar, kirp };
  }

  VIZ.an04b_kok = el => SEKIL.cizim(el, {
    baslik: 'Köklerden trunkuslara',
    giris: 'Kökleri omurgadan dışa doğru izleyin. C7 tek başına orta trunkus olarak devam eder. [[K5 s. 165–166]]',
    gorunumler: [
      gorunum('İki birleşme', 'kok-trunkus', 683, [
        nokta(710, 104, 'C5 kökü', 'En üstteki kök C6 ile birleşir. [[K5 s. 166]]'),
        nokta(720, 189, 'C6 kökü', 'C6, C5 ile birleşerek üst trunkusu oluşturur. [[K5 s. 166]]'),
        nokta(698, 377, 'C7 kökü', 'Başka kök almadan orta trunkusa uzanır. [[K5 s. 166]]'),
        nokta(704, 483, 'C8 kökü', 'C8, T1 katkısıyla birleşir. [[K5 s. 166]]'),
        nokta(706, 582, 'T1 katkısı', 'T1 ön dalının büyük bölümü alt trunkusa katılır. [[K5 s. 165–166]]'),
        nokta(246, 285, 'Üst trunkus', 'C5 ve C6 liflerini taşır. [[K5 s. 166]]'),
        nokta(246, 365, 'Orta trunkus', 'Tek kaynağı C7’dir. [[K5 s. 166]]'),
        nokta(246, 437, 'Alt trunkus', 'C8 ve T1 kökleri birleşerek alt trunkusu oluşturur. [[K5 s. 166]]')
      ]),
      gorunum('Boyun kökü', 'kok', 936, [
        nokta(580, 178, 'C5 kökü', 'C5, transvers foramenin arkasından geçerek tüberküller arasındaki oluğa girer. [[K5 s. 165]]'),
        nokta(574, 269, 'C6 kökü', 'C6, üst trunkusa katılan ikinci köktür. [[K5 s. 166]]'),
        nokta(469, 340, 'Üst trunkus', 'C5 ve C6 burada birleşir. Omuz eklemine giden supraskapular sinir bu trunkustan ayrılır. [[K5 s. 166]] [[K5 s. 171]]'),
        nokta(557, 402, 'C7 kökü', 'C7 orta trunkus olarak yoluna devam eder. [[K5 s. 166]]'),
        nokta(537, 525, 'C8 kökü', 'C8, T1 ile birleşerek alt trunkusu oluşturur. [[K5 s. 166]]'),
        nokta(515, 625, 'T1 katkısı', 'T1 ön dalının büyük bölümü alt trunkusa katılır. [[K5 s. 165–166]]')
      ])
    ]
  });

  VIZ.an04b_oluk = el => SEKIL.cizim(el, {
    baslik: 'C6 düzeyinde interskalen aralık',
    giris: 'Ön taraf üstte, omur solda. Kasların birbirine bakan yüzleri arasındaki sinir kesitlerini bulun. [[K5 s. 166–167]] [[K5 s. 171–172]]',
    gorunumler: [
      gorunum('Enine kesit', 'oluk', 683, [
        nokta(348, 159, 'Ön skalen kas', 'Ön fasyal yaprak bu kasın arka yüzünü örter. [[K5 s. 166]]'),
        nokta(685, 483, 'Orta skalen kas', 'Arka fasyal yaprak bu kasın ön yüzünü örter. [[K5 s. 166]]'),
        nokta(557, 297, 'Aralıktaki sinirler', 'Kökler ve proksimal trunkuslar skalen kaslar arasındaki yağlı bağ dokusunda seyreder. [[K5 s. 166]] [[K5 s. 172]]'),
        nokta(363, 333, 'Ön fasyal yaprak', 'Ön tüberkülden başlar ve aralığı önden sınırlar. [[K5 s. 166]]'),
        nokta(672, 280, 'Arka fasyal yaprak', 'Arka tüberkülden başlar. İki yaprak lateralde pleksus kılıfıyla devam eder. [[K5 s. 166]]'),
        nokta(201, 384, 'Transvers foramen', 'Vertebral damarlar bu açıklıktan geçer. [[K5 s. 165]]')
      ])
    ]
  });

  VIZ.an04b_kosta = el => SEKIL.cizim(el, {
    baslik: 'Boyun kökünden birinci kostaya',
    giris: 'Üst ve orta trunkuslar arterin üstünden, alt trunkus arkasından geçer. [[K5 s. 169]]',
    gorunumler: [
      gorunum('Boyundan omuza', 'kosta-bolge', 683, [
        nokta(485, 341, 'Pleksus trunkusları', 'Skalen aralıktan çıkan üç trunkus aşağı ve laterale ilerleyerek birinci kostayı çaprazlar. [[K5 s. 168–169]]'),
        nokta(691, 309, 'Ön skalen kas', 'Kasın tutunma yeri, boyundaki interskalen oluk ile birinci kosta arasındaki bağlantıyı gösterir. [[K5 s. 173]]'),
        nokta(582, 354, 'Subklavyen arter', 'Üst ve orta trunkuslar birinci kostada arterin üstünde kalır. [[K5 s. 169]]'),
        nokta(725, 403, 'Subklavyen ven', 'Boyun kökünde subklavyen damarlar pleksusa komşudur. [[K5 s. 167]]'),
        nokta(613, 460, 'Birinci kosta', 'Trunkuslar kostanın lateral kenarında ön ve arka bölümlerine ayrılır. [[K5 s. 168–169]]'),
        nokta(622, 563, 'Plevra', 'Her periklaviküler yaklaşımda plevra ponksiyonu ve pnömotoraks riski vardır. [[K5 s. 173]]')
      ]),
      gorunum('Kosta komşulukları', 'kosta', 683, [
        nokta(350, 189, 'Üst ve orta trunkuslar', 'Birinci kostayı geçerken arterin üstünde kalırlar. [[K5 s. 169]]'),
        nokta(465, 216, 'Subklavyen arter', 'Birinci kosta üzerinden pleksusla birlikte geçer. [[K5 s. 169]]'),
        nokta(412, 272, 'Alt trunkus', 'Arterin arkasında kostaya temas eder ve burada bir oluk bırakabilir. [[K5 s. 169]]'),
        nokta(649, 155, 'Ön skalen kas', 'Kasın birinci kostaya tutunduğu yer, interskalen oluğun aşağıya doğru izlenmesiyle bulunur. [[K5 s. 173]]'),
        nokta(827, 330, 'Subklavyen ven', 'Perivasküler yaklaşımda damarlar pleksusa yakın komşudur. [[K5 s. 167]] [[K5 s. 173]]'),
        nokta(550, 506, 'Birinci kosta', 'K5’te perivasküler yaklaşımın kemik dayanağı olarak tarif edilir. [[K5 s. 173]]'),
        nokta(409, 371, 'Plevra', 'Plevra ponksiyonu periklaviküler yaklaşımlarda pnömotoraksa yol açabilir. [[K5 s. 173]]')
      ])
    ]
  });

  VIZ.an04b_kord = el => SEKIL.cizim(el, {
    baslik: 'Aksiller arter çevresindeki kordlar ve median sinirin oluşumu',
    giris: 'Kordları pektoralis minör arkasındaki arterle ilişkilerine göre adlandırın. Diseksiyonda median sinirin iki başını izleyin. [[K5 s. 168–170]]',
    gorunumler: [
      gorunum('Kordların kesiti', 'kord-kesit', 683, [
        nokta(469, 320, 'Aksiller arter', 'Pektoralis minör arkasında üç kordun konumunu tarif etmek için arter esas alınır. [[K5 s. 169]]'),
        nokta(297, 349, 'Lateral kord', 'Üst ve orta trunkusların ön bölümleri arterin lateralindeki bu kordda birleşir. [[K5 s. 168–169]]'),
        nokta(466, 500, 'Posterior kord', 'Üç trunkusun arka bölümlerini taşıyan kord arterin arkasındadır. [[K5 s. 168–169]]'),
        nokta(646, 362, 'Medial kord', 'Alt trunkusun ön bölümü bu düzeyde arterin medialinde seyreder. [[K5 s. 168–169]]'),
        nokta(551, 163, 'Pektoralis minör', 'Kesitte önde görülen kasın arkasında kordlar adlarını veren konumlarını alır. [[K5 s. 169]]')
      ]),
      gorunum('Median sinirin başları', 'kord', 683, [
        nokta(622, 301, 'Pektoralis minör', 'Kasın lateral kenarında lateral ve medial kord median sinire birer baş verir. [[K5 s. 168]]'),
        nokta(441, 341, 'Aksiller arter', 'Lateral ve medial kord median sinire birer baş verir. [[K5 s. 168]]'),
        nokta(389, 342, 'Lateral baş', 'Lateral korddan gelen baş C6–C7 liflerini taşır. [[K5 s. 169]]'),
        nokta(512, 397, 'Medial baş', 'Medial korddan gelen baş C8 ve T1 liflerini taşır. [[K5 s. 170]]'),
        nokta(436, 562, 'Median sinir', 'İki baş tek sinirde birleşir. [[K5 s. 168]]')
      ], [120, 75, 620, 603])
    ]
  });

  VIZ.an04b_aksilla = el => SEKIL.cizim(el, {
    baslik: 'Aksiller bölgenin yüzey ve diseksiyon görünümleri',
    giris: 'Kol gövdeyle dik açı yaparken aksillayı bulun. Diseksiyonda arterle seyreden sinirleri ve proksimalde ayrılan dalı izleyin. [[K5 s. 173–174]]',
    gorunumler: [
      gorunum('Kol pozisyonu', 'aksilla-pozisyon', 512, [
        nokta(250, 167, 'Abdüksiyondaki kol', 'K5’in aksiller yaklaşım tarifinde kol gövdeye 90° açı yapar. [[K5 s. 174]]'),
        nokta(489, 166, 'Üst aksillada arter', 'Aksiller arter nabzı aksillanın üst bölümünde aranır. [[K5 s. 174]]')
      ]),
      gorunum('Sinirlerin seyri', 'aksilla', 683, [
        nokta(618, 324, 'Aksiller arter', 'Üst aksillada terminal sinirlerle birlikte humerus boyunca ilerler. [[K5 s. 173]]'),
        nokta(472, 368, 'Aksiller ven', 'Ven de bu düzeyde sinirlerle birlikte seyreder. [[K5 s. 173]]'),
        nokta(386, 411, 'Median, ulnar ve radial sinirler', 'Aksiller yaklaşımın hedeflediği üç terminal sinir bu demette yer alır. [[K5 s. 173]]'),
        nokta(329, 290, 'Müskülokütanöz sinir', 'Genellikle bu noktanın üstünde pleksustan ayrılır, bu yüzden sıklıkla ayrı bloke edilir. [[K5 s. 174]]')
      ], [130, 143, 755, 433])
    ]
  });
})();
