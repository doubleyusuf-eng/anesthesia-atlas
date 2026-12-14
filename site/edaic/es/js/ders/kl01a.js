(function () {
  'use strict';
  const VIZ = window.VIZ;
  const B = { a: 'middle', c: 'b' };
  const P = (S, d, fill, stroke, w = 2, op = 1, kesik = false) =>
    `<path d="${d}" style="fill:${S.renk(fill)};stroke:${S.renk(stroke)};stroke-width:${w};opacity:${op};stroke-linejoin:round;stroke-linecap:round${kesik ? ';stroke-dasharray:6 4' : ''}"/>`;
  const L = (S, pts, renk, w = 2, kesik = false) => S.cizgi(pts, { renk, w, kesik });
  const C = (S, x, y, r, dolgu, renk, w = 1.6, op = 1) =>
    `<circle cx="${S.f(x)}" cy="${S.f(y)}" r="${S.f(r)}" style="fill:${S.renk(dolgu)};stroke:${S.renk(renk)};stroke-width:${w};opacity:${op}"/>`;
  const bol = (s, n = 15) => {
    if (s.length <= n) return [s];
    const k = s.split(' '); let best = 0, bd = 1e9;
    for (let i = 1; i < k.length; i++) { const d = Math.abs(k.slice(0, i).join(' ').length - k.slice(i).join(' ').length); if (d < bd) { bd = d; best = i; } }
    return [k.slice(0, best).join(' '), k.slice(best).join(' ')];
  };
  const dongu = (t, sure) => { const u = (t % sure) / sure; return u < 0.85 ? u / 0.85 : 1; };
  const yum = u => u * u * (3 - 2 * u);
  const secenek = (id, ad) => ({ id: 'dal', ad, liste: KL01A[id].map(([e], i) => ({ ad: e, d: String(i) })) });

  /* ---------- 1) Değerlendirme karar ağacı: kök eşkenar dörtgen, üç dal ---------- */
  function ikon(S, k, x, y, renk) {
    if (k === 0) return P(S, `M${x} ${y + 12}C${x - 22} ${y - 2} ${x - 12} ${y - 19} ${x} ${y - 8}C${x + 12} ${y - 19} ${x + 22} ${y - 2} ${x} ${y + 12}Z`, 'crit-soft', renk, 2);
    if (k === 1) return L(S, [[x - 17, y - 9], [x + 17, y - 9]], renk, 2.5) + L(S, [[x, y - 9], [x, y + 12]], renk, 2.5) + L(S, [[x - 9, y + 12], [x + 9, y + 12]], renk, 2.5)
      + L(S, [[x - 17, y - 9], [x - 23, y + 3], [x - 11, y + 3], [x - 17, y - 9]], renk, 1.8) + L(S, [[x + 17, y - 9], [x + 11, y + 3], [x + 23, y + 3], [x + 17, y - 9]], renk, 1.8);
    return P(S, `M${x - 18} ${y - 10}C${x - 18} ${y + 8} ${x + 4} ${y + 12} ${x + 15} ${y - 4}`, 'none', renk, 6) + P(S, `M${x + 6} ${y + 6}l9 -12`, 'none', 'clin', 8, 0.9);
  }
  VIZ.kl01a_karar = el => SEKIL.sahne(el, {
    baslik: '¿Cómo cambia el plan según el hallazgo de la valoración?', vb: [560, 300], vbDar: [340, 404], hareket: true, sure: 5,
    secenek: secenek('karar', 'Seleccione la situación clínica'),
    ciz(S, t, p) {
      const sec = Number(p.dal), D = KL01A.karar;
      const kok = (cx, cy) => P(S, `M${cx - 98} ${cy}L${cx} ${cy - 40}L${cx + 98} ${cy}L${cx} ${cy + 40}Z`, 'accent-soft', 'accent', 2)
        + S.t(cx, cy - 3, ['¿Qué cambia', 'el hallazgo en el plan?'], { ...B, c: 'b k', lh: 15 });
      let c = '';
      if (!S.dar) {
        const xs = [96, 280, 464], y0 = 52;
        c += kok(280, y0);
        D.forEach((d, i) => {
          const on = i === sec, x = xs[i], rn = on ? 'accent' : 'muted';
          const yol = i === 1 ? [[280, y0 + 40], [280, 128]] : [[i ? 378 : 182, y0], [x, y0], [x, 128]];
          c += S.ok(yol, { renk: rn, w: on ? 3 : 1.5 }) + (on ? S.akis(yol, t, { renk: 'accent', n: 3, hiz: 0.5 }) : '');
          c += S.t(x, 143, d[0], { a: 'middle', c: 'k m' })
            + S.kutu(x - 82, 150, 164, 52, { renk: on ? 'basic' : 'line', dolgu: on ? 'basic-soft' : 'paper', w: on ? 2.4 : 1.2 })
            + S.t(x, 172, bol(d[1], 16), { ...B, lh: 16 })
            + S.ok([[x, 202], [x, 222]], { renk: rn, w: on ? 3 : 1.5 })
            + S.kutu(x - 82, 224, 164, 66, { renk: on ? 'clin' : 'line', dolgu: on ? 'clin-soft' : 'paper', w: on ? 2.4 : 1.2 })
            + ikon(S, i, x - 52, 257, on ? 'clin' : 'muted') + S.t(x + 18, 252, bol(d[2], 13), { ...B, lh: 16 });
        });
      } else {
        c += kok(170, 44);
        const tr = [[72, 44], [18, 44], [18, 356]];
        c += L(S, tr, 'muted', 1.5);
        D.forEach((d, i) => {
          const on = i === sec, y = 100 + i * 100, rn = on ? 'accent' : 'muted';
          const yol = [[18, y + 36], [30, y + 36]];
          c += S.ok(yol, { renk: rn, w: on ? 3 : 1.5 });
          c += S.kutu(32, y, 142, 72, { renk: on ? 'basic' : 'line', dolgu: on ? 'basic-soft' : 'paper', w: on ? 2.4 : 1.2 })
            + S.t(103, y + 17, d[0], { a: 'middle', c: 'k m' }) + S.t(103, y + 37, bol(d[1], 15), { ...B, lh: 15 })
            + S.ok([[174, y + 36], [192, y + 36]], { renk: rn, w: on ? 3 : 1.5 })
            + S.kutu(194, y, 134, 72, { renk: on ? 'clin' : 'line', dolgu: on ? 'clin-soft' : 'paper', w: on ? 2.4 : 1.2 })
            + ikon(S, i, 216, y + 20, on ? 'clin' : 'muted') + S.t(261, y + 46, bol(d[2], 13), { ...B, lh: 15 });
          if (on) c += S.akis([[18, 44], [18, y + 36], [192, y + 36]], t, { renk: 'accent', n: 4, hiz: 0.3 });
        });
      }
      return c;
    },
    metin: p => KL01A.karar[p.dal][3]
  });

  VIZ.kl01a_karar_res = el => SEKIL.cizim(el, {
    baslik: 'Entrevista y exploración preoperatorias', giris: 'Seleccione un punto numerado para ver la explicación.',
    gorunumler: [{ ad: 'Consulta externa', resim: '../img/klinik/01a-poliklinik.webp', en: 1024, boy: 683,
      noktalar: [[225, 318], [827, 325], [230, 611], [565, 552]].map(([x, y], i) => ({ x, y, ad: KL01A.karar_res[i][0], metin: KL01A.karar_res[i][1] })) }]
  });

  /* ---------- 2) ASA: hasta silüeti ve organ işaretleri ---------- */
  const ASA = [['Ninguna', 'Sano'], ['Leve', 'Sin limitación'], ['Grave', 'Limitación parcial'], ['Grave, amenaza vital constante', 'Incapacitado'], ['Moribundo', 'No se espera supervivencia sin cirugía'], ['Muerte encefálica', 'Para donación de órganos']];
  VIZ.kl01a_asa = el => SEKIL.sahne(el, {
    baslik: 'Clasificación ASA del estado físico según la situación del paciente', vb: [540, 262], vbDar: [340, 412], hareket: true, sure: 4,
    param: [{ id: 'sinif', ad: 'Clase de estado físico', min: 1, max: 6, adim: 1, deger: 2 }],
    secenek: { id: 'zaman', ad: 'Intervención', liste: [{ d: 'elektif', ad: 'Electiva' }, { d: 'acil', ad: 'Urgente' }] },
    ciz(S, t, p) {
      const n = p.sinif, acil = p.zaman === 'acil', cx = S.dar ? 170 : 110, cy = 40;
      const durum = n === 1 ? 'ok' : n === 2 ? 'ok' : n === 3 ? 'warn' : n === 4 ? 'crit' : 'muted';
      const dolgu = n === 6 ? 'chip' : durum + '-soft', kes = n === 5;
      const nabiz = 1 + 0.12 * Math.sin(t * 5);
      let c = '';
      if (n === 4) c += C(S, cx, cy + 105, 92 * nabiz, 'none', 'crit', 2, 0.5);
      if (n === 1) c += C(S, cx, cy + 105, 92, 'none', 'ok', 2, 0.45);
      if (n === 3) c += C(S, cx, cy + 105, 92, 'none', 'warn', 2, 0.45);
      c += L(S, [[cx - 30, cy + 62], [cx - 48, cy + 130]], 'line', 15) + L(S, [[cx + 30, cy + 62], [cx + 48, cy + 130]], 'line', 15)
        + L(S, [[cx - 30, cy + 62], [cx - 48, cy + 130]], dolgu, 11) + L(S, [[cx + 30, cy + 62], [cx + 48, cy + 130]], dolgu, 11);
      c += P(S, `M${cx - 32} ${cy + 190}L${cx - 32} ${cy + 66}Q${cx - 32} ${cy + 44} ${cx - 12} ${cy + 44}L${cx + 12} ${cy + 44}Q${cx + 32} ${cy + 44} ${cx + 32} ${cy + 66}L${cx + 32} ${cy + 190}Z`, dolgu, n === 6 ? 'muted' : 'ink', 2, n === 5 ? 0.6 : 1, kes)
        + C(S, cx, cy + 22, 21, dolgu, n === 6 ? 'muted' : 'ink', 2, n === 5 ? 0.6 : 1);
      const org = [[cx - 12, cy + 72], [cx + 12, cy + 72], [cx - 12, cy + 108], [cx + 12, cy + 108]];
      const say = [0, 0, 1, 2, 4, 4][n - 1];
      org.forEach((o, i) => {
        if (i < say) c += C(S, o[0], o[1], 8 + (n === 4 ? 1.5 * Math.sin(t * 5 + i) : 0), n === 4 || n === 5 ? 'crit-soft' : 'warn-soft', n === 4 || n === 5 ? 'crit' : 'warn', 1.8, n === 5 ? 0.6 : 1);
        else if (n === 6) c += C(S, o[0], o[1], 8, 'ok-soft', 'ok', 1.8);
        else c += C(S, o[0], o[1], 8, 'paper', 'muted', 1.2, 0.5);
      });
      if (n === 6) c += S.akis([[cx + 14, cy + 90], [cx + 70, cy + 70], [cx + 100, cy + 70]], t, { renk: 'ok', n: 3, hiz: 0.5 })
        + S.ok([[cx + 40, cy + 70], [cx + 100, cy + 70]], { renk: 'ok', w: 2 });
      if (acil) {
        const bx = cx + 74, by = cy + 12;
        c += C(S, bx, by, 19, 'crit-soft', 'crit', 2.4) + L(S, [[bx, by], [bx + 11 * Math.sin(t * 6), by - 11 * Math.cos(t * 6)]], 'crit', 2.6) + L(S, [[bx, by], [bx, by - 7]], 'crit', 2.6)
          + S.t(bx + 28, by + 6, 'E', { c: 'b', renk: 'crit' });
      }
      const px = S.dar ? 20 : 240, py = S.dar ? 262 : 52;
      c += S.t(px, py, 'ASA ' + n + (acil ? 'E' : ''), { c: 'b', renk: 'clin' })
        + S.t(px, py + 20, 'Enfermedad sistémica', { c: 'k m' }) + S.t(px, py + 38, bol(ASA[n - 1][0], S.dar ? 36 : 26), { c: 'b', lh: 16 })
        + S.t(px, py + (S.dar ? 74 : 86), 'Función', { c: 'k m' }) + S.t(px, py + (S.dar ? 92 : 104), bol(ASA[n - 1][1], S.dar ? 36 : 26), { c: 'b', lh: 16 });
      const ry = S.dar ? 392 : 240, rx = S.dar ? 40 : 250;
      for (let k = 1; k <= 6; k++) c += C(S, rx + (k - 1) * (S.dar ? 52 : 44), ry, 10, k === n ? 'clin-soft' : 'paper', k === n ? 'clin' : 'line', k === n ? 2.4 : 1.2) + S.t(rx + (k - 1) * (S.dar ? 52 : 44), ry + 4, String(k), { a: 'middle', c: 'k b' });
      return c;
    },
    metin: p => KL01A.asa[p.sinif - 1][3] + (p.zaman === 'acil' ? ' ' + KL01A.asa[6][3] : '')
  });

  /* ---------- 3) Sistem öyküsü: üç sahne (kalp, akciğer, glukoz) ---------- */
  VIZ.kl01a_oyku = el => SEKIL.sahne(el, {
    baslik: 'Hallazgo de la anamnesis y momento de la intervención', vb: [560, 290], vbDar: [340, 392], hareket: true, sure: 6,
    secenek: secenek('oyku', '¿Qué sistema valora?'),
    ciz(S, t, p) {
      const i = Number(p.dal), W = S.w, ph = yum(dongu(t, 6));
      let c = '';
      if (i === 0) {
        const x0 = S.dar ? 24 : 150, x1 = W - (S.dar ? 60 : 96), ls = [S.dar ? 72 : 80, S.dar ? 216 : 184];
        [['Artroplastia de rodilla', 0], ['Resección de cáncer de páncreas', 1]].forEach(([ad, k]) => {
          const y = ls[k], xs = x0 + 22, xe = xs + (x1 - xs - 20) * ph;
          c += (S.dar ? S.t(x0, y - 26, ad, { c: 'b' }) : S.t(12, y - 4, bol(ad, 18), { c: 'b', lh: 16 }));
          c += S.ok([[x0, y + 6], [x1, y + 6]], { renk: 'muted', w: 2 }) + C(S, xs, y + 6, 9, 'basic-soft', 'basic', 2.2)
            + S.t(xs, y + 34, 'Cirugía planificada', { c: 'k m' });
          c += L(S, [[xs, y - 12], [xe, y - 12]], k ? 'crit' : 'warn', 3) + L(S, [[xs, y - 18], [xs, y - 6]], k ? 'crit' : 'warn', 2) + L(S, [[xe, y - 18], [xe, y - 6]], k ? 'crit' : 'warn', 2);
          const rx = x1 + 34, r = k ? 11 + 15 * ph : 10;
          c += C(S, rx, y + 6, r, k ? 'crit-soft' : 'ok-soft', k ? 'crit' : 'ok', 2.2);
          c += k ? S.t(rx, y + 12, '!', { ...B, renk: 'crit' }) : L(S, [[rx - 5, y + 6], [rx - 1, y + 11], [rx + 6, y + 1]], 'ok', 2.5);
          c += S.t(rx, y + (k ? 40 : 30), k ? 'Puede ser mortal' : 'El coste puede ser bajo', { a: S.dar ? 'end' : 'middle', c: 'k b', renk: k ? 'crit' : 'ok' });
        });
      } else if (i === 1) {
        const xa = 28, xb = W - 28, ys = 44, ps = [xa + 4, xa + (xb - xa) * 0.4, xa + (xb - xa) * 0.62, xb - 4];
        c += S.ok([[xa, ys], [xb, ys]], { renk: 'muted', w: 2 });
        [[0, 'Dejar de fumar'], [1, 'Cirugía'], [3, 'Expansión pulmonar']].forEach(([k, ad]) => {
          const al = k === 0 ? 'start' : 'middle';
          c += C(S, ps[k], ys, 8, k === 1 ? 'basic-soft' : 'clin-soft', k === 1 ? 'basic' : 'clin', 2.2) + S.t(ps[k] + (k === 3 ? -(S.dar ? 40 : 10) : 0), ys + 26, bol(ad, S.dar ? 11 : 20), { a: k === 3 ? 'middle' : (k === 0 ? 'start' : 'middle'), c: 'k b', lh: 14 });
        });
        c += L(S, [[ps[0], ys - 16], [ps[1], ys - 16]], 'clin', 2.5) + S.t((ps[0] + ps[1]) / 2, ys - 22, 'varias semanas antes de la cirugía', { a: 'middle', c: 'k' });
        const lx = S.dar ? 90 : 170, ly = S.dar ? 170 : 175, sc = 1 + 0.07 * Math.sin(t * 2.4), ek = S.dar ? 1 : 1.15;
        c += `<g transform="translate(${lx} ${ly}) scale(${S.f(sc * ek)})">` + L(S, [[0, -72], [0, -34]], 'ink', 7) + L(S, [[0, -34], [-26, -20]], 'ink', 4) + L(S, [[0, -34], [26, -20]], 'ink', 4)
          + P(S, 'M-8 -44C-46 -44 -62 -6 -58 40C-56 66 -34 70 -16 58C-8 52 -8 36 -8 -44Z', 'basic-soft', 'basic', 2.2)
          + P(S, 'M8 -44C46 -44 62 -6 58 40C56 66 34 70 16 58C8 52 8 36 8 -44Z', 'basic-soft', 'basic', 2.2) + '</g>';
        const sx = S.dar ? 220 : 400, sy = S.dar ? 118 : 118, h = 120;
        const bp = sy + h - 16 - (h - 36) * (0.5 + 0.5 * Math.sin(t * 2.4));
        c += `<rect x="${sx}" y="${sy}" width="46" height="${h}" rx="9" style="fill:${S.renk('paper')};stroke:${S.renk('clin')};stroke-width:2.2"/>`
          + C(S, sx + 23, bp, 9, 'clin-soft', 'clin', 2) + L(S, [[sx + 6, sy + 24], [sx + 40, sy + 24]], 'line', 1.2) + L(S, [[sx + 6, sy + 64], [sx + 40, sy + 64]], 'line', 1.2)
          + P(S, `M${sx} ${sy + h - 18}C${sx - 30} ${sy + h - 18} ${sx - 40} ${sy + h + 8} ${sx - 70} ${sy + h + 8}`, 'none', 'clin', 5) + C(S, sx - 74, sy + h + 8, 8, 'clin-soft', 'clin', 2)
          + S.t(sx + 23, sy - 10, 'Espirometría incentivada', { a: 'middle', c: 'k b' });
        c += S.t(lx, ly + 84, 'Técnica de expansión pulmonar', { a: 'middle', c: 'k' });
      } else {
        const x0 = 56, x1 = W - 22, y0 = 40, y1 = 190, xe = x0 + (x1 - x0) * 0.72;
        const gl = u => 190 - (190 - 62) * Math.exp(-3 * u) - 0; // u 0..1 zaman
        const yy = u => 70 + (1 - Math.exp(-3.2 * u)) * 112;
        c += `<rect x="${x0}" y="${y0}" width="${xe - x0}" height="${y1 - y0}" style="fill:${S.renk('basic-soft')};opacity:.55"/>`
          + `<rect x="${x0}" y="168" width="${x1 - x0}" height="22" style="fill:${S.renk('ok-soft')};opacity:.9"/>`
          + S.t(x1 - 6, 163, 'Glucemia casi normal', { a: 'end', c: 'k b', renk: 'ok' })
          + L(S, [[x0, y0], [x0, y1], [x1, y1]], 'ink', 2) + S.t(14, 118, 'Glucosa', { a: 'middle', c: 'k', r: -90 }) + S.t((x0 + x1) / 2, 214, 'Tiempo', { a: 'middle', c: 'k' });
        const pts = []; for (let k = 0; k <= 40; k++) { const u = k / 40 * 0.72 / 0.72; pts.push([x0 + (xe - x0) * u, yy(u)]); }
        pts.push([x1, 182]);
        c += L(S, pts, 'warn', 3.4) + L(S, [[xe, y0], [xe, y1]], 'basic', 2, true) + S.t(xe + 6, y0 + 12, 'Cirugía electiva', { c: 'k b', renk: 'basic' })
          + S.t(x0 + 8, y0 + 14, 'Aplazada', { c: 'k b', renk: 'basic' }) + S.t(x0 + 6, 64, 'Hiperglucemia marcada', { c: 'k', renk: 'warn' });
        const d = S.boyunca(pts, ph * (pts.length - 1 > 0 ? 0.9 : 1)); c += C(S, d[0], d[1], 6, 'warn', 'paper', 2);
        c += `<rect x="${x0}" y="228" width="${xe - x0}" height="20" rx="10" style="fill:${S.renk('clin-soft')};stroke:${S.renk('clin')};stroke-width:2"/>` + S.t((x0 + xe) / 2, 243, 'Infusión de insulina', { a: 'middle', c: 'k b', renk: 'clin' })
          + S.akis([[x0 + 8, 238], [xe - 8, 238]], t, { renk: 'clin', n: 5, hiz: 0.3, r: 3.2 });
      }
      return c;
    },
    metin: p => KL01A.oyku[p.dal][3]
  });

  /* ---------- 4) Antitrombotik tedavi: zaman çizelgesi (Gantt) ---------- */
  VIZ.kl01a_pihti = el => SEKIL.sahne(el, {
    baslik: 'Cronología del fármaco antes y después de la cirugía', vb: [580, 290], vbDar: [340, 372], hareket: true, sure: 8,
    secenek: secenek('pihti', 'Seleccione la situación terapéutica'),
    ciz(S, t, p) {
      const i = Number(p.dal), W = S.w, d = S.dar;
      const x0 = d ? 24 : 150, x1 = W - 22, xs = x0 + (x1 - x0) * 0.52, ph = dongu(t, 8);
      const hint = (txt) => d ? S.t(x0, 316, bol(txt, 38), { c: 'k b', renk: 'accent', lh: 15 }) : S.t(x0, ry(2) + 4, bol(txt, 30), { c: 'k b', renk: 'accent', lh: 14 });
      const rows = [['Anticoagulante', 'Puente (acción corta)', 'Técnica neuroaxial'], ['Anticoagulante', 'Puente', ''], ['Doble antiagregación', '', ''], ['Anticoagulante', '', 'Técnica neuroaxial']][i];
      const gap = d ? 70 : 62, y0 = d ? 70 : 74;
      const ry = k => y0 + k * gap;
      const bar = (k, a, b, ad, renk, kes) => {
        const y = ry(k);
        return `<rect x="${S.f(a)}" y="${y}" width="${S.f(b - a)}" height="24" rx="12" style="fill:${S.renk(kes ? 'paper' : renk + '-soft')};stroke:${S.renk(renk)};stroke-width:2.2${kes ? ';stroke-dasharray:6 4' : ''}"/>`
          + (ad ? S.t((a + b) / 2, y + 17, ad, { a: 'middle', c: 'k b', renk }) : '');
      };
      let c = '';
      rows.forEach((r, k) => { if (r) c += d ? S.t(x0, ry(k) - 8, r, { c: 'b k' }) : S.t(10, ry(k) + 17, bol(r, 17), { c: 'b k', lh: 13 }); });
      c += L(S, [[xs, 34], [xs, d ? 340 : 262]], 'basic', 2, true) + S.t(xs, 26, 'Cirugía', { a: 'middle', c: 'b k', renk: 'basic' })
        + S.ok([[x0, d ? 350 : 274], [x1, d ? 350 : 274]], { renk: 'muted', w: 1.8 }) + S.t(x1, d ? 366 : 288, 'Tiempo', { a: 'end', c: 'k m' });
      if (i === 0) {
        c += bar(0, x0, xs - 70, d ? '' : 'Anticoagulante', 'clin') + S.t(xs - 66, ry(0) + 17, 'Suspender', { c: 'k b', renk: 'warn' })
          + bar(1, xs - 70, xs - 8, d ? '?' : '¿puente?', 'accent', true)
          + hint('Para decidir si está indicado el tratamiento puente, consulte al médico prescriptor y al cirujano');
      } else if (i === 1) {
        c += bar(0, x0, xs - 70, d ? '' : 'Anticoagulante', 'clin') + bar(0, xs + 34, x1, d ? '' : 'Reiniciar', 'ok')
          + S.ok([[xs + 10, ry(0) + 12], [xs + 30, ry(0) + 12]], { renk: 'ok', w: 2 })
          + `<rect x="${x0}" y="${ry(1)}" width="${x1 - x0}" height="24" rx="12" style="fill:none;stroke:${S.renk('line')};stroke-width:1.5;stroke-dasharray:3 5"/>` + S.t((x0 + x1) / 2, ry(1) + 17, 'Se han reducido las indicaciones del tratamiento puente', { a: 'middle', c: 'k m' });
      } else if (i === 2) {
        const sx = x0 + 30;
        c += bar(0, x0, x1, 'AAS + clopidogrel', 'clin')
          + P(S, `M${sx - 10} ${ry(0) - 22}h20v-12h-20zM${sx - 10} ${ry(0) - 28}h20`, 'basic-soft', 'basic', 1.6) + S.t(sx + 16, ry(0) - 24, 'Stent', { c: 'k b', renk: 'basic' });
        const bl = 0.55 + 0.45 * Math.sin(t * 6);
        c += L(S, [[sx + 42, ry(0) - 2], [sx + 62, ry(0) + 26]], 'crit', 4) + L(S, [[sx + 62, ry(0) - 2], [sx + 42, ry(0) + 26]], 'crit', 4)
          + P(S, `M${sx + 90} ${ry(1) + 16}C${sx + 72} ${ry(1) + 2} ${sx + 80} ${ry(1) - 12} ${sx + 90} ${ry(1) - 4}C${sx + 100} ${ry(1) - 12} ${sx + 108} ${ry(1) + 2} ${sx + 90} ${ry(1) + 16}Z`, 'crit-soft', 'crit', 2, bl)
          + S.t(sx + 114, ry(1) + 10, d ? 'Retirada brusca: IM' : 'Retirada brusca: riesgo de infarto de miocardio', { c: 'k b', renk: 'crit' })
          + hint('Consulte a cardiología antes de suspender el tratamiento');
      } else {
        c += bar(0, x0, xs - 90, d ? '' : 'Anticoagulante', 'clin') + S.t(xs - 86, ry(0) + 17, 'última dosis', { c: 'k m' })
          + `<rect x="${xs - 40}" y="${ry(2) - 6}" width="100" height="36" rx="6" style="fill:${S.renk('ok-soft')};stroke:${S.renk('ok')};stroke-width:2"/>`
          + S.t(xs + 10, ry(2) + 16, 'Momento seguro', { a: 'middle', c: 'k b', renk: 'ok' })
          + L(S, [[xs + 10, ry(2) - 46], [xs + 10, ry(2) - 12]], 'ink', 2.4) + L(S, [[xs + 2, ry(2) - 46], [xs + 18, ry(2) - 46]], 'ink', 3.2)
          + S.ok([[xs + 10, ry(2) - 12], [xs + 10, ry(2) - 4]], { renk: 'ink', w: 2 });
        c += S.t(x0, ry(1) + 14, d ? 'Documentos de consenso de la ASRA y la ESAIC' : 'Consulte los documentos de consenso, que se actualizan con regularidad', { c: 'k m' });
      }
      const cu = x0 + (x1 - x0) * ph;
      return c + L(S, [[cu, 40], [cu, d ? 338 : 258]], 'accent', 1.6) + C(S, cu, d ? 338 : 258, 4, 'accent', 'paper', 1.5);
    },
    metin: p => KL01A.pihti[p.dal][3]
  });

  /* ---------- 5) Mide: hava yolu, yemek borusu, mide ve reflü ---------- */
  VIZ.kl01a_mide = el => SEKIL.sahne(el, {
    baslik: 'Estómago lleno, reflujo y protección de la vía aérea', vb: [560, 312], vbDar: [340, 420], hareket: true, sure: 6,
    secenek: secenek('mide', 'Seleccione los antecedentes de ingesta o de reflujo'),
    ciz(S, t, p) {
      const i = Number(p.dal), D = KL01A.mide, dx = S.dar ? -40 : 0, dy = 0;
      const dolu = [0.85, 0.14, 0.3, 0.46][i];
      const stom = 'M222 150C190 152 170 188 182 228C196 272 272 286 318 254C354 230 342 192 308 186C286 182 264 178 252 162C247 155 245 151 244 150Z';
      let c = `<g transform="translate(${dx} ${dy})">`;
      // yemek borusu ve trakea
      c += P(S, 'M198 20L198 128', 'none', 'line', 1) + `<rect x="166" y="22" width="24" height="108" rx="7" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:2"/>`;
      for (let k = 0; k < 7; k++) c += L(S, [[168, 36 + k * 15], [188, 36 + k * 15]], 'basic', 1.4);
      c += `<rect x="204" y="22" width="22" height="134" rx="8" style="fill:${S.renk('warn-soft')};stroke:${S.renk('warn')};stroke-width:2"/>`;
      c += P(S, 'M160 22Q196 0 232 22', 'none', 'muted', 2);
      c += `<clipPath id="kl01a-mk"><path d="${stom}"/></clipPath>`
        + P(S, stom, 'paper', 'warn', 2.4)
        + `<g clip-path="url(#kl01a-mk)"><rect x="170" y="${S.f(286 - dolu * 118)}" width="190" height="130" style="fill:${S.renk(i === 1 ? 'basic-soft' : 'warn-soft')};opacity:${i === 1 ? 0.95 : 0.9}"/>`;
      if (i === 0 || i === 3 || i === 2) for (let k = 0; k < Math.round(dolu * 18); k++) c += C(S, 200 + (k * 37) % 130 + 8, 284 - ((k * 23) % Math.max(20, dolu * 100)), 3.2, 'warn', 'paper', 0.8, 0.8);
      c += '</g>';
      c += P(S, 'M210 160Q224 150 238 160', 'none', 'accent', 3.5);
      // reflü
      const yol = [[216, 156], [216, 40]];
      if (i === 2) c += S.akis(yol, t, { renk: 'crit', n: 1, hiz: 0.12, r: 4 });
      if (i === 3) c += S.akis(yol, t, { renk: 'crit', n: 5, hiz: 0.35, r: 4.4 });
      // hava yolu koruması ve aspirasyon
      if (i === 0) {
        const u = (t * 0.5) % 1, pt = S.boyunca([[216, 40], [216, 24], [178, 24], [178, 60]], u);
        c += S.ok([[216, 40], [216, 22], [178, 22], [178, 70]], { renk: 'crit', w: 2.4 }) + C(S, pt[0], pt[1], 4.5, 'crit', 'paper', 1.2)
          + S.t(62, 78, ['Aspiración', 'riesgo'], { a: 'start', c: 'b', renk: 'crit', lh: 15 });
      }
      if (i === 3) {
        c += L(S, [[178, 6], [178, 100]], 'clin', 5) + `<rect x="170" y="86" width="16" height="22" rx="7" style="fill:${S.renk('clin-soft')};stroke:${S.renk('clin')};stroke-width:2"/>`
          + S.t(62, 70, ['Intubación', 'traqueal'], { a: 'start', c: 'b', renk: 'clin', lh: 15 })
          + P(S, 'M92 214h26l-4 -26h-18zM100 188v-10h10v10', 'clin-soft', 'clin', 2) + S.t(105, 238, ['Citrato', 'de sodio'], { a: 'middle', c: 'k b', renk: 'clin', lh: 13 });
      }
      if (i === 1) {
        c += P(S, 'M82 78h40l-5 56h-30zM86 104h32', 'basic-soft', 'basic', 2) + C(S, 102, 158, 15, 'paper', 'ink', 2) + L(S, [[102, 158], [102, 148]], 'ink', 2) + L(S, [[102, 158], [110, 162]], 'ink', 2)
          + S.t(102, 62, 'Líquido claro', { a: 'middle', c: 'k b', renk: 'basic' });
      }
      c += L(S, [[238, 126], [227, 155]], 'muted', 1.2) + S.t(238, 70, 'Esófago', { c: 'k' }) + S.t(238, 112, ['Esfínter', 'esofágico inferior'], { c: 'k', lh: 13 })
        + S.t(160, 140, 'Tráquea', { a: 'end', c: 'k' }) + S.t(262, 302, 'Estómago', { c: 'b k', a: 'middle' }) + '</g>';
      const px = S.dar ? 20 : 392, py = S.dar ? 306 : 70;
      c += S.t(px, py, D[i][0], { c: 'b', renk: 'clin' }) + S.t(px, py + 24, bol(D[i][1], S.dar ? 40 : 21), { c: 'k m', lh: 15 })
        + S.t(px, py + (S.dar ? 66 : 84), bol(D[i][2], S.dar ? 40 : 21), { c: 'b', lh: 17 });
      return c;
    },
    metin: p => KL01A.mide[p.dal][3]
  });

  VIZ.kl01a_mide_res = el => SEKIL.cizim(el, {
    baslik: 'Estructuras relacionadas con la aspiración', giris: 'Seleccione un punto numerado para ver la explicación.',
    gorunumler: [{ ad: 'Corte oblicuo anterior', resim: '../img/klinik/01a-mide.webp', en: 1024, boy: 1024,
      noktalar: [[455, 405], [514, 583], [536, 712], [618, 846]].map(([x, y], i) => ({ x, y, ad: KL01A.mide_res[i][0], metin: KL01A.mide_res[i][1] })) }]
  });

  VIZ.kl01a_agiz = el => SEKIL.cizim(el, {
    baslik: 'Exploración de la boca', giris: 'Explore los incisivos superiores y la lengua. [[K7 s. 552]]',
    gorunumler: [{ ad: 'Anterior', resim: '../img/klinik/01a-agiz.webp', en: 1024, boy: 683,
      noktalar: [[452, 145], [510, 432]].map(([x, y], i) => ({ x, y, ad: KL01A.agiz[i][0], metin: KL01A.agiz[i][1] })) }]
  });

  /* ---------- 7) Duyarlılık / özgüllük: iki dağılım ve eşik ---------- */
  const pdf = (x, m, s) => Math.exp(-0.5 * ((x - m) / s) ** 2) / (s * Math.sqrt(2 * Math.PI));
  const erf = x => { const a = Math.abs(x), t = 1 / (1 + 0.3275911 * a); const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-a * a); return x < 0 ? -y : y; };
  const cdf = (x, m, s) => 0.5 * (1 + erf((x - m) / (s * Math.SQRT2)));
  const MH = 3.2, MD = 6.2, SD = 1.05;
  const yuz = v => Math.round(v * 100) + '%';
  VIZ.kl01a_lab = el => SEKIL.grafik(el, {
    baslik: 'Umbral y distribución de los resultados de la prueba', vb: [600, 340], vbDar: [360, 380],
    x: { min: 0, max: 10, ad: 'Resultado (escala de ejemplo)', adimlar: [0, 2, 4, 6, 8, 10] },
    y: { min: 0, max: 0.4, ad: 'N.º de personas (relativo)', adimlar: [] },
    param: [{ id: 'esik', ad: 'Umbral de positividad', min: 2.5, max: 7, adim: 0.1, deger: 4.7, birim: '' },
      { id: 'prev', ad: 'Prevalencia', min: 5, max: 60, adim: 5, deger: 30, birim: '%' }],
    secenek: secenek('lab', 'Seleccione el indicador'),
    egriler: [
      { f: (x, p) => (1 - p.prev / 100) * pdf(x, MH, SD), renk: 'basic', ad: 'Sin enfermedad', adYer: 0.14 },
      { f: (x, p) => (p.prev / 100) * pdf(x, MD, SD), renk: 'crit', ad: 'Paciente', adYer: 0.72 }],
    dikey: p => [{ x: p.esik, ad: 'Umbral', renk: 'ink' }],
    ek(S, p, X, Y) {
      const q = p.prev / 100, e = p.esik, d = Number(p.dal);
      const alan = (fn, a, b, renk, op) => { const pts = [[X(a), Y(0)]]; for (let k = 0; k <= 40; k++) { const x = a + (b - a) * k / 40; pts.push([X(x), Y(fn(x))]); } pts.push([X(b), Y(0)]);
        return `<path d="${S.d(pts)}Z" style="fill:${S.renk(renk)};opacity:${op}"/>`; };
      const fh = x => (1 - q) * pdf(x, MH, SD), fd = x => q * pdf(x, MD, SD);
      const vur = { 0: [1, 0, 0, 1], 1: [0, 1, 1, 0], 2: [1, 1, 0, 0], 3: [0, 0, 1, 1] }[d];
      return alan(fd, e, 10, 'crit', vur[0] ? 0.55 : 0.16) + alan(fh, e, 10, 'warn', vur[1] ? 0.55 : 0.16)
        + alan(fh, 0, e, 'basic', vur[2] ? 0.55 : 0.16) + alan(fd, 0, e, 'warn', vur[3] ? 0.55 : 0.16)
        + S.t(X(Math.min(9.4, e + 1.3)), Y(0.03), 'DP', { a: 'middle', c: 'b k', renk: 'crit' })
        + S.t(X(Math.max(0.7, e - 1.3)), Y(0.03), 'DN', { a: 'middle', c: 'b k', renk: 'basic' });
    },
    okuma(p) {
      const q = p.prev / 100, e = p.esik, d = Number(p.dal);
      const dp = q * (1 - cdf(e, MD, SD)), yn = q * cdf(e, MD, SD), yp = (1 - q) * (1 - cdf(e, MH, SD)), dn = (1 - q) * cdf(e, MH, SD);
      const v = [dp / (dp + yn), dn / (dn + yp), dp / (dp + yp), dn / (dn + yn)];
      const ad = ['Sensibilidad', 'Especificidad', 'VPP', 'VPN'];
      const es = document.documentElement.lang === 'tr' ? e.toFixed(1).replace('.', ',') : e.toFixed(1);
      return `${KL01A.lab[d][3]} En esta distribución de ejemplo, el umbral ${es} da el siguiente resultado para ${ad[d].toLowerCase()}: ${yuz(v[d])}. Si el umbral se desplaza a la derecha, la especificidad aumenta y la sensibilidad disminuye. [[K7 s. 553]]`;
    }
  });
})();
