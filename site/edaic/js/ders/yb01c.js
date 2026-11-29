(function () {
  'use strict';
  const VIZ = window.VIZ;
  const boyut = { vb: [560, 212], vbDar: [332, 212] };
  const ortali = { a: 'middle', c: 'b' };

  function secilebilir(el, ad, baslik, kontrol, ciz) {
    const dallar = YB01C_DALLAR[ad];
    return SEKIL.sahne(el, {
      ...boyut, baslik,
      secenek: { id: 'dal', ad: kontrol, liste: dallar.map(([ad], i) => ({ d: String(i), ad })) },
      ciz: (S, zaman, p) => ciz(S, dallar[Number(p.dal)], Number(p.dal)),
      metin: p => dallar[Number(p.dal)].slice(-1)[0]
    });
  }

  // Karar yolunu dar ekranda da yukarıdan aşağıya okut.
  function yol(S, dal) {
    let c = '';
    dal.slice(1, 4).forEach((etiket, i) => {
      const y = 8 + i * 74;
      const satirlar = [];
      let satir = '';
      for (const kelime of etiket.split(' ')) {
        if (satir && (satir + ' ' + kelime).length > 27) {
          satirlar.push(S.esc(satir));
          satir = '';
        }
        satir += (satir ? ' ' : '') + kelime;
      }
      satirlar.push(S.esc(satir));
      if (i) c += S.ok([ [S.w / 2, y - 20], [S.w / 2, y - 3] ], { renk: 'muted' });
      c += S.kutu(10, y, S.w - 20, 50, {
        yazi: satirlar, dolgu: ['basic-soft', 'paper', 'clin-soft'][i],
        renk: ['basic', 'line', 'clin'][i]
      });
    });
    return c;
  }

  VIZ.yb01c_hacim = el => secilebilir(el, 'hacim', 'Hacim algılayıcıları', 'Sinyal kaynağı', yol);
  VIZ.yb01c_ameliyat = el => secilebilir(el, 'ameliyat', 'Hacim ve ameliyat kararı', 'Hacim durumu', yol);
  VIZ.yb01c_kayip = el => secilebilir(el, 'kayip', 'İdrar potasyumunun yorumu', 'İdrar K⁺', yol);
  VIZ.yb01c_yuksek = el => secilebilir(el, 'yuksek', 'Potasyum artışının kökeni', 'Olası mekanizma', yol);
  VIZ.yb01c_acil = el => secilebilir(el, 'acil', 'Hiperkalemi tedavisinin hedefleri', 'Hedef veya böbrek işlevi', yol);

  VIZ.yb01c_dagilim = el => secilebilir(el, 'dagilim', 'Hücreyle plazma arasında K⁺', 'Etken', (S, dal) => {
    const orta = S.w / 2, ice = dal[1] === 'içe';
    const x1 = orta - 60, x2 = orta + 60;
    return S.kutu(6, 16, orta - 9, 124, { renk: 'basic', dolgu: 'basic-soft' }) +
      S.kutu(orta + 3, 16, orta - 9, 124, { renk: 'clin', dolgu: 'clin-soft' }) +
      S.t(orta / 2, 48, 'Hücre içi', ortali) + S.t(orta * 1.5, 48, 'Hücre dışı', ortali) +
      S.t(orta, 85, 'K⁺', ortali) +
      S.ok([ [ice ? x2 : x1, 99], [ice ? x1 : x2, 99] ], { renk: 'accent', w: 4 }) +
      S.t(orta, 166, dal[2], ortali) + S.t(orta, 193, dal[3], ortali);
  });

  // Vurunun x ve y koordinatları çizim oranlarıdır. İz kalibre edilmiş değildir.
  function vuruyuCiz(S, noktalar, etiket) {
    const yol = noktalar.map(([u, v]) => [16 + u * (S.w - 32), 103 - v * 62]);
    return S.cizgi([ [16, 103], [S.w - 16, 103] ], { kesik: true, renk: 'line' }) +
      S.cizgi(yol, { renk: 'accent', w: 3 }) + S.t(S.w / 2, 182, etiket, ortali);
  }
  function tepe(x, merkez, genislik, genlik) {
    return genlik * Math.exp(-0.5 * ((x - merkez) / genislik) ** 2);
  }
  function vuru(f) {
    return Array.from({ length: 251 }, (_, i) => [i / 250, f(i / 250)]);
  }

  VIZ.yb01c_dusukekg = el => secilebilir(el, 'dusukekg', 'Hipokalemide repolarizasyon', 'Kitaptaki örnek düzeyi', (S, dal, i) => {
    const qrs = 0.31 + i * 0.025;
    const iz = vuru(x => tepe(x,.14,.025,.11+.04*i) - tepe(x,qrs-.022,.009,.14) +
      tepe(x,qrs,.010,.92) - tepe(x,qrs+.023,.009,.35) -
      tepe(x,qrs+.11,.043,.09*i) + tepe(x,.62,.043,[.32,.12,-.16][i]) +
      tepe(x,.81,.048,[.055,.31,.52][i]));
    return vuruyuCiz(S, iz, dal[1]) +
      S.t(16+.62*(S.w-32), 69, 'T', ortali) + S.t(16+.81*(S.w-32), 54, 'U', ortali);
  });

  VIZ.yb01c_yuksekekg = el => secilebilir(el, 'yuksekekg', 'Hiperkalemide iletim değişiklikleri', 'EKG bulgusu', (S, dal, i) => {
    const qrs = i === 0 ? .30 : .38, en = i === 0 ? .011 : .032;
    const iz = vuru(x => {
      if (i === 3) return .70 * Math.sin(4 * Math.PI * x);
      return tepe(x,.15,.023,i < 2 ? .12 : 0) - tepe(x,qrs-en*2,en*.75,.16) +
        tepe(x,qrs,en,i === 2 ? .44 : .9) - tepe(x,qrs+2*en,en,.43) -
        tepe(x,.54,.035,i === 2 ? .14 : 0) + tepe(x,i === 0 ? .59 : .74,.044,.85);
    });
    return vuruyuCiz(S, iz, dal[1]);
  });

  VIZ.yb01c_damar = el => SEKIL.cizim(el, {
    baslik: 'Potasyum replasmanı için damar yolları',
    giris: 'Damar yolunu seçip o yol için verilen hızı ve izlem koşulunu karşılaştırın. [[K7 s. 2174]]',
    gorunumler: [{ ad: 'Kateterler', resim: 'img/yogun/01c-damar.webp', en: 1024, boy: 342,
      noktalar: YB01C_DALLAR.damar.map(([ad, metin], i) => ({ ad, metin, x: 153, y: i ? 257 : 100 }))
    }]
  });
})();
