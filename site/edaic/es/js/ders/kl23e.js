(function () {
  'use strict';
  const VIZ = window.VIZ;
  const O = KL23E_OKUMA;
  const orta = {a:'middle', c:'b'};
  const kucuk = {a:'middle', c:'k'};
  const nokta = (x,y,ad,metin) => ({x,y,ad,metin});
  const resim = (el, baslik, dosya, boy, noktalar, giris) => SEKIL.cizim(el,{
    baslik, giris, gorunumler:[{ad:baslik, resim:dosya, en:1024, boy, noktalar}]
  });

  /* ---------- ortak çizim yardımcıları ---------- */
  const P = (S, d, o = {}) => `<path d="${d}" style="fill:${S.renk(o.f || 'none')};fill-opacity:${o.fo ?? 1};stroke:${S.renk(o.s || 'none')};stroke-width:${o.w || 1.6};stroke-opacity:${o.so ?? 1};stroke-linejoin:round;stroke-linecap:round${o.k ? ';stroke-dasharray:' + o.k : ''}"/>`;
  const E = (S, x, y, rx, ry, o = {}) => `<ellipse cx="${S.f(x)}" cy="${S.f(y)}" rx="${S.f(rx)}" ry="${S.f(ry)}"${o.r ? ` transform="rotate(${o.r} ${S.f(x)} ${S.f(y)})"` : ''} style="fill:${S.renk(o.f || 'none')};fill-opacity:${o.fo ?? 1};stroke:${S.renk(o.s || 'none')};stroke-width:${o.w || 1.6};stroke-opacity:${o.so ?? 1}${o.k ? ';stroke-dasharray:' + o.k : ''}"/>`;
  const kas = (S, x, y, rx, ry, r, fo = .75) => E(S, x, y, rx, ry, {r, f:'crit-soft', fo, s:'crit', so:.55, w:1.4});
  const kemik = (S, d) => P(S, d, {f:'paper', s:'muted', w:2.2});
  const sinir = (S, x, y, r) => E(S, x, y, r, r * .8, {f:'warn', fo:.85, s:'warn', w:1.4}) +
    E(S, x - r * .3, y - r * .15, r * .28, r * .25, {f:'paper', fo:.6}) + E(S, x + r * .32, y + r * .2, r * .25, r * .22, {f:'paper', fo:.6});
  const igne = (S, x0, y0, x1, y1, uzat = 34) => {
    const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
    const hx = x0 - ux * uzat, hy = y0 - uy * uzat;
    return P(S, `M${S.f(hx)} ${S.f(hy)} L${S.f(x1)} ${S.f(y1)}`, {s:'ink', w:2.4}) +
      P(S, `M${S.f(hx - ux * 16)} ${S.f(hy - uy * 16)} L${S.f(hx)} ${S.f(hy)}`, {s:'muted', w:7});
  };
  const yumusak = u => u < 0 ? 0 : u > 1 ? 1 : u * u * (3 - 2 * u);
  const evre = (t, a, b) => yumusak((t - a) / (b - a));
  const kayma = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];

  /* ---------- 1) Obturator dalları (resim) ---------- */
  VIZ.kl23e_dallar = el => resim(el,'Capas musculares de la cara medial del muslo','../img/klinik/23e-dallar.webp',525,[
    nokta(510,83,'Aductor largo','El borde profundo del aductor largo, que es superficial, es la primera referencia para buscar la rama anterior. [[K7 s. 1919]]'),
    nokta(425,173,'Rama anterior',O.dallar[0]),
    nokta(504,230,'Aductor corto','El aductor corto queda entre las dos ramas. [[K7 s. 1919]]'),
    nokta(633,284,'Rama posterior',O.dallar[1]),
    nokta(495,398,'Aductor mayor','La rama posterior se busca en la cara del aductor mayor que mira al aductor corto. [[K7 s. 1919]]')
  ],'En el corte muscular esquemático, localice las dos ramas finas. [[K7 s. 1919]]');

  /* ---------- 2) Yan yatış (resim) ---------- */
  VIZ.kl23e_durus = el => resim(el,'Decúbito lateral en el abordaje posterior','../img/klinik/23e-durus.webp',512,[
    nokta(470,248,'Decúbito lateral',O.durus[0]),
    nokta(498,101,'Lado superior',O.durus[1])
  ],'Decúbito lateral para el abordaje con referencias superficiales. [[K7 s. 1921]]');

  /* ---------- 3) Yüzey işaretleri + parasagittal kesitte iğne (Şekil 46–52) ---------- */
  // Panel A: arkadan lomber omurga ve pelvis kemikleri. Panel B: giriş hattında parasagittal kesit.
  // Ölçek: B panelinde 25 px ≈ 1 cm; ilk kemik teması y=100, +3 cm sınırı y=175.
  function arkadan(S, i, t) {
    const m = 150, sp = [50,80,110,140,170], psis = 52, giris = m + psis * 2 / 3;
    let s = '';
    for (const k of [-1, 1]) {
      s += kemik(S, `M${m+k*38} 196 C${m+k*46} 156 ${m+k*80} 134 ${m+k*108} 138 C${m+k*134} 142 ${m+k*150} 160 ${m+k*146} 180 C${m+k*140} 204 ${m+k*122} 222 ${m+k*116} 252 C${m+k*104} 254 ${m+k*96} 250 ${m+k*92} 244 C${m+k*84} 226 ${m+k*66} 214 ${m+k*50} 222 L${m+k*32} 226 Z`)
        + P(S, `M${m+k*116} 252 C${m+k*120} 262 ${m+k*112} 272 ${m+k*100} 268`, {s:'muted', w:2});
    }
    s += kemik(S, `M${m-38} 184 Q${m} 177 ${m+38} 184 L${m+15} 256 Q${m} 266 ${m-15} 256 Z`);
    sp.forEach((y, k) => {
      const tp = [24, 28, 32, 30, 24][k];
      s += P(S, `M${m-14} ${y-4} h-${tp} q-5 4 0 8 h${tp} M${m+14} ${y-4} h${tp} q5 4 0 8 h-${tp}`, {f:'paper', s:'muted', w:1.4, so:.6})
        + kemik(S, `M${m-9} ${y-11} h18 q4 0 4 5 v12 q0 5 -4 5 h-18 q-4 0 -4 -5 v-12 q0 -5 4 -5 Z`)
        + S.t(m - 64, y + 5, 'L' + (k + 1), {a:'end', c:'k m'});
    });
    for (const k of [-1, 1]) s += S.daire(m + k * psis, 200, 5, {dolgu:k > 0 ? 'clin' : 'paper', renk:'clin'});
    s += S.cizgi([ [m,30],[m,270] ], {renk:'basic', w:3}) + S.t(m, 24, 'Línea media', kucuk)
      + S.cizgi([ [8,140],[70,140] ], {renk:'clin', w:3}) + S.cizgi([ [90,140],[292,140] ], {renk:'clin', w:3}) + S.t(296, 127, 'Línea intercrestal ≈ L4', {a:'end', c:'k b', renk:'clin'});
    if (i >= 1) {
      s += S.cizgi([ [m+psis,200],[m+psis,36] ], {renk:'clin', w:2, kesik:true}) + S.t(m + psis + 8, 218, 'EIPS', {c:'k b', renk:'clin'});
      for (const k of [1, 2]) s += S.cizgi([ [m+psis*k/3,133],[m+psis*k/3,147] ], {renk:'ink', w:1.6});
            const r = 7 + (RM ? 0 : 4 * (1 + Math.sin(t * 4)) / 2);
      s += S.daire(giris, 140, r, {dolgu:'accent-soft', renk:'accent', w:1.4}) + S.daire(giris, 140, 5, {dolgu:'accent', renk:'paper', w:1.5})
        + S.t(giris + 12, 163, 'Entrada', {c:'k b'});
    }
    return s + S.t(150, 292, 'Vista posterior · referencias óseas', {a:'middle', c:'k m'});
  }
  const RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function kesit(S, i, t) {
    const gx = 170, cilt = 34;
    let s = P(S, `M0 ${cilt} L300 ${cilt} L300 100 L0 100 Z`, {f:'crit-soft', fo:.45});
    for (let x = -40; x < 300; x += 22) s += P(S, `M${x} ${cilt+6} l40 56`, {s:'crit', so:.22, w:1});
    s += P(S, `M0 ${cilt} Q75 ${cilt-4} 150 ${cilt} T300 ${cilt}`, {s:'ink', w:2});
    s += P(S, 'M0 120 Q150 112 300 120 L300 210 Q150 216 0 210 Z', {f:'crit-soft', fo:.8, s:'crit', so:.5});
    for (let y = 132; y < 206; y += 12) s += P(S, `M4 ${y} Q150 ${y-6} 296 ${y}`, {s:'crit', so:.22, w:1});
    s += P(S, 'M0 210 Q150 216 300 210 L300 250 L0 250 Z', {f:'warn-soft', fo:.55});
    s += S.t(150, 240, 'Delante del psoas · retroperitoneo', {a:'middle', c:'k m'});
    for (const [x, ad] of [ [60,'L3'],[gx,'L4'],[280,'L5'] ]) s += E(S, x, 112, 26, 12, {f:'paper', s:'muted', w:2.2}) + S.t(x, 117, ad, kucuk);
    s += sinir(S, 112, 142, 7) + sinir(S, 222, 144, 7) + S.t(112, 168, 'Raíces', {a:'middle', c:'k b'});
    s += S.t(6, 138, 'Psoas', {c:'k b', renk:'crit'}) + S.t(4, 52, 'Piel', {c:'k m'})
      + S.t(296, 16, 'Caudal →', {a:'end', c:'k m'}) + S.t(4, 16, '← Craneal', {c:'k m'});
    if (i < 2) {
      s += S.daire(gx, cilt, 5, {dolgu:'accent', renk:'paper', w:1.5});
      return s;
    }
    const hedef = [214, 142];
    let uc, temas = false;
    if (i === 2) {
      const u = evre(t % 6, .2, 3);
      uc = kayma([gx, cilt], hedef, u);
      if (u >= 1) {
        const atim = 1 + .12 * Math.abs(Math.sin(t * 9));
        s += E(S, 214, 142, 12 * atim, 12 * atim, {s:'accent', w:2});
        s += S.rozet(150, 272, 'Respuesta motora femoral · se contrae el cuádriceps', {dolgu:'accent-soft', renk:'accent'});
      }
    } else {
      const c = t % 8;
      const ilk = [gx, 100], geri = [gx, 78];
      if (c < 1.8) uc = kayma([gx, cilt], ilk, evre(c, .1, 1.8));
      else if (c < 2.6) { uc = ilk; temas = true; }
      else if (c < 3.3) uc = kayma(ilk, geri, evre(c, 2.6, 3.3));
      else uc = kayma(geri, hedef, evre(c, 3.4, 5.4));
      s += S.cizgi([ [0,100],[300,100] ], {renk:'muted', w:1.4, kesik:true}) + S.t(4, 95, 'Primer contacto', {c:'k m'});
      s += P(S, 'M0 175 L300 175 L300 210 Q150 216 0 210 Z', {f:'crit', fo:.12});
      s += S.cizgi([ [0,175],[300,175] ], {renk:'crit', w:2.2, kesik:true}) + S.t(4, 190, 'Límite +3 cm', {c:'k b', renk:'crit'});
      s += S.ok([ [244,102],[244,173] ], {renk:'crit', cift:true, w:1.6}) + S.t(252, 160, '3 cm', {c:'k b', renk:'crit'});
      if (temas) s += E(S, gx, 100, 14, 6, {f:'accent', fo:.35, s:'accent', w:2});
    }
    return s + igne(S, gx, cilt, uc[0], uc[1]);
  }

  VIZ.kl23e_yuzey = el => SEKIL.adim(el,{
    vb:[600,300], vbDar:[360,600], oto:false, hareket:true, baslik:'Referencias superficiales y contacto óseo',
    adimlar:['Línea media','Punto de entrada','Respuesta motora','Contacto óseo'].map((ad,i)=>({ad,metin:O.yuzey[i]})),
    ortak(S, i, t) {
      const A = S.dar ? [30, 0] : [0, 0], B = S.dar ? [30, 300] : [300, 0];
      return `<g transform="translate(${A[0]} ${A[1]})" style="opacity:${i < 2 ? 1 : .5}">${arkadan(S, i, t)}</g>`
        + `<g transform="translate(${B[0]} ${B[1]})" style="opacity:${i < 2 ? .6 : 1}">${kesit(S, i, t)}</g>`
        + (S.dar ? '' : S.cizgi([ [300,8],[300,292] ], {renk:'line', w:1}));
    }
  });

  /* ---------- 4) Ultrason: üç dişli mızrak (Şekil 46–53) ---------- */
  // Kurvilineer prob paramedian sagittal: solda kranial (L2), sağda kaudal (L4).
  const US = {ax:0, ay:-120, r0:150, r1:400, a:34 * Math.PI / 180};
  const usNokta = (r, a) => [US.ax + r * Math.sin(a), US.ay + r * Math.cos(a)];
  const usBenek = (() => {
    let z = 7; const rnd = () => (z = (z * 16807) % 2147483647) / 2147483647;
    const out = [];
    for (let k = 0; k < 340; k++) {
      const r = US.r0 + rnd() * (US.r1 - US.r0), a = (rnd() * 2 - 1) * US.a, p = usNokta(r, a);
      out.push([p[0], p[1], .8 + rnd() * 1.3, .06 + rnd() * .2]);
    }
    return out;
  })();
  const CIKINTI = [ [-128,108,'L2'],[0,102,'L3'],[128,108,'L4'] ];
  function usSahne(S, i, t) {
    const f = S.f, a = US.a;
    const L0 = usNokta(US.r0, -a), R0 = usNokta(US.r0, a), L1 = usNokta(US.r1, -a), R1 = usNokta(US.r1, a);
    const sektor = `M${f(L0[0])} ${f(L0[1])} A${US.r0} ${US.r0} 0 0 0 ${f(R0[0])} ${f(R0[1])} L${f(R1[0])} ${f(R1[1])} A${US.r1} ${US.r1} 0 0 1 ${f(L1[0])} ${f(L1[1])} Z`;
    let s = `<defs><clipPath id="kl23e-usk"><path d="${sektor}"/></clipPath></defs>`;
    s += `<path d="${sektor}" class="kl23e-us-zemin"/>`;
    s += '<g clip-path="url(#kl23e-usk)">';
    s += '<path class="kl23e-us-doku" d="M-300 30 H300 V92 H-300 Z" style="opacity:.16"/>';
    for (let x = -260; x < 260; x += 16) s += `<path class="kl23e-us-cizgi" d="M${x} 40 l26 46" style="opacity:.22"/>`;
    s += '<path class="kl23e-us-cizgi" d="M-300 94 Q0 88 300 94" style="opacity:.55;stroke-width:3"/>';
    s += '<path class="kl23e-us-doku" d="M-300 118 Q0 110 300 118 V236 Q0 244 -300 236 Z" style="opacity:.1"/>';
    for (let y = 124; y < 234; y += 9) s += `<path class="kl23e-us-cizgi" d="M-300 ${y} Q0 ${y - 7} 300 ${y + 3}" style="opacity:.2"/>`;
    s += '<path class="kl23e-us-cizgi" d="M-300 238 Q0 246 300 238" style="opacity:.45;stroke-width:2.4"/>';
    for (const [x, y] of [ [-64,128],[64,130] ]) s += `<ellipse class="kl23e-us-parlak" cx="${x}" cy="${y}" rx="17" ry="7" style="opacity:.85"/>`;
    usBenek.forEach(b => { s += `<circle class="kl23e-us-parlak" cx="${f(b[0])}" cy="${f(b[1])}" r="${f(b[2])}" style="opacity:${f(b[3])}"/>`; });
    CIKINTI.forEach(([x, y]) => {
      const e1 = [x - 24, y + 6], e2 = [x + 24, y + 6];
      const uz = p => { const dx = p[0] - US.ax, dy = p[1] - US.ay, L = Math.hypot(dx, dy); return [US.ax + dx / L * US.r1 * 1.1, US.ay + dy / L * US.r1 * 1.1]; };
      const g1 = uz(e1), g2 = uz(e2);
      s += `<path class="kl23e-us-golge" d="M${f(e1[0])} ${f(e1[1])} L${f(g1[0])} ${f(g1[1])} L${f(g2[0])} ${f(g2[1])} L${f(e2[0])} ${f(e2[1])} Z"/>`;
      s += `<path class="kl23e-us-kemik" d="M${x - 24} ${y + 6} Q${x} ${y - 10} ${x + 24} ${y + 6}"/>`;
    });
    if (i === 2) {
      const giris = usNokta((40 - US.ay) / Math.cos(a), a), hedef = [64, 126];
      const c = t % 7, u = evre(c, .2, 2.6), uc = kayma(giris, hedef, u);
      s += `<path class="kl23e-us-igne" d="M${f(giris[0])} ${f(giris[1])} L${f(uc[0])} ${f(uc[1])}"/>`;
      const v = evre(c, 2.8, 5.2);
      if (v > 0) s += `<ellipse class="kl23e-us-la" cx="64" cy="128" rx="${f(8 + 30 * v)}" ry="${f(4 + 11 * v)}"/>`;
    }
    s += '</g>';
    s += `<path d="${sektor}" style="fill:none;stroke:${S.renk('muted')};stroke-width:1.2"/>`;
    const p1 = usNokta(US.r0, -a), p2 = usNokta(US.r0, a);
    s += P(S, `M${f(p1[0] - 8)} ${f(p1[1] - 4)} L${f(p1[0] + 4)} ${f(p1[1] - 40)} H${f(p2[0] - 4)} L${f(p2[0] + 8)} ${f(p2[1] - 4)} A${US.r0} ${US.r0} 0 0 0 ${f(p1[0] - 8)} ${f(p1[1] - 4)} Z`, {f:'line', s:'muted', w:1.6});
    return s;
  }

  VIZ.kl23e_ultrason = el => SEKIL.adim(el,{
    vb:[560,330], vbDar:[360,250], oto:false, hareket:true, baslik:'Tres apófisis transversas y plano de las raíces',
    adimlar:['Referencias óseas','Psoas y plexo','Hueco de paso'].map((ad,i)=>({ad,metin:O.ultrason[i]})),
    ortak(S, i, t) {
      const k = S.dar ? .72 : 1, cx = S.w / 2, oy = 52 * k;
      const M = (x, y) => [cx + k * x, oy + k * y];
      let s = `<g transform="translate(${cx} ${oy}) scale(${k})">${usSahne(S, i, t)}`;
      if (i === 1) {
        s += P(S, 'M-66 236 C-110 236 -150 230 -140 182 C-132 140 -100 120 -70 118 C-40 116 -10 120 30 118 C60 116 92 118 112 122', {s:'clin', w:2.2, k:'6 5'});
        const r = 20 + (RM ? 0 : 3 * Math.sin(t * 4));
        for (const x of [-64, 64]) s += E(S, x, 129, r * 1.3, r * .7, {s:'accent', w:2.4});
      }
      if (i === 0) CIKINTI.forEach(([x, y]) => { s += P(S, `M${x - 26} ${y + 7} Q${x} ${y - 12} ${x + 26} ${y + 7}`, {s:'accent', w:2.2, so:.9}); });
      s += '</g><g class="kl23e-us">';
      CIKINTI.forEach(([x, y, ad]) => { const q = M(x, y - 14); s += S.t(q[0], q[1], ad, orta); });
      if (i === 0 && !S.dar) { const q = M(128, 196); s += S.t(q[0], q[1], ['Sombra','acústica'], {a:'middle', c:'k'}); }
      if (i === 1) {
        const q = M(64, 156), r = M(-150, 214);
        s += S.t(q[0], q[1], 'Plexo', {a:'middle', c:'k b'});
        if (!S.dar) s += S.t(r[0] + 6, r[1], 'Psoas · músculo estriado', {c:'k'});
      }
      if (i === 2) { const q = M(64, 160); if (t % 7 > 3.2) s += S.t(q[0], q[1], '20 mL', {a:'middle', c:'k b'}); }
      s += '</g>';
      const yuk = M(0, -44);
      s += S.t(cx - k * 210, yuk[1] + 16, '← Craneal', {c:'k m'}) + S.t(cx + k * 210, yuk[1] + 16, 'Caudal →', {a:'end', c:'k m'});
      return s;
    }
  });

  /* ---------- 5) Safen blok: düzey ve kesit (Şekil 46–56, 46–57) ---------- */
  // Sol şerit: medialden kemikler ve düzey. Sağ: seçilen düzeyde enine kesit (üst = ön, sol = medial).
  function serit(S, duzey) {
    let s = kemik(S, 'M30 0 H52 L54 104 C66 112 70 132 60 142 H22 C12 132 14 112 28 104 Z');
    s += E(S, 66, 124, 8, 13, {f:'paper', s:'muted', w:2});
    s += kemik(S, 'M18 150 H66 C66 160 62 166 58 170 C64 176 62 184 54 186 L50 274 C56 280 52 294 40 296 C26 296 22 286 28 276 L30 186 C22 176 18 164 18 150 Z');
    s += S.t(41, -6, '↑ Canal', {a:'middle', c:'k m'});
    const y = [96, 192, 284];
    y.forEach((yy, k) => {
      const sec = k === duzey;
      s += S.cizgi([ [4,yy],[78,yy] ], {renk:sec ? 'accent' : 'muted', w:sec ? 3 : 1.2, kesik:!sec});
      if (sec) s += S.daire(78, yy, 5, {dolgu:'accent', renk:'paper', w:1.5});
    });
    return s;
  }
  function uyluk(S, gor, t) {
    let s = P(S, 'M190 -138 C40 -170 -150 -120 -192 -20 C-215 40 -170 120 -60 148', {f:'warn-soft', fo:.5, s:'ink', w:2});
    s += P(S, 'M175 -122 C40 -150 -140 -106 -176 -18 C-196 36 -156 108 -60 132', {s:'warn', so:.6, w:1.2, k:'4 4'});
    s += kas(S, 62, -52, 118, 62, -12) + kas(S, -40, 98, 56, 30, 8, .55);
    s += kas(S, -108, 6, 54, 38, 32, .9);
    s += E(S, 112, 72, 44, 42, {f:'paper', s:'muted', w:4});
    const duz = [-82, -78], tab = [-34, 30];
    s += P(S, `M${duz[0]} ${duz[1]} L${tab[0]} ${tab[1]}`, {s:'accent', w:2, k:'5 4'});
    const c = t % 7, u = evre(c, .2, 2.6), giris = [-188, -48], hedef = gor ? [-64, -26] : [-58, -22];
    if (gor) s += sinir(S, -56, -24, 8); else s += E(S, -56, -24, 8, 6.5, {s:'muted', w:1.4, k:'3 3'});
    const v = evre(c, 2.8, 5.2);
    if (v > 0) s += gor ? E(S, -56, -24, 10 + 12 * v, 8 + 10 * v, {f:'basic-soft', fo:.75, s:'basic', w:1.6})
      : E(S, -58, -24, 10 + 46 * v, 5 + 6 * v, {r:63, f:'basic-soft', fo:.75, s:'basic', w:1.6});
    const uc = kayma(giris, hedef, u);
    return s + igne(S, giris[0], giris[1], uc[0], uc[1], 30);
  }
  function bacak(S, t) {
    let s = P(S, 'M-5 -112 C40 -112 130 -75 150 0 C160 80 80 140 0 140 C-80 140 -140 90 -140 20 C-140 -30 -70 -108 -5 -112 Z', {f:'warn-soft', fo:.5, s:'ink', w:2});
    s += kas(S, 10, 84, 118, 44, 0) + kas(S, 22, 24, 40, 18, 0, .55) + kas(S, 80, -58, 34, 24, 32);
    s += kemik(S, 'M-12 -96 C-34 -76 -76 -38 -100 -10 C-86 6 -20 6 40 -18 C30 -48 8 -80 -12 -96 Z');
    s += E(S, 112, -4, 15, 15, {f:'paper', s:'muted', w:2.2});
    s += E(S, -126, 44, 9, 9, {f:'basic-soft', s:'basic', w:2}) + sinir(S, -116, 64, 5.5);
    const c = t % 7, u = evre(c, .3, 4.2), giris = [-25, -111], hedef = [-135, 15], uc = kayma(giris, hedef, u);
    if (u > 0) s += P(S, `M${giris[0]} ${giris[1]} L${S.f(uc[0])} ${S.f(uc[1])}`, {s:'basic-soft', w:13, so:.85});
    return s + igne(S, giris[0], giris[1], uc[0], uc[1], 28);
  }
  const bez = (p0, p1, p2, p3, u) => { const v = 1 - u; return [0, 1].map(k => v*v*v*p0[k] + 3*v*v*u*p1[k] + 3*v*u*u*p2[k] + u*u*u*p3[k]); };
  const HAT = (() => {
    const out = [];
    for (let k = 0; k <= 20; k++) out.push(bez([-8,-76],[-70,-76],[-104,-40],[-104,5], k / 20));
    for (let k = 1; k <= 20; k++) out.push(bez([-104,5],[-104,50],[-70,86],[-20,94], k / 20));
    return out;
  })();
  function bilek(S, t) {
    let s = P(S, 'M0 -85 C70 -85 120 -45 120 10 C120 60 60 102 0 106 C-60 102 -115 60 -115 5 C-115 -45 -65 -85 0 -85 Z', {f:'warn-soft', fo:.5, s:'ink', w:2});
    s += kemik(S, 'M-10 -54 C30 -54 52 -36 52 -10 C52 18 30 34 -10 34 C-40 34 -58 26 -72 26 C-98 26 -100 -16 -76 -20 C-66 -38 -44 -54 -10 -54 Z');
    s += E(S, 86, 16, 20, 20, {f:'paper', s:'muted', w:2.2});
    for (const [x, y, rx, ry] of [ [-62,48,9,8],[-40,60,7,6],[-10,-68,9,7],[10,90,30,11] ]) s += E(S, x, y, rx, ry, {f:'line', s:'muted', w:1.4});
    s += E(S, -78, -46, 8, 8, {f:'basic-soft', s:'basic', w:2}) + sinir(S, -64, -58, 5);
    const c = t % 7, u = evre(c, .3, 4.6), n = Math.max(1, Math.round(u * (HAT.length - 1)));
    const yol = HAT.slice(0, n + 1);
    if (u > 0) s += S.cizgi(yol, {renk:'basic-soft', w:12}) + S.cizgi(yol, {renk:'basic', w:1.4});
    const uc = yol[yol.length - 1], dx = uc[0] + 4, dy = uc[1] - 6, L = Math.hypot(dx, dy) || 1;
    const dis = [uc[0] + dx / L * 40, uc[1] + dy / L * 40];
    return s + igne(S, dis[0], dis[1], uc[0], uc[1], 0);
  }

  VIZ.kl23e_safen = el => {
    const adlar=['Nervio visible','Nervio no visible','Tuberosidad tibial','Maléolo medial'];
    return SEKIL.sahne(el,{vb:[600,340], vbDar:[360,350], hareket:true, sure:7,
      baslik:'Elección del nivel y del objetivo en el bloqueo safeno',
      secenek:{id:'yol',ad:'Abordaje o hallazgo ecográfico',liste:adlar.map((ad,i)=>({ad,d:String(i)}))},
      ciz:(S,t,p)=>{
        const y = +p.yol, duzey = y < 2 ? 0 : y - 1;
        const k = S.dar ? .66 : 1, cx = S.dar ? 228 : 372, cy = S.dar ? 176 : 160;
        const M = (x, yy) => [cx + k * x, cy + k * yy];
        const sx = S.dar ? 2 : 22, sy = S.dar ? 22 : 16, sk = S.dar ? .96 : 1;
        let s = `<g transform="translate(${sx} ${sy}) scale(${sk})">${serit(S, duzey)}</g>`;
        s += `<g transform="translate(${cx} ${cy}) scale(${k})">` + (y < 2 ? uyluk(S, y === 0, t) : y === 2 ? bacak(S, t) : bilek(S, t)) + '</g>';
        const et = (x, yy, ad, o = {}) => { const q = M(x, yy); return S.t(q[0], q[1], ad, {c:'k', ...o}); };
        const v = evre(t % 7, 3, 4.5);
        if (y < 2) {
          s += (S.dar ? '' : et(62, -50, 'Vasto medial', {a:'middle'})) + et(-108, 12, 'Sartorio', {a:'middle'}) + et(112, 78, 'Fémur', {a:'middle', c:'k m'});
          s += et(-40, -64, y === 0 ? 'Nervio safeno' : 'Nervio no visible', {c:'k b'});
          if (!S.dar) s += et(-28, 40, 'Plano fascial', {c:'k', renk:'accent'}) + et(-196, -60, 'Medial', {a:'end', c:'k m'});
          if (v > 0) s += et(-56, S.dar ? 70 : 62, '5–10 mL', {a:'middle', c:'k b', renk:'basic'});
        } else if (y === 2) {
          s += et(-46, -30, 'Tibia', {a:'middle', c:'k b'}) + et(112, 24, 'Peroné', {a:'middle', c:'k m'})
            + et(-4, -122, '2 cm distal a la tuberosidad', {a:'middle', c:'k b'});
          if (!S.dar) s += et(-140, 48, 'Vena safena', {a:'end'}) + et(-128, 78, 'Nervio safeno', {a:'end'});
          if (v > 0) s += et(-90, -96, '5–10 mL', {a:'end', c:'k b', renk:'basic'});
        } else {
          s += et(-4, -8, 'Tibia', {a:'middle', c:'k b'}) + et(-62, 18, 'Maléolo medial', {a:'middle', c:'k'})
            + et(86, 46, 'Peroné', {a:'middle', c:'k m'});
          if (!S.dar) s += et(10, 120, 'Tendón de Aquiles', {a:'middle', c:'k m'}) + et(-60, -96, 'Vena y nervio safenos', {a:'middle'});
          if (v > 0) s += et(-126, 60, '5 mL', {a:'end', c:'k b', renk:'basic'});
        }
        if (!S.dar) s += S.t(cx, 330, 'Corte transversal · arriba = anterior, izq. = medial', {a:'middle', c:'k m'});
        else s += S.t(cx, 344, 'Arriba = ant. · izq. = medial', {a:'middle', c:'k m'});
        return s;
      }, metin:p=>O.safen[p.yol]
    });
  };

  /* ---------- 6) Femoral blok, kanal bloğu ve ilk gün yürüme ---------- */
  const SAFEN = [ [75,0],[75,55],[66,110],[62,170],[72,225],[84,262],[90,300] ];
  const AGRI = [ [112,262],[86,252],[72,225],[62,170],[66,110],[75,55],[75,0] ];
  const DALLAR = [ [ [75,0],[75,55],[100,70],[122,96] ], [ [75,0],[75,55],[112,62],[150,72],[164,98] ], [ [75,0],[75,55],[70,100],[88,140],[96,162] ] ];
  function sinirAgaci(S, g, t) {
    let s = kemik(S, 'M96 28 L134 40 C146 32 162 40 156 58 L146 78 C140 130 138 190 142 234 C156 242 158 262 144 270 L104 270 C88 266 88 244 104 234 C108 190 112 130 114 76 C106 64 98 46 96 28 Z')
      + E(S, 88, 34, 14, 14, {f:'paper', s:'muted', w:2.2})
      + kemik(S, 'M86 278 H154 L148 300 H94 Z') + E(S, 124, 246, 13, 16, {f:'paper', s:'muted', w:2});
    const zayif = g === 1;
    const kasD = ['M122 76 C142 122 142 192 124 234 C106 192 104 122 122 76 Z', 'M165 80 C192 132 186 202 158 240 C146 200 150 132 165 80 Z', 'M94 150 C70 182 80 226 110 240 C114 210 110 174 94 150 Z'];
    const atim = zayif || RM ? 1 : 1 + .05 * Math.sin(t * 6);
    kasD.forEach(d => { s += `<g style="opacity:${zayif ? .35 : 1}">` + P(S, d, {f:'crit-soft', fo:.8 * atim, s:'crit', so:.6, w:1.6, k:zayif ? '4 4' : ''}) + '</g>'; });
    s += S.cizgi([ [10,22],[170,4] ], {renk:'muted', w:1.4, kesik:true});
    DALLAR.forEach(d => { s += S.cizgi(d, {renk:'warn', w:2.6}); });
    s += S.cizgi(SAFEN, {renk:'warn', w:2.6});
    s += P(S, 'M44 118 L44 188', {s:'muted', w:1.4}) + P(S, 'M44 118 h6 M44 188 h6', {s:'muted', w:1.4});
    const yildiz = 1 + (RM ? 0 : .25 * Math.sin(t * 5));
    s += E(S, 112, 262, 9 * yildiz, 9 * yildiz, {f:'crit', fo:g === 0 ? .55 : .25, s:'crit', w:1.4});
    if (g === 1) s += E(S, 75, 46, 17, 11, {f:'basic-soft', fo:.85, s:'basic', w:1.6});
    if (g === 2) s += E(S, 63, 150, 12, 18, {f:'basic-soft', fo:.85, s:'basic', w:1.6});
    if (!RM) {
      const agri = g === 0 ? AGRI : g === 1 ? AGRI.slice(0, 6).concat([ [75,62] ]) : AGRI.slice(0, 3).concat([ [62,166] ]);
      s += S.akis(agri, t, {renk:'crit', n:g === 0 ? 5 : 3, hiz:.28, r:3.2});
      DALLAR.forEach(d => { s += S.akis(zayif ? [ [75,0],[75,38] ] : d, t, {renk:'basic', n:2, hiz:.3, r:3}); });
    }
    return s;
  }
  function yuruyus(S, g, t, x0, x1, y) {
    const hedef = g === 2 ? .88 : .42, u = RM ? 1 : evre(t % 6, .3, 3.3), x = x0 + (x1 - x0) * hedef * u;
    let s = P(S, `M${x0} ${y} H${x1}`, {s:'line', w:10});
    s += P(S, `M${x0} ${y} H${S.f(x)}`, {s:g === 2 ? 'ok' : 'accent', w:10});
    for (let k = 0; k <= 4; k++) s += S.cizgi([ [x0 + (x1 - x0) * k / 4, y + 9],[x0 + (x1 - x0) * k / 4, y + 15] ], {renk:'muted', w:1.2});
    s += S.daire(x, y, 9, {dolgu:'paper', renk:g === 2 ? 'ok' : 'accent', w:3});
    s += S.t(x0, y + 32, 'Cama', {c:'k m'}) + S.t(x1, y + 32, 'sin escala', {a:'end', c:'k m'});
    if (u >= 1) {
      const et = g === 0 ? ['Dolor limitante', 'crit-soft', 'crit'] : g === 1 ? ['Debilidad limitante', 'warn-soft', 'warn'] : ['Llega más lejos', 'ok-soft', 'ok'];
      s += S.rozet(S.clamp(x, x0 + 70, x1 - 70), y - 30, et[0], {dolgu:et[1], renk:et[2]});
    }
    return s;
  }

  VIZ.kl23e_yurume = el => {
    const gruplar=['Sin bloqueo','Bloqueo femoral','Catéter continuo en el canal'];
    return SEKIL.sahne(el,{vb:[600,330], vbDar:[360,470], hareket:true, sure:6, baslik:'Primer día tras artroplastia de rodilla',
      secenek:{id:'grup',ad:'Estrategia analgésica',liste:gruplar.map((ad,i)=>({ad,d:String(i)}))},
      ciz:(S,t,p)=>{
        const g = +p.grup, tx = S.dar ? 112 : 96, ty = S.dar ? 16 : 18;
        const et = (x, y, ad, o = {}) => S.t(tx + x, ty + y, ad, {c:'k', ...o});
        let s = `<g transform="translate(${tx} ${ty})">${sinirAgaci(S, g, t)}</g>`;
        s += et(66, 8, 'Nervio femoral', {a:'end', c:'k b'}) + et(176, 150, 'Cuádriceps', {c:'k b', renk:'crit'})
          + et(38, 158, ['Canal de los','aductores'], {a:'end', c:'k m'}) + et(70, 290, 'Nervio safeno', {a:'end'})
          + et(160, 262, 'Rodilla', {c:'k b'});
        if (g === 1) s += et(52, 50, 'Bloqueo', {a:'end', c:'k b', renk:'basic'}) + et(176, 172, 'débil', {c:'k', renk:'warn'});
        if (g === 2) s += et(80, 128, 'Catéter', {c:'k b', renk:'basic'}) + et(176, 172, 'menos afectado', {c:'k', renk:'ok'});
        const [x0, x1, y, bx] = S.dar ? [40, 330, 418, 185] : [372, 584, 170, 478];
        s += S.t(bx, y - 74, ['Distancia a pie','el primer día'], {a:'middle', c:'b'});
        return s + yuruyus(S, g, t, x0, x1, y);
      }, metin:p=>O.yurume[p.grup]
    });
  };

  /* ---------- 7) Adduktor kanal: hasta ve prob (resim) ---------- */
  VIZ.kl23e_konum = el => resim(el,'Paciente y sonda para el canal de los aductores','../img/klinik/23e-konum.webp',1121,[
    nokta(760,490,'Rodilla en flexión leve',O.konum[0]),
    nokta(576,381,'Sonda lineal transversal',O.konum[1])
  ],'Examine la orientación de la sonda en la cara medial del muslo y la posición de la rodilla. [[K7 s. 1926]]');
})();
