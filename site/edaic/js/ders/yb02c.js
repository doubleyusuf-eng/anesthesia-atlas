(function () {
  'use strict';
  const VIZ = window.VIZ;
  const format = n => String(n).replace('.', ',');

  // Her dal dikey okunur. Metin ve bağlantılar aynı koordinat sisteminde kalır.
  function zincir(S, satirlar) {
    const x = S.w / 2, w = Math.min(318, S.w - 16);
    return satirlar.map((ad, i) => {
      const y = 6 + i * 74;
      const ok = i ? S.ok([ [x, y - 22], [x, y - 2] ], { renk: 'muted' }) : '';
      return ok + S.kutu(x - w / 2, y, w, 50, {
        yazi: ad, renk: i === 2 ? 'accent' : 'line', dolgu: i === 2 ? 'accent-soft' : 'paper',
      });
    }).join('');
  }
  function secimli(el, baslik, dallar) {
    return SEKIL.sahne(el, {
      baslik, vb: [480, 210], vbDar: [340, 210],
      secenek: { id: 'dal', ad: baslik, liste: dallar.map((d, i) => ({ d: String(i), ad: d.ad })) },
      ciz: (S, t, p) => zincir(S, dallar[p.dal].sira),
      metin: p => dallar[p.dal].metin,
    });
  }
  VIZ.yb02c_etki = el => secimli(el, 'Alkaleminin hedefleri', [
    { ad: 'Oksijen', sira: ['Hemoglobinin O₂ afinitesi ↑', 'Ayrışma eğrisi sola kayar', 'Dokuya O₂ bırakılması güçleşir'], metin: 'Oksijeni daha sıkı bağlayan hemoglobin dokuda daha zor oksijen bırakır. [[K7 s. 2233]]' },
    { ad: 'Potasyum', sira: ['H⁺ hücre dışına çıkar', 'K⁺ hücre içine girer', 'Hipokalemi gelişebilir'], metin: 'H⁺ ile K⁺ hücre zarını karşı yönlerde geçer. [[K7 s. 2233]]' },
    { ad: 'Kalsiyum', sira: ['Proteinde bağlanma yerleri ↑', 'Serbest Ca²⁺ azalabilir', 'Nöromüsküler uyarılabilirlik ↑'], metin: 'İyonize kalsiyumdaki düşüş dolaşımı da baskılayabilir. [[K7 s. 2233]]' },
    { ad: 'Beyin', sira: ['Solunumsal alkaloz', 'Serebral kan akımı ↓', 'Özellikle hipotansiyonda iskemi riski'], metin: 'Kan akımındaki belirgin düşüş, özellikle hipotansiyon eşlik ediyorsa serebral iskemiye yol açabilir. [[K7 s. 2238]]' },
  ]);
  VIZ.yb02c_klorur = el => secimli(el, 'İdrar klorürü ve klinik bağlam', [
    { ad: 'Hacim kaybı', sira: ['NaCl ve hücre dışı sıvı kaybı', 'İdrar Cl⁻ tipik olarak <10 mEq/L', 'İntravenöz NaCl ve KCl'], metin: 'Klorüre duyarlı tipte tedavi hacim, klorür ve potasyum kaybına yönelir. [[K7 s. 2235–2238]]' },
    { ad: 'Mineralokortikoid artışı', sira: ['Na⁺ tutulumu ve hacim genişlemesi', 'İdrar Cl⁻ tipik olarak >20 mEq/L', ['Primer mineralokortikoid artışında', 'spironolakton']], metin: 'H⁺ ve K⁺ kaybı sürerken idrar klorürü yüksek olabilir. [[K7 s. 2237]] Primer mineralokortikoid artışı aldosteron antagonizmasına yanıt verir. [[K7 s. 2238]]' },
  ]);
  VIZ.yb02c_tani = el => SEKIL.adim(el, {
    baslik: 'Kan gazında tanı sırası', vb: [480, 210], vbDar: [340, 210], oto: false,
    adimlar: [
      { ad: 'Ön tanı', metin: 'pH’ın yönünü PaCO₂ ve HCO₃⁻ değişimleriyle eşleştirerek primer bileşeni belirleyin. [[K7 s. 2238–2239]]', ciz: S => zincir(S, ['Arteriyel pH', 'PaCO₂ pH değişimini açıklıyor mu?', 'HCO₃⁻ ile metabolik bileşeni ara']) },
      { ad: 'Yön', metin: 'İki değişken zıt yönlerdeyse tek bir primer sürece verilen kompansasyon bu tabloyu açıklamaz. [[K7 s. 2239]]', ciz: S => zincir(S, ['PaCO₂ ile HCO₃⁻', 'Değişimler zıt yönde mi?', 'Evet → karma bozukluk']) },
      { ad: 'Büyüklük', metin: 'Yön uyumlu olsa bile kompansasyon beklenenden az veya fazlaysa karma bozukluk vardır. [[K7 s. 2239]]', ciz: S => zincir(S, ['PaCO₂ ve HCO₃⁻ aynı yönde', 'Yanıt beklenen büyüklükte mi?', 'Hayır → karma bozukluk']) },
      { ad: 'Hedefli test', metin: 'Metabolik bileşenin tipine göre plazmada anyon açığını hesaplayın veya idrarda klorürü ölçün. [[K7 s. 2239]]', ciz: S => {
        const x = S.w / 2, w = S.w / 2 - 10;
        return S.kutu(x - 100, 8, 200, 44, { yazi: 'Metabolik bileşen' }) +
          [ { ad: 'Asidoz', test: 'Plazma anyon açığı' }, { ad: 'Alkaloz', test: 'İdrar klorürü' } ].map((d,i) => {
            const sol = 5 + i * S.w / 2, orta = sol + w / 2;
            return S.ok([ [x,52], [orta,80] ]) + S.kutu(sol,83,w,40,{yazi:d.ad}) +
              S.ok([ [orta,123], [orta,147] ]) + S.kutu(sol,150,w,48,{yazi:d.test,dolgu:'accent-soft',renk:'accent'});
          }).join('');
      } },
    ],
  });
  VIZ.yb02c_beklenen = el => {
    const sonuc = p => 24 - (40 - p.co2) * Number(p.katsayi) / 10;
    return SEKIL.sahne(el, {
      baslik: 'PaCO₂ ve beklenen bikarbonat', vb: [480,210], vbDar: [340,210],
      secenek: { id: 'katsayi', ad: 'Solunumsal alkaloz', liste: [{ d: '2', ad: 'Akut' }, { d: '4', ad: 'Kronik' }] },
      param: [{ id: 'co2', ad: 'PaCO₂', birim: 'mmHg', min: 11, max: 40, deger: 23, adim: 1 }],
      ciz: (S,t,p) => zincir(S, [
        'PaCO₂ düşüşü: 40 − ' + p.co2 + ' mmHg',
        'HCO₃⁻ düşüşü: ' + format(40-p.co2) + ' × ' + p.katsayi + '/10',
        'Beklenen HCO₃⁻: ' + format(Number(sonuc(p).toFixed(1))) + ' mEq/L',
      ]),
      metin: p => 'PaCO₂ ' + p.co2 + ' mmHg olduğunda tablodaki ' + (p.katsayi === '2' ? 'akut' : 'kronik') +
        ' yanıtla beklenen bikarbonat ' + format(Number(sonuc(p).toFixed(1))) + ' mEq/L olur. [[K7 s. 2239]][[K7 s. 2242]]',
    });
  };
  VIZ.yb02c_ornek = el => SEKIL.cizim(el, {
    baslik: 'Havası çıkarılmış kapalı kan gazı şırıngası',
    giris: 'Örneğin hava ile temasını sınırlayan kapağı, kanı ve şırınga gövdesini seçin. [[K7 s. 2240]]',
    gorunumler: [{ ad: 'Yandan görünüm', resim: 'img/yogun/02c-kan-gazi.webp', en: 1024, boy: 683, kirp: [0,205,1024,270],
      noktalar: [
        { x: 65, y: 344, ad: 'Kapak', metin: 'Hava kabarcıkları çıkarıldıktan sonra şırınganın ucu kapatılır. [[K7 s. 2240]]' },
        { x: 340, y: 344, ad: 'Kan örneği', metin: 'Örnek mümkün olduğunca çabuk analiz edilmelidir. [[K7 s. 2240]]' },
        { x: 706, y: 299, ad: 'Şırınga gövdesi', metin: 'Örnek genellikle heparin kaplı şırıngaya alınır. [[K7 s. 2240]] Fazla heparin PaCO₂’yi seyrelmeyle orantılı düşürür. [[K7 s. 2241]]' },
      ],
    }],
  });
  VIZ.yb02c_olgu = el => {
    const evreler = [
      { ad: 'İlk örnek', hco: 7.7, laktat: 14.4, ph: '7,47', metin: 'Beklenen HCO₃⁻ yaklaşık 18 mEq/L iken bulunan değer 7,7 mEq/L’dir. [[K7 s. 2242]] Yüksek laktat ve anyon açığı metabolik asidoza işaret eder. [[K7 s. 2242]]' },
      { ad: 'Diürez sonrası', hco: 18, laktat: 13.2, ph: '7,52', metin: 'HCO₃⁻ yükselmesine rağmen laktat çok az düşmüştür. [[K7 s. 2242–2244]] Diüreze bağlı metabolik alkaloz laktik asidozu maskeliyor olabilir. [[K7 s. 2244]]' },
      { ad: '24 saat içinde', hco: 26.8, laktat: 2.7, ph: '7,51', metin: 'Salin içinde eritrosit verilmesinden sonra laktat düşer ve metabolik alkaloz belirgin kalır. [[K7 s. 2244]]' },
    ];
    return SEKIL.sahne(el, {
      baslik: 'Bikarbonat ile laktatın olgudaki seyri', vb: [480, 180], vbDar: [340,180],
      secenek: { id: 'evre', ad: 'Örnek zamanı', liste: evreler.map((e,i) => ({ d: String(i), ad: e.ad })) },
      ciz: (S,t,p) => {
        const e = evreler[p.evre], w = S.w - 32;
        const cubuk = (y, ad, deger, renk) => S.t(16,y,ad,{c:'b'}) +
          S.t(S.w-16,y,format(deger)+' mEq/L',{a:'end'}) +
          S.kutu(16,y+8,w*deger/26.8,13,{r:4,renk,dolgu:renk});
        return S.t(S.w/2,25,'Arteriyel pH  '+e.ph,{a:'middle',c:'b'}) +
          cubuk(64,'Bikarbonat',e.hco,'basic') + cubuk(124,'Laktat',e.laktat,'clin');
      }, metin: p => evreler[p.evre].metin,
    });
  };
})();
