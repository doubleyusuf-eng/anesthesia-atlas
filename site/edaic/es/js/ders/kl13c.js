(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak çizim parçaları ---------- */
  const P = (S, d, o = {}) => `<path d="${d}" style="fill:${S.renk(o.f || 'none')};stroke:${S.renk(o.s || 'none')};stroke-width:${o.w ?? 1.6};opacity:${o.o ?? 1};stroke-linejoin:round;stroke-linecap:round${o.k ? ';stroke-dasharray:' + o.k : ''}"/>`;
  // İki kenarlı damar / boru: dış çizgi koyu, iç dolgu açık renk.
  const boru = (S, d, r, w, o = {}) => P(S, d, { s: r, w, o: o.o }) + P(S, d, { s: r + '-soft', w: Math.max(1, w - 4), o: o.o });
  // Karaciğer önden (sağ lob izleyicinin solunda), 300 × 160 birimlik temel koordinat.
  const KC = 'M8 60 C14 22 90 4 170 6 C232 8 288 20 296 42 C302 60 276 76 244 92 C204 112 160 136 110 148 C70 156 28 146 14 118 C6 100 4 80 8 60Z';
  const FALS = 'M178 7 C176 40 172 80 166 128';
  const kalp = (S, cx, cy, s = 1, o = {}) => `<g transform="translate(${cx} ${cy}) scale(${S.f(s)})">` +
    P(S, 'M-34 -14 C-30 -34 6 -38 26 -26 C44 -14 40 14 14 32 C4 38 -6 34 -14 22 C-30 4 -38 -2 -34 -14Z', { f: 'crit-soft', s: 'crit', w: o.w || 2 }) +
    P(S, 'M-30 -2 C-14 -6 -4 -18 0 -34', { s: 'crit', w: 1.2, o: 0.7 }) + P(S, 'M-6 -4 C4 6 10 18 12 30', { s: 'crit', w: 1.2, o: 0.7 }) + '</g>';
  // Damar klempi: dikey damarı kesen iki çene, sapı ve parmak halkaları.
  const klemp = (S, x, y, w = 14) =>
    P(S, `M${x - w} ${y - 3}L${x + w} ${y - 3}M${x - w} ${y + 3}L${x + w} ${y + 3}`, { s: 'ink', w: 3.2 }) +
    P(S, `M${x + w} ${y - 3}L${x + w + 24} ${y - 10}M${x + w} ${y + 3}L${x + w + 24} ${y + 10}`, { s: 'ink', w: 2.2 }) +
    S.daire(x + w + 29, y - 11, 5, { renk: 'ink', dolgu: 'paper', w: 2 }) + S.daire(x + w + 29, y + 11, 5, { renk: 'ink', dolgu: 'paper', w: 2 });
  const damla = (x, y, r = 4) => `M${S0(x)} ${S0(y - r * 1.7)} C${S0(x + r)} ${S0(y - r * 0.3)} ${S0(x + r)} ${S0(y + r)} ${S0(x)} ${S0(y + r)} C${S0(x - r)} ${S0(y + r)} ${S0(x - r)} ${S0(y - r * 0.3)} ${S0(x)} ${S0(y - r * 1.7)}Z`;
  const S0 = (v) => Math.round(v * 10) / 10;

  // Anatomi çerçevesi (aw × ah) geniş ekranda solda, dar ekranda üstte ölçeklenir; panel sağda / altta.
  function cerceve(S, aw, ah) {
    const k = S.dar ? (S.w - 16) / aw : 1, dx = 8, dy = S.dar ? 4 : 8;
    return {
      k, x: (v) => dx + v * k, y: (v) => dy + v * k,
      g: (s) => `<g transform="translate(${dx} ${dy}) scale(${S.f(k)})">${s}</g>`,
      px: S.dar ? 14 : aw + 30, py: S.dar ? Math.round(dy + ah * k + 14) : 20, pw: S.dar ? S.w - 28 : S.w - aw - 46
    };
  }
  const et = (S, C, x, y, s, o = {}) => S.t(C.x(x), C.y(y), s, { c: 'k', ...o });
  // Yapıdan etikete ince gösterge çizgisi.
  const isaret = (S, C, ax, ay, lx, ly, s, o = {}) =>
    S.cizgi([[C.x(ax), C.y(ay)], [C.x(lx), C.y(ly)]], { renk: 'muted', w: 1 }) + S.daire(C.x(ax), C.y(ay), 2.6, { dolgu: 'ink', renk: 'paper', w: 1 }) +
    S.t(C.x(lx) + (o.a === 'end' ? -4 : 4), C.y(ly) + 5, s, { c: 'k', ...o });

  // Ölçer: geniş ekranda dikey sütun, dar ekranda yatay çubuk. v 0–1.
  function olcer(S, C, i, n, v, o) {
    v = S.clamp(v, 0, 1); let s = '';
    if (S.dar) {
      const x = C.px, y = C.py + 24 + i * 62, L = C.pw, h = 15;
      s += S.t(x, y - 8, Array.isArray(o.ad) ? o.ad.join(' ') : o.ad, { c: 'b k' });
      s += S.kutu(x, y, L, h, { r: 7, dolgu: 'paper', renk: 'line' });
      if (o.bant) s += S.kutu(x + L * o.bant[0], y, L * (o.bant[1] - o.bant[0]), h, { r: 0, dolgu: 'ok-soft', renk: 'ok', w: 1, kesik: true });
      s += S.kutu(x + 2, y + 3, Math.max(3, (L - 4) * v), h - 6, { r: 4, dolgu: o.renk, renk: o.renk, w: 1 });
      if (o.bantAd) s += S.t(x + L * (o.bant[0] + o.bant[1]) / 2, y + h + 15, o.bantAd, { a: 'middle', c: 'k', renk: 'ok' });
      if (o.uc) s += S.t(x + L, y - 8, o.uc, { a: 'end', c: 'k m' });
    } else {
      const w = C.pw / n, cx = C.px + w * i + w / 2, x = cx - 9, y0 = C.py + 42, L = o.L || 210, h = 18;
      s += S.t(cx, C.py + 10, o.ad, { a: 'middle', c: 'b k' });
      s += S.kutu(x, y0, h, L, { r: 8, dolgu: 'paper', renk: 'line' });
      if (o.bant) s += S.kutu(x, y0 + L * (1 - o.bant[1]), h, L * (o.bant[1] - o.bant[0]), { r: 0, dolgu: 'ok-soft', renk: 'ok', w: 1, kesik: true });
      s += S.kutu(x + 3, y0 + 2 + (L - 4) * (1 - v), h - 6, Math.max(3, (L - 4) * v), { r: 4, dolgu: o.renk, renk: o.renk, w: 1 });
      if (o.bantAd) s += S.t(x + h + 5, y0 + L * (1 - (o.bant[0] + o.bant[1]) / 2) + 5, o.bantAd, { c: 'k', renk: 'ok' });
      if (o.uc) s += S.t(cx, y0 + L + 18, o.uc, { a: 'middle', c: 'k m' });
    }
    return s;
  }

  /* ---------- 1) Rezeksiyon: hacim, SVB, kanama ve fibrinoliz ---------- */
  const fibrinAg = [[-0.8, -0.2, 0.7, 0.4], [-0.6, -0.6, 0.5, 0.7], [-0.7, 0.5, 0.8, -0.3], [-0.2, -0.85, 0.1, 0.85], [0.4, -0.7, -0.3, 0.75],
    [-0.85, 0.15, 0.85, 0.1], [0.65, -0.55, -0.6, 0.45], [-0.4, 0.7, 0.55, 0.6], [-0.5, -0.7, 0.75, -0.4]];
  function pihti(S, cx, cy, r, mod, t) {
    let s = S.daire(cx, cy, r, { dolgu: 'paper', renk: 'accent', w: 2 });
    [[-0.35, -0.3], [0.3, 0.25], [-0.1, 0.45], [0.42, -0.35]].forEach(([a, b]) => {
      s += `<ellipse cx="${S0(cx + a * r)}" cy="${S0(cy + b * r)}" rx="${S0(r * 0.16)}" ry="${S0(r * 0.1)}" style="fill:${S.renk('crit-soft')};stroke:${S.renk('crit')};stroke-width:1.2"/>`;
    });
    fibrinAg.forEach(([x1, y1, x2, y2], j) => {
      const kirik = mod === 'fib' && ((t * 0.18 + j * 0.11) % 1) > 0.42;
      const a = [cx + x1 * r, cy + y1 * r], b = [cx + x2 * r, cy + y2 * r];
      if (!kirik) s += S.cizgi([a, b], { renk: 'warn', w: 2.4 });
      else {
        const m1 = [S.lerp(a[0], b[0], 0.42), S.lerp(a[1], b[1], 0.42)], m2 = [S.lerp(a[0], b[0], 0.58), S.lerp(a[1], b[1], 0.58)];
        s += S.cizgi([a, m1], { renk: 'warn', w: 2, soluk: true }) + S.cizgi([m2, b], { renk: 'warn', w: 2, soluk: true });
      }
      if (j % 3 === 0) {
        const u = (t * 0.25 + j * 0.2) % 1, q = S.boyunca([a, b], u);
        s += S.daire(q[0], q[1], 4.5, { dolgu: mod === 'fib' ? 'crit' : 'muted', renk: 'paper', w: 1 });
        if (mod === 'txa') s += S.cizgi([[q[0] - 6, q[1] - 6], [q[0] + 6, q[1] + 6]], { renk: 'ok', w: 2.2 });
      }
    });
    return s;
  }
  VIZ.kl13c_denge = (el) => SEKIL.sahne(el, {
    baslik: 'Volumen circulante, presión venosa central y sangrado de la superficie de corte en la resección',
    vb: [640, 316], vbDar: [360, 440], hareket: true, sure: 40,
    secenek: { id: 'mod', ad: 'Situación', liste: [{ d: 'pvc', ad: 'Volumen y PVC' }, { d: 'fib', ad: 'Fibrinólisis' }, { d: 'txa', ad: 'Antifibrinolítico' }] },
    param: [{ id: 'v', ad: 'Volumen circulante (0 bajo – 100 alto)', min: 0, max: 100, adim: 5, deger: 50 }],
    ciz(S, t, p) {
      const C = cerceve(S, 400, 300), v = p.v / 100, cv = v, perf = Math.min(1, 0.12 + v * 1.4);
      const tik = Math.max(0, (cv - 0.35) / 0.65);
      let a = boru(S, 'M250 300 L250 46', 'basic', 20) + boru(S, 'M206 300 C206 262 208 228 210 198', 'accent', 14);
      let kc = '<clipPath id="kl13c-dg-k"><rect x="-10" y="-10" width="260" height="190"/></clipPath>' +
        P(S, KC, { f: 'paper', s: 'warn', w: 1.4, o: 0.6, k: '5 4' }) +
        `<g clip-path="url(#kl13c-dg-k)">${P(S, KC, { f: 'warn-soft', s: 'warn', w: 2.2 })}${P(S, KC, { f: 'crit', o: S.f(0.42 * tik) })}${P(S, FALS, { s: 'warn', w: 1, o: 0.6 })}</g>`;
      ['M60 70 C110 50 160 30 198 18', 'M120 110 C150 80 180 40 200 20', 'M240 40 C228 30 214 22 203 18'].forEach((d) => { kc += P(S, d, { s: 'basic', w: 4 + 3 * tik, o: 0.75 }); });
      ['M160 128 C140 110 100 96 64 92', 'M160 128 C190 104 222 84 246 70'].forEach((d) => { kc += P(S, d, { s: 'accent', w: 2 + 4 * perf, o: 0.85 }); });
      kc += P(S, 'M250 12 L246 20 L252 28 L246 36 L252 44 L246 52 L252 60 L246 68 L252 76 L248 86', { s: 'crit', w: 2.6 });
      a += `<g transform="translate(50 70)">${kc}</g>` + kalp(S, 262, 26, 0.8);
      a += S.akis([[206, 300], [207, 250], [210, 198], [190, 184], [150, 168], [116, 162]], t, { renk: 'accent', n: 1 + Math.round(5 * perf), hiz: 0.06 + 0.12 * perf, r: 3.6 });
      a += S.akis([[250, 300], [250, 184]], t, { renk: 'basic', n: 3, hiz: 0.15, r: 3.6 });
      a += S.akis([[110, 140], [170, 112], [228, 92], [250, 88], [250, 48]], t, { renk: 'basic', n: 4, hiz: 0.12 - 0.07 * tik, r: 3.6 });
      if (tik > 0.45) [[[247, 92], [214, 104]], [[247, 96], [190, 140]]].forEach((q) => { a += S.ok(q, { renk: 'crit', w: 2.4 }); });
      const nd = Math.round(1 + 6 * tik) + (p.mod === 'fib' ? 5 : 0) - (p.mod === 'txa' ? 1 : 0);
      for (let i = 0; i < Math.max(0, nd); i++) {
        const u = (t * 0.45 + i * 0.37) % 1;
        a += P(S, damla(304 + (i % 3) * 6, 92 + ((i * 19) % 56) + u * 70, 3.6), { f: 'crit', o: S.f(1 - u * 0.8) });
      }
      let s = C.g(a);
      s += et(S, C, 296, 24, 'Corazón derecho') + et(S, C, 262, 262, 'Vena cava') + et(S, C, 198, 290, 'Vena porta', { a: 'end' }) +
        et(S, C, 100, 150, 'Hígado', { c: 'b k' }) + et(S, C, 316, 102, ['Superficie', 'de corte'], { renk: 'crit' });
      if (tik > 0.45) s += et(S, C, 120, 66, 'Contrapresión venosa → congestión', { renk: 'crit' });
      if (p.mod === 'pvc') {
        s += olcer(S, C, 0, 2, cv, { ad: 'PVC', renk: 'basic', bant: [0, 0.4], bantAd: 'mantener baja' }) +
          olcer(S, C, 1, 2, perf, { ad: ['Perfusión', 'hepática'], renk: 'accent', bant: [0.6, 1], bantAd: 'adecuada' });
      } else {
        const cx = S.dar ? S.w / 2 : C.px + C.pw / 2, cy = S.dar ? C.py + 84 : 150, r = S.dar ? 54 : 78;
        if (!S.dar) s += S.cizgi([[C.x(306), C.y(120)], [cx - r, cy]], { renk: 'accent', w: 1.2, kesik: true });
        s += S.t(cx, cy - r - 10, 'Coágulo en la superficie de corte', { a: 'middle', c: 'b k' }) + pihti(S, cx, cy, r, p.mod, t);
        s += S.t(cx, cy + r + 20, p.mod === 'fib' ? 'La plasmina disuelve la malla de fibrina' : 'El ATX bloquea la formación de plasmina', { a: 'middle', c: 'k', renk: p.mod === 'fib' ? 'crit' : 'ok' });
      }
      return s;
    },
    metin(p) {
      const v = p.v / 100;
      if (p.mod === 'fib') return '<b>Fibrinólisis.</b> El sangrado persiste a medida que se disuelve la malla de fibrina del coágulo de la superficie de corte. La monitorización viscoelástica de la coagulación puede mostrar la fibrinólisis. [[K7 s. 1389–1390]]';
      if (p.mod === 'txa') return '<b>Antifibrinolítico.</b> El ácido ε-aminocaproico y el ácido tranexámico impiden la formación de plasmina. [[K7 s. 1401]] Pueden reducir la pérdida de sangre quirúrgica, sobre todo cuando la prueba viscoelástica muestra fibrinólisis. [[K7 s. 1389–1390]]';
      if (v < 0.35) return '<b>Volumen insuficiente.</b> La PVC es baja y la superficie de corte está seca, pero el volumen circulante puede no bastar para perfundir el hígado. [[K7 s. 1389]] Un único valor de PVC no indica el volumen; guíe la fluidoterapia por objetivos mediante el análisis de la onda arterial, el PVI, el Doppler esofágico o la ETE. [[K7 s. 1389]]';
      if (v > 0.65) return '<b>PVC alta.</b> La contrapresión venosa llena el hígado de sangre y aumenta el sangrado de la superficie de corte. [[K7 s. 1389]] En el paciente con varices esofágicas, coloque con cuidado la sonda de Doppler o de ETE. [[K7 s. 1389]]';
      return '<b>Equilibrio.</b> Mantener baja la PVC conservando el volumen que perfunde el hígado reduce la congestión y el sangrado quirúrgico. [[K7 s. 1389]] Evite la anestesia hipotensiva porque puede alterar la función hepática. [[K7 s. 1389]]';
    }
  });

  /* ---------- 2) MELD ve üç aylık mortalite (Şekil 34–1 konusu) ---------- */
  VIZ.kl13c_meld = (el) => SEKIL.grafik(el, {
    baslik: 'Puntuación MELD y mortalidad a tres meses sin trasplante',
    vb: [620, 330], vbDar: [370, 360],
    x: { min: 6, max: 40, ad: 'Puntuación MELD', adimlar: [10, 20, 30, 40] },
    y: { min: 0, max: 100, ad: 'Mortalidad a tres meses (%)', adimlar: [0, 20, 40, 60, 80, 100] },
    secenek: { id: 'skor', ad: 'Valor del libro', liste: [{ d: '20', ad: 'MELD 20' }, { d: '40', ad: 'MELD 40' }] },
    egriler: [{ f: (x) => 100 / (1 + Math.exp(-(0.11407 * x - 3.6677))), renk: 'muted', kesik: true, w: 2.4, ad: 'curva esquemática', adYer: 0.45 }],
    ek: (S, p, X, Y) => {
      const m = +p.skor, r = m === 20 ? 20 : 71;
      return S.cizgi([[X(m), Y(0)], [X(m), Y(r)], [X(6), Y(r)]], { renk: 'clin', kesik: true, w: 2 }) +
        S.t(X(20) + 10, Y(20) + 22, 'MELD 20 → 20%', { c: 'b k', renk: m === 20 ? 'clin' : 'muted' }) +
        S.t(X(40) - 14, Y(71) + 40, 'MELD 40 → 71%', { a: 'end', c: 'b k', renk: m === 40 ? 'clin' : 'muted' });
    },
    noktalar: (p) => [{ x: 20, y: 20, renk: p.skor === '20' ? 'clin' : 'muted' }, { x: 40, y: 71, renk: p.skor === '40' ? 'clin' : 'muted' }],
    okuma: (p) => KL13C_OKUMA.meld[p.skor === '20' ? 0 : 1]
  });

  /* ---------- 3) Aday seçimi: hastalığın yeri ve K7 grubu ---------- */
  const ADAY = {
    biliyer: { ad: 'Atresia biliar', grup: 0, alt: 'Causa más frecuente en niños', metin: 'La figura señala las vías biliares extrahepáticas. La atresia biliar es la indicación de trasplante más frecuente en el niño; le siguen los defectos congénitos del metabolismo (déficit de α₁-antitripsina, enfermedad de Wilson, tirosinemia, Crigler–Najjar tipo I) y la cirrosis posnecrótica. [[K7 s. 1397]]' },
    siroz: { ad: 'Cirrosis', grup: 0, alt: 'Causa más frecuente en adultos', metin: 'La cirrosis posnecrótica (no alcohólica) es la indicación de trasplante más frecuente en el adulto. [[K7 s. 1397]] La tabla de K7 incluye entre las indicaciones la cirrosis criptogénica y alcohólica y la hepatitis viral con cirrosis. [[K7 s. 1391]]' },
    kolanjit: { ad: 'Colangitis esclerosante', grup: 0, alt: 'Frecuente en adultos', metin: 'La cirrosis biliar primaria y la colangitis esclerosante son indicaciones frecuentes de trasplante en el adulto. [[K7 s. 1397]] La figura destaca conjuntamente las vías biliares intrahepáticas y extrahepáticas. [[K7 s. 1391]]' },
    hcc: { ad: 'Tumor hepatocelular', grup: 0, alt: 'Menos frecuente en adultos', metin: null },
    ven: { ad: 'Trombosis de la vena hepática', grup: 0, alt: 'Indicación de la tabla', metin: 'La trombosis de la vena hepática es una de las indicaciones de trasplante de la tabla de K7. [[K7 s. 1391]] En la figura, el trombo bloquea el flujo de las venas hepáticas a la vena cava.' },
    kolanjio: { ad: 'Colangiocarcinoma', grup: 2, alt: 'Tumor de la vía biliar', metin: 'El colangiocarcinoma figura entre las contraindicaciones absolutas de la tabla de K7. [[K7 s. 1391]]' },
    metastaz: { ad: 'Tumor extrahepático', grup: 2, alt: 'Extrahepático / metastásico', metin: 'Los tumores malignos extrahepáticos y los metastásicos son contraindicaciones absolutas. El tumor maligno hepatocelular primario, en cambio, puede ser una indicación. [[K7 s. 1391]]' }
  };
  const SIROZ = [];
  [[30, 32, 262], [50, 18, 284], [70, 18, 262], [90, 24, 232], [110, 36, 184], [130, 70, 132]].forEach(([y, x1, x2], r) => {
    for (let x = x1 + (r % 2) * 10; x <= x2; x += 22) SIROZ.push([x, y]);
  });
  const SAFRA_ICI = ['M150 118 C130 104 110 98 80 92', 'M110 98 C102 84 96 74 92 62', 'M150 118 C176 102 210 88 252 68', 'M200 92 C206 78 212 66 220 56'];
  const SAFRA_DIS = 'M150 118 C150 132 148 146 146 152 C142 190 140 220 138 244';
  const KISTIK = 'M110 134 C122 146 134 150 146 152';
  const HVEN = ['M70 60 C110 40 170 22 216 14', 'M130 96 C160 66 196 34 220 16', 'M262 44 C246 30 232 20 224 14'];
  VIZ.kl13c_adaylik = (el) => SEKIL.sahne(el, {
    baslik: 'Indicación y contraindicación del trasplante: localización de la enfermedad',
    vb: [640, 316], vbDar: [360, 400],
    secenek: { id: 'h', ad: 'Enfermedad', liste: Object.keys(ADAY).map((d) => ({ d, ad: ADAY[d].ad })) },
    ciz(S, t, p) {
      const C = cerceve(S, 400, 300), h = p.h, A = ADAY[h];
      let g = boru(S, 'M222 -30 L222 14', 'basic', 16) + boru(S, 'M222 100 L222 244', 'basic', 16) +
        boru(S, 'M168 246 C168 200 166 160 164 132', 'accent', 12) + boru(S, 'M190 246 C190 200 184 160 176 134', 'crit', 6) +
        boru(S, 'M92 254 C120 236 162 238 204 258', 'clin', 16);
      g += P(S, KC, { f: 'warn-soft', s: 'warn', w: 2.2 }) + P(S, FALS, { s: 'warn', w: 1, o: 0.6 });
      if (h === 'siroz') SIROZ.forEach(([x, y], i) => { g += S.daire(x, y, 7 + (i % 3), { dolgu: 'warn', renk: 'warn', w: 1, soluk: true }); });
      if (h === 'ven') { g += P(S, KC, { f: 'crit', o: 0.18 }); HVEN.forEach((d) => { g += P(S, d, { s: 'basic', w: 5 }); }); [[150, 37], [190, 44], [244, 30]].forEach(([x, y]) => { g += `<ellipse cx="${x}" cy="${y}" rx="9" ry="5" style="fill:${S.renk('crit')};stroke:${S.renk('paper')};stroke-width:1"/>`; }); }
      if (h === 'hcc') g += P(S, 'M58 50 C70 34 98 34 108 48 C120 62 112 86 92 90 C74 94 54 84 54 68 C54 60 55 55 58 50Z', { f: 'crit-soft', s: 'crit', w: 2 }) + S.daire(76, 60, 6, { dolgu: 'crit', renk: 'crit', soluk: true }) + S.daire(94, 72, 5, { dolgu: 'crit', renk: 'crit', soluk: true });
      const kanalW = h === 'kolanjio' ? 4.5 : 2.6;
      SAFRA_ICI.forEach((d) => { g += P(S, d, { s: 'ok', w: kanalW, k: h === 'kolanjit' ? '7 4' : '' }); });
      g += P(S, 'M86 126 C74 148 80 176 100 176 C118 176 124 156 114 130 Z', { f: 'ok-soft', s: 'ok', w: 2, o: h === 'biliyer' ? 0.4 : 1 });
      if (h === 'biliyer') {
        g += P(S, SAFRA_DIS, { s: 'crit', w: 2.4, k: '3 5' }) + P(S, KISTIK, { s: 'crit', w: 2, k: '3 5' });
        [[148, 160], [142, 206]].forEach(([x, y]) => { g += P(S, `M${x - 6} ${y - 6}L${x + 6} ${y + 6}M${x + 6} ${y - 6}L${x - 6} ${y + 6}`, { s: 'crit', w: 2.6 }); });
      } else {
        g += P(S, SAFRA_DIS, { s: 'ok', w: 4.5, k: h === 'kolanjit' ? '9 4' : '' }) + P(S, KISTIK, { s: 'ok', w: 3 });
        if (h === 'kolanjit') [[150, 118], [110, 98], [200, 92], [145, 170], [141, 214]].forEach(([x, y]) => { g += S.daire(x, y, 4.5, { dolgu: 'ok-soft', renk: 'ok', w: 1.6 }); });
      }
      if (h === 'kolanjio') g += P(S, 'M138 108 C146 98 162 100 166 112 C170 124 160 134 148 132 C138 130 132 118 138 108Z', { f: 'crit-soft', s: 'crit', w: 2 });
      if (h === 'metastaz') [[300, 176, 15], [262, 236, 10], [318, 128, 9]].forEach(([x, y, r]) => { g += P(S, `M${x - r} ${y} C${x - r} ${y - r * 1.2} ${x + r * 1.1} ${y - r} ${x + r} ${y + 1} C${x + r * 0.9} ${y + r * 1.1} ${x - r * 0.8} ${y + r} ${x - r} ${y}Z`, { f: 'crit-soft', s: 'crit', w: 2 }); });
      let s = C.g(`<g transform="translate(50 40)">${g}</g>`);
      const L = {
        biliyer: [192, 220, 6, 254, ['Fuera del hígado:', 'vías biliares']], siroz: [140, 100, 30, 18, 'Hígado nodular'],
        kolanjit: [192, 220, 6, 254, ['Dentro y fuera:', 'vías biliares']], hcc: [130, 100, 30, 18, 'Tumor primario intrahepático'],
        ven: [240, 77, 300, 20, 'Trombo de vena hepática'], kolanjio: [200, 156, 6, 254, ['Tumor de', 'vía biliar']], metastaz: [350, 216, 300, 288, 'Tumor extrahepático']
      }[h];
      s += isaret(S, C, L[0], L[1], L[2], L[3], L[4], { c: 'b k', renk: A.grup ? 'crit' : 'ok' });
      s += et(S, C, 120, 226, 'Vesícula biliar', { a: 'end' }) + et(S, C, 282, 14, 'Vena cava');
      // Panel: K7 grubunu gösteren üç lamba
      const grup = [['Indicación', 'ok'], ['CI relativa', 'warn'], ['CI absoluta', 'crit']];
      if (S.dar) {
        s += S.t(C.px, C.py + 16, A.ad + ' · ' + A.alt, { c: 'b k' });
        grup.forEach(([ad, r], i) => { const x = C.px + C.pw * (i + 0.5) / 3; s += S.daire(x, C.py + 50, 16, { dolgu: i === A.grup ? r : 'paper', renk: r, w: 2.4 }) + S.t(x, C.py + 86, ad, { a: 'middle', c: i === A.grup ? 'b k' : 'k m' }); });
      } else {
        s += S.t(C.px, C.py + 10, A.ad, { c: 'b' }) + S.t(C.px, C.py + 30, A.alt, { c: 'k m' });
        s += P(S, `M${C.px} ${C.py + 54}h56v170h-56Z`, { f: 'paper', s: 'line', w: 1.6 });
        grup.forEach(([ad, r], i) => { const y = C.py + 84 + i * 56; s += S.daire(C.px + 28, y, 19, { dolgu: i === A.grup ? r : 'paper', renk: r, w: 2.6 }) + S.t(C.px + 66, y + 5, i ? [ad.split(' ')[0], 'contraindicación'] : ad, { c: i === A.grup ? 'b k' : 'k m' }); });
        s += S.t(C.px, C.py + 252, 'Grupo según la tabla de K7', { c: 'k m' });
      }
      return s;
    },
    metin: (p) => ADAY[p.h].metin || KL13C_OKUMA.adaylik[1]
  });

  /* ---------- 4) Antekübital erişim, baş düzeyi ve greft bağlantıları (resimler) ---------- */
  function resim(el, id, baslik, dosya, boy, noktalar) {
    return SEKIL.cizim(el, { baslik, giris: KL13C_OKUMA[id][0],
      gorunumler: [{ ad: baslik, resim: dosya, en: 1024, boy,
        noktalar: noktalar.map(([x, y, ad], i) => ({ x, y, ad, metin: KL13C_OKUMA[id][i + 1] })) }]
    });
  }
  VIZ.kl13c_erisim = (el) => resim(el, 'erisim', 'Acceso venoso antecubital', '../img/klinik/13c-antekubital.webp', 342, [
    [404, 200, 'Pliegue del codo'], [351, 193, 'Conexión del catéter grueso'], [512, 237, 'Línea de infusión']
  ]);
  VIZ.kl13c_bas = (el) => resim(el, 'bas', 'Cabeza y referencia de presión', '../img/klinik/13c-bas-duzeyi.webp', 577, [
    [252, 412, 'Cabecera elevada'], [322, 244, 'Conducto auditivo externo'], [137, 243, 'Nivel cero del transductor']
  ]);
  VIZ.kl13c_hilus = (el) => resim(el, 'hilus', 'Conexiones del injerto', '../img/klinik/13c-hilus.webp', 683, [
    [551, 77, 'Cava suprahepática'], [555, 581, 'Cava infrahepática'], [523, 389, 'Vena porta'],
    [564, 448, 'Arteria hepática'], [478, 416, 'Colédoco']
  ]);

  /* ---------- 5) Dolaşım modeli: kalp, kava, portal ven, karaciğer yatağı, baypas ---------- */
  function dolasim(S, t, d) {
    let a = '';
    if (d.baypas) {
      a += boru(S, 'M200 282 L48 282 L48 44 C48 32 60 28 178 28', 'clin', 10);
      const r = t * 5;
      a += S.daire(48, 160, 17, { dolgu: 'clin-soft', renk: 'clin', w: 2.2 }) +
        S.cizgi([[48 - 11 * Math.cos(r), 160 - 11 * Math.sin(r)], [48 + 11 * Math.cos(r), 160 + 11 * Math.sin(r)]], { renk: 'clin', w: 2.4 });
    }
    if (d.torba) {
      a += P(S, 'M84 6 h32 a6 6 0 0 1 6 6 v38 a10 10 0 0 1 -10 10 h-24 a10 10 0 0 1 -10 -10 v-38 a6 6 0 0 1 6 -6Z', { f: 'crit-soft', s: 'crit', w: 1.8 }) +
        P(S, 'M100 60 L100 68 C100 86 140 60 180 34', { s: 'muted', w: 2.4 });
    }
    a += boru(S, 'M200 300 L200 52', 'basic', 18) + boru(S, 'M232 300 C232 262 228 210 220 172', 'accent', 12) +
      boru(S, 'M232 282 C240 278 246 272 250 268', 'accent', 6) +
      boru(S, 'M250 268 C262 244 282 292 300 268 C318 244 338 292 356 268 C368 252 384 262 388 282', 'clin', 13);
    let kc = '';
    if (d.kc === 'yok') kc = P(S, KC, { f: 'paper', s: 'muted', w: 1.8, k: '6 5' });
    else {
      kc = P(S, KC, { f: 'warn-soft', s: d.kc === 'greft' ? 'ok' : 'warn', w: 2.4 }) + P(S, FALS, { s: 'warn', w: 1, o: 0.6 });
      ['M60 70 C110 50 160 30 198 18', 'M120 110 C150 80 180 40 200 20', 'M262 44 C246 30 226 20 203 18'].forEach((q) => { kc += P(S, q, { s: 'basic', w: 4, o: 0.7 }); });
      ['M225 105 C200 100 150 104 90 112', 'M225 105 C240 92 252 80 262 66'].forEach((q) => { kc += P(S, q, { s: 'accent', w: 4, o: 0.8 }); });
    }
    a += `<g transform="translate(40 88) scale(.8)">${kc}</g>`;
    if (d.varis) {
      a += P(S, 'M258 222 C268 208 278 232 290 218 C302 204 312 228 324 214', { s: 'basic', w: 5 });
      for (let i = 0; i < 4; i++) { const u = (t * 0.5 + i * 0.25) % 1; a += P(S, damla(290 + (i % 2) * 8, 228 + u * 26, 3.4), { f: 'crit', o: S.f(1 - u * 0.7) }); }
    }
    if (d.kavaKlemp) a += klemp(S, 200, 80) + klemp(S, 200, 198);
    if (d.kismi) a += P(S, 'M188 92 C200 84 214 90 214 100', { s: 'ink', w: 3 }) + P(S, 'M214 100 L238 92', { s: 'ink', w: 2.2 });
    if (d.portKlemp) a += klemp(S, 232, 246, 12);
    a += kalp(S, 212, 30, 0.85 * (d.kalp || 1), { w: d.kalp > 1 ? 3 : 2 });
    // akışlar
    if (!d.kavaKlemp) a += S.akis([[200, 300], [200, 50]], t, { renk: 'basic', n: 7, hiz: 0.12, r: 3.6 });
    else if (d.baypas) a += S.akis([[200, 296], [200, 282], [48, 282], [48, 40], [176, 28]], t, { renk: 'basic', n: 9, hiz: 0.07, r: 3.6 }) + S.akis([[200, 76], [200, 48]], t, { renk: 'basic', n: 1, hiz: 0.1, r: 3 });
    else a += S.akis([[200, 300], [200, 212]], t, { renk: 'basic', n: 6, hiz: 0.03, r: 3.6 }) + S.akis([[200, 76], [200, 48]], t, { renk: 'basic', n: 1, hiz: 0.08, r: 3 });
    if (!d.portKlemp && d.kc !== 'yok') a += S.akis([[232, 300], [231, 250], [222, 176], [200, 170], [150, 178]], t, { renk: 'accent', n: 4, hiz: 0.1, r: 3.4 });
    else if (d.portKlemp) a += S.akis([[232, 300], [232, 256]], t, { renk: 'accent', n: 3, hiz: 0.03, r: 3.4 });
    if (d.yikama) {
      const yol = [[110, 120], [160, 106], [198, 102], [200, 52]];
      a += S.akis(yol, t, { renk: 'basic', n: 4, hiz: 0.16, r: 4.6 }) + S.akis(yol, t + 1.4, { renk: 'crit', n: 3, hiz: 0.16, r: 4.6 });
    }
    return a;
  }
  function dolasimEt(S, C, d) {
    let s = et(S, C, 178, 12, 'Corazón derecho', { a: 'end' }) + et(S, C, 187, 296, 'Vena cava', { a: 'end' }) + et(S, C, 240, 300, 'Vena porta') + et(S, C, 394, 242, 'Intestino', { a: 'end' });
    s += et(S, C, 96, 150, d.kc === 'yok' ? 'Sin hígado' : d.kc === 'greft' ? 'Injerto' : 'Hígado', { c: 'b k', renk: d.kc === 'yok' ? 'muted' : 'ink' });
    if (d.baypas) s += et(S, C, 60, 248, ['Derivación', 'venovenosa']);
    if (d.torba) s += et(S, C, 76, 34, 'Hemoderivado', { a: 'end' });
    if (d.kavaKlemp) s += et(S, C, 178, 86, 'Pinza de cava', { a: 'end' });
    if (d.portKlemp) s += et(S, C, 250, 222, 'Pinza portal');
    if (d.varis) s += et(S, C, 300, 200, 'Variz', { renk: 'crit' });
    return s;
  }

  /* ---------- 6) Naklin evreleri ve venöz dönüş ---------- */
  const evreler = () => [
    { ad: 'Disección', d: { kc: 'yerli', varis: true }, akim: 0.7, rozet: 'Sangrado y compresión vascular', metin: KL13C_OKUMA.evre[0] },
    { ad: 'Anhepática', d: { kc: 'yok', kavaKlemp: true, portKlemp: true }, akim: 0.22, rozet: 'Pocas varices → flujo bajo',
      metin: KL13C_OKUMA.evre[1] + ' Para evitar la coagulación con flujo bajo, muchos centros administran 3000 unidades de heparina 3 min antes de pinzar la cava si la coagulación es normal. [[K7 s. 1394]] [[K7 s. 1400]]' },
    { ad: 'Derivación', d: { kc: 'yok', kavaKlemp: true, portKlemp: true, baypas: true }, akim: 0.62, rozet: 'El retorno continúa por la derivación',
      metin: 'Algunos centros usan una derivación venovenosa para evitar la congestión visceral, aumentar el retorno venoso y, probablemente, preservar la función renal. [[K7 s. 1394]] En la técnica de piggyback, en cambio, la cava solo se cierra parcialmente. [[K7 s. 1398]]' },
    { ad: 'Neohepática', d: { kc: 'greft', yikama: true }, akim: 0.92, rozet: 'Primero se abre la cava y después la vena porta', metin: KL13C_OKUMA.evre[2] }
  ];
  VIZ.kl13c_evre = (el) => SEKIL.adim(el, {
    baslik: 'Retorno venoso al corazón en las fases del trasplante', vb: [640, 316], vbDar: [360, 360], oto: false, hareket: true,
    adimlar: evreler().map((e) => ({
      ad: e.ad, metin: e.metin,
      ciz(S, t) {
        const C = cerceve(S, 400, 300);
        let s = C.g(dolasim(S, t, e.d)) + dolasimEt(S, C, e.d);
        s += olcer(S, C, 0, 1, e.akim, { ad: 'Retorno venoso al corazón', renk: 'basic', L: 200, uc: e.rozet });
        return s;
      }
    }))
  });

  /* ---------- 7) Anhepatik evrede biriken yükler ---------- */
  function metYuk(t) {
    const u = Math.min(1, t / 6), ted = t > 6.4 ? Math.min(1, (t - 6.4) / 1.6) : 0;
    return { u, ted };
  }
  VIZ.kl13c_metabolizma = (el) => SEKIL.sahne(el, {
    baslik: 'Carga de citrato, ácido y potasio con el hígado fuera de circuito', vb: [640, 316], vbDar: [360, 412], hareket: true, sure: 10,
    secenek: { id: 'y', ad: 'Carga', liste: [{ d: 'sitrat', ad: 'Citrato y calcio' }, { d: 'asit', ad: 'Ácido' }, { d: 'k', ad: 'Potasio (reperfusión)' }] },
    ciz(S, t, p) {
      const C = cerceve(S, 400, 300), { u, ted } = metYuk(t);
      const d = p.y === 'k' ? { kc: 'greft', yikama: t > 0.8 && t < 6 } : { kc: 'yok', kavaKlemp: true, portKlemp: true, torba: p.y === 'sitrat' };
      if (p.y === 'sitrat') d.kalp = 1 + 0.05 * Math.sin(t * 7) * (1 - 0.6 * u + 0.5 * ted);
      let a = dolasim(S, t, d);
      let s = '';
      if (p.y === 'sitrat') {
        const dong = [[244, 26], [300, 10], [372, 30], [380, 70], [330, 80], [270, 62], [244, 40]];
        a += P(S, 'M244 26 C300 0 372 14 380 50 C386 78 330 84 270 62 C256 56 248 48 244 40', { s: 'crit', w: 2, o: 0.5, k: '4 4' });
        a += S.akis([[100, 66], [140, 54], [180, 34]], t, { renk: 'warn', n: 3, hiz: 0.3, r: 4 });
        a += S.akis(dong, t, { renk: 'warn', n: 2 + Math.round(6 * u), hiz: 0.1, r: 4.4 });
        a += S.akis(dong, t + 3.1, { renk: 'basic', n: Math.max(1, Math.round(8 * (1 - 0.65 * u + 0.5 * ted))), hiz: 0.1, r: 3.2 });
        const ca = S.clamp(1 - 0.6 * u + 0.5 * ted, 0, 1);
        s += C.g(a) + dolasimEt(S, C, d) + S.daire(C.x(300), C.y(104), 4.5, { dolgu: 'warn', renk: 'paper', w: 1 }) + et(S, C, 310, 109, 'Citrato') + S.daire(C.x(300), C.y(126), 4, { dolgu: 'basic', renk: 'paper', w: 1 }) + et(S, C, 310, 131, 'Ca²⁺');
        s += olcer(S, C, 0, 2, ca * 0.9, { ad: ['Ca²⁺', 'ionizado'], renk: 'basic', uc: ted ? 'CaCl₂ 1 g' : '' }) +
          olcer(S, C, 1, 2, ca * 0.85, { ad: ['Contractilidad', 'miocárdica'], renk: 'crit' });
      } else if (p.y === 'asit') {
        const n = 4 + Math.round(16 * u * (1 - 0.5 * ted));
        for (let i = 0; i < n; i++) {
          const yer = i % 2 ? [262 + ((i * 37) % 120), 250 + ((i * 23) % 40)] : [190 + ((i * 7) % 20), 220 + ((i * 29) % 76)];
          a += S.daire(yer[0] + Math.sin(t * 2 + i) * 2, yer[1], 3.4, { dolgu: 'crit', renk: 'paper', w: 1 });
        }
        s += C.g(a) + dolasimEt(S, C, d) + et(S, C, 186, 262, 'Se acumula H⁺', { a: 'end', renk: 'crit' });
        s += olcer(S, C, 0, 2, 0.75 - 0.5 * u + 0.25 * ted, { ad: 'pH', renk: 'ok', uc: ted ? 'NaHCO₃' : '' }) +
          olcer(S, C, 1, 2, 0.25 + 0.55 * ted, { ad: ['Na⁺ y', 'osmolalidad'], renk: 'warn', uc: ted ? 'en exceso ↑' : '' });
      } else {
        const k = t < 1 ? 0.25 : t < 3 ? 0.25 + 0.55 * (t - 1) / 2 : 0.8 - 0.5 * Math.min(1, (t - 3) / 6);
        s += C.g(a) + dolasimEt(S, C, d) + et(S, C, 64, 70, ['Líquido de preservación', 'y tejido distal'], { renk: 'crit' });
        s += olcer(S, C, 0, 2, k, { ad: ['K⁺', 'sérico'], renk: 'crit', uc: '+1–2 mEq/L' }) +
          olcer(S, C, 1, 2, 0.75 - 0.35 * Math.min(1, Math.max(0, t - 1) / 2), { ad: 'pH', renk: 'ok' });
      }
      return s;
    },
    metin: (p) => p.y === 'sitrat' ? KL13C_OKUMA.metabolizma[0] + ' La dosis intermitente de cloruro de calcio es de 1 g. [[K7 s. 1400]]'
      : p.y === 'asit' ? KL13C_OKUMA.metabolizma[1] + ' El exceso de bicarbonato causa hipernatremia e hiperosmolalidad. [[K7 s. 1401]]'
        : 'En la reperfusión puede producirse un aumento transitorio de hasta 1–2 mEq/L en el potasio sérico. [[K7 s. 1401]] ' + KL13C_OKUMA.metabolizma[2]
  });

  /* ---------- 8) Reperfüzyon: sendrom, iskemi-reperfüzyon hasarı, hiperfibrinoliz ---------- */
  function ekg(tau, brady) {
    const per = brady ? 1.35 : 0.75, ph = (((tau % per) + per) % per) / per;
    if (ph < 0.1) return 0.12 * Math.sin(Math.PI * ph / 0.1);
    if (ph > 0.26 && ph < 0.28) return -0.12;
    if (ph >= 0.28 && ph < 0.31) return 1 * (1 - Math.abs(ph - 0.295) / 0.015);
    if (ph >= 0.31 && ph < 0.34) return -0.25;
    if (ph > 0.48 && ph < 0.66) return 0.28 * Math.sin(Math.PI * (ph - 0.48) / 0.18);
    return 0;
  }
  function abp(tau, dus) {
    const per = dus ? 1.35 : 0.75, ph = (((tau % per) + per) % per) / per, m = dus ? 0.28 : 0.52, a = dus ? 0.22 : 0.36;
    const sek = ph < 0.12 ? ph / 0.12 : Math.exp(-(ph - 0.12) * 2.6) + (ph > 0.3 && ph < 0.36 ? 0.06 : 0);
    return m + a * sek;
  }
  function iz(S, x, y, w, h, f, ad, renk) {
    const N = 120, pts = [];
    for (let i = 0; i <= N; i++) pts.push([x + w * i / N, y + h - h * f(i / N)]);
    return S.kutu(x, y - 6, w, h + 12, { r: 6, dolgu: 'paper', renk: 'line' }) + S.cizgi(pts, { renk, w: 2 }) + S.t(x + 6, y + 10, ad, { c: 'b k' });
  }
  VIZ.kl13c_donus = (el) => SEKIL.sahne(el, {
    baslik: 'Al abrir la pinza de la vena porta: tres mecanismos distintos', vb: [640, 316], vbDar: [360, 450], hareket: true, sure: 9,
    secenek: { id: 'm', ad: 'Mecanismo', liste: [{ d: 'sendrom', ad: 'Síndrome de reperfusión' }, { d: 'hasar', ad: 'Lesión por isquemia-reperfusión' }, { d: 'fib', ad: 'Hiperfibrinólisis' }] },
    ciz(S, t, p) {
      const C = cerceve(S, 400, 300);
      let s = '';
      const izW = S.dar ? C.pw : C.pw, izH = S.dar ? 52 : 74;
      if (p.m === 'sendrom') {
        const varis = t > 3;
        const d = { kc: 'greft', yikama: t > 0.5 && t < 5, kalp: varis ? 1.18 : 1 };
        s += C.g(dolasim(S, t, d)) + dolasimEt(S, C, d);
        s += et(S, C, 56, 72, ['Líquido frío,', 'acidótico y rico en K⁺'], { renk: 'basic' });
        if (varis) s += et(S, C, 252, 58, 'Corazón derecho sobrecargado', { renk: 'crit' });
        const win = 4, y1 = C.py + (S.dar ? 10 : 14), y2 = y1 + izH + (S.dar ? 22 : 34);
        s += iz(S, C.px, y1, izW, izH, (u) => { const tau = t - win + win * u; return 0.3 + 0.55 * ekg(tau, tau > 3); }, 'ECG', 'ok');
        s += iz(S, C.px, y2, izW, izH, (u) => { const tau = t - win + win * u; return abp(tau, tau > 3); }, 'Presión arterial', 'crit');
        s += S.t(C.px + izW, y2 + izH + 24, 'Trazado esquemático', { a: 'end', c: 'k m' });
      } else if (p.m === 'hasar') {
        let g = '';
        const hucre = (x0, ust) => {
          const y1 = ust ? 40 : 182, y2 = ust ? 118 : 260;
          return P(S, `M${x0} ${y1 + 6} Q${x0} ${y1} ${x0 + 8} ${y1} L${x0 + 48} ${y1} Q${x0 + 56} ${y1} ${x0 + 56} ${y1 + 8} L${x0 + 56} ${y2 - 6} Q${x0 + 56} ${y2} ${x0 + 48} ${y2} L${x0 + 8} ${y2} Q${x0} ${y2} ${x0} ${y2 - 8}Z`, { f: 'warn-soft', s: 'warn', w: 1.6 }) +
            S.daire(x0 + 28, (y1 + y2) / 2, 9, { dolgu: 'warn', renk: 'warn', soluk: true });
        };
        for (let i = 0; i < 7; i++) { const x0 = 4 + i * 56; g += hucre(x0, true) + hucre(x0, false); }
        g += `<rect x="4" y="122" width="392" height="56" style="fill:${S.renk('basic-soft')};opacity:.6"/>`;
        for (let i = 0; i < 7; i++) {
          const x = 30 + i * 56, sis = x > 200 ? 9 : 3;
          g += `<ellipse cx="${x}" cy="${123 + sis / 2}" rx="24" ry="${sis}" style="fill:${S.renk('clin-soft')};stroke:${S.renk('clin')};stroke-width:1.4"/><ellipse cx="${x}" cy="${177 - sis / 2}" rx="24" ry="${sis}" style="fill:${S.renk('clin-soft')};stroke:${S.renk('clin')};stroke-width:1.4"/>`;
        }
        g += P(S, 'M200 30 L200 270', { s: 'muted', w: 1.4, k: '6 5' });
        for (let i = 0; i < 5; i++) { const x = (i * 44 + t * 50) % 196; g += `<ellipse cx="${S0(x)}" cy="${150 + (i % 2 ? 7 : -7)}" rx="8" ry="4.5" style="fill:${S.renk('crit-soft')};stroke:${S.renk('crit')};stroke-width:1.3"/>`; }
        [[226, 146], [240, 154], [252, 145], [300, 152], [312, 146], [324, 155]].forEach(([x, y]) => { g += `<ellipse cx="${x}" cy="${y}" rx="8" ry="4.5" style="fill:${S.renk('crit-soft')};stroke:${S.renk('crit')};stroke-width:1.3"/>`; });
        g += S.akis([[206, 150], [396, 150]], t, { renk: 'basic', n: 2, hiz: 0.04, r: 3 });
        s += C.g(g) + et(S, C, 100, 24, 'Sinusoide normal', { a: 'middle', c: 'b k' }) + et(S, C, 300, 24, 'Disfunción endotelial grave', { a: 'middle', c: 'b k', renk: 'crit' }) +
          et(S, C, 100, 290, 'Fila de hepatocitos', { a: 'middle' }) + et(S, C, 300, 290, 'Endotelio edematoso, flujo lento', { a: 'middle', renk: 'crit' });
        s += olcer(S, C, 0, 1, 0.28, { ad: 'Perfusión del injerto', renk: 'basic', L: 190, uc: 'Rara vez, fallo primario' });
      } else {
        const g0 = 150, x0 = 24, x1 = 392, kes = x0 + (x1 - x0) * Math.min(1, t / 6);
        const zarf = (x, lizis) => { const r = 50; if (x < x0 + r) return 0; const z = (x - x0 - r) / 70; let a = 92 * (1 - Math.exp(-z)); if (lizis) a *= Math.max(0, 1 - Math.max(0, x - 200) / 150); return a; };
        const sekil = (lizis, son) => { const ust = [], alt = []; for (let x = x0; x <= son; x += 3) { const a = zarf(x, lizis); ust.push([x, g0 - a]); alt.push([x, g0 + a]); } return ust.concat(alt.reverse()); };
        let g = P(S, `M${x0} 40 L${x0} 260 L${x1} 260`, { s: 'muted', w: 1.4 }) + P(S, `M${x0} ${g0} L${x1} ${g0}`, { s: 'line', w: 1 });
        g += S.cizgi(sekil(false, x1), { renk: 'muted', w: 2, kesik: true });
        g += S.cizgi(sekil(true, kes), { renk: 'crit', w: 2.4, dolgu: 'crit-soft' });
        s += C.g(g) + et(S, C, 210, 284, 'Tiempo →', { a: 'middle' }) + et(S, C, 300, 46, 'Coágulo normal', { renk: 'muted' }) +
          et(S, C, 180, 284 - 40, 'Trazado de prueba viscoelástica (esquemático)', { a: 'middle', c: 'k m' });
        if (kes > 260) s += et(S, C, 300, 132, ['Coágulo', 'se disuelve'], { renk: 'crit', c: 'b k' });
        // Panel: mekanizma zinciri
        const X = C.px, W = C.pw, y = C.py;
        if (S.dar) {
          s += S.rozet(X + W * 0.17, y + 14, 'tPA ↑', { dolgu: 'crit-soft', renk: 'crit' }) + S.rozet(X + W * 0.5, y + 14, 'PAI ↓', { dolgu: 'paper', renk: 'muted' }) + S.rozet(X + W * 0.83, y + 14, 'α₂-antiplasmina ↓', { dolgu: 'paper', renk: 'muted' });
          s += S.ok([[X + W / 2, y + 28], [X + W / 2, y + 46]], { renk: 'crit' }) + S.rozet(X + W * 0.3, y + 60, 'Plasmina ↑', { dolgu: 'crit-soft', renk: 'crit' }) + S.ok([[X + W * 0.46, y + 60], [X + W * 0.58, y + 60]], { renk: 'crit' }) + S.rozet(X + W * 0.78, y + 60, 'Degradación de fibrina', { dolgu: 'crit-soft', renk: 'crit' });
          s += S.rozet(X + W * 0.3, y + 104, 'ε-ACA / ATX', { dolgu: 'ok-soft', renk: 'ok' }) + S.cizgi([[X + W * 0.3, y + 92], [X + W * 0.3, y + 74]], { renk: 'ok', w: 2.4 }) + S.cizgi([[X + W * 0.3 - 9, y + 74], [X + W * 0.3 + 9, y + 74]], { renk: 'ok', w: 3 }) + S.t(X + W * 0.52, y + 109, 'no profiláctico', { c: 'k m' });
        } else {
          const cx = X + W / 2;
          s += S.rozet(cx, y + 14, 'tPA ↑', { dolgu: 'crit-soft', renk: 'crit' }) + S.rozet(cx, y + 46, 'PAI ↓', { dolgu: 'paper', renk: 'muted' }) + S.rozet(cx, y + 78, 'α₂-antiplasmina ↓', { dolgu: 'paper', renk: 'muted' });
          s += S.ok([[cx, y + 92], [cx, y + 116]], { renk: 'crit' }) + S.rozet(cx, y + 130, 'Plasmina ↑', { dolgu: 'crit-soft', renk: 'crit' }) + S.ok([[cx, y + 144], [cx, y + 168]], { renk: 'crit' }) + S.rozet(cx, y + 182, 'Degradación de fibrina', { dolgu: 'crit-soft', renk: 'crit' });
          s += S.rozet(cx - 42, y + 236, 'ε-ACA / ATX', { dolgu: 'ok-soft', renk: 'ok' }) + P(S, `M${cx - 42} ${y + 222} C${cx - 42} ${y + 180} ${cx - 60} ${y + 140} ${cx - 44} ${y + 130}`, { s: 'ok', w: 2.4 }) + S.cizgi([[cx - 46, y + 120], [cx - 44, y + 140]], { renk: 'ok', w: 3 });
          s += S.t(cx - 42, y + 264, 'no profiláctico', { a: 'middle', c: 'k m' });
        }
      }
      return s;
    },
    metin: (p) => p.m === 'sendrom' ? KL13C_OKUMA.donus[0] + ' El aumento brusco del volumen, la acidosis y la hiperpotasemia pueden causar taquiarritmia o, con más frecuencia, bradiarritmia. [[K7 s. 1401]]'
      : p.m === 'hasar' ? KL13C_OKUMA.donus[1]
        : KL13C_OKUMA.donus[2] + ' En este caso pueden estar indicados el ácido ε-aminocaproico o el ácido tranexámico, pero no deben usarse de forma profiláctica. [[K7 s. 1401]]'
  });

  /* ---------- 9) Nakil sonrası: klinik soruya uygun inceleme ---------- */
  function iz2(S, x, y, w, h, t, acik) {
    const N = 140, ust = [];
    for (let i = 0; i <= N; i++) {
      const tau = t * 1.2 + i / N * 3.2, ph = tau % 1;
      const v = acik ? (ph < 0.12 ? ph / 0.12 : 0.25 + 0.75 * Math.exp(-(ph - 0.12) * 3.2)) : 0.02;
      ust.push([x + w * i / N, y + h - 6 - (h - 16) * v * 0.9]);
    }
    const alan = ust.concat([[x + w, y + h - 6], [x, y + h - 6]]);
    return S.kutu(x, y, w, h, { r: 6, dolgu: 'ink', renk: 'line' }) + S.cizgi(alan, { renk: acik ? 'ok' : 'crit', w: 1.6, dolgu: acik ? 'ok-soft' : 'none' }) +
      S.t(x + 8, y + 17, acik ? 'Arteria hepática permeable' : 'Trombosis: sin flujo', { c: 'b k', renk: 'paper' });
  }
  VIZ.kl13c_inceleme = (el) => SEKIL.sahne(el, {
    baslik: 'Problema tras el trasplante y estudio', vb: [640, 316], vbDar: [360, 430], hareket: true, sure: 12,
    secenek: { id: 'q', ad: 'Pregunta', liste: [{ d: 'greft', ad: 'Función del injerto' }, { d: 'damar', ad: 'Permeabilidad vascular' }, { d: 'bobrek', ad: 'Lesión renal' }, { d: 'noro', ad: 'Cambio neurológico' }] },
    ciz(S, t, p) {
      const C = cerceve(S, 400, 300);
      let s = '';
      if (p.q === 'greft') {
        const ins = Math.min(1, (t % 6) / 3);
        let g = boru(S, 'M222 -30 L222 14', 'basic', 16) + boru(S, 'M222 100 L222 230', 'basic', 16) + boru(S, 'M168 236 C168 200 166 160 164 132', 'accent', 12) + boru(S, 'M190 236 C190 200 184 160 176 134', 'crit', 6);
        g += P(S, KC, { f: 'warn-soft', s: 'ok', w: 2.4 }) + P(S, FALS, { s: 'warn', w: 1, o: 0.6 });
        const tip = [150 - 50 * ins, 64], uc = [tip[0] + 180, tip[1] - 38];
        let b = S.cizgi([tip, uc], { renk: 'ink', w: 2.4 }) + P(S, `M${S0(uc[0])} ${S0(uc[1] - 7)} l26 -5 l3 14 l-26 5Z`, { f: 'muted', s: 'ink', w: 1.4 });
        s += C.g(`<g transform="translate(50 40)">${g}</g>` + `<g transform="translate(50 40)">${b}</g>`);
        s += et(S, C, 100, 120, 'Injerto', { c: 'b k' }) + et(S, C, 350, 16, 'Aguja de biopsia', { a: 'middle' });
        const lab = ['TP', 'Bilirrubina', 'Aminotransferasa', 'Lactato'];
        lab.forEach((ad, i) => {
          if (S.dar) { const x = C.px + C.pw * ((i % 2) + 0.5) / 2, y = C.py + 14 + Math.floor(i / 2) * 36; s += S.rozet(x, y, ad, { dolgu: 'clin-soft', renk: 'clin' }); }
          else { const y = C.py + 40 + i * 44; s += S.cizgi([[C.x(330), C.y(110 + i * 12)], [C.px + 14, y]], { renk: 'clin', w: 1, kesik: true }) + S.rozet(C.px + 80, y, ad, { dolgu: 'clin-soft', renk: 'clin' }); }
        });
        s += S.dar ? S.t(C.px, C.py + 98, 'Diagnóstico específico: biopsia hepática', { c: 'b k' }) : S.t(C.px + 10, C.py + 236, ['Diagnóstico específico:', 'biopsia hepática'], { c: 'b k' });
      } else if (p.q === 'damar') {
        let g = boru(S, 'M0 214 C120 206 260 222 400 210', 'accent', 30) + boru(S, 'M0 150 C120 140 250 160 400 146', 'crit', 14);
        g += `<ellipse cx="262" cy="153" rx="34" ry="5" style="fill:${S.renk('crit')};opacity:.85"/>`;
        g += `<polygon points="150,62 210,62 262,240 98,240" style="fill:${S.renk('accent-soft')};opacity:.45"/>`;
        g += P(S, 'M140 30 h80 a6 6 0 0 1 6 6 v20 a6 6 0 0 1 -6 6 h-80 a6 6 0 0 1 -6 -6 v-20 a6 6 0 0 1 6 -6Z', { f: 'paper', s: 'ink', w: 2 }) + P(S, 'M180 30 C180 14 210 6 240 4', { s: 'ink', w: 2.4 });
        g += S.akis([[0, 150], [228, 151]], t, { renk: 'crit', n: 5, hiz: 0.22, r: 3.4 }) + S.akis([[0, 214], [400, 210]], t, { renk: 'accent', n: 6, hiz: 0.1, r: 3.6 });
        s += C.g(g) + et(S, C, 20, 132, 'Arteria hepática', { c: 'b k' }) + et(S, C, 20, 252, 'Vena porta', { c: 'b k' }) + et(S, C, 306, 136, 'Trombo', { renk: 'crit' }) + et(S, C, 232, 46, 'Sonda de ecografía');
        const h = S.dar ? 56 : 80;
        s += iz2(S, C.px, C.py + 4, C.pw, h, t, true) + iz2(S, C.px, C.py + h + 16, C.pw, h, t, false);
        s += S.t(C.px, C.py + 2 * h + 44, 'Sospecha → confirmar con angiografía', { c: 'b k' });
      } else if (p.q === 'bobrek') {
        const bobrek = (cx, sag) => { const m = (x) => (sag ? 2 * cx - x : x); return P(S, `M${cx} 135 C${m(cx - 35)} 135 ${m(cx - 43)} 170 ${m(cx - 40)} 190 C${m(cx - 37)} 215 ${m(cx - 29)} 245 ${cx} 245 C${m(cx + 20)} 245 ${m(cx + 27)} 230 ${m(cx + 21)} 212 C${m(cx + 17)} 202 ${m(cx + 17)} 178 ${m(cx + 21)} 168 C${m(cx + 27)} 150 ${m(cx + 20)} 135 ${cx} 135Z`, { f: 'crit-soft', s: 'crit', w: 2 }); };
        let g = boru(S, 'M200 300 L200 10', 'basic', 22) + boru(S, 'M118 190 L190 190', 'basic', 10) + boru(S, 'M282 190 L210 190', 'basic', 10);
        g += P(S, 'M191 100 L209 100 L209 186 L191 186Z', { f: 'crit', o: 0.25 });
        g += bobrek(95, false) + bobrek(305, true) + klemp(S, 200, 90, 16);
        const pul = (t * 0.6) % 1;
        g += S.ok([[186, 190], [186 - 60 * pul, 190]], { renk: 'crit', w: 2.6 }) + S.ok([[214, 190], [214 + 60 * pul, 190]], { renk: 'crit', w: 2.6 });
        g += S.akis([[200, 300], [200, 110]], t, { renk: 'basic', n: 5, hiz: 0.06, r: 3.4 });
        s += C.g(g) + et(S, C, 252, 94, 'Pinza de cava') + et(S, C, 95, 270, 'Riñón', { a: 'middle' }) + et(S, C, 305, 270, 'Riñón', { a: 'middle' }) + et(S, C, 216, 118, ['Presión ↑ en', 'vena renal'], { renk: 'crit' });
        const fak = [['Periodos de hipotensión', 'warn'], ['Presión venosa renal al pinzar la cava', 'crit'], ['Nefropatía por ciclosporina', 'clin'], ['Nefropatía por antibióticos', 'clin']];
        fak.forEach(([ad, r], i) => {
          const y = S.dar ? C.py + 10 + i * 26 : C.py + 30 + i * 48;
          s += S.daire(C.px + 8, y - 5, 6, { dolgu: r, renk: r }) + S.t(C.px + 22, y, S.dar ? ad : ad.split(' ').length > 2 ? [ad.split(' ').slice(0, 2).join(' '), ad.split(' ').slice(2).join(' ')] : ad, { c: 'k' });
        });
        s += S.t(C.px, S.dar ? C.py + 118 : C.py + 238, 'Contribución a la lesión renal aguda', { c: 'b k' });
      } else {
        let g = P(S, 'M40 30 L40 260 L390 260', { s: 'muted', w: 1.6 });
        const son = 40 + 350 * Math.min(1, t / 7);
        const yavas = [], ani = [];
        for (let x = 40; x <= son; x += 4) { const u = (x - 40) / 350; yavas.push([x, 220 - 90 * u]); ani.push([x, u < 0.25 ? 220 - 30 * u : 212 - 170 * Math.min(1, (u - 0.25) / 0.2)]); }
        g += `<rect x="120" y="30" width="270" height="60" style="fill:${S.renk('crit-soft')};opacity:.6"/>`;
        if (yavas.length > 1) g += S.cizgi(yavas, { renk: 'ok', w: 3 }) + S.cizgi(ani, { renk: 'crit', w: 3 });
        s += C.g(g) + et(S, C, 215, 286, 'Tiempo →', { a: 'middle' }) + S.t(C.x(22), C.y(150), 'Na⁺ sérico', { a: 'middle', c: 'k', r: -90 }) +
          et(S, C, 250, 56, 'Riesgo de desmielinización osmótica', { a: 'middle', renk: 'crit', c: 'b k' }) + et(S, C, 380, 186, 'Lenta', { a: 'end', renk: 'ok' }) + et(S, C, 196, 120, 'Subida brusca', { renk: 'crit' });
        const diger = ['Convulsión', 'Hemorragia intracraneal', 'Encefalopatía', 'Neurotoxicidad', 'de inmunosupresores'];
        s += S.t(C.px, C.py + (S.dar ? 4 : 10), 'También buscar', { c: 'b k' });
        diger.forEach((ad, i) => {
          const y = S.dar ? C.py + 28 + Math.floor(i / 2) * 22 : C.py + 40 + i * 26;
          const x = S.dar ? C.px + (i % 2) * C.pw / 2 : C.px;
          if (i < 4) s += S.daire(x + 6, y - 5, 4.5, { dolgu: 'warn', renk: 'warn' });
          s += S.t(x + 18, y, ad, { c: 'k' });
        });
        s += S.t(S.dar ? C.px : C.px, S.dar ? C.py + 100 : C.py + 186, 'Curva esquemática', { c: 'k m' });
      }
      return s;
    },
    metin: (p) => KL13C_OKUMA.inceleme[{ greft: 0, damar: 1, bobrek: 2, noro: 3 }[p.q]]
  });

  /* ---------- 10) Ameliyat sonrası: alıcıda ekstübasyon, greft Doppleri, vericide blok ---------- */
  function karo(S, cx, cy, w, h, yazi, on) {
    return P(S, `M${cx} ${cy - h} L${cx + w} ${cy} L${cx} ${cy + h} L${cx - w} ${cy}Z`, { f: on ? 'accent-soft' : 'paper', s: on ? 'accent' : 'muted', w: 2 }) +
      S.t(cx, cy - 3, yazi, { a: 'middle', c: 'k b', lh: 16 });
  }
  VIZ.kl13c_izlem = (el) => SEKIL.sahne(el, {
    baslik: 'Decisión al final de la cirugía y monitorización', vb: [640, 316], vbDar: [360, 450], hareket: true, sure: 6,
    secenek: { id: 'k', ad: 'Hasta', liste: [{ d: 'alici', ad: 'Receptor: extubación' }, { d: 'doppler', ad: 'Receptor: arteria hepática' }, { d: 'verici', ad: 'Donante vivo: analgesia' }] },
    ciz(S, t, p) {
      let s = '';
      if (p.k === 'alici') {
        const sorular = [['¿Cómodo y', 'colaborador?'], ['¿Estable', 'fisiológicamente?'], ['¿Sin', 'sangrado?']];
        if (!S.dar) {
          const xs = [100, 300, 500], y = 82, w = 92, h = 50;
          sorular.forEach((q, i) => { s += karo(S, xs[i], y, w, h, q, true); });
          s += S.ok([[192, y], [208, y]], { renk: 'ok', w: 2.4 }) + S.ok([[392, y], [408, y]], { renk: 'ok', w: 2.4 }) + S.t(200, y - 8, 'Sí', { a: 'middle', c: 'k', renk: 'ok' }) + S.t(400, y - 8, 'Sí', { a: 'middle', c: 'k', renk: 'ok' });
          s += S.ok([[592, y], [612, y], [612, 214], [600, 214]], { renk: 'ok', w: 2.4 }) + S.t(616, y - 8, 'Sí', { a: 'end', c: 'k', renk: 'ok' });
          xs.forEach((x) => { s += S.cizgi([[x, y + h], [x, 176]], { renk: 'warn', w: 2 }); });
          s += S.cizgi([[100, 176], [300, 176]], { renk: 'warn', w: 2 }) + S.ok([[200, 176], [200, 192]], { renk: 'warn', w: 2 }) + S.cizgi([[300, 176], [500, 176]], { renk: 'warn', w: 2 });
          s += S.t(108, 160, 'No', { c: 'k', renk: 'warn' }) + S.t(308, 160, 'No', { c: 'k', renk: 'warn' }) + S.t(508, 160, 'No', { c: 'k', renk: 'warn' });
          s += S.kutu(90, 194, 220, 52, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Intubado y con ventilación', 'mecánica en cuidados intensivos'], yc: 'k b' });
          s += S.kutu(380, 190, 220, 52, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Valorar extubación precoz', 'al final de la cirugía'], yc: 'k b' });
          s += S.t(320, 290, 'Si el curso es favorable: unidad de trasplantes tras la observación en cuidados intensivos', { a: 'middle', c: 'k m' });
        } else {
          const x = 150, ys = [56, 166, 276], w = 112, h = 44;
          sorular.forEach((q, i) => { s += karo(S, x, ys[i], w, h, q, true); });
          s += S.ok([[x, ys[0] + h], [x, ys[1] - h]], { renk: 'ok', w: 2.4 }) + S.ok([[x, ys[1] + h], [x, ys[2] - h]], { renk: 'ok', w: 2.4 }) + S.ok([[x, ys[2] + h], [x, 356]], { renk: 'ok', w: 2.4 });
          [0, 1].forEach((i) => { s += S.t(x + 8, (ys[i] + ys[i + 1]) / 2 + 5, 'Sí', { c: 'k', renk: 'ok' }); });
          s += S.t(x + 8, 344, 'Sí', { c: 'k', renk: 'ok' });
          ys.forEach((y) => { s += S.cizgi([[x + w, y], [334, y]], { renk: 'warn', w: 2 }); s += S.t(x + w + 6, y - 6, 'No', { c: 'k', renk: 'warn' }); });
          s += S.ok([[334, ys[0]], [334, 340]], { renk: 'warn', w: 2 });
          s += S.kutu(20, 358, 200, 52, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Valorar extubación', 'precoz'], yc: 'k b' });
          s += S.kutu(234, 342, 118, 70, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Intubado,', 'cuidados', 'intensivos'], yc: 'k b', lh: 16 });
        }
      } else if (p.k === 'doppler') {
        const C = cerceve(S, 400, 300);
        const nab = 0.5 + 0.5 * Math.max(0, Math.sin(t * 2 * Math.PI / 0.9));
        let g = boru(S, 'M0 230 C120 220 260 236 400 226', 'accent', 30) + boru(S, 'M0 150 C120 136 260 160 400 142', 'crit', 14 + 2 * nab);
        g += P(S, 'M184 128 h34 a5 5 0 0 1 5 5 v34 a5 5 0 0 1 -5 5 h-34 a5 5 0 0 1 -5 -5 v-34 a5 5 0 0 1 5 -5Z', { f: 'clin-soft', s: 'clin', w: 2.2, o: 0.9 });
        g += P(S, 'M223 140 C270 90 330 70 400 60', { s: 'clin', w: 2.4 });
        g += S.akis([[0, 150], [400, 143]], t, { renk: 'crit', n: 6, hiz: 0.25, r: 3.4 });
        s += C.g(g) + et(S, C, 14, 126, 'Arteria hepática', { c: 'b k' }) + et(S, C, 14, 268, 'Vena porta', { c: 'b k' }) + et(S, C, 200, 196, ['Sonda Doppler', 'implantada'], { a: 'middle' });
        const h = S.dar ? 64 : 96;
        s += iz2(S, C.px, C.py + 4, C.pw, h, t, true);
        s += S.t(C.px, C.py + h + 30, S.dar ? 'Monitorización nocturna tras el trasplante de donante vivo' : ['Tras el trasplante de donante vivo,', 'monitorización nocturna'], { c: 'b k' });
      } else {
        const C = cerceve(S, 400, 210);
        const u = Math.min(1, (t % 6) / 4);
        const kat = (y1, y2, x1, x2, f, st) => P(S, `M${x1} ${y1} L${x2} ${y1} L${x2} ${y2} L${x1} ${y2}Z`, { f, s: st, w: 1.2 });
        let g = kat(20, 30, 0, 400, 'warn-soft', 'warn') + kat(30, 70, 0, 400, 'accent-soft', 'accent');
        g += kat(70, 92, 196, 400, 'crit-soft', 'crit') + kat(92, 116, 196, 400, 'crit-soft', 'crit') + kat(116, 134, 196, 400, 'crit-soft', 'crit');
        for (let x = 206; x < 400; x += 14) g += P(S, `M${x} 74 l10 14`, { s: 'crit', w: 1, o: 0.5 }) + P(S, `M${x + 10} 96 l-10 16`, { s: 'crit', w: 1, o: 0.5 }) + P(S, `M${x} 125 h10`, { s: 'crit', w: 1, o: 0.5 });
        g += P(S, 'M0 72 C60 70 150 70 196 74', { s: 'ink', w: 2.2 }) + P(S, 'M0 78 C60 74 150 74 190 82 L190 124 C150 134 60 134 0 130Z', { f: 'crit-soft', s: 'crit', w: 1.6 }) + P(S, 'M0 135 C60 138 150 136 196 134', { s: 'ink', w: 2.2 });
        g += P(S, 'M0 142 L400 142', { s: 'clin', w: 2.4 });
        g += `<ellipse cx="300" cy="117" rx="${S0(8 + 52 * u)}" ry="${S0(2 + 4 * u)}" style="fill:${S.renk('clin')};opacity:.55"/>`;
        g += `<ellipse cx="150" cy="133" rx="${S0(6 + 40 * u)}" ry="${S0(2 + 3 * u)}" style="fill:${S.renk('clin')};opacity:.55"/>`;
        g += S.cizgi([[390, -10], [300, 115]], { renk: 'ink', w: 2.6 }) + S.cizgi([[196, -10], [150, 131]], { renk: 'ink', w: 2.6 });
        s += C.g(g) + et(S, C, 6, 50, 'Piel y tejido subcutáneo') + et(S, C, 204, 86, 'Oblicuo externo') + et(S, C, 204, 109, 'Oblicuo interno') + et(S, C, 204, 130, 'Transverso abd.') +
          et(S, C, 12, 108, 'Recto del abdomen') + et(S, C, 6, 160, 'Vaina posterior del recto') + et(S, C, 230, 160, 'Peritoneo') +
          et(S, C, 300, 188, 'Bloqueo TAP', { a: 'middle', c: 'b k', renk: 'clin' }) + et(S, C, 130, 188, 'Bloqueo de la vaina del recto', { a: 'middle', c: 'b k', renk: 'clin' });
        s += S.dar ? S.t(C.px, C.py + 20, 'Donante cómodo → extubación al final de la cirugía', { c: 'b k' })
          : S.t(C.px, C.py + 30, ['Analgesia suficiente', '→ donante cómodo', '→ extubación', 'al final de la cirugía'], { c: 'b k', lh: 20 });
        s += S.dar ? S.t(C.px, C.py + 44, 'El corte es esquemático', { c: 'k m' }) : S.t(C.px, C.py + 130, 'El corte es esquemático', { c: 'k m' });
      }
      return s;
    },
    metin: (p) => KL13C_OKUMA.izlem[{ alici: 0, doppler: 1, verici: 2 }[p.k]]
  });
})();
