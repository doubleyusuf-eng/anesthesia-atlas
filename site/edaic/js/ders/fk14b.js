(function () {
  'use strict';
  const VIZ = window.VIZ;
  const ortada = { a: 'middle', c: 'b' };
  const boyut = { vb: [600, 220], vbDar: [360, 220] };
  const grafikBoyutu = { vb: [640, 270], vbDar: [360, 270] };
  const secim = (ad, adlar) => ({ id: 'tur', ad, liste: adlar.map(ad => ({ d: ad, ad })) });
  const nokta = (x, y, ad, metin) => ({ x, y, ad, metin });
  const eksen = (ad, min, max, adimlar = []) => ({ ad, min, max, adimlar });
  const yol = (S, d, renk, dolgu = 'none', w = 2) =>
    '<path d="' + d + '" fill="' + S.renk(dolgu) + '" stroke="' + S.renk(renk) + '" stroke-width="' + w + '" stroke-linejoin="round" stroke-linecap="round"/>';
  function akciger(S, x, y, olcek) {
    const lob = 'M4 15 Q13 -7 23 -4 C36 -1 48 37 47 58 Q45 68 30 63 L10 58 Q4 56 5 45 Z';
    const dal = 'M0 3 L0 17 L18 34 M16 32 L29 25 M18 34 L31 46 M23 39 L21 50';
    const yarim = yol(S, lob, 'clin', 'clin-soft') + yol(S, dal, 'clin');
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + olcek + ')">' + yarim +
      '<g transform="scale(-1 1)">' + yarim + '</g></g>';
  }
  function gazYolu(S, pts, t, renk, ters = false) {
    return S.cizgi(pts, { renk, w: 10 }) + S.cizgi(pts, { renk: 'paper', w: 7 })
      + S.akis(pts, t, { renk, ters, r: 2.8, n: 4 });
  }

  VIZ.fk14b_uretec = el => SEKIL.sahne(el, {
    vb: [640, 235], vbDar: [360, 235], hareket: true, sure: 4,
    baslik: 'Aynı devre değişikliğinde akciğer dolumu',
    secenek: secim('Devre', ['Kaçak', 'Düşük kompliyans']),
    ciz(S, t, p) {
      const kacak = p.tur === 'Kaçak';
      return ['Basınç üreteci', 'Akım üreteci'].map((ad, i) => {
        const x = S.w * (i + 0.5) / 2;
        const tam = kacak === (i === 0);
        const u = Math.min(1, (t + 0.8) / 3);
        const dolum = 0.68 + (tam ? 0.47 : 0.16) * u;
        const ana = [ [x - 51, 76], [x, 76], [x, 106] ];
        const cx = x - 64;
        const mekanizma = i === 0
          ? yol(S, 'M-10 5 A11 11 0 0 1 10 5 M0 4 L6 -4', 'basic')
          : '<g transform="rotate(' + (t * 150) + ')">' +
            [0, 120, 240].map(a => '<g transform="rotate(' + a + ')">' +
              yol(S, 'M0 0 Q-9 -4 -6 -10 Q3 -9 0 0Z', 'basic', 'basic-soft') + '</g>').join('') + '</g>';
        let svg = S.t(x, 26, ad, ortada) + S.daire(cx, 76, 15, { renk: 'basic', dolgu: 'paper' })
          + '<g transform="translate(' + cx + ' 76)">' + mekanizma + '</g>'
          + gazYolu(S, ana, t, 'basic')
          + akciger(S, x, 104, dolum)
          + S.t(x, 208, tam ? 'Hacim korunur' : 'Hacim azalır', ortada);
        if (kacak) svg += gazYolu(S, [ [x - 28, 76], [x - 28, 57], [x - 15, 45] ], t, 'accent');
        return svg;
      }).join('');
    },
    metin: p => p.tur === 'Kaçak'
      ? 'Yukarı ayrılan akım kaçan gazdır. Basınç üreteci kaçağı karşılayabilir. Sabit akımın bir bölümü kaçtığında akciğere daha az gaz ulaşır. [[K6 s. 253]]'
      : 'Kompliyans azalınca aynı basınçla akciğer daha az dolar. Sabit akım üreteci aynı sürede aynı hacmi verebilir. [[K6 s. 253]]',
  });
  VIZ.fk14b_koruk = el => SEKIL.cizim(el, {
    baslik: 'Şişe içindeki körük ve iki gaz yolu', giris: 'Körüğün içindeki taze gaz ile dışındaki sürücü gazın bağlantılarını bulun. [[K6 s. 254]]',
    gorunumler: [{ ad: 'Yandan', resim: 'img/fizik/14b-koruk.webp', en: 1024, boy: 1024, noktalar: [
      nokta(505, 504, 'Körük', 'Körüğün içinde taze gaz çıkışından gelen anestezi gazı bulunur. [[K6 s. 254]]'),
      nokta(498, 200, 'Dış hazne', 'Şişedeki basınç hızla yükseldiğinde körük sıkışır. [[K6 s. 254]]'),
      nokta(875, 249, 'Sürücü gaz bağlantısı', 'Bağımsız yüksek basınç kaynağı körüğün dışındaki hazneyi besler. [[K6 s. 254]]'),
      nokta(313, 976, 'Solunum devresi bağlantısı', 'Körük sıkışınca gaz hastaya gider, hazne basıncı bırakılınca akciğerin elastik geri çekilmesi ve taze gaz körüğü yeniden doldurur. [[K6 s. 254]]'),
    ] }],
  });

  VIZ.fk14b_faz = el => SEKIL.sahne(el, {
    vb: [600, 245], vbDar: [360, 245], hareket: true, sure: 4, dongu: false,
    baslik: 'İki gaz bölmesi arasında hareket eden körük',
    secenek: secim('Solunum fazı', ['İnspirasyon', 'Ekspirasyon']),
    ciz(S, t, p) {
      const giris = p.tur === 'İnspirasyon';
      const u = Math.min(1, t / 4), basma = giris ? u : 1 - u;
      const x = S.w * 0.34, hasta = S.w * 0.8, taban = 160, ust = 62 + 53 * basma;
      const d = 'M' + (x - 65) + ' 160 v-96 q0 -30 30 -30 h70 q30 0 30 30 v96 z';
      let svg = yol(S, d, 'basic', 'basic-soft', 3);
      const kat = (taban - ust) / 7;
      for (let i = 0; i < 7; i++) {
        const y = ust + i * kat;
        svg += yol(S, 'M' + (x - 36) + ' ' + y + ' q-17 ' + kat * 0.55 + ' 0 ' + kat +
          ' h72 q17 ' + (-kat * 0.45) + ' 0 ' + (-kat) + ' z', 'clin', 'clin-soft');
      }
      const surucu = [ [12, 85], [x - 56, 85] ];
      const hastaYolu = [ [x, 163], [x, 184], [x + 78, 184], [x + 78, 71], [hasta, 71], [hasta, 94] ];
      const boru = (pts, renk, ters) => t < 4 ? gazYolu(S, pts, t, renk, ters)
        : S.cizgi(pts, { renk, w: 9 }) + S.cizgi(pts, { renk: 'paper', w: 6 });
      svg += S.kutu(x - 66, 158, 132, 8, { dolgu: 'muted', renk: 'muted', r: 3 })
        + boru(surucu, 'basic', !giris) + boru(hastaYolu, 'clin', !giris)
        + akciger(S, hasta, 94, 0.68 + 0.42 * basma)
        + S.t(x, 216, 'Körük', ortada) + S.t(hasta, 216, 'Akciğer', ortada)
        + S.t(x, 20, giris ? 'Sürücü gaz girer' : 'Hazne boşalır', ortada);
      if (!giris) svg += boru([ [x + 78, 209], [x + 78, 184], [x + 39, 184] ], 'accent', false);
      return svg;
    },
    metin: p => p.tur === 'İnspirasyon'
      ? 'Mavi yol sürücü gazı dış hazneye taşır. Sıkışan körükteki anestezi gazı ayrı bir yoldan akciğere gider. [[K6 s. 254]]'
      : 'Hazne atmosfere açılır. Akciğerden dönen gaz ve devreye katılan taze gaz körüğü yeniden doldurur. [[K6 s. 254]]',
  });
  VIZ.fk14b_akim = el => SEKIL.sahne(el, {
    ...boyut, baslik: 'İnspiratuvar akımın zamanla değişimi',
    secenek: secim('Akım biçimi', ['Sabit', 'Yavaşlayan', 'Sinüzoidal']),
    param: [{ id: 'konum', ad: 'İnspirasyon boyunca imleç', min: 0, max: 100, adim: 1, deger: 50, birim: '%' }],
    ciz: (S, t, p) => {
      const sol = 38, sag = S.w - 26, taban = 168;
      const konum = u => {
        let akim = 1;
        if (p.tur === 'Yavaşlayan') akim = 1 - u;
        if (p.tur === 'Sinüzoidal') akim = Math.sin(Math.PI * u);
        return [sol + (sag - sol) * u, taban - 108 * akim];
      };
      const yol = Array.from({ length: 81 }, (_, i) => konum(i / 80));
      yol.unshift([sol, taban]);
      yol.push([sag, taban]);
      const [x, y] = konum(p.konum / 100);
      return S.t(sol, 22, 'İnspiratuvar akım', { c: 'b' })
        + S.ok([ [sol, taban], [sol, 36]], { renk: 'muted' })
        + S.ok([ [sol, taban], [sag + 13, taban]], { renk: 'muted' })
        + S.cizgi(yol, { renk: 'accent', w: 4 })
        + S.cizgi([ [x, taban], [x, y]], { renk: 'basic', kesik: true })
        + S.daire(x, y, 5, { dolgu: 'basic', renk: 'paper' })
        + S.t(sol, 198, 'Başlangıç') + S.t(sag, 198, 'İnspirasyon sonu', { a: 'end' });
    },
    metin: p => ({
      Sabit: 'Kare dalgada hedef tidal hacme veya basınca ulaşılıncaya kadar akım aynı kalır. [[K6 s. 254]]',
      Yavaşlayan: 'İnspirasyon ilerledikçe akım azalır. [[K6 s. 254]]',
      Sinüzoidal: 'Akımın yükselip alçalması spontan solunumdaki örüntüye benzer. [[K6 s. 254]]',
    })[p.tur],
  });

  // Lab 8: aynı inspiratuvar hacim ve akım anında mekanik yükleri karşılaştır.
  // Geometri için göreli ölçek kullanılır. Ekranda klinik basınç tahmini verilmez.
  VIZ.fk14b_hareket3b = el => {
    let yedekAlan;
    const yuk = p => ({
      taban: 0.18,
      elastik: 0.26 * p.hacim / 6 / p.kompliyans,
      direnc: p.tur === 'Akım sürüyor' ? 0.13 * p.direnc : 0,
    });
    function yedekCiz(p) {
      if (!yedekAlan) return;
      const S = SEKIL.yardim(true), h = yuk(p);
      let y = 168, svg = akciger(S, 84, 74, Math.cbrt(p.hacim / 6));
      for (const [deger, renk, ad] of [ [h.taban, 'muted', 'PEEP'], [h.elastik, 'ok', 'V/C'], [h.direnc, 'warn', 'R·F'] ]) {
        if (!deger) continue;
        const boy = deger * 99;
        y -= boy;
        svg += S.kutu(216, y, 50, boy, { dolgu: renk, r: 0 }) + S.t(278, y + boy / 2 + 5, ad);
      }
      yedekAlan.innerHTML = '<svg role="img" aria-label="Test akciğeri ve basınç bileşenleri" viewBox="0 0 360 196">' + svg + '</svg>';
    }
    const param = [
      { id: 'hacim', ad: 'İnspiratuvar hacim', min: 6, max: 12, adim: 6, deger: 6, birim: 'mL/kg' },
      { id: 'kompliyans', ad: 'Göreli kompliyans', min: 0.5, max: 2, adim: 0.5, deger: 1, birim: '×' },
      { id: 'direnc', ad: 'Göreli direnç', min: 0.5, max: 2, adim: 0.5, deger: 1, birim: '×' },
    ];
    let son;
    return SEKIL.uc(el, {
      baslik: 'Hava yolu basıncının üç bileşeni', kucuk: true, param,
      secenek: secim('İnspiratuvar akım', ['Akım sürüyor', 'Akım kesildi']),
      gorus: { target: [0, 0.55, 0], dist: 2.95, theta: 0.12, phi: 1.38, fitAspect: 1.65 },
      kur(K, G, A) {
        const { THREE, MAT, put, std, cylG, glass, rbox, labelTex } = K;
        const silindir = (r, h, mat, x, y, z, yatay = false) =>
          put(G, new THREE.Mesh(cylG(r, r, h, 36), mat), x, y, z, 0, 0, yatay ? Math.PI / 2 : 0);
        put(G, rbox(0.37, 0.45, 0.31, 0.035, MAT.shell), -0.78, 0.24, 0);
        const ekran = new THREE.MeshStandardMaterial({ map: labelTex('VCV', '#172934', '#D9F0F2') });
        put(G, new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.11), ekran), -0.78, 0.34, 0.161);
        for (const x of [-0.86, -0.73]) silindir(0.035, 0.025, MAT.metal, x, 0.47, 0);
        silindir(0.06, 0.44, glass(0x91c5d5, 0.32), -0.38, 0.25, 0, true);
        const dar = silindir(0.036, 0.20, glass(0xf49235, 0.6), -0.10, 0.25, 0, true);
        silindir(0.06, 0.18, glass(0x91c5d5, 0.32), 0.09, 0.25, 0, true);
        const profil = [ [0, 0], [0.042, 0], [0.046, 0.06], [0.10, 0.10], [0.145, 0.19],
          [0.16, 0.27], [0.135, 0.33], [0.07, 0.37], [0, 0.38] ];
        const kese = put(G, new THREE.Mesh(new THREE.LatheGeometry(profil.map(a => new THREE.Vector2(...a)), 48),
          std(0xd79291, 0.52)), 0.18, 0.25, 0, 0, 0, -Math.PI / 2);
        const tane = new THREE.SphereGeometry(0.011, 12, 8);
        const mavi = std(0x2a79ab, 0.32);
        const gaz = Array.from({ length: 12 }, () => put(G, new THREE.Mesh(tane, mavi)));
        A.etiket('Direnç', [-0.10, 0.45, 0]);
        A.etiket('Test akciğeri', [0.34, 0.04, 0.12]);
        const toplam = A.etiket('P', [0.76, 0.75, 0]);
        const sutun = [0x85959d, 0x25928b, 0xd37c32].map(c =>
          put(G, new THREE.Mesh(new THREE.BoxGeometry(0.18, 1, 0.18), std(c, 0.5)), 0.76, 0, 0));
        put(G, rbox(0.34, 0.045, 0.32, 0.016, MAT.dark), 0.76, 0.025, 0);
        return { upd(dt, t, p) {
          const h = yuk(p);
          let y = 0.05;
          [h.taban, h.elastik, h.direnc].forEach((v, i) => {
            sutun[i].visible = v > 0;
            sutun[i].scale.y = v;
            sutun[i].position.y = y + v / 2;
            y += v;
          });
          toplam.pos.y = y + 0.11;
          kese.scale.setScalar(Math.cbrt(p.hacim / 6));
          dar.scale.set(1 / Math.sqrt(p.direnc), 1, 1 / Math.sqrt(p.direnc));
          gaz.forEach((g, i) => {
            g.visible = h.direnc > 0;
            g.position.set(-0.60 + 0.78 * ((t * 0.38 + i / gaz.length) % 1), 0.25, 0);
          });
        } };
      },
      metin(p) {
        son = p;
        yedekCiz(p);
        return 'P = V/C + R·F + PEEP. Gri taban PEEP’i, yeşil katman elastik yükü, turuncu katman akıma karşı direnci gösterir. ' +
          (p.tur === 'Akım sürüyor' ? 'Akım varken üç bileşen de basınca katılır.' : 'Aynı hacimde akım kesilince direnç bileşeni sıfırlanır.') +
          ' Lab 8 modeli. K6’daki taban basıncı örneği 5 cmH₂O’dur. [[K6 s. 255]]';
      },
      yedek(alan) { yedekAlan = alan; yedekCiz(son); },
    });
  };

  // Hasta çabası ve cihaz yanıtı iki ayrı izde aynı zaman eksenini kullanır.
  function iz(S, sol, sag, taban, genlik, fonksiyon, renk) {
    const pts = Array.from({ length: 201 }, (_, i) => {
      const x = i / 200;
      return [sol + (sag - sol) * x, taban - genlik * fonksiyon(x)];
    });
    return S.cizgi([ [sol, taban], [sag, taban] ], { renk: 'muted', kesik: true, w: 1 })
      + S.cizgi(pts, { renk, w: 3 });
  }
  function plato(x, bas, son) {
    if (x <= bas || x >= son) return 0;
    return Math.min(1 - Math.exp(-(x - bas) * 110), 1 - Math.exp(-(son - x) * 86));
  }
  VIZ.fk14b_soluk = el => SEKIL.sahne(el, {
    vb: [640, 268], vbDar: [360, 268], baslik: 'Hasta çabası ile ventilatör yanıtının zaman ilişkisi',
    secenek: secim('Mod', ['SIMV', 'Basınç desteği']),
    ciz(S, t, p) {
      const sol = 18, sag = S.w - 18, X = u => sol + (sag - sol) * u;
      let svg = S.t(sol, 25, 'Hasta çabası', { c: 'b' })
        + iz(S, sol, sag, 48, -33, x => plato(x, 0.58, 0.70), 'basic')
        + S.t(sol, 117, 'Hava yolu basıncı', { c: 'b' })
        + iz(S, sol, sag, 207, 53, x => plato(x, 0.61, 0.82) +
          (p.tur === 'SIMV' ? plato(x, 0.12, 0.34) : 0), 'clin')
        + S.cizgi([ [X(0.61), 83], [X(0.61), 206] ], { kesik: true, renk: 'muted', w: 1 })
        + S.t(X(0.73), 144, 'Tetiklenen', ortada)
        + S.t(sol, 239, 'PEEP 5 cmH₂O') + S.t(sag, 239, 'Zaman →', { a: 'end' });
      if (p.tur === 'SIMV') svg += S.t(X(0.23), 144, 'Zorunlu', ortada);
      return svg;
    },
    metin: p => p.tur === 'SIMV' ? 'İlk soluğu cihaz verir. İkinci solukta önce hasta çabası görülür, ardından basınç desteği başlar. [[K6 s. 255–256]]'
      : 'Zorunlu soluk kalkar. Hasta çabasını izleyen soluğa aynı basınç desteği verilir. [[K6 s. 256]]',
  });

  VIZ.fk14b_hedef = el => SEKIL.grafik(el, {
    ...grafikBoyutu, baslik: 'ARDSNet’te karşılaştırılan iki tidal hacim',
    x: eksen('İnspirasyon süresi (göreli)', 0, 1.12),
    y: eksen('Hacim (mL/kg)', 0, 15, [0, 6, 12]),
    secenek: secim('Çalışma kolu', ['6 mL/kg', '12 mL/kg']),
    egriler: [6, 12].map(h => ({ f: x => x <= 1 ? x * h : NaN, renk: h === 6 ? 'basic' : 'clin',
      kesik: true })),
    ek(S, p, X, Y) {
      const h = parseInt(p.tur, 10);
      return S.cizgi([ [X(0), Y(0)], [X(1), Y(h)] ], { renk: h === 6 ? 'basic' : 'clin', w: 4 })
        + S.t(X(1), Y(h) - 13, p.tur, { a: 'end', c: 'b' });
    },
    noktalar: p => [{ x: 1, y: parseInt(p.tur, 10) }],
    okuma: p => p.tur === '6 mL/kg' ? 'Seçili kolun tidal hacmi 6 mL/kg’dır. Bu kolda mortalite daha düşüktü. [[K6 s. 257]]'
      : 'Karşılaştırma kolunda hedef 12 mL/kg’dır, yani 6 mL/kg kolunun iki katıdır. Çizgiler şematik dolumdur. [[K6 s. 257]]',
  });

  VIZ.fk14b_osilasyon = el => SEKIL.grafik(el, {
    ...grafikBoyutu, baslik: 'HFOV sırasında sürdürülen basınç',
    x: eksen('Açılma sonrası zaman (s)', 0, 1, [0, 0.5, 1]),
    y: eksen('Hava yolu basıncı (göreli)', 0, 1),
    secenek: secim('Açılmış alveoller', ['Osilasyon var', 'Yalnız ortalama basınç']),
    egriler: [{ f: (x, p) => 0.58 + (p.tur === 'Osilasyon var' ? 0.12 * Math.sin(2 * Math.PI * 15 * x) : 0), renk: 'clin' }],
    ek: (S, p, X, Y) => S.cizgi([ [X(0), Y(0.58)], [X(1), Y(0.58)] ], { renk: 'basic', kesik: true, w: 1.5 })
      + S.t(X(0.98), Y(0.82), 'Ortalama basınç', { a: 'end', c: 'b' }),
    okuma: p => p.tur === 'Osilasyon var'
      ? 'Kitaptaki üst hız 900/dk’dır. Bir saniyede ortalama basınç çevresinde 15 salınım görülür. [[K6 s. 257]]'
      : 'Alveoller başlangıçta açıldıktan sonra ortalama hava yolu basıncı yüksek tutulur. Kesikli çizgi bu düzeyi gösterir. [[K6 s. 257]]',
  });

  VIZ.fk14b_niv = el => SEKIL.sahne(el, {
    vb: [640, 270], vbDar: [360, 270], baslik: 'Solunum akımıyla eşzamanlı maske basıncı',
    secenek: secim('Maske desteği', ['CPAP', 'BPAP']),
    ciz(S, t, p) {
      const sol = 18, sag = S.w - sol, X = u => sol + (sag - sol) * u;
      const bpap = p.tur === 'BPAP';
      return S.kutu(sol, 16, X(0.46) - sol, 223, { dolgu: 'basic-soft', renk: 'basic-soft', r: 0 })
        + S.t(X(0.23), 39, 'İnspirasyon', ortada) + S.t(X(0.73), 39, 'Ekspirasyon', ortada)
        + S.t(sol + 5, 66, 'Akım', { c: 'b' })
        + iz(S, sol, sag, 106, 26, x => x < 0.46 ? Math.sin(Math.PI * x / 0.46)
          : -Math.sin(Math.PI * (x - 0.46) / 0.54), 'basic')
        + S.t(sol + 5, 160, 'Maske basıncı', { c: 'b' })
        + iz(S, sol, sag, 220, 35, x => bpap ? plato(x, 0, 0.46) : 0, 'clin')
        + S.t(X(0.23), bpap ? 181 : 211, bpap ? 'IPAP' : 'CPAP', ortada)
        + S.t(X(0.73), 211, bpap ? 'EPAP' : 'CPAP', ortada)
        + S.t(sag, 260, 'Zaman →', { a: 'end' });
    },
    metin: p => p.tur === 'CPAP' ? 'Solunum akımı yön değiştirirken maske basıncı iki fazda da aynı pozitif düzeyde kalır. [[K6 s. 255]] [[K6 s. 258]]'
      : 'İnspirasyonda maske basıncı IPAP’a çıkar. Ekspirasyonda EPAP’a döner. İki düzey arasındaki fark inspiratuvar desteği gösterir. [[K6 s. 258]]',
  });
  VIZ.fk14b_zirh = el => SEKIL.cizim(el, {
    baslik: 'Ön göğüs duvarına oturan zırh', giris: 'Zırhın sınırını ve serbest kalan hava yolunu bulun. [[K6 s. 259]]',
    gorunumler: [{ ad: 'Ön-yan görünüm', resim: 'img/fizik/14b-gogus-zirhi.webp', en: 1024, boy: 683, noktalar: [
      nokta(483, 317, 'Göğüs zırhı', 'Zırh ön göğüs duvarı üzerinde negatif basınç uygulanmasına olanak verir. [[K6 s. 259]]'),
      nokta(543, 464, 'Temas kenarı', 'Zırhın çevresi ön göğüs duvarıyla hava geçirmez bir sınır oluşturur. [[K6 s. 259]]'),
      nokta(212, 237, 'Açıkta kalan hava yolu', 'Ventilasyon için yapay hava yolu gerekmez, ancak hava yolunu koruma gereksinimi ayrıca değerlendirilir. [[K6 s. 259]]'),
    ] }],
  });
})();
