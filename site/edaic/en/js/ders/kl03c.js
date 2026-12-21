(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.kl03c_pci_atlas22 = el => SEKIL.cizim(el, {
    baslik: 'Balloon and coronary stents',
    giris: 'Compare the plaque and vessel wall in each view. Green indicates the coating. [[K7 s. 733]]',
    gorunumler: [{ ad: 'Balloon and coronary stents', resim: '../img/klinik/03c-stent.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 478, y: 84, ad: 'Angioplasty balloon', metin: 'In the top view the inflated balloon widens the narrowed segment. [[K7 s. 733]]' },
        { x: 952, y: 122, ad: 'Guidewire', metin: 'The thin wire extends beyond the balloon tip. [[K7 s. 733]]' },
        { x: 280, y: 122, ad: 'Marker band', metin: 'Two bands help locate the balloon. [[K7 s. 733]]' },
        { x: 432, y: 188, ad: 'Atheromatous plaque', metin: 'Follow the yellow area between balloon and vessel wall. [[K7 s. 733]]' },
        { x: 450, y: 328, ad: 'Bare metal stent', metin: 'The silver mesh in the middle supports the vessel wall. [[K7 s. 733]]' },
        { x: 630, y: 558, ad: 'Drug-eluting stent', metin: 'Green represents the drug coating in the lower view. [[K7 s. 733]]' },
        { x: 112, y: 284, ad: 'Vessel wall', metin: 'The red layers surround the lumen. [[K7 s. 733]]' }
      ]
    }]
  });

  VIZ.kl03c_angina_atlas22 = el => SEKIL.cizim(el, {
    baslik: 'Anginal pain and radiation',
    giris: 'Find possible sites of pain on the front and back views. [[K7 s. 725–726]]',
    gorunumler: [{ ad: 'Anginal pain and radiation', resim: '../img/klinik/03c-angina-yayilim.webp', en: 1024, boy: 683, kirp: [0, 0, 1024, 492],
      noktalar: [
        { x: 252, y: 232, ad: 'Retrosternal area', metin: 'Pressure is often felt behind the sternum. [[K7 s. 725–726]]' },
        { x: 256, y: 80, ad: 'Neck and jaw', metin: 'Pain may radiate to the neck and lower jaw. [[K7 s. 725–726]]' },
        { x: 426, y: 376, ad: 'Medial left arm', metin: 'In the front view the patient’s left arm is on your right. [[K7 s. 725–726]]' },
        { x: 254, y: 376, ad: 'Epigastrium', metin: 'Discomfort may be felt in the upper abdomen below the sternum. [[K7 s. 725–726]]' },
        { x: 770, y: 206, ad: 'Interscapular area', metin: 'On the back view, look between the shoulder blades. [[K7 s. 725–726]]' }
      ]
    }]
  });

  VIZ.kl03c_test_atlas22 = el => SEKIL.cizim(el, {
    baslik: 'Monitoring during exercise ECG',
    giris: 'The diagram shows the test setup. Electrode positions are illustrative. [[K7 s. 736]]',
    gorunumler: [{ ad: 'Monitoring during exercise ECG', resim: '../img/klinik/03c-efor-testi.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 534, y: 176, ad: 'Chest electrodes', metin: 'Follow the leads from the chest electrodes. [[K7 s. 736]]' },
        { x: 576, y: 122, ad: 'Shoulder region', metin: 'Some electrodes are moved to the torso for exercise testing. [[K7 s. 736]]' },
        { x: 626, y: 184, ad: 'Blood pressure cuff', metin: 'The upper arm cuff tracks blood pressure during exercise. [[K7 s. 736]]' },
        { x: 410, y: 590, ad: 'Treadmill', metin: 'The workload can increase in stages as the patient walks. [[K7 s. 736]]' },
        { x: 110, y: 186, ad: 'ECG monitor', metin: 'The tracing shows electrical changes during exercise. [[K7 s. 736]]' },
        { x: 880, y: 250, ad: 'Defibrillator', metin: 'The device sits on the emergency trolley on the right. [[K7 s. 736]]' }
      ]
    }]
  });

  const O = (id) => KL03C_OKUMA[id];
  const fm = (v, n = 2) => v.toFixed(n);
  const TAU = Math.PI * 2;
  const g = (u, c, w) => Math.exp(-Math.pow((u - c) / w, 2));

  /* ---------- ortak çizim yardımcıları ---------- */
  const P = (S, d, o = {}) => `<path d="${d}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w ?? 2};opacity:${o.op ?? 1};stroke-linejoin:round;stroke-linecap:round${o.kesik ? ';stroke-dasharray:5 4' : ''}"/>`;
  const EL = (S, cx, cy, rx, ry, o = {}) => `<ellipse cx="${S.f(cx)}" cy="${S.f(cy)}" rx="${S.f(rx)}" ry="${S.f(ry)}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w ?? 1.5};opacity:${o.op ?? 1}"${o.r ? ` transform="rotate(${S.f(o.r)} ${S.f(cx)} ${S.f(cy)})"` : ''}/>`;
  const G = (x, y, ic, k = 1) => `<g transform="translate(${x} ${y})${k !== 1 ? ` scale(${k})` : ''}">${ic}</g>`;
  // Damar: dış çizgi duvar, iç çizgi kan (lümen)
  const damar = (S, d, w, duvar = 'crit', kan = 'crit-soft') => P(S, d, { renk: duvar, w }) + P(S, d, { renk: kan, w: Math.max(1, w - 5) });
  const yol = (S, pts) => S.d(pts);
  // Sabit boyutlu yazı (dar ekranda büyümez; sıkışık şemalar için, ≥12 px)
  const T = (S, x, y, s, o = {}) => {
    const sat = Array.isArray(s) ? s : [s], lh = o.lh || 15;
    const c = (o.c || '').split(' ').filter(Boolean).map((k) => 'sk-' + k).join(' ');
    return `<text x="${S.f(x)}" y="${S.f(y)}" class="sk-t ${c}" style="font-size:${o.fs || 12.5}px${o.renk ? ';fill:' + S.renk(o.renk) : ''}"${o.a ? ` text-anchor="${o.a}"` : ''}>${sat.map((l, i) => `<tspan x="${S.f(x)}" dy="${i ? lh : 0}">${l}</tspan>`).join('')}</text>`;
  };
  const nabiz = (t, per) => { const u = (((t % per) + per) % per) / per; return u < 0.38 ? Math.sin((Math.PI * u) / 0.38) : 0; };
  // Sol ventrikül uzun eksen kesiti (taban üstte, apeks altta)
  const lvYol = (cx, top, w, h) => `M${cx - w} ${top} C${cx - w} ${top + h * 0.62} ${cx - w * 0.35} ${top + h} ${cx} ${top + h} C${cx + w * 0.35} ${top + h} ${cx + w} ${top + h * 0.62} ${cx + w} ${top} Z`;

  // Oksijen sunumu / gereksinimi çubukları (taban değeri kesik çizgiyle)
  function dengeCubuk(S, x, y, w, sun, ger, taban) {
    const sat = (yy, ad, v, r, b) => {
      let s = S.t(x, yy, ad, { c: 'b k' }) + S.kutu(x, yy + 8, w, 14, { dolgu: 'paper', renk: 'line', r: 7, w: 1.2 }) + S.kutu(x, yy + 8, Math.max(14, w * v), 14, { dolgu: r, renk: r, r: 7, w: 1.2 });
      if (b != null) s += S.cizgi([ [x + w * b, yy + 4], [x + w * b, yy + 26]], { renk: 'ink', w: 1.6, kesik: true });
      return s;
    };
    const isk = ger > sun + 0.02;
    return sat(y, 'O₂ supply', sun, 'basic', taban && taban[0]) + sat(y + 46, 'O₂ demand', ger, 'warn', taban && taban[1]) +
      S.rozet(x + w / 2, y + 96, isk ? 'Ischaemia' : 'Balance', isk ? { dolgu: 'crit-soft', renk: 'crit', w: 96 } : { dolgu: 'ok-soft', renk: 'ok', w: 96 });
  }

  /* 1 · Sunum–gereksinim dengesi: aort kökü, koroner arter ve miyokart dilimi */
  VIZ.kl03c_denge = (el) => {
    const A = {
      normal: { sun: 0.72, ger: 0.6 }, ateroskleroz: { sun: 0.4, ger: 0.6, plak: 1 }, hipo: { sun: 0.42, ger: 0.6, soluk: 1 },
      tasikardi: { sun: 0.7, ger: 0.92, hiz: 1, kalin: 1 }, kapak: { sun: 0.48, ger: 0.86, kapak: 1, kalin: 1 }
    };
    const metin = {
      normal: 'There is no ischaemia unless demand exceeds supply. [[K7 s. 724]]',
      ateroskleroz: O('denge')[0][1] + ' By far the most common cause is atherosclerosis. [[K7 s. 724]]',
      hipo: O('denge')[0][1], tasikardi: O('denge')[1][1],
      kapak: O('denge')[2][1] + ' Ischaemia can result from increased demand, decreased supply or a combination of both. [[K7 s. 724]]'
    };
    function sahne(S, t, c) {
      const per = c.hiz ? 0.45 : 0.9, k = nabiz(t, per), kal = c.kalin ? 12 : 0;
      const top = 178, bot = 250 + kal + 4 * k, isk = c.ger > c.sun + 0.02;
      let s = '';
      // aort ve kapak
      s += damar(S, 'M46 270 V72 Q46 28 92 28 H210', 34);
      s += S.akis([ [46, 266], [46, 80], [70, 34], [210, 28]], t, { renk: c.soluk ? 'muted' : 'crit', n: 6, r: 3, hiz: c.kapak ? 0.18 : 0.35 });
      const kw = c.kapak ? 6 : 2.4, kr = c.kapak ? 'muted' : 'warn', ac = c.kapak ? 3 : 9 * (1 - k * 0.2);
      s += P(S, `M32 238 Q38 222 ${46 - ac / 2} 220`, { renk: kr, w: kw }) + P(S, `M60 238 Q54 222 ${46 + ac / 2} 220`, { renk: kr, w: kw });
      // miyokart dilimi: epikard üstte, subendokard altta
      s += P(S, `M118 ${top} Q236 ${top - 12} 352 ${top - 2} L352 ${bot} Q236 ${bot - 10} 118 ${bot} Z`, { dolgu: 'warn-soft', renk: 'warn', w: 1.8 });
      s += P(S, `M118 ${bot - 22} Q236 ${bot - 32} 352 ${bot - 22} L352 ${bot} Q236 ${bot - 10} 118 ${bot} Z`, isk ? { dolgu: 'crit-soft', renk: 'crit', w: 1.4 } : { dolgu: 'warn-soft', renk: 'warn', w: 1, op: 0.7 });
      // koroner arter (ostium kapak hizasının hemen üstünde) ve delici dallar
      [196, 258, 318].forEach((x) => { s += damar(S, `M${x} 162 V${bot - 24}`, 7); });
      s += damar(S, 'M62 196 C104 196 116 160 160 157 S 290 157 352 161', 18);
      const n = Math.round(2 + 6 * c.sun);
      s += S.akis([ [64, 196], [108, 190], [160, 158], [250, 157], [352, 161]], t, { renk: c.soluk ? 'muted' : 'crit', n, r: 3, hiz: 0.2 + 0.25 * c.sun });
      if (c.plak) s += EL(S, 232, 151.5, 24, 4.2, { dolgu: 'accent', renk: 'accent', w: 1 }) + EL(S, 232, 163, 24, 4.2, { dolgu: 'accent', renk: 'accent', w: 1 });
      // etiketler
      s += S.t(40, 18, 'Aorta', { c: 'b k' }) + S.t(8, 292, c.kapak ? 'Valve stenosis' : 'Aortic valve', { c: 'k b', renk: c.kapak ? 'crit' : 'muted' });
      s += S.t(352, 142, 'Coronary artery', { a: 'end', c: 'b k' }) + S.t(124, top + 20, 'Epicardium', { c: 'k m' });
      s += S.t(124, bot + 18, isk ? 'Subendocardial ischaemia' : 'Subendocardium', { c: 'k b', renk: isk ? 'crit' : 'muted' });
      if (c.plak) s += S.t(232, 132, 'Plaque', { a: 'middle', c: 'k b', renk: 'accent' });
      return s;
    }
    return SEKIL.sahne(el, {
      baslik: 'Oxygen supply and demand', vb: [640, 300], vbDar: [360, 462], hareket: true, sure: 9,
      secenek: { id: 'n', ad: 'Cause', liste: [
        { d: 'normal', ad: 'Balance' }, { d: 'ateroskleroz', ad: 'Coronary atherosclerosis / thrombosis / vasospasm' },
        { d: 'hipo', ad: 'Severe hypotension, hypoxaemia, anaemia' }, { d: 'tasikardi', ad: 'Severe hypertension or tachycardia' },
        { d: 'kapak', ad: 'Severe aortic stenosis / regurgitation' }] },
      ciz: (S, t, p) => {
        const c = A[p.n];
        const not = c.soluk ? 'Pressure ↓ · blood O₂ ↓' : c.kapak ? 'Thick wall + valve stenosis' : c.hiz ? 'Fast heart + thick wall' : c.plak ? 'Lumen narrows' : '';
        if (S.dar) return G(4, 4, sahne(S, t, c), 0.98) + dengeCubuk(S, 24, 318, 312, c.sun, c.ger, [0.72, 0.6]) + S.t(24, 446, not, { c: 'k b', renk: 'warn' });
        return G(6, 4, sahne(S, t, c)) + dengeCubuk(S, 410, 70, 210, c.sun, c.ger, [0.72, 0.6]) + S.t(410, 206, not, { c: 'k b', renk: 'warn' });
      },
      metin: (p) => metin[p.n]
    });
  };

  /* 2 · Angina tipleri: damar lezyonu + gün içi gereksinim/eşik */
  (function () {
    VIZ.kl03c_angina = (el) => SEKIL.sahne(el, {
      baslik: 'Types of angina: lesion and attack pattern', vb: [640, 190], vbDar: [360, 340], hareket: true, sure: 18,
      secenek: { id: 'a', ad: 'Type', liste: [{ d: 'k', ad: 'Unstable' }, { d: 's', ad: 'Chronic stable' }, { d: 'v', ad: 'Vasospastic (Prinzmetal)' }, { d: 'z', ad: 'Silent' }] },
      ciz: (S, t, p) => (S.dar ? G(30, 4, damarSahne(S, t, p.a)) + G(14, 176, grafikSahne(S, t, p.a), 1.08)
        : G(8, 22, damarSahne(S, t, p.a)) + G(324, 22, grafikSahne(S, t, p.a))),
      metin: (p) => ({
        k: O('angina')[0][1] + ' Pathology commonly shows plaque rupture with platelet aggregates or thrombus, and vasospasm; critical stenosis is present in more than 80% of patients. [[K7 s. 725]]',
        s: O('angina')[1][1], v: O('angina')[2][1], z: O('angina')[3][1]
      }[p.a])
    });
    const D = (u) => 0.22 + 0.42 * g(u, 0.2, 0.035) + 0.56 * g(u, 0.38, 0.035) + 0.2 * g(u, 0.55, 0.03) + 0.42 * g(u, 0.7, 0.035) + 0.62 * g(u, 0.86, 0.035);
    const TH = {
      s: () => 0.66, z: () => 0.66,
      v: (u) => 0.66 - 0.5 * g(u, 0.12, 0.045) - 0.42 * g(u, 0.56, 0.04),
      k: (u) => 0.86 - 0.7 * u
    };
    const AD = { k: 'Plaque rupture + thrombus', s: 'Fixed stenosis', v: 'Spasm at an existing stenosis', z: 'Fixed stenosis' };
    function damarSahne(S, t, a) {
      let s = '';
      const h = a === 'k' ? 30 : a === 'v' ? 18 : 34;
      const sp = a === 'v' ? 24 * Math.pow(0.5 + 0.5 * Math.sin(t * 1.4), 2) : 0;
      s += P(S, 'M6 14 H294 V30 H6 Z', { dolgu: 'crit-soft', renk: 'crit', w: 1.2 }) + P(S, 'M6 82 H294 V98 H6 Z', { dolgu: 'crit-soft', renk: 'crit', w: 1.2 });
      s += P(S, `M96 82 C120 ${82 - h * 1.35} 180 ${82 - h * 1.35} 204 82 Z`, { dolgu: 'accent-soft', renk: 'accent', w: 1.6 });
      if (a === 'k') {
        s += P(S, `M104 ${82 - h * 0.7} C122 ${82 - h * 1.02} 138 ${82 - h * 1.02} 142 ${82 - h}`, { renk: 'accent', w: 3.5 }) + P(S, `M160 ${82 - h} C170 ${82 - h * 0.98} 186 ${82 - h * 0.9} 196 ${82 - h * 0.6}`, { renk: 'accent', w: 3.5 });
        s += EL(S, 152, 82 - h - 8, 24, 10, { dolgu: 'crit', renk: 'crit', w: 1 });
        [ [140, 82 - h - 10], [152, 82 - h - 14], [164, 82 - h - 7], [148, 82 - h - 4]].forEach(([x, y]) => { s += S.daire(x, y, 2.4, { dolgu: 'paper', renk: 'paper', w: 0.5 }); });
      } else if (a === 's' || a === 'z') s += P(S, `M104 ${82 - h * 0.7} C124 ${82 - h * 1.05} 176 ${82 - h * 1.05} 196 ${82 - h * 0.7}`, { renk: 'accent', w: 4 });
      if (a === 'v') s += P(S, `M98 30 C122 ${30 + sp * 1.3} 178 ${30 + sp * 1.3} 202 30 Z`, { dolgu: 'crit-soft', renk: 'crit', w: 1.8 });
      const ust = 30 + sp, alt = 82 - h - (a === 'k' ? 16 : 0), m = (ust + alt) / 2;
      s += S.akis([ [8, 56], [96, 56], [150, m], [204, 56], [294, 56]], t, { renk: 'crit', n: 7, r: 3, hiz: 0.3 });
      s += S.t(150, 120, AD[a], { a: 'middle', c: 'b k', renk: a === 'k' ? 'crit' : 'ink' });
      return s;
    }
    function grafikSahne(S, t, a) {
      const x0 = 34, x1 = 296, y0 = 14, y1 = 124, X = (u) => x0 + u * (x1 - x0), Y = (v) => y1 - v * (y1 - y0), th = TH[a];
      let s = S.cizgi([ [x0, y0 - 4], [x0, y1], [x1, y1]], { renk: 'ink', w: 1.4 });
      const N = 160, us = Array.from({ length: N + 1 }, (_, i) => i / N);
      // eşiğin aşıldığı bölgeler = atak
      let run = [], atak = [];
      us.forEach((u) => { if (D(u) > th(u)) run.push(u); else if (run.length) { atak.push(run); run = []; } });
      if (run.length) atak.push(run);
      atak.forEach((r) => {
        const ust = r.map((u) => [X(u), Y(Math.min(1.05, D(u)))]), alt = r.slice().reverse().map((u) => [X(u), Y(th(u))]);
        s += P(S, yol(S, ust.concat(alt)) + 'Z', { dolgu: 'crit-soft', renk: 'crit', w: 1 });
        const um = r[Math.floor(r.length / 2)];
        s += a === 'z' ? S.t(X(um), Y(D(um)) - 8, 'ST↓', { a: 'middle', c: 'k b', renk: 'clin' }) : S.daire(X(um), Y(Math.min(1.05, D(um))) - 9, 4.5, { dolgu: 'crit', renk: 'paper' });
      });
      s += S.cizgi(us.map((u) => [X(u), Y(th(u))]), { renk: 'basic', w: 2.2, kesik: true });
      s += S.cizgi(us.map((u) => [X(u), Y(Math.min(1.05, D(u)))]), { renk: 'warn', w: 2.4 });
      const uc = (t / 9) % 1;
      s += S.cizgi([ [X(uc), y0], [X(uc), y1]], { renk: 'muted', w: 1, soluk: true }) + S.daire(X(uc), Y(Math.min(1.05, D(uc))), 4, { dolgu: D(uc) > th(uc) ? 'crit' : 'warn', renk: 'paper' });
      s += S.t(x1, y0 - 2, 'Demand', { a: 'end', c: 'k b', renk: 'warn' }) + S.t(x0 + 6, Y(th(0)) - 7, 'Supply threshold', { c: 'k b', renk: 'basic' });
      s += S.t(x0 + 4, y1 + 18, a === 'k' ? 'Days, weeks →' : 'Over the day →', { c: 'k m' });
      if (a === 'v') s += S.t(X(0.12), Y(0.36), 'at rest', { a: 'middle', c: 'k', renk: 'crit' });
      if (a === 'k') s += S.t(x1, y1 + 18, 'at rest', { a: 'end', c: 'k b', renk: 'crit' });
      if (a === 'z') s += S.t(x1, y1 + 18, 'No pain', { a: 'end', c: 'k b', renk: 'clin' });
      return s;
    }
  })();

  /* 3 · Darlık ve akım */
  (function () {
    const rest = (x) => (x < 85 ? 30 : 30 * (100 - x) / 15);
    const mx = (x, k) => { const f = x <= 50 ? 100 : x <= 70 ? 100 - (x - 50) * 2.25 : 55 * (100 - x) / 30; return k === 'var' ? Math.min(100, f + 20) : f; };
    VIZ.kl03c_darlik = (el) => SEKIL.grafik(el, {
      baslik: 'Rest and exercise flow by percentage stenosis', vb: [640, 340], vbDar: [380, 380],
      x: { min: 0, max: 100, ad: 'Stenosis (%)', adimlar: [0, 25, 50, 70, 75, 100] },
      y: { min: 0, max: 100, ad: 'Relative coronary flow', adimlar: [0, 50, 100] },
      param: [{ id: 'd', ad: 'Stenosis', min: 0, max: 95, adim: 1, deger: 40, birim: '%' }],
      secenek: { id: 'k', ad: 'Collateral', liste: [{ d: 'yok', ad: 'No collaterals' }, { d: 'var', ad: 'Extensive collaterals' }] },
      egriler: [
        { f: (x) => rest(x), ad: 'Resting flow', renk: 'accent', adYer: 0.2 },
        { f: (x, p) => mx(x, p.k), ad: 'Exercise flow (max.)', renk: 'warn', adYer: 0.4 }
      ],
      yatay: () => [{ y: 30, ad: 'Resting demand', renk: 'muted' }, { y: 80, ad: 'Exercise demand', renk: 'warn' }],
      bolgeler: () => [{ x1: 50, x2: 75, ad: 'Symptom threshold 50–75%', renk: 'warn-soft' }],
      dikey: () => [{ x: 70, ad: '70%' }],
      noktalar: (p) => [{ x: p.d, y: rest(p.d), renk: 'accent' }, { x: p.d, y: mx(p.d, p.k), renk: 'warn' }],
      ek: (S, p, X, Y) => {
        // Uzunlamasına koroner kesiti: darlık + genişleyen distal yatak
        const x1 = X(3), x2 = X(40), yt = Y(22), yb = Y(5), h = yb - yt, wl = h * 0.17, L = h - 2 * wl;
        const dep = (L / 2) * (p.d / 100), a = x1 + (x2 - x1) * 0.25, b = x1 + (x2 - x1) * 0.62, cy = yt + h / 2;
        let s = P(S, `M${x1} ${yt}H${x2}V${yt + wl}H${x1}Z`, { dolgu: 'crit-soft', renk: 'crit', w: 1 }) + P(S, `M${x1} ${yb - wl}H${x2}V${yb}H${x1}Z`, { dolgu: 'crit-soft', renk: 'crit', w: 1 });
        if (dep > 0.5) {
          s += P(S, `M${a} ${yt + wl}C${a + (b - a) * 0.3} ${yt + wl + dep * 1.3} ${a + (b - a) * 0.7} ${yt + wl + dep * 1.3} ${b} ${yt + wl}Z`, { dolgu: 'accent-soft', renk: 'accent', w: 1.2 });
          s += P(S, `M${a} ${yb - wl}C${a + (b - a) * 0.3} ${yb - wl - dep * 1.3} ${a + (b - a) * 0.7} ${yb - wl - dep * 1.3} ${b} ${yb - wl}Z`, { dolgu: 'accent-soft', renk: 'accent', w: 1.2 });
        }
        const gen = 2 + 4.5 * Math.min(p.d, 70) / 70;
        [-1, 0, 1].forEach((k) => { s += damar(S, `M${x2} ${cy}C${x2 + 10} ${cy} ${x2 + 14} ${cy + k * h * 0.32} ${x2 + 28} ${cy + k * h * 0.38}`, gen + 4); });
        return s + S.t((x1 + x2) / 2, yt - 4, 'Stenosis (%): ' + p.d + (p.d >= 70 ? ' · distal bed maximally dilated' : ''), { a: 'middle', c: 'k', renk: p.d >= 70 ? 'crit' : 'muted' });
      },
      okuma: (p) => (p.d < 50 ? O('darlik')[0][1] : p.d < 70 ? 'Symptoms usually appear at 50–75% obstruction. [[K7 s. 726]]' : O('darlik')[1][1]) +
        (p.k === 'var' ? ' ' + O('darlik')[2][1] : '') + (mx(p.d, p.k) < 80 ? ' Exercise flow is below exercise demand: ischaemia on exertion.' : '')
    });
  })();

  /* 4 · İlaç etkileri: ven → sol ventrikül → aort/arteriyol, koroner arter */
  (function () {
    VIZ.kl03c_ilac = (el) => SEKIL.sahne(el, {
      baslik: 'How do antianginal drugs change the heart and vessels?', vb: [640, 290], vbDar: [360, 480], hareket: true, sure: 12,
      secenek: { id: 'i', ad: 'Drug', liste: [{ d: '0', ad: 'β-blocker' }, { d: '1', ad: 'Verapamil, diltiazem' }, { d: '2', ad: 'Nifedipine' }, { d: '3', ad: 'Nitrate' }] },
      ciz: (S, t, p) => {
        const a = A[+p.i];
        if (S.dar) return G(2, 2, sahne(S, t, a), 0.96) + dengeCubuk(S, 24, 300, 312, a.sun, a.ger, [0.5, 0.72]) + S.t(24, 430, a.dikkat, { c: 'b k', renk: 'crit', lh: 18 });
        return G(4, 8, sahne(S, t, a)) + S.t(410, 44, 'Dashed line: no drug', { c: 'k m' }) + dengeCubuk(S, 410, 72, 210, a.sun, a.ger, [0.5, 0.72]) + S.t(410, 214, a.dikkat, { c: 'b k', renk: 'crit', lh: 18 });
      },
      metin: (p) => O('ilac')[+p.i][1] + (p.i === '1' ? ' There is a risk of AV block with combined use. [[K7 s. 731]]' : '')
    });
    const A = [
      { hr: '↓↓↓', kas: '↓↓↓', on: null, ard: '↓ sometimes', kor: null, per: 1.15, amp: 0.2, pre: 1, aw: 15, cw: 8, sun: 0.5, ger: 0.46, dikkat: ['The only class that improves survival', '(LV dysfunction, post-MI)'] },
      { hr: '↓↓', kas: '↓', on: null, ard: '↓', kor: '↑↑', per: 1.0, amp: 0.28, pre: 1, aw: 15, cw: 12, sun: 0.64, ger: 0.56, dikkat: ['With a β-blocker:', 'AV block risk'] },
      { hr: '↑ reflex', kas: '· balanced', on: null, ard: '↓↓', kor: '↑↑↑', per: 0.62, amp: 0.36, pre: 1, aw: 19, cw: 15, sun: 0.68, ger: 0.62, kritik: 1, dikkat: ['Hypotension,', 'reflex tachycardia'] },
      { hr: null, kas: null, on: '↓↓', ard: '↓', kor: '↑', per: 0.8, amp: 0.36, pre: 0.8, aw: 15, cw: 10, sun: 0.6, ger: 0.5, dikkat: ['If heart failure coexists', 'an excellent choice'] }
    ];
    const cip = (S, x, y, ad, v, r) => (v ? S.rozet(x, y, ad + ' ' + v, { dolgu: r + '-soft', renk: r }) : S.rozet(x, y, ad + ' –', { dolgu: 'paper', renk: 'line', yazi: 'muted' }));
    function sahne(S, t, a) {
      const k = nabiz(t, a.per), cx = 172, top = 92;
      let s = '';
      // ven (kapasitans → ön yük)
      const vw = a.on ? 20 : 30;
      s += damar(S, 'M28 268 V150 Q28 72 100 72 H134 Q152 72 152 92', vw, 'basic', 'basic-soft');
      s += S.akis([ [28, 266], [28, 150], [62, 82], [134, 72], [152, 92]], t, { renk: 'basic', n: 5, r: 3, hiz: 0.3 });
      // sol ventrikül
      s += P(S, lvYol(cx, top, 64 - 3 * k, 160 - 8 * k), { dolgu: 'warn-soft', renk: 'warn', w: 2 });
      const wc = 40 * a.pre * (1 - a.amp * k), hc = 128 * a.pre * (1 - a.amp * 0.55 * k);
      s += P(S, lvYol(cx, top + 2, wc, hc), { dolgu: 'crit-soft', renk: 'crit', w: 1.2 });
      // aort → arteriyol (ard yük)
      s += damar(S, 'M192 94 V54 Q192 26 222 26 H300', 24);
      s += damar(S, `M300 26 Q340 26 340 64 V268`, a.aw);
      s += S.akis([ [192, 92], [192, 44], [222, 26], [300, 26], [340, 64], [340, 266]], t, { renk: 'crit', n: 7, r: 3, hiz: 0.6 / a.per * 0.5 });
      // koroner arter epikard yüzeyinde
      s += damar(S, 'M208 86 C252 98 250 172 214 240', a.cw);
      s += S.akis([ [208, 86], [244, 120], [238, 190], [214, 240]], t, { renk: 'crit', n: 3, r: 2.6, hiz: 0.3 });
      // etiketler ve etki çipleri parçanın üstünde
      s += S.t(48, 206, 'Vein', { c: 'b k', renk: 'basic' }) + cip(S, 92, 230, 'Preload', a.on, 'clin');
      s += S.t(cx, 120, 'Left ventricle', { a: 'middle', c: 'k b' }) + cip(S, cx, 158, 'KH', a.hr, 'clin') + cip(S, cx, 192, 'Contraction', a.kas, 'clin');
      s += S.t(250, 16, 'Aorta', { c: 'b k' }) + S.t(328, 112, 'Arteriole', { a: 'end', c: 'b k' }) + cip(S, 268, 140, 'Afterload', a.ard, a.kritik ? 'crit' : 'clin');
      s += S.t(262, 212, 'Coronary', { c: 'b k' }) + cip(S, 284, 236, 'Calibre', a.kor, 'clin');
      return s;
    }
  })();

  /* 5 · β-blokaj hedefi: istirahat → efor → toparlanma kalp hızı eğrisi */
  (function () {
    const ef = (x) => (x < 5 ? 0 : x < 8 ? (1 - Math.cos(Math.PI * (x - 5) / 3)) / 2 : x < 13 ? 1 : x < 16 ? (1 + Math.cos(Math.PI * (x - 13) / 3)) / 2 : 0);
    const sonuc = (p) => (p.hr < 50 ? ['Below target', 'clin'] : p.hr <= 60 && p.ef < 20 ? ['Optimal blockade', 'ok'] : ['Inadequate blockade', 'warn']);
    VIZ.kl03c_bhedef = (el) => SEKIL.grafik(el, {
      baslik: 'Resting heart rate and response to exercise', vb: [640, 320], vbDar: [380, 380],
      x: { min: 0, max: 20, ad: 'Time (min)', adimlar: [0, 5, 10, 15, 20] },
      y: { min: 40, max: 140, ad: 'Heart rate (/min)', adimlar: [40, 50, 60, 80, 100, 120, 140] },
      param: [{ id: 'hr', ad: 'Resting heart rate', min: 40, max: 100, adim: 1, deger: 72, birim: '/min' }, { id: 'ef', ad: 'Rise on exercise', min: 0, max: 50, adim: 1, deger: 30, birim: '/min' }],
      egriler: [{ f: (x, p) => p.hr + p.ef * ef(x), ad: 'Heart rate', renk: 'accent', adYer: 0.12 }],
      bolgeler: () => [{ x1: 5, x2: 16, ad: 'Exercise', renk: 'warn-soft' }],
      yatay: (p) => [{ y: p.hr + 20, ad: 'Rest +20/min', renk: 'warn' }],
      noktalar: (p) => [{ x: 10.5, y: p.hr + p.ef, renk: sonuc(p)[1] }, { x: 2, y: p.hr, renk: sonuc(p)[1] }],
      ek: (S, p, X, Y) => {
        const r = sonuc(p);
        let s = `<rect x="${S.f(X(0))}" y="${S.f(Y(60))}" width="${S.f(X(20) - X(0))}" height="${S.f(Y(50) - Y(60))}" style="fill:${S.renk('ok-soft')};stroke:${S.renk('ok')};stroke-width:1;opacity:.85"/>`;
        s += S.t(X(19.6), Y(50) - 5, 'Target 50–60/min', { a: 'end', c: 'k b', renk: 'ok' });
        return s + S.rozet(X(10.5), Y(138) + 4, r[0], { dolgu: r[1] + '-soft', renk: r[1] });
      },
      okuma: (p) => O('bhedef')[0][1] + ' ' + (p.hr < 50 ? 'The resting rate is below target; the book’s target band is 50–60/min. [[K7 s. 727]]' : p.hr <= 60 && p.ef < 20 ? 'At these values the blockade is optimal.' : 'Blockade is inadequate if the resting rate exceeds 60/min or rises by at least 20/min on exercise.') + ' Long-term β-blocker therapy is continued perioperatively. [[K7 s. 728]]'
    });
  })();

  /* 6 · Kalsiyum kanal blokerleri: ileti sistemi, arteriyol kesiti, nöromüsküler kavşak */
  (function () {
    VIZ.kl03c_kkb = (el) => SEKIL.sahne(el, {
      baslik: 'Sites of action of calcium channel blockers', vb: [640, 290], vbDar: [360, 560], hareket: true, sure: 15,
      secenek: { id: 'a', ad: 'Agent', liste: [{ d: 'v', ad: 'Verapamil, diltiazem' }, { d: 'n', ad: 'Nifedipine and similar agents' }, { d: 'c', ad: 'Nicardipine, clevidipine' }, { d: 'm', ad: 'Nimodipine' }, { d: 'a', ad: 'Amlodipine, felodipine (long acting)' }] },
      ciz: (S, t, p) => {
        const a = A[p.a];
        if (S.dar) return G(0, 4, kalp(S, t, a)) + G(180, 4, arteriyol(S, t, a)) + G(90, 290, nmk(S, t, a));
        return G(16, 10, kalp(S, t, a)) + G(232, 10, arteriyol(S, t, a)) + G(448, 10, nmk(S, t, a));
      },
      metin: (p) => ({
        v: O('kkb')[0][1], n: O('kkb')[1][1] + ' Hypotension, reflex tachycardia or both may occur. [[K7 s. 729]]',
        c: O('kkb')[2][1], m: O('kkb')[3][1], a: 'Long-acting verapamil, diltiazem, amlodipine or felodipine is preferred. [[K7 s. 729]]'
      }[p.a]) + ' All calcium channel blockers potentiate neuromuscular blockers and the circulatory effects of volatile agents. [[K7 s. 730]]'
    });
    const A = {
      v: { per: 1.25, avd: 0.34, lum: 30, alt: ['AV conduction ↓', 'Heart rate ↓'], dalt: ['Coronary dilatation'], kn: ['Volatile agents: greater depression', 'of contractility and AV conduction'] },
      n: { per: 0.6, avd: 0.12, lum: 46, alt: ['Reflex tachycardia'], dalt: ['Systemic pressure ↓↓'], kn: ['Volatile + IV agent:', 'vasodilatation ↑'] },
      c: { per: 0.75, avd: 0.12, lum: 42, alt: ['No marked effect', 'on the heart'], dalt: ['Similar to nifedipine'], sure: 'Short acting', kn: [] },
      m: { per: 0.85, avd: 0.12, lum: 32, beyin: 1, alt: ['No marked effect', 'on the heart'], dalt: ['After SAH,', 'vasospasm is prevented'], kn: [] },
      a: { per: 0.85, avd: 0.12, lum: 38, alt: ['No marked effect', 'on the heart'], dalt: ['Modest pressure effect'], sure: 'Long acting', kn: [] }
    };
    function kalp(S, t, a) {
      let s = S.t(90, 14, 'Heart: conduction', { a: 'middle', c: 'b' });
      let h = damar(S, 'M50 0 V52', 16, 'basic', 'basic-soft') + damar(S, 'M102 54 V22 Q102 6 122 6 H160', 18);
      h += P(S, 'M58 46 C34 50 22 76 26 104 C30 138 62 168 104 190 C130 170 158 140 160 104 C162 74 150 50 126 44 C112 40 100 44 92 50 C82 44 70 44 58 46 Z', { dolgu: 'warn-soft', renk: 'warn', w: 2 });
      h += P(S, 'M30 92 C70 86 120 86 158 92', { renk: 'warn', w: 1.2, kesik: true }) + P(S, 'M92 56 C96 100 100 150 104 188', { renk: 'warn', w: 1.4 });
      const iy = [ [52, 58], [70, 76], [90, 94]], his = [ [90, 94], [96, 118], [98, 140]], sol = [ [98, 140], [118, 164], [136, 166]], sag = [ [98, 140], [84, 162], [70, 158]];
      h += P(S, yol(S, iy), { renk: 'accent', w: 2.4, kesik: true }) + P(S, yol(S, his), { renk: 'accent', w: 3 }) + P(S, yol(S, sol), { renk: 'accent', w: 2.4 }) + P(S, yol(S, sag), { renk: 'accent', w: 2.4 });
      const avKr = a.avd > 0.2;
      h += S.daire(52, 58, 7, { dolgu: 'accent', renk: 'paper' }) + S.daire(90, 94, avKr ? 9 : 7, { dolgu: avKr ? 'crit' : 'accent', renk: 'paper' });
      // uyarı: SA → AV, AV'de bekleme, His → dallar
      const u = (t % a.per) / a.per, e1 = 0.16, e2 = e1 + a.avd, e3 = e2 + 0.16;
      let dot = '';
      if (u < e1) dot = S.daire(...S.boyunca(iy, u / e1), 5, { dolgu: 'crit', renk: 'paper' });
      else if (u < e2) dot = S.daire(90, 94, 5 + 2 * Math.sin(u * 40), { dolgu: 'crit', renk: 'paper' });
      else if (u < e3) { const v = (u - e2) / (e3 - e2), q = v < 0.5 ? S.boyunca(his, v * 2) : null; dot = q ? S.daire(q[0], q[1], 5, { dolgu: 'crit', renk: 'paper' }) : S.daire(...S.boyunca(sol, v * 2 - 1), 5, { dolgu: 'crit', renk: 'paper' }) + S.daire(...S.boyunca(sag, v * 2 - 1), 5, { dolgu: 'crit', renk: 'paper' }); }
      h += dot + T(S, 36, 82, 'SA', { a: 'end', c: 'b' }) + T(S, 106, 104, 'AV', { c: 'b', renk: avKr ? 'crit' : 'ink' });
      s += G(0, 24, h);
      s += T(S, 90, 238, a.alt, { a: 'middle', c: 'b', fs: 13, renk: avKr || a.per < 0.7 ? 'crit' : 'muted' });
      return s;
    }
    function arteriyol(S, t, a) {
      let s = S.t(90, 14, a.beyin ? 'Cerebral artery' : 'Arteriole cross-section', { a: 'middle', c: 'b' });
      const cx = 90, cy = 120, R = 74, rl = a.lum, ri = rl + 4, rm = 66;
      s += S.daire(cx, cy, R, { dolgu: 'warn-soft', renk: 'warn', w: 1.4 });
      const rmid = (ri + rm) / 2, th = Math.max(3, (rm - ri) / 2.2);
      for (let k = 0; k < 16; k++) { const an = (k / 16) * TAU; s += EL(S, cx + rmid * Math.cos(an), cy + rmid * Math.sin(an), 11, th, { dolgu: 'crit-soft', renk: 'crit', w: 1, r: (an * 180) / Math.PI + 90 }); }
      s += S.daire(cx, cy, ri, { dolgu: 'paper', renk: 'crit', w: 1.2 }) + S.daire(cx, cy, rl, { dolgu: 'crit-soft', renk: 'crit', w: 1 });
      s += `<circle cx="${cx}" cy="${cy}" r="${a.beyin ? 16 : 26}" style="fill:none;stroke:${S.renk('ink')};stroke-width:1.6;stroke-dasharray:4 4"/>`;
      for (let k = 0; k < 5; k++) { const an = t * 1.6 + k * 1.3, rr = (rl - 6) * ((k * 0.37) % 1); s += S.daire(cx + rr * Math.cos(an), cy + rr * Math.sin(an), 3, { dolgu: 'crit', renk: 'paper', w: 0.8 }); }
      s += T(S, 90, 214, a.beyin ? 'dashed: lumen in spasm' : 'dashed: lumen without drug', { a: 'middle', c: 'm' });
      s += T(S, 90, 238, a.dalt, { a: 'middle', c: 'b', fs: 13, renk: a.lum >= 42 ? 'crit' : 'ink' });
      if (a.sure) s += S.rozet(138, 30, a.sure, { dolgu: 'clin-soft', renk: 'clin', w: 82 });
      return s;
    }
    function nmk(S, t, a) {
      let s = S.t(90, 14, 'In anaesthesia', { a: 'middle', c: 'b' });
      s += damar(S, 'M90 24 V44', 12, 'clin', 'clin-soft');
      s += P(S, 'M56 52 C56 40 124 40 124 52 V82 C124 100 56 100 56 82 Z', { dolgu: 'clin-soft', renk: 'clin', w: 1.8 });
      [ [72, 66], [88, 60], [104, 66], [80, 82], [98, 84]].forEach(([x, y]) => { s += S.daire(x, y, 5, { dolgu: 'paper', renk: 'clin', w: 1.2 }); });
      s += P(S, 'M16 112 H46 v16 h8 v-16 h14 v16 h8 v-16 h14 v16 h8 v-16 h14 v16 h8 v-16 H164 V150 H16 Z', { dolgu: 'warn-soft', renk: 'warn', w: 1.6 });
      [52, 66, 82, 96, 112, 126].forEach((x) => { s += S.daire(x, 111, 2.6, { dolgu: 'accent', renk: 'accent', w: 0.5 }); });
      s += T(S, 90, 168, 'Neuromuscular junction', { a: 'middle', c: 'm' });
      s += S.rozet(90, 188, 'NM block ↑', { dolgu: 'crit-soft', renk: 'crit', w: 120 }) + S.rozet(90, 216, 'Volatile effect ↑', { dolgu: 'crit-soft', renk: 'crit', w: 150 });
      if (a.kn.length) s += T(S, 90, 244, a.kn, { a: 'middle', c: 'b', fs: 13, renk: 'crit' });
      return s;
    }
  })();

  /* 7 · Nitrat: r⁴ */
  VIZ.kl03c_nitrat = (el) => SEKIL.grafik(el, {
    baslik: 'Increase in radius at the stenosis and flow', vb: [640, 340], vbDar: [380, 400],
    x: { min: 0, max: 50, ad: 'Increase in radius at the stenosis (%)', adimlar: [0, 10, 20, 30, 40, 50] },
    y: { min: 100, max: 520, ad: 'Flow (baseline = 100)', adimlar: [100, 200, 300, 400, 500] },
    param: [{ id: 'r', ad: 'Increase in radius', min: 0, max: 50, adim: 1, deger: 10, birim: '%' }],
    egriler: [
      { f: (x) => 100 * Math.pow(1 + x / 100, 4), ad: 'Flow ∝ r⁴', renk: 'accent', adYer: 0.72 },
      { f: (x) => 100 * Math.pow(1 + x / 100, 2), ad: 'if it were r²', renk: 'muted', kesik: true, w: 2, adYer: 0.8 }
    ],
    noktalar: (p) => [{ x: p.r, y: 100 * Math.pow(1 + p.r / 100, 4), renk: 'accent' }],
    ek: (S, p, X, Y) => {
      const v = Math.pow(1 + p.r / 100, 4);
      let s = S.t(X(p.r) - 10, Y(v * 100) - 14, '×' + fm(v), { a: 'end', c: 'b', renk: 'accent' });
      // darlık kesiti: boğaz yarıçapı kaydırıcıyla açılır, çıkış okunun kalınlığı akımla büyür
      const x1 = X(1.5), x2 = X(22), yt = Y(505), yb = Y(425), h = yb - yt, wl = h * 0.15, L = h - 2 * wl;
      const gap = L * 0.13 * (1 + p.r / 100), dep = L / 2 - gap, a = x1 + (x2 - x1) * 0.28, b = x1 + (x2 - x1) * 0.66, cy = yt + h / 2;
      s += P(S, `M${x1} ${yt}H${x2}V${yt + wl}H${x1}Z`, { dolgu: 'crit-soft', renk: 'crit', w: 1 }) + P(S, `M${x1} ${yb - wl}H${x2}V${yb}H${x1}Z`, { dolgu: 'crit-soft', renk: 'crit', w: 1 });
      s += P(S, `M${a} ${yt + wl}C${a + (b - a) * 0.25} ${yt + wl + dep * 1.33} ${a + (b - a) * 0.75} ${yt + wl + dep * 1.33} ${b} ${yt + wl}Z`, { dolgu: 'accent-soft', renk: 'accent', w: 1.2 });
      s += P(S, `M${a} ${yb - wl}C${a + (b - a) * 0.25} ${yb - wl - dep * 1.33} ${a + (b - a) * 0.75} ${yb - wl - dep * 1.33} ${b} ${yb - wl}Z`, { dolgu: 'accent-soft', renk: 'accent', w: 1.2 });
      s += S.ok([ [b + 4, cy], [x2 - 4, cy]], { renk: 'crit', w: 1.5 + 2.2 * (v - 1) });
      s += S.cizgi([ [(a + b) / 2, cy - gap], [(a + b) / 2, cy + gap]], { renk: 'ink', w: 1.4 });
      s += S.t((x1 + x2) / 2, yb + 16, 'stenosis cross-section', { a: 'middle', c: 'k m' });
      // miyokart dilimi: kan iskemik subendokarda yönelir
      const m1 = X(25), m2 = X(36), mt = Y(505), mb = Y(425), mh = mb - mt;
      s += P(S, `M${m1} ${mt}Q${(m1 + m2) / 2} ${mt - 5} ${m2} ${mt}V${mb}Q${(m1 + m2) / 2} ${mb - 5} ${m1} ${mb}Z`, { dolgu: 'warn-soft', renk: 'warn', w: 1.4 });
      s += P(S, `M${m1} ${mt + mh * 0.62}Q${(m1 + m2) / 2} ${mt + mh * 0.62 - 5} ${m2} ${mt + mh * 0.62}V${mb}Q${(m1 + m2) / 2} ${mb - 5} ${m1} ${mb}Z`, { dolgu: 'crit-soft', renk: 'crit', w: 1.2 });
      s += S.ok([ [(m1 + m2) / 2, mt - 2], [(m1 + m2) / 2, mb - 6]], { renk: 'crit', w: 1.5 + 1.2 * (v - 1) });
      s += S.t(m2 + 6, mt + 12, 'epicardium', { c: 'k m' }) + S.t(m2 + 6, mb - 2, 'subendocardium', { c: 'k b', renk: 'crit' });
      return s;
    },
    okuma: (p) => O('nitrat')[0][1] + ' In this example flow ×' + fm(Math.pow(1 + p.r / 100, 4)) + ' occurs. ' + O('nitrat')[1][1]
  });

  /* 8 · PCI sonrası zamanlama: cihaz + zaman çizelgesi */
  (function () {
    const Z = {
      balon: [ [0, 14, 'crit', '0–14 days: postpone', ['If aspirin is to be stopped,', 'elective surgery is harmful']], [14, 400, 'ok', 'After 14 days: elective surgery can be done', []]],
      bms: [ [0, 30, 'crit', '0–30 days: postpone', ['If DAPT is to be stopped,', 'no elective surgery']], [30, 400, 'ok', 'After 30 days: elective surgery can be done', []]],
      des: [ [0, 180, 'crit', '0–180 days: postpone', []], [180, 365, 'clin', '180–365 days: may be considered', ['If DAPT is to be stopped, 12 months', 'must pass first']], [365, 400, 'ok', 'After 365 days: ideal wait completed', []]]
    };
    const IND = { balon: 0, bms: 1, des: 2 };
    const KARAR = { crit: ['Postpone', 'At this stage elective non-cardiac surgery is postponed.'], clin: ['May be considered', 'Surgery may be considered; however, if DAPT is to be stopped, not before 12 months have passed.'], ok: ['Suitable', 'The waiting period has passed; elective surgery can be done.'] };
    const bul = (gg, gun) => Z[gg].find((z) => gun >= z[0] && gun < z[1]) || Z[gg][Z[gg].length - 1];
    const ISARET = { balon: [14, 400], bms: [0, 30, 400], des: [0, 180, 365, 400] };
    const ADI = { balon: 'Balloon angioplasty', bms: 'Bare metal stent', des: 'Drug-eluting stent' };
    function cihaz(S, gg) {
      // uzunlamasına koroner arter: duvar + lümen, içinde kılavuz tel
      let s = P(S, 'M6 12 H334 V22 H6 Z', { dolgu: 'crit-soft', renk: 'crit', w: 1.2 }) + P(S, 'M6 58 H334 V68 H6 Z', { dolgu: 'crit-soft', renk: 'crit', w: 1.2 });
      s += P(S, 'M0 40 H340', { renk: 'muted', w: 1.6 });
      if (gg === 'balon') {
        s += EL(S, 170, 40, 70, 15, { dolgu: 'accent-soft', renk: 'accent', w: 2 }) + P(S, 'M118 34 V46 M222 34 V46', { renk: 'ink', w: 2.4 });
        s += P(S, 'M30 40 H100', { renk: 'ink', w: 3.5 });
      } else {
        let z1 = '', z2 = '';
        for (let k = 0; k <= 14; k++) { const x = 96 + k * 10.5; z1 += (k ? 'L' : 'M') + x + ' ' + (k % 2 ? 23.5 : 39) ; z2 += (k ? 'L' : 'M') + x + ' ' + (k % 2 ? 56.5 : 41); }
        if (gg === 'des') s += `<rect x="94" y="22" width="152" height="36" rx="3" style="fill:${S.renk('clin-soft')};opacity:.8"/>`;
        s += P(S, z1, { renk: 'ink', w: 2 }) + P(S, z2, { renk: 'ink', w: 2 });
        if (gg === 'des') for (let k = 0; k < 14; k++) { const x = 101 + k * 10.5; s += S.daire(x, k % 2 ? 26 : 54, 2.2, { dolgu: 'clin', renk: 'clin', w: 0.5 }); }
      }
      return s;
    }
    VIZ.kl03c_pci = (el) => SEKIL.sahne(el, {
      baslik: 'Timing of elective surgery after the procedure', vb: [640, 390], vbDar: [360, 440],
      secenek: { id: 'g', ad: 'Procedure', liste: [{ d: 'balon', ad: 'Balloon angioplasty' }, { d: 'bms', ad: 'Bare metal stent' }, { d: 'des', ad: 'Drug-eluting stent' }] },
      param: [{ id: 'gun', ad: 'Since the procedure', min: 0, max: 400, adim: 1, deger: 60, birim: 'days' }],
      ciz: (S, t, p) => {
        const d = S.dar, x0 = d ? 24 : 30, x1 = d ? 336 : 610, X = (v) => x0 + v / 400 * (x1 - x0), by = d ? 150 : 140, z = bul(p.g, p.gun);
        let s = G(d ? 10 : 150, 22, cihaz(S, p.g), d ? 1 : 1) + S.t(S.w / 2, 14, ADI[p.g], { a: 'middle', c: 'b k' });
        Z[p.g].forEach((q) => { s += S.kutu(X(q[0]), by, X(q[1]) - X(q[0]), 30, { dolgu: q[2] + '-soft', renk: q[2], r: 2, w: 1.5 }); });
        ISARET[p.g].forEach((v) => { s += S.cizgi([ [X(v), by + 30], [X(v), by + 38]], { renk: 'ink', w: 1.5 }) + S.t(X(v), by + 54, String(v), { a: 'middle', c: 'k m' }); });
        s += S.t(x1, by + 74, 'days', { a: 'end', c: 'k m' });
        const cx = X(p.gun);
        s += S.cizgi([ [cx, by - 10], [cx, by + 30]], { renk: 'ink', w: 2.5 }) + S.daire(cx, by + 15, 6, { dolgu: 'ink', renk: 'paper' });
        s += S.rozet(Math.min(Math.max(cx, 70), S.w - 70), by - 26, KARAR[z[2]][0], { dolgu: z[2] + '-soft', renk: z[2] });
        let y = by + 100;
        Z[p.g].forEach((q) => {
          s += S.kutu(x0, y - 11, 14, 14, { dolgu: q[2] + '-soft', renk: q[2], r: 2, w: 1.5 }) + S.t(x0 + 24, y, q[3], { c: 'b k' });
          q[4].forEach((l, k) => { s += S.t(x0 + 24, y + 18 + k * 16, l, { c: 'k' }); });
          y += 28 + q[4].length * 16;
        });
        return s;
      },
      metin: (p) => O('pci')[IND[p.g]][1] + ' ' + KARAR[bul(p.g, p.gun)[2]][1] + ' The team can weigh the risks and agree on whether to stop or continue antiplatelet therapy. [[K7 s. 733]]'
    });
  })();

  /* 9 · EKG: 25 mm/sn, 10 mm/mV kâğıt üzerinde ritim şeridi */
  (function () {
    // Bir atım: zaman (s) ve genlik (mV) noktaları
    function atim(t0, o) {
      o = Object.assign({ pr: 0.16, q: 0.08, r: 1.1, s: 0.25, qrs: 0.09, st: 0, stl: 0.13, ta: 0.3, tw: 0.18, dal: false }, o);
      const pts = [];
      for (let k = 0; k <= 8; k++) pts.push([t0 + 0.1 * k / 8, 0.15 * Math.sin(Math.PI * k / 8)]);
      const q0 = t0 + o.pr;
      pts.push([q0, 0]);
      if (o.dal) pts.push([q0 + 0.02, -0.05], [q0 + 0.045, 0.75], [q0 + 0.07, 0.35], [q0 + 0.105, 0.95], [q0 + o.qrs, o.st]);
      else pts.push([q0 + 0.018, -o.q], [q0 + 0.042, o.r], [q0 + 0.066, -o.s], [q0 + o.qrs, o.st]);
      const j = q0 + o.qrs, ts = j + o.stl;
      pts.push([ts, o.st]);
      for (let k = 1; k <= 10; k++) { const u = k / 10; pts.push([ts + o.tw * u, o.st * (1 - u) + o.ta * Math.sin(Math.PI * u)]); }
      return { pts, q0, j, te: ts + o.tw };
    }
    const OP = {
      n: {}, s: { st: -0.1, ta: 0.06 }, q: { q: 0.4, r: 0.35, s: 0.1 }, i: { pr: 0.3, qrs: 0.14, dal: true },
      y: { st: 0.25, ta: 0.32, q: 0.3, r: 0.5 }, u: { stl: 0.19, tw: 0.2 }
    };
    VIZ.kl03c_ekg = (el) => SEKIL.sahne(el, {
      baslik: 'Preoperative ECG findings', vb: [640, 280], vbDar: [360, 236],
      secenek: { id: 'e', ad: 'Finding', liste: [{ d: 'n', ad: 'Normal' }, { d: 's', ad: 'Nonspecific ST–T' }, { d: 'q', ad: 'Q wave / loss of R wave' }, { d: 'i', ad: 'Conduction' }, { d: 'y', ad: 'Persistent ST elevation' }, { d: 'u', ad: 'Long QTc' }] },
      ciz: (S, t, p) => {
        const d = S.dar, k = d ? 3.4 : 6, x0 = d ? 10 : 20, base = d ? 92 : 128, top = base - 12 * k, bot = base + 6 * k, e = p.e;
        const X = (s) => x0 + s * 25 * k, Y = (mv) => base - mv * 10 * k;
        let s = `<rect x="${x0}" y="${S.f(top)}" width="${S.f(100 * k)}" height="${S.f(18 * k)}" style="fill:${S.renk('crit-soft')};opacity:.35"/>`;
        for (let m = 0; m <= 100; m++) { if (d && m % 5) continue; s += S.cizgi([ [x0 + m * k, top], [x0 + m * k, bot]], { renk: 'crit', w: m % 5 ? 0.5 : 1, soluk: true }); }
        for (let m = 0; m <= 18; m++) { if (d && m % 5 && m !== 18) continue; s += S.cizgi([ [x0, top + m * k], [x0 + 100 * k, top + m * k]], { renk: 'crit', w: m % 5 ? 0.5 : 1, soluk: true }); }
        const bas = e === 'u' ? [0.15, 1.15] : [0.15, 1.15, 2.15, 3.15];
        const bs = bas.map((t0) => atim(t0, OP[e]));
        let pts = [ [0, 0]];
        bs.forEach((b, i) => { pts = pts.concat(b.pts); pts.push([i < bs.length - 1 ? bas[i + 1] : (e === 'u' ? 1.95 : 4), 0]); });
        if (e === 'u') {
          // torsades: genliği dalgalanarak eksen etrafında dönen polimorf VT
          for (let q = 0; q <= 120; q++) { const tt = 1.95 + 2.05 * q / 120, env = 0.25 + 0.75 * Math.abs(Math.sin(Math.PI * (tt - 1.95) / 1.1)); pts.push([tt, env * 1.0 * Math.sin(TAU * 4.6 * (tt - 1.95))]); }
        }
        s += P(S, S.d(pts.map(([a, b]) => [X(a), Y(b)])), { renk: 'ink', w: d ? 1.8 : 2.2 });
        const kal = (xa, xb, y, ad, r = 'crit') => S.ok([ [xa, y], [xb, y]], { renk: r, w: 1.8, cift: true }) + T(S, (xa + xb) / 2, y + 16, ad, { a: 'middle', c: 'b', fs: d ? 12.5 : 13.5, renk: r });
        const isaret = (x, y, ad) => S.ok([ [x, bot + 8], [x, y + 6]], { renk: 'crit', w: 2 }) + T(S, Math.min(Math.max(x, 70), S.w - 70), bot + 24, ad, { a: 'middle', c: 'b', fs: d ? 13 : 14, renk: 'crit' });
        const b1 = bs[1];
        if (e === 'n') s += kal(X(b1.q0), X(b1.te), bot + 12, 'QT ' + fm(b1.te - b1.q0) + ' s', 'ok');
        if (e === 's') s += isaret(X(b1.j + 0.1), Y(-0.1), 'ST depression, flat T');
        if (e === 'q') s += isaret(X(b1.q0 + 0.018), Y(-0.4), 'Deep Q, small R');
        if (e === 'y') s += isaret(X(b1.j + 0.06), Y(0.25), 'Persistent ST elevation');
        if (e === 'i') s += kal(X(bs[0].q0 - 0.3), X(bs[0].q0), bot + 12, 'PR ' + fm(0.3) + ' s') + kal(X(bs[2].q0), X(bs[2].j), bot + 12, 'QRS ' + fm(0.14) + ' s');
        if (e === 'u') s += kal(X(b1.q0), X(b1.te), bot + 12, 'QT ' + fm(b1.te - b1.q0) + ' s') + T(S, X(2.95), top - 6, 'Torsades de pointes', { a: 'middle', c: 'b', fs: d ? 12.5 : 14, renk: 'crit' });
        s += T(S, x0 + 100 * k, top - 6, '25 mm/s · 10 mm/mV', { a: 'end', c: 'm', fs: 12 });
        if (e !== 'u') s += T(S, x0, top - 6, 'RR 1.00 s · 60/min', { c: 'm', fs: 12 });
        const alt = {
          n: d ? ['In patients with CAD and no prior MI,', 'baseline ECG is normal in 25–50%'] : ['In 25–50% of patients with CAD who have not had an MI, the baseline ECG is normal;', 'ischaemia often appears only during angina.'],
          s: ['Most common baseline abnormality'], q: ['Old infarct: leads closest to the infarct'],
          i: d ? ['1st-degree AV block, bundle branch block', 'or hemiblock'] : ['First-degree AV block, bundle branch block or hemiblock'],
          y: ['After MI: left ventricular aneurysm?'], u: d ? ['QTc &gt;0.44 s → polymorphic VT, VF', 'Treatment: pacing or magnesium'] : ['QTc &gt;0.44 s → risk of polymorphic VT (torsades), VF', 'Treatment: pacing or magnesium']
        }[e];
        s += T(S, d ? 14 : 20, bot + (d ? 64 : 70), alt, { c: 'b', fs: d ? 13.5 : 14.5, lh: 19, renk: e === 'n' ? 'ok' : 'ink' });
        return s;
      },
      metin: (p) => ({ n: 0, s: 1, q: 2, i: 3, y: 4, u: 5 }[p.e] === 5 ? O('ekg')[5][1] + ' A polymorphic tachyarrhythmia with a long QT responds best to pacing or magnesium. [[K7 s. 735]]' : O('ekg')[{ n: 0, s: 1, q: 2, i: 3, y: 4 }[p.e]][1])
    });
  })();

  /* 10 · Test seçimi: karar akışı (eşkenar dörtgenler) + testin gösterdiği bulgu */
  (function () {
    VIZ.kl03c_test = (el) => SEKIL.sahne(el, {
      baslik: 'Which test for whom, and what does the test show?', vb: [640, 326], vbDar: [360, 636], hareket: true, sure: 12,
      secenek: { id: 'y', ad: 'Route', liste: [{ d: 'ee', ad: 'Can exercise → ECG interpretable' }, { d: 'eh', ad: 'Can exercise → ECG not interpretable' }, { d: 'hf', ad: 'Cannot exercise → pharmacological stress' }, { d: 'hd', ad: 'Cannot exercise → dobutamine echo' }, { d: 'ho', ad: 'Holter' }, { d: 'an', ad: 'Coronary angiography' }] },
      ciz: (S, t, p) => (S.dar ? G(30, 8, akis(S, p.y)) + G(25, 322, bulgu(S, t, p.y))
        : G(4, 14, akis(S, p.y)) + P(S, 'M314 20 V316', { renk: 'line', w: 1 }) + G(326, 14, bulgu(S, t, p.y))),
      metin: (p) => METIN[p.y]
    });
    const YOL = { ee: ['d1', 'e', 'd2', 'e2', 'a'], eh: ['d1', 'e', 'd2', 'h2', 'b'], hf: ['d1', 'h', 'c'], hd: ['d1', 'h', 'dd'], ho: ['ho'], an: ['an'] };
    const METIN = {
      ee: O('test')[1][1] + ' Circumflex disease can be missed; ischaemia at low workload means high risk. [[K7 s. 736]]',
      eh: O('test')[2][1] + ' If a perfusion defect fills in on redistribution, it is ischaemia, not an old infarct. [[K7 s. 737]]',
      hf: 'In a patient who cannot exercise, dipyridamole or adenosine produces hyperaemia similar to that induced by exercise. [[K7 s. 737]] ' + O('test')[2][1],
      hd: O('test')[3][1] + ' With dobutamine, a new or worsening wall motion abnormality indicates significant ischaemia; EF &lt;50% means more severe disease. [[K7 s. 737]]',
      ho: O('test')[0][1], an: O('test')[4][1] + ' In a fixed stenosis, more than 50–75% is generally significant. [[K7 s. 737–738]]'
    };
    function akis(S, sec) {
      const on = (k) => YOL[sec].includes(k);
      const st = (k) => (on(k) ? { dolgu: 'accent-soft', renk: 'accent', w: 2.6 } : { dolgu: 'paper', renk: 'line', w: 1.4 });
      const romb = (cx, cy, hw, hh, k, yz) => P(S, `M${cx} ${cy - hh}L${cx + hw} ${cy}L${cx} ${cy + hh}L${cx - hw} ${cy}Z`, st(k)) + T(S, cx, cy - 3, yz, { a: 'middle', c: 'b', lh: 14 });
      const kol = (pts, k, ad, ax, ay, an) => S.ok(pts, { renk: on(k) ? 'accent' : 'line', w: on(k) ? 2.6 : 1.6 }) + T(S, ax, ay, ad, { a: an, c: 'b', renk: on(k) ? 'accent' : 'muted' });
      const yap = (cx, k, yz) => S.kutu(cx - 33, 198, 66, 46, st(k)) + T(S, cx, 217, yz, { a: 'middle', c: 'b', lh: 14 });
      let s = romb(150, 36, 108, 32, 'd1', ['Can the patient', 'exercise?']);
      s += kol([ [96, 52], [84, 100]], 'e', 'Yes', 82, 76, 'end');
      s += kol([ [204, 52], [228, 120], [194, 196]], 'h', 'No', 222, 78, 'start') + S.ok([ [228, 120], [264, 196]], { renk: on('h') ? 'accent' : 'line', w: on('h') ? 2.6 : 1.6 });
      s += romb(84, 132, 80, 30, 'd2', ['Can the baseline ECG', 'be interpreted?']);
      s += kol([ [44, 147], [38, 196]], 'e2', 'Yes', 32, 176, 'end') + kol([ [124, 147], [116, 196]], 'h2', 'No', 126, 176, 'start');
      s += yap(38, 'a', ['Exercise', 'ECG']) + yap(112, 'b', ['Exercise +', 'perfusion']) + yap(190, 'c', ['Pharmacol.', 'perfusion']) + yap(264, 'dd', ['Dobutamine', 'echo']);
      s += T(S, 150, 264, 'Also', { a: 'middle', c: 'm' });
      s += S.kutu(10, 272, 130, 28, Object.assign(st('ho'), { r: 14 })) + T(S, 75, 291, 'Holter (24 h)', { a: 'middle', c: 'b' });
      s += S.kutu(150, 272, 146, 28, Object.assign(st('an'), { r: 14 })) + T(S, 223, 291, 'Coronary angiography', { a: 'middle', c: 'b' });
      return s;
    }
    function halka(S, cx, cy, defekt) {
      let s = S.daire(cx, cy, 34, { dolgu: 'warn', renk: 'warn', w: 1 }) + S.daire(cx, cy, 19, { dolgu: 'paper', renk: 'warn', w: 1 });
      if (defekt) {
        const a1 = -150 * Math.PI / 180, a2 = -70 * Math.PI / 180, R = 35, r = 18, pt = (rr, an) => (cx + rr * Math.cos(an)).toFixed(1) + ' ' + (cy + rr * Math.sin(an)).toFixed(1);
        s += P(S, `M${pt(R, a1)}A${R} ${R} 0 0 1 ${pt(R, a2)}L${pt(r, a2)}A${r} ${r} 0 0 0 ${pt(r, a1)}Z`, { dolgu: 'paper', renk: 'muted', w: 1.2, kesik: true });
      }
      return s;
    }
    function ekgKucuk(S, x0, base, k, st) {
      let s = '';
      for (let m = 0; m <= 26; m++) s += S.cizgi([ [x0 + m * k, base - 14 * k], [x0 + m * k, base + 6 * k]], { renk: 'crit', w: m % 5 ? 0.4 : 0.9, soluk: true });
      for (let m = 0; m <= 20; m++) s += S.cizgi([ [x0, base - 14 * k + m * k], [x0 + 26 * k, base - 14 * k + m * k]], { renk: 'crit', w: m % 5 ? 0.4 : 0.9, soluk: true });
      const X = (mm) => x0 + mm * k, Y = (mm) => base - mm * k;
      const pts = [ [0, 0], [2, 0], [3, 1.4], [4.5, 0], [6, 0], [6.4, -0.8], [7.2, 11], [8, -2.5], [8.4, st], [12, st]];
      for (let q = 1; q <= 8; q++) pts.push([12 + 4 * q / 8, st * (1 - q / 8) + 2.6 * Math.sin(Math.PI * q / 8)]);
      pts.push([26, 0]);
      return s + P(S, S.d(pts.map(([a, b]) => [X(a), Y(b)])), { renk: 'ink', w: 2 });
    }
    function bulgu(S, t, sec) {
      let s = '';
      const B = (y, l, r) => T(S, 155, y, l, { a: 'middle', c: 'b', fs: 13, lh: 17, renk: r || 'ink' });
      if (sec === 'ee') {
        s += T(S, 155, 14, 'Exercise ECG', { a: 'middle', c: 'b', fs: 14 });
        s += ekgKucuk(S, 14, 104, 5, 0) + ekgKucuk(S, 162, 104, 5, -2);
        s += T(S, 79, 146, 'Rest', { a: 'middle', c: 'm' }) + T(S, 227, 146, 'Peak exercise: ST depression', { a: 'middle', c: 'b', renk: 'crit' });
        const f = Math.min(1, ((t % 6) / 4)) * 0.92;
        s += S.kutu(20, 166, 270, 14, { dolgu: 'paper', renk: 'line', r: 7, w: 1.2 }) + S.kutu(20, 166, Math.max(14, 270 * f), 14, { dolgu: f > 0.85 ? 'ok' : 'warn', renk: f > 0.85 ? 'ok' : 'warn', r: 7, w: 1 });
        s += S.cizgi([ [20 + 270 * 0.85, 160], [20 + 270 * 0.85, 186]], { renk: 'ink', w: 2 }) + T(S, 20 + 270 * 0.85, 200, '85% of predicted max. HR', { a: 'end', c: 'm' });
        s += B(232, 'Sensitivity 65% · specificity 90%') + B(254, '3-vessel / left main: sensitivity 85%') + B(276, 'Circumflex disease can be missed', 'muted');
      } else if (sec === 'eh' || sec === 'hf') {
        s += T(S, 155, 14, sec === 'eh' ? 'Exercise + perfusion scan' : 'Dipyridamole / adenosine perfusion', { a: 'middle', c: 'b', fs: 14 });
        s += T(S, 128, 36, 'Stress', { a: 'middle', c: 'b' }) + T(S, 236, 36, 'Redistribution', { a: 'middle', c: 'b' });
        s += halka(S, 128, 82, 1) + halka(S, 236, 82, 0) + halka(S, 128, 168, 1) + halka(S, 236, 168, 1);
        s += T(S, 10, 80, ['Ischaemia', 'fills'], { c: 'b', renk: 'crit', lh: 15 }) + T(S, 10, 166, ['Scar', 'fixed'], { c: 'b', renk: 'muted', lh: 15 });
        s += B(230, sec === 'eh' ? 'Thallium-201 or technetium-99m' : 'Hyperaemia: response similar to exercise') + B(254, 'NPV of a normal result ≈ 99%') + B(276, 'Best for two- or three-vessel disease', 'muted');
      } else if (sec === 'hd') {
        s += T(S, 155, 14, 'Dobutamine stress echocardiography', { a: 'middle', c: 'b', fs: 14 });
        const k = nabiz(t, 0.9);
        const kesit = (cx, cy, hasta) => {
          const pts = [];
          for (let q = 0; q <= 48; q++) { const an = q / 48 * TAU, deg = ((an * 180 / Math.PI) + 360) % 360, seg = hasta && deg > 200 && deg < 290; const r = seg ? 30 : 30 - (hasta ? 13 : 9) * k; pts.push([cx + r * Math.cos(an), cy + r * Math.sin(an)]); }
          let o = S.daire(cx, cy, 50 - 2 * k, { dolgu: 'warn-soft', renk: 'warn', w: 1.6 }) + P(S, S.d(pts) + 'Z', { dolgu: 'crit-soft', renk: 'crit', w: 1.2 });
          if (hasta) { const pt = (rr, a) => (cx + rr * Math.cos(a * Math.PI / 180)).toFixed(1) + ' ' + (cy + rr * Math.sin(a * Math.PI / 180)).toFixed(1); o += P(S, `M${pt(52, 205)}A52 52 0 0 1 ${pt(52, 285)}`, { renk: 'crit', w: 4 }); }
          return o;
        };
        s += kesit(80, 96, 0) + kesit(230, 96, 1);
        s += T(S, 80, 166, 'Rest', { a: 'middle', c: 'm' }) + T(S, 230, 166, 'Dobutamine', { a: 'middle', c: 'b', renk: 'crit' });
        s += B(196, ['New / worsening wall motion', 'abnormality = significant ischaemia'], 'crit') + B(248, 'EF &lt;50% → more severe disease') + B(272, 'May be unreliable in left bundle branch block', 'muted');
      } else if (sec === 'ho') {
        s += T(S, 155, 14, 'Holter: 24-hour ST trend', { a: 'middle', c: 'b', fs: 14 });
        const x0 = 30, x1 = 300, y0 = 40, y1 = 170, X = (h) => x0 + h / 24 * (x1 - x0), Y = (v) => y0 + v * (y1 - y0);
        const st = (h) => 0.18 + 0.03 * Math.sin(h * 3.1) + 0.02 * Math.sin(h * 7.7) + 0.55 * g(h, 7, 0.45) + 0.42 * g(h, 14.5, 0.35) + 0.66 * g(h, 20, 0.5);
        const hs = Array.from({ length: 241 }, (_, i) => i / 10);
        [7, 14.5, 20].forEach((c) => { s += `<rect x="${S.f(X(c - 0.9))}" y="${y0}" width="${S.f(X(c + 0.9) - X(c - 0.9))}" height="${y1 - y0}" style="fill:${S.renk('crit-soft')};opacity:.8"/>`; });
        s += S.cizgi([ [x0, y0], [x0, y1], [x1, y1]], { renk: 'ink', w: 1.2 }) + S.cizgi([ [x0, Y(0.45)], [x1, Y(0.45)]], { renk: 'muted', w: 1.2, kesik: true });
        s += S.cizgi(hs.map((h) => [X(h), Y(st(h))]), { renk: 'basic', w: 2 });
        [0, 6, 12, 18, 24].forEach((h) => { s += T(S, X(h), y1 + 16, String(h), { a: 'middle', c: 'm' }); });
        s += T(S, x1, y1 + 32, 'hour', { a: 'end', c: 'm' }) + T(S, x0 + 4, y0 - 6, 'ST depression ↓', { c: 'm' }) + T(S, X(14.5), y0 + 14, 'silent episodes', { a: 'middle', c: 'b', renk: 'crit' });
        s += B(238, 'Frequent episodes → intra/postoperative ischaemia') + B(260, ['No episodes: excellent NPV', 'for postoperative cardiac complications'], 'ok');
      } else {
        s += T(S, 155, 14, 'Coronary angiography', { a: 'middle', c: 'b', fs: 14 });
        s += P(S, 'M150 34 C96 34 52 70 50 128 C48 186 104 236 168 248 C226 236 272 190 274 130 C276 74 220 34 150 34 Z', { dolgu: 'warn-soft', renk: 'warn', w: 1, op: 0.6 });
        s += damar(S, 'M140 46 C102 54 70 86 66 136 C62 182 92 220 134 236', 10);
        s += damar(S, 'M158 46 C172 52 182 58 190 66', 11) + damar(S, 'M190 66 C202 118 198 182 176 248', 9) + damar(S, 'M190 66 C232 74 262 100 270 150', 9) + damar(S, 'M196 112 C216 130 228 160 230 190', 6);
        s += EL(S, 151, 42, 16, 10, { dolgu: 'crit-soft', renk: 'crit', w: 1.6 });
        s += P(S, 'M196 92 V106', { renk: 'paper', w: 9 }) + P(S, 'M196 90 V108', { renk: 'crit', w: 3.5 });
        s += S.daire(196, 99, 13, { dolgu: 'none', renk: 'crit', w: 2 });
        s += T(S, 58, 150, ['Right', 'coronary'], { a: 'end', c: 'b' }) + T(S, 204, 54, 'Left main', { c: 'b' }) + T(S, 164, 212, 'LAD', { a: 'end', c: 'b' }) + T(S, 306, 168, 'Circumflex', { a: 'end', c: 'b' });
        s += B(268, 'Stenosis &gt;50–75% significant · definitive method', 'crit') + B(290, 'Complication rate &lt;1% · left main stenosis: major concern', 'muted');
      }
      return s;
    }
  })();

  /* 11 · Ameliyat günü ilaç etkisi ve iskemi yükü */
  (function () {
    const L = {
      b: { ad: 'Drug effect', f: (u) => 0.66 + 0.06 * Math.sin(u * TAU * 2.2), r: () => 0.16, not: [ [0.75, 'Continue on the morning of surgery and afterwards', 'ok']] },
      bk: { ad: 'Drug effect', f: (u) => (u < 0.24 ? 0.66 + 0.06 * Math.sin(u * TAU * 2.2) : 0.66 * Math.exp(-(u - 0.24) / 0.1)), r: (u) => 0.16 + 0.72 / (1 + Math.exp(-(u - 0.5) / 0.04)), not: [ [0.24, 'Last dose', 'muted'], [0.78, 'Rebound ischaemia', 'crit']] },
      s: { ad: 'Drug effect', f: () => 0.62, r: () => 0.2, not: [ [0.75, 'Continue', 'ok']] },
      n: { ad: 'Transdermal level', f: (u) => (u < 0.42 ? 0 : 0.36 + 0.16 * Math.sin(u * 41) + 0.1 * Math.sin(u * 97)), r: () => 0.3, not: [ [0.66, 'Erratic absorption', 'clin'], [0.2, 'No benefit', 'crit']] },
      m: { ad: 'Sedation', f: (u) => 0.4 * (u < 0.56 ? 0 : Math.exp(-(u - 0.56) / 0.12) * (1 - Math.exp(-(u - 0.56) / 0.01))), r: (u) => 0.58 - 0.34 / (1 + Math.exp(-(u - 0.57) / 0.012)), not: [ [0.56, 'Small dose, just before', 'clin']] },
      mf: { ad: 'Sedation', f: (u) => (u < 0.3 ? 0 : 0.92 * Math.exp(-(u - 0.3) / 0.3) * (1 - Math.exp(-(u - 0.3) / 0.015))), r: () => 0.2, w: (u) => (u < 0.3 ? 0.06 : 0.06 + 0.66 * Math.exp(-(u - 0.3) / 0.25) * (1 - Math.exp(-(u - 0.3) / 0.03))), not: [ [0.42, 'Hypoxaemia · acidosis · hypotension', 'warn']] }
    };
    const ZAM = [ [0.08, 'Previous day', 'Yesterday'], [0.42, 'Morning of surgery', 'Morning'], [0.62, 'Induction', 'Induction'], [0.9, 'After surgery', 'After']];
    VIZ.kl03c_devam = (el) => SEKIL.sahne(el, {
      baslik: 'Day of surgery: drug effect and ischaemic load', vb: [640, 300], vbDar: [360, 360], hareket: true, sure: 10,
      secenek: { id: 'i', ad: 'Drug', liste: [{ d: 'b', ad: 'β-blocker continued' }, { d: 'bk', ad: 'If β-blocker is stopped' }, { d: 's', ad: 'Statin' }, { d: 'n', ad: 'Prophylactic nitrate (IV/transdermal)' }, { d: 'm', ad: 'Midazolam: small dose' }, { d: 'mf', ad: 'Excessive premedication' }] },
      ciz: (S, t, p) => {
        const d = S.dar, c = L[p.i], x0 = d ? 16 : 30, x1 = d ? 344 : 620, y0 = d ? 70 : 64, y1 = d ? 270 : 230;
        const X = (u) => x0 + u * (x1 - x0), Y = (v) => y1 - v * (y1 - y0), us = Array.from({ length: 201 }, (_, i) => i / 200);
        let s = '';
        ZAM.forEach(([u, ad, kisa], i) => {
          s += S.cizgi([ [X(u), y0 - 4], [X(u), y1]], { renk: 'line', w: 1, kesik: true });
          s += S.t(X(u), y1 + (d && i % 2 ? 40 : 20), d ? kisa : ad, { a: 'middle', c: 'k b' });
        });
        s += S.cizgi([ [x0, y1], [x1, y1]], { renk: 'ink', w: 1.6 });
        s += P(S, S.d([ [X(0), y1]].concat(us.map((u) => [X(u), Y(c.f(u))]), [ [X(1), y1]])) + 'Z', { dolgu: 'accent-soft', renk: 'none', op: 0.8 });
        s += S.cizgi(us.map((u) => [X(u), Y(c.f(u))]), { renk: 'accent', w: 2.6 });
        s += S.cizgi(us.map((u) => [X(u), Y(c.r(u))]), { renk: 'crit', w: 2.6 });
        if (c.w) s += S.cizgi(us.map((u) => [X(u), Y(c.w(u))]), { renk: 'warn', w: 2.2, kesik: true });
        c.not.forEach(([u, ad, r]) => { const rw = ad.length * (d ? 8.6 : 7.6) + 16; s += S.rozet(Math.min(Math.max(X(u), rw / 2 + 6), S.w - rw / 2 - 6), y0 - 2 + (r === 'muted' ? 34 : 0), ad, { dolgu: r === 'muted' ? 'paper' : r + '-soft', renk: r, w: rw }); });
        const uc = (t / 10) % 1;
        s += S.cizgi([ [X(uc), y0 - 6], [X(uc), y1]], { renk: 'muted', w: 1.2 }) + S.daire(X(uc), Y(c.f(uc)), 5, { dolgu: 'accent', renk: 'paper' }) + S.daire(X(uc), Y(c.r(uc)), 5, { dolgu: 'crit', renk: 'paper' });
        // lejant
        const ly = 18, lx = d ? 16 : 30;
        s += S.cizgi([ [lx, ly], [lx + 22, ly]], { renk: 'accent', w: 3 }) + S.t(lx + 28, ly + 5, c.ad, { c: 'k b' });
        s += S.cizgi([ [lx + (d ? 170 : 200), ly], [lx + (d ? 192 : 222), ly]], { renk: 'crit', w: 3 }) + S.t(lx + (d ? 198 : 228), ly + 5, d ? 'Ischaemia / sympathetic' : 'Ischaemia / sympathetic load', { c: 'k b' });
        if (c.w) s += S.cizgi([ [lx + (d ? 0 : 420), ly + (d ? 24 : 0)], [lx + (d ? 22 : 442), ly + (d ? 24 : 0)]], { renk: 'warn', w: 3, kesik: true }) + S.t(lx + (d ? 28 : 448), ly + (d ? 29 : 5), 'Respiratory depression / fall in blood pressure', { c: 'k b' });
        return s;
      },
      metin: (p) => ({
        b: O('devam')[0][1] + ' Starting β-blocker therapy immediately before surgery is no longer recommended in at-risk patients. [[K7 s. 731–732]]',
        bk: 'Abrupt withdrawal of antianginal drugs, especially β-blockers, can trigger a sudden rebound increase in ischaemic episodes. [[K7 s. 738]]',
        s: O('devam')[1][1],
        n: O('devam')[2][1] + ' Perioperative transdermal absorption can be erratic. [[K7 s. 738]]',
        m: O('devam')[3][1] + ' The aim is to relieve fear, anxiety and pain and reduce sympathetic activation. [[K7 s. 738]]',
        mf: 'Excessive premedication can cause hypoxaemia, respiratory acidosis or hypotension and is equally harmful. [[K7 s. 738]]'
      }[p.i])
    });
  })();
})();
