/* Ders bileşenleri (fizyoloji modülü). js/viz.js'ten sonra yüklenir; ortak yardımcılar window.VIZ_YARDIM'dadır.
   Sayılar ve modeller eğitim amaçlı ve yaklaşıktır; bileşen altlarında öyle belirtilir. */
(function () {
  'use strict';
  const { ticker, esc, REF, RM, store } = window.VIZ_YARDIM;
  const VIZ = window.VIZ;
  const lerp = (a, b, f) => a + (b - a) * f;
  const ease = (f) => (f <= 0 ? 0 : f >= 1 ? 1 : f * f * (3 - 2 * f));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const fmt = (v, d = 1) => v.toFixed(d);

  /* ---------- Bölüm 1: germ yaprakları ---------- */
  VIZ.germ = (el) => {
    const KAT = [
      { id: 'ekto', ad: 'Ectoderm', renk: '#3B7DD8', t: ['Nervous system', 'Epidermis'] },
      { id: 'mezo', ad: 'Mesoderm', renk: '#D0453F', t: ['Connective tissue', 'Blood cells', 'Bone and bone marrow', 'Cartilage', 'Fat', 'Muscle'] },
      { id: 'endo', ad: 'Endoderm', renk: '#C9940F', t: ['Liver', 'Pancreas', 'Bladder', 'Epithelial lining of the lungs', 'Epithelial lining of the GI tract'] },
    ];
    const CX = 150, CY = 116;
    const LV = [1, 2, 4, 8, 16].map((n) => Array.from({ length: n }, (_, i) => {
      if (n === 1) return [CX, CY, 34];
      if (n === 2) return [CX + (i ? 22 : -22), CY, 23];
      if (n === 4) return [CX + (i % 2 ? 17 : -17), CY + (i < 2 ? -17 : 17), 17];
      const rr = Math.sqrt((i + 0.5) / n) * 36, a = i * 2.39996 + 0.4;
      return [CX + rr * Math.cos(a), CY + rr * Math.sin(a), n === 8 ? 14 : 10.5];
    }));
    el.innerHTML = `<div class="germ">
      <div class="germ-sahne">
        <svg class="germ-svg" viewBox="0 0 300 236" role="img" aria-label="Repeated cell division gives rise to three germ layers from a single totipotent cell">
          <g class="g-hucre">${Array.from({ length: 16 }, () => '<circle fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>').join('')}</g>
          <g class="g-disk">${KAT.map((k, i) => `<g class="g-kat" data-id="${k.id}"><rect x="40" y="${72 + i * 30}" width="220" height="26" rx="13" fill="${k.renk}"/><text x="150" y="${90 + i * 30}" text-anchor="middle" font-family="Archivo, sans-serif" font-weight="700" font-size="13" fill="#fff">${k.ad}</text></g>`).join('')}</g>
          <text class="g-lbl" x="150" y="222" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" fill="var(--muted)"></text>
        </svg>
        <div class="btn-row"><button type="button" class="btn ghost play">Replay</button></div>
      </div>
      <div class="germ-kat">${KAT.map((k) => `<button type="button" class="germ-k" data-id="${k.id}" style="--k:${k.renk}"><b>${k.ad}</b><span>${k.t.join(' · ')}</span></button>`).join('')}</div>
    </div>
    <p class="viz-cap" aria-live="polite"></p>
    <p class="viz-foot">${REF('Schematic drawing; the structures that develop from the germ layers follow the list in the book. [[K1 s. 1]]')}</p>`;
    const cells = [...el.querySelectorAll('.g-hucre circle')], kats = [...el.querySelectorAll('.g-kat')], cards = [...el.querySelectorAll('.germ-k')];
    const lbl = el.querySelector('.g-lbl'), cap = el.querySelector('.viz-cap'), disk = el.querySelector('.g-disk'), hucre = el.querySelector('.g-hucre');
    let T = 0, run = !RM, secili = null, lastCap = '';
    const END = 10.8;
    const hl = (id) => {
      kats.forEach((k) => k.setAttribute('opacity', !id || k.dataset.id === id ? 1 : 0.25));
      cards.forEach((c) => c.classList.toggle('on', c.dataset.id === id));
    };
    const draw = () => {
      let txt, c;
      if (T < 5.2) {
        const L = T < 1.2 ? 0 : Math.min(4, 1 + Math.floor(T - 1.2)), f = T < 1.2 ? 1 : ease((T - 1.2 - (L - 1)) / 0.6);
        const cur = LV[L], prev = LV[Math.max(0, L - 1)];
        cells.forEach((ci, i) => {
          if (i >= cur.length) { ci.setAttribute('r', 0); return; }
          const p = prev[L ? Math.floor(i / 2) : 0], q = cur[i];
          ci.setAttribute('cx', lerp(p[0], q[0], f)); ci.setAttribute('cy', lerp(p[1], q[1], f)); ci.setAttribute('r', lerp(p[2] * 0.75, q[2], f));
        });
        hucre.setAttribute('opacity', 1); disk.setAttribute('opacity', 0);
        txt = L === 0 ? 'Single totipotent cell' : cur.length + ' cells';
        c = L === 0 ? '<b>Single totipotent cell.</b> Everything starts with a single embryonic cell that can differentiate into any cell type. [[K1 s. 1]]' : '<b>Divisions.</b> The cell divides many times; eventually the body will consist of about 100 trillion cells. [[K1 s. 1]]';
        hl(null);
      } else {
        const f = ease((T - 5.2) / 1.2);
        hucre.setAttribute('opacity', 1 - f); disk.setAttribute('opacity', f);
        kats.forEach((k, i) => k.setAttribute('transform', `translate(0,${(1 - f) * (1 - i) * 30})`));
        const k = T < 6.6 ? -1 : Math.min(2, Math.floor((T - 6.6) / 1.3));
        const id = secili || (T >= END ? null : k >= 0 ? KAT[k].id : null);
        hl(id);
        txt = 'Three germ layers';
        const K = KAT.find((x) => x.id === id);
        c = K ? `<b>${K.ad}:</b> ${K.t.join(', ')}. [[K1 s. 1]]` : '<b>Three germ layers:</b> ectoderm, mesoderm and endoderm. Pressing a layer highlights the structures that develop from it. [[K1 s. 1]]';
      }
      lbl.textContent = txt;
      if (c !== lastCap) { cap.innerHTML = REF(c); lastCap = c; }
    };
    const sec = (id) => { secili = id; run = false; T = Math.max(T, 6.6); draw(); };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-id]');
      if (b && !e.target.closest('.ref')) { sec(secili === b.dataset.id ? null : b.dataset.id); return; }
      if (e.target.closest('.play')) { secili = null; T = 0; run = true; }
    });
    if (RM) T = END;
    draw();
    return ticker(el, (dt) => { if (!run) return; T = Math.min(END, T + dt); if (T >= END) run = false; draw(); });
  };

  /* ---------- Bölüm 1: 11 fizyolojik sistem ---------- */
  const IKON = {
    sol: 'M12 3v8M12 11c-1.2 1.4-2.6 2-4 2M12 11c1.2 1.4 2.6 2 4 2M8.6 7.4C6 8 3.5 11.5 3.5 16.2c0 2.3 1 3.8 2.8 3.8 2 0 3.2-1.4 3.2-4.4V10M15.4 7.4C18 8 20.5 11.5 20.5 16.2c0 2.3-1 3.8-2.8 3.8-2 0-3.2-1.4-3.2-4.4V10',
    kv: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z',
    sin: 'M12 9.5a2.5 2.5 0 1 0 0-.01M12 12v9M10 8 6 4M14 8l4-4M12 7V2.5M12 17l-3 3M12 15l3 3',
    kas: 'M3 12c4-6 14-6 18 0-4 6-14 6-18 0zM7 12h10M8 9.6v4.8M12 9v6M16 9.6v4.8',
    isk: 'M7 4.5a2 2 0 1 0-2.6 2.8l9.4 10.2a2 2 0 1 0 2.8 2.6 2 2 0 1 0 2.6-2.8L9.8 7.1A2 2 0 1 0 7 4.5z',
    deri: 'M3 8c3-2 6 2 9 0s6-2 9 0M3 13h18M3 18h18M8 13v5M16 13v5',
    sind: 'M9 3v5c0 3-4 3-4 8a5 5 0 0 0 10 0c0-2 2-3 4-3',
    uri: 'M10 4c-3 0-5 3-5 8s2 8 5 8 3-2 3-4-2-2-2-4 2-2 2-4-1-4-3-4zM13 12h4v9',
    ure: 'M12 4a5 5 0 1 0 0 10 5 5 0 1 0 0-10zM12 14v7M9 18h6',
    end: 'M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11zM9.5 15a2.5 2.5 0 0 0 2.5 2.5',
    bag: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',
  };
  VIZ.sistemler = (el) => {
    const S = [
      ['sol', 'Respiratory', 'Lungs and airways.'],
      ['kv', 'Cardiovascular', 'Heart and blood vessels: arteries, arterioles, capillaries, venules and veins. The circulation is divided into two circuits, systemic and pulmonary.'],
      ['sin', 'Nervous', 'The nervous system comprises neurons that transmit electrical signals and supporting glial cells. Anatomically, it has two divisions: central (brain and spinal cord) and peripheral (peripheral nerves, ganglia and sensory receptors). The afferent limb of the peripheral nervous system carries sensory impulses to the brain. The efferent limb carries motor impulses from the brain. The somatic nervous system comprises the components under conscious control. The autonomic nervous system regulates the internal organs and has sympathetic and parasympathetic divisions. The enteric nervous system is a semi-autonomous network that regulates digestion.'],
      ['kas', 'Muscle', 'Three muscle types: skeletal, cardiac and smooth muscle.'],
      ['isk', 'Skeletal', 'The framework of the body: bone, ligament and cartilage.'],
      ['deri', 'Skin (integument)', 'The skin and its appendages: hair, nails, sebaceous and sweat glands. An important barrier against microorganisms and water loss; it also plays a role in thermoregulation and sensation.'],
      ['sind', 'Digestive', 'The gastrointestinal tract from mouth to anus and the accessory organs: salivary glands, liver, pancreas and gallbladder.'],
      ['uri', 'Urinary', 'Production and excretion of urine: kidneys, ureters, bladder and urethra.'],
      ['ure', 'Reproductive', 'Creation and nourishment of new life: many organs such as the ovaries, testes, uterus and mammary glands.'],
      ['end', 'Endocrine', 'Produces hormones. Hormones are chemical signalling molecules carried in the blood that often regulate the function of distant cells.'],
      ['bag', 'Immune', 'Tissue repair; protection against microorganisms and cancer. Lymphoid organs (bone marrow, spleen, lymph nodes, thymus) and clusters of lymphoid tissue within organs (e.g. Peyer\'s patches in the small intestine). Innate immunity responds rapidly but non-specifically, adaptive immunity more slowly but very specifically.'],
    ];
    const KB = ['kv', 'uri', 'sin', 'end'];
    el.innerHTML = `<div class="viz-head"><span class="small muted">Press a system</span><button type="button" class="btn ghost" data-a="kb" aria-pressed="false">Example: arterial blood pressure</button></div>
      <div class="sis-grid">${S.map(([id, ad], i) => `<button type="button" class="sis" data-id="${id}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IKON[id]}"/></svg><span class="no">${String(i + 1).padStart(2, '0')}</span><b>${ad}</b></button>`).join('')}</div>
      <div class="sis-detay card" aria-live="polite"></div>`;
    const det = el.querySelector('.sis-detay'), kb = el.querySelector('[data-a="kb"]');
    let mod = 'tek';
    const show = (id) => {
      mod = 'tek'; kb.setAttribute('aria-pressed', 'false');
      el.querySelectorAll('.sis').forEach((b) => { b.classList.toggle('on', b.dataset.id === id); b.classList.remove('kb'); });
      const s = S.find((x) => x[0] === id);
      det.innerHTML = `<h3>${s[1]} sistemi</h3><p>${REF(s[2] + ' [[K1 s. 1–2]]')}</p>`;
    };
    const kbShow = () => {
      mod = 'kb'; kb.setAttribute('aria-pressed', 'true');
      el.querySelectorAll('.sis').forEach((b) => { b.classList.remove('on'); b.classList.toggle('kb', KB.includes(b.dataset.id)); });
      det.innerHTML = `<h3>Systems work together</h3><p>${REF('Arterial blood pressure depends on several systems working together: the cardiovascular, urinary, nervous and endocrine systems. [[K1 s. 2]]')}</p>`;
    };
    el.addEventListener('click', (e) => {
      if (e.target.closest('.ref')) return;
      const b = e.target.closest('.sis'); if (b) { show(b.dataset.id); return; }
      if (e.target.closest('[data-a="kb"]')) { if (mod === 'kb') show('kv'); else kbShow(); }
    });
    show('sol');
    return () => {};
  };

  /* ---------- Bölüm 1: homeostaz (iç ortam ve düzenlenen değişkenler) ---------- */
  VIZ.homeostaz = (el) => {
    const G = [
      ['O₂ and nutrients', 'Cells constantly need nutrients and O₂ to produce energy. Plasma glucose is tightly controlled; many mechanisms keep tissue PO₂ adequate and stable. [[K1 s. 2]]'],
      ['CO₂ and waste', 'In producing ATP, cells generate waste such as H⁺ and urea, and CO₂. When these accumulate they disrupt cellular processes; they must be removed. [[K1 s. 2]]'],
      ['pH', 'All proteins, including enzymes and ion channels, work efficiently within a narrow pH range. Extreme pH values disrupt the tertiary or quaternary structure of proteins and nucleic acids (denaturation). [[K1 s. 2]]'],
      ['Water and electrolytes', 'Intracellular water volume is tightly controlled; a cell that swells or shrinks does not function properly. Na⁺ is the main osmotically active ion that cannot cross the membrane, so it determines the movement of water; this is why extracellular Na⁺ is tightly controlled. K⁺, Ca²⁺ and Mg²⁺ are also tightly regulated. [[K1 s. 2]]'],
      ['Temperature', 'The optimal temperature range for enzyme and ion channel kinetics is narrow; properties such as cell membrane fluidity also depend on temperature. Thermoregulation is therefore essential. [[K1 s. 3]]'],
    ];
    el.innerHTML = `<svg class="homeo-svg" viewBox="0 0 560 190" role="img" aria-label="A single-celled organism depends directly on the external environment; in a multicellular organism the cells are surrounded by extracellular fluid">
      <rect x="4" y="4" width="266" height="182" rx="14" fill="var(--c-basic-soft)"/>
      <text x="18" y="26" font-family="Archivo, sans-serif" font-weight="700" font-size="13" fill="var(--c-basic)">Single-celled · external environment</text>
      <path d="M95 112c-14-26 10-50 36-42 20-14 52-4 50 22 18 14 10 44-14 46-12 18-44 16-52 0-22 0-30-14-20-26z" fill="var(--paper)" stroke="var(--c-basic)" stroke-width="2"/>
      <circle cx="140" cy="110" r="10" fill="var(--c-basic)" opacity=".35"/>
      ${['M28 66L80 94', 'M250 68L198 96', 'M100 150L46 178', 'M184 142L240 170'].map((d) => `<path d="${d}" stroke="var(--c-basic)" stroke-width="2" marker-end="url(#ok)" fill="none"/>`).join('')}
      <text x="22" y="62" font-family="JetBrains Mono, monospace" font-size="10.5" fill="var(--muted)">nutrients, O₂</text>
      <text x="196" y="182" font-family="JetBrains Mono, monospace" font-size="10.5" fill="var(--muted)">waste, CO₂</text><text x="180" y="62" font-family="JetBrains Mono, monospace" font-size="10.5" fill="var(--muted)">nutrients, O₂</text><text x="20" y="182" font-family="JetBrains Mono, monospace" font-size="10.5" fill="var(--muted)">waste, CO₂</text>
      <rect x="290" y="4" width="266" height="182" rx="14" fill="var(--chip)"/>
      <text x="304" y="26" font-family="Archivo, sans-serif" font-weight="700" font-size="13" fill="var(--muted)">Multicellular · external environment</text>
      <rect x="322" y="40" width="204" height="132" rx="22" fill="var(--c-clin-soft)" stroke="var(--c-clin)" stroke-width="2"/>
      <text x="424" y="160" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="var(--c-clin)">ECF ≈ sea water</text>
      ${[[360, 78], [404, 70], [450, 82], [494, 74], [372, 120], [418, 114], [462, 124], [500, 116]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="15" fill="var(--paper)" stroke="var(--c-clin)" stroke-width="1.6"/><circle cx="${x}" cy="${y}" r="4.5" fill="var(--c-clin)" opacity=".4"/>`).join('')}
      <defs><marker id="ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--c-basic)"/></marker></defs>
    </svg>
    <p class="small muted" style="margin:8px 0 14px">${REF('On the left, the amoeba exchanges nutrients and waste directly with the external environment. On the right, the cells have no contact with the external environment; the extracellular fluid (ECF) surrounding them is what is regulated. [[K1 s. 2]]')}</p>
    <div class="viz-head"><span class="small muted">Regulated variables: press an indicator</span><button type="button" class="btn ghost" data-a="boz">Add a disturbance</button></div>
    <div class="gosterge">${G.map(([k], i) => `<button type="button" class="gst" data-i="${i}"><b>${k}</b><span class="trk"><i class="band"></i><i class="ign"></i></span><span class="dur">at set point</span></button>`).join('')}</div>
    <p class="viz-cap" aria-live="polite"></p>`;
    const gst = [...el.querySelectorAll('.gst')], cap = el.querySelector('.viz-cap');
    const d = G.map(() => 0), ph = G.map((_, i) => i * 1.7), w = G.map((_, i) => 0.9 + i * 0.23);
    let t = 0, sec = 0, son = -1;
    const show = (i) => { sec = i; gst.forEach((g, j) => g.classList.toggle('on', j === i)); cap.innerHTML = `<b>${G[i][0]}.</b> ${REF(G[i][1])}`; };
    el.addEventListener('click', (e) => {
      if (e.target.closest('.ref')) return;
      const g = e.target.closest('.gst'); if (g) { show(+g.dataset.i); return; }
      if (e.target.closest('[data-a="boz"]')) { son = (son + 1 + Math.floor(Math.random() * 3)) % G.length; d[son] = (Math.random() < 0.5 ? -1 : 1) * 34; show(son); }
    });
    show(0);
    const draw = () => gst.forEach((g, i) => {
      const x = clamp(50 + (RM ? 0 : 3.5 * Math.sin(t * w[i] + ph[i])) + d[i], 3, 97);
      g.querySelector('.ign').style.left = x + '%';
      const off = Math.abs(d[i]) > 6;
      g.classList.toggle('bozuk', off);
      g.querySelector('.dur').textContent = off ? 'correcting…' : 'at set point';
    });
    draw();
    return ticker(el, (dt) => { t += dt; d.forEach((v, i) => { d[i] = v * Math.exp(-dt / 1.3); }); draw(); });
  };

  /* ---------- Bölüm 1: yerel (intrinsik) kontrol: çalışan kas ---------- */
  VIZ.yerel = (el) => {
    el.innerHTML = `<div class="viz-head"><h3>Local control in working muscle</h3><button type="button" class="btn play">Start exercise</button></div>
      <div class="yerel">
        <svg class="yerel-svg" viewBox="0 0 440 220" role="img" aria-label="Arteriole and skeletal muscle: in exercise metabolites accumulate, the arteriole dilates and blood flow rises">
          <text x="14" y="22" font-family="Archivo, sans-serif" font-weight="700" font-size="13" fill="var(--muted)">Arteriole</text>
          <path class="y-ust" fill="none" stroke="var(--crit)" stroke-width="5" stroke-linecap="round"/>
          <path class="y-alt" fill="none" stroke="var(--crit)" stroke-width="5" stroke-linecap="round"/>
          <g class="y-kan"></g>
          <rect x="70" y="104" width="340" height="104" rx="14" fill="var(--crit-soft)" stroke="var(--line)"/>
          ${Array.from({ length: 16 }, (_, i) => `<line x1="${86 + i * 20}" x2="${86 + i * 20}" y1="112" y2="200" stroke="var(--crit)" stroke-opacity=".22" stroke-width="7" stroke-linecap="round"/>`).join('')}
          <text x="84" y="128" font-family="Archivo, sans-serif" font-weight="700" font-size="13" fill="var(--ink)">Skeletal muscle</text>
          <g class="y-met"></g>
        </svg>
        <div class="yerel-bar">${['Muscle O₂', 'Metabolites (K⁺, AMP, H⁺)', 'Arteriole diameter', 'Blood flow'].map((k, i) => `<div class="yb"><span>${k}</span><span class="trk"><i data-i="${i}"></i></span></div>`).join('')}</div>
      </div>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot">${REF('The model is schematic: demand, flow and metabolite level are in relative units. The mechanism is the example in the book. [[K1 s. 3]]')}</p>`;
    const ust = el.querySelector('.y-ust'), alt = el.querySelector('.y-alt'), kan = el.querySelector('.y-kan'), met = el.querySelector('.y-met'), cap = el.querySelector('.viz-cap'), play = el.querySelector('.play');
    const bars = [...el.querySelectorAll('.yb i')];
    const NK = 14, NM = 18, ETK = ['K⁺', 'AMP', 'H⁺'];
    kan.innerHTML = Array.from({ length: NK }, () => '<ellipse rx="7" ry="4" fill="var(--crit)"/>').join('');
    met.innerHTML = Array.from({ length: NM }, (_, i) => `<text font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="var(--warn)">${ETK[i % 3]}</text>`).join('');
    const kc = [...kan.children], mc = [...met.children];
    const kx = kc.map((_, i) => (i / NK) * 440), my = mc.map((_, i) => ({ x: 96 + ((i * 53) % 300), y: 172 + ((i * 29) % 28), p: (i * 0.37) % 1 }));
    let E = 0, O = 0.75, M = 0, r = 1, tE = 0, last = '';
    const draw = () => {
      const R = 10 * r, yc = 60;
      ust.setAttribute('d', `M10 ${yc - R} H430`); alt.setAttribute('d', `M10 ${yc + R} H260 Q270 ${yc + R} 270 ${yc + R + 8} V104 M290 104 V${yc + R + 8} Q290 ${yc + R} 300 ${yc + R} H430`);
      kc.forEach((c, i) => c.setAttribute('transform', `translate(${kx[i]},${yc + ((i % 3) - 1) * R * 0.45})`));
      mc.forEach((m, i) => { const v = i < Math.round(M * 10); m.setAttribute('opacity', v ? 0.95 : 0); const q = my[i]; m.setAttribute('x', q.x); m.setAttribute('y', q.y - q.p * 28); });
      const F = r * r;
      [O, clamp(M / 1.6, 0, 1), clamp((r - 1) / 1, 0, 1), clamp(F / 3, 0, 1)].forEach((v, i) => { bars[i].style.width = (v * 100).toFixed(1) + '%'; });
      let c;
      if (!E && r < 1.04) c = '<b>Rest.</b> O₂ delivery matches consumption; the arteriole is at its basal diameter.';
      else if (E && tE < 1.6) c = '<b>Exercise has started.</b> The muscle consumes O₂ rapidly and muscle O₂ tension falls. [[K1 s. 3]]';
      else if (E && r < 1.3) c = '<b>Metabolites accumulate.</b> K⁺, AMP and H⁺ reach the vessels supplying the muscle. [[K1 s. 3]]';
      else if (E) c = '<b>Vasodilatation.</b> The arteriole dilates, blood flow and therefore O₂ delivery increase; muscle O₂ rises to a new equilibrium. This is control intrinsic to the organ itself. [[K1 s. 3]]';
      else c = '<b>Exercise has ended.</b> Metabolites are cleared and the arteriole returns to its basal diameter.';
      if (c !== last) { cap.innerHTML = REF(c); last = c; }
    };
    play.addEventListener('click', () => { E = E ? 0 : 1; tE = 0; play.textContent = E ? 'End exercise' : 'Start exercise'; });
    draw();
    return ticker(el, (dt) => {
      tE += dt;
      const D = 1 + 2 * E, F = r * r;
      const Ot = clamp(0.75 + 0.25 * (F - D), 0.05, 1), Mt = Math.max(0, (0.75 - O) * 4), rt = 1 + 0.55 * M;
      O += (Ot - O) * (1 - Math.exp(-dt / 1.1)); M += (Mt - M) * (1 - Math.exp(-dt / 1.0)); r += (rt - r) * (1 - Math.exp(-dt / 1.4));
      const v = 40 * F * (RM ? 0 : 1);
      kx.forEach((x, i) => { kx[i] = (x + v * dt) % 440; });
      my.forEach((q) => { q.p = (q.p + dt * 0.35) % 1; });
      draw();
    });
  };

  /* ---------- Bölüm 1: negatif geri bildirim: PaCO₂ döngüsü ---------- */
  VIZ.geribildirim = (el) => {
    const SP = 5.3, K = 0.11506, V0 = (K * 200) / SP, G = 8, TP = 15, TV = 4, PEN = 120, DT = 0.25;
    const N = [
      { x: 200, y: 38, k: 'Variable: PaCO₂', s: ['set point ' + fmt(SP) + ' kPa'] },
      { x: 312, y: 150, k: 'Sensor', s: ['medullary centre', 'chemoreceptors'] },
      { x: 200, y: 262, k: 'Control centre', s: ['medulla: solunum merkezi', 'compares with the set point'] },
      { x: 88, y: 150, k: 'Effector', s: ['respiratory muscles:', 'tidal volume and respiratory rate ↑'] },
    ];
    const box = (n, i) => `<g class="fb-n" data-i="${i}"><rect x="${n.x - 88}" y="${n.y - 30}" width="176" height="${n.s.length > 1 ? 62 : 48}" rx="10"/><text x="${n.x}" y="${n.y - 10}" text-anchor="middle" class="fb-k">${n.k}</text>${n.s.map((s, j) => `<text x="${n.x}" y="${n.y + 7 + j * 14}" text-anchor="middle" class="fb-s">${s}</text>`).join('')}</g>`;
    const ARC = ['M282 52 Q330 80 318 112', 'M318 190 Q320 240 282 262', 'M118 262 Q78 240 82 190', 'M82 112 Q74 70 118 52'];
    el.innerHTML = `<div class="fb">
      <svg class="fb-loop" viewBox="0 0 400 310" role="img" aria-label="Negative feedback loop for PaCO₂: sensor, control centre, effector">
        <defs><marker id="fbok" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--accent)"/></marker></defs>
        ${ARC.map((d) => `<path class="fb-a" d="${d}" marker-end="url(#fbok)"/>`).join('')}
        ${N.map(box).join('')}
        <text x="200" y="162" text-anchor="middle" class="fb-mid">−</text>
      </svg>
      <div>
        <svg class="fb-chart" viewBox="0 0 420 230" role="img" aria-label="Change in PaCO₂ and alveolar ventilation over time">
          <rect x="44" y="12" width="330" height="180" rx="6" fill="var(--bg)" stroke="var(--line)"/>
          <line class="fb-sp" x1="44" x2="374"/><text class="fb-spl" x="50">set point</text>
          <text class="fb-ax" x="38" y="16" text-anchor="end">8.5</text><text class="fb-ax" x="38" y="196" text-anchor="end">4</text>
          <text class="fb-ax" x="380" y="16">12</text><text class="fb-ax" x="380" y="196">0</text>
          <text class="fb-ax" x="44" y="212">−${PEN} s</text><text class="fb-ax" x="374" y="212" text-anchor="end">now</text>
          <polyline class="fb-p"/><polyline class="fb-v"/>
          <text class="fb-lp" x="50" y="226">— PaCO₂ (kPa, left)</text><text class="fb-lv" x="230" y="226">— V̇A (L/min, right)</text>
        </svg>
        <div class="fb-oku"></div>
      </div>
    </div>
    <div class="btn-row" style="margin-top:10px">
      <div class="seg" role="group" aria-label="Feedback"><button type="button" data-fb="1" aria-pressed="true">Feedback on</button><button type="button" data-fb="0" aria-pressed="false">Off</button></div>
      <button type="button" class="btn" data-a="co2">Increase CO₂ production</button>
      <button type="button" class="btn ghost" data-a="62">Start PaCO₂ at 6.2 kPa</button>
      <button type="button" class="btn ghost" data-a="sif">Reset</button>
    </div>
    <p class="viz-cap" aria-live="polite"></p>
    <p class="viz-foot">${REF('Model: PaCO₂ ≈ 0.115 × V̇CO₂ / V̇A (kPa; mL/min; L/min) and simple proportional control (gain 8 L/min/kPa). Time constants and numbers are approximate and for teaching. The elements of the loop and the 6.2 kPa example are from the book. [[K1 s. 3–4]]')}</p>`;
    const $ = (s) => el.querySelector(s);
    const Y = (p) => 192 - ((p - 4) / 4.5) * 180, YV = (v) => 192 - (v / 12) * 180;
    $('.fb-sp').setAttribute('y1', Y(SP)); $('.fb-sp').setAttribute('y2', Y(SP)); $('.fb-spl').setAttribute('y', Y(SP) - 5);
    const nodes = [...el.querySelectorAll('.fb-n')], arcs = [...el.querySelectorAll('.fb-a')], oku = $('.fb-oku'), cap = $('.viz-cap'), co2b = $('[data-a="co2"]');
    let P = SP, V = V0, VCO2 = 200, fb = true, acc = 0, off = 0, last = '';
    const hp = [], hv = [];
    for (let i = 0; i <= PEN / DT; i++) { hp.push(P); hv.push(V); }
    const step = (dt) => {
      const Vt = fb ? Math.max(1, V0 + G * (P - SP)) : V0;
      V += (Vt - V) * (1 - Math.exp(-dt / TV));
      const Peq = (K * VCO2) / V;
      P += (Peq - P) * (1 - Math.exp(-dt / TP));
    };
    const draw = () => {
      const pts = (arr, f) => arr.map((v, i) => (44 + (i / (arr.length - 1)) * 330).toFixed(1) + ',' + f(v).toFixed(1)).join(' ');
      $('.fb-p').setAttribute('points', pts(hp, (v) => Y(clamp(v, 4, 8.5))));
      $('.fb-v').setAttribute('points', pts(hv, (v) => YV(clamp(v, 0, 12))));
      const e = P - SP, akt = fb && Math.abs(e) > 0.06;
      nodes.forEach((n, i) => n.classList.toggle('on', i === 0 ? Math.abs(e) > 0.06 : akt));
      arcs.forEach((a) => { a.classList.toggle('on', akt); a.style.strokeDashoffset = -off; });
      oku.innerHTML = `<span><b>${fmt(P, 2)}</b> kPa PaCO₂</span><span><b>${fmt(V)}</b> L/min V̇A</span><span><b>${VCO2}</b> mL/min V̇CO₂</span><span><b>${e >= 0 ? '+' : '−'}${fmt(Math.abs(e), 2)}</b> kPa difference</span>`;
      let c;
      if (Math.abs(e) <= 0.06) c = VCO2 > 200 && fb ? '<b>New equilibrium.</b> CO₂ production is high, but the increased ventilation keeps PaCO₂ close to the set point (with proportional control a small difference remains).' : '<b>At set point.</b> The sensed PaCO₂ equals the set point; ventilation is at its basal level.';
      else if (!fb) c = e > 0 ? '<b>Feedback off.</b> Ventilation does not change; PaCO₂ drifts slowly on its own to the level determined only by CO₂ production and basal ventilation.' : '<b>Feedback off.</b> Ventilation is fixed.';
      else if (e > 0) c = '<b>PaCO₂ high.</b> Central chemoreceptors detect the rise; the respiratory centre compares the value with the set point and signals the respiratory muscles; tidal volume and respiratory rate increase, alveolar ventilation rises and PaCO₂ falls. [[K1 s. 3–4]]';
      else c = '<b>PaCO₂ low.</b> The same loop works in the opposite direction: ventilation falls.';
      if (c !== last) { cap.innerHTML = REF(c); last = c; }
    };
    el.addEventListener('click', (e) => {
      const f = e.target.closest('[data-fb]');
      if (f) { fb = f.dataset.fb === '1'; el.querySelectorAll('[data-fb]').forEach((b) => b.setAttribute('aria-pressed', String(b === f))); return; }
      const a = e.target.closest('[data-a]'); if (!a) return;
      if (a.dataset.a === 'co2') { VCO2 = VCO2 > 200 ? 200 : 300; co2b.textContent = VCO2 > 200 ? 'Return CO₂ production to normal' : 'Increase CO₂ production'; }
      if (a.dataset.a === '62') P = 6.2;
      if (a.dataset.a === 'sif') { P = SP; V = V0; VCO2 = 200; co2b.textContent = 'Increase CO₂ production'; hp.fill(P); hv.fill(V); }
    });
    draw();
    return ticker(el, (dt) => {
      const sim = dt * 6; off = (off + dt * 30) % 1000; acc += sim;
      while (acc >= DT) { step(DT); hp.push(P); hv.push(V); hp.shift(); hv.shift(); acc -= DT; }
      draw();
    });
  };

  /* ---------- Bölüm 1: pozitif geri bildirim ---------- */
  VIZ.pozitif = (el) => {
    const DONGU = {
      dogum: { n: ['The baby\'s head stretches the cervix', 'Nerve impulses from the cervix to the brain', 'Oxytocin is released from the pituitary', 'Uterine contractions strengthen'], m: 'Oxytocin', renk: 'var(--c-clin)', artan: true,
        son: '<b>The baby is born.</b> The cervix is no longer stretched and the cycle stops by itself. [[K1 s. 4]]', cap: 'With each cycle, oxytocin levels rise and contractions grow stronger, amplifying the initial stimulus. [[K1 s. 4]]' },
      kanama: { n: ['Arterial blood pressure falls', 'Organ blood flow falls', 'Tissue hypoxia', 'Vascular beds dilate'], m: 'Arterial pressure', renk: 'var(--crit)', artan: false,
        son: '<b>Vicious cycle.</b> Pathological positive feedback is uncontrolled and can be fatal. [[K1 s. 5]]', cap: 'Decompensated haemorrhage: with each turn the pressure falls a little further. [[K1 s. 5]]' },
    };
    el.innerHTML = `<div class="viz-head"><div class="seg" role="group" aria-label="View"><button type="button" data-g="dogum" aria-pressed="true">Labour</button><button type="button" data-g="kanama" aria-pressed="false">Decompensated haemorrhage</button><button type="button" data-g="kars" aria-pressed="false">Negative and positive</button></div><button type="button" class="btn ghost play">Replay</button></div>
      <div class="pz-sahne"></div>
      <p class="viz-cap" aria-live="polite"></p>`;
    const sahne = el.querySelector('.pz-sahne'), cap = el.querySelector('.viz-cap');
    let g = 'dogum', t = 0, last = '';
    const CXc = 260, CYc = 140, RR = 104, POS = [[CXc, CYc - RR], [CXc + RR * 1.55, CYc], [CXc, CYc + RR], [CXc - RR * 1.55, CYc]];
    const kur = () => {
      t = 0; last = '';
      el.querySelectorAll('[data-g]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.g === g)));
      if (g === 'kars') {
        sahne.innerHTML = `<svg class="pz-svg" viewBox="0 0 520 280" role="img" aria-label="Negative feedback damps the deviation, positive feedback amplifies it, limited positive feedback makes a brief burst and fades">
          <rect x="46" y="14" width="452" height="220" rx="6" fill="var(--bg)" stroke="var(--line)"/>
          <line x1="46" x2="498" y1="160" y2="160" stroke="var(--muted)" stroke-dasharray="4 4"/>
          <text x="40" y="164" text-anchor="end" class="fb-ax">set point</text><text x="40" y="20" text-anchor="end" class="fb-ax">deviation</text>
          <polyline class="pz-c neg"/><polyline class="pz-c poz"/><polyline class="pz-c sin"/>
          <text x="54" y="256" class="pz-l neg">— negative: fades</text><text x="210" y="256" class="pz-l poz">— positive: grows</text><text x="350" y="256" class="pz-l sin">— positive + brake</text>
        </svg>`;
      } else {
        const D = DONGU[g];
        sahne.innerHTML = `<div class="pz-wrap"><svg class="pz-svg" viewBox="0 0 520 290" role="img" aria-label="${D.n.join(', ')}">
          <ellipse cx="${CXc}" cy="${CYc}" rx="${RR * 1.55}" ry="${RR}" fill="none" stroke="var(--line)" stroke-width="2"/>
          <circle class="pz-dot" r="9" fill="${D.renk}"/>
          ${D.n.map((s, i) => `<g class="pz-n" data-i="${i}"><rect x="${POS[i][0] - 96}" y="${POS[i][1] - 22}" width="192" height="44" rx="10"/><text x="${POS[i][0]}" y="${POS[i][1] + 5}" text-anchor="middle">${s}</text></g>`).join('')}
          <text x="${CXc}" y="${CYc + 6}" text-anchor="middle" class="pz-plus" fill="${D.renk}">+</text>
        </svg>
        <div class="pz-m"><span>${D.m}</span><span class="trk"><i></i></span><b class="pz-v"></b></div></div>`;
      }
    };
    const draw = () => {
      if (g === 'kars') {
        const T = Math.min(1, t / 5), n = 120;
        const pts = (f) => Array.from({ length: Math.max(2, Math.round(n * T)) }, (_, i) => { const x = i / n; const y = f(x); return (46 + x * 452).toFixed(1) + ',' + (160 - clamp(y, -0.25, 1.05) * 140).toFixed(1); }).join(' ');
        el.querySelector('.pz-c.neg').setAttribute('points', pts((x) => 0.5 * Math.exp(-x * 5) * Math.cos(x * 14)));
        el.querySelector('.pz-c.poz').setAttribute('points', pts((x) => 0.06 * Math.exp(x * 3.4)));
        el.querySelector('.pz-c.sin').setAttribute('points', pts((x) => (x < 0.1 ? 0 : x < 0.25 ? Math.pow((x - 0.1) / 0.15, 2) * 0.95 : 0.95 * Math.exp(-(x - 0.25) * 9) - 0.12 * Math.sin(Math.min(1, (x - 0.25) * 4) * Math.PI))));
        const c = '<b>Comparison.</b> Negative feedback reduces the deviation, bringing the variable back towards its set point. Positive feedback makes the deviation progressively larger. In physiology, positive loops are usually limited by a simultaneous negative control: in the action potential, Na⁺ channels inactivate within a short time and depolarisation does not continue. [[K1 s. 4–5]] (The curves are schematic.)';
        if (c !== last) { cap.innerHTML = REF(c); last = c; }
        return;
      }
      const D = DONGU[g], tur = 4, sure = 2.4, T = Math.min(tur * sure, t), lap = Math.floor(T / sure), f = (T % sure) / sure, bitti = t >= tur * sure;
      const a = -Math.PI / 2 + (bitti ? 0 : f) * Math.PI * 2;
      const dot = el.querySelector('.pz-dot');
      dot.setAttribute('cx', CXc + Math.cos(a) * RR * 1.55); dot.setAttribute('cy', CYc + Math.sin(a) * RR);
      dot.setAttribute('opacity', bitti ? 0 : 1);
      const k = Math.floor(((bitti ? 0 : f) * 4 + 0.5)) % 4;
      el.querySelectorAll('.pz-n').forEach((n, i) => n.classList.toggle('on', !bitti && i === k));
      const seviye = D.artan ? clamp(0.18 + lap * 0.2 + f * 0.2, 0, 1) : clamp(0.82 - lap * 0.17 - f * 0.17, 0.08, 1);
      el.querySelector('.pz-m i').style.width = (seviye * 100).toFixed(0) + '%';
      el.querySelector('.pz-m i').style.background = D.renk;
      el.querySelector('.pz-v').textContent = D.artan ? (lap + 1) + '. tur' : '≈ ' + Math.round(40 + seviye * 60) + ' mmHg';
      const c = bitti ? D.son : D.cap + (D.artan ? '' : ' (The numbers are schematic.)');
      if (c !== last) { cap.innerHTML = REF(c); last = c; }
    };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-g]'); if (b) { g = b.dataset.g; kur(); draw(); return; }
      if (e.target.closest('.play')) { t = 0; }
    });
    kur(); if (RM) t = 99; draw();
    return ticker(el, (dt) => { if (t < 12) { t += dt; draw(); } });
  };

  /* ---------- bölüm tamamlama ---------- */
  const ANAHTAR = 'edaic-fizyoloji-tamam';
  VIZ.tamam = (el) => {
    const no = el.dataset.bolum, AN = el.dataset.modul ? `edaic-${el.dataset.modul}-tamam` : ANAHTAR, durum = store.get(AN) || {};
    const ciz = () => { el.innerHTML = `<button type="button" class="btn ${durum[no] ? '' : 'ghost'} tamam-b" aria-pressed="${!!durum[no]}">${durum[no] ? '✓ I have completed this chapter' : 'Mark this chapter as completed'}</button>`; };
    el.addEventListener('click', (e) => { if (!e.target.closest('.tamam-b')) return; if (durum[no]) delete durum[no]; else durum[no] = true; store.set(AN, durum); ciz(); });
    ciz();
    return () => {};
  };

  /* ---------- fizyoloji içindekiler ---------- */
  VIZ.icindekiler = (el) => {
    const F = window.FIZYOLOJI, durum = store.get(ANAHTAR) || {};
    const HZ = window.FIZ_HAZIR || [], pad = (n) => String(n).padStart(2, '0');
    const hazirMi = (no) => !!SAYFALAR['dersler/fizyoloji/' + pad(no)] || HZ.includes(pad(no));
    const top = F.kisimlar.reduce((a, k) => a + k.b.length, 0), yaz = F.kisimlar.reduce((a, k) => a + k.b.filter(([no]) => hazirMi(no)).length, 0), bit = Object.keys(durum).length;
    const ek = (no) => F.ekler.filter((x) => x.sonra === no).map((x) => {
      const id = 'ek' + pad(x.sonra), hz = HZ.includes(id), tm = durum[id];
      const ic = `<span class="no">Supplement</span><span class="ad">${esc(x.ad)}</span><span class="sy">K2 p. ${x.s}</span><span class="st ${hz ? (tm ? 'ok' : 'hazir') : ''}">${hz ? (tm ? '✓ completed' : 'ready') : 'pending'}</span>`;
      return hz ? `<li class="icd-ek icd-h"><a href="#/dersler/fizyoloji/${id}">${ic}</a></li>` : `<li class="icd-ek">${ic}</li>`;
    }).join('');
    el.innerHTML = `<div class="chk-prog"><span>${yaz}/${top} chapters ready · you have completed ${bit}</span><span class="trk"><span class="fl" style="width:${(yaz / top) * 100}%"></span></span></div>
      ${F.kisimlar.map((k, ki) => `<details class="acc icd"${ki === 0 ? ' open' : ''}><summary>Part ${k.no} · ${esc(k.ad)} <span class="small muted" style="margin-left:auto;margin-right:12px;font-weight:500">${k.b.length} chapters</span></summary><div class="acc-b"><ol class="icd-l">${k.b.map(([no, ad, s]) => {
        const hazir = hazirMi(no), id = String(no).padStart(2, '0');
        const icerik = `<span class="no">${no}</span><span class="ad">${esc(ad)}</span><span class="sy">K1 s. ${s}</span><span class="st ${hazir ? (durum[no] ? 'ok' : 'hazir') : ''}">${hazir ? (durum[no] ? '✓ completed' : 'ready') : 'pending'}</span>`;
        return (hazir ? `<li class="icd-h"><a href="#/dersler/fizyoloji/${id}">${icerik}</a></li>` : `<li>${icerik}</li>`) + ek(no);
      }).join('')}</ol></div></details>`).join('')}
      <p class="viz-foot">${REF('Chapter order and page numbers follow K1 [[K1]]. Lessons labelled "Supplement" are selected from K2 [[K2]] and follow the relevant chapter.')}</p>`;
    return () => {};
  };

  /* ---------- farmakoloji içindekiler: kısım → kitap bölümü → ders (uzun bölümler birden çok derse bölünür) ---------- */
  VIZ.farIcindekiler = (el) => {
    const F = window.FARMAKOLOJI, durum = store.get('edaic-farmakoloji-tamam') || {};
    const HZ = window.FAR_HAZIR || [];
    const hazirMi = (id) => !!SAYFALAR['dersler/farmakoloji/' + id] || HZ.includes(id);
    const dersler = F.kisimlar.flatMap((k) => k.b.flatMap((b) => b[2]));
    const top = dersler.length, yaz = dersler.filter(([id]) => hazirMi(id)).length, bit = dersler.filter(([id]) => durum[id]).length;
    const satir = ([id, ad, s, e], tek) => {
      const hz = hazirMi(id), tm = durum[id];
      const ic = `<span class="no">${tek ? Number(id) : id}</span><span class="ad">${esc(ad)}</span><span class="sy">K3 s. ${s}–${e}</span><span class="st ${hz ? (tm ? 'ok' : 'hazir') : ''}">${hz ? (tm ? '✓ completed' : 'ready') : 'pending'}</span>`;
      return hz ? `<li class="icd-h${tek ? '' : ' icd-ek'}"><a href="#/dersler/farmakoloji/${id}">${ic}</a></li>` : `<li${tek ? '' : ' class="icd-ek"'}>${ic}</li>`;
    };
    el.innerHTML = `<div class="chk-prog"><span>${yaz}/${top} lessons ready · you have completed ${bit}</span><span class="trk"><span class="fl" style="width:${(yaz / top) * 100}%"></span></span></div>
      ${F.kisimlar.map((k, ki) => `<details class="acc icd"${ki === 0 ? ' open' : ''}><summary>Part ${k.no} · ${esc(k.ad)} <span class="small muted" style="margin-left:auto;margin-right:12px;font-weight:500">${k.b.length} chapters · ${k.b.reduce((a, b) => a + b[2].length, 0)} lessons</span></summary><div class="acc-b"><ol class="icd-l">${k.b.map(([no, ad, birim]) =>
        birim.length === 1 ? satir([birim[0][0], ad, birim[0][2], birim[0][3]], true)
          : `<li class="icd-bas"><span class="no">${no}</span><span class="ad"><b>${esc(ad)}</b></span><span class="sy">K3 pp. ${birim[0][2]}–${birim[birim.length - 1][3]}</span><span class="st">${birim.length} lessons</span></li>` + birim.map((x) => satir(x, false)).join('')
      ).join('')}</ol></div></details>`).join('')}
      <p class="viz-foot">${REF('Chapter order follows K3 [[K3]]; pages refer to the Turkish study translation (they do not match the original edition); long chapters are split into several lessons according to the book\'s own headings.')}</p>`;
    return () => {};
  };

  /* ---------- anatomi içindekiler: kitap bölümü → ders ---------- */
  VIZ.anIcindekiler = (el) => {
    const A = window.ANATOMI, durum = store.get('edaic-anatomi-tamam') || {};
    const HZ = window.AN_HAZIR || [];
    const hazirMi = (id) => !!SAYFALAR['dersler/anatomi/' + id] || HZ.includes(id);
    const dersler = A.bolumler.flatMap((b) => b[2]);
    const top = dersler.length, yaz = dersler.filter(([id]) => hazirMi(id)).length, bit = dersler.filter(([id]) => durum[id]).length;
    const satir = ([id, ad, s, e, kk]) => {
      const hz = hazirMi(id), tm = durum[id];
      const ic = `<span class="no">${id}</span><span class="ad">${esc(ad)}</span><span class="sy">K5 s. ${s}–${e}</span><span class="st ${hz ? (tm ? 'ok' : 'hazir') : ''}">${hz ? (tm ? '✓ completed' : 'ready') : 'pending'}</span>`;
      return hz ? `<li class="icd-h"><a href="#/dersler/anatomi/${id}">${ic}</a></li>` : `<li>${ic}</li>`;
    };
    el.innerHTML = `<div class="chk-prog"><span>${yaz}/${top} lessons ready · you have completed ${bit}</span><span class="trk"><span class="fl" style="width:${(yaz / top) * 100}%"></span></span></div>
      ${A.bolumler.map(([no, ad, birim], bi) => `<details class="acc icd"${bi === 0 ? ' open' : ''}><summary>Chapter ${no} · ${esc(ad)} <span class="small muted" style="margin-left:auto;margin-right:12px;font-weight:500">${birim.length} lessons</span></summary><div class="acc-b"><ol class="icd-l">${birim.map(satir).join('')}</ol></div></details>`).join('')}
      <p class="viz-foot">${REF('Chapter order follows K5 [[K5]]; long chapters are split into several lessons according to the book\'s own headings.')}</p>`;
    return () => {};
  };
  /* ---------- fizik içindekiler: kitap bölümü → ders ---------- */
  VIZ.fkIcindekiler = (el) => {
    const A = window.FIZIK, durum = store.get('edaic-fizik-tamam') || {};
    const HZ = window.FK_HAZIR || [];
    const hazirMi = (id) => !!SAYFALAR['dersler/fizik/' + id] || HZ.includes(id);
    const dersler = A.bolumler.flatMap((b) => b[2]);
    const top = dersler.length, yaz = dersler.filter(([id]) => hazirMi(id)).length, bit = dersler.filter(([id]) => durum[id]).length;
    const satir = ([id, ad, s, e, kk]) => {
      const hz = hazirMi(id), tm = durum[id];
      const ic = `<span class="no">${id}</span><span class="ad">${esc(ad)}</span><span class="sy">K6 s. ${s}–${e}</span><span class="st ${hz ? (tm ? 'ok' : 'hazir') : ''}">${hz ? (tm ? '✓ completed' : 'ready') : 'pending'}</span>`;
      return hz ? `<li class="icd-h"><a href="#/dersler/fizik/${id}">${ic}</a></li>` : `<li>${ic}</li>`;
    };
    el.innerHTML = `<div class="chk-prog"><span>${yaz}/${top} lessons ready · you have completed ${bit}</span><span class="trk"><span class="fl" style="width:${(yaz / top) * 100}%"></span></span></div>
      ${A.bolumler.map(([no, ad, birim], bi) => `<details class="acc icd"${bi === 0 ? ' open' : ''}><summary>Chapter ${no} · ${esc(ad)} <span class="small muted" style="margin-left:auto;margin-right:12px;font-weight:500">${birim.length} lessons</span></summary><div class="acc-b"><ol class="icd-l">${birim.map(satir).join('')}</ol></div></details>`).join('')}
      <p class="viz-foot">${REF('Chapter order follows K6 [[K6]]; long chapters are split into several lessons according to the book\'s own headings.')}</p>`;
    return () => {};
  };
  /* ---------- klinik içindekiler: kitap bölümü → ders ---------- */
  VIZ.klIcindekiler = (el) => {
    const A = window.KLINIK, durum = store.get('edaic-klinik-tamam') || {};
    const HZ = window.KL_HAZIR || [];
    const hazirMi = (id) => !!SAYFALAR['dersler/klinik/' + id] || HZ.includes(id);
    const dersler = A.bolumler.flatMap((b) => b[2]);
    const top = dersler.length, yaz = dersler.filter(([id]) => hazirMi(id)).length, bit = dersler.filter(([id]) => durum[id]).length;
    const satir = ([id, ad, s, e, kk]) => {
      const hz = hazirMi(id), tm = durum[id];
      const ic = `<span class="no">${id}</span><span class="ad">${esc(ad)}</span><span class="sy">${kk || 'K7'} s. ${s}–${e}</span><span class="st ${hz ? (tm ? 'ok' : 'hazir') : ''}">${hz ? (tm ? '✓ completed' : 'ready') : 'pending'}</span>`;
      return hz ? `<li class="icd-h"><a href="#/dersler/klinik/${id}">${ic}</a></li>` : `<li>${ic}</li>`;
    };
    el.innerHTML = `<div class="chk-prog"><span>${yaz}/${top} lessons ready · you have completed ${bit}</span><span class="trk"><span class="fl" style="width:${(yaz / top) * 100}%"></span></span></div>
      ${A.bolumler.map(([no, ad, birim], bi) => `<details class="acc icd"${bi === 0 ? ' open' : ''}><summary>Chapter ${no} · ${esc(ad)} <span class="small muted" style="margin-left:auto;margin-right:12px;font-weight:500">${birim.length} lessons</span></summary><div class="acc-b"><ol class="icd-l">${birim.map(satir).join('')}</ol></div></details>`).join('')}
      <p class="viz-foot">${REF('Chapter order follows K7 [[K7]]; long chapters are split into several lessons according to the book\'s own headings.')}</p>`;
    return () => {};
  };
  /* ---------- yoğun bakım içindekiler: kitap bölümü → ders ---------- */
  VIZ.ybIcindekiler = (el) => {
    const A = window.YOGUN, durum = store.get('edaic-yogun-tamam') || {};
    const HZ = window.YB_HAZIR || [];
    const hazirMi = (id) => !!SAYFALAR['dersler/yogun/' + id] || HZ.includes(id);
    const dersler = A.bolumler.flatMap((b) => b[2]);
    const top = dersler.length, yaz = dersler.filter(([id]) => hazirMi(id)).length, bit = dersler.filter(([id]) => durum[id]).length;
    const satir = ([id, ad, s, e, kk]) => {
      const hz = hazirMi(id), tm = durum[id];
      const ic = `<span class="no">${id}</span><span class="ad">${esc(ad)}</span><span class="sy">${kk || 'K7'} s. ${s}–${e}</span><span class="st ${hz ? (tm ? 'ok' : 'hazir') : ''}">${hz ? (tm ? '✓ completed' : 'ready') : 'pending'}</span>`;
      return hz ? `<li class="icd-h"><a href="#/dersler/yogun/${id}">${ic}</a></li>` : `<li>${ic}</li>`;
    };
    el.innerHTML = `<div class="chk-prog"><span>${yaz}/${top} lessons ready · you have completed ${bit}</span><span class="trk"><span class="fl" style="width:${(yaz / top) * 100}%"></span></span></div>
      ${A.bolumler.map(([no, ad, birim], bi) => `<details class="acc icd"${bi === 0 ? ' open' : ''}><summary>Chapter ${no} · ${esc(ad)} <span class="small muted" style="margin-left:auto;margin-right:12px;font-weight:500">${birim.length} lessons</span></summary><div class="acc-b"><ol class="icd-l">${birim.map(satir).join('')}</ol></div></details>`).join('')}
      <p class="viz-foot">${REF('Chapter order follows K7 [[K7]]; long chapters are split into several lessons according to the book\'s own headings.')}</p>`;
    return () => {};
  };
  /* ---------- güncel literatür içindekiler: kılavuz → ders: kitap bölümü → ders ---------- */
  VIZ.ltIcindekiler = (el) => {
    const A = window.LITERATUR, durum = store.get('edaic-literatur-tamam') || {};
    const HZ = window.LT_HAZIR || [];
    const hazirMi = (id) => !!SAYFALAR['dersler/literatur/' + id] || HZ.includes(id);
    const dersler = A.bolumler.flatMap((b) => b[2]);
    const top = dersler.length, yaz = dersler.filter(([id]) => hazirMi(id)).length, bit = dersler.filter(([id]) => durum[id]).length;
    const satir = ([id, ad, s, e, kd]) => {
      const hz = hazirMi(id), tm = durum[id];
      const ic = `<span class="no">${id}</span><span class="ad">${esc(ad)}</span><span class="sy">${kd} s. ${s}–${e}</span><span class="st ${hz ? (tm ? 'ok' : 'hazir') : ''}">${hz ? (tm ? '✓ completed' : 'ready') : 'pending'}</span>`;
      return hz ? `<li class="icd-h"><a href="#/dersler/literatur/${id}">${ic}</a></li>` : `<li>${ic}</li>`;
    };
    el.innerHTML = `<div class="chk-prog"><span>${yaz}/${top} lessons ready · you have completed ${bit}</span><span class="trk"><span class="fl" style="width:${(yaz / top) * 100}%"></span></span></div>
      ${A.bolumler.map(([no, ad, birim], bi) => `<details class="acc icd"${bi === 0 ? ' open' : ''}><summary>Chapter ${no} · ${esc(ad)} <span class="small muted" style="margin-left:auto;margin-right:12px;font-weight:500">${birim.length} lessons</span></summary><div class="acc-b"><ol class="icd-l">${birim.map(satir).join('')}</ol></div></details>`).join('')}
      <p class="viz-foot">${REF('Source details: Sources page; each lesson covers one guideline.')}</p>`;
    return () => {};
  };
  /* ---------- resüsitasyon içindekiler: kitap bölümü → ders ---------- */
  VIZ.rsIcindekiler = (el) => {
    const A = window.RESUS, durum = store.get('edaic-resus-tamam') || {};
    const HZ = window.RS_HAZIR || [];
    const hazirMi = (id) => !!SAYFALAR['dersler/resus/' + id] || HZ.includes(id);
    const dersler = A.bolumler.flatMap((b) => b[2]);
    const top = dersler.length, yaz = dersler.filter(([id]) => hazirMi(id)).length, bit = dersler.filter(([id]) => durum[id]).length;
    const satir = ([id, ad, s, e, kk]) => {
      const hz = hazirMi(id), tm = durum[id];
      const ic = `<span class="no">${id}</span><span class="ad">${esc(ad)}</span><span class="sy">${kk || 'K7'} s. ${s}–${e}</span><span class="st ${hz ? (tm ? 'ok' : 'hazir') : ''}">${hz ? (tm ? '✓ completed' : 'ready') : 'pending'}</span>`;
      return hz ? `<li class="icd-h"><a href="#/dersler/resus/${id}">${ic}</a></li>` : `<li>${ic}</li>`;
    };
    el.innerHTML = `<div class="chk-prog"><span>${yaz}/${top} lessons ready · you have completed ${bit}</span><span class="trk"><span class="fl" style="width:${(yaz / top) * 100}%"></span></span></div>
      ${A.bolumler.map(([no, ad, birim], bi) => `<details class="acc icd"${bi === 0 ? ' open' : ''}><summary>Chapter ${no} · ${esc(ad)} <span class="small muted" style="margin-left:auto;margin-right:12px;font-weight:500">${birim.length} lessons</span></summary><div class="acc-b"><ol class="icd-l">${birim.map(satir).join('')}</ol></div></details>`).join('')}
      <p class="viz-foot">${REF('Chapter order follows K7 [[K7]]; long chapters are split into several lessons according to the book\'s own headings.')}</p>`;
    return () => {};
  };
  /* ---------- ağrı içindekiler: kitap bölümü → ders ---------- */
  VIZ.agIcindekiler = (el) => {
    const A = window.AGRI, durum = store.get('edaic-agri-tamam') || {};
    const HZ = window.AG_HAZIR || [];
    const hazirMi = (id) => !!SAYFALAR['dersler/agri/' + id] || HZ.includes(id);
    const dersler = A.bolumler.flatMap((b) => b[2]);
    const top = dersler.length, yaz = dersler.filter(([id]) => hazirMi(id)).length, bit = dersler.filter(([id]) => durum[id]).length;
    const satir = ([id, ad, s, e, kk]) => {
      const hz = hazirMi(id), tm = durum[id];
      const ic = `<span class="no">${id}</span><span class="ad">${esc(ad)}</span><span class="sy">${kk || 'K7'} s. ${s}–${e}</span><span class="st ${hz ? (tm ? 'ok' : 'hazir') : ''}">${hz ? (tm ? '✓ completed' : 'ready') : 'pending'}</span>`;
      return hz ? `<li class="icd-h"><a href="#/dersler/agri/${id}">${ic}</a></li>` : `<li>${ic}</li>`;
    };
    el.innerHTML = `<div class="chk-prog"><span>${yaz}/${top} lessons ready · you have completed ${bit}</span><span class="trk"><span class="fl" style="width:${(yaz / top) * 100}%"></span></span></div>
      ${A.bolumler.map(([no, ad, birim], bi) => `<details class="acc icd"${bi === 0 ? ' open' : ''}><summary>Chapter ${no} · ${esc(ad)} <span class="small muted" style="margin-left:auto;margin-right:12px;font-weight:500">${birim.length} lessons</span></summary><div class="acc-b"><ol class="icd-l">${birim.map(satir).join('')}</ol></div></details>`).join('')}
      <p class="viz-foot">${REF('Chapter order follows K7 [[K7]]; long chapters are split into several lessons according to the book\'s own headings.')}</p>`;
    return () => {};
  };
})();
