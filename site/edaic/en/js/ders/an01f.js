(function () {
  'use strict';
  const VIZ = window.VIZ;
  VIZ.an01f_kubbeler = (el) => SEKIL.cizim(el, {
    baslik: 'Abdominal surface of the diaphragm',
    giris: 'In the view from below, the front is at the top and the patient\'s right is on the left of the picture. Work from the central tendon to the crura and arcuate ligaments. [[K5 s. 72–73]]',
    gorunumler: [{ ad: 'From below · abdominal surface', resim: '../img/anatomi/01f-kubbeler.webp', en: 1024, boy: 527, noktalar: [
      { x: 502, y: 111, ad: 'Central tendon', metin: 'The central tendon is shaped like a cloverleaf; its upper surface fuses with the fibrous pericardium. [[K5 s. 72]]' },
      { x: 425, y: 405, ad: 'Right crus', metin: 'The larger right crus arises from the bodies of vertebrae L1, L2 and L3. [[K5 s. 72]] The splanchnic nerves pierce the crura. [[K5 s. 74]]' },
      { x: 579, y: 364, ad: 'Left crus', metin: 'The left crus arises from the bodies of vertebrae L1 and L2. [[K5 s. 72]] The hemiazygos vein passes through the left crus. [[K5 s. 74]]' },
      { x: 513, y: 261, ad: 'Median arcuate ligament', metin: 'A fibrous arch that joins the two crura. [[K5 s. 72]]' },
      { x: 325, y: 287, ad: 'Medial arcuate ligament', metin: 'Formed by a thickening of the fascia over psoas. [[K5 s. 72]] The sympathetic trunk passes behind this ligament. [[K5 s. 74]]' },
      { x: 151, y: 312, ad: 'Lateral arcuate ligament', metin: 'A condensation of fascia over quadratus lumborum that ends laterally near the tip of the twelfth rib. [[K5 s. 72]]' },
    ] }, { ad: 'Three openings · close-up', resim: '../img/anatomi/01f-kubbeler.webp', en: 1024, boy: 527, kirp: [240, 70, 465, 302], noktalar: [
      { x: 345, y: 168, ad: 'IVC opening', metin: 'The inferior vena cava passes through the diaphragm at the level of the T8 vertebral body. [[K5 s. 72]] The right phrenic nerve pierces the central tendon lateral to this vein. [[K5 s. 75]]' },
      { x: 577, y: 204, ad: 'Oesophageal hiatus', metin: 'The oesophagus passes at the T10 level; the hiatus is reinforced by sling-like muscle fibres from the right crus. [[K5 s. 74]]' },
      { x: 515, y: 290, ad: 'Aortic hiatus', metin: 'The aorta, thoracic duct and azygos vein pass behind the median arcuate ligament at the T12 level. [[K5 s. 74]]' },
    ] }],
  });

  VIZ.an01f_kardiya = (el) => SEKIL.cizim(el, {
    baslik: 'Oesophagogastric junction and diaphragm',
    giris: 'Follow the oesophagus down through the hiatus to find where it joins the stomach. [[K5 s. 76]]',
    gorunumler: [{ ad: 'Close-up from the front', resim: '../img/anatomi/01f-kardiya.webp', en: 1024, boy: 683, noktalar: [
      { x: 324, y: 226, ad: 'Crural sling', metin: 'Muscle fibres encircle the oesophagus and reinforce the hiatus. [[K5 s. 74]]' },
      { x: 405, y: 365, ad: 'Abdominal oesophagus', metin: 'Intra-abdominal pressure can push the walls of this segment together. [[K5 s. 76]]' },
      { x: 411, y: 450, ad: 'Cardia', metin: 'Normally the junction lies below the diaphragm. [[K5 s. 76]]' },
      { x: 476, y: 435, ad: 'Oesophagogastric angle', metin: 'In a sliding hernia the normal oblique angle is flattened. [[K5 s. 76]]' },
      { x: 755, y: 345, ad: 'Fundus', metin: 'In a para-oesophageal hernia the fundus passes through the hiatus in front of the oesophagus. [[K5 s. 78]]' },
    ] }],
  });

  VIZ.an01f_gecit = (el) => SEKIL.cizim(el, {
    baslik: 'Diaphragmatic openings and vertebral levels',
    giris: 'Choose the three openings in the top row and the matching vertebrae in the bottom row. Count the vertebrae from left to right, starting at T1. [[K5 s. 72–74]]',
    gorunumler: [{ ad: 'Three passages and the thoracic spine', resim: '../img/anatomi/01f-gecit.webp', en: 1024, boy: 683, noktalar: [
      { x: 153, y: 190, ad: 'Inferior vena cava', metin: 'The inferior vena cava passes through the central tendon at the level of the T8 vertebral body. [[K5 s. 72–75]] Some fibres of the right phrenic nerve may accompany the vein through this opening. [[K5 s. 75]]' },
      { x: 512, y: 181, ad: 'Oesophagus', metin: 'At the T10 level the oesophagus is accompanied by the vagus nerves and the oesophageal branches of the left gastric vessels. [[K5 s. 74]]' },
      { x: 814, y: 241, ad: 'Aorta', metin: 'At the T12 level the aorta passes behind the median arcuate ligament together with the thoracic duct and azygos vein. [[K5 s. 74]]' },
      { x: 636, y: 522, ad: 'T8 body', metin: 'The caval opening, the highest of the three main passages, lies at the level of this body. [[K5 s. 72–74]]' },
      { x: 793, y: 522, ad: 'T10 body', metin: 'The level of the oesophageal hiatus. [[K5 s. 74]]' },
      { x: 953, y: 522, ad: 'T12 body', metin: 'The level at which the aorta passes between the crura. [[K5 s. 74]]' },
    ] }],
  });

  VIZ.an01f_frenik = (el) => SEKIL.cizim(el, {
    baslik: 'Course of the phrenic nerves through the diaphragm',
    giris: 'In the view from the front, the patient\'s right is on the left of the picture. Follow the yellow nerves from the thoracic surface to their terminal branches on the abdominal surface. [[K5 s. 75]]',
    gorunumler: [{ ad: 'From the front · partial section', resim: '../img/anatomi/01f-frenik.webp', en: 1024, boy: 683, noktalar: [
      { x: 300, y: 294, ad: 'Right phrenic nerve', metin: 'The main nerve pierces the central tendon lateral to the inferior vena cava. [[K5 s. 75]]' },
      { x: 331, y: 258, ad: 'Inferior vena cava', metin: 'Some fibres of the right phrenic nerve may pass through the caval opening with the vein. [[K5 s. 75]]' },
      { x: 616, y: 276, ad: 'Pericardial attachment', metin: 'To find where the left nerve passes, follow the edge where the pericardium attaches to the diaphragm. [[K5 s. 75]]' },
      { x: 709, y: 345, ad: 'Left phrenic nerve', metin: 'The left nerve pierces the muscular part of the diaphragm about 1 cm lateral to the pericardial attachment. [[K5 s. 75]]' },
      { x: 237, y: 390, ad: 'Terminal branches on the abdominal surface', metin: 'The terminal fibres of both phrenic nerves enter the diaphragmatic muscle from its abdominal surface. [[K5 s. 75]]' },
    ] }],
  });

  const solunum = {
    sakin: 'In quiet breathing the diaphragm moves through a range of 1.5 cm. [[K5 s. 75]]',
    derin: 'In deep breathing the range of movement reaches 7–13 cm. [[K5 s. 75]]',
    zorlu: 'In forced expiration the anterior abdominal wall contracts. The raised intra-abdominal pressure pushes the diaphragm upwards. [[K5 s. 75]]',
  };

  VIZ.an01f_hareket = (el) => SEKIL.sahne(el, {
    baslik: 'Movement of the diaphragm through the respiratory cycle',
    vb: [560, 340], vbDar: [360, 340], hareket: true, sure: 8,
    secenek: { id: 'tip', ad: 'Breathing', liste: [
      { d: 'sakin', ad: 'Quiet' }, { d: 'derin', ad: 'Deep' }, { d: 'zorlu', ad: 'Forced expiration' },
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
      const evre = zorlu ? (ilkYari ? 'Forced expiration' : 'Inspiration') : (ilkYari ? 'Inspiration' : 'Expiration');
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
        + S.t(180, 286, 'Central tendon', { a: 'middle' })
        + S.cizgi([ [180, merkez + 12], [180, 266] ], { renk: 'muted', w: 1 })
        + S.t(180, 320, 'Front view', { a: 'middle', c: 'm k' }) + '</g>';
    },
    metin: (p, t) => solunum[p.tip] + ' ' + ((p.tip === 'zorlu' ? (t > 4 && t < 8) : (t <= 4 || t === 8))
      ? 'In inspiration the domes descend further than the central tendon. The lower costal margin rises and flares outwards. [[K5 s. 75]]'
      : 'In expiration the diaphragm relaxes. [[K5 s. 75]]'),
  });

  VIZ.an01f_herni = (el) => SEKIL.cizim(el, {
    baslik: 'Position of the cardia and fundus relative to the hiatus',
    giris: 'A sliding hernia is shown on the left and a para-oesophageal hernia on the right. The diaphragm has the thorax above and the abdomen below. In each section, follow the oesophagus down to the cardia. [[K5 s. 77–78]]',
    gorunumler: [{ ad: 'Sections through the two hernias', resim: '../img/anatomi/01f-herni.webp', en: 1024, boy: 683, noktalar: [
      { x: 238, y: 151, ad: 'Sliding type · cardia', metin: 'When the patient lies down or bends forward, the lower oesophagus and upper stomach slide up into the thorax through a lax hiatus. [[K5 s. 78]] As the junction rises, the oesophagogastric angle flattens. [[K5 s. 76]]' },
      { x: 335, y: 188, ad: 'Sliding type · fundus', metin: 'The upper part of the stomach passes through the diaphragm together with the cardia. [[K5 s. 78]]' },
      { x: 409, y: 278, ad: 'Diaphragm', metin: 'In the sliding type the cardia rises above the diaphragm; in the para-oesophageal type it stays below. [[K5 s. 78]]' },
      { x: 756, y: 395, ad: 'Para-oesophageal type · cardia', metin: 'In this less common type the cardia stays in the abdomen and the cardio-oesophageal junction is preserved. [[K5 s. 78]]' },
      { x: 829, y: 205, ad: 'Para-oesophageal type · fundus', metin: 'The fundus passes in front of the oesophagus and rolls up into the thorax through the hiatus. [[K5 s. 78]]' },
    ] }],
  });
})();
