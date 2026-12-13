(function () {
  'use strict';
  const VIZ = window.VIZ;
  const f1 = (v) => String(Math.round(v * 10) / 10);
  const P = (S, d, o = {}) =>
    `<path d="${d}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w ?? 1.6};opacity:${o.op ?? 1};stroke-linejoin:round;stroke-linecap:round${o.kesik ? ';stroke-dasharray:5 4' : ''}"/>`;
  const EL = (S, x, y, rx, ry, o = {}) =>
    `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w ?? 1.4};opacity:${o.op ?? 1}"/>`;
  const boru = (S, d, renk, w) => P(S, d, { renk, w }) + P(S, d, { renk: renk + '-soft', w: Math.max(1, w - 4) });
  const nokta = (S, x, y, r, dolgu, renk = 'paper') =>
    `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" style="fill:${S.renk(dolgu)};stroke:${S.renk(renk)};stroke-width:1.1"/>`;

  /* ---------- 1) Karaciğer rezervi ve perioperatif dekompansasyon (mekanizma animasyonu) ---------- */
  VIZ.kl13a_rezerv = (el) => SEKIL.sahne(el, {
    baslik: 'Liver reserve and perioperative decompensation',
    vb: [640, 310],
    vbDar: [360, 445],
    hareket: true,
    sure: 6,
    secenek: {
      id: 'ev',
      ad: 'Clinical stage',
      liste: [
        { d: 'sessiz', ad: '1. Silent reserve' },
        { d: 'yuk', ad: '2. Surgical load' },
        { d: 'dekomp', ad: '3. Decompensation' }
      ]
    },
    param: [{ id: 'rez', ad: 'Functional reserve (schematic)', min: 15, max: 95, adim: 5, deger: 80, birim: '%' }],
    ciz: (S, t, p) => {
      const dar = S.dar, r = p.rez / 100, yuk = p.ev === 'yuk' ? 0.35 : p.ev === 'dekomp' ? 0.6 : 0.1;
      const dekomp = p.ev === 'dekomp' || p.rez - yuk * 100 < 20;
      const livCol = dekomp ? 'warn' : p.ev === 'yuk' ? 'clin' : 'ok';
      const sc = dar ? 0.72 : 1, ox = dar ? 14 : 22, oy = dar ? 26 : 36;
      const T = (x, y) => [ox + x * sc, oy + y * sc];
      const Td = (d) => d.replace(/(-?\d+(?:\.\d+)?)[ ,]+(-?\d+(?:\.\d+)?)/g, (_, a, b) => f1(ox + +a * sc) + ' ' + f1(oy + +b * sc));
      let s = '';
      /* Vena kava inferior + portal ven + hepatik arter */
      s += boru(S, Td('M224 14 L224 220'), 'basic', 14 * sc);
      s += boru(S, Td('M20 198 Q92 192 146 144'), 'basic', 12 * sc);
      s += boru(S, Td('M20 222 Q104 216 154 156'), 'crit', 8 * sc);
      /* İki loblu karaciğer kesiti + lob içi vasküler dallar */
      s += P(S, Td('M54 96 C62 34 158 18 242 28 C312 36 334 52 330 78 C326 100 282 118 228 138 C166 162 114 190 74 176 C44 166 48 128 54 96 Z'),
        { dolgu: livCol + '-soft', renk: livCol, w: 2.2 });
      s += P(S, Td('M178 30 Q186 84 182 134'), { renk: livCol, w: 1.4, kesik: true });
      s += P(S, Td('M146 144 Q168 106 220 76 M146 144 Q112 120 92 94 M194 92 L222 58'), { renk: 'basic', w: 2 * sc, op: 0.7 });
      if (r < 0.55) {
        [ [110, 96], [150, 74], [210, 68], [268, 66], [122, 134] ].forEach(([nx, ny], idx) => {
          const [qx, qy] = T(nx, ny);
          s += EL(S, qx, qy, (10 - idx % 2 * 2) * sc, 7 * sc, { dolgu: 'warn-soft', renk: 'warn', w: 1.1, op: 0.85 });
        });
      }
      /* Kan akışı */
      const hiz = dekomp ? 0.14 : 0.35;
      s += S.akis([ T(22, 198), T(94, 190), T(146, 144), T(190, 96) ], t, { renk: 'basic', n: 4, hiz, r: 3.4 * sc });
      s += S.akis([ T(22, 222), T(106, 214), T(154, 156) ], t, { renk: 'crit', n: 3, hiz, r: 2.8 * sc });
      s += S.akis([ T(224, 118), T(224, 18) ], t, { renk: 'basic', n: 3, hiz, r: 3.2 * sc });
      /* Etiketler */
      s += S.t(...T(12, 18), 'Liver parenchyma', { c: 'b k', renk: livCol });
      s += S.t(...T(242, 18), 'IVC', { c: 'b k', renk: 'basic' });
      s += S.t(...T(16, 246), 'Portal vein + hepatic artery', { c: 'k', renk: 'muted' });
      /* Sağ / alt rezerv silindiri ve cerrahi stres eşiği */
      const rx = dar ? 20 : 386, ry = dar ? 236 : 44, rw = dar ? 320 : 232, rh = 190;
      s += S.kutu(rx, ry, rw, rh, { dolgu: 'paper', renk: 'line', r: 10 });
      s += S.t(rx + 14, ry + 24, 'Functional reserve vs surgical load', { c: 'b k' });
      const bx = rx + 22, by = ry + 42, bw = 42, bh = 118;
      s += S.kutu(bx, by, bw, bh, { dolgu: 'paper', renk: 'muted', r: 8 });
      const dolH = Math.max(8, bh * r), yukH = bh * yuk;
      s += `<rect x="${bx + 2}" y="${f1(by + bh - dolH)}" width="${bw - 4}" height="${f1(dolH)}" rx="5" style="fill:${S.renk(dekomp ? 'crit' : 'ok')};opacity:.8"/>`;
      const esikY = by + bh - yukH;
      s += S.cizgi([ [bx - 6, esikY], [bx + bw + 6, esikY] ], { renk: 'warn', w: 2.4, kesik: true });
      s += S.t(bx + bw + 12, esikY + 5, p.ev === 'sessiz' ? 'Baseline requirement' : 'Anaesthesia + surgical load', { c: 'b k', renk: dekomp ? 'crit' : 'warn' });
      s += S.t(bx + bw + 12, by + 22, `Remaining reserve: ${p.rez}%`, { c: 'b k' });
      s += S.t(bx + bw + 12, by + 48, 'Cirrhosis at autopsy: up to 5%', { c: 'k m' });
      s += S.t(bx + bw + 12, by + 68, 'Surgery in the last 2 years: 10%', { c: 'k m' });
      const durum = dekomp ? 'Risk of decompensation / failure ↑' : 'Clinical signs may remain hidden';
      s += S.rozet(rx + rw / 2, ry + rh - 18, durum, {
        dolgu: dekomp ? 'crit-soft' : 'ok-soft',
        renk: dekomp ? 'crit' : 'ok',
        w: rw - 24
      });
      return s;
    },
    metin: (p) => {
      const yuk = p.ev === 'yuk' ? 35 : p.ev === 'dekomp' ? 60 : 10;
      if (p.ev === 'dekomp' || p.rez - yuk < 20) {
        return 'In a patient presenting with reduced hepatic reserve, anaesthetic and surgical stress can precipitate hepatic decompensation and overt liver failure. [[K7 s. 1368]]';
      }
      if (p.ev === 'yuk') {
        return 'Of patients with liver disease, 10% undergo surgery in the last 2 years of their lives; the increased load may unmask a hidden loss of reserve. [[K7 s. 1367–1368]]';
      }
      return 'Because of the liver’s marked functional reserve, symptoms are often silent until extensive damage develops; in some autopsy series the incidence of cirrhosis reaches 5%. [[K7 s. 1367–1368]]';
    }
  });

  /* ---------- 2) Karaciğer hastalığında koagülasyon dengesi (terazi + vWF + TEG) ---------- */
  VIZ.kl13a_koag = (el) => SEKIL.sahne(el, {
    baslik: 'Coagulation balance and viscoelastic assessment in liver disease',
    vb: [640, 325],
    vbDar: [360, 475],
    hareket: true,
    sure: 6,
    secenek: {
      id: 'k',
      ad: 'Haemostatic state',
      liste: [
        { d: 'normal', ad: 'Normal' },
        { d: 'denge', ad: 'Cirrhosis: INR 3 · Plt 40,000' },
        { d: 'vwf', ad: 'vWF compensation' },
        { d: 'fibrin', ad: 'Hyperfibrinolysis / bleeding' }
      ]
    },
    ciz: (S, t, p) => {
      const dar = S.dar, k = p.k;
      const drop = k === 'normal' ? 0 : k === 'denge' ? -14 : k === 'vwf' ? -8 : -16;
      const tilt = k === 'fibrin' ? 14 : k === 'denge' ? -2 : 0;
      const leftY = 104 + drop - tilt, rightY = 104 + drop + tilt;
      let s = '';
      /* Terazi gövdesi */
      const cx = dar ? 180 : 184, topY = 44;
      s += S.t(cx, 22, 'Procoagulant vs Anticoagulant Balance', { a: 'middle', c: 'b k' });
      s += P(S, `M${cx} ${topY} L${cx} 174 M${cx - 54} 174 H${cx + 54}`, { renk: 'muted', w: 3 });
      const lx = cx - 104, rx = cx + 104;
      s += S.cizgi([ [lx, leftY - 26], [rx, rightY - 26] ], { renk: 'ink', w: 3.2 });
      s += nokta(S, cx, (leftY + rightY) / 2 - 26, 5, 'accent', 'ink');
      /* Kefeler */
      [
        [lx, leftY, 'Procoagulants', k === 'normal' ? 'Factors normal' : 'PT / INR ↑', 'warn'],
        [rx, rightY, 'Anticoagulants', k === 'normal' ? 'Prot C · AT · TFPI' : 'Prot C · AT · TFPI ↓', 'basic']
      ].forEach(([px, py, bas, alt, col]) => {
        s += S.cizgi([ [px, py - 26], [px - 38, py + 12], [px + 38, py + 12], [px, py - 26] ], { renk: 'muted', w: 1.4 });
        s += P(S, `M${px - 44} ${py + 12} Q${px} ${py + 28} ${px + 44} ${py + 12} Z`, { dolgu: col + '-soft', renk: col, w: 1.8 });
        s += S.t(px, py + 44, bas, { a: 'middle', c: 'b k' });
        s += S.t(px, py + 62, alt, { a: 'middle', c: 'k', renk: col });
      });
      /* Alt sol: Endotel trombomodulin + vWF + trombosit damar kesiti */
      const vx0 = 16, vx1 = dar ? 344 : 352, vy = 228;
      s += P(S, `M${vx0} ${vy} H${vx1} V${vy + 52} H${vx0} Z`, { dolgu: 'crit-soft', op: 0.4 });
      s += S.cizgi([ [vx0, vy], [vx1, vy] ], { renk: 'crit', w: 2.5 });
      s += S.cizgi([ [vx0, vy + 52], [vx1, vy + 52] ], { renk: 'crit', w: 2.5 });
      for (let j = 0; j < 6; j++) {
        const tx = vx0 + 24 + j * 54;
        s += P(S, `M${tx} ${vy + 52} V${vy + 40}`, { renk: 'basic', w: 2 }) + nokta(S, tx, vy + 39, 3, 'basic');
      }
      if (k === 'vwf' || k === 'denge') {
        for (let j = 0; j < 4; j++) {
          const wx = vx0 + 40 + j * 76 + Math.sin(t * 2 + j) * 4;
          s += P(S, `M${wx - 12} ${vy + 22} Q${wx} ${vy + 14} ${wx + 12} ${vy + 22}`, { renk: 'accent', w: 2.4 });
          s += EL(S, wx, vy + 24, 6, 3.5, { dolgu: 'warn', renk: 'warn', w: 1 });
        }
      } else {
        s += S.akis([ [vx0 + 10, vy + 24], [vx1 - 10, vy + 24] ], t, { renk: 'warn', n: 5, hiz: 0.25, r: 3.5 });
      }
      s += S.t(vx0, vy + 72, k === 'vwf' ? 'Increased vWF enables activation even at a low platelet count' : 'Thrombin balance in the presence of endothelial thrombomodulin', { c: 'k', renk: 'muted' });
      /* Sağ / alt panel: TEG / ROTEM pıhtı genliği izlemi */
      const gx = dar ? 16 : 380, gy = dar ? 326 : 36, gw = dar ? 328 : 244, gh = dar ? 132 : 244;
      s += S.kutu(gx, gy, gw, gh, { dolgu: 'paper', renk: 'line', r: 10 });
      s += S.t(gx + 12, gy + 22, 'TEG / ROTEM / Sonoclot (schematic)', { c: 'b k' });
      const midY = gy + gh * 0.56, xStart = gx + 18, xEnd = gx + gw - 18, rLen = k === 'denge' ? 0.14 : k === 'fibrin' ? 0.28 : 0.22;
      const amp = k === 'denge' ? gh * 0.25 : k === 'fibrin' ? gh * 0.16 : gh * 0.21;
      const ph = ((t + 4.2) % 6) / 6;
      const xLim = S.lerp(xStart, xEnd, Math.min(1, ph * 1.15));
      const ptsTop = [], ptsBot = [], refTop = [], refBot = [];
      for (let u = 0; u <= 60; u++) {
        const uu = u / 60, xx = S.lerp(xStart, xEnd, uu);
        let h = 0;
        if (uu > rLen) {
          const z = (uu - rLen) / (1 - rLen);
          h = amp * (1 - Math.exp(-z * 6));
          if (k === 'fibrin' && z > 0.35) h *= Math.max(0.18, 1 - (z - 0.35) * 1.25);
        }
        refTop.push([xx, midY - h]);
        refBot.push([xx, midY + h]);
        if (xx <= xLim) {
          ptsTop.push([xx, midY - h]);
          ptsBot.push([xx, midY + h]);
        }
      }
      s += S.cizgi([ [xStart, midY], [xEnd, midY] ], { renk: 'line', w: 1, kesik: true });
      s += S.cizgi(refTop, { renk: k === 'fibrin' ? 'crit-soft' : 'accent-soft', w: 2 });
      s += S.cizgi(refBot, { renk: k === 'fibrin' ? 'crit-soft' : 'accent-soft', w: 2 });
      if (ptsTop.length > 1) {
        s += S.cizgi(ptsTop, { renk: k === 'fibrin' ? 'crit' : 'accent', w: 2.6 });
        s += S.cizgi(ptsBot, { renk: k === 'fibrin' ? 'crit' : 'accent', w: 2.6 });
      }
      const badge = k === 'denge' ? 'May be hypercoagulable: assess first'
        : k === 'fibrin' ? 'Hyperfibrinolysis: clot breakdown ↑'
          : k === 'vwf' ? 'Increased vWF preserves coagulation'
            : 'Global haemostasis in balance';
      s += S.rozet(gx + gw / 2, gy + gh - 20, badge, {
        dolgu: k === 'fibrin' ? 'crit-soft' : k === 'denge' ? 'warn-soft' : 'ok-soft',
        renk: k === 'fibrin' ? 'crit' : k === 'denge' ? 'warn' : 'ok',
        w: gw - 20
      });
      return s;
    },
    metin: (p) => {
      if (p.k === 'denge') return 'In some patients with cirrhosis, a hypercoagulable state may be present even with an INR of 3 and platelets of 40,000/μL; VTE prophylaxis is not withheld, and FFP is not given, without assessment. [[K7 s. 1368–1369]]';
      if (p.k === 'vwf') return 'If the platelet count exceeds 40,000/μL, coagulation may be normal even in severe cirrhosis; increased vWF may support platelet activation even at lower counts. [[K7 s. 1368]]';
      if (p.k === 'fibrin') return 'Hyperfibrinolysis is typical in cirrhosis and clot breakdown may be increased; TEG, ROTEM and Sonoclot give a better overall picture of haemostasis than individual laboratory tests. [[K7 s. 1368–1369]]';
      return 'In chronic liver disease, protein C, antithrombin and TFPI are reduced along with the procoagulants; the balance can be confirmed in the presence of endothelial thrombomodulin. [[K7 s. 1368]]';
    }
  });

  /* ---------- 3) Akut viral hepatitin seyri ve kronikleşme (zaman grafiği + HBV/HCV oranları) ---------- */
  const VIR_X = (w, virus) => {
    if (w < 2) return 0.5 + 4.2 * (w / 2);
    if (virus === 'hav') {
      if (w < 6) return 4.7 + 4.3 * Math.sin(((w - 2) / 4) * (Math.PI / 2));
      if (w <= 16) return Math.max(0.6, 9 - 8.4 * ((w - 6) / 10));
      return 0.6;
    }
    if (w < 7) return 4.7 + 4.5 * Math.sin(((w - 2) / 5) * (Math.PI / 2));
    const taban = virus === 'hbv' ? 2.4 : 4.2;
    return taban + (9.2 - taban) * Math.exp(-(w - 7) / 5);
  };
  const VIR_BIL = (w, virus) => {
    if (w < 2) return 0.5;
    if (virus === 'hav') return w <= 12 ? 0.5 + 6.5 * Math.sin(((w - 2) / 10) * Math.PI) : 0.5;
    if (w <= 15) return 0.5 + 7.2 * Math.sin(((w - 2) / 13) * Math.PI);
    return virus === 'hbv' ? 1.0 : 1.6;
  };
  VIZ.kl13a_viral = (el) => SEKIL.grafik(el, {
    baslik: 'Time course of acute viral hepatitis and rates of chronicity',
    vb: [640, 340],
    vbDar: [380, 405],
    x: { min: 0, max: 20, ad: 'Week (schematic time course)', adimlar: [0, 2, 6, 12, 16, 20] },
    y: { min: 0, max: 11, ad: 'Relative level (schematic)', adimlar: [0, 5, 10] },
    secenek: {
      id: 'v',
      ad: 'Causative virus',
      liste: [
        { d: 'hav', ad: 'HAV / HEV' },
        { d: 'hbv', ad: 'HBV (3–10% chronic)' },
        { d: 'hcv', ad: 'HCV (≥50% chronic)' }
      ]
    },
    param: [{ id: 'hf', ad: 'Selected week', min: 0, max: 20, adim: 1, deger: 6, birim: 'wk' }],
    bolgeler: () => [
      { x1: 0, x2: 2, renk: 'basic-soft', ad: '' },
      { x1: 2, x2: 12, renk: 'warn-soft', ad: '' }
    ],
    dikey: (p) => [
      { x: 16, ad: '', renk: 'ok' },
      { x: p.hf, ad: '', renk: 'accent' }
    ],
    egriler: [
      { f: (x, p) => VIR_X(x, p.v), renk: 'crit', w: 3 },
      { f: (x, p) => VIR_BIL(x, p.v), renk: 'warn', kesik: true, w: 2.5 }
    ],
    noktalar: (p) => [
      { x: p.hf, y: VIR_X(p.hf, p.v), renk: 'crit' },
      { x: p.hf, y: VIR_BIL(p.hf, p.v), renk: 'warn' }
    ],
    ek: (S, p, X, Y) => {
      const dar = S.dar;
      const bx = dar ? X(9.0) : X(11.0), ky = Y(10.7), bw = dar ? 170 : 230;
      let s = S.t(X(1), Y(10.3), dar ? 'Prodr.' : 'Prodrome', { a: 'middle', c: 'k m' });
      s += S.t(X(6.5), Y(10.3), 'Jaundice (2–12 wk)', { a: 'middle', c: 'k m' });
      s += S.t(X(16) + 5, Y(2.8), dar ? '~4 months' : 'Recovery by ~4 months', { a: 'start', c: 'k b', renk: 'ok' });
      s += S.t(X(p.hf) + (p.hf > 15 ? -6 : 6), Y(9.4), `${p.hf}. hf`, { a: p.hf > 15 ? 'end' : 'start', c: 'k b', renk: 'accent' });
      s += S.t(X(3.3), Y(VIR_X(3.3, p.v)) + 16, 'Transaminase', { c: 'k b', renk: 'crit' });
      s += S.t(X(9.2), Y(VIR_BIL(9.2, p.v)) - 10, 'Jaundice', { c: 'k b', renk: 'warn' });
      s += S.kutu(bx, ky, bw, dar ? 62 : 66, { dolgu: 'paper', renk: 'line', r: 8 });
      s += S.t(bx + 8, ky + 17, dar ? 'Chronic active hepatitis rate' : 'Rate of chronic active hepatitis', { c: 'b k' });
      s += S.t(bx + 8, ky + 36, dar ? 'HBV: 3–10% · HBsAg+ ≤30%' : 'HBV: 3%–10% · carriers ≤30% HBsAg(+)', { c: 'k', renk: p.v === 'hbv' ? 'clin' : 'muted' });
      s += S.t(bx + 8, ky + 54, dar ? 'HCV: ≥50% · carriers ~0.5–1%' : 'HCV: ≥50% · carriers ~0.5%–1% RNA(+)', { c: 'k', renk: p.v === 'hcv' ? 'crit' : 'muted' });
      return s;
    },
    okuma: (p) => {
      if (p.v === 'hav') return `Week ${p.hf}: HAV and HEV are transmitted by the faecal–oral route; after a 1–2-week prodrome and 2–12 weeks of jaundice, patients usually recover fully by 4 months (~16 wk). [[K7 s. 1370]]`;
      if (p.v === 'hbv') return `Week ${p.hf}: HBV is transmitted percutaneously/by body fluids and has a longer course; 3%–10% develop chronic active hepatitis, and HBsAg persists in up to 30% of carriers (vaccine and hyperimmune globulin are effective). [[K7 s. 1370–1371]]`;
      return `Week ${p.hf}: after HCV infection, at least 50% develop chronic active hepatitis and ~0.5%–1% are asymptomatic carriers. No vaccine or effective prophylaxis is available, and HCC surveillance continues. [[K7 s. 1370–1371]]`;
    }
  });

  /* ---------- 4) İlaca ve toksine bağlı hepatit (histolojik resim + noktalı inceleme) ---------- */
  VIZ.kl13a_ilac = (el) => SEKIL.cizim(el, {
    baslik: 'Patterns of hepatocyte injury due to drugs and toxins (Table 34–2)',
    giris: 'Tap the numbered points on the schematic section of a liver lobule to see the mechanisms of injury and the responsible agents. [[K7 s. 1371–1372]]',
    gorunumler: [{
      ad: 'Hepatocyte injury map',
      resim: '../img/klinik/13a-hepatosit-hasar.webp',
      en: 1024,
      boy: 687,
      noktalar: [
        { x: 235, y: 165, ad: 'Alcohol and fatty infiltration', metin: 'Chronic alcohol intake causes fatty infiltration and hepatomegaly by reducing fatty acid oxidation, increasing uptake and esterification, and decreasing lipoprotein synthesis/release; alcoholic hepatitis is probably the most common form. [[K7 s. 1371]]' },
        { x: 760, y: 175, ad: 'Direct dose-dependent toxic necrosis', metin: 'Direct toxins: alcohol, paracetamol (doses ≥25 g usually cause fatal fulminant hepatotoxicity), salicylates, tetracyclines, trichloroethylene, vinyl chloride, carbon tetrachloride, yellow phosphorus and poisonous mushrooms (Amanita, Galerina). [[K7 s. 1371–1372]]' },
        { x: 225, y: 515, ad: 'Idiosyncratic inflammatory reaction', metin: 'Agents that can cause unpredictable idiosyncratic hepatitis: volatile anaesthetics (halothane), phenytoin, sulphonamides, rifampicin and indometacin; the clinical course often mimics viral hepatitis. [[K7 s. 1371–1372]]' },
        { x: 495, y: 345, ad: 'Mixed mechanism (toxic + idiosyncratic)', metin: 'Drugs that can cause hepatitis by both a direct toxic and an idiosyncratic mechanism: methyldopa, isoniazid, sodium valproate and amiodarone. [[K7 s. 1371–1372]]' },
        { x: 795, y: 535, ad: 'Mainly cholestatic canalicular injury', metin: 'Drugs that cause mainly cholestatic-type reactions: chlorpromazine, ciclosporin, oral contraceptives, anabolic steroids, erythromycin estolate and thiamazole. [[K7 s. 1371–1372]]' }
      ]
    }]
  });

  /* ---------- 5) Akut hepatitte perioperatif karar algoritması (eşkenar dörtgen dallanma) ---------- */
  const PER_AD = ['Timing of surgery', 'Alcohol withdrawal', 'Lab tests & coagulation', 'Intraoperative protection'];
  const PER_METIN = [
    'Elective surgery is postponed until liver tests normalise; a patient with hepatitis is at risk of encephalopathy, coagulopathy or hepatorenal syndrome. [[K7 s. 1366, 1372–1373]]',
    'Because perioperative mortality can reach 50% in acute alcohol withdrawal, only emergency surgery is considered; thiamine and a benzodiazepine are given in withdrawal, but the risk of coma in encephalopathy (flumazenil) is monitored. [[K7 s. 1372–1374]]',
    'PT is the best indicator of hepatic synthetic function, and a persistent INR ≥1.5 after vitamin K indicates severe dysfunction (FFP may be needed); in alcoholic hepatitis AST > ALT, in other causes ALT > AST. [[K7 s. 1373]]',
    'Isoflurane and sevoflurane preserve hepatic blood flow and O₂ delivery; hypotension, excessive sympathetic activation and high mean airway pressure are avoided, and regional anaesthesia can be used if there is no coagulopathy. [[K7 s. 1366, 1374]]'
  ];
  VIZ.kl13a_periop = (el) => SEKIL.adim(el, {
    baslik: 'Algorithm for perioperative decisions and organ protection in acute hepatitis',
    vb: [640, 368],
    vbDar: [360, 560],
    oto: false,
    ortak: (S, i) => {
      const dar = S.dar, x = S.w / 2, dw = dar ? 62 : 92, dh = 28;
      const eskenar = (cx, cy, metin, on) =>
        `<path d="M${cx} ${cy - dh} l${dw} ${dh} -${dw} ${dh} -${dw} -${dh} Z" style="fill:${S.renk(on ? 'accent-soft' : 'paper')};stroke:${S.renk(on ? 'accent' : 'muted')};stroke-width:${on ? 2.2 : 1.5};stroke-linejoin:round"/>`
        + S.t(cx, cy - 2, metin, { a: 'middle', c: 'k b', lh: 14 });
      const kutu = (cx, y, w, h, metin, col, on) =>
        S.kutu(cx - w / 2, y, w, h, { yazi: metin, yc: 'k b', lh: 14, dolgu: on ? col + '-soft' : 'paper', renk: on ? col : 'line', w: on ? 2.2 : 1.4 });
      if (dar) {
        const lx = 88, rx = 272;
        let s = eskenar(x, 42, ['Surgery', 'an emergency?'], true);
        s += S.ok([ [x - dw, 42], [lx, 42], [lx, 94] ], { renk: i === 0 ? 'warn' : 'muted', w: i === 0 ? 2.6 : 1.5 });
        s += S.ok([ [x + dw, 42], [rx, 42], [rx, 94] ], { renk: i >= 1 ? 'accent' : 'muted', w: i >= 1 ? 2.6 : 1.5 });
        s += S.t(lx, 32, 'No', { a: 'middle', c: 'k' }) + S.t(rx, 32, 'Yes (emergency)', { a: 'middle', c: 'k b' });
        s += kutu(lx, 96, 152, 48, ['Defer elective surgery', 'HRS / encephalopathy'], 'warn', i === 0);
        s += eskenar(rx, 122, ['Alcohol', 'withdrawal?'], i >= 1);
        s += S.ok([ [rx, 150], [rx, 186] ], { renk: i === 1 ? 'crit' : 'muted', w: i === 1 ? 2.6 : 1.5 });
        s += S.t(rx + 6, 174, 'Yes', { c: 'k' });
        s += kutu(rx, 188, 156, 52, ['Mortality up to 50%', 'Benzodiazepine + thiamine'], 'crit', i === 1);
        s += S.ok([ [rx - dw, 122], [180, 122], [180, 266], [lx, 266], [lx, 286] ], { renk: i >= 2 ? 'accent' : 'muted', w: i >= 2 ? 2.6 : 1.5 });
        s += eskenar(lx, 316, ['Vit K →', 'INR ≥1.5?'], i >= 2);
        s += S.ok([ [lx, 344], [lx, 384] ], { renk: i === 2 ? 'clin' : 'muted', w: i === 2 ? 2.6 : 1.5 });
        s += S.t(lx + 6, 368, 'Yes', { c: 'k' });
        s += kutu(lx, 386, 154, 52, ['Severe damage · FFP', 'Correct K⁺/Mg²⁺/glucose'], 'clin', i === 2);
        s += S.ok([ [lx + dw, 316], [rx, 316], [rx, 384] ], { renk: i === 3 ? 'ok' : 'muted', w: i === 3 ? 2.6 : 1.5 });
        s += S.t(214, 308, 'No / ready', { a: 'middle', c: 'k m' });
        s += kutu(rx, 386, 156, 52, ['Isoflurane / sevoflurane', 'Maintain BP · avoid ↑Paw'], 'ok', i === 3);
        s += S.t(14, 466, '• Alcoholic: AST > ALT · Others: ALT > AST', { c: 'k' });
        s += S.t(14, 488, '• High or repeated opioid doses have prolonged effects · regional anaesthesia if no coagulopathy', { c: 'k' });
        s += S.t(14, 510, '• Routine premedication is not given in advanced disease', { c: 'k m' });
        return s;
      }
      const lx = 136, rx = 492;
      let s = eskenar(x, 42, ['Surgery', 'an emergency?'], true);
      s += S.ok([ [x - dw, 42], [lx, 42], [lx, 96] ], { renk: i === 0 ? 'warn' : 'muted', w: i === 0 ? 2.6 : 1.5 });
      s += S.ok([ [x + dw, 42], [rx, 42], [rx, 86] ], { renk: i >= 1 ? 'accent' : 'muted', w: i >= 1 ? 2.6 : 1.5 });
      s += S.t(lx + 6, 35, 'No (elective)', { c: 'k' }) + S.t(rx - 6, 35, 'Yes (emergency)', { a: 'end', c: 'k b' });
      s += kutu(lx, 98, 210, 46, ['Postpone until tests normalise', 'Risk of HRS / encephalopathy'], 'warn', i === 0);
      s += eskenar(rx, 118, ['Acute alcohol', 'withdrawal?'], i >= 1);
      s += S.ok([ [rx, 146], [rx, 190] ], { renk: i === 1 ? 'crit' : 'muted', w: i === 1 ? 2.6 : 1.5 });
      s += S.t(rx + 6, 174, 'Yes', { c: 'k' });
      s += kutu(rx, 192, 236, 48, ['Mortality up to 50% · emergency only', 'Benzodiazepine + thiamine (risk of coma)'], 'crit', i === 1);
      s += S.ok([ [rx - dw, 118], [x - 42, 118], [x - 42, 200], [lx + dw, 200] ], { renk: i >= 2 ? 'accent' : 'muted', w: i >= 2 ? 2.6 : 1.5 });
      s += S.t(x - 10, 110, 'Assess', { c: 'k m' });
      s += eskenar(lx, 216, ['After vit K', 'INR ≥1.5?'], i >= 2);
      s += S.ok([ [lx, 244], [lx, 286] ], { renk: i === 2 ? 'clin' : 'muted', w: i === 2 ? 2.6 : 1.5 });
      s += S.t(lx + 6, 270, 'Yes', { c: 'k' });
      s += kutu(lx, 288, 226, 48, ['Severe dysfunction · consider FFP', 'Correct K⁺/Mg²⁺/glucose'], 'clin', i === 2);
      s += S.ok([ [lx + dw, 224], [312, 224], [312, 312], [rx - 122, 312] ], { renk: i === 3 ? 'ok' : 'muted', w: i === 3 ? 2.6 : 1.5 });
      s += S.t(290, 246, 'No /', { a: 'middle', c: 'k m' }) + S.t(290, 262, 'corrected', { a: 'middle', c: 'k m' });
      s += kutu(rx, 288, 244, 48, ['Choose isoflurane / sevoflurane', 'Maintain BP · avoid high Paw / excessive sympathetic activation'], 'ok', i === 3);
      return s;
    },
    adimlar: PER_AD.map((ad, i) => ({ ad, metin: PER_METIN[i], ciz: () => '' }))
  });

  /* ---------- 6) Kronik hepatit alt tipleri (biyopsi histoloji resmi + noktalı inceleme) ---------- */
  VIZ.kl13a_kronik = (el) => SEKIL.cizim(el, {
    baslik: 'Liver biopsy in chronic hepatitis subtypes and progression to cirrhosis',
    giris: 'Tap the numbered points to see the three biopsy patterns and their effect on anaesthetic management. [[K7 s. 1374–1375]]',
    gorunumler: [{
      ad: 'Biopsy spectrum',
      resim: '../img/klinik/13a-kronik-biyopsi.webp',
      en: 1024,
      boy: 572,
      noktalar: [
        { x: 175, y: 286, ad: 'Chronic persistent and lobular hepatitis', metin: 'Two of the three biopsy-defined syndromes (chronic persistent, chronic lobular); these patients are managed similarly to patients with acute hepatitis. [[K7 s. 1374–1375]]' },
        { x: 105, y: 185, ad: 'Aminotransferase elevation for more than 6 months', metin: 'Chronic hepatitis is defined by aminotransferase elevation lasting more than 6 months; the enzyme rise may be only mild and often correlates poorly with disease severity. [[K7 s. 1366, 1374–1375]]' },
        { x: 512, y: 270, ad: 'Chronic active hepatitis and piecemeal necrosis', metin: 'The normal cellular architecture is destroyed and piecemeal necrosis is seen on biopsy; it is most often a sequela of HBV or HCV, but can also develop with methyldopa, isoniazid and nitrofurantoin. [[K7 s. 1374–1375]]' },
        { x: 445, y: 175, ad: 'Autoimmune chronic active hepatitis', metin: 'Patients without chronic HBV/HCV infection usually respond well to immunosuppressants; long-term corticosteroids are used, with or without azathioprine. Autoimmune problems such as diabetes and thyroiditis, and the effects of long-term steroids, may also arise; arthritis and serositis are common extrahepatic findings. [[K7 s. 1375]]' },
        { x: 848, y: 245, ad: 'Progression to cirrhosis (20%–50%)', metin: 'In 20%–50% of patients with chronic active hepatitis, cirrhosis is present at the outset or develops over time; therefore the patient is managed as if cirrhosis were already present. [[K7 s. 1375]]' }
      ]
    }]
  });
})();
