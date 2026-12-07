(function () {
  'use strict';
  const VIZ = window.VIZ;
  VIZ.an01f_kubbeler = (el) => SEKIL.cizim(el, {
    baslik: 'Diyaframın abdominal yüzü',
    giris: 'Alttan görünümde ön taraf üstte, hastanın sağı resmin solundadır. Santral tendondan kruslara ve arkuat bağlara ilerleyin. [[K5 s. 72–73]]',
    gorunumler: [{ ad: 'Alttan · abdominal yüz', resim: 'img/anatomi/01f-kubbeler.webp', en: 1024, boy: 527, noktalar: [
      { x: 502, y: 111, ad: 'Santral tendon', metin: 'Merkezdeki tendon yonca yaprağı biçimindedir; üst yüzü fibröz perikardla birleşir. [[K5 s. 72]]' },
      { x: 425, y: 405, ad: 'Sağ krus', metin: 'Daha büyük olan sağ krus L1, L2 ve L3 vertebra gövdelerinden başlar. [[K5 s. 72]] Splanknik sinirler krusları deler. [[K5 s. 74]]' },
      { x: 579, y: 364, ad: 'Sol krus', metin: 'Sol krus L1 ve L2 vertebra gövdelerinden başlar. [[K5 s. 72]] Hemiazigos ven sol krustan geçer. [[K5 s. 74]]' },
      { x: 513, y: 261, ad: 'Median arkuat ligament', metin: 'İki krusu birbirine bağlayan fibröz bir yaydır. [[K5 s. 72]]' },
      { x: 325, y: 287, ad: 'Medial arkuat ligament', metin: 'Psoas üzerindeki fasyanın kalınlaşmasıyla oluşur. [[K5 s. 72]] Sempatik trunkus bu bağın arkasından geçer. [[K5 s. 74]]' },
      { x: 151, y: 312, ad: 'Lateral arkuat ligament', metin: 'Kuadratus lumborum üzerindeki yoğunlaşmış fasya, lateralde on ikinci kaburga ucuna yakın sonlanır. [[K5 s. 72]]' },
    ] }, { ad: 'Üç açıklık · yakın görünüm', resim: 'img/anatomi/01f-kubbeler.webp', en: 1024, boy: 527, kirp: [240, 70, 465, 302], noktalar: [
      { x: 345, y: 168, ad: 'İVK açıklığı', metin: 'İnferior vena kava diyaframdan T8 vertebra gövdesi düzeyinde geçer. [[K5 s. 72]] Sağ frenik sinir santral tendonu bu venin lateralinde deler. [[K5 s. 75]]' },
      { x: 577, y: 204, ad: 'Özofagus hiatusu', metin: 'Özofagus T10 düzeyinde geçer; hiatus sağ krustan gelen askı biçimli kas lifleriyle güçlendirilir. [[K5 s. 74]]' },
      { x: 515, y: 290, ad: 'Aort hiatusu', metin: 'Aort, torasik kanal ve azigos ven T12 düzeyinde median arkuat bağın arkasından geçer. [[K5 s. 74]]' },
    ] }],
  });

  VIZ.an01f_kardiya = (el) => SEKIL.cizim(el, {
    baslik: 'Özofagogastrik bileşke ve diyafram',
    giris: 'Hiatustan aşağı inerek özofagusun mideye katıldığı yeri bulun. [[K5 s. 76]]',
    gorunumler: [{ ad: 'Önden yakın görünüm', resim: 'img/anatomi/01f-kardiya.webp', en: 1024, boy: 683, noktalar: [
      { x: 324, y: 226, ad: 'Krural askı', metin: 'Kas lifleri özofagusu sararak hiatusu güçlendirir. [[K5 s. 74]]' },
      { x: 405, y: 365, ad: 'Abdominal özofagus', metin: 'Karın içi basınç bu segmentin duvarlarını birbirine yaklaştırabilir. [[K5 s. 76]]' },
      { x: 411, y: 450, ad: 'Kardiya', metin: 'Normalde bileşke diyaframın altında yer alır. [[K5 s. 76]]' },
      { x: 476, y: 435, ad: 'Özofagogastrik açı', metin: 'Kayma tipi hernide normal eğik açı düzleşir. [[K5 s. 76]]' },
      { x: 755, y: 345, ad: 'Fundus', metin: 'Paraözofageal hernide fundus hiatusu özofagusun önünden aşar. [[K5 s. 78]]' },
    ] }],
  });

  VIZ.an01f_gecit = (el) => SEKIL.cizim(el, {
    baslik: 'Diyafram açıklıkları ve vertebra düzeyleri',
    giris: 'Üst sırada üç açıklığı, alt sırada karşılık gelen omurları seçin. Omurgayı soldan sağa T1’den başlayarak sayın. [[K5 s. 72–74]]',
    gorunumler: [{ ad: 'Üç geçiş ve torakal omurga', resim: 'img/anatomi/01f-gecit.webp', en: 1024, boy: 683, noktalar: [
      { x: 153, y: 190, ad: 'Vena kava inferior', metin: 'Vena kava inferior T8 gövdesi hizasında santral tendondan geçer. [[K5 s. 72–75]] Sağ frenik sinirin bazı lifleri bu açıklıkta vene eşlik edebilir. [[K5 s. 75]]' },
      { x: 512, y: 181, ad: 'Özofagus', metin: 'T10 düzeyinde özofagusa vagus sinirleri ve sol gastrik damarların özofageal dalları eşlik eder. [[K5 s. 74]]' },
      { x: 814, y: 241, ad: 'Aort', metin: 'Aort T12 düzeyinde median arkuat bağın arkasından torasik kanal ve azigos venle birlikte geçer. [[K5 s. 74]]' },
      { x: 636, y: 522, ad: 'T8 gövdesi', metin: 'Üç ana geçişin en üstündeki kaval açıklık bu gövde hizasındadır. [[K5 s. 72–74]]' },
      { x: 793, y: 522, ad: 'T10 gövdesi', metin: 'Özofageal hiatusun düzeyidir. [[K5 s. 74]]' },
      { x: 953, y: 522, ad: 'T12 gövdesi', metin: 'Aortun kruslar arasından geçtiği düzeydir. [[K5 s. 74]]' },
    ] }],
  });

  VIZ.an01f_frenik = (el) => SEKIL.cizim(el, {
    baslik: 'Frenik sinirlerin diyaframı geçişi',
    giris: 'Önden görünümde hastanın sağı resmin solundadır. Sarı sinirleri torasik yüzden abdominal yüzdeki uç dallarına doğru izleyin. [[K5 s. 75]]',
    gorunumler: [{ ad: 'Önden · kısmi kesit', resim: 'img/anatomi/01f-frenik.webp', en: 1024, boy: 683, noktalar: [
      { x: 300, y: 294, ad: 'Sağ frenik sinir', metin: 'Ana sinir vena kava inferiorun lateralinde santral tendonu deler. [[K5 s. 75]]' },
      { x: 331, y: 258, ad: 'Vena kava inferior', metin: 'Sağ frenik sinirin bazı lifleri kaval açıklıktan venle birlikte geçebilir. [[K5 s. 75]]' },
      { x: 616, y: 276, ad: 'Perikardın tutunma yeri', metin: 'Soldaki sinirin geçişini bulmak için perikardın diyaframa tutunduğu kenarı izleyin. [[K5 s. 75]]' },
      { x: 709, y: 345, ad: 'Sol frenik sinir', metin: 'Sol sinir perikardın tutunma yerinin yaklaşık 1 cm lateralinde diyaframın kas bölümünü deler. [[K5 s. 75]]' },
      { x: 237, y: 390, ad: 'Abdominal yüzdeki uç dallar', metin: 'Her iki frenik sinirin terminal lifleri diyafram kasına abdominal yüzden girer. [[K5 s. 75]]' },
    ] }],
  });

  const solunum = {
    sakin: 'Sakin solunumda diyaframın hareket açıklığı 1,5 cm’dir. [[K5 s. 75]]',
    derin: 'Derin solunumda hareket açıklığı 7–13 cm’ye ulaşır. [[K5 s. 75]]',
    zorlu: 'Zorlu ekspirasyonda ön karın duvarı kasılır. Artan karın içi basınç diyaframı yukarı iter. [[K5 s. 75]]',
  };

  VIZ.an01f_hareket = (el) => SEKIL.sahne(el, {
    baslik: 'Diyaframın solunum döngüsündeki hareketi',
    vb: [560, 340], vbDar: [360, 340], hareket: true, sure: 8,
    secenek: { id: 'tip', ad: 'Solunum', liste: [
      { d: 'sakin', ad: 'Sakin' }, { d: 'derin', ad: 'Derin' }, { d: 'zorlu', ad: 'Zorlu ekspirasyon' },
    ] },
    ciz: (S, t, p) => {
      // Önden kesitte hastanın sağı solda. Çizim uzunluk ölçeği taşımaz.
      const faz = t === 8 ? 1 : (1 - Math.cos(t * Math.PI / 4)) / 2;
      const zorlu = p.tip === 'zorlu';
      const inis = zorlu ? 1 - faz : faz;
      const genlik = p.tip === 'sakin' ? 13 : 37;
      const tepe = 172 + genlik * inis - (zorlu ? 12 * faz : 0);
      const merkez = 194 + 5 * inis;
      const kenar = 227 - 8 * inis;
      const dis = 39 - 8 * inis;
      const ilkYari = t <= 4 || t === 8;
      const evre = zorlu ? (ilkYari ? 'Zorlu ekspirasyon' : 'İnspirasyon') : (ilkYari ? 'İnspirasyon' : 'Ekspirasyon');
      const yol = (d, dolgu, renk, w = 1.6) => `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
      let resim = '';
      for (const sag of [true, false]) {
        const y = tepe + (sag ? 0 : 8);
        const yay = `M ${dis} ${kenar} C ${dis + 6} ${y + 2} 88 ${y - 19} 126 ${y} Q 156 ${y + 15} 180 ${merkez}`;
        // Akciğerin alt kenarı kasın üst konturunu her karede izler.
        let yari = yol(`${yay} Q 152 ${merkez - 36} 153 136 Q 163 109 151 84
          C 145 65 145 37 131 41 C 97 48 50 121 ${dis + 4} 178 Q ${dis} 199 ${dis} ${kenar} Z`,
          'basic-soft', 'basic');
        const dal = `M178 80 Q161 98 142 105 Q122 118 106 142 L89 ${y - 12}
          M141 106 Q125 96 115 86 M128 117 Q110 119 96 129 M107 141 Q111 148 116 ${y - 9}
          M126 97 L121 86 M103 125 L89 138`;
        yari += yol(dal, 'none', 'basic', 2.3);
        yari += yol(`${yay} l0 7 Q153 ${y + 24} 124 ${y + 9}
          C85 ${y - 7} ${dis + 12} ${y + 12} ${dis} ${kenar + 9} Z`, 'clin-soft', 'clin', 2.3);
        // Alt kaburga uçları toraks tabanıyla birlikte açılır.
        for (let i = 0; i < 4; i++) {
          const x = dis + 3 + (3 - i) ** 2 * 1.8;
          const h = kenar - 10 - (3 - i) * 25;
          yari += yol(`M${x} ${h} q-9 -2 -8 -10 q4 -9 10 -9 q6 1 5 8 q-1 8 -7 11Z`, 'paper', 'muted');
        }
        if (zorlu && ilkYari) yari += S.ok([ [100, 259], [100, y + 20] ], { renk: 'clin', w: 2.5 });
        resim += sag ? yari : `<g transform="translate(360 0) scale(-1 1)">${yari}</g>`;
      }
      resim += yol('M174 43 L186 43 L186 77 Q190 85 205 96 L200 102 Q185 94 180 87 Q174 94 158 102 L154 96 Q169 86 174 77Z', 'basic-soft', 'basic');
      resim += yol(`M163 ${merkez - 4} Q180 ${merkez + 4} 197 ${merkez - 4} L197 ${merkez + 3} Q180 ${merkez + 11} 163 ${merkez + 3}Z`, 'paper', 'clin');
      return `<g transform="translate(${(S.w - 360) / 2} 0)">` + resim
        + S.t(180, 23, evre, { a: 'middle', c: 'b' })
        + S.t(180, 286, 'Santral tendon', { a: 'middle' })
        + S.cizgi([ [180, merkez + 12], [180, 266] ], { renk: 'muted', w: 1 })
        + S.t(180, 320, 'Önden görünüm', { a: 'middle', c: 'm k' }) + '</g>';
    },
    metin: (p, t) => solunum[p.tip] + ' ' + ((p.tip === 'zorlu' ? (t > 4 && t < 8) : (t <= 4 || t === 8))
      ? 'İnspirasyonda kubbeler santral tendondan daha fazla iner. Alt kostal kenar yükselip dışa açılır. [[K5 s. 75]]'
      : 'Ekspirasyonda diyafram gevşer. [[K5 s. 75]]'),
  });

  VIZ.an01f_herni = (el) => SEKIL.cizim(el, {
    baslik: 'Kardiya ve fundusun hiatusa göre konumu',
    giris: 'Solda kayma tipi, sağda paraözofageal herni görülür. Diyaframın üstü toraks, altı karındır. Her kesitte özofagusu kardiyaya kadar izleyin. [[K5 s. 77–78]]',
    gorunumler: [{ ad: 'İki herninin kesiti', resim: 'img/anatomi/01f-herni.webp', en: 1024, boy: 683, noktalar: [
      { x: 238, y: 151, ad: 'Kayma tipi · kardiya', metin: 'Hasta uzandığında veya öne eğildiğinde alt özofagus ve üst mide gevşek hiatustan toraksa kayar. [[K5 s. 78]] Bileşke yükselince özofagogastrik açı düzleşir. [[K5 s. 76]]' },
      { x: 335, y: 188, ad: 'Kayma tipi · fundus', metin: 'Midenin üst bölümü kardiyayla birlikte diyaframı aşar. [[K5 s. 78]]' },
      { x: 409, y: 278, ad: 'Diyafram', metin: 'Kayma tipinde kardiya diyaframın üstüne çıkar, paraözofageal tipte altında kalır. [[K5 s. 78]]' },
      { x: 756, y: 395, ad: 'Paraözofageal tip · kardiya', metin: 'Daha seyrek görülen bu tipte kardiya karında kalır ve kardiyoözofageal bileşke korunur. [[K5 s. 78]]' },
      { x: 829, y: 205, ad: 'Paraözofageal tip · fundus', metin: 'Fundus özofagusun önünden geçerek hiatustan toraksa yuvarlanır. [[K5 s. 78]]' },
    ] }],
  });
})();
