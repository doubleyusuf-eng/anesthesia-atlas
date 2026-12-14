(function () {
  'use strict';
  const VIZ = window.VIZ;
  const n = (x, y, ad, metin) => ({ x, y, ad, metin });
  const boyut = { vb: [640, 280], vbDar: [360, 265] };
  const sayi = x => x.toLocaleString('es-ES', { maximumFractionDigits: 3 });
  const eksen = (ad, max, adimlar) => ({ ad, min: 0, max, adimlar });
  const orta = { a: 'middle', c: 'b' };

  VIZ.fk10_tup = el => SEKIL.cizim(el, {
    baslik: 'Solución salina separada por una membrana permeable', giris: 'Siga el paso entre los dos brazos. [[K6 s. 180]]',
    gorunumler: [{ ad: 'En equilibrio', resim: '../img/fizik/10-u-tupu.webp', en: 1024, boy: 936, noktalar: [
      n(260, 435, 'Disolvente', 'Las moléculas de agua pueden atravesar la membrana permeable en ambos sentidos. [[K6 s. 180]]'),
      n(512, 837, 'Membrana permeable', 'Esta membrana deja pasar tanto el agua como la sal disuelta. [[K6 s. 180]]'),
      n(753, 550, 'Solución del brazo opuesto', 'En equilibrio, las concentraciones de sal son iguales y la difusión neta es nula. [[K6 s. 180]]'),
    ] }],
  });

  VIZ.fk10_fick = el => SEKIL.grafik(el, {
    ...boyut, baslik: 'Relación de Fick para un mismo gas y una misma superficie',
    x: eksen('Diferencia de presión parcial (relativa)', 1, [0, 0.5, 1]),
    y: eksen('Tasa de transferencia (rel.)', 1, [0, 0.5, 1]),
    param: [{ id: 'l', ad: 'Grosor de la membrana', min: 0.5, max: 1, adim: 0.01, deger: 0.5, birim: 'µm' }],
    egriler: [{ f: (x, p) => x * 0.5 / p.l }],
    okuma: p => 'A igual diferencia de presión, la tasa de transferencia a través de una membrana de ' + sayi(p.l) + ' µm equivale a la de una membrana de 0,5 µm multiplicada por ' + sayi(0.5 / p.l) + '. [[K6 s. 181–182]]',
  });

  VIZ.fk10_graham = el => SEKIL.grafik(el, {
    ...boyut, baslik: 'Masa molecular y velocidad de difusión en fase gaseosa',
    x: { ad: 'Relación de masas moleculares', min: 1, max: 4, adimlar: [1, 2, 3, 4] },
    y: eksen('Relación de velocidades', 1, [0, 0.5, 1]),
    param: [{ id: 'm', ad: 'Masa molecular respecto a la referencia', min: 1, max: 4, adim: 0.1, deger: 1 }],
    egriler: [{ f: x => 1 / Math.sqrt(x) }],
    noktalar: p => [{ x: p.m, y: 1 / Math.sqrt(p.m) }],
    okuma: p => 'Para un gas cuya masa molecular es ' + sayi(p.m) + ' veces la de referencia, la relación de velocidades es 1/√' + sayi(p.m) + ' ≈ ' + sayi(1 / Math.sqrt(p.m)) + '. [[K6 s. 181–182]]',
  });

  // Eğrisel kesitler temanın renklerini kit ile aynı yoldan alır.
  function yol(S, d, dolgu, renk, kalinlik = 2) {
    return `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${kalinlik}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }

  function alyuvar(S, x, y, aci) {
    return `<g transform="translate(${x} ${y}) rotate(${aci})">`
      + yol(S, 'M-15 0C-16 -9 -4 -10 1 -7C10 -9 18 -4 15 3C11 12 -13 11 -15 0Z', 'crit', 'crit')
      + yol(S, 'M-8 0Q0 6 8 -1Q2 2 -8 -1Z', 'crit-soft', 'crit-soft', 1) + '</g>';
  }

  VIZ.fk10_kabarcik = el => SEKIL.sahne(el, {
    baslik: 'Difusión de N₂O hacia una burbuja de nitrógeno en un capilar', vb: [640, 235], vbDar: [360, 235], hareket: true,
    secenek: { id: 'evre', ad: 'N₂O en sangre', liste: [{ d: 'sonra', ad: 'Paso de N₂O a sangre' }, { d: 'once', ad: 'Antes de la inducción' }] },
    ciz(S, t, p) {
      const w = S.w, x = w * 0.66, sonra = p.evre === 'sonra';
      const buyume = sonra ? Math.min(t / 4, 1) : 0, rx = 35 + 24 * buyume, ry = 27 + 13 * buyume;
      const damar = `M-8 62 Q${w / 3} 38 ${x} 63 T${w + 8} 57 V161 Q${w * 0.8} 187 ${x} 169 T-8 171Z`;
      let s = yol(S, damar, 'crit-soft', 'crit', 6) + yol(S, damar, 'none', 'paper', 1);
      for (let i = 0; i < 5; i++) {
        const xx = (w * (i + 0.15) / 5 + t * 12) % w;
        const yy = xx < x - rx - 20 || xx > x + rx + 20 ? 95 + 28 * Math.sin(i + xx / 90) : 157;
        s += alyuvar(S, xx, yy, 16 * Math.sin(i + t / 3));
      }
      s += `<ellipse cx="${x}" cy="111" rx="${rx}" ry="${ry}" fill="${S.renk('paper')}" stroke="${S.renk('basic')}" stroke-width="3"/>`
        + yol(S, `M${x - rx * 0.72} 104 Q${x - rx * 0.56} ${112 - ry} ${x} ${116 - ry}`, 'none', 'basic', 2)
        + S.t(x, 117, 'N₂', orta);
      if (sonra) {
        const iz = [ [w * 0.16, 127], [x - rx - 22, 128], [x - rx + 10, 118] ];
        s += S.ok(iz, { renk: 'clin' }) + S.akis(iz, t, { renk: 'clin', n: 5, r: 4 })
          + S.t(w * 0.19, 150, 'N₂O', orta);
        for (let i = 0; i < Math.round(9 * buyume); i++) {
          const a = i * 2.4 + t * 0.12;
          s += S.daire(x + rx * 0.68 * Math.cos(a), 111 + ry * 0.65 * Math.sin(a), 3, { dolgu: 'clin', renk: 'clin' });
        }
      }
      return s + S.t(10, 30, 'Sangre capilar', { c: 'b' }) + S.t(x, 211, 'Burbuja de gas', orta);
    },
    metin: p => (p.evre === 'sonra' ? 'El N₂O disuelto en la sangre entra en la burbuja. El gas que se suma al nitrógeno del interior expande la burbuja.' : 'Antes de la inducción, la presión parcial de N₂O en la burbuja de nitrógeno es cero.') + ' [[K6 s. 184]]',
  });

  // Şekil 10.2 metninde mutlak basınç dizisi yok. Yalnız denge zamanları niceldir.
  const kalanFark = (t, denge) => Math.max(0, 1 - t / denge) ** 2;
  VIZ.fk10_gecis = el => SEKIL.grafik(el, {
    ...boyut, baslik: 'Desaparición de la diferencia de presión entre el alvéolo y la sangre durante el tránsito capilar',
    x: eksen('Tiempo de tránsito capilar (s)', 0.75, [0, 0.1, 0.3, 0.4, 0.75]),
    y: eksen('Diferencia residual (rel.)', 1, [0, 0.5, 1]),
    param: [{ id: 't', ad: 'Tiempo transcurrido desde la entrada al capilar', min: 0, max: 0.75, adim: 0.01, deger: 0.1, birim: 's' }],
    bolgeler: () => [{ x1: 0.3, x2: 0.4 }],
    egriler: [{ f: x => kalanFark(x, 0.35), renk: 'clin' }, { f: x => kalanFark(x, 0.1), renk: 'basic', kesik: true }],
    dikey: p => [{ x: p.t }],
    noktalar: p => [0.35, 0.1].map((d, i) => ({ x: p.t, y: kalanFark(p.t, d), renk: i ? 'basic' : 'clin' })),
    ek: (S, p, X, Y) => S.t(X(0.16), Y(0.39), 'O₂', { c: 'b', renk: 'clin' }) + S.t(X(0.065), Y(0.13), 'CO₂', { a: 'end', c: 'b', renk: 'basic' }),
    okuma: p => (p.t < 0.1 ? 'La diferencia de presión parcial persiste para ambos gases.' : p.t < 0.3 ? 'Mientras el CO₂ se equilibra, el paso de O₂ continúa.' : p.t < 0.4 ? 'Está en el intervalo aproximado en que el O₂ alcanza el equilibrio.' : 'Ambos gases están equilibrados.') + ' [[K6 s. 183]]',
  });

  VIZ.fk10_test = el => SEKIL.sahne(el, {
    baslik: 'He que permanece en el alvéolo y CO que pasa al capilar en la prueba de una sola respiración', vb: [440, 270], vbDar: [360, 270], hareket: true,
    param: [{ id: 'sn', ad: 'Tiempo de apnea', min: 0, max: 10, adim: 1, deger: 5, birim: 's' }],
    ciz(S, t, p) {
      const m = S.w / 2;
      let s = `<g transform="translate(${m} 0)">`
        + yol(S, 'M-26 37V61C-26 75 -69 66 -88 100C-124 162 -66 203 -10 205C61 213 121 165 93 111C71 70 24 76 24 60V37', 'basic-soft', 'basic', 4)
        + yol(S, 'M-137 157C-111 214 -74 240 -5 240C78 247 123 201 139 157L124 150C96 204 55 225 -5 220C-69 219 -99 194 -122 149Z', 'crit-soft', 'crit', 2)
        + alyuvar(S, -75, 213, 25) + alyuvar(S, 77, 213, -27)
        + S.t(0, 108, 'Gas alveolar', orta) + S.t(0, 263, 'Sangre capilar', orta);
      for (let i = 0; i < 8; i++) {
        const x = -62 + 17 * i, y = 137 + 8 * Math.sin(i * 2 + t);
        s += S.daire(x, y, 4, { dolgu: 'basic', renk: 'basic' });
        const ilerleme = S.clamp(p.sn / 10 * 1.6 - i / 10, 0, 1);
        const yy = 162 + ilerleme * (68 - Math.abs(x) * 0.24) + 2 * Math.sin(t + i);
        s += yol(S, `M${x} ${yy - 5}l5 5 -5 5 -5 -5Z`, 'clin', 'clin', 1);
      }
      return s + '</g>' + S.daire(25, 19, 4, { dolgu: 'basic', renk: 'basic' })
        + S.t(35, 24, 'He') + yol(S, 'M94 14l5 5 -5 5 -5 -5Z', 'clin', 'clin') + S.t(106, 24, 'CO');
    },
    metin: p => (p.sn === 0 ? 'Al inspirar un volumen igual a la capacidad vital, llega al alvéolo una mezcla con aproximadamente un 0,3% de CO y un 10% de He.' : p.sn === 10 ? 'La apnea termina. Se descartan los primeros 0,75 L de la espiración y el CO se mide en la muestra siguiente.' : 'El CO pasa del alvéolo a la sangre. El paso del helio a la sangre es despreciable y su dilución da el volumen alveolar.') + ' [[K6 s. 185–186]]',
  });

  VIZ.fk10_ozmoz = el => SEKIL.sahne(el, {
    baslik: 'Ósmosis en un tubo en U con membrana semipermeable', vb: [440, 284], vbDar: [360, 284], hareket: true,
    secenek: { id: 'durum', ad: 'Solución derecha', liste: ['Hipertónica', 'Isotónica', 'Hipotónica'].map(ad => ({ d: ad, ad })) },
    ciz(S, t, p) {
      const yon = p.durum === 'Isotónica' ? 0 : p.durum === 'Hipertónica' ? 1 : -1;
      const fark = yon * 19 * Math.min(t / 6, 1), sol = 82 + fark, sag = 82 - fark;
      const alt = 'V163 Q-131 226 -65 226 H65 Q131 226 131 163';
      const ic = 'V158 Q81 176 62 176 H-62 Q-81 176 -81 158';
      let s = `<g transform="translate(${S.w / 2} 0)">`
        + yol(S, `M-131 ${sol} ${alt} V${sag} Q106 ${sag+4} 81 ${sag} ${ic} V${sol}Q-106 ${sol+4} -131 ${sol}Z`, 'basic-soft', 'basic', 1)
        + yol(S, 'M-131 44 ' + alt + ' V44 M81 44 ' + ic + ' V44', 'none', 'muted', 3);
      for (const taraf of [-1, 1]) {
        const adet = taraf < 0 || !yon ? 5 : yon > 0 ? 10 : 2;
        for (let i = 0; i < adet; i++) {
          const x = taraf * (94 + (i % 2) * 21) + 2 * Math.sin(i + t);
          const y = 114 + Math.floor(i / 2) * 12 + 4 * Math.cos(t + i);
          s += yol(S, `M${x - 4} ${y - 4}h8v8h-8Z`, 'clin', 'clin', 1);
        }
      }
      for (const y of [177, 199, 219]) s += yol(S, `M0 ${y}v7`, 'none', 'ink', 5);
      for (const dir of [-1, 1]) {
        const y = dir > 0 ? 191 : 212, iz = [ [-dir * 46, y], [dir * 46, y] ];
        s += S.ok(iz, { renk: 'basic', w: 1.5 }) + S.akis(iz, t, { n: 3 + dir * yon, hiz: 0.4, r: 3, renk: 'basic' });
      }
      return s + S.t(-106, 28, 'Brazo izq.', orta) + S.t(106, 28, 'Brazo dcho.', orta)
        + S.t(0, 260, 'Membrana selectiva', orta) + '</g>';
    },
    metin: p => (p.durum === 'Isotónica' ? 'El agua pasa en ambos sentidos a la misma velocidad. Los niveles de líquido de los brazos se mantienen iguales.' : 'Las partículas del soluto permanecen en su brazo. Con el paso neto de agua, el líquido del brazo ' + (p.durum === 'Hipertónica' ? 'derecho' : 'izquierdo') + ' asciende.') + ' [[K6 s. 186–187]]',
  });

  VIZ.fk10_henry = el => SEKIL.grafik(el, {
    ...boyut, baslik: 'Presión parcial y gas disuelto a temperatura constante',
    x: eksen('Presión parcial de N₂O (kPa)', 101, [0, 50.5, 101]),
    y: eksen('N₂O disuelto (mL)', 47, [0, 23.5, 47]),
    param: [{ id: 'p', ad: 'Presión parcial de N₂O', min: 0, max: 101, adim: 0.5, deger: 101, birim: 'kPa' }],
    egriler: [{ f: x => 47 * x / 101 }], noktalar: p => [{ x: p.p, y: 47 * p.p / 101 }],
    okuma: p => 'Para 100 mL de sangre a 37 °C y ' + sayi(p.p) + ' kPa, el volumen calculado de N₂O disuelto es de ' + sayi(47 * p.p / 101) + ' mL. [[K6 s. 188]] [[K6 s. 191]]',
  });

  VIZ.fk10_henry3b = el => {
    const fazlar = [
      { ad: 'Sangre', x: -0.31, hacim: 47, renk: 0xb63749 },
      { ad: 'Aceite', x: 0.31, hacim: 140, renk: 0xe7ae47 },
    ];
    const hacim = (faz, p) => faz.hacim * p / 101;
    const kaynak = ' [[K6 s. 188]] [[K6 s. 191–192]]';
    let yedekCiz;
    const yedekGuncelle = e => { if (e.target.dataset.k === 'p' && yedekCiz) yedekCiz(+e.target.value); };
    const temizle = SEKIL.uc(el, {
      baslik: 'N₂O sobre volúmenes iguales de sangre y aceite', gorus: { target: [0, 0.45, 0], dist: 2.05, theta: 0.08, phi: 1.35, fitAspect: 1.18 },
      param: [{ id: 'p', ad: 'Presión parcial de N₂O', min: 0, max: 101, adim: 0.5, deger: 101, birim: 'kPa' }],
      kur(K, G, A) {
        const { THREE, put, cylG, glass, std, MAT } = K;
        const kure = new THREE.SphereGeometry(0.0105, 8, 6), madde = std(0x225a94, 0.38);
        const matris = new THREE.Object3D(), suruler = [];
        for (const faz of fazlar) {
          const silindir = (r, h, y, malzeme, acik = false) => put(G, new THREE.Mesh(cylG(r, r, h, 48, acik), malzeme), faz.x, y, 0);
          silindir(0.205, 0.045, 0.023, MAT.dark);
          silindir(0.20, 0.72, 0.405, glass(0xdcf0fa, 0.15), true);
          silindir(0.205, 0.035, 0.78, MAT.metal);
          silindir(0.195, 0.36, 0.225, glass(faz.renk, 0.45));
          A.etiket(faz.ad, [faz.x, 0.89, 0]);
          for (const gaz of [true, false]) {
            const kapasite = gaz ? 100 : faz.hacim;
            const m = new THREE.InstancedMesh(kure, madde, kapasite);
            m.frustumCulled = false; m.userData.nopick = true; G.add(m);
            suruler.push({ m, kapasite, gaz, x: faz.x });
          }
        }
        return { upd(dt, t, p) {
          for (const { m, kapasite, gaz, x } of suruler) {
            m.count = Math.round(kapasite * p.p / 101);
            for (let i = 0; i < m.count; i++) {
              const a = i * 2.4 + t * (gaz ? 0.48 : 0.13);
              const r = 0.177 * Math.sqrt(((i * 37 + 13) % 101) / 101);
              const y = (gaz ? 0.43 : 0.065) + 0.31 * (0.5 + 0.5 * Math.sin(i * 1.71 + t * (gaz ? 0.85 : 0.29)));
              matris.position.set(x + r * Math.cos(a), y, r * Math.sin(a));
              matris.updateMatrix(); m.setMatrixAt(i, matris.matrix);
            }
            m.instanceMatrix.needsUpdate = true;
          }
        } };
      },
      metin: p => `A 37 °C y ${sayi(p.p)} kPa, 100 mL de sangre retienen unos ${sayi(hacim(fazlar[0], p.p))} mL de N₂O y 100 mL de aceite, unos ${sayi(hacim(fazlar[1], p.p))} mL. La presión parcial en equilibrio es la misma en ambos recipientes.` + kaynak,
      yedek(kutu) {
        const S = SEKIL.yardim(true);
        el.querySelector('.btn-row')?.setAttribute('hidden', '');
        yedekCiz = p => {
          let s = '';
          for (const [i, faz] of fazlar.entries()) {
            const x = 46 + i * 160, renk = i ? 'warn-soft' : 'crit-soft';
            s += S.kutu(x, 35, 104, 150, { r: 7 }) + S.kutu(x+2, 110, 100, 73, { r: 4, dolgu: renk })
              + S.t(x+52, 23, faz.ad, orta);
            for (const gaz of [true, false]) {
              const adet = Math.round((gaz ? 100 : faz.hacim) * p / 101 / 4);
              for (let k = 0; k < adet; k++) {
                s += S.daire(x + 8 + ((k * 37) % 89), (gaz ? 42 : 118) + (k * 19 % 58), 2.8, { renk: 'basic', dolgu: 'basic' });
              }
            }
          }
          kutu.innerHTML = '<svg class="sk-svg" role="img" aria-label="N₂O disuelto en sangre y grasa" viewBox="0 0 360 195">' + s + '</svg>';
        };
        el.addEventListener('input', yedekGuncelle);
        yedekCiz(+el.querySelector('[data-k="p"]').value);
      },
    });
    return () => { el.removeEventListener('input', yedekGuncelle); temizle(); };
  };

  VIZ.fk10_dagilim = el => SEKIL.grafik(el, {
    ...boyut, baslik: 'Concentraciones en el gas y en la sangre en equilibrio',
    x: eksen('Conc. en el gas (%)', 8, [0, 4, 8]), y: eksen('Conc. en sangre (%)', 4, [0, 2, 4]),
    param: [{ id: 'c', ad: 'Conc. en el gas', min: 0, max: 8, adim: 0.1, deger: 8, birim: '%' }],
    egriler: [{ f: x => 0.5 * x }], noktalar: p => [{ x: p.c, y: 0.5 * p.c }],
    okuma: p => 'Para un agente con coeficiente sangre/gas de 0,5, la concentración sanguínea en equilibrio es del ' + sayi(p.c) + ' × 0,5 = %' + sayi(p.c * 0.5) + '%. [[K6 s. 191]]',
  });

  VIZ.fk10_raoult = el => SEKIL.grafik(el, {
    ...boyut, baslik: 'Descenso de la presión de vapor según la ley de Raoult',
    x: eksen('Conc. de soluto (relativa)', 1, [0, 0.5, 1]), y: eksen('Caída de presión (relativa)', 1, [0, 0.5, 1]),
    param: [{ id: 'c', ad: 'Conc. relativa de partículas', min: 0, max: 1, adim: 0.01, deger: 0.5 }],
    egriler: [{ f: x => x }], noktalar: p => [{ x: p.c, y: p.c }],
    okuma: p => 'Con una concentración del ' + sayi(100 * p.c) + '% de la referencia, el descenso de la presión de vapor equivale al ' + sayi(100 * p.c) + '% del descenso de referencia. [[K6 s. 192–193]]',
  });

  VIZ.fk10_ozmometre = el => SEKIL.cizim(el, {
    baslik: 'Sección de medida de un osmómetro de punto de congelación', giris: 'Localice en la muestra las puntas de la sonda de temperatura y del agitador. [[K6 s. 193]]',
    gorunumler: [{ ad: 'Cámara de medida', resim: '../img/fizik/10-ozmometre.webp', en: 1024, boy: 683, noktalar: [
      n(523, 341, 'Cámara de muestra', 'Aquí la muestra alcanza el estado en que el líquido y el hielo están en equilibrio. [[K6 s. 193]]'),
      n(427, 454, 'Agitador', 'La muestra se agita continuamente mientras se enfría. [[K6 s. 193]]'),
      n(601, 450, 'Termistor', 'La sonda de temperatura sensible mide pequeños cambios en el punto de congelación. [[K6 s. 193]]'),
      n(742, 314, 'Cámara de frío', 'En este compartimento la muestra se enfría por debajo del punto de congelación esperado. [[K6 s. 193]]'),
    ] }],
  });
})();
