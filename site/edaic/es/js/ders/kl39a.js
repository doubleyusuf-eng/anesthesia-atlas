/* Ders 39a: böbrek nakli derinleştirmesi ve pankreas / SPK nakli
   Organ çizimleri ortaktır (böbrek, pankreas + duodenum, mesane, damar). Hastanın sağı resmin solundadır.
   Kaynakta sayısı olmayan akım, basınç ve idrar yalnız görsel olarak (nokta hızı, renk, çap) verilir. */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const { ticker, RM } = window.VIZ_YARDIM;
  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const N = (v) => (Math.round(v * 10) / 10).toString();
  const V1 = (v) => (Math.round(v * 10) / 10).toFixed(1).replace('.', ',');
  const sin = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ---------- renk ---------- */
  const mix = (a, y, b) => `color-mix(in srgb, ${a} ${Math.round(y)}%, ${b})`;
  const CR = 'var(--crit)', BA = 'var(--c-basic)', CL = 'var(--c-clin)', WA = 'var(--warn)', AC = 'var(--accent)', OK = 'var(--ok)', INK = 'var(--ink)', PA = 'var(--paper)', MU = 'var(--muted)', CH = 'var(--chip)';
  const IDRAR = mix(WA, 52, PA), SERUM = mix(BA, 22, PA), KAS = mix(CR, 34, CH);
  const koyu = (c, y = 62) => mix(c, y, INK);
  /* doku rengi: u 0 kansız … 1 iyi kanlanan; m 0…1 morarma */
  const doku = (u, m = 0) => mix(CR, 8 + 50 * u, mix(BA, 55 * m, mix(MU, 42, PA)));
  const pdoku = (u, m = 0) => mix(mix(CR, 28, WA), 22 + 34 * u, mix(BA, 60 * m, mix(MU, 30, PA)));

  /* ---------- geometri ---------- */
  const yol = (d, o = {}) => `<path d="${d}" style="fill:${o.dolgu || 'none'};stroke:${o.renk || 'none'};stroke-width:${N(o.w || 2)};stroke-linecap:${o.uc || 'round'};stroke-linejoin:round${o.op != null ? `;opacity:${Math.round(o.op * 100) / 100}` : ''}${o.kesik ? `;stroke-dasharray:${o.kesik}` : ''}"/>`;
  const dai = (x, y, r, o = {}) => `<circle cx="${N(x)}" cy="${N(y)}" r="${N(r)}" style="fill:${o.dolgu || 'none'};stroke:${o.renk || 'none'};stroke-width:${o.w || 1.6}${o.op != null ? `;opacity:${Math.round(o.op * 100) / 100}` : ''}"/>`;
  const dik = (x, y, w, h, o = {}) => `<rect x="${N(x)}" y="${N(y)}" width="${N(w)}" height="${N(Math.max(0, h))}" rx="${o.r == null ? 6 : o.r}" style="fill:${o.dolgu || 'none'};stroke:${o.renk || 'none'};stroke-width:${o.w || 1.6}${o.op != null ? `;opacity:${Math.round(o.op * 100) / 100}` : ''}"/>`;
  const opak = (op, ic) => `<g style="opacity:${Math.round(op * 100) / 100}">${ic}</g>`;
  /* yer: organı konumla; g(ic) çizer, p(a,b) yerel noktayı sahne noktasına çevirir */
  const yer = (x, y, k = 1, rot = 0, fx = 1) => {
    const a = (rot * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
    return {
      g: (ic) => `<g transform="translate(${N(x)} ${N(y)}) rotate(${N(rot)}) scale(${Math.round(k * fx * 1000) / 1000} ${Math.round(k * 1000) / 1000})">${ic}</g>`,
      p: (u, v) => [x + k * (u * fx * c - v * s), y + k * (u * fx * s + v * c)]
    };
  };
  const bellek = new Map();
  const egri = (P) => {
    const key = P.join(';'); if (bellek.has(key)) return bellek.get(key);
    const s = [];
    for (let i = 0; i < P.length - 1; i++) {
      const a = P[i - 1] || P[i], b = P[i], c = P[i + 1], d = P[i + 2] || c;
      for (let k = 0; k < 8; k++) {
        const u = k / 8, h = (j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u * u + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u * u * u);
        s.push([h(0), h(1)]);
      }
    }
    s.push(P[P.length - 1]);
    if (bellek.size > 400) bellek.clear();
    bellek.set(key, s); return s;
  };
  const cz = (p) => 'M' + p.map((q) => N(q[0]) + ' ' + N(q[1])).join('L');
  /* damar: iki kenarlı boru + parlama */
  const boru = (P, w, c, o = {}) => {
    const d = cz(o.duz ? P : egri(P));
    return yol(d, { renk: o.duvar || koyu(c), w: w + (o.et || 4.5), uc: o.uc || 'butt' }) + yol(d, { renk: o.ici || mix(c, 78, PA), w, uc: o.uc || 'butt' })
      + (w > 6 ? `<g transform="translate(${N(-w * 0.2)} ${N(-w * 0.16)})">${yol(d, { renk: PA, w: w * 0.17, uc: 'butt', op: 0.35 })}</g>` : '');
  };
  /* değişken genişlikli kapalı biçim; kab: kenar kabarıklığı (lobül) */
  const serit = (P, wf, kab = 0, sik = 20) => {
    const p = egri(P), n = p.length - 1, A = [], B = [];
    p.forEach((q, i) => {
      const a = p[Math.max(0, i - 1)], b = p[Math.min(n, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, w = wf(i / n) / 2;
      const ka = kab * Math.abs(Math.sin((i / n) * sik)), kb = kab * Math.abs(Math.sin((i / n) * sik * 1.13 + 1));
      A.push([q[0] + (dy / l) * (w + ka), q[1] - (dx / l) * (w + ka)]); B.push([q[0] - (dy / l) * (w + kb), q[1] + (dx / l) * (w + kb)]);
    });
    return cz([...A, ...B.reverse()]) + 'Z';
  };
  /* akan parçacıklar: faz dışarıdan birikir, hız değişince sıçramaz */
  const akan = (S, P, faz, o = {}) => {
    if (o.q != null && o.q < 0.04) return '';
    const p = o.duz ? P : egri(P), n = o.n || 5; let s = '';
    for (let k = 0; k < n; k++) {
      let u = (((faz || 0) + k / n) % 1 + 1) % 1; if (o.ters) u = 1 - u;
      const a = S.boyunca(p, u);
      s += dai(a[0], a[1], o.r || 3.2, { dolgu: o.renk || PA, renk: o.kenar || 'none', w: 1, op: o.op == null ? 0.92 : o.op });
    }
    return s;
  };
  /* kılavuz çizgili etiket */
  const et = (S, x, y, tx, ty, yazi, o = {}) => yol(`M${N(x)} ${N(y)}L${N(tx)} ${N(ty)}`, { renk: INK, w: 1.2, op: 0.65 }) + dai(x, y, 2.6, { dolgu: INK })
    + S.t(tx + (o.a === 'end' ? -5 : o.a === 'middle' ? 0 : 5), ty + (o.a === 'middle' ? (o.alt ? 15 : -5) : 5), yazi, { c: 'b k', a: o.a, renk: o.renk });

  /* ---------- organlar ---------- */
  const BD = 'M14 -50 C-10 -62 -34 -40 -34 -4 C-34 34 -14 58 10 54 C26 51 28 34 20 22 C13 10 13 -6 20 -16 C30 -30 28 -45 14 -50 Z';
  /* böbrek, hilum sağda (yerel ≈ 64 × 112) */
  const bobrek = (u, m = 0) => {
    const c = doku(u, m);
    return yol(BD, { dolgu: c, renk: koyu(c, 58), w: 2.4 }) + yol('M-24 -26 C-31 -8 -29 18 -18 36', { renk: PA, w: 5, op: 0.28 })
      + yol('M6 -42 C-2 -40 -10 -34 -14 -26 M8 42 C0 42 -6 38 -10 32', { renk: koyu(c, 70), w: 1.3, op: 0.5 })
      + yol('M20 -14 C10 -8 10 12 20 20', { renk: koyu(c, 48), w: 3.5, op: 0.75 });
  };
  /* böbrek kesiti: korteks, piramitler, pelvis; pel: genişleme 0…1 */
  const PIR = [[-4, -44, 4, -20], [-23, -27, -4, -13], [-28, 1, -7, 2], [-22, 28, -3, 16], [-2, 45, 5, 24]];
  const kesit = (u, m = 0, pel = 0) => {
    const c = doku(u, m), md = mix(koyu(CR, 78), 30 + 30 * u, mix(BA, 40 * m, mix(MU, 60, PA)));
    let s = yol(BD, { dolgu: c, renk: koyu(c, 56), w: 2.4 });
    PIR.forEach(([x, y, a, b]) => {
      const dx = a - x, dy = b - y, l = Math.hypot(dx, dy), nx = (-dy / l) * 8.5, ny = (dx / l) * 8.5, X = x + dx * 0.2, Y = y + dy * 0.2;
      s += yol(`M${N(X + nx)} ${N(Y + ny)} Q${N(x - dx * 0.06)} ${N(y - dy * 0.06)} ${N(X - nx)} ${N(Y - ny)} L${N(a)} ${N(b)} Z`, { dolgu: md, renk: koyu(md, 70), w: 1 });
      [-0.5, 0, 0.5].forEach((z) => { s += yol(`M${N(X + nx * z)} ${N(Y + ny * z)}L${N(a)} ${N(b)}`, { renk: PA, w: 0.6, op: 0.45 }); });
    });
    const kal = cz([[4, -20], [9, -6], [12, 3]]) + cz([[-4, -13], [5, -4], [12, 3]]) + cz([[-7, 2], [4, 3], [12, 3]]) + cz([[-3, 16], [5, 9], [12, 5]]) + cz([[5, 24], [10, 13], [13, 5]]);
    s += yol(kal, { renk: koyu(WA, 55), w: 5.4 + 6 * pel }) + yol(kal, { renk: IDRAR, w: 3.4 + 6 * pel });
    s += yol(cz(egri([[10, 3], [20, 5], [30, 16], [33, 30]])), { renk: koyu(WA, 55), w: 9 + 8 * pel, uc: 'butt' }) + yol(cz(egri([[10, 3], [20, 5], [30, 16], [33, 30]])), { renk: IDRAR, w: 6.6 + 8 * pel });
    return s;
  };
  /* pankreas + C biçimli duodenum segmenti; baş solda, kuyruk sağda (yerel ≈ 190 × 90) */
  const PP = [[-12, 8], [12, -4], [40, -14], [76, -17], [112, -26], [148, -42]];
  const DUO = [[18, -36], [-8, -40], [-32, -24], [-37, 3], [-27, 28], [-2, 38], [20, 33]];
  const pw = (u) => (u < 0.1 ? 22 + 200 * u : u < 0.32 ? 42 - (u - 0.1) * 75 : u < 0.72 ? 25.5 + 5 * Math.sin((u - 0.32) * 7.8) : 25.5 - (u - 0.72) * 44);
  const PDIS = serit(PP, pw, 3.2, 22);
  const ADA = [[30, -5], [52, -22], [66, -10], [88, -26], [104, -15], [126, -36], [136, -28], [12, 8]];
  const pankreas = (u, m = 0, o = {}) => {
    const c = pdoku(u, m), dc = mix(CR, 30 + 10 * u, mix(BA, 40 * m, mix(WA, 18, PA)));
    let s = boru(DUO, 18, dc, { ici: dc, duvar: koyu(dc, 62) });
    const d = egri(DUO);
    for (let i = 4; i < d.length - 4; i += 4) { const a = d[i - 1], b = d[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; s += yol(`M${N(d[i][0] + (dy / l) * 8)} ${N(d[i][1] - (dx / l) * 8)}Q${N(d[i][0] + dx)} ${N(d[i][1] + dy)} ${N(d[i][0] - (dy / l) * 8)} ${N(d[i][1] + (dx / l) * 8)}`, { renk: koyu(dc, 66), w: 1.1, op: 0.55 }); }
    [[18, -36], [20, 33]].forEach(([x, y]) => { for (let i = -2; i <= 2; i++) s += yol(`M${x - 2} ${y + i * 4}h5`, { renk: INK, w: 1.3, op: 0.8 }); });
    s += yol(PDIS, { dolgu: c, renk: koyu(c, 60), w: 2 });
    [[22, -16], [26, 4], [46, -6], [58, -26], [74, -22], [84, -8], [98, -32], [112, -18], [124, -28], [6, 14], [10, -10]].forEach(([x, y], i) => { s += yol(`M${x - 6} ${y}q${i % 2 ? 5 : 4} ${i % 2 ? -6 : 6} 11 0`, { renk: koyu(c, 68), w: 1.1, op: 0.5 }); });
    if (o.kanal !== 0) {
      const op = o.kanal == null ? 1 : o.kanal, k = cz(egri([[-24, 10], [-8, 8], [12, -2], [40, -13], [76, -16], [112, -25], [140, -38]]));
      const dal = 'M24 -8l-3 -11M30 -10l7 10M56 -15l-4 -9M62 -16l6 9M92 -20l-2 -10M98 -22l7 8M122 -30l-2 -8';
      s += opak(op, yol(k, { renk: koyu(OK, 60), w: 4.6 }) + yol(dal, { renk: koyu(OK, 60), w: 2 }) + yol(k, { renk: mix(OK, 34, PA), w: 2.6 }));
    }
    if (o.ada) ADA.forEach(([x, y]) => { s += opak(o.ada, dai(x - 1.6, y, 2.2, { dolgu: CL }) + dai(x + 1.8, y - 1, 2.2, { dolgu: CL }) + dai(x, y + 2.2, 2.2, { dolgu: CL })); });
    return s;
  };
  /* mesane (yerel ≈ 92 × 92), dol 0…1 */
  const MD = 'M-44 -12 C-46 -46 46 -46 44 -12 C43 20 18 42 0 47 C-18 42 -43 20 -44 -12 Z';
  const mesane = (id, dol) => `<clipPath id="kl39a-${id}"><path d="${MD}"/></clipPath>` + yol(MD, { dolgu: mix(CR, 12, PA), renk: mix(CR, 42, MU), w: 7 })
    + `<g clip-path="url(#kl39a-${id})">${dik(-50, 46 - 78 * dol, 100, 90, { dolgu: IDRAR, r: 0 })}${yol(`M-50 ${N(46 - 78 * dol)}h100`, { renk: koyu(WA, 60), w: 1.2, op: dol > 0.03 ? 0.7 : 0 })}</g>` + yol('M-30 -20 C-22 -32 -8 -35 4 -35', { renk: PA, w: 4, op: 0.4 });
  /* idrar torbası: askılı, çizgili */
  const torba = (x, y, dol, o = {}) => {
    const w = 62, h = 84, H = (h - 16) * dol; let s = yol(`M${N(x - 18)} ${N(y)}v-9h36v9`, { renk: MU, w: 2.4 });
    s += dik(x - w / 2, y, w, h, { dolgu: mix(BA, 6, PA), renk: MU, w: 2, r: 9 }) + dik(x - w / 2 + 3, y + h - 4 - H, w - 6, H, { dolgu: o.renk || IDRAR, r: 5 });
    for (let i = 1; i < 5; i++) s += yol(`M${N(x + w / 2 - 14)} ${N(y + h - 8 - i * 14)}h9`, { renk: INK, w: 1.2, op: 0.55 });
    return s + yol(`M${N(x - 5)} ${N(y + h)}v7h10v-7`, { renk: MU, w: 2 });
  };
  /* serum torbası ve damla haznesi */
  const serum = (S, x, y, faz, akar) => dik(x - 20, y, 40, 56, { dolgu: mix(BA, 8, PA), renk: MU, w: 2, r: 8 }) + dik(x - 17, y + 16, 34, 37, { dolgu: SERUM, r: 6 }) + yol(`M${N(x)} ${N(y)}v-9m-6 0a6 5 0 0 1 12 0`, { renk: MU, w: 2 })
    + yol(`M${N(x)} ${N(y + 56)}v8`, { renk: MU, w: 3 }) + dik(x - 6, y + 64, 12, 24, { dolgu: mix(BA, 6, PA), renk: MU, w: 1.6, r: 4 }) + dik(x - 5, y + 79, 10, 8, { dolgu: SERUM, r: 2 })
    + (akar > 0.04 ? dai(x, y + 67 + 12 * ((faz % 1 + 1) % 1), 2.4, { dolgu: BA }) : '');
  /* bulldog klemp: damara dik iki çene + yay */
  const klemp = (x, y, aci, w) => `<g transform="translate(${N(x)} ${N(y)}) rotate(${N(aci)})">${yol(`M${N(-w)} -3.4H${N(w)}M${N(-w)} 3.4H${N(w)}`, { renk: INK, w: 4.6 })}${yol(`M${N(-w)} -3.4H${N(w)}M${N(-w)} 3.4H${N(w)}`, { renk: mix(MU, 42, PA), w: 2.4 })}${yol(`M${N(w)} -3.4C${N(w + 16)} -11 ${N(w + 24)} -8 ${N(w + 24)} 0C${N(w + 24)} 8 ${N(w + 16)} 11 ${N(w)} 3.4`, { renk: INK, w: 2.6 })}</g>`;
  const pihti = (x, y, rx, ry, aci = 0) => `<g transform="translate(${N(x)} ${N(y)}) rotate(${aci})">${yol(`M${N(-rx)} 0C${N(-rx)} ${N(-ry)} ${N(-rx * 0.3)} ${N(-ry * 1.1)} 0 ${N(-ry * 0.8)}C${N(rx * 0.4)} ${N(-ry * 1.2)} ${N(rx)} ${N(-ry * 0.7)} ${N(rx)} 0C${N(rx)} ${N(ry)} ${N(rx * 0.3)} ${N(ry)} 0 ${N(ry * 0.85)}C${N(-rx * 0.5)} ${N(ry * 1.2)} ${N(-rx)} ${N(ry * 0.8)} ${N(-rx)} 0Z`, { dolgu: mix(CR, 48, '#2a1016'), renk: INK, w: 1.2 })}${yol(`M${N(-rx * 0.6)} ${N(-ry * 0.2)}L${N(rx * 0.5)} ${N(ry * 0.3)}M${N(-rx * 0.2)} ${N(ry * 0.5)}L${N(rx * 0.3)} ${N(-ry * 0.5)}`, { renk: PA, w: 1, op: 0.4 })}</g>`;
  const dikis = (pts) => pts.map(([x, y, a]) => `<g transform="translate(${N(x)} ${N(y)}) rotate(${a})">${yol('M-4 -3L4 3M-4 3L4 -3', { renk: INK, w: 1.3 })}</g>`).join('');

  /* ---------- sahne kurucu: seçenek grupları + anahtarlar + kaydırıcı, yumuşak geçiş ----------
     cfg: { vb, vbDar, baslik, secenek, anahtar:[{id,ad,deger}], param:[{…,yaz:(v)=>''}], hareket, hedef:(p)=>({ad:değer}), hiz:(q)=>({ad:devir/sn}), ciz:(S,f,p,q), metin:(p) } */
  function sahnem(el, cfg) {
    const p = {}, q = {}, f = {};
    const sec = cfg.secenek ? [].concat(cfg.secenek) : [], an = cfg.anahtar || [], par = cfg.param || [];
    sec.forEach((s) => { p[s.id] = s.deger || s.liste[0].d; }); an.forEach((a) => { p[a.id] = !!a.deger; }); par.forEach((a) => { p[a.id] = a.deger; });
    let oyn = !RM;
    const hy = (a) => (a.yaz ? a.yaz(p[a.id], p) : String(p[a.id]).replace('.', ',') + (a.birim ? ' ' + a.birim : ''));
    el.classList.add('sk');
    el.innerHTML = `<div class="sk-ust">${sec.map((s) => `<div class="seg kl39a-seg" role="group" aria-label="${s.ad}">${s.liste.map((o) => `<button type="button" data-g="${s.id}" data-d="${o.d}" aria-pressed="${p[s.id] === o.d}">${o.ad}</button>`).join('')}</div>`).join('')}${an.length ? `<div class="kl39a-an" role="group" aria-label="${cfg.anahtarAd || 'Ajustes'}">${an.map((a) => `<button type="button" data-a="${a.id}" aria-pressed="${p[a.id]}">${a.ad}</button>`).join('')}</div>` : ''}</div>
      <div class="sk-svgw"></div><div class="sk-alt">${par.length ? `<div class="sk-param">${par.map((a) => `<label class="sk-rng"><span>${a.ad}: <b data-o="${a.id}">${hy(a)}</b></span><input type="range" min="${a.min}" max="${a.max}" step="${a.adim}" value="${a.deger}" data-k="${a.id}" aria-label="${a.ad}"></label>`).join('')}</div>` : ''}${cfg.hareket && !RM ? '<div class="btn-row"><button type="button" class="btn ghost" data-oyn aria-pressed="true">❚❚ Pausar</button></div>' : ''}</div>`;
    const viz = el.closest('.viz'), cap = viz && viz.querySelector('.viz-cap'), kutu = el.querySelector('.sk-svgw');
    let son = null;
    const dar = () => el.clientWidth > 0 && el.clientWidth < 560;
    const ciz = () => {
      const D = dar(), v = D ? cfg.vbDar : cfg.vb, S = window.SEKIL.yardim(D);
      S.w = v[0]; S.h = v[1];
      kutu.innerHTML = `<svg viewBox="0 0 ${v[0]} ${v[1]}" class="sk-svg" role="img" aria-label="${cfg.baslik}">${cfg.ciz(S, f, p, q)}</svg>`;
      const m = cfg.metin(p); if (m !== son) { son = m; if (cap) cap.innerHTML = window.REF ? window.REF(m) : m; }
    };
    const hedefle = (k) => { const h = cfg.hedef ? cfg.hedef(p) : {}; let d = false; Object.keys(h).forEach((a) => { const e = q[a] == null ? h[a] : q[a] + (h[a] - q[a]) * k; if (Math.abs(h[a] - e) < 0.002) { d = d || q[a] !== h[a]; q[a] = h[a]; } else { q[a] = e; d = true; } }); return d; };
    const degisti = () => { if (RM) hedefle(1); ciz(); };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.g) { p[b.dataset.g] = b.dataset.d; el.querySelectorAll(`[data-g="${b.dataset.g}"]`).forEach((z) => z.setAttribute('aria-pressed', z === b)); if (cfg.secildi) { cfg.secildi(p); an.forEach((a) => el.querySelector(`[data-a="${a.id}"]`).setAttribute('aria-pressed', p[a.id])); } degisti(); }
      else if (b.dataset.a) { p[b.dataset.a] = !p[b.dataset.a]; b.setAttribute('aria-pressed', p[b.dataset.a]); degisti(); }
      else if (b.hasAttribute('data-oyn')) { oyn = !oyn; b.setAttribute('aria-pressed', oyn); b.textContent = oyn ? '❚❚ Pausar' : '▶ Reproducir'; }
    });
    el.addEventListener('input', (e) => { const a = par.find((z) => z.id === e.target.dataset.k); if (!a) return; p[a.id] = +e.target.value; el.querySelector(`[data-o="${a.id}"]`).textContent = hy(a); degisti(); });
    hedefle(1);
    if (cfg.hiz) Object.keys(cfg.hiz(q)).forEach((a) => { f[a] = 0.35; });
    ciz();
    const dur = RM ? () => {} : ticker(el, (dt) => {
      const gec = hedefle(Math.min(1, dt * 7));
      if (cfg.hareket && oyn && cfg.hiz) { const h = cfg.hiz(q); Object.keys(h).forEach((a) => { f[a] = (f[a] || 0) + h[a] * Math.min(dt, 0.1); }); }
      if (gec || (cfg.hareket && oyn)) ciz();
    });
    let sonD = dar();
    const ro = window.ResizeObserver ? new ResizeObserver(() => { const d = dar(); if (d !== sonD) { sonD = d; ciz(); } }) : null;
    if (ro) ro.observe(el);
    return () => { dur(); if (ro) ro.disconnect(); };
  }
  /* eksenli çizim alanı */
  const eksen = (S, B, x, y) => {
    const X = (v) => B[0] + ((v - x.min) / (x.max - x.min)) * B[2], Y = (v) => B[1] + B[3] - ((v - y.min) / (y.max - y.min)) * B[3];
    let s = '';
    x.adimlar.forEach((v) => { s += `<line x1="${N(X(v))}" x2="${N(X(v))}" y1="${B[1]}" y2="${B[1] + B[3]}" class="sk-izgara"/>` + S.t(X(v), B[1] + B[3] + 18, (x.yaz ? x.yaz(v) : String(v)), { a: 'middle', c: 'k m' }); });
    y.adimlar.forEach((v) => { s += `<line x1="${B[0]}" x2="${B[0] + B[2]}" y1="${N(Y(v))}" y2="${N(Y(v))}" class="sk-izgara"/>` + S.t(B[0] - 7, Y(v) + 5, String(v).replace('.', ','), { a: 'end', c: 'k m' }); });
    s += yol(`M${B[0]} ${B[1]}V${B[1] + B[3]}H${B[0] + B[2]}`, { renk: INK, w: 1.6 }) + S.t(B[0] + B[2] / 2, B[1] + B[3] + 38, x.ad, { a: 'middle', c: 'k' }) + S.t(14, B[1] + B[3] / 2, y.ad, { a: 'middle', c: 'k', r: -90 });
    return { X, Y, s };
  };

  /* ---------- 1 · bekleme listesi ---------- */
  const SER = [
    ['Diabetes', 'accent', [30.7, 31, 31.5, 32.2, 32.7, 33.3, 34, 34.6, 35.3, 35.7, 35.9, 36]],
    ['Hipertensión', 'crit', [24.3, 24.3, 24.5, 24.7, 25, 25, 25.3, 24.8, 24.5, 24.5, 24, 23.4]],
    ['Otras', 'muted', [21.9, 21.6, 21.4, 20.8, 20, 19.3, 19, 18.7, 18.5, 18.5, 18.5, 18.5]],
    ['Glomerulonefritis', 'basic', [15.4, 15.3, 15, 14.7, 14.4, 14.4, 14.3, 14.3, 14.3, 14.2, 14.2, 14.4]],
    ['Enfermedad renal quística', 'clin', Array(12).fill(8.5)]
  ];
  VIZ.kl39a_neden = (el) => window.SEKIL.grafik(el, {
    baslik: 'Distribución de los diagnósticos en la lista de espera de EE. UU., 2005–2016', vb: [640, 360], vbDar: [360, 400],
    x: { min: 2004, max: 2017, ad: 'Año', adimlar: [2005, 2008, 2012, 2016] }, y: { min: 0, max: 40, ad: 'Proporción en la lista de espera (%)', adimlar: [0, 10, 20, 30, 40] },
    param: [{ id: 'y', ad: 'Año', min: 2005, max: 2016, adim: 1, deger: 2016 }],
    dikey: (p) => [{ x: p.y }],
    ek: (S, p, X, Y) => SER.map(([ad, r, v], k) => {
      const P = v.map((d, i) => [X(2005 + i), Y(d)]), i = p.y - 2005, sol = p.y > 2010;
      return (k === 0 ? yol(cz(P) + `L${N(X(2016))} ${N(Y(v[0]))}L${N(X(2005))} ${N(Y(v[0]))}Z`, { dolgu: AC, op: 0.16 }) : '') + S.cizgi(P, { renk: r, w: k ? 2.6 : 4.2 }) + P.map((q) => S.daire(q[0], q[1], k ? 2.4 : 3.2, { dolgu: r, renk: 'paper', w: 1 })).join('')
        + S.daire(P[i][0], P[i][1], 6, { dolgu: r, renk: 'paper', w: 2 }) + S.t(P[i][0] + (sol ? -9 : 9), P[i][1] + (k === 1 ? -10 : 18), `≈${String(v[i]).replace('.', ',')}`, { a: sol ? 'end' : 'start', c: 'b k', renk: r })
        + S.t(sol ? X(2005) : X(2016), Y(sol ? v[0] : v[11]) + (sol && k === 2 ? 18 : !sol && k === 1 ? -26 : k ? -9 : -14), ad, { a: sol ? 'start' : 'end', c: 'b k', renk: r });
    }).join(''),
    okuma: (p) => (p.y === 2016 ? `<b>2016:</b> en el 36% de los candidatos la causa es la diabetes ${K8(403)}.` : `<b>${p.y}:</b> la diabetes representa aproximadamente el ${String(SER[0][2][p.y - 2005]).replace('.', ',')}% de la lista. El área sombreada es el aumento posterior a 2005 ${K8(403)}.`)
  });

  /* ---------- 2 · pulmoner hipertansiyon ---------- */
  const kalp = (hip, b) => {
    const k = 1 - 0.05 * b, ic = (d, cx, cy, s) => `<g transform="translate(${cx} ${cy}) scale(${Math.round(s * 1000) / 1000}) translate(${-cx} ${-cy})">${d}</g>`;
    let s = yol('M-70 -22 C-88 -60 -66 -88 -38 -86 C-14 -84 -6 -58 -8 -22 Z', { dolgu: mix(BA, 55, PA), renk: koyu(KAS, 60), w: 5 }) + yol('M12 -22 C6 -58 18 -84 44 -84 C74 -84 84 -56 72 -22 Z', { dolgu: mix(CR, 55, PA), renk: koyu(KAS, 60), w: 5 });
    s += yol(`M-76 -22 C-${N(80 + 8 * hip)} 30 -${N(52 + 8 * hip)} 86 14 110 C64 90 90 30 78 -22 Z`, { dolgu: KAS, renk: koyu(KAS, 60), w: 2.4 });
    s += ic(yol('M-66 -22 L-8 -22 C-6 16 0 56 10 86 C-30 72 -62 30 -66 -22 Z', { dolgu: mix(BA, 62, PA), renk: koyu(BA, 60), w: 1.6 }), -22, -22, k * (1 - 0.2 * hip));
    s += ic(yol('M14 -22 L62 -22 C67 22 48 60 28 76 C13 52 11 16 14 -22 Z', { dolgu: mix(CR, 62, PA), renk: koyu(CR, 60), w: 1.6 }), 38, -22, k);
    const a = 9 * (1 - b);
    return s + yol(`M-64 -22Q-52 ${N(-18 + a)} -42 ${N(-20 + a * 1.4)}M-10 -22Q-20 ${N(-18 + a)} -30 ${N(-20 + a * 1.4)}M16 -22Q24 ${N(-18 + a)} 34 ${N(-20 + a * 1.4)}M62 -22Q54 ${N(-18 + a)} 44 ${N(-20 + a * 1.4)}`, { renk: PA, w: 3 }) + yol('M-40 60 C-30 52 -20 52 -8 60 M34 50 C40 42 44 40 52 40', { renk: koyu(KAS, 60), w: 1.6, op: 0.4 });
  };
  const AKC = 'M0 -74 C16 -98 52 -70 66 -14 C80 40 82 78 66 86 C40 84 14 74 0 54 C-8 38 8 26 4 4 C-2 -22 -12 -50 0 -74 Z';
  const PHT = {
    g: { H: [265, 235], ao: [[283, 222], [276, 180], [255, 135], [205, 107], [145, 122], [95, 175], [62, 245], [50, 300]], vn: [[118, 345], [160, 342], [178, 300], [178, 235], [190, 195], [214, 183]], pa: [[249, 222], [258, 178], [285, 138], [340, 118], [400, 125], [450, 145]], pv: [[462, 205], [400, 210], [350, 196], [316, 184]], ac: [445, 160, 1.15], dk: [0, 0], mn: [372, 119], ln: [565, 330, 58], bas: [500, 215] },
    d: { H: [152, 205], ao: [[168, 192], [160, 150], [140, 110], [100, 88], [52, 104], [26, 170], [28, 270], [38, 362]], vn: [[106, 407], [142, 394], [130, 342], [84, 298], [58, 225], [72, 170], [102, 153]], pa: [[136, 192], [144, 150], [168, 116], [210, 102], [250, 110], [290, 130]], pv: [[292, 182], [256, 186], [222, 170], [196, 156]], ac: [280, 140, 0.95], dk: [-12, 62], mn: [226, 104], ln: [285, 365, 55], bas: [318, 190] }
  };
  VIZ.kl39a_pht = (el) => sahnem(el, {
    baslik: 'Efecto del flujo de la fístula y de la uremia sobre la presión de la arteria pulmonar', vb: [640, 420], vbDar: [360, 520], hareket: true,
    secenek: { id: 'n', ad: 'Periodo', liste: [{ d: 'once', ad: 'Periodo de diálisis' }, { d: 'después', ad: 'Tras el trasplante' }] },
    anahtar: [{ id: 'u', ad: 'Uremia', deger: true }],
    secildi: (p) => { p.u = p.n === 'once'; },
    param: [{ id: 'fi', ad: 'Flujo fistular', min: 0, max: 100, adim: 5, deger: 60, yaz: (v) => (v < 5 ? 'ausente' : v < 40 ? 'baja' : v < 75 ? 'moderada' : 'alto') }],
    hedef: (p) => ({ a: p.fi / 100, u: p.u ? 1 : 0, b: 0.16 + 0.36 * (p.fi / 100) + (p.u ? 0.4 : 0) }),
    hiz: (q) => ({ s: 0.14 + 0.24 * q.a, v: 0.1 + 0.6 * q.a, k: 0.12, n: 1 + 0.35 * q.a }),
    ciz: (S, f, p, q) => {
      const D = S.dar ? PHT.d : PHT.g, [hx, hy] = D.H, [dx, dy] = D.dk, o = (a) => a.map(([x, y]) => [x + dx, y + dy]);
      const b = Math.max(0, Math.sin(f.n * 6.28)), n = Math.round(4 + 5 * q.a), paw = 13 + 8 * q.b;
      let s = yol(`M${26 + dx} ${262 + dy}C${60 + dx} ${250 + dy} ${120 + dx} ${250 + dy} ${146 + dx} ${264 + dy}C${162 + dx} ${300 + dy} ${160 + dx} ${370 + dy} ${140 + dx} ${396 + dy}C${100 + dx} ${406 + dy} ${50 + dx} ${406 + dy} ${24 + dx} ${394 + dy}C${12 + dx} ${350 + dy} ${12 + dx} ${300 + dy} ${26 + dx} ${262 + dy}Z`, { dolgu: mix(WA, 14, CH), renk: mix(WA, 34, MU), w: 2 });
      for (let i = 0; i < 5; i++) { const y = 338 + i * 9; s += yol(cz(egri(o([[52, 330], [66, y], [84, y + (i % 2 ? 4 : -4)], [102, y], [116, 344]]))), { renk: `color-mix(in srgb, ${CR} 50%, ${BA})`, w: 1.7, op: 0.8 }); }
      s += boru(o([[50, 296], [51, 316], [54, 336]]), 10, CR) + boru(o([[112, 352], [117, 342], [124, 340]]), 11, BA);
      if (q.a > 0.02) s += boru(o([[50, 304], [72, 298], [98, 308], [118, 338]]), 3 + 13 * q.a, mix(CR, 60, BA)) + akan(S, o([[50, 304], [72, 298], [98, 308], [118, 338]]), f.v, { n: 4, r: 1.8 + 1.7 * q.a });
      s += boru(D.ao, 17, CR) + akan(S, D.ao, f.s, { n: n + 2 }) + boru(D.vn, 14 + 5 * q.a, BA) + akan(S, D.vn, f.s * 1.25, { n });
      const A = yer(...D.ac);
      s += boru(D.pv, 12, CR) + akan(S, D.pv, f.s * 1.2, { n: 4 }) + A.g(yol(AKC, { dolgu: mix(CR, 17, CH), renk: mix(CR, 44, MU), w: 2.4 }) + yol('M2 30 C24 22 48 -8 64 -18', { renk: mix(CR, 44, MU), w: 1.6, op: 0.7 }) + yol('M6 6 C24 0 34 -18 36 -44 M14 2 C32 4 48 10 58 4 M8 10 C26 20 40 38 52 64 M30 24 C34 38 30 50 28 62 M30 -14 C40 -18 46 -26 50 -36', { renk: mix(BA, 70, PA), w: 3.4 - 1.5 * q.u }));
      s += yer(hx, hy).g(kalp(0, b));
      s += boru(D.pa, paw, BA) + akan(S, D.pa, f.s * 1.1, { n });
      const [mx, my] = D.mn, mh = my - 22;
      s += dik(mx - 7, 14, 14, mh, { dolgu: PA, renk: MU, w: 2, r: 7 }) + dik(mx - 4.5, 14 + mh - (mh - 8) * q.b, 9, (mh - 8) * q.b, { dolgu: mix(q.b > 0.6 ? CR : BA, 82, PA), r: 3 });
      for (let i = 1; i < 6; i++) s += yol(`M${mx + 7} ${N(14 + (mh * i) / 6)}h5`, { renk: MU, w: 1.2 });
      s += S.t(mx + 17, 27, 'Presión pulmonar', { c: 'b k' });
      const [lx, ly, lr] = D.ln, kal = 9 + 9 * q.u, lum = 27 - 14 * q.u;
      s += yol(`M${D.bas[0]} ${D.bas[1]}L${lx - lr * 0.5} ${ly - lr * 0.86}M${D.bas[0]} ${D.bas[1]}L${lx + lr * 0.5} ${ly - lr * 0.86}`, { renk: MU, w: 1.3, kesik: '4 4' }) + dai(lx, ly, lr, { dolgu: mix(CR, 8, CH), renk: MU, w: 2.4 });
      s += dai(lx, ly, lum + kal + 5, { dolgu: mix(MU, 24, PA), renk: MU, w: 1 }) + dai(lx, ly, lum + kal, { dolgu: KAS, renk: koyu(KAS, 58), w: 1.6 });
      for (let i = 0; i < 12; i++) { const a = i * 0.5236, r = lum + kal / 2; s += `<ellipse cx="${N(lx + r * Math.cos(a))}" cy="${N(ly + r * Math.sin(a))}" rx="${N(4 + 2 * q.u)}" ry="1.8" transform="rotate(${N(i * 30 + 90)} ${N(lx + r * Math.cos(a))} ${N(ly + r * Math.sin(a))})" style="fill:${koyu(KAS, 55)};opacity:.7"/>`; }
      s += dai(lx, ly, lum, { dolgu: mix(BA, 62, PA), renk: koyu(BA, 60), w: 2 });
      for (let i = 0; i < 5; i++) { const a = i * 1.257 + f.k * 4, r = lum * 0.55; s += `<ellipse cx="${N(lx + r * Math.cos(a))}" cy="${N(ly + r * Math.sin(a))}" rx="${N(lum * 0.2)}" ry="${N(lum * 0.13)}" style="fill:${PA};opacity:.75"/>`; }
      s += S.t(lx, ly + lr + 18, 'Sección de la arteriola', { a: 'middle', c: 'b k' }) + S.t(S.dar ? 50 : 80, S.dar ? 349 : 284, 'Fístula AV', { c: 'b k' }) + S.t(84 + dx, 394 + dy, 'Lecho capilar', { a: 'middle', c: 'k' });
      if (S.dar) s += S.t(hx - 14, hy + 130, 'Ventrículo derecho', { c: 'b k' }) + yol(`M${hx - 30} ${hy + 30}L${hx - 4} ${hy + 116}`, { renk: INK, w: 1.2, op: 0.65 }) + dai(hx - 30, hy + 30, 2.6, { dolgu: INK }) + S.t(180, 486, ['Hipertensión pulmonar oculta:', 'hasta el 40% de los pacientes en diálisis'], { a: 'middle', c: 'k m' });
      else s += et(S, hx - 30, hy + 34, hx - 62, hy + 128, 'Ventrículo derecho', { a: 'middle', alt: true }) + et(S, 318, 124, 300, 84, 'Arteria pulmonar', { a: 'middle' }) + S.t(390, 376, ['Hipertensión pulmonar oculta:', 'hasta el 40% de los pacientes en diálisis'], { a: 'middle', c: 'k m' });
      return s;
    },
    metin: (p) => p.n === 'después' && !p.u ? `<b>Tras el trasplante.</b> En el esquema se elimina el estrechamiento causado por la uremia; la hipertensión pulmonar puede remitir tras el trasplante ${K8(405)}.`
      : p.u && p.fi >= 5 ? `<b>Fístula + uremia.</b> La uremia estrecha la arteriola pulmonar y la fístula aumenta el gasto cardiaco. Ambos efectos se suman ${K8(405)}.`
        : p.u ? `<b>Uremia.</b> Aunque el flujo no aumente, la arteriola pulmonar se estrecha y la presión sube ${K8(405)}.`
          : p.fi >= 5 ? `<b>Fístula.</b> La sangre evita el lecho capilar, aumenta el gasto cardiaco y llega más flujo al lecho vascular pulmonar ${K8(405)}.` : `Sin fístula ni uremia: el flujo y el calibre de la arteriola son normales. Pruebe el deslizador y el botón ${K8(405)}.`
  });

  /* ---------- 3 · tarama algoritması ---------- */
  const RISK = [['kv', 'Enfermedad cardiovascular'], ['dm', 'Diabetes', 1], ['dy', 'Diálisis >1 año', 1], ['ya', 'Edad &gt;60'], ['tu', 'Tabaquismo'], ['lv', 'Hipertrofia del ventrículo izquierdo'], ['li', 'Dislipidemia'], ['ht', 'Hipertensión', 1]];
  const say = (p) => RISK.filter((r) => p[r[0]]).length;
  VIZ.kl39a_tarama = (el) => sahnem(el, {
    baslik: 'Decisión sobre la prueba de isquemia en dos guías', vb: [640, 400], vbDar: [360, 662], anahtarAd: 'Factores de riesgo',
    secenek: { id: 'm', ad: 'Capacidad funcional', deger: 'orta', liste: [{ d: 'az', ad: '&lt;4 MET / desconocida' }, { d: 'orta', ad: '4–10 MET' }, { d: 'cok', ad: '&gt;10 MET' }] },
    anahtar: RISK.map((r) => ({ id: r[0], ad: r[1].replace('>', '&gt;'), deger: !!r[2] })),
    ciz: (S, f, p) => {
      const n = say(p), met = p.m !== 'az', r3 = n >= 3, cel = met && r3, sonuc = !r3 ? 'Menos de tres factores' : cel ? 'Decisiones distintas' : 'Ambas permiten la prueba';
      const bas = (x, y, a, b, c) => S.t(x, y, a, { a: 'middle', c: 'b', renk: c }) + S.t(x, y + 18, b, { a: 'middle', c: 'k m' });
      const elmas = (x, y, c, ic) => yol(`M${x} ${y - 66}L${x + 116} ${y}L${x} ${y + 66}L${x - 116} ${y}Z`, { dolgu: mix(c, 12, PA), renk: c, w: 2.4 }) + ic;
      const dal = (x, y, yon, ad, on, c) => { const X = x + yon * 80; return opak(on ? 1 : 0.32, S.ok([[x + yon * 58, y + 33], [X, y + 33], [X, y + 92]], { renk: on ? c : 'muted', w: on ? 4 : 2 }) + S.t(X + yon * 8, y + 58, ad, { a: yon < 0 ? 'end' : 'start', c: 'b k' })); };
      const son = (x, y, sat, on, c, sim) => opak(on ? 1 : 0.34, dik(x - 74, y, 148, 88, { dolgu: on ? mix(c, 18, PA) : PA, renk: on ? c : MU, w: on ? 3 : 1.4, r: 12 }) + sim(x, y + 21, c) + S.t(x, y + 53, sat, { a: 'middle', c: 'b k' }));
      const ekg = (x, y, c) => yol(`M${x - 34} ${y}h14l4 -5l4 5h4l3 4l5 -18l5 22l3 -8h5q5 -9 10 0h13`, { renk: c, w: 2.2 });
      const gec = (x, y, c) => yol(`M${x - 11} ${y}l8 8l15 -17`, { renk: c, w: 4 });
      const L = S.dar ? { a: [180, 118], b: [180, 434] } : { a: [160, 118], b: [480, 118] };
      const [ax, ay] = L.a, [bx, by] = L.b;
      let s = bas(ax, ay - 98, '2014 ACC/AHA', 'cirugía no cardiaca', 'basic') + bas(bx, by - 98, '2012 AHA/ACC', 'candidato a trasplante', 'clin');
      const pos = { az: -44, orta: 8, cok: 48 }[p.m];
      s += elmas(ax, ay, BA, S.t(ax, ay - 16, ['Capacidad', '¿≥4 MET?'], { a: 'middle', c: 'b k' }) + dik(ax - 58, ay + 18, 116, 8, { dolgu: mix(MU, 24, PA), r: 4 }) + dik(ax - 24, ay + 18, 82, 8, { dolgu: mix(OK, 60, PA), r: 4 }) + yol(`M${ax - 24} ${ay + 13}v18`, { renk: INK, w: 1.6 }) + dai(ax + pos, ay + 22, 7, { dolgu: BA, renk: PA, w: 2 }));
      let nk = ''; for (let i = 0; i < 8; i++) nk += dai(bx - 49 + i * 14, by + 22, 5, { dolgu: i < n ? CL : 'none', renk: i < 3 ? CL : MU, w: 1.8 });
      s += elmas(bx, by, CL, S.t(bx, by - 16, ['Factores de riesgo', `¿≥3? ${n}/8`], { a: 'middle', c: 'b k' }) + nk + yol(`M${bx - 14} ${by + 12}v20`, { renk: INK, w: 1.6 }));
      s += dal(ax, ay, -1, 'No', !met, 'basic') + dal(ax, ay, 1, 'Sí', met, 'basic') + son(ax - 80, ay + 98, ['Valorar prueba', 'de isquemia'], !met, BA, ekg) + son(ax + 80, ay + 98, ['No se recomienda', 'otra prueba'], met, BA, gec);
      s += dal(bx, by, -1, 'Sí', r3, 'clin') + dal(bx, by, 1, 'No', !r3, 'clin') + son(bx - 80, by + 98, ['Valorar prueba', 'no invasiva'], r3, CL, ekg) + son(bx + 80, by + 98, ['Evaluar', 'por pasos'], !r3, CL, gec);
      if (S.dar) { s += S.t(180, 648, sonuc, { a: 'middle', c: 'b', renk: !r3 ? 'muted' : cel ? 'warn' : 'ok' }); } else {
        const x1 = ax + (met ? 80 : -80), x2 = bx + (r3 ? -80 : 80), c = !r3 ? MU : cel ? WA : OK;
        s += yol(`M${x1} 308V344H${x2}V308`, { renk: c, w: 4, kesik: cel ? '9 8' : '' }) + dik(320 - 104, 329, 208, 32, { dolgu: PA, renk: c, w: 2.4, r: 16 }) + S.t(320, 350, sonuc, { a: 'middle', c: 'b k', renk: !r3 ? 'muted' : cel ? 'warn' : 'ok' });
      }
      return s;
    },
    metin: (p) => { const n = say(p), met = p.m !== 'az', r3 = n >= 3;
      return met && r3 ? `<b>Criterios distintos.</b> La guía general omite la prueba y la declaración sobre trasplante la sugiere: en la ERT los MET pueden no reflejar de forma fiable el riesgo cardiovascular ${K8(405)}.`
        : !met && !r3 ? `<b>Criterios distintos.</b> Capacidad baja o desconocida: la guía general sugiere la prueba de isquemia. El umbral de tres factores de la declaración sobre trasplante, en cambio, no se alcanza (${n}/8) ${K8(405)}.`
          : !met ? `<b>Concordancia.</b> Capacidad baja o desconocida y ${n} factores de riesgo: ambas vías sugieren la prueba no invasiva ${K8(405)}.`
            : `<b>No se alcanza el umbral de tres factores.</b> La capacidad es suficiente. Evalúe al candidato a trasplante por pasos con anamnesis, exploración, ECG y ecocardiografía ${K8(405)}.`; }
  });

  /* ---------- 4 · süksinilkolin ve potasyum ---------- */
  const art = (x, tepe, don) => (x <= 0 ? 0 : x < 3 ? tepe * Math.sin((x / 3) * Math.PI / 2) : x < don ? tepe * (0.5 + 0.5 * Math.cos(((x - 3) / (don - 3)) * Math.PI)) : 0);
  VIZ.kl39a_potasyum = (el) => sahnem(el, {
    baslik: 'Potasio tras la succinilcolina y elección del fármaco', vb: [640, 360], vbDar: [360, 410],
    param: [{ id: 'k', ad: 'Potasio basal', min: 3.5, max: 6.5, adim: 0.1, deger: 4.8, birim: 'mEq/L' }],
    hedef: (p) => ({ k: p.k, s: p.k >= 5.5 ? 1 : 0 }),
    ciz: (S, f, p, q) => {
      const E = eksen(S, S.dar ? [52, 16, 290, 250] : [62, 18, 350, 284], { min: 0, max: 20, ad: 'Tras la succinilcolina (min)', adimlar: [0, 5, 10, 15, 20] }, { min: 3, max: 8, ad: 'K⁺ (mEq/L)', adimlar: [3, 4, 5, 6, 7, 8] });
      const yu = q.s > 0.5, c = yu ? CR : AC, A = [], B = [];
      for (let x = 0; x <= 20.01; x += 0.4) { A.push([E.X(x), E.Y(q.k + art(x, 1, 15))]); B.push([E.X(x), E.Y(q.k + art(x, 0.5, 10))]); }
      const x0 = E.X(0), x1 = E.X(20);
      let s = dik(x0, E.Y(8), x1 - x0, E.Y(5.5) - E.Y(8), { dolgu: CR, op: 0.08, r: 0 }) + E.s + yol(cz([...A, ...[...B].reverse()]) + 'Z', { dolgu: c, op: 0.28 }) + yol(cz(A), { renk: c, w: 3 }) + yol(cz(B), { renk: c, w: 3 });
      s += yol(`M${x0} ${N(E.Y(5.5))}H${x1}`, { renk: CR, w: 2, kesik: '7 5' }) + S.t(x1 - 2, E.Y(5.5) + (q.k > 4.9 && q.k < 5.5 ? -7 : 17), 'basal 5,5', { a: 'end', c: 'b k', renk: 'crit' });
      s += S.t(E.X(5.4), E.Y(q.k + 1) - 8, `pico ${V1(p.k + 0.5)}–${V1(p.k + 1)}`, { a: 'start', c: 'b k', renk: yu ? 'crit' : 'accent' }) + dai(x0, E.Y(q.k), 6, { dolgu: c, renk: PA, w: 2 });
      /* enjektör */
      const ex = S.dar ? 50 : 452, ey = S.dar ? 356 : 170;
      const enj = (x, y, ic, ad, yok) => opak(yok ? 0.4 : 1, dik(x, y - 11, 74, 22, { dolgu: PA, renk: MU, w: 2, r: 4 }) + dik(x + 18, y - 8, 53, 16, { dolgu: ic, r: 3 }) + yol(`M${x} ${y}h-18M${x - 18} ${y - 9}v18M${x + 74} ${y}h10`, { renk: MU, w: 3 }) + yol(`M${x + 84} ${y}h18`, { renk: MU, w: 1.4 })) + (yok ? yol(`M${x - 8} ${y + 17}L${x + 84} ${y - 17}`, { renk: CR, w: 3.4 }) : '') + S.t(x + 38, y + 31, ad, { a: 'middle', c: 'b k' });
      s += enj(S.dar ? ex : ex + 22, S.dar ? ey : ey - 22, mix(WA, 60, PA), 'Succinilcolina', yu) + (yu ? enj(S.dar ? 222 : ex + 22, S.dar ? ey : ey + 44, mix(CL, 55, PA), 'Rocuronio', false) : '');
      return s;
    },
    metin: (p) => p.k < 5.5 ? `<b>Basal ${V1(p.k)} mEq/L.</b> El potasio alcanza un pico de aproximadamente ${V1(p.k + 0.5)}–${V1(p.k + 1)} mEq/L y vuelve al valor basal en 10–15 minutos. Si el valor basal es normal y no hay contraindicación, puede usarse la dosis estándar ${K8(406)}.`
      : `<b>Basal ${V1(p.k)} mEq/L.</b> La curva es hipotética. En la hiperpotasemia, sobre todo si hay cambios en el ECG, se considera aplazar la cirugía o dializar de urgencia. Alternativa a la succinilcolina: rocuronio 0,8–1,2 mg/kg IV ${K8(406)}.`
  });

  /* ---------- 5 · greft: anastomoz sırası ---------- */
  const GR = { ar: [[262, -6], [228, 88], [184, 200], [142, 350]], vn: [[302, -6], [266, 96], [220, 212], [178, 350]], ra: [[104, 138], [140, 124], [172, 132], [206, 148]], rv: [[104, 160], [140, 176], [190, 186], [230, 186]], ur: [[94, 178], [98, 224], [142, 262], [204, 272], [262, 276]] };
  const gp = (p) => { const e = sin(p.bas / 100 + (p.vol ? 0.28 : 0) + (p.hac ? 0.28 : 0) + (p.vaz ? 0.22 : 0), 0, 1); return { e, q: e * (p.vaz ? 0.4 : 1) }; };
  VIZ.kl39a_greft = (el) => sahnem(el, {
    baslik: 'Injerto renal: vena, arteria, apertura del clamp y anastomosis ureteral', vb: [640, 380], vbDar: [360, 560], hareket: true, anahtarAd: 'Intervenciones',
    secenek: { id: 'a', ad: 'Fase', deger: 'k', liste: [{ d: 'v', ad: '1 Vena' }, { d: 'r', ad: '2 Arteria' }, { d: 'k', ad: '3 Clamp abierto' }, { d: 'u', ad: '4 Uréter' }] },
    anahtar: [{ id: 'vol', ad: 'Reducir volátil' }, { id: 'hac', ad: 'Dar volumen' }, { id: 'vaz', ad: 'Vasopresor adrenérgico' }],
    param: [{ id: 'bas', ad: 'Presión arterial inicial', min: 10, max: 100, adim: 5, deger: 85, yaz: (v) => (v < 50 ? 'baja' : v < 70 ? 'límite' : 'suficiente') }],
    hedef: (p) => { const g = gp(p), ac = p.a === 'k' || p.a === 'u' ? 1 : 0; return { e: g.e, u: ac * g.q, m: ac * sin((0.5 - g.q) * 2.4, 0, 1), ac, kv: p.a === 'v' || p.a === 'r' ? 1 : 0, ka: p.a === 'r' ? 1 : 0, ra: p.a === 'v' ? 0 : 1, ur: p.a === 'u' ? 1 : 0, id: p.a === 'u' ? 0.15 + 0.5 * g.q : 0.12, vz: p.vaz ? 1 : 0, h: p.hac ? 1 : 0 }; },
    hiz: (q) => ({ ar: 0.3 * (1 - q.ka) * (0.3 + 0.7 * q.e), vn: 0.2 * (1 - q.kv), g: 0.5 * q.u, d: 0.4 + 0.9 * q.h, i: 0.6 * q.u, n: 1.1 }),
    ciz: (S, f, p, q) => {
      const k = S.dar ? 0.97 : 1.02, Z = yer(S.dar ? -2 : 4, S.dar ? 10 : 8, k), PT = (x, y) => Z.p(x, y), solR = mix(MU, 34, PA), rw = 12 - 6 * q.vz;
      let ic = boru(GR.vn, 21, BA) + akan(S, GR.vn, f.vn, { n: 8, ters: true }) + boru(GR.ar, 18, CR) + akan(S, GR.ar, f.ar, { n: 8 });
      /* renal damarlar: dikilmeden önce ucu serbest */
      const raP = GR.ra.map(([x, y]) => [x - (1 - q.ra) * (x - 104) * 0.28, y - (1 - q.ra) * 14]);
      ic += yol(cz(egri(GR.ur.map(([x, y], i) => [x - (1 - q.ur) * i * 27, y + (1 - q.ur) * i * 5]))), { renk: koyu(WA, 50), w: 8.5 }) + yol(cz(egri(GR.ur.map(([x, y], i) => [x - (1 - q.ur) * i * 27, y + (1 - q.ur) * i * 5]))), { renk: q.ur > 0.5 ? IDRAR : mix(WA, 20, PA), w: 5 });
      if (q.ur > 0.8) ic += akan(S, GR.ur, f.i, { n: 5, r: 2.4, renk: koyu(WA, 72), q: q.u });
      ic += boru(raP, rw, q.ac > 0.5 ? CR : solR) + akan(S, raP, f.g, { ters: true, n: 5, r: 2.2 + 1.2 * q.u, q: q.u, duz: false });
      ic += boru(GR.rv, 15, q.ac > 0.5 ? mix(BA, 100, BA) : solR) + akan(S, GR.rv, f.g, { n: 5, r: 2.4 + q.u, q: q.u });
      const B = yer(76, 148, 1.15); ic += B.g(bobrek(0.06 + 0.94 * q.u, q.m));
      ic += dikis([[226, 178, 0], [230, 186, 0], [226, 194, 0]]); if (q.ra > 0.6) ic += dikis([[203, 139, 70], [206, 147, 70], [203, 155, 70]]);
      if (q.kv > 0.4) ic += opak(q.kv, klemp(258, 120, 22, 17) + klemp(205, 252, 20, 17));
      if (q.ka > 0.4) ic += opak(q.ka, klemp(236, 66, 202, 15) + klemp(166, 252, 200, 15));
      const M = yer(304, 286, 0.95); ic += M.g(mesane('gm' + (S.dar ? 'd' : 'g'), 0.25 + 0.4 * q.ur)); if (q.ur > 0.8) ic += dikis([[261, 270, 0], [262, 280, 0]]);
      let s = Z.g(ic), ps = [];
      /* kateter ve torba */
      const mb = PT(304, 330), T = S.dar ? [300, 452] : [440, 262];
      const kat = S.dar ? [mb, [mb[0], 385], [302, 415], [T[0], T[1]]] : [mb, [mb[0] + 4, 372], [370, 374], [392, 250], [T[0] - 12, 244], [T[0], T[1]]];
      s += boru(kat, 4.5, WA, { ici: IDRAR, duvar: koyu(WA, 52), et: 3 }) + (q.ur > 0.8 ? akan(S, kat, f.i, { n: 4, r: 2.2, renk: koyu(WA, 72), q: q.u }) : '') + torba(T[0], T[1], q.id);
      /* arter izi */
      const X = S.dar ? 12 : 436, Y = S.dar ? 378 : 16, W = S.dar ? 190 : 192, H = 86;
      s += dik(X, Y, W, H, { dolgu: mix(INK, 14, PA), renk: MU, w: 2.4, r: 12 }) + dik(X + 7, Y + 7, W - 14, H - 14, { dolgu: '#10181c', r: 7 });
      for (let x = 0; x <= W - 24; x += 2) { const u = ((x / 40 + f.n) % 1 + 1) % 1, pul = u < 0.16 ? u / 0.16 : u < 0.4 ? 1 - (u - 0.16) * 1.9 : u < 0.46 ? 0.54 + (u - 0.4) * 1.6 : Math.max(0, 0.64 - (u - 0.46) * 1.2); ps.push([X + 12 + x, Y + H - 16 - 40 * (q.e * 0.78) - pul * (5 + 15 * q.e)]); }
      s += yol(cz(ps), { renk: q.e < 0.45 ? '#ff9d8c' : '#f2c4bb', w: 2.2 }) + S.t(X + 2, Y + H + 18, 'Curva de PA', { c: 'b k' });
      const SX = S.dar ? 40 : 566, SY = S.dar ? 0 : 152;
      if (!S.dar) {
        s += serum(S, SX, SY, f.d, 1) + boru([ [SX, SY + 88], [SX, 290], [SX - 8, 330], [SX - 8, 372] ], 3, BA, { ici: SERUM, et: 2.4 }) + S.t(SX + 24, SY + 34, p.hac ? ['Volumen', 'extra'] : 'volumen', { c: 'k' });
        if (p.a === 'r') s += yol(`M${SX + 4} 296l10 0`, { renk: CL, w: 3 }) + dai(SX, 296, 5, { dolgu: CL }) + S.t(SX + 12, 288, ['furosemida', '+ manitol'], { c: 'b k', renk: 'clin', lh: 28 });
      } else if (p.a === 'r') s += S.rozet(107, 512, 'furosemida + manitol', { dolgu: 'clin-soft', renk: 'clin' });
      const e = (x, y, tx, ty, y2, o) => { const a = PT(x, y), b = PT(tx, ty); return et(S, a[0], a[1], b[0], b[1], y2, o); };
      s += e(54, 120, 44, 62, 'Injerto', { a: 'middle' }) + e(q.ra > 0.5 ? 150 : 130, q.ra > 0.5 ? 125 : 110, 140, 78, 'Arteria renal', { a: 'middle' }) + e(152, 181, 139, 197, 'Vena renal', { a: 'middle', alt: true }) + e(247, 36, 206, 22, S.dar ? 'Arteria ilíaca' : 'Arteria ilíaca externa', { a: 'end' }) + e(285, 50, 318, 62, S.dar ? 'Vena ilíaca' : 'Vena ilíaca', { }) + (S.dar ? '' : S.t(PT(323, 62)[0], PT(0, 62)[1] + 21, 'externa', { c: 'b k' }))
        + e(q.ur > 0.5 ? 98 : 71, q.ur > 0.5 ? 224 : 229, 52, 256, 'Uréter', { a: 'middle', alt: true }) + S.t(PT(304, 0)[0], PT(0, 240)[1] - 4, 'Vejiga', { a: 'middle', c: 'b k' });
      if (q.kv > 0.6) s += S.t(PT(292, 0)[0], PT(0, 160)[1], 'Clamp', { c: 'b k' });
      return s;
    },
    metin: (p) => { const g = gp(p);
      if (p.a === 'v') return `<b>1 · Vena.</b> Primero se clampa la vena ilíaca externa y se realiza una anastomosis terminolateral de la vena renal; el injerto aún no tiene sangre ${K8(407)}.`;
      if (p.a === 'r') return `<b>2 · Arteria.</b> Después se clampa la arteria ilíaca externa y se realiza una anastomosis terminolateral de la arteria renal. K8 describe el uso de furosemida y manitol antes de la reperfusión ${K8(407)}.`;
      if (p.vaz) return `<b>Vasopresor adrenérgico.</b> Aunque la presión suba, en el esquema la arteria renal se estrecha y el flujo del injerto puede no mejorar; por la vasoconstricción renal suele evitarse ${K8(408)}.`;
      if (g.q < 0.5) return `<b>Hipotensión.</b> El injerto se perfunde poco: el daño isquémico se acelera y se favorece la trombosis. Primero reduzca la dosis del anestésico volátil y administre volumen ${K8(408)}.`;
      return p.a === 'u' ? `<b>4 · Uréter.</b> El uréter se sutura a la vejiga; la vejiga se llena con suero salino con antibiótico mediante una sonda Foley de tres vías ${K8(408)}.` : `<b>3 · Clamp abierto.</b> Una presión suficiente llena el injerto. Baje la presión y pruebe las intervenciones ${K8('407–408')}.`; }
  });

  /* ---------- 6 · idrar azaldı ---------- */
  const TUB = [[12, -12], [34, -22], [46, -6], [28, 4], [42, 18], [58, 6], [60, -22], [44, -44], [66, -56], [78, -30], [76, 10], [72, 52], [60, 66], [48, 52], [50, 30]];
  const nefron = (S, f, q) => {
    const c = mix(WA, 26, PA);
    let s = boru([[-84, -42], [-58, -38], [-36, -26]], 4 + 8 * q.ar, CR) + akan(S, [[-84, -42], [-58, -38], [-36, -26]], f.a, { n: 3, r: 2.2, q: q.ar }) + boru([[-84, 4], [-60, 0], [-38, -10]], 3 + 5 * q.ar, mix(CR, 80, BA));
    s += boru(TUB, 13, WA, { ici: c, duvar: koyu(mix(CR, 35, WA), 62), et: 6 });
    const d = egri(TUB); for (let i = 3; i < d.length - 2; i += 3) { const a = d[i - 1], b = d[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; [-1, 1].forEach((z, j) => { if (q.hs > 0.5 && (i + j) % 5 < 2) return; s += dai(d[i][0] + (z * dy * 6.6) / l, d[i][1] - (z * dx * 6.6) / l, 1.7, { dolgu: koyu(mix(CR, 40, WA), 60) }); }); }
    s += boru([[50, 30], [34, 44], [24, 66], [20, 92]], 15, WA, { ici: c, duvar: koyu(mix(CR, 35, WA), 62) });
    s += dai(-14, -16, 29, { dolgu: c, renk: koyu(mix(CR, 35, WA), 62), w: 3.4 });
    const g = mix(CR, 12 + 66 * q.ar, mix(MU, 40, PA));
    for (let i = 0; i < 9; i++) { const a = i * 0.698, x = -16 + 11 * Math.cos(a), y = -16 + 11 * Math.sin(a); s += dai(x, y, 8.4, { dolgu: g, renk: koyu(g, 60), w: 1.6 }); } s += dai(-16, -16, 7, { dolgu: g, renk: koyu(g, 60), w: 1.6 });
    return s + akan(S, [...TUB, [34, 44], [24, 66], [20, 92]], f.i * 0.5, { n: 9, r: 2.3, renk: koyu(WA, 72), q: q.sz });
  };
  const IDL = {
    g: { L: [112, 136, 98], B: [318, 128, 1.75], ar: [[500, 70], [455, 82], [405, 108], [352, 118]], ve: [[500, 122], [455, 126], [405, 130], [354, 130]], M: [430, 306, 0.95], T: [570, 270] },
    d: { L: [92, 108, 84], B: [248, 116, 1.25], ar: [[364, 62], [332, 72], [302, 96], [272, 108]], ve: [[364, 106], [332, 110], [302, 116], [274, 118]], M: [262, 306, 0.95], T: [90, 330] }
  };
  const IDH = { iyi: { ar: 1, sz: 1, ur: 1, mo: 0, hs: 0, pi: 0, ge: 0, kb: 1 }, pre: { ar: 0.22, sz: 0.14, ur: 0.14, mo: 0.25, hs: 0, pi: 0, ge: 0, kb: 0.35 }, tub: { ar: 0.95, sz: 0.12, ur: 0.12, mo: 0, hs: 1, pi: 0, ge: 0, kb: 0.85 }, dam: { ar: 0.02, sz: 0, ur: 0, mo: 1, hs: 0, pi: 1, ge: 0, kb: 0.05 }, ure: { ar: 0.9, sz: 0.5, ur: 0, mo: 0, hs: 0, pi: 0, ge: 1, kb: 0.85 } };
  VIZ.kl39a_idrar = (el) => sahnem(el, {
    baslik: 'El injerto no produce orina: dónde se interrumpe el flujo', vb: [640, 390], vbDar: [360, 470], hareket: true, anahtarAd: 'Intervención',
    secenek: { id: 'd', ad: 'Situación', liste: [{ d: 'iyi', ad: 'Injerto sano' }, { d: 'pre', ad: 'Prerrenal' }, { d: 'tub', ad: 'Lesión tubular' }, { d: 'dam', ad: 'Trombosis vascular' }, { d: 'ure', ad: 'Problema ureteral' }] },
    anahtar: [{ id: 'hac', ad: 'Dar volumen' }], secildi: (p) => { p.hac = false; },
    hedef: (p) => { const h = { ...IDH[p.d] }; if (p.d === 'pre' && p.hac) Object.assign(h, IDH.iyi); h.tb = 0.08 + 0.72 * h.ur; return h; },
    hiz: (q) => ({ a: 0.45 * q.ar, i: 0.4 * Math.max(q.ur, q.sz * 0.6), u: 0.45 * q.ur, s: 0.5 * q.ge }),
    ciz: (S, f, p, q) => {
      const L = S.dar ? IDL.d : IDL.g, B = yer(...L.B), [mx, my, mk] = L.M, M = yer(mx, my, mk), up = B.p(33, 30), ug = M.p(-30, -30), uw = 7;
      const ur = [up, [up[0] + 4, up[1] + 26], [ug[0] - (S.dar ? 12 : 6), (up[1] + ug[1]) / 2 + 12], [ug[0], ug[1]]];
      let s = boru(L.ve, 13, BA) + akan(S, L.ve, f.a, { ters: true, n: 4, q: q.ar }) + boru(L.ar, 6 + 8 * Math.max(q.ar, q.pi), CR) + akan(S, L.ar, f.a, { n: 4, r: 3, q: q.ar });
      if (q.pi > 0.3) { const a = S.boyunca(egri(L.ar), 0.45); s += pihti(a[0], a[1], 17, 6, -24); }
      s += M.g(mesane('im' + (S.dar ? 'd' : 'g'), 0.12 + 0.5 * q.ur)) + boru(ur, uw, WA, { ici: IDRAR, duvar: koyu(WA, 52) }) + akan(S, ur, f.u, { n: 5, r: 2.6, renk: koyu(WA, 72), q: q.ur });
      s += B.g(kesit(q.kb, q.mo, 0)) + dikis([[ug[0] - 4, ug[1], 0], [ug[0] + 5, ug[1] + 1, 0]]);
      if (q.ge > 0.3) s += dai(ug[0], ug[1], 10, { renk: CR, dolgu: PA, w: 3 }) + yol(`M${ug[0]-5} ${ug[1]-5}l10 10m0 -10l-10 10`, { renk: CR, w: 2 });
      const mb = M.p(0, 47), kat = S.dar ? [mb, [mb[0] - 6, mb[1] + 36], [mb[0] - 60, mb[1] + 46], [150, 345], [128, 306], [L.T[0], L.T[1] - 8], [L.T[0], L.T[1]]] : [mb, [mb[0] + 12, mb[1] + 22], [mb[0] + 62, mb[1] + 8], [522, 262], [550, 248], [L.T[0], L.T[1]]];
      s += boru(kat, 4.5, WA, { ici: q.ur > 0.06 ? IDRAR : PA, duvar: koyu(WA, 52), et: 3 }) + akan(S, kat, f.u, { n: 5, r: 2.2, renk: koyu(WA, 72), q: q.ur }) + torba(L.T[0], L.T[1], q.tb);
      /* nefron büyüteci */
      const [lx, ly, lr] = L.L, kp = B.p(-28, -24);
      s += yol(`M${N(kp[0])} ${N(kp[1])}L${N(lx + lr * 0.5)} ${N(ly - lr * 0.86)}M${N(kp[0])} ${N(kp[1])}L${N(lx + lr * 0.9)} ${N(ly + lr * 0.44)}`, { renk: MU, w: 1.3, kesik: '4 4' }) + dai(kp[0], kp[1], 5, { renk: INK, w: 1.8 });
      s += `<clipPath id="kl39a-nf${S.dar ? 'd' : 'g'}"><circle cx="${lx}" cy="${ly}" r="${lr}"/></clipPath>` + dai(lx, ly, lr, { dolgu: mix(CR, 7, CH), renk: MU, w: 2.6 }) + `<g clip-path="url(#kl39a-nf${S.dar ? 'd' : 'g'})">${yer(lx, ly, lr / 92).g(nefron(S, f, q))}</g>`;
      s += S.t(lx - lr * 0.17, ly + lr * 0.32, 'Glomérulo', { a: 'middle', c: 'b k' }) + S.t(lx, ly + lr + 18, 'Túbulo y conducto colector', { a: 'middle', c: 'k' });
      const ap = S.boyunca(egri(L.ar), 0.3);
      s += S.t(S.dar ? 352 : 512, S.dar ? 40 : 66, 'Arteria renal', { a: S.dar ? 'end' : 'start', c: 'b k' }) + (S.dar ? yol(`M${N(ap[0])} ${N(ap[1])}L318 46`, { renk: INK, w: 1.2, op: 0.6 }) : S.t(512, 128, 'Vena renal', { c: 'b k' }));
      s += S.t(S.dar ? 308 : ur[2][0] + 20 + 6 * q.ge, S.dar ? 202 : ur[2][1] - 8, 'Uréter', { c: 'b k' }) + S.t(mx + 4, my - 11, 'Vejiga', { a: 'middle', c: 'b k' }) + S.t(L.T[0], L.T[1] + 106, 'Orina', { a: 'middle', c: 'b k' });
      const no = { pre: [S.dar ? 330 : 478, S.dar ? 136 : 98, 'flujo bajo'], dam: [0, 0, ''], tub: [lx, ly - lr + 4, 'daño'], ure: [ug[0] - (S.dar ? 76 : 92), ug[1] + (S.dar ? -14 : 24), 'problema técnico'] }[p.d];
      if (no && no[2] && !(p.d === 'pre' && p.hac)) s += p.d === 'pre' ? S.t(S.dar ? 352 : 512, S.dar ? 140 : 86, 'flujo reducido', { a: S.dar ? 'end' : 'start', c: 'b k', renk: 'crit' }) : S.rozet(no[0], no[1], no[2], { dolgu: 'warn-soft', renk: 'warn' });
      if (p.d === 'dam') s += S.t(S.dar ? 352 : 512, S.dar ? 140 : 86, 'coágulo', { a: S.dar ? 'end' : 'start', c: 'b k', renk: 'crit' });
      return s;
    },
    metin: (p) => ({
      iyi: `<b>Injerto sano.</b> Continúan el flujo arterial, la filtración y el paso por el uréter; la orina llega a la bolsa. Si disminuye de forma brusca, busque la causa con rapidez ${K8(408)}.`,
      pre: p.hac ? `<b>Causa prerrenal, tras administrar volumen.</b> El flujo se recuperó y la filtración y la diuresis se reanudaron ${K8(408)}.` : `<b>Prerrenal.</b> El flujo arterial es bajo y el túbulo está intacto. Realice una reanimación agresiva con volumen y, si es necesario, pase a monitorización invasiva ${K8(408)}.`,
      tub: p.hac ? `<b>Lesión tubular, tras administrar volumen.</b> El flujo arterial ya era bueno; en el esquema la diuresis no se corrige de inmediato. Siga manteniendo la presión de perfusión ${K8('407–408')}.` : `<b>Lesión tubular.</b> La hipotensión puede aumentar el daño isquémico. En el esquema, la lesión tubular se acompaña de menor diuresis. Mantenga la presión de perfusión ${K8('407–408')}.`,
      dam: `<b>Trombosis vascular.</b> El injerto pierde el aporte sanguíneo y cesa la diuresis; ${p.hac ? 'el aporte de volumen no elimina el coágulo. C' : 'c'}onstituye una complicación quirúrgica. Investigue la causa de inmediato ${K8(408)}.`,
      ure: `<b>Problema ureteral.</b> En el esquema, por un problema de la anastomosis la orina no llega a la vejiga${p.hac ? '; aportar volumen no lo resuelve' : ''}. Si la causa es posrenal, puede ser necesaria una exploración quirúrgica precoz ${K8(408)}.`
    }[p.d])
  });

  /* ---------- 7 · GFH kaybı ---------- */
  VIZ.kl39a_gfr = (el) => sahnem(el, {
    baslik: 'Pérdida de TFG tras el trasplante', vb: [640, 350], vbDar: [360, 500], hareket: true,
    param: [{ id: 'b', ad: 'TFG inicial (su propia hipótesis)', min: 50, max: 80, adim: 1, deger: 60, birim: 'mL/min' }, { id: 'y', ad: 'Tras el trasplante', min: 0, max: 20, adim: 1, deger: 10, birim: 'años' }],
    hedef: (p) => ({ b: p.b, y: p.y, o: Math.max(0, p.b - 1.9 * p.y) / 80 }), hiz: (q) => ({ d: 0.06 + 0.5 * q.o }),
    ciz: (S, f, p, q) => {
      const E = eksen(S, S.dar ? [50, 16, 292, 262] : [62, 18, 378, 276], { min: 0, max: 20, ad: 'Tras el trasplante (años)', adimlar: [0, 5, 10, 15, 20] }, { min: 0, max: 90, ad: 'TFG (mL/min)', adimlar: [0, 30, 60, 90] });
      const g = (h, x) => Math.max(0, q.b - h * x), x0 = E.X(0), x1 = E.X(20), yx = E.X(q.y), a = g(1.4, q.y), b = g(2.4, q.y);
      let s = dik(x0, E.Y(30), x1 - x0, E.Y(0) - E.Y(30), { dolgu: WA, op: 0.13, r: 0 }) + E.s + yol(cz([[x0, E.Y(q.b)], [x1, E.Y(g(1.4, 20))], [x1, E.Y(g(2.4, 20))]]) + 'Z', { dolgu: AC, op: 0.24 }) + yol(cz([[x0, E.Y(q.b)], [x1, E.Y(g(1.4, 20))]]), { renk: OK, w: 3 }) + yol(cz([[x0, E.Y(q.b)], [x1, E.Y(g(2.4, 20))]]), { renk: CR, w: 3 });
      s += yol(`M${x0} ${N(E.Y(30))}H${x1}`, { renk: WA, w: 2, kesik: '7 5' }) + S.t(x0 + 6, E.Y(30) + 18, '30 mL/min', { c: 'b k', renk: 'warn' });
      s += S.t(x1 - 2, E.Y(g(1.4, 20)) - 27, '−1,4 por año', { a: 'end', c: 'b k', renk: 'ok' }) + S.t(x1 - 2, sin(E.Y(g(2.4, 20)) + 19, 0, E.Y(0) - 6), '−2,4 por año', { a: 'end', c: 'b k', renk: 'crit' });
      s += yol(`M${N(yx)} ${E.Y(90)}V${E.Y(0)}`, { renk: MU, w: 1.6, kesik: '4 4' }) + yol(`M${N(yx)} ${N(E.Y(a))}V${N(E.Y(b))}`, { renk: INK, w: 4 }) + dai(yx, E.Y(a), 6, { dolgu: OK, renk: PA, w: 2 }) + dai(yx, E.Y(b), 6, { dolgu: CR, renk: PA, w: 2 });
      /* süzen greft */
      const B = S.dar ? yer(92, 412, 1.05) : yer(530, 112, 1.6), u = q.o, up = B.p(33, 30), yl = S.dar ? [up, [up[0] + 12, up[1] + 18], [up[0] + 60, up[1] + 22], [up[0] + 110, up[1] + 10]] : [up, [up[0] + 4, up[1] + 30], [up[0] - 6, up[1] + 70], [up[0] - 4, up[1] + 100]];
      s += boru(yl, 7, WA, { ici: IDRAR, duvar: koyu(WA, 52) }) + akan(S, yl, f.d, { n: Math.max(1, Math.round(1 + 6 * u)), r: 3, renk: koyu(WA, 72) }) + B.g(kesit(0.25 + 0.75 * u, 0, 0));
      s += S.dar ? S.t(150, 382, ['Injerto filtrante:', 'hay menos puntos al bajar la TFG'], { c: 'k' }) : S.t(508, 258, ['Injerto filtrante:', 'menos puntos', 'al bajar la TFG'], { a: 'middle', c: 'k' });
      return s;
    },
    metin: (p) => { const a = Math.max(0, p.b - 1.4 * p.y), b = Math.max(0, p.b - 2.4 * p.y);
      return `<b>Año ${p.y}:</b> en el modelo lineal, la TFG es de ${V1(b)}–${V1(a)} mL/min. ${b < 30 ? 'El extremo inferior del intervalo está por debajo de 30 mL/min. ' : ''}La creatinina puede parecer casi normal; el efecto de los fármacos de eliminación renal se prolonga ${K8(409)}.`; }
  });

  /* ---------- 8 · dört nakil türü ---------- */
  const KC = 'M34 38 C60 14 130 12 200 26 C226 34 222 50 196 62 C168 74 150 92 120 108 C90 126 50 124 36 100 C26 80 24 54 34 38 Z';
  VIZ.kl39a_turler = (el) => sahnem(el, {
    baslik: 'Ubicación en el SPK, el PAK, el PTA y el trasplante de islotes', vb: [640, 448], vbDar: [360, 590], hareket: true,
    secenek: { id: 'n', ad: 'Tipo de trasplante', liste: [{ d: 'spk', ad: 'SPK' }, { d: 'pak', ad: 'PAK' }, { d: 'pta', ad: 'PTA' }, { d: 'ada', ad: 'Islotes' }] },
    hedef: (p) => ({ pk: p.n === 'ada' ? 0 : 1, bg: p.n === 'spk' || p.n === 'pak' ? 1 : 0, dg: p.n === 'pta' || p.n === 'ada' ? 1 : 0, ad: p.n === 'ada' ? 1 : 0 }),
    hiz: () => ({ k: 0.16, i: 0.22, a: 0.28 }),
    ciz: (S, f, p, q) => {
      const ox = S.dar ? 0 : 40, AO = [[186, 120], [186, 200], [186, 262]], VK = [[160, 60], [160, 180], [162, 270]];
      const aSa = [[186, 256], [172, 290], [136, 336], [112, 416]], aSo = [[186, 256], [200, 290], [236, 336], [258, 416]], vSa = [[162, 262], [154, 300], [116, 344], [92, 416]], vSo = [[162, 262], [178, 306], [214, 350], [236, 416]];
      let s = boru(VK, 19, BA) + boru(vSa, 14, BA) + boru(vSo, 14, BA) + boru(AO, 17, CR) + boru(aSa, 12, CR) + boru(aSo, 12, CR);
      s += akan(S, AO, f.k * 2, { n: 4, r: 2.8 }) + akan(S, [...VK].reverse(), f.k * 2, { n: 5, r: 2.8 }) + akan(S, aSa, f.k * 2, { n: 4, r: 2.4 }) + akan(S, aSo, f.k * 2, { n: 4, r: 2.4 });
      /* doğal böbrekler: küçük ve soluk ya da sağlıklı */
      const dk = 0.6 + 0.22 * q.dg, ren = 0.02 + 0.7 * q.dg;
      s += boru([[178, 186], [130, 190], [92, 192]], 5, CR) + boru([[194, 186], [240, 190], [276, 192]], 5, CR) + yer(78, 194, dk).g(bobrek(ren)) + yer(290, 194, dk, 0, -1).g(bobrek(ren));
      /* karaciğer ve portal ven */
      const kc = mix(CR, 44, mix(WA, 26, CH));
      s += yol(KC, { dolgu: kc, renk: koyu(kc, 58), w: 2.6 }) + yol('M150 24 C146 46 150 62 146 88', { renk: koyu(kc, 62), w: 1.8, op: 0.5 }) + yol('M44 48 C66 30 110 26 150 30', { renk: PA, w: 5, op: 0.22 });
      const PV = [[222, 150], [196, 128], [166, 104], [132, 80]];
      s += boru(PV, 12, BA) + yol('M134 82 C116 74 98 72 78 78 M124 76 C112 62 98 54 78 52 M140 78 C150 66 166 54 184 48', { renk: mix(BA, 70, PA), w: 4.4 });
      if (q.ad > 0.05) {
        const KT = [[16, 152], [52, 120], [92, 92], [128, 79], [148, 92]];
        s += opak(q.ad, yol(cz(egri(KT)), { renk: INK, w: 5 }) + yol(cz(egri(KT)), { renk: mix(CL, 34, PA), w: 2.8 }) + dik(2, 146, 18, 13, { dolgu: PA, renk: INK, w: 1.6, r: 3 }));
        s += akan(S, KT, f.a, { n: 5, r: 2.8, renk: CL, op: q.ad });
        [[70, 78], [84, 54], [98, 72], [62, 96], [110, 56], [176, 50], [156, 62], [92, 100]].forEach(([x, y]) => { s += opak(q.ad, dai(x - 2, y, 2.8, { dolgu: CL, renk: PA, w: 0.8 }) + dai(x + 2.4, y - 1, 2.8, { dolgu: CL, renk: PA, w: 0.8 }) + dai(x, y + 3, 2.8, { dolgu: CL, renk: PA, w: 0.8 })); });
        s += akan(S, [[110, 70], [140, 62], [160, 70], [160, 60]].map(([x, y]) => [x, y]), f.i, { n: 7, r: 3, renk: CL, kenar: PA, op: q.ad });
      }
      if (q.pk > 0.02) {
        const P = yer(76 - 40 * (1 - q.pk), 372, 0.62, -62);
        const bir = P.p(64, 2), arb = P.p(52, 12);
        s += opak(q.pk, boru([arb, [arb[0] + 16, arb[1] + 2], [132, 342]], 6, CR) + boru([bir, [bir[0] + 10, bir[1] - 4], [126, 333]], 7, BA) + P.g(pankreas(1, 0, { ada: 1 })) + dikis([[132, 342, 0], [126, 331, 0]]));
        s += akan(S, [bir, [122, 334], [152, 302], [162, 250], [160, 160], [160, 66]], f.i, { n: 8, r: 3.2, renk: CL, kenar: PA, op: q.pk });
      }
      if (q.bg > 0.02) {
        const B = yer(296, 330, 0.8, 0, -1);
        s += opak(q.bg, boru([B.p(20, -6), [262, 322], [232, 330]], 6, CR) + boru([B.p(20, 6), [256, 342], [214, 350]], 7, BA) + B.g(bobrek(1)) + dikis([[232, 330, 0], [215, 350, 0]]) + boru([B.p(16, 20), [276, 372], [226, 396], [200, 404]], 4, WA, { ici: IDRAR, duvar: koyu(WA, 52), et: 3 }));
      }
      s += yer(178, 412, 0.5).g(mesane('tm' + (S.dar ? 'd' : 'g'), 0.5));
      let y = et(S, 206, 40, 244, 36, 'Hígado') + et(S, 212, 142, 246, 128, 'Vena porta') + et(S, 297, 203, 318, 236, ['Riñón', 'nativo'], { a: 'middle', alt: true });
      if (q.pk > 0.6) y += et(S, 85, 347, 44, 300, 'Páncreas', { a: 'middle' }) + S.t(48, 279, p.n === 'pak' ? '2 · después' : '', { a: 'middle', c: 'b k', renk: 'clin' });
      if (q.bg > 0.6) y += et(S, 303, 354, 300, 392, 'Injerto renal', { a: 'middle', alt: true }) + S.t(300, 423, p.n === 'pak' ? '1 · trasplante previo' : '', { a: 'middle', c: 'b k', renk: 'accent' });
      if (q.ad > 0.6) y += S.t(8, 178, 'Catéter', { c: 'b k' });
      y += dai(14, 446 - (S.dar ? 0 : 22), 4, { dolgu: CL, renk: PA }) + S.t(24, 451 - (S.dar ? 0 : 22), 'insulina', { c: 'k' });
      s = `<g transform="translate(${ox} 0)">${s}${y}</g>`;
      /* 90 günlük greft sağkalımı */
      const gx = S.dar ? 60 : 480, gy = S.dar ? 494 : 120, gw = S.dar ? 230 : 110, sa = [['spk', 'SPK', 92], ['pak', 'PAK', 92], ['pta', 'PTA', 91]], ar = S.dar ? 27 : 54;
      s += S.t(S.dar ? 14 : 430, gy - (S.dar ? 16 : 40), S.dar ? 'Supervivencia del injerto a los 90 días' : ['Supervivencia del', 'injerto a los 90 días'], { c: 'b k' });
      sa.forEach(([d, ad, v], i) => { const on = p.n === d, yy = gy + i * ar; s += opak(on ? 1 : 0.5, S.t(gx - 8, yy + 14, ad, { a: 'end', c: 'b k' }) + dik(gx, yy, gw, 18, { dolgu: mix(MU, 20, PA), r: 9 }) + dik(gx, yy, (gw * v) / 100, 18, { dolgu: on ? OK : MU, r: 9 }) + S.t(gx + gw + 6, yy + 14, v + '\x25', { c: 'b k' })); });
      if (p.n === 'ada' && !S.dar) s += S.t(430, 318, ['Islotes: sin cirugía,', 'control glucémico', 'peor'], { c: 'k m' });
      return s;
    },
    metin: (p) => ({
      spk: `<b>SPK.</b> Diabetes + ERT: se trasplantan el páncreas y el riñón en la misma intervención. El esquema muestra un órgano en cada fosa ilíaca ${K8('411–412')}. Supervivencia del injerto a los 90 días: 92% ${K8('409–410')}.`,
      pak: `<b>PAK.</b> El trasplante renal se ha realizado antes; el páncreas se añade después. Supervivencia del injerto a los 90 días: 92% ${K8('409–410')}.`,
      pta: `<b>PTA.</b> No hay indicación de trasplante renal; existe un problema metabólico grave, como la hipoglucemia inadvertida. Supervivencia del injerto a los 90 días: 91% ${K8('409–410')}.`,
      ada: `<b>Trasplante de islotes.</b> Se administran en la vena porta con sedación y guía por imagen; el recorrido de las células es esquemático. El control glucémico es menos eficaz ${K8(409)}.`
    }[p.n])
  });

  /* ---------- 9 · otonom nöropati ---------- */
  const tepe = (x, m, w, h) => h * Math.exp(-((x - m) * (x - m)) / (2 * w * w));
  const izK = (x, a, v) => 0.5 + tepe(x, 0.3, 0.07, -0.05 - 0.14 * a) + tepe(x, 0.53, 0.055, 0.13 + 0.2 * a) + tepe(x, 0.82, 0.1, -0.02 - 0.14 * a + 0.12 * v * (1 - a)) + a * 0.02 * Math.sin(x * 60);
  const izB = (x, a, v) => 0.56 + tepe(x, 0.31, 0.07, -0.09 - 0.25 * a - 0.04 * v) + tepe(x, 0.53, 0.055, 0.12 + 0.26 * a) + tepe(x, 0.82, 0.1, -0.05 - 0.2 * a - 0.17 * v) + a * 0.018 * Math.sin(x * 47 + 1);
  VIZ.kl39a_otonom = (el) => sahnem(el, {
    baslik: 'Frecuencia cardiaca y presión arterial en la inducción y la intubación', vb: [640, 370], vbDar: [360, 650], hareket: true, anahtarAd: 'Volemia',
    secenek: { id: 'o', ad: 'Respuesta autonómica', deger: 'n', liste: [{ d: 's', ad: 'Respuesta autonómica conservada' }, { d: 'n', ad: 'Neuropatía autonómica' }] },
    anahtar: [{ id: 'v', ad: 'Volemia reducida por diálisis' }],
    hedef: (p) => ({ a: p.o === 'n' ? 1 : 0, v: p.v ? 1 : 0 }), hiz: (q) => ({ s: 0.11, i: 0.4 * (1 - q.a) + 0.04, n: 1 }),
    ciz: (S, f, p, q) => {
      const W = S.dar ? 344 : 392, X = 8, Y = 10, H = 286, a0 = X + 14, aw = W - 28, yy = RM ? 1 : Math.min(1, (f.s % 1.25));
      let s = dik(X, Y, W, H + 26, { dolgu: mix(INK, 15, PA), renk: MU, w: 2.6, r: 16 }) + dik(X + 10, Y + 10, W - 20, H - 16, { dolgu: '#10181c', r: 9 }) + dai(X + W - 24, Y + H + 10, 5, { dolgu: OK }) + dik(X + 18, Y + H + 4, 46, 11, { dolgu: mix(MU, 40, PA), r: 5 });
      const iz = (fn, y0, h, c) => { const P = [], R = []; for (let i = 0; i <= 120; i++) { const u = i / 120, q1 = [a0 + aw * u, y0 - h * fn(u, q.a, q.v)]; R.push(q1); if (u <= yy) P.push(q1); } const n = P[P.length - 1]; return yol(cz(R), { renk: c, w: 1.4, op: 0.35 }) + (P.length > 1 ? yol(cz(P), { renk: c, w: 3 }) : '') + dai(n[0], n[1], 4.5, { dolgu: c }); };
      const ol = [[0.2, 'Inducción'], [0.47, 'Intubación'], [0.8, 'Antes de la incisión']];
      ol.forEach(([u, ad], i) => { s += yol(`M${N(a0 + aw * u)} ${Y + 38}V${Y + H - 38}`, { renk: '#8fa3a8', w: 1.2, kesik: '3 5', op: 0.7 }) + S.t(a0 + aw * u, Y + H - 16, ad, { a: 'middle', c: 'k', renk: '#c9d6d8' }); });
      s += iz(izK, Y + 136, 112, '#7fe3bd') + iz(izB, Y + 258, 118, '#ff9d8c') + S.t(a0 + 2, Y + 30, 'FC ↑', { c: 'b k', renk: '#7fe3bd' }) + S.t(a0 + 2, Y + 152, 'Presión ↑', { c: 'b k', renk: '#ff9d8c' });
      /* barorefleks yayı */
      const R = S.dar ? yer(40, 344, 1) : yer(424, 24, 1), P = (x, y) => R.p(x, y), op = 1 - 0.66 * q.a;
      const bs = mix(WA, 22, mix(CR, 12, CH));
      let r = yol('M52 4 C82 -4 104 8 108 28 C110 44 98 52 92 62 C88 78 88 94 86 112 L66 112 C66 92 62 78 56 62 C44 44 36 16 52 4 Z', { dolgu: bs, renk: koyu(bs, 58), w: 2.2 }) + yol('M58 30 C74 36 92 34 104 28 M60 48 C72 54 84 52 94 48 M76 62 V108', { renk: koyu(bs, 62), w: 1.4, op: 0.5 }) + dai(76, 74, 5, { dolgu: AC, op });
      r += boru([[16, 214], [16, 178], [16, 152]], 15, CR) + boru([[16, 156], [6, 130], [4, 96]], 9, CR) + boru([[16, 156], [28, 132], [32, 96]], 10, CR) + dai(27, 140, 8, { dolgu: mix(CR, 70, PA), renk: koyu(CR), w: 2 });
      const aff = [[32, 138], [50, 120], [60, 94], [74, 76]], ef1 = [[80, 78], [112, 100], [136, 134], [142, 164]], ef2 = [[78, 82], [92, 130], [92, 180], [104, 232]];
      const sinir = (N1) => opak(op, yol(cz(egri(N1)), { renk: koyu(WA, 72), w: 3.6, kesik: q.a > 0.5 ? '7 7' : '' })) + (q.a < 0.6 ? akan(S, N1, f.i, { n: 3, r: 3.6, renk: AC, kenar: PA }) : '');
      r += yer(160, 186, 0.42).g(kalp(0, Math.max(0, Math.sin(f.n * 6.28)))) + boru([[82, 252], [112, 246], [150, 250], [186, 244]], 13 - 1 * q.a, CR) + [0, 1, 2, 3, 4, 5].map((i) => yol(`M${92 + i * 16} ${242 - (i % 2)}v15`, { renk: koyu(CR, 50), w: 2, op: 0.6 })).join('');
      r += sinir(aff) + sinir(ef1) + sinir(ef2);
      if (q.a > 0.4) r += opak(q.a, [[54, 112], [118, 108], [92, 152]].map(([x, y]) => yol(`M${x - 7} ${y - 7}l14 14m0 -14l-14 14`, { renk: CR, w: 3.4 })).join(''));
      s += R.g(r);
      const te = (x, y, tx, o) => { const b = P(x, y); return S.t(b[0], b[1], tx, { c: 'b k', ...o }); };
      s += te(114, 22, 'Tronco encefálico') + te(-12, 234, ['Barorreceptor', 'carotídeo'], {}) + te(160, 138, 'Corazón', { a: 'middle' }) + te(136, 278, 'Tono vascular', { a: 'middle' });
      s += S.dar ? S.t(248, 426, ['Catéter arterial:', 'valorarlo en EAC', 'o HTA grave', 'antes de la', 'inducción'], { c: 'k m' }) : S.t(8, 344, ['Catéter arterial: en EAC o HTA grave,', 'valorarlo antes de la inducción'], { c: 'k m' });
      return s;
    },
    metin: (p) => (p.o === 'n' ? `<b>Neuropatía autonómica.</b> La frecuencia cardiaca y la presión pueden oscilar mucho; el primer objetivo es la estabilidad durante la inducción y justo después ${K8(411)}.` : `<b>Respuesta autonómica conservada.</b> En la comparación esquemática hay menos oscilaciones. En la neuropatía autonómica pueden verse grandes oscilaciones durante la inducción y la intubación ${K8(411)}.`) + (p.v ? ` La reducción de volumen por la diálisis puede acentuar la caída de presión previa a la incisión ${K8(406)}.` : '')
  });

  /* ---------- 10 · SPK drenajı (resim) ---------- */
  VIZ.kl39a_drenaj = (el) => window.SEKIL.cizim(el, {
    baslik: 'SPK: drenaje vesical y entérico', giris: `Pulse un número o un nombre; después cambie al otro drenaje y compare la conexión ${K8('411–412')}.`,
    gorunumler: [
      { ad: 'Drenaje vesical', resim: '../img/klinik/39a-spk-mesane.webp', en: 1024, boy: 1024, noktalar: [
        { x: 227, y: 549, ad: 'Injerto de páncreas', metin: `Se coloca en la fosa ilíaca; su arteria suele conectarse a la arteria ilíaca ${K8(411)}.` },
        { x: 286, y: 536, ad: 'Conducto pancreático', metin: `Lleva la secreción exocrina al segmento duodenal ${K8(412)}.` },
        { x: 414, y: 796, ad: 'Segmento duodenal – vejiga', metin: `Duodenocistostomía: la amilasa se mide en la orina; los inconvenientes son la acidosis metabólica y las complicaciones urológicas ${K8('411–412')}.` },
        { x: 330, y: 434, ad: 'Anastomosis venosa', metin: `Suele realizarse con la vena ilíaca; la tasa de trombosis es baja ${K8(411)}.` },
        { x: 818, y: 495, ad: 'Injerto renal', metin: `Se conecta a los vasos ilíacos contralaterales ${K8(412)}.` },
        { x: 673, y: 657, ad: 'Uréter', metin: `Se sutura aparte a la vejiga ${K8(412)}.` }] },
      { ad: 'Drenaje entérico', resim: '../img/klinik/39a-spk-enterik.webp', en: 1024, boy: 1024, noktalar: [
        { x: 227, y: 549, ad: 'Injerto de páncreas', metin: `Se coloca en la fosa ilíaca; su arteria suele conectarse a la arteria ilíaca ${K8(411)}.` },
        { x: 314, y: 743, ad: 'Segmento duodenal – intestino delgado', metin: `Vía fisiológica; hoy es la más utilizada ${K8(411)}.` },
        { x: 330, y: 434, ad: 'Anastomosis venosa', metin: `En la figura la vena del injerto se conecta a la vena ilíaca. La opción portal es más fisiológica, pero no tiene una ventaja clara ${K8(411)}.` },
        { x: 818, y: 495, ad: 'Injerto renal', metin: `En el SPK el riñón se conecta a los vasos ilíacos contralaterales ${K8(412)}.` },
        { x: 580, y: 844, ad: 'Uréter – vejiga', metin: `La orina del riñón sigue yendo a la vejiga; la secreción pancreática, no ${K8('411–412')}.` }] }]
  });

  /* ---------- 11 · glukoz ---------- */
  const glu = (x, q) => {
    const on = 168 + 4 * q.d + 14 * Math.sin(x * 2.6) + 6 * Math.sin(x * 5.1 + 1), g0 = 168 + 4 * q.d + 6 * Math.sin(1);
    if (x <= 0) return on;
    const son = q.c > 0.5 ? 62 + 48 * q.d + 52 * (1 - q.i) - 22 * q.d * (1 - q.i) : 0, gec = q.i > 0.5 ? 182 + 6 * q.d : 272 + 18 * q.d;
    if (q.c > 0.5) return son + (g0 - son) * Math.exp(-Math.max(0, x - 0.08) * 1.5);
    const tep = 42 * (1 - Math.exp(-x * 8)) * Math.exp(-((x - 0.7) * (x - 0.7)) / 0.5);
    return gec + (g0 - gec) * Math.exp(-x * 1.1) + (q.i > 0.5 ? tep : 0);
  };
  VIZ.kl39a_glukoz = (el) => sahnem(el, {
    baslik: 'Glucemia tras la reperfusión', vb: [640, 370], vbDar: [360, 560], hareket: true, anahtarAd: 'Infusiones',
    secenek: { id: 'g', ad: 'Injerto', liste: [{ d: 'c', ad: 'Injerto funcionante' }, { d: 'd', ad: 'Función retrasada del injerto' }] },
    anahtar: [{ id: 'i', ad: 'Insulina tras la reperfusión', deger: true }, { id: 'd', ad: 'Infusión de dextrosa' }],
    hedef: (p) => ({ c: p.g === 'c' ? 1 : 0, i: p.i ? 1 : 0, d: p.d ? 1 : 0 }), hiz: (q) => ({ p: 0.3, k: 0.3, i: 0.4 }),
    ciz: (S, f, p, q) => {
      const qq = { c: p.g === 'c' ? 1 : 0, i: p.i ? 1 : 0, d: p.d ? 1 : 0 };
      const E = eksen(S, S.dar ? [52, 16, 296, 268] : [64, 18, 372, 290], { min: -3, max: 3, ad: 'Tiempo desde la reperfusión (h)', adimlar: [-3, -2, -1, 0, 1, 2, 3], yaz: (v) => (v > 0 ? '+' + v : String(v).replace('-', '−')) }, { min: 40, max: 320, ad: 'Glucosa (mg/dL)', adimlar: [100, 200, 300] });
      const x0 = E.X(-3), x1 = E.X(3), hipo = p.g === 'c' && p.i && !p.d, P = []; for (let i = 0; i <= 120; i++) { const x = -3 + i / 20; P.push([E.X(x), E.Y(glu(x, qq))]); }
      let s = E.s;
      s += yol(`M${x0} ${N(E.Y(200))}H${x1}`, { renk: OK, w: 2, kesik: '7 5' }) + S.t(x0 + 6, E.Y(200) - 7, 'objetivo <200'.replace('<', '&lt;'), { c: 'b k', renk: 'ok' }) + (hipo ? S.t(x0 + 6, E.Y(62), 'riesgo de hipoglucemia', { c: 'b k', renk: 'crit' }) : '');
      s += yol(`M${N(E.X(0))} ${E.Y(320)}V${E.Y(40)}`, { renk: INK, w: 2, kesik: '4 4' }) + S.t(E.X(0) + 7, E.Y(304), 'Clamp abierto', { c: 'b k' });
      const bz = [E.X(-1.4), E.Y(286)];
      s += [0, 60, 120].map((a) => `<g transform="translate(${N(bz[0])} ${N(bz[1])}) rotate(${a})">${yol('M-11 0H11M-7 -3.5L-10 0L-7 3.5M7 -3.5L10 0L7 3.5', { renk: BA, w: 1.8 })}</g>`).join('') + S.t(bz[0], bz[1] + 27, ['páncreas', 'fuera del hielo'], { a: 'middle', c: 'k' });
      s += yol(cz(P), { renk: hipo ? CR : p.g === 'c' ? AC : WA, w: 4 });
      [-3, -2, -1, 0, 0.5, 1, 1.5, 2, 2.5, 3].forEach((x) => { const X = E.X(x), Y = E.Y(glu(x, qq)); s += yol(`M${N(X)} ${N(Y - 9)}C${N(X + 6)} ${N(Y - 1)} ${N(X + 5)} ${N(Y + 6)} ${N(X)} ${N(Y + 6)}C${N(X - 5)} ${N(Y + 6)} ${N(X - 6)} ${N(Y - 1)} ${N(X)} ${N(Y - 9)}Z`, { dolgu: CR, renk: PA, w: 1.4 }); });
      if (!p.d) s += S.t(x0 + 6, E.Y(124), ['sin dextrosa:', 'riesgo de cetoacidosis'], { c: 'k', renk: 'warn' });
      /* greft ve pompa */
      const G = S.dar ? yer(48, 424, 0.82) : yer(490, 100, 0.8), v = G.p(62, 10), vy = S.dar ? [v, [v[0] + 8, 440], [150, 458], [172, 480]] : [v, [v[0] + 8, v[1] + 36], [v[0] + 10, v[1] + 70], [v[0] + 4, v[1] + 92]];
      const dam = S.dar ? [[20, 486], [120, 484], [240, 488], [344, 482]] : [[466, 206], [530, 202], [590, 206], [634, 200]];
      s += boru(vy, 11, BA) + boru(dam, 20, BA) + akan(S, dam, f.k, { n: 6, r: 3, op: 0.7 }) + G.g(pankreas(0.95 - 0.25 * (1 - q.c), 0.15 * (1 - q.c), { ada: 0.35 + 0.65 * q.c }));
      if (p.g === 'c') s += akan(S, [...vy, ...dam.slice(2)], f.i, { n: 8, r: 3.6, renk: CL, kenar: PA });
      const px = S.dar ? 206 : 462, py = S.dar ? 392 : 258;
      const pompa = (y, ad, on, c) => opak(on ? 1 : 0.42, dik(px, y, 136, 34, { dolgu: mix(MU, 18, PA), renk: MU, w: 2, r: 7 }) + dik(px + 12, y + 7, 62, 12, { dolgu: PA, renk: MU, w: 1.4, r: 3 }) + dik(px + 14, y + 9, on ? 44 : 58, 8, { dolgu: mix(c, 62, PA), r: 2 }) + yol(`M${px + (on ? 60 : 74)} ${y + 13}h16m0 -6v12`, { renk: MU, w: 2.4 }) + dai(px + 120, y + 13, 5, { dolgu: on ? OK : MU })) + S.t(px + 68, y + 49, ad + (on ? ': activada' : ': desactivada'), { a: 'middle', c: 'b k' });
      s += S.dar ? S.t(40, 366, 'Injerto de páncreas', { a: 'start', c: 'b k' }) + S.t(14, 518, p.g === 'c' ? 'La insulina del injerto pasa a la circulación' : 'La respuesta del injerto se retrasa', { c: 'b k', renk: p.g === 'c' ? 'clin' : 'warn' }) + pompa(346, 'Insulina', p.i, CL) + pompa(402, 'Dextrosa', p.d, WA)
        : S.t(544, 30, 'Injerto de páncreas', { a: 'middle', c: 'b k' }) + S.t(544, 236, p.g === 'c' ? 'el injerto libera insulina' : 'respuesta del injerto retrasada', { a: 'middle', c: 'b k', renk: p.g === 'c' ? 'clin' : 'warn' }) + pompa(py - 6, 'Insulina', p.i, CL) + pompa(py + 53, 'Dextrosa', p.d, WA);
      return s;
    },
    metin: (p) => (p.g === 'c'
      ? `<b>Injerto funcionante.</b> El páncreas puede liberar insulina en minutos; disminuyen las necesidades de insulina y surge el riesgo de hipoglucemia. ${p.i && !p.d ? 'En el esquema la glucosa desciende demasiado mientras la infusión continúa. Vigile de cerca la glucosa para evitar la hipoglucemia' : 'Aun así, mida la glucemia cada 30 minutos'} ${K8('411–412')}.`
      : `<b>Función retrasada.</b> La hiperglucemia tras la reperfusión sugiere un retraso de la función del injerto; ${p.i ? 'ajuste la dosis de insulina' : 'reinicie la insulina y ajuste la dosis'} para mantener la glucemia &lt;200 mg/dL ${K8('411–412')}.`) + (p.d ? '' : ` K8 describe el uso de dextrosa en la fase precoz para prevenir la cetoacidosis ${K8(411)}.`)
  });

  /* ---------- 12 · greft kaybı ---------- */
  VIZ.kl39a_kayip = (el) => sahnem(el, {
    baslik: 'Acontecimientos que amenazan el injerto de páncreas y cuándo ocurren', vb: [640, 400], vbDar: [360, 480], hareket: true,
    secenek: { id: 'o', ad: 'Evento', liste: [{ d: 't', ad: 'Trombosis' }, { d: 'k', ad: 'Hemorragia por anticoagulación' }, { d: 's', ad: 'Fuga' }, { d: 'r', ad: 'Rechazo' }] },
    hedef: (p) => ({ t: p.o === 't' ? 1 : 0, k: p.o === 'k' ? 1 : 0, s: p.o === 's' ? 1 : 0, r: p.o === 'r' ? 1 : 0 }), hiz: (q) => ({ a: 0.32 * (1 - 0.85 * q.t), v: 0.3 * (1 - q.t), s: 0.4, l: 0.07 }),
    ciz: (S, f, p, q) => {
      const k = S.dar ? 1.36 : 2.15, gx = S.dar ? 92 : 190, gy = S.dar ? 150 : 152, G = yer(gx, gy, k * (1 + 0.07 * q.t)), yd = S.dar ? 262 : 286;
      const v0 = G.p(66, -4), a0 = G.p(44, 2), e = S.dar ? 360 : 640;
      const DA = [[-6, yd + 6], [e * 0.3, yd - 2], [e * 0.65, yd + 4], [e + 6, yd - 4]], DV = DA.map(([x, y]) => [x, y + (S.dar ? 24 : 28)]);
      const av = [[a0[0] + 2, a0[1]], [a0[0] + 6, a0[1] + 40], [a0[0] + 2, yd - 2]], vv = [[v0[0], v0[1]], [v0[0] + 10, v0[1] + 46], [v0[0] + 12, yd - 10], [v0[0] + 8, yd + (S.dar ? 22 : 26)]];
      /* bağırsak halkası: duodenum segmentinin soluna dikili */
      const d0 = G.p(-37, 3), BG = S.dar ? [[4, 40], [26, 74], [d0[0] - 12, d0[1]], [22, 196], [2, 232]] : [[24, 16], [70, 62], [d0[0] - 22, d0[1]], [62, 212], [20, 250]], bw = S.dar ? 20 : 34, bc = mix(CR, 26, mix(WA, 16, PA));
      let s = '';
      if (q.s > 0.03) s += opak(q.s * 0.45, dai(d0[0], d0[1] + 16, S.dar ? 62 : 96, { dolgu: mix(CR, 46, PA) }));
      if (q.k > 0.03) s += opak(q.k, yol(S.dar ? `M44 ${yd - 46}C70 ${yd - 76} 130 ${yd - 46} 190 ${yd - 62}C230 ${yd - 74} 268 ${yd - 60} 276 ${yd - 30}C268 ${yd + 8} 220 ${yd - 4} 150 ${yd + 4}C90 ${yd + 8} 30 ${yd - 8} 44 ${yd - 46}Z` : `M120 ${yd - 60}C170 ${yd - 96} 250 ${yd - 62} 340 ${yd - 82}C420 ${yd - 98} 530 ${yd - 82} 548 ${yd - 42}C530 ${yd + 6} 400 ${yd - 8} 290 ${yd + 4}C190 ${yd + 10} 100 ${yd - 6} 120 ${yd - 60}Z`, { dolgu: mix(CR, 66, '#3a0d14'), renk: koyu(CR, 50), w: 2, op: 0.86 }));
      s += boru(BG, bw, bc, { ici: bc, duvar: koyu(bc, 60) });
      const bg = egri(BG); for (let i = 3; i < bg.length - 2; i += 3) { const a = bg[i - 1], b = bg[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), h = bw * 0.46; s += yol(`M${N(bg[i][0] + (dy / l) * h)} ${N(bg[i][1] - (dx / l) * h)}L${N(bg[i][0] + (dy / l) * h * 0.25)} ${N(bg[i][1] - (dx / l) * h * 0.25)}`, { renk: koyu(bc, 64), w: 1.6, op: 0.6 }); }
      s += boru(DV, S.dar ? 17 : 21, BA) + akan(S, DV, f.l * 4, { n: 7, ters: true }) + boru(vv, S.dar ? 12 : 17, BA) + boru(DA, S.dar ? 15 : 19, CR) + akan(S, DA, f.l * 5, { n: 7 }) + boru(av, S.dar ? 9 : 12, CR);
      s += akan(S, [...av].reverse(), f.a, { n: 4, r: 3 }) + akan(S, vv, f.v, { n: 5, r: 3, q: 1 - q.t });
      s += G.g(pankreas(1 - 0.35 * q.r, q.t * 0.95, { kanal: 1 - 0.65 * q.r, ada: 1 - 0.8 * q.r }));
      s += dikis([[d0[0] - 7, d0[1] - 13, 0], [d0[0] - 8, d0[1] - 1, 0], [d0[0] - 7, d0[1] + 11, 0], [av[2][0], av[2][1], 0], [vv[3][0], vv[3][1] - 8, 0]]);
      if (q.t > 0.05) { const a = S.boyunca(egri(vv), 0.4); s += opak(q.t, pihti(a[0], a[1], S.dar ? 17 : 24, S.dar ? 6 : 8.5, 80)); }
      if (q.k > 0.05) s += akan(S, [[v0[0] + 4, v0[1] + 8], [v0[0] + 22, v0[1] + 24], [v0[0] + 34, v0[1] + (S.dar ? 42 : 60)]], f.s, { n: 4, r: 4, renk: mix(CR, 80, '#3a0d14'), op: q.k });
      if (q.s > 0.05) { [[-6, 26], [10, 34], [-18, 40]].forEach(([x, y], i) => { s += akan(S, [[d0[0] - 8, d0[1] + 10], [d0[0] - 8 + x, d0[1] + 10 + y], [d0[0] - 8 + x * 2, d0[1] + 14 + y * (S.dar ? 1.5 : 2)]], f.s + i * 0.3, { n: 3, r: 4, renk: mix(OK, 46, WA), kenar: PA, op: q.s }); }); }
      if (q.r > 0.05) { for (let i = 0; i < 16; i++) { const hx = 4 + ((i * 37) % 138), hy = -2 - hx * 0.24 + ((i * 13) % 17) - 8, H = G.p(hx, hy), B0 = [H[0] + ((i % 5) - 2) * 26, i % 2 ? H[1] - 74 : H[1] + 62], u = RM ? 1 : sin(((f.l * 1.6 + i * 0.061) % 1) * 2.2, 0, 1), x = S.lerp(B0[0], H[0], u), y = S.lerp(B0[1], H[1], u); s += opak(q.r, dai(x, y, S.dar ? 5 : 6.4, { dolgu: mix(BA, 34, PA), renk: koyu(BA, 60), w: 1.4 }) + dai(x + 0.6, y, S.dar ? 3.6 : 4.8, { dolgu: mix(BA, 82, INK) })); } }
      /* etiketler */
      const pk = G.p(112, -40);
      s += S.dar ? et(S, pk[0], pk[1] + 8, 282, 44, 'Injerto de páncreas', { a: 'middle' }) : et(S, pk[0], pk[1] + 16, 420, 26, 'Injerto de páncreas', { a: 'end' });
      s += S.t(S.dar ? 352 : 628, yd - (S.dar ? 14 : 18), 'Arteria ilíaca', { a: 'end', c: 'b k' }) + S.t(S.dar ? 352 : 628, yd + (S.dar ? 54 : 60), 'Vena ilíaca', { a: 'end', c: 'b k' });
      if (S.dar) s += S.t(48, 24, 'Intestino', { c: 'b k' }) + S.t(84, 70, 'Duodeno', { a: 'middle', c: 'b k' }); else s += S.t(100, 34, 'Intestino', { c: 'b k' }) + S.t(G.p(-12, -52)[0], G.p(0, -57)[1], 'Segmento duodenal', { a: 'start', c: 'b k' });
      const oy = { t: ['trombosis venosa', S.dar ? 262 : 430, S.dar ? 190 : 216], k: ['sangre en abdomen', S.dar ? 286 : 470, S.dar ? 168 : 182], s: ['fuga', S.dar ? 108 : 36, S.dar ? 226 : 158], r: ['rechazo', S.dar ? 290 : 560, S.dar ? 170 : 130] }[p.o];
      s += S.rozet(oy[1], oy[2], oy[0], { dolgu: 'crit-soft', renk: 'crit' });
      /* zaman çubuğu */
      const x0 = S.dar ? 22 : 40, x2 = S.dar ? 340 : 600, x1 = x0 + (x2 - x0) * 0.6, y = S.dar ? 386 : 366, ust = { t: [x0, x0 + (x1 - x0) * 0.24], k: [x0, x0 + (x1 - x0) * 0.3], s: [x0 + (x1 - x0) * 0.4, x1 + (x2 - x1) * 0.5], r: [x0, x2] }[p.o];
      s += dik(x0, y, x2 - x0, 12, { dolgu: mix(MU, 24, PA), r: 6 }) + dik(ust[0], y, ust[1] - ust[0], 12, { dolgu: mix(CR, 74, PA), r: 6 }) + [x0, x1].map((x) => yol(`M${N(x)} ${y - 5}v22`, { renk: INK, w: 2 })).join('') + yol(`M${x2} ${y - 4}l10 10l-10 10Z`, { dolgu: p.o === 'r' ? CR : MU });
      s += S.t(x0 - (S.dar ? 10 : 16), y + 31, 'Cirugía', { c: 'k' }) + S.t(x1, y + 31, '1 año', { a: 'middle', c: 'k' }) + S.t(x2 + 6, y + 31, 'después', { a: 'end', c: 'k' });
      const uy = { t: 'complicación precoz más importante', k: 'durante el tratamiento de la trombosis', s: 'complicación tardía', r: '' }[p.o];
      s += p.o === 'r' ? S.t((x0 + x1) / 2, y - 10, S.dar ? '15–21% en el primer año' : '15–21% durante el primer año', { a: 'middle', c: 'b k', renk: 'crit' }) + S.t((x1 + x2) / 2 + 4, y - 10, S.dar ? 'causa más frecuente' : 'causa más frecuente de pérdida', { a: 'middle', c: 'b k', renk: 'crit' }) : S.t(p.o === 's' ? (ust[0] + ust[1]) / 2 : x0 - (S.dar ? 10 : 0), y - 10, uy, { a: p.o === 's' ? 'middle' : 'start', c: 'b k', renk: 'crit' });
      if (S.dar) s += S.t(180, 452, ['Complicaciones quirúrgicas: 7–9%,', 'suelen requerir reintervención'], { a: 'middle', c: 'k m' });
      return s;
    },
    metin: (p) => ({
      t: `<b>Trombosis.</b> Es la complicación más importante de la fase precoz; requiere exploración urgente. Las complicaciones quirúrgicas ocurren en el 7–9% de los trasplantes y suelen requerir reintervención ${K8(412)}.`,
      k: `<b>Hemorragia.</b> La anticoagulación empleada para tratar la trombosis puede causar hemorragia intraabdominal ${K8(412)}.`,
      s: `<b>Fuga.</b> Complicación tardía: fuga vesical o entérica y sepsis intraabdominal ${K8(412)}.`,
      r: `<b>Rechazo.</b> Aparece en el 15–21% de los receptores durante el primer año; pasado 1 año es la causa más frecuente de pérdida a largo plazo ${K8(412)}.`
    }[p.o])
  });
})();
