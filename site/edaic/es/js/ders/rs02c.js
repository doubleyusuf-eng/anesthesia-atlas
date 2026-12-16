(function () {
  'use strict';
  const VIZ = window.VIZ;

  // Ölçeksiz EKG morfolojisi. R tepesinin konumu işaret ve şok iziyle paylaşılır.
  function ritim(S, y, atim, genis, sessiz, renk, yukseklik = 32) {
    const sol = 14, en = S.w - 2 * sol, aralik = en / atim;
    const qrs = genis ? 1.7 : 1;
    let iz = 'M' + sol + ' ' + y;
    for (let k = 0; k < atim; k++) {
      const xy = (u, v) => (sol + (k + u) * aralik).toFixed(2) + ' ' + (y - v * yukseklik).toFixed(2);
      if (sessiz) {
        iz += ' L' + xy(1, 0);
        continue;
      }
      iz += ' L' + xy(.06, 0) + ' Q' + xy(.16, .29) + ' ' + xy(.23, 0)
        + ' L' + xy(.42 - .08*qrs, 0) + ' L' + xy(.42 - .045*qrs, -.13)
        + ' L' + xy(.42, 1) + ' L' + xy(.42 + .043*qrs, -.3) + ' L' + xy(.42 + .075*qrs, 0)
        + ' L' + xy(.62, 0) + ' Q' + xy(.74, .46) + ' ' + xy(.86, 0) + ' L' + xy(1, 0);
    }
    return '<path d="' + iz + '" fill="none" stroke="' + S.renk(renk) + '" stroke-width="2.5" stroke-linejoin="round"/>';
  }

  function izgara(S, y, h) {
    let c = '';
    for (let x = 14; x <= S.w - 14; x += 18) c += S.cizgi([ [x, y], [x, y+h] ], {renk:'line', w:.65});
    for (let v = y; v <= y+h; v += 18) c += S.cizgi([ [14, v], [S.w-14, v] ], {renk:'line', w:.65});
    return c;
  }

  function secimler(id) {
    return {id:'dal', ad:'Situación clínica', liste:RS02C_DALLAR[id].map(([ad], i) => ({ad, d:String(i)}))};
  }
  VIZ.rs02c_arrest = el => SEKIL.sahne(el, {
    baslik:'Dos ejemplos de ECG en un paciente sin pulso', vb:[600,238], vbDar:[350,238],
    secenek:secimler('arrest'), hareket:true, sure:4,
    ciz(S, t, p) {
      const asistoli = Number(p.dal) > 0;
      let c = '';
      ['AESP · ejemplo de ritmo organizado', 'Asistolia · silencio eléctrico'].forEach((ad, i) => {
        const y = 25 + i*108, secili = i === Number(asistoli);
        c += S.t(14, y, ad, {c:'b', renk:secili ? 'clin' : 'muted'});
        c += izgara(S, y+12, 65) + ritim(S, y+56, S.dar ? 3 : 5, false, i === 1, secili ? 'clin' : 'muted');
      });
      const x = 14 + (S.w-28) * Math.min(t/4, 1);
      const y = asistoli ? 145 : 37;
      c += S.cizgi([ [x, y], [x, y+65] ], {renk:'clin', w:1});
      return c + S.t(14, 230, 'En ambos ejemplos no hay pulso.', {c:'k'});
    },
    metin:p => RS02C_DALLAR.arrest[p.dal][3]
  });

  // Aynı kararın iki çıkışı görünür kalır. Renk ve kalın ok seçilen yolu gösterir.
  function karar(S, y, soru, evet, hayir, yanit) {
    const x = S.w/2, r = S.dar ? 138 : 175, h = 44;
    let c = S.cizgi([ [x, y-h], [x+r, y], [x, y+h], [x-r, y], [x, y-h] ],
      {renk:'basic', dolgu:'basic-soft', w:1.7});
    c += S.t(x, y+5-(soru.length-1)*9, soru, {a:'middle', c:'b', lh:18});
    [evet, hayir].forEach((etiket, i) => {
      const secili = (i === 0) === yanit, orta = S.w * (i ? .75 : .25);
      const renk = secili ? 'clin' : 'muted', kutuEn = S.w/2 - 14;
      c += S.ok([ [x, y+h], [x, y+56], [orta, y+56], [orta, y+91] ], {renk, w:secili ? 3 : 1.2});
      c += S.t(orta+9, y+78, i ? 'No' : 'Sí', {c:'k', renk});
      c += S.kutu(orta-kutuEn/2, y+94, kutuEn, 55, {yazi:etiket, yc:'k b', renk, dolgu:secili ? 'clin-soft' : 'paper'});
    });
    return c;
  }
  function algoritma(el, id, baslik, ciz) {
    return SEKIL.adim(el, {
      baslik, vb:[600,270], vbDar:[350,270], oto:false,
      adimlar:RS02C_DALLAR[id].map(([ad,,,metin], i) => ({ad, metin, ciz:S => ciz(S, i)}))
    });
  }
  VIZ.rs02c_bradi = el => algoritma(el, 'bradi', 'Perfusión en la bradicardia y respuesta al tratamiento', (S, i) => {
    const iz = ritim(S, 43, S.dar ? 2 : 3, false, false, 'basic', 23);
    return iz + (i === 2
      ? karar(S, 110, ['Atropina', '¿eficaz?'], ['Monitorizar y', 'reevaluar'], ['Estimulación o', 'infusión'], false)
      : karar(S, 110, ['Bradicardia', '¿compromete la perfusión?'], ['Dar atropina'], ['Monitorizar', 'y observar'], i === 1));
  });
  VIZ.rs02c_taki = el => algoritma(el, 'taki', 'Elección del tratamiento de la taquicardia', (S, i) => {
    const iz = ritim(S, 43, S.dar ? 5 : 8, i === 2, false, 'basic', 23);
    if (i === 0) return iz + karar(S, 110, ['Taquicardia', '¿causa inestabilidad?'], ['Cardioversión', 'sincronizada'], ['Anchura del QRS', 'reevaluar'], true);
    if (i === 3) return iz + karar(S, 110, ['Tras la descarga', '¿persiste la taquicardia?'], ['Revisar la causa', 'y la energía'], ['Vigilar ritmo'], true);
    return iz + karar(S, 110, ['Paciente estable', '¿QRS ≥ 0,12 s?'], ['Infusión de antiarrítmico', 'reevaluar'], ['Maniobra vagal'], i === 2);
  });

  VIZ.rs02c_sync = el => SEKIL.sahne(el, {
    baslik:'Relación temporal entre la onda R, la marca SYNC y la descarga de energía', vb:[600,215], vbDar:[350,215],
    secenek:{id:'dal', ad:'Estado del monitor', liste:[
      {d:'2', ad:'Descarga sincronizada'}, {d:'1', ad:'Detección R'}, {d:'3', ad:'Tras la descarga'}
    ]},
    ciz(S, t, p) {
      const i = Number(p.dal), n = S.dar ? 3 : 5, aralik = (S.w-28)/n;
      let c = S.t(14, 20, 'ECG', {c:'b'}) + S.t(S.w-14, 20, (i === 1 || i === 2) ? 'SYNC activo' : 'SYNC inactivo', {a:'end', c:'b'});
      c += izgara(S, 38, 80) + ritim(S, 97, n, false, false, 'basic');
      if (i === 1 || i === 2) {
        for (let k = 0; k < n; k++) {
          const r = 14 + (k+.42)*aralik;
          c += S.cizgi([ [r-4, 50], [r+4, 50], [r, 57], [r-4, 50] ], {renk:'clin', dolgu:'clin'});
        }
      }
      c += S.t(14, 147, 'Salida de energía', {c:'b'});
      const r = 14 + (1+.42)*aralik, sok = r+.045*aralik;
      if (i === 2) {
        c += S.cizgi([ [sok, 72], [sok, 187] ], {kesik:true, renk:'clin', w:1});
        c += S.t(sok+9, 169, 'Justo tras la R', {c:'k', renk:'clin'});
        c += S.cizgi([ [14, 193], [sok, 193], [sok, 159], [sok+5, 159], [sok+5, 193], [S.w-14, 193] ], {renk:'clin', w:2.5});
      } else c += S.cizgi([ [14, 193], [S.w-14, 193] ], {renk:'muted'});
      return c;
    },
    metin:p => [
      null,
      'Los triángulos indican los picos R detectados. Busque una marca en cada onda R. [[K7 s. 2406–2407]]',
      'Cuando se da la orden de descarga, se libera la energía justo después de la onda R. [[K7 s. 2406–2407]]',
      'La mayoría de los dispositivos vuelven al modo asincrónico tras la descarga. Para la siguiente descarga sincronizada, vuelva a activar el modo SYNC. [[K7 s. 2407]]'
    ][p.dal]
  });
  VIZ.rs02c_cihaz = el => SEKIL.cizim(el, {
    baslik:'Monitor-desfibrilador y parches adhesivos',
    giris:'Seleccione la pantalla o el parche. [[K7 s. 2406–2407]]',
    gorunumler:[{ad:'Frontal', resim:'../img/resus/02c-defibrilator.webp', en:1024, boy:683, noktalar:[
      {x:268, y:276, ad:'Monitor', metin:'Con la sincronización activada, en la pantalla debe verse una marca por cada onda R. [[K7 s. 2406–2407]]'},
      {x:642, y:556, ad:'Parche adhesivo', metin:'La energía de la descarga sincronizada llega al paciente a través de estos parches. [[K7 s. 2406]]'}
    ]}]
  });

  VIZ.rs02c_bakim = el => SEKIL.adim(el, {
    baslik:'Evaluación simultánea del corazón y el cerebro tras la parada',
    vb:[720,267], vbDar:[350,510], oto:false,
    adimlar:RS02C_DALLAR.bakim.map(([ad,,,metin], i) => ({
      ad, metin, ciz(S) {
        const w = S.dar ? S.w : S.w/2;
        const panel = {...S, dar:true, w};
        const kalp = S.t(14, 28, 'Corazón · ECG de 12 derivaciones', {c:'b'}) +
          karar(panel, 96, ['¿IAMCEST, inestabilidad', 'cardiogénica o necesidad', 'de soporte mecánico?'], ['Intervención cardiaca', 'reevaluar'], ['Continuar', 'vigilancia en UCI'], i === 1 ? true : null);
        const beyin = S.t(14, 28, 'Cerebro · conciencia', {c:'b'}) +
          karar(panel, 96, ['¿Obedece', 'órdenes?'], ['Continuar', 'vigilancia en UCI'], ['Control de temperatura', 'TC cerebral y EEG'], i < 2 ? null : i === 2);
        return kalp + '<g transform="translate(' + (S.dar ? '0 252' : w + ' 0') + ')">' + beyin + '</g>';
      }
    }))
  });
  VIZ.rs02c_giysi = el => SEKIL.cizim(el, {
    baslik: 'Pantalón antishock neumático', giris: 'Seleccione los compartimentos abdominal y de las piernas para ver el efecto de la compresión. [[K7 s. 2417–2418]]',
    gorunumler: [{ ad:'Frontal', resim:'../img/resus/02c-antisok.webp', en:1024, boy:683, kirp:[0, 136, 1024, 410],
      noktalar: [
        {x:399, y:329, ad:'Zona abdominal', metin:'Inflar el compartimento abdominal puede causar lesión renal aguda, cambios en los volúmenes pulmonares y lesión de órganos internos durante la compresión externa. [[K7 s. 2418]]'},
        {x:733, y:285, ad:'Compresión del tronco inferior y de las piernas', metin:'Al inflarse las cámaras de aire aumentan la resistencia vascular periférica y la presión arterial. [[K7 s. 2417–2418]] Disminuyen el flujo y la hemorragia en la mitad inferior del cuerpo, un efecto similar al clampaje de la aorta torácica. [[K7 s. 2418]]'}
      ]
    }]
  });
})();
