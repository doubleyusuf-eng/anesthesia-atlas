(function () {
  'use strict';
  const VIZ = window.VIZ;
  const secim = (ad, adlar) => ({ id: 'secili', ad, liste: adlar.map(ad => ({ d: ad, ad })) });
  const grafikBoyu = { vb: [640, 290], vbDar: [372, 292] };
  const tr = n => n.toLocaleString('tr-TR', { maximumFractionDigits: 3 });
  const ortala = { a: 'middle', c: 'b' };

  const iyon = {
    'Ca²⁺': [0.4, 6.25],
    'K⁺': [0.4, 5.1],
    'Mg²⁺': [0.4, 0],
  };
  VIZ.a21b_kolloid = el => SEKIL.grafik(el, {
    ...grafikBoyu, baslik: 'Aynı hacimde iki jelatin çözeltisinin elektrolit içeriği',
    secenek: secim('Elektrolit', Object.keys(iyon)),
    x: { min: 0, max: 1, ad: 'Çözelti hacmi (L)', adimlar: [0, 0.5, 1] },
    y: { min: 0, max: 7, ad: 'Elektrolit miktarı (mmol)', adimlar: [0, 2, 4, 6] },
    egriler: [
      { f: (x, p) => x * iyon[p.secili][1], renk: 'clin', w: 4 },
      { f: (x, p) => x * iyon[p.secili][0], renk: 'basic', kesik: true },
    ],
    ek: (S, p, X, Y) => {
      const [g, h] = iyon[p.secili];
      return S.t(X(0.96), Y(h) + (h ? -10 : -45), 'Haemaccel', { a: 'end', renk: 'clin', c: 'b' })
        + S.t(X(0.47), Y(g) - 9, 'Gelofusine', { a: 'middle', renk: 'basic', c: 'b' })
        + (h ? '' : S.cizgi([ [X(0.94), Y(0) - 39], [X(0.98), Y(0)] ], { renk: 'clin', w: 1 }));
    },
    okuma: p => `Bir litrede Gelofusine ${tr(iyon[p.secili][0])} mmol, %3,5 Haemaccel ${tr(iyon[p.secili][1])} mmol ${p.secili} içerir. [[K3 s. 320]]`,
  });

  function yol(S, d, dolgu, kenar, w = 2) {
    return `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(kenar)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }

  function zar(S, orta) {
    let lipitler = '';
    for (let y = 55; y <= 197; y += 12) {
      const x = orta + 4 * Math.sin(y / 36);
      for (const yon of [-1, 1]) {
        const bas = x + yon * 16;
        lipitler += yol(S, `M${bas} ${y-2} l${-yon*6} -2 l${-yon*7} 2 M${bas} ${y+2} l${-yon*5} 2 l${-yon*8} -1`, 'none', 'basic', 1.5)
          + S.daire(bas, y, 4.7, { dolgu: 'basic-soft', renk: 'basic' });
      }
    }
    return lipitler;
  }

  function molekul(S, x, y, gaz) {
    const atom = (dx, dy, r, renk) => S.daire(dx, dy, r, { dolgu: renk + '-soft', renk });
    const govde = gaz
      ? atom(-7, 0, 5, 'clin') + atom(7, 0, 5, 'clin') + S.daire(0, 0, 4, { dolgu: 'ink', renk: 'paper', w: 0.8 })
      : atom(-6, 3, 5, 'accent') + atom(6, 3, 5, 'accent') + atom(0, -6, 5, 'accent') + S.daire(0, 0, 4, { dolgu: 'ink', renk: 'paper', w: 0.8 }) + atom(11, 0, 2.4, 'muted');
    return `<g transform="translate(${x} ${y}) rotate(-18)">${govde}</g>`;
  }

  VIZ.a21b_bikarbonat = el => SEKIL.sahne(el, {
    baslik: 'Çift katlı hücre zarından molekül geçişi', vb: [640, 246], vbDar: [368, 246], hareket: true,
    secenek: secim('İzlenen molekül', ['CO₂', 'HCO₃⁻']),
    ciz: (S, t, p) => {
      const m = S.w / 2, gaz = p.secili === 'CO₂';
      let s = yol(S, `M${m} 42 H${S.w-8} V205 H${m} Z`, 'basic-soft', 'none')
        + S.t(m / 2, 31, 'Hücre dışı', ortala) + S.t(m * 1.5, 31, 'Hücre içi', ortala)
        + zar(S, m) + S.t(m, 231, 'Hücre zarı', { a: 'middle', renk: 'basic' });
      for (let i = 0; i < 7; i++) {
        const u = (t / 6 + i * 0.37) % 1;
        const gecer = gaz || i === 0;
        const x = gecer ? 25 + u * (S.w - 50) : 25 + (m - 62) * Math.sin(u * Math.PI);
        const y = 61 + i * 20 + 4 * Math.sin(2 * Math.PI * u);
        s += molekul(S, x, y, gaz);
      }
      return s;
    },
    metin: p => p.secili === 'CO₂'
      ? 'Tamponlama sırasında oluşan çözünmüş CO₂ hücreye kolayca geçer. Hücre içi asidoz ağırlaşabilir. [[K3 s. 322]]'
      : 'Bikarbonat hücre zarından CO₂’ye göre çok daha az geçer. [[K3 s. 322]]',
  });

  VIZ.a21b_magnezyum = el => SEKIL.grafik(el, {
    ...grafikBoyu, baslik: 'Magnezyum sülfat yüklemesinde süre ve birikimli doz',
    x: { min: 0, max: 15, ad: 'Yükleme başlangıcından itibaren süre (dk)', adimlar: [0, 5, 10, 15] },
    y: { min: 0, max: 5, ad: 'Verilen MgSO₄ (g)', adimlar: [0, 2, 4] },
    param: [{ id: 'dk', ad: 'Yükleme süresi', min: 5, max: 15, adim: 1, deger: 15, birim: 'dk' }],
    egriler: [{ f: (x, p) => x <= p.dk ? 4 * x / p.dk : NaN, renk: 'clin' }],
    dikey: p => [{ x: p.dk }], yatay: () => [{ y: 4 }],
    noktalar: p => [{ x: p.dk, y: 4, renk: 'clin' }],
    okuma: p => `Aynı 4 g yükleme dozu ${p.dk} dakikaya yayılır. Süre uzadıkça doğrunun eğimi, yani ilacın verilme hızı azalır. [[K3 s. 323]]`,
  });

  VIZ.a21b_ca_p = el => SEKIL.sahne(el, {
    vb: [640, 224], vbDar: [368, 224], baslik: 'Eşdeğer kalsiyum miktarı için enjektör dolumu',
    secenek: secim('Yüzde onluk preparat', ['Kalsiyum klorür', 'Kalsiyum glukonat']),
    ciz: (S, t, p) => {
      const klor = p.secili === 'Kalsiyum klorür', miktar = klor ? 10 : 30;
      const w = (S.w - 100) / 2;
      const x = (S.w - w * (1 + miktar/30)) / 2;
      const piston = x + w*miktar/30;
      let s = yol(S, `M${x-28} 116 h13 l3 -5 h12 v-23 h${w} v76 h-${w} v-23 h-12 l-3 -5 h-13 Z`, 'paper', 'ink')
        + yol(S, `M${x+1} 90 H${piston} V162 H${x+1} V139 h-11 v-26 h11 Z`, klor ? 'clin-soft' : 'basic-soft', 'none')
        + yol(S, `M${piston} 93 h7 v66 h-7 Z`, 'ink', 'ink')
        + yol(S, `M${piston+7} 121 h${w+18} v10 h-${w+18} Z`, 'chip', 'muted')
        + yol(S, `M${piston+w+25} 107 v38`, 'none', 'muted', 5)
        + yol(S, `M${x+w} 75 v102`, 'none', 'ink', 4);
      for (let i=0; i<=30; i++) {
        const xx = x+w*i/30;
        s += yol(S, `M${xx} 89 v${i%5 ? 6 : 13}`, 'none', 'muted', 1);
      }
      return s + S.t(x, 68, '0', { a:'middle' }) + S.t(x+w/3, 68, '10', { a:'middle' })
        + S.t(x+w, 68, '30 mL', { a:'middle' })
        + S.t(S.w/2, 202, klor ? '10 mL · %10 CaCl₂' : '30 mL · %10 glukonat', ortala);
    },
    metin: p => p.secili === 'Kalsiyum klorür'
      ? 'Akut hiperkalemide miyokardı stabilize etmek için %10 kalsiyum klorürden 10 mL santral yolla verilir. [[K3 s. 324]]'
      : 'Glukonat gram başına daha az Ca²⁺ içerir. Aynı miktarda kalsiyum için %10 glukonattan 30 mL gerekir. [[K3 s. 324]]',
  });

  const enerji = {
    'Akut faz': [20, 25], 'İyileşme': [25, 30], 'Yeniden beslenme riski': [5, 10],
  };
  VIZ.a21b_pn = el => SEKIL.grafik(el, {
    ...grafikBoyu, baslik: 'Vücut ağırlığına göre günlük parenteral enerji',
    secenek: secim('Klinik durum', Object.keys(enerji)),
    x: { min: 0, max: 100, ad: 'Vücut ağırlığı (kg)', adimlar: [0, 25, 50, 75, 100] },
    y: { min: 0, max: 3.2, ad: 'Enerji (bin kcal/gün)', adimlar: [0, 1, 2, 3] },
    egriler: [0, 1].map(i => ({ f: (x, p) => x * enerji[p.secili][i] / 1000, renk: i ? 'clin' : 'basic', kesik: !i })),
    ek: (S, p, X, Y) => {
      const [alt, ust] = enerji[p.secili];
      return S.t(X(83), Y(83 * ust / 1000)-9, String(ust), { c:'b', renk:'clin' })
        + S.t(X(83), Y(83 * alt / 1000)+18, String(alt), { c:'b', renk:'basic' });
    },
    okuma: p => p.secili === 'Yeniden beslenme riski'
      ? 'Risk varsa günlük enerji 10 kcal/kg’a, gerekirse 5 kcal/kg’a düşürülür. [[K3 s. 324]]'
      : `${p.secili === 'Akut faz' ? 'Akut fazda' : 'İyileşmede'} hedef ${enerji[p.secili].join('–')} kcal/kg/gündür. Aynı ağırlıkta iki doğru arasındaki uzaklık günlük enerji aralığını gösterir. [[K3 s. 324]]`,
  });

  VIZ.a21b_enteral = el => SEKIL.sahne(el, {
    vb: [640, 250], vbDar: [368, 250], baslik: 'Enteral üründe protein zincirinin biçimi',
    hareket: true, secenek: secim('Ürün', ['Polimerik', 'Önceden sindirilmiş']),
    ciz: (S, t, p) => {
      const tam = p.secili === 'Polimerik';
      const m = S.w/2;
      let s = '';
      if (tam) {
        // Aynı zincirin iki kıvrımlı bölümü sağda bir ilmekle birleşir.
        const gen = S.dar ? 96 : 155;
        const sol = m-gen, sag = m+gen;
        s += yol(S, `M${sag} 84 C${sag+55} 74 ${sag+46} 140 ${sag+20} 146 Q${sag+8} 152 ${sag} 148`, 'none', 'basic', 5);
        for (const [y, yon] of [ [84, 1], [148, -1] ]) {
          for (let i=0; i<9; i++) {
            const x = sol + 2*gen*i/9, en = 2*gen/9;
            const yuk = yon * (22 + 3*Math.sin(t/2+i/3));
            const on = i % 2 === 0;
            const h = on ? yuk : -yuk;
            s += yol(S, `M${x} ${y} q${en/2} ${2*h} ${en} 0 l0 7 q${-en/2} ${2*h} ${-en} 0 Z`, on ? 'basic' : 'basic-soft', 'basic', 1.3);
          }
        }
        s += yol(S, `M${sol} 84 q-15 0 -18 -13 t-15 -7 M${sol} 148 q-18 20 -29 13`, 'none', 'basic', 4);
      } else {
        for (let i=0; i<6; i++) {
          const x = S.w*(0.20 + (i%3)*0.28), y = 80 + Math.floor(i/3)*68 + 3*Math.sin(t/2+i);
          const n = [5, 3, 1, 4, 1, 1][i];
          const pts = Array.from({length:n}, (_, j) => [x+(j-(n-1)/2)*10, y+5*Math.sin(j*1.6+i)]);
          if (n>1) s += S.cizgi(pts, {renk:'basic', w:5});
          for (const [xx, yy] of pts) {
            s += S.daire(xx, yy, 5.5, {dolgu:'basic-soft', renk:'basic'});
            s += S.daire(xx-1.5, yy-1.6, 1.4, {dolgu:'paper', renk:'paper', w:0.5});
          }
        }
      }
      return s + S.t(S.w/2, 224, tam ? 'Tam protein' : 'Kısa peptitler ve serbest amino asitler', ortala);
    },
    metin: p => p.secili === 'Polimerik'
      ? 'Polimerik ürün proteini diyetteki tam zincir biçiminde içerir. [[K3 s. 326]]'
      : 'Önceden sindirilmiş ürün daha küçük moleküller içerir. Amaç malabsorpsiyonda besin emilimini artırmaktır. [[K3 s. 326]]',
  });
})();
