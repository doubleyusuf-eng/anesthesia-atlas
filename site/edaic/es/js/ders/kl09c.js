(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak çizim yardımcıları ---------- */
  const P = (S, d, fill, stroke, w = 2, ek = '') =>
    `<path d="${d}" style="fill:${S.renk(fill || 'none')};stroke:${S.renk(stroke || 'none')};stroke-width:${w}${ek}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const f1 = (v) => Math.round(v * 10) / 10;
  const hex = (S, x, y, r, renk) => {
    const p = [];
    for (let k = 0; k < 6; k++) { const a = Math.PI / 6 + k * Math.PI / 3; p.push(`${f1(x + r * Math.cos(a))} ${f1(y + r * Math.sin(a))}`); }
    return P(S, 'M' + p.join('L') + 'Z', renk + '-soft', renk, 2);
  };
  const elmas = (S, x, y, r, renk) => P(S, `M${f1(x)} ${f1(y - r)}L${f1(x + r)} ${f1(y)}L${f1(x)} ${f1(y + r)}L${f1(x - r)} ${f1(y)}Z`, renk, 'paper', 1.2);
  const nokta = (S, x, y, renk, r = 4) => S.daire(x, y, r, { dolgu: renk, renk: 'paper', w: 1 });
  const lej = (S, x, y, sembol, ad) => sembol + S.t(x + 16, y + 5, ad, { c: 'k' });

  /* ---------- sinaps (presinaptik uç + yarık + postsinaptik hücre) ---------- */
  function geo(cx, hw, y0) {
    const g = { cx, hw, y0, yPre: y0 + 120, yPost: y0 + 160 };
    g.rec = [-0.55, -0.2, 0.15].map((u) => cx + u * hw);
    g.tx = cx + hw * 0.55;
    g.mx = cx + hw * 0.6; g.my = y0 + 88;
    g.ves = [ [cx - hw * 0.45, y0 + 66], [cx - hw * 0.05, y0 + 56], [cx + hw * 0.2, y0 + 84] ];
    return g;
  }
  const postY = (g, x) => { const u = (x - g.cx) / (g.hw + 10); return g.yPost + 8 * u * u; };
  function sinaps(S, g, o = {}) {
    const { cx, hw, y0, yPre, yPost } = g;
    let s = P(S, `M${cx - 26} ${y0} C${cx - 28} ${y0 + 22} ${cx - hw} ${y0 + 18} ${cx - hw} ${y0 + 66} C${cx - hw} ${yPre - 14} ${cx - hw + 28} ${yPre} ${cx - hw + 66} ${yPre} L${cx + hw - 66} ${yPre} C${cx + hw - 28} ${yPre} ${cx + hw} ${yPre - 14} ${cx + hw} ${y0 + 66} C${cx + hw} ${y0 + 18} ${cx + 28} ${y0 + 22} ${cx + 26} ${y0} Z`, 'basic-soft', 'basic', 2);
    s += P(S, `M${cx - hw - 10} ${yPost + 58} L${cx - hw - 10} ${yPost + 8} Q${cx} ${yPost - 8} ${cx + hw + 10} ${yPost + 8} L${cx + hw + 10} ${yPost + 58} Z`, 'clin-soft', 'clin', 2);
    g.ves.forEach(([x, y], k) => {
      s += S.daire(x, y, 15, { dolgu: 'paper', renk: 'basic', w: 1.6 });
      const n = o.dolu ? 5 : 3;
      for (let j = 0; j < n; j++) { const a = j * 2 * Math.PI / n + k; s += nokta(S, x + 7 * Math.cos(a), y + 7 * Math.sin(a), o.amin || 'accent', 2.6); }
    });
    if (o.mito) {
      s += `<ellipse cx="${f1(g.mx)}" cy="${f1(g.my)}" rx="27" ry="12" style="fill:${S.renk('ok-soft')};stroke:${S.renk('ok')};stroke-width:1.8"/>`;
      s += P(S, `M${f1(g.mx - 20)} ${g.my} q4 -8 8 0 t8 0 t8 0 t8 0 t8 0`, 'none', 'ok', 1.4);
      if (o.maoBlok) s += hex(S, g.mx - 13, g.my - 12, 7, 'warn') + hex(S, g.mx + 13, g.my - 12, 7, 'warn');
    }
    if (o.pompa !== false) {
      s += S.kutu(g.tx - 10, yPre - 16, 6, 22, { r: 2, dolgu: 'ok', renk: 'ok', w: 1 }) + S.kutu(g.tx + 4, yPre - 16, 6, 22, { r: 2, dolgu: 'ok', renk: 'ok', w: 1 });
      if (o.pompaBlok) s += hex(S, g.tx, yPre - 4, 7, 'warn');
    }
    g.rec.forEach((x, k) => {
      const y = postY(g, x), on = o.uyari;
      s += P(S, `M${f1(x - 9)} ${f1(y - 14)} L${f1(x - 9)} ${f1(y + 3)} L${f1(x + 9)} ${f1(y + 3)} L${f1(x + 9)} ${f1(y - 14)}`, 'none', on ? 'crit' : 'clin', on ? 4 : 3);
      if (o.recBlok && o.recBlok[k]) s += o.recBlok[k](x, y - 6);
    });
    return s;
  }
  /* yarıktaki serbest amin molekülleri */
  function yarik(S, g, n, t, renk) {
    let s = '';
    for (let i = 0; i < n; i++) {
      const x = g.cx - g.hw * 0.75 + (((i * 37) % 100) / 100) * g.hw * 1.5 + 3 * Math.sin(t * 2 + i);
      const y = g.yPre + 10 + (((i * 53) % 100) / 100) * (g.yPost - g.yPre - 24) + 2 * Math.cos(t * 1.7 + i);
      s += nokta(S, x, y, renk || 'accent', 3.4);
    }
    return s;
  }
  const salim = (g, k) => [ [g.ves[1][0], g.ves[1][1] + 14], [g.ves[1][0], g.yPre + 6], [g.rec[k], postY(g, g.rec[k]) - 12] ];
  const geriAl = (g, ic) => [ [g.rec[2] + 14, g.yPre + 24], [g.tx - 3, g.yPre + 12], [g.tx - 3, g.yPre - 22], ic || [g.tx - 3, g.yPre - 30] ];
  function gosterge(S, x, y, w, h, v, renk, ad, dikey) {
    let s = S.kutu(x, y, w, h, { r: 6, dolgu: 'chip', renk: 'line' });
    if (dikey) { const hh = Math.max(4, h * v); s += S.kutu(x, y + h - hh, w, hh, { r: 6, dolgu: renk, renk }); s += S.t(x + w / 2, y - 10, ad, { a: 'middle', c: 'b k' }); }
    else { s += S.kutu(x, y, Math.max(4, w * v), h, { r: 6, dolgu: renk, renk }); s += S.t(x, y - 9, ad, { c: 'b k' }); }
    return s;
  }

  /* ---------- 1) Antidepresanlar: sinapsta geri alım blokajı ---------- */
  const DEP = {
    normal: { ad: 'Sinapsis normal', n: 4, blok: false, musk: false, dol: false, v: 0.3, renk: 'ok',
      metin: 'La dopamina, la noradrenalina y la serotonina liberadas por la terminación nerviosa se unen al receptor y después vuelven a la terminación mediante la bomba de recaptación; el tratamiento se basa en la hipótesis de que la depresión se debe a un déficit de estas aminas o a una alteración de la actividad de sus receptores. [[K7 s. 1164]]' },
    ssri: { ad: 'ISRS', n: 9, blok: true, musk: false, dol: false, v: 0.55, renk: 'basic',
      metin: 'Los ISRS, como la fluoxetina, la sertralina y la paroxetina, bloquean de forma selectiva la recaptación de serotonina; sus efectos anticolinérgicos son escasos o nulos, en general no afectan a la conducción cardiaca y sus principales efectos adversos son cefalea, agitación e insomnio. [[K7 s. 1165]]' },
    tca: { ad: 'ATC', n: 10, blok: true, musk: true, dol: false, v: 0.6, renk: 'warn',
      metin: 'Los ATC bloquean la recaptación de catecolaminas y/o serotonina; el bloqueo muscarínico produce sequedad de boca, visión borrosa, retraso del vaciamiento gástrico y retención urinaria (sobre todo con amitriptilina). Los efectos de tipo quinidina son taquicardia, cambios en la onda T y prolongación de PR/QRS/QT (mínimos con doxepina). [[K7 s. 1165]]' },
    dol: { ad: 'ATC + vasopresor indirecto', n: 18, blok: true, musk: true, dol: true, v: 0.95, renk: 'crit',
      metin: 'En un paciente tratado con ATC, el vasopresor de acción indirecta y la estimulación simpática provocan una respuesta exagerada; en la hipotensión se elige un vasopresor de acción directa a dosis pequeñas. El tratamiento crónico con ATC puede agotar las catecolaminas cardiacas y, en teoría, aumentar el efecto depresor cardiaco de los anestésicos. [[K7 s. 1166]]' }
  };
  VIZ.kl09c_depresyon = (el) => SEKIL.sahne(el, {
    baslik: 'Efecto de los antidepresivos en la sinapsis',
    vb: [640, 290], vbDar: [360, 430], hareket: true,
    secenek: { id: 'k', ad: 'Estado', liste: Object.keys(DEP).map((d) => ({ d, ad: DEP[d].ad })) },
    ciz(S, t, p) {
      const d = DEP[p.k], dar = S.dar;
      const g = geo(dar ? 180 : 215, dar ? 148 : 170, 10);
      let s = sinaps(S, g, { pompaBlok: d.blok, dolu: d.dol });
      if (d.musk) {
        const x = g.cx + g.hw * 0.72, y = postY(g, x);
        s += P(S, `M${f1(x - 10)} ${f1(y - 12)} L${f1(x)} ${f1(y + 3)} L${f1(x + 10)} ${f1(y - 12)}`, 'none', 'warn', 3) + hex(S, x, y - 9, 6, 'warn');
        s += S.t(x, y + 26, 'M', { a: 'middle', c: 'b k', renk: 'warn' });
      }
      [0, 1, 2].forEach((k) => { s += S.akis(salim(g, k), t, { renk: 'accent', n: 2, hiz: 0.45, r: 3.4 }); });
      if (!d.blok) s += S.akis(geriAl(g), t, { renk: 'accent', n: 2, hiz: 0.35, r: 3.4 });
      s += yarik(S, g, d.n, t, 'accent');
      if (d.dol) {
        s += S.akis([ [g.cx - g.hw * 0.9, g.y0 - 4], [g.cx - g.hw * 0.62, g.y0 + 40], [g.ves[0][0], g.ves[0][1] - 18] ], t, { renk: 'crit', n: 2, hiz: 0.3, r: 5 });
        s += S.rozet(g.cx, g.yPost + 38, 'PA: respuesta excesiva', { dolgu: 'crit-soft', renk: 'crit' });
      }
      s += S.t(g.cx - g.hw + 22, g.y0 + 34, 'Botón presináptico', { c: 'k m' });
      if (!d.dol) s += S.t(g.cx, g.yPost + 44, 'Célula postsináptica', { a: 'middle', c: 'k m' });
      s += S.t(g.tx + 14, g.yPre - 22, 'Recaptación', { c: 'k', renk: 'ok' });
      if (dar) {
        s += gosterge(S, 20, 262, 320, 16, d.v, d.renk, 'Aminas en la hendidura (rel.)', false);
        const L = [ [24, 312, nokta(S, 32, 312, 'accent', 5), 'Monoamina'], [190, 312, hex(S, 198, 312, 7, 'warn'), 'Antidepresivo'],
          [24, 348, elmas(S, 32, 348, 7, 'crit'), 'Agente indirecto'], [190, 348, S.kutu(194, 340, 8, 16, { r: 2, dolgu: 'ok', renk: 'ok' }), 'Recaptación'],
          [24, 384, P(S, 'M24 376 L24 390 L40 390 L40 376', 'none', 'clin', 3), 'Receptor'], [190, 384, P(S, 'M190 378 L198 392 L206 378', 'none', 'warn', 3), 'Muscarínico (M)'] ];
        L.forEach(([x, y, sym, ad]) => { s += sym + S.t(x + 22, y + 5, ad, { c: 'k' }); });
        return s;
      }
      s += gosterge(S, 430, 50, 30, 180, d.v, d.renk, 'Aminas en la hendidura', true);
      const L = [ [500, 70, nokta(S, 508, 70, 'accent', 5), 'Monoamina'], [500, 104, hex(S, 508, 104, 7, 'warn'), 'Antidepresivo'],
        [500, 138, elmas(S, 508, 138, 7, 'crit'), 'Agente indirecto'], [500, 172, S.kutu(504, 164, 8, 16, { r: 2, dolgu: 'ok', renk: 'ok' }), 'Recaptación'],
        [500, 206, P(S, 'M500 198 L500 212 L516 212 L516 198', 'none', 'clin', 3), 'Receptor'], [500, 240, P(S, 'M500 234 L508 248 L516 234', 'none', 'warn', 3), 'Muscarínico'] ];
      L.forEach(([x, y, sym, ad]) => { s += sym + S.t(x + 24, y + 5, ad, { c: 'k' }); });
      return s;
    },
    metin: (p) => DEP[p.k].metin
  });

  /* ---------- 2) MAO inhibitörleri: mitokondride yıkım, tiramin, süksinilkolin, serotonin sendromu ---------- */
  const maoGeo = (S) => geo(S.dar ? 180 : 215, S.dar ? 148 : 170, 10);
  const pacman = (S, x, y, r, t, renk) => {
    const a = 0.25 + 0.35 * Math.abs(Math.sin(t * 4));
    return P(S, `M${f1(x)} ${f1(y)} L${f1(x - r * Math.cos(a))} ${f1(y - r * Math.sin(a))} A${r} ${r} 0 1 1 ${f1(x - r * Math.cos(a))} ${f1(y + r * Math.sin(a))} Z`, renk + '-soft', renk, 2);
  };
  function damar(S, x1, x2, y, h) {
    return P(S, `M${x1} ${y} C${x1 + (x2 - x1) * 0.3} ${y - 8} ${x1 + (x2 - x1) * 0.7} ${y + 8} ${x2} ${y} L${x2} ${y + h} C${x1 + (x2 - x1) * 0.7} ${y + h + 8} ${x1 + (x2 - x1) * 0.3} ${y + h - 8} ${x1} ${y + h} Z`, 'crit-soft', 'crit', 2);
  }
  function suxAkim(S, x1, x2, y, t, enzimX, kesilen) {
    let s = '';
    const L = x2 - x1 - 30;
    for (let k = 0; k < 7; k++) {
      const x = x1 + 15 + ((t * 34 + k * L / 7) % L), yy = y + 4 * Math.sin(k * 1.7);
      if (x > enzimX && (kesilen || k % 2 === 0)) {
        s += nokta(S, x - 6, yy - 3, 'warn', 4.5) + nokta(S, x + 7, yy + 4, 'warn', 4.5);
      } else {
        s += S.cizgi([ [x - 7, yy], [x + 7, yy] ], { renk: 'warn', w: 2.5 }) + nokta(S, x - 7, yy, 'warn', 5) + nokta(S, x + 7, yy, 'warn', 5);
      }
    }
    return s;
  }
  function maoYan(S, g, v, renk, ad, ekler) {
    let s = '';
    if (S.dar) {
      s += gosterge(S, 20, 262, 320, 16, v, renk, ad, false);
      ekler.forEach((e, k) => { s += S.rozet(180, 312 + k * 34, e[0], { dolgu: e[1] + '-soft', renk: e[1] }); });
    } else {
      s += gosterge(S, 430, 50, 30, 180, v, renk, ad, true);
      ekler.forEach((e, k) => { s += S.rozet(550, 70 + k * 40, e[0], { dolgu: e[1] + '-soft', renk: e[1], w: 150 }); });
    }
    return s;
  }
  const MAOI_ADIM = [
    {
      ad: 'Catabolismo por MAO',
      metin: 'La MAO degrada las aminas naturales mediante desaminación oxidativa. La MAO-A es selectiva para la serotonina, la dopamina y la noradrenalina, y la MAO-B para la dopamina y la feniletilamina; los inhibidores selectivos de la MAO-B son útiles en la enfermedad de Parkinson. [[K7 s. 1166]]',
      ciz(S, t) {
        const g = maoGeo(S);
        let s = sinaps(S, g, { mito: true });
        s += S.akis(salim(g, 1), t, { renk: 'accent', n: 2, hiz: 0.45, r: 3.4 });
        s += S.akis(geriAl(g, [g.mx, g.my]), t, { renk: 'accent', n: 3, hiz: 0.35, r: 3.4 });
        s += yarik(S, g, 4, t, 'accent');
        s += S.t(g.mx, g.my - 20, 'MAO', { a: 'middle', c: 'b k', renk: 'ok' });
        return s + maoYan(S, g, 0.3, 'ok', 'Aminas en la hendidura', [ ['MAO-A: 5-HT · DA · NA', 'basic'], ['MAO-B: DA · feniletilamina', 'clin'] ]);
      }
    },
    {
      ad: 'Bloqueo por IMAO',
      metin: 'La fenelzina, la isocarboxazida y la tranilcipromina son agentes no selectivos; también se han desarrollado inhibidores reversibles de la MAO-A. Con el bloqueo se acumulan las aminas; los efectos adversos son hipotensión ortostática, agitación, temblor, convulsiones, espasmos musculares, retención urinaria, parestesias e ictericia. [[K7 s. 1166–1167]]',
      ciz(S, t) {
        const g = maoGeo(S);
        let s = sinaps(S, g, { mito: true, maoBlok: true, dolu: true });
        s += S.akis(salim(g, 0), t, { renk: 'accent', n: 2, hiz: 0.45, r: 3.4 }) + S.akis(salim(g, 2), t, { renk: 'accent', n: 2, hiz: 0.45, r: 3.4 });
        s += yarik(S, g, 9, t, 'accent');
        for (let i = 0; i < 6; i++) s += nokta(S, g.cx + g.hw * (0.25 + 0.08 * i), g.y0 + 108 - 5 * (i % 2), 'accent', 3.2);
        s += S.t(g.mx, g.my - 24, 'MAO ✕', { a: 'middle', c: 'b k', renk: 'warn' });
        return s + maoYan(S, g, 0.6, 'warn', 'Aminas en la hendidura', [ ['Fenelzina · isocarboxazida', 'warn'], ['Tranilcipromina', 'warn'] ]);
      }
    },
    {
      ad: 'Crisis por tiramina',
      metin: 'La consecuencia más grave es la crisis hipertensiva tras ingerir alimentos con tiramina, como el queso y el vino tinto. Se espera una respuesta exagerada a los vasopresores y a la estimulación simpática; si se necesita un vasopresor, se usa un agente de acción directa a dosis pequeñas. [[K7 s. 1166–1167]]',
      ciz(S, t) {
        const g = maoGeo(S);
        let s = sinaps(S, g, { mito: true, maoBlok: true, dolu: true });
        s += S.akis([ [g.tx + 3, g.yPre + 40], [g.tx + 3, g.yPre - 24], [g.ves[2][0] + 10, g.ves[2][1] + 10] ], t, { renk: 'crit', n: 3, hiz: 0.4, r: 4.5 });
        [0, 1, 2].forEach((k) => { s += S.akis(salim(g, k), t, { renk: 'accent', n: 3, hiz: 0.6, r: 3.4 }); });
        s += yarik(S, g, 18, t, 'accent');
        s += S.rozet(g.cx, g.yPost + 38, 'Crisis hipertensiva', { dolgu: 'crit-soft', renk: 'crit' });
        return s + maoYan(S, g, 0.95, 'crit', 'PA', [ ['Alimento con tiramina', 'crit'], ['Agente directo a dosis baja', 'ok'] ]);
      }
    },
    {
      ad: 'Succinilcolina · petidina',
      metin: 'La fenelzina puede prolongar el efecto de la succinilcolina al reducir la actividad de la colinesterasa plasmática. Como se han descrito reacciones raras pero graves a los opioides, estos se administran con precaución; la petidina no se da a pacientes tratados con IMAO, porque puede causar hipertermia, convulsiones y coma. [[K7 s. 1167]]',
      ciz(S, t) {
        const W = S.w, x1 = 16, x2 = W - 16, dar = S.dar;
        const y1 = dar ? 46 : 40, y2 = dar ? 176 : 146, h = 48;
        let s = S.t(x1, y1 - 14, 'Colinesterasa plasmática normal', { c: 'b k' });
        s += damar(S, x1, x2, y1, h);
        const e1 = [0.3, 0.5, 0.7].map((u) => x1 + (x2 - x1) * u);
        s += suxAkim(S, x1, x2, y1 + h / 2, t, e1[0], true);
        e1.forEach((x) => { s += pacman(S, x, y1 + h / 2, 12, t, 'ok'); });
        s += S.t(x1, y2 - 14, dar ? 'Fenelzina: colinesterasa ↓' : 'Fenelzina: actividad de la colinesterasa ↓ → efecto prolongado de la succinilcolina', { c: 'b k', renk: 'warn' });
        s += damar(S, x1, x2, y2, h);
        const e2 = x1 + (x2 - x1) * 0.62;
        s += suxAkim(S, x1, x2, y2 + h / 2, t, e2, false);
        s += pacman(S, e2, y2 + h / 2, 12, t * 0.5, 'ok');
        if (dar) {
          s += S.t(x1, y2 + h + 26, 'Succinilcolina: duración ↑', { c: 'k', renk: 'warn' });
          s += S.rozet(W / 2, 318, 'NO administrar petidina', { dolgu: 'crit-soft', renk: 'crit' });
          s += S.t(W / 2, 350, 'Hipertermia · convulsiones · coma', { a: 'middle', c: 'k', renk: 'crit' });
          s += lej(S, 24, 386, S.cizgi([ [18, 386], [32, 386] ], { renk: 'warn', w: 2.5 }) + nokta(S, 18, 386, 'warn', 5) + nokta(S, 32, 386, 'warn', 5), 'Succinilcolina');
          s += lej(S, 200, 386, pacman(S, 206, 386, 9, 0, 'ok'), 'Enzima');
          return s;
        }
        s += S.rozet(W / 2, 236, 'NO administrar petidina: hipertermia · convulsiones · coma', { dolgu: 'crit-soft', renk: 'crit' });
        s += lej(S, 40, 272, S.cizgi([ [34, 272], [48, 272] ], { renk: 'warn', w: 2.5 }) + nokta(S, 34, 272, 'warn', 5) + nokta(S, 48, 272, 'warn', 5), 'Succinilcolina (intacta)');
        s += lej(S, 260, 272, nokta(S, 254, 268, 'warn', 4.5) + nokta(S, 266, 276, 'warn', 4.5), 'Degradada');
        s += lej(S, 420, 272, pacman(S, 426, 272, 9, 0, 'ok'), 'Colinesterasa plasmática');
        return s;
      }
    },
    {
      ad: 'Síndrome serotoninérgico',
      metin: 'La hierba de San Juan, los inhibidores de la MAO o la petidina aumentan el riesgo de síndrome serotoninérgico: agitación, hipertensión, hipertermia, temblor, acidosis e inestabilidad autonómica. El tratamiento consiste en cuidados de soporte y un antagonista de la 5-HT como la ciproheptadina. [[K7 s. 1167]]',
      ciz(S, t) {
        const g = maoGeo(S), ant = (t % 8) > 4;
        const kare = (x, y) => S.kutu(x - 6, y - 6, 12, 12, { r: 2, dolgu: 'ok', renk: 'paper', w: 1 });
        let s = sinaps(S, g, { mito: true, maoBlok: true, dolu: true, uyari: !ant, amin: 'basic', recBlok: ant ? [kare, kare, kare] : null });
        [0, 1, 2].forEach((k) => { s += S.akis(salim(g, k), t, { renk: 'basic', n: 3, hiz: 0.6, r: 3.4 }); });
        s += yarik(S, g, 20, t, 'basic');
        s += S.rozet(g.cx, g.yPost + 38, ant ? 'Antagonista de la 5-HT en el receptor' : 'Hiperestimulación por 5-HT', { dolgu: ant ? 'ok-soft' : 'crit-soft', renk: ant ? 'ok' : 'crit' });
        return s + maoYan(S, g, ant ? 0.55 : 1, ant ? 'ok' : 'crit', '5-HT en la hendidura', [ ['IMAO', 'warn'], ['Hierba de San Juan', 'warn'], ['Petidina', 'warn'], ['Ciproheptadina', 'ok'] ]);
      }
    }
  ];
  VIZ.kl09c_maoi = (el) => SEKIL.adim(el, {
    baslik: 'Inhibidores de la MAO: sinapsis, tiramina e interacciones',
    vb: [640, 290], vbDar: [360, 450], oto: false, hareket: true,
    adimlar: MAOI_ADIM
  });

  /* ---------- 3) Lityum: nefronda Na⁺ ile birlikte geri emilim ve kan düzeyi ---------- */
  const TUBUL = [ [84, 70], [100, 58], [118, 82], [136, 58], [154, 82], [172, 60], [190, 72], [200, 86], [200, 228], [210, 246], [226, 246], [236, 232], [236, 96], [250, 76], [268, 96], [286, 76], [304, 92], [320, 80], [330, 88], [330, 262] ];
  const LIT_BOLGE = [
    { renk: 'ok', bulgu: ['Cambios reversibles', 'de la onda T · leucocitosis leve'],
      metin: 'El intervalo deseado es de 0,8–1,0 mEq/L: pueden aparecer cambios reversibles de la onda T, leucocitosis leve y, rara vez, hipotiroidismo o un cuadro similar a la diabetes insípida resistente a la vasopresina. Su efecto sobre la CAM y sobre algunos BNM es pequeño en la práctica. [[K7 s. 1167–1168]]' },
    { renk: 'warn', bulgu: ['Confusión · sedación · debilidad', 'temblor · habla arrastrada'],
      metin: 'A niveles tóxicos aparecen confusión, sedación, debilidad muscular, temblor y habla arrastrada. La pérdida de Na⁺ por diuréticos de asa o tiazídicos reduce la eliminación renal de litio. [[K7 s. 1167–1168]]' },
    { renk: 'crit', bulgu: ['QRS ancho · bloqueo AV', 'hipotensión · convulsiones'],
      metin: 'A niveles más altos se producen ensanchamiento del QRS, bloqueo AV, hipotensión y convulsiones. El nivel se mide en el perioperatorio; se evitan la restricción de líquidos y la diuresis excesiva, y la medición del gasto cardiaco por dilución de litio está contraindicada. [[K7 s. 1167–1168]]' }
  ];
  const litPos = (p) => 0.12 + (p.na / 10) * 0.82;
  const litBolge = (p) => { const u = litPos(p); return u < 1 / 3 ? 0 : u < 2 / 3 ? 1 : 2; };
  VIZ.kl09c_lityum = (el) => SEKIL.sahne(el, {
    baslik: 'Reabsorción de litio en la nefrona y nivel en sangre',
    vb: [640, 316], vbDar: [360, 460], hareket: true,
    param: [{ id: 'na', ad: 'Pérdida de Na⁺ / diuresis (relativa)', min: 0, max: 10, adim: 1, deger: 0 }],
    ciz(S, t, p) {
      const na = p.na / 10, dar = S.dar;
      /* peritübüler kapiller */
      const kap = [ [56, 26], [110, 22], [160, 28], [212, 24], [250, 30] ];
      let s = S.cizgi(kap, { renk: 'crit', w: 14 }) + S.cizgi(kap, { renk: 'crit-soft', w: 9 });
      s += S.akis(kap, t, { renk: 'crit', n: 4, hiz: 0.25, r: 3 });
      /* glomerül ve Bowman kapsülü */
      s += S.daire(60, 70, 25, { dolgu: 'paper', renk: 'basic', w: 2 });
      s += P(S, 'M48 64 q6 -12 12 0 t12 0 M46 76 q7 10 14 0 t14 0 M52 70 q8 -6 16 0', 'none', 'crit', 2.4);
      /* tübül */
      s += S.cizgi(TUBUL, { renk: 'basic', w: 15 }) + S.cizgi(TUBUL, { renk: 'basic-soft', w: 10 });
      const atilan = Math.max(1, Math.round(7 - na * 5));
      s += S.akis(TUBUL, t, { renk: 'accent', n: atilan, hiz: 0.12, r: 3.6 });
      /* proksimalde Na⁺ ile birlikte Li⁺ geri emilimi */
      const ng = 2 + Math.round(na * 4);
      for (let k = 0; k < ng; k++) {
        const x = 100 + k * (92 / Math.max(1, ng - 1));
        s += S.ok([ [x, 56], [x, 36] ], { renk: 'warn', w: 1.6 });
        s += S.akis([ [x + 5, 58], [x + 5, 30] ], t + k * 0.3, { renk: 'accent', n: 1, hiz: 0.5, r: 3 });
      }
      /* diüretik etki yerleri */
      if (na > 0) {
        s += `<g style="opacity:${f1(0.35 + na * 0.65)}">${hex(S, 236, 170, 8, 'warn')}${hex(S, 286, 108, 8, 'warn')}</g>`;
        s += S.t(250, 174, 'Asa', { c: 'k', renk: 'warn' }) + S.t(286, 132, 'Tiazida', { a: 'middle', c: 'k', renk: 'warn' });
      }
      /* idrar */
      s += P(S, 'M330 268 C322 282 324 292 330 294 C336 292 338 282 330 268 Z', 'accent-soft', 'accent', 1.6);
      s += S.t(dar ? 320 : 344, dar ? 284 : 288, dar ? 'Li⁺ en orina' : 'Eliminación urinaria de Li⁺', { a: dar ? 'end' : 'start', c: 'k' });
      s += S.t(60, 112, 'Glomérulo', { a: 'middle', c: 'k m' });
      s += S.t(96, 12, dar ? 'Sangre' : 'Reabsorción a la sangre', { c: 'k', renk: 'crit' });
      s += S.t(140, 106, 'Túbulo proximal', { a: 'middle', c: 'k m' });
      s = '<g transform="translate(0,14)">' + s + '</g>';
      /* kan lityum düzeyi göstergesi */
      const gx = dar ? 20 : 392, gy = dar ? 344 : 150, gw = dar ? 320 : 230, zw = gw / 3, b = litBolge(p), u = litPos(p);
      s += S.t(gx, gy - 40, 'Litemia', { c: 'b' });
      const ad = [ ['0,8–1,0', 'mEq/L'], ['Tóxico'], ['Niveles', 'más altos'] ], rk = ['ok', 'warn', 'crit'];
      rk.forEach((r, k) => {
        s += S.kutu(gx + k * zw + 1, gy, zw - 2, 22, { r: 5, dolgu: k === b ? r : r + '-soft', renk: r, w: k === b ? 2.4 : 1.2 });
        s += S.t(gx + k * zw + zw / 2, gy + 42, ad[k], { a: 'middle', c: k === b ? 'b k' : 'k', renk: k === b ? r : 'muted', lh: 15 });
      });
      const px = gx + u * gw;
      s += P(S, `M${f1(px)} ${gy - 4} l-8 -14 h16 Z`, 'ink', 'paper', 1);
      s += S.t(gx, gy + 90, LIT_BOLGE[b].bulgu, { c: 'b k', renk: LIT_BOLGE[b].renk, lh: 18 });
      return s;
    },
    metin: (p) => LIT_BOLGE[litBolge(p)].metin
  });

  /* ---------- 4) Antipsikotikler: EKG değişiklikleri ve torsades ---------- */
  function vuru(x0, s, by, o) {
    const pts = [], q = x0 + o.pr * s, jt = q + 90 * s, tb = q + (o.qt - 180) * s, te = q + o.qt * s;
    for (let x = x0; x <= x0 + 80 * s; x += 2) pts.push([x, by - 8 * Math.sin(Math.PI * (x - x0) / (80 * s))]);
    pts.push([q, by], [q + 15 * s, by + 6], [q + 40 * s, by - 55], [q + 65 * s, by + 14], [jt, by + o.st]);
    pts.push([tb, by + o.st]);
    for (let x = tb; x <= te; x += 2) { const u = (x - tb) / (te - tb); pts.push([x, by + o.st * (1 - u) - o.ta * Math.sin(Math.PI * u)]); }
    pts.push([x0 + o.rr * s, by]);
    return { pts, q, te };
  }
  const EKG = {
    normal: { ad: 'ECG normal', pr: 160, qt: 380, ta: 16, st: 0, rr: 900,
      metin: 'Trazado normal de comparación: los intervalos PR y QT son cortos y la onda T es evidente. Los antipsicóticos se mantienen en el perioperatorio. [[K7 s. 1168]]' },
    ap: { ad: 'Efecto de los antipsicóticos', pr: 230, qt: 540, ta: 5, st: 6, rr: 900,
      metin: 'Los antipsicóticos pueden causar aplanamiento de la onda T, descenso del ST y prolongación del PR y del QT; también producen un bloqueo α leve y un efecto anticolinérgico. En algunos pacientes disminuye la necesidad de anestésico y aparece hipotensión. [[K7 s. 1168]]' },
    tdp: { ad: 'Riesgo de torsades', pr: 230, qt: 540, ta: 5, st: 6, rr: 780, tdp: true,
      metin: 'La prolongación del PR y del QT puede aumentar el riesgo de torsades de pointes. Mientras se mantienen los fármacos en el perioperatorio, se monitoriza el ECG. [[K7 s. 1168]]' }
  };
  VIZ.kl09c_antipsikotik = (el) => SEKIL.sahne(el, {
    baslik: 'Cambios del ECG con antipsicóticos',
    vb: [640, 260], vbDar: [360, 280], hareket: true,
    secenek: { id: 's', ad: 'ECG', liste: Object.keys(EKG).map((d) => ({ d, ad: EKG[d].ad })) },
    ciz(S, t, p) {
      const e = EKG[p.s], W = S.w, dar = S.dar, by = 120, x0 = 14, x1 = W - 14;
      let s = '';
      for (let x = x0; x <= x1; x += 20) s += S.cizgi([ [x, 20], [x, 220] ], { renk: 'crit-soft', w: 1 });
      for (let y = 20; y <= 220; y += 20) s += S.cizgi([ [x0, y], [x1, y] ], { renk: 'crit-soft', w: 1 });
      const sc = dar ? 0.3 : 0.32;
      const v = vuru(x0 + 10, sc, by, e);
      let pts = v.pts.slice();
      if (e.tdp) {
        const xs = pts[pts.length - 1][0];
        for (let x = xs; x <= x1; x += 1.5) { const u = x - xs, A = 18 + 30 * Math.abs(Math.sin(Math.PI * u / (dar ? 130 : 200))); pts.push([x, by - 10 - A * Math.sin(2 * Math.PI * u / 16)]); }
      } else {
        let xs = pts[pts.length - 1][0];
        while (xs + e.rr * sc <= x1 + 1) { const w2 = vuru(xs, sc, by, e); pts = pts.concat(w2.pts); xs = w2.pts[w2.pts.length - 1][0]; }
        pts.push([x1, by]);
      }
      s += S.cizgi(pts, { renk: 'ink', w: 2.2 });
      const kz = Math.min(0.999, (t * 0.25) % 1), c = S.boyunca(pts, kz);
      s += S.daire(c[0], c[1], 5, { dolgu: 'accent', renk: 'paper', w: 1.5 });
      const ac = e.qt > 400 ? 'crit' : 'basic';
      s += S.ok([ [x0 + 10, 186], [v.q, 186] ], { renk: ac, cift: true, w: 2 }) + S.t((x0 + 10 + v.q) / 2, 180, e.qt > 400 ? 'PR ↑' : 'PR', { a: 'middle', c: 'b k', renk: ac });
      s += S.ok([ [v.q, 210], [v.te, 210] ], { renk: ac, cift: true, w: 2 }) + S.t((v.q + v.te) / 2, 204, e.qt > 400 ? 'QT ↑' : 'QT', { a: 'middle', c: 'b k', renk: ac });
      if (e.st) {
        s += S.t(v.te - 30, by - 34, 'T aplanada', { a: 'middle', c: 'k', renk: 'crit' });
        s += S.t(v.q + 110 * sc, by + 30, 'ST ↓', { a: 'middle', c: 'k', renk: 'crit' });
      }
      if (e.tdp) s += S.rozet(dar ? W * 0.68 : W * 0.7, 40, 'Torsades de pointes', { dolgu: 'crit-soft', renk: 'crit' });
      return s;
    },
    metin: (p) => EKG[p.s].metin
  });

  /* ---------- 5) NMS: D2 blokajından ısı, kas ve böbreğe ---------- */
  function termometre(S, x, y, h, v, renk) {
    let s = S.kutu(x - 8, y, 16, h, { r: 8, dolgu: 'paper', renk: 'line', w: 1.8 });
    s += S.daire(x, y + h + 8, 15, { dolgu: renk, renk: 'line', w: 1.8 });
    const hh = (h - 8) * v;
    s += S.kutu(x - 4, y + h - hh, 8, hh + 6, { r: 4, dolgu: renk, renk });
    for (let k = 1; k < 5; k++) s += S.cizgi([ [x + 8, y + k * h / 5], [x + 14, y + k * h / 5] ], { renk: 'muted', w: 1.2 });
    return s;
  }
  function kasLifi(S, x1, x2, y, h, sert) {
    let s = P(S, `M${x1 + 10} ${y} L${x2 - 10} ${y} A10 ${h / 2} 0 0 1 ${x2 - 10} ${y + h} L${x1 + 10} ${y + h} A10 ${h / 2} 0 0 1 ${x1 + 10} ${y} Z`, 'crit-soft', sert ? 'crit' : 'clin', sert ? 2.6 : 1.8);
    const ad = sert ? 6 : 11;
    for (let x = x1 + 16; x < x2 - 12; x += ad) s += S.cizgi([ [x, y + 4], [x, y + h - 4] ], { renk: sert ? 'crit' : 'clin', w: 1.2, soluk: !sert });
    return s;
  }
  const bobrek = (S, x, y) => P(S, `M${x - 4} ${y - 30} C${x + 28} ${y - 34} ${x + 32} ${y + 30} ${x - 4} ${y + 30} C${x - 20} ${y + 30} ${x - 24} ${y + 10} ${x - 11} ${y + 5} C${x - 4} ${y + 2} ${x - 4} ${y - 6} ${x - 11} ${y - 9} C${x - 24} ${y - 14} ${x - 20} ${y - 30} ${x - 4} ${y - 30} Z`, 'warn-soft', 'warn', 2);
  const nmsYer = (S) => S.dar
    ? { g: geo(180, 140, 8), tx: 40, ty: 290, th: 120, m: [90, 340, 290, 44], kx: 140, ky: 420, ex: [200, 340, 420], et: [180, 248] }
    : { g: geo(150, 120, 14), tx: 340, ty: 44, th: 160, m: [394, 622, 52, 46], kx: 440, ky: 210, ex: [530, 622, 210], et: [150, 262] };
  function nmsCiz(S, t, i) {
    const Y = nmsYer(S), g = Y.g;
    const ilac = (x, y) => hex(S, x, y, 7, 'warn');
    const agon = (x, y) => S.daire(x, y, 6, { dolgu: 'ok', renk: 'paper', w: 1 });
    const blok = i === 1 || i === 2;
    let s = sinaps(S, g, { pompa: false, recBlok: blok ? [ilac, ilac, ilac] : i === 3 ? [agon, agon, agon] : null });
    s += S.t(Y.et[0], Y.et[1], ['Sinapsis D2:', 'ganglios basales · hipotálamo'], { a: 'middle', c: 'k m', lh: 16 });
    if (i === 0) {
      g.rec.forEach((x, k) => {
        const u = Math.min(1, ((t * 0.5 + k * 0.2) % 1.4));
        s += ilac(S.lerp(x - 30, x, u), S.lerp(g.yPre + 6, postY(g, x) - 6, u));
      });
      const rx = S.dar ? 180 : 480, ry = S.dar ? 290 : 70;
      [ ['Antipsicótico (horas–semanas)', 'warn'], ['Suspensión brusca de la medicación antiparkinsoniana', 'basic'], ['Petidina · metoclopramida', 'warn'] ].forEach((e, k) => {
        s += S.rozet(rx, ry + k * 44, e[0], { dolgu: e[1] + '-soft', renk: e[1], w: S.dar ? 300 : 260 });
      });
      return s;
    }
    s += S.akis(salim(g, 1), t, { renk: 'accent', n: 2, hiz: 0.4, r: 3.4 });
    const isi = i === 3 ? Math.max(0.35, 0.9 - (t % 6) * 0.1) : i === 1 ? Math.min(0.9, 0.35 + (t % 6) * 0.12) : 0.92;
    s += termometre(S, Y.tx, Y.ty, Y.th, isi, isi > 0.6 ? 'crit' : 'ok');
    s += S.t(Y.tx, Y.ty + Y.th + 44, 'Temperatura', { a: 'middle', c: 'k' });
    const [m1, m2, my, mh] = Y.m;
    s += kasLifi(S, m1, m2, my, mh, i !== 3);
    s += S.t((m1 + m2) / 2, my - 8, i === 3 ? 'Músculo: dantroleno' : 'Rigidez muscular', { a: 'middle', c: 'b k', renk: i === 3 ? 'ok' : 'crit' });
    if (i === 3) s += hex(S, m2 - 22, my + mh / 2, 9, 'ok') + S.t(g.cx, g.yPost + 40, 'Bromocriptina', { a: 'middle', c: 'b k', renk: 'ok' });
    s += bobrek(S, Y.kx, Y.ky);
    s += S.t(Y.kx + 30, Y.ky + 4, 'Riñón', { c: 'k' });
    const [e1, e2, ey] = Y.ex;
    const ekg = [];
    for (let x = e1; x <= e2; x += 2) { const u = x - e1; ekg.push([x, ey - (i === 2 ? 14 * Math.max(0, Math.sin(u / (6 + 4 * Math.sin(u / 23)))) ** 6 : 12 * Math.max(0, Math.sin(u / 7)) ** 8)]); }
    s += S.cizgi(ekg, { renk: i === 2 ? 'crit' : 'muted', w: 1.8 });
    s += S.t((e1 + e2) / 2, ey + 22, i === 2 ? 'Inestabilidad autonómica' : 'Ritmo', { a: 'middle', c: 'k', renk: i === 2 ? 'crit' : 'muted' });
    if (i === 2) {
      s += S.akis([ [(m1 + m2) / 2, my + mh], [(m1 + m2) / 2 - 20, (my + mh + Y.ky) / 2], [Y.kx + 4, Y.ky - 30] ], t, { renk: 'warn', n: 4, hiz: 0.4, r: 4 });
      s += S.t((m1 + m2) / 2 + 8, my + mh + 20, 'CK ↑ · rabdomiólisis', { c: 'k', renk: 'warn' });
      s += S.rozet(S.dar ? 180 : 480, S.dar ? 480 : 276, 'Mortalidad 20–30% (riñón / arritmia)', { dolgu: 'crit-soft', renk: 'crit' });
    }
    return s;
  }
  const NMS_ADIM = [
    { ad: 'Desencadenante', metin: 'El SNM puede aparecer horas o semanas después de iniciar el tratamiento antipsicótico; la suspensión brusca de la medicación antiparkinsoniana, la petidina y la metoclopramida también pueden desencadenarlo. [[K7 s. 1169]]' },
    { ad: 'Bloqueo D2', metin: 'El bloqueo de la dopamina en los ganglios basales y el hipotálamo altera la termorregulación; en su forma grave, el cuadro se parece a la hipertermia maligna. [[K7 s. 1169]]' },
    { ad: 'Cuadro clínico', metin: 'Se observan rigidez muscular, hipertermia, rabdomiólisis, inestabilidad autonómica, alteración de la conciencia y, con frecuencia, CK elevada; la mortalidad se acerca al 20–30% y las muertes se deben sobre todo a insuficiencia renal o arritmias. [[K7 s. 1169]]' },
    { ad: 'Tratamiento', metin: 'Se suspende de inmediato el agente responsable y se inician cuidados de soporte; se han usado dantroleno y bromocriptina. Diagnóstico diferencial: síndrome serotoninérgico, hipertermia maligna, catatonia maligna e intoxicaciones agudas como la de cocaína. [[K7 s. 1169]]' }
  ].map((a, i) => ({ ...a, ciz: (S, t) => nmsCiz(S, t, i) }));
  VIZ.kl09c_nms = (el) => SEKIL.adim(el, {
    baslik: 'Síndrome neuroléptico maligno: del bloqueo D2 a los órganos',
    vb: [640, 300], vbDar: [360, 500], oto: false, hareket: true,
    adimlar: NMS_ADIM
  });

  /* ---------- 6) Madde kullanımı: anestezik gereksinimi (Tablo 28–4) ---------- */
  const MADDE = [ ['Opioides', -1, 1], ['Barbitúricos', -1, 1], ['Alcohol', -1, 1], ['Cannabis', -1, 0], ['Benzodiacepinas', -1, 1], ['Anfetaminas', 1, -1, true], ['Cocaína', 1, 0, true], ['Fenciclidina', -1, null] ];
  const MAD_METIN = {
    iki: 'Una misma sustancia puede actuar en sentido opuesto en la exposición aguda y en la crónica: en la aguda, la mayoría reducen la necesidad de anestésico y, en la crónica, la mayoría la aumentan. El consumo crónico de cannabis o cocaína no modifica la necesidad de anestésico; el de la fenciclidina se desconoce. [[K7 s. 1170]]',
    akut: 'En la exposición aguda, la mayoría de las sustancias reducen la necesidad; las anfetaminas y la cocaína la aumentan, con marcada estimulación simpática. Ante una intoxicación aguda o una abstinencia, se pospone el procedimiento electivo; el consumo agudo de cocaína puede causar hipertensión y arritmias. [[K7 s. 1169–1171]]',
    kronik: 'En el consumo crónico, la necesidad aumenta con opioides, barbitúricos, alcohol y benzodiacepinas, y disminuye con anfetaminas. Como la tolerancia es impredecible, se consideran la anestesia con agentes volátiles para ajustar fácilmente la profundidad anestésica y la monitorización de la conciencia intraoperatoria. El consumo crónico de cocaína puede causar hipotensión. [[K7 s. 1170–1171]]'
  };
  VIZ.kl09c_madde = (el) => SEKIL.sahne(el, {
    baslik: 'Necesidad de anestésico en el consumo agudo y crónico de sustancias',
    vb: [640, 340], vbDar: [360, 400], hareket: true, sure: 2, dongu: false,
    secenek: { id: 'm', ad: 'Exposición', liste: [{ d: 'iki', ad: 'Ambas' }, { d: 'akut', ad: 'Aguda' }, { d: 'kronik', ad: 'Crónica' }] },
    ciz(S, t, p) {
      const dar = S.dar, W = S.w, lx = dar ? 8 : 20, x0 = dar ? 132 : 210, x1 = W - (dar ? 14 : 30), cx = (x0 + x1) / 2, sx = (x1 - x0) / 2 * 0.78;
      const top = 54, rh = (S.h - top - 40) / MADDE.length, u = Math.min(1, t / 1.2);
      let s = S.kutu(x0, top - 8, cx - x0, S.h - top - 26, { r: 8, dolgu: 'basic-soft', renk: 'basic-soft', w: 1 });
      s += S.kutu(cx, top - 8, x1 - cx, S.h - top - 26, { r: 8, dolgu: 'warn-soft', renk: 'warn-soft', w: 1 });
      s += S.t(x0 + 8, top - 18, dar ? '↓ disminuye' : '↓ La necesidad disminuye', { c: 'b k', renk: 'basic' });
      s += S.t(x1 - 8, top - 18, dar ? 'aumenta ↑' : 'Necesidad aumentada ↑', { a: 'end', c: 'b k', renk: 'warn' });
      s += S.cizgi([ [cx, top - 8], [cx, S.h - 34] ], { renk: 'muted', w: 1.5, kesik: true });
      if (!dar) s += S.t(cx, S.h - 16, '0 = sin cambio', { a: 'middle', c: 'k m' });
      MADDE.forEach(([ad, ak, kr, sem], k) => {
        const y = top + rh * (k + 0.5);
        s += S.t(lx, y + 5, dar ? ad.replace('Benzodiacepinas', 'Benzodiacepina') : ad, { c: 'k' });
        s += S.cizgi([ [x0 + 6, y], [x1 - 6, y] ], { renk: 'line', w: 1 });
        if (p.m !== 'kronik') {
          const x = cx + ak * sx * u;
          s += S.cizgi([ [cx, y - 4], [x, y - 4] ], { renk: 'clin', w: 3 }) + S.daire(x, y - 4, 7, { dolgu: 'clin', renk: 'paper', w: 1.5 });
          if (sem) s += S.t(x + 12, y, '*', { c: 'b', renk: 'crit' });
        }
        if (p.m !== 'akut') {
          if (kr == null) s += S.t(cx + 14, y + 9, '?', { c: 'b', renk: 'basic' });
          const x = cx + (kr || 0) * sx * u;
          s += S.cizgi([ [cx, y + 5], [x, y + 5] ], { renk: 'basic', w: 3, kesik: true }) + S.daire(x, y + 5, 6, { dolgu: 'paper', renk: 'basic', w: 2.4 });
        }
      });
      const ly = S.h - 16;
      s += S.daire(lx + 6, ly - 4, 6, { dolgu: 'clin', renk: 'paper' }) + S.t(lx + 16, ly, 'Aguda', { c: 'k' });
      s += S.daire(lx + 66, ly - 4, 6, { dolgu: 'paper', renk: 'basic', w: 2.4 }) + S.t(lx + 76, ly, 'Crónica', { c: 'k' });
      s += S.t(x1, ly, dar ? '* simpático' : '* estímulo simpático', { a: 'end', c: 'k', renk: 'crit' });
      return s;
    },
    metin: (p) => MAD_METIN[p.m]
  });

  /* ---------- 7) EKT: iki fazlı otonom yanıt (kalp hızı–zaman) ---------- */
  const EKT_KH = {
    yok: { ad: 'Sin intervención', br: 55, ta: 86,
      metin: 'Tras el estímulo aparece primero una descarga parasimpática: bradicardia (<30 lpm, a veces asistolia transitoria) y aumento de las secreciones. Después, típicamente durante unos minutos, hipertensión y taquicardia; arritmias, cambios de la onda T y aumentos transitorios del FSC, de la PIC y de las presiones intragástrica e intraocular. [[K7 s. 1172]]' },
    gli: { ad: 'Glicopirrolato', br: 20, ta: 86,
      metin: 'La premedicación con glicopirrolato evita la abundante secreción que acompaña a la convulsión y atenúa la bradicardia; el efecto parasimpático exagerado se trata con atropina. [[K7 s. 1173]]' },
    sem: { ad: 'NTG · nifedipino · bloqueante α/β', br: 55, ta: 40,
      metin: 'En el paciente con reserva cardiovascular limitada, la nitroglicerina, el nifedipino y los bloqueantes α/β controlan los signos simpáticos; una dosis alta de bloqueante β (esmolol 200 mg) puede acortar la duración de la convulsión. [[K7 s. 1173–1174]]' }
  };
  const khEgri = (x, o) => {
    if (x < 20) return 80;
    const u = x - 40;
    return 80 - o.br * Math.exp(-(((x - 32) / 7) ** 2)) + (u > 0 ? o.ta * (1 - Math.exp(-u / 15)) * Math.exp(-u / 140) : 0);
  };
  VIZ.kl09c_ekt_faz = (el) => SEKIL.grafik(el, {
    baslik: 'Curso bifásico de la frecuencia cardiaca en la convulsión de la TEC',
    vb: [640, 320], vbDar: [380, 360],
    x: { min: 0, max: 300, ad: 'Tiempo tras el estímulo (s)', adimlar: [0, 60, 120, 180, 240, 300] },
    y: { min: 0, max: 160, ad: 'FC (lpm)', adimlar: [0, 30, 80, 120, 160] },
    secenek: { id: 'o', ad: 'Intervención', liste: Object.keys(EKT_KH).map((d) => ({ d, ad: EKT_KH[d].ad })) },
    bolgeler: () => [{ x1: 50, x2: 80, renk: 'ok-soft' }],
    egriler: [
      { f: (x) => khEgri(x, EKT_KH.yok), renk: 'muted', kesik: true, w: 2, goster: (p) => p.o !== 'yok' },
      { f: (x, p) => khEgri(x, EKT_KH[p.o]), renk: 'crit', w: 3 }
    ],
    yatay: () => [{ y: 30, ad: '30/min', renk: 'basic' }],
    dikey: () => [{ x: 20, ad: 'Estímulo', renk: 'accent' }],
    ek: (S, p, X, Y) => {
      const o = EKT_KH[p.o];
      return S.t(X(36), Y(khEgri(32, o)) + 22, '1 · parasimpática', { c: 'b k', renk: 'basic' }) +
        S.t(X(100), Y(Math.max(khEgri(75, o), khEgri(75, EKT_KH.yok))) - 12, '2 · simpática (unos min)', { c: 'b k', renk: 'crit' });
    },
    okuma: (p) => EKT_KH[p.o].metin
  });

  /* ---------- 8) EKT: ajanların nöbet süresine etkisi (EEG + izole kol) ---------- */
  const EKT_AJAN = {
    meto: { ad: 'Metohexital', L: 45,
      metin: 'Tras una preoxigenación adecuada, lo más habitual es elegir metohexital (0,5–1 mg/kg); a dosis muy pequeñas puede aumentar la actividad convulsiva. La amnesia solo se necesita desde el BNM hasta la convulsión (1–5 min); la succinilcolina (0,25–0,5 mg/kg) proporciona relajación desde el estímulo hasta el final de la convulsión, y se ventila con mascarilla hasta que vuelve la respiración espontánea. [[K7 s. 1172–1173]]' },
    prop: { ad: 'Propofol (dosis alta)', L: 24,
      metin: 'Se puede usar propofol (1–1,5 mg/kg), pero las dosis más altas reducen la duración de la convulsión. Como la mayoría de los agentes de inducción son anticonvulsivantes, se administran a dosis pequeñas. [[K7 s. 1172–1173]]' },
    benzo: { ad: 'Benzodiacepina', L: 21,
      metin: 'Las benzodiacepinas elevan el umbral convulsivo y acortan la duración; además, con cada sesión sucesiva es frecuente que el umbral aumente. [[K7 s. 1173]]' },
    ket: { ad: 'Ketamina', L: 66,
      metin: 'La ketamina prolonga la convulsión, pero en general no se usa por el despertar tardío, las náuseas, la ataxia y las alucinaciones al despertar; el etomidato también prolonga la recuperación. [[K7 s. 1173]]' },
    hv: { ad: 'Hiperventilación · cafeína', L: 62,
      metin: 'La hiperventilación (de rutina en algunos centros) y la cafeína administrada lentamente por vía IV (125–250 mg) pueden prolongar la convulsión sin aumentar el estímulo. La convulsión se vigila en el EEG sin procesar o en el brazo con torniquete inflado antes de la succinilcolina. [[K7 s. 1173]]' },
    esm: { ad: 'Esmolol 200 mg', L: 27,
      metin: 'Un bloqueante β a dosis alta (esmolol 200 mg) puede reducir la duración de la convulsión. Un paciente con marcapasos puede recibir TEC; se deja un imán a mano para pasar el marcapasos al modo de frecuencia fija si es necesario. [[K7 s. 1174]]' }
  };
  VIZ.kl09c_ekt_ilac = (el) => SEKIL.sahne(el, {
    baslik: 'Duración de la convulsión de la TEC: EEG y brazo aislado',
    vb: [640, 300], vbDar: [360, 310], hareket: true, sure: 10,
    secenek: { id: 'e', ad: 'Agente', liste: Object.keys(EKT_AJAN).map((d) => ({ d, ad: EKT_AJAN[d].ad })) },
    ciz(S, t, p) {
      const a = EKT_AJAN[p.e], dar = S.dar, W = S.w, x0 = dar ? 64 : 92, x1 = W - 14, T = 120, U0 = 10;
      const X = (s) => x0 + (s / T) * (x1 - x0);
      const yE = 86, yM = 186, hedef = a.L >= 30 && a.L <= 60, rk = hedef ? 'ok' : 'warn';
      let s = S.kutu(X(U0 + 30), 26, X(U0 + 60) - X(U0 + 30), 206, { r: 4, dolgu: 'ok-soft', renk: 'ok-soft', w: 1 });
      s += S.t((X(U0 + 30) + X(U0 + 60)) / 2, 20, 'Objetivo 30–60 s', { a: 'middle', c: 'b k', renk: 'ok' });
      s += S.cizgi([ [X(U0), 26], [X(U0), 232] ], { renk: 'accent', w: 2, kesik: true }) + S.t(X(U0) + 4, 246, 'Estímulo', { c: 'k', renk: 'accent' });
      const eeg = [], emg = [];
      for (let x = x0; x <= x1; x += 1.5) {
        const sec = (x - x0) / (x1 - x0) * T, rel = sec - U0;
        let ye = Math.sin(x * 1.7) * 3 + Math.sin(x * 0.63) * 2, ym = 0;
        if (rel > 0 && rel < a.L) {
          const fz = (rel % 2.2) / 2.2;
          ye = (fz < 0.18 ? -32 * Math.sin(Math.PI * fz / 0.18) : 14 * Math.sin(Math.PI * (fz - 0.18) / 0.82)) * (rel < 3 ? rel / 3 : 1);
          ym = rel < a.L * 0.3 ? 18 * Math.sin(x * 2.3) : (Math.sin(rel * 1.6) > 0.3 ? 20 * Math.sin(x * 2.1) : 0);
        } else if (rel >= a.L) ye = Math.sin(x * 1.7) * 0.8;
        eeg.push([x, yE + ye]); emg.push([x, yM + ym]);
      }
      s += S.cizgi(eeg, { renk: 'basic', w: 1.6 }) + S.cizgi(emg, { renk: 'clin', w: 1.4 });
      s += S.cizgi([ [X(U0), 136], [X(U0 + a.L), 136] ], { renk: rk, w: 3 });
      s += S.t(X(U0 + a.L) + 6, 141, `≈${a.L} s`, { c: 'b k', renk: rk });
      s += S.t(8, yE - 4, ['EEG', '(bruto)'], { c: 'b k', lh: 16 }) + S.t(8, yM - 4, dar ? ['Brazo', 'aislado'] : ['Brazo aislado', '(torniquete)'], { c: 'b k', lh: 16 });
      const cx = X(Math.min(T, (t / 10) * T));
      s += S.cizgi([ [cx, 30], [cx, 228] ], { renk: 'muted', w: 1, soluk: true });
      [0, 30, 60, 90, 120].forEach((v) => { s += S.t(X(v), 272, String(v), { a: 'middle', c: 'k m' }); });
      s += S.t(x1, dar ? 300 : 294, dar ? 's' : 'segundos (esquema)', { a: 'end', c: 'k m' });
      return s;
    },
    metin: (p) => EKT_AJAN[p.e].metin
  });

  VIZ.kl09c_ekt_duzen = (el) => SEKIL.cizim(el, {
    baslik: 'Preparación de la TEC y técnica del torniquete en el brazo aislado',
    giris: 'Examine la colocación bilateral de los electrodos, la preparación del imán y del equipo de TEC, y el brazo aislado con torniquete antes de la succinilcolina. [[K7 s. 1171–1174]]',
    gorunumler: [
      {
        ad: 'Disposición del paciente y del equipo',
        resim: '../img/klinik/09c-ekt-duzen.webp',
        en: 1024, boy: 687,
        noktalar: [
          { x: 835, y: 158, ad: 'Electrodos de estimulación bilaterales', metin: 'El estímulo eléctrico se aplica a uno o a los dos hemisferios cerebrales; la pérdida progresiva de memoria es más frecuente cuando los electrodos se colocan de forma bilateral. [[K7 s. 1171]]' },
          { x: 785, y: 112, ad: 'Electrodos de EEG bruto', metin: 'La actividad convulsiva a veces se vigila con el EEG sin procesar. [[K7 s. 1173]]' },
          { x: 565, y: 245, ad: 'Brazo derecho con torniquete', metin: 'Antes de inyectar la succinilcolina se infla un torniquete alrededor de un brazo (en la imagen, el manguito); el BNM no llega a ese brazo y se puede observar actividad motora convulsiva en él. [[K7 s. 1173]]' },
          { x: 895, y: 275, ad: 'Mascarilla y bolsa autohinchable', metin: 'Se mantiene la ventilación controlada con mascarilla, con bolsa o circuito circular, hasta que vuelve la respiración espontánea. [[K7 s. 1173]]' },
          { x: 582, y: 452, ad: 'Vía IV', metin: 'Para una inducción de acción corta se administran en general metohexital (0,5–1 mg/kg) y el relajante muscular succinilcolina (0,25–0,5 mg/kg). [[K7 s. 1173]]' },
          { x: 672, y: 245, ad: 'ECG y pulsioxímetro', metin: 'La monitorización debe ser similar a la de otras anestesias generales. [[K7 s. 1173]]' },
          { x: 486, y: 115, ad: 'Estimulador de TEC', metin: 'El objetivo es provocar una convulsión generalizada terapéutica que dure 30–60 segundos. [[K7 s. 1171]]' },
          { x: 448, y: 185, ad: 'Imán (para el marcapasos)', metin: 'En el paciente con marcapasos se deja un imán a mano para poder pasar el dispositivo al modo de frecuencia fija cuando sea necesario. [[K7 s. 1174]]' }
        ]
      },
      {
        ad: 'Signo del brazo aislado',
        resim: '../img/klinik/09c-izole-kol.webp',
        en: 1024, boy: 687,
        noktalar: [
          { x: 315, y: 275, ad: 'Torniquete inflado', metin: 'El torniquete inflado alrededor de un brazo antes de la succinilcolina impide que el BNM llegue a ese brazo. [[K7 s. 1173]]' },
          { x: 845, y: 382, ad: 'Antebrazo y mano en contracción', metin: 'En el brazo con torniquete se observa actividad motora convulsiva a pesar del BNM. [[K7 s. 1173]]' },
          { x: 745, y: 145, ad: 'Brazo contralateral flácido (BNM eficaz)', metin: 'En los brazos sin torniquete, el BNM produce relajación muscular y así se evitan las lesiones musculoesqueléticas por la convulsión. [[K7 s. 1172–1173]]' }
        ]
      }
    ]
  });
})();
