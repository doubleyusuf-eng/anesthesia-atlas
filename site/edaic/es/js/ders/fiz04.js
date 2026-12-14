/* Fizyoloji Bölüm 4 · Hücre zarı (K1 s. 13–17) · bileşenler.
   Çizimler şematik, sayılar göreli ve eğitim amaçlıdır; her bileşenin altında belirtilir. */
(function () {
  'use strict';
  const { ticker, REF, RM } = window.VIZ_YARDIM;
  const VIZ = window.VIZ;
  const lerp = (a, b, f) => a + (b - a) * f;
  const ease = (f) => (f <= 0 ? 0 : f >= 1 ? 1 : f * f * (3 - 2 * f));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const f1 = (v) => (Math.round(v * 10) / 10).toString();
  const yuzde = (v) => Math.round(clamp(v, 0, 1) * 100) + '\x25';
  const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const tr = (e, x, y) => e.setAttribute('transform', `translate(${f1(x)},${f1(y)})`);

  /* ---------- ortak çizim parçaları ---------- */
  const HEX = (r) => Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 6 + (i * Math.PI) / 3; return f1(r * Math.cos(a)) + ',' + f1(r * Math.sin(a)); }).join(' ');
  const SEKIL = {
    na: '<circle r="5.6"/>',
    k: '<rect x="-5.2" y="-5.2" width="10.4" height="10.4" rx="2.6"/>',
    ca: '<path d="M0 -6.8L6.8 0L0 6.8L-6.8 0Z"/>',
    glu: `<polygon points="${HEX(6.6)}"/>`,
    o2: '<circle cx="-3.2" r="4.2"/><circle cx="3.2" r="4.2"/>',
    ach: '<path d="M0 -6.5L6.5 5H-6.5Z"/>',
  };
  const ADI = { na: 'Na⁺', k: 'K⁺', ca: 'Ca²⁺', glu: 'glucosa', o2: 'O₂', ach: 'ACh' };
  const pt = (t) => `<g class="f04-pt f04-${t}">${SEKIL[t]}</g>`;
  const lejant = (ts) => `<div class="f04-lej">${ts.map((t) => `<span><svg viewBox="-8 -8 16 16" aria-hidden="true">${pt(t)}</svg>${ADI[t]}</span>`).join('')}</div>`;

  // tek fosfolipit: yon 1 → baş yukarıda, kuyruklar aşağı; yon −1 → tersi
  const lipit = (x, y, yon, k = 1) => {
    const t0 = y + yon * 4 * k, t1 = y + yon * 19 * k, dx = 1.8 * k;
    return `<path class="f04-kuy" d="M${f1(x - dx)} ${f1(t0)}V${f1(t1)}M${f1(x + dx)} ${f1(t0)}V${f1(t1)}"/><circle class="f04-bas" cx="${f1(x)}" cy="${f1(y)}" r="${f1(4.6 * k)}"/>`;
  };
  // yatay çift tabaka şeridi: y = dış baş sırası, kalınlık 44·k; bos = protein boşlukları [[a,b],…]
  const serit = (x0, x1, y, bos = [], k = 1) => {
    const d = 10.6 * k, r = 4.6 * k, T = 44 * k;
    let s = `<rect class="f04-mrk" x="${x0}" y="${f1(y + 3 * k)}" width="${x1 - x0}" height="${f1(T - 6 * k)}"/>`;
    for (let x = x0 + d / 2; x < x1; x += d) {
      if (bos.some(([a, b]) => x > a - r && x < b + r)) continue;
      s += lipit(x, y, 1, k) + lipit(x, y + T, -1, k);
    }
    return s;
  };
  // iki loblu taşıyıcı: lobAc(k) ile k = +1 dışa açık, −1 içe açık, 0 simetrik
  const lob = (cx, my, cls, w = 22, h = 68) => `<g class="f04-lob ${cls}"><rect class="l" x="${f1(cx - w - 3)}" y="${f1(my - h / 2)}" width="${w}" height="${h}" rx="9"/><rect class="r" x="${f1(cx + 3)}" y="${f1(my - h / 2)}" width="${w}" height="${h}" rx="9"/></g>`;
  const lobAc = (g, cx, my, k) => {
    const a = 12 * k;
    g.querySelector('.l').setAttribute('transform', `rotate(${f1(-a)} ${cx} ${my})`);
    g.querySelector('.r').setAttribute('transform', `rotate(${f1(a)} ${cx} ${my})`);
  };

  // bölmelere üst üste binmeden dağılmış, hafifçe titreşen arka plan parçacıkları
  function arkaPlan(g, tanim, bol, kacin, tohum = 1) {
    const L = [], yer = { e: [], i: [] };
    let s = tohum * 97;
    Object.entries(tanim).forEach(([t, say]) => {
      ['e', 'i'].forEach((b, bi) => {
        for (let j = 0; j < say[bi]; j++) {
          const [x0, y0, x1, y1] = bol[b];
          let x = 0, y = 0;
          for (let dene = 0; dene < 40; dene++) {
            x = x0 + rnd(s++) * (x1 - x0); y = y0 + rnd(s++) * (y1 - y0);
            if (kacin && x > kacin[0] && x < kacin[1]) continue;
            if (yer[b].every(([a, c]) => (a - x) ** 2 + (c - y) ** 2 > 400)) break;
          }
          yer[b].push([x, y]);
          L.push({ x, y, ph: rnd(s++) * 6.28, w: 0.7 + rnd(s++) * 0.8, t, b });
        }
      });
    });
    g.innerHTML = L.map((p) => pt(p.t)).join('');
    [...g.children].forEach((c, i) => { L[i].el = c; });
    return L;
  }
  const titret = (L, t) => L.forEach((p) => tr(p.el, p.x + (RM ? 0 : 2.6 * Math.sin(t * p.w + p.ph)), p.y + (RM ? 0 : 2.2 * Math.cos(t * p.w * 1.3 + p.ph))));

  // anahtar kare: [[u, x, y], …]; u aralık dışındaysa null
  const kfAt = (kf, u) => {
    if (u < kf[0][0] || u > kf[kf.length - 1][0]) return null;
    for (let i = 0; i < kf.length - 1; i++) {
      const a = kf[i], b = kf[i + 1];
      if (u <= b[0]) { const f = ease((u - a[0]) / Math.max(1e-6, b[0] - a[0])); return [lerp(a[1], b[1], f), lerp(a[2], b[2], f)]; }
    }
    const z = kf[kf.length - 1]; return [z[1], z[2]];
  };
  const kfOp = (kf, u) => clamp(Math.min((u - kf[0][0]) / 0.05, (kf[kf.length - 1][0] - u) / 0.05), 0, 1);
  const kfVal = (kf, u) => {
    if (u <= kf[0][0]) return kf[0][1];
    for (let i = 0; i < kf.length - 1; i++) { const a = kf[i], b = kf[i + 1]; if (u <= b[0]) return lerp(a[1], b[1], ease((u - a[0]) / Math.max(1e-6, b[0] - a[0]))); }
    return kf[kf.length - 1][1];
  };
  // çoklu doğru üzerinde konum (f 0–1)
  const yolda = (P, f) => {
    const L = []; let top = 0;
    for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); L.push(d); top += d; }
    let h = clamp(f, 0, 1) * top;
    for (let i = 0; i < L.length; i++) { if (h <= L[i] || i === L.length - 1) { const g = L[i] ? h / L[i] : 0; return [lerp(P[i][0], P[i + 1][0], g), lerp(P[i][1], P[i + 1][1], g)]; } h -= L[i]; }
    return P[P.length - 1];
  };
  const seker = (x, y, n) => { // y'den yukarı kısa karbonhidrat zinciri
    const p = [[x, y - 9], [x, y - 20], [x - 6, y - 30], [x + 6, y - 30], [x - 6, y - 41]].slice(0, n);
    return `<path class="f04-sek-c" d="M${x} ${y}V${y - 20}L${x - 6} ${y - 30}${n > 4 ? `V${y - 41}` : ''}M${x} ${y - 20}L${x + 6} ${y - 30}"/>` + p.map(([a, b]) => `<polygon class="f04-sek" points="${HEX(4.3)}" transform="translate(${a},${b})"/>`).join('');
  };
  // iki satırlık protein etiketi
  const etk = (x, my, L) => { const a = Array.isArray(L) ? L : [L]; return `<text class="f04-plbl" x="${x}" y="${f1(my + 4 - (a.length - 1) * 7)}">${a.map((s, i) => `<tspan x="${x}" dy="${i ? 14 : 0}">${s}</tspan>`).join('')}</text>`; };
  const tikla = (el, fn) => el.addEventListener('click', (e) => { if (e.target.closest('.ref')) return; fn(e); });

  /* ---------- 1. Zarın yapısı ve akışkanlığı ---------- */
  VIZ.f04_zar = (el) => {
    const H = 250, Y = 104, B = Y + 44, X0 = 0, X1 = 380;
    const YAPI = [
      ['pl', 'Fosfolípido', '<b>Fosfolípido.</b> La cabeza fosfato polar e hidrofílica atrae el agua; las colas apolares e hidrofóbicas de ácidos grasos la repelen. Las cabezas miran hacia fuera (hacia el LEC y el LIC) y las colas hacia el interior de la bicapa. [[K1 s. 13]]'],
      ['mrk', 'Núcleo hidrofóbico', '<b>Núcleo hidrofóbico.</b> El núcleo formado por las colas impide el paso libre del agua y de las sustancias hidrofílicas. Que puedan existir concentraciones distintas de solutos dentro y fuera de la célula depende de esta barrera. [[K1 s. 13–14]]'],
      ['tm', 'Proteína transmembrana', '<b>Proteína transmembrana.</b> Atraviesa la bicapa de lado a lado. Como la membrana es fluida, flota como un iceberg en un mar de lípidos: en la animación, las dos proteínas se desplazan hacia los lados. [[K1 s. 14]]'],
      ['per', 'Proteína periférica', '<b>Proteína periférica.</b> No atraviesa la membrana de lado a lado; se sitúa en la superficie (sobre todo en la cara interna). Las de la cara interna suelen unirse al citoesqueleto mediante proteínas como la anquirina y mantienen la forma de la célula; para la cara externa, el libro cita como ejemplo las moléculas de adhesión celular que unen las células entre sí (arriba a la derecha; Nota del Atlas: las principales moléculas de adhesión, como las cadherinas y las integrinas, son en realidad proteínas transmembrana). [[K1 s. 14]]'],
      ['glk', 'Glucoproteína, glucolípido', '<b>Glucoproteína y glucolípido.</b> Las cadenas cortas de hidratos de carbono de la cara externa forman glucoproteínas al unirse a proteínas y glucolípidos al unirse a lípidos. Las cadenas actúan como una etiqueta: permiten que otras células, incluidas las células inmunitarias, reconozcan a la célula. [[K1 s. 14]]'],
      ['kol', 'Colesterol', '<b>Colesterol.</b> Se sitúa entre los fosfolípidos; refuerza la bicapa y reduce aún más su permeabilidad al agua. [[K1 s. 14]]'],
    ];
    const GENEL = '<b>Bicapa fluida.</b> La membrana no es rígida, sino un fluido bidimensional: los fosfolípidos se desplazan libremente dentro de su propia mitad. Siga el fosfolípido de cabeza rellena: se mueve hacia los lados, pero no pasa a la otra mitad (Nota del Atlas: el paso espontáneo a la otra mitad es muy poco frecuente). Las proteínas también flotan entre los lípidos. Al pulsar una estructura, esta se resalta. [[K1 s. 13–14]]';
    const mk = (n, kol, gl) => Array.from({ length: n }, (_, i) => ({ tip: kol.includes(i) ? 'kol' : i === gl ? 'gl' : 'pl', ph: rnd(i + n) * 6.28, w: 0.9 + rnd(i * 3 + n) * 1.1 }));
    const UST = mk(28, [5, 17], 21), ALT = mk(28, [9, 23], -1);
    UST[12].isaret = true;
    const GEN = { pl: 10.6, kol: 6.4, gl: 10.6 };
    const TM = [{ x0: 104, a: 22, w: 0.33, ph: 0, gen: 46 }, { x0: 270, a: 17, w: 0.25, ph: 2.1, gen: 40 }];
    const tmX = (i, t) => TM[i].x0 + TM[i].a * Math.sin(TM[i].w * t + TM[i].ph);
    const segler = (t) => { const p1 = tmX(0, t), p2 = tmX(1, t); return [[X0, p1 - TM[0].gen / 2], [p1 + TM[0].gen / 2, p2 - TM[1].gen / 2], [p2 + TM[1].gen / 2, X1]]; };
    const say = (arr) => { const S = segler(0).map(([a, b]) => b - a), top = S[0] + S[1] + S[2]; const n0 = Math.round((arr.length * S[0]) / top), n1 = Math.round((arr.length * S[1]) / top); return [n0, n1, arr.length - n0 - n1]; };
    const SAY = [say(UST), say(ALT)];
    const hedef = (arr, n, t) => {
      let k = 0;
      segler(t).forEach(([a, b], s) => {
        const its = arr.slice(k, k + n[s]), S = its.reduce((q, it) => q + GEN[it.tip], 0), g = (b - a - S) / Math.max(1, its.length);
        let x = a + g / 2;
        its.forEach((it) => { it.h = x + GEN[it.tip] / 2; x += GEN[it.tip] + g; });
        k += n[s];
      });
    };
    const kolSVG = (ust) => (ust ? `<rect class="f04-kol" x="-2.7" y="${Y + 2}" width="5.4" height="17" rx="2.7"/><circle class="f04-kol" cy="${Y - 1.5}" r="2.6"/>` : `<rect class="f04-kol" x="-2.7" y="${B - 19}" width="5.4" height="17" rx="2.7"/><circle class="f04-kol" cy="${B + 1.5}" r="2.6"/>`);
    const itSVG = (it, ust) => {
      if (it.tip === 'kol') return `<g data-y="kol">${kolSVG(ust)}</g>`;
      if (it.tip === 'gl') return `<g data-y="glk">${lipit(0, Y, 1)}${seker(0, Y - 5, 4)}</g>`;
      return `<g data-y="pl"${it.isaret ? ' class="f04-isaret"' : ''}>${ust ? lipit(0, Y, 1) : lipit(0, B, -1)}</g>`;
    };
    const tmSVG = (i) => `<g class="f04-tmg"><g data-y="tm"><rect class="f04-tm" x="${-TM[i].gen / 2}" y="${Y - 15}" width="${TM[i].gen}" height="${B - Y + 30}" rx="16"/><path class="f04-tm-h" d="M-10 ${Y - 6}V${B + 6}M0 ${Y - 9}V${B + 9}M10 ${Y - 6}V${B + 6}"/></g>${i === 0 ? `<g data-y="glk">${seker(0, Y - 15, 5)}</g>` : ''}</g>`;
    el.innerHTML = `<div class="viz-head"><div class="f04-chips" role="group" aria-label="Estructuras de la membrana">${YAPI.map(([id, ad]) => `<button type="button" class="f04-chip-b" data-id="${id}" aria-pressed="false">${ad}</button>`).join('')}</div><button type="button" class="btn ghost play">Pausar</button></div>
      <svg class="f04-svg f04-zar-svg" viewBox="0 0 380 ${H}" role="img" aria-label="Corte de la bicapa de fosfolípidos: proteínas transmembrana y periféricas, glucoproteína, glucolípido y colesterol">
        <rect class="f04-ecf" width="380" height="${Y + 4}"/>
        <rect class="f04-icf" y="${B - 4}" width="380" height="${H - B + 4}"/>
        <text class="f04-bol" x="10" y="18">Líquido extracelular (LEC)</text><text class="f04-bol" x="10" y="${H - 9}">Líquido intracelular (LIC)</text>
        <rect class="f04-mrk" data-y="mrk" x="0" y="${Y + 3}" width="380" height="38"/>
        <g class="f04-alt">${ALT.map((it) => itSVG(it, false)).join('')}</g>
        <g class="f04-ust">${UST.map((it) => itSVG(it, true)).join('')}</g>
        ${TM.map((_, i) => tmSVG(i)).join('')}
        <g data-y="per"><path class="f04-isk" d="M0 ${B + 60}C60 ${B + 50} 120 ${B + 70} 190 ${B + 60}S320 ${B + 50} 380 ${B + 62}"/><path class="f04-ank" d="M196 ${B + 22}l-5 6 10 6-10 6 10 6-5 6V${B + 60}"/><ellipse class="f04-per" cx="196" cy="${B + 14}" rx="23" ry="9"/>
          <rect class="f04-per" x="324" y="${Y - 24}" width="26" height="14" rx="7"/><path class="f04-ank" d="M337 ${Y - 10}V${Y - 5}"/>
          <text class="f04-bol" x="372" y="${B + 84}" text-anchor="end">citoesqueleto</text></g>
      </svg>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot">${REF('Corte esquemático, sin escala. Las estructuras y sus funciones siguen la lista del libro. [[K1 s. 13–14]]')}</p>`;
    const svg = el.querySelector('svg'), cap = el.querySelector('.viz-cap'), play = el.querySelector('.play');
    [...el.querySelector('.f04-ust').children].forEach((g, i) => { UST[i].el = g; });
    [...el.querySelector('.f04-alt').children].forEach((g, i) => { ALT[i].el = g; });
    [...el.querySelectorAll('.f04-tmg')].forEach((g, i) => { TM[i].el = g; });
    let t = 0, run = !RM, sw = 0, sec = null, son = '';
    const gez = () => { // işaretli lipit komşusuyla yer değiştirir (yalnız kendi yarısında)
      const i = UST.findIndex((it) => it.isaret);
      let d = Math.random() < 0.5 ? -1 : 1;
      if (i < 5) d = 1; else if (i > 22) d = -1;
      const j = i + d; [UST[i], UST[j]] = [UST[j], UST[i]];
    };
    const ciz = (dt) => {
      hedef(UST, SAY[0], t); hedef(ALT, SAY[1], t);
      const f = dt > 0 ? 1 - Math.exp(-dt / 0.22) : 1;
      [UST, ALT].forEach((arr) => arr.forEach((it) => {
        it.x = it.x == null ? it.h : it.x + (it.h - it.x) * f;
        const j = RM ? 0 : 1.1 * Math.sin(t * it.w + it.ph);
        it.el.setAttribute('transform', `translate(${f1(it.x + j)},0)`);
      }));
      TM.forEach((m, i) => m.el.setAttribute('transform', `translate(${f1(tmX(i, t))},0)`));
      const c = sec ? YAPI.find((y) => y[0] === sec)[2] : GENEL;
      if (c !== son) { cap.innerHTML = REF(c); son = c; }
    };
    tikla(el, (e) => {
      const b = e.target.closest('[data-id]');
      if (b) {
        sec = sec === b.dataset.id ? null : b.dataset.id;
        el.querySelectorAll('[data-id]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.id === sec)));
        svg.classList.toggle('sec', !!sec); if (sec) svg.dataset.s = sec; else delete svg.dataset.s;
        ciz(0); return;
      }
      if (e.target.closest('.play')) { run = !run; play.textContent = run ? 'Pausar' : 'Reproducir'; }
    });
    if (RM) play.textContent = 'Reproducir';
    ciz(0);
    return ticker(el, (dt) => { if (run) { t += dt; sw += dt; if (sw > 0.85) { sw = 0; gez(); } } ciz(dt); });
  };

  /* ---------- 2. Zardan taşıma yolları (altı yol) ---------- */
  VIZ.f04_tasima = (el) => {
    const Y = 96, B = Y + 44, MY = Y + 22, CX = 180, H = 236;
    const BOL = { e: [16, 30, 344, 80], i: [16, 160, 344, 216] };
    const K2 = [[0, 1], [0.3, 1], [0.5, -1], [0.75, -1], [0.95, 1], [1, 1]];
    const uc = (f) => [0, 1, 2].map(f);
    const M = {
      basit: {
        ad: 'Difusión simple', tur: 'yok', P: 3.4, arka: { o2: [8, 2], na: [3, 1] }, lej: ['o2', 'na'],
        akt: [...uc((i) => ({ t: 'o2', o: i / 3, kf: [[0, 112 + i * 62, 36], [0.32, 115 + i * 62, 86], [0.68, 119 + i * 62, 150], [1, 123 + i * 62, 204]] })),
          { t: 'na', kf: [[0, 300, 38], [0.42, 302, 86], [0.86, 314, 42]] }],
        oz: [['Proteína', 'No necesaria; pasa directamente a través de la bicapa lipídica'], ['Energía', 'No necesaria'], ['Dirección', 'A favor del gradiente de concentración (o de presión parcial)'], ['Ejemplo', 'O₂, CO₂, hormonas esteroideas']],
        cap: '<b>Difusión simple.</b> Las moléculas lipofílicas pequeñas atraviesan el núcleo hidrofóbico sin quedar retenidas; se difunden desde zonas de mayor concentración (o presión parcial) hacia zonas de menor concentración (o presión parcial). Un ion hidrofílico como el Na⁺, en cambio, rebota en el núcleo. [[K1 s. 14]]',
      },
      kanal: {
        ad: 'Canal iónico', tur: 'kanal', P: 2.7, etiket: 'Canal de Na⁺', arka: { na: [9, 2], k: [2, 8] }, lej: ['na', 'k'],
        akt: [...uc((i) => ({ t: 'na', o: i / 3, kf: [[0, 140 + i * 40, 40], [0.3, CX, Y - 4], [0.62, CX, B + 6], [1, 150 + i * 40, 206]] })),
          { t: 'k', kf: [[0, 122, 206], [0.45, CX - 3, B + 8], [0.9, 110, 196]] }],
        oz: [['Proteína', 'Poro lleno de agua (canal); específico para un ion'], ['Energía', 'No necesaria'], ['Dirección', 'A favor del gradiente de concentración del ion'], ['Ejemplo', 'Canal de Na⁺ voltajedependiente']],
        cap: '<b>Canal iónico.</b> El poro lleno de agua es muy específico para un ion determinado: el canal de Na⁺ deja pasar el Na⁺, y el K⁺ que llega desde el interior rebota en la entrada del poro. El Na⁺ fluye a favor de su propio gradiente, desde el LEC, con concentración alta, hacia la célula. [[K1 s. 14–15]]',
      },
      kolay: {
        ad: 'Facilitada', tur: 'tas', cls: 'tas', P: 3.4, etiket: 'GLUT', kon: K2, arka: { glu: [7, 2] }, lej: ['glu'],
        akt: [{ t: 'glu', kf: [[0, 132, 40], [0.26, CX, MY - 8], [0.3, CX, MY - 8], [0.5, CX, MY + 8], [0.74, 206, 202]] }],
        oz: [['Proteína', 'Transportador; cambia de conformación y se abre alternativamente a una u otra cara de la membrana'], ['Energía', 'No necesaria'], ['Dirección', 'A favor del gradiente de concentración'], ['Ejemplo', 'Glucosa · transportador de glucosa (GLUT)']],
        cap: '<b>Difusión facilitada.</b> El transportador se une a la glucosa en la cara externa, cambia de conformación, se abre a la cara interna y libera la glucosa; el transportador vacío vuelve a su posición. La sustancia sigue pasando a favor de su gradiente, sin gasto de energía. [[K1 s. 15]]',
      },
      primer: {
        ad: 'Activo primario', tur: 'tas', cls: 'pompa', P: 5.4, etiket: 'Na⁺/K⁺-ATPasa', kon: [[0, -1], [0.2, -1], [0.34, 1], [0.62, 1], [0.76, -1], [1, -1]], arka: { na: [9, 2], k: [2, 8] }, lej: ['na', 'k'],
        akt: [...uc((i) => ({ t: 'na', kf: [[0, 140 + i * 38, 206], [0.18, CX - 8 + i * 8, MY + 6], [0.2, CX - 8 + i * 8, MY + 6], [0.34, CX - 8 + i * 8, MY - 6], [0.5, 140 + i * 40, 40]] })),
          ...[0, 1].map((i) => ({ t: 'k', kf: [[0.46, 150 + i * 64, 36], [0.6, CX - 4 + i * 8, MY - 6], [0.62, CX - 4 + i * 8, MY - 6], [0.76, CX - 4 + i * 8, MY + 6], [0.95, 152 + i * 60, 206]] })),
          { t: 'atp', kf: [[0, 268, 206], [0.17, 222, B + 22], [0.28, 222, B + 22], [0.44, 262, 204]], yazi: [[0, 'ATP'], [0.24, 'ADP + Pi']] }],
        oz: [['Proteína', 'Bomba (ATPasa)'], ['Energía', 'ATP; lo hidroliza la propia bomba'], ['Dirección', 'En contra del gradiente, generalmente en un solo sentido'], ['Ejemplo', 'Na⁺/K⁺-ATPasa: 3 Na⁺ hacia fuera y 2 K⁺ hacia dentro por cada molécula de ATP']],
        cap: '<b>Na⁺/K⁺-ATPasa.</b> En la cara interna se unen tres Na⁺; con la hidrólisis del ATP, la bomba se abre a la cara externa y libera el Na⁺ al LEC. En la cara externa se unen dos K⁺, la bomba vuelve a la cara interna y libera el K⁺ al LIC. Los dos iones se transportan en contra de su gradiente. [[K1 s. 16]]',
      },
      simport: {
        ad: 'Simporte', tur: 'tas', cls: 'tas', P: 3.6, etiket: 'SGLT-2', kon: K2, arka: { na: [9, 2], glu: [2, 6] }, lej: ['na', 'glu'],
        akt: [{ t: 'na', kf: [[0, 136, 38], [0.26, CX - 6, MY - 8], [0.3, CX - 6, MY - 8], [0.5, CX - 6, MY + 8], [0.74, 148, 204]] },
          { t: 'glu', kf: [[0, 226, 44], [0.26, CX + 7, MY - 8], [0.3, CX + 7, MY - 8], [0.5, CX + 7, MY + 8], [0.74, 214, 200]] }],
        oz: [['Proteína', 'Transportador; no hidroliza ATP'], ['Energía', 'Indirecta: gradiente de Na⁺ generado por la Na⁺/K⁺-ATPasa'], ['Dirección', 'Mismo sentido: a favor del gradiente de Na⁺, en contra del de glucosa'], ['Ejemplo', 'SGLT-2: Na⁺ con glucosa']],
        cap: '<b>Activo secundario: cotransporte (simporte).</b> El Na⁺ y la glucosa se transportan juntos, en el mismo sentido. La fuerza impulsora es el gradiente del Na⁺ hacia el interior de la célula; así, la glucosa puede entrar en la célula en contra de su propio gradiente. [[K1 s. 16]]',
      },
      antiport: {
        ad: 'Antiporte', tur: 'tas', cls: 'tas', P: 5.2, etiket: ['Na⁺/Ca²⁺', 'intercambiador'], kon: [[0, 1], [0.2, 1], [0.34, -1], [0.62, -1], [0.76, 1], [1, 1]], arka: { na: [9, 2], ca: [5, 1] }, lej: ['na', 'ca'],
        akt: [...uc((i) => ({ t: 'na', kf: [[0, 140 + i * 40, 38], [0.18, CX - 8 + i * 8, MY - 6], [0.2, CX - 8 + i * 8, MY - 6], [0.34, CX - 8 + i * 8, MY + 6], [0.5, 146 + i * 38, 206]] })),
          { t: 'ca', kf: [[0.44, 238, 206], [0.6, CX, MY + 6], [0.62, CX, MY + 6], [0.76, CX, MY - 6], [0.95, 220, 38]] }],
        oz: [['Proteína', 'Transportador; no hidroliza ATP'], ['Energía', 'Indirecta: gradiente de Na⁺'], ['Dirección', 'En sentidos opuestos: Na⁺ hacia el interior a favor de su gradiente, el otro ion hacia el exterior en contra del suyo'], ['Ejemplo', 'Intercambiador Na⁺/Ca²⁺: 3 Na⁺ hacia dentro, 1 Ca²⁺ hacia fuera (Nota del Atlas)']],
        cap: '<b>Activo secundario: contratransporte (antiporte).</b> Los iones se transportan en sentidos opuestos: mientras el Na⁺ entra a favor de su gradiente, expulsa el otro ion en contra del suyo. El ejemplo del libro es el antiportador Na⁺/K⁺ de las células principales del túbulo colector; el intercambiador Na⁺/Ca²⁺ del dibujo es el ejemplo elegido por el atlas (véase la segunda Nota del Atlas de la sección Transporte activo). [[K1 s. 16]]',
      },
    };
    const TAM = { basit: 'Difusión simple', kanal: 'Canal iónico', kolay: 'Difusión facilitada', primer: 'Transporte activo primario', simport: 'Activo secundario: cotransporte (simporte)', antiport: 'Activo secundario: contratransporte (antiporte)' };
    el.innerHTML = `<div class="viz-head"><div class="seg" role="group" aria-label="Vía de transporte">${Object.entries(M).map(([id, m]) => `<button type="button" data-m="${id}" aria-pressed="false">${m.ad}</button>`).join('')}</div></div>
      <div class="f04-tas">
        <div><svg class="f04-svg" viewBox="0 0 360 ${H}" role="img" aria-label="Transporte a través de la membrana celular: animación de la vía seleccionada"></svg><div class="f04-lej-y"></div></div>
        <dl class="f04-oz"></dl>
      </div>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot">${REF('Dibujo esquemático: la densidad de partículas representa la concentración; el ciclo de conformación de los transportadores está simplificado. Las vías y los ejemplos proceden del libro; el intercambiador Na⁺/Ca²⁺ es una Nota del Atlas. [[K1 s. 14–16]]')}</p>`;
    const svg = el.querySelector('svg'), oz = el.querySelector('.f04-oz'), cap = el.querySelector('.viz-cap'), lejY = el.querySelector('.f04-lej-y');
    let mod = 'basit', T = 0, AK = [], AR = [], lobEl = null;
    const kur = () => {
      const m = M[mod];
      el.querySelectorAll('[data-m]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.m === mod)));
      svg.innerHTML = `<rect class="f04-ecf" width="360" height="${Y + 4}"/><rect class="f04-icf" y="${B - 4}" width="360" height="${H - B + 4}"/>
        <text class="f04-bol" x="10" y="17">Extracelular (LEC)</text><text class="f04-bol" x="10" y="${H - 7}">Intracelular (LIC)</text>
        ${serit(0, 360, Y, m.tur === 'yok' ? [] : [[CX - 28, CX + 28]])}
        ${m.tur === 'kanal' ? `<g class="f04-kanal"><rect x="${CX - 28}" y="${MY - 34}" width="22" height="68" rx="9"/><rect x="${CX + 6}" y="${MY - 34}" width="22" height="68" rx="9"/></g>` : ''}
        ${m.tur === 'tas' ? lob(CX, MY, m.cls) : ''}
        ${m.etiket ? etk(CX + 34, MY, m.etiket) : ''}
        <g class="f04-arka"></g><g class="f04-akt"></g>`;
      lobEl = svg.querySelector('.f04-lob');
      AR = arkaPlan(svg.querySelector('.f04-arka'), m.arka, BOL, [CX - 34, CX + 34], Object.keys(M).indexOf(mod) + 1);
      const akt = svg.querySelector('.f04-akt');
      akt.innerHTML = m.akt.map((a) => (a.t === 'atp' ? '<g class="f04-atp"><rect x="-28" y="-8.5" width="56" height="17" rx="8.5"/><text y="3.8" text-anchor="middle">ATP</text></g>' : pt(a.t))).join('');
      AK = [...akt.children];
      oz.innerHTML = `<div class="f04-oz-h">${TAM[mod]}</div>` + m.oz.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
      lejY.innerHTML = lejant(m.lej);
      cap.innerHTML = REF(m.cap);
      T = RM ? m.P * 0.55 : 0;
      ciz();
    };
    const ciz = () => {
      const m = M[mod], u = (T / m.P) % 1;
      titret(AR, T);
      m.akt.forEach((a, i) => {
        const uu = (u + (a.o || 0)) % 1, p = kfAt(a.kf, uu), e = AK[i];
        if (!p) { e.setAttribute('opacity', 0); return; }
        e.setAttribute('opacity', f1(kfOp(a.kf, uu))); tr(e, p[0], p[1]);
        if (a.yazi) { const y = a.yazi.filter((q) => uu >= q[0]).pop(); const tx = e.querySelector('text'); if (y && tx.textContent !== y[1]) tx.textContent = y[1]; }
      });
      if (m.kon && lobEl) lobAc(lobEl, CX, MY, kfVal(m.kon, u));
    };
    tikla(el, (e) => { const b = e.target.closest('[data-m]'); if (b && b.dataset.m !== mod) { mod = b.dataset.m; kur(); } });
    kur();
    return ticker(el, (dt) => { if (RM) return; T += dt; ciz(); });
  };

  /* ---------- 3. İyon kanalı tipleri ve kapılanma ---------- */
  VIZ.f04_kanal = (el) => {
    const Y = 84, B = Y + 44, MY = Y + 22, CX = 180, H = 228;
    const BOL = { e: [14, 26, 346, 70], i: [14, 150, 346, 208] };
    const TUR = {
      siz: { ad: 'De fuga', ion: 'k', ic: false, arka: { k: [2, 8] } },
      vol: { ad: 'Por voltaje', ion: 'na', ic: true, arka: { na: [9, 2] } },
      lig: { ad: 'Por ligando', ion: 'na', ic: true, arka: { na: [9, 2] } },
      mek: { ad: 'Mecanosensible', ion: 'ca', ic: true, arka: { ca: [6, 1] } },
    };
    const CAP = {
      siz: '<b>Canal de fuga.</b> Está siempre abierto: el ion se mueve de forma continua a favor de su gradiente de concentración. En el dibujo se toma como ejemplo el K⁺ que se escapa desde el interior hacia el exterior (Nota del Atlas: la fuga de K⁺ es la base del potencial de membrana en reposo, capítulo 51). [[K1 s. 15]]',
      vol0: '<b>Canal dependiente de voltaje: cerrado.</b> Membrana en reposo, canal cerrado; por un canal cerrado no pasa el ion. Pulse el botón para despolarizar la membrana. [[K1 s. 15]]',
      vol1: '<b>Abierto.</b> La despolarización cambia la forma del canal y este se abre; el Na⁺ entra en la célula a favor de su gradiente. Nota del Atlas: el canal se abre en el umbral, cuando la cara interna aún es negativa; esta entrada de Na⁺ es la que hace positiva la cara interna (capítulo 52). [[K1 s. 15]]',
      vol2: '<b>Inactivado.</b> La membrana sigue despolarizada, pero el canal se ha inactivado: el paso de Na⁺ se ha detenido y el canal vuelve a impedir el paso de este ion. Nota del Atlas: para que el canal pueda volver a abrirse, antes debe repolarizarse la membrana (capítulo 52). [[K1 s. 15]]',
      vol3: '<b>Repolarización.</b> La compuerta de inactivación se ha retirado; el canal está cerrado y listo para volver a abrirse. En cambio, durante el potencial de acción cardiaco, los canales de K⁺ rectificadores de entrada se abren cuando la membrana se repolariza (capítulo 57). [[K1 s. 15]]',
      lig0: '<b>Canal activado por ligando.</b> El ejemplo es el receptor nicotínico de ACh de la unión neuromuscular; el propio receptor es un canal catiónico. Pulse el botón para administrar ACh. [[K1 s. 15]]',
      lig1: '<b>La ACh se está uniendo.</b> El ligando llega a los sitios de unión de la cara extracelular del receptor. [[K1 s. 15]]',
      lig2: '<b>Canal abierto.</b> La unión de la ACh abre el canal catiónico que forma parte de la estructura del receptor y el Na⁺ entra en la célula. Nota del Atlas: para que el canal se abra deben unirse dos moléculas de ACh (capítulo 53). [[K1 s. 15]]',
      lig3: '<b>La ACh se ha separado.</b> Sin ligando el canal se cierra y cesa el paso de iones. [[K1 s. 15]]',
      mek0: '<b>Canal mecanosensible: cerrado.</b> Estiramiento bajo. Estire la membrana con el control deslizante; observe cómo se separan los lípidos y se abre el canal. [[K1 s. 15]]',
      mek1: '<b>El estiramiento ha abierto el canal.</b> Cuando se estira el músculo liso arteriolar, se abren los canales de Ca²⁺ mecanosensibles y el Ca²⁺ entra en la célula; esta es la base de la respuesta miogénica (capítulos 34 y 56). Nota del Atlas: la mayoría de los canales sensibles al estiramiento son canales catiónicos no selectivos; la despolarización que provocan abre los canales de Ca²⁺ dependientes de voltaje de tipo L, y el Ca²⁺ entra principalmente por esta vía. [[K1 s. 15]]',
    };
    el.innerHTML = `<div class="viz-head"><div class="seg" role="group" aria-label="Tipo de canal">${Object.entries(TUR).map(([id, t]) => `<button type="button" data-t="${id}" aria-pressed="false">${t.ad}</button>`).join('')}</div></div>
      <svg class="f04-svg f04-kan-svg" viewBox="0 0 360 ${H}" role="img" aria-label="Un canal iónico de la membrana, su compuerta y el flujo de iones"></svg>
      <div class="f04-kan-alt"><div class="f04-kan-ctl"></div><div class="f04-oku"></div></div>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot">${REF('Dibujo esquemático: la forma de las compuertas y los tiempos son representativos. En el canal activado por ligando solo se ha dibujado la entrada de Na⁺; el canal es permeable a los cationes. Los tipos de canal y sus ejemplos proceden del libro. [[K1 s. 15]]')}</p>`;
    const svg = el.querySelector('svg'), ctl = el.querySelector('.f04-kan-ctl'), oku = el.querySelector('.f04-oku'), cap = el.querySelector('.viz-cap');
    let tip = 'siz', t = 0, AR = [], AKIM = [], LIP = [], acc = 0, gecen = 0, o = 1, ib = 0;
    let depol = false, tA = 0, oldu = false, ach = 0, tL = 0, ger = 0, son = '', sonO = '', ligBitti = false;
    const ACH = [[CX - 17, MY - 38], [CX + 17, MY - 38]], ACH0 = [[118, 22], [246, 18]];
    const kur = () => {
      const T = TUR[tip];
      el.querySelectorAll('[data-t]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.t === tip)));
      let lip = '';
      [-1, 1].forEach((s) => { for (let i = 0; i < 18; i++) { const d = 39.3 + i * 10.6; lip += `<g data-d="${d}" data-s="${s}">${lipit(0, Y, 1)}${lipit(0, B, -1)}</g>`; } });
      const kapi = tip !== 'siz' ? `<rect class="f04-kapi" x="${CX - 6}" y="${MY - 2}" width="15" height="4" rx="2"/>` : '';
      const yuk = [30, 70, 110, 250, 290, 330];
      svg.innerHTML = `<rect class="f04-ecf" width="360" height="${Y + 4}"/><rect class="f04-icf" y="${B - 4}" width="360" height="${H - B + 4}"/>
        <text class="f04-bol" x="10" y="16">Extracelular (LEC)</text><text class="f04-bol" x="10" y="${H - 7}">Intracelular (LIC)</text>
        <rect class="f04-mrk" x="0" y="${Y + 3}" width="360" height="38"/>
        <g class="f04-lip">${lip}</g>
        ${tip === 'vol' ? `<g class="f04-yuk">${yuk.map((x) => `<text class="yd" x="${x}" y="${Y - 10}" text-anchor="middle">+</text><text class="yi" x="${x}" y="${B + 20}" text-anchor="middle">−</text>`).join('')}</g>` : ''}
        <g class="f04-kanal"><g class="kl"><rect x="${CX - 28}" y="${MY - 34}" width="22" height="68" rx="9"/>${kapi}</g><g class="kr"><rect x="${CX + 6}" y="${MY - 34}" width="22" height="68" rx="9"/></g></g>
        ${tip === 'vol' ? '<path class="f04-zincir"/><circle class="f04-top" r="6.5"/>' : ''}
        ${tip === 'lig' ? `<path class="f04-bag" d="M${CX - 24} ${MY - 34}q7 8 14 0M${CX + 10} ${MY - 34}q7 8 14 0"/>` : ''}
        ${etk(CX + 40, MY, { siz: ['canal', 'de fuga de K⁺'], vol: ['Por voltaje:', 'Canal de Na⁺'], lig: ['receptor', 'nicotínico de ACh'], mek: ['canal de Ca²⁺', 'mecanosensible'] }[tip])}
        <g class="f04-arka"></g><g class="f04-akim"></g><g class="f04-lig">${tip === 'lig' ? pt('ach') + pt('ach') : ''}</g>`;
      LIP = [...svg.querySelectorAll('.f04-lip > g')].map((g) => ({ g, d: +g.dataset.d, s: +g.dataset.s }));
      AR = arkaPlan(svg.querySelector('.f04-arka'), T.arka, BOL, [CX - 36, CX + 36], 11 + Object.keys(TUR).indexOf(tip));
      AKIM = []; acc = 0; gecen = 0; depol = false; tA = 0; oldu = false; ach = 0; tL = 0; ligBitti = false;
      o = tip === 'siz' ? 1 : 0; ib = 0; son = ''; sonO = '';
      ctl.innerHTML = tip === 'siz' ? `<span class="small muted">Este canal está siempre abierto.</span>${lejant(['k'])}`
        : tip === 'vol' ? `<button type="button" class="btn" data-a="dep">Despolarizar</button>${lejant(['na'])}`
          : tip === 'lig' ? `<button type="button" class="btn" data-a="ach">Dar ACh</button>${lejant(['ach', 'na'])}`
            : `<label class="f04-rng"><span>Estiramiento de la membrana <b class="o-g">${Math.round(ger * 100)}%</b></span><input type="range" min="0" max="100" step="1" value="${Math.round(ger * 100)}" data-r="g"></label>${lejant(['ca'])}`;
      ciz(0);
    };
    const durum = () => {
      if (tip === 'siz') return 'siz';
      if (tip === 'vol') return depol ? (tA < 1.3 ? 'vol1' : 'vol2') : oldu ? 'vol3' : 'vol0';
      if (tip === 'lig') return ach === 0 ? (ligBitti ? 'lig3' : 'lig0') : ['lig0', 'lig1', 'lig2', 'lig3'][ach];
      return o > 0.5 ? 'mek1' : 'mek0';
    };
    const ciz = (dt) => {
      const T = TUR[tip];
      titret(AR, t);
      // kapı ve hedef açıklık
      let oH = 1, ibH = 0;
      if (tip === 'vol') { oH = depol ? 1 : 0; ibH = depol && tA >= 1.3 ? 1 : 0; }
      if (tip === 'lig') oH = ach === 2 ? 1 : 0;
      if (tip === 'mek') oH = clamp((ger - 0.45) / 0.2, 0, 1);
      const f = dt > 0 ? 1 - Math.exp(-dt / 0.16) : 1;
      o += (oH - o) * f; ib += (ibH - ib) * f;
      const kapi = svg.querySelector('.f04-kapi');
      if (kapi) kapi.setAttribute('transform', `rotate(${f1(-80 * o)} ${CX - 6} ${MY})`);
      const ac = tip === 'mek' ? 4 * ger : 0;
      svg.querySelector('.kl').setAttribute('transform', `translate(${f1(-ac)},0)`); svg.querySelector('.kr').setAttribute('transform', `translate(${f1(ac)},0)`);
      LIP.forEach((L) => L.g.setAttribute('transform', `translate(${f1(CX + L.s * (34 + ac + (L.d - 34) * (1 + 0.3 * (tip === 'mek' ? ger : 0))))},0)`));
      if (tip === 'vol') {
        const [bx, by] = [lerp(CX + 46, CX, ease(ib)), lerp(B + 34, B + 3, ease(ib))];
        const top = svg.querySelector('.f04-top'); top.setAttribute('cx', f1(bx)); top.setAttribute('cy', f1(by));
        svg.querySelector('.f04-zincir').setAttribute('d', `M${CX + 20} ${B + 12}Q${f1((CX + 20 + bx) / 2 + 8)} ${f1(Math.max(B + 12, by) + 14)} ${f1(bx)} ${f1(by)}`);
        // önce iç yüz yalnız daha az negatif (soluk işaretler); kutup ancak Na⁺ girdikten sonra tersine döner
        const ters = depol && tA > 1.1;
        svg.querySelectorAll('.f04-yuk .yd').forEach((x) => { x.textContent = ters ? '−' : '+'; });
        svg.querySelectorAll('.f04-yuk .yi').forEach((x) => { x.textContent = ters ? '+' : '−'; });
        svg.querySelector('.f04-yuk').setAttribute('opacity', depol && !ters ? 0.35 : 1);
      }
      if (tip === 'lig') {
        const L = [...svg.querySelectorAll('.f04-lig > g')];
        L.forEach((g, i) => {
          let p, op = 1;
          if (ach === 0) { p = ACH0[i]; op = 0; }
          else if (ach === 1) { const q = ease(tL / 0.8); p = [lerp(ACH0[i][0], ACH[i][0], q), lerp(ACH0[i][1], ACH[i][1], q)]; op = clamp(tL / 0.2, 0, 1); }
          else if (ach === 2) p = ACH[i];
          else { const q = ease(tL / 0.8); p = [lerp(ACH[i][0], ACH0[i][0] + (i ? 30 : -30), q), lerp(ACH[i][1], ACH0[i][1], q)]; op = 1 - q; }
          tr(g, p[0], p[1]); g.setAttribute('opacity', f1(op));
        });
      }
      // iyon akışı
      const akis = o * (1 - ib);
      if (dt > 0) {
        acc += dt * 2.4 * akis;
        while (acc >= 1) {
          acc -= 1;
          const sx = (Math.random() - 0.5) * 90, ex = (Math.random() - 0.5) * 110;
          const P = T.ic ? [[CX + sx, Y - 42], [CX, Y - 6], [CX, B + 6], [CX + ex, B + 52]] : [[CX + sx, B + 52], [CX, B + 6], [CX, Y - 6], [CX + ex, Y - 42]];
          const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
          g.setAttribute('class', `f04-pt f04-${T.ion}`); g.innerHTML = SEKIL[T.ion];
          svg.querySelector('.f04-akim').appendChild(g);
          AKIM.push({ g, P, t: 0, say: false });
        }
        AKIM = AKIM.filter((a) => {
          a.t += dt / 1.5;
          if (a.t >= 1) { a.g.remove(); return false; }
          const p = yolda(a.P, a.t); tr(a.g, p[0], p[1]);
          a.g.setAttribute('opacity', f1(clamp(Math.min(a.t / 0.12, (1 - a.t) / 0.15), 0, 1)));
          if (!a.say && a.t > 0.5) { a.say = true; gecen++; }
          return true;
        });
      }
      const d = durum();
      const acik = tip === 'vol' && d === 'vol2' ? 'inaktive' : o > 0.5 ? 'abierto' : 'cerrado';
      const okuH = `<span class="f04-durum ${acik === 'abierto' ? 'ok' : acik === 'inaktive' ? 'warn' : ''}">Canal: ${acik}</span><span>Iones que han pasado: <b>${gecen}</b></span>${tip === 'vol' ? `<span>Membrana: ${depol ? 'despolarizada (cara interna más positiva)' : 'en reposo (cara interna negativa)'}</span>` : ''}`;
      if (okuH !== sonO) { oku.innerHTML = okuH; sonO = okuH; }
      if (d !== son) { cap.innerHTML = REF(CAP[d]); son = d; }
    };
    tikla(el, (e) => {
      const b = e.target.closest('[data-t]'); if (b) { if (b.dataset.t !== tip) { tip = b.dataset.t; kur(); } return; }
      const a = e.target.closest('[data-a]'); if (!a) return;
      if (a.dataset.a === 'dep') { depol = !depol; tA = 0; if (!depol) oldu = true; a.textContent = depol ? 'Repolarizar' : 'Despolarizar'; }
      if (a.dataset.a === 'ach' && (ach === 0 || ach === 3)) { ach = 1; tL = 0; }
    });
    el.addEventListener('input', (e) => { const r = e.target.closest('[data-r="g"]'); if (!r) return; ger = +r.value / 100; el.querySelector('.o-g').textContent = r.value + '\x25'; });
    kur();
    return ticker(el, (dt) => {
      t += dt;
      if (tip === 'vol' && depol) tA += dt;
      if (tip === 'lig' && ach) {
        tL += dt;
        if (ach === 1 && tL >= 0.8) { ach = 2; tL = 0; } else if (ach === 2 && tL >= 3.2) { ach = 3; tL = 0; } else if (ach === 3 && tL >= 0.8) { ach = 0; tL = 0; ligBitti = true; }
        const btn = el.querySelector('[data-a="ach"]'); if (btn) btn.disabled = ach === 1 || ach === 2;
      }
      ciz(dt);
    });
  };

  /* ---------- 4. Kolaylaştırılmış difüzyon: doygunluk ---------- */
  VIZ.f04_kolay = (el) => {
    const TC = 1.15, KM = 3, KON = 1 / (KM * TC), PS = 0.04, Y = 78, B = Y + 44, MY = Y + 22, HS = 214;
    const J = (c, n) => ((n / TC) * c) / (KM + c);
    let C = 2, N = 3, TAS = [], HAV = [], son = '';
    el.innerHTML = `<div class="f04-kol2">
        <svg class="f04-svg f04-sol" viewBox="0 0 300 ${HS}" role="img" aria-label="Las proteínas transportadoras de la membrana llevan la glucosa al interior de la célula"></svg>
        <div><svg class="f04-svg f04-graf" viewBox="0 0 300 ${HS}" role="img" aria-label="Variación del flujo con la diferencia de concentración: la difusión facilitada alcanza la saturación; la difusión simple es lineal y baja"></svg>
        <div class="f04-glej"><span><i class="c"></i>difusión facilitada</span><span><i class="b"></i>difusión simple</span><span><i class="k"></i>1–5 transportadores</span></div></div>
      </div>
      <div class="f04-ctl">
        <label class="f04-rng"><span>Diferencia de concentración <b class="o-c"></b></span><input type="range" min="0" max="10" step="0.5" value="${C}" data-r="c"></label>
        <label class="f04-rng"><span>Número de transportadores en la membrana <b class="o-n"></b></span><input type="range" min="1" max="5" step="1" value="${N}" data-r="n"></label>
      </div>
      <div class="f04-oku"></div>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot">${REF('El modelo es esquemático: flujo = N × C / (Km + C) / duración del ciclo (Km = 3, unidades relativas); se supone que la glucosa intracelular es casi cero. La forma de la curva de saturación es el modelo del atlas; el libro dice que la velocidad está limitada por la cantidad de transportadores de la membrana. [[K1 s. 15]]')}</p>`;
    const sol = el.querySelector('.f04-sol'), graf = el.querySelector('.f04-graf'), oku = el.querySelector('.f04-oku'), cap = el.querySelector('.viz-cap');
    const HP = Array.from({ length: 14 }, (_, i) => [18 + ((i * 47) % 264) + rnd(i) * 10, 24 + ((i * 19) % 36) + rnd(i + 40) * 5]);
    const zarCiz = () => {
      const xs = Array.from({ length: N }, (_, i) => 20 + (i + 0.5) * (260 / N));
      sol.innerHTML = `<rect class="f04-ecf" width="300" height="${Y + 4}"/><rect class="f04-icf" y="${B - 4}" width="300" height="${HS - B + 4}"/>
        <text class="f04-bol" x="8" y="15">LEC</text><text class="f04-bol" x="8" y="${HS - 7}">LIC</text>
        ${serit(0, 300, Y, xs.map((x) => [x - 19, x + 19]))}
        ${xs.map((x) => lob(x, MY, 'tas', 14, 60)).join('')}
        <g class="f04-havuz">${HP.map(() => pt('glu')).join('')}</g><g class="f04-akt"></g>`;
      const L = [...sol.querySelectorAll('.f04-lob')];
      TAS = xs.map((x, i) => ({ x, st: 'bos', t: 0, k: 1, g: null, el: L[i] }));
      HAV = [...sol.querySelectorAll('.f04-havuz > g')];
    };
    const GX = (c) => 44 + (c / 10) * 240, GY = (j) => 180 - (j / 4.6) * 160;
    const egri = (n) => Array.from({ length: 41 }, (_, i) => { const c = i / 4; return f1(GX(c)) + ',' + f1(GY(J(c, n))); }).join(' ');
    const grafCiz = () => {
      graf.innerHTML = `<rect class="f04-g-bg" x="44" y="20" width="240" height="160"/>
        ${[1, 2, 3, 4, 5].map((n) => `<polyline class="f04-gk" points="${egri(n)}"/>`).join('')}
        <line class="f04-gp" x1="44" x2="284" y1="${f1(GY(N / TC))}" y2="${f1(GY(N / TC))}"/>
        <text class="f04-gt" x="280" y="${f1(GY(N / TC) - 5)}" text-anchor="end">velocidad máxima</text>
        <polyline class="f04-gc" points="${egri(N)}"/>
        <line class="f04-gb" x1="${GX(0)}" y1="${GY(0)}" x2="${GX(10)}" y2="${f1(GY(PS * 10))}"/>
        <circle class="f04-gm" r="5.5"/><circle class="f04-gm b" r="4"/>
        <text class="f04-ax" x="44" y="196" text-anchor="middle">0</text><text class="f04-ax" x="164" y="196" text-anchor="middle">5</text><text class="f04-ax" x="284" y="196" text-anchor="middle">10</text>
        <text class="f04-ax" x="164" y="210" text-anchor="middle">diferencia de concentración (relativa)</text>
        <text class="f04-ax" x="44" y="13">flujo (relativo)</text>`;
      noktala();
    };
    const noktala = () => {
      const m = graf.querySelectorAll('.f04-gm');
      m[0].setAttribute('cx', f1(GX(C))); m[0].setAttribute('cy', f1(GY(J(C, N))));
      m[1].setAttribute('cx', f1(GX(C))); m[1].setAttribute('cy', f1(GY(PS * C)));
      el.querySelector('.o-c').textContent = String(C).replace('.', ',');
      el.querySelector('.o-n').textContent = N;
      const doluluk = C / (KM + C);
      oku.innerHTML = `<span>Proporción de transportadores ocupados <b>${yuzde(doluluk)}</b></span><span>Flujo facilitado <b>${J(C, N).toFixed(1).replace('.', ',')}</b> (máx. ${(N / TC).toFixed(1).replace('.', ',')})</span><span>Difusión simple <b>${(Math.round(PS * C * 100) / 100).toString().replace('.', ',')}</b></span>`;
      const c = C === 0 ? '<b>Sin gradiente.</b> Sin diferencia de concentración no hay transporte neto: la difusión facilitada también es pasiva y solo funciona a favor del gradiente. [[K1 s. 15]]'
        : doluluk < 0.5 ? '<b>Diferencia de concentración baja.</b> La mayoría de los transportadores están libres; aumentar la diferencia incrementa claramente el flujo. Si la misma sustancia atravesara el lípido por difusión simple, el flujo sería mucho menor. [[K1 s. 15]]'
          : doluluk < 0.72 ? '<b>Los transportadores empiezan a saturarse.</b> La curva se aplana: un transportador no puede captar una molécula nueva antes de terminar su ciclo. [[K1 s. 15]]'
            : '<b>Cerca de la saturación.</b> La gran mayoría de los transportadores están ocupados; aumentar la diferencia de concentración apenas incrementa ya el flujo. La forma de aumentar el flujo es aumentar el número de transportadores de la membrana: la velocidad de la difusión facilitada está limitada por la cantidad de transportadores. [[K1 s. 15]]';
      if (c !== son) { cap.innerHTML = REF(c); son = c; }
    };
    const havuz = (t) => { const n = Math.round(C * 1.4); HAV.forEach((g, i) => { g.setAttribute('opacity', i < n ? 1 : 0); tr(g, HP[i][0] + (RM ? 0 : 2.4 * Math.sin(t * (0.8 + rnd(i) * 0.6) + i)), HP[i][1] + (RM ? 0 : 2 * Math.cos(t * 0.9 + i * 1.7))); }); };
    const yeniGlu = (x) => {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', 'f04-pt f04-glu'); g.innerHTML = SEKIL.glu;
      sol.querySelector('.f04-akt').appendChild(g);
      return { g, x0: x + (Math.random() - 0.5) * 34, y0: Y - 34 };
    };
    let t = 0;
    const adim = (dt) => {
      TAS.forEach((c) => {
        c.t += dt;
        if (c.st === 'bos') { c.k = 1; if (C > 0 && Math.random() < 1 - Math.exp(-KON * C * dt)) { c.st = 'ice'; c.t = 0; c.g = yeniGlu(c.x); } }
        else if (c.st === 'ice') {
          const f = clamp(c.t / 0.45, 0, 1);
          c.k = lerp(1, -1, ease(clamp((f - 0.35) / 0.65, 0, 1)));
          const a = clamp(f / 0.4, 0, 1), p = f < 0.4 ? [lerp(c.g.x0, c.x, ease(a)), lerp(c.g.y0, MY - 6, ease(a))] : [c.x, lerp(MY - 6, MY + 6, ease((f - 0.4) / 0.6))];
          tr(c.g.g, p[0], p[1]); c.g.g.setAttribute('opacity', f1(clamp(f / 0.15, 0, 1)));
          if (f >= 1) { c.st = 'birak'; c.t = 0; }
        } else if (c.st === 'birak') {
          const f = clamp(c.t / 0.3, 0, 1);
          tr(c.g.g, c.x + 8 * ease(f), lerp(MY + 6, B + 42, ease(f))); c.g.g.setAttribute('opacity', f1(1 - clamp((f - 0.5) / 0.5, 0, 1)));
          if (f >= 1) { c.g.g.remove(); c.g = null; c.st = 'don'; c.t = 0; }
        } else if (c.st === 'don') {
          const f = clamp(c.t / 0.4, 0, 1); c.k = lerp(-1, 1, ease(f));
          if (f >= 1) { c.st = 'bos'; c.t = 0; }
        }
        lobAc(c.el, c.x, MY, c.k);
      });
    };
    el.addEventListener('input', (e) => {
      const r = e.target.closest('[data-r]'); if (!r) return;
      if (r.dataset.r === 'c') { C = +r.value; noktala(); havuz(t); }
      else { N = +r.value; zarCiz(); grafCiz(); havuz(t); }
    });
    zarCiz(); grafCiz(); havuz(0);
    TAS.forEach((c) => lobAc(c.el, c.x, MY, 1));
    return ticker(el, (dt) => { if (RM) return; t += dt; havuz(t); adim(dt); });
  };

  /* ---------- 5. Sekonder aktif taşıma: primer aktif taşımaya bağımlılık ---------- */
  VIZ.f04_sekonder = (el) => {
    const k = 0.78, TK = 44 * k, YA = 56, YB = 190, MA = YA + TK / 2, MB = YB + TK / 2, xS = 112, xP = 112, xG = 254, H = 296;
    // Na⁺ girişinin çoğu başka yollardan (sızıntı terimi), küçük bir kısmı SGLT-2'den; normalde hücre içi Na⁺ ≈ lümenin %10'u
    const GL = 0.4, S0 = 0.12, VP = 1.92, KP = 0.3, J0 = 0.48;
    let Na = 0.1, atp = true, inh = false, accS = 0, accP = 0, t = 0, son = '', flash = 0;
    el.innerHTML = `<div class="f04-sek2">
        <svg class="f04-svg" viewBox="0 0 360 ${H}" role="img" aria-label="Célula del túbulo proximal: SGLT-2 en la membrana apical, Na⁺/K⁺-ATPasa y GLUT-2 en la membrana basolateral">
          <rect class="f04-ecf" width="360" height="${YA + 4}"/><rect class="f04-icf" y="${f1(YA + TK - 4)}" width="360" height="${f1(YB - YA - TK + 8)}"/><rect class="f04-ecf" y="${f1(YB + TK - 4)}" width="360" height="${f1(H - YB - TK + 4)}"/>
          <text class="f04-bol" x="10" y="17">Luz tubular</text><text class="f04-bol" x="350" y="${f1(YA + TK + 17)}" text-anchor="end">Célula tubular (LIC)</text><text class="f04-bol" x="10" y="${H - 8}">Intersticio y sangre</text>
          ${serit(0, 360, YA, [[xS - 22, xS + 22]], k)}
          ${serit(0, 360, YB, [[xP - 22, xP + 22], [xG - 22, xG + 22]], k)}
          ${lob(xS, MA, 'tas', 16, 50)}${lob(xP, MB, 'pompa', 16, 50)}${lob(xG, MB, 'tas2', 16, 50)}
          <text class="f04-plbl" x="${xS + 26}" y="${MA + 4}">SGLT-2</text><text class="f04-plbl" x="${xP + 26}" y="${MB + 4}">Na⁺/K⁺-ATPasa</text><text class="f04-plbl" x="${xG + 26}" y="${MB + 4}">GLUT-2</text>
          <text class="f04-plbl m" x="10" y="${MA + 4}">memb. apical</text><text class="f04-plbl m" x="10" y="${MB + 4}">basolateral</text>
          <g class="f04-atp f04-atp-s" transform="translate(${xP + 52},${YB - 16})"><rect x="-24" y="-8.5" width="48" height="17" rx="8.5"/><text y="3.8" text-anchor="middle">ATP</text></g>
          <g class="f04-arka"></g><g class="f04-hna"></g><g class="f04-kan"></g><g class="f04-akt"></g>
        </svg>
        <div class="f04-yan">
          <div class="f04-bars">${['Na⁺ intracelular (respecto a la luz)', 'Gradiente de Na⁺ (luz → célula)', 'Entrada de glucosa por SGLT-2', 'Velocidad de la Na⁺/K⁺-ATPasa'].map((a, i) => `<div class="f04-bar"><span>${a}<b data-v="${i}"></b></span><span class="trk"><i data-i="${i}"></i></span></div>`).join('')}</div>
          <div class="btn-row"><button type="button" class="btn" data-a="atp">Retirar ATP</button><button type="button" class="btn ghost" data-a="inh">Añadir inhibidor de SGLT-2</button><button type="button" class="btn ghost" data-a="sif">Reiniciar</button></div>
          ${lejant(['na', 'k', 'glu'])}
        </div>
      </div>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot">${REF('Modelo esquemático: la concentración de Na⁺ se expresa con respecto a la de la luz tubular y la escala de tiempo está acortada. La disposición de SGLT-2 y GLUT-2 procede del libro [[K1 s. 16]]; la localización de la Na⁺/K⁺-ATPasa en la membrana basolateral y el botón del inhibidor de SGLT-2 forman parte de la Nota del Atlas.')}</p>`;
    const svg = el.querySelector('svg'), cap = el.querySelector('.viz-cap'), akt = svg.querySelector('.f04-akt'), atpG = svg.querySelector('.f04-atp-s');
    const HAR = arkaPlan(svg.querySelector('.f04-arka'), { na: [8, 0], glu: [3, 5], k: [0, 6] }, { e: [150, 12, 350, 44], i: [150, 122, 350, 176] }, null, 21);
    const hNa = arkaPlan(svg.querySelector('.f04-hna'), { na: [0, 8] }, { e: [0, 0, 1, 1], i: [24, 112, 232, 158] }, [xP - 30, xP + 30], 23);
    const KANP = arkaPlan(svg.querySelector('.f04-kan'), { na: [8, 0], k: [2, 0], glu: [2, 0] }, { e: [150, YB + TK + 14, 350, H - 24], i: [0, 0, 1, 1] }, null, 27);
    const ucan = [];
    const firlat = (tip, P, sure) => {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', `f04-pt f04-${tip}`); g.innerHTML = SEKIL[tip]; akt.appendChild(g);
      ucan.push({ g, P, sure, t: 0 });
    };
    const R = () => Math.random();
    const model = (dt) => {
      const Js = inh ? 0 : S0 * clamp((1 - Na) / 0.9, 0, 1.2);
      const Jin = GL * (1 - Na) + Js, Jp = atp ? (VP * Na) / (Na + KP) : 0;
      Na = clamp(Na + (Jin - Jp) * dt * 0.5, 0.01, 1);
      return { Js, Jp };
    };
    const ciz = (dt) => {
      const { Js, Jp } = model(dt);
      t += dt;
      titret(HAR, t); titret(hNa, t); titret(KANP, t);
      const nV = Math.round(clamp(Na, 0, 1) * 8);
      hNa.forEach((p, i) => p.el.setAttribute('opacity', i < Math.max(1, nV) ? 1 : 0));
      if (dt > 0 && !RM) {
        accS += dt * 1.1 * (Js / S0); accP += dt * 0.8 * (Jp / J0);
        while (accS >= 1) {
          accS -= 1;
          firlat('na', [[xS - 30 + R() * 14, 22 + R() * 10], [xS - 5, MA - 10], [xS - 5, MA + 10], [xS - 40 - R() * 40, 128 + R() * 40]], 1.7);
          firlat('glu', [[xS + 30 + R() * 16, 26 + R() * 10], [xS + 5, MA - 10], [xS + 5, MA + 10], [200, 140], [xG, MB - 12], [xG, MB + 12], [xG + 20 - R() * 40, 262 + R() * 14]], 3.8);
        }
        while (accP >= 1) {
          accP -= 1; flash = 0.35;
          [0, 1, 2].forEach((i) => firlat('na', [[xP - 26 + i * 12 + R() * 6, 150 + R() * 10], [xP - 6 + i * 6, MB - 10], [xP - 6 + i * 6, MB + 12], [xP - 34 + i * 22, 262 + R() * 10]], 1.7));
          [0, 1].forEach((i) => firlat('k', [[xP - 18 + i * 36, 270 + R() * 8], [xP - 3 + i * 6, MB + 12], [xP - 3 + i * 6, MB - 10], [xP - 40 + i * 70, 150 + R() * 14]], 1.7));
        }
      }
      for (let i = ucan.length - 1; i >= 0; i--) {
        const u = ucan[i]; u.t += dt / u.sure;
        if (u.t >= 1) { u.g.remove(); ucan.splice(i, 1); continue; }
        const p = yolda(u.P, u.t); tr(u.g, p[0], p[1]); u.g.setAttribute('opacity', f1(clamp(Math.min(u.t / 0.08, (1 - u.t) / 0.12), 0, 1)));
      }
      flash = Math.max(0, flash - dt);
      atpG.classList.toggle('yok', !atp); atpG.classList.toggle('on', flash > 0);
      atpG.querySelector('text').textContent = atp ? 'ATP' : 'Sin ATP';
      const V = [Na, (1 - Na) / 0.9, Js / S0, Jp / J0];
      el.querySelectorAll('.f04-bar i').forEach((b, i) => { b.style.width = (clamp(V[i], 0, 1) * 100).toFixed(1) + '%'; });
      el.querySelectorAll('.f04-bar [data-v]').forEach((b, i) => { b.textContent = yuzde(V[i]); });
      let c;
      if (!atp) c = Na < 0.8 ? '<b>La bomba se ha detenido.</b> Sin ATP no se puede expulsar el Na⁺: el Na⁺ intracelular aumenta, el gradiente de Na⁺ disminuye y SGLT-2 se hace más lento. El transportador no utiliza ATP, pero su funcionamiento depende del transporte activo primario, que sí lo consume. [[K1 s. 16]]' : '<b>El gradiente ha desaparecido.</b> La concentración intracelular de Na⁺ se ha aproximado a la de la luz tubular; al no quedar fuerza impulsora del Na⁺ hacia el interior, la glucosa tampoco puede entrar en la célula por SGLT-2. El transporte activo secundario no continúa sin el transporte activo primario. [[K1 s. 16]]';
      else if (inh) c = '<b>Inhibidor de SGLT-2 (Nota del Atlas).</b> La bomba funciona y el gradiente de Na⁺ se mantiene; pero, como el transportador está bloqueado, la glucosa no puede entrar en esta célula, permanece en la luz y se elimina por la orina (glucosuria). Este es el mecanismo de acción de las gliflozinas.';
      else if (Na > 0.16) c = '<b>El ATP ha vuelto.</b> La Na⁺/K⁺-ATPasa vuelve a expulsar Na⁺; a medida que desciende el Na⁺ intracelular se restablece el gradiente y SGLT-2 se acelera. [[K1 s. 16]]';
      else c = '<b>Funcionamiento normal.</b> La Na⁺/K⁺-ATPasa basolateral mantiene bajo el Na⁺ intracelular. El gradiente de concentración de Na⁺ entre la luz tubular (concentración alta) y la célula (concentración baja) permite que SGLT-2 introduzca la glucosa junto con el Na⁺ por la membrana apical. La glucosa pasa a la sangre por GLUT-2 de la membrana basolateral, mediante difusión facilitada que no requiere ATP. [[K1 s. 16]]';
      if (c !== son) { cap.innerHTML = REF(c); son = c; }
    };
    tikla(el, (e) => {
      const a = e.target.closest('[data-a]'); if (!a) return;
      if (a.dataset.a === 'atp') atp = !atp;
      if (a.dataset.a === 'inh') inh = !inh;
      if (a.dataset.a === 'sif') { atp = true; inh = false; Na = 0.1; }
      el.querySelector('[data-a="atp"]').textContent = atp ? 'Retirar ATP' : 'Restablecer el ATP';
      el.querySelector('[data-a="inh"]').textContent = inh ? 'Retirar el inhibidor' : 'Añadir inhibidor de SGLT-2';
      el.querySelector('[data-a="inh"]').setAttribute('aria-pressed', String(inh));
      el.querySelector('[data-a="atp"]').setAttribute('aria-pressed', String(!atp));
      if (RM) ciz(0);
    });
    ciz(0);
    return ticker(el, ciz);
  };

  /* ---------- 6. Veziküler taşıma ---------- */
  VIZ.f04_vezikul = (el) => {
    const W = 360, H = 250, R = 26, CX = 180;
    const duz = (Y) => `M-10 ${Y}H${W + 10}`;
    const cukur = (Y, c, dir) => { const h = Math.sqrt(Math.max(0, R * R - c * c)); return `M-10 ${Y}H${f1(CX - h)}A${R} ${R} 0 ${c > 0 ? 1 : 0} ${dir > 0 ? 0 : 1} ${f1(CX + h)} ${Y}H${W + 10}`; };
    const psodo = (Y, Pc, Ri, Ro, g) => {
      const bb = Math.acos(clamp((Pc - Y) / Ro, -1, 1)), a = Math.PI * (1 - g);
      if (a >= bb - 0.01) return duz(Y);
      const s = Math.sin, co = Math.cos, tp = (Ro - Ri) / 2;
      const P = (r, ang, sg) => `${f1(CX + sg * r * s(ang))} ${f1(Pc - r * co(ang))}`;
      return `M-10 ${Y}H${f1(CX - Ro * s(bb))}A${Ro} ${Ro} 0 0 1 ${P(Ro, a, -1)}A${tp} ${tp} 0 0 1 ${P(Ri, a, -1)}A${Ri} ${Ri} 0 ${a < Math.PI / 2 ? 1 : 0} 0 ${P(Ri, a, 1)}A${tp} ${tp} 0 0 1 ${P(Ro, a, 1)}A${Ro} ${Ro} 0 0 1 ${f1(CX + Ro * s(bb))} ${Y}H${W + 10}`;
    };
    const tumsek = (Y, Pcb, Ro) => { const d = Y - Pcb; if (d <= -Ro + 0.5) return duz(Y); const h = Math.sqrt(Math.max(0, Ro * Ro - d * d)); return `M-10 ${Y}H${f1(CX - h)}A${Ro} ${Ro} 0 ${Pcb < Y ? 1 : 0} 1 ${f1(CX + h)} ${Y}H${W + 10}`; };
    const yukari = (d) => `${d}L${W + 10} -10L-10 -10Z`, asagi = (d) => `${d}L${W + 10} ${H + 10}L-10 ${H + 10}Z`;
    const IC = [[-9, -6], [8, -9], [2, 8], [-12, 7], [13, 5], [-2, -14], [0, 0]]; // vezikül içi konumlar
    const MOD = {
      fago: { ad: 'Fagocitosis', sure: 6.2, as: [[0, 'La partícula se acerca a la célula'], [0.8, 'La membrana rodea la partícula'], [3.4, 'Se forma el fagosoma y se lleva hacia el interior']],
        cap: '<b>Fagocitosis.</b> Es la captación por endocitosis de partículas como microbios (bacterias, virus), células y restos celulares. Los neutrófilos y los macrófagos fagocitan así los microbios y los destruyen (capítulo 75). Nota del Atlas: en el dibujo, los pseudópodos rodean la partícula. [[K1 s. 17]]' },
      pino: { ad: 'Pinocitosis', sure: 6, as: [[0, 'Macromoléculas en la superficie de la membrana'], [1, 'Se forma una depresión'], [2.4, 'La membrana rodea la sustancia'], [3.6, 'Se forma la vesícula y se lleva hacia el interior']],
        cap: '<b>Pinocitosis.</b> Es la captación de macromoléculas por endocitosis. La vesícula lleva al interior, junto con la sustancia, una pequeña cantidad de LEC (puntos pequeños). El ejemplo del libro es el paso de la IgA de la leche materna a través de la membrana en el intestino del recién nacido (Nota del Atlas: en el ser humano, la mayor parte de la IgA de la leche no se absorbe y ejerce su acción protectora en la luz intestinal). [[K1 s. 16–17]]' },
      res: { ad: 'Mediada por receptor', sure: 6.4, as: [[0, 'La sustancia se une a su receptor'], [1.4, 'Se forma una depresión'], [2.8, 'La membrana rodea el complejo'], [4, 'Se forma la vesícula y se lleva hacia el interior']],
        cap: '<b>Endocitosis mediada por receptor.</b> La sustancia se une primero a su receptor en la cara externa de la membrana; el complejo receptor-sustancia se internaliza por endocitosis. El hierro y el colesterol se transportan por esta vía. [[K1 s. 17]]' },
      ekzo: { ad: 'Exocitosis', sure: 5.8, as: [[0, 'La vesícula se acerca a la membrana'], [1.4, 'Se ancla mediante proteínas SNARE'], [2.2, 'Se fusiona con la membrana'], [3.2, 'El contenido se libera al LEC']],
        cap: '<b>Exocitosis.</b> Es lo inverso de la endocitosis y también consume energía: la vesícula llega a la membrana, se fusiona con la bicapa de fosfolípidos mediante interacciones de proteínas llamadas SNARE y libera su contenido al LEC. Los neurotransmisores y las hormonas se liberan por esta vía. [[K1 s. 17]]' },
      trans: { ad: 'Transcitosis', sure: 8, as: [[0, 'Endocitosis en una cara'], [3.2, 'La vesícula atraviesa la célula'], [4.8, 'Exocitosis en la otra cara']],
        cap: '<b>Transcitosis.</b> La sustancia se capta por endocitosis en una cara de la célula, atraviesa la célula dentro de una vesícula y se libera por exocitosis en la otra cara. [[K1 s. 17]]' },
    };
    el.innerHTML = `<div class="viz-head"><div class="seg" role="group" aria-label="Tipo de transporte vesicular">${Object.entries(MOD).map(([id, m]) => `<button type="button" data-v="${id}" aria-pressed="false">${m.ad}</button>`).join('')}</div><button type="button" class="btn ghost play">Reproducir de nuevo</button></div>
      <div class="f04-vez">
        <svg class="f04-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Pasos del transporte vesicular"></svg>
        <ol class="f04-asama"></ol>
      </div>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot">${REF('Dibujo esquemático: el grosor de la membrana y el tamaño de la vesícula no están a escala; los pasos siguen las definiciones del libro. Los pseudópodos de la fagocitosis son una Nota del Atlas. [[K1 s. 16–17]]')}</p>`;
    const svg = el.querySelector('svg'), asama = el.querySelector('.f04-asama'), cap = el.querySelector('.viz-cap');
    let mod = 'pino', T = 0, run = !RM, Q = {};
    const zar = (cls = '') => `<path class="f04-zd ${cls}"/><path class="f04-zi ${cls}"/>`;
    const kur = () => {
      const m = MOD[mod];
      el.querySelectorAll('[data-v]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.v === mod)));
      const tr2 = mod === 'trans';
      const icerik = mod === 'fago' ? '<rect class="f04-bak" x="-16" y="-9.5" width="32" height="19" rx="9.5"/><circle class="f04-bak-i" cx="-6" r="2.2"/><circle class="f04-bak-i" cx="6" cy="2" r="2.2"/>'
        : mod === 'ekzo' ? IC.slice(0, 6).map(() => '<circle class="f04-nt" r="3.4"/>').join('')
          : mod === 'res' ? [0, 1, 2].map(() => '<g class="f04-res"><path d="M0 0V-8M0 -8L-4.5 -12.5M0 -8L4.5 -12.5"/></g><circle class="f04-ligd" r="3.6"/>').join('')
            : [0, 1, 2].map(() => '<ellipse class="f04-mak" rx="6" ry="4"/>').join('') + (mod === 'pino' ? [0, 1, 2, 3].map(() => '<circle class="f04-svd" r="2"/>').join('') : '');
      svg.innerHTML = `<rect class="f04-icf" width="${W}" height="${H}"/>
        <path class="f04-ecf e1"/>${tr2 ? '<path class="f04-ecf e2"/>' : ''}
        <g class="f04-vz" opacity="0"><circle class="f04-ecf"/><circle class="f04-zd"/><circle class="f04-zi"/></g>
        <g class="f04-z1">${zar()}</g>${tr2 ? `<g class="f04-z2">${zar()}</g>` : ''}
        <g class="f04-snare" opacity="0"><path d="M${CX - 10} 0l-3 3 6 3-6 3 6 3-3 3M${CX + 10} 0l-3 3 6 3-6 3 6 3-3 3"/></g>
        <g class="f04-ic">${icerik}</g>
        <text class="f04-bol" x="10" y="17">${tr2 ? 'LEC (una cara)' : 'Extracelular (LEC)'}</text>
        <text class="f04-bol" x="10" y="${tr2 ? 136 : H - 8}">Intracelular (LIC)</text>${tr2 ? `<text class="f04-bol" x="10" y="${H - 8}">LEC (otra cara)</text>` : ''}`;
      Q = { e1: svg.querySelector('.e1'), e2: svg.querySelector('.e2'), z1: [...svg.querySelectorAll('.f04-z1 path')], z2: [...svg.querySelectorAll('.f04-z2 path')], vz: svg.querySelector('.f04-vz'), vc: [...svg.querySelectorAll('.f04-vz circle')], sn: svg.querySelector('.f04-snare'), ic: [...svg.querySelector('.f04-ic').children] };
      asama.innerHTML = m.as.map(([, a]) => `<li>${a}</li>`).join('');
      cap.innerHTML = REF(m.cap);
      T = RM ? m.sure : 0; run = !RM;
      ciz();
    };
    const zarYaz = (P, d) => P.forEach((p) => p.setAttribute('d', d));
    const vez = (x, y, r, op = 1) => { Q.vz.setAttribute('opacity', op); Q.vc.forEach((c) => { c.setAttribute('cx', f1(x)); c.setAttribute('cy', f1(y)); c.setAttribute('r', r); }); };
    const ciz = () => {
      const m = MOD[mod];
      let si = 0; m.as.forEach(([ta], i) => { if (T >= ta) si = i; });
      [...asama.children].forEach((li, i) => { li.classList.toggle('on', i === si); li.classList.toggle('gec', i < si); });
      Q.vz.setAttribute('opacity', 0);
      if (mod === 'pino' || mod === 'res' || mod === 'trans') {
        const Y = mod === 'trans' ? 66 : 96, d0 = mod === 'res' ? 0.4 : 0, tP = 3.6 + d0 - (mod === 'trans' ? 0.4 : 0);
        const t1 = (mod === 'trans' ? 1 : 1 + d0), t2 = t1 + (mod === 'trans' ? 1.2 : 1.4), cm = 0.985 * R;
        let c = -R; if (T > t1) c = T < t2 ? lerp(-R, 0, ease((T - t1) / (t2 - t1))) : lerp(0, cm, ease((T - t2) / (tP - t2)));
        let mx = CX, my;
        if (T < tP) { zarYaz(Q.z1, cukur(Y, c, 1)); Q.e1.setAttribute('d', yukari(cukur(Y, c, 1))); my = Y + c; }
        else {
          zarYaz(Q.z1, duz(Y)); Q.e1.setAttribute('d', yukari(duz(Y)));
          if (mod === 'trans') {
            const Y2 = 196;
            if (T < 4.8) { my = lerp(Y + cm, Y2 - cm, ease((T - tP) / (4.8 - tP))); vez(mx, my, R); zarYaz(Q.z2, duz(Y2)); Q.e2.setAttribute('d', asagi(duz(Y2))); }
            else { const c2 = lerp(cm, -R, ease((T - 4.8) / 1.4)); my = Y2 - c2; zarYaz(Q.z2, cukur(Y2, c2, -1)); Q.e2.setAttribute('d', asagi(cukur(Y2, c2, -1))); }
          } else { my = lerp(Y + cm, Y + 110, ease((T - tP) / 1.6)); vez(mx, my, R); }
        }
        if (mod === 'trans' && T < tP) { zarYaz(Q.z2, duz(196)); Q.e2.setAttribute('d', asagi(duz(196))); }
        const sal = mod === 'trans' ? ease((T - 5.0) / 1.6) : 0;
        if (mod === 'res') {
          const kum = ease((T - 0.1) / 1.2), lb = ease((T - 0.2) / 1.0);
          const DAG = [80, 175, 285];
          [0, 1, 2].forEach((i) => {
            const th = (i - 1) * 0.66, rr = R - 5;
            const ax = mx + rr * Math.sin(th), ay = my + rr * Math.cos(th);
            const x = lerp(DAG[i], ax, kum), y = lerp(Y - 5, ay, kum), rot = lerp(0, (-th * 180) / Math.PI, kum);
            Q.ic[i * 2].setAttribute('transform', `translate(${f1(x)},${f1(y)}) rotate(${f1(rot)})`);
            const tx = x + 15 * Math.sin((rot * Math.PI) / 180), ty = y - 15 * Math.cos((rot * Math.PI) / 180);
            const l0 = [DAG[i] + (i - 1) * 18, 20 + i * 9];
            Q.ic[i * 2 + 1].setAttribute('cx', f1(lerp(l0[0], tx, lb))); Q.ic[i * 2 + 1].setAttribute('cy', f1(lerp(l0[1], ty, lb)));
          });
        } else {
          Q.ic.forEach((e, i) => {
            const [ox, oy] = IC[i % IC.length], x0 = mx + ox, y0 = my + oy;
            const x = lerp(x0, CX + (i - (Q.ic.length - 1) / 2) * 26, sal), y = lerp(y0, 214 + (i % 2) * 12, sal);
            e.setAttribute('cx', f1(x)); e.setAttribute('cy', f1(y));
            e.setAttribute('opacity', f1(clamp(T / 0.5, 0, 1)));
          });
        }
      } else if (mod === 'fago') {
        const Y = 132, Ri = 24, Ro = 37, Pc = Y - 26;
        let px = CX, py;
        if (T < 0.8) { zarYaz(Q.z1, duz(Y)); Q.e1.setAttribute('d', yukari(duz(Y))); py = lerp(26, Pc, ease(T / 0.8)); }
        else if (T < 3.4) { const g = lerp(0.2, 0.97, ease((T - 0.8) / 2.6)), d = psodo(Y, Pc, Ri, Ro, g); zarYaz(Q.z1, d); Q.e1.setAttribute('d', yukari(d)); py = Pc; }
        else { const f = ease((T - 3.4) / 1.6), d = tumsek(Y, lerp(Pc, Y + Ro, f), Ro); zarYaz(Q.z1, d); Q.e1.setAttribute('d', yukari(d)); py = lerp(Pc, Y + 74, f); vez(CX, py, Ri); }
        Q.ic.forEach((e) => e.setAttribute('transform', `translate(${f1(px)},${f1(py)})`));
      } else if (mod === 'ekzo') {
        const Y = 100, cm = 0.985 * R, dock = Y + R + 16;
        let my, sal = 0;
        if (T < 1.4) my = lerp(Y + 132, dock, ease(T / 1.4));
        else if (T < 2.2) my = dock;
        else if (T < 2.8) my = lerp(dock, Y + cm, ease((T - 2.2) / 0.6));
        if (T < 2.8) { zarYaz(Q.z1, duz(Y)); Q.e1.setAttribute('d', yukari(duz(Y))); vez(CX, my, R); }
        else { const c = lerp(cm, -R, ease((T - 2.8) / 1.2)); my = Y + c; zarYaz(Q.z1, cukur(Y, c, 1)); Q.e1.setAttribute('d', yukari(cukur(Y, c, 1))); sal = ease((T - 3.0) / 1.7); }
        Q.sn.setAttribute('opacity', T < 1.4 ? 0 : T < 2.8 ? f1(clamp((T - 1.4) / 0.4, 0, 1)) : 0);
        Q.sn.setAttribute('transform', `translate(0,${f1(Y + 2)})`);
        Q.ic.forEach((e, i) => {
          const [ox, oy] = IC[i], x = lerp(CX + ox, CX + (i - 2.5) * 34, sal), y = lerp(my + oy, 30 + (i % 3) * 16, sal);
          e.setAttribute('cx', f1(x)); e.setAttribute('cy', f1(y));
        });
      }
    };
    tikla(el, (e) => {
      const b = e.target.closest('[data-v]'); if (b) { if (b.dataset.v !== mod) { mod = b.dataset.v; kur(); } return; }
      if (e.target.closest('.play')) { T = 0; run = true; ciz(); }
    });
    kur();
    return ticker(el, (dt) => { if (!run) return; T = Math.min(MOD[mod].sure, T + dt); if (T >= MOD[mod].sure) run = false; ciz(); });
  };
})();
