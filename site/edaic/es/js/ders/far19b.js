/* Antiemetikler · K3, s. 300–304 */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const path = (S, d, fill, stroke, width = 2) =>
    `<path d="${d}" style="fill:${S.renk(fill)};stroke:${S.renk(stroke)};stroke-width:${width};stroke-linecap:round;stroke-linejoin:round"/>`;
  const ellipse = (S, x, y, rx, ry, fill, stroke = 'none') =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" style="fill:${S.renk(fill)};stroke:${S.renk(stroke)}"/>`;
  const label = (S, x, y, name, color = 'ink') => S.t(x, y, name, { a: 'middle', renk: color, c: 'b' });
  function scene(el, baslik, ad, choices, draw, caption) {
    return SEKIL.sahne(el, {
      baslik, vb: [540, 308], vbDar: [360, 250], sure: 6, hareket: true,
      secenek: { id: 'drug', ad, liste: choices.map(d => ({ d, ad: d })) },
      ciz: (S, t, p) => `<g transform="${S.dar ? 'translate(0 4)' : 'translate(45 2) scale(1.25)'}">${draw(S, t, p.drug)}</g>`,
      metin: p => caption(p.drug),
    });
  }

  VIZ.a19b_antikol = el => scene(el, 'Paso de la barrera hematoencefálica', 'Fármaco',
    ['Escopolamina', 'Atropina', 'Glicopirrolato'], (S, t, drug) => {
      const charged = drug === 'Glicopirrolato';
      let svg = path(S, 'M10 70 Q100 57 185 68 T350 70 L350 130 Q270 136 174 127 T10 131Z', 'clin-soft', 'none');
      for (const x of [10, 124, 238]) {
        svg += `<g transform="translate(${x} 0)">` +
          path(S, 'M0 126 Q24 126 39 120 Q57 111 74 121 Q90 128 111 124 L113 139 Q78 137 62 142 Q36 143 1 141Z', 'basic-soft', 'basic') +
          ellipse(S, 55, 129, 13, 4, 'basic') + '</g>';
      }
      for (const x of [46, 170, 282]) {
        svg += ellipse(S, x, 91, 18, 8, 'crit-soft', 'crit') + ellipse(S, x, 91, 9, 3, 'crit-soft', 'crit');
      }
      svg += label(S, 55, 58, 'Sangre') + label(S, 180, 221, 'Tejido cerebral');
      const end = charged ? 112 : 192;
      svg += S.ok([ [212, 80], [212, end] ], { renk: 'clin', kesik: true });
      for (let i = 0; i < 3; i++) {
        const y = 79 + ((t / 6 + i / 3) % 1) * (end - 79);
        svg += ellipse(S, 212, y, 7, 7, 'clin', 'paper');
        if (charged) svg += path(S, `M208 ${y}h8 M212 ${y-4}v8`, 'none', 'paper', 1.6);
      }
      if (charged) svg += path(S, 'M201 115h22', 'none', 'clin', 4);
      return svg + S.t(19, 168, 'Endotelio capilar', { c: 'k' }) +
        S.cizgi([ [90, 154], [102, 139] ], { renk: 'muted', w: 1 });
    }, drug => drug === 'Glicopirrolato'
      ? 'El glicopirrolato, una amina cuaternaria con carga, permanece en el lado sanguíneo. No produce sedación central ni efecto antiemético. [[K3 s. 300–301]]'
      : `${drug} es una amina terciaria y atraviesa la barrera hematoencefálica. La sedación y la amnesia son más marcadas con la escopolamina que con la atropina. [[K3 s. 300–301]]`);

  VIZ.a19b_siklizin = el => scene(el, 'Efecto del tono del esfínter sobre la luz', 'Fármaco', ['Ciclizina', 'Atropina'],
    (S, t, drug) => {
      const tight = drug === 'Ciclizina';
      const aperture = 11 + (tight ? -8 : 9) * Math.min(1, t + 0.45);
      const left = 138 - aperture, right = 138 + aperture;
      let svg = path(S, 'M107 16 Q111 66 103 108 C101 144 55 154 63 185 Q71 217 127 227 C193 239 260 195 278 144 C296 90 254 70 229 83 Q192 108 172 93 Q163 72 169 16', 'clin-soft', 'clin', 3);
      svg += path(S, `M119 16 Q124 63 ${left} 101 Q${left} 120 115 136 C88 155 74 173 87 190 C111 224 191 216 234 170 Q273 127 250 106 Q238 95 218 110 Q175 135 ${right} 114 Q${right} 80 156 16`, 'paper', 'clin', 1.8);
      for (let i = 0; i < 5; i++) {
        const y = 94 + i * 4;
        svg += path(S, `M105 ${y} Q116 ${y-3} ${left-2} ${y} M${right+2} ${y} Q161 ${y-2} 170 ${y+2}`, 'none', 'accent', 2);
      }
      for (let i = 0; i < 3; i++) svg += path(S, `M${102+i*10} ${156+i*10} q42 21 88 -7`, 'none', 'clin-soft', 3);
      return svg + S.t(183, 39, 'Esófago') + S.t(237, 212, 'Estómago') +
        S.t(201, 56, tight ? 'Tono ↑' : 'Tono ↓', { c: 'b', renk: 'accent' }) +
        S.cizgi([ [206, 62], [188, 70], [165, 99] ], { renk: 'accent', w: 1.5 });
    }, drug => drug === 'Ciclizina'
      ? 'La ciclizina aumenta el tono del esfínter esofágico inferior. En el corte, la capa muscular se engrosa hacia el interior. [[K3 s. 302]]'
      : 'La atropina disminuye el tono del esfínter esofágico inferior. La luz se ha dibujado más amplia a efectos de comparación. [[K3 s. 301]]');

  function block(S, x, y) {
    return `<g transform="translate(${x} ${y})">` +
      path(S, 'M-9 -5 Q-5 -10 0 -6 Q5 -10 9 -5 L5 3 Q1 8 -5 3Z', 'clin', 'paper', 1.3) + '</g>';
  }
  VIZ.a19b_5ht3 = el => scene(el, 'Transmisión vagal desde el intestino al centro del vómito', 'Estado',
    ['Sin fármaco', 'Ondansetrón'], (S, t, drug) => {
      const blocked = drug === 'Ondansetrón';
      let svg = path(S, 'M14 66 Q20 51 35 55 L59 61 Q68 65 64 83 L58 117 Q54 132 37 129 Q17 126 16 108Z', 'basic-soft', 'basic');
      svg += ellipse(S, 32, 85, 8, 12, 'basic');
      for (const [x,y] of [ [48,97],[50,108],[43,117],[57,91] ]) svg += ellipse(S, x, y, 3, 3, 'accent');
      const nerve = [ [104,115], [132,136], [160,144], [191,141], [218,123], [251,105] ];
      svg += path(S, 'M102 99 Q108 107 107 114 C148 152 183 143 211 124 L245 99 Q253 86 260 95 L258 107 Q259 120 246 114 C189 157 155 169 99 125 Q87 129 86 119 Q89 115 96 116 Q87 103 90 100 Q95 95 102 99Z', 'warn-soft', 'warn');
      svg += path(S, 'M293 77 Q318 63 335 70 L346 87 Q328 99 341 120 Q343 138 330 145 Q309 143 292 128 Q277 121 277 110 L285 106 L288 99 L277 96 Q277 87 293 77Z', 'basic-soft', 'basic');
      svg += ellipse(S, 314, 107, 9, 13, 'basic');
      svg += S.akis([ [56,101], [74,100], [94,109] ],t,{renk:'accent', n:3, r:3.8});
      if (blocked) svg += block(S,94,108) + block(S,282,102);
      else svg += S.akis(nerve,t,{renk:'warn',n:3,r:3.5}) +
        S.akis([ [255,102], [281,103] ],t,{renk:'accent',n:2,r:3});
      return svg + label(S, 62, 30, 'Célula') + label(S, 62, 48, 'enterocromafín') +
        label(S, 294, 31, 'Centro del vómito') + S.t(71, 83, '5-HT', { c:'k', renk:'accent' }) +
        label(S, 173, 178, 'Aferente vagal') + label(S, 79, 214, '5-HT₃ periférico') +
        label(S, 274, 214, '5-HT₃ central') +
        S.cizgi([ [80,195],[80,155],[94,124] ],{renk:'muted',w:1}) +
        S.cizgi([ [272,195],[272,145],[282,118] ],{renk:'muted',w:1});
    }, drug => drug === 'Sin fármaco'
      ? 'La 5-HT, que puede liberarse con la quimioterapia o la radioterapia, estimula la fibra aferente vagal en el intestino. La señal llega al centro del vómito a través de los receptores 5-HT₃ centrales. [[K3 s. 303]]'
      : 'El ondansetrón antagoniza los receptores 5-HT₃ tanto del intestino como del extremo central. En la figura se señalan los dos sitios de unión. [[K3 s. 303]]');

  VIZ.a19b_nk1 = el => scene(el, 'Acción de la sustancia P en el complejo vagal dorsal', 'Estado',
    ['Aprepitant', 'Sin fármaco'], (S,t,drug) => {
      const blocked = drug === 'Aprepitant';
      let svg = path(S, 'M73 16 L108 16 Q105 38 123 47 Q154 62 143 85 C132 104 63 101 51 86 Q42 71 62 55 Q77 43 73 16Z', 'basic-soft','basic');
      for (const [x,y] of [ [80,65],[105,56],[119,78],[86,84] ]) {
        svg += ellipse(S,x,y,8,7,'paper','basic') + ellipse(S,x,y,3,3,'accent');
      }
      svg += path(S, 'M12 172 Q80 163 147 172 Q194 180 224 170 T347 170 L347 219 Q281 216 226 223 T116 219 Q57 213 12 220Z', 'basic-soft','basic');
      // Reseptörün dış sınırı üstte bir bağlanma cebi oluşturur.
      svg += path(S, 'M171 190 C164 179 166 158 158 150 Q154 141 161 138 Q168 135 174 143 Q180 155 188 151 Q194 148 197 139 Q201 132 209 137 Q214 142 208 152 Q201 163 202 185 Q198 201 190 190 L185 177 Q182 167 179 184 Q178 198 171 190Z', 'warn-soft','warn',3);
      const dest = blocked ? 127 : 148;
      for (let i=0;i<3;i++) {
        const u=(t/6+i/3)%1, x=109+75*u, y=99+(dest-99)*u;
        svg += path(S,`M${x-5} ${y-2}q2 -5 5 -1t6 0`,'none','accent',4);
      }
      if (blocked) svg += block(S,184,145);
      else svg += S.akis([ [184,183],[184,207] ],t,{renk:'warn',n:2,r:3});
      return svg + S.t(160,61,'Sustancia P',{c:'b',renk:'accent'}) +
        S.t(244,155,'NK1',{c:'b',renk:'warn'}) + S.cizgi([ [239,151],[211,146] ],{renk:'warn',w:1}) +
        label(S,180,241,'Complejo vagal dorsal');
    }, drug => drug === 'Aprepitant'
      ? 'El aprepitant bloquea el efecto de la sustancia P mediado por NK1 en el complejo vagal dorsal. El fosaprepitant es el profármaco intravenoso del aprepitant. [[K3 s. 303]]'
      : 'La sustancia P actúa en el complejo vagal dorsal del tronco del encéfalo a través del receptor NK1. Este complejo participa en la regulación del vómito. [[K3 s. 303]]');

  VIZ.a19b_zamanlama = el => SEKIL.cizim(el, {
    baslik: 'Punto de acupuntura en la cara palmar de la muñeca',
    giris: 'Localice el pliegue distal de la muñeca. Avance hacia el antebrazo y elija el lugar de aplicación entre los dos tendones. [[K3 s. 304]]',
    gorunumler: [{
      ad: 'Cara palmar', resim: '../img/farmakoloji/19b-bilek.webp', en: 1024, boy: 525,
      kirp: [103, 105, 595, 355],
      noktalar: [
        { x: 452, y: 279, ad: 'Pliegue distal de la muñeca', metin: 'La distancia de unos 4 cm se mide desde este pliegue. [[K3 s. 304]]' },
        { x: 230, y: 244, ad: 'Tendón del flexor radial del carpo', metin: 'Es uno de los dos tendones que delimitan el lugar de aplicación. [[K3 s. 304]]' },
        { x: 255, y: 314, ad: 'Tendón del palmar largo', metin: 'El lugar de aplicación se encuentra entre este tendón y el tendón del flexor radial del carpo. [[K3 s. 304]]' },
        { x: 316, y: 276, ad: 'Punto de acupuntura', metin: 'Para la profilaxis de las NVPO se aplica en el paciente despierto, a unos 4 cm del pliegue distal en dirección proximal, entre los dos tendones. [[K3 s. 304]]' },
      ],
    }],
  });
})();
