/* Ek75: K2 s. 320–324; tüm nicel olmayan çizimler şematiktir. */
(function () {
  'use strict';
  const DEK75_VIZ = window.VIZ;
  const DEK75_REF = (s) => window.VIZ_YARDIM.REF(s);
  const DEK75_Y = (S, x, y, renk = 'accent', star = false) =>
    S.cizgi([[x - 7, y - 12], [x, y - 4], [x + 7, y - 12]], { renk, w: 3 }) +
    S.cizgi([[x, y - 4], [x, y + 10]], { renk, w: 3 }) + (star ? S.t(x + 10, y - 7, '✦', { renk }) : '');
  const DEK75_AK = (S, pts, t, renk = 'accent') => S.ok(pts, { renk }) + S.akis(pts, t, { renk, n: 3, r: 3 });
  const DEK75_BOX = (S, x, y, w, h, text, renk = 'accent') => S.kutu(x, y, w, h, { yazi: text, renk, dolgu: renk === 'muted' ? 'paper' : renk + '-soft' });
  // Dikey akış, uzun Türkçe etiketleri dar ekranda da aynı satır sayısıyla korur.
  const DEK75_FLOW = (S, rows, t, start = 24, gap = 94) => rows.map((r, i) => {
    const y = start + i * gap, x = (S.w - 280) / 2;
    return DEK75_BOX(S, x, y, 280, 56, r[0], r[1] || 'accent') +
      (i < rows.length - 1 ? DEK75_AK(S, [ [S.w / 2, y + 58], [S.w / 2, y + gap - 3]], t, r[1] || 'accent') : '');
  }).join('');
  const DEK75_ADIM = (el, cfg) => {
    cfg.adimlar = cfg.adimlar.map(a => ({ ...a, metin: DEK75_REF(a.metin) }));
    const stop = SEKIL.adim(el, cfg);
    if (window.VIZ_YARDIM.RM) el.querySelector(`[data-i="${cfg.adimlar.length - 1}"]`).click();
    return stop;
  };

  DEK75_VIZ.fek75_ret = el => DEK75_ADIM(el, {
    baslik: 'Sensibilización, destrucción celular y humoral en el rechazo del injerto',
    vb: [640, 490], vbDar: [360, 490], hareket: true,
    adimlar: [
      { ad: 'Sensibilización', metin: 'Los linfocitos del huésped se encuentran con los antígenos extraños del donante. El HLA de clase II interactúa con los linfocitos T colaboradores y el de clase I con los T citotóxicos; los macrófagos liberan IL-1. [[K2 s. 320]]', ciz: (S, t) => {
        const c = S.w / 2, l = c - 84, r = c + 84;
        return DEK75_BOX(S, c - 160, 18, 320, 80, ['Célula del injerto (donante)', 'Antígenos de superficie'], 'clin') +
          S.rozet(l, 112, 'HLA II', { renk: 'basic', dolgu: 'basic-soft' }) + S.rozet(r, 112, 'HLA I') +
          DEK75_AK(S, [[l, 128], [l, 210]], t, 'basic') + DEK75_AK(S, [[r, 128], [r, 210]], t, 'crit') +
          S.daire(l, 254, 43, { renk: 'basic', dolgu: 'basic-soft' }) + S.t(l, 250, ['Colaborador', 'T'], { a: 'middle', c: 'b' }) +
          S.daire(r, 254, 43, { renk: 'crit', dolgu: 'crit-soft' }) + S.t(r, 250, ['Citotóxico', 'T'], { a: 'middle', c: 'b' }) +
          S.t(c, 324, 'Linfocitos del huésped', { a: 'middle' }) +
          DEK75_BOX(S, c - 120, 363, 240, 58, ['Macrófago → IL-1', 'Favorece la sensibilización'], 'warn');
      } },
      { ad: 'IL-2', metin: 'El antígeno y la IL-1 liberada por los macrófagos estimulan a los linfocitos T colaboradores para que liberen IL-2. La IL-2 activa a los linfocitos T citotóxicos; el huésped queda preparado para atacar el injerto. [[K2 s. 320]]', ciz: (S, t) => DEK75_FLOW(S, [
        [['Antígeno del injerto', '+ IL-1 del macrófago'], 'clin'], ['Linfocito T colaborador', 'basic'], ['Liberación de IL-2', 'basic'], [['T citotóxico', 'ACTIVADO'], 'crit']
      ], t) },
      { ad: 'Destrucción celular', metin: 'Los linfocitos T citotóxicos son tóxicos de forma directa para las células del injerto. Las linfocinas de los T colaboradores estimulan el ataque de los macrófagos. La IL-1 del macrófago activa al T colaborador; con TNF e IFN-γ aumenta el HLA de clase II en el injerto. [[K2 s. 320]]', ciz: (S, t) => {
        const c = S.w / 2;
        let s = DEK75_BOX(S, c - 155, 12, 310, 50, 'T citotóxico', 'crit');
        s += DEK75_AK(S, [[c, 64], [c, 109]], t, 'crit') + S.t(c + 10, 91, 'Directamente tóxico', { c: 'k', renk: 'crit' });
        s += DEK75_BOX(S, c - 155, 113, 310, 68, ['Daño al injerto', 'HLA II ↑'], 'clin');
        for (let k = 0; k < 5; k++) s += S.daire(c - 44 + 22 * k, 184, 6, { renk: 'basic', dolgu: 'basic-soft' });
        s += DEK75_AK(S, [[c - 90, 271], [c - 90, 198]], t, 'warn');
        s += S.t(c - 78, 236, 'Ataque', { c: 'k' });
        s += DEK75_BOX(S, c - 155, 275, 130, 62, ['Macrófago', 'IL-1'], 'warn');
        s += DEK75_BOX(S, c + 25, 275, 130, 62, ['T colaborador', 'linfocina'], 'basic');
        s += DEK75_AK(S, [[c + 23, 292], [c - 23, 292]], t, 'basic');
        s += DEK75_AK(S, [[c - 23, 326], [c + 23, 326]], t, 'warn');
        s += DEK75_AK(S, [[c + 90, 274], [c + 90, 198]], t, 'basic');
        s += S.t(c + 90, 219, ['TNF', 'IFN-γ'], { a: 'middle', c: 'k' });
        return s + S.t(c, 396, ['IL-1 → T colaborador → citocinas', 'Aumenta la expresión de HLA II en el injerto'], { a: 'middle', c: 'k' });
      } },
      { ad: 'Destrucción humoral', metin: 'Los antígenos solubles procedentes del injerto estimulan a los linfocitos B para que secreten anticuerpos. Los anticuerpos activan el complemento y se produce un daño celular adicional en el injerto. [[K2 s. 320]]', ciz: (S, t) => {
        const c = S.w / 2;
        return DEK75_FLOW(S, [ [['Injerto', 'Antígeno soluble'], 'clin'], ['Linfocito B', 'ok'], ['Anticuerpo → complemento', 'warn'], [['Membrana del injerto', 'Daño celular'], 'crit'] ], t) +
          DEK75_Y(S, c - 103, 240, 'ok') + DEK75_Y(S, c + 103, 240, 'ok') +
          S.daire(c - 100, 328, 17, { renk: 'warn' }) +
          S.cizgi([[c + 100, 311], [c + 91, 323], [c + 105, 333], [c + 96, 349]], { renk: 'crit', w: 3 });
      } },
      { ad: 'Vías de rechazo', metin: 'El rechazo de tejidos puede producirse por linfocitos citotóxicos, citocinas de los T colaboradores, complemento y células NK. Las flechas muestran las vías efectoras del huésped dirigidas contra el injerto. [[K2 s. 320]]', ciz: (S, t) => {
        const c = S.w / 2;
        return [ ['1 · Citotóxico', 'linfocito', 'crit'], ['2 · T colaborador', 'citocinas', 'basic'], ['3 · Complemento', '', 'warn'], ['4 · Célula NK', '', 'muted'] ].map((a, i) => {
          const x = c - 160, y = 24 + i * 98;
          return DEK75_BOX(S, x, y, 220, 64, a.slice(0, 2), a[2]) +
            DEK75_AK(S, [[x + 222, y + 32], [c + 91, y + 32]], t, a[2]);
        }).join('') + DEK75_BOX(S, c + 95, 24, 68, 358, ['Injerto', 'célula', '↓', 'Daño'], 'clin');
      } }
    ]
  });

  const DEK75_TIME = z => Math.pow(1576800, z / 100);
  const DEK75_FMT = m => {
    const [n, u] = m < 60 ? [m, 'min'] : m < 1440 ? [m / 60, 'h'] : m < 10080 ? [m / 1440, 'días'] : m < 43200 ? [m / 10080, 'semana'] : m < 525600 ? [m / 43200, 'meses'] : [m / 525600, 'años'];
    return n.toLocaleString('es-ES', { maximumFractionDigits: n < 10 ? 1 : 0 }) + ' ' + u;
  };
  const DEK75_BANDS = [
    ['Hiperagudo', 1, 60, 'crit', 'Los anticuerpos citotóxicos preformados se unen al HLA I del endotelio → complemento y coagulación → trombosis microvascular → infarto del injerto.'],
    ['Acelerado', 1, 5760, 'warn', 'En los primeros 4 días, respuesta celular y humoral en un receptor previamente sensibilizado a los antígenos del donante.'],
    ['Rechazo agudo', 1, 43200, 'accent', 'Rechazo mediado por linfocitos T en el primer mes.'],
    ['Rechazo crónico', 86400, 1576800, 'basic', 'Respuesta celular y/o por anticuerpos a lo largo de meses–años; estrechamiento arteriolar, isquemia y pérdida lenta de la función.'],
    ['GVHR aguda', 1, 40320, 'clin', 'En las primeras 4 semanas los linfocitos activos del donante atacan al receptor (p. ej., trasplante de médula ósea): dermatitis, ictericia, hepatoesplenomegalia e infección grave.'],
    ['GVHR crónica', 144000, 1576800, 'clin', 'A partir de los 100 días pueden aparecer hepatitis, pericarditis, miositis y muerte por infección oportunista.']
  ];
  DEK75_VIZ.fek75_zaman = el => {
    const stop = SEKIL.sahne(el, {
      baslik: 'Línea temporal logarítmica de las reacciones al trasplante', vb: [640, 480], vbDar: [360, 730],
      param: [{ id: 'z', ad: 'Tiempo tras el trasplante', min: 0, max: 100, adim: 1, deger: 5 }],
      ciz: (S, t, p) => {
        const m = DEK75_TIME(p.z), log = v => Math.log(v) / Math.log(1576800);
        let s = S.t(S.w / 2, 24, DEK75_FMT(m), { a: 'middle', c: 'b' });
        const ticks = [[1, '1 min'], [60, '1 h'], [1440, '1 día'], [5760, '4 días'], [40320, '4 semanas'], [144000, '100 días'], [525600, '1 año']];
        if (S.dar) {
          const Y = v => 88 + 440 * log(v);
          s += S.t(113, 52, 'HVGR', { c: 'b' }) + S.t(260, 52, 'GVHR', { c: 'b' });
          s += S.t(170, 70, ['Huésped', '↓ injerto'], { a: 'middle', c: 'k' }) + S.t(294, 70, ['Injerto', '↓ receptor'], { a: 'middle', c: 'k' });
          s += S.cizgi([[91, 88], [91, 528]], { renk: 'line' });
          ticks.forEach(([v, ad]) => { s += S.t(83, Y(v) + 5, ad, { a: 'end', c: 'k' }) + S.cizgi([[88, Y(v)], [340, Y(v)]], { renk: 'line', w: 1 }); });
          DEK75_BANDS.forEach((b, i) => {
            const x = 109 + i * 37, active = m >= b[1] && m <= b[2];
            s += S.kutu(x, Y(b[1]), 22, Math.max(3, Y(b[2]) - Y(b[1])), { renk: b[3], dolgu: b[3] + '-soft', soluk: !active, kesik: i === 5, w: active ? 3 : 1.5 });
            s += S.t(x + 11, 552, String(i + 1), { a: 'middle', c: 'b', renk: b[3] });
          });
          s += S.cizgi([[92, Y(m)], [340, Y(m)]], { renk: 'ink', w: 2 });
          DEK75_BANDS.forEach((b, i) => { s += S.t(16 + (i % 2) * 174, 582 + Math.floor(i / 2) * 24, `${i + 1} ${b[0]}`, { c: 'k', renk: b[3] }); });
        } else {
          const X = v => 155 + 454 * log(v);
          s += S.t(18, 55, 'HVGR: huésped → injerto', { c: 'b' });
          DEK75_BANDS.forEach((b, i) => {
            const y = 72 + i * 40 + (i > 3 ? 34 : 0), active = m >= b[1] && m <= b[2];
            if (i === 4) s += S.t(18, y - 10, 'GVHR: injerto → huésped', { c: 'b' });
            s += S.t(18, y + 17, b[0], { c: 'k' });
            s += S.kutu(X(b[1]), y, Math.max(4, X(b[2]) - X(b[1])), 23, { renk: b[3], dolgu: b[3] + '-soft', soluk: !active, kesik: i === 5, w: active ? 3 : 1.5 });
          });
          ticks.forEach(([v, ad], i) => { s += S.cizgi([[X(v), 342], [X(v), 349]], { renk: 'muted' }) + S.t(X(v), 366 + (i % 2) * 19, ad, { a: 'middle', c: 'k' }); });
          s += S.cizgi([[X(m), 65], [X(m), 338]], { renk: 'ink' });
        }
        const y = S.dar ? 650 : 402;
        const active = DEK75_BANDS.filter(b => m >= b[1] && m <= b[2]);
        const hasGVHR = active.some(b => b[0].includes('GVHR'));
        s += DEK75_BOX(S, 18, y, S.w - 36, 62, m <= 60 ? ['Microtrombo → infarto', 'Huésped → injerto'] : m >= 86400 ? ['Estrechamiento arteriolar → isquemia', hasGVHR ? 'HVGR + GVHR posibles' : 'Huésped → injerto'] : hasGVHR ? ['Distinga ambos sentidos', 'HVGR: huésped → injerto; GVHR: al revés'] : ['Intervalo esquemático', 'Las bandas no son diagnósticos ni probabilidades'], 'clin');
        return s;
      },
      metin: p => {
        const active = DEK75_BANDS.filter(b => DEK75_TIME(p.z) >= b[1] && DEK75_TIME(p.z) <= b[2]);
        return DEK75_REF(`<b>${DEK75_FMT(DEK75_TIME(p.z))}.</b><br>` + (active.length ? active.map(b => `<b>${b[0]}:</b> ${b[4]} [[K2 s. 320]]`).join('<br>') : 'En este intervalo no empieza un tipo nuevo en la clasificación del libro; el rechazo crónico se desarrolla a lo largo de meses. [[K2 s. 320]]'));
      }
    });
    // Kitin sayısal çıktısını logaritmik eksenin gerçek zaman birimine çevir.
    const sync = () => {
      const input = el.querySelector('[data-k="z"]'), out = el.querySelector('[data-o="z"]');
      out.textContent = DEK75_FMT(DEK75_TIME(+input.value));
      input.setAttribute('aria-valuetext', out.textContent);
    };
    el.addEventListener('input', sync); sync();
    return () => { el.removeEventListener('input', sync); stop(); };
  };

  DEK75_VIZ.fek75_test = el => DEK75_ADIM(el, {
    baslik: 'Principios de funcionamiento de las pruebas inmunológicas', vb: [640, 570], vbDar: [360, 570], hareket: true,
    adimlar: [
      { ad: 'Prick cutáneo', metin: 'Una cantidad mínima de alérgeno penetra en la dermis y reacciona con la IgE unida a los mastocitos; en minutos aparecen una roncha y un enrojecimiento. Es el método principal en la alergia a relajantes musculares, agentes de inducción, anestésicos locales, látex y antibióticos. [[K2 s. 321]]', ciz: (S, t) => {
        const c = S.w / 2;
        let s = S.kutu(18, 155, S.w - 36, 45, { dolgu: 'clin-soft' }) + S.kutu(18, 201, S.w - 36, 254, { dolgu: 'basic-soft' });
        s += S.t(28, 184, 'Epidermis', { c: 'k' }) + S.t(28, 229, 'Dermis', { c: 'k' });
        s += S.daire(c + 28, 154, 45, { dolgu: 'crit-soft', renk: 'crit' });
        s += S.cizgi([[c - 12, 155], [c, 138], [c + 25, 130], [c + 48, 139], [c + 65, 155]], { renk: 'clin', dolgu: 'clin-soft', w: 3 });
        s += S.t(c, 35, ['Roncha (edema)', 'Enrojecimiento (eritema)'], { a: 'middle', c: 'b' });
        s += S.ok([[c + 95, 66], [c + 48, 115]], { renk: 'crit' });
        s += S.cizgi([[c - 55, 89], [c - 18, 205]], { renk: 'ink', w: 3 }) + S.t(c - 72, 77, 'Aguja', { c: 'k' });
        s += DEK75_AK(S, [[c - 18, 207], [c + 16, 267]], t) + S.t(c + 32, 242, 'Alérgeno', { c: 'k' });
        s += S.daire(c + 20, 309, 34, { renk: 'warn', dolgu: 'warn-soft' });
        s += DEK75_Y(S, c + 20, 274) + S.t(c + 63, 284, 'IgE', { c: 'k' });
        for (let i = 0; i < 8; i++) {
          const angle = i * Math.PI / 4, r = 43 + 9 * (0.5 + 0.5 * Math.sin(t));
          s += S.daire(c + 20 + r * Math.cos(angle), 309 + r * Math.sin(angle), 3, { renk: 'warn', dolgu: 'warn' });
        }
        s += S.t(c, 378, 'Mastocito → liberación de gránulos', { a: 'middle', c: 'k' });
        return s + DEK75_BOX(S, 34, 401, S.w - 68, 37, 'Vaso sanguíneo: vasodilatación', 'crit') + S.t(c, 495, 'Respuesta local: en minutos', { a: 'middle' });
      } },
      { ad: 'Intradérmica / parche', metin: 'La prueba intradérmica provoca, con una dosis medida de alérgeno, una reacción mediada por IgE, IgG o linfocitos T. En la prueba del parche el alérgeno reacciona con linfocitos T sensibilizados; las linfocinas producen una dermatitis alérgica de contacto. [[K2 s. 321]]', ciz: (S, t) => {
        const c = S.w / 2;
        return S.t(c, 25, 'Intradérmica', { a: 'middle', c: 'b' }) +
          DEK75_FLOW(S, [[['Dosis medida de alérgeno', 'Inyección en la dermis'], 'accent'], ['Respuesta de IgE · IgG · linfocitos T', 'basic']], t, 44, 92) +
          S.t(c, 245, 'Parche (sobre la piel)', { a: 'middle', c: 'b' }) +
          DEK75_FLOW(S, [[['Parche con alérgeno', 'Linfocito T sensibilizado'], 'clin'], ['Liberación de linfocinas', 'basic'], ['Dermatitis alérgica de contacto', 'crit']], t, 265, 88);
      } },
      { ad: 'Electroforesis', metin: 'La electroforesis sérica separa las proteínas en las zonas de albúmina, α1, α2, β e inmunoglobulinas (γ). La IgE total se mide con la prueba radioinmunosorbente; rara vez es útil para diagnosticar anafilaxia en anestesia. [[K2 s. 321]]', ciz: S => {
        const X = u => 30 + (S.w - 60) * u, gauss = (u, c, w, a) => a * Math.exp(-Math.pow((u - c) / w, 2));
        const pts = Array.from({ length: 181 }, (_, i) => { const u = i / 180; return [X(u), 330 - gauss(u, .16, .11, 65) - gauss(u, .43, .045, 42) - gauss(u, .58, .04, 52) - gauss(u, .70, .035, 38) - gauss(u, .88, .04, 220)]; });
        let s = S.t(S.w / 2, 30, ['Separación de las proteínas séricas', 'Altura esquemática de picos'], { a: 'middle' }) + S.cizgi([[30, 330], [S.w - 25, 330]], { renk: 'muted' }) + S.cizgi(pts, { renk: 'accent', w: 3 });
        [[.16, 'γ'], [.43, 'β1'], [.58, 'α2'], [.70, 'α1'], [.88, 'Albúmina']].forEach(([x, label]) => { s += S.t(X(x), label === 'Albúmina' ? 91 : 355, label, { a: 'middle', c: 'b' }); });
        return s + S.t(X(.16), 385, 'IgG · IgA · IgM', { a: S.dar ? 'start' : 'middle', c: 'k' }) + DEK75_BOX(S, 20, 435, S.w - 40, 70, ['IgE total ≠ IgE específica', 'Rara vez útil en el diagnóstico de anafilaxia'], 'warn');
      } },
      { ad: 'RAST', metin: 'La IgE específica se mide con RAST. En un sistema sólido–líquido, el alérgeno insoluble se incuba primero con el anticuerpo específico del suero del paciente y después con un anticuerpo radiomarcado contra la IgE humana. El lavado elimina las sustancias que no se han unido. [[K2 s. 321]]', ciz: (S, t) => {
        let s = DEK75_FLOW(S, [[['Disco de poliestireno', 'Alérgeno unido a la superficie'], 'clin'], [['+ Suero del paciente', 'Se une la IgE específica'], 'accent'], [['Lavado', 'Se elimina el anticuerpo no unido'], 'muted'], [['+ Anti-IgE radiomarcada', 'Se adhiere a la IgE unida'], 'basic']], t, 16, 112);
        const c = S.w / 2;
        s += S.kutu(c - 80, 493, 160, 15, { dolgu: 'clin-soft', renk: 'clin' });
        s += S.daire(c, 486, 6, { dolgu: 'clin', renk: 'clin' }) + DEK75_Y(S, c, 468) + DEK75_Y(S, c, 439, 'basic', true);
        return s + S.t(c + 37, 454, '✦ marcador', { c: 'k' });
      } },
      { ad: 'ELISA / RIA', metin: 'La inmunodifusión mide el complejo antígeno–anticuerpo precipitado. En el ELISA indirecto, el anticuerpo del paciente se une al antígeno y después un anticuerpo secundario conjugado con una enzima se une al primero; el sustrato da un producto coloreado (peroxidasa / fosfatasa alcalina). En el RIA, el antígeno no marcado de la muestra compite con antígeno radiomarcado; la cantidad se obtiene de una curva estándar. [[K2 s. 321–322]]', ciz: (S, t) => {
        const c = S.w / 2;
        let s = S.t(c, 24, 'ELISA indirecto', { a: 'middle', c: 'b' });
        s += DEK75_BOX(S, c - 155, 43, 310, 95, ['Antígeno en la placa → anticuerpo del paciente', '→ segundo anticuerpo con enzima', '→ sustrato → color'], 'accent');
        s += S.kutu(c - 130, 159, 62, 40, { dolgu: Math.sin(t) > 0 ? 'accent' : 'accent-soft', renk: 'accent' }) + S.t(c - 50, 183, 'Espectrofotómetro', { c: 'k' });
        s += S.t(c, 237, 'RIA: competencia por la unión', { a: 'middle', c: 'b' });
        s += DEK75_BOX(S, c - 155, 253, 310, 60, ['Antígeno de la muestra + antígeno ✦', 'Se une al anticuerpo de la matriz sólida'], 'basic');
        s += S.t(c, 345, 'Antígeno marcado unido ↑', { a: 'middle', c: 'k' });
        s += S.ok([[c - 115, 477], [c - 115, 362]], { renk: 'muted' }) + S.ok([[c - 115, 477], [c + 130, 477]], { renk: 'muted' });
        const pts = Array.from({ length: 61 }, (_, i) => [c - 105 + i * 3.7, 467 - 94 * Math.exp(-i / 19)]);
        return s + S.cizgi(pts, { renk: 'basic', w: 3 }) + S.t(c, 510, 'Antígeno de la muestra no marcado →', { a: 'middle', c: 'k' });
      } },
      { ad: 'Complemento', metin: 'En la inmunodifusión radial el antisuero específico está en el agar y el suero del paciente se coloca en los pocillos. El complemento puede aumentar en la inflamación aguda; puede disminuir por déficit o consumo de complemento o por enfermedad hepática o renal. En la alergia descienden C3 o C4 y aumentan C3a, C4a y C5a. Los inmunocomplejos tisulares se evalúan con inmunohistoquímica y C1q radiomarcado; en el suero no se miden de rutina. [[K2 s. 322]]', ciz: S => {
        const c = S.w / 2;
        let s = S.t(c, 26, ['Agar + antisuero específico', 'Suero del paciente en los pocillos'], { a: 'middle', c: 'b' }) + S.kutu(c - 152, 78, 304, 142, { dolgu: 'clin-soft', renk: 'clin' });
        [18, 29, 43].forEach((r, i) => { const x = c - 95 + i * 95; s += S.daire(x, 149, r, { renk: 'basic', dolgu: 'clin-soft' }) + S.daire(x, 149, 5, { dolgu: 'basic', renk: 'basic' }); });
        return s + S.t(c, 252, 'Halo de precipitación grande → nivel alto', { a: 'middle', c: 'k' }) +
          S.t(c, 294, ['↑ Inflamación aguda', '↓ Déficit genético · consumo', '↓ Enfermedad hepática / renal'], { a: 'middle', lh: 25 }) +
          DEK75_BOX(S, c - 155, 380, 310, 65, ['En alergia C3 / C4 ↓', 'C3a · C4a · C5a ↑'], 'warn') +
          S.t(c, 488, ['Inmunocomplejos: tinción del tejido', 'y C1q radiomarcado'], { a: 'middle', c: 'k' });
      } },
      { ad: 'Linfocitos', metin: 'Los linfocitos T y B se identifican con anticuerpos monoclonales. El recuento y el porcentaje de linfocitos T de cada subgrupo permiten, p. ej., el seguimiento en la inmunodeficiencia adquirida. La función se evalúa midiendo la proliferación estimulada por un mitógeno mediante la captación de timidina tritiada (síntesis de ADN). [[K2 s. 322–323]]', ciz: (S, t) => {
        const c = S.w / 2;
        let s = DEK75_BOX(S, c - 155, 15, 310, 130, ['Linfocito T: anticuerpo monoclonal', 'Colaborador / citotóxico: número y %', 'Mitógeno: fitohemaglutinina', 'y concanavalina A'], 'basic');
        s += DEK75_BOX(S, c - 155, 165, 310, 130, ['B: anticuerpo marcado con fluorocromo o enzima', 'Célula plasmática: PCA1 · PC1', 'Mitógeno: proteína A estafilocócica', 'y pokeweed'], 'ok');
        s += DEK75_AK(S, [[c, 298], [c, 339]], t, 'basic');
        for (let i = 0; i < 4; i++) s += S.daire(c - 69 + i * 46, 365, 17, { renk: 'basic', dolgu: 'basic-soft' });
        return s + S.t(c, 414, ['Mitógeno → proliferación celular', 'Captación de timidina tritiada', '= síntesis de ADN'], { a: 'middle', lh: 25 });
      } },
      { ad: 'Mediadores', metin: 'La liberación in vitro de histamina por basófilos se limita a laboratorios de investigación; no desencadena anafilaxia, pero no puede descartar una liberación no inmunitaria. La histamina aumenta solo de forma transitoria. La triptasa, proteasa neutra de los gránulos del mastocito, permanece elevada 1–5 h e indica activación mastocitaria. [[K2 s. 323]]', ciz: S => {
        const X = x => 45 + x * (S.w - 70) / 6, Y = y => 323 - 180 * y;
        let s = S.t(S.w / 2, 26, 'Nivel relativo (esquemático)', { a: 'middle', c: 'b' }) + S.kutu(X(1), 78, X(5) - X(1), 245, { dolgu: 'accent-soft', renk: 'line' });
        s += S.t((X(1) + X(5)) / 2, 107, 'Triptasa: 1–5 h', { a: 'middle', renk: 'accent' });
        const a = [], b = [];
        for (let i = 0; i <= 120; i++) { const x = i / 20; a.push([X(x), Y(Math.exp(-Math.pow((x - .24) / .19, 2)))]); b.push([X(x), Y(x < 1 ? .75 * x : x <= 5 ? .75 : .75 * Math.exp(-3 * (x - 5)))]); }
        s += S.cizgi(a, { renk: 'warn', w: 3 }) + S.cizgi(b, { renk: 'accent', w: 3 });
        s += S.cizgi([[45, 78], [45, 323], [S.w - 25, 323]], { renk: 'muted' });
        for (let i = 0; i <= 6; i++) s += S.t(X(i), 349, String(i), { a: 'middle', c: 'k' });
        return s + S.t(S.w / 2, 380, 'Horas tras la reacción', { a: 'middle', c: 'k' }) + S.t(S.w / 2, 414, 'Histamina: pico breve y precoz', { a: 'middle', c: 'k', renk: 'warn' }) + DEK75_BOX(S, 20, 451, S.w - 40, 76, ['Liberación de histamina por basófilos', 'Prueba in vitro: solo investigación'], 'warn');
      } }
    ]
  });

  const DEK75_SMOOTH = u => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
  const DEK75_DIP = (x, start) => x <= start ? 0 : x <= 4 ? DEK75_SMOOTH((x - start) / (4 - start)) : Math.exp(-(x - 4) / 2.5);
  const DEK75_CURVES = [
    { renk: 'basic', f: (x, p) => 100 - (15 + 45 * p.s) * DEK75_DIP(x, 1.5) },
    { renk: 'crit', f: (x, p) => x <= 2 ? 100 + 30 * (.5 + p.s) * Math.pow(Math.sin(Math.PI * x / 2), 2) : 100 - .8 * (15 + 45 * p.s) * DEK75_DIP(x, 2) },
    { renk: 'warn', kesik: true, f: (x, p) => 100 - .6 * (15 + 45 * p.s) * p.s * Math.exp(-Math.pow((x - 3) / 2, 2)) },
    { renk: 'muted', f: x => x <= 2 ? 75 : 100 - 25 * Math.exp(-(x - 2) / 2.5) }
  ];
  DEK75_VIZ.fek75_anes = el => SEKIL.grafik(el, {
    baslik: 'Inmunosupresión transitoria que aumenta con el estrés quirúrgico', vb: [640, 450], vbDar: [380, 490],
    x: { min: 0, max: 10, ad: 'Tiempo (esquemático)', adimlar: [0, 2, 10] },
    y: { min: 0, max: 150, ad: 'Actividad respecto al valor basal (%)', adimlar: [0, 50, 100, 150] },
    param: [{ id: 's', ad: 'Estrés quirúrgico (0 leve · 1 mayor)', min: 0, max: 1, adim: .05, deger: .5 }],
    egriler: DEK75_CURVES, yatay: () => [{ y: 100, ad: 'valor basal' }],
    bolgeler: () => [{ x1: 0, x2: 2, renk: 'clin-soft' }, { x1: 2, x2: 10, renk: 'paper' }],
    noktalar: p => [{ x: 1, y: DEK75_CURVES[1].f(1, p), renk: 'crit' }, { x: 4, y: DEK75_CURVES[1].f(4, p), renk: 'crit' }, { x: 4, y: DEK75_CURVES[0].f(4, p), renk: 'basic' }],
    ek: (S, p, X, Y) => {
      let s = S.t(X(2.3), Y(140), ['0–2: anestesia / cirugía', '2–10: postoperatorio'], { c: 'k' });
      ['Número / función de T', 'Actividad NK', 'Fagocitosis', 'Actividad ciliar / barreras'].forEach((ad, i) => {
        const y = Y(37 - i * 9);
        s += S.cizgi([[X(2.4), y - 4], [X(3.2), y - 4]], { renk: DEK75_CURVES[i].renk, kesik: i === 2, w: 3 }) + S.t(X(3.5), y, ad, { c: 'k' });
      });
      return s;
    },
    okuma: p => DEK75_REF(`<b>Estrés quirúrgico: ${p.s >= .7 ? 'Mayor' : p.s <= .3 ? 'Leve' : 'Moderado'}.</b> Disminuye la actividad ciliar y se debilitan las barreras fisicoquímicas. La depresión de la fagocitosis aumenta con el estrés. El aumento del cortisol reduce el número y la función de los linfocitos T. Las NK aumentan primero por reclutamiento desde el espacio extravascular, los ganglios linfáticos y el bazo; después, los monocitos supresores reducen su actividad. Los efectos son reversibles. [[K2 s. 323]]`)
  });

  const DEK75_DRUGS = [
    ['Propanidida', 540, 1700, 'warn', 'Agentes de inducción: la propanidida (1/540–1/1700) y el Althesin (1/900–1/1100) han producido reacciones mucho más frecuentes que el tiopental (1/14 000).'],
    ['Althesin', 900, 1100, 'warn', 'Agente de inducción; 1/900–1/1100. Se incluye junto con la propanidida como referencia histórica.'],
    ['Productos de gelatina', 1000, 1000, 'clin', '1/1000. El Haemaccel provoca liberación directa de histamina por los mastocitos, sin complemento ni IgE.'],
    ['Relajantes musculares', 1200, 1200, 'crit', 'Causa más frecuente de reacciones potencialmente mortales; hasta 1/1200 exposiciones. La mayoría están mediadas por IgE; el agente más frecuente es la succinilcolina. El alcuronio y el atracurio producen reacciones con más frecuencia que el pancuronio y el vecuronio.'],
    ['Penicilina', 2500, 10000, 'accent', 'Antibiótico que con más frecuencia causa reacciones alérgicas intraoperatorias; mortalidad ≈10% en los afectados. El anillo β-lactámico se abre; el grupo peniciloilo se une a una proteína plasmática y se forma IgE.'],
    ['Todas las anestesias', 5000, 25000, 'ink', 'Anafilaxia en 1/5000–1/25 000 anestesias; mortalidad 3,4%. El complejo fármaco–proteína del huésped inicia la respuesta inmunitaria.'],
    ['Proteínas plasmáticas', 10000, 10000, 'clin', 'Frecuencia de reacciones con los productos de proteínas plasmáticas: 1/10 000.'],
    ['Tiopental', 14000, 14000, 'basic', 'Frecuencia de reacciones notificada: 1/14 000; menor que con la propanidida y el Althesin.'],
    ['Anestésicos locales', null, null, 'muted', 'La alergia verdadera es rara y está mediada por IgE; también se ha notificado alergia mediada por IgE al conservante metilparabeno.'],
    ['Protamina', null, null, 'muted', 'Reacción mediada por IgE, IgG o complemento: anafilaxia o hipertensión pulmonar aguda e insuficiencia ventricular derecha. No se indica la frecuencia.']
  ];
  DEK75_VIZ.fek75_alerji = el => {
    const list = [3, 0, 1, 2, 4, 5, 6, 7, 8, 9].map(i => ({ d: String(i), ad: DEK75_DRUGS[i][0] }));
    const stop = SEKIL.sahne(el, {
      baslik: 'Frecuencias notificadas de reacciones a fármacos; seleccione una fila o un botón', vb: [640, 605], vbDar: [360, 910],
      secenek: { id: 'ilac', ad: 'Seleccione un fármaco o una reacción', liste: list },
      ciz: (S, t, p) => {
        const lo = S.dar ? 25 : 210, hi = S.w - 25;
        const X = n => lo + Math.log(n / 500) / Math.log(50) * (hi - lo);
        let s = S.t(S.w / 2, 24, 'Frecuente ← 1 / N casos → Rara', { a: 'middle', c: 'b' });
        [500, 1000, 5000, 10000, 25000].forEach((n, i) => {
          s += S.cizgi([[X(n), 42], [X(n), S.dar ? 705 : 420]], { renk: 'line', w: 1 });
          s += S.t(X(n), 52 + (i % 2) * 19, String(n).replace('10000', '10 mil').replace('25000', '25 mil'), { a: 'middle', c: 'k' });
        });
        DEK75_DRUGS.slice(0, 8).forEach((d, i) => {
          const y = (S.dar ? 117 : 112) + i * (S.dar ? 81 : 41), sel = +p.ilac === i;
          const value = i === 3 ? 'hasta 1/1200' : d[1] === d[2] ? `1/${d[1]}` : `1/${d[1]}–1/${d[2]}`;
          // Gerçek HTML düğmeleri klavyeyle seçim sağlar; geniş SVG satırı dokunma hedefidir.
          s += `<g data-i="${i}" style="cursor:pointer"><title>${d[0]}: ${value}</title>`;
          s += S.kutu(8, y - (S.dar ? 32 : 22), S.w - 16, S.dar ? 70 : 38, { dolgu: sel ? 'accent-soft' : 'paper', renk: sel ? 'accent' : 'line', w: sel ? 2 : 1 });
          s += S.t(S.dar ? 19 : 18, S.dar ? y - 10 : y - 4, d[0], { c: 'b k' });
          s += S.t(S.dar ? S.w - 18 : 18, S.dar ? y + 12 : y + 12, value, { a: S.dar ? 'end' : 'start', c: 'k' });
          const yy = S.dar ? y + 25 : y;
          [500, 1000, 5000, 10000, 25000].forEach(n => { s += S.cizgi([[X(n), yy - 6], [X(n), yy + 6]], { renk: 'line', w: 1 }); });
          s += S.cizgi([[X(d[1]), yy], [X(d[2]), yy]], { renk: d[3], w: sel ? 7 : 4 });
          s += S.daire(X(d[1]), yy, 4, { renk: d[3], dolgu: d[3] });
          if (d[1] !== d[2]) s += S.daire(X(d[2]), yy, 4, { renk: d[3], dolgu: d[3] });
          if (i === 3) s += S.t(X(1200) + 10, yy - 5, 'máx. registrada', { c: 'k', renk: 'crit' });
          s += '</g>';
        });
        const y = S.dar ? 761 : 456;
        s += '<g data-i="8" style="cursor:pointer">' + DEK75_BOX(S, 12, y, S.w - 24, 48, ['Anestésico local: alergia verdadera rara'], 'muted') + '</g>';
        return s + '<g data-i="9" style="cursor:pointer">' + DEK75_BOX(S, 12, y + 61, S.w - 24, 70, ['Protamina: IgE / IgG / complemento', 'Anafilaxia o hipertensión pulmonar', '+ insuficiencia ventricular derecha'], 'muted') + '</g>';
      },
      metin: p => { const i = +p.ilac, d = DEK75_DRUGS[i]; return DEK75_REF(`<b>${d[0]}.</b> ${d[4]} [[K2 s. ${i === 4 ? '323–324' : '323'}]]`); }
    });
    const pick = e => { const row = e.target.closest('g[data-i]'); if (row) el.querySelector(`button[data-s="${row.dataset.i}"]`).click(); };
    el.addEventListener('click', pick);
    return () => { el.removeEventListener('click', pick); stop(); };
  };
})();
