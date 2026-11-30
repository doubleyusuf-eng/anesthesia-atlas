(function () {
  'use strict';
  const VIZ = window.VIZ;
  const sayi = (v, basamak = 2) => v.toLocaleString('tr-TR', { maximumFractionDigits: basamak });
  const boyut = { vb: [640, 305], vbDar: [350, 295] };
  const eksen = (ad, min, max, adimlar) => ({ ad, min, max, adimlar });
  const oran = { min: 0.5, max: 2, adim: 0.01, deger: 1 };

  VIZ.fk09b_boyle = el => SEKIL.grafik(el, {
    ...boyut, baslik: 'İki sıcaklıkta basınç–hacim izotermleri',
    x: eksen('Hacim oranı V/V₁', 0.5, 2, [0.5, 1, 1.5, 2]),
    y: eksen('Basınç oranı P/P₁', 0, 4, [0, 1, 2, 3, 4]),
    param: [{ ...oran, id: 'v', ad: 'Hacim oranı' }],
    egriler: [{ f: v => 1 / v, renk: 'basic' }, { f: v => 2 / v, renk: 'clin', kesik: true }],
    noktalar: p => [{ x: p.v, y: 1 / p.v, renk: 'basic' }, { x: p.v, y: 2 / p.v, renk: 'clin' }],
    okuma: p => `Seçilen hacim ilk hacmin ${sayi(p.v)} katı. [[K6 s. 166–167]] Sürekli eğride basınç referansın ${sayi(1 / p.v)} katı, iki kat mutlak sıcaklığı gösteren kesikli eğride ${sayi(2 / p.v)} katıdır. [[K6 s. 167]] [[K6 s. 172]]`,
  });

  /* 3B: piston–silindir. Hacim kaydırıcısı pistonu taşır; sıcaklık seçimi moleküllerin hızını ve manometreyi değiştirir. */
  VIZ.fk09b_boyle3b = el => SEKIL.uc(el, {
    baslik: 'Kapalı silindirde Boyle yasası (3B)',
    gorus: { target: [0, 0.42, 0], dist: 2.1, theta: 0.42, phi: 1.18, groundR: 1.4 },
    param: [{ ...oran, id: 'v', ad: 'Hacim oranı V/V₁' }],
    secenek: { id: 'T', ad: 'Mutlak sıcaklık', liste: [{ d: '1', ad: 'T₁' }, { d: '2', ad: '2 × T₁' }] },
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
      const yol = new THREE.CatmullRomCurve3([[cx + R, 0.08, 0], [cx + 0.34, 0.08, 0], [cx + 0.46, 0.2, 0], [cx + 0.46, 0.39, 0]].map((a) => new THREE.Vector3(...a)));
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
      const e1 = A.etiket('', [cx + 0.2, 0.98, 0]);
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
    metin: p => `Aynı molekül sayısı ${sayi(p.v)} kat hacme sığdırıldığında duvara çarpma sıklığı değişir; sıcaklık sabitken P × V sabit kalır (P/P₁ = ${sayi(+p.T / p.v)}). [[K6 s. 166–167]] Mutlak sıcaklık iki katına çıkınca moleküller hızlanır ve aynı hacimde basınç iki katına çıkar. [[K6 s. 172]]`,
  });

  VIZ.fk09b_tup = el => SEKIL.cizim(el, {
    baslik: 'Oksijen tüpü ve basınç göstergesi',
    giris: 'Süre hesabına giren iki büyüklüğü resim üzerinde bulun. [[K6 s. 168–169]]',
    gorunumler: [{ ad: 'Önden', resim: 'img/fizik/09b-oksijen-tupu.webp', en: 1024, boy: 1536,
      noktalar: [
        { x: 455, y: 845, ad: 'Tüp gövdesi', metin: 'Örnekte E tipi tüpün iç hacmi 4,5 L’dir. [[K6 s. 168]]' },
        { x: 667, y: 197, ad: 'Basınç göstergesi', metin: 'Gösterge tüp basıncını bildirir, ancak okuma belirgin bir hata payı taşıyabilir. [[K6 s. 168–169]]' },
      ],
    }],
  });

  function sicaklikGrafigi(el, basinc) {
    const nicelik = basinc ? 'basınç' : 'hacim';
    const kaynak = basinc ? '[[K6 s. 172–173]]' : '[[K6 s. 170–171]]';
    return SEKIL.grafik(el, {
      ...boyut, baslik: 'Mutlak sıcaklık ve ' + nicelik,
      x: eksen('Mutlak sıcaklık oranı T/T₁', 0, 2, [0, 0.5, 1, 1.5, 2]),
      y: eksen(basinc ? 'Basınç oranı P/P₁' : 'Hacim oranı V/V₁', 0, 2, [0, 0.5, 1, 1.5, 2]),
      param: [{ ...oran, id: 't', ad: 'Mutlak sıcaklık oranı' }],
      egriler: [
        { f: t => t < oran.min ? t : NaN, kesik: true, renk: 'muted' },
        { f: t => t >= oran.min ? t : NaN },
      ],
      noktalar: p => [{ x: p.t, y: p.t }],
      okuma: p => `Mutlak sıcaklık başlangıcın ${sayi(p.t)} katına geldiğinde ${nicelik} de başlangıcın ${sayi(p.t)} katı olur. ${kaynak} Kesikli parça doğrunun mutlak sıfıra doğru matematiksel uzantısını gösterir. ${kaynak}`,
    });
  }
  VIZ.fk09b_charles = el => sicaklikGrafigi(el, false);
  VIZ.fk09b_basinc = el => sicaklikGrafigi(el, true);

  VIZ.fk09b_termometre = el => SEKIL.cizim(el, {
    baslik: 'Gazlı Bourdon termometresi',
    giris: 'Gazın bulunduğu tüpü, bağlantıyı ve sıcaklığın okunduğu kadranı bulun. [[K6 s. 171–172]]',
    gorunumler: [{ ad: 'Önden', resim: 'img/fizik/09b-bourdon.webp', en: 1024, boy: 342,
      noktalar: [
        { x: 190, y: 297, ad: 'Gaz içeren tüp', metin: 'Sıcaklık değişimiyle tüpteki gazın genleşmesi ölçümün temelidir. [[K6 s. 171–172]]' },
        { x: 545, y: 297, ad: 'Kadran bağlantısı', metin: 'Gazı içeren tüp kadrana bağlıdır. [[K6 s. 171–172]]' },
        { x: 820, y: 145, ad: 'Kadran', metin: 'Sıcaklık kadrandan izlenir. [[K6 s. 171–172]]' },
      ],
    }],
  });

  const basincOrani = derinlik => 1 + derinlik / 10;
  const kabarcikHacmi = (derinlik, sicaklik) => 20 * basincOrani(40) / basincOrani(derinlik) * (273 + sicaklik) / 283;
  VIZ.fk09b_kabarcik = el => SEKIL.grafik(el, {
    ...boyut, baslik: 'Derinlik ve sıcaklık ile kabarcık hacmi',
    x: eksen('Derinlik (m)', 0, 40, [0, 10, 20, 40]),
    y: eksen('Hacim (mL)', 0, 104, [0, 20, 100]),
    param: [
      { id: 'd', ad: 'Derinlik', min: 0, max: 40, adim: 1, deger: 40, birim: 'm' },
      { id: 't', ad: 'Su sıcaklığı', min: 10, max: 20, adim: 1, deger: 10, birim: '°C' },
    ],
    egriler: [{ f: (d, p) => kabarcikHacmi(d, p.t) }],
    noktalar: p => [{ x: p.d, y: kabarcikHacmi(p.d, p.t) }],
    okuma: p => `${p.d} m’de mutlak basınç yüzey basıncının ${sayi(basincOrani(p.d))} katıdır. [[K6 s. 174]] Seçilen sıcaklıkta (${273 + p.t} K) kabarcık hacmi yaklaşık <b>${sayi(kabarcikHacmi(p.d, p.t), 1)} mL</b> olur. [[K6 s. 173–174]]`,
  });

  const yasalar = [
    ['Boyle', 'PV = sabit', 'T ve n sabit', 'Sıcaklık sabitken basınç ile hacmin çarpımı korunur. [[K6 s. 167]]'],
    ['Charles', 'V/T = sabit', 'P ve n sabit', 'Sıcaklığı değiştirirken basıncı korursanız hacim mutlak sıcaklıkla orantılı artar. [[K6 s. 170–171]]'],
    ['Gay-Lussac', 'P/T = sabit', 'V ve n sabit', 'Hacmi koruduğunuzda mutlak sıcaklıktaki artış basınçta aynı oranda artış doğurur. [[K6 s. 172]]'],
    ['Birleşik', 'PV/T = sabit', 'n sabit', 'Basınç, hacim ve sıcaklık birlikte değişse de gaz miktarı korununca bu oran aynıdır. [[K6 s. 173]]'],
    ['Avogadro', 'V/n = sabit', 'P ve T sabit', 'Aynı sıcaklık ve basınçta hacim gazın mol sayısıyla doğru orantılıdır. [[K6 s. 175]]'],
    ['Evrensel', 'PV = nRT', 'Gaz miktarı denklemde', 'Birleşik denklemin PV/T oranı gaz miktarıyla orantılıdır ve nR’ye eşittir. [[K6 s. 173–175]]'],
  ];
  VIZ.fk09b_yasalar = el => SEKIL.adim(el, {
    baslik: 'Sabit kalan büyüklükten gaz denklemine', vb: [640, 152], vbDar: [350, 152], oto: false,
    adimlar: yasalar.map(([ad, denklem, kosul, metin]) => ({
      ad, metin, ciz: S => S.kutu(12, 12, S.w - 24, 55, { yazi: kosul, dolgu: 'basic-soft', renk: 'basic' })
        + S.ok([ [S.w / 2, 69], [S.w / 2, 87] ], { renk: 'muted' })
        + S.kutu(12, 89, S.w - 24, 51, { yazi: denklem, dolgu: 'accent-soft', renk: 'accent' }),
    })),
  });

  const oksijenHacmi = kutle => (kutle / 32) * 8.31 * 273 / 101300 * 1000;
  VIZ.fk09b_mol = el => SEKIL.grafik(el, {
    ...boyut, baslik: 'STP’de oksijen kütlesi ve hacmi',
    x: eksen('Oksijen kütlesi (g)', 0, 32, [0, 16, 32]),
    y: eksen('Hacim (L)', 0, 22.4, [0, 11.2, 22.4]),
    param: [{ id: 'm', ad: 'Oksijen kütlesi', min: 0, max: 32, adim: 1, deger: 32, birim: 'g' }],
    egriler: [{ f: oksijenHacmi }], noktalar: p => [{ x: p.m, y: oksijenHacmi(p.m) }],
    okuma: p => `${p.m} g O₂ ÷ (32 g/mol) = ${sayi(p.m / 32, 5)} mol. [[K6 s. 176]] 273 K ve 101,3 kPa’da bu miktar yaklaşık <b>${sayi(oksijenHacmi(p.m), 1)} L</b> yer kaplar. [[K6 s. 176–177]]`,
  });
})();
