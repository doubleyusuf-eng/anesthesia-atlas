(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = { a: 'middle', c: 'b' };
  const kucuk = { a: 'middle', c: 'k' };
  const fmt = (v) => (Math.round(+v * 10) / 10).toString();
  const sec = (id, ad, list) => ({ id, ad, liste: list.map(([d, l]) => ({ d, ad: l })) });

  // 1) Ag/AgCl yapışkanlı deri elektrodu kesiti (SEKIL.cizim)
  VIZ.fk21b_elektrot = (el) => SEKIL.cizim(el, {
    baslik: 'Layers of a single-use Ag/AgCl skin electrode',
    giris: 'Select a number to examine the electrode and contact surfaces. [[K6 s. 351–352]]',
    gorunumler: [{
      ad: 'Vertical section', resim: '../img/fizik/21b-elektrot.webp', en: 1024, boy: 765,
      noktalar: [
        { x: 500, y: 170, ad: 'Metal press-stud connector', metin: 'The connection to the ECG cable is made through a silver/silver chloride disc; direct contact of sweat with the metal would produce a voltage and mask the signal. [[K6 s. 351]]' },
        { x: 760, y: 340, ad: 'Adhesive carrier', metin: 'The book describes the electrode as an adhesive skin electrode; this part attaches it to the skin. [[K6 s. 352]]' },
        { x: 408, y: 310, ad: 'Ag/AgCl disc', metin: 'The silver/silver chloride disc behind the gel provides the electrical connection to the cable. [[K6 s. 351]]' },
        { x: 510, y: 364, ad: 'Conductive AgCl gel', metin: 'The soft, conductive, non-metallic gel conforms to the skin and prevents sweat from reacting with the metal. [[K6 s. 351]]' },
        { x: 230, y: 397, ad: 'Skin surface', metin: 'It shows high electrical resistance; for this reason cell signals are markedly attenuated at the skin surface. [[K6 s. 352]]' },
        { x: 230, y: 475, ad: 'Underlying tissue', metin: 'The intervening tissues also attenuate the signal reaching the surface, but the skin accounts for the greatest share of the resistance. [[K6 s. 352–353]]' },
      ],
    }],
  });

  function kontur(S, d, renk, dolgu = 'none', w = 2) {
    return `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  }

  function iz(S, x, y, en, genlik, dalga, renk, n = 320) {
    return S.cizgi(Array.from({ length: n + 1 }, (_, i) =>
      [x + en * i / n, y - genlik * dalga(i / n)]), { renk, w: 2 });
  }

  function tepe(x, merkez, yayilim) {
    return Math.exp(-Math.pow((x - merkez) / yayilim, 2));
  }

  function qrs(u) {
    return tepe(u, 0.46, 0.022) - 0.19 * tepe(u, 0.42, 0.019) - 0.32 * tepe(u, 0.50, 0.021);
  }

  function zemin(S, x, y, en, boy) {
    let s = '';
    for (let i = 0; i <= 12; i++) {
      const xx = x + en * i / 12;
      s += S.cizgi([ [xx, y], [xx, y + boy] ], { renk: 'line', w: 0.8 });
    }
    for (let i = 0; i <= 4; i++) {
      const yy = y + boy * i / 4;
      s += S.cizgi([ [x, yy], [x + en, yy] ], { renk: 'line', w: 0.8 });
    }
    return s;
  }

  // Geçici uyarı yolları için önden göğüs ve sağ kalp boşlukları.
  function gogus(S) {
    return kontur(S, 'M100 12 Q103 31 76 38 L43 46 Q26 51 21 76 L9 146 30 151 46 98 Q48 140 58 167 L56 201 Q119 219 190 200 L187 167 Q196 135 196 99 L214 151 233 143 216 71 Q211 51 194 46 L160 36 Q140 30 144 12', 'muted', 'chip')
      + kontur(S, 'M62 55 Q83 49 115 61 M129 61 Q154 49 181 56 M115 65 Q120 75 124 66', 'muted', 'none', 1.2)
      + kontur(S, 'M95 64 Q65 66 61 94 Q52 116 58 155 Q73 163 101 145 Q109 128 112 86 Q111 70 95 64Z M146 64 Q179 63 185 92 Q194 124 184 157 Q160 159 146 144 Q130 126 132 91 Q134 71 146 64Z', 'line', 'paper');
  }

  function kalp(S) {
    return kontur(S, 'M109 111 Q99 96 108 86 Q114 79 125 86 Q120 69 132 67 Q146 67 147 87 Q160 80 168 94 Q182 124 151 161 Q123 152 111 135 Q102 123 109 111Z', 'clin', 'clin-soft')
      + kontur(S, 'M108 91 Q119 81 127 92 L126 105 Q115 106 109 115 Q102 105 108 91Z M112 119 Q119 111 127 110 Q127 132 147 152 Q123 145 114 134 Q109 127 112 119Z', 'basic', 'basic-soft', 1.4)
      + kontur(S, 'M147 103 Q159 94 166 104 Q174 123 152 150 Q139 129 137 115Z', 'clin', 'paper', 1.4);
  }

  VIZ.fk21b_einthoven = (el) => SEKIL.sahne(el, {
    baslik: 'Projection of the cardiac vector on the three bipolar leads',
    vb: [640, 255], vbDar: [360, 415],
    param: [{ id: 'aci', ad: 'Cardiac vector angle', min: -90, max: 180, adim: 15, deger: 60, birim: '°' }],
    ciz(S, t, { aci }) {
      const rad = aci * Math.PI / 180;
      const dx = S.dar ? 83 : 62;
      let s = `<g transform="translate(${S.dar ? 18 : 8} 5)">`
        + kontur(S, 'M50 18 Q49 4 61 4 Q74 4 73 18 Q72 28 66 31 L67 36 81 40 Q87 42 90 56 L103 101 Q105 108 99 110 Q95 110 93 104 L80 68 77 93 Q84 112 78 139 L73 185 80 194 Q82 198 67 197 L62 190 62 142 59 116 56 142 53 193 Q51 198 38 197 Q34 195 40 190 L44 185 40 138 Q36 108 44 93 L41 67 28 104 Q26 110 22 108 Q18 106 20 100 L32 54 Q34 43 41 40 L56 36 57 30 Q50 26 50 18Z', 'muted', 'chip', 1.6);
      for (const [x, y, ad, offset] of [ [25, 98, 'RA', -6], [99, 98, 'LA', 6], [71, 185, 'LL', 7] ]) {
        s += S.daire(x, y, 4, { renk: 'basic', dolgu: 'basic' })
          + S.t(x + offset, y + 5, ad, { a: offset < 0 ? 'end' : 'start', c: 'b k' });
      }
      s += '</g>' + `<g transform="translate(${dx} 4)">`;
      const ra = [58, 73], la = [198, 73], ll = [128, 73 + 70 * Math.sqrt(3)];
      for (const [a, b] of [ [ra, la], [ra, ll], [la, ll] ]) s += S.ok([a, b], { renk: 'basic', w: 2 });
      s += S.t(56, 59, 'RA', orta) + S.t(200, 59, 'LA', orta)
        + S.t(128, 216, 'LL', orta) + S.t(128, 67, 'I', orta) + S.t(76, 139, 'II', orta) + S.t(183, 139, 'III', orta)
        + S.daire(128, 114, 3, { renk: 'accent', dolgu: 'accent' })
        + S.ok([ [128, 114], [128 + 42 * Math.cos(rad), 114 + 42 * Math.sin(rad)] ], { renk: 'accent', w: 4 }) + '</g>';
      const left = S.dar ? 56 : 342, width = S.w - left - 56;
      const top = S.dar ? 246 : 50, dy = S.dar ? 56 : 72;
      for (const [i, ad] of ['I', 'II', 'III'].entries()) {
        const y = top + i * dy, p = Math.cos(rad - i * Math.PI / 3);
        s += zemin(S, left, y - 24, width, 48) + iz(S, left, y, width, 20 * p, qrs, 'accent')
          + S.t(left - 10, y + 5, ad, { a: 'end', c: 'b' })
          + S.t(left + width + 5, y + 5, fmt(p), { c: 'k' });
      }
      return s;
    },
    metin: ({ aci }) => `The vector points at an angle of ${aci}°. The sign of the traces depends on the direction of measurement, and their height on the projection of the unit vector in that direction. [[K6 s. 353–354]]`,
  });

  VIZ.fk21b_emg = (el) => SEKIL.sahne(el, {
    baslik: 'From the motor nerve to the muscle fibre and recording electrode', vb: [640, 244], vbDar: [360, 342], hareket: true,
    secenek: sec('kip', 'View', [ ['yuzey', 'Surface EMG'], ['igne', 'Intramuscular EMG'], ['devre', 'Nerve and motor unit'] ]),
    ciz(S, t, { kip }) {
      let s = '<g transform="translate(15 7)">' + kontur(S, 'M8 63 Q80 55 153 62 T307 60 L307 97 Q216 105 151 96 T8 97Z', 'warn', 'warn-soft')
        + kontur(S, 'M8 67 Q81 59 153 66 T307 64', 'warn')
        + kontur(S, 'M8 157 Q48 153 80 129 Q146 92 220 122 Q262 141 308 142 L308 154 Q266 154 233 170 Q146 213 75 175 Q42 160 8 165Z', 'clin', 'clin-soft');
      for (let k = 0; k < 6; k++) {
        s += kontur(S, `M28 159 Q80 ${153 + k * 2} 108 ${128 + k * 10} T238 ${131 + k * 6} Q272 149 297 148`, 'clin', 'none', 1);
      }
      const nerve = [ [16, 105], [46, 107], [72, 112], [103, 131] ];
      s += S.cizgi(nerve, { renk: 'basic', w: 5 });
      for (const [x, y] of [ [133, 127], [131, 147], [113, 159] ]) {
        const branch = [nerve[3], [x - 10, y], [x, y + 3]];
        s += S.cizgi(branch, { renk: 'basic', w: 2.5 }) + S.akis(branch, t, { n: 1, r: 2.8, renk: 'basic' });
      }
      s += S.akis(nerve, t, { renk: 'basic', n: 2, r: 3 });
      if (kip === 'yuzey') {
        s += kontur(S, 'M147 61 L152 53 Q156 49 166 51 L171 42 184 42 188 51 Q205 51 210 60Z', 'ink', 'paper')
          + kontur(S, 'M178 43 C177 15 224 41 235 15', 'muted', 'none', 3) + S.t(22, 34, 'Skin electrode', { c: 'b' });
      } else if (kip === 'igne') {
        s += kontur(S, 'M224 33 L228 36 167 146Z', 'ink', 'paper')
          + kontur(S, 'M217 35 L235 9 248 17 229 43Z', 'basic', 'basic-soft')
          + S.t(24, 35, 'Needle electrode', { c: 'b' });
      } else {
        s += S.t(14, 37, 'Motor nerve', { c: 'b', renk: 'basic' })
          + S.t(144, 211, 'Neuromuscular junction', kucuk)
          + S.cizgi([ [151, 191], [140, 178], [131, 152] ], { renk: 'muted', w: 1 });
      }
      const x = S.dar ? 32 : 357, y = S.dar ? 280 : 130, w = S.w - x - 32;
      return s + '</g>' + S.t(x, y - 43, 'Motor unit potential', { c: 'b' })
        + zemin(S, x, y - 31, w, 62)
        + iz(S, x, y, w, 25, u => qrs((u * 3 + t * 0.48) % 1), 'clin');
    },
    metin: ({ kip }) => ({
      yuzey: 'The recording from an electrode on the skin is affected by local temperature and physiology. [[K6 s. 357]]',
      igne: 'The electrode is within the muscle. As the number of fibres stimulated together increases, the recorded spike grows. [[K6 s. 357]]',
      devre: 'When motor nerve conduction and the muscle response are examined together, the problem can be located in the nerve, the junction or the motor unit. [[K6 s. 357]]',
    })[kip],
  });
  // 4) EEG frekans bantları ve burst supresyon
  VIZ.fk21b_eeg = (el) => SEKIL.sahne(el, {
    baslik: 'EEG frequency bands and depth of anaesthesia (burst suppression)',
    vb: [640, 240], vbDar: [360, 260],
    secenek: sec('bant', 'Band / State', [
      ['delta', 'δ (0,5–4 Hz)'],
      ['theta', 'θ (4–8 Hz)'],
      ['alpha', 'α (8–13 Hz)'],
      ['beta', 'β (13–22 Hz)'],
      ['gamma', 'γ (22–30 Hz)'],
      ['burst', 'Burst suppression'],
    ]),
    ciz(S, t, { bant }) {
      const frekans = { delta: (0.5 + 4) / 2, theta: (4 + 8) / 2, alpha: (8 + 13) / 2, beta: (13 + 22) / 2, gamma: (22 + 30) / 2 };
      const burst = bant === 'burst';
      const f = frekans[bant];
      const pts = Array.from({ length: 721 }, (_, i) => {
        const u = i / 720;
        const etkin = u > 0.12 && u < 0.28 || u > 0.59 && u < 0.72;
        const y = burst ? (etkin ? 30 * Math.sin(48 * Math.PI * u) : 0)
          : (bant === 'delta' ? 42 : bant === 'beta' ? 14 : 28) * Math.sin(2 * Math.PI * f * u);
        return [24 + u * (S.w - 48), 108 - y];
      });
      return zemin(S, 24, 58, S.w - 48, 100) + S.cizgi([ [24, 108], [S.w - 24, 108] ], { renk: 'line' })
        + S.cizgi(pts, { renk: 'accent', w: 2.2 })
        + S.t(S.w / 2, 186, burst ? 'Discharge and suppression' : 'Band centre ' + String(f) + ' Hz · one-second window', orta)
        + S.t(S.w / 2, 213, 'Amplitude is schematic', kucuk);
    },
    metin: ({ bant }) => ({
      delta: 'Delta (0.5–4 Hz): high-amplitude waves; in adults may indicate slow-wave sleep, continuous attention or a subcortical lesion. [[K6 s. 358]]',
      theta: 'Theta (4–8 Hz): seen away from task-related areas; associated with drowsiness and idling. [[K6 s. 358]]',
      alpha: 'Alpha (8–13 Hz): bilateral posteriorly (higher on the dominant side); seen in relaxation, with eyes closed and in coma. [[K6 s. 358]]',
      beta: 'Beta (13–22 Hz): symmetrical, low amplitude; seen in wakefulness, active concentration and anxiety. [[K6 s. 358]]',
      gamma: 'Gamma (22–30 Hz): somatosensory cortex; associated with short-term memory recall and perception involving multiple senses. [[K6 s. 358]]',
      burst: 'In deep anaesthesia, high-amplitude discharges may be suppressed. [[K6 s. 358]] The book links this pattern to the lowest cerebral metabolic rate. [[K6 s. 358]]',
    })[bant],
  });

  // 5) Kalıcı kalp pili ve aktif/pasif fiksasyon uçları (SEKIL.cizim)
  VIZ.fk21b_pil = (el) => SEKIL.cizim(el, {
    baslik: 'Permanent pacemaker components and lead fixation mechanisms',
    giris: 'Touch the generator, the case, the lead and the two tip mechanisms below. [[K6 s. 360–361]]',
    gorunumler: [{
      ad: 'System and tips', resim: '../img/fizik/21b-pil.webp', en: 1024, boy: 1024,
      noktalar: [
        { x: 430, y: 325, ad: 'Titanium pulse generator', metin: 'The generator is usually placed on the prepectoral fascia, and its sealed case generally contains a lithium iodide battery. [[K6 s. 360]]' },
        { x: 430, y: 108, ad: 'Header and connector pin', metin: 'The connector pin of the flexible insulated lead connects here to the atrial or ventricular channel of the generator. [[K6 s. 360–361]]' },
        { x: 834, y: 320, ad: 'Flexible insulated lead', metin: 'It extends from the subclavian vein to the right heart chambers; it carries the sensed signal to the generator and the pacing pulse to the heart. [[K6 s. 360–361]]' },
        { x: 508, y: 590, ad: 'Electrode tip (EGM)', metin: 'Depolarisation of the myocardium near the electrode in contact with the surface of the heart is reflected in the EGM. [[K6 s. 360–362]]' },
        { x: 328, y: 776, ad: 'Active fixation (corkscrew)', metin: 'A corkscrew-like tip that screws into the surface of the heart; it can be used in both unipolar and bipolar systems. [[K6 s. 361]]' },
        { x: 710, y: 767, ad: 'Passive fixation (tines)', metin: 'It anchors to the surface of the heart with small projections (tines) like a ship\'s anchor; it may be unipolar or bipolar. [[K6 s. 361]]' },
      ],
    }],
  });

  VIZ.fk21b_mod = (el) => SEKIL.sahne(el, {
    baslik: 'Cardiac activity and ventricular output of the pacemaker', vb: [640, 278], vbDar: [360, 278],
    secenek: sec('mod', 'Mode', [ ['voo', 'VOO'], ['vvi', 'VVI'], ['ddd', 'DDD'] ]),
    param: [{ id: 'atim', ad: 'Intrinsic ventricular beat (0 = absent, 1 = present)', min: 0, max: 1, adim: 1, deger: 1 }],
    ciz(S, t, { mod, atim }) {
      const x = 24, w = S.w - 48, bas = 0.22, oz = 0.53, son = 0.78;
      const X = u => x + w * u;
      const darbe = mod === 'voo' || !atim;
      let s = S.t(x, 23, mod === 'ddd' ? 'Atrial event' : mod === 'voo' ? 'Fixed pacing interval' : 'Ventricular waiting interval', { c: 'b' })
        + S.cizgi([ [X(bas), 47], [X(bas), 38], [X(son), 38], [X(son), 47] ], { renk: 'muted' })
        + S.t(X((bas + son) / 2), 62, mod === 'ddd' ? 'AV delay' : 'Programmed interval', kucuk)
        + S.t(x, 93, 'Cardiac activity', { c: 'b', renk: 'clin' }) + zemin(S, x, 102, w, 56);
      const vent = (u, pos) => qrs(4 * (u - pos) + 0.46);
      s += iz(S, x, 135, w, 28, u =>
        (mod === 'ddd' ? 0.28 * tepe(u, bas, 0.022) : vent(u, bas))
        + (atim ? vent(u, oz) : 0) + (darbe ? vent(u, son + 0.012) : 0), 'clin', 640)
        + S.t(x, 185, 'Ventricular pacemaker output', { c: 'b', renk: 'basic' }) + zemin(S, x, 194, w, 44);
      const pulse = u => [ [X(u), 229], [X(u), 201], [X(u + 0.009), 201], [X(u + 0.009), 229] ];
      const pts = [ [x, 229] ];
      if (mod === 'voo') pts.push(...pulse(bas));
      if (darbe) pts.push(...pulse(son));
      pts.push([X(1), 229]);
      return s + S.cizgi(pts, { renk: 'basic', w: 2.5 })
        + S.t(X(1), 262, 'Time →', { a: 'end', c: 'k' });
    },
    metin: ({ mod, atim }) => {
      if (mod === 'voo') return 'VOO paces the ventricle according to its own schedule. An intervening beat does not change the timing of the pulse. [[K6 s. 362]]';
      if (mod === 'vvi') return atim ? 'VVI senses the intervening ventricular beat and inhibits the scheduled pulse. [[K6 s. 362]]' : 'VVI paces the ventricle when the waiting interval has elapsed. [[K6 s. 362]]';
      return atim ? 'After an atrial event, DDD senses the ventricle\'s own response and inhibits the ventricular pulse. [[K6 s. 362]]' : 'After an atrial event, DDD paces the ventricle when the AV delay has elapsed. [[K6 s. 362]]';
    },
  });

  // Diferansiyel giriş ve Wilson terminali, elektrik devresi sembolleriyle.
  VIZ.fk21b_referans = (el) => SEKIL.sahne(el, {
    baslik: 'The two inputs of the ECG amplifier', vb: [460, 222], vbDar: [360, 222],
    secenek: sec('der', 'Measurement', [ ['v', 'V1–V6'], ['i', 'I'], ['ii', 'II'], ['iii', 'III'] ]),
    ciz(S, t, { der }) {
      const cx = S.w / 2;
      let s = kontur(S, `M${cx - 40} 129 L${cx + 40} 129 L${cx} 184Z`, 'ink', 'chip')
        + S.t(cx - 23, 150, '−', orta) + S.t(cx + 22, 150, '+', orta)
        + S.cizgi([ [cx, 184], [cx, 194] ], { renk: 'ink' }) + S.t(cx, 214, 'ECG output', orta);
      const v = der === 'v';
      const adlar = v ? ['RA', 'LA', 'LL'] : [{ i: 'RA', ii: 'RA', iii: 'LA' }[der]];
      adlar.forEach((ad, i) => {
        const x = v ? 36 + i * 55 : 74;
        s += S.t(x, 25, ad, orta) + S.daire(x, 39, 4, { renk: 'basic' })
          + S.cizgi([ [x, 44], [x, 52] ], { renk: 'basic' });
        if (v) {
          const zig = Array.from({ length: 8 }, (_, j) => [x + (j % 2 ? 5 : -5), 55 + j * 3]);
          s += S.cizgi([ [x, 52], ...zig, [x, 80] ], { renk: 'basic' }) + S.t(x + 10, 73, 'R', { c: 'k' });
        }
        s += S.cizgi([ [x, v ? 80 : 52], [x, 94], [v ? 91 : x, 94] ], { renk: 'basic' });
      });
      const ref = v ? 91 : 74, pos = S.w - 59;
      return s + S.cizgi([ [ref, 94], [ref, 112], [cx - 22, 112], [cx - 22, 129] ], { renk: 'basic' })
        + (v ? S.daire(ref, 94, 4, { renk: 'basic', dolgu: 'basic' }) : '')
        + S.t(pos, 25, v ? 'Chest' : der === 'i' ? 'LA' : 'LL', orta) + S.daire(pos, 39, 4, { renk: 'clin' })
        + S.cizgi([ [pos, 44], [pos, 112], [cx + 22, 112], [cx + 22, 129] ], { renk: 'clin' });
    },
    metin: ({ der }) => der === 'v' ? 'Three equal resistors join at the Wilson terminal. The voltage of the chest electrode is measured relative to this common point. [[K6 s. 354–356]]' : 'The amplifier measures the potential difference between two limb electrodes. [[K6 s. 354]]',
  });

  VIZ.fk21b_filtre = (el) => SEKIL.grafik(el, {
    baslik: 'Interference and filtering on the same ECG trace', vb: [640, 290], vbDar: [360, 280],
    x: { min: 0, max: 1, ad: 'Time (s)', adimlar: [0, 0.5, 1] },
    y: { min: -1, max: 3, ad: 'Relative amplitude' },
    secenek: sec('kaynak', 'Interference', [ ['solunum', 'Respiration'], ['kas', 'Muscle movement'], ['sebeke', 'Mains'] ]),
    egriler: [],
    ek(S, { kaynak }, X, Y) {
      const noise = u => {
        if (kaynak === 'solunum') return 0.36 * Math.sin(2 * Math.PI * (0.7 * u - 0.12));
        if (kaynak === 'sebeke') return 0.21 * Math.sin(2 * Math.PI * 50 * u);
        return 0.15 * (Math.sin(111 * u) + Math.sin(197 * u)) * tepe(u, 0.57, 0.20);
      };
      const ekg = u => qrs(u) + 0.13 * tepe(u, 0.28, 0.044) + 0.26 * tepe(u, 0.72, 0.085);
      const satir = (y, katsayi, renk) => iz(S, X(0), Y(y), X(1) - X(0), Y(0) - Y(1), u => ekg(u) + katsayi * noise(u), renk, 512);
      return S.t(X(0.025), Y(2.73), 'Raw recording', { c: 'b', renk: 'clin' }) + satir(1.62, 1, 'clin')
        + S.t(X(0.025), Y(0.85), kaynak === 'solunum' ? 'High-pass' : 'Low-pass', { c: 'b', renk: 'basic' })
        + satir(-0.30, 0.12, 'basic');
    },
    okuma: ({ kaynak }) => kaynak === 'solunum' ? 'The same beat is seen in both traces. The high-pass filter reduces the respiration-related baseline shift in the lower trace. [[K6 s. 356]]' : `The low-pass filter attenuates the component ${kaynak === 'kas' ? 'arising from irregular muscle activity' : 'due to 50 Hz mains interference'}. [[K6 s. 356]]`,
  });

  // Tam sayılı frekanslar bir saniyelik epokta Fourier kutularına denk gelir.
  // Sinüslerin göreli güçleri genliklerinin karesiyle orantılıdır.
  const frekanslar = [2, 6, 10, 18, 26];
  function genlikler(k) {
    const u = k / 5;
    return [0.12 + 0.63 * u, 0.24 + 0.16 * u, 0.85 - 0.70 * u, 0.32 - 0.20 * u, 0.14 - 0.08 * u];
  }
  VIZ.fk21b_spektrum = (el) => SEKIL.sahne(el, {
    baslik: 'Waveform and relative power of one EEG epoch', vb: [640, 310], vbDar: [360, 322],
    param: [{ id: 'epok', ad: 'Selected epoch', min: 1, max: 6, adim: 1, deger: 1 }],
    ciz(S, t, { epok }) {
      const x = 32, w = S.w - 64, amplitudes = genlikler(epok - 1);
      let s = S.t(x, 23, 'Selected epoch · EEG', { c: 'b', renk: 'accent' }) + zemin(S, x, 34, w, 54)
        + iz(S, x, 62, w, 17, u => amplitudes.reduce((v, a, i) => v + a * Math.sin(2 * Math.PI * frekanslar[i] * u), 0), 'accent')
        + S.t(S.w - 30, 108, 'Time →', { a: 'end', c: 'k' }) + S.t(x, 137, 'Relative power ↑', { c: 'b' });
      const width = S.w - 118, base = 257;
      for (let k = 5; k >= 0; k--) {
        const left = x + k * 9, y = base - k * 12, a = genlikler(k);
        const color = epok === k + 1 ? 'accent' : 'muted';
        s += S.cizgi([ [left, y], [left + width, y] ], { renk: color, w: 1 });
        frekanslar.forEach((f, i) => {
          const xx = left + width * f / 30;
          s += S.cizgi([ [xx, y], [xx, y - 63 * a[i] ** 2] ], { renk: color, w: epok === k + 1 ? 4 : 2 });
        });
        if (epok === k + 1) s += S.t(left + width + 5, y + 4, 'E' + epok, { c: 'b k', renk: color });
      }
      for (const f of [0, 10, 20, 30]) s += S.t(x + width * f / 30, base + 19, String(f), kucuk);
      return s + S.t(x + width / 2, base + 44, 'Frequency (Hz)', orta)
        + S.t(S.w - 18, 161, 'Epoch number ↗', { a: 'end', c: 'k' });
    },
    metin: ({ epok }) => `At the top is the schematic EEG recording of epoch ${epok}, and below it the coloured spectrum of the same epoch. The height of the lines is the relative power of that frequency. [[K6 s. 359]]`,
  });

  VIZ.fk21b_yol = (el) => SEKIL.sahne(el, {
    baslik: 'Pacing routes via the chest wall, right ventricle and epicardium',
    vb: [480, 266], vbDar: [360, 266], hareket: true,
    secenek: sec('yol', 'Route', [ ['ven', 'Transvenous'], ['ped', 'External'], ['epi', 'Epicardial'] ]),
    ciz(S, t, { yol }) {
      const dx = (S.w - 300) / 2;
      let s = `<g transform="translate(${dx} 6)">` + gogus(S)
        + kontur(S, 'M99 18 L107 18 Q105 48 113 58 Q121 73 119 93 L110 96 Q112 75 105 64 Q98 49 99 18Z', 'basic', 'basic-soft', 1.3) + kalp(S);
      let route, label;
      if (yol === 'ven') {
        route = [ [39, 32], [55, 29], [74, 18], [91, 14], [102, 21], [103, 45], [108, 60], [115, 77], [115, 99], [117, 111], [121, 125], [136, 141] ];
        label = 'Right ventricle';
      } else if (yol === 'epi') {
        route = [ [39, 32], [37, 56], [24, 90], [33, 139], [71, 163], [109, 169], [135, 154] ];
        label = 'Epicardium';
      } else {
        route = [ [70, 85], [94, 99], [118, 113], [141, 127], [174, 146] ];
        for (const [x, y] of [route[0], route[route.length - 1]]) {
          s += `<g transform="translate(${x} ${y}) rotate(-18)">` + S.kutu(-17, -23, 34, 46, { renk: 'basic', dolgu: 'basic-soft', r: 9 })
            + S.kutu(-11, -17, 22, 34, { renk: 'basic', dolgu: 'paper', r: 6 }) + '</g>';
        }
        s += kontur(S, 'M39 32 Q53 34 70 85 M39 32 Q6 124 59 174 T174 146', 'muted');
        label = 'Chest pads';
      }
      const end = route[route.length - 1];
      s += S.cizgi(route, { renk: 'accent', w: 2.5, kesik: yol === 'ped' }) + S.akis(route, t, { n: 2, r: 3, renk: 'accent' })
        + S.kutu(5, 6, 37, 43, { renk: 'ink', dolgu: 'chip', r: 5 })
        + S.kutu(10, 12, 27, 13, { renk: 'basic', dolgu: 'basic-soft', r: 2 }) + S.daire(23, 36, 4, { renk: 'muted' })
        + S.cizgi([end, [206, end[1] + 14], [240, end[1] + 14]], { renk: 'muted', w: 1 })
        + S.daire(end[0], end[1], 3, { renk: 'accent', dolgu: 'accent' })
        + S.t(243, end[1] + 34, label, kucuk);
      return s + '</g>' + S.t(S.w / 2, 247, 'Anterior view', kucuk);
    },
    metin: ({ yol }) => ({
      ven: 'In the example, the wire enters through the right internal jugular vein, passes through the right atrium and reaches the right ventricle. [[K6 s. 362–363]]',
      ped: 'The pads are on the chest wall. Pacing causes contraction of both the heart and the chest muscles. [[K6 s. 363]]',
      epi: 'The wire is attached to the outer surface of the heart. This route is generally used immediately after cardiac surgery. [[K6 s. 363]]',
    })[yol],
  });
})();
