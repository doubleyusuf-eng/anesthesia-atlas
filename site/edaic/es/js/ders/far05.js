(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = { a: 'middle', c: 'b' };
  function secim(ad, liste) {
    return { id: 'durum', ad, liste: liste.map(([d, ad]) => ({ d, ad })) };
  }
  function grup(x, y, icerik, olcek = 1) {
    return `<g transform="translate(${x} ${y}) scale(${olcek})">${icerik}</g>`;
  }
  function yol(S, d, renk, dolgu = 'none', w = 2) {
    return `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  }

  VIZ.a05_ph = el => SEKIL.sahne(el, {
    baslik: 'Formas del midazolam con el anillo abierto y cerrado',
    vb: [640, 310], vbDar: [360, 310],
    secenek: secim('Medio', [ ['asit', 'pH 4'], ['fizyolojik', 'pH 7,4'] ]),
    ciz(S, t, p) {
      const kapali = p.durum === 'fizyolojik';
      // Merkezdeki diazepin, solda benzen ve üstte imidazol ile birer kenar paylaşır.
      const iskelet = yol(S, 'M142 152 L128 119 L91 114 L68 143 L82 176 L119 181 Z M137 148 L126 125 M90 121 L74 142 M86 171 L117 175 M68 143 L48 140', 'ink') +
        yol(S, 'M128 119 L147 94 L185 88 L212 110 M142 152 L178 166 L177 193', 'ink') +
        yol(S, 'M147 94 L134 62 L160 42 L189 59 L185 88 M141 62 L159 48 M182 63 L179 83 M134 62 L105 52', 'ink') +
        yol(S, 'M177 193 L208 210 L208 245 L177 263 L146 245 L146 210 Z M178 200 L202 213 M202 241 L177 256 M152 241 L152 213 M146 210 L128 199', 'ink');
      const liaison = kapali
        ? 'M212 110 L211 143 L178 166 M203 142 L178 159'
        : 'M212 110 L239 108 M178 166 L194 143 M184 168 L200 146';
      function atome(x, y, s, renk = 'ink') {
        return `<g class="a05-atom">${S.t(x, y + 5, s, { ...orta, renk })}</g>`;
      }
      const model = iskelet + yol(S, liaison, 'accent', 'none', 3) +
        atome(147, 94, 'N') + atome(160, 42, 'N') + atome(38, 139, 'Cl') + atome(122, 196, 'F') +
        (kapali ? atome(211, 143, 'N', 'accent') : atome(254, 108, 'NH₃⁺', 'accent') + atome(200, 140, 'O', 'accent'));
      return grup(S.w / 2 - 145, -12, model) +
        S.t(S.w / 2, 289, kapali ? 'Anillo cerrado · soluble en lípidos' : 'Anillo abierto · ionizado', orta);
    },
    metin: p => p.durum === 'asit'
      ? 'A pH 4, el anillo está abierto y el midazolam está ionizado en la solución. [[K3 s. 46]]'
      : 'A pH 7,4 se cierra el anillo de siete miembros. La forma no ionizada atraviesa con más facilidad la barrera hematoencefálica. [[K3 s. 46]]'
  });

  const izomerler = [
    { d: 'tt', ad: 'trans-trans', pay: 58 }, { d: 'ct', ad: 'cis-trans', pay: 36 },
    { d: 'cc', ad: 'cis-cis', pay: 6 }
  ];
  function halka(S, x, cis) {
    // İki komşu konumdaki gruplar, halka yüzünün üstüne veya altına uzanır.
    const yuz = yol(S, 'M-56 0 L-27 -20 L28 -20 L56 0 L27 21 L-27 21 Z', 'basic', 'basic-soft') +
      yol(S, 'M-56 0 L-27 21 L27 21 L56 0', 'basic', 'none', 4);
    const sol = yol(S, 'M-27 21 L-35 -29 L-25 -29 Z', 'accent', 'accent');
    const sag = cis ? yol(S, 'M27 21 L23 -29 L33 -29 Z', 'clin', 'clin') :
      Array.from({ length: 7 }, (_, i) => yol(S, `M${27-i*.7} ${25+i*6} h${1+i*1.4}`, 'clin')).join('');
    return grup(x, 103, yuz + sol + sag +
      S.t(-30, -36, 'A', { ...orta, renk: 'accent' }) +
      S.t(28, cis ? -36 : 84, 'B', { ...orta, renk: 'clin' }));
  }
  VIZ.a05_halka = el => SEKIL.sahne(el, {
    baslik: 'Caras del anillo y proporciones de los isómeros del mivacurio',
    vb: [640, 296], vbDar: [360, 296],
    secenek: secim('Isómero', izomerler.map(z => [z.d, z.ad])),
    ciz(S, t, p) {
      const z = izomerler.find(v => v.d === p.durum);
      const sol = S.w * .26, sag = S.w - sol;
      const w = S.w - 58;
      let bas = 29;
      const serit = izomerler.map(v => {
        const en = w * v.pay / 100;
        const renk = v === z ? 'accent' : 'line';
        const parca = `<rect x="${bas}" y="247" width="${en}" height="13" fill="${S.renk(renk)}" stroke="${S.renk('paper')}"/>`;
        bas += en;
        return parca;
      }).join('');
      return halka(S, sol, p.durum !== 'tt') + halka(S, sag, p.durum === 'cc') +
        S.t(sol, 28, z.ad.split('-')[0], orta) + S.t(sag, 28, z.ad.split('-')[1], orta) +
        S.t(S.w / 2, 237, 'Parte de la mezcla', orta) + serit +
        S.t(S.w / 2, 285, z.ad + ' · ' + z.pay+'\x25', { ...orta, renk: 'accent' });
    },
    metin: p => ({
      tt: 'En ambos anillos, A y B están en caras opuestas. [[K3 s. 47]]',
      ct: 'A la izquierda, A y B están en la misma cara; a la derecha, en caras opuestas. [[K3 s. 47]]',
      cc: 'En ambos anillos, A y B se extienden hacia la misma cara. [[K3 s. 47]]'
    })[p.durum]
  });

  const renkler = ['accent', 'basic', 'clin', 'muted'];
  function kure(S, x, y, r, renk, yazi) {
    return S.daire(x, y, r, { dolgu: renk === 'muted' ? 'paper' : renk + '-soft', renk, w: 2.6 }) +
      (yazi ? S.t(x, y + 5, yazi, orta) : '');
  }
  VIZ.a05_yon = el => SEKIL.sahne(el, {
    baslik: 'Los cuatro enlaces de un centro quiral y su orden de prioridad',
    vb: [640, 313], vbDar: [360, 313], hareket: true, sure: 8,
    secenek: secim('Forma', [ ['R', 'R (rectus)'], ['S', 'S (sinister)'] ]),
    ciz(S, t, p) {
      const yon = p.durum === 'R' ? 1 : -1;
      // Ortografik izdüşüm. Hafif eğim arka grubu merkezin arkasından görünür kılar.
      const egim = .53 + .14 * Math.sin(t * Math.PI / 4);
      const arka = [0, -93 * Math.sin(egim)];
      // Ekran düzleminde sabit bir dönüş uygula.
      const cevir = ([x, y]) => [x * .866 - y * .5, x * .5 + y * .866];
      // Ön üçgen ile arka bağın aynı doğrultuda görünmemesi için bakış azimutunu değiştir.
      const on = [0, 1, 2].map(i => {
        const aci = i * Math.PI * 2 / 3 + .53;
        return cevir([yon * 87 * Math.sin(aci), -87 * Math.cos(aci) * Math.cos(egim) + 31 * Math.sin(egim)]);
      });
      const geri = cevir(arka);
      const yuzler = on.map((n, i) => {
        const yuz = [geri, n, on[(i + 1) % on.length], geri];
        return `<g opacity=".14">${S.cizgi(yuz, { renk: 'basic', dolgu: 'basic-soft', w: 1.3 })}</g>`;
      }).join('');
      const govde = yuzler + S.cizgi([ [0, 0], geri ], { renk: 'muted', kesik: true }) +
        kure(S, ...geri, 13, 'muted', '4') +
        on.map((n, i) => S.cizgi([ [0, 0], n ], { renk: renkler[i], w: 5 })).join('') +
        S.daire(0, 0, 11, { dolgu: 'paper', renk: 'ink' }) +
        on.map((n, i) => kure(S, ...n, 17, renkler[i], String(i + 1))).join('');
      const aci0 = Math.atan2(on[0][1], on[0][0]);
      const yay = Array.from({ length: 49 }, (_, i) => {
        const a = aci0 + yon * i / 48 * Math.PI * 1.36;
        return [113 * Math.cos(a), 113 * Math.sin(a)];
      });
      return grup(S.w / 2, 130, S.ok(yay, { renk: 'accent' }) +
        S.akis(yay, t, { n: 1, hiz: .27, renk: 'accent' }) + govde) +
        S.t(S.w / 2, 273, '1 → 2 → 3 · ' + (yon === 1 ? 'sentido horario' : 'sentido antihorario'), orta) +
        S.t(S.w / 2, 299, '4 · menor prioridad, detrás', { a: 'middle', renk: 'muted' });
    },
    metin: p => 'Con el grupo de menor prioridad detrás, siga los otros tres grupos según el número atómico decreciente. ' +
      (p.durum === 'R' ? 'El sentido horario indica la disposición R.' : 'El sentido antihorario indica la disposición S.') + ' [[K3 s. 48–49]]'
  });

  function kiralSimge(S, x, y, sag) {
    const yon = sag ? 1 : -1;
    const c = sag ? 'clin' : 'basic';
    const govde = yol(S, 'M0 0 L0 -16 M0 0 L-14 10 M0 0 L9 14 L16 9 Z', c, c) +
      yol(S, 'M2 -3 l2 2 M5 -7 l4 3 M9 -12 l5 4', c);
    return grup(x, y, `<g transform="scale(${yon} 1)">${govde}</g>`);
  }
  VIZ.a05_karisim = el => SEKIL.sahne(el, {
    baslik: 'Enantiómeros de la bupivacaína en una muestra de solución',
    vb: [640, 240], vbDar: [360, 240],
    secenek: secim('Preparado', [ ['rasemik', 'Bupivacaína racémica'], ['saf', 'Levobupivacaína'] ]),
    ciz(S, t, p) {
      const rasemik = p.durum === 'rasemik';
      const kap = yol(S, 'M-129 24 L-129 146 Q-129 163 -112 163 H112 Q129 163 129 146 V24', 'muted') +
        yol(S, 'M-123 53 Q-110 61 -89 59 H89 Q112 61 123 53 V146 Q123 157 112 157 H-112 Q-123 157 -123 146 Z', 'basic', 'basic-soft', 1.4);
      const simgeler = Array.from({ length: 8 }, (_, i) => {
        const sutun = i % 4, satir = Math.floor(i / 4);
        return kiralSimge(S, -89 + sutun * 59 + satir * 3, 83 + 49 * satir, rasemik && (sutun + satir) % 2 === 0);
      }).join('');
      return grup(S.w / 2, 0, kap + simgeler) +
        kiralSimge(S, S.w / 2 - 107, 207, false) + S.t(S.w / 2 - 84, 212, 'Forma S') +
        kiralSimge(S, S.w / 2 + 30, 207, true) + S.t(S.w / 2 + 53, 212, 'Forma R');
    },
    metin: p => p.durum === 'rasemik'
      ? 'En la bupivacaína racémica, las formas S y R, imágenes especulares entre sí, están en cantidades iguales. [[K3 s. 50]]'
      : 'La levobupivacaína contiene solo la forma S. [[K3 s. 50]]'
  });
})();
