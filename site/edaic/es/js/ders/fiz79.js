/* Bölüm 79 · Stres yanıtı — nitel, etkileşimli SEKIL modelleri. */
(function () {
  'use strict';
  const D79_VIZ = window.VIZ;
  const D79_RM = window.VIZ_YARDIM.RM;
  const D79_agirlik = ['', 'Trauma leve', 'Trauma moderado', 'Trauma grave'];
  function D79_satir(text, limit) {
    return String(text).split('\n').flatMap(line => {
      const out = []; let row = '';
      line.split(' ').forEach(word => {
        if (row && (row + ' ' + word).length > limit) { out.push(row); row = word; }
        else row += (row ? ' ' : '') + word;
      });
      out.push(row); return out;
    });
  }
  function D79_kart(S, x, y, w, text, renk = 'accent', h) {
    const lines = D79_satir(text, Math.floor((w - 22) / (S.dar ? 8.1 : 7.5)));
    const height = h || Math.max(42, lines.length * 19 + 20);
    return { h: height, s: S.kutu(x, y, w, height, { renk, dolgu: renk + '-soft' }) + S.t(x + w / 2, y + height / 2 + 5 - (lines.length - 1) * 9.5, lines, { a: 'middle', lh: 19 }) };
  }
  function D79_yol(S, pts, t, renk, active = true, n = 4) {
    return S.ok(pts, { renk, soluk: !active }) + (active ? S.akis(pts, t, { renk, n, hiz: 0.22 }) : '');
  }
  function D79_adim(el, cfg) {
    const clean = SEKIL.adim(el, cfg);
    if (D79_RM) el.querySelector('[data-i="' + (cfg.adimlar.length - 1) + '"]').click();
    return clean;
  }

  D79_VIZ.f79_tetik = el => D79_adim(el, {
    baslik: 'Vías nerviosa y de las citocinas desde la lesión hasta el hipotálamo',
    vb: [640, 540], vbDar: [360, 600], hareket: true,
    adimlar: [
      ['Estresor', 'El traumatismo, la quemadura, la cirugía y la enfermedad crítica desencadenan la respuesta al estrés. La magnitud de la respuesta se relaciona con la del factor estresante.'],
      ['Vía nerviosa', 'Las aferencias autónomas y sensitivas llevan el estímulo desde la zona lesionada hasta el hipotálamo.'],
      ['Inflamación local', 'La liberación de citocinas, la activación del complemento, el reclutamiento de leucocitos, la activación plaquetaria y la cascada de la coagulación forman la respuesta local.'],
      ['Paso de citocinas a la sangre', 'La IL-6, los interferones y el TNF pasan a la circulación sistémica y estimulan el hipotálamo.'],
      ['Comienza la respuesta', 'El hipotálamo activa el sistema simpático y la hipófisis; se producen respuestas metabólica, inmunitaria y hematológica.']
    ].map(([ad, metin], i) => ({ ad, metin: metin + ' [[K1 s. 387]]', ciz: (S, t) => {
      const cx = S.w / 2, bottom = S.dar ? 340 : 280;
      const left = cx - 125, right = cx + 125;
      let s = D79_kart(S, cx - 95, 20, 190, 'Hipotálamo', 'accent', 44).s;
      const nerve = [[left, bottom], [left, 86], [cx - 65, 64]];
      const blood = [[right, bottom], [right, 86], [cx + 65, 64]];
      s += S.cizgi(blood, { renk: 'crit-soft', w: 16 });
      s += D79_yol(S, nerve, t, 'basic', i === 1 || i === 4);
      s += D79_yol(S, blood, t, 'crit', i === 3 || i === 4);
      if (i !== 4) s += S.t(left + 12, 113, ['Aferencias', 'autónomas y', 'sensitivas'], { lh: 19 });
      s += S.t(right - 12, 195, ['Circulación', 'sistémica', 'IL-6 · TNF', 'Interferones'], { a: 'end', lh: 19 });
      const labels = i === 2 ? ['Zona de la lesión', 'Liberación de citocinas', 'Activación del complemento', 'Reclutamiento de leucocitos', 'Activación plaquetaria', 'Cascada de la coagulación'] : ['Zona de la lesión', 'Trauma · Quemadura', 'Cirugía · Enfermedad crítica'];
      s += D79_kart(S, cx - 155, bottom, 310, labels.join('\n'), 'crit', i === 2 ? 154 : 90).s;
      if (i !== 2) s += S.cizgi([[cx - 136, bottom + 12], [cx - 143, bottom + 24], [cx - 133, bottom + 33]], { renk: 'crit', kesik: true });
      if (i === 0) s += S.t(cx, bottom + 120, ['Estresor leve → respuesta leve', 'Estresor intenso → respuesta intensa'], { a: 'middle', lh: 21 });
      if (i === 4) {
        s += D79_kart(S, cx - 105, 91, 210, 'Actividad simpática eferente ↑\nHormonas hipofisarias', 'warn', 62).s;
        s += S.ok([[cx, 64], [cx, 91]], { renk: 'accent' });
        s += S.t(cx, bottom + 120, ['Metabólica · Inmunitaria', 'Respuesta hematológica'], { a: 'middle', lh: 21 });
      }
      return s;
    } }))
  });

  function D79_eksenCiz(S, t, step) {
    const w = S.dar ? 316 : 284, x1 = 22, x2 = S.dar ? 22 : 334;
    let s = D79_kart(S, S.w / 2 - 100, 12, 200, 'Hipotálamo', 'accent', 44).s;
    function column(x, y, title, rows, renk, active) {
      let g = D79_kart(S, x, y, w, title, renk, 42).s;
      const path = S.dar ? [[12, 56], [12, y + 21], [x, y + 21]] : [ [S.w / 2, 56], [S.w / 2, 66], [x + w / 2, 66], [x + w / 2, y]];
      g += D79_yol(S, path, t, renk, active);
      y += 62;
      rows.forEach(text => {
        const box = D79_kart(S, x + 20, y, w - 20, text, renk);
        g += D79_yol(S, [[x + 8, y - 20], [x + 8, y + box.h / 2], [x + 20, y + box.h / 2]], t, renk, active, 2);
        g += box.s; y += box.h + 16;
      });
      return g;
    }
    s += column(x1, 80, 'Sistema simpático ↑', [
      'Médula suprarrenal\nAdrenalina ↑ (sistémica)',
      'Terminaciones simpáticas\nParte de la noradrenalina pasa a la circulación',
      'Riñón: renina ↑\n→ Angiotensina II\n→ Corteza suprarrenal\n→ Aldosterona ↑',
      'Páncreas (Langerhans)\nα: glucagón ↑\nβ: insulina ↓'
    ], 'warn', step !== 1);
    s += column(x2, S.dar ? 550 : 80, 'Hipófisis', [
      'ACTH → Corteza suprarrenal\n→ Cortisol ↑\nHormona del estrés',
      'GH ↑',
      'ADH ↑ → Túbulo colector\nReabsorción de agua ↑',
      'Otras hormonas hipofisarias: sin cambios (según el libro)'
    ], 'accent', step !== 0);
    const y = S.dar ? 1000 : 560;
    if (step === 2) {
      s += D79_kart(S, S.w / 2 - 150, y, 300, 'Aldosterona + cortisol\nEfecto mineralocorticoide\n↓\nRiñón: reabsorción de\nNa⁺ y agua ↑', 'basic').s;
      s += S.ok([ [S.w / 2, y - 25], [S.w / 2, y]], { renk: 'basic', w: 3 });
    }
    return s;
  }
  D79_VIZ.f79_eksen = el => D79_adim(el, {
    baslik: 'Hormonas de las ramas simpática e hipofisaria', vb: [640, 700], vbDar: [360, 1140], hareket: true,
    adimlar: [
      ['Rama simpática', 'Aumentan la adrenalina, el paso de noradrenalina a la circulación, la actividad del sistema renina–angiotensina–aldosterona y el glucagón; disminuye la insulina.'],
      ['Rama hipofisaria', 'La ACTH aumenta el cortisol; aumentan la GH y la ADH. La ADH incrementa la reabsorción de agua en el túbulo colector.'],
      ['Convergencia renal', 'El efecto mineralocorticoide de la aldosterona y el cortisol aumenta la reabsorción de Na⁺ y agua.']
    ].map(([ad, metin], i) => ({ ad, metin: metin + ' [[K1 s. 387]]', ciz: (S, t) => D79_eksenCiz(S, t, i) }))
  });

  D79_VIZ.f79_metab = el => {
    const clean = SEKIL.sahne(el, {
      baslik: 'Efectos cualitativos de la gravedad del trauma y del tiempo sobre la glucosa, la proteína y la grasa',
      vb: [640, 770], vbDar: [360, 930], hareket: true,
      param: [
        { id: 'a', ad: 'Gravedad del trauma', min: 1, max: 3, adim: 1, deger: D79_RM ? 3 : 2 },
        { id: 'h', ad: 'Tras la lesión', min: 0, max: 48, adim: 1, deger: D79_RM ? 24 : 6, birim: 'h' }
      ],
      ciz: (S, t, p) => {
        const x = 20, w = S.w - 40, cx = S.w / 2;
        let s = D79_kart(S, x, 15, w, 'Carbohidratos', 'warn', 42).s;
        s += S.t(cx, 82, ['Insulina ↓ · Glucagón ↑', 'Antiinsulínicos: catecolaminas,', 'cortisol y, en menor grado, GH'], { a: 'middle', lh: 21 });
        const bh = p.h > 0 ? p.a * 18 : 0;
        s += S.kutu(x + 12, 145, 35, 64, { renk: 'warn' });
        if (bh) s += S.kutu(x + 15, 206 - bh, 29, bh, { renk: 'warn', dolgu: 'warn', r: 2 });
        s += S.t(x + 65, 165, ['Glucosa plasmática', 'Hiperglucemia ∝ gravedad', D79_agirlik[p.a] + ''], { lh: 21 });
        s += D79_kart(S, x, 235, w, 'Proteína', 'clin', 42).s;
        s += S.t(cx, 300, ['Cortisol: degradación y gluconeogénesis ↑', 'GH: predomina el efecto anabólico;', 'puede limitar la degradación muscular'], { a: 'middle', lh: 21 });
        const active = p.h >= 12, shrink = active ? p.a * 6 : 0;
        s += D79_kart(S, x + shrink / 2, 365 + shrink / 2, 100 - shrink, 'Músculo', 'clin', 54 - shrink).s;
        s += D79_kart(S, S.w - 132, 365, 112, 'Hígado', 'clin', 54).s;
        const path = [[x + 100, 392], [S.w - 132, 392]];
        s += D79_yol(S, path, t * (p.h <= 14 ? 0.35 : 1), 'clin', active, p.a + 1);
        s += S.t(cx, 354, 'Aminoácidos', { a: 'middle' });
        const state = p.h === 0 ? 'Momento de la lesión' : p.h < 12 ? 'Anabolismo proteico suprimido' : p.h <= 14 ? '12–14 h: empieza la degradación muscular' : 'La degradación muscular continúa';
        s += S.t(cx, 446, state, { a: 'middle' });
        if (active) {
          s += S.ok([ [S.w - 76, 419], [S.w - 76, 470], [cx, 470], [cx, 486]], { renk: 'clin' });
          s += D79_kart(S, x, 486, w, 'Gluconeogénesis + proteínas de fase aguda\nNitrógeno eliminado > nitrógeno aportado\nBalance nitrogenado negativo', 'clin', 88).s;
        }
        const y = S.dar ? 605 : 600;
        s += D79_kart(S, x, y, w, 'Grasa', 'accent', 42).s;
        s += S.t(cx, y + 66, ['Glucagón ↑ · Insulina ↓', 'Catecolaminas, cortisol y GH ↑'], { a: 'middle', lh: 21 });
        s += D79_kart(S, x, y + 105, 110, 'Tejido adiposo', 'accent', 44).s;
        s += D79_yol(S, [[x + 110, y + 127], [S.w - 130, y + 127]], t, 'accent', p.h > 0, p.a + 1);
        s += D79_kart(S, S.w - 130, y + 100, 110, 'Lipólisis\nCetogénesis', 'accent', 54).s;
        return s;
      },
      metin: p => p.h === 0 ? '<b>Momento de la lesión.</b> Haga avanzar el tiempo. [[K1 s. 387]]' : '<b>' + D79_agirlik[p.a] + ', ' + p.h + ' h.</b> ' + (p.h < 12 ? 'La glucosa está elevada y el anabolismo proteico está inhibido. Aún no ha comenzado la degradación muscular.' : p.h <= 14 ? 'Intervalo de transición en que empieza la degradación muscular; comienza el flujo de aminoácidos.' : 'Los aminoácidos se destinan a la gluconeogénesis y a las proteínas de fase aguda. Cuanto más grave es el trauma, más negativo es el balance nitrogenado.') + ' [[K1 s. 387–388]]'
    });
    const label = () => { el.querySelector('[data-o="a"]').textContent = D79_agirlik[+el.querySelector('[data-k="a"]').value]; };
    el.addEventListener('input', label); label();
    return () => { el.removeEventListener('input', label); clean(); };
  };

  const D79_zararlar = [
    { ad: 'Cardiovascular', root: 'Catecolaminas + angiotensina II ↑', chain: ['Vasoconstricción, hipertensión y taquicardia', 'Trabajo miocárdico ↑', 'Isquemia en el paciente susceptible'] },
    { ad: 'Hiperglucemia', root: 'Glucosa ↑', branches: ['La cicatrización se altera; infección de la herida ↑', 'En el paciente crítico: relación con mortalidad, infección nosocomial, necesidad de terapia de reemplazo renal y polineuropatía'], note: 'Control estricto según el libro: 4,4–6,1 mmol/L; riesgo de hipoglucemia. No lo use como objetivo actual; véase la Nota del Atlas.' },
    { ad: 'Catabolismo proteico', root: 'Balance nitrogenado negativo\nCirugía mayor: pérdida muscular de hasta 0,5 kg al día', branches: ['Debilidad → inmovilidad → tromboembolia venosa', 'Pérdida de masa muscular respiratoria → insuficiencia respiratoria', 'En la malnutrición grave, pérdida de músculo cardíaco → arritmia'], note: 'Según el libro, no hay método que lo prevenga; la carga de hidratos de carbono y la glucosa a dosis bajas pueden reducir la pérdida.' },
    { ad: 'Electrólitos', root: 'Aldosterona + cortisol\nEfecto mineralocorticoide', chain: ['Retención de Na⁺ y agua; excreción de K⁺ ↑', 'Hipopotasemia', 'Debilidad muscular, arritmia, íleo'] },
    { ad: 'Sobrecarga de líquidos', root: 'Exceso de ADH y de actividad mineralocorticoide + líquidos i.v.', chain: ['Sobrecarga de líquidos'], branches: ['Insuficiencia ventricular izquierda en el paciente susceptible', 'Dehiscencia de la herida y fuga anastomótica'] },
    { ad: 'Tromboembolia', root: 'Estado procoagulante', chain: ['Trombosis venosa profunda (TVP)', 'Tromboembolia pulmonar'] },
    { ad: 'Inmunidad', root: 'Cortisol', branches: ['Según el libro: división de linfocitos T CD8⁺ ↑ → división de linfocitos T cooperadores CD4⁺ ↓ → vulnerabilidad a los patógenos', 'Inflamación ↓: permeabilidad capilar, síntesis de prostaglandinas (inhibición de la fosfolipasa), liberación de citocinas y migración de leucocitos ↓'] }
  ];
  D79_VIZ.f79_zarar = el => {
    const clean = SEKIL.sahne(el, {
      baslik: 'Seleccione un sistema para examinar los daños de la respuesta al estrés', vb: [640, 820], vbDar: [360, 1050],
      secenek: { id: 's', ad: 'Sistema', liste: D79_zararlar.map((z, i) => ({ d: String(i), ad: (i + 1) + ' · ' + z.ad })) },
      ciz: (S, t, p) => {
        const cx = S.dar ? 180 : 95, y0 = 10;
        let s = S.daire(cx, y0 + 25, 22, { renk: 'line' });
        s += S.kutu(cx - 35, y0 + 52, 70, 95, { renk: 'line', dolgu: 'paper', r: 20 });
        s += S.cizgi([[cx - 40, 65], [cx - 60, 130]], { renk: 'line', w: 13 });
        s += S.cizgi([[cx + 40, 65], [cx + 60, 130]], { renk: 'line', w: 13 });
        s += S.cizgi([[cx - 17, 150], [cx - 23, 218]], { renk: 'line', w: 18 });
        s += S.cizgi([[cx + 17, 150], [cx + 23, 218]], { renk: 'line', w: 18 });
        const points = [[-16, 83], [17, 119], [-23, 173], [-65, 116], [65, 116], [23, 210], [22, 57]];
        points.forEach(([dx, dy], i) => {
          s += '<g data-f79-system="' + i + '" role="button" tabindex="0" aria-label="' + D79_zararlar[i].ad + '" aria-pressed="' + (p.s === String(i)) + '" style="cursor:pointer">';
          s += S.daire(cx + dx, dy, 17, { renk: 'crit', dolgu: p.s === String(i) ? 'crit-soft' : 'paper' });
          s += S.t(cx + dx, dy + 5, String(i + 1), { a: 'middle', c: 'b' }) + '</g>';
        });
        s += S.t(cx, 250, 'Toque un nodo', { a: 'middle' });
        const z = D79_zararlar[+p.s], x = S.dar ? 24 : 200, w = S.dar ? 312 : 416;
        let y = S.dar ? 280 : 16;
        const root = D79_kart(S, x, y, w, z.root, 'crit'); s += root.s; y += root.h;
        (z.chain || []).forEach(text => {
          s += S.ok([[x + w / 2, y], [x + w / 2, y + 22]], { renk: 'crit' }); y += 22;
          const b = D79_kart(S, x, y, w, text, 'crit'); s += b.s; y += b.h;
        });
        if (z.branches) {
          const start = y; y += 24;
          z.branches.forEach(text => {
            const b = D79_kart(S, x + 20, y, w - 20, text, 'crit');
            s += S.ok([[x + 8, start], [x + 8, y + b.h / 2], [x + 20, y + b.h / 2]], { renk: 'crit' });
            s += b.s; y += b.h + 16;
          });
        }
        if (z.note) s += D79_kart(S, x, y + 20, w, z.note, 'warn').s;
        return s;
      },
      metin: p => '<b>' + D79_zararlar[+p.s].ad + '.</b> Las flechas indican causa y efecto; las ramas separadas, consecuencias paralelas. [[K1 s. 388]]'
    });
    const select = event => {
      const target = event.target.closest('[data-f79-system]');
      if (!target || (event.type === 'keydown' && !['Enter', ' '].includes(event.key))) return;
      event.preventDefault();
      const button = el.querySelector('[data-s="' + target.dataset.f79System + '"]');
      button.click(); button.focus();
    };
    el.addEventListener('click', select); el.addEventListener('keydown', select);
    return () => { el.removeEventListener('click', select); el.removeEventListener('keydown', select); clean(); };
  };

  const D79_yontem = [
    ['lomber', 'Bloqueo neuroaxial (lumbar)', 'El bloqueo neuroaxial previo a la operación interrumpe la aferencia nerviosa; no actúa sobre las citocinas. Reduce el dolor, el íleo y, sobre todo en la cirugía de las extremidades inferiores, la tromboembolia.'],
    ['yok', 'Ninguno', 'Ambas vías estimulan el hipotálamo.'],
    ['torakal', 'Epidural torácica', 'No bloquea de forma fiable los nervios autónomos lumbares; el libro la describe como menos eficaz que la epidural lumbar.'],
    ['opioid', 'Fentanilo a dosis altas', 'Suprime el eje hipotálamo–hipófisis–suprarrenal. En la cirugía abdominal y pélvica la respuesta puede desaparecer; aumenta la necesidad de ventilación posoperatoria.'],
    ['etomidat', 'Etomidato', 'La inhibición de la 11-β-hidroxilasa reduce la síntesis de cortisol y aldosterona. La dosis de inducción es eficaz hasta 8 h; el efecto de los demás anestésicos generales es mínimo.'],
    ['isitma', 'Calentamiento intraoperatorio', 'Mantener la normotermia reduce la magnitud de la respuesta al estrés.'],
    ['lap', 'Laparoscopia', 'En la laparoscopia y otras técnicas mínimamente invasivas se liberan menos citocinas que en la cirugía abierta equivalente.']
  ];
  D79_VIZ.f79_azalt = el => SEKIL.sahne(el, {
    baslik: 'Puntos de acción de los métodos que reducen la respuesta al estrés', vb: [640, 870], vbDar: [360, 970], hareket: true,
    secenek: { id: 'y', ad: 'Método', liste: D79_yontem.map(([d, ad]) => ({ d, ad })) },
    ciz: (S, t, p) => {
      const cx = S.w / 2, left = cx - 125, right = cx + 125;
      let s = D79_kart(S, cx - 120, 15, 240, 'Lesión quirúrgica', 'crit', 44).s;
      const paths = [[[cx - 80, 59], [left, 90], [left, 215], [cx - 70, 245]], [[cx + 80, 59], [right, 90], [right, 215], [cx + 70, 245]]];
      s += D79_yol(S, paths[0], t, 'basic', p.y !== 'lomber', p.y === 'torakal' ? 1 : 5);
      s += D79_yol(S, paths[1], t, 'crit', true, p.y === 'lap' ? 1 : 5);
      s += S.t(cx, 105, ['Nervio aferente (izq.)', 'Citocinas (derecha)'], { a: 'middle', lh: 22 });
      if (['lomber', 'torakal'].includes(p.y)) {
        s += S.t(left, 161, '✕', { a: 'middle', c: 'b', renk: 'ok' });
        s += S.t(cx, 184, p.y === 'lomber' ? ['Aferencia nerviosa bloqueada', 'Vía de citocinas abierta'] : ['Bloqueo parcial', 'Nervios autónomos lumbares', 'no se bloquean de forma fiable'], { a: 'middle', lh: 19 });
      }
      if (p.y === 'lap') s += S.t(cx, 184, ['Menor liberación', 'de citocinas'], { a: 'middle', lh: 20 });
      s += D79_kart(S, cx - 120, 245, 240, 'Hipotálamo', 'accent', 44).s;
      s += D79_yol(S, [[cx, 289], [cx, 334]], t, 'accent', p.y !== 'opioid');
      if (p.y === 'opioid') s += S.t(cx, 316, '✕ Eje suprimido', { a: 'middle', renk: 'ok' });
      s += D79_kart(S, cx - 120, 334, 240, 'Hipófisis → ACTH\n→ vía del cortisol', 'accent', 64).s;
      s += D79_yol(S, [[cx, 398], [cx, 435]], t, 'accent', p.y !== 'opioid');
      s += D79_kart(S, cx - 150, 435, 300, 'Corteza suprarrenal\n11-β-hidroxilasa\n' + (p.y === 'etomidat' ? 'Etomidato: inhibición de la síntesis' : 'Síntesis de esteroides'), p.y === 'etomidat' ? 'ok' : 'accent', 86).s;
      if (p.y === 'etomidat') s += S.t(cx + 128, 480, '✕', { a: 'middle', renk: 'ok', c: 'b' });
      s += D79_yol(S, [[cx, 521], [cx, 553]], t, 'accent', p.y !== 'etomidat' && p.y !== 'opioid');
      s += D79_kart(S, cx - 150, 553, 300, 'Síntesis de cortisol y aldosterona\nLa vía renina–angiotensina también\nestimula la secreción de aldosterona', 'accent', 86).s;
      const note = p.y === 'etomidat' ? 'Dosis de inducción: hasta 8 h' : p.y === 'opioid' ? 'Necesidad de ventilación\nposoperatoria ↑' : p.y === 'lomber' ? 'Dolor ↓ · Íleo ↓\nTromboembolia ↓' : p.y === 'isitma' ? 'Normotermia mantenida' : p.y === 'torakal' ? 'Menos eficaz que el bloqueo lumbar' : p.y === 'lap' ? 'Cirugía mínimamente invasiva' : 'Ambas vías iniciales abiertas';
      s += D79_kart(S, cx - 150, 660, 300, note, p.y === 'opioid' ? 'warn' : 'ok').s;
      // K1 yöntemler arasında sayısal etki büyüklüğü vermediği için sahte oran çizilmez.
      const result = p.y === 'yok' ? 'La respuesta al estrés continúa' : p.y === 'etomidat' ? 'Síntesis de esteroides reducida' : p.y === 'opioid' ? 'Respuesta suprimida*' : 'Respuesta al estrés reducida';
      s += S.t(cx, 790, result, { a: 'middle', c: 'b', renk: 'warn' });
      s += S.t(cx, 818, p.y === 'opioid' ? ['*Dosis alta; en el contexto de', 'cirugía abdominal/pélvica (libro)'] : ['Representación cualitativa;', 'no se da la proporción entre métodos.'], { a: 'middle', lh: 20 });
      return s;
    },
    metin: p => '<b>' + D79_yontem.find(x => x[0] === p.y)[1] + '.</b> ' + D79_yontem.find(x => x[0] === p.y)[2] + ' [[K1 s. 388–389]]'
  });
})();
