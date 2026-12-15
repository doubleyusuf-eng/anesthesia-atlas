/* Klinik 30a · obezite, metabolik sendrom, uyku apnesi, bariatrik teknikler.
   Sindirim kanalı geometrisi (L, G, DUO, ICE …) ortak; ameliyat, cihaz ve ilaç şekilleri aynı çizimi kullanır. */
(function () {
  'use strict';
  const VIZ = window.VIZ, SEKIL = window.SEKIL;
  const K = (s) => `[[K8 C2 s. ${s}]]`;
  const { clamp, lerp, f } = SEKIL.yardim(false);
  const R = SEKIL.renk;
  const DOKU = 'var(--kl30a-doku)', DUVAR = 'var(--kl30a-duvar)', BAG = 'var(--kl30a-bag)', YAG = 'var(--kl30a-yag)', KAS = 'var(--kl30a-kas)', KEMIK = 'var(--kl30a-kemik)', METAL = 'var(--kl30a-metal)', ISIK = 'var(--kl30a-isik)', BOS = 'var(--kl30a-bosluk)';
  const vir = (v, n = 1) => (+v).toFixed(n).replace('.', ',');
  const yum = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };

  /* ---------- geometri ve çizim ---------- */
  const yumusa = (p, n = 8, kapali) => {
    const N = p.length, o = [], al = (i) => (kapali ? p[(i + N) % N] : p[clamp(i, 0, N - 1)]);
    for (let i = 0; i < (kapali ? N : N - 1); i++) {
      const a = al(i - 1), b = al(i), c = al(i + 1), d = al(i + 2);
      for (let k = 0; k < n; k++) {
        const t = k / n, t2 = t * t, t3 = t2 * t;
        o.push([0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t3)));
      }
    }
    if (!kapali) o.push(p[N - 1]);
    return o;
  };
  const uzun = (p) => { const s = [0]; for (let i = 1; i < p.length; i++) s.push(s[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return s; };
  const yerinde = (p, L, s) => { let i = 1; while (i < p.length - 1 && L[i] < s) i++; const u = (s - L[i - 1]) / (L[i] - L[i - 1] || 1); return [lerp(p[i - 1][0], p[i][0], u), lerp(p[i - 1][1], p[i][1], u)]; };
  const ornekle = (p, m) => { const d = yumusa(p, 10), L = uzun(d), T = L[L.length - 1]; return Array.from({ length: m + 1 }, (_, i) => yerinde(d, L, (T * i) / m)); };
  const D = (p, kapali) => 'M' + p.map((q) => f(q[0]) + ' ' + f(q[1])).join('L') + (kapali ? 'Z' : '');
  const P = (p, o = {}) => `<path d="${D(p, o.kapali)}" style="fill:${R(o.dolgu)};stroke:${R(o.renk)};stroke-width:${o.w ?? 1.6};opacity:${o.op ?? 1};stroke-linejoin:round;stroke-linecap:${o.cap || 'round'}${o.kesik ? ';stroke-dasharray:' + (o.kesik === true ? '5 4' : o.kesik) : ''}"/>`;
  const alan = (p, o) => P(yumusa(p, 8, true), { ...o, kapali: true });
  const el_ = (x, y, rx, ry, o = {}) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}"${o.r ? ` transform="rotate(${f(o.r)} ${f(x)} ${f(y)})"` : ''} style="fill:${R(o.dolgu)};stroke:${R(o.renk)};stroke-width:${o.w ?? 1.5};opacity:${o.op ?? 1}${o.kesik ? ';stroke-dasharray:5 4' : ''}"/>`;
  const dik = (x, y, w, h, o = {}) => `<rect x="${f(x)}" y="${f(y)}" width="${f(Math.max(0, w))}" height="${f(Math.max(0, h))}" rx="${o.r ?? 4}"${o.don ? ` transform="rotate(${f(o.don)} ${f(x + w / 2)} ${f(y + h / 2)})"` : ''} style="fill:${R(o.dolgu)};stroke:${R(o.renk)};stroke-width:${o.w ?? 1.5};opacity:${o.op ?? 1}"/>`;
  const grup = (x, y, s, ic, op) => `<g transform="translate(${f(x)} ${f(y)}) scale(${s})"${op != null ? ` opacity="${op}"` : ''}>${ic}</g>`;
  const E = (S, x, y, s, o = {}) => `<g class="kl30a-h">${S.t(x, y, s, o)}</g>`;
  const cek = (p) => P(p, { renk: 'muted', w: 1.2 });
  /* boru: iki kenarlı, parlak sırtlı içi boş organ; kiv = enine kıvrım aralığı */
  const boru = (p, w, o = {}) => {
    let s = P(p, { renk: o.duvar || DUVAR, w: w + 3, cap: o.cap, op: o.op }) + P(p, { renk: o.dolgu || BAG, w, cap: o.cap, op: o.op });
    if (o.kiv) {
      const L = uzun(p), T = L[L.length - 1]; let d = '';
      for (let q = o.kiv; q < T - 3; q += o.kiv) {
        const a = yerinde(p, L, q - 1), b = yerinde(p, L, q + 1), h = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / h, ny = (b[0] - a[0]) / h, m = yerinde(p, L, q), y = ((q / o.kiv) % 2 < 1 ? 1 : -1) * w / 2;
        d += `M${f(m[0] + nx * y)} ${f(m[1] + ny * y)}L${f(m[0] + nx * y * 0.15)} ${f(m[1] + ny * y * 0.15)}`;
      }
      s += `<path d="${d}" style="fill:none;stroke:${DUVAR};stroke-width:1.2;opacity:${0.45 * (o.op ?? 1)}"/>`;
    }
    return s + `<g transform="translate(${f(-w * 0.13)} ${f(-w * 0.16)})">${P(p, { renk: ISIK, w: w * 0.16, op: 0.4 * (o.op ?? 1) })}</g>`;
  };
  const tane = (x, y, r, renk) => el_(x, y, r, r, { dolgu: renk, renk: 'paper', w: 1.1 });
  const zimba = (p) => P(p, { renk: 'ink', w: 3.4, kesik: '2 4', cap: 'butt' });

  /* ---------- kit üstü yardımcılar ---------- */
  /* İlk açılışta veri dosyasındaki yönlendirme kalsın; metin ilk etkileşimden sonra değişsin */
  const ilk = (el) => { let on = false; ['input', 'click'].forEach((e) => el.addEventListener(e, () => { on = true; }, true)); return (fn) => (...a) => (on ? fn(...a) : null); };
  const yenile = (el) => { const i = el.querySelector('input[data-k]'), b = el.querySelector('[data-s][aria-pressed="true"]'); if (i) i.dispatchEvent(new Event('input', { bubbles: true })); else if (b) b.click(); };
  const anahtar = (el, A, liste) => {
    const d = document.createElement('div'); d.className = 'kl30a-ank';
    d.innerHTML = liste.map(([k, ad]) => `<button type="button" class="btn ghost" data-ank="${k}" aria-pressed="${!!A[k]}">${ad}</button>`).join('');
    el.querySelector('.sk-alt').prepend(d);
    d.addEventListener('click', (e) => { const b = e.target.closest('[data-ank]'); if (!b) return; A[b.dataset.ank] = !A[b.dataset.ank]; b.setAttribute('aria-pressed', A[b.dataset.ank]); yenile(el); });
  };
  const ankGoster = (el, k, g) => { const b = el.querySelector(`[data-ank="${k}"]`); if (b) b.hidden = !g; };
  const kayGoster = (el, k, g) => { const b = el.querySelector(`input[data-k="${k}"]`); if (b) b.closest('label').hidden = !g; };
  const ikili = (el, liste) => {
    const viz = el.closest('.viz'), cap = viz && viz.querySelector('.viz-cap'), bas = cap ? cap.innerHTML : '';
    el.innerHTML = `<div class="kl30a-gor"><div class="seg" role="group" aria-label="Vista">${liste.map(([ad], i) => `<button type="button" data-gv="${i}" aria-pressed="${!i}">${ad}</button>`).join('')}</div><div class="kl30a-gic"></div></div>`;
    let dur = null;
    const ac = (i) => { if (dur) dur(); const y = document.createElement('div'); el.querySelector('.kl30a-gic').replaceChildren(y); if (cap) cap.innerHTML = bas; dur = liste[i][1](y); };
    el.querySelector('.seg').addEventListener('click', (e) => { const b = e.target.closest('[data-gv]'); if (!b) return; el.querySelectorAll('[data-gv]').forEach((z) => z.setAttribute('aria-pressed', z === b)); ac(+b.dataset.gv); });
    ac(0);
    return () => { if (dur) dur(); };
  };

  /* ---------- sindirim kanalı (önden bakış; hastanın solu okurun sağında) ---------- */
  const L = ornekle([[206, 76], [210, 104], [213, 130], [206, 152], [188, 168], [168, 177]], 60);
  const G = ornekle([[222, 74], [232, 54], [256, 37], [288, 40], [312, 74], [319, 124], [301, 172], [262, 208], [212, 216], [168, 201]], 60);
  const ara = (i, u) => [lerp(L[i][0], G[i][0], u), lerp(L[i][1], G[i][1], u)];
  const say = (u, i) => (typeof u === 'function' ? u(i / 60) : u);
  const MERKEZ = Array.from({ length: 61 }, (_, i) => ara(i, 0.42));
  const dizi = (i0, i1, u) => Array.from({ length: i1 - i0 + 1 }, (_, k) => ara(i0 + k, say(u, i0 + k)));
  /* mide dilimi: iki kenar arasındaki alan, kenarlar ayrı çizilir (uçlar açık kalabilir), içte pililer */
  const mide = (o = {}) => {
    const { a = 0, b = 1, i0 = 0, i1 = 60, op = 1 } = o, A = dizi(i0, i1, a), B = dizi(i0, i1, b);
    const pili = [0.28, 0.5, 0.72].map((u) => P(dizi(i0 + 4, i1 - 3, (s) => { const i = s * 60; return lerp(say(a, i), say(b, i), u) + 0.03 * Math.sin(i * 0.7 + u * 9); }), { renk: DUVAR, w: 1.4, op: 0.3 })).join('');
    return `<g opacity="${op}">${P(A.concat(B.slice().reverse()), { kapali: true, dolgu: DOKU })}${pili}${P(dizi(i0 + 5, Math.round(lerp(i0, i1, 0.7)), (s) => { const i = s * 60; return lerp(say(a, i), say(b, i), 0.88); }), { renk: ISIK, w: 5, op: 0.45 })}${P(A, { renk: DUVAR, w: 2.4 })}${P(B, { renk: DUVAR, w: 2.4 })}</g>`;
  };
  const DUO = yumusa([[166, 189], [140, 180], [113, 189], [100, 214], [98, 245], [112, 272], [145, 285], [185, 281], [213, 266], [228, 250]]);
  const JEJ = yumusa([[228, 250], [244, 256], [270, 264], [303, 270], [318, 288], [296, 307], [250, 306], [206, 308], [182, 326], [202, 345], [250, 345], [300, 346], [318, 366], [295, 386], [245, 385], [195, 386], [167, 403], [182, 426], [235, 428], [260, 447], [230, 467], [170, 467], [125, 452], [90, 436]]);
  const CEK = yumusa([[74, 462], [64, 430], [60, 385], [61, 335]]);
  const SAF = yumusa([[158, 78], [153, 118], [150, 160], [138, 206], [106, 240]]);
  const OZO = [[213, -12], [213, 30], [214, 78]];
  const duoSon = DUO.slice(34); /* safra girişinden sonrası */
  const ozofagus = () => boru(OZO, 15, { dolgu: DOKU, cap: 'butt' });
  const pilor = () => el_(166, 189, 5, 15, { dolgu: DUVAR, renk: 'none', r: 8, op: 0.85 });
  const safraAgaci = () => boru(yumusa([[116, 112], [132, 128], [151, 138]]), 4, { dolgu: 'warn-soft', duvar: 'warn' }) + alan([[84, 106], [92, 86], [108, 88], [120, 106], [112, 120], [94, 120]], { dolgu: 'ok-soft', renk: 'ok', w: 2 }) + boru(SAF, 5, { dolgu: 'warn-soft', duvar: 'warn' })
    + alan([[112, 232], [130, 216], [170, 222], [215, 212], [262, 200], [268, 210], [220, 232], [170, 244], [128, 252]], { dolgu: YAG, renk: 'warn', w: 1.4 }) + P(yumusa([[258, 206], [200, 225], [150, 236], [106, 240]]), { renk: 'warn', w: 2, op: 0.8 });
  const cekum = () => boru(CEK, 32, { kiv: 15 }) + P(yumusa([[70, 474], [78, 486], [92, 484]]), { renk: DUVAR, w: 7 }) + P(yumusa([[70, 474], [78, 486], [92, 484]]), { renk: BAG, w: 4 });
  /* bypass ve bantta ortak: küçük üst kese ile ondan ayrı kalan mide */
  const KESE = [[206, 74], [203, 98], [211, 117], [226, 119], [240, 104], [235, 84], [222, 74]];
  const GF = G.findIndex((q) => q[0] > 272);
  const KESIK = yumusa([G[GF], [257, 46], [251, 66], [255, 94], [247, 122], [214, 134]]);
  const kese = () => P(yumusa(KESE, 8), { kapali: true, dolgu: DOKU }) + P(yumusa(KESE, 8), { renk: DUVAR, w: 2.4 });
  const kalanMide = (op) => {
    const q = KESIK.concat(L.slice(32), G.slice(GF).reverse());
    const pili = [0.35, 0.6, 0.8].map((u) => P(dizi(26, 57, (s) => u + 0.03 * Math.sin(s * 40 + u * 9)), { renk: DUVAR, w: 1.4, op: 0.3 })).join('');
    return `<g opacity="${op ?? 1}">${P(q, { kapali: true, dolgu: DOKU })}${pili}${P(L.slice(32), { renk: DUVAR, w: 2.4 })}${P(G.slice(GF), { renk: DUVAR, w: 2.4 })}${P(KESIK, { renk: DUVAR, w: 2.4 })}</g>`;
  };

  /* ================= 1) eş-VKİ eğrileri ================= */
  const SINIF = [[18.5, 'Bajo peso', 'aumentado'], [25, 'Peso normal', 'mínimo'], [30, 'Sobrepeso', 'aumentado'], [35, 'Obesidad clase 1', 'alto'], [40, 'Obesidad clase 2', 'muy alto'], [50, 'Obesidad clase 3', 'extremadamente alto'], [999, 'Superobesidad', 'sumamente alto']];
  const vkiYazi = (v) => sinif(+v.toFixed(1)) === sinif(v) ? vir(v) : '&lt;' + vir(sinif(v)[0], sinif(v)[0] === 18.5 ? 1 : 0);
  const sinif = (v) => SINIF.find((z) => v < z[0]);
  VIZ.kl30a_vki = (el) => {
    const M = ilk(el);
    const kg = (v, b) => v * (b / 100) ** 2;
    return SEKIL.grafik(el, {
      vb: [640, 420], vbDar: [380, 430], baslik: 'Curvas de IMC constante según talla y peso',
      x: { min: 145, max: 205, ad: 'Talla (cm)', adimlar: [150, 160, 170, 180, 190, 200] }, y: { min: 40, max: 160, ad: 'Peso (kg)', adimlar: [40, 60, 80, 100, 120, 140, 160] },
      param: [{ id: 'b', ad: 'Talla', min: 145, max: 205, adim: 1, deger: 170, birim: 'cm' }, { id: 'a', ad: 'Peso', min: 40, max: 160, adim: 1, deger: 130, birim: 'kg' }],
      ek: (S, p, X, Y) => {
        const E5 = [0, 18.5, 25, 30, 35, 40, 50, 99], dol = ['basic-soft', 'ok-soft', 'warn-soft', 'crit-soft', 'crit-soft', 'crit', 'crit'], op = [0.75, 0.9, 0.9, 0.55, 0.95, 0.3, 0.5];
        const v = p.a * 10000 / (p.b * p.b), i = SINIF.indexOf(sinif(v));
        const kn = (k, b) => clamp(kg(k, b), 40, 160);
        const x = X(p.b), y = Y(p.a), rx = clamp(x, X(145) + 52, X(205) - 52), ry = y < 60 ? y + 26 : y - 24;
        let s = '';
        for (let k = 0; k < 7; k++) {
          const u = [], a = []; for (let b = 145; b <= 205; b += 1) { a.push([X(b), Y(kn(E5[k], b))]); u.push([X(b), Y(kn(E5[k + 1], b))]); }
          s += P(a.concat(u.reverse()), { kapali: true, dolgu: dol[k], op: k === i ? op[k] : op[k] * 0.55 });
        }
        [18.5, 25, 30, 35, 40, 50].forEach((k) => {
          const c = []; for (let b = 145; b <= 205; b += 0.5) { const y = kg(k, b); if (y >= 40 && y <= 160) c.push([X(b), Y(y)]); }
          s += P(c, { renk: k >= 30 ? 'crit' : 'ink', w: k === 25 || k === 30 ? 2.4 : 1.6, op: 0.85 });
          const b = k === 50 ? 175 : k === 40 ? 195 : 201;
          s += E(S, X(b), Y(kg(k, b)) + 5, String(k).replace('.', ','), { a: 'middle', c: 'b k', renk: k >= 30 ? 'crit' : 'ink' });
        });
        [[16, 190, 'Bajo'], [21.8, 187, 'Normal'], [27.5, 185, 'Sobrepeso'], [32.5, 184, 'Clase 1'], [37.5, 184, 'Clase 2'], [44.5, 177, 'Clase 3'], [57, 156, 'Superobesidad']].forEach(([k, b, ad], j) => { if (Math.abs(X(b) - rx) < 84 && Math.abs(Y(kg(k, b)) - ry) < 22) return; s += E(S, X(b), Y(kg(k, b)) + 5, ad, { a: 'middle', c: j === i ? 'b k' : 'k' }); });
        s += P([[X(145), y], [x, y], [x, Y(40)]], { renk: 'accent', w: 1.8, kesik: true }) + S.daire(x, y, 8, { dolgu: 'accent', renk: 'paper', w: 2.5 });
        return s + S.rozet(rx, ry, 'IMC ' + vkiYazi(v), { w: 92 });
      },
      okuma: M((p) => { const v = p.a * 10000 / (p.b * p.b), z = sinif(v); return `<b>IMC ${vkiYazi(v)} kg/m² · ${z[1]}.</b> Riesgo de problemas de salud ${z[2]}. Con esta talla, el límite de IMC 30 corresponde a unos ${vir(kg(30, p.b))} kg. ${K(352)}`; })
    });
  };

  /* ================= 2) organ haritası (resim) ================= */
  VIZ.kl30a_organ = (el) => SEKIL.cizim(el, {
    baslik: 'Enfermedades asociadas a la obesidad por órganos',
    giris: `Toque un órgano; se muestran la enfermedad de ese sistema y la magnitud del riesgo que da el libro. ${K(353)}`,
    gorunumler: [{ ad: 'Anterior', resim: '../img/klinik/30a-organ.webp', en: 1024, boy: 1536, noktalar: [
      { x: 510, y: 77, ad: 'Cerebro', metin: `La obesidad, junto con la hipertensión, aumenta el riesgo de ictus isquémico. ${K(353)}` },
      { x: 509, y: 235, ad: 'Cuello y vía aérea superior', metin: `Un perímetro de cuello &gt;43 cm en el varón y &gt;40,5 cm en la mujer se asocia a apnea obstructiva del sueño, somnolencia diurna e hipertensión pulmonar. ${K(353)}` },
      { x: 415, y: 395, ad: 'Pulmón', metin: `El asma, la EPOC y la hipoventilación son frecuentes. ${K('352–353')}` },
      { x: 566, y: 448, ad: 'Corazón', metin: `El riesgo de hipertensión es 5 veces mayor. ${K(353)} El 70% de las mujeres obesas hipertensas presenta aumento de tamaño del ventrículo izquierdo. ${K(353)}` },
      { x: 434, y: 528, ad: 'Hígado', metin: `El 40% de los pacientes con esteatohepatitis no alcohólica (EHNA) son obesos y el 20% tiene dislipemia. ${K(353)}` },
      { x: 401, y: 612, ad: 'Vesícula biliar', metin: `En la mujer, el riesgo de enfermedad es ×3 con un IMC &gt;32 kg/m² y ×7 con un IMC &gt;45 kg/m². ${K(353)}` },
      { x: 540, y: 605, ad: 'Páncreas', metin: `En el 90% de los pacientes con diabetes tipo 2 el IMC es &gt;23 kg/m². ${K(353)}` },
      { x: 507, y: 748, ad: 'Útero', metin: `El 6% de la infertilidad primaria en la mujer puede atribuirse a la obesidad; el 30% de los cánceres de endometrio se relaciona con la obesidad. ${K(353)}` },
      { x: 375, y: 1092, ad: 'Rodilla', metin: `En el anciano, el riesgo de discapacidad atribuido al peso y a la osteoartritis es igual al de la cardiopatía. ${K(353)}` }
    ] }]
  });

  /* ================= 3) metabolik sendrom ölçütleri ================= */
  VIZ.kl30a_olcut = (el) => {
    const M = ilk(el);
    const A = { tg: false, hdl: false, ht: false, dm: false };
    const hesap = (p) => { const e = p.c === 'e', o = [p.bel > (e ? 102 : 88), A.tg || p.tg >= 150, A.hdl || p.hdl < (e ? 40 : 50), A.ht || p.kb > 130 || p.dkb > 85, A.dm || p.gl >= 5.6]; const n = o.filter(Boolean).length; return { e, o, n, met: n >= 3, tab: o[0] && n >= 3 }; };
    const lamba = (x, y, on) => el_(x, y, 7, 7, { dolgu: on ? 'crit' : 'paper', renk: on ? 'crit' : 'muted', w: 2 }) + (on ? el_(x - 2, y - 2, 2, 2, { dolgu: ISIK, renk: 'none' }) : '');
    /* karın aksiyel kesiti: bel çevresiyle orantılı büyür; kas ve viseral bölme içte */
    const kesit = (S, cx, cy, bel, on) => {
      const k = bel / 140, rx = 132 * k, ry = 98 * k, u = clamp((bel - 70) / 70, 0, 1), ix = rx - 7 - 24 * u, iy = ry - 6 - 19 * u;
      const hal = (x, y, r, a) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${a})">${el_(0, 0, r, r * 0.72, { dolgu: BAG, renk: DUVAR, w: 1.5 })}${el_(0, 0, r * 0.45, r * 0.26, { dolgu: 'paper', renk: DUVAR, w: 1, op: 0.8 })}</g>`;
      const g = 0.8 + 0.2 * u, yy = cy - iy * 0.22;
      let s = el_(cx, cy, rx, ry, { dolgu: YAG, renk: DUVAR, w: 2 }) + el_(cx, cy, ix, iy, { dolgu: KAS, renk: DUVAR, w: 1.2 }) + el_(cx, cy - 1, ix - 8, iy - 8, { dolgu: YAG, renk: DUVAR, w: 1 });
      s += el_(cx - 7.5, cy - iy + 5, 11, 4, { dolgu: KAS, renk: DUVAR, w: 1 }) + el_(cx + 15, cy - iy + 5, 11, 4, { dolgu: KAS, renk: DUVAR, w: 1 });
      s += el_(cx - ix * 0.45, cy + iy * 0.45, 13, 9, { dolgu: KAS, renk: DUVAR, w: 1, r: -25 }) + el_(cx + ix * 0.45, cy + iy * 0.45, 13, 9, { dolgu: KAS, renk: DUVAR, w: 1, r: 25 });
      s += el_(cx, cy + iy * 0.52, 15, 11, { dolgu: KEMIK, renk: 'ink', w: 1.4 }) + el_(cx, cy + iy * 0.52 + 14, 5, 4, { dolgu: 'paper', renk: 'ink', w: 1.2 });
      s += el_(cx + 5, cy + iy * 0.52 - 18, 5, 5, { dolgu: 'crit', renk: 'paper', w: 1 }) + el_(cx - 9, cy + iy * 0.52 - 18, 6.5, 5, { dolgu: 'basic', renk: 'paper', w: 1 });
      [[-0.52, 0, 14, 20], [-0.22, -0.28, 14, -30], [0.12, -0.05, 13, 40], [0.34, -0.34, 14, 10], [0.6, 0.02, 13, -50]].forEach(([a, b, r, d]) => { s += hal(cx + ix * a, yy + iy * b, r * g, d); });
      /* mezura */
      const c = on ? 'crit' : 'accent', bx = rx + 6, by = ry + 6; let cz = '';
      for (let a = 0; a < 360; a += 6) { const q = (a * Math.PI) / 180, h = a % 30 ? 4 : 7; cz += `M${f(cx + (bx + 4) * Math.cos(q))} ${f(cy + (by + 4) * Math.sin(q))}L${f(cx + (bx + 4 - h) * Math.cos(q))} ${f(cy + (by + 4 - h) * Math.sin(q))}`; }
      s += el_(cx, cy, bx, by, { renk: c, w: 9, op: 0.35 }) + `<path d="${cz}" style="stroke:${R(c)};stroke-width:1.3;fill:none"/>`;
      return s + S.rozet(cx, cy + by + 1, bel + ' cm', { renk: c, dolgu: on ? 'crit-soft' : 'accent-soft', w: 74 });
    };
    const tup = (S, x, y, tg, on) => { const h = 88, d = (h - 8) * (tg - 0) / 400, e = y + h - 2.5 - (h - 8) * 150 / 400; return dik(x - 15, y, 30, h, { r: 14, dolgu: 'paper', renk: 'ink', w: 1.8 }) + dik(x - 12.5, y + h - d - 2.5, 25, d, { r: 10, dolgu: YAG, renk: 'none' }) + dik(x - 12.5, y + h - d - 2.5, 25, Math.min(7, d), { r: 3, dolgu: on ? 'crit' : 'warn', renk: 'none', op: 0.75 }) + dik(x - 19, y - 6, 38, 9, { r: 4, dolgu: 'clin', renk: 'ink', w: 1 }) + P([[x - 20, e], [x + 20, e]], { renk: 'ink', w: 1.6, kesik: '3 3' }); };
    const hdlT = (S, x, y, hdl, esik, on) => { let s = el_(x, y + 42, 42, 42, { dolgu: 'crit-soft', renk: DUVAR, w: 2 }); const n = Math.round(hdl / 4); for (let i = 0; i < n; i++) { const a = i * 2.399, r = 8.3 * Math.sqrt(i + 0.4), px = x + r * Math.cos(a), py = y + 42 + r * Math.sin(a); s += el_(px, py, 6, 4.6, { dolgu: on ? 'crit' : 'ok', renk: 'paper', w: 1.1, r: i * 40 }) + el_(px, py, 2, 1.6, { dolgu: YAG, renk: 'none' }); } return s; };
    const mano = (S, x, y, kb, on) => { const ac = (v) => ((-225 + (270 * v) / 240) * Math.PI) / 180, cy = y + 43; let c = ''; for (let v = 0; v <= 240; v += 20) c += `M${f(x + 38 * Math.cos(ac(v)))} ${f(cy + 38 * Math.sin(ac(v)))}L${f(x + 31 * Math.cos(ac(v)))} ${f(cy + 31 * Math.sin(ac(v)))}`; const yay = []; for (let v = 130; v <= 240; v += 5) yay.push([x + 34 * Math.cos(ac(v)), cy + 34 * Math.sin(ac(v))]);
      return boru(yumusa([[x, cy + 42], [x + 4, cy + 54], [x + 24, cy + 56], [x + 44, cy + 46]]), 5, { dolgu: METAL, duvar: 'ink' }) + el_(x, cy, 43, 43, { dolgu: 'paper', renk: 'ink', w: 3 }) + P(yay, { renk: 'crit', w: 7, op: 0.35, cap: 'butt' }) + `<path d="${c}" style="stroke:${R('ink')};stroke-width:1.5"/>` + P([[x - 9 * Math.cos(ac(kb)), cy - 9 * Math.sin(ac(kb))], [x + 32 * Math.cos(ac(kb)), cy + 32 * Math.sin(ac(kb))]], { renk: on ? 'crit' : 'ink', w: 3 }) + el_(x, cy, 4.5, 4.5, { dolgu: 'ink', renk: 'none' }); };
    const gluk = (S, x, y, g, on) => dik(x - 8, y + 72, 16, 24, { r: 2, dolgu: 'paper', renk: 'ink', w: 1.4 }) + dik(x - 5, y + 88, 10, 7, { r: 2, dolgu: 'crit', renk: 'none' }) + `<path d="M${x - 30} ${y + 8}Q${x} ${y - 10} ${x + 30} ${y + 8}L${x + 25} ${y + 66}Q${x} ${y + 84} ${x - 25} ${y + 66}Z" style="fill:${R('basic')};stroke:${R('ink')};stroke-width:1.8"/>` + dik(x - 23, y + 12, 46, 27, { r: 4, dolgu: 'paper', renk: 'ink', w: 1.2 }) + S.t(x, y + 31, vir(g), { a: 'middle', c: 'b', renk: on ? 'crit' : 'ink' }) + el_(x, y + 54, 8, 6, { dolgu: 'paper', renk: 'ink', w: 1.2 });
    const don = SEKIL.sahne(el, {
      vb: [640, 400], vbDar: [380, 620], baslik: 'Criterios del síndrome metabólico',
      secenek: { id: 'c', ad: 'Sexo', liste: [{ d: 'e', ad: 'Varón' }, { d: 'k', ad: 'Mujer' }] },
      param: [{ id: 'bel', ad: 'Perímetro de cintura', min: 70, max: 140, adim: 1, deger: 96, birim: 'cm' }, { id: 'tg', ad: 'Triglicéridos', min: 50, max: 400, adim: 5, deger: 170, birim: 'mg/dL' }, { id: 'hdl', ad: 'HDL', min: 20, max: 80, adim: 1, deger: 44, birim: 'mg/dL' }, { id: 'kb', ad: 'Presión sistólica', min: 100, max: 180, adim: 1, deger: 136, birim: 'mmHg' }, { id: 'dkb', ad: 'Presión diastólica', min: 50, max: 100, adim: 1, deger: 80, birim: 'mmHg' }, { id: 'gl', ad: 'Glucosa en ayunas', min: 4, max: 10, adim: 0.1, deger: 5.2, birim: 'mmol/L' }],
      ciz: (S, t, p) => {
        const h = hesap(p), o = h.o, [cx, cy] = S.dar ? [190, 124] : [160, 152];
        let s = kesit(S, cx, cy, p.bel, o[0]) + E(S, cx, S.dar ? 254 : 284, `Cintura: umbral &gt;${h.e ? 102 : 88} cm`, { a: 'middle', c: 'k' });
        const yer = S.dar ? [[100, 276], [285, 276], [100, 428], [285, 428]] : [[400, 18], [550, 18], [400, 172], [550, 172]];
        s += tup(S, yer[0][0], yer[0][1] + 6, p.tg, o[1]) + hdlT(S, yer[1][0], yer[1][1] + 4, p.hdl, 0, o[2]) + mano(S, yer[2][0], yer[2][1], p.kb, o[3]) + gluk(S, yer[3][0], yer[3][1], p.gl, o[4]);
        ['Triglicéridos ≥150', `HDL &lt;${h.e ? 40 : 50}`, 'PA &gt;130 o &gt;85', 'Glucosa ≥5,6'].forEach((ad, i) => { const [x, y] = yer[i]; s += S.t(x + 8, y + 121, ad, { a: 'middle', c: 'k b', renk: o[i + 1] ? 'crit' : 'ink' }) + lamba(x - 62, y + 116, o[i + 1]); });
        const by = S.dar ? 580 : 340, x0 = S.dar ? 30 : 48;
        for (let i = 0; i < 5; i++) s += el_(x0 + i * 25, by, 9.5, 9.5, { dolgu: i < h.n ? 'crit' : 'paper', renk: i < h.n ? 'crit' : 'muted', w: 2 });
        s += P([[x0 + 62, by - 15], [x0 + 62, by + 15]], { renk: 'ink', w: 1.8, kesik: '3 3' });
        s += S.t(x0 + 120, by + 6, `${h.n}/5${h.met ? ' · Cumple la definición' : ' · umbral 3'}`, { c: 'b', renk: h.met ? 'crit' : 'ink' });
        return s + S.t(S.dar ? x0 - 10 : 48, by + (S.dar ? 31 : 36), `${h.tab ? '✓' : '–'} Tabla 58.4: obesidad central + 2 criterios`, { c: 'k b', renk: h.tab ? 'crit' : 'muted' });
      },
      metin: M((p) => { const h = hesap(p); return `<b>${h.n}/5 criterios cumplidos.</b> ${h.met ? (h.tab ? 'Hay síndrome metabólico según la regla del texto («al menos tres criterios») y según la de la tabla («obesidad central + dos criterios»).' : 'Se cumple la regla del texto («al menos tres de cinco»); pero no se cumple la Tabla 58.4, que exige la obesidad central, porque el perímetro de cintura no supera el umbral.') : `Criterios que faltan para alcanzar los tres del texto: ${3 - h.n}.`} Para el criterio de presión basta una sistólica &gt;130 o una diastólica &gt;85 mmHg, o el tratamiento de la hipertensión. Cada apartado se cuenta una vez. ${K('353–354')}`; })
    });
    anahtar(el, A, [['tg', 'Tratamiento de la hipertrigliceridemia'], ['hdl', 'Tratamiento del colesterol HDL bajo'], ['ht', 'Tratamiento de la hipertensión'], ['dm', 'Diabetes tipo 2 diagnosticada']]);
    return don;
  };

  /* ================= 4) yağ dokusu → NFκB ================= */
  VIZ.kl30a_inflam = (el) => {
    const M = ilk(el);
    const sev = (p) => clamp(0.08 + 0.72 * p.y / 100 + (p.m === 'h' ? 0.28 : 0) - (p.m === 'a' ? 0.38 : 0), 0, 1);
    const ffa = (x, y, r) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${r})">${P([[-9, 0], [-5, -3.5], [-1, 1.5], [3, -3.5], [7, 1]], { renk: 'warn', w: 3 })}${tane(-9, 0, 3.4, 'warn')}</g>`;
    const tnf = (x, y) => tane(x - 3.6, y + 2.4, 4, 'crit') + tane(x + 3.6, y + 2.4, 4, 'crit') + tane(x, y - 3.6, 4, 'crit');
    const il6 = (x, y) => dik(x - 4.6, y - 4.6, 9.2, 9.2, { r: 2, don: 45, dolgu: 'clin', renk: 'paper', w: 1.1 });
    const adip = (x, y) => el_(x, y, 6.5, 4, { dolgu: 'ok', renk: 'paper', w: 1.1 });
    const CIZ = [ffa, tnf, il6, adip];
    const yagHucre = (x, y, r, kay) => { const q = []; for (let a = 0; a < 12; a++) { const z = (a / 12) * 2 * Math.PI; q.push([x + r * (1 + 0.035 * Math.sin(a * 2.3 + kay)) * Math.cos(z), y + r * (1 + 0.035 * Math.cos(a * 1.7 + kay)) * Math.sin(z)]); } return alan(q, { dolgu: DOKU, renk: DUVAR, w: 2 }) + el_(x, y, r * 0.86, r * 0.86, { dolgu: YAG, renk: 'warn', w: 1.2 }) + el_(x - r * 0.3, y - r * 0.34, r * 0.24, r * 0.15, { dolgu: ISIK, renk: 'none', r: -35, op: 0.7 }) + el_(x + r * 0.89 * Math.cos(kay), y + r * 0.89 * Math.sin(kay), r * 0.1 + 3, r * 0.2 + 3, { dolgu: 'clin', renk: 'paper', w: 1, r: (kay * 180) / Math.PI }); };
    return SEKIL.sahne(el, {
      vb: [640, 430], vbDar: [380, 660], hareket: true, baslik: 'Sustancias liberadas por el tejido adiposo y vía NFκB en la célula diana',
      secenek: { id: 'm', ad: 'Situación', liste: [{ d: 'y', ad: 'Tejido adiposo' }, { d: 'h', ad: '+ Hipoxia (apnea del sueño)' }, { d: 'a', ad: '+ Adiponectina' }] },
      param: [{ id: 'y', ad: 'Masa grasa (esquema)', min: 0, max: 100, adim: 5, deger: 40 }],
      ciz: (S, t, p) => {
        const d = S.dar, y = p.y / 100, sv = sev(p), k = 0.72 + 0.34 * y;
        let s = '';
        /* yağ hücreleri */
        const H = d ? [[70, 72, 44, 2.2], [160, 62, 42, 5.1], [252, 78, 46, 1.2], [118, 140, 34, 0.5], [322, 130, 32, 3.8]] : [[66, 74, 44, 2.2], [150, 104, 42, 5.6], [62, 176, 46, 0.6], [146, 208, 44, 3.6], [72, 284, 42, 4.6]];
        H.forEach((h) => { s += yagHucre(h[0], h[1], h[2] * k, h[3]); });
        /* kılcal damar */
        const dm = d ? [[-10, 218], [390, 218]] : [[240, -10], [240, 370]], gen = 46;
        s += P(dm, { renk: DUVAR, w: gen + 10, cap: 'butt' }) + P(dm, { renk: DOKU, w: gen + 5, cap: 'butt' }) + P(dm, { renk: 'crit-soft', w: gen - 4, cap: 'butt' });
        for (let i = 0; i < 6; i++) { const u = ((t * 0.05 + i / 6) % 1) * 420 - 20, w = i % 2 ? 9 : -9, [x, yy] = d ? [u, 218 + w] : [240 + w, u]; s += el_(x, yy, d ? 11 : 7, d ? 7 : 11, { dolgu: 'crit', renk: DUVAR, w: 1, op: 0.55 }) + el_(x, yy, d ? 5 : 3, d ? 3 : 5, { dolgu: 'crit-soft', renk: 'none', op: 0.6 }); }
        /* hedef hücre: çift katlı zar */
        const [cx, cy, rx, ry] = d ? [190, 448, 172, 158] : [468, 196, 158, 172], zar = [];
        for (let a = 0; a < 84; a++) { const z = (a / 84) * 2 * Math.PI; zar.push([Math.cos(z), Math.sin(z)]); }
        s += el_(cx, cy, rx, ry, { dolgu: 'basic-soft', renk: 'none' }) + el_(cx, cy, rx - 4, ry - 4, { renk: 'basic', w: 7, op: 0.25 }) + zar.map(([c, n]) => el_(cx + rx * c, cy + ry * n, 2.7, 2.7, { dolgu: 'basic', renk: 'none' }) + el_(cx + (rx - 9) * c, cy + (ry - 9) * n, 2.7, 2.7, { dolgu: 'basic', renk: 'none' })).join('');
        /* çekirdek + DNA */
        const [nx, ny] = [cx + (d ? 78 : 62), cy + 62];
        s += el_(nx, ny, 66, 54, { dolgu: 'clin-soft', renk: 'clin', w: 2.5 }) + el_(nx, ny, 61, 49, { renk: 'clin', w: 1, op: 0.6 });
        const s1 = [], s2 = []; let bas = ''; for (let i = 0; i <= 40; i++) { const x = nx - 46 + i * 2.3, a = Math.sin(i * 0.42) * 9; s1.push([x, ny + 20 + a]); s2.push([x, ny + 20 - a]); if (i % 3 === 1) bas += `M${f(x)} ${f(ny + 20 + a)}V${f(ny + 20 - a)}`; }
        s += `<path d="${bas}" style="stroke:${R('muted')};stroke-width:1.4"/>` + P(s1, { renk: 'clin', w: 2.4 }) + P(s2, { renk: 'ink', w: 2.4 });
        /* reseptörler: TNF/yağ asidi üstte, insülin altta */
        const rT = d ? [cx - 70, cy - 145] : [cx - 145, cy - 72], rI = d ? [cx + 74, cy - 143] : [cx - 146, cy + 68];
        const rec = (q, renk) => { const a = d ? 0 : -90; return `<g transform="translate(${f(q[0])} ${f(q[1])}) rotate(${a})">${P([[-6, 22], [-6, -8], [-13, -19]], { renk, w: 6 })}${P([[6, 22], [6, -8], [13, -19]], { renk, w: 6 })}</g>`; };
        s += rec(rT, 'crit') + rec(rI, 'accent');
        const iT = d ? [rT[0], rT[1] + 30] : [rT[0] + 30, rT[1]], iI = d ? [rI[0], rI[1] + 30] : [rI[0] + 30, rI[1]], bek = d ? [cx - 66, cy - 18] : [cx - 30, cy - 58];
        /* kaskad ve insülin sinyali */
        s += `<g opacity="${f(0.2 + 0.8 * sv)}">${S.ok([iT, [bek[0] - (d ? 2 : 22), bek[1] - (d ? 20 : 4)]], { renk: 'crit', w: 2 + 3 * sv })}</g>`;
        const hed = d ? [cx + 74, cy - 34] : [cx - 46, cy + 68];
        s += `<g opacity="${f(clamp(1.05 - sv, 0.15, 1))}">${S.ok([iI, hed], { renk: 'accent', w: 5 - 3.5 * sv })}</g>`;
        if (sv > 0.45) s += P([[lerp(iI[0], hed[0], 0.4) - 8, lerp(iI[1], hed[1], 0.4) - 8], [lerp(iI[0], hed[0], 0.4) + 8, lerp(iI[1], hed[1], 0.4) + 8]], { renk: 'crit', w: 4 }) + P([[lerp(iI[0], hed[0], 0.4) + 8, lerp(iI[1], hed[1], 0.4) - 8], [lerp(iI[0], hed[0], 0.4) - 8, lerp(iI[1], hed[1], 0.4) + 8]], { renk: 'crit', w: 4 });
        /* NFκB: p50/p65 çifti sitoplazmadan çekirdeğe */
        const g = yum((sv - 0.25) / 0.4), nf = [lerp(bek[0], nx - 8, g), lerp(bek[1], ny - 10, g) + Math.sin(t * 2) * 1.5];
        if (g > 0.05) s += P([bek, [nx - 8, ny - 10]], { renk: 'crit', w: 1.8, kesik: '3 4', op: 0.7 });
        if (g > 0.25) s += el_(bek[0] - 9, bek[1], 13, 11, { renk: 'crit', w: 1.4, kesik: true, op: 0.7 }) + el_(bek[0] + 9, bek[1] + 2, 12, 10, { renk: 'warn', w: 1.4, kesik: true, op: 0.7 });
        s += el_(nf[0] - 9, nf[1], 13, 11, { dolgu: 'crit', renk: 'paper', w: 1.5 }) + el_(nf[0] + 9, nf[1] + 2, 12, 10, { dolgu: 'warn', renk: 'paper', w: 1.5 });
        s += E(S, nf[0], nf[1] + (g > 0.6 ? -14 : 27), 'NFκB', { a: 'middle', c: 'b k' });
        if (p.m === 'h') { const hb = d ? [cx - 128, cy + 62] : [cx + 30, cy - 128]; s += S.ok([[hb[0] + (d ? 14 : -10), hb[1] - (d ? 22 : -14)], [bek[0] + (d ? -12 : 16), bek[1] + (d ? 32 : -14)]], { renk: 'basic', w: 4 }) + E(S, hb[0] + (d ? 18 : 0), hb[1], 'O₂ ↓ hipoxia', { a: 'middle', c: 'b k', renk: 'basic' }); }
        /* tanecikler: yağ hücresi → damar → hedef */
        const n = [Math.round(2 + 6 * y), Math.round(1 + 6 * y + (p.m === 'h' ? 4 : 0) - (p.m === 'a' ? 3 * y + 1 : 0)), Math.round(1 + 5 * y + (p.m === 'h' ? 3 : 0) - (p.m === 'a' ? 3 * y + 1 : 0)), p.m === 'a' ? 7 : 1];
        n.forEach((m, c) => { for (let i = 0; i < m; i++) {
          const u = (t * 0.11 + i / m + c * 0.13) % 1, h = H[(i * 2 + c) % 5], var_ = ((i * 37 + c * 53) % 40) - 20;
          const yl = d ? [[h[0], h[1] + h[2] * k], [h[0] + var_, 205], [lerp(h[0], rT[0], 0.5) + var_, 228], [rT[0] + var_ * 0.5, rT[1] - 24]] : [[h[0] + h[2] * k, h[1]], [226, h[1] + var_], [254, lerp(h[1], rT[1], 0.5) + var_], [rT[0] - 24, rT[1] + var_ * 0.5]];
          const q = S.boyunca(yl, u); s += `<g opacity="${f(clamp(Math.min(u, 1 - u) * 9, 0, 1))}">${CIZ[c](q[0], q[1], i * 47)}</g>`; } });
        for (let i = 0; i < 3; i++) { const u = (t * 0.14 + i / 3) % 1, q = d ? [lerp(330, rI[0], u), lerp(205, rI[1] - 24, u)] : [lerp(244, rI[0] - 24, u), lerp(330, rI[1], u)]; s += el_(q[0], q[1], 5.5, 5.5, { dolgu: 'accent', renk: 'paper', w: 1.4 }); }
        /* etiketler */
        s += E(S, d ? 190 : 108, d ? 16 : 18, 'Adipocitos', { a: 'middle', c: 'b k' }) + E(S, d ? 372 : 240, d ? 264 : 388, 'Capilar', { a: d ? 'end' : 'middle', c: 'k' });
        s += E(S, d ? 372 : 632, d ? 286 : 18, 'Célula diana', { a: 'end', c: 'b k' }) + E(S, nx, ny + 47, 'Núcleo', { a: 'middle', c: 'k', renk: 'clin' });
        s += E(S, hed[0] + (d ? -4 : 6), hed[1] + (d ? 20 : 24), ['Señal', 'de la insulina'], { a: d ? 'middle' : 'middle', c: 'k', lh: 15, renk: 'accent' });
        s += E(S, d ? 324 : 108, d ? 182 : 348, `PPAR-γ ${y >= 0.3 && p.m !== 'a' ? '↓' : ''}`, { a: 'middle', c: 'b k', renk: y >= 0.3 && p.m !== 'a' ? 'crit' : 'ink' });
        const ly = d ? 634 : 415, lx = d ? [16, 128, 206, 282] : [60, 235, 340, 435], ad = [d ? 'Ácido graso' : 'Ácido graso libre', 'TNF-α', 'IL-6', 'Adiponectina'];
        ad.forEach((a, i) => { s += CIZ[i](lx[i], ly, 0) + S.t(lx[i] + 12, ly + 5, a, { c: 'k' }); });
        return s;
      },
      metin: M((p) => `<b>${p.m === 'h' ? 'Se ha añadido la hipoxia.' : p.m === 'a' ? 'Se ha añadido la adiponectina.' : p.y < 30 ? 'Poca masa grasa.' : 'Masa grasa aumentada.'}</b> ${p.m === 'h' ? 'La hipoxia también activa NFκB; la producción de TNF-α e IL-6 aumenta todavía más.' : p.m === 'a' ? 'La adiponectina antiinflamatoria reduce la producción y el efecto del TNF-α y bloquea la producción de IL-6. Su nivel no aumenta en la obesidad.' : p.y < 30 ? 'NFκB permanece en el citoplasma y la señal de la insulina progresa.' : 'La cascada de ácidos grasos libres y TNF-α lleva NFκB al núcleo; la señal de la insulina se debilita y en el adipocito se suprime PPAR-γ.'} ${K(354)}`)
    });
  };

  /* ================= 5) apne · hipopne · RERA ================= */
  VIZ.kl30a_apne = (el) => {
    const M = ilk(el), A = { uy: false }, T0 = 8;
    const skor = (p) => { const uy = A.uy || p.o === 'r', olay = p.s >= 10 && p.a >= 30; return { uy, olay, cms: olay && p.d >= 4, aasm: olay && (p.d >= 3 || uy), ap: p.s >= 10 }; };
    const don = SEKIL.sahne(el, {
      vb: [640, 440], vbDar: [380, 470], baslik: 'Cuatro trazados de los eventos respiratorios',
      secenek: { id: 'o', ad: 'Evento', liste: [{ d: 'a', ad: 'Apnea' }, { d: 'h', ad: 'Hipopnea' }, { d: 'r', ad: 'RERA' }] },
      param: [{ id: 's', ad: 'Duración', min: 5, max: 40, adim: 1, deger: 18, birim: 's' }, { id: 'a', ad: 'Caída del flujo', min: 10, max: 90, adim: 5, deger: 50, birim: '%' }, { id: 'd', ad: 'Caída de SpO₂', min: 0, max: 10, adim: 1, deger: 3, birim: '%' }],
      ciz: (S, t, p) => {
        kayGoster(el, 's', p.o !== 'r'); kayGoster(el, 'a', p.o === 'h'); kayGoster(el, 'd', p.o !== 'r'); ankGoster(el, 'uy', p.o !== 'r');
        const k = skor(p), d = S.dar, x0 = d ? 12 : 120, x1 = S.w - 14, X = (z) => lerp(x0, x1, z / 60), sure = p.o === 'r' ? 18 : p.s, son = T0 + sure;
        const Y = d ? [66, 152, 238, 324] : [56, 138, 222, 304], dus = p.o === 'r' ? 0 : p.d;
        let s = dik(X(T0), 18, X(son) - X(T0), Y[3] + 18, { r: 3, dolgu: p.o === 'r' ? 'basic-soft' : 'crit-soft', renk: 'none', op: 0.7 });
        for (let z = 0; z <= 60; z += 10) s += `<line x1="${f(X(z))}" x2="${f(X(z))}" y1="18" y2="${Y[3] + 36}" class="sk-izgara"/>` + S.t(clamp(X(z), 12, S.w - 14), Y[3] + 54, z, { a: 'middle', c: 'k m' });
        s += S.t((x0 + x1) / 2, Y[3] + 74, 'Tiempo (s)', { a: 'middle', c: 'k' });
        const gec = (z) => yum((z - T0 + 0.2) / 0.2) * (1 - yum((z - son) / 0.2));
        const akim = (z) => { const e = gec(z), sn = Math.sin((z * Math.PI) / 2); if (p.o === 'a') return sn * (1 - e) * (z > son && z < son + 9 ? 1.25 : 1); if (p.o === 'h') return sn * (1 - (e * p.a) / 100) * (z > son && z < son + 9 ? 1.2 : 1); return sn > 0 ? lerp(sn, Math.min(sn, 0.82 + 0.025 * Math.sin(z * 6)), e) : sn * (1 - 0.15 * e); };
        const caba = (z) => Math.sin((z * Math.PI) / 2) * lerp(0.5, 0.5 + 0.6 * clamp((z - T0) / sure, 0, 1), gec(z));
        const bas = T0 + Math.min(7, sure * 0.4 + 2), dip = son + 4, spo = (z) => 96 - dus * (z < dip ? yum((z - bas) / (dip - bas)) : 1 - yum((z - dip) / 9));
        const eeg = (z) => { const u = k.uy ? yum((z - son + 0.8) / 0.8) * (1 - yum((z - son - 5) / 1.5)) : 0; const yv = 0.42 * Math.sin(z * 5.1) + 0.3 * Math.sin(z * 8.3 + 1) + 0.2 * Math.sin(z * 2.2); const hz = 0.5 * Math.sin(z * 41) + 0.45 * Math.sin(z * 57 + 2) + 0.4 * Math.sin(z * 33 + 1); return lerp(yv * 0.75, hz, u); };
        const iz = (fn, y, h, renk, st = 0.2) => { const q = []; for (let z = 0; z <= 60; z += st) q.push([X(z), y - h * fn(z)]); return P(q, { renk, w: 2 }); };
        s += iz(akim, Y[0], 24, p.o === 'r' ? 'basic' : 'crit') + iz(caba, Y[1], 25, 'basic') + iz((z) => (spo(z) - 92) / 6, Y[2], 28, 'clin') + iz(eeg, Y[3], 17, k.uy ? 'warn' : 'muted', 0.04);
        ['Flujo de aire', 'Esfuerzo toracoabdominal', 'SpO₂ (%)', 'EEG: despertar cortical'].forEach((a, i) => { s += d ? E(S, x0, Y[i] - 33, a, { c: 'k b' }) : S.t(6, Y[i] - (i % 2 ? 6 : 0), i === 1 ? ['Esfuerzo', 'toracoabdominal'] : i === 3 ? ['EEG: despertar', 'cortical'] : a, { c: 'k b' }); });
        s += E(S, X(0) + 4, Y[2] - 8 + (d ? 28 : 26), '96', { c: 'k', renk: 'clin' });
        if (dus) s += E(S, clamp(X(dip), 40, S.w - 26), Y[2] - (28 * (spo(dip) - 92)) / 6 + 18, String(96 - dus), { a: 'middle', c: 'k b', renk: 'clin' });
        if (k.uy) s += E(S, X(son) + 4, Y[3] + 33, 'Despertar', { c: 'k b', renk: 'warn' });
        s += S.ok([[X(T0), 10], [X(son), 10]], { renk: 'ink', w: 1.6, cift: true }) + E(S, X(son) + 8, 15, sure + ' s', { c: 'k b' });
        const by = S.h - 17, roz = (x, ad, on, w) => S.rozet(x, by, `${on ? '✓' : '–'} ${ad}`, { w, renk: on ? 'crit' : 'muted', dolgu: on ? 'crit-soft' : 'paper' });
        if (p.o === 'a') s += roz(S.w / 2, k.ap ? 'Apnea obstructiva' : 'Sin apnea (&lt;10 s)', k.ap, 190);
        else if (p.o === 'h') s += roz(S.w / 2 - 92, 'Hipopnea CMS', k.cms, 160) + roz(S.w / 2 + 92, 'Hipopnea AASM', k.aasm, 166);
        else s += roz(S.w / 2, 'Ejemplo de RERA', true, 150);
        return s;
      },
      metin: M((p) => {
        const k = skor(p);
        if (p.o === 'a') return `<b>Valoración de la apnea.</b> El flujo se interrumpe y el esfuerzo respiratorio persiste. ${k.ap ? `Una interrupción de ${p.s} s cumple el criterio de ≥10 s: apnea obstructiva.` : `Una interrupción de ${p.s} s no alcanza el umbral de 10 s; no se puntúa como apnea.`} ${K('354–355')}`;
        if (p.o === 'r') return `<b>RERA.</b> El pico del flujo se aplana (limitación del flujo), el esfuerzo aumenta y el evento termina con un despertar cortical. El descenso de la SpO₂ no forma parte de la definición. ${K(355)}`;
        return `<b>Valoración de la hipopnea.</b> ${!k.olay ? `No se cumple la condición común (≥10 s y reducción del flujo ≥30%); no se puntúa según ninguna de las dos reglas.` : k.cms ? 'Descenso de la SpO₂ ≥4%: el evento es una hipopnea según los criterios tanto de los CMS como de la AASM.' : k.aasm ? `Solo se cumple la regla de la AASM (${p.d >= 3 ? 'Caída de SpO₂ del 3%' : 'el evento termina con un despertar'}); los CMS exigen un descenso de al menos el 4%.` : 'El descenso de la SpO₂ es inferior al 3% y no hay despertar; no se cumple ninguna de las dos reglas.'} ${K(355)}`;
      })
    });
    anahtar(el, A, [['uy', 'Despertar al final del evento']]);
    return don;
  };

  /* ================= 6) orofarinks kesiti ================= */
  const farinksKesit = (el) => {
    const M = ilk(el), A = { op: false };
    const lum = (p) => { const u = p.y / 100, k = A.op ? 0.8 : 1; return [lerp(46, 17, u) * k, lerp(20, 27, u) * (A.op ? 0.86 : 1)]; };
    const don = SEKIL.sahne(el, {
      vb: [640, 392], vbDar: [400, 576], baslik: 'Sección axial de la orofaringe',
      param: [{ id: 'y', ad: 'Grasa de pared lateral (esq.)', min: 0, max: 100, adim: 2, deger: 20 }],
      ciz: (S, t, p) => {
        const u = p.y / 100, [a, b] = lum(p), cx = 200, cy = 200, iki = (fn) => fn(-1) + fn(1), kal = 5 + 15 * u;
        const DIS = [[200, 16], [262, 26], [318, 72], [346, 140], [358, 215], [336, 288], [276, 338], [200, 352], [124, 338], [64, 288], [42, 215], [54, 140], [82, 72], [138, 26]];
        const ic = DIS.map(([x, y]) => { const h = Math.hypot(x - 200, y - 190); return [200 + (x - 200) * (1 - kal / h), 190 + (y - 190) * (1 - kal / h)]; });
        let s = alan(DIS, { dolgu: YAG, renk: DUVAR, w: 2.4 }) + alan(ic, { dolgu: DOKU, renk: DUVAR, w: 1, op: 0.95 });
        /* arkada omur, kaslar */
        s += iki((z) => el_(200 + z * 72, 300, 46, 24, { dolgu: KAS, renk: DUVAR, w: 1.2, r: -z * 22 }) + el_(200 + z * 118, 232, 17, 34, { dolgu: KAS, renk: DUVAR, w: 1.2, r: z * 14 }));
        s += alan([[160, 262], [178, 244], [222, 244], [240, 262], [248, 288], [224, 294], [206, 330], [194, 330], [176, 294], [152, 288]], { dolgu: KEMIK, renk: 'ink', w: 1.8 }) + el_(200, 296, 13, 10, { dolgu: 'paper', renk: 'ink', w: 1.4 }) + el_(200, 296, 8, 6, { dolgu: YAG, renk: 'ink', w: 1 });
        s += iki((z) => el_(200 + z * 22, 236, 17, 7, { dolgu: KAS, renk: DUVAR, w: 1, r: z * 12 }) + el_(200 + z * 82, 246, 8, 8, { dolgu: 'crit', renk: 'paper', w: 1.5 }) + el_(200 + z * 98, 252, 10, 8, { dolgu: 'basic', renk: 'paper', w: 1.5 }));
        /* alt çene */
        const CENE = yumusa([[92, 206], [98, 138], [136, 78], [200, 52], [264, 78], [302, 138], [308, 206]]);
        s += P(CENE, { renk: 'ink', w: 19 }) + P(CENE, { renk: KEMIK, w: 16 }) + P(CENE, { renk: YAG, w: 5, op: 0.9 });
        /* dil */
        const di = 4 + 4 * u, DIL = [[200, 74], [246, 88], [264, 128], [250, 162], [222, cy - b - di], [200, cy - b - di + 2], [178, cy - b - di], [150, 162], [136, 128], [154, 88]];
        s += alan(DIL, { dolgu: KAS, renk: DUVAR, w: 1.6 }) + P([[200, 80], [200, cy - b - di - 4]], { renk: DUVAR, w: 1.4, op: 0.5 });
        for (let i = 1; i < 6; i++) s += iki((z) => P(yumusa([[200 + z * i * 9, 84 + i * i * 0.9], [200 + z * i * 10, 125], [200 + z * i * 7, cy - b - di - 10 - i * 2]]), { renk: DUVAR, w: 1, op: 0.35 }));
        for (let i = 0; i < 9; i++) s += iki((z) => el_(200 + z * (10 + ((i * 17) % 38)), 124 + ((i * 11) % 36), 1.5 + 3.2 * u, 1.2 + 2.4 * u, { dolgu: YAG, renk: 'none', op: 0.95 }));
        /* yan duvar yağı, tonsil, farinks kası, lümen */
        const pw = 9 + 38 * u;
        s += iki((z) => el_(cx + z * (a + 11 + pw / 2), cy + 2, pw / 2 + 3, 20 + 15 * u, { dolgu: YAG, renk: 'warn', w: 1.4 }));
        for (let i = 0; i < 2 + Math.round(5 * u); i++) s += iki((z) => el_(cx + z * (a + 14 + ((i * 11) % Math.max(6, pw - 4))), cy - 12 + ((i * 17) % 28), 4.5, 4, { renk: 'warn', w: 0.9, op: 0.8 }));
        s += el_(cx, cy, a + 10, b + 9, { dolgu: KAS, renk: DUVAR, w: 1.4 }) + el_(cx, cy, a + 4, b + 4, { dolgu: DOKU, renk: 'none' }) + el_(cx, cy, a, b, { dolgu: BOS, renk: DUVAR, w: 1.5 });
        s += S.t(200, 11, 'Ant.', { a: 'middle', c: 'k b' }) + S.t(200, 371, 'Post.', { a: 'middle', c: 'k b' });
        s += E(S, 200, 112, 'Lengua', { a: 'middle', c: 'b k' }) + E(S, 200, 273, 'Vértebra', { a: 'middle', c: 'k' });
        s += cek([[312, 106], [346, 76]]) + S.t(S.dar ? 338 : 350, 70, 'Mandíbula', { c: 'k' });
        s += cek([[cx - a - 11 - pw / 2, cy], [38, 36]]) + E(S, 2, 30, 'Grasa de pared lateral', { c: 'k b', renk: 'warn' });
        /* büyütülmüş lümen: başlangıç biçimiyle karşılaştırma */
        const [bx, by, q] = S.dar ? [110, 468, 1.75] : [512, 172, 2.1];
        s += el_(bx, by, 46 * q, 20 * q, { renk: 'ok', w: 2, kesik: true }) + el_(bx, by, a * q, b * q, { dolgu: BOS, renk: DUVAR, w: 3 });
        s += S.ok([[bx - a * q, by + 74], [bx + a * q, by + 74]], { renk: 'accent', w: 2.4, cift: true }) + S.t(bx, by + (S.dar ? 90 : 94), 'Eje lateral', { a: 'middle', c: 'k b', renk: 'accent' });
        const ox = bx + 46 * q + 12; s += S.ok([[ox, by - b * q], [ox, by + b * q]], { renk: 'crit', w: 2.4, cift: true }) + (S.dar ? S.t(ox + 8, by + 5, 'Eje anteroposterior', { c: 'k b', renk: 'crit' }) : S.t(bx, by - 72, 'Eje anteroposterior', { a: 'middle', c: 'k b', renk: 'crit' }));
        return grup(0, 8, 1, s + S.t(S.dar ? ox + 8 : bx, by + (S.dar ? 42 : 122), 'Discontinua: inicio', { a: S.dar ? 'start' : 'middle', c: 'k', renk: 'ok' }));
      },
      metin: M((p) => { const [a, b] = lum(p); return `<b>${a > b * 1.15 ? 'El eje mayor es transversal.' : b > a * 1.15 ? 'El eje mayor es anteroposterior.' : 'La sección se ha redondeado.'}</b> ${p.y > 50 ? 'La grasa acumulada en la pared lateral ha acortado el eje horizontal; el espacio faríngeo se ha reducido.' : 'Al aumentar la grasa, el eje horizontal se acorta y el área disminuye.'}${A.op ? ' Los opioides o sedantes reducen el tono de los músculos dilatadores de la faringe; la vía aérea se obstruye con más facilidad.' : ''} ${K(355)}`; })
    });
    anahtar(el, A, [['op', 'Opioide / sedante']]);
    return don;
  };
  VIZ.kl30a_farinks = (el) => ikili(el, [
    ['Sección axial', farinksKesit],
    ['Lugares de depósito de grasa', (e) => SEKIL.cizim(e, {
      baslik: 'Sección sagital de la vía aérea superior en el adulto obeso',
      giris: `Toque el número; se muestran las estructuras donde se deposita la grasa. ${K(355)}`,
      gorunumler: [{ ad: 'Sagital', resim: '../img/klinik/30a-farinks.webp', en: 1024, boy: 1024, noktalar: [
        { x: 416, y: 484, ad: 'Lengua', metin: `Es una de las estructuras donde se deposita la grasa; a medida que aumenta la obesidad, el espacio faríngeo se reduce. ${K(355)}` },
        { x: 593, y: 385, ad: 'Úvula', metin: `También se acumula grasa en la úvula. ${K(355)}` },
        { x: 620, y: 469, ad: 'Amígdalas y pilares', metin: `Las amígdalas y los pilares amigdalinos se engrosan con la acumulación de grasa. ${K(355)}` },
        { x: 693, y: 445, ad: 'Pared faríngea', metin: `La grasa acumulada en la pared faríngea lateral acorta el eje horizontal de la luz; la sección se convierte en una elipse de eje mayor anteroposterior. ${K(355)}` },
        { x: 585, y: 653, ad: 'Pliegue aritenoepiglótico', metin: `La grasa también se acumula en los pliegues aritenoepiglóticos. ${K(355)} El estrechamiento orofaríngeo puede dificultar la ventilación con mascarilla y la laringoscopia directa. ${K(355)}` }
      ] }]
    })]
  ]);

  /* ================= 7) kilo ilaçları ================= */
  const beyin = () => {
    const gy = [[[26, 58], [38, 48], [48, 56], [58, 42]], [[40, 30], [52, 38], [66, 26], [78, 34]], [[84, 14], [88, 28], [102, 24], [106, 36]], [[118, 16], [118, 32], [134, 34], [138, 46]], [[148, 34], [146, 50], [158, 58]], [[134, 62], [146, 70], [156, 78]], [[28, 78], [42, 74], [50, 84], [62, 86]], [[136, 84], [148, 88]], [[22, 66], [32, 70]], [[60, 14], [62, 24]]];
    return boru(yumusa([[94, 84], [102, 112], [112, 156]]), 20, { dolgu: KEMIK, cap: 'butt' }) + el_(100, 108, 15, 13, { dolgu: KEMIK, renk: DUVAR, w: 1.5 })
      + alan([[116, 108], [132, 96], [160, 100], [168, 114], [154, 130], [130, 130]], { dolgu: DOKU, renk: DUVAR, w: 2 }) + [0, 1, 2, 3].map((i) => P(yumusa([[122 + i * 3, 106 + i * 6], [142, 102 + i * 7], [162 - i * 2, 108 + i * 5]]), { renk: DUVAR, w: 1, op: 0.6 })).join('')
      + alan([[10, 78], [13, 50], [34, 24], [70, 8], [110, 8], [146, 24], [167, 52], [167, 80], [150, 96], [122, 98], [98, 92], [76, 99], [52, 106], [26, 98]], { dolgu: DOKU, renk: DUVAR, w: 2.2 }) + gy.map((q) => P(yumusa(q), { renk: DUVAR, w: 1.8, op: 0.6 })).join('')
      + P(yumusa([[46, 72], [54, 54], [86, 44], [118, 54], [126, 70]]), { renk: 'ink', w: 11, op: 0.35 }) + P(yumusa([[46, 72], [54, 54], [86, 44], [118, 54], [126, 70]]), { renk: KEMIK, w: 8 })
      + el_(92, 72, 17, 11, { dolgu: KAS, renk: DUVAR, w: 1.3 }) + P([[73, 88], [68, 104]], { renk: DUVAR, w: 3 }) + el_(67, 107, 6, 5, { dolgu: KAS, renk: DUVAR, w: 1.2 }) + el_(75, 86, 10, 7, { dolgu: 'accent', renk: 'paper', w: 1.6, r: 20 });
  };
  const zarBant = (x0, x1, y) => { let s = P([[x0, y + 7], [x1, y + 7]], { renk: 'basic', w: 13, op: 0.2, cap: 'butt' }); for (let x = x0; x <= x1; x += 8) s += el_(x, y, 3, 3, { dolgu: 'basic', renk: 'none' }) + el_(x, y + 14, 3, 3, { dolgu: 'basic', renk: 'none' }); return s; };
  const serpantin = (x, y, n, renk) => { const q = []; for (let i = 0; i < n; i++) q.push(dik(x + i * 10, y - 6 - (i % 2) * 3, 8, 32, { r: 4, dolgu: renk, renk: 'paper', w: 1 })); return q.join(''); };
  const MERCEK = {
    yok: (S, t) => {
      let s = alan([[-60, -10], [-36, -46], [8, -52], [44, -26], [52, 14], [22, 46], [-26, 44], [-56, 24]], { dolgu: 'accent-soft', renk: 'accent', w: 2.5 });
      [[[-48, -34], [-92, -64], [-126, -60]], [[-92, -64], [-104, -98]], [[-50, 28], [-96, 58], [-120, 92]], [[6, -50], [16, -96], [44, -126]], [[16, -96], [-12, -126]]].forEach((q) => { s = boru(yumusa(q), 7, { dolgu: 'accent-soft', duvar: 'accent' }) + s; });
      s = boru(yumusa([[40, 24], [86, 52], [170, 62]]), 10, { dolgu: 'accent-soft', duvar: 'accent', cap: 'butt' }) + s;
      s += el_(-4, 0, 22, 19, { dolgu: 'clin-soft', renk: 'clin', w: 2 }) + el_(0, 2, 6, 6, { dolgu: 'clin', renk: 'none' });
      for (let i = 0; i < 4; i++) { const u = (t * 0.35 + i / 4) % 1, q = S.boyunca([[-170, -8 + i * 10], [-110, -12], [-66, -6]], u); s += tane(q[0], q[1], 6, 'clin'); }
      s += S.akis([[44, 26], [86, 52], [165, 61]], t, { renk: 'accent', n: 3, hiz: 0.8, r: 5 });
      return s + E(S, -112, 22, 'Grelina', { a: 'middle', c: 'b k', renk: 'clin' }) + E(S, 0, 78, 'Neurona cerebral', { a: 'middle', c: 'b k' }) + E(S, 20, 118, 'Apetito ↑', { a: 'middle', c: 'b', renk: 'crit' });
    },
    f: (S, t) => {
      let s = P(yumusa([[-18, -175], [-18, -120], [-66, -84], [-72, -36], [-40, -14], [40, -14], [72, -36], [66, -84], [18, -120], [18, -175]]), { kapali: true, dolgu: 'accent-soft', renk: 'accent', w: 3 });
      [[-38, -66], [-12, -78], [18, -70], [-26, -44], [4, -48], [-2, -104]].forEach(([x, y], i) => { s += el_(x, y, 11, 11, { dolgu: 'paper', renk: 'accent', w: 1.6 }); for (let j = 0; j < 4; j++) s += el_(x + 4 * Math.cos(j * 1.57 + i), y + 4 * Math.sin(j * 1.57 + i), 2.4, 2.4, { dolgu: 'warn', renk: 'none' }); });
      s += dik(-170, 64, 340, 120, { r: 0, dolgu: 'basic-soft', renk: 'none' }) + zarBant(-168, 168, 60) + serpantin(-74, 56, 5, 'basic') + serpantin(22, 56, 5, 'basic');
      /* geri alım taşıyıcısı + tıkaç */
      s += `<g transform="translate(52 -24) rotate(-38)">${dik(-14, -17, 10, 34, { r: 5, dolgu: 'clin', renk: 'paper' })}${dik(5, -17, 10, 34, { r: 5, dolgu: 'clin', renk: 'paper' })}${dik(-8, 13, 17, 15, { r: 4, dolgu: 'crit', renk: 'paper', w: 1.6 })}</g>`;
      for (let i = 0; i < 16; i++) { const u = (t * 0.25 + i / 16) % 1, x = -70 + ((i * 53) % 140) + 5 * Math.sin(t * 2 + i), y = lerp(-8, 40, Math.min(1, u * 1.6)) + 3 * Math.sin(t * 3 + i * 2); s += tane(x, y, 4.4, 'warn'); }
      return s + E(S, 92, -44, 'Recaptación', { c: 'k b', a: 'middle', renk: 'clin' }) + E(S, 108, 14, 'Fentermina', { a: 'middle', c: 'b k', renk: 'crit' }) + E(S, -104, 24, ['Señal', 'adrenérgica'], { a: 'middle', c: 'b k', lh: 15, renk: 'warn' }) + E(S, 0, 112, 'Apetito ↓', { a: 'middle', c: 'b', renk: 'ok' }) + E(S, 0, 133, 'Metabolismo en reposo ↑', { a: 'middle', c: 'k b' });
    },
    l: (S, t) => {
      let s = dik(-170, -42, 340, 220, { r: 0, dolgu: 'accent-soft', renk: 'none', op: 0.8 }) + zarBant(-168, 168, -50) + serpantin(-40, -56, 7, 'basic');
      const u = Math.min(1, (t % 6) / 1.6), y = lerp(-130, -70, yum(u));
      s += dik(-11, y - 11, 22, 22, { r: 4, don: 45, dolgu: 'crit', renk: 'paper', w: 1.8 });
      const ac = yum((t % 6 - 1.6) / 0.8);
      s += `<g opacity="${f(0.15 + 0.85 * ac)}">${S.ok([[-6, -18], [-6, 12]], { renk: 'accent', w: 4 })}</g>` + el_(-70, 62, 46, 34, { dolgu: 'clin-soft', renk: 'clin', w: 2 });
      for (let i = 0; i < 9; i++) { const v = (t * 0.22 + i / 9) % 1, q = S.boyunca([[-34, 46], [20, 34], [80, 46], [170, 58]], v); s += `<g opacity="${f(0.25 + 0.75 * ac)}">${el_(q[0], q[1] + (i % 3) * 8 - 8, 7, 5, { dolgu: 'ok', renk: 'paper', w: 1.3 })}</g>`; }
      return s + E(S, 24, y - 4, 'Lorcaserina', { c: 'b k', renk: 'crit' }) + E(S, -50, -64, '5-HT₂C', { c: 'b k', a: 'end', renk: 'basic' }) + E(S, 66, 22, ['Proopio-', 'melanocortina'], { a: 'middle', c: 'b k', lh: 15, renk: 'ok' }) + E(S, -70, 67, 'Núcleo', { a: 'middle', c: 'k' }) + E(S, 10, 122, 'Ingesta ↓', { a: 'middle', c: 'b', renk: 'ok' });
    },
    o: (S, t) => {
      let s = dik(-170, -170, 340, 340, { r: 0, dolgu: 'warn-soft', renk: 'none', op: 0.5 }), v = [];
      for (let x = -186; x <= 170; x += 44) v.push([x, 110], [x + 6, 56], [x + 16, 40], [x + 27, 56], [x + 32, 110]);
      s += P(yumusa(v, 5).concat([[190, 190], [-190, 190]]), { kapali: true, dolgu: BAG, renk: DUVAR, w: 2.2 });
      for (let x = -186; x <= 170; x += 44) { s += P([[x + 16, 60], [x + 16, 150]], { renk: 'crit', w: 2.4, op: 0.6 }) + P([[x + 21, 62], [x + 21, 150]], { renk: 'ok', w: 2.4, op: 0.7 }); }
      const dam = (x, y, r) => el_(x, y, r, r * 0.94, { dolgu: YAG, renk: 'warn', w: 2.4 }) + el_(x - r * 0.35, y - r * 0.4, r * 0.25, r * 0.14, { dolgu: ISIK, renk: 'none', r: -30, op: 0.8 });
      for (let i = 0; i < 3; i++) { const x = (((t * 24 + i * 135) % 405)) - 205, y = -44 + 8 * Math.sin(t * 0.8 + i * 2); s += dam(x, y, 31); ['A D', 'E', 'K'].forEach((h, j) => { if (j === i) s += S.t(x, y + 5, h, { a: 'middle', c: 'b k' }); });
        s += `<g transform="translate(${f(x + 4)} ${f(y - 46)}) rotate(90)"><path d="M0 0L16 -12A20 20 0 1 0 16 12Z" style="fill:${R('basic')};stroke:${R('paper')};stroke-width:1.6"/>${el_(13, 0, 8, 8, { dolgu: 'crit', renk: 'paper', w: 1.6 })}</g>`; }
      return s + E(S, 0, -128, 'Lipasa + orlistat', { a: 'middle', c: 'b k', renk: 'crit' }) + E(S, 0, 22, 'Digestión de grasas ↓', { a: 'middle', c: 'b k' }) + E(S, 0, 132, 'Vellosidades intestinales', { a: 'middle', c: 'k' });
    }
  };
  VIZ.kl30a_tibbi = (el) => {
    const M = ilk(el);
    return SEKIL.sahne(el, {
      vb: [640, 430], vbDar: [380, 590], hareket: true, baslik: 'Lugares de acción de los fármacos para perder peso',
      secenek: { id: 'i', ad: 'Fármaco', liste: [{ d: 'yok', ad: 'Sin fármaco' }, { d: 'f', ad: 'Fentermina' }, { d: 'l', ad: 'Lorcaserina' }, { d: 'o', ad: 'Orlistat' }] },
      ciz: (S, t, p) => {
        const d = S.dar, b = d ? [2, 26, 0.95] : [16, 14, 1.15], m = d ? [124, 34, 0.76] : [-18, 212, 0.72], [cx, cy, r] = d ? [190, 414, 166] : [458, 215, 170];
        const Bq = (x, y) => [b[0] + x * b[2], b[1] + y * b[2]], Mq = (x, y) => [m[0] + x * m[2], m[1] + y * m[2]], hip = Bq(75, 86);
        const gy = d ? yumusa([Mq(286, 48), [300, 26], [215, 16], [170, 108], hip]) : yumusa([Mq(290, 46), [238, 212], [254, 140], [200, 104], hip]);
        const yer = p.i === 'o' ? Mq(108, 262) : hip, ci = 'kl30a-mrc' + (d ? 'd' : 'g');
        const ac = Math.atan2(cy - yer[1], cx - yer[0]);
        let s = [1, -1].map((z) => P([[yer[0] + 12 * Math.cos(ac + z * 1.57), yer[1] + 12 * Math.sin(ac + z * 1.57)], [cx + r * Math.cos(ac + z * 1.75), cy + r * Math.sin(ac + z * 1.75)]], { renk: 'accent', w: 1.6, op: 0.7 })).join('');
        s += grup(...b, beyin()) + grup(...m, boru(DUO, 18, { kiv: 8 }) + boru(yumusa([[213, 10], [213, 40], [214, 78]]), 15, { dolgu: DOKU, cap: 'butt' }) + mide() + pilor());
        s += P(gy, { renk: 'clin', w: 2, kesik: '3 5', op: 0.8 }) + S.akis(gy, t, { renk: 'clin', n: 6, hiz: 0.16, r: 5 }) + el_(yer[0], yer[1], 13, 13, { renk: 'accent', w: 2.5 });
        s += `<defs><clipPath id="${ci}"><circle cx="0" cy="0" r="${r}"/></clipPath></defs><g transform="translate(${cx} ${cy})"><circle r="${r}" style="fill:${R('paper')}"/><g clip-path="url(#${ci})">${MERCEK[p.i](S, t)}</g><circle r="${r}" style="fill:none;stroke:${R('accent')};stroke-width:4"/></g>`;
        const q = Mq(238, 140); s += E(S, q[0], q[1], 'Estómago', { a: 'middle', c: 'b k' });
        return s + E(S, d ? 4 : 8, d ? 14 : 200, 'Cerebro', { c: 'b k', renk: 'accent' }) + (d ? cek([[40, 20], [hip[0] - 6, hip[1] - 12]]) : cek([[50, 186], [hip[0] - 6, hip[1] + 12]]))
          + (p.i === 'yok' ? '' : p.i === 'o' ? E(S, d ? 112 : 156, d ? 232 : 405, 'Intestino delgado', { c: 'b k', renk: 'accent' }) : '');
      },
      metin: M((p) => ({
        yok: `<b>Grelina.</b> Se libera en la parte anterior superior del estómago y estimula el apetito; el eje cerebro-intestino controla el hambre y la saciedad. ${K(356)}`,
        f: `<b>Fentermina.</b> Bloquea la recaptación adrenérgica; el apetito disminuye y el metabolismo en reposo se acelera. Puede causar taquicardia e hipertensión. ${K(357)}`,
        l: `<b>Lorcaserina.</b> Agonista selectivo de 5-HT₂C; reduce la ingesta de alimentos activando la proopiomelanocortina. No se usa con ISRS ni con IMAO. ${K(357)}`,
        o: `<b>Orlistat.</b> Se une de forma reversible a la lipasa; la absorción de grasa disminuye. Como también disminuye la absorción de las vitaminas A, D, E y K, es necesario suplementarlas. ${K(357)}`
      }[p.i]))
    });
  };

  /* ================= 8) çocuk: yüzdelik ve sıklık ================= */
  const Phi = (z) => { const t = 1 / (1 + 0.2316419 * Math.abs(z)), q = 0.3989423 * Math.exp((-z * z) / 2) * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - q : q; };
  const zBul = (y) => { let a = -3.4, b = 3.4; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (Phi(m) * 100 < y) a = m; else b = m; } return (a + b) / 2; };
  VIZ.kl30a_cocuk = (el) => {
    const M = ilk(el), SN = [[-3.3, zBul(5), 'muted'], [zBul(5), zBul(85), 'ok'], [zBul(85), zBul(95), 'warn'], [zBul(95), zBul(99), 'crit'], [zBul(99), 3.3, 'crit']];
    const bolge = (y) => (y < 5 ? 0 : y < 85 ? 1 : y <= 95 ? 2 : y <= 99 ? 3 : 4);
    return SEKIL.sahne(el, {
      vb: [640, 350], vbDar: [380, 360], baslik: 'Percentil de IMC y frecuencia de obesidad en el niño',
      secenek: { id: 'g', ad: 'Vista', liste: [{ d: 'y', ad: 'Percentil' }, { d: 's', ad: 'Frecuencia' }] },
      param: [{ id: 'y', ad: 'Percentil de IMC', min: 1, max: 99.9, adim: 0.1, deger: 90 }],
      ciz: (S, t, p) => {
        kayGoster(el, 'y', p.g === 'y');
        const x0 = S.dar ? 14 : 40, x1 = S.w - x0, y0 = 276, h = 205; let s = '';
        if (p.g === 'y') {
          const X = (z) => lerp(x0, x1, (z + 3.3) / 6.6), Y = (z) => y0 - h * Math.exp((-z * z) / 2), i = bolge(p.y);
          SN.forEach(([a, b, r], k) => { const q = [[X(a), y0]]; for (let j = 0; j <= 30; j++) { const z = lerp(a, b, j / 30); q.push([X(z), Y(z)]); } q.push([X(b), y0]); s += P(q, { kapali: true, dolgu: r, op: k === i ? 0.75 : k === 4 ? 0.4 : 0.2 }); });
          const e = []; for (let z = -3.3; z <= 3.3; z += 0.08) e.push([X(z), Y(z)]);
          s += P(e, { renk: 'ink', w: 2.6 }) + P([[x0, y0], [x1, y0]], { renk: 'ink', w: 1.8 });
          [5, 85, 95, 99].forEach((v, k) => { const x = X(zBul(v)); s += P([[x, y0 + 6], [x, Y(zBul(v)) - 8]], { renk: 'ink', w: 1.4, kesik: '4 3' }) + S.t(x, y0 + 22, v, { a: 'middle', c: 'b k' }); });
          s += S.t(S.w / 2, y0 + 48, 'Percentil de IMC (según edad y sexo)', { a: 'middle', c: 'k' });
          const z = zBul(p.y), x = X(z);
          s += P([[x, y0], [x, Y(z)]], { renk: 'accent', w: 3.5 }) + S.daire(x, Y(z), 8, { dolgu: 'accent', renk: 'paper', w: 2.5 }) + S.rozet(clamp(x, x0 + 34, x1 - 34), Y(z) - 26, vir(p.y), { w: 62 });
          const ad = ['sin nombre', 'peso saludable', 'en riesgo de sobrepeso', 'con sobrepeso', 'obesidad pediátrica extrema'][i];
          return s + S.t(S.dar ? x0 : x0, 24, ad, { c: 'b', renk: ['ink', 'ok', 'warn', 'crit', 'crit'][i] });
        }
        const Y = (v) => y0 - (v / 25) * 220;
        [0, 5, 10, 15, 20, 25].forEach((v) => { s += `<line x1="${x0 + 24}" x2="${x1}" y1="${f(Y(v))}" y2="${f(Y(v))}" class="sk-izgara"/>` + S.t(x0 + 18, Y(v) + 5, v, { a: 'end', c: 'k m' }); });
        const gw = (x1 - x0 - 24) / 3, bw = S.dar ? 58 : 92;
        [['2–5', 9.4], ['6–11', 17.4], ['12–19', 20.6]].forEach(([a, v], i) => { const x = x0 + 24 + gw * (i + 0.5); s += dik(x - bw / 2, Y(v), bw, y0 - Y(v), { r: 5, dolgu: 'clin', renk: 'none', op: 0.45 + 0.25 * i }) + S.t(x, Y(v) - 9, vir(v) + '\x25', { a: 'middle', c: 'b' }) + S.t(x, y0 + 20, a + ' años', { a: 'middle', c: 'k b' }); });
        return s + P([[x0 + 24, y0], [x1, y0]], { renk: 'ink', w: 1.8 }) + S.t(x0, 24, 'Frecuencia de obesidad (%)', { c: 'k b' });
      },
      metin: M((p) => {
        if (p.g === 's') return `<b>La frecuencia aumenta con la edad.</b> En EE. UU., la obesidad es del 9,4% a los 2–5 años, del 17,4% a los 6–11 años y del 20,6% a los 12–19 años. ${K(358)}`;
        return `<b>Percentil ${vir(p.y)}.</b> ${['El libro no da nombre al intervalo por debajo del percentil 5.', 'Entre el 5 y el 85 se considera peso saludable.', 'Entre los percentiles 85 y 95, el libro usa «en riesgo de sobrepeso». También se ha usado «con sobrepeso».', 'Por encima del percentil 95, el libro usa «con sobrepeso». También se ha usado «obeso».', 'Por encima del percentil 99 se considera obesidad pediátrica extrema.'][bolge(p.y)]} ${K(358)}`;
      })
    });
  };

  /* ================= 9) bariatrik ameliyatlar ================= */
  const AKIM = {
    n: { besin: [OZO.slice(0, 2), MERKEZ, DUO, JEJ], safra: [SAF, duoSon, JEJ] },
    s: { besin: [OZO.slice(0, 2)], safra: [SAF, duoSon, JEJ] }
  };
  const sleeveB = (s) => (s < 0.07 ? lerp(1, 0.3, yum(s / 0.07)) : s < 0.72 ? 0.3 : lerp(0.3, 1, yum((s - 0.72) / 0.22)));
  AKIM.b = { besin: [OZO.slice(0, 2), [[214, 76], [221, 100], [223, 124], [226, 148]], MERKEZ.slice(34), DUO, JEJ], safra: AKIM.n.safra };
  AKIM.s.besin.push(dizi(0, 60, (s) => sleeveB(s) / 2), DUO, JEJ);
  const ROUX = yumusa([[222, 112], [232, 148], [256, 192], [288, 230], [320, 264], [327, 296], [300, 318], [256, 322], [216, 330], [188, 346]]);
  const BPU = yumusa([[228, 250], [238, 264], [228, 290], [200, 306], [172, 320], [188, 346]]);
  const ORT = yumusa([[188, 346], [204, 366], [250, 360], [300, 356], [322, 376], [296, 397], [245, 392], [195, 394], [167, 409], [182, 430], [235, 432], [260, 450], [230, 469], [170, 468], [125, 453], [90, 436]]);
  AKIM.r = { besin: [OZO.slice(0, 2), [[214, 76], [220, 98]], ROUX, ORT], safra: [SAF, duoSon, BPU, ORT] };
  const BES = yumusa([[266, 138], [276, 186], [304, 226], [328, 262], [326, 292], [296, 306], [262, 316], [262, 338], [298, 345], [324, 364], [302, 385], [262, 388], [246, 408], [226, 432], [200, 442]]);
  const BPD = yumusa([[228, 250], [238, 268], [222, 294], [182, 306], [146, 318], [148, 342], [186, 344], [212, 356], [196, 376], [156, 380], [136, 398], [152, 420], [180, 428], [200, 442]]);
  const ORB = yumusa([[200, 442], [208, 462], [176, 474], [138, 462], [112, 446], [90, 436]]);
  AKIM.d = { besin: [OZO.slice(0, 2), MERKEZ.slice(0, 30), BES, ORB], safra: [SAF, duoSon, BPD, ORB] };
  Object.values(AKIM).forEach((a) => { a.besin = [].concat(...a.besin); a.safra = [].concat(...a.safra); a.Lb = uzun(a.besin); a.Ls = uzun(a.safra); });
  const govde = (op) => {
    const bag = (q, o) => boru(q, 17, { kiv: 8, ...o });
    const alt = safraAgaci() + cekum();
    if (op === 'n') return alt + bag(JEJ) + bag(DUO) + ozofagus() + mide() + pilor();
    if (op === 'b') {
      const bant = `<g transform="rotate(-8 224 126)">${dik(203, 119, 42, 14, { r: 7, dolgu: 'accent', renk: 'ink', w: 1.6 })}${dik(207, 121.5, 33, 3.5, { r: 2, dolgu: ISIK, renk: 'none' })}</g>`, hort = yumusa([[244, 123], [282, 146], [330, 168], [358, 206]]);
      return alt + bag(JEJ) + bag(DUO) + ozofagus() + kalanMide() + boru([[222, 112], [225, 140]], 17, { dolgu: DOKU, cap: 'butt' }) + kese() + pilor() + boru(hort, 4, { dolgu: 'paper', duvar: 'accent' }) + bant + el_(360, 214, 17, 13, { dolgu: METAL, renk: 'ink', w: 1.8 }) + el_(360, 212, 9, 6, { dolgu: 'accent-soft', renk: 'accent', w: 1.6 });
    }
    if (op === 's') {
      const a = (s) => sleeveB(s) + 0.02, kes = dizi(4, 54, sleeveB);
      return alt + bag(JEJ) + bag(DUO) + ozofagus() + mide({ b: sleeveB }) + zimba(kes) + pilor() + `<g transform="translate(58 14) rotate(5 280 120)" opacity=".62">${mide({ a, i0: 4, i1: 54 })}${zimba(dizi(4, 54, a))}</g>`;
    }
    if (op === 'r') return alt + bag(ORT) + bag(BPU, { dolgu: 'warn-soft' }) + bag(DUO, { dolgu: 'warn-soft' }) + ozofagus() + kalanMide(0.72) + zimba(KESIK) + pilor() + bag(ROUX, { dolgu: 'basic-soft' }) + kese() + zimba(yumusa(KESE).slice(22, 44)) + P([[211, 119], [233, 115]], { renk: 'accent', w: 4.5 }) + P([[176, 338], [196, 336]], { renk: 'accent', w: 4.5 });
    const gh = P(dizi(32, 60, 0).concat(dizi(32, 60, 1).reverse()), { kapali: true, renk: 'muted', w: 1.6, kesik: true });
    return alt + bag(ORB) + bag(BPD, { dolgu: 'warn-soft' }) + bag(DUO.slice(3), { dolgu: 'warn-soft' }) + gh + zimba([[152, 173], [148, 196]]) + bag(BES, { dolgu: 'basic-soft' }) + ozofagus() + mide({ i1: 31 }) + zimba([L[31], G[31]]) + P([[256, 146], [280, 150]], { renk: 'accent', w: 4.5 });
  };
  const ONB = {}; const govdeO = (op) => ONB[op] || (ONB[op] = govde(op));
  const akit = (p, Lp, t, o) => { const T = Lp[Lp.length - 1], n = Math.round(T / o.ara); let s = ''; for (let i = 0; i < n; i++) { const q = yerinde(p, Lp, ((t * 34 + (i + o.kay) * (T / n)) % T)); s += tane(q[0] + (o.dx || 0), q[1] + (o.dy || 0), o.r, o.renk); } return s; };
  VIZ.kl30a_ameliyat = (el) => {
    const M = ilk(el), A = { bj: false };
    /* düz bağırsak şeridi: [parça, uzunluk payı]; besin ve karışım aralıkları 0–1 */
    const SERIT = { n: { b: [[0, 1]], k: 0.27 }, b: { b: [[0, 1]], k: 0.27 }, s: { b: [[0, 1]], k: 0.27 }, r: { b: [[0, 0.05], [0.46, 1]], k: 0.62, a: [0.05, 0.46] }, d: { b: [[0, 0.1], [0.62, 1]], k: 0.93, a: [0.1, 0.62] } };
    const don = SEKIL.sahne(el, {
      vb: [640, 500], vbDar: [400, 610], hareket: true, baslik: 'Recorrido del alimento y la bilis en las operaciones bariátricas',
      secenek: { id: 'a', ad: 'Operación', liste: [{ d: 'n', ad: 'Sin operación' }, { d: 'b', ad: 'Banda gástrica' }, { d: 's', ad: 'Manga' }, { d: 'r', ad: 'Y de Roux' }, { d: 'd', ad: 'DBP' }] },
      ciz: (S, t, p) => {
        ankGoster(el, 'bj', p.a === 's');
        const op = p.a, K_ = AKIM[op], d = S.dar;
        let s = govdeO(op);
        if (op === 's' && A.bj) { const q = [[213, -10], [213, 60]].concat(dizi(6, 52, (z) => sleeveB(z) / 2)); s += P(q, { renk: 'ink', w: 12, op: 0.5 }) + P(q, { renk: 'basic', w: 9.5 }) + P(q, { renk: ISIK, w: 2, op: 0.6 }); }
        else s += akit(K_.besin, K_.Lb, t, { ara: 52, kay: 0, r: 4.6, renk: 'basic', dx: -1.5, dy: -2 });
        s += akit(K_.safra, K_.Ls, t, { ara: 56, kay: 0.5, r: 3.8, renk: 'warn', dx: 1.5, dy: 2.5 });
        const e = (x, y, a, o) => E(S, x, y, a, { c: 'k b', ...o });
        s += e(198, 20, 'Esófago', { a: 'end' }) + e(4, 500 - 4, 'Ciego') + e(4, 92, 'Vesícula biliar');
        if (op !== 'd') s += cek([[163, 176], [146, 160]]) + e(146, 156, 'Píloro', { a: 'end' });
        if (op === 'n') s += e(256, 122, 'Estómago', { a: 'middle' }) + e(84, 240, 'Duodeno', { a: 'end' }) + e(334, 292, 'Yeyuno') + e(276, 464, 'Íleon');
        if (op === 'b') s += cek([[206, 96], [178, 62]]) + e(176, 48, ['Pequeña bolsa', 'superior'], { a: 'end', lh: 15 }) + e(396, 248, 'Puerto', { a: 'end' }) + cek([[245, 118], [320, 92]]) + e(396, 90, 'Banda ajustable', { a: 'end', renk: 'accent' }) + e(84, 240, 'Duodeno', { a: 'end' });
        if (op === 's') s += cek([[212, 108], [178, 64]]) + e(176, 62, 'Estómago tubular', { a: 'end' }) + e(396, 252, ['Fundus y curvatura', 'mayor extirpados'], { a: 'end', lh: 16 }) + (A.bj ? e(224, 20, 'Bujía de 32–40F', { renk: 'basic' }) : S.rozet(354, 20, 'Grelina ↓', { w: 86 }));
        if (op === 'r') s += cek([[206, 96], [178, 64]]) + e(176, 62, 'Bolsa gástrica', { a: 'end' }) + e(396, 60, ['Estómago', 'excluido'], { a: 'end', lh: 16 }) + e(84, 240, 'Duodeno', { a: 'end' }) + e(398, 226, ['Asa de', 'Roux', '(alimentaria)'], { a: 'end', lh: 16, renk: 'basic' }) + cek([[172, 318], [142, 322]]) + e(140, 316, ['Asa', 'biliopancreática'], { a: 'end', lh: 16, renk: 'warn' }) + cek([[186, 348], [146, 366]]) + e(144, 372, 'Unión en Y', { a: 'end', renk: 'accent' });
        if (op === 'd') s += e(396, 60, ['Amplio remanente', 'gástrico'], { a: 'end', lh: 16 }) + e(222, 182, 'Antro extirpado', { a: 'middle', renk: 'muted' }) + e(84, 240, 'Duodeno', { a: 'end' }) + e(398, 212, ['Asa', 'alimentaria'], { a: 'end', lh: 16, renk: 'basic' }) + e(4, 290, ['Asa', 'biliopancreática'], { lh: 16, renk: 'warn' }) + cek([[104, 290], [146, 314]]) + P(yumusa([[212, 478], [176, 492], [132, 482], [98, 460]]), { renk: 'accent', w: 2.2 }) + P([[207, 470], [217, 486]], { renk: 'accent', w: 2.2 }) + P([[92, 468], [104, 452]], { renk: 'accent', w: 2.2 }) + e(222, 490, '≈50 cm', { renk: 'accent' });
        /* düz şerit */
        const pr = [['Estómago', 0, 0.16], ['Duodeno', 0.16, 0.34], ['Yeyuno', 0.34, 0.64], ['Íleon', 0.64, 1]], Z = SERIT[op], gx = d ? 14 : 470, uz = d ? 372 : 400, y0 = d ? 540 : 60;
        const yer = (u) => (d ? gx + u * uz : y0 + u * uz), bant = (a, b, h, r, o) => (d ? dik(yer(a), y0 - h / 2, yer(b) - yer(a), h, { r: 2, dolgu: r, renk: 'none', op: o }) : dik(gx - h / 2, yer(a), h, yer(b) - yer(a), { r: 2, dolgu: r, renk: 'none', op: o }));
        s += d ? dik(gx - 2, y0 - 17, uz + 4, 34, { r: 12, dolgu: 'paper', renk: DUVAR, w: 2 }) : dik(gx - 19, y0 - 2, 38, uz + 4, { r: 14, dolgu: 'paper', renk: DUVAR, w: 2 });
        Z.b.forEach(([a, b]) => { s += bant(a + 0.012, b - 0.012, 22, 'basic', 0.75); });
        s += bant(Z.k, 0.988, 9, 'warn', 1);
        pr.forEach(([ad, a, b], i) => { if (i) s += d ? P([[yer(a), y0 - 20], [yer(a), y0 + 20]], { renk: 'ink', w: 1.4 }) : P([[gx - 22, yer(a)], [gx + 22, yer(a)]], { renk: 'ink', w: 1.4 }); s += d ? S.t(yer((a + b) / 2), y0 + 38, ad, { a: 'middle', c: 'k' }) : S.t(gx + 32, yer((a + b) / 2) + 5, ad, { c: 'k b' }); });
        if (Z.a) s += d ? E(S, yer((Z.a[0] + Z.a[1]) / 2), y0 + 5, 'tramo excluido', { a: 'middle', c: 'k b', renk: 'crit' }) : S.t(gx + 32, yer((Z.a[0] + Z.a[1]) / 2) + (op === 'r' ? 25 : 5), 'tramo excluido', { c: 'k b', renk: 'crit' });
        const ly = d ? 600 : 30; s += tane(d ? 70 : 424, ly - 5, 5, 'basic') + S.t(d ? 80 : 434, ly, 'Alimento', { c: 'k b' }) + tane(d ? 160 : 496, ly - 5, 5, 'warn') + S.t(d ? 170 : 506, ly, 'Bilis + jugo pancreático', { c: 'k b' });
        return s;
      },
      metin: M((p) => ({
        n: `<b>Sin operación.</b> El alimento pasa del estómago al duodeno y allí se mezcla con la bilis y las secreciones pancreáticas. Seleccione una operación para comparar. ${K(359)}`,
        b: `<b>Banda gástrica.</b> Solo disminuye el volumen del reservorio; el alimento sigue el camino normal. La proporción de estas intervenciones pasó del 35% en 2011 a cerca del 3% en 2016. ${K('358–359')}`,
        s: `<b>Gastrectomía en manga.</b> Se extirpan el fundus y la curvatura mayor sobre una bujía de 32–40F; el recorrido del alimento no cambia y la grelina desciende. ${K(359)} Tras la manga o el bypass se ha perdido el 52–68% del exceso de peso. ${K(360)}`,
        r: `<b>Bypass gástrico en Y de Roux.</b> El alimento evita el estómago restante y la parte superior del duodeno; se encuentra con la bilis y las enzimas pancreáticas más abajo, en la unión en Y. ${K(359)}`,
        d: `<b>Derivación biliopancreática.</b> Se extirpa el antro para prevenir la úlcera péptica y la ingesta de alimentos se restringe poco. Las dos asas se unen a unos 50 cm de la válvula ileocecal; el alimento y la bilis solo se mezclan en este último tramo. ${K(359)}`
      }[p.a]))
    });
    anahtar(el, A, [['bj', 'Mostrar la bujía de 32–40F']]);
    return don;
  };

  /* ================= 10) OrVil ile anastomoz ================= */
  const orvil = (el) => {
    const M = ilk(el);
    const YOL = yumusa([[20, 66], [70, 58], [116, 60], [146, 84], [154, 130], [156, 200], [160, 260], [170, 312], [190, 352]]).concat(yumusa([[190, 352], [214, 378], [262, 388], [330, 384], [420, 380], [760, 372]])), LY = uzun(YOL);
    const iG = uzun(yumusa([[20, 66], [70, 58], [116, 60], [146, 84], [154, 130], [156, 200], [160, 260], [170, 312], [190, 352]])).pop(), BOY = iG - 34;
    const faz = (q) => (q < 35 ? 0 : q < 70 ? 1 : q < 82 ? 2 : 3);
    const dilim = (a, b) => { const o = []; for (let s = Math.max(a, 0); s <= b; s += 4) o.push(yerinde(YOL, LY, s)); return o; };
    return SEKIL.sahne(el, {
      vb: [560, 480], vbDar: [380, 480], baslik: 'Traslado del yunque OrVil de la boca a la bolsa gástrica',
      param: [{ id: 'q', ad: 'Avance del procedimiento', min: 0, max: 100, adim: 1, deger: 50, birim: '%' }],
      ciz: (S, t, p) => {
        const q = p.q, ox = S.dar ? 0 : 80; let s = '';
        const tip = q < 35 ? lerp(60, iG, q / 35) : q < 70 ? lerp(iG, iG + BOY, (q - 35) / 35) : lerp(iG + BOY, iG + BOY + 330, yum((q - 70) / 12)), ors = Math.min(tip - BOY, iG - 3);
        /* ağız-farinks-özofagus kanalı, kese */
        s += P(yumusa([[8, 62], [60, 56], [112, 58], [146, 84]]), { renk: DUVAR, w: 47, cap: 'butt' }) + P(yumusa([[8, 62], [60, 56], [112, 58], [146, 84]]), { renk: DOKU, w: 42, cap: 'butt' });
        s += boru(yumusa([[140, 72], [153, 108], [155, 170], [157, 236], [162, 282]]), 30, { dolgu: DOKU }) + alan([[144, 268], [132, 300], [138, 340], [170, 360], [206, 360], [232, 336], [226, 298], [194, 270], [176, 262]], { dolgu: DOKU, renk: DUVAR, w: 2.6 });
        s += P(yumusa([[8, 62], [60, 56], [112, 58], [142, 78], [153, 112], [155, 170], [157, 236], [162, 290]]), { renk: DOKU, w: 30, cap: 'butt' });
        s += alan([[20, 78], [60, 70], [104, 76], [128, 96], [124, 112], [80, 104], [30, 98]], { dolgu: KAS, renk: DUVAR, w: 1.8 }) + P(yumusa([[16, 40], [70, 34], [118, 40], [132, 52]]), { renk: KEMIK, w: 7 });
        s += [0, 1, 2].map((i) => P(yumusa([[148 + i * 18, 290 + i * 4], [150 + i * 20, 318], [160 + i * 18, 342]]), { renk: DUVAR, w: 1.4, op: 0.35 })).join('') + zimba(yumusa([[206, 360], [232, 336], [226, 298], [194, 270]]).slice(3, 22));
        /* jejunum ve dairesel stapler */
        const yk = q < 82 ? 0 : yum((q - 82) / 13), jy = lerp(452, 372, yk), jej = yumusa([[190, jy], [191, jy + 40], [208, jy + 72], [256, jy + 82], [480, jy + 82]]);
        if (q >= 70) { const g = yum((q - 70) / 8); s += `<g opacity="${f(g)}">${boru(jej, 40, { kiv: 12, cap: 'butt' })}${el_(190, jy, 21, 7, { dolgu: DOKU, renk: DUVAR, w: 2.4 })}${boru([[190, jy + 18], [191, jy + 56], [208, jy + 72], [256, jy + 82], [490, jy + 82]], 11, { dolgu: METAL, duvar: 'ink' })}${dik(175, jy + 2, 30, 24, { r: 5, dolgu: METAL, renk: 'ink', w: 2 })}${P([[190, jy + 4], [190, jy - 10]], { renk: 'ink', w: 4 })}${el_(190, jy + 4, 15, 4, { dolgu: 'paper', renk: 'ink', w: 1.4 })}</g>`; }
        s += el_(190, 358, 13, 4, { dolgu: 'ink', renk: DUVAR, w: 2 });
        /* orogastrik boru */
        const tb = dilim(Math.max(tip - BOY, 0), Math.min(tip, LY[LY.length - 1]));
        if (tb.length > 1 && q < 82) s += P(tb, { renk: 'basic', w: 9 }) + P(tb, { renk: 'paper', w: 6, op: 0.85 }) + P(tb, { renk: 'basic', w: 1.4, kesik: '2 14', op: 0.9 });
        /* örs: disk + gövde, boru yönünde */
        const a = yerinde(YOL, LY, Math.max(ors, 2)), b = yerinde(YOL, LY, Math.max(ors, 2) + 10), ac = q >= 66 ? lerp((Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI, 90, yum((q - 66) / 4)) : (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
        const or = q >= 66 ? [lerp(a[0], 190, yum((q - 66) / 4)), lerp(a[1], 342, yum((q - 66) / 4))] : a;
        const gor = tip - BOY > -6;
        if (gor) s += `<g transform="translate(${f(or[0])} ${f(or[1])}) rotate(${f(ac)})">${dik(0, -3, 24, 6, { r: 2, dolgu: METAL, renk: 'ink', w: 1.4 })}${dik(-5, -15, 8, 30, { r: 4, dolgu: METAL, renk: 'ink', w: 1.8 })}${dik(-3, -12, 2.4, 22, { r: 1, dolgu: ISIK, renk: 'none' })}</g>`;
        if (q >= 95) { for (let i = 0; i < 11; i++) { const z = (i / 11) * 2 * Math.PI; s += dik(190 + 19 * Math.cos(z) - 2.5, 364 + 7 * Math.sin(z) - 1.5, 5, 3, { r: 1, dolgu: 'accent', renk: 'none' }); } s += el_(190, 364, 25, 11, { renk: 'accent', w: 2.4 }); }
        const e = (x, y, a_, o) => E(S, x, y, a_, { c: 'k b', ...o });
        s += e(22, 24, 'Boca') + e(182, 90, 'Orofaringe') + e(182, 180, 'Esófago') + e(242, 312, 'Bolsa gástrica') + cek([[200, 358], [236, 346]]) + e(240, 350, 'Gastrostomía');
        if (q < 35) s += cek([[50, 66], [60, 140]]) + e(14, 156, 'Tubo OrVil', { renk: 'basic' });
        if (gor && q < 66) s += e(or[0] > 130 ? or[0] - 26 : 8, or[0] > 130 ? or[1] + 5 : 128, 'Yunque', { a: or[0] > 130 ? 'end' : 'start' });
        if (q >= 66) s += e(112, 336, 'Yunque', { a: 'end' }) + cek([[116, 332], [176, 340]]);
        if (q >= 78) s += e(S.dar ? 12 : 12, 420, ['Grapadora', 'circular'], { lh: 16 }) + cek([[78, 420], [172, jy + 14]]) + e(250, 438, 'Yeyuno');
        if (q >= 95) s += e(242, 378, 'Anillo de la anastomosis', { renk: 'accent' });
        const g = ['El tubo baja de la boca al estómago', 'Se tira del tubo a través de la gastrostomía', 'El tubo se separa del yunque', 'La grapadora se une al yunque'][faz(q)];
        s = grup(ox, 8, 1, s);
        return s + (S.dar ? S.t(372, 22, g, { a: 'end', c: 'k b', renk: 'accent' }) : S.t(552, 26, g, { a: 'end', c: 'b', renk: 'accent' }));
      },
      metin: M((p) => [
        `<b>1/4 · Avance.</b> La parte orogástrica del dispositivo OrVil se pasa por la orofaringe hacia el estómago; el yunque está en el extremo posterior del tubo. ${K(359)}`,
        `<b>2/4 · Tracción.</b> El cirujano tira del tubo a través de la gastrostomía; el yunque pasa por el esófago y se asienta en la bolsa gástrica. ${K(359)}`,
        `<b>3/4 · Separación.</b> El tubo se separa del yunque y se extrae; el cuerpo del yunque queda en la gastrostomía. ${K(359)}`,
        `<b>4/4 · Anastomosis.</b> El yunque se conecta a la grapadora del lado del yeyuno y se forma la anastomosis entre la bolsa y el yeyuno. ${K(359)}`
      ][faz(p.q)])
    });
  };
  VIZ.kl30a_buji = (el) => ikili(el, [
    ['Recorrido del yunque', orvil],
    ['Instrumentos', (e) => SEKIL.cizim(e, {
      baslik: 'Bujía y dispositivo OrVil', giris: `Compare las puntas de los tres instrumentos. ${K(359)}`,
      gorunumler: [{ ad: 'Instrumentos', resim: '../img/klinik/30a-buji.webp', en: 1024, boy: 683, noktalar: [
        { x: 943, y: 160, ad: 'Bujía cónica de 32F', metin: `Se estrecha progresivamente hacia la punta. ${K(359)} En la gastrectomía en manga, la bujía define el límite del estómago que se extirpará. ${K(359)}` },
        { x: 980, y: 296, ad: 'Bujía no cónica de 40F', metin: `El diámetro es el mismo hasta la punta. ${K(359)} El estómago tubular se forma alrededor de una bujía de 32–40F. ${K(359)}` },
        { x: 443, y: 491, ad: 'Tubo orogástrico OrVil', metin: `Se avanza por la orofaringe; el cirujano tira de él a través de la gastrostomía. ${K(359)}` },
        { x: 933, y: 473, ad: 'Yunque OrVil', metin: `Al llegar al estómago se conecta a la grapadora y forma la anastomosis. ${K(359)}` }
      ] }]
    })]
  ]);

  /* ================= 11) balon, gastrostomi, uyarıcı ================= */
  const KISA = yumusa([[228, 250], [246, 258], [280, 264], [308, 280], [300, 306], [256, 312], [206, 310], [150, 314], [80, 322]]);
  const karinDuvar = (y0, y1) => dik(330, y0, 10, y1 - y0, { r: 0, dolgu: KAS, renk: DUVAR, w: 1 }) + dik(340, y0, 30, y1 - y0, { r: 0, dolgu: YAG, renk: 'none' }) + dik(370, y0, 6, y1 - y0, { r: 0, dolgu: DOKU, renk: DUVAR, w: 1.4 }) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => el_(349 + (i % 2) * 12, y0 + 14 + (i * (y1 - y0 - 20)) / 10, 7, 8, { renk: 'warn', w: 0.8, op: 0.6 })).join('');
  VIZ.kl30a_cihaz = (el) => {
    const M = ilk(el), A = { ko: false };
    const GOC = MERKEZ.slice(26).concat(DUO, KISA.slice(0, 26)), LG = uzun(GOC), TG = LG[LG.length - 1];
    const don = SEKIL.sahne(el, {
      vb: [640, 442], vbDar: [380, 420], hareket: true, sure: 12, baslik: 'Tres dispositivos gástricos para perder peso',
      secenek: { id: 'c', ad: 'Dispositivo', liste: [{ d: 'b', ad: 'Balón' }, { d: 'g', ad: 'Gastrostomía' }, { d: 'u', ad: 'Estimulador' }] },
      ciz: (S, t, p) => {
        ankGoster(el, 'ko', p.c === 'b');
        const d = S.dar, k = d ? 1.14 : 1.22, ox = d ? (p.c === 'b' ? -84 : -96) : 20, Z = (x, y) => [ox + x * k, 14 + y * k];
        let ic = '', et = '';
        const koy = (x, y, a, o) => { const q = Z(x, y); et += E(S, q[0], q[1], a, { c: 'k b', ...o }); };
        const tik = p.c === 'b' && A.ko && t > 8.4;
        ic += boru(KISA, 17, { kiv: 8 });
        if (tik) ic += boru(KISA.slice(0, 22), 27, { kiv: 9 });
        ic += boru(DUO, tik ? 24 : 17, { kiv: 8 }) + ozofagus();
        if (p.c !== 'b') ic += karinDuvar(-6, 330);
        ic += mide() + pilor();
        const bes = OZO.slice(0, 2).concat(MERKEZ), Lb = uzun(bes);
        if (p.c === 'b') {
          const doldu = yum(t / 3), kop = A.ko && t > 5;
          if (!kop) { const r = lerp(9, 51, doldu); ic += el_(266, 122, r * 0.94, r, { dolgu: 'basic-soft', renk: 'basic', w: 3, op: 0.95 }) + P(yumusa([[266 - r * 0.85, 122 + r * 0.2], [266 - r * 0.4, 118 + r * 0.2 + 3 * Math.sin(t * 2)], [266 + r * 0.1, 124 + r * 0.2], [266 + r * 0.85, 120 + r * 0.2]]), { renk: 'basic', w: 1.6, op: 0.6 }) + el_(266 - r * 0.38, 122 - r * 0.46, r * 0.26, r * 0.14, { dolgu: ISIK, renk: 'none', r: -35 }) + dik(262, 122 - r - 5, 8, 8, { r: 2, dolgu: METAL, renk: 'ink', w: 1.2 });
            if (t < 3) ic += boru([[213, -10], [214, 60], [236, 92 - r * 0.2], [265, 120 - r]], 4, { dolgu: 'paper', duvar: 'basic' }) + S.akis([[213, -10], [214, 60], [236, 92 - r * 0.2], [265, 120 - r]], t, { renk: 'basic', n: 5, hiz: 0.7, r: 2.6 });
          } else {
            const u = yum((t - 5.8) / 2.8), q = yerinde(GOC, LG, TG * u), c = yum((t - 5) / 0.8), w = lerp(50, 9.5, c);
            ic += alan(Array.from({ length: 9 }, (_, i) => { const z = (i / 9) * 6.283; return [lerp(266, q[0], c) + w * (1 + 0.28 * Math.sin(i * 2.4) * c) * Math.cos(z) * 1.25, lerp(122, q[1], c) + w * (1 + 0.28 * Math.cos(i * 3.1) * c) * Math.sin(z) * 0.9]; }), { dolgu: 'basic', renk: 'ink', w: 1.6 });
            if (t < 6.4) for (let i = 0; i < 9; i++) ic += tane(266 + Math.cos(i * 0.7) * (20 + (t - 5) * 22), 130 + Math.sin(i * 0.7) * (16 + (t - 5) * 14), 2.8, 'basic');
            if (u > 0.98) { const son = GOC[GOC.length - 1]; ic += el_(son[0], son[1], 19, 19, { renk: 'crit', w: 3 }); }
          }
          /* besin: balonun çevresinden ağır geçer; tıkanınca durur */
          const tt = tik ? 8.4 : t; for (let i = 0; i < 5; i++) { const u = (tt * 0.06 + i / 5) % 1, q = yerinde(bes, Lb, u * Lb[Lb.length - 1]), i2 = Math.max(0, Math.round(u * bes.length) - 2), z = i2 < 61 ? ara(i2, 0.12) : q; ic += tane(u < 0.18 ? q[0] : z[0], u < 0.18 ? q[1] : z[1], 4, 'warn'); }
          if (A.ko) { koy(d ? 236 : 130, 20, t < 5 ? 'Balón con suero salino' : t < 6.4 ? 'Rotura' : t < 8.4 ? 'Migración' : 'Obstrucción', { renk: t < 5 ? 'basic' : 'crit', a: d ? 'start' : 'start' }); } else { koy(d ? 236 : 130, 20, 'Balón con suero salino', { renk: 'basic' }); }
          koy(d ? 330 : 330, 60, '≤6 meses', {}); koy(150, 150, 'Píloro', { a: 'end' }); koy(322, 300, ['Intestino', 'delgado'], { lh: 16 });
        } else if (p.c === 'g') {
          const tp = yumusa([[282, 150], [312, 152], [356, 152], [388, 154], [396, 176], [392, 222]]);
          ic += boru(tp, 11, { dolgu: 'paper', duvar: 'basic' }) + el_(284, 150, 7, 14, { dolgu: 'basic', renk: 'ink', w: 1.4 }) + dik(377, 136, 7, 32, { r: 3, dolgu: 'basic', renk: 'ink', w: 1.4 });
          const yl = bes.slice(0, 26).concat([[262, 140]], tp), Ly = uzun(yl);
          for (let i = 0; i < 12; i++) { const q = yerinde(yl, Ly, ((t * 0.09 + i / 12) % 1) * Ly[Ly.length - 1]); ic += tane(q[0], q[1], 4, 'warn'); }
          const dol = 12 + t * 2.2; ic += `<path d="M374 232H410L406 292H378Z" style="fill:${R('paper')};stroke:${R('ink')};stroke-width:2"/><path d="M${f(378.5 - dol * 0.06)} ${f(290 - dol)}H${f(405.5 + dol * 0.06)}L405 290H379Z" style="fill:${R('warn')};opacity:.7"/>`;
          koy(d ? 236 : 130, 20, 'Alimento ingerido', { renk: 'warn' }); koy(336, 344, 'Pared abdominal', { a: 'middle' }); koy(d ? 415 : 392, d ? 116 : 148, d ? 'Sonda' : 'Sonda y tapón', { a: d ? 'end' : 'start', renk: 'basic' }); if (!d) koy(416, 270, 'Drenaje');
        } else {
          const tel = [yumusa([[346, 232], [306, 226], [262, 176], [214, 122]]), yumusa([[346, 240], [300, 240], [248, 196], [208, 148]])];
          tel.forEach((q) => { ic += P(q, { renk: 'ink', w: 4 }) + P(q, { renk: 'accent', w: 2.2 }); });
          const vur = (t % 1.2) / 1.2;
          [[214, 122], [208, 148]].forEach(([x, y]) => { ic += el_(x, y, 4 + vur * 26, 4 + vur * 26, { renk: 'accent', w: 2.5, op: 1 - vur }) + el_(x, y, 5.5, 5.5, { dolgu: 'accent', renk: 'ink', w: 1.6 }); });
          tel.forEach((q) => { ic += S.akis(q, t, { renk: 'warn', n: 1, hiz: 0.83, r: 4 }); });
          ic += dik(338, 212, 34, 46, { r: 12, dolgu: METAL, renk: 'ink', w: 2 }) + dik(345, 209, 20, 9, { r: 3, dolgu: 'paper', renk: 'ink', w: 1.4 }) + el_(355, 240, 8, 8, { renk: 'ink', w: 1.4 }) + P([[351, 240], [354, 235], [356, 245], [359, 240]], { renk: 'ink', w: 1.6 });
          koy(196, 138, ['Curvatura', 'menor'], { a: 'end', lh: 16, renk: 'accent' }); koy(d ? 417 : 388, d ? 284 : 226, d ? 'Generador' : ['Generador', 'subcutáneo'], { a: d ? 'end' : 'start', lh: 16 }); koy(336, 344, 'Pared abdominal', { a: 'middle' }); koy(d ? 270 : 262, 84, 'Estómago', {});
        }
        return `<g transform="translate(${ox} 14) scale(${k})">${ic}</g>${et}`;
      },
      metin: M((p) => (p.c === 'b' ? (A.ko ? `<b>Complicación grave del balón.</b> Un balón roto puede migrar al intestino delgado y producir obstrucción. ${K(360)}` : `<b>Balón intragástrico.</b> Se coloca por endoscopia, se llena con suero salino y produce saciedad. Permanece como máximo 6 meses; la pérdida media de peso es del 6,8%. ${K(360)}`)
        : p.c === 'g' ? `<b>Sonda de gastrostomía percutánea.</b> El alimento ingerido se drena fuera del estómago. En estudios preliminares redujo el peso corporal total aproximadamente un 12%. ${K(360)}`
          : `<b>Estimulador gástrico implantado.</b> El generador subcutáneo estimula el estómago a lo largo de la curvatura menor. En un estudio se perdió el 25% del exceso de peso; la grelina puede participar. ${K(357)}`))
    });
    anahtar(el, A, [['ko', 'Mostrar la complicación']]);
    return don;
  };

  /* ================= 12) cerrahinin yararı ================= */
  VIZ.kl30a_fayda = (el) => {
    const M = ilk(el);
    const V = { d: { b: 'Remisión de la diabetes tipo 2 (%)', m: 100, a: 20, g: [['1 año', 40, 12, '≈'], ['2 años*', 85, 0, '≈'], ['Año 6', 62, null, '']] }, h: { b: 'Remisión de la hipertensión (%)', m: 100, a: 20, g: [['6,5 años', 32, 12.5, '']] }, l: { b: 'Mejoría de los lípidos, 5 años (%)', m: 50, a: 10, g: [['Triglicéridos ↓', [30, 40], 8, '≈'], ['HDL ↑', 30, 7, '']] } };
    return SEKIL.sahne(el, {
      vb: [640, 370], vbDar: [380, 380], baslik: 'Resultados del tratamiento quirúrgico y médico',
      secenek: { id: 's', ad: 'Resultado', liste: [{ d: 'd', ad: 'Diabetes' }, { d: 'h', ad: 'Hipertensión' }, { d: 'l', ad: 'Lípidos' }] },
      ciz: (S, t, p) => {
        const W = V[p.s], x0 = S.dar ? 40 : 56, x1 = S.w - 14, y0 = 296, Y = (v) => y0 - (v / W.m) * 230, yz = (v) => String(v).replace('.', ',');
        let s = S.t(S.dar ? 8 : 16, 22, W.b, { c: 'b k' });
        for (let v = 0; v <= W.m; v += W.a) s += `<line x1="${x0}" x2="${x1}" y1="${f(Y(v))}" y2="${f(Y(v))}" class="sk-izgara"/>` + S.t(x0 - 7, Y(v) + 5, v, { a: 'end', c: 'k m' });
        const gw = (x1 - x0) / W.g.length, bw = S.dar ? 42 : 66;
        W.g.forEach(([ad, c, m, ya], i) => {
          const x = x0 + gw * (i + 0.5), a = x - bw - 4, b = x + 4;
          if (Array.isArray(c)) s += dik(a, Y(c[0]), bw, y0 - Y(c[0]), { r: 3, dolgu: 'clin', renk: 'none' }) + dik(a, Y(c[1]), bw, Y(c[0]) - Y(c[1]), { r: 3, dolgu: 'clin-soft', renk: 'clin', w: 2 }) + S.t(a + bw / 2, Y(c[1]) - 8, `${ya}%${c[0]}–${c[1]}`, { a: 'middle', c: 'b k' });
          else s += dik(a, Y(c), bw, y0 - Y(c), { r: 3, dolgu: 'clin', renk: 'none' }) + S.t(a + bw / 2, Y(c) - 8, `${ya}%${yz(c)}`, { a: 'middle', c: 'b k' });
          if (m == null) s += S.t(b + bw / 2 + 2, y0 - 26, ['sin datos', 'no disponibles'], { a: 'middle', c: 'k m', lh: 16 });
          else s += dik(b, Y(m), bw, y0 - Y(m), { r: m ? 3 : 0, dolgu: 'basic', renk: 'none' }) + S.t(b + bw / 2, Y(m) - 8, yz(m) + '\x25', { a: 'middle', c: 'b k' });
          s += S.t(x, y0 + 21, ad, { a: 'middle', c: 'k b' });
        });
        const ly = y0 + 52, lx = S.w / 2 - (S.dar ? 100 : 110);
        return s + P([[x0, y0], [x1, y0]], { renk: 'ink', w: 1.8 }) + dik(lx, ly - 11, 14, 14, { r: 3, dolgu: 'clin', renk: 'none' }) + S.t(lx + 20, ly + 1, 'Cirugía', { c: 'k b' }) + dik(lx + 100, ly - 11, 14, 14, { r: 3, dolgu: 'basic', renk: 'none' }) + S.t(lx + 120, ly + 1, 'Tratamiento médico', { c: 'k b' });
      },
      metin: M((p) => ({
        d: `<b>Diabetes.</b> En un año la remisión es de aproximadamente el 40% con cirugía y del 12% con tratamiento médico; en otro estudio a 2 años (*), de aproximadamente el 85% frente al 0%. En el sexto año la cifra con cirugía es del 62%; el libro no da valor del tratamiento médico para ese año. ${K(360)}`,
        h: `<b>Hipertensión.</b> En unos 1900 pacientes con 6,5 años de seguimiento, la remisión es del 32% con cirugía y del 12,5% con tratamiento médico. ${K(360)}`,
        l: `<b>Lípidos.</b> A los cinco años, los triglicéridos disminuyen aproximadamente un 30–40% con cirugía y un 8% con tratamiento médico; la HDL aumenta un 30% con cirugía y un 7% con tratamiento médico. ${K(360)}`
      }[p.s]))
    });
  };
})();
