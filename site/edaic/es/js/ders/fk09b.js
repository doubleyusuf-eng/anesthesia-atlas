(function () {
  'use strict';
  const VIZ = window.VIZ;
  const sayi = (v, basamak = 2) => v.toLocaleString('es-ES', { maximumFractionDigits: basamak });
  const boyut = { vb: [640, 305], vbDar: [350, 295] };
  const eksen = (ad, min, max, adimlar) => ({ ad, min, max, adimlar });
  const oran = { min: 0.5, max: 2, adim: 0.01, deger: 1 };

  VIZ.fk09b_boyle = el => SEKIL.grafik(el, {
    ...boyut, baslik: 'Isotermas presión–volumen a dos temperaturas',
    x: eksen('V/V₁ (volumen)', 0.5, 2, [0.5, 1, 1.5, 2]),
    y: eksen('P/P₁ (presión)', 0, 4, [0, 1, 2, 3, 4]),
    param: [{ ...oran, id: 'v', ad: 'V/V₁' }],
    egriler: [{ f: v => 1 / v, ad: 'T₁', renk: 'basic' }, { f: v => 2 / v, ad: '2T₁', renk: 'clin', kesik: true }],
    noktalar: p => [{ x: p.v, y: 1 / p.v, renk: 'basic' }, { x: p.v, y: 2 / p.v, renk: 'clin' }],
    okuma: p => `El volumen seleccionado es ${sayi(p.v)} veces el volumen inicial. [[K6 s. 166–167]] En la curva continua la presión es ${sayi(1 / p.v)} veces la de referencia; en la curva discontinua, que muestra el doble de la temperatura absoluta, es ${sayi(2 / p.v)} veces la de referencia. [[K6 s. 167]] [[K6 s. 172]]`,
  });

  /* 3B: piston–silindir. Hacim kaydırıcısı pistonu taşır; sıcaklık seçimi moleküllerin hızını ve manometreyi değiştirir. */
  VIZ.fk09b_boyle3b = el => SEKIL.uc(el, {
    baslik: 'Ley de Boyle en un cilindro cerrado (3D)',
    gorus: { target: [0, 0.65, 0], dist: 2.9, theta: 0.42, phi: 1.18, groundR: 1.4 },
    param: [{ ...oran, id: 'v', ad: 'V/V₁ (volumen)' }],
    secenek: { id: 'T', ad: 'Temperatura absoluta', liste: [{ d: '1', ad: 'T₁' }, { d: '2', ad: '2 × T₁' }] },
    kur(K, G, A) {
      const { THREE, MAT, put, cylG, glass, std, canvasTex } = K;
      const R = 0.2, Y0 = 0.05, HB = 0.3, cx = -0.18;          // HB: V/V₁ = 1 iken gaz sütunu yüksekliği
      put(G, new THREE.Mesh(cylG(R + 0.035, R + 0.035, 0.04, 48), MAT.dark), cx, 0.02, 0);
      put(G, new THREE.Mesh(cylG(R, R, 0.72, 48, true), glass(0xE6F3F7, 0.16)), cx, 0.04 + 0.36, 0);
      const pis = put(G, new THREE.Mesh(cylG(R - 0.006, R - 0.006, 0.045, 48), MAT.metal), cx, 0.4, 0);
      const rod = put(G, new THREE.Mesh(cylG(0.016, 0.016, 0.62, 14), MAT.chrome), cx, 0.7, 0);
      const kadran = canvasTex(256, 256, (g) => {
        g.fillStyle = '#F3F5F5'; g.beginPath(); g.arc(128, 128, 126, 0, 7); g.fill();
        g.lineWidth = 12; g.strokeStyle = '#1C4ED0'; g.beginPath(); g.arc(128, 128, 118, 0, 7); g.stroke();
        g.strokeStyle = '#1c2226'; g.fillStyle = '#1c2226'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '600 24px sans-serif';
        for (let i = 0; i <= 8; i++) { const a = (135 + 270 * i / 8) * Math.PI / 180; g.lineWidth = i % 2 ? 3 : 5; g.beginPath(); g.moveTo(128 + Math.cos(a) * 100, 128 + Math.sin(a) * 100); g.lineTo(128 + Math.cos(a) * (i % 2 ? 88 : 80), 128 + Math.sin(a) * (i % 2 ? 88 : 80)); g.stroke(); if (i % 2 === 0) g.fillText(String(i / 2), 128 + Math.cos(a) * 60, 128 + Math.sin(a) * 60); }
        g.font = '600 20px sans-serif'; g.fillText('P / P1', 128, 200);
      });
      const gd = new THREE.Group(); gd.position.set(cx + 0.46, 0.5, 0); G.add(gd);
      put(gd, new THREE.Mesh(cylG(0.11, 0.11, 0.03, 40), MAT.dark), 0, 0, -0.016, Math.PI / 2);
      put(gd, new THREE.Mesh(new THREE.CircleGeometry(0.1, 40), new THREE.MeshStandardMaterial({ map: kadran, roughness: 0.4 })), 0, 0, 0.001);
      const ibre = new THREE.Group(); ibre.position.z = 0.006; gd.add(ibre);
      put(ibre, new THREE.Mesh(new THREE.BoxGeometry(0.007, 0.085, 0.006), std(0xC42638, 0.4)), 0, 0.036, 0);
      const yol = new THREE.CatmullRomCurve3([ [cx + R, 0.08, 0], [cx + 0.34, 0.08, 0], [cx + 0.46, 0.2, 0], [cx + 0.46, 0.39, 0]].map((a) => new THREE.Vector3(...a)));
      put(G, new THREE.Mesh(new THREE.TubeGeometry(yol, 30, 0.012, 10, false), MAT.chrome));
      // moleküller
      const N = 160, m = new THREE.InstancedMesh(new THREE.SphereGeometry(0.011, 10, 8), new THREE.MeshStandardMaterial({ color: K.lin(0x2F6BFF), roughness: 0.35 }), N);
      m.userData.nopick = true; m.frustumCulled = false; G.add(m);
      const P3 = new Float32Array(N * 3), V3 = new Float32Array(N * 3), D = new THREE.Object3D();
      for (let i = 0; i < N; i++) {
        const a = Math.random() * 6.283, r = (R - 0.03) * Math.sqrt(Math.random());
        P3.set([r * Math.cos(a), Y0 + Math.random() * HB, r * Math.sin(a)], i * 3);
        const th = Math.random() * 6.283, ph = Math.acos(Math.random() * 2 - 1);
        V3.set([Math.sin(ph) * Math.cos(th), Math.cos(ph), Math.sin(ph) * Math.sin(th)], i * 3);
      }
      const e1 = A.etiket('', [cx + 0.32, 1.03, 0]);
      return {
        upd(dt, t, p) {
          const h = HB * p.v, ust = Y0 + h, T = +p.T, Pr = T / p.v;
          pis.position.y = ust + 0.024; rod.position.y = ust + 0.34;
          ibre.rotation.z = (-(135 + 270 * Math.min(Pr / 4, 1)) - 90) * Math.PI / 180;
          const hiz = 0.5 * Math.sqrt(T);
          for (let i = 0; i < N; i++) {
            let x = P3[i * 3], y = P3[i * 3 + 1], z = P3[i * 3 + 2];
            x += V3[i * 3] * hiz * dt; y += V3[i * 3 + 1] * hiz * dt; z += V3[i * 3 + 2] * hiz * dt;
            const r = Math.hypot(x, z), Rm = R - 0.02;
            if (r > Rm) { const nx = x / r, nz = z / r, vn = V3[i * 3] * nx + V3[i * 3 + 2] * nz; if (vn > 0) { V3[i * 3] -= 2 * vn * nx; V3[i * 3 + 2] -= 2 * vn * nz; } x = nx * Rm; z = nz * Rm; }
            if (y < Y0) { y = Y0; V3[i * 3 + 1] = Math.abs(V3[i * 3 + 1]); }
            if (y > ust - 0.02) { y = ust - 0.02; V3[i * 3 + 1] = -Math.abs(V3[i * 3 + 1]); }
            P3[i * 3] = x; P3[i * 3 + 1] = y; P3[i * 3 + 2] = z;
            D.position.set(cx + x, y, z); D.updateMatrix(); m.setMatrixAt(i, D.matrix);
          }
          m.instanceMatrix.needsUpdate = true;
          e1.el.textContent = `V/V₁ ${sayi(p.v)} · P/P₁ ${sayi(Pr)} · P×V ${sayi(Pr * p.v)}`;
        },
      };
    },
    metin: p => `Cuando el mismo número de moléculas se confina en un volumen ${sayi(p.v)} veces el inicial, cambia la frecuencia de los choques contra la pared; a temperatura constante, P × V permanece constante (P/P₁ = ${sayi(+p.T / p.v)}). [[K6 s. 166–167]] Cuando la temperatura absoluta se duplica, las moléculas se aceleran y, al mismo volumen, la presión se duplica. [[K6 s. 172]]`,
  });

  VIZ.fk09b_tup = el => SEKIL.cizim(el, {
    baslik: 'Botella de oxígeno y manómetro',
    giris: 'Localice en la imagen las dos magnitudes que intervienen en el cálculo del tiempo. [[K6 s. 168–169]]',
    gorunumler: [{ ad: 'Frente', resim: '../img/fizik/09b-oksijen-tupu.webp', en: 1024, boy: 1536,
      noktalar: [
        { x: 455, y: 845, ad: 'Cuerpo', metin: 'En el ejemplo, el volumen interno de la botella de tipo E es de 4,5 L. [[K6 s. 168]]' },
        { x: 667, y: 197, ad: 'Manómetro', metin: 'El manómetro indica la presión de la botella, pero la lectura puede tener un margen de error notable. [[K6 s. 168–169]]' },
      ],
    }],
  });

  // Aynı tanecik kümesini iki sıcaklıkta göster. İzler son kısa yol parçasıdır.
  function gaz(t, T, rijit, k) {
    let g = '';
    const yansit = u => 1 - 2 * Math.abs((u % 2) - 1);
    for (let i = 0; i < 20; i++) {
      const a = i * 2.4, u = Math.cos(a), v = Math.sin(a);
      const b = 34 * Math.sin(i * 1.73), r = Math.sqrt(44 ** 2 - b ** 2);
      function konum(z) {
        const d = z * 68 * Math.sqrt(T) / k;
        if (rijit) return [34 * yansit(10000 + i * .37 + d * u / 68),
          16 + 52 * yansit(10000 + i * .71 + d * v / 104)];
        const q = r * yansit(10000 + i * .39 + d / (2 * r));
        return [q * u - b * v, (q * v + b * u) * 1.13];
      }
      const [x,y] = konum(t), [x0,y0] = konum(t - .11);
      g += `<path d="M${x0} ${y0}L${x} ${y}" stroke="currentColor" stroke-width="2.5" opacity=".36"/>
        <circle cx="${x}" cy="${y}" r="3.1" fill="currentColor"/>`;
    }
    return g;
  }

  function kap(S, x, t, T, rijit, ilk) {
    const renk = ilk ? 'basic' : 'clin', c = S.renk(renk);
    const id = 'fk09b-' + (rijit ? 'tup-' : 'balon-') + renk;
    const k = rijit ? 1 : Math.cbrt(T);
    let g = `<g transform="translate(${x} 123)" color="${c}">
      <defs><linearGradient id="${id}">
        <stop stop-color="currentColor" stop-opacity=".42"/>
        <stop offset=".24" stop-color="currentColor" stop-opacity=".04"/>
        <stop offset=".62" stop-color="currentColor" stop-opacity=".12"/>
        <stop offset="1" stop-color="currentColor" stop-opacity=".5"/>
      </linearGradient></defs>
      <ellipse cy="85" rx="${38*k}" ry="4" fill="var(--muted)" opacity=".13"/>`;
    if (rijit) {
      g += `<path d="M-13 -53 V-60 H13 V-53 Q42 -50 42 -28 V67 Q42 79 30 79 H-30 Q-42 79 -42 67 V-28 Q-42 -50 -13 -53Z"
          fill="url(#${id})" stroke="currentColor" stroke-width="3"/>
        <path d="M-41 70 Q0 77 41 70 M-18 -56H18 M0 -56V-74H14" stroke="var(--muted)" stroke-width="6" fill="none"/>
        <path d="M-35 59V-27Q-35 -42 -19 -44" stroke="var(--paper)" stroke-width="3" fill="none"/>
        <g transform="translate(15 -85)">
        <circle r="25" fill="var(--paper)" stroke="var(--muted)" stroke-width="3"/>`;
      for (let i = 0; i <= 8; i++) {
        g += `<path transform="rotate(${i*30-120})" d="M0 -21V${i%4 ? -18 : -15}" stroke="var(--ink)" stroke-width="2"/>`;
      }
      g += `<path transform="rotate(${120*(T-1)})" d="M-2 4L0 -18L2 4Z" fill="currentColor"/>
        <circle r="3" fill="currentColor"/></g>` + gaz(t,T,true,k);
    } else {
      g += `<g transform="scale(${k})">
        <path d="M0 59 C-18 55 -51 31 -51 -4 C-51 -76 51 -76 51 -4 C51 31 18 55 0 59Z M0 59L-6 65H6Z"
          fill="url(#${id})" stroke="currentColor" stroke-width="2.4"/>
        <path d="M-41 -12 Q-38 -36 -17 -44" fill="none" stroke="var(--paper)" stroke-linecap="round" stroke-width="5"/>
        <path d="M-4 59H4" stroke="currentColor" stroke-width="4"/>${gaz(t,T,false,k)}</g>`;
    }
    const label = {a:'middle', c:'b', renk};
    return g + S.t(0,109, ilk ? 'T₁' : sayi(T) + ' × T₁', label)
      + S.t(0,131, (rijit ? 'P/P₁' : 'V/V₁') + ' = ' + sayi(T), label) + '</g>';
  }

  function sicaklikSahnesi(el, rijit) {
    const ad = rijit ? 'P/P₁' : 'V/V₁';
    return SEKIL.sahne(el, {
      baslik: rijit ? 'Presión a igual volumen en botellas' : 'Volumen de dos globos a igual presión',
      vb: [640, 272], vbDar: [350, 510], hareket: true,
      param: [{ ...oran, id: 't', ad: 'Temperatura absoluta T/T₁', deger: 1.5 }],
      ciz(S, t, p) {
        const x = S.dar ? 50 : 360, y = S.dar ? 458 : 217;
        const X = v => x + (S.dar ? 136 : 129) * v, Y = v => y - 83 * v;
        let g = kap(S, S.dar ? 87 : 76, t, 1, rijit, true)
          + kap(S, S.dar ? 263 : 231, t, p.t, rijit, false);
        for (const v of [1,2]) {
          g += S.cizgi([ [X(v), y], [X(v), Y(2)] ], {renk:'line', w:1})
            + S.cizgi([ [x, Y(v)], [X(2), Y(v)] ], {renk:'line', w:1})
            + S.t(X(v), y+21, String(v), {a:'middle'})
            + S.t(x-12, Y(v)+5, String(v), {a:'end'});
        }
        return g + S.cizgi([ [x,Y(2)], [x,y], [X(2),y] ], {renk:'muted'})
          + S.t(x-9,y+18,'0',{a:'end'})
          + S.t(x,Y(2)-11,ad,{c:'b'})
          + S.t(X(1),y+43,'Temperatura absoluta T/T₁',{a:'middle'})
          + S.cizgi([ [x,y], [X(.5),Y(.5)] ], {renk:'muted', kesik:true})
          + S.cizgi([ [X(.5),Y(.5)], [X(2),Y(2)] ], {renk:'ink', w:2.5})
          + S.cizgi([ [X(p.t),y], [X(p.t),Y(p.t)], [x,Y(p.t)] ], {renk:'clin', w:1.6, kesik:true})
          + S.daire(X(1),Y(1),8,{renk:'basic',dolgu:'paper',w:3})
          + S.daire(X(p.t),Y(p.t),6,{renk:'paper',dolgu:'clin'});
      },
      metin: p => rijit
        ? `Las dos botellas tienen el mismo volumen. En la de la derecha, la temperatura absoluta es ${sayi(p.t)} veces la de la izquierda y la presión, ${sayi(p.t)} veces la de la izquierda. [[K6 s. 171–173]]`
        : `A igual cantidad de gas y presión, la temperatura absoluta del globo derecho es ${sayi(p.t)} veces la del izquierdo y su volumen es ${sayi(p.t)} veces el del izquierdo. [[K6 s. 170–171]]`,
    });
  }
  VIZ.fk09b_charles = el => sicaklikSahnesi(el, false);
  VIZ.fk09b_basinc = el => sicaklikSahnesi(el, true);

  VIZ.fk09b_termometre = el => SEKIL.cizim(el, {
    baslik: 'Termómetro de gas de Bourdon',
    giris: 'Localice el tubo que contiene el gas, la conexión y la esfera en la que se lee la temperatura. [[K6 s. 171–172]]',
    gorunumler: [{ ad: 'Frente', resim: '../img/fizik/09b-bourdon.webp', en: 1024, boy: 342,
      noktalar: [
        { x: 190, y: 297, ad: 'Tubo con gas', metin: 'La expansión del gas del tubo con el cambio de temperatura es la base de la medición. [[K6 s. 171–172]]' },
        { x: 545, y: 297, ad: 'Conexión a la esfera', metin: 'El tubo que contiene el gas está conectado a la esfera. [[K6 s. 171–172]]' },
        { x: 820, y: 145, ad: 'Esfera', metin: 'La temperatura se lee en la esfera. [[K6 s. 171–172]]' },
      ],
    }],
  });

  const basincOrani = derinlik => 1 + derinlik / 10;
  const kabarcikHacmi = (derinlik, sicaklik) => 20 * basincOrani(40) / basincOrani(derinlik) * (273 + sicaklik) / 283;
  VIZ.fk09b_kabarcik = el => SEKIL.grafik(el, {
    ...boyut, baslik: 'Volumen de la burbuja según la profundidad y la temperatura',
    x: eksen('Profundidad (m)', 0, 40, [0, 10, 20, 40]),
    y: eksen('Volumen (mL)', 0, 104, [0, 20, 100]),
    param: [
      { id: 'd', ad: 'Profundidad', min: 0, max: 40, adim: 1, deger: 40, birim: 'm' },
      { id: 't', ad: 'T del agua', min: 10, max: 20, adim: 1, deger: 10, birim: '°C' },
    ],
    egriler: [{ f: (d, p) => kabarcikHacmi(d, p.t) }],
    noktalar: p => [{ x: p.d, y: kabarcikHacmi(p.d, p.t) }],
    okuma: p => `A ${p.d} m, la presión absoluta es ${sayi(basincOrani(p.d))} veces la presión de la superficie. [[K6 s. 174]] A la temperatura seleccionada (${273 + p.t} K), el volumen de la burbuja es de aproximadamente <b>${sayi(kabarcikHacmi(p.d, p.t), 1)} mL</b>. [[K6 s. 173–174]]`,
  });

  VIZ.fk09b_yasalar = el => SEKIL.grafik(el, {
    ...boyut, baslik: 'Cantidad de gas y temperatura en la ecuación universal',
    x: eksen('V/V₁ (volumen)', 0.5, 2, [0.5, 1, 1.5, 2]),
    y: eksen('P/P₁ (presión)', 0, 8, [0, 2, 4, 6, 8]),
    param: [
      { ...oran, id: 'n', ad: 'Cantidad de gas n/n₁', deger: 2 },
      { ...oran, id: 't', ad: 'Temperatura absoluta T/T₁' },
    ],
    egriler: [
      { f: v => 1 / v, renk: 'muted', kesik: true },
      { f: (v, p) => p.n * p.t / v, renk: 'basic' },
    ],
    noktalar: p => [{ x: 1, y: p.n * p.t, renk: 'basic' }],
    okuma: p => `Con el volumen inicial (V/V₁ = 1), la razón de presiones es el producto de las razones de cantidades de gas y de temperaturas absolutas: ${sayi(p.n)} × ${sayi(p.t)} = <b>${sayi(p.n * p.t, 4)}</b>. [[K6 s. 175]]`,
  });

  const oksijenHacmi = kutle => (kutle / 32) * 8.31 * 273 / 101300 * 1000;
  VIZ.fk09b_mol = el => SEKIL.grafik(el, {
    ...boyut, baslik: 'Masa y volumen de oxígeno en condiciones estándar (STP)',
    x: eksen('Masa de oxígeno (g)', 0, 32, [0, 16, 32]),
    y: eksen('', 0, 22.4, [0, 11.2, 22.4]),
    // Dar ekranda birim, 11,2 etiketinin üstündeki aralığa yerleşir.
    ek: (S, p, X, Y) => S.t(15, Y(S.dar ? 16.8 : 11.2), 'Volumen (L)', { a: 'middle', c: 'k', r: -90 }),
    param: [{ id: 'm', ad: 'Masa de oxígeno', min: 0, max: 32, adim: 1, deger: 32, birim: 'g' }],
    egriler: [{ f: oksijenHacmi }], noktalar: p => [{ x: p.m, y: oksijenHacmi(p.m) }],
    okuma: p => `${p.m} g de O₂ ÷ (32 g/mol) = ${sayi(p.m / 32, 5)} mol. [[K6 s. 176]] A 273 K y 101,3 kPa, esta cantidad ocupa aproximadamente <b>${sayi(oksijenHacmi(p.m), 1)} L</b>. [[K6 s. 176–177]]`,
  });
})();
