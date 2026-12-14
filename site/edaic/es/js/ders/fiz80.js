/* Bölüm 80 · Hipotalamus ve hipofiz — şematik, nitel modeller. */
(function () {
  'use strict';
  const D80_VIZ = window.VIZ;
  const D80_REF = window.VIZ_YARDIM.REF || ((s) => s);
  const D80_RM = window.VIZ_YARDIM.RM;
  const D80_sec = (id, ad, liste) => ({ id, ad, liste: liste.map((ad, i) => ({ d: String(i), ad })) });
  const D80_box = (S, x, y, w, h, yazi, renk = 'basic') => S.kutu(x, y, w, h, { yazi, renk, dolgu: renk + '-soft', yc: 'k', lh: 18 });
  const D80_txt = (S, x, y, s, renk = 'ink') => S.t(x, y, s, { a: 'middle', renk, c: 'k', lh: 18 });
  const D80_flow = (S, pts, t, renk = 'basic', n = 4) => S.ok(pts, { renk }) + S.akis(pts, t, { renk, n });
  const D80_minus = (S, pts) => S.ok(pts, { renk: 'crit', kesik: true }) + D80_txt(S, pts.at(-1)[0] - 9, pts.at(-1)[1] - 6, '−', 'crit');
  function D80_scene(el, cfg) {
    const metin = cfg.metin;
    return SEKIL.sahne(el, { ...cfg, metin: (p, t) => D80_REF(metin(p, t)) });
  }
  function D80_steps(el, cfg) {
    const stop = SEKIL.adim(el, { ...cfg, adimlar: cfg.adimlar.map(a => ({ ...a, metin: D80_REF(a.metin) })) });
    if (D80_RM) el.querySelector('[data-i="' + (cfg.adimlar.length - 1) + '"]').click();
    return stop;
  }

  const D80_types = [
    { ad: 'Péptido', depo: 'Se almacena en gránulos', reseptor: 'Membrana', src: ['Gránulos', 'Liberación por exocitosis'], ex: ['Cortos: TRH, ADH, ACTH, insulina', 'Largos: GH, PRL', 'Glucopéptidos: LH, FSH, TSH'], metin: '<b>Hormonas peptídicas.</b> Se almacenan en gránulos, se liberan por exocitosis y se unen a receptores de la superficie celular. Seleccione otra clase. [[K1 s. 391]]' },
    { ad: 'Esteroide', depo: 'No se almacena', reseptor: 'Citosol → núcleo', src: ['Colesterol → síntesis', 'Liberación inmediata'], ex: ['Aldosterona, testosterona,', 'estrógeno, cortisol'], metin: '<b>Esteroides.</b> Se sintetizan a partir del colesterol cuando hacen falta; son liposolubles y atraviesan la membrana. El complejo con el receptor citosólico modifica la transcripción génica en el núcleo. [[K1 s. 391]]' },
    { ad: 'Eicosanoide', depo: 'No se almacena', reseptor: 'Complejo', src: ['Fosfolípidos de membrana → síntesis', 'Liberación inmediata'], ex: ['Prostaglandinas, tromboxanos,', 'leucotrienos'], metin: '<b>Eicosanoides.</b> Se sintetizan a partir de los fosfolípidos de membrana cuando hacen falta y se liberan de inmediato; sus funciones son amplias y sus mecanismos, complejos. [[K1 s. 391]]' },
    { ad: 'Catecolamina / serotonina', depo: 'Se almacena en gránulos', reseptor: 'Membrana', src: ['Gránulos', 'Liberación'], ex: ['Fenilalanina / tirosina → catecolamina', 'Triptófano → serotonina'], metin: '<b>Catecolaminas y serotonina.</b> Derivan de un único aminoácido, se almacenan en gránulos y actúan mediante receptores de la membrana celular. [[K1 s. 391]]' },
    { ad: 'Tiroxina', depo: 'Se retiene en tiroglobulina', reseptor: 'Núcleo', src: ['La tiroglobulina', 'la retiene'], ex: ['Tirosina → tiroxina', 'Capítulo 81'], metin: '<b>Tiroxina.</b> Deriva de la tirosina, se retiene dentro de la tiroglobulina y se une a un receptor nuclear. El depósito no se dibuja como gránulo intracelular. [[K1 s. 391]]' }
  ];
  D80_VIZ.f80_tur = el => D80_scene(el, {
    baslik: 'Almacenamiento de la hormona y localización del receptor en la diana', vb: [640, 370], vbDar: [360, 550], hareket: true, sure: 4,
    secenek: D80_sec('s', 'Clase de hormona', D80_types.map(a => a.ad)),
    metin: p => D80_types[+p.s].metin,
    ciz: (S, t, p) => {
      const i = +p.s, a = D80_types[i], c = S.w / 2, narrow = S.dar;
      const sx = narrow ? 55 : 16, sy = narrow ? 35 : 60, sw = narrow ? 250 : 238;
      const cx = narrow ? c : 510, cy = narrow ? 300 : 143, rr = 82;
      let s = D80_txt(S, sx + sw / 2, sy - 12, i === 4 ? 'Fuente secretora y depósito' : 'Célula secretora');
      s += D80_box(S, sx, sy, sw, 86, a.src);
      if (i === 0 || i === 3) for (let k = 0; k < 5; k++) s += S.daire(sx + 55 + k * 25, sy + 72, 4, { dolgu: 'basic', renk: 'basic' });
      if (i === 4) s += S.kutu(sx + 12, sy + 12, sw - 24, 60, { renk: 'basic', dolgu: 'none', kesik: true });
      const path = narrow ? [[c, 126], [c, 202]] : [[260, 143], [420, 143]];
      s += S.cizgi(path, { renk: 'basic-soft', w: 23 }) + D80_flow(S, path, t);
      s += D80_txt(S, narrow ? c + 61 : 335, narrow ? 168 : 113, 'Sangre');
      s += S.daire(cx, cy, rr, { renk: 'accent', dolgu: 'accent-soft' }) + D80_txt(S, cx, cy - 98, 'Célula diana');
      s += S.daire(cx + 18, cy + 25, 34, { renk: 'clin', dolgu: 'clin-soft' }) + D80_txt(S, cx + 18, cy + 30, 'Núcleo');
      if (i === 0 || i === 3) {
        const rx = narrow ? cx : cx - rr, ry = narrow ? cy - rr : cy;
        s += S.cizgi([[rx - 10, ry - 8], [rx - 10, ry + 8], [rx + 10, ry + 8], [rx + 10, ry - 8]], { renk: 'accent', w: 3 });
        s += S.daire(rx, ry, 4, { dolgu: 'basic' }) + D80_txt(S, cx, cy - 48, 'Receptor de membrana');
      } else if (i === 1 || i === 4) {
        const route = [[cx - 80, cy - 12], [cx - 25, cy - 12], [cx + 18, cy + 1]];
        s += D80_flow(S, route, t, 'accent', 2) + D80_txt(S, cx, cy - 48, i === 1 ? 'Receptor citosólico' : 'Receptor nuclear');
        s += S.daire(cx + 18, cy + 1, 5, { dolgu: 'accent' });
        if (i === 1) s += D80_txt(S, cx, cy + 67, 'Transcripción génica');
      } else s += D80_txt(S, cx, cy - 38, ['?', 'Mecanismo complejo']);
      const y = narrow ? 414 : 262;
      s += D80_txt(S, c, y, [a.depo, 'Receptor: ' + a.reseptor]);
      s += D80_txt(S, c, y + 52, a.ex, 'muted');
      return s;
    }
  });

  const D80_functions = [
    ['Autónoma', ['Sistema límbico → hipotálamo', 'Bulbo raquídeo → respuesta simpática'], 'Transmite la información del sistema límbico al bulbo raquídeo; el estrés emocional, como el miedo, inicia la respuesta simpática.'],
    ['Temp.', ['Termorreceptores periféricos + centrales', 'Pérdida ⇄ ganancia de calor'], 'Integra las señales de los termorreceptores y equilibra los centros de pérdida y de ganancia de calor (Capítulo 89).'],
    ['Hambre', ['Centro de alimentación ⇄ saciedad', 'Glucosa, colecistocinina,', 'glucagón, leptina (tejido adiposo)'], 'La glucosa, la colecistocinina, el glucagón y la leptina influyen en los centros de alimentación y de saciedad.'],
    ['Agua corporal', ['Sed → ingesta de agua', 'Osmorreceptor → ADH → riñón'], 'El centro de la sed controla la ingesta y los osmorreceptores controlan, mediante la ADH, la eliminación renal (Capítulo 69).'],
    ['Sueño y vigilia', ['Anterior → sueño', 'Posterior → vigilia', 'Ritmo circadiano'], 'El hipotálamo anterior produce sueño y el posterior produce vigilia; los ritmos circadianos podrían originarse aquí.'],
    ['Conducta', ['Centro de castigo ⇄ de recompensa'], 'Los centros de castigo y de recompensa regulan la conducta.'],
    ['Función sexual', ['GnRH pulsátil → gonadotropinas', 'Pico de LH → ovulación'], 'Liberación pulsátil de gonadotropinas y pico brusco que desencadena la ovulación.'],
    ['Hipófisis', ['Vena porta → lóbulo anterior', 'Conexión nerviosa → lóbulo posterior'], 'El lóbulo anterior se controla con hormonas liberadas a la vena porta y el posterior, directamente por nervios.']
  ];
  D80_VIZ.f80_islev = el => D80_scene(el, {
    baslik: 'Las ocho funciones del hipotálamo', vb: [640, 480], vbDar: [360, 520],
    secenek: D80_sec('i', 'Toque una función', D80_functions.map(a => a[0])),
    metin: p => '<b>' + D80_functions[+p.i][0] + '.</b> ' + D80_functions[+p.i][2] + ' [[K1 s. 391–392]]',
    ciz: (S, t, p) => {
      const c = S.w / 2, i = +p.i, row = S.dar ? 190 : 178;
      let s = D80_box(S, c - 66, 10, 132, 30, 'Tálamo');
      s += D80_box(S, c - 88, 54, 176, 42, 'Hipotálamo');
      s += S.cizgi([[c, 96], [c, 120]], { renk: 'clin', w: 6 }) + D80_box(S, c - 54, 120, 108, 30, 'Hipófisis', 'clin');
      const width = S.dar ? 156 : 260, gap = 14, start = c - width - gap / 2;
      D80_functions.forEach((a, k) => {
        const x = start + (k % 2) * (width + gap), y = row + Math.floor(k / 2) * 48;
        if (k === i) s += S.ok([[c, 154], [c, 168], [x + width / 2, 168], [x + width / 2, y]], { renk: 'basic' });
        s += D80_box(S, x, y, width, 36, a[0], k === i ? 'basic' : 'accent');
      });
      const y = row + 214;
      s += D80_txt(S, c, y, D80_functions[i][1]);
      if (i === 6) {
        s += S.cizgi([[c - 120, y + 67], [c - 110, y + 49], [c - 100, y + 67], [c - 80, y + 67], [c - 70, y + 49], [c - 60, y + 67]], { renk: 'basic' });
        s += S.cizgi([[c + 15, y + 67], [c + 60, y + 67], [c + 78, y + 40], [c + 95, y + 67], [c + 120, y + 67]], { renk: 'accent' });
      }
      return s;
    }
  });

  const D80_anatomyText = [
    ['Posición', 'La hipófisis está en la silla turca; la cubre un pliegue de la duramadre, el diafragma selar, y el tallo pasa por el orificio central. [[K1 s. 392]]'],
    ['Relaciones', 'Por encima están el tallo, el quiasma óptico y el tercer ventrículo; a los lados, los senos cavernosos con III, IV, VI, V1, V2 y la ACI. [[K1 s. 392]]'],
    ['Dos orígenes', 'El lóbulo anterior y la pars intermedia se desarrollan a partir de la bolsa de Rathke del ectodermo oral; el lóbulo posterior, de la prolongación neural del hipotálamo, con el que conserva la conexión por el tallo. [[K1 s. 392]]'],
    ['Vena porta larga', 'La arteria hipofisaria superior (rama de la ACI) irriga la primera red capilar. Las venas porta largas conectan esta red con la red capilar del lóbulo anterior, transportan las hormonas hipotalámicas y aportan la mayor parte de la sangre del lóbulo. [[K1 s. 392]]'],
    ['Vena porta corta', 'La arteria hipofisaria inferior (rama de la ACI) irriga el lóbulo posterior. Las venas porta cortas llevan algo de sangre del lóbulo posterior al anterior. [[K1 s. 392–393]]'],
    ['Retorno venoso', 'La sangre venosa de ambos lóbulos drena a los senos cavernosos. Se muestran todas las vías vasculares juntas. [[K1 s. 393]]']
  ];
  function D80_anatomy(S, i, t) {
    const c = S.w / 2, a = c - 72, b = c + 60;
    let s = D80_box(S, c - 82, 24, 164, 42, 'Hipotálamo');
    s += S.cizgi([[b, 66], [b, 211]], { renk: 'clin', w: 13 });
    s += D80_txt(S, c - 38, 104, 'Tallo hipofisario');
    s += S.cizgi([[c - 140, 163], [b - 14, 163]], { renk: 'line', w: 5 }) + S.cizgi([[b + 14, 163], [c + 142, 163]], { renk: 'line', w: 5 });
    s += D80_txt(S, c - 36, 151, 'Diafragma selar');
    s += D80_box(S, c - 132, 211, 142, 78, ['Anterior', '(lóbulo)'], 'accent');
    s += D80_box(S, c + 26, 211, 102, 78, ['Posterior', '(lóbulo)'], 'clin');
    s += S.kutu(c + 15, 218, 6, 63, { dolgu: 'warn', renk: 'warn' });
    s += S.cizgi([[c - 143, 220], [c - 143, 307], [c + 140, 307], [c + 140, 220]], { renk: 'line', w: 7 });
    s += D80_txt(S, c, 333, 'Silla turca (esfenoides)');
    s += D80_txt(S, c, 360, 'Banda fina: pars intermedia', 'muted');
    if (i === 1) {
      // Komşuluklar ayrı koronal ek şemada; sagital ve koronal düzlem karıştırılmaz.
      s += D80_box(S, c - 88, 386, 176, 30, 'Tercer ventrículo');
      s += S.cizgi([[c - 30, 429], [c + 30, 449]], { renk: 'clin', w: 4 }) + S.cizgi([[c + 30, 429], [c - 30, 449]], { renk: 'clin', w: 4 });
      s += D80_txt(S, c, 472, 'Quiasma óptico');
      s += D80_box(S, c - 45, 492, 90, 40, 'Hipófisis', 'accent');
      s += D80_box(S, c - 166, 486, 113, 62, ['III, IV, VI', 'V1, V2, ACI']);
      s += D80_box(S, c + 53, 486, 113, 62, ['III, IV, VI', 'V1, V2, ACI']);
      s += D80_txt(S, c, 575, ['Seno cavernoso a cada lado', 'Otra vista coronal']);
    } else if (i === 2) {
      s += D80_flow(S, [[a, 420], [a, 293]], t, 'accent', 3);
      s += D80_txt(S, c, 450, ['Techo de la faringe → bolsa de Rathke', '(ectodermo oral)', 'Lóbulo anterior + pars intermedia']);
      s += D80_flow(S, [[b, 72], [b, 202]], t, 'clin', 3);
      s += D80_txt(S, c, 533, ['Ectodermo neural → lóbulo posterior', 'Se mantiene la conexión con el hipotálamo']);
    } else if (i >= 3) {
      s += D80_flow(S, [[c - 153, 76], [c - 153, 125], [c - 72, 125]], t, 'crit', 3);
      s += S.cizgi([[c - 74, 117], [c - 30, 117], [c - 74, 130], [c - 30, 130]], { renk: 'basic', w: 3 });
      s += D80_flow(S, [[c - 50, 68], [c - 50, 112]], t, 'basic', 2);
      s += D80_flow(S, [[a, 135], [a, 203], [a, 223]], t, 'basic', 5);
      s += S.cizgi([[a - 38, 278], [a + 50, 278], [a - 38, 270]], { renk: 'basic', w: 3 });
      s += D80_txt(S, c, 405, ['ACI → arteria hipofisaria superior', 'Primera red capilar → vena porta larga', '→ red capilar del lóbulo anterior']);
      if (i >= 4) {
        s += D80_flow(S, [[c + 152, 183], [c + 152, 274], [c + 114, 274]], t, 'crit', 3);
        s += D80_flow(S, [[c + 44, 286], [c + 44, 297], [c - 20, 297], [c - 20, 285]], t, 'basic', 3);
        s += D80_txt(S, c, 477, ['ACI → arteria hipofisaria inferior', 'Lóbulo posterior → vena porta corta', '→ lóbulo anterior']);
      }
      if (i === 5) {
        s += D80_flow(S, [[c - 132, 247], [c - 165, 247], [c - 165, 315]], t, 'basic', 2);
        s += D80_flow(S, [[c + 128, 247], [c + 168, 247], [c + 168, 315]], t, 'basic', 2);
        s += D80_txt(S, c, 558, ['Retorno venoso de ambos lóbulos', '→ senos cavernosos']);
      }
    }
    return s;
  }
  D80_VIZ.f80_kan = el => D80_steps(el, { baslik: 'Anatomía de la hipófisis y vías de irrigación', vb: [640, 610], vbDar: [360, 610], hareket: true,
    adimlar: D80_anatomyText.map((a, i) => ({ ad: a[0], metin: a[1], ciz: (S, t) => D80_anatomy(S, i, t) })) });

  const D80_axes = [ ['CRH', 'ACTH', ['Corteza suprarrenal', 'Zona fasciculada'], 'Cortisol'], ['TRH', 'TSH', ['Tiroides'], 'T3 / T4'], ['GnRH', 'FSH / LH', ['Gónada'], 'Estrógeno / testosterona'] ];
  D80_VIZ.f80_geri = el => D80_scene(el, {
    baslik: 'Retroalimentación negativa corta y larga', vb: [640, 540], vbDar: [360, 540], hareket: true, sure: 6,
    secenek: D80_sec('e', 'Eje endocrino', ['HPA', 'HPT', 'HPG']),
    param: [{ id: 'p', ad: 'Nivel de hormona periférica (modelo relativo)', min: 0.2, max: 2, adim: 0.1, deger: 1, birim: '× referencia' }],
    metin: p => p.p > 1.05 ? '<b>Exceso de hormona periférica.</b> El bucle largo reduce tanto la hormona hipotalámica como la del lóbulo anterior. El bucle corto frena el hipotálamo desde el lóbulo anterior. [[K1 s. 393]]' : p.p < 0.95 ? '<b>Déficit de hormona periférica.</b> El freno del bucle largo disminuye; la hormona hipotalámica y la del lóbulo anterior aumentan. El bucle corto limita esta respuesta hipotalámica. [[K1 s. 393]]' : '<b>Equilibrio.</b> La hormona hipotalámica estimula el lóbulo anterior, la hormona del lóbulo anterior estimula la glándula periférica y la hormona periférica suprime los dos niveles superiores. Modifique el nivel de la hormona periférica. [[K1 s. 393–394]]',
    ciz: (S, t, p) => {
      const c = S.w / 2, a = D80_axes[+p.e], levels = [2 / (1 + p.p), 2 / (1 + p.p), p.p];
      const labels = [['Hipotálamo', a[0]], ['Lóbulo anterior', a[1]], a[2], ['Tejido diana']];
      let s = '';
      labels.forEach((text, i) => {
        const y = 32 + i * 115;
        s += D80_box(S, c - 98, y, 196, 55, text, ['basic', 'accent', 'ok', 'clin'][i]);
        if (i < 3) {
          s += D80_flow(S, [[c, y + 58], [c, y + 67], [c + (i === 2 ? 100 : 0), y + 67], [c + (i === 2 ? 100 : 0), y + 103], [c, y + 103], [c, y + 108]], t, 'ok', Math.max(1, Math.round(levels[i] * 3)));
          s += S.kutu(c + 109, y + 7, 10, 42, { dolgu: 'paper' });
          s += S.kutu(c + 109, y + 49 - levels[i] * 20, 10, levels[i] * 20, { dolgu: 'ok', renk: 'ok', r: 2 });
          if (i === 2) s += D80_txt(S, c, y + 84, a[3]);
        }
      });
      s += D80_minus(S, [[c + 25, 220], [c + 145, 220], [c + 145, 59], [c + 99, 59]]);
      s += D80_minus(S, [[c - 30, 335], [c - 145, 335], [c - 145, 60], [c - 100, 60]]);
      s += D80_minus(S, [[c - 145, 175], [c - 100, 175]]);
      s += S.t(c + 164, 146, 'Bucle corto', { a: 'middle', r: -90, renk: 'crit' });
      s += S.t(c - 158, 206, 'Bucle largo', { a: 'middle', r: -90, renk: 'crit' });
      s += D80_txt(S, c, 461, ['Corto: hormona del lóbulo anterior → hipotálamo (−)', 'Largo: hormona periférica → dos niveles superiores (−)', 'Barras: nivel hormonal cualitativo'], 'muted');
      return s;
    }
  });

  const D80_hormones = [
    { ad: 'TSH', tip: 'Glucoproteína', up: ['TRH (+)'], down: ['T3 (−)', 'Somatostatina (inhib. moderada)'], hedef: ['Tiroides → T3 (activa), T4 (precursor)', 'Síntesis y liberación ↑'], extra: ['Estimulantes: TSH, FSH, LH, ACTH'], metin: 'Glucoproteína; aumenta la síntesis y la liberación en la tiroides de la T3 activa y de su precursor, la T4. La TRH la estimula; la T3 y, de forma moderada, la somatostatina la suprimen.', page: '393' },
    { ad: 'LH', tip: 'Glucoproteína', up: ['GnRH pulsátil (+)'], down: ['Testosterona / estrógeno (−)'], hedef: ['Mujer: pico de LH → ovulación', 'Después, desarrollo del cuerpo lúteo', 'Varón: célula de Leydig → testosterona'], extra: ['Junto con la FSH: gonadotropina'], metin: 'En la mujer, el aumento brusco de LH desencadena la ovulación. Después, la LH favorece el desarrollo del cuerpo lúteo. En el varón induce la secreción de testosterona en las células de Leydig. La GnRH pulsátil la estimula y la testosterona o el estrógeno la suprimen.', page: '393' },
    { ad: 'FSH', tip: 'Glucoproteína', up: ['GnRH pulsátil (+)'], down: ['Testosterona / estrógeno (−)'], hedef: ['Mujer: desarrollo folicular', 'y síntesis de estrógeno', 'Varón: maduración espermática'], extra: ['Junto con la LH: gonadotropina'], metin: 'Favorece en la mujer la síntesis de estrógeno y el desarrollo folicular, y en el varón la maduración de los espermatozoides. La GnRH pulsátil la estimula y la testosterona o el estrógeno la suprimen.', page: '393' },
    { ad: 'ACTH', tip: 'Péptido pequeño', up: ['CRH (+)'], down: ['Cortisol (−)'], hedef: ['Corteza suprarrenal: zona fasciculada', '→ cortisol'], extra: ['Nota del Atlas: POMC → ACTH y α-MSH', 'Addison: ACTH ↑ → pigmentación'], metin: 'La CRH la estimula y el cortisol la suprime; hace que la zona fasciculada secrete cortisol. [[K1 s. 393]] <b>Nota del Atlas:</b> la ACTH y la α-MSH se escinden del precursor común POMC; en la pigmentación de Addison el aumento de ACTH es importante.', page: null },
    { ad: 'GH', tip: 'Proteína · anabólica', up: ['GHRH (+)'], down: ['Somatostatina (−)', 'IGF-1 (−)'], hedef: ['Adipocito → lipólisis → ácidos grasos ↑', 'Hígado → IGF-1 → crecimiento celular', 'Mayoría de efectos vía IGF-1'], extra: ['Pulsátil; sobre todo de noche', '↑ estrés, hipoglucemia, ejercicio', 'Nivel basal muy bajo'], metin: 'Produce lipólisis directa; la mayoría de sus efectos se deben al IGF-1 liberado por el hígado. La GHRH la estimula y la somatostatina y el IGF-1 la suprimen. Se libera de forma pulsátil por la noche y aumenta con el estrés, la hipoglucemia y el ejercicio.', page: '393–394' },
    { ad: 'PRL', tip: 'Proteína', up: ['Sin hormona hipotalámica', 'estimulante'], down: ['Dopamina (− tónico)'], hedef: ['Mama: desarrollo en el embarazo', 'Producción de leche tras el parto'], extra: ['↑ Succión, coito, estrés, crisis epiléptica', '↑ Adenoma: secreción', '↑ Compresión del tallo: la dopamina no llega'], metin: 'La dopamina inhibe su secreción de forma tónica. Ninguna hormona hipotalámica la estimula. La succión, el coito, el estrés, las crisis epilépticas y el tumor (por secreción o por compresión del tallo) la aumentan.', page: '394' },
    { ad: 'α-MSH', tip: 'Pars intermedia', up: ['Pars intermedia'], down: ['En esta ficha no se define', 'ningún eje de control'], hedef: ['Pigmentación cutánea'], extra: ['Nota del Atlas: la POMC es el precursor común', 'En el adulto la pars intermedia', 'casi no existe'], metin: 'El libro la presenta como hormona adicional de la pars intermedia y la relaciona con la pigmentación del embarazo y de Addison. [[K1 s. 394]] <b>Nota del Atlas:</b> en el adulto la pars intermedia casi no existe; en la pigmentación de Addison el principal factor es el aumento de ACTH.', page: null }
  ];
  D80_VIZ.f80_on = el => D80_scene(el, {
    baslik: 'Hormonas del lóbulo anterior: estímulo, inhibidor y diana', vb: [640, 560], vbDar: [360, 560],
    secenek: D80_sec('h', 'Hormona', D80_hormones.map(a => a.ad === 'α-MSH' ? 'α-MSH · pars intermedia' : a.ad)),
    metin: p => { const a = D80_hormones[+p.h]; return '<b>' + a.ad + '.</b> ' + a.metin + (a.page ? ' [[K1 s. ' + a.page + ']]' : ''); },
    ciz: (S, t, p) => {
      const a = D80_hormones[+p.h], i = +p.h, c = S.w / 2;
      let s = D80_txt(S, c, 23, ['Efecto directo: PRL, GH', 'Estimulan una glándula: TSH, FSH, LH, ACTH']);
      s += D80_box(S, c - 150, 65, 300, 50, a.up, i === 5 ? 'basic' : 'ok');
      if (i !== 5 && i !== 6) s += S.ok([[c, 117], [c, 157]], { renk: 'ok' });
      if (i === 5) s += S.cizgi([[c - 90, 122], [c + 90, 122]], { renk: 'muted' });
      s += D80_box(S, c - 110, 160, 220, 60, [a.ad, a.tip], i === 6 ? 'warn' : 'accent');
      s += D80_box(S, c - 150, 245, 300, 52, a.down, i === 6 ? 'basic' : 'crit');
      if (i !== 6) s += D80_minus(S, [[c + 152, 272], [c + 166, 272], [c + 166, 190], [c + 112, 190]]);
      s += S.ok([[c - 120, 190], [c - 166, 190], [c - 166, 353], [c - 151, 353]], { renk: 'ok' });
      s += D80_box(S, c - 150, 320, 300, 86, a.hedef, 'ok');
      if ([0, 1, 2, 3, 4].includes(i)) s += D80_minus(S, [[c + 152, 363], [c + 166, 363], [c + 166, 272], [c + 151, 272]]);
      s += D80_txt(S, c, 446, a.extra, 'muted');
      return s;
    }
  });

  const D80_posterior = [
    ['Síntesis', 'La ADH y la oxitocina se fabrican en neuronas del hipotálamo y se empaquetan en vesículas. [[K1 s. 394]]'],
    ['Transporte axonal', 'Las vesículas se transportan por los axones hasta el lóbulo posterior y se almacenan en las terminaciones nerviosas. [[K1 s. 394]]'],
    ['Liberación', 'El potencial de acción que llega del hipotálamo provoca la liberación del contenido de los gránulos a la circulación sistémica. El lóbulo posterior no fabrica hormonas, solo las libera. [[K1 s. 394]]'],
    ['ADH: riñón', 'La ADH inserta acuaporinas y UT-A1 en la membrana de las células del túbulo colector. El agua y la urea se reabsorben por vías distintas; el UT-A1 no es un canal de agua (Capítulo 69). [[K1 s. 395]]'],
    ['Retroalimentación de la ADH', 'El aumento de la osmolaridad estimula la secreción de ADH; cuando la reabsorción de agua reduce la osmolaridad, la ADH disminuye. El estrés la aumenta y el alcohol la suprime y produce diuresis. [[K1 s. 395]]'],
    ['ADH: vasos', 'A niveles normales contribuye poco al tono. A niveles altos es un potente vasoconstrictor; en el shock hipovolémico ayuda a mantener la presión arterial. [[K1 s. 395]]'],
    ['Oxitocina', 'Péptido pequeño parecido a la ADH; interviene en la contracción uterina del parto, la eyección de la leche en la lactancia, el vínculo madre-hijo y la confianza. [[K1 s. 395]]']
  ];
  D80_VIZ.f80_arka = el => D80_steps(el, {
    baslik: 'Síntesis, transporte y efectos de las hormonas del lóbulo posterior', vb: [640, 600], vbDar: [360, 600], hareket: true,
    adimlar: D80_posterior.map((a, i) => ({ ad: a[0], metin: a[1], ciz: (S, t) => {
      const c = S.w / 2;
      let s = D80_box(S, c - 132, 16, 264, 66, ['Hipotálamo: síntesis', 'ADH y oxitocina']);
      [c - 42, c + 42].forEach((x, k) => {
        const col = k ? 'clin' : 'basic', path = [[x, 83], [x, 207]];
        s += S.daire(x, 77, 5, { dolgu: col, renk: col });
        s += S.cizgi(path, { renk: col, w: 3 });
        if (i >= 1) s += S.akis(path, t, { renk: col, n: 3 });
        s += S.daire(x, 213, 12, { dolgu: col + '-soft', renk: col });
        if (i >= 2) s += D80_flow(S, [[x, 226], [x, 259]], t, col, 2);
      });
      s += D80_txt(S, c + 98, 135, ['Tallo', 'Axones']);
      s += S.kutu(c - 77, 190, 154, 47, { dolgu: 'none', renk: 'clin', kesik: true });
      s += D80_txt(S, c, 180, 'Lóbulo posterior: depósito');
      s += S.cizgi([[c - 140, 267], [c + 140, 267]], { renk: 'basic-soft', w: 19 });
      if (i >= 2) s += D80_flow(S, [[c - 137, 267], [c + 137, 267]], t, 'basic');
      s += D80_txt(S, c, 298, 'Capilar → circulación sistémica');
      if (i === 0) s += D80_txt(S, c, 365, ['Las hormonas se fabrican en el soma neuronal', 'Se empaquetan en vesículas']);
      if (i === 1) s += D80_txt(S, c, 365, ['Transporte por el axón', 'Depósito en el botón axonal']);
      if (i === 2) {
        s += D80_flow(S, [[c - 12, 87], [c - 12, 205]], t, 'warn', 1);
        s += D80_txt(S, c, 365, ['Potencial de acción → liberación', 'El lóbulo posterior no sintetiza']);
      }
      if (i === 3) {
        s += D80_txt(S, c, 339, 'Túbulo colector');
        s += D80_box(S, c - 70, 363, 140, 150, ['Célula', '→ a la sangre'], 'clin');
        s += D80_txt(S, c - 125, 390, 'Luz');
        s += D80_txt(S, c + 116, 390, 'Sangre');
        ['Acuaporina', 'UT-A1'].forEach((label, k) => {
          const y = 422 + k * 62;
          s += S.kutu(c - 77, y - 12, 14, 24, { renk: 'clin', dolgu: 'paper' });
          s += D80_flow(S, [[c - 145, y], [c - 80, y]], t, 'basic', 2);
          s += D80_flow(S, [[c + 72, y], [c + 150, y]], t, 'basic', 2);
          s += D80_txt(S, c, y - 17, label);
          s += D80_txt(S, c - 124, y + 23, k ? 'Urea' : 'Agua');
        });
        s += D80_txt(S, c, 557, 'Reabsorción de agua ↑');
      }
      if (i === 4) {
        const phase = D80_RM ? 1 : (t % 8) / 8, high = phase < 0.5;
        s += D80_box(S, c - 148, 330, 296, 45, high ? 'Osmolaridad ↑ → ADH ↑' : 'Osmolaridad ↓ → ADH ↓');
        s += S.ok([[c, 378], [c, 404]], { renk: 'ok' });
        s += D80_box(S, c - 148, 410, 296, 46, 'Reabsorción de agua ↑', 'ok');
        s += D80_minus(S, [[c + 150, 434], [c + 165, 434], [c + 165, 351], [c + 149, 351]]);
        s += D80_txt(S, c, 488, 'Osmolaridad plasmática (cualitativa)');
        s += S.kutu(c - 100, 503, 200, 14, { dolgu: 'paper' });
        s += S.kutu(c - 100, 503, high ? 170 : 70, 14, { dolgu: 'basic', renk: 'basic' });
        s += D80_txt(S, c, 547, ['Estrés → ADH ↑', 'Alcohol → ADH ↓ → diuresis']);
      }
      if (i === 5) {
        s += D80_txt(S, c, 338, 'ADH normal: poco efecto en el tono');
        s += S.cizgi([[c - 130, 355], [c + 130, 355]], { renk: 'clin', w: 5 }) + S.cizgi([[c - 130, 397], [c + 130, 397]], { renk: 'clin', w: 5 });
        s += D80_flow(S, [[c - 120, 376], [c + 120, 376]], t, 'crit');
        s += D80_txt(S, c, 439, ['ADH alta: fuerte constricción', 'Shock hipovolémico']);
        s += S.cizgi([[c - 130, 479], [c - 40, 490], [c + 40, 490], [c + 130, 479]], { renk: 'clin', w: 5 });
        s += S.cizgi([[c - 130, 521], [c - 40, 510], [c + 40, 510], [c + 130, 521]], { renk: 'clin', w: 5 });
        s += D80_flow(S, [[c - 120, 500], [c + 120, 500]], t, 'crit');
        s += D80_txt(S, c, 560, 'Ayuda a mantener la presión arterial');
      }
      if (i === 6) {
        s += D80_box(S, c - 152, 326, 304, 60, ['Distensión cervical', '→ se contrae el músculo liso uterino'], 'clin');
        s += D80_box(S, c - 152, 402, 304, 70, ['Succión → contracción mioepitelial', '→ leche a los conductos', 'Producción de leche: PRL; eyección: oxitocina'], 'clin');
        s += D80_box(S, c - 152, 490, 304, 58, ['Vínculo madre-hijo, confianza', '«Hormona del abrazo»'], 'clin');
      }
      return s;
    } }))
  });

  D80_VIZ.f80_adenom = el => D80_scene(el, {
    baslik: 'Las cuatro formas de presentación del adenoma hipofisario', vb: [640, 600], vbDar: [360, 600],
    secenek: D80_sec('s', 'Actividad secretora', ['Secretor', 'No secretor']),
    param: [{ id: 'b', ad: 'Tamaño del tumor (modelo cualitativo)', min: 0, max: 1, adim: 0.05, deger: 0.15 }],
    metin: p => p.b >= 0.6 ? '<b>Efecto de masa.</b> La compresión del quiasma puede producir hemianopsia bitemporal; la de los pares craneales, parálisis; la del tercer ventrículo, hidrocefalia obstructiva. Los umbrales de tamaño pertenecen solo a este dibujo. [[K1 s. 395]]' : p.b >= 0.35 ? '<b>Hiposecreción.</b> La compresión de las células normales puede producir hipotiroidismo, insuficiencia adrenocortical o infertilidad. Los tumores grandes suelen ser no secretores. En el modelo, la actividad secretora y el tamaño se eligen por separado. [[K1 s. 395]]' : p.s === '0' ? '<b>Tumor pequeño secretor.</b> Se detecta pronto por el exceso hormonal; p. ej., el exceso de PRL produce galactorrea. Aumente el tamaño del tumor. [[K1 s. 395]]' : '<b>Hallazgo incidental.</b> El adenoma puede descubrirse en una TC o una RM realizadas por otro motivo. [[K1 s. 395]]',
    ciz: (S, t, p) => {
      const c = S.w / 2, r = 6 + p.b * 70, ch = p.b >= 0.6, cav = p.b >= 0.75, vent = p.b >= 0.9;
      let s = D80_txt(S, c, 22, 'Esquema coronal de vecindad');
      s += D80_box(S, c - 45, 87, 90, 24, '', vent ? 'crit' : 'basic');
      s += D80_txt(S, c, 67, 'Tercer ventrículo');
      s += S.kutu(c - 90, 122, 180, 10, { renk: ch ? 'crit' : 'clin', dolgu: ch ? 'crit-soft' : 'clin-soft' });
      s += S.t(c - 164, 117, 'Quiasma óptico', { c: 'k', renk: ch ? 'crit' : 'clin' });
      s += D80_box(S, c - 162.5, 157, 104, 114, ['Seno', 'cavernoso', 'III, IV, VI', 'V1, V2, ACI'], cav ? 'crit' : 'basic');
      s += D80_box(S, c + 58.5, 157, 104, 114, ['Seno', 'cavernoso', 'III, IV, VI', 'V1, V2, ACI'], cav ? 'crit' : 'basic');
      s += S.daire(c, 180, 54, { dolgu: 'accent-soft', renk: p.b >= 0.35 ? 'crit' : 'accent', w: 4 });
      s += S.daire(c, 180, r, { dolgu: 'warn-soft', renk: 'warn', w: 3 });
      s += S.cizgi([[c - 56, 220], [c - 56, 270], [c + 56, 270], [c + 56, 220]], { renk: 'line', w: 5 });
      s += D80_txt(S, c, 295, 'Tejido hipofisario / tumor');
      s += D80_txt(S, c, 325, p.s === '0' ? 'Secretor: puede persistir el exceso hormonal' : 'No secretor: sin exceso hormonal');
      if (p.b < 0.35) s += D80_txt(S, c, 365, p.s === '0' ? ['Hipersecreción', 'Ejemplo: PRL ↑ → galactorrea'] : ['Puede ser asintomático', 'Hallazgo incidental en TC / RM']);
      else s += D80_txt(S, c, 358, ['Compresión tisular → riesgo de hiposecreción', 'Hipotiroidismo / insuficiencia suprarrenal', '/ infertilidad']);
      if (ch) {
        [c - 42, c + 42].forEach((x, k) => {
          s += S.daire(x, 420, 24, { renk: 'clin', dolgu: 'paper' });
          // Dış temporal yarılar; görme alanı, göz anatomisi değildir.
          s += '<path d="M' + x + ' 396 A24 24 0 0 ' + (k ? '1 ' : '0 ') + x + ' 444 Z" style="fill:var(--crit);opacity:.7"/>';
        });
        s += D80_txt(S, c, 466, 'Hemianopsia bitemporal');
      }
      if (cav) s += D80_txt(S, c, 490, 'Riesgo de parálisis de pares craneales', 'crit');
      if (vent) s += D80_txt(S, c, 515, 'Riesgo de hidrocefalia obstructiva', 'crit');
      s += D80_txt(S, c, 549, ['Cirugía transesfenoidal', 'Cushing / acromegalia', 'Acromegalia: vía aérea difícil'], 'muted');
      return s;
    }
  });
})();
