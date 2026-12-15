(function () {
  'use strict';
  const VIZ = window.VIZ;
  const { ticker, RM } = window.VIZ_YARDIM;
  const K = (s) => `[[K8 C1 s. ${s}]]`;
  const f = (v) => (Math.round(+v * 10) / 10).toString();

  /* ================= ortak iskelet: çok düğme grubu + çok panel =================
     cfg = { baslik, sec:[{id,ad,liste:[{d,ad}],goster(p)}], param:[{id,ad,min,max,adim,deger,birim,goster(p)}], ilk:{},
             iki:true (yan yana), hareket:true, sure, paneller:[{vb(dar), resim, sabit, ciz(S,t,p)}], metin(p) } */
  let sayac = 0;
  function sahne(el, cfg) {
    const u = 'kl38a-' + (++sayac) + '-';
    const p = { ...(cfg.ilk || {}) };
    (cfg.sec || []).forEach((s) => { p[s.id] = s.liste[0].d; });
    (cfg.param || []).forEach((k) => { p[k.id] = k.deger; });
    let t = 0, oyn = !!cfg.hareket && !RM, son = null, resimVar = false;
    el.classList.add('sk');
    el.innerHTML = `<div class="kl38a-ust"></div><div class="kl38a-pan${cfg.iki ? ' kl38a-iki' : ''}">${cfg.paneller.map((q, i) => `<div class="${q.resim ? 'kl38a-res' : ''}" data-pan="${i}"></div>`).join('')}</div><div class="kl38a-alt"></div>`;
    const viz = el.closest('.viz'), cap = viz && viz.querySelector('.viz-cap');
    const q = (s) => el.querySelector(s);
    const birim = (k) => String(p[k.id]).replace('.', ',') + (k.birim ? ' ' + k.birim : '');
    const dugmeler = () => {
      q('.kl38a-ust').innerHTML = (cfg.sec || []).filter((s) => !s.goster || s.goster(p)).map((s) => `<div class="seg" role="group" aria-label="${s.ad}">${s.liste.map((o) => `<button type="button" data-set="${s.id}=${o.d}" aria-pressed="${p[s.id] === o.d}">${o.ad}</button>`).join('')}</div>`).join('');
      const pr = (cfg.param || []).filter((k) => !k.goster || k.goster(p));
      q('.kl38a-alt').innerHTML = (pr.length ? `<div class="sk-param">${pr.map((k) => `<label class="sk-rng"><span>${k.ad}: <b data-o="${k.id}">${birim(k)}</b></span><input type="range" min="${k.min}" max="${k.max}" step="${k.adim}" value="${p[k.id]}" data-k="${k.id}" aria-label="${k.ad}"></label>`).join('')}</div>` : '')
        + (cfg.hareket && !RM ? `<div class="btn-row"><button type="button" class="btn ghost" data-oyn aria-pressed="${oyn}">${oyn ? '❚❚ Pausar' : '▶ Reproducir'}</button><button type="button" class="btn ghost" data-bas>↺ Reiniciar</button></div>` : '');
    };
    let dar = false, S = null;
    const kur = () => {
      dar = el.clientWidth > 0 && el.clientWidth < 560;
      S = window.SEKIL.yardim(dar); S.u = u;
      cfg.paneller.forEach((pn, i) => {
        const [w, h] = pn.vb(dar);
        q(`[data-pan="${i}"]`).innerHTML = `<svg viewBox="0 0 ${w} ${h}" role="${pn.sabit ? 'group' : 'img'}" aria-label="${cfg.baslik}">${defs(u + i)}${pn.resim && resimVar ? `<image href="${GOVDE}" x="0" y="0" width="360" height="360"/>` : ''}<g data-c="${i}"></g></svg>`;
      });
      ciz(true);
    };
    const ciz = (hepsi) => {
      const tt = RM ? (cfg.son != null ? cfg.son : cfg.sure || 0) : t;
      cfg.paneller.forEach((pn, i) => {
        if (pn.sabit && !hepsi) return;
        const [w, h] = pn.vb(dar); S.w = w; S.h = h; S.u = u + i; S.resimVar = resimVar;
        q(`[data-c="${i}"]`).innerHTML = pn.ciz(S, tt, p);
      });
      const m = cfg.metin(p, tt);
      if (m !== son) { son = m; if (cap) cap.innerHTML = window.REF ? window.REF(m) : m; }
    };
    const sec = (d) => {
      const [k, v] = d.split('=');
      if (cfg.sec && cfg.sec.some((s) => s.id === k)) p[k] = v; else if (cfg.tikla) cfg.tikla(p, k, v);
      t = 0;
      dugmeler(); ciz(true);
      const y = el.querySelector(`[data-set="${d}"]`); if (y && y.focus) y.focus({ preventScroll: true });
    };
    const tik = (e) => {
      const d = e.target.closest('[data-set]');
      if (d) { sec(d.dataset.set); return; }
      if (e.target.closest('[data-oyn]')) { oyn = !oyn; dugmeler(); } else if (e.target.closest('[data-bas]')) { t = 0; ciz(true); }
    };
    const tus = (e) => { const d = e.target.closest('g[data-set]'); if (d && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); sec(d.dataset.set); } };
    const gir = (e) => { const k = e.target.dataset.k; if (!k) return; p[k] = +e.target.value; q(`[data-o="${k}"]`).textContent = birim(cfg.param.find((z) => z.id === k)); ciz(true); };
    el.addEventListener('click', tik); el.addEventListener('keydown', tus); el.addEventListener('input', gir);
    dugmeler(); kur();
    if (cfg.paneller.some((x) => x.resim)) { const im = new Image(); im.onload = () => { resimVar = true; kur(); }; im.src = GOVDE; }
    const ro = window.ResizeObserver ? new ResizeObserver(() => { if ((el.clientWidth > 0 && el.clientWidth < 560) !== dar) kur(); }) : null;
    if (ro) ro.observe(el);
    const dur = cfg.hareket && !RM ? ticker(el, (dt) => { if (!oyn) return; t += dt; if (t > cfg.sure) t -= cfg.sure; ciz(false); }) : () => {};
    return () => { dur(); if (ro) ro.disconnect(); el.removeEventListener('click', tik); el.removeEventListener('keydown', tus); el.removeEventListener('input', gir); };
  }

  /* ================= gövde resmi (resim 3) =================
     Pikseller 1024 × 1024 resme göredir; ölçek omuz genişliğinden yaklaşık hesaplanır. */
  const GOVDE = '../img/klinik/38a-govde.webp';
  const G = { jen: [658, 201], kalp: [542, 333], gobek: [512, 568], uyluk: [382, 967], omuz: [772, 212], cm: 13.1 };
  const o = 360 / 1024;                                   // resim pikseli → çizim birimi
  const P = (a) => [a[0] * o, a[1] * o];
  const CM = G.cm * o;

  /* ================= malzemeler ================= */
  const defs = (u) => `<defs>
    <linearGradient id="${u}metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f2f5f7"/><stop offset=".45" stop-color="#b9c3ca"/><stop offset="1" stop-color="#75828b"/></linearGradient>
    <linearGradient id="${u}mik" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7f8d97"/><stop offset=".5" stop-color="#3f4b54"/><stop offset="1" stop-color="#20282e"/></linearGradient>
    <radialGradient id="${u}kas" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#d9837a"/><stop offset=".6" stop-color="#b9564f"/><stop offset="1" stop-color="#8c3835"/></radialGradient>
    <radialGradient id="${u}sag" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#8fa9d6"/><stop offset="1" stop-color="#5d78ae"/></radialGradient>
    <radialGradient id="${u}sol" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#eea59c"/><stop offset="1" stop-color="#cf6a62"/></radialGradient>
    <radialGradient id="${u}bob" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="#c9756a"/><stop offset="1" stop-color="#84372f"/></radialGradient>
    <linearGradient id="${u}mavi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fa8dc"/><stop offset="1" stop-color="#2c5f95"/></linearGradient>
    <linearGradient id="${u}ven" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4f6ca3"/><stop offset=".45" stop-color="#93acd8"/><stop offset="1" stop-color="#4f6ca3"/></linearGradient>
    <linearGradient id="${u}art" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a94640"/><stop offset=".45" stop-color="#e2938a"/><stop offset="1" stop-color="#a94640"/></linearGradient>
  </defs>`;
  const yol = (d, st) => `<path d="${d}" style="stroke-linecap:round;stroke-linejoin:round;${st}"/>`;
  const yer = (x, y, s, ic, op = 1) => `<g transform="translate(${f(x)} ${f(y)}) scale(${s})" opacity="${op}">${ic}</g>`;
  const yz = (x, y, s, c, o2 = {}) => `<text x="${f(x)}" y="${f(y)}" text-anchor="${o2.a || 'start'}" style="font:${o2.k ? 500 : 700} ${o2.b || 13.5}px var(--f-display);fill:${c}">${s}</text>`;

  /* jeneratör: titanyum gövde + saydam bağlantı bloğu (merkez 0,0; ≈ 60 × 68) */
  const pil = (S, x, y, s, op) => yer(x, y, s,
    yol('M-19 -22H19C25 -22 29 -18 29 -11V6C29 23 15 32 0 32C-15 32 -29 23 -29 6V-11C-29 -18 -25 -22 -19 -22Z', `fill:url(#${S.u}metal);stroke:#5c6870;stroke-width:1.4`)
    + yol('M-21 -22C-21 -33 -17 -37 -10 -37H12C18 -37 21 -32 21 -22Z', 'fill:#a9cbe0;fill-opacity:.85;stroke:#5c7f94;stroke-width:1.2')
    + '<rect x="-12" y="-33" width="27" height="3.6" rx="1.8" fill="#5c6870"/><rect x="-12" y="-27" width="27" height="3.6" rx="1.8" fill="#5c6870"/>'
    + yol('M-23 -9C-23 -15 -20 -17 -15 -17H4', 'fill:none;stroke:#fff;stroke-width:2;opacity:.8')
    + yol('M-21 8C-19 20 -9 27 1 27', 'fill:none;stroke:#66727a;stroke-width:1;opacity:.6'), op);
  const halka = (S, x, y, s, op) => yer(x, y, s,
    `<path fill-rule="evenodd" d="M-27 0A27 27 0 1 0 27 0A27 27 0 1 0 -27 0ZM-11 0A11 11 0 1 1 11 0A11 11 0 1 1 -11 0Z" style="fill:url(#${S.u}mik);stroke:#182025;stroke-width:1.2"/>`
    + yol('M-22 -6A23 23 0 0 1 2 -23', 'fill:none;stroke:#c9d4da;stroke-width:2.4;opacity:.75')
    + yol('M-13.5 5A14.5 14.5 0 0 0 10 10.5', 'fill:none;stroke:#9aa7af;stroke-width:1.4;opacity:.6'), op);
  const simsek = (x, y, s, c, iptal) => yer(x, y, s, yol('M5 -20L-11 3H-2L-6 20L12 -5H2Z', `fill:${c};stroke:${c};stroke-width:1`) + (iptal ? yol('M-17 -13L17 13', 'fill:none;stroke:var(--paper);stroke-width:5') + yol('M-17 -13L17 13', 'fill:none;stroke:var(--ink);stroke-width:2.6') : ''));
  /* monopolar koter kalemi: ucu (0,0)'da, gövde sol yukarı uzanır */
  const koterK = (S, x, y, s, r) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${r}) scale(${s})">${yol('M0 0L-9 -1.6', 'stroke:#8d989f;stroke-width:2.6;fill:none')}${yol('M-9 -4L-17 -6H-74C-80 -6 -82 -3 -82 0C-82 3 -80 6 -74 6H-17L-9 2Z', `fill:url(#${S.u}mavi);stroke:#214a74;stroke-width:1`)}<rect x="-36" y="-8" width="8" height="4" rx="1.5" fill="#f2c84b"/><rect x="-47" y="-8" width="8" height="4" rx="1.5" fill="#dfe7ec"/>${yol('M-82 0C-104 2 -108 -14 -128 -10', 'stroke:#6b777f;stroke-width:3;fill:none')}</g>`;
  const bipolar = (S, x, y, s, r) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${r}) scale(${s})">${yol('M0 -3C-20 -12 -46 -12 -70 -3', 'stroke:#8d989f;stroke-width:4;fill:none')}${yol('M0 3C-20 12 -46 12 -70 3', 'stroke:#8d989f;stroke-width:4;fill:none')}${yol('M-16 -9.5C-34 -13 -50 -11 -64 -5', 'stroke:#2c5f95;stroke-width:6;fill:none')}${yol('M-16 9.5C-34 13 -50 11 -64 5', 'stroke:#2c5f95;stroke-width:6;fill:none')}${yol('M-70 0C-92 2 -96 -12 -112 -8', 'stroke:#6b777f;stroke-width:3;fill:none')}</g>`;
  const ped = (S, x, y, w, h, kesik) => `<rect x="${f(x - w / 2)}" y="${f(y - h / 2)}" width="${w}" height="${h}" rx="6" style="fill:#f4f6f7;fill-opacity:${kesik ? 0.35 : 0.95};stroke:#7d8a92;stroke-width:1.3${kesik ? ';stroke-dasharray:4 3' : ''}"/><rect x="${f(x - w / 2 + 4)}" y="${f(y - h / 2 + 4)}" width="${w - 8}" height="${h - 8}" rx="4" style="fill:#98a5ad;fill-opacity:${kesik ? 0.3 : 1}"/>`;

  /* kalp: önden, ön yüz açılmış dört odacıklı kesit (200 × 225); pa, pv = kasılma parlaması 0–1 */
  const DIS = 'M58 62C34 70 24 100 30 130C34 152 50 168 72 186C96 206 128 224 150 218C176 210 186 176 180 140C176 112 166 88 150 74C140 62 120 58 104 60C88 54 72 56 58 62Z';
  const ODA = {
    ra: 'M50 78C36 88 36 122 46 138C56 146 74 140 80 128C86 112 84 90 76 80C68 72 58 72 50 78Z',
    rv: 'M56 150C64 142 78 138 88 134C98 150 116 176 134 202C116 200 96 188 80 176C68 166 58 160 56 150Z',
    la: 'M112 78C100 84 100 108 108 118C120 126 142 124 150 116C156 104 152 86 142 78C132 72 120 72 112 78Z',
    lv: 'M108 130C122 136 146 134 156 128C166 146 168 180 156 200C150 206 142 202 136 192C124 172 112 150 108 130Z'
  };
  const RVK = 'M54 4C57 40 54 88 55 116C58 142 82 162 124 195', RAK = 'M60 4C63 46 60 96 66 106C74 114 80 102 78 90';
  const damarlar = (S) => yol('M46 6L49 74H68L66 6Z', `fill:url(#${S.u}ven);stroke:#41598a;stroke-width:1`)
    + yol('M38 148L35 212H56L60 160Z', `fill:url(#${S.u}ven);stroke:#41598a;stroke-width:1`)
    + yol('M92 72C88 40 92 16 122 14C150 13 158 30 157 62H140C141 42 136 32 122 33C110 34 109 50 112 72Z', `fill:url(#${S.u}art);stroke:#8c3835;stroke-width:1`)
    + yol('M116 74C116 56 124 46 142 46L146 60C136 60 133 66 133 76Z', `fill:url(#${S.u}ven);stroke:#41598a;stroke-width:1`);
  const kalp = (S, pa, pv, ek = '') => damarlar(S) + yol(DIS, `fill:url(#${S.u}kas);stroke:#7a2f2c;stroke-width:1.6`)
    + yol(ODA.ra, `fill:url(#${S.u}sag)`) + yol(ODA.rv, `fill:url(#${S.u}sag)`) + yol(ODA.la, `fill:url(#${S.u}sol)`) + yol(ODA.lv, `fill:url(#${S.u}sol)`)
    + yol('M47 141C58 146 64 151 69 156M87 131C84 140 80 146 75 152M109 121C116 128 122 134 124 142M154 119C150 128 144 134 139 141', 'fill:none;stroke:#f6e9dd;stroke-width:2.4')
    + yol(ODA.ra + ODA.la, `fill:#fff3b0;opacity:${f(pa * 0.75)}`) + yol(ODA.rv + ODA.lv, `fill:#fff3b0;opacity:${f(pv * 0.75)}`) + ek;
  const kablo = (d, w = 3) => yol(d, `fill:none;stroke:#1f272c;stroke-width:${w + 1.4}`) + yol(d, `fill:none;stroke:#d8e0e4;stroke-width:${w - 0.8}`);

  /* ================= monitör ve dalgalar ================= */
  const R = { ekg: '#6fe39a', spike: '#ffb454', p: '#8ccbff', nabiz: '#6fd3ff', koter: '#ffd166', sok: '#ff7b74', yazi: '#dfe9ee', soluk: '#93a6af', zemin: '#0b1a21' };
  const ekran = (x, y, w, h) => {
    let s = `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="11" style="fill:#46535b;stroke:#8b99a1;stroke-width:1.2"/><rect x="${f(x + 6)}" y="${f(y + 6)}" width="${f(w - 12)}" height="${f(h - 12)}" rx="6" style="fill:${R.zemin}"/>`, d = '';
    for (let a = x + 30; a < x + w - 8; a += 24) d += `M${f(a)} ${f(y + 8)}V${f(y + h - 8)}`;
    for (let b = y + 30; b < y + h - 8; b += 24) d += `M${f(x + 8)} ${f(b)}H${f(x + w - 8)}`;
    return s + `<path d="${d}" style="stroke:#1c333d;stroke-width:1;fill:none"/>`;
  };
  const g = (t, m, s, a) => a * Math.exp(-((t - m) * (t - m)) / (2 * s * s));
  const D = {
    p: (t) => g(t, 0.05, 0.028, 0.5),
    dar: (t) => g(t, 0.02, 0.01, -0.12) + g(t, 0.05, 0.014, 1) + g(t, 0.085, 0.013, -0.28) + g(t, 0.32, 0.05, 0.24),
    genis: (t) => g(t, 0.08, 0.036, 0.85) + g(t, 0.17, 0.035, -0.35) + g(t, 0.36, 0.06, -0.26),
    nabiz: (t) => (t < 0 ? 0 : g(t, 0.3, 0.075, 0.95) + g(t, 0.5, 0.085, 0.4))
  };
  const topla = (ev) => (t) => ev.reduce((a, e) => { const d = t - e.t; return d > -0.15 && d < 0.9 ? a + D[e.d](d) : a; }, 0);
  const gurultu = (t) => 0.4 * Math.sin(t * 211) + 0.35 * Math.sin(t * 347 + 1) + 0.25 * Math.sin(t * 523 + 2);
  /* iz: fn(t) 0..T → [x1,x2] aralığı, taban y, genlik */
  const iz = (S, fn, T, x1, x2, y, a, renk, w = 2) => {
    const n = Math.round(T / 0.0125), pts = [];
    for (let i = 0; i <= n; i++) pts.push([x1 + ((x2 - x1) * i) / n, y - a * fn((T * i) / n)]);
    return yol(S.d(pts), `fill:none;stroke:${renk};stroke-width:${w}`);
  };
  const spikeler = (ts, X, y1, y2, renk = R.spike) => ts.map((t) => yol(`M${f(X(t))} ${f(y1)}V${f(y2)}`, `stroke:${renk};stroke-width:2.2;fill:none`)).join('');
  const imlec = (x, y1, y2) => (RM ? '' : `<rect x="${f(x)}" y="${f(y1)}" width="9" height="${f(y2 - y1)}" style="fill:${R.zemin}"/><path d="M${f(x)} ${f(y1)}V${f(y2)}" style="stroke:#fff;stroke-width:1.4;opacity:.75"/>`);
  const bant = (x1, x2, y1, y2, c) => `<rect x="${f(x1)}" y="${f(y1)}" width="${f(x2 - x1)}" height="${f(y2 - y1)}" style="fill:${c};opacity:.16"/>`;
  const dizi = (b, s, ad) => { const r = []; for (let t = b; t < ad - 0.001; t += s) r.push(Math.round(t * 1000) / 1000); return r; };
  const parla = (ts, t, T) => ts.reduce((m, a) => { const d = (t - a + T) % T; return Math.max(m, d < 0.5 ? Math.exp(-d / 0.16) : 0); }, 0);
  const bellek = new Map();
  const sakla = (k, fn) => { if (!bellek.has(k)) bellek.set(k, fn()); return bellek.get(k); };

  /* ================= 1. mod ================= */
  const MT = 6, MK = [2.3, 4.6];
  const modOlay = (ol, mod) => sakla(`mod-${ol}-${mod}`, () => {
    const temel = dizi(0.3, 1, MT), AV = 0.17, kot = ol === 'koter', svt = ol === 'svt';
    const acik = (t) => !(kot && mod !== 'DOO' && t > MK[0] - 0.05 && t < MK[1]);
    const AP = svt && mod !== 'DOO' ? [] : temel.filter(acik);
    const P0 = svt ? dizi(0.12, 0.4, MT) : AP;
    const VP = svt && mod === 'DDD' ? P0.map((t) => t + AV) : temel.filter(acik).map((t) => t + AV);
    return { AP, P0, VP, AS: svt && mod !== 'DOO' ? P0 : [] };
  });
  VIZ.kl38a_mod = (el) => sahne(el, {
    baslik: 'Comportamiento del modo de estimulación durante la TSV y el uso del electrobisturí', hareket: true, sure: MT,
    sec: [
      { id: 'ol', ad: 'Evento', liste: [{ d: 'brad', ad: 'Bradicardia' }, { d: 'svt', ad: 'TSV' }, { d: 'koter', ad: 'Electrobisturí monopolar' }] },
      { id: 'mod', ad: 'Modo', liste: [{ d: 'DDD', ad: 'DDD' }, { d: 'DDI', ad: 'DDI' }, { d: 'DOO', ad: 'DOO' }] }
    ],
    paneller: [{
      vb: (dar) => (dar ? [360, 572] : [640, 330]),
      ciz: (S, t, p) => {
        const E = modOlay(p.ol, p.mod), kot = p.ol === 'koter';
        const sx = S.dar ? 4 : 214, sw = S.dar ? 352 : 422, sy = S.dar ? 332 : 74, sh = 236;
        const x1 = sx + 12, x2 = sx + sw - 12, X = (a) => x1 + ((x2 - x1) * a) / MT;
        let s = '';
        // mod kodu
        const hrf = (p.mod + 'OO').split(''), ad = ['Estim.', 'Detec.', 'Resp.', 'Frec.', 'Zona'], kw = S.dar ? 66 : 76, ky = 4, kx = S.dar ? 7 : 222;
        hrf.forEach((h, i) => {
          const on = h !== 'O', x = kx + i * (kw + 4);
          s += `<rect x="${x}" y="${ky}" width="${kw}" height="56" rx="9" style="fill:var(--${on ? 'accent-soft' : 'paper'});stroke:var(--${on ? 'accent' : 'line'});stroke-width:1.6"/>`
            + `<text x="${x + kw / 2}" y="${ky + 28}" text-anchor="middle" style="font:800 24px var(--f-display);fill:var(--${on ? 'ink' : 'muted'})">${h}</text>` + S.t(x + kw / 2, ky + 48, ad[i], { a: 'middle', c: 'k m' });
        });
        // kalp + pil + kablolar
        const pa = parla(E.P0, t, MT), pv = parla(E.VP, t, MT), hs = S.dar ? 0.95 : 1;
        const kx0 = S.dar ? 58 : 0, ky0 = S.dar ? 110 : 92;
        s += `<g transform="translate(${kx0} ${ky0}) scale(${hs})">${kalp(S, pa, pv, kablo(RAK) + kablo(RVK)
          + `<circle cx="78" cy="90" r="${f(3.5 + 6 * parla(E.AP, t, MT))}" style="fill:var(--accent);opacity:.9"/><circle cx="124" cy="195" r="${f(3.5 + 7 * pv)}" style="fill:var(--accent);opacity:.9"/>`)}${kablo('M54 4C56 -14 90 -22 154 -20', 3)}${kablo('M60 4C62 -8 94 -14 154 -13', 3)}</g>`;
        s += pil(S, kx0 + 176 * hs, ky0 + 8 * hs, 0.82);
        if (kot) s += koterK(S, kx0 + 205, ky0 + 130, 0.5, 200) + (t > MK[0] && t < MK[1] || RM ? [10, 17, 24].map((r) => `<circle cx="${kx0 + 205}" cy="${ky0 + 130}" r="${r + (t * 14) % 7}" style="fill:none;stroke:var(--warn);stroke-width:1.6;opacity:.7"/>`).join('') : '');
        // şeritler
        s += ekran(sx, sy, sw, sh);
        const ya = sy + 66, yv = sy + 168;
        if (kot) s += bant(X(MK[0]), X(MK[1]), sy + 8, sy + sh - 8, R.koter) + yz((X(MK[0]) + X(MK[1])) / 2, sy + 22, 'Bisturí', R.koter, { a: 'middle' });
        s += sakla(`mod-iz-${p.ol}-${p.mod}-${sx}`, () => {
          const gA = topla(E.P0.map((z) => ({ t: z, d: 'p' }))), gV = topla(E.VP.map((z) => ({ t: z, d: 'genis' })));
          const nz = (z, k) => (kot && z > MK[0] && z < MK[1] ? k * gurultu(z) : 0);
          let r = iz(S, (z) => gA(z) + nz(z, 0.18), MT, x1, x2, ya, 42, R.p) + iz(S, (z) => gV(z) + nz(z, 0.07), MT, x1, x2, yv, 46, R.ekg);
          r += spikeler(E.AP, X, ya - 26, ya + 7) + spikeler(E.VP, X, yv - 40, yv + 9);
          const et = (z, y, a2, c) => yz(X(z) + 2, y, a2, c, { a: 'middle', b: 12 });
          E.AP.forEach((z) => { r += et(z, ya + 25, 'AP', R.spike); });
          E.AS.forEach((z) => { r += et(z, ya + 25, 'AS', R.p); });
          E.VP.forEach((z) => { r += et(z, yv + 35, 'VP', R.spike); });
          if (kot && p.mod !== 'DOO') dizi(MK[0] + 0.2, 0.42, MK[1]).forEach((z) => { r += et(z, ya + 25, 'AS?', R.koter) + et(z, yv + 35, 'VS?', R.koter); });
          return r;
        });
        s += yz(x1, sy + 22, 'Aurícula', R.p) + yz(x1, sy + 114, 'Ventrículo', R.ekg) + imlec(X(t), ya - 36, ya + 12) + imlec(X(t), yv - 46, yv + 20);
        if (kot && p.mod !== 'DOO') s += yz((X(MK[0]) + X(MK[1])) / 2, sy + 136, 'sin estímulos', R.sok, { a: 'middle' });
        return s;
      }
    }],
    metin: (p) => {
      const bag = '<b>Ejemplo: bloqueo AV completo, dependencia del marcapasos.</b>  ';
      if (p.ol === 'brad') return bag + `En los tres modos se estimulan las dos cavidades en secuencia: AP y después VP. ${K('1274–1275')}`;
      if (p.ol === 'svt') return bag + { DDD: `El ventrículo sigue el ritmo auricular rápido. La mayoría de los marcapasos modernos pasan entonces a DDI por sí solos. ${K('1275')}`, DDI: `La frecuencia auricular no se transmite al ventrículo; el ventrículo se mantiene en la frecuencia base. ${K('1275')}`, DOO: `DOO no detecta la actividad auricular y sigue a su propia frecuencia, con independencia de las ondas P rápidas. ${K('1275')}` }[p.mod];
      return bag + (p.mod === 'DOO' ? `Como no hay detección, no se espera inhibición por detección excesiva del electrobisturí. ${K('1275')}` : `El marcapasos confunde la señal del electrobisturí con un latido (AS?, VS?) y deja de estimular; en el paciente dependiente desaparece el pulso. ${K('1275')} ${K('1278')}`);
    }
  });

  /* ================= 2. ATP ================= */
  const AT = 10;
  const ATP = {
    yavas: { vt: 3, atp: [3, 5], sok: null, son: 5 },
    direnc: { vt: 3, atp: [3, 5], sok: 7.2, son: 7.3 },
    vf: { vt: 3.6, atp: null, sok: 3.6, son: 3.7 }
  };
  VIZ.kl38a_atp = (el) => sahne(el, {
    baslik: 'Estimulación antitaquicardia y desfibrilación', hareket: true, sure: AT, son: 4.2,
    sec: [{ id: 'd', ad: 'Arritmia', liste: [{ d: 'yavas', ad: 'TV lenta → EAT' }, { d: 'direnc', ad: 'TV refractaria a EAT → descarga' }, { d: 'vf', ad: 'FV → descarga' }] }],
    paneller: [{
      vb: (dar) => (dar ? [360, 500] : [640, 310]),
      ciz: (S, t, p) => {
        const Z = ATP[p.d], vf = p.d === 'vf', bitti = t >= Z.son, atpde = Z.atp && t >= Z.atp[0] && t < Z.atp[1];
        const hx = S.dar ? 48 : 4, hy = 4, hk = S.dar ? 1.28 : 1.36, sokta = Z.sok && t >= Z.sok && t < Z.sok + 0.45;
        const hl = [132, 146], rx = 25, ry = 33;                  // skar merkezi ve halka
        let h = damarlar(S) + yol(DIS, `fill:url(#${S.u}kas);stroke:#7a2f2c;stroke-width:1.6`);
        // sağ atriyum sınırı, AV oluk, LAD ve dalları
        h += yol('M32 138C48 128 76 122 96 110C118 98 146 98 170 106', 'fill:none;stroke:#e9c58c;stroke-width:6;opacity:.55') + yol('M102 88C94 112 94 138 104 164C112 184 124 200 138 213', 'fill:none;stroke:#e9c58c;stroke-width:6;opacity:.5')
          + yol('M102 88C94 112 94 138 104 164C112 184 124 200 138 213M98 124C86 132 78 142 74 156M106 168C96 172 90 178 88 186', 'fill:none;stroke:#8e1f1f;stroke-width:2');
        // kablo (duvarın içinden görünen) ve şok bobini
        h += `<g opacity=".9">${kablo('M56 4C57 50 52 100 56 124C60 148 84 172 122 200', 2.8)}${yol('M72 157L108 189', 'fill:none;stroke:#1f272c;stroke-width:8')}${yol('M72 157L108 189', 'fill:none;stroke:#cfd8dd;stroke-width:6;stroke-dasharray:1.8 2.2;stroke-linecap:butt')}</g>`;
        if (!vf) {
          h += yol('M120 128C128 120 142 124 146 134C150 146 148 160 140 168C130 174 120 166 118 154C114 144 115 134 120 128Z', 'fill:#e8dccb;stroke:#b59f85;stroke-width:1.4') + yol('M124 136C132 134 138 140 141 148M122 148C130 148 136 154 138 162M128 128C134 130 140 132 144 138', 'fill:none;stroke:#c5b198;stroke-width:1.4');
          if (!bitti) {
            const son = p.d === 'yavas' && t > 4.5 ? 1 - (t - 4.5) / 0.5 : 1, fi = (RM ? 1 : t) * (2 * Math.PI) / 0.375;
            for (let k = 0; k < 26; k++) { const a0 = fi - k * 0.17, a1 = a0 - 0.19; h += yol(`M${f(hl[0] + rx * Math.cos(a0))} ${f(hl[1] + ry * Math.sin(a0))}L${f(hl[0] + rx * Math.cos(a1))} ${f(hl[1] + ry * Math.sin(a1))}`, `fill:none;stroke:#ffe14d;stroke-width:${f(6.5 - k * 0.18)};opacity:${f(Math.max(0, (1 - k / 26) * son) * 10) / 10}`); }
            h += `<circle cx="${f(hl[0] + rx * Math.cos(fi))}" cy="${f(hl[1] + ry * Math.sin(fi))}" r="5" style="fill:#fffbe0;stroke:#b3261e;stroke-width:1.5;opacity:${f(son)}"/>`;
          }
        } else if (!bitti) {
          for (let k = 0; k < 7; k++) { const a = k * 2.4 + t * (2.1 + k * 0.5), x = 112 + 42 * Math.sin(k * 1.9 + t * 1.3), y = 150 + 36 * Math.cos(k * 2.7 + t * 1.7); h += yol(`M${f(x + 13 * Math.cos(a))} ${f(y + 13 * Math.sin(a))}A13 13 0 0 1 ${f(x + 13 * Math.cos(a + 2.2))} ${f(y + 13 * Math.sin(a + 2.2))}`, 'fill:none;stroke:#ffe14d;stroke-width:4;opacity:.9'); }
        }
        if (atpde) { const d = (t - Z.atp[0]) % 0.25; [0, 0.25].forEach((b) => { const r = (d + b) * 150; h += `<circle cx="122" cy="200" r="${f(r)}" clip-path="url(#${S.u}dis)" style="fill:none;stroke:#57e0ee;stroke-width:4;opacity:${f(Math.max(0, 1 - r / 105))}"/>`; }); h += '<circle cx="122" cy="200" r="5" style="fill:#57e0ee"/>'; }
        if (sokta) h += yol(DIS, 'fill:#ff5a50;opacity:.45') + simsek(112, 140, 2.2, '#fff2a8');
        if (bitti && !sokta) { const b = parla(dizi(Z.son + 0.6, 0.85, AT), t, 99); h += yol(DIS, `fill:#fff3b0;opacity:${f(b * 0.35)}`); }
        let s = `<defs><clipPath id="${S.u}dis"><path d="${DIS}"/></clipPath></defs><g transform="translate(${hx} ${hy}) scale(${hk})">${h}</g>`;
        // etiketler
        const et = (a) => [hx + a[0] * hk, hy + a[1] * hk], lx = S.dar ? 318 : 262;
        if (!vf) { const a = et([142, 150]); s += S.cizgi([a, [lx - 10, hy + 252]], { w: 1.2 }) + S.rozet(lx, hy + 264, 'Cicatriz', { dolgu: 'paper', renk: 'line' }); }
        if (!bitti) { const a = et(vf ? [150, 120] : [155, 130]); const ly = hy + 96; s += S.cizgi([a, [lx, ly + 10]], { w: 1.2 }) + S.rozet(S.dar ? 298 : lx + 8, ly, vf ? 'Ondas irregulares' : 'Onda rotatoria', { dolgu: 'warn-soft', renk: 'warn', w: S.dar ? 108 : (vf ? 128 : 92) }); }
        // EKG
        const sx = S.dar ? 4 : 338, sw = S.dar ? 352 : 298, sy = S.dar ? 318 : 70, sh = 118, x1 = sx + 12, x2 = sx + sw - 12, X = (a) => x1 + ((x2 - x1) * a) / AT, yb = sy + 68;
        s += ekran(sx, sy, sw, sh);
        if (Z.atp) s += bant(X(Z.atp[0]), X(Z.atp[1]), sy + 8, sy + sh - 8, '#57e0ee');
        s += sakla(`atp-${p.d}-${sx}`, () => {
          const at = Z.atp ? dizi(Z.atp[0], 0.25, Z.atp[1]) : [], norm = topla(dizi(Z.son + 0.6, 0.85, AT).flatMap((z) => [{ t: z - 0.16, d: 'p' }, { t: z, d: 'dar' }]));
          const vt = (z) => 0.62 * Math.sin((z * 2 * Math.PI) / 0.375) + 0.18 * Math.sin((z * 4 * Math.PI) / 0.375 + 1), vfd = (z) => 0.3 * Math.sin(z * 23) + 0.27 * Math.sin(z * 31 + 1.4) + 0.18 * Math.sin(z * 41 + 0.4) * Math.sin(z * 2.1);
          const at2 = (z) => 0.7 * Math.sin(((z - Z.atp[0]) * 2 * Math.PI) / 0.25);
          const fn = (z) => (z >= Z.son ? norm(z) : vf ? vfd(z) : Z.atp && z >= Z.atp[0] && z < Z.atp[1] ? at2(z) : vt(z));
          return iz(S, fn, AT, x1, x2, yb, 34, R.ekg, 1.8) + at.map((z) => yol(`M${f(X(z))} ${yb - 38}V${yb - 24}`, `stroke:${R.spike};stroke-width:2.2`)).join('') + (Z.sok ? yol(`M${f(X(Z.sok))} ${sy + 24}V${sy + sh - 12}`, `stroke:${R.sok};stroke-width:4`) : '');
        });
        s += yz(x1, sy + 21, vf ? 'FV' : 'TV', R.ekg) + imlec(X(t), sy + 26, sy + sh - 8);
        if (Z.atp) s += yz(X(4), sy + 21, 'EAT', '#57e0ee', { a: 'middle' });
        if (Z.sok) s += yz(X(Z.sok), sy + 21, 'Descarga', R.sok, { a: 'middle' });
        s += yz(x2, sy + sh - 13, 'Ritmo normal', R.yazi, { a: 'end', k: 1 });
        // tedavi basamakları: zaman çubuğu
        const by = sy + sh + 16;
        const bol = vf ? [[0, Z.sok, 'FV detectada', 'warn'], [Z.sok, AT, 'Tras la descarga', 'ok']] : p.d === 'yavas' ? [[0, 3, 'TV', 'warn'], [3, 5, 'EAT', 'accent'], [5, AT, 'Restablecido', 'ok']] : [[0, 3, 'TV', 'warn'], [3, 5, 'EAT', 'accent'], [5, Z.sok, 'TV', 'warn'], [Z.sok, AT, 'Descarga', 'crit']];
        bol.forEach((b) => { s += `<rect x="${f(X(b[0]) + 1)}" y="${by}" width="${f(X(b[1]) - X(b[0]) - 2)}" height="24" rx="6" style="fill:var(--${b[3]}-soft);stroke:var(--${b[3]});stroke-width:${t >= b[0] && t < b[1] ? 2.6 : 1}"/>` + S.t((X(b[0]) + X(b[1])) / 2, by + 17, b[2], { a: 'middle', c: 'b k' }); });
        if (p.d === 'yavas') s += S.t(S.dar ? 180 : sx + sw / 2, S.dar ? 492 : by + 54, 'La EAT termina la TV lenta en ~90% de los casos', { a: 'middle', c: 'b k' });
        return s;
      }
    }],
    metin: (p) => ({
      yavas: `<b>La secuencia de estímulos entra en el circuito.</b> La EAT bloquea la reentrada; termina la TV lenta (&lt;188–200/min) en aproximadamente el 90% de los casos. ${K('1275')}`,
      direnc: `<b>El circuito no se ha roto.</b> Si la EAT fracasa, se aplica desfibrilación; la energía puede aumentarse en cada descarga. ${K('1275')}`,
      vf: `<b>FV detectada.</b> En la FV el tratamiento es la desfibrilación. ${K('1275')}`
    })[p.d]
  });

  /* ================= 3. grafi (resim 1) ================= */
  const GR = { resim: '../img/klinik/38a-grafi-uc-cihaz.webp', en: 1024, boy: 683 };
  VIZ.kl38a_grafi = (el) => window.SEKIL.cizim(el, {
    baslik: 'Marcapasos, DAI y TRC-D en la radiografía de tórax',
    giris: `Primero cuente los electrodos; después busque la bobina de descarga gruesa y el electrodo del seno coronario. ${K('1277')}`,
    gorunumler: [
      { ...GR, ad: 'Marcapasos', kirp: [0, 0, 341, 683], noktalar: [
        { x: 293, y: 169, ad: 'Generador', metin: `En la parte superior izquierda del tórax, bajo la clavícula. El código de letras puede indicar el fabricante. ${K('1277')}` },
        { x: 113, y: 390, ad: 'Electrodo de la AD', metin: `Es el electrodo auricular de un dispositivo bicameral. ${K('1274')}` },
        { x: 182, y: 499, ad: 'Electrodo del VD', metin: `Delgado hasta la punta: no hay bobina de descarga, por lo que es un marcapasos. ${K('1277')}` }] },
      { ...GR, ad: 'DAI', kirp: [341, 0, 342, 683], noktalar: [
        { x: 628, y: 168, ad: 'Generador', metin: `No se distingue del marcapasos solo por la posición; lo que lo diferencia es el electrodo. ${K('1277')}` },
        { x: 480, y: 455, ad: 'Bobina de descarga', metin: `La porción gruesa cerca de la punta del electrodo del ventrículo derecho indica que el dispositivo es un DAI. ${K('1277')}` }] },
      { ...GR, ad: 'TRC-D', kirp: [683, 0, 341, 683], noktalar: [
        { x: 797, y: 387, ad: 'Electrodo de la AD', metin: `Detecta y estimula la aurícula. ${K('1274')} ${K('1277')}` },
        { x: 958, y: 390, ad: 'Electrodo del seno coronario (ventrículo izquierdo)', metin: `Llega a la pared lateral del ventrículo izquierdo por el seno coronario; si se ve, el dispositivo es una TRC. ${K('1276–1277')}` },
        { x: 825, y: 455, ad: 'Bobina de descarga', metin: `El electrodo del ventrículo derecho es también el electrodo desfibrilador: el dispositivo es una TRC-D. ${K('1277')}` }] }
    ]
  });

  /* ================= gövde üstü yardımcılar ================= */
  /* resim henüz yoksa cihazı ve kalbi vektör olarak göster */
  const yedek = (S) => { if (S.resimVar) return ''; const k = P(G.kalp), j = P(G.jen); return `<g transform="translate(${f(k[0] - 38)} ${f(k[1] - 44)}) scale(.38)">${kalp(S, 0, 0, kablo(RVK, 5))}</g>` + kablo(`M${f(k[0] - 17)} ${f(k[1] - 42)}C${f(k[0] - 16)} ${f(j[1] - 24)} ${f(j[0] - 20)} ${f(j[1] - 26)} ${f(j[0] - 4)} ${f(j[1] - 12)}`, 2.4) + pil(S, j[0], j[1], 0.5); };
  const demet = (a, b, t, renk, n = 5, yay = 0.32) => {            // a → b arasında ortada genişleyen akım çizgileri
    const dx = b[0] - a[0], dy = b[1] - a[1]; let s = '';
    for (let i = 0; i < n; i++) {
      const k = (i - (n - 1) / 2) / ((n - 1) / 2) * yay, pts = [];
      for (let j = 0; j <= 18; j++) { const v = j / 18, e = Math.sin(Math.PI * v) * k; pts.push([a[0] + dx * v - dy * e, a[1] + dy * v + dx * e]); }
      s += yol('M' + pts.map((q) => f(q[0]) + ' ' + f(q[1])).join('L'), `fill:none;stroke:${renk};stroke-width:1.8;opacity:.55`);
      for (let z = 0; z < 4; z++) { const v = ((RM ? 0.1 : t * 0.45) + z / 4 + i * 0.07) % 1, q = pts[Math.min(18, Math.round(v * 18))], q2 = pts[Math.min(18, Math.floor(v * 18) + 1)], r = v * 18 - Math.floor(v * 18), c = pts[Math.min(18, Math.floor(v * 18))]; if (q && q2) s += `<circle cx="${f(c[0] + (q2[0] - c[0]) * r)}" cy="${f(c[1] + (q2[1] - c[1]) * r)}" r="2.6" style="fill:${renk}"/>`; }
    }
    return s;
  };
  const cember = (c, r, renk, kalin) => `<circle cx="${f(c[0])}" cy="${f(c[1])}" r="${f(r)}" style="fill:${renk};fill-opacity:.07;stroke:${renk};stroke-width:${kalin ? 2.6 : 1.8};stroke-dasharray:6 4"/>`;
  const halo = (t) => { const j = P(G.jen); return [0, 1].map((k) => { const v = ((RM ? 0.4 : t) * 1.3 + k / 2) % 1; return `<circle cx="${f(j[0])}" cy="${f(j[1])}" r="${f(15 + v * 14)}" style="fill:none;stroke:var(--crit);stroke-width:2.6;opacity:${f(1 - v)}"/>`; }).join(''); };
  const uzakta = (d, hedef) => { const a = G.jen, L = Math.hypot(hedef[0] - a[0], hedef[1] - a[1]); return P([a[0] + ((hedef[0] - a[0]) / L) * d * G.cm, a[1] + ((hedef[1] - a[1]) / L) * d * G.cm]); };
  const olcu = (S, a, b, yazi, renk) => S.cizgi([a, b], { renk, w: 1.8, kesik: true }) + S.rozet((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, yazi, { dolgu: 'paper', renk });

  /* ================= 4. EMI ================= */
  const ET = 8, EK = [2.4, 5.6];
  const emiRisk = (p) => (p.d === 'bi' || p.d === 'alt' ? 0 : p.d === 'omuz' || p.uz < 15 ? 2 : 1);
  VIZ.kl38a_emi = (el) => sahne(el, {
    baslik: 'Trayecto de la corriente del electrobisturí, límite de 15 cm y respuesta del dispositivo', iki: true, hareket: true, sure: ET, son: 4,
    sec: [
      { id: 'd', ad: 'Electrobisturí y placa', liste: [{ d: 'ust', ad: 'Supraumbilical, placa en muslo' }, { d: 'omuz', ad: 'Supraumbilical, placa en hombro izq. (incorrecto)' }, { d: 'alt', ad: 'Infraumbilical, placa en muslo' }, { d: 'bi', ad: 'Bipolar' }] },
      { id: 'c', ad: 'Dispositivo', liste: [{ d: 'marcapasos', ad: 'Marcapasos (dependiente)' }, { d: 'icd', ad: 'DAI' }] }
    ],
    param: [{ id: 'uz', ad: 'Distancia punta del electrobisturí–generador', min: 5, max: 30, adim: 1, deger: 10, birim: 'cm', goster: (p) => p.d === 'ust' || p.d === 'omuz' }],
    paneller: [
      { resim: true, vb: () => [360, 360], ciz: (S, t, p) => {
        const j = P(G.jen), gb = P(G.gobek), rk = emiRisk(p), ac = RM || (t > EK[0] && t < EK[1]);
        const uc = p.d === 'alt' ? P([G.gobek[0] - 50, G.gobek[1] + 60]) : p.d === 'bi' ? P([G.gobek[0] - 70, G.gobek[1] - 110]) : uzakta(p.uz, G.gobek);
        const pl = P(p.d === 'omuz' ? G.omuz : G.uyluk);
        let s = yedek(S) + cember(j, 15 * CM, 'var(--crit)', rk === 2);
        s += S.cizgi([[14, gb[1]], [346, gb[1]]], { renk: 'ink', w: 1.6, kesik: true }) + S.rozet(40, gb[1] - 15, 'Ombligo', { dolgu: 'paper', renk: 'line' });
        if (p.d !== 'bi') { s += ped(S, pl[0], pl[1], p.d === 'omuz' ? 30 : 34, p.d === 'omuz' ? 38 : 32) + S.rozet(pl[0] + (p.d === 'omuz' ? 18 : -52), pl[1] + (p.d === 'omuz' ? 34 : 4), 'Placa', { dolgu: 'paper', renk: 'line' }); if (ac) s += demet(uc, pl, t, rk === 2 ? 'var(--crit)' : 'var(--warn)', 5, p.d === 'alt' ? 0.16 : 0.24); }
        if (p.d === 'ust' || p.d === 'omuz') s += S.cizgi([j, uc], { renk: rk === 2 ? 'crit' : 'ink', w: 1.8, kesik: true }) + S.rozet(uc[0] + 46, uc[1] + 8, p.uz + ' cm', { dolgu: 'paper', renk: rk === 2 ? 'crit' : 'line' });
        if (p.d === 'bi') { if (ac) s += `<ellipse cx="${f(uc[0])}" cy="${f(uc[1])}" rx="${f(8 + Math.sin(t * 9))}" ry="9" style="fill:var(--warn);opacity:.45"/>`; s += bipolar(S, uc[0], uc[1], 0.9, 20); } else s += koterK(S, uc[0], uc[1], 0.85, 28);
        if (ac && p.d !== 'bi') s += `<circle cx="${f(uc[0])}" cy="${f(uc[1])}" r="${f(4 + Math.abs(Math.sin(t * 22)) * 2)}" style="fill:#ffd84d;stroke:var(--warn);stroke-width:1.4"/>`;
        s += S.rozet(j[0], 14, '15 cm', { dolgu: 'crit-soft', renk: 'crit' });
        if (rk === 2 && ac) s += halo(t);
        return s;
      } },
      { vb: (dar) => (dar ? [360, 236] : [320, 270]), ciz: (S, t, p) => {
        const rk = emiRisk(p), icd = p.c === 'icd', W = S.w, H = S.h, x1 = 14, x2 = W - 14, X = (a) => x1 + ((x2 - x1) * a) / ET;
        const ye = H * 0.42, yn = H * 0.86, at = dizi(0.35, 0.8, ET), sok = icd && rk === 2 ? 4.6 : null;
        const tut = icd ? at : at.filter((z) => !(rk === 2 && z > EK[0] && z < EK[1]) && !(rk === 1 && Math.abs(z - 3.55) < 0.1));
        let s = ekran(0, 0, W, H) + bant(X(EK[0]), X(EK[1]), 8, H - 8, R.koter) + yz((X(EK[0]) + X(EK[1])) / 2, 24, 'Bisturí', R.koter, { a: 'middle' });
        s += sakla(`emi-${rk}-${icd}-${W}`, () => {
          const e = topla(tut.map((z) => ({ t: z, d: icd ? 'dar' : 'genis' }))), n = topla(tut.map((z) => ({ t: z, d: 'nabiz' }))), k = [0, 0.14, 0.3][rk];
          return iz(S, (z) => e(z) + (z > EK[0] && z < EK[1] ? k * gurultu(z) : 0), ET, x1, x2, ye, 42, R.ekg) + iz(S, n, ET, x1, x2, yn, 44, R.nabiz, 2.4)
            + (icd ? '' : spikeler(tut, X, ye - 34, ye + 9)) + (sok ? yol(`M${f(X(sok))} ${f(ye - 52)}V${f(ye + 26)}`, `stroke:${R.sok};stroke-width:4`) : '');
        });
        s += yz(x1, 24, 'ECG', R.ekg) + yz(x1, H * 0.6, 'Pulso', R.nabiz) + imlec(X(t), ye - 56, ye + 28) + imlec(X(t), H * 0.6 + 6, H - 8);
        const or = (X(EK[0]) + X(EK[1])) / 2;
        if (rk === 2 && !icd) s += yz(or, yn - 14, 'sin pulso', R.sok, { a: 'middle' });
        if (rk === 2 && icd) s += yz(X(sok) - 6, ye + 40, 'interpretó TV/FV', R.sok, { a: 'end' }) + yz(X(sok) + 8, ye + 40, 'DESCARGA', R.sok);
        if (rk === 1) s += yz(or, ye + 40, icd ? 'posible detección' : 'una sola pausa', R.koter, { a: 'middle' });
        if (rk === 0) s += yz(or, ye + 40, 'trazado sin cambios', R.yazi, { a: 'middle' });
        return s;
      } }
    ],
    metin: (p) => {
      const ek = p.c === 'marcapasos' ? `El marcapasos puede confundir el electrobisturí con un latido y detener la estimulación. ${K('1278')}` : `El DAI puede administrar una descarga inapropiada. ${K('1278')}`;
      if (p.d === 'alt') return `<b>Electrobisturí y placa por debajo del ombligo.</b> No hace falta imán ni programación; el imán está en el quirófano. ${K('1278')} ${K('1280')}`;
      if (p.d === 'bi') return `<b>La corriente queda entre las dos puntas.</b> No produce IEM salvo que se aplique directamente sobre el dispositivo. ${K('1278')}`;
      if (p.d === 'omuz') return `<b>El trayecto de la corriente puede acercarse a la línea generador–corazón.</b> Cambie la placa de sitio. ${K('1273')} ${ek}`;
      return p.uz < 15 ? `<b>Fuente a menos de 15 cm del generador: riesgo importante de IEM.</b> ${K('1278')} ${K('1280')} ${ek}` : `<b>La distancia reduce el riesgo,</b> pero la corriente está por encima del ombligo; el plan se hace igualmente según el tipo de dispositivo. ${K('1278')} ${K('1280')}`;
    }
  });

  /* ================= 5. mıknatıs ================= */
  const hizM = (x) => (x < 8 ? 85 : 65), hizS = (x) => (x < 8 ? 100 - (15 * x) / 8 : 85);
  VIZ.kl38a_miknatis = (el) => sahne(el, {
    baslik: 'Frecuencia con imán y vida de la batería', iki: true, hareket: true, sure: 6,
    sec: [{ id: 'c', ad: 'Dispositivo', liste: [{ d: 'marcapasos', ad: 'Marcapasos' }, { d: 'kapali', ad: 'Respuesta al imán desactivada' }, { d: 'icd', ad: 'DAI' }] }],
    param: [{ id: 'x', ad: 'Consumo de batería (0 nueva, 10 casi agotada)', min: 0, max: 10, adim: 0.5, deger: 2, goster: (p) => p.c === 'marcapasos' }],
    paneller: [
      { sabit: true, vb: () => [360, 300], ciz: (S, t, p) => {
        const X = (x) => 48 + x * 29.8, Y = (y) => 246 - (y - 55) * 4.1, on = p.c === 'marcapasos';
        let s = `<rect x="${X(8)}" y="${Y(109)}" width="${X(10) - X(8)}" height="${Y(55) - Y(109)}" style="fill:var(--warn-soft)"/>`;
        [65, 85, 100].forEach((v) => { s += `<path d="M48 ${f(Y(v))}H${X(10)}" class="sk-izgara"/>` + S.t(42, Y(v) + 5, String(v), { a: 'end', c: 'k m' }); });
        s += `<path d="M48 ${Y(109)}V${Y(55)}H${X(10)}" class="sk-eksen"/>` + S.t(48, 16, 'Frecuencia con imán (/min)', { c: 'k' });
        let e = S.cizgi([[X(0), Y(100)], [X(8), Y(85)], [X(10), Y(85)]], { renk: 'basic', w: 3.4 }) + S.cizgi([[X(0), Y(85)], [X(8), Y(85)], [X(8), Y(65)], [X(10), Y(65)]], { renk: 'accent', w: 3.4 });
        e += S.t(X(3.4), Y(97), 'St. Jude', { c: 'b k', renk: 'basic' }) + S.t(X(3.4), Y(79), 'Medtronic', { c: 'b k', renk: 'accent' });
        s += on ? e : `<g opacity=".22">${e}</g>`;
        s += S.t(X(9), Y(107) + 8, ['Periodo de', 'recambio'], { a: 'middle', c: 'k', lh: 16 });
        if (on) { s += S.cizgi([[X(p.x), Y(107)], [X(p.x), Y(55)]], { renk: 'muted', w: 1.4, kesik: true }) + S.daire(X(p.x), Y(hizS(p.x)), 7, { dolgu: 'basic', renk: 'paper', w: 2 }) + S.daire(X(p.x), Y(hizM(p.x)), 7, { dolgu: 'accent', renk: 'paper', w: 2 }); } else s += S.rozet(170, Y(73), p.c === 'icd' ? 'Estas frecuencias no se aplican al DAI' : 'No hay frecuencia con imán', { dolgu: 'paper', renk: 'ink', w: p.c === 'icd' ? 222 : 168 });
        // pil göstergeleri
        const bat = (x, d, c) => `<rect x="${x}" y="262" width="34" height="16" rx="3" style="fill:none;stroke:var(--ink);stroke-width:1.6"/><rect x="${x + 34}" y="266" width="3" height="8" style="fill:var(--ink)"/><rect x="${x + 3}" y="265" width="${28 * d}" height="10" rx="1.5" style="fill:var(--${c})"/>`;
        return s + bat(50, 1, 'ok') + S.t(94, 275, 'Nueva', { c: 'k' }) + bat(250, 0.16, 'warn') + S.t(294, 275, 'Baja', { c: 'k' });
      } },
      { vb: () => [320, 300], ciz: (S, t, p) => {
        const in1 = RM ? 1 : Math.min(1, t / 0.9), e = 1 - Math.pow(1 - in1, 3), icd = p.c === 'icd';
        let s = kablo('M170 52C214 40 244 70 316 60', 4) + pil(S, 150, 82, 1.45) + halka(S, 150 + (1 - e) * 90, 82 - (1 - e) * 60, 1.35, 0.93);
        if (icd) s += simsek(50, 70, 1.35, 'var(--crit)', e > 0.9) + S.t(50, 112, 'descarga suspendida', { a: 'middle', c: 'b k' }) + S.t(210, 122, 'TV/FV desactivada', { c: 'k' });
        const X = (a) => 14 + (292 * a) / 6, MI = 0.9;
        if (p.c === 'marcapasos') {
          [['Medtronic', hizM(p.x), 176, '#57d3e2'], ['St. Jude', hizS(p.x), 246, '#c3a6ff']].forEach((q) => {
            const ts = dizi(0.35, 60 / q[1], 6);
            s += ekran(0, q[2] - 36, 320, 70) + sakla(`mik-${q[2]}-${f(q[1])}`, () => iz(S, topla(ts.map((z) => ({ t: z, d: 'genis' }))), 6, 14, 306, q[2] + 14, 24, R.ekg) + spikeler(ts, X, q[2] - 8, q[2] + 20))
              + yz(14, q[2] - 18, q[0], q[3]) + yz(306, q[2] - 18, `${Math.round(q[1])}/min, asíncrono`, R.yazi, { a: 'end' }) + imlec(X(t), q[2] - 12, q[2] + 27);
          });
        } else {
          const ts = dizi(0.35, 0.82, 6), pace = new Set([2, 3, 6]), pc = ts.filter((z, i) => pace.has(i));
          s += ekran(0, 158, 320, 110) + sakla('mik-ayni', () => iz(S, topla(ts.map((z, i) => ({ t: z, d: pace.has(i) ? 'genis' : 'dar' }))), 6, 14, 306, 232, 42, R.ekg) + spikeler(pc, X, 196, 241))
            + yz(14, 180, 'Estimulación sin cambios: estimula a demanda', R.yazi) + imlec(X(t), 188, 262) + S.t(160, 290, 'Sin estimulación asíncrona', { a: 'middle', c: 'b k' });
        }
        return s;
      } }
    ],
    metin: (p) => (p.c === 'marcapasos' ? `<b>Medtronic ${hizM(p.x)}/min, St. Jude ≈ ${Math.round(hizS(p.x))}/min.</b> Al disminuir la carga de la batería, la frecuencia del Medtronic cae de golpe y la del St. Jude, de forma gradual. ${K('1279')}`
      : p.c === 'kapali' ? `<b>El imán no tiene ningún efecto.</b> En algunos marcapasos la respuesta está desactivada por programación; confírmelo antes de la cirugía. ${K('1279')}`
        : `<b>Se suspenden las descargas y la estimulación no pasa a modo asíncrono.</b> En el paciente con DAI dependiente del marcapasos, el imán no protege la estimulación durante el uso del electrobisturí. ${K('1279')}`)
  });

  /* ================= karar ağacı yardımcıları ================= */
  const elmas = (S, cx, cy, w, h, yazi, on, sol) => `<g opacity="${sol ? 0.32 : 1}">${yol(`M${cx} ${cy - h / 2}L${cx + w / 2} ${cy}L${cx} ${cy + h / 2}L${cx - w / 2} ${cy}Z`, `fill:var(--${on ? 'accent-soft' : 'paper'});stroke:var(--${on ? 'accent' : 'ink'});stroke-width:${on ? 2.6 : 1.5}`)}${S.t(cx, cy + 5 - (yazi.length - 1) * 8, yazi, { a: 'middle', c: 'b k', lh: 16 })}</g>`;
  const eylem = (S, x, y, w, h, yazi, tur, on, sol) => `<g opacity="${sol ? 0.32 : 1}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" style="fill:var(--${on ? tur + '-soft' : 'paper'});stroke:var(--${tur});stroke-width:${on ? 3 : 1.5}"/>${S.t(x + w / 2, y + h / 2 + 5 - (yazi.length - 1) * 8, yazi, { a: 'middle', c: on ? 'b k' : 'k', lh: 16 })}</g>`;
  const dal = (S, pts, on, sol) => S.ok(pts, { renk: on ? 'accent' : 'ink', w: on ? 3 : 1.5, soluk: sol });
  const dugme = (S, x, y, ad, set, on, w) => `<g data-set="${set}" role="button" tabindex="0" aria-pressed="${on}" aria-label="${ad}"><rect x="${f(x - (w || 60) / 2)}" y="${f(y - 18)}" width="${w || 60}" height="36" style="fill:transparent"/>${S.rozet(x, y, ad, { dolgu: on ? 'accent' : 'paper', renk: 'accent', yazi: on ? 'paper' : 'ink', w })}</g>`;

  /* ================= 6. elektif algoritma ================= */
  const elSonuc = (p) => (p.k1 === 'h' ? 'E1' : p.k1 !== 'e' ? '' : p.k2 === 'crt' ? 'E5' : p.k2 === 'marcapasos' ? (p.k3 === 'e' ? 'E2' : p.k3 === 'h' ? 'E3' : '') : p.k2 === 'icd' ? (p.k4 === 'e' ? 'E4' : p.k4 === 'h' ? 'EH' : 'EI') : '');
  VIZ.kl38a_elektif = (el) => sahne(el, {
    baslik: 'Algoritmo de DCIE en cirugía no urgente', ilk: { k1: '', k2: '', k3: '', k4: '' },
    tikla: (p, k, v) => {
      if (k === 'bas') { p.k1 = p.k2 = p.k3 = p.k4 = ''; return; }
      if (k === 'k1') { p.k1 = v; p.k2 = p.k3 = p.k4 = ''; } else if (k === 'k2') { p.k1 = 'e'; p.k2 = v; p.k3 = p.k4 = ''; } else if (k === 'k3') { p.k1 = 'e'; p.k2 = 'marcapasos'; p.k3 = v; p.k4 = ''; } else if (k === 'k4') { p.k1 = 'e'; p.k2 = 'icd'; p.k4 = v; p.k3 = ''; }
    },
    paneller: [{
      sabit: true, vb: (dar) => (dar ? [360, 700] : [640, 432]),
      ciz: (S, t, p) => {
        const e = p.k1 === 'e', h = p.k1 === 'h', c = p.k2, s1 = h, sP = h || (c && c !== 'marcapasos'), sI = h || (c && c !== 'icd'), sC = h || (c && c !== 'crt');
        const N = {
          E1: ['No se necesita', 'programación ni imán'], E2: ['Imán o', 'programar modo', 'asíncrono'], E3: ['Si <15 cm,', 'valorar', 'imán o', 'programación'].map((z) => z.replace('<', '&lt;')),
          EI: ['Desactivar tratamiento TV/FV', '(imán/programador)'], EH: ['No hace falta', 'reprogramar la', 'estimulación'], E4: ['Programar modo', 'asíncrono'], E5: ['Equipo de DCIE:', 'estimulación asíncrona', 'por encima de la frec. propia', 'TRC-D: descarga desactivada']
        };
        let s = '';
        if (!S.dar) {
          s += dal(S, [[210, 78], [210, 104]], e, s1) + dal(S, [[322, 44], [440, 44]], h, e);
          s += dal(S, [[138, 134], [104, 134], [104, 176]], c === 'marcapasos', sP) + dal(S, [[282, 134], [336, 134], [336, 182]], c === 'icd', sI) + dal(S, [[282, 134], [552, 134], [552, 182]], c === 'crt', sC);
          s += dal(S, [[62, 220], [52, 288]], p.k3 === 'e', sP || p.k3 === 'h') + dal(S, [[146, 220], [166, 288]], p.k3 === 'h', sP || p.k3 === 'e');
          s += dal(S, [[336, 230], [336, 258]], c === 'icd', sI) + dal(S, [[296, 296], [288, 358]], p.k4 === 'e', sI || p.k4 === 'h') + dal(S, [[376, 296], [396, 358]], p.k4 === 'h', sI || p.k4 === 'e');
          s += elmas(S, 210, 44, 224, 68, ['¿IEM por encima', 'del ombligo?'], true, false) + elmas(S, 210, 134, 144, 58, ['¿Dispositivo?'], e, s1) + elmas(S, 104, 208, 164, 62, ['¿Paciente', 'dependiente?'], c === 'marcapasos', sP) + elmas(S, 336, 286, 164, 56, ['¿Paciente', 'dependiente?'], c === 'icd', sI);
          s += eylem(S, 442, 18, 192, 52, N.E1, 'ok', h, e) + eylem(S, 2, 290, 112, 66, N.E2, 'crit', p.k3 === 'e', sP || p.k3 === 'h') + eylem(S, 120, 290, 108, 82, N.E3, 'crit', p.k3 === 'h', sP || p.k3 === 'e');
          s += eylem(S, 254, 184, 166, 46, N.EI, 'crit', c === 'icd', sI) + eylem(S, 234, 360, 112, 64, N.E4, 'crit', p.k4 === 'e', sI || p.k4 === 'h') + eylem(S, 352, 360, 112, 64, N.EH, 'ok', p.k4 === 'h', sI || p.k4 === 'e') + eylem(S, 482, 184, 144, 72, N.E5, 'crit', c === 'crt', sC);
          s += dugme(S, 210, 90, 'Sí', 'k1=e', e) + dugme(S, 380, 44, 'No', 'k1=h', h) + dugme(S, 104, 152, 'Marcapasos', 'k2=pil', c === 'marcapasos', 82) + dugme(S, 336, 158, 'DAI', 'k2=icd', c === 'icd') + dugme(S, 552, 158, 'TRC', 'k2=crt', c === 'crt');
          s += dugme(S, 54, 258, 'Sí', 'k3=e', p.k3 === 'e') + dugme(S, 160, 258, 'No', 'k3=h', p.k3 === 'h') + dugme(S, 288, 330, 'Sí', 'k4=e', p.k4 === 'e') + dugme(S, 392, 330, 'No', 'k4=h', p.k4 === 'h');
          s += dugme(S, 590, 408, 'Reiniciar', 'bas=1', false, 76);
        } else {
          s += dal(S, [[106, 76], [106, 116]], e, s1) + dal(S, [[202, 42], [262, 42]], h, e) + S.cizgi([[44, 144], [14, 144], [14, 232]], { renk: c ? 'accent' : 'ink', w: c ? 3 : 1.8, soluk: s1 });
          s += dal(S, [[14, 232], [118, 232]], c === 'marcapasos', sP) + S.cizgi([[14, 232], [14, 402]], { renk: c === 'icd' || c === 'crt' ? 'accent' : 'ink', w: c === 'icd' || c === 'crt' ? 3 : 1.8, soluk: s1 || c === 'marcapasos' }) + dal(S, [[14, 402], [106, 402]], c === 'icd', sI) + S.cizgi([[14, 402], [14, 632]], { renk: c === 'crt' ? 'accent' : 'ink', w: c === 'crt' ? 3 : 1.8, soluk: s1 || c === 'marcapasos' || c === 'icd' }) + dal(S, [[14, 632], [112, 632]], c === 'crt', sC);
          s += dal(S, [[160, 252], [92, 300]], p.k3 === 'e', sP || p.k3 === 'h') + dal(S, [[250, 252], [276, 292]], p.k3 === 'h', sP || p.k3 === 'e') + dal(S, [[225, 426], [225, 444]], c === 'icd', sI) + dal(S, [[178, 486], [104, 530]], p.k4 === 'e', sI || p.k4 === 'h') + dal(S, [[270, 486], [278, 530]], p.k4 === 'h', sI || p.k4 === 'e');
          s += elmas(S, 106, 42, 204, 72, ['¿IEM por encima', 'del ombligo?'], true, false) + elmas(S, 106, 144, 130, 54, ['¿Dispositivo?'], e, s1) + elmas(S, 222, 232, 200, 66, ['¿Paciente', 'dependiente?'], c === 'marcapasos', sP) + elmas(S, 225, 476, 200, 62, ['¿Paciente', 'dependiente?'], c === 'icd', sI);
          s += eylem(S, 264, 6, 94, 74, ['No se precisa', 'programación', 'ni imán'], 'ok', h, e) + eylem(S, 28, 302, 142, 62, N.E2, 'crit', p.k3 === 'e', sP || p.k3 === 'h') + eylem(S, 206, 294, 142, 78, N.E3, 'crit', p.k3 === 'h', sP || p.k3 === 'e');
          s += eylem(S, 108, 380, 240, 46, N.EI, 'crit', c === 'icd', sI) + eylem(S, 28, 532, 142, 60, N.E4, 'crit', p.k4 === 'e', sI || p.k4 === 'h') + eylem(S, 206, 532, 142, 60, N.EH, 'ok', p.k4 === 'h', sI || p.k4 === 'e') + eylem(S, 114, 604, 234, 58, ['Equipo de DCIE: modo', 'asíncrono sobre la frec. propia', 'TRC-D: descarga desactivada'], 'crit', c === 'crt', sC);
          s += dugme(S, 106, 98, 'Sí', 'k1=e', e) + dugme(S, 231, 42, 'No', 'k1=h', h, 54) + dugme(S, 62, 232, 'Marcapasos', 'k2=pil', c === 'marcapasos', 80) + dugme(S, 54, 402, 'DAI', 'k2=icd', c === 'icd') + dugme(S, 54, 632, 'TRC', 'k2=crt', c === 'crt');
          s += dugme(S, 98, 276, 'Sí', 'k3=e', p.k3 === 'e') + dugme(S, 300, 272, 'No', 'k3=h', p.k3 === 'h') + dugme(S, 112, 506, 'Sí', 'k4=e', p.k4 === 'e') + dugme(S, 310, 510, 'No', 'k4=h', p.k4 === 'h') + dugme(S, 180, 684, 'Reiniciar', 'bas=1', false, 80);
        }
        return s;
      }
    }, {
      sabit: true, vb: (dar) => (dar ? [360, 236] : [640, 128]),
      ciz: (S, t, p) => {                                     // sonuçta cihazın ve odadaki donanımın görünümü
        const r = elSonuc(p), icd = p.k1 === 'e' && (p.k2 === 'icd' || p.k2 === 'crt'), ust = r === 'E2', prog = ['E4', 'E5'].includes(r), as = ust || prog;
        const W = S.w; let s = kablo('M74 34C100 14 130 34 156 22', 3.4) + pil(S, 56, 62, 1.15) + halka(S, ust ? 56 : 176, ust ? 64 : 66, ust ? 1.05 : 0.95, ust ? 0.93 : 1);
        s += S.t(56, 118, ust ? 'imán colocado' : 'generador', { a: 'middle', c: 'k' }) + (ust ? '' : S.t(176, 118, r === 'E1' ? 'imán en el quirófano' : 'imán preparado', { a: 'middle', c: 'k' }));
        if (icd) s += simsek(116, 78, 0.95, 'var(--crit)', true);
        const x = S.dar ? 0 : 250, y = S.dar ? 130 : 4, w = S.dar ? W : 250, X = (a) => x + 12 + ((w - 24) * a) / 5;
        const ts = dizi(0.3, as ? 0.62 : 0.8, 5), pc = as ? ts : r === 'E1' || r === 'E3' || r === 'EH' ? [] : ts;
        s += ekran(x, y, w, 100) + iz(S, topla(ts.map((z) => ({ t: z, d: pc.length && r !== 'E5' ? 'genis' : 'dar' }))), 5, x + 12, x + w - 12, y + 70, 34, R.ekg) + spikeler(pc, X, y + 40, y + 78)
          + yz(x + 12, y + 24, !r ? 'Elija una ruta' : as ? 'Estimulación asíncrona' : r === 'EI' ? 'Sin descargas. ¿Dependiente?' : 'Dispositivo en su modo', R.yazi);
        if (!S.dar) s += ped(S, 544, 50, 44, 58) + ped(S, 600, 50, 44, 58) + S.t(572, 118, 'parches externos listos', { a: 'middle', c: 'k' });
        else s += ped(S, 276, 60, 40, 54) + ped(S, 324, 60, 40, 54) + S.t(300, 118, 'parches externos', { a: 'middle', c: 'k' });
        return s;
      }
    }],
    metin: (p) => ({
      '': `Toque los botones de las ramas. Los recuadros de borde rojo indican lo que hay que hacer; los de borde verde, que no hace falta ninguna acción adicional. ${K('1280')}`,
      E1: `<b>Sin IEM por encima del ombligo.</b> Si se usa electrobisturí monopolar, la placa de retorno también debe estar por debajo del ombligo; el imán está en el quirófano. ${K('1278')} ${K('1280')}`,
      E2: `<b>Paciente dependiente del marcapasos.</b> Si se elige el imán, debe conocerse su función y su frecuencia ha de ser adecuada para el paciente. ${K('1280')}`,
      E3: `<b>Paciente no dependiente del marcapasos.</b> Si la fuente está a menos de 15 cm del generador, considere el imán o la programación; tenga el imán preparado. ${K('1280')}`,
      EI: `<b>Primero detenga el tratamiento de las taquiarritmias con el imán o con el programador.</b> Ahora indique si el paciente depende del marcapasos. ${K('1280')}`,
      EH: `<b>Tratamiento de las taquiarritmias desactivado, modo de estimulación igual.</b> Reactive el tratamiento de las taquiarritmias tras la cirugía. ${K('1280–1281')}`,
      E4: `<b>El imán no basta.</b> El imán no hace asíncrono el marcapasos del DAI; se programa el dispositivo. ${K('1279–1280')}`,
      E5: `<b>Se programa la TRC.</b> En la TRC-D, desactive también el tratamiento de las taquiarritmias. El imán no pasa la TRC-D a modo asíncrono. ${K('1280')}`
    })[elSonuc(p)]
  });

  /* ================= 7. spike ve nabız ================= */
  const NT = 6, NP = 60 / 70;
  VIZ.kl38a_nabiz = (el) => sahne(el, {
    baslik: 'Comparación de la frecuencia de estimulación con la frecuencia de pulso', hareket: true, sure: NT,
    sec: [{ id: 'd', ad: 'Estado', liste: [{ d: 'var', ad: 'Captura presente' }, { d: 'kayip', ad: 'Pérdida de captura' }, { d: 'cift', ad: 'Doble recuento' }, { d: 'koter', ad: 'Bisturí' }] }],
    paneller: [{
      vb: (dar) => (dar ? [360, 330] : [640, 300]),
      ciz: (S, t, p) => {
        const W = S.w, H = S.h, sag = S.dar ? 0 : 116, x1 = 18, x2 = W - 18 - sag, X = (a) => x1 + ((x2 - x1) * a) / NT;
        const ye = S.dar ? 140 : 118, yn = S.dar ? 284 : 254, sp = dizi(0.3, NP, NT - 0.1), tut = p.d === 'kayip' ? sp.filter((z, i) => ![2, 4, 5].includes(i)) : sp, KO = [1.5, 4.6];
        let s = ekran(0, 0, W, H);
        if (p.d === 'koter') s += bant(X(KO[0]), X(KO[1]), ye - 64, ye + 30, R.koter) + yz((X(KO[0]) + X(KO[1])) / 2, ye - 50, 'Bisturí', R.koter, { a: 'middle' });
        s += sakla(`nab-${p.d}-${W}`, () => {
          const e = topla(tut.map((z) => ({ t: z, d: 'genis' }))), n = topla(tut.map((z) => ({ t: z, d: 'nabiz' })));
          let r = iz(S, (z) => e(z) + (p.d === 'koter' && z > KO[0] && z < KO[1] ? 0.75 * gurultu(z) : 0), NT, x1, x2, ye, 50, R.ekg) + iz(S, n, NT, x1, x2, yn, 58, R.nabiz, 2.6);
          r += spikeler(p.d === 'koter' ? sp.filter((z) => z < KO[0] || z > KO[1]) : sp, X, ye - 40, ye + 10);
          if (p.d === 'kayip') [2, 4, 5].forEach((i) => { r += yz(X(sp[i]) + 3, ye + 30, 'Sin QRS', R.sok, { a: 'middle', b: S.dar ? 22 : 12 }).replace('Sin QRS', S.dar ? '×' : 'Sin QRS'); });
          if (p.d === 'cift') sp.forEach((z) => { r += `<circle cx="${f(X(z))}" cy="${ye + 26}" r="4.5" style="fill:${R.spike}"/><circle cx="${f(X(z + 0.16))}" cy="${ye + 26}" r="4.5" style="fill:${R.ekg}"/>`; });
          return r;
        });
        s += imlec(X(t), ye - 46, ye + 34) + imlec(X(t), yn - 66, yn + 12);
        const ekg = { var: '70', kayip: String(sp.length * 60 / NT), cift: '140', koter: '?' }[p.d], nb = p.d === 'kayip' ? `${tut.length * 60 / NT} ↓` : '70', say = (x, y, v, c, ad, a) => `<text x="${x}" y="${y}" text-anchor="${a}" style="font:800 40px var(--f-mono);fill:${c}">${v}</text>`;
        const atti = tut.some((z) => { const d = t - z - 0.22; return d > 0 && d < 0.18; });
        s += yz(x1, S.dar ? 38 : 28, p.d === 'kayip' ? 'Espículas /min' : S.dar ? 'ECG /min' : 'ECG', R.ekg, { b: 15 }) + yz(x1, yn - (S.dar ? 78 : 76), S.dar ? 'Pulso /min' : 'Onda de pulso (pletismografía)', R.nabiz, { b: 15 });
        if (S.dar) s += say(x2, 48, ekg, p.d === 'cift' || p.d === 'koter' ? R.sok : R.ekg, '', 'end') + say(x2, yn - 70, nb, p.d === 'kayip' ? R.sok : R.nabiz, '', 'end');
        else s += `<path d="M${x2 + 10} 14V${H - 14}" style="stroke:#33505c;stroke-width:1.4"/>` + say(W - 22, ye - 4, ekg, p.d === 'cift' || p.d === 'koter' ? R.sok : R.ekg, '', 'end') + yz(W - 22, ye + 18, p.d === 'kayip' ? 'Espículas /min' : 'ECG /min', R.soluk, { a: 'end' }) + say(W - 22, yn - 18, nb, p.d === 'kayip' ? R.sok : R.nabiz, '', 'end') + yz(W - 22, yn + 4, 'Pulso /min', R.soluk, { a: 'end' });
        if (p.d === 'cift') s += yz(S.dar ? x1 : x1 + 44, S.dar ? 62 : 28, 'dos puntos = dos recuentos', R.soluk, { k: 1 });
        if (atti) s += yer(S.dar ? 118 : W - 106, S.dar ? yn - 82 : yn - 72, 0.8, yol('M0 7C-12 -2 -9 -12 -3 -11C-1 -11 0 -8 0 -7C0 -8 1 -11 3 -11C9 -12 12 -2 0 7Z', `fill:${R.nabiz}`));
        return s;
      }
    }],
    metin: (p) => ({
      var: `<b>La frecuencia de estimulación es igual a la frecuencia de pulso.</b> Cada espícula va seguida de un QRS ancho y de un pulso: hay captura y gasto cardiaco. ${K('1281')}`,
      kayip: `<b>Hay pulso en cuatro de siete estímulos.</b> Algunas espículas no van seguidas de QRS ni de pulso: pérdida de captura. ${K('1281')}`,
      cift: `<b>El monitor contó por separado la espícula y el QRS.</b> La frecuencia del ECG aparece duplicada; el oxímetro muestra la frecuencia correcta. ${K('1280')}`,
      koter: `<b>El ECG no se lee.</b> Vigile la captura con la pletismografía. ${K('1280–1281')}`
    })[p.d]
  });

  /* ================= 8. acil algoritma ================= */
  const seritKagit = (S, x, y, w, h, spike) => {
    let d = ''; for (let a = 0; a <= w; a += 10) d += `M${x + a} ${y}v${h}`; for (let b = 0; b <= h; b += 10) d += `M${x} ${y + b}h${w}`;
    const ts = dizi(0.3, 0.85, 3.3), X = (z) => x + (w * z) / 3.4;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" style="fill:#fff8f6;stroke:#c98f88;stroke-width:1.2"/><path d="${d}" style="stroke:#f0c9c3;stroke-width:.8;fill:none"/>`
      + iz(S, topla(ts.flatMap((z) => (spike ? [{ t: z, d: 'genis' }] : [{ t: z - 0.16, d: 'p' }, { t: z, d: 'dar' }]))), 3.4, x + 2, x + w - 2, y + h * 0.66, h * 0.46, '#1c2a31', 1.8) + (spike ? spikeler(ts, X, y + h * 0.14, y + h * 0.8, '#b3261e') : '');
  };
  VIZ.kl38a_acil = (el) => sahne(el, {
    baslik: 'Protocolo de DCIE en cirugía urgente con IEM esperable por encima del ombligo', ilk: { a: '', c: '' },
    tikla: (p, k, v) => { if (k === 'bas') { p.a = p.c = ''; } else if (k === 'a') { p.a = v; p.c = ''; } else { p.a = v[0]; p.c = v.slice(1); } },
    paneller: [{
      sabit: true, vb: (dar) => (dar ? [360, 700] : [640, 470]),
      ciz: (S, t, p) => {
        let s = ''; const e = p.a === 'e', h = p.a === 'h';
        const sutun = (x, y, w, id, icd, ust, r1, r2) => {        // bir son: jeneratör (± şimşek), mıknatıs üstünde ya da yanında, koter vuruşları
          const on = p.a + p.c === id, sol = p.a && (p.a !== id[0] || (p.c && !on)), tur = ust ? 'crit' : 'ok';
          let q = `<rect x="${x}" y="${y}" width="${w}" height="158" rx="12" style="fill:var(--${on ? tur + '-soft' : 'paper'});stroke:var(--${tur});stroke-width:${on ? 3 : 1.4}"/>`;
          q += kablo(`M${x + w / 2 - 12} ${y + 24}C${x + w / 2 + 14} ${y + 8} ${x + w - 30} ${y + 24} ${x + w - 6} ${y + 14}`, 3) + pil(S, x + w / 2 - 22, y + 48, 0.95);
          q += halka(S, ust ? x + w / 2 - 22 : x + w - 32, y + (ust ? 50 : 54), ust ? 0.9 : 0.8, ust ? 0.93 : 1);
          if (icd) q += simsek(x + w - 30, y + 54, 0.95, 'var(--crit)', true);
          q += S.t(x + w / 2, y + 104, r1, { a: 'middle', c: 'b k' }) + S.t(x + w / 2, y + 122, r2, { a: 'middle', c: 'k' });
          if (ust) [0, 1, 2].forEach((i) => { q += `<rect x="${x + w / 2 - 42 + i * 31}" y="${y + 136}" width="16" height="9" rx="2" style="fill:var(--warn)"/>`; });
          return `<g opacity="${sol ? 0.32 : 1}">${q}</g>`;
        };
        const ustBant = (x, y) => ekran(x, y, 118, 62) + iz(S, topla(dizi(0.1, 0.8, 4).map((z) => ({ t: z, d: 'nabiz' }))), 4, x + 10, x + 108, y + 48, 30, R.nabiz, 2);
        const pedler = (x, y) => ped(S, x, y, 40, 54) + ped(S, x + 50, y, 40, 54) + kablo(`M${x} ${y + 27}C${x} ${y + 44} ${x + 50} ${y + 44} ${x + 50} ${y + 27}`, 2.6);
        if (!S.dar) {
          s += ustBant(6, 4) + S.t(65, 84, 'onda de pulso', { a: 'middle', c: 'k' }) + pedler(548, 32) + S.t(573, 96, 'parches externos', { a: 'middle', c: 'k' });
          s += dal(S, [[232, 74], [160, 92]], e, h) + dal(S, [[408, 74], [480, 92]], h, e) + elmas(S, 320, 46, 340, 88, ['¿Paciente', 'dependiente?'], true, false);
          [[20, 'e', 'Espícula antes de la mayoría de los QRS'], [340, 'h', 'Ritmo propio suficiente']].forEach((q) => { const on = p.a === q[1]; s += `<g data-set="a=${q[1]}" role="button" tabindex="0" aria-pressed="${on}" aria-label="${q[2]}" opacity="${p.a && !on ? 0.4 : 1}">${seritKagit(S, q[0], 106, 280, 60, q[1] === 'e')}<rect x="${q[0] - 3}" y="103" width="286" height="66" rx="7" style="fill:none;stroke:var(--${on ? 'accent' : 'line'});stroke-width:${on ? 3.4 : 1.5}"/>${S.rozet(q[0] + 140, 186, q[2], { dolgu: on ? 'accent' : 'paper', yazi: on ? 'paper' : 'ink', w: 196 })}</g>`; });
          [['e', 'p', 80], ['e', 'i', 238], ['h', 'p', 400], ['h', 'i', 558]].forEach((q) => { const o1 = q[0] === 'e' ? 160 : 480, on = p.a + p.c === q[0] + q[1]; s += dal(S, [[o1, 200], [q[2], 222], [q[2], 264]], on, p.a && (p.a !== q[0] || (p.c && !on))) + dugme(S, q[2], 234, q[1] === 'p' ? 'Marcapasos' : 'DAI / TRC-D', `c=${q[0]}${q[1]}`, on, 104); });
          s += sutun(4, 266, 152, 'ep', false, true, 'Imán colocado', 'pulsos cortos') + sutun(162, 266, 152, 'ei', true, true, 'Imán: descarga suspendida', 'pulsos cortos') + sutun(324, 266, 152, 'hp', false, false, 'Imán preparado', 'si hace falta') + sutun(482, 266, 152, 'hi', true, true, 'Imán: descarga suspendida', 'pulsos cortos');
          s += `<rect x="4" y="434" width="540" height="32" rx="8" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:1.5"/>` + S.t(274, 455, 'Evaluar el dispositivo antes de retirar la telemetría', { a: 'middle', c: 'b k' }) + dugme(S, 592, 450, 'Reiniciar', 'bas=1', false, 76);
        } else {
          s += ustBant(4, 4) + S.t(132, 40, 'onda de pulso', { c: 'k' }) + pedler(272, 32) + S.t(297, 92, 'parches externos', { a: 'middle', c: 'k' });
          s += elmas(S, 130, 124, 252, 92, ['¿Paciente', 'dependiente?'], true, false);
          [[4, 'e', 'Asumir dependencia'], [188, 'h', 'Ritmo propio suficiente']].forEach((q) => { const on = p.a === q[1]; s += `<g data-set="a=${q[1]}" role="button" tabindex="0" aria-pressed="${on}" aria-label="${q[2]}" opacity="${p.a && !on ? 0.4 : 1}">${seritKagit(S, q[0], 182, 168, 54, q[1] === 'e')}<rect x="${q[0] - 2}" y="180" width="172" height="58" rx="7" style="fill:none;stroke:var(--${on ? 'accent' : 'line'});stroke-width:${on ? 3.4 : 1.5}"/>${S.rozet(q[0] + 84, 254, q[2], { dolgu: on ? 'accent' : 'paper', yazi: on ? 'paper' : 'ink', w: 148 })}</g>`; });
          [['e', 'p', 88, 290], ['h', 'p', 272, 290], ['e', 'i', 88, 478], ['h', 'i', 272, 478]].forEach((q) => { const on = p.a + p.c === q[0] + q[1]; s += dugme(S, q[2], q[3], q[1] === 'p' ? 'Marcapasos' : 'DAI / TRC-D', `c=${q[0]}${q[1]}`, on, 112); });
          s += sutun(2, 306, 172, 'ep', false, true, 'Imán colocado', 'pulsos cortos') + sutun(186, 306, 172, 'hp', false, false, 'Imán preparado', 'si hace falta') + sutun(2, 494, 172, 'ei', true, true, 'Imán colocado', 'descarga suspendida, pulsos cortos') + sutun(186, 494, 172, 'hi', true, true, 'Imán colocado', 'descarga suspendida, pulsos cortos');
          s += `<rect x="2" y="660" width="262" height="38" rx="8" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:1.5"/>` + S.t(133, 676, ['Antes de retirar la telemetría', 'evaluar el dispositivo'], { a: 'middle', c: 'b k', lh: 16 }) + dugme(S, 314, 679, 'Reiniciar', 'bas=1', false, 78);
        }
        return s;
      }
    }],
    metin: (p) => ({
      ep: `<b>Dependiente, marcapasos:</b> imán sobre el generador, electrobisturí con pulsos cortos. En unos pocos marcapasos la función de imán está desactivada; vigile la onda de pulso. ${K('1281–1282')}`,
      ei: `<b>Dependiente, DAI/TRC-D:</b> el imán suspende la descarga y no hace asíncrona la estimulación; hasta que se programe el dispositivo, pulsos monopolares &lt;5 segundos. ${K('1281–1282')}`,
      hp: `<b>No dependiente, marcapasos:</b> si hiciera falta estimulación asíncrona, tenga el imán a mano. ${K('1281–1282')}`,
      hi: `<b>No dependiente, DAI/TRC-D:</b> el imán suspende la descarga; hasta que se programe el dispositivo, pulsos monopolares &lt;5 segundos. ${K('1281–1282')}`
    })[p.a + p.c] || (p.a ? `Ahora elija el tipo de dispositivo. ${K('1282')}` : `Elija la tira de ritmo y el tipo de dispositivo. La línea arterial o la pletismografía y los parches de estimulación/desfibrilación transcutáneas están preparados desde el principio. ${K('1282')}`)
  });

  /* ================= 9. enerji kaynakları ================= */
  const ALAN0 = [330, 440], yari = 88;
  const isinM = (p) => [ALAN0[0] + ((G.jen[0] - ALAN0[0]) * p.kay) / 10, ALAN0[1] + ((G.jen[1] - ALAN0[1]) * p.kay) / 10];
  const alanda = (p) => { const m = isinM(p); return Math.abs(m[0] - G.jen[0]) <= yari + 32 && Math.abs(m[1] - G.jen[1]) <= yari + 32; };
  const BOBREK = 'M6 -26C20 -26 24 -10 22 4C20 20 10 28 0 26C-10 24 -10 14 -5 8C-1 3 -1 -3 -5 -8C-10 -16 -6 -26 6 -26Z';
  VIZ.kl38a_enerji = (el) => sahne(el, {
    baslik: 'Distancia entre la fuente de energía y el dispositivo', iki: true, hareket: true, sure: 6, son: 3,
    sec: [
      { id: 'i', ad: 'Procedimiento', liste: [{ d: 'kv', ad: 'Cardioversión' }, { d: 'ab', ad: 'Ablación' }, { d: 'tas', ad: 'Litotricia' }, { d: 'rt', ad: 'Radioterapia' }] },
      { id: 'pd', ad: 'Disposición de parches', liste: [{ d: 'oa', ad: 'Parches anteroposteriores' }, { d: 'al', ad: 'Parches anterolaterales' }], goster: (p) => p.i === 'kv' },
      { id: 'dp', ad: 'Parche de retorno', liste: [{ d: 'uy', ad: 'Parche en muslo' }, { d: 'om', ad: 'Parche en hombro izq.' }], goster: (p) => p.i === 'ab' },
      { id: 'yr', ad: 'Ubicación del DCIE', liste: [{ d: 'go', ad: 'DCIE en el tórax' }, { d: 'ka', ad: 'DCIE en el abdomen' }], goster: (p) => p.i === 'tas' }
    ],
    param: [
      { id: 'uz', ad: 'Distancia parche anterior–generador', min: 2, max: 15, adim: 1, deger: 11, birim: 'cm', goster: (p) => p.i === 'kv' },
      { id: 'ta', ad: 'Distancia dispositivo–campo de tratamiento', min: 12, max: 30, adim: 1, deger: 22, birim: 'cm', goster: (p) => p.i === 'tas' && p.yr === 'go' },
      { id: 'kay', ad: 'Posición del campo de radiación (10 = sobre el generador)', min: 0, max: 10, adim: 1, deger: 2, goster: (p) => p.i === 'rt' }
    ],
    paneller: [
      { resim: true, vb: () => [360, 360], ciz: (S, t, p) => {
        const j = P(G.jen), k = P(G.kalp); let s = p.i === 'tas' && p.yr === 'ka'
          ? '<rect width="360" height="149" fill="white"/>' + S.t(180, 118, 'Región abdominal', { a: 'middle', c: 'b' })
          : yedek(S);
        if (p.i === 'kv') {
          const iyi = p.pd === 'oa' && p.uz > 8, a = p.pd === 'oa' ? uzakta(p.uz, [G.kalp[0] - 20, G.kalp[1] + 40]) : uzakta(p.uz, [300, 250]), b = P(p.pd === 'oa' ? [G.kalp[0] + 50, G.kalp[1] - 10] : [G.jen[0] + 70, G.jen[1] + 250]);
          s += cember(j, 8 * CM, iyi ? 'var(--ok)' : 'var(--crit)', true) + S.rozet(j[0] + 46, j[1] + 42, '8 cm', { dolgu: 'paper', renk: iyi ? 'ok' : 'crit' });
          s += ped(S, b[0], b[1], 34, 46, p.pd === 'oa') + ped(S, a[0], a[1], 34, 46);
          if (p.pd === 'al') s += demet(a, b, t, 'var(--warn)', 5, 0.22); else s += S.rozet(b[0] + 62, b[1] + 34, 'parche posterior', { dolgu: 'paper', renk: 'line' });
          s += S.cizgi([j, a], { renk: iyi ? 'ok' : 'crit', w: 2, kesik: true }) + S.rozet(a[0] - 50, a[1], p.uz + ' cm', { dolgu: 'paper', renk: iyi ? 'ok' : 'crit' });
        } else if (p.i === 'ab') {
          const pl = P(p.dp === 'uy' ? G.uyluk : G.omuz), uc = [k[0] - 4, k[1] + 12], kas = P([600, 790]);
          s += kablo(`M${f(kas[0])} ${f(kas[1])}C${f(kas[0] - 24)} ${f(kas[1] - 40)} ${f(k[0] - 16)} ${f(k[1] + 90)} ${f(uc[0])} ${f(uc[1])}`, 3) + ped(S, pl[0], pl[1], 34, 32) + demet(uc, pl, t, p.dp === 'uy' ? 'var(--ok)' : 'var(--crit)', 5, 0.14);
          s += `<circle cx="${f(uc[0])}" cy="${f(uc[1])}" r="${f(5 + Math.sin(t * 8))}" style="fill:#ffd84d;stroke:var(--warn);stroke-width:1.6"/>` + S.rozet(uc[0] - 66, uc[1] + 6, 'Punta del catéter', { dolgu: 'paper', renk: 'line', w: 92 }) + S.rozet(p.dp === 'uy' ? pl[0] - 60 : pl[0] + 2, p.dp === 'uy' ? pl[1] : pl[1] + 38, 'Parche de retorno', { dolgu: 'paper', renk: 'line', w: 88 });
          if (p.dp === 'om') s += halo(t);
        } else if (p.i === 'tas') {
          const kar = p.yr === 'ka', h = kar ? P([625, 520]) : uzakta(p.ta, [622, 620]), cz = kar ? P([600, 604]) : j, kotu = kar || p.ta < 15;
          if (!kar) s += cember(j, 15 * CM, kotu ? 'var(--crit)' : 'var(--ok)', true) + S.rozet(j[0] + 62, j[1] + 15 * CM - 18, '15 cm', { dolgu: 'paper', renk: kotu ? 'crit' : 'ok' });
          s += yer(h[0], h[1], 0.85, yol(BOBREK, `fill:url(#${S.u}bob);stroke:#5d251f;stroke-width:1.4`)) + `<circle cx="${f(h[0] + 3)}" cy="${f(h[1])}" r="3.4" style="fill:#f5e3a1;stroke:#7a5b12;stroke-width:1"/>`;
          if (kar) s += pil(S, cz[0], cz[1], 0.5);
          s += yol(`M${f(h[0] + 3)} ${f(h[1])}L346 ${f(h[1] - 30)}L346 ${f(h[1] + 30)}Z`, 'fill:var(--accent);opacity:.14');
          for (let i = 0; i < 4; i++) { const v = ((RM ? 0.2 : t * 0.7) + i / 4) % 1, x = 344 - (341 - h[0]) * v, r = 30 * (1 - v); s += yol(`M${f(x)} ${f(h[1] - r)}Q${f(x - 9 * (1 - v))} ${f(h[1])} ${f(x)} ${f(h[1] + r)}`, 'fill:none;stroke:var(--accent);stroke-width:2.4'); }
          s += kar ? S.rozet(cz[0] - 72, cz[1], 'DCIE en el abdomen', { dolgu: 'crit-soft', renk: 'crit', w: 104 }) : S.cizgi([j, h], { renk: kotu ? 'crit' : 'ok', w: 2, kesik: true }) + S.rozet(h[0] - 48, h[1], p.ta + ' cm', { dolgu: 'paper', renk: kotu ? 'crit' : 'ok' });
        } else {
          const m = P(isinM(p)), y = yari * o, ic = alanda(p), c = ic ? 'crit' : 'accent';
          s += `<rect x="${f(m[0] - y)}" y="${f(m[1] - y)}" width="${f(2 * y)}" height="${f(2 * y)}" style="fill:var(--${c});fill-opacity:${f(0.28 + (RM ? 0 : 0.1 * Math.sin(t * 5)))};stroke:var(--${c});stroke-width:2.4"/>` + yol(`M${f(m[0])} ${f(m[1] - y - 8)}V${f(m[1] + y + 8)}M${f(m[0] - y - 8)} ${f(m[1])}H${f(m[0] + y + 8)}`, `stroke:var(--${c});stroke-width:1.2;fill:none`) + S.rozet(m[0], m[1] + y + 20, 'Campo de radiación', { dolgu: 'paper', renk: c, w: 82 });
          if (ic) s += halo(t);
        }
        return s;
      } },
      { vb: () => [320, 270], ciz: (S, t, p) => {
        let s = '';
        if (p.i === 'kv') {                                       // göğsün yatay kesiti: ön üstte, hastanın solu sağda
          const al = p.pd === 'al', iyi = !al && p.uz > 8, c = iyi ? 'var(--ok)' : 'var(--crit)';
          s += yol('M160 38C236 34 300 72 302 130C304 190 244 224 160 218C76 224 16 190 18 130C20 72 84 34 160 38Z', 'fill:#e9b996;stroke:#a8704a;stroke-width:1.6') + yol('M160 54C226 50 284 82 286 130C286 178 234 206 160 200C86 206 34 178 34 130C36 82 94 50 160 54Z', 'fill:#c8776c;stroke:#9c5148;stroke-width:1');
          s += yol('M134 74C92 66 50 96 48 132C48 168 88 190 130 184C142 160 128 130 138 108Z', 'fill:#e9c9c8;stroke:#b98784;stroke-width:1.2') + yol('M186 76C228 68 270 98 272 132C272 166 232 190 188 184C184 172 222 160 220 130C218 104 196 100 186 76Z', 'fill:#e9c9c8;stroke:#b98784;stroke-width:1.2');
          [[86, 96], [72, 138], [96, 162], [246, 106], [252, 148], [226, 170]].forEach((q) => { s += yol(`M${q[0]} ${q[1]}q9 -7 18 0m-8 -3q2 9 8 14`, 'fill:none;stroke:#c79391;stroke-width:1.6'); });
          s += `<rect x="142" y="50" width="36" height="11" rx="5" style="fill:#f3ead8;stroke:#b7a684"/>` + yol('M142 178C142 168 178 168 178 178C180 192 170 198 160 198C150 198 140 192 142 178ZM160 198V212M144 190L128 200M176 190L192 200', 'fill:#f3ead8;stroke:#b7a684;stroke-width:4') + `<circle cx="188" cy="168" r="9" style="fill:#d9534a;stroke:#8c3835"/>`;
          s += yol('M146 92C168 72 208 92 218 124C222 146 202 156 184 148C164 140 132 116 146 92Z', `fill:url(#${S.u}kas);stroke:#7a2f2c;stroke-width:1.5`) + yol('M154 96C164 88 178 94 182 104C174 112 158 108 154 96Z', `fill:url(#${S.u}sag)`) + yol('M186 112C198 110 208 122 208 136C198 142 184 130 186 112Z', `fill:url(#${S.u}sol)`);
          const a = al ? [108, 40] : [168, 32], b = al ? [305, 140] : [216, 216];
          s += demet(a, b, t, al ? 'var(--warn)' : '#1b6fb0', 5, al ? 0.2 : 0.13);
          const pd = (q, r) => `<g transform="translate(${q[0]} ${q[1]}) rotate(${r})"><rect x="-26" y="-5" width="52" height="10" rx="4" style="fill:#f4f6f7;stroke:#5c6870;stroke-width:1.5"/></g>`;
          s += pd(a, al ? -8 : 0) + pd(b, al ? 88 : -8) + `<g transform="translate(236 56) rotate(20)"><rect x="-22" y="-5" width="44" height="11" rx="5" style="fill:url(#${S.u}metal);stroke:${c};stroke-width:2"/></g>`;
          s += S.t(160, 16, 'anterior', { a: 'middle', c: 'k' }) + S.t(al ? 160 : 130, 240, 'posterior', { a: 'middle', c: 'k' }) + S.t(160, 262, al ? 'Corriente de delante al lado' : 'Corriente de delante hacia atrás', { a: 'middle', c: 'b k' }) + S.t(264, 42, 'generador', { c: 'k', a: 'middle' });
        } else if (p.i === 'ab') {
          const kotu = p.dp === 'om';
          s += `<g transform="translate(54 8) scale(1.05)">${kalp(S, 0, 0, kablo(RAK) + kablo(RVK) + kablo('M46 212C46 180 44 150 50 138C62 130 68 138 80 148', 3.6))}<circle cx="80" cy="148" r="${f(6 + 2 * Math.sin(t * 8))}" style="fill:#ffd84d;stroke:#a85f00;stroke-width:1.6"/>${(kotu ? [[80, 148, 160, 30], [80, 148, 120, 8], [80, 148, 190, 70]] : [[80, 148, 70, 224], [80, 148, 100, 228], [80, 148, 34, 228]]).map((q) => [0, 1, 2].map((i) => { const v = ((RM ? 0.2 : t * 0.5) + i / 3) % 1; return `<circle cx="${f(q[0] + (q[2] - q[0]) * v)}" cy="${f(q[1] + (q[3] - q[1]) * v)}" r="3.6" style="fill:${kotu ? 'var(--crit)' : 'var(--ok)'};stroke:#fff;stroke-width:1"/>`; }).join('') + yol(`M${q[0]} ${q[1]}L${q[2]} ${q[3]}`, `stroke:${kotu ? 'var(--crit)' : 'var(--ok)'};stroke-width:1.6;opacity:.6;fill:none`)).join('')}</g>`;
          s += S.t(160, 264, kotu ? 'La corriente va hacia los electrodos y el dispositivo' : 'La corriente se aleja del dispositivo', { a: 'middle', c: 'b k' });
        } else if (p.i === 'tas') {                               // böbrek kesiti: odakta taşın parçalanması
          const kr = RM ? 1 : Math.min(1, t / 4.5);
          s += yer(130, 126, 3.9, yol(BOBREK, `fill:url(#${S.u}bob);stroke:#5d251f;stroke-width:.5`) + yol('M6 -21C15 -20 19 -8 17 4C15 16 8 22 1 21C-4 20 -5 14 -1 9C4 3 4 -4 -1 -9C-5 -15 -2 -22 6 -21Z', 'fill:#b8635a')
            + [[8, -16], [13, -8], [14, 2], [11, 11], [4, 17]].map((q) => `<circle cx="${q[0]}" cy="${q[1]}" r="3.2" style="fill:#8c3d36"/>`).join('') + yol('M8 -9C10 -4 10 3 7 8C3 12 -3 9 -6 12L-12 26L-9 27L-3 16C3 12 8 12 10 4C12 -4 10 -8 8 -9Z', 'fill:#ecd6a4;stroke:#b58f4a;stroke-width:.4'));
          const tp = [166, 126];
          [[0, 0], [-1, -0.8], [1, -0.7], [-0.9, 0.9], [0.9, 0.8], [0.1, 1.5], [0.1, -1.4]].forEach((q, i) => { const a = kr * 12; s += yol(`M${f(tp[0] + q[0] * a - 5)} ${f(tp[1] + q[1] * a + 3)}l4 -8l6 3l1 7l-6 3Z`, `fill:#f7e7a9;stroke:#7a5b12;stroke-width:1.2;opacity:${i ? 1 : 1 - kr * 0.3}`); });
          if (kr < 0.15) s += yol('M152 120L162 108L176 110L182 124L174 140L158 140Z', 'fill:#f0d98c;stroke:#7a5b12;stroke-width:1.6');
          for (let i = 0; i < 5; i++) { const v = ((RM ? 0.15 : t * 0.7) + i / 5) % 1, x = 312 - (312 - 178) * v, r = 74 * (1 - v) + 6; s += yol(`M${f(x)} ${f(126 - r)}Q${f(x - 22 * (1 - v) - 4)} 126 ${f(x)} ${f(126 + r)}`, 'fill:none;stroke:var(--accent);stroke-width:3;opacity:.8'); }
          s += S.t(160, 262, 'El cálculo se fragmenta en el foco', { a: 'middle', c: 'b k' });
        } else {                                                  // birikmiş doz göstergesi
          const ic = alanda(p), v = ic ? (RM ? 1 : Math.min(1, t / 4.5)) : 0.06, H = 170, y0 = 214, c = v >= 0.7 ? 'crit' : ic ? 'warn' : 'ok', ys = y0 - H * 0.7;
          s += `<rect x="60" y="${y0 - H - 8}" width="46" height="${H + 8}" rx="10" style="fill:var(--paper);stroke:var(--ink);stroke-width:2"/><rect x="64" y="${f(y0 - H * v - 2)}" width="38" height="${f(H * v)}" rx="7" style="fill:var(--${c})"/>`;
          for (let i = 0; i <= 7; i++) s += yol(`M${106} ${f(y0 - i * H * 0.14)}h${i === 5 ? 18 : 8}`, 'stroke:var(--ink);stroke-width:1.5');
          s += S.cizgi([[50, ys], [132, ys]], { renk: 'crit', w: 3 }) + S.t(138, ys + 5, '5 Gy', { c: 'b', renk: 'crit' }) + S.t(128, y0 + 2, '0', { c: 'k' }) + S.t(83, 240, 'dosis acumulada', { a: 'middle', c: 'k' });
          s += pil(S, 232, 148, 1.45) + (ic ? [0, 1, 2, 3].map((i) => { const q = ((RM ? 0.5 : t * 0.9) + i / 4) % 1; return yol(`M${196 + i * 24} ${f(8 + q * 60)}v22`, 'stroke:var(--crit);stroke-width:3;fill:none'); }).join('') + (v >= 0.7 ? yol('M214 140l12 14l-8 8l16 18', 'fill:none;stroke:#b3261e;stroke-width:3.4') : '') : '');
          s += S.t(160, 262, ic ? 'El haz puede dañar el circuito' : 'Dispositivo fuera del campo', { a: 'middle', c: 'b k' });
        }
        return s;
      } }
    ],
    metin: (p) => {
      if (p.i === 'kv') return p.pd === 'al' ? `<b>Parches anterolaterales:</b> se han descrito pérdida de captura y reinicio en electrodos unipolares antiguos. ${K('1282')}` : p.uz > 8 ? `<b>Disposición del estudio.</b> Con parches anteroposteriores y el parche anterior a &gt;8 cm del generador no se observó ningún fallo en 44 pacientes. ${K('1282')}` : `<b>No se cumplió la distancia del estudio.</b> El parche anterior estaba a &gt;8 cm del generador. ${K('1282')}`;
      if (p.i === 'ab') return (p.dp === 'uy' ? '<b>La corriente está lejos del dispositivo.</b> ' : '<b>La corriente pasa junto al generador y los electrodos.</b> ') + `Mantenga el trayecto desde la punta del catéter hasta el parche de retorno lejos del dispositivo; que el catéter no toque el electrodo. ${K('1282')}`;
      if (p.i === 'tas') return p.yr === 'ka' ? `<b>DCIE en el abdomen:</b> según la guía canadiense, la litotricia está contraindicada. ${K('1282–1283')}` : `<b>${p.ta < 15 ? 'Demasiado cerca.' : 'Distancia suficiente.'}</b> La guía canadiense exige 15 cm entre el dispositivo y el campo de tratamiento. ${K('1282–1283')}`;
      return alanda(p) ? `<b>Dispositivo en el campo de radiación.</b> El haz terapéutico puede dañar directamente el circuito; si hace falta, el generador se traslada antes mediante cirugía. ${K('1283')}` : `<b>Dispositivo fuera del campo.</b> La dosis acumulada se mantiene por debajo de 5 Gy. ${K('1283')}`;
    }
  });

  /* ================= 10. Micra ve S-ICD (resim 2) ================= */
  const YN = { resim: '../img/klinik/38a-micra-sicd.webp', en: 1024, boy: 683 };
  VIZ.kl38a_yeni = (el) => window.SEKIL.cizim(el, {
    baslik: 'Marcapasos sin electrodos y DAI subcutáneo',
    giris: `En uno el imán no sirve de nada; en el otro hay que colocarlo en el sitio correcto. Toque los números. ${K('1284')}`,
    gorunumler: [
      { ...YN, ad: 'Micra', kirp: [0, 0, 512, 683], noktalar: [
        { x: 305, y: 247, ad: 'Marcapasos sin electrodos', metin: `Marcapasos monocameral sin electrodos en el ventrículo derecho; no tiene sensor de imán. ${K('1284')}` },
        { x: 144, y: 594, ad: 'Vena femoral', metin: `Es la vía de inserción. ${K('1284')}` },
        { x: 242, y: 173, ad: 'Aurícula derecha', metin: `Aquí no hay electrodo: el dispositivo es monocameral y está solo en el ventrículo derecho. ${K('1284')}` }] },
      { ...YN, ad: 'DAI-S', kirp: [512, 0, 512, 683], noktalar: [
        { x: 884, y: 361, ad: 'Generador', metin: `En el sexto espacio intercostal, entre las líneas axilares anterior y media. El imán se coloca aquí y se desplaza hasta oír el pitido. ${K('1284')}` },
        { x: 692, y: 359, ad: 'Apófisis xifoides', metin: `El electrodo se tuneliza en sentido medial desde la bolsa hasta aquí. ${K('1284')}` },
        { x: 710, y: 235, ad: 'Electrodo paraesternal izq.', metin: `Se extiende hacia arriba bajo la piel a lo largo del borde izquierdo del esternón; está fuera de la caja torácica. ${K('1284')}` }] }
    ]
  });
})();
