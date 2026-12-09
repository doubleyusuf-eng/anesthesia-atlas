/* Antidepresanlar · K3 s. 285–288. */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = { a: 'middle', c: 'b' };
  const secim = (ad, adlar) => ({ id: 'durum', ad, liste: adlar.map(ad => ({ d: ad, ad })) });
  const yol = (S, d, dolgu, renk, w = 2) =>
    `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const tasi = (x, y, svg, olcek = 1) => `<g transform="translate(${x} ${y}) scale(${olcek})">${svg}</g>`;
  const kesit = (S, svg) => tasi(S.dar ? 0 : 95, 0, svg, S.dar ? 1 : 1.25);
  const nokta = (S, x, y, r, renk) => S.daire(x, y, r, { dolgu: renk, renk: 'paper', w: 1 });
  function vezikul(S, x, y, olcek = 1) {
    return tasi(x, y, S.daire(0, 0, 12, { dolgu: 'paper', renk: 'basic', w: 2 })
      + nokta(S, -4, -3, 3, 'accent') + nokta(S, 4, -2, 3, 'accent') + nokta(S, 0, 5, 3, 'accent'), olcek);
  }
  // İki lob arasındaki oluk taşıyıcının geçiş yoludur.
  function tasiyici(S, x, y) {
    return tasi(x, y, yol(S, 'M-12 -13 Q-18 -10 -14 1 L-12 12 Q-7 18 -3 9 L-4 0 Q-1 -12 -6 -14 Z M13 -13 Q19 -8 14 2 L12 12 Q8 17 4 9 L5 0 Q1 -11 7 -14 Z', 'basic', 'basic'));
  }
  function enzim(S, x, y) {
    return tasi(x, y, yol(S, 'M-16 -5 Q-21 6 -12 13 Q-6 20 5 15 Q18 17 20 4 Q22 -6 13 -11 L7 -3 Q2 1 -3 -7 L-5 -13 Q-12 -14 -16 -5Z', 'basic-soft', 'basic'));
  }
  function blok(S, x, y) {
    return tasi(x, y, yol(S, 'M-9 -4 L-3 -9 L8 -6 L10 1 L4 7 L-7 5 Z', 'clin', 'paper'));
  }
  function tanim(S, x, y, ad, hedef) {
    const basY = hedef[1] < y ? y - 15 : y + 5;
    return S.cizgi([ [x, basY], hedef ], { renk: 'muted', w: 1 })
      + S.t(x, y, ad, { ...orta, c: 'k b' });
  }

  const sinapsMetni = {
    TCA: 'TCAs competitively block the reuptake of both noradrenaline (NA) and serotonin (5-HT). [[K3 s. 285]]',
    SSRI: 'SSRIs selectively block serotonin reuptake. [[K3 s. 286]]',
    MAOI: 'Presynaptic MAO inhibition reduces deamination of amines and raises their levels. [[K3 s. 287]]',
    'Mianserin': 'Presynaptic α₂ blockade reduces negative feedback. The amount of synaptic transmitter increases. [[K3 s. 288]]',
  };
  VIZ.a18b_sinaps = el => SEKIL.sahne(el, {
    baslik: 'Drug targets at the monoaminergic terminal', vb: [640, 307], vbDar: [360, 246], hareket: true,
    secenek: secim('Drug class', Object.keys(sinapsMetni)), metin: p => sinapsMetni[p.durum],
    ciz(S, t, { durum }) {
      let s = yol(S, 'M124 12 L124 36 C121 56 66 54 55 91 C42 125 74 143 130 143 L158 143 C168 143 164 126 175 124 Q189 122 188 136 Q190 144 202 144 C267 146 313 138 311 101 C307 62 241 59 232 37 L232 12', 'basic-soft', 'basic');
      s += yol(S, 'M40 210 Q98 189 160 195 T320 199 L320 222 Q237 215 161 215 T40 229Z', 'accent-soft', 'accent');
      s += vezikul(S, 150, 99) + vezikul(S, 203, 94, .83);
      s += enzim(S, 103, 97) + tasiyici(S, 111, 142) + tasiyici(S, 246, 144);
      s += yol(S, 'M279 139 L278 151 Q279 161 289 157 L296 150 M285 140 L285 150 L291 145', 'none', 'basic', 4);
      for (const x of [112, 177, 244]) {
        s += tasi(x, 195, yol(S, 'M-11 -8 Q-5 -9 -4 -2 Q0 3 4 -2 Q7 -10 11 -8 L8 8 Q1 13 -8 8Z', 'accent', 'accent'));
      }
      s += tanim(S, 67, 49, 'MAO', [96, 80]) + tanim(S, 292, 61, 'α₂', [287, 135]);
      s += tanim(S, 62, 171, 'NA', [98, 150]) + tanim(S, 305, 178, '5-HT', [259, 151]);
      s += S.t(178, 40, 'Axon terminal', orta) + S.t(180, 240, 'Postsynaptic membrane', orta);
      s += S.akis([ [179, 131], [177, 165], [180, 188] ], t, { renk: 'accent', n: durum === 'Mianserin' ? 7 : 3, r: 3.4, hiz: .33 });
      for (const [x, kapali] of [ [111, durum === 'TCA'], [246, durum === 'TCA' || durum === 'SSRI'] ]) {
        const yon = x < 180 ? 1 : -1;
        const akis = [ [x + yon * 41, 183], [x + yon * 10, 171], [x, 153] ];
        if (!kapali) akis.push([x, 128], [x - yon * 9, 121]);
        s += S.akis(akis, t, { renk: 'accent', n: kapali ? 5 : 3, r: 3.5, hiz: .29 });
        if (kapali) s += blok(S, x, 154);
      }
      if (durum === 'MAOI') s += blok(S, 104, 89);
      if (durum === 'Mianserin') s += blok(S, 288, 157);
      return kesit(S, s);
    },
  });

  const sureler = { '0,10 s': .10, '0,16 s': .16 };
  // Normalize Q, R ve S dönüm noktaları. Zaman ölçeği seçilen K3 eşiğine bağlıdır.
  const qrs = [ [0, 0], [.13, -.12], [.33, .87], [.41, 1], [.65, -.29], [.79, -.15], [1, 0] ];
  function genlik(x, sure) {
    const u = x / sure;
    if (u <= 0 || u >= 1) return 0;
    const i = qrs.findIndex(p => p[0] >= u);
    const [a, b] = qrs.slice(i - 1, i + 1);
    return a[1] + (b[1] - a[1]) * (u - a[0]) / (b[0] - a[0]);
  }
  VIZ.a18b_qrs = el => SEKIL.grafik(el, {
    baslik: 'Two QRS thresholds on the same time scale', vb: [640, 252], vbDar: [360, 249],
    secenek: secim('Threshold', Object.keys(sureler)),
    x: { min: -.03, max: .20, ad: 'Time from QRS onset (s)', adimlar: [0, .10, .16] },
    y: { min: -.55, max: 1.4, ad: 'ECG amplitude (schematic)' },
    egriler: [{ f: (x, p) => genlik(x, sureler[p.durum]), renk: 'basic' }],
    bolgeler: p => [{ x1: 0, x2: sureler[p.durum], renk: 'basic-soft' }],
    ek(S, p, X, Y) {
      const d = sureler[p.durum], y = Y(1.21);
      return S.cizgi([ [X(0), y + 6], [X(0), y], [X(d), y], [X(d), y + 6] ], { renk: 'basic' })
        + S.t(X(d / 2), y - 5, p.durum, orta);
    },
    okuma: p => p.durum === '0,10 s' ? 'A QRS duration above 0.10 seconds is associated with seizures. [[K3 s. 286]]'
      : 'When QRS duration exceeds 0.16 seconds, ventricular arrhythmias are more likely. [[K3 s. 285–286]]',
  });

  VIZ.a18b_serotonin = el => SEKIL.sahne(el, {
    baslik: 'Serotonin reuptake and intracellular deamination', vb: [640, 252], vbDar: [360, 202], hareket: true,
    secenek: secim('Drug action', ['No drug', 'SSRI', 'SSRI + MAOI']),
    metin: p => ({
      'No drug': 'Serotonin can be taken back up into the neuron. Presynaptic MAO-A deaminates serotonin. [[K3 s. 286–287]]',
      SSRI: 'The SSRI blocks serotonin reuptake at the membrane. [[K3 s. 286]]',
      'SSRI + MAOI': 'The SSRI reduces reuptake and the MAOI reduces intracellular breakdown. This is the combination most often associated with serotonin syndrome. [[K3 s. 286–287]]',
    })[p.durum],
    ciz(S, t, { durum }) {
      const geri = durum === 'No drug', yikim = durum !== 'SSRI + MAOI';
      let s = yol(S, 'M128 32 Q96 64 117 111 T119 175 H347 V32Z', 'basic-soft', 'none');
      s += yol(S, 'M128 32 Q96 64 117 111 T119 175 M136 32 Q104 64 125 111 T127 175', 'none', 'basic', 2);
      s += S.t(59, 22, 'Synaptic cleft', { ...orta, c: 'k b' }) + S.t(240, 22, 'Presynaptic terminal', orta);
      s += tasi(115, 102, '<g transform="rotate(90)">' + tasiyici(S, 0, 0) + '</g>');
      s += S.t(54, 73, '5-HT', orta) + S.t(172, 188, 'Reuptake', orta);
      s += S.cizgi([ [149, 172], [121, 121] ], { renk: 'muted', w: 1 });
      s += tasi(252, 100, '<g transform="rotate(-90)">' + enzim(S, 0, 0) + '</g>', 1.3);
      s += tanim(S, 267, 65, 'MAO-A', [257, 78]);
      s += S.akis(geri ? [ [27, 102], [105, 102], [166, 102] ] : [ [29, 118], [83, 106], [98, 102] ], t, { n: geri ? 3 : 5, r: 4, renk: 'accent', hiz: .3 });
      s += S.akis([ [177, 113], [209, 103], [231, 101] ], t, { n: yikim ? 2 : 4, renk: 'accent', r: 4 });
      if (yikim) s += S.akis([ [274, 103], [299, 112], [329, 117] ], t, { renk: 'muted', r: 2.6, n: 3 });
      if (!geri) s += blok(S, 101, 102);
      if (!yikim) s += blok(S, 234, 100);
      return kesit(S, s);
    },
  });

  VIZ.a18b_maoi = el => SEKIL.adim(el, {
    baslik: 'Vasopressor choice during emergency surgery in a patient taking an MAOI', vb: [640, 264], vbDar: [360, 264], oto: false,
    adimlar: [
      { ad: 'Indirectly acting', metin: 'Indirectly acting amines such as ephedrine are largely metabolised by MAO. With an MAOI, excessive hypertension and arrhythmia may develop. [[K3 s. 288]]' },
      { ad: 'Directly acting', metin: 'Directly acting agents are also metabolised by COMT. If support is required, they must be used with extreme caution, bearing in mind the risk of excessive hypertension. [[K3 s. 288]]' },
    ],
    ortak(S, i) {
      const cx = S.w / 2;
      let s = S.t(cx, 23, 'Cardiovascular support needed', orta);
      s += S.ok([ [cx, 32], [cx, 55] ], { renk: 'muted' });
      s += yol(S, `M${cx} 56 l95 48 -95 48 -95 -48 Z`, 'basic-soft', 'basic');
      s += S.t(cx, 101, ['Is the agent', 'directly acting?'], orta);
      for (const [k, yon, ad, sonuc, renk] of [
        [0, -1, 'No', ['Avoid indirect agents', 'do not give'], 'crit'],
        [1, 1, 'Yes', ['Use a directly acting agent', 'with caution'], 'clin'],
      ]) {
        const x = cx + yon * (S.dar ? 101 : 156);
        s += S.ok([ [cx + yon * 95, 104], [x, 104], [x, 193] ], { renk, w: k === i ? 3 : 1.5 });
        s += S.t(x + yon * 9, 162, ad, { a: yon < 0 ? 'end' : 'start', renk, c: 'b' });
        s += S.kutu(x - 78, 197, 156, 53, { yazi: sonuc, dolgu: k === i ? renk + '-soft' : 'paper', renk, w: k === i ? 3 : 1 });
      }
      return s;
    },
  });

  VIZ.a18b_lityum = el => SEKIL.sahne(el, {
    baslik: 'Vesicular transmitter release in the presence of lithium', vb: [640, 244], vbDar: [360, 196], hareket: true,
    secenek: secim('Compare', ['With lithium', 'Without lithium']),
    metin: p => p.durum === 'With lithium'
      ? 'Lithium mimics Na⁺ in excitable cells. Neurotransmitter release is reduced. [[K3 s. 288]]'
      : 'The comparison shows transmitter release without the inhibitory effect of lithium. [[K3 s. 288]]',
    ciz(S, t, { durum }) {
      const li = durum === 'With lithium';
      let s = yol(S, 'M12 22 Q76 16 148 23 T348 20 V102 Q270 111 204 104 C174 102 195 77 177 76 C159 75 177 102 152 105 Q79 111 12 103Z', 'basic-soft', 'basic');
      s += S.t(92, 53, 'Nerve terminal', orta);
      s += vezikul(S, 130, 73) + vezikul(S, 206, 57) + vezikul(S, 246, 79, .83);
      s += S.t(300, 59, li ? 'Li⁺' : 'Na⁺', { ...orta, renk: li ? 'clin' : 'basic' });
      s += tanim(S, 76, 94, 'Vesicle', [114, 72]);
      const n = li ? 3 : 11;
      for (let k = 0; k < n; k++) {
        const u = (t * .26 + (k + .5) / n) % 1;
        const x = 177 + Math.sin(k * 2.4 + 1) * u * 77;
        s += nokta(S, x, 87 + u * 67, 3.8, 'accent');
      }
      s += S.t(180, 182, li ? 'Transmitter release reduced' : 'Transmitter release', orta);
      return kesit(S, s);
    },
  });
})();
