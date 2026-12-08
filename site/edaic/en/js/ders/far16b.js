(function () {
  'use strict';
  const VIZ = window.VIZ;
  const TAU = 2 * Math.PI;
  function model(el, baslik, ad, isimler, ciz, metin) {
    return SEKIL.sahne(el, {
      baslik, vb: [520, 222], vbDar: [360, 222], hareket: true,
      secenek: { id: 'secim', ad, liste: isimler.map(d => ({ d, ad: d })) },
      ciz: (S, t, p) => ciz(S, t, p.secim), metin: p => metin(p.secim)
    });
  }
  function yol(S, d, dolgu, renk = 'none', w = 1.6) {
    return `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  function grup(x, y, svg, donus = '') {
    return `<g transform="translate(${x} ${y}) ${donus}">${svg}</g>`;
  }
  function etiket(S, x, y, metin, renk = 'ink') {
    return S.t(x, y, metin, { a: 'middle', c: 'b', renk });
  }
  // İki yaprakçıkta polar başlar dışa, kuyruklar zarın ortasına bakar.
  function zar(S, sol, sag) {
    let svg = '';
    for (let x = sol; x <= sag; x += 9) {
      for (const yon of [-1, 1]) {
        svg += grup(x, yon * 13, yol(S, 'M-2 0 l-1 5 2 5 M2 0 l1 4 -1 6', 'none', 'muted', 1.1) +
          S.daire(0, 0, 3.6, { dolgu: 'basic-soft', renk: 'basic', w: 1.2 }), 'scale(1 ' + (-yon) + ')');
      }
    }
    return svg;
  }
  function ilac(S, x, y) {
    return grup(x, y, yol(S, 'M-10 -4 L-4 -9 3 -6 9 -7 12 0 5 7 -1 5 -7 8 -12 2Z', 'clin', 'paper'));
  }
  function kanal(S, t, bloke) {
    const duvar = yol(S, 'M-28 -24 Q-17 -32 -9 -23 Q-14 -12 -7 -5 Q-5 0 -8 8 L-11 22 Q-15 32 -25 24 Q-20 12 -27 5 Q-32 -2 -27 -12Z', 'basic-soft', 'basic', 2.2) +
      yol(S, 'M-21 -21 Q-24 -13 -19 -6 T-19 18', 'none', 'basic', 1);
    let svg = zar(S, -71, -32) + zar(S, 34, 71) + duvar + grup(0, 0, duvar, 'scale(-1 1)');
    svg += S.akis([ [-12, -54], [0, -26], [0, bloke ? -10 : 18], [bloke ? 0 : 11, bloke ? -10 : 49] ], t, { renk: 'accent', n: bloke ? 3 : 5, r: 3.6 });
    if (bloke) svg += ilac(S, 0, 0);
    return svg;
  }
  const dokular = {
    L: 'In cardiovascular tissue, slow Ca²⁺ entry through the L-type channel contributes to the plateau phase of the cardiac action potential and triggers Ca²⁺ release from intracellular stores. The antagonist blocks this entry. [[K3 s. 262]]',
    T: 'Entry through the T-type channel continues in the SA node and some vascular smooth muscle. This channel is absent from ventricular myocardium. [[K3 s. 262]]',
    N: 'Ca²⁺ entry through the N-type channel, specific to neurones, continues even in the presence of the antagonist. [[K3 s. 262]]'
  };
  VIZ.a16b_kanal = el => model(el, 'Comparison of Ca²⁺ entry in a membrane cross-section', 'Channel', Object.keys(dokular), (S, t, tip) => {
    const sol = S.w * .25, sag = S.w * .75;
    return etiket(S, sol, 23, 'Before drug') + etiket(S, sag, 23, 'With antagonist present') +
      grup(sol, 112, kanal(S, t, false)) + grup(sag, 112, kanal(S, t, tip === 'L') + (tip === 'L' ? '' : ilac(S, 42, -39))) +
      S.t(9, 58, 'Extracellular', { c: 'k m' }) + S.t(9, 179, 'Cytoplasm', { c: 'k m' }) +
      etiket(S, sol, 207, tip + '-type · Ca²⁺ entry') + etiket(S, sag, 207, tip === 'L' ? 'Entry blocked' : 'Entry continues', 'clin');
  }, tip => dokular[tip]);

  // Enine arter kesitinde düz kas lifleri lümeni çevreler.
  function arter(S, r) {
    let svg = S.daire(0, 0, 49, { dolgu: 'clin-soft', renk: 'clin', w: 2 });
    const orta = (49 + r) / 2;
    for (let i = 0; i < 14; i++) {
      svg += grup(0, 0, grup(0, -orta, yol(S, 'M-8 1 Q-2 -4 8 0 Q2 4 -8 1Z', 'clin')), 'rotate(' + i * 360 / 14 + ')');
    }
    return svg + S.daire(0, 0, r, { dolgu: 'paper', renk: 'basic', w: 2.2 });
  }
  // Kalbin önden şematik kesiti. Uyarı sağ atriyumdaki düğümden septuma ilerler.
  function kalp(S, faz, kasilma, gecikme) {
    const atim = Math.pow(Math.max(0, Math.sin(TAU * (faz - .35))), 2);
    const dis = yol(S, 'M-29 -32 Q-41 -22 -38 -3 C-35 27 -8 42 15 54 Q32 46 41 17 C53 -13 33 -42 15 -36 Q4 -44 -8 -35Z', 'clin-soft', 'clin', 2.3);
    const odacik = d => yol(S, d, 'paper', 'clin', 1.4);
    const damarlar = yol(S, 'M-30 -29 L-33 -50 -22 -52 -18 -31 M-2 -32 Q-6 -64 10 -61 Q24 -61 25 -44 L16 -41 Q17 -53 10 -52 Q4 -50 9 -32Z', 'clin-soft', 'clin');
    const odaciklar = odacik('M-31 -25 Q-19 -38 -7 -25 L-9 -10 Q-19 -5 -32 -10Z') +
      odacik('M6 -26 Q22 -38 33 -18 L31 -10 Q16 -13 6 -8Z') +
      odacik('M-30 -4 Q-20 -8 -11 -6 Q-12 11 6 34 Q-20 21 -30 -4Z') +
      odacik('M0 -5 Q15 -11 30 -4 Q36 17 16 40 Q3 21 0 -5Z');
    const latans = gecikme ? .48 : .31;
    const rota = [ [-27, -24], [-8, -7], [1, 10], [10, 27] ];
    const u = faz < latans ? Math.min(.35, faz * 2) : .35 + .65 * (faz - latans) / (1 - latans);
    const nokta = S.boyunca(rota, u);
    return grup(0, 0, damarlar + dis + odaciklar + S.cizgi(rota, { renk: 'basic', w: 1.6 }) +
      S.daire(-8, -7, 3, { dolgu: 'basic', renk: 'basic' }) +
      S.daire(...nokta, 4, { dolgu: 'accent', renk: 'paper' }), 'scale(' + (1 - atim * kasilma) + ' 1)');
  }
  const yanit = {
    Verapamil: { r: 22, hiz: .73, kas: .045, av: '↑', genis: '↑', metin: 'Verapamil slows the heart, prolongs AV conduction time and reduces contractility. Arterial dilatation is mild. [[K3 s. 262–263]]' },
    'Nifedipine': { r: 35, hiz: 1.18, kas: .13, av: '→ / ↑', genis: '↑↑↑', metin: 'Arterial dilatation is most marked. The animation shows one possible response in which heart rate and contractility increase reflexly while AV conduction time remains unchanged. [[K3 s. 263]]' },
    Diltiazem: { r: 28, hiz: .73, kas: .075, av: '↑', genis: '↑↑', metin: 'AV conduction slows. The reduction in contractility is milder than with verapamil, whereas arterial dilatation is more marked. [[K3 s. 263–264]]' }
  };
  VIZ.a16b_yanit = el => model(el, 'Nodal conduction and arterial lumen', 'Drug', Object.keys(yanit), (S, t, ad) => {
    const v = yanit[ad], x = S.w * .25, y = S.w * .75;
    return etiket(S, x, 23, 'Heart') + etiket(S, y, 23, 'Arterial cross-section') +
      grup(x, 111, kalp(S, (t * v.hiz) % 1, v.kas, ad !== 'Nifedipine')) + grup(y, 111, arter(S, v.r)) +
      etiket(S, x, 198, 'AV conduction time ' + v.av) + etiket(S, y, 198, 'Dilatation ' + v.genis);
  }, ad => yanit[ad].metin);

  function uzunDamar(S, r, t) {
    let svg = '';
    for (const yon of [-1, 1]) {
      const kesit = yol(S, 'M-73 -38 Q0 -41 73 -38 L73 -' + r + ' Q0 -' + (r + 3) + ' -73 -' + r + 'Z', 'clin-soft', 'clin');
      let lif = '';
      for (let x = -55; x < 73; x += 28) lif += grup(x, -(38 + r) / 2 - 1, yol(S, 'M-11 0 Q0 -5 11 0 Q0 4 -11 0Z', 'clin'));
      svg += grup(0, 0, kesit + lif, 'scale(1 ' + yon + ')');
    }
    for (let i = 0; i < 5; i++) {
      const x = -57 + ((i / 5 + t * .23) % 1) * 114;
      svg += grup(x, Math.sin(i * 2) * (r - 6), yol(S, 'M-7 0 C-7 -5 7 -5 7 0 S-7 5 -7 0Z', 'clin-soft', 'clin', 1.2));
    }
    return svg;
  }
  const refleks = {
    'Baseline': 'Compare the arteriolar lumen and heart rhythm before and after hydralazine administration. [[K3 s. 265]]',
    'Hydralazine': 'In the proposed mechanism, cGMP rises and available Ca²⁺ falls. When the arteriole dilates and systemic resistance falls, reflex tachycardia and increased cardiac output follow. [[K3 s. 265]]',
    'Hydralazine + β-blockade': 'While the arteriole stays dilated, β-blockade limits the reflex tachycardia and the rise in cardiac output. [[K3 s. 265]]'
  };
  VIZ.a16b_refleks = el => model(el, 'Effects of hydralazine and β-blockade on the arteriole and the heart', 'State', Object.keys(refleks), (S, t, ad) => {
    const x = S.w * .25, y = S.w * .75, bazal = ad === 'Baseline', hizli = ad === 'Hydralazine';
    return etiket(S, x, 23, 'Arteriole') + etiket(S, y, 23, 'Heart rhythm') +
      grup(x, 111, uzunDamar(S, bazal ? 12 : 25, t)) + grup(y, 111, kalp(S, (t * (hizli ? 1.35 : .86)) % 1, .1, false)) +
      etiket(S, x, 199, bazal ? 'Basal tone' : 'Resistance ↓') +
      etiket(S, y, 199, bazal ? 'Basal rate' : hizli ? 'Reflex tachycardia' : 'Reflex limited');
  }, ad => refleks[ad]);

  function enzim(S, t) {
    const protein = yol(S, 'M-39 -12 C-49 -34 -22 -47 -10 -39 Q1 -48 16 -38 C32 -35 43 -15 31 -6 L17 -15 7 -7 11 7 29 12 C39 31 15 41 -1 35 C-20 49 -45 37 -39 17 Q-50 6 -39 -12Z', 'basic-soft', 'basic', 2.2) +
      yol(S, 'M-32 -14 Q-30 -29 -16 -26 T1 -29 M-25 24 Q-12 15 -1 25', 'none', 'basic', 1.3);
    let molekuller = '';
    for (let i = 0; i < 5; i++) {
      const a = i * .62 - 1.3;
      molekuller += grup(6 + 52 * Math.cos(a) + 2 * Math.sin(t + i), 54 * Math.sin(a),
        yol(S, 'M-4 -2 L0 -5 5 -2 4 3 -1 5 -5 2Z', 'accent-soft', 'accent'));
    }
    return protein + ilac(S, 16, -2) + molekuller;
  }
  function reseptorler(S, t) {
    let svg = zar(S, -72, 72);
    for (const x of [-34, 34]) {
      const reseptor = yol(S, 'M-17 -29 Q-18 -38 -11 -37 L-6 -26 Q0 -21 6 -28 L11 -37 Q19 -39 16 -25 L10 -12 13 8 Q15 23 7 28 Q0 31 -2 22 L-6 12 -10 25 Q-18 21 -13 7 L-11 -10Z', 'basic-soft', 'basic', 2);
      svg += grup(x, 0, reseptor + ilac(S, 0, -31) + grup(-4, -54 + 2 * Math.sin(t), yol(S, 'M-8 -2 Q-4 -10 0 -3 T8 0', 'none', 'accent', 3)));
    }
    return svg + etiket(S, -34, 52, 'ET-A') + etiket(S, 34, 52, 'ET-B');
  }
  VIZ.a16b_pulmoner = el => model(el, 'Drug target and relaxation in pulmonary vascular smooth muscle', 'Drug', ['Sildenafil', 'Bosentan'], (S, t, ad) => {
    const enz = ad === 'Sildenafil', x = S.w * .25, y = S.w * .75;
    return etiket(S, x, 23, enz ? 'Cytoplasm' : 'Cell membrane') + etiket(S, y, 23, 'Pulmonary artery') +
      grup(x, 111, enz ? enzim(S, t) : reseptorler(S, t)) + grup(y, 111, arter(S, 32)) +
      etiket(S, x, 197, enz ? 'PDE5 blockade' : 'ET receptor blockade') + etiket(S, y, 197, 'Smooth muscle relaxes');
  }, ad => ad === 'Sildenafil'
    ? 'Sildenafil blocks PDE5. Breakdown of cGMP, shown as hexagons, falls and its level rises. Smooth muscle relaxes in the pulmonary arteries and corpus cavernosum. [[K3 s. 267]]'
    : 'Bosentan blocks the A and B receptors on the membrane. Endothelin, shown as a wavy line, cannot bind to these receptors. Pulmonary and systemic vascular resistance fall while heart rate does not increase. [[K3 s. 267]]');
})();
