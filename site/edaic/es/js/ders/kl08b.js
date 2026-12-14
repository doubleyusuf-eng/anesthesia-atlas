(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak çizim yardımcıları ---------- */
  const q = (p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1);
  // Catmull-Rom → kübik Bezier: damar, kese ve kesit konturları için yumuşak eğri
  function puruz(pts, kapali) {
    const n = pts.length, P = (i) => (kapali ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
    let d = 'M' + q(pts[0]);
    for (let i = 0; i < (kapali ? n : n - 1); i++) {
      const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
      d += 'C' + q([p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]) + ' ' +
        q([p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]) + ' ' + q(p2);
    }
    return d + (kapali ? 'Z' : '');
  }
  const yol = (S, d, dolgu, cizgi, w = 2, ek = '') =>
    `<path d="${d}" style="fill:${S.renk(dolgu)};stroke:${S.renk(cizgi)};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ek}"/>`;
  const boru = (S, d, renk, w) => yol(S, d, 'none', renk, w) + yol(S, d, 'none', renk + '-soft', Math.max(1.5, w - 4));
  const elips = (S, cx, cy, rx, ry, dolgu, cizgi, w = 1.5, ek = '') =>
    `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" style="fill:${S.renk(dolgu)};stroke:${S.renk(cizgi)};stroke-width:${w}${ek}"/>`;
  const sar = (s, n) => {
    const out = []; let l = '';
    for (const k of s.split(' ')) { if (l && (l + ' ' + k).length > n) { out.push(l); l = k; } else l = (l + ' ' + k).trim(); }
    if (l) out.push(l);
    return out;
  };
  // atardamar basınç dalgası: hızlı yükseliş, dikrotik çentik, diyastolik iniş (0..1)
  const nabiz = (ph) => ph < 0.12 ? 0.5 - 0.5 * Math.cos(Math.PI * ph / 0.12)
    : ph < 0.32 ? 1 - 0.45 * (ph - 0.12) / 0.2
    : ph < 0.36 ? 0.55 - 0.07 * (ph - 0.32) / 0.04
    : ph < 0.42 ? 0.48 + 0.08 * (ph - 0.36) / 0.06
    : 0.56 * Math.pow(1 - (ph - 0.42) / 0.58, 1.3);
  const faz = (tau, hiz) => (((tau * hiz / 60) % 1) + 1) % 1;

  // Akış şeması: karar = eşkenar dörtgen, eylem = köşeli kutu, sonuç = yuvarlak uçlu kutu
  function akisCiz(S, elmas, N, E, on) {
    let s = '';
    for (const e of E) {
      const ak = on.includes(e.a) && on.includes(e.b);
      s += S.ok(e.p, { renk: ak ? 'accent' : 'muted', w: ak ? 2.6 : 1.4, kesik: e.kesik });
      if (e.et) s += S.t(e.lx, e.ly, e.et, { c: 'k b', a: e.an || 'middle', renk: ak ? 'accent' : 'muted' });
    }
    for (const id of Object.keys(N)) {
      const n = N[id], ak = on.includes(id), r = n.renk || 'accent';
      const cz = ak ? r : 'line', dl = ak ? r + '-soft' : 'paper';
      s += n.tur === 'e'
        ? yol(S, elmas(n.x, n.y, n.w / 2, n.h / 2), dl, cz, ak ? 2.4 : 1.6)
        : S.kutu(n.x - n.w / 2, n.y - n.h / 2, n.w, n.h, { dolgu: dl, renk: cz, r: n.tur === 's' ? 22 : 7, w: ak ? 2.4 : 1.6 });
      s += S.t(n.x, n.y + 5 - (n.yazi.length - 1) * 7.5, n.yazi, { a: 'middle', c: 'k b', lh: 15, renk: ak ? 'ink' : 'muted' });
    }
    return s;
  }

  /* ---------- numaralı klinik çizimler ---------- */
  function resim(el, ad, baslik, dosya, boy = 936) {
    const { giris, noktalar } = KL08B_RESIM[ad];
    return SEKIL.cizim(el, { baslik, giris, gorunumler: [{ ad: baslik, resim: dosya, en: 1024, boy, noktalar }] });
  }
  VIZ.kl08b_servikal = (el) => resim(el, 'servikal', 'Estabilización manual en línea de la columna cervical en posición neutra', '../img/klinik/08b-servikal.webp');

  VIZ.kl08b_anevrizma_res = (el) => resim(el, 'willis', 'Polígono de Willis, vista inferior', '../img/klinik/08b-willis.webp', 1084);
  VIZ.kl08b_inme_res = (el) => resim(el, 'trombektomi', 'Stent desplegado dentro del trombo', '../img/klinik/08b-trombektomi.webp', 342);

  /* ---------- 1) GKS: üç yanıt basamağı + toplam ölçeği ---------- */
  VIZ.kl08b_gks = (el) => SEKIL.sahne(el, {
    vb: [640, 306], vbDar: [360, 362], baslik: 'Puntuación de Glasgow según las respuestas ocular, verbal y motora',
    param: KL08B_GKS.map(([ad, yanit], i) => ({ id: 'k' + i, ad, min: 1, max: yanit.length, adim: 1, deger: yanit.length })),
    ciz(S, t, p) {
      const dar = S.dar, kisa = ['Ocular (E)', 'Verbal (V)', 'Motora (M)'];
      const X0 = dar ? [16, 136, 256] : [24, 196, 388], taban = dar ? 230 : 214, h = dar ? 26 : 24, bw = 30;
      let s = '';
      KL08B_GKS.forEach(([, yanit], i) => {
        const v = p['k' + i], x = dar ? X0[i] + 45 : X0[i];
        s += S.t(dar ? x + bw / 2 : x, 56, kisa[i], { c: 'b', a: dar ? 'middle' : 'start' });
        yanit.forEach((yz, k) => {
          const n = k + 1, yy = taban - n * h, sec = n === v;
          s += S.kutu(x, yy, bw, h - 3, { r: 4, dolgu: sec ? 'basic' : n < v ? 'basic-soft' : 'paper', renk: n <= v ? 'basic' : 'line' });
          s += S.t(x + bw / 2, yy + h / 2 + 3, String(n), { a: 'middle', c: 'k b', renk: sec ? 'paper' : 'ink' });
          if (!dar) s += S.t(x + bw + 9, yy + h / 2 + 3, yz, { c: sec ? 'k b' : 'k m' });
        });
        if (dar) s += S.t(x + bw / 2, taban + 16, sar(yanit[v - 1], 17), { a: 'middle', c: 'k b', lh: 14 });
      });
      const top = p.k0 + p.k1 + p.k2, gx0 = dar ? 12 : 24, gx1 = dar ? 348 : 616, cw = (gx1 - gx0) / 13, gy = dar ? 290 : 252;
      s += yol(S, S.d([ [gx0, gy - 5], [gx0, gy - 9], [gx0 + 6 * cw, gy - 9], [gx0 + 6 * cw, gy - 5] ]), 'none', 'warn', 1.6);
      s += S.t(gx0, gy - 14, '≤8 al ingreso: mortalidad ≈35%', { c: 'k b' });
      for (let v = 3; v <= 15; v++) {
        const x = gx0 + (v - 3) * cw, sec = v === top;
        s += S.kutu(x + 1, gy, cw - 2, 26, { r: 4, w: sec ? 2.4 : 1.2,
          dolgu: sec ? 'accent' : v < 8 ? 'crit-soft' : v === 8 ? 'warn-soft' : 'paper',
          renk: sec ? 'accent' : v < 8 ? 'crit' : v === 8 ? 'warn' : 'line' });
        s += S.t(x + cw / 2, gy + 18, String(v), { a: 'middle', c: 'k b', renk: sec ? 'paper' : 'ink' });
      }
      s += yol(S, S.d([ [gx0, gy + 31], [gx0, gy + 35], [gx0 + 5 * cw, gy + 35], [gx0 + 5 * cw, gy + 31] ]), 'none', 'crit', 1.6);
      s += S.t(gx0, gy + 50, '<8 persistente: intubar', { c: 'k b', renk: 'crit' });
      s += S.t(gx1, dar ? gy + 50 : gy - 14, `GCS = ${p.k0} + ${p.k1} + ${p.k2} = ${top}`, { a: 'end', c: 'b' });
      return s;
    },
    metin(p) {
      const toplam = p.k0 + p.k1 + p.k2;
      const sonuc = 'Las tres respuestas suman ' + toplam + ' puntos. [[K7 s. 1124]] ';
      if (toplam < 8) return sonuc + 'Si la puntuación se mantiene en este nivel, es necesaria la intubación. [[K7 s. 1126]]';
      if (toplam === 8) return sonuc + 'Un GCS de 8 al ingreso corresponde al grupo con una mortalidad notificada de aproximadamente el 35%. [[K7 s. 1123]] El criterio de intubación basado en la puntuación es, en cambio, que se mantenga por debajo de 8. [[K7 s. 1126]]';
      return sonuc + 'En la decisión sobre la vía aérea se valoran además la hipoventilación y la pérdida del reflejo nauseoso. [[K7 s. 1126]]';
    }
  });

  /* ---------- 2) Acil hava yolu: dallanan karar akışı ---------- */
  VIZ.kl08b_havayolu = (el) => {
    const dal = KL08B_DALLAR.havayolu;
    const yer = (S) => S.dar ? { A: 88, B: 278, wA: 160, wB: 150, eA: 160, eB: 150 } : { A: 170, B: 470, wA: 220, wB: 210, eA: 200, eB: 190 };
    const dugum = (L) => ({
      d1: { tur: 'e', x: L.A, y: 52, w: L.eA, h: 84, yazi: ['¿Intubación', 'indicada?'] },
      izle: { tur: 's', x: L.B, y: 52, w: L.wB, h: 48, yazi: ['Vigilar si', 'empeora'], renk: 'basic' },
      hazir: { tur: 'k', x: L.A, y: 150, w: L.wA, h: 62, yazi: ['Asumir estómago lleno,', 'estabilización', 'en línea'] },
      kirik: { tur: 'e', x: L.B, y: 150, w: L.eB, h: 84, yazi: ['¿Fractura de base', 'de cráneo?'], renk: 'warn' },
      ilac: { tur: 'k', x: L.A, y: 240, w: L.wA, h: 62, yazi: ['Preoxigenación,', 'propofol 1,5–3,0 mg/kg', 'BNM rápido (rocuronio)'] },
      nazal: { tur: 's', x: L.B, y: 240, w: L.wB, h: 48, yazi: ['Evitar a ciegas', 'tubo nasal y sonda NG'], renk: 'crit' },
      vl: { tur: 'k', x: L.A, y: 322, w: L.wA, h: 48, yazi: ['Videolaringoscopio,', 'introductor listo'] },
      d2: { tur: 'e', x: L.A, y: 408, w: L.eA, h: 84, yazi: ['¿Intubación', 'difícil?'] },
      alt: { tur: 'k', x: L.B, y: 408, w: L.wB, h: 48, yazi: ['Fibrobroncoscopio o', 'ML de intubación'], renk: 'warn' },
      tup: { tur: 's', x: L.A, y: 494, w: L.wA, h: 48, yazi: ['Tubo traqueal', 'colocado'], renk: 'ok' },
      cerrahi: { tur: 's', x: L.B, y: 494, w: L.wB, h: 48, yazi: ['Vía aérea', 'quirúrgica'], renk: 'crit' }
    });
    const kenar = (L) => {
      const mA = L.A + L.eA / 2, sB = L.B - L.wB / 2, orta = (mA + sB) / 2;
      return [
        { a: 'd1', b: 'izle', p: [ [mA, 52], [sB, 52] ], et: 'No', lx: orta, ly: 44 },
        { a: 'd1', b: 'hazir', p: [ [L.A, 94], [L.A, 119] ], et: 'Sí', lx: L.A + 8, ly: 111, an: 'start' },
        { a: 'hazir', b: 'ilac', p: [ [L.A, 181], [L.A, 209] ] },
        { a: 'hazir', b: 'kirik', p: [ [L.A + L.wA / 2, 150], [L.B - L.eB / 2, 150] ], kesik: true },
        { a: 'kirik', b: 'nazal', p: [ [L.B, 192], [L.B, 216] ], et: 'Sí', lx: L.B + 8, ly: 208, an: 'start' },
        { a: 'ilac', b: 'vl', p: [ [L.A, 271], [L.A, 298] ] },
        { a: 'vl', b: 'd2', p: [ [L.A, 346], [L.A, 366] ] },
        { a: 'd2', b: 'alt', p: [ [mA, 408], [sB, 408] ], et: 'Sí', lx: orta, ly: 400 },
        { a: 'd2', b: 'tup', p: [ [L.A, 450], [L.A, 470] ], et: 'No', lx: L.A + 8, ly: 464, an: 'start' },
        { a: 'alt', b: 'cerrahi', p: [ [L.B, 432], [L.B, 470] ], et: 'Fallo', lx: L.B + 8, ly: 456, an: 'start' }
      ];
    };
    const on = [ ['d1', 'izle', 'hazir'], ['hazir', 'ilac', 'kirik', 'nazal'], ['ilac', 'vl', 'd2', 'tup'], ['d2', 'alt', 'cerrahi'] ];
    const ek = ['', ' Ante signos que sugieran una fractura de la base del cráneo se evitan la intubación nasal a ciegas y el paso a ciegas de una sonda nasogástrica. [[K7 s. 1126]]', '', ''];
    return SEKIL.adim(el, {
      baslik: 'Algoritmo de decisión de la vía aérea en el traumatismo craneoencefálico', vb: [640, 528], vbDar: [360, 528], oto: false,
      ortak(S, i) {
        const elmas = (x, y, a, b) => S.d([ [x, y - b], [x + a, y], [x, y + b], [x - a, y] ]) + 'Z';
        const L = yer(S);
        return akisCiz(S, elmas, dugum(L), kenar(L), on[i]);
      },
      adimlar: dal.map(([ad, , , metin], i) => ({ ad, metin: metin + ek[i] }))
    });
  };

  /* ---------- 3) Travma ameliyatı: monitör izleri + SPB ölçeği ---------- */
  VIZ.kl08b_basinc = (el) => {
    const SC = {
      hipo: { sys: 82, dia: 46, kh: 112, ikb: 20, is: 'Agonista α + volumen' },
      uyari: { sys: 168, dia: 96, kh: 108, ikb: 14, is: 'Profundidad · esmolol' },
      cushing: { sys: 192, dia: 104, kh: 46, ikb: 42, is: 'PIC ↓ · cirugía urgente' }
    };
    return SEKIL.sahne(el, {
      vb: [640, 320], vbDar: [360, 470], hareket: true, baslik: 'Presión de perfusión cerebral a partir de los registros de presión arterial, frecuencia cardiaca y PIC',
      secenek: { id: 'd', ad: 'Situación', liste: [{ d: 'hipo', ad: 'Hipotensión tras la inducción' }, { d: 'uyari', ad: 'Estímulo quirúrgico' }, { d: 'cushing', ad: 'Reflejo de Cushing' }] },
      ciz(S, t, p) {
        const c = SC[p.d], oab = Math.round(c.dia + (c.sys - c.dia) / 3), spb = oab - c.ikb, dar = S.dar, iyi = spb >= 70 && spb <= 110;
        const M = dar ? { x0: 8, x1: 352, y0: 8, y1: 296 } : { x0: 16, x1: 424, y0: 16, y1: 304 };
        let s = S.kutu(M.x0, M.y0, M.x1 - M.x0, M.y1 - M.y0, { r: 12, dolgu: 'paper', renk: 'line' });
        const gx0 = M.x0 + 36, gx1 = M.x1 - 12, W = 5, N = 170;
        const iz = (ya, yb, max, izgara, f, renk) => {
          const Y = (v) => yb - (v / max) * (yb - ya);
          let g = '';
          for (const v of izgara) g += S.cizgi([ [gx0, Y(v)], [gx1, Y(v)] ], { renk: 'line', w: 1, kesik: true }) + S.t(gx0 - 5, Y(v) + 4, String(v), { a: 'end', c: 'k m' });
          const pts = [];
          for (let i = 0; i <= N; i++) { const tau = t - W + W * i / N; pts.push([gx0 + (gx1 - gx0) * i / N, Y(Math.min(max, f(tau)))]); }
          return g + yol(S, S.d(pts), 'none', renk, 2.2);
        };
        const a0 = M.y0 + 40, a1 = M.y0 + (dar ? 150 : 158), i0 = a1 + 46, i1 = M.y1 - 12;
        s += S.t(M.x0 + 12, M.y0 + 24, `PA ${c.sys}/${c.dia} (${oab})`, { c: 'b', renk: 'crit' });
        s += S.t(M.x1 - 12, M.y0 + 24, `FC ${c.kh} lpm`, { a: 'end', c: 'b', renk: 'ok' });
        s += iz(a0, a1, 200, [50, 100, 150], (tau) => c.dia + (c.sys - c.dia) * nabiz(faz(tau, c.kh)), 'crit');
        s += S.t(M.x0 + 12, i0 - 12, `PIC ${c.ikb} mmHg`, { c: 'b', renk: 'basic' });
        s += iz(i0, i1, 60, [20, 40], (tau) => c.ikb - 2 + 4 * nabiz(faz(tau, c.kh)), 'basic');
        const kr = iyi ? 'ok' : 'crit';
        if (!dar) {
          const Yc = (v) => 270 - (Math.min(150, v) / 150) * 210;
          s += S.t(536, 36, 'PPC = PAM − PIC', { a: 'middle', c: 'k b' });
          s += S.kutu(488, Yc(110), 64, Yc(70) - Yc(110), { r: 4, dolgu: 'ok-soft', renk: 'ok', kesik: true });
          s += S.kutu(500, Yc(spb), 40, 270 - Yc(spb), { r: 4, dolgu: kr + '-soft', renk: kr, w: 2.2 });
          for (const v of [0, 70, 110, 150]) s += S.t(482, Yc(v) + 4, String(v), { a: 'end', c: 'k m' });
          s += S.t(558, Yc(spb) + 5, spb + ' mmHg', { c: 'k b', renk: kr });
          s += S.rozet(536, 298, c.is, { dolgu: p.d === 'hipo' ? 'basic-soft' : 'clin-soft', renk: p.d === 'hipo' ? 'basic' : 'clin' });
        } else {
          const Xc = (v) => 30 + (Math.min(150, v) / 150) * 300;
          s += S.t(180, 330, 'PPC = PAM − PIC', { a: 'middle', c: 'k b' });
          s += S.kutu(Xc(70), 352, Xc(110) - Xc(70), 30, { r: 4, dolgu: 'ok-soft', renk: 'ok', kesik: true });
          s += S.kutu(30, 358, Xc(spb) - 30, 18, { r: 4, dolgu: kr + '-soft', renk: kr, w: 2.2 });
          for (const v of [0, 70, 110, 150]) s += S.t(Xc(v), 402, String(v), { a: 'middle', c: 'k m' });
          s += S.t(Xc(spb), 346, spb + ' mmHg', { a: 'middle', c: 'k b', renk: kr });
          s += S.rozet(180, 440, c.is, { dolgu: p.d === 'hipo' ? 'basic-soft' : 'clin-soft', renk: p.d === 'hipo' ? 'basic' : 'clin' });
        }
        return s;
      },
      metin(p) {
        const D = KL08B_DALLAR.basinc, hedef = ' La presión de perfusión cerebral se mantiene en el intervalo de 70–110 mmHg. [[K7 s. 1128]]';
        if (p.d === 'hipo') return D[0][3] + hedef;
        if (p.d === 'uyari') return 'La hipertensión con el estímulo quirúrgico es frecuente. [[K7 s. 1128]] Se puede administrar una dosis adicional de inducción, aumentar la concentración del anestésico inhalatorio si no hay hipercapnia o administrar un antihipertensivo. Si hay taquicardia, el esmolol suele ser eficaz. [[K7 s. 1128]] Hasta la apertura de la duramadre se evitan los vasodilatadores. [[K7 s. 1128]]' + hedef;
        return 'Si la presión arterial y la PIC aumentan con bradicardia, se trata del reflejo de Cushing. [[K7 s. 1128]] ' + D[2][3] + ' Salvo signos de herniación inminente, se evita la hiperventilación excesiva que reduce la PaCO₂ por debajo de 35 mmHg. [[K7 s. 1128]]';
      }
    });
  };

  /* ---------- 4) Ameliyat sonu: ekstübasyon karar akışı ---------- */
  VIZ.kl08b_derlenme = (el) => {
    const D = KL08B_DALLAR.derlenme;
    const yer = (S) => S.dar ? { A: 88, B: 278, wA: 160, wB: 150, eA: 160 } : { A: 170, B: 470, wA: 220, wB: 210, eA: 200 };
    const dugum = (L) => ({
      d1: { tur: 'e', x: L.A, y: 52, w: L.eA, h: 88, yazi: ['¿Daño cerebral', 'difuso?'] },
      e1: { tur: 's', x: L.B, y: 52, w: L.wB, h: 48, yazi: ['Mantener intubado'], renk: 'clin' },
      d2: { tur: 'e', x: L.A, y: 160, w: L.eA, h: 88, yazi: ['¿PIC aún', 'elevada?'] },
      e2: { tur: 'k', x: L.B, y: 160, w: L.wB, h: 62, yazi: ['Bloqueo + sedación,', 'drenaje de LCR,', 'cabeza elevada'], renk: 'warn' },
      d3: { tur: 'e', x: L.A, y: 268, w: L.eA, h: 88, yazi: ['¿Lesión focal,', 'consciente?'] },
      e3: { tur: 'k', x: L.B, y: 268, w: L.wB, h: 62, yazi: ['Sopesar gravedad,', 'lesión de tórax/abdomen', 'y comorbilidad'], renk: 'basic' },
      e4: { tur: 's', x: L.A, y: 360, w: L.wA, h: 48, yazi: ['Valorar', 'extubación'], renk: 'ok' }
    });
    const kenar = (L) => {
      const mA = L.A + L.eA / 2, sB = L.B - L.wB / 2, orta = (mA + sB) / 2;
      return [
        { a: 'd1', b: 'e1', p: [ [mA, 52], [sB, 52] ], et: 'Sí', lx: orta, ly: 44 },
        { a: 'd1', b: 'd2', p: [ [L.A, 96], [L.A, 116] ], et: 'No', lx: L.A + 8, ly: 110, an: 'start' },
        { a: 'd2', b: 'e2', p: [ [mA, 160], [sB, 160] ], et: 'Sí', lx: orta, ly: 152 },
        { a: 'd2', b: 'd3', p: [ [L.A, 204], [L.A, 224] ], et: 'No', lx: L.A + 8, ly: 218, an: 'start' },
        { a: 'd3', b: 'e3', p: [ [mA, 268], [sB, 268] ], et: 'No', lx: orta, ly: 260 },
        { a: 'd3', b: 'e4', p: [ [L.A, 312], [L.A, 336] ], et: 'Sí', lx: L.A + 8, ly: 328, an: 'start' }
      ];
    };
    const on = [ ['d1', 'e1'], ['d1', 'd2', 'e2'], ['d1', 'd2', 'd3', 'e3', 'e4'] ];
    const sira = [1, 2, 0];
    return SEKIL.adim(el, {
      baslik: 'Decisión de extubación al final de la cirugía del traumatismo craneoencefálico', vb: [640, 394], vbDar: [360, 394], oto: false,
      ortak(S, i) {
        const elmas = (x, y, a, b) => S.d([ [x, y - b], [x + a, y], [x, y + b], [x - a, y] ]) + 'Z';
        const L = yer(S);
        return akisCiz(S, elmas, dugum(L), kenar(L), on[i]);
      },
      adimlar: sira.map((k) => ({ ad: D[k][0], metin: D[k][3] }))
    });
  };

  /* ---------- 5) Willis poligonu (alttan) ve anevrizma yerleri ---------- */
  VIZ.kl08b_anevrizma = (el) => {
    const ayna = (pts) => pts.map(([x, y]) => [400 - x, y]);
    const cift = [
      [ [ [168, 380], [176, 352], [196, 330] ], 10 ],
      [ [ [200, 252], [172, 256], [132, 268], [96, 290] ], 7 ],
      [ [ [200, 232], [176, 226], [150, 224] ], 9 ],
      [ [ [150, 224], [116, 232], [84, 254], [58, 284] ], 9 ],
      [ [ [150, 224], [147, 192], [146, 162] ], 6 ],
      [ [ [142, 150], [106, 141], [72, 138] ], 11 ],
      [ [ [72, 138], [46, 122], [20, 114] ], 8 ],
      [ [ [72, 138], [46, 154], [22, 172] ], 8 ],
      [ [ [150, 144], [166, 120], [186, 101] ], 8 ],
      [ [ [186, 100], [183, 60], [180, 16] ], 8 ]
    ];
    const tek = [ [ [ [200, 334], [200, 232] ], 13 ], [ [ [186, 100], [214, 100] ], 6 ] ];
    const YER = {
      acoa: { n: [200, 100], c: [200, 84], r: 13 }, pcoa: { n: [147, 166], c: [131, 175], r: 11 },
      mca: { n: [72, 138], c: [53, 139], r: 11 }, baz: { n: [200, 232], c: [200, 214], r: 13 },
      mcaR: { n: [328, 138], c: [347, 139], r: 11 }
    };
    const METIN = {
      acoa: 'Los aneurismas se forman típicamente en las bifurcaciones de las arterias de la base del cerebro, sobre todo en la parte anterior del polígono de Willis. [[K7 s. 1129]] La rotura de un aneurisma sacular es la causa más frecuente de hemorragia subaracnoidea y la mortalidad aguda es de aproximadamente el 10%. [[K7 s. 1129]] El libro no indica las localizaciones una por una; ACoA, ACI–ACoP, ACM y la punta basilar del esquema son ejemplos anatómicos.',
      pcoa: 'Antes de la rotura de un aneurisma en crecimiento, el síntoma más frecuente es la cefalea y el hallazgo más frecuente en la exploración es la parálisis del tercer par craneal; la línea amarilla señala este nervio. [[K7 s. 1129]]',
      mca: 'La bifurcación de la arteria cerebral media también es una de las bifurcaciones de la circulación anterior en la base del cerebro. [[K7 s. 1129]] Un aneurisma en crecimiento puede causar disfunción del tronco encefálico, pérdida del campo visual, afectación trigeminal, síndrome del seno cavernoso, convulsiones y disfunción hipotalámico-hipofisaria. [[K7 s. 1129]]',
      baz: 'La punta de la arteria basilar es también una bifurcación en la base del cerebro. [[K7 s. 1129]] En los aneurismas grandes de la arteria basilar se emplea raramente la parada circulatoria en hipotermia. [[K7 s. 1134]]',
      cok: 'Aproximadamente el 10–30% de los pacientes tienen más de un aneurisma. [[K7 s. 1129]] En el diagnóstico se utilizan con mayor frecuencia la RM, la angiografía y la angio-TC helicoidal. [[K7 s. 1129]]'
    };
    return SEKIL.sahne(el, {
      vb: [640, 392], vbDar: [360, 336], hareket: true, baslik: 'Polígono de Willis en vista inferior y localizaciones de los aneurismas saculares',
      secenek: { id: 'y', ad: 'Sitio del aneurisma', liste: [{ d: 'acoa', ad: 'ACoA' }, { d: 'pcoa', ad: 'ACI–ACoP' }, { d: 'mca', ad: 'Bif. de ACM' }, { d: 'baz', ad: 'Punta basilar' }, { d: 'cok', ad: 'Múltiples' }] },
      ciz(S, t, p) {
        const k = S.dar ? 0.86 : 1, tx = S.dar ? 8 : 120, ty = S.dar ? 4 : 6;
        const T = (x, y) => [tx + k * x, ty + k * y];
        const puls = 1 + 0.08 * Math.pow(Math.max(0, Math.sin(2 * Math.PI * t * 1.2)), 3);
        let g = elips(S, 200, 292, 46, 46, 'basic-soft', 'basic', 1, ';opacity:.55');
        g += elips(S, 200, 112, 30, 14, 'warn-soft', 'none', 0, ';opacity:.6');
        for (const [pts, w] of cift) { g += boru(S, puruz(pts), 'crit', w); g += boru(S, puruz(ayna(pts)), 'crit', w); }
        for (const [pts, w] of tek) g += boru(S, puruz(pts), 'crit', w);
        for (const x of [146, 254]) g += elips(S, x, 152, 13, 11, 'crit-soft', 'crit', 2.2);
        g += yol(S, puruz([ [186, 242], [160, 240], [134, 214], [126, 172] ]), 'none', 'warn', 3);
        g += yol(S, puruz(ayna([ [186, 242], [160, 240], [134, 214], [126, 172] ])), 'none', 'warn', 3, ';opacity:.5');
        const secili = p.y === 'cok' ? ['acoa', 'mcaR'] : [p.y];
        for (const ad of ['acoa', 'pcoa', 'mca', 'baz']) {
          if (secili.includes(ad)) continue;
          const z = YER[ad];
          g += `<circle cx="${z.c[0]}" cy="${z.c[1]}" r="6" style="fill:none;stroke:${S.renk('muted')};stroke-width:1.4;stroke-dasharray:3 3"/>`;
        }
        for (const ad of secili) {
          const z = YER[ad], r = z.r * puls;
          g += S.cizgi([z.n, z.c], { renk: 'crit', w: z.r * 1.1 });
          g += S.daire(z.c[0], z.c[1], r, { dolgu: 'crit-soft', renk: 'crit', w: 2.4 });
          g += elips(S, z.c[0] - r * 0.3, z.c[1] - r * 0.3, r * 0.28, r * 0.2, 'paper', 'none', 0, ';opacity:.6');
          g += `<circle cx="${z.c[0]}" cy="${z.c[1]}" r="${(z.r + 9).toFixed(1)}" style="fill:none;stroke:${S.renk('accent')};stroke-width:2;stroke-dasharray:5 4"/>`;
        }
        let s = `<g transform="translate(${tx} ${ty}) scale(${k})">${g}</g>`;
        const et = [ ['ACA', 170, 34, 'end'], ['ACoA', 176, 92, 'end'], ['ACM', 104, 128, 'middle'], ['ACI', 272, 172, 'start'],
          ['ACoP', 262, 202, 'start'], ['ACP', 50, 304, 'middle'], ['ACS', 314, 306, 'start'], ['Basilar', 212, 318, 'start'], ['III', 120, 196, 'end'] ];
        for (const [ad, x, y, a] of et) { const [X, Y] = T(x, y); s += S.t(X, Y, ad, { a, c: 'k b', renk: ad === 'III' ? 'warn' : 'ink' }); }
        if (!S.dar) {
          s += S.t(16, 40, '↑ anterior (frontal)', { c: 'k m' }) + S.t(16, 380, '↓ posterior (occipital)', { c: 'k m' });
        }
        return s;
      },
      metin: (p) => METIN[p.y]
    });
  };

  /* ---------- 6) SAK dereceleri: WFNS haritası + Fisher BT kesiti ---------- */
  VIZ.kl08b_olcek = (el) => {
    const alan = document.createElement('div'), dugmeler = document.createElement('div');
    dugmeler.className = 'kl08b-secim';
    dugmeler.setAttribute('role', 'group');
    dugmeler.setAttribute('aria-label', 'Escala de HSA');
    el.replaceChildren(dugmeler, alan);
    const RENK = { I: 'ok', II: 'basic', III: 'warn', IV: 'clin', V: 'crit' };
    const wfns = (g, md) => g === 15 ? (md === 'var' ? null : 'I') : g >= 13 ? (md === 'var' ? 'III' : 'II') : g >= 7 ? 'IV' : 'V';
    const ROMA = ['I', 'II', 'III', 'IV', 'V'];
    const kur = {
      WFNS: (k) => SEKIL.sahne(k, {
        vb: [640, 226], vbDar: [360, 236], baslik: 'WFNS: grado según el GCS y el déficit motor',
        param: [{ id: 'g', ad: 'GCS', min: 3, max: 15, adim: 1, deger: 14 }],
        secenek: { id: 'md', ad: 'Déficit motor', liste: [{ d: 'no', ad: 'Sin déficit motor' }, { d: 'var', ad: 'Con déficit motor' }] },
        ciz(S, t, p) {
          const dar = S.dar, x0 = dar ? 12 : 128, x1 = dar ? 348 : 624, cw = (x1 - x0) / 13;
          const X = (g) => x0 + (15 - g) * cw;
          const satir = dar ? [ ['no', 'Sin déficit', 76], ['var', 'Con déficit', 140] ] : [ ['no', 'Sin déficit', 66], ['var', 'Con déficit', 122] ];
          let s = '';
          for (const [md, ad, y] of satir) {
            s += dar ? S.t(x0, y - 8, ad, { c: 'k b' }) : S.t(x0 - 12, y + 25, ad, { a: 'end', c: 'k b' });
            let g = 15;
            while (g >= 3) {
              const d = wfns(g, md); let son = g;
              while (son - 1 >= 3 && wfns(son - 1, md) === d) son--;
              const xa = X(g) + 1, xb = X(son) + cw - 1;
              s += d ? S.kutu(xa, y, xb - xa, 40, { r: 6, dolgu: RENK[d] + '-soft', renk: RENK[d] })
                + S.t((xa + xb) / 2, y + 26, d, { a: 'middle', c: 'b' })
                : S.kutu(xa, y, xb - xa, 40, { r: 6, dolgu: 'paper', renk: 'line', kesik: true }) + S.t((xa + xb) / 2, y + 25, '—', { a: 'middle', c: 'k m' });
              g = son - 1;
            }
            if (md === p.md) s += S.kutu(X(p.g) - 1, y - 4, cw + 2, 48, { r: 7, dolgu: 'none', renk: 'accent', w: 3 });
          }
          const yA = satir[1][2] + 64;
          for (let g = 15; g >= 3; g--) s += S.t(X(g) + cw / 2, yA, String(g), { a: 'middle', c: g === p.g ? 'k b' : 'k m', renk: g === p.g ? 'accent' : null });
          s += S.t(dar ? x0 : x0 - 12, yA, dar ? '' : 'GCS', { a: 'end', c: 'k b' });
          const d = wfns(p.g, p.md);
          s += S.rozet(dar ? 180 : 376, 24, d ? 'WFNS ' + d : 'No definido en la tabla', { dolgu: d ? RENK[d] + '-soft' : 'paper', renk: d ? RENK[d] : 'line' });
          return s;
        },
        metin(p) {
          const d = wfns(p.g, p.md), not = ' El criterio de déficit motor excluye las neuropatías craneales e incluye la disfasia. [[K7 s. 1131]]';
          if (!d) return 'En la tabla WFNS del libro, el GCS 15 se define como grado I solo cuando no hay déficit motor. [[K7 s. 1131]]' + not;
          return '<b>WFNS ' + d + '.</b> ' + KL08B_OLCEK.WFNS[ROMA.indexOf(d)][1] + not;
        }
      }),
      Fisher: (k) => SEKIL.sahne(k, {
        vb: [640, 330], vbDar: [360, 424], baslik: 'Fisher: cantidad y localización de la sangre subaracnoidea en la TC',
        secenek: { id: 'f', ad: 'Grado de Fisher', liste: KL08B_OLCEK.Fisher.map(([d], i) => ({ d: String(i), ad: 'Grado ' + d })) },
        ciz(S, t, p) {
          const f = +p.f, dar = S.dar, k2 = dar ? 0.95 : 1, tx = dar ? 37 : 40, ty = dar ? 0 : 2;
          const ay = (pts) => pts.map(([x, y]) => [300 - x, y]);
          const syl = [ [124, 134], [96, 122], [62, 116], [30, 124] ];
          const supra = [ [150, 112], [172, 124], [180, 140], [166, 156], [134, 156], [120, 140], [128, 124] ];
          let g = elips(S, 150, 165, 132, 156, 'paper', 'muted', 9);
          g += elips(S, 150, 165, 124, 148, 'basic-soft', 'none', 0);
          g += yol(S, S.d([ [150, 20], [150, 108] ]), 'none', 'paper', 4);
          g += yol(S, puruz(syl), 'none', 'paper', 5) + yol(S, puruz(ay(syl)), 'none', 'paper', 5);
          g += yol(S, puruz(supra, true), 'paper', 'none', 0);
          g += elips(S, 150, 202, 46, 36, 'paper', 'none', 0);
          g += yol(S, puruz([ [150, 178], [176, 184], [184, 204], [170, 224], [150, 230], [130, 224], [116, 204], [124, 184] ], true), 'basic-soft', 'basic', 1.2);
          g += elips(S, 150, 244, 14, 6, 'paper', 'none', 0);
          for (const x of [88, 212]) g += elips(S, x, 192, 8, 15, 'paper', 'none', 0);
          if (f > 0) {
            const w = f === 2 ? 6 : 2, ek = f === 3 ? ';opacity:.8' : '';
            g += S.cizgi([ [150, 22], [150, 108] ], { renk: 'crit', w }).replace('"/>', ek + '"/>');
            g += yol(S, puruz(syl), 'none', 'crit', w, ek) + yol(S, puruz(ay(syl)), 'none', 'crit', w, ek);
            g += yol(S, puruz(supra, true), 'none', 'crit', w, ek);
            g += elips(S, 150, 202, 46, 36, 'none', 'crit', w, ek);
          }
          if (f === 2) g += yol(S, puruz([ [52, 106], [84, 108], [94, 122], [76, 134], [50, 128] ], true), 'crit', 'crit', 1.5);
          if (f === 3) {
            for (const x of [88, 212]) g += elips(S, x, 192, 8, 15, 'crit', 'crit', 1);
            g += elips(S, 202, 72, 28, 22, 'warn-soft', 'none', 0) + elips(S, 202, 72, 20, 15, 'crit', 'crit', 1.2);
          }
          let s = `<g transform="translate(${tx} ${ty}) scale(${k2})">${g}</g>`;
          // dikey kan tabakası kalınlığı (8 px = 1 mm, şematik)
          const kal = [0, 6, 18, 6][f], cx = dar ? 180 : 510, y0 = dar ? 342 : 70, y1 = dar ? 392 : 220, bosluk = 26;
          s += S.t(cx, y0 - 12, 'Capa vertical de sangre', { a: 'middle', c: 'k b' });
          s += S.kutu(cx - bosluk / 2 - 70, y0, 70, y1 - y0, { r: 6, dolgu: 'basic-soft', renk: 'basic' });
          s += S.kutu(cx + bosluk / 2, y0, 70, y1 - y0, { r: 6, dolgu: 'basic-soft', renk: 'basic' });
          if (kal) s += S.kutu(cx - kal / 2, y0 + 2, kal, y1 - y0 - 4, { r: 2, dolgu: 'crit', renk: 'crit', w: 1 });
          const rx = dar ? cx + bosluk / 2 + 80 : cx - 4, ry = dar ? y0 + 10 : y1 + 18;
          s += S.cizgi([ [rx, ry - 4], [rx, ry], [rx + 8, ry], [rx + 8, ry - 4] ], { renk: 'ink', w: 1.5 }) + S.t(rx + 12, ry + 1, '1 mm', { c: 'k' });
          const et = ['sin sangre', '≤1 mm, difusa', '>1 mm o coágulo focal', 'coágulo intraventricular / parenquimatoso'][f];
          s += S.t(cx, dar ? y1 + 22 : y1 + 48, et, { a: 'middle', c: 'k b', renk: f ? 'crit' : 'muted' });
          return s;
        },
        metin: (p) => '<b>Fisher ' + KL08B_OLCEK.Fisher[+p.f][0] + '.</b> ' + KL08B_OLCEK.Fisher[+p.f][1] + ' El grado de Fisher es el mejor indicador de la probabilidad de vasoespasmo y del desenlace. [[K7 s. 1130]]'
      })
    };
    let kapat;
    function sec(ad) {
      if (kapat) kapat();
      const sahne = document.createElement('div');
      alan.replaceChildren(sahne);
      for (const btn of dugmeler.children) btn.setAttribute('aria-pressed', String(btn.textContent === ad));
      kapat = kur[ad](sahne);
    }
    for (const ad of Object.keys(kur)) {
      const btn = document.createElement('button');
      btn.type = 'button'; btn.textContent = ad; btn.className = 'btn ghost';
      btn.addEventListener('click', () => sec(ad));
      dugmeler.append(btn);
    }
    sec('WFNS');
    return () => kapat();
  };

  /* ---------- 7) Vazospazm: daralan MCA, TKD hızı, Lindegaard, doku PO₂ ---------- */
  VIZ.kl08b_iskemi = (el) => SEKIL.sahne(el, {
    vb: [640, 364], vbDar: [360, 530], hareket: true, baslik: 'Estrechamiento vascular en el vasoespasmo, velocidad Doppler transcraneal y oxígeno tisular',
    param: [{ id: 'd', ad: 'Estrechamiento vascular por espasmo', min: 0, max: 55, adim: 5, deger: 30, birim: '%' }],
    ciz(S, t, p) {
      const dar = S.dar, d = p.d / 100, V = 60 / ((1 - d) * (1 - d)), LR = V / 50, PO = Math.max(8, 32 - 0.5 * Math.max(0, p.d - 15));
      const vp = dar ? { x0: 16, x1: 344, yc: 76 } : { x0: 24, x1: 320, yc: 88 };
      const R = 24, mx = (vp.x0 + vp.x1) / 2, sig = (vp.x1 - vp.x0) * 0.16, N = 60;
      const xs = Array.from({ length: N + 1 }, (_, i) => vp.x0 + (vp.x1 - vp.x0) * i / N);
      const bump = (x) => Math.exp(-(((x - mx) / sig) ** 2));
      const r = (x) => R * (1 - d * bump(x)), wt = (x) => 5 + 12 * d * bump(x);
      const ust = xs.map((x) => [x, vp.yc - r(x)]), alt = xs.map((x) => [x, vp.yc + r(x)]);
      const ustD = xs.map((x) => [x, vp.yc - r(x) - wt(x)]), altD = xs.map((x) => [x, vp.yc + r(x) + wt(x)]);
      let s = S.t(vp.x0, vp.yc - R - 26, 'Arteria cerebral media (ACM)', { c: 'k b' });
      s += yol(S, S.d(ustD.concat(ust.slice().reverse())) + 'Z', 'crit', 'crit', 1);
      s += yol(S, S.d(alt.concat(altD.slice().reverse())) + 'Z', 'crit', 'crit', 1);
      s += yol(S, S.d(ust.concat(alt.slice().reverse())) + 'Z', 'crit-soft', 'none', 0);
      // akım hızı ∝ 1/r²: kan hücreleri daralmada hızlanır
      const T = [0];
      for (let i = 1; i <= N; i++) T.push(T[i - 1] + r(xs[i]) ** 2);
      const n = 14;
      for (let k = 0; k < n; k++) {
        const u = ((t * 0.3 + k / n) % 1) * T[N];
        let i = 1; while (i < N && T[i] < u) i++;
        const x = xs[i - 1] + (xs[i] - xs[i - 1]) * (u - T[i - 1]) / (T[i] - T[i - 1] || 1);
        const y = vp.yc + r(x) * [-0.5, 0, 0.5][k % 3];
        s += S.daire(x, y, 3.4, { dolgu: 'paper', renk: 'crit', w: 1.4 });
      }
      s += S.t(mx, vp.yc + R + 34, p.d ? 'espasmo · luz −%' + p.d : 'luz normal', { a: 'middle', c: 'k b', renk: p.d ? 'crit' : 'muted' });
      // TKD spektral zarfı
      const dp = dar ? { x0: 48, x1: 344, y0: 172, y1: 286 } : { x0: 372, x1: 624, y0: 34, y1: 150 };
      const Yv = (v) => dp.y1 - (Math.min(300, v) / 300) * (dp.y1 - dp.y0);
      s += S.t(dp.x0, dp.y0 - 10, 'Velocidad DTC (cm/s)', { c: 'k b' });
      s += S.cizgi([ [dp.x0, dp.y1], [dp.x1, dp.y1] ], { renk: 'line', w: 1.2 });
      s += S.cizgi([ [dp.x0, Yv(100)], [dp.x1, Yv(100)] ], { renk: 'line', w: 1, kesik: true }) + S.t(dp.x0 - 5, Yv(100) + 4, '100', { a: 'end', c: 'k m' });
      s += S.cizgi([ [dp.x0, Yv(200)], [dp.x1, Yv(200)] ], { renk: 'crit', w: 1.4, kesik: true }) + S.t(dp.x0 - 5, Yv(200) + 4, '200', { a: 'end', c: 'k b', renk: 'crit' });
      s += S.t(dp.x0 - 5, dp.y1 + 4, '0', { a: 'end', c: 'k m' });
      const M = 120, zarf = [];
      for (let i = 0; i <= M; i++) { const tau = t - 3 + 3 * i / M; zarf.push([dp.x0 + (dp.x1 - dp.x0) * i / M, Yv(V * (0.42 + 0.58 * nabiz(faz(tau, 75))))]); }
      s += yol(S, S.d([ [dp.x0, dp.y1] ].concat(zarf, [ [dp.x1, dp.y1] ])) + 'Z', 'accent-soft', 'none', 0);
      s += S.cizgi(zarf, { renk: 'accent', w: 2 });
      // ölçüm çubukları
      const sat = [
        { ad: 'Vel. ACM', v: V, max: 300, esik: 200, kotu: V > 200, yaz: Math.round(V) + ' cm/s' },
        { ad: 'Lindegaard (ACM/ACI)', v: LR, max: 6, esik: 3, kotu: LR > 3, yaz: LR.toFixed(1).replace('.', ',') },
        { ad: 'PO₂ tisular cerebral', v: PO, max: 40, esik: 20, kotu: PO < 20, yaz: Math.round(PO) + ' mmHg' }
      ];
      sat.forEach((b, i) => {
        const y = dar ? 318 + i * 44 : 190 + i * 32, bx0 = dar ? 12 : 214, bx1 = dar ? 348 : 520, by = dar ? y + 8 : y - 11, bh = 14;
        if (dar) s += S.t(bx0, y, b.ad + ': ' + b.yaz, { c: 'k b', renk: b.kotu ? 'crit' : 'ink' });
        else s += S.t(24, y, b.ad, { c: 'k b' }) + S.t(532, y, b.yaz, { c: 'b', renk: b.kotu ? 'crit' : 'ink' });
        const bw = bx1 - bx0, tx = bx0 + bw * b.esik / b.max;
        s += S.kutu(bx0, by, bw, bh, { r: bh / 2, dolgu: 'paper', renk: 'line' });
        s += S.kutu(bx0, by, Math.max(bh, bw * Math.min(1, b.v / b.max)), bh, { r: bh / 2, dolgu: b.kotu ? 'crit' : 'ok', renk: b.kotu ? 'crit' : 'ok' });
        s += S.cizgi([ [tx, by - 5], [tx, by + bh + 5] ], { renk: 'ink', w: 2.2 });
      });
      // zaman çizelgesi: SAK sonrası gün
      const tl = dar ? { x0: 24, x1: 336, y: 466 } : { x0: 40, x1: 600, y: 300 };
      const Xd = (g) => tl.x0 + (tl.x1 - tl.x0) * g / 21;
      s += S.cizgi([ [tl.x0, tl.y + 20], [tl.x1, tl.y + 20] ], { renk: 'muted', w: 1.4 });
      s += S.kutu(Xd(4), tl.y, Xd(14) - Xd(4), 20, { r: 5, dolgu: 'warn-soft', renk: 'warn' });
      s += S.t((Xd(4) + Xd(14)) / 2, tl.y + 15, dar ? 'ICT ≈ 30%' : 'isquemia cerebral tardía ≈ 30%', { a: 'middle', c: 'k b' });
      for (const g of [0, 4, 14, 21]) s += S.cizgi([ [Xd(g), tl.y + 20], [Xd(g), tl.y + 25] ], { renk: 'muted', w: 1.4 }) + S.t(Xd(g), tl.y + 40, String(g), { a: 'middle', c: 'k m' });
      s += S.t(tl.x1, tl.y + 56, 'Día tras la HSA', { a: 'end', c: 'k m' });
      return s;
    },
    metin(p) {
      const d = p.d / 100, V = 60 / ((1 - d) * (1 - d)), LR = V / 50, PO = Math.max(8, 32 - 0.5 * Math.max(0, p.d - 15));
      let m = 'La isquemia cerebral tardía se desarrolla en el 30% de los pacientes, generalmente los días 4–14. [[K7 s. 1131]] El Doppler transcraneal y la monitorización del oxígeno del tejido cerebral pueden orientar el tratamiento del vasoespasmo. [[K7 s. 1132]]';
      if (V > 200) m += ' Velocidad de flujo superior a 200 cm/s: espasmo grave. [[K7 s. 1132]]';
      if (LR > 3) m += ' Índice de Lindegaard (velocidad en la ACM/carótida cervical) superior a 3: espasmo grave. [[K7 s. 1132]]';
      if (PO < 20) m += ' PO₂ tisular inferior a 20 mmHg: preocupante. [[K7 s. 1132]]';
      if (V > 200 || LR > 3) m += ' Si la respuesta al nimodipino en el vasoespasmo sintomático es insuficiente, se añaden expansión de volumen e hipertensión inducida. [[K7 s. 1132]] ' + KL08B_DALLAR.iskemi[2][3];
      return m;
    }
  });

  /* ---------- 8) Anevrizma kesesinde basınç farkı: koil, dura kapalı, dura açık ---------- */
  VIZ.kl08b_girisim = (el) => SEKIL.sahne(el, {
    vb: [640, 316], vbDar: [360, 382], hareket: true, baslik: 'Sobre el saco aneurismático actúan la presión arterial desde el interior y la PIC desde el exterior',
    secenek: { id: 'd', ad: 'Fase', liste: [{ d: 'koil', ad: 'Espirales (endovascular)' }, { d: 'kapali', ad: 'Duramadre cerrada' }, { d: 'acik', ad: 'Duramadre abierta · clip' }] },
    param: [{ id: 'oab', ad: 'Presión arterial media', min: 50, max: 110, adim: 5, deger: 90, birim: 'mmHg' },
      { id: 'ikb', ad: 'PIC', min: 0, max: 30, adim: 1, deger: 15, birim: 'mmHg' }],
    ciz(S, t, p) {
      const dar = S.dar, ik = p.d === 'acik' ? 0 : p.ikb, tm = p.oab - ik, k = dar ? 0.8 : 1, tx = dar ? 4 : 8, ty = dar ? 0 : 4;
      const puls = 1 + 0.03 * Math.pow(Math.max(0, Math.sin(2 * Math.PI * t * 1.1)), 3);
      const R = 46 * (1 + (tm - 60) * 0.004) * puls, nx = 220, ay = 250, ar = 18, cy = ay - ar - R * 0.92;
      const gergin = false;
      let g = '';
      if (p.d !== 'koil') {
        g += yol(S, puruz([ [40, 226], [52, 130], [110, 62], [220, 36], [330, 62], [388, 130], [400, 226] ], true), 'basic-soft', 'none', 0, ';opacity:.7');
        if (p.d === 'kapali') g += yol(S, puruz([ [30, 52], [220, 14], [410, 52] ]), 'none', 'ink', 3);
        else { g += yol(S, puruz([ [30, 52], [90, 30], [140, 20] ]), 'none', 'ink', 3) + yol(S, puruz([ [300, 20], [350, 30], [410, 52] ]), 'none', 'ink', 3); }
        g += S.t(410, 70, p.d === 'kapali' ? 'duramadre cerrada' : 'duramadre abierta', { a: 'end', c: 'k b' });
        for (let i = 0; i < 6; i++) {
          const a = Math.PI * (1.05 + 0.9 * i / 5), L = 6 + ik * 0.8, r0 = R + 14 + L;
          g += S.ok([ [nx + r0 * Math.cos(a), cy + r0 * Math.sin(a)], [nx + (R + 10) * Math.cos(a), cy + (R + 10) * Math.sin(a)] ], { renk: 'basic', w: 2.4 });
        }
      }
      g += boru(S, `M10 ${ay}L430 ${ay}`, 'crit', 2 * ar + 6);
      g += yol(S, `M${nx - 16} ${ay - ar + 1}L${nx - 11} ${cy + R * 0.7}L${nx + 11} ${cy + R * 0.7}L${nx + 16} ${ay - ar + 1}Z`, 'crit-soft', 'none', 0);
      g += S.cizgi([ [nx - 16, ay - ar + 1], [nx - 11, cy + R * 0.75] ], { renk: 'crit', w: 2.4 }) + S.cizgi([ [nx + 16, ay - ar + 1], [nx + 11, cy + R * 0.75] ], { renk: 'crit', w: 2.4 });
      g += S.daire(nx, cy, R, { dolgu: 'crit-soft', renk: gergin ? 'warn' : 'crit', w: gergin ? 4 : 2.6 });
      for (let i = 0; i < 6; i++) {
        const a = Math.PI * 2 * i / 6 - Math.PI / 2, L = p.oab * 0.25;
        g += S.ok([ [nx + 6 * Math.cos(a), cy + 6 * Math.sin(a)], [nx + Math.min(R - 6, 6 + L) * Math.cos(a), cy + Math.min(R - 6, 6 + L) * Math.sin(a)] ], { renk: 'crit', w: 2 });
      }
      if (p.d === 'koil') {
        g += S.cizgi([ [10, ay], [nx - 40, ay], [nx - 8, ay - ar + 4], [nx, cy + R * 0.45] ], { renk: 'ink', w: 2.4 });
        const m = Math.min(46, 10 + Math.floor(t * 7)), pts = [];
        for (let i = 0; i < m; i++) { const a = i * 0.95, rr = R * 0.66 * (0.35 + 0.65 * ((i * 37) % 11) / 11); pts.push([nx + rr * Math.cos(a), cy + rr * Math.sin(a)]); }
        if (pts.length > 2) g += yol(S, puruz(pts), 'none', 'muted', 1.8);
      }
      if (p.d === 'acik') {
        const yy = ay - ar - 10;
        g += S.kutu(nx - 36, yy - 5, 72, 7, { r: 3, dolgu: 'muted', renk: 'ink', w: 1.2 }) + S.kutu(nx - 36, yy + 3, 72, 7, { r: 3, dolgu: 'muted', renk: 'ink', w: 1.2 });
        g += S.cizgi([ [nx + 36, yy + 2], [nx + 80, yy - 30] ], { renk: 'ink', w: 3 });
      }
      g += S.t(24, ay - ar - 10, 'arteria principal', { c: 'k b' }) + S.t(nx + R + 10, cy - R * 0.6, 'saco', { c: 'k b' });
      let s = `<g transform="translate(${tx} ${ty}) scale(${k})">${g}</g>`;
      const cip = { koil: 'Heparina · TCA objetivo · protamina', kapali: 'Evitar un descenso rápido de la PIC', acik: 'Manitol · hipotensión controlada' }[p.d];
      s += S.rozet(tx + k * 220, dar ? 236 : 302, cip, { dolgu: 'clin-soft', renk: 'clin' });
      const bar = [ ['PAM', p.oab, 'crit'], ['PIC', ik, 'basic'], ['Diferencia', tm, gergin ? 'warn' : 'accent'] ];
      if (!dar) {
        s += S.t(552, 30, 'Presión (mmHg)', { a: 'middle', c: 'k b' });
        bar.forEach(([ad, v, r], i) => {
          const x = 488 + i * 50, h = Math.max(0, v) / 120 * 210;
          s += S.kutu(x, 270 - h, 34, Math.max(2, h), { r: 4, dolgu: r + '-soft', renk: r, w: 2 });
          s += S.t(x + 17, 262 - h, String(v), { a: 'middle', c: 'k b' }) + S.t(x + 17, 290, ad, { a: 'middle', c: 'k b' });
        });
        s += S.cizgi([ [478, 270], [632, 270] ], { renk: 'muted', w: 1.2 });
      } else {
        bar.forEach(([ad, v, r], i) => {
          const y = 266 + i * 36, w = Math.max(0, v) / 120 * 240;
          s += S.t(12, y + 13, ad, { c: 'k b' });
          s += S.kutu(60, y, Math.max(2, w), 18, { r: 4, dolgu: r + '-soft', renk: r, w: 2 });
          s += S.t(68 + w, y + 14, v + ' mmHg', { c: 'k b' });
        });
      }
      return s;
    },
    metin(p) {
      const D = KL08B_DALLAR.girisim, tm = p.oab - (p.d === 'acik' ? 0 : p.ikb);
      const oku = ' La diferencia de la figura (PAM − PIC) es de ' + tm + ' mmHg; reducir la presión arterial media disminuye la tensión transmural en la pared del aneurisma. [[K7 s. 1133–1134]]';
      if (p.d === 'koil') return D[0][3] + ' En la sala de neurorradiología, el equipo también debe estar preparado para monitorizar y modificar la presión como en la cirugía abierta. [[K7 s. 1133]]' + oku;
      if (p.d === 'kapali') return D[1][3] + oku;
      return D[2][3] + ' Al abrir la duramadre desaparece el taponamiento externo; en la figura la PIC se toma como 0. [[K7 s. 1133]] La hipotensión controlada facilita el clipaje; ante una rotura no deseada, el cirujano puede solicitar hipotensión transitoria y la monitorización neurofisiológica durante el clipaje puede mostrar isquemia. [[K7 s. 1134]]' + oku;
    }
  });

  /* ---------- 9) AVM: besleyici arter → nidus → drenaj veni ---------- */
  VIZ.kl08b_avm = (el) => SEKIL.sahne(el, {
    vb: [640, 332], vbDar: [360, 300], hareket: true, baslik: 'En la MAV: arteria nutricia, nido y vena de drenaje; fases del tratamiento',
    secenek: { id: 'a', ad: 'Fase', liste: [{ d: 'akim', ad: 'Flujo de shunt' }, { d: 'emb', ad: 'Embolización' }, { d: 'rez', ad: 'Resección' }, { d: 'uyan', ad: 'Despertar' }] },
    ciz(S, t, p) {
      const dar = S.dar, k = dar ? 0.86 : 1, tx = dar ? 8 : 120, ty = dar ? 4 : 8;
      const F1 = [ [0, 70], [60, 78], [120, 100], [170, 128] ], F2 = [ [0, 210], [70, 204], [130, 180], [172, 166] ];
      const N1 = [ [70, 204], [110, 236], [160, 262], [222, 272] ], V = [ [250, 140], [300, 112], [350, 86], [400, 76] ];
      const yok = p.a === 'rez' || p.a === 'uyan';
      let g = yol(S, puruz([ [6, 20], [200, 6], [394, 24], [398, 290], [200, 298], [4, 290] ], true), 'basic-soft', 'none', 0, ';opacity:.35');
      const sis = p.a === 'uyan' ? 1 + 0.06 * Math.sin(t * 2.4) : 1;
      if (p.a === 'uyan') g += elips(S, 236, 210, 120 * sis, 82 * sis, 'warn-soft', 'warn', 1.5, ';stroke-dasharray:6 5');
      g += elips(S, 262, 268, 56, 22, 'basic-soft', 'basic', 1.2);
      for (let i = 0; i < 3; i++) g += yol(S, puruz([ [214 + i * 15, 262], [220 + i * 15, 272], [226 + i * 15, 264] ]), 'none', 'crit', 1.2, ';opacity:.6');
      g += boru(S, puruz(F1), 'crit', 13) + boru(S, puruz(F2), 'crit', 12) + boru(S, puruz(N1), 'crit', 8);
      g += boru(S, puruz(V), 'basic', yok ? 10 : 18);
      // nidus: iç içe geçmiş arteriyovenöz kıvrımlar
      let nid = '';
      for (let j = 0; j < 9; j++) {
        const cx = 212 + 26 * Math.cos(j * 0.9), cyy = 148 + 22 * Math.sin(j * 1.3), rr = 11 + (j % 3) * 3;
        const pts = Array.from({ length: 5 }, (_, i) => [cx + rr * Math.cos(i * 1.257 + j), cyy + rr * 0.8 * Math.sin(i * 1.257 + j)]);
        nid += yol(S, puruz(pts, true), 'none', j % 3 === 2 ? 'basic' : 'crit', 3.2);
      }
      g += yok ? `<g style="opacity:.25">${nid}</g>` + elips(S, 212, 148, 50, 42, 'none', 'ink', 1.6, ';stroke-dasharray:5 4') : nid;
      if (p.a === 'emb') {
        g += S.cizgi([ [0, 74], [60, 82], [118, 103] ], { renk: 'ink', w: 2 });
        g += yol(S, puruz([ [118, 100], [170, 128], [198, 140] ]), 'none', 'muted', 10);
        const e = S.boyunca(N1, (t * 0.18) % 1);
        g += S.daire(e[0], e[1], 5, { dolgu: 'muted', renk: 'ink', w: 1.4 });
        g += S.t(232, 250, 'embolia no deseada', { c: 'k b', renk: 'crit' });
      }
      if (yok) {
        for (const [x, y, a] of [ [166, 126, 30], [168, 164, -30], [254, 138, -30] ]) g += `<rect x="${x - 9}" y="${y - 3}" width="18" height="6" rx="2" transform="rotate(${a} ${x} ${y})" style="fill:${S.renk('muted')};stroke:${S.renk('ink')};stroke-width:1"/>`;
        if (p.a === 'rez') for (const [x, y] of [ [200, 196], [222, 206], [184, 214] ]) g += yol(S, `M${x} ${y - 9}C${x + 6} ${y - 1} ${x + 6} ${y + 5} ${x} ${y + 5}C${x - 6} ${y + 5} ${x - 6} ${y - 1} ${x} ${y - 9}Z`, 'crit', 'crit', 1);
      } else {
        g += S.akis(F1.concat([ [212, 148] ], V), t, { renk: 'crit', n: p.a === 'emb' ? 0 : 6, hiz: 0.5 });
        g += S.akis(F2.concat([ [212, 148] ], V), t, { renk: 'crit', n: 6, hiz: 0.5 });
      }
      g += S.akis(N1, t, { renk: 'crit', n: p.a === 'uyan' ? 6 : 3, hiz: p.a === 'uyan' ? 0.32 : 0.14, r: 3.4 });
      g += S.t(4, 58, 'arterias nutricias', { c: 'k b' }) + S.t(212, yok ? 98 : 106, yok ? 'nido extirpado' : 'nidus', { a: 'middle', c: 'k b' });
      g += S.t(396, 60, 'vena de drenaje', { a: 'end', c: 'k b', renk: 'basic' }) + S.t(292, 273, 'cerebro normal', { a: 'middle', c: 'k b' });
      let s = `<g transform="translate(${tx} ${ty}) scale(${k})">${g}</g>`;
      const cip = { akim: 'Flujo alto · resistencia baja', emb: 'Espirales · adhesivo · balón', rez: 'Pérdida de sangre · varias cánulas de gran calibre', uyan: 'Hiperemia, tumefacción · β-bloqueante' }[p.a];
      s += S.rozet(dar ? 180 : 320, dar ? 284 : 318, cip, { dolgu: 'clin-soft', renk: 'clin' });
      return s;
    },
    metin(p) {
      const D = KL08B_DALLAR.avm;
      if (p.a === 'akim') return 'La MAV es un trastorno del desarrollo que forma fístulas arteriovenosas y que suele crecer con el tiempo; causa hemorragia intracerebral más que hemorragia subaracnoidea. [[K7 s. 1134]] El flujo sanguíneo alto con resistencia vascular baja raramente puede provocar insuficiencia cardiaca de alto gasto. [[K7 s. 1134]]';
      if (p.a === 'emb') return D[0][3] + ' Los riesgos son la embolización no deseada de arterias que irrigan cerebro normal y la embolia sistémica o pulmonar. [[K7 s. 1134]]';
      if (p.a === 'rez') return D[1][3];
      return 'Tras la resección pueden aparecer hiperemia y tumefacción en el cerebro normal restante, probablemente por una alteración de la autorregulación. [[K7 s. 1134–1135]] ' + D[2][3];
    }
  });

  /* ---------- 10) Akut iskemik inme: trombektomi ve sistolik basınç hedefi ---------- */
  VIZ.kl08b_inme = (el) => SEKIL.sahne(el, {
    vb: [640, 360], vbDar: [360, 452], hareket: true, sure: 14, baslik: 'Objetivo de presión sistólica durante la trombectomía según la permeabilidad del vaso',
    secenek: { id: 'd', ad: 'tPA', liste: [{ d: 'evet', ad: 'Con tPA' }, { d: 'hayir', ad: 'Sin tPA' }] },
    ciz(S, t, p) {
      const dar = S.dar, tt = Math.min(14, t), acik = tt >= 9;
      const v = dar ? { x0: 12, x1: 348, yc: 78 } : { x0: 30, x1: 610, yc: 84 };
      const W = v.x1 - v.x0, xb = v.x0 + 0.62 * W, xc0 = v.x0 + 0.45 * W;
      const ana = [ [v.x0, v.yc], [xb, v.yc] ], ust = [ [xb, v.yc], [xb + 0.18 * W, v.yc - 34], [v.x1, v.yc - 48] ], alt = [ [xb, v.yc], [xb + 0.18 * W, v.yc + 34], [v.x1, v.yc + 48] ];
      let s = elips(S, v.x1 - 0.12 * W, v.yc, 0.16 * W, 62, acik ? 'basic-soft' : 'warn-soft', acik ? 'basic' : 'warn', 1.2, ';opacity:.8');
      s += S.t(v.x1 - 0.12 * W, v.yc + 78, acik ? 'perfusión restablecida' : 'zona isquémica', { a: 'middle', c: 'k b', renk: acik ? 'basic' : 'warn' });
      s += boru(S, puruz(ana), 'crit', 30) + boru(S, puruz(ust), 'crit', 20) + boru(S, puruz(alt), 'crit', 20);
      if (!acik) s += yol(S, puruz(ust), 'none', 'paper', 14, ';opacity:.45') + yol(S, puruz(alt), 'none', 'paper', 14, ';opacity:.45');
      const xc = tt < 7 ? xc0 : S.lerp(xc0, v.x0 + 0.1 * W, Math.min(1, (tt - 7) / 2));
      const uc = tt < 5 ? S.lerp(v.x0, xc0 - 30, tt / 5) : xc - 30;
      if (tt < 9.4) s += S.cizgi([ [v.x0, v.yc], [uc, v.yc] ], { renk: 'ink', w: 3 });
      if (tt < 9) {
        s += yol(S, puruz([ [xc - 24, v.yc - 6], [xc - 8, v.yc - 12], [xc + 14, v.yc - 11], [xc + 24, v.yc - 3], [xc + 20, v.yc + 9], [xc, v.yc + 12], [xc - 20, v.yc + 9] ], true), 'crit', 'ink', 1.4);
        s += S.t(xc, v.yc - 26, 'trombo', { a: 'middle', c: 'k b' });
      }
      if (tt >= 5 && tt < 9) {
        const pts = [];
        for (let i = 0; i <= 12; i++) pts.push([xc - 30 + 5 * i, v.yc + (i % 2 ? 9 : -9)]);
        s += S.cizgi(pts, { renk: 'paper', w: 1.6 }) + S.t(xc, v.yc + 34, 'stent recuperador', { a: 'middle', c: 'k b' });
      }
      s += acik ? S.akis(ana.concat(ust.slice(1)), t, { renk: 'crit', n: 6, hiz: 0.4, r: 3.4 }) + S.akis(ana.concat(alt.slice(1)), t, { renk: 'crit', n: 6, hiz: 0.4, r: 3.4 })
        : S.akis([ [v.x0, v.yc], [xc - 28, v.yc] ], t, { renk: 'crit', n: 3, hiz: 0.5, r: 3.4 });
      s += S.t(v.x0, v.yc - 26, 'ACM', { c: 'k b' });
      // grafik
      const gx0 = dar ? 50 : 76, gx1 = dar ? 344 : 610, gy0 = dar ? 196 : 190, gy1 = dar ? 410 : 326;
      const X = (z) => gx0 + z / 14 * (gx1 - gx0), Y = (b) => gy1 - (b - 100) / 120 * (gy1 - gy0), xr = X(9);
      s += S.t(gx0 - 40, gy0 - 14, 'Presión sistólica (mmHg)', { c: 'k b' });
      for (const b of [100, 140, 180, 220]) s += S.cizgi([ [gx0, Y(b)], [gx1, Y(b)] ], { renk: 'line', w: 1, kesik: b !== 100 }) + S.t(gx0 - 6, Y(b) + 4, String(b), { a: 'end', c: 'k m' });
      if (p.d === 'evet') {
        s += S.kutu(gx0, Y(220), xr - gx0, Y(180) - Y(220), { r: 0, dolgu: 'crit-soft', renk: 'none' });
        s += S.cizgi([ [gx0, Y(180)], [xr, Y(180)] ], { renk: 'crit', w: 2.4 }) + S.t(gx0 + 8, Y(180) + 18, '<180 mmHg', { c: 'k b', renk: 'crit' });
      } else {
        const ax = (gx0 + xr) / 2;
        s += S.kutu(gx0, Y(220), xr - gx0, Y(140) - Y(220), { r: 0, dolgu: 'ok-soft', renk: 'none' });
        s += S.ok([ [ax, Y(130)], [ax, Y(200)] ], { renk: 'ok', w: 3 }) + S.t(ax, Y(208), dar ? 'HTA relativa' : 'hipertensión relativa', { a: 'middle', c: 'k b', renk: 'ok' });
      }
      s += S.kutu(xr, Y(220), gx1 - xr, Y(140) - Y(220), { r: 0, dolgu: 'crit-soft', renk: 'none' });
      s += S.cizgi([ [xr, Y(140)], [gx1, Y(140)] ], { renk: 'crit', w: 2.4 }) + S.t(xr + 6, Y(140) + 18, '≤140/90', { c: 'k b', renk: 'crit' });
      s += S.cizgi([ [xr, gy0 - 4], [xr, gy1] ], { renk: 'muted', w: 1.4, kesik: true }) + S.t(xr, gy1 + 18, 'vaso abierto', { a: 'middle', c: 'k b' });
      s += S.cizgi([ [gx0, gy1], [gx1, gy1] ], { renk: 'muted', w: 1.4 });
      s += S.cizgi([ [X(tt), gy0 - 4], [X(tt), gy1] ], { renk: 'accent', w: 2.4 }) + S.daire(X(tt), gy0 - 4, 5, { dolgu: 'accent', renk: 'accent' });
      if (!dar) s += S.t(gx0, gy1 + 18, 'tiempo de intervención →', { c: 'k m' });
      return s;
    },
    metin(p, t) {
      const D = KL08B_DALLAR.inme;
      if (Math.min(14, t) >= 9) return D[2][3];
      return D[p.d === 'evet' ? 0 : 1][3] + ' «El tiempo es cerebro»: el objetivo es revascularizar lo antes posible y los preparativos, como la colocación de un catéter arterial, no deben retrasar el tratamiento endovascular. [[K7 s. 1135]]';
    }
  });
})();
