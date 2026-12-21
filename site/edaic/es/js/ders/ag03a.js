/* Ağrı 03a · Akut postoperatif ağrı, K8 C2 s. 1054–1064.
   Ölçekli ölçüm yalnız veri grafiklerinde kullanılır. Anatomik kesitler ve doku yanıtları şematiktir.
   NNT ve güven aralıkları sayfadaki tablodan gelir. Diğer grafiklerin birimleri eksenlerde belirtilir. */
(function () {
  'use strict';
  const {VIZ, SEKIL} = window;
  const K = n => ` [[K8 C2 s. ${n}]]`;
  const sec = (ad, ler) => ({id: 'i', ad, liste: ler.map((ad, i) => ({ad, d: String(i)}))});
  const aralik = (id, ad, min, max, adim, deger, birim) => ({id, ad, min, max, adim, deger, birim});
  const dizi = (n, f) => Array.from({length: n}, (_, i) => f(i)).join('');

  // Sahneler aynı dokuları farklı büyütmelerde kullanır. Etiketler ölçek grubunun dışında kalır.
  const {sin, cos, PI, min, max, exp, round, floor} = Math;
  const f = v => round(v*10)/10;
  const C = r => r.startsWith('color-mix') ? r: SEKIL.renk(r);
  const ton = (r, n, b = 'paper') => `color-mix(in srgb, ${C(r)} ${n}%, ${C(b)})`;
  const et = ton('warn', 55, 'crit'), kemik = ton('warn', 27), lif = ton('basic', 43);
  const G = (x, y, s, k = 1, ky = k) => `<g transform="translate(${f(x)} ${f(y)}) scale(${k} ${ky})">${s}</g>`;
  const don = (x, y, a, s) => `<g transform="rotate(${f(a)} ${x} ${y})">${s}</g>`;
  const op = (a, s) => `<g opacity="${a}">${s}</g>`;
  const P = (d, b = 'none', r = 'none', w = 1.5) => `<path d="${d}" fill="${C(b)}" stroke="${C(r)}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const E = (x, y, a, b, d, r = 'none', w = 1) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(a)}" ry="${f(b)}" fill="${C(d)}" stroke="${C(r)}" stroke-width="${w}"/>`;
  const R = (x, y, w, h, d, r = 'none', k = 0, sw = 1) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${k}" fill="${C(d)}" stroke="${C(r)}" stroke-width="${sw}"/>`;
  const L = (x, y, X, Y, r = 'line', w = 1.2) => P(`M${f(x)} ${f(y)}L${f(X)} ${f(Y)}`, 'none', r, w);
  const T = (x, y, ad, a = 'start', r = 'ink', b = 500, z = 15) => `<text x="${f(x)}" y="${f(y)}" text-anchor="${a}" class="ag03a-t" fill="${C(r)}" font-size="${z}" font-weight="${b}">${ad}</text>`;
  const M = (x, y, ad, r = 'ink', b = 600, z = 15) => T(x, y, ad, 'middle', r, b, z);
  const B = (x, y, ad, r = 'ink', z = 16) => T(x, y, ad, 'start', r, 700, z);
  const kil = (x, y, X, Y, r = 'muted') => L(x, y, X, Y, r, 1.2) + E(X, Y, 2.5, 2.5, r, 'paper', .8);
  const hedef = (x, y, t, r = 'clin', a = 14) => E(x, y, a + 3 + 2*sin(t*4), a + 3 + 2*sin(t*4), 'none', 'paper', 4)
    + E(x, y, a + 3 + 2*sin(t*4), a + 3 + 2*sin(t*4), 'none', r, 2.5);
  function kanal(d, r, w, ic = ton(r, 30)) {
    return P(d, 'none', r, w + 3) + P(d, 'none', ic, w) + op(.48, G(-.6, -w*.18, P(d, 'none', 'paper', w*.19)));
  }
  function alyuvar(x, y, a = 0, k = 1) {
    return G(x, y, don(0, 0, a, E(0, 0, 6.5, 4.3, ton('crit', 76), 'crit') + E(0, 0, 3.3, 1.9, ton('crit', 35))), k);
  }
  // Deri kesiti, 172 × 132. Serbest uç (84,54), çıkan lif (172,84).
  function cilt(t, iltihap = 0, kesi = true) {
    const taban = 'M1 22Q17 17 35 22T71 21T104 21T139 22T171 20V125Q161 131 147 127T118 126T84 127T54 125T25 127T1 124Z';
    let s = P(taban, ton(et, 28), et)
      + P('M2 97Q18 88 38 98T73 96T107 97T140 98T170 96V124Q147 120 131 125T94 125T52 124T2 123Z', 'warn-soft')
      + dizi(10, j => E(10 + j*16.8, 106 + sin(j*4)*3, 8.3, 8 + cos(j), ton('warn', 30), ton('warn', 68), .8)
        + E(13 + j*16, 119 + cos(j*3)*2, 7, 5.4, 'accent-soft', ton('warn', 59), .9))
      + dizi(4, j => G(3 + j*40, 51 + 6*sin(j), P('M0 0q9 -6 18 -2t17 0M4 14q7 -4 15 0t13 0M1 21l6 -2', 'none', ton(et, 56), 1.3)))
      + P('M1 22Q17 17 35 22T71 21T104 21T139 22T171 20V37' + ('q-5 6 -10 0t-10 0').repeat(8) + 'L1 39Z', ton(et, 56), et, 1)
      + P('M1 23Q17 18 35 23T71 22T104 22T139 23T171 21', 'none', ton('warn', 67), 5)
      + P('M1 21Q17 16 35 21T71 20T104 20T139 21T171 19', 'none', 'warn', 1.8)
      + dizi(19, j => E(5 + 9*j, 30 + 1.7*sin(j*.83), 3, 1.8, ton('crit', 58)))
      + kanal('M6 93C42 83 60 103 93 91S145 92 166 88', 'crit', 3.8)
      + kanal('M4 84Q39 80 87 85T168 81', 'basic', 2.2)
      + P('M51 91Q53 64 55 51Q57 42 60 52L62 88M103 88L105 54Q107 44 110 55L112 86', 'none', 'crit', 1.7)
      + P('M27 22C24 49 30 85 41 83S37 55 36 21Z', ton(et, 61), et)
      + P('M37 75Q31 24 14 2Q33 15 41 70Z', 'muted', 'ink', 1)
      + E(27, 48, 6, 8, 'warn-soft', et) + E(22, 42, 4, 6, kemik, et)
      + kanal('M139 22q-6 4 0 9t0 9q-7 5 -1 11t-2 11c-20 14 14 28 13 9s-25 -4 -18 3s18 -8 8 -10s-14 10 -9 12', 'warn', 2.6);
    if (kesi)s += P('M73 17L83 31L86 55L93 36L102 16Z', 'paper')
      + P('M73 20Q79 25 83 48L86 56L94 32L102 19L95 40L88 61L81 51Z', 'crit', 'crit', 1);
    if (iltihap) {
      s += op(.12*iltihap, E(85, 53, 32, 26, 'crit'));
      s += dizi(round(5 + 14*iltihap), j => E(85 + cos(j*2.39)*(13 + j*.85), 55 + sin(j*2.39)*(8 + j*.7) + 2*sin(t*2 + j), 2.4, 2.4, j%3 ? 'crit': 'warn', 'paper', .65));
    }
    return s + P('M171 84C143 87 99 82 88 70L81 50M88 70Q70 64 69 46M86 66L101 56M73 59L64 52M95 77Q116 69 120 43', 'none', 'paper', 5)
      + P('M171 84C143 87 99 82 88 70L81 50M88 70Q70 64 69 46M86 66L101 56M73 59L64 52M95 77Q116 69 120 43', 'none', 'basic', 2.8)
      + dizi(3, j => E([69, 81, 101][j], [46, 50, 56][j], 2.6, 2.6, 'basic'));
  }
  // Omurilik enine kesiti. Dorsal kök üstten girer, ventral fissür aşağıdadır.
  function kesit() {
    const dis = 'M0 -65C-32 -77 -83 -57 -90 -13C-99 40 -48 71 -6 63L0 46L6 63C47 71 99 40 90 -13C83 -57 32 -77 0 -65Z';
    const yari = 'M0 -6Q-19 -4 -34 -36C-46 -60 -63 -55 -53 -34Q-49 -19 -35 -8Q-29 -3 -43 9C-76 39 -43 53 -26 32Q-15 11 0 9';
    const taraf = P(yari, ton(et, 56), et, 1.7)
      + P('M-33 -29Q-39 -45 -51 -46M-32 17Q-36 31 -50 29M-16 3Q-31 -4 -39 -24', 'none', ton(et, 83), 2)
      + dizi(5, i => don(0, 0, 27*i - 48, P('M-73 -7q-4 11 0 22', 'none', lif, 1.4)))
      + dizi(5, i => E(-38 + 9*cos(i*2.4), 23 + 7*sin(i*2.4), 2.6, 2, et));
    return G(0, 0, P(dis, ton('basic', 20), 'basic', 1.6), 1.08)
      + P(dis, 'paper', 'muted', 1.6) + L(0, -64, 0, -6, 'muted')
      + taraf + G(0, 0, taraf, -1, 1) + E(0, 1, 4.6, 3.3, 'basic-soft', 'basic', 1.3)
      + P('M-5 65L0 49L5 65', 'none', 'crit', 2) + E(0, 64, 3.5, 3.5, 'crit-soft', 'crit');
  }
  function noron(x, y, k, r = 'basic') {
    return G(x, y, P('M-4 -6Q-11 -13 -19 -11L-10 -8L-8 -3L-19 2L-8 1Q-10 5 -15 13L-5 7Q0 10 4 7L16 16L9 4Q11 -3 20 -10L6 -6L1 -20Z', ton(r, 42), r, 1.8)
      + E(0, 0, 5, 5, 'paper', r) + E(1, 0, 2.6, 2.6, r), k);
  }
  // Ekran ızgarası, referans çizgisi ve iki bağımsız uyarılma izi.
  const ekran = ton('screen', 88, 'basic'), parlak = ton('basic', 38, 'screen-ink'), yesil = ton('clin', 43, 'screen-ink');
  function monitor(w, h) {
    return R(1, 2, w - 2, h - 3, ton('muted', 66, 'screen'), 'muted', 14, 2)
      + R(6, 6, w - 12, h - 13, ekran, 'screen', 10, 2)
      + op(.13, dizi(floor((w - 20)/20), i => L(20 + i*20, 9, 20 + i*20, h - 10, 'screen-muted', 1))
        + dizi(floor((h - 20)/20), i => L(9, 20 + i*20, w - 9, 20 + i*20, 'screen-muted', 1)));
  }
  function diken(S, x, y, w, n, h, r) {
    const a = [ [x, y]];
    for (let j = 0; j<n; j++) {
      const u = w/(n || 1), z = x + (j + .42)*u, d = min(3.2, u*.19);
      a.push([z - 2*d, y], [z - d, y - h*.13], [z, y - h], [z + d, y + h*.17], [z + 2*d, y]);
    }
    return P(S.d(a.concat([ [x + w, y]])), 'none', r, 1.8);
  }
  // Kitin ikinci, ikili parametresini adlandırılmış onay kutusu olarak sun.
  function kur(el, cfg, anahtar) {
    if (anahtar) cfg.param = [...(cfg.param || []), aralik('ek', anahtar, 0, 1, 1, 0)];
    const dur = SEKIL.sahne(el, cfg);
    if (anahtar) {
      const range = el.querySelector('[data-k="ek"]'), label = range.closest('label');
      label.style.display = 'none';
      label.insertAdjacentHTML('afterend', '<label class="ag03a-switch"><input type="checkbox">' + anahtar + '</label>');
      label.nextElementSibling.firstChild.onchange = e => {
        range.value = +e.target.checked;
        range.dispatchEvent(new Event('input', {bubbles: true}));
      };
    }
    return dur;
  }
  const resim = (ad, isim, boy, veri) => ({baslik: ad, giris: 'Seleccione un punto.' + K(isim === 'organ' ? 1056: 1058),
    gorunumler: [{ad, resim: isim === 'organ' ? '../img/agri/03a-organ.webp': '../img/agri/03a-pompa.webp', en: 1024, boy, noktalar: veri.map(([x, y, ad, metin, n]) => ({x, y, ad, metin: metin + K(n)}))}]});

  // Duyarlılaşma · K8 C2 s. 1055. İki izde uyaranın başlangıcı ve bitişi ortaktır.
  function uyariIzleri(S, t, n, per, san) {
    const w = S.w - 8, h = S.dar ? 215: 176, a = w*.27, b = w*.67;
    const yuk = h/2 - 57;
    const s = monitor(w, h) + op(.09, R(a, 11, b - a, h - 23, 'screen-ink'))
      + [a, b].map(x => S.cizgi([ [x, 12], [x, h - 13]], {renk: 'screen-muted', w: 1, kesik: true})).join('')
      + M((a + b)/2, 25, 'Rango de estímulos', 'screen-ink', 500, 14)
      + dizi(2, j => {
        const y = (j + 1)*h/2 - 21, r = j ? yesil: parlak;
        return T(16, y - yuk - 8, j ? 'Neurona del asta dorsal': S.dar ? 'Aferente': 'Fibra periférica', 'start', r, 600, 14)
          + diken(S, 15, y, a - 15, + per, yuk*.82, r)
          + diken(S, a, y, b - a, san && j ? n*2: n, yuk, r)
          + diken(S, b, y, w - b - 15, san && j ? n: + per, yuk*.85, r);
      });
    return s + op(.48, L(14 + (t*.22%1)*(w - 28), 12, 14 + (t*.22%1)*(w - 28), h - 12, 'screen-muted', 1.3));
  }
  VIZ.ag03a_duyarli = el => kur(el, {
    vb: [640, 434], vbDar: [360, 516], hareket: true, baslik: 'Umbral de estímulo, fibra aferente y descargas del asta dorsal',
    secenek: sec('Sensibilidad', ['Normal', 'Periférica', 'Central']),
    param: [aralik('u', 'Intensidad · nula → alta', 0, 10, 1, 7)],
    ciz(S, t, p) {
      const d = S.dar, per = p.i === '1', san = p.i === '2', esik = per ? 2: 5, n = max(0, p.u - esik + 1);
      const k = d ? .8: 1.17, x = d ? 276: 510, y = d ? 108: 109;
      const a = 7 + 171*k, b = 29 + 84*k, X = x - 46*k, Y = y - 34*k;
      const pts = [ [a, b], [a + (X - a)*.28, b - 3], [a + (X - a)*.56, Y + 3], [X - 13*k, Y - 5], [X, Y]];
      let s = G(7, 29, cilt(t, per ? 1: 0, false), k) + G(x, y, kesit(), k)
        + kanal(S.d(pts), 'basic', 6)
        + G((a + X)/2, (b + Y)/2, don(0, 0, -18, E(0, 0, 23, 11, 'basic-soft', 'basic', 1.8) + E(0, 0, 8, 8, lif, 'basic') + E(1, -1, 4, 4, 'basic')), k)
        + G(X + 7*k, Y + 6*k, noron(0, 0, 1, san ? 'clin': 'basic'), k)
        + B(6, 19, 'Piel') + kil(45, 15, 7 + 36*k, 29 + 25*k)
        + T(S.w - 8, 19, 'Asta dorsal', 'end', 'ink', 700, 16) + kil(S.w - 128, 15, X + 3, Y - 8)
        + M((a + X)/2, d ? 46: 47, 'Aδ / C', 'basic') + kil((a + X)/2, 54, (a + X)/2, (b + Y)/2 - 9, 'basic');
      if (n || per)s += S.akis(pts, t, {renk: 'accent', n: n || 1, r: 3.4, hiz: n ? .37: .15});
      if (per)s += hedef(7 + 82*k, 29 + 55*k, t, 'crit', 21*k);
      if (san) {
        s += hedef(X + 4, Y + 6, t) + kil(d ? 199: 352, 147, X - 5, Y + 20, 'clin')
          + M(d ? 180: 290, 164, 'NMDA', 'clin', 700) + M(S.w/2, d ? 197: 183, 'Expresión génica · en 1 h', 'clin', 600, 14);
      } else {
        s += M(d ? 97: 112, d ? 165: 207, per ? 'Mediadores': 'Terminación nerviosa libre', per ? 'crit': 'basic')
          + kil(d ? 92: 103, d ? 149: 191, 7 + 78*k, 29 + 62*k, per ? 'crit': 'basic');
      }
      const u = d ? 240: 223, bas = d ? 81: 115, son = S.w - 29, len = son - bas;
      return s + B(7, u + 5, 'Estímulo') + L(bas, u, son, u, 'line', 9)
        + (p.u ? L(bas, u, bas + len*p.u/10, u, 'accent', 9): '')
        + E(bas + len*p.u/10, u, 6, 6, 'accent', 'paper', 1.4)
        + L(bas + len*esik/10, u - 12, bas + len*esik/10, u + 11, 'crit', 3)
        + M(bas + len*esik/10, u - 15, 'Umbral', 'crit', 700, 14)
        + G(4, d ? 290: 254, uyariIzleri(S, t, n, per, san));
    },
    metin: p => ['Al superarse el umbral se produce una descarga breve.', 'El umbral baja y aumentan las descargas espontáneas y las provocadas.', 'La misma señal puede producir una respuesta más intensa y prolongada.' + K(1055) + ' La expresión génica puede cambiar en una hora.'][p.i] + K(1055)
  });

  // Kronik ağrı · K8 C2 s. 1056. null alt sınırın bildirilmediğini belirtir.
  const cerrahi = [ ['Amputación', 30, 83], ['Toracotomía', 22, 67], ['Cirugía de mama', 11, 57], ['Vesícula biliar', null, 56], ['Esternotomía', 27, 27]];
  const oran = ([, a, b]) => a === null ? 'Hasta 56%': a === b ? a + '\x25': a + '\x25' + '–' + b;
  function siklik(S, secim) {
    const d = S.dar, w = d ? 356: 376, X = v => 16 + (w - 35)*v/100, alt = d ? 293: 335;
    const band = X(65) - X(10);
    let s = B(5, 20, 'Dolor crónico (%)') + R(w - 134, 7, 17, 13, 'basic-soft', 'basic', 2)
      + T(w - 5, 19, 'Global 10–65%', 'end', 'basic', 600)
      + R(X(10), 32, band, alt - 32, 'basic-soft')
      + dizi(6, j => L(X(j*20), 32, X(j*20), alt + 4) + M(X(j*20), alt + 22, j*20, 'muted', 500, 14))
      + L(X(0), alt, X(100), alt, 'muted');
    return s + cerrahi.map((r, i) => {
      const [, a, b] = r, y = 69 + i*(d ? 51: 60), aktif = i === secim, c = aktif ? 'accent': 'muted';
      const cubuk = a === null ? dizi(14, j => op((j + 1)/14, L(X(j*4), y, X(j*4 + 1.6), y, c, 4))) + L(X(b), y - 6, X(b), y + 6, c, 3):
        a === b ? E(X(a), y, 6, 6, c, 'paper', 1.4):
          L(X(a), y, X(b), y, c, aktif ? 7: 4) + [a, b].map(v => E(X(v), y, 5, 5, c, 'paper', 1.3)).join('');
      return (aktif ? R(2, y - 33, w - 3, 47, 'none', 'accent', 8, 1.5): '')
        + T(11, y - 13, r[0], 'start', aktif ? 'accent-ink': 'ink', aktif ? 700: 500)
        + T(w - 10, y - 13, oran(r), 'end', aktif ? 'accent-ink': 'ink', 700) + cubuk;
    }).join('');
  }

  // Operasyon bölgesini tanıtan anatomik ayrıntılar. Çizim alanı 190 × 136.
  function ekstremite() {
    // Enine kesitte fasya, kas kompartımanları, kortikal kemik ve nörovasküler demet.
    const kas = (x, y, a, k) => G(x, y, don(0, 0, a,
      P('M-24 -13Q-4 -29 23 -12Q31 0 21 14Q-6 25 -22 10Q-30 -1 -24 -13Z', ton('crit', 51), et, 1.4)
      + dizi(4, j => G(0, -10 + j*6, P('M-19 1Q-5 -5 21 1', 'none', ton('crit', 24), 2)))
      + dizi(3, j => G(-13 + j*10, 0, P('M0 -10L4 11', 'none', ton('crit', 75), .8)))), k);
    return E(93, 67, 86, 64, ton(et, 54), et, 2) + E(93, 67, 81, 59, 'warn-soft', 'warn')
      + dizi(26, i => E(93 + 75*cos(i*PI/13), 67 + 52*sin(i*PI/13), 6, 5.4, kemik, 'warn', .7))
      + E(93, 67, 68, 46, ton('crit', 18), et, 1.6)
      + kas(54, 55, -45, .97) + kas(93, 39, 4, 1.05) + kas(135, 58, 54, 1)
      + kas(118, 93, -15, .88) + kas(65, 91, 26, 1)
      + E(91, 70, 22, 20, 'paper', 'warn', 2) + E(91, 70, 13, 11, kemik, et)
      + dizi(7, j => E(91 + 8*cos(j), 70 + 6*sin(j), 2, 2, et))
      + E(127, 77, 6, 6, 'crit-soft', 'crit', 2) + E(139, 79, 5, 7, 'basic-soft', 'basic', 2)
      + sinirDemeti(150, 88, .24) + kil(180, 116, 151, 88, 'basic');
  }
  function toraks(sternum) {
    // Sternum, kıkırdak, kaburga ve interkostal lifler.
    const yarim = P('M5 26C34 -6 85 11 88 57L86 126Q63 88 6 97Z', ton('crit', 35), et)
      + dizi(6, j => G(1, j*13.4,
        P('M12 30Q48 1 84 35M17 33Q52 7 82 39', 'none', ton('crit', 61), 1.3)
        + dizi(8, n => L(15 + n*8, 27 - 11*sin(n*.45), 19 + n*8, 34 - 11*sin(n*.45), et, 1))
        + kanal('M10 24Q49 -3 80 25', 'warn', 6, kemik)
        + kanal('M8 26L25 17', 'muted', 4, 'chip')));
    return G(95, 2, yarim) + G(95, 2, yarim, -1, 1)
      + P('M79 10L95 15L111 10L108 34L103 38L104 93L95 111L86 93L87 38L82 34Z', kemik, 'warn', 2)
      + P('M88 36L102 36M90 49L101 49M89 65L100 65M90 82H100', 'none', 'warn', 1)
      + (sternum ? L(95, 18, 95, 101, 'crit', 3.5) + dizi(5, j => G(0, j*15, P('M87 27l16 5m-16 0l16 -5', 'none', 'muted', 1.7))):
        P('M109 77Q142 52 178 79', 'none', 'crit', 4) + dizi(5, j => L(118 + j*12, 66 - 8*sin(j*.7), 122 + j*12, 79 - 8*sin(j*.7), 'muted', 2)));
  }
  function bezDokusu() {
    const lob = dizi(9, j => don(0, 0, j*33 - 130, P('M0 -3Q-10 -26 1 -44', 'none', 'warn', 2.3)
      + P('M-4 -26l-13 -9M-4 -18L8 -36', 'none', 'warn', 1.3)
      + dizi(5, k => E(7*cos(1.3*k), -41 + 7*sin(1.3*k), 6, 7, ton(et, 39), et, 1))));
    return P('M14 10Q8 64 14 124L42 121Q35 69 43 9Z', ton('crit', 39), et)
      + dizi(8, j => L(17 + j*2.7, 17, 14 + j*2.8, 116, et, 1))
      + P('M41 8C99 8 111 26 164 47L180 57L180 76C121 98 122 120 40 124Z', 'warn-soft', 'warn')
      + dizi(9, j => E(81 + 32*cos(j*1.7), 66 + 41*sin(j*1.7), 14, 11, kemik, et))
      + G(104, 66, lob, .86) + P('M91 62Q137 56 173 66M99 70Q126 77 173 68M130 46Q148 57 173 65', 'none', 'warn', 2)
      + P('M49 35L104 42M51 30l4 11m18 -9l3 13m17 -10l2 12', 'none', 'crit', 2.5);
  }
  function safra() {
    const karaciger = 'M10 35C21 2 66 1 108 12L174 26Q190 32 174 45Q135 69 112 68Q87 69 62 96C46 112 9 113 7 84Z';
    return P(karaciger, ton(et, 51), et, 2)
      + P('M94 12Q90 45 99 65M11 85Q42 67 79 70Q111 53 154 52', 'none', et, 1.8)
      + P('M20 39Q36 11 75 16', 'none', ton(et, 20), 4)
      + kanal('M82 55L104 80V126M104 80L127 57', 'clin', 5)
      + kanal('M69 89L88 98L105 93', 'clin', 4)
      + P('M80 93C50 63 32 99 47 114Q63 128 76 105L87 99Z', ton('clin', 56), 'clin', 2)
      + P('M47 102Q48 87 62 90', 'none', 'clin-soft', 2.5)
      + kanal('M113 121V88L125 78', 'basic', 5)
      + kanal('M122 121L121 93L143 71', 'crit', 4);
  }
  function cerrahiAlani(i) {
    return [ekstremite, () => toraks(false), bezDokusu, safra, () => toraks(true)][i]();
  }
  function yuzHasta(S, i) {
    const [, a, b] = cerrahi[i], d = S.dar, ad = cerrahi[i][0];
    const x = d ? 12: 9, y = d ? 52: 207, n = d ? 10: 20, dx = d ? 14: 11.8;
    const nokta = (x, y, j) => E(x, y, d ? 5.4: 4.6, d ? 5.4: 4.6, j<a ? 'accent': j<b ? 'accent-soft': 'paper', j<b ? 'accent': 'line', 1.2)
      + (j >= a && j<b ? L(x - 2.3, y + 2.3, x + 2.3, y - 2.3, 'accent', 1.5): '');
    const ax = d ? 176: 14, z = d ? 156: 284;
    return B(8, 22, ad) + T(d ? 350: 237, 22, oran(cerrahi[i]), 'end', 'accent-ink', 750, 17)
      + G(d ? 164: 19, d ? 29: 39, cerrahiAlani(i), d ? .91: 1.07)
      + dizi(100, j => nokta(x + j%n*dx, y + floor(j/n)*dx, j))
      + nokta(ax, z, 0) + T(ax + 12, z + 5, a === null ? 'Solo límite superior': a === b ? 'Valor único': 'Límite inferior', 'start', 'ink', 500, 14)
      + (a !== null && a !== b ? nokta(ax, z + 23, a) + T(ax + 12, z + 28, 'Proporción adicional posible', 'start', 'ink', 500, 14): '')
      + T(d ? 8: 9, d ? 211: 353, 'Cada punto representa a un paciente.', 'start', 'muted', 500, 14);
  }
  VIZ.ag03a_csda = el => kur(el, {
    vb: [640, 378], vbDar: [360, 555], baslik: 'Frecuencias comunicadas según la intervención y su equivalencia por cada cien pacientes',
    secenek: sec('Cirugía', cerrahi.map(r => r[0])),
    ciz(S, t, p) {
      return G(2, 3, siklik(S, +p.i)) + (S.dar ? L(6, 331, 354, 331): L(389, 7, 389, 366))
        + G(S.dar ? 0: 397, S.dar ? 334: 3, yuzHasta(S, +p.i));
    },
    metin: p => cerrahi[p.i][0] + ' · frecuencia posoperatoria comunicada: ' + oran(cerrahi[p.i]) + '.' + K(1056) + ' En el 2–10% de quienes desarrollan DCPQ el dolor es intenso.' + K(1056)
  });
  VIZ.ag03a_organ = el=>SEKIL.cizim(el,resim('Respuesta al estrés','organ',1536,[
    [510,108,'Hipotálamo e hipófisis','Se activan el eje hipotálamo–hipófisis–corteza suprarrenal y el sistema simpatosuprarrenal.',1056],
    [445,540,'Glándula suprarrenal','Aumentan los niveles de cortisol y catecolaminas.',1056],
    [551,408,'Corazón','Mientras aumenta la demanda de oxígeno, la constricción coronaria puede reducir el aporte.',1056],
    [425,465,'Diafragma','La inhibición refleja del nervio frénico restringe la respiración.',1056],
    [509,710,'Intestino','La actividad simpática y los reflejos espinales pueden retrasar la recuperación de la motilidad.',1056],
    [511,249,'Médula espinal','Los reflejos segmentarios pueden aumentar el tono muscular y reducir la función del nervio frénico y los movimientos intestinales.',1055],
    [579,943,'Vena profunda','Cuando la coagulación aumenta y se suprime la fibrinólisis, puede aumentar el riesgo de trombosis venosa profunda.',1056]
  ]));
  VIZ.ag03a_pompa = el=>SEKIL.cizim(el,resim('PCA i.v.','pompa',683,[
    [380,363,'Botón del paciente','El paciente pide una dosis cuando tiene dolor y la demanda cesa cuando el dolor cede.',1058],
    [839,147,'Pantalla','Compruebe la dosis a demanda, el bloqueo, la velocidad basal, las peticiones atendidas y no atendidas y los límites de 1 y 4 horas.',1058],
    [832,250,'Reservorio del fármaco','Registre el fármaco, la concentración y la dosis.'+K(1058)+' Un error de programación puede causar depresión respiratoria.',1060],
    [622,493,'Conexión i.v.','Si es necesario, se titula una dosis de carga i.v. para la analgesia inicial.',1059],
    [471,337,'Respiración','Vigile el nivel de sedación junto con la frecuencia respiratoria.',1058]
  ]));

  // Şematik dönem ekseni. İnsizyon ve ameliyat sonu her katmanda aynı x konumunda.
  const girdi = (x, p) => .18*p.ek + (x<1 ? 0: .72*(1 - exp(-2*(x - 1)))*exp(-.62*max(0, x - 2.5)));
  const pencere = [ [0, 0], [.65, 1.55], [1, 2.5], [0, 4]];
  function kesi(t, duzey, dikis) {
    const s = cilt(t, duzey);
    if (!dikis)return s;
    return s + P('M75 21Q88 29 99 20L86 50Z', ton(et, 50), et)
      + P('M64 24Q82 9 111 24Q84 55 64 24M81 17L92 7M86 16L77 7', 'none', 'ink', 2.5)
      + E(85, 16, 3, 3, 'ink');
  }
  function hasar(S, p) {
    const d = S.dar, [, bit] = pencere[p.i], once = +p.i !== 0, sonra = bit === 4;
    return dizi(2, i => {
      const etkin = i ? sonra: once, x = d ? 91 + i*174: 108;
      return G(x, d ? 0: 6 + i*202, M(0, 21, i ? 'Inflamación': 'Incisión', i ? 'warn': 'crit', 700, 16)
        + G(-79, 25, kesi(0, i ? 1: .55, i), .92)
        + kil(1, 153, 1, 87, et)
        + diken(S, -72, 183, 144, etkin ? 2: 7 + p.ek*2, 23, etkin ? 'clin': 'basic')
        + (etkin ? hedef(1, 85, 0, 'clin', 17): ''));
    });
  }
  VIZ.ag03a_zaman = el => kur(el, {
    vb: [640, 426], vbDar: [360, 556], baslik: 'Efecto de la incisión, la inflamación y la duración de la analgesia en la respuesta central',
    secenek: sec('Analgesia', ['Sin tratar', 'Dosis única antes de la incisión', 'Solo intraoperatoria', 'Preventiva']),
    ciz(S, t, p) {
      const d = S.dar, w = d ? 359: 418, h = d ? 353: 420;
      const [a, b] = pencere[p.i], X = v => 27 + (w - 50)*v/4, Y = v => h - 84 - v*(h - 194);
      const iz = tedavi => Array.from({length: 161}, (_, i) => {
        const x = i/40, f = tedavi && x >= a ? .18 + .82*(1 - exp(-3*max(0, x - b))): 1;
        return [X(x), Y(girdi(x, p)*f)];
      });
      const y = Y(0);
      let s = B(6, 21, 'Sensibilización central') + T(w - 7, 21, 'Esquemático', 'end', 'muted', 500, 14)
        + R(X(1), 35, X(2.5) - X(1), y - 35, 'chip')
        + [1, 2.5].map(v => S.cizgi([ [X(v), 35], [X(v), y + 4]], {kesik: true, renk: 'muted', w: 1.3})).join('')
        + T(3, 55, 'Incisión', 'start', 'crit', 600, 14) + T(3, 79, 'Inflamación', 'start', 'warn', 600, 14)
        + R(X(1), 44, X(2.5) - X(1), 11, 'crit', 'none', 4)
        + R(X(1), 68, X(4) - X(1), 11, 'warn', 'none', 4)
        + S.ok([ [X(0), y], [X(0), 98]], {renk: 'muted', w: 1.5}) + L(X(0), y, X(4), y, 'muted')
        + dizi(3, i => L(X(0) + 2, Y((i + 1)*.25), X(4), Y((i + 1)*.25)))
        + op(.12, P(S.d(iz(b>0)) + `L${X(4)} ${y}H${X(0)}Z`, b ? 'clin': 'basic'))
        + S.cizgi(iz(false), {renk: 'muted', kesik: true, w: 2.7})
        + (b ? S.cizgi(iz(true), {renk: 'clin', w: 3.4}): '')
        + M(X(0), y + 21, 'Antes') + M(X(1), y + 21, 'Incisión') + M(X(2.5), y + 21, 'Fin') + T(w - 5, y + 21, 'Después', 'end')
        + L(X(0), y + 38, X(4), y + 38, 'line', 6)
        + (b ? L(X(a), y + 38, X(b), y + 38, 'clin', 10): '')
        + S.cizgi([ [12, h - 13], [43, h - 13]], {kesik: true, renk: 'muted', w: 2.5}) + T(49, h - 8, 'Sin tratar')
        + (b ? L(150, h - 13, 179, h - 13, 'clin', 5) + T(187, h - 8, 'Analgesia y respuesta'): '');
      return hasar(S, p) + G(d ? 0: 219, d ? 201: 3, s);
    },
    metin: p => [
      'La curva discontinua muestra el curso sin tratamiento.',
      'Cuando cesa el bloqueo, la lesión puede reiniciar la sensibilización.',
      'La señal inflamatoria continúa también tras la cirugía.',
      'El mayor beneficio se espera cuando el bloqueo intenso se prolonga hasta después de la cirugía.'
    ][p.i] + K(1057) + (p.ek ? ' La sensibilización puede haber comenzado antes de la incisión.' + K(1057): '')
  }, 'Dolor previo');

  // Multimodal analjezi · K8 C2 s. 1054–1063. Şema ve büyütme aynı hedef seçimini okur.
  function beyin() {
    const beyinDis = 'M12 80C-2 73 -1 54 8 45Q6 27 26 23Q32 11 49 14Q65 -1 81 8Q98 -2 112 8Q130 3 141 14Q159 11 166 27Q184 32 184 47Q205 64 188 80C185 93 170 99 153 95Q135 94 122 87C110 99 87 106 67 96Q53 102 43 88Q23 93 12 80Z';
    return P('M91 79Q86 95 99 109Q108 116 105 129L109 158H132L128 125Q135 101 123 84Z', kemik, 'warn')
      + P('M130 86C155 70 186 85 179 108C182 125 150 137 132 122Q121 110 130 86Z', ton(et, 32), et)
      + dizi(6, i => G(0, 4*i, P(`M132 95q${23-i} ${-14+i*3} ${44-i*2} ${-2+i*.8}`, 'none', et, 1)))
      + P(beyinDis, ton('crit', 24), et, 2)
      + P('M10 47q12 -13 26 2t25 -2q7 -14 23 -8M32 23q-4 10 13 10t18 -9M14 79q0 -21 23 -18t21 10M50 91q-9 -17 9 -19Q91 67 99 43Q108 23 120 25M83 9q14 7 4 19M112 9q17 11 11 23t13 20M140 15q-13 15 9 27t20 23M166 28q-4 16 10 21M166 96q19 -19 -8 -23t-26 -9Q120 50 108 67T81 79Q59 76 70 97M93 95q-2 -17 13 -14t28 -6', 'none', et, 2.1)
      + P('M15 39Q29 19 44 21M57 18Q68 10 77 14M97 10Q108 9 113 16M146 21Q156 20 160 30', 'none', 'paper', 3)
      + P('M45 84Q83 80 104 48T159 68', 'none', ton('crit', 64), 1.5)
      + P('M125 50L129 34M86 68L78 51M96 60l13 3', 'none', ton('crit', 64), 1.5);
  }
  function omur(x, y, k = 1, arka = true) {
    return G(x, y, P('M-26 -12Q-21 -16 -11 -12Q-2 -10 6 -13Q14 -15 16 -8L15 10Q6 15 -8 11Q-24 16 -26 8Z', kemik, 'warn', 1.4)
      + P('M-23 -8Q-4 -5 13 -9M-22 8Q-6 5 13 9M-14 -4l4 5 -4 4M1 4L7 -4', 'none', ton('warn', 66), 1.2)
      + P('M-23 14Q-6 11 13 14L14 19Q-5 17 -23 19Z', 'chip', 'muted', .9)
      + (!arka ? '': P('M69 -11Q79 -16 80 -9L102 3Q108 11 96 11L76 6L65 10Q60 -2 69 -11Z', kemik, 'warn')
      + P('M69 -4L78 -4L93 5', 'none', ton('warn', 61), 1.6)), k);
  }
  function sinirDemeti(x, y, k) {
    const uclar = [ [-12, -15, 10], [10, -11, 12], [-13, 9, 11], [10, 14, 8]];
    return G(x, y, E(0, 0, 35, 33, 'warn-soft', 'warn', 2) + E(0, 0, 31, 29, kemik, et)
      + uclar.map(([a, b, l]) => E(a, b, l, l, 'paper', 'warn', 1.2) + dizi(7, j => E(a + (j ? l*.58: 0)*cos(j*PI/3), b + (j ? l*.58: 0)*sin(j*PI/3), 2, 2, lif, 'basic', .9))).join('')
      + E(0, 1, 3, 3, 'crit-soft', 'crit') + E(24, 5, 3, 4, 'basic-soft', 'basic'), k);
  }
  const hedefler = [
    ['AINE', [0, 2], 'Inhibición periférica y posiblemente espinal de la COX', 1060],
    ['Técnicas locales', [0, 1], 'Infiltración local y bloqueo nervioso periférico', 1057],
    ['Neuroaxial', [2], 'Analgesia regional a nivel espinal', 1063],
    ['Opioide', [2, 3], 'Sobre todo receptores μ centrales', 1058],
    ['Paracetamol', [4], 'Vías serotoninérgicas descendentes y síntesis de prostaglandinas', 1062],
    ['Gabapentinoide', [2], 'Subunidad α₂δ del canal de calcio', 1062],
    ['Ketamina', [2], 'Antagonismo NMDA', 1062],
    ['En conjunto', [0, 1, 2, 3, 4], 'Sinergia mediante dianas distintas y menos efectos adversos', 1054]
  ];

  function agriYolu(S, t, i) {
    const h = hedefler[i][1], varMi = n => h.includes(n);
    const pts = [ [87, 296], [99, 315], [123, 324], [176, 324], [201, 320], [213, 313], [230, 295], [264, 281]];
    const cikan = [ [264, 281], [276, 268], [276, 151], [260, 113], [245, 72], [211, 53]];
    const inen = [ [261, 108], [267, 138], [264, 176], [264, 246], [264, 276]];
    const sonN = i === 7 ? 1: varMi(0) ? 2: 4;
    return dizi(7, j => omur(227, 157 + j*31, .98))
      + P('M246 142Q268 129 291 139V332Q286 366 266 374Q246 357 246 342Z', 'basic-soft', 'basic', 1.5)
      + P('M256 140H281L282 307Q272 353 269 351Q258 339 256 315Z', kemik, 'warn')
      + G(150, 4, beyin()) + G(5, 240, cilt(t, .85))
      + kanal(S.d(pts.slice(3)), 'warn', 12, kemik)
      + S.cizgi(pts, {renk: 'basic', w: 3.2}) + S.akis(pts.slice(0, 6), t, {n: varMi(0) ? 2: 5, r: 3.6, renk: 'basic'})
      + S.akis(pts.slice(5), t, {n: varMi(1) ? 1: 3, r: 3.6, renk: 'basic'})
      + S.ok(cikan, {renk: 'basic', w: 3.8}) + S.akis(cikan, t, {renk: 'basic', n: sonN, hiz: .28, r: 4.2})
      + S.ok(inen, {renk: 'clin', w: 3}) + S.akis(inen, t, {renk: 'clin', n: varMi(4) ? 7: 3, hiz: .32, r: 3.5})
      + noron(264, 281, .88)
      + B(4, 26, 'Centros superiores') + kil(124, 22, 205, 42)
      + B(4, 69, 'Vía ascendente', 'basic') + kil(85, 66, 249, 84, 'basic')
      + B(4, 95, 'Control descendente', 'clin') + kil(106, 95, 266, 151, 'clin')
      + B(4, 217, 'Asta dorsal') + kil(131, 213, 258, 274)
      + M(83, 391, 'Herida') + M(195, 389, 'Nervio') + kil(193, 374, 204, 322)
      + sinirDemeti(169, 160, 1.05) + kil(159, 185, 207, 311, 'warn')
      + h.map(n => hedef(...[ [87, 296], [208, 316], [264, 281], [246, 73], [264, 176]][n], t, 'clin', n === 0 ? 20: 13)).join('');
  }
  const yerler = ['COX', 'Fibra periférica', 'Médula espinal', 'Receptor μ', 'Vía descendente', 'Ca²⁺ · α₂δ', 'NMDA', 'Múltiples dianas'];

  // Hedefe yakından bakış. Dıştaki halka, büyük sahnede işaretlenen bölgeyi büyütür.
  function hedefAyrinti(S, i, t) {
    const kenar = E(0, 0, 50, 50, 'paper', 'line', 2) + E(0, 0, 46, 46, 'clin-soft', 'clin', 1.3);
    const tabaka = zar(-36, -5, 72, 'basic');
    let s = '';
    switch (i) {
      case 0:
        s = G(0, -26, coxCebi(S, t, false, true, false), .66);
        break;
      case 1:
        s = sinirDemeti(0, 0, 1.02) + dizi(10, j => E(40*cos(PI*j/5), 40*sin(PI*j/5), 3, 3, 'clin', 'paper'));
        break;
      case 2:
        s = G(-5, 0, epiduralKateter(), 1.06)
          + dizi(8, j => E(20 + 2*cos(j), j*3.2 - 12, 2, 2, 'clin'));
        break;
      case 3:
        s = tabaka + G(0, 0, muReseptor(t, true))
          + E(-9, 33, 6, 4, 'clin', 'paper') + E(3, 31, 7, 5, 'clin', 'paper');
        break;
      case 4:
        s = P('M-13 -37L-13 -30C-41 -18 -33 0 -4 -2L4 -2Q42 0 14 -30V-37', 'clin-soft', 'clin', 2)
          + vezikul(-11, -17, 'clin', .58) + vezikul(9, -19, 'clin', .64)
          + zar(-27, 14, 54, 'clin') + S.akis([ [0, -9], [0, 15]], t, {n: 3, r: 3, renk: 'clin'})
          + S.akis([ [5, -9], [16, 14]], t, {n: 3, r: 2.8, renk: 'clin'});
        break;
      case 5:
        s = tabaka + R(-16, -10, 10, 28, 'clin-soft', 'clin', 4, 2) + R(6, -10, 10, 28, 'clin-soft', 'clin', 4, 2)
          + E(-19, -13, 9, 7, 'clin', 'paper') + E(-24, -21, 7, 6, 'accent', 'paper')
          + hedef(-19, -14, t, 'accent', 11)
          + S.akis([ [0, -36], [0, 29]], t, {n: 2, hiz: .12, r: 3, renk: 'clin'});
        break;
      case 6:
        s = tabaka + nmda(S, t, true, false);
        break;
      default:
        s = G(0, 0, kesit(), .44) + noron(-19, -16, .63, 'clin')
          + S.akis([ [-40, -28], [-21, -15]], t, {n: 2, r: 3.4, renk: 'basic'})
          + S.akis([ [10, -29], [-17, -14]], t, {n: 3, r: 3, renk: 'clin'});
    }
    return kenar + s;
  }
  function detayliYol(S, t, i, h) {
    const renk = h.includes(2) ? 'clin': 'basic';
    return G(505, 119, kesit(), 1.16)
      + noron(456, 79, 1.1, renk)
      + kanal('M397 57Q420 54 448 78', 'basic', 5)
      + S.akis([ [397, 57], [420, 59], [448, 78]], t, {n: 3, r: 3})
      + M(508, 24, 'Corte espinal') + kil(532, 132, 460, 86, 'clin')
      + G(573, 155, hedefAyrinti(S, i, t))
      + M(503, 227, 'Diana · ' + yerler[i], 'clin', 700, 17);
  }
  VIZ.ag03a_yol = el => kur(el, {
    vb: [640, 432], vbDar: [360, 558], hareket: true, baslik: 'Señal ascendente de la herida a los centros superiores y control descendente',
    secenek: sec('Intervención', hedefler.map(r => r[0])),
    ciz(S, t, p) {
      const d = S.dar, i = +p.i, h = hedefler[i][1], w = d ? 352: 245, H = d ? 147: 173;
      const k = i === 7 ? 1: h.includes(0) ? 2: 4;
      let s = G(2, 3, agriYolu(S, t, i), d ? 1: 1.07);
      if (!d)s += detayliYol(S, t, i, h);
      else s += G(67, 159, hedefAyrinti(S, i, t), .72) + M(67, 118, yerler[i], 'clin', 650, 14);
      const iz = monitor(w, H) + T(15, 27, 'Señal de la herida', 'start', parlak, 600)
        + diken(S, 16, H*.43, w - 32, h.includes(0) ? 4: 8, 25, parlak)
        + T(15, H*.5 + 17, 'Transmisión a los centros superiores', 'start', yesil, 600)
        + diken(S, 16, H - 17, w - 32, k, 25, yesil);
      return s + G(d ? 4: 388, d ? 404: 249, iz);
    }, metin: p => hedefler[p.i][2] + '.' + K(hedefler[p.i][3])
  });

  // Flanş, piston, conta, hazne ve bağlantı ucu.
  function enjektor(r, doluluk = .72) {
    const x = 30 + (1 - doluluk)*85;
    return R(0, -3, x, 6, 'chip', 'muted', 1) + R(0, -13, 5, 26, 'line', 'muted', 1.5)
      + R(29, -12, 90, 24, 'paper', 'muted', 3, 1.6)
      + R(x, -10, 118 - x, 20, ton(r, 37)) + R(x - 3, -10, 6, 20, 'muted', 'ink', 1)
      + R(26, -18, 4, 36, 'chip', 'muted', 1) + R(119, -5, 11, 10, 'paper', 'muted', 2)
      + R(128, -6, 9, 12, ton(r, 40), r, 1.5)
      + dizi(15, i => L(37 + 5*i, -11, 37 + 5*i, i%3 ? -6: -3, 'muted', 1))
      + op(.7, L(35, 6, 115, 6, 'paper', 3));
  }
  // HKA · Tablo 81.1. Ekrandaki değerler ve talep modeli aynı ayarlardan beslenir.
  function pompa(p) {
    const aktif = +p.i, d = p.doz.toFixed(1).replace('.', ',');
    const govde = 'M13 32Q16 25 22 25H156Q170 25 173 40L179 174L174 203Q172 211 163 211H16Q8 211 7 203L2 173Z';
    return R(85, 1, 9, 245, 'line', 'muted', 3) + L(88, 2, 88, 241, 'paper', 2)
      + P('M36 32V17Q37 8 45 8H132Q144 8 144 17V30H133V20H47V32Z', 'chip', 'muted')
      + G(3, 4, P(govde, 'muted')) + P(govde, 'chip', 'muted', 2)
      + R(14, 34, 151, 88, 'muted', 'ink', 9) + R(19, 39, 141, 77, ekran, 'screen', 6)
      + T(25, 59, 'Morfina', 'start', 'screen-ink', 500, 14) + T(153, 59, d + ' mg', 'end', yesil, 700, 16)
      + T(25, 82, 'Bloqueo', 'start', 'screen-ink', 500, 14) + T(153, 82, p.kilit + ' min', 'end', parlak, 700, 16)
      + L(24, 89, 155, 89, 'screen-muted', .8)
      + T(25, 107, 'Basal', 'start', 'screen-ink', 500, 14) + T(153, 107, aktif ? 'Activada': 'Desactivada', 'end', aktif ? yesil: 'screen-ink', 700, 15)
      + dizi(4, j => R(19 + j*27, 126, 20, 10, 'paper', 'muted', 3))
      + E(147, 131, 7, 7, aktif ? 'clin': 'line', 'muted') + E(145, 129, 2, 2, 'paper')
      + R(10, 143, 163, 50, 'basic-soft', 'muted', 4, 1.5)
      + R(14, 148, 155, 39, 'paper', 'line', 3) + G(19, 168, enjektor('clin', .75))
      + R(153, 162, 24, 12, 'clin-soft', 'clin', 2)
      + kanal('M177 168Q199 166 194 195T157 226H129Q100 226 117 258', 'clin', 5)
      + R(109, 251, 21, 10, 'clin-soft', 'clin', 2) + P('M124 261l12 13', 'none', 'muted', 2.2)
      + R(60, 197, 60, 6, 'muted', 'none', 2)
      + P('M14 196C-1 222 10 318 42 302Q60 294 48 279', 'none', 'ink', 4)
      + don(44, 253, -16, R(28, 222, 34, 65, 'chip', 'muted', 14, 2) + E(45, 239, 13, 13, 'muted', 'ink')
        + E(45, 238, 10, 10, 'clin', 'paper', 1.5) + E(42, 235, 4, 2, 'clin-soft')
        + dizi(3, j => L(38, 261 + j*5, 52, 261 + j*5, 'muted', 1.6)));
  }

  function pompaPanosu(S, p) {
    if (!S.dar)return G(8, 4, pompa(p))
      + B(9, 348, 'Botón del paciente') + kil(49, 328, 45, 270)
      + T(184, 302, 'Vía i.v.', 'end', 'clin', 700) + kil(160, 283, 125, 257, 'clin');
    return G(7, 4, pompa(p)) + B(210, 35, 'PCA i.v.')
      + T(210, 73, 'Dosis a demanda') + kil(206, 68, 167, 55)
      + T(210, 111, 'Intervalo de bloqueo') + kil(206, 106, 167, 84)
      + T(210, 150, +p.i ? 'Sigue el flujo basal': 'Basal desactivada', 'start', 'clin', 600)
      + kil(206, 151, 166, 112, 'clin') + T(210, 218, 'Vía i.v.') + kil(205, 214, 186, 226)
      + T(210, 278, 'Botón del paciente') + kil(201, 273, 65, 268);
  }
  // Boyutsuz öğretim modeli. Düzeyler, katsayılar ve talepler klinik kestirim değildir.
  function talep(p) {
    const iz = [], istek = [];
    let duzey = .15, sonDoz = - 20;
    for (let m = 0; m <= 240; m++) {
      duzey = duzey*.961 + (+p.i ? .138: 0);
      iz.push([m, duzey]);
      if (duzey<1.05 && m%4 === 0) {
        const ver = m - sonDoz >= p.kilit;
        if (ver) {duzey += p.doz; sonDoz = m; iz.push([m, duzey]);}
        istek.push({m, ver});
      }
    }
    return {iz, istek};
  }
  function dozGrafigi(S, p) {
    const d = S.dar, w = d ? 355: 420, h = d ? 243: 374;
    const X = m => 16 + m*(w - 34)/240, Y = v => h - 94 - v*(h - 151)/4;
    const {iz, istek} = talep(p);
    let s = B(5, 20, 'Nivel relativo de opioide')
      + ['warn', 'basic', 'crit'].map((r, i) => {
        const a = [0, 1.05, 2.64][i], b = [1.05, 2.64, 4][i];
        const x = [8, 92, 190][i];
        return R(X(0), Y(b), X(240) - X(0), Y(a) - Y(b), r + '-soft')
          + R(x, 31, 13, 12, r + '-soft', r, 2)
          + T(x + 19, 42, ['Dolor', 'Analgesia', 'Sedación excesiva'][i], 'start', 'ink', 550, 14);
      }).join('')
      + dizi(5, i => L(X(i*60), Y(4), X(i*60), Y(0) + 36) + M(X(i*60), Y(0) + 54, i*60, 'muted', 500, 14))
      + L(X(0), Y(4), X(0), Y(0), 'muted') + L(X(0), Y(0), X(240), Y(0), 'muted')
      + S.cizgi(iz.map(([x, y]) => [X(x), Y(y)]), {renk: 'clin', w: 2.4});
    const y = Y(0);
    s += istek.map(({m, ver}) => (ver ? R(X(m), y + 6, X(min(240, m + p.kilit)) - X(m), 6, 'accent-soft', 'accent', 1, .6): '')
      + E(X(m), y + (ver ? 21: 31), 2.5, 2.5, ver ? 'clin': 'paper', 'clin', 1.2)).join('');
    return s + T(w - 9, 22, 'Tiempo (min)', 'end', 'muted')
      + E(14, h - 13, 4, 4, 'clin') + T(23, h - 8, 'Administrada', 'start', 'ink', 500, 14)
      + E(99, h - 13, 4, 4, 'paper', 'clin', 1.5) + T(108, h - 8, 'Rechazada', 'start', 'ink', 500, 14)
      + R(215, h - 17, 24, 8, 'accent-soft', 'accent', 2) + T(246, h - 8, 'Intervalo de bloqueo', 'start', 'ink', 500, 14);
  }
  VIZ.ag03a_hka = el => kur(el, {
    vb: [640, 388], vbDar: [360, 560], baslik: 'Bomba de morfina i.v., intervalo de bloqueo y registro de demandas',
    secenek: sec('Perfusión basal', ['Basal desactivada', 'Basal activada']),
    param: [aralik('doz', 'Demanda de morfina', .5, 2.5, .5, 1, 'mg'), aralik('kilit', 'Bloqueo', 5, 10, 1, 8, 'dk')],
    ciz: (S, t, p) => pompaPanosu(S, p) + G(S.dar ? 2: 217, S.dar ? 314: 5, dozGrafigi(S, p)),
    metin: p => (+p.i ? 'El flujo basal continúa sin ninguna demanda.' + K(1059) + ' En el adulto sin tratamiento opioide previo aumentan los eventos respiratorios sin ganancia analgésica.' + K(1059):
      (p.doz<1 ? 'Un bolo pequeño puede no bastar para aliviar el dolor.': p.doz>1 ? 'Una dosis a demanda excesiva puede aumentar el riesgo de depresión respiratoria.': 'Cuando el dolor cede, el paciente no pide otra dosis.') + K(1058)) + 
      ' El marcador lleno indica la dosis administrada y el vacío la petición rechazada durante el bloqueo.' + K(1058) + ' No se ha demostrado efecto clínico al cambiar el bloqueo dentro del rango de 5–10 min.' + K(1059)
  });

  // Uygulama yolu simgeleri. Çizimlerdeki doluluk miktar veya konsantrasyon göstermez.
  function ampul(r) {
    return P('M-5 -32Q-5 -36 0 -36T5 -32L7 -20L4 -13Q11 -6 11 1V27Q11 31 6 31H-6Q-11 31 -11 27V1Q-11 -6 -4 -13L-7 -20Z', 'paper', 'muted', 1.6)
      + P('M-9 0Q0 4 9 0V26Q9 29 6 29H-6Q-9 29 -9 26Z', ton(r, 36))
      + R(-11, 6, 22, 15, 'paper', r, 1.5) + L(-6, 10, 6, 10, r, 2) + L(-6, 15, 2, 15, r, 1.3)
      + L(-4, -14, 4, -14, r, 3) + E(0, -22, 2, 2, r) + L(-6, 23, -6, 27, 'paper', 2);
  }
  function tablet(r) {
    return don(0, 0, -27, P('M-23 -3L-22 7C-19 23 18 23 22 7L23 -4Z', ton(r, 34), r, 1.5)
      + E(0, -3, 23, 15, 'paper', r, 1.6)
      + P('M-6 -17L6 11L10 10L-2 -17Z', ton(r, 24), r, 1)
      + P('M-18 -5Q-16 -10 -10 -11', 'none', ton(r, 50), 2));
  }
  function uygulama(ad, x, y, k) {
    const im = ad.includes('i.m.');
    return G(x, y, im ? don(0, 0, 24, ampul('clin')): tablet('basic'), k);
  }
  function epiduralKateter() {
    const disk = E(0, 0, 31, 28, 'warn-soft', 'warn', 1.5)
      + E(0, 0, 21, 20, 'basic-soft', 'muted', 2)
      + G(0, 0, kesit(), .19, .24)
      + E(0, -24, 3, 2, 'basic', 'basic') + E(-23, -6, 2, 3, 'basic', 'basic');
    return disk + kanal('M46 15L30 15Q20 15 25 -2Q26 -15 14 -20', 'clin', 2.2)
      + R(41, 10, 9, 10, 'clin-soft', 'clin', 1.5);
  }
  function uygulamaYollari(d, i, y) {
    const resim = i ? epiduralKateter(): don(0, 0, -21, ampul('crit'));
    return G(d ? 21: 17, y, resim, d ? .56: .52);
  }

  // Tablo 81.2 → tek orman grafiği. Dar eksende tam ilaç adı, doz ve yol seçim alanında da var.
  function ormanGrafigi(S, liste, secili, genis) {
    const d = S.dar, w = d ? 360: 640, h = d ? 560: 440;
    const x0 = d ? 165: 260, x1 = w - (d ? 17: 83), y0 = d ? 62: 52;
    const aralik = min(d ? 64: 48, (h - y0 - (d ? 92: 69))/liste.length);
    const alt = y0 + aralik*liste.length, son = genis ? 50: 7;
    const X = v => x0 + (v - 1)*(x1 - x0)/(son - 1);
    const tik = genis ? [1, 10, 20, 30, 40, 50]: [1, 2, 3, 4, 5, 6, 7];
    const sayi = (x, y, n, r) => T(x, y, n, 'end', r, 700, 14);
    let s = B(3, 18, 'NNT · IC 95%') + T(w - 4, 18, '← Más eficaz', 'end', 'clin', 650)
      + T(4, y0 - 10, 'Fármaco (mg)', 'start', 'muted', 600, 14)
      + (!d ? sayi(w - 5, y0 - 10, 'NNT', 'muted'): '')
      + tik.map(v => L(X(v), y0 - 4, X(v), alt) + M(X(v), y0 - 10, v, 'muted', 500, 14)).join('')
      + S.cizgi([ [X(2.9), y0 - 4], [X(2.9), alt]], {renk: 'muted', w: 1.6, kesik: true});
    function adKisa(r) {
      return r.ad.replace(' (Figura 81.1)', '').replace(/ mg/g, '').replace(' PO', '')
        .replace(' + paracetamol ', ' + Parac. ').replace('Oxicodona 5 +', 'Oxi. 5 +')
        .replace('Codeína 60 +', 'Cod. 60 +');
    }
    liste.forEach((r, j) => {
      const y = y0 + (j + .5)*aralik, [a, b] = r.aralik.map(X), aktif = r === secili;
      const c = aktif ? 'accent': ['', 'basic', 'clin', 'warn'][r.grup];
      const ad = d ? adKisa(r): r.ad.replace(' (Figura 81.1)', '').replace(/ mg/g, '').replace('paracetamol', 'parac.');
      const z = d ? 14: 14.5;
      s += `<g data-sira="${r.id}" class="ag03a-satir"><title>${S.esc(r.ad)} · ${r.n} (${r.ga})</title>`
        + op(aktif ? .84: .001, R(1, y - aralik/2, w - 2, aralik, aktif ? 'accent-soft': 'paper', 'none', 3))
        + (aktif ? R(1, y - aralik/2, 4, aralik, 'accent', 'none', 2): '')
        + T(8, y + 4.8, S.esc(ad), 'start', aktif ? 'accent-ink': 'ink', aktif ? 720: 500, z)
        + L(a, y, b, y, c, aktif ? 3.6: 2.4) + L(a, y - 4, a, y + 4, c, 1.6) + L(b, y - 4, b, y + 4, c, 1.6)
        + E(X(r.m), y, aktif ? 5.6: 4.2, aktif ? 5.6: 4.2, c, 'paper', 1.1)
        + (!d ? sayi(w - 6, y + 5, r.n, c): '') + '</g>';
    });
    const a = alt + 17;
    s += S.cizgi([ [5, a - 4], [37, a - 4]], {kesik: true, renk: 'muted', w: 1.7})
      + T(43, a, 'Morfina i.m. 10 mg · 2,9', 'start', 'muted', 500, 14);
    const {m, n, ga} = secili, u = Math.ceil(m), y = h - 17;
    const veri = `NNT ${n}  ·  IC 95% ${ga}`;
    s += B(d ? 5: 8, d ? y - 25: y + 5, veri, 'accent-ink', 15)
      + uygulama(secili.ad, d ? 320: 261, d ? y - 30: y - 6, .68)
      + T(d ? 286: 239, d ? y - 25: y - 22, secili.ad.includes('i.m.') ? 'i.m.': 'PO', 'middle', 'muted', 600, 14);
    const dx = 19;
    s += dizi(u, j => E((d ? 14: 295) + dx*j, y, 7, 7, j ? 'paper': 'accent', j ? 'muted': 'accent', 1.4));
    if (h - alt>173) {
      // Ayrı büyütmede güven sınırları tam ölçek konumunu kaybetmez.
      const y1 = (a + y - 25)/2 + 5, A = secili.aralik[0], B = secili.aralik[1], x = v => 34 + (v - A)*(w - 68)/(B - A);
      s += M(w/2, y1 - 36, 'Intervalo de confianza del fármaco seleccionado', 'muted', 500, 14) + L(34, y1, w - 34, y1, 'accent', 4)
        + [A, B].map((v, i) => L(x(v), y1 - 7, x(v), y1 + 7, 'accent', 2) + M(x(v), y1 + 24, ga.split('–')[i])).join('')
        + E(x(m), y1, 6, 6, 'accent', 'paper', 1.5) + M(x(m), y1 - 12, n, 'accent-ink', 700);
    }
    return `<svg viewBox="0 0 ${w} ${h}" class="sk-svg" role="img" aria-label="NNT e intervalos de confianza">${s}</svg>`;
  }
  VIZ.ag03a_nnt = el => {
    const satirlar = Array.from(el.closest('section').querySelectorAll('tbody tr'), (tr, id) => {
      const [ad, n, ga] = Array.from(tr.cells, c => c.textContent);
      const say = s => Number(s.replace(',', '.'));
      const grup = /\+|Gabapentin|^Asetaminofen/.test(ad) ? 3: /Morfin|Oksikodon|Kodein|Tramadol/.test(ad) ? 2: 1;
      return {id, ad, n, ga, grup, m: say(n), aralik: ga.split('–').map(say)};
    });
    const {esc} = SEKIL.yardim(false);
    let grup = 0, secili = satirlar[0], liste = [];
    el.innerHTML = '<div class="seg" role="group" aria-label="Clase de fármaco">'
      + ['Todos', 'AINE / COX-2', 'Opioide', 'Combinación / otros'].map((ad, i) => '<button type="button" data-grup="' + i + '">' + ad + '</button>').join('')
      + '</div><label class="ag03a-switch"><input type="checkbox">Escala amplia · 1–50</label>'
      + '<select aria-label="Fármaco y dosis"></select><div class="ag03a-orman"></div><div class="ag03a-read"></div>';
    const orman = el.querySelector('.ag03a-orman'), oku = el.querySelector('.ag03a-read');
    const kutu = el.querySelector('input'), secim = el.querySelector('select');
    const cap = el.closest('.viz').querySelector('.viz-cap');
    const yaz = h => window.REF ? window.REF(h): h;
    const goster = () => {
      const {id, ad, n, ga} = secili;
      secim.value = String(id);
      const S = SEKIL.yardim(el.clientWidth>0 && el.clientWidth<560);
      orman.innerHTML = ormanGrafigi(S, liste, secili, kutu.checked);
      const mesaj = '<strong>' + S.esc(ad) + '</strong> · NNT ' + n + ' (IC 95% ' + ga + ').' + K(ad.startsWith('Paracetamol') ? '1060–1061': 1060);
      cap.innerHTML = yaz(mesaj + ' El punto de color representa al paciente adicional que, frente a placebo, logra un alivio superior al 50%.' + K('1060–1061') + ' El número de puntos se redondea al alza.' + K(1060));
    };
    function filtre() {
      liste = satirlar.filter(r => (!grup || r.grup === grup) && (kutu.checked || r.m <= 7));
      if (!liste.includes(secili))secili = liste[0];
      el.querySelectorAll('[data-grup]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.grup === grup));
      secim.innerHTML = liste.map(r => `<option value="${r.id}">${esc(r.ad)}</option>`).join('');
      oku.textContent = kutu.checked ? '': 'Active la escala amplia para la gabapentina y la codeína sola.';
      goster();
    }
    el.onclick = e => {
      const b = e.target.closest('[data-grup]'), r = e.target.closest('[data-sira]');
      if (b) {grup = +b.dataset.grup; filtre();}
      else if (r) {secili = satirlar[r.dataset.sira]; goster();}
    };
    kutu.onchange = filtre;
    secim.onchange = () => {secili = satirlar[ +secim.value]; goster();};
    filtre();
    const ro = window.ResizeObserver ? new ResizeObserver(goster): null;
    if (ro)ro.observe(el);
    return () => {el.onclick = kutu.onchange = secim.onchange = null; if (ro)ro.disconnect();};
  };

  // Fosfolipit çift tabakası ve açılıp kapanan enzim cepleri.
  function zar(x, y, w, r) {
    const n = floor(w/9), dx = w/n;
    const yarim = dizi(n, j => G((j + .5)*dx, 0, P('M-1.6 1v4l-1 4M1.6 1l1 5 -1.5 3', 'none', ton(r, 61), 1.35)
      + E(0, 0, 3.2, 3.2, ton(r, 49), r, 1)));
    return G(x, y, yarim + G(0, 20, yarim, 1, -1));
  }
  // Enzim ve hedef dokular · K8 C2 s. 1060–1061.
  function coxCebi(S, t, iki, kapali, adGoster = true) {
    const r = kapali ? 'muted': 'basic';
    const dis = 'M-9 0Q-27 -9 -37 5Q-59 9 -48 29C-63 43 -39 70 -20 63C-10 78 10 67 16 64Q42 72 43 49Q60 32 44 20Q42 -5 20 1L9 1'
      + (iki ? 'V12Q35 9 31 24Q29 32 9 28': 'L8 16') + 'L7 38Q0 51 -8 37Z';
    let s = P(dis, ton(r, 20), r, 2)
      + P('M-45 23Q-21 30 -24 12M-35 43q17 -9 18 4t21 8M35 34q-21 1 -11 17', 'none', ton(r, 59), 2.7)
      + P('M-26 2Q-39 7 -37 15M-40 48Q-37 55 -26 55M18 58Q29 60 33 54', 'none', 'paper', 3)
      + E(-31, 32, 4, 4, r) + E(18, 43, 4, 4, r);
    if (kapali) {
      s += P(iki ? 'M-6 3H6L8 15H23Q30 20 22 25H6V33Q0 40 -6 33Z': 'M-6 2H6V34Q0 40 -6 34Z', 'clin', 'clin', 2)
        + E(0, 5, 7, 6, 'clin-soft', 'clin', 2) + hedef(0, 18, t, 'clin', 20);
    } else s += S.akis([ [0, -20], [0, 36]], t, {renk: 'warn', r: 3.8, n: 4, hiz: .45});
    return !adGoster ? s: s + M(0, 89, 'COX-' + (iki ? 2: 1) + (kapali ? ' ↓': ''), kapali ? 'clin': 'basic', 700, 16);
  }
  function damar(w, h, t, dar) {
    const y = h/2;
    const duvar = (yon, kalin) => {
      const u = y + yon*(h*.32 + kalin), v = y + yon*((dar ? .1: .29)*h + kalin);
      return `M0 ${u}C${w*.25} ${u} ${w*.26} ${v} ${w*.5} ${v}S${w*.75} ${u} ${w} ${u}`;
    };
    let s = R(0, h*.17, w, h*.66, 'crit-soft');
    for (const yon of [-1, 1]) {
      const d = duvar(yon, 0);
      s += P(d + `V${yon<0?0:h}H0Z`, 'paper') + P(duvar(yon, 6), 'none', ton('crit', 46), 10)
        + P(d, 'none', 'crit', 2) + P(duvar(yon, 11), 'none', et, 1);
      s += dizi(8, j => {
        const a = (j + .5)/8, v = .32 - (dar ? .22: .03)*sin(PI*a)**3;
        return E(w*a, y + yon*(h*v + 5), 4, 1.8, 'crit');
      });
    }
    const n = dar ? 3: 8;
    return s + dizi(n, j => {
      const z = (t*(dar ? .12: .32) + j/n)%1;
      return alyuvar(7 + z*(w - 14), y + (dar ? 2: 10)*sin(15*z + j), sin(j*5)*35, dar ? .65: .85);
    });
  }
  function trombosit(t, daginik) {
    return damar(155, 68, t, false) + dizi(9, j => {
      const x = daginik ? 10 + ((j/9 + t*.24)%1)*134: 65 + j%3*11 + 3*sin(j*7);
      const y = daginik ? 35 + 12*cos(t + j*4): 23 + floor(j/3)*8;
      return G(x, y, don(0, 0, j*37, P('M-6 0L-10 -5L-3 -3L1 -7L3 -3L9 -5L5 1L8 5L1 3L-3 6L-3 2Z', ton('warn', 64), 'warn', .85)
        + E(0, 0, 3.5, 2.5, 'warn-soft', 'warn', 1) + E(0, 0, 1.1, 1.1, 'warn')));
    });
  }
  function mukoza(inci) {
    const d = 'M3 15Q24 9 47 15T92 15T148 14';
    return R(1, 26, 151, 51, ton(et, 23), et, 2)
      + P('M0 64Q27 53 50 62T107 65T152 61', 'none', 'crit', 3)
      + dizi(11, i => G(1 + i*13.7, 24 + 3*sin(i*.92), P('M0 32V6Q5 -5 13 4L12 33Z', ton(et, 34), et, 1.2)
        + E(6, 23, 3.6, 6, ton('crit', 56), et, .8) + E(7, 7, 4, 4, 'warn-soft')))
      + P(d, 'none', ton('clin', 42), inci ? 4: 16) + P(d, 'none', 'clin', inci ? 1.5: 3)
      + dizi(inci ? 4: 12, j => E(5 + j*12, 15 - 3*cos(j*.9), 2.5, 2, 'paper'));
  }
  function bobrek() {
    return P('M18 4C44 -10 71 18 66 50C62 79 35 95 11 80C-2 72 1 57 12 50Q21 43 12 36C-4 27 2 9 18 4Z', ton(et, 41), et, 2)
      + P('M10 23Q18 1 43 12M37 78Q52 73 57 59', 'none', 'paper', 2.7)
      + P('M0 45Q32 44 32 20L36 33L51 29L37 44L48 61L30 54L26 70L20 51H0Z', 'warn-soft', 'warn', 1.4)
      + dizi(5, i => don(23, 43, 52*i - 106, P('M31 43L54 34Q59 43 54 51Z', ton('crit', 70), et, 1)));
  }
  function renal(t, dar) {
    return G(0, 20, damar(88, 48, t, dar))
      + G(91, 1, bobrek(), .96) + kanal('M86 44H105L117 37', 'crit', 4) + kanal('M90 51H107L117 59', 'basic', 3);
  }
  VIZ.ag03a_cox = el => kur(el, {
    vb: [640, 432], vbDar: [360, 558], hareket: true, baslik: 'Bloqueo de los bolsillos de unión de la COX y sus efectos en las plaquetas, el estómago, la inflamación y el riñón',
    secenek: sec('Enzima', ['Sin fármaco', 'AINE convencional', 'Selectivo para COX-2']),
    ciz(S, t, p) {
      const d = S.dar, w = S.w, bir = p.i === '1', iki = +p.i>0, risk = iki && p.ek;
      let s = M(w/2, 15, 'Ácido araquidónico', 'warn', 700, 16)
        + zar(7, 36, w - 14, 'basic')
        + P(`M${w/2-47} 28l9 -5 10 5 9 -5 10 5 9 -5 10 5 9 -5 10 5 9 -5 10 5`, 'none', 'warn', 2.8)
        + dizi(2, j => {
          const x = w*(j ? .75: .25);
          return S.ok([ [w/2, 62], [x, 62], [x, 78]], {renk: 'warn', w: 1.7})
            + G(x, 82, coxCebi(S, t, j, j ? iki: bir));
        });
      const dokular = [trombosit(t, bir), mukoza(bir), G(0, -8, cilt(t, iki ? .1: 1), .88, .77), renal(t, risk)];
      const adlar = [bir ? 'TXA₂ disminuye': 'Agregado plaquetario', bir ? 'Menor protección': 'Mucosa gástrica', iki ? 'Menor estímulo': 'Inflamación', risk ? 'Puede bajar el flujo': 'Flujo sanguíneo renal'];
      const pos = d ? [ [12, 205], [12, 387], [192, 204], [192, 387]]: [ [4, 259], [165, 259], [326, 257], [486, 259]];
      s += L(w/2, 69, w/2, S.h - 14);
      if (d)s += L(7, 361, w - 7, 361);
      else {
        // İki izoformun ortak inhibisyonunda renal duyarlılık ayrı okunur.
        const dallar = [ [160, 79, bir], [160, 237, bir], [480, 398, iki]];
        s += dallar.map(([x, X, az]) => S.ok([ [x, 184], [x, 206], [X, 206], [X, 240]], {renk: az ? 'clin': 'muted', kesik: az, w: 1.6})).join('')
          + M(555, 209, 'Efecto renal', 'muted', 500, 14)
          + S.ok([ [566, 217], [566, 244]], {renk: risk ? 'crit': 'muted', w: risk ? 3: 1.5, kesik: !p.ek});
      }
      return s + dokular.map((v, j) => {
        const [x, y] = pos[j], k = d ? 1: .95;
        const renk = j === 3 && risk ? 'crit': (j<2 ? bir: j === 2 && iki) ? 'clin': 'ink';
        const a = x + 76*k;
        return G(x, y, v, k) + M(a, y + 124, adlar[j], renk, 650, 14)
          + kil(a, y + 105, a, y + [48, 19, 58, 46][j], renk)
          + (j === 3 && p.ek ? M(a, y + 149, 'Hipovolemia', risk ? 'crit': 'warn', 600, 14): '');
      }).join('');
    },
    metin: p => ['La COX-1 participa en la hemostasia y la protección gástrica; la COX-2, en la inflamación, el dolor y la fiebre.' + K(1060),
      'Se suprimen ambas isoformas; disminuyen el tromboxano A₂ y la agregación plaquetaria.' + K(1060),
      'La inhibición plaquetaria es mínima y las complicaciones gastrointestinales son menos frecuentes.' + K(1061) + ' El uso prolongado aumenta el riesgo cardiovascular.' + K(1061)][p.i] + 
      (p.ek ? ' La hipovolemia aumenta el riesgo de disfunción renal con los AINE.' + K(1061): '')
  }, 'Hipovolemia');

  // Dorsal boynuz sinapsı · K8 C2 s. 1055, 1062–1063.
  function mitokondri(x, y, a) {
    return G(x, y, don(0, 0, a, P('M-22 -4C-13 -15 17 -12 22 -4C32 14 11 8 -1 10Q-32 12 -22 -4Z', kemik, 'warn', 1.4)
      + P('M-20 1L-15 -3L-10 5L-6 -6L-1 5L5 -5L10 4L13 -4L18 3', 'none', 'warn', 1.6)));
  }
  function vezikul(x, y, r, k = 1) {
    return G(x, y, E(0, 0, 14, 14, 'paper', r, 1.7) + E(0, 0, 11, 11, r + '-soft', ton(r, 43))
      + dizi(5, i => E(i ? 6*cos(i*1.57): 0, i ? 6*sin(i*1.57): 0, 2.3, 2.3, r)), k);
  }
  // Uçlar kendi koordinatlarında çizilir. Aktif bölge y=160, kalsiyum kanalı y=100.
  function uc(S, t, inen, i) {
    const r = inen ? 'clin': 'basic', gab = i === 1, tra = i === 3, ase = i === 4;
    const dis = 'M-30 0L-30 34C-30 48 -80 52 -81 103Q-83 148 -37 157Q-23 160 -12 158C-16 132 16 132 12 158Q28 160 47 154C90 143 92 78 55 55Q31 44 30 30V0';
    let s = P(dis, ton(r, 19), r, 3) + G(0, 3, P(dis, 'none', ton(r, 59), 1.4), .94, .95)
      + P('M-13 2V29Q-13 46 -22 55M7 1V46M17 1V23Q16 38 30 47', 'none', ton(r, 52), 2)
      + mitokondri(21, 63, 28) + mitokondri(-40, 76, -29)
      + vezikul(-20, 105, r) + vezikul(14, 105 + 3*sin(t*2), r)
      + vezikul(46, 123, r, .91) + vezikul(-40, 131, r, .88)
      + vezikul(56, 90, r, .74)
      + dizi(6, j => E(-54 + 16*j, 47 + sin(2*j + t)*6 + (j === 0 || j === 5 ? 35: 16), 2, 2, r));
    if (!inen) {
      s += R(-91, 88, 24, 9, 'clin-soft', 'clin', 4, 2) + R(-91, 103, 24, 9, 'clin-soft', 'clin', 4, 2)
        + E(-92, 88, 8, 7, 'clin', 'paper', 1.2)
        + S.akis([ [-123, 100], [-77, 100], [-48, 107]], t, {renk: 'clin', n: gab ? 1: 5, hiz: gab ? .16: .46, r: 3.7});
      if (gab)s += hedef(-93, 88, t, 'accent', 12) + E(-100, 82, 7, 5, 'accent', 'paper');
    } else {
      s += don(55, 147, -31, R(42, 136, 26, 21, 'paper', 'clin', 6, 2)
        + P('M47 138L51 145L49 155M63 138L59 145L61 155', 'none', 'clin', 3));
      if (tra)s += hedef(56, 147, t, 'accent', 15) + engel(56, 147);
      if (ase)s += hedef(-2, 151, t, 'clin', 20);
    }
    const n = inen ? (tra || ase ? 10: 5): gab ? 2: 9;
    return s + dizi(n, j => {
      const u = (t*.45 + j/n)%1;
      const x = sin(j*2.4 + t)*u*37;
      return E(x, 146 + u*71, 3.6, 3.6, inen ? (j%3 === 0 && !ase ? 'warn': 'clin'): 'basic', 'paper', .8);
    });
  }
  const engel = (x, y) => L(x - 7, y - 7, x + 7, y + 7, 'crit', 4.6) + L(x + 7, y - 7, x - 7, y + 7, 'crit', 4.6);
  function nmda(S, t, blok, gab) {
    const yarim = P('M-18 -16Q-22 -26 -12 -24Q-4 -21 -6 -6V13Q-1 23 -12 23Q-19 25 -16 7L-20 -4Z', lif, 'basic', 2)
      + P('M-16 -18Q-9 -17 -12 -11L-11 16', 'none', 'paper', 1.8);
    return R(-15, -5, 30, 22, 'paper') + yarim + G(0, 0, yarim, -1, 1)
      + (blok ? hedef(0, 1, t, 'accent', 21) + engel(0, 0):
        S.akis([ [0, -15], [0, 31]], t, {n: gab ? 1: 4, hiz: .63, r: 3.4, renk: 'basic'}));
  }
  function muReseptor(t, aktif) {
    return dizi(7, j => G(j*5 - 15, 0, R(-2.5, -9, 5, 29, j%2 ? ton('clin', 45): 'clin-soft', 'clin', 2.5, 1.3)
      + (j<6 ? P(j%2 ? 'M0 -8q2 -9 5 0': 'M0 19q2 10 5 0', 'none', 'clin', 1.7): '')))
      + P('M-18 -19Q0 -4 18 -19', 'none', 'clin', 3)
      + (aktif ? E(0, -19, 8, 6, 'accent', 'warn') + hedef(0, 0, t, 'accent', 22): '');
  }
  VIZ.ag03a_sinaps = el => kur(el, {
    vb: [640, 425], vbDar: [360, 534], hareket: true, baslik: 'Liberación de transmisores y dianas receptoras en el asta dorsal',
    secenek: sec('Diana', ['Sin fármaco', 'Gabapentinoide', 'Ketamina', 'Tramadol', 'Paracetamol']),
    ciz(S, t, p) {
      const d = S.dar, i = +p.i, a = d ? 111: 193, b = d ? 267: 466, k = d ? .83: 1.14;
      const y = d ? 58: 42, z = y + 227*k, w = S.w;
      const ca = a - 92*k, geri = b + 55*k, u = (a + b)/2;
      let s = M(a, 21, 'Terminal aferente', 'basic', 700, 16) + M(b, 21, 'Terminal descendente', 'clin', 700, 16)
        + G(a, y, uc(S, t, false, i), k) + G(b, y, uc(S, t, true, i), k)
        + B(6, y + 39, 'α₂δ', 'clin') + kil(18, y + 44, ca, y + 86*k, 'clin')
        + B(4, y + 128*k, 'Ca²⁺', 'clin') + kil(20, y + 111*k, ca, y + 101*k, 'clin')
        + M(b, y + 19, '5-HT', 'clin', 700, 14) + M(b, y + 37, 'NA', 'warn', 700, 14)
        + T(w - 6, z - 30, 'Recaptación', 'end', i === 3 ? 'crit': 'clin', 600, 14)
        + kil(w - 17, z - 46, geri, y + 150*k, 'clin');
      if (i !== 3)s += S.akis([ [b + 21, z - 22], [geri, y + 151*k]], t, {n: 3, renk: 'clin', r: 3.1});
      s += P(`M7 ${z+8}H${w-7}v83Q${w*.65} ${z+67} ${w*.5} ${z+81}T7 ${z+85}Z`, 'basic-soft')
        + zar(8, z - 3, w - 16, 'basic') + G(a, z, nmda(S, t, i === 2, i === 1))
        + G(u, z, muReseptor(t, i === 3))
        + M(a, z + 50, 'NMDA', i === 2 ? 'accent-ink': 'basic', 700, 16)
        + M(u, z + 50, 'μ', 'clin', 700, 18)
        + M(w/2, z + 73, 'Membrana postsináptica')
        + mitokondri(w - 48, z + 48, -15);
      if (!d) {
        const odak = i === 1 ? 'α₂δ': i === 2 ? 'NMDA': i === 3 ? 'μ y recaptación': i === 4 ? '5-HT': 'Asta dorsal';
        return s + G(330, 76, kesit(), .48) + noron(309, 59, .43, 'clin')
          + kil(325, 37, 310, 58, 'clin') + M(330, 26, 'Corte espinal')
          + M(330, 140, odak, 'clin', 650, 14)
          + E(19, 404, 4, 4, 'basic') + T(29, 409, 'Transmisor excitador', 'start', 'ink', 500, 14)
          + E(198, 404, 4, 4, 'clin') + T(208, 409, '5-HT · Serotonina', 'start', 'ink', 500, 14)
          + E(426, 404, 4, 4, 'warn') + T(436, 409, 'NA · Noradrenalina', 'start', 'ink', 500, 14);
      }
      const g = G(69, 439, kesit(), .64) + noron(42, 415, .8)
        + kil(135, 381, 48, 411, 'basic') + B(138, 386, 'Asta dorsal')
        + E(146, 414, 4, 4, 'basic') + T(158, 419, 'Transmisor excitador')
        + E(146, 444, 4, 4, 'clin') + T(158, 449, '5-HT · Serotonina')
        + E(146, 474, 4, 4, 'warn') + T(158, 479, 'NA · Noradrenalina');
      return s + g + M(180, 518, ['Transmisión', 'Menor entrada de Ca²⁺', 'Canal NMDA bloqueado', 'Recaptación suprimida', 'Vía serotoninérgica activa'][i], 'clin', 700, 16);
    },
    metin: p => ['Las señales reguladoras descendentes se unen en el asta dorsal con la señal periférica.' + K(1055),
      'La unión a α₂δ reduce la entrada de calcio y la liberación de transmisor excitador.' + K(1062) + ' En la laparoscopia se ha comunicado un aumento de la depresión respiratoria.' + K(1062),
      'La ketamina antagoniza el receptor NMDA.' + K(1062) + ' Se desaconseja de forma tajante el uso neuroaxial de la forma racémica.' + K(1062),
      'El tramadol es un agonista μ débil y suprime la recaptación de serotonina y noradrenalina.' + K(1062) + ' Está contraindicado con los IMAO.' + K(1063),
      'El paracetamol activa las vías serotoninérgicas descendentes y suprime la síntesis de prostaglandinas.' + K(1062)][p.i]
  });

  // Boyuna kesit. İğne konusun altında, arka elemanlar arasındaki açıklıktan ilerler.
  // K8 C2 s. 1063. Zamanı yalnız kaydırıcı belirler, oynatma taneciklerin hareketini gösterir.
  function spinalKanal() {
    const dura = 'M102 17C87 43 94 67 113 91L113 302Q116 351 156 357Q202 353 202 306V86Q229 41 194 17';
    let s = P('M94 69H246V324Q216 374 147 367Q87 359 90 292Z', 'warn-soft', et)
      + dizi(8, j => G(0, j*34, omur(91, 92, 1, false)))
      + P('M208 79Q230 110 213 137Q207 145 213 163T213 205Q202 224 215 246T221 281Q219 314 201 337', 'none', ton('warn', 38), 13)
      + dizi(12, j => E(212 + 4*sin(j*2), 89 + j*21, 6.4, 9, kemik, 'warn', .75))
      + kanal('M229 77C212 115 247 132 228 173S235 224 229 245L236 268', 'basic', 7)
      + kanal('M232 318L221 342', 'basic', 6)
      + dizi(7, j => E(228 + 4*sin(j*2), 87 + 28*j, 2.5, 4, 'basic'))
      + P(dura, 'basic-soft', 'muted', 4)
      + P('M117 91V304Q118 344 155 352Q196 344 198 306V86', 'none', lif, 1.5)
      + P('M125 19Q109 25 117 44C106 56 120 72 131 76L139 105L138 196Q131 213 138 232L150 256Q157 269 165 239L171 212L168 95Q165 75 181 53L176 19Z', kemik, 'warn', 2)
      + P('M121 45Q134 51 159 44M121 57Q139 63 150 58M129 70Q150 71 159 67M143 93L143 203M162 92L163 216', 'none', ton('warn', 74), 1.3)
      + P('M161 7Q141 -2 120 16Q143 36 182 23L199 27L201 11Z', ton(et, 35), et)
      + P('M174 43C196 20 216 37 210 56Q203 78 174 73Q157 64 174 43Z', ton(et, 41), et)
      + dizi(5, i => G(0, i*4, P('M172 50Q184 40 205 46', 'none', et, 1.1)))
      + dizi(6, i => P(`M${143+i*4} 239Q${128+i*9} 279 ${136+i*7} 334`, 'none', 'warn', 1.4))
      + dizi(6, j => G(0, j*22, P('M140 111L126 129L111 134M168 112L179 130L201 137', 'none', ton('warn', 80), 1.15)));
    // Arka kemik çıkıntıları, epidural venin dışında.
    return s + dizi(8, j => G(244, 105 + j*34, P('M0 -14L17 -7L36 6Q35 11 23 10L5 6L-5 12Z', kemik, 'warn')
      + P('M4 -6L17 2L26 5', 'none', et, 1)));
  }
  function igne(uc, y) {
    return P(`M${uc} ${y+3}l14 -7H307v7Z`, 'chip', 'ink', 1.4)
      + L(uc + 11, y, 303, y, 'clin', 1.8)
      + R(296, y - 7, 12, 14, 'clin-soft', 'clin', 2)
      + P(`M308 ${y-8}l17 -4h18v24h-18l-17 -4Z`, 'clin-soft', 'clin', 1.6)
      + R(339, y - 14, 6, 28, 'paper', 'muted', 2) + L(315, y - 3, 334, y - 3, 'paper', 3);
  }
  function dagilim(S, t, p) {
    const lip = +p.i, h = p.s, ep = p.ek;
    const ilerle = ep ? min(1, h): 1;
    const n = lip ? round(26*exp(-h)): 26;
    let s = '';
    for (let j = 0; j<n; j++) {
      const z = (j + .5)/max(n, 1), dis = ep && z>ilerle;
      const yuksel = dis ? 0: lip ? 66*min(h, 1): 227*min(h/6, 1);
      const x = (dis ? 216: 183) + (dis ? 7: 10)*sin(2.4*j + t);
      const y = 295 - yuksel*z + (h === 0 ? 10: 6)*cos(j*6.77 + t);
      s += E(x, y, 3.3, 3.3, 'clin', 'paper', .8);
    }
    if (ep && h>0 && h<1)s += S.akis([ [220, 288], [191, 288]], t, {n: 3, r: 3.5, renk: 'clin'});
    if (lip && h>0 && h<4) {
      s += S.akis([ [184, 241], [159, 233]], t, {renk: 'clin', n: 2, r: 3})
        + S.akis([ [185, 262], [233, 253], [230, 235]], t, {renk: 'clin', n: 3, r: 3});
    }
    if (!lip && h>6)s += hedef(146, 60, t, 'crit', 20);
    return s;
  }
  function omurPanosu(S, t, p) {
    const ep = p.ek, uc = ep ? 215: 182;
    return spinalKanal() + igne(uc, 293) + dagilim(S, t, p)
      + B(3, 34, 'Tronco encefálico') + kil(89, 31, 139, 53)
      + T(3, 121, 'Médula espinal', 'start', 'ink', 500, 14) + kil(63, 117, 151, 115)
      + T(3, 183, 'LCR', 'start', 'basic', 700) + kil(37, 179, 127, 176, 'basic')
      + T(3, 243, 'Duramadre') + kil(44, 239, 112, 238)
      + T(351, 29, 'Espacio epidural', 'end', 'warn', 650) + kil(260, 35, 211, 108, 'warn')
      + T(351, 157, 'Vena', 'end', 'basic', 700) + kil(314, 153, 234, 153, 'basic')
      + T(350, 261, ep ? 'Epidural': 'Intratecal', 'end', 'clin', 700)
      + kil(302, 266, uc + 9, 292, 'clin');
  }
  function sureSeridi(w, p) {
    const lip = +p.i, h = p.s, X = v => 15 + (w - 31)*v/24;
    const a = lip ? 2: 6, b = lip ? 4: 24;
    const risk = !lip && h>6;
    return B(5, 18, lip ? 'Fentanilo · lipófilo': 'Morfina · hidrófila', 'clin')
      + T(w - 6, 18, h.toFixed(1).replace('.', ',') + ' sa', 'end', 'ink', 700, 17)
      + T(5, 46, lip ? 'Inicio 5–10 min': 'Inicio 30–60 min', 'start', 'muted', 500, 14)
      + T(w - 5, 46, lip ? '2–4 h': '6–24 h', 'end', 'clin', 700)
      + R(X(0), 67, X(24) - X(0), 13, 'chip', 'none', 3)
      + R(X(lip ? 5/60: .5), 67, X(a) - X(lip ? 5/60: .5), 13, 'clin', 'none', 2)
      + dizi(40, j => op(.8 - j*.017, R(X(a + (b - a)*j/40), 67, (X(b) - X(a))/40 + .2, 13, 'clin')))
      + dizi(5, j => L(X(j*6), 83, X(j*6), 88, 'muted') + M(X(j*6), 105, j*6, 'ink', 500, 14))
      + L(X(6), 56, X(6), 88, 'crit', 1.7) + L(X(h), 59, X(h), 86, 'ink', 2.5)
      + E(X(h), 73, 5, 5, 'ink', 'paper', 1)
      + M(X(3), 126, 'Precoz', 'muted', 600, 14) + M(X(15), 126, 'Tardía', risk ? 'crit': 'muted', 600, 14)
      + M(w/2, 154, lip ? 'Extensión cefálica limitada': risk ? 'Puede haber depresión respiratoria tardía': 'Permanece mucho tiempo en el LCR', risk ? 'crit': 'clin', 650, 14);
  }
  function lomber(t, ep) {
    const x = ep ? 198: 159;
    return E(126, 99, 109, 82, 'warn-soft', 'warn', 1.8)
      + dizi(14, j => don(126, 99, j*360/14, E(126, 32, 11, 8, kemik, 'warn', .9)))
      + E(126, 99, 72, 59, 'basic-soft', 'muted', 4)
      + dizi(12, j => {
        const a = j*2.4, z = 10 + 2.8*j;
        return E(119 + z*cos(a), 99 + z*sin(a), 4.6, 6.5, kemik, 'warn', 1.4);
      })
      + E(206, 76, 9, 6, 'basic-soft', 'basic', 2) + E(207, 124, 9, 6, 'basic-soft', 'basic', 2)
      + P(`M${x} 102l12 -7H246v7Z`, 'paper', 'ink', 1.3)
      + hedef(x, 102, t, 'clin', 10)
      + dizi(7, j => E(x - 5 + 9*cos(t + j*2.4), 101 + 9*sin(j*3.4 + t), 3, 3, 'clin', 'paper'));
  }
  VIZ.ag03a_bos = el => kur(el, {
    vb: [640, 414], vbDar: [360, 548], hareket: true, baslik: 'Sitio de inyección lumbar, distribución en el LCR y fases precoz y tardía',
    secenek: sec('Opioide', ['Morfina', 'Fentanilo']),
    param: [aralik('s', 'Tras la inyección', 0, 24, .5, 0, 'sa')],
    ciz(S, t, p) {
      return G(2, 6, omurPanosu(S, t, p), S.dar ? 1: 1.08)
        + (S.dar ? '': G(387, 24, lomber(t, p.ek)) + M(508, 21, 'Momento de la inyección') + M(512, 229, p.ek ? 'Espacio epidural': 'Espacio intratecal', 'clin'))
        + G(S.dar ? 3: 388, S.dar ? 382: 249, sureSeridi(S.dar ? 354: 249, p));
    },
    metin: p => (p.ek ? 'El paso del espacio epidural al LCR es gradual.': 'La inyección intratecal lleva el fármaco directamente al LCR.') + K(1063) + 
      (+p.i ? ' El fentanilo se aclara rápido; la extensión cefálica y la depresión respiratoria tardía son limitadas.':
        p.s>6 ? ' Por la extensión cefálica de la morfina puede verse depresión respiratoria tardía.': 'La morfina permanece en el LCR; son posibles tanto la depresión respiratoria precoz como la tardía.') + K(1063)
  }, 'Vía epidural (intratecal si está desactivada)');

  // Şekil 81.2’deki ortalamalar yaklaşık okunur. Gözlem sayıları için ayrı sıfır tabanlı eksen.
  const vas = [ [29, 32.5, 29, 14, 12], [17, 21, 20, 11.5, 9.5]];
  const gozlem = [ [1104, 2635, 1496, 794, 536], [1010, 2618, 1527, 822, 566]];
  function vasEksen(S, p) {
    const d = S.dar, w = d ? 354: 395, h = d ? 290: 380;
    const X = v => 32 + (w - 54)*v/4, Y = v => h - 52 - (h - 100)*v/40;
    let s = B(5, 19, 'EVA (mm)') + T(w - 7, 19, 'Día ' + p.gun, 'end', 'accent-ink', 700, 17)
      + R(X(p.gun) - 13, Y(40), 26, Y(0) - Y(40), 'accent-soft', 'none', 5)
      + dizi(5, i => L(X(i), Y(40), X(i), Y(0), 'line', 1)
        + L(X(0), Y(i*10), X(4), Y(i*10), 'line', 1)
        + M(X(i), Y(0) + 20, i, i === p.gun ? 'accent-ink': 'muted', i === p.gun ? 700: 500)
        + T(23, Y(i*10) + 5, 10*i, 'end', 'muted', 500, 14))
      + L(X(0), Y(40), X(0), Y(0), 'muted') + L(X(0), Y(0), X(4), Y(0), 'muted')
      + M((X(0) + X(4))/2, h - 4, 'Día posoperatorio')
      + L(X(p.gun), Y(vas[0][p.gun]), X(p.gun), Y(vas[1][p.gun]), 'accent', 3);
    return s + vas.map((v, i) => {
      const r = i ? 'basic': 'crit', pts = v.map((y, x) => [X(x), Y(y)]);
      return S.cizgi(pts, {renk: r, kesik: !i, w: 2.8}) + pts.map(([x, y], j) => {
        const a = p.gun === j ? 6.4: 4.2;
        return E(x, y, a, a, i ? r: 'paper', r, 2);
      }).join('');
    }).join('');
  }
  function vasPano(S, p) {
    const d = S.dar, w = d ? 352: 231, g = p.gun, X = i => 13 + i*(w - 25)/4;
    const sayi = max(...gozlem.flat());
    const baslik = d ? 16: 17, z = d ? 125: 221, taban = d ? 225: 348;
    let s = dizi(2, i => {
      const r = i ? 'basic': 'crit', y = baslik + i*(d ? 45: 91);
      return uygulamaYollari(d, i, d ? y + 5: y + 31)
        + S.cizgi([ [d ? 55: 4, y], [d ? 80: 41, y]], {renk: r, w: 2.7, kesik: !i})
        + E(d ? 68: 22, y, 5, 5, i ? r: 'paper', r, 1.8)
        + T(d ? 87: 50, y + 5, i ? 'Analgesia epidural': 'Opioide parenteral', 'start', r, 650)
        + T(d ? 348: 50, d ? y + 5: y + 30, '≈ ' + String(vas[i][g]).replace('.', ',') + ' mm', d ? 'end': 'start', r, 700, 17)
        + T(d ? 348: 50, d ? y + 23: y + 51, gozlem[i][g] + ' observaciones', d ? 'end': 'start', 'muted', 500, 14);
    });
    s += L(3, z - 25, w - 3, z - 25) + B(3, z, 'Número de observaciones')
      + L(2, taban, w - 1, taban, 'muted');
    return s + dizi(5, j => {
      const x = X(j);
      return dizi(2, i => {
        const h = gozlem[i][j]/sayi*(taban - z - 17);
        return op(g === j ? 1: .43, R(x - 11 + i*12, taban - h, 10, h, i ? 'basic': 'crit', 'none', 1.5));
      }) + M(x, taban + 20, j, j === g ? 'accent-ink': 'muted', j === g ? 750: 500, 14);
    });
  }
  VIZ.ag03a_vas = el => kur(el, {
    vb: [640, 395], vbDar: [360, 556], baslik: 'EVA media por día y número de observaciones en los dos grupos',
    param: [aralik('gun', 'Día', 0, 4, 1, 1)],
    ciz: (S, t, p) => G(3, 4, vasEksen(S, p)) + G(S.dar ? 4: 405, S.dar ? 305: 12, vasPano(S, p)),
    metin: p => 'La línea discontinua muestra los opioides parenterales (' + gozlem[0][p.gun] + ' observaciones) y la línea continua la analgesia epidural (' + gozlem[1][p.gun] + ' observaciones).' + K(1064)
  });
})();
