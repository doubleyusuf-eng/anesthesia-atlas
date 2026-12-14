(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = { a: 'middle', c: 'b' };
  const kucuk = { a: 'middle', c: 'k' };
  const fmt = (v) => (Math.round(+v * 10) / 10).toString().replace('.', ',');
  const sec = (id, ad, list) => ({ id, ad, liste: list.map(([d, l]) => ({ d, ad: l })) });

  // 1) Ag/AgCl yapışkanlı deri elektrodu kesiti (SEKIL.cizim)
  VIZ.fk21b_elektrot = (el) => SEKIL.cizim(el, {
    baslik: 'Capas de un electrodo cutáneo desechable de Ag/AgCl',
    giris: 'Seleccione un número para examinar el electrodo y sus superficies de contacto. [[K6 s. 351–352]]',
    gorunumler: [{
      ad: 'Corte vertical', resim: '../img/fizik/21b-elektrot.webp', en: 1024, boy: 765,
      noktalar: [
        { x: 500, y: 170, ad: 'Conector de botón metálico', metin: 'La conexión con el cable del ECG se establece mediante un disco de plata/cloruro de plata; el contacto directo entre el sudor y el metal generaría un voltaje que enmascararía la señal. [[K6 s. 351]]' },
        { x: 760, y: 340, ad: 'Soporte adhesivo', metin: 'El libro describe el electrodo como un electrodo cutáneo adhesivo; esta parte lo fija a la piel. [[K6 s. 352]]' },
        { x: 408, y: 310, ad: 'Disco de Ag/AgCl', metin: 'El disco de plata/cloruro de plata situado detrás del gel establece la conexión eléctrica con el cable. [[K6 s. 351]]' },
        { x: 510, y: 364, ad: 'Gel conductor de AgCl', metin: 'El gel conductor no metálico, de consistencia blanda, se adapta a la piel y evita la reacción entre el sudor y el metal. [[K6 s. 351]]' },
        { x: 230, y: 397, ad: 'Superficie cutánea', metin: 'Presenta una resistencia eléctrica elevada; por ello las señales celulares se atenúan de forma marcada en la superficie de la piel. [[K6 s. 352]]' },
        { x: 230, y: 475, ad: 'Tejido subyacente', metin: 'Los tejidos intermedios también atenúan la señal que llega a la superficie, pero la mayor parte de la resistencia corresponde a la piel. [[K6 s. 352–353]]' },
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
    baslik: 'Proyección del vector cardiaco en las tres derivaciones bipolares',
    vb: [640, 255], vbDar: [360, 415],
    param: [{ id: 'aci', ad: 'Ángulo del vector cardiaco', min: -90, max: 180, adim: 15, deger: 60, birim: '°' }],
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
    metin: ({ aci }) => `El vector apunta a ${aci}°. El signo de los trazos depende de la dirección de medida y su altura, de la proyección del vector unitario en esa dirección. [[K6 s. 353–354]]`,
  });

  VIZ.fk21b_emg = (el) => SEKIL.sahne(el, {
    baslik: 'Del nervio motor a la fibra muscular y al electrodo de registro', vb: [640, 244], vbDar: [360, 342], hareket: true,
    secenek: sec('kip', 'Vista', [ ['yuzey', 'EMG superficial'], ['igne', 'EMG intramuscular'], ['devre', 'Nervio y unidad motora'] ]),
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
          + kontur(S, 'M178 43 C177 15 224 41 235 15', 'muted', 'none', 3) + S.t(22, 34, 'Electrodo cutáneo', { c: 'b' });
      } else if (kip === 'igne') {
        s += kontur(S, 'M224 33 L228 36 167 146Z', 'ink', 'paper')
          + kontur(S, 'M217 35 L235 9 248 17 229 43Z', 'basic', 'basic-soft')
          + S.t(24, 35, 'Electrodo de aguja', { c: 'b' });
      } else {
        s += S.t(14, 37, 'Nervio motor', { c: 'b', renk: 'basic' })
          + S.t(144, 211, 'Unión neuromuscular', kucuk)
          + S.cizgi([ [151, 191], [140, 178], [131, 152] ], { renk: 'muted', w: 1 });
      }
      const x = S.dar ? 32 : 357, y = S.dar ? 280 : 130, w = S.w - x - 32;
      return s + '</g>' + S.t(x, y - 43, 'Potencial de unidad motora', { c: 'b' })
        + zemin(S, x, y - 31, w, 62)
        + iz(S, x, y, w, 25, u => qrs((u * 3 + t * 0.48) % 1), 'clin');
    },
    metin: ({ kip }) => ({
      yuzey: 'El registro del electrodo sobre la piel está influido por la temperatura local y la fisiología. [[K6 s. 357]]',
      igne: 'El electrodo está dentro del músculo. Cuantas más fibras se activan a la vez, mayor es la espiga registrada. [[K6 s. 357]]',
      devre: 'Al estudiar juntos la conducción del nervio motor y la respuesta muscular, el problema puede situarse en el nervio, en la unión o en la unidad motora. [[K6 s. 357]]',
    })[kip],
  });
  // 4) EEG frekans bantları ve burst supresyon
  VIZ.fk21b_eeg = (el) => SEKIL.sahne(el, {
    baslik: 'Bandas de frecuencia del EEG y profundidad anestésica (brote-supresión)',
    vb: [640, 240], vbDar: [360, 260],
    secenek: sec('bant', 'Banda / Estado', [
      ['delta', 'δ (0,5–4 Hz)'],
      ['theta', 'θ (4–8 Hz)'],
      ['alpha', 'α (8–13 Hz)'],
      ['beta', 'β (13–22 Hz)'],
      ['gamma', 'γ (22–30 Hz)'],
      ['burst', 'Brote-supresión'],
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
        + S.t(S.w / 2, 186, burst ? 'Descarga y supresión' : 'Centro de banda ' + String(f).replace('.', ',') + ' Hz · ventana de un segundo', orta)
        + S.t(S.w / 2, 213, 'Amplitud esquemática', kucuk);
    },
    metin: ({ bant }) => ({
      delta: 'Delta (0,5–4 Hz): ondas de gran amplitud; en el adulto pueden indicar sueño de ondas lentas, atención sostenida o una lesión subcortical. [[K6 s. 358]]',
      theta: 'Theta (4–8 Hz): se registra lejos de las regiones relacionadas con la tarea; se asocia con somnolencia y reposo. [[K6 s. 358]]',
      alpha: 'Alfa (8–13 Hz): bilateral en la región posterior (mayor en el lado dominante); aparece en la relajación, con los ojos cerrados y en el coma. [[K6 s. 358]]',
      beta: 'Beta (13–22 Hz): simétrica y de baja amplitud; aparece en la vigilia, la concentración activa y la ansiedad. [[K6 s. 358]]',
      gamma: 'Gamma (22–30 Hz): corteza somatosensorial; se asocia con la evocación de la memoria a corto plazo y la percepción multisensorial. [[K6 s. 358]]',
      burst: 'En la anestesia profunda, las descargas de gran amplitud pueden quedar suprimidas. [[K6 s. 358]] El libro relaciona este patrón con la tasa metabólica cerebral más baja. [[K6 s. 358]]',
    })[bant],
  });

  // 5) Kalıcı kalp pili ve aktif/pasif fiksasyon uçları (SEKIL.cizim)
  VIZ.fk21b_pil = (el) => SEKIL.cizim(el, {
    baslik: 'Componentes del marcapasos permanente y mecanismos de fijación del cable',
    giris: 'Toque el generador, la carcasa, el cable y los dos mecanismos de fijación de las puntas que se muestran debajo. [[K6 s. 360–361]]',
    gorunumler: [{
      ad: 'Sistema y puntas', resim: '../img/fizik/21b-pil.webp', en: 1024, boy: 1024,
      noktalar: [
        { x: 430, y: 325, ad: 'Generador de impulsos de titanio', metin: 'El generador suele colocarse en la fascia prepectoral y su carcasa hermética suele contener una pila de yoduro de litio. [[K6 s. 360]]' },
        { x: 430, y: 108, ad: 'Cabezal y pin de conexión', metin: 'El pin de conexión del cable flexible aislado se acopla desde aquí al canal auricular o ventricular del generador. [[K6 s. 360–361]]' },
        { x: 834, y: 320, ad: 'Cable flexible aislado', metin: 'Se extiende desde la vena subclavia hasta las cavidades cardiacas derechas; conduce la señal detectada al generador y el impulso de estimulación al corazón. [[K6 s. 360–361]]' },
        { x: 508, y: 590, ad: 'Punta del electrodo (EGM)', metin: 'La despolarización del miocardio próximo al electrodo en contacto con la superficie cardiaca se refleja en el EGM. [[K6 s. 360–362]]' },
        { x: 328, y: 776, ad: 'Fijación activa (sacacorchos)', metin: 'Punta en forma de sacacorchos que se enrosca en la superficie cardiaca; puede usarse tanto en sistemas unipolares como bipolares. [[K6 s. 361]]' },
        { x: 710, y: 767, ad: 'Fijación pasiva (aletas)', metin: 'Se sujeta a la superficie cardiaca con pequeñas aletas, como el ancla de un barco; puede ser unipolar o bipolar. [[K6 s. 361]]' },
      ],
    }],
  });

  VIZ.fk21b_mod = (el) => SEKIL.sahne(el, {
    baslik: 'Actividad cardiaca y salida ventricular del marcapasos', vb: [640, 278], vbDar: [360, 278],
    secenek: sec('mod', 'Modo', [ ['voo', 'VOO'], ['vvi', 'VVI'], ['ddd', 'DDD'] ]),
    param: [{ id: 'atim', ad: 'Latido ventricular intrínseco (0 = ausente, 1 = presente)', min: 0, max: 1, adim: 1, deger: 1 }],
    ciz(S, t, { mod, atim }) {
      const x = 24, w = S.w - 48, bas = 0.22, oz = 0.53, son = 0.78;
      const X = u => x + w * u;
      const darbe = mod === 'voo' || !atim;
      let s = S.t(x, 23, mod === 'ddd' ? 'Evento auricular' : mod === 'voo' ? 'Intervalo fijo de estímulo' : 'Intervalo de espera ventricular', { c: 'b' })
        + S.cizgi([ [X(bas), 47], [X(bas), 38], [X(son), 38], [X(son), 47] ], { renk: 'muted' })
        + S.t(X((bas + son) / 2), 62, mod === 'ddd' ? 'Retraso AV' : 'Intervalo programado', kucuk)
        + S.t(x, 93, 'Actividad cardiaca', { c: 'b', renk: 'clin' }) + zemin(S, x, 102, w, 56);
      const vent = (u, pos) => qrs(4 * (u - pos) + 0.46);
      s += iz(S, x, 135, w, 28, u =>
        (mod === 'ddd' ? 0.28 * tepe(u, bas, 0.022) : vent(u, bas))
        + (atim ? vent(u, oz) : 0) + (darbe ? vent(u, son + 0.012) : 0), 'clin', 640)
        + S.t(x, 185, 'Salida ventricular del marcapasos', { c: 'b', renk: 'basic' }) + zemin(S, x, 194, w, 44);
      const pulse = u => [ [X(u), 229], [X(u), 201], [X(u + 0.009), 201], [X(u + 0.009), 229] ];
      const pts = [ [x, 229] ];
      if (mod === 'voo') pts.push(...pulse(bas));
      if (darbe) pts.push(...pulse(son));
      pts.push([X(1), 229]);
      return s + S.cizgi(pts, { renk: 'basic', w: 2.5 })
        + S.t(X(1), 262, 'Tiempo →', { a: 'end', c: 'k' });
    },
    metin: ({ mod, atim }) => {
      if (mod === 'voo') return 'El VOO estimula el ventrículo según su propio programa. Un latido intercurrente no modifica el momento del impulso. [[K6 s. 362]]';
      if (mod === 'vvi') return atim ? 'El VVI detecta el latido ventricular intercurrente e inhibe el impulso previsto. [[K6 s. 362]]' : 'El VVI estimula el ventrículo cuando se agota el intervalo de espera. [[K6 s. 362]]';
      return atim ? 'El DDD, tras un evento auricular, detecta la respuesta propia del ventrículo e inhibe el impulso ventricular. [[K6 s. 362]]' : 'El DDD estimula el ventrículo cuando se agota el retraso AV tras un evento auricular. [[K6 s. 362]]';
    },
  });

  // Diferansiyel giriş ve Wilson terminali, elektrik devresi sembolleriyle.
  VIZ.fk21b_referans = (el) => SEKIL.sahne(el, {
    baslik: 'Las dos entradas del amplificador del ECG', vb: [460, 222], vbDar: [360, 222],
    secenek: sec('der', 'Medición', [ ['v', 'V1–V6'], ['i', 'I'], ['ii', 'II'], ['iii', 'III'] ]),
    ciz(S, t, { der }) {
      const cx = S.w / 2;
      let s = kontur(S, `M${cx - 40} 129 L${cx + 40} 129 L${cx} 184Z`, 'ink', 'chip')
        + S.t(cx - 23, 150, '−', orta) + S.t(cx + 22, 150, '+', orta)
        + S.cizgi([ [cx, 184], [cx, 194] ], { renk: 'ink' }) + S.t(cx, 214, 'Salida del ECG', orta);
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
        + S.t(pos, 25, v ? 'Tórax' : der === 'i' ? 'LA' : 'LL', orta) + S.daire(pos, 39, 4, { renk: 'clin' })
        + S.cizgi([ [pos, 44], [pos, 112], [cx + 22, 112], [cx + 22, 129] ], { renk: 'clin' });
    },
    metin: ({ der }) => der === 'v' ? 'Tres resistencias iguales se unen en el terminal de Wilson. El voltaje del electrodo torácico se mide respecto a este punto común. [[K6 s. 354–356]]' : 'El amplificador mide la diferencia de potencial entre dos electrodos de las extremidades. [[K6 s. 354]]',
  });

  VIZ.fk21b_filtre = (el) => SEKIL.grafik(el, {
    baslik: 'Interferencias y filtrado sobre el mismo trazado de ECG', vb: [640, 290], vbDar: [360, 280],
    x: { min: 0, max: 1, ad: 'Tiempo (s)', adimlar: [0, 0.5, 1] },
    y: { min: -1, max: 3, ad: 'Amplitud relativa' },
    secenek: sec('kaynak', 'Ruido', [ ['solunum', 'Respiración'], ['kas', 'Movimiento muscular'], ['sebeke', 'Red'] ]),
    egriler: [],
    ek(S, { kaynak }, X, Y) {
      const noise = u => {
        if (kaynak === 'solunum') return 0.36 * Math.sin(2 * Math.PI * (0.7 * u - 0.12));
        if (kaynak === 'sebeke') return 0.21 * Math.sin(2 * Math.PI * 50 * u);
        return 0.15 * (Math.sin(111 * u) + Math.sin(197 * u)) * tepe(u, 0.57, 0.20);
      };
      const ekg = u => qrs(u) + 0.13 * tepe(u, 0.28, 0.044) + 0.26 * tepe(u, 0.72, 0.085);
      const satir = (y, katsayi, renk) => iz(S, X(0), Y(y), X(1) - X(0), Y(0) - Y(1), u => ekg(u) + katsayi * noise(u), renk, 512);
      return S.t(X(0.025), Y(2.73), 'Registro bruto', { c: 'b', renk: 'clin' }) + satir(1.62, 1, 'clin')
        + S.t(X(0.025), Y(0.85), kaynak === 'solunum' ? 'Paso alto' : 'Paso bajo', { c: 'b', renk: 'basic' })
        + satir(-0.30, 0.12, 'basic');
    },
    okuma: ({ kaynak }) => kaynak === 'solunum' ? 'Ambos trazados muestran el mismo latido. El filtro de paso alto reduce, en el trazado inferior, la desviación de la línea de base debida a la respiración. [[K6 s. 356]]' : `El filtro de paso bajo atenúa el componente ${kaynak === 'kas' ? 'irregular procedente del movimiento muscular' : 'de 50 Hz procedente de la red eléctrica'}. [[K6 s. 356]]`,
  });

  // Tam sayılı frekanslar bir saniyelik epokta Fourier kutularına denk gelir.
  // Sinüslerin göreli güçleri genliklerinin karesiyle orantılıdır.
  const frekanslar = [2, 6, 10, 18, 26];
  function genlikler(k) {
    const u = k / 5;
    return [0.12 + 0.63 * u, 0.24 + 0.16 * u, 0.85 - 0.70 * u, 0.32 - 0.20 * u, 0.14 - 0.08 * u];
  }
  VIZ.fk21b_spektrum = (el) => SEKIL.sahne(el, {
    baslik: 'Forma de onda y potencia relativa de una época de EEG', vb: [640, 310], vbDar: [360, 322],
    param: [{ id: 'epok', ad: 'Época elegida', min: 1, max: 6, adim: 1, deger: 1 }],
    ciz(S, t, { epok }) {
      const x = 32, w = S.w - 64, amplitudes = genlikler(epok - 1);
      let s = S.t(x, 23, 'Época elegida · EEG', { c: 'b', renk: 'accent' }) + zemin(S, x, 34, w, 54)
        + iz(S, x, 62, w, 17, u => amplitudes.reduce((v, a, i) => v + a * Math.sin(2 * Math.PI * frekanslar[i] * u), 0), 'accent')
        + S.t(S.w - 30, 108, 'Tiempo →', { a: 'end', c: 'k' }) + S.t(x, 137, 'Potencia rel. ↑', { c: 'b' });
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
      return s + S.t(x + width / 2, base + 44, 'Frecuencia (Hz)', orta)
        + S.t(S.w - 18, 161, 'Número de época ↗', { a: 'end', c: 'k' });
    },
    metin: ({ epok }) => `Arriba se ve el registro esquemático del EEG de la época ${epok} y abajo el espectro en color de esa misma época. La altura de las líneas es la potencia relativa de esa frecuencia. [[K6 s. 359]]`,
  });

  VIZ.fk21b_yol = (el) => SEKIL.sahne(el, {
    baslik: 'Vías de estimulación a través de la pared torácica, el ventrículo derecho y el epicardio',
    vb: [480, 266], vbDar: [360, 266], hareket: true,
    secenek: sec('yol', 'Vía', [ ['ven', 'Transvenosa'], ['ped', 'Externa'], ['epi', 'Epicárdica'] ]),
    ciz(S, t, { yol }) {
      const dx = (S.w - 300) / 2;
      let s = `<g transform="translate(${dx} 6)">` + gogus(S)
        + kontur(S, 'M99 18 L107 18 Q105 48 113 58 Q121 73 119 93 L110 96 Q112 75 105 64 Q98 49 99 18Z', 'basic', 'basic-soft', 1.3) + kalp(S);
      let route, label;
      if (yol === 'ven') {
        route = [ [39, 32], [55, 29], [74, 18], [91, 14], [102, 21], [103, 45], [108, 60], [115, 77], [115, 99], [117, 111], [121, 125], [136, 141] ];
        label = 'Ventrículo derecho';
      } else if (yol === 'epi') {
        route = [ [39, 32], [37, 56], [24, 90], [33, 139], [71, 163], [109, 169], [135, 154] ];
        label = 'Epicardio';
      } else {
        route = [ [70, 85], [94, 99], [118, 113], [141, 127], [174, 146] ];
        for (const [x, y] of [route[0], route[route.length - 1]]) {
          s += `<g transform="translate(${x} ${y}) rotate(-18)">` + S.kutu(-17, -23, 34, 46, { renk: 'basic', dolgu: 'basic-soft', r: 9 })
            + S.kutu(-11, -17, 22, 34, { renk: 'basic', dolgu: 'paper', r: 6 }) + '</g>';
        }
        s += kontur(S, 'M39 32 Q53 34 70 85 M39 32 Q6 124 59 174 T174 146', 'muted');
        label = 'Parches torácicos';
      }
      const end = route[route.length - 1];
      s += S.cizgi(route, { renk: 'accent', w: 2.5, kesik: yol === 'ped' }) + S.akis(route, t, { n: 2, r: 3, renk: 'accent' })
        + S.kutu(5, 6, 37, 43, { renk: 'ink', dolgu: 'chip', r: 5 })
        + S.kutu(10, 12, 27, 13, { renk: 'basic', dolgu: 'basic-soft', r: 2 }) + S.daire(23, 36, 4, { renk: 'muted' })
        + S.cizgi([end, [206, end[1] + 14], [240, end[1] + 14]], { renk: 'muted', w: 1 })
        + S.daire(end[0], end[1], 3, { renk: 'accent', dolgu: 'accent' })
        + S.t(243, end[1] + 34, label, kucuk);
      return s + '</g>' + S.t(S.w / 2, 247, 'Vista anterior', kucuk);
    },
    metin: ({ yol }) => ({
      ven: 'En el ejemplo, el cable entra por la vena yugular interna derecha, atraviesa la aurícula derecha y llega al ventrículo derecho. [[K6 s. 362–363]]',
      ped: 'Los parches están sobre la pared torácica. El estímulo provoca contracción tanto del corazón como de los músculos del tórax. [[K6 s. 363]]',
      epi: 'El cable se fija a la superficie externa del corazón. Esta vía se usa habitualmente justo después de la cirugía cardiaca. [[K6 s. 363]]',
    })[yol],
  });
})();
