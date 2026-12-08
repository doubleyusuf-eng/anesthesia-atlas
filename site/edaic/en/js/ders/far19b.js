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

  VIZ.a19b_antikol = el => scene(el, 'Crossing the blood–brain barrier', 'Drug',
    ['Hyoscine', 'Atropine', 'Glycopyrronium'], (S, t, drug) => {
      const charged = drug === 'Glycopyrronium';
      let svg = path(S, 'M10 70 Q100 57 185 68 T350 70 L350 130 Q270 136 174 127 T10 131Z', 'clin-soft', 'none');
      for (const x of [10, 124, 238]) {
        svg += `<g transform="translate(${x} 0)">` +
          path(S, 'M0 126 Q24 126 39 120 Q57 111 74 121 Q90 128 111 124 L113 139 Q78 137 62 142 Q36 143 1 141Z', 'basic-soft', 'basic') +
          ellipse(S, 55, 129, 13, 4, 'basic') + '</g>';
      }
      for (const x of [46, 170, 282]) {
        svg += ellipse(S, x, 91, 18, 8, 'crit-soft', 'crit') + ellipse(S, x, 91, 9, 3, 'crit-soft', 'crit');
      }
      svg += label(S, 55, 58, 'Blood') + label(S, 180, 221, 'Brain tissue');
      const end = charged ? 112 : 192;
      svg += S.ok([ [212, 80], [212, end] ], { renk: 'clin', kesik: true });
      for (let i = 0; i < 3; i++) {
        const y = 79 + ((t / 6 + i / 3) % 1) * (end - 79);
        svg += ellipse(S, 212, y, 7, 7, 'clin', 'paper');
        if (charged) svg += path(S, `M208 ${y}h8 M212 ${y-4}v8`, 'none', 'paper', 1.6);
      }
      if (charged) svg += path(S, 'M201 115h22', 'none', 'clin', 4);
      return svg + S.t(19, 168, 'Capillary endothelium', { c: 'k' }) +
        S.cizgi([ [90, 154], [102, 139] ], { renk: 'muted', w: 1 });
    }, drug => drug === 'Glycopyrronium'
      ? 'The charged quaternary amine glycopyrronium stays on the blood side. There is no central sedation or antiemetic effect. [[K3 s. 300–301]]'
      : `${drug} is a tertiary amine and crosses the blood–brain barrier. Sedation and amnesia are more marked with hyoscine than with atropine. [[K3 s. 300–301]]`);

  VIZ.a19b_siklizin = el => scene(el, 'Effect of sphincter tone on the lumen', 'Drug', ['Cyclizine', 'Atropine'],
    (S, t, drug) => {
      const tight = drug === 'Cyclizine';
      const aperture = 11 + (tight ? -8 : 9) * Math.min(1, t + 0.45);
      const left = 138 - aperture, right = 138 + aperture;
      let svg = path(S, 'M107 16 Q111 66 103 108 C101 144 55 154 63 185 Q71 217 127 227 C193 239 260 195 278 144 C296 90 254 70 229 83 Q192 108 172 93 Q163 72 169 16', 'clin-soft', 'clin', 3);
      svg += path(S, `M119 16 Q124 63 ${left} 101 Q${left} 120 115 136 C88 155 74 173 87 190 C111 224 191 216 234 170 Q273 127 250 106 Q238 95 218 110 Q175 135 ${right} 114 Q${right} 80 156 16`, 'paper', 'clin', 1.8);
      for (let i = 0; i < 5; i++) {
        const y = 94 + i * 4;
        svg += path(S, `M105 ${y} Q116 ${y-3} ${left-2} ${y} M${right+2} ${y} Q161 ${y-2} 170 ${y+2}`, 'none', 'accent', 2);
      }
      for (let i = 0; i < 3; i++) svg += path(S, `M${102+i*10} ${156+i*10} q42 21 88 -7`, 'none', 'clin-soft', 3);
      return svg + S.t(183, 39, 'Oesophagus') + S.t(237, 212, 'Stomach') +
        S.t(201, 56, tight ? 'Tone ↑' : 'Tone ↓', { c: 'b', renk: 'accent' }) +
        S.cizgi([ [206, 62], [188, 70], [165, 99] ], { renk: 'accent', w: 1.5 });
    }, drug => drug === 'Cyclizine'
      ? 'Cyclizine increases lower oesophageal sphincter tone. In the cross-section the muscle layer thickens inwards. [[K3 s. 302]]'
      : 'Atropine reduces lower oesophageal sphincter tone. The lumen is drawn wider for comparison. [[K3 s. 301]]');

  function block(S, x, y) {
    return `<g transform="translate(${x} ${y})">` +
      path(S, 'M-9 -5 Q-5 -10 0 -6 Q5 -10 9 -5 L5 3 Q1 8 -5 3Z', 'clin', 'paper', 1.3) + '</g>';
  }
  VIZ.a19b_5ht3 = el => scene(el, 'Vagal transmission from the gut to the vomiting centre', 'Condition',
    ['No drug', 'Ondansetron'], (S, t, drug) => {
      const blocked = drug === 'Ondansetron';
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
      return svg + label(S, 62, 30, 'Enterochromaffin') + label(S, 62, 48, 'cell') +
        label(S, 294, 31, 'Vomiting centre') + S.t(71, 83, '5-HT', { c:'k', renk:'accent' }) +
        label(S, 173, 178, 'Vagal afferent') + label(S, 79, 214, 'Peripheral 5-HT₃') +
        label(S, 274, 214, 'Central 5-HT₃') +
        S.cizgi([ [80,195],[80,155],[94,124] ],{renk:'muted',w:1}) +
        S.cizgi([ [272,195],[272,145],[282,118] ],{renk:'muted',w:1});
    }, drug => drug === 'No drug'
      ? 'Chemotherapy or radiotherapy can trigger 5-HT release, which stimulates the vagal afferent in the gut. The signal reaches the vomiting centre via central 5-HT₃ receptors. [[K3 s. 303]]'
      : 'Ondansetron antagonises 5-HT₃ receptors both in the gut and at the central terminals of vagal afferents. The two binding sites are marked in the figure. [[K3 s. 303]]');

  VIZ.a19b_nk1 = el => scene(el, 'Action of substance P in the dorsal vagal complex', 'Condition',
    ['Aprepitant', 'No drug'], (S,t,drug) => {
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
      return svg + S.t(160,61,'Substance P',{c:'b',renk:'accent'}) +
        S.t(244,155,'NK1',{c:'b',renk:'warn'}) + S.cizgi([ [239,151],[211,146] ],{renk:'warn',w:1}) +
        label(S,180,241,'Dorsal vagal complex');
    }, drug => drug === 'Aprepitant'
      ? 'Aprepitant blocks the NK1-mediated effect of substance P in the dorsal vagal complex. Fosaprepitant is the intravenous prodrug of aprepitant. [[K3 s. 303]]'
      : 'Substance P acts via the NK1 receptor in the dorsal vagal complex of the brainstem. This complex plays a role in regulating vomiting. [[K3 s. 303]]');

  VIZ.a19b_zamanlama = el => SEKIL.cizim(el, {
    baslik: 'Acupuncture point on the palmar side of the wrist',
    giris: 'Find the distal wrist crease. Move towards the forearm and select the application site between the two tendons. [[K3 s. 304]]',
    gorunumler: [{
      ad: 'Palmar side', resim: '../img/farmakoloji/19b-bilek.webp', en: 1024, boy: 525,
      kirp: [103, 105, 595, 355],
      noktalar: [
        { x: 452, y: 279, ad: 'Distal wrist crease', metin: 'The distance of about 4 cm is measured from this crease. [[K3 s. 304]]' },
        { x: 230, y: 244, ad: 'Flexor carpi radialis tendon', metin: 'It is one of the two tendons bounding the application site. [[K3 s. 304]]' },
        { x: 255, y: 314, ad: 'Palmaris longus tendon', metin: 'The application site lies between this tendon and the flexor carpi radialis tendon. [[K3 s. 304]]' },
        { x: 316, y: 276, ad: 'Acupuncture point', metin: 'To prevent PONV, acupuncture is performed between the two tendons, about 4 cm proximal to the distal wrist crease, while the patient is awake. [[K3 s. 304]]' },
      ],
    }],
  });
})();
