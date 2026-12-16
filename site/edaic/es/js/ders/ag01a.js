(function () {
  'use strict';
  const VIZ = window.VIZ;

  function path(S, d, fill, stroke = 'muted', width = 1.6) {
    return `<path d="${d}" fill="${S.renk(fill)}" stroke="${S.renk(stroke)}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  function label(S, x, y, text) {
    return S.t(x, y, text, { a: 'middle', c: 'b' });
  }
  function scene(el, title, choices, captions, height, draw, moving = true) {
    return SEKIL.sahne(el, {
      baslik: title, vb: [440, height + 12], vbDar: [360, height],
      hareket: moving,
      secenek: { id: 'tip', ad: title, liste: choices.map((ad, i) => ({ ad, d: String(i) })) },
      ciz: (S, t, p) => `<g transform="translate(${(S.w - 360) / 2} ${S.dar ? 0 : 6})">${draw(S, t, +p.tip)}</g>`,
      metin: p => captions[p.tip],
    });
  }

  function decision(el, title, question, outcomes) {
    return SEKIL.adim(el, {
      baslik: title, vb: [440, 236], vbDar: [360, 236], oto: false,
      adimlar: outcomes.map((item, i) => ({
        ad: item.ad, metin: item.metin,
        ciz: S => {
          const mid = S.w / 2;
          let out = path(S, `M${mid} 10 l105 54 -105 54 -105 -54 Z`, 'basic-soft', 'basic', 2)
            + label(S, mid, 61, question);
          outcomes.forEach((branch, k) => {
            const x = mid + (k ? 85 : -85);
            const color = k === i ? 'accent' : 'muted';
            out += S.ok([ [mid + (k ? 70 : -70), 82], [x, 99], [x, 163] ], { renk: color, w: k === i ? 3 : 1.6 })
              + S.t(x + (k ? 10 : -10), 137, k ? 'No' : 'Sí', { a: k ? 'start' : 'end', renk: color })
              + S.kutu(x - 80, 166, 160, 56, { yazi: branch.action, dolgu: k === i ? 'accent-soft' : 'paper', renk: color });
          });
          return out;
        },
      })),
    });
  }
  VIZ.ag01a_basvuru = el => decision(el, 'Curso con medidas conservadoras', ['¿El dolor', 'ha remitido?'], [
    { ad: 'Hay respuesta', action: ['Vigilar la respuesta', 'al tratamiento'], metin: 'Tras el diagnóstico, en la mayoría de los pacientes las medidas conservadoras alivian el dolor. [[K7 s. 1967]]' },
    { ad: 'El dolor persiste', action: ['Reevaluar', 'la causa'], metin: 'Si el dolor persiste, puede ser útil la valoración por un especialista. Algunos pacientes tienen indicación quirúrgica. [[K7 s. 1967]]' },
  ]);

  // Dallanmış serbest uçlar ve kesintili miyelin kılıfları.
  function endings(S) {
    return path(S, 'M15 78 Q31 82 45 100 T78 109 M21 99 Q44 94 54 108 M24 133 Q45 127 54 112 L78 109 M36 142 Q44 130 49 125', 'none', 'basic', 3);
  }
  function sheath(S, x, y) {
    return path(S, `M${x} ${y - 6} q5 -7 12 -5 l17 1 q5 1 5 10 t-6 10 l-18 0 q-10 0 -10 -10 Z`, 'basic-soft', 'basic')
      + path(S, `M${x + 6} ${y - 8} q-5 8 0 16 m5 -16 q-5 8 0 16`, 'none', 'basic', 1);
  }
  VIZ.ag01a_sinif = el => scene(el, 'Aferente primaria', ['Fibra Aδ', 'Fibra C'], [
    'La fibra Aδ, con una fina vaina de mielina, transporta el dolor agudo y bien localizado que se percibe primero. [[K7 s. 1984]]',
    'La fibra C, amielínica, transporta el dolor sordo y peor localizado, de inicio más tardío. [[K7 s. 1984]]',
  ], 172, (S, t, i) => {
    const axis = [ [70, 110], [330, 110] ];
    let out = endings(S) + S.cizgi(axis, { renk: 'basic', w: i ? 3 : 6 });
    if (!i) for (let x = 82; x < 312; x += 44) out += sheath(S, x, 110);
    return out + S.akis(axis, t, { n: 1, hiz: i ? .23 : .63, renk: 'accent' })
      + label(S, 204, 42, i ? 'Axón amielínico' : 'Axón con mielina fina')
      + path(S, 'M204 51 L204 86', 'none', 'muted', 1)
      + S.t(10, 163, 'Terminaciones nerviosas libres', { c: 'k' });
  });

  VIZ.ag01a_kaynak = el => SEKIL.cizim(el, {
    baslik: 'Corte de pared abdominal e intestino', giris: 'Siga de fuera adentro la piel, el músculo y la membrana parietal. Seleccione la pared intestinal y compare el dolor de esas estructuras con el dolor visceral. [[K7 s. 1971–1972]]',
    gorunumler: [{ ad: 'Corte de pared abdominal', resim: '../img/agri/01a-karin-duvari.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 444, y: 112, ad: 'Piel', metin: AG01A_DALLAR.kaynak[0].metin + ' El dolor puede localizarse con precisión. [[K7 s. 1971]]' },
        { x: 396, y: 328, ad: 'Músculo abdominal', metin: AG01A_DALLAR.kaynak[1].metin },
        { x: 595, y: 371, ad: 'Peritoneo parietal', metin: AG01A_DALLAR.kaynak[3].metin },
        { x: 626, y: 527, ad: 'Pared intestinal', metin: 'El dolor visceral verdadero suele ser sordo y difuso, y puede sentirse en la línea media. [[K7 s. 1972]] ' + AG01A_DALLAR.kaynak[2].metin },
      ],
    }],
  });
  VIZ.ag01a_yansima = el => SEKIL.cizim(el, {
    baslik: 'Diafragma y zonas de dolor referido', giris: 'En la vista anterior, relacione el centro con el hombro y, después, la periferia muscular con la pared torácica o abdominal superior. [[K7 s. 1972–1973]]',
    gorunumler: [{ ad: 'Anterior', resim: '../img/agri/01a-diyafram.webp', en: 1024, boy: 732, noktalar: [
      { x: 507, y: 480, ad: 'Superficie parietal central', metin: 'El dolor originado en la pleura o el peritoneo que recubren el centro puede referirse al cuello y al hombro. [[K7 s. 1972]]' },
      { x: 279, y: 151, ad: 'Cuello y hombro', metin: 'El equivalente cutáneo del dolor referido desde la superficie central es C4. [[K7 s. 1973]]' },
      { x: 664, y: 532, ad: 'Superficie parietal periférica', metin: 'El dolor de la superficie parietal periférica puede notarse en la pared torácica o en la parte superior de la pared abdominal. [[K7 s. 1972]]' },
      { x: 652, y: 637, ad: 'Pared abdominal superior', metin: 'Si el paciente señala aquí el dolor, el origen puede estar en la periferia del diafragma. [[K7 s. 1972]]' },
    ] }],
  });

  VIZ.ag01a_kronik = el => scene(el, 'Dos posibles orígenes en la periferia', AG01A_DALLAR.kronik.map(d => d.ad),
    AG01A_DALLAR.kronik.map(d => d.metin), 194, (S, t, i) => {
      const tissue = i !== 1, lesion = i !== 0;
      let out = path(S, 'M5 67 Q28 55 48 63 T80 65 L78 138 Q65 150 47 143 T6 146 Z', 'clin-soft', 'clin')
        + path(S, 'M5 67 Q28 55 48 63 T80 65 L80 73 Q72 80 65 74 T51 74 Q44 80 37 73 T21 72 Q13 78 5 76 Z', 'clin', 'clin', 1)
        + path(S, 'M9 134 q9 -8 20 -3 m11 4 q14 -8 27 -3 M14 118 q8 -5 17 -4 M50 87 q12 -6 21 -2', 'none', 'clin', 1)
        + endings(S) + path(S, 'M71 110 Q131 110 162 109 T338 110', 'none', 'basic', 4);
      for (const x of [92, 134, 223, 265]) out += sheath(S, x, 110);
      if (lesion) out += path(S, 'M176 94 l10 11 4 -8 8 14 -10 -3 -3 9 Z', 'crit', 'crit');
      if (tissue) out += S.akis([ [23, 79], [43, 96], [59, 108], [78, 110], [337, 110] ], t, { n: 2, renk: 'clin' });
      if (lesion) out += S.akis([ [190, 110], [337, 110] ], t, { n: 2, renk: 'accent', hiz: .36 });
      return out + label(S, 47, 44, 'Tejido') + label(S, 210, 44, 'Nervio periférico')
        + S.t(180, 179, ['Activación de la terminación tisular', 'Actividad en lesión nerviosa', 'Ambos orígenes a la vez'][i], { a: 'middle', c: 'b' });
    });

  // Enine kesit, arka boynuzlar yukarıda ve ön median fissür aşağıda.
  function cord(S) {
    return path(S, 'M179 53 C147 31 95 47 80 83 C61 126 81 173 123 187 Q152 197 174 191 L180 163 L186 191 C238 201 282 171 285 130 C293 70 245 29 188 49 L180 62 Z', 'basic-soft', 'basic', 2.3)
      + path(S, 'M111 61 Q131 68 147 94 C159 110 169 114 180 113 Q198 115 213 92 Q232 65 248 59 Q241 79 228 100 Q222 112 243 115 Q223 121 232 138 Q253 163 233 169 Q213 173 200 151 Q192 135 180 134 Q165 134 156 152 Q140 176 122 166 Q108 158 125 138 Q136 122 115 116 Q136 112 126 94 Z', 'clin-soft', 'clin', 1.8)
      + S.daire(180, 124, 3.5, { dolgu: 'paper', renk: 'clin' });
  }

  VIZ.ag01a_lif = el => scene(el, 'Terminaciones de las fibras en el asta posterior', AG01A_DALLAR.lif.map(d => d.ad),
    AG01A_DALLAR.lif.map(d => d.metin + ' El trazo continuo indica la aferencia predominante y el discontinuo, la menos frecuente. [[K7 s. 1981]]'), 231, (S, t, i) => {
      const targets = { I: [117, 67], II: [124, 76], V: [142, 103], X: [174, 123] };
      const primary = [ ['I', 'II'], ['I', 'V'], ['V'] ][i];
      const secondary = ['V', 'X', 'I'][i];
      let out = cord(S) + label(S, 180, 22, 'Post.') + label(S, 180, 219, 'Ant.');
      for (const name of [...primary, secondary]) {
        const [x, y] = targets[name], weak = name === secondary;
        const route = [ [17, 53], [46, 50], [72, 54], [96, 62], [x, y] ];
        out += S.cizgi(route, { renk: weak ? 'muted' : 'accent', w: weak ? 1.8 : 3, kesik: weak });
        if (!weak) out += S.akis(route, t, { n: 1, r: 3.5 });
        out += S.daire(x, y, 3, { dolgu: weak ? 'muted' : 'accent' });
      }
      const rows = { I: 49, II: 73, V: 100, X: 131 };
      for (const name of [...primary, secondary]) {
        const [x, y] = targets[name], row = rows[name];
        out += S.cizgi([ [x + 4, y], [x + 25, row], [304, row] ], { renk: 'muted', w: 1 })
          + S.t(312, row + 5, name, { c: 'b' });
      }
      return out;
    });

  VIZ.ag01a_hedef = el => scene(el, 'Nivel medular', ['Sacro', 'Lumbar', 'Torácico', 'Cervical'],
    ['Sacro', 'Lumbar', 'Torácico', 'Cervical'].map((ad, i) => ad + ': en el sistema espinotalámico, las fibras se sitúan ' +
      ['más lateralmente', 'medialmente a las fibras sacras', 'medialmente a las fibras lumbares', 'más medialmente'][i] +
      ', y en la columna posterior ' + ['más medialmente', 'lateralmente a las fibras sacras', 'lateralmente a las fibras lumbares', 'más lateralmente'][i] + '. [[K7 s. 1983]]'), 252, (S, t, i) => {
      let out = cord(S);
      // Sağ yarıda arka kolon kamaları ve anterolateral traktus bantları.
      for (let k = 0; k < 4; k++) {
        const col = i === k ? 'accent' : 'line', x = 184 + 11 * k, y = 54 - Math.min(k, 2) * 2;
        out += path(S, `M${x} ${y} l9 -1 Q${x + 8} 72 188 105 Z`, col, 'paper', 1);
        const xx = 263 - k * 4.5, yy = 157 - k * 2.8;
        out += path(S, `M${xx} ${yy} q8 -5 12 -17 l-3 12 q-4 11 -14 18 Z`, col, 'muted', .8);
      }
      return out + S.t(15, 22, 'Columna posterior', { c: 'b' }) + S.cizgi([ [101, 23], [145, 23], [197, 56] ], { renk: 'muted', w: 1 })
        + S.cizgi([ [253, 158], [288, 194], [320, 194] ], { renk: 'muted', w: 1 })
        + S.t(346, 215, 'Tracto espinotalámico', { a: 'end', c: 'b' })
        + label(S, 180, 244, ['S · Sacro', 'L · Lumbar', 'T · Torácico', 'C · Cervical'][i]);
    }, false);

  VIZ.ag01a_yol = el => scene(el, 'Vía del dolor de tres neuronas', AG01A_DALLAR.yol.map(d => d.ad),
    AG01A_DALLAR.yol.map(d => d.metin), 325, (S, t, i) => {
      // Koronal beyin ve aksiyel omurilik ayrı düzlemlerde gösterilir.
      let out = path(S, 'M201 34 Q195 16 175 20 Q162 11 148 25 Q125 24 121 45 Q103 53 114 73 Q111 92 134 96 Q144 111 167 104 Q177 120 195 111 L200 129 L209 129 L215 110 Q234 115 247 100 Q272 105 279 83 Q295 71 283 54 Q285 36 265 31 Q254 14 235 20 Q215 9 205 30 L203 71 Z', 'clin-soft', 'clin', 2);
      out += path(S, 'M132 43 q17 0 15 -13 M120 63 q19 4 18 16 M158 37 q9 7 4 15 M252 34 q-10 10 -5 18 M277 62 q-17 1 -19 15 M221 30 q6 12 0 18 M164 88 q12 -9 6 -19 M231 90 q-4 -13 4 -23', 'none', 'clin', 1.4)
        + path(S, 'M212 75 q8 -12 19 -4 q8 10 -4 18 q-13 6 -15 -5 Z', 'basic-soft', 'basic')
        + '<g transform="translate(30 162) scale(.83)">' + cord(S) + '</g>'
        + path(S, 'M22 207 Q38 201 46 208 Q53 213 64 213 M27 218 Q39 210 47 209 M33 199 Q44 200 50 209', 'none', 'basic', 2)
        + path(S, 'M65 214 Q73 202 83 204 Q97 207 100 216 Q87 224 72 220 Z', 'basic-soft', 'basic');
      out += path(S, 'M80 208 q4 -3 8 0 q4 4 -1 6 l-3 1 0 3 -2 0 0 -4 q-5 -1 -2 -6 Z', 'basic', 'basic', 1);
      const routes = [
        [ [26, 207], [48, 209], [71, 217], [84, 218], [106, 212], [124, 221], [135, 232] ],
        [ [135, 232], [147, 250], [167, 276], [186, 280], [222, 281], [243, 265], [243, 158], [230, 109], [224, 79] ],
        [ [224, 79], [239, 70], [247, 54], [252, 39], [258, 26] ],
      ];
      routes.forEach((route, k) => {
        out += S.ok(route, { renk: k === i ? 'accent' : 'muted', w: k === i ? 3.2 : 1.4 });
        if (k === i) out += S.akis(route, t, { n: 2, r: 4 });
      });
      const names = [
        [64, 183, 'Ganglio espinal'], [59, 309, 'Comisura anterior'], [66, 69, 'Tálamo'],
      ];
      const targets = [ [82, 204], [182, 280], [220, 78] ];
      for (const k of [0, 1, 2]) {
        const [x, y, name] = names[k];
        out += S.cizgi([ [x, k === 1 ? y - 16 : y + 4], targets[k] ], { renk: 'muted', w: 1 }) + label(S, x, y, name);
      }
      return out + S.t(346, 19, 'Corteza', { a: 'end', c: 'k' })
        + S.cizgi([ [302, 21], [279, 21], [259, 26] ], { renk: 'muted', w: 1 });
    });

  VIZ.ag01a_ipuclari = el => decision(el, 'Síndrome de dolor regional complejo', ['¿Hay lesión nerviosa', 'documentada?'], [
    { ad: 'Documentada', action: ['Tipo 2', 'Causalgia'], metin: 'Si en el síndrome de dolor regional complejo hay lesión nerviosa documentada, se clasifica como tipo 2. [[K7 s. 1965–1966]]' },
    { ad: 'No documentada', action: ['Tipo 1', 'DSR'], metin: 'Si no hay lesión nerviosa documentada, se clasifica como tipo 1. Su antiguo nombre es distrofia simpática refleja. [[K7 s. 1965–1966]]' },
  ]);
  VIZ.ag01a_korteks = (el) => SEKIL.cizim(el, {
    baslik: 'Hemisferio izq. · cara lateral', giris: 'En el hemisferio, cuyo polo frontal se muestra a la izquierda, seleccione la circunvolución coloreada y la situada por delante de ella. [[K7 s. 1977]]',
    gorunumler: [{ ad: 'Lateral izq.', resim: '../img/agri/01a-korteks.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 549, y: 217, ad: 'Giro poscentral', metin: 'Esta circunvolución del lóbulo parietal alberga el área somatosensitiva primaria. [[K7 s. 1977]]' },
        { x: 480, y: 217, ad: 'Giro precentral', metin: 'Es la circunvolución situada por delante de la poscentral coloreada. En esta imagen el libro solo nombra la circunvolución poscentral como área sensitiva primaria. [[K7 s. 1977]]' },
        { x: 570, y: 106, ad: 'Surco central', metin: 'Es el surco entre las dos circunvoluciones vecinas. La representación sensitiva está sobre la circunvolución poscentral, no en el surco mismo. [[K7 s. 1977]]' },
      ],
    }],
  });
})();
