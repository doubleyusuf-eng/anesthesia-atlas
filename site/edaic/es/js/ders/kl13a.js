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
    baslik: 'Reserva hepática y descompensación perioperatoria',
    vb: [640, 310],
    vbDar: [360, 445],
    hareket: true,
    sure: 6,
    secenek: {
      id: 'ev',
      ad: 'Estadio clínico',
      liste: [
        { d: 'sessiz', ad: '1. Reserva silente' },
        { d: 'yuk', ad: '2. Estrés quirúrgico' },
        { d: 'dekomp', ad: '3. Descompensación' }
      ]
    },
    param: [{ id: 'rez', ad: 'Reserva funcional (esquema)', min: 15, max: 95, adim: 5, deger: 80, birim: '%' }],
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
      s += S.t(...T(12, 18), 'Parénquima hepático', { c: 'b k', renk: livCol });
      s += S.t(...T(242, 18), 'VCI', { c: 'b k', renk: 'basic' });
      s += S.t(...T(16, 246), 'Vena porta + arteria hepática', { c: 'k', renk: 'muted' });
      /* Sağ / alt rezerv silindiri ve cerrahi stres eşiği */
      const rx = dar ? 20 : 386, ry = dar ? 236 : 44, rw = dar ? 320 : 232, rh = 190;
      s += S.kutu(rx, ry, rw, rh, { dolgu: 'paper', renk: 'line', r: 10 });
      s += S.t(rx + 14, ry + 24, 'Reserva funcional frente a carga quirúrgica', { c: 'b k' });
      const bx = rx + 22, by = ry + 42, bw = 42, bh = 118;
      s += S.kutu(bx, by, bw, bh, { dolgu: 'paper', renk: 'muted', r: 8 });
      const dolH = Math.max(8, bh * r), yukH = bh * yuk;
      s += `<rect x="${bx + 2}" y="${f1(by + bh - dolH)}" width="${bw - 4}" height="${f1(dolH)}" rx="5" style="fill:${S.renk(dekomp ? 'crit' : 'ok')};opacity:.8"/>`;
      const esikY = by + bh - yukH;
      s += S.cizgi([ [bx - 6, esikY], [bx + bw + 6, esikY] ], { renk: 'warn', w: 2.4, kesik: true });
      s += S.t(bx + bw + 12, esikY + 5, p.ev === 'sessiz' ? 'Necesidad basal' : 'Anestesia + carga quirúrgica', { c: 'b k', renk: dekomp ? 'crit' : 'warn' });
      s += S.t(bx + bw + 12, by + 22, `Reserva restante: ${p.rez}%`, { c: 'b k' });
      s += S.t(bx + bw + 12, by + 48, 'Autopsias: cirrosis hasta 5%', { c: 'k m' });
      s += S.t(bx + bw + 12, by + 68, 'Cirugía en últimos 2 años: 10%', { c: 'k m' });
      const durum = dekomp ? 'Riesgo de descompensación / insuficiencia ↑' : 'Los signos clínicos pueden pasar inadvertidos';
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
        return 'En un paciente con reserva hepática disminuida, el estrés de la anestesia y la cirugía puede desencadenar descompensación hepática e insuficiencia hepática manifiesta. [[K7 s. 1368]]';
      }
      if (p.ev === 'yuk') {
        return 'El 10% de los pacientes con hepatopatía se somete a cirugía en los últimos 2 años de su vida; la mayor carga puede poner de manifiesto una pérdida de reserva latente. [[K7 s. 1367–1368]]';
      }
      return 'Debido a la considerable reserva funcional del hígado, los síntomas suelen permanecer ocultos hasta que el daño es extenso; en algunas series de autopsias la incidencia de cirrosis llega al 5%. [[K7 s. 1367–1368]]';
    }
  });

  /* ---------- 2) Karaciğer hastalığında koagülasyon dengesi (terazi + vWF + TEG) ---------- */
  VIZ.kl13a_koag = (el) => SEKIL.sahne(el, {
    baslik: 'Equilibrio de la coagulación y evaluación viscoelástica en la hepatopatía',
    vb: [640, 325],
    vbDar: [360, 475],
    hareket: true,
    sure: 6,
    secenek: {
      id: 'k',
      ad: 'Estado hemostático',
      liste: [
        { d: 'normal', ad: 'Normal' },
        { d: 'denge', ad: 'Cirrosis: INR 3 · Plq 40.000' },
        { d: 'vwf', ad: 'vWF compensa' },
        { d: 'fibrin', ad: 'Hiperfibrinólisis / hemorragia' }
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
      s += S.t(cx, 22, 'Equilibrio entre procoagulantes y anticoagulantes', { a: 'middle', c: 'b k' });
      s += P(S, `M${cx} ${topY} L${cx} 174 M${cx - 54} 174 H${cx + 54}`, { renk: 'muted', w: 3 });
      const lx = cx - 104, rx = cx + 104;
      s += S.cizgi([ [lx, leftY - 26], [rx, rightY - 26] ], { renk: 'ink', w: 3.2 });
      s += nokta(S, cx, (leftY + rightY) / 2 - 26, 5, 'accent', 'ink');
      /* Kefeler */
      [
        [lx, leftY, 'Procoagulantes', k === 'normal' ? 'Factores N' : 'TP / INR ↑', 'warn'],
        [rx, rightY, 'Anticoagulantes', k === 'normal' ? 'Prot C · AT · TFPI' : 'Prot C · AT · TFPI ↓', 'basic']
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
      s += S.t(vx0, vy + 72, k === 'vwf' ? 'El vWF aumentado permite la activación incluso con pocas plaquetas' : 'Equilibrio de la trombina en presencia de trombomodulina endotelial', { c: 'k', renk: 'muted' });
      /* Sağ / alt panel: TEG / ROTEM pıhtı genliği izlemi */
      const gx = dar ? 16 : 380, gy = dar ? 326 : 36, gw = dar ? 328 : 244, gh = dar ? 132 : 244;
      s += S.kutu(gx, gy, gw, gh, { dolgu: 'paper', renk: 'line', r: 10 });
      s += S.t(gx + 12, gy + 22, 'TEG / ROTEM / Sonoclot (esquema)', { c: 'b k' });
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
      const badge = k === 'denge' ? 'Puede ser hipercoagulable: evaluar primero'
        : k === 'fibrin' ? 'Hiperfibrinólisis: lisis del coágulo ↑'
          : k === 'vwf' ? 'El aumento del vWF preserva la coagulación'
            : 'Hemostasia global equilibrada';
      s += S.rozet(gx + gw / 2, gy + gh - 20, badge, {
        dolgu: k === 'fibrin' ? 'crit-soft' : k === 'denge' ? 'warn-soft' : 'ok-soft',
        renk: k === 'fibrin' ? 'crit' : k === 'denge' ? 'warn' : 'ok',
        w: gw - 20
      });
      return s;
    },
    metin: (p) => {
      if (p.k === 'denge') return 'En algunos pacientes cirróticos puede existir un estado hipercoagulable incluso con un INR de 3 y un recuento de plaquetas de 40.000/μL; no se suspende la profilaxis del TEV ni se administra PFC sin una evaluación previa. [[K7 s. 1368–1369]]';
      if (p.k === 'vwf') return 'Con un recuento de plaquetas >40.000/μL, la coagulación puede ser normal incluso en la cirrosis grave; el vWF aumentado puede favorecer la activación plaquetaria incluso con recuentos más bajos. [[K7 s. 1368]]';
      if (p.k === 'fibrin') return 'En la cirrosis es típica la hiperfibrinólisis y puede aumentar la lisis del coágulo; TEG, ROTEM y Sonoclot son las pruebas que mejor reflejan el estado global frente a las pruebas aisladas. [[K7 s. 1368–1369]]';
      return 'En la hepatopatía crónica, junto con los procoagulantes también disminuyen la proteína C, la antitrombina y el TFPI; el equilibrio puede confirmarse en presencia de trombomodulina endotelial. [[K7 s. 1368]]';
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
    baslik: 'Evolución temporal de la hepatitis vírica aguda y tasas de cronificación',
    vb: [640, 340],
    vbDar: [380, 405],
    x: { min: 0, max: 20, ad: 'Semana (evolución temporal esquemática)', adimlar: [0, 2, 6, 12, 16, 20] },
    y: { min: 0, max: 11, ad: 'Nivel relativo (esquema)', adimlar: [0, 5, 10] },
    secenek: {
      id: 'v',
      ad: 'Virus causal',
      liste: [
        { d: 'hav', ad: 'VHA / VHE' },
        { d: 'hbv', ad: 'VHB (3%–10% crónica)' },
        { d: 'hcv', ad: 'VHC (≥50% crónica)' }
      ]
    },
    param: [{ id: 'hf', ad: 'Semana elegida', min: 0, max: 20, adim: 1, deger: 6, birim: 'sem' }],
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
      let s = S.t(X(1), Y(10.3), dar ? 'Pród.' : 'Pródromo', { a: 'middle', c: 'k m' });
      s += S.t(X(6.5), Y(10.3), 'Ictericia (2–12 sem)', { a: 'middle', c: 'k m' });
      s += S.t(X(16) + 5, Y(2.8), dar ? '~4 meses' : 'Recup. en ~4 meses', { a: 'start', c: 'k b', renk: 'ok' });
      s += S.t(X(p.hf) + (p.hf > 15 ? -6 : 6), Y(9.4), `${p.hf}. hf`, { a: p.hf > 15 ? 'end' : 'start', c: 'k b', renk: 'accent' });
      s += S.t(X(3.3), Y(VIR_X(3.3, p.v)) + 16, 'Transaminasas', { c: 'k b', renk: 'crit' });
      s += S.t(X(9.2), Y(VIR_BIL(9.2, p.v)) - 10, 'Ictericia', { c: 'k b', renk: 'warn' });
      s += S.kutu(bx, ky, bw, dar ? 62 : 66, { dolgu: 'paper', renk: 'line', r: 8 });
      s += S.t(bx + 8, ky + 17, dar ? 'Tasa crónica activa' : 'Tasa de hepatitis crónica activa', { c: 'b k' });
      s += S.t(bx + 8, ky + 36, dar ? 'VHB: 3%–10% · HBsAg+ ≤30%' : 'VHB: 3%–10% · portadores ≤30% HBsAg(+)', { c: 'k', renk: p.v === 'hbv' ? 'clin' : 'muted' });
      s += S.t(bx + 8, ky + 54, dar ? 'VHC: ≥50% · portadores ~0,5%–1%' : 'VHC: ≥50% · portadores ~0,5%–1% ARN(+)', { c: 'k', renk: p.v === 'hcv' ? 'crit' : 'muted' });
      return s;
    },
    okuma: (p) => {
      if (p.v === 'hav') return `Semana ${p.hf}: el VHA y el VHE se transmiten por vía fecal–oral; tras un pródromo de 1–2 semanas y una ictericia de 2–12 semanas, la recuperación completa suele alcanzarse en 4 meses (~16 sem). [[K7 s. 1370]]`;
      if (p.v === 'hbv') return `Semana ${p.hf}: el VHB se transmite por vía percutánea o por fluidos y su evolución es más prolongada; el 3%–10% desarrolla hepatitis crónica activa y el HBsAg persiste hasta en el 30% de los portadores (la vacuna y la inmunoglobulina hiperinmune son eficaces). [[K7 s. 1370–1371]]`;
      return `Semana ${p.hf}: tras la infección por el VHC, al menos el 50% desarrolla hepatitis crónica activa y ~0,5%–1% son portadores asintomáticos; no hay vacuna ni profilaxis protectora, y la vigilancia del CHC continúa. [[K7 s. 1370–1371]]`;
    }
  });

  /* ---------- 4) İlaca ve toksine bağlı hepatit (histolojik resim + noktalı inceleme) ---------- */
  VIZ.kl13a_ilac = (el) => SEKIL.cizim(el, {
    baslik: 'Patrones de lesión hepatocitaria por fármacos y toxinas (Tabla 34–2)',
    giris: 'Pulse los puntos numerados para ver los mecanismos de lesión y los agentes responsables en el corte esquemático del lobulillo hepático. [[K7 s. 1371–1372]]',
    gorunumler: [{
      ad: 'Mapa de lesión hepatocitaria',
      resim: '../img/klinik/13a-hepatosit-hasar.webp',
      en: 1024,
      boy: 687,
      noktalar: [
        { x: 235, y: 165, ad: 'Alcohol e infiltración grasa', metin: 'El consumo crónico de alcohol produce infiltración grasa y hepatomegalia al reducir la oxidación de los ácidos grasos, aumentar su captación y esterificación y disminuir la síntesis y la liberación de lipoproteínas; la hepatitis alcohólica es probablemente la forma más frecuente. [[K7 s. 1371]]' },
        { x: 760, y: 175, ad: 'Necrosis tóxica directa dependiente de la dosis', metin: 'Toxinas directas: alcohol, paracetamol (la ingesta de ≥25 g suele causar hepatotoxicidad fulminante mortal), salicilatos, tetraciclinas, tricloroetileno, cloruro de vinilo, tetracloruro de carbono, fósforo amarillo y setas venenosas (Amanita, Galerina). [[K7 s. 1371–1372]]' },
        { x: 225, y: 515, ad: 'Reacción inflamatoria idiosincrásica', metin: 'Fármacos que pueden causar hepatitis idiosincrásica de forma imprevisible: anestésicos volátiles (halotano), fenitoína, sulfonamidas, rifampicina e indometacina; el curso clínico suele simular una hepatitis vírica. [[K7 s. 1371–1372]]' },
        { x: 495, y: 345, ad: 'Mecanismo mixto (tóxico + idiosincrásico)', metin: 'Fármacos que pueden producir hepatitis tanto por un mecanismo tóxico directo como por un mecanismo idiosincrásico: metildopa, isoniazida, valproato sódico y amiodarona. [[K7 s. 1371–1372]]' },
        { x: 795, y: 535, ad: 'Lesión canalicular principalmente colestásica', metin: 'Fármacos que causan reacciones de tipo principalmente colestásico: clorpromazina, ciclosporina, anticonceptivos orales, esteroides anabolizantes, estolato de eritromicina y tiamazol. [[K7 s. 1371–1372]]' }
      ]
    }]
  });

  /* ---------- 5) Akut hepatitte perioperatif karar algoritması (eşkenar dörtgen dallanma) ---------- */
  const PER_AD = ['Momento de la cirugía', 'Abstinencia etílica', 'Análisis y coagulación', 'Protección intraop.'];
  const PER_METIN = [
    'La cirugía electiva se pospone hasta que las pruebas hepáticas se normalicen; el paciente con hepatitis tiene riesgo de encefalopatía, coagulopatía o síndrome hepatorrenal. [[K7 s. 1366, 1372–1373]]',
    'Como en la abstinencia alcohólica aguda la mortalidad perioperatoria puede llegar al 50%, solo se considera la cirugía urgente; en la abstinencia se administran tiamina y benzodiacepinas, pero en la encefalopatía debe vigilarse el riesgo de coma (flumazenilo). [[K7 s. 1372–1374]]',
    'El TP es el mejor indicador de síntesis, y un INR ≥1,5 persistente tras vitamina K indica disfunción grave (puede ser necesario PFC); en la hepatitis alcohólica AST > ALT y en otras causas ALT > AST. [[K7 s. 1373]]',
    'El isoflurano y el sevoflurano preservan el flujo sanguíneo hepático y el aporte de O₂; se evitan la hipotensión, la activación simpática excesiva y las presiones medias elevadas en la vía aérea, y puede emplearse anestesia regional si no hay coagulopatía. [[K7 s. 1366, 1374]]'
  ];
  VIZ.kl13a_periop = (el) => SEKIL.adim(el, {
    baslik: 'Algoritmo de decisión perioperatoria y protección de órganos en la hepatitis aguda',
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
        let s = eskenar(x, 42, ['¿Cirugía', 'urgente?'], true);
        s += S.ok([ [x - dw, 42], [lx, 42], [lx, 94] ], { renk: i === 0 ? 'warn' : 'muted', w: i === 0 ? 2.6 : 1.5 });
        s += S.ok([ [x + dw, 42], [rx, 42], [rx, 94] ], { renk: i >= 1 ? 'accent' : 'muted', w: i >= 1 ? 2.6 : 1.5 });
        s += S.t(lx, 32, 'No', { a: 'middle', c: 'k' }) + S.t(rx, 32, 'Sí (urgente)', { a: 'middle', c: 'k b' });
        s += kutu(lx, 96, 152, 48, ['Diferir electiva', 'SHR / encefalopatía'], 'warn', i === 0);
        s += eskenar(rx, 122, ['¿Abstinencia', 'alcohólica?'], i >= 1);
        s += S.ok([ [rx, 150], [rx, 186] ], { renk: i === 1 ? 'crit' : 'muted', w: i === 1 ? 2.6 : 1.5 });
        s += S.t(rx + 6, 174, 'Sí', { c: 'k' });
        s += kutu(rx, 188, 156, 52, ['Mortalidad hasta el 50%', 'BZD + tiamina'], 'crit', i === 1);
        s += S.ok([ [rx - dw, 122], [180, 122], [180, 266], [lx, 266], [lx, 286] ], { renk: i >= 2 ? 'accent' : 'muted', w: i >= 2 ? 2.6 : 1.5 });
        s += eskenar(lx, 316, ['Vit. K →', '¿INR ≥1,5?'], i >= 2);
        s += S.ok([ [lx, 344], [lx, 384] ], { renk: i === 2 ? 'clin' : 'muted', w: i === 2 ? 2.6 : 1.5 });
        s += S.t(lx + 6, 368, 'Sí', { c: 'k' });
        s += kutu(lx, 386, 154, 52, ['Daño grave · PFC', 'Corregir K⁺/Mg²⁺/glucosa'], 'clin', i === 2);
        s += S.ok([ [lx + dw, 316], [rx, 316], [rx, 384] ], { renk: i === 3 ? 'ok' : 'muted', w: i === 3 ? 2.6 : 1.5 });
        s += S.t(214, 308, 'No / listo', { a: 'middle', c: 'k m' });
        s += kutu(rx, 386, 156, 52, ['Isoflurano / sevoflurano', 'Mantener PA · evitar ↑Pva'], 'ok', i === 3);
        s += S.t(14, 466, '• Alcohólica: AST > ALT · Otras: ALT > AST', { c: 'k' });
        s += S.t(14, 488, '• Opioides en dosis altas o repetidas: efecto prolongado · anestesia regional si no hay coagulopatía', { c: 'k' });
        s += S.t(14, 510, '• En la enfermedad avanzada no se administra premedicación de rutina', { c: 'k m' });
        return s;
      }
      const lx = 136, rx = 492;
      let s = eskenar(x, 42, ['¿Cirugía', 'urgente?'], true);
      s += S.ok([ [x - dw, 42], [lx, 42], [lx, 96] ], { renk: i === 0 ? 'warn' : 'muted', w: i === 0 ? 2.6 : 1.5 });
      s += S.ok([ [x + dw, 42], [rx, 42], [rx, 86] ], { renk: i >= 1 ? 'accent' : 'muted', w: i >= 1 ? 2.6 : 1.5 });
      s += S.t(lx + 6, 35, 'No (electiva)', { c: 'k' }) + S.t(rx - 6, 35, 'Sí (urgente)', { a: 'end', c: 'k b' });
      s += kutu(lx, 98, 210, 46, ['Posponer hasta normalizar las pruebas', 'Riesgo de SHR / encefalopatía'], 'warn', i === 0);
      s += eskenar(rx, 118, ['¿Abstinencia aguda', 'alcohólica?'], i >= 1);
      s += S.ok([ [rx, 146], [rx, 190] ], { renk: i === 1 ? 'crit' : 'muted', w: i === 1 ? 2.6 : 1.5 });
      s += S.t(rx + 6, 174, 'Sí', { c: 'k' });
      s += kutu(rx, 192, 236, 48, ['Mortalidad hasta el 50% · solo urgente', 'Benzodiacepina + tiamina (riesgo de coma)'], 'crit', i === 1);
      s += S.ok([ [rx - dw, 118], [x - 42, 118], [x - 42, 200], [lx + dw, 200] ], { renk: i >= 2 ? 'accent' : 'muted', w: i >= 2 ? 2.6 : 1.5 });
      s += S.t(x - 10, 110, 'Evaluar', { c: 'k m' });
      s += eskenar(lx, 216, ['Tras vit. K', '¿INR ≥1,5?'], i >= 2);
      s += S.ok([ [lx, 244], [lx, 286] ], { renk: i === 2 ? 'clin' : 'muted', w: i === 2 ? 2.6 : 1.5 });
      s += S.t(lx + 6, 270, 'Sí', { c: 'k' });
      s += kutu(lx, 288, 226, 48, ['Disfunción grave · valorar PFC', 'Corregir K⁺/Mg²⁺/glucosa'], 'clin', i === 2);
      s += S.ok([ [lx + dw, 224], [312, 224], [312, 312], [rx - 122, 312] ], { renk: i === 3 ? 'ok' : 'muted', w: i === 3 ? 2.6 : 1.5 });
      s += S.t(290, 246, 'No /', { a: 'middle', c: 'k m' }) + S.t(290, 262, 'corregido', { a: 'middle', c: 'k m' });
      s += kutu(rx, 288, 244, 48, ['Elegir isoflurano / sevoflurano', 'Mantener PA · evitar Pva alta / activación simpática excesiva'], 'ok', i === 3);
      return s;
    },
    adimlar: PER_AD.map((ad, i) => ({ ad, metin: PER_METIN[i], ciz: () => '' }))
  });

  /* ---------- 6) Kronik hepatit alt tipleri (biyopsi histoloji resmi + noktalı inceleme) ---------- */
  VIZ.kl13a_kronik = (el) => SEKIL.cizim(el, {
    baslik: 'Biopsia hepática en los subtipos de hepatitis crónica y progresión a cirrosis',
    giris: 'Pulse los puntos numerados para ver los tres patrones de biopsia y su efecto en el manejo anestésico. [[K7 s. 1374–1375]]',
    gorunumler: [{
      ad: 'Patrones de biopsia',
      resim: '../img/klinik/13a-kronik-biyopsi.webp',
      en: 1024,
      boy: 572,
      noktalar: [
        { x: 175, y: 286, ad: 'Hepatitis crónica persistente y lobulillar', metin: 'Son dos de los tres síndromes diferenciados por biopsia (crónica persistente y crónica lobulillar); estos pacientes se manejan de forma similar a los pacientes con hepatitis aguda. [[K7 s. 1374–1375]]' },
        { x: 105, y: 185, ad: 'Aminotransferasas elevadas durante más de 6 meses', metin: 'La hepatitis crónica se define por una elevación de aminotransferasas de más de 6 meses; el aumento enzimático puede ser solo leve y suele correlacionarse mal con la gravedad de la enfermedad. [[K7 s. 1366, 1374–1375]]' },
        { x: 512, y: 270, ad: 'Hepatitis crónica activa y necrosis en sacabocados', metin: 'Se destruye la arquitectura celular normal y la biopsia muestra necrosis en sacabocados; la causa más frecuente es una infección previa por el VHB o el VHC, y también puede aparecer con metildopa, isoniazida y nitrofurantoína. [[K7 s. 1374–1375]]' },
        { x: 445, y: 175, ad: 'Hepatitis crónica activa autoinmune', metin: 'Los pacientes sin infección crónica por VHB/VHC suelen responder bien a los inmunodepresores; se administran corticoides a largo plazo con o sin azatioprina. También pueden surgir problemas autoinmunes como diabetes o tiroiditis y los efectos del uso prolongado de esteroides; la artritis y la serositis son manifestaciones extrahepáticas frecuentes. [[K7 s. 1375]]' },
        { x: 848, y: 245, ad: 'Progresión a cirrosis (20%–50%)', metin: 'En el 20%–50% de los pacientes con hepatitis crónica activa la cirrosis está presente al inicio o se desarrolla con el tiempo; por ello el paciente se maneja como si ya tuviera cirrosis. [[K7 s. 1375]]' }
      ]
    }]
  });
})();
