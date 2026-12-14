/* Bölüm 78 · Açlık: nitel, etkileşimli şekiller. */
(function () {
  'use strict';
  const D78_VIZ = window.VIZ;
  const D78_RM = window.VIZ_YARDIM.RM;
  const D78_box = (S, x, y, w, h, text, color = 'accent') =>
    S.kutu(x, y, w, h, { yazi: text, renk: color, dolgu: color + '-soft', yc: 'k', lh: 20 });
  const D78_flow = (S, pts, t, color = 'accent', w = 2) =>
    S.ok(pts, { renk: color, w }) + (D78_RM ? '' : S.akis(pts, t, { renk: color, n: 3, r: 3.5 }));
  const D78_steps = (el, cfg) => {
    const stop = SEKIL.adim(el, cfg);
    // Kit hareketi durdurur; azaltılmış harekette özet/son adımı da seç.
    if (D78_RM) el.querySelector('[data-i="' + (cfg.adimlar.length - 1) + '"]').click();
    return stop;
  };

  const D78_hormonText = {
    tok: '<b>Alimentado.</b> Insulina alta, glucagón bajo: se favorecen la captación y el almacenamiento de glucosa. Seleccione el estado de ayuno. [[K1 s. 384]]',
    ac: '<b>Ayuno.</b> Cuando baja la glucosa, la insulina disminuye y el glucagón aumenta. El hígado aporta glucosa y empieza la lipólisis en el tejido adiposo; la prioridad es la glucosa para el cerebro y los eritrocitos. [[K1 s. 384]]',
    agir: '<b>Ayuno prolongado.</b> Insulina muy baja, glucagón alto: destacan la gluconeogénesis y la producción de cetonas; aumenta la liberación de aminoácidos del músculo. [[K1 s. 384]]'
  };
  D78_VIZ.f78_hormon = (el) => SEKIL.sahne(el, {
    baslik: 'Equilibrio hormonal tras la ingesta y en ayunas', vb: [640, 370], vbDar: [360, 540],
    secenek: { id: 'd', ad: 'Estado', liste: [{ d: 'tok', ad: 'Alimentado' }, { d: 'ac', ad: 'Ayuno' }, { d: 'agir', ad: 'Ayuno prolongado' }] },
    metin: (p) => D78_hormonText[p.d],
    ciz: (S, t, p) => {
      const cx = S.dar ? 180 : 150, y = 112;
      const tilt = p.d === 'tok' ? 22 : p.d === 'ac' ? -22 : -34;
      let s = S.t(cx, 24, 'Predominio relativo de las hormonas', { a: 'middle', c: 'b k' });
      s += S.cizgi([[cx - 86, y + tilt], [cx + 86, y - tilt]], { w: 4 });
      s += S.cizgi([[cx, y], [cx - 20, y + 44], [cx + 20, y + 44], [cx, y]], { renk: 'muted' });
      s += D78_box(S, cx - 142, y + tilt - 55, 112, 48, ['Insulina', p.d === 'tok' ? 'Nivel alto' : p.d === 'ac' ? 'Nivel bajo' : 'Muy bajo'], 'basic');
      s += D78_box(S, cx + 30, y - tilt - 55, 112, 48, ['Glucagón', p.d === 'tok' ? 'Nivel bajo' : 'Nivel alto'], 'warn');
      const x = S.dar ? 24 : 330, top = S.dar ? 200 : 22, w = S.dar ? 312 : 286;
      const labels = p.d === 'tok'
        ? [['Hígado', 'Se almacena glucosa'], ['Tejido adiposo', 'Reserva'], ['Músculo esquelético', 'Captación de glucosa']]
        : p.d === 'ac'
          ? [['Hígado', 'Glucogenólisis → glucosa'], ['Tejido adiposo', 'Lipólisis'], ['Músculo esquelético', 'La insulina baja']]
          : [['Hígado', 'Gluconeogénesis + cetonas'], ['Tejido adiposo', 'Ácidos grasos + glicerol'], ['Músculo esquelético', 'Liberación de aminoácidos']];
      labels.forEach((a, i) => { s += D78_box(S, x, top + i * 70, w, 56, a, ['accent', 'warn', 'crit'][i]); });
      const gy = S.dar ? 438 : 266;
      s += D78_box(S, 24, gy, S.w - 48, 90,
        [p.d === 'tok' ? 'Glucosa plasmática → captación / almacenamiento' : 'Se mantiene la glucosa plasmática', 'Cerebro + eritrocitos:', 'Persiste la necesidad de glucosa']);
      const path = [[x + w, top + 28], [x + w + 10, top + 28], [x + w + 10, gy - 12], [x + w - 25, gy - 12], [x + w - 25, gy - 2]];
      s += S.ok(p.d === 'tok' ? path.slice().reverse() : path, { renk: 'accent' });
      return s;
    }
  });

  const D78_evreText = [
    'El glucagón estimula la glucogenólisis en el hígado; la reserva de glucógeno se agota en 48 h. [[K1 s. 384]]',
    'El glucagón alto y la insulina baja favorecen la lipólisis. La β-oxidación de los ácidos grasos aporta la mayor parte de la energía en la fase temprana; el acetil-CoA que se acumula en el hígado se convierte en cetonas. El glicerol participa en la gluconeogénesis. [[K1 s. 384]]',
    'Aumenta la gluconeogénesis; sus fuentes son el glicerol, el lactato y los aminoácidos. La insulina muy baja incrementa la producción de cetonas. [[K1 s. 384]]',
    'Los tejidos se adaptan a las cetonas y la gluconeogénesis disminuye lentamente; las cetonas llegan hasta 7 mmol/L y baja la TMB. Aumenta la contribución de los aminoácidos. La explicación del valor de 100–120 g/día que el libro da para el cerebro está en la Nota del Atlas de abajo. [[K1 s. 384]]'
  ];
  D78_VIZ.f78_evre = (el) => D78_steps(el, {
    baslik: 'Cambios en las vías de obtención de energía durante el ayuno', vb: [640, 480], vbDar: [360, 570], hareket: true, sure: 7,
    adimlar: ['24–48 h: glucógeno', '24–48 h: grasa', 'Días siguientes', 'Semanas siguientes'].map((ad, i) => ({
      ad, metin: D78_evreText[i], ciz: (S, t) => {
        const w = S.w, cx = w / 2, bw = S.dar ? 300 : 450, left = (w - bw) / 2;
        const times = ['24–48 h', 'Días', 'Semanas'];
        let s = times.map((v, k) => D78_box(S, 8 + k * (w - 16) / 3, 8, (w - 28) / 3, 32, v, k === (i < 2 ? 0 : i - 1) ? 'accent' : 'basic')).join('');
        if (i === 0) {
          s += D78_box(S, left, 65, bw, 90, ['Hígado', 'Glucógeno → glucosa']);
          s += S.kutu(left + 20, 132, bw - 40, 9, { dolgu: 'line', renk: 'line' });
          const remain = D78_RM ? 0 : Math.max(0, 1 - t / 7);
          if (remain) s += S.kutu(left + 20, 132, (bw - 40) * remain, 9, { dolgu: 'accent', renk: 'accent' });
          s += S.t(cx, 181, 'El glucógeno se agota en 48 h', { a: 'middle', c: 'k' });
          s += D78_flow(S, [[cx, 193], [cx, 240]], t);
          s += D78_box(S, left, 248, bw, 56, ['Sangre', 'Glucosa plasmática']);
          s += D78_flow(S, [[cx, 310], [cx, 358]], t);
          s += D78_box(S, left, 366, bw, 64, ['Cerebro + eritrocitos', 'Uso de glucosa']);
        } else if (i === 1) {
          s += D78_box(S, left, 60, bw, 60, ['Tejido adiposo: triglicérido', 'Lipólisis → ácidos grasos + glicerol'], 'warn');
          s += D78_flow(S, [[cx, 123], [cx, 170]], t, 'warn');
          s += D78_box(S, left, 177, bw, 68, ['Ácidos grasos → β-oxidación', 'Energía + acetil-CoA ↑'], 'warn');
          s += D78_flow(S, [[cx, 250], [cx, 294]], t, 'warn');
          s += D78_box(S, left, 302, bw, 65, ['Mitocondria hepática', 'Acetil-CoA → cuerpos cetónicos'], 'clin');
          s += D78_flow(S, [[cx, 372], [cx, 404]], t, 'clin');
          s += S.t(cx, 429, 'Cetonas → sangre → tejidos', { a: 'middle', c: 'b k', renk: 'clin' });
          s += S.t(cx, S.dar ? 476 : 463, 'Glicerol → gluconeogénesis', { a: 'middle', c: 'k', renk: 'warn' });
        } else {
          const small = (w - 40) / 3;
          [['Grasa', 'Glicerol'], ['Sangre', 'Lactato'], ['Músculo', 'Aminoácidos']].forEach((a, k) => {
            const x = 10 + k * (small + 10), col = ['warn', 'accent', 'crit'][k];
            s += D78_box(S, x, 66, small, 64, a, col);
            s += D78_flow(S, [[x + small / 2, 134], [x + small / 2, 157], [cx, 194]], t, col, i === 3 && k === 2 ? 4 : 2);
          });
          s += D78_box(S, left, 202, bw, 66, ['Hígado', i === 2 ? 'Gluconeogénesis ↑' : 'La gluconeogénesis disminuye']);
          s += D78_flow(S, [[cx - 60, 273], [cx - 60, 313]], t, 'accent', i === 2 ? 4 : 1.5);
          s += D78_flow(S, [[cx + 60, 273], [cx + 60, 313]], t, 'clin', i === 3 ? 5 : 3);
          s += D78_box(S, left, 320, bw, 66, ['Sangre → tejidos', i === 2 ? 'Glucosa + cetonas ↑' : 'Uso de cetonas ↑; persiste el uso de glucosa'], 'clin');
          s += S.t(cx, 414, i === 2 ? 'Insulina: muy baja' : 'Cetonas ≤ 7 mmol/L · TMB ↓', { a: 'middle', c: 'b k' });
          if (i === 3) s += S.t(cx, 441, ['Cerebro: 100–120 g/día (libro)', 'Véase la Nota del Atlas de abajo.'], { a: 'middle', c: 'k' });
        }
        return s;
      }
    }))
  });

  const D78_muscle = (x) => x <= 50 ? 100 - 0.3 * x : Math.max(0, 85 - 3 * (x - 50));
  const D78_curves = [
    { f: (x) => Math.max(0, 100 * (1 - x / 2)), renk: 'accent' },
    { f: (x) => Math.max(0, 100 * (1 - x / 50)), renk: 'warn' },
    { f: D78_muscle, renk: 'crit' },
    { f: (x) => 72 * Math.min(1, x / 21), renk: 'clin', kesik: true }
  ];
  D78_VIZ.f78_sure = (el) => SEKIL.grafik(el, {
    baslik: 'Reservas de combustible y tendencia de las cetonas (esquemático)', vb: [640, 360], vbDar: [380, 400],
    x: { min: 0, max: 70, ad: 'Duración del ayuno (días)', adimlar: [0, 10, 20, 30, 40, 50, 60, 70] },
    y: { min: 0, max: 100, ad: 'Reserva (% inicial)', adimlar: [0, 50, 100] },
    param: [{ id: 'g', ad: 'Día', min: 0, max: 70, adim: 1, deger: 1, birim: 'día' }],
    egriler: D78_curves,
    dikey: (p) => [{ x: p.g }], yatay: () => [{ y: 50, renk: 'crit' }],
    bolgeler: () => [{ x1: 40, x2: 60, renk: 'warn-soft' }],
    noktalar: (p) => D78_curves.map((e) => ({ x: p.g, y: e.f(p.g), renk: e.renk })),
    ek: (S, p, X, Y) => {
      // Sabit açıklama alanı eğrilerin altındaki boş bölgede; uçta taşan etiket yok.
      let s = '';
      ['Glucógeno', 'Grasa', 'Músculo', 'Cetonas*'].forEach((label, i) => {
        const x = X(7), y = Y(36) + i * 21;
        s += S.cizgi([[x, y - 4], [x + 24, y - 4]], { renk: D78_curves[i].renk, kesik: i === 3, w: 3 });
        s += S.t(x + 32, y, label, { c: 'k' });
      });
      s += S.t(X(50), Y(96), ['Grasa agotada', '40–60 días'], { a: 'middle', c: 'k' });
      s += S.t(X(68), Y(50) + 19, 'Mitad del músculo', { a: 'end', c: 'k', renk: 'crit' });
      return s;
    },
    okuma: (p) => {
      let m;
      if (D78_muscle(p.g) <= 50) m = 'La curva muscular esquemática ha llegado a la mitad: la musculatura respiratoria no puede eliminar las secreciones y puede desarrollarse neumonía. Este día no es una estimación del momento de la muerte. [[K1 s. 385]]';
      else if (p.g >= 40) m = 'En un varón de 70 kg la reserva de grasa dura 40–60 días. Aumenta el uso de aminoácidos musculares. En el ayuno grave solo se realizan los movimientos imprescindibles para sobrevivir; cuando disminuye la actividad simpática, se dificulta el control de la temperatura y de la presión arterial. [[K1 s. 384–385]]';
      else if (p.g >= 21) m = 'Los tejidos se adaptan a las cetonas; las cetonas llegan como máximo a 7 mmol/L y la TMB es baja. Disminuye el movimiento innecesario. [[K1 s. 384]]';
      else if (p.g > 2) m = 'El glucógeno se ha agotado; aumentan la gluconeogénesis y la producción de cetonas. [[K1 s. 384]]';
      else m = p.g === 2 ? '48 h: se agota el glucógeno hepático; la lipólisis y la β-oxidación aportan energía. [[K1 s. 384]]' : 'El glucógeno hepático disminuye; la lipólisis y la β-oxidación aportan energía en la fase temprana. [[K1 s. 384]]';
      return '<b>Día ' + p.g + '.</b> ' + m + '<br><b>*Cetonas:</b> la línea discontinua es solo una tendencia cualitativa; no se lee en el eje de porcentaje.';
    }
  });

  D78_VIZ.f78_eras = (el) => SEKIL.sahne(el, {
    baslik: 'Ayuno preoperatorio y carga de hidratos de carbono', vb: [640, 440], vbDar: [360, 620],
    secenek: { id: 's', ad: 'Enfoque', liste: [{ d: 'gel', ad: 'Ayuno tradicional' }, { d: 'kh', ad: 'Carga de hidratos de carbono' }] },
    metin: (p) => p.s === 'gel'
      ? '<b>Tradicional.</b> Ayuno de al menos 6 h, a menudo más largo; se suma a la resistencia a la insulina y al catabolismo proteico de la cirugía. [[K1 s. 385]]'
      : '<b>Carga de hidratos de carbono.</b> Bebida con hidratos de carbono hasta 2 h antes de la cirugía: disminuyen la resistencia a la insulina y la pérdida muscular, y no aumenta el riesgo de aspiración. Se piensa que el efecto ahorrador de proteínas se debe a que la insulina impide su degradación. [[K1 s. 385]]',
    ciz: (S, t, p) => {
      const kh = p.s === 'kh', w = S.w;
      let s = S.t(20, 25, 'Noche', { c: 'k' }) + S.t(w - 20, 25, 'Inducción', { a: 'end', c: 'k' });
      s += S.ok([[24, 44], [w - 24, 44]], { renk: 'muted' });
      s += D78_box(S, 20, 60, w - 40, 66, kh ? ['Bebida con carbohidratos', 'Hasta 2 h antes'] : ['Ayuno ≥ 6 h', 'A menudo más largo'], kh ? 'ok' : 'basic');
      const bw = S.dar ? 320 : 290;
      const rows = [
        ['Resistencia a la insulina', kh ? 'disminuye' : 'aumenta', kh ? 0.3 : 0.85],
        ['Pérdida muscular', kh ? 'disminuye' : 'aumenta', kh ? 0.3 : 0.85],
        ['Riesgo de aspiración', kh ? 'no aumenta' : 'comparación', 0.5]
      ];
      rows.forEach((r, i) => {
        const y = 156 + 54 * i, col = i === 2 ? 'basic' : kh ? 'ok' : 'crit';
        s += S.t(22, y, r[0], { c: 'k' }) + S.t(20 + bw, y, r[1], { a: 'end', c: 'k', renk: col });
        s += S.kutu(22, y + 10, bw - 4, 10, { dolgu: 'line', renk: 'line' });
        s += S.kutu(22, y + 10, (bw - 4) * r[2], 10, { dolgu: col, renk: col });
      });
      s += S.t(22, 320, ['Hiperglucemia: consecuencia de la cirugía.', 'Aquí no se cuantifica la diferencia con la carga.'], { c: 'k' });
      const px = S.dar ? 20 : 334, py = S.dar ? 364 : 146, pw = S.dar ? 320 : 286;
      s += D78_box(S, px, py, pw, 170, ['Paquete de recuperación mejorada', 'Bloqueo neuroaxial', 'Movilización temprana', 'Carga de hidratos de carbono', '↓ Estancia y complicaciones'], 'ok');
      s += S.t(w / 2, S.dar ? 570 : 398, kh ? 'Insulina → suprime la degradación proteica' : 'Los indicadores son una comparación cualitativa', { a: 'middle', c: 'k' });
      return s;
    }
  });

  const D78_refeedText = [
    'La insulina está muy baja. Avance para seguir el reinicio de la nutrición. [[K1 s. 385]]',
    'La glucosa plasmática sube; las células β del páncreas secretan una cantidad muy grande de insulina. [[K1 s. 385]]',
    'La insulina aumenta la captación celular de glucosa, K⁺, Mg²⁺ y fosfato; los niveles plasmáticos caen rápidamente. El síndrome suele comenzar unos días después de reiniciar la alimentación. [[K1 s. 385]]',
    'La retención excesiva de Na⁺ y agua, de mecanismo desconocido, aumenta el líquido extracelular; puede desencadenar una insuficiencia ventricular izquierda. [[K1 s. 385]]',
    'Los hidratos de carbono aumentan el CR. El sistema respiratorio, debilitado por la degradación muscular, debe aumentar la ventilación alveolar (V̇A) para eliminar el CO₂ adicional producido. [[K1 s. 385]]',
    'La nutrición se inicia lentamente y los electrolitos se corrigen de forma agresiva. Riesgo: ayuno ≥5 días; pacientes de cirugía urgente y de cuidados intensivos. [[K1 s. 385]]'
  ];
  D78_VIZ.f78_yeniden = (el) => D78_steps(el, {
    baslik: 'Desplazamiento al interior de la célula y carga sobre los órganos en la realimentación', vb: [640, 500], vbDar: [360, 570], hareket: true, sure: 7,
    adimlar: ['En el ayuno', 'Alimentación', 'Paso a la célula', 'Líquidos y corazón', 'Respiración', 'Tratamiento'].map((ad, i) => ({
      ad, metin: D78_refeedText[i], ciz: (S, t) => {
        const w = S.w, cx = w / 2, cy = 246, radius = S.dar ? 66 : 76;
        let s = D78_box(S, 20, 10, w - 40, 66, ['Célula β pancreática', i === 0 ? 'Insulina muy baja' : i === 5 ? 'Alimentar despacio · corregir electrolitos' : 'Alimentación → glucosa ↑ → insulina ↑'], i === 5 ? 'ok' : 'basic');
        s += D78_flow(S, [[cx, 82], [cx, 141]], i ? t : 0, 'basic', i === 0 ? 1 : 4);
        s += S.t(cx + 10, 117, 'Insulina', { c: 'k', renk: 'basic' });
        s += S.t(20, 155, 'Plasma', { c: 'b k' });
        s += S.daire(cx, cy, radius, { renk: 'basic', dolgu: 'basic-soft' });
        s += S.t(cx, cy - 6, ['Intracelular', i >= 2 ? 'Captación ↑' : ''], { a: 'middle', c: 'b k' });
        const items = [
          ['Glucosa', 20, 172, cx - radius, cy - 28, 'accent'],
          ['K⁺', w - 96, 172, cx + radius, cy - 28, 'crit'],
          ['Mg²⁺', 20, 294, cx - radius, cy + 28, 'crit'],
          ['Fosfato', w - 96, 294, cx + radius, cy + 28, 'crit']
        ];
        items.forEach(([label, x, y, ex, ey, color]) => {
          s += D78_box(S, x, y, 76, 38, label, color);
          if (i >= 2 && i !== 5) s += D78_flow(S, [[x + 38, y < cy ? y + 40 : y - 4], [ex, ey]], t, color);
        });
        const outcome = [
          ['Inicio: insulina baja', 'Aún sin alimentación'],
          ['Nutrientes → glucosa plasmática ↑', 'La secreción de insulina aumenta mucho'],
          ['Plasma: fosfato ↓ · K⁺ ↓ · Mg²⁺ ↓', 'Hipofosfatemia · hipopotasemia', 'Hipomagnesemia'],
          ['Retención de Na⁺ + agua', 'Líquido extracelular ↑', 'Riesgo de insuficiencia ventricular izquierda'],
          ['Hidratos de carbono → CR ↑ → CO₂ ↑', 'Músculos respiratorios débiles', 'V̇A debe aumentar'],
          ['Iniciar la nutrición despacio', 'Reponer K⁺ · Mg²⁺ · fosfato', 'Vigilar líquidos, corazón y respiración']
        ][i];
        s += D78_box(S, 20, 370, w - 40, 98, outcome, i === 5 ? 'ok' : i >= 2 ? 'crit' : 'basic');
        if (i === 5) s += S.ok([[35, 366], [35, 342]], { renk: 'ok' }) + S.ok([[w - 35, 366], [w - 35, 342]], { renk: 'ok' });
        if (S.dar) s += S.t(cx, 512, i === 5 ? 'Riesgo: ayuno ≥ 5 días' : 'En el paso siguiente, siga el mecanismo', { a: 'middle', c: 'k' });
        return s;
      }
    }))
  });

  const D78_systems = [
    ['sol', 'Respiración', 'Alcalosis · bradipnea', 'La purga puede producir alcalosis metabólica; el centro respiratorio la compensa parcialmente con bradipnea.', '[[K1 s. 385]]', 0, 105],
    ['kalp', 'Cardiovascular', 'Presión ↓ · arritmia', 'La actividad simpática eferente disminuye: hipotensión y bradicardia. Los electrolitos afectan al ECG; pueden aparecer arritmia perioperatoria y contractilidad alterada. El exceso de líquidos puede causar insuficiencia cardiaca.', '[[K1 s. 385]]', 12, 123],
    ['sin', 'Digestivo', 'Estómago lleno', 'El vómito puede producir hiperplasia de las glándulas salivales, caries, estenosis esofágica y desgarro de Mallory–Weiss. El vaciamiento gástrico se prolonga: estómago lleno, inducción de secuencia rápida. El libro señala que el síndrome de realimentación es casi la regla.', '[[K1 s. 385]]', 10, 158],
    ['bob', 'Renal', 'Electrolitos · TFG ↓', 'Alteraciones de K⁺, Mg²⁺, Ca²⁺ y Cl⁻, sobre todo en el abuso de diuréticos y laxantes; la filtración glomerular suele estar alterada.', '[[K1 s. 385–386]]', -18, 176],
    ['isi', 'Temperatura', 'Hipotermia', 'La poca grasa subcutánea y el escalofrío insuficiente predisponen a la hipotermia. Además del calentamiento habitual, puede ser necesario aumentar la temperatura del quirófano.', '[[K1 s. 386]]', 38, 90],
    ['poz', 'Posición', 'Lesión nerviosa', 'La pérdida del panículo adiposo predispone a la lesión de nervios periféricos; se debe colocar al paciente con cuidado y acolchar los puntos de apoyo.', '[[K1 s. 386]]', -57, 158],
    ['ilac', 'Fármacos', 'Fármaco libre ↑', 'La baja concentración de proteínas plasmáticas aumenta la fracción libre del fármaco: la dosis se ajusta en función de esta fracción y del peso. La disminución de la TMB y el deterioro de la función renal pueden reducir el aclaramiento; la hipopotasemia y la hipocalcemia pueden prolongar el bloqueo neuromuscular.', '[[K1 s. 386]]', 58, 187]
  ];
  D78_VIZ.f78_anoreksi = (el) => {
    el.classList.add('f78-harita');
    return SEKIL.sahne(el, {
    baslik: 'Riesgos anestésicos en la anorexia por sistemas', vb: [640, 380], vbDar: [360, 530],
    secenek: { id: 's', ad: 'Seleccione un sistema', liste: D78_systems.map((a) => ({ d: a[0], ad: a[1] })) },
    metin: (p) => { const a = D78_systems.find((v) => v[0] === p.s); return '<b>' + a[1] + '.</b> ' + a[3] + ' ' + a[4]; },
    ciz: (S, t, p) => {
      const cx = S.dar ? 180 : 320;
      let s = S.daire(cx, 42, 23, { renk: 'muted', dolgu: 'basic-soft' });
      s += S.cizgi([[cx - 22, 72], [cx - 30, 134], [cx - 18, 205], [cx + 18, 205], [cx + 30, 134], [cx + 22, 72], [cx - 22, 72]], { renk: 'muted', dolgu: 'basic-soft' });
      s += S.cizgi([[cx - 22, 80], [cx - 57, 158], [cx - 58, 192]], { renk: 'muted', w: 7 });
      s += S.cizgi([[cx + 22, 80], [cx + 57, 158], [cx + 58, 192]], { renk: 'muted', w: 7 });
      s += S.cizgi([[cx - 13, 205], [cx - 24, 267]], { renk: 'muted', w: 9 });
      s += S.cizgi([[cx + 13, 205], [cx + 24, 267]], { renk: 'muted', w: 9 });
      D78_systems.forEach((a, i) => {
        const selected = a[0] === p.s, col = selected ? 'accent' : 'basic';
        s += S.daire(cx + a[5], a[6], selected ? 10 : 5, { renk: col, dolgu: selected ? 'accent' : 'paper' });
        if (!S.dar) {
          const x = i % 2 === 0 ? 12 : 424, y = 14 + Math.floor(i / 2) * 86;
          s += S.cizgi([[cx + a[5], a[6]], [i % 2 === 0 ? x + 204 : x, y + 30]], { renk: col, soluk: !selected });
          s += D78_box(S, x, y, 204, 64, [a[1], a[2]], col);
        } else {
          const x = 10 + (i % 2) * 176, y = 286 + Math.floor(i / 2) * 58;
          s += D78_box(S, x, y, 164, 50, [a[1], a[2]], col);
        }
      });
      return s;
    }
    });
  };
})();
