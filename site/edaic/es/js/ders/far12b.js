(function () {
  'use strict';
  const VIZ = window.VIZ;
  const middle = { a: 'middle', c: 'b' };
  const scene = { vb: [640, 316], vbDar: [360, 316], hareket: true };

  function choice(ad, labels) {
    return { id: 'mode', ad, liste: labels.map((ad, i) => ({ ad, d: String(i) })) };
  }

  function path(S, d, fill, line, width = 2) {
    return `<path d="${d}" fill="${S.renk(fill)}" stroke="${S.renk(line)}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
  }

  // Membran proteinlerinin iki yanı arasındaki boşluk iyon yoludur.
  function channel(S, x, y, color, closed = false) {
    const side = 'M-5 -20 Q-9 -29 -18 -24 Q-23 -18 -16 -10 L-13 15 Q-12 23 -5 17 L-4 4 Q-8 -6 -5 -20Z';
    return `<g transform="translate(${x} ${y})">` + path(S, side, color + '-soft', color)
      + '<g transform="scale(-1 1)">' + path(S, side, color + '-soft', color) + '</g>'
      + (closed ? path(S, 'M-13 15 Q-1 30 2 10 Q4 4 8 10 Q10 16 3 16', color, color) : '') + '</g>';
  }

  // RYR1'in geniş sitoplazmik gövdesi retikulumun dışına uzanır.
  function ryr(S, x, y, color, closed = false) {
    const half = 'M-4 -10 L-10 -10 L-11 3 Q-26 4 -26 15 Q-33 25 -21 29 L-9 28 Q-4 26 -5 18 L-3 10Z';
    return `<g transform="translate(${x} ${y})">` + path(S, half, color + '-soft', color)
      + '<g transform="scale(-1 1)">' + path(S, half, color + '-soft', color) + '</g>'
      + (closed ? path(S, 'M-5 12H5', 'none', color, 5) : '') + '</g>';
  }

  function muscle(S, y, fold) {
    const w = S.w;
    const edge = fold ? `H${w * .39}q7 0 8 13l3 26q3 15 8 0l3 -25q1 -14 10 -14H${w}` : 'H' + w;
    let s = path(S, `M0 ${y}${edge}V${S.h}H0Z`, 'clin-soft', 'none')
      + path(S, `M0 ${y}${edge} M0 ${y + 6}${edge}`, 'none', 'clin');
    for (const y0 of [S.h - 15, S.h - 7]) {
      s += path(S, `M0 ${y0}H${w}`, 'none', 'clin', .7);
      for (let x = 14; x < w; x += 28) s += path(S, `M${x} ${y0 - 2}v4`, 'none', 'clin', 2);
    }
    return s;
  }

  function terminal(S, x, y) {
    const neck = -Math.min(74, y - 4);
    let s = path(S, `M-20 ${neck} L-18 -43 C-18 -29 -58 -36 -61 -9 C-65 15 -34 18 -9 17 C12 16 51 24 58 3 C67 -21 27 -23 18 -40 L18 ${neck}`, 'basic-soft', 'basic');
    for (const [cx, cy] of [ [-39, 0], [-19, -10], [0, 4], [24, -5], [39, 5] ]) {
      s += S.daire(cx, cy, 5, { renk: 'basic', dolgu: 'paper' });
    }
    return `<g transform="translate(${x} ${y})">${s}</g>`;
  }

  function stream(S, pts, t, color, n) {
    return S.ok(pts, { renk: color, w: 1.8 }) + S.akis(pts, t, { renk: color, n, r: 3.8, hiz: .32 });
  }

  function store(S, y, label = false) {
    const w = S.w;
    const wall = `M12 ${y - 12}Q6 ${y + 5} 27 ${y + 6}H${w - 30}Q${w + 4} ${y + 7} ${w - 12} ${y - 24}Q${w - 23} ${y - 57} ${w * .74} ${y - 44}C${w * .5} ${y - 23} ${w * .18} ${y - 63} 27 ${y - 37}Q17 ${y - 31} 12 ${y - 12}Z`;
    let s = path(S, wall, 'basic-soft', 'basic');
    for (let x = 32; x < w - 20; x += 21) {
      if (label && x > w * .35 - 46 && x < w * .35 + 46) continue;
      s += S.daire(x, y - 12 - 6 * Math.sin(x), 3, { renk: 'basic', dolgu: 'basic' });
    }
    return s;
  }

  VIZ.a12b_kavsak = el => SEKIL.sahne(el, {
    ...scene, baslik: 'Plasma, placa motora terminal y canal de sodio adyacente',
    secenek: choice('Estado', ['Paso a la unión', 'Despolarización persistente', 'Hidrólisis en plasma']),
    ciz(S, t, p) {
      const w = S.w, x = w * .30, na = w * .79, back = p.mode === '2', block = p.mode === '1';
      let s = muscle(S, 203, true) + terminal(S, x, 142)
        + path(S, `M0 13Q${w * .5} 4 ${w} 13V56Q${w * .55} 46 0 56Z`, 'accent-soft', 'accent')
        + S.t(16, 39, 'Plasma', { c: 'b' })
        + S.t(w - 13, 38, back ? 'Hidrólisis' : 'Succinilcolina', { a: 'end' })
        + channel(S, x, 206, 'basic') + channel(S, na, 206, block ? 'crit' : 'clin', block)
        + S.t(x, 277, 'Receptor de ACh', middle) + S.t(na, 277, 'Canal de Na⁺', middle)
        + S.t(x, 103, 'Term. nerv.', middle);
      const route = [ [w * .65, 47], [w * .67, 104], [w * .57, 149], [x + 22, 177], [x, 180] ];
      if (block) {
        s += path(S, `M${x + 17} 196Q${w * .53} 176 ${na - 20} 197`, 'none', 'crit', 3)
          + S.t(na, 161, 'Inactivo', { ...middle, renk: 'crit' });
      } else s += stream(S, back ? route.reverse() : route, t, 'accent', 5);
      return s;
    },
    metin: p => [
      'El 20% de la primera dosis intravenosa llega a la unión. La succinilcolina estimula el receptor nicotínico. [[K3 s. 187]]',
      'Cuando la despolarización persiste, los canales de Na⁺ situados a 1–2 mm se inactivan. El nuevo estímulo no puede atravesar esta zona. [[K3 s. 187]]',
      'En el plasma, succinilcolina → succinilmonocolina + colina y, después, succinilmonocolina → ácido succínico + colina. Cuando el nivel plasmático desciende, el fármaco vuelve de la unión al plasma. [[K3 s. 187–188]]'
    ][p.mode]
  });

  const potassium = [
    'En el músculo sano, la salida de K⁺ eleva poco el nivel sérico.',
    'En la quemadura que afecta a más del 10% de la superficie corporal, el riesgo comienza unas 24 horas después y puede durar hasta 18 meses.',
    'En la paraplejía, el riesgo de liberación brusca de K⁺ es especialmente alto durante los primeros 6 meses.',
    'En la enfermedad muscular progresiva, el riesgo de liberación brusca de K⁺ crece cuanto más músculo está afectado.'
  ];
  VIZ.a12b_potasyum = el => SEKIL.sahne(el, {
    ...scene, baslik: 'Salida de potasio en la placa motora terminal y fuera de la unión',
    secenek: choice('Sup. muscular', ['Sano', 'Quemadura', 'Paraplejía', 'Miopatía progresiva']),
    ciz(S, t, p) {
      const w = S.w, x = w * .23, extra = p.mode !== '0';
      let s = muscle(S, 179, false) + terminal(S, x, 99)
        + S.t(x, 65, 'Term. nerv.', middle)
        + S.t(w * .71, 32, 'Líquido extracelular', middle)
        + S.t(w * .71, 267, 'Fibra musc.', middle);
      for (const at of extra ? [x, w * .57, w * .72, w * .87] : [x]) {
        s += channel(S, at, 180, at === x ? 'basic' : 'clin')
          + stream(S, [ [at - 5, 219], [at, 187], [at, 152], [at + 22, 126] ], t, 'accent', 3);
      }
      return s + S.t(x + 25, 131, 'K⁺', { c: 'b' })
        + S.t(x, 244, 'Placa motora · ε', middle)
        + S.t(w * .73, 85, extra ? 'Extrajuncional · γ' : 'Extrajuncional', middle);
    },
    metin: p => potassium[p.mode] + ' [[K3 s. 188]]'
  });

  function filaments(S, short) {
    let s = '';
    const left = S.w * (short ? .26 : .16), right = S.w - left, mid = S.w / 2;
    for (const y of [254, 266, 278]) {
      s += path(S, `M${left} ${y}h${S.w * .24} M${right} ${y}h-${S.w * .24}`, 'none', 'clin', 2)
        + path(S, `M${mid - S.w * .12} ${y + 4}h${S.w * .24}`, 'none', 'basic', 4);
    }
    for (const x of [left, right]) s += path(S, `M${x} 247l-2 8 4 7 -4 8 3 12`, 'none', 'clin', 3);
    return s;
  }

  VIZ.a12b_kalsiyum = el => SEKIL.sahne(el, {
    ...scene, baslik: 'Liberación de calcio del retículo y recaptación dependiente de ATP',
    secenek: choice('Resp. del canal', ['Hipertermia maligna', 'Liberación normal']),
    ciz(S, t, p) {
      const high = p.mode === '0', w = S.w, x = w * .30, pump = w * .71;
      return store(S, 99) + S.t(w / 2, 33, 'Retículo sarcoplásmico', middle)
        + ryr(S, x, 104, 'basic')
        + path(S, `M${pump - 11} 86q-12 6 -6 18l8 8q-13 15 0 21q15 8 22 -6q6 -12 -4 -18q8 -11 -1 -22Z`, 'clin-soft', 'clin')
        + stream(S, [ [x, 81], [x, 137], [x + 22, 186], [w * .46, 217] ], t, 'basic', high ? 9 : 3)
        + stream(S, [ [w * .56, 211], [pump, 165], [pump, 123], [pump, 84] ], t, 'clin', high ? 7 : 2)
        + S.t(x - 20, 151, 'RYR1', { a: 'end', c: 'b' })
        + S.t(pump + 15, 155, 'ATP', { c: 'b' })
        + S.t(w / 2, 173, 'Ca²⁺', middle)
        + filaments(S, high) + S.t(w / 2, 307, high ? 'Contracción sostenida' : 'Contracción', middle);
    },
    metin: p => p.mode === '0'
      ? 'La liberación excesiva de Ca²⁺ produce rigidez. El bombeo de retorno aumenta el consumo de ATP. Aumenta la producción de CO₂, calor y lactato. La destrucción celular termina en mioglobinemia e hiperpotasemia. [[K3 s. 189]]'
      : 'Al abrirse RYR1, el Ca²⁺ del depósito pasa al citoplasma e inicia la contracción. El Ca²⁺ se bombea de nuevo al retículo. [[K3 s. 189]]'
  });

  VIZ.a12b_hedef = el => SEKIL.sahne(el, {
    ...scene, baslik: 'Receptor nicotínico en la superficie muscular y RYR1 en el interior de la célula',
    secenek: choice('Fármaco', ['Succinilcolina', 'Dantroleno']),
    ciz(S, t, p) {
      const surface = p.mode === '0', w = S.w, x = w * .23, ry = w * .68;
      let s = muscle(S, 102, true) + terminal(S, x, 45)
        + channel(S, x, 104, surface ? 'accent' : 'basic')
        + store(S, 231, true) + ryr(S, ry, 237, surface ? 'basic' : 'accent', !surface)
        + S.t(w - 14, 84, 'Sup. muscular', { a: 'end', c: 'b' })
        + S.t(x, 152, 'Receptor de ACh', middle)
        + S.t(w * .35, 218, 'Retículo', middle)
        + S.t(ry + 33, 270, 'RYR1', { c: 'b' });
      const target = surface ? [x, 82] : [ry + 9, 254];
      const from = surface ? [w * .68, 40] : [w * .35, 288];
      s += S.t(from[0], from[1] - 10, surface ? 'Succinilcolina' : 'Dantroleno', middle)
        + stream(S, [from, target], t, 'accent', 3);
      if (!surface) s += S.t(w / 2, 178, 'Liberación de Ca²⁺ bloqueada', middle);
      return s;
    },
    metin: p => p.mode === '0'
      ? 'La succinilcolina estimula el receptor nicotínico de ACh de la placa terminal. La despolarización mantenida impide la conducción del nuevo estímulo. [[K3 s. 187]]'
      : 'El dantroleno se une a RYR1 y bloquea la liberación de Ca²⁺. Se conserva el potencial de acción muscular, pero se disocian la excitación y la contracción. [[K3 s. 190]]'
  });

  const groups = [
    { ad: 'Inhibición igual', gen: ['Eu:Es'], values: [80] },
    { ad: '+', gen: ['Eu:Ea', 'Eu:Es', 'Eu:Ef'], values: [60, 80, 75] },
    { ad: '++', gen: ['Ea:Ef', 'Ef:Es', 'Ef:Ef'], values: [50, 60, 70] },
    { ad: '++++', gen: ['Ea:Ea', 'Es:Ea', 'Es:Es'], values: [20, 20, null] }
  ];
  VIZ.a12b_dibukain = el => SEKIL.grafik(el, {
    baslik: 'Inhibición por dibucaína en los genotipos agrupados según la duración del bloqueo',
    vb: [640, 280], vbDar: [360, 295],
    secenek: choice('Comparación', groups.map((g, i) => i ? 'Prolong. ' + g.ad : g.ad)),
    x: { min: -.5, max: 3.5, ad: 'Genotipo' },
    y: { min: 0, max: 100, ad: 'Inhibición (%)', adimlar: [0, 20, 40, 60, 80, 100] },
    ek(S, p, X, Y) {
      const group = groups[p.mode];
      // Olağan homozigot her seçimde sabit karşılaştırma noktasıdır.
      const labels = ['Eu:Eu', ...group.gen];
      const values = [80, ...group.values];
      return labels.map((ad, i) => {
        const x = X((i + .5) * 4 / labels.length - .5), v = values[i], color = i === 0 ? 'basic' : 'clin';
        const duration = i === 0 ? 'Normal' : p.mode === '0' ? '+' : group.ad;
        let s = S.t(x, Y(0) + 17, ad, { ...middle, c: 'k b' })
          + S.t(x, Y(0) + 35, duration, { a: 'middle', c: 'k m' });
        if (v === null) return s + S.t(x, Y(45), '—', middle);
        return s + S.cizgi([ [x, Y(0)], [x, Y(v)] ], { renk: color, w: 5 })
          + S.daire(x, Y(v), 6, { renk: color, dolgu: 'paper', w: 3 })
          + S.t(x, Y(v) - 12, String(v), middle);
      }).join('');
    },
    okuma: p => [
      'En Eu:Eu la duración del bloqueo es normal. En Eu:Es, mostrado a modo de comparación, la inhibición también es del 80%, pero el bloqueo se prolonga (+).',
      'Eu:Ea, Eu:Es y Eu:Ef pertenecen a la misma clase de prolongación (+). La inhibición es del 60%, 80% y 75%, respectivamente.',
      'Para Ea:Ef, Ef:Es y Ef:Ef, la prolongación del bloqueo es ++ y la inhibición, del 50%, 60% y 70%, respectivamente.',
      'En Ea:Ea y Es:Ea la inhibición es del 20%. No se da valor para Es:Es. En los tres el bloqueo se prolonga de forma marcada (++++).'
    ][p.mode] + ' [[K3 s. 191]]'
  });
})();
