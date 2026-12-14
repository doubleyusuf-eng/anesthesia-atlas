(function () {
  'use strict';
  const VIZ = window.VIZ;
  const ortada = {a: 'middle', c: 'b'};
  const etiket = (S, x, y, ad) => S.t(x, y, ad, {a: 'middle'});
  const yol = (S, d, kenar, dolgu = 'none', w = 2) =>
    `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(kenar)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const grup = (x, y, svg) => `<g transform="translate(${x} ${y})">${svg}</g>`;
  function panolar(S, sol, sag) {
    return grup(10, 6, sol) + (S.dar ? grup(10, 202, sag) : grup(324, 6, sag));
  }
  function sahne(el, baslik, secim, adlar, ciz, metin) {
    return SEKIL.sahne(el, {
      baslik, vb: [624, 203], vbDar: [310, 403], hareket: true,
      secenek: {id: 'kip', ad: secim, liste: Object.entries(adlar).map(([d, ad]) => ({d, ad}))},
      ciz: (S, t, p) => ciz(S, t, p.kip), metin: p => metin[p.kip]
    });
  }
  function karaciger(S) {
    let s = S.t(145, 21, 'Hígado', ortada);
    s += yol(S, 'M30 131 C23 104 33 65 60 54 C88 39 124 39 148 45 C174 48 206 49 250 43 Q267 43 255 57 C232 88 205 100 165 111 Q143 115 128 130 C104 128 79 142 56 150 Q37 156 30 131Z', 'clin', 'clin-soft');
    s += yol(S, 'M146 47 Q139 70 151 88 Q155 101 140 117 M68 126 Q99 105 134 101 Q161 98 185 79 M100 113 L87 90 M134 101 L122 77', 'clin');
    s += S.daire(112, 83, 17, {renk: 'accent', dolgu: 'none'});
    s += S.cizgi([ [126, 70], [156, 37], [183, 37] ], {renk: 'accent', w: 1, kesik: true});
    return s + S.t(189, 40, 'P450', {renk: 'accent'}) + etiket(S, 145, 178, 'Metabolismo hepático');
  }
  VIZ.a13c_klirens = el => sahne(el, 'Transformación hepática de la aminofilina', 'Actividad de P450',
    {yavas: 'Inhibición', hizli: 'Inducción'}, (S, t, kip) => {
      const hizli = kip === 'hizli';
      let s = S.t(145, 21, 'Bolsillo de unión de P450', ortada);
      s += yol(S, 'M91 127 C74 105 83 79 101 77 Q117 71 124 81 L136 99 Q144 111 154 98 L165 78 Q175 62 191 77 C216 84 216 114 204 125 Q197 145 177 137 Q157 152 141 139 Q111 150 91 127Z', 'basic', 'basic-soft');
      const hiz = hizli ? .42 : .15;
      const rota = [ [17, 67], [100, 67], [145, 94], [193, 62], [271, 62] ];
      for (let i = 0; i < 4; i++) {
        const u = (t * hiz + i / 4) % 1;
        const [x, y] = S.boyunca(rota, u);
        s += grup(x, y, u < .50 ? yol(S, 'M-5 -5 L3 -7 L8 0 L4 6 L-4 6 L-8 0Z', 'clin', 'clin-soft') :
          yol(S, 'M0 -7 L7 4 L-6 4Z', 'accent', 'accent-soft'));
      }
      s += etiket(S, 58, 165, 'Aminofilina') + etiket(S, 213, 165, 'Metabolito inactivo');
      return panolar(S, karaciger(S), s);
    }, {
      yavas: 'Con la inhibición de P450, la conversión al metabolito inactivo puede enlentecerse y la eliminación de la aminofilina puede retrasarse. [[K3 s. 221]]',
      hizli: 'Con la inducción de P450, aumenta el aclaramiento de la aminofilina. [[K3 s. 221]]'
    });

  // Zarın iki yaprağı, kanalı barındıran kesitte aralıklı çizilir.
  function zar(S, x1, x2, y) {
    let s = '';
    for (let x = x1 + 4; x < x2; x += 10) {
      s += yol(S, `M${x} ${y + 3} l-2 6 3 4 M${x} ${y + 20} l3 -5 -2 -3`, 'muted', 'none', 1);
      for (const yy of [y, y + 22]) s += S.daire(x, yy, 3.5, {renk: 'basic', dolgu: 'basic-soft', w: 1});
    }
    return s;
  }
  function kanal(S, x, y) {
    return grup(x, y, yol(S, 'M-21 -7 Q-7 -12 -5 0 L-6 24 Q-9 33 -19 29 Q-14 17 -18 8Z M21 -7 Q7 -12 5 0 L6 24 Q9 33 19 29 Q14 17 18 8Z', 'clin', 'clin-soft'));
  }
  function lif(S, t, genlik) {
    const hareket = genlik * (.5 + .5 * Math.cos(t * Math.PI));
    const sol = 32 + hareket, sag = 258 - hareket;
    let s = S.t(145, 21, 'Fibra contráctil', ortada);
    s += yol(S, `M${sol} 57 Q145 48 ${sag} 57 V144 Q145 152 ${sol} 144Z`, 'line', 'paper');
    s += yol(S, 'M90 56 Q145 50 200 56 V145 Q145 150 90 145Z', 'none', 'basic-soft');
    s += yol(S, 'M145 55 V145', 'line');
    for (const x of [sol, sag]) {
      s += yol(S, `M${x} 56 l-2 9 4 9 -4 10 4 10 -4 10 4 10 -4 10 4 10 -2 11`, 'clin', 'none', 3);
    }
    for (const y of [77, 101, 125]) {
      s += yol(S, `M${sol} ${y} h78 M${sag} ${y} h-78`, 'clin', 'none', 3);
      s += yol(S, `M92 ${y+5} H198`, 'basic', 'none', 4);
      for (const x of [100, 112, 124, 166, 178, 190]) {
        s += yol(S, `M${x} ${y+5} l${x < 145 ? -5 : 5} -7`, 'basic');
      }
    }
    return s + etiket(S, 145, 177, 'Acortamiento fibrilar');
  }
  function damar(S, t) {
    const r = 33 + 8 * (.5 + .5 * Math.sin(t * 2));
    let s = S.t(145, 21, 'Corte transv. del vaso', ortada);
    for (const [yaricap, dolgu, renk] of [ [57, 'clin-soft', 'clin'], [r, 'basic-soft', 'basic'] ]) {
      s += S.daire(145, 96, yaricap, {dolgu, renk});
    }
    for (let i = 0; i < 13; i++) {
      s += `<g transform="rotate(${i * 360/13} 145 96)">` +
        yol(S, `M133 ${95-(r+57)/2} q10 -5 23 0 q-10 4 -23 0Z`, 'clin', 'clin-soft', 1) + '</g>';
    }
    s += etiket(S, 145, 101, 'Luz');
    return s + etiket(S, 145, 177, 'Relajación del m. liso');
  }
  VIZ.a13c_doku = el => sahne(el, 'Efecto de la enoximona en dos tejidos', 'Tejido',
    {kalp: 'Miocardio', damar: 'M. liso vascular'}, (S, t, kip) => {
      if (kip === 'damar') {
        let s = S.t(145, 21, 'M. liso de la pared vascular', ortada);
        for (let i = 0; i < 3; i++) {
          s += grup(i % 2 * 26, i * 27, yol(S, 'M14 69 C65 68 83 47 135 51 S201 63 250 50 C195 82 171 79 134 72 S53 78 14 69Z', 'clin', 'clin-soft') +
            yol(S, 'M111 62 Q127 54 148 62 Q128 68 111 62Z', 'clin', 'clin'));
        }
        return panolar(S, s + etiket(S, 145, 177, 'Cambia el flujo de Ca²⁺'), damar(S, t));
      }
      let s = S.t(145, 21, 'Célula miocárdica', ortada);
      s += zar(S, 12, 64, 74) + kanal(S, 82, 74) + zar(S, 101, 280, 74);
      s += yol(S, 'M171 115 Q187 103 207 114 Q227 124 253 109 L256 121 Q228 140 205 126 Q189 117 174 130Z', 'basic', 'basic-soft');
      s += S.akis([ [82, 42], [82, 96], [101, 131], [135, 148] ], t, {renk: 'accent', n: 5});
      s += S.akis([ [195, 125], [185, 141], [155, 149] ], t, {renk: 'accent', n: 3});
      s += etiket(S, 175, 53, 'Entrada lenta de Ca²⁺') + etiket(S, 223, 153, 'Depósito') + etiket(S, 145, 179, 'Ca²⁺ intracelular ↑');
      return panolar(S, s, lif(S, t, 28));
    }, {
      kalp: 'Con la enoximona aumenta el AMPc. La entrada lenta de Ca²⁺ incrementa la liberación desde los depósitos y la contracción se refuerza. En la insuficiencia cardiaca, el gasto cardiaco aumenta aproximadamente un 30% y las presiones de llenado telediastólicas descienden aproximadamente un 35%. [[K3 s. 222]]',
      damar: 'La enoximona modifica el flujo de Ca²⁺ hacia el músculo liso y el vaso se dilata. [[K3 s. 222]]'
    });

  VIZ.a13c_duyarlilik = el => sahne(el, 'Efecto del levosimendán sobre la fibra muscular y el vaso', 'Diana y estado',
    {baz: 'Troponina C', duyar: 'Troponina C con levosimendán', potasyum: 'Canal de K⁺'}, (S, t, kip) => {
      if (kip === 'potasyum') {
        let s = S.t(145, 21, 'Canal de K⁺ sensible al ATP', ortada);
        s += zar(S, 12, 127, 83) + kanal(S, 145, 83) + zar(S, 164, 280, 83);
        s += S.akis([ [145, 150], [145, 80], [145, 44] ], t, {renk: 'accent'});
        s += etiket(S, 200, 53, 'K⁺') + etiket(S, 145, 179, 'Célula muscular lisa');
        return panolar(S, s, damar(S, t));
      }
      const duyar = kip === 'duyar';
      let s = S.t(145, 21, 'Troponina C y Ca²⁺', ortada);
      s += yol(S, 'M33 142 Q72 115 112 133 T191 132 T264 128', 'basic', 'none', 8);
      s += yol(S, 'M101 118 C87 105 94 84 108 84 Q119 79 130 92 L145 104 Q154 101 158 91 Q171 71 185 85 C202 102 187 118 171 120 L141 123 Q121 138 101 118Z', 'clin', 'clin-soft');
      s += S.daire(144, 94 - 10 * (.5 + .5 * Math.sin(t * 2)), 6, {renk: 'accent', dolgu: 'accent'});
      s += etiket(S, 145, 66, 'Ca²⁺') + etiket(S, 145, 179, duyar ? 'Sensibilidad aumentada' : 'Sensibilidad basal');
      return panolar(S, s, lif(S, t, duyar ? 33 : 12));
    }, {
      baz: 'Observe el acortamiento inicial de la fibra. Al seleccionar levosimendán, la respuesta a la misma señal de Ca²⁺ se refuerza. [[K3 s. 223]]',
      duyar: 'El levosimendán aumenta la sensibilidad de la troponina C al Ca²⁺ y la fuerza de contracción del miocardio. [[K3 s. 223]]',
      potasyum: 'La apertura de los canales de K⁺ sensibles al ATP puede relajar el músculo liso vascular. La resistencia vascular sistémica disminuye. [[K3 s. 223]]'
    });
  VIZ.a13c_kullanim = el => sahne(el, 'Transmisión de la señal del glucagón desde el receptor de membrana al interior de la célula', 'Receptor',
    {uyarili: 'Glucagón unido', baz: 'Preestímulo'}, (S, t, kip) => {
      const bagli = kip === 'uyarili';
      let sol = S.t(145, 21, 'Receptor de glucagón', ortada);
      sol += zar(S, 14, 108, 86) + zar(S, 184, 279, 86);
      for (let i = 0; i < 7; i++) {
        const x = 112 + i * 10;
        sol += yol(S, `M${x} 80 q4 -7 7 1 l-2 32 q-4 7 -7 -1Z`, 'basic', 'basic-soft');
        if (i < 6) sol += yol(S, i % 2 ? `M${x+6} 80 q3 -9 7 -1` : `M${x+4} 114 q3 8 8 0`, 'basic');
      }
      sol += grup(bagli ? 141 : 72, bagli ? 70 : 52, yol(S, 'M-18 4 q3 -15 10 -7 t11 -2 t13 7 q-4 6 -11 1 t-14 5Z', 'clin', 'clin-soft'));
      sol += etiket(S, bagli ? 144 : 72, bagli ? 44 : 30, 'Glucagón');
      sol += yol(S, 'M126 130 Q130 117 144 123 Q154 116 164 125 Q176 137 161 145 Q150 151 144 143 Q129 149 126 130Z', bagli ? 'accent' : 'muted', bagli ? 'accent-soft' : 'paper');
      sol += etiket(S, 145, 177, 'Proteína G');
      let sag = S.t(145, 21, 'Adenilato ciclasa', ortada);
      sag += zar(S, 12, 104, 64) + zar(S, 178, 280, 64);
      sag += yol(S, 'M110 58 Q119 51 123 62 L127 83 Q131 92 141 94 L151 87 L155 63 Q162 50 169 60 L165 86 Q164 108 153 114 Q143 122 133 113 L121 117 Q106 116 105 104 Q102 95 114 89Z', 'basic', 'basic-soft');
      const n = bagli ? 9 : 2;
      for (let i = 0; i < n; i++) {
        const u = (t * .24 + i / n) % 1;
        const rayon = (i % 3 - 1) * 80;
        sag += S.daire(140 + rayon * u, 122 + 36 * u, 4, {dolgu: 'accent', renk: 'accent'});
      }
      sag += etiket(S, 145, 184, bagli ? 'AMPc intracelular ↑' : 'AMPc intracelular');
      return panolar(S, sol, sag);
    }, {
      uyarili: 'El receptor de glucagón estimula la adenilato ciclasa a través de la proteína G. Los puntos del interior de la célula representan el aumento del AMPc. [[K3 s. 223]]',
      baz: 'Se muestra el estado previo al estímulo del receptor para comparar. Cuando se une el glucagón, aumenta el AMPc intracelular. [[K3 s. 223]]'
    });
})();
