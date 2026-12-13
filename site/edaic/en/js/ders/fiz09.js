/* Fizyoloji Bölüm 9 · Karbondioksit taşınması · bileşenler (K1 s. 37–39).
   Modeller şematiktir; sayılar kitaptaki değerlere oturtulmuştur ve bileşen altlarında öyle belirtilir. */
(function () {
  'use strict';
  const { ticker, REF, RM } = window.VIZ_YARDIM;
  const VIZ = window.VIZ;
  const lerp = (a, b, f) => a + (b - a) * f;
  const ease = (f) => (f <= 0 ? 0 : f >= 1 ? 1 : f * f * (3 - 2 * f));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const fmt = (v, d = 1) => v.toFixed(d);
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
        bant: 'Tissue cells · produce CO₂', hb: ['oxyHb', 'deoxyHb'],
        hl: ['bant', 'zar', 'ca', 'ayr', 'deg', 'hb', 'su'],
        ad: ['Start', 'Diffusion', 'Carbonic anhydrase', 'Dissociation', 'Chloride shift', 'H⁺ binds to Hb', 'Net result and water'],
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
          '<b>In the tissue capillaries.</b> The tissues produce CO₂ as a by-product of aerobic metabolism. Hb in the red cell is still oxygenated. [[K1 s. 37]]',
          '<b>Diffusion.</b> CO₂ crosses membranes directly. Some stays dissolved in plasma (the amount is proportional to PCO₂: Henry\'s law); most enters the red cell. At the same time Hb releases O₂ to the tissue and deoxyhaemoglobin forms. [[K1 s. 37–38]]',
          '<b>Carbonic anhydrase.</b> The abundant CA in red cell cytoplasm catalyses the combination of CO₂ and water to form H₂CO₃. There is no CA in plasma. [[K1 s. 37]]',
          '<b>Dissociation.</b> Almost all H₂CO₃ dissociates into H⁺ and HCO₃⁻. These ions cannot cross the membrane freely; if they accumulated, net bicarbonate formation would stop. [[K1 s. 37]]',
          '<b>Chloride shift (Hamburger effect).</b> HCO₃⁻ moves from the red cell into plasma down its electrochemical gradient via a specific Cl⁻/HCO₃⁻ exchanger and joins the blood bicarbonate buffer. Cl⁻ enters in exchange to maintain electrical neutrality. [[K1 s. 37]]',
          '<b>H⁺ binds to Hb.</b> H⁺ binds to the histidine side chains of haemoglobin; intracellular H⁺ stays low and the Bohr shift is facilitated. Deoxyhaemoglobin binds H⁺ better and forms the carbamino compound (Hb–NH₂ + CO₂ → Hb–NHCOOH) more readily. [[K1 s. 37]]',
          '<b>Net result and water.</b> For every CO₂ converted to bicarbonate, one Cl⁻ is added to the red cell, H⁺ is bound, and HCO₃⁻ passes into the extracellular fluid. CO₂ is not osmotically active but Cl⁻ is: some water enters the red cell. The volume of a venous red cell is 3% greater than that of an arterial red cell. [[K1 s. 37–38]]',
        ],
      },
      akciger: {
        bant: 'Alveolus · high PO₂', hb: ['deoxyHb', 'oxyHb'],
        hl: ['bant', 'hb', 'hb', 'deg', 'ayr', 'ca', 'bant'],
        ad: ['Start', 'O₂ binds', 'H⁺ and CO₂ released', 'Reverse chloride shift', 'Carbonic acid forms', 'CA in reverse', 'CO₂ enters the alveolus'],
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
          '<b>In the lung capillaries.</b> Venous blood reaches the alveolar capillaries; PO₂ in the alveolus is high. Partly deoxygenated Hb carries H⁺ and carbamino CO₂. [[K1 s. 38]]',
          '<b>O₂ binds to Hb.</b> As Hb becomes oxygenated, its ability to bind H⁺ and CO₂ decreases: the Haldane effect works in reverse. [[K1 s. 38]]',
          '<b>H⁺ and CO₂ are released.</b> H⁺ is released from Hb; CO₂ is released directly from carbaminohaemoglobin. [[K1 s. 38]]',
          '<b>Reverse chloride shift.</b> The released H⁺ will combine with HCO₃⁻ [[K1 s. 38]]; for this, HCO₃⁻ returns from plasma to the red cell and Cl⁻ leaves in exchange. (Atlas note: the book does not describe this exchange separately; the exchanger works in both directions.)',
          '<b>Carbonic acid forms.</b> H⁺ combines with HCO₃⁻ to form H₂CO₃. [[K1 s. 38]]',
          '<b>Carbonic anhydrase in reverse.</b> CA catalyses the formation of CO₂ and water from H₂CO₃; CO₂ is liberated. [[K1 s. 38]]',
          '<b>CO₂ passes to the alveolus.</b> As the liberated CO₂ diffuses into the alveolus and leaves the blood, the affinity of Hb for O₂ rises (the reverse of the Bohr effect) and O₂ loading is facilitated. [[K1 s. 38]]',
        ],
      },
    };
    const N = 7;
    el.innerHTML = `<div class="viz-head"><div class="seg" role="group" aria-label="Capillary bed"><button type="button" data-m="doku" aria-pressed="true">Tissue capillaries</button><button type="button" data-m="akciger" aria-pressed="false">Lung capillaries</button></div>
        <div class="btn-row"><button type="button" class="btn ghost" data-a="geri" aria-label="Previous step">‹</button><button type="button" class="btn play" data-a="oynat">Pause</button><button type="button" class="btn ghost" data-a="ileri" aria-label="Next step">›</button></div></div>
      <div class="f09-er">
        <svg class="f09-svg" viewBox="0 0 420 400" role="img" aria-label="CO₂ in the red cell: diffusion, carbonic anhydrase, dissociation, chloride shift, binding of H⁺ to Hb">
          <rect class="f09-er-pl" x="0" y="62" width="420" height="338"/>
          <rect class="f09-er-bant" x="0" y="0" width="420" height="58" rx="8"/>
          <text class="f09-er-bl" x="10" y="16"></text>
          <line x1="0" x2="420" y1="60" y2="60" stroke="var(--line)" stroke-width="4"/>
          <g class="f09-er-rbc"><rect x="20" y="86" width="300" height="292" rx="64"/></g>
          <text class="f09-er-ad" x="44" y="112">Red cell</text>
          <text class="f09-er-pa" x="376" y="392" text-anchor="middle">Plasma</text>
          <text class="f09-er-k" x="376" y="108" text-anchor="middle">dissolved</text>
          <g class="f09-er-ca"><text class="f09-er-ok" x="118" y="175" text-anchor="middle">⇌</text><text class="f09-er-cal" x="118" y="152" text-anchor="middle">CA</text></g>
          <g class="f09-er-ayr"><text class="f09-er-ok" x="222" y="175" text-anchor="middle">⇌</text></g>
          <g class="f09-er-deg"><rect x="314" y="212" width="16" height="32" rx="5"/><text class="f09-er-k" x="372" y="205" text-anchor="middle">exchanger</text></g>
          <g class="f09-er-hb">${[[124, 288], [160, 288], [124, 322], [160, 322]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="19"/>`).join('')}</g>
          <text class="f09-er-k" x="70" y="334" text-anchor="middle">histidine</text>
          <text class="f09-er-k" x="216" y="334" text-anchor="middle">carbamino</text>
          <text class="f09-er-hbs" x="142" y="364" text-anchor="middle"></text>
          <text class="f09-er-uc" x="262" y="364" text-anchor="middle">+3% volume</text>
          ${TOK.map(([id, s, r]) => chip('t-' + id, s, r)).join('')}
        </svg>
        <ol class="f09-adim"></ol>
      </div>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot">${REF('Schematic drawing: molecule numbers and positions are representative; the order and content of the steps are from the book [[K1 s. 37–38]]. The reverse chloride shift in the lung is an Atlas note.')}</p>`;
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
      playB.textContent = run ? 'Pause' : s === N - 1 ? 'Replay' : 'Play';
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
      ['Lung', 'O₂ binds'], ['Lung', 'Haldane reversed: H⁺ and CO₂ released'], ['Lung', 'Bohr reversed: O₂ affinity rises'],
      ['Tissue', 'CO₂ and H⁺ produced'], ['Tissue', 'Bohr: extra O₂ released'], ['Tissue', 'Haldane: H⁺ and CO₂ bound'],
    ];
    const CAP = [
      '<b>Lung · O₂ binds.</b> PO₂ in the alveolus is high; O₂ molecules bind to deoxyhaemoglobin. [[K1 s. 38]]',
      '<b>Lung · Haldane effect reversed.</b> The ability of oxygenated Hb to bind H⁺ and CO₂ decreases: H⁺ is released and combines with HCO₃⁻. CA converts the resulting H₂CO₃ to CO₂; CO₂ is also released directly from carbaminohaemoglobin. CO₂ passes into the alveolus. [[K1 s. 38]]',
      '<b>Lung · Bohr effect reversed.</b> As the liberated CO₂ diffuses into the alveolus and leaves the blood, the affinity of Hb for O₂ rises and O₂ loading is facilitated. Hb saturation in arterial blood is about 97%. [[K1 s. 38]] [[K1 s. 30]]',
      '<b>Tissue · CO₂ and H⁺ production.</b> Metabolically active tissues produce CO₂ and H⁺. [[K1 s. 38]]',
      '<b>Tissue · Bohr effect.</b> A rise in PCO₂ and a fall in pH raise P₅₀ (the oxyhaemoglobin dissociation curve shifts to the right): extra O₂ is released to the most active tissues. Saturation in venous blood is about 75%. [[K1 s. 38]] [[K1 s. 30]]',
      '<b>Tissue · Haldane effect.</b> The newly formed deoxyhaemoglobin is better than oxyhaemoglobin at binding H⁺ and carrying CO₂: metabolic waste products are efficiently carried from the tissue to the lung. [[K1 s. 38]]',
    ];
    const SU = [[133, 143], [187, 143], [133, 197], [187, 197]], H4 = SU[3];
    const yH = [232, 176], yC = [234, 214]; // H⁺ ve karbamino CO₂'nin 4. alt birimdeki yeri
    el.innerHTML = `<div class="f09-dg">
        <svg class="f09-svg f09-dg-svg" viewBox="0 0 320 340" role="img" aria-label="Binding of O₂, H⁺ and CO₂ by Hb as blood circulates between the lung and the tissues: Bohr and Haldane effects">
          <text class="f09-dg-yer" x="160" y="22" text-anchor="middle">Lung capillaries · alveolus</text>
          <text class="f09-dg-yer" x="160" y="332" text-anchor="middle">Tissue capillaries · tissues</text>
          <path class="f09-dg-yol" d="M${xl + r} ${yt}H${xr - r}A${r} ${r} 0 0 1 ${xr} ${yt + r}V${yb - r}A${r} ${r} 0 0 1 ${xr - r} ${yb}H${xl + r}A${r} ${r} 0 0 1 ${xl} ${yb - r}V${yt + r}A${r} ${r} 0 0 1 ${xl + r} ${yt}Z"/>
          <path class="f09-dg-art" d="M${xr} ${yt + r + 6}V${yb - r - 6}"/><path class="f09-dg-ven" d="M${xl} ${yb - r - 6}V${yt + r + 6}"/>
          <text class="f09-dg-k" transform="translate(${xr + 22} 170) rotate(90)" text-anchor="middle">arterial blood</text>
          <text class="f09-dg-k" transform="translate(${xl - 14} 170) rotate(-90)" text-anchor="middle">venous blood</text>
          ${DUR.map((d, i) => { const [x, y] = yer(d.u); return `<g class="f09-dg-st" data-i="${i}"><circle cx="${x}" cy="${y}" r="9"/><text x="${x}" y="${y + 4}" text-anchor="middle">${i + 1}</text></g>`; }).join('')}
          <g class="f09-dg-bohr"><rect x="50" y="86" width="220" height="24" rx="12"/><text x="160" y="102" text-anchor="middle"></text></g>
          <g class="f09-dg-hald"><rect x="50" y="230" width="220" height="24" rx="12"/><text x="160" y="246" text-anchor="middle"></text></g>
          ${SU.map(([x, y], i) => `<rect class="f09-dg-su${i === 3 ? ' d4' : ''}" x="${x - 23}" y="${y - 23}" width="46" height="46" rx="10"/><text class="f09-dg-sl" x="${x - 17}" y="${y + 18}">${['α₁', 'β₁', 'α₂', 'β₂'][i]}</text>`).join('')}
          ${SU.slice(0, 3).map(([x, y]) => chip('o2s', 'O₂', R.o2).replace('<g ', `<g transform="translate(${x},${y - 4})" `)).join('')}
          ${chip('t-o2', 'O₂', R.o2)}${chip('t-h', 'H⁺', R.h)}${chip('t-c', 'CO₂', R.co2)}
          <ellipse class="f09-dg-rbc" rx="11" ry="7"/>
        </svg>
        <div class="f09-dg-pan">
          <div class="f09-dg-oku"><span>Blood <b class="kan"></b></span><span>Hb O₂ saturation <b class="so2"></b></span></div>
          <ol class="f09-adim f09-dg-l">${ADIM.map(([y, a], i) => `<li><button type="button" data-i="${i}"><small>${y}</small>${a}</button></li>`).join('')}</ol>
          <div class="btn-row"><button type="button" class="btn play">Pause</button></div>
        </div>
      </div>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot">${REF('Schematic: the Hb in the middle represents the haemoglobin in the circulating red cell. One of its four subunits releasing O₂ roughly illustrates the fall in saturation from about 97% to 75% [[K1 s. 30]]; the H⁺ and CO₂ symbols show direction, not amount. The mechanisms are from the book [[K1 s. 38]].')}</p>`;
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
      bohr.querySelector('text').textContent = durak === 2 ? 'Bohr reversed: O₂ affinity ↑' : durak === 4 ? 'Bohr: P₅₀ ↑, O₂ released' : 'Bohr effect';
      hald.querySelector('text').textContent = durak === 1 ? 'Haldane reversed: H⁺, CO₂ released' : durak === 5 ? 'Haldane: deoxyHb binds H⁺, CO₂' : 'Haldane effect';
      sts.forEach((n, i) => n.classList.toggle('on', i === durak));
      lis.forEach((b, i) => b.classList.toggle('on', i === (durak >= 0 ? durak : p.i)));
      $('.kan').textContent = durak < 0 && p.i === 2 ? 'arterial, going to the tissues' : durak < 0 && p.i === 5 ? 'venous, returning to the lung' : p.i < 3 ? 'in the lung capillaries' : 'in the tissue capillaries';
      $('.so2').textContent = '≈ ' + so2+'\x25';
      playB.textContent = run ? 'Pause' : 'Play';
      const c = durak >= 0 ? CAP[durak] : p.i === 2 ? '<b>Arterial blood goes to the tissues.</b> Hb is largely oxygenated (saturation about 97%). [[K1 s. 30]]' : p.i === 5 ? '<b>Venous blood returns to the lung.</b> Deoxyhaemoglobin carries H⁺ and CO₂. [[K1 s. 38]]' : null;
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
    const B = [['coz', 'Dissolved', R.co2], ['karb', 'Carbamino', 'var(--accent)'], ['bik', 'Bicarbonate', R.hco3]];
    const ART = [5, 5, 90], ILV = [10, 30, 60], TA = 48, TV = 52, DV = TV - TA;
    const mlA = ART.map((p) => (TA * p) / 100), mlI = ILV.map((p) => (DV * p) / 100);
    const BIL = {
      coz: '<b>Dissolved CO₂</b> is the smallest share: about 5% in arterial blood (equal to carbamino), 10% of the additional CO₂ of venous blood. The amount is proportional to PCO₂ (Henry\'s law). [[K1 s. 37–39]]',
      karb: '<b>Carbamino compounds</b> account for about 5% of arterial CO₂ and 30% of the additional CO₂ carried by venous blood: deoxyhaemoglobin forms carbamino compounds more readily (Haldane effect). The absolute amount rises only from about 2.4 to 3.6 mL/100 mL (Atlas note, calculation). [[K1 s. 38–39]]',
      bik: '<b>Bicarbonate</b> is the largest share in both cases: about 90% in arterial blood, 60% of the additional CO₂ of venous blood. [[K1 s. 38–39]]',
    };
    el.innerHTML = `<div class="viz-head"><h3>Share of the forms of CO₂ transport</h3><div class="seg" role="group" aria-label="Unit"><button type="button" data-g="yuzde" aria-pressed="true">Percentage</button><button type="button" data-g="ml" aria-pressed="false">mL/100 mL blood</button></div></div>
      <div class="f09-or"></div>
      <div class="f09-or-lej">${B.map(([k, a, c]) => `<button type="button" data-k="${k}" style="--c:${c}" aria-pressed="false"><i></i>${a}</button>`).join('')}</div>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot">${REF('The percentages are approximate values from the book [[K1 s. 39]]. The mL values are calculated by applying the arterial percentages to the arterial content (48 mL/100 mL) and the percentages of additional CO₂ to the a–v̄ difference (52 − 48 = 4 mL/100 mL); they are rounded and for teaching purposes. The hatched part is the additional CO₂ of venous blood.')}</p>`;
    const kap = el.querySelector('.f09-or'), cap = el.querySelector('.viz-cap');
    let g = 'yuzde', sec = null;
    const satir = (ad, top, parts, alt) => `<div class="f09-or-r"><div class="f09-or-h"><b>${ad}</b><span>${top}</span></div><div class="f09-or-bar">${parts}</div><div class="f09-or-alt">${alt}</div></div>`;
    const ciz = () => {
      el.querySelectorAll('[data-g]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.g === g)));
      el.querySelectorAll('[data-k]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.k === sec)));
      const seg = (k, c, w, ek) => `<span class="f09-or-s${sec && sec !== k ? ' sol' : ''}" data-k="${k}" style="--c:${c};width:${w.toFixed(2)}%">${ek ? `<em style="width:${ek.toFixed(1)}%"></em>` : ''}</span>`;
      if (g === 'yuzde') {
        kap.innerHTML = satir('Arterial blood', 'total CO₂ = 100%', B.map(([k, , c], i) => seg(k, c, ART[i])).join(''), B.map(([, a], i) => `${a} ${ART[i]}%`).join(' · '))
          + satir('Additional CO₂ of venous blood', 'a–v̄ difference = 100%', B.map(([k, , c], i) => seg(k, c, ILV[i])).join(''), B.map(([, a], i) => `${a} ${ILV[i]}%`).join(' · '));
      } else {
        const V = mlA.map((v, i) => v + mlI[i]);
        kap.innerHTML = satir('Arterial blood', `${TA} mL/100 mL`, B.map(([k, , c], i) => seg(k, c, (mlA[i] / TV) * 100)).join(''), B.map(([, a], i) => `${a} ${fmt(mlA[i])}`).join(' · '))
          + satir('Mixed venous blood', `${TV} mL/100 mL`, B.map(([k, , c], i) => seg(k, c, (V[i] / TV) * 100, (mlI[i] / V[i]) * 100)).join(''), B.map(([, a], i) => `${a} ${fmt(V[i])}`).join(' · '));
      }
      const c = sec ? BIL[sec] : g === 'yuzde'
        ? '<b>Compare the two rows.</b> In arterial blood 90% of CO₂ is bicarbonate. In the additional CO₂ carried by venous blood, bicarbonate is again the largest share, but the carbamino share rises from 5% to 30%, i.e. six-fold. [[K1 s. 38–39]] Select a form of CO₂ transport.'
        : '<b>Absolute amounts.</b> Venous blood carries only about 4 mL/100 mL more CO₂ than arterial blood (52 versus 48) [[K1 s. 39]]. Because 30% of this additional part is carbamino, carbamino CO₂ rises from 2.4 to 3.6 mL/100 mL: about 1.5-fold (Atlas note, calculation).';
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
    const KAN = [['a', 'Arterial', 0.97, 'var(--crit)'], ['v', 'Mixed venous', 0.75, 'var(--c-basic)'], ['d', 'Fully deoxygenated', 0, 'var(--c-basic)']];
    const GOR = { tum: { p0: 0, p1: 15, c0: 0, c1: 80, px: [0, 5, 10, 15], cy: [0, 20, 40, 60, 80], min: 0.5 }, fiz: { p0: 4, p1: 8, c0: 40, c1: 60, px: [4, 5, 6, 7, 8], cy: [40, 45, 50, 55, 60], min: 4 } };
    const X0 = 54, X1 = 404, Y0 = 268, Y1 = 18;
    el.innerHTML = `<div class="f09-eg"><div>
        <svg class="f09-svg f09-eg-svg" viewBox="0 0 420 320" role="img" aria-label="CO₂ dissociation curve: blood CO₂ content against PCO₂; arterial, mixed venous and fully deoxygenated blood">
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
          <text class="f09-eg-ax" transform="translate(14 ${(Y0 + Y1) / 2}) rotate(-90)" text-anchor="middle">CO₂ content (mL/100 mL blood)</text>
          <text class="f09-eg-cl f09-eg-cozl" text-anchor="end">dissolved</text>
        </svg>
        <div class="f09-lej"><span><i style="background:var(--crit)"></i>arterial · SO₂ 97%</span><span><i style="background:var(--c-basic)"></i>mixed venous · 75%</span><span><i class="kesik" style="border-color:var(--c-basic)"></i>fully deoxygenated · 0% (model)</span><span><i class="alan"></i>dissolved CO₂</span><span><i class="kesik" style="border-color:var(--accent)"></i>a → v̄ path (over the physiological range)</span></div></div>
        <div class="f09-eg-pan">
          <div class="f09-eg-oku"></div>
          <label class="f09-eg-r"><span>PCO₂</span><input type="range" step="0.1" aria-label="PCO₂ (kPa)"><b class="f09-eg-pv"></b></label>
          <div class="seg" role="group" aria-label="Blood">${KAN.map(([k, a, s]) => `<button type="button" data-kan="${k}" aria-pressed="false">${a} · ${Math.round(s * 100)}%</button>`).join('')}</div>
          <div class="seg" role="group" aria-label="View"><button type="button" data-gor="tum" aria-pressed="true">Whole curve</button><button type="button" data-gor="fiz" aria-pressed="false">Physiological range</button></div>
          <div class="btn-row"><button type="button" class="btn ghost" data-nok="a">Point a</button><button type="button" class="btn ghost" data-nok="v">Point v̄</button></div>
        </div>
      </div>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot">${REF('Schematic model. Dissolved CO₂ = 0.51 mL/100 mL/kPa × PCO₂ (Henry\'s law; Atlas note: the solubility of CO₂ in plasma is about 0.23 mmol/L/kPa). The curve for bound CO₂ (bicarbonate and carbamino compounds) is fitted to pass through the two points in the book: 5.3 kPa → 48 and 6.1 kPa → 52 mL/100 mL [[K1 s. 39]]. The fully deoxygenated curve and the other values are approximate; the source of the saturations is [[K1 s. 30]].')}</p>`;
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
      const lab = gor === 'tum' ? [[5.3, 48, 'a · 5.3 kPa / 48', 9.2, 30], [6.1, 52, 'v̄ · 6.1 kPa / 52', 0.6, 72]] : [[5.3, 48, 'a · 5.3 kPa / 48', 6.5, 42.5], [6.1, 52, 'v̄ · 6.1 kPa / 52', 4.1, 58.4]];
      $('.f09-eg-pt').innerHTML = lab.map(([p, c, t, lx, ly]) => `<line class="f09-eg-kl" x1="${X(p)}" y1="${Y(c)}" x2="${X(lx) + (lx > p ? -4 : 60)}" y2="${Y(ly) + (ly > c ? 4 : -12)}"/><circle cx="${X(p)}" cy="${Y(c)}" r="4.5"/><text x="${X(lx)}" y="${Y(ly)}">${t}</text>`).join('')
        + (gor === 'tum'
          ? `<text class="f09-eg-cl" x="${X(13.6)}" y="${Y(icerik(13.6, 0)) - 8}" text-anchor="end" style="fill:var(--c-basic)">fully deoxygenated</text><text class="f09-eg-cl" x="${X(14.8)}" y="${Y(icerik(7.6, 0.97)) + 16}" text-anchor="end" style="fill:var(--crit)">arterial (oxygenated)</text>`
          : `<text class="f09-eg-cl" x="${X(7.9)}" y="${Y(icerik(7.9, 0.75)) - 8}" text-anchor="end" style="fill:var(--c-basic)">mixed venous</text><text class="f09-eg-cl" x="${X(7.9)}" y="${Y(icerik(7.9, 0.97)) + 18}" text-anchor="end" style="fill:var(--crit)">arterial</text>`);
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
      oku.innerHTML = `<span><b>${fmt(C)}</b> mL/100 mL CO₂ content</span><span><b>${fmt(cz)}</b> dissolved (${fmt((cz / C) * 100)}%)</span><span><b>${fmt(C - cz)}</b> bound (bicarbonate + carbamino)</span>${kan !== 'a' ? `<span><b>+${fmt(C - Ca)}</b> compared with arterial blood at the same PCO₂</span>` : ''}`;
      const yak = (p, k) => Math.abs(P - p) < 0.06 && kan === k;
      let c;
      if (yak(5.3, 'a')) c = '<b>Point a.</b> In arterial blood the typical PCO₂ is 5.3 kPa and CO₂ content 48 mL/100 mL. Only about 5% of this is dissolved. [[K1 s. 39]]';
      else if (yak(6.1, 'v')) c = '<b>Point v̄.</b> In mixed venous blood PCO₂ is 6.1 kPa and CO₂ content 52 mL/100 mL. Because venous blood is more deoxygenated, it lies on the upper curve: the Haldane effect. [[K1 s. 39]]';
      else if (gor === 'fiz') c = '<b>Physiological range.</b> Over this range the curves are almost linear [[K1 s. 39]]. The path from a to v̄ (dashed line) is steeper than either curve: PCO₂ rises as the blood becomes deoxygenated and moves to the upper curve (Atlas note).';
      else if (P > 9) c = `<b>High PCO₂.</b> The content continues to rise and does not reach a plateau; the share of dissolved CO₂ in plasma grows (about ${fmt((CZ * 5.3 / icerik(5.3, S)) * 100)}% at 5.3 kPa, here ${fmt((cz / C) * 100)}%). [[K1 s. 39]]`;
      else if (kan === 'd') c = '<b>Fully deoxygenated blood</b> carries the most CO₂ at the same PCO₂: deoxyhaemoglobin forms carbamino compounds more readily and binds more H⁺. This curve is the limiting case of the model. [[K1 s. 38]]';
      else c = '<b>Note the axes.</b> This curve shows the CO₂ content of blood; the oxyhaemoglobin dissociation curve, in contrast, relates PO₂ to Hb saturation. The upper curve is deoxygenated blood, the lower curve oxygenated blood. [[K1 s. 39]]';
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
    const MOD = { oda: { depo: 1550, ad: 'Room air' }, pre: { depo: 3000, ad: 'After preoxygenation' } };
    el.innerHTML = `<div class="viz-head"><div class="seg" role="group" aria-label="Before apnoea"><button type="button" data-m="oda" aria-pressed="true">Room air</button><button type="button" data-m="pre" aria-pressed="false">After preoxygenation</button></div><button type="button" class="btn play">Start apnoea</button></div>
      <div class="f09-ap">
        <svg class="f09-svg f09-ap-svg" viewBox="0 0 420 250" role="img" aria-label="Rise of PaCO₂ with time in apnoea">
          <rect x="${X0}" y="${Y1}" width="${X1 - X0}" height="${Y0 - Y1}" fill="var(--bg)" stroke="var(--line)"/>
          ${[0, 1, 2, 3, 4, 5].map((t) => `<line class="f09-ap-g" x1="${X(t)}" x2="${X(t)}" y1="${Y1}" y2="${Y0}"/><text class="f09-ap-ax" x="${X(t)}" y="${Y0 + 16}" text-anchor="middle">${t}</text>`).join('')}
          ${[4, 6, 8, 10].map((p) => `<text class="f09-ap-ax" x="${X0 - 6}" y="${Y(p) + 4}" text-anchor="end">${p}</text>`).join('')}
          <line class="f09-ap-10" x1="${X0}" x2="${X1}" y1="${Y(10)}" y2="${Y(10)}"/><text class="f09-ap-10l" x="${X(2.5)}" y="${Y(10) - 6}" text-anchor="middle">10 kPa</text>
          <polygon class="f09-ap-band" points="${X(0)},${Y(PA0)} ${X(5)},${Y(PA0 + 2)} ${X(5)},${Y(PA0 + 4)}"/>
          <text class="f09-ap-bl" x="${X(4.55)}" y="${Y(PA0 + 2.8) + 4}" text-anchor="end">0.4–0.8 kPa/min</text>
          <polyline class="f09-ap-l"/>
          <g class="f09-ap-kit"><circle cx="${X(5)}" cy="${Y(10)}" r="6"/><text x="${X(5) - 10}" y="${Y(10) + 18}" text-anchor="end">book: at 5 min ≈ 10 kPa</text></g>
          <circle class="f09-ap-dot" r="5.5"/>
          <text class="f09-ap-ax" x="${(X0 + X1) / 2}" y="244" text-anchor="middle">apnoea duration (min)</text>
          <text class="f09-ap-yl" x="${X0 + 6}" y="${Y1 + 16}">PaCO₂ (kPa)</text>
        </svg>
        <div class="f09-ap-pan">
          <div class="f09-ap-oku"></div>
          <div class="f09-ap-depo"><span>O₂ store (lung + circulation)</span><span class="trk"><i></i></span><b></b></div>
          <div class="f09-ap-nok"></div>
          <label class="f09-eg-r"><span>Rate</span><input type="range" data-r="hiz" min="0.4" max="0.8" step="0.05" value="0.6" aria-label="Rate of rise of PaCO₂ (kPa/min)"><b class="f09-ap-hv"></b></label>
          <label class="f09-eg-r"><span>Time</span><input type="range" data-r="sure" min="0" max="5" step="0.05" value="0" aria-label="Apnoea duration (min)"><b class="f09-ap-sv"></b></label>
        </div>
      </div>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot">${REF('Linear approximation: PaCO₂ = 5.3 kPa + rate × time; the rate is chosen from the book\'s range of 0.4–0.8 kPa/min. The bar shows the O₂ remaining after subtracting 250 mL per minute from the initial store; for preoxygenation the lower limit in the book (3 L) was used. The course of SaO₂ cannot be calculated by this subtraction (book: the rate of fall is complex), so only the points in the book are shown. [[K1 s. 39]]')}</p>`;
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
      $('.f09-ap-oku').innerHTML = `<span><b>${mmss(t)}</b> apnoea</span><span><b>${fmt(pa)}</b> kPa PaCO₂</span><span><b>${Math.round(250 * t)}</b> mL O₂ consumed</span><span><b>${Math.round(200 * t)}</b> mL CO₂ produced</span>`;
      $('.f09-ap-depo i').style.width = clamp((kalan / 3200) * 100, 0, 100).toFixed(1) + '%';
      $('.f09-ap-depo b').textContent = (pre ? '≥ ' : '≈ ') + Math.round(kalan) + ' mL';
      const n2 = !pre && t >= 2, n5 = pre && t >= TM - 0.001;
      $('.f09-ap-nok').innerHTML = pre
        ? `<span class="${n5 ? 'on' : ''}">Point in the book · 5 min: SaO₂ still 100%; PaCO₂ approaches 10 kPa</span>`
        : `<span class="${n2 ? 'on' : ''}">Point in the book · 2 min: SaO₂ ≈ 70% (PO₂ 5.0 kPa)</span>`;
      el.querySelectorAll('[data-m]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.m === mod)));
      playB.textContent = run ? 'Pause' : t >= TM ? 'Restart' : t > 0 ? 'Resume' : 'Start apnoea';
      let c;
      if (t <= 0.02) c = `<b>${M.ad}: apnoea is about to begin.</b> Basal processes will continue: 250 mL of O₂ is consumed and 200 mL of CO₂ produced per minute. The starting O₂ store is ${pre ? 'above 3 L' : 'about 1550 mL'}. [[K1 s. 39]]`;
      else if (!pre && t < 2) c = '<b>Room air.</b> PO₂ falls; the rate of fall is complex and depends on factors such as Hb concentration and total blood volume. PaCO₂, in contrast, rises relatively slowly at 0.4–0.8 kPa per minute. [[K1 s. 39]]';
      else if (!pre) c = '<b>From 2 minutes on.</b> Typically SaO₂ has fallen to 70% at 2 minutes (PO₂ 5.0 kPa) [[K1 s. 39]]. At the same time PaCO₂, by linear calculation, is only about 6.1–6.9 kPa (5.3 + 2 × 0.4–0.8).';
      else if (t < TM - 0.001) c = '<b>After preoxygenation.</b> Because nitrogen in the FRC has been replaced by O₂, the store is above 3 L; SaO₂ is preserved. CO₂ production, however, continues at the same rate. [[K1 s. 39]]';
      else c = '<b>5 minutes.</b> SaO₂ is still 100%, but PaCO₂ approaches 10 kPa. Preoxygenation delays hypoxaemia; it does not prevent CO₂ accumulation. [[K1 s. 39]]';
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
    const HIZ = [['Basal O₂ consumption', 250, R.o2, '250 mL/min', ''], ['Basal CO₂ production', 200, R.co2, '200 mL/min', ''], ['CO₂ production during vigorous exercise', 4000, R.co2, 'up to 4000 mL/min', ' kesik']];
    const ACIK = {
      coz: 'The amount of CO₂ dissolved in plasma is proportional to PCO₂ (Henry\'s law); its solubility is 20 times that of O₂. [[K1 s. 37]]',
      karb: 'CO₂ binds to terminal amine groups on Hb and other proteins; the compound formed with Hb is carbaminohaemoglobin, not COHb. [[K1 s. 37]]',
      bik: 'CA catalyses the combination of CO₂ and water to form H₂CO₃; almost all H₂CO₃ dissociates into H⁺ and HCO₃⁻. CA is abundant in the red cell and absent from plasma. [[K1 s. 37]]',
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
      <text x="52" y="91" text-anchor="middle" class="f09-bc-k">/ protein</text>
      <line x1="94" y1="76" x2="106" y2="76" stroke="var(--accent)" stroke-width="1.6"/>
      <text x="108" y="81" class="f09-bc-g">–NH₂</text>
      <g transform="translate(130,30)"><circle r="12" fill="var(--paper)" stroke="var(--c-basic)" stroke-width="1.5"/><text y="3.6" text-anchor="middle" class="f09-bc-n">CO₂</text></g>
      <path d="M142 38 Q170 44 172 62" fill="none" stroke="var(--c-basic)" stroke-width="1.6" stroke-dasharray="3 3"/>
      <line x1="150" y1="76" x2="170" y2="76" stroke="var(--accent)" stroke-width="2.2" marker-end="url(#f09-bc-ak)"/>
      <text x="174" y="81" class="f09-bc-g">–NHCOOH</text>
      <text x="174" y="100" class="f09-bc-k">carbamino</text>
    </svg>`;
    el.innerHTML = `<div class="f09-bc" role="img" aria-label="CO₂ production compared with O₂ consumption, body stores of both gases, and the three forms of CO₂ transport in blood">
      <div class="f09-bc-ust">
        <div class="f09-bc-pan">
          <h4>Rate of production and consumption <span>mL/min, at standard temperature and pressure</span></h4>
          <div class="f09-bc-hiz">${HIZ.map(([a, v, c, n, k]) => `<div class="f09-bc-hr"><div class="f09-bc-ha">${a}</div><div class="f09-bc-tr"><i class="${k.trim()}" style="--c:${c};width:${((v / 4000) * 100).toFixed(2)}%"></i><b style="--c:${c};left:calc(${((v / 4000) * 100).toFixed(2)}% + 6px)"${v === 4000 ? ' class="ic"' : ''}>${n}</b></div></div>`).join('')}
            <div class="f09-bc-ek">${[0, 1000, 2000, 3000, 4000].map((t) => `<span style="left:${t / 40}%">${t}</span>`).join('')}</div>
          </div>
          <p class="f09-bc-not">CO₂ production is slightly less than O₂ consumption; in exercise it can increase ~20-fold.</p>
        </div>
        <div class="f09-bc-pan">
          <h4>Store in the body <span>litres · box areas roughly to scale</span></h4>
          <div class="f09-bc-depo">
            <div class="f09-bc-kap co2"><b>CO₂ ≈ 120 L</b><span>throughout the body, in various forms</span></div>
            <div class="f09-bc-o2"><i></i><span><b>O₂ only 1.5 L</b>(Chapter 8)<br>CO₂ store ≈ 80 times as large</span></div>
          </div>
        </div>
      </div>
      <h4 class="f09-bc-alt">Three forms of transport in blood <span>touch a strip</span></h4>
      <div class="f09-bc-ser">
        <div class="f09-bc-s" data-k="coz" style="--k:var(--c-basic)" role="button" tabindex="0" aria-pressed="false">
          <div class="f09-bc-cz">${sCoz}</div>
          <div class="f09-bc-et"><h5>1 · Dissolved CO₂</h5><ul><li>Henry's law: amount dissolved ∝ PCO₂</li><li>Solubility coefficient 20 times that of O₂</li><li>Its contribution to total transport is much greater than that of dissolved O₂ to O₂ transport</li></ul></div>
        </div>
        <div class="f09-bc-s" data-k="karb" style="--k:var(--accent)" role="button" tabindex="0" aria-pressed="false">
          <div class="f09-bc-cz">${sKarb}</div>
          <div class="f09-bc-et"><h5>2 · Carbamino compounds</h5>
            <p class="f09-bc-tep">Hb–NH₂ + CO₂ → Hb–NHCOOH<small>carbaminohaemoglobin</small></p>
            <ul><li>Hb and other proteins (terminal amine groups)</li><li>Formed more readily by deoxy-Hb (Haldane)</li></ul>
            <p class="f09-bc-uy">≠ COHb (carboxyhaemoglobin: Hb with CO bound)</p></div>
        </div>
        <div class="f09-bc-s" data-k="bik" style="--k:var(--c-clin)" role="button" tabindex="0" aria-pressed="false">
          <div class="f09-bc-cz f09-bc-hk">
            <div class="f09-bc-rbc"><small>red cell cytoplasm: abundant CA</small>
              <div class="f09-bc-dk"><span class="f09-bc-g1">${M('CO₂', R.co2)}${OP('+')}${M('H₂O', R.su)}${OK('CA', '')}${M('H₂CO₃', R.h2co3)}</span><span class="f09-bc-g1">${OK('', 'almost all dissociates')}${M('H⁺', R.h)}${OP('+')}${M('HCO₃⁻', R.hco3)}</span></div>
            </div>
            <div class="f09-bc-pl"><b>plasma: no CA</b>uncatalysed reaction is slow</div>
          </div>
          <div class="f09-bc-et"><h5>3 · Bicarbonate</h5><ul><li>CA catalyses the reaction; the reaction proceeds in the red cell</li><li>Double arrow: equilibrium reaction — to the right in the tissues, to the left in the lung</li></ul></div>
        </div>
      </div>
    </div>
    <p class="viz-foot">${REF('Schematic drawing; the areas of the store boxes are roughly to scale (120 L : 1.5 L = 80 : 1). Values are from [[K1 s. 37]]; the directions of the reaction from [[K1 s. 37–38]]. That the uncatalysed reaction in plasma is slow is an Atlas note.')}</p>`;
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
