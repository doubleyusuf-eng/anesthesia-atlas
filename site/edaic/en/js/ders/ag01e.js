(function () {
  'use strict';
  const VIZ = window.VIZ;
  const path = (S, d, fill, stroke, width = 2) =>
    '<path d="' + d + '" fill="' + S.renk(fill) + '" stroke="' + S.renk(stroke) + '" stroke-width="' + width + '" stroke-linecap="round" stroke-linejoin="round"/>';
  const label = (S, x, y, text) => S.t(x, y, text, { a: 'middle', c: 'b' });
  const group = (transform, body) => '<g transform="' + transform + '">' + body + '</g>';
  const center = (S, body) => group('translate(' + (S.w - 360) / 2 + ' 0)', body);
  function scene(el, title, states, captions, draw) {
    return SEKIL.sahne(el, {
      baslik: title, vb: [412, 204], vbDar: [360, 204], hareket: true,
      secenek: { id: 'durum', ad: title, liste: states.map((ad, i) => ({ d: String(i), ad })) },
      ciz: (S, t, p) => center(S, draw(S, t, Number(p.durum))),
      metin: p => captions[p.durum],
    });
  }

  function platelet(S, x, y, angle) {
    return group('translate(' + x + ' ' + y + ') rotate(' + angle + ')',
      path(S, 'M-13 2Q-14 -2 -8 -5L-11 -10L-3 -6Q1 -9 6 -5L13 -8L10 -2Q17 3 8 6L6 11L1 7Q-5 9 -9 5L-16 7Z', 'clin-soft', 'clin', 1.8)
      + path(S, 'M-5 0q4 -4 8 1m-5 3l3 -1', 'none', 'clin', 1.4));
  }

  VIZ.ag01e_cox = el => scene(el, 'Platelet aggregation', ['COX-1 active', 'Aspirin effect'], [
    'In platelets, COX-1 supports the production of thromboxane A₂. Thromboxane promotes platelet aggregation. [[K7 s. 2030]]',
    'Aspirin irreversibly suppresses platelet aggregation. The effect lasts 1–2 weeks. [[K7 s. 2031]]',
  ], (S, t, blocked) => {
    let svg = path(S, 'M8 59Q105 74 180 65T352 58V144Q281 135 188 148T8 146Z', 'basic-soft', 'basic')
      + path(S, 'M8 68Q105 83 180 74T352 67M8 137Q99 148 188 139T352 135', 'none', 'basic', 1);
    for (let i = 0; i < 7; i++) {
      const u = (t * 0.15 + i / 7) % 1;
      svg += platelet(S, 19 + 316 * u, 103 + Math.sin(i * 2.5) * (blocked ? 22 : 25 * (1 - u)), i * 17);
    }
    if (!blocked) for (let i = 0; i < 6; i++) svg += platelet(S, 300 + i % 3 * 14, 101 + Math.floor(i / 3) * 10, i * 26);
    return svg + label(S, 180, 32, 'Platelets') + label(S, 180, 179, blocked ? 'Aggregation decreases' : 'Thromboxane A₂ → aggregation');
  });

  function terminal(S) {
    let svg = path(S, 'M130 9C137 35 120 41 104 54C79 77 91 100 123 102Q177 110 231 101C258 98 268 76 247 57C227 40 209 38 219 9', 'basic-soft', 'basic', 3);
    for (const [x, y] of [ [130, 70], [165, 56], [190, 80], [222, 65] ]) {
      svg += S.daire(x, y, 10, { dolgu: 'paper', renk: 'basic' });
      for (const [dx, dy] of [ [-4, 2], [3, 4], [1, -4] ]) svg += S.daire(x + dx, y + dy, 1.8, { dolgu: 'clin', renk: 'clin' });
    }
    return svg;
  }

  VIZ.ag01e_sinir = el => scene(el, 'Presynaptic reuptake', ['Reuptake active', 'Reuptake suppressed'], [
    'Serotonin and noradrenaline can be taken back up from the synaptic cleft into the presynaptic terminal. [[K7 s. 2031–2032]]',
    'Antidepressants suppress the reuptake of serotonin, noradrenaline or both. This effect contributes to analgesia. [[K7 s. 2031–2032]]',
  ], (S, t, blocked) => {
    const route = [ [145, 105], [148, 124], [172, 134], [200, 129], [220, 111], [220, 90] ];
    return terminal(S)
      + path(S, 'M30 162Q117 137 180 151T330 157L330 182Q266 195 181 173T30 182Z', 'clin-soft', 'clin')
      + path(S, 'M209 96q-1 14 6 16l2 -15m11 -1q1 14 -5 16l-1 -15', 'accent-soft', 'accent', 3)
      + S.akis(blocked ? route.slice(0, 5) : route, t, { renk: 'clin', n: blocked ? 9 : 4, hiz: 0.28, r: 3.6 })
      + (blocked ? path(S, 'M208 113l23 -3', 'none', 'crit', 6) : '')
      + label(S, 177, 30, 'Nerve terminal') + S.t(346, 134, 'Transporter', { a: 'end' })
      + path(S, 'M284 129L233 106', 'none', 'muted', 1)
      + label(S, 180, 198, 'Postsynaptic membrane');
  });

  VIZ.ag01e_kas = el => scene(el, 'Motor end plate', ['Release active', 'Toxin effect'], [
    'Acetylcholine released from the motor nerve terminal carries the signal to the muscle fibre. [[K7 s. 2042]]',
    'OnabotulinumtoxinA blocks the release of acetylcholine from the motor nerve terminal. Involuntary contractions may be relieved in this way. [[K7 s. 2042]]',
  ], (S, t, blocked) => {
    let folds = 'M14 134Q55 125 92 135';
    for (let i = 0; i < 8; i++) folds += 'q5 -5 7 1l2 15q3 8 6 -1l2 -15q2 -5 5 -2';
    folds += 'Q302 126 346 135V177Q269 187 183 179T14 177Z';
    let svg = terminal(S) + path(S, folds, 'clin-soft', 'clin');
    for (let x = 23; x < 345; x += 13) svg += path(S, 'M' + x + ' 161l-3 12', 'none', 'clin', 1);
    for (const x of [130, 170, 209]) {
      svg += blocked ? path(S, 'M' + (x - 6) + ' 100l12 7m-12 0l12 -7', 'none', 'crit', 2.5)
        : S.akis([ [x, 102], [x + 2, 118], [x - 2, 133] ], t, { n: 2, r: 3.2, renk: 'clin', hiz: 0.6 });
    }
    return svg + label(S, 177, 29, 'Motor terminal') + label(S, 180, 199, 'Muscle fibre');
  });

  VIZ.ag01e_steroid = el => scene(el, 'Particle in the arterial lumen', ['Small particle', 'Occluding particle'], [
    'In a suspension injected accidentally into an artery, particle size may affect the risk of neural damage. The passage is schematic. [[K7 s. 2034]]',
    'If a particle occludes an arterial branch, neural damage may develop downstream. [[K7 s. 2034]]',
  ], (S, t, blocked) => {
    const vessel = 'M9 75C125 75 170 90 228 61L341 37L347 49L235 83Q210 93 207 102Q225 115 251 119L348 140L343 159L228 142Q155 121 9 135Z';
    const flow = [ [17, 100], [151, 102], [192, 90], [231, 72], [343, 43] ];
    let svg = path(S, vessel, 'basic-soft', 'basic', 5)
      + S.akis([ [15, 119], [150, 109], [215, 119], [344, 150] ], t, { n: 5, renk: 'basic', r: 3 })
      + S.akis(blocked ? flow.slice(0, 3).concat([ [216, 80] ]) : flow, t, { n: 5, renk: 'basic', r: 3 });
    const [x, y] = blocked ? [233, 72] : S.boyunca(flow, (t * 0.18 + 0.55) % 1);
    svg += group('translate(' + x + ' ' + y + ') scale(' + (blocked ? 1 : 0.36) + ')', path(S, 'M-13 -6L-4 -12L7 -10L14 -2L10 9L-1 12L-12 7Z', 'warn-soft', 'warn', 3));
    return svg + label(S, 97, 47, 'Artery') + label(S, 183, 188, blocked ? 'Occlusion in the branch lumen' : 'Passage through the branch lumen');
  });

  VIZ.ag01e_infuzyon = el => scene(el, 'Systemic local anaesthetic infusion', ['Infusion', 'Slow down', 'Stop'], [
    'During a systemic infusion, circulation, breathing and consciousness are monitored. The flow is schematic. [[K7 s. 2035]]',
    'If tinnitus, slurred speech, excessive sedation or nystagmus develops, the infusion can be slowed down. [[K7 s. 2035]]',
    'With the same signs of toxicity, stopping the infusion to prevent progression to a seizure is also an option. [[K7 s. 2035]]',
  ], (S, t, mode) => {
    const tube = [ [93, 141], [93, 161], [100, 169], [118, 173], [212, 173], [235, 161], [290, 161] ];
    let svg = path(S, 'M68 18Q93 10 117 18L124 30L121 81Q117 90 103 91L101 99H85L83 91Q63 90 62 82L60 30Z', 'paper', 'basic')
      + path(S, 'M63 44Q79 41 93 45T121 44L118 81Q113 88 99 88H85Q66 88 65 80Z', 'basic-soft', 'basic', 1)
      + path(S, 'M85 99H101V108Q108 112 103 134L98 141H88L83 134Q78 114 85 108Z', 'paper', 'basic')
      + S.cizgi(tube, { renk: 'basic', w: 6 }) + S.cizgi(tube, { renk: 'paper', w: 3 })
      + path(S, 'M279 155h23l14 6l-14 5h-23Z', 'clin-soft', 'clin')
      + path(S, 'M315 161l27 -2', 'none', 'basic', 2)
      + label(S, 220, 52, 'Local anaesthetic')
      + label(S, 220, 103, ['Drop', 'Less frequent drops', 'Flow stopped'][mode]);
    if (mode !== 2) {
      const speed = mode === 0 ? 0.9 : 0.27;
      const y = 110 + 21 * (t * speed % 1);
      svg += group('translate(93 ' + y + ')', path(S, 'M0 -5q7 9 0 9q-6 0 0 -9Z', 'basic', 'basic', 1))
        + S.akis(tube, t, { n: 3, renk: 'clin', r: 2.5, hiz: speed / 2 });
    }
    return svg + label(S, 290, 192, 'IV line');
  });

  function decision(el, title, question, choices) {
    return SEKIL.adim(el, {
      baslik: title, vb: [430, 220], vbDar: [360, 220], oto: false,
      adimlar: choices.map((choice, selected) => ({
        ad: choice.ad, metin: choice.metin,
        ciz: S => {
          const mid = S.w / 2, side = S.w / 4;
          let svg = path(S, 'M' + mid + ' 8l89 52l-89 52l-89 -52Z', 'basic-soft', 'basic')
            + label(S, mid, 56, question);
          choices.forEach((item, index) => {
            const x = index ? S.w - side : side;
            const active = index === selected;
            const color = active ? 'clin' : 'muted';
            svg += S.ok([ [mid, 112], [mid, 127], [x, 127], [x, 155] ], { renk: color, kesik: !active })
              + S.t(x, 120, item.dal, { a: 'middle', c: active ? 'b' : 'm' })
              + S.kutu(x - side + 6, 159, side * 2 - 12, 50, { yazi: item.eylem, dolgu: active ? 'clin-soft' : 'paper', renk: color });
          });
          return svg;
        },
      })),
    });
  }

  VIZ.ag01e_morfin = el => decision(el, 'Breakthrough pain during maintenance', ['During maintenance', 'breakthrough pain?'], [
    { ad: 'No breakthrough pain', dal: 'No', eylem: ['Continue maintenance', 'with extended release'], metin: 'Once the daily requirement is established, the same total dose can be given as an extended-release preparation at 8–24 h intervals. [[K7 s. 2036–2037]]' },
    { ad: 'Breakthrough pain present', dal: 'Yes', eylem: ['As needed,', 'add immediate release'], metin: 'For breakthrough pain arising during maintenance, immediate-release morphine is used as needed. [[K7 s. 2037]]' },
  ]);

  VIZ.ag01e_yolsec = el => decision(el, 'Choice of spinal system', ['Expected', 'survival?'], [
    { ad: 'Weeks', dal: 'Weeks', eylem: ['Consider a tunnelled epidural', 'catheter'], metin: 'In patients whose life expectancy is limited to weeks, a tunnelled epidural catheter may be appropriate. [[K7 s. 2039]]' },
    { ad: 'Months or longer', dal: 'A few months or longer', eylem: ['Consider an implanted', 'system'], metin: 'In patients whose life expectancy is a few months or longer, a fully implanted system is more suitable. [[K7 s. 2039]]' },
  ]);

  function sectionalView(el, id, title, detail, crop, points) {
    const data = AG01E_RESIM[id];
    const base = { resim: data.resim, en: 1024, boy: data.boy };
    return SEKIL.cizim(el, { baslik: title, giris: data.giris, gorunumler: [
      { ...base, ad: 'General cross-section', noktalar: data.noktalar },
      { ...base, ad: detail, kirp: crop, noktalar: points.map(i => data.noktalar[i]) },
    ] });
  }

  VIZ.ag01e_pompa = el => sectionalView(el, 'pompa', 'Intrathecal pump and catheter', 'Posterior entry', [338, 18, 342, 220], [2]);
  VIZ.ag01e_bant = el => sectionalView(el, 'bant', 'Layers of a reservoir patch', 'Skin contact surface', [150, 122, 620, 160], [1, 2, 3]);

  VIZ.ag01e_plato = el => {
    const rates = [25, 50, 75, 100], levels = [null, 1, 1.5, 2];
    return SEKIL.grafik(el, {
      baslik: 'Patch rate and mean plasma concentration', vb: [490, 268], vbDar: [360, 265],
      x: { min: 20, max: 105, ad: 'Nominal patch rate (µg/h)', adimlar: rates },
      y: { min: 0, max: 2.25, ad: 'Plateau (ng/mL)', adimlar: [0, 1, 1.5, 2] },
      param: [{ id: 'hiz', ad: 'Patch rate', min: 25, max: 100, adim: 25, deger: 50, birim: 'µg/h' }],
      dikey: p => [{ x: p.hiz, renk: 'accent' }],
      noktalar: p => rates.slice(1).map((x, i) => ({ x, y: levels[i + 1], renk: x === p.hiz ? 'accent' : 'basic' })),
      okuma: p => AG01E_SEMA.plato[rates.indexOf(p.hiz)][3] + ' The time to reach the plateau is 12–40 h. [[K7 s. 2041]]',
    });
  };
})();
