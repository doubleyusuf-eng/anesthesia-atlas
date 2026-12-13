/* Fizyoloji Bölüm 9 · Karbondioksit taşınması · bileşenler (K1 s. 37–39).
   Modeller şematiktir; sayılar kitaptaki değerlere oturtulmuştur ve bileşen altlarında öyle belirtilir. */
(function () {
  'use strict';
  const { ticker, REF, RM } = window.VIZ_YARDIM;
  const VIZ = window.VIZ;
  const lerp = (a, b, f) => a + (b - a) * f;
  const ease = (f) => (f <= 0 ? 0 : f >= 1 ? 1 : f * f * (3 - 2 * f));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const fmt = (v, d = 1) => v.toFixed(d).replace('.', ',');
  const mmss = (m) => { const s = Math.round(m * 60); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
  // Bölüm içi renkler (her yerde aynı): CO₂ mavi, H⁺ kehribar, HCO₃⁻ camgöbeği, Cl⁻ yeşil, O₂ kırmızı
  const R = { co2: 'var(--c-basic)', h: 'var(--warn)', hco3: 'var(--c-clin)', cl: 'var(--ok)', o2: 'var(--crit)', su: 'var(--muted)', h2co3: 'var(--ink)' };
  const chipW = (s) => 20 + [...s].length * 9; // dar ekranda yazı büyüdüğünde de sığsın
  const chip = (cls, s, renk) => `<g class="f09-chip ${cls}" style="--c:${renk}"><rect x="${-chipW(s) / 2}" y="-12" width="${chipW(s)}" height="24" rx="7"/><text y="5" text-anchor="middle">${s}</text></g>`;
  const setPos = (g, x, y, o) => { g.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`); g.setAttribute('opacity', o.toFixed(2)); };

  /* ---------- 1. Eritrosit içinde: CA, klorür kayması, H⁺ tamponlanması (doku ve akciğer) ---------- */
  VIZ.f09_eritrosit = (el) => {
    const V = [322, 228]; // Cl⁻/HCO₃⁻ değiştiricisi
    const K = { co2: [72, 150], su: [72, 186], h2co3: [172, 168], h: [262, 146], hco3: [266, 190], hcoD: [376, 226], clD: [376, 270], clI: [282, 256], hHb: [74, 302], kHb: [210, 302], o1: [112, 250], o2: [168, 250], coz: [376, 128], bek: [218, 238], suD: [380, 318], suI: [286, 318] };
    const P = (k, o = 1, via) => [K[k][0], K[k][1], o, via];
    const A = (x, y, o = 1) => [x, y, o];
    const TOK = [['co2a', 'CO₂', R.co2], ['su', 'H₂O', R.su], ['h2co3', 'H₂CO₃', R.h2co3], ['h', 'H⁺', R.h], ['hco3', 'HCO₃⁻', R.hco3], ['cl', 'Cl⁻', R.cl], ['co2b', 'CO₂', R.co2], ['co2c', 'CO₂', R.co2], ['o2a', 'O₂', R.o2], ['o2b', 'O₂', R.o2], ['suin', 'H₂O', R.su]];
    const MOD = {
      doku: {
        bant: 'Células tisulares · producen CO₂', hb: ['oxiHb', 'desoxiHb'],
        hl: ['bant', 'zar', 'ca', 'ayr', 'deg', 'hb', 'su'],
        ad: ['Inicio', 'Difusión', 'Anhidrasa carbónica', 'Disociación', 'Desplazamiento de Cl⁻', 'H⁺ se une a Hb', 'Balance neto y agua'],
        T: {
          co2a: [A(60, 36), P('co2'), P('h2co3', 0)],
          su: [P('su', 0), P('su'), P('h2co3', 0)],
          h2co3: [P('h2co3', 0), null, P('h2co3'), P('h2co3', 0)],
          h: [P('h2co3', 0), null, null, P('h'), null, P('hHb')],
          hco3: [P('h2co3', 0), null, null, P('hco3'), P('hcoD', 1, V)],
          cl: [P('clD'), null, null, null, P('clI', 1, V)],
          co2b: [A(124, 36), P('bek'), null, null, null, P('kHb')],
          co2c: [A(188, 36), P('coz')],
          o2a: [P('o1'), A(262, 36)],
          o2b: [P('o2'), A(330, 36)],
          suin: [P('suD', 0), null, null, null, null, null, P('suI')],
        },
        cap: [
          '<b>En los capilares tisulares.</b> Los tejidos producen CO₂ como subproducto del metabolismo aerobio. La Hb del eritrocito aún está oxigenada. [[K1 s. 37]]',
          '<b>Difusión.</b> El CO₂ atraviesa directamente las membranas. Una parte permanece disuelta en el plasma (su cantidad es proporcional a la PCO₂: ley de Henry) y la mayoría entra en el eritrocito. Al mismo tiempo la Hb cede O₂ al tejido y se forma desoxihemoglobina. [[K1 s. 37–38]]',
          '<b>Anhidrasa carbónica.</b> La AC, abundante en el citoplasma del eritrocito, cataliza la formación de H₂CO₃ a partir de CO₂ y agua. En el plasma no hay AC. [[K1 s. 37]]',
          '<b>Disociación.</b> Casi todo el H₂CO₃ se disocia en H⁺ y HCO₃⁻. Estos iones no pueden atravesar libremente la membrana; si se acumularan, la reacción de equilibrio se detendría. [[K1 s. 37]]',
          '<b>Desplazamiento del cloruro (efecto Hamburger).</b> El HCO₃⁻ sale al plasma a favor de su gradiente electroquímico mediante un intercambiador específico Cl⁻/HCO₃⁻ y se suma al tampón de bicarbonato de la sangre. Para mantener la neutralidad eléctrica entra Cl⁻ a cambio. [[K1 s. 37]]',
          '<b>El H⁺ se une a la Hb.</b> El H⁺ se une a las cadenas laterales de histidina de la hemoglobina; el H⁺ intracelular se mantiene bajo y se facilita el desplazamiento de Bohr. La desoxihemoglobina une mejor el H⁺ y forma con más facilidad el compuesto carbamínico (Hb–NH₂ + CO₂ → Hb–NHCOOH). [[K1 s. 37]]',
          '<b>Resultado neto y agua.</b> Por cada CO₂ convertido en bicarbonato se añade un Cl⁻ al eritrocito, se une H⁺ y el HCO₃⁻ pasa al líquido extracelular. El CO₂ no es osmóticamente activo y el Cl⁻ sí: entra algo de agua en el eritrocito. El volumen del eritrocito venoso es un 3% mayor que el del arterial. [[K1 s. 37–38]]',
        ],
      },
      akciger: {
        bant: 'Alvéolo · PO₂ alta', hb: ['desoxiHb', 'oxiHb'],
        hl: ['bant', 'hb', 'hb', 'deg', 'ayr', 'ca', 'bant'],
        ad: ['Inicio', 'O₂ se une', 'Se liberan H⁺ y CO₂', 'Despl. inverso de Cl⁻', 'Se forma ácido carbónico', 'AC a la inversa', 'CO₂ pasa al alvéolo'],
        T: {
          o2a: [A(60, 36), P('o1')],
          o2b: [A(118, 36), P('o2')],
          h: [P('hHb'), null, P('h'), null, P('h2co3', 0)],
          co2b: [P('kHb'), null, P('bek'), null, null, null, A(246, 36)],
          hco3: [P('hcoD'), null, null, P('hco3', 1, V), P('h2co3', 0)],
          cl: [P('clI'), null, null, P('clD', 1, V)],
          h2co3: [P('h2co3', 0), null, null, null, P('h2co3'), P('h2co3', 0)],
          co2a: [P('h2co3', 0), null, null, null, null, P('co2'), A(184, 36)],
          su: [P('h2co3', 0), null, null, null, null, P('su')],
          co2c: [P('coz'), null, null, null, null, null, A(318, 36)],
          suin: [P('suD', 0)],
        },
        cap: [
          '<b>En los capilares pulmonares.</b> La sangre venosa llega a los capilares alveolares; en el alvéolo la PO₂ es alta. La Hb parcialmente desoxigenada transporta H⁺ y CO₂ carbamínico. [[K1 s. 38]]',
          '<b>El O₂ se une a la Hb.</b> Al oxigenarse la Hb disminuye su capacidad de unir H⁺ y CO₂: el efecto Haldane actúa en sentido inverso. [[K1 s. 38]]',
          '<b>Se liberan H⁺ y CO₂.</b> El H⁺ se separa de la Hb; el CO₂ se libera directamente de la carbaminohemoglobina. [[K1 s. 38]]',
          '<b>Desplazamiento inverso del cloruro.</b> El H⁺ liberado se combinará con HCO₃⁻ [[K1 s. 38]]; para ello el HCO₃⁻ vuelve del plasma al eritrocito y a cambio sale Cl⁻. (Nota del Atlas: el libro no describe este intercambio por separado; el intercambiador funciona en ambos sentidos.)',
          '<b>Se forma ácido carbónico.</b> El H⁺ se combina con HCO₃⁻ y forma H₂CO₃. [[K1 s. 38]]',
          '<b>Anhidrasa carbónica en sentido inverso.</b> La AC cataliza la formación de CO₂ y agua a partir de H₂CO₃; se libera CO₂. [[K1 s. 38]]',
          '<b>El CO₂ pasa al alvéolo.</b> A medida que el CO₂ liberado difunde al alvéolo y sale de la sangre, aumenta la afinidad de la Hb por el O₂ (inverso del efecto Bohr) y se facilita la carga de O₂. [[K1 s. 38]]',
        ],
      },
    };
    const N = 7;
    el.innerHTML = `<div class="viz-head"><div class="seg" role="group" aria-label="Lecho capilar"><button type="button" data-m="doku" aria-pressed="true">Capilares tisulares</button><button type="button" data-m="akciger" aria-pressed="false">Capilares pulmonares</button></div>
        <div class="btn-row"><button type="button" class="btn ghost" data-a="geri" aria-label="Paso anterior">‹</button><button type="button" class="btn play" data-a="oynat">Pausar</button><button type="button" class="btn ghost" data-a="ileri" aria-label="Paso siguiente">›</button></div></div>
      <div class="f09-er">
        <svg class="f09-svg" viewBox="0 0 420 400" role="img" aria-label="CO₂ en el eritrocito: difusión, anhidrasa carbónica, disociación, desplazamiento del cloruro, unión del H⁺ a la Hb">
          <rect class="f09-er-pl" x="0" y="62" width="420" height="338"/>
          <rect class="f09-er-bant" x="0" y="0" width="420" height="58" rx="8"/>
          <text class="f09-er-bl" x="10" y="16"></text>
          <line x1="0" x2="420" y1="60" y2="60" stroke="var(--line)" stroke-width="4"/>
          <g class="f09-er-rbc"><rect x="20" y="86" width="300" height="292" rx="64"/></g>
          <text class="f09-er-ad" x="44" y="112">Eritrocito</text>
          <text class="f09-er-pa" x="376" y="392" text-anchor="middle">Plasma</text>
          <text class="f09-er-k" x="376" y="108" text-anchor="middle">disuelto</text>
          <g class="f09-er-ca"><text class="f09-er-ok" x="118" y="175" text-anchor="middle">⇌</text><text class="f09-er-cal" x="118" y="152" text-anchor="middle">AC</text></g>
          <g class="f09-er-ayr"><text class="f09-er-ok" x="222" y="175" text-anchor="middle">⇌</text></g>
          <g class="f09-er-deg"><rect x="314" y="212" width="16" height="32" rx="5"/><text class="f09-er-k" x="372" y="205" text-anchor="middle">intercambiador</text></g>
          <g class="f09-er-hb">${[[124, 288], [160, 288], [124, 322], [160, 322]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="19"/>`).join('')}</g>
          <text class="f09-er-k" x="70" y="334" text-anchor="middle">histidina</text>
          <text class="f09-er-k" x="216" y="334" text-anchor="middle">carbamínico</text>
          <text class="f09-er-hbs" x="142" y="364" text-anchor="middle"></text>
          <text class="f09-er-uc" x="262" y="364" text-anchor="middle">+3% volumen</text>
          ${TOK.map(([id, s, r]) => chip('t-' + id, s, r)).join('')}
        </svg>
        <ol class="f09-adim"></ol>
      </div>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot">${REF('Esquema: el número de moléculas y su disposición son representativos; el orden y el contenido de los pasos proceden del libro [[K1 s. 37–38]]. El desplazamiento inverso del cloruro en el pulmón es una Nota del Atlas.')}</p>`;
    const $ = (s) => el.querySelector(s);
    const g = {}; TOK.forEach(([id]) => { g[id] = $('.t-' + id); });
    const cap = $('.viz-cap'), list = $('.f09-adim'), playB = $('[data-a="oynat"]');
    const parts = { bant: $('.f09-er-bant'), zar: $('.f09-er-rbc'), ca: $('.f09-er-ca'), ayr: $('.f09-er-ayr'), deg: $('.f09-er-deg'), hb: $('.f09-er-hb'), su: $('.f09-er-rbc') };
    let mod = 'doku', s = 0, prev = 0, f = 1, tt = 0, run = !RM, last = '';
    const cur = {};
    const kf = (id, k) => { const L = MOD[mod].T[id] || [[0, 0, 0]]; let v = L[0]; for (let i = 1; i <= k && i < L.length; i++) if (L[i]) v = L[i]; return v; };
    const viaOf = (id) => { const L = MOD[mod].T[id] || []; if (s === prev + 1 && L[s] && L[s][3]) return L[s][3]; if (s === prev - 1 && L[prev] && L[prev][3]) return L[prev][3]; return null; };
    const from = {};
    const kur = () => {
      const M = MOD[mod];
      $('.f09-er-bl').textContent = M.bant;
      list.innerHTML = M.ad.map((a, i) => `<li><button type="button" data-s="${i}">${a}</button></li>`).join('');
      el.querySelectorAll('[data-m]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.m === mod)));
      TOK.forEach(([id]) => { cur[id] = kf(id, s).slice(0, 3); });
    };
    const go = (k, anim) => {
      prev = s; s = clamp(k, 0, N - 1); tt = 0;
      TOK.forEach(([id]) => { from[id] = cur[id].slice(); });
      f = anim && !RM ? 0 : 1;
    };
    const draw = () => {
      const M = MOD[mod], e = ease(f);
      TOK.forEach(([id]) => {
        const to = kf(id, s), a = from[id] || to, via = f < 1 ? viaOf(id) : null;
        let x, y;
        if (via) { const cx = 2 * via[0] - (a[0] + to[0]) / 2, cy = 2 * via[1] - (a[1] + to[1]) / 2; x = (1 - e) * (1 - e) * a[0] + 2 * (1 - e) * e * cx + e * e * to[0]; y = (1 - e) * (1 - e) * a[1] + 2 * (1 - e) * e * cy + e * e * to[1]; }
        else { x = lerp(a[0], to[0], e); y = lerp(a[1], to[1], e); }
        const o = lerp(a[2], to[2], e);
        cur[id] = [x, y, o];
        setPos(g[id], x, y, o);
      });
      const hl = M.hl[s];
      Object.entries(parts).forEach(([k, n]) => { if (k !== 'su') n.classList.toggle('on', hl === k); });
      const sc = mod === 'doku' && s === N - 1 ? lerp(1, 1.03, e) : 1;
      parts.zar.setAttribute('transform', `translate(170 232) scale(${sc.toFixed(4)}) translate(-170 -232)`);
      $('.f09-er-uc').setAttribute('opacity', mod === 'doku' && s === N - 1 ? e : 0);
      $('.f09-er-hbs').textContent = M.hb[s === 0 ? 0 : 1];
      list.querySelectorAll('button').forEach((b, i) => { b.classList.toggle('on', i === s); b.classList.toggle('gecti', i < s); });
      playB.textContent = run ? 'Pausar' : s === N - 1 ? 'Reiniciar' : 'Reproducir';
      const c = `<span class="f09-no">${s + 1}/${N}</span> ${M.cap[s]}`;
      if (c !== last) { cap.innerHTML = REF(c); last = c; }
    };
    el.addEventListener('click', (ev) => {
      if (ev.target.closest('.ref')) return;
      const m = ev.target.closest('[data-m]');
      if (m) { mod = m.dataset.m; s = RM ? N - 1 : 0; prev = s; f = 1; tt = 0; run = !RM; kur(); TOK.forEach(([id]) => { from[id] = cur[id].slice(); }); draw(); return; }
      const b = ev.target.closest('[data-s]'); if (b) { run = false; go(+b.dataset.s, Math.abs(+b.dataset.s - s) === 1); draw(); return; }
      const a = ev.target.closest('[data-a]'); if (!a) return;
      if (a.dataset.a === 'ileri') { run = false; go(s + 1, true); }
      if (a.dataset.a === 'geri') { run = false; go(s - 1, true); }
      if (a.dataset.a === 'oynat') { if (run) run = false; else { if (s === N - 1) { s = 0; prev = 0; TOK.forEach(([id]) => { cur[id] = kf(id, 0).slice(0, 3); from[id] = cur[id].slice(); }); f = 1; } run = true; tt = 0; } }
      draw();
    });
    if (RM) s = N - 1;
    prev = s; kur(); TOK.forEach(([id]) => { from[id] = cur[id].slice(); }); draw();
    return ticker(el, (dt) => {
      if (f < 1) { f = Math.min(1, f + dt / 1.2); draw(); }
      if (!run) return;
      tt += dt;
      if (tt > 4.2) { if (s < N - 1) go(s + 1, true); else run = false; draw(); }
    });
  };

  /* ---------- 2. Bohr ve Haldane etkilerinin eşleşmesi: akciğer ↔ doku döngüsü ---------- */
  VIZ.f09_dongu = (el) => {
    // Döngü yolu: üst kenar akciğer kapilleri (soldan sağa), sağ kenar arteriyel kan (aşağı), alt kenar doku kapilleri (sağdan sola), sol kenar venöz kan (yukarı)
    const r = 30, xl = 40, xr = 280, yt = 70, yb = 270, Lh = xr - xl - 2 * r, Lv = yb - yt - 2 * r, Lc = (Math.PI * r) / 2;
    const SEG = [
      ['L', xl + r, yt, xr - r, yt], ['A', xr - r, yt + r, -90, 0], ['L', xr, yt + r, xr, yb - r], ['A', xr - r, yb - r, 0, 90],
      ['L', xr - r, yb, xl + r, yb], ['A', xl + r, yb - r, 90, 180], ['L', xl, yb - r, xl, yt + r], ['A', xl + r, yt + r, 180, 270],
    ];
    const LEN = SEG.map((q) => (q[0] === 'L' ? Math.hypot(q[3] - q[1], q[4] - q[2]) : Lc)), TOT = LEN.reduce((a, b) => a + b, 0);
    const yer = (u) => {
      u = ((u % TOT) + TOT) % TOT;
      for (let i = 0; i < SEG.length; i++) {
        if (u <= LEN[i]) { const q = SEG[i], k = u / LEN[i]; if (q[0] === 'L') return [lerp(q[1], q[3], k), lerp(q[2], q[4], k)]; const a = ((q[3] + (q[4] - q[3]) * k) * Math.PI) / 180; return [q[1] + r * Math.cos(a), q[2] + r * Math.sin(a)]; }
        u -= LEN[i];
      }
      return [xl + r, yt];
    };
    const ALT0 = Lh + Lc + Lv + Lc; // alt kenarın başı (sağ uç)
    const DUR = [{ u: 30 }, { u: 90 }, { u: 150 }, { u: ALT0 + 30 }, { u: ALT0 + 90 }, { u: ALT0 + 150 }];
    const DUR_S = 3.4, TR_K = 0.7, TR_U = 2.0;
    // zaman çizelgesi: durak, geçiş, durak ...
    const PL = []; let t0 = 0;
    DUR.forEach((d, i) => {
      PL.push({ tip: 'dur', i, t0, t1: t0 + DUR_S, u: d.u }); t0 += DUR_S;
      const nx = DUR[(i + 1) % 6], uzun = i === 2 || i === 5, tr = uzun ? TR_U : TR_K;
      PL.push({ tip: 'git', i, t0, t1: t0 + tr, u0: d.u, u1: i === 5 ? nx.u + TOT : nx.u }); t0 += tr;
    });
    const CYC = t0, tDur = (i) => PL.find((p) => p.tip === 'dur' && p.i === i).t0;
    const ev = (t, i, a = 0.25, d = 1.3) => ease((t - tDur(i) - a) / d); // durak i'deki olayın ilerlemesi
    const ADIM = [
      ['Pulmón', 'O₂ se une'], ['Pulmón', 'Haldane inverso: se liberan H⁺ y CO₂'], ['Pulmón', 'Bohr inverso: aumenta la afinidad por el O₂'],
      ['Tejido', 'Se producen CO₂ y H⁺'], ['Tejido', 'Bohr: se libera más O₂'], ['Tejido', 'Haldane: se unen H⁺ y CO₂'],
    ];
    const CAP = [
      '<b>Pulmón · el O₂ se une.</b> En el alvéolo la PO₂ es alta; las moléculas de O₂ se unen a la desoxihemoglobina. [[K1 s. 38]]',
      '<b>Pulmón · efecto Haldane inverso.</b> Al oxigenarse, la Hb pierde capacidad de unir H⁺ y CO₂: se libera H⁺ y se combina con HCO₃⁻, el H₂CO₃ formado se convierte en CO₂ mediante la AC; también se separa CO₂ directamente de la carbaminohemoglobina. El CO₂ pasa al alvéolo. [[K1 s. 38]]',
      '<b>Pulmón · efecto Bohr inverso.</b> A medida que el CO₂ liberado difunde al alvéolo y sale de la sangre, aumenta la afinidad de la Hb por el O₂ y se facilita la carga de O₂. En la sangre arterial la saturación de la Hb es de alrededor del 97%. [[K1 s. 38]] [[K1 s. 30]]',
      '<b>Tejido · producción de CO₂ y H⁺.</b> Los tejidos metabólicamente activos producen CO₂ y H⁺. [[K1 s. 38]]',
      '<b>Tejido · efecto Bohr.</b> El aumento de la PCO₂ y el descenso del pH elevan la P₅₀ (la curva de disociación de la oxihemoglobina se desvía a la derecha): se libera O₂ adicional a los tejidos más activos. En la sangre venosa la saturación es de alrededor del 75%. [[K1 s. 38]] [[K1 s. 30]]',
      '<b>Tejido · efecto Haldane.</b> La desoxihemoglobina recién formada une H⁺ y transporta CO₂ mejor que la oxihemoglobina: los desechos metabólicos se transportan con eficacia del tejido al pulmón. [[K1 s. 38]]',
    ];
    const SU = [[133, 143], [187, 143], [133, 197], [187, 197]], H4 = SU[3];
    const yH = [232, 176], yC = [234, 214]; // H⁺ ve karbamino CO₂'nin 4. alt birimdeki yeri
    el.innerHTML = `<div class="f09-dg">
        <svg class="f09-svg f09-dg-svg" viewBox="0 0 320 340" role="img" aria-label="Unión de O₂, H⁺ y CO₂ a la Hb mientras la sangre circula entre el pulmón y el tejido: efectos Bohr y Haldane">
          <text class="f09-dg-yer" x="160" y="22" text-anchor="middle">Capilares pulmonares · alvéolo</text>
          <text class="f09-dg-yer" x="160" y="332" text-anchor="middle">Capilares tisulares · tejidos</text>
          <path class="f09-dg-yol" d="M${xl + r} ${yt}H${xr - r}A${r} ${r} 0 0 1 ${xr} ${yt + r}V${yb - r}A${r} ${r} 0 0 1 ${xr - r} ${yb}H${xl + r}A${r} ${r} 0 0 1 ${xl} ${yb - r}V${yt + r}A${r} ${r} 0 0 1 ${xl + r} ${yt}Z"/>
          <path class="f09-dg-art" d="M${xr} ${yt + r + 6}V${yb - r - 6}"/><path class="f09-dg-ven" d="M${xl} ${yb - r - 6}V${yt + r + 6}"/>
          <text class="f09-dg-k" transform="translate(${xr + 22} 170) rotate(90)" text-anchor="middle">sangre arterial</text>
          <text class="f09-dg-k" transform="translate(${xl - 14} 170) rotate(-90)" text-anchor="middle">sangre venosa</text>
          ${DUR.map((d, i) => { const [x, y] = yer(d.u); return `<g class="f09-dg-st" data-i="${i}"><circle cx="${x}" cy="${y}" r="9"/><text x="${x}" y="${y + 4}" text-anchor="middle">${i + 1}</text></g>`; }).join('')}
          <g class="f09-dg-bohr"><rect x="50" y="86" width="220" height="24" rx="12"/><text x="160" y="102" text-anchor="middle"></text></g>
          <g class="f09-dg-hald"><rect x="50" y="230" width="220" height="24" rx="12"/><text x="160" y="246" text-anchor="middle"></text></g>
          ${SU.map(([x, y], i) => `<rect class="f09-dg-su${i === 3 ? ' d4' : ''}" x="${x - 23}" y="${y - 23}" width="46" height="46" rx="10"/><text class="f09-dg-sl" x="${x - 17}" y="${y + 18}">${['α₁', 'β₁', 'α₂', 'β₂'][i]}</text>`).join('')}
          ${SU.slice(0, 3).map(([x, y]) => chip('o2s', 'O₂', R.o2).replace('<g ', `<g transform="translate(${x},${y - 4})" `)).join('')}
          ${chip('t-o2', 'O₂', R.o2)}${chip('t-h', 'H⁺', R.h)}${chip('t-c', 'CO₂', R.co2)}
          <ellipse class="f09-dg-rbc" rx="11" ry="7"/>
        </svg>
        <div class="f09-dg-pan">
          <div class="f09-dg-oku"><span>Sangre <b class="kan"></b></span><span>Saturación de Hb con O₂ <b class="so2"></b></span></div>
          <ol class="f09-adim f09-dg-l">${ADIM.map(([y, a], i) => `<li><button type="button" data-i="${i}"><small>${y}</small>${a}</button></li>`).join('')}</ol>
          <div class="btn-row"><button type="button" class="btn play">Pausar</button></div>
        </div>
      </div>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot">${REF('Esquema: la Hb del centro representa la hemoglobina del eritrocito circulante. Que una de las cuatro subunidades ceda O₂ muestra de forma aproximada el descenso de la saturación de alrededor del 97% al 75% [[K1 s. 30]]; los símbolos de H⁺ y CO₂ indican dirección, no cantidad. Los mecanismos proceden del libro [[K1 s. 38]].')}</p>`;
    const $ = (s) => el.querySelector(s);
    const rbc = $('.f09-dg-rbc'), cO2 = $('.t-o2'), cH = $('.t-h'), cC = $('.t-c'), cap = $('.viz-cap'), playB = $('.play');
    const bohr = $('.f09-dg-bohr'), hald = $('.f09-dg-hald'), d4 = $('.f09-dg-su.d4');
    const sts = [...el.querySelectorAll('.f09-dg-st')], lis = [...el.querySelectorAll('.f09-dg-l button')];
    let t = RM ? tDur(5) + 2.4 : 0, run = !RM, last = '';
    const draw = () => {
      const tc = ((t % CYC) + CYC) % CYC, p = PL.find((q) => tc >= q.t0 && tc < q.t1) || PL[0];
      const u = p.tip === 'dur' ? p.u : lerp(p.u0, p.u1, ease((tc - p.t0) / (p.t1 - p.t0)));
      const [rx, ry] = yer(u);
      rbc.setAttribute('cx', rx.toFixed(1)); rbc.setAttribute('cy', ry.toFixed(1));
      // olay ilerlemeleri (döngü başında: venöz kan, 4. alt birim deoksi, H⁺ ve CO₂ bağlı)
      const a1 = ev(tc, 0), a2 = ev(tc, 1), d1 = ev(tc, 3), d2 = ev(tc, 4), d3 = ev(tc, 5);
      // O₂: alveolden 4. alt birime (1), oradan dokuya (5)
      if (d2 > 0) setPos(cO2, lerp(H4[0], 214, d2), lerp(H4[1] - 4, 300, d2), 1 - ease((tc - tDur(4) - 1.6) / 0.8));
      else setPos(cO2, lerp(120, H4[0], a1), lerp(46, H4[1] - 4, a1), clamp(0.35 + a1 * 2, 0, 1));
      // akciğerde (2): CO₂ 4. alt birimden alveole geçer; H⁺ alveole geçmez, Hb'den ayrılıp kanda HCO₃⁻ ile birleşir (kanda kaybolur)
      // dokuda: ikisi de belirir (4) ve 4. alt birime bağlanır (6)
      const cik = (n, yy, x2, ust) => {
        if (d3 > 0 || d1 > 0) setPos(n, lerp(x2, yy[0], d3), lerp(300, yy[1], d3), d1);
        else setPos(n, lerp(yy[0], ust[0], a2), lerp(yy[1], ust[1], a2), 1 - ease((tc - tDur(1) - 1.4) / 0.8));
      };
      cik(cH, yH, 156, [252, 124]); cik(cC, yC, 106, [106, 46]);
      const durak = p.tip === 'dur' ? p.i : -1;
      const so2 = d2 > 0.5 ? 75 : a1 > 0.5 ? 97 : 75;
      rbc.classList.toggle('ven', so2 < 90);
      d4.classList.toggle('deoksi', so2 < 90);
      bohr.classList.toggle('on', durak === 2 || durak === 4);
      hald.classList.toggle('on', durak === 1 || durak === 5);
      bohr.querySelector('text').textContent = durak === 2 ? 'Bohr inverso: afinidad O₂ ↑' : durak === 4 ? 'Bohr: P₅₀ ↑, se libera O₂' : 'Efecto Bohr';
      hald.querySelector('text').textContent = durak === 1 ? 'Haldane inverso: se liberan H⁺ y CO₂' : durak === 5 ? 'Haldane: desoxiHb une H⁺, CO₂' : 'Efecto Haldane';
      sts.forEach((n, i) => n.classList.toggle('on', i === durak));
      lis.forEach((b, i) => b.classList.toggle('on', i === (durak >= 0 ? durak : p.i)));
      $('.kan').textContent = durak < 0 && p.i === 2 ? 'arterial, hacia el tejido' : durak < 0 && p.i === 5 ? 'venosa, vuelve al pulmón' : p.i < 3 ? 'en capilares pulmonares' : 'en capilares tisulares';
      $('.so2').textContent = '≈ ' + so2+'\x25';
      playB.textContent = run ? 'Pausar' : 'Reproducir';
      const c = durak >= 0 ? CAP[durak] : p.i === 2 ? '<b>La sangre arterial va hacia el tejido.</b> La Hb está en su mayor parte oxigenada (saturación de alrededor del 97%). [[K1 s. 30]]' : p.i === 5 ? '<b>La sangre venosa vuelve al pulmón.</b> La desoxihemoglobina transporta H⁺ y CO₂. [[K1 s. 38]]' : null;
      if (c && c !== last) { cap.innerHTML = REF(c); last = c; }
    };
    el.addEventListener('click', (e) => {
      if (e.target.closest('.ref')) return;
      const b = e.target.closest('[data-i]');
      if (b) { run = false; t = tDur(+b.dataset.i) + 2.4; draw(); return; }
      if (e.target.closest('.play')) { run = !run; draw(); }
    });
    draw();
    return ticker(el, (dt) => { if (!run) return; t += dt; draw(); });
  };

  /* ---------- 3. CO₂ taşınma biçimlerinin payı ---------- */
  VIZ.f09_oran = (el) => {
    const B = [['coz', 'Disuelto', R.co2], ['karb', 'Carbamínico', 'var(--accent)'], ['bik', 'Bicarbonato', R.hco3]];
    const ART = [5, 5, 90], ILV = [10, 30, 60], TA = 48, TV = 52, DV = TV - TA;
    const mlA = ART.map((p) => (TA * p) / 100), mlI = ILV.map((p) => (DV * p) / 100);
    const BIL = {
      coz: '<b>El CO₂ disuelto</b> representa la menor proporción: alrededor del 5% en la sangre arterial (igual que el carbamínico) y el 10% en el CO₂ adicional de la sangre venosa. Su cantidad es proporcional a la PCO₂ (ley de Henry). [[K1 s. 37–39]]',
      karb: '<b>Los compuestos carbamínicos</b> representan alrededor del 5% del CO₂ de la sangre arterial y el 30% del CO₂ adicional de la sangre venosa: la desoxihemoglobina forma compuestos carbamínicos con más facilidad (efecto Haldane). La cantidad absoluta, en cambio, solo pasa de unos 2,4 a 3,6 mL/100 mL (Nota del Atlas, cálculo). [[K1 s. 38–39]]',
      bik: '<b>El bicarbonato</b> representa la mayor proporción en ambos casos: alrededor del 90% en la sangre arterial y el 60% en el CO₂ adicional de la sangre venosa. [[K1 s. 38–39]]',
    };
    el.innerHTML = `<div class="viz-head"><h3>Proporción de cada forma de transporte de CO₂</h3><div class="seg" role="group" aria-label="Unidad"><button type="button" data-g="yuzde" aria-pressed="true">Porcentaje</button><button type="button" data-g="ml" aria-pressed="false">mL/100 mL de sangre</button></div></div>
      <div class="f09-or"></div>
      <div class="f09-or-lej">${B.map(([k, a, c]) => `<button type="button" data-k="${k}" style="--c:${c}" aria-pressed="false"><i></i>${a}</button>`).join('')}</div>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot">${REF('Los porcentajes son valores aproximados del libro [[K1 s. 39]]. Los valores en mL se calculan aplicando los porcentajes arteriales al contenido arterial (48 mL/100 mL) y los porcentajes del CO₂ adicional a la diferencia a–v̄ (52 − 48 = 4 mL/100 mL); están redondeados y son didácticos. La parte rayada es el CO₂ adicional de la sangre venosa.')}</p>`;
    const kap = el.querySelector('.f09-or'), cap = el.querySelector('.viz-cap');
    let g = 'yuzde', sec = null;
    const satir = (ad, top, parts, alt) => `<div class="f09-or-r"><div class="f09-or-h"><b>${ad}</b><span>${top}</span></div><div class="f09-or-bar">${parts}</div><div class="f09-or-alt">${alt}</div></div>`;
    const ciz = () => {
      el.querySelectorAll('[data-g]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.g === g)));
      el.querySelectorAll('[data-k]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.k === sec)));
      const seg = (k, c, w, ek) => `<span class="f09-or-s${sec && sec !== k ? ' sol' : ''}" data-k="${k}" style="--c:${c};width:${w.toFixed(2)}%">${ek ? `<em style="width:${ek.toFixed(1)}%"></em>` : ''}</span>`;
      if (g === 'yuzde') {
        kap.innerHTML = satir('Sangre arterial', 'CO₂ total = 100%', B.map(([k, , c], i) => seg(k, c, ART[i])).join(''), B.map(([, a], i) => `${a} ${ART[i]}%`).join(' · '))
          + satir('CO₂ venoso adicional', 'diferencia a–v̄ = 100%', B.map(([k, , c], i) => seg(k, c, ILV[i])).join(''), B.map(([, a], i) => `${a} ${ILV[i]}%`).join(' · '));
      } else {
        const V = mlA.map((v, i) => v + mlI[i]);
        kap.innerHTML = satir('Sangre arterial', `${TA} mL/100 mL`, B.map(([k, , c], i) => seg(k, c, (mlA[i] / TV) * 100)).join(''), B.map(([, a], i) => `${a} ${fmt(mlA[i])}`).join(' · '))
          + satir('Sangre venosa mixta', `${TV} mL/100 mL`, B.map(([k, , c], i) => seg(k, c, (V[i] / TV) * 100, (mlI[i] / V[i]) * 100)).join(''), B.map(([, a], i) => `${a} ${fmt(V[i])}`).join(' · '));
      }
      const c = sec ? BIL[sec] : g === 'yuzde'
        ? '<b>Compare las dos filas.</b> En la sangre arterial el 90% del CO₂ es bicarbonato. En el CO₂ adicional que transporta la sangre venosa el bicarbonato sigue representando la mayor proporción, pero la proporción carbamínica pasa del 5% al 30%, es decir, se multiplica por seis. [[K1 s. 38–39]] Pulse una forma.'
        : '<b>Cantidades absolutas.</b> La sangre venosa transporta solo unos 4 mL/100 mL más de CO₂ que la arterial (52 frente a 48) [[K1 s. 39]]. Como el 30% de esta parte adicional es carbamínico, el CO₂ carbamínico pasa de 2,4 a 3,6 mL/100 mL: alrededor de 1,5 veces (Nota del Atlas, cálculo).';
      cap.innerHTML = REF(c);
    };
    el.addEventListener('click', (e) => {
      if (e.target.closest('.ref')) return;
      const b = e.target.closest('[data-g]'); if (b) { g = b.dataset.g; ciz(); return; }
      const k = e.target.closest('[data-k]'); if (k) { sec = sec === k.dataset.k ? null : k.dataset.k; ciz(); }
    });
    ciz();
    return () => {};
  };

  /* ---------- 4. CO₂ ayrışma eğrisi ---------- */
  // Şematik model (mL CO₂/100 mL kan; PCO₂ kPa): çözünmüş 0,51·P + bağlı [a·P/(P+K) + b·P], bağlı kısım deoksijenlenmeyle artar.
  // Katsayılar, eğriler kitaptaki iki noktadan geçecek biçimde seçildi: SO₂ %97'de 5,3 kPa → 48; SO₂ %75'te 6,1 kPa → 52 [K1 s. 39].
  const CZ = 0.51, KA = 52.84, KK = 1.5, KB = 0.776, ETA = 0.169;
  const bagli = (P) => (KA * P) / (P + KK) + KB * P;
  const icerik = (P, S) => CZ * P + (bagli(P) * (1 + ETA * (1 - S))) / (1 + ETA * 0.03);
  VIZ.f09_egri = (el) => {
    const KAN = [['a', 'Arterial', 0.97, 'var(--crit)'], ['v', 'Venosa mixta', 0.75, 'var(--c-basic)'], ['d', 'Totalmente desoxigenada', 0, 'var(--c-basic)']];
    const GOR = { tum: { p0: 0, p1: 15, c0: 0, c1: 80, px: [0, 5, 10, 15], cy: [0, 20, 40, 60, 80], min: 0.5 }, fiz: { p0: 4, p1: 8, c0: 40, c1: 60, px: [4, 5, 6, 7, 8], cy: [40, 45, 50, 55, 60], min: 4 } };
    const X0 = 54, X1 = 404, Y0 = 268, Y1 = 18;
    el.innerHTML = `<div class="f09-eg"><div>
        <svg class="f09-svg f09-eg-svg" viewBox="0 0 420 320" role="img" aria-label="Curva de disociación del CO₂: PCO₂ y contenido de CO₂ de la sangre; sangre arterial, venosa mixta y totalmente desoxigenada">
          <defs><clipPath id="f09-eg-kirp"><rect x="${X0}" y="${Y1}" width="${X1 - X0}" height="${Y0 - Y1}"/></clipPath></defs>
          <rect x="${X0}" y="${Y1}" width="${X1 - X0}" height="${Y0 - Y1}" fill="var(--bg)" stroke="var(--line)"/>
          <g class="f09-eg-grid"></g>
          <g clip-path="url(#f09-eg-kirp)">
            <path class="f09-eg-coz"/>
            <path class="f09-eg-c" data-k="d"/><path class="f09-eg-c" data-k="v"/><path class="f09-eg-c" data-k="a"/>
            <line class="f09-eg-av"/>
            <line class="f09-eg-ix"/><line class="f09-eg-iy"/>
          </g>
          <g class="f09-eg-pt"></g>
          <circle class="f09-eg-dot" r="6"/>
          <text class="f09-eg-ax" x="${(X0 + X1) / 2}" y="306" text-anchor="middle">PCO₂ (kPa)</text>
          <text class="f09-eg-ax" transform="translate(14 ${(Y0 + Y1) / 2}) rotate(-90)" text-anchor="middle">Contenido de CO₂ (mL/100 mL de sangre)</text>
          <text class="f09-eg-cl f09-eg-cozl" text-anchor="end">disuelto</text>
        </svg>
        <div class="f09-lej"><span><i style="background:var(--crit)"></i>arterial · SO₂ 97%</span><span><i style="background:var(--c-basic)"></i>venosa mixta · 75%</span><span><i class="kesik" style="border-color:var(--c-basic)"></i>totalmente desoxigenada · 0% (modelo)</span><span><i class="alan"></i>CO₂ disuelto</span><span><i class="kesik" style="border-color:var(--accent)"></i>trayecto a → v̄ (en el intervalo fisiológico)</span></div></div>
        <div class="f09-eg-pan">
          <div class="f09-eg-oku"></div>
          <label class="f09-eg-r"><span>PCO₂</span><input type="range" step="0.1" aria-label="PCO₂ (kPa)"><b class="f09-eg-pv"></b></label>
          <div class="seg" role="group" aria-label="Sangre">${KAN.map(([k, a, s]) => `<button type="button" data-kan="${k}" aria-pressed="false">${a} · ${Math.round(s * 100)}%</button>`).join('')}</div>
          <div class="seg" role="group" aria-label="Vista"><button type="button" data-gor="tum" aria-pressed="true">Curva completa</button><button type="button" data-gor="fiz" aria-pressed="false">Intervalo fisiológico</button></div>
          <div class="btn-row"><button type="button" class="btn ghost" data-nok="a">Punto a</button><button type="button" class="btn ghost" data-nok="v">Punto v̄</button></div>
        </div>
      </div>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot">${REF('Modelo esquemático. CO₂ disuelto = 0,51 mL/100 mL/kPa × PCO₂ (ley de Henry; Nota del Atlas: la solubilidad del CO₂ en el plasma es de unos 0,23 mmol/L/kPa). El CO₂ unido (bicarbonato y compuestos carbamínicos) se representa mediante una curva ajustada para pasar por los dos puntos del libro: 5,3 kPa → 48 y 6,1 kPa → 52 mL/100 mL [[K1 s. 39]]. La curva de sangre totalmente desoxigenada y los demás valores son aproximados; la fuente de las saturaciones es [[K1 s. 30]].')}</p>`;
    const $ = (s) => el.querySelector(s);
    const rng = $('input[type=range]'), oku = $('.f09-eg-oku'), cap = $('.viz-cap'), dot = $('.f09-eg-dot');
    let gor = 'tum', kan = 'a', P = 5.3, last = '';
    const G = () => GOR[gor];
    const X = (p) => X0 + ((p - G().p0) / (G().p1 - G().p0)) * (X1 - X0), Y = (c) => Y0 - ((c - G().c0) / (G().c1 - G().c0)) * (Y0 - Y1);
    const yol = (fn) => { const g = G(), n = 90; let d = ''; for (let i = 0; i <= n; i++) { const p = g.p0 + ((g.p1 - g.p0) * i) / n || 0.0001; d += (i ? 'L' : 'M') + X(p).toFixed(1) + ' ' + Y(fn(p)).toFixed(1); } return d; };
    const kur = () => {
      const g = G();
      $('.f09-eg-grid').innerHTML = g.px.map((p) => `<line x1="${X(p)}" x2="${X(p)}" y1="${Y1}" y2="${Y0}"/><text x="${X(p)}" y="${Y0 + 16}" text-anchor="middle">${p}</text>`).join('')
        + g.cy.map((c) => `<line x1="${X0}" x2="${X1}" y1="${Y(c)}" y2="${Y(c)}"/><text x="${X0 - 6}" y="${Y(c) + 4}" text-anchor="end">${c}</text>`).join('');
      KAN.forEach(([k, , s, c]) => { const n = el.querySelector(`.f09-eg-c[data-k="${k}"]`); n.setAttribute('d', yol((p) => icerik(p, s))); n.style.stroke = c; n.classList.toggle('kesik', k === 'd'); });
      const cz = yol((p) => CZ * p); $('.f09-eg-coz').setAttribute('d', cz + `L${X(g.p1)} ${Y0}L${X(g.p0)} ${Y0}Z`);
      const cl = $('.f09-eg-cozl'); cl.setAttribute('x', X(14.6)); cl.setAttribute('y', Y(CZ * 14.6) - 6); cl.setAttribute('opacity', gor === 'tum' ? 1 : 0);
      const av = $('.f09-eg-av'); av.setAttribute('x1', X(5.3)); av.setAttribute('y1', Y(48)); av.setAttribute('x2', X(6.1)); av.setAttribute('y2', Y(52)); av.setAttribute('opacity', gor === 'fiz' ? 1 : 0);
      // nokta etiketleri eğrilerin boş bıraktığı köşelere, kılavuz çizgiyle
      const lab = gor === 'tum' ? [[5.3, 48, 'a · 5,3 kPa / 48', 9.2, 30], [6.1, 52, 'v̄ · 6,1 kPa / 52', 0.6, 72]] : [[5.3, 48, 'a · 5,3 kPa / 48', 6.5, 42.5], [6.1, 52, 'v̄ · 6,1 kPa / 52', 4.1, 58.4]];
      $('.f09-eg-pt').innerHTML = lab.map(([p, c, t, lx, ly]) => `<line class="f09-eg-kl" x1="${X(p)}" y1="${Y(c)}" x2="${X(lx) + (lx > p ? -4 : 60)}" y2="${Y(ly) + (ly > c ? 4 : -12)}"/><circle cx="${X(p)}" cy="${Y(c)}" r="4.5"/><text x="${X(lx)}" y="${Y(ly)}">${t}</text>`).join('')
        + (gor === 'tum'
          ? `<text class="f09-eg-cl" x="${X(13.6)}" y="${Y(icerik(13.6, 0)) - 8}" text-anchor="end" style="fill:var(--c-basic)">totalmente desoxigenada</text><text class="f09-eg-cl" x="${X(14.8)}" y="${Y(icerik(7.6, 0.97)) + 16}" text-anchor="end" style="fill:var(--crit)">arterial (oxigenada)</text>`
          : `<text class="f09-eg-cl" x="${X(7.9)}" y="${Y(icerik(7.9, 0.75)) - 8}" text-anchor="end" style="fill:var(--c-basic)">venosa mixta</text><text class="f09-eg-cl" x="${X(7.9)}" y="${Y(icerik(7.9, 0.97)) + 18}" text-anchor="end" style="fill:var(--crit)">arterial</text>`);
      rng.min = g.min; rng.max = g.p1; P = clamp(P, g.min, g.p1); rng.value = P;
      el.querySelectorAll('[data-gor]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.gor === gor)));
    };
    const ciz = () => {
      const K = KAN.find((q) => q[0] === kan), S = K[2], C = icerik(P, S), cz = CZ * P, Ca = icerik(P, 0.97);
      el.querySelectorAll('.f09-eg-c').forEach((n) => n.classList.toggle('on', n.dataset.k === kan));
      el.querySelectorAll('[data-kan]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.kan === kan)));
      dot.setAttribute('cx', X(P)); dot.setAttribute('cy', Y(C)); dot.style.fill = K[3];
      const ix = $('.f09-eg-ix'), iy = $('.f09-eg-iy');
      ix.setAttribute('x1', X(P)); ix.setAttribute('x2', X(P)); ix.setAttribute('y1', Y(C)); ix.setAttribute('y2', Y0);
      iy.setAttribute('x1', X0); iy.setAttribute('x2', X(P)); iy.setAttribute('y1', Y(C)); iy.setAttribute('y2', Y(C));
      $('.f09-eg-pv').textContent = fmt(P) + ' kPa';
      oku.innerHTML = `<span><b>${fmt(C)}</b> mL de CO₂/100 mL de sangre</span><span><b>${fmt(cz)}</b> disuelto (${fmt((cz / C) * 100)}%)</span><span><b>${fmt(C - cz)}</b> unido (bicarbonato + carbamínico)</span>${kan !== 'a' ? `<span><b>+${fmt(C - Ca)}</b> respecto a la sangre arterial a la misma PCO₂</span>` : ''}`;
      const yak = (p, k) => Math.abs(P - p) < 0.06 && kan === k;
      let c;
      if (yak(5.3, 'a')) c = '<b>Punto a.</b> En la sangre arterial la PCO₂ típica es de 5,3 kPa y el contenido de CO₂ de 48 mL/100 mL. Solo alrededor del 5% de ese CO₂ está disuelto. [[K1 s. 39]]';
      else if (yak(6.1, 'v')) c = '<b>Punto v̄.</b> En la sangre venosa mixta la PCO₂ es de 6,1 kPa y el contenido de CO₂ de 52 mL/100 mL. Como la sangre venosa está más desoxigenada, está en la curva superior: efecto Haldane. [[K1 s. 39]]';
      else if (gor === 'fiz') c = '<b>Intervalo fisiológico.</b> En este intervalo las curvas son casi lineales [[K1 s. 39]]. El trayecto de a a v̄ (línea discontinua) es más empinado que ambas curvas: aumenta la PCO₂ de la sangre y, al desoxigenarse, la sangre pasa a la curva superior (Nota del Atlas).';
      else if (P > 9) c = `<b>PCO₂ alta.</b> El contenido sigue aumentando y no alcanza una meseta; crece la proporción del CO₂ disuelto en el plasma (alrededor del ${fmt((CZ * 5.3 / icerik(5.3, S)) * 100)}% a 5,3 kPa y del ${fmt((cz / C) * 100)}% aquí). [[K1 s. 39]]`;
      else if (kan === 'd') c = '<b>La sangre totalmente desoxigenada</b> transporta la mayor cantidad de CO₂ a la misma PCO₂: la desoxihemoglobina forma compuestos carbamínicos con más facilidad y une más H⁺. Esta curva es el caso extremo del modelo. [[K1 s. 38]]';
      else c = '<b>Atención a los ejes.</b> Esta curva muestra el contenido de CO₂ de la sangre; la curva de disociación de la oxihemoglobina, en cambio, relaciona la PO₂ con la saturación de Hb. La curva superior corresponde a la sangre desoxigenada y la inferior, a la oxigenada. [[K1 s. 39]]';
      if (c !== last) { cap.innerHTML = REF(c); last = c; }
    };
    rng.addEventListener('input', () => { P = +rng.value; ciz(); });
    el.addEventListener('click', (e) => {
      if (e.target.closest('.ref')) return;
      const k = e.target.closest('[data-kan]'); if (k) { kan = k.dataset.kan; ciz(); return; }
      const g = e.target.closest('[data-gor]'); if (g) { gor = g.dataset.gor; kur(); ciz(); return; }
      const n = e.target.closest('[data-nok]'); if (n) { kan = n.dataset.nok; P = kan === 'a' ? 5.3 : 6.1; rng.value = P; ciz(); }
    });
    kur(); ciz();
    return () => {};
  };

  /* ---------- 5. Klinik: apnede PaCO₂ ve O₂ deposu ---------- */
  VIZ.f09_apne = (el) => {
    const X0 = 46, X1 = 404, Y0 = 212, Y1 = 14, TM = 5, PMIN = 4, PMAX = 11, PA0 = 5.3;
    const X = (t) => X0 + (t / TM) * (X1 - X0), Y = (p) => Y0 - ((p - PMIN) / (PMAX - PMIN)) * (Y0 - Y1);
    const MOD = { oda: { depo: 1550, ad: 'Aire ambiente' }, pre: { depo: 3000, ad: 'Tras la preoxigenación' } };
    el.innerHTML = `<div class="viz-head"><div class="seg" role="group" aria-label="Antes de la apnea"><button type="button" data-m="oda" aria-pressed="true">Aire ambiente</button><button type="button" data-m="pre" aria-pressed="false">Tras la preoxigenación</button></div><button type="button" class="btn play">Iniciar apnea</button></div>
      <div class="f09-ap">
        <svg class="f09-svg f09-ap-svg" viewBox="0 0 420 250" role="img" aria-label="Aumento de la PaCO₂ con el tiempo en la apnea">
          <rect x="${X0}" y="${Y1}" width="${X1 - X0}" height="${Y0 - Y1}" fill="var(--bg)" stroke="var(--line)"/>
          ${[0, 1, 2, 3, 4, 5].map((t) => `<line class="f09-ap-g" x1="${X(t)}" x2="${X(t)}" y1="${Y1}" y2="${Y0}"/><text class="f09-ap-ax" x="${X(t)}" y="${Y0 + 16}" text-anchor="middle">${t}</text>`).join('')}
          ${[4, 6, 8, 10].map((p) => `<text class="f09-ap-ax" x="${X0 - 6}" y="${Y(p) + 4}" text-anchor="end">${p}</text>`).join('')}
          <line class="f09-ap-10" x1="${X0}" x2="${X1}" y1="${Y(10)}" y2="${Y(10)}"/><text class="f09-ap-10l" x="${X(2.5)}" y="${Y(10) - 6}" text-anchor="middle">10 kPa</text>
          <polygon class="f09-ap-band" points="${X(0)},${Y(PA0)} ${X(5)},${Y(PA0 + 2)} ${X(5)},${Y(PA0 + 4)}"/>
          <text class="f09-ap-bl" x="${X(4.55)}" y="${Y(PA0 + 2.8) + 4}" text-anchor="end">0,4–0,8 kPa/min</text>
          <polyline class="f09-ap-l"/>
          <g class="f09-ap-kit"><circle cx="${X(5)}" cy="${Y(10)}" r="6"/><text x="${X(5) - 10}" y="${Y(10) + 18}" text-anchor="end">libro: min 5 ≈ 10 kPa</text></g>
          <circle class="f09-ap-dot" r="5.5"/>
          <text class="f09-ap-ax" x="${(X0 + X1) / 2}" y="244" text-anchor="middle">duración de la apnea (min)</text>
          <text class="f09-ap-yl" x="${X0 + 6}" y="${Y1 + 16}">PaCO₂ (kPa)</text>
        </svg>
        <div class="f09-ap-pan">
          <div class="f09-ap-oku"></div>
          <div class="f09-ap-depo"><span>Depósito de O₂ (pulmón + circulación)</span><span class="trk"><i></i></span><b></b></div>
          <div class="f09-ap-nok"></div>
          <label class="f09-eg-r"><span>Velocidad</span><input type="range" data-r="hiz" min="0.4" max="0.8" step="0.05" value="0.6" aria-label="Velocidad de aumento de la PaCO₂ (kPa/min)"><b class="f09-ap-hv"></b></label>
          <label class="f09-eg-r"><span>Tiempo</span><input type="range" data-r="sure" min="0" max="5" step="0.05" value="0" aria-label="Duración de la apnea (min)"><b class="f09-ap-sv"></b></label>
        </div>
      </div>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot">${REF('Aproximación lineal: PaCO₂ = 5,3 kPa + velocidad × tiempo; la velocidad se elige del intervalo de 0,4–0,8 kPa/min del libro. La barra de O₂ solo muestra el resultado de restar 250 mL por minuto a la reserva inicial; en la preoxigenación se usó el límite inferior del libro (3 L). La evolución de la SaO₂ no puede calcularse con esta resta (libro: la velocidad de descenso es compleja), por lo que solo se muestran los puntos del libro. [[K1 s. 39]]')}</p>`;
    const $ = (s) => el.querySelector(s);
    const hiz = $('[data-r="hiz"]'), sure = $('[data-r="sure"]'), cap = $('.viz-cap'), playB = $('.play');
    let mod = 'oda', t = RM ? TM : 0, run = false, last = '';
    const draw = () => {
      const r = +hiz.value, M = MOD[mod], pa = PA0 + r * t, kalan = M.depo - 250 * t, pre = mod === 'pre';
      $('.f09-ap-l').setAttribute('points', [0, t].map((x) => `${X(x).toFixed(1)},${Y(PA0 + r * x).toFixed(1)}`).join(' '));
      const d = $('.f09-ap-dot'); d.setAttribute('cx', X(t)); d.setAttribute('cy', Y(pa));
      $('.f09-ap-kit').setAttribute('opacity', pre ? 1 : 0);
      $('.f09-ap-hv').textContent = fmt(r, 2) + ' kPa/min'; $('.f09-ap-sv').textContent = mmss(t);
      sure.value = t;
      $('.f09-ap-oku').innerHTML = `<span><b>${mmss(t)}</b> de apnea</span><span><b>${fmt(pa)}</b> kPa de PaCO₂</span><span><b>${Math.round(250 * t)}</b> mL de O₂ consumidos</span><span><b>${Math.round(200 * t)}</b> mL de CO₂ producidos</span>`;
      $('.f09-ap-depo i').style.width = clamp((kalan / 3200) * 100, 0, 100).toFixed(1) + '%';
      $('.f09-ap-depo b').textContent = (pre ? '≥ ' : '≈ ') + Math.round(kalan) + ' mL';
      const n2 = !pre && t >= 2, n5 = pre && t >= TM - 0.001;
      $('.f09-ap-nok').innerHTML = pre
        ? `<span class="${n5 ? 'on' : ''}">Punto del libro · min 5: la SaO₂ sigue en el 100%; la PaCO₂ se acerca a 10 kPa</span>`
        : `<span class="${n2 ? 'on' : ''}">Punto del libro · min 2: SaO₂ ≈ 70% (PO₂ 5,0 kPa)</span>`;
      el.querySelectorAll('[data-m]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.m === mod)));
      playB.textContent = run ? 'Pausar' : t >= TM ? 'Reiniciar' : t > 0 ? 'Reanudar' : 'Iniciar apnea';
      let c;
      if (t <= 0.02) c = `<b>${M.ad}: la apnea está a punto de empezar.</b> Los procesos basales continuarán: se consumen 250 mL de O₂ por minuto y se producen 200 mL de CO₂. El depósito inicial es de ${pre ? 'más de 3 L' : 'unos 1550 mL'} de O₂. [[K1 s. 39]]`;
      else if (!pre && t < 2) c = '<b>Aire ambiente.</b> La PO₂ desciende; la velocidad de descenso es compleja y depende de factores como la concentración de Hb y el volumen sanguíneo total. La PaCO₂, en cambio, aumenta con relativa lentitud, 0,4–0,8 kPa por minuto. [[K1 s. 39]]';
      else if (!pre) c = '<b>A partir del minuto 2.</b> Típicamente, a los 2 minutos la SaO₂ ha bajado al 70% (PO₂ 5,0 kPa) [[K1 s. 39]]. En ese momento la PaCO₂, por cálculo lineal, es de solo unos 6,1–6,9 kPa (5,3 + 2 × 0,4–0,8).';
      else if (t < TM - 0.001) c = '<b>Tras la preoxigenación.</b> Como el nitrógeno de la CRF se ha sustituido por O₂, el depósito supera los 3 L; la SaO₂ se conserva. La producción de CO₂, en cambio, continúa a la misma velocidad. [[K1 s. 39]]';
      else c = '<b>Minuto 5.</b> La SaO₂ sigue en el 100%, pero la PaCO₂ se acerca a 10 kPa. La preoxigenación retrasa la hipoxemia, no evita la acumulación de CO₂. [[K1 s. 39]]';
      if (c !== last) { cap.innerHTML = REF(c); last = c; }
    };
    el.addEventListener('click', (e) => {
      if (e.target.closest('.ref')) return;
      const m = e.target.closest('[data-m]'); if (m) { mod = m.dataset.m; t = RM ? TM : 0; run = false; draw(); return; }
      if (e.target.closest('.play')) { if (t >= TM) t = 0; run = !run && !RM; if (RM) t = TM; draw(); }
    });
    hiz.addEventListener('input', draw);
    sure.addEventListener('input', () => { t = +sure.value; run = false; draw(); });
    draw();
    return ticker(el, (dt) => { if (!run) return; t = Math.min(TM, t + dt * (TM / 12)); if (t >= TM) run = false; draw(); });
  };
  /* ---------- 6. YENİ (okur-sade): CO₂ bütçesi ve üç taşınma biçimi · tarif docs/tasarim/fiz09.md ---------- */
  VIZ.f09_bicim = (el) => {
    const M = (s, c) => `<span class="f09-m" style="--k:${c}">${s}</span>`;
    const OP = (s) => `<span class="f09-op">${s}</span>`;
    const OK = (ust, alt) => `<span class="f09-bc-ok">${ust ? `<small>${ust}</small>` : '<small>&nbsp;</small>'}<b>⇌</b>${alt ? `<em>${alt}</em>` : '<em>&nbsp;</em>'}</span>`;
    const HIZ = [['Consumo basal de O₂', 250, R.o2, '250 mL/min', ''], ['Producción basal de CO₂', 200, R.co2, '200 mL/min', ''], ['Producción de CO₂ en ejercicio intenso', 4000, R.co2, 'hasta 4000 mL/min', ' kesik']];
    const ACIK = {
      coz: 'La cantidad de CO₂ disuelta en el plasma es proporcional a la PCO₂ (ley de Henry); su solubilidad es 20 veces la del O₂. [[K1 s. 37]]',
      karb: 'El CO₂ se une a los grupos amino terminales de la Hb y de otras proteínas; el compuesto que forma con la Hb es la carbaminohemoglobina, no la COHb. [[K1 s. 37]]',
      bik: 'La AC cataliza la formación de H₂CO₃ a partir de CO₂ y agua; casi todo el H₂CO₃ se disocia en H⁺ y HCO₃⁻. La AC abunda en el eritrocito y no existe en el plasma. [[K1 s. 37]]',
    };
    // Plazmada serbest CO₂ noktaları (şematik)
    const NOK = [[34, 82], [82, 82], [130, 82], [178, 82], [58, 112], [106, 112], [154, 112], [202, 112]];
    const sCoz = `<svg class="f09-svg" viewBox="0 0 240 132" aria-hidden="true">
      <defs><marker id="f09-bc-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="var(--c-basic)"/></marker></defs>
      <text x="120" y="16" text-anchor="middle" class="f09-bc-t" style="fill:var(--c-basic)">PCO₂</text>
      <line x1="120" y1="22" x2="120" y2="48" stroke="var(--c-basic)" stroke-width="2.4" marker-end="url(#f09-bc-ar)"/>
      <rect x="12" y="52" width="216" height="76" rx="10" fill="var(--c-basic-soft)" stroke="var(--c-basic)" stroke-width="1.4"/>
      <text x="220" y="66" text-anchor="end" class="f09-bc-k">plasma</text>
      ${NOK.map(([x, y]) => `<g transform="translate(${x},${y})"><circle r="13" fill="var(--paper)" stroke="var(--c-basic)" stroke-width="1.5"/><text y="3.6" text-anchor="middle" class="f09-bc-n">CO₂</text></g>`).join('')}
    </svg>`;
    const sKarb = `<svg class="f09-svg" viewBox="0 0 240 132" aria-hidden="true">
      <defs><marker id="f09-bc-ak" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z" fill="var(--accent)"/></marker></defs>
      <ellipse cx="52" cy="76" rx="42" ry="34" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>
      <text x="52" y="72" text-anchor="middle" class="f09-bc-t" style="fill:var(--accent-ink)">Hb</text>
      <text x="52" y="91" text-anchor="middle" class="f09-bc-k">/ proteína</text>
      <line x1="94" y1="76" x2="106" y2="76" stroke="var(--accent)" stroke-width="1.6"/>
      <text x="108" y="81" class="f09-bc-g">–NH₂</text>
      <g transform="translate(130,30)"><circle r="12" fill="var(--paper)" stroke="var(--c-basic)" stroke-width="1.5"/><text y="3.6" text-anchor="middle" class="f09-bc-n">CO₂</text></g>
      <path d="M142 38 Q170 44 172 62" fill="none" stroke="var(--c-basic)" stroke-width="1.6" stroke-dasharray="3 3"/>
      <line x1="150" y1="76" x2="170" y2="76" stroke="var(--accent)" stroke-width="2.2" marker-end="url(#f09-bc-ak)"/>
      <text x="174" y="81" class="f09-bc-g">–NHCOOH</text>
      <text x="174" y="100" class="f09-bc-k">carbamínico</text>
    </svg>`;
    el.innerHTML = `<div class="f09-bc" role="img" aria-label="Producción y depósito de CO₂ comparados con el O₂ y las tres formas de transporte en la sangre">
      <div class="f09-bc-ust">
        <div class="f09-bc-pan">
          <h4>Velocidad de producción y consumo <span>mL/min, a temperatura y presión estándar</span></h4>
          <div class="f09-bc-hiz">${HIZ.map(([a, v, c, n, k]) => `<div class="f09-bc-hr"><div class="f09-bc-ha">${a}</div><div class="f09-bc-tr"><i class="${k.trim()}" style="--c:${c};width:${((v / 4000) * 100).toFixed(2)}%"></i><b style="--c:${c};left:calc(${((v / 4000) * 100).toFixed(2)}% + 6px)"${v === 4000 ? ' class="ic"' : ''}>${n}</b></div></div>`).join('')}
            <div class="f09-bc-ek">${[0, 1000, 2000, 3000, 4000].map((t) => `<span style="left:${t / 40}%">${t}</span>`).join('')}</div>
          </div>
          <p class="f09-bc-not">La producción de CO₂ es algo menor que el consumo de O₂; en el ejercicio puede aumentar ~20 veces.</p>
        </div>
        <div class="f09-bc-pan">
          <h4>Depósito corporal <span>litros · áreas de las cajas aproximadamente proporcionales</span></h4>
          <div class="f09-bc-depo">
            <div class="f09-bc-kap co2"><b>CO₂ ≈ 120 L</b><span>en todo el cuerpo, en distintas formas</span></div>
            <div class="f09-bc-o2"><i></i><span><b>O₂ solo 1,5 L</b>(Capítulo 8)<br>depósito de CO₂ ≈ 80 veces mayor</span></div>
          </div>
        </div>
      </div>
      <h4 class="f09-bc-alt">Tres formas de transporte en la sangre <span>pulse una banda</span></h4>
      <div class="f09-bc-ser">
        <div class="f09-bc-s" data-k="coz" style="--k:var(--c-basic)" role="button" tabindex="0" aria-pressed="false">
          <div class="f09-bc-cz">${sCoz}</div>
          <div class="f09-bc-et"><h5>1 · CO₂ disuelto</h5><ul><li>Ley de Henry: cantidad disuelta ∝ PCO₂</li><li>Coeficiente de solubilidad 20 veces el del O₂</li><li>Su aporte al transporte total es mucho mayor que el del O₂ disuelto al transporte de O₂</li></ul></div>
        </div>
        <div class="f09-bc-s" data-k="karb" style="--k:var(--accent)" role="button" tabindex="0" aria-pressed="false">
          <div class="f09-bc-cz">${sKarb}</div>
          <div class="f09-bc-et"><h5>2 · Compuestos carbamínicos</h5>
            <p class="f09-bc-tep">Hb–NH₂ + CO₂ → Hb–NHCOOH<small>carbaminohemoglobina</small></p>
            <ul><li>Hb y otras proteínas (grupos amino terminales)</li><li>La desoxi-Hb los forma con más facilidad (Haldane)</li></ul>
            <p class="f09-bc-uy">≠ COHb (carboxihemoglobina: Hb con CO unido)</p></div>
        </div>
        <div class="f09-bc-s" data-k="bik" style="--k:var(--c-clin)" role="button" tabindex="0" aria-pressed="false">
          <div class="f09-bc-cz f09-bc-hk">
            <div class="f09-bc-rbc"><small>citoplasma del eritrocito: AC abundante</small>
              <div class="f09-bc-dk"><span class="f09-bc-g1">${M('CO₂', R.co2)}${OP('+')}${M('H₂O', R.su)}${OK('CA', '')}${M('H₂CO₃', R.h2co3)}</span><span class="f09-bc-g1">${OK('', 'casi todo se disocia')}${M('H⁺', R.h)}${OP('+')}${M('HCO₃⁻', R.hco3)}</span></div>
            </div>
            <div class="f09-bc-pl"><b>plasma: sin AC</b>reacción lenta sin catálisis</div>
          </div>
          <div class="f09-bc-et"><h5>3 · Bicarbonato</h5><ul><li>La AC cataliza la reacción; transcurre en el eritrocito</li><li>Doble flecha: reacción de equilibrio, hacia la derecha en el tejido y hacia la izquierda en el pulmón</li></ul></div>
        </div>
      </div>
    </div>
    <p class="viz-foot">${REF('Esquema; las áreas de las cajas del depósito son aproximadamente proporcionales (120 L : 1,5 L = 80 : 1). Valores [[K1 s. 37]]; sentidos de la ecuación [[K1 s. 37–38]]. Que la reacción sin catálisis en el plasma sea lenta es una Nota del Atlas.')}</p>`;
    const cap = el.closest('.viz') && el.closest('.viz').querySelector(':scope > .viz-cap');
    const ilk = cap ? cap.innerHTML : '';
    const S = [...el.querySelectorAll('.f09-bc-s')];
    let sec = null, ust = null;
    const ciz = () => {
      const a = ust || sec;
      S.forEach((s) => { s.classList.toggle('on', s.dataset.k === a); s.classList.toggle('sol', !!a && s.dataset.k !== a); s.setAttribute('aria-pressed', String(s.dataset.k === sec)); });
      if (cap) cap.innerHTML = a ? REF(ACIK[a]) : ilk;
    };
    const tik = (s) => { sec = sec === s.dataset.k ? null : s.dataset.k; ust = null; ciz(); };
    S.forEach((s) => {
      s.addEventListener('click', (e) => { if (e.target.closest('.ref')) return; tik(s); });
      s.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tik(s); } });
      s.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { ust = s.dataset.k; ciz(); } });
      s.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { ust = null; ciz(); } });
    });
    return () => { if (cap) cap.innerHTML = ilk; };
  };
})();
