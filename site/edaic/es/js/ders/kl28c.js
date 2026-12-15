(function () {
  'use strict';
  const VIZ = window.VIZ;
  const M = { a: 'middle' };

  // Ortak yardımcılar: serbest path, iki kenarlı boru ve sayfadaki dal metinleri.
  const P = (S, d, dolgu, renk, w = 2, op = 1, kesik = false) =>
    `<path d="${d}" style="fill:${S.renk(dolgu || 'none')};stroke:${S.renk(renk || 'none')};stroke-width:${w};opacity:${op};stroke-linejoin:round;stroke-linecap:round${kesik ? ';stroke-dasharray:5 4' : ''}"/>`;
  const boru = (S, d, renk, w) => P(S, d, null, renk, w) + P(S, d, null, renk + '-soft', w - 5);
  const yasak = (S, x, y, r = 11) => S.daire(x, y, r, { renk: 'crit', dolgu: 'paper', w: 3 })
    + P(S, `M${x - r * 0.7} ${y + r * 0.7}L${x + r * 0.7} ${y - r * 0.7}`, null, 'crit', 3);
  function dallar(el) {
    return Array.from(el.querySelectorAll('.kl28c-dal'), (dal) => ({
      ad: dal.querySelector('b').textContent,
      metin: dal.querySelector('p').innerHTML,
    }));
  }
  const liste = (D) => ({ id: 'd', ad: 'Selección', liste: D.map((d, i) => ({ d: String(i), ad: d.ad })) });

  /* ---------- 1) Farinks kesiti + göğüs/karın/akım izleri ---------- */
  VIZ.kl28c_hava = (el) => {
    const D = dallar(el);
    return SEKIL.sahne(el, {
      baslik: 'Obstrucción de la vía aérea superior: corte de la faringe y trazados respiratorios',
      vb: [640, 300], vbDar: [360, 560], hareket: true, secenek: liste(D),
      ciz(S, t, p) {
        const k = +p.d, ox = S.dar ? 62 : 14, oy = S.dar ? 4 : 8;
        const T = (x, y) => `${x + ox} ${y + oy}`;
        const faz = (tau) => Math.sin((2 * Math.PI * tau) / 4);
        const ins = Math.cos((2 * Math.PI * t) / 4) > 0; // akım fazı: hacim türevi
        // Dil kökünün arka duvara yaklaşımı: horlamada dar aralık, sessiz çabada temas.
        const b = [40, 56, 8][k] + (k === 0 && ins ? 2 * Math.sin(t * 60) : 0);
        let s = '';
        // Omurga cisimleri ve prevertebral doku
        for (let i = 0; i < 6; i++) s += P(S, `M${T(190, 6 + i * 46)}h26q8 0 8 8v24q0 8 -8 8h-26q-8 0 -8 -8v-24q0 -8 8 -8Z`, 'chip', 'line', 1.5);
        s += P(S, `M${T(162, 0)}C${T(176, 70)} ${T(176, 150)} ${T(160, 215)}L${T(152, 288)}L${T(184, 288)}L${T(184, 0)}Z`, 'clin-soft', 'clin', 2, 0.85);
        // Sert/yumuşak damak ve küçük dil
        s += P(S, `M${T(0, 36)}C${T(50, 30)} ${T(96, 34)} ${T(122, 50)}C${T(134, 58)} ${T(136, 76)} ${T(126, 84)}C${T(118, 74)} ${T(108, 62)} ${T(84, 56)}L${T(0, 56)}Z`, 'clin-soft', 'clin', 2);
        // Dil (kök kısmı arka duvara doğru yer değiştirir)
        s += P(S, `M${T(0, 150)}C${T(0, 110)} ${T(22, 74)} ${T(62, 68)}C${T(100 + b * 0.6, 62)} ${T(116 + b, 92)} ${T(116 + b, 128)}C${T(116 + b * 0.8, 168)} ${T(104, 190)} ${T(92, 198)}L${T(42, 214)}C${T(20, 210)} ${T(0, 190)} ${T(0, 150)}Z`, 'clin-soft', 'clin', 2.2);
        // Epiglot, larinks duvarları ve ses telleri
        s += P(S, `M${T(102, 204)}C${T(112, 196)} ${T(124, 184)} ${T(130, 166)}`, null, 'basic', 6);
        s += P(S, `M${T(108, 212)}L${T(112, 288)}M${T(156, 220)}L${T(150, 288)}`, null, 'basic', 3);
        const kapali = k === 2;
        const c = kapali ? 19 + (ins ? 1.6 * Math.sin(t * 80) : 2) : 9 + 3 * Math.max(0, faz(t));
        s += P(S, `M${T(110, 228)}L${T(110 + c, 240)}L${T(111, 250)}Z`, 'basic-soft', 'basic', 2)
          + P(S, `M${T(154, 228)}L${T(154 - c, 240)}L${T(153, 250)}Z`, 'basic-soft', 'basic', 2);
        // Hava akımı noktaları
        const gecis = (116 + b + 170) / 2;
        const yol = [[138, 2], [148, 60], [Math.min(gecis, 166), 124], [138, 190], [132, 240], [131, 288]].map(([x, y]) => [x + ox, y + oy]);
        if (k === 0) s += S.akis(yol, t, { renk: 'accent', n: 5, hiz: ins ? 0.32 : 0.12, r: 3.5 });
        else if (k === 1) s += S.akis(yol.slice(0, 2), t, { renk: 'muted', n: 3, hiz: 0.05, r: 3.5 });
        else s += S.akis(yol.slice(0, 5), t, { renk: 'accent', n: 4, hiz: 0.08, r: 3.5 });
        // Vurgular
        if (k === 0) s += P(S, `M${T(146, 108)}q6 -6 12 0t12 0M${T(146, 138)}q6 -6 12 0t12 0`, null, 'warn', 2.5);
        if (k === 1) s += S.daire(165 + ox, 124 + oy, 9, { renk: 'crit', dolgu: 'crit-soft', w: 2.5 });
        if (k === 2) s += S.daire(132 + ox, 240 + oy, 10, { renk: 'crit', dolgu: 'none', w: 2.5 });
        const e = (x, y, yazi, o = {}) => S.t(x + ox, y + oy, yazi, { c: 'k', ...o });
        s += e(8, 26, 'Paladar') + e(20, 132, 'Base de la lengua', { c: 'k b' })
          + e(206, 296, 'Columna', { a: 'middle', c: 'k m' })
          + e(98, 228, 'Epiglotis', { a: 'end' }) + e(98, 262, 'Cuerdas vocales', { a: 'end' });
        // Göğüs, karın ve hava akımı izleri (8 sn pencere)
        const x0 = S.dar ? 22 : 292, x1 = S.dar ? 346 : 626, sat = S.dar ? [330, 412, 494] : [52, 136, 220], W = 8;
        const gogus = (tau) => (k === 1 ? -0.85 : 0.9) * faz(tau);
        const karin = (tau) => faz(tau);
        const akim = (tau) => {
          const v = Math.cos((2 * Math.PI * tau) / 4);
          if (k === 1) return 0;
          if (k === 0) return 0.55 * v + (v > 0 ? 0.18 * Math.sin(2 * Math.PI * 22 * tau) : 0);
          return 0.22 * v + (v > 0 ? 0.12 * Math.sin(2 * Math.PI * 45 * tau) : 0);
        };
        const iz = (fn, y, renk, ad, not) => {
          const pts = [];
          for (let i = 0; i <= 240; i++) { const x = x0 + ((x1 - x0) * i) / 240; pts.push([x, y - 28 * fn(t - W + (W * i) / 240)]); }
          return S.cizgi([[x0, y], [x1, y]], { renk: 'line', w: 1, kesik: true })
            + S.cizgi(pts, { renk, w: 2.6 })
            + S.t(x0, y - 36, ad, { c: 'k b' })
            + (not ? S.t(x1, y - 36, not, { a: 'end', c: 'k', renk: k === 0 ? 'warn' : 'crit' }) : '');
        };
        s += iz(gogus, sat[0], 'basic', 'Tórax', k === 1 ? 'Opuesto al abdomen' : '')
          + iz(karin, sat[1], 'basic', 'Abdomen', '')
          + iz(akim, sat[2], 'accent', 'Flujo de aire', ['Vibración gruesa', 'Sin flujo', 'Vibración aguda'][k]);
        s += S.t(x1, sat[2] + 40, '← 8 s →', { a: 'end', c: 'k m' });
        return s;
      },
      metin: (p) => D[+p.d].metin,
    });
  };

  /* ---------- 2) Hipoventilasyon örüntüsü: hacim–zaman izi + PaCO₂ eşikleri ---------- */
  VIZ.kl28c_vent = (el) => {
    const D = dallar(el);
    const esik = (v) => v <= 45
      ? 'PaCO₂ de 45 mmHg o menos: no cumple el criterio de hipoventilación. [[K7 s. 2441]]'
      : v <= 60
        ? 'PaCO₂ >45 mmHg: hipoventilación; si es leve, puede pasar inadvertida. [[K7 s. 2441]]'
        : 'PaCO₂ >60 mmHg (o pH <7,25): con frecuencia se hacen evidentes la somnolencia excesiva, la obstrucción, la bradipnea o la taquipnea superficial. [[K7 s. 2441]]';
    return SEKIL.sahne(el, {
      baslik: 'Patrón respiratorio y umbrales de PaCO₂ en la hipoventilación',
      vb: [640, 300], vbDar: [360, 470], hareket: true, secenek: liste(D),
      param: [{ id: 'co2', ad: 'PaCO₂', min: 35, max: 90, adim: 1, deger: 52, birim: 'mmHg' }],
      ciz(S, t, p) {
        const k = +p.d;
        const x0 = S.dar ? 30 : 46, x1 = S.dar ? 344 : 420, yb = S.dar ? 220 : 250, A = S.dar ? 150 : 175, W = 16;
        const orun = [{ d: 7.5, a: 1, oran: 0.45 }, { d: 2.2, a: 0.3, oran: 0.85 }, { d: 6, a: 0.32, oran: 0.6 }][k];
        const hacim = (tau, o) => {
          const f = ((tau % o.d) + o.d) % o.d / o.d;
          const dalga = f < o.oran ? (1 - Math.cos((2 * Math.PI * f) / o.oran)) / 2 : 0;
          const oyna = k === 0 ? 1 : 1 + 0.25 * Math.sin(0.9 * tau);
          return o.a * oyna * dalga;
        };
        const iz = (o, renk, w, kesik) => {
          const pts = [];
          for (let i = 0; i <= 300; i++) { const x = x0 + ((x1 - x0) * i) / 300; pts.push([x, yb - A * hacim(t - W + (W * i) / 300, o)]); }
          return P(S, S.d(pts), null, renk, w, 1, kesik);
        };
        let s = P(S, `M${x0} ${yb - A - 10}V${yb}H${x1}`, null, 'ink', 1.6)
          + S.t(x0 - 10, yb - A / 2, 'Volumen', { a: 'middle', c: 'k', r: -90 })
          + S.t(x1, yb + 20, 'Tiempo (ventana de 16 s)', { a: 'end', c: 'k m' });
        s += iz({ d: 4, a: 0.55, oran: 0.75 }, 'muted', 1.6, true) + iz(orun, k === 2 ? 'crit' : 'clin', 3);
        s += S.t(x0 + 8, yb - A - 14, 'Discontinua: patrón habitual (esquemático)', { c: 'k m' });
        s += S.rozet(S.dar ? 200 : 300, yb - A + 16, ['FR ↓ · VT ↑', 'FR ↑ · VT ↓', 'pH < 7,15 · soporte urgente'][k],
          { dolgu: k === 2 ? 'crit-soft' : 'clin-soft', renk: k === 2 ? 'crit' : 'clin' });
        // PaCO₂ ölçeği (geniş ekranda dikey, dar ekranda yatay)
        const bolge = [[35, 45, 'ok-soft'], [45, 60, 'warn-soft'], [60, 90, 'crit-soft']];
        if (!S.dar) {
          const gx = 500, Y = (v) => 262 - ((v - 35) / 55) * 230;
          bolge.forEach(([a, b2, r]) => { s += `<rect x="${gx}" y="${Y(b2)}" width="34" height="${Y(a) - Y(b2)}" style="fill:${S.renk(r)};stroke:${S.renk('line')}"/>`; });
          [45, 60].forEach((v) => { s += P(S, `M${gx - 6} ${Y(v)}H${gx + 40}`, null, 'ink', 1.6) + S.t(gx + 46, Y(v) + 5, v + ' mmHg', { c: 'k b' }); });
          s += S.t(gx + 46, Y(45) + 22, 'Definición', { c: 'k m' }) + S.t(gx + 46, Y(60) + 22, 'Signos evidentes', { c: 'k m' })
            + S.t(gx + 46, Y(60) + 39, 'o pH < 7,25', { c: 'k m' })
            + S.t(gx + 17, 20, 'PaCO₂', { a: 'middle', c: 'b' });
          const y = Y(p.co2);
          s += P(S, `M${gx - 18} ${y - 8}L${gx - 4} ${y}L${gx - 18} ${y + 8}Z`, 'accent', 'accent', 1.5)
            + S.t(gx - 22, y + 5, String(p.co2), { a: 'end', c: 'b', renk: 'accent' });
        } else {
          const gy = 330, X = (v) => 30 + ((v - 35) / 55) * 300;
          bolge.forEach(([a, b2, r]) => { s += `<rect x="${X(a)}" y="${gy}" width="${X(b2) - X(a)}" height="26" style="fill:${S.renk(r)};stroke:${S.renk('line')}"/>`; });
          [45, 60].forEach((v) => { s += P(S, `M${X(v)} ${gy - 6}V${gy + 32}`, null, 'ink', 1.6) + S.t(X(v), gy + 50, String(v), { a: 'middle', c: 'k b' }); });
          s += S.t(30, gy - 14, 'PaCO₂ (mmHg)', { c: 'b' }) + S.t(X(45), gy + 70, 'Definición', { a: 'middle', c: 'k m' })
            + S.t(X(60) + 4, gy + 70, 'Signos evidentes / pH < 7,25', { c: 'k m' });
          const x = X(p.co2);
          s += P(S, `M${x - 8} ${gy + 44 + 40}L${x} ${gy + 30 + 40}L${x + 8} ${gy + 44 + 40}Z`, 'accent', 'accent', 1.5)
            + S.t(x, gy + 104, String(p.co2), { a: 'middle', c: 'b', renk: 'accent' });
        }
        return s;
      },
      metin: (p) => D[+p.d].metin + ' ' + esik(p.co2),
    });
  };

  /* ---------- 3) Oksijen yanıtı: FiO₂–PaO₂ (şant modeli) ---------- */
  VIZ.kl28c_oks = (el) => {
    const D = dallar(el);
    // Model: alveol gaz denklemi + şant karışımı (Hb 15 g/dL, a–v O₂ farkı 5 mL/dL, Severinghaus eğrisi).
    const sat = (po2) => 1 / (23400 / (po2 ** 3 + 150 * po2) + 1);
    const icerik = (po2) => 1.34 * 15 * sat(po2) + 0.003 * po2;
    const MOD = [{ sant: 0.05, co2: 70 }, { sant: 0.3, co2: 40 }, { sant: 0.5, co2: 45 }];
    const pao2 = (fio2, m) => {
      const pA = Math.max(fio2 * 713 - m.co2 / 0.8, 1);
      const hedef = icerik(pA) - (5 * m.sant) / (1 - m.sant);
      let a = 1, b = pA;
      for (let i = 0; i < 40; i++) { const c = (a + b) / 2; if (icerik(c) < hedef) a = c; else b = c; }
      return (a + b) / 2;
    };
    const AD = ['Hipoventilación', 'Shunt ≈ 30%', 'Shunt ≈ 50%'];
    const egriler = [];
    MOD.forEach((m, i) => {
      egriler.push({ f: (x) => (x < 21 ? NaN : pao2(x / 100, m)), renk: 'muted', w: 1.8, kesik: true, goster: (p) => +p.d !== i });
      egriler.push({ f: (x) => (x < 21 ? NaN : pao2(x / 100, m)), renk: 'clin', w: 3.5, ad: AD[i], adYer: [0.55, 0.6, 0.6][i], goster: (p) => +p.d === i });
    });
    return SEKIL.grafik(el, {
      baslik: 'Fracción de oxígeno inspirado y PaO₂: hipoventilación y cortocircuito',
      vb: [620, 330], vbDar: [380, 380],
      x: { min: 20, max: 100, ad: 'O₂ inspirado (FiO₂, %)', adimlar: [21, 30, 40, 50, 60, 80, 100] },
      y: { min: 0, max: 500, ad: 'PaO₂ (mmHg)', adimlar: [0, 100, 200, 300, 400, 500] },
      secenek: liste(D),
      param: [{ id: 'fio2', ad: 'O₂ inspirado', min: 21, max: 100, adim: 1, deger: 40, birim: '%' }],
      egriler,
      bolgeler: () => [{ x1: 30, x2: 60, renk: 'ok-soft' }],
      dikey: () => [{ x: 50 }],
      ek: (S, p, X, Y) => `<rect x="${X(20)}" y="${Y(60)}" width="${X(100) - X(20)}" height="${Y(50) - Y(60)}" style="fill:${S.renk('warn-soft')};opacity:.8"/>`
        + S.t(X(99), Y(50) + 17, 'PaO₂ 50–60 mmHg', { a: 'end', c: 'k', renk: 'warn' })
        + S.t(X(45), Y(478), 'Rutina 30–60%', { a: 'middle', c: 'k b', renk: 'ok' }) + S.t(X(51), Y(150), '50%', { c: 'k b' })
        + (+p.d === 0 ? S.rozet(X(S.dar ? 60 : 76), Y(150), 'SpO₂ conservada, PaCO₂ sigue alta', { dolgu: 'warn-soft', renk: 'warn' }) : ''),
      noktalar: (p) => [{ x: p.fio2, y: pao2(p.fio2 / 100, MOD[+p.d]), renk: 'clin' }],
      okuma: (p) => `${D[+p.d].metin} <br><b>Modelo:</b> con oxígeno al ${p.fio2}%, PaO₂ ≈ ${Math.round(pao2(p.fio2 / 100, MOD[+p.d]))} mmHg. Las curvas son esquemáticas; la fracción de cortocircuito y la PaCO₂ son valores de ejemplo; 30–60%, 50%, 100% y 50–60 mmHg proceden del libro. [[K7 s. 2443–2445]]`,
    });
  };

  VIZ.kl28c_pozisyon = (el) => SEKIL.cizim(el, {
    baslik: 'Paciente apoyado en posición semisentada',
    giris: 'La posición semisentada ayuda a preservar la capacidad residual funcional durante la recuperación. [[K7 s. 2444]]',
    gorunumler: [{ ad: 'De perfil', resim: '../img/klinik/28c-yari-oturur.webp', en: 1024, boy: 525,
      noktalar: [
        { x: 284, y: 172, ad: 'Tronco elevado', metin: 'La posición semisentada ayuda a preservar la capacidad residual funcional, que disminuye de forma más marcada tras la cirugía de abdomen superior y de tórax. [[K7 s. 2444]]' },
        { x: 176, y: 199, ad: 'Respaldo inclinado', metin: 'Aquí el objetivo es preservar el volumen pulmonar. [[K7 s. 2444]] Cuando se vaya a hacer una radiografía de tórax, el libro recomienda, si es posible, que el paciente esté sentado erguido. [[K7 s. 2445]]' },
      ] }],
  });

  /* ---------- 4) Hipotansiyon: ön yük – pompa – ard yük devresi ---------- */
  VIZ.kl28c_dusuk = (el) => {
    const D = dallar(el);
    return SEKIL.sahne(el, {
      baslik: 'Retorno venoso, bomba y poscarga en la hipotensión',
      vb: [540, 320], vbDar: [360, 450], hareket: true, secenek: liste(D),
      ciz(S, t, p) {
        const k = +p.d, ox = S.dar ? 6 : 8, oy = S.dar ? 0 : 10;
        const T = (x, y) => `${x + ox} ${y + oy}`;
        const u = Math.min(t / 8, 1);
        const basinc = [70 + 20 * u, 62, 64, 56][k];
        const duzey = [214 - 72 * u, 130, 128, 140][k];
        const kalpOl = [0.84 + 0.14 * u, 0.82, 0.72, 1.06][k];
        const atim = 1 + (k === 3 ? 0.025 : 0.07) * Math.max(0, Math.sin(2 * Math.PI * 1.2 * t));
        let s = '';
        // Venöz kapasite haznesi ve kan düzeyi
        s += P(S, `M${T(32, Math.max(duzey, 116))}L${T(108, Math.max(duzey, 116))}L${T(108, 230)}C${T(108, 258)} ${T(32, 258)} ${T(32, 230)}Z`, 'basic-soft', 'none');
        s += P(S, `M${T(30, 110)}C${T(30, 82)} ${T(110, 82)} ${T(110, 110)}L${T(110, 230)}C${T(110, 262)} ${T(30, 262)} ${T(30, 230)}Z`, null, 'basic', 3);
        // Vena kava → kalp; aort → arteriyoller → hazne
        const kava = `M${T(110, 128)}C${T(150, 128)} ${T(160, 140)} ${T(196, 142)}`;
        s += boru(S, kava, 'basic', k === 1 ? 9 : 15);
        s += boru(S, `M${T(262, 104)}C${T(282, 62)} ${T(322, 62)} ${T(326, 104)}L${T(326, 250)}`, 'clin', 15);
        s += boru(S, `M${T(326, 250)}C${T(326, 282)} ${T(304, 286)} ${T(282, 286)}`, 'clin', 15)
          + boru(S, `M${T(282, 286)}L${T(206, 286)}`, 'clin', k === 3 ? 13 : 9)
          + boru(S, `M${T(206, 286)}L${T(92, 286)}C${T(70, 286)} ${T(70, 272)} ${T(70, 262)}`, 'basic', 15);
        // Plevral hava (tansiyon pnömotoraks)
        if (k === 1) s += P(S, `M${T(130, 92)}C${T(168, 86)} ${T(196, 104)} ${T(188, 130)}C${T(172, 118)} ${T(150, 116)} ${T(132, 122)}Z`, 'warn-soft', 'warn', 2)
          + S.t(160 + ox, 82 + oy, 'Aire pleural', { a: 'middle', c: 'k b', renk: 'warn' });
        // Perikard ve kalp
        const kalp = (sk) => `M${T(-40 * sk + 232, -40 * sk + 150)}C${T(-10 * sk + 232, -62 * sk + 150)} ${T(40 * sk + 232, -58 * sk + 150)} ${T(52 * sk + 232, -30 * sk + 150)}C${T(64 * sk + 232, 150)} ${T(40 * sk + 232, 40 * sk + 150)} ${T(-6 * sk + 232, 62 * sk + 150)}C${T(-30 * sk + 232, 50 * sk + 150)} ${T(-54 * sk + 232, 18 * sk + 150)} ${T(-54 * sk + 232, -8 * sk + 150)}C${T(-54 * sk + 232, -24 * sk + 150)} ${T(-50 * sk + 232, -34 * sk + 150)} ${T(-40 * sk + 232, -40 * sk + 150)}Z`;
        s += P(S, kalp(1.22), k === 2 ? 'warn-soft' : 'none', 'muted', 2, 1, k !== 2);
        const sk = kalpOl * atim;
        s += P(S, kalp(sk), 'crit-soft', 'crit', 2.5)
          + P(S, `M${T(8 * sk + 232, -50 * sk + 150)}C${T(232, -10 * sk + 150)} ${T(-2 * sk + 232, 20 * sk + 150)} ${T(-6 * sk + 232, 60 * sk + 150)}`, null, 'crit', 1.5, 0.6);
        if (k === 2) s += S.t(232 + ox, 252 + oy, 'Líquido pericárdico', { a: 'middle', c: 'k b', renk: 'warn' });
        if (k === 3) s += P(S, `M${T(290, 222)}l22 -14q8 -4 12 3l10 17q4 7 -3 11l-22 14q-8 4 -12 -3l-10 -17q-4 -7 3 -11Z`, 'chip', 'ink', 2)
          + S.t(232 + ox, 254 + oy, 'Eco / monitor. invasiva', { a: 'middle', c: 'k b', renk: 'accent' });
        // Sıvı bolusu
        if (k === 0) {
          s += P(S, `M${T(56, 6)}h28q6 0 6 6v30q0 10 -10 14h-16q-10 -4 -10 -14v-30q0 -6 6 -6Z`, 'basic-soft', 'basic', 2)
            + P(S, `M${T(70, 56)}V${T(70, 86).split(' ')[1]}`, null, 'basic', 2);
          s += S.akis([[70 + ox, 58 + oy], [70 + ox, 104 + oy]], t, { renk: 'basic', n: 2, hiz: u < 1 ? 0.8 : 0, r: 3 });
          s += S.t(96 + ox, 22 + oy, '250–500 mL de cristaloide', { c: 'k' }) + S.t(96 + ox, 40 + oy, '100–250 mL de coloide', { c: 'k' });
        }
        // Dolaşan kan
        const devre = [[70, 104], [110, 128], [196, 142], [232, 150], [262, 104], [300, 70], [326, 104], [326, 250], [282, 286], [92, 286], [70, 262]].map(([x, y]) => [x + ox, y + oy]);
        s += S.akis(devre, t, { renk: 'crit', n: 9, hiz: [0.04 + 0.05 * u, 0.03, 0.03, 0.03][k], r: 3.2 });
        // Etiketler
        const e = (x, y, yazi, o = {}) => S.t(x + ox, y + oy, yazi, { c: 'k b', ...o });
        if (k !== 0) s += e(70, 72, 'Precarga', { a: 'middle' });
        s += e(138, 178, ['Retorno', 'venoso'], { a: 'middle', c: 'k m', lh: 15 })
          + e(232, 52 + (k === 0 ? 0 : 0), 'Contractilidad', { a: 'middle' }) + e(244, 308, 'Poscarga', { a: 'middle' });
        // Basınç göstergesi (bazale göre %)
        if (!S.dar) {
          const gx = 400, Y = (v) => 290 - ((v - 40) / 80) * 250;
          s += `<rect x="${gx}" y="${Y(120)}" width="30" height="${Y(40) - Y(120)}" rx="6" style="fill:${S.renk('paper')};stroke:${S.renk('line')};stroke-width:1.6"/>`
            + `<rect x="${gx}" y="${Y(80)}" width="30" height="${Y(70) - Y(80)}" style="fill:${S.renk('warn-soft')}"/>`
            + `<rect x="${gx + 6}" y="${Y(basinc)}" width="18" height="${Y(40) - Y(basinc)}" rx="4" style="fill:${S.renk(basinc >= 80 ? 'ok' : 'crit')};opacity:.75"/>`;
          s += P(S, `M${gx - 6} ${Y(100)}H${gx + 36}`, null, 'ink', 2) + S.t(gx + 42, Y(100) + 5, 'Basal', { c: 'k b' })
            + S.t(gx + 42, Y(75) + 5, '−20–30%', { c: 'k b', renk: 'warn' })
            + S.t(gx + 15, 30, 'Presión arterial', { a: 'middle', c: 'k b' })
            + S.t(gx - 8, Y(basinc) + 5, Math.round(basinc) + '\x25', { a: 'end', c: 'b', renk: basinc >= 80 ? 'ok' : 'crit' });
        } else {
          const gy = 352, X = (v) => 20 + ((v - 40) / 80) * 320;
          s += `<rect x="${X(40)}" y="${gy}" width="${X(120) - X(40)}" height="26" rx="6" style="fill:${S.renk('paper')};stroke:${S.renk('line')};stroke-width:1.6"/>`
            + `<rect x="${X(70)}" y="${gy}" width="${X(80) - X(70)}" height="26" style="fill:${S.renk('warn-soft')}"/>`
            + `<rect x="${X(40)}" y="${gy + 6}" width="${X(basinc) - X(40)}" height="14" rx="4" style="fill:${S.renk(basinc >= 80 ? 'ok' : 'crit')};opacity:.75"/>`;
          s += P(S, `M${X(100)} ${gy - 6}V${gy + 32}`, null, 'ink', 2) + S.t(X(100), gy + 50, 'Basal', { a: 'middle', c: 'k b' })
            + S.t(X(75), gy + 50, '−20–30%', { a: 'middle', c: 'k b', renk: 'warn' })
            + S.t(20, gy - 12, 'Presión arterial (respecto a la basal)', { c: 'k b' })
            + S.t(X(basinc), gy + 74, Math.round(basinc) + '\x25', { a: 'middle', c: 'b', renk: basinc >= 80 ? 'ok' : 'crit' });
        }
        return s;
      },
      metin: (p) => D[+p.d].metin,
    });
  };

  /* ---------- 5) Hipertansiyon: bazale göre sistolik basınç seyri ---------- */
  VIZ.kl28c_yuksek = (el) => {
    const D = dallar(el);
    const A = [0.12, 0.4, 0.46];
    const egri = (x, p) => {
      const k = +p.d, B = p.baz, yuk = A[k] * (1 - Math.exp(-x / 6));
      if (x <= 28) return B * (1 + yuk);
      const tepe = A[k] * (1 - Math.exp(-28 / 6)), dt = x - 28;
      if (k === 2) return B * (1 + tepe * Math.exp(-dt / 7) * Math.cos(dt / 3.2));
      return B * (1 + tepe * Math.exp(-dt / (k === 0 ? 6 : 5)));
    };
    return SEKIL.grafik(el, {
      baslik: 'Hipertensión en la URPA: respecto a la basal del propio paciente',
      vb: [620, 330], vbDar: [380, 380],
      x: { min: 0, max: 60, ad: 'Tras el ingreso en la URPA (min)', adimlar: [0, 10, 20, 30, 40, 50, 60] },
      y: { min: 80, max: 280, ad: 'Presión sistólica (mmHg)', adimlar: [80, 120, 160, 200, 240, 280] },
      secenek: liste(D),
      param: [{ id: 'baz', ad: 'Presión sistólica basal del paciente', min: 100, max: 180, adim: 5, deger: 130, birim: 'mmHg' }],
      egriler: [{ f: egri, renk: 'clin', w: 3.5 }],
      bolgeler: () => [{ x1: 0, x2: 30, ad: 'Primeros 30 min', renk: 'accent-soft' }],
      yatay: (p) => [{ y: p.baz, ad: 'Basal', renk: 'ok' }, { y: p.baz * 1.3, ad: '+30%', renk: 'crit' }],
      ek: (S, p, X, Y) => `<rect x="${X(0)}" y="${Y(p.baz * 1.3)}" width="${X(60) - X(0)}" height="${Y(p.baz * 1.2) - Y(p.baz * 1.3)}" style="fill:${S.renk('crit-soft')};opacity:.7"/>`
        + S.t(X(59), Y(p.baz * 1.2) + 16, '+20%', { a: 'end', c: 'k', renk: 'crit' })
        + S.ok([[X(31), Y(egri(30, p)) - 30], [X(33), Y(egri(33, p)) - 6]], { renk: 'clin', w: 2 })
        + S.t(X(31), Y(egri(30, p)) - 36, ['Corregir causa', 'Objetivo: basal', 'Ajuste de la perfusión'][+p.d], { a: 'middle', c: 'k b', renk: 'clin' })
        + (+p.d === 2 ? S.rozet(X(48), S.dar ? Y(96) : Y(p.baz * 1.3) - 40, 'Catéter arterial', { dolgu: 'clin-soft', renk: 'clin' }) : ''),
      okuma: (p) => `${D[+p.d].metin} <br>Con una presión basal de ${p.baz} mmHg, un aumento del 20–30% corresponde a ${Math.round(p.baz * 1.2)}–${Math.round(p.baz * 1.3)} mmHg; la hipertensión aparece típicamente en los primeros 30 minutos. La curva es esquemática. [[K7 s. 2447–2448]]`,
    });
  };

  /* ---------- 6) Ritim: monitör izi (derivasyon II, şematik) ---------- */
  VIZ.kl28c_ritim = (el) => {
    const D = dallar(el);
    const g = (x, m, s, a) => a * Math.exp(-((x - m) ** 2) / (2 * s * s));
    const atim = (x, tip) => {
      if (tip === 'v') return g(x, 0.1, 0.035, 0.95) + g(x, 0.19, 0.045, -0.55) + g(x, 0.42, 0.07, -0.32);
      const pd = tip === 'af' ? 0 : g(x, 0.06, 0.022, 0.13);
      return pd + g(x, 0.15, 0.01, -0.1) + g(x, 0.17, 0.011, 1) + g(x, 0.19, 0.012, -0.25) + g(x, 0.38, 0.045, 0.28);
    };
    const RIT = [
      { d: 1.6, v: [[0, 'n']] },
      { d: 0.46, v: [[0, 'n']] },
      { d: 3.6, v: [[0, 'n'], [0.9, 'n'], [1.42, 'v'], [2.7, 'n']] },
      { d: 4.2, v: [[0, 'af'], [0.43, 'af'], [1.02, 'af'], [1.38, 'af'], [1.95, 'af'], [2.33, 'af'], [2.98, 'af'], [3.5, 'af'], [3.78, 'af']] },
    ];
    const vurular = (r, a, b) => {
      const out = [];
      for (let c = Math.floor(a / r.d) - 1; c <= Math.floor(b / r.d); c++) r.v.forEach(([s, tip]) => out.push([c * r.d + s, tip]));
      return out.filter(([s]) => s > a - 0.8 && s < b);
    };
    return SEKIL.sahne(el, {
      baslik: 'Ritmo en el monitor de la URPA (derivación II, esquemático)',
      vb: [640, 250], vbDar: [360, 260], hareket: true, secenek: liste(D),
      ciz(S, t, p) {
        const k = +p.d, r = RIT[k], x0 = 14, x1 = S.w - 14, y0 = 14, y1 = S.h - 14, yc = (y0 + y1) / 2 + 30, A = S.dar ? 95 : 100;
        const W = S.dar ? 3.6 : 6, a = t - W;
        const X = (tau) => x0 + ((tau - a) / W) * (x1 - x0);
        let s = `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" rx="14" style="fill:${S.renk('paper')};stroke:${S.renk('line')};stroke-width:1.6"/>`;
        for (let gx = x0 + 20; gx < x1; gx += 20) s += P(S, `M${gx} ${y0}V${y1}`, null, 'line', 0.8, 0.55);
        for (let gy = y0 + 20; gy < y1; gy += 20) s += P(S, `M${x0} ${gy}H${x1}`, null, 'line', 0.8, 0.55);
        const B = vurular(r, a, t);
        const deger = (tau) => {
          let v = k === 3 ? 0.04 * Math.sin(2 * Math.PI * 7 * tau) + 0.03 * Math.sin(2 * Math.PI * 11.3 * tau + 1) : 0;
          B.forEach(([s0, tip]) => { const dx = tau - s0; if (dx >= 0 && dx < 0.8) v += atim(dx, tip); });
          return v;
        };
        const pts = [];
        const N = S.dar ? 360 : 520;
        for (let i = 0; i <= N; i++) { const tau = a + (W * i) / N; pts.push([X(tau), yc - A * deger(tau)]); }
        s += P(S, S.d(pts), null, 'ok', 2.4);
        s += S.t(x0 + 12, y0 + 22, 'II', { c: 'b' });
        // Ölçüm işaretleri: RR aralığı, erken vuru, düzensizlik
        const R = B.filter(([s0]) => X(s0 + 0.17) > x0 + 30 && X(s0 + 0.17) < x1 - 10);
        if (k <= 1 && R.length >= 2) {
          const [ra, rb] = [R[R.length - 2][0] + 0.17, R[R.length - 1][0] + 0.17];
          const yy = yc - A * 1.08;
          s += S.ok([[X(ra), yy], [X(rb), yy]], { renk: 'accent', w: 2, cift: true })
            + S.t((X(ra) + X(rb)) / 2, yy - 8, k === 0 ? 'RR largo' : 'RR corto', { a: 'middle', c: 'k b', renk: 'accent' });
        }
        if (k === 2) R.filter(([, tip]) => tip === 'v').forEach(([s0]) => { s += S.rozet(X(s0 + 0.1), yc - A * 1.15, 'Extrasístole', { dolgu: 'warn-soft', renk: 'warn' }); });
        if (k === 3) s += S.rozet(S.w / 2, y0 + 26, 'Sin onda P · RR irregular', { dolgu: 'warn-soft', renk: 'warn' });
        s += S.t(x1 - 12, y1 - 12, ['FC ↓', 'FC ↑', 'Extrasístole ocasional', 'Supraventricular'][k], { a: 'end', c: 'k b', renk: 'muted' });
        return s;
      },
      metin: (p) => D[+p.d].metin + (+p.d === 1 ? ' La frecuencia cardiaca no es un indicador fiable del volumen intravascular en la URPA. [[K7 s. 2448]]' : '') + (+p.d === 3 ? ' La ausencia de onda P y el RR irregular del dibujo son una representación esquemática; el libro no da este detalle.' : ''),
    });
  };

  /* ---------- 7) Tiroid fırtınası: hormonun yolu ve tedavinin etki yerleri ---------- */
  VIZ.kl28c_kriz = (el) => {
    const D = dallar(el);
    return SEKIL.sahne(el, {
      baslik: 'Vía de la hormona tiroidea y puntos de acción del tratamiento',
      vb: [640, 330], vbDar: [360, 600], hareket: true, secenek: liste(D),
      ciz(S, t, p) {
        const k = +p.d, dar = S.dar;
        const F = dar ? [180, 92] : [104, 165], R = 72;
        const V0 = dar ? [180, 182] : [192, 165], V1 = dar ? [180, 372] : [436, 165];
        const C = dar ? [180, 478] : [540, 165], crx = dar ? 128 : 88, cry = dar ? 86 : 104;
        let s = '';
        // Folikül: kolloid çevresinde folikül hücreleri
        s += S.daire(F[0], F[1], R * 0.56, { renk: 'accent', dolgu: 'accent-soft', w: 1.5 });
        for (let i = 0; i < 12; i++) {
          const a0 = (i / 12) * 2 * Math.PI + 0.04, a1 = ((i + 1) / 12) * 2 * Math.PI - 0.04, r0 = R * 0.6, r1 = R;
          const q = (r, a) => `${F[0] + r * Math.cos(a)} ${F[1] + r * Math.sin(a)}`;
          s += P(S, `M${q(r0, a0)}A${r0} ${r0} 0 0 1 ${q(r0, a1)}L${q(r1, a1)}A${r1} ${r1} 0 0 0 ${q(r1, a0)}Z`, 'clin-soft', 'clin', 1.5);
          const am = (a0 + a1) / 2;
          s += S.daire(F[0] + R * 0.82 * Math.cos(am), F[1] + R * 0.82 * Math.sin(am), 3.5, { renk: 'clin', dolgu: 'clin' });
        }
        for (let i = 0; i < 7; i++) {
          const a = i * 0.9 + t * 0.3, rr = R * (0.18 + 0.05 * (i % 3));
          s += S.daire(F[0] + rr * Math.cos(a), F[1] + rr * Math.sin(a), 3, { renk: 'paper', dolgu: 'accent', w: 1 });
        }
        // Kan damarı (iki kenarlı boru) ve taşıyıcı protein
        const vd = `M${V0[0]} ${V0[1]}L${V1[0]} ${V1[1]}`;
        s += P(S, vd, null, 'crit', 46, 0.9) + P(S, vd, null, 'crit-soft', 40);
        const akisHiz = k === 0 ? 0.05 : 0.18;
        s += S.akis([F, V0, V1], t, { renk: 'accent', n: k === 0 ? 2 : 6, hiz: akisHiz, r: 4 });
        s += S.akis([V0, V1], t + 1.3, { renk: 'muted', n: 3, hiz: 0.12, r: 8 });
        // Hedef hücre: zar, çekirdek, β-reseptör, T₄ → T₃ dönüşüm yeri
        s += P(S, `M${C[0] - crx} ${C[1]}A${crx} ${cry} 0 1 1 ${C[0] + crx} ${C[1]}A${crx} ${cry} 0 1 1 ${C[0] - crx} ${C[1]}Z`, 'basic-soft', 'basic', 3);
        const N = dar ? [C[0] + 30, C[1] + 10] : [C[0] + 18, C[1] + 26];
        s += S.daire(N[0], N[1], 24, { renk: 'basic', dolgu: 'paper', w: 2 }) + S.daire(N[0] + 6, N[1] - 4, 6, { renk: 'basic', dolgu: 'basic' });
        const D4 = dar ? [C[0], C[1] - cry] : [C[0] - crx, C[1]];
        s += P(S, `M${D4[0] - 12} ${D4[1] - 10}a14 14 0 1 1 0 20Z`, 'ok-soft', 'ok', 2);
        s += S.akis([D4, N], t, { renk: 'ok', n: 3, hiz: k === 1 ? 0.06 : 0.3, r: 3.5 });
        const BR = dar ? [C[0] + crx * 0.8, C[1] - cry * 0.6] : [C[0] + crx * 0.45, C[1] - cry * 0.9];
        s += P(S, `M${BR[0]} ${BR[1] + 12}V${BR[1]}M${BR[0]} ${BR[1]}l-8 -12M${BR[0]} ${BR[1]}l8 -12`, null, 'warn', 4);
        // Etiketler
        const lab = (x, y, yazi, o = {}) => S.t(x, y, yazi, { a: 'middle', c: 'k b', ...o });
        s += lab(dar ? F[0] + 122 : F[0], dar ? F[1] + 40 : F[1] + R + 22, dar ? ['Folículo', 'tiroideo'] : 'Folículo tiroideo', { lh: 15 })
          + lab(dar ? V0[0] + 72 : (V0[0] + V1[0]) / 2, dar ? (V0[1] + V1[1]) / 2 : V0[1] + 46, 'Sangre (proteína transportadora)', { c: 'k m' })
          + lab(C[0], C[1] + cry + 22, 'Célula diana')
          + lab(D4[0] + (dar ? 64 : 0), D4[1] + (dar ? -6 : -28), 'T₄ → T₃', { renk: 'ok' })
          + lab(BR[0] + (dar ? -6 : 0), BR[1] - 20, 'Receptor β', { renk: 'warn' });
        if (!dar) s += lab(N[0], N[1] + 44, 'Núcleo', { c: 'k m' });
        // Seçilen tedavinin etki yeri
        const ilac = (x, y, ad, rx = x, ry = y - 26, renk = 'crit') => yasak(S, x, y) + S.rozet(rx, ry, ad, { dolgu: renk + '-soft', renk });
        if (k === 0) s += ilac(F[0], F[1], 'PTU: síntesis', dar ? F[0] - 100 : F[0], dar ? F[1] - 50 : F[1] - R - 16) + ilac(V0[0], V0[1] + (dar ? 6 : 0), 'Yoduro: liberación', dar ? V0[0] + 92 : V0[0] + 64, dar ? V0[1] + 8 : V0[1] - 44);
        if (k === 1) s += ilac(D4[0], D4[1], 'Corticosteroide');
        if (k === 2) s += ilac(BR[0], BR[1] - 2, 'Propranolol') + S.rozet(C[0], C[1] + cry + 46, 'ICC: bloqueo β contraindicado', { dolgu: 'warn-soft', renk: 'warn' });
        if (k === 3) {
          const th = dar ? [C[0] - 92, C[1] - 6] : [C[0] + crx - 6, C[1] + 70];
          s += P(S, `M${th[0] - 5} ${th[1] - 44}a5 5 0 0 1 10 0v34a10 10 0 1 1 -10 0Z`, 'paper', 'crit', 2)
            + P(S, `M${th[0]} ${th[1] - 8}V${th[1] - 30}`, null, 'crit', 4)
            + S.rozet(th[0] + (dar ? 0 : -56), th[1] + (dar ? 26 : 20), 'Enfriamiento · paracetamol', { dolgu: 'ok-soft', renk: 'ok' });
          const vm = [(V0[0] + V1[0]) / 2, (V0[1] + V1[1]) / 2];
          s += S.rozet(vm[0] + (dar ? -70 : -60), vm[1] + (dar ? 0 : -42), 'Fluido IV', { dolgu: 'basic-soft', renk: 'basic' })
            + S.rozet(vm[0] + (dar ? 76 : 60), vm[1] + (dar ? 40 : -42), 'Vasopresor', { dolgu: 'clin-soft', renk: 'clin' })
            + yasak(S, vm[0], vm[1] + (dar ? 40 : 0)) + S.rozet(vm[0], vm[1] + (dar ? 66 : 46), 'No se aconseja AAS', { dolgu: 'crit-soft', renk: 'crit' });
        }
        return s;
      },
      metin: (p) => D[+p.d].metin,
    });
  };

  /* ---------- 8) Vaka: nabız, kan basıncı, ısı ve esmolol seyri ---------- */
  VIZ.kl28c_vaka = (el) => {
    const D = dallar(el);
    const AS = [['Tracción', '3 días'], ['Antes de', 'la cirugía'], ['Sedación', '+ albúmina'], ['Esmolol', 'adm. lenta'], ['URPA', '']];
    const NAB = [[100, 126], 150, 144, 120, 124];
    const SIS = [[150, 170], 160, null, null, 105], DIA = [[70, 90], 95, null, null, 40];
    const ISI = ['37,5–38,7', '38,1', '–', '–', '38,8 R'], ESM = [0, 0, 0, 300, 500];
    const GOR = [1, 2, 4, 5];
    return SEKIL.adim(el, {
      baslik: 'Caso de fractura de fémur: pulso, presión arterial, temperatura y esmolol', vb: [640, 360], vbDar: [360, 420], oto: false,
      ortak(S, i) {
        const n = GOR[i], dar = S.dar;
        const x0 = dar ? 62 : 84, x1 = dar ? 338 : 600, yt = 28, yb = dar ? 236 : 214;
        const X = (j) => x0 + ((x1 - x0) * j) / 4, Y = (v) => yb - ((v - 20) / 180) * (yb - yt);
        const orta = (v) => (Array.isArray(v) ? (v[0] + v[1]) / 2 : v);
        let s = '';
        [40, 80, 120, 160, 200].forEach((v) => { s += P(S, `M${x0 - 20} ${Y(v)}H${x1 + 16}`, null, 'line', 1) + S.t(x0 - 26, Y(v) + 5, String(v), { a: 'end', c: 'k m' }); });
        s += S.t(14, (yt + yb) / 2, '/min · mmHg', { a: 'middle', c: 'k', r: -90 });
        AS.forEach((ad, j) => {
          const on = j < n;
          s += S.t(X(j), yb + (dar ? 22 + (j % 2) * 34 : 24), dar ? ad.filter(Boolean) : [ad.join(' ')], { a: 'middle', c: on ? 'k b' : 'k m', lh: 15 });
        });
        // Kan basıncı: sistolik ∨, diyastolik ∧, aralarında çizgi
        for (let j = 0; j < n; j++) {
          if (SIS[j] == null) continue;
          const xs = X(j) + 10, sa = Array.isArray(SIS[j]) ? SIS[j] : [SIS[j], SIS[j]], da = Array.isArray(DIA[j]) ? DIA[j] : [DIA[j], DIA[j]];
          s += `<rect x="${xs - 6}" y="${Y(sa[1])}" width="12" height="${Math.max(Y(sa[0]) - Y(sa[1]), 0.1)}" rx="5" style="fill:${S.renk('clin-soft')}"/>`
            + `<rect x="${xs - 6}" y="${Y(da[1])}" width="12" height="${Math.max(Y(da[0]) - Y(da[1]), 0.1)}" rx="5" style="fill:${S.renk('clin-soft')}"/>`
            + P(S, `M${xs} ${Y(orta(SIS[j]))}V${Y(orta(DIA[j]))}`, null, 'clin', 1.5, 0.7)
            + P(S, `M${xs - 7} ${Y(orta(SIS[j])) - 8}L${xs} ${Y(orta(SIS[j]))}L${xs + 7} ${Y(orta(SIS[j])) - 8}`, null, 'clin', 3)
            + P(S, `M${xs - 7} ${Y(orta(DIA[j])) + 8}L${xs} ${Y(orta(DIA[j]))}L${xs + 7} ${Y(orta(DIA[j])) + 8}`, null, 'clin', 3);
          if (!dar || j === n - 1) s += S.t(j === 4 ? xs - 12 : xs + 12, Y(orta(DIA[j])) + 5, Array.isArray(SIS[j]) ? `${SIS[j][0]}–${SIS[j][1]}/${DIA[j][0]}–${DIA[j][1]}` : `${SIS[j]}/${DIA[j]}`, { a: j === 4 ? 'end' : 'start', c: 'k', renk: 'clin' });
        }
        // Nabız
        const pts = [];
        for (let j = 0; j < n; j++) pts.push([X(j) - 8, Y(orta(NAB[j]))]);
        if (pts.length > 1) s += S.cizgi(pts, { renk: 'crit', w: 3 });
        for (let j = 0; j < n; j++) {
          const x = X(j) - 8;
          if (Array.isArray(NAB[j])) s += `<rect x="${x - 6}" y="${Y(NAB[j][1])}" width="12" height="${Y(NAB[j][0]) - Y(NAB[j][1])}" rx="6" style="fill:${S.renk('crit-soft')};stroke:${S.renk('crit')}"/>`;
          s += S.daire(x, Y(orta(NAB[j])), 6, { renk: 'paper', dolgu: 'crit', w: 2 });
          s += S.t(Array.isArray(NAB[j]) ? x - 2 : x - 10, Array.isArray(NAB[j]) ? Y(NAB[j][1]) - 10 : Y(NAB[j]) + 22, Array.isArray(NAB[j]) ? `${NAB[j][0]}–${NAB[j][1]}` : String(NAB[j]), { a: 'end', c: 'k b', renk: 'crit' });
        }
        // Isı ve esmolol şeritleri
        const ys = dar ? 330 : 286;
        s += S.t(dar ? 6 : 10, ys + 5, 'Temp. °C', { c: 'k b' }) + S.t(dar ? 6 : 10, ys + 42, dar ? 'Esmolol' : 'Esmolol µg/kg/min', { c: 'k b' });
        for (let j = 0; j < 5; j++) {
          const on = j < n;
          s += S.t(X(j), ys + 5, on ? ISI[j] : '·', { a: 'middle', c: 'k', renk: on && j > 0 ? 'crit' : 'ink' });
          const w = on && ESM[j] ? 14 + ESM[j] / 12 : 0;
          if (w) s += `<rect x="${X(j) - w / 2}" y="${ys + 26}" width="${w}" height="22" rx="11" style="fill:${S.renk('accent-soft')};stroke:${S.renk('accent')}"/>` + S.t(X(j), ys + 42, String(ESM[j]), { a: 'middle', c: 'k b' });
        }
        s += S.daire(x1 - (dar ? 150 : 210), 14, 5, { renk: 'paper', dolgu: 'crit', w: 1.5 }) + S.t(x1 - (dar ? 140 : 200), 19, 'Pulso', { c: 'k' })
          + P(S, `M${x1 - (dar ? 80 : 120)} 10l6 7 6 -7`, null, 'clin', 2.5) + S.t(x1 - (dar ? 64 : 104), 19, 'PA s/d', { c: 'k' });
        return s;
      },
      adimlar: D.map((d) => ({ ad: d.ad, metin: d.metin })),
    });
  };

  /* ---------- Resim: oral ve nazal hava yolu ---------- */
  VIZ.kl28c_cihaz = (el) => SEKIL.cizim(el, {
    baslik: 'Cánulas orofaríngeas y nasofaríngeas',
    giris: 'A la maniobra de avance de la mandíbula y extensión de la cabeza se puede añadir una cánula orofaríngea o nasofaríngea. Toque una pieza. [[K7 s. 2440]]',
    gorunumler: [{ ad: 'Dispositivos', resim: '../img/klinik/28c-hava-yollari.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 293, y: 123, ad: 'Cánula oral: reborde labial', metin: 'La cánula orofaríngea puede resolver la obstrucción por caída de la lengua hacia atrás; tras un laringoespasmo también ayuda a mantener la vía abierta hasta las cuerdas vocales. [[K7 s. 2440]]' },
        { x: 350, y: 167, ad: 'Protector de mordida', metin: 'El paciente que despierta puede morder la cánula orofaríngea; según el libro, la cánula nasofaríngea puede reducir la probabilidad de traumatismo dental si el paciente muerde. [[K7 s. 2440]]' },
        { x: 344, y: 278, ad: 'Cánula oral: cuerpo curvo', metin: 'La tracción mandibular y la extensión de la cabeza adelantan la lengua; colocar una cánula orofaríngea o nasofaríngea suele resolver la obstrucción. [[K7 s. 2440]]' },
        { x: 168, y: 468, ad: 'Cánula oral: abertura distal', metin: 'La cánula orofaríngea o nasofaríngea ayuda a mantener una vía abierta hasta el nivel de las cuerdas vocales; además se aspiran las secreciones y la sangre de la hipofaringe. [[K7 s. 2440]]' },
        { x: 749, y: 39, ad: 'Cánula nasal: abertura ensanchada', metin: 'El paciente que está despertando puede tolerar mejor la cánula nasofaríngea que la orofaríngea, sobre todo si se usa lubricante con lidocaína. [[K7 s. 2440]]' },
        { x: 740, y: 275, ad: 'Cánula nasal: tubo blando', metin: 'Si antes se administra un vasoconstrictor en aerosol, como fenilefrina u oximetazolina, la colocación resulta más fácil y se reduce el riesgo de epistaxis importante. [[K7 s. 2440]]' },
        { x: 590, y: 622, ad: 'Cánula nasal: punta biselada', metin: 'En la coagulopatía, la cánula nasofaríngea o no se usa en absoluto o se coloca con mucho cuidado. [[K7 s. 2440]]' },
      ] }],
  });

  /* ---------- Resim: üst hava yolu obstrüksiyonu ve çene itme / oral yol kesiti ---------- */
  VIZ.kl28c_hava_resim = (el) => SEKIL.cizim(el, {
    baslik: 'Obstrucción de la vía aérea superior, tracción mandibular y cánula orofaríngea (corte sagital)',
    giris: 'En el paciente inconsciente en decúbito supino, la base de la lengua se apoya en la faringe posterior; la maniobra de extensión de la cabeza con avance de la mandíbula y la cánula orofaríngea de Guedel abren el paso orofaríngeo. [[K7 s. 2439–2440]]',
    gorunumler: [{
      ad: 'Vía aérea obstruida o permeable', resim: '../img/klinik/28c-hava-yolu-kesit.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 228, y: 405, ad: '1. Base de la lengua (caída hacia atrás)', metin: 'En el paciente inconsciente, la causa más frecuente de obstrucción de la vía aérea superior es que la base de la lengua se apoye en la pared posterior de la faringe. [[K7 s. 2439]]' },
        { x: 818, y: 365, ad: '2. Pared posterior de la faringe (paso abierto)', metin: 'El avance de la mandíbula y la extensión de la cabeza alejan la base de la lengua de la pared posterior de la faringe. [[K7 s. 2439–2440]]' },
        { x: 264, y: 344, ad: '3. Paladar blando', metin: 'La obstrucción parcial suele manifestarse como un ruido respiratorio similar al ronquido; la casi completa, como ausencia de flujo de aire y de ruidos respiratorios. [[K7 s. 2439]]' },
        { x: 274, y: 464, ad: '4. Epiglotis', metin: 'El libro no describe la epiglotis por separado; en el dibujo se muestra para orientarse. Entre las causas de obstrucción se citan el laringoespasmo y el edema glótico. [[K7 s. 2439]]' },
        { x: 270, y: 540, ad: '5. Cuerdas vocales', metin: 'Si la maniobra no logra abrir la vía aérea o se oye un estridor agudo, se piensa en laringoespasmo a nivel glótico. [[K7 s. 2440]]' },
        { x: 674, y: 444, ad: '6. Mandíbula (adelantada)', metin: 'La maniobra combinada de tracción mandibular y extensión de la cabeza adelanta la lengua y abre la vía aérea. [[K7 s. 2440]]' },
        { x: 776, y: 396, ad: '7. Punta de la cánula oral', metin: 'Colocar una cánula orofaríngea o nasofaríngea suele resolver la obstrucción; ayuda a mantener una vía abierta hasta el nivel de las cuerdas vocales. [[K7 s. 2440]]' }
      ]
    }]
  });
})();
