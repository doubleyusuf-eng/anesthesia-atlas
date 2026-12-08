(function () {
  'use strict';
  const VIZ = window.VIZ;
  const center = { a: 'middle', c: 'b' };
  const choice = (ad, labels) => ({ id: 'mode', ad, liste: labels.map(ad => ({ d: ad, ad })) });
  const scene = (baslik, height) => ({ baslik, vb: [600, height], vbDar: [360, height] });
  const point = (x, y, ad, metin) => ({ x, y, ad, metin });

  const losses = [
    ['Radiation', 40, 'As skin blood flow rises, radiant loss rises; a reflective blanket returns part of the energy emitted this way. [[K6 s. 65]]'],
    ['Convection', 30, 'Clothing also reduces heat loss by convection. [[K6 s. 65]]'],
    ['Evaporation', 20, 'As water on the skin evaporates it takes energy from the skin; in humid air this process is slower. [[K6 s. 65]]'],
    ['Respiration', 10, 'Respiration accounts for half as much heat loss as evaporation of moisture from the skin. [[K6 s. 65]]'],
  ];
  // Kesitlerde koordinatlar, dar ve geniş görünümde aynı parçaya karşılık gelir.
  const section = (baslik, height) => ({ baslik, vb: [438, height], vbDar: [360, height] });
  const centered = (S, drawing) => `<g transform="translate(${(S.w - 360) / 2} 0)">${drawing}</g>`;
  const shape = (d, fill = 'none', stroke = 'ink', width = 2) =>
    `<path d="${d}" fill="${SEKIL.renk(fill)}" stroke="${SEKIL.renk(stroke)}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;

  function heatWaves(x, y, t, color) {
    return [0, 1, 2].map(i => {
      const phase = (t * .48 + i / 3) % 1;
      return `<g opacity="${1 - phase}" transform="translate(${x},${y - 22 * phase})">`
        + shape('M-14 0 Q-7 -8 0 -5 T14 -7', 'none', color, 2.5) + '</g>';
    }).join('');
  }

  VIZ.fk04b_kayip = el => SEKIL.sahne(el, {
    ...section('Contribution of each of the four routes to total heat loss', 174), hareket: true,
    secenek: choice('Route of heat loss', losses.map(row => row[0])),
    ciz: (S, t, p) => {
      const index = losses.findIndex(row => row[0] === p.mode);
      const colors = ['warn', 'basic', 'clin', 'accent'];
      let total = 0;
      let svg = losses.map(([, share], i) => {
        const angle = fraction => (fraction / 100 * 2 - .5) * Math.PI;
        const pos = fraction => [87 + 52 * Math.cos(angle(fraction)), 80 + 52 * Math.sin(angle(fraction))].join(' ');
        const arc = shape('M' + pos(total + .55) + ' A52 52 0 0 1 ' + pos(total + share - .55),
          'none', colors[i], i === index ? 17 : 8);
        total += share;
        return arc.replace('stroke-linecap="round"', 'stroke-linecap="butt"');
      }).join('');
      svg += S.t(87, 87, losses[index][1] + '\x25', center) + S.t(87, 161, p.mode, center);
      if (index === 3) {
        svg += shape('M235 24 Q260 26 262 49 L275 68 Q277 73 263 73 L265 81 L272 85 L261 89 Q268 106 248 106 L246 128 L211 128 Q228 109 220 94 Q201 72 206 49 Q210 26 235 24Z','clin-soft','clin')
          + shape('M251 86 Q260 82 269 85','none','clin');
        for (const dy of [-8, 0, 8]) svg += S.akis([ [274,85],[294,85+dy],[330,85+dy*1.6] ],t,{renk:'accent',n:3,r:2.5});
      } else {
        svg += shape('M189 103 Q209 95 231 101 T274 101 T337 99 V127 Q305 133 279 129 T228 130 T189 128Z','clin-soft','clin')
          + shape('M192 116 Q210 109 232 115 T276 115 T334 112','none','clin',1);
        if (index === 0) svg += heatWaves(228,88,t,'warn') + heatWaves(288,86,t+.4,'warn');
        if (index === 1) {
          svg += shape('M193 87 C226 67 253 96 283 73 S324 54 338 58','none','basic');
          svg += S.akis([ [193,87],[215,79],[253,83],[282,74],[311,59],[338,58] ],t,{renk:'basic',r:3});
        }
        if (index === 2) {
          for (const x of [227,280]) {
            svg += shape(`M${x-10} 99 Q${x-6} 83 ${x} 80 Q${x+7} 84 ${x+10} 99Z`,'basic-soft','basic');
            svg += S.akis([ [x,77],[x+4,62],[x+12,43] ],t,{renk:'basic',n:3,r:2.5});
          }
        }
      }
      return centered(S, svg + S.t(263,161,['Radiation from the skin','Air flow over the skin','Evaporation of sweat','Heat loss through breathing'][index],center));
    },
    metin: p => losses.find(row => row[0] === p.mode)[2],
  });

  VIZ.fk04b_guc = el => SEKIL.grafik(el, {
    ...scene('Total power at a constant rate of emission per unit area', 250),
    x: { min: 0, max: 1.6, ad: 'Surface area considered (m²)', adimlar: [0, .8, 1.6] },
    y: { min: 0, max: 80, ad: 'Power emitted (W)', adimlar: [0, 40, 80] },
    param: [{ id: 'alan', ad: 'Area considered', min: 0, max: 1.6, adim: .1, deger: 1.6, birim: 'm²' }],
    egriler: [{ f: alan => 50 * alan, renk: 'accent' }],
    noktalar: p => [{ x: p.alan, y: 50 * p.alan }],
    okuma: p => '50 W/m² × ' + p.alan.toLocaleString('en-GB') + ' m² ≈ ' + Math.round(50 * p.alan) + ' W. [[K6 s. 64]]',
  });

  VIZ.fk04b_hat = el => SEKIL.sahne(el, {
    ...section('Warmer, expanding gas bubble and trap', 184), hareket: true, sure: 6,
    ciz: (S,t) => {
      const tube = 'M14 98 H246 M282 111 V129 Q282 138 292 138 H340';
      let svg = shape('M78 73 Q78 67 86 67 H177 Q185 67 185 75 V120 Q185 128 177 128 H86 Q78 128 78 120Z','warn-soft','warn')
        + shape(tube,'none','basic',15) + shape(tube,'none','basic-soft',11)
        + shape('M238 64 Q238 54 249 54 H274 Q284 54 284 65 L281 115 Q278 127 261 127 Q244 127 241 114Z','basic-soft','basic')
        + shape('M240 79 Q249 75 261 79 T283 79 L284 64 Q284 54 274 54 H249 Q238 54 238 64Z','paper','basic',1);
      for (let x=88;x<180;x+=15) svg += shape(`M${x} 112 Q${x+6} 91 ${x+9} 84`,'none','warn',3);
      const x = Math.min(261, 18 + t * 53);
      const y = x < 261 ? 98 : Math.max(76,98-(t-243/53)*25);
      svg += S.daire(x,y,3.2 + 2.3 * S.clamp((x-80)/105,0,1),{dolgu:'paper',renk:'basic'})
        + S.ok([ [312,138],[342,138] ],{renk:'basic'})
        + S.t(128,48,'Warmer',center) + S.t(261,36,'Bubble trap',center)
        + S.t(16,163,'Inlet') + S.t(344,164,'To the patient',{a:'end'});
      return centered(S,svg);
    },
    metin: () => 'Gas in the fluid expands as it warms. The trap after the warmer separates the bubble from the fluid stream. [[K6 s. 66]]',
  });

  VIZ.fk04b_cam = el => SEKIL.cizim(el, {
    baslik: 'Longitudinal section of a glass thermometer', giris: 'Find the constriction between the bulb and the narrow column. [[K6 s. 67]]',
    gorunumler: [{ ad: 'Longitudinal section', resim: '../img/fizik/04b-cam.webp', en: 1024, boy: 683,
      kirp: [0, 224, 1024, 234], noktalar: [
        point(120, 350, 'Liquid bulb', 'The warmed liquid expands and moves from the bulb into the narrow column. [[K6 s. 66–67]]'),
        point(246, 342, 'Constriction', 'The constriction preserves the reading when the thermometer is removed from the patient. [[K6 s. 67]]'),
        point(630, 343, 'Liquid column', 'As temperature rises, the length of the liquid column increases linearly. [[K6 s. 66]]'),
        point(858, 305, 'Glass body', 'The glass magnifies the narrow liquid column and makes it visible. [[K6 s. 67]]'),
      ] }],
  });
  VIZ.fk04b_bourdon = el => SEKIL.cizim(el, {
    baslik: 'Gas-filled Bourdon thermometer', giris: 'Trace the capillary from the bulb to the Bourdon tube, then locate the end of the tube connected to the pointer. [[K6 s. 67]]',
    gorunumler: [{ ad: 'Open dial', resim: '../img/fizik/04b-bourdon.webp', en: 1024, boy: 683, noktalar: [
      point(170, 625, 'Bulb', 'In this example the fluid that responds to temperature is a gas; the bulb may also be filled with a liquid. [[K6 s. 67–68]]'),
      point(490, 621, 'Capillary tube', 'The pressure change in the bulb is transmitted to the Bourdon tube through this connection. [[K6 s. 67]]'),
      point(577, 222, 'Bourdon tube', 'The hollow, curved tube tends to uncoil when the internal pressure rises. [[K6 s. 67]]'),
      point(894, 326, 'Mechanical linkage', 'The movement at the end of the tube is transferred to the pointer. [[K6 s. 67]]'),
      point(742, 210, 'Pointer', 'The position of the pointer shows how far the tube has uncoiled. [[K6 s. 67]]'),
      point(842, 107, 'Dial', 'The calibrated dial allows the temperature to be read. [[K6 s. 67]]'),
    ] }],
  });

  // K6 sayısal kalibrasyon vermiyor. Parametreler yalnız eğri biçimini çizer.
  const platinum = x => .22 + .23*x;
  const ntc = x => .12 + .8*Math.exp(-2*x);
  VIZ.fk04b_direnc = el => SEKIL.grafik(el, {
    ...scene('Resistance–temperature relationship in a platinum wire and an NTC thermistor', 260),
    x: { min: 0, max: 1, ad: 'Temperature →' }, y: { min: 0, max: 1, ad: 'Resistance →' },
    secenek: choice('Probe temperature', ['Low','Medium','High']),
    egriler: [
      { f: platinum, ad: 'Platinum wire', adYer: .8, renk: 'basic' },
      { f: ntc, ad: 'NTC', adYer: .18, renk: 'clin', kesik: true },
    ],
    dikey: p => [{ x: probePosition(p) }],
    noktalar: p => [ {x:probePosition(p),y:platinum(probePosition(p)),renk:'basic'},
      {x:probePosition(p),y:ntc(probePosition(p)),renk:'clin'} ],
    okuma: p => ({'Low':'At the cold end the NTC resistance is high. The steepness of the dashed curve shows the response to a small change in temperature.',
      'Medium':'As temperature rises, the resistance of the platinum wire increases linearly. The resistance of the NTC thermistor falls, and the slope of its curve changes.',
      'High':'At the hot end the resistance of the platinum wire has increased and that of the NTC thermistor has decreased.'})[p.mode] + ' [[K6 s. 68–69]]',
  });
  function probePosition(p) {
    return { 'Low': .08, 'Medium': .5, 'High': .92 }[p.mode];
  }

  VIZ.fk04b_seebeck = el => SEKIL.grafik(el, {
    ...scene('Seebeck voltage for a small temperature difference', 254),
    x: { min: 0, max: 2, ad: 'Temperature difference between junctions (K)', adimlar: [0, 1, 2] },
    y: { min: 0, max: 2, ad: 'V/S (K)', adimlar: [0, 1, 2] },
    param: [{ id: 'dt', ad: 'Temperature difference (measuring minus reference)', min: 0, max: 2, adim: 1, deger: 1, birim: 'K' }],
    egriler: [{ f: dt => dt, renk: 'accent' }], noktalar: p => [{ x: p.dt, y: p.dt }],
    okuma: p => 'With the reference at 0 °C and the measuring tip at ' + p.dt + ' °C, V/S = ' + p.dt + ' K. [[K6 s. 69–70]]',
  });

  VIZ.fk04b_devre = el => SEKIL.sahne(el, {
    ...scene('Two-junction thermocouple of copper and constantan', 226),
    secenek: choice('Junctions', ['Same temperature','Measuring tip hot']),
    ciz: (S, t, p) => {
      const x = S.w / 2, l = x - 105, r = x + 105, warm = p.mode === 'Measuring tip hot';
      return S.cizgi([ [l,117],[l,50],[x-25,50]], {renk:'basic',w:4})
        + S.cizgi([ [x+25,50],[r,50],[r,117]], {renk:'basic',w:4})
        + S.cizgi([ [l,117],[l,176],[r,176],[r,117]], {renk:'clin',w:4})
        + S.daire(x,50,24,{dolgu:'paper'}) + S.t(x,56,'V',center)
        + S.t(l+12,35,'Copper',center) + S.t(r-12,35,'Copper',center)
        + S.t(x,201,'Constantan',center)
        + S.daire(l,117,11,{dolgu:'basic',renk:'basic'})
        + S.daire(r,117,11,{dolgu:warm?'warn':'basic',renk:warm?'warn':'basic'})
        + S.t(l+9,150,'Reference') + S.t(r-9,150,'Measuring',{a:'end'})
        + S.t(x,105,warm?'V = S · ΔT':'V = 0',center);
    },
    metin: p => p.mode === 'Same temperature' ? 'When both junctions are at the same temperature, the net voltage arising from the temperature difference is zero. [[K6 s. 69–70]]' : 'With the reference held constant, heating the measuring tip creates a temperature difference between the two junctions and a voltage can be read. [[K6 s. 69–70]]',
  });

  VIZ.fk04b_kulak = el => SEKIL.sahne(el, {
    ...section('Source of radiation in tympanic measurement', 224), hareket: true,
    secenek: choice('Line of sight of the probe', ['Canal wall','Ear lifted upwards']),
    ciz: (S,t,p) => {
      const lifted = p.mode === 'Ear lifted upwards';
      const roof = lifted ? 'C154 89 179 94 207 90 S269 78 304 79'
        : 'C147 81 164 92 181 116 S221 113 243 92 Q272 76 304 79';
      const floor = lifted ? 'C253 151 214 149 181 148 S143 156 123 155'
        : 'C254 144 237 156 211 171 S171 164 151 153 Q136 144 123 155';
      const top = lifted ? 30 : 46;
      let svg = shape(`M123 96 ${roof} L318 68 L318 50 Q250 40 175 52 Q147 59 135 ${top+5} C108 ${top-42} 69 ${top-12} 77 ${top+23} Q77 89 94 99 Q106 107 123 96Z`,
        'clin-soft','clin')
        + shape(`M123 155 Q105 145 96 138 Q88 138 84 150 Q76 174 93 184 Q109 194 121 180 Q204 205 304 179 L318 149 L294 139 ${floor}Z`,'clin-soft','clin')
        + shape(`M93 83 C81 ${top+1} 105 ${top-8} 119 ${top+8} Q133 71 111 86 Q100 91 105 99`,'none','clin')
        + shape('M304 79 Q300 108 294 139 Q305 117 309 84Z','warn-soft','warn',3)
        + shape('M12 97 Q9 91 18 85 Q29 78 46 88 L67 102 L102 109 L104 122 L68 128 L46 147 Q34 153 24 141 L11 129 Q6 121 13 112Z','basic-soft','basic')
        + shape('M68 104 L103 110 L104 121 L68 127Z','paper','basic')
        + shape('M100 110 L103 121','none','basic',4);
      const origin = lifted ? 300 : 181;
      svg += S.ok([ [origin,116],[108,116] ],{renk:'warn',w:2})
        + S.akis([ [origin,116],[106,116] ],t,{renk:'warn',r:2.7,n:4})
        + S.t(37,180,'Probe',center) + S.t(304,35,'Membrane',center);
      if (lifted) svg += S.ok([ [62,69],[62,32] ],{renk:'clin',w:3});
      return centered(S,svg + S.t(180,215,lifted ? 'Radiation source: tympanic membrane' : 'Radiation source: canal wall',center));
    },
    metin: p => p.mode === 'Ear lifted upwards' ? 'Lifting the ear upwards gives the device a clear line of sight to the tympanic membrane. [[K6 s. 70–71]]' : 'The canal wall seen by the device is about 2 °C cooler, so the measurement may be falsely low. [[K6 s. 70–71]]',
  });

  VIZ.fk04b_enerji = el => SEKIL.grafik(el, {
    ...scene('First law: work and internal energy relative to the heat supplied', 255),
    x: { min: 0, max: 1, ad: 'Fraction converted to work (W/Q)', adimlar: [0, .5, 1] },
    y: { min: 0, max: 1, ad: 'Fraction stored as internal energy (ΔU/Q)', adimlar: [0, .5, 1] },
    param: [{ id: 'pay', ad: 'Fraction converted to work', min: 0, max: 1, adim: .1, deger: .5 }],
    egriler: [{ f: pay => 1 - pay, renk: 'basic' }], noktalar: p => [{ x: p.pay, y: 1 - p.pay }],
    okuma: p => 'If ' + Math.round(p.pay * 100) + '% of the heat supplied leaves as work, the rise in internal energy is ' + Math.round((1 - p.pay) * 100) + '% of the heat supplied. [[K6 s. 72]]',
  });

  VIZ.fk04b_pompa = el => SEKIL.sahne(el, {
    ...section('Movement of the pump piston and heat transfer at the valve', 215), hareket: true,
    secenek: choice('Tyre inflation rate', ['Fast','Slow']),
    ciz: (S,t,p) => {
      const quick = p.mode === 'Fast';
      const phase = (t / (quick ? 2.4 : 6) + .2) % 1;
      const stroke = (1-Math.cos(phase*2*Math.PI))/2;
      const x = 104 + 47*stroke;
      const gas = quick && stroke > .45 ? 'warn-soft' : 'basic-soft';
      let svg = shape('M93 78 H178 Q189 78 189 89 V117 Q189 128 178 128 H93Z','paper','muted',3)
        + shape(`M${x} 84 H178 Q183 84 183 90 V116 Q183 122 178 122 H${x}Z`,gas,'none')
        + shape(`M${x-80} 103 H${x}`,'none','muted',6)
        + shape(`M${x-80} 88 V118`,'none','basic',10)
        + shape(`M${x} 85 V121`,'none','basic',7);
      for (let i=0;i<18;i++) {
        const j=(i%6+.5+.17*Math.sin(t*4+i))/6;
        svg += S.daire(x+6+(173-x-6)*j,90+Math.floor(i/6)*12+2*Math.cos(t*4+i),1.7,{dolgu:'basic',renk:'basic',w:.5});
      }
      // Hortum jantın iç tarafındaki siboba ulaşır.
      svg += S.daire(286,110,45,{dolgu:'none',renk:'ink',w:13})
        + S.daire(286,110,36,{dolgu:'none',renk:'muted',w:2});
      for (let i=0;i<8;i++) {
        const a=i*Math.PI/4;
        svg += S.cizgi([ [286,110],[286+35*Math.cos(a),110+35*Math.sin(a)] ],{renk:'line',w:1.5});
      }
      svg += S.daire(286,110,5,{dolgu:'muted',renk:'muted'})
        + shape('M189 103 C219 101 196 167 237 169 S286 164 286 136','none','basic',6)
        + shape('M281 142 V131 H291 V142Z', quick?'warn':'basic','ink',2)
        + S.t(92,61,'Piston',center) + S.t(289,45,'Tyre',center)
        + S.t(310,188,'Valve',center) + shape('M306 170 L291 141','none','muted',1);
      if (!quick) svg += heatWaves(152,69,t,'warn');
      return centered(S,svg);
    },
    metin: p => p.mode === 'Fast' ? 'With rapid compression the gas temperature rises and the valve warms; very little heat is exchanged in the short time. [[K6 s. 74]]' : 'With slow compression heat can be transferred to the surroundings, so the valve does not warm in the same way. [[K6 s. 74]]',
  });

})();
