(function () {
  'use strict';
  const VIZ = window.VIZ;
  const D = () => KL15B_DALLAR;

  /* ---------- ortak çizim yardımcıları ---------- */
  const P = (S, d, fill, stroke, w = 2, ek = '') =>
    `<path d="${d}" fill="${S.renk(fill)}" stroke="${S.renk(stroke)}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${ek}/>`;
  const halo = (S, s) => `<g style="paint-order:stroke;stroke:${S.renk('paper')};stroke-width:4px;stroke-linejoin:round">${s}</g>`;
  const grup = (k, ox, oy, ic) => `<g transform="translate(${ox} ${oy}) scale(${k})">${ic}</g>`;
  const elips = (S, cx, cy, rx, ry, fill, stroke, w = 1.5, ek = '') =>
    `<ellipse cx="${S.f(cx)}" cy="${S.f(cy)}" rx="${S.f(rx)}" ry="${S.f(ry)}" fill="${S.renk(fill)}" stroke="${S.renk(stroke)}" stroke-width="${w}"${ek}/>`;
  const hap = (S, x, y, s, renk = 'accent', o = {}) => {
    const w = String(s).length * (S.dar ? 8.6 : 7.8) + 18;
    const cx = o.sol ? x + w / 2 : Math.max(w / 2 + 2, Math.min(S.w - w / 2 - 2, x));
    return `<rect x="${S.f(cx - w / 2)}" y="${y - 13}" width="${S.f(w)}" height="26" rx="13" style="fill:${S.renk(renk + '-soft')};stroke:${S.renk(renk)};stroke-width:1.3"/>` +
      S.t(cx, y + 5, s, {a: 'middle', c: 'k b'});
  };
  const damla = (S, x, y, r = 1, renk = 'accent') =>
    P(S, `M${x} ${y - 8 * r} C${x + 6 * r} ${y - 1 * r} ${x + 6 * r} ${y + 5 * r} ${x} ${y + 5 * r} C${x - 6 * r} ${y + 5 * r} ${x - 6 * r} ${y - 1 * r} ${x} ${y - 8 * r} Z`, renk, 'paper', 1);
  const kutup = (cx, cy, a, r) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
  const yay = (cx, cy, r, a1, a2, n = 40) => Array.from({length: n + 1}, (_, i) => kutup(cx, cy, a1 + (a2 - a1) * i / n, r));
  const bump = (x, c, w) => Math.exp(-(((x - c) / w) ** 2));

  /* Göz küresinin sagital kesiti; kornea sola (yon=0) ya da yukarı (yon=90) bakar. */
  function kure(S, cx, cy, R, yon = 0) {
    const rot = (x, y) => {
      if (!yon) return [x, y];
      const a = yon * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), dx = x - cx, dy = y - cy;
      // yon=90: sol taraf (ön) yukarı döner
      return [cx + dx * c - dy * s, cy + dx * s + dy * c];
    };
    const pt = (x, y) => rot(x, y).map(S.f).join(' ');
    const a = 34 * Math.PI / 180, ux = cx - R * Math.cos(a), uy = R * Math.sin(a), ix = cx - R * 0.8;
    let s = S.daire(cx, cy, R, {dolgu: 'paper', renk: 'ink', w: 2});
    s += S.daire(cx, cy, R - 5, {dolgu: 'basic-soft', renk: 'none', soluk: true});
    s += P(S, `M${pt(ux, cy - uy)} Q${pt(cx - R * 1.32, cy)} ${pt(ux, cy + uy)}`, 'basic-soft', 'basic', 2);
    s += P(S, `M${pt(ix, cy - uy * 0.98)} L${pt(ix + 2, cy - R * 0.14)} M${pt(ix, cy + uy * 0.98)} L${pt(ix + 2, cy + R * 0.14)}`, 'none', 'muted', 4);
    const [lx, ly] = rot(cx - R * 0.66, cy);
    s += yon ? elips(S, lx, ly, R * 0.3, R * 0.12, 'paper', 'muted') : elips(S, lx, ly, R * 0.12, R * 0.3, 'paper', 'muted');
    return s;
  }

  /* ---------- resimli şekiller (GPT Image + noktalar) ---------- */
  function resim(el, id, dosya, baslik, boy, giris, kirp) {
    const noktalar = KL15B_NOKTA[id].map(([x, y, ad, metin]) => ({x, y, ad, metin}));
    const gorunum = {ad: baslik, resim: dosya, en: 1024, boy, noktalar};
    // Medial kantusta birbirine yakın işaretler ikinci, büyütülmüş görünümde seçilir.
    const gorunumler = id === 'goz' ? [
      {...gorunum, ad: 'Entry zones', noktalar: [noktalar[0], noktalar[3], noktalar[4]]},
      {...gorunum, ad: 'Medial canthus', kirp, noktalar: noktalar.slice(1, 4)}
    ] : [gorunum];
    return SEKIL.cizim(el, {baslik, giris, gorunumler});
  }

  VIZ.kl15b_goz = el => resim(el, 'goz', '../img/klinik/15b-goz.webp', 'Surface landmarks of the right eye', 512, 'The inferotemporal and medial peribulbar entry sites lie at different places on the conjunctiva. [[K7 s. 1457–1458]]', [655,195,245,210]);
  VIZ.kl15b_orbita = el => resim(el, 'orbita', '../img/klinik/15b-orbita.webp', 'Muscle cone in the orbit', 525, 'The cone formed by the extraocular muscles separates the retrobulbar and peribulbar targets. [[K7 s. 1454–1457]]');
  VIZ.kl15b_kanul = el => resim(el, 'kanul', '../img/klinik/15b-kanul.webp', 'Sub-Tenon cannula', 1024, 'A blunt, curved cannula is placed through the inferonasal incision into an episcleral path that follows the curve of the eye. [[K7 s. 1458]]');
  VIZ.kl15b_fasiyal = el => resim(el, 'fasiyal', '../img/klinik/15b-fasiyal.webp', 'Facial nerve block sites', 1024, 'Study the block sites that prevent eyelid squeezing and the risky Nadbath site where the facial nerve exits the stylomastoid foramen. [[K7 s. 1459]]');

  /* ---------- 1) Retrobulber iğnenin ucu: koni içi, oftalmik arter, optik sinir kılıfı ---------- */
  function orbitaKesit(S, uc, t, u) {
    let s = '';
    s += P(S, 'M20 8 Q120 -2 215 22 L490 112 L490 126 L210 40 Q120 18 34 28 Z', 'warn-soft', 'muted', 1.5);
    s += P(S, 'M20 266 Q120 276 215 252 L490 176 L490 162 L210 236 Q120 256 34 248 Z', 'warn-soft', 'muted', 1.5);
    const beyin = 'M505 66 Q560 36 598 54 L598 240 Q560 256 505 226 Q524 146 505 66 Z';
    s += P(S, beyin, 'basic-soft', 'basic', 1.5);
    s += P(S, 'M200 98 C300 108 400 124 472 137 L472 151 C400 166 300 182 200 190 Z', 'warn-soft', 'none', 0, ' opacity=".45"');
    s += P(S, 'M150 76 C232 64 380 104 472 133 L470 140 C380 118 250 94 198 94 Z', 'crit-soft', 'crit', 1.4);
    s += P(S, 'M150 204 C232 216 380 182 472 155 L470 148 C380 170 250 188 198 188 Z', 'crit-soft', 'crit', 1.4);
    s += P(S, 'M592 240 Q540 224 522 168 C450 178 350 182 214 178', 'none', 'crit', 3.2);
    const sinir = 'M200 142 C300 140 400 146 560 145';
    s += P(S, sinir, 'none', uc === 'kilif' ? 'accent' : 'basic-soft', 24, uc === 'kilif' ? ' opacity=".35"' : '');
    s += P(S, sinir, 'none', 'warn', 14) + P(S, sinir, 'none', 'paper', 7, ' opacity=".5"');
    s += kure(S, 140, 140, 66);
    const uclar = {koni: [275, 163], arter: [330, 180], kilif: [300, 153]};
    const [tx, ty] = uclar[uc];
    // İğne önce orbita tabanı boyunca, sonra yukarı-nazale apekse doğru.
    s += P(S, `M24 264 L62 255`, 'none', 'muted', 9);
    s += P(S, `M62 255 L190 236 L${tx} ${ty}`, 'none', 'ink', 2.4);
    if (uc === 'koni') {
      s += elips(S, tx, ty - 4, 8 + 34 * u, 5 + 14 * u, 'accent-soft', 'accent', 1.5, ' opacity=".8" stroke-dasharray="4 3"');
      s += S.akis([ [tx, ty], [tx + 30 * u + 4, ty - 6] ], t, {renk: 'accent', n: 3, hiz: .5, r: 3});
    } else if (uc === 'arter') {
      s += S.akis([ [330, 180], [420, 179], [520, 168], [545, 140] ], t, {renk: 'accent', n: 7, hiz: .7, r: 4});
      const yan = u > .12 ? .25 + .3 * Math.abs(Math.sin(t * 6)) : 0;
      s += P(S, beyin, 'crit', 'none', 0, ` opacity="${S.f(yan)}"`);
    } else {
      s += S.akis([ [300, 152], [420, 146], [505, 145], [565, 145] ], t, {renk: 'accent', n: 6, hiz: .12, r: 3.5});
      s += P(S, beyin, 'accent', 'none', 0, ` opacity="${S.f(u * .45)}"`);
    }
    return s;
  }
  VIZ.kl15b_yayilim = el => SEKIL.sahne(el, {
    baslik: 'Where is the tip of the retrobulbar needle?', vb: [640, 330], vbDar: [360, 290], hareket: true, sure: 9,
    secenek: {id: 'uc', ad: 'Needle tip', liste: [{d: 'koni', ad: 'Inside the cone'}, {d: 'arter', ad: 'Ophthalmic artery'}, {d: 'kilif', ad: 'Optic nerve sheath'}]},
    ciz(S, t, p) {
      const u = Math.min(t / 5, 1);
      const k = S.dar ? .6 : 1.03, ox = S.dar ? 0 : 6, oy = 4;
      const T = (x, y) => [ox + x * k, oy + y * k];
      let s = grup(k, ox, oy, orbitaKesit(S, p.uc, t, u));
      const lbl = (x, y, m, o = {}) => { const [a, b] = T(x, y); return S.t(a, b, m, {c: 'k', ...o}); };
      if (!S.dar) {
        s += halo(S, lbl(140, 230, 'Globe', {a: 'middle'}) + lbl(318, 104, 'Rectus muscle', {a: 'middle'}) +
          lbl(410, 132, 'Optic nerve · sheath', {a: 'middle'}) + lbl(300, 204, 'Ophthalmic artery', {a: 'middle', renk: 'crit'}) +
          lbl(552, 120, 'Brain', {a: 'middle', c: 'k b'}) + lbl(552, 138, 'CSF', {a: 'middle'}) + lbl(70, 284, 'Needle', {}));
      } else {
        s += halo(S, lbl(552, 128, 'Brain', {a: 'middle', c: 'k b'}));
        const key = [['crit-soft', 'Rectus muscle'], ['warn', 'Optic nerve'], ['crit', 'Ophthalmic artery'], ['accent', 'Local anaesthetic']];
        key.forEach(([r, ad], i) => {
          const x = 14 + (i % 2) * 176, y = 186 + Math.floor(i / 2) * 26;
          s += `<rect x="${x}" y="${y - 11}" width="16" height="12" rx="3" style="fill:${S.renk(r)};stroke:${S.renk('muted')}"/>` + S.t(x + 22, y, ad, {c: 'k'});
        });
      }
      const by = S.dar ? 262 : 300;
      if (p.uc === 'koni') s += hap(S, S.w / 2, by, 'Inside the cone 2–5 mL → anaesthesia + akinesia', 'ok');
      else if (p.uc === 'arter') s += hap(S, S.w / 2, by, u > .12 ? 'Retrograde flow → immediate seizure' : 'Pressurised injection', 'crit');
      else {
        const x0 = S.dar ? 26 : 150, x1 = S.w - (S.dar ? 26 : 150), X = m => x0 + (x1 - x0) * m / 60, y = by + (S.dar ? 4 : 0);
        s += `<rect x="${S.f(X(0))}" y="${y - 6}" width="${S.f(X(20) - X(0))}" height="12" rx="4" style="fill:${S.renk('warn-soft')};stroke:${S.renk('warn')}"/>`;
        s += S.cizgi([ [x0, y], [x1, y] ], {renk: 'muted', w: 1.5});
        [[0, '0'], [20, '20 min'], [60, '60 min']].forEach(([m, ad]) => { s += S.cizgi([ [X(m), y - 9], [X(m), y + 9] ], {renk: 'muted', w: 1.5}) + S.t(X(m), y + 28, ad, {a: 'middle', c: 'k m'}); });
        s += S.t(X(10), y - 14, 'apnoea begins', {a: 'middle', c: 'k'}) + S.t(X(45), y - 14, 'resolves in ≤ 1 h', {a: 'middle', c: 'k'});
        s += S.daire(X(u * 60), y, 7, {dolgu: 'accent', renk: 'paper', w: 2});
      }
      return s;
    },
    metin: p => p.uc === 'koni'
      ? 'After aspirating to check for intravascular needle placement, 2–5 mL of local anaesthetic is given inside the cone. [[K7 s. 1455]] In a successful block, anaesthesia is accompanied by akinesia and loss of the oculocephalic reflex. [[K7 s. 1455]]'
      : p.uc === 'arter' ? D().yayilim[0][4]
      : 'Drug entering the optic nerve sheath can spread to the central nervous system via the CSF; apnoea begins within 20 minutes and resolves within an hour. [[K7 s. 1456–1457]] ' + D().yayilim[1][4]
  });

  /* ---------- 2) Topikal rejim: damla dizisi ve jel ---------- */
  function gozOn(S, n, gp, m) {
    const cx = 160, cy = 190, R = 72;
    let s = '';
    const ustKapak = 'M121 122 C104 110 74 112 54 128 C36 144 26 170 24 200 L78 210 C76 196 80 172 88 154 C96 138 106 128 121 122 Z';
    const altKapak = 'M199 122 C216 110 246 112 266 128 C284 144 294 170 296 200 L242 210 C244 196 240 172 232 154 C224 138 214 128 199 122 Z';
    s += kure(S, cx, cy, R, 90);
    // Konjonktival keseler: kapağın iç yüzü ile küre arasındaki dar boşluk
    const kese = (sag) => {
      const m = x => sag ? 320 - x : x;
      return `M${m(119)} 126 C${m(106)} 132 ${m(96)} 140 ${m(88)} 154 C${m(80)} 172 ${m(76)} 196 ${m(78)} 210 L${m(89.8)} 206 A72 72 0 0 ${sag ? 0 : 1} ${m(120)} 130 Z`;
    };
    s += P(S, kese(false), 'clin-soft', 'clin', 1.2) + P(S, kese(true), 'clin-soft', 'clin', 1.2);
    s += P(S, ustKapak, 'warn-soft', 'muted', 1.5) + P(S, altKapak, 'warn-soft', 'muted', 1.5);
    for (let i = 0; i < 4; i++) s += P(S, `M${118 - i * 4} ${120 - i * 2} l${-6 - i} ${-8}`, 'none', 'muted', 1.4) + P(S, `M${202 + i * 4} ${120 - i * 2} l${6 + i} ${-8}`, 'none', 'muted', 1.4);
    // Anestezik film: her damlayla korneada ve keselerde birikir
    if (n > 0) {
      s += P(S, 'M119.7 130.3 Q160 95 200.3 130.3', 'none', 'accent', 2 + n, ` opacity="${S.f(.25 + n * .12)}"`);
      s += P(S, kese(false), 'accent', 'none', 0, ` opacity="${S.f(n * .07)}"`) + P(S, kese(true), 'accent', 'none', 0, ` opacity="${S.f(n * .07)}"`);
    }
    if (gp > 0) {
      const a = Math.min(gp * 2, 1), b = Math.max(0, gp * 2 - 1);
      s += P(S, kese(false), 'ok', 'ok', 1, ` opacity="${S.f(.75 * a)}"`) + P(S, kese(true), 'ok', 'ok', 1, ` opacity="${S.f(.75 * b)}"`);
      const ux = gp < .5 ? 82 : 238, uy = 212, sx = gp < .5 ? 20 : 300;
      s += P(S, `M${sx} 262 L${ux} ${uy}`, 'none', 'muted', 3.5) + elips(S, ux, uy, 8, 6, 'paper', 'muted', 1.5) + elips(S, ux, uy, 5, 3.5, 'ok', 'none', 0);
    }
    // Damlalık
    s += P(S, 'M138 4 h44 v34 q0 9 -9 14 l-9 8 v8 h-8 v-8 l-9 -8 q-9 -5 -9 -14 Z', 'basic-soft', 'basic', 1.6);
    [0, 5, 10, 15, 20].forEach(e => {
      const d = m - e;
      if (d >= 0 && d < 1.4) s += damla(S, cx, 76 + (110 - 76) * d / 1.4, 1);
    });
    return s;
  }
  VIZ.kl15b_damla = el => SEKIL.sahne(el, {
    baslik: 'Topical anaesthesia: five drops, then gel', vb: [640, 290], vbDar: [360, 430], hareket: true, sure: 16,
    ciz(S, t) {
      const m = t < 12 ? t / 12 * 22 : 22 + Math.min(t - 12, 4) / 4 * 3;
      const gp = S.clamp((t - 12) / 4, 0, 1);
      const n = [0, 5, 10, 15, 20].filter(e => m >= e + 1.2).length;
      const k = S.dar ? .94 : .98, ox = S.dar ? 30 : 6, oy = S.dar ? 2 : 6;
      let s = grup(k, ox, oy, gozOn(S, n, gp, m));
      const T = (x, y) => [ox + x * k, oy + y * k];
      const lbl = (x, y, ad, o) => { const [a, b] = T(x, y); return S.t(a, b, ad, {c: 'k', ...o}); };
      s += halo(S, lbl(160, 172, 'Cornea', {a: 'middle'}) + lbl(60, 232, 'Upper sac', {a: 'middle'}) + lbl(260, 232, 'Lower sac', {a: 'middle'}) +
        lbl(194, 26, '0.5% proxymetacaine', {}));
      // Zaman çizelgesi
      const x0 = S.dar ? 24 : 362, x1 = S.dar ? 336 : 624, y = S.dar ? 352 : 150;
      const X = dk => x0 + (x1 - x0) * dk / 25;
      s += S.t(S.dar ? S.w / 2 : (x0 + x1) / 2, y - (S.dar ? 66 : 92), gp > 0 ? 'Gel: lidocaine + 2% methylcellulose' : `Drop ${n}/5`, {a: 'middle', c: 'b'});
      s += S.cizgi([ [x0, y], [X(21), y] ], {renk: 'muted', w: 2});
      s += `<rect x="${S.f(X(21.4))}" y="${y - 7}" width="${S.f(X(25) - X(21.4))}" height="14" rx="5" style="fill:${S.renk(gp > 0 ? 'ok' : 'ok-soft')};stroke:${S.renk('ok')}"/>`;
      [0, 5, 10, 15, 20].forEach((e, i) => {
        s += S.cizgi([ [X(e), y - 7], [X(e), y + 7] ], {renk: 'muted', w: 1.5}) + S.t(X(e), y + 26, e ? String(e) : '0', {a: 'middle', c: 'k m'});
        s += i < n ? damla(S, X(e), y - 26, 1.4) : P(S, `M${X(e)} ${y - 37} C${X(e) + 8} ${y - 27} ${X(e) + 8} ${y - 19} ${X(e)} ${y - 19} C${X(e) - 8} ${y - 19} ${X(e) - 8} ${y - 27} ${X(e)} ${y - 37} Z`, 'paper', 'accent', 1.4);
      });
      s += S.t(X(23.2), y + 26, 'gel', {a: 'middle', c: 'k m'}) + S.t(x1, y + 46, 'min', {a: 'end', c: 'k m'});
      s += P(S, `M${X(Math.min(m, 25))} ${y + 9} l-6 10 h12 Z`, 'accent', 'accent', 1);
      if (!S.dar) {
        s += S.t(x0, y + 82, 'Interval 5 min · 5 drops in total', {c: 'k'}) + S.t(x0, y + 104, 'Gel into both sacs with a cotton-tipped applicator', {c: 'k'});
      }
      return s;
    },
    metin: (p, t) => t >= 12 ? D().damla[2][4] : t < 2.6 ? D().damla[0][4] : D().damla[1][4]
  });

  /* ---------- 3) Sedasyon derinliği: blok anı ve cerrahi ---------- */
  VIZ.kl15b_sedasyon = el => SEKIL.sahne(el, {
    baslik: 'Depth of sedation: during block placement and surgery', vb: [640, 320], vbDar: [360, 400], hareket: true, sure: 10,
    secenek: {id: 's', ad: 'Choice', liste: [{d: 'propofol', ad: 'Propofol for the block'}, {d: 'opioid', ad: 'Opioid for the block'}, {d: 'derin', ad: 'Deep sedation during surgery'}]},
    ciz(S, t, p) {
      const L = S.dar ? 12 : 22, Rr = S.w - (S.dar ? 12 : 22), top = S.dar ? 72 : 50, bot = S.dar ? 330 : 256;
      const X = x => L + x * (Rr - L), band = (bot - top) / 4, Y = v => bot - v * band;
      const dis = x => { const r = ((x - .3) % .14 + .14) % .14; return Math.exp(-r / .04); };
      const f = x => {
        if (x < .3) return p.s === 'opioid' ? .5 + .6 * bump(x, .12, .06) : .5 + 2.9 * bump(x, .12, .05);
        return (p.s === 'derin' ? 2.3 : 1.2) + .5 * dis(x);
      };
      let s = '';
      const bantlar = [['Awake', 'paper'], ['Light sedation', 'ok-soft'], ['Deep sedation', p.s === 'derin' ? 'crit-soft' : 'warn-soft'], ['Loss of consciousness', 'basic-soft']];
      bantlar.forEach(([ad, r], i) => {
        s += `<rect x="${L}" y="${S.f(Y(i + 1))}" width="${S.f(Rr - L)}" height="${S.f(band)}" style="fill:${S.renk(r)};opacity:.75"/>`;
        s += halo(S, S.t(Rr - 6, Y(i + 1) + 18, ad, {a: 'end', c: 'k m'}));
      });
      s += S.cizgi([ [L, top], [L, bot], [Rr, bot] ], {renk: 'ink', w: 1.6});
      s += S.cizgi([ [X(.3), top], [X(.3), bot] ], {renk: 'muted', w: 1.4, kesik: true});
      s += S.t(X(.15), bot + 22, 'Block', {a: 'middle', c: 'k b'}) + S.t(X(.65), bot + 22, 'While surgery continues', {a: 'middle', c: 'k b'});
      const n = 160, pts = Array.from({length: n + 1}, (_, i) => [X(i / n), Y(f(i / n))]);
      if (p.s === 'opioid') {
        const an = Array.from({length: 61}, (_, i) => { const x = i / 60 * .3; return [X(x), Y(.3 + 3.2 * bump(x, .12, .045))]; });
        s += S.cizgi(an, {renk: 'clin', w: 2.6, kesik: true}) + halo(S, S.t(X(.17) + 4, Y(3.2), 'analgesia', {c: 'k', renk: 'clin'}));
      }
      s += S.cizgi(pts, {renk: 'accent', w: 3.2});
      // Doz işaretleri
      const ok = (x, r) => P(S, `M${S.f(X(x))} ${bot - 2} l-5 -9 h10 Z`, r, r, 1);
      if (p.s !== 'opioid') [.08, .1, .12].forEach(x => { s += ok(x, 'basic'); });
      else s += ok(.1, 'clin');
      [.3, .44, .58, .72, .86].forEach(x => { s += ok(x, p.s === 'derin' ? 'crit' : 'ok'); });
      const blokYazi = p.s === 'opioid' ? 'Remifentanil 0.1–0.5 µg/kg | alfentanil 375–500 µg' : 'Propofol in small increments';
      const cerrahYazi = p.s === 'derin' ? 'Deep: apnoea · aspiration · involuntary movement' : 'Low-dose midazolam ± fentanyl/sufentanil';
      if (S.dar) {
        s += hap(S, S.w / 2, 18, blokYazi.replace(' | ', ' / ').replace('Remifentanil', 'Remifent.'), p.s === 'opioid' ? 'clin' : 'basic');
        s += hap(S, S.w / 2, 48, cerrahYazi.replace('Deep: ', ''), p.s === 'derin' ? 'crit' : 'ok');
      } else {
        s += hap(S, L + 4, 20, blokYazi, p.s === 'opioid' ? 'clin' : 'basic', {sol: true});
        s += hap(S, Rr, 20, cerrahYazi, p.s === 'derin' ? 'crit' : 'ok');
        if (p.s === 'opioid') s += hap(S, X(.15), Y(.5) + 2, 'Antiemetic?', 'warn');
      }
      const x = (t / 10) % 1;
      s += S.daire(X(x), Y(f(x)), 6.5, {dolgu: 'accent', renk: 'paper', w: 2});
      return s;
    },
    metin: p => (p.s === 'propofol' ? D().sedasyon[0][4]
      : p.s === 'opioid' ? 'Some practitioners use a bolus of remifentanil 0.1–0.5 µg/kg or alfentanil 375–500 µg during the block. [[K7 s. 1460]] ' + D().sedasyon[1][4]
      : 'Deep sedation is hardly ever used during surgery because of the risks of apnoea, aspiration and involuntary movement. [[K7 s. 1459]] ' + D().sedasyon[2][4]) + ' The curve is schematic.'
  });

  /* ---------- 4) Mide: hacim, mevcut asit, yeni salgı ---------- */
  const MIDE = 'M146 66 C96 52 66 104 72 160 C80 232 150 280 222 270 C272 262 300 232 312 204 L338 198 L338 180 L312 184 C292 192 258 196 226 182 C196 168 182 128 176 68 Z';
  function mideKesit(S, sec, t, u, notr) {
    let s = '';
    const duz = sec === 'meto' ? 185 + 34 * u : sec === 'antasit' ? 185 - 34 * u : 185;
    s += P(S, 'M140 0 L150 66', 'none', 'muted', 22) + P(S, 'M140 0 L150 66', 'none', 'paper', 17);
    s += P(S, 'M338 189 Q362 189 362 216 V292', 'none', 'muted', 22) + P(S, 'M338 189 Q362 189 362 216 V292', 'none', 'paper', 17);
    s += P(S, MIDE, 'paper', 'clin-soft', 11) + P(S, MIDE, 'none', 'clin', 2);
    s += `<clipPath id="kl15b-mide-k"><path d="${MIDE}"/></clipPath><g clip-path="url(#kl15b-mide-k)">`;
    s += `<rect x="50" y="${S.f(duz)}" width="300" height="120" style="fill:${S.renk('crit-soft')}"/>`;
    if (notr > 0) s += `<rect x="50" y="${S.f(duz)}" width="300" height="120" style="fill:${S.renk('ok-soft')};opacity:${S.f(notr)}"/>`;
    s += P(S, `M50 ${duz} q20 -4 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0`, 'none', notr > .5 ? 'ok' : 'crit', 1.6);
    s += '</g>';
    // Alt özofagus sfinkteri
    const aw = sec === 'meto' ? 8 : 4;
    s += P(S, `M${136 - aw / 2} 56 v14 M${162 + aw / 2} 58 v14`, 'none', sec === 'meto' ? 'accent' : 'clin', aw);
    // Parietal hücreler ve H+ salgısı
    const hucre = [ [94, 104], [76, 150], [88, 205], [134, 248], [196, 266] ];
    hucre.forEach(([x, y]) => {
      s += elips(S, x, y, 7, 4.5, 'clin-soft', 'clin', 1.2);
      if (sec === 'h2') s += P(S, `M${x - 6} ${y - 6} l12 12 M${x + 6} ${y - 6} l-12 12`, 'none', 'crit', 2.4);
      else {
        const dx = 190 - x, dy = 200 - y, L = Math.hypot(dx, dy);
        s += S.akis([ [x, y], [x + dx / L * 40, y + dy / L * 40] ], t, {renk: 'crit', n: 2, hiz: .45, r: 3});
      }
    });
    if (sec === 'meto') s += S.akis([ [296, 206], [338, 190], [358, 200], [362, 232], [362, 292] ], t, {renk: 'basic', n: 5, hiz: .35, r: 4});
    if (sec === 'antasit' && u < 1) s += S.akis([ [140, 0], [150, 66], [156, duz] ], t, {renk: 'ok', n: 4, hiz: .6, r: 4});
    return s;
  }
  function olcer(S, x, y, w, ad, v) {
    const c = x + w / 2, r = v < 0 ? 'ok' : v > 0 ? 'warn' : 'muted';
    let s = S.t(x, y, ad, {c: 'k'}) + S.t(x + w, y, v < -.05 ? '↓' : v > .05 ? '↑' : '=', {a: 'end', c: 'b', renk: r === 'muted' ? 'muted' : r});
    s += `<rect x="${x}" y="${y + 8}" width="${w}" height="12" rx="6" style="fill:${S.renk('paper')};stroke:${S.renk('line')}"/>`;
    if (Math.abs(v) > .02) s += `<rect x="${S.f(v < 0 ? c + v * w / 2 : c)}" y="${y + 8}" width="${S.f(Math.abs(v) * w / 2)}" height="12" rx="6" style="fill:${S.renk(r)}"/>`;
    return s + S.cizgi([ [c, y + 4], [c, y + 24] ], {renk: 'ink', w: 1.6});
  }
  VIZ.kl15b_mide = el => SEKIL.sahne(el, {
    baslik: 'Gastric volume and acidity', vb: [640, 310], vbDar: [360, 520], hareket: true, sure: 10,
    secenek: {id: 'm', ad: 'Drug', liste: [{d: 'meto', ad: 'Metoclopramide'}, {d: 'h2', ad: 'H₂ antagonist'}, {d: 'antasit', ad: 'Non-particulate antacid'}]},
    ciz(S, t, p) {
      const u = Math.min(t / 4, 1), dk = (t / 10) * 60;
      const notr = p.m === 'antasit' ? (u < 1 ? u : dk < 30 ? 1 : Math.max(.15, 1 - (dk - 30) / 30 * .85)) : 0;
      const k = S.dar ? .86 : 1, ox = S.dar ? 22 : 0, oy = S.dar ? 4 : 6;
      let s = grup(k, ox, oy, mideKesit(S, p.m, t, u, notr));
      const T = (x, y) => [ox + x * k, oy + y * k];
      const lbl = (x, y, ad, o) => { const [a, b] = T(x, y); return S.t(a, b, ad, {c: 'k', ...o}); };
      s += halo(S, lbl(170, 22, 'Oesophagus', {}) + lbl(176, 74, 'LOS', {}) + lbl(244, 238, p.m === 'antasit' && notr > .5 ? 'neutral fluid' : 'acidic fluid', {a: 'middle', renk: notr > .5 ? 'ok' : 'crit'}) +
        lbl(54, 150, 'H⁺', {a: 'end', c: 'k b', renk: 'crit'}) + lbl(326, 172, 'Pylorus', {a: 'middle'}));
      const x = S.dar ? 18 : 396, w = S.dar ? 324 : 228, y0 = S.dar ? 278 : 40;
      const v = p.m === 'meto' ? [-.6, 0, 0] : p.m === 'h2' ? [0, 0, -.8] : [.5, -.8 * notr, 0];
      s += olcer(S, x, y0, w, 'Gastric volume', v[0]) + olcer(S, x, y0 + 52, w, 'Acidity of existing fluid', v[1]) + olcer(S, x, y0 + 104, w, 'New acid secretion', v[2]);
      const doz = p.m === 'meto' ? ['10 mg IV, as early as possible', 'Repeated every 2–4 hours', 'LOS tone ↑ · antiemetic']
        : p.m === 'h2' ? ['Ranitidine 50 mg · cimetidine 300 mg', 'Famotidine 20 mg (IV)', 'No effect on fluid already in the stomach']
        : ['15–30 mL orally', 'Immediately before induction', `Effect wanes in 30–60 min · ${Math.round(dk)} min`];
      doz.forEach((d, i) => { s += S.t(x, y0 + 160 + i * 24, d, {c: i === 2 ? 'k b' : 'k'}); });
      return s;
    },
    metin: p => D().mide[p.m === 'meto' ? 0 : p.m === 'h2' ? 1 : 2][4]
  });

  /* ---------- 5) Açık göz + dolu mide: çatışan hedefler ---------- */
  function acikGoz(S, sec, t, g) {
    const cx = 175, cy = 150, R = 92;
    let s = '';
    if (sec === 'blok') {
      const u = Math.min(t / 4, 1);
      s += elips(S, cx + R + 26, cy, 18 + 26 * u, 34 + 30 * u, 'accent-soft', 'accent', 1.5, ' opacity=".8"');
      for (let i = -1; i <= 1; i++) s += S.ok([ [cx + R + 40, cy + i * 34], [cx + R + 6, cy + i * 30] ], {renk: 'accent', w: 2.4});
    }
    s += kure(S, cx, cy, R);
    // Kornea yarası: eğrinin üst kısmında açıklık ve dışarı itilen doku
    const a = 34 * Math.PI / 180, ux = cx - R * Math.cos(a), uy = R * Math.sin(a);
    const B = q => { const c1 = [cx - R * 1.32, cy]; const p0 = [ux, cy - uy], p2 = [ux, cy + uy];
      return [(1 - q) ** 2 * p0[0] + 2 * (1 - q) * q * c1[0] + q * q * p2[0], (1 - q) ** 2 * p0[1] + 2 * (1 - q) * q * c1[1] + q * q * p2[1]]; };
    const yara = Array.from({length: 7}, (_, i) => B(.24 + i * .02));
    s += S.cizgi(yara, {renk: 'paper', w: 7});
    const [wx, wy] = B(.3), r = 5 + 20 * g;
    s += elips(S, wx - r * .7, wy, r, r * .7, 'clin-soft', 'clin', 1.6);
    for (let i = 0; i < 3; i++) {
      const L = 22 + 40 * g, y = cy - 30 + i * 22;
      s += S.ok([ [cx - 6, y], [cx - 6 - L, y - 30 + i * 8] ], {renk: g > .5 ? 'crit' : 'muted', w: 1.8 + g * 2});
    }
    if (sec === 'ga') {
      s += P(S, `M${cx - R * .7} ${cy - R * 1.02} Q${cx - R * 1.95} ${cy} ${cx - R * .7} ${cy + R * 1.02}`, 'none', 'muted', 5);
      for (let i = 0; i < 7; i++) { const q = .14 + i * .12, x = (1 - q) ** 2 * (cx - R * .7) + 2 * (1 - q) * q * (cx - R * 1.95) + q * q * (cx - R * .7), y = (1 - q) ** 2 * (cy - R * 1.02) + 2 * (1 - q) * q * cy + q * q * (cy + R * 1.02); s += S.daire(x, y, 2.6, {dolgu: 'paper', renk: 'paper', w: 1}); }
    }
    return s;
  }
  VIZ.kl15b_denge = el => SEKIL.sahne(el, {
    baslik: 'Open globe and full stomach: conflicting goals', vb: [640, 310], vbDar: [360, 440], hareket: true, sure: 8,
    secenek: {id: 'd', ad: 'Measure', liste: [{d: 'blok', ad: 'Regional block'}, {d: 'sonda', ad: 'Gastric tube in an awake patient'}, {d: 'derin', ad: 'Deep extubation'}, {d: 'ga', ad: 'General anaesthesia + RSI'}]},
    ciz(S, t, p) {
      const u = Math.min(t / 4, 1);
      const ogur = Math.max(0, Math.sin(t * 2 * Math.PI / 1.6)) ** 4;
      const g = p.d === 'blok' ? .25 + .65 * u : p.d === 'sonda' ? .25 + .6 * ogur : p.d === 'derin' ? .15 : .2;
      const asp = p.d === 'blok' ? .25 : p.d === 'sonda' ? .35 : p.d === 'derin' ? .9 : .25;
      const k = S.dar ? .82 : .96, ox = S.dar ? 30 : 4, oy = S.dar ? 0 : 4;
      let s = grup(k, ox, oy, acikGoz(S, p.d, t, g));
      const T = (x, y) => [ox + x * k, oy + y * k];
      const lbl = (x, y, ad, o) => { const [a, b] = T(x, y); return S.t(a, b, ad, {c: 'k', ...o}); };
      const mek = {blok: 'Fluid behind the globe → pressure ↑', sonda: 'Gagging, coughing → IOP suddenly ↑', derin: 'No cough, airway unprotected', ga: 'Fox shield · mask does not press on the eye'}[p.d];
      s += halo(S, lbl(175, 290, mek, {a: 'middle', c: 'k b'}) + lbl(60, 68, 'Wound', {a: 'middle', renk: 'clin'}));
      const x = S.dar ? 18 : 368, w = S.dar ? 324 : 250, y0 = S.dar ? 270 : 50;
      const bar = (y, ad, v) => {
        const r = v > .6 ? 'crit' : v > .35 ? 'warn' : 'ok';
        return S.t(x, y, ad, {c: 'k'}) + `<rect x="${x}" y="${y + 8}" width="${w}" height="14" rx="7" style="fill:${S.renk('paper')};stroke:${S.renk('line')}"/>` +
          `<rect x="${x}" y="${y + 8}" width="${S.f(w * v)}" height="14" rx="7" style="fill:${S.renk(r)}"/>`;
      };
      s += bar(y0, 'Ocular contents pushed out', g) + bar(y0 + 56, 'Danger of aspiration', asp);
      const ne = {blok: ['No retrobulbar/peribulbar injection', '→ general anaesthesia'], sonda: ['Tube not recommended while awake', '→ risk of gagging, coughing'],
        derin: ['Not appropriate with a full stomach', '→ awake extubation'], ga: ['RSI: cricoid pressure, rapid paralysis', 'no mask ventilation, early intubation']}[p.d];
      s += S.t(x, y0 + 126, ne[0], {c: 'k b', renk: p.d === 'ga' ? 'ok' : 'crit'}) + S.t(x, y0 + 150, ne[1], {c: 'k'});
      return s;
    },
    metin: p => p.d === 'ga'
      ? 'Because rising pressure can push ocular contents out through the wound, general anaesthesia is given with the risk of aspiration in mind. [[K7 s. 1461]] Rapid sequence induction includes cricoid pressure, rapidly developing paralysis, avoidance of positive pressure ventilation by mask and intubation as early as possible. [[K7 s. 1461–1462]] The eye is protected with a Fox shield, and the face mask is held without pressing on the globe. [[K7 s. 1461]] The bars are schematic.'
      : D().denge[{blok: 0, sonda: 1, derin: 2}[p.d]][4] + ' The bars are schematic.'
  });

  /* ---------- 6) Damar yolundan uyanmaya: GİB ve aspirasyon tehdidi ---------- */
  const HAVA = {
    aglama: {z: 0, g: x => .75 * bump(x, .12, .05), a: x => .1 * bump(x, .12, .05), ad: 'Crying, IM/rectal attempts → IOP ↑'},
    sedasyon: {z: 0, g: x => .1 * bump(x, .12, .05), a: x => .25 * bump(x, .13, .05), ad: 'Painless sedation, reflexes preserved'},
    eksik: {z: 1, g: x => .7 * bump(x, .38, .04), a: x => .45 * bump(x, .36, .05), ad: 'Inadequate relaxation → coughing on the tube'},
    tam: {z: 1, g: x => .25 * bump(x, .38, .035), a: x => .15 * bump(x, .36, .05), ad: 'Relaxation that prevents coughing'},
    derin: {z: 3, g: x => .05 * bump(x, .88, .04), a: x => .8 * bump(x, .9, .05), ad: 'Deep extubation → vomiting, aspiration'},
    uyanik: {z: 3, g: x => .3 * bump(x, .86, .035), a: x => .12 * bump(x, .88, .05), ad: 'Extubate when reflexes return'}
  };
  VIZ.kl15b_hava = el => SEKIL.sahne(el, {
    baslik: 'Two threats from IV access to emergence', vb: [640, 320], vbDar: [360, 380], hareket: true, sure: 6,
    secenek: {id: 'h', ad: 'Choice', liste: [{d: 'aglama', ad: 'Crying'}, {d: 'sedasyon', ad: 'Light sedation'}, {d: 'eksik', ad: 'Relaxation incomplete'}, {d: 'tam', ad: 'Full relaxation'}, {d: 'derin', ad: 'Deep extubation'}, {d: 'uyanik', ad: 'Awake extubation'}]},
    ciz(S, t, p) {
      const sec = HAVA[p.h], z = sec.z;
      const evre = [z === 0 ? sec : HAVA.sedasyon, z === 1 ? sec : HAVA.tam, null, z === 3 ? sec : HAVA.uyanik];
      const gib = x => .18 + evre.reduce((a, e) => a + (e ? e.g(x) : 0), 0);
      const asp = x => .12 + evre.reduce((a, e) => a + (e ? e.a(x) : 0), 0);
      const L = S.dar ? 14 : 40, Rr = S.w - (S.dar ? 10 : 16), top = S.dar ? 58 : 48, bot = S.dar ? 262 : 232;
      const X = x => L + x * (Rr - L), Y = v => bot - v * (bot - top);
      let s = `<rect x="${S.f(X(z * .25))}" y="${top}" width="${S.f(X(.25) - X(0))}" height="${bot - top}" style="fill:${S.renk('accent-soft')};opacity:.6"/>`;
      [.25, .5, .75].forEach(x => { s += S.cizgi([ [X(x), top], [X(x), bot] ], {renk: 'line', w: 1.2, kesik: true}); });
      s += S.cizgi([ [L, top - 6], [L, bot], [Rr, bot] ], {renk: 'ink', w: 1.6});
      if (!S.dar) s += S.t(L - 12, (top + bot) / 2, 'threat (schematic)', {a: 'middle', c: 'k m', r: -90});
      const adlar = S.dar ? ['IV', 'Intubation', 'Surgery', 'Emergence'] : ['IV access', 'Induction · intubation', 'Surgery', 'Emergence · extubation'];
      adlar.forEach((a, i) => { s += S.t(X(i * .25 + .125), bot + 22, a, {a: 'middle', c: i === z ? 'k b' : 'k m'}); });
      const n = 200;
      s += S.cizgi(Array.from({length: n + 1}, (_, i) => [X(i / n), Y(asp(i / n))]), {renk: 'crit', w: 3});
      s += S.cizgi(Array.from({length: n + 1}, (_, i) => [X(i / n), Y(gib(i / n))]), {renk: 'accent', w: 3});
      const x = z * .25 + ((t / 6) % 1) * .25;
      s += S.daire(X(x), Y(gib(x)), 6, {dolgu: 'accent', renk: 'paper', w: 2}) + S.daire(X(x), Y(asp(x)), 6, {dolgu: 'crit', renk: 'paper', w: 2});
      // Lejant
      const lx = S.dar ? 14 : 60, ly = S.dar ? 16 : 22;
      s += S.cizgi([ [lx, ly], [lx + 24, ly] ], {renk: 'accent', w: 3}) + S.t(lx + 30, ly + 5, 'Intraocular pressure', {c: 'k'});
      const l2 = S.dar ? [14, 40] : [250, 22];
      s += S.cizgi([ [l2[0], l2[1]], [l2[0] + 24, l2[1]] ], {renk: 'crit', w: 3}) + S.t(l2[0] + 30, l2[1] + 5, 'Aspiration', {c: 'k'});
      const iyi = ['sedasyon', 'tam', 'uyanik'].includes(p.h);
      s += hap(S, S.w / 2, bot + 56, sec.ad, iyi ? 'ok' : 'crit');
      return s;
    },
    metin: p => {
      const ek = {aglama: ' Attempting sedation with a rectal suppository or an intramuscular injection can increase agitation and worsen the eye damage. [[K7 s. 1464]]',
        eksik: ' Suxamethonium raises intraocular pressure moderately, but rapid deep relaxation reduces the risk of aspiration and of a Valsalva response; with non-depolarising relaxants deep relaxation develops later. [[K7 s. 1463]]',
        derin: ' Deep extubation increases the risk of vomiting and aspiration. [[K7 s. 1464]]'}[p.h] || '';
      return D().hava[HAVA[p.h].z === 0 ? 0 : HAVA[p.h].z === 1 ? 1 : 2][4] + ek + ' The curves are schematic.';
    }
  });

  /* ---------- 7) Sub-Tenon blok: kanülün yolu ve ilacın yayılımı ---------- */
  function tenonKesit(S, t) {
    const cx = 190, cy = 150, R = 95, pt = (a, r) => kutup(cx, cy, a, r);
    const q1 = S.clamp(t / 3, 0, 1), q2 = S.clamp((t - 3) / 4, 0, 1), q3 = S.clamp((t - 7) / 4, 0, 1);
    let s = '';
    // Kaslar ve optik sinir
    const alt = 'M174 244 C240 252 340 215 500 170 L500 180 C350 240 230 268 154 240 Z';
    const ust = 'M174 56 C240 48 340 85 500 130 L500 120 C350 60 230 32 154 60 Z';
    s += P(S, alt, 'crit-soft', 'crit', 1.4) + P(S, ust, 'crit-soft', 'crit', 1.4);
    s += P(S, 'M282 150 L500 150', 'none', 'muted', 18) + P(S, 'M282 150 L500 150', 'none', 'warn', 14);
    // Episkleral aralık (sklera ile Tenon arasındaki ince boşluk)
    s += S.cizgi(yay(cx, cy, R + 4.5, 140, 14), {renk: 'basic-soft', w: 9}) + S.cizgi(yay(cx, cy, R + 4.5, 220, 346), {renk: 'basic-soft', w: 9});
    s += kure(S, cx, cy, R);
    // Lokal anestezik yayılımı
    if (q3 > 0) {
      const ua = 62;
      s += S.cizgi(yay(cx, cy, R + 4.5, Math.max(14, ua - 70 * q3), Math.min(130, ua + 70 * q3)), {renk: 'accent', w: 8});
      if (q3 > .4) s += `<g opacity="${S.f((q3 - .4) / .6)}">` + S.cizgi(yay(cx, cy, R + 4.5, 222, 344), {renk: 'accent', w: 8}) + '</g>';
      s += P(S, alt, 'accent', 'none', 0, ` opacity="${S.f(q3 * .35)}"`) + P(S, ust, 'accent', 'none', 0, ` opacity="${S.f(Math.max(0, q3 - .4) * .5)}"`);
    }
    // Tenon fasyası ve konjonktiva
    s += S.cizgi(yay(cx, cy, R + 9, 140, 14), {renk: 'basic', w: 2.4}) + S.cizgi(yay(cx, cy, R + 9, 220, 346), {renk: 'basic', w: 2.4});
    const kon = (ters) => {
      const m = ([x, y]) => [x, ters ? 2 * cy - y : y];
      return [pt(146, R + 1), pt(132, R + 6), pt(120, R + 14), pt(122, R + 24), pt(134, R + 30), pt(150, R + 34)].map(m);
    };
    s += S.cizgi(kon(false), {renk: 'clin', w: 1.8}) + S.cizgi(kon(true), {renk: 'clin', w: 1.8});
    // Forseps ve kesi
    if (q2 === 0) {
      const [fx, fy] = pt(128, R + 12 + 6 * q1);
      s += P(S, `M40 292 L${fx - 3} ${fy + 2} M64 298 L${fx + 3} ${fy + 4}`, 'none', 'muted', 3.2);
      if (q1 > .6) s += P(S, `M${fx - 6} ${fy - 4} l10 8`, 'none', 'crit', 2.6);
    }
    // Kanül: gövde globu izler ve ekvatoru (alt kutup, 90°) geçer
    if (q2 > 0) {
      const uc = 128 - 66 * q2, govde = yay(cx, cy, R + 4.5, 128, uc, 24);
      const dis = [ [86, 296], pt(132, R + 40), pt(128, R + 4.5) ];
      s += P(S, `M66 300 L96 291`, 'none', 'muted', 11);
      s += S.cizgi(dis.concat(govde), {renk: 'ink', w: 4}) + S.cizgi(dis.concat(govde), {renk: 'paper', w: 1.2});
      const [tx, ty] = govde[govde.length - 1];
      s += S.daire(tx, ty, 3, {dolgu: 'ink', renk: 'ink'});
    }
    return s;
  }
  VIZ.kl15b_tenon = el => SEKIL.sahne(el, {
    baslik: 'Sub-Tenon block: path of the cannula and spread of the drug', vb: [640, 330], vbDar: [360, 330], hareket: true, sure: 12,
    ciz(S, t) {
      const k = S.dar ? .69 : .92, ox = S.dar ? 0 : 4, oy = S.dar ? 4 : 2;
      let s = grup(k, ox, oy, tenonKesit(S, t));
      const T = (x, y) => [ox + x * k, oy + y * k];
      const ev = t < 3 ? 0 : t < 7 ? 1 : 2;
      if (!S.dar) {
        const etiket = [ ['Tenon\'s fascia', kutup(190, 150, 315, 104)], ['Sclera', kutup(190, 150, 300, 93)], ['Episcleral space', kutup(190, 150, 30, 99.5)],
          ['Rectus muscle', [380, 218]], ['Optic nerve', [440, 150]], ['Conjunctiva', kutup(190, 150, 124, 121)] ];
        const ys = [40, 82, 124, 166, 208, 250];
        etiket.forEach(([ad, [px, py]], i) => {
          const [a, b] = T(px, py), lx = 496;
          s += S.cizgi([ [a, b], [lx - 6, ys[i] - 5] ], {renk: 'muted', w: 1}) + S.daire(a, b, 2.6, {dolgu: 'ink', renk: 'ink'}) + S.t(lx, ys[i], ad, {c: 'k'});
        });
      } else {
        const lbl = (x, y, ad, o) => { const [a, b] = T(x, y); return S.t(a, b, ad, {c: 'k', ...o}); };
        s += halo(S, lbl(300, 34, 'Tenon\'s fascia', {a: 'middle', renk: 'basic'}) + lbl(400, 140, 'Optic nerve', {a: 'middle'}) + lbl(360, 262, 'Rectus', {a: 'middle'}));
      }
      const adlar = ['1 Lift + incise', '2 Advance cannula', '3 Give 3–4 mL'];
      adlar.forEach((a, i) => {
        const x = S.dar ? 12 + i * 114 : 40 + i * 190, y = S.dar ? 236 : 306, w = S.dar ? 108 : 176;
        s += `<rect x="${x}" y="${y - 15}" width="${w}" height="28" rx="14" style="fill:${S.renk(i === ev ? 'accent-soft' : 'paper')};stroke:${S.renk(i === ev ? 'accent' : 'line')}"/>` +
          S.t(x + w / 2, y + 4, S.dar ? a.replace(' cannula', '').replace('Lift + incise', 'Lift, incise').replace('Give 3–4 mL', '3–4 mL') : a, {a: 'middle', c: i === ev ? 'k b' : 'k m'});
      });
      if (S.dar) s += S.t(S.w / 2, 290, ev === 2 ? 'Drug spreads around the sclera and' : ev === 1 ? 'The cannula follows the curve of the globe' : 'Inferonasal quadrant:', {a: 'middle', c: 'k'}) +
        S.t(S.w / 2, 314, ev === 2 ? 'into the muscle sheaths' : ev === 1 ? 'and passes the equator' : 'conjunctiva + Tenon’s fascia together', {a: 'middle', c: 'k'});
      return s;
    },
    metin: (p, t) => t < 3
      ? 'After topical anaesthesia, the conjunctiva and Tenon\'s fascia are lifted together with forceps in the inferonasal quadrant, and a small incision is made with blunt-tipped scissors. [[K7 s. 1458]]'
      : t < 7 ? 'The scissors are advanced underneath to prepare a path that follows the curve of the eye and passes beyond the equator; the blunt, curved cannula is placed in this path. [[K7 s. 1458]]'
      : 'While the eye is held steady with forceps, 3–4 mL of local anaesthetic is given through the cannula; the drug spreads around the sclera and into the extraocular muscle sheaths. [[K7 s. 1458]]'
  });
})();
