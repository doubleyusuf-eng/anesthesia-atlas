(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak çizim yardımcıları ---------- */
  const f1 = (v) => String(Math.round(v * 10) / 10);
  const CIFT = /(-?\d+(?:\.\d+)?)[ ,]+(-?\d+(?:\.\d+)?)/g;
  /* hz: tasarım koordinatını ekrana taşıyan eşleme; d() yalnız mutlak M/L/C/Q/Z yollarını dönüştürür */
  const hz = (pf, k = 1) => ({ k, p: pf, d: (s) => s.replace(CIFT, (m, a, b) => { const q = pf(+a, +b); return f1(q[0]) + ' ' + f1(q[1]); }) });
  const olcek = (k, ox, oy, x0 = 0, y0 = 0) => hz((x, y) => [ox + (x - x0) * k, oy + (y - y0) * k], k);
  const ic = (H, k, dx, dy, ayna) => hz((x, y) => H.p(dx + (ayna ? 230 - x : x) * k, dy + y * k), H.k * k);
  const yol = (S, d, dolgu, renk, w = 1.8, op = 1, kesik) =>
    `<path d="${d}" style="fill:${S.renk(dolgu || 'none')};stroke:${S.renk(renk || 'none')};stroke-width:${f1(w)};opacity:${op};stroke-linejoin:round;stroke-linecap:round${kesik ? ';stroke-dasharray:5 4' : ''}"/>`;
  const elips = (S, x, y, rx, ry, dolgu, renk, w = 1.2, op = 1) =>
    `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" style="fill:${S.renk(dolgu || 'none')};stroke:${S.renk(renk || 'none')};stroke-width:${w};opacity:${op}"/>`;
  const boru = (S, d, renk, w) => yol(S, d, null, renk, w) + yol(S, d, null, renk + '-soft', Math.max(1, w - 4));
  const nokta = (S, x, y, r, renk, op = 1) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" style="fill:${S.renk(renk)};stroke:${S.renk('paper')};stroke-width:1;opacity:${op}"/>`;
  const etiket = (S, q, s, o) => S.t(q[0], q[1], s, o);
  const akisH = (S, H, pts, t, o) => S.akis(pts.map((q) => H.p(q[0], q[1])), t, o);
  /* yumru (tümör) yolu: merkez, yarıçap, girinti */
  const yumru = (S, H, cx, cy, r, oran = 0.85) => {
    const pts = [];
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * 2 * Math.PI, rr = r * (1 + 0.08 * Math.sin(3 * a) + 0.05 * Math.cos(5 * a));
      pts.push(H.p(cx + rr * Math.cos(a), cy + rr * oran * Math.sin(a)));
    }
    return S.d(pts) + 'Z';
  };

  /* Böbrek + adrenal bez (yerel kutu 0..230 × 0..250); korteks dışta, medulla içte */
  const BOBREK = 'M60 112C22 118 14 205 56 228C92 246 158 240 176 206C166 188 150 178 152 162C154 146 168 136 176 122C160 98 100 100 60 112Z';
  const PELVIS = 'M174 160C150 158 132 166 130 176C128 188 146 194 172 190';
  const URETER = 'M160 192C166 206 170 222 172 244';
  const KORTEKS = 'M50 118C54 72 92 34 120 28C146 46 172 82 180 120C148 104 88 102 50 118Z';
  const MEDULLA = 'M82 106C90 80 108 60 120 54C134 70 146 88 152 106C128 98 104 98 82 106Z';
  function bez(S, H, o = {}) {
    let s = yol(S, H.d(BOBREK), 'basic-soft', 'basic', 1.8);
    s += yol(S, H.d(PELVIS), 'paper', 'basic', 1.3) + yol(S, H.d(URETER), null, 'basic', Math.max(1.5, 4 * H.k));
    const op = o.atrofi ? 0.35 : 1;
    s += yol(S, H.d(KORTEKS), 'warn-soft', 'warn', 1.8, op, o.atrofi);
    s += yol(S, H.d(MEDULLA), 'clin-soft', 'clin', 1.3, op);
    if (o.adenom) s += yol(S, yumru(S, H, 154, 90, 13, 0.9), 'crit-soft', 'crit', 1.6);
    if (o.tumor) s += yol(S, yumru(S, H, 116, 62, 40), 'crit-soft', 'crit', 1.8);
    return s;
  }

  /* ---------- 1) Adrenal bez, RAAS ve distal tübül (mekanizma animasyonu) ---------- */
  VIZ.kl14c_adrenal = (el) => SEKIL.sahne(el, {
    baslik: 'Glándula suprarrenal, eje renina–aldosterona y túbulo distal', vb: [640, 330], vbDar: [360, 628], hareket: true,
    secenek: { id: 'm', ad: 'Situación', liste: [
      { d: 'normal', ad: 'Fisiología normal' }, { d: 'primer', ad: 'Primario' }, { d: 'sekonder', ad: 'Secundario' }, { d: 'eksik', ad: 'Déficit' }] },
    ciz: adrCiz, metin: (p) => ADR_METIN[p.m]
  });
  const ADR = {
    normal: { ren: 0.5, ald: 0.5, kor: 0.5, sonuc: 'Se retienen Na⁺ y agua; se eliminan K⁺ y H⁺', renk: 'ok', neden: null },
    primer: { ren: 0.12, ald: 0.95, kor: 0.5, sonuc: 'LEC ↑ · K⁺ ↓ · alcalosis metabólica', renk: 'crit',
      neden: ['Origen: adenoma unilateral (Conn),', 'hiperplasia bilateral o, muy rara vez, carcinoma'] },
    sekonder: { ren: 0.95, ald: 0.9, kor: 0.5, sonuc: 'LEC ↑ · K⁺ ↓ · alcalosis metabólica', renk: 'crit',
      neden: ['Renina ↑: ICC, cirrosis con ascitis,', 'síndrome nefrótico, estenosis de la a. renal'] },
    eksik: { ren: null, ald: 0.08, kor: 0.08, sonuc: 'Hipovolemia · Na⁺ ↓ · K⁺ ↑ · acidosis', renk: 'warn',
      neden: ['Atrofia/destrucción de ambas glándulas: también falta cortisol;', 'el déficit aislado de mineralocorticoides es muy raro'] }
  };
  const ADR_METIN = {
    normal: 'La corteza secreta aldosterona, cortisol (≈20 mg/día sin estrés) y andrógenos; la médula produce catecolaminas, de las cuales el 80% es adrenalina. [[K7 s. 1426–1427]] El sistema renina–angiotensina (en especial la angiotensina III), la ACTH, la acidosis y la hiperpotasemia estimulan la secreción de aldosterona. Esta favorece la reabsorción de Na⁺ y agua y la secreción de K⁺ y H⁺ en el túbulo distal y el conducto colector. [[K7 s. 1427]]',
    primer: 'En el aldosteronismo primario la aldosterona aumenta con independencia de la renina; la renina está suprimida (flecha discontinua). Son típicos la hipopotasemia, la hipertensión y un cociente aldosterona/renina elevado. [[K7 s. 1428]] El efecto neto es expansión de volumen, descenso de K⁺ y alcalosis metabólica. [[K7 s. 1427]]',
    sekonder: 'En el hiperaldosteronismo secundario el estímulo procede del riñón: junto con la aldosterona, la actividad de renina plasmática también está elevada. La espironolactona preoperatoria corrige las alteraciones y la respuesta al ortostatismo permite valorar la volemia. [[K7 s. 1428]]',
    eksik: 'La atrofia o destrucción de ambas glándulas suprarrenales reduce a la vez aldosterona y cortisol; se pierde Na⁺ por la orina y se retienen K⁺ y H⁺. [[K7 s. 1428–1430]] El cuadro cursa con hiponatremia, hipovolemia, hipotensión, hiperpotasemia y acidosis metabólica. [[K7 s. 1429–1430]]'
  };
  function gosterge(S, x, y, w, ad, v) {
    const lab = S.dar ? 104 : 92, lx = x + lab, lw = w - lab - 26;
    let s = S.t(x, y + 13, ad, { c: 'k b' });
    s += S.kutu(lx, y, lw, 16, { r: 8, dolgu: 'paper', renk: 'line' });
    s += yol(S, `M${f1(lx + lw / 2)} ${y - 4}L${f1(lx + lw / 2)} ${y + 20}`, null, 'muted', 1.2, 1, true);
    if (v == null) return s + S.t(lx + lw + 8, y + 13, '—', { c: 'k m' });
    const col = v > 0.8 ? 'crit' : v < 0.2 ? 'warn' : 'ok';
    s += S.kutu(lx, y, Math.max(16, lw * v), 16, { r: 8, dolgu: col, renk: col });
    return s + S.t(lx + lw + 8, y + 13, v > 0.8 ? '↑' : v < 0.2 ? '↓' : 'N', { c: 'b', renk: col });
  }
  function tubul(S, x, y, w, t, st, eks) {
    const a = st.ald;
    let s = S.t(x, y - 10, 'Túbulo distal y conducto colector', { c: 'k b' });
    s += S.kutu(x, y, w, 40, { r: 18, dolgu: 'paper', renk: 'basic' });
    s += S.t(x + w - 10, y + 26, 'luz → orina', { a: 'end', c: 'k m' });
    const n = Math.floor(w / 54), cw = w / n;
    for (let i = 0; i < n; i++) {
      s += S.kutu(x + i * cw + 2, y + 44, cw - 4, 50, { r: 12, dolgu: 'basic-soft', renk: 'basic', w: 1.2 });
      s += elips(S, x + i * cw + cw / 2, y + 72, 9, 6, 'basic', 'basic', 1, 0.45);
    }
    s += S.kutu(x, y + 104, w, 36, { r: 18, dolgu: 'crit-soft', renk: 'crit' });
    s += S.t(x + 10, y + 127, 'Capilar peritubular', { c: 'k m' });
    const hiz = 0.25 + 0.35 * a;
    [0.14, 0.4, 0.66].forEach((u, i) => {
      const xi = x + w * u, xk = xi + w * 0.08;
      if (!eks) s += S.akis([ [xi, y + 18], [xi, y + 122]], t + i * 0.7, { renk: 'basic', n: Math.max(1, Math.round(1 + a * 3)), hiz, r: 4.5 });
      if (!eks) s += S.akis([ [xk, y + 122], [xk, y + 18]], t + i * 0.4, { renk: i % 2 ? 'crit' : 'warn', n: Math.max(1, Math.round(a * 3)), hiz, r: 4 });
    });
    if (eks) {
      s += S.akis([ [x + 12, y + 20], [x + w - 12, y + 20]], t, { renk: 'basic', n: 7, hiz: 0.18, r: 4.5 });
      for (let i = 0; i < 7; i++) s += nokta(S, x + w * (0.5 + i * 0.07), y + 122 + (i % 2 ? -6 : 6), 4, i % 2 ? 'crit' : 'warn');
    }
    const ly = y + 160, lg = eks ? ['Pérdida Na⁺', 'K⁺ retenido', 'H⁺ retenido'] : ['Na⁺ reabsorbido', 'K⁺ eliminado', 'H⁺ eliminado'];
    ['basic', 'warn', 'crit'].forEach((c, i) => {
      const lx = x + i * (S.dar ? 116 : 108);
      s += nokta(S, lx + 5, ly - 5, 5, c) + S.t(lx + 15, ly, lg[i], { c: 'k' });
    });
    s += S.t(x, ly + 24, st.sonuc, { c: 'b k', renk: st.renk });
    if (st.neden) s += S.t(x, ly + 46, st.neden, { c: 'k m', lh: 17 });
    return s;
  }
  function adrCiz(S, t, p) {
    const m = p.m, st = ADR[m], dar = S.dar;
    const H = dar ? olcek(1, 40, 4) : olcek(1, 20, 30);
    let s = '';
    /* renin → anjiyotensin halkası (böbrekten kortekse) */
    const lev = st.ren == null ? 0.35 : st.ren;
    s += S.ok([ [22, 176], [4, 176], [4, 24], [78, 24], [80, 62]].map((q) => H.p(q[0], q[1])),
      { renk: m === 'sekonder' ? 'crit' : 'muted', w: 1.2 + 3 * lev, kesik: m === 'primer' || m === 'eksik', soluk: m === 'eksik' });
    s += etiket(S, H.p(10, 16), 'Renina → AT II/III', { c: 'k b', renk: m === 'sekonder' ? 'crit' : 'muted' });
    s += bez(S, H, { adenom: m === 'primer', atrofi: m === 'eksik' });
    /* aldosteron oku */
    const yolA = dar ? [H.p(172, 96), [336, 100], [336, 410]] : [H.p(172, 96), [262, 126], [262, 170], [298, 170]];
    s += S.ok(yolA, { renk: 'warn', w: 1.2 + 3.4 * st.ald, soluk: m === 'eksik' });
    s += S.t(dar ? 222 : 196, dar ? 94 : 120, 'Aldosterona', { c: 'k b', renk: 'warn' });
    /* göstergeler */
    const gx = dar ? 10 : 300, gw = dar ? 316 : 320, gy = dar ? 262 : 10;
    s += gosterge(S, gx, gy, gw, 'Renina', st.ren) + gosterge(S, gx, gy + 22, gw, 'Aldosterona', st.ald) + gosterge(S, gx, gy + 44, gw, 'Cortisol', st.kor);
    s += tubul(S, dar ? 10 : 300, dar ? 350 : 100, dar ? 340 : 320, t, st, m === 'eksik');
    /* korteks / medulla lejantı */
    const by = dar ? 600 : 296;
    s += nokta(S, (dar ? 10 : 20) + 5, by - 5, 5, 'warn') + nokta(S, (dar ? 10 : 20) + 5, by + 13, 5, 'clin');
    s += S.t((dar ? 10 : 20) + 15, by, dar ? ['Corteza: aldosterona, cortisol y andrógenos', 'Médula: 80% adrenalina'] : ['Corteza: aldosterona, cortisol, andrógenos', 'Médula: catecolaminas, 80% adrenalina'], { c: 'k', lh: 18 });
    return s;
  }

  /* ---------- 2) Hidrokortizon stres dozu: iki rejimin 24 saatlik toplam dozu ---------- */
  VIZ.kl14c_steroid = (el) => SEKIL.grafik(el, {
    baslik: 'Dosis de estrés de hidrocortisona: dosis total de los dos regímenes', vb: [640, 340], vbDar: [380, 400],
    x: { min: 0, max: 24, ad: 'Horas desde el inicio de la cirugía', adimlar: [0, 8, 16, 24] },
    y: { min: 0, max: 350, ad: 'Hidrocortisona total (mg)', adimlar: [0, 100, 200, 300] },
    secenek: { id: 'r', ad: 'Régimen', liste: [{ d: 'iki', ad: 'Ambas pautas' }, { d: 'gel', ad: 'Convencional' }, { d: 'dus', ad: 'Dosis baja' }] },
    param: [{ id: 'h', ad: 'Hora elegida', min: 0, max: 24, adim: 1, deger: 12, birim: 'h' }],
    egriler: [
      { f: (x) => gel(x), renk: 'clin', w: 3, goster: (p) => p.r !== 'dus' },
      { f: (x) => dus(x), renk: 'ok', w: 3, goster: (p) => p.r !== 'gel' },
      { f: (x) => endo(x), renk: 'muted', kesik: true }
    ],
    dikey: (p) => [{ x: p.h, ad: `${p.h} h` }],
    noktalar: (p) => [
      ...(p.r !== 'dus' ? [{ x: p.h, y: gel(p.h), renk: 'clin' }] : []),
      ...(p.r !== 'gel' ? [{ x: p.h, y: dus(p.h), renk: 'ok' }] : [])
    ],
    ek: (S, p, X, Y) => {
      let s = S.cizgi([ [X(0), Y(300)], [X(24), Y(300)] ], { renk: 'crit', w: 1.5, kesik: true });
      s += S.t(X(0.4), Y(300) - 8, S.dar ? 'Estrés máx. >300 mg/día' : 'Cortisol diario >300 mg en estrés máximo', { c: 'k', renk: 'crit' });
      if (p.r !== 'dus') [0, 8, 16].forEach((h, i) => {
        s += S.ok([ [X(h) + 1, Y(100 * i) - 2], [X(h) + 1, Y(100 * (i + 1)) + 6]], { renk: 'clin', w: 2.4 });
        s += S.t(X(h) + 7, Y(100 * (i + 1)) + 16, i ? (S.dar ? '100' : '100 mg IV') : (S.dar ? '100 convencional' : 'Convencional: 100 mg IV'), { c: 'k b', renk: 'clin' });
      });
      if (p.r !== 'gel') {
        s += S.t(X(0) + 7, Y(25) - 8, S.dar ? '25 (dosis baja)' : 'Dosis baja: 25 mg en la inducción', { c: 'k b', renk: 'ok' });
        s += S.t(X(S.dar ? 15 : 17), Y(dus(17)) + (S.dar ? 26 : -12), S.dar ? '+100/24 h' : '+100 mg / infusión de 24 h', { c: 'k b', renk: 'ok', a: 'middle' });
      }
      s += S.t(X(23.6), Y(endo(23.6)) - 8, S.dar ? '≈20 mg/día' : 'endógeno sin estrés ≈20 mg/día', { c: 'k', renk: 'muted', a: 'end' });
      return s;
    },
    okuma: (p) => {
      const h = p.h, g = gel(h), d = Math.round(dus(h)), e = Math.round(endo(h));
      const a = p.r !== 'dus' ? `régimen convencional: <b>${g} mg</b>` : '', b = p.r !== 'gel' ? `régimen de dosis baja: <b>${d} mg</b>` : '';
      return `Hidrocortisona total administrada hasta la hora ${h}: ${[a, b].filter(Boolean).join(', ')}; la producción endógena sin estrés en el mismo tiempo es de ≈${e} mg. [[K7 s. 1430]] El régimen convencional es de 100 mg cada 8 h desde la mañana de la cirugía, porque en el estrés máximo la secreción de cortisol puede superar los 300 mg/día; el régimen de dosis baja (25 mg en la inducción y luego 100 mg en 24 h) logra una cortisolemia igual o mayor y es adecuado en el paciente diabético. [[K7 s. 1430]]`;
    }
  });
  const gel = (x) => (x >= 24 ? 300 : 100 * (Math.floor(x / 8) + 1));
  const dus = (x) => 25 + (100 * x) / 24;
  const endo = (x) => (20 * x) / 24;

  /* ---------- 3) Feokromositoma: katekolamin, α₁ reseptör, monitör (mekanizma animasyonu) ---------- */
  VIZ.kl14c_feo = (el) => SEKIL.sahne(el, {
    baslik: 'Feocromocitoma: catecolaminas, receptor α₁ y hemodinámica', vb: [640, 336], vbDar: [360, 530], hareket: true,
    secenek: { id: 'd', ad: 'Fase', liste: [
      { d: 'yok', ad: 'Sin bloqueo' }, { d: 'alfa', ad: '1 Bloqueo α' }, { d: 'beta', ad: '2 α + β' },
      { d: 'manip', ad: '3 Manipulación' }, { d: 'lig', ad: '4 Ligadura venosa' }, { d: 'yanlis', ad: 'Falso: β sin α' }] },
    ciz: feoCiz, metin: (p) => FEO_METIN[p.d]
  });
  const FEO = {
    yok: { cat: 1, a: 0, b: 0, r: 10, kb: 'yuksek', kh: 2.0,
      d: 'HTA paroxística, cefalea, sudoración, palpitaciones', dd: ['HTA paroxística, cefalea,', 'sudoración, palpitaciones'] },
    alfa: { cat: 1, a: 1, b: 0, r: 28, kb: 'normal', kh: 1.9,
      d: 'Fenoxibenzamina: PA ↓, volumen plasmático ↑, Hto ↓ (anemia oculta)', dd: ['Fenoxibenzamina: PA ↓,', 'vol. plasmático ↑, Hto ↓'] },
    beta: { cat: 1, a: 1, b: 1, r: 28, kb: 'normal', kh: 1.15,
      d: 'β-bloqueante solo cuando el bloqueo α esté bien establecido', dd: ['β-bloqueante solo tras', 'un bloqueo α bien establecido'] },
    yanlis: { cat: 1, a: 0, b: 1, r: 7, kb: 'cok', kh: 1.15,
      d: 'Bloqueo β sin bloqueo α → hipertensión devastadora', dd: ['Bloqueo β sin bloqueo α →', 'hipertensión devastadora'] },
    manip: { cat: 2.2, a: 1, b: 1, r: 18, kb: 'dalga', kh: 1.5,
      d: 'Fentolamina · nitroprusiato · nicardipino · clevidipino', dd: ['Fentolamina · nitroprusiato ·', 'nicardipino · clevidipino'] },
    lig: { cat: 0, a: 1, b: 1, r: 24, kb: 'dusuk', kh: 1.2, lig: 1, vp: 1,
      d: 'Hipotensión → volumen + fenilefrina / noradrenalina', dd: ['Hipotensión → volumen +', 'fenilefrina / noradrenalina'] }
  };
  const FEO_METIN = {
    yok: 'Las catecolaminas liberadas por el tumor estimulan los receptores α₁ arteriolares: los vasos se contraen y el corazón se acelera. La hipertensión paroxística, la cefalea, la sudoración y las palpitaciones son los hallazgos principales; un tumor no diagnosticado puede manifestarse con hipertensión y taquicardia inesperadas durante la manipulación abdominal. [[K7 s. 1431]]',
    alfa: 'La fenoxibenzamina, un α-bloqueante no competitivo, corrige la hipertensión y la hipovolemia crónica; al expandirse el volumen circulante, el descenso del hematocrito puede revelar una anemia subyacente. Su eficacia se valora con la PA en reposo y ortostática, la frecuencia cardiaca, la ectopia ventricular y la isquemia en el ECG. [[K7 s. 1431]]',
    beta: 'Si hay que controlar la frecuencia cardiaca, el bloqueo β se inicia solo cuando el bloqueo α está bien establecido; en el monitor la frecuencia se enlentece y la PA se mantiene normal. [[K7 s. 1431]]',
    yanlis: 'El bloqueo β iniciado sin bloqueo α puede desencadenar una hipertensión devastadora en el paciente con feocromocitoma: receptores sin bloquear, vaso estrecho, presión muy alta. [[K7 s. 1431]]',
    manip: 'En la inducción y la manipulación tumoral aumenta la liberación de catecolaminas; se monitoriza de forma invasiva la presión arterial y no se intenta la intubación sin una anestesia profunda. Se emplean fentolamina, nitroprusiato, nicardipino o clevidipino; se evitan la efedrina, la hipoventilación, los bolos grandes de ketamina, el halotano y las dosis altas de atracurio o morfina. [[K7 s. 1432]]',
    lig: 'Al ligar la vena tumoral cesa el flujo de catecolaminas; la hipovolemia, el bloqueo adrenérgico persistente y la tolerancia adquirida a las catecolaminas elevadas causan hipotensión. La volemia se evalúa mediante ecocardiografía o monitorización no invasiva del GC o del VS, y a menudo se necesita una infusión de fenilefrina o noradrenalina. [[K7 s. 1432]]'
  };
  function feoTumor(S, H, t, st) { /* tasarım kutusu 10..240 × 10..300 */
    const B = ic(H, 0.75, 10, 70);
    let s = yol(S, H.d('M200 24L226 24L226 300L200 300Z'), 'basic-soft', 'basic', 1.6);
    s += boru(S, H.d('M120 103L202 103'), 'basic', Math.max(7, 12 * H.k));
    s += bez(S, B, { tumor: true });
    if (st.lig) s += yol(S, H.d('M161 90L161 116'), null, 'ink', 4) + yol(S, H.d('M171 90L171 116'), null, 'ink', 4);
    if (st.cat > 0) s += akisH(S, H, [ [98, 104], [200, 104], [213, 104], [213, 26]], t, { renk: 'accent', n: Math.round(4 * st.cat), hiz: st.cat > 1.5 ? 0.3 : 0.18, r: 4 });
    s += etiket(S, H.p(14, 56), 'Feocromocitoma', { c: 'k b', renk: 'crit' });
    s += etiket(S, H.p(213, 18), 'VCI', { c: 'k b', a: 'middle' });
    if (!S.dar) s += etiket(S, H.p(165, 132), st.lig ? 'Vena ligada' : 'V. suprarrenal', { c: 'k', a: 'middle', renk: st.lig ? 'ink' : 'muted' });
    else if (st.lig) s += etiket(S, H.p(120, 150), 'Vena ligada', { c: 'k b' });
    return s;
  }
  function feoArteriol(S, H, t, st) { /* tasarım kutusu 262..448 × 40..260 */
    const cy = 150, x1 = 262, x2 = 448, dw = 16, k = H.k;
    const r = st.r + Math.sin(t * st.kh * 2 * Math.PI) * 1.2;
    let s = '';
    s += yol(S, H.d(`M${x1} ${cy - r}L${x2} ${cy - r}L${x2} ${cy + r}L${x1} ${cy + r}Z`), 'crit-soft', null, 0, 0.45);
    [ [cy - r - dw, cy - r], [cy + r, cy + r + dw]].forEach(([a, b]) => {
      s += yol(S, H.d(`M${x1} ${a}L${x2} ${a}L${x2} ${b}L${x1} ${b}Z`), 'warn-soft', 'warn', 1.4);
      for (let x = x1 + 12; x < x2 - 6; x += 22) { const q = H.p(x, (a + b) / 2); s += elips(S, q[0], q[1], 9 * k, 3.4 * k, 'warn', null, 0, 0.55); }
    });
    for (let x = x1 + 18; x < x2 - 8; x += 30) {
      [ [cy - r, 1], [cy + r, -1]].forEach(([yy, sg]) => {
        s += yol(S, H.d(`M${x} ${yy}L${x} ${yy + 6 * sg}L${x - 4} ${yy + 11 * sg}M${x} ${yy + 6 * sg}L${x + 4} ${yy + 11 * sg}`), null, 'clin', 1.6);
        const q = H.p(x, yy + 12 * sg);
        if (st.a) s += S.kutu(q[0] - 3.5, q[1] - 3.5, 7, 7, { r: 1.5, dolgu: 'ok', renk: 'ok', w: 1, soluk: st.vp });
        else if (st.cat > 0 && Math.sin(t * 3 + x) > -0.3) s += nokta(S, q[0], q[1], 3.6, 'accent');
      });
    }
    if (st.cat > 0) [-0.4, 0.4].forEach((o, i) => { s += akisH(S, H, [ [x1, cy + r * o], [x2, cy + r * o]], t + i, { renk: 'accent', n: Math.max(1, Math.round(3 * st.cat)), hiz: 0.22, r: 3.6 }); });
    if (st.vp) s += akisH(S, H, [ [x1, cy], [x2, cy]], t, { renk: 'ok', n: 4, hiz: 0.22, r: 4 });
    s += etiket(S, H.p(355, 58), 'Arteriola · receptor α₁', { c: 'k b', a: 'middle' });
    const dur = st.r < 12 ? ['Vaso estrecho', 'crit'] : st.r < 22 ? ['Sigue contraído', 'warn'] : ['Vaso dilatado', 'ok'];
    s += etiket(S, H.p(355, 244), dur[0], { c: 'k b', a: 'middle', renk: dur[1] });
    if (st.a) { const q = H.p(300, 270); s += S.rozet(q[0], q[1], 'α-bloqueante', { dolgu: 'ok-soft', renk: 'ok' }); }
    if (st.vp) { const q = H.p(410, 270); s += S.rozet(q[0], q[1], 'vasopresor', { dolgu: 'ok-soft', renk: 'ok' }); }
    return s;
  }
  const KB = { dusuk: [0.16, 0.38, 'warn', '↓ hipotensión'], normal: [0.3, 0.6, 'ok', 'normal'], yuksek: [0.5, 0.84, 'crit', '↑ hipertensión'], cok: [0.62, 0.98, 'crit', '↑↑ HTA devastadora'] };
  function abp(ph) { if (ph < 0.12) return Math.sin((ph / 0.12) * Math.PI / 2); const v = Math.exp(-(ph - 0.12) * 3.2); return v + 0.08 * Math.exp(-Math.pow((ph - 0.36) / 0.03, 2)); }
  function ekg(ph) {
    const g = (c, w, a) => a * Math.exp(-Math.pow((ph - c) / w, 2));
    return g(0.1, 0.025, 0.12) + g(0.22, 0.008, -0.1) + g(0.25, 0.01, 1) + g(0.28, 0.01, -0.25) + g(0.5, 0.05, 0.25);
  }
  function monitor(S, x, y, w, h, t, st) {
    let s = S.kutu(x, y, w, h, { r: 10, dolgu: 'paper', renk: 'line' });
    let sv = st.kb, lv;
    if (sv === 'dalga') { const e = Math.pow(Math.max(0, Math.sin(t * 1.3)), 2); lv = [0.3 + 0.32 * e, 0.6 + 0.38 * e, 'crit', 'oscilación brusca']; } else lv = KB[sv];
    const ya = y + 30, ha = h * 0.36, ye = ya + ha + 30, he = h * 0.18, N = 90;
    s += S.t(x + 10, y + 20, 'Presión arterial', { c: 'k b' });
    [KB.normal[0], KB.normal[1]].forEach((v) => { s += yol(S, `M${x + 8} ${f1(ya + ha * (1 - v))}L${x + w - 8} ${f1(ya + ha * (1 - v))}`, null, 'muted', 1, 0.7, true); });
    const pa = [], pe = [];
    for (let i = 0; i <= N; i++) {
      const tau = t - 3 * (1 - i / N), ph = (((tau * st.kh) % 1) + 1) % 1, xx = x + 8 + (w - 16) * (i / N);
      pa.push([xx, ya + ha * (1 - (lv[0] + (lv[1] - lv[0]) * abp(ph)))]);
      pe.push([xx, ye + he * 0.7 - he * 0.75 * ekg(ph)]);
    }
    s += S.cizgi(pa, { renk: lv[2], w: 2.2 }) + S.cizgi(pe, { renk: 'basic', w: 1.8 });
    s += S.t(x + 10, ye - 12, 'ECG', { c: 'k b' });
    const atim = Math.exp(-Math.pow((((t * st.kh) % 1) - 0.25) / 0.08, 2));
    s += S.daire(x + 52, ye - 17, 4 + 2.5 * atim, { dolgu: 'crit', renk: 'paper', w: 1 });
    if (st.b) s += S.rozet(x + w - 46, ye - 17, 'β-bloqueante', { dolgu: 'basic-soft', renk: 'basic' });
    s += S.t(x + 10, y + h - 30, `PA: ${lv[3]}`, { c: 'k b', renk: lv[2] });
    s += S.t(x + 10, y + h - 11, `FC: ${st.kh > 1.7 ? 'taquicardia' : st.kh > 1.3 ? 'aumentada' : 'controlada'}`, { c: 'k b', renk: st.kh > 1.7 ? 'crit' : 'ink' });
    return s;
  }
  function feoCiz(S, t, p) {
    const st = FEO[p.d], dar = S.dar;
    const A = dar ? olcek(0.7, 10, 6, 10, 10) : olcek(1, 0, 0);
    const B = dar ? olcek(0.85, 180, 6, 262, 40) : olcek(1, 0, 0);
    let s = feoTumor(S, A, t, st) + feoArteriol(S, B, t, st);
    s += dar ? monitor(S, 10, 230, 340, 244, t, st) : monitor(S, 466, 22, 166, 270, t, st);
    s += dar ? S.t(10, 500, st.dd, { c: 'b k', lh: 18, renk: p.d === 'yanlis' ? 'crit' : 'ink' })
      : S.t(20, 324, st.d, { c: 'b k', renk: p.d === 'yanlis' ? 'crit' : 'ink' });
    return s;
  }

  /* ---------- 4) Morbid obezite: FRC – kapanma kapasitesi, diyafram ve alveoller ---------- */
  VIZ.kl14c_obezite = (el) => SEKIL.sahne(el, {
    baslik: 'CRF, capacidad de cierre y posición en la obesidad', vb: [640, 336], vbDar: [360, 540], hareket: true,
    secenek: { id: 'poz', ad: 'Posición', liste: Object.keys(POZ).map((d) => ({ d, ad: POZ[d].ad })) },
    param: [{ id: 'vki', ad: 'Índice de masa corporal (IMC)', min: 22, max: 50, adim: 1, deger: 42, birim: 'kg/m²' }],
    ciz: obCiz,
    metin: (p) => {
      const F = frcOf(p), alt = F < CC;
      const sin = `IMC = kg / m²; según K7, un IMC ≥24 kg/m² indica sobrepeso, ≥30 indica obesidad y >40 indica obesidad grave (mórbida). [[K7 s. 1432–1433]] `;
      const mek = alt
        ? `Con este IMC y en la posición «<b>${POZ[p.poz].ad.toLowerCase()}</b>», la CRF desciende por debajo de la capacidad de cierre: durante la respiración a volumen corriente normal, los alvéolos dependientes se cierran al final de la espiración y aparecen desequilibrio V/Q e hipoxemia. [[K7 s. 1433]]`
        : `Con este IMC y en la posición «<b>${POZ[p.poz].ad.toLowerCase()}</b>», la CRF aún está por encima de la capacidad de cierre. La grasa de la pared torácica reduce la distensibilidad y la masa abdominal empuja el diafragma; el decúbito supino y el Trendelenburg acentúan este descenso. [[K7 s. 1433]]`;
      const poz = p.poz === 'otur' ? ' La posición semisentada modificada a 45° en el postoperatorio mejora la ventilación y la oxigenación. [[K7 s. 1436]]' : '';
      return sin + mek + poz + ' Volúmenes esquemáticos.';
    }
  });
  const POZ = { otur: { ad: 'Sentado 45°', d: 0 }, sirt: { ad: 'Supino', d: 0.08 }, trend: { ad: 'Trendelenburg', d: 0.13 } };
  const CC = 0.4, VT = 0.12;
  const frcOf = (p) => 0.6 - (p.vki - 22) * 0.006 - POZ[p.poz].d;
  function obSinif(v) {
    if (v > 40) return ['Obesidad grave (mórbida)', 'crit'];
    if (v >= 30) return ['Obesidad', 'warn'];
    if (v >= 24) return ['Sobrepeso (K7)', 'basic'];
    return ['Bajo el umbral de sobrepeso', 'ok'];
  }
  const hacim = (F, tau) => F + (VT * (1 - Math.cos((2 * Math.PI * tau) / 4))) / 2;
  function spiro(S, x0, x1, yb, hh, t, F) {
    const Y = (v) => yb - v * hh;
    let s = yol(S, `M${x0} ${Y(1)}L${x0} ${yb}L${x1} ${yb}`, null, 'line', 1.4);
    s += S.kutu(x0, Y(CC), x1 - x0, yb - Y(CC), { r: 0, dolgu: 'crit-soft', renk: 'crit-soft', w: 0.5 });
    s += S.t(x0 + 8, yb - 10, 'Zona de cierre de la vía aérea', { c: 'k', renk: 'crit' });
    s += yol(S, `M${x0} ${f1(Y(CC))}L${x1} ${f1(Y(CC))}`, null, 'crit', 1.8, 1, true);
    s += S.t(x1 - 4, Y(CC) + 18, 'Capacidad de cierre', { c: 'k b', a: 'end', renk: 'crit' });
    s += yol(S, `M${x0} ${f1(Y(F))}L${x1} ${f1(Y(F))}`, null, 'basic', 1.6);
    s += S.t(x0 + 8, Y(F) - 8, 'CRF', { c: 'k b', renk: 'basic' });
    s += S.t(x0 - 8, (Y(1) + yb) / 2, 'Volumen pulmonar', { c: 'k m', a: 'middle', r: -90 });
    const N = 160, pts = [];
    for (let i = 0; i <= N; i++) { const tau = t - 12 * (1 - i / N); pts.push([x0 + (x1 - x0) * (i / N), Y(hacim(F, tau)), hacim(F, tau)]); }
    s += S.cizgi(pts, { renk: 'ink', w: 2.2 });
    let seg = [];
    pts.forEach((q) => { if (q[2] < CC) seg.push(q); else { if (seg.length > 1) s += S.cizgi(seg, { renk: 'crit', w: 3.4 }); seg = []; } });
    if (seg.length > 1) s += S.cizgi(seg, { renk: 'crit', w: 3.4 });
    const son = pts[N];
    s += S.daire(son[0], son[1], 5, { dolgu: son[2] < CC ? 'crit' : 'accent', renk: 'paper', w: 2 });
    s += S.t(x0 + 8, Y(F + VT) - 10, 'Respiración corriente', { c: 'k m' });
    return s;
  }
  function akciger(S, H, t, p, F) { /* tasarım kutusu 420..630 × 80..320 */
    const v = hacim(F, t), push = S.clamp(((p.vki - 22) / 28) * 0.6 + (POZ[p.poz].d / 0.13) * 0.4, 0, 1);
    const ap = 262 - push * 34, th = 3 + (p.vki - 22) * 0.55;
    let s = '';
    s += yol(S, H.d(`M430 ${ap + 18}C470 ${ap - 4} 566 ${ap - 4} 606 ${ap + 18}L606 318L430 318Z`), 'warn-soft', 'warn', 1.2, 0.8);
    s += etiket(S, H.p(518, 306), 'Masa abdominal', { c: 'k b', a: 'middle', renk: 'warn' });
    s += yol(S, H.d(`M${428 - th} 100L428 100L428 ${ap + 18}L${428 - th} ${ap + 18}Z`), 'warn-soft', 'warn', 1, 0.9);
    s += yol(S, H.d(`M608 100L${608 + th} 100L${608 + th} ${ap + 18}L608 ${ap + 18}Z`), 'warn-soft', 'warn', 1, 0.9);
    s += yol(S, H.d(`M470 96C444 116 434 180 434 ${ap + 16}C470 ${ap - 6} 566 ${ap - 6} 602 ${ap + 16}C602 180 592 116 566 96C546 86 490 86 470 96Z`), 'basic-soft', 'basic', 1.6);
    s += yol(S, H.d(`M432 ${ap + 17}C470 ${ap - 5} 566 ${ap - 5} 604 ${ap + 17}`), null, 'clin', 3.4);
    const br = [ [518, 82, 518, 126], [518, 126, 482, 150], [518, 126, 554, 150], [482, 150, 462, 138], [482, 150, 474, 186], [554, 150, 574, 138], [554, 150, 562, 186]];
    br.forEach(([a, b, c, d]) => { s += yol(S, H.d(`M${a} ${b}L${c} ${d}`), null, 'basic', Math.max(1.5, 4 * H.k)); });
    const kapali = v < CC, k = H.k;
    [ [456, 132, 0], [580, 132, 0], [472, 198, 1], [564, 198, 1]].forEach(([x, y, bag]) => {
      const q = H.p(x, y);
      if (bag && kapali) { [-9, 0, 9].forEach((o) => { s += elips(S, q[0] + o * k, q[1] + (o ? 2 : -3) * k, 6 * k, 2.2 * k, 'crit-soft', 'crit', 1.2); }); }
      else { const rr = 8 * k * (0.85 + 0.35 * (v - F) / VT); [ [-7, 3], [7, 3], [0, -6]].forEach(([ox, oy]) => { s += S.daire(q[0] + ox * k, q[1] + oy * k, rr, { dolgu: 'paper', renk: 'basic', w: 1.3 }); }); }
    });
    s += etiket(S, H.p(430 - th - 2, 92), 'Grasa de la pared torácica', { c: 'k', renk: 'warn' });
    s += etiket(S, H.p(612, ap + 4), 'Diafragma', { c: 'k b', a: 'end', renk: 'clin' });
    return s;
  }
  function obCiz(S, t, p) {
    const W = S.w, dar = S.dar, v = p.vki, [snf, col] = obSinif(v), F = frcOf(p);
    let s = '';
    const barX = 16, barW = W - 32, barY = 30, xOf = (z) => barX + ((z - 20) / 30) * barW;
    s += S.t(barX, 18, `IMC ${v} kg/m² · ${snf}`, { c: 'b k', renk: col });
    [ [20, 24, 'ok'], [24, 30, 'basic'], [30, 40, 'warn'], [40, 50, 'crit']].forEach(([a, b, c]) => { s += S.kutu(xOf(a), barY, xOf(b) - xOf(a), 14, { r: 3, dolgu: c + '-soft', renk: c }); });
    s += S.daire(xOf(v), barY + 7, 8, { dolgu: col, renk: 'paper', w: 2 });
    [24, 30, 40].forEach((e) => { s += S.t(xOf(e), barY + 30, String(e), { a: 'middle', c: 'k m' }); });
    if (dar) {
      s += spiro(S, 34, 344, 290, 200, t, F);
      s += akciger(S, hz((x, y) => [62 + (x - 420) * 1.12, 304 + (y - 80) * 0.95], 1), t, p, F);
    } else {
      s += spiro(S, 40, 400, 322, 240, t, F);
      s += akciger(S, olcek(1, 0, 0), t, p, F);
    }
    if (F < CC) s += S.rozet(dar ? 190 : 220, dar ? 92 : 98, 'CRF < capacidad de cierre · V/Q ↓', { dolgu: 'crit-soft', renk: 'crit' });
    return s;
  }

  /* ---------- 5) Karsinoid: portal geçiş, sistemik kaçış ve sağ kalp (mekanizma animasyonu) ---------- */
  VIZ.kl14c_karsinoid = (el) => SEKIL.sahne(el, {
    baslik: 'Carcinoide: paso portal, escape sistémico y corazón derecho', vb: [640, 350], vbDar: [360, 290], hareket: true,
    secenek: { id: 'k', ad: 'Localización del tumor', liste: [{ d: 'gi', ad: 'Intestino (portal)' }, { d: 'met', ad: 'Metástasis hepática' }, { d: 'over', ad: 'Ovario / pulmón' }] },
    param: [{ id: 'salim', ad: 'Estímulo tumoral (relativo)', min: 1, max: 5, adim: 1, deger: 2 }],
    ciz: karCiz,
    metin: (p) => KAR[p.k] + (p.salim >= 4
      ? ' La manipulación quirúrgica del tumor y los bolos grandes de fármacos liberadores de histamina (morfina, atracurio) aumentan la liberación; la somatostatina (su análogo de acción prolongada es el octreótido) reduce la liberación de productos vasoactivos. [[K7 s. 1437–1438]]'
      : ' Suba el deslizador para ver la liberación durante la manipulación. Diagnóstico: 5-HIAA en orina, cromogranina A plasmática. [[K7 s. 1437]]')
  });
  const KAR = {
    gi: 'Los productos del carcinoide gastrointestinal llegan al hígado por la vena porta y se degradan en gran parte allí; por eso la mayoría de los pacientes que se someten a resección no desarrollan síndrome carcinoide. [[K7 s. 1437]]',
    met: 'Las metástasis hepáticas eluden la circulación portal: la serotonina, la calicreína y la histamina alcanzan por la vena hepática la VCI y el corazón derecho. Se forman placas en las válvulas y el miocardio; es típica la afectación de las válvulas tricúspide y pulmonar. [[K7 s. 1437]]',
    over: 'Los productos de los tumores extraintestinales, como los de pulmón u ovario, pasan a la circulación sistémica sin atravesar el hígado; aparecen rubefacción, broncoespasmo, diarrea acuosa, oscilaciones de la PA (a menudo hipotensión) y arritmia supraventricular. [[K7 s. 1437]]'
  };
  const MED = [ ['Serotonina', 'accent'], ['Calicreína', 'warn'], ['Histamina', 'crit']];
  const KALP_YOL = [ [451, 134], [451, 100], [468, 70], [540, 140], [586, 96], [586, 30]];
  function karCiz(S, t, p) {
    const dar = S.dar, k = p.k, sis = k !== 'gi', n = 1 + p.salim;
    const H = dar ? olcek(0.55, 6, 100, 0, 20) : olcek(1, 0, 0);
    let s = '';
    /* üst bilgi: etkiler ve mediyatör lejantı */
    if (sis) {
      const ch = ['Rubefacción', 'Broncoespasmo', 'Diarrea', 'Oscilación de PA', 'TSV'];
      const yer = dar ? [ [52, 22], [160, 22], [258, 22], [80, 52], [192, 52]] : [ [54, 26], [158, 26], [252, 26], [92, 54], [196, 54]];
      ch.forEach((c, i) => { s += S.rozet(yer[i][0], yer[i][1], c, { dolgu: 'crit-soft', renk: 'crit' }); });
    } else s += S.rozet(dar ? 180 : 170, dar ? 34 : 40, 'Degradación hepática → sin síndrome', { dolgu: 'ok-soft', renk: 'ok' });
    MED.forEach(([ad, c], i) => { const x = (dar ? 14 : 20) + i * (dar ? 112 : 104), y = dar ? 82 : 84; s += nokta(S, x + 5, y - 5, 5, c) + S.t(x + 15, y, ad, { c: 'k' }); });
    /* yapılar */
    s += boru(S, H.d('M40 300C70 262 112 334 150 292C184 254 214 330 252 292'), 'warn', Math.max(9, 18 * H.k));
    s += boru(S, H.d('M150 286C170 252 228 236 282 206'), 'basic', Math.max(7, 12 * H.k));
    s += yol(S, H.d('M200 150C226 112 330 100 392 120C408 128 404 150 384 168C350 196 292 214 244 210C214 206 194 186 200 150Z'), 'clin-soft', 'clin', 1.8);
    s += boru(S, H.d('M384 138C404 136 424 134 444 134'), 'basic', Math.max(7, 12 * H.k));
    s += yol(S, H.d('M440 92L462 92L462 330L440 330Z'), 'basic-soft', 'basic', 1.5);
    s += boru(S, H.d('M584 100C588 72 590 48 586 22'), 'crit', Math.max(7, 12 * H.k));
    s += yol(S, H.d('M432 92C420 62 446 34 478 38C506 42 514 74 500 96C488 108 446 110 432 92Z'), 'crit-soft', 'crit', 1.8);
    s += yol(S, H.d('M498 98C520 84 572 82 598 104C612 126 590 170 552 190C532 170 506 140 498 98Z'), 'crit-soft', 'crit', 1.8);
    s += yol(S, H.d('M492 88L502 100M508 86L502 100'), null, 'ink', 2) + yol(S, H.d('M578 98L586 90M594 98L586 90'), null, 'ink', 2);
    s += yol(S, yumru(S, H, 110, 300, 13), 'accent-soft', 'accent', 1.6);
    if (k === 'over') s += elips(S, ...H.p(560, 300), 22 * H.k, 14 * H.k, 'accent-soft', 'accent', 1.6) + boru(S, H.d('M538 300L462 300'), 'basic', Math.max(6, 10 * H.k));
    if (k === 'met') [ [330, 150, 12], [362, 134, 9], [296, 178, 10]].forEach(([x, y, r]) => { s += yol(S, yumru(S, H, x, y, r), 'accent-soft', 'accent', 1.4); });
    if (sis) [ [496, 92], [506, 92], [580, 94], [592, 94]].forEach(([x, y]) => { const q = H.p(x, y); s += S.daire(q[0], q[1], Math.max(3, 5 * H.k), { dolgu: 'warn', renk: 'warn', w: 1 }); });
    /* mediyatör akışı */
    MED.forEach(([, c], i) => {
      const o = { renk: c, n, hiz: 0.14 + 0.02 * p.salim, r: dar ? 3.4 : 4.2 };
      if (k === 'gi') s += akisH(S, H, [ [110, 292], [150, 286], [210, 246], [282, 206], [300, 176]], t + i * 1.3, o);
      if (k === 'met') s += akisH(S, H, [ [330, 150], [384, 138], [444, 134], ...KALP_YOL], t + i * 1.3, o);
      if (k === 'over') s += akisH(S, H, [ [560, 300], [462, 300], [451, 300], ...KALP_YOL.slice(1)], t + i * 1.3, o);
    });
    if (k === 'gi') [ [294, 168], [306, 182], [286, 186]].forEach(([x, y]) => { const q = H.p(x, y); s += yol(S, `M${f1(q[0] - 4)} ${f1(q[1] - 4)}L${f1(q[0] + 4)} ${f1(q[1] + 4)}M${f1(q[0] + 4)} ${f1(q[1] - 4)}L${f1(q[0] - 4)} ${f1(q[1] + 4)}`, null, 'ok', 2); });
    /* etiketler */
    s += etiket(S, H.p(300, 128), 'Hígado', { c: 'k b', a: 'middle', renk: 'clin' });
    s += etiket(S, H.p(dar ? 230 : 214, 258), 'Vena porta', { c: 'k', renk: 'basic' });
    s += etiket(S, H.p(470, 250), 'VCI', { c: 'k b', renk: 'basic' });
    s += etiket(S, H.p(556, 212), 'Corazón derecho', { c: 'k b', a: 'middle', renk: 'crit' });
    s += etiket(S, H.p(40, 340), 'Intestino + tumor', { c: 'k' });
    if (!dar) s += etiket(S, H.p(576, 22), 'Arteria pulmonar', { c: 'k', a: 'end' });
    if (k === 'over') s += etiket(S, H.p(560, 336), 'Tumor ovárico', { c: 'k b', a: 'middle', renk: 'accent' });
    if (sis && !dar) s += etiket(S, H.p(630, 126), ['Placas en las', 'válvulas tricúspide', 'y pulmonar'], { c: 'k', a: 'end', renk: 'warn', lh: 15 });
    return s;
  }

  /* ---------- 6) MEN: endokrin organ haritası, olgu ve cerrahi sıra ---------- */
  VIZ.kl14c_men = (el) => SEKIL.sahne(el, {
    baslik: 'NEM: mapa de órganos endocrinos, caso y orden quirúrgico', vb: [640, 390], vbDar: [360, 270], hareket: true,
    secenek: { id: 'm', ad: 'Elija un tema', liste: [
      { d: 'vaka', ad: 'Caso (36 años)' }, { d: 'men1', ad: 'NEM 1' }, { d: 'men2a', ad: 'NEM 2a' }, { d: 'men2b', ad: 'NEM 2b (3)' }, { d: 'sira', ad: 'Orden quirúrgico' }] },
    ciz: menCiz, metin: (p) => MEN_METIN[p.m]
  });
  const MEN_ORG = ['hip', 'muk', 'tir', 'par', 'pan', 'adr'];
  const MEN_Y = { hip: 40, muk: 98, tir: 142, par: 176, pan: 248, adr: 306 };
  const MEN = {
    men1: { hip: ['Tumor hipofisario'], par: ['Tumor paratiroideo'], pan: ['Páncreas: gastrinoma, insulinoma', ['Páncreas: gastrinoma,', 'insulinoma']] },
    men2a: { tir: ['Carcinoma medular de tiroides', ['Ca medular de tiroides']], par: ['Hiperparatiroidismo'], adr: ['Feocromocitoma'] },
    men2b: { muk: ['Neuromas mucosos múltiples', ['Neuromas mucosos']], tir: ['Carcinoma medular de tiroides', ['Ca medular de tiroides']], adr: ['Feocromocitoma'] },
    vaka: { tir: [ ['Nódulo + calcitonina ↑ → Ca medular de tiroides', 'Diarrea: calcitonina u otros péptidos'], ['Nódulo + calcitonina ↑']],
      par: ['Hipercalcemia → hiperparatiroidismo primario', ['Hipercalcemia → HPT']],
      adr: [ ['Cefalea + 240/140 mmHg en la inducción,', '140 lpm, EV → ¿feocromocitoma no diagnosticado?'], ['Crisis: 240/140 mmHg', '→ ¿feocromocitoma?']] },
    sira: { adr: [ ['Primero: controlar médicamente el feocromocitoma', 'y extirparlo en la primera cirugía'], ['FEO: primero fármacos', 'control + resección']],
      tir: [ ['Después: tiroidectomía / cirugía paratiroidea'], ['Después, cirugía tiroidea']] }
  };
  const MEN_METIN = {
    vaka: 'En una mujer de 36 años llevada a tiroidectomía total por un nódulo tiroideo, diarrea, cefalea, hipercalcemia y calcitonina elevada, en la inducción la PA sube a 240/140 mmHg y la frecuencia cardiaca a 140 lpm con extrasístoles ventriculares frecuentes; se suspende la cirugía, se coloca un catéter arterial y se administran esmolol y nicardipino IV. [[K7 s. 1438–1439]] La hipercalcemia no procede de la calcitonina, sino del hiperparatiroidismo primario asociado. [[K7 s. 1439]]',
    men1: 'NEM tipo 1: tumores de páncreas (gastrinoma, insulinoma), hipófisis y paratiroides. [[K7 s. 1439]]',
    men2a: 'NEM tipo 2a: carcinoma medular de tiroides, feocromocitoma e hiperparatiroidismo; el cuadro corresponde al de la paciente. [[K7 s. 1439]]',
    men2b: 'NEM tipo 2b (tipo 3): carcinoma medular de tiroides, feocromocitoma y neuromas mucosos múltiples. [[K7 s. 1439]]',
    sira: 'En la NEM el feocromocitoma puede consistir en varios tumores pequeños; se controla médicamente antes de cualquier cirugía y, en cirugías múltiples, es el primero que se extirpa. Como la NEM es hereditaria, se realiza un cribado familiar de feocromocitoma, cáncer de tiroides e hiperparatiroidismo. [[K7 s. 1439–1440]]'
  };
  function menCiz(S, t, p) {
    const dar = S.dar, M = MEN[p.m], H = dar ? olcek(0.72, 10, 4, 100, 0) : olcek(1.1, 30, 4, 100, 0);
    const on = (o) => !!M[o], op = (o) => (on(o) ? 1 : 0.4), pw = 1.8 + (Math.sin(t * 3) + 1) * 0.6;
    const cz = (o, d, dolgu, renk) => yol(S, H.d(d), dolgu, on(o) ? 'accent' : renk, on(o) ? pw : 1.4, op(o));
    let s = '';
    /* hipofiz */
    s += yol(S, H.d('M178 50C190 68 230 68 242 50'), null, 'muted', 1.6, op('hip')) + yol(S, H.d('M210 12L210 30'), null, 'basic', 3, op('hip'));
    s += cz('hip', 'M192 38C192 26 228 26 228 38C228 52 192 52 192 38Z', 'basic-soft', 'basic');
    /* mukoza */
    s += cz('muk', 'M150 98C165 86 180 110 195 98C210 86 225 110 240 98C255 86 262 104 270 98L270 114L150 114Z', 'crit-soft', 'crit');
    if (on('muk')) [ [172, 96], [214, 94], [250, 97]].forEach(([x, y]) => { const q = H.p(x, y); s += S.daire(q[0], q[1], 5 * H.k, { dolgu: 'accent', renk: 'paper', w: 1 }); });
    /* trakea, tiroit, paratiroitler */
    s += yol(S, H.d('M198 124L222 124L222 200L198 200Z'), 'paper', 'line', 1.2, 0.8);
    s += cz('tir', 'M206 150C190 118 160 122 160 152C160 178 186 188 204 166Z', 'clin-soft', 'clin');
    s += cz('tir', 'M214 150C230 118 260 122 260 152C260 178 234 188 216 166Z', 'clin-soft', 'clin');
    s += cz('tir', 'M200 154L220 154L220 168L200 168Z', 'clin-soft', 'clin');
    [ [170, 138], [250, 138], [172, 172], [248, 172]].forEach(([x, y]) => { const q = H.p(x, y); s += elips(S, q[0], q[1], 6 * H.k, 4.5 * H.k, 'warn', on('par') ? 'accent' : 'warn', on('par') ? 2 : 1, op('par')); });
    /* pankreas */
    s += cz('pan', 'M140 244C150 226 190 230 230 234C262 236 286 226 296 236C300 248 280 254 250 256C210 260 170 268 148 262C138 258 136 250 140 244Z', 'ok-soft', 'ok');
    /* böbrekler + adrenaller */
    [ic(H, 0.34, 108, 270), ic(H, 0.34, 234, 270, true)].forEach((B) => {
      s += `<g style="opacity:${on('adr') ? 1 : 0.35}">${bez(S, B, { tumor: on('adr') })}</g>`;
    });
    /* etiketler ve kılavuz çizgiler */
    const kenar = { hip: 232, muk: 274, tir: 262, par: 254, pan: 300, adr: 316 };
    MEN_ORG.forEach((o) => {
      if (!M[o]) return;
      const yazi = dar && M[o][1] ? M[o][1] : M[o][0], y = MEN_Y[o];
      const a = H.p(kenar[o], y), b = H.p(318, y);
      s += yol(S, `M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}`, null, 'accent', 1.2);
      const ty = Array.isArray(yazi) ? yazi : [yazi];
      s += S.t(b[0] + 6, b[1] + 5, ty, { c: 'k b', lh: dar ? 17 : 16, renk: p.m === 'sira' ? 'ink' : 'ink' });
    });
    if (p.m === 'sira') {
      [ ['adr', '1'], ['tir', '2']].forEach(([o, n]) => { const q = H.p(o === 'adr' ? 210 : 210, o === 'adr' ? 282 : 112); s += S.daire(q[0], q[1], 11, { dolgu: 'accent', renk: 'paper', w: 2 }) + S.t(q[0], q[1] + 5, n, { c: 'b k', a: 'middle', renk: 'paper' }); });
      /* soyağacı: aile taraması */
      const px = dar ? 196 : 470, py = dar ? 24 : 24, z = 13;
      s += yol(S, `M${px + z} ${py + z / 2}L${px + 56} ${py + z / 2}M${px + 34} ${py + z / 2}L${px + 34} ${py + 32}M${px + 6} ${py + 32}L${px + 70} ${py + 32}`, null, 'ink', 1.4);
      s += S.kutu(px, py, z, z, { r: 0, dolgu: 'paper', renk: 'ink' }) + S.daire(px + 62, py + z / 2, z / 2, { dolgu: 'accent', renk: 'ink' });
      [ [6, 0, 0], [38, 1, 1], [70, 0, 2]].forEach(([dx, kare, i]) => {
        const x = px + dx, y = py + 32;
        s += yol(S, `M${x} ${y}L${x} ${y + 10}`, null, 'ink', 1.4);
        s += kare ? S.daire(x, y + 10 + z / 2, z / 2, { dolgu: 'accent', renk: 'ink' }) : S.kutu(x - z / 2, y + 10, z, z, { r: 0, dolgu: i === 2 ? 'paper' : 'paper', renk: 'ink' });
      });
      s += S.t(px, py + 76, dar ? 'Cribado familiar' : ['Cribado familiar:', 'FEO, Ca tiroideo, HPT'], { c: 'k b', lh: 16 });
    }
    return s;
  }

  VIZ.kl14c_adrenal_resim = (el) => SEKIL.cizim(el, {
    baslik: 'Glándulas suprarrenales sobre los riñones y corte de la corteza y la médula',
    giris: 'Observe la posición de las glándulas sobre los riñones y, en el corte transversal, la separación entre la corteza externa y la médula interna. [[K7 s. 1426–1427]]',
    gorunumler: [{
      ad: 'Vista anatómica anterior y corte', resim: '../img/klinik/14c-adrenal.webp', en: 1024, boy: 1024,
      noktalar: [
        { x: 262, y: 318, ad: 'Suprarrenal dcha.', metin: 'Glándula situada en el polo superior del riñón derecho; la corteza secreta andrógenos, mineralocorticoides y glucocorticoides, y la médula, catecolaminas. [[K7 s. 1426]]' },
        { x: 518, y: 294, ad: 'Suprarrenal izda.', metin: 'Glándula situada en el polo superior del riñón izquierdo; ambas glándulas tienen corteza y médula. [[K7 s. 1426]]' },
        { x: 830, y: 418, ad: 'Corteza suprarrenal (corte)', metin: 'La parte externa, la corteza, secreta aldosterona (mineralocorticoide), cortisol (glucocorticoide) y andrógenos; los andrógenos casi no tienen importancia para el manejo anestésico. [[K7 s. 1426–1427]]' },
        { x: 852, y: 468, ad: 'Médula suprarrenal', metin: 'La parte interna, la médula, secreta catecolaminas: sobre todo adrenalina y pequeñas cantidades de noradrenalina y dopamina. [[K7 s. 1426]]' },
        { x: 878, y: 548, ad: 'V. suprarrenal', metin: 'Vena que sale de la glándula; en el feocromocitoma, tras ligar la vena tumoral, el problema principal es la hipotensión. [[K7 s. 1432]]' },
        { x: 566, y: 392, ad: 'Polo renal superior', metin: 'Las glándulas se sitúan en el polo superior de los riñones; en la imagen el riñón se muestra solo para indicar la posición. [[K7 s. 1426]]' }
      ]
    }]
  });

  VIZ.kl14c_obezite_resim = (el) => SEKIL.cizim(el, {
    baslik: 'Posición en rampa en la obesidad mórbida y CPAP en la recuperación',
    giris: 'Observe la alineación entre el oído y la escotadura esternal en la rampa de intubación y la aplicación de CPAP al paciente sentado a 45° tras la cirugía. [[K7 s. 1435–1436]]',
    gorunumler: [{
      ad: 'Posiciones de inducción y de recuperación', resim: '../img/klinik/14c-rampa.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 220, y: 468, ad: 'Rampa de intubación (cojines en cuña)', metin: 'La rampa de intubación es muy útil en el paciente obeso; en la imagen la cabeza y los hombros se elevan con cojines en cuña. [[K7 s. 1435]]' },
        { x: 170, y: 384, ad: 'Alineación oído–escotadura esternal', metin: 'La imagen muestra esquemáticamente la posición en rampa que alinea el conducto auditivo externo con la escotadura esternal (el libro no lo explica). [[K7 s. 1435]]' },
        { x: 125, y: 490, ad: 'Videolaringoscopio', metin: 'Si se prevé una intubación difícil, se usa videolaringoscopia o broncoscopia con fibra óptica. [[K7 s. 1435]]' },
        { x: 670, y: 400, ad: 'Posición semisentada a 45°', metin: 'La posición semisentada modificada a 45° mejora la ventilación y la oxigenación. [[K7 s. 1436]]' },
        { x: 760, y: 185, ad: 'Mascarilla CPAP', metin: 'El riesgo de hipoxemia postoperatoria puede persistir durante días; debe valorarse de forma rutinaria el uso de oxígeno o CPAP. En el paciente con AOS se considera CPAP hasta que proteja la vía aérea. [[K7 s. 1436]][[K7 s. 1434]]' },
        { x: 412, y: 398, ad: 'Masa abdominal', metin: 'La mayor masa abdominal empuja el diafragma en sentido cefálico y reduce los volúmenes pulmonares de forma similar a una enfermedad restrictiva. [[K7 s. 1433]]' }
      ]
    }]
  });

  VIZ.kl14c_karsinoid_resim = (el) => SEKIL.cizim(el, {
    baslik: 'Afectación de las válvulas y el endocardio del corazón derecho en la cardiopatía carcinoide',
    giris: 'Observe las placas que se forman en las válvulas y el miocardio del corazón derecho en el síndrome carcinoide. [[K7 s. 1437]]',
    gorunumler: [{
      ad: 'Corte anterior del corazón derecho', resim: '../img/klinik/14c-karsinoid-kalp.webp', en: 1024, boy: 1024,
      noktalar: [
        { x: 290, y: 470, ad: 'AD', metin: 'El síndrome carcinoide se asocia a cardiopatía derecha; en la imagen la aurícula derecha está abierta. [[K7 s. 1437]]' },
        { x: 340, y: 608, ad: 'Válvula tricúspide engrosada', metin: 'En la válvula tricúspide se observan formación de placas y, a veces, implantes tumorales. [[K7 s. 1437]]' },
        { x: 545, y: 745, ad: 'Placa en el endocardio del ventrículo derecho', metin: 'La formación de placas en las válvulas y el miocardio es el mecanismo de la cardiopatía carcinoide derecha. [[K7 s. 1437]]' },
        { x: 490, y: 425, ad: 'Válvula pulmonar engrosada', metin: 'En la válvula pulmonar se observan formación de placas y, a veces, implantes tumorales. [[K7 s. 1437]]' },
        { x: 600, y: 215, ad: 'Arteria pulmonar', metin: 'Vaso de salida tras la válvula pulmonar; la enfermedad se asocia al corazón derecho. [[K7 s. 1437]]' },
        { x: 290, y: 800, ad: 'Vena cava inferior', metin: 'Los tumores extraintestinales y las metástasis hepáticas eluden la circulación portal; sus productos causan síntomas sistémicos. [[K7 s. 1437]]' }
      ]
    }]
  });
})();
