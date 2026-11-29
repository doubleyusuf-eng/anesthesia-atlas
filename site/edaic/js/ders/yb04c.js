(function () {
  'use strict';
  const VIZ = window.VIZ;
  const boyut = { vb: [480, 206], vbDar: [330, 206] };

  // Her seçim bir bulgudan iki klinik çıkarıma giden ayrı bir yol açar.
  function yol(S, baslangic, yorum, karar) {
    const gen = Math.min(348, S.w - 20);
    const sol = (S.w - gen) / 2;
    const x = S.w / 2;
    const kutu = (y, yazi, renk) => S.kutu(sol, y, gen, 48, {
      yazi, renk, dolgu: renk + '-soft'
    });
    const bag = y => S.ok([ [x, y], [x, y + 15] ], { renk: 'muted' });
    return kutu(6, baslangic, 'basic') + bag(55) + kutu(73, yorum, 'clin') +
      bag(122) + kutu(140, karar, 'accent');
  }

  function secimli(el, baslik, soru, dallar) {
    const dal = p => dallar.find(d => d.ad === p.secim);
    return SEKIL.sahne(el, {
      ...boyut, baslik,
      secenek: { id: 'secim', ad: soru, liste: dallar.map(d => ({ d: d.ad, ad: d.ad })) },
      ciz: (S, t, p) => yol(S, ...dal(p).yol),
      metin: p => dal(p).metin
    });
  }

  VIZ.yb04c_yatak = el => SEKIL.cizim(el, {
    baslik: 'Ventilatörle ilişkili pnömoniden korunma',
    giris: 'Yatak başının yükseltilmesi reflüyü azaltır. [[K7 s. 2488]]',
    gorunumler: [{ ad: 'Yandan', resim: 'img/yogun/04c-yatak.webp', en: 1024, boy: 525,
      noktalar: [
        { x: 187, y: 225, ad: 'Yükseltilen sırt bölümü', metin: 'Yatağın baş bölümünü yataya göre en az 30° yükseltmek ventilatörle ilişkili pnömoni olasılığını azaltır. [[K7 s. 2488]]' },
        { x: 239, y: 174, ad: 'Yükseltilmiş üst gövde', metin: 'Bu pozisyonda koruyucu mekanizma gastroözofageal reflünün azalmasıdır. [[K7 s. 2488]]' }
      ]
    }]
  });

  VIZ.yb04c_etken = el => secimli(el, 'Pnömonide etkeni hangi bilgi değiştirir?', 'Klinik bağlam', [
    { ad: 'Toplum', yol: ['Toplumda gelişen pnömoni', 'Bağışıklığı sağlam konak', ['Pnömokok, H. influenzae', 've diğer toplum etkenleri']], metin: 'Bu grupta tipik ve atipik bakterilerin yanı sıra influenza virüsü de düşünülür. [[K7 s. 2485]]' },
    { ad: 'Sağlık bakımı', yol: ['Sağlık bakımıyla ilişki', 'Dirençli etken olasılığı', ['MRSA, P. aeruginosa', 've diğer hastane etkenleri']], metin: 'Klebsiella, Acinetobacter, Stenotrophomonas ve Legionella da sağlık bakımıyla ilişkili pnömoni listesinde yer alır. [[K7 s. 2485]]' },
    { ad: 'Nötropeni', yol: ['Nötropenik konak', 'Olağan etkenlere ek olarak', 'Aspergillus ve Candida'], metin: 'Nötropeni, olağan pnömoni etkenlerini dışlamadan mantarları ayırıcı tanıya ekler. [[K7 s. 2485]]' }
  ]);

  VIZ.yb04c_dolasim = el => SEKIL.sahne(el, {
    ...boyut, baslik: 'Aynı şokta iki dolaşım görünümü',
    secenek: { id: 'tip', ad: 'Hemodinamik görünüm', liste: [
      { ad: 'Hiperdinamik', d: 'hiper' }, { ad: 'Hipodinamik', d: 'hipo' }
    ] },
    ciz(S, t, p) {
      const hiper = p.tip === 'hiper';
      const satirlar = [
        ['Kalp debisi', hiper ? 'Normal / yüksek' : 'Düşük'],
        ['Sistemik direnç', hiper ? 'Belirgin düşük' : 'Normal / düşük'],
        ['Karışık venöz O₂', hiper ? 'Genellikle yüksek' : 'Düşük']
      ];
      return satirlar.map(([ad, deger], i) => {
        const y = 12 + i * 61;
        return S.t(8, y + 28, ad, { c: 'b' }) +
          S.kutu(S.w * 0.49, y, S.w * 0.50, 45, { yazi: deger, renk: 'clin', dolgu: 'clin-soft' });
      }).join('');
    },
    metin: p => p.tip === 'hiper'
      ? 'Hipoksemi yoksa karışık venöz satürasyonun yüksekliği debide artışı ve hücresel oksijen kullanımındaki kusuru yansıtabilir. [[K7 s. 2490]]'
      : 'Ağır hipovolemi veya altta yatan kalp hastalığında düşük debi görülebilir, pulmoner hipertansiyon sağ ventrikülü zorlayabilir. [[K7 s. 2490]]'
  });

  VIZ.yb04c_bulgu = el => secimli(el, 'Laboratuvardan mekanizmaya', 'Bulguyu seçin', [
    { ad: 'Laktat', yol: ['Laktat yüksek', 'Doku perfüzyonu yetersiz', ['Üretim artar, böbrek ve', 'karaciğerin laktat alımı azalır']], metin: 'Laktik asidoz ilerlerken eşlik eden solunumsal alkaloz pH değişimini kısmen dengeleyebilir. [[K7 s. 2491]]' },
    { ad: 'Trombosit', yol: ['Trombosit sayısı düşük', 'Sepsisin erken bulgusu olabilir', ['DİK bulguları sık,', 'klinik kanama seyrek']], metin: 'Trombositopeni sepsiste sık görülür, laboratuvarda yaygın damar içi pıhtılaşma bulgularına karşın kanama seyrektir. [[K7 s. 2491]]' },
    { ad: 'Oligüri', yol: ['Hipovolemi ve hipotansiyon', 'İdrar çıkışı azalır', 'Akut böbrek hasarı gelişebilir'], metin: 'Oligüri sıklıkla akut böbrek hasarına ilerler ve böbrek yetmezliği sepsiste önde gelen ölüm nedenlerindendir. [[K7 s. 2491]]' }
  ]);

  VIZ.yb04c_destek = el => secimli(el, 'Dirençli hipotansiyonda sonraki karar', 'Hangi tedaviye rağmen sürüyor?', [
    { ad: 'Sıvı', yol: ['İntravenöz sıvı sonrası', ['OAB <65 mmHg veya', 'laktat yüksekliği sürüyor'], 'Norepinefrin'], metin: 'Yeterli hacim sağlandığı halde hipotansiyon veya laktat yüksekliği sürerse K7 ilk vazopresör olarak norepinefrini tercih eder. [[K7 s. 2493]]' },
    { ad: 'Norepinefrin', yol: ['Yeterli dolaşan hacim', 'Norepinefrine yetersiz yanıt', 'Pozitif inotrop: epinefrin'], metin: 'Yeterli sıvı resüsitasyonuna rağmen norepinefrinle yanıt alınamazsa epinefrin gibi pozitif inotrop eklenir. [[K7 s. 2493]]' },
    { ad: 'İki ilaç', yol: ['Norepinefrin ve epinefrin', 'Hipotansiyon hâlâ sürüyor', 'Vazopressin düşünülebilir'], metin: 'Her iki ilaca dirençli hipotansiyonda vazopressin kan basıncını yükseltmek için kullanılabilir. [[K7 s. 2493]]' }
  ]);

  VIZ.yb04c_kanama = el => secimli(el, 'Görülen kan odağı nasıl daraltır?', 'Başvuru bulgusu', [
    { ad: 'Hematemez', yol: ['Kanlı kusma', 'Treitz bağının proksimali', 'Üst endoskopi'], metin: 'Hematemez üst kaynağa işaret eder, olanak varsa endoskopiyle neden araştırılır. [[K7 s. 2493–2494]]' },
    { ad: 'Melena', yol: ['Melena', 'Çoğu kez çekum proksimali', 'Üst kaynak olasılığını araştır'], metin: 'Melena çoğu kez çekumdan önceki bir odaktan gelir, tek başına kanamanın tam yerini vermez. [[K7 s. 2493]]' },
    { ad: 'Hematokezya', yol: ['Rektumdan parlak kırmızı kan', 'Daha sık alt kaynak', ['Hipotansiyon varsa hızlı', 'üst kanamayı da düşün']], metin: 'Çok hızlı üst gastrointestinal kanama hematokezya yapabilir ve bu durumda hipotansiyon olasıdır. [[K7 s. 2493]]' },
    { ad: 'Bordo dışkı', yol: ['Bordo renk', 'Distal ince bağırsak – sağ kolon', 'Alt kaynağı araştır'], metin: 'Bordo dışkı genellikle distal ince bağırsak ile sağ kolon arasından kaynaklanır. [[K7 s. 2493]]' }
  ]);

  VIZ.yb04c_bakim = el => SEKIL.adim(el, {
    ...boyut, baslik: 'Yaşam sonu görüşmesinde kararın kurulması', oto: false,
    adimlar: [
      { ad: 'Amaç', metin: 'Ameliyatın hedeflediği işlev ve yaşam kalitesi ile komplikasyonlardan sonra beklenebilecek sonucu aileyle konuşun. [[K7 s. 2496]]', ciz: S => yol(S, 'Başlangıçta beklenen yarar', 'Bugün ulaşılabilecek sonuç', 'Hastanın isteklerini dinle') },
      { ad: 'Görüşme', metin: 'Tek sözcü tutarlılığı kolaylaştırır ve bilginin zaman içinde paylaşılması yakınlara düşünme fırsatı verir. [[K7 s. 2496]]', ciz: S => yol(S, 'Ekipte tutarlı bilgi', 'Açık ve zamanında görüşmeler', 'Yakınlara zaman tanı') },
      { ad: 'Karar', metin: 'Tıbbi desteği başlatmamak veya sonlandırmak hastanın özerkliğine saygı bakımından aynı etik temele dayanır. [[K7 s. 2497]]', ciz: S => yol(S, 'Hastanın değerleri', 'Yararları ve yükleri tart', 'Yaşam desteğinin sınırları') }
    ]
  });

  VIZ.yb04c_vaka = el => secimli(el, 'Karma ilaç alımında hangi karar değişir?', 'Klinik ipucu', [
    { ad: 'Solunum 7/dk', yol: ['Hidrokodon ve diazepam', 'Hipoventilasyon', 'Önce entübasyon ve ventilasyon'], metin: 'K7 olgusunda iki ilacın solunum etkisi birlikte düşünüldüğünden hava yolu naloksondan önce güvenceye alınır. [[K7 s. 2497–2498]]' },
    { ad: 'Fluoksetin', yol: ['Benzodiazepin + antidepresan', ['Antikonvülzan etkinin', 'kalkması nöbet başlatabilir'], 'Flumazenilden kaçın'], metin: 'Flumazenil nöbeti açığa çıkarabilir, bilinç ve solunum düzelene dek ventilasyon sürdürülebilir. [[K7 s. 2498–2499]]' },
    { ad: 'Parasetamol', yol: ['Alınan miktar belirsiz', 'Toksik alım olasılığı', ['NAC için plazma düzeyini', 'bekleme']], metin: 'Toksik doz olasıysa NAC başlanır ve sonraki dozlar ölçülen plazma parasetamol düzeyine göre belirlenir. [[K7 s. 2499]]' }
  ]);
})();
