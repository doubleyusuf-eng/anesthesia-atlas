/* Klinik 34a · Hasta kan yönetimi: 12 şekil (K8 = Miller 9. baskı TR, C1 B49) */
(function () {
  'use strict';
  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const T = (n) => `var(--kl34a-${n})`;
  const yv = (v) => (typeof v === 'number' ? Math.round(v * 10) / 10 : v);
  const p = (s, ...v) => s.reduce((a, c, i) => a + c + (i < v.length ? yv(v[i]) : ''), '');
  const st = (o) => `fill:${o.f || 'none'};stroke:${o.s || 'none'};stroke-width:${o.w ?? 1.5};opacity:${yv((o.o ?? 1) * 10) / 10};stroke-linecap:round;stroke-linejoin:round${o.d ? `;stroke-dasharray:${o.d}` : ''}`;
  const Y = (d, o) => `<path d="${d}" style="${st(o)}"${o.c ? ` clip-path="url(#${o.c})"` : ''}/>`;
  const E = (x, y, rx, ry, o) => `<ellipse cx="${yv(x)}" cy="${yv(y)}" rx="${yv(rx)}" ry="${yv(ry)}" style="${st(o)}"${o.r ? ` transform="rotate(${yv(o.r)} ${yv(x)} ${yv(y)})"` : ''}/>`;
  const R = (x, y, w, h, r, o) => `<rect x="${yv(x)}" y="${yv(y)}" width="${yv(Math.max(0, w))}" height="${yv(Math.max(0, h))}" rx="${r}" style="${st(o)}"${o.c ? ` clip-path="url(#${o.c})"` : ''}/>`;
  const rnd = (i) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const sinir = (v, a, b) => Math.max(a, Math.min(b, v));
  const vir = (v, n = 1) => v.toFixed(n).replace('.', ',');
  let sayac = 0;
  const kirp = (d) => { const id = 'kl34a-c' + (++sayac); return [id, `<clipPath id="${id}"><path d="${d}"/></clipPath>`]; };
  const sonuk = (on, s) => `<g style="opacity:${on ? 1 : 0.36}">${s}</g>`;

  /* birden çok görünüm: üstte sekme, altta kit bileşeni */
  function gorunumler(el, L) {
    let bitir = null;
    el.innerHTML = `<div class="seg kl34a-gor" role="group" aria-label="Vista">${L.map((g, i) => `<button type="button" data-kg="${i}">${g.ad}</button>`).join('')}</div><div class="kl34a-ic"></div>`;
    const git = (i) => {
      if (bitir) bitir();
      const eski = el.querySelector('.kl34a-ic'), yeni = document.createElement('div');
      yeni.className = 'kl34a-ic'; eski.replaceWith(yeni);
      el.querySelectorAll('[data-kg]').forEach((b, j) => b.setAttribute('aria-pressed', i === j));
      bitir = L[i].yap(yeni);
    };
    const dinle = (e) => { const b = e.target.closest('[data-kg]'); if (b) git(+b.dataset.kg); };
    el.addEventListener('click', dinle);
    git(0);
    return () => { el.removeEventListener('click', dinle); if (bitir) bitir(); };
  }
  /* kitin tek seçeneğine ikinci bir seçenek dizisi ekler */
  function ekSecenek(el, ad, liste, ayarla) {
    const d = document.createElement('div');
    d.className = 'seg kl34a-ek'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', ad);
    d.innerHTML = liste.map((o, i) => `<button type="button" data-ke="${o.d}" aria-pressed="${i === 0}">${o.ad}</button>`).join('');
    el.querySelector('.sk-ust').appendChild(d);
    d.addEventListener('click', (e) => {
      const b = e.target.closest('[data-ke]'); if (!b) return;
      d.querySelectorAll('[data-ke]').forEach((z) => z.setAttribute('aria-pressed', z === b));
      ayarla(b.dataset.ke);
      const s = el.querySelector('[data-s][aria-pressed="true"]');
      if (s) s.click(); else { const r = el.querySelector('input[data-k]'); if (r) r.dispatchEvent(new Event('input', { bubbles: true })); }
    });
  }

  /* ---------- nesneler ---------- */
  const hucre = (x, y, r, o = {}) => { const b = o.b ?? 0.86; return E(x, y, r, r * b, { f: T('kan'), s: T('kank'), w: 1, r: o.r, o: o.o }) + E(x, y, r * 0.55, r * 0.55 * b, { f: T('kana'), o: 0.55 * (o.o ?? 1), r: o.r }) + E(x, y, r * 0.3, r * 0.3 * b, { f: T('kana'), o: 0.9 * (o.o ?? 1), r: o.r }); };
  const boru = (pts, S, w, f, s) => Y(S.d(pts), { s: s || T('camk'), w: w + 3 }) + Y(S.d(pts), { s: f, w });
  const egri = (a, b, c, d, n = 22) => Array.from({ length: n + 1 }, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map((k) => v * v * v * a[k] + 3 * v * v * u * b[k] + 3 * v * u * u * c[k] + u * u * u * d[k]); });
  const torbaYol = (x, y, w, h) => p`M${x + w * 0.13} ${y + h * 0.05}Q${x + w * 0.5} ${y - h * 0.01} ${x + w * 0.87} ${y + h * 0.05}Q${x + w} ${y + h * 0.06} ${x + w} ${y + h * 0.18}L${x + w * 0.98} ${y + h * 0.84}Q${x + w * 0.97} ${y + h} ${x + w * 0.8} ${y + h}L${x + w * 0.2} ${y + h}Q${x + w * 0.03} ${y + h} ${x + w * 0.02} ${y + h * 0.84}L${x} ${y + h * 0.18}Q${x} ${y + h * 0.06} ${x + w * 0.13} ${y + h * 0.05}Z`;
  /* torba: askı deliği, katlı plastik, sıvı düzeyi, boş etiket, iki uç. ic(c): kırpılmış iç çizim */
  function torba(x, y, w, h, o) {
    const d = torbaYol(x, y, w, h), [c, def] = kirp(d), dol = sinir(o.dol ?? 1, 0, 1), ust = y + h * (0.08 + 0.92 * (1 - dol));
    let s = def;
    s += Y(p`M${x + w * 0.32} ${y + h * 0.05}Q${x + w * 0.36} ${y - h * 0.11} ${x + w * 0.5} ${y - h * 0.11}Q${x + w * 0.64} ${y - h * 0.11} ${x + w * 0.68} ${y + h * 0.05}Z`, { f: T('cam'), s: T('camk'), w: 1.4 }) + E(x + w * 0.5, y - h * 0.05, w * 0.05, w * 0.05, { f: 'var(--paper)', s: T('camk'), w: 1.2 });
    [0.32, 0.68].forEach((k) => { s += R(x + w * k - w * 0.055, y + h - 2, w * 0.11, h * 0.12, 2, { f: T('cam'), s: T('camk'), w: 1.2 }); });
    s += Y(d, { f: T('cam'), s: 'none' });
    if (dol > 0) s += R(x, ust, w, y + h - ust, 0, { f: o.f, c }) + (dol < 0.98 ? E(x + w / 2, ust, w * 0.49, Math.min(4, h * 0.04), { f: o.ust || o.f, s: o.k, w: 0.8 }) : '');
    if (o.ic) s += `<g clip-path="url(#${c})">${o.ic(ust)}</g>`;
    if (o.etiket !== false) s += R(x + w * 0.24, y + h * 0.24, w * 0.52, h * 0.26, 2, { f: T('byz'), s: T('camk'), w: 0.7, o: 0.92 });
    s += Y(p`M${x + w * 0.1} ${y + h * 0.16}Q${x + w * 0.07} ${y + h * 0.5} ${x + w * 0.11} ${y + h * 0.8}`, { s: T('byz'), w: Math.max(1.4, w * 0.04), o: 0.6 });
    s += Y(p`M${x + w * 0.9} ${y + h * 0.6}Q${x + w * 0.82} ${y + h * 0.75} ${x + w * 0.9} ${y + h * 0.88}`, { s: T('byz'), w: 1.2, o: 0.45 });
    return s + Y(d, { s: o.k || T('camk'), w: 1.6 });
  }
  /* damar: kesik uçlu boru; içinden eritrosit akar */
  function damar(x1, x2, y, r, N, t, o = {}) {
    let s = Y(p`M${x1} ${y - r - 8}L${x2} ${y - r - 8}A${r * 0.35} ${r + 8} 0 0 1 ${x2} ${y + r + 8}L${x1} ${y + r + 8}A${r * 0.35} ${r + 8} 0 0 1 ${x1} ${y - r - 8}Z`, { f: T('dmr'), s: T('dmrk'), w: 1.6 });
    s += Y(p`M${x1} ${y - r}L${x2} ${y - r}A${r * 0.3} ${r} 0 0 1 ${x2} ${y + r}L${x1} ${y + r}Z`, { f: T('lum'), s: T('dmrk'), w: 1 });
    const hr = o.hr || 7;
    for (let i = 0; i < N; i++) {
      const u = (rnd(i + (o.tohum || 0)) + t * (o.hiz ?? 0.07) * (0.75 + rnd(i + 90) * 0.5)) % 1, v = (rnd(i + 40 + (o.tohum || 0)) - 0.5) * 2;
      s += hucre(x1 + hr + u * (x2 - x1 - hr * 1.4), y + v * (r - hr - 1), hr, { b: 0.45 + rnd(i + 7) * 0.5, r: rnd(i + 3) * 180, o: Math.min(1, u * 14, (1 - u) * 14) });
    }
    return s + E(x1, y, r * 0.35, r + 8, { f: T('dmr'), s: T('dmrk'), w: 1.6 }) + E(x1, y, r * 0.24, r, { f: T('lum'), s: T('dmrk'), w: 1 });
  }
  const damla = (x, y, r, f, s) => Y(p`M${x} ${y - r * 1.7}C${x + r * 0.5} ${y - r * 0.7} ${x + r} ${y - r * 0.3} ${x + r} ${y + r * 0.2}A${r} ${r} 0 1 1 ${x - r} ${y + r * 0.2}C${x - r} ${y - r * 0.3} ${x - r * 0.5} ${y - r * 0.7} ${x} ${y - r * 1.7}Z`, { f, s, w: 0.8 });
  /* parçalanmış eritrosit: kopuk zar + dağılan hemoglobin */
  const yirtik = (x, y, r, a = 0) => E(x, y, r * 1.25, r * 1.2, { f: T('kana'), o: 0.35 }) + `<g transform="rotate(${yv(a)} ${yv(x)} ${yv(y)})">` + Y(p`M${x + r * 0.8} ${y - r * 0.45}A${r} ${r} 0 1 0 ${x + r * 0.75} ${y + r * 0.6}l${-r * 0.2} ${-r * 0.22}l${r * 0.34} ${-r * 0.16}`, { s: T('kank'), w: 1.8 }) + [0, 1, 2, 3].map((i) => E(x + r * (0.8 + i * 0.28), y + (rnd(i + a) - 0.5) * r, r * 0.12, r * 0.12, { f: T('kan') })).join('') + '</g>';
  const olcekli = (x, y, w, h, u, f, adim, en) => { /* ölçekli şeffaf kap */
    const d = p`M${x} ${y}L${x + w} ${y}L${x + w - 4} ${y + h - 8}Q${x + w - 5} ${y + h} ${x + w - 14} ${y + h}L${x + 14} ${y + h}Q${x + 5} ${y + h} ${x + 4} ${y + h - 8}Z`, [c, def] = kirp(d), yy = y + h - u * h;
    let s = def + Y(d, { f: T('cam') }) + R(x, yy, w, u * h, 0, { f, c }) + (u > 0.02 ? E(x + w / 2, yy, w / 2 - 3, 4, { f: T('kana'), s: T('kank'), w: 0.8 }) : '') + Y(d, { s: T('camk'), w: 2 });
    s += R(x - 5, y - 10, w + 10, 11, 4, { f: T('met'), s: T('metk'), w: 1.4 }) + Y(p`M${x + w * 0.16} ${y + 10}L${x + w * 0.18} ${y + h - 16}`, { s: T('byz'), w: 3, o: 0.5 });
    adim.forEach((a) => { s += Y(p`M${x + w - 16} ${y + h - (a / en) * h}h16`, { s: T('metk'), w: 1.6 }); });
    return s;
  };

  /* ---------- 1 · ameliyat öncesi anemi ---------- */
  VIZ.kl34a_anemi = (el) => SEKIL.sahne(el, {
    baslik: 'Producción de hematíes en la médula ósea y tiempo hasta la cirugía', vb: [640, 380], vbDar: [370, 560], hareket: true,
    secenek: { id: 'c', ad: 'Sexo', liste: [{ d: 'k', ad: 'Mujer' }, { d: 'e', ad: 'Varón' }] },
    param: [{ id: 'g', ad: 'Tiempo hasta la cirugía', min: 0, max: 56, adim: 1, deger: 35, birim: 'días' }],
    ciz: (S, t, q) => {
      const W = S.dar ? 354 : 440, x = 8, y = 34, uMax = q.g === 0 ? 0.2 : sinir(0.3 + (q.g / 21) * 0.7, 0.3, 1), sx = (v) => x + (v / 440) * W;
      let s = '';
      const kemik = p`M${sx(58)} ${y + 38}C${sx(40)} ${y - 6} ${sx(2)} ${y + 2} ${sx(6)} ${y + 42}C${sx(8)} ${y + 58} ${sx(16)} ${y + 62} ${sx(16)} ${y + 72}C${sx(16)} ${y + 82} ${sx(4)} ${y + 92} ${sx(8)} ${y + 112}C${sx(14)} ${y + 146} ${sx(46)} ${y + 142} ${sx(62)} ${y + 112}L${sx(378)} ${y + 112}C${sx(396)} ${y + 146} ${sx(428)} ${y + 140} ${sx(432)} ${y + 108}C${sx(434)} ${y + 90} ${sx(424)} ${y + 84} ${sx(424)} ${y + 74}C${sx(424)} ${y + 64} ${sx(436)} ${y + 56} ${sx(432)} ${y + 36}C${sx(424)} ${y + 2} ${sx(394)} ${y - 2} ${sx(378)} ${y + 38}Z`;
      s += Y(kemik, { f: T('kem'), s: T('kemk'), w: 2.4 });
      for (let i = 0; i < 26; i++) { const sol = i < 13, a = rnd(i) * 6.3, rr = 6 + rnd(i + 20) * 28; s += E(sx(sol ? 36 : 404) + Math.cos(a) * rr * 0.75, y + 72 + Math.sin(a) * rr * 1.4, 3 + rnd(i + 9) * 3, 2.4 + rnd(i + 5) * 2, { f: T('ilik'), s: T('kemk'), w: 0.8, o: 0.75, r: a * 57 }); }
      s += Y(p`M${sx(70)} ${y + 52}L${sx(370)} ${y + 52}Q${sx(386)} ${y + 75} ${sx(370)} ${y + 98}L${sx(70)} ${y + 98}Q${sx(54)} ${y + 75} ${sx(70)} ${y + 52}Z`, { f: T('ilik'), s: T('dmrk'), w: 1.4 });
      const vy = y + 196, yol = [[sx(86), y + 76], [sx(150), y + 70], [sx(220), y + 80], [sx(300), y + 74], [sx(338), y + 84], [sx(346), y + 130], [sx(330), vy - 6]];
      s += Y(p`M${sx(332)} ${y + 94}L${sx(332)} ${vy - 22}M${sx(360)} ${y + 94}L${sx(360)} ${vy - 22}`, { s: T('dmrk'), w: 3 }) + R(sx(333), y + 94, sx(360) - sx(333) - 2, vy - y - 114, 0, { f: T('lum') });
      const say = q.g < 3 ? 3 : Math.round(3 + (q.g / 56) * 13);
      s += damar(sx(24), sx(424), vy, 20, say, t, { hr: 7.5 });
      for (let k = 0; k < 8; k++) {
        const u = (t * 0.055 + k / 8) % 1; if (u > uMax) continue;
        const [cx, cy] = S.boyunca(yol, u), o = Math.min(1, (uMax - u) * 12, u * 20 + 0.3);
        if (u < 0.6) { const r = 14 - u * 8; s += E(cx, cy, r, r * 0.95, { f: T('kana'), s: T('kank'), w: 1.2, o }) + E(cx + 1, cy, r * (0.68 - u * 0.5), r * (0.66 - u * 0.5), { f: T('cek'), o }); } else s += hucre(cx, cy, 8, { o, b: 0.8 });
      }
      for (let k = 0; k < 9; k++) { const u = (t * 0.12 + rnd(k + 60)) % 1, hx = sx(90 + (k % 3) * 52); s += E(S.lerp(hx + 18 - rnd(k) * 40, hx, u), S.lerp(y + 4, y + 70, u), 3.2, 3.2, { f: T('fe'), s: T('kemk'), w: 0.6, o: Math.min(1, (1 - u) * 5) }); }
      s += S.t(sx(116), y - 10, 'Hierro', { a: 'middle', c: 'b k' }) + S.t(sx(S.dar ? 142 : 116), y + 130, 'Precursor nucleado', { a: 'middle', c: 'k' }) + S.t(sx(258), y + 130, 'Hematíe', { a: 'middle', c: 'k' }) + S.t(sx(224), vy + 44, 'Células nuevas que pasan a la circulación (esquema)', { a: 'middle', c: 'k m' });
      /* Hb sütunu */
      const esik = q.c === 'k' ? 12 : 13, hx = S.dar ? 60 : 520, hy = S.dar ? 318 : 34, hh = S.dar ? 118 : 226, hY = (v) => hy + hh - ((v - 8) / 8) * hh;
      s += R(hx, hy, 34, hh, 8, { f: T('cam'), s: T('camk'), w: 2 }) + R(hx + 3, hY(esik - 1.6), 28, hy + hh - hY(esik - 1.6) - 3, 5, { f: T('kan') });
      [8, 10, 12, 14, 16].forEach((v) => { s += Y(p`M${hx - 6} ${hY(v)}h6`, { s: 'var(--muted)' }) + S.t(hx - 10, hY(v) + 5, v, { a: 'end', c: 'k m' }); });
      s += Y(p`M${hx - 4} ${hY(esik)}h${S.dar ? 60 : 50}`, { s: 'var(--accent)', w: 3 }) + S.t(hx + (S.dar ? 62 : 50), hY(esik) - 6, `${esik} g/dL`, { c: 'b' }) + S.t(hx + (S.dar ? 62 : 50), hY(esik) + 17, 'umbral de anemia', { c: 'k m' });
      if (q.g >= 21) s += S.ok([[hx + 17, hY(esik - 1.9)], [hx + 17, hY(esik - 0.5)]], { renk: 'accent', w: 4 });
      s += S.t(S.dar ? 122 : hx + 17, S.dar ? hy + hh - 8 : hy - 12, S.dar ? 'Hb: la flecha solo indica la dirección' : 'Hb (g/dL)', { a: S.dar ? undefined : 'middle', c: 'k' + (S.dar ? ' m' : ' b') });
      /* zaman ekseni */
      const a = 24, b = S.w - 34, ty = S.h - 44, zX = (g) => b - (g / 56) * (b - a);
      s += R(zX(56), ty - 9, zX(21) - zX(56), 18, 9, { f: 'var(--ok-soft)', s: 'var(--ok)' }) + Y(p`M${a} ${ty}H${b}`, { s: 'var(--ink)', w: 2 });
      [[56, '8 sem'], [21, '3 sem'], [0, 'Cirugía']].forEach(([g, ad]) => { s += Y(p`M${zX(g)} ${ty - 9}v18`, { s: 'var(--ink)', w: 2 }) + S.t(g === 0 ? zX(g) + 30 : zX(g), ty + 28, ad, { a: g === 0 ? 'end' : 'middle', c: 'k' }); });
      s += S.t((zX(56) + zX(21)) / 2, ty + 28, 'medición y tratamiento', { a: 'middle', c: 'k b', renk: 'ok' });
      return s + damla(zX(q.g), ty - 14, 9, T('kan'), 'var(--paper)');
    },
    metin: (q) => (q.g >= 21 ? `<b>3–8 semanas.</b> Tiempo suficiente para el tratamiento con hierro y para corregir la carencia nutricional. El hierro oral, si se administra durante suficiente tiempo y se tolera, es tan eficaz como el intravenoso. ${K8(1597)}`
      : q.g > 2 ? `<b>Menos de 3 semanas.</b> Se ha perdido la ventana ideal; el tiempo puede no bastar para el tratamiento oral. ${K8(1597)}`
      : q.g > 0 ? `<b>Últimos 2 días.</b> En cirugía cardiaca, una dosis única de eritropoyetina 2 días antes redujo la necesidad de transfusión; la cuestión de la seguridad sigue abierta. ${K8(1597)}`
      : `<b>Día de la cirugía.</b> La transfusión profiláctica de hematíes no mostró beneficios ni siquiera en la anemia grave. ${K8(1597)}`)
  });

  /* ---------- 2 · taşıyıcı sıvı ---------- */
  VIZ.kl34a_tasiyici = (el) => {
    let isi = 'oda';
    const V = { d5: [1, 4], pl: [1, 3], d02: [0, 3], d045: [0, 0], d09: [0, 0], s: [0, 0], nr: [0, 0], lr: [0, 0] };
    const bitir = SEKIL.sahne(el, {
      baslik: 'Forma del hematíe y grado de hemólisis según el líquido transportador', vb: [640, 360], vbDar: [370, 520], hareket: true,
      secenek: { id: 'v', ad: 'Líquido', liste: [{ d: 'd5', ad: 'Dextrosa al 5% en agua' }, { d: 'pl', ad: 'Plasmanate' }, { d: 'd02', ad: 'Dextrosa al 5% en suero salino al 0,2%' }, { d: 'd045', ad: 'Dextrosa al 5% en suero salino al 0,45%' }, { d: 'd09', ad: 'Dextrosa al 5% en suero salino al 0,9%' }, { d: 's', ad: 'Suero salino al 0,9%' }, { d: 'nr', ad: 'Normosol-R pH 7,4' }, { d: 'lr', ad: 'Lactato de Ringer' }] },
      ciz: (S, t, q) => {
        const h = V[q.v][isi === 'oda' ? 0 : 1], k = 1, lr = q.v === 'lr';
        const cx = S.dar ? 130 : 345, cy = S.dar ? 390 : 190, R0 = S.dar ? 118 : 140;
        let s = '';
        /* Y set */
        const bx = S.dar ? 30 : 14;
        const yy = [bx + 72, 216], a1 = egri([bx + 30, 122], [bx + 30, 165], [bx + 66, 165], yy), a2 = egri([bx + 114, 122], [bx + 114, 165], [bx + 78, 165], yy);
        s += boru(a1, S, 5, T('kan')) + boru(a2, S, 5, T('siv'));
        s += torba(bx, 28, 60, 84, { f: T('kan'), k: T('kank') }) + torba(bx + 84, 28, 60, 84, { f: T('siv'), k: T('sivk') });
        s += S.akis(a1, t, { renk: T('kank'), n: 3, r: 2.6 }) + S.akis(a2, t, { renk: T('sivk'), n: 3, r: 2.6 });
        s += R(bx + 60, 214, 24, 44, 8, { f: T('cam'), s: T('camk'), w: 1.8 }) + R(bx + 62, 238, 20, 18, 5, { f: T('kana') }) + damla(bx + 72, 224 + ((t * 18) % 12), 3, T('kan'));
        const cik = S.dar ? egri([bx + 72, 258], [bx + 72, 268], [cx, 262], [cx, cy - R0]) : egri([bx + 72, 258], [bx + 72, 320], [170, 300], [cx - R0 * 0.94, cy + 48]);
        s += boru(cik, S, 5, T('kan')) + S.akis(cik, t, { renk: T('kana'), n: 3, r: 2.6 });
        s += S.t(bx + 30, 12, 'ES', { a: 'middle', c: 'b k' }) + S.t(bx + 114, 12, 'Líquido', { a: 'middle', c: 'b k' });
        /* büyütülmüş alan */
        s += E(cx, cy, R0, R0, { f: h ? `color-mix(in srgb, ${T('kana')} ${Math.round(h * 13 * k)}%, ${T('lum')})` : T('lum'), s: T('metk'), w: 5 });
        const yer = [[-0.5, -0.5], [0.12, -0.62], [0.58, -0.3], [-0.66, 0.06], [-0.04, -0.06], [0.56, 0.28], [-0.36, 0.54], [0.2, 0.6]];
        const kopuk = [0, 0, 2, 4, 6][h], sira = [4, 1, 5, 6, 0, 2, 7, 3];
        if (lr) for (let i = 0; i < 22; i++) { const a = rnd(i) * 6.28, b = a + 1.7 + rnd(i + 30) * 2.4, r = R0 * 0.94; s += Y(p`M${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r}Q${cx + (rnd(i + 8) - 0.5) * R0} ${cy + (rnd(i + 18) - 0.5) * R0} ${cx + Math.cos(b) * r} ${cy + Math.sin(b) * r}`, { s: T('trmk'), w: 1 + rnd(i + 4) * 1.6, o: 0.85 * k }); }
        yer.forEach(([u, v], i) => {
          const x = cx + u * R0 + Math.sin(t * 0.6 + i) * 2, y = cy + v * R0 + Math.cos(t * 0.5 + i) * 2, r = R0 * 0.185;
          if (k >= 0.8 && sira.indexOf(i) < kopuk) { s += yirtik(x, y, r * 1.15, i * 50); return; }
          if (!h) { s += hucre(x, y, r, { r: i * 30, b: 0.8 }); return; }
          const sis = 1 + (h === 1 ? 0.1 : 0.24) * k, ic = (h === 1 ? 1 - 0.35 * k : 1 - k) * r * 0.5;
          s += E(x, y, r * sis, r * (0.8 + (sis - 0.8) * k), { f: T('kan'), s: T('kank'), w: 1.2 }) + (ic > 1 ? E(x, y, ic, ic * 0.9, { f: T('kana'), o: 0.8 }) : '') + E(x - r * 0.4, y - r * 0.4, r * 0.2, r * 0.12, { f: T('byz'), o: 0.5, r: -35 });
        });
        /* tüp ve derece */
        const tx = S.dar ? 276 : 530, ty = S.dar ? 60 : 70, th = 220, sp = h * 20;
        const dd = p`M${tx} ${ty}V${ty + th - 20}A20 20 0 0 0 ${tx + 40} ${ty + th - 20}V${ty}Z`, [c, def] = kirp(dd);
        s += def + Y(dd, { f: T('cam') }) + R(tx, ty + 26, 40, th, 0, { f: `color-mix(in srgb, ${T('kan')} ${Math.round(sp * k)}%, ${T('plz')})`, c }) + R(tx, ty + th - 78 + h * 10 * k, 40, 90, 0, { f: T('kank'), c }) + Y(dd, { s: T('camk'), w: 2.2 }) + R(tx - 4, ty - 8, 48, 10, 4, { f: T('met'), s: T('metk') });
        s += Y(p`M${tx + 8} ${ty + 14}V${ty + th - 30}`, { s: T('byz'), w: 3, o: 0.55 });
        [0, 1, 2, 3, 4].forEach((v) => { const yy2 = ty + th - 14 - v * 46, on = v === h; s += Y(p`M${tx + 46} ${yy2}h${on ? 14 : 8}`, { s: on ? 'var(--crit)' : 'var(--muted)', w: on ? 4 : 1.6 }) + S.t(tx + 64, yy2 + 5, v ? v + '+' : '0', { c: on ? 'b' : 'k m', renk: on ? (h ? 'crit' : 'ok') : 'muted' }); });
        s += S.t(tx + 22, ty - 18, 'Hemólisis, 30 min', { a: 'middle', c: 'b k' });
        s += S.t(tx + 22, ty + th + 22, isi === 'oda' ? 'Temperatura ambiente' : '37 °C', { a: 'middle', c: 'k' });
        if (lr) s += S.rozet(cx, cy + R0 - 4, 'red de fibrina: coágulo', { dolgu: 'warn-soft', renk: 'warn' });
        return s;
      },
      metin: (q) => { const h = V[q.v][isi === 'oda' ? 0 : 1]; return q.v === 'lr' ? `Sin hemólisis, con coágulo: el calcio puede acelerar la coagulación. ${K8('1594–1595')}` : h ? `En esta mezcla hay hemólisis <b>${h}+</b> a los 30 min. No es un transportador adecuado. ${K8(1595)}` : q.v === 'd02' ? `A temperatura ambiente no hay hemólisis; la misma mezcla a 37 °C muestra hemólisis 3+. ${K8(1595)}` : `En esta mezcla no hay hemólisis. ${K8(1595)}`; }
    });
    ekSecenek(el, 'Temperatura', [{ d: 'oda', ad: 'Temperatura ambiente' }, { d: '37', ad: '37 °C' }], (v) => { isi = v; });
    return bitir;
  };

  /* ---------- 3 · hemoglobin cetveli ---------- */
  VIZ.kl34a_esik = (el) => SEKIL.sahne(el, {
    baslik: 'Umbrales de transfusión en la regla de hemoglobina', vb: [640, 310], vbDar: [370, 306], hareket: true,
    secenek: { id: 'k', ad: 'Capa', liste: [{ d: 'rl', ad: 'Restrictiva – liberal' }, { d: 'asa', ad: 'ASA 2015' }, { d: 'nih', ad: 'NIH 1988' }] },
    param: [{ id: 'hb', ad: 'Hemoglobina', min: 4, max: 13, adim: 0.1, deger: 7.8, birim: 'g/dL' }],
    ciz: (S, t, q) => {
      const a = S.dar ? 20 : 34, b = S.w - a, X = (v) => a + ((v - 4) / 9) * (b - a), y = 214;
      let s = damar(S.dar ? 22 : 44, b, 62, 36, Math.round(q.hb * (S.dar ? 3 : 5)), t, { hr: S.dar ? 7 : 8, hiz: 0.05 });
      const bant = (x1, x2, r, sat, o = {}) => { const on = q.hb >= x1 && q.hb <= x2; return Y(p`M${X(x1)} ${y}L${X(x1)} ${y - 46}Q${(X(x1) + X(x2)) / 2} ${y - 58} ${X(x2)} ${y - 46}L${X(x2)} ${y}Z`, { f: `var(--${r}-soft)`, s: `var(--${r})`, w: on ? 3 : 1.2, o: on ? 1 : 0.6 }) + S.t(o.x ?? (X(x1) + X(x2)) / 2, y - (o.y ?? 26), sat, { a: o.a || 'middle', c: on ? 'b k' : 'k', lh: 16 }); };
      if (q.k === 'rl') s += bant(7, 8, 'accent', 'Restrictiva', { x: X(7.5) - (S.dar ? 12 : 0), y: 64 }) + bant(9, 10, 'c-basic', 'Liberal', { x: X(9.5) + (S.dar ? 6 : 0), y: 64 });
      else if (q.k === 'asa') s += bant(4, 5.95, 'crit', ['casi', 'siempre']) + bant(6, 10, 'accent', 'según el paciente', { x: X(S.dar ? 8 : 7) }) + bant(10.05, 13, 'ok', 'rara vez') + Y(p`M${X(8)} ${y - 50}V${y - 72}`, { s: 'var(--accent)', w: 3, d: '6 5' }) + S.t(X(8), y - 78, 'restrictiva: &lt;8', { a: 'middle', c: 'b k' });
      else s += bant(4, 6.95, 'crit', ['en la anemia aguda', 'con frecuencia']) + bant(10.05, 13, 'ok', ['en sanos', 'rara vez']) + Y(p`M${X(5.9)} ${y - 50}V${y - 70}`, { s: 'var(--crit)', w: 2.5, d: '5 4' }) + S.t(X(5.9), y - 76, '5,9: O₂ esplácnico insuficiente', { a: S.dar ? 'start' : 'middle', c: 'k' });
      /* cetvel */
      s += R(a - 10, y, b - a + 20, 44, 5, { f: T('kem'), s: T('kemk'), w: 1.8 });
      for (let i = 0; i <= 90; i += S.dar ? 5 : 1) { const v = 4 + i / 10, u = i % 10 === 0 ? 17 : i % 5 === 0 ? 12 : 7; s += Y(p`M${X(v)} ${y + 1}v${u}`, { s: T('koy'), w: i % 10 === 0 ? 1.8 : 0.9 }); if (i % 10 === 0) s += S.t(X(v), y + 36, v, { a: 'middle', c: 'b k', renk: T('koy') }); }
      s += Y(p`M${X(q.hb)} ${y - 4}V${y + 50}`, { s: 'var(--crit)', w: 2.5 }) + Y(p`M${X(q.hb) - 9} ${y + 60}L${X(q.hb)} ${y + 46}L${X(q.hb) + 9} ${y + 60}Z`, { f: 'var(--crit)', s: 'var(--crit)' });
      s += S.t(sinir(X(q.hb), 46, S.w - 46), y + 80, vir(q.hb) + ' g/dL', { a: 'middle', c: 'b' });
      return s;
    },
    metin: (q) => {
      const h = q.hb, b = h < 6 ? `ASA: la transfusión está indicada casi siempre, sobre todo si la anemia es aguda. ${K8(1598)}`
        : h < 8 ? `Está por debajo del umbral restrictivo de la ASA (&lt;8 g/dL); la decisión depende de la hemorragia en curso, la cardiopatía y la oxigenación. ${K8('1597–1598')}`
        : h <= 10 ? `El umbral liberal suele ser de 9–10 g/dL y el restrictivo, de 7–8 g/dL. La decisión no se basa en un solo número. En la mayoría de los ensayos aleatorizados el enfoque liberal no aportó beneficio. ${K8('1597–1598')}`
        : `ASA: rara vez indicada. ${K8(1598)}`;
      return `<b>${vir(h)} g/dL.</b> ${b}${q.k === 'nih' ? ` NIH: en la anemia aguda, por debajo de 7 suele ser necesaria la transfusión y, en el paciente sano, por encima de 10 rara vez lo es; el paciente con anemia crónica puede tolerar valores inferiores a 6–7. ${K8(1595)}` : ''}`;
    }
  });

  /* ---------- 4 · kan kaybı ---------- */
  const SINIF = [
    { ad: 'I', nb: '100', hz: 100, kb: 'Normal', ss: '14–20', id: '30', iu: 0.62, bl: 'algo ansioso', sv: 'cristaloide', amp: 1, orta: 0 },
    { ad: 'II', nb: '100', hz: 100, kb: 'Normal', ss: '20–30', id: '20–30', iu: 0.46, bl: 'ligeramente ansioso', sv: 'cristaloide', amp: 0.62, orta: 0 },
    { ad: 'III', nb: '120', hz: 120, kb: 'Disminuida', ss: '30–40', id: '5–10', iu: 0.16, bl: 'ansioso, confuso', sv: 'cristaloide ± sangre', amp: 0.42, orta: 11 },
    { ad: 'IV', nb: '≥140', hz: 140, kb: 'Disminuida', ss: '35', id: 'Önemsiz', iu: 0.03, bl: 'confuso, letárgico', sv: 'cristaloide ± sangre', amp: 0.25, orta: 17 }];
  const sinifi = (k) => (k <= 15 ? 0 : k <= 30 ? 1 : k < 40 ? 2 : 3);
  const ekgY = (u) => (u > 0.08 && u < 0.2 ? -3 * Math.sin((u - 0.08) / 0.12 * Math.PI) : u > 0.26 && u < 0.29 ? 3 : u >= 0.29 && u < 0.33 ? -24 : u >= 0.33 && u < 0.37 ? 8 : u > 0.5 && u < 0.72 ? -6 * Math.sin((u - 0.5) / 0.22 * Math.PI) : 0);
  const artY = (u) => { const a = u < 0.16 ? Math.sin(u / 0.16 * Math.PI / 2) : u < 0.42 ? 1 - (u - 0.16) * 2 : u < 0.5 ? 0.48 + Math.sin((u - 0.42) / 0.08 * Math.PI) * 0.1 : 0.48 * (1 - (u - 0.5) / 0.5); return -a * 34; };
  const iz = (S, x1, x2, y, bp, t, hz, fn) => { const a = []; for (let x = x1; x <= x2; x += 1.5) a.push([x, y + fn((((x - x1) / bp - t * hz / 60) % 1 + 1) % 1)]); return a; };
  function kalp(x, y, s, at) {
    const z = s * (1 - at * 0.05), V = (d, f, k, w) => Y(d, { s: k, w: w + 3 }) + Y(d, { s: f, w });
    return `<g transform="translate(${yv(x)} ${yv(y)}) scale(${z.toFixed(3)})">`
      + V('M-36 -30L-40 -92', T('ven'), T('cek'), 15) + V('M-2 -36C-8 -84 10 -100 32 -92C50 -84 52 -66 52 -40', T('kan'), T('kank'), 17) + Y('M4 -94L0 -112M20 -98L22 -116M34 -94L42 -110', { s: T('kan'), w: 7 })
      + V('M14 -32C14 -56 26 -64 46 -66', T('ven'), T('cek'), 14)
      + Y('M-10 -46C-42 -60 -68 -34 -60 2C-52 38 -14 60 22 72C48 58 64 20 56 -14C50 -42 20 -54 -10 -46Z', { f: T('kan'), s: T('kank'), w: 2.5 })
      + Y('M-52 -30C-64 -10 -56 18 -40 34C-34 10 -34 -18 -30 -44Z', { f: T('kank'), o: 0.45 }) + Y('M14 -44C6 -10 8 30 22 70M10 -6C24 2 34 14 40 32M9 14C-4 22 -14 30 -24 46M12 -26C28 -24 42 -14 50 2', { s: T('plz'), w: 2.6, o: 0.9 }) + Y('M-30 -44C-34 -14 -34 14 -22 46', { s: T('kank'), w: 2 }) + Y('M30 -34Q46 -24 48 -6', { s: T('byz'), w: 4, o: 0.3 }) + '</g>';
  }
  const kayipSahne = (el) => SEKIL.sahne(el, {
    baslik: 'Clase de hemorragia y hallazgos según el porcentaje de pérdida sanguínea', vb: [640, 408], vbDar: [370, 640], hareket: true,
    param: [{ id: 'k', ad: 'Pérdida de sangre (%)', min: 0, max: 50, adim: 1, deger: 20 }],
    ciz: (S, t, q) => {
      const n = sinifi(q.k), c = SINIF[n], d = 1 - (q.k / 50) * 0.6, kx = S.dar ? 100 : 108, ky = 128;
      let s = '';
      /* aort, dallar ve venler: dış çizgi normal çap, dolgu kalan hacim */
      const dal = [[[kx + 8, ky + 40], [kx + 8, 270], 19, 'kan'], [[kx + 8, 268], [kx - 22, 326], 12, 'kan'], [[kx + 8, 268], [kx + 38, 326], 12, 'kan'], [[kx + 8, 226], [kx + 62, 244], 10, 'kan'], [[kx + 8, 226], [kx - 30, 240], 10, 'kan'],
        [[kx - 34, ky + 10], [kx - 34, 276], 21, 'ven'], [[kx - 34, 274], [kx - 60, 326], 13, 'ven'], [[kx - 34, 236], [kx - 74, 248], 10, 'ven']];
      dal.forEach(([a, b, w]) => { s += Y(S.d([a, b]), { s: T('camk'), w: w + 4, o: 0.55 }); });
      dal.forEach(([a, b, w]) => { s += Y(S.d([a, b]), { s: T('lum'), w: w + 1 }); });
      dal.forEach(([a, b, w, r]) => { s += Y(S.d([a, b]), { s: T(r), w: Math.max(2.5, w * (r === 'ven' ? d * d : d)) }); });
      s += S.akis([[kx + 8, ky + 60], [kx + 8, 268], [kx + 38, 322]], t, { renk: T('kana'), n: 4, r: 2.4, hiz: 0.45 }) + S.akis([[kx - 34, 272], [kx - 34, ky + 40]], t, { renk: T('siv'), n: 3, r: 2.4, hiz: 0.35 });
      s += kalp(kx, ky, 0.94, Math.max(0, Math.sin(t * c.hz / 60 * 6.283)));
      s += S.t(kx, 350, 'Relleno: volumen restante', { a: 'middle', c: 'k m' });
      /* toplanan kan */
      const ox = S.dar ? 222 : 244, oy = 50, oh = 250;
      s += olcekli(ox, oy, 68, oh, (q.k * 50) / 2500, T('kan'), [750, 1500, 2000], 2500);
      [[750, '750'], [1500, '1500'], [2000, '2000']].forEach(([v, ad]) => { s += S.t(ox + 73, oy + oh - (v / 2500) * oh + 5, ad, { c: 'k m' }); });
      s += S.t(ox + 34, oy + oh + 22, `${q.k * 50} mL`, { a: 'middle', c: 'b' }) + S.t(ox + 34, oy - 20, 'Pérdida', { a: 'middle', c: 'b k' });
      /* monitör */
      const mx = S.dar ? 10 : 368, my = S.dar ? 372 : 20, mw = S.dar ? 350 : 262, mh = S.dar ? 142 : 176, ex = mx + mw - 92;
      s += R(mx, my, mw, mh, 12, { f: T('met'), s: T('metk'), w: 2 }) + R(mx + 9, my + 9, mw - 18, mh - 18, 5, { f: T('ekr') });
      const bp = 4800 / c.hz, r1 = my + mh * 0.3, r2 = my + mh * (S.dar ? 0.6 : 0.69);
      s += Y(S.d(iz(S, mx + 18, ex - 6, r1, bp, t, c.hz, ekgY)), { s: T('yes'), w: 2 }) + Y(S.d(iz(S, mx + 18, ex - 6, r2 + c.orta, bp, t, c.hz, (u) => artY(u) * c.amp)), { s: T('kana'), w: 2.2 }) ;
      s += S.t(ex, my + 27, 'Pulso (lpm)', { c: 'k', renk: T('yes') }) + `<g transform="translate(${ex} ${my + 54}) scale(1.6)">${S.t(0, 0, c.nb, { c: 'b', renk: T('yes') })}</g>`;
      s += S.t(ex, r2 - 12, 'PA', { c: 'k', renk: T('kana') }) + S.t(ex, r2 + 8, c.kb, { c: 'b', renk: T('kana') });
      s += S.t(mx + 18, my + mh - 16, `FR ${c.ss} resp/min`, { c: 'k b', renk: T('cam2') });
      /* idrar torbası */
      const ix = S.dar ? 30 : 384, iy = S.dar ? 530 : 218;
      s += torba(ix, iy, 60, S.dar ? 56 : 84, { f: T('plz'), ust: T('trm'), k: T('camk'), dol: c.iu, etiket: false }) + S.t(ix + 76, iy + 18, 'Diuresis', { c: 'b k' }) + S.t(ix + 76, iy + 38, c.id === 'Insignificante' ? c.id : c.id + ' mL/h', {}) ;
      s += S.t(S.dar ? 222 : ix + 76, S.dar ? iy + 18 : iy + 64, 'Estado mental', { c: 'b k' }) + S.t(S.dar ? 222 : ix + 76, S.dar ? iy + 38 : iy + 84, c.bl, { c: 'k' });
      /* sınıf çubuğu */
      const a = 22, b = S.w - 22, ry = S.h - 28, X = (v) => a + (v / 50) * (b - a), rr = ['ok', 'warn', 'crit', 'crit'];
      [[0, 15], [15, 30], [30, 40], [40, 50]].forEach(([u, v], i) => { s += R(X(u) + 1, ry - 10, X(v) - X(u) - 2, 20, 4, { f: `var(--${rr[i]}${i === n ? '' : '-soft'})`, s: `var(--${rr[i]})` }) + S.t((X(u) + X(v)) / 2, ry + 5, SINIF[i].ad, { a: 'middle', c: 'b k', renk: i === n ? 'paper' : 'ink' }); });
      [15, 30, 40].forEach((v) => { s += S.t(X(v), ry + 26, v + '\x25', { a: 'middle', c: 'k m' }); });
      return s + Y(p`M${X(q.k) - 8} ${ry - 24}L${X(q.k) + 8} ${ry - 24}L${X(q.k)} ${ry - 12}Z`, { f: 'var(--ink)' });
    },
    metin: (q) => { const c = SINIF[sinifi(q.k)]; return `<b>Pérdida del ${q.k}%, clase ${c.ad}.</b> Pulso ${c.nb} lpm, presión arterial ${c.kb.toLowerCase()}, FR ${c.ss} resp/min, diuresis ${c.id === 'Insignificante' ? 'insignificante' : c.id + ' mL/h'}. Líquidos: ${c.sv} (regla 3:1). ${K8(1596)}`; }
  });
  const tahminSahne = (el) => SEKIL.sahne(el, {
    baslik: 'Pérdida de sangre estimada y real', vb: [640, 330], vbDar: [370, 340],
    ciz: (S) => {
      const w = S.dar ? 92 : 120, h = 220, y = 52, x1 = S.dar ? 62 : 150, x2 = S.dar ? 222 : 380;
      let s = '';
      [0, 200, 400, 600, 800, 1000].forEach((v) => { const yy = y + h - (v / 1000) * h; s += `<line x1="${x1 - 14}" x2="${x2 + w + 14}" y1="${yy}" y2="${yy}" class="sk-izgara"/>` + S.t(x1 - 20, yy + 5, v, { a: 'end', c: 'k m' }); });
      [[x1, 860, 'Estimada'], [x2, 600, 'Real']].forEach(([x, v, ad]) => { s += olcekli(x, y, w, h, v / 1000, T('kan'), [200, 400, 600, 800], 1000) + S.t(x + w / 2, y + h + 26, ad, { a: 'middle', c: 'b' }) + S.t(x + w / 2, y + h - (v / 1000) * h + 34, `≈${v} mL`, { a: 'middle', c: 'b', renk: T('byz') }); });
      const yk = (v) => y + h - (v / 1000) * h, ax = x2 + w / 2;
      return s + S.cizgi([[x1 + w + 4, yk(860)], [ax + 20, yk(860)]], { renk: 'accent', w: 2, kesik: true }) + S.ok([[ax, yk(612)], [ax, yk(850)]], { renk: 'accent', w: 3, cift: true }) + S.t(x1 - 20, 24, 'Pérdida de sangre (mL)', { c: 'k', a: S.dar ? 'start' : 'middle' });
    },
    metin: () => `En la cirugía de columna, los anestesiólogos sobrestimaron la pérdida. La pérdida se sobrestimó hasta en un 40%. Los valores se han leído del gráfico y son aproximados. ${K8(1596)}`
  });
  VIZ.kl34a_kayip = (el) => gorunumler(el, [{ ad: 'Al aumentar la pérdida', yap: kayipSahne }, { ad: '¿Estimación o medición?', yap: tahminSahne }]);

  /* ---------- 5 · sürekli hemoglobin ---------- */
  VIZ.kl34a_sphb = (el) => {
    let blok = false;
    const bitir = SEKIL.sahne(el, {
      baslik: 'Sensor de dedo y tendencia de la hemoglobina medida de forma continua', vb: [640, 330], vbDar: [370, 530], hareket: true, sure: 10,
      secenek: { id: 'd', ad: 'Evolución', liste: [{ d: 'ani', ad: 'Caída brusca' }, { d: 'dur', ad: 'Estable' }] },
      param: [{ id: 'pi', ad: 'Índice de perfusión', min: 1, max: 8, adim: 0.5, deger: 6, birim: '%' }],
      ciz: (S, t, q) => {
        const pi = q.pi, say = 34, fr = Math.min(1, 0.3 + t / 7), hb = (u) => (q.d === 'dur' ? 11 : 11 - 1.5 * sinir((u - 0.55) / 0.12, 0, 1));
        const band = 1.5, pO = sinir((5.5 - pi) / 8, 0, 0.45) * (blok ? 0.5 : 1);
        const fx = S.dar ? 8 : 4, fy = S.dar ? 50 : 92, at = 0.5 + 0.5 * Math.sin(t * 7);
        let s = '';
        /* parmak ve klips prob */
        const ten = `color-mix(in srgb, ${T('kan')} ${Math.round(6 + pi * 4)}%, ${T('doku')})`;
        s += Y(p`M${fx} ${fy + 36}C${fx + 60} ${fy + 30} ${fx + 108} ${fy + 34} ${fx + 136} ${fy + 42}C${fx + 168} ${fy + 50} ${fx + 168} ${fy + 88} ${fx + 136} ${fy + 94}C${fx + 100} ${fy + 100} ${fx + 50} ${fy + 102} ${fx} ${fy + 104}Z`, { f: ten, s: T('dokuk'), w: 2 });
        s += Y(p`M${fx + 112} ${fy + 41}C${fx + 136} ${fy + 41} ${fx + 152} ${fy + 48} ${fx + 154} ${fy + 60}C${fx + 140} ${fy + 60} ${fx + 122} ${fy + 56} ${fx + 112} ${fy + 41}Z`, { f: T('byz'), s: T('dokuk'), w: 1.2, o: 0.9 }) + Y(p`M${fx + 66} ${fy + 40}q4 10 0 22M${fx + 74} ${fy + 40}q4 9 0 18`, { s: T('dokuk'), w: 1.4 });
        const art = egri([fx, fy + 78], [fx + 50, fy + 84], [fx + 90, fy + 68], [fx + 142, fy + 74]);
        s += Y(S.d(art), { s: T('kan'), w: 1.5 + pi * 0.9 + at, o: 0.85 }) + S.akis(art, t, { renk: T('kana'), n: Math.round(2 + pi / 2), r: 2.2, hiz: 0.2 + pi * 0.05 });
        s += Y(p`M${fx + 96} ${fy + 10}L${fx + 166} ${fy + 16}Q${fx + 182} ${fy + 18} ${fx + 182} ${fy + 34}L${fx + 172} ${fy + 38}Q${fx + 140} ${fy + 26} ${fx + 96} ${fy + 32}Z`, { f: T('met'), s: T('metk'), w: 2 }) + Y(p`M${fx + 96} ${fy + 126}L${fx + 166} ${fy + 122}Q${fx + 182} ${fy + 120} ${fx + 182} ${fy + 102}L${fx + 172} ${fy + 98}Q${fx + 140} ${fy + 108} ${fx + 96} ${fy + 106}Z`, { f: T('met'), s: T('metk'), w: 2 }) + E(fx + 180, fy + 68, 7, 34, { f: T('metk'), s: T('metk') });
        s += Y(p`M${fx + 122} ${fy + 31}L${fx + 142} ${fy + 31}L${fx + 150} ${fy + 104}L${fx + 114} ${fy + 104}Z`, { f: T('kan'), o: 0.2 + at * 0.2 }) + R(fx + 124, fy + 24, 16, 8, 2, { f: T('kan'), s: T('kank') }) + R(fx + 120, fy + 103, 24, 8, 2, { f: T('ekr'), s: T('metk') });
        if (blok) s += Y(p`M${fx + 14} ${fy - 14}L${fx + 34} ${fy + 48}`, { s: T('metk'), w: 2.4 }) + R(fx - 2, fy - 44, 18, 30, 3, { f: T('cam'), s: T('camk') }).replace('/>', ` transform="rotate(-18 ${fx + 8} ${fy - 14})"/>`) + E(fx + 36, fy + 54, 13, 9, { f: T('siv'), s: T('sivk'), o: 0.85 });
        s += S.t(fx + 86, fy + 152, `IP ${vir(pi)}%${blok ? ' (con bloqueo)' : ''}`, { a: 'middle', c: 'b' });
        const px = fx + 14, pw = 144, pX = (v) => px + (v / 8) * pw;
        s += R(px, fy + 164, pw, 12, 6, { f: T('cam'), s: T('camk') }) + R(px, fy + 164, pX(pi) - px, 12, 6, { f: pi > 5 ? 'var(--ok)' : pi >= 4 ? 'var(--warn)' : 'var(--crit)' }) + R(pX(4), fy + 160, pX(5) - pX(4), 20, 2, { s: 'var(--ink)', w: 1.8 }) + S.t(pX(4.5), fy + 196, '4–5%', { a: 'middle', c: 'k m' });
        /* monitör */
        const mx = S.dar ? 6 : 206, my = S.dar ? 266 : 14, mw = S.dar ? 358 : 428, mh = S.dar ? 258 : 302, gx = mx + 46, gw = mw - 64, gy = my + 62, gh = mh - 102;
        const kab = S.dar ? [[fx + 187, fy + 68], [290, fy + 68], [290, my]] : [[fx + 187, fy + 68], [mx, fy + 68]];
        s += Y(S.d(kab), { s: T('metk'), w: 5 });
        s += R(mx, my, mw, mh, 14, { f: T('met'), s: T('metk'), w: 2 }) + R(mx + 10, my + 10, mw - 20, mh - 20, 6, { f: T('ekr') });
        const X = (u) => gx + u * gw, Yh = (v) => gy + gh - ((v - 7) / 7) * gh;
        [8, 10, 12, 14].forEach((v) => { s += Y(p`M${gx} ${Yh(v)}h${gw}`, { s: T('metk'), w: 0.8, o: 0.5 }) + S.t(gx - 8, Yh(v) + 5, v, { a: 'end', c: 'k', renk: T('met') }); });
        const ust = [], alt = []; for (let i = 0; i <= 50; i++) { const u = i / 50; ust.push([X(u), Yh(hb(u) + band)]); alt.unshift([X(u), Yh(hb(u) - band)]); }
        s += Y(S.d(ust.concat(alt)) + 'Z', { f: T('cam2'), o: 0.2, s: T('cam2'), w: 1 });
        const iziy = []; let son = 11;
        for (let i = 0; i <= say; i++) { const u = i / say; if (u > fr) break; let e = (rnd(i + 5) - 0.5) * 1.3 * band; const ay = rnd(i + 201) < pO; if (ay) e = (rnd(i + 77) > 0.5 ? 1 : -1) * (band + 0.35 + rnd(i + 31) * 0.8); son = hb(u) + (i === 0 || i === say ? 0 : e); iziy.push([X(u), Yh(son), ay]); }
        if (iziy.length > 1) s += Y(S.d(iziy), { s: T('yes'), w: 1.4, o: 0.6 });
        iziy.forEach(([x, y, ay]) => { s += E(x, y, 3.6, 3.6, { f: ay ? T('kana') : T('yes') }); });
        [0.05, 0.35, 0.8].forEach((u) => { if (u <= fr) { const x = X(u), y = Yh(hb(u)); s += Y(p`M${x} ${y - 8}L${x + 8} ${y}L${x} ${y + 8}L${x - 8} ${y}Z`, { f: T('sar'), s: T('ekr'), w: 1.5 }); } });
        s += S.t(mx + 22, my + 36, 'SpHb g/dL', { c: 'b k', renk: T('yes') }) + `<g transform="translate(${mx + 106} ${my + 42}) scale(1.6)">${S.t(0, 0, vir(son), { c: 'b', renk: T('yes') })}</g>`;
        s += Y(p`M${mx + mw - 138} ${my + 24}l7 7l-7 7l-7 -7Z`, { f: T('sar') }) + S.t(mx + mw - 124, my + 36, 'laboratorio', { c: 'k', renk: T('sar') });
        s += S.t(gx + gw, my + mh - 20, 'tiempo →', { a: 'end', c: 'k', renk: T('met') }) + S.t(gx, my + mh - 20, 'banda de ejemplo: ±1,5 g/dL', { c: 'k', renk: T('cam2') });
        return s;
      },
      metin: (q) => { const pi = q.pi; return `${q.d === 'ani' ? `<b>11 → 9,5 g/dL.</b> Busque la causa de un cambio brusco de 1–2 g/dL. ${K8(1597)}` : '<b>Evolución estable.</b>'} ${pi < 4 ? `Poco flujo en el dedo: el valor es menos fiable. ${K8(1596)}` : pi <= 5 ? `El IP está en la zona límite (4–5%). ${K8(1596)}` : `Con un IP superior al 4–5%, la exactitud mejora. ${K8(1596)}`}${blok ? ` Con un bloqueo digital, el número de valores correctos aumenta durante varias horas. ${K8(1596)}` : ''}`; }
    });
    ekSecenek(el, 'Bloqueo digital', [{ d: '0', ad: 'Sin bloqueo' }, { d: '1', ad: 'Bloqueo digital (bupivacaína)' }], (v) => { blok = v === '1'; });
    return bitir;
  };

  /* ---------- 6 · trombosit sayısı ve kanama ---------- */
  const SUTUN = [[0, 50, 5, 5], [50, 75, 7, 11], [75, 100, 3, 14], [100, 120, 0, 21]];
  const sutunu = (n) => (n < 50 ? 0 : n < 75 ? 1 : n <= 100 ? 2 : 3);
  VIZ.kl34a_trombosit = (el) => SEKIL.grafik(el, {
    baslik: 'Proporción de pacientes con hemorragia según el recuento de plaquetas', vb: [640, 370], vbDar: [380, 400],
    x: { min: 0, max: 120, ad: 'Recuento de plaquetas (×10⁹/L)', adimlar: [0, 25, 50, 75, 100] }, y: { min: 0, max: 112, ad: 'Pacientes con hemorragia (%)', adimlar: [0, 25, 50, 75, 100] },
    param: [{ id: 'n', ad: 'Recuento de plaquetas', min: 1, max: 120, adim: 1, deger: 60, birim: '×10⁹/L' }],
    secenek: { id: 'd', ad: 'Situación', liste: [{ d: 'c', ad: 'Quirúrgica–obstétrica' }, { d: 'k', ad: 'Quimioterapia' }, { d: 'l', ad: 'PL, biopsia de médula ósea' }, { d: 'b', ad: 'Neurocirugía' }] },
    bolgeler: (q) => ({ c: [{ x1: 50, x2: 100, renk: 'accent-soft' }], l: [{ x1: 20, x2: 30, renk: 'accent-soft' }], k: [], b: [] }[q.d]),
    dikey: (q) => ({ c: [{ x: 50, renk: 'accent' }, { x: 100, renk: 'accent' }], l: [{ x: 20, renk: 'accent' }, { x: 30, renk: 'accent' }], k: [{ x: 10, renk: 'accent' }, { x: 20, renk: 'clin' }], b: [{ x: 100, renk: 'accent' }] }[q.d]),
    ek: (S, q, X, Yy) => {
      const on = sutunu(q.n); let s = '';
      SUTUN.forEach(([a, b, k, n], i) => {
        const x = X(a) + 2, w = X(b) - X(a) - 4, o = k / n * 100, y = Yy(o);
        if (k) { s += R(x, y, w, Yy(0) - y, 3, { f: 'var(--crit)', s: 'var(--crit)', w: i === on ? 3 : 1, o: i === on ? 0.85 : 0.35 }); }
        else s += Y(p`M${x} ${Yy(0)}h${w}`, { s: 'var(--ok)', w: 5 });
        s += S.t(!i && (q.d === 'k' || q.d === 'l') ? X(38) : x + w / 2, y - (S.dar ? 24 : 10), S.dar ? [`${k}/${n}`, `${Math.round(o)}%`] : `${k}/${n} (${Math.round(o)}%)`, { a: 'middle', c: 'b k', lh: 16 });
      });
      if (q.d === 'c') s += S.t(X(75), Yy(S.dar ? 100 : 98), 'según el riesgo de hemorragia', { a: 'middle', c: 'b k', renk: 'accent-ink' });
      else if (q.d === 'b') s += S.t(X(100) - 6, Yy(S.dar ? 100 : 98), 'objetivo 100', { a: 'end', c: 'b k', renk: 'accent-ink' });
      else (q.d === 'l' ? [[30, 'intervalo 20–30', 84]] : [[10, 'profilaxis a 10', 84], [20, '&lt;20 y hemorragia', 48]]).forEach(([v, ad, yy]) => { const w = ad.length * 7.4 + 14; s += S.rozet(X(v) + w / 2 + 2, Yy(yy), ad, { w, dolgu: 'paper', renk: 'accent' }); });
      const x = X(q.n), yb = Yy(0);
      return s + Y(p`M${x} ${yb}V${Yy(4)}`, { s: 'var(--ink)', w: 2 }) + Y(p`M${x - 8} ${yb - 22}Q${x - 12} ${yb - 12} ${x - 5} ${yb - 8}Q${x} ${yb - 2} ${x + 6} ${yb - 8}Q${x + 13} ${yb - 13} ${x + 7} ${yb - 21}Q${x} ${yb - 29} ${x - 8} ${yb - 22}Z`, { f: T('trm'), s: T('koy'), w: 1.8 }) + [0, 1, 2, 3].map((i) => E(x - 4 + i * 3, yb - 14 + (i % 2 ? -3 : 2), 1.4, 1.4, { f: T('cek') })).join('');
    },
    okuma: (q) => {
      const [, , k, n] = SUTUN[sutunu(q.n)], v = q.n;
      const d = { c: v < 50 ? 'por debajo del límite inferior (50) en un paciente quirúrgico/obstétrico: suele estar indicada' : v <= 100 ? 'en la zona intermedia (50–100): la decisión depende del riesgo de hemorragia' : 'por encima del límite superior (100): rara vez indicada',
        k: v < 10 ? 'por debajo del umbral de profilaxis en quimioterapia (10); si hay hemorragia clínica, también suele ser necesaria la transfusión' : v < 20 ? 'en el umbral de profilaxis (10) o por encima; si hay hemorragia clínica, por debajo de 20 suele ser necesaria la transfusión' : 'por encima del umbral de profilaxis (10), 20 o más',
        l: v < 20 ? 'por debajo del intervalo del procedimiento en K8 (20–30)' : v <= 30 ? 'dentro del intervalo del procedimiento en K8 (20–30)' : 'por encima del intervalo del procedimiento en K8 (20–30)',
        b: v < 100 ? 'por debajo del objetivo de neurocirugía (100)' : 'en el objetivo de neurocirugía (100) o por encima' }[q.d];
      return `<b>${v} ×10⁹/L:</b> ${d}. En la Tabla 49.10, en este intervalo sangraron ${k}/${n} pacientes; esta proporción no es específica del procedimiento elegido. ${K8(1599)}`;
    }
  });

  /* ---------- 7 · plazma ve kriyopresipitat ---------- */
  const PAR = {
    fib: ['Fibrinógeno', (x, y, a) => `<g transform="rotate(${a} ${yv(x)} ${yv(y)})">` + Y(p`M${x - 9} ${y}h18`, { s: T('kank'), w: 2 }) + [-9, 0, 9].map((k) => E(x + k, y, 3, 3, { f: T('kan'), s: T('kank'), w: 0.7 })).join('') + '</g>'],
    f8: ['Factor VIII', (x, y) => E(x, y, 5, 5, { f: T('sivk'), s: T('byz'), w: 1 })],
    vwf: ['FvW', (x, y, a) => `<g transform="rotate(${a} ${yv(x)} ${yv(y)})">` + Y(p`M${x - 14} ${y}q3.5 -7 7 0t7 0t7 0t7 0`, { s: T('cek'), w: 3 }) + '</g>'],
    f13: ['Factor XIII', (x, y) => Y(p`M${x} ${y - 6}L${x + 5.5} ${y + 4}L${x - 5.5} ${y + 4}Z`, { f: T('fe'), s: T('byz'), w: 0.8 })],
    fn: ['Fibronectina', (x, y, a) => `<g transform="rotate(${a} ${yv(x)} ${yv(y)})">` + Y(p`M${x - 7} ${y - 6}L${x} ${y + 5}L${x + 7} ${y - 6}`, { s: T('dmrk'), w: 2.6 }) + '</g>'],
    f5: ['Factor V', (x, y) => R(x - 4.5, y - 4.5, 9, 9, 1.5, { f: T('yesk'), s: T('byz'), w: 1 })],
    ot: ['Otras proteínas', (x, y) => E(x, y, 2.6, 2.6, { f: T('metk') })]
  };
  const ICERIK = { tdp: { fib: 8, f8: 12, vwf: 5, f13: 5, fn: 5, f5: 10, ot: 26 }, pf: { fib: 8, f8: 9, vwf: 5, f13: 5, fn: 5, f5: 9, ot: 26 } };
  VIZ.kl34a_plazma = (el) => SEKIL.sahne(el, {
    baslik: 'Contenido de los productos plasmáticos y del crioprecipitado', vb: [640, 400], vbDar: [370, 604], hareket: true,
    secenek: { id: 'u', ad: 'Producto', liste: [{ d: 'tdp', ad: 'PFC' }, { d: 'pf', ad: 'PF24' }, { d: 'kr', ad: 'Crioprecipitado' }] },
    param: [{ id: 'f', ad: 'Fibrinógeno', min: 0, max: 300, adim: 5, deger: 90, birim: 'mg/dL' }],
    ciz: (S, t, q) => {
      const kr = q.u === 'kr'; let s = '';
      /* saat ve donmuş torba */
      const cx = S.dar ? 60 : 66, cy = 66, r = 42, sa = q.u === 'pf' ? 24 : 8, ac = (sa / 24) * 2 * Math.PI, son = [cx + r * Math.sin(ac * 0.9999), cy - r * Math.cos(ac * 0.9999)];
      s += E(cx, cy, r + 6, r + 6, { f: T('met'), s: T('metk'), w: 2 }) + E(cx, cy, r, r, { f: T('byz') }) + (sa === 24 ? E(cx, cy, r, r, { f: T('sivk'), o: 0.6 }) : Y(p`M${cx} ${cy}L${cx} ${cy - r}A${r} ${r} 0 ${sa > 12 ? 1 : 0} 1 ${son[0]} ${son[1]}Z`, { f: T('sivk'), o: 0.6 }));
      for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12; s += Y(p`M${cx + (r - 5) * Math.sin(a)} ${cy - (r - 5) * Math.cos(a)}L${cx + r * Math.sin(a)} ${cy - r * Math.cos(a)}`, { s: T('koy'), w: i % 3 ? 1 : 2.4 }); }
      const el2 = Math.min(1, t / 2.5) * ac; s += Y(p`M${cx} ${cy}L${cx + (r - 10) * Math.sin(el2)} ${cy - (r - 10) * Math.cos(el2)}`, { s: T('kank'), w: 3 }) + E(cx, cy, 3.5, 3.5, { f: T('koy') });
      s += S.t(cx, cy + 68, `en ${sa} horas`, { a: 'middle', c: 'b k' });
      const dx = cx - 32, dy = 164;
      s += torba(dx, dy, 64, 94, { f: `color-mix(in srgb, ${T('plz')} 55%, ${T('siv')})`, k: T('sivk'), ic: () => { let z = ''; for (let i = 0; i < 12; i++) { const x = dx + rnd(i) * 64, y = dy + 8 + rnd(i + 12) * 84, b = 5 + rnd(i + 6) * 4; for (let k = 0; k < 3; k++) { const a = k * 1.047 + i; z += Y(p`M${x - b * Math.cos(a)} ${y - b * Math.sin(a)}L${x + b * Math.cos(a)} ${y + b * Math.sin(a)}`, { s: T('byz'), w: 1.3, o: 0.9 }); } } return z; } });
      s += S.t(cx, dy + 124, 'plasma congelado', { a: 'middle', c: 'k' });
      /* ana torba */
      const bx = S.dar ? 132 : 156, by = 34, bw = S.dar ? 128 : 150, bh = 236;
      s += S.ok([[dx + 70, dy + 44], [bx - 8, dy + 44]], { renk: 'muted', w: 3 });
      const dizi = (say, x, y, w, h, tn, dib) => { let z = '', k = tn; Object.keys(say).reverse().forEach((ad) => { for (let i = 0; i < say[ad]; i++) { k++; const X0 = x + 12 + rnd(k * 3.1) * (w - 24) + Math.sin(t * 0.7 + k) * 2; let y0 = y + 14 + rnd(k * 1.7 + 5) * (h - 28) + Math.cos(t * 0.6 + k) * 2; if (dib && dib(ad, i)) y0 = y0 + (y + h - 8 - rnd(k) * 20 - y0) * sinir(t / 4, 0, 1); z += PAR[ad][1](X0, y0, Math.round(rnd(k + 2) * 180)); } }); return z; };
      const ICR = ICERIK[kr ? 'tdp' : q.u];
      s += torba(bx, by, bw, bh, { f: T('plz'), k: T('plzk'), etiket: false, ic: () => (kr ? E(bx + bw / 2, by + bh, bw * 0.55, 34 * sinir(t / 4, 0.2, 1), { f: T('trm'), o: 0.9 }) : '') + dizi(ICR, bx, by + 12, bw, bh - 12, 10, kr ? (ad) => ad !== 'f5' && ad !== 'ot' : null) });
      s += S.t(bx + bw / 2, by + bh + (kr ? 62 : 46), kr ? 'precipitado al descongelar' : q.u === 'pf' ? 'PF24 descongelado' : 'PFC descongelado', { a: 'middle', c: 'b k' });
      const gx = S.dar ? 290 : 350;
      if (kr) {
        const kx = S.dar ? 284 : 356, ky = S.dar ? 168 : 168, kw = 72, kh = 84;
        const yol = egri([bx + bw * 0.68, by + bh + 24], [bx + bw * 0.75, by + bh + 46], [kx - 8, ky + 130], [kx + kw * 0.32, ky + kh + 9]);
        s += boru(yol, S, 4, T('trm')) + S.akis(yol, t, { renk: T('kan'), n: 4, r: 2.6 });
        s += torba(kx, ky, kw, kh, { f: T('trm'), k: T('trmk'), etiket: false, ic: () => dizi({ fib: 10, f8: 8, vwf: 5, f13: 5, fn: 5, ot: 2 }, kx, ky + 6, kw, kh - 6, 400) }) + S.t(kx + kw / 2, ky - 20, 'Crio', { a: 'middle', c: 'b k' });
        /* fibrinojen ölçeği */
        if (S.dar) {
          const a = 24, b = 346, y = 398, X = (v) => a + (v / 300) * (b - a);
          s += S.t(a, y - 44, 'Fibrinógeno (mg/dL)', { c: 'b k' }) + R(a, y - 12, b - a, 24, 12, { f: T('cam'), s: T('camk'), w: 1.8 }) + R(a + 2, y - 10, Math.max(4, X(q.f) - a - 2), 20, 10, { f: T('plz') }) + R(X(80), y - 16, X(100) - X(80), 32, 2, { f: 'var(--crit)', s: 'var(--crit)', o: 0.6 }) + Y(p`M${X(150)} ${y - 20}v40`, { s: 'var(--accent)', w: 3 });
          s += S.t(X(90), y + 36, '80–100', { a: 'middle', c: 'k b' }) + S.t(X(150), y + 36, '150', { a: 'middle', c: 'k b' }) + S.t(a, y + 36, '0', { c: 'k m' }) + S.t(b, y + 36, '300', { a: 'end', c: 'k m' }) + S.t(a, y + 60, 'Rojo: límite inferior en la hemorragia excesiva', { c: 'k' }) + S.t(a, y + 80, 'por encima de 150: rara vez (excepción obstétrica)', { c: 'k' });
        } else {
          const x = 478, y = 40, h = 236, Yf = (v) => y + h - (v / 300) * h;
          s += S.t(x - 14, 20, 'Fibrinógeno (mg/dL)', { c: 'b k' }) + R(x, y, 28, h, 12, { f: T('cam'), s: T('camk'), w: 1.8 }) + R(x + 2, Yf(q.f), 24, Math.max(3, y + h - Yf(q.f) - 2), 8, { f: T('plz') }) + R(x - 4, Yf(100), 36, Yf(80) - Yf(100), 2, { f: 'var(--crit)', s: 'var(--crit)', o: 0.6 }) + Y(p`M${x - 6} ${Yf(150)}h40`, { s: 'var(--accent)', w: 3 });
          [0, 300].forEach((v) => { s += S.t(x + 38, Yf(v) + (v ? 8 : 2), v, { c: 'k m' }); });
          s += S.t(x + 38, Yf(150) - 12, ['Más de 150: rara vez', '(excepción obstétrica)'], { c: 'k' }) + S.t(x + 38, Yf(90) - 2, ['80–100: límite', 'inferior en hemorragia excesiva'], { c: 'k' });
        }
      } else {
        const ty = S.dar ? 60 : 70, th = 176, ar = S.dar ? 46 : 128, x0 = S.dar ? 276 : 400;
        [['f5', 'Factor V', q.u === 'pf' ? 0.93 : 1, 'leve ↓'], ['f8', 'Factor VIII', q.u === 'pf' ? 0.75 : 1, '≈25% ↓']].forEach(([id, ad, u, az], i) => {
          const x = x0 + i * ar, w = S.dar ? 28 : 40, d = p`M${x} ${ty}V${ty + th - w / 2}A${w / 2} ${w / 2} 0 0 0 ${x + w} ${ty + th - w / 2}V${ty}Z`, [c, def] = kirp(d), yy = ty + 14 + (th - 14) * (1 - u);
          s += def + Y(d, { f: T('cam') }) + R(x, yy, w, th, 0, { f: id === 'f8' ? T('sivk') : T('yesk'), c, o: 0.8 }) + Y(d, { s: T('camk'), w: 2.2 }) + R(x - 4, ty - 8, w + 8, 9, 4, { f: T('met'), s: T('metk') }) + Y(p`M${x - 5} ${ty + 14}h${w + 10}`, { s: 'var(--ink)', w: 1.4, d: '4 3' });
          s += S.t(x + w / 2, ty + th + 24, S.dar ? (i ? 'VIII' : 'V') : ad, { a: 'middle', c: 'b k' }) + S.t(x + w / 2 + (S.dar ? (i ? 6 : -6) : 0), ty + th + 44, q.u === 'pf' ? (S.dar ? (i ? '25% ↓' : 'leve↓') : az) : 'íntegro', { a: 'middle', c: 'k', renk: q.u === 'pf' ? 'crit' : 'ok' });
        });
        s += S.t(S.dar ? 312 : 484, 36, S.dar ? 'Factor' : 'Nivel del factor (línea discontinua: PFC)', { a: 'middle', c: 'k m' });
      }
      /* anahtar */
      Object.keys(PAR).forEach((k, i) => { const kol = S.dar ? 2 : 4, x = (S.dar ? 30 : 40) + (i % kol) * (S.dar ? 172 : 152), y = (S.dar ? (kr ? 502 : 412) : 352) + Math.floor(i / kol) * (S.dar && !kr ? 38 : 28); s += R(x - 18, y - 12, 36, 24, 6, { f: T('plz'), o: 0.55 }) + PAR[k][1](x, y, 0) + S.t(x + 24, y + 5, PAR[k][0], { c: 'k' }); });
      return s;
    },
    metin: (q) => {
      el.classList.toggle('kl34a-gizli', q.u !== 'kr');
      if (q.u === 'tdp') return `<b>PFC.</b> El plasma se congela en 8 horas; es una amplia mezcla de factores. El plasma descongelado puede conservarse 5 días a 1–6 °C. ${K8('1599–1600')}`;
      if (q.u === 'pf') return `<b>PF24.</b> Se congela en 24 horas: el factor VIII disminuye alrededor del 25% y el factor V, ligeramente. ${K8(1599)}`;
      return `<b>Fibrinógeno ${q.f} mg/dL.</b> ${q.f < 80 ? 'Por debajo del límite de administración (80–100) en la hemorragia excesiva.' : q.f <= 100 ? 'Dentro de la banda límite de 80–100 en la hemorragia excesiva.' : q.f <= 150 ? 'Por encima del límite de 80–100 en la hemorragia excesiva; se consideran las demás indicaciones.' : 'Rara vez indicado fuera del ámbito obstétrico; la hemorragia obstétrica excesiva es la excepción.'} La infusión de crioprecipitado debe realizarse a un mínimo de 200 mL/h y finalizar en las 6 horas siguientes a la descongelación. ${K8(1600)}`;
    }
  });

  /* ---------- 8 · bileşen oranları ---------- */
  const oranSahne = (el) => SEKIL.sahne(el, {
    baslik: 'Bolsas de componentes sanguíneos colgadas según la proporción', vb: [640, 380], vbDar: [370, 560],
    secenek: { id: 'o', ad: 'Proporción', liste: [{ d: '111', ad: '1:1:1' }, { d: '112', ad: '1:1:2' }] },
    param: [{ id: 'n', ad: 'Unidad de hematíes', min: 2, max: 12, adim: 2, deger: 6 }],
    ciz: (S, t, q) => {
      const plz = q.o === '111' ? q.n : q.n / 2, pay = plz, kol = S.dar ? 6 : 12, ad = S.dar ? 58 : 50, w = 36, h = 54, x0 = S.dar ? 14 : 28;
      let s = '', y = 34;
      const ray = (yy) => Y(p`M6 ${yy}H${S.w - 6}`, { s: T('metk'), w: 7 }) + Y(p`M6 ${yy - 1.5}H${S.w - 6}`, { s: T('met'), w: 3 });
      const sira = (n, baslik, f, k, hh) => {
        const sat = S.dar ? 2 : 1;
        s += S.t(6, y - 14, baslik, { c: 'b k' });
        for (let r = 0; r < sat; r++) { const yy = y + r * 82; if (r && n <= kol) { break; } s += ray(yy); for (let i = r * kol; i < Math.min(n, (r + 1) * kol); i++) { const x = x0 + (i % kol) * ad; s += Y(p`M${x + w / 2} ${yy - 4}q7 4 0 12`, { s: T('metk'), w: 2.2 }) + torba(x, yy + 14, w, hh, { f, k }); } }
        y += (S.dar && n > kol ? 190 : 112);
      };
      sira(q.n, `Hematíes: ${q.n} unidades`, T('kan'), T('kank'), h);
      sira(plz, `Plasma: ${plz} unidades`, T('plz'), T('plzk'), h * 0.92);
      const tam = Math.ceil(pay / 6), tw = 118, th = 66;
      s += S.t(6, y - 14, `Porciones de plaquetas: ${pay}. Unidades de aféresis: ${pay % 6 ? (pay === 3 ? 'media' : pay + '/6') : pay / 6}`, { c: 'b k' }) + ray(y);
      for (let j = 0; j < tam; j++) {
        const x = x0 + 6 + j * (tw + 34), dolu = Math.min(6, pay - j * 6);
        s += Y(p`M${x + tw / 2} ${y - 4}q8 4 0 12`, { s: T('metk'), w: 2.2 }) + torba(x, y + 16, tw, th, { f: T('trm'), k: T('trmk'), dol: 0, etiket: false, ic: () => Array.from({ length: 6 }, (_, i) => R(x + (i * tw) / 6, y + 12, tw / 6, th + 8, 0, { f: i < dolu ? T('trm') : 'none', s: T('trmk'), w: 1.2, d: i < dolu ? '' : '3 3' }) + (i < dolu ? [0, 1, 2, 3].map((k) => E(x + (i + 0.25 + rnd(i * 7 + k) * 0.5) * tw / 6, y + 30 + rnd(i * 5 + k + 3) * 44, 2.4, 1.8, { f: T('trmk') })).join('') : '')).join('') });
      }
      return s + S.t(S.dar ? 6 : x0 + 2 * (tw + 34) + 14, S.dar ? y + 112 : y + 46, S.dar ? 'Cada división de la bolsa es una sexta parte.' : ['Cada división es una sexta parte:', 'equivale a una bolsa de la mezcla'], { c: 'k m' });
    },
    metin: (q) => { const z = q.o === '111' ? q.n : q.n / 2; return `<b>${q.o === '111' ? '1:1:1' : '1:1:2'}.</b> ${q.n} CH: ${z} de plasma y ${z === 6 ? 'una unidad de plaquetas de aféresis' : z === 12 ? 'dos unidades de plaquetas de aféresis' : `${z}/6 de unidad de plaquetas de aféresis`}. PROPPR: no hay diferencia significativa entre ambas proporciones en la mortalidad a las 24 horas y a los 30 días. ${K8(1601)}`; }
  });
  VIZ.kl34a_oran = (el) => gorunumler(el, [{ ad: 'Colgar según proporción', yap: oranSahne }, { ad: 'Identificar bolsas', yap: (ic) => SEKIL.cizim(ic, {
    baslik: 'Cuatro bolsas de componentes sanguíneos', giris: `Toque la bolsa para identificar el componente. Los colores y tamaños son representativos. ${K8('1594–1600')}`,
    gorunumler: [{ ad: 'Bolsas', resim: '../img/klinik/34a-bilesen-torbalari.webp', en: 1024, boy: 683, noktalar: [
      { x: 174, y: 481, ad: 'Concentrado de hematíes', metin: `Transporta la misma cantidad de Hb que la sangre total; se ha retirado la mayor parte del plasma y el Hto es de alrededor del 60%. ${K8(1594)}` },
      { x: 409, y: 464, ad: 'Plasma', metin: `El PFC se congela en 8 horas y el PF24 en 24 horas. Una vez descongelado, puede conservarse 5 días a 1–6 °C. ${K8(1599)}` },
      { x: 656, y: 465, ad: 'Plaquetas', metin: `Las plaquetas proceden de una mezcla de 4–6 donaciones de sangre total o de la aféresis de un solo donante. Se conservan a temperatura ambiente, con agitación suave y continua. ${K8(1598)}` },
      { x: 874, y: 441, ad: 'Crioprecipitado', metin: `Es un precipitado rico en fibrinógeno, FvW, factor VIII, factor XIII y fibronectina. ${K8(1600)}` }] }] }) }]);

  /* ---------- 9 · sentetik taşıyıcılar ---------- */
  const hill = (x, P) => { const a = Math.pow(Math.max(0, x) / P, 2.7); return (100 * a) / (1 + a); };
  VIZ.kl34a_hboc = (el) => {
    const cfg = {
      baslik: 'Fijación del oxígeno por la hemoglobina humana, HBOC-201 y un perfluoroquímico', vb: [640, 370], vbDar: [380, 400],
      x: { min: 0, max: 500, ad: 'PO₂ (mmHg)', adimlar: [0, 100, 200, 300, 400, 500] }, y: { min: 0, max: 105, ad: 'Oxígeno unido (% relativo)', adimlar: [0, 25, 50, 75, 100] },
      secenek: { id: 'z', ad: 'Escala', liste: [{ d: 'd', ad: 'Cesión de O₂ al tejido (0–100)' }, { d: 't', ad: 'Todo el intervalo (0–500)' }] },
      param: [{ id: 'x', ad: 'PO₂', min: 0, max: 500, adim: 5, deger: 40, birim: 'mmHg' }],
      egriler: [{ f: (x) => hill(x, 26), renk: 'crit' }, { f: (x) => hill(x, 43), renk: 'basic' }, { f: (x) => x * 0.06, renk: 'clin', kesik: true }],
      bolgeler: (q) => {
        cfg.x.max = q.z === 'd' ? 100 : 500;
        const slider = el.querySelector('input[data-k="x"]');
        if (slider) {
          slider.max = cfg.x.max;
          if (q.x > cfg.x.max) {
            q.x = cfg.x.max;
            slider.value = q.x;
            el.querySelector('[data-o="x"]').textContent = q.x + ' mmHg';
          }
        }
        cfg.x.adimlar = q.z === 'd' ? [0, 20, 40, 60, 80, 100] : [0, 100, 200, 300, 400, 500]; return q.z === 't' ? [{ x1: 300, x2: 500, renk: 'clin-soft' }] : []; },
      ek: (S, q, X, Yy) => {
        let s = ''; const d = q.z === 'd';
        if (d) {
          s += Y(p`M${X(0)} ${Yy(50)}H${X(43)}`, { s: 'var(--muted)', d: '5 4' });
          [[26, 'crit'], [43, 'c-basic']].forEach(([P, r]) => { s += Y(p`M${X(P)} ${Yy(50)}V${Yy(0)}`, { s: `var(--${r})`, w: 2, d: '5 4' }); });
          s += S.t(X(26) - 7, Yy(53), 'P50 26', { a: 'end', c: 'b k', renk: 'crit' }) + S.t(X(43) + 8, Yy(41), 'P50 43', { c: 'b k', renk: 'basic' });
          s += S.t(X(S.dar ? 4 : 18), Yy(S.dar ? 88 : 76), 'Hb humana', { c: 'b k', renk: 'crit' }) + S.t(X(62), Yy(58), 'HBOC-201', { c: 'b k', renk: 'basic' }) + S.t(X(98), Yy(9), S.dar ? 'PFC' : 'Perfluoroquímico (esquema)', { a: 'end', c: 'b k', renk: 'clin' });
          const a = Yy(hill(q.x, 26)), b = Yy(hill(q.x, 43));
          if (q.x <= 100 && Math.abs(a - b) > 14) s += S.ok([[X(q.x), a + 7], [X(q.x), b - 7]], { renk: 'accent', w: 3 });
        } else {
          s += S.t(X(400), Yy(64), S.dar ? ['Zona útil', 'para Fluosol'] : 'Zona útil para Fluosol (>300)', { a: 'middle', c: 'b k', renk: 'clin' }) + S.t(X(390), Yy(32), S.dar ? 'Perfluoroquímico (esquema)' : 'Perfluoroquímico: lineal (esquema)', { a: 'middle', c: 'b k', renk: 'clin' }) + S.t(X(110), Yy(80), S.dar ? ['Hb humana y', 'HBOC-201'] : 'Hb humana y HBOC-201: meseta', { c: 'b k' });
        }
        return s;
      },
      noktalar: (q) => { const x = Math.min(q.x, q.z === 'd' ? 100 : 500); return [{ x, y: hill(x, 26), renk: 'crit' }, { x, y: hill(x, 43), renk: 'basic' }, { x, y: x * 0.06, renk: 'clin' }]; },
      okuma: (q) => { const x = Math.min(q.x, q.z === 'd' ? 100 : 500), a = Math.round(hill(x, 26)), b = Math.round(hill(x, 43)); return q.z === 'd' ? `<b>PO₂ ${x} mmHg.</b> En el modelo, la Hb humana está saturada al ${a}% y el HBOC-201 al ${b}%. El HBOC-201, con una P50 más alta, tiene menor afinidad por el oxígeno (43 y 26 mmHg). ${K8(1602)}` : `<b>PO₂ ${x} mmHg.</b> ${x > 300 ? 'En la zona indicada para Fluosol-DA: la hemoglobina ya está saturada, mientras que la fijación lineal continúa.' : 'Fluosol-DA no es útil a menos que la PaO₂ supere los 300 mmHg.'} ${K8(1601)}`; }
    };
    return SEKIL.grafik(el, cfg);
  };

  /* ---------- 10 · ANH ---------- */
  const anhSahne = (el) => {
    let kip = 'al';
    const bitir = SEKIL.sahne(el, {
      baslik: 'Extracción y reinfusión de sangre en la hemodilución normovolémica aguda', vb: [640, 436], vbDar: [370, 470], hareket: true,
      secenek: { id: 's', ad: 'Líquido', liste: [{ d: 'kr', ad: 'Cristaloide 3:1' }, { d: 'ko', ad: 'Coloide 1:1' }] },
      param: [{ id: 'k', ad: 'Sangre extraída', min: 0, max: 1500, adim: 100, deger: 1000, birim: 'mL' }],
      ciz: (S, t, q) => {
        const ml = q.k * (q.s === 'kr' ? 3 : 1), dol0 = [0, 1, 2].map((i) => sinir((q.k - i * 500) / 500, 0, 1)), son = dol0.filter((v) => v > 0).length, gr = kip === 'ver';
        const evre = (t % 14) / 3.5, dol = dol0.map((v, i) => (gr && v ? v * (1 - sinir(evre - (son - 1 - i), 0, 1)) : v)), akt = gr ? son - 1 - Math.floor(evre) : Math.max(0, son - 1);
        const kalan = dol.reduce((a, v) => a + v, 0), vy = 176, vx1 = S.dar ? 22 : 40, vx2 = S.w - 16, bx = (i) => (S.dar ? 20 : 60) + i * (S.dar ? 116 : 130), by = 298, bw = 74, bh = 92;
        const gX = vx1 + (S.dar ? 66 : 96), sX = vx2 - (S.dar ? 50 : 90), f = q.s === 'kr' ? T('siv') : T('trm'), fk = q.s === 'kr' ? T('sivk') : T('trmk');
        let s = '';
        /* sıvı torbaları askıda */
        const N = Math.ceil(ml / 1000), ax = S.w - 12;
        s += Y(p`M${ax - 5 * 56 - 8} 12H${ax}`, { s: T('metk'), w: 6 });
        const hat = egri([sX, 100], [sX, 118], [sX - 6, 120], [sX - 16, vy - 22]);
        s += Y(p`M${ax - 5 * 56 + 22} 104H${ax - 24}`, { s: T('camk'), w: 7 }) + Y(p`M${ax - 5 * 56 + 22} 104H${ax - 24}`, { s: f, w: 4 }) + boru(hat, S, 4, f);
        for (let i = 0; i < N; i++) s += torba(ax - 48 - i * 56, 24, 42, 62, { f, k: fk, dol: sinir(ml / 1000 - i, 0, 1), etiket: false }) + Y(p`M${ax - 27 - i * 56} 92v10`, { s: T('camk'), w: 4 });
        s += S.t(ax - 5 * 56 - 16, 40, S.dar ? ['Líquido', `${ml}`, 'mL'] : [q.s === 'kr' ? 'Cristaloide' : 'Coloide', `${ml} mL`], { a: 'end', c: 'b', lh: 20 });
        /* damar: çap sabit, hücre seyrek */
        s += damar(vx1, vx2, vy, 28, Math.round((S.dar ? 38 : 62) * (1 - kalan * 500 / 1500 * 0.55)), t, { hr: 7.5 });
        s += S.t(vx1 - 8, 130, !q.k ? 'Inicio' : gr ? 'Se reinfunde sangre autóloga' : 'Volumen conservado, hematíes diluidos', { c: 'k' });
        /* iğne ve hat */
        const hedef = [bx(Math.max(0, akt)) + bw * 0.32, by], yol = egri([gX - 14, vy + 24], [gX - 26, vy + 62], [hedef[0], vy + 62], hedef, 26);
        if (q.k && (!gr || akt >= 0)) s += boru(yol, S, 5, T('kan')) + (q.k ? S.akis(yol, t, { renk: T('kana'), n: 5, r: 2.6, ters: gr }) : '');
        s += Y(p`M${gX - 16} ${vy + 34}L${gX + 12} ${vy + 4}`, { s: T('metk'), w: 5 }) + Y(p`M${gX - 16} ${vy + 34}L${gX + 12} ${vy + 4}`, { s: T('byz'), w: 2 }) + Y(p`M${sX - 16} ${vy - 24}L${sX - 36} ${vy - 4}`, { s: T('sivk'), w: 5 });
        if (!gr && q.k) s += S.akis([[sX, 106], [sX - 8, 130], [sX - 30, vy - 8]], t, { renk: fk, n: 3, r: 2.6 });
        /* kan torbaları: 1 en koyu ve en çok trombosit/faktör */
        s += Y(p`M${bx(0) - 18} ${by + bh + 13}H${bx(2) + bw + 18}l-8 14H${bx(0) - 10}Z`, { f: T('met'), s: T('metk'), w: 1.8 });
        [0, 1, 2].forEach((i) => {
          const r = [T('kank'), T('kan'), `color-mix(in srgb, ${T('kan')} 72%, ${T('kana')})`][i], x = bx(i);
          s += torba(x, by, bw, bh, { f: r, k: T('kank'), dol: dol[i], etiket: false, ic: (ust) => Array.from({ length: [16, 9, 5][i] }, (_, k) => { const yy = ust + 8 + rnd(k + i * 20) * (by + bh - ust - 12); return dol[i] > 0.12 ? E(x + 8 + rnd(k + i * 9 + 3) * (bw - 16), yy, 2.6, 2, { f: T('sar') }) : ''; }).join('') });
          s += S.daire(x + bw - 4, by + 8, 11, { dolgu: gr && i === akt ? 'accent' : 'paper', renk: 'ink' }) + S.t(x + bw - 4, by + 13, i + 1, { a: 'middle', c: 'b k', renk: gr && i === akt ? 'on-accent' : 'ink' });
        });
        if (gr && son > 1) s += S.ok([[bx(son - 1) + bw / 2, S.h - 8], [bx(0) + bw / 2 - (son === 1 ? 20 : 0), S.h - 8]], { renk: 'accent', w: 3 });
        if (!S.dar) s += S.t(bx(2) + bw + 34, by + 22, ['Puntos amarillos:', 'plaquetas, factores', 'máximo en la bolsa 1'], { c: 'k', lh: 19 });
        return s;
      },
      metin: (q) => (!q.k ? 'Todavía no se ha extraído sangre.' : kip === 'ver' ? `<b>Reinfunda en orden inverso.</b> Primero la última bolsa extraída y, al final, la bolsa 1; la bolsa 1 tiene los niveles más altos de factores de la coagulación, plaquetas y Hb. ${K8(1602)}` : `<b>${q.k} mL de sangre</b> → ${q.k * (q.s === 'kr' ? 3 : 1)} mL de ${q.s === 'kr' ? 'cristaloide (3 mL por cada 1 mL)' : 'coloide (1 mL por cada 1 mL)'}. ${K8(1602)}`)
    });
    ekSecenek(el, 'Fase', [{ d: 'al', ad: 'Extraer la sangre' }, { d: 'ver', ad: 'Reinfundir' }], (v) => { kip = v; });
    return bitir;
  };
  VIZ.kl34a_anhakis = (el) => gorunumler(el, [{ ad: 'Flujo', yap: anhSahne }, { ad: 'Disposición en el quirófano', yap: (ic) => SEKIL.cizim(ic, {
    baslik: 'Disposición de la hemodilución normovolémica aguda', giris: `La sangre cae a la bolsa de abajo y el volumen se repone por el otro brazo. ${K8(1602)}`,
    gorunumler: [{ ad: 'Disposición', resim: '../img/klinik/34a-anh-duzen.webp', en: 1024, boy: 683, noktalar: [
      { x: 260, y: 581, ad: 'Bolsa de recogida con citrato', metin: `La sangre total se recoge en una bolsa estándar que contiene citrato como anticoagulante. ${K8(1602)}` },
      { x: 316, y: 630, ad: 'Balanza', metin: 'La bandeja metálica bajo la bolsa de recogida en el dibujo.' },
      { x: 742, y: 85, ad: 'Líquido de reposición', metin: `Por cada 1 mL de sangre se administran 3 mL de cristaloide o 1 mL de coloide. ${K8(1602)}` },
      { x: 811, y: 449, ad: 'Bolsas en espera', metin: `Se conservan hasta 8 horas a temperatura ambiente en el quirófano; la sangre se reinfunde en el orden inverso al de la recogida. ${K8(1602)}` }] }] }) }]);

  /* ---------- 11 · ANH kazancı ---------- */
  const YOK = [[0, 0], [500, 200], [1000, 405], [1500, 590], [2000, 760], [2600, 945]], ANH = [[0, 0], [500, 150], [1000, 305], [1500, 450], [2000, 580], [2600, 730]];
  const ara = (L, x) => { if (x > 2600) return NaN; for (let i = 1; i < L.length; i++) if (x <= L[i][0]) { const [a, b] = [L[i - 1], L[i]]; return a[1] + ((x - a[0]) / (b[0] - a[0])) * (b[1] - a[1]); } return NaN; };
  VIZ.kl34a_anhkazanc = (el) => SEKIL.grafik(el, {
    baslik: 'Volumen de hematíes perdido según la pérdida de sangre', vb: [640, 380], vbDar: [380, 410],
    x: { min: 0, max: 2800, ad: 'Pérdida de sangre (mL)', adimlar: [0, 400, 1200, 2000, 2800] }, y: { min: 0, max: 1000, ad: 'Hematíes perdidos (mL)', adimlar: [0, 200, 400, 600, 800, 1000] },
    param: [{ id: 'x', ad: 'Pérdida de sangre', min: 0, max: 2600, adim: 100, deger: 2600, birim: 'mL' }],
    egriler: [{ f: (x) => (x <= 1500 ? ara(YOK, x) : NaN), renk: 'basic' }, { f: (x) => (x >= 1490 ? ara(YOK, x) : NaN), renk: 'basic', kesik: true }, { f: (x) => ara(ANH, x), renk: 'accent' }],
    ek: (S, q, X, Yy) => {
      const uz = (L) => L.map((z) => [X(z[0]), Yy(z[1])]);
      let s = Y(S.d(uz(YOK).concat(uz(ANH).reverse())) + 'Z', { f: 'var(--ok-soft)', o: 0.7 });
      s += Y(S.d(uz(ANH)), { s: 'var(--accent)', w: 3 });
      YOK.forEach(([a, b]) => { s += S.daire(X(a), Yy(b), 4, { dolgu: 'basic', renk: 'paper' }); }); ANH.forEach(([a, b]) => { s += S.daire(X(a), Yy(b), 4, { dolgu: 'accent', renk: 'paper' }); });
      [[500, 200], [1000, 405], [1500, 590]].forEach(([a, b], i) => { s += S.t(X(a) - 8, Yy(b) - 10, `bolsa ${i + 1}`, { a: 'end', c: 'k m' }); });
      s += S.t(X(S.dar ? 1750 : 1950), Yy(S.dar ? 850 : 830), S.dar ? 'Sin HNA' : 'Sin hemodilución', { a: 'end', c: 'b k', renk: 'basic' }) + S.t(X(1750), Yy(S.dar ? 380 : 420), 'Con HNA', { c: 'b k', renk: 'accent-ink' });
      const a = ara(YOK, q.x), b = ara(ANH, q.x), f = q.x === 2600 ? '215 mL' : `≈${Math.round((a - b) / 5) * 5} mL`, xx = X(q.x);
      if (q.x) { s += S.cizgi([[xx, Yy(a)], [xx, Yy(b)]], { renk: 'ok', w: 7 }); s += S.rozet(Math.min(xx + (S.dar ? 0 : 46), X(2800) - 34), Yy(b) + 24, f, { dolgu: 'ok-soft', renk: 'ok' }); }
      return s;
    },
    okuma: (q) => { const d = q.x === 2600 ? '215' : '≈' + Math.round((ara(YOK, q.x) - ara(ANH, q.x)) / 5) * 5; return q.x ? `<b>Con una pérdida de ${q.x} mL de sangre</b> el volumen de hematíes conservado es de ${d} mL: tras la hemodilución, la sangre que se pierde tiene menos hematíes. ${K8('1602–1603')}` : `Sin pérdida no hay ganancia. ${K8(1603)}`; }
  });

  /* ---------- 12 · hücre kurtarma ---------- */
  const DUR = { top: 'Recoger', ayir: 'Separar', yik: 'Lavar', ver: 'Reinfundir' };
  const kurtarmaSahne = (el) => SEKIL.sahne(el, {
    baslik: 'Circuito de recuperación celular', vb: [640, 424], vbDar: [370, 610], hareket: true,
    secenek: { id: 'e', ad: 'Fase', liste: Object.keys(DUR).map((d) => ({ d, ad: DUR[d] })) },
    param: [{ id: 'v', ad: 'Presión de aspiración', min: 50, max: 300, adim: 10, deger: 150, birim: 'mmHg' }],
    ciz: (S, t, q) => {
      const A = S.dar ? { g: [50, 66], al: [6, 470, 142, 92], ak: [112, 22, 36, 52], rz: [16, 196, 70, 140], kp: [196, 282], sl: [170, 22, 50, 76], es: [284, 22, 56, 82], fl: 200, at: [176, 428, 60, 78], dm: [262, 362, 500] }
        : { g: [56, 66], al: [10, 304, 176, 92], ak: [120, 22, 38, 56], rz: [196, 112, 80, 156], kp: [372, 226], sl: [343, 22, 58, 86], es: [516, 22, 66, 96], fl: 218, at: [404, 312, 66, 78], dm: [512, 630, 360] };
      const e = q.e, as = Math.max(0, q.v - 150), [kx, ky] = A.kp, k = e === 'ayir' ? 1 - 0.65 * Math.exp(-(t % 12) / 2.5) : e === 'top' ? 0 : 1;
      const uc = [A.al[0] + A.al[2] * 0.5, A.al[1] + 36], sap = [uc[0] + (S.dar ? -8 : 34), uc[1] - (S.dar ? 78 : 70)], rU = [A.rz[0] + 20, A.rz[1] - 10];
      let s = '';
      /* hatlar */
      const h1 = [uc, ...(S.dar ? egri(sap, [112, 340], [112, 130], [64, A.rz[1] - 10]) : egri(sap, [sap[0] + 30, sap[1] - 70], [rU[0], rU[1] - 70], rU))];
      const akY = egri([A.ak[0] + A.ak[2] * 0.32, A.ak[1] + A.ak[3] + 6], S.dar ? [130, 170] : [132, 170], S.dar ? [132, 356] : [sap[0] - 14, sap[1] - 60], [sap[0] + (S.dar ? 9 : -9), sap[1]]).concat([[uc[0] + (S.dar ? 8 : -8), uc[1] - 8]]);
      const h2 = egri([A.rz[0] + A.rz[2] - 2, A.rz[1] + A.rz[3] - 14], [A.rz[0] + A.rz[2] + 34, A.rz[1] + A.rz[3] - 14], [kx - 72, ky - 96], [kx - 8, ky - 70]);
      const h3 = [[kx, A.sl[1] + A.sl[3] + 8], [kx, ky - 70]], h4 = egri([kx + 36, ky - 44], [kx + (S.dar ? 78 : 108), ky - 34], [A.at[0] + A.at[2] + (S.dar ? 2 : 18), A.at[1] - 50], [A.at[0] + A.at[2] * 0.5, A.at[1] - 6]);
      const ec = A.es[0] + A.es[2] * 0.32, ed = A.es[0] + A.es[2] * 0.68, eb = A.es[1] + A.es[3] + 10, h5 = egri([kx + 10, ky - 70], [kx + 26, ky - 112], [ec - 6, eb + 70], [ec, eb]), h6 = [[ed, eb], [ed, A.dm[2] - 20]];
      const top = e === 'top', ay = e === 'ayir', yi = e === 'yik', ve = e === 'ver';
      /* cerrahi alan */
      const [ax, ay0, aw, ah] = A.al;
      s += sonuk(top, Y(p`M${ax} ${ay0 + 12}Q${ax + aw * 0.14} ${ay0} ${ax + aw * 0.24} ${ay0 + 14}C${ax + aw * 0.3} ${ay0 + 70} ${ax + aw * 0.7} ${ay0 + 70} ${ax + aw * 0.76} ${ay0 + 14}Q${ax + aw * 0.86} ${ay0} ${ax + aw} ${ay0 + 12}L${ax + aw} ${ay0 + ah}L${ax} ${ay0 + ah}Z`, { f: T('doku'), s: T('dokuk'), w: 2 }) + Y(p`M${ax} ${ay0 + 24}Q${ax + aw * 0.14} ${ay0 + 14} ${ax + aw * 0.22} ${ay0 + 28}C${ax + aw * 0.28} ${ay0 + 80} ${ax + aw * 0.72} ${ay0 + 80} ${ax + aw * 0.78} ${ay0 + 28}Q${ax + aw * 0.86} ${ay0 + 14} ${ax + aw} ${ay0 + 24}`, { s: T('plz'), w: 8, o: 0.8 })
        + Y(p`M${ax + aw * 0.28} ${ay0 + 34}C${ax + aw * 0.34} ${ay0 + 62} ${ax + aw * 0.66} ${ay0 + 62} ${ax + aw * 0.72} ${ay0 + 34}Z`, { f: T('kan'), s: T('kank'), w: 1.4 }) + E(ax + aw * 0.5, ay0 + 34, aw * 0.22, 5, { f: T('kana'), s: T('kank'), w: 0.8 })
        + boru(akY, S, 2.5, T('siv')) + boru(h1, S, 8, T('kan')) + Y(S.d([uc, sap]), { s: T('metk'), w: 15 }) + Y(S.d([uc, sap]), { s: T('cam'), w: 12 }) + Y(S.d([uc, sap]), { s: T('kan'), w: 6 }) + Y(S.d([[uc[0] + (S.dar ? 5 : -5), uc[1]], [sap[0] + (S.dar ? 5 : -5), sap[1]]]), { s: T('sivk'), w: 2 }) + E(uc[0], uc[1] + 2, 8, 6, { f: T('met'), s: T('metk') })
        + torba(A.ak[0], A.ak[1], A.ak[2], A.ak[3], { f: T('siv'), k: T('sivk'), etiket: false })
        + (top ? S.akis(h1, t, { renk: T('kana'), n: 8, r: 3, hiz: 0.12 + q.v / 900 }) + S.akis(akY, t, { renk: T('sivk'), n: 4, r: 2, hiz: 0.25 }) + damla(uc[0] + (S.dar ? 12 : -12), uc[1] + ((t * 14) % 12), 3, T('siv'), T('sivk')) : ''));
      const kop = 1 + Math.round(as / 30); let kopuk = ''; for (let i = 0; i < kop; i++) { const [x, y] = S.boyunca(h1, 0.12 + ((i / 6 + t * 0.06) % 1) * 0.8); kopuk += yirtik(x + (i % 2 ? 11 : -11), y, 5.5, i * 60); }
      s += sonuk(top, kopuk);
      s += S.t(ax + aw / 2, ay0 + ah + 18, 'Campo quirúrgico', { a: 'middle', c: 'b k' }) + S.t(A.ak[0] + (S.dar ? 20 : 44), A.ak[1] + (S.dar ? 78 : 22), S.dar ? '' : ['heparina /', 'citrato'], { c: 'k', lh: 16 });
      if (S.dar) s += S.t(A.ak[0] + 6, 6, 'heparina/citrato', { a: 'middle', c: 'k' });
      /* vakum göstergesi */
      const [gx, gy] = A.g, aci = (v) => (-210 + ((v - 50) / 250) * 240) * Math.PI / 180, nk = (v, r) => [gx + r * Math.cos(aci(v)), gy + r * Math.sin(aci(v))];
      s += E(gx, gy, 40, 40, { f: T('met'), s: T('metk'), w: 2.4 }) + E(gx, gy, 34, 34, { f: T('byz') });
      const yay = (a, b, r) => { const L = []; for (let i = 0; i <= 16; i++) L.push(nk(a + ((b - a) * i) / 16, 28)); return Y(S.d(L), { s: r, w: 6 }).replace('stroke-linecap:round', 'stroke-linecap:butt'); };
      s += yay(50, 150, T('yesk')) + yay(150, 300, T('kan')) + Y(S.d([nk(150, 20), nk(150, 34)]), { s: T('koy'), w: 2.6 }) + Y(S.d([[gx, gy], nk(q.v, 27)]), { s: T('koy'), w: 3 }) + E(gx, gy, 4, 4, { f: T('koy') }) + S.t(gx, gy + 24, q.v, { a: 'middle', c: 'b k', renk: T('koy') }) + S.t(gx, gy + 57, 'mmHg', { a: 'middle', c: 'k' });
      /* rezervuar */
      const [rx, ry, rw, rh] = A.rz, dz = top ? 0.25 + 0.5 * ((t % 10) / 10) : ay ? 0.75 - 0.5 * k : 0.25;
      s += sonuk(top || ay, boru(h2, S, 5, T('kan')) + (ay ? S.akis(h2, t, { renk: T('kana'), n: 5, r: 2.6 }) : '') + olcekli(rx, ry, rw, rh, dz, T('kan'), [1, 2, 3], 4) + Y(p`M${rx + 12} ${ry + 10}L${rx + 18} ${ry + rh * 0.5}L${rx + rw - 18} ${ry + rh * 0.5}L${rx + rw - 12} ${ry + 10}Z`, { s: T('metk'), w: 1.4, d: '3 3' }));
      s += S.t(rx + rw / 2 - (S.dar ? 6 : 0), ry + rh + 20, 'Reservorio', { a: 'middle', c: 'b k' });
      /* santrifüj kabı kesiti */
      const kd = p`M${kx - 34} ${ky - 56}L${kx + 34} ${ky - 56}Q${kx + 40} ${ky - 56} ${kx + 42} ${ky - 48}L${kx + 64} ${ky + 20}Q${kx + 66} ${ky + 30} ${kx + 58} ${ky + 36}L${kx + 34} ${ky + 58}L${kx - 34} ${ky + 58}L${kx - 58} ${ky + 36}Q${kx - 66} ${ky + 30} ${kx - 64} ${ky + 20}L${kx - 42} ${ky - 48}Q${kx - 40} ${ky - 56} ${kx - 34} ${ky - 56}Z`, [kc, kdef] = kirp(kd);
      const esh = ve ? 12 : 66 * k, yk = ky + 58 - esh, dev = e === 'ayir' || yi;
      let ic = R(kx - 70, ky - 60, 140, 122, 0, { f: top ? T('cam') : yi ? `color-mix(in srgb, ${T('plz')} ${Math.round(70 * Math.exp(-(t % 14) / 3))}%, ${T('siv')})` : ve ? T('cam') : `color-mix(in srgb, ${T('plz')} ${Math.round(100 * k)}%, ${T('kana')})` });
      if (!top) { ic += Y(p`M${kx - 70} ${yk - (dev ? 16 : 0)}Q${kx} ${yk + (dev ? 20 : 0)} ${kx + 70} ${yk - (dev ? 16 : 0)}L${kx + 70} ${ky + 62}L${kx - 70} ${ky + 62}Z`, { f: T('kan'), s: T('trm'), w: 3 }); if (esh > 20) for (let i = 0; i < 16; i++) ic += hucre(kx - 52 + rnd(i) * 104, yk + 12 + rnd(i + 5) * (ky + 52 - yk - 10), 5, { r: i * 40, b: 0.6 }); }
      s += sonuk(!top && !ve, kdef + R(kx - 14, ky + 58, 28, 12, 2, { f: T('metk') }) + E(kx, ky + 74, 48, 8, { f: T('met'), s: T('metk'), w: 1.8 }) + Y(kd, { f: T('cam') }) + `<g clip-path="url(#${kc})">${ic}</g>` + R(kx - 7, ky - 70, 14, 112, 4, { f: T('cam'), s: T('camk'), w: 1.4, o: 0.85 }) + Y(kd, { s: T('camk'), w: 2.8 }) + Y(p`M${kx - 46} ${ky - 28}L${kx - 58} ${ky + 14}`, { s: T('byz'), w: 4, o: 0.6 })
        + (dev ? [0, 1, 2].map((i) => { const u = ((t * 1.6 + i / 3) % 1) * 2 - 1; return Y(p`M${kx + u * 38} ${ky - 52}Q${kx + u * 62} ${ky} ${kx + u * 34} ${ky + 54}`, { s: T('byz'), w: 1.6, o: 0.55 * (1 - Math.abs(u)) + 0.05 }); }).join('') + S.ok(egri([kx - 50, ky + 84], [kx - 24, ky + 98], [kx + 24, ky + 98], [kx + 50, ky + 84], 10), { renk: 'accent', w: 2.6 }) : ''));
      s += S.t(kx - 34, ky + 112, 'Cubeta de centrífuga', { a: 'middle', c: 'b k' });
      if (ay || yi) {
        const lx = kx + (S.dar ? 70 : 112), y1 = ky - (S.dar ? 20 : 30), y2 = ky + 34;
        s += S.cizgi([[kx + 26, y1 - 2], [lx - 5, y1 - 4]], { renk: 'ink', w: 1.2 }) + S.cizgi([[kx + 46, y2 - 2], [lx - 5, y2 - 4]], { renk: 'ink', w: 1.2 });
        s += S.t(lx, y1, yi ? 'salino' : 'plazma', { c: 'k b' }) + S.t(lx, y2, S.dar ? 'ES' : 'hematíes', { c: 'k b' });
      }
      /* salin ve atık */
      s += sonuk(yi, boru(h3, S, 5, T('siv')) + torba(A.sl[0], A.sl[1], A.sl[2], A.sl[3], { f: T('siv'), k: T('sivk'), dol: yi ? 0.95 - 0.5 * ((t % 14) / 14) : 0.95 }) + (yi ? S.akis(h3, t, { renk: T('sivk'), n: 3, r: 2.4 }) : '')) + S.t(A.sl[0] + A.sl[2] / 2, 6, 'Salino', { a: 'middle', c: 'b k' });
      s += sonuk(ay || yi, boru(h4, S, 5, T('plz')) + (ay || yi ? S.akis(h4, t, { renk: T('plzk'), n: 5, r: 2.4 }) : '') + torba(A.at[0], A.at[1], A.at[2], A.at[3], { f: `color-mix(in srgb, ${T('plz')} 70%, ${T('kana')})`, k: T('plzk'), etiket: false, dol: ay ? 0.15 + 0.3 * k : yi ? 0.45 + 0.4 * ((t % 14) / 14) : top ? 0 : 0.85 })) + S.t(A.at[0] + A.at[2] / 2, A.at[1] + A.at[3] + 26, 'Residuos', { a: 'middle', c: 'b k' });
      /* temiz eritrosit, filtre, hasta damarı */
      const dy = A.dm[2], fy = A.fl;
      s += sonuk(ve, (ve ? '' : boru(h5, S, 5, T('kan'))) + (ve ? boru(h6, S, 5, T('kan')) : '') + torba(A.es[0], A.es[1], A.es[2], A.es[3], { f: T('kan'), k: T('kank'), dol: ve ? 0.85 - 0.5 * ((t % 12) / 12) : 0 }) + (ve ? S.akis(h6, t, { renk: T('kana'), n: 5, r: 2.6 }) : '')
        + Y(p`M${ed - 8} ${fy - 24}h16l8 12v26l-8 12h-16l-8 -12v-26Z`, { f: T('cam'), s: T('metk'), w: 2 }) + [0, 1, 2, 3, 4, 5].map((i) => Y(p`M${ed - 15} ${fy - 8 + i * 4}h30`, { s: T('metk'), w: 1 })).join('') + [0, 1, 2].map((i) => E(ed - 9 + i * 9, fy - 13, 3.2, 2.4, { f: T('kank') })).join('')
        + damar(A.dm[0], A.dm[1], dy, 18, 10, t, { hr: 5.5 }) + Y(p`M${ed} ${dy - 30}L${ed} ${dy - 4}`, { s: T('metk'), w: 4 }));
      s += S.t(A.es[0] + A.es[2] / 2, 6, S.dar ? 'CH lavado' : 'Hematíes lavados', { a: 'middle', c: 'b k' }) + S.t(ed - 22, fy + 5, '40 µm', { a: 'end', c: 'b k' }) + S.t((A.dm[0] + A.dm[1]) / 2, dy + 46, 'Vena del paciente', { a: 'middle', c: 'b k' });
      return s;
    },
    metin: (q) => `<b>${DUR[q.e]}.</b> ${{ top: `La heparina o el citrato se añaden en la punta. ${K8(1603)}`, ayir: `De 500–700 mL de sangre recogida, 225–250 mL de hematíes, con Hto del 50–60%. ${K8(1604)}`, yik: `Los hematíes separados se lavan con suero salino. ${K8(1604)}`, ver: `La bolsa se separa del equipo. En la reinfusión suele usarse un filtro de 40 µm. ${K8(1604)}` }[q.e]}${q.v > 150 ? ` El vacío normalmente no supera los 150 mmHg; en la hemorragia rápida se aumenta rara vez. ${K8(1605)}` : ''}`
  });
  VIZ.kl34a_kurtarma = (el) => gorunumler(el, [{ ad: 'Circuito', yap: kurtarmaSahne },
    { ad: 'Partes', yap: (ic) => SEKIL.cizim(ic, { baslik: 'Partes del recuperador celular', giris: `Reservorio, cubeta de centrífuga y bolsa de recogida: toque una parte. ${K8(1604)}`,
      gorunumler: [{ ad: 'Partes', resim: '../img/klinik/34a-hucre-kurtarma.webp', en: 1024, boy: 683, noktalar: [
        { x: 175, y: 400, ad: 'Reservorio', metin: `La sangre recogida se acumula aquí hasta alcanzar un volumen suficiente. ${K8(1604)}` },
        { x: 510, y: 470, ad: 'Cubeta de centrífuga', metin: `Los hematíes densos se separan en el fondo y el plasma, arriba. ${K8(1604)}` },
        { x: 858, y: 330, ad: 'Bolsa de sangre', metin: `Hematíes lavados; se anotan el nombre, la identificación y la hora. ${K8(1604)}` }] }] }) },
    { ad: 'Punta de doble luz', yap: (ic) => SEKIL.cizim(ic, { baslik: 'Sección de la punta de aspiración de doble luz', giris: `La sangre y el anticoagulante se mezclan ya en la punta. ${K8(1603)}`,
      gorunumler: [{ ad: 'Punta', resim: '../img/klinik/34a-cift-lumen.webp', en: 1024, boy: 683, noktalar: [
        { x: 510, y: 375, ad: 'Luz de aspiración ancha', metin: `La sangre del campo quirúrgico se aspira por esta vía hasta el reservorio. ${K8('1603–1604')}` },
        { x: 572, y: 308, ad: 'Luz fina del anticoagulante', metin: `Lleva la heparina o el citrato cerca de la punta; así la sangre aspirada no se coagula en el sistema de recogida. ${K8(1603)}` },
        { x: 115, y: 373, ad: 'Punta perforada', metin: `Aquí entra la sangre y se mezcla con el anticoagulante. ${K8(1603)}` }] }] }) }]);
})();
