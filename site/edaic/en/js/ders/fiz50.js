/* Bölüm 50 · Omurilik · bileşenler (tarif: docs/tasarim/fiz50.md; K1 s. 211–220).
   Hepsi şematiktir; sayılar ve eşikler kitaptandır. Renkler yalnız site değişkenleriyle (koyu tema çalışır). */
(function () {
  'use strict';
  const { ticker, REF, RM } = window.VIZ_YARDIM;
  const VIZ = window.VIZ;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, f) => a + (b - a) * f;
  const ease = (f) => f * f * (3 - 2 * f);
  const kapak = (el) => {
    const c = el.closest('.viz').querySelector('.viz-cap'), v = c.innerHTML;
    return { set: (h) => { c.innerHTML = REF(h); }, reset: () => { c.innerHTML = v; } };
  };
  const seg = (ad, secenek, varsayilan) => `<div class="seg" role="group" aria-label="${ad}">${secenek.map(([k, e]) => `<button type="button" data-k="${k}" aria-pressed="${k === varsayilan}">${e}</button>`).join('')}</div>`;
  const segBagla = (kok, f) => {
    const bs = [...kok.querySelectorAll('button')];
    const sec = (k) => bs.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.k === k)));
    kok.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; sec(b.dataset.k); f(b.dataset.k); });
    return sec;
  };
  /* dokunulabilir SVG öğesi: tıklama + Enter/Boşluk */
  const dokun = (kok, sel, f) => {
    kok.addEventListener('click', (e) => { const n = e.target.closest(sel); if (n && kok.contains(n)) f(n, e); });
    kok.addEventListener('keydown', (e) => { if (e.key !== 'Enter' && e.key !== ' ') return; const n = e.target.closest(sel); if (n && kok.contains(n)) { e.preventDefault(); f(n, e); } });
  };
  const PAT = (id, tur, col, bg) => {
    const ic = { diag: `<line x1="0" y1="0" x2="0" y2="6" stroke="${col}" stroke-width="2.4"/>`, cross: `<line x1="0" y1="0" x2="0" y2="6" stroke="${col}" stroke-width="1.8"/><line x1="0" y1="3" x2="6" y2="3" stroke="${col}" stroke-width="1.8"/>`, dots: `<circle cx="3" cy="3" r="1.5" fill="${col}"/>`, hor: `<line x1="0" y1="3" x2="6" y2="3" stroke="${col}" stroke-width="2"/>` }[tur];
    return `<pattern id="${id}" width="6" height="6" patternUnits="userSpaceOnUse"${tur === 'diag' ? ' patternTransform="rotate(45)"' : ''}><rect width="6" height="6" fill="${bg}"/>${ic}</pattern>`;
  };
  const poly = (p, s = 1) => 'M' + p.map((q) => (q[0] * s).toFixed(1) + ',' + q[1].toFixed(1)).join('L') + 'Z';
  const sek = (a1, a2, r1, r2) => {
    const t = [], n = 6;
    for (let i = 0; i <= n; i++) { const a = ((a1 + ((a2 - a1) * i) / n) * Math.PI) / 180; t.push([130 * r2 * Math.cos(a), 100 * r2 * Math.sin(a)]); }
    for (let i = n; i >= 0; i--) { const a = ((a1 + ((a2 - a1) * i) / n) * Math.PI) / 180; t.push([130 * r1 * Math.cos(a), 100 * r1 * Math.sin(a)]); }
    return t;
  };
  /* ortak omurilik kesiti: merkez 0,0; ön aşağıda, arka yukarıda (K1 Şekil 50.1) */
  const TR = {
    gra: { p: [[2, -92], [17, -90], [15, -46], [5, -26], [2, -26]], g: 'c', k: 'dors', ad: 'Gracile' },
    kun: { p: [[18, -90], [46, -84], [40, -62], [28, -42], [17, -44]], g: 'c', k: 'dors', ad: 'Cuneate' },
    lcs: { p: sek(-52, -10, 0.56, 0.86), g: 'i', k: 'kort', ad: 'Lateral corticospinal' },
    psc: { p: sek(-62, -16, 0.89, 0.985), g: 'c', k: 'sereb', ad: 'Posterior spinocerebellar' },
    asc: { p: sek(14, 62, 0.89, 0.985), g: 'c', k: 'sereb', ad: 'Anterior spinocerebellar' },
    lst: { p: sek(2, 34, 0.74, 0.87), g: 'c', k: 'talam', ad: 'Lateral spinothalamic' },
    ast: { p: sek(56, 80, 0.62, 0.88), g: 'c', k: 'talam', ad: 'Anterior spinothalamic' },
    acs: { p: [[3, 64], [18, 66], [17, 93], [3, 96]], g: 'i', k: 'kort', ad: 'Anterior corticospinal' },
  };
  const OUT = 'var(--muted)';
  /* o: {lat, tr:[[id,yön]], att(id,yön) -> öznitelik, gri, griOp, kanal} */
  const kesit = (o = {}) => {
    const { lat = false, tr = [], att = () => '', gri = 'var(--chip)', griOp = 1, kanal = true, zemin = true } = o;
    return `<ellipse cx="0" cy="0" rx="130" ry="100" fill="${zemin ? 'var(--paper)' : 'none'}" stroke="var(--line)" stroke-width="2"/>
      ${tr.map(([id, s]) => `<path d="${poly(TR[id].p, s)}" data-t="${id}" data-s="${s}" ${att(id, s)}/>`).join('')}
      <g opacity="${griOp}">
        <g stroke="${OUT}" stroke-width="1" stroke-linecap="round" fill="none"><path d="M8,-14L50,-70M-8,-14L-50,-70" stroke-width="13.5"/><path d="M12,8L46,38M-12,8L-46,38" stroke-width="31"/>${lat ? '<path d="M30,-6L58,-8M-30,-6L-58,-8" stroke-width="11.5"/>' : ''}<ellipse cx="0" cy="-2" rx="23" ry="19" fill="${OUT}" stroke="none"/></g>
        <g stroke="${gri}" stroke-linecap="round" fill="none"><path d="M8,-14L50,-70M-8,-14L-50,-70" stroke-width="12"/><path d="M12,8L46,38M-12,8L-46,38" stroke-width="29"/>${lat ? '<path d="M30,-6L58,-8M-30,-6L-58,-8" stroke-width="9.5"/>' : ''}<ellipse cx="0" cy="-2" rx="22" ry="18" fill="${gri}" stroke="none"/></g>
      </g>
      <path d="M0,100L0,64" stroke="${OUT}" stroke-width="3" stroke-linecap="round"/><path d="M0,-100L0,-88" stroke="${OUT}" stroke-width="2.4" stroke-linecap="round"/>
      ${kanal ? '<circle cx="0" cy="0" r="5" fill="var(--c-basic-soft)" stroke="var(--c-basic)" stroke-width="1.6"/>' : ''}`;
  };
  const kes = (cx, cy, k, ic, ekstra = '') => `<g transform="translate(${cx},${cy}) scale(${k})"${ekstra}>${ic}</g>`;

  /* ---------- 1 · omurga kanalında omurilik ---------- */
  VIZ.f50_uzun = (el) => {
    const kap = kapak(el);
    const V = [];
    for (let i = 0; i < 7; i++) V.push({ n: 'C' + (i + 1), y: 34 + i * 15, h: 12 });
    for (let i = 0; i < 12; i++) V.push({ n: 'T' + (i + 1), y: 140 + i * 17, h: 14 });
    for (let i = 0; i < 5; i++) V.push({ n: 'L' + (i + 1), y: 344 + i * 21, h: 17 });
    const GR = [['C', 'Cervical', 8, 40, 12.5], ['T', 'Thoracic', 12, 140, 130 / 12], ['L', 'Lumbar', 5, 270, 12.5], ['S', 'Sacral', 5, 322, 7.5], ['Co', 'Coccygeal', 1, 360, 0]];
    const sy = (g, i) => GR[g][3] + i * GR[g][4];
    const TIP = { yet: 366, yeni: 395 };
    const wAt = (y) => { const r = (a, b, c, d) => (y < a ? 0 : y < b ? ease((y - a) / (b - a)) : y < c ? 1 : y < d ? 1 - ease((y - c) / (d - c)) : 0); return 8 + 6 * Math.max(r(66, 84, 134, 150), r(274, 290, 332, 348)); };
    const cordPath = (tip) => {
      const L = [], R = [];
      for (let y = 6; y <= tip; y += 3) { let w = wAt(y); if (y > tip - 26) w *= Math.sqrt(Math.max(0, (tip - y) / 26)); L.push([100 - w / 2, y]); R.push([100 + w / 2, y]); }
      L.push([100, tip]);
      return 'M' + L.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join('L') + 'L' + R.reverse().map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join('L') + 'Z';
    };
    const ticks = GR.map((g, gi) => Array.from({ length: g[2] }, (_, i) => { const y = sy(gi, i), d = gi < 2 ? 0 : gi === 2 ? 6 + i * 3 : gi === 3 ? 22 + i * 4 : 40; return `<line class="f50-tk" data-gr="${gi}" x1="106" y1="${y.toFixed(1)}" x2="122" y2="${(y + d).toFixed(1)}"/>`; }).join('')).join('');
    el.innerHTML = `<div class="f50-uzun"><svg class="f50-svg" viewBox="0 0 360 524" role="img" aria-label="Spinal cord in the vertebral canal: vertebrae, meninges, conus medullaris, cauda equina and filum terminale">
      <line x1="46" y1="28" x2="132" y2="28" stroke="var(--muted)" stroke-dasharray="4 3"/>
      <text x="140" y="31" class="f50-l">foramen magnum · medulla oblongata ↑</text>
      ${V.map((v) => `<rect x="52" y="${v.y}" width="35" height="${v.h}" rx="2.5" fill="var(--paper)" stroke="var(--muted)"/><rect x="113" y="${v.y + 2}" width="9" height="${v.h - 4}" rx="2" fill="var(--paper)" stroke="var(--muted)"/>`).join('')}
      <rect x="52" y="456" width="35" height="40" rx="3" fill="var(--paper)" stroke="var(--muted)"/><rect x="113" y="456" width="9" height="40" rx="2" fill="var(--paper)" stroke="var(--muted)"/><rect x="62" y="499" width="20" height="13" rx="3" fill="var(--paper)" stroke="var(--muted)"/>
      ${[['C1', 34], ['C7', 124], ['T1', 140], ['T6', 225], ['T12', 327], ['L1', 344], ['L2', 365], ['L3', 386], ['L5', 428], ['S2', 474]].map(([t, y]) => `<text x="48" y="${y + 10}" text-anchor="end" class="f50-v">${t}</text>`).join('')}
      <g data-g="menin" tabindex="0" role="button" aria-label="Meninges and CSF" class="f50-hit">
        <path d="M90,24V462Q90,474 100,474Q110,474 110,462V24Z" fill="var(--c-basic-soft)"/>
        <path d="M89,24V462Q89,475 100,475Q111,475 111,462V24" fill="none" stroke="var(--muted)" stroke-width="2.8"/>
        <path d="M92,24V460M108,24V460" stroke="var(--muted)" stroke-dasharray="3 2" fill="none"/></g>
      <g class="f50-ticks">${ticks}</g>
      <g class="f50-cauda"></g>
      <path class="f50-filum" fill="none" stroke="var(--muted)" stroke-width="2"/>
      <path class="f50-cord" fill="var(--chip)" stroke="var(--muted)" stroke-width="1.2" data-g="uc"/>
      <g class="f50-gbr"></g>
      <text x="140" y="108" class="f50-l f50-hit" data-g="C" tabindex="0" role="button">cervical enlargement C4–T1</text>
      <text x="140" y="316" class="f50-l f50-hit" data-g="L" tabindex="0" role="button">lumbar enlargement L2–S3</text>
      <text class="f50-tipl f50-lb f50-hit" x="140" data-g="uc" tabindex="0" role="button"></text>
      <text x="140" y="432" class="f50-l f50-hit" data-g="uc" tabindex="0" role="button">cauda equina</text>
      <text x="140" y="476" class="f50-l" fill="var(--c-basic)">dural sac ≈ S2</text>
      <text x="140" y="508" class="f50-l f50-hit" data-g="uc" tabindex="0" role="button">filum terminale → coccyx</text>
      <g class="f50-hit" data-g="menin" tabindex="0" role="button"><text x="140" y="196" class="f50-l">dura · arachnoid · pia</text><text x="140" y="212" class="f50-l" fill="var(--c-basic)">CSF: subarachnoid space</text></g>
      <text x="140" y="62" class="f50-l">Nerves other than C1 and C2</text><text x="140" y="76" class="f50-l">exit through the intervertebral foramina</text>
    </svg>
    <div class="f50-uside"><div class="seg" role="group" aria-label="Age" style="margin-bottom:12px"><button type="button" data-y="yet" aria-pressed="true">Adult</button><button type="button" data-y="yeni" aria-pressed="false">Neonate</button></div>
      <ul class="f50-tab" aria-label="Segment groups">${GR.map((g, i) => `<li><button type="button" data-g="${g[0]}" aria-pressed="false"><i class="f50-sw f50-sw${i}"></i><span>${g[1]}</span><b>${g[2]}</b></button></li>`).join('')}<li class="f50-top"><button type="button" data-g="S" aria-pressed="false"><span>Total</span><b>31 segments = 31 pairs of spinal nerves</b></button></li></ul></div></div>`;
    const q = (s) => el.querySelector(s);
    const cord = q('.f50-cord'), cauda = q('.f50-cauda'), filum = q('.f50-filum'), tipl = q('.f50-tipl'), gbr = q('.f50-gbr');
    let yas = 'yet', tip = TIP.yet, hedef = TIP.yet, secili = '';
    const ciz = () => {
      cord.setAttribute('d', cordPath(tip));
      let c = '';
      for (let k = 0; k < 9; k++) { const x0 = 98 + k * 0.5, x1 = 93 + k * 1.75; c += `<path d="M${x0},${(tip - 2).toFixed(1)}C${x0},${tip + 40} ${x1},${tip + 60} ${x1},468" fill="none" stroke="var(--muted)" stroke-width="1.1"/>`; }
      cauda.innerHTML = c;
      filum.setAttribute('d', `M100,${tip.toFixed(1)}L100,506`);
      tipl.setAttribute('y', (tip + 4).toFixed(1));
      tipl.textContent = tip > 380 ? 'conus medullaris · neonate: ≈ L3' : 'conus medullaris · adult: L1/2';
    };
    ciz();
    const isaret = () => {
      el.querySelectorAll('.f50-tk').forEach((t) => { const gi = +t.dataset.gr; const on = secili === 'S' || (secili && GR[gi][0] === secili); t.classList.toggle('on', !!on); t.classList.toggle('f50-sol', !!secili && !on); });
      el.querySelectorAll('.f50-tab button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.g === secili)));
      let s = '';
      if (secili && secili !== 'S' && secili !== 'menin' && secili !== 'uc') { const gi = GR.findIndex((g) => g[0] === secili), a = sy(gi, 0) - 4, b = sy(gi, GR[gi][2] - 1) + 4; s = `<path d="M128,${a}V${b}" stroke="var(--accent)" stroke-width="3" fill="none"/><text x="134" y="${((a + b) / 2 + 4).toFixed(1)}" class="f50-lb" fill="var(--accent-ink)">${GR[gi][0] === 'Co' ? 'Co' : GR[gi][0] + '1–' + GR[gi][0] + GR[gi][2]}</text>`; }
      gbr.innerHTML = s;
      el.querySelector('.f50-cord').classList.toggle('on', secili === 'uc');
      el.querySelector('[data-g=menin]').classList.toggle('on', secili === 'menin');
    };
    const METIN = {
      C: '<b>Cervical: 8 segments.</b> One more pair of nerves emerges than there are cervical vertebrae. The cervical enlargement at C4–T1 corresponds to the brachial plexus supplying the upper limb. [[K1 s. 211]]',
      T: '<b>Thoracic: 12 segments.</b> The nerves leave through the intervertebral foramina. [[K1 s. 211]]',
      L: '<b>Lumbar: 5 segments.</b> The lumbar enlargement at L2–S3 corresponds to the lumbar plexus supplying the lower limb. [[K1 s. 211]]',
      S: '<b>5 sacral segments and 1 coccygeal segment.</b> A total of 31 segments give rise to 31 pairs of spinal nerves. [[K1 s. 211]]',
      Co: '<b>5 sacral segments and 1 coccygeal segment.</b> A total of 31 segments give rise to 31 pairs of spinal nerves. [[K1 s. 211]]',
      menin: '<b>Pia, arachnoid, dura.</b> CSF surrounds the cord in the subarachnoid space and extends in the dural sac to ≈ S2. [[K1 s. 211]]',
      uc: '<b>Termination.</b> The conus medullaris is the tapering end of the cord; the cauda equina consists of nerves that descend beyond the end of the cord to their respective foramina; the pia and dura fuse to form the filum terminale, which tethers the cord to the coccyx. [[K1 s. 211]]',
    };
    const sec = (g) => {
      secili = secili === g ? '' : g;
      isaret();
      if (secili) kap.set(METIN[secili]); else kap.reset();
    };
    dokun(el, '[data-g]', (n) => sec(n.dataset.g));
    const yasBtn = el.querySelectorAll('[data-y]');
    yasBtn.forEach((b) => b.addEventListener('click', () => {
      yas = b.dataset.y; hedef = TIP[yas];
      yasBtn.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      if (RM) { tip = hedef; ciz(); }
      if (yas === 'yeni') kap.set('<b>Neonate.</b> The cord ends lower, at about the L3 level. [[K1 s. 211]]'); else { secili = ''; isaret(); kap.reset(); }
    }));
    const dur = ticker(el, (dt) => { if (Math.abs(tip - hedef) < 0.2) return; tip += clamp(hedef - tip, -dt * 48, dt * 48); ciz(); });
    return dur;
  };

  /* ---------- 2 · kesit haritası ---------- */
  VIZ.f50_kesit = (el) => {
    const kap = kapak(el);
    const AL = {
      dors: { n: 1, ad: 'Dorsal columns (gracile, cuneate)', g: 'c', m: '<b>Dorsal columns (gracile medial, cuneate lateral).</b> Proprioception, vibration and two-point discrimination (fine touch). [[K1 s. 211]]' },
      talam: { n: 2, ad: 'Spinothalamic tracts', g: 'c', m: '<b>Spinothalamic tracts.</b> Pain, temperature, crude touch and pressure. [[K1 s. 211]]' },
      sereb: { n: 3, ad: 'Spinocerebellar tracts', g: 'c', m: '<b>Anterior and posterior spinocerebellar tracts.</b> Proprioception from muscles and joints to the cerebellum. [[K1 s. 212]]' },
      kort: { n: 4, ad: 'Corticospinal tracts', g: 'i', m: '<b>Corticospinal (pyramidal) tracts.</b> Upper motor neurone axons synapse in the ventral horn with α-motor neurones (lower motor neurones) that stimulate muscle. [[K1 s. 212]]' },
      gri: { n: 5, ad: 'Grey matter: dorsal and ventral horns, central canal', g: 'g', m: null },
      lat: { n: 6, ad: 'Lateral horn (thoracic only)', g: 'g', m: '<b>Lateral horn.</b> Present only in the thoracic region; corresponds to the preganglionic sympathetic neurones. [[K1 s. 211]]' },
      sulk: { n: 7, ad: 'Sulci', g: 'g', m: '<b>Sulci.</b> A deep anterior median sulcus in front and a shallow posterior median sulcus behind. [[K1 s. 211]]' },
      ekstra: { n: 8, ad: 'Extrapyramidal tracts (location not shown)', g: 'i', m: '<b>Extrapyramidal tracts.</b> Rubro-, tecto-, vestibulo-, olivo- and reticulospinal; they arise from brainstem nuclei and do not pass through the medullary pyramids; their main role is to control posture and muscle tone. [[K1 s. 212]]' },
    };
    const RENK = { dors: 'var(--accent)', talam: 'var(--warn)', sereb: 'var(--accent)', kort: 'var(--c-clin)' };
    const SOFT = { dors: 'var(--accent-soft)', talam: 'var(--warn-soft)', sereb: 'var(--accent-soft)', kort: 'var(--c-clin-soft)' };
    const tr = [['gra', -1], ['kun', -1], ['lst', -1], ['ast', -1], ['psc', -1], ['asc', -1], ['lcs', 1], ['acs', 1]];
    const att = (id) => { const k = TR[id].k; return `class="f50-a" data-a="${k}" tabindex="0" role="button" aria-label="${AL[k].ad}" fill="${SOFT[k]}" stroke="${RENK[k]}" stroke-width="1.6"${k === 'sereb' ? ' stroke-dasharray="4 2"' : ''}`; };
    const rozet = (n, x, y) => `<g class="f50-rz" pointer-events="none"><circle cx="${x}" cy="${y}" r="9" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.2"/><text x="${x}" y="${y + 4}" text-anchor="middle" class="f50-rn">${n}</text></g>`;
    el.innerHTML = `<div class="f50-ks"><div class="f50-ksc">${seg('Show', [['h', 'All'], ['c', 'Ascending'], ['i', 'Descending']], 'h')}</div>
      <svg class="f50-svg" viewBox="0 0 360 306" role="img" aria-label="Spinal cord section: ascending tracts in the left half, descending tracts in the right half">
        <text x="70" y="14" class="f50-lb" fill="var(--accent-ink)" text-anchor="middle">ASCENDING</text><text x="290" y="14" class="f50-lb" fill="var(--c-clin)" text-anchor="middle">DESCENDING</text>
        <text x="180" y="28" class="f50-l" text-anchor="middle">posterior (dorsal)</text><text x="180" y="300" class="f50-l" text-anchor="middle">anterior (ventral)</text>
        ${kes(180, 153, 1, kesit({ lat: true, tr, att }))}
        <g class="f50-alan"><rect class="f50-a" data-a="gri" tabindex="0" role="button" aria-label="Grey matter" x="158" y="132" width="44" height="40" fill="transparent"/>
        <rect class="f50-a" data-a="lat" tabindex="0" role="button" aria-label="Lateral horn" x="108" y="141" width="34" height="18" fill="transparent" stroke="none"/><rect class="f50-a" data-a="lat" tabindex="0" role="button" aria-label="Lateral horn" x="218" y="141" width="34" height="18" fill="transparent"/>
        <rect class="f50-a" data-a="sulk" tabindex="0" role="button" aria-label="Sulci" x="174" y="206" width="12" height="46" fill="transparent"/><rect class="f50-a" data-a="sulk" tabindex="0" role="button" aria-label="Sulci" x="174" y="46" width="12" height="16" fill="transparent"/></g>
        ${rozet(1, 170, 78)}${rozet(2, 100, 174)}${rozet(3, 66, 128)}${rozet(4, 262, 118)}${rozet(5, 148, 190)}${rozet(6, 120, 150)}${rozet(7, 180, 240)}
      </svg>
      <ol class="f50-lej">${Object.entries(AL).map(([k, a]) => `<li><button type="button" data-a="${k}"><i class="f50-rzb">${a.n}</i>${a.ad}</button></li>`).join('')}</ol></div>`;
    let secili = '', grup = 'h';
    const sv = el.querySelector('svg');
    const ciz = () => {
      sv.querySelectorAll('.f50-a').forEach((n) => {
        const k = n.dataset.a, a = AL[k];
        let op = 1;
        if (grup !== 'h' && a.g !== 'g' && a.g !== grup) op = 0.18;
        else if (secili && secili !== k) op = 0.4;
        n.style.opacity = op;
        n.classList.toggle('on', secili === k);
        n.setAttribute('stroke-width', secili === k ? 3.6 : 1.6);
      });
      el.querySelectorAll('.f50-lej button').forEach((b) => { b.classList.toggle('on', b.dataset.a === secili); const a = AL[b.dataset.a]; b.style.opacity = grup !== 'h' && a.g !== 'g' && a.g !== grup ? 0.4 : 1; });
    };
    const sec = (k) => { secili = secili === k && k !== 'gri' ? '' : k; ciz(); if (secili === 'gri' || !secili) kap.reset(); else kap.set(AL[secili].m); };
    dokun(el, '[data-a]', (n) => sec(n.dataset.a));
    segBagla(el.querySelector('.seg'), (k) => { grup = k; ciz(); });
    ciz();
    return () => {};
  };

  /* ---------- 3 · arter alanları ve aortik klemp ---------- */
  VIZ.f50_kan = (el) => {
    const kap = kapak(el);
    const BUL = [
      ['crit', 'Anterior horn α-motor neurones → <b>lower motor neurone</b> paralysis at the level'],
      ['crit', 'Corticospinal tract → <b>upper motor neurone</b> paralysis below the level'],
      ['crit', 'Spinothalamic tract → loss of <b>pain and temperature</b>'],
      ['crit', 'Sacral parasympathetic neurones → <b>bladder and bowel</b> dysfunction'],
      ['ok', 'Dorsal columns → <b>proprioception and vibration preserved</b>'],
    ];
    const venler = [-110, -90, -70, 70, 90, 110].map((a) => { const r = (a * Math.PI) / 180; return `<circle cx="${(130 * 1.07 * Math.cos(r)).toFixed(1)}" cy="${(100 * 1.07 * Math.sin(r)).toFixed(1)}" r="4.2" fill="var(--paper)" stroke="var(--c-basic)" stroke-width="2"/>`; }).join('');
    const kes1 = kesit({ lat: false, zemin: false, griOp: 0.8, att: () => '' });
    el.innerHTML = `<div class="f50-kan" data-pn="k">
      <div class="f50-kc"><button type="button" class="btn" data-kl aria-pressed="false">Clamp the aorta</button><span class="f50-dsg">${seg('View', [['k', 'Cross-section'], ['b', 'Longitudinal']], 'k')}</span></div>
      <div class="f50-kp">
        <svg class="f50-svg" data-p="b" viewBox="0 0 300 320" role="img" aria-label="Longitudinal diagram: anterior spinal artery descending from the vertebral arteries, two posterior spinal arteries, aorta, radicular arteries and the artery of Adamkiewicz">
          <defs>${PAT('f50-kh', 'diag', 'var(--crit)', 'var(--crit-soft)')}</defs>
          <text x="94" y="16" text-anchor="middle" class="f50-l">aorta</text>
          <rect x="86" y="24" width="16" height="282" rx="3" fill="var(--crit-soft)" stroke="var(--crit)" stroke-width="2"/>
          <rect x="215" y="40" width="20" height="266" rx="7" fill="var(--chip)" stroke="var(--muted)"/>
          <rect class="f50-kisk" x="215" y="236" width="20" height="70" rx="5" fill="url(#f50-kh)" opacity="0" stroke="var(--crit)" stroke-width="1.6"/>
          <path d="M193,6C196,30 215,34 225,50M257,6C254,30 235,34 225,50" fill="none" stroke="var(--crit)" stroke-width="2"/>
          <text x="186" y="14" text-anchor="end" class="f50-l">vertebral a.</text>
          <path d="M225,50V304" stroke="var(--crit)" stroke-width="3.4"/>
          <path d="M218,42V304M232,42V304" stroke="var(--crit)" stroke-width="1.3" opacity=".75"/>
          <text x="297" y="116" text-anchor="end" class="f50-l">2 posterior</text><text x="297" y="130" text-anchor="end" class="f50-l">spinal aa.</text><text x="297" y="144" text-anchor="end" class="f50-l">(from PICA)</text>
          ${[96, 146, 196, 288].map((y) => `<path d="M102,${y}C140,${y} 180,${y - 10} 215,${y - 8}" fill="none" stroke="var(--crit)" stroke-width="1.5" opacity=".7"/>`).join('')}
          <path class="f50-adam" d="M102,262C150,262 170,238 215,238" fill="none" stroke="var(--crit)" stroke-width="5" stroke-linecap="round"/>
          <path class="f50-hit" data-ad="1" tabindex="0" role="button" aria-label="Artery of Adamkiewicz" d="M102,262C150,262 170,238 215,238" fill="none" stroke="transparent" stroke-width="22"/>
          <text x="108" y="232" class="f50-lb" fill="var(--crit)">Adamkiewicz</text>
          <text x="118" y="288" class="f50-l">radicular arteries</text>
          <g class="f50-klemp"><rect class="f50-j1" x="52" y="196" width="22" height="9" rx="2" fill="var(--ink)"/><rect class="f50-j2" x="114" y="196" width="22" height="9" rx="2" fill="var(--ink)"/></g>
          <text x="50" y="214" text-anchor="end" class="f50-l f50-kt" opacity="0">clamp</text>
          <path d="M243,50V50" /><g class="f50-lev"><path d="M240,60L246,60M240,224L246,224M240,282L246,282" stroke="var(--muted)"/><path d="M243,224V282" stroke="var(--crit)" stroke-width="2.4"/>
          <text x="250" y="64" class="f50-l">cervical</text><text x="250" y="228" class="f50-l">T8</text><text x="250" y="286" class="f50-l">L1</text></g>
          <g class="f50-dot"></g>
          <text x="150" y="316" class="f50-l" text-anchor="middle">below the cervical level the radicular contribution is essential</text>
        </svg>
        <svg class="f50-svg" data-p="k" viewBox="0 0 300 280" role="img" aria-label="Cross-section: the anterior two thirds is the territory of the anterior spinal artery and the posterior third that of the two posterior spinal arteries; 3+3 spinal veins drain into the epidural venous plexus">
          <defs>${PAT('f50-kh2', 'diag', 'var(--crit)', 'var(--crit-soft)')}<clipPath id="f50-kc-p"><rect x="-140" y="-110" width="280" height="76"/></clipPath><clipPath id="f50-kc-a"><rect x="-140" y="-34" width="280" height="150"/></clipPath></defs>
          <text x="150" y="16" text-anchor="middle" class="f50-l">posterior (dorsal)</text><text x="150" y="276" text-anchor="middle" class="f50-l">anterior (ventral)</text>
          <g transform="translate(150,142) scale(.95)">
            <ellipse rx="139" ry="107" fill="none" stroke="var(--c-basic)" stroke-dasharray="5 4" stroke-width="1.6"/>
            <ellipse rx="130" ry="100" fill="var(--ok-soft)" clip-path="url(#f50-kc-p)"/>
            <ellipse rx="130" ry="100" fill="var(--crit-soft)" clip-path="url(#f50-kc-a)"/>
            <ellipse class="f50-kisk2" rx="130" ry="100" fill="url(#f50-kh2)" clip-path="url(#f50-kc-a)" opacity="0"/>
            <path d="M-122,-34H122" stroke="var(--muted)" stroke-dasharray="3 3" fill="none"/>
            ${kes1}
            ${venler}
            <circle cx="0" cy="74" r="6.5" fill="var(--crit)" stroke="var(--paper)" stroke-width="1.5"/>
            <circle cx="-30" cy="-86" r="5" fill="var(--crit)" stroke="var(--paper)" stroke-width="1.3"/><circle cx="30" cy="-86" r="5" fill="var(--crit)" stroke="var(--paper)" stroke-width="1.3"/>
            <text x="0" y="-60" text-anchor="middle" class="f50-lb" fill="var(--ok)">posterior 1/3</text>
            <text x="-70" y="72" text-anchor="middle" class="f50-lb" fill="var(--crit)">anterior 2/3</text>
          </g>
        </svg>
      </div>
      <ul class="legend"><li><span><i class="f50-sw" style="background:var(--crit)"></i>anterior spinal a.: anterior 2/3</span></li><li><span><i class="f50-sw" style="background:var(--ok)"></i>2 posterior spinal aa.: posterior 1/3</span></li><li><span><i class="f50-sw" style="background:var(--c-basic)"></i>3 anterior + 3 posterior spinal veins → epidural venous plexus</span></li></ul>
      <ul class="f50-bulgu" aria-label="Findings after the clamp">${BUL.map(([r, t]) => `<li class="${r}">${t}</li>`).join('')}</ul></div>`;
    const q = (s) => el.querySelector(s), kok = q('.f50-kan');
    const btn = q('[data-kl]'), lis = [...el.querySelectorAll('.f50-bulgu li')], dg = q('.f50-dot');
    const isk1 = q('.f50-kisk'), isk2 = q('.f50-kisk2'), j1 = q('.f50-j1'), j2 = q('.f50-j2'), kt = q('.f50-kt');
    let kl = false, tt = 0, ph = 0;
    const ASAY = (u) => 50 + u * 254;
    const ciz = () => {
      const jaw = clamp(tt / 0.8, 0, 1), isk = clamp((tt - 0.8) / 0.8, 0, 1), g = 12 * (1 - jaw);
      j1.setAttribute('x', 64 - g); j2.setAttribute('x', 102 + g);
      kt.setAttribute('opacity', jaw > 0.5 ? 1 : 0);
      isk1.setAttribute('opacity', isk); isk2.setAttribute('opacity', isk);
      lis.forEach((li, i) => li.classList.toggle('on', tt > 1.6 + i * 0.28));
      let d = '';
      const dots = [];
      for (let i = 0; i < 7; i++) dots.push([94, 30 + ((ph * 70 + i * 40) % 276)]);
      for (let i = 0; i < 6; i++) dots.push([225, ASAY(((ph * 0.28 + i / 6) % 1))]);
      for (let i = 0; i < 3; i++) { const u = (ph * 0.45 + i / 3) % 1, x = lerp(102, 215, u), y = lerp(262, 238, ease(u)); dots.push([x, y, 'a']); }
      dots.forEach(([x, y, k]) => {
        if (jaw > 0.9 && ((x === 94 && y > 200) || k === 'a' || (x === 225 && y > 236))) return;
        d += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" fill="var(--crit)" stroke="var(--paper)" stroke-width=".8"/>`;
      });
      dg.innerHTML = RM ? '' : d;
    };
    const dar = () => kok.classList.toggle('f50-dar', el.clientWidth < 560);
    const ro = 'ResizeObserver' in window ? new ResizeObserver(dar) : null;
    if (ro) ro.observe(el); dar();
    const sg = segBagla(q('.f50-dsg .seg'), (k) => { kok.dataset.pn = k; });
    const MET = '<b>Clamp: anterior spinal artery syndrome.</b> The artery of Adamkiewicz can be occluded by atherosclerosis, aortic dissection or aortic clamping during aneurysm repair; the anterior two thirds become ischaemic and paraplegia develops. Because the dorsal columns are supplied by the posterior spinal arteries, proprioception and vibration are preserved. [[K1 s. 212–213]]';
    btn.addEventListener('click', () => {
      kl = !kl;
      btn.textContent = kl ? 'Release clamp' : 'Clamp the aorta';
      btn.setAttribute('aria-pressed', String(kl));
      if (RM) { tt = kl ? 3 : 0; ciz(); }
      if (kl) kap.set(MET); else kap.reset();
    });
    dokun(el, '[data-ad]', () => kap.set('<b>Artery of Adamkiewicz.</b> The largest radicular artery supporting the anterior spinal artery; its position varies, most often on the left between T8 and L1, arising from the left posterior intercostal artery (a branch of the aorta). [[K1 s. 212]]'));
    if (RM) ciz();
    const dur = ticker(el, (dt) => {
      ph += dt;
      const hd = kl ? 3 : 0;
      if (tt !== hd) tt = kl ? Math.min(3, tt + dt) : Math.max(0, tt - dt * 5);
      ciz();
    });
    return () => { dur(); if (ro) ro.disconnect(); };
  };

  /* ---------- 4 · sinyali izleyin: DCML ve spinotalamik ---------- */
  VIZ.f50_yol = (el) => {
    const kap = kapak(el);
    const ADIM = {
      dcml: [
        null,
        '<b>2 · First-order neurone.</b> Pseudounipolar; its cell body is in the dorsal root ganglion. It enters through the dorsal root. [[K1 s. 213]]',
        '<b>3 · Ascends on the same side.</b> The first-order neurone is very long: it ascends in the ipsilateral dorsal column; lower body in the medial gracile tract, upper body in the lateral cuneate tract. [[K1 s. 213]]',
        '<b>4 · Synapse and decussation in the medulla.</b> It synapses with the second-order neurone in the gracile (or cuneate) nucleus; the second-order neurone crosses to the opposite side (sensory decussation) and ascends in the medial lemniscus. [[K1 s. 213]]',
        '<b>5 · Thalamus.</b> The second-order neurone synapses with the third-order neurone in the thalamus. [[K1 s. 213]]',
        '<b>6 · Cortex.</b> The third-order neurone reaches the primary somatosensory cortex through the internal capsule: somatotopic organisation (homunculus). [[K1 s. 213]]',
      ],
      stt: [
        null,
        '<b>2 · First-order neurone.</b> Its cell body is in the dorsal root ganglion; it enters through the dorsal root. [[K1 s. 213]]',
        '<b>3 · Lissauer’s tract and dorsal horn.</b> It may ascend or descend 1–2 vertebral levels, then synapses with the second-order neurone in the dorsal horn. [[K1 s. 213]]',
        '<b>4 · Decussation in the cord.</b> The axon of the second-order neurone crosses in front of the central canal, in the anterior commissure, and ascends in the contralateral spinothalamic tract. [[K1 s. 214]]',
        '<b>5 · Thalamus.</b> The second-order neurone synapses with the third-order neurone in the thalamus. [[K1 s. 213]]',
        '<b>6 · Cortex.</b> The third-order neurone reaches the primary somatosensory cortex through the internal capsule: somatotopic organisation (homunculus). [[K1 s. 213]]',
      ],
    };
    const ADIM1 = '<b>1 · Receptor.</b> The stimulus is encoded by repetitive firing of action potentials. Choose a pathway and step through it. [[K1 s. 213]]';
    const CK = { lum: 440, cer: 300 }, K = 0.45;
    const yol = (yl, kay) => {
      const cy = CK[kay], ex = kay === 'lum' ? 0 : 0;
      const alt = kay === 'lum';
      const rec = alt ? [28, 476] : [28, 336], drg = alt ? [96, 450] : [96, 310], ent = [157, cy - 31];
      const A = [rec, [62, rec[1] - 14], drg, [128, cy - 20], ent];
      let B, C, D, syn1, syn2, cross;
      if (yl === 'dcml') {
        const gx = alt ? 176 : 166, nuc = alt ? [168, 214] : [152, 208];
        B = alt ? [ent, [172, cy - 28], [176, cy - 40], [176, 292], [175, 276], [172, 244], nuc] : [ent, [162, cy - 28], [166, 280], [165, 248], nuc];
        C = [nuc, [176, 200], [190, 192], [204, 178]];
        D = [[204, 178], [208, 152], [216, 134]];
        syn1 = nuc; cross = [180, 196];
      } else {
        const dh = [164, cy - 20];
        B = [ent, [156, cy - 42], [162, cy - 38], dh];
        C = [dh, [172, cy - 4], [180, cy + 6], [200, cy + 10], [224, cy + 9]];
        D = alt ? [[224, cy + 9], [226, 390], [225, 311], [222, 262], [214, 216], [212, 180], [216, 134]] : [[224, cy + 9], [222, 262], [214, 216], [212, 180], [216, 134]];
        syn1 = dh; cross = [180, cy + 6];
      }
      const E = [[216, 134], [226, 104], [232, 72], [235, 48]];
      return { segs: [A, B, C, D, E], syn1, cross, drg, rec, ent, cy, alt };
    };
    const uzun = (p) => { let L = 0; for (let i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return L; };
    const kesikYol = (p, f) => {
      const L = uzun(p) * f; let acc = 0; const o = [p[0]];
      for (let i = 1; i < p.length; i++) { const d = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); if (acc + d >= L) { const u = d ? (L - acc) / d : 0; o.push([lerp(p[i - 1][0], p[i][0], u), lerp(p[i - 1][1], p[i][1], u)]); return o; } o.push(p[i]); acc += d; }
      return o;
    };
    const d = (p) => 'M' + p.map((q) => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join('L');
    el.innerHTML = `<div class="f50-yol"><div class="f50-yc">${seg('Pathway', [['dcml', 'DCML'], ['stt', 'Spinothalamic']], 'dcml')}${seg('Origin', [['lum', 'Lower limb'], ['cer', 'Upper limb']], 'lum')}</div>
      <svg class="f50-svg" viewBox="0 0 360 520" role="img" aria-label="Diagram of the brain and spinal cord: the three neurones of the sensory pathway, synapses and sites of decussation"><defs>${PAT('f50-yh', 'dots', 'var(--accent)', 'var(--accent-soft)')}</defs><g class="f50-st"></g><g class="f50-dy"></g></svg>
      <div class="btn-row f50-ys"><button type="button" class="btn ghost" data-g="-1">◀ Back</button><button type="button" class="btn ghost" data-g="1">Next ▶</button><button type="button" class="btn" data-pl>Play</button><span class="f50-sy" aria-live="polite">Step 1/6</span></div></div>`;
    const q = (s) => el.querySelector(s), st = q('.f50-st'), dy = q('.f50-dy'), sy = q('.f50-sy'), pl = q('[data-pl]');
    let yl = 'dcml', kay = 'lum', adim = 1, t = 0, oyn = false, Y = yol(yl, kay);
    const renk = () => (yl === 'dcml' ? 'var(--accent)' : 'var(--warn)');
    const statik = () => {
      const c = renk(), soft = yl === 'dcml' ? 'var(--accent-soft)' : 'var(--warn-soft)';
      const att = (id, s) => {
        if (yl === 'dcml') { const on = (id === 'gra' && kay === 'lum') || (id === 'kun' && kay === 'cer'); return on && s === -1 ? `fill="${soft}" stroke="${c}" stroke-width="2.4"` : (id === 'gra' || id === 'kun') && s === -1 ? 'fill="none" stroke="var(--line)"' : 'fill="none" stroke="none"'; }
        return (id === 'lst' || id === 'ast') && s === 1 ? `fill="${soft}" stroke="${c}" stroke-width="2"` : 'fill="none" stroke="none"';
      };
      const secT = (cy2, on) => `<g opacity="${on ? 1 : 0.5}">${kes(180, cy2, K, kesit({ tr: yl === 'dcml' ? [['gra', -1], ['kun', -1]] : [['lst', 1], ['ast', 1]], att, griOp: 1 }) + (yl === 'stt' ? '<rect x="-14" y="8" width="28" height="12" rx="3" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="3"/>' : ''))}</g>`;
      st.innerHTML = `<path d="M180,8V508" stroke="var(--line)" stroke-dasharray="5 4"/><text x="184" y="506" class="f50-l">midline</text>
        <path d="M70,72Q180,-8 290,72" fill="none" stroke="var(--muted)" stroke-width="9" stroke-linecap="round" opacity=".55"/>
        <circle cx="235" cy="42" r="11" fill="${soft}" stroke="${c}" stroke-width="2"/><text x="235" y="46" text-anchor="middle" class="f50-rn">S1</text>
        <text x="180" y="16" text-anchor="middle" class="f50-l">primary somatosensory cortex</text>
        <g transform="translate(322,28)" opacity=".85"><circle r="5" fill="var(--chip)" stroke="var(--muted)"/><circle cx="-9" cy="11" r="4.5" fill="var(--chip)" stroke="var(--muted)"/><circle cx="9" cy="11" r="4.5" fill="var(--chip)" stroke="var(--muted)"/><circle cy="-1" r="2.4" fill="var(--c-clin)"/></g><text x="322" y="56" text-anchor="middle" class="f50-l">homunculus</text>
        <path d="M144,114L128,58M216,114L232,56" stroke="var(--chip)" stroke-width="9" stroke-linecap="round"/><path d="M144,114L128,58M216,114L232,56" stroke="var(--muted)" stroke-width="1" stroke-linecap="round" opacity=".6"/>
        <text x="246" y="84" class="f50-l">internal capsule</text>
        <ellipse cx="142" cy="130" rx="30" ry="15" fill="var(--chip)" stroke="var(--muted)"/><ellipse cx="218" cy="130" rx="30" ry="15" fill="var(--chip)" stroke="var(--muted)"/><text x="104" y="134" text-anchor="end" class="f50-l">thalamus</text>
        <ellipse cx="180" cy="212" rx="52" ry="30" fill="var(--paper)" stroke="var(--muted)" stroke-width="1.6"/><text x="240" y="216" class="f50-l">medulla oblongata</text>
        <circle cx="168" cy="214" r="4.5" fill="${yl === 'dcml' && kay === 'lum' ? soft : 'var(--chip)'}" stroke="var(--muted)"/><circle cx="192" cy="214" r="4.5" fill="var(--chip)" stroke="var(--muted)"/><circle cx="152" cy="208" r="4.5" fill="${yl === 'dcml' && kay === 'cer' ? soft : 'var(--chip)'}" stroke="var(--muted)"/><circle cx="208" cy="208" r="4.5" fill="var(--chip)" stroke="var(--muted)"/>
        <text x="120" y="208" text-anchor="end" class="f50-l">gracile and</text><text x="120" y="221" text-anchor="end" class="f50-l">cuneate nuclei</text>
        ${secT(300, kay === 'cer' || true)}${secT(440, true)}
        <text x="244" y="296" class="f50-l">cervical</text><text x="244" y="309" class="f50-l">spinal cord</text><text x="244" y="436" class="f50-l">lumbar</text><text x="244" y="449" class="f50-l">spinal cord</text>
        <ellipse cx="${Y.drg[0]}" cy="${Y.drg[1]}" rx="11" ry="7" fill="var(--chip)" stroke="var(--muted)" stroke-width="1.6" transform="rotate(-20 ${Y.drg[0]} ${Y.drg[1]})"/>
        <text x="${Y.drg[0]}" y="${Y.drg[1] - 14}" text-anchor="middle" class="f50-l">DRG</text>
        <circle class="f50-rec" cx="${Y.rec[0]}" cy="${Y.rec[1]}" r="8" fill="var(--paper)" stroke="${c}" stroke-width="2.4"/><text x="${Y.rec[0]}" y="${Y.rec[1] + 24}" text-anchor="middle" class="f50-l">receptor</text>
        ${yl === 'stt' ? `<text x="${Y.ent[0] - 16}" y="${Y.ent[1] - 22}" text-anchor="end" class="f50-l">Lissauer</text>` : ''}`;
    };
    const dinamik = () => {
      const c = renk(), ton = [[4.2, 1], [4.2, 1], [3.6, 0.7], [3.6, 0.7], [3, 0.5]];
      let h = '';
      const stepT = RM ? 1 : clamp(t / 1.5, 0, 1);
      for (let i = 0; i < 5; i++) {
        const sAd = i + 2;
        if (adim < sAd) break;
        const f = adim === sAd ? stepT : 1, p = f >= 1 ? Y.segs[i] : kesikYol(Y.segs[i], f);
        h += `<path d="${d(p)}" fill="none" stroke="${c}" stroke-width="${ton[i][0]}" opacity="${ton[i][1]}" stroke-linecap="round" stroke-linejoin="round"/>`;
        if (adim === sAd && f < 1 && !RM) { const e = p[p.length - 1]; h += `<circle cx="${e[0].toFixed(1)}" cy="${e[1].toFixed(1)}" r="5.5" fill="${c}" stroke="var(--paper)" stroke-width="1.6"/>`; }
      }
      const done = (k) => adim > k || (adim === k && stepT >= 1);
      if (done(3)) h += `<circle cx="${Y.syn1[0]}" cy="${Y.syn1[1]}" r="5.5" fill="var(--paper)" stroke="${c}" stroke-width="2.4"/>`;
      if (done(5)) h += `<circle cx="218" cy="130" r="6" fill="var(--paper)" stroke="${c}" stroke-width="2.4"/>`;
      if (adim >= 4) {
        const cr = Y.cross, lab = yl === 'dcml' ? 'crosses in the medulla' : 'crosses in the cord';
        h += `<circle cx="${cr[0]}" cy="${cr[1]}" r="9" fill="none" stroke="var(--crit)" stroke-width="2"/>`;
        if (yl === 'dcml') h += `<text x="150" y="176" text-anchor="end" class="f50-lb" fill="var(--crit)">${lab}</text><path d="M152,175L172,190" stroke="var(--crit)" fill="none"/>`;
        else h += Y.alt ? `<text x="${cr[0] - 16}" y="${cr[1] + 36}" text-anchor="end" class="f50-lb" fill="var(--crit)">${lab}</text>` : `<text x="180" y="364" text-anchor="middle" class="f50-lb" fill="var(--crit)">${lab}</text>`;
      }
      const nl = (txt, x, y, a) => `<text x="${x}" y="${y}" text-anchor="${a}" class="f50-lb" fill="${c}">${txt}</text>`;
      if (adim >= 2) h += nl('1st-order neurone', Y.rec[0] + 2, Y.rec[1] - 18, 'start');
      if (adim >= 4) h += nl('2nd-order neurone', yl === 'dcml' ? 222 : 232, yl === 'dcml' ? 168 : 360, 'start');
      if (adim >= 6) h += nl('3rd-order neurone', 254, 140, 'start');
      dy.innerHTML = h;
      st.querySelector('.f50-rec').classList.toggle('puls', adim === 1 && !RM);
    };
    const yaz = () => { sy.textContent = 'Step ' + adim + '/6'; if (adim === 1) kap.reset(); else kap.set(ADIM[yl][adim - 1]); };
    const git = (n) => { adim = clamp(n, 1, 6); t = 0; yaz(); dinamik(); if (adim === 6 && oyn) { /* son adım */ } };
    q('.f50-yc').addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      const g = b.parentElement; g.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      if (g.getAttribute('aria-label') === 'Pathway') yl = b.dataset.k; else kay = b.dataset.k;
      Y = yol(yl, kay); oyn = false; pl.textContent = 'Play'; statik(); git(1);
    });
    el.querySelectorAll('[data-g]').forEach((b) => b.addEventListener('click', () => { oyn = false; pl.textContent = 'Play'; git(adim + +b.dataset.g); }));
    pl.addEventListener('click', () => { if (oyn) { oyn = false; pl.textContent = 'Play'; return; } if (adim >= 6) git(1); oyn = true; pl.textContent = 'Pause'; });
    statik(); yaz(); dinamik();
    const dur = ticker(el, (dt) => {
      if (RM) { if (oyn) { oyn = false; pl.textContent = 'Play'; } return; }
      if (adim > 1 && t < 1.8) { t += dt; dinamik(); }
      if (oyn && t >= 1.8) { if (adim < 6) git(adim + 1); else { oyn = false; pl.textContent = 'Restart'; } }
      if (oyn && adim === 1) { t += dt; if (t > 1.2) git(2); }
    });
    return dur;
  };

  /* ---------- 5 · lezyonu seçin ---------- */
  VIZ.f50_ayrisik = (el) => {
    const kap = kapak(el);
    const RG = {
      headR: { t: 'p', d: 'M180,8A22,22 0 0 0 180,52Z' }, headL: { t: 'p', d: 'M180,8A22,22 0 0 1 180,52Z' },
      upR: { x: 140, y: 62, w: 40, h: 88 }, upL: { x: 180, y: 62, w: 40, h: 88 }, lowR: { x: 140, y: 150, w: 40, h: 56 }, lowL: { x: 180, y: 150, w: 40, h: 56 },
      armR: { x: 106, y: 66, w: 29, h: 148, r: 13 }, armL: { x: 225, y: 66, w: 29, h: 148, r: 13 },
      legR: { x: 144, y: 208, w: 34, h: 130, r: 12 }, legL: { x: 182, y: 208, w: 34, h: 130, r: 12 },
    };
    const sh = (id, extra) => { const g = RG[id]; return g.t === 'p' ? `<path d="${g.d}" ${extra}/>` : `<rect x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" rx="${g.r || 5}" ${extra}/>`; };
    const SG = {
      bsl: { ad: 'Brown-Séquard (left)', lvl: 150, mot: ['lowL', 'legL'], dor: ['lowL', 'legL'], agr: ['lowR', 'legR'], oz: [['left', 'crit'], ['left', 'crit'], ['right', 'crit']], c: null },
      bsr: { ad: 'Brown-Séquard (right)', lvl: 150, mot: ['lowR', 'legR'], dor: ['lowR', 'legR'], agr: ['lowL', 'legL'], oz: [['right', 'crit'], ['right', 'crit'], ['left', 'crit']], c: '<b>Brown-Séquard syndrome (right hemisection).</b> Below the lesion there is motor weakness and loss of dorsal column sensations on the right, and loss of pain and temperature on the left. Causes: trauma (e.g. a gunshot wound), multiple sclerosis, or compression by a tumour or an infection such as tuberculosis. [[K1 s. 214]]' },
      sir: { ad: 'Syringomyelia', lvl: 0, mot: [], dor: [], agr: ['upR', 'upL', 'armR', 'armL'], oz: [['preserved', 'ok'], ['preserved', 'ok'], ['both arms and shoulders (cape)', 'crit']], c: '<b>Syringomyelia.</b> The widening central canal first disrupts the spinothalamic axons crossing in the anterior commissure: pain and temperature are lost at the level of the syrinx, often in the upper limbs; two-point discrimination, proprioception and vibration are preserved. [[K1 s. 214–215]]' },
      lat: { ad: 'Lateral medullary (left)', lvl: 0, mot: [], dor: [], agr: ['headL', 'upR', 'lowR', 'armR', 'legR'], oz: [['preserved', 'ok'], ['preserved', 'ok'], ['face: left · body: right', 'crit']], c: '<b>Lateral medullary syndrome (left PICA).</b> The lateral medulla contains the spinothalamic tract carrying signals from the opposite side of the body and the ipsilateral trigeminal nuclei. Pain and temperature sensation are lost on the right side of the body and the left side of the face. [[K1 s. 215]]' },
    };
    const KISA = { bsl: 'BS left', bsr: 'BS right', sir: 'Syrinx', lat: 'Lat. medullary' };
    const lesSvg = (k) => {
      if (k === 'lat') return `<svg class="f50-svg" viewBox="0 0 220 190" role="img" aria-label="Section of the medulla: wedge-shaped left lateral infarct, PICA territory"><defs>${PAT('f50-ah1', 'diag', 'var(--crit)', 'var(--crit-soft)')}</defs>
        <text x="110" y="14" text-anchor="middle" class="f50-l">posterior (dorsal)</text><text x="110" y="184" text-anchor="middle" class="f50-l">anterior (ventral)</text>
        <ellipse cx="110" cy="96" rx="74" ry="58" fill="var(--paper)" stroke="var(--muted)" stroke-width="1.6"/>
        <ellipse cx="110" cy="52" rx="14" ry="7" fill="var(--c-basic-soft)" stroke="var(--c-basic)"/><ellipse cx="92" cy="140" rx="9" ry="16" fill="var(--chip)" stroke="var(--muted)"/><ellipse cx="128" cy="140" rx="9" ry="16" fill="var(--chip)" stroke="var(--muted)"/>
        <ellipse cx="62" cy="108" rx="11" ry="18" fill="var(--chip)" stroke="var(--muted)"/><ellipse cx="158" cy="108" rx="11" ry="18" fill="var(--chip)" stroke="var(--muted)"/>
        <path d="M184,70L148,92L150,120L180,132A70,56 0 0 0 184,70Z" fill="url(#f50-ah1)" stroke="var(--crit)" stroke-width="2"/>
        <text x="206" y="104" text-anchor="end" class="f50-lb" fill="var(--crit)">PICA</text></svg>`;
      if (k === 'sir') return `<svg class="f50-svg" viewBox="0 0 220 190" role="img" aria-label="Cervical section: widened central canal (syrinx) and anterior commissure"><defs>${PAT('f50-ah2', 'diag', 'var(--crit)', 'var(--crit-soft)')}</defs>
        <text x="110" y="14" text-anchor="middle" class="f50-l">posterior (dorsal)</text><text x="110" y="184" text-anchor="middle" class="f50-l">anterior (ventral)</text>
        ${kes(110, 96, 0.72, kesit({ kanal: false }) + '<circle cx="0" cy="-2" r="19" fill="var(--c-basic-soft)" stroke="var(--c-basic)" stroke-width="2"/><rect x="-24" y="12" width="48" height="12" rx="4" fill="var(--crit-soft)" stroke="var(--crit)" stroke-width="2.6"/>')}
        <text x="110" y="146" text-anchor="middle" class="f50-lb" fill="var(--crit)">anterior commissure</text><text x="110" y="90" text-anchor="middle" class="f50-lb" fill="var(--c-basic)">syrinx</text></svg>`;
      const sol = k === 'bsl';
      return `<svg class="f50-svg" viewBox="0 0 220 190" role="img" aria-label="Mid-thoracic section: ${sol ? 'left' : 'right'} hemisection"><defs>${PAT('f50-ah3', 'diag', 'var(--crit)', 'var(--crit-soft)')}<clipPath id="f50-ac"><rect x="${sol ? 0 : -140}" y="-110" width="140" height="220"/></clipPath></defs>
        <text x="110" y="14" text-anchor="middle" class="f50-l">posterior (dorsal)</text><text x="110" y="184" text-anchor="middle" class="f50-l">anterior (ventral)</text>
        <g transform="translate(110,98) scale(.7)"><ellipse rx="130" ry="100" fill="var(--paper)"/><ellipse rx="130" ry="100" fill="url(#f50-ah3)" clip-path="url(#f50-ac)" opacity=".9"/></g>
        ${kes(110, 98, 0.7, kesit({ lat: true, griOp: 0.9, zemin: false }))}
        <text x="${sol ? 200 : 20}" y="102" text-anchor="${sol ? 'end' : 'start'}" class="f50-lb" fill="var(--crit)">${sol ? 'left' : 'right'} half</text></svg>`;
    };
    const LST = ['nystagmus, vertigo (vestibular nuclei)', 'ataxia (inferior cerebellar peduncle)', 'dysphagia, hoarseness (nucleus ambiguus: IX, X)', 'left Horner’s syndrome (sympathetic chain)'];
    el.innerHTML = `<div class="f50-ay"><div class="f50-ac">${seg('Lesion', Object.keys(SG).map((k) => [k, `<span class="f50-u">${SG[k].ad}</span><span class="f50-k">${KISA[k]}</span>`]), 'bsl')}${seg('Show', [['m', 'Motor'], ['d', 'Dorsal column sensations'], ['a', 'Pain and temperature'], ['h', 'All']], 'h')}</div>
      <div class="f50-ag"><div class="f50-al"></div>
      <svg class="f50-svg f50-bod" viewBox="0 0 360 350" role="img" aria-label="Body silhouette from the front: areas of loss">
        <defs>${PAT('f50-pm', 'cross', 'var(--c-clin)', 'none')}${PAT('f50-pd', 'dots', 'var(--accent)', 'none')}${PAT('f50-pa', 'hor', 'var(--warn)', 'none')}</defs>
        <text x="8" y="22" class="f50-lb">← patient’s right</text><text x="352" y="22" text-anchor="end" class="f50-lb">patient’s left →</text>
        <g class="f50-base">${Object.keys(RG).map((id) => sh(id, 'fill="var(--chip)" stroke="var(--muted)" stroke-width="1.2"')).join('')}</g>
        <g class="f50-ov"></g><g class="f50-lv"></g></svg></div>
      <dl class="f50-oz"><div><dt>Motor</dt><dd></dd></div><div><dt>Two-point discrimination · proprioception · vibration</dt><dd></dd></div><div><dt>Pain · temperature</dt><dd></dd></div></dl>
      <ul class="f50-lat" hidden>${LST.map((t) => `<li>${t}</li>`).join('')}</ul>
      <ul class="legend"><li><span><i class="f50-sw f50-swm"></i>motor loss</span></li><li><span><i class="f50-sw f50-swd"></i>dorsal column sensory loss</span></li><li><span><i class="f50-sw f50-swa"></i>loss of pain and temperature</span></li></ul></div>`;
    const q = (s) => el.querySelector(s);
    let sc = 'bsl', gs = 'h';
    const ciz = () => {
      const C = SG[sc];
      q('.f50-al').innerHTML = lesSvg(sc);
      let o = '';
      const dr = (ids, pat, tip) => { if (gs === 'h' || gs === tip) ids.forEach((id) => { o += sh(id, `fill="url(#${pat})" stroke="none"`); }); };
      dr(C.mot, 'f50-pm', 'm'); dr(C.dor, 'f50-pd', 'd'); dr(C.agr, 'f50-pa', 'a');
      const kay = new Set([...C.mot, ...C.dor, ...C.agr]);
      q('.f50-ov').innerHTML = o;
      q('.f50-lv').innerHTML = C.lvl ? `<path d="M96,${C.lvl}H264" stroke="var(--crit)" stroke-dasharray="5 3" stroke-width="2"/><text x="${sc === 'bsl' || sc === 'bsr' ? 270 : 270}" y="${C.lvl + 4}" class="f50-lb" fill="var(--crit)">T10</text>` : sc === 'sir' ? '<path d="M96,66H264M96,128H264" stroke="var(--crit)" stroke-dasharray="5 3" stroke-width="1.6"/><text x="268" y="100" class="f50-lb" fill="var(--crit)">syrinx</text><text x="268" y="113" class="f50-lb" fill="var(--crit)">level</text>' : '';
      q('.f50-oz').querySelectorAll('dd').forEach((dd, i) => { const [t, r] = C.oz[i]; dd.innerHTML = `<span class="tag ${r}">${t}</span>`; });
      q('.f50-lat').hidden = sc !== 'lat';
      el.querySelectorAll('.f50-ag').forEach(() => {});
    };
    el.querySelectorAll('.f50-ac .seg').forEach((g, gi) => segBagla(g, (k) => {
      if (gi === 0) { sc = k; ciz(); const c = SG[k].c; if (c) kap.set(c); else kap.reset(); } else { gs = k; ciz(); }
    }));
    el.querySelector('.f50-ac .seg').querySelectorAll('button').forEach((b) => { b.dataset.full = b.textContent; });
    ciz();
    return () => {};
  };

  /* ---------- 6 · korteksten kasa ---------- */
  VIZ.f50_motor = (el) => {
    const kap = kapak(el);
    const CAP = [
      null,
      '<b>2 · Internal capsule.</b> The upper motor neurones pass through the posterior limb of the internal capsule. [[K1 s. 215]]',
      '<b>3 · Pons.</b> A large proportion of the fibres synapse in the pontine nuclei in the ventral part of the pons; the postsynaptic fibres pass backwards to the cerebellum through the middle cerebellar peduncle. [[K1 s. 215–216]]',
      '<b>4 · Medullary pyramids: 90% cross.</b> Of the remaining fibres, 90% cross to the opposite side and descend in the lateral corticospinal tract; 10% stay on the same side in the anterior corticospinal tract. [[K1 s. 216]]',
      '<b>5 · Spinal cord.</b> Most anterior corticospinal fibres cross in the anterior commissure before synapsing. At the target level the upper motor neurone synapses with the lower motor neurone in the ventral horn. [[K1 s. 216]]',
      '<b>6 · Lower motor neurone.</b> The axon of the α-motor neurone leaves the anterior horn in a spinal nerve, passes through the intervertebral foramen and continues in a peripheral nerve to stimulate contraction of extrafusal fibres; the γ-motor neurone stimulates the intrafusal fibres (muscle spindles) responsible for proprioception. [[K1 s. 216]]',
    ];
    const OF = (i) => (i - 4.5) * 1.1;
    const line = (pts, off, extra = '') => `<path d="M${pts.map((p) => (p[0] + off).toFixed(1) + ',' + p[1]).join('L')}" fill="none" stroke="var(--c-clin)" stroke-width="1.5" stroke-linecap="round" ${extra}/>`;
    const bundle = (pts, idx, k = 1, extra = '') => idx.map((i) => line(pts, OF(i) * k, extra)).join('');
    const all = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
    const cross = (k = 1) => all.slice(0, 9).map((i) => { const o = OF(i) * k; return `<path d="M${192 + o},250V282C${192 + o},312 ${168 + o},304 ${168 + o},336" fill="none" stroke="var(--c-clin)" stroke-width="1.5" stroke-linecap="round"/>`; }).join('') + line([[192, 250], [192, 336]], OF(9) * k);
    const S = {
      1: `<path d="M196,76Q256,-8 320,76" fill="none" stroke="var(--muted)" stroke-width="10" stroke-linecap="round" opacity=".55"/><circle cx="256" cy="35" r="10" fill="var(--c-clin-soft)" stroke="var(--c-clin)" stroke-width="2.4"/>${bundle([[256, 50], [246, 84]], all)}`,
      2: `<path d="M246,84L196,150" stroke="var(--chip)" stroke-width="13" stroke-linecap="round"/>${bundle([[246, 84], [222, 118], [196, 150]], all)}`,
      3: `<circle cx="180" cy="195" r="42" fill="var(--paper)" stroke="var(--muted)" stroke-width="1.6"/><path d="M226,172A34,34 0 0 1 226,238Z" fill="var(--chip)" stroke="var(--muted)"/>${bundle([[196, 150], [184, 172], [180, 195]], all)}${bundle([[180, 195], [180, 238]], [4, 5, 6, 7, 8, 9], 1)}<circle cx="184" cy="196" r="6" fill="var(--c-clin-soft)" stroke="var(--c-clin)" stroke-width="1.6"/><path d="M190,198C206,200 214,204 232,206" stroke="var(--c-clin)" stroke-dasharray="3 2" fill="none" stroke-width="1.6"/>`,
      4: `<path d="M150,246H210L206,336H154Z" fill="var(--paper)" stroke="var(--muted)" stroke-width="1.6" stroke-linejoin="round"/><ellipse cx="168" cy="292" rx="10" ry="36" fill="var(--chip)" stroke="var(--muted)" opacity=".7"/><ellipse cx="192" cy="292" rx="10" ry="36" fill="var(--chip)" stroke="var(--muted)" opacity=".7"/>${cross()}`,
      5: `${kes(180, 420, 0.5, kesit({ lat: false, tr: [['lcs', -1], ['acs', 1]], att: (id) => `fill="var(--c-clin-soft)" stroke="var(--c-clin)" stroke-width="2"` }))}${bundle([[168, 336], [142, 402], [150, 432]], all.slice(0, 9), 0.5)}${line([[192, 336], [186, 376], [186, 440], [182, 430]], 0)}<path d="M186,440C182,428 170,426 160,434" fill="none" stroke="var(--c-clin)" stroke-width="1.5"/><circle cx="153" cy="437" r="4.6" fill="var(--paper)" stroke="var(--ok)" stroke-width="2"/>`,
      6: `<path d="M155,439C140,444 126,450 98,458L90,500L100,536" fill="none" stroke="var(--ok)" stroke-width="3.4" stroke-linecap="round"/><path d="M155,441C146,452 140,500 132,548" fill="none" stroke="var(--ok)" stroke-width="1.4"/>
        <rect x="70" y="448" width="22" height="9" rx="2" fill="var(--chip)" stroke="var(--muted)"/><rect x="70" y="462" width="22" height="9" rx="2" fill="var(--chip)" stroke="var(--muted)"/>
        <ellipse class="f50-ms" cx="100" cy="562" rx="64" ry="23" fill="var(--paper)" stroke="var(--ok)" stroke-width="1.8"/>${[-30, -14, 2, 18, 34].map((x) => `<path d="M${100 + x - 18},562H${100 + x + 18}" stroke="var(--ok)" stroke-width="1" opacity=".5"/>`).join('')}<ellipse cx="132" cy="562" rx="15" ry="5" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="1.6"/>`,
    };
    const LB = {
      1: `<text x="12" y="26" class="f50-lb" fill="var(--c-clin)">motor cortex (precentral gyrus)</text><text x="12" y="40" class="f50-l">final common output of the brain</text>`,
      2: `<text x="238" y="112" class="f50-l">internal capsule</text><text x="238" y="125" class="f50-l">(posterior limb)</text>`,
      3: `<text x="94" y="188" text-anchor="end" class="f50-l">pontine</text><text x="94" y="201" text-anchor="end" class="f50-l">nuclei</text><text x="352" y="150" text-anchor="end" class="f50-l">middle cerebellar</text><text x="352" y="163" text-anchor="end" class="f50-l">peduncle</text><text x="250" y="254" text-anchor="middle" class="f50-l">cerebellum</text>`,
      4: `<text x="224" y="276" class="f50-l">medullary pyramids</text><text x="140" y="326" text-anchor="end" class="f50-big" fill="var(--c-clin)">90%</text><text x="140" y="340" text-anchor="end" class="f50-l">crossing</text><text x="222" y="326" class="f50-big" fill="var(--c-clin)">10%</text><text x="222" y="340" class="f50-l">same side</text><text x="136" y="262" text-anchor="end" class="f50-l">remaining fibres</text><text x="136" y="275" text-anchor="end" class="f50-l">= 10 lines</text>`,
      5: `<text x="10" y="366" class="f50-l">lateral corticospinal</text><text x="10" y="379" class="f50-l">(90%)</text><text x="214" y="366" class="f50-l">anterior corticospinal</text><text x="214" y="379" class="f50-l">(10%)</text><text x="252" y="426" class="f50-l">anterior commissure</text><text x="252" y="439" class="f50-l">crossing over</text><text x="252" y="466" class="f50-l">cervical spinal cord</text><text x="170" y="480" text-anchor="middle" class="f50-lb" fill="var(--ok)">ventral horn: UMN → LMN</text>`,
      6: `<text x="64" y="436" text-anchor="end" class="f50-l">intervertebral</text><text x="64" y="449" text-anchor="end" class="f50-l">foramen</text><text x="106" y="506" class="f50-lb" fill="var(--ok)">α-motor neurone</text><text x="146" y="520" class="f50-lb" fill="var(--ok)">γ-motor neurone</text><text x="110" y="518" text-anchor="end" class="f50-l">peripheral nerve</text><text x="170" y="596" text-anchor="middle" class="f50-l">skeletal muscle · muscle spindle (intrafusal)</text>`,
    };
    const YOL = { 1: [[256, 50], [246, 84]], 2: [[246, 84], [222, 118], [196, 150]], 3: [[196, 150], [182, 180], [180, 238]], 4: [[192, 250], [192, 290], [168, 336]], 5: [[168, 336], [142, 402], [150, 436]], 6: [[155, 439], [126, 450], [92, 466], [90, 500], [100, 536]] };
    el.innerHTML = `<div class="f50-mo"><svg class="f50-svg" viewBox="0 0 360 604" role="img" aria-label="Corticospinal pathway: motor cortex, internal capsule, pons, medullary pyramids, spinal cord, lower motor neurone and skeletal muscle"><g class="f50-mg"></g><g class="f50-mdot"></g></svg>
      <div class="btn-row f50-ys"><button type="button" class="btn ghost" data-g="-1">◀ Back</button><button type="button" class="btn ghost" data-g="1">Next ▶</button><button type="button" class="btn" data-pl>Play</button><span class="f50-sy" aria-live="polite">Step 1/6</span></div></div>`;
    const q = (s) => el.querySelector(s), mg = q('.f50-mg'), md = q('.f50-mdot'), sy = q('.f50-sy'), pl = q('[data-pl]');
    let adim = 1, t = 0, oyn = false, ph = 0;
    const ciz = () => {
      let h = '';
      for (let k = 1; k <= 6; k++) {
        const op = k === adim ? 1 : 0.32;
        h += `<g opacity="${op}">${S[k]}</g>`;
        if (k <= adim) h += `<g opacity="${k === adim ? 1 : 0.55}">${LB[k]}</g>`;
      }
      mg.innerHTML = h;
      mg.querySelectorAll('.f50-ms').forEach((m) => { m.dataset.k = 1; });
    };
    const uz = (p) => { const L = []; let a = 0; for (let i = 1; i < p.length; i++) { const d = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); L.push(d); a += d; } return [L, a]; };
    const nokta = (p, f) => { const [L, a] = uz(p); let r = f * a; for (let i = 0; i < L.length; i++) { if (r <= L[i]) { const u = r / L[i]; return [lerp(p[i][0], p[i + 1][0], u), lerp(p[i][1], p[i + 1][1], u)]; } r -= L[i]; } return p[p.length - 1]; };
    const yaz = () => { sy.textContent = 'Step ' + adim + '/6'; if (adim === 1) kap.reset(); else kap.set(CAP[adim - 1]); ciz(); };
    const git = (n) => { adim = clamp(n, 1, 6); t = 0; yaz(); };
    el.querySelectorAll('[data-g]').forEach((b) => b.addEventListener('click', () => { oyn = false; pl.textContent = 'Play'; git(adim + +b.dataset.g); }));
    pl.addEventListener('click', () => { if (oyn) { oyn = false; pl.textContent = 'Play'; return; } if (adim >= 6) git(1); oyn = true; pl.textContent = 'Pause'; });
    yaz();
    const dur = ticker(el, (dt) => {
      if (RM) { md.innerHTML = ''; if (oyn) { oyn = false; pl.textContent = 'Play'; } return; }
      t += dt; ph += dt;
      const f = (ph % 1.6) / 1.6, p = nokta(YOL[adim], f);
      md.innerHTML = `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="5" fill="var(--c-clin)" stroke="var(--paper)" stroke-width="1.5"/>`;
      if (adim === 6) { const ms = mg.querySelector('.f50-ms'); if (ms) ms.setAttribute('rx', (64 - 8 * (0.5 + 0.5 * Math.sin(ph * 5))).toFixed(1)); }
      if (oyn && t >= 2) { if (adim < 6) git(adim + 1); else { oyn = false; pl.textContent = 'Restart'; } }
    });
    return dur;
  };

  /* ---------- 7 · üç kolon ve tamlık ---------- */
  VIZ.f50_sinif = (el) => {
    const kap = kapak(el);
    const KOL = { on: { ad: 'anterior column', x: 36, w: 44, c: 'var(--c-basic)', s: 'var(--c-basic-soft)' }, orta: { ad: 'middle column', x: 80, w: 44, c: 'var(--accent)', s: 'var(--accent-soft)' }, arka: { ad: 'posterior column', x: 160, w: 140, c: 'var(--c-clin)', s: 'var(--c-clin-soft)' } };
    const omur = (y0) => `<rect x="40" y="${y0}" width="80" height="76" rx="9" fill="var(--paper)" stroke="var(--muted)" stroke-width="1.6"/><path d="M120,${y0 + 26}H160V${y0 + 50}H120Z" fill="var(--paper)" stroke="var(--muted)"/><path d="M160,${y0}H230L240,${y0 + 14}V${y0 + 50}H160Z" fill="var(--paper)" stroke="var(--muted)" stroke-width="1.6" stroke-linejoin="round"/><path d="M240,${y0 + 18}L296,${y0 + 30}V${y0 + 44}L240,${y0 + 38}Z" fill="var(--paper)" stroke="var(--muted)" stroke-width="1.6" stroke-linejoin="round"/>`;
    const SP = [];
    for (let i = 0; i < 24; i++) SP.push(i);
    const bolge = (i) => (i < 7 ? 'C' : i < 19 ? 'T' : 'L');
    el.innerHTML = `<div class="f50-si"><div class="f50-sc">${seg('Completeness', [['tam', 'Complete'], ['eks', 'Incomplete']], 'tam')}</div>
      <div class="f50-sg"><div class="f50-sa"><svg class="f50-svg" viewBox="0 0 340 304" role="img" aria-label="Lateral view of two vertebrae: anterior, middle and posterior columns">
        <rect x="124" y="8" width="32" height="288" rx="6" fill="var(--chip)" stroke="var(--muted)"/>
        <g class="f50-kl">${Object.entries(KOL).map(([k, v]) => `<rect class="f50-kb" data-c="${k}" tabindex="0" role="button" aria-pressed="false" aria-label="${v.ad}" x="${v.x}" y="8" width="${v.w}" height="288" rx="8" fill="${v.s}" fill-opacity=".55" stroke="${v.c}" stroke-width="1.6" stroke-dasharray="5 3"/>`).join('')}</g>
        ${omur(20)}<rect x="40" y="100" width="80" height="24" rx="6" fill="var(--chip)" stroke="var(--muted)"/>${omur(124)}
        <g class="f50-kr"></g>
        <text x="40" y="14" class="f50-l">anterior</text><text x="300" y="14" text-anchor="end" class="f50-l">posterior</text>
        <text x="58" y="302" text-anchor="middle" class="f50-lb" fill="var(--c-basic)">anterior</text><text x="102" y="302" text-anchor="middle" class="f50-lb" fill="var(--accent-ink)">middle</text><text x="230" y="302" text-anchor="middle" class="f50-lb" fill="var(--c-clin)">posterior column</text>
        <text x="140" y="92" text-anchor="middle" class="f50-l">spinal cord</text></svg>
        <div class="f50-rozet" aria-live="polite"></div></div>
      <div class="f50-sb"><svg class="f50-svg" viewBox="0 0 360 304" role="img" aria-label="Frequency of injury along the spine and completeness: below the level in complete or incomplete injury">
        <defs>${PAT('f50-th', 'diag', 'var(--crit)', 'var(--crit-soft)')}${PAT('f50-te', 'hor', 'var(--crit)', 'var(--crit-soft)')}</defs>
        ${SP.map((i) => `<rect x="${52}" y="${(10 + i * 11.4).toFixed(1)}" width="26" height="9" rx="2" fill="var(--paper)" stroke="var(--muted)"/>`).join('')}
        <rect x="34" y="10" width="12" height="${(19 * 11.4 - 2.4).toFixed(1)}" rx="3" fill="var(--warn)"/><rect x="40" y="${(10 + 19 * 11.4).toFixed(1)}" width="6" height="${(5 * 11.4 - 2.4).toFixed(1)}" rx="2" fill="var(--warn)" opacity=".5"/>
        <text x="86" y="26" class="f50-lb" fill="var(--warn)">cervical</text><text x="86" y="39" class="f50-l">highly mobile</text><text x="86" y="51" class="f50-l">→ prone to</text><text x="86" y="63" class="f50-l">unstable fractures</text><text x="86" y="82" class="f50-l">most room in the canal</text>
        <text x="86" y="140" class="f50-lb" fill="var(--warn)">thoracic</text><text x="86" y="153" class="f50-l">most injuries</text><text x="86" y="170" class="f50-l">(cervical + thoracic)</text>
        <text x="86" y="250" class="f50-lb" fill="var(--muted)">lumbar</text><text x="86" y="263" class="f50-l">far fewer injuries</text>
        <g class="f50-tm"></g></svg></div></div></div>`;
    const q = (s) => el.querySelector(s);
    let sel = new Set(['on']), tam = 'tam';
    const gv = () => {
      const bt = q('.f50-sb svg .f50-tm'), eks = tam === 'eks';
      const bx = (x, y, w, h, r, f, ex = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${ex}/>`;
      bt.innerHTML = `<g transform="translate(270,6)">
        <circle cx="0" cy="18" r="14" fill="var(--chip)" stroke="var(--muted)"/>${bx(-20, 36, 40, 90, 8, 'var(--chip)', 'stroke="var(--muted)"')}${bx(-38, 38, 15, 84, 7, 'var(--chip)', 'stroke="var(--muted)"')}${bx(23, 38, 15, 84, 7, 'var(--chip)', 'stroke="var(--muted)"')}${bx(-19, 124, 17, 96, 8, 'var(--chip)', 'stroke="var(--muted)"')}${bx(2, 124, 17, 96, 8, 'var(--chip)', 'stroke="var(--muted)"')}
        <g fill="url(#${eks ? 'f50-te' : 'f50-th'})" opacity="${eks ? 0.9 : 1}">${bx(-20, 64, 40, 62, 6, 'inherit')}${bx(-38, 64, 15, 58, 6, 'inherit')}${bx(23, 64, 15, 58, 6, 'inherit')}${bx(-19, 124, 17, 96, 8, 'inherit')}${bx(2, 124, 17, 96, 8, 'inherit')}</g>
        ${eks ? `<ellipse cx="0" cy="128" rx="12" ry="7" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="2"/><text x="0" y="246" text-anchor="middle" class="f50-lb" fill="var(--ok)">sacral sparing</text>` : ''}
        <path d="M-46,64H46" stroke="var(--crit)" stroke-width="2" stroke-dasharray="5 3"/></g>
        <text x="270" y="272" text-anchor="middle" class="f50-lb" fill="var(--crit)">${eks ? 'Incomplete: some function remains' : 'Complete: none below the level'}</text><text x="270" y="287" text-anchor="middle" class="f50-l">${eks ? 'e.g. sacral sparing' : 'motor and sensory · ≈ half'}</text>`;
    };
    const ciz = () => {
      const bad = sel.has('orta') || sel.has('arka');
      el.querySelectorAll('.f50-kb').forEach((n) => { const on = sel.has(n.dataset.c); n.setAttribute('aria-pressed', String(on)); n.setAttribute('stroke-width', on ? 3.2 : 1.6); n.setAttribute('fill-opacity', on ? 0.9 : 0.4); });
      let k = '';
      sel.forEach((c) => { const v = KOL[c], x1 = v.x + 3, x2 = v.x + v.w - 3, y = 56; let d = `M${x1},${y}`; const n = Math.max(2, Math.round((x2 - x1) / 9)); for (let i = 1; i <= n; i++) d += `L${(x1 + ((x2 - x1) * i) / n).toFixed(1)},${y + (i % 2 ? 10 : -4)}`; k += `<path d="${d}" fill="none" stroke="var(--crit)" stroke-width="2.6" stroke-linejoin="round"/>`; });
      q('.f50-kr').innerHTML = k;
      const r = q('.f50-rozet');
      if (!sel.size) { r.className = 'f50-rozet'; r.textContent = 'Choose a column'; }
      else if (bad) { r.className = 'f50-rozet crit'; r.textContent = 'UNSTABLE · fix'; } else { r.className = 'f50-rozet ok'; r.textContent = 'STABLE'; }
      gv();
    };
    const capSec = () => { if (!sel.size) kap.set('<b>Choose a column.</b> The spine is divided into anterior, middle and posterior columns. [[K1 s. 216]]'); else if (sel.has('orta') || sel.has('arka')) kap.set('<b>A fracture extending beyond the anterior column: unstable.</b> It must be fixed to prevent further damage to the cord. The cervical spine is particularly prone because it is highly mobile. [[K1 s. 216]]'); else kap.reset(); };
    dokun(el, '.f50-kb', (n) => { const c = n.dataset.c; if (sel.has(c)) sel.delete(c); else sel.add(c); ciz(); capSec(); });
    segBagla(q('.f50-sc .seg'), (k) => { tam = k; ciz(); if (k === 'tam') kap.set('<b>Complete injury.</b> About half of injuries; there is no motor or sensory function below the level. [[K1 s. 216]]'); else kap.set('<b>Incomplete injury.</b> Some function remains below the level, e.g. sacral sparing. [[K1 s. 216]]'); });
    ciz();
    return () => {};
  };

  /* ---------- 8 · düzeyi kaydırın ---------- */
  VIZ.f50_duzey = (el) => {
    const kap = kapak(el);
    const LV = [...Array.from({ length: 8 }, (_, i) => 'C' + (i + 1)), ...Array.from({ length: 12 }, (_, i) => 'T' + (i + 1)), 'L1'];
    const Y = (i) => 24 + (i - 1) * 13;
    const MET = (n) => {
      if (n <= 3) return '<b>C3 and above.</b> All the respiratory muscles are paralysed: severe ventilatory failure, immediate ventilatory support; most patients need long-term mechanical ventilation or phrenic nerve stimulation. Neurogenic shock and bradycardia are also expected. [[K1 s. 217]]';
      if (n <= 5) return '<b>C4–C5.</b> The phrenic nerve arises from the C3, C4 and C5 roots; at this level the diaphragm may be partly affected. The intercostals are paralysed; neurogenic shock and bradycardia are expected. [[K1 s. 216–217]]';
      if (n <= 8) return `<b>Level ${LV[n - 1]}.</b> The diaphragm is not directly affected (phrenic nerve C3–C5), but the intercostals are paralysed; because it is above T6 and T1, neurogenic shock and bradycardia are expected. [[K1 s. 216–217]]`;
      if (n <= 13) return `<b>${LV[n - 1]}.</b> The intercostals are paralysed, with paradoxical movement; the cardioaccelerator fibres are spared (bradycardia is not expected), but because it is above T6 the risk of neurogenic shock remains. [[K1 s. 216–217]]`;
      if (n <= 15) return `<b>${LV[n - 1]}.</b> Below the threshold for neurogenic shock; intercostal paralysis (above T8) persists: no bucket-handle movement, FRC falls. [[K1 s. 216–217]]`;
      return '<b>T8 and below.</b> The respiratory muscles and the sympathetic innervation of the heart are largely preserved; motor, sensory and autonomic loss still occurs below the lesion. [[K1 s. 216–217]]';
    };
    const marks = [['C3', 3], ['C5', 5], ['T1', 9], ['T6', 14], ['T8', 16]];
    el.innerHTML = `<div class="f50-du">
      <div class="f50-dsl"><label class="f50-sl"><span>Level of injury: <b data-o="lv">C6</b></span><input type="range" min="1" max="21" step="1" value="6" aria-label="Level of injury" data-s="lv"></label>
        <div class="f50-mk" aria-hidden="true">${marks.map(([t, i]) => `<span style="left:${(((i - 1) / 20) * 100).toFixed(2)}%"><i></i>${t}</span>`).join('')}</div></div>
      <div class="f50-dg"><svg class="f50-svg" viewBox="0 0 360 330" role="img" aria-label="Spinal cord level, phrenic nerve, intercostal nerves, sympathetic outflow to the heart and vessels, rib cage and diaphragm">
        <defs>${PAT('f50-dh', 'diag', 'var(--crit)', 'var(--crit-soft)')}</defs>
        <rect x="40" y="12" width="16" height="286" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="1.6"/>
        <rect class="f50-dk" x="40" y="12" width="16" height="0" rx="6" fill="url(#f50-dh)" stroke="var(--crit)" stroke-width="1.6"/>
        <g class="f50-th">${marks.map(([t, i]) => `<text x="34" y="${Y(i) + 4}" text-anchor="end" class="f50-l">${t}</text><path d="M37,${Y(i)}H40" stroke="var(--muted)"/>`).join('')}</g>
        <g class="f50-cn"></g>
        <path class="f50-lz" d="" stroke="var(--crit)" stroke-width="3" stroke-dasharray="5 3"/><text class="f50-lt f50-lb" fill="var(--crit)" x="62" y="0"></text>
        <g class="f50-ch"></g>
        <text x="255" y="312" text-anchor="middle" class="f50-l">abdomen</text>
      </svg>
      <div class="f50-dr"><dl class="f50-dt"></dl></div></div>
      <p class="f50-dn" aria-live="polite"></p>
      <p class="f50-dnb">At every level, especially in lesions above T8: FEV₁ ↓, cough ↓, atelectasis, compliance ↓, V̇/Q̇ mismatch. [[K1 s. 217]]</p></div>`;
    el.querySelector('.f50-dnb').innerHTML = REF(el.querySelector('.f50-dnb').innerHTML);
    const q = (s) => el.querySelector(s), inp = q('[data-s=lv]'), lvO = q('[data-o=lv]');
    let n = 6, ph = 0;
    const durum = (n2) => ({ tum: n2 <= 3, kis: n2 === 4 || n2 === 5, ik: n2 < 16, sok: n2 < 14, brad: n2 < 9 });
    const baglanti = () => {
      const D = durum(n), yl = Y(n) + 6.5;
      const yol = (a, b, tx, ty, col, kesik, ad) => { const y0 = (Y(a) + Y(b)) / 2; return `<path d="M56,${y0}C130,${y0} ${tx - 70},${ty} ${tx},${ty}" fill="none" stroke="${kesik ? 'var(--crit)' : col}" stroke-width="${kesik ? 2 : 2.8}" ${kesik ? 'stroke-dasharray="4 4" opacity=".8"' : ''} stroke-linecap="round"/><path d="M52,${Y(a)}V${Y(b)}" stroke="${col}" stroke-width="3" opacity=".7"/>`; };
      const ph2 = D.tum ? ['C', 1] : D.kis ? ['p', 1] : ['', 0];
      q('.f50-cn').innerHTML = `${yol(3, 5, 215, 192, 'var(--accent)', D.tum || D.kis)}${yol(9, 16, 200, 118, 'var(--c-clin)', D.ik)}${yol(9, 12, 242, 100, 'var(--warn)', D.brad)}${yol(14, 17, 330, 262, 'var(--crit)', D.sok)}
        <text x="62" y="${Y(3) - 6}" class="f50-lb" fill="var(--accent-ink)">phrenic C3–C5</text><text x="62" y="${Y(9) - 10}" class="f50-lb" fill="var(--c-clin)">intercostal</text><text x="${Y(9) > 0 ? 62 : 62}" y="${Y(12) + 22}" class="f50-lb" fill="var(--warn)">cardiac sympathetic</text><text x="62" y="${Y(17) + 22}" class="f50-lb" fill="var(--crit)">vascular sympathetic</text>`;
      q('.f50-dk').setAttribute('y', yl); q('.f50-dk').setAttribute('height', Math.max(0, 298 - yl));
      q('.f50-lz').setAttribute('d', `M18,${yl}H78`);
      const lt = q('.f50-lt'); lt.setAttribute('y', yl - 5); lt.setAttribute('x', 62); lt.textContent = '';
    };
    const goguz = () => {
      const D = durum(n), s = Math.sin(ph * 2 * Math.PI * 0.25), p01 = RM ? 0.5 : (1 + s) / 2;
      const amp = D.tum ? 0 : D.kis ? 0.5 : 1;
      const o = D.tum ? 0 : D.ik ? -5 * amp * p01 : 6 * p01;
      const rx = 62 + o, apex = 168 + 20 * amp * p01;
      let r = '';
      for (let i = 0; i < 5; i++) { const y = 66 + i * 24, w = 62 * Math.sqrt(Math.max(0, 1 - ((y - 126) / 82) ** 2)) + o; r += `<path d="M255,${y}C240,${y - 12} ${255 - w * 0.8},${y - 12} ${255 - w},${y + 5}M255,${y}C270,${y - 12} ${255 + w * 0.8},${y - 12} ${255 + w},${y + 5}" fill="none" stroke="var(--muted)" stroke-width="2" stroke-linecap="round"/>`; }
      const ok = !D.tum;
      q('.f50-ch').innerHTML = `<ellipse cx="255" cy="126" rx="${rx.toFixed(1)}" ry="82" fill="var(--c-basic-soft)" stroke="var(--muted)" stroke-width="1.8"/>${r}
        <path d="M${193 - Math.max(0, o)},196Q255,${apex.toFixed(1)} ${317 + Math.max(0, o)},196V244H${193 - Math.max(0, o)}Z" fill="var(--chip)" stroke="${D.tum ? 'var(--crit)' : D.kis ? 'var(--warn)' : 'var(--ok)'}" stroke-width="2.4" stroke-dasharray="${D.tum ? '5 3' : '0'}"/>
        <text x="255" y="222" text-anchor="middle" class="f50-lb" fill="var(--ink)">diaphragm</text>
        <circle cx="255" cy="104" r="13" fill="var(--crit-soft)" stroke="var(--crit)" stroke-width="2"/><text x="255" y="108" text-anchor="middle" class="f50-rn" fill="var(--crit)">heart</text>
        ${D.ik && ok ? `<path d="M${197 + o},${126}l12,0M${313 - o},126l-12,0" stroke="var(--crit)" stroke-width="3" opacity="${p01.toFixed(2)}"/>` : ''}
        ${D.tum ? '<text x="255" y="150" text-anchor="middle" class="f50-lb" fill="var(--crit)">no movement</text>' : ''}`;
    };
    const panel = () => {
      const D = durum(n);
      const sat = (a, b, c, ek) => `<div><dt>${a}</dt><dd><span class="tag ${c}">${b}</span>${ek ? `<small>${ek}</small>` : ''}</dd></div>`;
      q('.f50-dt').innerHTML = sat('Diaphragm', D.tum ? 'paralysed' : D.kis ? 'may be partly affected' : 'working', D.tum ? 'crit' : D.kis ? 'warn' : 'ok', '')
        + sat('Intercostals', D.ik ? 'paralysed (above T8)' : 'intact', D.ik ? 'crit' : 'ok', D.ik ? 'no bucket-handle movement · FRC ↓ · VC ↓ by up to 50%' : '')
        + sat('Neurogenic shock (above T6)', D.sok ? 'var' : 'absent', D.sok ? 'crit' : 'ok', D.sok ? 'arteriolar + venous dilatation, venous pooling, risk of thromboembolism' : '')
        + sat('Bradycardia (above T1)', D.brad ? 'var' : 'absent', D.brad ? 'crit' : 'ok', D.brad ? 'unopposed parasympathetic activity; a rise in heart rate cannot increase cardiac output → maintain preload' : '');
      q('.f50-dn').innerHTML = D.tum ? '<b>All respiratory muscles paralysed:</b> immediate ventilatory support; long-term mechanical ventilation or phrenic nerve stimulation.' : D.ik ? '<b>Paradoxical movement:</b> on inspiration the chest wall is drawn inwards; no bucket-handle movement of the ribs.' : 'The ribs move up and out in a bucket-handle movement.';
    };
    const guncelle = () => {
      lvO.textContent = LV[n - 1];
      baglanti(); panel(); goguz();
      if (RM || true) kap.set(MET(n));
    };
    inp.addEventListener('input', () => { n = +inp.value; guncelle(); });
    guncelle();
    const dur = ticker(el, (dt) => { if (RM) return; ph += dt; goguz(); });
    return dur;
  };

  /* ---------- 9 · yaralanmadan sonraki haftalar ---------- */
  VIZ.f50_zaman = (el) => {
    const kap = kapak(el);
    const ZAM = [
      { ad: 'First day', e: 'spinal shock', a: 0, ton: 6, x: 20, m: null },
      { ad: 'week 1', e: 'transition', a: 12, ton: 34, x: 120, m: '<b>Transition.</b> As spinal shock resolves, tone and reflexes below the level begin to increase. [[K1 s. 217]]' },
      { ad: 'week 2', e: 'transition', a: 28, ton: 62, x: 220, m: '<b>Transition.</b> As spinal shock resolves, tone and reflexes below the level begin to increase. [[K1 s. 217]]' },
      { ad: 'Week 3 and later', e: 'spastisite', a: 52, ton: 95, x: 320, m: '<b>Within 3 weeks.</b> Spastic paralysis and brisk reflexes develop; somatic and visceral sensation is still absent below the level. [[K1 s. 217]]' },
    ];
    const KART = {
      sinir: { b: 'Nerve', t: 'Flaccid → spastic in 3 weeks', m: null, r: 'var(--c-basic)' },
      sind: { b: 'Digestion', t: 'Sympathetic interruption → vagus unopposed: delayed gastric emptying, paralytic ileus (distension impairs ventilation); gastric ulceration without gastroprotection in high lesions; constipation → laxatives, bowel care', m: '<b>Digestion.</b> The enteric nervous system is semi-autonomous but is affected by sympathetic interruption; unopposed vagal action causes ileus and, in high lesions, gastric ulceration in the absence of gastroprotection. [[K1 s. 217]]', r: 'var(--warn)' },
      isi: { b: 'Temperature', t: 'Skin arterioles dilated → heat loss; impaired sweating → hyperthermia on overheating', m: '<b>Thermoregulation.</b> There is no sympathetic outflow below the level: skin vasodilatation causes heat loss, and because sweating is impaired, overheating causes hyperthermia. [[K1 s. 217]]', r: 'var(--crit)' },
      glu: { b: 'Glucose', t: 'Stress response → hyperglycaemia; good control limits ischaemic damage', m: '<b>Hyperglycaemia.</b> Hyperglycaemia is common during the stress response. Control blood glucose to prevent it from worsening ischaemic cord injury. [[K1 s. 218]]', r: 'var(--accent)' },
    };
    el.innerHTML = `<div class="f50-za"><label class="f50-sl"><span>Time: <b data-o="z">First day</b></span><input type="range" min="0" max="3" step="1" value="0" aria-label="Time" data-s="z"></label>
      <svg class="f50-svg" viewBox="0 0 340 236" role="img" aria-label="Timeline: flaccid paralysis turns into spastic paralysis; knee-jerk icon">
        <defs><linearGradient id="f50-zg" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="var(--c-basic)"/><stop offset=".45" stop-color="var(--c-basic)" stop-opacity=".55"/><stop offset=".6" stop-color="var(--c-clin)" stop-opacity=".55"/><stop offset="1" stop-color="var(--c-clin)"/></linearGradient></defs>
        <text x="20" y="22" class="f50-lb" fill="var(--c-basic)">flaccid, no reflexes</text><text x="320" y="38" text-anchor="end" class="f50-lb" fill="var(--c-clin)">spastic, brisk reflexes</text>
        <rect x="20" y="46" width="300" height="20" rx="10" fill="url(#f50-zg)"/>
        ${ZAM.map((z, i) => `<path d="M${z.x},66V74" stroke="var(--muted)"/><text x="${z.x}" y="88" text-anchor="${i === 0 ? 'start' : i === 3 ? 'end' : 'middle'}" class="f50-l">${i === 3 ? '3 weeks' : z.ad}</text>`).join('')}
        <path class="f50-mk2" d="M0,44L-7,34H7Z" fill="var(--ink)"/>
        <g transform="translate(26,112)"><path d="M10,50H78" stroke="var(--muted)" stroke-width="9" stroke-linecap="round"/><circle cx="78" cy="50" r="5" fill="var(--paper)" stroke="var(--muted)" stroke-width="2"/>
          <g class="f50-sh"><path d="M0,0V72" transform="translate(78,50)" stroke="var(--muted)" stroke-width="8" stroke-linecap="round"/><path d="M-6,76H8" transform="translate(78,50)" stroke="var(--muted)" stroke-width="5" stroke-linecap="round"/></g>
          <g class="f50-hm"><path d="M0,0L26,-26" transform="translate(116,28)" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/><rect x="-6" y="-6" width="12" height="9" rx="2" transform="translate(116,28) rotate(-45)" fill="var(--ink)"/></g></g>
        <path class="f50-ka" d="" fill="none" stroke="var(--c-clin)" stroke-width="2" stroke-dasharray="3 3"/>
        <text x="170" y="136" class="f50-lb" fill="var(--ink)">knee jerk</text><text class="f50-kt2 f50-l" x="170" y="150"></text>
        <text x="170" y="178" class="f50-l">no somatic or visceral</text><text x="170" y="191" class="f50-l">sensation below the level</text>
      </svg>
      <div class="meter ok f50-tn"><div class="t">Muscle tone</div><div class="trk"><div class="fl" style="width:0"></div></div><div class="ck"></div></div>
      <div class="f50-kr2">${Object.entries(KART).map(([k, v]) => `<button type="button" class="f50-kard" data-k="${k}" aria-pressed="false" style="--rk:${v.r}"><b>${v.b}</b><span>${v.t}</span></button>`).join('')}</div></div>`;
    const q = (s) => el.querySelector(s), inp = q('[data-s=z]');
    let z = 0, ph = 0, kart = '';
    const stat = () => {
      const Z = ZAM[z];
      q('[data-o=z]').textContent = Z.ad;
      q('.f50-mk2').setAttribute('transform', `translate(${Z.x},0)`);
      q('.f50-tn .fl').style.width = Z.ton + '%';
      q('.f50-tn .fl').style.background = z === 3 ? 'var(--c-clin)' : 'var(--c-basic)';
      q('.f50-tn .ck').textContent = z === 0 ? 'low (flaccid)' : z === 3 ? 'high (spastic)' : 'increasing';
      q('.f50-kt2').textContent = z === 0 ? 'no response' : z === 3 ? 'brisk response' : 'weak response';
      q('.f50-ka').setAttribute('d', Z.a ? `M${104 + 10},${196}A${72},${72} 0 0 1 ${104 + 10 + 0},${196}` : '');
      q('.f50-ka').setAttribute('d', '');
      if (RM) pose(Z.a, 0);
    };
    const pose = (a, h) => {
      q('.f50-sh').setAttribute('transform', `rotate(${(-a).toFixed(1)} 78 50)`);
      q('.f50-hm').setAttribute('transform', `rotate(${(h * 38).toFixed(1)} 116 28)`);
    };
    const kap2 = () => { if (kart) kap.set(KART[kart].m || ZAM[z].m || ''); else if (z === 0) kap.reset(); else kap.set(ZAM[z].m); };
    inp.addEventListener('input', () => { z = +inp.value; kart = ''; el.querySelectorAll('.f50-kard').forEach((b) => b.setAttribute('aria-pressed', 'false')); stat(); kap2(); });
    el.querySelectorAll('.f50-kard').forEach((b) => b.addEventListener('click', () => {
      kart = kart === b.dataset.k ? '' : b.dataset.k;
      el.querySelectorAll('.f50-kard').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.k === kart)));
      if (kart && KART[kart].m) kap.set(KART[kart].m); else if (kart === 'sinir') kap.set(z === 0 ? ZAM[0].m || '' : ZAM[z].m); else kap2();
      if (kart === 'sinir') { if (z === 0) kap.reset(); else kap.set(ZAM[z].m); }
    }));
    stat(); pose(0, 0);
    const dur = ticker(el, (dt) => {
      if (RM) return;
      ph = (ph + dt) % 3;
      const Z = ZAM[z];
      let h = 0, a = 0;
      if (ph < 0.35) h = Math.sin((ph / 0.35) * Math.PI);
      if (ph > 0.3 && ph < 1.5) a = Z.a * Math.sin(((ph - 0.3) / 1.2) * Math.PI);
      pose(a, h);
    });
    return dur;
  };

  /* ---------- 10 · dört örüntü ---------- */
  VIZ.f50_eksik = (el) => {
    const kap = kapak(el);
    const P = {
      asa: { ad: 'Anterior spinal artery', kisa: 'ASA', kay: ['paraplegia (LMN at the level, UMN below)', 'pain and temperature', 'bladder and bowel function'], kor: ['proprioception and vibration'], not: 'Occlusion of the artery of Adamkiewicz / aortic clamp', m: null },
      mer: { ad: 'Central cord', kisa: 'Central cord', kay: ['arm and leg weakness below the level', 'variable sensory loss', 'autonomic (especially bladder)'], kor: ['some sensation'], not: 'most common incomplete injury; cervical spondylosis + neck hyperextension in the elderly, high-energy trauma in the young; selective axonal damage in the lateral columns, grey matter relatively spared', m: '<b>Central cord syndrome.</b> Selective axonal damage in the lateral columns, grey matter relatively spared: arm and leg weakness below the level, variable sensory loss, frequent bladder dysfunction. [[K1 s. 218–219]]' },
      bs: { ad: 'Brown-Séquard', kisa: 'Brown-Séquard', kay: ['motor power on the same side', 'two-point discrimination, proprioception, vibration on the same side', 'pain and temperature on the opposite side'], kor: [], not: 'hemisection', m: '<b>Brown-Séquard syndrome.</b> Hemisection: motor weakness and loss of dorsal column sensations on the same side, loss of pain and temperature on the opposite side. [[K1 s. 219]]' },
      kau: { ad: 'Cauda equina', kisa: 'Cauda equina', kay: ['severe leg weakness', 'saddle anaesthesia (anus, buttocks, perineum and genital region)', 'urinary retention (almost always)'], kor: ['sensation at least partly preserved'], not: 'most common cause acute central disc herniation: surgical emergency (lumbar discectomy); also metastasis, trauma, epidural abscess; with continuous spinal anaesthesia through a small-bore catheter, it is unclear whether hyperbaric 5% lidocaine or small amounts of neurotoxic chlorhexidine mixing into the CSF is responsible', m: '<b>Cauda equina syndrome.</b> A lesion at L2 and below compresses the L1–S5 roots, not the cord: severe leg weakness, saddle anaesthesia, urinary retention. [[K1 s. 219]]' },
    };
    const NORM = [['1', 'Dorsal columns', 'proprioception and vibration'], ['2', 'Corticospinal tract', 'motor fibres'], ['3', 'Lateral horn', 'sympathetic fibres'], ['4', 'Spinothalamic tract', 'pain and temperature']];
    const rz = (n, x, y) => `<g pointer-events="none"><circle cx="${x}" cy="${y}" r="9" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.2"/><text x="${x}" y="${y + 4}" text-anchor="middle" class="f50-rn">${n}</text></g>`;
    const sol = (id, s, ex = '') => `<path d="${poly(TR[id].p, s)}" ${ex}/>`;
    const sectionSvg = (k) => {
      const base = (tr, att, gO = 1) => kes(150, 134, 0.95, kesit({ lat: true, tr, att, zemin: false, griOp: gO }));
      const T = (c, sft) => `fill="${sft}" stroke="${c}" stroke-width="1.6"`;
      const duzTr = [['gra', -1], ['gra', 1], ['kun', -1], ['kun', 1], ['lcs', -1], ['lcs', 1], ['lst', -1], ['lst', 1]];
      const att0 = (id) => (id === 'gra' || id === 'kun' ? T('var(--accent)', 'var(--accent-soft)') : id === 'lcs' ? T('var(--c-clin)', 'var(--c-clin-soft)') : T('var(--warn)', 'var(--warn-soft)'));
      const hd = `<defs>${PAT('f50-eh', 'diag', 'var(--crit)', 'var(--crit-soft)')}${PAT('f50-ehs', 'hor', 'var(--crit)', 'var(--crit-soft)')}<clipPath id="f50-ec-a"><rect x="-140" y="-34" width="280" height="150"/></clipPath><clipPath id="f50-ec-l"><rect x="0" y="-110" width="140" height="220"/></clipPath></defs>`;
      const et = '<text x="150" y="14" text-anchor="middle" class="f50-l">posterior (dorsal)</text><text x="150" y="256" text-anchor="middle" class="f50-l">anterior (ventral)</text>';
      const ar = (inner) => `<g transform="translate(150,134) scale(.95)">${inner}</g>`;
      if (k === 'norm') return `<svg class="f50-svg" viewBox="0 0 300 262" role="img" aria-label="Normal spinal cord section: dorsal columns, corticospinal tract, lateral horn, spinothalamic tract">${hd}${et}${base(duzTr, att0)}${rz(1, 150, 52)}${rz(2, 244, 108)}${rz(3, 210, 134)}${rz(4, 232, 176)}</svg>`;
      if (k === 'asa') return `<svg class="f50-svg" viewBox="0 0 300 262" role="img" aria-label="Anterior spinal artery syndrome: anterior two thirds ischaemic, dorsal columns spared">${hd}${et}${ar('<ellipse rx="130" ry="100" fill="url(#f50-eh)" clip-path="url(#f50-ec-a)"/>')}${base(duzTr, (id) => (id === 'gra' || id === 'kun' ? 'fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="2.4"' : 'fill="none" stroke="var(--crit)" stroke-width="1"'), 0.5)}<text x="150" y="68" text-anchor="middle" class="f50-lb" fill="var(--ok)">spared</text></svg>`;
      if (k === 'mer') {
        const pl = (s) => `<path d="${poly(sek(-62, 62, 0.52, 0.99), s)}" fill="url(#f50-ehs)" stroke="var(--crit)" stroke-width="1.8"/>`;
        return `<svg class="f50-svg" viewBox="0 0 300 262" role="img" aria-label="Central cord syndrome: lateral columns and lateral horn damaged, grey matter relatively spared">${hd}${et}${base(duzTr, (id) => (id === 'gra' || id === 'kun' ? 'fill="var(--accent-soft)" stroke="var(--crit)" stroke-width="1.6" stroke-dasharray="3 2"' : 'fill="none" stroke="none"'))}${ar(`${pl(1)}${pl(-1)}<path d="M30,-6L58,-8M-30,-6L-58,-8" stroke="var(--crit)" stroke-width="10" stroke-linecap="round" opacity=".8"/><ellipse cy="-2" rx="30" ry="48" fill="none" stroke="var(--ok)" stroke-width="2.4"/>`)}<text x="150" y="122" text-anchor="middle" class="f50-lb" fill="var(--ok)">grey matter</text></svg>`;
      }
      if (k === 'bs') return `<svg class="f50-svg" viewBox="0 0 300 262" role="img" aria-label="Brown-Séquard: the whole left half damaged">${hd}${et}${ar('<ellipse rx="130" ry="100" fill="url(#f50-eh)" clip-path="url(#f50-ec-l)"/>')}${base(duzTr, att0, 0.5)}<text x="226" y="132" text-anchor="middle" class="f50-lb" fill="var(--crit)">left half</text></svg>`;
      const ks = Array.from({ length: 14 }, (_, i) => { const x0 = 142 + (i % 7) * 2.6, x1 = 104 + i * 6.2; return `<path d="M${x0},50C${x0},110 ${x1},150 ${x1},228" fill="none" stroke="${i > 3 && i < 9 ? 'var(--crit)' : 'var(--muted)'}" stroke-width="1.5"/>`; }).join('');
      return `<svg class="f50-svg" viewBox="0 0 300 262" role="img" aria-label="Cauda equina: nerve roots descending in the canal; a central disc herniation pushes the roots"><defs>${PAT('f50-eh', 'diag', 'var(--crit)', 'var(--crit-soft)')}</defs>
        <rect x="88" y="26" width="124" height="208" rx="10" fill="var(--c-basic-soft)" stroke="var(--muted)" stroke-width="2"/>
        <path d="M142,26V54" stroke="var(--chip)" stroke-width="12"/><path d="M136,54Q142,38 148,54Z" fill="var(--chip)" stroke="var(--muted)"/>
        <text x="150" y="16" text-anchor="middle" class="f50-lb">conus ends at L1/2</text>${ks}
        <path d="M88,126A34,34 0 0 1 88,190Z" fill="url(#f50-eh)" stroke="var(--crit)" stroke-width="2.2" transform="translate(0,-2)"/><path d="M96,134l22,10l-22,10" stroke="var(--crit)" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="84" y="164" text-anchor="end" class="f50-lb" fill="var(--crit)">central</text><text x="84" y="177" text-anchor="end" class="f50-lb" fill="var(--crit)">disc</text>
        <text x="216" y="130" class="f50-l">roots</text><text x="216" y="143" class="f50-l">L1–S5</text><text x="150" y="252" text-anchor="middle" class="f50-l">anterior ← lateral view → posterior</text></svg>`;
    };
    el.innerHTML = `<div class="f50-ek"><div class="f50-ec">${seg('Pattern', Object.keys(P).map((k) => [k, `<span class="f50-u">${P[k].ad}</span><span class="f50-k">${P[k].kisa}</span>`]), 'asa')}<button type="button" class="btn ghost" data-nr>Normal section</button></div>
      <div class="f50-eg"><div class="f50-es"></div><div class="f50-kart"></div></div></div>`;
    const q = (s) => el.querySelector(s);
    let k = 'asa';
    const ciz = (anahtar) => {
      k = anahtar;
      q('.f50-es').innerHTML = sectionSvg(k);
      const kt = q('.f50-kart');
      if (k === 'norm') { kt.innerHTML = `<h4>Normal section</h4><ol class="f50-nl">${NORM.map(([n, a, b]) => `<li><i class="f50-rzb">${n}</i><b>${a}</b>: ${b}</li>`).join('')}</ol>`; return; }
      const C = P[k];
      kt.innerHTML = `<h4>${C.ad}</h4><div class="f50-sat"><span class="tag crit">Lost</span><ul>${C.kay.map((x) => `<li>${x}</li>`).join('')}</ul></div>${C.kor.length ? `<div class="f50-sat"><span class="tag ok">Preserved</span><ul>${C.kor.map((x) => `<li>${x}</li>`).join('')}</ul></div>` : ''}<div class="f50-sat"><span class="tag">Note</span><p>${C.not}</p></div>`;
    };
    const sg = segBagla(q('.f50-ec .seg'), (a) => { ciz(a); const m = P[a].m; if (m) kap.set(m); else kap.reset(); });
    q('[data-nr]').addEventListener('click', () => { sg(''); ciz('norm'); kap.reset(); });
    ciz('asa');
    return () => {};
  };

  /* ---------- 11 · sekonder hasar ve süksinilkolin ---------- */
  VIZ.f50_sekonder = (el) => {
    const kap = kapak(el);
    const N = [
      { b: 'Systemic hypoxaemia', o: 'High-flow O₂ for the conscious, intubation for the unconscious; PaO₂ > 10 kPa; treat chest injury (flail chest, haemothorax) immediately.', m: '<b>Hypoxaemia.</b> Particularly common in cervical injury; in the acute phase PaO₂ is kept > 10 kPa. If a conscious patient cannot maintain adequate oxygenation or becomes hypercapnic, intubation and ventilation are indicated. [[K1 s. 220]]' },
      { b: 'Hypotension: bleeding', o: 'Correct hypovolaemia immediately with fluid; look for bleeding: chest and pelvic X-ray, abdominal ultrasound, CT.', m: '<b>Hypotension in trauma.</b> The most likely cause is bleeding; hypovolaemia is treated immediately with fluid to reduce secondary ischaemic damage. [[K1 s. 220]]' },
      { b: 'Hypotension + bradycardia: neurogenic', o: 'Unopposed parasympathetic activity: atropine or glycopyrronium.', m: '<b>Bradycardia + hypotension.</b> May be due to the unopposed parasympathetic innervation of the heart: atropine or glycopyrronium. [[K1 s. 220]]' },
      { b: 'Vascular injury, cord oedema', o: 'Maintain perfusion and oxygenation.', m: '<b>Vascular injury and cord oedema.</b> Other causes of spinal cord hypoperfusion; the aim is to maintain perfusion and oxygenation. [[K1 s. 219]]' },
      { b: 'Additional mechanical damage', o: 'Spinal immobilisation: rigid collar, sandbags, straps; log-roll; jaw thrust, MILS.', m: '<b>Immobilisation.</b> Immobilisation continues whenever spinal trauma is suspected; the head is not tilted back, jaw thrust is safer. [[K1 s. 219]]', kes: true },
    ];
    el.innerHTML = `<div class="f50-sn">
      <div class="f50-s1"><div class="f50-pr"><b>Primary (mechanical) damage</b><span>rotational and shearing forces, axonal damage · irreversible</span></div><div class="f50-ar" aria-hidden="true">→</div>
      <div class="f50-isk"><b>Spinal cord ischaemia → secondary damage</b></div></div>
      <div class="f50-ar2" aria-hidden="true">▲ causes ▲</div>
      <div class="f50-nd">${N.map((n, i) => `<div class="f50-nc${n.kes ? ' kes' : ''}"><button type="button" class="f50-nb" data-i="${i}" aria-expanded="false"><span>${n.b}</span><small>measures ▾</small></button><p class="f50-on" hidden>${n.o}</p></div>`).join('')}</div>
      <div class="f50-sx"><label class="f50-sl"><span>Time since injury: <b data-o="h">2</b> hours</span><input type="range" min="0" max="72" step="1" value="2" aria-label="Time since injury (hours)" data-s="h"></label>
        <div class="f50-sk" aria-hidden="true"><i class="ok"></i><i class="no"></i><b class="f50-im"></b><em style="left:33.33%">24 h</em><em style="left:0">0</em><em style="left:100%">72 h</em></div>
        <div class="f50-sr"><span class="f50-sb2 tag ok">Suxamethonium: can be used</span><small class="f50-sn2"></small></div></div></div>`;
    const q = (s) => el.querySelector(s), inp = q('[data-s=h]');
    el.querySelectorAll('.f50-nb').forEach((b) => b.addEventListener('click', () => {
      const i = +b.dataset.i, p = b.nextElementSibling, ac = p.hidden;
      p.hidden = !ac; b.setAttribute('aria-expanded', String(ac)); b.parentElement.classList.toggle('on', ac);
      if (ac) kap.set(N[i].m); else kap.reset();
    }));
    const su = () => {
      const h = +inp.value, ok = h <= 24;
      q('[data-o=h]').textContent = h;
      q('.f50-im').style.left = (h / 72) * 100 + '%';
      const r = q('.f50-sb2'); r.className = 'f50-sb2 tag ' + (ok ? 'ok' : 'crit'); r.textContent = ok ? 'Suxamethonium: can be used' : 'Suxamethonium: contraindicated';
      q('.f50-sn2').textContent = ok ? 'can be used for the initial RSI' : 'extrajunctional ACh receptors → K⁺ ↑';
    };
    inp.addEventListener('input', () => { su(); const h = +inp.value; if (h > 24) kap.set('<b>After 24 hours suxamethonium is contraindicated.</b> Depolarisation of newly formed extrajunctional acetylcholine receptors markedly raises plasma K⁺ (Chapter 53). [[K1 s. 220]]'); else kap.set('<b>First 24 hours.</b> Suxamethonium can be used as the muscle relaxant for the initial RSI. [[K1 s. 220]]'); });
    su();
    return () => {};
  };
})();
