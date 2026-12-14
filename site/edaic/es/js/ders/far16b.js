(function () {
  'use strict';
  const VIZ = window.VIZ;
  const TAU = 2 * Math.PI;
  function model(el, baslik, ad, isimler, ciz, metin) {
    return SEKIL.sahne(el, {
      baslik, vb: [520, 222], vbDar: [360, 222], hareket: true,
      secenek: { id: 'secim', ad, liste: isimler.map(d => ({ d, ad: d === 'Verapamil' ? 'Verapamilo' : d })) },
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
    L: 'En el tejido cardiovascular, la entrada lenta de Ca²⁺ por el canal de tipo L contribuye a la meseta cardíaca y desencadena la liberación de Ca²⁺ desde el interior de la célula. El antagonista bloquea esta entrada. [[K3 s. 262]]',
    T: 'En el nódulo SA y en algunos músculos lisos vasculares la entrada continúa por el canal de tipo T. Este canal no se encuentra en el miocardio ventricular. [[K3 s. 262]]',
    N: 'La entrada de Ca²⁺ por el canal de tipo N, propio de las células nerviosas, continúa incluso en presencia del antagonista. [[K3 s. 262]]'
  };
  VIZ.a16b_kanal = el => model(el, 'Comparación de la entrada de Ca²⁺ en un corte de membrana', 'Canal', Object.keys(dokular), (S, t, tip) => {
    const sol = S.w * .25, sag = S.w * .75;
    return etiket(S, sol, 23, 'Antes del fármaco') + etiket(S, sag, 23, 'Con antagonista') +
      grup(sol, 112, kanal(S, t, false)) + grup(sag, 112, kanal(S, t, tip === 'L') + (tip === 'L' ? '' : ilac(S, 42, -39))) +
      S.t(9, 58, 'Extracelular', { c: 'k m' }) + S.t(9, 179, 'Citoplasma', { c: 'k m' }) +
      etiket(S, sol, 207, 'Tipo ' + tip + ' · entrada de Ca²⁺') + etiket(S, sag, 207, tip === 'L' ? 'Entrada bloqueada' : 'La entrada continúa', 'clin');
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
    Verapamil: { r: 22, hiz: .73, kas: .045, av: '↑', genis: '↑', metin: 'El verapamilo reduce la frecuencia cardíaca, alarga el tiempo de conducción AV y reduce la contractilidad. La dilatación arterial es leve. [[K3 s. 262–263]]' },
    'Nifedipino': { r: 35, hiz: 1.18, kas: .13, av: '→ / ↑', genis: '↑↑↑', metin: 'La dilatación arterial es la más marcada. La animación muestra la posibilidad de que la frecuencia cardíaca y la contracción aumenten de forma refleja y de que el tiempo de conducción AV se mantenga igual. [[K3 s. 263]]' },
    Diltiazem: { r: 28, hiz: .73, kas: .075, av: '↑', genis: '↑↑', metin: 'La conducción AV se enlentece. La reducción de la contractilidad es más leve que con el verapamilo, mientras que la dilatación arterial es más marcada. [[K3 s. 263–264]]' }
  };
  VIZ.a16b_yanit = el => model(el, 'Conducción nodal y luz arterial', 'Fármaco', Object.keys(yanit), (S, t, ad) => {
    const v = yanit[ad], x = S.w * .25, y = S.w * .75;
    return etiket(S, x, 23, 'Corazón') + etiket(S, y, 23, 'Corte arterial') +
      grup(x, 111, kalp(S, (t * v.hiz) % 1, v.kas, ad !== 'Nifedipino')) + grup(y, 111, arter(S, v.r)) +
      etiket(S, x, 198, 'Tiempo de conducción AV ' + v.av) + etiket(S, y, 198, 'Dilatación ' + v.genis);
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
    'Basal': 'Compare la luz de la arteriola y el ritmo cardíaco antes y después de administrar hidralazina. [[K3 s. 265]]',
    'Hidralazina': 'En el mecanismo propuesto, el GMPc aumenta y el Ca²⁺ disponible disminuye. Cuando la arteriola se dilata y la resistencia sistémica baja, aparecen taquicardia refleja y aumento del gasto cardíaco. [[K3 s. 265]]',
    'Hidralazina + bloqueo β': 'Mientras la arteriola permanece dilatada, el bloqueo β limita la taquicardia refleja y el aumento del gasto cardíaco. [[K3 s. 265]]'
  };
  VIZ.a16b_refleks = el => model(el, 'Efectos de la hidralazina y del bloqueo β en el vaso y el corazón', 'Situación', Object.keys(refleks), (S, t, ad) => {
    const x = S.w * .25, y = S.w * .75, bazal = ad === 'Basal', hizli = ad === 'Hidralazina';
    return etiket(S, x, 23, 'Arteriola') + etiket(S, y, 23, 'Ritmo cardíaco') +
      grup(x, 111, uzunDamar(S, bazal ? 12 : 25, t)) + grup(y, 111, kalp(S, (t * (hizli ? 1.35 : .86)) % 1, .1, false)) +
      etiket(S, x, 199, bazal ? 'Tono basal' : 'Resistencia ↓') +
      etiket(S, y, 199, bazal ? 'FC basal' : hizli ? 'Taquicardia refleja' : 'Reflejo limitado');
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
  VIZ.a16b_pulmoner = el => model(el, 'Diana farmacológica y relajación en el músculo liso vascular pulmonar', 'Fármaco', ['Sildenafilo', 'Bosentán'], (S, t, ad) => {
    const enz = ad === 'Sildenafilo', x = S.w * .25, y = S.w * .75;
    return etiket(S, x, 23, enz ? 'Citoplasma' : 'Membrana celular') + etiket(S, y, 23, 'Arteria pulmonar') +
      grup(x, 111, enz ? enzim(S, t) : reseptorler(S, t)) + grup(y, 111, arter(S, 32)) +
      etiket(S, x, 197, enz ? 'Bloqueo de PDE5' : 'Bloqueo de receptores ET') + etiket(S, y, 197, 'El músculo liso se relaja');
  }, ad => ad === 'Sildenafilo'
    ? 'El sildenafilo bloquea la PDE5. La degradación del GMPc, representado con hexágonos, disminuye y su nivel aumenta. El músculo liso se relaja en las arterias pulmonares y en el cuerpo cavernoso. [[K3 s. 267]]'
    : 'El bosentán bloquea los receptores A y B de la membrana. La endotelina, representada con la línea ondulada, no puede unirse a estos receptores. Las resistencias vasculares pulmonar y sistémica disminuyen sin que aumente la frecuencia cardíaca. [[K3 s. 267]]');
})();
