(function () {
  'use strict';
  const VIZ = window.VIZ;
  const middle = { a: 'middle', c: 'b' };
  const choice = (ad, pairs) => ({
    id: 'view', ad, liste: pairs.map(([d, label]) => ({ d, ad: label }))
  });

  VIZ.lt04_tani = (el) => SEKIL.sahne(el, {
    baslik: 'Corte de un alvéolo y del capilar vecino', vb: [540, 264], vbDar: [360, 264],
    hareket: true, sure: 8,
    secenek: choice('Barrera', [ ['odem', 'Mayor permeabilidad'], ['normal', 'Barrera íntegra'] ]),
    ciz(S, t, p) {
      const leak = p.view === 'odem';
      const sac = 'M141 26 L141 46 C139 62 85 61 66 103 C44 153 77 192 127 199 C163 207 215 196 234 165 C263 115 230 72 191 59 Q173 54 173 39 L173 26';
      const y = 155 + 3 * Math.sin(t * Math.PI / 2);
      let s = '<defs><clipPath id="lt04-air"><path d="' + sac + 'Z"/></clipPath></defs>';
      s += '<path d="' + sac + '" fill="var(--c-basic-soft)" stroke="var(--c-basic)" stroke-width="5"/>';
      if (leak) {
        s += '<path d="M48 ' + y + ' q30 -13 62 -3 t66 0 t76 -3 v64 H48Z" clip-path="url(#lt04-air)" fill="var(--accent)" opacity=".55"/>';
      }
      const vessel = 'M35 166 C69 238 214 257 267 160';
      s += '<path d="' + vessel + '" fill="none" stroke="var(--c-clin)" stroke-width="29"/><path d="' + vessel + '" fill="none" stroke="var(--c-clin-soft)" stroke-width="24"/>';
      for (let i = 0; i < 8; i++) {
        const u = (i / 8 + t / 8) % 1, v = 1 - u;
        const x = v ** 3 * 35 + 3*v*v*u*69 + 3*v*u*u*214 + u ** 3 * 267;
        const cy = v ** 3 * 166 + 3*v*v*u*238 + 3*v*u*u*257 + u ** 3 * 160;
        const angle = Math.atan2(v*v*72 + 2*v*u*19 - u*u*97, v*v*34 + 2*v*u*145 + u*u*53) * 180 / Math.PI;
        s += '<g transform="translate(' + x + ' ' + cy + ') rotate(' + angle + ')"><ellipse rx="9" ry="4.8" fill="var(--c-clin)"/><ellipse rx="4" ry="1.7" fill="var(--c-clin-soft)"/></g>';
      }
      if (leak) {
        for (const x of [115, 145, 175]) {
          s += S.akis([ [x, 219], [x + 3, 193], [x - 2, 169] ], t, { n: 3, r: 3, renk: 'accent', hiz: .25 });
        }
      }
      s += S.t(157, 112, 'Alvéolo', middle) + S.t(157, 256, 'Capilar', middle);
      if (leak) s += S.t(209, 143, 'Edema', { a: 'end', c: 'b' });
      return '<g transform="translate(' + (S.w - 310) / 2 + ' 0)">' + s + '</g>';
    },
    metin: p => p.view === 'odem'
      ? 'El aumento de la permeabilidad alvéolo-capilar provoca edema inflamatorio. Mientras el líquido ocupa parte del espacio aéreo, la sangre sigue circulando por los capilares. [[L09 s. 2]]'
      : 'La barrera alvéolo-capilar íntegra separa la sangre capilar del espacio alveolar aireado. [[L09 s. 2]]'
  });

  VIZ.lt04_fenotip = (el) => SEKIL.cizim(el, {
    baslik: 'Distribución de las opacidades en cortes axiales de tórax',
    giris: 'Compare la distribución de las opacidades claras en el mismo nivel de corte. Las imágenes son dibujos que ejemplifican los subfenotipos radiológicos. [[L09 s. 5]]',
    gorunumler: [{ ad: 'Corte axial', resim: '../img/literatur/04-tutulum.webp', en: 1024, boy: 512,
      noktalar: [
        { x: 137, y: 372, ad: 'Afectación focal', metin: 'En el corte de la izquierda, el aumento de densidad se limita a la región dorsal. [[L09 s. 5]]' },
        { x: 908, y: 244, ad: 'Afectación difusa', metin: 'En el corte de la derecha, las opacidades se distribuyen por distintas regiones de ambos pulmones. En el estudio LIVE, la clasificación errónea de la afectación influyó en la elección de la estrategia de ventilación. [[L09 s. 5]]' }
      ] }]
  });

  VIZ.lt04_oksijen = (el) => SEKIL.cizim(el, {
    baslik: 'Interfaz de oxigenoterapia nasal de alto flujo',
    giris: 'Siga el recorrido del gas calentado y humidificado desde el tubo hasta la nariz. [[L09 s. 6]]',
    gorunumler: [{ ad: 'OAF', resim: '../img/literatur/04-hfno.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 418, y: 535, ad: 'Tubo inspiratorio', metin: 'El sistema puede administrar gas calentado y humidificado hasta 60 L/min. [[L09 s. 6]]' },
        { x: 696, y: 323, ad: 'Cánula nasal', metin: 'El alto flujo puede reducir el espacio muerto anatómico. La presión positiva resultante depende del flujo y del patrón respiratorio. [[L09 s. 6]]' }
      ] }]
  });

  const trials = {
    'Villar': [5, 8, 9, 11], 'Brower': [5, 8, 10, 12],
    'ARDS Net': [4, 8, 12, 12], 'Orme': [4, 8, 10, 15]
  };
  function rangeLabel(lo, hi) { return lo === hi ? String(lo) : lo + '–' + hi; }
  VIZ.lt04_ventilasyon = (el) => SEKIL.grafik(el, {
    baslik: 'Volumen corriente en los grupos de cada estudio', vb: [600, 235], vbDar: [360, 245],
    secenek: choice('Estudio', Object.keys(trials).map(name => [name, name])),
    x: { min: 3, max: 16, ad: 'Volumen corriente (mL/kg de peso corporal predicho)', adimlar: [4, 6, 8, 10, 12, 15] },
    y: { min: 0, max: 3, ad: '', adimlar: [] },
    ek(S, p, X, Y) {
      const [a, b, c, d] = trials[p.view];
      function interval(lo, hi, row, color, name) {
        const y = Y(row);
        return S.cizgi([ [X(lo), y], [X(hi), y] ], { renk: color, w: 7 })
          + [lo, hi].map(x => S.daire(X(x), y, 5, { dolgu: color, renk: color })).join('')
          + S.t((X(lo) + X(hi)) / 2, y - 15, name + ' · ' + rangeLabel(lo, hi), middle);
      }
      return interval(a, b, 2, 'basic', 'Intervención') + interval(c, d, .8, 'clin', 'Control');
    },
    okuma(p) {
      const [a, b, c, d] = trials[p.view];
      return p.view + ': el volumen corriente objetivo fue de ' + rangeLabel(a, b) + ' en el grupo de intervención y de ' + rangeLabel(c, d) + ' mL/kg de peso corporal predicho en el control. [[L09 s. 10]]';
    }
  });

  VIZ.lt04_manevra = (el) => SEKIL.grafik(el, {
    baslik: 'Duración de la presión alta mantenida en los estudios', vb: [610, 265], vbDar: [360, 275],
    secenek: choice('Estudio', [ ['lovs', 'LOVS · corta'], ['kung', 'Kung · larga'] ]),
    x: { min: 0, max: 125, ad: 'Duración (s)', adimlar: [0, 40, 60, 120] },
    y: { min: 0, max: 50, ad: 'Presión (cmH₂O)', adimlar: [0, 20, 35, 40] },
    dikey: () => [{ x: 60, renk: 'muted' }],
    ek(S, p, X, Y) {
      const brief = p.view === 'lovs', end = brief ? 40 : 120, pressure = brief ? 40 : 35;
      const color = brief ? 'basic' : 'clin';
      return S.cizgi([ [X(0), Y(pressure)], [X(end), Y(pressure)] ], { renk: color, w: 5 })
        + S.daire(X(end), Y(pressure), 5, { dolgu: color, renk: color })
        + S.t(X(end / 2), Y(pressure) - 12, end + ' s', middle)
        + S.t(X(60) + 6, Y(9), '1 min', { c: 'k m' });
    },
    okuma: p => p.view === 'lovs'
      ? 'En el LOVS, la presión en la vía aérea se mantuvo en 40 cmH₂O durante 40 segundos. La guía formula una recomendación débil en contra del uso rutinario de maniobras cortas. [[L09 s. 15]]'
      : 'En el estudio de Kung, la PEEP se mantuvo en 35 cmH₂O durante dos minutos. La guía formula una recomendación fuerte en contra de las maniobras largas de presión alta. [[L09 s. 14–15]]'
  });

  VIZ.lt04_pozisyon = (el) => SEKIL.cizim(el, {
    baslik: 'Decúbito prono en un paciente despierto no intubado',
    giris: 'Fíjese en la orientación del tórax respecto a la cama y en que el paciente está despierto. [[L09 s. 18]]',
    gorunumler: [{ ad: 'Prono despierto', resim: '../img/literatur/04-pron.webp', en: 1024, boy: 525,
      noktalar: [
        { x: 136, y: 232, ad: 'Paciente despierto', metin: 'En la insuficiencia respiratoria hipoxémica aguda por COVID-19, hay una recomendación débil de decúbito prono despierto para reducir el riesgo de intubación en pacientes no intubados. [[L09 s. 18]]' },
        { x: 345, y: 213, ad: 'Tronco en prono', metin: 'El tórax está orientado hacia la cama. La sesión ininterrumpida de al menos 16 horas recomendada en el paciente intubado corresponde a otro grupo de pacientes. [[L09 s. 17–18]]' }
      ] }]
  });

  VIZ.lt04_ekstra = (el) => SEKIL.sahne(el, {
    baslik: 'Intercambio de gases en el corte de una fibra de membrana', vb: [560, 260], vbDar: [360, 260],
    hareket: true, sure: 8,
    secenek: choice('Soporte', [ ['ecmo', 'VV-ECMO'], ['co2', 'ECCO₂R'] ]),
    ciz(S, t, p) {
      const w = S.w, left = 22, right = w - 22, mid = w / 2;
      // Boyuna kesit: ortada lifin gaz lümeni, iki yanında kan.
      let s = '<rect x="' + left + '" y="32" width="' + (w - 44) + '" height="196" rx="22" fill="var(--c-clin-soft)"/>';
      s += '<path d="M22 99 Q' + mid + ' 87 ' + right + ' 99 V164 Q' + mid + ' 152 22 164Z" fill="var(--c-basic-soft)" stroke="var(--c-basic)" stroke-width="3"/>';
      for (let i = 0; i < 8; i++) {
        const x = left + 18 + ((i / 8 + t / 8) % 1) * (w - 80);
        const y = i % 2 ? 199 : 58;
        s += '<g transform="translate(' + x + ' ' + y + ') rotate(-12)"><ellipse rx="12" ry="6" fill="var(--c-clin)"/><ellipse rx="6" ry="2.5" fill="var(--c-clin-soft)"/></g>';
      }
      s += S.t(mid, 22, 'Sangre', middle) + S.t(mid, 251, 'Sangre', middle)
        + S.t(mid, 137, 'Gas en la fibra', middle);
      function diffusion(x, from, to, name, color) {
        const pts = [ [x, from], [x, to] ];
        return S.ok(pts, { renk: color }) + S.akis(pts, t, { n: 2, hiz: .5, r: 3.5, renk: color })
          + S.t(x + 10, from + 11, name, { c: 'b', renk: color });
      }
      s += diffusion(w * .28, 66, 121, 'CO₂', 'clin');
      if (p.view === 'ecmo') s += diffusion(w * .66, 143, 196, 'O₂', 'basic');
      return s;
    },
    metin: p => p.view === 'ecmo'
      ? 'A través de la pared de la fibra de membrana, el O₂ pasa a la sangre y el CO₂ al lado del gas. La VV-ECMO oxigena la sangre venosa y elimina dióxido de carbono. [[L09 s. 19–20]]'
      : 'El objetivo de la ECCO₂R es eliminar CO₂. El flujo sanguíneo típico es de 200–1500 mL/min. Hay una recomendación fuerte en contra de su uso fuera de ensayos aleatorizados para reducir la mortalidad en el SDRA. [[L09 s. 25–26]]'
  });
})();
