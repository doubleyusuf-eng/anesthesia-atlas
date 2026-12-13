(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = { a: 'middle' };
  const ss = (a, b, u) => { const k = Math.max(0, Math.min(1, (u - a) / (b - a))); return k * k * (3 - 2 * k); };

  /* ---------- 1) Şekil 82.1: ameliyat çevresinde bilişsel seyir ----------
     Kaynakta eksenler nitel. v (0–1) göreceli bilişsel beceri, u (0–1) zaman. Çizgi kalınlığı = izlenme olasılığının kaba göstergesi. */
  const donus = u => 0.6 - 0.35 * ss(0.29, 0.34, u) + 0.35 * ss(0.36, 0.56, u);
  const seyir = [
    { ad: 'Stable', renk: 'ink', w: 7, v: () => 0.6,
      metin: 'Most patients keep their baseline trajectory after surgery. The thickest line is the most likely path.' },
    { ad: 'POCI', renk: 'ok', w: 2.6, v: u => 0.6 + 0.22 * ss(0.31, 0.56, u),
      metin: 'A small proportion show postoperative cognitive improvement (POCI). As pain eases and mobility and daily function recover, cognition may rise above baseline.' },
    { ad: 'Acute decline, recovery', renk: 'basic', w: 3.6, v: donus,
      metin: 'Some patients experience an acute cognitive decline consistent with POD or dNCR. Most of them recover to baseline.' },
    { ad: 'Recovery, then decline', renk: 'warn', w: 2.2, v: u => donus(u) - 0.17 * ss(0.66, 1, u),
      metin: 'Some of those who recover decline again later.' },
    { ad: 'Previously declining', renk: 'crit', w: 1.6, v: u => 0.74 - 0.5 * Math.min(u, 0.3) - 0.36 * ss(0.29, 0.35, u) + 0.12 * ss(0.36, 0.5, u) - 0.23 * ss(0.5, 1, u),
      metin: 'A very small group enter surgery already on a declining trajectory and never fully recover. Their slope is assumed to be steeper than the one they would have followed without surgery.' }
  ];
  const donem = [ { a: 0, b: 0.28, ad: 'Baseline', kisa: 'Baseline' }, { a: 0.28, b: 0.42, ad: 'Perioperative', kisa: 'Periop.', bant: 'POD', renk: 'warn-soft' },
    { a: 0.42, b: 0.68, ad: '1–3 months', kisa: '1–3 months', bant: 'DNR', renk: 'basic-soft' }, { a: 0.68, b: 1, ad: '1–5 years', kisa: '1–5 years', bant: 'NCD', renk: 'clin-soft' } ];
  VIZ.kl41c_zaman = el => SEKIL.sahne(el, {
    baslik: 'Course of relative cognitive ability around surgery', vb: [640, 290], vbDar: [360, 300], hareket: true, sure: 6,
    secenek: { id: 'tip', ad: 'Trajectory to follow', liste: seyir.map((s, i) => ({ d: String(i), ad: s.ad })) },
    ciz(S, t, p) {
      const L = S.dar ? 30 : 44, R = S.w - 12, T = 36, B = S.h - 48, W = R - L, H = B - T;
      const X = u => L + u * W, Y = v => T + (1 - v) * H;
      let svg = '';
      donem.forEach((d, i) => {
        if (d.bant) svg += `<rect x="${S.f(X(d.a))}" y="${T}" width="${S.f(X(d.b) - X(d.a))}" height="${H}" style="fill:${S.renk(d.renk)};opacity:.55"/>`;
        if (i) svg += S.cizgi([ [X(d.a), T], [X(d.a), B] ], { renk: 'line', w: 1.2, kesik: true });
        svg += S.t(X((d.a + d.b) / 2), B + 20, S.dar ? d.kisa : d.ad, { a: 'middle', c: 'k' });
        if (d.bant) svg += S.t(X((d.a + d.b) / 2), B - 7, d.bant, { a: 'middle', c: 'b k m' });
      });
      svg += `<path d="M${L} ${T - 6}V${B}H${R}" class="sk-eksen"/>`
        + S.t(L - 4, T - 14, 'Relative cognitive ability ↑', { c: 'b k' })
        + S.t(X(0.3), B + 38, S.dar ? 'Surgery ▲' : 'Surgery ▲  (time scale not uniform)', { a: 'middle', c: 'k m' });
      const sec = Number(p.tip), yol = s => Array.from({ length: 201 }, (_, k) => [X(k / 200), Y(s.v(k / 200))]);
      seyir.forEach((s, i) => { if (i !== sec) svg += `<g style="opacity:.32">${S.cizgi(yol(s), { renk: s.renk, w: s.w })}</g>`; });
      const s = seyir[sec], pts = yol(s);
      svg += S.cizgi(pts, { renk: s.renk, w: s.w + 1.6 });
      svg += S.t(X(0.62), Y(0.82) - 10, 'POCI', { a: 'middle', c: 'b k', renk: 'ok' });
      const u = Math.min(1, t / 5), q = [X(u), Y(s.v(u))];
      svg += `<circle cx="${S.f(q[0])}" cy="${S.f(q[1])}" r="7" style="fill:${S.renk(s.renk === 'ink' ? 'accent' : s.renk)};stroke:${S.renk('paper')};stroke-width:2"/>`;
      return svg;
    },
    metin: p => seyir[p.tip].metin + ' Line thickness is a rough indicator of how likely that trajectory is. [[K8 C2 s. 1082]]'
  });

  /* ---------- 2) Kutu 82.1: CAM karar yolu ---------- */
  const camDurum = [
    { ad: 'A + B + C', var: [1, 1, 1, 0], cik: 3, metin: 'Acute onset and fluctuating course are present together with inattention. Disorganised thinking meets the final condition: CAM positive.' },
    { ad: 'A + B + D', var: [1, 1, 0, 1], cik: 3, metin: 'Even if thinking does not look disorganised, the level of consciousness is altered. Because A and B are also present, CAM is positive.' },
    { ad: 'A + B, no C/D', var: [1, 1, 0, 0], cik: 2, metin: 'A and B are present, but neither disorganised thinking nor an altered level of consciousness is found. At the final decision point the path turns to negative.' },
    { ad: 'No A', var: [0, 1, 1, 1], cik: 0, metin: 'Without acute onset and fluctuating course, the CAM criteria are not met even if the other features are present.' },
    { ad: 'No B', var: [1, 0, 1, 1], cik: 1, metin: 'Inattention is the mandatory second feature. Without it, C and D alone do not make the result positive.' }
  ];
  const bulgu = [ ['A', 'acute, fluctuating'], ['B', 'inattention'], ['C', 'disorganised thinking'], ['D', 'altered consciousness'] ];
  const karar = [ ['A: acute onset', 'and fluctuating course?'], ['B: inattention', 'present?'], ['C disorganised thinking', 'or D altered consciousness?'] ];
  VIZ.kl41c_cam = el => SEKIL.sahne(el, {
    baslik: 'CAM decision pathway', vb: [640, 366], vbDar: [360, 566], hareket: true, sure: 6,
    secenek: { id: 'd', ad: 'Feature combination', liste: camDurum.map((c, i) => ({ d: String(i), ad: c.ad })) },
    ciz(S, t, p) {
      const c = camDurum[p.d], dar = S.dar;
      const G = dar ? { x: 140, w: 110, h: 38, ys: [262, 352, 442], bus: 318, giris: 226, son: 502, th: 48, nw: 76 }
                    : { x: 380, w: 108, h: 38, ys: [56, 156, 256], bus: 586, giris: 4, son: 314, th: 44, nw: 104 };
      let svg = '';
      /* seyir izi: A varsa akut düşüş + dalgalanma */
      const tL = dar ? 24 : 24, tR = dar ? 340 : 222, tT = dar ? 34 : 46, tB = dar ? 128 : 170;
      svg += S.t(tL - 6, tT - 14, 'Course (schematic)', { c: 'b k' })
        + `<path d="M${tL} ${tT}V${tB}H${tR}" class="sk-eksen"/>` + S.t(tR, tB + 16, 'time →', { a: 'end', c: 'k m' })
        + S.cizgi([ [tL, tT + 14], [tR, tT + 14] ], { renk: 'line', w: 1, kesik: true });
      const iz = Array.from({ length: 121 }, (_, k) => {
        const u = k / 120, x = tL + u * (tR - tL);
        const v = c.var[0] ? 1 - 0.5 * ss(0.22, 0.3, u) + 0.22 * ss(0.3, 0.4, u) * Math.sin((u - 0.3) * 30 + t * 1.2) : 1;
        return [x, tT + 14 + (1 - v) * (tB - tT - 22)];
      });
      svg += S.cizgi(iz, { renk: c.var[0] ? 'clin' : 'ink', w: 3 });
      /* dört bulgu */
      bulgu.forEach((b, i) => {
        const x = dar ? (i % 2 ? 270 : 90) : 123, y = dar ? 162 + 34 * Math.floor(i / 2) : 210 + 36 * i, on = c.var[i];
        svg += S.rozet(x, y, (on ? '✓ ' : '✕ ') + b[0] + ' ' + b[1], { w: dar ? 176 : 200, dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', yazi: on ? 'ink' : 'muted' });
      });
      /* karar akışı */
      const yolda = (i) => c.cik >= i;
      const evetKenar = (i) => c.cik > i;
      svg += S.ok([ [G.x, G.giris], [G.x, G.ys[0] - G.h] ], { renk: 'accent', w: 2 });
      G.ys.forEach((y, i) => {
        const gec = yolda(i);
        svg += S.cizgi([ [G.x, y - G.h], [G.x + G.w, y], [G.x, y + G.h], [G.x - G.w, y], [G.x, y - G.h] ], { renk: gec ? 'accent' : 'line', dolgu: gec ? 'accent-soft' : 'paper', w: gec ? 2.2 : 1.6 })
          + S.t(G.x, y - 4, karar[i], { a: 'middle', c: 'k b', lh: dar ? 19 : 17 });
        const altY = i < 2 ? G.ys[i + 1] - G.h : G.son;
        svg += S.ok([ [G.x, y + G.h], [G.x, altY] ], { renk: evetKenar(i) ? 'ok' : 'muted', w: evetKenar(i) ? 3 : 1.6, soluk: !evetKenar(i) })
          + S.t(G.x - 8, y + G.h + 17, 'Yes', { a: 'end', c: 'k', renk: evetKenar(i) ? 'ok' : 'muted' });
        const hayir = c.cik === i;
        svg += S.cizgi([ [G.x + G.w, y], [G.bus, y] ], { renk: hayir ? 'crit' : 'muted', w: hayir ? 3 : 1.6, soluk: !hayir })
          + S.t((G.x + G.w + G.bus) / 2, y - 7, 'No', { a: 'middle', c: 'k', renk: hayir ? 'crit' : 'muted' });
      });
      svg += S.ok([ [G.bus, G.ys[0]], [G.bus, G.son] ], { renk: 'muted', w: 1.6, soluk: true });
      if (c.cik < 3) svg += S.ok([ [G.bus, G.ys[c.cik]], [G.bus, G.son] ], { renk: 'crit', w: 3 });
      const poz = c.cik === 3;
      svg += S.kutu(G.x - 75, G.son, 150, G.th, { yazi: 'CAM positive', r: 22, renk: poz ? 'ok' : 'line', dolgu: poz ? 'ok-soft' : 'paper', soluk: !poz })
        + S.kutu(G.bus - G.nw / 2, G.son, G.nw, G.th, { yazi: dar ? ['CAM', 'negatif'] : 'CAM negative', lh: 17, r: 22, renk: poz ? 'line' : 'crit', dolgu: poz ? 'paper' : 'crit-soft', soluk: poz });
      /* imleç karar yolunu izler */
      const yol = [ [G.x, G.giris] ];
      for (let i = 0; i <= Math.min(c.cik, 2); i++) yol.push([G.x, G.ys[i]]);
      if (poz) yol.push([G.x, G.son + G.th / 2]); else yol.push([G.bus, G.ys[c.cik]], [G.bus, G.son + G.th / 2]);
      const q = S.boyunca(yol, Math.min(1, t / 4));
      svg += `<circle cx="${S.f(q[0])}" cy="${S.f(q[1])}" r="6" style="fill:${S.renk(poz ? 'ok' : 'crit')};stroke:${S.renk('paper')};stroke-width:2;opacity:.75"/>`;
      return svg;
    },
    metin: p => camDurum[p.d].metin + ' A positive CAM requires both A and B plus at least one of C or D. [[K8 C2 s. 1081]]'
  });

  /* ---------- 3) ve 4) GPT Image resimleri + numaralı noktalar ---------- */
  VIZ.kl41c_onlem = el => SEKIL.cizim(el, {
    baslik:'Aids that help the patient reorient to their surroundings',
    giris:'Select an aid to see which sense or orientation cue it gives back to the patient. [[K8 C2 s. 1084]]',
    gorunumler:[{ad:'Bedside',resim:'../img/klinik/41c-bakim.webp',en:1024,boy:512,noktalar:[
      {x:137,y:323,ad:'Glasses',metin:'Access to their own glasses helps the patient recognise their surroundings. [[K8 C2 s. 1084]]'},
      {x:507,y:290,ad:'Hearing aid',metin:'Restoring hearing support eases reorientation by allowing communication with family and the care team. [[K8 C2 s. 1084]]'},
      {x:841,y:216,ad:'Hour',metin:'A visible clock supports orientation to time. A calendar and familiar objects can be added to the same care plan. [[K8 C2 s. 1084]]'}
    ]}]
  });
  VIZ.kl41c_mekanizma = el => SEKIL.cizim(el, {
    baslik:'Relationship between a brain capillary, microglia and a neuron',
    giris:'Moving from the circulation towards brain tissue, examine the place of each structure in the surgical inflammation hypothesis. [[K8 C2 s. 1088–1090]]',
    gorunumler:[{ad:'Capillary and brain tissue',resim:'../img/klinik/41c-bariyer.webp',en:1024,boy:525,noktalar:[
      {x:465,y:100,ad:'Vessel lumen',metin:'Messengers of the immune response that follows tissue injury are carried in the circulation. [[K8 C2 s. 1088]]'},
      {x:655,y:148,ad:'Capillary wall',metin:'The blood–brain barrier limits the peripheral response from reaching the brain. Age or pre-existing inflammation may increase permeability. [[K8 C2 s. 1088]]'},
      {x:185,y:334,ad:'Microglia',metin:'In experiments, microglial and astrocyte activation after surgery is accompanied by increased brain cytokines. [[K8 C2 s. 1089]]'},
      {x:719,y:335,ad:'Neuron',metin:'Altered signalling between glia and neurons may contribute to transient loss of synaptic function in a vulnerable brain. [[K8 C2 s. 1089–1090]]'}
    ]}]
  });

  /* ---------- 5) Şekil 82.2: biyobelirteç modeli ----------
     Varsayımsal model: düşey eksen anormallik derecesi (Min–Maks), yatay eksen on yıllar mertebesinde zaman. Sayısal ölçek yok. */
  const sig = (x, m) => { const g = v => 1 / (1 + Math.exp(-12 * (v - m))); return (g(x) - g(0)) / (g(1) - g(0)); };
  const belirtec = [
    { ad: 'CSF Aβ₄₂', renk: 'clin', m: 0.22 },
    { ad: 'Amyloid PET', renk: 'crit', m: 0.31 },
    { ad: 'CSF tau', renk: 'basic', m: 0.45 },
    { ad: 'MRI + FDG PET', renk: 'warn', m: 0.57 }
  ];
  const BIL = [0.67, 0.81];
  const evre = [ { a: 0, b: 0.45, ad: 'Normal', renk: 'ok-soft' }, { a: 0.45, b: 0.72, ad: 'MCI', renk: 'warn-soft' }, { a: 0.72, b: 1, ad: 'Dementia', renk: 'crit-soft' } ];
  const derece = v => v > 0.6 ? 'marked' : v > 0.15 ? 'artmakta' : 'not yet evident';
  VIZ.kl41c_belirtec = el => SEKIL.grafik(el, {
    baslik: 'Sequence of biomarker abnormality and cognitive impairment over time', vb: [640, 380], vbDar: [380, 470],
    x: { min: 0, max: 1, ad: 'Time (on the order of decades) →', adimlar: [] },
    y: { min: -0.2, max: 1.5, ad: 'Biomarker abnormality', adimlar: [] },
    param: [ { id: 'u', ad: 'Time of surgery', min: 0, max: 100, adim: 1, deger: 45, birim: '' } ],
    egriler: belirtec.map(b => ({ f: x => sig(x, b.m), renk: b.renk, w: 3 })),
    ek(S, p, X, Y) {
      const u = p.u / 100;
      let s = '';
      /* biliş bozukluğu: yüksek riskten düşük riske uzanan bant */
      const ust = Array.from({ length: 81 }, (_, k) => [X(k / 80), Y(sig(k / 80, BIL[0]))]);
      const alt = Array.from({ length: 81 }, (_, k) => [X(1 - k / 80), Y(sig(1 - k / 80, BIL[1]))]);
      s += `<path d="${S.d(ust.concat(alt))}Z" style="fill:${S.renk('ink')};opacity:.14;stroke:${S.renk('ink')};stroke-width:1.2;stroke-dasharray:4 3"/>`;
      /* evre şeridi */
      evre.forEach(e => {
        s += `<rect x="${S.f(X(e.a))}" y="${S.f(Y(-0.04))}" width="${S.f(X(e.b) - X(e.a))}" height="${S.f(Y(-0.19) - Y(-0.04))}" style="fill:${S.renk(e.renk)};stroke:${S.renk('paper')};stroke-width:1.5"/>`
          + S.t(X((e.a + e.b) / 2), (Y(-0.04) + Y(-0.19)) / 2 + 5, e.ad, { a: 'middle', c: 'b k' });
      });
      s += S.t(X(0) - 6, Y(1) + 5, 'Max', { a: 'end', c: 'k m' }) + S.t(X(0) - 6, Y(0) + 5, 'Min', { a: 'end', c: 'k m' })
        + S.cizgi([ [X(0), Y(1)], [X(1), Y(1)] ], { renk: 'line', w: 1, kesik: true });
      /* lejant */
      const lj = belirtec.map(b => [b.ad, b.renk, false]).concat([ ['Cognitive impairment', 'ink', true] ]);
      const sut = S.dar ? 2 : 3, gen = S.dar ? 158 : 178, sat = S.dar ? 22 : 21;
      lj.forEach((l, i) => {
        const x = X(0) + 6 + (i % sut) * gen, y = Y(1.5) + 14 + Math.floor(i / sut) * sat;
        s += (l[2] ? `<rect x="${S.f(x)}" y="${S.f(y - 6)}" width="22" height="11" style="fill:${S.renk('ink')};opacity:.18;stroke:${S.renk('ink')};stroke-dasharray:3 2"/>` : S.cizgi([ [x, y], [x + 22, y] ], { renk: l[1], w: 3.5 }))
          + S.t(x + 28, y + 5, l[0], { c: 'k' });
      });
      /* ameliyat anı */
      s += S.cizgi([ [X(u), Y(1.06)], [X(u), Y(-0.04)] ], { renk: 'ink', w: 2, kesik: true })
        + S.t(X(u) + (u > 0.7 ? -6 : 6), Y(1.06) + 2, 'Surgery', { a: u > 0.7 ? 'end' : 'start', c: 'b k', renk: 'ink' });
      belirtec.forEach(b => { s += S.daire(X(u), Y(sig(u, b.m)), 5.5, { dolgu: b.renk, renk: 'paper', w: 2 }); });
      return s;
    },
    okuma(p) {
      const u = p.u / 100, ev = evre.find(e => u <= e.b) || evre[2];
      const sira = belirtec.map(b => `${b.ad} ${derece(sig(u, b.m))}`).join('; ');
      const bil = sig(u, BIL[0]) > 0.15 ? 'cognitive impairment beginning to emerge' : 'cognition not yet impaired';
      return `<b>Surgery at the ${ev.ad} stage:</b> ${sira}; ${bil}. In the model amyloid changes first, tau next, and neurodegeneration and cognition last. The grades are positions on the schematic curve, not measured values. The line at the normal–MCI boundary represents most older people coming to surgery: most have significant neuropathology at the time of surgery. [[K8 C2 s. 1086]]`;
    }
  });
})();
