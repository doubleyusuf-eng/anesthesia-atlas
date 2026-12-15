/* Klinik 34b: ciddi kanama, masif transfüzyon, KPB ve travma koagülopatisi. Tarifler: docs/tasarim/kl34b.md */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const K = (s) => `[[K8 C1 s. ${s}]]`;
  const IMG = '../img/klinik/34b-';

  /* ---------- çizim parçaları ---------- */
  const f = (v) => Math.round(v * 10) / 10;
  const c = (r) => (r && r.startsWith('color-mix') ? r : SEKIL.renk(r));
  const mix = (a, k, b = 'paper') => `color-mix(in srgb, ${SEKIL.renk(a)} ${k}%, ${SEKIL.renk(b)})`;
  const R = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const mod = (a, b) => ((a % b) + b) % b;
  const P = (d, dolgu, cizgi, w, op, ek) => `<path d="${d}" style="fill:${c(dolgu)};stroke:${c(cizgi)};stroke-width:${w || 0};opacity:${op == null ? 1 : f(op * 10) / 10};stroke-linejoin:round;stroke-linecap:round;${ek || ''}"/>`;
  const EL = (x, y, rx, ry, dolgu, cizgi, w, op) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" style="fill:${c(dolgu)};stroke:${c(cizgi)};stroke-width:${w || 0};opacity:${op == null ? 1 : op}"/>`;
  const D = (x, y, r, dolgu, cizgi, w, op) => EL(x, y, r, r, dolgu, cizgi, w, op);
  const DK = (x, y, w, h, r, dolgu, cizgi, sw, op) => `<rect x="${f(x)}" y="${f(y)}" width="${f(Math.max(0, w))}" height="${f(Math.max(0, h))}" rx="${r}" style="fill:${c(dolgu)};stroke:${c(cizgi)};stroke-width:${sw || 0};opacity:${op == null ? 1 : op}"/>`;
  const G = (x, y, ic, r, s, op) => `<g transform="translate(${f(x)} ${f(y)})${r ? ` rotate(${f(r)})` : ''}${s && s !== 1 ? ` scale(${s})` : ''}"${op != null ? ` style="opacity:${op}"` : ''}>${ic}</g>`;
  const Y = (S, x, y, s, o = {}) => S.t(x, y, s, { lh: 15, ...o, c: 'k h ' + (o.c || '') });

  const eri = (x, y, r, rot, op) => G(x, y, EL(0, 0, r, r * 0.74, mix('crit', 78), mix('crit', 85, 'ink'), 1) + EL(0, 0.5, r * 0.48, r * 0.28, mix('crit', 48)) + P(`M${f(-r * 0.7)} ${f(-r * 0.3)}Q0 ${f(-r * 0.75)} ${f(r * 0.6)} ${f(-r * 0.38)}`, 'none', mix('crit', 25), 1), rot || 0, 1, op);
  const yildiz = (r, n, boy, sd) => {
    let d = '';
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 6.283, b = ((i + 0.5) / n) * 6.283, u = r * (1 + boy * (0.7 + 0.6 * R(sd + i)));
      const p = [Math.cos(a) * r * 0.8, Math.sin(a) * r * 0.8], q = [Math.cos(b) * u, Math.sin(b) * u], e = ((i + 1) / n) * 6.283;
      d += `${i ? 'L' : 'M'}${f(p[0])} ${f(p[1])}Q${f(Math.cos(a + 0.12) * r * 0.95)} ${f(Math.sin(a + 0.12) * r * 0.95)} ${f(q[0])} ${f(q[1])}Q${f(Math.cos(e - 0.12) * r * 0.95)} ${f(Math.sin(e - 0.12) * r * 0.95)} ${f(Math.cos(e) * r * 0.8)} ${f(Math.sin(e) * r * 0.8)}`;
    }
    return d + 'Z';
  };
  /* trombosit: ak = etkin (çıkıntılı), sol = işlevi zayıf (soluk) */
  const plt = (x, y, r, o = {}) => {
    const g = o.sol ? mix('warn', 26) : mix('warn', 68), k = o.sol ? mix('muted', 70) : mix('warn', 80, 'ink');
    const ic = [[-0.3, -0.15], [0.25, 0.2], [0.1, -0.3], [-0.15, 0.3]].slice(0, o.sol ? 1 : 4).map((q) => D(q[0] * r, q[1] * r, r * 0.13, k)).join('');
    return G(x, y, (o.ak ? P(yildiz(r, 9, 0.55, o.sd || 3), g, k, 1.1) : EL(0, 0, r, r * 0.72, g, k, 1.1, 1)) + ic, o.rot || 0, 1, o.op);
  };
  /* fibrin ağı; kes 0–1 = kesilmiş iplik payı */
  const ag = (cx, cy, w, h, n, sd, o = {}) => {
    let s = '';
    for (let i = 0; i < n; i++) {
      const a = R(sd + i * 3.1) * 6.283, b = a + 2 + R(sd + i * 5.7) * 2.2;
      const p = [cx + Math.cos(a) * w / 2, cy + Math.sin(a) * h / 2], q = [cx + Math.cos(b) * w / 2, cy + Math.sin(b) * h / 2];
      const m = [cx + (R(sd + i * 7.3) - 0.5) * w * 0.7, cy + (R(sd + i * 9.1) - 0.5) * h * 0.7];
      const kes = R(sd + i * 11.3) < (o.kes || 0);
      s += P(`M${f(p[0])} ${f(p[1])}Q${f(m[0])} ${f(m[1])} ${f(q[0])} ${f(q[1])}`, 'none', o.renk || mix('ink', 62), o.w || 1.7, kes ? 0.45 : 0.9, kes ? 'stroke-dasharray:7 9' : '');
    }
    return s;
  };
  const antikor = (x, y, rot, s, op) => G(x, y, ['M0 16V1L-10 -12', 'M0 1L10 -12'].map((d) => P(d, 'none', mix('accent', 75, 'ink'), 5.4) + P(d, 'none', mix('accent', 85), 3.2)).join('') + P('M-5 0L-13 -10M5 0L13 -10', 'none', mix('accent', 55), 2.6), rot, s || 1, op);
  /* enzim: yarıklı küre */
  const enzim = (x, y, r, rot, renk, ag2 = 0.5) => { const a = ag2; return G(x, y, P(`M${f(r * 0.15)} 0L${f(Math.cos(a) * r)} ${f(Math.sin(a) * r)}A${r} ${r} 0 1 1 ${f(Math.cos(a) * r)} ${f(-Math.sin(a) * r)}Z`, mix(renk, 72), mix(renk, 80, 'ink'), 1.3) + EL(-r * 0.3, -r * 0.35, r * 0.28, r * 0.18, mix(renk, 35)), rot); };
  /* damar duvarı: endotel sırası; yon 1 = alt duvar (lümen yukarıda), -1 = üst duvar */
  const duvar = (x0, x1, y, yon, o = {}) => {
    const n = Math.max(2, Math.round((x1 - x0) / (o.en || 62))), w = (x1 - x0) / n, h = o.h || 17, ren = o.renk || 'basic';
    let s = DK(x0, yon > 0 ? y + h : y - h - 11, x1 - x0, 11, 0, mix('crit', 24), null) + P(`M${f(x0)} ${f(y + yon * (h + 5.5))}H${f(x1)}`, 'none', mix('crit', 46), 1.2, 0.8, 'stroke-dasharray:15 6');
    for (let i = 0; i < n; i++) {
      const x = x0 + i * w; if (o.atla && o.atla(x + w / 2)) continue;
      s += P(`M${f(x + 0.8)} ${f(y + yon * 5)}Q${f(x + w * 0.2)} ${f(y - yon * 1)} ${f(x + w / 2)} ${f(y - yon * 4)}Q${f(x + w * 0.8)} ${f(y - yon * 1)} ${f(x + w - 0.8)} ${f(y + yon * 5)}L${f(x + w - 0.8)} ${f(y + yon * h)}H${f(x + 0.8)}Z`, mix(ren, 26), mix(ren, 60), 1.2);
      s += EL(x + w / 2, y + yon * 6, w * 0.19, 4, mix(ren, 60), mix(ren, 80, 'ink'), 0.8);
    }
    return s;
  };
  const lumen = (x, y, w, h) => DK(x, y, w, h, 0, mix('crit', 11), null);
  /* kan torbası (üst orta nokta x,y) */
  const torba = (x, y, w, h, renk, dol = 0.85) => {
    const a = w / 2, u = h * (1 - dol) + h * 0.1;
    return P(`M${f(x - w * 0.12)} ${f(y - h * 0.1)}H${f(x + w * 0.12)}V${f(y)}H${f(x - w * 0.12)}Z`, 'chip', 'muted', 1)
      + P(`M${f(x - a * 0.75)} ${f(y)}H${f(x + a * 0.75)}Q${f(x + a)} ${f(y)} ${f(x + a)} ${f(y + h * 0.15)}V${f(y + h * 0.78)}Q${f(x + a)} ${f(y + h)} ${f(x + a * 0.4)} ${f(y + h)}H${f(x - a * 0.4)}Q${f(x - a)} ${f(y + h)} ${f(x - a)} ${f(y + h * 0.78)}V${f(y + h * 0.15)}Q${f(x - a)} ${f(y)} ${f(x - a * 0.75)} ${f(y)}Z`, 'paper', mix(renk, 70, 'ink'), 1.3)
      + P(`M${f(x - a + 1.5)} ${f(y + u)}H${f(x + a - 1.5)}V${f(y + h * 0.78)}Q${f(x + a - 1.5)} ${f(y + h - 1.5)} ${f(x + a * 0.4)} ${f(y + h - 1.5)}H${f(x - a * 0.4)}Q${f(x - a + 1.5)} ${f(y + h - 1.5)} ${f(x - a + 1.5)} ${f(y + h * 0.78)}Z`, mix(renk, 72), null)
      + (w > 24 ? DK(x - a * 0.55, y + h * 0.36, a * 1.1, h * 0.28, 2, mix('paper', 88, renk), null) : '')
      + P(`M${f(x - a * 0.2)} ${f(y + h)}v${f(h * 0.1)}M${f(x + a * 0.2)} ${f(y + h)}v${f(h * 0.1)}`, 'none', mix(renk, 70, 'ink'), w > 24 ? 3 : 1.5);
  };
  const torbalar = (x, y, n, w, h, renk, ara = 3) => Array.from({ length: n }, (_, i) => torba(x + w / 2 + i * (w + ara), y, w, h, renk)).join('');
  const damla = (x, y, r, renk, op) => P(`M${f(x)} ${f(y - r * 1.5)}C${f(x + r * 0.5)} ${f(y - r * 0.6)} ${f(x + r)} ${f(y - r * 0.1)} ${f(x + r)} ${f(y + r * 0.35)}A${f(r)} ${f(r)} 0 1 1 ${f(x - r)} ${f(y + r * 0.35)}C${f(x - r)} ${f(y - r * 0.1)} ${f(x - r * 0.5)} ${f(y - r * 0.6)} ${f(x)} ${f(y - r * 1.5)}Z`, renk, mix('ink', 50), 1, op);
  const termo = (x, y, h, u, renk) => DK(x - 5, y, 10, h, 5, 'paper', 'muted', 1.4) + D(x, y + h + 4, 9, c(renk) && renk, 'muted', 1.4) + DK(x - 2.5, y + 6 + (h - 6) * (1 - u), 5, (h - 6) * u + 2, 2, renk) + P(`M${x + 8} ${f(y + h * 0.25)}h5M${x + 8} ${f(y + h * 0.5)}h5M${x + 8} ${f(y + h * 0.75)}h5`, 'none', 'muted', 1.2);
  const tup = (x, y, w, h, renk, dol, ic = '') => P(`M${f(x)} ${f(y)}V${f(y + h - w / 2)}A${f(w / 2)} ${f(w / 2)} 0 0 0 ${f(x + w)} ${f(y + h - w / 2)}V${f(y)}`, 'paper', null)
    + (dol > 0 ? P(`M${f(x + 1)} ${f(y + h * (1 - dol))}V${f(y + h - w / 2)}A${f(w / 2 - 1)} ${f(w / 2 - 1)} 0 0 0 ${f(x + w - 1)} ${f(y + h - w / 2)}V${f(y + h * (1 - dol))}Z`, renk, null) : '') + ic
    + P(`M${f(x)} ${f(y)}V${f(y + h - w / 2)}A${f(w / 2)} ${f(w / 2)} 0 0 0 ${f(x + w)} ${f(y + h - w / 2)}V${f(y)}M${f(x - 2.5)} ${f(y)}H${f(x + w + 2.5)}`, 'none', 'muted', 1.5);
  /* böbrek kesiti (kutu ≈ 80×138, hilus solda); isk 0–1 iskemi, pas = işlevi bozuk */
  const bobrek = (x, y, s, isk = 0, pas = false) => {
    const ana = pas ? 'muted' : 'crit';
    let g = P('M52 4C88 0 104 34 104 72C104 112 84 142 52 138C30 135 26 112 40 96C50 84 50 62 40 50C24 34 28 8 52 4Z', mix(ana, pas ? 38 : 50 - 22 * isk), mix(ana, 70, 'ink'), 2);
    g += P('M54 13C82 10 95 38 95 72C95 106 80 132 54 129C40 126 38 112 49 99C58 86 58 60 49 47C36 32 40 15 54 13Z', mix(ana, pas ? 22 : 28 - 12 * isk), null);
    [[58, 30, -62], [80, 48, -32], [86, 72, 0], [80, 96, 32], [58, 113, 62]].forEach((q, i) => { g += G(q[0], q[1], P('M-19 0Q-2 -9 8 -10Q12 0 8 10Q-2 9 -19 0Z', mix(isk > 0.35 + i * 0.12 ? 'muted' : ana, pas ? 45 : 62), mix(ana, 60, 'ink'), 0.8), q[2]); });
    g += P('M62 50Q52 60 46 66Q30 66 22 74Q12 88 10 128L17 129Q20 96 30 84Q42 80 46 80Q54 88 62 96Q54 78 55 73Q54 66 62 50Z', mix('warn', 42), mix('warn', 80, 'ink'), 1.2);
    if (isk > 0.4) g += [[84, 38, -46], [93, 78, 8], [79, 112, 56]].slice(0, Math.ceil((isk - 0.4) * 5)).map((q) => G(q[0], q[1], P('M0 -11L-22 -2L0 11Q5 0 0 -11Z', mix('ink', 42), mix('ink', 65), 1, 0.85), q[2])).join('');
    return G(x, y, g, 0, s);
  };
  const halka = (x, y, r, ic) => D(x, y, r, 'paper', 'muted', 2) + ic + `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" style="fill:none;stroke:${c('muted')};stroke-width:2.4"/>`;
  const cubuk = (S, x, y, w, u, renk, ad) => Y(S, x, y - 6, ad) + DK(x, y, w, 9, 4.5, 'paper', 'muted', 1) + DK(x + 1, y + 1, (w - 2) * S.clamp(u, 0, 1), 7, 3.5, renk);

  /* ---------- kite ek: ikinci seçenek sırası, sekme, zamanlı oynatıcı ---------- */
  const ekSecenek = (el, q, liste) => {
    const ust = el.querySelector('.sk-ust'), d = document.createElement('div');
    d.className = 'kl34b-ek';
    d.innerHTML = liste.map((z) => `<div class="seg" role="group" aria-label="${z.ad}">${z.liste.map((o) => `<button type="button" data-zk="${z.id}" data-zd="${o[0]}" aria-pressed="${q[z.id] === o[0]}">${o[1]}</button>`).join('')}</div>`).join('');
    ust.appendChild(d);
    d.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      q[b.dataset.zk] = b.dataset.zd;
      d.querySelectorAll(`[data-zk="${b.dataset.zk}"]`).forEach((z) => z.setAttribute('aria-pressed', z === b));
      const r = el.querySelector('input[type="range"]');
      if (r) r.dispatchEvent(new Event('input', { bubbles: true })); else { const s = el.querySelector('[data-s][aria-pressed="true"]'); if (s) s.click(); }
    });
  };
  const sekme = (el, liste) => {
    el.innerHTML = `<div class="seg kl34b-sekme" role="group" aria-label="Vista">${liste.map((z, i) => `<button type="button" data-sk="${i}" aria-pressed="${!i}">${z.ad}</button>`).join('')}</div><div></div>`;
    let son = null;
    const ac = (i) => { if (son) son(); const eski = el.lastElementChild, y = document.createElement('div'); eski.replaceWith(y); son = liste[i].kur(y); };
    el.firstElementChild.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; [...el.firstElementChild.children].forEach((z) => z.setAttribute('aria-pressed', z === b)); ac(+b.dataset.sk); });
    ac(0);
    return () => { if (son) son(); };
  };
  /* cfg: {baslik, vb, vbDar, q, segler, dugme:(q)=>html, tik:(b,q), sure, ciz:(S,q,t), metin:(q,t)} */
  const kendi = (el, cfg) => {
    const { ticker, RM, REF } = window.VIZ_YARDIM, q = cfg.q;
    const seg = (z) => `<div class="seg" role="group" aria-label="${z.ad}">${z.baslik ? `<span class="kl34b-sb">${z.baslik}</span>` : ''}${z.liste.map((o) => `<button type="button" data-zk="${z.id}" data-zd="${o[0]}" aria-pressed="${q[z.id] === o[0]}">${o[1]}</button>`).join('')}</div>`;
    el.classList.add('sk');
    el.innerHTML = `<div class="sk-ust"><div class="kl34b-ek">${(cfg.segler || []).map(seg).join('')}</div></div><div class="sk-svgw"></div><div class="sk-alt">${cfg.sure ? `<div class="sk-param"><label class="sk-rng"><span>Línea de tiempo: <b data-zo></b></span><input type="range" min="0" max="${cfg.sure}" step="0.1" value="0" data-zt aria-label="Línea de tiempo"></label></div><div class="btn-row"><button type="button" class="btn ghost" data-zp></button></div>` : ''}<div class="btn-row kl34b-dug"></div></div>`;
    const viz = el.closest('.viz'), cap = viz && viz.querySelector('.viz-cap'), dug = el.querySelector('.kl34b-dug');
    let t = RM ? cfg.sure || 0 : 0, oyn = !!cfg.sure && !RM, son = null;
    const ciz = () => {
      const dar = el.clientWidth > 0 && el.clientWidth < 560, [w, h] = dar ? cfg.vbDar : cfg.vb, S = SEKIL.yardim(dar); S.w = w; S.h = h;
      el.querySelector('.sk-svgw').innerHTML = `<svg viewBox="0 0 ${w} ${h}" class="sk-svg" role="img" aria-label="${cfg.baslik}">${cfg.ciz(S, q, t)}</svg>`;
      const m = cfg.metin(q, t); if (m !== son) { son = m; if (cap) cap.innerHTML = REF(m); }
      if (cfg.sure) { el.querySelector('[data-zt]').value = t; el.querySelector('[data-zo]').textContent = cfg.ad(t); const b = el.querySelector('[data-zp]'), y = oyn ? '❚❚ Pausar' : t >= cfg.sure ? '↺ Reiniciar' : '▶ Reproducir'; if (b.textContent !== y) b.textContent = y; }
    };
    const dugme = () => { if (cfg.dugme) dug.innerHTML = cfg.dugme(q); };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.zk) { q[b.dataset.zk] = b.dataset.zd; el.querySelectorAll(`[data-zk="${b.dataset.zk}"]`).forEach((z) => z.setAttribute('aria-pressed', z === b)); }
      else if ('zp' in b.dataset) { if (!oyn && t >= cfg.sure) t = 0; oyn = !oyn; }
      else if (b.dataset.b) { const k = b.dataset.b; cfg.tik(k, q); dugme(); const y = dug.querySelector(`[data-b="${k}"]`) || dug.querySelector('button'); if (y) y.focus({ preventScroll: true }); }
      ciz();
    });
    el.addEventListener('input', (e) => { if ('zt' in e.target.dataset) { oyn = false; t = +e.target.value; ciz(); } });
    const dur = cfg.sure ? ticker(el, (dt) => { if (!oyn) return; t = Math.min(cfg.sure, t + dt); if (t >= cfg.sure) oyn = false; ciz(); }) : () => {};
    let eski = el.clientWidth < 560;
    const ro = new ResizeObserver(() => { const d = el.clientWidth < 560; if (d !== eski) { eski = d; ciz(); } }); ro.observe(el);
    dugme(); ciz();
    return () => { dur(); ro.disconnect(); };
  };
  /* tekdüze kübik ara değer (seri noktalarından pürüzsüz eğri) */
  const ara = (pts) => {
    const n = pts.length, d = [], m = [];
    for (let i = 0; i < n - 1; i++) d.push((pts[i + 1][1] - pts[i][1]) / (pts[i + 1][0] - pts[i][0]));
    for (let i = 0; i < n; i++) m.push(i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]));
    return (x) => {
      if (x < pts[0][0] - 1e-9 || x > pts[n - 1][0] + 1e-9) return NaN;
      let i = 0; while (i < n - 2 && x > pts[i + 1][0]) i++;
      const h = pts[i + 1][0] - pts[i][0], u = (x - pts[i][0]) / h, u2 = u * u, u3 = u2 * u;
      return (2 * u3 - 3 * u2 + 1) * pts[i][1] + (u3 - 2 * u2 + u) * h * m[i] + (3 * u2 - 2 * u3) * pts[i + 1][1] + (u3 - u2) * h * m[i + 1];
    };
  };

  /* ---------- 1. Kanama yerleri (resim) ---------- */
  VIZ.kl34b_sizinti = (el) => SEKIL.cizim(el, {
    baslik: 'Seis lugares donde se ve la hemorragia coagulopática',
    giris: `El rezumado de sangre por varios puntos a la vez, y no por un solo vaso, sugiere coagulopatía. Toque un número o un nombre. ${K(1609)}`,
    gorunumler: [{ ad: 'Paciente', resim: IMG + 'sizinti.webp', en: 1024, boy: 683, noktalar: [
      { x: 86, y: 304, ad: 'Encías', metin: `Rezumado de sangre por las encías. ${K(1609)}` },
      { x: 389, y: 296, ad: 'Campo quirúrgico', metin: `Rezumado difuso a lo largo de la incisión en el campo quirúrgico. ${K(1609)}` },
      { x: 420, y: 530, ad: 'Acceso vascular', metin: `Hemorragia persistente por el punto de acceso vascular. ${K(1609)}` },
      { x: 274, y: 489, ad: 'Petequias', metin: `Petequias: hemorragias puntiformes en la piel. ${K(1609)}` },
      { x: 258, y: 139, ad: 'Equimosis', metin: `Equimosis: acumulación extensa de sangre violácea bajo la piel. ${K(1609)}` },
      { x: 814, y: 585, ad: 'Bolsa de orina', metin: `Hematuria: también sale sangre por la vía urinaria. ${K(1609)}` }
    ] }]
  });

  /* ---------- 2. Masif transfüzyon akışı ---------- */
  const ES = (x, y, n, w = 15, h = 24) => torbalar(x, y, n, w, h, 'crit');
  const MTP = [
    { q: ['¿Se necesita', 'transfusión urgente?'], alt: 'PA &lt;70 mmHg', yan: 'H', ey: ['Cristaloide; sangre', 'según el laboratorio'], ic: (x, y) => torba(x + 14, y, 20, 32, 'basic'), asagi: '2 U de CH', m: `El criterio para dar sangre del grupo O es una presión arterial por debajo de 70 mmHg. ${K(1610)}` },
    { q: ['2 U de CH', '¿No bastaron?'], alt: 'PA &lt;90 mmHg o pérdida = volemia', yan: 'H', ey: ['Cristaloide + sangre,', 'según el laboratorio'], ic: (x, y) => torba(x + 14, y, 20, 32, 'basic'), asagi: 'Inicio del protocolo', m: `Si tras dos unidades la presión arterial sigue por debajo de 90 mmHg o la pérdida iguala la volemia, se inicia el protocolo. ${K(1610)}` },
    { q: ['¿Hay coagulopatía', 'en el laboratorio?'], alt: '', yan: 'E', ey: ['4 U de PFC +', '6 conc. de plaquetas'], ic: (x, y) => torbalar(x, y - 6, 4, 11, 19, 'ok', 2) + torbalar(x, y + 21, 6, 7, 14, 'accent', 1.6), m: `Si hay coagulopatía, se administran 4 unidades de plasma fresco congelado y 6 concentrados de plaquetas. Hto, TP, TTPa, fibrinógeno y plaquetas se siguen en la hoja de control. ${K(1610)}` },
    { q: ['¿Hto &lt;30%?'], alt: '', yan: 'E', ey: ['Hasta Hto 30%: sangre', 'total (preferida) o CH'], ic: (x, y) => ES(x + 4, y, 2, 18, 30), m: `Si el hematocrito es inferior al 30%, se da sangre total (preferida) o CH hasta alcanzar el 30%. ${K(1610)}` },
    { q: ['¿Supera el TP el umbral', 'de transfusión?'], alt: 'INR &gt;2,0; ojo, cerebro, vía aérea &gt;1,7', yan: 'E', bos: true, ey: ['Umbral superado;', 'sin recuadro en la fuente'], ic: (x, y) => tup(x + 8, y, 13, 34, mix('warn', 55), 0.6), m: `La fuente no dibuja aquí un cuadro de acción aparte. La Figura 49.11 indica PFC cuando TP y TTPa están prolongados, las plaquetas son normales y el fibrinógeno es normal o alto. ${K(1610)} ${K(1613)}` },
    { q: ['¿Plaquetas por debajo', 'del umbral?'], alt: 'por lo general &lt;75.000/µL', yan: 'E', ey: ['si son 25.000–50.000/µL', '6 conc. de plaquetas'], ic: (x, y) => torbalar(x, y + 4, 6, 8, 22, 'accent', 1.6), m: `El umbral suele ser 75.000/µL. Si el recuento es de 25.000–50.000/µL, se dan 6 concentrados de plaquetas. ${K(1610)}` },
    { q: ['¿Continuará', 'la pérdida de sangre?'], alt: '', yan: 'E', don: 2, ey: ['Con transfusión', 'mantener umbrales'], ic: (x, y) => torba(x + 10, y, 17, 30, 'ok') + torba(x + 34, y, 17, 30, 'accent'), m: `Si se prevé que continúe la pérdida de sangre, se mantienen los umbrales. No está claro entre qué componentes va la proporción 1:1 de la fuente. Si no se espera más pérdida, se cierra el protocolo. ${K(1610)}` }
  ];
  const elmas = (S, x, y, w, h, n, dur) => P(`M${x - w / 2} ${y}L${x} ${y - h / 2}L${x + w / 2} ${y}L${x} ${y + h / 2}Z`, dur === 2 ? 'accent-soft' : 'paper', dur ? 'accent' : 'muted', dur === 2 ? 3 : dur ? 2 : 1.2)
    + S.t(x, y + (n.alt ? (n.q.length > 1 ? -9 : -2) : n.q.length > 1 ? -2 : 5), n.q, { a: 'middle', c: 'b k', lh: 15 }) + (n.alt && n.alt.length < 24 ? S.t(x, y + (n.q.length > 1 ? 22 : 15), n.alt, { a: 'middle', c: 'k m' }) : '');
  VIZ.kl34b_mtp = (el) => kendi(el, {
    baslik: 'Diagrama de flujo de la transfusión masiva', vb: [640, 884], vbDar: [360, 372], q: { k: 0, yol: [], son: null },
    dugme: (q) => (q.son ? '' : '<button type="button" class="btn" data-b="E">SÍ</button><button type="button" class="btn" data-b="H">NO</button>') + (q.yol.length ? '<button type="button" class="btn ghost" data-b="bas">↺ Reiniciar</button>' : ''),
    tik: (b, q) => {
      if (b === 'bas') { q.k = 0; q.yol = []; q.son = null; q.onceki = null; return; }
      const n = MTP[q.k]; q.onceki = [q.k, b];
      q.yol = q.yol.filter((z) => z[0] !== q.k); q.yol.push([q.k, b]);
      if (q.k < 2 && b === 'H') q.son = 'yan';
      else if (q.k === 6 && b === 'H') q.son = 'cerrar';
      else if (q.k === 6) { q.k = n.don; q.yol = q.yol.filter((z) => z[0] < 2 || z[0] === 6); }
      else q.k++;
    },
    ciz: (S, q) => {
      const cv = (k) => { const z = q.yol.find((y) => y[0] === k); return z ? z[1] : null; };
      let s = '';
      if (S.dar) {
        for (let i = 0; i < 7; i++) { const v = cv(i), on = i === q.k && !q.son; s += D(54 + i * 42, 20, on ? 9 : 6, v ? 'accent' : on ? 'accent-soft' : 'paper', on || v ? 'accent' : 'muted', 2) + (i < 6 ? P(`M${64 + i * 42} 20h22`, 'none', v ? 'accent' : 'muted', 1.5) : ''); }
        const n = MTP[q.k];
        if (q.son) {
          const kap = q.son === 'cerrar', met = kap ? ['Cerrar el protocolo', 'de transfusión masiva'] : n.ey;
          return s + DK(50, 110, 260, 140, 16, 'ok-soft', 'ok', 2.5) + (kap ? P('M162 160l12 13l24 -28', 'none', 'ok', 6) : G(180, 130, torba(0, 0, 30, 46, 'basic'))) + S.t(180, 210, met, { a: 'middle', c: 'b' });
        }
        s += elmas(S, 180, 112, 344, 132, { q: n.q, alt: '' }, 2) + (n.alt ? S.t(180, 196, n.alt, { a: 'middle', c: 'k m' }) : '');
        const kut = (x, har, yan) => {
          const ust = `M180 178`; let g = '';
          g += S.ok([[x + 78, 206], [x + 78, 246]], { renk: 'accent', w: 2.4 }) + S.rozet(x + 78, 222, har === 'E' ? 'SÍ' : 'NO', { dolgu: har === 'E' ? 'ok-soft' : 'warn-soft', renk: har === 'E' ? 'ok' : 'warn' });
          const i = q.k, ilk = i < 2;
          const met = yan ? n.ey : ilk ? [n.asagi] : i === 6 ? ['Cerrar el protocolo'] : ['Sin producto;', 'siguiente decisión'];
          g += DK(x, 250, 156, 112, 12, 'paper', n.bos && yan ? 'muted' : 'line', 2) + (yan ? G(x + 50, 264, n.ic(0, 0)) : i === 0 ? ES(x + 56, 264, 2, 20, 34) : i === 6 ? P(`M${x + 64} 282l10 11l20 -24`, 'none', 'ok', 5) : S.ok([[x + 78, 262], [x + 78, 296]], { renk: 'muted', w: 3 }));
          return g + S.t(x + 78, 326, met, { a: 'middle', c: 'b k', lh: 17 });
        };
        s += kut(12, 'H', n.yan === 'H') + kut(192, 'E', n.yan === 'E');
        return s;
      }
      const cx = 178, cy = (i) => 116 + i * 110, ax = 384, aw = 232;
      const renk = (on) => ({ renk: on ? 'accent' : 'muted', w: on ? 3.4 : 1.4 });
      s += DK(40, 8, 276, 46, 10, 'chip', 'line', 1.5) + ES(50, 16, 4, 12, 25) + S.t(118, 27, ['4 U de CH O Rh(+) listas;', 'O Rh(−) para mujeres'], { c: 'k', lh: 16 });
      s += tup(352, 10, 11, 38, mix('crit', 60), 0.6) + tup(370, 10, 11, 38, mix('basic', 60), 0.6) + tup(388, 10, 11, 38, mix('accent', 60), 0.6) + S.t(410, 25, ['Enviar: hemograma, TP,', 'TTPa, fibrinógeno'], { c: 'k', lh: 16 });
      s += S.ok([[cx, 54], [cx, 76]], renk(true));
      MTP.forEach((n, i) => {
        const y = cy(i), v = cv(i), yanOn = v === n.yan, asOn = !!v && !yanOn, on = i === q.k && !q.son, ad = (h) => (h === 'E' ? 'SÍ' : 'NO');
        const asH = n.yan === 'E' ? 'H' : 'E';
        if (n.yan === 'E' && i < 6) s += S.cizgi([[ax + aw / 2, y + 27], [ax + aw / 2, y + 55], [cx, y + 55]], renk(yanOn));
        s += S.ok([[cx + 132, y], [ax - 4, y]], renk(yanOn));
        s += S.ok([[cx, y + 38], [cx, y + 71]], renk(asOn || (yanOn && n.yan === 'E' && i < 6)));
        s += DK(ax, y - 27, aw, 54, 10, yanOn ? (i < 2 ? 'ok-soft' : 'accent-soft') : 'paper', yanOn ? 'accent' : 'line', yanOn ? 2.6 : 1.5) + n.ic(ax + 10, y - 17) + S.t(ax + 72, y - 3, n.ey, { c: 'k' + (yanOn ? ' b' : ''), lh: 17 });
        s += elmas(S, cx, y, 264, 78, n, on ? 2 : v ? 1 : 0);
        if (n.alt && n.alt.length >= 24) s += Y(S, 624, y - 34, n.alt, { a: 'end', c: 'm' });
        s += S.rozet(346, y - 14, ad(n.yan), { dolgu: 'paper', renk: yanOn ? 'accent' : 'line', w: 52 }) + S.rozet(cx - 36, y + 52, ad(asH), { dolgu: 'paper', renk: asOn ? 'accent' : 'line', w: 52 });
        if (n.asagi) s += (i === 0 ? ES(cx + 12, y + 42, 2, 12, 19) : '') + S.t(cx + (i === 0 ? 46 : 12), y + 57, n.asagi, { c: 'b k' });
      });
      const y2 = cy(2), y6 = cy(6), d = cv(6) === 'E';
      s += S.ok([[ax + aw, y6], [630, y6], [630, y2 - 50], [cx + 4, y2 - 50]], { ...renk(d), kesik: !d });
      s += DK(cx - 84, y6 + 73, 168, 34, 10, q.son === 'cerrar' ? 'ok-soft' : 'paper', q.son === 'cerrar' ? 'ok' : 'line', 2) + S.t(cx, y6 + 95, 'Cerrar el protocolo', { a: 'middle', c: 'b k' });
      s += S.t(ax, y6 + 70, ['Volemia efectiva 70–90 mL/kg', 'Umbral de fibrinógeno &lt;100 mg/dL'], { c: 'k m', lh: 18 });
      return s;
    },
    metin: (q) => {
      if (q.son === 'yan') return `<b>El camino termina aquí.</b> ${q.k === 0 ? 'Sin indicación de transfusión urgente' : 'Bastaron 2 U de CH'}: se administran cristaloides y la sangre se elige según los valores de laboratorio. ${K(1610)}`;
      if (q.son === 'cerrar') return `<b>Protocolo cerrado.</b> No se espera más pérdida de sangre. ${K(1610)}`;
      const o = q.onceki, g = o && o[1] === 'E' && o[0] === 4 ? `<b>TP por encima del umbral.</b> ${MTP[4].m} ` : o && o[1] === 'E' && o[0] === 6 ? '<b>Se espera pérdida. Revise de nuevo los umbrales.</b> ' : '';
      return `${g}<b>Decisión ${q.k + 1}/7.</b> ${q.k === 4 ? `Se supera el umbral cuando el INR pasa de 2,0 por lo general, o de 1,7 en la hemorragia ocular, cerebral o de la vía aérea. ${K(1610)}` : MTP[q.k].m} Pulse SÍ o NO.`;
    }
  });

  /* ---------- 3. Trombosit: ölçülen ve hesaplanan ---------- */
  const TR = {
    a: { son: 30, o: [[0, 225], [4, 215], [10, 160], [15, 120], [21, 85], [26, 65], [30, 50]], h: [[0, 225], [5, 158], [10, 105], [15, 70], [20, 45], [25, 28], [30, 17]] },
    b: { son: 48, o: [[0, 150], [6, 125], [11, 106], [16, 88], [21, 71], [28, 57], [35, 45], [41, 40], [48, 33]], h: [[0, 150], [5, 92], [10, 52], [15, 30], [20, 16], [25, 8], [30, 4], [34, 1]] }
  };
  Object.values(TR).forEach((z) => { z.fo = ara(z.o); z.fh = ara(z.h); });
  VIZ.kl34b_trombosit = (el) => SEKIL.grafik(el, {
    baslik: 'Recuento de plaquetas con la transfusión', vb: [640, 380], vbDar: [380, 420],
    x: { min: 0, max: 50, ad: 'Unidades transfundidas', adimlar: [0, 10, 20, 30, 40, 50] }, y: { min: 0, max: 300, ad: 'Plaquetas (×10⁹/L)', adimlar: [0, 100, 200, 300] },
    secenek: { id: 's', ad: 'Serie', liste: [{ d: 'a', ad: 'Serie A' }, { d: 'b', ad: 'Serie B' }] },
    param: [{ id: 'u', ad: 'Sangre administrada', min: 0, max: 50, adim: 1, deger: 15, birim: 'unidades' }],
    egriler: [{ f: (x, p) => TR[p.s].fh(x), renk: 'basic', w: 2.6 }, { f: (x, p) => TR[p.s].fo(x), renk: 'accent' }],
    ek: (S, p, X, YY) => {
      const z = TR[p.s], u = Math.min(p.u, z.son), yo = z.fo(u), yh = z.fh(u);
      let s = '';
      [[75, 'hemorragia dilucional', 0], [50, 'hemorragia quirúrgica', 0], [10, S.dar ? '' : 'hemorragia espontánea', 1]].forEach((q) => { s += S.cizgi([[X(0), YY(q[0])], [X(50), YY(q[0])]], { renk: 'crit', w: 1.2, kesik: true }) + (q[1] ? Y(S, q[2] ? X(0) + 5 : X(50) - 3, YY(q[0]) - 4, `${q[0]} ${q[1]}`, { a: q[2] ? null : 'end', renk: 'crit' }) : ''); });
      s += Y(S, X(11.5) + 4, YY(z.fo(11.5)) - 10, 'medido', { c: 'b', renk: 'accent' }) + Y(S, X(S.dar ? 7 : 8) - 8, YY(z.fh(8)) + (p.s === 'a' ? 22 : 10), S.dar ? 'cálculo' : 'calculado', { a: 'end', c: 'b', renk: 'basic' });
      z.o.forEach((q, i) => { if (p.s === "b" && (i === 0 || i === z.o.length - 1)) return; s += D(X(q[0]), YY(q[1]), 4.6, mix('accent', 35), 'accent', 1.8); });
      s += S.cizgi([[X(u), YY(0)], [X(u), YY(Math.max(yo, 0))]], { renk: 'ink', w: 1.4, kesik: true });
      if (Number.isFinite(yh)) s += P(`M${f(X(u))} ${f(YY(yh))}V${f(YY(yo))}`, 'none', 'ok', 6, 0.55) + D(X(u), YY(yh), 6, 'basic', 'paper', 2);
      s += D(X(u), YY(yo), 6.5, 'accent', 'paper', 2);
      /* dalak + kemik iliğinden salım */
      const k = S.dar ? 0.62 : 1, ox = S.dar ? X(26) : X(27.5), oy = YY(300) + 6, kat = Number.isFinite(yh) ? Math.round(S.clamp((yo - yh) / 8, 1, 7)) : 5;
      let g = P('M14 12C34 -6 70 2 78 30C84 54 66 76 44 72C52 62 50 54 42 48C34 42 34 34 22 34C8 34 4 22 14 12Z', mix('crit', 52, 'ink'), mix('crit', 60, 'ink'), 1.6) + P('M26 14C44 6 64 14 70 34', 'none', mix('crit', 30), 2.4, 0.7) + [0, 1, 2, 3, 4].map((i) => D(36 + R(i + 2) * 32, 22 + R(i + 9) * 30, 2.4, mix('paper', 70, 'crit'))).join('');
      g += G(160, 4, P('M4 0C14 -8 24 2 25 8C27 2 40 -6 49 3C56 12 46 22 40 26C37 38 37 52 40 66H12C15 52 15 38 12 26C2 22 -4 10 4 0Z', mix('warn', 14), mix('ink', 55), 1.6) + P('M18 24C20 40 20 54 18 66H34C32 54 32 40 34 24Q26 14 18 24Z', mix('crit', 55), mix('crit', 60, 'ink'), 1) + [0, 1, 2, 3, 4, 5].map((i) => D(22 + R(i) * 8, 26 + i * 6, 1.9, mix('warn', 80))).join(''));
      g += P('M-4 98H226M-4 128H226', 'none', mix('crit', 65), 3) + DK(-4, 99.5, 230, 27, 0, mix('crit', 14)) + S.ok([[54, 78], [66, 100]], { renk: 'muted', w: 2 }) + S.ok([[186, 74], [176, 100]], { renk: 'muted', w: 2 });
      for (let i = 0; i < kat; i++) g += plt(14 + i * 32, 113 + (R(i) - 0.5) * 10, 7, { sol: i % 3 === 1, rot: i * 40 });
      s += G(ox, oy, g, 0, k) + Y(S, ox + 2, oy + 150 * k - (S.dar ? -6 : 4), S.dar ? ['liberación esplénica y medular'] : ['liberación desde el bazo y la médula ósea (tenue: función insuficiente)'].map((q) => q.replace(' (tenue: función insuficiente)', '')));
      return s;
    },
    okuma: (p) => { const z = TR[p.s], u = Math.min(p.u, z.son), yh = z.fh(u), o = Math.round(z.fo(u) / 5) * 5, h = Number.isFinite(yh) ? Math.round(yh / 5) * 5 : null;
      return `<b>${u} unidades${p.u > z.son ? ' (último punto de la serie)' : ''}.</b> Medido ≈${o}, calculado ${h == null ? 'sin dibujar' : h < 5 ? '&lt;5' : '≈' + h} ×10⁹/L. ${Number.isFinite(yh) && z.fo(u) > yh ? 'La diferencia en verde puede explicarse por la liberación desde el bazo y la médula ósea. ' : ""}Algunas plaquetas (las de color más tenue) no funcionan bien. ${K('1610–1611')}`; }
  });

  /* ---------- 4. Ünite ve klinik kanama ---------- */
  const DY = [[5, 0, 21], [10, 0, 21], [15, 0, 19], [20, 30, 14], [25, 90, 10], [30, 100, 7]];
  VIZ.kl34b_diyatez = (el) => SEKIL.grafik(el, {
    baslik: 'Unidades administradas y porcentaje de pacientes con hemorragia clínica', vb: [640, 350], vbDar: [380, 380],
    x: { min: 0, max: 33, ad: 'Sangre administrada (unidades)', adimlar: [0, 5, 10, 15, 20, 25, 30] }, y: { min: -18, max: 110, ad: 'Con hemorragia clínica (%)', adimlar: [0, 20, 40, 60, 80, 100] },
    param: [{ id: 'u', ad: 'Sangre administrada', min: 5, max: 30, adim: 5, deger: 20, birim: 'unidades' }],
    ek: (S, p, X, YY) => {
      let s = S.cizgi(DY.map((q) => [X(q[0]), YY(q[1])]), { renk: 'crit', w: 3 });
      DY.forEach((q) => { const on = q[0] === p.u, r = 4 + Math.sqrt(q[2]) * (S.dar ? 1.5 : 1.9); s += D(X(q[0]), YY(q[1]), r, on ? 'crit' : mix('crit', 30), 'crit', 2) + (on ? D(X(q[0]), YY(q[1]), r + 5, 'none', 'ink', 1.5) : ''); s += Y(S, X(q[0]) + (q[1] ? 14 : 0), YY(q[1]) + r + 16, 'n=' + q[2], { a: 'middle', c: on ? 'b' : '' }); });
      const d = DY.find((q) => q[0] === p.u) || DY[3], n = Math.round(d[1] / 10), g = S.dar ? 21 : 30, x0 = X(0) + (S.dar ? 24 : 40), y0 = YY(110) + (S.dar ? 46 : 50);
      s += Y(S, x0 - 10, y0 - (S.dar ? 22 : 28), S.dar ? 'en 10 pacientes' : 'hemorragia clínica en 10 pacientes', { c: 'b' });
      for (let i = 0; i < 10; i++) s += damla(x0 + (i % 5) * g, y0 + (i > 4 ? g * 1.25 : 0), g * 0.3, i < n ? 'crit' : 'paper', i < n ? 1 : 0.6);
      return s + Y(S, x0 - 10, y0 + g * 1.25 + (S.dar ? 28 : 32), '≈' + d[1]+'\x25', { renk: 'crit', c: 'b' });
    },
    okuma: (p) => { const d = DY.find((q) => q[0] === p.u) || DY[3]; return `<b>${p.u} unidades: ${d[1] === 0 ? 'sin hemorragia' : `aprox. ${d[1]}%`} (n = ${d[2]}).</b> En esta serie no hubo hemorragia clínica con 5, 10 y 15 unidades; con 20 unidades fue de cerca del 30%, con 25 del 90% y con 30 del 100%. Hacia la derecha disminuye el número de pacientes, por lo que los porcentajes son aproximados. ${K(1612)}`; }
  });

  /* ---------- 5. Fibrinojen ---------- */
  const FB = [[[0.2, 450], [0.42, 430], [0.63, 280], [0.82, 245], [1.2, 155], [1.5, 120], [1.8, 75], [2, 60]], [[0, 300], [0.1, 275], [0.2, 255], [0.4, 205], [1, 75], [1.5, 40], [1.77, 40], [2, 40]], [[0.2, 295], [0.4, 130], [0.62, 108], [0.74, 100]]];
  const dog = (pts, x) => { for (let i = 1; i < pts.length; i++) if (x >= pts[i - 1][0] - 1e-9 && x <= pts[i][0] + 1e-9) return pts[i - 1][1] + ((x - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0])) * (pts[i][1] - pts[i - 1][1]); return NaN; };
  const fbOku = (x) => FB.map((z) => dog(z, x)).filter(Number.isFinite);
  VIZ.kl34b_fibrinojen = (el) => SEKIL.grafik(el, {
    baslik: 'Volemia sustituida y fibrinógeno', vb: [640, 370], vbDar: [380, 410],
    x: { min: 0, max: 2, ad: 'Volemias sustituidas', adimlar: [0, 0.4, 0.8, 1.2, 1.6, 2] }, y: { min: 0, max: 470, ad: 'Fibrinógeno (mg/dL)', adimlar: [0, 100, 200, 300, 400] },
    secenek: { id: 's', ad: 'Líquido administrado', liste: [{ d: 'es', ad: 'CH + cristaloide' }, { d: 'tam', ad: 'Sangre total' }] },
    param: [{ id: 'v', ad: 'Volumen repuesto', min: 0.2, max: 2, adim: 0.1, deger: 1, birim: 'veces' }],
    ek: (S, p, X, YY) => {
      const es = p.s === 'es', v = es ? fbOku(p.v) : [300], ort = v.reduce((a, b) => a + b, 0) / v.length; let s = '';
      const yat = (y, ad, alt) => S.cizgi([[X(0), YY(y)], [X(2), YY(y)]], { renk: 'crit', w: 1.3, kesik: true }) + Y(S, X(2) - 3, YY(y) + (alt ? 15 : -5), ad, { a: 'end', renk: 'crit' });
      s += yat(150, es ? '150' : S.dar ? '&lt;150: pensar en CID' : '&lt;150: con sangre total sugiere CID') + yat(100, S.dar ? '100 SFGH' : '100 umbral de transfusión (SFGH)', true);
      FB.forEach((z, i) => { s += G(0, 0, S.cizgi(z.map((q) => [X(q[0]), YY(q[1])]), { renk: 'accent', w: 2.4 }) + z.map((q) => D(X(q[0]), YY(q[1]), 3.8, mix('accent', 35), 'accent', 1.5)).join(''), 0, 1, es ? 0.85 : 0.16); });
      if (es) s += Y(S, X(0.48), YY(425), 'paciente 1') + Y(S, X(0) + 4, YY(322), 'paciente 2') + Y(S, X(0.33), YY(66), 'paciente 3', { a: 'middle' });
      else s += S.cizgi([[X(0), YY(300)], [X(2), YY(300)]], { renk: 'ok', w: 3.4, kesik: true }) + Y(S, X(0) + 10, YY(300) + 20, 'sin cambio si no hay CID (esquemático)', { renk: 'ok', c: 'b' });
      s += S.cizgi([[X(p.v), YY(0)], [X(p.v), YY(470)]], { renk: 'ink', w: 1.3, kesik: true });
      if (es && v.length > 1) s += P(`M${f(X(p.v))} ${f(YY(Math.min(...v)))}V${f(YY(Math.max(...v)))}`, 'none', 'accent', 9, 0.3);
      v.forEach((y) => { s += D(X(p.v), YY(y), 6, es ? 'accent' : 'ok', 'paper', 2); });
      /* pıhtı: fibrin ağı düzeyle seyrelir */
      const tw = S.dar ? 104 : 150, th = S.dar ? 44 : 56, tx = X(2) - tw - 6, ty = YY(470) + 8;
      s += G(tx, ty, DK(0, 0, tw, th, th / 2, mix('crit', 10), 'muted', 1.6) + ag(tw / 2, th / 2, tw - 16, th - 8, Math.round(ort / 11), 4, { w: 1.6 }) + [0, 1, 2, 3, 4, 5].map((i) => eri(20 + i * (tw - 40) / 5, th / 2 + (R(i) - 0.5) * th * 0.5, S.dar ? 5.5 : 7, i * 37)).join(''));
      return s + Y(S, tx + tw / 2, ty + th + 16, 'red de fibrina en el coágulo', { a: 'middle' });
    },
    okuma: (p) => { if (p.s === 'tam') return `<b>Sangre total.</b> El fibrinógeno no disminuye con sangre total; la línea horizontal es una representación esquemática de esta frase. Si el nivel es inferior a 150 mg/dL, no se explica solo por la dilución y sugiere con fuerza una CID. ${K('1612–1613')}`;
      const v = fbOku(p.v), a = Math.round(Math.min(...v) / 5) * 5, b = Math.round(Math.max(...v) / 5) * 5; return `<b>Tras sustituir ${String(p.v.toFixed(1)).replace('.', ',')} veces la volemia</b>, el fibrinógeno de los pacientes de ejemplo es de unos ${a === b ? a : `${a}–${b}`} mg/dL. Con CH y cristaloides, el nivel cae de forma marcada incluso sin CID. ${K('1612–1613')}`; }
  });

  /* ---------- 6. DİK ---------- */
  VIZ.kl34b_dik = (el) => SEKIL.sahne(el, {
    baslik: 'Coagulación y hemorragia difusas en el vaso pequeño', vb: [640, 420], vbDar: [360, 560], hareket: true,
    secenek: { id: 's', ad: 'Situación', liste: [{ d: 'sur', ad: 'El desencadenante persiste' }, { d: 'ted', ad: 'Corregido + componente administrado' }] },
    param: [{ id: 'a', ad: 'Activación (esquemática)', min: 0, max: 100, adim: 5, deger: 70 }],
    ciz: (S, t, p) => {
      const k = S.w / 640, X = (x) => x * k, a = p.a / 100, ted = p.s === 'ted', tr = ted ? a * 0.3 : a, lev = ted ? 1 - 0.2 * a : 1 - 0.88 * a, yk = [88, 150, 212], M = 150;
      const kol = (y) => `M${X(170)} ${M}C${f(X(225))} ${M} ${f(X(225))} ${y} ${f(X(280))} ${y}H${f(X(380))}C${f(X(435))} ${y} ${f(X(435))} ${M} ${f(X(490))} ${M}`;
      const boru = `M-10 ${M}H${X(200)}`, boru2 = `M${X(460)} ${M}H${X(660)}`;
      let s = [boru, boru2].map((d) => P(d, 'none', mix('basic', 48), 68, 1, 'stroke-linecap:butt')).join('') + yk.map((y) => P(kol(y), 'none', mix('basic', 48), 38)).join('');
      s += [boru, boru2].map((d) => P(d, 'none', mix('crit', 13), 54, 1, 'stroke-linecap:butt')).join('') + yk.map((y) => P(kol(y), 'none', mix('crit', 13), 26)).join('');
      /* endotel çekirdekleri */
      for (let i = 0; i < 7; i++) { const x = i < 4 ? 25 + i * 48 : 500 + (i - 4) * 52; s += EL(X(x), M - 31, 8 * k + 3, 2.6, mix('basic', 85, 'ink')) + EL(X(x + 18), M + 31, 8 * k + 3, 2.6, mix('basic', 85, 'ink')); }
      const pos = (u, j, dy) => { const x = -20 + u * 690, g = S.clamp((x < 330 ? x - 180 : 480 - x) / 100, 0, 1), e = g * g * (3 - 2 * g); return [X(x), M + (yk[j] - M) * e + dy * (1 - e * 0.65)]; };
      const kap = [tr > 0.45, tr > 0.9, tr > 0.7], hz = kap.every(Boolean) ? 0 : 0.1 * (1 - 0.72 * tr);
      for (let i = 0; i < 18; i++) { let j = i % 3; if (kap[j]) j = kap[1] ? 1 : j === 0 && !kap[2] ? 2 : 1; const u = mod(R(i + 1) + t * hz, 1), q = pos(u, j, (R(i + 40) - 0.5) * 36); s += eri(q[0], q[1], S.dar ? 6.5 : 8.5, i * 47 + t * 12); }
      for (let i = 0; i < Math.round(9 * lev); i++) { const j = kap[i % 3] ? 1 : i % 3, q = pos(mod(R(i + 70) + t * hz, 1), j, (R(i + 90) - 0.5) * 42); s += plt(q[0], q[1], S.dar ? 4.6 : 5.6, { rot: i * 50 }); }
      /* doku faktörü / VIIa yaması ve trombin */
      const nt = Math.round(a * 7);
      for (let i = 0; i < nt; i++) { const x = X(46 + i * 16); s += P(`M${f(x)} ${M + 28}v-11`, 'none', 'accent', 2.6) + D(x, M + 15, 3.6, 'accent', 'paper', 0.8); }
      if (!ted) for (let i = 0; i < Math.round(tr * 14); i++) { const q = pos(0.14 + mod(R(i + 120) + t * 0.16, 1) * 0.42, i % 3, 14 * (1 - i % 3)); s += D(q[0], q[1], 3.4, 'clin', 'paper', 0.8); }
      /* pıhtılar */
      yk.forEach((y, j) => {
        const b = S.clamp((tr - [0.12, 0.5, 0.3][j]) / 0.45, 0, 1); if (b <= 0) return;
        s += ag(X(330), y, (40 + 70 * b) * k, 24, Math.round(6 + 16 * b), j * 30 + 2, { kes: a > 0.5 ? 0.4 : 0 });
        for (let i = 0; i < Math.round(2 + 3 * b); i++) s += plt(X(330 + (i - 2) * 20 * b), y + (R(i + j * 9) - 0.5) * 9, S.dar ? 5 : 6, { ak: 1, sd: i + j * 5 });
        if (a > 0.5) s += enzim(X(330 + 58 * b) + Math.sin(t * 2 + j) * 3, y - 2, 7.5, 180, 'basic', 0.35 + 0.3 * Math.abs(Math.sin(t * 3 + j)));
      });
      if (a > 0.5) for (let i = 0; i < Math.round(a * 11); i++) { const q = pos(0.6 + mod(R(i + 160) + t * 0.06, 1) * 0.42, i % 3, (R(i + 180) - 0.5) * 38); s += P(`M${f(q[0] - 4)} ${f(q[1])}q3 -4 7 0`, 'none', mix('ink', 75), 2); }
      const kanar = !ted && a > 0.6;
      if (kanar) for (let i = 0; i < Math.round((a - 0.55) * 18); i++) { const u = mod(R(i + 200) + t * 0.18, 1); s += eri(X(540 + i * 12) + Math.sin(i) * 6, M - 30 - u * 44, S.dar ? 5 : 7, i * 60 + t * 20, 1 - u * 0.75); }
      if (a > 0) s += Y(S, X(16), M + 54, S.dar ? ['factor tisular', '/ VIIa'] : 'factor tisular / VIIa', { renk: 'accent' });
      if (!ted && tr > 0.1) s += Y(S, X(150), M - 42, 'trombina', { a: 'middle', renk: 'clin' });
      if (tr > 0.12) s += Y(S, X(330), 60, 'fibrina + agregado de plaquetas', { a: 'middle' });
      if (a > 0.5) s += Y(S, S.w - 6, M + 54, S.dar ? ['producto de', 'degradación de fibrina'] : 'producto de degradación de fibrina', { a: 'end' });
      if (kanar) s += Y(S, S.w - 6, S.dar ? 84 : 62, S.dar ? 'sangre que rezuma' : 'hematíes extravasados', { a: 'end', renk: 'crit', c: 'b' });
      /* hazneler */
      const hy = S.dar ? 284 : 280, hz2 = (x, ad, renk) => DK(x, hy, 44, 90, 8, 'paper', 'muted', 1.6) + DK(x + 2, hy + 88 - 84 * lev, 40, 84 * lev, 6, mix(renk, 60)) + EL(x + 22, hy + 89 - 84 * lev, 20, 4, mix(renk, 35)) + EL(x + 22, hy, 22, 5, 'paper', 'muted', 1.6) + Y(S, x + 22, hy + 108, ad, { a: 'middle' });
      const h1 = S.dar ? 34 : 50, h2 = S.dar ? 124 : 160;
      s += hz2(h1, ['factores', 'I, II, V, VIII'], 'clin') + hz2(h2, 'plaquetas', 'warn');
      /* böbrek */
      const bx = S.dar ? 120 : 282, by = S.dar ? 412 : 268, isk = S.clamp(tr * 1.15 - 0.1, 0, 1);
      if (!S.dar) s += P(`M${X(290)} 236L${bx + 34} ${by + 6}M${X(375)} 236L${bx + 98} ${by + 18}`, 'none', 'muted', 1.2, 0.8, 'stroke-dasharray:4 4');
      s += bobrek(bx, by, S.dar ? 1 : 1.02, isk);
      s += Y(S, bx + 112, by + 74, isk > 0.5 ? ['riñón:', 'necrosis isquémica'] : 'riñón', { c: isk > 0.5 ? 'b' : '', renk: isk > 0.5 ? 'crit' : 'ink' });
      const lx = S.dar ? 218 : 508, ly = S.dar ? 290 : 284, bz = tr > 0.35;
      ['TP', 'TTPa', 'tiempo de trombina', 'plaquetas', 'fibrinógeno'].forEach((z, i) => { const yk2 = i < 3, g = ly + i * 22; s += Y(S, lx + 20, g, z) + (bz ? S.ok(yk2 ? [[lx + 6, g + 2], [lx + 6, g - 12]] : [[lx + 6, g - 12], [lx + 6, g + 2]], { renk: ted ? 'ok' : 'crit', w: ted ? 1.4 : 2.6, soluk: false }) : P(`M${lx} ${g - 5}h12`, 'none', 'muted', 2)); });
      return s;
    },
    metin: (p) => {
      if (p.s === 'ted') return `<b>Corrija la causa y reponga lo consumido.</b> El objetivo es reducir el consumo y reponer los factores y las plaquetas que faltan. La heparina es controvertida; solo se recomienda si el riesgo trombótico es muy alto. ${K(1627)}`;
      if (p.a < 35) return `<b>Inicio.</b> El complejo factor tisular/VIIa genera trombina dentro del vaso; aparecen las primeras hebras de fibrina. ${K(1627)}`;
      if (p.a < 65) return `<b>Trombosis y consumo.</b> El agregado de fibrina y plaquetas obstruye los capilares; se consumen los factores I, II, V y VIII y las plaquetas. ${K(1611)}`;
      return `<b>Trombosis y hemorragia a la vez.</b> Se obstruye la microcirculación y se produce necrosis isquémica, sobre todo en el riñón. El sistema fibrinolítico degrada el exceso de fibrina; como los depósitos se vacían, la sangre rezuma por la pared. ${K(1611)} ${K(1627)}`;
    }
  });

  /* ---------- 7. Koagülopatide ilk tedavi ---------- */
  const itDal = (q) => {
    const pt = q.pt === 'u', tr = q.tr === 'd', fb = q.fb === 'd', is = q.is === 'v', L = [];
    if (pt && tr && fb) L.push('C');
    else { if (pt && !tr && !fb) L.push('B'); if (tr || is) L.push('A'); }
    return L;
  };
  VIZ.kl34b_ilktedavi = (el) => kendi(el, {
    baslik: 'Del patrón de laboratorio al primer producto', vb: [640, 500], vbDar: [360, 560], q: { pt: 'u', tr: 'd', fb: 'd', is: 'y' },
    segler: [{ id: 'pt', ad: 'TP y TTPa', baslik: 'TP/TTPa', liste: [['n', 'normal'], ['u', 'prolongados']] }, { id: 'tr', ad: 'Plaquetas', baslik: 'Plaquetas', liste: [['n', 'normal'], ['d', 'bajas']] }, { id: 'fb', ad: 'Fibrinógeno', baslik: 'Fibrinógeno', liste: [['n', 'normal/alto'], ['d', 'bajas']] }, { id: 'is', ad: 'Sospecha de disfunción plaquetaria', baslik: '¿Disfunción?', liste: [['y', 'no'], ['v', 'sí']] }],
    ciz: (S, q) => {
      const W = S.w, d = S.dar, L = itDal(q); let s = '';
      /* üst gövde: dört ön adım */
      const gx = [0, 1, 2, 3].map((i) => (W / 4) * (i + 0.5)), gy = 46;
      const deri = P('M-34 -22H34V22Q17 28 0 22T-34 22Z', mix('warn', 24), mix('warn', 55, 'ink'), 1.2) + [...Array(12)].map((_, i) => D(-26 + R(i) * 24, -15 + R(i + 20) * 28, 1.7, 'crit')).join('') + EL(16, 4, 12, 9, mix('clin', 30, 'crit'), null, 0, 0.5) + P('M34 -20L12 -8', 'none', 'basic', 4) + damla(8, -2, 4, 'crit');
      const dikis = P('M-30 6Q0 -14 30 6Q0 22 -30 6Z', mix('crit', 45), mix('crit', 70, 'ink'), 1.3) + [-16, 0, 16].map((x) => P(`M${x - 4} -16Q${x + 8} 4 ${x - 2} 22`, 'none', 'ink', 2)).join('') + P('M34 -22A14 14 0 0 0 16 -10', 'none', 'basic', 3);
      const tps = ['crit', 'basic', 'accent', 'warn'].map((z, i) => tup(-27 + i * 15, -20, 10, 40, mix(z, 60), 0.62)).join('');
      s += G(gx[0], gy, deri) + G(gx[1], gy, dikis) + termo(gx[2], gy - 24, 36, 0.8, 'ok') + G(gx[3], gy, tps);
      [0, 1, 2].forEach((i) => { const pay = d ? 36 : 46; s += S.ok([[gx[i] + pay, gy], [gx[i + 1] - pay, gy]], { renk: 'muted', w: 2 }); });
      [d ? ['hemorragia', 'difusa'] : ['hemorragia difusa'], d ? ['hemostasia', 'quirúrgica'] : ['lograr la hemostasia quirúrgica'], d ? ['corregir', 'la hipotermia'] : ['corregir la hipotermia'], d ? ['cuatro', 'pruebas urgentes'] : ['cuatro pruebas urgentes']].forEach((z, i) => { s += Y(S, gx[i], 92, z, { a: 'middle' }); });
      /* dört ölçüm penceresi */
      const my = d ? 168 : 178, r = d ? 36 : 44, bz = [q.pt === 'u', q.tr === 'd', q.fb === 'd', q.is === 'v'];
      s += S.cizgi([[gx[3], d ? 112 : 100], [gx[3], d ? 118 : 116], [gx[0], d ? 118 : 116]], { renk: 'muted', w: 1.5 }) + gx.map((x) => P(`M${x} ${d ? 118 : 116}v${d ? 12 : 16}`, 'none', 'muted', 1.5)).join('');
      const an = bz[0] ? 300 : 120, yay = (a0, a1, rr) => `M${f(gx[0] + Math.sin(a0 / 57.3) * rr)} ${f(my - Math.cos(a0 / 57.3) * rr)}A${rr} ${rr} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${f(gx[0] + Math.sin(a1 / 57.3) * rr)} ${f(my - Math.cos(a1 / 57.3) * rr)}`;
      s += DK(gx[0] - 5, my - r - 10, 10, 10, 2, 'muted') + halka(gx[0], my, r, P(yay(0, an, r * 0.66), 'none', bz[0] ? 'crit' : 'ok', 7) + [0, 90, 180, 270].map((z) => P(`M${f(gx[0] + Math.sin(z / 57.3) * r * 0.84)} ${f(my - Math.cos(z / 57.3) * r * 0.84)}L${f(gx[0] + Math.sin(z / 57.3) * r * 0.95)} ${f(my - Math.cos(z / 57.3) * r * 0.95)}`, 'none', 'ink', 1.6)).join('') + P(`M${gx[0]} ${my}L${f(gx[0] + Math.sin(an / 57.3) * r * 0.7)} ${f(my - Math.cos(an / 57.3) * r * 0.7)}`, 'none', 'ink', 2.4) + D(gx[0], my, 3.5, 'ink'));
      let y = ''; for (let i = 0; i < 9; i++) { const a = i * 2.4, rr = r * 0.78 * Math.sqrt((i + 0.5) / 9); y += eri(gx[1] + Math.cos(a) * rr, my + Math.sin(a) * rr, r * 0.17, i * 40); } for (let i = 0; i < (bz[1] ? 2 : 11); i++) { const a = i * 2.4 + 1.3, rr = r * 0.82 * Math.sqrt((i + 0.4) / 11); y += plt(gx[1] + Math.cos(a) * rr, my + Math.sin(a) * rr, r * 0.1, { rot: i * 50 }); }
      s += halka(gx[1], my, r, y);
      s += halka(gx[2], my, r, ag(gx[2], my, r * 1.75, r * 1.75, bz[2] ? 4 : 24, 8, { w: 1.8 }));
      s += halka(gx[3], my, r, plt(gx[3], my, r * 0.5, { ak: !bz[3], sol: bz[3], sd: 5 }) + (bz[3] ? '' : [0, 1, 2, 3].map((i) => P(`M${f(gx[3] + Math.cos(i * 1.57 + 0.5) * r * 0.5)} ${f(my + Math.sin(i * 1.57 + 0.5) * r * 0.5)}L${f(gx[3] + Math.cos(i * 1.57 + 0.5) * r * 0.9)} ${f(my + Math.sin(i * 1.57 + 0.5) * r * 0.9)}`, 'none', mix('ink', 60), 2)).join('')));
      [['TP/TTPa', bz[0] ? 'prolongados' : 'normal'], ['plaquetas', bz[1] ? 'bajas' : 'normal'], ['fibrinógeno', bz[2] ? 'bajas' : 'normal/↑'], [d ? 'función' : 'función plaquetaria', bz[3] ? 'dudosa' : 'sin sospecha']].forEach((z, i) => { s += Y(S, gx[i], my + r + 18, z[0], { a: 'middle' }) + Y(S, gx[i], my + r + 34, z[1], { a: 'middle', c: 'b', renk: bz[i] ? 'crit' : 'ok' }); });
      /* üç dal */
      const uy = my + r + 46, dy = uy + 48, bx = [W / 6, W / 2, (W * 5) / 6];
      s += S.cizgi([[bx[0], uy + 14], [bx[2], uy + 14]], { renk: 'muted', w: 1.6 });
      ['A', 'B', 'C'].forEach((z, i) => {
        const on = L.includes(z), x = bx[i], pl = (a, b) => torba(x + a, dy + 14, d ? 22 : 30, d ? 38 : 48, b);
        s += S.ok([[x, uy + 14], [x, dy + 2]], { renk: on ? 'accent' : 'muted', w: on ? 4.5 : 1.5 });
        let g = '';
        if (z === 'A') g = torbalar(x - (d ? 47 : 64), dy + 14, 5, d ? 16 : 22, d ? 34 : 44, 'accent', d ? 3 : 4);
        if (z === 'B') g = pl(0, 'ok');
        if (z === 'C') g = pl(d ? -16 : -22, 'clin') + pl(d ? 16 : 22, 'accent');
        const yz = { A: d ? ['5–10 unidades', 'de plaquetas;', 'considerar', 'desmopresina'] : ['5–10 unidades de plaquetas;', 'considerar desmopresina'], B: d ? ['plasma', 'fresco', 'congelado'] : ['plasma fresco congelado'], C: d ? ['crio-', 'precipitado +', 'plaquetas'] : ['crioprecipitado', '+ plaquetas'] }[z];
        g += Y(S, x, dy + (d ? 76 : 92), yz, { a: 'middle', c: on ? 'b' : '' });
        s += G(0, 0, g, 0, 1, on ? 1 : 0.5);
      });
      const cy = dy + (d ? 118 : 118), con = L.includes('C');
      s += G(0, 0, S.ok([[bx[2], cy], [bx[2], cy + 18]], { renk: con ? 'accent' : 'muted', w: con ? 4 : 1.5 }) + Y(S, bx[2], cy + 35, d ? ['medir PDF', 'y evaluar', 'la fibrinólisis'] : ['medir PDF; en la CID', 'evaluar la fibrinólisis'], { a: 'middle', c: con ? 'b' : '' }), 0, 1, con ? 1 : 0.5);
      return s;
    },
    metin: (q) => {
      const L = itDal(q), pt = q.pt === 'u', anormal = pt || q.tr === 'd' || q.fb === 'd' || q.is === 'v';
      if (L.includes('C')) return `<b>TP/TTPa prolongados, plaquetas y fibrinógeno bajos.</b> Se miden los productos de degradación de la fibrina (PDF); se administran crioprecipitado y plaquetas y, en la CID, se evalúa la fibrinólisis. ${K(1613)} El producto de degradación no se administra, se mide: su aumento es un hallazgo de CID. ${K(1627)}`;
      if (L.length === 2) return `<b>Se encienden dos ramas a la vez.</b> La prolongación de TP/TTPa lleva a considerar el plasma fresco congelado; la sospecha de disfunción plaquetaria, 5–10 unidades de plaquetas y desmopresina. ${K(1613)}`;
      if (L[0] === 'B') return `<b>TP/TTPa prolongados, plaquetas normales, fibrinógeno normal o alto.</b> El primer producto es el plasma fresco congelado. ${K(1613)}`;
      if (L[0] === 'A') return `<b>Plaquetas bajas o sospecha de disfunción plaquetaria.</b> Se administran 5–10 unidades de plaquetas y se considera la desmopresina.${pt ? ' La prolongación de TP y TTPa se valora aparte.' : ''}${q.fb === 'd' ? ' El fibrinógeno bajo no figura en esta rama; valórelo aparte junto con la clínica.' : ''} ${K(1613)}`;
      return anormal ? `<b>No es uno de los tres patrones del libro.</b> Valore los resultados junto con la lesión, el líquido administrado, la edad y la temperatura corporal. ${K(1613)}` : `<b>TP, TTPa y plaquetas normales, fibrinógeno no bajo. Sin sospecha de disfunción.</b> Reconsidere la falta de hemostasia quirúrgica y la hipotermia. ${K(1613)}`;
    }
  });

  /* ---------- 8. Potasyum ---------- */
  VIZ.kl34b_potasyum = (el) => SEKIL.sahne(el, {
    baslik: 'El recorrido del potasio de la sangre almacenada', vb: [640, 380], vbDar: [360, 500], hareket: true,
    secenek: { id: 'b', ad: 'Riñón', liste: [{ d: 'n', ad: 'Riñón normal' }, { d: 'k', ad: 'Función renal alterada' }] },
    param: [{ id: 'h', ad: 'Ritmo transfusional', min: 20, max: 200, adim: 10, deger: 60, birim: 'mL/min' }],
    ciz: (S, t, p) => {
      const d = S.dar, W = S.w, vy = d ? 238 : 190, vh = 62, yo = p.h >= 120, bk = p.b === 'k', hz = 0.05 + p.h / 900; let s = '';
      s += lumen(0, vy - vh / 2, W, vh) + duvar(0, W, vy - vh / 2, -1) + duvar(0, W, vy + vh / 2, 1);
      /* torba ve set */
      const tx = d ? 70 : 92; s += P(`M${tx} 4v10`, 'none', 'muted', 3) + torba(tx, 18, 62, 88, 'crit', 0.9) + Y(S, tx, 70, d ? '21 días' : '21 días', { a: 'middle' });
      for (let i = 0; i < 9; i++) s += D(tx - 24 + R(i) * 48, 84 + R(i + 30) * 16, 3, 'clin', 'paper', 0.8);
      const set = [[tx, 114], [tx, 132], [tx + 18, vy - vh / 2 - 12], [tx + 34, vy - 8]];
      s += S.cizgi(set, { renk: 'muted', w: 9 }) + S.cizgi(set, { renk: 'crit', w: 5 }) + DK(tx - 7, 122, 14, 20, 4, 'paper', 'muted', 1.4) + damla(tx, 134, 3, 'crit');
      s += S.akis(set, t, { renk: 'clin', n: Math.round(2 + p.h / 40), hiz: hz * 3, r: 3.2 });
      s += Y(S, tx + 42, 46, ['K⁺ 19–50', 'mEq/L'], { c: 'b', renk: 'clin' });
      /* damardaki hücreler ve K */
      const yx = d ? 262 : 468;
      for (let i = 0; i < (d ? 9 : 14); i++) { const u = mod(R(i + 3) + t * 0.09, 1); s += eri(u * (W + 30) - 15, vy + (R(i + 50) - 0.5) * 40, 9, i * 40 + t * 10); }
      const kal = Math.round((p.h < 120 ? 3 + p.h / 40 : 14 + (p.h - 120) / 10) + (bk ? 5 : 0));
      for (let i = 0; i < kal; i++) { const u = mod(R(i + 100) + t * 0.07, 1); s += D(tx + 40 + u * (W - tx - 50), vy + (R(i + 140) - 0.5) * 48, 3.6, 'clin', 'paper', 1); }
      /* yara ve aspiratör */
      const ky = vy - vh / 2;
      s += P(`M${yx - 17} ${ky + 4}L${yx - 11} ${ky - 30}H${yx + 11}L${yx + 17} ${ky + 4}Z`, mix('crit', 40), mix('crit', 70, 'ink'), 1.2);
      const kx = d ? 310 : 586, kyy = d ? 24 : 22, hort = [[yx, ky - 4], [yx, ky - 54], [yx, kyy + 2 - 10], [kx - 8, kyy + 2 - 10], [kx - 8, kyy + 14]];
      s += S.cizgi(hort, { renk: 'muted', w: 11 }) + S.cizgi(hort, { renk: 'crit', w: 6 }) + S.akis(hort, t, { renk: 'clin', n: Math.round(2 + p.h / 30), hiz: hz * 2, r: 3.4 });
      s += DK(kx - 30, kyy + 8, 60, 88, 8, 'paper', 'muted', 1.8) + DK(kx - 28, kyy + 48, 56, 46, 6, mix('crit', 68)) + EL(kx, kyy + 48, 28, 4, mix('crit', 45)) + DK(kx - 33, kyy + 4, 66, 8, 3, 'chip', 'muted', 1.4) + [0, 1, 2, 3].map((i) => P(`M${kx + 20} ${kyy + 24 + i * 16}h9`, 'none', 'muted', 1.2)).join('');
      for (let i = 0; i < 8; i++) s += D(kx - 22 + R(i + 60) * 44, kyy + 56 + R(i + 80) * 32, 3, 'clin', 'paper', 0.8);
      s += Y(S, d ? yx - 12 : yx - 16, d ? 130 : 100, d ? ['K⁺ perdido', 'al sangrar'] : 'K⁺ perdido con la hemorragia', { a: 'end', renk: 'clin' });
      s += Y(S, d ? 112 : 296, vy + vh / 2 + 46, yo ? ['riesgo de hiperpotasemia'] : ['ganancia neta ≈10 mEq/L'], { a: d ? null : 'middle', c: 'b', renk: yo ? 'crit' : 'clin' });
      /* böbrek */
      const bx = d ? 14 : 34, by = vy + vh / 2 + 36; s += bobrek(bx, by, d ? 0.8 : 0.72, 0, bk);
      if (!bk) s += S.akis([[bx + 12, by + 70], [bx + 8, by + 96], [bx + 8, by + 122]], t, { renk: 'clin', n: 3, hiz: 0.4, r: 2.8 });
      s += Y(S, bx + (d ? 90 : 84), by + (d ? 76 : 88), bk ? ['función renal alterada'] : ['eliminación urinaria'], {});
      /* hız göstergesi */
      const gx = d ? 24 : 250, gw = d ? 312 : 360, gy = d ? 448 : 330, GX = (v) => gx + ((v - 20) / 180) * gw;
      s += DK(gx, gy, gw, 12, 6, 'paper', 'muted', 1.4) + DK(GX(120), gy, GX(200) - GX(120), 12, 6, mix('crit', 30)) + DK(gx, gy, GX(p.h) - gx, 12, 6, yo ? 'crit' : 'clin') + P(`M${f(GX(120))} ${gy - 9}V${gy + 21}`, 'none', yo ? 'crit' : 'ink', yo ? 4 : 2) + Y(S, GX(120), gy - 14, '120 mL/min', { a: 'middle', c: yo ? 'b' : '', renk: yo ? 'crit' : 'ink' }) + Y(S, gx, gy + 30, '20') + Y(S, gx + gw, gy + 30, '200', { a: 'end' });
      return s;
    },
    metin: (p) => `<b>${p.h} mL/min: ${p.h >= 120 ? 'se alcanzó la velocidad indicada por el libro' : 'por debajo de la velocidad indicada por el libro'}.</b> La sangre de veintiún días puede tener 19–50 mEq/L de potasio; descontando lo perdido, la ganancia neta es de unos 10 mEq/L. Para una hiperpotasemia relevante, el libro indica ≥120 mL/min.${p.b === 'k' ? ' En la disfunción renal la hiperpotasemia es más frecuente.' : ''} ${K(1613)}`
  });

  /* ---------- 9. Tarama ---------- */
  const gau = (x, m, s) => Math.exp(-((x - m) ** 2) / (2 * s * s)), SIN = 4.2 + 1.96 * 1.1;
  VIZ.kl34b_tarama = (el) => SEKIL.grafik(el, {
    baslik: 'Distribución del TTPa y cribado', vb: [640, 380], vbDar: [380, 440],
    x: { min: 0, max: 10, ad: 'TTPa (de corto a largo)', adimlar: [] }, y: { min: 0, max: 1.75, ad: 'N.º de personas', adimlar: [] },
    secenek: { id: 's', ad: 'Estrategia', liste: [{ d: 'h', ad: 'Cribar a todos' }, { d: 'o', ad: 'Anamnesis previa' }] },
    ek: (S, p, X, YY) => {
      const alan = (m, sd, k, a, b) => { let d = `M${f(X(a))} ${f(YY(0))}`; for (let i = 0; i <= 50; i++) { const x = a + ((b - a) * i) / 50; d += `L${f(X(x))} ${f(YY(k * gau(x, m, sd)))}`; } return d + `L${f(X(b))} ${f(YY(0))}Z`; };
      const H = [5.3, 0.95, 0.5]; let s = '';
      s += P(alan(4.2, 1.1, 1, 0, SIN), mix('basic', 26), null) + P(alan(H[0], H[1], H[2], 1.5, SIN), mix('crit', 48), null, 0, 0.75) + P(alan(H[0], H[1], H[2], SIN, 9.5), mix('crit', 22), null, 0, 0.8) + P(alan(4.2, 1.1, 1, SIN, 8.6), 'warn', null);
      const eg = (m, sd, k, r) => { const q = []; for (let i = 0; i <= 120; i++) { const x = i / 12; q.push([X(x), YY(k * gau(x, m, sd))]); } return S.cizgi(q, { renk: r, w: 2.8 }); };
      s += eg(4.2, 1.1, 1, 'basic') + eg(H[0], H[1], H[2], 'crit') + S.cizgi([[X(SIN), YY(0)], [X(SIN), YY(1.12)]], { renk: 'ink', w: 2, kesik: true }) + Y(S, X(SIN) + 6, YY(1.05), 'límite superior');
      s += Y(S, X(S.dar ? 0.2 : 1.1), YY(S.dar ? 1.02 : 0.78), 'sanos', { c: 'b', renk: 'basic' });
      s += Y(S, X(SIN) + (S.dar ? 8 : 26), YY(0.62), S.dar ? ['2,5% de sanos,', 'prueba anormal'] : ['2,5% de los sanos:', 'la prueba puede ser anormal'], { renk: 'warn', c: 'b' }) + S.ok([[X(SIN) + 40, YY(0.36)], [X(SIN) + 11, YY(0.05)]], { renk: 'warn', w: 1.8 });
      s += Y(S, X(5.0), YY(0.2), S.dar ? ['normal', 'puede sangrar'] : ['test normal,', 'puede haber hemorragia'], { a: 'middle', renk: 'crit', c: 'b' });
      /* 40 kişinin örnek tüpleri */
      const n = S.dar ? 20 : 20, pw = S.dar ? 14.6 : 25, x0 = X(0) + 10, y0 = YY(1.75) + 24, sec = [3, 9, 17, 24, 30, 38];
      s += Y(S, x0, y0 - 9, p.s === 'h' ? 'prueba a las 40 personas' : S.dar ? 'prueba selectiva según el riesgo' : 'prueba selectiva según el riesgo (simbólica)', { c: 'b' });
      for (let i = 0; i < 40; i++) { const on = p.s === 'h' || sec.includes(i), x = x0 + (i % n) * pw, y = y0 + Math.floor(i / n) * 36; s += G(x, y, tup(0, 0, S.dar ? 8 : 10, 28, mix('crit', 68), on ? 0.62 : 0), 0, 1, on ? 1 : 0.4) + (on ? DK(x - 1.5, y - 4, S.dar ? 11 : 13, 5, 2, 'basic') : ''); }
      return s;
    },
    okuma: (p) => p.s === 'h' ? `<b>Cribar a todos.</b> El 2,5% de los sanos puede quedar fuera del intervalo normal. En cambio, en la hemofilia A leve y en la enfermedad de von Willebrand el TTPa puede ser normal; el diagnóstico puede pasar inadvertido. ${K('1625–1626')}` : `<b>Primero, la anamnesis.</b> La prueba se pide solo si la anamnesis o la exploración suscitan sospechas, si el riesgo hemorrágico de la cirugía es alto o si no se puede recoger los antecedentes. Una anamnesis detallada es el mejor indicador de hemorragia perioperatoria. ${K(1625)}`
  });

  /* ---------- 10. Üremi ---------- */
  VIZ.kl34b_uremi = (el) => {
    const q = { h: '0' };
    const dur = SEKIL.sahne(el, {
      baslik: 'Adhesión de la plaqueta a la pared vascular en la uremia', vb: [640, 360], vbDar: [360, 400], hareket: true,
      secenek: { id: 's', ad: 'Tratamiento', liste: [{ d: 'u', ad: 'Uremia' }, { d: 'd', ad: '+ Desmopresina' }, { d: 'k', ad: '+ Crioprecipitado' }] },
      ciz: (S, t, p) => {
        const W = S.w, d = S.dar, h = +q.h, y0 = 62, y1 = d ? 262 : 252, M = (y0 + y1) / 2, yr = (y1 - y0) / 2, k = W / 640, a0 = d ? 120 : 250, a1 = d ? 262 : 430; let s = '';
        s += lumen(0, y0, W, y1 - y0) + duvar(0, W, y0, -1) + duvar(0, W, y1, 1, { atla: (x) => x > a0 && x < a1 });
        /* akım profili */
        for (let i = -3; i <= 3; i++) { const v = 1 - (i / 3.6) ** 2, y = M + (i / 3.6) * yr; s += P(`M8 ${f(y)}h${f(v * 46 * Math.max(k, 0.7))}`, 'none', mix('muted', 55), 1.6) + P(`M${f(8 + v * 46 * Math.max(k, 0.7))} ${f(y - 4)}l6 4l-6 4`, 'none', mix('muted', 55), 1.6); }
        /* açıkta kalan kolajen */
        for (let i = 0; i < 9; i++) s += P(`M${a0 - 2} ${y1 + 5 + i * 2.4}Q${f(a0 + (a1 - a0) * 0.3)} ${f(y1 + 1 + i * 2.6 + (i % 2) * 6)} ${f((a0 + a1) / 2)} ${f(y1 + 6 + i * 2.2)}T${a1 + 2} ${f(y1 + 5 + i * 2.4)}`, 'none', mix('warn', 45, i % 2 ? 'ink' : 'paper'), 2);
        const ila = p.s !== 'u', nv = ila ? 11 : 4, tut = [1, 2, 3][h] + (ila ? [3, 4, 4][h] : 0), aR = d ? 9 : 11;
        for (let i = 0; i < nv; i++) { const x = a0 + 8 + ((a1 - a0 - 16) * (i + 0.5)) / nv; s += P(`M${f(x)} ${y1 + 8}q${f(6 * Math.sin(t * 2 + i))} -10 ${f(5 * Math.sin(t * 1.5 + i))} -22`, 'none', 'clin', 2) + [0, 1, 2].map((j) => D(x + 3 * Math.sin(t * 2 + i + j), y1 + 2 - j * 7, 1.9, 'clin')).join(''); }
        /* eritrositler: hematokrit arttıkça merkez dolar */
        const ne = Math.round([7, 16, 28][h] * (d ? 0.7 : 1)), L = W + 40;
        for (let i = 0; i < ne; i++) { const r = ((i + 0.5) / ne - 0.5) * 2 * [0.45, 0.6, 0.74][h], v = 1 - r * r * 0.8; s += eri(mod(R(i + 5) * L + t * 62 * v, L) - 20, M + r * yr * 0.9, d ? 10 : 12.5, i * 53 + t * 14 * v); }
        /* serbest trombositler: anemide ortada, düzelince duvar boyunda */
        for (let i = 0; i < 10; i++) { const y = i % 2 ? 1 : -1, r = h === 0 ? (R(i + 60) - 0.5) * 1.1 : y * (h === 1 ? 0.62 + R(i) * 0.2 : 0.8 + R(i) * 0.08), v = 1 - r * r * 0.8; s += plt(mod(R(i + 30) * L + t * 62 * v, L) - 20, M + r * yr, d ? 6.5 : 8, { rot: i * 40 + t * 20 }); }
        /* tutunanlar: GpIIb/IIIa çıkıntıları az */
        for (let i = 0; i < tut; i++) { const x = a0 + 14 + (a1 - a0 - 28) * ((i * 0.618 + 0.18) % 1), ust = i > 4, y = y1 - aR - (ust ? aR * 1.8 : 2); s += plt(x, y, aR, { ak: 1, sd: i * 3 + 1 }); for (let j = 0; j < 3; j++) { const b = 0.9 + j * 0.7 + i; s += P(`M${f(x + Math.cos(b) * aR)} ${f(y + Math.sin(b) * aR)}l${f(Math.cos(b) * 6)} ${f(Math.sin(b) * 6)}`, 'none', 'accent', 2.6); } }
        if (tut > 4) s += ag((a0 + a1) / 2, y1 - aR * 1.6, (a1 - a0) * 0.9, aR * 4, 10, 6, { w: 1.4 });
        /* sızan kan */
        const siz = Math.max(0, 5 - tut);
        for (let i = 0; i < siz; i++) { const u = mod(R(i + 88) + t * 0.22, 1); s += eri(a0 + 24 + i * ((a1 - a0 - 40) / 4), y1 + 10 + u * 52, d ? 7 : 9, i * 70 + t * 20, 1 - u * 0.8); }
        /* NO */
        for (let i = 0; i < 9; i++) { const u = mod(R(i + 44) + t * 0.14, 1), x = i % 2 ? a0 - 16 - R(i) * (a0 - 30) : a1 + 14 + R(i) * (W - a1 - 30); s += D(x, y1 - 4 - u * 44, 3.2, 'ok', 'paper', 0.8, f(1 - u * 0.8)); }
        s += Y(S, d ? 10 : 60, y1 + 48, 'NO (aumentado)', { renk: 'ok', c: 'b' }) + Y(S, a1 + (d ? 6 : 12), y1 + 48, ['FvW', ila ? (p.s === 'd' ? (d ? 'del endotelio' : 'se libera del endotelio') : (d ? 'con el crio' : 'llega con el crioprecipitado')) : 'se une poco'], { renk: 'clin', c: 'b' });
        s += Y(S, (a0 + a1) / 2, y1 + (siz ? 82 : 48), siz ? 'sangre que rezuma' : 'tapón', { a: 'middle', renk: siz ? 'crit' : 'ok', c: 'b' });
        if (ila) { s += p.s === 'd' ? [0, 1, 2, 3, 4].map((i) => { const u = mod(i / 5 + t * 0.25, 1), x = a1 + 10 + i * 13; return P(`M${f(x - u * 40)} ${f(y1 - 6 - Math.sin(u * 3.1) * 26)}q5 -6 10 0t10 0`, 'none', 'clin', 2.2); }).join('') : [0, 1, 2, 3, 4, 5].map((i) => { const u = mod(i / 6 + t * 0.12, 1); return P(`M${f(u * a0)} ${f(M + 30 + u * 50 + (i % 2) * 10)}q5 -6 10 0t10 0`, 'none', 'clin', 2.2); }).join(''); }
        s += Y(S, W / 2, 22, h === 0 ? 'anemia: la plaqueta queda en el centro del flujo' : h === 1 ? 'situación intermedia' : 'los hematíes empujan la plaqueta hacia la pared', { a: 'middle', c: 'b' });
        const lx = d ? 246 : 474; if (p.s === 'd') s += Y(S, d ? W - 6 : W - 10, d ? y1 + 88 : y1 + 88, '0,3 µg/kg', { a: 'end', renk: 'clin' });
        s += D(d ? 14 : 66, y1 + 86, 0, 'accent') + P(`M${d ? 12 : 62} ${y1 + 80}h12`, 'none', 'accent', 3.4) + Y(S, d ? 30 : 80, y1 + 85, 'GpIIb/IIIa', { renk: 'accent' });
        return s;
      },
      metin: (p) => {
        const h = +q.h, a = ['En la anemia hay pocos hematíes; las plaquetas quedan en el centro del flujo y apenas entran en contacto con la pared.', 'A medida que sube el hematocrito, las plaquetas se acercan a la pared.', 'En el flujo laminar, los hematíes empujan las plaquetas hacia la pared; corregir la anemia acorta el tiempo de hemorragia.'][h];
        const b = { u: 'En la uremia, el déficit de GpIIb/IIIa puede alterar la adhesión. La acumulación de ácido guanidinosuccínico aumenta la producción de NO y disminuye la respuesta plaquetaria.', d: 'La desmopresina a dosis de 0,3 µg/kg induce la liberación endotelial de FvW; aumenta la adhesión.', k: 'El crioprecipitado es rico en FvW; aumenta la adhesión.' }[p.s];
        return `<b>${{ u: 'Uremia', d: 'Desmopresina', k: 'Crioprecipitado' }[p.s]}.</b> ${b} ${a} ${K(1627)}`;
      }
    });
    ekSecenek(el, q, [{ id: 'h', ad: 'Hematocrito', liste: [['0', 'Anemia'], ['1', 'Intermedio'], ['2', 'Anemia corregida']] }]);
    return dur;
  };

  /* ---------- 11. KPB ---------- */
  VIZ.kl34b_kpb = (el) => {
    const q = { f: 'y' };
    const buyuk = (S, x, y, r, bk) => {
      /* bk: kalan reseptör / granül payı */
      let g = '';
      for (let i = 0; i < 12; i++) { const a = i * 0.5236, on = i / 12 < bk + 0.01 || (i * 5) % 12 < 12 * bk, cs = Math.cos(a), sn = Math.sin(a), p = (u, v) => `${f(x + cs * u - sn * v)} ${f(y + sn * u + cs * v)}`; if (!on) continue; g += i % 2 ? P(`M${p(r, 0)}L${p(r + 8, 0)}`, 'none', 'accent', 2.6) + D(x + cs * (r + 10), y + sn * (r + 10), 3.4, 'accent') : P(`M${p(r, -2.5)}L${p(r + 10, -5)}M${p(r, 2.5)}L${p(r + 10, 5)}`, 'none', 'clin', 2.8); }
      g += D(x, y, r, mix('warn', bk < 0.8 ? 34 : 55), mix('warn', 80, 'ink'), 1.8);
      for (let i = 0; i < Math.round(9 * bk); i++) { const a = i * 2.4, rr = r * 0.72 * Math.sqrt((i + 0.5) / 9); g += D(x + Math.cos(a) * rr, y + Math.sin(a) * rr, r * 0.13, mix('crit', 55, 'ink'), 'paper', 0.8); }
      return g;
    };
    const dur = SEKIL.sahne(el, {
      baslik: 'La plaqueta en el circuito de CEC', vb: [640, 430], vbDar: [360, 460], hareket: true,
      secenek: { id: 's', ad: 'Factor', liste: [{ d: '0', ad: 'Líquido de cebado' }, { d: '1', ad: '+ Superf. artificial' }, { d: '2', ad: '+ Hipotermia' }, { d: '3', ad: '+ Hiperfibrinólisis' }] },
      ciz: (S, t, p) => {
        const n = +p.s, d = S.dar, W = S.w, k = W / 640, M = 160, x0 = d ? 92 : 196, x1 = d ? 296 : 466, cols = d ? 4 : 6, rows = 4, hz = 1, B = n >= 2 ? 'basic' : 'crit'; let s = '';
        const kan = mix('crit', 30), kan2 = n >= 2 ? `color-mix(in srgb, ${c('basic')} 22%, ${mix('crit', 24)})` : mix('crit', 24);
        /* hatlar */
        s += P(`M-10 ${M}H${x0 + 12}`, 'none', 'muted', 46, 1, 'stroke-linecap:butt') + P(`M-10 ${M}H${x0 + 12}`, 'none', kan, 38, 1, 'stroke-linecap:butt') + P(`M${x1 - 12} ${M}H${W + 10}`, 'none', 'muted', 46, 1, 'stroke-linecap:butt') + P(`M${x1 - 12} ${M}H${W + 10}`, 'none', kan2, 38, 1, 'stroke-linecap:butt');
        /* oksijenatör gövdesi */
        s += DK(x0 - 8, 42, x1 - x0 + 16, 236, 22, mix('muted', 22), 'muted', 2.4) + DK(x0 + 2, 52, x1 - x0 - 4, 216, 14, kan2, mix('muted', 70), 1.4) + DK(x0 + 26, 32, 24, 12, 3, 'chip', 'muted', 1.6) + DK(x1 - 50, 276, 24, 12, 3, 'chip', 'muted', 1.6);
        const fx = (i) => x0 + (x1 - x0) * ((i + 0.5) / cols), fy = (j) => 52 + 216 * ((j + 0.5) / rows), fr = d ? 15 : 16;
        const yap = n >= 1;
        for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { s += D(fx(i), fy(j), fr, mix('muted', 40), mix('ink', 55), 1.4) + D(fx(i), fy(j), fr * 0.64, mix('basic', 14), mix('basic', 60), 1.2); if (yap) for (let z = 0; z < 2; z++) if (R(i * 7 + j * 3 + z) < 0.62) { const a = R(i + j * 5 + z * 9) * 6.28; s += plt(fx(i) + Math.cos(a) * (fr + 3.5), fy(j) + Math.sin(a) * (fr + 3.5), d ? 5.4 : 6, { ak: 1, sd: i + j + z }); } }
        /* dolum sıvısı torbası */
        const tx = d ? 44 : 104; s += torba(tx, 14, d ? 34 : 40, d ? 54 : 58, 'basic') + S.cizgi([[tx, d ? 74 : 78], [tx, M - 18]], { renk: 'basic', w: 4 }) + S.akis([[tx, d ? 74 : 78], [tx, M - 8]], t, { renk: 'basic', n: 3, hiz: 0.5, r: 3 });
        /* giriş: sık; sonrası: seyrek */
        for (let i = 0; i < 7; i++) { const u = mod(i / 7 + t * 0.1, 1); s += plt(u * (tx + 6) - 6, M + (R(i + 2) - 0.5) * 26, d ? 5 : 6, { rot: i * 45 }); }
        const ns = (yap ? 5 : 8), L = W - tx + 10;
        for (let i = 0; i < ns; i++) { const u = mod(R(i + 12) + i / ns + t * 0.07 * hz, 1), x = tx + 8 + u * L, g = (i % 3) - 1, yy = M + g * 54, e = S.clamp(Math.min((x - x0 + 14) / 26, (x1 + 14 - x) / 26), 0, 1), dy = (R(i + 31) - 0.5) * 22; s += plt(x, M + dy * (1 - e) + (yy - M) * e, d ? 5.5 : 6.6, { sol: yap && x > (x0 + x1) / 2, rot: i * 60 + t * 25 * hz }); }
        for (let i = 0; i < (d ? 9 : 14); i++) { const u = mod(R(i + 60) + t * 0.07 * hz, 1), x = u * (W + 20) - 10, g = (i % 3) - 1, e = S.clamp(Math.min((x - x0 + 14) / 26, (x1 + 14 - x) / 26), 0, 1); s += eri(x, M + (R(i + 80) - 0.5) * 24 * (1 - e) + g * 54 * e, d ? 6.5 : 8, i * 40 + t * 12, 0.85); }
        s += Y(S, 4, M + 42, d ? ['línea', 'venosa'] : 'línea venosa') + Y(S, W - 4, M + 42, d ? ['línea', 'arterial'] : 'línea arterial', { a: 'end' }) + Y(S, tx + (d ? 22 : 26), d ? 26 : 44, d ? 'líquido de cebado' : 'líquido de cebado', { renk: 'basic', c: 'b' });
        s += Y(S, d ? x1 - 4 : (x0 + x1) / 2 + 24, d ? 26 : 28, d ? 'cortes de fibras' : 'oxigenador: cortes de fibras', { a: d ? 'start' : 'middle' }).replace(d ? `x="${f(x1 - 4)}"` : ' ', d ? `x="${f(x1 - 60)}"` : ' ');
        if (n >= 2) s += termo(d ? 334 : 548, 60, 48, 0.28, 'basic') + Y(S, d ? 352 : 572, d ? 50 : 90, d ? 'frío' : ['frío:', 'enzima lenta'], { renk: 'basic', c: 'b', a: d ? 'end' : null });
        /* büyüteçler */
        const by = d ? 362 : 352, r = d ? 46 : 54, bx = d ? [58, 180, 302] : [130, 320, 510], pay = yap ? 0.5 : 1;
        s += halka(bx[0], by, r, buyuk(S, bx[0], by, r * 0.5, 1)) + halka(bx[1], by, r, buyuk(S, bx[1], by, r * 0.5, pay));
        s += S.ok([[bx[0] + r + 5, by], [bx[1] - r - 6, by]], { renk: 'muted', w: 2.4 });
        const fl = n >= 3, kor = q.f === 'v', kes = fl && !kor ? 0.8 : 0;
        s += halka(bx[2], by, r, ag(bx[2], by, r * 1.7, r * 1.7, fl && !kor ? 12 : n >= 2 ? 16 : 24, 5, { kes, w: 2 }) + eri(bx[2] - 14, by + 8, 8, 20) + eri(bx[2] + 14, by - 12, 8, 70) + plt(bx[2] + 6, by + 18, 7, { ak: 1 }) + (fl ? [0, 1, 2].map((i) => enzim(bx[2] + (i - 1) * r * 0.62, by + (i % 2 ? -r * 0.42 : r * 0.42) + Math.sin(t * 2 + i) * 2, 8, i * 110, 'basic', kor ? 0.12 : 0.35 + 0.3 * Math.abs(Math.sin(t * 3 + i))) + (kor ? D(bx[2] + (i - 1) * r * 0.62 + 7, by + (i % 2 ? -r * 0.42 : r * 0.42), 3.6, 'ok', 'paper', 1) : '')).join('') : ''));
        [['a la entrada', 'ink'], [yap ? 'tras el contacto' : 'en el circuito', 'ink'], [fl ? (kor ? 'fibrina conservada' : 'la plasmina corta') : 'coágulo', fl ? (kor ? 'ok' : 'crit') : 'ink']].forEach((z, i) => { s += Y(S, bx[i], by + r + 19, z[0], { a: 'middle', c: 'b', renk: z[1] }); });
        if (!d) s += P(`M14 322l10 -3M14 328l10 3`, 'none', 'clin', 2.8) + Y(S, 10, 346, ['GpIIb/', 'IIIa'], { renk: 'clin' }) + P('M14 384h8', 'none', 'accent', 2.6) + D(25, 384, 3.4, 'accent') + Y(S, 10, 402, 'GpIb', { renk: 'accent' });
        else s += P('M14 446l8 -2M14 450l8 2', 'none', 'clin', 2.4) + Y(S, 28, 453, 'GpIIb/IIIa', { renk: 'clin' }) + P('M122 448h7', 'none', 'accent', 2.4) + D(132, 448, 3, 'accent') + Y(S, 140, 453, 'GpIb', { renk: 'accent' }) + D(200, 448, 4, mix('crit', 55, 'ink')) + Y(S, 210, 453, 'gránulo α (FvW)');
        if (!d) s += D(206, 396, 4, mix('crit', 55, 'ink')) + Y(S, 196, 416, 'gránulo α', {});
        return s;
      },
      metin: (p) => `<b>${['Dilución', 'Contacto con la superficie', 'Hipotermia', 'Hiperfibrinólisis'][+p.s]}.</b> ${[
        'El líquido de cebado del circuito diluye la sangre; se separan las células y baja el recuento de plaquetas.',
        'Las plaquetas se adhieren a las fibras sintéticas. En las restantes disminuyen los receptores GpIb y GpIIb/IIIa y los gránulos α con FvW.',
        'El frío suprime la producción de factores y la actividad enzimática; se enlentecen la agregación y la coagulación plasmática.',
        q.f === 'v' ? 'Al añadir el antifibrinolítico se conserva la red de fibrina; esa es la razón para usarlo y reducir la pérdida intraoperatoria.' : 'La plasmina degrada la red de fibrina de la herida. Active la opción del antifibrinolítico y observe la diferencia.'][+p.s]} ${K(1627)}`
    });
    ekSecenek(el, q, [{ id: 'f', ad: 'Antifibrinolítico (actúa en el último paso)', liste: [['y', 'Sin antifibrinolítico'], ['v', 'Con antifibrinolítico']] }]);
    return dur;
  };

  /* ---------- 12. Travmaya bağlı koagülopati ---------- */
  const tikSahne = (el) => {
    const q = { ag: 'y' };
    const dur = SEKIL.sahne(el, {
      baslik: 'Endotelio, proteína C y fibrinólisis en la coagulopatía inducida por trauma', vb: [640, 470], vbDar: [360, 640], hareket: true,
      secenek: { id: 's', ad: 'Ácido tranexámico', liste: [{ d: 'y', ad: 'Sin ATX' }, { d: 'e', ad: 'ATX precoz' }] },
      param: [{ id: 'a', ad: 'Hipoperfusión y gravedad de la lesión (esquemático)', min: 0, max: 100, adim: 5, deger: 65 }],
      ciz: (S, t, p) => {
        const d = S.dar, W = S.w, a = p.a / 100, txa = p.s === 'e', agr = q.ag === 'v', y0 = 40, y1 = d ? 440 : 292, hz = 1 - 0.75 * a; let s = '';
        s += lumen(0, y0, W, y1 - y0) + DK(0, y1 + 20, W, 26, 0, mix('warn', 18 + 10 * a)) + duvar(0, W, y0, -1, { h: 13 }) + duvar(0, W, y1, 1, { renk: a > 0.6 ? 'crit' : 'basic' });
        /* akım: eritrositler */
        for (let i = 0; i < (d ? 12 : 17); i++) { const x = mod(R(i + 4) * (W + 40) + t * 46 * hz, W + 40) - 20; s += eri(x, y0 + 16 + R(i + 50) * (y1 - y0 - 80), d ? 8 : 9.5, i * 44 + t * 12 * hz, 0.4); }
        /* glikokaliks fırçası */
        const nb = Math.round(W / 11);
        for (let i = 0; i < nb; i++) {
          const x = 6 + i * 11, kop = R(i + 300) < a * 0.93, h = kop ? 6 : 34 + R(i + 8) * 8, e = kop ? 0 : Math.sin(t * 1.6 * hz + i * 0.5) * 3;
          s += P(`M${f(x)} ${y1 - 2}Q${f(x)} ${f(y1 - h * 0.6)} ${f(x + e)} ${f(y1 - h)}`, 'none', mix('ok', 78), 2);
          if (!kop) s += [0.35, 0.55, 0.75, 0.95].map((z, j) => P(`M${f(x + e * z)} ${f(y1 - h * z)}l${j % 2 ? -5.5 : 5.5} -5`, 'none', mix('ok', 52), 1.6)).join('');
        }
        /* kopan parçalar */
        const pr = Math.round(a * (d ? 12 : 18));
        for (let i = 0; i < pr; i++) { const x = mod(R(i + 400) * W + t * 20 * hz, W), y = y1 - 50 - R(i + 430) * (d ? 110 : 90); s += G(x, y, P('M-9 0H9M-5 0l-3 -5M-1 0l3 5M4 0l3 -5', 'none', mix('ok', 80), 2), R(i) * 360 + t * 15); }
        /* 1: protein C → APC */
        const pc = d ? [48, 110] : [66, 120];
        for (let i = 0; i < 7; i++) { const b = i * 2.4, x = pc[0] + Math.cos(b) * (8 + i * 4.2) + Math.sin(t + i) * 2, y = pc[1] + Math.sin(b) * (8 + i * 4) * 0.9; s += i / 7 < a ? enzim(x, y, 7.5, i * 50, 'accent', 0.45) : D(x, y, 6, mix('basic', 45), 'basic', 1.2); }
        s += Y(S, pc[0], pc[1] - 46, a > 0.1 ? 'proteína C → PCa' : 'proteína C', { a: d ? 'start' : 'middle', c: 'b', renk: a > 0.1 ? 'accent' : 'basic' }).replace(d ? `x="${pc[0]}"` : '§', d ? 'x="6"' : '§').replace(d ? `x="${pc[0]}"` : '§', d ? 'x="6"' : '§');
        /* 2: Va, VIIIa */
        const va = d ? [196, 118] : [246, 104], kol = (x, y, ad, kap) => { const g = EL(x, y, 20, 14, mix('clin', kap ? 22 : 58), 'clin', 1.6) + EL(x - 7, y - 5, 6, 3.4, mix('clin', 25)); return g + (kap ? enzim(x + 15, y - 11, 9.5, 150, 'accent', 0.4) : '') + Y(S, x, y + 30, ad, { a: 'middle' }); };
        s += kol(va[0], va[1], 'Va', a >= 0.35) + kol(va[0] + 54, va[1], 'VIIIa', a >= 0.35);
        const ntr = Math.round(9 * (1 - 0.78 * a) * (agr ? 0.7 : 1)), pi = d ? [250, 296] : [452, 178];
        for (let i = 0; i < ntr; i++) { const u = mod(i / Math.max(1, ntr) + t * 0.12, 1); s += D(S.lerp(va[0] + 30, pi[0] - 30, u) + Math.sin(i * 2) * 8, S.lerp(va[1] + (d ? 40 : 8), pi[1] - 10, u) + Math.cos(i * 3) * 8, 4, 'clin', 'paper', 1); }
        s += Y(S, d ? 178 : 338, d ? 208 : 178, a >= 0.35 ? 'trombina ↓' : 'trombina', { c: 'b', renk: 'clin', a: 'middle' });
        const yol1 = [[pc[0] + 36, pc[1] - 8], [va[0] - 24, va[1] - 4]], yol2 = d ? [[pc[0] + 10, pc[1] + 44], [70, 232], [92, 240]] : [[pc[0] + 30, pc[1] - 24], [190, 66], [390, 66]];
        if (a > 0.1) s += S.cizgi(yol1, { renk: 'accent', w: 1.4, kesik: true }) + S.cizgi(yol2, { renk: 'accent', w: 1.4, kesik: true }) + S.akis(yol1, t, { renk: 'accent', n: Math.round(1 + a * 2), hiz: 0.3 }) + S.akis(yol2, t, { renk: 'accent', n: Math.round(1 + a * 4), hiz: 0.2 });
        /* 3: PAI-1 ve t-PA */
        const pa = d ? [118, 250] : [414, 74], ser = a >= 0.35, tp = ser ? (d ? [162, 230] : [486, 92]) : [pa[0] + 20, pa[1] + 4];
        s += enzim(tp[0], tp[1], 12, ser ? (d ? 20 : 100) : 180, 'crit', 0.4) + D(pa[0], pa[1], 13, mix('basic', ser ? 25 : 62), 'basic', 1.6) + (ser ? enzim(pa[0] - 13, pa[1] - 9, 9.5, 35, 'accent', 0.4) : '');
        s += Y(S, pa[0], pa[1] + 30, 'PAI-1', { a: 'middle' }) + Y(S, tp[0] + (ser ? 17 : 16), tp[1] + (ser ? 2 : -10), ser ? (d ? 't-PA' : 't-PA libre') : 't-PA', { renk: 'crit', c: ser ? 'b' : '' });
        /* 4: pıhtı */
        const guc = (1 - 0.6 * a) * (agr ? 0.62 : 1), kes = S.clamp(a * 1.05 * (txa ? 0.2 : 1) * (agr ? 1.15 : 1), 0, 0.95), cw = d ? 130 : 150, ch = d ? 90 : 92;
        s += ag(pi[0], pi[1], cw, ch, Math.round(10 + 22 * guc), 14, { kes, w: 2.2 });
        for (let i = 0; i < 4; i++) s += eri(pi[0] + (R(i + 7) - 0.5) * cw * 0.6, pi[1] + (R(i + 17) - 0.5) * ch * 0.6, 9, i * 50);
        for (let i = 0; i < 5; i++) s += plt(pi[0] + (R(i + 27) - 0.5) * cw * 0.7, pi[1] + (R(i + 37) - 0.5) * ch * 0.65, 8, { ak: 1, sol: i / 5 < a, sd: i });
        const np = ser ? Math.round(a * 5) : 0;
        for (let i = 0; i < np; i++) { const b = i * 1.35 - 0.7 + t * 0.15, rr = txa ? 1.28 : 0.96, x = pi[0] + Math.cos(b) * cw * 0.5 * rr, y = pi[1] + Math.sin(b) * ch * 0.5 * rr; s += enzim(x, y, 8, (b * 180) / Math.PI + 180, 'basic', txa ? 0.15 : 0.3 + 0.35 * Math.abs(Math.sin(t * 3 + i))) + (txa ? D(x - Math.cos(b) * 9, y - Math.sin(b) * 9, 3.8, 'ok', 'paper', 1) : ''); }
        if (np) s += Y(S, d ? 180 : pi[0], pi[1] + ch / 2 + (d ? 22 : 18), txa ? 'con ATX la fibrinólisis disminuye' : 'la plasmina corta la fibrina', { a: 'middle', c: 'b', renk: txa ? 'ok' : 'basic' });
        /* 5: ADP ve tükenmiş trombosit */
        const ax = d ? 326 : 590;
        if (a > 0.2) { s += P(`M${ax - 24} ${y1 + 46}L${ax - 10} ${y1 + 26}L${ax} ${y1 + 38}L${ax + 10} ${y1 + 22}L${ax + 24} ${y1 + 46}Z`, mix('crit', 55), 'crit', 1.2); for (let i = 0; i < Math.round(a * 9); i++) { const u = mod(R(i + 500) + t * 0.16, 1); s += D(ax + (R(i + 520) - 0.5) * 40, y1 + 20 - u * (d ? 90 : 100), 3, 'warn', 'ink', 0.8); } }
        for (let i = 0; i < 4; i++) s += plt(ax - 22 + (i % 2) * 36 + Math.sin(t * hz + i) * 3, (d ? 364 : 134) + Math.floor(i / 2) * (d ? 24 : 30), d ? 9 : 11, { sol: i / 4 < a, rot: i * 40 });
        s += Y(S, W - 4, d ? 350 : 112, a > 0.4 ? (d ? ['agotada'] : ['plaqueta agotada']) : 'plaqueta', { a: 'end' }) + (a > 0.2 ? Y(S, ax - 32, y1 + 38, 'ADP', { a: 'end', c: 'b' }) : '');
        /* parça adları */
        if (a > 0.3) { const px = d ? [8, 128] : [20, 148], py = d ? 390 : 222; [['sindecán-1', 0, 0], ['ácido hialurónico', 1, 0], ['sulfato de heparán', 0, 1], ['sulfato de condroitina', 1, 1]].forEach((z) => { s += Y(S, px[z[1]], py + z[2] * 18, z[0], { renk: 'ok', c: 'b' }); }); s += Y(S, 8, y1 + 38, 'autoheparinización', { renk: 'ok', c: 'b' }); }
        else s += Y(S, 8, y1 + 38, 'glucocáliz intacto', { renk: 'ok', c: 'b' });
        /* alt şerit: ağırlaştıranlar + göstergeler */
        const ay = d ? 510 : 366, op = agr ? 1 : 0.35;
        s += G(0, 0, damla(d ? 52 : 46, ay + 24, 16, agr ? mix('crit', 70) : 'paper') + S.t(d ? 52 : 46, ay + 35, 'pH', { a: 'middle', c: 'b k' }) + termo(d ? 176 : 138, ay, 34, 0.3, 'basic') + torba(d ? 300 : 230, ay + 2, 30, 42, 'basic') + [['acidosis', d ? 52 : 46], ['hipotermia', d ? 176 : 138], ['dilución', d ? 300 : 230]].map((z) => Y(S, z[1], ay + 66, z[0], { a: 'middle', c: agr ? 'b' : '' })).join(''), 0, 1, op);
        const gx = d ? 20 : 350, gy = d ? ay + 100 : ay + 14, gw = d ? 144 : 250;
        s += cubuk(S, gx, gy, gw, guc * (1 - kes * 0.6), 'ok', 'firmeza del coágulo') + cubuk(S, d ? 196 : gx, d ? gy : gy + 42, gw, kes, 'crit', 'fibrinólisis');
        return s;
      },
      metin: (p) => {
        const g = q.ag === 'v' ? ' La acidosis, la hipotermia y la dilución agravan el cuadro.' : '';
        if (p.s === 'e' && p.a >= 35) return `<b>ATX precoz.</b> El ATX reduce la hiperfibrinólisis. En el CRASH-2, la administración precoz de ácido tranexámico redujo la mortalidad. En el esquema, el ATX actúa solo sobre la rama de la fibrinólisis.${g} ${K('1627–1628')}`;
        if (p.a < 35) return `<b>Lesión leve.</b> El glucocáliz cubre el endotelio, el PAI-1 frena el t-PA y la trombina forma fibrina suficiente.${g} ${K(1627)}`;
        if (p.a < 70) return `<b>La PCa aumenta.</b> Al inhibir Va y VIIIa disminuye la trombina; al inhibir el PAI-1 queda libre el t-PA y aumenta la fibrinólisis. Los fragmentos desprendidos de la cubierta pasan al plasma.${g} ${K(1627)}`;
        return `<b>Hipoperfusión grave.</b> Se destruye el glucocáliz (autoheparinización), baja la trombina y aumenta la fibrinólisis. El ADP que se difunde desde el tejido lesionado puede haber desensibilizado las plaquetas; con recuento normal, la función está alterada.${g} ${K('1627–1628')}`;
      }
    });
    ekSecenek(el, q, [{ id: 'ag', ad: 'Factores agravantes', liste: [['y', 'Solo CIT'], ['v', '+ acidosis, hipotermia, dilución']] }]);
    return dur;
  };
  VIZ.kl34b_tik = (el) => sekme(el, [
    { ad: 'Mecanismo', kur: tikSahne },
    { ad: 'Glucocáliz', kur: (y) => SEKIL.cizim(y, {
      baslik: 'Glucocáliz endotelial intacto y destruido', giris: `A la izquierda, un capilar intacto; a la derecha, tras un traumatismo. Toque un número. ${K(1627)}`,
      gorunumler: [{ ad: 'Capilar', resim: IMG + 'glikokaliks.webp', en: 1024, boy: 683, noktalar: [
        { x: 230, y: 389, ad: 'Glucocáliz intacto', metin: `Cubierta gelatinosa que reviste el endotelio; tiene propiedades anticoagulantes. ${K(1627)}` },
        { x: 677, y: 409, ad: 'Cubierta destruida', metin: `Se destruye por el daño tisular, la hipoperfusión, las catecolaminas y la inflamación. ${K(1627)}` },
        { x: 881, y: 270, ad: 'Fragmentos liberados', metin: `El sindecán-1, el ácido hialurónico, el sulfato de heparán y el sulfato de condroitina pasan al plasma: autoheparinización. ${K(1627)}` },
        { x: 930, y: 436, ad: 'Endotelio dañado', metin: `Los productos de degradación del glucocáliz se asocian con inflamación, coagulopatía y mayor mortalidad. ${K(1627)}` }
      ] }]
    }) }
  ]);

  /* ---------- 13. Faktör V Leiden ---------- */
  VIZ.kl34b_leiden = (el) => SEKIL.sahne(el, {
    baslik: 'Proteína C activada y factor Va', vb: [640, 370], vbDar: [360, 430], hareket: true, sure: 9,
    secenek: { id: 's', ad: 'Situación', liste: [{ d: 'n', ad: 'Va normal' }, { d: 'l', ad: 'Factor V Leiden' }, { d: 'g', ad: 'Protrombina G20210A' }] },
    ciz: (S, t, p) => {
      const d = S.dar, W = S.w, u = t / 9, L = p.s === 'l', GG = p.s === 'g', y0 = 38, y1 = d ? 372 : 316, cx = d ? 150 : 270, cy = d ? 222 : 186, vur = 0.4, kes = !L && u > vur + 0.04; let s = '';
      s += lumen(0, y0, W, y1 - y0) + duvar(0, W, y0, -1, { h: 13 }) + duvar(0, W, y1, 1);
      for (let i = 0; i < 9; i++) s += eri(mod(R(i + 3) * (W + 40) + t * 26, W + 40) - 20, y0 + 18 + R(i + 60) * 60, 9, i * 40 + t * 10, 0.4);
      /* etkin trombosit: kompleksin oturduğu yüzey */
      s += G(cx, y1 - 14, P(yildiz(d ? 92 : 108, 15, 0.16, 4), mix('warn', 42), mix('warn', 80, 'ink'), 2), 6);
      s += [...Array(9)].map((_, i) => D(cx - 56 + R(i + 5) * 112, y1 - 70 + R(i + 15) * 50, 4.4, mix('warn', 75, 'ink'))).join('') + duvar(0, W, y1, 1) + DK(0, y1 + 28, W, 90, 0, 'paper');
      const ty = cy + 14;
      /* protrombin girişi, trombin çıkışı */
      const npr = GG ? 14 : 6, uret = !kes, fx = d ? 288 : 520, fy = d ? 190 : 178;
      for (let i = 0; i < npr; i++) { const v = mod(R(i + 11) + i / npr + t * 0.16, 1), x = S.lerp(-10, cx - 44, v), y = S.lerp(y0 + 90 + R(i + 20) * (d ? 120 : 110), ty + 6, v * v); s += D(x, y, 6, mix('clin', 22), 'clin', 1.8); }
      const uz = S.clamp((u - vur) * 9, 0, 9), son = kes ? 1 - S.clamp((u - vur - 0.04) / 0.28, 0, 1) : 1;
      const nt = GG ? 13 : 7;
      for (let i = 0; i < nt; i++) { const v = mod(R(i + 41) + i / nt + t * 0.2, 1); if (!uret && v < 1 - son) continue; if (!uret && son <= 0) continue; s += D(S.lerp(cx + 44, fx - 26, v), S.lerp(ty, fy, v) + Math.sin(v * 9 + i) * 12, 5, 'clin', 'paper', 1.2); }
      /* fibrin */
      const bu = L ? 0.3 + 0.7 * u : GG ? 0.4 + 0.45 * Math.min(u, vur + 0.12) / (vur + 0.12) : 0.18 + 0.16 * Math.min(u, vur + 0.05) / (vur + 0.05);
      s += ag(fx, fy, (d ? 120 : 190) * Math.max(0.45, bu), (d ? 150 : 170) * Math.max(0.4, bu), Math.round(38 * bu), 21, { w: 2.1 });
      for (let i = 0; i < Math.round(6 * bu); i++) s += eri(fx + (R(i + 71) - 0.5) * (d ? 80 : 130) * bu, fy + (R(i + 81) - 0.5) * 110 * bu, 10, i * 60);
      /* Xa + Va */
      s += enzim(cx + 26, ty + 4, 21, -70, 'basic', 0.45) + Y(S, cx + 52, ty + 24, 'Xa', { c: 'b', renk: 'basic' });
      const ay = kes ? S.clamp((u - vur - 0.04) * 60, 0, 13) : 0, yari = (m) => P(m ? 'M2 -26C24 -30 32 -10 28 8C24 24 8 26 2 20Z' : 'M-2 -26C-24 -30 -34 -10 -30 8C-26 26 -8 28 -2 20Z', mix('accent', kes ? 26 : 55), mix('accent', 80, 'ink'), 1.8);
      s += G(cx - 16 - ay, ty, yari(0), -ay) + G(cx - 18 + ay * 0.6, ty, yari(1), ay);
      s += L ? P(`M${cx - 23} ${ty - 30}l4 -5l4 5l4 -5l4 5v9h-16Z`, 'crit', mix('crit', 70, 'ink'), 1) : kes ? '' : P(`M${cx - 22} ${ty - 29}h10v9h-10Z`, 'ok', null);
      s += Y(S, cx - 52 - ay, ty + 2, kes ? 'Va escindido' : 'Va', { a: 'end', c: 'b', renk: 'accent' });
      /* APC */
      const g = u < vur ? u / vur : 1, ger = L ? S.clamp((u - vur) / 0.18, 0, 1) : S.clamp((u - vur - 0.12) / 0.4, 0, 1);
      const ax = cx - 17 + (L ? ger * (d ? 66 : 96) : -ger * 46), ayy = S.lerp(y0 + 22, ty - 49, g * g * (3 - 2 * g)) - (L ? Math.sin(ger * 1.57) * 46 : ger * 34);
      s += enzim(ax, ayy, 19, 90 + (L ? ger * 60 : 0), 'ok', kes || (L && g === 1) ? 0.16 : 0.62) + Y(S, ax - 26, ayy - 4, 'PCa', { a: 'end', c: 'b', renk: 'ok' });
      if (L && u > vur) s += P(`M${cx + 2} ${ty - 58}l14 14m0 -14l-14 14`, 'none', 'crit', 4);
      s += Y(S, 8, y0 + (d ? 74 : 72), GG ? 'protrombina ↑' : 'protrombina', { renk: 'clin', c: GG ? 'b' : '' }) + Y(S, (cx + fx) / 2 + 4, ty + (d ? 54 : 46), uret ? (GG ? 'trombina ↑' : 'trombina') : 'trombina ↓', { a: 'middle', renk: 'clin', c: 'b' }) + Y(S, fx, fy + (d ? 92 : 100), 'fibrina', { a: 'middle', c: 'b' });
      s += Y(S, cx, y1 - 10, 'superficie plaquetaria', { a: 'middle' });
      const kx = d ? 10 : 14, ky = y1 + 46;
      return s + DK(kx, ky - 10, 12, 12, 2, L ? 'crit' : 'ok') + Y(S, kx + 20, ky, L ? 'sitio de corte por PCa alterado' : 'corte por PCa', { renk: L ? 'crit' : 'ok' });
    },
    metin: (p) => ({
      n: `<b>Normal.</b> La PCa escinde el factor Va en su sitio de corte; se limita la generación de trombina. ${K(1625)} ${K(1628)}`,
      l: `<b>Factor V Leiden.</b> El sitio de corte del Va está modificado; el Va resiste la degradación mediada por la PCa. Afecta a cerca del 5% de la población blanca. Por sí solo muchas veces no produce trombosis clínica. ${K(1628)}`,
      g: `<b>Protrombina G20210A.</b> La PCa cumple su función, pero la protrombina plasmática está aumentada; aumentan la trombina y la fibrina. ${K(1628)}`
    }[p.s])
  });

  /* ---------- 14. HİT ---------- */
  const HA = ['Heparina + PF4', 'se une la IgG', 'receptor Fcγ', 'La plaqueta se activa', 'Factor tisular', 'Coágulo'];
  VIZ.kl34b_hit = (el) => kendi(el, {
    baslik: 'Trombosis en la trombocitopenia inducida por heparina', vb: [640, 450], vbDar: [360, 560], q: { s: 'h' }, sure: 18, ad: (t) => `${Math.min(6, Math.floor(t / 3) + 1)}/6 · ${HA[Math.min(5, Math.floor(t / 3))]}`,
    segler: [{ id: 's', ad: 'Tratamiento', liste: [['h', 'Se sigue con heparina'], ['d', 'Suspendida + inhibidor directo de la trombina'], ['w', 'Solo warfarina']] }],
    ciz: (S, q, t) => {
      const d = S.dar, W = S.w, y0 = 34, y1 = d ? 380 : 286, a = (i) => { const v = S.clamp(t / 3 - i, 0, 1); return v * v * (3 - 2 * v); }, dti = q.s === 'd', vf = q.s === 'w'; let s = '';
      s += lumen(0, y0, W, y1 - y0) + duvar(0, W, y0, -1, { h: 13 }) + duvar(0, W, y1, 1);
      for (let i = 0; i < 8; i++) s += eri(mod(R(i + 2) * (W + 40) + t * 18, W + 40) - 20, y0 + 16 + R(i + 33) * (y1 - y0 - 70), 9, i * 50 + t * 8, 0.3);
      const pf = (x, y, r = 6) => [[-1, -1], [1, -1], [-1, 1], [1, 1]].map((z) => D(x + z[0] * r * 0.62, y + z[1] * r * 0.62, r * 0.72, mix('clin', 62), mix('clin', 80, 'ink'), 0.9)).join('');
      const hep = (x, y, n, op) => { let g = ''; for (let i = 0; i < n; i++) g += D(x + (i - (n - 1) / 2) * 8.5, y + Math.sin(i * 1.1 + t) * 3, 4.6, mix('crit', 45), 'crit', 1.2); return G(0, 0, g, 0, 1, op); };
      /* heparan sülfat dalları */
      for (let i = 0; i < Math.round(W / 22); i++) { const x = 10 + i * 22; s += P(`M${x} ${y1 - 2}v-15M${x} ${y1 - 9}l-5 -5M${x} ${y1 - 13}l5 -5`, 'none', mix('ok', 72), 2); }
      const tx = d ? 236 : 372, ty = d ? 170 : 142, tr = (d ? 34 : 40) * (1 + 0.16 * a(3)), bag = a(2);
      const bas = d ? [78, 112] : [104, 104], hed = [tx - tr - (d ? 30 : 38), ty - 4], kx = S.lerp(bas[0], hed[0], bag), ky = S.lerp(bas[1], hed[1], bag);
      /* trombosit ve Fcγ reseptörü */
      const ak = t > 9.4;
      s += plt(tx, ty, tr, { ak, sd: 2 });
      [180, 150, 212].forEach((z) => { const b = z / 57.3, x = tx + Math.cos(b) * tr * 0.94, y = ty + Math.sin(b) * tr * (ak ? 0.9 : 0.72); s += G(x, y, P('M2 0H-6M-6 0L-12 -5M-6 0L-12 5', 'none', 'basic', 3), z - 180); });
      /* kompleks: heparin + PF4 + IgG */
      const ay = 1 - a(0);
      s += hep(kx, ky - ay * 34, 8, dti ? 0.35 : 1) + pf(kx - 14, ky + 12 + ay * 46, 7) + pf(kx + 12, ky + 12 + ay * 46, 7);
      const ig = a(1); s += antikor(S.lerp(bas[0] - 70, kx + 2, ig) + 22 * bag * ig, S.lerp(bas[1] + 86, ky + 34, ig) - 22 * bag * ig, -78 * bag, 1.05, t > 1.5 ? 1 : 0.5);
      if (dti && bag > 0.9) s += hep(bas[0] - 24, bas[1] - 24, 8, 0.4) + P(`M${bas[0] - 36} ${bas[1] - 36}l24 24m0 -24l-24 24`, 'none', 'crit', 4.5);
      /* mikroparçacık + yeni PF4 */
      const e3 = a(3);
      if (e3 > 0) { for (let i = 0; i < 9; i++) { const b = -1.9 + i * 0.42, rr = tr * (1.25 + e3 * (0.5 + R(i) * 0.8)); s += D(tx + Math.cos(b) * rr, ty + Math.sin(b) * rr * 0.9, 3.8, mix('warn', 65), mix('warn', 80, 'ink'), 1); } }
      const e4 = a(4), n4 = dti ? 1 : 3;
      for (let i = 0; i < n4; i++) { const hx = (d ? 60 : 150) + i * (d ? 44 : 62), x = S.lerp(tx, hx, Math.max(e4, 0)), y = S.lerp(ty + tr * 0.6, y1 - 26, e4); if (e3 > 0.5) s += pf(x, y, 6); if (e4 > 0.8) s += antikor(hx + 2, y1 - 54, 180, 0.95, (e4 - 0.8) * 5); }
      /* monosit ve doku faktörü */
      const mx = d ? 300 : 520, my = d ? 66 : 80;
      s += P(yildiz(26, 12, 0.1, 9), mix('accent', 18), mix('accent', 60), 1.5).replace('<path', `<path transform="translate(${mx} ${my})"`) + P(`M${mx - 12} ${my - 8}q12 -12 22 0q4 12 -6 14q-8 -8 -14 2q-8 -4 -2 -16Z`, mix('accent', 62), mix('accent', 80, 'ink'), 1);
      if (e4 > 0.2) { const tf = (x, y, r) => G(x, y, P('M0 0V-9', 'none', 'crit', 2.6) + P('M-4.5 -9h9l-4.5 -7Z', 'crit', null), r, 1, e4); [-40, 0, 40, 130, 180].forEach((z) => { s += tf(mx + Math.sin(z / 57.3) * 25, my - Math.cos(z / 57.3) * 25, z); }); for (let i = 0; i < 5; i++) s += tf((d ? 206 : 400) + i * (d ? 30 : 42), y1 - 4, 0); }
      /* pıhtı */
      const e5 = a(5), g = dti ? 0.2 * e5 : vf ? 1.25 * e5 : e5, fx = d ? 276 : 530, fy = y1 - 52;
      if (g > 0) { s += ag(fx, fy, (d ? 120 : 170) * Math.max(0.4, g), 88 * Math.max(0.4, g), Math.round(30 * g) + 4, 31, { w: 2.1 }); for (let i = 0; i < Math.round(7 * g); i++) s += i % 2 ? eri(fx + (R(i + 91) - 0.5) * 100 * g, fy + (R(i + 95) - 0.5) * 56 * g, 9, i * 40) : plt(fx + (R(i + 91) - 0.5) * 100 * g, fy + (R(i + 95) - 0.5) * 56 * g, 9, { ak: 1, sd: i }); }
      if (e4 > 0.5) for (let i = 0; i < 4; i++) { const x = fx - 44 + i * 28, y = fy - (d ? 48 : 52) - (i % 2) * 8; s += enzim(x, y, 7.5, i * 70, 'clin', 0.4) + (dti ? D(x + 5, y + 1, 5, 'ok', 'paper', 1) : ''); }
      /* adlar */
      s += Y(S, kx, ky - ay * 34 - 12, 'heparina', { a: 'middle', renk: 'crit', c: 'b' }) + (dti && bag > 0.9 ? Y(S, bas[0] - 24, bas[1] - 46, 'suspendida', { a: 'middle', renk: 'crit', c: 'b' }) : '') + Y(S, kx - 28, ky + 18 + ay * 46, 'PF4', { a: 'end', renk: 'clin', c: 'b' }) + (t > 1.5 ? Y(S, bag > 0.5 ? kx - 10 : 8, bag > 0.5 ? ky + 52 : bas[1] + 128, 'IgG', { a: bag > 0.5 ? 'end' : 'start', renk: 'accent', c: 'b' }) : '');
      s += Y(S, tx - (d ? 6 : 16), ty - tr - (d ? 18 : 22), d ? 'receptor Fcγ' : 'plaqueta, receptor Fcγ', { a: 'middle', renk: 'basic', c: 'b' });
      if (e3 > 0.5) s += Y(S, tx + (d ? 6 : 22), ty + tr + (d ? 32 : 30), 'micropartícula', { a: d ? 'middle' : 'start' });
      s += Y(S, 8, y1 + 46, 'sulfato de heparán', { renk: 'ok', c: 'b' }) + Y(S, W - 8, my + 48, d ? 'monocito' : 'monocito/macrófago', { a: 'end', renk: 'accent' });
      if (e4 > 0.4) s += Y(S, W - 8, y1 + 46, 'factor tisular', { a: 'end', renk: 'crit', c: 'b' }) + Y(S, fx + (d ? -62 : 78), fy - (d ? 52 : 52), dti ? (d ? 'trombina inhibida' : 'trombina inhibida') : 'trombina', { a: d ? 'end' : 'end', renk: dti ? 'ok' : 'clin', c: 'b' }).replace(d ? '§' : `x="${f(fx + 78)}"`, d ? '§' : `x="${f(W - 8)}"`).replace(d ? '§' : `x="${f(fx + 78)}"`, d ? '§' : `x="${f(W - 8)}"`);
      /* protein C/S */
      const cy = y1 + (d ? 64 : 64), nc = vf ? 1 : 5; s += Y(S, d ? 8 : 190, d ? cy + 6 : y1 + 46, vf ? 'proteínas C y S ↓' : 'proteínas C y S', { renk: 'basic' }); for (let i = 0; i < 5; i++) s += D((d ? 130 : 306) + i * 15, (d ? cy + 1 : y1 + 41), 5, i < nc ? 'basic' : 'paper', 'basic', 1.4);
      /* gün şeridi */
      const zx = d ? 18 : 30, zw = d ? 324 : 580, zy = d ? 494 : 384, Z = (g2) => zx + (g2 / 14) * zw;
      s += DK(Z(5), zy - 9, Z(14) - Z(5), 18, 4, mix('accent', 45), 'accent', 1.4) + P(`M${zx} ${zy}H${zx + zw}`, 'none', 'ink', 2) + [0, 1, 5, 14].map((z) => P(`M${f(Z(z))} ${zy - 6}v12`, 'none', 'ink', 2) + Y(S, Z(z), zy + 27, z === 14 ? 'día 14' : z, { a: z === 14 ? 'end' : 'middle' })).join('');
      s += D(Z(1), zy, 6, 'crit', 'paper', 1.5) + Y(S, Z(1) - (d ? 20 : 8), zy - 18, d ? 'ya expuesto' : 'ya recibió heparina', { renk: 'crit', c: 'b' }) + Y(S, Z(14), zy - 18, d ? 'primer contacto' : 'primer contacto: días 5–14', { a: 'end', renk: 'accent', c: 'b' });
      return s + Y(S, d ? W / 2 : Z(7), zy + 48, 'los complejos se eliminan en unos 3 meses', { a: 'middle', c: 'm' });
    },
    metin: (q, t) => {
      const i = Math.min(5, Math.floor(t / 3));
      const m = ['La heparina se une al PF4 liberado por la plaqueta.', 'El anticuerpo IgG se une al complejo heparina–PF4.', 'El extremo Fc de la IgG se une al receptor Fcγ de la plaqueta.', 'La plaqueta activada libera micropartículas procoagulantes.', 'El PF4 también se une al sulfato de heparán del endotelio; el endotelio, los monocitos y los macrófagos expresan factor tisular.', 'Mientras baja el recuento de plaquetas, aumenta el riesgo de trombosis.'][i];
      const s = q.s === 'd' ? ' Se suspende la heparina y se reduce la actividad de la trombina con un inhibidor directo de la trombina.' : q.s === 'w' ? ' Si se da warfarina sola, bajan las proteínas C y S y aumenta la tendencia a la trombosis; no se inicia sola.' : '';
      return `<b>${i + 1}/6 · ${HA[i]}.</b> ${m}${s} ${K('1628–1629')}`;
    }
  });
})();
