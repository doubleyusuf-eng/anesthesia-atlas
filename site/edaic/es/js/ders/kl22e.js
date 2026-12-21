(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak yardımcılar ---------- */
  const AK = (k, i) => (typeof KL22E_AKIS !== 'undefined' ? KL22E_AKIS[k][i][4] : '');
  const yol = (S, d, dolgu, cizgi, w = 2, ek = '') =>
    `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(cizgi)}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${ek}/>`;
  const elips = (S, cx, cy, rx, ry, dolgu, cizgi, w = 1.5, ek = '') =>
    `<ellipse cx="${S.f(cx)}" cy="${S.f(cy)}" rx="${S.f(rx)}" ry="${S.f(ry)}" fill="${S.renk(dolgu)}" stroke="${S.renk(cizgi)}" stroke-width="${w}"${ek}/>`;
  const sol = (s, o) => `<g opacity="${o}">${s}</g>`;
  const ar = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
  const yumus = (pts) => {
    let d = `M${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const m = [(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2];
      d += ` Q${pts[i][0]} ${pts[i][1]} ${m[0]} ${m[1]}`;
    }
    const z = pts[pts.length - 1];
    return d + ` L${z[0]} ${z[1]}`;
  };

  /* Model 600 birim genişliğinde çizilir; dar ekranda grup ölçeklenir, yazılar grup dışında kalır. */
  function yer(S, oy, mh = 292) {
    const k = S.dar ? (S.w - 16) / 600 : 1, x0 = S.dar ? 8 : (S.w - 600) / 2;
    return {
      k, X: (x) => x0 + x * k, Y: (y) => oy + y * k, alt: oy + mh * k,
      g: (s) => `<g transform="translate(${S.f(x0)} ${S.f(oy)}) scale(${k.toFixed(4)})">${s}</g>`
    };
  }
  const yumusak = { accent: 1, basic: 1, clin: 1, ok: 1, warn: 1, crit: 1 };
  function lej(S, y, og) {
    let s = '';
    og.forEach(([r, yz], i) => {
      const x = S.dar ? 14 : 22 + i * (S.w - 30) / og.length, yy = S.dar ? y + i * 23 : y;
      s += `<circle cx="${S.f(x)}" cy="${S.f(yy - 5)}" r="6" fill="${S.renk(yumusak[r] ? r + '-soft' : 'paper')}" stroke="${S.renk(r)}" stroke-width="2.4"/>` +
        S.t(x + 12, yy, yz, { c: 'k' });
    });
    return s;
  }
  const lejH = (S, n) => (S.dar ? n * 23 : 24);

  /* ---------- lomber sagital kesit (kraniyal solda, arka yukarıda) ---------- */
  const SP = [105, 265, 425, 585], ARA = [188, 348, 508];
  const GOV = [ [18, 150], [180, 310], [340, 470], [500, 600]];
  function kokler(S, renk = 'muted', w = 1.6, ek = '') {
    let s = '';
    for (let i = 0; i < 6; i++) {
      const y0 = 191 + i * 3.4, y1 = 176 + i * 9.6;
      s += yol(S, `M96 ${y0} C190 ${y0} 230 ${y1} 330 ${y1} S520 ${y1 + 2} 600 ${y1}`, 'none', renk, w, ek);
    }
    return s;
  }
  function zemin(S) {
    let s = sol(yol(S, 'M0 74 H600 V148 H0 Z', 'clin-soft', 'none', 0), 0.45);
    s += yol(S, 'M0 47 Q150 43 300 47 T600 47 V74 H0 Z', 'warn-soft', 'none', 0);
    s += yol(S, 'M0 47 Q150 43 300 47 T600 47', 'none', 'clin', 3);
    s += yol(S, 'M0 75 H600', 'none', 'line', 1.5);
    s += sol(yol(S, 'M0 148 H600 V162 H0 Z', 'warn-soft', 'none', 0), 0.8);
    ARA.forEach((g) => { s += yol(S, `M${g - 34} 128 Q${g} 122 ${g + 34} 128 V150 Q${g} 154 ${g - 34} 150 Z`, 'warn-soft', 'warn', 2); });
    SP.forEach((c) => {
      s += yol(S, `M${c - 54} 150 L${c - 50} 128 Q${c - 44} 98 ${c - 30} 88 Q${c - 6} 74 ${c + 22} 78 Q${c + 46} 84 ${c + 44} 104 L${c + 42} 128 Q${c + 46} 142 ${c + 58} 150 Z`, 'paper', 'muted', 2);
      s += elips(S, c, 155.5, 22, 3.4, 'basic-soft', 'basic', 1.1);
    });
    s += yol(S, 'M0 162 H600 V234 H0 Z', 'basic-soft', 'none', 0);
    s += yol(S, 'M0 177 Q58 178 78 189 Q92 196 100 199 Q92 202 78 209 Q58 220 0 221 Z', 'paper', 'muted', 2);
    s += kokler(S);
    s += yol(S, 'M0 162 H600 M0 234 H600', 'none', 'accent', 3);
    s += yol(S, 'M0 167 H600 M0 229 H600', 'none', 'basic', 1, ' stroke-dasharray="5 4"');
    s += sol(yol(S, 'M0 235.5 H600 V247 H0 Z', 'warn-soft', 'none', 0), 0.8);
    [95, 265, 435].forEach((x) => { s += elips(S, x, 241, 48, 3.8, 'basic-soft', 'basic', 1.1); });
    s += yol(S, 'M0 248 H600', 'none', 'muted', 1.5);
    GOV.forEach(([a, b]) => { s += `<rect x="${a}" y="250" width="${b - a}" height="40" rx="9" fill="${S.renk('chip')}" stroke="${S.renk('muted')}" stroke-width="2"/>`; });
    [150, 310, 470].forEach((a) => { s += `<rect x="${a + 3}" y="252" width="24" height="36" rx="6" fill="${S.renk('accent-soft')}" stroke="${S.renk('accent')}" stroke-width="1.2"/>`; });
    return `<svg x="0" y="0" width="600" height="292" overflow="hidden">${s}</svg>`;
  }
  function seviye(S, L, soluk) {
    let s = GOV.map(([a, b], i) => S.t(L.X((a + b) / 2), L.Y(276), 'L' + (i + 1), { a: 'middle', c: 'k b m' })).join('');
    s += S.t(L.X(4), L.Y(28), '← craneal', { c: 'k m' }) + S.t(L.X(596), L.Y(28), 'caudal →', { c: 'k m', a: 'end' });
    return soluk ? sol(s, 0.4) : s;
  }
  function igne(S, x, uc, tur = 'tuohy', ust = 6) {
    let s = yol(S, `M${x} ${ust + 13} V${uc}`, 'none', 'ink', 6) + yol(S, `M${x} ${ust + 13} V${uc - 3}`, 'none', 'paper', 2.2);
    s += tur === 'tuohy'
      ? yol(S, `M${x + 3} ${uc - 2} Q${x + 3} ${uc + 6} ${x - 7} ${uc + 6}`, 'none', 'ink', 3.4)
      : yol(S, `M${x - 3} ${uc - 1} L${x} ${uc + 8} L${x + 3} ${uc - 1} Z`, 'ink', 'ink', 1);
    return s + yol(S, `M${x - 11} ${ust} H${x + 11} L${x + 6} ${ust + 15} H${x - 6} Z`, 'clin-soft', 'clin', 2);
  }
  const delik = (S, x) => elips(S, x, 162, 7, 3.4, 'basic-soft', 'paper', 1.5);

  function kesitSahne(el, o) {
    const ekW = o.ekW || 0, ekD = o.ekD || 0, oy = o.oy || 6, oyD = o.oyD || 6;
    return SEKIL.sahne(el, {
      baslik: o.baslik, hareket: true, sure: o.sure || 9,
      vb: (d) => (d ? [360, Math.round(oyD + 292 * 344 / 600 + 22 + 3 * 23 + ekD)] : [640, oy + 292 + 34 + ekW]),
      secenek: { id: 'd', ad: o.secAd || 'Estado', liste: o.durumlar.map((x) => ({ d: x.d, ad: x.ad })) },
      ciz(S, t, p) {
        const D = o.durumlar.find((x) => x.d === p.d), L = yer(S, S.dar ? oyD : oy);
        if (D.tam) return D.tam(S, t);
        let s = L.g((D.soluk ? sol(zemin(S), 0.32) : zemin(S)) + (D.ic ? D.ic(S, t) : '')) + seviye(S, L, D.soluk);
        if (D.et) s += D.et(S, L, t);
        const ly = L.alt + 24;
        s += lej(S, ly, D.lej || []);
        if (o.alt) s += o.alt(S, ly + lejH(S, 3) + (S.dar ? 4 : 10), p.d, t);
        return s;
      },
      metin: (p) => o.durumlar.find((x) => x.d === p.d).metin
    });
  }

  /* zaman ekseni: isaretler [{x, x2, ad, d}] ; secili durum vurgulanır */
  function zaman(S, y, o, secili) {
    const x0 = S.dar ? 22 : 70, x1 = S.dar ? S.w - 22 : S.w - 40, X = (v) => x0 + (x1 - x0) * v / o.max;
    let s = S.t(x0, y, o.ad, { c: 'k b m' });
    const ay = y + 30;
    s += S.ok([ [x0, ay], [x1 + 8, ay] ], { renk: 'muted', w: 1.5 });
    o.ticks.forEach((v) => { s += S.cizgi([ [X(v), ay - 4], [X(v), ay + 4]], { renk: 'muted', w: 1.5 }) + S.t(X(v), ay + 20, v + (v === o.ticks[o.ticks.length - 1] ? ' ' + o.birim : ''), { a: 'middle', c: 'k m' }); });
    o.isaret.forEach((m) => {
      const on = m.d === secili, r = on ? m.renk : 'muted';
      if (m.x2 != null) s += sol(`<rect x="${S.f(X(m.x))}" y="${ay - 9}" width="${S.f(X(m.x2) - X(m.x))}" height="18" rx="9" fill="${S.renk(r + '-soft')}" stroke="${S.renk(r)}" stroke-width="2"${m.kesik ? ' stroke-dasharray="5 4"' : ''}/>`, on ? 1 : 0.35);
      else s += sol(`<circle cx="${S.f(X(m.x))}" cy="${ay}" r="${on ? 8 : 6}" fill="${S.renk(r + '-soft')}" stroke="${S.renk(r)}" stroke-width="2.4"/>`, on ? 1 : 0.35);
      if (on) {
        const tx = m.x2 != null ? (X(m.x) + X(m.x2)) / 2 : X(m.x);
        const a = tx < x0 + 70 ? 'start' : tx > x1 - 70 ? 'end' : 'middle';
        s += S.t(a === 'start' ? Math.max(x0 - 6, tx - 8) : tx, ay - 16, m.ad, { a, c: 'k b', renk: m.renk });
      }
    });
    return s;
  }

  /* ---------- 1) Komplikasyon kaynağı ---------- */
  VIZ.kl22e_risk = (el) => kesitSahne(el, {
    baslik: 'Origen de la complicación · corte sagital lumbar', secAd: 'Origen',
    durumlar: [
      { d: 'yanit', ad: 'Respuesta excesiva', metin: AK('risk', 0),
        ic: (S, t) => { const a = ar(t, 0.4, 5); return elips(S, 348 - 150 * a, 198, 26 + 150 * a, 14 + 12 * a, 'clin-soft', 'clin', 1.6, ' opacity="0.85"') + igne(S, 348, 192, 'kalem'); },
        lej: [ ['clin', 'Fármaco bien situado'], ['clin', 'Extensión craneal excesiva'], ['basic', 'LCR · espacio subaracnoideo'] ] },
      { d: 'girisim', ad: 'Aguja/catéter', metin: AK('risk', 1),
        ic: (S, t) => {
          const a = ar(t, 0.5, 6);
          return elips(S, 348, 100, 16, 34, 'warn-soft', 'warn', 1.5, ' opacity="0.75"') +
            elips(S, 265, 155.5, 22 + 18 * a, 3.4 + 4.5 * a, 'crit-soft', 'crit', 1.8) +
            igne(S, 348, 172) + S.akis([ [343, 166], [332, 157], [300, 154], [280, 152]], t, { renk: 'basic', n: 4, hiz: 0.45, r: 3.2 });
        },
        lej: [ ['basic', 'Orificio dural → fuga de LCR'], ['crit', 'Lesión venosa → sangrado'], ['warn', 'Traumatismo tisular → lumbalgia'] ] },
      { d: 'toksik', ad: 'Toxicidad', metin: AK('risk', 2),
        ic: (S, t) => elips(S, 330, 155.5, 70, 4.6, 'clin-soft', 'clin', 1.8) + igne(S, 348, 153) +
          S.akis([ [346, 156], [300, 156], [200, 155.5], [0, 155.5]], t, { renk: 'clin', n: 6, hiz: 0.35, r: 3.4 }),
        lej: [ ['clin', 'Fármaco en vena epidural'], ['clin', 'Pasa a la circulación sistémica'], ['crit', 'Signos del SNC y cardiacos'] ] }
    ]
  });

  /* ---------- 2) Yükselen blok: düzey + monitör izleri ---------- */
  const abpDalga = (ph) => {
    ph = ((ph % 1) + 1) % 1;
    if (ph < 0.14) return ph / 0.14;
    if (ph < 0.3) return 1 - (ph - 0.14) / 0.16 * 0.36;
    if (ph < 0.34) return 0.64 - (ph - 0.3) / 0.04 * 0.08;
    if (ph < 0.38) return 0.56 + (ph - 0.34) / 0.04 * 0.08;
    return 0.64 * Math.pow(1 - (ph - 0.38) / 0.62, 1.3);
  };
  const ekgDalga = (ph) => {
    ph = ((ph % 1) + 1) % 1;
    if (ph > 0.08 && ph < 0.11) return 0.35 + (ph - 0.08) / 0.03 * 0.6;
    if (ph >= 0.11 && ph < 0.14) return 0.95 - (ph - 0.11) / 0.03 * 0.85;
    if (ph >= 0.14 && ph < 0.17) return 0.1 + (ph - 0.14) / 0.03 * 0.25;
    if (ph > 0.38 && ph < 0.55) return 0.35 + 0.17 * Math.sin((ph - 0.38) / 0.17 * Math.PI);
    return 0.35;
  };
  VIZ.kl22e_yuksek = (el) => SEKIL.sahne(el, {
    baslik: 'Circulación y respiración al ascender el bloqueo', hareket: true, sure: 14,
    vb: (d) => (d ? [360, 412] : [640, 350]),
    secenek: { id: 'd', ad: 'Nivel del bloqueo', liste: [{ d: 'erken', ad: 'Indicio precoz' }, { d: 'yuksek', ad: 'Cervical · alto' }, { d: 'total', ad: 'Raquídea total' }] },
    ciz(S, t, p) {
      const i = { erken: 0, yuksek: 1, total: 2 }[p.d];
      const cx = S.dar ? 30 : 118, hedef = [94, 62, 14][i], lv = S.lerp(262, hedef, ar(t, 0, 3.5));
      let s = `<rect x="${cx - 22}" y="40" width="44" height="258" rx="18" fill="${S.renk('basic-soft')}" stroke="${S.renk('accent')}" stroke-width="2.5"/>`;
      s += `<rect x="${cx - 22}" y="${S.f(Math.max(lv, 8))}" width="44" height="${S.f(298 - Math.max(lv, 8))}" rx="14" fill="${S.renk('clin-soft')}" opacity="0.9"/>`;
      const medulla = i === 2 ? 'crit-soft' : 'paper';
      s += elips(S, cx, 28, 19, 15, medulla, i === 2 ? 'crit' : 'muted', 2, i === 2 ? ` opacity="${S.f(0.65 + 0.35 * Math.sin(t * 3))}"` : '');
      s += yol(S, `M${cx - 9} 40 C${cx - 10} 120 ${cx - 8} 196 ${cx - 5} 214 L${cx} 230 L${cx + 5} 214 C${cx + 8} 196 ${cx + 10} 120 ${cx + 9} 40 Z`, 'paper', 'muted', 2);
      for (let k = -2; k <= 2; k++) s += yol(S, `M${cx + k * 1.5} 226 Q${cx + k * 3} 260 ${cx + k * 6} 294`, 'none', 'muted', 1.4);
      s += S.cizgi([ [cx - 28, lv], [cx + 28, lv] ], { renk: 'clin', w: 2.5, kesik: true });
      if (S.dar) {
        [ ['C', 74], ['T', 162], ['L', 242], ['S', 282]].forEach(([h, y]) => { s += S.t(cx + 30, y, h, { c: 'k b m' }); });
      } else {
        const cal = [ ['Nervios craneales', 30, 2], ['C3–C5 · frénico', 70, 1], ['Brazos', 98, 0], ['Torácico', 162, -1], ['Lumbar', 242, -1], ['Sacro', 282, -1]];
        cal.forEach(([ad, y, e]) => {
          const on = e >= 0 && i >= e && lv <= y + 4;
          s += S.cizgi([ [cx + 24, y - 4], [cx + 34, y - 4]], { renk: on ? 'clin' : 'line', w: 1.5 }) + S.t(cx + 38, y, ad, { c: on ? 'k b' : 'k m', renk: on ? 'clin' : undefined });
        });
      }
      /* monitör izleri */
      const x0 = S.dar ? 76 : 262, x1 = S.w - 14, hh = S.dar ? 62 : 62, ys = S.dar ? [42, 140, 238] : [40, 132, 224];
      const g = ar(t, 0.6, 4.5);
      const M = S.lerp(0.72, [0.62, 0.36, 0.28][i], g), amp = S.lerp(0.34, [0.3, 0.16, 0.12][i], g);
      const per = S.lerp(0.8, [0.8, 1.25, 1.35][i], g);
      const rAmp = S.lerp(1, [0.85, 0.35, 0][i], g), rPer = S.lerp(4.5, [3.4, 3, 3][i], g);
      const hiz = 90;
      const iz = (y0, fn, renk, ad) => {
        const pts = [];
        for (let x = x0; x <= x1; x += 3) { const tt = t - (x1 - x) / hiz; pts.push([x, y0 + hh - fn(tt) * hh]); }
        return `<rect x="${x0 - 6}" y="${y0 - 6}" width="${x1 - x0 + 12}" height="${hh + 12}" rx="8" fill="${S.renk('paper')}" stroke="${S.renk('line')}" stroke-width="1"/>` +
          S.cizgi(pts, { renk, w: 2.2 }) + S.t(x0, y0 - 12, ad, { c: 'k b' });
      };
      s += iz(ys[0], (tt) => M - amp / 2 + amp * abpDalga(tt / per), i ? 'crit' : 'clin', 'Presión arterial');
      s += iz(ys[1], (tt) => ekgDalga(tt / per), 'ok', 'ECG · FC');
      s += iz(ys[2], (tt) => 0.5 + rAmp * 0.4 * Math.sin(2 * Math.PI * tt / rPer), i === 2 ? 'crit' : 'basic', 'Mov. respiratorio');
      const og = [
        [ ['warn', 'Náuseas: antes de caer la PA'], ['warn', 'Entumecimiento y debilidad en los brazos'], ['warn', 'Disnea'] ],
        [ ['crit', 'Hipotensión grave'], ['crit', 'Bradicardia'], ['crit', 'Insuficiencia respiratoria'] ],
        [ ['crit', 'Pérdida de consciencia, apnea'], ['crit', 'Hipoperfusión bulbar'], ['accent', 'Pares craneales afectados'] ]
      ][i];
      return s + lej(S, S.dar ? 334 : 334, og);
    },
    metin: (p) => ({
      erken: AK('yuksek', 0) + ' Las náuseas pueden aparecer antes de que descienda la presión arterial medida. [[K7 s. 1846]]',
      yuksek: 'Un bloqueo que asciende a niveles cervicales produce hipotensión grave, bradicardia e insuficiencia respiratoria. [[K7 s. 1847]] ' + AK('yuksek', 1) + ' ' + AK('yuksek', 2),
      total: 'Un bloqueo con pérdida de consciencia, apnea e hipotensión que alcanza los nervios craneales se denomina bloqueo espinal total. [[K7 s. 1847]] La apnea se debe menos al bloqueo frénico de las raíces C3–C5 que a la hipotensión grave y sostenida, que compromete la perfusión del bulbo raquídeo. [[K7 s. 1847]]'
    })[p.d]
  });

  /* ---------- 3) İlacın gittiği yer ---------- */
  VIZ.kl22e_yer = (el) => kesitSahne(el, {
    baslik: '¿Adónde fue la dosis epidural?', secAd: 'Punta del catéter', ekW: 62, ekD: 66,
    durumlar: [
      { d: 'it', ad: 'Intratecal', metin: AK('yer', 0),
        ic: (S, t) => {
          const a = ar(t, 0.3, 1.8);
          return elips(S, 348, 198, 30 + 300 * a, 30, 'clin-soft', 'clin', 1.4, ' opacity="0.8"') + igne(S, 348, 150) +
            yol(S, 'M346 152 Q344 172 334 184 Q318 196 292 198', 'none', 'clin', 3.4);
        },
        lej: [ ['clin', 'Catéter en el espacio subaracnoideo'], ['clin', '5–10 veces la dosis raquídea'], ['crit', 'Bloqueo espinal total rápido'] ] },
      { d: 'sd', ad: 'Subdural', metin: AK('yer', 1),
        ic: (S, t) => {
          const a = ar(t, 1, 7.5);
          let band = '';
          for (let x = 300; x > 300 - 300 * a; x -= 34) band += `<rect x="${S.f(Math.max(x - 24, 300 - 300 * a))}" y="162.5" width="${S.f(Math.min(24, x - (300 - 300 * a)))}" height="5" rx="2" fill="${S.renk('clin')}"/>`;
          return band + igne(S, 348, 150) + yol(S, 'M346 152 Q344 160 334 164 Q318 165 300 165', 'none', 'clin', 3.4) +
            S.ok([ [150, 182], [40, 182]], { renk: 'clin', w: 2, kesik: true });
        },
        lej: [ ['accent', 'Entre la duramadre y la aracnoides'], ['clin', 'Extensión intracraneal'], ['warn', 'Bloqueo retardado y parcheado'] ] },
      { d: 'dv', ad: 'Intravascular', metin: AK('yer', 2),
        ic: (S, t) => elips(S, 330, 155.5, 70, 4.6, 'clin-soft', 'clin', 1.8) + igne(S, 348, 140) +
          yol(S, 'M346 142 Q344 152 336 155.5 H322', 'none', 'clin', 3.4) +
          S.akis([ [322, 156], [250, 156], [150, 155.5], [0, 155.5]], t, { renk: 'clin', n: 6, hiz: 0.35, r: 3.4 }),
        lej: [ ['clin', 'Catéter en vena epidural'], ['crit', 'Nivel sérico alto'], ['warn', 'Acúfenos, sensación alterada en la lengua'] ] }
    ],
    alt: (S, y, d) => zaman(S, y, {
      ad: 'Inicio de los síntomas', max: 30, ticks: [0, 15, 30], birim: 'min',
      isaret: [{ d: 'it', x: 0.8, ad: 'Por lo general rápido', renk: 'crit' }, { d: 'sd', x: 15, x2: 30, ad: 'Retraso de 15–30 min', renk: 'warn' }, { d: 'dv', x: 0.8, ad: 'Precoz: acúfenos, sensación alterada en la lengua', renk: 'clin' }]
    }, d)
  });

  /* ---------- 4) PDPH mekanizması ---------- */
  function beyin(S, cx, cy, renk = 'clin') {
    return yol(S, `M${cx - 52} ${cy} C${cx - 54} ${cy - 34} ${cx - 22} ${cy - 46} ${cx + 2} ${cy - 40} C${cx + 34} ${cy - 46} ${cx + 56} ${cy - 22} ${cx + 52} ${cy + 2} C${cx + 54} ${cy + 30} ${cx + 26} ${cy + 42} ${cx} ${cy + 38} C${cx - 28} ${cy + 42} ${cx - 54} ${cy + 26} ${cx - 52} ${cy} Z`, renk + '-soft', renk, 2) +
      yol(S, `M${cx - 30} ${cy - 22} q10 10 0 20 q-8 10 4 18 M${cx + 6} ${cy - 30} q-6 14 6 22 q10 10 0 24 M${cx + 32} ${cy - 16} q-10 12 2 22`, 'none', renk, 1.4);
  }
  VIZ.kl22e_bas = (el) => SEKIL.sahne(el, {
    baslik: 'Fuga de LCR, posición y cefalea', hareket: true, sure: 10,
    vb: (d) => (d ? [360, Math.round(8 + 300 * 344 / 600 + 22 + 3 * 23)] : [640, 8 + 300 + 34]),
    secenek: { id: 'd', ad: 'Posición', liste: [{ d: 'yatar', ad: 'Tumbado' }, { d: 'oturur', ad: 'Sentado / de pie' }, { d: 'eslik', ad: 'Hallazgos asociados' }] },
    ciz(S, t, p) {
      const L = yer(S, 8, 300), dik = p.d !== 'yatar', a = ar(t, 0.3, 3);
      let m = '';
      if (!dik) {
        m += elips(S, 110, 150, 92, 82, 'chip', 'muted', 5) + elips(S, 110, 150, 84, 74, 'basic-soft', 'none', 0);
        m += yol(S, 'M196 136 H556 Q574 136 574 150 Q574 164 556 164 H196', 'basic-soft', 'accent', 3);
        m += yol(S, 'M110 76 V104 M70 84 L86 112 M150 84 L134 112', 'none', 'muted', 2);
        m += beyin(S, 110, 150);
        m += elips(S, 500, 164, 6, 3, 'paper', 'accent', 1.5);
        m += S.akis([ [120, 150], [300, 150], [498, 158]], t, { renk: 'basic', n: 3, hiz: 0.12, r: 3 });
        m += S.akis([ [500, 166], [501, 200], [503, 250]], t, { renk: 'basic', n: 2, hiz: 0.22, r: 3.4 });
      } else {
        const dy = 14 * a;
        m += elips(S, 300, 82, 92, 76, 'chip', 'muted', 5) + elips(S, 300, 82, 84, 68, 'basic-soft', 'none', 0);
        m += yol(S, 'M286 150 V276 Q286 292 300 292 Q314 292 314 276 V150', 'basic-soft', 'accent', 3);
        const ger = p.d === 'eslik' ? 'muted' : 'warn';
        m += yol(S, `M300 14 V${48 + dy} M262 22 L${276} ${54 + dy} M338 22 L${324} ${54 + dy}`, 'none', ger, 2 + 1.5 * a);
        if (p.d === 'eslik') {
          m += yol(S, `M226 50 Q244 ${70 + dy} ${256} ${84 + dy}`, 'none', 'crit', 3) + yol(S, `M372 46 Q356 ${64 + dy} ${346} ${78 + dy}`, 'none', 'basic', 3);
          m += elips(S, 364, 54, 10 * a + 1, 6 * a + 1, 'crit-soft', 'crit', 1.6);
        } else {
          m += yol(S, `M226 50 Q244 ${70 + dy} ${256} ${84 + dy}`, 'none', 'muted', 1.6) + yol(S, `M372 46 Q356 ${64 + dy} ${346} ${78 + dy}`, 'none', 'muted', 1.6);
        }
        m += beyin(S, 300, 84 + dy);
        m += elips(S, 314, 262, 3, 6, 'paper', 'accent', 1.5);
        m += S.ok([ [262, 160], [262, 258]], { renk: 'basic', w: 2, cift: true });
        m += S.akis([ [300, 130], [300, 200], [310, 258]], t, { renk: 'basic', n: 4, hiz: 0.3, r: 3 });
        m += S.akis([ [316, 262], [350, 268], [392, 288]], t, { renk: 'basic', n: 6, hiz: 0.7, r: 3.4 });
      }
      let s = L.g(m);
      if (!dik) s += S.t(L.X(330), L.Y(126), 'Saco dural', { a: 'middle', c: 'k m' }) + S.t(L.X(500), L.Y(196), 'Orificio', { a: 'end', c: 'k b' });
      else {
        s += S.t(L.X(254), L.Y(214), ['Presión', 'hidrostática'], { a: 'end', c: 'k b', renk: 'basic', lh: 16 }) + S.t(L.X(334), L.Y(254), 'Orificio', { c: 'k b' });
        if (!S.dar) s += S.t(L.X(400), L.Y(30), p.d === 'eslik' ? 'VI par · vena intracerebral' : 'Tensión en dura y tentorio', { c: 'k b', renk: p.d === 'eslik' ? 'crit' : 'warn' });
      }
      const og = {
        yatar: [ ['basic', 'Bajan la presión y la fuga'], ['ok', 'Las membranas se relajan'], ['ok', 'La cefalea mejora'] ],
        oturur: [ ['basic', 'Fuga superior a la producción'], ['basic', 'Presión intracraneal baja'], ['warn', 'Tensión en dura y tentorio'] ],
        eslik: [ ['crit', 'VI par: diplopía'], ['basic', 'Tracción: acúfenos'], ['crit', 'Desgarro venoso: hemorragia subdural'] ]
      }[p.d];
      return s + lej(S, L.alt + 24, og);
    },
    metin: (p) => ({
      yatar: 'El decúbito supino reduce la presión hidrostática que empuja el líquido por la apertura dural y disminuye la cefalea. [[K7 s. 1851]] El dolor mejora al tumbarse. [[K7 s. 1850]]',
      oturur: AK('bas', 0) + ' ' + AK('bas', 1) + ' Sentarse y ponerse de pie aumentan el dolor. [[K7 s. 1850]]',
      eslik: AK('bas', 2) + ' La tracción sobre los nervios craneales también puede causar acúfenos. [[K7 s. 1850]]'
    })[p.d]
  });

  /* ---------- 5) PDPH olasılığı: 100 hastada ---------- */
  VIZ.kl22e_oran = (el) => SEKIL.sahne(el, {
    baslik: 'Probabilidad de CPPD en tres situaciones clínicas', hareket: false,
    vb: (d) => (d ? [360, 548] : [640, 330]),
    secenek: { id: 'd', ad: 'Estado', liste: [{ d: '0', ad: 'Gestante joven' }, { d: '1', ad: 'Cesárea' }, { d: '2', ad: 'Varón mayor' }] },
    ciz(S, t, p) {
      const R = typeof KL22E_RISKLER !== 'undefined' ? KL22E_RISKLER : [];
      const i = +p.d, r = R[i] || { alt: 0, ust: 0 };
      const gx = S.dar ? 70 : 36, gy = 44, ad = S.dar ? 22 : 22;
      let s = S.t(gx, 24, 'Por 100 pacientes', { c: 'k b m' });
      for (let k = 0; k < 100; k++) {
        const x = gx + (k % 10) * ad + 9, y = gy + Math.floor(k / 10) * ad + 9;
        let dolgu = 'paper', renk = 'line', ek = '';
        if (k < r.alt) { dolgu = 'clin'; renk = 'clin'; }
        else if (k < r.ust) { dolgu = 'clin-soft'; renk = 'clin'; if (r.alt === 0) ek = ' stroke-dasharray="3 2"'; }
        s += `<circle cx="${x}" cy="${y}" r="8" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="1.6"${ek}/>`;
      }
      const lyy = gy + 10 * ad + 18;
      s += `<circle cx="${gx + 8}" cy="${lyy - 5}" r="7" fill="${S.renk('clin')}"/>` + S.t(gx + 20, lyy, 'límite inf.', { c: 'k' }) +
        `<circle cx="${gx + 120}" cy="${lyy - 5}" r="7" fill="${S.renk('clin-soft')}" stroke="${S.renk('clin')}" stroke-width="1.6"/>` + S.t(gx + 132, lyy, 'hasta el límite sup.', { c: 'k' });
      /* aralık grafiği */
      const cx0 = S.dar ? 24 : 300, cx1 = S.w - (S.dar ? 74 : 24), cy0 = S.dar ? 330 : 50, X = (v) => cx0 + (cx1 - cx0) * v / 50;
      s += S.t(cx0, cy0 - 20, 'Frecuencia descrita (%)', { c: 'k b m' });
      const satir = (j) => cy0 + 22 + j * 46;
      [0, 10, 20, 30, 40, 50].forEach((v) => { s += S.cizgi([ [X(v), cy0], [X(v), cy0 + 150]], { renk: 'line', w: 1 }) + S.t(X(v), cy0 + 170, v + '\x25', { a: 'middle', c: 'k m' }); });
      const iglik = [ ['Aguja epidural gruesa', 9], ['Punta de lápiz fina', 3.4], ['Punta de lápiz, 27 G', 2.4]];
      R.forEach((q, j) => {
        const on = j === i, y = satir(j), rr = on ? 'clin' : 'muted';
        s += sol(S.t(cx0, y - 10, q.ad + ' · ' + iglik[j][0], { c: on ? 'k b' : 'k' }), on ? 1 : 0.55);
        const x2 = Math.max(X(q.ust), X(q.alt) + 6);
        s += sol(`<rect x="${S.f(X(q.alt))}" y="${y}" width="${S.f(x2 - X(q.alt))}" height="14" rx="7" fill="${S.renk(on ? 'clin-soft' : 'chip')}" stroke="${S.renk(rr)}" stroke-width="2"${q.alt === 0 ? ' stroke-dasharray="4 3"' : ''}/>`, on ? 1 : 0.6);
        s += sol(S.t(x2 + 8, y + 12, ['20–50%', '3–4%', 'Menos del 1%'][j], { c: 'k b', renk: on ? 'clin' : undefined }), on ? 1 : 0.6);
        const dx = S.dar ? S.w - 14 : cx1 - 10;
        s += sol(elips(S, dx, S.dar ? y - 14 : y + 7, iglik[j][1], iglik[j][1] * 0.55, 'basic-soft', 'accent', 1.6), on ? 1 : 0.5);
      });
      s += S.t(S.dar ? cx0 : cx1, cy0 + 196, 'Óvalo: tamaño de aguja/orificio (esquemático)', { a: S.dar ? 'start' : 'end', c: 'k m' });
      return s;
    },
    metin: (p) => {
      const R = typeof KL22E_RISKLER !== 'undefined' ? KL22E_RISKLER : [];
      return R[+p.d] ? R[+p.d].aciklama : '';
    }
  });

  /* ---------- 6) Kan yaması ---------- */
  function yanitIkon(S, t) {
    const dar = S.dar, gx = dar ? 70 : 40, gy = 46, ad = 22;
    let s = S.t(gx, 26, 'Primer parche hemático · 100 pacientes', { c: 'k b' });
    for (let k = 0; k < 100; k++) {
      const x = gx + (k % 10) * ad + 9, y = gy + Math.floor(k / 10) * ad + 9, ok = k < 90;
      s += `<circle cx="${x}" cy="${y}" r="8" fill="${S.renk(ok ? 'ok-soft' : 'warn-soft')}" stroke="${S.renk(ok ? 'ok' : 'warn')}" stroke-width="1.6"/>`;
    }
    const bx = dar ? 70 : 390, by = dar ? 330 : 120;
    s += dar ? S.ok([ [gx + 110, gy + 228], [gx + 110, by - 46]], { renk: 'warn', w: 2.4 }) : S.ok([ [gx + 226, gy + 207], [bx - 16, by + 20]], { renk: 'warn', w: 2.4 });
    s += S.t(bx, by - 22, '10 sin respuesta · segundo parche', { c: 'k b' });
    for (let k = 0; k < 10; k++) {
      const x = bx + (k % 5) * ad + 9, y = by + Math.floor(k / 5) * ad + 9, ok = k < 9;
      s += `<circle cx="${x}" cy="${y}" r="8" fill="${S.renk(ok ? 'ok-soft' : 'paper')}" stroke="${S.renk(ok ? 'ok' : 'muted')}" stroke-width="1.6"/>`;
    }
    s += S.t(bx, by + 72, ['≈ 90% con alivio', '(cambia el denominador)'], { c: 'k', lh: 18 });
    return s + lej(S, dar ? 456 : 316, [ ['ok', 'Alivio (≈ 90%)'], ['warn', 'Sin respuesta al primer parche'], ['muted', 'Sin respuesta a ambos'] ]);
  }
  VIZ.kl22e_yama = (el) => kesitSahne(el, {
    baslik: 'Parche hemático epidural: de la fuga a la respuesta', secAd: 'Fase', sure: 10,
    durumlar: [
      { d: 'kacak', ad: 'Fuga', metin: AK('yama', 0),
        ic: (S, t) => delik(S, 348) + S.akis([ [348, 164], [348, 157], [326, 153], [290, 152]], t, { renk: 'basic', n: 5, hiz: 0.5, r: 3.2 }),
        lej: [ ['accent', 'Orificio dural'], ['basic', 'Pérdida de LCR > producción'], ['muted', 'Baja la PIC'] ] },
      { d: 'yama', ad: 'Parche hemático', metin: AK('yama', 1),
        ic: (S, t) => {
          const a = ar(t, 0.6, 6), l = 348 - 210 * a, r = 348 + 80 * a;
          let s = delik(S, 348) + sol(igne(S, 508, 150), 0.35);
          if (a < 0.7) s += S.akis([ [348, 164], [348, 157], [326, 153], [290, 152]], t, { renk: 'basic', n: Math.round(5 * (1 - a)), hiz: 0.5, r: 3.2 });
          if (a > 0) s += yol(S, `M${S.f(l)} 155.5 Q${S.f(l)} 149 ${S.f(l + 10)} 149 H${S.f(r - 10)} Q${S.f(r)} 149 ${S.f(r)} 155.5 Q${S.f(r)} 162 ${S.f(r - 10)} 162 H${S.f(l + 10)} Q${S.f(l)} 162 ${S.f(l)} 155.5 Z`, 'crit-soft', 'crit', 2);
          return s + igne(S, 348, 150);
        },
        et: (S, L, t) => S.t(L.X(508), L.Y(24), S.dar ? 'o' : 'o un espacio más abajo', { a: 'middle', c: 'k m' }) +
          S.t(L.X(330), L.Y(24), Math.round(ar(t, 0.6, 6) * 20) + ' mL', { a: 'end', c: 'k b', renk: 'crit' }),
        lej: [ ['crit', '15–20 mL de sangre autóloga'], ['accent', 'Mismo espacio o uno más abajo'], ['basic', 'Cesa la fuga'] ] },
      { d: 'yanit', ad: 'Tasa de respuesta', metin: AK('yama', 2) + ' ' + AK('yama', 3), tam: yanitIkon }
    ]
  });

  /* ---------- 7) Bel ve bacak ağrısında ayırıcı tanı ---------- */
  VIZ.kl22e_agri = (el) => kesitSahne(el, {
    baslik: 'Dolor lumbar y en las piernas: ¿hay una masa?', secAd: 'Cuadro', ekW: 62, ekD: 66,
    durumlar: [
      { d: 'hem', ad: 'Hematoma', metin: AK('agri', 0),
        ic: (S, t) => { const a = ar(t, 0.3, 2.2); return elips(S, 348, 162, 30 + 90 * a, 6 + 18 * a, 'crit-soft', 'crit', 2) + S.ok([ [300, 150], [300, 176]], { renk: 'crit', w: 2.4 }) + S.ok([ [396, 150], [396, 172]], { renk: 'crit', w: 2.4 }); },
        lej: [ ['crit', 'Sangre epidural: compresión rápida'], ['warn', 'Pérdida de fuerza y control esfinteriano'], ['accent', 'RM/TC y neurocirugía urgentes'] ] },
      { d: 'apse', ad: 'Absceso', metin: AK('agri', 1),
        ic: (S, t) => {
          const a = ar(t, 0.5, 7.5), nab = 0.5 + 0.5 * Math.sin(t * 3);
          return elips(S, 348, 158, 34 + 78 * a, 10 + 12 * a, 'crit-soft', 'none', 0, ` opacity="${S.f(0.25 + 0.25 * nab)}"`) +
            elips(S, 348, 158, 24 + 66 * a, 5 + 11 * a, 'warn-soft', 'warn', 2) +
            yol(S, 'M352 47 V150', 'none', 'clin', 3, ' stroke-dasharray="6 4"');
        },
        lej: [ ['warn', 'El pus aumenta despacio'], ['crit', 'Fiebre, dolor lumbar'], ['clin', 'Trayecto del catéter'] ] },
      { d: 'tns', ad: 'SNT', metin: AK('agri', 2),
        ic: (S, t) => kokler(S, 'clin', 2.6, ` stroke-dasharray="14 10" stroke-dashoffset="${S.f(-t * 40)}"`) +
          S.ok([ [540, 260], [596, 268]], { renk: 'clin', w: 2.4 }),
        et: (S, L) => S.t(L.X(596), L.Y(212), 'a las piernas →', { a: 'end', c: 'k b', renk: 'clin' }),
        lej: [ ['clin', 'Irritación radicular'], ['ok', 'Fuerza y sensibilidad intactas'], ['muted', 'Sin masa'] ] }
    ],
    alt: (S, y, d) => zaman(S, y, {
      ad: 'Inicio y evolución (tras bloqueo/catéter)', max: 7, ticks: [0, 2, 4, 6], birim: 'días',
      isaret: [{ d: 'hem', x: 0.15, ad: 'Súbito · también al retirarlo', renk: 'crit' }, { d: 'apse', x: 5, ad: 'Tras colocar el catéter: 5 días de media', renk: 'warn' }, { d: 'tns', x: 0.2, x2: 3, kesik: true, ad: 'Al resolverse el bloqueo · unos días', renk: 'clin' }]
    }, d)
  });

  /* ---------- 8) Epidural apse evreleri · aksiyel kesit ---------- */
  function aksiyel(S, s4, t, evre) {
    let m = '';
    const tp = (y) => `M218 ${y} Q160 ${y - 14} 108 ${y - 8} Q94 ${y + 6} 108 ${y + 18} Q160 ${y + 22} 222 ${y + 22} Z`;
    m += yol(S, tp(132), 'chip', 'muted', 2) + `<g transform="translate(600 0) scale(-1 1)">${yol(S, tp(132), 'chip', 'muted', 2)}</g>`;
    m += yol(S, 'M196 98 Q190 140 214 178 Q240 214 276 222 L288 270 Q300 284 312 270 L324 222 Q360 214 386 178 Q410 140 404 98 Z', 'chip', 'muted', 2);
    m += yol(S, 'M186 30 Q300 4 414 30 Q446 66 414 108 Q360 100 300 102 Q240 100 186 108 Q154 66 186 30 Z', 'chip', 'muted', 2);
    m += elips(S, 300, 160, 62, 56, 'warn-soft', 'muted', 1.5);
    const kokRenk = evre >= 1 ? 'crit' : 'warn';
    m += yol(S, 'M258 150 Q210 130 160 104', 'none', kokRenk, 8) + yol(S, 'M258 150 Q210 130 160 104', 'none', kokRenk + '-soft', 4);
    m += yol(S, 'M342 150 Q390 130 440 104', 'none', 'warn', 8) + yol(S, 'M342 150 Q390 130 440 104', 'none', 'warn-soft', 4);
    if (evre >= 1) m += S.akis([ [258, 150], [210, 130], [160, 104]], t, { renk: 'crit', n: 3, hiz: 0.6, r: 3.6 });
    const ry = 40 - 26 * s4, cy = 156 - 14 * s4;
    m += elips(S, 300, cy, 42 + 6 * s4, ry, 'basic-soft', 'accent', 3);
    for (let k = 0; k < 9; k++) {
      const ax = 300 + ((k % 3) - 1) * (14 + 4 * s4), ay = cy + 6 + (Math.floor(k / 3) - 1) * Math.max(4, ry * 0.42);
      s4 > 0.55 ? (m += elips(S, ax, ay, 5, Math.max(2.2, 5 - 4 * s4), evre >= 3 ? 'crit-soft' : 'warn-soft', evre >= 3 ? 'crit' : 'warn', 1.2)) : (m += elips(S, ax, ay, 5, 5, 'paper', 'muted', 1.2));
    }
    const w = 26 + 38 * s4, th = 8 + 44 * s4;
    m += yol(S, `M${S.f(300 - w)} ${S.f(206 - 6 * s4)} Q300 ${S.f(226)} ${S.f(300 + w)} ${S.f(206 - 6 * s4)} Q300 ${S.f(206 - th)} ${S.f(300 - w)} ${S.f(206 - 6 * s4)} Z`, 'warn-soft', 'warn', 2.4);
    if (evre === 0) {
      const pr = 6 + 10 * ((t * 1.2) % 1);
      m += S.ok([ [340, 298], [306, 276]], { renk: 'ink', w: 3 }) + `<circle cx="300" cy="272" r="${S.f(pr)}" fill="none" stroke="${S.renk('crit')}" stroke-width="2" opacity="${S.f(1 - ((t * 1.2) % 1))}"/>`;
    }
    return m;
  }
  VIZ.kl22e_apse = (el) => SEKIL.adim(el, {
    baslik: 'Cuatro fases de un absceso epidural · corte axial', oto: false, hareket: true,
    vb: [640, 360], vbDar: [360, 300],
    ortak(S, i, t) {
      const L = yer(S, 6, 300), onceki = [0, 0.22, 0.5, 0.78][i], hedef = [0.22, 0.5, 0.78, 1][i];
      const s4 = S.lerp(onceki, hedef, ar(t || 0, 0, 2.5));
      let s = L.g(aksiyel(S, s4, t || 0, i));
      if (!S.dar) {
        s += S.t(L.X(300), L.Y(58), 'Cuerpo vertebral', { a: 'middle', c: 'k m' }) + S.t(L.X(470), L.Y(98), 'Raíz emergente', { c: 'k m' }) +
          S.t(L.X(400), L.Y(262), 'Apófisis espinosa', { c: 'k m' }) + S.t(L.X(120), L.Y(220), 'Saco dural', { c: 'k m' }) +
          S.cizgi([ [L.X(200), L.Y(214)], [L.X(256), L.Y(170)] ], { renk: 'line', w: 1.2 });
      }
      s += S.t(L.X(150), L.Y(26), '↑ ant.', { a: 'middle', c: 'k m' });
      const og = [
        [ ['warn', 'Pequeño absceso epidural'], ['crit', 'Dolor lumbar a la percusión'] ],
        [ ['crit', 'Afectación radicular: dolor radicular'], ['warn', 'El absceso crece'] ],
        [ ['warn', 'Compresión del saco: pérdida de fuerza y sensibilidad'], ['warn', 'El esfínter puede afectarse'] ],
        [ ['crit', 'Compresión grave: parálisis'], ['muted', 'El déficit al diagnóstico determina el pronóstico'] ]
      ][i];
      return s + lej(S, L.alt + 22, og);
    },
    adimlar: [0, 1, 2, 3].map((i) => ({ ad: ['Dolor local', 'Dolor radicular', 'Déficit', 'Parálisis'][i], metin: AK('apse', i), ciz: () => '' }))
  });

  /* ---------- 9) İğne ve kateterle ilişkili uyarılar · yakın görünüm ---------- */
  function tuohy(S, x, y) {
    return yol(S, `M${x - 9} -20 H${x + 9} V${y - 4} Q${x + 9} ${y + 10} ${x - 5} ${y + 10} Q${x - 14} ${y + 10} ${x - 16} ${y + 2} L${x - 9} ${y - 26} Z`, 'line', 'ink', 2) +
      yol(S, `M${x - 9} ${y - 26} Q${x - 13} ${y - 10} ${x - 16} ${y + 2}`, 'none', 'paper', 3) +
      yol(S, `M${x} -20 V${y - 22}`, 'none', 'paper', 3);
  }
  function yakinZemin(S) {
    let s = yol(S, 'M0 22 H600 V52 H0 Z', 'warn-soft', 'none', 0) + yol(S, 'M0 22 H600', 'none', 'clin', 3);
    s += sol(yol(S, 'M0 52 H600 V150 H0 Z', 'clin-soft', 'none', 0), 0.45);
    s += yol(S, 'M0 150 H600 V174 H0 Z', 'warn-soft', 'warn', 2);
    s += sol(yol(S, 'M0 174 H600 V222 H0 Z', 'warn-soft', 'none', 0), 0.6);
    s += elips(S, 120, 200, 60, 6, 'basic-soft', 'basic', 1.2) + elips(S, 520, 204, 50, 5, 'basic-soft', 'basic', 1.2);
    s += yol(S, 'M0 222 H600 V292 H0 Z', 'basic-soft', 'none', 0) + yol(S, 'M0 222 H600', 'none', 'accent', 3.4);
    for (let k = 0; k < 4; k++) s += yol(S, `M0 ${240 + k * 14} C200 ${236 + k * 14} 400 ${246 + k * 14} 600 ${240 + k * 14}`, 'none', 'muted', 1.6);
    s += yol(S, 'M300 224 Q330 198 400 190 T600 182', 'none', 'warn', 9) + yol(S, 'M300 224 Q330 198 400 190 T600 182', 'none', 'warn-soft', 5);
    return s;
  }
  VIZ.kl22e_kateter = (el) => SEKIL.sahne(el, {
    baslik: 'Señales de alerta y retirada segura de aguja y catéter', hareket: true, sure: 8,
    vb: (d) => (d ? [360, Math.round(30 + 292 * 344 / 600 + 22 + 3 * 23)] : [640, 30 + 292 + 34]),
    secenek: { id: 'd', ad: 'Estado', liste: [{ d: 'par', ad: 'Parestesia' }, { d: 'tek', ad: 'Retirada aislada del catéter' }, { d: 'bir', ad: 'Retirada conjunta' }, { d: 'parca', ad: 'Fragmento seccionado' }] },
    ciz(S, t, p) {
      const L = yer(S, 30);
      let m = yakinZemin(S), s = '';
      const kat = (x, y, dy = 0) => yol(S, `M${x} ${-20 + dy} V${y - 8 + dy} Q${x - 3} ${y + 12 + dy} ${x - 34} ${y + 16 + dy} Q${x - 90} ${y + 18 + dy} ${x - 150} ${y + 8 + dy}`, 'none', 'clin', 4);
      if (p.d === 'par') {
        const ileri = ar(t, 0, 2), geri = ar(t, 3.6, 5), yeni = ar(t, 5.2, 7.2);
        const uc = geri > 0 ? 196 - 46 * geri + 46 * yeni : 120 + 76 * ileri, aci = geri >= 1 ? 9 * Math.min(1, yeni * 3) : 0;
        m += `<g transform="rotate(${S.f(aci)} 300 22)">${tuohy(S, 300, uc)}</g>`;
        if (t > 2 && t < 3.6) { const r = 8 + 14 * ((t * 2) % 1); m += `<circle cx="304" cy="206" r="${S.f(r)}" fill="none" stroke="${S.renk('crit')}" stroke-width="3" opacity="${S.f(1 - ((t * 2) % 1))}"/>` + elips(S, 304, 206, 7, 7, 'crit-soft', 'crit', 2); }
        s += lej(S, L.alt + 24, [ ['crit', 'Parestesia persistente, inyección dolorosa'], ['ink', 'Parar, retirar, reorientar'], ['warn', 'Raíz nerviosa'] ]);
      } else if (p.d === 'tek') {
        const a = ar(t, 0.6, 3.2), kopuk = t > 3.2;
        m += tuohy(S, 300, 200);
        if (!kopuk) m += kat(300, 200, -0) + (a > 0.6 ? `<circle cx="286" cy="206" r="${S.f(5 + 6 * ((t * 3) % 1))}" fill="none" stroke="${S.renk('crit')}" stroke-width="2.6"/>` : '');
        else {
          m += yol(S, `M300 -20 V${200 - 40}`, 'none', 'clin', 4);
          m += yol(S, 'M286 206 Q266 216 250 216 Q210 218 150 208', 'none', 'crit', 4.4, ' stroke-dasharray="7 4"') + elips(S, 286, 206, 6, 6, 'crit-soft', 'crit', 2);
        }
        s += lej(S, L.alt + 24, [ ['clin', 'Catéter retirado por la aguja'], ['crit', 'El bisel corta: queda un fragmento'], ['ink', 'Tuohy colocada'] ]);
      } else if (p.d === 'bir') {
        const dy = -150 * ar(t, 0.6, 5);
        m += `<g transform="translate(0 ${S.f(dy)})">${tuohy(S, 300, 200)}${kat(300, 200)}</g>`;
        s += lej(S, L.alt + 24, [ ['ok', 'Aguja y catéter juntos'], ['clin', 'El catéter sale entero'], ['ink', 'Con cuidado, despacio'] ]);
      } else {
        m += yol(S, 'M170 196 Q200 204 236 198', 'none', 'crit', 4.4, ' stroke-dasharray="7 4"') + yol(S, 'M410 40 Q440 34 470 42', 'none', 'crit', 4.4, ' stroke-dasharray="7 4"');
        s += S.rozet(L.X(200), L.Y(184), '1', { dolgu: 'ok-soft', renk: 'ok' }) + S.rozet(L.X(440), L.Y(68), '2', { dolgu: 'warn-soft', renk: 'warn' });
        s += lej(S, L.alt + 24, [ ['ok', '1 · Epidural: muchos expertos observan'], ['warn', '2 · Superficial: extracción quirúrgica'], ['muted', 'Decidir según la ubicación del fragmento'] ]);
      }
      s = L.g(m) + s;
      if (!S.dar) s += S.t(L.X(596), L.Y(140), 'Lig. amarillo', { a: 'end', c: 'k m' }) + S.t(L.X(596), L.Y(216), 'Duramadre', { a: 'end', c: 'k m' }) + S.t(L.X(4), L.Y(168), 'Epidural', { c: 'k m' });
      return s;
    },
    metin: (p) => ({
      par: AK('kateter', 0),
      tek: 'Retirar el catéter a través de la aguja colocada puede seccionarlo en la punta de la aguja y dejarlo en el tejido. [[K7 s. 1854]]',
      bir: 'Si hay que retirarlo, la aguja y el catéter se extraen juntos con cuidado. [[K7 s. 1854]]',
      parca: AK('kateter', 2)
    })[p.d]
  });

  /* ---------- 10) Vaka: L1–L2'de kazara dura ponksiyonu ---------- */
  function enjektor(S, x, dolu) {
    const y0 = -44, y1 = 4, sv = y0 + 6 + (1 - dolu) * 34;
    return `<rect x="${x - 12}" y="${y0}" width="24" height="${y1 - y0}" rx="4" fill="${S.renk('paper')}" stroke="${S.renk('ink')}" stroke-width="2"/>` +
      `<rect x="${x - 9}" y="${S.f(sv)}" width="18" height="${S.f(y1 - 2 - sv)}" rx="2" fill="${S.renk('clin-soft')}"/>` +
      yol(S, `M${x - 10} ${S.f(sv)} H${x + 10} M${x} ${S.f(sv)} V${y0 - 14} M${x - 10} ${y0 - 14} H${x + 10}`, 'none', 'ink', 3);
  }
  function bronkoskop(S) {
    return `<rect x="486" y="18" width="40" height="96" rx="14" fill="${S.renk('chip')}" stroke="${S.renk('ink')}" stroke-width="2"/>` +
      elips(S, 506, 12, 16, 8, 'paper', 'ink', 2) + yol(S, 'M526 54 l18 -10', 'none', 'ink', 5) +
      yol(S, 'M506 114 V134 C506 190 470 214 420 214 C360 214 340 176 300 170', 'none', 'ink', 6) +
      yol(S, 'M506 114 V134 C506 190 470 214 420 214 C360 214 340 176 300 170', 'none', 'muted', 3) + elips(S, 299, 170, 4, 4, 'accent-soft', 'accent', 1.5);
  }
  VIZ.kl22e_vaka = (el) => kesitSahne(el, {
    baslik: 'Punción dural accidental en L1–L2: opciones', secAd: 'Opción', oy: 50, oyD: 30, sure: 9,
    durumlar: [
      { d: 'sp', ad: 'Dosis raquídea', metin: AK('vaka', 0),
        ic: (S, t) => {
          const a = ar(t, 0.4, 2.6), b = ar(t, 2.6, 7.5);
          return elips(S, 188, 200, 20 + 70 * a, 14 + 10 * a, 'clin-soft', 'clin', 1.4, ' opacity="0.8"') + igne(S, 188, 174) + enjektor(S, 188, 1 - a) +
            (a >= 1 ? `<circle cx="222" cy="-22" r="12" fill="none" stroke="${S.renk('line')}" stroke-width="4"/><circle cx="222" cy="-22" r="12" fill="none" stroke="${S.renk('ok')}" stroke-width="4" stroke-dasharray="${S.f(75.4 * b)} 80" transform="rotate(-90 222 -22)"/>` : '');
        },
        lej: [ ['clin', 'Dosis raquídea por la aguja epidural'], ['ok', 'Aguja + jeringa unos instantes'], ['basic', 'Disminuye el reflujo'] ] },
      { d: 'kat', ad: 'Raquídea continua', metin: AK('vaka', 1),
        ic: (S, t) => {
          const a = ar(t, 0.5, 4), uc = 188 + 90 * a;
          return igne(S, 188, 174) + yol(S, `M190 176 Q194 196 214 200 L${S.f(Math.max(214, uc))} 202`, 'none', 'clin', 3.4) +
            sol(kokler(S, 'warn', 2.2), 0.6) + S.ok([ [192, 222], [280, 222]], { renk: 'warn', w: 2, cift: true });
        },
        et: (S, L) => S.t(L.X(236), L.Y(218), '≤ 2–3 cm', { a: 'middle', c: 'k b', renk: 'warn' }),
        lej: [ ['clin', 'Catéter subaracnoideo'], ['warn', 'Avanzar 2–3 cm como máximo'], ['basic', 'Redosificar, CPPD ↓'] ] },
      { d: 'komsu', ad: 'Espacio adyacente', metin: 'Si se administra una epidural en un espacio adyacente, parte del anestésico local puede pasar al espacio subaracnoideo por el amplio orificio dural. [[K7 s. 1856]] El bloqueo sensitivo y motor puede ascender más de lo esperado. [[K7 s. 1856]]',
        ic: (S, t) => {
          const a = ar(t, 0.5, 4), l = 348 - 175 * a, r = 348 + 60 * a;
          let s = delik(S, 188);
          if (a > 0) s += yol(S, `M${S.f(l)} 155.5 Q${S.f(l)} 149 ${S.f(l + 8)} 149 H${S.f(r - 8)} Q${S.f(r)} 149 ${S.f(r)} 155.5 Q${S.f(r)} 162 ${S.f(r - 8)} 162 H${S.f(l + 8)} Q${S.f(l)} 162 ${S.f(l)} 155.5 Z`, 'clin-soft', 'clin', 1.8);
          if (a > 0.9) s += S.akis([ [200, 156], [188, 160], [186, 176], [170, 196]], t, { renk: 'clin', n: 3, hiz: 0.5, r: 3.4 });
          return s + igne(S, 348, 150);
        },
        lej: [ ['clin', 'AL epidural · L2–L3'], ['accent', 'Orificio grande · L1–L2'], ['crit', 'Bloqueo más alto de lo esperado'] ] },
      { d: 'ga', ad: 'Anestesia general', soluk: true, metin: AK('vaka', 2),
        ic: (S) => delik(S, 188) + bronkoskop(S),
        lej: [ ['ink', 'Intubación fibroscópica en vigilia'], ['clin', 'Después, anestesia general'], ['muted', 'Vía aérea difícil: Mallampati IV'] ] }
    ]
  });

  /* ---------- 11) Spinal iğne uçları (resim) ---------- */
  VIZ.kl22e_igne = (el) => SEKIL.cizim(el, {
    baslik: 'Formas de la punta de las agujas espinales',
    giris: 'Seleccione las puntas de dos agujas del mismo calibre y compare el riesgo de CPPD asociado a cada una. [[K7 s. 1851]]',
    gorunumler: [{
      ad: 'Vista lateral de las puntas', resim: '../img/klinik/22e-igne-uclari.webp',
      en: 1024, boy: 512, kirp: [560, 105, 368, 300],
      noktalar: [
        { x: 802, y: 185, ad: 'Punta cortante', metin: 'A igual calibre, la cefalea pospunción dural es más frecuente con una aguja de punta cortante. [[K7 s. 1851]]' },
        { x: 842, y: 341, ad: 'Punta de lápiz', metin: 'La punta en forma de lápiz se asocia a una menor frecuencia de CPPD; también determinan el riesgo los factores del paciente y el calibre de la aguja. [[K7 s. 1851]]' }
      ]
    }]
  });

  VIZ.kl22e_yama_resim = (el) => SEKIL.cizim(el, {
    baslik: 'Técnica del parche hemático epidural y extensión de la sangre en el espacio epidural',
    giris: 'Estudie la extensión en el espacio epidural, junto al orificio dural, de 15–20 mL de sangre autóloga administrados con una aguja de Tuohy. [[K7 s. 1851]]',
    gorunumler: [{
      ad: 'Corte transversal en decúbito lateral', resim: '../img/klinik/22e-kan-yamasi.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 548, y: 376, ad: '1. Aguja de Tuohy (mismo espacio o uno más abajo)', metin: 'La aguja se coloca en el espacio epidural, a la altura de la punción dural o en el espacio inmediatamente inferior. [[K7 s. 1851]]' },
        { x: 682, y: 410, ad: '2. Jeringa de sangre autóloga (15–20 mL)', metin: 'Se inyectan en el espacio epidural 15–20 mL de la propia sangre venosa del paciente. [[K7 s. 1851]]' },
        { x: 475, y: 348, ad: '3. Masa de sangre epidural', metin: 'La sangre administrada detiene la fuga continua de LCR por efecto de masa o por formación de coágulo. [[K7 s. 1851]]' },
        { x: 525, y: 326, ad: '4. Orificio dural', metin: 'El lugar de la punción dural es el origen de la fuga de LCR; la sangre se administra fuera de la duramadre, en el espacio epidural. [[K7 s. 1851]]' },
        { x: 342, y: 322, ad: '5. Cauda equina / LCR', metin: 'Cuando cesa la fuga de LCR en el espacio subaracnoideo, la presión intracraneal puede normalizarse en unas horas. [[K7 s. 1851]]' }
      ]
    }]
  });

  VIZ.kl22e_agri_resim = (el) => SEKIL.cizim(el, {
    baslik: 'Hematoma y absceso epidurales espinales: comparación en corte sagital',
    giris: 'Compare el efecto de masa en el espacio epidural posterior, el saco dural comprimido y el nivel del cono medular (L1). [[K7 s. 1852–1853]]',
    gorunumler: [{
      ad: 'Hematoma y absceso (T11–S1)', resim: '../img/klinik/22e-hematom-apse.webp', en: 1024, boy: 572, kirp: [138, 0, 752, 572],
      noktalar: [
        { x: 292, y: 290, ad: '1. Hematoma epidural', metin: 'Provoca dolor intenso y súbito en la zona lumbar y las piernas, debilidad motora y pérdida de función esfinteriana; requiere RM/TC urgente y descompresión. [[K7 s. 1852]]' },
        { x: 252, y: 305, ad: '2. Saco dural comprimido', metin: 'Una masa en el espacio epidural posterior comprime hacia delante el saco dural y las raíces nerviosas, y provoca isquemia. [[K7 s. 1852]]' },
        { x: 286, y: 190, ad: '3. Cono medular (L1)', metin: 'En el adulto la médula termina en L1; el nivel de la compresión determina los hallazgos del cono medular o de la cauda equina. [[K7 s. 1852]]' },
        { x: 740, y: 296, ad: '4. Absceso epidural', metin: 'Comienza con fiebre y dolor localizado a la palpación de la columna, y puede progresar a dolor radicular y parálisis; el pronóstico se relaciona con el déficit en el momento del diagnóstico. [[K7 s. 1853]]' },
        { x: 795, y: 230, ad: '5. Trayecto del catéter', metin: 'Los catéteres epidurales pueden constituir una vía de entrada para el desarrollo de un absceso; su retirada también puede asociarse a hematoma. [[K7 s. 1852–1853]]' },
        { x: 806, y: 150, ad: '6. Ligamento amarillo', metin: 'El hematoma y el absceso se localizan en el espacio epidural posterior, por delante de este ligamento. [[K7 s. 1852–1853]]' }
      ]
    }]
  });
})();
