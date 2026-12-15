/* Klinik 39b · Karaciğer nakli. Tarif: docs/tasarim/kl39b.md. Kaynak: K8 C2 s. 413–423 */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const { ticker, RM, REF } = window.VIZ_YARDIM;
  const K = (s) => `[[K8 C2 s. ${s}]]`;
  const { sin, cos, PI, min, max, exp, abs, hypot, floor } = Math;
  const n1 = (v) => Math.round(v * 10) / 10;
  const kis = (v, a = 0, b = 1) => max(a, min(b, v));
  const ara = (a, b, u) => a + (b - a) * u;
  const yum = (a, b, x) => { const u = kis((x - a) / (b - a)); return u * u * (3 - 2 * u); };
  const c = (r) => (!r ? 'none' : /^(color-mix|rgb|none|white|black)/.test(r) ? r : SEKIL.renk(r));
  const mix = (a, p, b = 'paper') => `color-mix(in srgb, ${c(a)} ${n1(p)}%, ${c(b)})`;
  const ET = mix(mix('warn', 55, 'crit'), 46);        // karaciğer dokusu
  const ETK = mix(mix('warn', 55, 'crit'), 88);
  const PEMBE = mix(mix('crit', 70, 'warn'), 26);
  const EKRAN = 'color-mix(in srgb, black 86%, var(--c-basic))';

  /* ---------- çizim parçaları ---------- */
  const yol = (d, o = {}) => `<path d="${d}" style="fill:${c(o.f)};stroke:${c(o.s)};stroke-width:${o.w ?? 1.6};opacity:${o.o ?? 1};stroke-linejoin:round;stroke-linecap:${o.cap || 'round'}${o.k ? `;stroke-dasharray:${o.k === true ? '6 5' : o.k}` : ''}"/>`;
  const el2 = (x, y, rx, ry, o = {}) => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(rx)}" ry="${n1(ry)}" style="fill:${c(o.f)};stroke:${c(o.s)};stroke-width:${o.w ?? 1.4};opacity:${o.o ?? 1}"/>`;
  const g = (x, y, s, ek = '') => `<g transform="translate(${n1(x)} ${n1(y)})${ek}">${s}</g>`;
  const D = (pts) => 'M' + pts.map((p) => n1(p[0]) + ' ' + n1(p[1])).join('L');
  const bellek = new Map();
  const eg = (pts, n = 9) => { // noktalardan geçen yumuşak eğri
    const k = JSON.stringify(pts); if (bellek.has(k)) return bellek.get(k);
    const r = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i - 1] || pts[i], b = pts[i], d = pts[i + 1], e = pts[i + 2] || d;
      for (let j = 0; j < n; j++) { const t = j / n, t2 = t * t, t3 = t2 * t; r.push([0, 1].map((q) => 0.5 * (2 * b[q] + (d[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * d[q] - e[q]) * t2 + (3 * b[q] - a[q] - 3 * d[q] + e[q]) * t3))); }
    }
    r.push(pts[pts.length - 1]);
    if (bellek.size < 600) bellek.set(k, r);
    return r;
  };
  /* damar ağı: önce bütün duvarlar, sonra lümenler: dallar birleşik görünür */
  const damar = (list, renk, o = {}) => {
    const L = list.filter((v) => v[1] > 0.8).map(([p, w]) => [D(eg(p)), w]);
    return `<g style="opacity:${o.o ?? 1}">` + L.map(([d, w]) => yol(d, { s: o.duvar || renk, w: w + 4, cap: o.cap })).join('')
      + L.map(([d, w]) => yol(d, { s: mix(renk, o.l || 40), w, cap: o.cap })).join('')
      + L.map(([d, w]) => `<g transform="translate(${n1(-w * 0.17)} ${n1(-w * 0.17)})">${yol(d, { s: 'white', w: max(1, w * 0.15), o: 0.32, cap: 'butt' })}</g>`).join('') + '</g>';
  };
  /* çapı değişen damar (uzunlamasına kesit) */
  const serit = (pts, wf) => { const P = eg(pts, 14), a = [], b = []; P.forEach((p, i) => { const q = P[min(i + 1, P.length - 1)], r = P[max(0, i - 1)], dx = q[0] - r[0], dy = q[1] - r[1], l = hypot(dx, dy) || 1, w = wf(i / (P.length - 1)) / 2; a.push([p[0] - dy / l * w, p[1] + dx / l * w]); b.unshift([p[0] + dy / l * w, p[1] - dx / l * w]); }); return D(a.concat(b)) + 'Z'; };
  const boru = (pts, wf, renk, kalin = 7) => yol(serit(pts, (u) => wf(u) + kalin * 2), { f: mix(renk, 62), s: renk, w: 1.2 }) + yol(serit(pts, wf), { f: mix(renk, 22), s: mix(renk, 80), w: 1 });
  const akis = (S, pts, t, o) => S.akis(eg(pts), RM ? 0 : t, o);
  const alyuvar = (x, y, r, ox) => { const r0 = mix('crit', kis(ox) * 100, 'basic'); return el2(x, y, r, r * 0.78, { f: mix(r0, 72), s: r0, w: 1.2 }) + el2(x, y, r * 0.45, r * 0.3, { f: mix(r0, 42) }); };

  const KC = 'M8 46C4 20 26 6 56 5C84 4 104 10 124 14C144 18 158 22 156 30C153 40 128 46 112 56C96 66 84 82 62 90C38 98 16 90 10 70C8 62 9 54 8 46Z';
  const NOD = [[24, 30, 7], [40, 20, 8], [58, 18, 7], [76, 18, 7], [93, 20, 6], [110, 24, 6], [128, 26, 5], [20, 48, 8], [38, 38, 9], [57, 35, 8], [76, 35, 8], [94, 38, 7], [111, 40, 6], [24, 68, 8], [41, 58, 9], [60, 54, 9], [79, 54, 8], [42, 78, 8], [60, 74, 8], [95, 53, 5]];
  const karaciger = (x, y, k, o = {}) => `<g transform="translate(${n1(x)} ${n1(y)}) scale(${k})" style="opacity:${o.o ?? 1}">`
    + yol(KC, { f: o.bos ? 'none' : o.f || ET, s: o.bos ? 'muted' : ETK, w: 2 / k, k: o.bos ? '5 4' : 0 })
    + (o.bos ? '' : yol('M97 9C93 26 93 42 99 62', { s: ETK, w: 1.3 / k, o: 0.75 }) + yol('M18 34C26 18 44 12 62 12', { s: 'white', w: 4 / k, o: 0.35 }))
    + (o.siroz ? NOD.map(([a, b, r]) => el2(a, b, r, r * 0.86, { f: mix('warn', 44), s: ETK, w: 0.8 / k, o: o.siroz })).join('') : '') + '</g>';
  const kalp = (x, y, k, t, o = {}) => { // dört odacıklı kesit
    const a = (1 + (RM ? 0 : (o.guc || 0.035) * sin(t * (o.hiz || 1.1) * 2 * PI))) * k;
    const v = 1 - (o.bos || 0) * 0.45;
    return `<g transform="translate(${n1(x + 55 * k)} ${n1(y + 68 * k)}) scale(${a}) translate(-55 -68)">`
      + yol('M20 30C8 46 8 68 22 82C36 104 60 124 80 121C103 112 111 84 106 58C103 40 96 26 82 22C66 14 52 18 46 22C36 18 26 20 20 30Z', { f: mix('crit', 52), s: mix('crit', 85, 'ink'), w: 2 })
      + `<g transform="translate(34 46) scale(${v}) translate(-34 -46)">${el2(33, 45, 15, 15, { f: mix('basic', 45), s: 'basic' })}</g>`
      + `<g transform="translate(48 82) scale(${v}) translate(-48 -82)">${yol('M24 67C38 62 49 63 54 69L72 111C54 107 33 90 24 67Z', { f: mix('basic', 45), s: 'basic' })}</g>`
      + `<g transform="translate(78 41) scale(${v}) translate(-78 -41)">${el2(78, 41, 17, 12, { f: mix('crit', 24), s: 'crit' })}</g>`
      + `<g transform="translate(80 84) scale(${v}) translate(-80 -84)">${yol('M64 62C76 57 90 57 96 63C98 82 93 101 82 110C75 100 67 82 64 62Z', { f: mix('crit', 24), s: 'crit' })}</g>`
      + yol('M25 62L36 68L50 63M66 56L78 63L94 57', { s: 'paper', w: 2.4 }) + '</g>';
  };
  const bobrek = (x, y, k, o = {}) => `<g transform="translate(${n1(x)} ${n1(y)}) scale(${o.ayna ? -k : k} ${k})">`
    + yol('M58 6C88 4 102 34 102 64C102 98 86 126 58 124C38 122 34 104 43 90C49 80 49 52 43 42C32 26 36 8 58 6Z', { f: o.f || mix(mix('crit', 70, 'warn'), 48), s: mix('crit', 70, 'ink'), w: 2 / k })
    + [[60, 22, 20], [78, 40, 55], [82, 64, 90], [77, 90, 125], [60, 108, 160]].map(([a, b, r]) => `<g transform="translate(${a} ${b}) rotate(${r})">${yol('M-9 -9Q0 -14 9 -9L2.5 12H-2.5Z', { f: mix('crit', 66, 'warn'), s: mix('crit', 80, 'ink'), w: 0.8, o: 0.85 })}</g>`).join('')
    + yol('M56 34C64 46 66 56 66 64C66 74 64 84 56 97C50 86 52 76 52 64C52 54 50 46 56 34Z', { f: mix('warn', 40), s: 'warn', w: 1 }) + '</g>';
  const BG = [[0, 8], [30, 0], [62, 8], [58, 25], [30, 21], [2, 29], [4, 47], [34, 41], [64, 49], [60, 68], [30, 62], [4, 70]];
  const bagirsak = (x, y, k = 1) => { const d = D(eg(BG)); return g(x, y, yol(d, { s: mix('crit', 55, 'warn'), w: 19 }) + yol(d, { s: PEMBE, w: 16 }) + yol(d, { s: mix('crit', 45, 'warn'), w: 13, k: '1.4 7', cap: 'butt', o: 0.4 }) + yol(d, { s: 'white', w: 2.5, o: 0.3 }), ` scale(${k})`); };
  const akciger = (S, x, y, k, taban) => { // kan akımı yoğunluğu: taban 0–1
    const L = 'M-7 12C-20 4 -38 34 -42 70C-45 92 -38 100 -24 94C-12 89 -6 84 -6 70Z';
    let s = yol('M0 -14V10M0 10L-9 24M0 10L9 24', { s: 'muted', w: 6 }) + yol('M0 -14V10M0 10L-9 24M0 10L9 24', { s: 'paper', w: 3 });
    [1, -1].forEach((m) => { s += `<g transform="scale(${m} 1)">${yol(L, { f: mix('crit', 14), s: mix('crit', 60), w: 1.8 })}`;
      for (let i = 0; i < 4; i++) { const yy = 28 + i * 18, yog = kis(ara(0.35, i / 3, taban)), xs = -12 - i * 2.5; s += yol(`M-7 24Q${xs} ${yy - 6} ${-18 - i * 5} ${yy}M${-12 - i * 2} ${yy - 3}L${-12 - i} ${yy + 10}`, { s: 'basic', w: 1.2 + yog * 4.4, o: 0.4 + yog * 0.55 }); }
      s += '</g>'; });
    return g(x, y, s, ` scale(${k})`);
  };
  const klemp = (x, y, r = 0, k = 1) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${r}) scale(${k})">`
    + [1, -1].map((m) => yol(`M-19 ${m * 2.4}L20 ${m * 2.4}Q28 ${m * 2} 34 ${-m * 3}L56 ${-m * 10}`, { s: 'paper', w: 6.5 }) + yol(`M-19 ${m * 2.4}L20 ${m * 2.4}Q28 ${m * 2} 34 ${-m * 3}L56 ${-m * 10}`, { s: 'ink', w: 3 }) + el2(63, -m * 12, 7, 5, { f: 'none', s: 'ink', w: 2.6 })).join('') + el2(27, 0, 2.6, 2.6, { f: 'paper', s: 'ink' }) + '</g>';
  const ibre = (S, x, y, ad, v, renk) => { const a = PI * (1 - kis(v, 0.04, 0.96)), yay = (u) => `${n1(x + 28 * cos(PI * (1 - u)))} ${n1(y - 28 * sin(PI * u))}`;
    return yol(`M${yay(0)}A28 28 0 0 1 ${yay(1)}`, { s: 'line', w: 8, cap: 'butt' }) + yol(`M${yay(0)}A28 28 0 0 1 ${yay(kis(v, 0.04, 0.96))}`, { s: renk, w: 8, cap: 'butt' })
      + yol(`M${x} ${y}L${n1(x + 23 * cos(a))} ${n1(y - 23 * sin(a))}`, { s: 'ink', w: 2.6 }) + el2(x, y, 4, 4, { f: 'ink' }) + S.t(x, y + 21, ad, { a: 'middle', c: 'k' }); };
  const carpi = (x, y, r, renk = 'crit') => yol(`M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}`, { s: 'paper', w: 9 }) + yol(`M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}`, { s: renk, w: 5 });
  const torba = (x, y, renk, k = 1) => g(x, y, yol('M0 -44V-34', { s: 'muted', w: 2 }) + yol('M-20 -34H20Q25 -34 25 -28V18Q25 32 10 33H-10Q-25 32 -25 18V-28Q-25 -34 -20 -34Z', { f: mix('muted', 10), s: 'muted', w: 1.8 }) + yol('M-21 -18Q0 -13 21 -18V17Q21 28 9 29H-9Q-21 28 -21 17Z', { f: mix(renk, 62) }) + yol('M-12 -6H12V12H-12Z', { f: 'paper', s: 'line', w: 1 }) + yol('M-7 33V43M7 33V41', { s: 'muted', w: 4 }), ` scale(${k})`);
  const flakon = (x, y, renk, k = 1) => g(x, y, yol('M-9 -32H9V-24H-9Z', { f: mix('muted', 60), s: 'muted' }) + yol('M-7 -24H7V-17Q18 -13 18 -2V26Q18 32 12 32H-12Q-18 32 -18 26V-2Q-18 -13 -7 -17Z', { f: mix('muted', 8), s: 'muted', w: 1.8 }) + yol('M-15.500 6H15.500V25Q15.500 29.500 11 29.500H-11Q-15.500 29.500 -15.500 25Z', { f: mix(renk, 60) }), ` scale(${k})`);

  /* ---------- eksen ---------- */
  function eks(S, o) {
    const X = (v) => o.x + (v - o.xr[0]) / (o.xr[1] - o.xr[0]) * o.w, Y = (v) => o.y + o.h - (v - o.yr[0]) / (o.yr[1] - o.yr[0]) * o.h;
    const ik = (v) => (Array.isArray(v) ? v : [v, String(v).replace('.', ',')]);
    let s = '';
    (o.xt || []).map(ik).forEach(([v, a]) => { s += yol(`M${n1(X(v))} ${o.y}V${o.y + o.h}`, { s: 'line', w: 1 }) + S.t(X(v), o.y + o.h + 18, a, { a: 'middle', c: 'k m' }); });
    (o.yt || []).map(ik).forEach(([v, a]) => { s += yol(`M${o.x} ${n1(Y(v))}H${o.x + o.w}`, { s: 'line', w: 1 }) + S.t(o.x - 7, Y(v) + 5, a, { a: 'end', c: 'k m' }); });
    s += yol(`M${o.x} ${o.y}V${o.y + o.h}H${o.x + o.w}`, { s: 'muted', w: 1.6 });
    if (o.xad) s += S.t(o.x + o.w / 2, o.y + o.h + (o.xt && o.xt.length ? 38 : 20), o.xad, { a: 'middle', c: 'k' });
    if (o.yad) s += S.t(o.yx ?? 14, o.y + o.h / 2, o.yad, { a: 'middle', c: 'k', r: -90 });
    const egri = (f, q = {}) => { const P = [], a = q.a ?? o.xr[0], b = q.b ?? o.xr[1]; for (let i = 0; i <= 150; i++) { const v = ara(a, b, i / 150); P.push([X(v), Y(kis(f(v), o.yr[0], o.yr[1]))]); } return yol(D(P), { s: q.renk || 'accent', w: q.w || 3, k: q.k, o: q.o }); };
    return { X, Y, s, egri };
  }

  /* ---------- çok anahtarlı sahne: birden çok seçenek grubu, açma düğmesi, kaydırıcı, yumuşak geçiş ---------- */
  function model(el, cfg) {
    el.classList.add('sk', 'kl39b-m');
    const p = { ...cfg.p }, bas = {};
    const bic = (v, k) => (+v).toFixed(k.ond || 0).replace('.', ',') + (k.birim ? ' ' + k.birim : '');
    const har = !!cfg.hareket && !RM;
    let t = 0, oyn = har, q = null;
    el.innerHTML = `<div class="sk-ust">${(cfg.sec || []).map((s) => `<div class="kl39b-sg">${s.ad ? `<span>${s.ad}</span>` : ''}<div class="seg" role="group" aria-label="${s.ad || cfg.baslik}">${s.liste.map(([d, a]) => `<button type="button" data-kg="${s.id}" data-kd="${d}">${a}</button>`).join('')}</div></div>`).join('')}</div><div class="sk-svgw"></div><div class="sk-alt">`
      + (cfg.param ? `<div class="sk-param">${cfg.param.map((k) => `<label class="sk-rng"><span>${k.ad}: <b data-ko="${k.id}"></b></span><input type="range" min="${k.min}" max="${k.max}" step="${k.adim || 1}" data-kp="${k.id}" aria-label="${k.ad}"></label>`).join('')}</div>` : '')
      + `<div class="btn-row">${(cfg.ac || []).map((a) => `<button type="button" class="btn ghost" data-ka="${a.id}">${a.ad}</button>`).join('')}${har ? '<button type="button" class="btn ghost" data-koyn></button><button type="button" class="btn ghost" data-kbas>↺ Reiniciar</button>' : ''}</div></div>`;
    const viz = el.closest('.viz'), cap = viz && viz.querySelector('.viz-cap');
    const senk = () => {
      el.querySelectorAll('[data-kg]').forEach((b) => b.setAttribute('aria-pressed', p[b.dataset.kg] === b.dataset.kd));
      el.querySelectorAll('[data-ka]').forEach((b) => { const a = cfg.ac.find((z) => z.id === b.dataset.ka); b.hidden = !!a.goster && !a.goster(p); b.setAttribute('aria-pressed', !!p[a.id]); });
      (cfg.param || []).forEach((k) => { el.querySelector(`[data-ko="${k.id}"]`).textContent = bic(p[k.id], k); const i = el.querySelector(`[data-kp="${k.id}"]`); if (+i.value !== p[k.id]) i.value = p[k.id]; });
      const o = el.querySelector('[data-koyn]'); if (o) { o.textContent = oyn ? '❚❚ Pausar' : '▶ Reproducir'; o.setAttribute('aria-pressed', oyn); }
      if (cap) { const m = cfg.metin(p); cap.innerHTML = REF ? REF(m) : m; }
    };
    const ciz = () => {
      const dar = el.clientWidth > 0 && el.clientWidth < 560, [w, h] = dar ? cfg.vbDar : cfg.vb, S = SEKIL.yardim(dar);
      S.w = w; S.h = h; S.gec = (id = '_') => (RM ? 99 : t - (bas[id] || 0));
      el.querySelector('.sk-svgw').innerHTML = `<svg viewBox="0 0 ${w} ${h}" class="sk-svg" role="img" aria-label="${cfg.baslik}">${cfg.ciz(S, RM ? 0.35 : t, p, q || {})}</svg>`;
    };
    const hedef = () => (cfg.hedef ? cfg.hedef(p) : {});
    const yenile = (id) => { bas._ = t; if (id) bas[id] = oyn ? t : t - 99; if (!oyn) bas._ = t - 99; if (cfg.degis) cfg.degis(p, id); if (!oyn || !q) q = hedef(); senk(); ciz(); };
    el.addEventListener('input', (e) => { const k = e.target.dataset.kp; if (!k) return; p[k] = +e.target.value; yenile(k); });
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
      if (d.kg) { p[d.kg] = d.kd; yenile(d.kg); } else if (d.ka) { p[d.ka] = !p[d.ka]; yenile(d.ka); }
      else if ('koyn' in d) { oyn = !oyn; senk(); ciz(); } else if ('kbas' in d) { oyn = true; t = 0; Object.keys(bas).forEach((k) => { bas[k] = t; }); yenile(); }
    });
    const dur = har ? ticker(el, (dt) => { if (!oyn) return; t += dt; const h = hedef(); Object.keys(h).forEach((k) => { q[k] += (h[k] - q[k]) * min(1, dt * 3.5); }); ciz(); }) : () => {};
    let son = null; const ro = new ResizeObserver(() => { const d = el.clientWidth < 560; if (d !== son) { son = d; ciz(); } }); ro.observe(el);
    yenile();
    return () => { dur(); ro.disconnect(); };
  }

  /* ---------- 1 · nakil nedenleri ---------- */
  const TANI = [
    ['hcv', 'VHC', 'basic', [1500, 1530, 1480, 1415, 1520, 1530, 1450, 1540, 1580, 1640, 1480, 1280]],
    ['alk', 'Hepatopatía alcohólica', 'crit', [1230, 1210, 1160, 980, 955, 965, 1010, 985, 1090, 1200, 1370, 1760]],
    ['dig', 'Otras / desconocidas', 'accent', [1880, 1890, 1850, 1770, 1750, 1740, 1690, 1690, 1770, 1825, 2020, 2520]],
    ['hcc', 'Carcinoma hepatocelular', 'clin', [600, 795, 815, 1120, 1060, 1035, 1120, 1095, 1010, 1070, 1120, 1060]],
    ['kol', 'Colestásica', 'warn', [770, 820, 810, 750, 730, 755, 770, 715, 730, 735, 860, 940]],
    ['aky', 'Insuficiencia aguda', 'muted', [450, 375, 375, 330, 300, 310, 300, 270, 300, 280, 265, 280]]];
  VIZ.kl39b_trend = (el) => model(el, { baslik: 'Número de trasplantes hepáticos en EE. UU. según el diagnóstico', vb: [640, 350], vbDar: [360, 420], p: { tani: 'hep', yil: 2016 },
    sec: [{ id: 'tani', ad: '', liste: [['hep', 'Todos'], ['hcv', 'VHC'], ['alk', 'Alcohólica'], ['dig', 'Otras'], ['hcc', 'CHC'], ['kol', 'Colestásica'], ['aky', 'Insuficiencia aguda']] }],
    param: [{ id: 'yil', ad: 'Año', min: 2005, max: 2016 }],
    ciz: (S, t, p) => {
      const E = eks(S, { x: 56, y: 16, w: S.dar ? 290 : 400, h: 270, xr: [2005, 2016], yr: [0, 3000], xt: [2008, 2012, 2016], yt: [0, 1000, 2000, 3000], xad: 'Año', yad: 'N.º de trasplantes' });
      let s = E.s + yol(`M${n1(E.X(p.yil))} 16V286`, { s: 'ink', w: 1.5, k: true });
      const i = p.yil - 2005, sira = TANI.map((z) => [z, E.Y(z[3][11])]).sort((a, b) => a[1] - b[1]);
      let on = -99;
      sira.forEach(([z, y]) => {
        const sec = p.tani === z[0], soluk = p.tani !== 'hep' && !sec, P = z[3].map((v, k) => [E.X(2005 + k), E.Y(v)]);
        s += yol(D(P), { s: z[2], w: sec ? 5 : 2.6, o: soluk ? 0.22 : 1 }) + el2(P[i][0], P[i][1], sec ? 7 : 4.5, sec ? 7 : 4.5, { f: z[2], s: 'paper', w: 1.5, o: soluk ? 0.25 : 1 });
        if (!S.dar) { const yy = max(y, on + 18); on = yy; s += yol(`M460 ${n1(y)}L472 ${n1(yy)}`, { s: z[2], w: 1.2, o: soluk ? 0.3 : 1 }) + `<g style="opacity:${soluk ? 0.45 : 1}">${S.t(476, yy + 5, z[1], { c: sec ? 'k b' : 'k', renk: z[2] })}</g>`; }
        if (sec) { const u = kis(P[i][0], 90, S.dar ? 310 : 420); s += S.rozet(u, P[i][1] - 24, '≈ ' + z[3][i], { dolgu: 'paper', renk: z[2], yazi: z[2] }); }
      });
      if (S.dar) TANI.forEach((z, k) => { const x = k % 2 ? 190 : 20, y = 346 + floor(k / 2) * 24, so = p.tani !== 'hep' && p.tani !== z[0]; s += `<g style="opacity:${so ? 0.45 : 1}">${yol(`M${x} ${y}h16`, { s: z[2], w: 4 })}${S.t(x + 22, y + 5, z[0] === 'hcc' ? 'Carcinoma hepatocel.' : z[1], { c: 'k' })}</g>`; });
      return s;
    },
    metin: (p) => {
      const i = p.yil - 2005, z = TANI.find((v) => v[0] === p.tani), ek = { hcv: ` El tratamiento antiviral redujo los trasplantes por VHC ${K(413)}.`, dig: ` Este grupo incluye la EHGNA ${K(413)}.` };
      if (z) return `<b>${p.yil}, ${z[1]}:</b> ≈ ${z[3][i]} trasplantes ${K(414)}.${ek[z[0]] || ''}`;
      if (p.yil === 2016) return `<b>2016:</b> Proporciones en los trasplantes de adultos: otras 31%, alcohólica 24%, VHC 18%, carcinoma hepatocelular 14%, colestásica 9%, insuficiencia aguda 3% ${K(413)}.`;
      return `<b>${p.yil}:</b> ${TANI.map((v) => `${v[1]} ≈ ${v[3][i]}`).join(', ')} ${K(414)}.`;
    } });

  /* ---------- 2 · hiperdinamik dolaşım ---------- */
  const PV = [[214, 292], [196, 262], [170, 244], [140, 222], [112, 196]];
  VIZ.kl39b_hiperdinamik = (el) => model(el, { baslik: 'Acumulación esplácnica y circulación hiperdinámica en la cirrosis', vb: [640, 350], vbDar: [360, 694], hareket: true, p: { d: 's' },
    sec: [{ id: 'd', ad: '', liste: [['n', 'Sano'], ['s', 'Cirrosis'], ['v', 'Cirrosis + vasopresor']] }],
    hedef: (p) => ({ n: { sp: 8, pv: 11, kol: 0, sir: 0, debi: 0.42, bas: 0.6, svr: 0.6, no: 0, hiz: 1 }, s: { sp: 18, pv: 17, kol: 8, sir: 1, debi: 0.86, bas: 0.25, svr: 0.18, no: 1, hiz: 1.7 }, v: { sp: 15, pv: 16, kol: 7, sir: 1, debi: 0.82, bas: 0.36, svr: 0.28, no: 1, hiz: 1.6 } }[p.d]),
    ciz: (S, t, p, q) => {
      const ao = [[168, 44], [172, 16], [204, 8], [232, 26], [234, 80], [234, 180], [234, 335]], sa = [[234, 196], [262, 204], [284, 232], [290, 262]], vci = [[112, 88], [104, 130], [102, 200], [102, 335]], hv = [[70, 168], [88, 152], [103, 140]];
      const bag = [[[290, 258], [262, 268], [240, 286]], [[290, 258], [300, 284], [280, 312]], [[290, 258], [318, 272], [330, 300]]], tv = [[[240, 286], [226, 292], [214, 292]], [[280, 312], [246, 318], [214, 292]], [[330, 300], [300, 330], [240, 322], [214, 292]]];
      const kol = [[188, 254], [170, 268], [160, 256], [146, 270], [134, 258], [118, 272], [103, 264]];
      const hz = q.hiz || 1;
      let s = damar([[vci, 18]], 'basic') + karaciger(8, 132, 1.12, { siroz: q.sir })
        + damar([[hv, 8], [[[128, 160], [112, 148], [103, 140]], 7]], 'basic') + damar([[PV, q.pv], [[[140, 222], [110, 214], [74, 206]], q.pv * 0.6 * (1 - q.sir * 0.6)], [[[112, 196], [96, 180], [66, 182]], q.pv * 0.5 * (1 - q.sir * 0.6)]], 'basic', { duvar: 'accent' });
      s += bagirsak(252, 250, 1.08) + damar(tv.map((v) => [v, q.sp * 0.62]), 'basic', { duvar: 'accent' }) + damar([[ao, 20], [sa, q.sp]].concat(bag.map((v) => [v, q.sp * 0.55])), 'crit')
        + damar([[kol, q.kol]], 'basic') + kalp(76, 2, 0.92, t, { hiz: hz, guc: p.d === 'n' ? 0.03 : 0.055 });
      s += akis(S, ao, t, { renk: 'crit', n: 8, hiz: 0.13 * hz, r: 4 }) + akis(S, sa, t, { renk: 'crit', n: p.d === 'n' ? 2 : 5, hiz: 0.3, r: 3.5 });
      bag.forEach((v, i) => { s += akis(S, v, t + i, { renk: 'crit', n: p.d === 'n' ? 1 : 4, hiz: p.d === 'n' ? 0.5 : 0.16, r: 3 }) + akis(S, tv[i], t + i * 0.7, { renk: 'basic', n: p.d === 'n' ? 1 : 5, hiz: p.d === 'n' ? 0.5 : 0.14, r: 3.4 }); });
      s += akis(S, PV, t, { renk: 'basic', n: p.d === 'n' ? 4 : 5, hiz: p.d === 'n' ? 0.35 : 0.12, r: 3.6 }) + akis(S, vci, t, { renk: 'basic', n: 6, hiz: 0.16 * hz, ters: true, r: 4 });
      if (q.kol > 3) s += akis(S, kol, t, { renk: 'basic', n: 4, hiz: 0.3, r: 3 });
      s += S.t(10, 24, 'Corazón', { c: 'k b' }) + S.t(248, 62, 'Aorta', { c: 'k b' }) + S.t(10, 128, 'Hígado', { c: 'k b' }) + S.t(6, 326, ['VCI', ''], { c: 'k b' }) + S.t(150, 212, 'Vena porta', { c: 'k b' }) + S.t(272, 168, ['Vasos', 'esplácnicos'], { c: 'k b' });
      if (q.kol > 3) s += S.t(114, 296, 'Colateral', { c: 'k b', renk: 'basic' });
      const r = 30 + q.sp * 1.6, dv = 15 - q.sp * 0.5, cy = 224;
      let P = ibre(S, 42, 46, 'Gasto', q.debi, 'accent') + ibre(S, 128, 46, 'Presión', q.bas, 'crit') + ibre(S, 214, 46, 'RVS', q.svr, 'clin')
        + S.t(128, 108, 'Corte transversal de una arteriola esplácnica', { a: 'middle', c: 'k b' }) + el2(128, cy, r + dv + 10, r + dv + 10, { f: mix('crit', 12), s: mix('crit', 35) }) + el2(128, cy, r + dv, r + dv, { f: mix('crit', 55), s: 'crit' });
      for (let i = 0; i < 14; i++) { const a = i / 14 * 2 * PI; P += `<g transform="translate(${n1(128 + cos(a) * (r + dv / 2))} ${n1(cy + sin(a) * (r + dv / 2))}) rotate(${n1(a * 180 / PI + 90)})">${el2(0, 0, 9, max(1.6, dv * 0.26), { f: mix('crit', 80, 'ink'), o: 0.55 })}</g>`; }
      P += el2(128, cy, r, r, { f: mix('crit', 16), s: mix('crit', 80), w: 2 });
      for (let i = 0; i < 7; i++) { const a = i * 0.9 + (RM ? 0 : t * 0.3), rr = (i % 3) * r * 0.28 + 5; P += alyuvar(128 + cos(a) * rr, cy + sin(a) * rr, 7, 0.95); }
      if (q.no > 0.3) { for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI + 0.2, u = RM ? 0.5 : (t * 0.5 + i * 0.37) % 1; P += el2(128 + cos(a) * (r - 4 + u * (dv + 8)), cy + sin(a) * (r - 4 + u * (dv + 8)), 3.6, 3.6, { f: 'ok', s: 'paper', w: 1, o: 1 - u * 0.5 }); } P += el2(50, 328, 4.5, 4.5, { f: 'ok' }) + S.t(60, 333, 'Óxido nítrico: pared relajada', { c: 'k' }); }
      else P += S.t(128, 333, 'Tono de la pared conservado', { a: 'middle', c: 'k' });
      return s + (S.dar ? yol('M10 346H350', { s: 'line', w: 1 }) + g(52, 352, P) : g(376, 0, P));
    },
    metin: (p) => ({ n: `<b>Sano.</b> El tono de los vasos esplácnicos se conserva; la resistencia al flujo portal es menor que en la cirrosis ${K('414–415')}. Pase a la cirrosis: ¿dónde se acumula la sangre?`, s: `<b>Cirrosis.</b> La hipertensión portal aumenta el óxido nítrico y otros vasodilatadores; la sangre se acumula en el lecho esplácnico y el volumen eficaz disminuye ${K(415)}. El gasto es alto y la RVS baja; la presión sistólica puede ser &lt; 100 mmHg ${K(414)}.`, v: `<b>Vasopresor.</b> El calibre solo disminuye en parte: la respuesta al estímulo simpático es débil y se necesitan dosis cada vez mayores ${K(415)}.` }[p.d]) });

  /* ---------- 3 · HPS ---------- */
  VIZ.kl39b_hps = (el) => model(el, { baslik: 'Desajuste entre difusión y perfusión en el síndrome hepatopulmonar', vb: [640, 340], vbDar: [360, 512], hareket: true, p: { d: 'i', poz: 'y', kab: false },
    sec: [{ id: 'd', ad: '', liste: [['n', 'Normal'], ['i', 'DVIP'], ['o', 'DVIP + oxígeno']] }, { id: 'poz', ad: 'Paciente', liste: [['y', 'En decúbito'], ['a', 'De pie']] }],
    ac: [{ id: 'kab', ad: 'Inyectar microburbujas' }],
    hedef: (p) => ({ cap: p.d === 'n' ? 32 : 122, o2: p.d === 'o' ? 1 : 0, ay: p.poz === 'a' ? 1 : 0 }),
    ciz: (S, t, p, q) => {
      const W = S.dar ? 360 : 470, cy = 168, r = q.cap / 2, ust = cy - r - 7, alt = cy + r + 7, nS = 3, sw = W / nS;
      let s = `<svg x="0" y="0" width="${W}" height="336" overflow="hidden"><rect x="0" y="0" width="${W}" height="336" style="fill:${mix('crit', 9)}"/>`;
      for (let i = 0; i < nS; i++) { const x = i * sw + 5, w = sw - 10;
        s += yol(`M${x} 0V${n1(ust - 26)}Q${x} ${n1(ust)} ${x + 28} ${n1(ust)}H${x + w - 28}Q${x + w} ${n1(ust)} ${x + w} ${n1(ust - 26)}V0`, { f: mix('accent', 7), s: mix('crit', 60), w: 2.4 }) + yol(`M${x} 336V${n1(alt + 26)}Q${x} ${n1(alt)} ${x + 28} ${n1(alt)}H${x + w - 28}Q${x + w} ${n1(alt)} ${x + w} ${n1(alt + 26)}V336`, { f: mix('accent', 7), s: mix('crit', 60), w: 2.4 });
        s += el2(x + w * 0.2, ust - 1, 8, 3.2, { f: mix('crit', 70) }) + el2(x + w * 0.75, alt + 1, 8, 3.2, { f: mix('crit', 70) }); }
      const nO = q.o2 > 0.5 ? 30 : 12;
      for (let i = 0; i < nO; i++) { const x = (i * 97 + 31) % (W - 20) + 10, b = (i * 53) % 100 / 100, j = RM ? 0 : sin(t * 1.6 + i * 2) * 4; s += el2(x + j, 34 + b * (ust - 52), 3.4, 3.4, { f: 'crit', s: 'paper', w: 1 }) + el2(x - j, alt + 18 + b * (290 - alt), 3.4, 3.4, { f: 'crit', s: 'paper', w: 1 }); }
      s += `<rect x="0" y="${n1(cy - r)}" width="${W}" height="${n1(q.cap)}" style="fill:${mix('basic', 12)}"/>` + yol(`M0 ${n1(cy - r)}H${W}M0 ${n1(cy + r)}H${W}`, { s: mix('crit', 75), w: 3.2 });
      const nor = q.cap < 60, rows = nor ? [0] : [-2, -1, 0, 1, 2], ad = nor ? 52 : 44, hz = nor ? 34 : 62, say = Math.ceil(W / ad) + 1;
      rows.forEach((o) => { for (let i = 0; i < say; i++) {
        let x = ((i + (o % 2 ? 0.5 : 0)) * ad + (RM ? 10 : t * hz)) % (say * ad) - ad / 2; if (x > W + 14) continue;
        const u = x / W, yk = nor ? 1 : abs(o) === 2 ? 1 : abs(o) === 1 ? ara(0.62, 0.16, q.ay) : 0.06, sat = yum(0.08, nor ? 0.4 : 0.6, u) * ara(yk, max(yk, 0.92), q.o2);
        s += alyuvar(x, cy + (nor ? 0 : o * (q.cap / 5.1)), nor ? 13 : 12, sat);
      } });
      const gec = p.kab ? S.gec('kab') : 0, sik = 1 + floor(gec / 0.9);
      if (p.kab) for (let i = 0; i < 9; i++) {
        let x, y; if (nor) { x = min(22, gec * 60 - i * 6); y = cy - 10 + (i * 7) % 21; if (x < 0) continue; x -= (i % 3) * 7; } else { x = RM ? 40 + i * 46 : ((gec * 85 - i * 52) % (W + 60)); if (x < 0) continue; y = cy - 46 + (i * 37) % 92; }
        s += el2(x, y, 6, 6, { f: 'paper', s: 'ink', w: 2 }) + el2(x - 2, y - 2, 1.6, 1.6, { f: 'ink', o: 0.5 }); }
      s += '</svg>' + S.rozet(44, 18, 'Alvéolo', { dolgu: 'paper', renk: 'line', yazi: 'ink' }) + S.rozet(W - 48, 18, 'sin escala', { dolgu: 'paper', renk: 'line', yazi: 'muted' });
      const ox = W - 24; s += yol(`M${ox} ${n1(cy - r + 2)}V${n1(cy + r - 2)}M${ox - 5} ${n1(cy - r + 2)}h10M${ox - 5} ${n1(cy + r - 2)}h10`, { s: 'ink', w: 2.2 }) + S.rozet(W - 64, 314, nor ? '8–15 µm' : '50–500 µm', { dolgu: 'paper', renk: 'ink', yazi: 'ink', w: 100 }) + yol(`M${ox} ${n1(cy + r)}V300`, { s: 'ink', w: 1.2, k: '3 3' });
      s += S.rozet(54, 314, 'Flujo sanguíneo →', { dolgu: 'paper', renk: 'line', yazi: 'ink', w: 98 });
      /* yan bölme: akciğer + kontrast eko */
      const eko = () => { const uc = 'M75 6L8 118A128 128 0 0 0 142 118Z'; let z = yol(uc, { f: EKRAN, s: 'muted' }) + yol('M75 34C50 50 36 78 40 112C62 122 90 122 112 112C114 78 100 50 75 34Z', { s: 'rgb(190 205 210)', w: 3, o: 0.75 }) + yol('M75 36V116M42 82L70 84M80 84L110 82', { s: 'rgb(190 205 210)', w: 2.6, o: 0.75 });
        if (p.kab) { for (let i = 0; i < 26; i++) { const a = (i * 31) % 27, b = (i * 47) % 68; z += el2(68 - a * (0.35 + b / 110), 44 + b + (RM ? 0 : sin(t * 5 + i) * 1.5), 1.9, 1.9, { f: 'white', o: 0.9 }); }
          if (!nor && sik > 3) for (let i = 0; i < min(22, (sik - 3) * 6); i++) { const a = (i * 29) % 27, b = (i * 41) % 66; z += el2(82 + a * (0.35 + b / 110), 46 + b + (RM ? 0 : sin(t * 5 + i) * 1.5), 1.9, 1.9, { f: 'white', o: 0.9 }); } }
        return z + S.t(38, 146, 'Derecho', { a: 'middle', c: 'k' }) + S.t(112, 146, 'Corazón izquierdo', { a: 'middle', c: 'k' }); };
      const sT = !p.kab ? 'Eco con contraste' : nor ? 'Retenidas en los capilares' : sik > 3 ? 'Izq.: > 3 ciclos' : `${min(3, max(1, sik))}.º ciclo`;
      const ak = akciger(S, 75, 34, 1.12, q.ay) + S.t(75, 162, q.ay > 0.5 ? 'Flujo en la base' : 'Flujo disperso', { a: 'middle', c: 'k b' });
      const ek = eko() + S.t(75, 166, sT, { a: 'middle', c: 'k b', renk: p.kab && !nor && sik > 3 ? 'crit' : 'ink' });
      return s + (S.dar ? g(15, 336, ak) + g(195, 334, ek) : g(480, 0, ak) + g(480, 170, ek));
    },
    metin: (p) => {
      const a = p.kab ? (p.d === 'n' ? ` Las microburbujas quedan retenidas en el lecho capilar; no pasan a la izquierda ${K(415)}.` : ` Las microburbujas atraviesan el vaso dilatado y aparecen en la aurícula izquierda <b>después de tres ciclos cardiacos</b> ${K(415)}.`) : '';
      if (p.d === 'n') return `<b>Normal.</b> En el esquema, los eritrocitos pasan cerca de la pared alveolar y se oxigenan ${K(415)}.` + a;
      const b = p.poz === 'a' ? ` De pie, el flujo se desplaza hacia las bases, donde la DVIP es más intensa: ortodeoxia ${K(415)}.` : '';
      return (p.d === 'i' ? `<b>DVIP.</b> En el vaso dilatado, la sangre que circula a gran velocidad por el centro no se oxigena lo suficiente; se produce un cortocircuito funcional ${K(415)}.` : `<b>DVIP + oxígeno.</b> Con oxígeno suplementario, la hipoxemia suele corregirse ${K(415)}.`) + b + a;
    } });

  /* ---------- 4 · PVR ---------- */
  const HASTA = { 1: [35, 15, 5, 'Hipertensión pulmonar primaria'], 2: [35, 15, 10, 'Circulación hiperdinámica'], 3: [35, 25, 5, 'Sobrecarga de volumen'], 4: [35, 25, 10, 'Circulación hiperdinámica + sobrecarga de volumen'] };
  VIZ.kl39b_pvr = (el) => model(el, { baslik: 'Gradiente transpulmonar, gasto y resistencia vascular pulmonar', vb: [640, 360], vbDar: [360, 548], hareket: true, p: { h: '1', pab: 35, kama: 15, debi: 5 },
    sec: [{ id: 'h', ad: 'Paciente', liste: [['1', '1'], ['2', '2'], ['3', '3'], ['4', '4']] }],
    param: [{ id: 'pab', ad: 'PAPm', min: 15, max: 60, birim: 'mmHg' }, { id: 'kama', ad: 'P. de enclav.', min: 5, max: 30, birim: 'mmHg' }, { id: 'debi', ad: 'Gasto cardiaco', min: 3, max: 12, adim: 0.5, ond: 1, birim: 'L/min' }],
    degis: (p, id) => { if (id === 'h') [p.pab, p.kama, p.debi] = HASTA[p.h]; else if (id) { p.h = ''; if (p.kama > p.pab - 1) { if (id === 'pab') p.kama = p.pab - 1; else p.pab = p.kama + 1; } } },
    hedef: (p) => ({ pvr: 80 * (p.pab - p.kama) / p.debi, gr: p.pab - p.kama, debi: p.debi, kama: p.kama }),
    ciz: (S, t, p, q) => {
      const E = eks(S, { x: 52, y: 14, w: S.dar ? 258 : 296, h: 284, xr: [3, 12], yr: [0, 60], xt: [3, 6, 9, 12], yt: [0, 20, 40, 60], xad: 'Gasto cardiaco (L/min)', yad: 'Gradiente transpulmonar (mmHg)' });
      let s = yol(`M${E.X(3)} ${E.Y(9)}L${E.X(12)} ${E.Y(36)}V${E.Y(60)}H${E.X(3)}Z`, { f: mix('crit', 13) }) + E.s;
      [80, 160, 240, 320, 400].forEach((v) => { const k = v === 240; s += yol(`M${E.X(3)} ${n1(E.Y(v * 3 / 80))}L${E.X(12)} ${n1(E.Y(v * 12 / 80))}`, { s: k ? 'crit' : 'muted', w: k ? 3 : 1.3, k: k, o: k ? 1 : 0.7 }) + S.t(E.X(12) + 5, E.Y(v * 12 / 80) + 5, v, { c: k ? 'k b' : 'k', renk: k ? 'crit' : 'muted' }); });
      s += yol(`M${E.X(3)} ${n1(E.Y(12))}H${E.X(12)}`, { s: 'clin', w: 1.6, k: '3 4' }) + S.t(E.X(12) - 4, E.Y(12) - 6, 'criterio de gradiente 12', { a: 'end', c: 'k', renk: 'clin' }) + S.t(E.X(3) + 10, E.Y(56) + 4, 'RVP > 240: criterio de K8', { c: 'k b', renk: 'crit' });
      const px = E.X(q.debi), py = E.Y(q.gr); s += yol(`M${n1(px)} ${n1(py)}V${E.Y(0)}M${n1(px)} ${n1(py)}H${E.X(3)}`, { s: 'accent', w: 1.4, k: '3 3' }) + el2(px, py, 9, 9, { f: q.pvr > 240 ? 'crit' : 'accent', s: 'paper', w: 2.5 });
      /* sağ ventrikül → arteriyol → sol atriyum */
      const dar = kis(34 - (q.pvr - 60) * 0.085, 6, 34), hat = [[62, 92], [100, 74], [140, 74], [180, 92]], la = 24 + (q.kama - 5) * 0.8, hz = q.debi / 22;
      let P = yol('M2 62C-2 100 16 144 50 152C70 146 76 118 72 98L70 62C50 50 18 48 2 62Z', { f: mix('crit', 50), s: mix('crit', 80, 'ink'), w: 2 }) + yol('M12 70C10 100 24 132 48 140C62 132 66 112 62 96L60 70C46 62 24 60 12 70Z', { f: mix('basic', 45), s: 'basic' });
      P += boru(hat, (u) => ara(34, dar, yum(0.15, 0.4, u) * (1 - yum(0.62, 0.9, u))), 'basic', 5);
      P += el2(212, 98, la + 7, la * 0.86 + 7, { f: mix('crit', 50), s: mix('crit', 80, 'ink'), w: 2 }) + el2(212, 98, la, la * 0.86, { f: mix('crit', 26), s: 'crit' });
      P += S.akis(eg([[36, 110], [56, 94], [100, 74], [140, 74], [184, 94], [214, 100]]), RM ? 0 : t, { renk: 'basic', n: 7, hiz: hz, r: min(4.5, dar / 2) });
      P += S.t(36, 172, ['Ventrículo', 'derecho'], { a: 'middle', c: 'k' }) + S.t(120, 36, 'Arteriola pulmonar', { a: 'middle', c: 'k b' }) + S.t(212, 172, ['Aurícula izquierda'], { a: 'middle', c: 'k' });
      const pv = 80 * (p.pab - p.kama) / p.debi, B = `${S.t(125, 232, String(Math.round(pv)), { a: 'middle', c: 'b kl39b-b', renk: pv > 240 ? 'crit' : 'accent' })}${S.t(125, 254, 'dyn·s·cm⁻⁵', { a: 'middle', c: 'k' })}${S.t(125, 276, `${(pv / 80).toFixed(1).replace('.', ',')} unidades Wood`, { a: 'middle', c: 'k' })}${S.t(125, 298, `Gradiente ${p.pab - p.kama} mmHg`, { a: 'middle', c: 'k' })}`;
      return s + (S.dar ? g(4, 350, P.replace(/<text[^>]*>.*?Pulmoner arteriyol.*?<\/text>/, '')) + g(0, 0, S.t(304, 392, String(Math.round(pv)), { a: 'middle', c: 'b kl39b-b', renk: pv > 240 ? 'crit' : 'accent' }) + S.t(304, 412, 'dyn·s·cm⁻⁵', { a: 'middle', c: 'k' }) + S.t(304, 434, [`${(pv / 80).toFixed(1).replace('.', ',')} Wood`], { a: 'middle', c: 'k' }) + S.t(304, 456, `Grad. ${p.pab - p.kama}`, { a: 'middle', c: 'k' })) : g(386, 6, P + B));
    },
    metin: (p) => {
      const gr = p.pab - p.kama, v = 80 * gr / p.debi, o3 = p.kama < 15 || gr > 12;
      let y = v > 240 ? 'Se cumple el criterio de resistencia de K8' : p.h === '3' ? 'El llenado eleva la presión' : p.h === '2' ? 'El gasto aumenta la presión' : 'No se cumple el criterio de resistencia de K8';
      if (p.h === '4') y = 'El llenado y el gasto aumentan la presión';
      if (p.pab < 25) return `<b>RVP = 80 × ${gr} / ${String(p.debi).replace('.', ',')} = ${Math.round(v)} dyn·s·cm⁻⁵ ${K(416)}.</b> La PAPm es inferior a 25 mmHg: en reposo no se cumple el criterio de presión ${K(415)}.`;
      return `${p.h ? `<b>Paciente ${p.h}: ${HASTA[p.h][3]}.</b> ` : ''}<b>${y}.</b> RVP = 80 × ${gr} / ${String(p.debi).replace('.', ',')} = ${Math.round(v)} dyn·s·cm⁻⁵ ${K(416)}.${p.h === '1' ? ` El diagnóstico de HTPP exige además demostrar la hipertensión portal y descartar otras causas ${K(415)}.` : ''}${v > 240 && !o3 ? ` En cambio, no se cumplen los criterios de enclavamiento ni de gradiente ${K('415–416')}.` : ''}`;
    } });

  /* ---------- 5 · PPHT algoritması ---------- */
  const karar = (S, soru, hy, ev, vurgu = 'crit') => {
    let s = yol('M180 8L352 66L180 124L8 66Z', { f: 'accent-soft', s: 'accent', w: 2.4 }) + S.t(180, 71 - (soru.length - 1) * 9, soru, { a: 'middle', c: 'b', lh: 18 });
    s += S.ok([[84, 94], [84, 164]], { renk: 'muted', w: 2.4 }) + S.ok([[276, 94], [276, 164]], { renk: vurgu, w: 2.8 }) + S.t(76, 138, 'No', { a: 'end', c: 'k b', renk: 'muted' }) + S.t(286, 138, 'Sí', { c: 'k b', renk: vurgu });
    return s + S.kutu(6, 168, 164, 66, { renk: 'muted', yazi: hy, yc: 'k', r: 33 }) + S.kutu(190, 168, 164, 66, { renk: vurgu, dolgu: vurgu + '-soft', yazi: ev, yc: 'k b', r: 33, w: 2.2 });
  };
  const yerles = (S, res, ak) => (S.dar ? g(50, 2, res) + g(0, 232, ak) : g(0, 20, res) + g(272, 40, ak));
  VIZ.kl39b_ppht = (el) => SEKIL.adim(el, { baslik: 'Diagnóstico de HTPP y candidatura a trasplante en K8', vb: [640, 300], vbDar: [360, 480], hareket: true, oto: false, adimlar: [
    { ad: 'Eco', metin: `La ecocardiografía transtorácica bidimensional estima la presión sistólica del ventrículo derecho a partir del chorro de regurgitación tricuspídea; su sensibilidad es del 97% y su especificidad del 77% en la HTPP moderada–grave ${K(416)}.`, ciz: (S, t) => {
      const a = RM ? 1 : 0.55 + 0.45 * abs(sin(t * 2.4));
      let r = yol('M130 22L22 190A190 190 0 0 0 238 190Z', { f: EKRAN, s: 'muted' }) + yol('M110 0H150V14L140 26H120L110 14Z', { f: mix('muted', 40), s: 'ink' });
      r += yol('M130 62C86 78 58 120 62 182C104 200 156 200 198 182C202 120 174 78 130 62Z', { s: 'rgb(190 205 210)', w: 5, o: 0.8 }) + yol('M130 64V194M66 132L92 140M124 138L108 141M136 138L152 141M194 132L168 140', { s: 'rgb(190 205 210)', w: 3.6, o: 0.85 });
      r += yol('M96 136H110L118 180Q100 192 84 178Z', { f: mix('basic', 80, 'accent'), o: a }) + yol('M100 140H107L110 170Q100 178 92 168Z', { f: 'warn', o: a }) + `<text x="96" y="112" text-anchor="middle" class="sk-t sk-k" style="fill:white">VD</text><text x="90" y="203" text-anchor="middle" class="sk-t sk-k" style="fill:white">AD</text>`;
      return yerles(S, r, karar(S, ['¿Presión sistólica del', 'ventrículo derecho elevada?'], ['Sigue la evaluación', 'para trasplante'], ['Cateterismo', 'cardiaco derecho']));
    } },
    { ad: 'Catéter cardiaco derecho', metin: `El catéter confirma la presión elevada y permite calcular la RVP. Junto con una RVP &gt; 240 dyn·s·cm⁻⁵ (3 unidades Wood), se exige hipertensión portal y se comprueba si se cumplen los criterios de PAPm y de presión de enclavamiento o gradiente, y se descartan otras causas ${K('415–416')}.`, ciz: (S, t) => {
      const ka = [[84, 0], [84, 60], [80, 90], [100, 130], [124, 122], [132, 70], [150, 40], [196, 34]], b = eg(ka), u = [196, 34];
      let r = damar([[[[82, 0], [82, 70]], 22]], 'basic') + damar([[[[128, 96], [134, 60], [156, 38], [236, 30]], 22], [[[160, 38], [196, 62], [236, 74]], 14]], 'basic') + kalp(42, 46, 1.25, t, {}) + damar([[[[128, 118], [130, 70], [156, 38]], 18]], 'basic', { o: 0.75 });
      r += yol(D(b), { s: 'ink', w: 5.4 }) + yol(D(b), { s: 'warn', w: 3.4 }) + el2(u[0], u[1], 8.500, 8.500, { f: mix('warn', 35), s: 'ink', w: 1.8, o: 0.95 }) + S.t(150, 12, 'Punta con balón', { c: 'k b' }) + S.t(0, 24, ['VCS', ''], { c: 'k' });
      return yerles(S, r, karar(S, ['RVP > 240 y demás criterios', '¿Se cumplen todos?'], ['Buscar otras', 'causas'], 'HTPP'));
    } },
    { ad: 'Gravedad', metin: `Según la PAPm: leve &lt; 35, moderada 35–50, grave &gt; 50 mmHg. La HTPP moderada y grave aumenta la mortalidad durante el trasplante; primero se requiere tratamiento médico ${K(416)}.`, ciz: (S, t) => {
      const X0 = 34, W = S.dar ? 310 : 560, Y = (v) => 210 - v * 2.55, sev = [[25, 35, 'ok', 'Leve', '< 35'], [35, 50, 'warn', 'Moderada', '35–50'], [50, 72, 'crit', 'Grave', '> 50']], w = W / 3;
      let s = S.t(X0, 18, 'PAP (mmHg) · la línea discontinua de color indica la media', { c: 'k b' }) + yol(`M${X0} 28V214H${X0 + W}`, { s: 'muted' }) + [35, 50].map((v) => yol(`M${X0} ${n1(Y(v))}H${X0 + W}`, { s: 'muted', w: 1.2, k: true }) + S.t(X0 - 5, Y(v) + 5, v, { a: 'end', c: 'k' })).join('');
      sev.forEach(([a, b, r, ad, et], i) => { const x0 = X0 + i * w, ort = [30, 42, 57][i], P = []; for (let k = 0; k <= 70; k++) { const u = (k / 70 * 3 + (RM ? 0 : t * 0.8)) % 1, d = u < 0.16 ? u / 0.16 : u < 0.36 ? 1 - (u - 0.16) * 1.4 : u < 0.4 ? 0.6 : 0.72 * (1 - (u - 0.4) / 0.6); P.push([x0 + 8 + k / 70 * (w - 16), Y(ort + (d - 0.492) * 24)]); }
        s += `<rect x="${n1(x0)}" y="${n1(Y(b))}" width="${n1(w)}" height="${n1(Y(a) - Y(b))}" style="fill:${mix(r, 14)}"/>` + yol(D(P), { s: r, w: 2.8 }) + yol(`M${n1(x0 + 6)} ${n1(Y(ort))}H${n1(x0 + w - 6)}`, { s: r, w: 1.8, k: '4 3' }) + S.t(x0 + w / 2, 234, ad, { a: 'middle', c: 'b', renk: r }) + S.t(x0 + w / 2, 252, et, { a: 'middle', c: 'k' }); });
      const y2 = 276; s += S.ok([[X0 + w / 2, 258], [X0 + w / 2, y2]], { renk: 'muted', w: 2 }) + S.ok([[X0 + w * 2, 258], [X0 + w * 2, y2]], { renk: 'crit', w: 2.4 });
      return g(0, S.dar ? 40 : 0, s + (S.dar ? S.t(X0 + w / 2, y2 + 18, ['La evaluación', 'continúa'], { a: 'middle', c: 'k' }) + S.t(X0 + w * 2, y2 + 18, ['Primero tratamiento', 'vasodilatador'], { a: 'middle', c: 'k b', renk: 'crit' }) : S.t(X0 + w / 2, y2 + 16, 'Sigue la evaluación para trasplante', { a: 'middle', c: 'k' }) + S.t(X0 + w * 2, y2 + 16, 'Primero tratamiento vasodilatador', { a: 'middle', c: 'k b', renk: 'crit' })));
    } },
    { ad: 'Vasodilatador', metin: `El epoprostenol, el sildenafilo y el bosentán actúan por tres vías distintas. Los antagonistas del calcio están contraindicados en la cirrosis: empeoran la hipertensión portal por vasodilatación mesentérica ${K(416)}.`, ciz: (S, t) => {
      const ac = RM ? 1 : yum(0.4, 3.4, t), hat = [[8, 66], [S.dar ? 120 : 140, 66], [S.dar ? 240 : 290, 66]], wf = (u) => ara(50, ara(14, 40, ac), yum(0.1, 0.3, u) * (1 - yum(0.75, 0.95, u)));
      const il = [['Epoprostenol', 'prostanoide', 'ok'], ['Sildenafilo', 'inhibidor de la fosfodiesterasa', 'basic'], ['Bosentán', 'antagonista de la endotelina', 'clin']];
      let r = boru(hat, wf, 'basic', 14 - ac * 7) + S.akis(hat, RM ? 0 : t, { renk: 'basic', n: 6, hiz: 0.12 + ac * 0.2, r: 4.5 }) + S.t(S.dar ? 124 : 148, 14, 'Arteriola pulmonar', { a: 'middle', c: 'k b' });
      const ox = S.dar ? 0 : 12, dk = S.dar ? 26 : 44;
      il.forEach(([a, b, col], i) => { const y = 172 + i * 44; r += (i === 0 ? flakon(ox + dk, y, col, 0.56) : yol(`M${ox + dk - 15} ${y}a15 8 0 0 1 30 0v6a15 8 0 0 1 -30 0z`, { f: mix(col, 50), s: col }) + el2(ox + dk, y, 15, 8, { f: mix(col, 30), s: col }) + yol(`M${ox + dk - 9} ${y}h18`, { s: col, w: 1.4 })) + S.t(ox + dk + 28, y - 1, a, { c: 'b' }) + S.t(ox + dk + 28, y + 16, b, { c: 'k m' }); });
      const bx = S.dar ? 78 : 372, by = S.dar ? 336 : 96;
      const k = g(bx, by, yol('M-20 -2a20 11 0 0 1 40 0v8a20 11 0 0 1 -40 0z', { f: mix('warn', 60), s: 'warn' }) + el2(0, -2, 20, 11, { f: mix('warn', 35), s: 'warn' }) + carpi(0, 2, 13) + S.t(28, 0, 'Antagonista del calcio', { c: 'k b' }) + S.t(28, 18, 'vasodilatación mesentérica', { c: 'k m' }));
      const mez = (x, y) => bagirsak(x, y, 0.95) + damar([[[[x + 90, y + 40], [x + 118, y + 26], [x + 150, y + 22]], 15]], 'basic', { duvar: 'accent' }) + karaciger(x + 138, y - 22, 0.62, { siroz: 1 }) + S.akis(eg([[x + 90, y + 40], [x + 118, y + 26], [x + 150, y + 22]]), RM ? 0 : t, { renk: 'basic', n: 4, hiz: 0.3, r: 3.4 }) + S.t(x + 112, y + 66, 'presión portal ↑', { c: 'k b', renk: 'crit' });
      return (S.dar ? g(52, 4, r) : g(0, 14, r)) + k + (S.dar ? mez(60, 384) : mez(360, 160));
    } },
    { ad: 'Respuesta', metin: `Según K8, el paciente con PAPm &lt; 35 mmHg <b>y</b> RVP &lt; 400 dyn·s·cm⁻⁵ con el tratamiento se considera candidato apto para trasplante ${K(416)}.`, ciz: (S, t) => {
      const u = RM ? 1 : yum(0.5, 3, t), col = u > 0.72 ? 'ok' : 'crit';
      const sut = (x, ad, us, es, v) => yol(`M${x} 26V150`, { s: 'line', w: 26, cap: 'round' }) + yol(`M${x} ${n1(150 - v * 120)}V150`, { s: col, w: 20 }) + yol(`M${x - 20} ${n1(150 - es * 120)}H${x + 20}`, { s: 'ink', w: 2.6 }) + S.t(x + 24, 155 - es * 120, us, { c: 'k b' }) + S.t(x, 186, ad, { a: 'middle', c: 'k' });
      const r = sut(50, 'PAPm', '< 35', 0.5, ara(0.86, 0.36, u)) + sut(150, 'RVP', '< 400', 0.56, ara(0.95, 0.4, u)) + `<g style="opacity:${n1(0.25 + 0.75 * u)}">${karaciger(180, 100, 0.42, {})}</g>`;
      return yerles(S, r, karar(S, ['¿PAPm < 35 y', 'RVP < 400?'], ['Tratar y', 'reevaluar'], ['Candidato apto', 'para trasplante'], 'ok'));
    } }] });

  /* ---------- 6 · HRS ---------- */
  VIZ.kl39b_hrs = (el) => model(el, { baslik: 'Dilatación esplácnica y vasoconstricción renal en el síndrome hepatorrenal', vb: [640, 350], vbDar: [360, 672], hareket: true, p: { d: 'h' },
    sec: [{ id: 'd', ad: '', liste: [['n', 'Situación basal'], ['h', 'SHR'], ['b', 'Vasodilatador renal'], ['v', 'Vasoconstrictor + volumen'], ['t', 'TIPS'], ['x', 'Sigue la evaluación']] }],
    hedef: (p) => ({ n: { sp: 8, af: 17, f: 0.8, ao: 22, sir: 0, sig: 0, pv: 11 }, h: { sp: 18, af: 4.5, f: 0.14, ao: 14, sir: 1, sig: 1, pv: 18 }, b: { sp: 18, af: 5, f: 0.16, ao: 14, sir: 1, sig: 1, pv: 18 }, v: { sp: 10, af: 12, f: 0.55, ao: 21, sir: 1, sig: 0.25, pv: 15 }, t: { sp: 12, af: 11, f: 0.5, ao: 19, sir: 1, sig: 0.35, pv: 10 }, x: { sp: 8.5, af: 16, f: 0.74, ao: 22, sir: 0, sig: 0, pv: 11 } }[p.d]),
    ciz: (S, t, p, q) => {
      const ao = [[196, 0], [196, 340]], sa = [[196, 150], [166, 160], [138, 200], [118, 226]], ra = [[196, 176], [226, 180], [262, 190]], pv = [[62, 262], [50, 220], [62, 176], [88, 130]];
      const bag = [[[118, 226], [96, 246], [70, 262]], [[118, 226], [112, 264], [84, 292]], [[118, 226], [132, 262], [128, 300]]], hv = [[96, 84], [112, 60], [136, 44]];
      const af = q.af, renal = 6 + af * 0.45;
      let s = damar([[[[140, 0], [140, 340]], 16]], 'basic', { o: 0.55 }) + karaciger(6, 48, 0.98, { siroz: q.sir }) + damar([[hv, 8]], 'basic') + bagirsak(54, 236, 1.12);
      s += damar([[pv, q.pv], [[[128, 300], [96, 306], [62, 262]], q.sp * 0.5], [[[84, 292], [70, 284], [62, 262]], q.sp * 0.5]], 'basic', { duvar: 'accent' }) + damar([[ao, q.ao], [sa, q.sp], [ra, renal]].concat(bag.map((b) => [b, q.sp * 0.6])), 'crit') + bobrek(224, 130, 1.12, { f: mix(mix('crit', 70, 'warn'), 24 + q.f * 34) });
      s += damar([[[[258, 190], [284, 168], [300, 158]], renal * 0.5], [[[258, 192], [286, 206], [304, 214]], renal * 0.5]], 'crit');
      if (p.d === 't') { const st = eg([[88, 128], [92, 104], [98, 82]]); s += damar([[[[88, 128], [92, 104], [98, 82]], 13]], 'basic') + yol(D(st), { s: 'ink', w: 15, k: '1.6 4', cap: 'butt' }) + S.t(16, 40, 'Stent de TIPS', { c: 'k b', renk: 'ink' }); }
      s += akis(S, ao, t, { renk: 'crit', n: 8, hiz: 0.22, r: 4 }) + akis(S, sa, t, { renk: 'crit', n: p.d === 'n' || p.d === 'x' ? 2 : 5, hiz: 0.35, r: 3.6 }) + akis(S, pv, t, { renk: 'basic', n: 4, hiz: q.sir && p.d !== 't' ? 0.14 : 0.4, r: 3.8 }) + akis(S, ra, t, { renk: 'crit', n: af > 9 ? 4 : 1, hiz: af > 9 ? 0.6 : 0.2, r: 3.2 });
      bag.forEach((b, i) => { s += akis(S, b, t + i, { renk: 'crit', n: q.sp > 13 ? 4 : 2, hiz: q.sp > 13 ? 0.18 : 0.4, r: 3 }); });
      if (q.sig > 0.15) { const a = [[214, 86], [250, 78], [286, 96], [296, 124]]; s += `<g style="opacity:${n1(kis(q.sig + 0.2))}">${S.ok(eg(a), { renk: 'clin', w: 3 })}${S.akis(eg(a), RM ? 0 : t, { renk: 'clin', n: 3, hiz: 0.5, r: 4 })}${S.t(214, 40, ['SRAA · simpático', 'vasopresina'], { c: 'k b', renk: 'clin' })}</g>`; }
      s += S.t(6, 22, p.d === 'x' ? 'Injerto' : 'Hígado', { c: 'k b' }) + S.t(212, 330, 'Aorta', { c: 'k b' }) + S.t(10, 338, 'Lecho esplácnico', { c: 'k b' }) + S.t(288, 292, 'Riñón', { a: 'middle', c: 'k b' });
      if (p.d === 'v') s += S.ok([[170, 222], [146, 216]], { renk: 'accent', w: 3 }) + S.ok([[92, 218], [106, 224]], { renk: 'accent', w: 3 });
      /* glomerül büyütmesi */
      const ar = [[0, 92], [44, 92], [86, 104]];
      let P = S.t(130, 18, 'Glomérulo (ampliado)', { a: 'middle', c: 'k b' }) + yol('M96 62C130 34 192 44 206 92C216 136 190 172 160 178V226H136V180C98 172 72 110 96 62Z', { f: mix('warn', 16), s: 'warn', w: 2.4 }) + boru(ar, (u) => ara(af + 4, af, yum(0, 0.5, u)), 'crit', 5);
      const yum1 = [[86, 104], [104, 74], [128, 70], [122, 96], [142, 108], [164, 84], [178, 104], [158, 126], [130, 124], [112, 142], [98, 126], [86, 108]], ef = [[90, 112], [60, 132], [26, 146], [0, 150]];
      P += damar([[ef, 9]], 'crit') + damar([[yum1, 6 + af * 0.32]], 'crit') + akis(S, ar, t, { renk: 'crit', n: 3, hiz: 0.2 + af * 0.02, r: min(4, af / 2 + 0.8) }) + akis(S, yum1, t, { renk: 'crit', n: 6, hiz: 0.08 + af * 0.008, r: 2.6 });
      const nd = Math.round(q.f * 9); for (let i = 0; i < nd; i++) { const u = RM ? i / nd : (t * 0.45 + i / nd) % 1; P += el2(148 + sin(i * 4) * 5, 140 + u * 84, 3.4, 4.2, { f: 'warn', s: 'paper', w: 1, o: kis(u * 4) }); }
      P += S.t(0, 56, ['Arteriola', 'aferente'], { c: 'k b' }) + S.t(174, 218, 'Filtrado', { c: 'k b' }) + ibre(S, 130, 284, 'Filtración (relativa)', q.f, q.f < 0.3 ? 'crit' : 'ok');
      if (p.d === 'b') P += carpi(34, 92, 17);
      return s + (S.dar ? yol('M10 348H350', { s: 'line', w: 1 }) + g(56, 356, P) : g(388, 10, P));
    },
    metin: (p) => ({ n: `<b>Situación basal.</b> En el esquema, el flujo renal y la filtración están conservados ${K(416)}. Pase al SHR.`,
      h: `<b>SHR.</b> Los vasos esplácnicos se dilatan y el volumen eficaz disminuye. Se activan el sistema simpático y el SRAA, y se libera vasopresina. La vasoconstricción renal reduce la filtración ${K(416)}.`,
      b: `<b>Vasodilatador renal.</b> No se ha demostrado la eficacia de las prostaglandinas, los agonistas dopaminérgicos ni los antagonistas de la endotelina para aumentar directamente la perfusión renal; la dilatación esplácnica persiste ${K(416)}.`,
      v: `<b>Vasoconstrictor + volumen.</b> La diana es el lecho esplácnico: vasopresina, somatostatina, noradrenalina, midodrina o terlipresina junto con volumen ${K('416–417')}.`,
      t: `<b>TIPS.</b> Reduce la presión portal y descomprime la circulación esplácnica; no es adecuada para todos los pacientes por el riesgo de empeorar la encefalopatía ${K(417)}.`,
      x: `<b>Trasplante.</b> Es el tratamiento definitivo del SHR; se espera la recuperación renal, aunque algunos pacientes necesitan reemplazo renal tras la intervención ${K(417)}.` }[p.d]) });

  /* ---------- 7 · HVPG ---------- */
  VIZ.kl39b_hvpg = (el) => model(el, { baslik: 'Medición del gradiente de presión venosa hepática', vb: [640, 350], vbDar: [360, 690], hareket: true, p: { d: 's', sb: 6, gr: 12 },
    sec: [{ id: 'd', ad: 'Catéter', liste: [['s', 'Libre'], ['k', 'Enclavada']] }],
    param: [{ id: 'sb', ad: 'Presión libre (ascitis/presión intraabdominal)', min: 2, max: 20, birim: 'mmHg' }, { id: 'gr', ad: 'Gradiente (GPVH)', min: 3, max: 20, birim: 'mmHg' }],
    hedef: (p) => ({ k: p.d === 'k' ? 1 : 0, sb: p.sb, gr: p.gr, var: yum(10, 15, p.gr) }),
    ciz: (S, t, p, q) => {
      const vk = [[236, 0], [236, 340]], hv = [[236, 92], [196, 108], [158, 134], [124, 158]], hv2 = [[124, 158], [110, 168], [98, 178]], pv = [[262, 340], [244, 292], [204, 262], [160, 250], [122, 240], [98, 226]];
      let s = damar([[vk, 30]], 'basic') + karaciger(4, 50, 2.02, { siroz: q.gr > 5.5 ? 0.35 : 0 });
      s += damar([[[[236, 0], [236, 92]], 30], [hv, 20], [hv2, 13], [[[180, 116], [160, 100], [134, 98]], 8]], 'basic') + damar([[pv, 18], [[[204, 262], [214, 228], [236, 206]], 9], [[[98, 226], [92, 220], [88, 214]], 11]], 'basic', { duvar: 'accent' });
      for (let i = 0; i < 5; i++) { const x = 66 + i * 15; s += damar([[[[x + 6, 180], [x - 3 + (i % 2) * 7, 194], [x + 4, 206], [x + 8, 220]], 4]], q.k > 0.5 ? 'accent' : 'basic'); }
      const uc = [ara(160, 102, q.k), ara(132, 175, q.k)], kt = eg([[230, 0], [232, 60], [226, 92], [196, 110], uc]);
      if (q.k < 0.5) s += akis(S, [[98, 178], [124, 158], [158, 134], [196, 108], [236, 92], [236, 20]], t, { renk: 'basic', n: 7, hiz: 0.2, r: 4 });
      else s += akis(S, [[134, 98], [160, 100], [180, 116], [196, 108], [236, 92], [236, 20]], t, { renk: 'basic', n: 5, hiz: 0.2, r: 4 });
      s += yol(D(kt), { s: 'paper', w: 8 }) + yol(D(kt), { s: 'ink', w: 5.4 }) + yol(D(kt), { s: 'warn', w: 2.6 }) + el2(uc[0], uc[1], 4 + q.k * 3.500, 4 + q.k * 3.5, { f: 'warn', s: 'ink', w: 2 });
      s += S.t(256, 26, ['VCI', ''], { c: 'k b' }) + S.t(150, 84, 'Vena hepática derecha', { a: 'middle', c: 'k b' }) + S.t(138, 206, 'Sinusoides', { c: 'k b' }) + S.t(272, 318, 'Vena porta', { c: 'k b' });
      s += q.k > 0.5 ? S.t(10, 318, ['Columna estática de sangre', 'transmite la presión sinusoidal'], { c: 'k b', renk: 'accent' }) : S.t(10, 318, ['Punta libre: la sangre', 'fluye a su alrededor'], { c: 'k b', renk: 'basic' });
      /* basınç izi, ölçek, özofagus */
      const E = eks(S, { x: 34, y: 12, w: 216, h: 124, xr: [0, 10], yr: [0, 40], yt: [0, 20, 40] }), kam = q.sb + q.gr, iz = (o, on) => E.egri((x) => o + sin((x + (RM ? 0 : t)) * 4) * 0.7, { renk: on ? 'accent' : 'muted', w: on ? 3.2 : 1.8, o: on ? 1 : 0.65 });
      let P = E.s + iz(q.sb, q.k < 0.5) + iz(kam, q.k > 0.5) + S.t(40, E.Y(kam) - 7, `Enclavada ${p.sb + p.gr}`, { c: 'k b' }) + S.t(40, E.Y(q.sb) + (q.sb > 6 ? 18 : -7), `Libre ${p.sb}`, { c: 'k b' });
      P += yol(`M226 ${n1(E.Y(kam))}V${n1(E.Y(q.sb))}`, { s: 'crit', w: 2.4 }) + S.rozet(206, (E.Y(kam) + E.Y(q.sb)) / 2, `${p.gr}`, { dolgu: 'paper', renk: 'crit', yazi: 'crit' });
      const X = (v) => 10 + (v - 2) / 18 * 240; P += S.t(130, 156, 'GPVH (mmHg)', { a: 'middle', c: 'k b' }) + yol(`M${X(2)} 180H${X(20)}`, { s: 'line', w: 12, cap: 'butt' }) + yol(`M${X(3)} 180H${X(5)}`, { s: 'ok', w: 12, cap: 'butt' }) + yol(`M${X(10)} 180H${X(12)}`, { s: mix('crit', 55), w: 12, cap: 'butt' }) + yol(`M${X(12)} 180H${X(20)}`, { s: 'crit', w: 12, cap: 'butt' });
      P += yol(`M${n1(X(q.gr))} 172l-6 -9h12z`, { f: 'ink' }) + S.t(X(4), 204, '3–5', { a: 'middle', c: 'k' }) + S.t(X(4), 220, 'Normal', { a: 'middle', c: 'k', renk: 'ok' }) + S.t(X(13.5), 204, '10–12 y más', { a: 'middle', c: 'k' }) + S.t(X(13.5), 220, 'Variz', { a: 'middle', c: 'k', renk: 'crit' });
      const oz = [[6, 282], [150, 282], [196, 290]]; P += yol('M186 262C226 244 256 262 254 300C252 326 222 334 196 322C182 314 178 300 186 262Z', { f: PEMBE, s: mix('crit', 55, 'warn'), w: 2 }) + yol(serit(oz, () => 62), { f: mix('crit', 50, 'warn') }) + yol(serit(oz, () => 48), { f: PEMBE });
      [-15, 0, 15].forEach((dy, i) => { const pt = []; for (let k = 0; k <= 24; k++) pt.push([60 + k * 5.4, 283 + dy + sin(k * 1.25 + i * 2) * 4 * q.var + (k > 14 ? (k - 14) * 0.6 : 0)]); P += damar([[pt, 1.5 + q.var * 8]], 'basic'); });
      P += S.t(6, 242, 'Esófago distal', { c: 'k b' });
      return s + (S.dar ? g(48, 344, P) : g(376, 4, P));
    },
    metin: (p) => `<b>${p.d === 's' ? 'Libre' : 'Enclavada'}.</b> GPVH = enclavada − libre = ${p.sb + p.gr} − ${p.sb} = <b>${p.gr} mmHg</b>. Restar elimina la contribución de la ascitis a la presión intraabdominal ${K(417)}.${p.gr <= 5 ? ` Este valor se encuentra dentro del intervalo normal ${K(417)}.` : p.gr >= 10 ? ` En los pacientes con varices, el GPVH es de 10–12 mmHg o más ${K(417)}.` : ''}` });

  /* ---------- 8 · sirozda hemostaz ---------- */
  const makas = (x, y, r, renk = 'ink') => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(r)})">${yol('M-9 -8L9 5M-9 8L9 -5', { s: renk, w: 2.6 })}${el2(-12, -9, 4, 3.4, { f: 'paper', s: renk, w: 2 })}${el2(-12, 9, 4, 3.4, { f: 'paper', s: renk, w: 2 })}</g>`;
  const pul = (x, y, r, akt) => akt ? `<g transform="translate(${n1(x)} ${n1(y)})">${yol(`M${-r} 0L${-r * 1.6} ${-r * 0.7}L${-r * 0.5} ${-r * 0.8}L0 ${-r * 1.6}L${r * 0.5} ${-r * 0.8}L${r * 1.6} ${-r * 0.5}L${r} ${r * 0.2}L${r * 1.4} ${r}L${r * 0.3} ${r * 0.8}L${-r * 0.5} ${r * 1.4}L${-r * 0.6} ${r * 0.6}Z`, { f: mix('warn', 70), s: 'warn', w: 1 })}</g>` : el2(x, y, r * 1.2, r * 0.75, { f: mix('warn', 55), s: 'warn', w: 1.2 });
  VIZ.kl39b_pihti = (el) => model(el, { baslik: 'Los tres pasos de la hemostasia en un vaso de una persona sana y en el de un paciente con cirrosis', vb: [640, 370], vbDar: [360, 420], hareket: true, p: { d: 't', boz: false },
    sec: [{ id: 'd', ad: '', liste: [['t', 'Tapón plaquetario'], ['f', 'Trombina y fibrina'], ['l', 'Fibrinólisis']] }], ac: [{ id: 'boz', ad: 'Equilibrio alterado', goster: (p) => p.d === 'f' }],
    ciz: (S, t, p) => {
      const W = S.w, H = 108, cx = W / 2, ge = RM ? 99 : S.gec(), kur = yum(0.2, 3.4, ge);
      const dm = (y0, sir) => {
        const tab = y0 + H, boz = sir && p.boz && p.d === 'f'; let s = `<rect x="0" y="${y0}" width="${W}" height="${H}" style="fill:${mix('crit', 13)}"/>`;
        s += `<rect x="0" y="${y0 - 10}" width="${W}" height="10" style="fill:${mix('crit', 42)}"/><rect x="0" y="${tab}" width="${W}" height="22" style="fill:${mix('crit', 42)}"/>`;
        for (let x = 12; x < W; x += 34) { s += yol(`M${x - 15} ${y0}Q${x} ${y0 + 9} ${x + 15} ${y0}Z`, { f: mix('crit', 28), s: mix('crit', 60), w: 1 }) + el2(x, y0 + 3, 4, 1.8, { f: mix('crit', 85, 'ink') }); if (abs(x - cx) > 52) s += yol(`M${x - 15} ${tab}Q${x} ${tab - 9} ${x + 15} ${tab}Z`, { f: mix('crit', 28), s: mix('crit', 60), w: 1 }) + el2(x, tab - 3, 4, 1.8, { f: mix('crit', 85, 'ink') }); }
        s += yol(`M${cx - 44} ${tab}Q${cx} ${tab + 26} ${cx + 44} ${tab}Z`, { f: mix('crit', 24), s: 'crit', w: 1.6 }); for (let i = 0; i < 6; i++) s += yol(`M${cx - 36 + i * 13} ${tab + 4}q6 ${6 + i % 2 * 5} 14 2`, { s: 'muted', w: 2 });
        for (let i = 0; i < 9; i++) { const x = (i * 83 + (RM ? 0 : t * 46)) % (W + 40) - 20; s += alyuvar(x, y0 + 20 + (i * 29) % 34, 8.5, 0.95); }
        const nV = p.d === 't' ? (sir ? 11 : 4) : 0, uz = sir ? 38 : 17;
        for (let i = 0; i < nV; i++) { const x = cx - 40 + i * (80 / (nV - 1)), j = RM ? 0 : sin(t * 2 + i) * 4; s += yol(`M${n1(x)} ${tab + 6}q${n1(5 + j)} ${-uz * 0.5} ${n1(j)} ${-uz}`, { s: 'clin', w: 2 }); }
        const nP = sir ? 13 : 17, top = []; for (let r = 0; r < 4; r++) for (let k = 0; k < 7 - r * 1.5; k++) top.push([cx - (6 - r * 1.5) * 6.5 + k * 13.5, tab + 2 - r * 11]);
        const sol = p.d === 'l' ? (sir ? 1 - 0.75 * yum(1, 6, ge) : 1 - 0.15 * yum(1, 6, ge)) : 1;
        top.slice(0, nP).forEach(([x, y], i) => { const u = p.d === 't' ? kis(kur * nP - i) : 1; if (u > 0) s += pul(ara(x - 90, x, u), ara(y0 + 40, y, u), 6, u > 0.9); });
        if (p.d === 't') for (let i = 0; i < (sir ? 4 : 11); i++) s += pul((i * 61 + 25 + (RM ? 0 : t * 34)) % W, y0 + 26 + (i * 37) % 46, 5, false);
        if (p.d !== 't') { const geni = boz ? 92 : 50, yuk = boz ? ara(50, 98, kur) : 50, ka = p.d === 'f' ? kur : 1; 
          const nokta = (a, r) => [cx + cos(a) * geni * r, tab + 4 - abs(sin(a)) * yuk * r];
          for (let i = 0; i < (boz ? 34 : 24); i++) { if (p.d === 'l' && (i * 7) % 24 / 24 > sol) continue; if (i / (boz ? 34 : 24) > ka) break; const A = nokta((i * 1.3) % PI, 0.96), B = nokta((i * 1.3 + 1.5 + (i % 3) * 0.5) % PI, 0.9 - (i % 4) * 0.16); s += yol(`M${n1(A[0])} ${n1(A[1])}Q${n1(cx + (i % 5 - 2) * 14)} ${n1(tab - yuk * 0.45)} ${n1(B[0])} ${n1(B[1])}`, { s: mix('crit', 78, 'ink'), w: 2, o: 0.85 }); } }
        if (p.d === 'f') { const nPr = sir ? 5 : 10, nAn = boz ? 1 : sir ? 5 : 10; for (let i = 0; i < nPr; i++) { const x = (i * (W / nPr) + 14 + (RM ? 0 : t * 20)) % W; s += el2(x, y0 + 16 + (i * 41) % 46, 6, 6, { f: 'crit', s: 'paper', w: 1.5 }); } for (let i = 0; i < nAn; i++) { const x = (i * (W / nAn) + W / nAn / 2 + (RM ? 0 : t * 20)) % W, y = y0 + 22 + (i * 53) % 44; s += yol(`M${n1(x - 6)} ${y - 6}h12v12h-12z`, { f: 'basic', s: 'paper', w: 1.5 }); }
          if (boz) for (let i = 0; i < 4; i++) { const x = (i * W / 4 + 50 + (RM ? 0 : t * 20)) % W; s += el2(x, y0 + 30 + (i % 2) * 26, 10, 10, { f: 'clin', s: 'paper', w: 1.5 }); } }
        if (p.d === 'l') { const nm = sir ? 7 : 2; for (let i = 0; i < nm; i++) { const a = PI * (i + 0.7) / (nm + 0.4), x = cx + cos(a) * 60, y = tab - 4 - sin(a) * 58; s += makas(x, y, (sir ? (RM ? 0 : sin(t * 6 + i) * 14) : 0) + a * 180 / PI + (i % 2 ? 160 : 180), 'ok'); if (!sir || i === 0) s += yol(`M${n1(x - 12)} ${n1(y + 4)}a12 12 0 0 1 24 0z`, { f: 'clin', s: 'paper', w: 1.5 }); } }
        return s + S.rozet(sir ? 34 : 46, y0 - 24, sir ? 'Cirrosis' : 'Sano', { dolgu: 'paper', renk: sir ? 'warn' : 'ok', yazi: 'ink' }) + S.t(W - 6, y0 - 19, p.d === 't' ? (sir ? 'plaquetas bajas, FvW alto' : 'plaquetas suficientes') : p.d === 'f' ? (boz ? 'anticoagulantes ↓↓, FVIII ↑' : sir ? 'ambos lados bajos: equilibrio' : 'ambos lados altos: equilibrio') : (sir ? 'tPA alto, PAI-1 bajo' : 'tPA suprimido'), { a: 'end', c: 'k b' });
      };
      const y1 = 40, y2 = S.dar ? 208 : 206; let s = dm(y1, false) + dm(y2, true);
      const ly = S.dar ? 362 : 356, L = p.d === 't' ? [['p', 'Plaqueta'], ['v', 'FvW']] : p.d === 'f' ? [['c', 'Procoagulante'], ['b', 'Anticoagulante'], ['f', 'Fibrina']] : [['m', 'tPA'], ['k', 'PAI-1'], ['f', 'Fibrina']]; if (p.d === 'f' && p.boz) L.push(['8', 'FVIII']);
      let x = S.dar ? 16 : 130; L.forEach(([k, ad], i) => { const y = S.dar && i > 2 ? ly + 24 : ly, xx = S.dar && i > 2 ? 10 : x; s += { p: pul(xx + 6, y, 5, true), v: yol(`M${xx} ${y + 6}q6 -6 6 -13`, { s: 'clin', w: 2.4 }), c: el2(xx + 6, y, 6, 6, { f: 'crit' }), b: yol(`M${xx} ${y - 6}h12v12h-12z`, { f: 'basic' }), f: yol(`M${xx - 2} ${y + 5}L${xx + 12} ${y - 5}M${xx - 2} ${y - 4}L${xx + 12} ${y + 4}`, { s: mix('crit', 78, 'ink'), w: 2 }), m: makas(xx + 6, y, 0, 'ok'), k: yol(`M${xx - 5} ${y + 5}a11 11 0 0 1 22 0z`, { f: 'clin' }), 8: el2(xx + 6, y, 8, 8, { f: 'clin' }) }[k] + S.t(xx + 22, y + 5, ad, { c: 'k' }); x += 34 + ad.length * 7.6; });
      return s;
    },
    metin: (p) => p.d === 't' ? `<b>Aun así, se forma el tapón.</b> En la cirrosis las plaquetas están bajas (sobre todo por acumulación en el bazo); el factor de von Willebrand elevado lo compensa al aumentar la adhesión plaquetaria a la pared ${K(418)}.`
      : p.d === 'f' ? (p.boz ? `<b>El equilibrio se altera.</b> Si los anticoagulantes (proteínas C y S, antitrombina) descienden de forma desproporcionada y el FVIII aumenta, pueden aparecer hipercoagulabilidad y tromboembolia venosa ${K(418)}.` : `<b>Nuevo equilibrio.</b> Los procoagulantes y los anticoagulantes disminuyen a la vez; la generación de trombina puede conservarse. El TP y el TTPa solo reflejan el lado procoagulante ${K(418)}.`)
        : `<b>Ejemplo de lisis acelerada.</b> El tPA aumenta. Si se rompe el equilibrio con los inhibidores de la plasmina, la fibrinólisis puede acelerarse ${K(418)}.` });

  /* ---------- 9 · nakil salonu (resim) ---------- */
  VIZ.kl39b_salon = (el) => SEKIL.cizim(el, { baslik: 'Paciente y dispositivos en el quirófano de trasplante hepático', giris: `Toque un número o un nombre: vea para qué sirve cada dispositivo en el trasplante ${K('419–421')}.`,
    gorunumler: [{ ad: 'Quirófano', resim: '../img/klinik/39b-salon.webp', en: 1024, boy: 683, noktalar: [
      { x: 335, y: 423, ad: 'Catéter arterial', metin: `Se coloca antes de la inducción o inmediatamente después; radial y, en algunos centros, femoral de forma rutinaria. No hay datos que confirmen la superioridad de la medición central ${K(419)}.` },
      { x: 202, y: 265, ad: 'Introductor central de gran calibre', metin: `Introductor de gran calibre, de una o dos luces, para la pérdida rápida de sangre. Si se espera una hemorragia importante (retrasplante, cirugía abdominal previa) pueden colocarse dos introductores; se evita el lugar reservado para la DVV ${K(419)}.` },
      { x: 206, y: 330, ad: 'Catéter de arteria pulmonar', metin: `Su uso sistemático varía según el centro. Con antecedentes de HTPP o presión elevada en la eco, puede ser necesario para calcular la RVP antes de la incisión ${K('419–420')}.` },
      { x: 223, y: 206, ad: 'Eco transesofágica', metin: `Muestra con rapidez la insuficiencia ventricular, la isquemia, el taponamiento y el trombo intracardiaco. Incluso con varices esofágicas, la probabilidad de hemorragia parece baja ${K(420)}.` },
      { x: 84, y: 218, ad: 'Sistema de infusión rápida', metin: `Proporciona un flujo &gt; 500 mL/min; consta de reservorio, bomba, filtro y calentador, y dispone de dispositivos de seguridad frente a la embolia gaseosa y la hipotermia ${K(420)}.` },
      { x: 289, y: 604, ad: 'Hemoderivados', metin: `El concentrado de hematíes y el plasma se preparan de antemano según el protocolo del centro; si hay anticuerpos, el banco de sangre comunica el retraso ${K(419)}.` },
      { x: 980, y: 146, ad: 'Equipo de TRR', metin: `Puede usarse durante la cirugía en caso de oliguria, hiperpotasemia o acidemia; en una serie, la coagulación del filtro fue del 40% ${K(419)}.` },
      { x: 700, y: 354, ad: 'Aire caliente forzado', metin: `Las mantas de aire forzado se colocan bajo el paciente y sobre las partes inferior y superior del cuerpo; se evita la hipotermia ${K(421)}.` },
      { x: 449, y: 321, ad: 'Abdomen con ascitis', metin: `La ascitis es uno de los motivos de la inducción de secuencia rápida ${K(419)}. Al drenarse en la incisión puede aparecer hipovolemia; la precarga se mantiene con líquidos que contengan coloide ${K(420)}.` }] }] });

  /* ---------- 10 · blok süresi ---------- */
  VIZ.kl39b_blok = (el) => model(el, { baslik: 'Recuperación del bloqueo neuromuscular y función del injerto', vb: [640, 330], vbDar: [360, 596], hareket: true, p: { il: 'r', gr: 'i', sure: 150 },
    sec: [{ id: 'il', ad: 'Fármaco', liste: [['r', 'Rocuronio'], ['s', 'Cisatracurio']] }, { id: 'gr', ad: 'Injerto', liste: [['i', 'Funcionante'], ['d', 'Disfunción primaria']] }],
    param: [{ id: 'sure', ad: 'Tiempo transcurrido', min: 0, max: 240, adim: 5, birim: 'min' }],
    hedef: (p) => ({ m: p.il === 's' ? 92 : p.gr === 'i' ? 100 : 196, sol: p.gr === 'd' ? 1 : 0 }),
    ciz: (S, t, p, q) => {
      const sg = (m) => (x) => 96 * kis(1 / (1 + exp(-(x - m) / 12))), f = sg(q.m);
      const E = eks(S, { x: 40, y: 34, w: S.dar ? 304 : 350, h: 230, xr: [0, 240], yr: [0, 100], xt: [0, 60, 120, 180, 240], xad: `Tiempo tras ${p.il === 'r' ? 'el rocuronio' : 'el cisatracurio'} (min)`, yad: 'Recuperación del BNM (relativa)' });
      let s = E.s;
      for (let x = 10; x <= 235; x += 15) { const h = f(x) * 2.1, on = x <= p.sure; s += `<rect x="${n1(E.X(x) - 4)}" y="${n1(264 - h)}" width="8" height="${n1(h)}" rx="3" style="fill:${mix(p.gr === 'd' && p.il === 'r' ? 'crit' : 'ok', on ? 55 : 14)}"/>`; }
      if (p.il === 'r') s += E.egri(sg(p.gr === 'i' ? 196 : 100), { renk: 'muted', w: 2, k: true });
      s += E.egri(f, { renk: p.il === 'r' && p.gr === 'd' ? 'crit' : 'ok', w: 3.6 }) + yol(`M${n1(E.X(p.sure))} 34V264`, { s: 'accent', w: 1.8 }) + el2(E.X(p.sure), E.Y(f(p.sure)), 7, 7, { f: 'accent', s: 'paper', w: 2 });
      if (p.il === 'r') s += yol(`M${n1(E.X(150))} 28V264`, { s: 'ink', w: 2, k: true }) + S.t(E.X(150), 20, '150 min', { a: 'middle', c: 'k b' });
      const K1 = p.il === 'r';
      let P = karaciger(20, 70, 1.3, { f: p.gr === 'd' ? mix('muted', 34) : ET }) + damar([[[[214, 190], [150, 178], [104, 152]], 14]], 'basic', { duvar: 'accent' }) + S.t(110, 24, 'Injerto', { a: 'middle', c: 'k b' });
      const kalan = 1 - f(p.sure) / 96, n = Math.round(4 + kalan * 18);
      for (let i = 0; i < n; i++) { const u = RM ? (i * 0.37) % 1 : (t * (p.gr === 'd' && K1 ? 0.05 : 0.16) + i * 0.37) % 1; let x, y, o = 1;
        if (K1 && p.gr === 'i') { const a = S.boyunca(eg([[222, 196], [150, 178], [104, 150], [84, 116], [60 + (i % 4) * 20, 100]]), u); [x, y] = a; y += (i % 3 - 1) * 4; o = 1 - yum(0.72, 1, u); }
        else { x = 18 + (i * 47) % 200 + (RM ? 0 : sin(t + i) * 4); y = 200 + (i * 29) % 46; o = K1 ? 1 : 1 - yum(0.5, 1, u); }
        P += g(x, y, yol('M-5 0L0 -5L5 0L0 5Z', { f: 'clin', s: 'paper', w: 1, o: n1(o) })) + (!K1 && u > 0.6 ? el2(x - 6, y + 4, 2, 2, { f: 'clin', o: n1(u - 0.4) }) + el2(x + 6, y - 4, 2, 2, { f: 'clin', o: n1(u - 0.4) }) : ''); }
      P += yol('M6 188H230M6 254H230', { s: 'crit', w: 3, o: 0.55 }) + S.t(118, 276, K1 ? (p.gr === 'i' ? 'Ejemplo de recuperación' : 'Ejemplo de bloqueo prolongado') : 'Eliminación independiente de órganos', { a: 'middle', c: 'k b', renk: K1 && p.gr === 'd' ? 'crit' : 'ok' });
      return s + (S.dar ? g(60, 306, P) : g(402, 8, P));
    },
    metin: (p) => p.il === 's' ? `<b>Cisatracurio.</b> Su eliminación es independiente de los órganos; su duración es similar a la de las personas sanas y en el esquema se usa la misma curva en los dos estados del injerto ${K(420)}.`
      : p.gr === 'i' ? `<b>Injerto funcionante.</b> Se ha propuesto la duración del bloqueo con rocuronio para predecir la función del injerto; la recuperación temprana del esquema no demuestra una función normal ${K(420)}.` : `<b>Disfunción primaria del injerto.</b> Se ha observado disfunción primaria del injerto en pacientes cuyo bloqueo duró más de 150 minutos ${K(420)}.` });

  /* ---------- 11 · cerrahi teknik (resim) ---------- */
  VIZ.kl39b_teknik = (el) => SEKIL.cizim(el, { baslik: 'Interposición cava clásica y técnica de piggyback', giris: `Siga la vena cava inferior en las dos vistas: en una se sustituye y en la otra se conserva ${K('420–421')}.`,
    gorunumler: [
      { ad: 'Interposición clásica', resim: '../img/klinik/39b-klasik.webp', en: 1024, boy: 1024, noktalar: [
        { x: 484, y: 135, ad: 'Anastomosis de la vena cava suprahepática', metin: `La vena cava retrohepática del receptor se extirpa junto con el hígado; la cava del injerto se interpone. La sutura superior queda por encima del hígado ${K('420–421')}.` },
        { x: 296, y: 740, ad: 'Anastomosis de la vena cava infrahepática', metin: `La segunda sutura de la cava queda por debajo del hígado; en la técnica clásica la cava se clampa por arriba y por abajo ${K('420–422')}.` },
        { x: 518, y: 511, ad: 'Anastomosis de la vena porta', metin: `El injerto suele reperfundirse por esta vía; así comienza la fase neohepática ${K('421–422')}.` },
        { x: 572, y: 552, ad: 'Anastomosis de la arteria hepática', metin: `Suele realizarse después de la reperfusión venosa; en pacientes pediátricos puede completarse antes ${K('421–422')}.` },
        { x: 461, y: 555, ad: 'Anastomosis del conducto biliar', metin: `La reconstrucción de la vía biliar también suele hacerse después de la reperfusión venosa ${K('421–422')}.` }] },
      { ad: 'Piggyback', resim: '../img/klinik/39b-piggyback.webp', en: 1024, boy: 1024, noktalar: [
        { x: 488, y: 645, ad: 'Vena cava retrohepática conservada', metin: `La cava del receptor permanece en su sitio; el retorno venoso continúa y disminuye la necesidad de DVV ${K('420–422')}.` },
        { x: 704, y: 315, ad: 'Clamp parcial de cava', metin: `El clamp ocluye solo una parte de la cava; la sangre fluye por la luz restante ${K(421)}.` },
        { x: 377, y: 327, ad: 'Vena hepática derecha suturada', metin: `La propia vena hepática derecha del receptor se cierra mediante sutura ${K(421)}.` },
        { x: 580, y: 338, ad: 'Orificio de v. hepática', metin: `El injerto se anastomosa a este orificio venoso hepático ${K(421)}.` }] }] });

  /* ---------- 12 · venovenöz baypas ---------- */
  VIZ.kl39b_vvb = (el) => model(el, { baslik: 'Retorno venoso y derivación venovenosa en la fase anhepática', vb: [640, 440], vbDar: [360, 540], hareket: true, p: { d: 'k', ris: false },
    sec: [{ id: 'd', ad: '', liste: [['n', 'Sin clampaje'], ['k', 'Clásica, clampaje completo'], ['v', 'Clásica + DVV'], ['p', 'Piggyback']] }], ac: [{ id: 'ris', ad: 'Riesgos de la DVV', goster: (p) => p.d === 'v' }],
    hedef: (p) => ({ n: { kc: 1, sis: 0, pv: 13, on: 0.82, ren: 0.82, spl: 0.15, kl: 0, pr: 0, pom: 0 }, k: { kc: 0, sis: 1, pv: 22, on: 0.32, ren: 0.25, spl: 0.92, kl: 1, pr: 0, pom: 0 }, v: { kc: 0, sis: 0.2, pv: 14, on: 0.68, ren: 0.66, spl: 0.35, kl: 1, pr: 0, pom: 1 }, p: { kc: 0, sis: 0.15, pv: 20, on: 0.7, ren: 0.7, spl: 0.7, kl: 0, pr: 1, pom: 0 } }[p.d]),
    ciz: (S, t, p, q) => {
      const X = 148, ust = 172, alt = 268, vki = 24 + q.sis * 8, tam = q.kl > 0.5, hatP = [[222, 356], [208, 322], [196, 292], [186, 262], [170, 240], [140, 222]];
      const ak = [[356, 70], [300, 46], [240, 26], [186, 22], [152, 40], [148, 70]];
      let s = damar([[[[148, 0], [148, 78]], 22], [ak, 13]], 'basic') + damar([[[[150, 120], [X, 150], [X, ust]], 24]], 'basic');
      s += bobrek(112, 272, 0.62, { ayna: true }) + bobrek(206, 272, 0.62, {}) + damar([[[[X, alt], [X, 432]], vki], [[[84, 312], [112, 310], [X, 302]], 8 + q.sis * 7], [[[236, 312], [200, 308], [X, 304]], 8 + q.sis * 7]], 'basic', { cap: 'butt' });
      if (!tam) s += damar([[[[X, ust - 8], [X, alt + 8]], 24]], 'basic', { cap: 'butt' }); else s += yol(`M${X - 13} ${ust + 6}V${alt - 6}M${X + 13} ${ust + 6}V${alt - 6}`, { s: 'basic', w: 1.6, k: '4 4', o: 0.6 });
      s += karaciger(28, 160, 1.18, { o: q.kc > 0.5 ? 0.94 : 0.85, bos: q.kc < 0.5 });
      if (q.kc > 0.5) s += damar([[[[96, 196], [120, 184], [X, 176]], 9], [[[186, 190], [166, 182], [X, 176]], 8]], 'basic');
      s += bagirsak(210, 350, 1.08) + damar([[hatP.slice(0, q.kc > 0.5 ? 6 : 4), q.pv], [[[262, 400], [236, 388], [222, 356]], q.pv * 0.6], [[[290, 372], [256, 366], [222, 356]], q.pv * 0.55], [[[216, 414], [212, 384], [222, 356]], q.pv * 0.5]], 'basic', { duvar: 'accent' });
      s += kalp(102, 56, 0.96, t, { bos: 0.9 - q.on, hiz: 1.2 });
      const bos = p.d === 'n' || p.d === 'p';
      if (bos) s += akis(S, [[X, 430], [X, 300], [X, 180], [X, 124]], t, { renk: 'basic', n: p.d === 'n' ? 9 : 7, hiz: 0.22, r: 4.5 });
      else if (p.d === 'k') [0, 1, 2, 3, 4, 5, 6, 7].forEach((i) => { s += el2(X + (i % 2 ? 7 : -7) + (RM ? 0 : sin(t + i) * 2), 290 + i * 18, 4.5, 4.5, { f: 'basic', s: 'paper', w: 1.2 }); });
      s += akis(S, [[148, 0], [148, 74]], t, { renk: 'basic', n: 3, hiz: 0.5, r: 4.5 }) + akis(S, ak, t, { renk: 'basic', n: p.d === 'v' ? 8 : 3, hiz: p.d === 'v' ? 0.35 : 0.2, r: 4 });
      if (p.d === 'n') s += akis(S, hatP, t, { renk: 'basic', n: 5, hiz: 0.3, r: 3.8 }); else if (p.d !== 'v') [0, 1, 2, 3, 4].forEach((i) => { const a = S.boyunca(eg(hatP.slice(0, 4)), 0.1 + i * 0.2); s += el2(a[0] + (i % 2 ? 4 : -4), a[1], 4, 4, { f: 'basic', s: 'paper', w: 1.2 }); });
      if (q.pom > 0.5) { // devre
        const h1 = [[X, 400], [X + 6, 432], [200, 434], [300, 434], [338, 420], [340, 330], [326, 270]], h2 = [[188, 270], [214, 254], [252, 246], [292, 250]], h3 = [[322, 226], [342, 190], [340, 130], [322, 90], [300, 48]], hor = (h) => yol(D(eg(h)), { s: 'ink', w: 13 }) + yol(D(eg(h)), { s: 'paper', w: 10 }) + yol(D(eg(h)), { s: mix('basic', 50), w: 9 }) + `<g transform="translate(-2 -2)">${yol(D(eg(h)), { s: 'paper', w: 1.8, o: 0.7 })}</g>`;
        s += hor(h1) + hor(h2) + hor(h3) + akis(S, [[X, 284], [X, 396]], t, { renk: 'basic', n: 4, hiz: 0.35, r: 4.5 }) + akis(S, hatP.slice(0, 4), t, { renk: 'basic', n: 4, hiz: 0.4, r: 3.8 }) + akis(S, h1, t, { renk: 'basic', n: 9, hiz: 0.22, r: 3.6 }) + akis(S, h2, t, { renk: 'basic', n: 4, hiz: 0.45, r: 3.6 }) + akis(S, h3, t, { renk: 'basic', n: 6, hiz: 0.36, r: 3.6 });
        s += yol('M284 216h62q8 0 8 8v52q0 8 -8 8h-62q-8 0 -8 -8v-52q0 -8 8 -8z', { f: mix('muted', 30), s: 'ink', w: 2 }) + el2(315, 250, 27, 27, { f: 'paper', s: 'ink', w: 2.4 }) + el2(315, 250, 22, 22, { f: mix('basic', 30), s: 'basic' }) + `<g transform="translate(315 250) rotate(${RM ? 0 : n1(t * 260 % 360)})">${[0, 60, 120, 180, 240, 300].map((a) => `<g transform="rotate(${a})">${yol('M4 0Q10 -8 19 -5', { s: 'ink', w: 2.6 })}</g>`).join('')}${el2(0, 0, 4.500, 4.500, { f: 'ink' })}</g>` + S.t(290, 302, 'Bomba', { a: 'middle', c: 'k b' });
        if (p.ris) { const y = RM ? 1 : 0.55 + 0.45 * abs(sin(t * 3)), hal = (x, y0) => el2(x, y0, 17, 17, { f: 'none', s: 'crit', w: 3, o: y }); s += hal(341, 150) + [[338, 143], [344, 151], [339, 158]].map(([a, b]) => el2(a, b, 4, 4, { f: 'paper', s: 'ink', w: 1.4 })).join('') + hal(339, 370) + yol('M333 360q8 -4 12 6q2 12 -6 16q-9 -4 -8 -12z', { f: mix('crit', 55, 'black'), s: 'crit' }) + hal(304, 54) + S.t(318, 155, 'Aire', { a: 'end', c: 'k b', renk: 'crit' }) + S.t(318, 350, 'Coágulo', { a: 'end', c: 'k b', renk: 'crit' }) + S.t(310, 96, 'Decanulación', { a: 'end', c: 'k b', renk: 'crit' }); }
      }
      if (tam) s += klemp(X, ust, 180) + klemp(X, alt, 192);
      if (p.d === 'k' || p.d === 'p') s += klemp(199, 298, -18, 0.82);
      if (q.pr > 0.5) s += yol(`M${X + 15} 196Q${X - 5} 206 ${X + 15} 222`, { s: 'paper', w: 9 }) + yol(`M${X + 15} 196Q${X - 5} 206 ${X + 15} 222`, { s: 'ink', w: 4 }) + yol(`M${X + 15} 196L${X + 52} 178M${X + 15} 222L${X + 56} 190`, { s: 'ink', w: 3 }) + el2(X + 58, 174, 7, 5, { f: 'none', s: 'ink', w: 2.6 }) + el2(X + 62, 187, 7, 5, { f: 'none', s: 'ink', w: 2.6 });
      s += S.t(138, 14, ['VCS', ''], { a: 'end', c: 'k b' }) + S.t(196, 60, 'Vena axilar', { c: 'k b' }) + S.t(60, 100, 'Corazón', { c: 'k b' }) + S.t(40, 400, ['VCI', ''], { c: 'k b' }) + S.t(q.kc > 0.5 ? 60 : 50, q.kc > 0.5 ? 226 : 216, q.kc > 0.5 ? 'Hígado' : 'Anhepática', { c: 'k b', renk: q.kc > 0.5 ? 'ink' : 'muted' }) + (p.d === 'v' ? '' : S.t(208, 254, 'Vena porta', { c: 'k b' })) + (p.d === 'v' ? '' : S.t(292, 424, 'Intestino', { c: 'k b' }));
      if (p.d === 'k') s += S.t(222, 130, ['retorno venoso', 'disminuye un 50% aprox.'], { c: 'b', renk: 'crit' });
      const G = [['Precarga', q.on, q.on < 0.45 ? 'crit' : 'ok'], ['Perfusión renal', q.ren, q.ren < 0.45 ? 'crit' : 'ok'], ['Congestión esplácnica', q.spl, q.spl > 0.6 ? 'crit' : 'ok']];
      return s + (S.dar ? yol('M10 444H350', { s: 'line', w: 1 }) + G.map((v, i) => ibre(S, [56, 172, 296][i], 496, ['Precarga', 'Perf. renal', 'Cong. esplác.'][i], v[1], v[2])).join('') : G.map((v, i) => g(500, 96 + i * 134, ibre(S, 0, 0, '', v[1], v[2]), ' scale(1.5)') + S.t(500, 128 + i * 134, v[0], { a: 'middle', c: 'b' })).join(''));
    },
    metin: (p) => ({ n: `<b>Sin clampaje.</b> La sangre de la parte inferior del cuerpo vuelve al corazón por la vena cava inferior, y la del intestino por la vena porta a través del hígado ${K('420–422')}. Coloque los clamps.`,
      k: `<b>Clampaje completo.</b> El clampaje cruzado de la vena cava suprahepática e infrahepática reduce el retorno venoso aproximadamente un 50% ${K(422)}. La presión de perfusión renal disminuye y la congestión esplácnica aumenta ${K(422)}.`,
      v: p.ris ? `<b>El precio de la DVV.</b> La embolia gaseosa, el tromboembolismo y la decanulación incorrecta pueden ser mortales ${K(422)}.` : `<b>DVV.</b> La sangre de la vena cava inferior y de la vena porta se deriva por la vena axilar a la vena cava superior; se reduce la pérdida de precarga, mejora la presión de perfusión renal y disminuye la congestión esplácnica. En el metanálisis, la insuficiencia renal y la necesidad de transfusión no cambiaron ${K(422)}.`,
      p: `<b>Piggyback.</b> La cava se conserva y se clampa lateralmente; la sangre vuelve al corazón junto al clamp y disminuye la necesidad de DVV ${K('420–422')}. La vena porta sigue cerrada en la fase anhepática ${K(422)}.` }[p.d]) });

  /* ---------- 13 · sodyum ---------- */
  VIZ.kl39b_sodyum = (el) => model(el, { baslik: 'Aumento perioperatorio del sodio y mielinólisis central pontina', vb: [640, 360], vbDar: [360, 560], p: { bas: 122, art: 10 },
    param: [{ id: 'bas', ad: 'Sodio inicial', min: 115, max: 135, birim: 'mEq/L' }, { id: 'art', ad: 'Aumento perioperatorio', min: 0, max: 32, birim: 'mEq/L' }],
    hedef: (p) => ({ ...p }),
    ciz: (S, t, p) => {
      const E = eks(S, { x: 56, y: 14, w: S.dar ? 290 : 344, h: 280, xr: [0, 1], yr: [110, 170], yt: [110, 120, 130, 140, 150, 160, 170], xad: 'Tiempo perioperatorio (relativo)', yad: 'Sodio sérico (mEq/L)' }), b = p.bas, x1 = E.X(1), bant = (a, z, r, o) => `<rect x="56" y="${n1(E.Y(b + z))}" width="${x1 - 56}" height="${n1(E.Y(b + a) - E.Y(b + z))}" style="fill:${mix(r, o)}"/>`;
      let s = bant(0, 16, 'basic', 22) + bant(16, 21, 'muted', 20) + bant(21, 32, 'crit', 22) + E.s + S.t(x1 - 8, E.Y(b + 5), '< 16: no se encontró asociación', { a: 'end', c: 'k b', renk: 'basic' }) + S.t(64, E.Y(b + 18.5) + 5, '16 ≤ aumento < 21: sin datos', { c: 'k' }) + S.t(64, E.Y(b + 27), '21–32: asociado a mielinólisis', { c: 'k b', renk: 'crit' });
      const r = p.art < 16 ? 'basic' : p.art < 21 ? 'muted' : 'crit', f = (x) => b + p.art * yum(0.05, 0.95, x);
      s += E.egri(f, { renk: r, w: 4.5 }) + el2(E.X(1), E.Y(b + p.art), 8, 8, { f: r, s: 'paper', w: 2 }) + S.rozet(x1 - 48, E.Y(b + p.art) - 20, `${b + p.art}`, { dolgu: 'paper', renk: r, yazi: 'ink', w: 48 }) + el2(56, E.Y(b), 6, 6, { f: 'ink', s: 'paper', w: 2 });
      /* beyin sapı, sagital kesit: ön taraf solda */
      const tkr = p.art >= 21 ? 0.8 : 0;
      let P = yol('M132 96C176 70 226 96 232 146C236 194 202 224 164 216C142 210 134 190 136 168L128 130Z', { f: mix('muted', 22), s: 'muted', w: 2 });
      for (let i = 0; i < 9; i++) { const a = -1.5 + i * 0.36; P += yol(`M146 152Q${n1(168 + cos(a) * 22)} ${n1(152 + sin(a) * 24)} ${n1(178 + cos(a) * 46)} ${n1(152 + sin(a) * 58)}`, { s: 'muted', w: 2, o: 0.7 }); }
      P += yol('M74 30C92 20 128 26 138 44C140 62 130 78 126 96C120 122 124 160 128 188C132 222 130 256 126 286H84C80 256 82 226 78 206C46 200 32 172 34 142C36 112 56 94 76 90C66 72 62 46 74 30Z', { f: mix('warn', 20), s: mix('warn', 70, 'ink'), w: 2.4 }) + yol('M128 92C114 112 116 160 130 190C122 160 138 122 128 92Z', { f: mix('basic', 45), s: 'basic', w: 1.4 });
      for (let i = 0; i < 6; i++) P += yol(`M${42 + abs(i - 2.5) * 3} ${112 + i * 15}Q66 ${116 + i * 15} 94 ${110 + i * 16}`, { s: mix('warn', 60, 'ink'), w: 1.2, o: 0.55 });
      if (tkr) P += yol('M54 124C72 112 92 120 94 146C94 172 76 186 58 176C44 164 42 136 54 124Z', { f: 'crit', s: mix('crit', 70, 'ink'), o: n1(kis(tkr, 0, 0.95)) });
      P += S.t(60, 18, 'Mesencéfalo', { a: 'end', c: 'k' }) + S.t(28, 146, 'Protuberancia', { a: 'end', c: 'k b', renk: tkr ? 'crit' : 'ink' }) + S.t(74, 258, 'Bulbo raquídeo', { a: 'end', c: 'k' }) + S.t(196, 246, 'Cerebelo', { a: 'middle', c: 'k' });
      return s + (S.dar ? g(78, 344, `<g transform="scale(.72)">${P.replace(/class="sk-t/g, 'class="sk-t kl39b-y')}</g>`) : g(404, 36, P.replace('x="60" y="18"', 'x="66" y="20"')));
    },
    metin: (p) => `<b>${p.bas} → ${p.bas + p.art} mEq/L (+${p.art}).</b> ${p.art < 16 ? `En el estudio no se observó asociación entre aumentos inferiores a 16 mEq/L y la mielinólisis ${K(421)}.` : p.art < 21 ? `La fuente no da ningún valor para este intervalo; no se considera seguro ${K(421)}.` : `Un aumento de 21–32 mEq/L se asocia a mielinólisis central pontina ${K(421)}.`} Son datos de un solo estudio; no es un límite de velocidad, sino el aumento perioperatorio total ${K(421)}.` });

  /* ---------- 14 · reperfüzyon ---------- */
  VIZ.kl39b_prs = (el) => model(el, { baslik: 'Presión, potasio y temperatura al retirar el clamp portal', vb: [640, 470], vbDar: [360, 470], hareket: true, p: { gr: 'r', dn: 'b', ca: false },
    sec: [{ id: 'gr', ad: 'Injerto', liste: [['k', 'Isquemia fría corta'], ['r', '> 6 h, esteatósico']] }, { id: 'dn', ad: 'Donante', liste: [['b', 'Otras'], ['d', 'Muerte cardiaca']] }], ac: [{ id: 'ca', ad: 'Cloruro de calcio + bicarbonato' }],
    hedef: (p) => ({ r: p.gr === 'r' ? 1 : 0, d: p.dn === 'd' ? 1 : 0, ca: p.ca ? 1 : 0 }),
    ciz: (S, t, p, q) => {
      const x0 = S.dar ? 44 : 150, W = S.w - x0 - 14, X = (v) => x0 + (v + 5) / 20 * W, sn = min(15, -5 + S.gec() * 3.2), cuk = (x, a, b) => yum(0, a, x) * exp(-max(0, x - a) / b);
      const iz = [['Presión arterial media', 'crit', (x) => 0.66 - cuk(x, 1.6, 4.5) * ara(0.2, 0.56, q.r)], ['PAPm', 'basic', (x) => 0.25 + cuk(x, 1.6, 4.5) * ara(0.16, 0.56, q.r)], ['Potasio', 'clin', (x) => 0.2 + cuk(x, 1.2, 6) * (0.28 + 0.2 * q.r + 0.24 * q.d)], ['Temperatura central', 'accent', (x) => 0.82 - cuk(x, 1.8, 7) * ara(0.26, 0.6, q.r)]];
      const y0 = 100, H = 78, kS = iz[2][2](sn), tT = 0.2 + (kS - 0.2) * 1.5 * (1 - 0.8 * q.ca);
      let s = `<rect x="${x0}" y="8" width="${W}" height="66" rx="6" style="fill:${EKRAN};stroke:${c('muted')}"/>`, P = [];
      for (let i = 0; i <= 260; i++) { const u = (i / 260 * (S.dar ? 4 : 5) + 0.1 + (RM ? 0 : t * 0.9)) % 1, gs = (m, w, a) => a * exp(-(((u - m) / w) ** 2)); P.push([x0 + 6 + i / 260 * (W - 12), 54 - (gs(0.16, 0.03, 5 * (1 - 0.6 * kis(tT))) + gs(0.3, 0.012, 34) - gs(0.335, 0.012, 9) - gs(0.27, 0.01, 4) + gs(0.56, ara(0.07, 0.034, kis(tT)), 7 + 30 * kis(tT)))]); }
      s += yol(D(P), { s: 'rgb(90 214 140)', w: 2 }) + (S.dar ? S.t(x0 - 6, 45, 'ECG', { a: 'end', c: 'k b' }) : S.t(x0 - 10, 38, ['ECG', '(esquemático)'], { a: 'end', c: 'k b' }));
      s += `<rect x="${n1(X(0))}" y="${y0 - 14}" width="${n1(X(5) - X(0))}" height="${H * 4 + 14}" style="fill:${mix('warn', 16)}"/>` + S.t((X(0) + X(5)) / 2, y0 - 2, 'SPR: primeros 5 min', { a: 'middle', c: 'k b' });
      iz.forEach(([ad, r, f], k) => { const y = y0 + k * H + 8, h = H - 14, Y = (v) => y + h - v * h; s += yol(`M${x0} ${y + h + 3}H${x0 + W}`, { s: 'line', w: 1 });
        if (!k) s += yol(`M${x0} ${n1(Y(0.36))}H${x0 + W}`, { s: 'ink', w: 1.4, k: true }) + S.t(x0 + W - 2, Y(0.36) + 15, '60 mmHg', { a: 'end', c: 'k' });
        const G = [], N = []; for (let i = 0; i <= 160; i++) { const v = -5 + i / 8; (v <= sn ? G : N).push([X(v), Y(f(v))]); }
        if (N.length) s += yol(D(N), { s: r, w: 1.2, o: 0.22 }); if (G.length) s += yol(D(G), { s: r, w: 3.2 }) + el2(G[G.length - 1][0], G[G.length - 1][1], 4.5, 4.5, { f: r, s: 'paper' });
        s += S.dar ? S.t(x0 + W - 2, k === 3 ? y + h - 4 : y + (k ? 14 : 8), ad, { a: 'end', c: 'k b', renk: r }) : S.t(x0 - 10, y + h / 2 + (k ? 2 : -6), k ? [ad, '(relativo)'] : ['Presión', 'arterial media'], { a: 'end', c: 'k b', renk: r }); });
      s += yol(`M${n1(X(0))} ${y0 - 14}V${y0 + 4 * H + 2}`, { s: 'ink', w: 2 }); [-5, 0, 5, 10, 15].forEach((v) => { s += S.t(X(v), y0 + 4 * H + 18, v, { a: 'middle', c: 'k m' }); });
      return s + S.t(x0 + W / 2, y0 + 4 * H + 40, 'Tras retirar el clamp portal (min)', { a: 'middle', c: 'k' });
    },
    metin: (p) => (p.gr === 'r' ? `<b>Ejemplo de SPR.</b> En un estudio, todos los casos en que la presión arterial media bajó de 60 mmHg correspondían a injertos subóptimos con más de 6 h de isquemia fría; el potasio era más alto y la temperatura más baja ${K(422)}.` : `<b>Isquemia fría corta.</b> En la reperfusión también aumentan las concentraciones de potasio y de iones de hidrógeno y disminuyen la RVS y la presión; en este ejemplo la PAM no desciende de 60 mmHg ${K(422)}.`)
      + (p.dn === 'd' ? ` La donación tras muerte cardiaca es otro factor de riesgo de hiperpotasemia precoz ${K(422)}.` : '') + (p.ca ? ` El cloruro de calcio y el bicarbonato de sodio se recomiendan en K8 para la hiperpotasemia con riesgo vital. La respuesta del ECG es representativa ${K(422)}.` : '') });

  /* ---------- 15 · TEG ---------- */
  const IZ = { n: [0.1, 0.1, 1, 9, 1], pre: [0.2, 0.13, 0.62, 9, 1], anh: [0.2, 0.13, 0.6, 0.64, 0.5], rep: [0.34, 0.09, 0.56, 0.52, 0.12], fak: [0.36, 0.11, 0.95, 9, 1], fib: [0.12, 0.11, 0.48, 9, 1], tro: [0.12, 0.11, 0.48, 9, 1], liz: [0.12, 0.09, 0.85, 0.36, 0.14] };
  VIZ.kl39b_teg = (el) => model(el, { baslik: 'Trazado viscoelástico del coágulo a lo largo de las fases del trasplante', vb: [640, 380], vbDar: [360, 556], hareket: true, p: { iz: 'rep', kan: 'y' },
    sec: [{ id: 'iz', ad: 'Fase', liste: [['pre', 'Preanhepática'], ['anh', 'Anhepática'], ['rep', 'Reperfusión']] }, { id: 'iz', ad: 'Problema', liste: [['fak', 'Déficit de factores'], ['fib', 'Hipofibrinogenemia'], ['tro', 'Trombocitopenia'], ['liz', 'Hiperfibrinólisis']] }, { id: 'kan', ad: 'Sangrado clínicamente relevante', liste: [['y', 'Ausente'], ['v', 'Presente']] }],
    hedef: (p) => { const v = IZ[p.iz]; return { r: v[0], k: v[1], m: v[2], l: v[3] > 2 ? 1.4 : v[3], d: v[4], pai: { anh: 0.12, rep: 0.2, liz: 0.25 }[p.iz] ?? 0.55, tpa: { anh: 0.5, rep: 1, liz: 0.85 }[p.iz] ?? 0.4, kan: p.kan === 'v' ? 1 : 0 }; },
    ciz: (S, t, p, q) => {
      const A = (v) => (x) => (x < v.r ? 0 : v.m * (1 - exp(-(x - v.r) / v.k)) * (x > v.l ? exp(-(((x - v.l) / v.d) ** 1.4)) : 1)), x0 = 10, W = S.dar ? 340 : 430, cy = 120, H = 92, X = (u) => x0 + 8 + u * (W - 16), uc = min(1, S.gec('iz') / 3.6 + 0.02);
      const bic = (f, son) => { const a = [], b = []; for (let i = 0; i <= 200; i++) { const u = i / 200; if (u > son) break; const h = max(0.012, f(u)) * H; a.push([X(u), cy - h]); b.unshift([X(u), cy + h]); } return D(a.concat(b)) + 'Z'; }, nor = A({ r: 0.1, k: 0.1, m: 0.9, l: 1.4, d: 1 }), f = A(q);
      let s = `<rect x="${x0}" y="14" width="${W}" height="212" rx="8" style="fill:${EKRAN};stroke:${c('muted')};stroke-width:2"/>`; for (let i = 1; i < 8; i++) s += yol(`M${n1(x0 + W * i / 8)} 16V224`, { s: 'rgb(140 160 170)', w: 0.8, o: 0.28 }); for (let i = 1; i < 5; i++) s += yol(`M${x0} ${n1(14 + i * 42.4)}H${x0 + W}`, { s: 'rgb(140 160 170)', w: 0.8, o: 0.28 });
      s += yol(bic(nor, 1), { f: 'rgb(140 160 170)', s: 'rgb(170 190 200)', w: 1.2, o: 0.28 }) + yol(bic(f, uc), { f: 'rgb(90 214 140 / .42)', s: 'rgb(110 232 160)', w: 2.6 });
      s += `<text x="${x0 + 12}" y="34" class="sk-t sk-k" style="fill:rgb(190 205 212)">tenue: trazado normal</text>` + S.t(x0 + W / 2, 246, 'Tiempo (relativo) →', { a: 'middle', c: 'k' });
      if (uc > 0.95) { const yz = (x, y, m, a = 'middle') => `<text x="${n1(kis(x, x0 + 52, x0 + W - 50))}" y="${y}" text-anchor="${a}" class="sk-t sk-k sk-b" style="fill:rgb(255 226 150)">${m}</text>`; if (p.iz === 'rep' || p.iz === 'fak' || p.iz === 'pre' || p.iz === 'anh') s += yol(`M${X(0)} ${cy + 14}H${n1(X(q.r))}`, { s: 'rgb(255 226 150)', w: 2.4 }) + yz(X(q.r / 2) + 12, cy + 34, 'empieza tarde'); if (p.iz === 'fib' || p.iz === 'tro' || p.iz === 'pre') s += yz(X(0.72), cy - H * q.m - 12, 'dar iz'); if (p.iz === 'rep' || p.iz === 'liz' || p.iz === 'anh') s += yz(X(0.8), cy + 78, p.iz === 'anh' ? 'comienza la lisis' : 'se cierra pronto'); }
      /* ürün */
      const ur = { pre: [['bolsa', 'warn']], anh: [['flakon', 'ok']], rep: [['flakon', 'ok']], fak: [['bolsa', 'warn'], ['flakon', 'warn']], fib: [['bolsa', 'warn'], ['flakon', 'crit']], tro: [['bolsa', mix('warn', 70, 'crit')]], liz: [['flakon', 'ok']] }[p.iz], ad = { pre: ['Se transfunde por', 'sangrado, no por el trazado'], anh: ['En la hiperfibrinólisis', 'antifibrinolítico'], rep: ['En la hiperfibrinólisis', 'antifibrinolítico'], fak: ['PFC o CCP'], fib: ['Crioprecipitado o', 'conc. de fibrinógeno'], tro: ['Plaqueta'], liz: ['Análogo de la lisina'] }[p.iz];
      let P = `<g style="opacity:${n1(0.22 + 0.78 * q.kan)}">${ur.map(([k, r], i) => (k === 'bolsa' ? torba : flakon)(ur.length > 1 ? 55 + i * 66 : 88, 66, r, 1.1)).join('')}</g>` + (q.kan < 0.5 ? yol('M14 22L162 112', { s: 'paper', w: 8 }) + yol('M14 22L162 112', { s: 'crit', w: 4 }) : S.akis([[ur.length > 1 ? 55 : 88, 116], [ur.length > 1 ? 55 : 88, 132]], RM ? 0 : t, { renk: 'crit', n: 2, hiz: 0.8, r: 2.6 })) + S.t(88, 152, q.kan < 0.5 ? 'No dar como profilaxis' : ad, { a: 'middle', c: 'k b', renk: q.kan < 0.5 ? 'crit' : 'ink' });
      /* greft endoteli: tPA – PAI-1 */
      const w2 = S.dar ? 340 : 430, yE = 350; let Q = S.t(x0, 272, 'tPA del endotelio, PAI-1 del hígado', { c: 'k b' }) + `<rect x="${x0}" y="282" width="${w2}" height="62" style="fill:${mix('crit', 10)}"/>`;
      for (let x = x0 + 24; x < x0 + w2; x += 46) Q += yol(`M${x - 22} ${yE - 2}Q${x} ${yE - 18} ${x + 22} ${yE - 2}V${yE + 8}H${x - 22}Z`, { f: mix('crit', 32), s: mix('crit', 65), w: 1.4 }) + el2(x, yE - 5, 7, 3, { f: mix('crit', 85, 'ink') });
      const nT = Math.round(q.tpa * 9), nK = Math.round(q.pai * 9); for (let i = 0; i < nT; i++) { const u = RM ? 0.6 : (t * 0.28 + i * 0.31) % 1, x = x0 + 26 + (i * 71) % (w2 - 52); Q += `<g style="opacity:${n1(kis(u * 5) * kis((1 - u) * 5))}">${makas(x, 332 - u * 34, -90 + sin(i) * 30, 'ok')}</g>`; }
      for (let i = 0; i < nK; i++) { const x = x0 + 46 + (i * 97) % (w2 - 80); Q += yol(`M${x - 10} 306a10 10 0 0 1 20 0z`, { f: 'clin', s: 'paper', w: 1.4 }); }
      const L = (x, y) => makas(x, y, 0, 'ok') + S.t(x + 18, y + 5, 'tPA', { c: 'k' }) + yol(`M${x + 58} ${y + 5}a10 10 0 0 1 20 0z`, { f: 'clin' }) + S.t(x + 86, y + 5, 'PAI-1', { c: 'k' });
      return s + Q + (S.dar ? g(4, 366, P) + g(206, 440, L(0, 0)) : g(452, 24, P) + g(486, 318, L(0, 0)));
    },
    metin: (p) => {
      const m = { pre: `<b>Preanhepática.</b> En este ejemplo, sobre un fondo de déficit de factores y plaquetas, el trazado comienza tarde y es estrecho; el drenaje de la ascitis y la hemorragia exigen volumen ${K('422–423')}.`, anh: `<b>Anhepática.</b> No hay inhibidor del activador del plasminógeno, que produce el hígado; el tPA queda sin control y puede iniciarse la fibrinólisis ${K(422)}.`, rep: `<b>Reperfusión.</b> En el esquema, el efecto similar a la heparina retrasa el inicio de la coagulación; el tPA liberado por el endotelio del injerto causa la fibrinólisis más grave ${K('422–423')}.`,
        fak: `<b>Déficit de factores.</b> Puede considerarse el plasma o, si se desea evitar la carga de volumen, el CCP; la principal preocupación con el CCP es el tromboembolismo ${K(422)}.`, fib: `<b>Hipofibrinogenemia.</b> Crioprecipitado o concentrado de fibrinógeno. En este esquema el trazado por sí solo no permite distinguirla. Consulte el fibrinógeno y el recuento de plaquetas ${K('422–423')}.`, tro: `<b>Trombocitopenia.</b> En este ejemplo el trazado es igual que en la hipofibrinogenemia; consulte el recuento. La transfusión de plaquetas se asocia a lesión pulmonar aguda, fracaso del injerto y aumento de la mortalidad ${K(423)}.`, liz: `<b>Hiperfibrinólisis.</b> Si se acompaña de hemorragia importante, un análogo de la lisina: ácido tranexámico o ácido épsilon-aminocaproico ${K(423)}.` }[p.iz];
      return m + (p.kan === 'y' ? ` Sin hemorragia clínicamente significativa: no se recomienda administrar hemoderivados de forma profiláctica ${K(423)}.` : ` Hay hemorragia significativa: el tratamiento se elige según el problema ${K(423)}.`);
    } });

  /* ---------- 16 · postoperatif enzim ---------- */
  VIZ.kl39b_enzim = (el) => model(el, { baslik: 'Evolución de las transaminasas y arteria hepática tras el trasplante', vb: [640, 360], vbDar: [360, 580], hareket: true, p: { d: 'u', dop: false, gun: 4 },
    sec: [{ id: 'd', ad: '', liste: [['b', 'Esperada'], ['u', 'No descienden'], ['s', 'Sin bilis + inestabilidad']] }], ac: [{ id: 'dop', ad: 'Hacer Doppler', goster: (p) => p.d !== 's' }], param: [{ id: 'gun', ad: 'Día postoperatorio', min: 0, max: 7, adim: 0.5, ond: 1 }],
    hedef: (p) => ({ tik: p.d === 'u' ? Number(p.gun >= 2) : 0, sol: p.d === 's' ? 1 : p.d === 'u' ? 0.6 * yum(2, 6, p.gun) : 0, dop: p.dop && p.d !== 's' ? 1 : 0 }),
    ciz: (S, t, p, q) => {
      const E = eks(S, { x: 40, y: 22, w: S.dar ? 304 : 330, h: 260, xr: [0, 7], yr: [0, 1], xt: [0, 1, 2, 3, 4, 5, 6, 7], xad: 'Día postoperatorio', yad: 'Transaminasas (relativas)' }), fb = (x) => 0.12 + 0.66 * yum(0, 1, x) * (1 - 0.86 * yum(1.6, 6, x)), fu = (x) => 0.12 + 0.66 * yum(0, 1, x) + 0.12 * yum(2.5, 6.5, x) - 0.05 * yum(1.4, 2.4, x);
      let s = `<rect x="${n1(E.X(2))}" y="22" width="${n1(E.X(3) - E.X(2))}" height="260" style="fill:${mix('warn', 22)}"/>` + E.s + S.t(E.X(2.5), 16, 'Días 2–3', { a: 'middle', c: 'k b' });
      const b = p.d === 'b', u = p.d === 'u'; s += E.egri(fb, { renk: 'ok', w: b ? 4 : 2, o: b ? 1 : 0.45 }) + E.egri(fu, { renk: 'crit', w: u ? 4 : 2, o: u ? 1 : 0.4, k: u ? 0 : true }) + S.t(E.X(6.9), E.Y(0.24), 'Esperada', { a: 'end', c: 'k b', renk: 'ok' }) + S.t(E.X(6.9), E.Y(0.93), 'No descienden', { a: 'end', c: 'k b', renk: 'crit' });
      if (p.d !== 's') s += yol(`M${n1(E.X(p.gun))} 22V282`, { s: 'accent', w: 1.6, k: '3 3' }) + el2(E.X(p.gun), E.Y((b ? fb : fu)(p.gun)), 8, 8, { f: b ? 'ok' : 'crit', s: 'paper', w: 2.4 });
      /* greft */
      const doku = q.sol > 0.05 ? `color-mix(in srgb, ${mix('muted', 36)} ${n1(q.sol * 100)}%, ${ET})` : ET, ar = [[150, 300], [148, 252], [136, 216], [116, 186]], pv = [[176, 300], [172, 250], [150, 206], [118, 176]], sf = [[104, 178], [108, 214], [96, 252], [92, 284]];
      let P = karaciger(8, 26, 1.46, { f: doku }) + damar([[pv, 17]], 'basic', { duvar: 'accent' }) + damar([[sf, 9], [[[84, 150], [96, 162], [104, 178]], 6]], 'ok', { l: p.d === 's' ? 4 : 40 });
      P += boru(ar, (z) => 9 * (1 - q.tik * 0.9 * exp(-(((z - 0.48) / 0.14) ** 2))), 'crit', 2.5) + akis(S, pv, t, { renk: 'basic', n: 5, hiz: 0.3, r: 4 });
      const pih = yol('M137 236q9 -8 14 2q3 14 -5 18q-9 0 -11 -8z', { f: mix('crit', 55, 'black'), s: 'crit', w: 1 });
      if (q.tik > 0.5) P += pih + akis(S, [[150, 300], [148, 262]], t, { renk: 'crit', n: 2, hiz: 0.15, r: 3 }); else P += akis(S, ar, t, { renk: 'crit', n: 5, hiz: 0.45, r: 3.2 });
      if (p.d !== 's') P += akis(S, sf, t, { renk: 'ok', n: 4, hiz: 0.18, r: 3 });
      P += S.t(150, 22, 'Injerto', { c: 'k b' }) + S.t(84, 306, p.d === 's' ? 'Vía biliar vacía' : 'Bilis', { a: 'middle', c: 'k b', renk: p.d === 's' ? 'crit' : 'ok' }) + S.t(188, 300, 'Vena porta', { c: 'k', renk: 'ink' }) + (q.dop > 0.5 ? '' : S.t(S.dar ? 24 : 24, 236, ['Arteria', 'hepática'], { c: 'k b', renk: 'crit' }) + yol('M70 236L134 226', { s: 'crit', w: 1.2 }));
      if (q.dop > 0.5) { const k = q.tik > 0.5; P += yol('M98 196L196 172L206 236L108 254Z', { f: EKRAN, s: 'warn', w: 1.6, o: 0.5 }) + boru(ar, (z) => 9 * (1 - q.tik * 0.9 * exp(-(((z - 0.48) / 0.14) ** 2))), k ? 'muted' : 'crit', 2.5) + (k ? pih : akis(S, ar, t, { renk: 'crit', n: 5, hiz: 0.45, r: 3.2 })) + yol('M214 156L250 138Q262 134 264 146L262 170Q258 178 248 180L222 186Q212 186 210 176Z', { f: mix('muted', 35), s: 'ink', w: 2 }) + yol('M262 152Q276 136 258 106', { s: 'ink', w: 4 });
        const ex = 4, ey = 198; P += `<rect x="${ex}" y="${ey}" width="86" height="62" rx="5" style="fill:${EKRAN};stroke:${c('muted')}"/>`; const Z = []; for (let i = 0; i <= 60; i++) { const w = (i / 60 * 2.6 + (RM ? 0 : t * 0.9)) % 1; Z.push([ex + 4 + i * 1.3, ey + 52 - (k ? 0 : w < 0.14 ? w / 0.14 * 38 : 38 * exp(-(w - 0.14) * 2.4))]); } P += yol(D(Z), { s: k ? 'rgb(255 140 120)' : 'rgb(255 214 120)', w: 2.2 }) + S.t(ex + 43, 278, k ? 'sin flujo' : 'con flujo', { a: 'middle', c: 'k b', renk: k ? 'crit' : 'ok' }); }
      return s + (S.dar ? g(38, 338, `<g transform="scale(.78)">${P.replace(/class="sk-t/g, 'class="sk-t kl39b-y')}</g>`) : g(368, 20, P));
    },
    metin: (p) => p.d === 's' ? `<b>Fallo primario del injerto.</b> Si a la ausencia de salida de bilis se suma inestabilidad hemodinámica, puede ser necesario un retrasplante urgente ${K(423)}.`
      : p.d === 'b' ? `<b>Esperada.</b> La elevación de las transaminasas en los primeros días puede deberse a la isquemia por obtención, conservación y reperfusión del injerto; después descienden ${K(423)}.${p.dop ? ` En este ejemplo se ve flujo en la arteria hepática en el Doppler ${K(423)}.` : ''}`
        : `<b>No descienden.</b> La elevación de las transaminasas en los primeros días también puede deberse a la isquemia del injerto; si no descienden pasados 2–3 días, hay que pensar en trombosis de la arteria hepática ${K(423)}.${p.dop ? (p.gun >= 2 ? ` En este ejemplo no hay flujo arterial en el Doppler: amenaza de necrosis del injerto que puede requerir retrasplante ${K(423)}.` : ` En este ejemplo, el día seleccionado todavía hay flujo ${K(423)}.`) : ''}` });
})();
