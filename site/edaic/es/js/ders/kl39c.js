/* Klinik 39c · AKY, organ paylaşımı, bağırsak/multiviseral nakil, nakil sonrası komplikasyonlar. Tarif: docs/tasarim/kl39c.md. Kaynak: K8 C2 s. 423–430 */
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
  const akis = (S, pts, t, o) => o.n === 0 ? '' : S.akis(eg(pts), RM ? 0 : t, o);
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
    el.classList.add('sk', 'kl39c-m');
    const p = { ...cfg.p }, bas = {};
    const bic = (v, k) => k.fmt ? k.fmt(+v) : (+v).toFixed(k.ond || 0).replace('.', ',') + (k.birim ? ' ' + k.birim : '');
    const har = !!cfg.hareket && !RM;
    let t = 0, oyn = har, q = null;
    el.innerHTML = `<div class="sk-ust">${(cfg.sec || []).map((s) => `<div class="kl39c-sg">${s.ad ? `<span>${s.ad}</span>` : ''}<div class="seg" role="group" aria-label="${s.ad || cfg.baslik}">${s.liste.map(([d, a]) => `<button type="button" data-kg="${s.id}" data-kd="${d}">${a}</button>`).join('')}</div></div>`).join('')}</div><div class="sk-svgw"></div><div class="sk-alt">`
      + (cfg.param ? `<div class="sk-param">${cfg.param.map((k) => `<label class="sk-rng"><span>${k.ad}: <b data-ko="${k.id}"></b></span><input type="range" min="${k.min}" max="${k.max}" step="${k.adim || 1}" data-kp="${k.id}" aria-label="${k.ad}"></label>`).join('')}</div>` : '')
      + `<div class="btn-row">${(cfg.ac || []).map((a) => `<button type="button" class="btn ghost" data-ka="${a.id}">${a.ad}</button>`).join('')}${har ? '<button type="button" class="btn ghost" data-koyn></button><button type="button" class="btn ghost" data-kbas>↺ Reiniciar</button>' : ''}</div></div>`;
    const viz = el.closest('.viz'), cap = viz && viz.querySelector('.viz-cap');
    const senk = () => {
      el.querySelectorAll('[data-kg]').forEach((b) => b.setAttribute('aria-pressed', p[b.dataset.kg] === b.dataset.kd));
      el.querySelectorAll('[data-ka]').forEach((b) => { const a = cfg.ac.find((z) => z.id === b.dataset.ka); b.hidden = !!a.goster && !a.goster(p); b.setAttribute('aria-pressed', !!p[a.id]); });
      (cfg.param || []).forEach((k) => { el.querySelector(`[data-ko="${k.id}"]`).textContent = bic(p[k.id], k); const i = el.querySelector(`[data-kp="${k.id}"]`); if (+i.value !== p[k.id]) i.value = p[k.id]; i.closest('label').hidden = !!k.goster && !k.goster(p); });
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

  /* ---------- bu derse özgü parçalar ---------- */
  const et = (S, x, y, s, o) => `<g class="kl39c-h">${S.t(x, y, s, o)}</g>`; // kâğıt renkli kenarlı etiket
  const rs = (i) => { const v = sin(i * 127.1 + 11.7) * 43758.5453; return v - floor(v); };
  const grp = (tr, s, o) => `<g transform="${tr}"${o != null ? ` style="opacity:${n1(o * 100) / 100}"` : ''}>${s}</g>`;
  const MOR = mix('basic', 55, 'crit'), DERI = mix(mix('warn', 60, 'crit'), 22), KAS = mix('crit', 42), YAG = mix('warn', 24);
  const dikis = (x, y, rx, ry, r = 0) => grp(`translate(${n1(x)} ${n1(y)}) rotate(${r})`, el2(0, 0, rx, ry, { f: 'none', s: 'paper', w: 4.5 }) + yol(`M${-rx} 0A${rx} ${ry} 0 1 0 ${rx} 0A${rx} ${ry} 0 1 0 ${-rx} 0`, { s: 'ink', w: 2.6, k: '2.2 3.4', cap: 'butt' }));
  /* orta hat beyin kesiti; alın sağda, tepe yukarıda */
  const beyin = (sis) => {
    const b = 0.9 + 0.13 * sis, so = 0.95 - 0.8 * sis, v = 1 - 0.72 * sis, BR = mix(mix('crit', 45, 'warn'), 24 + 8 * sis), BK = mix(mix('crit', 50, 'warn'), 78, 'ink');
    return yol('M-8 20C-1 34 -1 46 -7 58L-9 118H-23L-21 58C-23 46 -21 32 -16 20Z', { f: mix('warn', 28), s: BK, w: 1.2 })
      + grp(`translate(0 -14) scale(${n1(b * 100) / 100}) translate(0 14)`,
        el2(-38, 36, 22, 15, { f: mix('warn', 40), s: BK, w: 1.3 }) + yol('M-57 33Q-38 26 -20 33M-59 38Q-38 34 -17 38M-55 44Q-38 43 -20 44', { s: BK, w: 1, o: 0.75 })
        + yol('M-66 14C-74 -30 -42 -62 4 -62C46 -62 70 -38 68 -6C67 10 56 20 42 22C30 24 22 32 8 30C-2 28 -8 20 -22 22C-38 26 -60 30 -66 14Z', { f: BR, s: BK, w: 1.8 })
        + yol('M-68 -6C-54 -8 -48 -20 -58 -30M-48 -46C-38 -36 -26 -38 -28 -56M-10 -61C-12 -46 4 -42 10 -61M28 -58C22 -44 36 -36 44 -51M60 -36C46 -38 42 -22 58 -18M67 2C54 -6 44 0 50 18M-66 8C-52 4 -42 10 -40 26M-42 -18C-32 -28 -20 -32 -8 -36M2 -42C16 -44 28 -30 36 -26', { s: BK, w: 1 + 2 * (1 - sis), o: so })
        + yol('M-26 0C-20 -24 16 -30 32 -8', { s: mix('warn', 12), w: 7 })
        + grp(`translate(3 -5) scale(1 ${n1(v * 100) / 100}) translate(-3 5)`, yol('M-22 4C-12 -16 16 -20 28 -5C14 -8 -4 -4 -22 4Z', { f: mix('basic', 55), s: 'basic', w: 1 })));
  };
  const KAFA = 'M-20 62C-48 60 -78 44 -84 8C-88 -44 -48 -80 4 -80C56 -80 88 -46 86 -4C85 16 78 28 68 34L40 40C24 42 10 46 4 58';
  const tup = (x, y, u, k = 1) => { // pıhtı tüpü: u = pıhtı sağlamlığı 0–1
    let s = yol('M-14 -46V38Q-14 52 0 52Q14 52 14 38V-46Z', { f: mix('muted', 7), s: 'muted', w: 1.8 }) + yol('M-18 -54H18V-44H-18Z', { f: mix('clin', 60), s: 'clin' });
    s += yol('M-12 -22H12V38Q12 50 0 50Q-12 50 -12 38Z', { f: mix('crit', 34) });
    if (u > 0.03) s += yol(`M-11 ${n1(ara(40, 2, u))}Q-4 ${n1(ara(32, -6, u))} 4 ${n1(ara(36, 0, u))}Q9 ${n1(ara(38, -2, u))} 11 ${n1(ara(42, 4, u))}V38Q11 49 0 49Q-11 49 -11 38Z`, { f: mix('crit', 85, 'ink'), o: 0.95 });
    for (let i = 0; i < 8; i++) s += yol(`M${n1(-9 + 18 * rs(i))} ${n1(ara(44, 6 + 30 * rs(i + 9), u))}L${n1(-9 + 18 * rs(i + 20))} ${n1(ara(46, 12 + 32 * rs(i + 31), u))}`, { s: 'paper', w: 1, o: 0.75 * u });
    return grp(`translate(${n1(x)} ${n1(y)}) scale(${k})`, s + yol('M-9 -38V30', { s: 'white', w: 3, o: 0.35 }));
  };
  const dalak = (x, y, k) => grp(`translate(${n1(x)} ${n1(y)}) scale(${n1(k * 100) / 100})`, yol('M2 -38C26 -40 36 -12 30 14C24 38 2 44 -8 32C-2 22 -14 14 -6 4C-14 -6 -4 -14 -8 -22C-12 -30 -8 -37 2 -38Z', { f: mix(mix('crit', 60, 'clin'), 52), s: mix(mix('crit', 60, 'clin'), 85, 'ink'), w: 1.8 }) + yol('M14 -30C24 -22 26 -6 22 10', { s: 'white', w: 4, o: 0.3 }));
  const kivrim = (pts, w, o = {}) => { const d = D(eg(pts)), ana = o.gri ? mix('muted', 26) : o.f || PEMBE, kn = o.gri ? mix('muted', 62) : o.s || mix('crit', 58, 'warn');
    return yol(d, { s: kn, w }) + yol(d, { s: ana, w: w - 3.4 }) + yol(d, { s: kn, w: w - 5.5, k: o.hal ? '2.2 12' : '1.4 6', cap: 'butt', o: 0.4 }) + yol(d, { s: 'white', w: max(1.5, w * 0.14), o: 0.3 }); };
  const lenf = (x, y, r, renk, o = {}) => el2(x, y, r, r, { f: mix(renk, 24), s: renk, w: 1.4, o: o.o }) + el2(x + r * 0.08, y, r * 0.72, r * 0.7, { f: mix(renk, 66), s: 'none', o: o.o });
  const virus = (x, y, r, o = 1) => { let s = ''; for (let i = 0; i < 9; i++) { const a = i * PI * 2 / 9; s += yol(`M${n1(cos(a) * r)} ${n1(sin(a) * r)}L${n1(cos(a) * r * 1.35)} ${n1(sin(a) * r * 1.35)}`, { s: 'warn', w: 1.4 }) + el2(cos(a) * r * 1.4, sin(a) * r * 1.4, r * 0.12, r * 0.12, { f: 'warn' }); }
    return grp(`translate(${n1(x)} ${n1(y)})`, s + el2(0, 0, r, r, { f: mix('warn', 26), s: 'warn', w: 1.6 }) + yol(D([0, 1, 2, 3, 4, 5].map((i) => [cos(i * PI / 3 + 0.5) * r * 0.66, sin(i * PI / 3 + 0.5) * r * 0.66])) + 'Z', { f: mix('warn', 62), s: mix('warn', 80, 'ink'), w: 1.2 }), o); };
  const kutuP = (x, y, w, h, o = {}) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${o.r ?? 10}" style="fill:${c(o.f || mix('muted', 5))};stroke:${c(o.s || 'line')};stroke-width:${o.w || 1.4}"/>`;
  const kirp = (id, sekil, s) => `<clipPath id="kl39c-${id}">${sekil}</clipPath><g clip-path="url(#kl39c-${id})">${s}</g>`;

  /* ---------- 1 · AKY, siroz, akut-kronik ---------- */
  const lobul = (x, y, r, nek, sir) => {
    const HC = mix(mix('warn', 55, 'crit'), 34), HK = mix(mix('warn', 55, 'crit'), 80), OLU = mix('muted', 30, mix('warn', 14));
    let s = el2(x, y, r, r, { f: sir > 0.5 ? mix('muted', 34) : HC });
    const M = sir > 0.5 ? [[-30, -26, 25], [22, -32, 27], [-42, 22, 22], [6, 16, 27], [46, 16, 20], [-14, 52, 20], [30, 50, 20]] : [[0, 0, 38], [66, 0, 38], [-66, 0, 38], [33, 57, 38], [-33, 57, 38], [33, -57, 38], [-33, -57, 38]];
    M.forEach(([a, b, q], j) => {
      const X = x + a * r / 70, Y = y + b * r / 70, R = q * r / 70;
      s += sir > 0.5 ? el2(X, Y, R, R * 0.94, { f: HC, s: HK, w: 1.2 }) : yol(D([0, 1, 2, 3, 4, 5].map((i) => [X + cos(i * PI / 3 + PI / 6) * R, Y + sin(i * PI / 3 + PI / 6) * R])) + 'Z', { f: HC, s: mix(HK, 70), w: 1.5 });
      for (let i = 0; i < 12; i++) { const an = i * PI / 6 + j; s += yol(`M${n1(X + cos(an) * R * 0.2)} ${n1(Y + sin(an) * R * 0.2)}L${n1(X + cos(an) * R * 0.8)} ${n1(Y + sin(an) * R * 0.8)}`, { s: HK, w: 2.6 * r / 70, k: `${n1(4 * r / 70)} ${n1(3.4 * r / 70)}`, cap: 'butt', o: 0.75 }); }
      if (nek > 0.02) { const rr = R * 0.84 * nek * (0.82 + 0.3 * rs(j + 3)); s += el2(X, Y, rr, rr * 0.92, { f: OLU, s: mix('muted', 55), w: 1 }); for (let i = 0; i < 9; i++) { const an = rs(i + j * 11) * 6.28, d = rs(i * 3 + j) * rr * 0.8; s += el2(X + cos(an) * d, Y + sin(an) * d, 1.7, 1.2, { f: mix('muted', 80, 'ink'), o: 0.7 }); } }
      s += sir > 0.5 ? '' : el2(X, Y, R * 0.14, R * 0.14, { f: mix('basic', 50), s: 'basic', w: 1.2 });
    });
    return kirp('lob', `<circle cx="${x}" cy="${y}" r="${r}"/>`, s) + el2(x, y, r, r, { f: 'none', s: 'ink', w: 3 });
  };
  VIZ.kl39c_tanim = (el) => model(el, { baslik: 'IHA, cirrosis e insuficiencia aguda sobre crónica: hígado, vena porta, bazo y cerebro', vb: [640, 394], vbDar: [360, 530], p: { d: 'aky' },
    sec: [{ id: 'd', ad: '', liste: [['aky', 'IHA'], ['sir', 'Cirrosis'], ['ak', 'Insuficiencia aguda sobre crónica']] }],
    ciz: (S, t, p) => {
      const sir = p.d !== 'aky', nek = p.d === 'aky' ? 1 : p.d === 'ak' ? 0.62 : 0, en = sir ? 22 : 11, k = S.dar ? 1.3 : 1.75, kx = S.dar ? 6 : 14, ky = 26;
      const H = [kx + 92 * k, ky + 78 * k], dx = S.dar ? 300 : 372, dy = S.dar ? 128 : 150;
      let s = damar([[[[dx - 4, dy + 10], [dx - 46, dy + 34], [H[0] + 46, H[1] + 34], [H[0] + 8, H[1] + 10], [H[0] - 6, H[1] - 16]], en], [[[H[0] + 40, H[1] + 34], [H[0] + 46, H[1] + 74], [H[0] + 42, H[1] + (S.dar ? 92 : 112)]], en * 0.9]], 'basic', { duvar: mix('basic', 70, 'accent') });
      if (sir) s += damar([[[[H[0] + 70, H[1] + 32], [H[0] + 62, H[1] - 8], [H[0] + 82, H[1] - 34], [H[0] + 66, H[1] - 60], [H[0] + 84, H[1] - 92]], 7]], 'basic');
      s += dalak(dx + 6, dy, sir ? 1.5 : 0.86);
      s += karaciger(kx, ky, k, { siroz: sir ? 0.95 : 0, f: nek ? mix(ET, 70, mix('muted', 40)) : ET });
      if (nek) [[34, 40, 13, 9], [64, 62, 12, 8], [88, 30, 14, 8], [124, 28, 10, 6], [50, 22, 9, 6]].slice(0, sir ? 3 : 5).forEach(([a, b, u, v]) => { s += el2(kx + a * k, ky + b * k, u * k, v * k, { f: mix('muted', 36, mix('warn', 20)), s: mix('muted', 55), w: 1, o: 0.85 }); });
      const L = S.dar ? [84, 288, 68] : [96, 286, 76], N = [kx + 40 * k, ky + 60 * k];
      s += yol(`M${n1(N[0] - 10)} ${n1(N[1] + 4)}L${L[0] - L[2] + 8} ${L[1] - 34}M${n1(N[0] + 10)} ${n1(N[1] + 4)}L${L[0] + L[2] - 8} ${L[1] - 34}`, { s: 'ink', w: 1.4, k: '4 4' }) + el2(N[0], N[1], 11, 11, { f: 'none', s: 'ink', w: 2.4 });
      s += lobul(L[0], L[1], L[2], nek, sir ? 1 : 0) + S.t(L[0], L[1] + L[2] + 18, sir ? 'Nódulo y banda fibrosa' : 'Lobulillo: necrosis extensa', { a: 'middle', c: 'k b' });
      const B = S.dar ? [262, 318, 0.92] : [534, 110, 1.05], sis = p.d === 'aky' ? 1 : 0.12;
      s += grp(`translate(${B[0]} ${B[1]}) scale(${B[2]})`, yol(KAFA, { s: mix('muted', 75), w: 11 }) + yol(KAFA, { s: mix('muted', 18), w: 7 }) + beyin(sis)) + S.t(S.dar ? 356 : 634, B[1] + 92 * B[2] + (S.dar ? 44 : 46), p.d === 'aky' ? 'Cerebro edematoso, surcos borrados' : 'Surcos visibles', { a: 'end', c: 'k' });
      const T = S.dar ? [60, 462, 0.95] : [342, 310, 1];
      s += tup(T[0], T[1], p.d === 'aky' ? 0.08 : 0.5, T[2]) + S.t(T[0] + 26, T[1] - 4, p.d === 'aky' ? ['Coagulopatía', 'INR ≥ 1,5'] : ['La coagulación', 'también puede alterarse'], { c: 'k' });
      s += p.d === 'aky' ? (S.dar ? S.t(196, 474, ['Encefalopatía', '+ INR ≥ 1,5', 'enfermedad < 26 semanas'], { c: 'b' }) : S.t(482, 290, ['Encefalopatía', '+ INR ≥ 1,5', 'enfermedad < 26 semanas'], { c: 'b' }))
        : S.t(S.dar ? 196 : 482, S.dar ? 474 : 290, p.d === 'sir' ? ['Hipertensión', 'portal'] : ['Enfermedad crónica', 'con deterioro agudo'], { c: 'b', renk: p.d === 'sir' ? 'basic' : 'crit' });
      s += S.t(dx + (S.dar ? 50 : 8), dy + (sir ? 82 : 60), sir ? 'Bazo grande' : 'Bazo normal', { a: S.dar ? 'end' : 'middle', c: 'k' }) + et(S, H[0] + 52, H[1] + (S.dar ? 84 : 96), sir ? 'Vena porta dilatada' : 'Vena porta normal', { c: 'k' });
      return s;
    },
    metin: (p) => ({ aky: `Puede aparecer necrosis masiva. No hay signos de hipertensión portal ni de cirrosis ${K('423–424')}.`, sir: `A modo de comparación: el hígado nodular y la hipertensión portal no se ven en la IHA ${K(424)}.`, ak: `Es la descompensación aguda de una enfermedad crónica; sus causas, su tratamiento y sus indicadores pronósticos son distintos de los de la IHA ${K(424)}.` }[p.d]) });

  /* ---------- 2 · SPB = OAB − İKB ---------- */
  const ONLEM = {
    bas: 'Cabeza elevada 30° y en posición neutra: no se obstruye el retorno venoso yugular', tuz: 'Suero salino hipertónico: sodio sérico 145–155 mEq/L; el agua pasa del tejido cerebral al vaso',
    hip: 'La hiperventilación contrae la arteriola cerebral. Solo en el aumento agudo de la PIC; el objetivo sostenido es la normocapnia', sed: 'Sedación y relajante muscular: disminuye el aumento de la PIC por tos y escalofríos', vaz: 'El vasopresor eleva la PAM; antes valore el volumen y la función cardiaca' };
  VIZ.kl39c_ikb = (el) => model(el, { baslik: 'Presión de perfusión cerebral: PAM menos PIC', vb: [640, 400], vbDar: [360, 640], hareket: true, p: { oab: 65, ikb: 25, bas: false, tuz: false, hip: false, sed: false, vaz: false, son: '' },
    param: [{ id: 'oab', ad: 'PAM', min: 40, max: 110, birim: 'mmHg' }, { id: 'ikb', ad: 'PIC', min: 5, max: 50, birim: 'mmHg' }],
    ac: [{ id: 'bas', ad: 'Cabeza 30° y neutra' }, { id: 'tuz', ad: 'Salino hipertónico' }, { id: 'hip', ad: 'Hiperventilación' }, { id: 'sed', ad: 'Sedación + relajante' }, { id: 'vaz', ad: 'Vasopresor' }],
    degis: (p, id) => { if (ONLEM[id]) p.son = p[id] ? id : Object.keys(ONLEM).find((k) => p[k]) || ''; },
    hedef: (p) => ({ a: p.bas ? 30 : 0, sis: (p.ikb - 5) / 45, d: p.hip ? 1 : 0, tuz: p.tuz ? 1 : 0, ok: p.sed ? 0.15 : 1 }),
    ciz: (S, t, p, q) => {
      const spb = p.oab - p.ikb, dr = spb < 50 ? 'crit' : spb > 80 ? 'warn' : 'ok', yuk = p.ikb > 20;
      const [hx, hy, k] = S.dar ? [246, 262, 0.94] : [248, 300, 1.02];
      const JUG = [[46, 120], [42, 92], [30, 66], [14, 48]], KAR = [[26, 120], [24, 92], [16, 68], [4, 40], [14, 12]];
      const bas = yol('M-60 60C-48 84 -54 104 -56 122H60C56 100 60 70 68 34L4 58L-20 62Z', { f: DERI, s: mix('crit', 40), w: 1.2 })
        + beyin(q.sis) + damar([ [KAR, 7] ], 'crit') + damar([[JUG, 9]], 'basic') + akis(S, KAR, t, { renk: 'crit', n: 3, hiz: 0.35, r: 2.6 }) + akis(S, JUG, t, { renk: 'basic', n: p.bas ? 5 : 2, hiz: p.bas ? 0.6 : 0.16, r: 3, ters: true })
        + yol(KAFA, { s: mix('muted', 80), w: 12 }) + yol(KAFA, { s: mix('muted', 18), w: 8 })
        + yol('M72 -96L40 -48', { s: 'ink', w: 5 }) + yol('M72 -96L40 -48', { s: yuk ? 'crit' : 'accent', w: 2.6 }) + grp('translate(62 -82) rotate(-34)', yol('M-8 -8H8V10H-8Z', { f: yuk ? 'crit' : 'accent', s: 'ink', w: 1.4 }));
      const yatak = yol('M0 0H78V17H0Z', { f: mix('basic', 22), s: 'basic' }) + yol('M-190 62H70M-150 62V44H50V18M-150 44L-96 44', { s: 'muted', w: 5 }) + yol(`M-96 44L${n1(-120 * cos(q.a * PI / 180))} ${n1(17 - 120 * sin(q.a * PI / 180))}`, { s: 'muted', w: 4 });
      let s = grp(`translate(${hx} ${hy}) scale(${k})`, yatak + grp(`rotate(${n1(q.a)})`, yol('M-228 0H0V17H-228Z', { f: mix('basic', 22), s: 'basic' }) + el2(-186, -4, 46, 11, { f: mix('muted', 12), s: 'muted' }) + grp('translate(-122 -90) rotate(-90)', bas)));
      s += S.t(hx - (S.dar ? 108 : 100), hy + 82 * k, p.bas ? 'Cabeza 30°' : 'Cabeza horizontal', { a: 'middle', c: 'b' });
      const ra = q.a * PI / 180, pr = [hx + k * (-222 * cos(ra) + 168 * sin(ra)), hy - k * (222 * sin(ra) + 168 * cos(ra))]; s += et(S, max(8, pr[0] - 22), pr[1] - 14, yuk ? 'Sensor de PIC: > 20 mmHg' : 'Sensor de PIC', { c: 'k b', renk: yuk ? 'crit' : 'accent' });
      // basınç sütunu
      const bx = S.dar ? 50 : 358, by = S.dar ? 372 : 38, h = S.dar ? 210 : 300, Y = (v) => by + h - v / 120 * h;
      s += kutuP(bx, by, 40, h, { r: 6 }) + yol(`M${bx} ${n1(Y(p.oab))}H${bx + 40}V${by + h}H${bx}Z`, { f: mix('crit', 24) }) + yol(`M${bx} ${n1(Y(p.ikb))}H${bx + 40}V${by + h}H${bx}Z`, { f: mix('basic', 55) });
      s += yol(`M${bx - 4} ${n1(Y(p.oab))}H${bx + 58}`, { s: 'crit', w: 3.4 }) + yol(`M${bx - 4} ${n1(Y(p.ikb))}H${bx + 58}`, { s: 'basic', w: 3.4 });
      [0, 40, 80, 120].forEach((v) => { s += S.t(bx - 8, Y(v) + 5, v, { a: 'end', c: 'k m' }); });
      if (spb > 6) s += S.ok([[bx + 52, Y(p.ikb) - 3], [bx + 52, Y(p.oab) + 3]], { renk: dr, w: 3, cift: spb > 16 });
      s += et(S, bx + 62, Y(p.oab) + 1, 'PAM', { c: 'k b', renk: 'crit' }) + et(S, bx + 62, Y(p.ikb) + 10, 'PIC', { c: 'k b', renk: 'basic' });
      if (p.vaz) s += S.ok([[bx + 20, Y(p.oab) - 4], [bx + 20, Y(p.oab) - 30]], { renk: 'crit', w: 4 });
      if (p.tuz || p.hip || p.sed || p.bas) s += S.ok([[bx + 20, Y(p.ikb) + 2], [bx + 20, min(by + h - 1, Y(p.ikb) + 24)]], { renk: 'ink', w: 3.4 });
      // SPB ölçeği
      const gx = bx + 112; s += kutuP(gx, by, 16, h, { r: 6 }) + `<rect x="${gx}" y="${n1(Y(80))}" width="16" height="${n1(Y(50) - Y(80))}" style="fill:${mix('ok', 45)};stroke:${c('ok')}"/>` + S.t(gx + 21, Y(80) + 5, '80', { c: 'k' }) + S.t(gx + 21, Y(50) + 5, '50', { c: 'k' });
      const yy = Y(kis(spb, 0, 120)); s += yol(`M${gx - 2} ${n1(yy)}L${gx - 14} ${n1(yy - 7)}V${n1(yy + 7)}Z`, { f: dr, s: 'paper', w: 1 });
      s += S.t(bx + 66, by + h + (S.dar ? 24 : 26), `PPC ${spb} mmHg`, { a: 'middle', c: 'b', renk: dr });
      // pencereler
      const px = S.dar ? 226 : 524, py = S.dar ? 362 : 34, pw = S.dar ? 128 : 112, ad = S.dar ? 84 : 112;
      const pen = (i, yazi, on, ic) => kutuP(px, py + i * ad, pw, ad - 26, { s: on ? 'accent' : 'line', w: on ? 2.2 : 1.2 }) + grp(`translate(${px + pw / 2} ${n1(py + i * ad + (ad - 26) / 2)}) scale(${S.dar ? 0.78 : 1})`, ic) + S.t(px + pw / 2, py + i * ad + ad - 11, yazi, { a: 'middle', c: 'k' + (on ? ' b' : '') });
      const r = ara(26, 13, q.d); s += pen(0, p.hip ? 'Arteriola contraída' : 'Arteriola cerebral', p.hip, el2(0, 0, r + 9, r + 9, { f: mix('crit', 62), s: 'crit' }) + el2(0, 0, r, r, { f: mix('crit', 18), s: 'crit' }) + [0, 1, 2, 3, 4].slice(0, r > 18 ? 5 : 2).map((i) => alyuvar(cos(i * 1.26 + t) * r * 0.55, sin(i * 1.26 + t) * r * 0.55, 5, 1)).join(''));
      let su = yol('M-56 -38H4C10 -20 -2 0 6 20L4 38H-56Z', { f: mix(mix('crit', 45, 'warn'), 26) }) + yol('M18 -40C26 -18 14 8 22 40H48C40 8 52 -18 44 -40Z', { f: mix('basic', 22), s: 'basic' });
      for (let i = 0; i < 6; i++) { const u = q.tuz > 0.4 ? (t * 0.4 + i / 6) % 1 : 0; su += el2(-44 + (i % 3) * 14 + u * 66, -22 + i * 9, 3.2, 4.2, { f: mix('basic', 75), s: 'paper', w: 1 }); }
      for (let i = 0; i < 5; i++) su += el2(27 + (i % 2) * 11, -26 + i * 13, 2.6, 2.6, { f: 'accent', o: 0.25 + q.tuz * 0.75 }); s += pen(1, p.tuz ? 'Na 145–155 mEq/L' : 'Tejido cerebral, vaso', p.tuz, su);
      const iz = []; for (let i = 0; i <= 90; i++) { const u = i / 90, f = (u * 2 - t * 0.35); const z = ((f % 1) + 1) % 1; iz.push([-52 + u * 104, 22 - 5 * abs(sin(f * 22)) - (z > 0.4 && z < 0.6 ? q.ok * 44 * sin((z - 0.4) * 5 * PI) : 0)]); }
      return s + pen(2, p.sed ? 'Menor subida de PIC' : 'PIC con la tos', p.sed, yol(D(iz), { s: p.sed ? 'ok' : 'crit', w: 2.4 }));
    },
    metin: (p) => { const s = p.oab - p.ikb, d = s < 50 ? 'perfusión insuficiente (< 50 mmHg)' : s > 80 ? 'por encima del objetivo (> 80 mmHg)' : 'en el objetivo (50–80 mmHg)';
      return `<b>PPC = ${p.oab} − ${p.ikb} = ${s} mmHg:</b> ${d}. ` + (p.son ? `${ONLEM[p.son]} ${K(424)}. Los botones no cambian las cifras del control deslizante; la flecha solo indica la dirección.` : `Cuando el cerebro se edematiza, la PIC sube y el margen se reduce ${K(424)}.`); } });

  /* ---------- 3 · 100 hasta ---------- */
  VIZ.kl39c_sonuc = (el) => model(el, { baslik: 'Resultado de cada 100 pacientes con IHA', vb: [640, 330], vbDar: [360, 440], p: { d: 'iz' },
    sec: [{ id: 'd', ad: '', liste: [['iz', 'Estudio de 13 años'], ['bu', 'Supervivencia global'], ['y1', '1 año después del trasplante']] }],
    ciz: (S, t, p) => {
      let s = ''; const ox = S.dar ? 16 : 14, oy = 14, dx = 33.5, dy = 29.5;
      for (let i = 0; i < 100; i++) {
        const x = ox + (i % 10) * dx, y = oy + floor(i / 10) * dy; let r = 'bos', dik = 0;
        if (p.d === 'iz') { if (i < 64) { r = 'accent'; dik = 1; }  } else if (p.d === 'bu') { if (i < 70) r = 'ok'; } else { dik = 1; if (i < 74) r = 'accent'; else if (i < 84) r = 'yari'; }
        const f = r === 'bos' ? mix('muted', 12) : r === 'yari' ? mix('accent', 24) : mix(r, r === 'ok' && p.d === 'iz' ? 32 : 62), k = r === 'bos' ? mix('muted', 60) : r === 'yari' ? 'accent' : r;
        s += grp(`translate(${n1(x)} ${n1(y)}) scale(.18)`, yol(KC, { f, s: k, w: 9 }) + (dik && r !== 'bos' ? yol('M50 82L104 52', { s: 'paper', w: 16 }) + yol('M50 82L104 52', { s: 'ink', w: 12, k: '9 13', cap: 'butt' }) : ''));
      }
      const x = S.dar ? 16 : 376, y = S.dar ? 340 : 70, oge = (yy, renk, yz, dk) => grp(`translate(${x} ${yy - 13}) scale(.18)`, yol(KC, { f: renk === 'bos' ? mix('muted', 12) : renk === 'yari' ? mix('accent', 24) : mix(renk, dk ? 62 : renk === 'ok' && p.d === 'iz' ? 32 : 62), s: renk === 'bos' ? mix('muted', 60) : renk === 'yari' ? 'accent' : renk, w: 9 }) + (dk ? yol('M50 82L104 52', { s: 'paper', w: 16 }) + yol('M50 82L104 52', { s: 'ink', w: 12, k: '9 13', cap: 'butt' }) : '')) + S.t(x + 38, yy, yz, { c: 'k' });
      const bg = (a, b) => S.t(x, y, a, { c: 'kl39c-b b', renk: p.d === 'bu' ? 'ok' : 'accent' }) + S.t(x + (S.dar ? 132 : 0), y + (S.dar ? -6 : 26), b, { c: 'b' }), l = y + (S.dar ? 30 : 64);
      if (p.d === 'iz') s += bg('64 / 100', 'trasplantados') + oge(l, 'accent', 'Trasplantados', 1) + oge(l + 27, 'bos', 'No trasplantados');
      else if (p.d === 'bu') s += bg('> 70%', 'vivos') + oge(l, 'ok', 'Supervivencia mínima') + oge(l + 27, 'bos', 'No se da una cifra exacta');
      else s += bg('74–84%', 'Vivos al cabo de 1 año') + oge(l, 'accent', 'Hasta el límite inferior', 1) + oge(l + 27, 'yari', 'Intervalo entre publicaciones', 1) + oge(l + 54, 'bos', 'Fallecidos');
      return s;
    },
    metin: (p) => ({ iz: `En el estudio estadounidense que cita K8, la tasa de trasplante fue del 64% ${K(424)}. Más de la mitad de los restantes recibió tratamiento médico ${K(424)}.`, bu: `Más del 70% de los pacientes con IHA sobrevive ${K(424)}.`, y1: `La supervivencia a 1 año tras el trasplante es del 74–84%; suele ser menor que en la insuficiencia crónica ${K(424)}.` }[p.d]) });

  /* ---------- 4 · prob ve eşikler ---------- */
  const binlik = (v) => String(v).replace(/\B(?=(\d{3})+$)/g, '.');
  VIZ.kl39c_prob = (el) => model(el, { baslik: 'Objetivos de plaquetas e INR antes de colocar el sensor de PIC', vb: [640, 376], vbDar: [360, 546], hareket: true, p: { tr: 38000, inr: 4.2, hac: false },
    param: [{ id: 'tr', ad: 'Plaquetas', min: 5000, max: 150000, adim: 1000, fmt: (v) => binlik(v) + '/mm³' }, { id: 'inr', ad: 'INR', min: 1, max: 8, adim: 0.1, ond: 1 }],
    ac: [{ id: 'hac', ad: 'No tolera el volumen de plasma' }],
    hedef: (p) => ({ z: p.tr >= 50000 && p.inr <= 1.5 ? 1 : 0 }),
    ciz: (S, t, p, q) => {
      const gec = p.tr >= 50000 && p.inr <= 1.5, agir = p.tr <= 10000 || p.inr > 7, [hx, hy, hk] = S.dar ? [22, 34, 1.04] : [280, 34, 1.1];
      const BR = mix(mix('crit', 45, 'warn'), 26), BK = mix(mix('crit', 50, 'warn'), 78, 'ink');
      const kub = (x0, y0, yk, u) => { const X1 = x0 - 12, X2 = 300 - X1, X3 = 300 - x0, v = 1 - u; return [v ** 3 * x0 + 3 * v * v * u * X1 + 3 * v * u * u * X2 + u ** 3 * X3, (v ** 3 + u ** 3) * y0 + 3 * v * u * yk]; };
      const kem = (x0, y0, yk) => `M${x0} ${y0}C${x0 - 12} ${yk} ${312 - x0} ${yk} ${300 - x0} ${y0}`;
      let b = yol(kem(30, 262, 14) + 'Q150 292 30 262Z', { f: BR, s: BK, w: 2 });
      [0.08, 0.17, 0.26, 0.34, 0.42, 0.54, 0.7, 0.78, 0.86, 0.93].forEach((u, i) => { const P = kub(30, 262, 14, u), an = Math.atan2(170 - P[1], 150 - P[0]), d = i % 2 ? 24 : 36; b += yol(`M${n1(P[0])} ${n1(P[1])}q${n1(cos(an + 0.5) * d * 0.5)} ${n1(sin(an + 0.5) * d * 0.5)} ${n1(cos(an) * d)} ${n1(sin(an) * d)}`, { s: BK, w: 2.8, o: 0.75 }); });
      b += yol('M150 78V170', { s: BK, w: 2 }) + yol('M146 190C130 174 112 176 104 184C120 184 134 196 142 216Z', { f: mix('basic', 50), s: 'basic' }) + yol('M154 190C170 174 188 176 196 184C180 184 166 196 158 216Z', { f: mix('basic', 50), s: 'basic' });
      b += yol(kem(22, 250, 8), { s: 'accent', w: 4 }) + yol(kem(12, 244, -8), { s: mix('muted', 72), w: 22, cap: 'butt' }) + yol(kem(12, 244, -8), { s: mix('warn', 14), w: 16, cap: 'butt' }) + yol(kem(12, 244, -8), { s: mix('muted', 55), w: 5, k: '2 5', cap: 'butt', o: 0.5 }) + yol(kem(-3, 238, -30), { s: DERI, w: 10, cap: 'butt' });
      b += grp('translate(200 63) rotate(23)', yol('M-8 -26H8V13H-8Z', { f: 'paper', s: 'muted', w: 1.2 }));
      b += grp(`translate(200 63) rotate(23) translate(0 ${n1(ara(-50, 0, q.z))})`, yol('M0 -30V44', { s: 'ink', w: 5.5 }) + yol('M0 -30V44', { s: gec ? 'ok' : 'crit', w: 3 }) + yol('M-7 -26H7V14H-7Z', { f: mix('muted', 55), s: 'ink', w: 1.3 }) + yol('M-7 -18H7M-7 -10H7M-7 -2H7M-7 6H7', { s: 'ink', w: 1 }) + yol('M-12 -40H12V-26H-12Z', { f: gec ? 'ok' : 'crit', s: 'ink', w: 1.3 }));
      let s = grp(`translate(${hx} ${hy}) scale(${hk})`, b) + S.t(hx + 150 * hk, hy + 300 * hk - (S.dar ? 6 : 4), gec ? 'Se cumplen ambos objetivos' : 'No se alcanzaron los objetivos', { a: 'middle', c: 'b', renk: gec ? 'ok' : 'crit' });
      const [cx, cy, r] = S.dar ? [92, 438, 72] : [118, 108, 86]; let w = el2(cx, cy, r, r, { f: mix('crit', 12) });
      for (let i = 0; i < 8; i++) w += alyuvar(cx + (rs(i) - 0.5) * r * 1.7, cy + (rs(i + 40) - 0.5) * r * 1.7, 11, 1);
      const nf = 12; for (let i = 0; i < nf; i++) { const a = rs(i + 5) * 6.28, d = a + 2 + rs(i + 77) * 2.2; w += yol(`M${n1(cx + cos(a) * r)} ${n1(cy + sin(a) * r)}Q${n1(cx + (rs(i + 9) - 0.5) * r)} ${n1(cy + (rs(i + 15) - 0.5) * r)} ${n1(cx + cos(d) * r)} ${n1(cy + sin(d) * r)}`, { s: mix('warn', 75, 'ink'), w: 1.7, o: 0.8 }); }
      const nt = Math.round(1 + p.tr / 150000 * 44); for (let i = 0; i < nt; i++) { const a = i * 2.4, d = r * 0.9 * Math.sqrt((i + 0.5) / 45), x = cx + cos(a) * d, y = cy + sin(a) * d; w += el2(x, y, 6.2, 5, { f: mix('clin', 48), s: 'clin', w: 1.2 }) + el2(x - 1.5, y, 1.1, 1.1, { f: 'clin' }) + el2(x + 1.8, y + 1, 1.1, 1.1, { f: 'clin' }); }
      s += kirp('pih', `<circle cx="${cx}" cy="${cy}" r="${r}"/>`, w) + el2(cx, cy, r, r, { f: 'none', s: agir ? 'crit' : gec ? 'ok' : 'muted', w: agir ? 5 : 3 });
      const olc = (x, y, ad, a, b2, esik, v, ust, ey) => { const L = S.dar ? 150 : 190, X = (z) => x + kis((z - a) / (b2 - a)) * L, iyi = ust ? v >= esik : v <= esik; return S.t(x, y - 12, ad, { c: 'k' }) + yol(`M${x} ${y}H${x + L}`, { s: mix('crit', 30), w: 10 }) + yol(ust ? `M${n1(X(esik))} ${y}H${x + L}` : `M${x} ${y}H${n1(X(esik))}`, { s: mix('ok', 60), w: 10 }) + yol(`M${n1(X(esik))} ${y - 9}V${y + 9}`, { s: 'ink', w: 2 }) + S.t(X(esik), y + 23, ey, { a: 'middle', c: 'k m' }) + el2(X(v), y, 7, 7, { f: iyi ? 'ok' : 'crit', s: 'paper', w: 2 }); };
      const [ox, oy, od] = S.dar ? [188, 388, 66] : [24, 236, 62]; s += olc(ox, oy, 'Plaquetas (/mm³)', 0, 150000, 50000, p.tr, true, '≥ 50.000') + olc(ox, oy + od, 'INR', 1, 8, 1.5, p.inr, false, '≤ 1,5');
      if (p.hac && p.inr > 1.5) { const [fx, fy] = S.dar ? [214, 506] : [238, 62]; s += flakon(fx, fy, 'accent', S.dar ? 0.8 : 1.05) + (S.dar ? S.t(fx + 24, fy + 8, 'rFVIIa', { c: 'b k' }) : S.t(fx, fy + 54, 'rFVIIa', { a: 'middle', c: 'b k' })); }
      return s;
    },
    metin: (p) => (p.hac && p.inr > 1.5 ? `El rFVIIa es una opción rápida; conlleva riesgo de trombosis y está contraindicado en la hipercoagulabilidad ${K(424)}. ` : '') + (p.tr >= 50000 && p.inr <= 1.5 ? `Se cumplen los umbrales. Esto no es una indicación de monitorización invasiva. K8 señala que no hay datos de ensayos aleatorizados ${K(424)}.` : p.tr <= 10000 || p.inr > 7 ? `Se da uno de los ejemplos de alteración grave. K8 indica que podría considerarse la profilaxis con plaquetas ≤ 10.000/mm³, INR > 7 y fibrinógeno < 100 mg/dL ${K(424)}.` : `Antes de un procedimiento invasivo, K8 fija como objetivo plaquetas ≥ 50.000/mm³ e INR ≤ 1,5 ${K(424)}.`) });

  /* ---------- 5 · MELD ---------- */
  const MN = [[-10, 0.03], [-5, 0.06], [0, 0.1], [5, 0.18], [10, 0.3], [15, 0.47], [20, 0.64], [25, 0.82], [30, 0.94], [35, 0.995], [40, 1]];
  const meldF = (x) => { const i = min(9, max(0, floor((x + 10) / 5))), m = (k) => (k <= 0 || k >= 10 ? (k <= 0 ? MN[1][1] - MN[0][1] : MN[10][1] - MN[9][1]) : min((MN[k + 1][1] - MN[k - 1][1]) / 2, 3 * (MN[k][1] - MN[k - 1][1]), 3 * (MN[k + 1][1] - MN[k][1]))), u = (x - MN[i][0]) / 5, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * MN[i][1] + (u3 - 2 * u2 + u) * m(i) + (3 * u2 - 2 * u3) * MN[i + 1][1] + (u3 - u2) * m(i + 1); };
  const vir = (v, d = 2) => v.toFixed(d).replace('.', ',');
  VIZ.kl39c_meld = (el) => model(el, { baslik: 'Puntuación MELD y probabilidad de muerte a tres meses; clases de CTP', vb: [640, 350], vbDar: [360, 380], p: { tur: 'm', meld: 20, ctp: 10 },
    sec: [{ id: 'tur', ad: '', liste: [['m', 'MELD (continuo)'], ['c', 'CTP (clase)']] }],
    param: [{ id: 'meld', ad: 'MELD', min: 6, max: 40, goster: (p) => p.tur === 'm' }, { id: 'ctp', ad: 'Puntuación CTP', min: 5, max: 15, goster: (p) => p.tur === 'c' }],
    ciz: (S, t, p) => {
      if (p.tur === 'm') {
        const E = eks(S, { x: 62, y: 22, w: S.dar ? 284 : 556, h: S.dar ? 298 : 272, xr: [-10, 40], yr: [0, 1], xt: [-10, 0, 10, 20, 30, 40], yt: [0, 0.2, 0.4, 0.6, 0.8, 1], xad: 'Puntuación MELD', yad: 'Probabilidad de muerte a 3 meses' });
        const x = E.X(p.meld), y = E.Y(meldF(p.meld)), T = E.Y(0);
        let alan = [[E.X(-10), T]]; for (let i = 0; i <= 50; i++) { const v = ara(-10, p.meld, i / 50); alan.push([E.X(v), E.Y(meldF(v))]); } alan.push([x, T]);
        let s = `<rect x="${n1(E.X(12))}" y="22" width="${n1(E.X(14) - E.X(12))}" height="${n1(T - 22)}" style="fill:${mix('ok', 26)}"/>` + E.s + yol(D(alan) + 'Z', { f: mix('crit', 14) }) + yol(`M${n1(E.X(15))} 22V${n1(T)}`, { s: 'muted', w: 2, k: true });
        s += E.egri(meldF, { renk: 'crit', w: 3.6 }) + yol(`M62 ${n1(y)}H${n1(x)}V${n1(T)}`, { s: 'ink', w: 1.4, k: '4 4' });
        s += et(S, E.X(11) - 2, 42, S.dar ? ['12–14: injerto', 'de donante de bajo riesgo'] : '12–14: injerto de donante de bajo riesgo', { a: 'end', c: 'k', renk: 'ok' }) + et(S, E.X(15) + 5, 42, '15', { c: 'k b' });
        return s + karaciger(x - 20, y - 14, 0.26, { siroz: kis((p.meld - 6) / 20) }) + S.rozet(kis(x + (p.meld > 24 ? -46 : 58), 100, S.w - 52), y + (p.meld > 24 ? 30 : 8), '≈ ' + vir(min(1, meldF(p.meld))), { dolgu: 'paper', renk: 'crit', yazi: 'crit' });
      }
      const E = eks(S, { x: 40, y: 20, w: S.dar ? 306 : 580, h: S.dar ? 298 : 272, xr: [4.5, 15.5], yr: [0, 3.6], xt: [5, 7, 10, 15], yt: [], xad: 'Puntuación CTP', yad: 'Clase' }), T = E.Y(0);
      let s = E.s; const B = [[4.5, 6.5, 1, 'A', 'ok', '5–6'], [6.5, 9.5, 2, 'B', 'warn', '7–9'], [9.5, 15.5, 3, 'C', 'crit', '10–15']], se = p.ctp < 7 ? 0 : p.ctp < 10 ? 1 : 2;
      B.forEach(([a, b, h, ad, r, pu], i) => { s += yol(`M${n1(E.X(a))} ${n1(T)}V${n1(E.Y(h))}H${n1(E.X(b))}V${n1(T)}Z`, { f: mix(r, i === se ? 34 : 13), s: r, w: i === se ? 2.6 : 1.2 }) + S.t((E.X(a) + E.X(b)) / 2, T - 30, ad, { a: 'middle', c: 'kl39c-b b', renk: r }) + S.t((E.X(a) + E.X(b)) / 2, T - 10, pu, { a: 'middle', c: 'k' }); });
      [10, 12.5, 15].forEach((v, i) => { const kk = S.dar ? 0.24 : 0.36; s += karaciger(E.X(v) - 80 * kk, E.Y(3) - 92 * kk, kk, { siroz: 0.35 + i * 0.32, o: 0.5 }); });
      const kk = S.dar ? 0.32 : 0.46; return s + karaciger(kis(E.X(p.ctp) - 80 * kk, 40, S.w - 162 * kk), E.Y(se + 1) + 8, kk, { siroz: kis((p.ctp - 4) / 10) }) + yol(`M${n1(E.X(p.ctp))} ${n1(T)}V${n1(E.Y(se + 1))}`, { s: 'ink', w: 1.6, k: true });
    },
    metin: (p) => (p.tur === 'c' ? `Puntuación ${p.ctp}, clase ${p.ctp < 7 ? 'A' : p.ctp < 10 ? 'B' : 'C'}. Las clases agrupan riesgos distintos en una sola casilla: tanto un paciente de 10 puntos como uno de 15 son C ${K(425)}.`
      : `Para un MELD de ${p.meld}, la probabilidad que indica la curva es de aproximadamente ${vir(min(1, meldF(p.meld)))} ${K(425)}.` + (p.meld < 15 ? ` Por debajo de 15 la supervivencia sin trasplante es mejor; con 12–14, un injerto con índice de riesgo del donante bajo puede ser beneficioso ${K(425)}.` : '')) });

  /* ---------- 6 · greft ilacı temizliyor mu? ---------- */
  VIZ.kl39c_nakilli = (el) => model(el, { baslik: 'Aclaramiento de fármacos en el hígado trasplantado', vb: [640, 360], vbDar: [360, 520], hareket: true, p: { d: 'iyi' },
    sec: [{ id: 'd', ad: '', liste: [['iyi', 'Injerto que funciona bien'], ['boz', 'Función de síntesis alterada'], ['pro', 'Se administró propranolol']] }],
    hedef: (p) => ({ akim: p.d === 'pro' ? 0.45 : 1, tem: p.d === 'boz' ? 0.15 : 0.85, asit: p.d === 'boz' ? 1 : 0, ph: p.d === 'boz' ? 0.12 : 0.9 }),
    ciz: (S, t, p, q) => {
      const [ox, oy, k] = S.dar ? [4, 46, 1] : [40, 30, 1], F = (a) => a.map(([x, y]) => [ox + x * k, oy + y * k]);
      const PV = F([[290, 262], [244, 236], [206, 196], [176, 160], [140, 120]]), HA = F([[318, 214], [270, 190], [224, 172], [190, 146], [160, 112]]), HV = F([[140, 110], [150, 74], [186, 40], [206, 14], [208, -14]]), IVC = F([[216, -18], [214, 60], [222, 150], [220, 270]]);
      let s = ''; if (q.asit > 0.03) { const y0 = oy + ara(292, 232, q.asit), W = S.dar ? 350 : 372; let d = `M${ox - 2} ${oy + 292}V${n1(y0)}`; for (let i = 0; i <= 30; i++) d += `L${n1(ox - 2 + W * i / 30)} ${n1(y0 + 4 * sin(i * 0.7 + t * 1.6))}`; s += yol(d + `V${oy + 292}Z`, { f: mix('basic', 26), s: mix('basic', 60), w: 1.2, o: 0.9 }); }
      const KF = q.tem < 0.5 ? mix(ET, 72, mix('muted', 34)) : ET; s += damar([[IVC, 26]], 'basic', { o: 0.55 }) + karaciger(ox + 4, oy + 6, 1.9, { f: KF });
      s += damar([[HV, 16]], 'basic', { o: 0.9 }) + damar([[PV, 8 + 14 * q.akim]], 'basic', { duvar: mix('basic', 60, 'accent') }) + damar([[HA, 4 + 6 * q.akim]], 'crit') + karaciger(ox + 4, oy + 6, 1.9, { f: KF, o: 0.5 });
      const dk = F([[196, 183], [214, 166]]); s += dikis(dk[0][0], dk[0][1], 15, 5, -50) + dikis(dk[1][0], dk[1][1], 10, 4, -62) + dikis(F([[196, 28]])[0][0], F([[196, 28]])[0][1], 12, 4, 24);
      const yolB = eg(PV).concat(eg(HV)), n = Math.round(6 + 10 * q.akim); // ilaç noktaları: karaciğerde dönüşür
      for (let i = 0; i < n; i++) { const u = RM ? (i + 0.5) / n : (t * 0.12 * (0.45 + 0.55 * q.akim) + i / n) % 1, P = S.boyunca(yolB, u), v = rs(i + 3) < q.tem && u > 0.55, sap = (rs(i + 50) - 0.5) * 10; s += v ? yol(`M${n1(P[0] + sap - 3)} ${n1(P[1] - 3)}l6 0l0 6l-6 0Z`, { f: mix('muted', 45), s: 'muted', w: 1 }) : el2(P[0] + sap, P[1], 5, 5, { f: 'accent', s: 'paper', w: 1.2 }); }
      s += akis(S, HA, t, { renk: 'crit', n: 4, hiz: 0.3 * q.akim, r: 3 });
      const yz = (x, y, z, o) => et(S, ox + x, oy + y, z, o); s += yz(S.dar ? 290 : 308, S.dar ? 288 : 272, 'Vena porta', { c: 'k', a: S.dar ? 'middle' : 'start' }) + yz(S.dar ? 344 : 322, S.dar ? 198 : 210, 'Arteria hepática', { c: 'k', a: S.dar ? 'end' : 'start' }) + yz(234, 4, 'Vena hepática → cava', { c: 'k' });
      if (q.asit > 0.5) s += yz(40, 272, 'Ascitis', { c: 'b', renk: 'basic' });
      const [lx, ly] = S.dar ? [24, 372] : [474, 60]; s += el2(lx, ly, 6, 6, { f: 'accent', s: 'paper' }) + S.t(lx + 14, ly + 5, 'Fármaco', { c: 'k' }) + yol(`M${lx - 5} ${ly + 21}h10v10h-10Z`, { f: mix('muted', 45), s: 'muted', w: 1 }) + S.t(lx + 14, ly + 31, 'Metabolito', { c: 'k' });
      const [tx, ty] = S.dar ? [220, 436] : [500, 236]; s += tup(tx, ty, q.ph, 1.2) + S.t(tx + 32, ty - 10, p.d === 'boz' ? ['TP prolongado', 'INR elevado'] : ['TP/INR', 'normal'], { c: 'b k', renk: p.d === 'boz' ? 'crit' : 'ok' });
      const cik = (S.dar ? [24, 440] : [474, 120]); s += S.t(cik[0] - 6, cik[1], 'Aclarado', { c: 'k' }) + kutuP(cik[0] - 6, cik[1] + 8, 120, 14, { r: 7 }) + kutuP(cik[0] - 6, cik[1] + 8, max(8, 120 * q.tem * q.akim), 14, { r: 7, f: mix('accent', 65), s: 'accent' });
      return s;
    },
    metin: (p) => ({ iyi: `Los fármacos se metabolizan con normalidad ${K(425)}. Los anillos de sutura son las conexiones vasculares del injerto.`, boz: `El TP puede alargarse y el INR elevarse; pueden hacer falta vitamina K o plasma fresco congelado, y el sedante se da con cautela ${K('425–426')}.`, pro: `Disminuye el flujo de entrada. Evite los fármacos que reducen el flujo sanguíneo hepático ${K(426)}.` }[p.d]) });

  /* ---------- 7 · greft tipleri ---------- */
  const MIDE = 'M186 6L198 6C199 22 203 30 209 30C213 14 237 8 253 24C273 44 269 88 247 112C227 134 193 140 169 134L159 131L161 114C183 116 201 110 207 96C211 84 197 62 191 44C188 32 186 20 186 6Z';
  const PANK = 'M140 134C150 126 164 138 182 140C208 142 232 128 262 122C271 121 272 132 264 136C240 152 210 162 184 160C172 160 166 170 154 170C140 170 134 144 140 134Z';
  const DUO = [[164, 122], [142, 118], [128, 132], [129, 160], [146, 178], [178, 174], [202, 166]];
  const JEJ = [[204, 172], [216, 196], [190, 214], [130, 210], [104, 220], [114, 236], [160, 232], [208, 236], [214, 252], [184, 260], [126, 256], [104, 268], [118, 282], [164, 278], [204, 284], [196, 302], [150, 302], [110, 304], [90, 306]];
  const KOL = [[86, 326], [70, 312], [64, 262], [64, 210], [76, 186], [122, 190], [172, 196], [222, 188], [246, 178], [252, 208], [250, 268], [240, 304], [208, 322], [176, 328], [166, 350]];
  const GR = { ib: ['b'], kb: ['k', 'b'], mm: ['m', 'b'], mv: ['k', 'm', 'b'] };
  const organlar = (v, yalniz) => { // v: nakledilen organ kümesi
    const C = (o, f) => (v.has(o) ? f(false) : yalniz ? '' : f(true)), g0 = { f: mix('muted', 26), s: mix('muted', 62) };
    return C(v.has('m') ? 'm' : 'p', (z) => kivrim(DUO, 16, { gri: z })) + C('b', (z) => kivrim(JEJ, 17, { gri: z })) + C('p', (z) => yol(PANK, { f: z ? g0.f : mix('warn', 48), s: z ? g0.s : 'warn', w: 1.6 }) + yol('M152 150C176 152 214 148 258 130', { s: z ? g0.s : 'warn', w: 1.2 }) + yol('M170 146l4 8M190 148l3 9M210 144l5 8M230 138l5 8', { s: z ? g0.s : 'warn', w: 1.2, o: 0.7 }))
      + C('m', (z) => yol(MIDE, { f: z ? g0.f : mix('clin', 34), s: z ? g0.s : 'clin', w: 1.9 }) + yol('M222 30C240 44 246 76 226 104M236 28C256 50 256 84 238 108', { s: z ? g0.s : 'clin', w: 1.2, o: 0.6 }))
      + (v.has('c') ? kivrim(KOL.slice(0, 5), 23, { hal: 1, f: mix('ok', 26), s: 'ok' }) + (yalniz ? '' : kivrim(KOL.slice(4), 23, { gri: 1, hal: 1 })) : yalniz ? '' : kivrim(KOL, 23, { gri: 1, hal: 1 }))
      + C('k', (z) => (z ? grp('translate(26 8) scale(1.02)', yol(KC, { ...g0, w: 2 }) + yol('M97 9C93 26 93 42 99 62', { s: g0.s, w: 1.3 })) : karaciger(26, 8, 1.02)));
  };
  VIZ.kl39c_greft = (el) => model(el, { baslik: 'Órganos trasplantados en los cuatro tipos de injerto intestinal', vb: [640, 420], vbDar: [360, 500], p: { tip: 'ib', pan: false, kol: false },
    sec: [{ id: 'tip', ad: '', liste: [['ib', 'Intestino delgado'], ['kb', 'Hígado-intestino'], ['mm', 'Multivisceral modificado'], ['mv', 'Multivisceral']] }],
    degis: (p) => { if (p.tip === 'ib') p.pan = false; }, ac: [{ id: 'pan', ad: 'Añadir páncreas', goster: (p) => p.tip !== 'ib' }, { id: 'kol', ad: 'Añadir segmento de colon' }],
    ciz: (S, t, p) => {
      const v = new Set(GR[p.tip]); if (p.pan) v.add('p'); if (p.kol) v.add('c');
      const k = S.dar ? 1.22 : 1.03, x = S.dar ? -22 : -6, y = S.dar ? 26 : 24;
      const ad = (X, ek) => { const L = [['k', 92, 62, 'Hígado'], ['m', 238, 74, 'Estómago'], ['b', 158, 247, 'Intestino delgado'], ['p', 212, 152, 'Páncreas'], ['c', 88, 222, 'Colon']]; return L.filter((q) => v.has(q[0])).map((q) => et(S, X + q[1] * k, y + q[2] * k, q[3], { a: 'middle', c: 'k b' })).join('') + (ek || ''); };
      let s = S.t(S.dar ? 14 : 22, 16, 'Abdomen del receptor', { c: 'b' }) + grp(`translate(${x} ${y}) scale(${k})`, organlar(v, false) + dikis(204, 178, 11, 4, 20) + dikis(94, 306, 4, 11) + (v.has('m') ? dikis(192, 12, 9, 3) : '') + (v.has('k') ? dikis(112, 14, 12, 4) : '')) + (S.dar ? ad(x) : '');
      if (!S.dar) s += yol('M318 20V386', { s: 'line', w: 1.4, k: true }) + S.t(344, 16, 'Injerto solo', { c: 'b' }) + grp(`translate(318 ${y}) scale(${k})`, damar([[[[176, 214], [172, 190], [174, 170]], 8]], 'crit', { o: 0.95 }) + damar([[[[160, 214], [154, 190], [150, v.has('k') ? 104 : 170]], 10]], 'basic', { o: 0.95 }) + organlar(v, true)) + ad(318);
      const ly = S.dar ? 488 : 412; return s + el2(S.dar ? 20 : 28, ly - 5, 8, 6, { f: PEMBE, s: mix('crit', 58, 'warn') }) + S.t(S.dar ? 34 : 42, ly, 'Trasplantado (en color)', { c: 'k' }) + el2(S.dar ? 196 : 190, ly - 5, 8, 6, { f: mix('muted', 26), s: mix('muted', 62) }) + S.t(S.dar ? 210 : 204, ly, 'Órgano propio del receptor', { c: 'k' });
    },
    metin: (p) => ({ ib: 'Trasplante de intestino delgado: no incluye estómago ni hígado', kb: 'Trasplante hígado-intestino: hígado e intestino delgado; sin estómago', mm: 'Trasplante multivisceral modificado: estómago e intestino; sin hígado', mv: 'Trasplante multivisceral: intestino, estómago e hígado juntos' }[p.tip]) + ` ${K(426)}.` + (p.pan ? ` El páncreas se añade para facilitar la intervención y, a veces, para tratar la insuficiencia pancreática ${K(426)}.` : '') + (p.kol ? ` También puede añadirse un segmento de colon ${K(426)}.` : '') });

  /* ---------- 8 · bağırsak nakli sağkalımı ---------- */
  VIZ.kl39c_sagkalim = (el) => model(el, { baslik: 'Supervivencia de los pacientes tras el trasplante intestinal', vb: [640, 416], vbDar: [360, 410], p: { y: '1' },
    sec: [{ id: 'y', ad: 'Tras el trasplante', liste: [['1', '1 año'], ['5', '5 años'], ['10', '10 años']] }],
    ciz: (S, t, p) => {
      const V = [[0, 100], [1, 76], [5, 56], [10, 43]], E = eks(S, { x: 58, y: 20, w: S.dar ? 286 : 560, h: 220, xr: [0, 10], yr: [0, 100], xt: [0, 1, 5, 10], yt: [0, 20, 40, 60, 80, 100], xad: 'Años tras el trasplante', yad: 'Supervivencia del paciente (%)' }), i = { 1: 1, 5: 2, 10: 3 }[p.y], P = V.map(([a, b]) => [E.X(a), E.Y(b)]);
      let s = E.s + yol(`M${n1(P[i][0])} ${n1(P[i][1])}V${n1(E.Y(0))}`, { s: 'accent', w: 10, o: 0.25, cap: 'butt' }) + yol(D(P.slice(1)), { s: 'accent', w: 2.4, k: '7 6' });
      P.forEach((q, j) => { if (!j) return; s += el2(q[0], q[1], j === i ? 9 : 6, j === i ? 9 : 6, { f: j ? 'accent' : 'paper', s: j ? 'paper' : 'accent', w: 2 }); if (j) s += et(S, q[0] + (j === 3 ? -8 : 6), q[1] - 15, V[j][1] + '\x25', { a: j === 3 ? 'end' : 'start', c: 'b' }); });
      const n = V[i][1] / 10, w = S.dar ? 33 : 56, kk = w / 94, yy = 322, x0 = S.dar ? 18 : 48, d = D(eg(BG));
      const ik = (x, renk) => grp(`translate(${n1(x)} ${yy}) scale(${n1(kk * 100) / 100})`, yol(d, { s: renk ? mix('crit', 58, 'warn') : mix('muted', 45), w: 19 }) + yol(d, { s: renk ? mix(mix('crit', 70, 'warn'), 48) : mix('muted', 12), w: 14.5 }));
      let gri = '', dolu = ''; for (let j = 0; j < 10; j++) { gri += ik(x0 + j * w, 0); dolu += ik(x0 + j * w, 1); }
      s += gri + kirp('sag', `<rect x="${x0 - 10}" y="${yy - 20}" width="${n1(10 + n * w - (n % 1 ? w * 0.16 : 16 * kk))}" height="90"/>`, dolu);
      return s + S.t(S.w / 2, yy + 70 * kk + 34, `De cada 10 receptores viven: ≈ ${vir(n, 1)}`, { a: 'middle', c: 'b' });
    },
    metin: (p) => `Supervivencia a ${p.y} año(s): ${{ 1: 76, 5: 56, 10: 43 }[p.y]}%${{ 1: '', 5: '', 10: '' }[p.y]} ${K(426)}. ${p.y === '10' ? `En este periodo la supervivencia estaba por detrás de la de otros trasplantes de órganos ${K(426)}.` : ''}` });

  /* ---------- 9–10 · resimler ---------- */
  VIZ.kl39c_cerrahi = (el) => SEKIL.cizim(el, { baslik: 'Anastomosis en el injerto intestinal aislado', giris: `¿Por dónde entra y por dónde sale la sangre? Toque los números. ${K(426)}`,
    gorunumler: [{ ad: 'De frente', resim: '../img/klinik/39c-bagirsak.webp', en: 1024, boy: 1280, noktalar: [
      { x: 541, y: 245, ad: 'Entrada arterial: AMS', metin: `La sangre llega desde la aorta del receptor a la arteria mesentérica superior del donante ${K('426–427')}.` },
      { x: 337, y: 186, ad: 'Salida venosa: vena porta del donante', metin: `La vena porta del donante se une a la vena porta o a la vena cava inferior del receptor ${K(426)}. Aquí se ve la conexión portal ${K('426–427')}.` },
      { x: 755, y: 418, ad: 'Anastomosis proximal', metin: `Tras la reperfusión del injerto se restablece la continuidad del intestino proximal ${K(426)}.` },
      { x: 540, y: 714, ad: 'Intestino delgado del donante', metin: `El injerto aislado es habitual en el intestino corto, los trastornos de motilidad y el tumor desmoide ${K(426)}.` },
      { x: 300, y: 986, ad: 'Anastomosis ileocólica', metin: `El colon del receptor puede unirse al íleon del donante mediante una anastomosis terminolateral ${K(426)}. El colon aumenta la absorción de líquidos y electrolitos ${K('426–427')}.` },
      { x: 100, y: 1048, ad: 'Ileostomía temporal', metin: `Evita la tensión sobre el injerto y permite vigilar el rechazo mediante endoscopia ${K(426)}.` }] }] });
  VIZ.kl39c_damar = (el) => SEKIL.cizim(el, { baslik: 'Grandes venas que se evalúan antes del trasplante intestinal', giris: `Cada vena tiene una función en la cirugía. Toque los números. ${K('427–428')}`,
    gorunumler: [{ ad: 'De frente', resim: '../img/klinik/39c-damar.webp', en: 1024, boy: 1280, noktalar: [
      { x: 411, y: 105, ad: 'Vena yugular interna derecha', metin: `Aquí pueden colocarse, por separado o en paralelo, la cánula de retorno del baipás y el catéter de cuatro luces ${K(428)}. Si está ocluida, se planifica de antemano otra vía supradiafragmática ${K(428)}.` },
      { x: 669, y: 183, ad: 'Vena subclavia izquierda', metin: `En el baipás venovenoso es una opción para el retorno, junto con la vena yugular y la braquial ${K(428)}.` },
      { x: 439, y: 317, ad: 'Vena cava superior', metin: `La obstrucción parcial o completa puede hacerse evidente con la sobrecarga de líquidos o el ejercicio y puede ser una contraindicación para injertos que incluyen el hígado ${K(427)}.` },
      { x: 578, y: 589, ad: 'Diafragma', metin: `En un injerto que incluye el hígado, el acceso debe estar por encima de este nivel; la cava inferior puede pinzarse en la cirugía ${K(427)}.` },
      { x: 446, y: 768, ad: 'Vena cava inferior', metin: `En un injerto que incluye el hígado puede cerrarse parcial o totalmente ${K(427)}.` },
      { x: 343, y: 1170, ad: 'Venas femorales', metin: `En el receptor de un injerto intestinal aislado se comprueba que ambas estén permeables ${K(427)}. En el baipás venovenoso se puede extraer sangre por aquí ${K(428)}.` }] }] });

  /* ---------- 11 · cihazlar ve hatlar ---------- */
  const hat = (pts, renk, w = 9) => { const d = D(eg(pts)); return yol(d, { s: mix('muted', 80), w: w + 3 }) + yol(d, { s: mix(renk, 34), w }) + yol(d, { s: 'white', w: 1.6, o: 0.4 }); };
  VIZ.kl39c_devre = (el) => model(el, { baslik: 'Líneas de baipás, hemofiltración, recuperación de sangre y infusión rápida', vb: [640, 420], vbDar: [360, 620], hareket: true, p: { c: 'vvb', kir: false, ph: false },
    sec: [{ id: 'c', ad: '', liste: [['vvb', 'Baipás (BVV)'], ['hf', 'Hemofiltración'], ['hk', 'Recuperación de sangre'], ['hi', 'Infusión rápida']] }],
    ac: [{ id: 'kir', ad: 'Intestino abierto', goster: (p) => p.c === 'hk' }, { id: 'ph', ad: 'Coágulo en el filtro', goster: (p) => p.c === 'hf' }],
    ciz: (S, t, p) => {
      const D2 = S.dar, dur = (p.c === 'hk' && p.kir) || (p.c === 'hf' && p.ph), T = dur ? 0 : t;
      const IJ = [[122, 12], [126, 44], [142, 70]], IJL = [[198, 12], [194, 44], [160, 70]], SCR = [[40, 62], [80, 54], [128, 58]], SCL = [[278, 62], [238, 54], [186, 58]], SVC = [[148, 66], [150, 92], [150, 118]], IVC = [[160, 166], [164, 230], [164, 300], [162, 340]], FR = [[162, 336], [138, 364], [122, 412]], FL = [[162, 336], [188, 364], [204, 412]], PV = [[232, 286], [206, 262], [176, 246], [132, 226]];
      let s = damar([[IVC, 17], [FR, 11], [FL, 11]], 'basic') + karaciger(34, 172, 0.92) + damar([[PV, 12]], 'basic', { duvar: mix('basic', 60, 'accent') }) + grp('translate(218 278) scale(1.1)', yol(D(eg(BG)), { s: mix('crit', 55, 'warn'), w: 19 }) + yol(D(eg(BG)), { s: PEMBE, w: 15.5 }))
        + damar([[IJ, 10], [IJL, 10], [SCR, 9], [SCL, 9], [SVC, 16]], 'basic') + kalp(126, 92, 0.72, t);
      s += akis(S, IVC.slice().reverse(), t, { renk: 'basic', n: 3, hiz: 0.2, r: 3 });
      const et2 = (x, y, z, o) => et(S, x, y, z, { c: 'k', ...o }); s += et2(64, 222, 'Hígado', { c: 'k b' }) + et2(108, 398, 'Femoral', { a: 'end' }) + et2(D2 ? 262 : 252, D2 ? 264 : 380, D2 ? 'Hipertensión' : 'Intestino', { a: D2 ? 'start' : 'middle' });
      const O = D2 ? [60, 452] : [450, 130]; // cihaz merkezi
      if (p.c === 'vvb') {
        const A = D2 ? [[122, 408], [150, 430], [196, 440], [224, 490]] : [[204, 410], [290, 414], [372, 370], [420, 286]], B = D2 ? [[214, 270], [300, 300], [326, 400], [290, 452], [240, 490]] : [[214, 268], [300, 250], [372, 250], [420, 276]], R = D2 ? [[196, 500], [60, 500], [18, 420], [14, 140], [60, 22], [124, 22]] : [[470, 236], [470, 130], [404, 36], [270, 9], [160, 8], [124, 18]], P = D2 ? [226, 516] : [452, 286];
        s += hat(A, 'basic') + hat(B, 'basic') + hat(R, 'basic', 10) + akis(S, A, t, { renk: 'basic', n: 5, hiz: 0.35, r: 3.6 }) + akis(S, B, t, { renk: 'accent', n: 5, hiz: 0.35, r: 3.6 }) + akis(S, R, t, { renk: 'basic', n: 8, hiz: 0.22, r: 3.6 });
        let im = ''; for (let i = 0; i < 6; i++) im += yol('M0 0Q14 -6 24 -22', { s: 'accent', w: 4 }).replace('<path', `<path transform="rotate(${n1(i * 60 + (RM ? 0 : t * 260))})"`);
        s += grp(`translate(${P[0]} ${P[1]})`, kutuP(-50, -46, 100, 108, { f: mix('muted', 16), s: 'muted', r: 12 }) + el2(0, 0, 37, 37, { f: mix('basic', 16), s: 'basic', w: 3 }) + im + el2(0, 0, 6, 6, { f: 'ink' }) + kutuP(-34, 44, 68, 12, { f: EKRAN, s: 'muted', r: 3 }) + yol(`M-28 50${[...Array(14)].map((_, i) => `L${-28 + i * 4.2} ${n1(50 + 3 * sin(i + t * 5))}`).join('')}`, { s: 'ok', w: 1.6 }));
        s += S.t(P[0] + (D2 ? -62 : 62), P[1] + (D2 ? 24 : 6), ['Bomba', 'centrífuga'], { c: 'k b', a: D2 ? 'end' : 'start' }) + et2(D2 ? 130 : 480, D2 ? 596 : 92, 'Retorno: VYI, subclavia o braquial', { a: D2 ? 'middle' : 'start' }).replace(/Dönüş: IJ, subklavyen ya da brakiyal/, D2 ? 'Retorno: yugular, subclavia o braquial' : 'Retorno: yugular,');
        if (!D2) s += et2(480, 110, 'subclavia o', {}) + et2(480, 128, 'vena braquial', {});
        s += et2(D2 ? 232 : 300, D2 ? 432 : 394, 'Femoral y/o portal', { a: D2 ? 'middle' : 'start' });
      } else if (p.c === 'hf') {
        const F0 = D2 ? [204, 520] : [470, 214], G = D2 ? [[264, 62], [336, 90], [346, 300], [326, 426], [204, 440]] : [[264, 62], [330, 70], [400, 92], [470, 130]], H = D2 ? [[204, 598], [60, 602], [20, 520], [22, 448], [300, 432], [322, 300], [312, 110], [262, 72]] : [[470, 300], [470, 350], [380, 356], [330, 250], [306, 110], [258, 72]];
        s += hat(H, 'basic', 7) + hat(G, 'basic', 7) + akis(S, G, T, { renk: 'basic', n: dur ? 0 : 6, hiz: 0.25, r: 3.2 }) + akis(S, H, T, { renk: 'accent', n: dur ? 0 : 7, hiz: 0.2, r: 3.2 });
        let f = ''; for (let i = 0; i < 9; i++) f += yol(`M${-20 + i * 5} -54V54`, { s: p.ph ? mix('crit', 70, 'ink') : mix('crit', 45), w: 3.4 });
        if (p.ph) for (let i = 0; i < 12; i++) f += el2(-18 + 36 * rs(i), -48 + 96 * rs(i + 8), 6, 8, { f: mix('crit', 80, 'ink') });
        s += grp(`translate(${F0[0]} ${F0[1]})`, yol('M-27 -62H27V62H-27Z', { f: mix('basic', 12), s: 'basic', w: 2 }) + f + yol('M-27 -62L-10 -84H10L27 -62ZM-27 62L-10 84H10L27 62Z', { f: mix('crit', 42), s: 'muted', w: 1.8 }) + yol('M27 32H50', { s: 'muted', w: 8 }) + yol('M27 32H50', { s: mix('warn', 30), w: 5 }));
        const K0 = [F0[0] + 50, F0[1] + 32], Kb = [F0[0] + 92, F0[1] + (D2 ? 26 : 78)]; s += hat([K0, [K0[0] + 34, K0[1] + (D2 ? -22 : 4)], [Kb[0], Kb[1] - 40]], 'warn', 5) + torba(Kb[0], Kb[1], 'warn', 0.9);
        if (!dur) for (let i = 0; i < 4; i++) { const u = RM ? i / 4 : (t * 0.3 + i / 4) % 1, P = S.boyunca([[F0[0] + 10, F0[1] + 10], [F0[0] + 27, F0[1] + 32], K0, [K0[0] + 34, K0[1] + (D2 ? -22 : 4)], [Kb[0], Kb[1] - 34]], u); s += el2(P[0], P[1], 8, 8, { f: 'clin', s: 'paper', w: 1 }) + `<text x="${n1(P[0])}" y="${n1(P[1] + 4)}" text-anchor="middle" style="font-size:10px;font-weight:700;fill:var(--paper)">K</text>`; }
        s += hat([[64, 10], [110, 26], [130, 58], [146, 92]], 'accent', 5) + et2(D2 ? 6 : 8, 30, 'Vía de vasoactivos', { renk: 'accent' }).replace('y="30"', 'y="38"') + et2(D2 ? 262 : 250, D2 ? 34 : 34, 'Catéter de doble luz', { a: D2 ? 'middle' : 'start' });
        s += S.t(D2 ? 150 : 396, D2 ? 520 : 214, p.ph ? ['Filtro', 'obstruido'] : ['Hemo-', 'filtro'], { a: 'middle', c: 'k b', renk: p.ph ? 'crit' : 'ink' }) + S.t(Kb[0] + (D2 ? 0 : 30), Kb[1] + (D2 ? 56 : 6), D2 ? 'Líquido residual' : ['Líquido', 'residual'], { a: D2 ? 'middle' : 'start', c: 'k' });
      } else if (p.c === 'hk') {
        const C = D2 ? [150, 520] : [430, 214], A = D2 ? [[256, 300], [326, 340], [320, 430], [170, 444], [150, 470]] : [[262, 300], [330, 330], [372, 250], [372, 140], [430, 162]], W = D2 ? [280, 530] : [545, 190];
        s += hat(A, 'crit', 9) + (p.kir ? '' : akis(S, A, t, { renk: 'crit', n: 6, hiz: 0.3, r: 3.6 }));
        s += yol('M262 300L240 290', { s: 'ink', w: 12 }) + yol('M262 300L240 290', { s: mix('muted', 40), w: 8 });
        if (p.kir) s += [0, 1, 2, 3, 4, 5].map((i) => el2(232 + 34 * rs(i), 296 + 40 * rs(i + 4), 3.5, 2.6, { f: mix('warn', 80, 'ink') })).join('') + carpi(262, 300, 13);
        const aci = RM ? 0 : t * 300; s += grp(`translate(${C[0]} ${C[1]})`, kutuP(-54, -52, 108, 120, { f: mix('muted', 14), s: 'muted', r: 12 }) + yol('M-16 -46H16L22 -34Q44 20 34 36H-34Q-44 20 -22 -34Z', { f: mix('basic', 10), s: 'muted', w: 2 }) + yol('M-25 -18Q-40 20 -32 34H-12V-18ZM25 -18Q40 20 32 34H12V-18Z', { f: mix('crit', 66) }) + yol('M-12 -18V34M12 -18V34', { s: mix('warn', 60), w: 3 }) + yol(`M${n1(-30 * cos(aci / 57))} 12L${n1(30 * cos(aci / 57))} 12`, { s: 'white', w: 3, o: 0.5 }) + el2(0, 50, 32, 8, { f: mix('muted', 45), s: 'ink', w: 1.2 }) + yol(`M${n1(28 * sin(aci / 57))} 50h4`, { s: 'ink', w: 4 }));
        const Y = [[C[0] + 20, C[1] - 46], [C[0] + 60, C[1] - 70], [W[0], W[1] - 40]], G = D2 ? [[W[0], W[1] + 32], [300, 596], [30, 600], [10, 470], [12, 120], [44, 62]] : [[W[0], W[1] + 30], [W[0] + 14, 296], [622, 150], [540, 40], [420, 18], [300, 40], [276, 60]];
        s += hat(G, 'crit', 7) + hat(Y, 'crit', 6) + torba(W[0], W[1], 'crit', 0.95) + akis(S, G, t, { renk: 'crit', n: 8, hiz: 0.14, r: 3.2 });
        if (p.kir) { const BN = D2 ? [52, 520] : [492, 340]; s += hat(D2 ? [[52, 552], [74, 580], [112, 562]] : [[480, 330], [440, 318], [430, 284]], 'crit', 6) + torba(BN[0], BN[1], 'crit', 0.85) + S.t(BN[0] + (D2 ? -4 : 28), BN[1] + (D2 ? -42 : 10), D2 ? 'Sangre del banco' : ['Sangre del banco', 'se lava'], { a: D2 ? 'middle' : 'start', c: 'k b' }); }
        s += et(S, C[0], C[1] + (D2 ? -60 : 88), 'Copa giratoria', { a: 'middle', c: 'k b' }) + et(S, W[0], W[1] + (D2 ? -50 : -62), 'Sangre lavada', { a: 'middle', c: 'k' });
      } else {
        const C = D2 ? [170, 500] : [452, 210], TB = D2 ? [300, 480] : [452, 70], G = D2 ? [[170, 566], [60, 590], [16, 480], [12, 130], [44, 62]] : [[452, 292], [400, 340], [330, 260], [312, 110], [274, 62]];
        s += hat(D2 ? [[TB[0], TB[1] + 32], [290, 560], [230, 440], [186, 432]] : [[TB[0], TB[1] + 28], [TB[0], 130]], 'crit', 9) + torba(TB[0], TB[1], 'crit', 1.05) + hat(G, 'crit', 12) + akis(S, G, t, { renk: 'crit', n: 12, hiz: 0.5, r: 4.4 });
        let b = ''; for (let i = 0; i < 6; i++) b += `M-26 ${-40 + i * 15}H26Q34 ${-32.5 + i * 15} 26 ${-25 + i * 15}H-26`; s += grp(`translate(${C[0]} ${C[1]})`, kutuP(-46, -70, 92, 144, { f: mix('muted', 14), s: 'muted', r: 12 }) + kutuP(-37, -50, 74, 102, { f: mix('warn', 26), s: 'warn', r: 8 }) + yol(b, { s: mix('crit', 85, 'ink'), w: 7 }) + yol(b, { s: mix('crit', 50), w: 4 }) + kutuP(-28, 56, 56, 12, { f: EKRAN, s: 'muted', r: 3 }) + yol(`M-22 62H${n1(-22 + 44 * (RM ? 0.7 : (t * 0.5) % 1))}`, { s: 'warn', w: 3 }));
        s += S.t(C[0] + (D2 ? -56 : 60), C[1] + 4, ['Infusor rápido', 'con calentador'], { a: D2 ? 'end' : 'start', c: 'k b' }) + et2(D2 ? 8 : 252, D2 ? 34 : 34, 'Cánula gruesa aparte', {});
      }
      return s;
    },
    metin: (p) => (p.c === 'vvb' ? `La sangre sale por la vena femoral y/o portal y vuelve a la vena yugular interna, subclavia o braquial ${K(428)}. Reduce la presión portal y ayuda a mantener el gasto cardiaco; algunos profesionales consideran que el baipás los distrae ${K(428)}.`
      : p.c === 'hf' ? (p.ph ? `Un coágulo en el filtro o en la unidad de calentamiento interrumpe con frecuencia la hemodiafiltración ${K(428)}.` : `El catéter de doble luz se coloca preferentemente en una vena central distinta de la utilizada para administrar los fármacos vasoactivos ${K(428)}. El filtro elimina el potasio ${K(428)}.`)
      : p.c === 'hk' ? (p.kir ? `En caso de contaminación no se recoge sangre del campo quirúrgico ${K(428)}. Si no hay hemofiltración, el aparato puede usarse para lavar la sangre del banco ${K(428)}.` : `La sangre del campo quirúrgico se recoge, se lava y se devuelve al paciente ${K(428)}. Puede usarse hasta que se abra el intestino o la fístula ${K(428)}.`)
      : `Las cánulas de infusión rápida son independientes de la línea de fármacos vasoactivos ${K(428)}.`) });

  /* ---------- 12 · reperfüzyon ---------- */
  const RPF = { // göreli izler, x: klemp açıldıktan sonra
    oab: (x, q) => 0.72 - (x < 0 ? 0 : (0.05 + 0.42 * q.kp) * (1 - exp(-x / 0.25)) * exp(-x / 1.7)),
    k: (x, q) => 0.22 + (x < 0 ? 0 : (0.05 + (0.72 - 0.24 * q.hd) * q.kp) * (1 - exp(-x / 0.3)) * exp(-x / 2)),
    isi: (x, q) => 0.8 - (x < 0 ? 0 : (0.05 + (0.46 + 0.2 * q.hd) * q.kp) * (1 - exp(-x / 0.7)) * exp(-max(0, x - 0.5) / (3 + 4.5 * q.hd))) };
  VIZ.kl39c_reper = (el) => model(el, { baslik: 'PAM, potasio y temperatura en la reperfusión', vb: [640, 440], vbDar: [360, 500], hareket: true, p: { g: 'kom', hd: false },
    sec: [{ id: 'g', ad: '', liste: [['bag', 'Solo intestino'], ['kom', 'Compuesto con hígado']] }], ac: [{ id: 'hd', ad: 'Hemodiafiltración en marcha' }],
    hedef: (p) => ({ kp: p.g === 'kom' ? 1 : 0, hd: p.hd ? 1 : 0 }),
    ciz: (S, t, p, q) => {
      const x = RM ? 5 : min(6, -1 + (t % 9.5) * 0.95), kom = p.g === 'kom', ac = yum(0, 1.2, x), ac2 = yum(0.5, 1.8, x), bx = S.dar ? 30 : 150;
      const soluk = mix('muted', 26, mix('warn', 12)), canli = (u, f, z = soluk) => `color-mix(in srgb, ${f} ${n1(u * 100)}%, ${z})`;
      const PA = [[bx + 290, 112], [bx + 240, 112], [bx + 190, 102], [bx + 146, 84], [bx + 112, 58]], PV = [[bx + 290, 136], [bx + 236, 136], [bx + 186, 130], [bx + 130, 112], [bx + 100, 70]];
      let s = '';
      const A = kom ? PA : [[bx + 290, 80], [bx + 210, 80], [bx + 140, 74]], V = kom ? PV : [[bx + 290, 106], [bx + 210, 106], [bx + 140, 98]];
      s += damar([[A, 8]], 'crit', { o: 1 }) + damar(kom ? [[V, 12], [[[bx + 44, 130], [bx + 80, 108], [bx + 106, 84]], 8]] : [[V, 12]], 'basic', { duvar: mix('basic', 60, 'accent') });
      const bg = D(eg(BG)), bu = kom ? max(ac, ac2) : ac; s += grp(`translate(${bx + (kom ? 6 : 70)} ${kom ? 86 : 34}) scale(${kom ? 0.86 : 1.35})`, yol(bg, { s: canli(bu, mix('crit', 58, 'warn'), mix('muted', 70)), w: 19 }) + yol(bg, { s: canli(bu, mix(mix('crit', 70, 'warn'), 40)), w: 15.5 }) + yol(bg, { s: 'white', w: 2.4, o: 0.35 }));
      if (kom) s += karaciger(bx + 40, 12, 0.86, { f: canli(ac * 0.4 + ac2 * 0.6, ET) });
      if (x > 0) s += akis(S, A, t, { renk: 'crit', n: 4, hiz: 0.6, r: 3.2 }); if (x > (kom ? 0.5 : 0)) s += akis(S, V, t, { renk: 'basic', n: 4, hiz: 0.5, r: 3.6, ters: !kom });
      s += grp(`translate(0 ${n1(-22 * yum(0, 0.3, x))})`, klemp(bx + 196, kom ? 104 : 80, -90, 0.6), 1 - 0.85 * yum(0, 0.4, x)) + (kom ? grp(`translate(0 ${n1(22 * yum(0.5, 0.8, x))})`, klemp(bx + 186, 130, 90, 0.6), 1 - 0.85 * yum(0.5, 0.9, x)) : '');
      s += et(S, A[0][0] + 6, A[0][1] - 14, kom ? 'Arteria hepática' : 'AMS', { a: 'end', c: 'k', renk: 'crit' }) + et(S, V[0][0] + 6, V[0][1] + 24, kom ? 'Vía portal' : 'Vena del injerto', { a: 'end', c: 'k', renk: 'basic' });
      const L = S.dar ? 16 : 130, W = S.dar ? 330 : 494, X = (v) => L + (v + 1) / 7 * W, y0 = 186, h = S.dar ? 76 : 62, ar = S.dar ? 92 : 72;
      [['oab', 'PAM', 'crit'], ['k', 'Potasio', 'clin'], ['isi', S.dar ? 'Temperatura central' : ['Temperatura', 'central'], 'basic']].forEach(([id, ad, r], i) => {
        const yb = y0 + i * ar, Y = (v) => yb + h - v * h, f = RPF[id], P = [], G = []; for (let j = 0; j <= 140; j++) { const v = -1 + 7 * j / 140; G.push([X(v), Y(f(v, q))]); if (v <= x) P.push([X(v), Y(f(v, q))]); }
        s += kutuP(L, yb, W, h, { r: 6 }) + yol(`M${L} ${n1(Y(f(-1, q)))}H${L + W}`, { s: 'line', w: 1.4, k: '3 5' }) + yol(D(G), { s: r, w: 2, o: 0.28 }) + (P.length > 1 ? yol(D(P), { s: r, w: 3.4 }) : '') + el2(X(x), Y(f(x, q)), 5.5, 5.5, { f: r, s: 'paper', w: 1.6 });
        s += S.dar ? et(S, L + W - 8, yb + (id === 'k' ? 18 : h - 8), ad, { a: 'end', c: 'k b', renk: r }) : S.t(L - 10, yb + (Array.isArray(ad) ? 28 : 36), ad, { a: 'end', c: 'k b', renk: r });
      });
      const yA = y0 + 2 * ar + h; return s + yol(`M${n1(X(0))} ${y0 - 8}V${yA}`, { s: 'ink', w: 2, k: true }) + S.t(X(0), yA + 18, 'Despinzamiento', { a: S.dar ? 'start' : 'middle', c: 'k b' }).replace(`x="${n1(X(0))}"`, `x="${n1(X(0) - (S.dar ? 30 : 0))}"`) + S.t(L + W, yA + 18, 'Tiempo relativo →', { a: 'end', c: 'k m' });
    },
    metin: (p) => (p.g === 'bag' ? `La reperfusión del injerto intestinal aislado suele transcurrir sin problemas ${K(428)}. La desviación se espera en el injerto compuesto grande que incluye el hígado ${K(428)}.` : `Se restablece el flujo de forma secuencial por la arteria hepática y la vena porta ${K(428)}. La reperfusión de una gran masa de tejido puede causar hiperpotasemia e hipotensión transitoria ${K(428)}.`) + (p.hd ? ` La hemodiafiltración puede ayudar a prevenir la hiperpotasemia y la acidosis; su beneficio no está demostrado ${K(428)}. La recuperación de la temperatura puede retrasarse ${K(428)}.` : '') });

  /* ---------- 13 · stoma ---------- */
  VIZ.kl39c_stoma = (el) => model(el, { baslik: 'Evaluación de la perfusión del injerto mediante endoscopia del estoma y Doppler', vb: [640, 370], vbDar: [360, 505], hareket: true, p: { d: 'iyi' },
    sec: [{ id: 'd', ad: '', liste: [['iyi', 'Buena perfusión'], ['az', 'Menor flujo arterial'], ['bi', 'Biopsia']] }],
    hedef: (p) => ({ a: p.d === 'az' ? 0.12 : 1, f: p.d === 'bi' ? 1 : 0 }),
    ciz: (S, t, p, q) => {
      const M = `color-mix(in srgb, ${mix(mix('crit', 75, 'warn'), 46)} ${n1(q.a * 100)}%, ${mix(mix(MOR, 60, 'muted'), 52)})`, MK = `color-mix(in srgb, ${mix('crit', 72, 'warn')} ${n1(q.a * 100)}%, ${mix(MOR, 60, 'muted')})`;
      let s = [['M0 108H132V118H0ZM198 108H404V118H198Z', DERI, mix('crit', 45)], ['M0 118H132V146H0ZM198 118H404V146H198Z', YAG, mix('warn', 50)], ['M0 146H132V176H0ZM198 146H404V176H198Z', KAS, mix('crit', 70)], ['M0 176H132V181H0ZM198 176H404V181H198Z', mix('muted', 30), 'muted']].map(([d, f, k]) => yol(d, { f, s: k, w: 1 })).join('');
      for (let i = 0; i < 30; i++) { const x = 6 + i * 13.6; if (x < 124 || x > 204) s += yol(`M${n1(x)} 152q5 10 0 20`, { s: mix('crit', 70), w: 1, o: 0.6 }) + el2(x + 3, 131, 6, 8, { f: 'none', s: mix('warn', 50), w: 0.8, o: 0.7 }); }
      const B = [[165, 96], [165, 180], [168, 224], [196, 262], [262, 276], [404, 274]], wf = () => 52;
      const AR = [[404, 204], [346, 208], [292, 216], [246, 232]], dal = [[[356, 208], [350, 228], [352, 244]], [[304, 214], [298, 230], [300, 246]], [[250, 231], [240, 238], [236, 246]]];
      s += yol('M246 226L404 198V250H236Z', { f: mix('warn', 14), s: 'none' }) + damar([[AR, 9], ...dal.map((d) => [d, 4.5])], 'crit', { l: 20 + 30 * q.a }) + grp('', S.akis(eg(AR), RM ? 0 : t, { renk: 'crit', n: p.d === 'az' ? 1 : 5, hiz: 0.08 + 0.4 * q.a, r: 3 }));
      s += boru(B, wf, MK, 6);
      const P = eg(B, 14); let vl = ''; for (let i = 3; i < P.length - 1; i += 1) { const a = P[i], b = P[i + 1], L = hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L; [1, -1].forEach((z) => { vl += yol(`M${n1(a[0] + nx * 26 * z)} ${n1(a[1] + ny * 26 * z)}L${n1(a[0] + nx * 17 * z)} ${n1(a[1] + ny * 17 * z)}`, { s: M, w: 5.5 }) + el2(a[0] + nx * 17 * z, a[1] + ny * 17 * z, 2.2, 2.2, { f: MK, o: 0.5 }); }); } s += vl;
      s += yol('M139 110C112 112 108 86 130 82C144 79 152 88 148 100C147 106 144 110 139 110ZM191 110C218 112 222 86 200 82C186 79 178 88 182 100C183 106 186 110 191 110Z', { f: M, s: MK, w: 2 }) + yol('M120 92Q128 88 138 92M192 92Q202 88 210 92', { s: MK, w: 1.6, o: 0.7 }) + dikis(124, 110, 12, 3) + dikis(206, 110, 12, 3);
      const E = [[112, 6], [150, 22], [165, 62], [165, 150], [167, 206], [184, 244]], uc = E[E.length - 1];
      s += yol(`M${uc[0]} ${uc[1]}L246 252L244 292Z`, { f: mix('warn', 60), o: 0.45 }) + yol(D(eg(E)), { s: 'ink', w: 15 }) + yol(D(eg(E)), { s: mix('muted', 70, 'ink'), w: 11 }) + yol(D(eg(E)), { s: 'white', w: 2, o: 0.35 }) + el2(uc[0] + 2, uc[1] + 2, 5, 5, { f: 'warn', s: 'ink', w: 1.4 });
      if (q.f > 0.05) { const u = q.f, fx = ara(uc[0], 232, u), fy = ara(uc[1], 288, u), ag = RM ? 0.5 : abs(sin(t * 1.6)); s += yol(`M${uc[0]} ${uc[1]}L${n1(fx)} ${n1(fy)}`, { s: 'ink', w: 3 }) + yol(`M${n1(fx)} ${n1(fy)}q${n1(3 + 7 * ag)} 1 ${n1(10)} ${n1(8 - 3 * ag)}M${n1(fx)} ${n1(fy)}q${n1(-5 * ag)} 6 ${n1(3)} 12`, { s: 'accent', w: 3.4 }); }
      const px = 336; s += yol(`M${px - 26} 100L${px - 60} 290H${px + 46}L${px + 26} 100Z`, { f: mix('basic', 40), o: 0.16 }) + grp(`translate(${px} 0)`, yol('M-28 106Q0 112 28 106L23 82Q16 66 12 40H-12Q-16 66 -23 82Z', { f: mix('muted', 30), s: 'ink', w: 1.8 }) + yol('M-26 100Q0 106 26 100', { s: 'basic', w: 4 }) + yol('M0 40C0 18 18 16 22 0', { s: 'ink', w: 5 }));
      const [k, ox, oy] = S.dar ? [0.88, 2, 6] : [1.06, 2, 18]; s = grp(`translate(${ox} ${oy}) scale(${k})`, s) + et(S, ox + 6, oy + 98 * k, 'Estoma', { c: 'k b' }) + et(S, ox + 104 * k, oy + 18 * k, 'Endoscopio', { a: 'end', c: 'k b' }) + et(S, ox + 296 * k, oy + 60 * k, 'Doppler', { a: 'end', c: 'k b' }) + et(S, ox + 240 * k, oy + 324 * k, 'Íleon del donante', { c: 'k b' }) + et(S, ox + 402 * k, oy + 196 * k, 'Arteria mesentérica', { a: 'end', c: 'k', renk: 'crit' });
      const [cx, cy, r] = S.dar ? [80, 408, 64] : [536, 92, 72]; let w = el2(cx, cy, r, r, { f: M });
      for (let i = 5; i > 0; i--) w += el2(cx + (5 - i) * 2.4, cy + (5 - i) * 1.6, r * i / 5, r * i / 5.4, { f: i === 1 ? mix('ink', 55, MK) : 'none', s: MK, w: 3.6, o: 0.85 });
      for (let i = 0; i < 90; i++) { const a = i * 2.4, d = r * Math.sqrt((i + 8) / 98); w += el2(cx + cos(a) * d, cy + sin(a) * d, 2.4, 3.2, { f: MK, o: 0.45 }); } if (q.a > 0.5) w += yol(`M${cx - r} ${cy + 20}q30 -20 44 6t38 14M${cx + 10} ${cy - r}q-6 24 18 34`, { s: 'crit', w: 1.6, o: 0.7 });
      if (q.f > 0.3) w += yol(`M${cx + r} ${cy + r}L${cx + 22} ${cy + 22}`, { s: 'ink', w: 7 }) + yol(`M${cx + 22} ${cy + 22}q-12 -2 -14 -12M${cx + 22} ${cy + 22}q-2 -12 -12 -16`, { s: 'accent', w: 4 });
      s += kirp('end', `<circle cx="${cx}" cy="${cy}" r="${r}"/>`, w) + el2(cx, cy, r, r, { f: 'none', s: 'ink', w: 5 }) + S.t(cx, cy + r + 20, 'Imagen endoscópica', { a: 'middle', c: 'k' });
      const [dx, dy, dw, dh] = S.dar ? [166, 350, 184, 112] : [450, 212, 176, 112], iz = []; for (let i = 0; i <= 110; i++) { const f = ((i / 110 * 3 - (RM ? 0 : t * 0.9)) % 1 + 1) % 1; iz.push([dx + 8 + i / 110 * (dw - 16), dy + dh - 14 - (dh - 34) * q.a * (f < 0.16 ? 0.3 + 0.7 * f / 0.16 : 0.3 + 0.7 * exp(-(f - 0.16) * 4.2)) - 2]); }
      return s + kutuP(dx, dy, dw, dh, { f: EKRAN, s: 'ink', r: 8, w: 2 }) + yol(`M${dx + 8} ${dy + dh - 14}H${dx + dw - 8}`, { s: 'white', w: 1, o: 0.5 }) + yol(D(iz) + `L${dx + dw - 8} ${dy + dh - 14}L${dx + 8} ${dy + dh - 14}Z`, { f: 'color-mix(in srgb, white 55%, var(--c-basic))', o: 0.45 }) + yol(D(iz), { s: 'color-mix(in srgb, white 85%, var(--c-basic))', w: 2 }) + S.t(dx + dw / 2, dy + dh + 20, p.d === 'az' ? 'Doppler: onda atenuada' : 'Doppler: flujo pulsátil', { a: 'middle', c: 'k', renk: p.d === 'az' ? 'crit' : 'ink' });
    },
    metin: (p) => ({ iyi: `La perfusión del injerto se vigila mediante Doppler y endoscopia del estoma ${K(428)}.`, az: `La perfusión del injerto se evalúa con Doppler y endoscopia ${K(428)}. Los colores son esquemáticos; no son un umbral diagnóstico.`, bi: `La ileostomía permite la vigilancia endoscópica del rechazo ${K(426)}; el diagnóstico de rechazo requiere biopsia ${K(429)}.` }[p.d]) });

  /* ---------- 14 · komplikasyon zamanı ---------- */
  const lg = (g0) => Math.log10(g0);
  const simge = { // gerçek biçimli simgeler, yarıçap ≈ 22
    cer: () => yol('M-22 -7C-8 -11 8 -3 22 -7V9C8 13 -8 5 -22 9Z', { f: DERI, s: mix('crit', 45), w: 1 }) + yol('M-20 1C-8 -2 8 5 20 1', { s: 'crit', w: 3 }) + yol('M-15 -8L-12 10M-6 -9L-3 9M4 -6L7 11M13 -5L16 12', { s: 'ink', w: 2 }) + el2(2, 16, 3, 4.5, { f: 'crit' }),
    bak: () => [[0, 0], [10, -4], [-9, -5], [4, 9], [-6, 8], [1, -11], [13, 7], [-15, 4], [10, -14]].map(([a, b]) => el2(a, b, 6, 6, { f: mix('clin', 55), s: 'clin', w: 1.4 }) + el2(a - 2, b - 2, 1.6, 1.6, { f: 'white', o: 0.6 })).join(''),
    vir: () => virus(-9, -4, 9) + yol('M2 20C6 8 12 4 20 -16M8 7C14 8 18 10 22 16', { s: mix('ok', 80, 'ink'), w: 6 }) + yol('M2 20C6 8 12 4 20 -16M8 7C14 8 18 10 22 16', { s: mix('ok', 40), w: 3 }),
    rej: () => lenf(4, 0, 16, 'basic') + yol('M-12 -8L-19 -12M-13 1H-21M-11 9L-18 14', { s: 'basic', w: 3 }) + el2(-21, -13, 2.6, 2.6, { f: 'basic' }) + el2(-23, 1, 2.6, 2.6, { f: 'basic' }) + el2(-20, 15, 2.6, 2.6, { f: 'basic' }),
    mal: () => yol('M-18 -4C-20 -16 -6 -22 2 -16C12 -22 22 -10 17 0C23 12 10 21 0 16C-10 22 -22 10 -18 -4Z', { f: mix('crit', 26), s: 'crit', w: 1.6 }) + yol('M-9 -5C-8 -13 6 -13 9 -5C13 3 5 11 -2 9C-11 9 -13 2 -9 -5Z', { f: mix('crit', 75, 'ink') }) + el2(-2, -2, 3, 3, { f: mix('crit', 30) }) + el2(4, 4, 2, 2, { f: mix('crit', 30) }) };
  const ZM = [['cer', 'Problemas quirúrgicos', 'crit', (x) => kis(1 - x / 1.45), `La hemorragia, la fuga y la trombosis vascular son problemas de la fase temprana ${K(429)}.`],
    ['bak', 'Infección bacteriana', 'clin', (x) => kis(1 - x / 1.45), `La infección bacteriana predomina en la fase temprana ${K(429)}.`],
    ['vir', 'Vírica y fúngica', 'ok', (x) => x > lg(7) ? 0.5 : 0, `Las infecciones víricas y fúngicas son más probables después de la primera semana ${K(429)}.`],
    ['rej', 'Rechazo celular agudo', 'basic', (x) => x <= lg(365) ? 0.5 : 0, `El rechazo celular agudo es una causa importante de disfunción del injerto en el primer año ${K(429)}.`],
    ['mal', 'Cáncer', 'warn', (x) => x >= lg(1095) && x <= lg(1825) ? 0.5 : 0, `El tiempo medio de aparición de todos los cánceres es de 3–5 años; varía según el tipo ${K(430)}.`]];
  const gunAd = (x) => { const d = 10 ** x; return d < 7 ? `Día ${max(1, Math.round(d))}` : d < 29 ? `semana ${Math.round(d / 7)}` : d < 350 ? `mes ${max(1, Math.round(d / 30.4))}` : `Año ${vir(d / 365, d < 1000 && Math.round(d / 36.5) % 10 ? 1 : 0)}`; };
  const goster = (x) => ZM.filter((satir) => satir[3](x) > 0);
  VIZ.kl39c_zaman = (el) => model(el, { baslik: 'Distribución temporal de las complicaciones tras el trasplante', vb: [640, 410], vbDar: [360, 530], p: { x: 0.5 },
    param: [{ id: 'x', ad: 'Tras el trasplante', min: 0, max: 3.4, adim: 0.02, fmt: gunAd }],
    ciz: (S, t, p) => {
      const L = S.dar ? 54 : 70, W = S.dar ? 294 : 550, X = (v) => L + v / 3.45 * W, ar = S.dar ? 88 : 68, h = S.dar ? 50 : 52, yA = 24 + 5 * ar; let s = '';
      [[lg(7), S.dar ? 'semana 1' : 'Semana 1'], [lg(30.4), 'mes 1'], [lg(365), 'Año 1']].forEach(([v, a]) => { s += yol(`M${n1(X(v))} 14V${yA}`, { s: 'line', w: 1.3 }) + S.t(X(v), yA + 20, a, { a: 'middle', c: 'k m' }); });
      s += yol(`M${n1(X(lg(1095)))} 14H${n1(X(lg(1825)))}V${yA}H${n1(X(lg(1095)))}Z`, { f: mix('warn', 12) }) + S.t(X(3.15), yA + 20, 'Años 3–5', { a: 'middle', c: 'k m' });
      s += yol(`M${n1(X(p.x))} 10V${yA}`, { s: 'ink', w: 2 });
      ZM.forEach(([id, ad, r, f], i) => { const yb = 24 + i * ar + ar - 8, on = f(p.x) > 0, P = [[X(0), yb]]; for (let j = 0; j <= 100; j++) { const v = 3.45 * j / 100; P.push([X(v), yb - h * f(v)]); } P.push([X(3.45), yb]);
        s += yol(`M${L} ${yb}H${L + W}`, { s: 'muted', w: 1 }) + yol(D(P) + 'Z', { f: mix(r, on ? 52 : 22), s: r, w: on ? 3 : 1.6 }) + grp(`translate(${S.dar ? 26 : 34} ${yb - 24}) scale(${on ? 1.15 : 0.9})`, simge[id](), on ? 1 : 0.65);
        const sag = i < 2; s += et(S, sag ? L + W - 2 : L + 4, yb - (S.dar ? 58 : 36) + (S.dar ? 4 : 0), ad, { a: sag ? 'end' : 'start', c: on ? 'b' : 'k', renk: r });
        s += el2(X(p.x), yb - h * f(p.x), 5, 5, { f: r, s: 'paper', w: 1.5 }); });
      return s + S.t(L + W / 2, yA + (S.dar ? 46 : 42), 'Tiempo desde el trasplante (logarítmico)', { a: 'middle', c: 'k' });
    },
    metin: (p) => { return goster(p.x).map((satir) => satir[4]).join(' '); } });

  /* ---------- 15 · kalsinörin inhibitörü ---------- */
  VIZ.kl39c_cni = (el) => model(el, { baslik: 'Dosis de tacrolimus: linfocito T y glomérulo', vb: [640, 400], vbDar: [360, 690], hareket: true, p: { doz: 40, mmf: false },
    param: [{ id: 'doz', ad: 'Dosis de tacrolimus (relativa)', min: 0, max: 100, fmt: (v) => (v < 34 ? 'baja' : v < 67 ? 'media' : 'alta') }], ac: [{ id: 'mmf', ad: 'Se añadió micofenolato' }],
    hedef: (p) => ({ d: p.doz / 100 }),
    ciz: (S, t, p, q) => {
      const il = 1 - 0.92 * q.d, gfr = 1 - 0.78 * q.d;
      // T lenfosit
      let a = el2(150, 152, 138, 128, { f: mix('basic', 13), s: 'basic', w: 5 }) + el2(150, 152, 132, 122, { f: 'none', s: mix('basic', 40), w: 2 });
      for (let i = 0; i < 9; i++) { const an = -2.6 + i * 0.26; a += grp(`translate(${n1(150 + 138 * cos(an))} ${n1(152 + 128 * sin(an))}) rotate(${n1(an * 57.3 + 90)})`, i % 2 ? '' : yol('M0 4V-12M0 -8L-6 -16M0 -8L6 -16', { s: 'basic', w: 3 })); }
      a += el2(166, 178, 88, 74, { f: mix('basic', 28), s: 'basic', w: 2.4 }); const h1 = [], h2 = []; for (let i = 0; i <= 60; i++) { const x = 100 + i * 2.2, f = i * 0.3 + (RM ? 0 : t * 0.5); h1.push([x, 194 + 15 * sin(f)]); h2.push([x, 194 - 15 * sin(f)]); if (i % 3 === 0) a += yol(`M${n1(x)} ${n1(194 + 15 * sin(f))}V${n1(194 - 15 * sin(f))}`, { s: 'muted', w: 1.6 }); } a += yol(D(h1), { s: 'crit', w: 3.4 }) + yol(D(h2), { s: 'basic', w: 3.4 });
      const bag = Math.round(q.d * 5); [[62, 112], [100, 80], [62, 176], [146, 70], [84, 222]].forEach(([x, y], i) => { const on = i < bag; a += grp(`translate(${x} ${y})`, yol('M-16 2C-18 -12 -2 -16 3 -8C10 -14 22 -4 15 6C14 16 -14 16 -16 2Z', { f: mix(on ? 'muted' : 'warn', 50), s: on ? 'muted' : 'warn', w: 1.8 }) + (on ? yol(D([0, 1, 2, 3, 4, 5].map((z) => [2 + 8 * cos(z * PI / 3), -8 + 8 * sin(z * PI / 3)])) + 'Z', { f: 'accent', s: 'paper', w: 1.4 }) : '')); });
      const n = Math.round(1 + il * 13); for (let i = 0; i < n; i++) { const u = RM ? (i + 0.5) / n : (t * 0.16 + i / n) % 1, an = -0.9 + (i % 7) * 0.33, r = ara(40, 150, u); a += el2(180 + cos(an) * r, 178 + sin(an) * r * 0.9, 5, 5, { f: 'clin', s: 'paper', w: 1.2 }); }
      a += et(S, 166, 238, 'Núcleo, ADN', { a: 'middle', c: 'k' }) + et(S, 70, 138, 'Calcineurina', { a: 'middle', c: 'k' });
      const nc = Math.round(il * 8); for (let i = 0; i < 8; i++) a += el2(26 + i * 35, 318, 6, 6, { f: 'clin', o: i < nc ? 1 : 0.15 });
      if (p.mmf) for (let i = 0; i < 4; i++) a += yol(`M${40 + i * 72} 296l7 -10l7 10Z`, { f: 'ok', s: 'paper', w: 1 });
      a += S.t(150, 354, p.mmf ? 'Se puede reducir la dosis' : 'Transcripción de IL-2', { a: 'middle', c: 'k b' });
      // glomerül
      let b = yol('M62 158C56 92 104 48 168 52C232 56 270 104 262 160C258 196 246 216 238 236C232 252 236 272 250 290L262 330H226L216 296C204 278 196 266 178 262C112 262 68 220 62 158Z', { f: mix('warn', 16), s: 'warn', w: 3 });
      const AF = [[4, 96], [40, 106], [84, 126], [112, 140]], EF = [[112, 178], [80, 196], [42, 214], [4, 222]], da = ara(25, 8, q.d);
      const Y = [[[112, 140], [130, 96], [168, 88], [176, 118], [142, 138]], [[142, 138], [190, 112], [222, 134], [204, 162], [166, 152]], [[166, 152], [214, 168], [206, 206], [172, 204], [160, 176]], [[160, 176], [146, 218], [112, 212], [114, 182], [142, 162]], [[112, 140], [104, 160], [112, 178]], [[142, 138], [132, 160], [160, 176]]];
      b += damar(Y.map((z) => [z, 12 + 5 * gfr]), 'crit', { l: 24 + 16 * gfr }) + boru(AF, () => da, 'crit', 7) + boru(EF, () => 15, 'crit', 5) + akis(S, AF, t, { renk: 'crit', n: Math.round(2 + 4 * gfr), hiz: 0.15 + 0.45 * gfr, r: min(5, da * 0.3) }) + akis(S, EF, t, { renk: 'crit', n: 3, hiz: 0.2 + 0.25 * gfr, r: 4 });
      Y.slice(0, 4).forEach((z, i) => { b += akis(S, z, t + i, { renk: 'crit', n: 2, hiz: 0.15 + 0.3 * gfr, r: 3 }); });
      const nd = Math.round(1 + gfr * 13), FT = [[206, 220], [228, 236], [224, 262], [238, 296], [246, 330]]; for (let i = 0; i < nd; i++) { const P = S.boyunca(FT, RM ? (i + 0.5) / nd : (t * 0.22 + i / nd) % 1); b += el2(P[0] + (rs(i) - 0.5) * 10, P[1], 3.4, 4.6, { f: mix('warn', 80), s: 'paper', w: 1 }); }
      b += et(S, 2, 78, 'Aferente', { c: 'k b' }) + et(S, 2, 250, 'Eferente', { c: 'k' }) + et(S, 218, 352, 'Filtrado', { c: 'k', a: 'end' }) + ibre(S, 72, 322, 'Azoemia', 0.12 + 0.76 * q.d, q.d > 0.66 ? 'crit' : q.d > 0.33 ? 'warn' : 'ok');
      return (S.dar ? grp('translate(26 14)', a) + grp('translate(44 374) scale(.88)', b) : grp('translate(10 18)', a) + yol('M318 24V380', { s: 'line', w: 1.4, k: true }) + grp('translate(346 18)', b)) + et(S, S.dar ? 336 : 312, S.dar ? 60 : 40, 'IL-2', { a: 'end', c: 'b', renk: 'clin' });
    },
    metin: (p) => (p.doz < 34 ? `En el esquema, a dosis baja la transcripción de IL-2 se suprime menos ${K(429)}. ` : p.doz < 67 ? `Dosis media: la IL-2 disminuye y la arteriola aferente también se contrae algo ${K(429)}. ` : `A dosis alta la arteriola aferente puede contraerse y la TFG descender ${K(429)}. Al reducir la dosis, la azoemia puede revertir ${K(429)}. `) + (p.mmf ? `El micofenolato puede permitir reducir la dosis de tacrolimus ${K(429)}. Para ver el efecto, reduzca la dosis con el control deslizante.` : '') });

  /* ---------- 16 · standart insidans oranı ---------- */
  const SIO = [['kap', 'Sarcoma de Kaposi', 61, 'clin'], ['dud', 'Labio', 17, 'crit'], ['cil', 'Piel (sin melanoma)', 14, 'warn'], ['kar', 'Hígado', 12, 'accent'], ['vul', 'Vulva', 8, 'basic'], ['nhl', 'Linfoma no Hodgkin', 8, 'ok']];
  const deri = (ust) => yol('M-70 -22Q-35 -28 0 -22T70 -22V-8H-70Z', { f: DERI, s: mix('crit', 45), w: 1.4 }) + yol('M-70 -8Q-58 2 -46 -8T-22 -8T2 -8T26 -8T50 -8T70 -8V26H-70Z', { f: mix('crit', 20), s: mix('crit', 45), w: 1 }) + yol('M-70 26H70V44H-70Z', { f: YAG, s: mix('warn', 50), w: 1 }) + ust;
  const doku = {
    kap: () => deri([[-40, -20, 20, 9], [2, -24, 25, 12], [44, -20, 16, 8]].map(([a, b, r, z]) => el2(a, b, r, z, { f: mix(MOR, 78), s: mix(MOR, 80, 'ink') })).join('') + yol('M-46 -4q4 8 12 6M-4 -4q8 10 18 4M36 -4q4 8 12 4M0 8q8 6 16 2', { s: MOR, w: 5 })),
    dud: () => yol('M-66 0C-44 -22 -20 -32 -8 -26Q0 -20 8 -26C20 -32 44 -22 66 0C44 4 20 2 0 4C-20 2 -44 4 -66 0Z', { f: mix('crit', 46), s: mix('crit', 75, 'ink'), w: 1.6 }) + yol('M-66 0C-44 4 -20 2 0 4C20 2 44 4 66 0C46 30 20 38 0 38C-20 38 -46 30 -66 0Z', { f: mix('crit', 56), s: mix('crit', 75, 'ink'), w: 1.6 }) + yol('M14 14C24 6 42 8 44 18C44 30 22 34 15 26C10 22 10 18 14 14Z', { f: mix('warn', 45, 'ink'), s: 'ink', w: 1.4 }) + yol('M20 18q8 -4 16 2M20 24q8 4 14 -1', { s: mix('warn', 40), w: 2 }),
    cil: () => deri(yol('M-34 -24C-26 -42 -12 -36 -10 -22Q0 -12 10 -22C12 -38 28 -42 34 -24C30 -2 16 12 0 12C-16 12 -30 -2 -34 -24Z', { f: mix('warn', 62), s: mix('warn', 80, 'ink'), w: 1.8 }) + yol('M-10 -22Q0 -10 10 -22Q0 -16 -10 -22Z', { f: 'crit' }) + [[-20, -14], [-12, 0], [2, 2], [18, -10], [12, 0], [-4, -8]].map(([a, b]) => el2(a, b, 3.4, 3.4, { f: mix('warn', 40, 'ink') })).join('')),
    kar: () => karaciger(-76, -50, 0.94, { siroz: 0.8 }) + el2(-24, -6, 22, 19, { f: mix('warn', 30), s: 'ink', w: 1.8 }) + yol('M-40 -8q10 8 18 -2t16 4M-30 -20q4 10 16 8', { s: mix('crit', 60), w: 2 }),
    vul: () => { let s = ''; for (let r = 0; r < 5; r++) for (let i = 0; i < 11; i++) { const x = -65 + i * 13 + (r % 2) * 5, y = -30 + r * 12, kot = hypot(x - 8, y + 4) < 34; s += el2(x, y, 6.6, r ? 5.8 : 3.4, { f: mix(kot ? 'crit' : 'basic', kot ? 34 : 20), s: kot ? 'crit' : 'basic', w: 1 }) + el2(x, y, kot ? 3.8 : 1.9, kot ? 3.4 : 1.7, { f: kot ? mix('crit', 80, 'ink') : 'basic' }); } return s + yol('M-72 31Q-40 26 0 32T72 30V46H-72Z', { f: mix('crit', 16), s: mix('crit', 45), w: 1.2 }); },
    nhl: () => yol('M-56 -8C-54 -42 10 -54 42 -34C70 -14 58 34 22 42C4 46 2 26 -10 26C-30 34 -58 24 -56 -8Z', { f: mix('ok', 14), s: 'ok', w: 3 }) + [...Array(38)].map((_, i) => { const a = i * 2.4, d = Math.sqrt((i + 0.5) / 38); return lenf(2 + cos(a) * d * 46, -8 + sin(a) * d * 32, 5.4, 'ok'); }).join('') };
  VIZ.kl39c_sio = (el) => model(el, { baslik: 'Razones de incidencia estandarizadas en receptores de trasplante', vb: [640, 420], vbDar: [360, 492], p: { s: 'kap' },
    sec: [{ id: 's', ad: '', liste: SIO.map((z) => [z[0], z[1]]) }],
    ciz: (S, t, p) => {
      const L = S.dar ? 20 : 168, W = S.dar ? 312 : 440, X = (v) => L + v / 70 * W, ar = S.dar ? 46 : 37, y0 = 24, yA = y0 + 6 * ar, B = SIO.find((z) => z[0] === p.s); let s = '';
      [0, 10, 20, 30, 40, 50, 60, 70].forEach((v) => { s += yol(`M${n1(X(v))} ${y0 - 6}V${yA}`, { s: 'line', w: 1 }) + S.t(X(v), yA + 18, v, { a: 'middle', c: 'k m' }); });
      const ref = yol(`M${n1(X(1))} ${y0 - 8}V${yA}`, { s: 'ink', w: 2 }) + yol(`M${n1(X(2))} ${y0 - 8}V${yA}`, { s: 'crit', w: 1.6, k: '4 3' }); if (S.dar) s += ref;
      SIO.forEach(([id, ad, v, r], i) => { const y = y0 + i * ar + (S.dar ? 20 : 5), on = id === p.s, h = S.dar ? 17 : 24; s += `<rect x="${L}" y="${y}" width="${n1(X(v) - L)}" height="${h}" rx="3" style="fill:${mix(r, on ? 78 : 34)};stroke:${c(r)};stroke-width:${on ? 2.4 : 1}"/>` + (S.dar ? et(S, L, y - 5, ad, { c: on ? 'k b' : 'k' }) : S.t(L - 10, y + 17, ad, { a: 'end', c: on ? 'k b' : 'k' })) + et(S, X(v) + 7, y + h / 2 + 5, v, { c: on ? 'b' : 'k' }); });
      s += (S.dar ? '' : ref) + S.t(S.dar ? L + W : X(0), S.dar ? 14 : 12, S.dar ? 'Población general 1 · Todos los cánceres > 2' : 'Población general 1 · Todos los cánceres juntos > 2', { a: S.dar ? 'end' : 'start', c: 'k' }) + S.t(L + W / 2, yA + 38, 'Razón de incidencia estandarizada', { a: 'middle', c: 'k' });
      const [dx, dy] = S.dar ? [88, yA + 92] : [104, yA + 106]; s += grp(`translate(${dx} ${dy}) scale(${S.dar ? 0.95 : 1.15})`, doku[p.s]());
      const gx = S.dar ? 180 : 250, gy = yA + (S.dar ? 64 : 66), st = S.dar ? 11 : 16, d = S.dar ? 12 : 19; s += lenf(gx, gy, d * 0.4, 'muted') + S.t(gx + 14, gy + 5, '1 caso en la población general', { c: 'k' });
      for (let i = 0; i < B[2]; i++) s += lenf(gx + (i % st) * d, gy + 24 + floor(i / st) * d, d * 0.4, B[3]); return s + S.t(gx - 6, gy + 24 + floor((B[2] - 1) / st) * d + 26, `En el receptor ${B[2]}`, { c: 'b', renk: B[3] });
    },
    metin: (p) => { const B = SIO.find((z) => z[0] === p.s); return `<b>${B[1]}:</b> el riesgo relativo es ${B[2]} veces el de la población general ${K(430)}. Esta razón no indica la frecuencia con que aparece la enfermedad.`; } });

  /* ---------- 17 · TSLB ---------- */
  VIZ.kl39c_tslb = (el) => model(el, { baslik: 'Equilibrio entre la célula B con VEB y la célula T', vb: [640, 400], vbDar: [360, 560], hareket: true, p: { im: 85, e: 'poz', bi: false },
    sec: [{ id: 'e', ad: '', liste: [['poz', 'Receptor seropositivo para VEB'], ['neg', 'Niño seronegativo para VEB antes del trasplante']] }],
    param: [{ id: 'im', ad: 'Inmunosupresión (relativa)', min: 0, max: 100, fmt: (v) => (v < 34 ? 'baja' : v < 67 ? 'media' : 'alta') }], ac: [{ id: 'bi', ad: 'Biopsia' }],
    hedef: (p) => ({ b: kis(0.06 + (p.im / 100) ** 1.7 * (p.e === 'neg' ? 1.05 : 0.62)), tc: 0.6, i: p.bi ? 1 : 0 }),
    ciz: (S, t, p, q) => {
      const [cx, cy, k] = S.dar ? [180, 168, 0.98] : [214, 196, 1.2], bu = 0.84 + 0.2 * q.b, N = 'M-146 -20C-140 -100 -40 -132 50 -112C128 -94 162 -30 142 34C126 86 62 118 16 104C2 98 0 78 -20 78C-40 80 -50 98 -78 92C-126 80 -152 34 -146 -20Z';
      let s = damar([[[[-170, 22], [-120, 14], [-92, 8]], 5], [[[176, -50], [140, -40], [112, -34]], 5]], 'ok', { o: 0.8 }) + damar([[[[-12, 150], [-12, 110], [-8, 80]], 9]], 'basic') + grp(`scale(${n1(bu * 100) / 100})`, yol(N, { f: mix('ok', 10), s: mix('ok', 75), w: 6 }) + yol(N, { f: 'none', s: mix('ok', 25), w: 2 }) + [[-84, -40, 34], [-10, -70, 34], [74, -50, 36], [96, 22, 30], [-84, 34, 32]].map(([a, b, r]) => el2(a, b, r, r * 0.9, { f: mix('ok', 18), s: mix('ok', 40), w: 1.2 })).join(''));
      const ic = (i, n) => { const a = i * 2.39996, d = Math.sqrt((i + 0.6) / n); return [(2 + cos(a) * d * 122) * bu, (-14 + sin(a) * d * 84) * bu]; }, sal = (i) => (RM ? 0 : 2 * sin(t * 1.4 + i * 1.7));
      const nb = Math.round(3 + q.b * 67); for (let i = 0; i < nb; i++) { const P = ic(i, 72), r = 10.5; s += el2(P[0] + sal(i), P[1] + sal(i + 4), r, r, { f: mix('clin', 26), s: 'clin', w: 1.5 }) + el2(P[0] + sal(i), P[1] + sal(i + 4), 6.8, 6.6, { f: mix('clin', 58) }) + el2(P[0] + sal(i) + 1, P[1] + sal(i + 4), 2.9, 2.9, { f: 'none', s: 'warn', w: 1.8 }); if (i % 9 === 4 && q.b > 0.4) s += el2(P[0] + sal(i) + 11, P[1] + sal(i + 4) + 3, r * 0.8, r * 0.8, { f: mix('clin', 26), s: 'clin', w: 1.5 }) + el2(P[0] + sal(i) + 11, P[1] + sal(i + 4) + 3, 5, 5, { f: mix('clin', 58) }); }
      const nt = Math.round(q.tc * 15); for (let i = 0; i < 15; i++) { const on = i < nt, a = i * 2.39996 + 1, d = 0.45 + 0.5 * rs(i + 2), P = [(cos(a) * d * 122) * bu + 2 * sal(i + 9), (-12 + sin(a) * d * 86) * bu + 2 * sal(i + 2)]; s += on ? el2(P[0], P[1], 13, 13, { f: 'paper', o: 0.6 }) + lenf(P[0], P[1], 11, 'basic') + yol(`M${n1(P[0] - 10)} ${n1(P[1] - 8)}l-5 -4M${n1(P[0] + 10)} ${n1(P[1] - 8)}l5 -4M${n1(P[0])} ${n1(P[1] + 11)}v6`, { s: 'basic', w: 2.6 }) : i < nt + 3 ? lenf(P[0], P[1], 10, 'muted', { o: 0.3 }) : ''; }
      s += virus(-138, -92, 10) + virus(-112, -116, 8) + virus(130, 92, 9);
      const igne = (x, y, r, L) => grp(`translate(${x} ${y}) rotate(${r}) translate(${n1(ara(-70, 0, q.i))} 0)`, yol(`M${-L} 0H0`, { s: 'ink', w: 6 }) + yol(`M${-L} 0H-2`, { s: mix('muted', 25), w: 3.4 }) + yol('M-26 0H-8', { s: 'clin', w: 3.4 }) + kutuP(-L - 34, -9, 36, 18, { f: mix('accent', 45), s: 'accent', r: 4 }), kis(q.i * 1.4));
      if (q.i > 0.03) s += igne(30, 34, -130, 74);
      s = grp(`translate(${cx} ${cy}) scale(${k})`, s);
      const [gx, gy, gk] = S.dar ? [176, 376, 1.05] : [446, 120, 1.14]; let gr = karaciger(0, 0, gk); const no = Math.round(1 + q.b * 15); gr += el2(58 * gk, 44 * gk, 8 + 20 * q.b, 7 + 16 * q.b, { f: mix('clin', 22), s: 'clin', w: 1.6 }); for (let i = 0; i < no; i++) { const a = i * 2.4, d = Math.sqrt((i + 0.4) / 16) * (6 + 18 * q.b); gr += el2(58 * gk + cos(a) * d, 44 * gk + sin(a) * d * 0.8, 3.6, 3.6, { f: mix('clin', 66), s: 'paper', w: 0.8 }); } if (q.i > 0.03) gr += igne(54 * gk, 46 * gk, 150, 62);
      s += grp(`translate(${gx} ${gy})`, gr) + S.t(gx + 86 * gk, gy + 118 * gk, 'Posible afectación del injerto', { a: 'middle', c: 'k b' }) + S.t(S.dar ? 180 : 296, S.dar ? 340 : 386, 'Ganglio linfático', { a: 'middle', c: 'k b' }).replace(/x="180(\.0)?"/g, 'x="90"');
      const [lx, ly] = S.dar ? [24, 396] : [452, 296], le = (i, sy, z) => grp(`translate(${lx} ${ly + i * 32})`, sy) + S.t(lx + 20, ly + i * 32 + 5, z, { c: 'k' });
      return s + le(0, lenf(0, 0, 10, 'clin') + el2(1, 0, 3, 3, { f: 'none', s: 'warn', w: 1.8 }), S.dar ? 'Célula B con VEB' : 'Célula B con genoma del VEB') + le(1, lenf(0, 0, 10, 'basic'), S.dar ? 'T citotóxica' : 'Célula T citotóxica') + le(2, virus(0, 0, 8), 'VEB');
    },
    metin: (p) => (p.im >= 67 ? `Con inmunosupresión alta proliferan las células B que responden al VEB ${K(430)}.` : `Al reducir la inmunosupresión el linfoma puede remitir ${K(430)}.`) + (p.e === 'neg' ? ` Puede que el niño no haya tenido contacto previo con el VEB; en ese caso el riesgo es alto ${K(430)}.` : '') + (p.bi ? ` El diagnóstico se hace mediante biopsia de la zona afectada, que puede incluir el injerto ${K(430)}.` : '') });
})();
