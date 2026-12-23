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
    const sag = 'M-5 14 Q-12 -10 -23 -4 C-35 0 -48 32 -47 58 Q-45 68 -32 63 L-10 58 Q-5 56 -6 44 Z';
    const sol = 'M5 15 Q14 -9 23 -3 C36 2 48 35 46 59 Q44 66 31 63 L11 58 Q5 54 11 43 Q17 36 8 27 Z';
    const brons = 'M0 1 V17 L-18 34 L-32 48 M-18 34 L-28 26 M-23 40 L-21 50 M0 17 L18 32 L32 46 M18 32 L28 24 M25 39 L22 51';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + olcek + ')">' +
      yol(S, sag, 'clin', 'clin-soft') + yol(S, sol, 'clin', 'clin-soft') +
      yol(S, 'M-42 39 Q-32 39 -23 34 M-15 30 Q-27 41 -37 60 M12 31 Q25 40 38 59', 'clin', 'none', 1) +
      yol(S, brons, 'clin', 'none', 3) + yol(S, brons, 'paper', 'none', 1) + '</g>';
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
      : 'Kompliyans azalınca basınç üreteci buna uyum sağlayamaz, akciğere giren hacim azalır. Akım üreteci kompliyans değişikliğini karşılayabilir. [[K6 s. 253]]',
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

  VIZ.fk14b_faz = el => {
    // Tek faz tamamlandığında saati durdur. Oynat seçilirse aynı fazı baştan göster.
    let bitti = false;
    const tekrar = e => {
      if (bitti && e.target.closest('.sk-oyn[aria-pressed="false"]')) el.querySelector('.sk-bas').click();
    };
    el.addEventListener('click', tekrar, true);
    const temizle = SEKIL.sahne(el, {
      vb: [640, 350], vbDar: [360, 350], hareket: true, sure: 5, dongu: false,
      baslik: 'Gaz bölmeleri ve birbirine karşıt hacim değişimleri',
      secenek: secim('Solunum fazı', ['İnspirasyon', 'Ekspirasyon']),
      ciz(S, t, p) {
        bitti = t >= 5;
        if (bitti) el.querySelector('.sk-oyn[aria-pressed="true"]')?.click();
        const giris = p.tur === 'İnspirasyon';
        const u = Math.min(1, t / 5), ilerleme = v => (1 - Math.cos(Math.PI * v)) / 2;
        const dolum = v => giris ? ilerleme(v) : 1 - ilerleme(v);
        const x = S.w * 0.3, hasta = S.w * 0.8, taban = 153, ust = 53 + 49 * dolum(u);
        const kat = (taban - ust) / 8;
        let govde = 'M-37 ' + taban;
        for (let i = 0; i < 8; i++) govde += ' l-8 ' + (-kat / 2) + ' 8 ' + (-kat / 2);
        govde += ' q37 -7 74 0';
        for (let i = 0; i < 8; i++) govde += ' l8 ' + (kat / 2) + ' -8 ' + (kat / 2);
        let kesit = yol(S, 'M-58 155 V54 Q-58 30 -36 30 H36 Q58 30 58 54 V155Z', 'basic', 'basic-soft', 3)
          + yol(S, govde + ' Z', 'clin', 'clin-soft');
        for (let i = 0; i < 8; i++) {
          const y = ust + (i + 0.5) * kat;
          kesit += yol(S, 'M-45 ' + y + ' Q0 ' + (y + kat * 0.44) + ' 45 ' + y, 'clin', 'none', 1.5);
        }
        const hastaYolu = [ [x, 154], [x, 179], [x + 73, 179], [x + 73, 66], [hasta, 66], [hasta, 85] ];
        const boru = (pts, renk, ters) => S.cizgi(pts, { renk, w: 10 }) +
          S.cizgi(pts, { renk: 'paper', w: 7 }) + (u < 1 ? S.akis(pts, t, { renk, ters, r: 2.7 }) : '');
        let svg = '<g transform="translate(' + x + ' 0)">' + kesit +
          yol(S, 'M-61 154 H61 V162 H-61Z', 'muted', 'paper') + '</g>'
          + boru([ [9, 69], [x - 53, 69] ], 'basic', !giris)
          + boru(hastaYolu, 'clin', !giris) + akciger(S, hasta, 83, 0.72 + 0.42 * dolum(u))
          + S.ok(giris ? [ [16, 83], [x - 65, 83] ] : [ [x - 65, 83], [16, 83] ], { renk: 'basic' })
          + S.t(x, 18, 'Dış hazne', ortada) + S.t(hasta, 18, 'Akciğer', ortada);
        if (!giris) svg += boru([ [x + 73, 201], [x + 73, 179], [x + 40, 179] ], 'accent', false)
          + S.t(x + 85, 202, 'Taze gaz', { renk: 'accent' });
        const sol = 28, sag = S.w - 25, X = v => sol + (sag - sol) * v;
        svg += S.t(sol, 226, 'Göreli hacim', { c: 'b' }) +
          S.t(sag, 226, 'Faz boyunca →', { a: 'end' });
        for (const [ad, renk, hacim] of [
          ['Körük', 'basic', v => 1 - dolum(v)], ['Akciğer', 'clin', dolum],
        ]) {
          const Y = v => 304 - 62 * hacim(v);
          const pts = Array.from({ length: 61 }, (_, i) => [X(i / 60), Y(i / 60)]);
          svg += S.cizgi(pts, { renk, w: 3, kesik: ad === 'Körük' })
            + S.daire(X(u), Y(u), 5, { dolgu: renk, renk: 'paper' });
        }
        return svg + S.t(sol, 334, '┄ Körük', { renk: 'basic', c: 'b' })
          + S.t(sag, 334, '━ Akciğer', { a: 'end', renk: 'clin', c: 'b' });
      },
      metin: p => p.tur === 'İnspirasyon'
        ? 'Mavi yol sürücü gazı dış hazneye taşır. Sıkışan körükteki anestezi gazı ayrı bir yoldan akciğere gider. [[K6 s. 254]]'
        : 'Hazne atmosfere açılır. Akciğerden dönen gaz ve devreye katılan taze gaz körüğü yeniden doldurur. [[K6 s. 254]]',
    });
    return () => { el.removeEventListener('click', tekrar, true); temizle(); };
  };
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
    vb: [640, 283], vbDar: [360, 283], baslik: 'Hasta çabası ile ventilatör yanıtının zaman ilişkisi',
    secenek: secim('Mod', ['SIMV', 'Basınç desteği']),
    param: [{ id: 'zaman', ad: 'Hasta çabasının başlangıcı (göreli zaman)', min: 45, max: 70, deger: 58, adim: 1, birim: '%' }],
    ciz(S, t, p) {
      const sol = 18, sag = S.w - 18, X = u => sol + (sag - sol) * u;
      const bas = p.zaman / 100, tetik = bas + 0.035;
      const caba = x => x > bas && x < bas + 0.15 ? Math.sin(Math.PI * (x - bas) / 0.15) : 0;
      const zorunlu = p.tur === 'SIMV';
      const basinc = x => plato(x, tetik, tetik + 0.21) + (zorunlu ? plato(x, 0.08, 0.30) : 0);
      const alan = (fn, y, h, renk) => S.cizgi(Array.from({length: 201}, (_, i) =>
        [X(i / 200), y - h * fn(i / 200)]), { dolgu: renk, renk: 'none' });
      return S.t(sol, 25, 'Hasta çabası', { c: 'b' })
        + alan(caba, 45, -42, 'basic-soft') + iz(S, sol, sag, 45, -42, caba, 'basic')
        + S.t(sol, 118, 'Hava yolu basıncı', { c: 'b' })
        + alan(basinc, 219, 56, 'clin-soft') + iz(S, sol, sag, 219, 56, basinc, 'clin')
        + S.cizgi([ [X(tetik), 45], [X(tetik), 219] ], { kesik: true, renk: 'muted', w: 1 })
        + S.daire(X(tetik), 45 + 42 * caba(tetik), 4, { dolgu: 'basic' })
        + S.t(X(tetik + 0.1), 150, 'Tetiklenen', ortada)
        + (zorunlu ? S.t(X(0.19), 150, 'Zorunlu', ortada) : '')
        + S.t(sol, 247, 'PEEP 5 cmH₂O') + S.t(sag, 270, 'Zaman →', { a: 'end' });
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
    vb: [640, 320], vbDar: [360, 320], baslik: 'Solunum akımı ve atmosfer basıncına göre maske basıncı',
    secenek: secim('Maske desteği', ['CPAP', 'BPAP']),
    param: [{ id: 'konum', ad: 'Soluk içindeki konum', min: 0, max: 100, adim: 1, deger: 24, birim: '%' }],
    ciz(S, t, p) {
      const sol = 19, sag = S.w - sol, X = u => sol + (sag - sol) * u;
      const bpap = p.tur === 'BPAP', u = p.konum / 100;
      const akim = x => x < 0.46 ? Math.sin(Math.PI * x / 0.46)
        : -Math.sin(Math.PI * (x - 0.46) / 0.54);
      const basinc = x => 0.38 + (bpap ? 0.62 * plato(x, 0, 0.46) : 0);
      return S.kutu(sol, 12, X(0.46) - sol, 256, { dolgu: 'basic-soft', renk: 'none', r: 0 })
        + S.t(X(0.23), 35, 'İnspirasyon', ortada) + S.t(X(0.73), 35, 'Ekspirasyon', ortada)
        + S.t(sol + 4, 63, 'Akım', { c: 'b' }) + iz(S, sol, sag, 103, 31, akim, 'basic')
        + S.t(sol + 4, 166, 'Maske basıncı', { c: 'b' })
        + iz(S, sol, sag, 268, 68, basinc, 'clin')
        + S.cizgi([ [X(u), 68], [X(u), 140] ], { renk: 'muted', w: 1, kesik: true })
        + S.cizgi([ [X(u), 198], [X(u), 268] ], { renk: 'muted', w: 1, kesik: true })
        + S.daire(X(u), 103 - 31 * akim(u), 5, { dolgu: 'basic', renk: 'paper' })
        + S.daire(X(u), 268 - 68 * basinc(u), 5, { dolgu: 'clin', renk: 'paper' })
        + S.t(X(0.23), bpap ? 193 : 234, bpap ? 'IPAP' : 'CPAP', ortada)
        + S.t(X(0.73), 234, bpap ? 'EPAP' : 'CPAP', ortada)
        + S.t(sol, 291, 'Atmosfer basıncı', { c: 'm' }) + S.t(sag, 310, 'Zaman →', { a: 'end' });
    },
    metin(p) {
      const faz = p.konum === 0 || p.konum === 46 || p.konum === 100 ? 'İmleç faz sınırında.'
        : p.konum < 46 ? 'İmleç inspirasyonda, akım hastaya doğru.' : 'İmleç ekspirasyonda, akım hastadan dışarı.';
      return faz + (p.tur === 'CPAP'
        ? ' Maske basıncı her iki fazda aynı pozitif düzeyde kalır. [[K6 s. 255]] [[K6 s. 258]]'
        : ' Basınç inspirasyonda IPAP’a çıkar, ekspirasyonda EPAP’a döner. Aradaki fark inspiratuvar destektir. [[K6 s. 258]]');
    },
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
