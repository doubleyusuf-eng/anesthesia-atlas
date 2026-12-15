(function () {
  'use strict';
  const VIZ = window.VIZ;
  const f1 = (v) => String(Math.round(v * 10) / 10);
  const P = (S, d, o = {}) =>
    `<path d="${d}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w ?? 1.6};opacity:${o.op ?? 1};stroke-linejoin:round;stroke-linecap:round${o.kesik ? ';stroke-dasharray:5 4' : ''}"/>`;
  const EL = (S, x, y, rx, ry, o = {}) =>
    `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w ?? 1.4};opacity:${o.op ?? 1}"/>`;
  const C = (S, x, y, r, o = {}) =>
    `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w ?? 1.5};opacity:${o.op ?? 1}"/>`;

  /* ---------- 1) Perioperatif sıcaklık eğrisi (Şekil 52–1, SEKIL.grafik) ---------- */
  const ISI_YOK = (x) => (x <= 1 ? 37 - 2 * x : x <= 4 ? 35 - (x - 1) / 3 : 34);
  const ISI_ON = (x) => (x <= 1 ? 37 - 0.9 * x : x <= 4 ? 36.1 - 0.25 * (x - 1) : 35.35);
  const ISI_AKTIF = (x) => (x <= 1 ? 37 - 1.5 * x : x <= 4 ? 35.5 + 0.12 * (x - 1) : 35.86);
  VIZ.kl26_isi = (el) => SEKIL.grafik(el, {
    baslik: 'Curso de la temperatura central en la anestesia general (Figura 52–1) y efecto del calentamiento',
    vb: [640, 330],
    vbDar: [380, 395],
    x: { min: 0, max: 7, ad: 'Duración de la anestesia (h)', adimlar: [0, 1, 2, 3, 4, 5, 6, 7] },
    y: { min: 33, max: 38, ad: 'Temperatura central (°C)', adimlar: [33, 34, 35, 36, 37, 38] },
    secenek: {
      id: 'mod',
      ad: 'Estrategia',
      liste: [
        { d: 'yok', ad: 'Sin calentamiento (Figura 52–1)' },
        { d: 'on', ad: 'Precalent. 30 min (esquema)' },
        { d: 'aktif', ad: 'Calentamiento activo intraop. (esquema)' }
      ]
    },
    param: [{ id: 'saat', ad: 'Hora de control', min: 0, max: 7, adim: 0.5, deger: 1, birim: 'h' }],
    bolgeler: () => [
      { x1: 0, x2: 1, renk: 'warn-soft', ad: '' },
      { x1: 1, x2: 4, renk: 'basic-soft', ad: '' },
      { x1: 4, x2: 7, renk: 'ok-soft', ad: '' }
    ],
    yatay: () => [{ y: 36, ad: '', renk: 'crit' }],
    dikey: (p) => [{ x: p.saat, ad: '', renk: 'accent' }],
    egriler: [
      { f: ISI_YOK, renk: 'crit', w: 3 },
      { f: ISI_ON, renk: 'ok', kesik: true, w: 2.4, goster: (p) => p.mod === 'on' },
      { f: ISI_AKTIF, renk: 'basic', kesik: true, w: 2.4, goster: (p) => p.mod === 'aktif' }
    ],
    noktalar: (p) => {
      const pts = [{ x: p.saat, y: ISI_YOK(p.saat), renk: 'crit' }];
      if (p.mod === 'on') pts.push({ x: p.saat, y: ISI_ON(p.saat), renk: 'ok' });
      if (p.mod === 'aktif') pts.push({ x: p.saat, y: ISI_AKTIF(p.saat), renk: 'basic' });
      return pts;
    },
    ek: (S, p, X, Y) => {
      const dar = S.dar;
      const bw = dar ? 186 : 220, bx = X(7) - bw - 4, by = Y(37.9);
      let s = S.t(X(0.5), Y(37.72), dar ? 'Fase 1' : 'Fase 1: Redistribución', { a: 'middle', c: 'k m' });
      s += S.t(X(dar ? 1.85 : 2.4), Y(37.72), dar ? 'Fase 2' : 'Fase 2: Pérdida al entorno', { a: 'middle', c: 'k m' });
      s += S.t(X(5.5), Y(33.25), 'Fase 3: Meseta', { a: 'middle', c: 'k m' });
      s += S.t(X(6.9), Y(36.12), '36 °C (límite de hipotermia)', { a: 'end', c: 'k', renk: 'crit' });
      s += S.t(X(5.5), Y(33.68), 'Sin calentamiento (K7 Figura 52–1)', { a: 'middle', c: 'b k', renk: 'crit' });
      if (p.mod === 'on') s += S.t(X(5.5), Y(35.58), 'Precalent. (esquema)', { a: 'middle', c: 'b k', renk: 'ok' });
      if (p.mod === 'aktif') s += S.t(X(5.5), Y(35.65), 'Calor activo (esquema)', { a: 'middle', c: 'b k', renk: 'basic' });
      s += S.t(X(p.saat) + (p.saat >= 6 ? -6 : 6), Y(33.25), `${String(p.saat).replace('.', ',')} sa`, { a: p.saat >= 6 ? 'end' : 'start', c: 'b k', renk: 'accent' });
      s += S.kutu(bx, by, bw, 58, { dolgu: 'paper', renk: 'line', r: 8 });
      s += S.t(bx + 10, by + 17, dar ? 'Intervalo interumbral' : 'Mecanismo del intervalo interumbral', { c: 'b k' });
      s += S.t(bx + 10, by + 35, '• Cada 1% de isoflurano → umbral −3 °C', { c: 'k' });
      s += S.t(bx + 10, by + 51, dar ? '• También se amplía en el bloqueo neuroaxial' : '• En el bloqueo neuroaxial el intervalo también se amplía', { c: 'k m' });
      return s;
    },
    okuma: (p) => {
      const idx = p.saat <= 1 ? 0 : p.saat <= 4 ? 1 : 2;
      const tYok = ISI_YOK(p.saat).toFixed(1).replace('.', ',');
      if (p.mod === 'on') return `${KL26_OKUMA.isi[idx][1]} El precalentamiento reduce la diferencia periferia–núcleo y limita el descenso de la fase inicial (en la curva sin calentamiento, a las ${String(p.saat).replace('.', ',')} h: ${tYok} °C) [[K7 s. 2293–2295]].`;
      if (p.mod === 'aktif') return `${KL26_OKUMA.isi[idx][1]} El calentamiento activo y el de líquidos y gases buscan reducir la pérdida de calor al entorno en la segunda fase (en la curva sin calentamiento, a las ${String(p.saat).replace('.', ',')} h: ${tYok} °C) [[K7 s. 2293–2295]].`;
      return `${KL26_OKUMA.isi[idx][1]} (Ejemplo del libro: 0 h 37 °C → 1 h 35 °C → 4 h 34 °C → 7 h 34 °C; punto seleccionado ${tYok} °C) [[K7 s. 2293–2294]].`;
    }
  });

  /* ---------- 2) Basınçlı sıcak hava sistemi (SEKIL.cizim) ---------- */
  VIZ.kl26_isitma = (el) => SEKIL.cizim(el, {
    baslik: 'Sistema de aire caliente forzado',
    giris: 'Seleccione un punto para ver el uso del equipo antes y después de la operación. [[K7 s. 2295–2296]]',
    gorunumler: [{
      ad: 'Sistema de calentamiento',
      resim: '../img/klinik/26-isitma.webp',
      en: 1024,
      boy: 512,
      noktalar: KL26_OKUMA.isitma.map(([ad, metin], i) => ({ ad, metin, x: i ? 670 : 86, y: i ? 241 : 261 }))
    }]
  });

  /* ---------- 3) Malign hipertermi: RyR1 kanalı, sarkomer & hipermetabolizma animasyonu ---------- */
  VIZ.kl26_kas = (el) => SEKIL.sahne(el, {
    baslik: 'Canal de calcio RyR1, contracción e hipermetabolismo en el músculo esquelético',
    vb: [640, 315],
    vbDar: [360, 465],
    hareket: true,
    sure: 6,
    secenek: {
      id: 'k',
      ad: 'Estado celular',
      liste: [
        { d: 'normal', ad: 'Relajación normal' },
        { d: 'mh', ad: 'Desencadenante → crisis de HM' },
        { d: 'dant', ad: 'Bloqueo por dantroleno' }
      ]
    },
    ciz: (S, t, p) => {
      const dar = S.dar, mh = p.k === 'mh', dant = p.k === 'dant';
      const ax = 16, ay = 14, aw = dar ? 328 : 374, ah = dar ? 226 : 286;
      let s = S.kutu(ax, ay, aw, ah, { dolgu: 'paper', renk: 'line', r: 10 });
      s += S.t(ax + 14, ay + 22, 'Retículo sarcoplásmico (RS), RyR1 y actina–miosina', { c: 'b k' });
      /* SR kesesi (üstte) */
      const sx = ax + 24, sy = ay + 42, sw = aw - 48, sh = 74;
      s += S.kutu(sx, sy, sw, sh, { dolgu: 'basic-soft', renk: 'basic', r: 16, w: 2 });
      s += S.t(sx + 14, sy + 22, 'Retículo sarcoplásmico (gran depósito de Ca²⁺)', { c: 'b k', renk: 'basic' });
      /* RyR1 kanalı (alt zarda iki protein alt birimi) */
      const rx = sx + sw * 0.5, ry = sy + sh;
      const gap = mh ? 18 : dant ? 4 : 6;
      s += S.kutu(rx - gap - 18, ry - 12, 18, 26, { dolgu: mh ? 'crit' : 'accent', renk: 'ink', r: 4 });
      s += S.kutu(rx + gap, ry - 12, 18, 26, { dolgu: mh ? 'crit' : 'accent', renk: 'ink', r: 4 });
      s += S.t(rx + gap + 22, ry + 18, 'Canal RyR1 (crom. 19)', { c: 'b k', renk: mh ? 'crit' : 'accent' });
      if (dant) {
        s += EL(S, rx, ry + 2, 12, 7, { dolgu: 'ok', renk: 'ink', w: 1.4 });
        s += S.t(rx - gap - 24, ry + 6, 'Dantroleno', { a: 'end', c: 'b k', renk: 'ok' });
      }
      /* Ca²⁺ iyon akışı */
      const sarkY = ry + 68;
      if (mh) {
        s += S.akis([ [rx - 8, ry - 6], [rx - 18, sarkY] ], t, { renk: 'crit', n: 5, hiz: 0.55, r: 3.6 });
        s += S.akis([ [rx + 8, ry - 6], [rx + 18, sarkY] ], t + 0.3, { renk: 'crit', n: 5, hiz: 0.55, r: 3.6 });
        s += S.t(rx - gap - 24, ry + 24, 'Ca²⁺ incontrolado ↑↑', { a: 'end', c: 'b k', renk: 'crit' });
      } else {
        s += S.akis([ [rx, ry + 2], [rx, sarkY - 12] ], t, { renk: dant ? 'ok' : 'basic', n: 1, hiz: 0.12, r: 2.5 });
      }
      /* Sarkomer / troponin + aktin–miyozin filamentleri */
      const kasil = mh ? 0.5 + 0.5 * Math.sin(t * 5) : 0;
      const dx = mh ? 12 + kasil * 8 : 0;
      s += S.kutu(sx + 10, sarkY - 10, sw - 20, 62, { dolgu: mh ? 'crit-soft' : 'paper', renk: mh ? 'crit' : 'line', r: 8 });
      for (let row = 0; row < 2; row++) {
        const fy = sarkY + 12 + row * 24;
        s += P(S, `M${sx + 24} ${fy} H${rx - 18 + dx}`, { renk: 'basic', w: 3.5 });
        s += P(S, `M${sx + sw - 24} ${fy} H${rx + 18 - dx}`, { renk: 'basic', w: 3.5 });
        s += P(S, `M${rx - 36} ${fy - 7} H${rx + 36}`, { renk: mh ? 'crit' : 'clin', w: 4 });
      }
      s += S.t(rx, sarkY + 72, mh ? 'La troponina deja de inhibir la contracción → ¡contracción sostenida!' : dant ? 'Se suprime la liberación de Ca²⁺ → el músculo se relaja' : 'La troponina sigue inhibiendo la contracción', { a: 'middle', c: 'b k', renk: mh ? 'crit' : dant ? 'ok' : 'muted' });
      /* Sağ / alt metabolik gösterge paneli */
      const px = dar ? 16 : 404, py = dar ? 252 : 14, pw = dar ? 328 : 220, ph = dar ? 198 : 286;
      s += S.kutu(px, py, pw, ph, { dolgu: 'paper', renk: 'line', r: 10 });
      s += S.t(px + 14, py + 22, 'Respuesta metabólica celular (esquema)', { c: 'b k' });
      const vals = mh ? [0.95, 0.92, 0.96, 0.90] : dant ? [0.30, 0.28, 0.30, 0.25] : [0.22, 0.22, 0.22, 0.20];
      const lbls = ['Actividad ATPasa', 'Consumo de O₂', 'Producción de CO₂', 'Lactato y calor'];
      lbls.forEach((ad, idx) => {
        const by = py + 44 + idx * (dar ? 36 : 54);
        const bw = pw - 28;
        s += S.t(px + 14, by, ad, { c: 'k b' });
        s += S.kutu(px + 14, by + 6, bw, 12, { dolgu: 'paper', renk: 'line', r: 6 });
        const col = mh ? 'crit' : dant ? 'ok' : 'basic';
        s += S.kutu(px + 14, by + 6, Math.max(14, bw * vals[idx]), 12, { dolgu: col, renk: col, r: 6 });
      });
      return s;
    },
    metin: (p) => KL26_OKUMA.kas[p.k === 'normal' ? 0 : p.k === 'mh' ? 1 : 2][1]
  });

  /* ---------- 4) Monitördeki değişiklikten kas hasarına (canlı izlem + idrar/CK) ---------- */
  VIZ.kl26_bulgu = (el) => SEKIL.sahne(el, {
    baslik: 'Curso de la capnografía, la hemodinámica, la temperatura y la destrucción muscular en un episodio de HM',
    vb: [640, 325],
    vbDar: [360, 475],
    hareket: true,
    sure: 6,
    secenek: {
      id: 'ev',
      ad: 'Etapa clínica',
      liste: [
        { d: 'etco2', ad: '1. Capnografía (ETCO₂ 2–3×)' },
        { d: 'hemo', ad: '2. Simpático y hemodinámica' },
        { d: 'kas', ad: '3. Fiebre, mioglobina y CK' }
      ]
    },
    ciz: (S, t, p) => {
      const dar = S.dar, ev = p.ev;
      const mx = 16, my = 14, mw = dar ? 328 : 374, mh = dar ? 244 : 294;
      let s = S.kutu(mx, my, mw, mh, { dolgu: 'paper', renk: 'line', r: 10 });
      s += S.t(mx + 14, my + 22, 'Monitor de quirófano (onda esquemática)', { c: 'b k' });
      /* EKG izlemi */
      const ecgY = my + 62, gx = mx + 16, gw = mw - 120;
      const freq = ev === 'etco2' ? 2.4 : ev === 'hemo' ? 3.6 : 4.2;
      const ePts = [];
      for (let u = 0; u <= 70; u++) {
        const uu = u / 70, xx = gx + uu * gw;
        const ph = (uu * freq + t * 0.6) % 1;
        let dy = 0;
        if (ph > 0.18 && ph < 0.24) dy = -4;
        else if (ph >= 0.24 && ph < 0.28) dy = 4;
        else if (ph >= 0.28 && ph < 0.33) dy = -18;
        else if (ph >= 0.33 && ph < 0.37) dy = 7;
        else if (ph >= 0.45 && ph < 0.56) dy = -5;
        ePts.push([xx, ecgY + dy]);
      }
      s += S.cizgi(ePts, { renk: 'ok', w: 2 });
      s += S.t(gx + gw + 10, ecgY - 6, ev === 'etco2' ? 'FC 84' : ev === 'hemo' ? 'FC 148 ↑' : 'FC 162', { c: 'b k', renk: ev === 'etco2' ? 'ok' : 'crit' });
      s += S.t(gx + gw + 10, ecgY + 12, ev === 'hemo' ? 'HTA → ↓PA' : ev === 'kas' ? '¡Arritmia!' : 'Sinusal', { c: 'k', renk: ev === 'etco2' ? 'muted' : 'warn' });
      /* Kapnografi kare dalgası (sabit ventilasyonda 2–3 kat yükselme) */
      const capBase = my + 168, capH = ev === 'etco2' ? 54 : 62;
      const cPts = [];
      for (let u = 0; u <= 80; u++) {
        const uu = u / 80, xx = gx + uu * gw;
        const ph = (uu * 2.5 - t * 0.25 + 10) % 1;
        const amp = (0.35 + 0.65 * Math.min(1, uu * 1.3)) * capH;
        const h = ph < 0.55 ? amp : 0;
        cPts.push([xx, capBase - h]);
      }
      s += S.cizgi(cPts, { renk: 'warn', w: 2.2 });
      s += S.t(gx + gw + 10, capBase - 30, ev === 'etco2' ? 'ETCO₂ 2–3× ↑' : 'ETCO₂ ↑↑', { c: 'b k', renk: 'warn' });
      s += S.t(gx + gw + 10, capBase - 12, 'Vent. estable', { c: 'k m' });
      /* Sıcaklık eğilimi */
      const ty = my + mh - 36;
      s += S.rozet(mx + mw / 2, ty, ev === 'kas' ? 'Temperatura: ¡puede subir 1 °C cada 5 min!' : 'Signo precoz: hipercapnia inexplicada + taquicardia', { dolgu: ev === 'kas' ? 'crit-soft' : 'warn-soft', renk: ev === 'kas' ? 'crit' : 'warn', w: mw - 24 });
      /* Sağ / alt panel: İdrar rengi (miyoglobinüri) + CK tepe değeri */
      const px = dar ? 16 : 404, py = dar ? 270 : 14, pw = dar ? 328 : 220, ph = dar ? 190 : 294;
      s += S.kutu(px, py, pw, ph, { dolgu: 'paper', renk: 'line', r: 10 });
      s += S.t(px + 14, py + 22, 'Destrucción muscular y gasometría', { c: 'b k' });
      /* İdrar kabı */
      const ux = px + 24, uy = py + 42, uw = 46, uh = 78;
      s += S.kutu(ux, uy, uw, uh, { dolgu: 'paper', renk: 'muted', r: 6 });
      s += `<path d="M${ux + 2} ${uy + 24} q11 -3 21 0 t21 0 v${uh - 26} h-42 Z" style="fill:${S.renk(ev === 'kas' ? 'crit' : 'warn-soft')};stroke:none"/>`;
      s += S.daire(ux + uw / 2, uy + 14, 4, { dolgu: ev === 'kas' ? 'crit-soft' : 'ok-soft', renk: ev === 'kas' ? 'crit' : 'ok', w: 1.4 });
      s += S.t(ux + uw + 12, uy + 22, ev === 'kas' ? 'Orina oscura' : 'Control urinario', { c: 'b k', renk: ev === 'kas' ? 'crit' : 'muted' });
      s += S.t(ux + uw + 12, uy + 40, ev === 'kas' ? '¡Mioglobinuria!' : 'Color y diuresis', { c: 'k' });
      s += S.t(ux + uw + 12, uy + 62, 'Pico de CK: 12–18 h', { c: 'k' });
      s += S.t(ux + uw + 12, uy + 80, '>20.000 UI/L muy sugestivo', { c: 'b k', renk: ev === 'kas' ? 'crit' : 'muted' });
      s += S.t(px + 14, py + ph - 38, '• Acidosis mixta · K⁺ ↑ · SvO₂ ↓', { c: 'k' });
      s += S.t(px + 14, py + ph - 18, '• Dantroleno tardío → riesgo de LRA y CID', { c: 'k', renk: 'crit' });
      return s;
    },
    metin: (p) => KL26_OKUMA.bulgu[p.ev === 'etco2' ? 0 : p.ev === 'hemo' ? 1 : 2][1]
  });

  /* ---------- 5) MH krizinde ilk müdahale ve dallanan tedavi algoritması (Tablo 52–4) ---------- */
  VIZ.kl26_kriz = (el) => SEKIL.adim(el, {
    baslik: 'Manejo urgente de la crisis de HM y decisiones según los hallazgos (Tabla 52–4)',
    vb: [640, 385],
    vbDar: [360, 520],
    oto: false,
    ortak: (S, i) => {
      const dar = S.dar, x = S.w / 2, hw = dar ? 76 : 92;
      const eskenar = (cx, cy, metin, on) =>
        `<path d="M${cx} ${cy - 26} l${hw} 26 -${hw} 26 -${hw} -26 Z" style="fill:${S.renk(on ? 'accent-soft' : 'paper')};stroke:${S.renk(on ? 'accent' : 'muted')};stroke-width:${on ? 2.2 : 1.4};stroke-linejoin:round"/>`
        + S.t(cx, cy - (metin.length > 1 ? 3 : -4), metin, { a: 'middle', c: 'k b', lh: 14 });
      const kutu = (cx, y, w, h, metin, col, on) =>
        S.kutu(cx - w / 2, y, w, h, { yazi: metin, yc: 'k b', lh: 14, dolgu: on ? col + '-soft' : 'paper', renk: on ? col : 'line', w: on ? 2.2 : 1.4 });
      let s = '';
      /* Üst adım kutusu: İlk müdahale (adım 0) */
      s += kutu(x, 10, dar ? 336 : 560, 54, dar ? ['1. Suspender volátil y succinilcolina · Pedir ayuda', '2. O₂ al 100% + dantroleno 2,5 mg/kg IV de inmediato'] : ['1. Suspender volátil y succinilcolina · Avisar al cirujano · Pedir ayuda', '2. Hiperventilación con O₂ al 100% + dantroleno 2,5 mg/kg IV de inmediato'], 'crit', i === 0);
      s += S.ok([ [x, 64], [x, 90] ], { renk: i >= 1 ? 'accent' : 'muted', w: 2 });
      /* Karar 1: Süren metabolik asidoz / ağır hiperkalemi / ateş */
      const c1 = dar ? 92 : 112, c2 = dar ? 268 : 320, c3 = dar ? 180 : 528;
      if (dar) {
        s += eskenar(c1, 118, ['¿Acidosis metabólica', 'persistente?'], i === 1);
        s += S.ok([ [c1, 144], [c1, 174] ], { renk: i === 1 ? 'warn' : 'muted', w: i === 1 ? 2.4 : 1.4 });
        s += kutu(c1, 176, 160, 50, ['Dar NaHCO₃ IV', '(¡empeora la hipercapnia!)'], 'warn', i === 1);
        s += eskenar(c2, 118, ['¿Hiperpotasemia', 'grave?'], i === 2);
        s += S.ok([ [c2, 144], [c2, 174] ], { renk: i === 2 ? 'clin' : 'muted', w: i === 2 ? 2.4 : 1.4 });
        s += kutu(c2, 176, 160, 50, ['Dextrosa 25–50 g +', 'Insulina regular 10–20 U'], 'clin', i === 2);
        s += eskenar(c3, 272, ['¿Sube la', 'temperatura?'], i === 3);
        s += S.ok([ [c3, 298], [c3, 326] ], { renk: i === 3 ? 'basic' : 'muted', w: i === 3 ? 2.4 : 1.4 });
        s += kutu(c3, 328, 320, 50, ['Enfriamiento superficial + líquidos IV fríos + lavado con suero salino helado', '(si es refractaria, valorar CEC con hipotermia)'], 'basic', i === 3);
        s += eskenar(c3, 414, ['¿Síntomas', 'bajo control?'], i === 4);
        s += S.ok([ [c3, 440], [c3, 464] ], { renk: i === 4 ? 'ok' : 'muted', w: i === 4 ? 2.4 : 1.4 });
        s += kutu(c3, 466, 320, 44, ['Mantenimiento: dantroleno 1 mg/kg IV / 6 h · 24–48 h'], 'ok', i === 4);
      } else {
        s += S.cizgi([ [c1, 80], [c3, 80] ], { renk: 'muted', w: 1.5 });
        s += S.ok([ [c1, 80], [c1, 92] ], { renk: i === 1 ? 'warn' : 'muted', w: 2 }) + S.ok([ [c2, 80], [c2, 92] ], { renk: i === 2 ? 'clin' : 'muted', w: 2 }) + S.ok([ [c3, 80], [c3, 92] ], { renk: i === 3 ? 'basic' : 'muted', w: 2 });
        s += eskenar(c1, 120, ['¿Acidosis metabólica', 'persistente?'], i === 1);
        s += eskenar(c2, 120, ['¿Hiperpotasemia', 'grave en adultos?'], i === 2);
        s += eskenar(c3, 120, ['¿Sube la', 'temperatura?'], i === 3);
        s += S.ok([ [c1, 146], [c1, 178] ], { renk: i === 1 ? 'warn' : 'muted', w: i === 1 ? 2.6 : 1.5 });
        s += S.ok([ [c2, 146], [c2, 178] ], { renk: i === 2 ? 'clin' : 'muted', w: i === 2 ? 2.6 : 1.5 });
        s += S.ok([ [c3, 146], [c3, 178] ], { renk: i === 3 ? 'basic' : 'muted', w: i === 3 ? 2.6 : 1.5 });
        s += kutu(c1, 180, 188, 58, ['Bicarbonato sódico IV', '(empeora la hipercapnia)', 'La acidosis suele corregirse'], 'warn', i === 1);
        s += kutu(c2, 180, 192, 58, ['Dextrosa 25–50 g IV +', 'Insulina regular 10–20 U IV', '+ Diuresis (sin sales de Ca²⁺)'], 'clin', i === 2);
        s += kutu(c3, 180, 192, 58, ['Frío externo + líquidos IV fríos', 'Lavado salino helado', 'Si es refractaria, CEC con hipotermia'], 'basic', i === 3);
        s += S.ok([ [c2, 238], [c2, 266] ], { renk: i === 4 ? 'ok' : 'muted', w: 2 });
        s += eskenar(c2, 294, ['¿Síntomas', 'bajo control?'], i === 4);
        s += S.ok([ [c2 + hw, 294], [430, 294] ], { renk: i === 4 ? 'ok' : 'muted', w: i === 4 ? 2.6 : 1.5 });
        s += kutu(525, 266, 188, 58, ['Prevenir la recidiva (≤24 h):', 'Dantroleno 1 mg/kg IV', 'cada 6 horas · 24–48 h'], 'ok', i === 4);
        s += kutu(112, 266, 188, 58, ['Si persiste:', '2,5 mg/kg IV cada 5 min', 'NO antagonistas del calcio'], 'crit', i === 0);
      }
      return s;
    },
    adimlar: KL26_OKUMA.kriz.map(([ad, metin]) => ({ ad, metin, ciz: () => '' }))
  });

  /* ---------- 6) Biriken akut dantrolen dozu ve flakon hesaplayıcısı (Tablo 52–5, SEKIL.grafik) ---------- */
  const dozBasamak = (t) => Math.min(4, Math.floor(t / 5) + 1) * 2.5;
  VIZ.kl26_doz = (el) => SEKIL.grafik(el, {
    baslik: 'Dosis aguda acumulada de dantroleno y cálculo de viales mientras continúa el episodio (Tabla 52–5)',
    vb: [640, 335],
    vbDar: [380, 420],
    x: { min: 0, max: 20, ad: 'Tiempo desde la primera dosis (min)', adimlar: [0, 5, 10, 15, 20] },
    y: { min: 0, max: 11, ad: 'Dosis aguda total (mg/kg)', adimlar: [0, 2.5, 5, 7.5, 10] },
    param: [
      { id: 'doz', ad: 'Número de dosis repetidas (2,5 mg/kg)', min: 1, max: 4, adim: 1, deger: 2, birim: (document.documentElement.lang === 'tr' ? 'doz' : 'doses') },
      { id: 'kg', ad: 'Peso del paciente', min: 20, max: 120, adim: 5, deger: 70, birim: 'kg' }
    ],
    yatay: () => [{ y: 10, ad: '', renk: 'crit' }],
    dikey: (p) => [{ x: (p.doz - 1) * 5, ad: `${(p.doz - 1) * 5}. dk`, renk: 'accent' }],
    egriler: [{ f: (x) => (x <= 15.01 ? dozBasamak(x) : 10), renk: 'accent', w: 3 }],
    noktalar: (p) => [
      { x: 0, y: 2.5, renk: 'basic' },
      { x: 5, y: 5, renk: 'basic' },
      { x: 10, y: 7.5, renk: 'basic' },
      { x: 15, y: 10, renk: 'crit' },
      { x: (p.doz - 1) * 5, y: p.doz * 2.5, renk: 'accent' }
    ],
    ek: (S, p, X, Y) => {
      const topMg = p.kg * p.doz * 2.5;
      const revFl = Math.ceil(topMg / 20), revSu = revFl * 60;
      const ryaFl = Math.ceil(topMg / 250), ryaSu = ryaFl * 5;
      const bx = S.dar ? X(5.6) : X(6.8), bw = X(19.7) - bx, by = Y(4.4);
      let s = S.t(X(19.7), Y(10.35), 'Límite superior del libro: 10 mg/kg', { a: 'end', c: 'b k', renk: 'crit' });
      s += S.t(X(12.5), Y(7.9), 'Dosis acumulada', { a: 'middle', c: 'b k', renk: 'accent' });
      s += S.kutu(bx, by, bw, 92, { dolgu: 'paper', renk: 'line', r: 8 });
      s += S.t(bx + 10, by + 18, `${p.kg} kg · ${p.doz} dosis = ${topMg} mg en total`, { c: 'b k', renk: 'accent' });
      s += S.t(bx + 10, by + 39, `Revonto (20/60 mL): ${revFl} viales (${revSu} mL)`, { c: 'k' });
      s += S.t(bx + 10, by + 58, `Ryanodex (250/5 mL): ${ryaFl} viales (${ryaSu} mL)`, { c: 'k', renk: 'ok' });
      s += S.t(bx + 10, by + 78, S.dar ? 't½ ≈ 6 h · Mantenimiento 1 mg/kg cada 6 h' : 't½ ≈ 6 h · Tras el control: 1 mg/kg cada 6 h', { c: 'k m' });
      return s;
    },
    okuma: (p) => `${KL26_OKUMA.doz[p.doz - 1][1]} (en un paciente de ${p.kg} kg, ${p.doz} dosis = ${p.kg * p.doz * 2.5} mg; Revonto 20 mg/60 mL de agua · Ryanodex 250 mg/5 mL de agua) [[K7 s. 2301–2302]].`
  });

  /* ---------- 7) Masseter spazmında dallanan karar ağacı (SEKIL.adim) ---------- */
  VIZ.kl26_trismus = (el) => SEKIL.adim(el, {
    baslik: 'Algoritmo de decisión ante trismo / espasmo del masetero en la inducción',
    vb: [640, 340],
    vbDar: [360, 450],
    oto: false,
    ortak: (S, i) => {
      const dar = S.dar, x = S.w / 2, hw = dar ? 74 : 104;
      const eskenar = (cx, cy, metin, on) =>
        `<path d="M${cx} ${cy - 28} l${hw} 28 -${hw} 28 -${hw} -28 Z" style="fill:${S.renk(on ? 'accent-soft' : 'paper')};stroke:${S.renk(on ? 'accent' : 'muted')};stroke-width:${on ? 2.2 : 1.4};stroke-linejoin:round"/>`
        + S.t(cx, cy - (metin.length > 1 ? 3 : -4), metin, { a: 'middle', c: 'k b', lh: 14 });
      const kutu = (cx, y, w, h, metin, col, on) =>
        S.kutu(cx - w / 2, y, w, h, { yazi: metin, yc: 'k b', lh: 14, dolgu: on ? col + '-soft' : 'paper', renk: on ? col : 'line', w: on ? 2.2 : 1.4 });
      const lx = dar ? 90 : 136, rx = dar ? 264 : 482;
      let s = '';
      s += eskenar(x, 42, ['¿Dosis del relajante', 'y espera suficientes?'], true);
      s += S.ok([ [x - hw, 42], [lx, 42], [lx, 102] ], { renk: i === 0 ? 'basic' : 'muted', w: i === 0 ? 2.6 : 1.5 });
      s += S.ok([ [x + hw, 42], [rx, 42], [rx, 102] ], { renk: i >= 1 ? 'accent' : 'muted', w: i >= 1 ? 2.6 : 1.5 });
      s += S.t(dar ? 24 : lx, 31, 'No', { a: dar ? 'start' : 'middle', c: 'k' }) + S.t(dar ? 336 : rx, 31, dar ? 'Sí (espasmo)' : 'Sí (espasmo verdadero)', { a: dar ? 'end' : 'middle', c: 'k b' });
      s += kutu(lx, 104, dar ? 156 : 210, 62, ['Relajación insuficiente:', 'Distinguir del espasmo real', '(valorar también miotonía)'], 'basic', i === 0);
      s += eskenar(rx, 134, dar ? ['¿Hay hipercapnia /', 'taquicardia añadidas?'] : ['¿Hipercapnia inexplicada', '/ taquicardia?'], i >= 1);
      if (dar) {
        s += S.ok([ [rx - 30, 162], [92, 232] ], { renk: i === 1 ? 'warn' : 'muted', w: i === 1 ? 2.4 : 1.4 });
        s += S.t(58, 200, 'No (aislado)', { c: 'k' });
        s += kutu(92, 234, 156, 74, ['Posible susceptibilidad a HM', 'Seguir sin desencadenantes', 'Luego, medir CK y valorar miopatía'], 'warn', i === 1);
        s += S.ok([ [rx + 30, 162], [268, 232] ], { renk: i === 2 ? 'crit' : 'muted', w: i === 2 ? 2.4 : 1.4 });
        s += S.t(298, 200, 'Sí', { a: 'end', c: 'k b' });
        s += kutu(268, 234, 156, 74, ['¡HM muy probable!', 'Suspender los desencadenantes de inmediato', '+ Iniciar dantroleno IV'], 'crit', i === 2);
      } else {
        const alx = 392, arx = 562;
        s += S.ok([ [rx - hw, 134], [alx, 134], [alx, 212] ], { renk: i === 1 ? 'warn' : 'muted', w: i === 1 ? 2.6 : 1.5 });
        s += S.t(alx + 6, 178, 'No', { c: 'k' });
        s += kutu(alx, 214, 154, 70, ['Espasmo aislado (¿susceptible?)', 'Seguir sin desencadenantes', 'CK alta postop. → miopatía'], 'warn', i === 1);
        s += S.ok([ [rx, 162], [rx, 192], [arx, 192], [arx, 212] ], { renk: i === 2 ? 'crit' : 'muted', w: i === 2 ? 2.6 : 1.5 });
        s += S.t(arx - 4, 186, 'Sí', { a: 'end', c: 'k b' });
        s += kutu(arx, 214, 150, 70, ['¡Sospechar HM!', 'Suspender desencadenantes · Pedir ayuda', '+ Dantroleno 2,5 mg/kg IV'], 'crit', i === 2);
      }
      const ty = dar ? 334 : 308;
      s += S.rozet(S.w / 2, ty, 'Tras el alta: test de contractura (falsos negativos ≈0) / estudio genético', { dolgu: 'paper', renk: 'line', w: S.w - 28 });
      return s;
    },
    adimlar: KL26_OKUMA.trismus.map(([ad, metin]) => ({ ad, metin, ciz: () => '' }))
  });

  /* ---------- 8) Ayırıcı tanı anatomik odak & fizyolojik ayrım animasyonu ---------- */
  VIZ.kl26_ayrim = (el) => SEKIL.sahne(el, {
    baslik: 'Rasgos distintivos en el diagnóstico diferencial de hipercapnia, fiebre y rigidez',
    vb: [640, 320],
    vbDar: [360, 465],
    hareket: true,
    sure: 6,
    secenek: {
      id: 'tan',
      ad: 'Cuadro considerado',
      liste: [
        { d: 'lap', ad: 'CO₂ en laparoscopia' },
        { d: 'tiroid', ad: 'Tormenta tiroidea' },
        { d: 'nms', ad: 'Síndrome neuroléptico maligno' }
      ]
    },
    ciz: (S, t, p) => {
      const dar = S.dar, tan = p.tan;
      const ax = 16, ay = 14, aw = dar ? 328 : 300, ah = dar ? 216 : 292;
      let s = S.kutu(ax, ay, aw, ah, { dolgu: 'paper', renk: 'line', r: 10 });
      const cx = ax + aw * 0.5, cy = ay + ah * 0.48;
      if (tan === 'lap') {
        s += S.t(ax + 14, ay + 22, 'Cavidad peritoneal (absorción de CO₂ exógeno)', { c: 'b k' });
        const sis = 4 + 4 * Math.sin(t * 2);
        s += EL(S, cx, cy, 88 + sis, 56 + sis * 0.6, { dolgu: 'basic-soft', renk: 'basic', w: 2 });
        s += P(S, `M${cx} ${cy - 78} V${cy - 22}`, { renk: 'ink', w: 4 });
        s += S.akis([ [cx, cy - 78], [cx, cy - 10], [cx + 46, cy + 12] ], t, { renk: 'basic', n: 5, hiz: 0.4, r: 3 });
        s += S.t(cx, cy + 34, 'Insuflación de CO₂', { a: 'middle', c: 'b k', renk: 'basic' });
        s += S.t(cx, ay + ah - 18, 'Cuadro que más se confunde con la HM · Acidosis metabólica más leve', { a: 'middle', c: 'k m' });
      } else if (tan === 'tiroid') {
        s += S.t(ax + 14, ay + 22, 'Glándula tiroides (la tormenta suele ser postoperatoria)', { c: 'b k' });
        /* Kelebek biçimli tiroit bezi ve trakea */
        s += P(S, `M${cx - 8} ${cy - 48} V${cy + 48} M${cx + 8} ${cy - 48} V${cy + 48}`, { renk: 'muted', w: 2 });
        s += P(S, `M${cx - 10} ${cy - 12} C${cx - 56} ${cy - 54} ${cx - 64} ${cy + 36} ${cx - 10} ${cy + 20} Q${cx} ${cy + 14} ${cx + 10} ${cy + 20} C${cx + 64} ${cy + 36} ${cx + 56} ${cy - 54} ${cx + 10} ${cy - 12} Q${cx} ${cy - 4} ${cx - 10} ${cy - 12} Z`, { dolgu: 'warn-soft', renk: 'warn', w: 2.2 });
        s += S.t(cx, cy + 62, 'Taquiarritmia (FA) · Fiebre a menudo ≥40 °C', { a: 'middle', c: 'b k', renk: 'warn' });
        s += S.t(cx, ay + ah - 18, 'Hipopotasemia muy frecuente (en la HM es típica la hiperpotasemia)', { a: 'middle', c: 'k', renk: 'ok' });
      } else {
        s += S.t(ax + 14, ay + 22, 'Sinapsis dopaminérgica central frente a RyR1 periférico', { c: 'b k' });
        /* Presinaptik & postsinaptik nöron ucu */
        s += P(S, `M${cx - 72} ${cy - 48} C${cx - 72} ${cy - 8} ${cx - 26} ${cy - 8} ${cx - 26} ${cy - 48}`, { dolgu: 'clin-soft', renk: 'clin', w: 2 });
        s += P(S, `M${cx - 84} ${cy + 16} Q${cx - 49} ${cy + 4} ${cx - 14} ${cy + 16}`, { renk: 'clin', w: 3.5 });
        s += S.t(cx - 49, cy + 36, 'SNM: DA central ↓', { a: 'middle', c: 'b k', renk: 'clin' });
        s += S.kutu(cx + 18, cy - 42, 74, 60, { dolgu: 'crit-soft', renk: 'crit', r: 10, yazi: ['HM:', 'periférico', 'RyR1 Ca²⁺'], yc: 'k b' });
        s += S.t(cx, ay + ah - 18, 'BNM no despolarizante: RESUELVE la rigidez del SNM', { a: 'middle', c: 'b k', renk: 'ok' });
      }
      /* Sağ / alt karşılaştırma çubukları */
      const px = dar ? 16 : 330, py = dar ? 242 : 14, pw = dar ? 328 : 294, ph = dar ? 208 : 292;
      s += S.kutu(px, py, pw, ph, { dolgu: 'paper', renk: 'line', r: 10 });
      s += S.t(px + 14, py + 22, 'Rasgos distintivos frente a la HM', { c: 'b k' });
      const rows = tan === 'lap'
        ? [['ETCO₂ y FC', '↑ (en ambos)', 'warn'], ['Acidosis metabólica', 'Marcada en la HM', 'crit'], ['SvO₂ venosa ↓', 'A favor de la HM', 'crit'], ['Temperatura central', '↑↑ en la HM', 'warn']]
        : tan === 'tiroid'
          ? [['Momento de inicio', 'Sobre todo postop.', 'basic'], ['Tendencia del K⁺', 'Tormenta tiroidea ↓ · HM ↑', 'ok'], ['Trastorno del ritmo', 'Fibrilación auricular', 'warn'], ['Fiebre', 'A menudo ≥40 °C', 'crit']]
          : [['Rapidez de inicio', 'Horas–semanas', 'basic'], ['Otros signos', 'Discinesia · alteración de conciencia', 'clin'], ['Relajación con BNM', 'Cede en el SNM, no en la HM', 'ok'], ['Medicación previa', 'Antidopaminérgicos / antiparkinsonianos', 'warn']];
      rows.forEach(([a, b, col], idx) => {
        const ry = py + 52 + idx * (dar ? 38 : 56);
        s += S.t(px + 14, ry, a, { c: 'b k' });
        s += S.rozet(px + pw - 92, ry - 4, b, { dolgu: col + '-soft', renk: col, w: 168 });
      });
      return s;
    },
    metin: (p) => KL26_OKUMA.ayrim[p.tan === 'lap' ? 0 : p.tan === 'tiroid' ? 1 : 2][1]
  });

  /* ---------- 9) Tetikleyicisiz anestezi için cihaz hazırlığı (SEKIL.cizim) ---------- */
  VIZ.kl26_hazirlik = (el) => SEKIL.cizim(el, {
    baslik: 'Preparación de la máquina para anestesia sin desencadenantes y reserva de dantroleno',
    giris: 'Toque los puntos numerados para examinar las piezas preparadas para reducir el residuo de agente volátil a <1 ppm [[K7 s. 2307]].',
    gorunumler: [{
      ad: 'Máquina de anestesia preparada',
      resim: '../img/klinik/26-hazirlik.webp',
      en: 1024,
      boy: 687,
      noktalar: [
        { x: 655, y: 310, ad: 'Alojamiento vacío del vaporizador (vaporizador retirado)', metin: KL26_OKUMA.hazirlik[0][1] },
        { x: 510, y: 215, ad: 'Flujómetros de gas fresco (10 L/min ≥5 min)', metin: KL26_OKUMA.hazirlik[1][1] },
        { x: 830, y: 295, ad: 'Absorbente de CO₂ nuevo', metin: 'Al preparar la máquina se cambia el absorbente de CO₂. [[K7 s. 2307]]' },
        { x: 295, y: 450, ad: 'Circuito respiratorio y bolsa nuevos', metin: KL26_OKUMA.hazirlik[2][1] },
        { x: 865, y: 505, ad: 'Reserva de dantroleno y agua estéril', metin: 'En la anestesia sin desencadenantes no se administra dantroleno profiláctico; sin embargo, donde se administre anestesia general debe haber una reserva suficiente de dantroleno. [[K7 s. 2307]]' }
      ]
    }]
  });
})();
