/* Antikonvülzanlar · K3 s. 289–292 */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const sec = (ad, liste) => ({ id: 'durum', ad, liste: liste.map(d => ({ d, ad: d })) });
  const merkez = { a: 'middle', c: 'b' };
  function yol(S, d, dolgu, kenar = 'none', w = 2) {
    return `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(kenar)}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  }
  function grup(x, y, icerik) {
    return `<g transform="translate(${x} ${y})">${icerik}</g>`;
  }
  function ilac(S, x, y) {
    return grup(x, y, yol(S, 'M-6 -3 L0 -7 L7 -3 L6 5 L0 8 L-6 4 Z', 'clin', 'paper', 1));
  }

  VIZ.a18c_fenitoin = el => SEKIL.sahne(el, {
    baslik: 'Fenitoinin hepatik hidroksilasyonu', vb: [600, 245], vbDar: [360, 245],
    hareket: true, sure: 6, secenek: sec('Plazma düzeyi', ['Terapötik aralık', 'Aralığın hemen üzeri']),
    metin: p => p.durum === 'Terapötik aralık'
      ? 'Fenitoinin terapötik plazma düzeyi 10–20 μg/mL’dir. Bireyler arasında hidroksilasyon hızı değiştiğinden kan düzeyi ölçümü doz ayarında yararlıdır. [[K3 s. 289]]'
      : 'Terapötik aralığın hemen üzerinde hepatik hidroksilasyon doyar. Plazma düzeyi artsa da birim zamanda metabolize edilen miktar sabit kalır. [[K3 s. 289]]',
    ciz(S, t, p) {
      const doygun = p.durum === 'Aralığın hemen üzeri';
      const aralik = S.dar ? 83 : 123;
      let svg = S.t(S.w / 2, 25, 'Fenitoin', { ...merkez, renk: 'clin' });
      for (let i = -1; i <= 1; i++) {
        const x = S.w / 2 + i * aralik;
        const faz = (t / 3 + (i + 1) / 3) % 1;
        const etkin = doygun || i === 0;
        let enzim = yol(S, 'M-33 7 C-39 -8 -24 -28 -11 -21 L-7 -11 Q0 -3 8 -12 L12 -22 C28 -26 41 -6 34 10 Q29 27 11 24 Q0 19 -11 25 Q-28 29 -33 7Z', 'basic-soft', 'basic');
        enzim += yol(S, 'M-24 10 Q-19 17 -12 15 M14 16 Q24 18 28 6', 'none', 'basic', 1);
        svg += grup(x, 139, enzim);
        if (etkin) {
          if (faz < 0.74) svg += ilac(S, x, 48 + 79 * Math.min(1, faz / 0.47));
          else svg += S.daire(x + 19 + 37 * (faz - 0.74), 144 + (faz - 0.74) * 150, 5, { renk: 'ok', dolgu: 'ok-soft' });
        }
        if (doygun) {
          svg += ilac(S, x - 15, 50 + 4 * Math.sin(t + i)) + ilac(S, x + 11, 75 + 4 * Math.cos(t + i));
        }
      }
      return svg + S.t(S.w / 2, 201, 'Hepatik hidroksilasyon', merkez)
        + S.t(S.w / 2, 227, doygun ? 'Kapasite dolu' : '10–20 μg/mL', { ...merkez, renk: 'basic' });
    },
  });

  // Lipit başları ve iki kuyruk, kanalın iki yanında kesilir.
  function zar(S, x, son, y) {
    let svg = '';
    for (; x < son; x += 12) {
      svg += grup(x, y, yol(S, 'M-2 -14 l-2 9 3 5 M2 -14 l2 8 -2 5 M-2 14 l-2 -8 2 -5 M2 14 l2 -8 -2 -4', 'none', 'line', 2)
        + [-17, 17].map(h => S.daire(0, h, 4.4, { dolgu: 'basic-soft', renk: 'basic', w: 1 })).join(''));
    }
    return svg;
  }
  function kanal(S, x, y) {
    const yan = yol(S, 'M-43 -22 C-52 -42 -36 -53 -25 -41 Q-20 -35 -22 -23 Q-23 -12 -12 -5 Q-6 0 -12 12 Q-20 24 -16 34 C-16 46 -34 47 -39 32 Q-46 16 -40 1 Q-35 -12 -43 -22Z', 'basic-soft', 'basic')
      + yol(S, 'M-34 -32 Q-27 -25 -32 -10 T-27 31', 'none', 'basic', 1.3);
    return grup(x, y, yan + '<g transform="scale(-1 1)">' + yan + '</g>');
  }
  VIZ.a18c_mekanizma = el => SEKIL.sahne(el, {
    baslik: 'İnaktif sodyum kanalı ve GABA ile açılan klorür kanalı',
    vb: [600, 250], vbDar: [360, 250], hareket: true, sure: 6,
    secenek: sec('Hedef', ['Na⁺ kanalı', 'GABA / Cl⁻ kanalı']),
    metin: p => p.durum === 'Na⁺ kanalı'
      ? 'Fenitoin muhtemelen inaktif kanalı stabilize ederek yeni aksiyon potansiyellerini önler. Karbamazepinin etkisi benzerdir. [[K3 s. 289]]'
      : 'Benzodiazepinler, GABA’nın klorür kanalını açıcı etkisini güçlendirir. [[K3 s. 291]]',
    ciz(S, t, p) {
      const x = S.w / 2, y = 131, na = p.durum === 'Na⁺ kanalı';
      let svg = zar(S, 14, x - 41, y) + zar(S, x + 47, S.w - 8, y) + kanal(S, x, y);
      if (na) {
        svg += grup(x, y, yol(S, 'M-29 33 C-31 68 -1 64 0 33', 'none', 'basic', 4)
          + yol(S, 'M-12 27 Q0 15 13 26 Q16 37 2 38 Q-10 38 -12 27Z', 'basic', 'basic'));
        svg += ilac(S, x - 20, y + 13);
      } else {
        svg += ilac(S, x - 38, y - 26);
        svg += grup(x + 29, y - 39, yol(S, 'M-7 -4 Q-1 -11 3 -5 L9 1 Q9 7 2 7 L-7 3Z', 'accent', 'paper', 1));
      }
      const fin = na ? y + 10 : 191;
      svg += S.akis([ [x, 53], [x, fin] ], t, { n: na ? 3 : 5, renk: 'accent', r: 4.3, hiz: 1 / 3 });
      return svg + S.t(x, 31, na ? 'Na⁺' : 'Cl⁻', merkez)
        + S.t(18, 85, na ? 'Fenitoin' : 'Benzodiazepin', { c: 'k', renk: 'clin' })
        + S.cizgi([ [S.dar ? 105 : 125, 87], [x - 60, 87], [x - (na ? 20 : 38), y + (na ? 13 : -26)] ], { renk: 'clin', w: 1 })
        + S.t(x, 228, na ? 'İnaktif kanal' : 'GABA ile açılan kanal', merkez);
    },
  });

  VIZ.a18c_yeni = el => SEKIL.grafik(el, {
    baslik: 'Aynı saat ekseninde yarılanma ömrü ve etki süresi', vb: [600, 230], vbDar: [360, 230],
    x: { min: 0, max: 26, ad: 'Süre (saat)', adimlar: [0, 6, 14, 24] },
    y: { min: 0, max: 3, ad: '', adimlar: [] },
    secenek: sec('İlaç', ['Vigabatrin', 'Lamotrijin']),
    ek(S, p, X, Y) {
      function sure(y, saat, ad, renk) {
        return S.t(X(0) + 4, Y(y) - 13, ad, { c: 'b k', renk })
          + S.cizgi([ [X(0), Y(y)], [X(saat), Y(y)] ], { renk, w: 6 })
          + S.daire(X(saat), Y(y), 5, { dolgu: renk, renk });
      }
      return p.durum === 'Vigabatrin'
        ? sure(2.15, 6, 'Yarılanma ömrü', 'basic') + sure(0.85, 24, 'Etki süresi', 'clin')
        : sure(2.15, 14, 'Yarılanma ömrü', 'basic');
    },
    okuma: p => p.durum === 'Vigabatrin'
      ? 'Vigabatrinin eliminasyon yarılanma ömrü 6 saattir. GABA-transaminazı geri dönüşümsüz inhibe ettiği düşünülür ve etkisi 24 saat sürer. [[K3 s. 292]]'
      : 'Lamotrijinin yarılanma ömrü 14 saattir. Konjugasyonla inaktif metabolite dönüşür. [[K3 s. 291]]',
  });

  VIZ.a18c_gaba_preg = el => SEKIL.sahne(el, {
    baslik: 'Gabapentinoidlerin presinaptik hedefi ve sinaptik GABA', vb: [600, 290], vbDar: [360, 290],
    hareket: true, sure: 6, secenek: sec('İlaç', ['Gabapentin', 'Pregabalin']),
    metin: p => p.durum === 'Gabapentin'
      ? 'Gabapentin presinaptik Ca²⁺ kanalının α₂δ alt birimine etki eder. Sinaptik GABA düzeyi artar. [[K3 s. 291]]'
      : 'Pregabalin aynı α₂δ alt birimine bağlanır. Sinaptik GABA düzeyini değiştiriyor gibi görünmez. [[K3 s. 292]]',
    ciz(S, t, p) {
      const x = S.w / 2, gaba = p.durum === 'Gabapentin';
      const uc = yol(S, 'M-48 8 C-46 48 -80 47 -102 80 C-132 129 -101 148 -70 153 C-32 160 36 160 70 153 C108 148 128 118 101 80 C80 48 47 46 47 8', 'basic-soft', 'basic', 2.5);
      const vezikuller = [-62, -13, 42].map((dx, i) => {
        const dy = 87 + (i % 2) * 23;
        return grup(dx, dy, S.daire(0, 0, 13, { dolgu: 'paper', renk: 'basic' })
          + yol(S, 'M-6 -4 l3 2 M3 3 l3 2 M1 -6 l3 2 M-6 4 l3 2', 'none', 'accent', 3));
      }).join('');
      const ca = grup(30, 153, '<g transform="scale(.49)">' + kanal(S, 0, 0) + '</g>'
        + yol(S, 'M11 12 Q17 5 23 10 Q34 9 31 19 Q33 26 23 25 Q13 30 12 22 Q5 19 11 12Z', 'clin-soft', 'clin') + ilac(S, 28, 27));
      let svg = grup(x, 0, uc + vezikuller + ca)
        + yol(S, `M10 232 Q${x} 195 ${S.w - 10} 232 L${S.w - 10} 247 Q${x} 210 10 247 Z`, 'basic-soft', 'basic');
      const sayi = gaba ? 17 : 6;
      for (let i = 0; i < sayi; i++) {
        const dx = -102 + ((i * 47) % 198);
        const dy = 176 + (i * 13) % 30;
        svg += grup(x + dx + 3 * Math.sin(t + i), dy + 2 * Math.cos(t + i), yol(S, 'M-3 -2 L3 2', 'none', 'accent', 4));
      }
      return svg + S.t(x, 42, 'Sinir ucu', merkez)
        + S.t(S.w - 10, 77, 'α₂δ', { a: 'end', c: 'b', renk: 'clin' })
        + S.cizgi([ [S.w - 22, 84], [x + 113, 125], [x + 54, 168] ], { renk: 'clin', w: 1.2 })
        + S.t(x, 275, gaba ? 'Sinaptik GABA artar' : 'Sinaptik GABA benzer kalır', merkez);
    },
  });
})();
