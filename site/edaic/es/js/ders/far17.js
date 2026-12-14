(function () {
  'use strict';

  // Aynı iki görünümü masaüstünde yan yana, telefonda alt alta yerleştir.
  function pair(S, left, right) {
    return S.dar ? group(16, 0, left) + group(16, 178, right)
      : group(8, 0, left) + group(326, 0, right);
  }
  function group(x, y, body) {
    return '<g transform="translate(' + x + ' ' + y + ')">' + body + '</g>';
  }
  function path(S, d, stroke, fill = 'none', width = 2) {
    return '<path d="' + d + '" stroke="' + S.renk(stroke) + '" fill="' + S.renk(fill)
      + '" stroke-width="' + width + '" stroke-linejoin="round" stroke-linecap="round"/>';
  }
  const label = (S, x, y, name) => S.t(x, y, name, { a: 'middle', c: 'b' });
  const dot = (S, x, y, r, color) => S.daire(x, y, r, { renk: color, dolgu: color, w: 1 });
  function scene(el, title, states, draw) {
    return SEKIL.sahne(el, {
      baslik: title, vb: [640, 179], vbDar: [344, 358], hareket: true,
      secenek: { id: 'mode', ad: title, liste: states.map(([d, ad]) => ({ d, ad })) },
      ciz: (S, t, p) => draw(S, t, p.mode),
      metin: p => states.find(row => row[0] === p.mode)[2],
    });
  }

  function peptide(S, x, y, count, color) {
    const points = Array.from({ length: count }, (_, i) => [x + i * 10, y + (i % 2) * 6]);
    return S.cizgi(points, { renk: color, w: 3 })
      + points.map(([px, py]) => dot(S, px, py, 4, color)).join('');
  }
  function kidney(S) {
    return path(S, 'M80 50 C49 48 30 84 38 115 C44 142 74 151 90 134 C103 119 83 114 87 99 C92 84 108 84 106 70 C105 59 93 51 80 50Z', 'basic', 'basic-soft', 3)
      + path(S, 'M49 114 Q43 82 64 66 M56 124 Q65 136 76 130 M85 96 Q74 100 69 111 M86 96 Q74 92 68 81', 'basic')
      + path(S, 'M46 57 Q52 31 74 30 Q90 34 101 49 Q78 42 65 50Z', 'clin', 'clin-soft', 3);
  }
  VIZ.a17_raas = el => scene(el, 'Conversión peptídica por renina y ECA', [
    ['renin', 'Renina', 'La renina escinde del angiotensinógeno circulante la angiotensina I, de diez aminoácidos. [[K3 s. 269]]'],
    ['ace', 'ECA', 'La ECA convierte la angiotensina I, de diez aminoácidos, en angiotensina II activa, de ocho aminoácidos, y además inactiva la bradicinina. [[K3 s. 269]]'],
    ['feedback', 'Retroalimentación', 'La angiotensina II aumenta la liberación de aldosterona de la corteza suprarrenal y suprime la liberación de renina de las células yuxtaglomerulares. [[K3 s. 270]]'],
  ], (S, t, mode) => {
    const renin = mode === 'renin';
    const drift = (1 - Math.cos(t * 1.7)) * 7;
    const precursor = path(S, 'M48 94 C28 87 40 64 59 68 Q77 43 91 67 C124 46 136 76 121 84 Q144 108 113 111 Q96 133 78 113 Q53 126 48 94Z', 'basic', 'basic-soft', 3)
      + path(S, 'M56 84 Q66 72 72 86 T90 87 T109 91', 'basic');
    const substrate = renin ? precursor + peptide(S, 119, 86, 10, 'accent') : peptide(S, 84, 86, 10, 'basic');
    let left = label(S, 150, 24, renin ? 'Angiotensinógeno' : 'Angiotensina I') + substrate;
    let right = label(S, 150, 24, renin ? 'Angiotensina I' : 'Angiotensina II')
      + (renin ? group(-12, 0, precursor) : peptide(S, 202 + drift, 86 + drift, 2, 'muted'))
      + peptide(S, (renin ? 133 : 94) + drift, 82 - drift, renin ? 10 : 8, 'accent')
      + label(S, 150, 158, renin ? 'Decapéptido' : 'Octapéptido activo');
    if (mode === 'feedback') {
      left = label(S, 150, 24, 'Angiotensina II circulante') + peptide(S, 100 + drift, 86, 8, 'accent')
        + label(S, 150, 158, 'Octapéptido activo');
      right = kidney(S) + S.cizgi([ [78, 40], [127, 40], [134, 49] ], { renk: 'clin' })
        + S.t(137, 56, 'Aldosterona ↑') + S.cizgi([ [91, 97], [132, 97] ], { renk: 'basic' }) + S.t(137, 103, 'Renina ↓');
    }
    return pair(S, left, right);
  });

  // Damarın dış konturu, kas tabakası, lümen ve akım aynı ekseni izler.
  function vessel(S, d, bore) {
    return path(S, d, 'basic', 'none', bore + 10) + path(S, d, 'basic-soft', 'none', bore + 6)
      + path(S, d, 'paper', 'none', bore);
  }
  function glomerulus(S, weak, blocked, t) {
    const input = 'M19 70 C54 70 81 72 109 83';
    const output = 'M113 104 C78 113 54 119 20 119';
    const loop = 'M108 82 C132 56 164 35 192 52 C221 73 188 119 155 118 C117 115 141 64 176 69 C221 73 225 127 184 133 C141 141 134 104 163 87 C198 68 213 101 182 116 C151 134 134 114 113 104';
    return path(S, 'M99 73 C122 26 200 19 231 56 Q248 76 246 91 Q246 102 278 96 L280 109 Q251 118 240 120 C212 157 143 162 102 121', 'clin', 'clin-soft')
      + vessel(S, input, !weak && blocked ? 18 : 13) + vessel(S, output, blocked ? 15 : weak ? 5 : 11)
      + vessel(S, 'M118 80 C103 55 140 42 161 65 S180 116 152 116 M147 80 C164 41 211 50 216 78 S203 117 183 129', 4)
      + vessel(S, loop, 5)
      + S.akis([ [22, 70], [67, 72], [109, 83] ], t, { n: weak ? 2 : 4, hiz: weak ? .22 : .4, r: 3 })
      + S.akis([ [112, 105], [76, 114], [21, 119] ], t, { n: 3, r: 2.5 })
      + S.t(9, 55, 'Aferente', { c: 'k' }) + S.t(9, 145, 'Eferente', { c: 'k' });
  }
  VIZ.a17_perfuzyon = el => scene(el, 'Perfusión renal', [
    ['low', 'Perfusión insuficiente', 'La angiotensina II mantiene la presión al contraer la arteriola eferente. Cuando el ramipril suprime este apoyo, la presión de perfusión renal desciende y puede aparecer insuficiencia renal. [[K3 s. 271]]'],
    ['normal', 'Perfusión conservada', 'Con ramipril pueden observarse vasodilatación renal y la consiguiente natriuresis. [[K3 s. 271]]'],
  ], (S, t, mode) => {
    const weak = mode === 'low';
    return pair(S, label(S, 150, 20, 'Antes de inhibir la ECA') + glomerulus(S, weak, false, t),
      label(S, 150, 20, 'Con ramipril') + glomerulus(S, weak, true, t)
      + label(S, 150, 171, weak ? 'Menor soporte de la presión' : 'Puede haber natriuresis'));
  });

  function membrane(S, y) {
    return path(S, 'M20 ' + y + ' Q150 ' + (y - 4) + ' 280 ' + y, 'basic-soft', 'none', 16)
      + [y - 8, y + 8].map(h => path(S, 'M20 ' + h + ' Q150 ' + (h - 4) + ' 280 ' + h, 'basic')).join('');
  }
  function receptor(S, x, y) {
    return group(x, y, path(S, 'M-20 -24 Q-13 -34 -9 -23 Q0 -7 9 -23 Q18 -36 22 -23 L14 12 Q11 22 5 15 L0 3 L-6 18 Q-15 24 -15 9Z', 'basic', 'basic-soft', 3));
  }
  const drug = (S, x, y) => group(x, y, path(S, 'M-8 -3 L-2 -9 L7 -6 L9 2 L1 8 L-7 5Z', 'clin', 'clin', 1));
  VIZ.a17_hedef = el => scene(el, 'Bloqueo de ECA y AT₁', [
    ['ram', 'Ramipril', 'El ramiprilato inhibe la ECA. Disminuyen la formación de angiotensina II y la degradación de bradicinina. La acumulación de bradicinina puede causar tos seca. [[K3 s. 271]]'],
    ['los', 'Losartán', 'El losartán y su metabolito activo bloquean el AT₁. La ECA sigue degradando la bradicinina. [[K3 s. 272–273]]'],
  ], (S, t, mode) => {
    const ram = mode === 'ram';
    const phase = (1 - Math.cos(t * 2)) / 2;
    const enzyme = path(S, 'M96 110 Q76 96 88 73 Q98 55 120 69 L134 83 L146 65 Q166 46 186 67 Q213 98 183 116 Q152 137 123 123Z', 'basic', 'basic-soft', 3);
    const left = label(S, 150, 22, 'ECA') + enzyme + S.t(164, 46, 'Bradicinina', { c: 'k' }) + (ram ? drug(S, 134, 71) + S.t(157, 140, 'Ramiprilato', { c: 'k', renk: 'clin' }) : '')
      + group(100, 43 + (ram ? 0 : phase * 13), path(S, 'M0 2 Q8 -9 17 0 T34 0 T51 0', 'accent', 'none', 4))
      + (ram ? '' : group(199 + phase * 8, 74, path(S, 'M0 0 Q5 -7 12 0 M20 4 Q26 10 31 4', 'accent', 'none', 4)))
      + label(S, 150, 162, ram ? 'Degradación de bradicinina ↓' : 'La bradicinina se sigue degradando');
    const right = label(S, 150, 22, 'Receptor AT₁') + membrane(S, 110) + receptor(S, 147, 108)
      + (ram ? '' : drug(S, 147, 88) + peptide(S, 110 + 8 * phase, 52, 8, 'accent'))
      + label(S, 150, 162, ram ? 'Formación de angiotensina II ↓' : 'Menor efecto AT₁');
    return pair(S, left, right);
  });

  function terminal(S, cargo) {
    let svg = path(S, 'M111 20 L112 43 C110 58 78 61 72 83 C60 118 103 125 148 123 C194 122 219 102 202 80 C190 63 167 61 164 44 L163 20', 'basic', 'basic-soft', 3);
    for (const [x, y] of [ [99, 92], [132, 78], [158, 99], [182, 85] ]) {
      svg += S.daire(x, y, 10, { renk: 'basic', dolgu: 'paper' });
      if (cargo) svg += dot(S, x - 3, y - 1, 2.2, 'accent') + dot(S, x + 3, y + 2, 2.2, 'accent');
    }
    return svg;
  }
  function muscle(S, narrow, t) {
    const h = narrow ? 9 : 25;
    const edge = (sign, delta) => 'M20 ' + (90 + sign * (24 + delta)) + ' C72 ' + (90 + sign * (24 + delta)) + ' 91 ' + (90 + sign * (h + delta)) + ' 150 ' + (90 + sign * (h + delta)) + ' S238 ' + (90 + sign * (24 + delta)) + ' 280 ' + (90 + sign * (24 + delta));
    let walls = '';
    for (const side of [-1, 1]) {
      walls += path(S, edge(side, 5), 'basic', 'none', 17) + path(S, edge(side, 5), 'basic-soft', 'none', 13);
      for (const x of [40, 88, 145, 202, 252]) {
        const lumen = h + (24 - h) * Math.min(1, ((x - 150) / 110) ** 2);
        walls += group(x, 90 + side * (lumen + 5), path(S, 'M-8 1 Q-2 -4 8 -1 Q2 4 -8 1Z', 'basic', 'basic', 1));
      }
    }
    let blood = '';
    for (let i = 0; i < 5; i++) {
      const x = 27 + ((t * 28 + i * 50) % 250);
      blood += group(x, 90 + Math.sin(i * 3 + t) * (h - 6) * .45,
        path(S, 'M-7 0 C-7 -5 6 -5 7 -1 C8 4 -6 5 -7 0Z', 'accent', 'accent-soft', 1.5)
        + path(S, 'M-3 0 Q0 -2 3 -1', 'accent', 'none', 1));
    }
    return walls + blood;
  }
  VIZ.a17_guan = el => scene(el, 'Guanetidina intravenosa', [
    ['early', 'Dilatación', 'El descenso inicial de la presión se debe a la dilatación directa de la arteriola. [[K3 s. 274]]'],
    ['release', 'Desplazamiento', 'La guanetidina entra en la terminación nerviosa por captación 1 y desplaza la noradrenalina de sus sitios de unión. Puede aparecer hipertensión transitoria. [[K3 s. 274]]'],
    ['block', 'Bloqueo de liberación', 'En la última fase, la pequeña cantidad de noradrenalina que queda en la terminal no puede liberarse y la presión arterial desciende. [[K3 s. 274]]'],
  ], (S, t, mode) => {
    const release = mode === 'release', block = mode === 'block';
    const left = terminal(S, !block)
      + (release ? S.akis([ [143, 111], [145, 130], [177, 143] ], t, { n: 4 }) : '')
      + (block ? dot(S, 132, 78, 3, 'accent') : '')
      + label(S, 150, 167, block ? 'Liberación bloqueada' : release ? 'Se libera noradrenalina' : 'Terminal adrenérgica');
    return pair(S, left, label(S, 150, 22, 'Luz de la arteriola') + muscle(S, release, t)
      + label(S, 150, 167, release ? 'La presión puede subir' : 'La presión baja'));
  });

  VIZ.a17_metil = el => scene(el, 'Retroalimentación presináptica', [
    ['on', 'Con metildopa', 'La metildopa atraviesa la barrera hematoencefálica. La α-metilnoradrenalina formada en el cerebro (cociente α₂:α₁ de 10:1) estimula el receptor α₂ presináptico en el núcleo del tracto solitario. Disminuyen la liberación de noradrenalina y el tono simpático; baja la resistencia vascular sistémica y el gasto cardiaco no cambia pese a la bradicardia relativa. [[K3 s. 275]]'],
    ['off', 'Sin fármaco', 'Las vesículas de la terminal presináptica liberan noradrenalina. [[K3 s. 273]]'],
  ], (S, t, mode) => {
    const on = mode === 'on';
    let barrier = '';
    for (const x of [23, 109, 195]) {
      barrier += group(x, 74, path(S, 'M0 2 Q18 -1 36 -2 Q46 -9 59 -3 Q77 1 84 1 L84 19 Q65 17 49 21 Q24 17 0 19Z', 'basic', 'basic-soft')
        + path(S, 'M38 8 Q45 1 56 7 Q52 14 38 8Z', 'basic', 'basic'));
    }
    const left = label(S, 150, 24, 'BHE') + barrier + S.t(23, 62, 'Sangre')
      + S.t(23, 128, 'Cerebro') + (on ? drug(S, 169, 51 + (t * 22 % 80)) : '')
      + label(S, 150, 169, on ? 'Metildopa pasa al cerebro' : 'Sin metildopa');
    const right = terminal(S, true) + group(186, 111, '<g transform="rotate(155) scale(.68)">' + receptor(S, 0, 0) + '</g>')
      + (on ? drug(S, 191, 123) : '') + S.t(213, 121, 'α₂')
      + S.akis([ [132, 118], [134, 147] ], t, { n: on ? 1 : 5, hiz: on ? .28 : .55, r: 3.3 })
      + label(S, 150, 169, on ? 'Liberación de noradrenalina ↓' : 'Liberación de noradrenalina');
    return pair(S, left, right);
  });

  function neuraxis(S, spinal, t) {
    const brain = path(S, 'M51 72 C24 67 26 46 43 40 C38 24 60 16 75 20 Q94 5 110 17 Q132 7 152 21 Q177 18 188 41 Q211 53 196 72 Q185 85 158 82 Q137 84 117 76 Q84 90 51 72Z', 'basic', 'basic-soft')
      + path(S, 'M48 50 Q63 37 79 45 T106 40 M82 27 Q86 39 79 45 M114 23 Q133 26 129 41 Q124 56 145 55 T174 46 M54 63 Q70 70 88 59 M157 30 Q174 34 171 43', 'basic')
      + path(S, 'M146 83 Q166 72 183 83 Q202 97 181 110 Q162 118 143 103Z', 'basic', 'basic-soft')
      + path(S, 'M156 89 Q169 83 179 88 M152 96 Q171 91 182 96 M158 103 Q174 99 180 102', 'basic')
      + path(S, 'M115 73 Q128 84 122 90 Q116 99 129 105 Q141 121 138 155 L153 155 Q156 126 148 105 Q140 90 143 78Z', 'basic', 'basic-soft');
    const y = spinal ? 141 : 98, x = spinal ? 146 : 133;
    return brain + S.daire(x, y, 12, { renk: 'clin', dolgu: 'none', w: 2 })
      + dot(S, x, y, 3 + (1 + Math.sin(t * 2)), 'clin')
      + S.cizgi([ [x + 12, y], [184, y], [190, y - 4] ], { renk: 'clin' }) + S.t(194, y, spinal ? 'Médula espinal' : 'Tronco encefálico');
  }
  VIZ.a17_klon = el => scene(el, 'Dianas centrales de la clonidina', [
    ['stem', 'Tronco encefálico', 'La estimulación α₂ en el núcleo reticular lateral reduce la actividad simpática eferente central. [[K3 s. 276]] El receptor α₂ se acopla a Gi, disminuye el AMPc intracelular y se activan los canales de K⁺. [[K3 s. 276]]'],
    ['cord', 'Médula espinal', 'La estimulación α₂ espinal aumenta la liberación de opioides endógenos y modula las vías noradrenérgicas descendentes implicadas en el procesamiento nociceptivo. [[K3 s. 276]] El receptor α₂ se acopla a Gi, disminuye el AMPc intracelular y se activan los canales de K⁺. [[K3 s. 276]]'],
    ['post', 'Efecto postsináptico', 'La reducción de la CAM de los anestésicos volátiles parece asociarse con la estimulación de los receptores α₂ postsinápticos centrales. [[K3 s. 276]] El receptor α₂ se acopla a Gi, disminuye el AMPc intracelular y se activan los canales de K⁺. [[K3 s. 276]]'],
  ], (S, t, mode) => {
    const post = mode === 'post', spinal = mode === 'cord';
    const left = post ? terminal(S, true) + membrane(S, 150) + receptor(S, 154, 148) + drug(S, 154, 128)
      : neuraxis(S, spinal, t);
    const right = label(S, 150, 22, 'Receptor α₂') + membrane(S, 92) + receptor(S, 140, 91)
      + drug(S, 140, 68 + 3 * Math.sin(t * 2)) + S.t(166, 65, 'Clonidina')
      + dot(S, 143, 118, 9, 'basic') + S.t(161, 124, 'Gi')
      + group(64, 92, path(S, 'M-16 -14 Q-8 -17 -5 -9 L-5 12 Q-13 17 -15 10Z M16 -14 Q8 -17 5 -9 L5 12 Q13 17 15 10Z', 'basic', 'basic-soft'))
      + S.akis([ [64, 126], [64, 54] ], t, { renk: 'accent', n: 2, r: 3 })
      + S.t(27, 64, 'K⁺')
      + label(S, 150, 164, post ? 'Posible ↓ de CAM' : spinal ? 'Liberación de opioides endógenos ↑' : 'Salida simpática ↓');
    return pair(S, left, right);
  });
})();
