/* β-laktamlar · K3 s. 342–347 */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const secim = (ad, adlar) => ({ id: 'kip', ad, liste: adlar.map(ad => ({ ad: ad === 'Benzilpenisilin' ? 'Bencilpenicilina' : ad, d: ad })) });
  const ortala = { a: 'middle', c: 'b' };
  const yol = (S, d, renk, dolgu = 'none', w = 2) =>
    `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const grup = (x, y, k, ic) => `<g transform="translate(${x} ${y}) scale(${k})">${ic}</g>`;
  const ilerle = t => Math.min(1, Math.max(0, t));

  // Birleşik halkaların ortak kenarı N ile köprübaşındaki karbon arasındadır.
  function cekirdek(S, sef, acik = false) {
    const halka = yol(S, acik ? 'M-48 23V-23H0V23' : 'M-48 23V-23H0V23Z', 'clin', acik ? 'none' : 'clin-soft', 3);
    const komsu = sef ? 'M0 -23L36 -43L70 -24V16L36 42L0 23Z' : 'M0 -23L37 -39L64 0L36 42L0 23Z';
    let s = halka + yol(S, komsu, 'basic', 'basic-soft', 3);
    s += yol(S, 'M-48 21L-68 35M-45 26L-65 40', 'clin');
    s += atom(S, -78, 44, 'O') + atom(S, 0, 23, 'N') + atom(S, 36, sef ? -43 : -39, 'S');
    if (sef) s += yol(S, 'M64 13L36 34', 'basic', 'none', 3);
    return s;
  }
  function atom(S, x, y, ad) {
    return `<g style="paint-order:stroke;stroke:${S.renk('paper')};stroke-width:5px">${S.t(x, y + 5, ad, ortala)}</g>`;
  }
  function enzim(S) {
    return yol(S, 'M-85 29C-99 3 -81 -26 -65 -27C-53 -35 -51 -59 -33 -55C-20 -54 -22 -29 -10 -24Q0 -15 13 -27C23 -39 19 -60 38 -64C63 -70 63 -48 77 -40C106 -20 97 6 83 18Q81 43 50 48C32 66 8 51 -10 57C-37 68 -65 54 -85 29Z', 'basic', 'basic-soft', 3)
      + yol(S, 'M-76 8Q-64 -12 -56 -15M38 -47Q55 -51 64 -32M-53 34Q-31 48 -14 40M27 37Q58 43 69 16', 'basic', 'none', 1.5);
  }
  function duvar(S, x, y, inhibisyon, t) {
    let s = '';
    for (const row of [0, 80]) {
      s += yol(S, 'M-105 ' + row + 'h210', 'basic', 'none', 4);
      for (let i = -3; i <= 3; i++) {
        const px = i * 30;
        s += grup(px, row, 1, yol(S, 'M-15 0l7 -11h14l8 11l-8 11h-14Z', 'basic', i % 2 ? 'paper' : 'basic-soft'));
      }
    }
    for (const px of [-60, 0, 60]) {
      s += grup(px, 0, 1, yol(S, 'M0 11l-5 8l9 7l-5 5M0 69l5 -8l-9 -7l5 -5', 'basic', 'none', 3));
      if (!inhibisyon) s += grup(px, 0, 1, yol(S, 'M-1 31L1 49', 'accent', 'none', 2 + 2 * ilerle(t / 2)));
    }
    return grup(x, y, 1, s);
  }

  VIZ.a23b_pbp = el => SEKIL.sahne(el, {
    baslik: 'Sitio activo de la PBP y enlaces cruzados del peptidoglucano',
    vb: [640, 240], vbDar: [360, 402], hareket: true, sure: 6, dongu: false,
    secenek: secim('Condición', ['Con penicilina', 'Sin fármaco']),
    ciz(S, t, p) {
      const ilac = p.kip === 'Con penicilina', u = ilerle(t / 2.6);
      const x = S.dar ? 180 : 155, y = 141, x2 = S.dar ? 180 : 476, y2 = S.dar ? 270 : 80;
      let s = grup(x, y, 1, enzim(S));
      s += S.t(x, y + 26, 'PBP', ortala);
      s += yol(S, `M${x-49} ${y+8}l9 -12l8 1`, 'accent', 'none', 3);
      s += S.t(x-56,y+25,'Ser',{a:'middle',c:'k', renk:'accent'});
      if (ilac) {
        const k = 0.53, dx = x + 19, dy = y - 18 - (1-u)*61;
        s += grup(dx, dy, k, cekirdek(S, false, u === 1));
        if (u === 1) s += yol(S, `M${dx-48*k} ${dy+23*k}L${x-31} ${y-3}`, 'accent', 'none', 3);
      }
      s += S.t(x, 23, ilac ? 'Penicilina y serina activa' : 'Transpeptidasa libre', ortala);
      s += duvar(S, x2, y2, ilac, t);
      s += S.t(x2, y2 + 114, ilac ? 'Sin nuevo enlace cruzado' : 'Peptidoglucano entrecruzado', ortala);
      return s;
    },
    metin: p => p.kip === 'Sin fármaco'
      ? 'La PBP establece enlaces cruzados entre las cadenas laterales del peptidoglucano. [[K3 s. 343]]'
      : 'El anillo β-lactámico de la penicilina se parece al sustrato natural D-ala-D-ala. Cuando el anillo se abre y se une a la serina activa, la PBP queda inactivada de forma irreversible. [[K3 s. 343]]',
  });

  const yariOmur = { Benzilpenisilin: 0.5, 'Ampicilina': 2 };
  VIZ.a23b_pen_farm = el => SEKIL.grafik(el, {
    baslik: 'Semivida plasmática de las penicilinas', vb: [640, 300], vbDar: [380, 320],
    secenek: secim('Fárm.', Object.keys(yariOmur)),
    x: { min: 0, max: 2, ad: 'Tiempo (h)', adimlar: [0, 0.5, 1, 1.5, 2] },
    y: { min: 0, max: 1, ad: 'Nivel relativo (C/C₀)', adimlar: [0, 0.5, 1] },
    egriler: [{ f: (x, p) => 2 ** (-x / yariOmur[p.kip]), renk: 'clin' }],
    yatay: () => [{ y: 0.5, renk: 'muted' }],
    noktalar: p => [{ x: yariOmur[p.kip], y: 0.5, renk: 'clin' }],
    okuma: p => `Tiempo que tarda la ${p.kip === 'Benzilpenisilin' ? 'bencilpenicilina' : 'ampicilina'} en alcanzar la mitad del nivel inicial: ${p.kip === 'Ampicilina' ? '2 h' : '30 min'}. [[K3 s. 344]]`,
  });

  VIZ.a23b_sef = el => SEKIL.sahne(el, {
    baslik: 'Núcleos de penicilina y cefalosporina', vb: [640, 250], vbDar: [360, 245],
    secenek: secim('Núcleo', ['Cefalosporina', 'Penicilina']),
    ciz(S, t, p) {
      const sef = p.kip === 'Cefalosporina';
      let s = cekirdek(S, sef);
      s += yol(S, 'M-48 -23l-15 -13M36 42l2 17', 'ink');
      s += S.t(-63, -40, sef ? 'R₁–CO–NH' : 'R–CO–NH', { a:'end', c:'b' });
      s += S.t(38, 78, 'COOH', ortala);
      if (sef) s += yol(S, 'M70 16l20 8', 'basic') + S.t(94, 31, 'R₂', {c:'b'});
      else s += yol(S, 'M64 0l18 -15M64 0l21 8', 'basic') + S.t(86, -14, 'CH₃') + S.t(89, 15, 'CH₃');
      return grup(S.w/2 + 10, 108, S.dar ? 1.12 : 1.28, s)
        + S.t(S.w/2, 231, 'β-lactámico + ' + (sef ? 'dihidrotiazina' : 'tiazolidina'), ortala);
    },
    metin: p => p.kip === 'Cefalosporina'
      ? 'En el núcleo de cefem, el β-lactámico se fusiona con un anillo de dihidrotiazina de seis miembros. R₁ y R₂ indican grupos laterales variables. [[K3 s. 343–344]]'
      : 'En la penicilina, el β-lactámico se fusiona con un anillo de tiazolidina de cinco miembros. La cadena lateral acilo determina la sensibilidad al ácido y el espectro de actividad. [[K3 s. 342–343]]',
  });

  VIZ.a23b_karba = el => SEKIL.sahne(el, {
    baslik: 'Dehidropeptidasa renal y cilastatina', vb:[640,255], vbDar:[360,260], hareket:true, sure:7,
    secenek: secim('Fárm.', ['Imipenem', 'Imipenem + cilastatina', 'Meropenem']),
    ciz(S, t, p) {
      const x = S.w/2, y = 158, koruma = p.kip.includes('+'), yikim = p.kip === 'Imipenem';
      const u = ilerle(t/2), v = ilerle((t-2.3)/2.5);
      // İki lob arasındaki yarık substratı veya inhibitörü karşılar.
      const renal = yol(S, 'M-91 9C-99 -15 -83 -32 -72 -39C-61 -52 -46 -71 -28 -60C-18 -52 -21 -30 -9 -23Q0 -16 10 -27C22 -44 15 -64 35 -70C63 -78 90 -49 91 -24C105 1 93 30 67 38C45 56 14 49 -2 43C-24 59 -62 50 -72 37Q-88 29 -91 9Z', 'basic', 'basic-soft', 3)
        + yol(S, 'M-82 6Q-81 -19 -61 -28Q-46 -34 -43 -50M36 -52Q63 -56 70 -32Q74 -21 83 -14M-60 27Q-53 38 -35 38M38 37Q63 38 75 22', 'basic', 'none', 1.6);
      let s = grup(x, y, 1, renal) + S.t(x, y+8, 'Dehidropeptidasa', ortala) + S.t(x,y+29,'renal',ortala);
      if (koruma) s += grup(x, y-41, 1, yol(S, 'M-21 -7q3 15 13 22q12 9 25 -10l3 -13l-12 4l-9 -6Z','warn','warn-soft',3))
        + S.t(x, y-60, 'Cilastatina', ortala);
      const px = x-112+112*u+103*v, py = y-108 + (koruma || !yikim ? 11 : 75)*u - (yikim ? 67 : 5)*v;
      const parcali = yikim && t>2.2;
      s += grup(px,py,0.74,yol(S,parcali ? 'M-27 12v-23h26v23' : 'M-27 12v-23h26v23Z','clin',parcali?'none':'clin-soft',3)
        + yol(S,'M-1 -11l19 -10l16 19l-14 20l-21 -6Z M27 0l-10 13','clin','none',3)
        + yol(S,'M-27 12l-10 9M-24 15l-10 9','clin') + atom(S,-1,12,'N') + atom(S,-43,28,'O'));
      s += S.t(x,24, p.kip === 'Meropenem' ? 'Meropenem' : 'Imipenem',ortala);
      return s + S.t(x,244,yikim ? 'Enzima degrada el fármaco' : 'El fármaco sigue intacto',ortala);
    },
    metin: p => ({
      'Imipenem':'La dehidropeptidasa renal metaboliza el imipenem. [[K3 s. 346]]',
      'Imipenem + cilastatina':'La cilastatina inhibe la dehidropeptidasa renal. Por ello, el imipenem se administra con frecuencia junto con cilastatina. [[K3 s. 346]]',
      'Meropenem':'La dehidropeptidasa renal no metaboliza el meropenem. No se necesita la combinación con cilastatina. [[K3 s. 346]]',
    })[p.kip],
  });

  VIZ.a23b_alerji = el => SEKIL.adim(el, {
    baslik:'Reacciones a la penicilina según la anamnesis', vb:[640,335], vbDar:[380,335], oto:false,
    adimlar:[
      {ad:'Anafilaxia', metin:'Una historia de anafilaxia sugiere una reacción mediada por IgE. [[K3 s. 347]]'},
      {ad:'Stevens–Johnson', metin:'El síndrome de Stevens–Johnson es una reacción grave que se valora por separado de la anafilaxia mediada por IgE. [[K3 s. 347]]'},
      {ad:'Náuseas / diarrea', metin:'Las náuseas o la diarrea aisladas pueden ser un efecto adverso referido como alergia. [[K3 s. 347]]'},
    ],
    ortak(S,i) {
      const x = S.dar ? 108 : 172, r = S.dar ? 78 : 102, son = S.dar ? 306 : 490;
      function karar(y,ad) {
        return yol(S,`M${x-r} ${y}l${r} -38l${r} 38l-${r} 38Z`,'basic','basic-soft') + S.t(x,y+4,ad,ortala);
      }
      function dal(y,aktif,ad) {
        const renk = aktif ? 'accent' : 'muted';
        return S.ok([ [x+r+3,y], [son-67,y] ],{renk})
          + S.t((x+r+son-67)/2,y-7,'Sí',{a:'middle',c:'k',renk})
          + S.kutu(son-64,y-27,128,54,{yazi:ad,renk,dolgu:aktif?'accent-soft':'paper',lh:18});
      }
      function asagi(y,aktif) {
        const renk = aktif?'accent':'muted';
        return S.ok([ [x,y], [x,y+46] ],{renk}) + S.t(x+9,y+25,'No',{c:'k',renk});
      }
      return karar(51,'¿Anafilaxia?') + dal(51,i===0,['¿Reacción mediada','por IgE?'])
        + asagi(91,i>0) + karar(178,'¿Otra reacción grave?')
        + dal(178,i===1,['Distinga la reacción','grave'])
        + asagi(218,i===2) + S.kutu(x-89,270,178,51,{yazi:['Si hay náuseas o diarrea,','¿es un efecto adverso?'],renk:i===2?'accent':'muted',dolgu:i===2?'accent-soft':'paper',lh:18});
    },
  });
})();
