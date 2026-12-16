(function () {
  'use strict';
  const VIZ = window.VIZ;
  const sec = (ad, adlar) => ({ id: 'i', ad, liste: adlar.map((ad, i) => ({ ad, d: String(i) })) });
  const fmt = x => String(x).replace('.', ',');

  const pin = (x, y, ad, metin) => ({ x, y, ad, metin });
  const tekrar = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
  const yu = n => Math.round(100 * n) / 100;
  const { sin, cos, PI } = Math;
  // Büyük harfle başlayan adlar doku ve cihazların yerel paletini kullanır.
  const renk = c => !c || c === 'none' ? 'none' :
    /^[A-ZÇİ]/.test(c) ? 'var(--rs06a-' + c + ')' : SEKIL.renk(c);
  const yol = (d, f, c, w = 1.5, o = 1) =>
    `<path d="${d}" fill="${renk(f)}" stroke="${renk(c)}" stroke-width="${w}" opacity="${o}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const iz = (d, c, w = 1.5, o = 1) => yol(d, null, c, w, o);
  const oval = (x, y, a, b, f, c, w = 1, o = 1) =>
    `<ellipse cx="${yu(x)}" cy="${yu(y)}" rx="${yu(a)}" ry="${yu(b)}" fill="${renk(f)}" stroke="${renk(c)}" stroke-width="${w}" opacity="${o}"/>`;
  const benek = (x, y, r, f, c, w, o) => oval(x, y, r, r, f, c, w, o);
  const dik = (x, y, w, h, r, f, c, k = 1, o = 1) =>
    `<rect x="${yu(x)}" y="${yu(y)}" width="${yu(w)}" height="${yu(h)}" rx="${r}" fill="${renk(f)}" stroke="${renk(c)}" stroke-width="${k}" opacity="${o}"/>`;
  const grup = (x, y, s, k = 1, ky = k) => `<g transform="translate(${yu(x)} ${yu(y)}) scale(${k} ${ky})">${s}</g>`;
  const don = (a, s, x = 0, y = 0) => `<g transform="rotate(${yu(a)} ${yu(x)} ${yu(y)})">${s}</g>`;
  const op = (a, s) => `<g opacity="${yu(a)}">${s}</g>`;
  const kirp = (ad, d, s) => `<defs><clipPath id="rs06a-${ad}"><path d="${d}"/></clipPath></defs><g clip-path="url(#rs06a-${ad})">${s}</g>`;
  const txt = (S, x, y, s, renk = 'ink', a = 'middle', c = 'b') => S.t(x, y, s, { a, c, renk, lh: 18 });
  const etiket = (S, x, y, ad, noktalar, a = 'start') => {
    const [u, v] = noktalar[0];
    return S.cizgi(noktalar, { renk: 'muted', w: 1.3 }) + benek(u, v, 3, 'ink', 'paper', 1.1)
      + txt(S, x, y, ad, 'ink', a, 'k b');
  };
  const odak = (x, y, r) => benek(x, y, r, null, 'paper', 4) + benek(x, y, r, null, 'accent', 2);
  const seri = (n, fn) => Array.from({ length: n }, (_, i) => fn(i / (n - 1), i));
  const dizi = pts => 'M' + pts.map(([x, y]) => yu(x) + ' ' + yu(y)).join('L');
  const halka = (r, n, fn) => tekrar(n, k => don(360 * k / n, grup(0, -r, fn(k))));
  const damla = (x, y, k, f = 'Agua') => grup(x, y,
    yol('M0 -10C-3 -4 -8 1 -5 6C-2 11 6 9 6 3Q6 0 0 -10Z', f, 'Blanco', 1)
    + iz('M-3 2Q-4 5 -1 6', 'Blanco', 1.3), k);
  const alyuvar = (x, y, k = 1, a = 0) => grup(x, y, don(a,
    oval(0, 0, 9, 5.7, 'Sangre', 'Coágulo', .9) + oval(.4, 0, 5.2, 2.8, 'Rosa')
    + iz('M-6 -2Q-3 -5 3 -4', 'Blanco', 1, .65)), k);
  // Aynı dalların önce dış, sonra iç çizgilerini basarak birleşimleri açık tut.
  function ag(dallar, kenar, ic) {
    return dallar.map(([d, w]) => iz(d, kenar, w + 3)).join('')
      + dallar.map(([d, w]) => iz(d, ic, w)).join('')
      + dallar.map(([d, w]) => iz(d, 'Blanco', w * .18, .46)).join('');
  }
  const arter = dallar => ag(dallar, 'Coágulo', 'Sangre');
  const ven = dallar => ag(dallar, 'Marino', 'Vena');
  const akim = (S, pts, t, n, hiz, r = 3.2, c = 'Blanco') =>
    S.akis(pts, t, { n, hiz, r, renk: renk(c) });
  function kesit(r, blok = false) {
    let s = benek(0, 0, 72, 'Piel', 'Teja', 2) + benek(0, 0, 65, 'Músculo', 'Teja')
      + halka((r + 65) / 2, 18, () => oval(0, 0, 6, (65 - r) * .23, 'Coágulo', null, 1, .65))
      + benek(0, 0, r + 4, 'Rosa', 'Teja') + benek(0, 0, r, 'Crema', 'Sangre', 1.3)
      + halka(r + 2, 12, () => oval(0, 0, 4, 1.7, 'Marino'));
    if (blok) return s + pihti(r);
    const n = r > 38 ? 9 : 4;
    s += alyuvar(0, -1, r < 24 ? .64 : .94, -24) + tekrar(n, k => {
      const a = k * 2 * PI / n + .34, l = (r - 6) * (n === 4 ? .95 : .72 + .25 * (k % 2));
      return alyuvar(cos(a) * l, sin(a) * l, r < 24 ? .56 : .8, 31 * k);
    });
    return s;
  }

  // Uzunlamasına arteriyol. Daralma ve hücrelerin izlediği yol aynı profile bağlı.
  function damar(w, r, t, hiz, blok = false) {
    const aciklik = x => 32 - (32 - r) * Math.exp(-(((x - w / 2) / (w * .19)) ** 2));
    const sinir = (j, p) => seri(49, u => [u * w, j * (aciklik(u * w) + p)]);
    const kat = (p, f, c) => yol(dizi(sinir(1, p).concat(sinir(-1, p).reverse())) + 'Z', f, c, 1.2);
    let s = kat(17, 'Piel', 'Teja') + kat(12, 'Músculo', 'Teja') + kat(5, 'Rosa', 'Teja') + kat(0, 'Crema', 'Sangre');
    for (const j of [-1, 1]) {
      s += tekrar(12, k => {
        const x = w * (k + .5) / 12, a = Math.atan((aciklik(x + 1) - aciklik(x - 1)) / 2) * j * 180 / PI;
        return grup(x, j * aciklik(x), don(a, oval(0, j * 2.6, 6, 1.8, 'Marino') + oval(0, j * 9, 8, 2, 'Coágulo', null, 1, .7)));
      });
    }
    s += tekrar(14, k => {
      const x = 10 + (w - 20) * ((k / 14 + t * hiz) % 1), l = aciklik(x);
      if (blok && x > w / 2 - 27) return '';
      return alyuvar(x, (l - 7) * .95 * sin(k * 2.52), Math.min(1, l / 8), sin(k * 3.8) * Math.min(l, 23));
    });
    if (blok) s += grup(w / 2, 0, pihti(r));
    return s;
  }
  function pihti(r) {
    return grup(0, 0, yol('M-21 -9Q-17 -25 0 -23Q23 -25 19 -9L25 5Q22 24 6 22Q-12 28 -21 18Q-30 3 -21 -9Z', 'Coágulo')
      + tekrar(12, k => alyuvar(14 * sin(k * 2.3), 15 * cos(k * 1.7), .76, k * 53))
      + iz('M-15 -16L15 18L-19 8L8 -21M19 -11L-12 18L-7 -21L18 10', 'Grasa', 1.4, .8), r / 24);
  }
  // Dört boşluk, atriyoventriküler kapaklar, septum ve aort yayı.
  const frekans = [.89, 1.2, 1.36];
  function kalp(S, t, i) {
    const evre = (t * frekans[i]) % 1;
    const sistol = evre < .5, u = (1 - cos(evre * 2 * PI)) / 2, b = u * [.35, .86, 1][i];
    const aort = [ [151, 90], [151, 80], [155, 57], [172, 41], [198, 35], [222, 41], [236, 61], [240, 87], [240, 242]];
    let s = arter([ ['M174 40L169 15', 11], ['M196 34V10', 10], ['M215 39L226 15', 10],
    ['M151 158V83C148 20 239 18 240 80V248', 22], ['M188 126L222 111M191 141L223 133', 9]])
      + ven([ ['M76 45V120Q73 180 67 243', 22], ['M128 155V96Q127 77 110 76H50', 15], ['M119 79Q161 71 210 79', 14]]);
    const base = 'M81 94C47 95 31 125 40 165C45 208 105 242 165 255C198 260 219 212 217 172C215 119 207 95 169 91Q140 86 116 96Q99 86 81 94Z';
    s += grup(0, 4, yol(base, 'Teja')) + yol(base, 'Músculo', 'Coágulo', 2)
      + yol('M49 157C40 126 56 102 77 101Q105 94 111 113L114 151Q88 167 49 157Z', 'Vena', 'Marino', 2)
      + yol('M158 100C190 91 208 111 202 141Q185 152 160 145L154 117Z', 'Rosa', 'Coágulo', 2)
      + yol('M137 162L140 89H161L158 160Z', 'Sangre')
      + yol('M114 156L119 92H136L135 158Z', 'Vena')
      + iz('M114 151L119 94M136 98L137 153M162 100L159 144', 'Coágulo', 1.4)
      + iz('M58 143Q51 127 73 111M169 109Q188 107 193 129', 'Blanco', 2, .55)
      + iz('M46 147Q46 155 48 163M189 232Q214 191 205 155', 'Teja', 3)
      + iz('M49 122Q56 102 68 101M180 99Q200 106 203 128M204 214Q192 244 171 249', 'Blanco', 3, .5);
    const v = yu(1 - .31 * b);
    s += grup(122, 163, grup(-122, -163,
      yol('M53 168Q87 175 115 160Q134 195 144 231Q79 208 53 168Z', 'Vena', 'Marino', 2)
      + iz('M89 192L81 175L108 197M108 197L103 173', 'Cam', 1.3)
      + yol('M83 198L86 187L96 204M105 211L104 193L117 215', 'Marino')), v, v)
      + grup(166, 154, grup(-166, -154,
        yol('M139 152Q172 164 198 152C202 181 196 220 171 235Q145 205 139 152Z', 'Sangre', 'Coágulo', 2)
        + iz('M155 191L166 164L183 194M185 191L187 165', 'Rosa', 1.6)
        + yol('M151 192L157 182L165 210M183 213L182 185L191 196', 'Coágulo')), v, v);
    const van = sistol ? 0 : 9;
    for (const [x, y, k] of [ [83, 163, 1], [176, 150, .74]]) {
      const d = `M-30 0Q-16 1 ${-van} ${van + 6}M30 -3Q20 0 ${van} ${van + 6}`;
      s += grup(x, y, iz(d, 'Coágulo', 5) + iz(d, 'Blanco', 3), k);
    }
    // Yarımay kapakları açıldığında çıkış yolundaki parçacıklar hızlanır.
    for (const x of [127, 150]) {
      const d = sistol ? 'M-8 3Q-5 -1 -6 -9M9 3Q6 -1 7 -9' : 'M-9 0Q-4 6 0 -2Q5 6 10 0';
      s += grup(x, 104, iz(d, 'Marino', 3.8) + iz(d, 'Blanco', 2.1));
    }
    if (sistol) {
      const v = 2 * evre;
      s += akim(S, [ [157, 171], [150, 143], [150, 93]], v, 3, 1, 2.7)
        + akim(S, [ [107, 181], [124, 151], [127, 95], [116, 77], [72, 76]], v, 4, 1, 2.5);
    } else {
      s += akim(S, [ [176, 124], [176, 153], [174, 187]], 2 * evre, 2, 1, 2.7)
        + akim(S, [ [80, 138], [83, 164], [102, 187]], 2 * evre, 2, 1, 2.7);
    }
    const zaman = (Math.floor(t * frekans[i]) + (sistol ? .8 * u : .8 + .2 * (1 - u))) / frekans[i];
    s += iz('M128 163Q148 202 158 236M47 179Q66 212 114 228', 'Rosa', 3, .66)
      + akim(S, aort, zaman, [5, 9, 11][i], [.22, .4, .5][i], 3.1)
      + akim(S, [ [76, 46], [76, 131]], t, 3, .48, 2.8) + akim(S, [ [67, 240], [72, 166], [75, 150]], t, 3, .43, 2.8);
    return s;
  }
  // Bir kalp çevriminde ileri akımın göreli değişimi.
  function ileri(t, i) {
    const u = (t * frekans[i] + 10) % 1;
    return u < .5 ? Math.pow(sin(2 * PI * u), 1.6) * [.4, .78, 1][i] : 0;
  }
  VIZ.rs06a_sok = el => SEKIL.sahne(el, {
    baslik: 'Contractilidad, flujo aórtico y resistencia periférica en el shock por quemaduras',
    vb: [640, 360], vbDar: [360, 552], hareket: true, secenek: sec('Respuesta', ['Primeras 24–48 h', '48–72 h', 'Días 3–4']),
    ciz(S, t, p) {
      const i = +p.i, d = S.dar, r = [25, 44, 53][i];
      let a = grup(27, 0, kalp(S, t, i))
        + etiket(S, 13, 23, ['Vena cava', 'superior'], [ [103, 54], [82, 34], [72, 34]])
        + etiket(S, 298, 48, 'Aorta', [ [253, 47], [280, 43], [292, 43]])
        + etiket(S, 5, 230, ['Vena cava', 'inferior'], [ [94, 220], [74, 225], [67, 225]])
        + etiket(S, 321, 284, 'Ventrículo izdo.', [ [202, 198], [238, 263], [319, 263]], 'end')
        + etiket(S, 13, 284, 'Ventrículo dcho.', [ [135, 197], [119, 262], [18, 262]]);
      let b = txt(S, 140, 16, 'Flujo aórtico · relativo')
        + dik(5, 28, 270, 86, 9, 'Pantalla', 'Acero', 2)
        + tekrar(9, k => iz(`M${22 + k * 29} 33v76`, 'Cuadrícula', 1))
        + tekrar(4, k => iz(`M12 ${44 + k * 19}h256`, 'Cuadrícula', 1))
        + iz(dizi(seri(181, u => [14 + 251 * u, 100 - 61 * ileri(t - 3 * (1 - u), i)])), 'Trazado', 2.6)
        + benek(265, 100 - 61 * ileri(t, i), 3.6, 'Trazado');
      const y = d ? 179 : 237;
      b += grup(d ? 70 : 80, y, kesit(r), d ? .78 : 1)
        + txt(S, 213, y - 32, 'Arteriola')
        + txt(S, 213, y - 8, i ? 'Ancha' : 'Estrecha', i ? 'clin' : 'crit')
        + iz(`M161 ${y + 4}h103`, 'line')
        + txt(S, 213, y + 26, i ? 'RVS ↓' : 'RVS ↑', 'accent')
        + txt(S, 213, y + 49, i ? 'GC ↑' : 'GC ↓', 'crit');
      return grup(d ? 12 : 0, d ? 0 : 8, a) + grup(d ? 40 : 352, d ? 311 : 12, b)
        + txt(S, d ? 180 : 167, d ? 305 : 339, ['Fase hipodinámica', 'Fase hiperdinámica', 'Hipermetabolismo'][i], 'clin');
    },
    metin: p => [
      'La contractilidad débil y la resistencia vascular aumentada limitan juntas el flujo anterógrado. [[K8 C2 s. 1189]]',
      'Al disminuir la permeabilidad, aumenta la frecuencia cardiaca y disminuye la resistencia sistémica. [[K8 C2 s. 1189–1190]]',
      'El gasto cardiaco suele superar 1,5 veces el valor normal. [[K8 C2 s. 1190]]'
    ][p.i]
  });

  // Eksen ve kılavuzlar. Sayısal verilerde doku çizimi için ayrı bir alan ayrılır.
  function eksen(S, w, h, maxX, minY, maxY, xler, yler, xad, yad, sol = 43) {
    const X = v => sol + (w - sol - 21) * v / maxX, Y = v => 35 + (h - 85) * (maxY - v) / (maxY - minY);
    let s = txt(S, sol, 19, yad, 'ink', 'start');
    xler.forEach((ad, j) => {
      const x = X(typeof ad === 'string' ? j : ad);
      s += iz(`M${x} 35V${h - 50}`, 'line', 1) + txt(S, x, h - 30, ad, 'muted', 'middle', 'k');
    });
    for (const v of yler) s += iz(`M${sol} ${Y(v)}H${w - 21}`, v === 0 ? 'muted' : 'line', 1)
      + txt(S, sol - 7, Y(v) + 5, String(v).replace('-', '−'), 'muted', 'end', 'k');
    s += iz(`M${sol} 35V${h - 50}H${w - 21}`, 'ink', 1.5)
      + txt(S, (w + sol - 21) / 2, h - 5, xad);
    return { s, X, Y };
  }
  function isaret(S, x, y, c, k = 0, r = 5) {
    if (k === 1) return dik(x - r, y - r, 2 * r, 2 * r, 1, c, 'paper', 1.6);
    if (k === 2) return yol(`M${x} ${y - r - 1}l${r + 1} ${2 * r + 1}h-${2 * r + 2}Z`, c, 'paper', 1.3);
    return benek(x, y, r, c, 'paper', 1.8);
  }
  const anahtar = (S, x, y, k, ad, c) => S.cizgi([ [x, y], [x + 32, y]], { renk: c, kesik: k === 2, w: 2.6 })
    + isaret(S, x + 16, y, c, k) + txt(S, x + 40, y + 5, ad, c, 'start', 'k b');

  // Endotel hücreleri, bazal yüz ve gevşek bağ dokusu.
  function endotel(w, n, aralik) {
    const a = w / n;
    return tekrar(n, k => {
      const b = (a - aralik) / 2;
      return grup((k + .5) * a, 0,
        yol(`M${-b} 0 Q0 -19 ${b} 0Q0 16 ${-b} 0Z`, 'Rosa', 'Teja', 1.2)
        + oval(0, -1, b * .38, 3.7, 'Teja') + oval(-1, -2, b * .17, 1.1, 'Rosa'));
    });
  }
  function matris(w, h) {
    return dik(0, 0, w, h, 3, 'Crema') + tekrar(5, j => grup(0, (j + .5) * h / 5,
      iz(dizi(seri(48, u => [w * u, 6 * sin(u * 19 + j * 1.7)])), 'Piel', 3.4)
      + iz(dizi(seri(48, u => [w * u, 5 * sin(u * 24 + j)])), 'Teja', .85, .55)
      + grup(26 + ((j * 97) % (w - 50)), 0, don(j % 2 ? -15 : 13,
        yol('M-25 -3Q-10 1 -4 -6Q5 -10 12 0L25 5Q10 2 3 6L-10 4Z', 'Vena', 'Marino', 1)
        + oval(0, 0, 5, 3, 'Marino')))));
  }
  // Şekil 87.1 üzerinden görsel olarak yaklaşık okunan dayanaklar.
  const dakika = [4, 7, 13, 20, 28, 40, 60, 80, 90, 110, 120, 135, 150, 180];
  const bas = [
    [-3, -8, -18, -19, -20, -17, -15, -12, -10, -7, -4, -2, -1, 0],
    [-4, -22, -31, -27, -21, -8, -10, -9, -5, -5, -5, -2, -1, 1],
    [-5, -25, -38, -28, -11, -8, -4, 0, 1, 2, 2.5, 2.5, 2.5, 3]
  ];
  function oku(x, i) {
    if (x <= dakika[0]) return bas[i][0];
    if (x >= 180) return bas[i][bas[i].length - 1];
    const j = dakika.findIndex(v => v >= x);
    return bas[i][j - 1] + (bas[i][j] - bas[i][j - 1]) * (x - dakika[j - 1]) / (dakika[j] - dakika[j - 1]);
  }

  VIZ.rs06a_basinc = el => SEKIL.sahne(el, {
    baslik: 'Presión intersticial según la extensión de la quemadura y la administración de líquidos',
    vb: [640, 364], vbDar: [360, 551],
    secenek: sec('Resaltar', ['10%', '40%', '40% + líquido']),
    param: [{ id: 'dk', ad: 'Tiempo', birim: 'min', min: 10, max: 180, adim: 5, deger: 15 }],
    ciz(S, t, p) {
      const i = +p.i, d = S.dar, w = d ? 360 : 405, h = d ? 248 : 300;
      const { s, X, Y } = eksen(S, w, h, 180, -40, 10, [0, 30, 60, 90, 120, 150, 180], [-40, -30, -20, -10, 0, 10],
        'Tras la quemadura (min)', 'Presión intersticial (mmHg)');
      const c = ['basic', 'crit', 'clin'], v = oku(p.dk, i), x = X(p.dk), y = Y(v);
      let a = s + S.cizgi([ [x, 35], [x, h - 50]], { renk: 'muted', kesik: true, w: 1.5 })
        + S.cizgi([ [X(0), y], [x, y]], { renk: c[i], kesik: true, w: 1.4 });
      for (const j of [0, 1, 2].filter(j => j !== i).concat(i)) {
        const deger = oku(p.dk, j), sol = [14, 119, 222][j];
        a += op(i === j ? 1 : .67, S.cizgi(dakika.map((m, k) => [X(m), Y(bas[j][k])]), { renk: c[j], kesik: j === 2, w: i === j ? 3.6 : 2 }));
        if (j === i) a += isaret(S, x, Y(deger), c[j], j, 7);
        a += anahtar(S, sol, h + 18, j, ['10%', '40%', '40% + líquido'][j], c[j])
          + txt(S, sol, h + 44, '≈ ' + Math.round(deger) + ' mmHg', c[j], 'start', j === i ? 'b k' : 'k');
      }
      // Ok yalnız negatif gradyanı simgeler. Ödem miktarı basınçtan türetilmez.
      const q = Math.max(0, -v) / 40;
      let b = dik(0, 39, 216, 53, 2, 'Rosa') + grup(0, 39, endotel(216, 4, 2))
        + grup(0, 93, matris(216, 94)) + grup(0, 93, endotel(216, 4, 10))
        + tekrar(6, k => alyuvar(16 + k * 36, 60 + 10 * sin(k * 5), 1.12, k * 41));
      if (q) b += tekrar(3, k => {
        const u = 54 * (k + 1);
        return S.ok([ [u, 80], [u, 112 + 62 * q]], { renk: 'basic', w: 1.5 + q * 3 })
          + damla(u + 10, 103 + 35 * q, .78);
      });
      const cx = d ? 180 : 523, cy = d ? 308 : 49;
      return a + grup(d ? 46 : 415, cy, b, d ? 1.24 : 1, 1)
        + txt(S, cx, cy + 17, p.dk + ' min  ·  ≈ ' + Math.round(v) + ' mmHg', c[i])
        + txt(S, cx, cy + 209, 'Intersticio')
        + txt(S, cx, cy + 233, v < 0 ? 'Presión negativa' : 'Presión ≥ 0', 'basic');
    },
    metin: p => 'Curva marcada: ' + ['Quemadura del 10%', 'Quemadura del 40%', 'Quemadura del 40% con reanimación (discontinua)'][p.i] +
      ', a los ' + p.dk + ' min, aproximadamente ' + Math.round(oku(p.dk, +p.i)) + ' mmHg. [[K8 C2 s. 1188]] ' +
      'Las curvas son una lectura aproximada del gráfico impreso. [[K8 C2 s. 1188]]'
  });

  const protein = (x, y, r = 7) => benek(x, y, r, 'clin', 'paper', 1.4) + oval(x - 1.6, y - 2, r * .42, r * .25, 'Blanco', null, 1, .6);
  VIZ.rs06a_kacak = el => SEKIL.sahne(el, {
    baslik: 'Paso de cristaloide y proteínas de la vénula al intersticio',
    vb: [640, 354], vbDar: [360, 558], hareket: true, secenek: sec('Tejido', ['Lecho quemado', 'Tejido indemne distante']),
    ciz(S, t, p) {
      const yanik = +p.i === 0, d = S.dar, w = d ? 340 : 383, h = d ? 235 : 283;
      const y = d ? 107 : 128, n = 6;
      let a = txt(S, w / 2, 18, 'Luz de la vénula') + dik(0, 38, w, y - 38, 0, 'Rosa')
        + grup(0, y, matris(w, h - y)) + grup(0, 38, endotel(w, n, 2)) + grup(0, y, endotel(w, n, yanik ? 17 : 7));
      a += tekrar(11, k => {
        const x = 13 + (w - 26) * ((k / 11 + t * .13) % 1);
        return alyuvar(x, 62 + 10 * sin(k * 5), 1.16, 23 * sin(k));
      });
      for (let k = 1; k < n; k++) {
        const x = k * w / n, buyuk = k % 2 === 0;
        if (!yanik && buyuk) {
          a += protein(x, y - 19 - 3 * cos(3 * t)) + iz(`M${x - 9} ${y - 8}h18`, 'clin', 2.6);
          continue;
        }
        const pts = [ [x, y - 24], [x, y + 12], [x + 17, h - 20]];
        a += S.ok(pts, { renk: buyuk ? 'clin' : 'basic', w: 1.6 });
        a += tekrar(buyuk ? 3 : 5, j => {
          const [u, v] = S.boyunca(pts, (t * .34 + j / (buyuk ? 3 : 5) + .12 * k) % 1);
          return buyuk ? protein(u, v) : benek(u, v, 3.7, 'basic', 'paper');
        });
      }
      a += tekrar(5, j => protein((j + .5) * w / n, y - 26 + 4 * sin(j * 3 + t), 6))
        + txt(S, w / 2, h + 22, 'Intersticio');
      const gap = yanik ? 19 : 7;
      let b = txt(S, 110, 15, 'Brecha endotelial')
        + benek(110, 119, 92, 'Crema', 'line', 2)
        + iz('M34 158Q63 137 87 155T185 155M54 181Q70 165 91 178T166 181', 'Piel', 3)
        + yol('M47 172Q69 167 75 161Q84 155 95 174Q80 169 71 175Z', 'Vena', 'Marino')
        + oval(79, 167, 5, 3, 'Marino')
        + tekrar(5, k => benek(131 + 11 * k, 144 + 9 * sin(k * 2), 3.4, 'basic', 'Blanco'))
        + yol('M20 119A90 90 0 0 1 200 119Z', 'Rosa')
        + [1, -1].map(j => grup(110 + j * gap, 119,
          yol(`M0 0Q15 -25 ${90 - gap} -12V11Q14 21 0 0Z`, 'Músculo', 'Teja')
          + oval(47, 0, 18, 7, 'Coágulo'), j, 1)).join('')
        + alyuvar(82, 58, 1.4, -31) + alyuvar(151, 70, 1.4, 23);
      b += S.ok([ [106, 73], [106, 188]], { renk: 'basic', w: 2 })
        + akim(S, [ [106, 78], [106, 179]], t, 4, .4, 4, 'basic');
      if (yanik) b += tekrar(2, k => protein(119, 73 + 110 * ((t * .33 + k * .5) % 1), 9)) + protein(149, 175);
      else b += protein(126, 92, 10) + iz('M116 104H136', 'clin', 3);
      b += txt(S, 110, 236, yanik ? 'También pasa proteína' : 'La proteína queda dentro', 'clin');
      const key = benek(10, 0, 4, 'basic') + txt(S, 21, 5, 'Cristaloide', 'basic', 'start')
        + protein(133, 0) + txt(S, 146, 5, 'Proteína', 'clin', 'start');
      return grup(10, 5, a) + grup(d ? 70 : 411, d ? 310 : 32, b)
        + grup(d ? 76 : 95, d ? 288 : 335, key);
    },
    metin: p => +p.i ? 'Los puntos pequeños representan el cristaloide; los símbolos grandes de proteína permanecen en el vaso. [[K8 C2 s. 1188]]' :
      'Los puntos grandes representan la proteína y los pequeños, el cristaloide. [[K8 C2 s. 1188]] La pérdida de ambos afecta a la albúmina y al equilibrio de líquidos. [[K8 C2 s. 1189]]'
  });

  // Trakea, lob fissürleri ve bronş ağacı. Sağ akciğer çizimin solunda.
  function akciger(kucuk = false) {
    const sag = 'M-25 31C-46 18 -83 62 -97 112C-110 155 -113 206 -99 218Q-81 228 -45 210C-18 200 -12 189 -14 162L-13 91Q-8 42 -25 31Z';
    const sol = 'M24 32C47 17 76 59 95 107Q120 194 104 217Q96 229 53 211Q12 199 24 179C59 155 22 135 17 124Q8 44 24 32Z';
    let s = yol(sag, 'Rosa', 'Teja', 2) + yol(sol, 'Rosa', 'Teja', 2)
      + yol('M-105 146Q-64 136 -16 103L-15 179Q-22 205 -99 217Q-108 203 -105 146M17 105Q42 141 106 159Q118 232 78 217Q21 204 24 179C58 152 20 139 17 105', 'Músculo', null, 1, .52)
      + iz('M-105 147Q-59 133 -14 103M-77 137Q-54 160 -47 210M17 104Q49 145 107 159', 'Teja', 1.7)
      + iz('M-96 128Q-86 69 -48 44M54 51Q92 93 98 144', 'Blanco', 3, .72);
    const ar = [ ['M0 2V76', 19]];
    for (const j of [-1, 1]) {
      const x = n => n * j;
      ar.push([`M0 74Q${x(16)} 86 ${x(40)} 96L${x(58)} 143`, 12],
        [`M${x(35)} 94L${x(40)} 60M${x(40)} 98L${x(73)} 93M${x(50)} 123L${x(82)} 134M${x(59)} 139L${x(74)} 183`, 7],
        [`M${x(37)} 82L${x(59)} 66M${x(60)} 95L${x(69)} 79M${x(65)} 94L${x(78)} 109M${x(70)} 130L${x(83)} 119M${x(64)} 155L${x(87)} 166M${x(69)} 170L${x(54)} 195M${x(73)} 180L${x(91)} 201`, 3]);
      if (j === -1) ar.push(['M-55 137L-36 153L-30 179M-36 153L-30 142', 5]);
    }
    s += ag(ar, 'Marino', 'Cam')
      + tekrar(8, k => iz(`M-10 ${k * 8 + 5}q10 4 20 0`, 'Marino', 1.7, .7));
    return grup(0, 0, s, 1, kucuk ? .72 : 1);
  }
  function bronkoskopi(i) {
    const r = [77, 54, 43][i], a = i ? 'Sangre' : 'Músculo';
    let s = benek(0, 0, 120, 'Pantalla', 'Acero', 3) + benek(0, 0, 111, a, 'Coágulo', 3)
      + benek(0, 0, 106, 'Rosa', null, 1, i ? .42 : .74);
    // Düzensiz mukozal kıvrımlar ve derinde iki bronş ağzı.
    s += halka(0, 19, k => {
      const v = r + 8 * sin(4 * k);
      return yol(`M-12 -106Q-24 -89 -2 ${-v + 6}Q1 ${-v - 18} 12 -106Q4 -115 -12 -106Z`, a, 'Teja', .8, .76)
        + iz(`M-10 -100Q-11 -86 -4 ${-v - 5}`, 'Rosa', 3, .87);
    });
    s += grup(0, 3, yol('M-73 -14C-64 -74 0 -82 42 -62C84 -39 82 23 54 53C13 88 -55 59 -69 32Q-77 15 -73 -14Z', 'Coágulo', 'Músculo', 6)
      + yol('M-62 -10C-54 -46 -22 -56 -5 -29Q5 8 -27 33C-55 46 -69 14 -62 -10ZM12 -25C33 -55 62 -24 62 3C65 43 22 56 12 31Q0 8 12 -25Z', 'Pantalla', 'Teja', 3)
      + iz('M-24 47Q10 5 3 -32M1 8Q2 31 20 45', 'Rosa', 5), r / 76);
    s += iz('M-89 -46Q-83 -71 -54 -83M64 75Q79 64 83 51', 'Blanco', 4, .7);
    if (i) {
      s += tekrar(36, k => {
        const u = 1.8 * sin(3 * k) + k % 3 * 2, l = 65 + (k * 11) % 36;
        return oval(l * cos(u), l * sin(u), 2 + k % 5, 2 + k % 3, 'Pantalla', null, 1, .86);
      });
      s += yol('M11 52Q28 36 50 42T80 62Q76 87 42 89C23 90 29 76 9 72Q-9 68 11 52Z', 'Grasa', 'Teja', 1.2, .92)
        + iz('M17 54Q36 42 48 48', 'Blanco', 3)
        + tekrar(4, k => benek(22 + k * 12, 60 + 9 * sin(k * 2), 3 + k % 3, 'Crema', 'Piel'));
    }
    if (i === 2) s += yol('M-85 -36L-67 -54L-50 -49L-30 -31L-43 -20L-40 0L-67 12L-89 -9Z', 'Coágulo', 'Rosa', 3)
      + yol('M-78 -22L-67 -41L-46 -35L-54 -11L-72 0Z', 'Sangre')
      + iz('M-56 -24Q-38 -10 -57 9T-43 55', 'Grasa', 8) + damla(-42, 60, 1.3, 'Grasa');
    return s;
  }
  VIZ.rs06a_fob = el => SEKIL.sahne(el, {
    baslik: 'Campo de visión del broncoscopio y mucosa bronquial', vb: [640, 350], vbDar: [360, 558],
    secenek: sec('Aspecto', ['Luz abierta', 'Hollín y edema', 'Erosión y exudación']),
    ciz(S, t, p) {
      const i = +p.i, d = S.dar;
      let a = grup(142, 16, akciger()
        + iz('M1 -9V61Q1 72 19 81L37 90', 'Pantalla', 7)
        + iz('M0 -9V62Q0 72 32 87', 'Acero', 2) + odak(39, 95, 16))
        + etiket(S, 5, 24, 'FBC', [ [142, 38], [87, 19], [43, 19]])
        + etiket(S, 278, 40, 'Bronquio', [ [184, 111], [225, 54], [273, 54]], 'end')
        + grup(248, 231, tekrar(8, k => benek(22 * cos(k * .8), 18 * sin(k * .8), 10, 'Rosa', 'Teja', 1.4))
          + benek(0, 1, 13, 'Crema', 'Teja') + iz('M-6 -3L7 5M1 -8L1 9', 'Teja', 1.3))
        + etiket(S, 8, 262, 'Alvéolo fuera de campo', [ [231, 244], [195, 257], [161, 257]]);
      let b = grup(166, 143, bronkoskopi(i))
        + etiket(S, 7, 18, ['Mucosa', 'Hollín', 'Erosión'][i], [ [i === 2 ? 99 : 101, i === 2 ? 113 : 79], [55, 32], [10, 32]])
        + etiket(S, 323, 265, ['Luz abierta', 'Secreciones', 'Exudación'][i], [ [i === 2 ? 123 : 204, i ? 204 : 142], [290, 225], [317, 244]], 'end')
        + txt(S, 166, 287, ['Alvéolo no visible', 'Vigilancia estrecha', 'Hallazgos preocupantes'][i], i ? 'crit' : 'clin');
      if (d) return grup(38, 3, a) + grup(13, 264, b);
      return S.cizgi([ [203, 131], [343, 100], [405, 129]], { kesik: true, renk: 'muted', w: 1.5 })
        + grup(5, 25, a, 1.08) + grup(301, 16, b);
    },
    metin: p => [
      'Aunque la mucosa bronquial parezca normal, valore aparte el intercambio gaseoso. [[K8 C2 s. 1191]]',
      'El hollín, la hiperemia, el edema y la acumulación de secreciones exigen seguimiento estrecho y nueva exploración. [[K8 C2 s. 1191]]',
      'La erosión, la úlcera, la exudación y el estrechamiento de la entrada laríngea son más preocupantes. [[K8 C2 s. 1191]]'
    ][p.i]
  });

  VIZ.rs06a_destek = el => SEKIL.cizim(el,{
    baslik:'Soporte respiratorio',giris:'Examine la mascarilla, el cuello y la cabecera de la cama. [[K8 C2 s. 1192]]',
    gorunumler:[{ad:'De lado',resim:'../img/resus/06a-maske.webp',en:1024,boy:683,noktalar:[
      pin(285,126,'Mascarilla de oxígeno','Se administra oxígeno con mascarilla para mantener la saturación arterial. [[K8 C2 s. 1192]]'),
      pin(239,224,'Cuello','Las quemaduras circunferenciales del cuello aumentan el riesgo de obstrucción. [[K8 C2 s. 1192]]'),
      pin(132,364,'Cabecera elevada','Una elevación moderada puede reducir el edema al facilitar el drenaje venoso y linfático. [[K8 C2 s. 1192]]')
    ]}]
  });

  // Kesitteki kas grupları arasında fasya çizgileri, kemik iliği ve damar çifti.
  function ekstremite(i) {
    let s = benek(0, 0, 124, 'Grasa', 'Teja', 1.8)
      + halka(111, 28, k => oval(0, 0, 11, 9 + k % 3, 'Crema', 'Piel'))
      + benek(0, 0, 101, 'Rosa', 'Teja', 2);
    const kaslar = [
      'M-91 -20Q-78 -76 -24 -92Q7 -98 34 -88L6 -48Q-24 -28 -51 -26Z',
      'M43 -85Q88 -61 92 -19Q67 4 27 -19L10 -44Z',
      'M92 -11Q103 29 69 61Q46 55 42 29L30 -12Q50 -1 92 -11Z',
      'M62 70Q21 112 -32 89L-14 39L31 23Z',
      'M-39 87Q-86 66 -93 18Q-58 38 -42 16L-21 42Z',
      'M-96 8L-95 -14L-26 -28L-38 8Q-70 36 -96 8Z'
    ];
    s += kaslar.map((d, j) => yol(d, j % 2 ? 'Músculo' : 'Teja', 'Coágulo', 1.2, .83)).join('')
      + tekrar(6, k => don(k * 60 - 18, iz('M-19 -84Q0 -89 17 -83M-15 -77Q0 -82 15 -77M-11 -70Q0 -74 12 -71', 'Rosa', 1, .72)))
      + yol('M-29 -18Q-24 -40 1 -36L27 -15Q41 8 21 24L-15 34Q-46 21 -29 -18Z', 'Crema', 'Teja', 2)
      + oval(-2, -1, 19, 22, 'Grasa', 'Piel', 3) + tekrar(10, k => benek(11 * sin(2 * k), 15 * cos(k), 2, 'Teja'))
      + oval(52, -51, 11, 9, 'Vena', 'Marino', 2) + oval(66, -34, 12, i === 1 ? 4 : 10, 'Sangre', 'Coágulo', 3);
    const eskar = i === 2 ? 'M-28 -125A128 128 0 1 0 28 -125' : 'M0 -128A128 128 0 1 0 0 128A128 128 0 1 0 0 -128';
    s += iz(eskar, 'Char', 13) + iz(eskar, 'Brun', 8)
      + tekrar(30, k => i === 2 && (k < 2 || k > 28) ? '' : don(k * 12, iz('M-4 -132L3 -128L-1 -123', 'Char', 2)));
    return s + odak(66, -34, 19);
  }
  VIZ.rs06a_eskar = el => SEKIL.sahne(el, {
    baslik: 'Escara circunferencial y flujo sanguíneo distal', vb: [640, 366], vbDar: [360, 554],
    hareket: true, secenek: sec('Escara circunferencial', ['Perfusión conservada', 'Perfusión alterada', 'Liberación']),
    ciz(S, t, p) {
      const i = +p.i, d = S.dar, baski = i === 1, r = [30, 5, 28][i];
      let a = grup(165, 160, ekstremite(i))
        + etiket(S, 6, 23, 'Escara', [ [98, 50], [69, 18], [51, 18]])
        + etiket(S, 323, 52, 'Arteria', [ [239, 119], [280, 70], [315, 70]], 'end')
        + etiket(S, 5, 291, 'Músculo', [ [100, 221], [44, 267], [24, 276]])
        + etiket(S, 325, 291, 'Hueso', [ [174, 163], [253, 261], [312, 273]], 'end');
      if (i === 2) for (const j of [-1, 1]) a += S.ok([ [165 + 7 * j, 17], [165 + 57 * j, 7]], { renk: 'clin', w: 3 });
      if (baski) for (const j of [-1, 1]) a += S.ok([ [165 + 160 * j, 165], [165 + 104 * j, 165]], { renk: 'crit', w: 4 });
      const y = d ? 87 : 116;
      let b = txt(S, 142, 16, ['Vaso abierto', 'Estrechamiento por presión', 'Escarotomía'][i], baski ? 'crit' : 'clin')
        + grup(4, y, damar(276, r, t, baski ? .036 : .24));
      if (baski) for (const j of [-1, 1]) b += S.ok([ [142, y + 56 * j], [142, y + 14 * j]], { renk: 'crit', w: 3.5 });
      else b += S.ok([ [78, y + 60], [206, y + 60]], { renk: 'clin', w: 2.5 });
      const h = y + (d ? 92 : 110);
      b += txt(S, 142, h, 'Flujo distal · relativo') + iz(`M5 ${h + 53}H279`, 'line')
        + iz(dizi(seri(201, u => [6 + 272 * u, h + 53 - (baski ? 6 : 39) * ileri(t - 3 * (1 - u), 2)])), baski ? 'crit' : 'clin', 3);
      return grup(d ? 15 : 0, d ? 0 : 16, a) + grup(d ? 37 : 346, d ? 307 : 21, b);
    },
    metin: p => [
      'Compruebe el color de la piel no quemada y compare la circulación en todas las extremidades. [[K8 C2 s. 1193]] Preste especial atención al miembro con quemadura circunferencial. [[K8 C2 s. 1193]]',
      'Cuando el flujo sanguíneo se altera bajo el anillo externo apretado, hace falta una escarotomía. [[K8 C2 s. 1193]]',
      'El anillo externo interrumpido representa la liberación de la escara que comprime. [[K8 C2 s. 1193]]'
    ][p.i]
  });

  VIZ.rs06a_alan = el => SEKIL.cizim(el,{
    baslik:'Regiones de Lund–Browder',giris:'Los porcentajes corresponden a la región completa en un adulto. [[K8 C2 s. 1195]]',
    gorunumler:[{ad:'Frente y dorso',resim:'../img/resus/06a-alan.webp',en:1024,boy:1024,noktalar:[
      pin(299,76,'Cabeza','Toda la cabeza representa el 7%. [[K8 C2 s. 1195]]'),
      pin(722,144,'Cuello','El cuello representa el 2% a todas las edades. [[K8 C2 s. 1195]]'),
      pin(300,286,'Tronco anterior','La cara anterior del tronco representa el 13%. [[K8 C2 s. 1195]]'),
      pin(718,310,'Tronco posterior','La cara posterior del tronco representa el 13%. [[K8 C2 s. 1195]]'),
      pin(191,279,'Brazo','Un brazo representa el 4%. [[K8 C2 s. 1195]]'),
      pin(168,410,'Antebrazo','Un antebrazo representa el 3%. [[K8 C2 s. 1195]]'),
      pin(142,526,'Mano','Una mano entera representa el 2,5%. [[K8 C2 s. 1195]]'),
      pin(767,469,'Nalga','Una nalga representa el 2,5%. [[K8 C2 s. 1195]]'),
      pin(348,560,'Muslo','Un muslo representa el 9,5%. [[K8 C2 s. 1195]]'),
      pin(360,773,'Pierna','Una pierna, sin el muslo ni el pie, representa el 7%. [[K8 C2 s. 1195]]'),
      pin(227,977,'Pie','Un pie representa el 3,5%. [[K8 C2 s. 1195]]')
    ]}]
  });

  const yaslar = ['Primer año', '1–4 años', '5–9 años', '10–14 años', '15 años', 'Adulto'];
  const alanlar = [ [19, 5.5, 5], [17, 6.5, 5], [13, 8, 5.5], [11, 8.5, 6], [9, 9, 6.5], [7, 9.5, 7]];

  // Yüzey payları. Çakışan simgelerde dıştaki işaret halka olarak görünür.
  const seriRenk = ['basic', 'clin', 'crit'];
  function payYayi(r, ilk, son, c) {
    const p = a => [r * sin(2 * PI * a / 100), -r * cos(2 * PI * a / 100)];
    if (ilk === son) return '';
    const dis = seri(45, u => p(ilk + u * (son - ilk)).map(v => v * (r + 9) / r));
    const ic = seri(45, u => p(son - u * (son - ilk)).map(v => v * (r - 9) / r));
    return yol(dizi(dis.concat(ic)) + 'Z', c, 'paper', 1.2);
  }
  function alanHalkasi(S, p) {
    const pay = alanlar[p.i], adet = [1, p.u, p.b], ad = ['Cabeza', 'Muslo', 'Pierna'];
    let toplam = 0;
    let s = benek(0, 0, 68, null, 'chip', 18);
    pay.forEach((v, k) => {
      for (let j = 0; j < adet[k]; j++) {
        s += payYayi(68, toplam, toplam + v, seriRenk[k]);
        const a = (toplam + v) * PI / 50;
        s += iz(`M${58 * sin(a)} ${-58 * cos(a)}L${78 * sin(a)} ${-78 * cos(a)}`, 'paper', 2);
        toplam += v;
      }
    });
    s += txt(S, 0, -7, 'Total', 'muted') + txt(S, 0, 18, fmt(toplam) + '\x25')
      + txt(S, 0, 102, yaslar[p.i]);
    return {
      s, katki: pay.map((v, k) => {
        const c = seriRenk[k], genislik = 103 * v / 19;
        let a = txt(S, 0, 0, ad[k], 'ink', 'start', 'k b') + txt(S, 148, 0, fmt(v * adet[k]) + '\x25', c, 'end', 'k b');
        for (let j = 0; j < (k ? 2 : 1); j++) {
          const len = genislik;
          a += dik(j * (len + 4), 9, len, 11, 2, j < adet[k] ? c : 'paper', c, 1.2);
        }
        return a;
      })
    };
  }
  VIZ.rs06a_yas = el => SEKIL.sahne(el, {
    baslik: 'Porcentajes de Lund–Browder por grupo de edad y proporción total del área seleccionada',
    vb: [640, 372], vbDar: [360, 531], secenek: sec('Edad', yaslar),
    param: [
      { id: 'u', ad: 'N.º de muslos completos añadidos a la cabeza', min: 0, max: 2, adim: 1, deger: 1 },
      { id: 'b', ad: 'N.º de piernas completas (sin los pies)', min: 0, max: 2, adim: 1, deger: 0 }
    ],

    ciz(S, t, p) {
      const d = S.dar, w = d ? 360 : 404, h = d ? 276 : 314, i = +p.i;
      const { s, X, Y } = eksen(S, w, h, 5, 0, 19, ['Lact.', '1–4', '5–9', '10–14', '15', 'Ad.'], [0, 5, 10, 15, 19],
        'Grupo de edad', 'Proporción de una región (% SCTQ)', 40);
      let a = dik(X(i) - (i ? 12 : 0), 32, i ? 24 : 12, h - 79, 4, 'accent-soft', null, 1, .64) + s
        + S.cizgi([ [X(i), 34], [X(i), Y(0)]], { renk: 'accent', w: 1.5, kesik: true });
      const bolgeler = ['Cabeza', 'Un muslo', 'Una pierna'];
      seriRenk.forEach((c, k) => {
        const pts = alanlar.map((v, j) => [X(j), Y(v[k])]);
        a += S.cizgi(pts, { renk: c, kesik: k === 2, w: 2.8 });
        a += anahtar(S, [12, 104, 231][k], h + 22, k, bolgeler[k], c);
        pts.forEach(([x, y], j) => {
          const cakisma = alanlar[j].some((v, l) => l !== k && v === alanlar[j][k]);
          const r = j === i ? 5.4 : 3.8;
          if (cakisma && k === 0) return;
          a += isaret(S, x, y, c, k, cakisma ? r * .76 : r);
          if (cakisma) a += benek(x, y, r + 2, null, 'basic', 2);
        });
      });
      const halka = alanHalkasi(S, p);
      let b = grup(d ? 91 : 520, d ? 404 : 96, halka.s);
      halka.katki.forEach((parca, k) => { b += grup(d ? 192 : 446, (d ? 353 : 237) + k * (d ? 58 : 49), parca); });
      return a + b;
    },
    metin: p => {
      const [a, b, c] = alanlar[p.i];
      const toplam = a + p.u * b + p.b * c;
      const hesap = ' Cabeza entera, ' + p.u + ' muslo(s) y ' + p.b + ' pierna(s): total de ' + fmt(toplam) + '% de la SCTQ. [[K8 C2 s. 1195]]';
      const fark = 19 - a;
      const kiyas = fark ? ' En comparación con el primer año, la proporción de la cabeza es ' + fmt(fark) + ' puntos porcentuales menor. [[K8 C2 s. 1195]]' : ' En este periodo la cabeza alcanza su mayor proporción de todos los grupos de edad. [[K8 C2 s. 1195]]';
      return '<b>' + yaslar[p.i] + '</b>: en la serie descendente la cabeza aporta ' + fmt(a) + '%; en la serie continua ascendente, un muslo aporta ' + fmt(b) + '%, y en la serie discontinua, una pierna aporta ' + fmt(c) + '% de la SCTQ. [[K8 C2 s. 1195]]' + kiyas + hesap;
    }
  });

  const idame = kg => 100 * Math.min(kg, 10) + 50 * Math.max(0, Math.min(kg, 20) - 10) + 20 * Math.max(0, kg - 20);

  // Hacim katkıları damlalıklı torbada alt alta, grafikte aynı renkte çizilir.
  const dilimler = kg => [idame(Math.min(10, kg)), Math.max(0, idame(Math.min(kg, 20)) - 1000), Math.max(0, idame(kg) - 1500)];
  function torba(kg) {
    const govde = 'M-18 12Q-15 0 0 0Q15 0 18 12L43 27Q49 32 49 49L51 159Q51 180 32 185L12 193H-12L-32 185Q-51 180 -51 159L-49 49Q-49 32 -43 27Z';
    let s = yol(govde, 'Cam', 'Marino', 1.8, .93)
      + benek(0, 11, 5, 'paper', 'Marino') + iz('M-36 29Q0 22 36 29', 'Acero', 2)
      + iz('M-41 36L-43 159Q-44 172 -31 176L-12 183H12L31 176Q44 172 43 159L41 36', 'Blanco', 2);
    const kesim = 'M-39 36Q0 27 39 36L41 158Q41 172 30 174L12 181H-12L-30 174Q-41 172 -41 158Z';
    let y = 181, ic = '';
    dilimler(kg).forEach((v, j) => {
      const dh = 147 * v / 1660;
      if (v) {
        ic += dik(-43, y - dh, 86, dh, 0, seriRenk[j], null, 1, .72)
          + iz(`M-42 ${y - dh}q22 -2 42 0t42 0`, 'Blanco', 2);
        y -= dh;
      }
    });
    s += kirp('idame', kesim, ic)
      + tekrar(13, j => iz(`M-39 ${45 + 10 * j}h${j % 3 ? 9 : 17}`, 'Marino', 1.5))
      + iz('M31 45L34 152Q34 163 29 164', 'Blanco', 4, .68)
      + dik(-12, 192, 24, 12, 2, 'Acero', 'Marino') + dik(-8, 204, 16, 11, 2, 'Cam', 'Marino')
      + dik(-12, 215, 24, 32, 8, 'Crema', 'Acero', 2) + damla(0, 227, .67)
      + dik(-9, 237, 18, 8, 3, 'Agua') + iz('M0 247V254Q0 266 17 266H45', 'Marino', 5)
      + iz('M0 247V254Q0 266 17 266H45', 'Cam', 3);
    return s;
  }
  VIZ.rs06a_idame = el => SEKIL.sahne(el, {
    baslik: 'Curva de mantenimiento diario y aportación de cada tramo de peso al volumen',
    vb: [640, 360], vbDar: [360, 550],
    param: [{ id: 'kg', ad: 'Peso', birim: 'kg', min: 1, max: 28, adim: 1, deger: 28 }],
    ciz(S, t, p) {
      const d = S.dar, w = d ? 360 : 369, h = d ? 258 : 333, kg = p.kg, v = idame(kg);
      const { s, X, Y } = eksen(S, w, h, 28, 0, 1660, [0, 10, 20, 28], [0, 500, 1000, 1500],
        'Peso (kg)', 'Mantenimiento (mL/24 h)', 53);
      let a = s;
      const kglar = [0, 10, 20, 28], katki = dilimler(kg);
      for (let j = 0; j < 3; j++) {
        const lo = kglar[j], hi = kglar[j + 1], son = Math.max(lo, Math.min(hi, kg)), c = seriRenk[j];
        const alt = X(lo), ust = X(hi), ilk = Y(idame(lo)), bit = Y(idame(hi));
        a += yol(`M${alt} ${ilk}L${X(son)} ${Y(idame(son))}V${Y(0)}H${alt}Z`, c, null, 1, .09)
          + S.cizgi([ [alt, ilk], [ust, bit]], { renk: c, w: 3, soluk: true });
        if (son > lo) a += S.cizgi([ [alt, ilk], [X(son), Y(idame(son))]], { renk: c, w: 4 });
      }
      a += S.cizgi([ [X(0), Y(v)], [X(kg), Y(v)], [X(kg), Y(0)]], { renk: 'muted', w: 1.4, kesik: true })
        + benek(X(kg), Y(v), 6, 'accent', 'paper', 2);
      // Eğimler kendi dilimlerinin altında, nokta ve imleçten uzakta.
      for (let j = 0; j < 3; j++) {
        const x = (X(kglar[j]) + X(kglar[j + 1])) / 2;
        a += txt(S, x, h + 17, [100, 50, 20][j] + ' mL/kg', seriRenk[j], 'middle', 'b k');
      }
      let b = grup(55, 0, torba(kg)) + txt(S, 181, 24, kg + ' kg')
        + txt(S, 181, 49, v + ' mL/24 h', 'clin');
      katki.forEach((n, k) => {
        const y = 87 + k * 59, c = seriRenk[k];
        b += txt(S, 122, y, ['Primeros 10 kg', '11–20 kg', 'Más de 20 kg'][k], 'muted', 'start', 'k')
          + dik(122, y + 9, 8, 15, 2, c) + txt(S, 139, y + 22, n + ' mL', c, 'start');
      });
      return a + grup(d ? 49 : 373, d ? 284 : 38, b, d ? .97 : 1);
    },
    metin: p => {
      const a = p.kg, parts = dilimler(a).filter(Boolean);
      return a + ' kg: ' + (parts.length > 1 ? parts.join(' + ') + ' = ' : '') + '<b>' + idame(a) + ' mL/24 h</b> de mantenimiento. [[K8 C2 s. 1196]] La reposición por quemadura queda fuera de este total. [[K8 C2 s. 1195]]';
    }
  });

  // Sağ böbreğin koronal kesiti. Hilus yerel koordinat başlangıcının sağında.
  function bobrek() {
    const kabuk = 'M-55 -3C-55 -62 -20 -85 11 -78C42 -73 58 -44 35 -25Q15 -4 35 17C60 42 38 80 10 81C-34 84 -56 43 -55 -3Z';
    const ic = 'M-44 -7C-44 -45 -21 -74 8 -66Q47 -54 27 -33C8 -11 8 8 29 27Q49 56 15 68C-23 79 -44 36 -44 -7Z';
    let s = yol(kabuk, 'Músculo', 'Coágulo', 2.7) + yol(ic, 'Piel', 'Teja', 1.5)
      + iz('M-48 -18Q-41 -68 -5 -72M-39 43Q-18 77 10 75', 'Rosa', 3, .8);
    const piramitler = [
      [-11, -49, -24, 1], [16, -47, 25, .85], [-29, -25, -59, .94],
      [-30, 4, -90, 1], [-24, 32, -122, .95], [-5, 50, -155, .91], [17, 47, 164, .89]
    ];
    for (const [x, y, a, k] of piramitler) {
      s += grup(x, y, don(a, yol('M-13 -11Q0 -21 13 -11L3 16Q0 19 -3 16Z', 'Teja', 'Coágulo', 1.2)
        + iz('M-8 -9L-2 11M0 -12V10M8 -9L2 11', 'Músculo', 1.7)
        + iz('M-7 13Q0 25 7 13M0 18V26', 'Crema', 4)), k);
    }
    s += yol('M28 -17Q15 -16 7 -32L1 -31L3 -14Q-11 -12 -14 -21L-18 -18L-13 -4L-19 9L-12 12L-3 7L-11 22L-5 27L3 18L4 37L11 35Q9 20 21 15Q36 12 40 31L46 29Q43 8 26 1Z', 'Crema', 'Brun', 1.4)
      + arter([ ['M58 -13H33Q22 -14 12 -24', 7], ['M28 -14L5 -8', 4]])
      + ven([ ['M58 -3H34L16 8', 8], ['M34 -3L14 -11', 4]])
      + ag([ ['M36 17Q45 26 45 49', 6]], 'Brun', 'Grasa');
    return s;
  }
  function mesane(i) {
    const uy = i ? -.19 : 0;
    let s = grup(0, 0, bobrek(), .73) + grup(190, 0, bobrek(), -.73, .73)
      + arter([ ['M41 -10H148', 7], ['M90 -58V30', 12]])
      + ven([ ['M44 -2H149', 8], ['M106 -58V30', 13]]);
    const u = 'M33 35C33 91 62 62 65 123M157 35C157 91 128 62 125 123';
    s += ag([ [u, 6]], 'Brun', 'Grasa');
    const kontur = 'M-59 -7Q-54 -48 0 -46C52 -47 71 -17 55 17C44 40 13 33 11 52V71H-11V51C-15 33 -63 39 -59 -7Z';
    const lumen = 'M-47 -6C-42 -47 54 -42 46 2Q42 24 16 25L0 39L-15 26Q-49 23 -47 -6Z';
    s += grup(95, 129, yol(kontur, 'Músculo', 'Coágulo', 2) + yol(lumen, 'Grasa', 'Brun', 1.4)
      + iz('M-35 -16Q-24 -30 5 -28M-41 -2Q-40 11 -32 14', 'Blanco', 3, .8)
      + iz('M-28 7L0 36L29 7Z', 'Piel', 2.6)
      + oval(-27, 7, 4, 2, 'Brun') + oval(27, 7, 4, 2, 'Brun')
      + oval(0, 21, 14, 9, 'Cam', 'Marino', 1.4), 1, 1 + uy);
    const cath = `M95 124V203Q95 222 120 222H201`;
    s += iz(cath, 'Marino', 9) + iz(cath, 'Cam', 6) + benek(95, 126, 2.4, 'Marino')
      + iz('M124 222L143 211H165', 'Marino', 6) + iz('M124 222L143 211H165', 'Cam', 3)
      + dik(158, 206, 15, 10, 2, 'Acero', 'Marino') + dik(200, 209, 22, 26, 3, 'Cam', 'Marino')
      + dik(205, 201, 12, 8, 1, 'Acero', 'Marino') + benek(211, 222, 6, 'Crema', 'Marino')
      + iz('M211 222V215M211 222H217', 'Marino', 3);
    for (const j of [-1, 1]) {
      const x = 95 + j * 89;
      s += yol(`M${x} 124v10h${j === 1 ? -17 : 17}v6l${-j * (i ? 21 : 12)} -11l${j * (i ? 21 : 12)} -11v6Z`, i ? 'crit' : 'warn', 'paper', 1);
    }
    return s;
  }
  function ibre(S, i) {
    const p = (u, r) => [r * cos(PI * (1 - u)), -r * sin(PI * (1 - u))];
    let s = '';
    for (const j of [0, 1]) {
      const renk = j ? 'crit' : 'warn';
      s += op(j === Number(i > 0) ? 1 : .25, S.cizgi(seri(28, u => p((u + j) / 2, 81)), { renk, w: 14 }));
    }
    s += tekrar(13, j => S.cizgi([p(j / 12, 70), p(j / 12, j % 3 ? 65 : 58)], { renk: 'muted', w: j % 3 ? 1 : 2 }))
      + S.ok([ [0, 0], p(i ? .76 : .24, 66)], { renk: 'ink', w: 4 })
      + benek(0, 0, 7, 'ink', 'paper', 1.5) + txt(S, 0, -100, '25')
      + txt(S, -82, 22, '12') + txt(S, 0, 22, 'mmHg', 'muted') + txt(S, 82, 22, '>25');
    return s;
  }
  VIZ.rs06a_hedef = el => SEKIL.sahne(el, {
    baslik: 'Monitorización de la presión vesical y papel de un nuevo fallo orgánico',
    vb: [640, 380], vbDar: [360, 554], secenek: sec('Presión intraabdominal', ['12–25 mmHg', 'Sostenida: >25', 'Sostenida: >25 y nuevo fallo orgánico']),
    ciz(S, t, p) {
      const i = +p.i, d = S.dar;
      let a = grup(55, 67, mesane(i))
        + etiket(S, 3, 164, 'Uréter', [ [96, 136], [64, 160], [53, 160]])
        + etiket(S, 304, 147, 'Vejiga', [ [182, 177], [231, 143], [243, 143]], 'end')
        + etiket(S, 12, 270, 'Sonda de Foley', [ [150, 246], [124, 265], [114, 265]])
        + etiket(S, 308, 253, 'Transductor', [ [266, 275], [283, 261], [301, 261]], 'end');
      let b = txt(S, 154, 18, 'Presión intraabdominal · Miller');
      const y = d ? 149 : 139;
      b += grup(d ? 102 : 154, y, ibre(S, i));
      const org = grup(0, 0, akciger(i === 2), .45)
        + iz(`M-50 103Q0 ${i === 2 ? 44 : 86} 50 103`, i === 2 ? 'crit' : 'muted', 3)
        + tekrar(i === 2 ? 1 : 3, k => damla(i === 2 ? 0 : -20 + k * 20, 124, .76, 'Brun'));
      if (d) {
        b += grup(257, 49, org) + txt(S, 164, 211, ['Vigilancia estrecha', 'Valorar la función orgánica', 'Síndrome compartimental'][i], i === 2 ? 'crit' : 'clin');
      } else {
        b += grup(71, 191, org)
          + iz('M126 231H146M104 308H155', 'line', 1.7)
          + iz('M126 226v10M104 303v10', 'muted', 1.6)
          + txt(S, 211, 236, i === 2 ? 'Distensibilidad ↓' : 'Distensibilidad', 'ink')
          + txt(S, 211, 312, i === 2 ? 'Oliguria reciente' : 'Diuresis', 'ink')
          + txt(S, 154, 352, ['Vigilancia estrecha', 'Valorar la función orgánica', 'Síndrome compartimental'][i], i === 2 ? 'crit' : 'clin');
      }
      return grup(d ? 24 : 3, d ? 0 : 14, a) + grup(d ? 15 : 323, d ? 311 : 4, b)
        + (d ? txt(S, 180, 545, i === 2 ? 'Oliguria reciente o distensibilidad ↓' : 'Diuresis y distensibilidad pulmonar', 'muted', 'middle', 'k') : txt(S, 157, 363, 'Presión vesical'));
    },
    metin: p => [
      'Los intervalos del indicador son esquemáticos. [[K8 C2 s. 1196]] Se requiere vigilancia estrecha mediante la medición de la presión vesical. [[K8 C2 s. 1196]]',
      'Según Miller, a esta presión se suele intervenir. [[K8 C2 s. 1196]] Busque oliguria de nueva aparición o una disminución de la distensibilidad pulmonar. [[K8 C2 s. 1196–1197]]',
      'Si a una presión elevada sostenida se añade un nuevo fallo orgánico, hace falta descompresión. [[K8 C2 s. 1197]]'
    ][p.i]
  });

  function kasLifi(hasar, k) {
    const kontur = 'M-78 -7Q-30 -15 76 -10Q85 0 76 10Q-10 6 -78 10Z';
    let s = yol(kontur, 'Músculo', 'Coágulo', 1.3) + iz('M-75 -4Q-26 -9 74 -6M-75 5Q-12 2 77 6', 'Rosa', 1.6)
      + tekrar(18, j => iz(`M${-72 + 8 * j} -7l3 14`, 'Teja', 1.8, .76))
      + oval(-78, 1, 5, 8.5, 'Rosa', 'Coágulo')
      + oval(43 - k * 12, -6, 7, 2, 'Coágulo') + oval(-51 + k * 11, 6, 6, 2, 'Coágulo');
    if (hasar) s += grup(-21 + 17 * k, 0,
      yol('M-16 -10L-6 -4L-15 8L0 9L4 5L11 9L20 8L13 2L23 -9L6 -7L1 -11Z', 'Brun', 'Coágulo')
      + iz('M-2 -10L6 -4L-5 3L6 9', 'Grasa', 2.4));
    return s;
  }
  function kasDamar(S, i, t) {
    // İki damar arasındaki kesinti sistemik dolaşımı temsil eder.
    // Böbreğe giriş arterden, kas bölgesinden çıkış venöz uçtandır.
    const kasCikisi = [ [15, 168], [150, 168], [168, 164], [180, 153]];
    const renalGiris = [ [203, 117], [209, 95], [218, 83], [230, 76], [250, 76]];
    let s = tekrar(5, k => grup(91, 43 + 22 * k, kasLifi(k > 0 && k < 4, k), 1))
      + ven([ ['M15 168H149Q169 168 180 153', 13]])
      + arter([ ['M203 117Q210 77 236 76H251', 11]])
      + S.ok([ [185, 145], [199, 126]], { renk: 'muted', kesik: true, w: 2 })
      + grup(286, 86, bobrek(), -.84, .84)
      + akim(S, kasCikisi, t, 6, .34, 3) + akim(S, renalGiris, t, 3, .57, 2.8);
    if (i !== 2) {
      s += tekrar(4, k => akim(S, [ [62 + k * 20, 68 + 10 * k], [66 + k * 22, 166]], t + k * .3, 3, .38, 4, 'Brun'))
        + akim(S, [ [62, 168], ...kasCikisi.slice(1)], t + .2, 4, .48, 4, 'Brun')
        + akim(S, renalGiris, t + .2, 2, .57, 3.6, 'Brun');
    }
    return s + odak(305, 69, 17);
  }
  function tubul(S, i, t) {
    const pts = seri(91, u => {
      if (u < .32) return [41, 32 + 300 * u];
      if (u > .68) return [137, 128 - 300 * (u - .68)];
      const a = PI * (u - .32) / .36;
      return [89 - 48 * cos(a), 128 + 48 * sin(a)];
    });
    const d = dizi(pts);
    let s = iz(d, 'Brun', 51) + iz(d, 'Piel', 48) + iz(d, 'Crema', 23);
    // Tübüler epitel hücrelerinin apikal ve bazal yüzleri.
    s += tekrar(27, k => {
      const u = .01 + .98 * k / 26, [x, y] = S.boyunca(pts, u), [x2, y2] = S.boyunca(pts, u + .005);
      const a = Math.atan2(y2 - y, x2 - x) * 180 / PI;
      return grup(x, y, don(a, [-1, 1].map(j =>
        oval(0, 18 * j, 5.8, 5.5, 'Grasa', 'Brun', .8) + oval(0, 19 * j, 2.9, 2.5, 'Teja')).join('')));
    });
    const pigment = i === 1;
    if (pigment) {
      s += akim(S, pts.slice(0, 42), t, 7, .19, 3.7, 'Brun')
        + akim(S, pts.slice(50), t, 4, .16, 3.1, 'Brun');
    } else s += akim(S, pts, t, 12, .36, 3.7, 'Agua');
    if (pigment) s += tekrar(22, j => oval(66 + 2.3 * j, 174 + 6 * sin(j * 2.6), 4, 4.6, 'Brun', 'Coágulo'));
    return s;
  }
  function ornekKap(i) {
    const c = i === 1 ? 'Brun' : 'Grasa';
    let s = yol('M-29 0H29L25 92Q25 98 17 98H-17Q-25 98 -25 92Z', 'Cam', 'Marino', 2)
      + yol('M-24 36Q0 41 24 36L21 89Q20 94 14 94H-14Q-21 94 -21 89Z', c, 'Brun', 1.4)
      + oval(0, 36, 24, 4, c, 'Brun', 1.3)
      + dik(-34, -9, 68, 15, 3, 'Vena', 'Marino')
      + tekrar(11, k => iz(`M${-29 + k * 5.7} -7v10`, 'Cam', 1.3))
      + tekrar(6, k => iz(`M-24 ${19 + 12 * k}h${k % 2 ? 8 : 12}`, 'Marino', 1.3))
      + iz('M17 11L14 85', 'Blanco', 3, .7);
    return s;
  }
  VIZ.rs06a_elektrik = el => SEKIL.sahne(el, {
    baslik: 'Mioglobina que pasa de la fibra muscular a la circulación, túbulo y muestra de orina',
    vb: [640, 360], vbDar: [360, 531], hareket: true, secenek: sec('Músculo y orina', ['Mionecrosis', 'Mioglobinuria', 'Pigmento eliminado']),
    ciz(S, t, p) {
      const i = +p.i, d = S.dar;
      let a = kasDamar(S, i, t) + txt(S, 92, 16, 'Músculo estriado') + txt(S, 279, 188, 'Riñón')
        + etiket(S, 7, 212, i === 2 ? 'Circulación' : 'Mioglobina', [ [110, 168], [99, 189], [16, 189]]);
      let b = txt(S, 87, 8, 'Túbulo') + tubul(S, i, t);
      if (i) b += txt(S, 231, 36, 'Orina') + grup(231, 73, ornekKap(i)) + txt(S, 231, 199, i === 1 ? 'Pigmentada' : 'Clara', i === 1 ? 'warn' : 'clin');
      else b += grup(232, 103, kesit(47), .66)
        + tekrar(6, k => benek(232 + 20 * cos(k), 103 + 21 * sin(k), 4, 'Brun', 'Blanco'))
        + txt(S, 233, 186, 'En la sangre')
        + txt(S, 233, 205, 'mioglobina');
      b += etiket(S, 3, 238, ['Filtrado', 'Precipitación pigmentaria', 'Sin pigmento'][i], [ [89, 177], [64, 211], [19, 219]]);
      const bag = d ? S.cizgi([ [323, 91], [343, 115], [343, 231], [78, 231], [78, 257]], { renk: 'muted', w: 1.4, kesik: true })
        : S.cizgi([ [320, 107], [352, 69], [389, 69]], { renk: 'muted', w: 1.4, kesik: true });
      return bag + grup(d ? 9 : 3, d ? 7 : 55, a) + grup(d ? 36 : 350, d ? 254 : 42, b)
        + txt(S, S.w / 2, S.h - 14, ['Se libera mioglobina', 'Objetivo 1–2 mL/kg/h', 'Objetivo 1 mL/kg/h'][i], i === 1 ? 'warn' : 'clin');
    },
    metin: p => [
      'La destrucción muscular profunda puede ser mucho más extensa que la herida visible en la piel. [[K8 C2 s. 1197]]',
      'La precipitación del pigmento en el túbulo puede causar lesión renal. [[K8 C2 s. 1197]]',
      'Cuando ya no queda pigmento en la orina, puede bajarse el objetivo. [[K8 C2 s. 1197]]'
    ][p.i]
  });

  // Deri kesiti, yüzey y=0. Epidermis ayrı bir eğri boyunca
  // çizildiğinden ayrışma sırasında bazal sıra da tabakayla kalkar.
  function kilKoku() {
    return yol('M-6 2Q-3 45 14 83C25 111 42 113 42 96Q41 89 34 76Q13 43 6 2Z', 'Músculo', 'Teja', 1.6)
      + yol('M-2 2Q1 54 24 92Q37 108 36 95Q19 55 3 0Z', 'Crema', 'Brun', 1.1)
      + yol('M-18 -36Q0 -7 14 51L33 92Q22 93 19 78L5 37Q-4 -7 -18 -36Z', 'Brun', 'Char', 1.2)
      + oval(32, 101, 5, 5, 'Rosa', 'Teja')
      + iz('M13 71L-26 39M16 67L-24 39', 'Teja', 2.2)
      + tekrar(6, j => oval(19 + 6 * cos(j), 45 + 10 * sin(j), 6, 7, 'Grasa', 'Brun', .9))
      + iz('M16 47L8 39', 'Grasa', 4);
  }
  function terBezi() {
    const kanal = 'M0 0C-9 8 10 12 1 19S-5 34 0 40C6 48 -9 60 0 69S-4 84 3 91L10 100';
    const yumak = 'M10 100C32 91 28 116 11 113C-2 113 -5 85 -19 102C-33 121 -2 132 4 113S-7 85 -11 104S7 137 20 121Q34 105 11 104Q-21 102 -9 124';
    return ag([ [kanal, 3], [yumak, 5]], 'Brun', 'Grasa')
      + iz('M-18 111Q-20 124 -8 125M19 98Q28 104 17 110', 'Crema', 2);
  }
  function dermis() {
    let s = dik(0, 23, 328, 165, 4, 'Piel', 'Teja', 1.3)
      + dik(0, 27, 328, 35, 3, 'Rosa', null, 1, .65)
      + dik(0, 141, 328, 47, 3, 'Grasa', 'Brun', 1);
    s += tekrar(2, k => tekrar(13, j => {
      const x = 13 + 25 * j, y = 153 + k * 22 + 2 * sin(j * 3.4);
      return oval(x, y, 12, 10 + sin(j), 'Crema', 'Piel', 1.4)
        + oval(x + 6, y - 2, 2.4, 3, 'Piel');
    }));
    s += tekrar(4, k => grup(0, 52 + k * 21,
      iz(dizi(seri(62, u => [u * 328, 6 * sin(u * 42 + k)])), 'Teja', 1.2, .44)
      + iz(dizi(seri(62, u => [u * 328, 4 * sin(u * 33 + k * .6) + 7])), 'Crema', 2, .7)));
    const boucle = tekrar(7, k => {
      const x = 17 + 47 * k;
      return grup(x, 0, iz('M-6 126V65Q-7 39 0 40Q8 40 6 61V103', 'Teja', 3)
        + iz('M0 40Q8 40 6 61V133', 'Marino', 2.6)
        + iz('M-6 81Q-18 72 -13 55', 'Teja', 1.6)
        + iz('M6 93Q19 82 15 69', 'Marino', 1.6));
    });
    s += op(.83, boucle)
      + arter([ ['M4 126Q65 117 127 129T245 127L324 125', 5]])
      + ven([ ['M4 136Q87 128 135 139T246 136L324 134', 5]]);
    return s;
  }
  function epidermis(kalk = 0) {
    const ust = x => kalk && x < kalk ? -51 * (1 - x / kalk) ** 2 : 0;
    const alt = x => ust(x) + 28 + 4 * sin(x * PI / 15);
    const kenar = seri(99, u => [328 * u, ust(328 * u)]);
    let s = yol(dizi(kenar.concat(seri(99, u => [328 * u, alt(328 * u)]).reverse())) + 'Z', 'Músculo', 'Teja', 1.5)
      + iz(dizi(kenar.map(([x, y]) => [x, y + 5])), 'Piel', 8)
      + iz(dizi(kenar), 'Brun', 2);
    s += tekrar(23, k => {
      const x = 7 + 14.25 * k, y = ust(x), a = 180 / PI * Math.atan((ust(x + 1) - ust(x - 1)) / 2);
      const bazal = alt(x) - y - 5;
      return grup(x, y, don(a, oval(0, 13, 6.8, 3.5, 'Rosa', 'Teja', .7)
        + oval(.6, 13, 2.2, 1.1, 'Teja'), 0, 13)
        + don(a, oval(0, bazal, 5, 4.6, 'Rosa', 'Teja', .9)
          + oval(0, bazal, 2, 2.4, 'Coágulo'), 0, bazal));
    });
    if (kalk) s += iz(dizi(seri(35, u => [kalk * u, 25 + 4 * sin(kalk * u * PI / 15)])), 'crit', 4);
    return s;
  }
  function cilt(kalk = 0) {
    return dermis() + epidermis(kalk) + grup(238, 0, kilKoku()) + grup(297, 0, terBezi());
  }
  function katmanAdlari(S) {
    return etiket(S, 6, 215, 'Dermis', [ [28, 83], [28, 193], [24, 198]])
      + etiket(S, 108, 215, 'Tejido adiposo', [ [148, 164], [148, 191], [145, 199]], 'middle')
      + etiket(S, 213, 215, 'Folículo piloso', [ [269, 93], [230, 192], [225, 199]], 'middle')
      + etiket(S, 325, 215, 'Glándula sudorípara', [ [300, 112], [300, 190], [298, 198]], 'end');
  }

  // Kesilmiş zincirler yalnız nitel bir hidroliz örneği.
  function proteinZinciri(t, i, k) {
    const aralik = i === 1 ? 0 : (i === 2 ? 14 : 7) + 4 * sin(t * 2 + k), parca = i === 1 ? 0 : 1;
    const pts = seri(10, (u, j) => [164 * u + (j > 4 ? aralik : -aralik), sin(u * 9 + k) * 11 + (j > 4 ? parca * 4 : 0)]);
    let s = iz(dizi(pts.slice(0, 5)), 'Marino', 3) + iz(dizi(pts.slice(5)), 'Marino', 3);
    if (!parca) s += iz(dizi(pts.slice(4, 6)), 'Marino', 3);
    else s += damla(82, -3, .92, 'Brun');
    pts.forEach(([x, y], j) => {
      s += benek(x, y, 6.7, j % 2 ? 'Vena' : 'Cam', 'Marino', 1.4)
        + oval(x - 1.5, y - 2, 2.4, 1.5, 'Blanco', null, 1, .85);
    });
    return s;
  }
  function yikama(S, t) {
    let s = grup(8, -42, don(24,
      dik(-6, -15, 44, 30, 5, 'Acero', 'Marino', 1.5)
      + dik(0, -10, 35, 6, 2, 'Cam') + dik(25, -17, 12, 34, 3, 'Cam', 'Marino')
      + dik(38, -9, 19, 18, 3, 'Acero', 'Marino')
      + oval(57, 0, 4, 9, 'Marino', 'Cam')));
    s += yol('M60 -24Q78 -23 102 -13Q140 -2 172 -12Q204 -20 245 -10L314 -17L329 -7L316 -2H91Z', 'Cam', 'Agua', 1.2, .8);
    for (let j = 0; j < 3; j++) {
      const pts = [ [60, -22 - j * 3], [87, -8 - j * 3], [149, -5 - j * 3], [214, -9 - j * 3], [265, -5 - j * 3], [324, -9 - j * 3]];
      s += akim(S, pts, t + j * .28, 9, .5, 2.8, j === 1 ? 'Brun' : 'Agua');
    }
    return s;
  }
  VIZ.rs06a_kimya = el => SEKIL.sahne(el, {
    baslik: 'Eliminación del agente químico de la superficie y posible persistencia de la degradación de proteínas en la dermis',
    vb: [640, 370], vbDar: [360, 555], hareket: true, secenek: sec('Contacto', ['Continúa', 'Lavado', 'Residuo en profundidad']),
    ciz(S, t, p) {
      const i = +p.i, d = S.dar;
      let a = cilt() + katmanAdlari(S)
        + etiket(S, 325, -46, 'Epidermis', [ [315, 12], [282, -25], [282, -31]], 'end')
        + txt(S, 132, -49, ['Ag. químico', 'Dilución con agua', 'Superficie limpia'][i], i === 1 ? 'basic' : 'warn');
      if (!i) {
        a += yol('M31 -1Q38 -10 65 -7Q87 -18 124 -11Q177 -18 204 -3L205 -1Z', 'Brun', 'Char', 1)
          + tekrar(6, k => {
            const x = 52 + 27 * k;
            return damla(x, -24 + 6 * sin(t * 3 + k), .77, 'Brun')
              + akim(S, [ [x, -6], [x + 6, 32], [x - 4, 62], [x + 8, 99]], t + .17 * k, 4, .23, 3.4, 'Brun');
          });
      }
      if (i === 1) a += yikama(S, t);
      if (i === 2) a += tekrar(15, k => benek(117 + 39 * cos(k * 1.6), 91 + 17 * sin(2 * k), 4 + sin(k + t * 3), 'Brun', 'Crema'));
      a += odak(126, i === 1 ? 11 : 85, 29);
      let b = txt(S, 134, 16, i === 1 ? 'Dilución en la superficie' : 'Proteínas de la dermis');
      const r = d ? 88 : 116;
      const cy = d ? 118 : 151;
      b += benek(134, cy, r + 5, 'Piel', 'Teja', 1.4)
        + benek(134, cy, r - 1, i === 1 ? 'Cam' : 'Crema', 'Brun', 1.4);
      if (i === 1) {
        b += tekrar(5, k => {
          const y = cy + (k - 2) * r * .31, gen = Math.sqrt(r * r - (cy - y) ** 2) - 10;
          const pts = seri(26, u => [134 - gen + 2 * gen * u, y + 4 * sin(9 * u + k)]);
          return iz(dizi(pts), 'Agua', 1.7) + akim(S, pts, t + .07 * k, 6, .3, 3.6, k === 2 ? 'Brun' : 'Agua');
        });
      } else {
        b += grup(134, cy, tekrar(3, k => grup(-82, (k - 1) * 52, proteinZinciri(t, i, k))), d ? .68 : .93);
      }
      b += txt(S, 134, cy + r + 31, ['Penetración', 'Retirada de la superficie', 'Puede seguir la hidrólisis'][i], i === 1 ? 'basic' : 'warn');
      const bag = S.cizgi([ [170, i === 1 ? 104 : 174], [276, 114], [388, 147]], { renk: 'muted', kesik: true, w: 1.6 });
      return grup(16, d ? 66 : 97, a) + (d ? '' : bag) + grup(d ? 46 : 360, d ? 307 : 25, b);
    },
    metin: p => [
      'Cuanto más largo es el contacto, más grave puede hacerse la lesión. [[K8 C2 s. 1198]]',
      'En general, se retira la ropa y se lava la zona afectada con abundante agua, protegiendo al equipo. [[K8 C2 s. 1198]]',
      'Por el residuo en profundidad, la primera exploración puede no mostrar la profundidad final de la herida. [[K8 C2 s. 1198]]'
    ][p.i]
  });

  // Arteriyol ve venül arasında kapiller kıvrımlar. Akım kesildiğinde
  // tıkacın distalinde ilerleyen hücre gösterilmez.
  function mikroyatak(S, t, i) {
    const renk = i === 1 ? 'Cam' : 'Rosa';
    let s = dik(0, 0, 326, 189, 5, renk, 'Teja', 1.3)
      + grup(0, 0, epidermis()) + grup(282, 0, terBezi())
      + grup(38, 0, kilKoku());
    let dallar = [], izler = [];
    for (let k = 0; k < 5; k++) {
      const x = 87 + 38 * k, y = 49 + 7 * cos(k * 4);
      const hat = [ [x - 10, 149], [x - 10, y + 36], [x - 15, y + 18], [x - 11, y + 5], [x - 5, y], [x + 5, y], [x + 9, y + 7], [x + 11, y + 30], [x + 7, y + 53], [x + 10, 177]];
      dallar.push([dizi(hat), 6]);
      izler.push(hat);
    }
    const dolu = i === 0, hiz = dolu ? .28 : .046;
    s += ag(dallar, i === 1 ? 'Acero' : 'Teja', i === 1 ? 'Cam' : 'Piel');
    if (i !== 1) izler.forEach((hat, j) => {
      s += akim(S, hat, t + .47 * j, dolu ? 6 : 2, hiz, 2.6, 'Sangre');
    });
    s += ven([ ['M10 176H311', 13]]);
    if (i !== 1) s += akim(S, [ [306, 176], [12, 176]], t, 9, hiz, 3.1, 'Marino');
    s += arter([ ['M10 148H44', 14], ['M44 148H69', i === 2 ? 3 : 14], ['M69 148H311', 14]]);
    if (i === 1) s += grup(54, 148, pihti(9)) + iz('M71 148H310', 'Acero', 11);
    else s += akim(S, [ [10, 148], [310, 148]], t, dolu ? 12 : 5, hiz, i === 2 ? 1.7 : 3);
    s += odak(54, 148, 21);
    return s;
  }
  VIZ.rs06a_donma = el => SEKIL.sahne(el, {
    baslik: 'Relleno capilar, permeabilidad de la arteriola y flujo tras la congelación',
    vb: [640, 362], vbDar: [360, 556], hareket: true, secenek: sec('Tras el recalentamiento', ['Flujo restablecido', 'La isquemia continúa', 'Vasoespasmo']),
    ciz(S, t, p) {
      const i = +p.i, d = S.dar;
      let a = mikroyatak(S, t, i)
        + etiket(S, 102, -24, 'Red capilar', [ [158, 55], [134, -6], [111, -8]], 'middle')
        + etiket(S, 315, -24, 'Glándula sudorípara', [ [269, 109], [282, -5], [300, -9]], 'end')
        + etiket(S, 5, 221, 'Arteriola', [ [54, 149], [82, 201], [38, 206]])
        + etiket(S, 319, 221, 'Vénula', [ [262, 176], [292, 207], [309, 207]], 'end');
      const c = ['clin', 'crit', 'warn'][i];
      let b = txt(S, 141, 17, ['Reperfusión', 'Sin flujo', 'Estrechamiento'][i], c)
        + grup(141, d ? 94 : 110, kesit([51, 31, 19][i], i === 1), d ? .86 : 1)
        + grup(8, d ? 219 : 260, damar(266, [31, 22, 6][i], t, [.22, 0, .048][i], i === 1));
      b += txt(S, 141, d ? 293 : 336, ['Vigilar sensibilidad', 'Valorar la angiografía', 'Valorar el espasmo'][i], c);
      return grup(16, d ? 37 : 72, a) + grup(d ? 39 : 349, d ? 257 : 7, b);
    },
    metin: p => [
      'El color y la flexibilidad ayudan a valorar el recalentamiento, y la evolución de la sensibilidad, el pronóstico. [[K8 C2 s. 1198]]',
      'Si no hay reperfusión, pueden hacer falta angiografía precoz, trombólisis o anticoagulación. [[K8 C2 s. 1198]]',
      'Junto con la trombólisis, la nitroglicerina o la papaverina pueden reducir el vasoespasmo. [[K8 C2 s. 1198]]'
    ][p.i]
  });

  // Epidermis altındaki ayrışma ile tüm yüzeydeki payı farklı ölçeklerde göster.
  function ayrismaDetay() {
    // Sınıfları belirleyen ayrışma alanıdır. Ayrışma derinliği sabit tutulur.
    const h = 24;
    let s = benek(0, 0, 93, 'Crema', 'Brun', 2);
    let kat = grup(-93, -1, matris(186, 96))
      + yol('M-94 3Q-76 -6 -49 2T1 2T51 2T101 2V18H-94Z', 'Piel', 'Teja')
      + iz('M-94 2Q-76 -7 -49 1T1 1T51 1T101 1', 'Sangre', 4);
    const parca = yol('M-103 -98H103V-9Q70 2 49 -6T-8 -6T-56 -6T-103 -6Z', 'Músculo', 'Teja', 2)
      + tekrar(3, j => tekrar(10, k => grup(-91 + 20 * k, -15 - j * 20,
        oval(0, 0, 9.7, 9 - j, 'Rosa', 'Teja', 1.2) + oval(-1, 0, 4, 4 - j * .5, 'Coágulo'))))
      + iz('M-98 -72H98', 'Piel', 18);
    kat += grup(0, -h, don(8, parca));
    return s + kirp('ayrisma', 'M-91 0A91 91 0 1 1 91 0A91 91 0 1 1 -91 0', kat)
      + iz(`M-34 0v-${h + 6}M-40 -1h12M-40 -${h + 6}h12`, 'Coágulo', 2);
  }
  function sinirlar(S, i, w) {
    const x = w * [.125, .25, .5, .75, .9][i];
    let s = txt(S, w / 2, 0, 'SCTQ desprendida')
      + dik(0, 37, w, 16, 8, 'clin') + dik(w / 2, 37, w / 2, 16, 8, 'crit')
      + dik(w * .25, 37, w * .5, 16, 0, 'warn');
    s += yol(`M${x} 36l-8 -14h16Z`, 'ink', 'paper', 1);
    for (const a of [.25, .75]) {
      s += benek(w * a, 45, 6, 'warn', 'paper', 2)
        + iz(`M${w * a} 55v8`, 'muted')
        + txt(S, w * a, 79, a === .25 ? '10%' : '30%', 'warn');
    }
    s += txt(S, w * .1, 79, 'SSJ', 'clin') + txt(S, w * .5, 79, 'Solapamiento', 'warn') + txt(S, w * .91, 79, 'NET', 'crit');
    return s;
  }
  VIZ.rs06a_ten = el => SEKIL.sahne(el, {
    baslik: 'Desprendimiento epidérmico y los dos límites entre SSJ y NET',
    vb: [640, 415], vbDar: [360, 558], secenek: sec('Área desprendida', ['&lt;10%', '10%', '10–30%', '30%', '>30%']),
    ciz(S, t, p) {
      const i = +p.i, d = S.dar, kalk = [66, 83, 132, 166, 208][i];
      let a = cilt(kalk)
        + etiket(S, 44, -42, 'Epidermis', [ [28, 14 - 51 * (1 - 28 / kalk) ** 2], [68, -30], [112, -30]])
        + etiket(S, 310, -41, 'Límite de desprendimiento', [ [kalk, 24], [185, -19], [224, -27]], 'end')
        + odak(kalk * .27, 14, 16)
        + katmanAdlari(S);
      const sonuc = i === 0 ? 'SSJ' : i === 4 ? 'NET' : 'Solapamiento SSJ/NET';
      const c = i === 0 ? 'clin' : i === 4 ? 'crit' : 'warn';
      const oran = ['&lt;10%', '10%', '10–30%', '30%', '>30%'][i];
      const b = d ? grup(93, 87, ayrismaDetay(), .82)
        + etiket(S, 209, 31, 'Epidermis', [ [114, 49], [177, 26], [199, 26]])
        + etiket(S, 209, 148, 'Dermis', [ [129, 118], [179, 143], [199, 143]])
        + txt(S, 258, 67, oran, c)
        + txt(S, 258, 92, i > 0 && i < 4 ? ['Solapamiento', 'SSJ/NET'] : sonuc, c)
        : grup(119, 109, ayrismaDetay())
        + etiket(S, 243, 18, 'Epidermis', [ [148, 64], [187, 30], [232, 30]], 'end')
        + etiket(S, 242, 210, 'Dermis', [ [145, 145], [184, 190], [229, 194]], 'end')
        + txt(S, 119, 255, oran + ' · ' + sonuc, c);
      return grup(16, d ? 59 : 72, a) + grup(d ? 4 : 374, d ? 281 : 23, b)
        + grup(d ? 23 : 48, d ? 468 : 321, sinirlar(S, i, d ? 314 : 544));
    },
    metin: p => [
      'Cuando el desprendimiento es inferior al 10%, pertenece al grupo SSJ. [[K8 C2 s. 1198]]',
      'El límite inferior del 10% está incluido en el solapamiento. [[K8 C2 s. 1198]]',
      'La línea roja muestra la superficie desprendida. [[K8 C2 s. 1198]] Entre los dos límites se solapan las características de SSJ y NET. [[K8 C2 s. 1198]]',
      'Un desprendimiento del 30% exacto sigue perteneciendo al grupo de solapamiento. [[K8 C2 s. 1198]]',
      'En el grupo NET, la superficie desprendida supera el 30%. [[K8 C2 s. 1198]]'
    ][p.i]
  });

})();
