/* Bölüm 54 · İskelet kası · bileşenler (tarif: docs/tasarim/fiz54.md; K1 s. 239–245).
   Şematik modeller; sayılar kitaptan, süreler ve oranlar temsilîdir. */
(function () {
  'use strict';
  const { ticker, REF, RM } = window.VIZ_YARDIM;
  const VIZ = window.VIZ;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, f) => a + (b - a) * f;
  const fmt = (v, d = 1) => v.toFixed(d).replace('.', ',').replace('-', '−');
  const segH = (ad, key, opts, cur) => `<div class="seg" role="group" aria-label="${ad}">${opts.map(([v, l]) => `<button type="button" data-${key}="${v}" aria-pressed="${String(String(v) === String(cur))}">${l}</button>`).join('')}</div>`;
  const basSec = (el, key, v) => el.querySelectorAll(`[data-${key}]`).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset[key] === String(v))));
  const capSet = (el, html) => { const c = el.closest('.viz'); const p = c && c.querySelector('.viz-cap'); if (p) p.innerHTML = REF(html); };
  const tx = (x, y, t, cls = '', anc = '') => `<text x="${x}" y="${y}" class="f54-t ${cls}"${anc ? ` text-anchor="${anc}"` : ''}>${t}</text>`;

  /* Kapsayıcı genişliğine göre geniş/dar yerleşim; durum çağıranın kapanışında kalır */
  function comp(el, mk) {
    let nr = null, disp = null, ro = null;
    const go = () => {
      const n = !!(el.clientWidth && el.clientWidth < 560);
      if (n === nr) return;
      nr = n; if (disp) disp();
      el.classList.toggle('f54-dar', n);
      disp = mk(n) || (() => {});
    };
    go();
    if ('ResizeObserver' in window) { ro = new ResizeObserver(go); ro.observe(el); }
    return () => { if (ro) ro.disconnect(); if (disp) disp(); disp = null; };
  }

  /* Sarkomer çizimi (sarkomer, köprü, kuvvet bileşenleri ortak): Z diskleri x0 ve x1; A ve T piksel uzunluğu */
  const zig = (x, cy, hh) => { let d = `M${x} ${cy - hh}`; for (let i = 1; i <= 8; i++) d += `L${x + (i % 2 ? 4 : -4)} ${cy - hh + (i * 2 * hh) / 8}`; return `<path d="${d}" fill="none" stroke="var(--ink)" stroke-width="2.4"/>`; };
  function sarkG(x0, x1, cy, A, T, o = {}) {
    const mid = (x0 + x1) / 2, gap = o.gap || 22, sw = o.sw || 5;
    let s = '';
    const ty = [cy - gap, cy, cy + gap], my = [cy - gap / 2, cy + gap / 2];
    // ince filamanlar: soldan ve sağdan
    ty.forEach((y, i) => {
      const L = i % 2 === 0;
      const a = L ? x0 : x1 - T, b = L ? x0 + T : x1;
      s += `<line x1="${a}" y1="${y}" x2="${b}" y2="${y}" stroke="var(--c-basic)" stroke-width="${sw - 1.6}" stroke-linecap="round"/>`;
      const a2 = L ? x1 - T : x0, b2 = L ? x1 : x0 + T, y2 = y + gap / 2 + (i === 2 ? -gap * 1.5 : 0);
      void a2; void b2; void y2;
    });
    // diğer taraftan gelenler ara sıralarda
    [cy - gap * 1.5, cy - gap * 0.5, cy + gap * 0.5, cy + gap * 1.5].forEach((y, i) => {
      const L = i % 2 === 1;
      const a = L ? x0 : x1 - T, b = L ? x0 + T : x1;
      s += `<line x1="${a}" y1="${y}" x2="${b}" y2="${y}" stroke="var(--c-basic)" stroke-width="${sw - 1.6}" stroke-linecap="round" opacity=".9"/>`;
    });
    const t0 = mid - A / 2, t1 = mid + A / 2;
    my.forEach((y) => {
      s += `<line x1="${t0}" y1="${y}" x2="${t1}" y2="${y}" stroke="var(--accent)" stroke-width="${sw + 2.2}" stroke-linecap="round"/>`;
      for (let x = t0 + 8; x < t1 - 4; x += 9) {
        if (Math.abs(x - mid) < 5) continue;
        s += `<line x1="${x}" y1="${y}" x2="${x + (x < mid ? -4 : 4)}" y2="${y + (y < cy ? -9 : 9)}" stroke="var(--accent)" stroke-width="1.6" stroke-linecap="round"/>`;
      }
    });
    return s + zig(x0, cy, gap * 2) + zig(x1, cy, gap * 2);
  }
  /* aktin boncukları (Z diski ile birlikte) */
  const bead = (x, y, r, fill = 'var(--c-basic)') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="var(--paper)" stroke-width="1"/>`;

  /* ---------- 1 · Altı işlev ---------- */
  VIZ.f54_islev = (el) => {
    const IS = [
      ['hareket', 'Movimiento', 'Origen e inserción se acercan', '<b>Movimiento (locomoción).</b> Al contraerse el músculo, la distancia entre el origen y la inserción se acorta y la articulación se mueve. Seleccione otra función. [[K1 s. 239]]'],
      ['durus', 'Postura', 'Contracción tónica: sinergistas + antagonistas', '<b>Postura y estabilidad articular.</b> Se mantienen mediante la contracción continua (tónica) de numerosos grupos musculares sinergistas y antagonistas. [[K1 s. 239]]'],
      ['organ', 'Soporte de órganos', 'Pared abdominal y suelo pélvico sostienen los órganos', '<b>Soporte de tejidos blandos.</b> Los músculos de la pared abdominal y del suelo pélvico sostienen y protegen los órganos internos situados bajo ellos. [[K1 s. 239]]'],
      ['sfinkter', 'Esfínteres', 'Deglución · defecación · micción', '<b>Función de esfínter.</b> En las vías digestivas y urinarias, el músculo esquelético permite el control voluntario de la deglución, la defecación y la micción. [[K1 s. 239]]'],
      ['isi', 'Calor', 'Metabolismo basal + escalofríos', '<b>Producción de calor.</b> Se produce al modificarse la tasa de metabolismo basal del músculo y mediante los escalofríos (contracción y relajación repetidas del músculo). [[K1 s. 239]]'],
      ['venoz', 'Retorno venoso', 'Bomba muscular: sangre al corazón', '<b>Retorno venoso.</b> Al contraerse, los músculos de las piernas generan diferencias locales de presión e impulsan la sangre venosa hacia el corazón. [[K1 s. 239]]'],
    ];
    let cur = 'hareket';
    const arr = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--accent-ink)" stroke-width="2.4" marker-end="url(#f54-ok)" marker-start="url(#f54-ok)"/>`;
    const reg = {
      hareket: () => `<rect x="54" y="180" width="34" height="66" rx="14"/><rect x="92" y="180" width="34" height="66" rx="14"/>`,
      durus: () => `<rect x="52" y="60" width="18" height="112" rx="9"/><rect x="130" y="60" width="18" height="112" rx="9"/>`,
      organ: () => `<rect x="62" y="116" width="76" height="56" rx="14"/><ellipse cx="100" cy="180" rx="34" ry="9"/>`,
      sfinkter: () => `<circle cx="100" cy="58" r="9"/><circle cx="92" cy="178" r="8"/><circle cx="108" cy="188" r="8"/>`,
      isi: () => `<path d="M62 90q8-8 16 0t16 0t16 0t16 0M62 120q8-8 16 0t16 0t16 0t16 0M62 150q8-8 16 0t16 0t16 0t16 0M58 210q6-6 12 0t12 0M118 210q6-6 12 0t12 0M58 270q6-6 12 0t12 0M118 270q6-6 12 0t12 0" fill="none"/>`,
      venoz: () => `<rect x="56" y="254" width="30" height="58" rx="13"/><rect x="114" y="254" width="30" height="58" rx="13"/>`,
    };
    const extra = {
      hareket: '<g class="f54-ex"><line x1="71" y1="186" x2="71" y2="244" stroke="var(--accent-ink)" stroke-width="2.4" marker-end="url(#f54-ok)" marker-start="url(#f54-ok)"/></g>',
      durus: '<g class="f54-ex">' + arr(76, 116, 92, 116) + arr(124, 116, 108, 116) + '</g>',
      organ: '', sfinkter: '',
      isi: '',
      venoz: '<g class="f54-ex"><path d="M71 318V196M129 318V196" stroke="var(--c-basic)" stroke-width="3" stroke-dasharray="3 7" class="f54-flow" fill="none" marker-end="url(#f54-ok2)"/></g>',
    };
    return comp(el, (nr) => {
      el.innerHTML = `${segH('Función del músculo esquelético', 'i', IS.map((x) => [x[0], x[1]]), cur)}
        <div class="f54-islev"><svg class="f54-svg f54-body" viewBox="0 0 200 330" role="img" aria-label="Silueta humana esquemática; se resalta la región de la función seleccionada">
          <defs><marker id="f54-ok" viewBox="0 0 8 8" refX="4" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="var(--accent-ink)"/></marker><marker id="f54-ok2" viewBox="0 0 8 8" refX="4" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="var(--c-basic)"/></marker></defs>
          <g fill="var(--chip)" stroke="var(--line)" stroke-width="2"><circle cx="100" cy="30" r="22"/><rect x="56" y="56" width="88" height="122" rx="28"/><rect x="26" y="62" width="24" height="112" rx="12"/><rect x="150" y="62" width="24" height="112" rx="12"/><rect x="54" y="176" width="36" height="140" rx="16"/><rect x="110" y="176" width="36" height="140" rx="16"/></g>
          <g class="f54-regs"></g></svg>
          <div class="f54-card"><b class="f54-card-t"></b><span class="f54-card-s"></span></div></div>`;
      const g = el.querySelector('.f54-regs');
      const draw = () => {
        g.innerHTML = IS.map(([k]) => `<g class="f54-reg${k === cur ? ' f54-sel' : ''} f54-r-${k}" data-i="${k}" tabindex="0" role="button" aria-label="${IS.find((x) => x[0] === k)[1]}">${reg[k]()}</g>`).join('') + (extra[cur] || '');
        const it = IS.find((x) => x[0] === cur);
        el.querySelector('.f54-card-t').textContent = it[1];
        el.querySelector('.f54-card-s').textContent = it[2];
        basSec(el, 'i', cur); capSet(el, it[3]);
        el.querySelectorAll('[data-i]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.i === cur)));
      };
      const pick = (e) => { const t = e.target.closest('[data-i]'); if (!t) return; cur = t.dataset.i; draw(); };
      el.addEventListener('click', pick);
      el.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('g[data-i]')) { e.preventDefault(); pick(e); } });
      draw();
      return () => { el.removeEventListener('click', pick); };
    });
  };

  /* ---------- 2 · Beş büyütme düzeyi ---------- */
  VIZ.f54_yapi = (el) => {
    const AD = ['Músculo', 'Fascículo', 'Fibra muscular', 'Miofibrilla', 'Miofilamento'];
    const CAP = [
      '<b>Músculo.</b> Un grueso epimisio rodea todo el músculo; en los dos extremos, las capas de tejido conectivo se unen y forman el tendón o la aponeurosis, que suele fijar el músculo al hueso. Acerque la imagen. [[K1 s. 239]]',
      '<b>Fascículo.</b> Los haces de unos 100 miocitos están rodeados de perimisio y se denominan fascículos. Los vasos sanguíneos irrigan el músculo y los nervios lo inervan. [[K1 s. 239]]',
      '<b>Fibra muscular (miocito).</b> Un fino endomisio rodea cada fibra. La fibra puede recorrer toda la longitud del músculo y alcanzar 50 μm de diámetro; es multinucleada y los núcleos son periféricos. [[K1 s. 239]]',
      '<b>Miofibrilla.</b> Es el aparato contráctil, paralelo a la longitud de la fibra; al anclarse por sus extremos al sarcolema, acorta toda la célula cuando se contrae. A su alrededor están el RS (depósito de Ca²⁺) y los túbulos T. [[K1 s. 239]]',
      '<b>Miofilamento.</b> Los haces del interior de las miofibrillas contienen las proteínas contráctiles actina y miosina; su repetición regular produce la estriación. [[K1 s. 239]]',
    ];
    // Her düzey: [şekil, etiketler[x,y,metin,anchor,renk]] (tasarım uzayı 600×280)
    const sc = [];
    sc[0] = () => ({ s: `<path d="M70 140C150 50 410 50 490 140C410 230 150 230 70 140Z" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="5"/>
      ${[0, 1, 2, 3, 4].map((i) => `<path d="M${95 + i * 6} ${140 - 2 * i}C190 ${95 + i * 8} 370 ${95 + i * 8} ${465 - i * 6} ${140 + 2 * i}" fill="none" stroke="var(--accent)" stroke-width="1.4" opacity=".55"/>`).join('')}
      <rect x="18" y="130" width="54" height="20" rx="6" fill="var(--chip)" stroke="var(--line)" stroke-width="3"/><rect x="488" y="130" width="54" height="20" rx="6" fill="var(--chip)" stroke="var(--line)" stroke-width="3"/><rect x="540" y="116" width="36" height="48" rx="10" fill="var(--paper)" stroke="var(--line)" stroke-width="3"/>
      <path d="M130 212C220 246 340 246 430 212" fill="none" stroke="var(--crit)" stroke-width="3.5"/><path d="M130 220C220 254 340 254 430 220" fill="none" stroke="var(--warn)" stroke-width="2.4" stroke-dasharray="5 4"/>`,
      l: [[280, 40, 'Epimisio (vaina gruesa)', 'middle', 'var(--accent-ink)'], [290, 268, 'Vaso sanguíneo, nervio', 'middle', 'var(--crit)'], [590, 100, 'Tendón / aponeurosis → hueso', 'end', 'var(--muted)'], [20, 108, 'Tendón', 'start', 'var(--muted)']] });
    sc[1] = () => {
      const c = [[300, 140, 26]];
      for (let i = 0; i < 6; i++) { const a = (i * 60) * Math.PI / 180; c.push([300 + 60 * Math.cos(a), 140 + 60 * Math.sin(a), 26]); }
      for (let i = 0; i < 6; i++) { const a = (30 + i * 60) * Math.PI / 180; c.push([300 + 100 * Math.cos(a), 140 + 100 * Math.sin(a), 18]); }
      const dots = [[-9, -6], [5, -9], [10, 4], [-4, 8], [-12, 6], [0, 0], [8, -1]].map((p) => `<circle cx="${(c[1][0] + p[0]).toFixed(1)}" cy="${(c[1][1] + p[1]).toFixed(1)}" r="3.4" fill="var(--accent)" opacity=".75"/>`).join('');
      return { s: `<circle cx="300" cy="140" r="128" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="5"/>` +
        c.map((b, i) => `<circle cx="${b[0].toFixed(1)}" cy="${b[1].toFixed(1)}" r="${b[2]}" fill="var(--paper)" stroke="${i === 1 ? 'var(--accent)' : 'var(--line)'}" stroke-width="${i === 1 ? 4.5 : 2.5}"/>`).join('') + dots +
        `<circle cx="338" cy="88" r="4" fill="var(--crit)"/><circle cx="262" cy="196" r="4" fill="var(--warn)"/>`,
      l: [[440, 54, 'Epimisio', 'start', 'var(--accent-ink)'], [372, 112, 'Perimisio · fascículo ≈ 100 miocitos', 'start', 'var(--ink)'], [165, 232, 'Vaso sanguíneo, nervio', 'end', 'var(--crit)']] };
    };
    sc[2] = () => ({ s: `<rect x="70" y="84" width="460" height="112" rx="56" fill="none" stroke="var(--line)" stroke-width="3" stroke-dasharray="6 4"/><rect x="80" y="94" width="440" height="92" rx="46" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="3"/>
      ${Array.from({ length: 28 }, (_, i) => `<line x1="${112 + i * 13}" y1="100" x2="${112 + i * 13}" y2="180" stroke="var(--accent)" stroke-width="2" opacity=".28"/>`).join('')}
      ${[[150, 102], [235, 178], [330, 102], [420, 178], [480, 104]].map((p) => `<ellipse cx="${p[0]}" cy="${p[1]}" rx="14" ry="6" fill="var(--paper)" stroke="var(--accent-ink)" stroke-width="2.2"/>`).join('')}
      <line x1="548" y1="94" x2="548" y2="186" stroke="var(--muted)" stroke-width="2" marker-start="url(#f54-ya)" marker-end="url(#f54-ya)"/>`,
      l: [[300, 58, 'Endomisio (vaina fina de la fibra)', 'middle', 'var(--muted)'], [300, 226, 'Núcleos periféricos (multinucleada)', 'middle', 'var(--accent-ink)'], [300, 252, 'Estriación · la fibra puede abarcar todo el músculo', 'middle', 'var(--ink)'], [540, 78, 'Diámetro ≈ 50 μm', 'end', 'var(--muted)']] });
    sc[3] = () => ({ s: `<rect x="40" y="52" width="520" height="176" rx="22" fill="var(--paper)" stroke="var(--line)" stroke-width="4"/>
      ${[0, 1, 2, 3].map((i) => { const y = 72 + i * 38; return `<path d="M60 ${y - 6}H540M60 ${y + 28}H540" stroke="var(--warn)" stroke-width="1.6" fill="none" stroke-dasharray="2 3"/><rect x="60" y="${y}" width="480" height="22" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>` + Array.from({ length: 11 }, (_, j) => `<rect x="${86 + j * 44}" y="${y}" width="14" height="22" fill="var(--accent)" opacity=".4"/>`).join(''); }).join('')}
      <rect x="296" y="52" width="9" height="176" fill="var(--ink)" opacity=".85"/><ellipse cx="190" cy="140" rx="22" ry="8" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="2.4"/><ellipse cx="420" cy="102" rx="22" ry="8" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="2.4"/>
      ${[[150, 98], [244, 176], [352, 134], [468, 176], [470, 130]].map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="3.2" fill="var(--muted)"/>`).join('')}`,
      l: [[300, 24, 'Túbulo T: lleva el potencial de acción al interior', 'middle', 'var(--ink)'], [48, 252, 'Retículo sarcoplásmico: depósito de Ca²⁺', 'start', 'var(--warn)'], [552, 252, 'Mitocondrias · gránulos de glucógeno', 'end', 'var(--ok)'], [300, 274, 'Miofibrilla anclada por sus extremos al sarcolema', 'middle', 'var(--accent-ink)']] });
    sc[4] = () => {
      let s = `<rect x="40" y="84" width="520" height="116" rx="10" fill="var(--paper)" stroke="var(--line)" stroke-width="2.5"/>`;
      for (let i = 0; i < 3; i++) { const x0 = 70 + i * 150, x1 = x0 + 150; s += `<rect x="${x0 + 15}" y="86" width="120" height="112" fill="var(--accent-soft)" opacity=".7"/>` + sarkG(x0, x1, 142, 108, 70, { gap: 14, sw: 4 }); }
      s += zig(520, 142, 28);
      return { s, l: [[300, 240, 'Actina (fina) · Miosina (gruesa)', 'middle', 'var(--ink)'], [300, 264, '→ sarcómero: siguiente figura', 'middle', 'var(--accent-ink)'], [220, 66, 'Banda A (oscura)', 'middle', 'var(--accent-ink)'], [145, 66, 'I', 'middle', 'var(--muted)']] };
    };
    let lv = 0;
    return comp(el, (nr) => {
      el.innerHTML = `<div class="f54-stp"><button type="button" class="btn ghost" data-s="-1" aria-label="Alejar">−</button>${segH('Nivel de aumento', 'lv', AD.map((a, i) => [i, a]), lv)}<button type="button" class="btn ghost" data-s="1" aria-label="Acercar">+</button></div>
        <svg class="f54-svg f54-yp" viewBox="${nr ? '0 0 600 330' : '0 0 600 290'}" role="img" aria-label="Cinco niveles de aumento de la estructura muscular"><defs><marker id="f54-ya" viewBox="0 0 8 8" refX="4" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L8 4L0 8z" fill="var(--muted)"/></marker></defs><g class="f54-zm"></g><g class="f54-inset"></g></svg>
        <ul class="f54-lg"></ul>`;
      const g = el.querySelector('.f54-zm'), ins = el.querySelector('.f54-inset'), lg = el.querySelector('.f54-lg');
      const draw = () => {
        const d = sc[lv]();
        const stroke = (c) => c;
        if (nr) {
          g.innerHTML = d.s; lg.innerHTML = d.l.map((x) => `<li><i style="background:${stroke(x[4])}"></i>${x[2]}</li>`).join('');
        } else {
          g.innerHTML = d.s + d.l.map((x) => `<text x="${x[0]}" y="${x[1]}" class="f54-t f54-yl" text-anchor="${x[3]}" fill="${x[4]}">${x[2]}</text>`).join(''); lg.innerHTML = '';
        }
        // küçük büyüteç çerçevesi: önceki düzey
        if (lv > 0) { const p = sc[lv - 1]().s; ins.innerHTML = `<g transform="translate(8 ${nr ? 8 : 6}) scale(.2)"><rect x="-10" y="-10" width="620" height="300" fill="var(--paper)" stroke="var(--line)" stroke-width="12" rx="20"/>${p}</g><rect x="${8 + 25}" y="${(nr ? 8 : 6) + 12}" width="22" height="26" fill="none" stroke="var(--crit)" stroke-width="2.2" rx="3"/>`; } else ins.innerHTML = '';
        g.classList.remove('f54-zin'); void g.getBoundingClientRect(); if (!RM) g.classList.add('f54-zin');
        basSec(el, 'lv', lv); capSet(el, CAP[lv]);
        el.querySelector('[data-s="-1"]').disabled = lv === 0; el.querySelector('[data-s="1"]').disabled = lv === 4;
      };
      const clk = (e) => { const b = e.target.closest('[data-lv],[data-s]'); if (!b) return; if (b.dataset.lv !== undefined) lv = +b.dataset.lv; else lv = clamp(lv + +b.dataset.s, 0, 4); draw(); };
      el.addEventListener('click', clk); draw();
      return () => el.removeEventListener('click', clk);
    });
  };

  /* ---------- 3 · Sarkomer ---------- */
  VIZ.f54_sarkomer = (el) => {
    let k = 0, mode = 'sark', defn = null, stopT = null, playing = false;
    const DEF = {
      Z: 'Disco Z — En los dos extremos del sarcómero, divide la banda I en dos; los filamentos finos se unen a él. [[K1 s. 240]]',
      I: 'Banda I — Banda isótropa, clara: parte del filamento fino que no se solapa con el grueso. [[K1 s. 240]]',
      A: 'Banda A — Banda anisótropa, oscura: toda la longitud del filamento grueso, incluidas las zonas de solapamiento. [[K1 s. 240]]',
      H: 'Banda H — Banda de Heller: centro de la banda A que solo contiene miosina. [[K1 s. 240]]',
    };
    const capK = () => {
      if (defn) { const [a, ...r] = DEF[defn].split(' — '); return `<b>${a}.</b> ${r.join(' — ')}`; }
      if (mode === 'fib') return '<b>Miofibrilla.</b> Los sarcómeros se disponen extremo con extremo: las bandas A e I se repiten alternándose, y cada sarcómero contiene una banda A y dos medias bandas I. [[K1 s. 240]]';
      if (k === 0) return '<b>Longitud en reposo.</b> El sarcómero se extiende entre dos discos Z: una banda A en el centro y medias bandas I a los lados. Acórtelo con el control deslizante. [[K1 s. 240]]';
      if (k >= 100) return '<b>Longitud mínima.</b> La banda H ha desaparecido; las bandas I están en su mínima anchura. La longitud de los filamentos sigue siendo la misma: el acortamiento se debe por completo al deslizamiento. [[K1 s. 243]]';
      return '<b>Contrayéndose.</b> Los filamentos finos se deslizan hacia el centro del sarcómero: los discos Z se acercan y las bandas I y H se estrechan. La banda A no cambia, porque los filamentos gruesos no se acortan. [[K1 s. 243]]';
    };
    return comp(el, (nr) => {
      const W = nr ? 360 : 640, base = nr ? 1.0 : 1.5, H = nr ? 236 : 246;
      el.innerHTML = `<div class="btn-row f54-ctl">${segH('Vista', 'm', [['sark', 'Sarcómero'], ['fib', 'Miofibrilla']], mode)}<button type="button" class="btn ghost" data-play aria-pressed="false">Reproducir</button></div>
        <label class="f54-rng"><span>Acortamiento: <b data-o="k"></b></span><input type="range" min="0" max="100" step="1" value="${k}" data-r aria-label="Acortamiento del sarcómero, porcentaje"></label>
        <svg class="f54-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Discos Z y bandas A, I y H del sarcómero; al acortarse, las bandas I y H se estrechan y la banda A permanece constante"><g class="f54-sk"></g></svg>
        <div class="f54-chips"><span class="f54-chip" data-c="s"></span><span class="f54-chip" data-c="i"></span><span class="f54-chip" data-c="h"></span><span class="f54-chip ok" data-c="a">Banda A: constante</span></div>`;
      const g = el.querySelector('.f54-sk'), rng = el.querySelector('[data-r]'), pbtn = el.querySelector('[data-play]');
      const draw = () => {
        const n = mode === 'sark' ? 1 : 2, u = base / n, S = (300 - k) , A = 160, T = 100;
        const Sp = S * u, tot = Sp * n, x0 = (W - tot) / 2, top = 38, cy = 126;
        let s = '';
        for (let i = 0; i < n; i++) {
          const a = x0 + i * Sp, b = a + Sp, m = (a + b) / 2, a0 = m - A * u / 2, a1 = m + A * u / 2, hw = Math.max(0, S - 2 * T) * u;
          s += `<g data-b="I"><rect x="${a}" y="${top}" width="${a0 - a}" height="26" fill="var(--paper)" stroke="var(--line)" stroke-width="2"/><rect x="${a1}" y="${top}" width="${b - a1}" height="26" fill="var(--paper)" stroke="var(--line)" stroke-width="2"/></g>`;
          s += `<g data-b="A"><rect x="${a0}" y="${top}" width="${A * u}" height="26" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/></g>`;
          if (hw > 0.5) s += `<g data-b="H"><rect x="${m - hw / 2}" y="${top + 3}" width="${hw}" height="20" fill="var(--paper)" opacity=".85"/></g>`;
          s += `<rect x="${a0}" y="${top + 26}" width="${A * u}" height="${cy + 52 - top - 26}" fill="var(--accent-soft)" opacity=".35"/>`;
          s += sarkG(a, b, cy, A * u, T * u, { gap: nr ? 15 : 17, sw: 4.6 });
          if (n === 1) {
            const lab = (x, t, cl = '') => `<text x="${x}" y="${top - 9}" class="f54-t f54-bl ${cl}" text-anchor="middle">${t}</text>`;
            s += lab(a, 'Z') + lab(b, 'Z') + lab((a + a0) / 2, '½ I', 'i') + lab((a1 + b) / 2, '½ I', 'i') + lab(m, nr ? 'A' : 'Banda A', 'a');
            if (hw > 30) s += `<text x="${m}" y="${top + 47}" class="f54-t f54-bl h" text-anchor="middle">${nr ? 'H' : 'Banda H'}</text>`;
          } else {
            s += `<text x="${m}" y="${top - 9}" class="f54-t f54-bl a" text-anchor="middle">A</text><text x="${b}" y="${top - 9}" class="f54-t f54-bl i" text-anchor="middle">${i < n - 1 ? 'I' : ''}</text>`;
            if (i === 0) s += `<text x="${a}" y="${top - 9}" class="f54-t f54-bl" text-anchor="middle">Z</text>`;
            if (i === 0) s += `<text x="${b}" y="${top - 9}" class="f54-t f54-bl" text-anchor="middle" dy="-14">Z</text>`;
          }
        }
        // Z–Z ölçü çizgisi
        const yb = cy + 66;
        s += `<path d="M${x0} ${yb}v8H${x0 + tot}v-8" fill="none" stroke="var(--muted)" stroke-width="2"/><text x="${W / 2}" y="${yb + 26}" class="f54-t f54-m" text-anchor="middle">${n === 1 ? 'Sarcómero (Z–Z)' : 'Dos sarcómeros (Z–Z–Z)'}</text>`;
        g.innerHTML = s;
        g.querySelectorAll('[data-b]').forEach((e) => { e.style.cursor = 'pointer'; });
        const H0 = Math.max(0, S - 2 * T);
        el.querySelector('[data-o="k"]').textContent = k + '\x25' + (k === 0 ? ' · reposo' : k >= 100 ? ' · mínimo' : ' · acortándose');
        const ch = (c, t, cl) => { const e = el.querySelector(`[data-c="${c}"]`); e.textContent = t; e.className = 'f54-chip ' + cl; };
        ch('s', 'Sarcómero: ' + (k === 0 ? 'reposo' : 'acortándose'), k ? 'warn' : '');
        ch('i', 'Banda I: ' + (k ? 'se estrecha' : 'ancha'), k ? 'warn' : '');
        ch('h', 'Banda H: ' + (H0 <= 0 ? 'ausente' : k ? 'se estrecha' : 'ancha'), k ? 'warn' : '');
        basSec(el, 'm', mode); rng.value = k; capSet(el, capK());
      };
      const stop = () => { playing = false; if (stopT) { stopT(); stopT = null; } pbtn.textContent = 'Reproducir'; pbtn.setAttribute('aria-pressed', 'false'); };
      const play = () => {
        if (playing) { stop(); return; }
        if (RM) { k = k >= 100 ? 0 : 100; defn = null; draw(); return; }
        playing = true; pbtn.textContent = 'Pausar'; pbtn.setAttribute('aria-pressed', 'true');
        let dir = k >= 100 ? -1 : 1;
        stopT = ticker(el, (dt) => {
          k += dir * dt * 40; defn = null;
          if (k >= 100) { k = 100; dir = -1; } else if (k <= 0 && dir < 0) { k = 0; draw(); stop(); return; }
          k = clamp(k, 0, 100); const kk = k; k = Math.round(k); draw(); k = kk;
        });
      };
      const onClick = (e) => {
        const b = e.target.closest('[data-b]'); if (b) { defn = b.dataset.b; capSet(el, capK()); return; }
        if (e.target.closest('[data-m]')) { mode = e.target.closest('[data-m]').dataset.m; defn = null; draw(); }
        else if (e.target.closest('[data-play]')) play();
      };
      const onIn = (e) => { if (e.target.matches('[data-r]')) { if (playing) stop(); k = +e.target.value; defn = null; draw(); } };
      el.addEventListener('click', onClick); el.addEventListener('input', onIn);
      draw();
      return () => { stop(); el.removeEventListener('click', onClick); el.removeEventListener('input', onIn); };
    });
  };

  /* ---------- 4 · Ca²⁺ ve filaman ---------- */
  VIZ.f54_filaman = (el) => {
    let ca = false, pick = null;
    const P = {
      miyozin: ['Miosina', 'Proteína grande con dos cabezas globulares y una cola larga; las cabezas tienen sitios de unión separados para la actina y el ATP. [[K1 s. 240–241]]'],
      aktin: ['Actina', 'Proteína globular; sus cadenas forman una doble hélice y portan sitios de unión a la miosina espaciados regularmente; 300–400 moléculas en el filamento fino. [[K1 s. 241]]'],
      tm: ['Tropomiosina', 'Cadena fibrosa que recorre el surco entre las dos cadenas de actina; impide el acceso al sitio de unión. [[K1 s. 241]]'],
      tnt: ['Troponina T', 'Une el complejo a la tropomiosina («T»). [[K1 s. 241]]'],
      tni: ['Troponina I', 'Su papel no está claro según el libro; podría inhibir la ATPasa de la miosina («I»). [[K1 s. 241]]'],
      tnc: ['Troponina C', 'Porta el sitio de unión del Ca²⁺ («C»). [[K1 s. 241]]'],
      z: ['Disco Z', 'Los filamentos finos se unen al disco Z por un extremo. [[K1 s. 240]]'],
      yer: ['Sitio de unión a la miosina', 'Se encuentra a intervalos regulares en las cuentas de actina; cuando la tropomiosina lo tapa, la cabeza de miosina no puede unirse. [[K1 s. 241]]'],
    };
    const capK = () => {
      if (pick) return `<b>${P[pick][0]}.</b> ${P[pick][1]}`;
      return ca ? '<b>El Ca²⁺ se unió a la troponina C.</b> La tropomiosina rueda hacia el fondo del surco de la actina, se abren los sitios de unión a la miosina y puede formarse el puente cruzado entre actina y miosina. [[K1 s. 241]]'
        : '<b>Sin Ca²⁺.</b> La tropomiosina tapa los sitios de unión a la miosina de la actina; no puede formarse el puente cruzado. Añada Ca²⁺ o toque una proteína. [[K1 s. 241]]';
    };
    return comp(el, (nr) => {
      const W = nr ? 360 : 640, H = nr ? 440 : 340;
      const by = nr ? 346 : 262, d = nr ? 11.2 : 17.5, bx0 = nr ? 16 : 34, nb = nr ? 29 : 31, r = nr ? 5 : 7.6, zx = bx0 + (nb - 1) * d + r + 8;
      const tx0 = nr ? 118 : 232, tx1 = nr ? 244 : 560;
      const hx = bx0 + 18 * d; // bağlanan baş
      const tnx = [bx0 + 6 * d, bx0 + 22 * d];
      const ty0 = nr ? 188 : 170; // alt panel kalın filaman çubuğu
      const hs = (cx, cy, id, extra = '') => `<g data-p="${id}" ${extra}><ellipse cx="${cx - 6}" cy="${cy}" rx="11" ry="8.5" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.4"/><ellipse cx="${cx + 7}" cy="${cy + 12}" rx="11" ry="8.5" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.4"/></g>`;
      // üst panel: miyozin molekülü + kalın filaman + enine kesit
      const mY = nr ? 52 : 66, mX0 = nr ? 14 : 24, mX1 = nr ? 118 : 168;
      const top = `<text x="${mX0}" y="${nr ? 18 : 22}" class="f54-t f54-m">Filamento grueso (miosina)</text>
        <g data-p="miyozin" class="f54-hit"><line x1="${mX0}" y1="${mY}" x2="${mX1}" y2="${mY}" stroke="var(--accent)" stroke-width="5" stroke-linecap="round"/>${hs(mX1 + 14, mY - 10, 'miyozin')}</g>
        <circle cx="${mX1 + 14}" cy="${mY - 24}" r="0.01"/>
        <circle cx="${mX1 + 18}" cy="${mY - 3}" r="5" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="2"/><path d="M${mX1 + 30} ${mY - 4}l5 -5l0 7z" fill="var(--ink)"/>
        <text x="${mX0}" y="${mY + (nr ? 34 : 38)}" class="f54-t f54-s" fill="var(--ok)">○ Sitio de unión del ATP</text><text x="${mX0}" y="${mY + (nr ? 52 : 56)}" class="f54-t f54-s">▸ sitio de unión a la actina · cola</text>`;
      let bar = `<g data-p="miyozin" class="f54-hit"><rect x="${tx0}" y="${mY - 8}" width="${tx1 - tx0}" height="16" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.4"/>` +
        Array.from({ length: Math.floor((tx1 - tx0) / 24) }, (_, i) => `<line x1="${tx0 + 12 + i * 24}" y1="${mY - 8}" x2="${tx0 + 18 + i * 24}" y2="${mY - 19}" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round"/><line x1="${tx0 + 18 + i * 24}" y1="${mY + 8}" x2="${tx0 + 12 + i * 24}" y2="${mY + 19}" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round"/>`).join('') + '</g>';
      const cxs = nr ? 308 : 596, cys = nr ? 82 : 72;
      const sect = `<circle cx="${cxs}" cy="${cys}" r="${nr ? 30 : 40}" fill="none" stroke="var(--line)" stroke-dasharray="3 3"/><circle cx="${cxs}" cy="${cys}" r="9" fill="var(--accent)"/>` + [0, 1, 2, 3, 4, 5].map((i) => { const a = i * Math.PI / 3; return `<circle cx="${(cxs + (nr ? 22 : 29) * Math.cos(a)).toFixed(1)}" cy="${(cys + (nr ? 22 : 29) * Math.sin(a)).toFixed(1)}" r="5" fill="var(--c-basic)"/>`; }).join('') +
        `<text x="${cxs}" y="${cys + (nr ? 48 : 58)}" class="f54-t f54-s f54-m" text-anchor="middle">${nr ? '6 filamentos finos' : '6 filamentos finos, disposición ≈ hexagonal'}</text>`;
      void bar;
      el.innerHTML = `<div class="btn-row f54-ctl">${segH('Estado del Ca²⁺', 'ca', [['0', 'Sin Ca²⁺'], ['1', 'Con Ca²⁺']], ca ? 1 : 0)}</div>
        <svg class="f54-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Filamento grueso y molécula de miosina arriba; filamento fino abajo. Cuando llega el Ca²⁺, la tropomiosina se desplaza y se abren los sitios de unión a la miosina">
          <g>${top}${bar}${sect}</g>
          <line x1="8" x2="${W - 8}" y1="${nr ? 150 : 128}" y2="${nr ? 150 : 128}" stroke="var(--line)"/>
          <text x="${nr ? 14 : 24}" y="${nr ? 172 : 152}" class="f54-t f54-m">Filamento fino (actina + tropomiosina + troponina)</text>
          <g class="f54-thick"><rect x="${hx - 70}" y="${ty0 + (nr ? 6 : 4)}" width="150" height="14" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.2"/>
            <g class="f54-hd f54-tr" data-p="miyozin"><line x1="${hx - 4}" y1="${ty0 + 20}" x2="${hx - 4}" y2="${by - 54}" stroke="var(--accent)" stroke-width="3.4"/><ellipse cx="${hx - 4}" cy="${by - 46}" rx="12" ry="14" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.4"/></g></g>
          <g data-p="z" class="f54-hit"><path d="M${zx} ${by - 36}l4 7l-8 7l8 7l-8 7l8 7l-8 7l8 7l-4 6" fill="none" stroke="var(--ink)" stroke-width="2.6"/></g>
          <g data-p="aktin" class="f54-hit">${Array.from({ length: nb }, (_, i) => bead(bx0 + i * d, by, r)).join('')}</g>
          <g data-p="yer" class="f54-hit">${Array.from({ length: nb }, (_, i) => `<circle cx="${bx0 + i * d}" cy="${by - r + 0.5}" r="2.4" class="f54-site" fill="var(--ink)"/>`).join('')}</g>
          <g class="f54-tm f54-tr" data-p="tm"><path d="M${bx0 - 6} ${by - r - 3}${Array.from({ length: nb }, (_, i) => `q${d / 2} -3 ${d} 0`).join('')}" fill="none" stroke="var(--c-clin)" stroke-width="3.6" stroke-linecap="round"/>
            ${tnx.map((x) => `<g><rect data-p="tnt" x="${x - 21}" y="${by - r - 26}" width="18" height="18" rx="4" fill="var(--c-clin-soft)" stroke="var(--c-clin)" stroke-width="2"/><text x="${x - 12}" y="${by - r - 12.5}" class="f54-t f54-s" text-anchor="middle" fill="var(--c-clin)">T</text>
              <rect data-p="tni" x="${x - 1}" y="${by - r - 26}" width="18" height="18" rx="4" fill="var(--c-clin-soft)" stroke="var(--c-clin)" stroke-width="2"/><text x="${x + 8}" y="${by - r - 12.5}" class="f54-t f54-s" text-anchor="middle" fill="var(--c-clin)">I</text>
              <rect data-p="tnc" x="${x + 19}" y="${by - r - 26}" width="18" height="18" rx="4" fill="var(--c-clin-soft)" stroke="var(--c-clin)" stroke-width="2"/><text x="${x + 28}" y="${by - r - 12.5}" class="f54-t f54-s" text-anchor="middle" fill="var(--c-clin)">C</text>
              <circle class="f54-ca f54-tr" cx="${x + 28}" cy="${by - r - 42}" r="6" fill="var(--warn)"/></g>`).join('')}</g>
          <text x="${nr ? 14 : 24}" y="${by + (nr ? 30 : 30)}" class="f54-t f54-s f54-m">300–400 moléculas de actina / filamento fino</text>
          <text x="${W - 10}" y="${by + 30}" class="f54-t f54-s" text-anchor="end" fill="var(--ok)">${''}</text>
        </svg>
        <div class="f54-chips">${[['miyozin', 'Miosina'], ['aktin', 'Actina'], ['tm', 'Tropomiosina'], ['tnt', 'Troponina T'], ['tni', 'Troponina I'], ['tnc', 'Troponina C'], ['z', 'Disco Z'], ['yer', 'Sitio de unión']].map(([i, l]) => `<button type="button" class="f54-pill" data-p="${i}" aria-pressed="false">${l}</button>`).join('')}</div>`;
      const svg = el.querySelector('svg'), tm = svg.querySelector('.f54-tm'), hd = svg.querySelector('.f54-hd');
      const apply = () => {
        tm.style.transform = `translateY(${ca ? (nr ? 8 : 13) : 0}px)`;
        svg.querySelectorAll('.f54-ca').forEach((c) => { c.style.opacity = ca ? 1 : 0; c.style.transform = `translateY(${ca ? 0 : -14}px)`; });
        hd.style.transform = ca ? 'translateY(14px)' : 'translateY(0)';
        svg.querySelectorAll('.f54-site').forEach((s, i) => { s.setAttribute('fill', ca ? 'var(--ok)' : 'var(--ink)'); s.setAttribute('r', ca ? 3.2 : 2.4); void i; });
        basSec(el, 'ca', ca ? 1 : 0);
        el.querySelectorAll('.f54-pill').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.p === pick)));
        capSet(el, capK());
      };
      const onClick = (e) => {
        const c = e.target.closest('[data-ca]'); if (c) { ca = c.dataset.ca === '1'; pick = null; apply(); return; }
        const p = e.target.closest('[data-p]'); if (p && P[p.dataset.p]) { pick = p.dataset.p; apply(); }
      };
      el.addEventListener('click', onClick); apply();
      return () => el.removeEventListener('click', onClick);
    });
  };

  /* ---------- 5 · Uyarılma–kasılma eşleşmesi ---------- */
  VIZ.f54_ukm = (el) => {
    const AD = [
      '<b>1 · Reposo.</b> El potencial de membrana en reposo del sarcolema es de unos −90 mV; el Ca²⁺ está en alta concentración en el RS y en baja concentración en el sarcoplasma. Reproduzca la animación o avance paso a paso. [[K1 s. 241–242]]',
      '<b>2 · Potencial de acción.</b> La actividad sináptica en la placa motora terminal despolariza el sarcolema; el potencial de acción se propaga por la membrana superficial. [[K1 s. 241–242]]',
      '<b>3 · Túbulo T.</b> El túbulo T lleva el potencial de acción al interior de la célula, junto al depósito de Ca²⁺ del RS. [[K1 s. 242]]',
      '<b>4 · DHPR.</b> El DHPR, una variante modificada del canal de Ca²⁺ de tipo L dependiente de voltaje, detecta la despolarización y cambia de forma; deja pasar muy poco Ca²⁺. [[K1 s. 242]]',
      '<b>5 · Se abre el RyR.</b> El DHPR está en contacto físico con la parte citoplasmática del RyR; el cambio de forma abre el RyR y el Ca²⁺ fluye del RS, de alta concentración, al sarcoplasma, de baja concentración. [[K1 s. 242]]',
      '<b>6 · Ca²⁺ ×2000.</b> La concentración intracelular de Ca²⁺ aumenta unas 2000 veces. [[K1 s. 242]]',
      '<b>7 · Troponina C.</b> El Ca²⁺ se une a la troponina C; todo el complejo troponina-tropomiosina cambia de forma, se abre el sitio de unión y comienza la interacción entre actina y miosina. [[K1 s. 242]]',
      '<b>8 · Relajación.</b> La SERCA recapta el Ca²⁺ hacia el RS; el Ca²⁺ se separa de la troponina C, la troponina T y la tropomiosina vuelven a la posición de reposo, los sitios de unión se cubren y el sarcómero recupera su longitud original. [[K1 s. 243]]',
    ];
    const CA = [0.05, 0.05, 0.05, 0.05, 0.4, 1, 1, 0.07];
    let st = 1, playing = false, stopT = null, kalp = false;
    return comp(el, (nr) => {
      const dots = [];
      [[128, 152, 176, 200], [262, 286, 310, 334]].forEach((xs, side) => xs.forEach((x) => [126, 186].forEach((y) => dots.push([x, y, side]))));
      el.innerHTML = `<div class="btn-row f54-ctl"><button type="button" class="btn" data-a="play">Reproducir</button><button type="button" class="btn ghost" data-a="geri">‹ Anterior</button><button type="button" class="btn ghost" data-a="ileri">Siguiente ›</button><button type="button" class="btn ghost" data-a="bas">Reiniciar</button><span class="f54-adim" data-o="adim"></span></div>
        <div class="f54-ukm"><svg class="f54-svg" viewBox="0 0 460 330" role="img" aria-label="Tríada: sarcolema, túbulo T y retículo sarcoplásmico a ambos lados; DHPR y RyR, liberación de Ca²⁺ y filamento fino">
          <path d="M12 ${nr ? 30 : 30}h88a6 6 0 0 1 6 6v18h-100z" fill="var(--c-basic-soft)" stroke="var(--c-basic)" stroke-width="2.4" transform="translate(0 -8)"/>
          <rect x="8" y="58" width="444" height="9" rx="3" fill="var(--chip)" stroke="var(--line)" stroke-width="2.4"/>
          <line class="f54-hl f54-tr" data-h="mem" x1="12" y1="62.5" x2="214" y2="62.5" stroke="var(--warn)" stroke-width="6" stroke-linecap="round"/>
          <rect x="219" y="58" width="22" height="160" rx="4" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.6"/>
          <line class="f54-hl f54-tr" data-h="tub" x1="230" y1="64" x2="230" y2="214" stroke="var(--warn)" stroke-width="7" stroke-linecap="round"/>
          <rect x="112" y="112" width="103" height="88" rx="14" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="2.4"/><rect x="245" y="112" width="103" height="88" rx="14" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="2.4"/>
          ${[[215, 1], [245, 0]].map(([x, l]) => `<g data-ry><rect class="f54-ryr" data-v="-1" x="${x - (l ? 11 : 0)}" y="140" width="11" height="12" fill="var(--paper)" stroke="var(--warn)" stroke-width="2.4"/><rect class="f54-ryr" data-v="1" x="${x - (l ? 11 : 0)}" y="160" width="11" height="12" fill="var(--paper)" stroke="var(--warn)" stroke-width="2.4"/></g><rect class="f54-dh f54-tr" x="${l ? 241 : 237}" y="146" width="6" height="20" rx="2" fill="var(--c-clin)"/>`).join('')}
          <circle class="f54-az f54-tr" cx="228" cy="86" r="4.5" fill="var(--warn)" style="opacity:0"/>
          ${[[160, 1], [300, 0]].map(([x]) => `<circle cx="${x}" cy="201" r="9" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="2.4"/><path class="f54-sp f54-tr" d="M${x} 206V196M${x - 4} 200l4 -5l4 5" fill="none" stroke="var(--ok)" stroke-width="2.2"/>`).join('')}
          ${dots.map((d, i) => `<circle class="f54-cad f54-tr" data-i="${i}" cx="${d[0]}" cy="${d[1]}" r="3.6" fill="var(--warn)"/>`).join('')}
          <rect x="100" y="238" width="260" height="14" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.2"/>
          <g class="f54-hd f54-tr"><line x1="310" y1="252" x2="310" y2="270" stroke="var(--accent)" stroke-width="3.2"/><ellipse cx="310" cy="278" rx="10" ry="9" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.4"/></g>
          ${Array.from({ length: 22 }, (_, i) => bead(100 + i * 12.5, 300, 5)).join('')}
          <g class="f54-tm f54-tr"><path d="M94 294${Array.from({ length: 22 }, () => 'q6.25 -3 12.5 0').join('')}" fill="none" stroke="var(--c-clin)" stroke-width="3.2"/><rect x="214" y="276" width="18" height="14" rx="3" fill="var(--c-clin-soft)" stroke="var(--c-clin)" stroke-width="2"/><circle class="f54-tca f54-tr" cx="223" cy="270" r="5" fill="var(--warn)"/></g>
          ${nr ? '' : `<text x="116" y="28" class="f54-t f54-s">Placa motora terminal</text><text x="262" y="50" class="f54-t f54-s f54-m">Sarcolema</text><text x="252" y="96" class="f54-t f54-s">Túbulo T</text><text x="163" y="106" class="f54-t f54-s" fill="var(--warn)" text-anchor="middle">RS</text><text x="297" y="106" class="f54-t f54-s" fill="var(--warn)" text-anchor="middle">RS</text>
            <path d="M257 150L356 132M246 156L356 154M308 204L356 196" fill="none" stroke="var(--muted)" stroke-width="1"/><text x="358" y="136" class="f54-t f54-s">RyR</text><text x="358" y="158" class="f54-t f54-s" fill="var(--c-clin)">DHPR</text><text x="358" y="200" class="f54-t f54-s" fill="var(--ok)">SERCA</text><text class="f54-az-l f54-t f54-s f54-m" x="248" y="82" style="opacity:0">poco y lento</text><text x="12" y="326" class="f54-t f54-s f54-m">sarcoplasma: filamento fino y cabeza de miosina</text>`}
        </svg>
        <div class="f54-side"><div class="f54-em" data-o="em"></div><div class="f54-camt"><span>Ca²⁺ sarcoplásmico</span><div class="f54-cabar"><i data-o="cab"></i></div><b data-o="cat"></b></div></div></div>
        ${nr ? '<ul class="f54-lg"><li><i style="background:var(--warn)"></i>RS: depósito de Ca²⁺</li><li><i style="background:var(--c-clin)"></i>DHPR: en el túbulo T</li><li><i style="background:var(--warn);opacity:.55"></i>RyR: en la membrana del RS</li><li><i style="background:var(--ok)"></i>SERCA: bomba de Ca²⁺</li></ul>' : ''}
        <button type="button" class="tag f54-kalp" aria-expanded="false">¿En el músculo cardíaco?</button><p class="f54-kalp-m" hidden>En el corazón, el Ca²⁺ entra en la célula durante la fase de meseta y desencadena la liberación de Ca²⁺ del RS inducida por Ca²⁺ (capítulo 57). ${REF('[[K1 s. 242]]')}</p>`;
      const q = (s) => el.querySelector(s), svg = q('svg');
      const adimE = q('[data-o="adim"]'), emE = q('[data-o="em"]'), cab = q('[data-o="cab"]'), cat = q('[data-o="cat"]');
      const apply = () => {
        const s = st;
        const o = (sel, v) => { const e = svg.querySelector(sel); if (e) e.style.opacity = v; };
        o('[data-h="mem"]', s === 2 ? 1 : s === 3 ? 0.3 : 0); o('[data-h="tub"]', s === 3 ? 1 : s === 4 ? 0.4 : 0);
        o('.f54-az', s === 4 ? 1 : 0); o('.f54-az-l', s === 4 ? 1 : 0);
        const az = svg.querySelector('.f54-az'); az.style.transform = s === 4 ? 'translateY(40px)' : 'translateY(0)';
        svg.querySelectorAll('.f54-dh').forEach((e) => { e.style.transform = s >= 4 && s <= 7 ? 'rotate(-30deg)' : 'none'; e.style.fill = s >= 4 && s <= 7 ? 'var(--warn)' : 'var(--c-clin)'; });
        const open = s >= 5 && s <= 7;
        svg.querySelectorAll('.f54-ryr').forEach((e) => { e.style.transform = `translateY(${open ? +e.dataset.v * 5 : 0}px)`; e.style.transition = RM ? 'none' : 'transform .5s'; });
        const rel = s >= 5 && s <= 7 ? 1 : 0;
        svg.querySelectorAll('.f54-cad').forEach((c) => {
          const i = +c.dataset.i, x = +c.getAttribute('cx'), y = +c.getAttribute('cy');
          const tx2 = rel ? (x < 230 ? 12 : -12) : 0, ty2 = rel ? 216 + (i % 4) * 6 - y + (i % 2) * 2 : 0;
          c.style.transform = `translate(${tx2}px,${ty2}px)`; c.style.transitionDelay = RM ? '0s' : `${(i % 8) * 0.04}s`;
        });
        svg.querySelectorAll('.f54-sp').forEach((p) => { p.style.opacity = s === 8 ? 1 : 0.25; });
        svg.querySelector('.f54-tm').style.transform = `translateY(${s === 7 ? 9 : 0}px)`;
        o('.f54-tca', s === 7 ? 1 : 0);
        svg.querySelector('.f54-hd').style.transform = s === 7 ? 'translateY(14px) rotate(-10deg)' : 'none';
        const em = s >= 2 && s <= 4;
        emE.innerHTML = em ? `Em: <b style="color:var(--warn)">despolarización (+)</b>` : 'Em: <b>−90 mV</b> (reposo)';
        cab.style.height = (CA[s - 1] * 100) + '%'; cat.textContent = s === 6 || s === 7 ? '≈ 2000 ×' : s === 5 ? '↑' : s === 8 ? '↓' : '1 ×';
        adimE.textContent = `Paso ${s} / 8`;
        q('[data-a="play"]').textContent = playing ? 'Pausar' : 'Reproducir';
        q('[data-a="geri"]').disabled = s === 1; q('[data-a="ileri"]').disabled = s === 8;
        capSet(el, AD[s - 1]);
      };
      const stop = () => { playing = false; if (stopT) { stopT(); stopT = null; } };
      const play = () => {
        if (playing) { stop(); apply(); return; }
        if (RM) { st = 8; apply(); return; }
        if (st === 8) st = 1;
        playing = true; let acc = 0;
        stopT = ticker(el, (dt) => { acc += dt; if (acc >= 2.2) { acc = 0; if (st < 8) st++; if (st >= 8) { stop(); } apply(); } });
        apply();
      };
      const onClick = (e) => {
        const b = e.target.closest('[data-a]');
        if (b) { const a = b.dataset.a; if (a === 'play') { play(); return; } stop(); if (a === 'geri') st = Math.max(1, st - 1); else if (a === 'ileri') st = Math.min(8, st + 1); else st = 1; apply(); return; }
        if (e.target.closest('.f54-kalp')) { kalp = !kalp; q('.f54-kalp-m').hidden = !kalp; q('.f54-kalp').setAttribute('aria-expanded', String(kalp)); }
      };
      el.addEventListener('click', onClick);
      q('.f54-kalp-m').hidden = !kalp; apply();
      return () => { stop(); el.removeEventListener('click', onClick); };
    });
  };

  /* ---------- 6 · Malign hipertermi ---------- */
  VIZ.f54_mh = (el) => {
    let stage = 0, kind = 'vol'; const V = { isi: 0, o2: 0, asi: 0 };
    return comp(el, (nr) => {
      const KUTU = [['ca', 'Liberación descontrolada de Ca²⁺'], ['tet', 'Contracción tetánica (rigidez)'], ['atp', 'Consumo de ATP + calor → hipertermia'], ['rab', 'Tetania prolongada → rabdomiólisis'], ['ser', 'Aumenta la actividad de la SERCA → el consumo de ATP aumenta aún más'], ['son', 'Hipermetabolismo: consumo de O₂ ↑, producción de CO₂ ↑ → acidosis metabólica']];
      const kb = Object.fromEntries(KUTU);
      el.innerHTML = `<div class="btn-row f54-ctl">${segH('Fase', 'st', [[0, 'Sin desencadenante'], [1, 'Administrar desencadenante'], [2, 'Administrar dantroleno']], stage)}${segH('Tipo de desencadenante', 'kd', [['vol', 'Anestésico volátil'], ['sux', 'Succinilcolina']], kind)}</div>
        <div class="f54-mh">
          <div class="f54-mh-sr"><svg class="f54-svg" viewBox="0 0 170 150" role="img" aria-label="Retículo sarcoplásmico y receptor de rianodina; con el desencadenante, el Ca²⁺ fluye sin control y el dantroleno cierra el canal">
            <ellipse cx="85" cy="56" rx="72" ry="44" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="2.6"/><text x="85" y="30" class="f54-t f54-s" fill="var(--warn)" text-anchor="middle">RS</text>
            <g class="f54-mh-ca"></g><rect x="62" y="96" width="46" height="9" rx="2" class="f54-mh-ryr" fill="var(--paper)" stroke="var(--crit)" stroke-width="2.6"/>
            <rect class="f54-mh-cap f54-tr" x="56" y="90" width="58" height="22" rx="6" fill="var(--c-clin-soft)" stroke="var(--c-clin)" stroke-width="2.6" style="opacity:0"/>
            <text x="85" y="128" class="f54-t f54-s" fill="var(--crit)" text-anchor="middle">Mutación del RyR</text><text x="85" y="145" class="f54-t f54-s f54-cap-l" fill="var(--c-clin)" text-anchor="middle"></text></svg></div>
          <div class="f54-flow">${KUTU.map(([k, t]) => `<div class="f54-box" data-k="${k}">${t}</div>`).join('')}</div>
          <div class="f54-mort"><b>Mortalidad</b><span class="f54-m1">Sin tratamiento ≈ 80%</span><span class="f54-m2">Dantroleno + concienciación: 2–3%</span></div>
        </div>
        <div class="f54-meters">${[['isi', 'Calor'], ['o2', 'Consumo de O₂ / producción de CO₂'], ['asi', 'Acidosis']].map(([k, l]) => `<div class="f54-mt"><span>${l}</span><div class="f54-bar"><i data-m="${k}"></i></div></div>`).join('')}</div>`;
      const sr = el.querySelector('.f54-mh-ca');
      const caS = [[50, 50], [78, 36], [106, 48], [64, 66], [96, 70], [122, 62], [84, 54]];
      const paint = () => {
        const on = stage >= 1, dan = stage === 2;
        sr.innerHTML = caS.map((c, i) => `<circle cx="${c[0]}" cy="${on && !dan ? c[1] + 36 + (i % 3) * 5 : c[1]}" r="4" fill="var(--warn)"/>`).join('');
        el.querySelector('.f54-mh-cap').style.opacity = dan ? 1 : 0;
        el.querySelector('.f54-cap-l').textContent = dan ? 'dantroleno: sobre el RyR' : '';
        el.querySelectorAll('.f54-box').forEach((b) => { b.classList.toggle('on', on && !dan); b.classList.toggle('dim', dan); });
        el.querySelector('.f54-m2').classList.toggle('hl', dan);
        el.querySelector('[data-st="2"]').disabled = stage === 0;
        basSec(el, 'st', stage); basSec(el, 'kd', kind);
        const msg = stage === 0 ? '<b>Paciente susceptible, sin desencadenante.</b> La mutación del RyR es silenciosa; la liberación de Ca²⁺ está bajo control normal. Administre el desencadenante. [[K1 s. 242]]'
          : stage === 1 ? '<b>Desencadenada.</b> Los únicos desencadenantes universalmente aceptados son los anestésicos volátiles halogenados y la succinilcolina. El RyR anómalo libera Ca²⁺ del RS sin control: la contracción tetánica consume ATP y produce calor; la Ca²⁺-ATPasa del RS también aumenta el consumo de ATP. Aumentan el consumo de O₂ y la producción de CO₂, y se instaura una acidosis metabólica; la tetania prolongada puede causar rabdomiólisis. [[K1 s. 242]]'
          : '<b>Dantroleno.</b> Aparte del tratamiento de soporte, es el único tratamiento específico; se cree que se une al RyR y detiene la liberación al bloquear su permeabilidad al Ca²⁺. La mortalidad sin tratamiento es de aproximadamente el 80%; con el dantroleno y una mayor concienciación ha descendido al 2–3%. [[K1 s. 242]]';
        capSet(el, msg);
      };
      const bars = () => el.querySelectorAll('[data-m]').forEach((b) => { b.style.width = (V[b.dataset.m] * 100).toFixed(1) + '%'; });
      let stopT = null;
      const tick = () => {
        if (stopT) stopT();
        const tgt = stage === 1 ? 1 : 0;
        if (RM) { V.isi = V.o2 = V.asi = tgt; bars(); return; }
        stopT = ticker(el, (dt) => {
          let moving = false;
          for (const k in V) { const sp = tgt > V[k] ? dt / 2 : dt / 3; const n = tgt > V[k] ? Math.min(tgt, V[k] + sp) : Math.max(tgt, V[k] - sp); if (n !== V[k]) { V[k] = n; moving = true; } }
          if (moving) bars();
        });
      };
      const onClick = (e) => {
        const s = e.target.closest('[data-st]'); const kd = e.target.closest('[data-kd]');
        if (s && !s.disabled) { stage = +s.dataset.st; paint(); tick(); } else if (kd) { kind = kd.dataset.kd; paint(); }
      };
      el.addEventListener('click', onClick); paint(); bars(); tick(); void kb;
      return () => { if (stopT) stopT(); el.removeEventListener('click', onClick); };
    });
  };

  /* ---------- 7 · Çapraz köprü döngüsü ---------- */
  VIZ.f54_kopru = (el) => {
    let step = 1, atp = true, n = 0, tot = 0, playing = false, stopT = null;
    const ADIM = [
      '<b>1 · ATP unido.</b> El ATP está unido a la cabeza de miosina; en este estado su afinidad por la actina es baja. El ATP se hidroliza y la energía del enlace liberada se transfiere a la cabeza. Reproduzca la animación. [[K1 s. 242–243]]',
      '<b>2 · La cabeza cargada de energía se une.</b> La cabeza contiene ADP y Pi; se une a la molécula de actina vecina y se forma el puente cruzado. [[K1 s. 242]]',
      '<b>3 · Golpe de potencia.</b> La cabeza se flexiona sobre la actina; por su acción sobre la cola, la actina se desliza hacia el centro del sarcómero. Durante este proceso se liberan ADP y Pi. [[K1 s. 242–243]]',
      '<b>4 · Ruptura.</b> Un nuevo ATP se une a la cabeza; la afinidad del complejo miosina-ATP por la actina es baja y la cabeza se separa. El ATP se hidroliza de nuevo y el ciclo se repite hasta que baja el Ca²⁺. [[K1 s. 243]]',
    ];
    const RIGOR = '<b>Sin ATP: rigor mortis.</b> Tras la muerte, el ATP se agota rápidamente; la SERCA no puede funcionar, el Ca²⁺ permanece unido a la troponina C y los puentes no pueden romperse: el tono muscular aumenta. [[K1 s. 244]]';
    const POSE = [[22, 0.86], [22, 1], [-10, 1], [-18, 0.84]];
    const ETK = ['ATP', 'ADP + Pi', 'Se liberan ADP + Pi', 'nuevo ATP'];
    return comp(el, (nr) => {
      const vb = nr ? '200 0 440 300' : '0 0 640 300';
      const HX = 300, D = 38, X0 = 60, PY = 142;
      el.innerHTML = `<div class="btn-row f54-ctl"><button type="button" class="btn" data-a="play">Reproducir</button><button type="button" class="btn ghost" data-a="ileri">Siguiente ›</button>${segH('Estado del ATP', 'atp', [['1', 'Con ATP'], ['0', 'Sin ATP (post mortem)']], atp ? 1 : 0)}<span class="f54-adim" data-o="sy"></span></div>
        <svg class="f54-svg f54-big" viewBox="${vb}" role="img" aria-label="Filamento fino arriba y filamento grueso abajo; una sola cabeza de miosina se une, se flexiona, arrastra la actina hacia el centro del sarcómero y se separa con el ATP">
          <g class="f54-ak f54-tr">${Array.from({ length: 17 }, (_, i) => bead(X0 + (i - 3) * D, 74, 13)).join('')}<path d="M${X0 - 3 * D - 14} 74h${17 * D}" stroke="var(--c-basic)" stroke-width="2" opacity=".5"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((i) => `<circle cx="${X0 + i * D}" cy="88" r="2.6" fill="var(--ok)"/>`).join('')}
            <path d="M${X0 + 13 * D + 24} 36l5 10l-10 10l10 10l-10 10l10 10l-10 10l10 10l-5 6" fill="none" stroke="var(--ink)" stroke-width="3"/><text x="${X0 + 13 * D + 36}" y="42" class="f54-t f54-s">Disco Z</text></g>
          <text x="${nr ? 214 : 20}" y="22" class="f54-t f54-s f54-m">Actina (filamento fino) · sitios de unión en verde</text>
          <rect x="${nr ? 200 : 40}" y="150" width="${nr ? 300 : 460}" height="16" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.4"/><text x="${nr ? 214 : 52}" y="192" class="f54-t f54-s f54-m">Miosina (filamento grueso)</text>
          <g class="f54-ph f54-tr"><line x1="0" y1="0" x2="0" y2="-46" stroke="var(--accent)" stroke-width="3.6"/><ellipse cx="0" cy="-58" rx="12" ry="13" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.6"/></g>
          <g class="f54-rozet"><rect x="${HX + 34}" y="104" width="96" height="24" rx="12" fill="var(--paper)" stroke="var(--line)" stroke-width="2"/><text x="${HX + 82}" y="121" class="f54-t f54-s f54-rz" text-anchor="middle"></text></g>
          <g class="f54-kil" style="opacity:0"><rect x="${HX - 74}" y="105" width="38" height="28" rx="6" fill="var(--crit-soft)" stroke="var(--crit)" stroke-width="2.4"/><path d="M${HX - 65} 105v-8a10 10 0 0 1 20 0v8" fill="none" stroke="var(--crit)" stroke-width="2.6"/><text x="${HX - 91}" y="124" class="f54-t f54-s" fill="var(--crit)" text-anchor="end">Rigor</text></g>
          <text x="${nr ? 214 : 450}" y="${nr ? 232 : 232}" class="f54-t f54-s f54-m">← hacia el centro del sarcómero</text>
          <text x="${nr ? 214 : 450}" y="${nr ? 256 : 256}" class="f54-t f54-s" data-o="n">Golpe de potencia: 0</text></svg>
        <ol class="f54-cyc">${['ATP unido → hidrólisis: cabeza energizada', 'La cabeza se une a la actina', 'Golpe de potencia: se liberan ADP + Pi', 'Nuevo ATP → ruptura'].map((t, i) => `<li data-c="${i + 1}"><b>${i + 1}</b>${t}</li>`).join('')}</ol>
        <div class="f54-atp"><div data-g="1"><b>1 Energizar</b> El ATP se hidroliza y da energía a la cabeza</div><div data-g="2"><b>2 Romper el puente</b> Al unirse el ATP, la cabeza se separa</div><div data-g="3"><b>3 Relajación</b> La SERCA bombea Ca²⁺</div></div>`;
      const q = (s) => el.querySelector(s);
      const ak = q('.f54-ak'), ph = q('.f54-ph');
      const apply = () => {
        const s = atp ? step : 3, [th, sy] = POSE[s - 1];
        const sh = -(n % 5) * D;
        ak.style.transform = `translateX(${(s >= 3 ? sh : sh)}px)`;
        ph.style.transform = `translate(${HX}px,${PY}px) rotate(${th}deg) scaleY(${sy})`;
        q('.f54-rz').textContent = atp ? ETK[s - 1] : 'unido · bloqueado';
        q('.f54-kil').style.opacity = atp ? 0 : 1;
        q('[data-o="n"]').textContent = 'Golpe de potencia: ' + tot;
        q('[data-o="sy"]').textContent = atp ? `Paso ${s} / 4` : 'Rigor';
        el.querySelectorAll('[data-c]').forEach((c) => c.classList.toggle('on', atp && +c.dataset.c === s));
        el.querySelectorAll('[data-g]').forEach((c) => { const g = +c.dataset.g; c.classList.toggle('on', atp && ((g === 1 && s <= 2 && s === 1) || (g === 2 && s === 4))); c.classList.toggle('x', !atp); });
        q('[data-a="play"]').textContent = playing ? 'Pausar' : 'Reproducir'; q('[data-a="play"]').disabled = !atp; q('[data-a="ileri"]').disabled = !atp;
        basSec(el, 'atp', atp ? 1 : 0);
        capSet(el, atp ? ADIM[s - 1] : RIGOR);
      };
      const adv = () => { step = step % 4 + 1; if (step === 3) { n++; tot++; } apply(); };
      const stop = () => { playing = false; if (stopT) { stopT(); stopT = null; } };
      const play = () => {
        if (playing) { stop(); apply(); return; }
        if (RM) { step = 4; n = Math.max(n, 1); tot = Math.max(tot, 1); apply(); return; }
        playing = true; let acc = 0; stopT = ticker(el, (dt) => { acc += dt; if (acc >= 1.2) { acc = 0; adv(); } }); apply();
      };
      const onClick = (e) => {
        const b = e.target.closest('[data-a]'), a = e.target.closest('[data-atp]');
        if (a) { atp = a.dataset.atp === '1'; stop(); if (atp) step = 1; apply(); return; }
        if (b && !b.disabled) { if (b.dataset.a === 'play') play(); else { stop(); if (RM) { step = step % 4 + 1; if (step === 3) { n++; tot++; } apply(); } else adv(); } }
      };
      el.addEventListener('click', onClick); apply();
      return () => { stop(); el.removeEventListener('click', onClick); };
    });
  };

  /* ---------- 8 · Motor ünite ---------- */
  VIZ.f54_motor = (el) => {
    let kas = 'quad', fireT = null, ph = 0, stopT = null, tmo = null;
    const rnd = (() => { let s = 11; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; })();
    const CAPS = {
      quad: '<b>Cuádriceps femoral.</b> Músculo grande y potente, que realiza movimientos gruesos: una unidad motora contiene más de 1000 miocitos. Pase al músculo extraocular o estimule la neurona. [[K1 s. 244]]',
      eye: '<b>Músculo extraocular.</b> Para el control fino hay proporcionalmente más unidades motoras y de menor tamaño: puede haber tan solo 10 miocitos por unidad. [[K1 s. 244]]',
      fire: '<b>Un solo potencial de acción.</b> Un único potencial de acción en la motoneurona α contrae todos los miocitos de la unidad; una unidad contiene un solo tipo de fibra (p. ej., tipo I). [[K1 s. 244]]',
    };
    return comp(el, (nr) => {
      const W = nr ? 360 : 640, H = nr ? 400 : 300;
      const cols = nr ? 2 : 3, rows = nr ? 22 : 24, fx0 = nr ? 20 : 236, fw = nr ? 140 : 112, gx = nr ? 170 : 128, fy0 = nr ? 120 : 20, dy = nr ? 12 : 11.4;
      const all = []; for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) all.push({ x: fx0 + c * gx + (r % 2) * 8, y: fy0 + r * dy });
      const idx = all.map((_, i) => i).sort(() => rnd() - 0.5);
      const own = new Set(idx.slice(0, kas === 'quad' ? (nr ? 24 : 40) : 5));
      const B = nr ? [180, 70] : [190, 150], S0 = nr ? [40, 40] : [44, 150];
      const render = () => {
        const con = ph === 2;
        const trunk = `M${S0[0]} ${S0[1]}L${B[0]} ${B[1]}`;
        let s = `<circle cx="${S0[0]}" cy="${S0[1]}" r="17" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="3"/><text x="${S0[0]}" y="${S0[1] + 34}" class="f54-t f54-s" text-anchor="middle">Motoneurona α</text>`;
        s += `<path d="${trunk}" stroke="${ph === 1 ? 'var(--warn)' : 'var(--accent)'}" stroke-width="3.4" fill="none"/>`;
        all.forEach((f, i) => {
          const o = own.has(i);
          if (o) s += `<line x1="${B[0]}" y1="${B[1]}" x2="${f.x}" y2="${f.y + 2.5}" stroke="${ph === 1 ? 'var(--warn)' : 'var(--c-basic)'}" stroke-width=".8" opacity=".55"/>`;
        });
        all.forEach((f, i) => {
          const o = own.has(i), w = o && con ? fw * 0.92 : fw, x = o && con ? f.x + fw * 0.04 : f.x;
          s += `<rect x="${x}" y="${f.y}" width="${w}" height="5.4" rx="2.7" fill="${o ? (con ? 'var(--accent)' : 'var(--c-basic-soft)') : 'var(--chip)'}" stroke="${o ? (con ? 'var(--accent-ink)' : 'var(--c-basic)') : 'var(--line)'}" stroke-width="1.2"/>`;
        });
        if (ph === 1) { const f = fireT; const p = clamp(f / 0.6, 0, 1); const px = lerp(S0[0], B[0], p), py = lerp(S0[1], B[1], p); s += `<circle cx="${px}" cy="${py}" r="7" fill="var(--warn)"/>`; }
        s += `<g transform="translate(${nr ? 190 : 20} ${nr ? 22 : 62})"><rect width="${nr ? 150 : 176}" height="${nr ? 62 : 56}" rx="10" fill="var(--paper)" stroke="var(--line)" stroke-width="2"/>${tx(nr ? 75 : 88, 22, kas === 'quad' ? '&gt; 1000 miocitos / unidad' : '≈ 10 miocitos / unidad', 'f54-s', 'middle')}${tx(nr ? 75 : 88, 44, kas === 'quad' ? 'Grande, potente · movimiento grueso' : 'Control fino · muchas unidades', 'f54-s f54-m', 'middle')}</g>`;
        s += `<text x="${nr ? 20 : 20}" y="${nr ? 108 : 262}" class="f54-t f54-s f54-m">Fibras azules: esta unidad · grises: otras unidades (mezcladas en el músculo)</text><text x="${nr ? 20 : 20}" y="${nr ? 390 : 284}" class="f54-t f54-s f54-m">Una unidad = un solo tipo de fibra (p. ej., tipo I)</text>`;
        svg.innerHTML = s;
      };
      el.innerHTML = `<div class="btn-row f54-ctl">${segH('Músculo', 'k', [['quad', 'Cuádriceps femoral'], ['eye', 'Músculo extraocular']], kas)}<button type="button" class="btn" data-fire>Estimular</button></div><svg class="f54-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Una motoneurona α y las fibras musculares a las que se une: unidad motora"></svg><p class="f54-not" data-o="t">Un solo PA → todas las fibras de la unidad</p>`;
      const svg = el.querySelector('svg');
      const clean = () => { if (stopT) { stopT(); stopT = null; } if (tmo) { clearTimeout(tmo); tmo = null; } ph = 0; };
      const fire = () => {
        clean(); capSet(el, CAPS.fire);
        if (RM) { ph = 2; render(); tmo = setTimeout(() => { ph = 0; render(); }, 1000); return; }
        ph = 1; fireT = 0; render();
        stopT = ticker(el, (dt) => {
          fireT += dt;
          if (ph === 1 && fireT >= 0.6) { ph = 2; render(); tmo = setTimeout(() => { ph = 0; render(); }, 300); if (stopT) { const s = stopT; stopT = null; s(); } return; }
          if (ph === 1) render();
        });
      };
      const onClick = (e) => {
        const k = e.target.closest('[data-k]');
        if (k) { clean(); kas = k.dataset.k; basSec(el, 'k', kas); capSet(el, CAPS[kas]); render(); }
        else if (e.target.closest('[data-fire]')) fire();
      };
      el.addEventListener('click', onClick); capSet(el, CAPS[kas]); render();
      return () => { clean(); el.removeEventListener('click', onClick); };
    });
  };

  /* ---------- 9 · Kuvvet: katılım, sıklık, uzunluk ---------- */
  VIZ.f54_kuvvet = (el) => {
    let tab = 'kat', g = 20, hz = 2, u = 55;
    const SZ = [2, 3, 5, 8, 12, 18];
    const tens = (x) => (x >= 62 ? clamp(1 - (x - 62) / 38, 0, 1) : x >= 48 ? 1 : 0.3 + 0.7 * Math.pow(x / 48, 1.5));
    const Sof = (x) => (x >= 55 ? 200 + (x - 55) * 3.5 : 200 - (55 - x) * 0.75);
    return comp(el, (nr) => {
      el.innerHTML = `<div class="btn-row f54-ctl">${segH('Factor', 'tb', [['kat', 'Reclutamiento'], ['sik', 'Frecuencia'], ['uz', 'Longitud']], tab)}</div><div class="f54-kv-body"></div>`;
      const body = el.querySelector('.f54-kv-body');
      const rngH = (lab, min, max, v, id, valTxt) => `<label class="f54-rng"><span>${lab}: <b data-o="v">${valTxt}</b></span><input type="range" min="${min}" max="${max}" step="1" value="${v}" data-r="${id}" aria-label="${lab}"></label>`;
      const build = () => {
        basSec(el, 'tb', tab);
        if (tab === 'kat') {
          body.innerHTML = rngH('Tensión requerida', 0, 100, g, 'g', g + '\x25') + `<svg class="f54-svg" viewBox="0 0 ${nr ? '360 270' : '640 250'}" role="img" aria-label="Seis unidades motoras de la más pequeña a la mayor; entran en acción por orden al aumentar la tensión requerida"></svg>`;
        } else if (tab === 'sik') {
          body.innerHTML = rngH('Frecuencia de PA', 1, 50, hz, 'hz', hz + ' Hz') + `<svg class="f54-svg" viewBox="0 0 ${nr ? '360 280' : '640 280'}" role="img" aria-label="Potenciales de acción y contracción sumada; a baja frecuencia, contracciones separadas; a alta frecuencia, tétanos completo"></svg><div class="f54-chips" data-o="rej"><span class="f54-chip" data-j="0">Contracción simple</span><span class="f54-chip" data-j="1">Sumación</span><span class="f54-chip" data-j="2">Tétanos</span></div>`;
        } else {
          body.innerHTML = rngH('Longitud del sarcómero', 0, 100, u, 'u', u < 48 ? 'demasiado corto' : u > 62 ? 'demasiado largo' : 'óptimo') + `<svg class="f54-svg" viewBox="0 0 ${nr ? '360 400' : '640 270'}" role="img" aria-label="Curva de tensión según la longitud del sarcómero y solapamiento de los filamentos"></svg>`;
        }
        draw();
      };
      const draw = () => {
        const svg = body.querySelector('svg'), vo = body.querySelector('[data-o="v"]');
        if (tab === 'kat') {
          const act = SZ.map((_, i) => (i === 0 ? g > 0 : g > i * 17));
          const T = SZ.reduce((a, n, i) => a + (act[i] ? n : 0), 0) / 48;
          const cw = nr ? 100 : 86, cx0 = nr ? 8 : 20; let s = '';
          SZ.forEach((n, i) => {
            const col = nr ? i % 3 : i, row = nr ? Math.floor(i / 3) : 0, x = cx0 + col * (nr ? 106 : 90), y0 = nr ? 20 + row * 124 : 20, on = act[i];
            s += `<g opacity="${on ? 1 : 0.4}"><circle cx="${x + 14}" cy="${y0 + 12}" r="9" fill="${on ? 'var(--accent)' : 'var(--chip)'}" stroke="var(--accent-ink)" stroke-width="2"/><path d="M${x + 23} ${y0 + 12}h10" stroke="var(--accent)" stroke-width="2.4"/>`;
            for (let j = 0; j < n; j++) s += `<rect x="${x + 36}" y="${y0 + j * (nr ? 5.2 : 9.8)}" width="${nr ? 46 : 40}" height="${nr ? 3.8 : 5.5}" rx="2" fill="${on ? 'var(--accent-soft)' : 'var(--chip)'}" stroke="${on ? 'var(--accent)' : 'var(--line)'}" stroke-width="1.2"/>`;
            s += `</g>` + `<text x="${x + 14}" y="${y0 + (nr ? 108 : 200)}" class="f54-t f54-s f54-m" text-anchor="middle">${n} fibras</text>`;
          });
          void cw;
          const bx = nr ? 332 : 596, bh = nr ? 200 : 190;
          s += `<rect x="${bx}" y="14" width="22" height="${bh}" rx="6" fill="var(--chip)" stroke="var(--line)" stroke-width="2"/><rect x="${bx}" y="${14 + bh * (1 - T)}" width="22" height="${bh * T}" rx="6" fill="var(--accent)"/><text x="${bx + 11}" y="${14 + bh + 22}" class="f54-t f54-s" text-anchor="middle">Tensión</text>`;
          svg.innerHTML = s; vo.textContent = g + '\x25';
          capSet(el, '<b>Reclutamiento.</b> A medida que aumenta la tensión requerida, entran en acción primero las unidades motoras más pequeñas y después otras cada vez mayores; la fuerza de todo el músculo depende del número de miocitos que se contraen. [[K1 s. 244]]');
        } else if (tab === 'sik') {
          const X0 = 46, X1 = nr ? 346 : 620, YT = 20, YB = 190, N = 300, tau = 0.03;
          const ap = []; for (let t = 0.04; t < 1; t += 1 / hz) ap.push(t);
          const pts = [], ca = [];
          for (let i = 0; i <= N; i++) { const t = i / N; let sm = 0; ap.forEach((a) => { if (t >= a) { const x = (t - a) / tau; sm += x * Math.exp(1 - x); } }); pts.push([X0 + (X1 - X0) * t, YB - (YB - YT) * (3 * Math.tanh(sm / 3)) / 3.2]); ca.push([X0 + (X1 - X0) * t, YB - (YB - YT) * Math.min(1, sm / 5.5) * 0.45]); }
          const path = (p) => p.map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('');
          let s = `<line x1="${X0}" y1="${YB}" x2="${X1}" y2="${YB}" stroke="var(--line)" stroke-width="2"/><line x1="${X0}" y1="${YT - 6}" x2="${X0}" y2="${YB}" stroke="var(--line)" stroke-width="2"/>`;
          s += `<text x="${X0 - 8}" y="${YT + 8}" class="f54-t f54-s f54-m" text-anchor="end">Tensión</text>`;
          s += `<path d="${path(ca)}" fill="none" stroke="var(--warn)" stroke-width="1.8" opacity=".85"/><path d="${path(pts)}" fill="none" stroke="var(--accent)" stroke-width="3.2" stroke-linejoin="round"/>`;
          s += `<text x="${X1}" y="${YT + 4}" class="f54-t f54-s" fill="var(--warn)" text-anchor="end">Ca²⁺ citoplásmico (línea fina)</text>`;
          ap.forEach((a) => { const x = X0 + (X1 - X0) * a; s += `<line x1="${x}" y1="${YB + 16}" x2="${x}" y2="${YB + 36}" stroke="var(--warn)" stroke-width="2.4"/>`; });
          s += `<text x="${X0 - 8}" y="${YB + 32}" class="f54-t f54-s f54-m" text-anchor="end">PA</text>`;
          [0, 0.5, 1].forEach((t) => { s += `<text x="${X0 + (X1 - X0) * t}" y="${YB + 62}" class="f54-t f54-s f54-m" text-anchor="${t === 1 ? 'end' : t === 0 ? 'start' : 'middle'}">${t === 0 ? '0' : fmt(t, t === 1 ? 0 : 1)} s</text>`; });
          svg.innerHTML = s; vo.textContent = hz + ' Hz';
          const j = hz < 8 ? 0 : hz <= 30 ? 1 : 2;
          body.querySelectorAll('[data-j]').forEach((c) => c.classList.toggle('on', +c.dataset.j === j));
          capSet(el, j === 0 ? '<b>Baja frecuencia.</b> Cada potencial de acción produce una contracción separada; entre ellas, el Ca²⁺ es recaptado por el RS. [[K1 s. 244]]' : j === 1 ? '<b>Sumación.</b> El período refractario es más corto que la relajación de la tensión y que la recaptación de Ca²⁺ por el RS; los nuevos potenciales llegan antes de que acabe la contracción anterior y el Ca²⁺ se acumula en el citoplasma. [[K1 s. 244]]' : '<b>Tétanos.</b> A alta frecuencia, la acumulación de Ca²⁺ produce una tensión creciente y sostenida: el tétanos. [[K1 s. 244]]');
        } else {
          const cx0 = nr ? 40 : 40, cx1 = nr ? 330 : 300, cy0 = nr ? 24 : 36, cy1 = nr ? 190 : 200;
          const gx = (x) => cx0 + (cx1 - cx0) * x / 100, gy = (t) => cy1 - (cy1 - cy0) * t;
          let s = `<rect x="${gx(48)}" y="${cy0 - 4}" width="${gx(62) - gx(48)}" height="${cy1 - cy0 + 4}" fill="var(--ok-soft)"/><text x="${(gx(48) + gx(62)) / 2}" y="${cy0 - 12}" class="f54-t f54-s" fill="var(--ok)" text-anchor="middle">${nr ? 'intervalo normal' : 'Intervalo normal de trabajo del músculo'}</text>`;
          s += `<line x1="${cx0}" y1="${cy1}" x2="${cx1}" y2="${cy1}" stroke="var(--line)" stroke-width="2"/><line x1="${cx0}" y1="${cy0 - 4}" x2="${cx0}" y2="${cy1}" stroke="var(--line)" stroke-width="2"/>`;
          let d = ''; for (let x = 0; x <= 100; x += 2) d += (x ? 'L' : 'M') + gx(x).toFixed(1) + ' ' + gy(tens(x)).toFixed(1);
          s += `<path d="${d}" fill="none" stroke="var(--accent)" stroke-width="3.2"/><circle cx="${gx(u)}" cy="${gy(tens(u))}" r="7" fill="var(--paper)" stroke="var(--accent-ink)" stroke-width="3.4"/>`;
          s += `<text x="${cx0}" y="${cy1 + 22}" class="f54-t f54-s f54-m">corta</text><text x="${cx1}" y="${cy1 + 22}" class="f54-t f54-s f54-m" text-anchor="end">larga</text><text x="${(cx0 + cx1) / 2}" y="${cy1 + 22}" class="f54-t f54-s f54-m" text-anchor="middle">Longitud del sarcómero</text><text x="${cx0 + 6}" y="${cy0 + 10}" class="f54-t f54-s f54-m">Tensión</text>`;
          // sarkomer çizimi
          const sc = nr ? 0.9 : 0.8, S = Sof(u), cxs = nr ? 180 : 478, cys = nr ? 300 : 120, a = cxs - S * sc / 2, b = cxs + S * sc / 2;
          s += sarkG(a, b, cys, 160 * sc, 100 * sc, { gap: 13, sw: 4.2 });
          if (u < 48) { s += `<circle cx="${a}" cy="${cys}" r="${nr ? 30 : 28}" fill="none" stroke="var(--crit)" stroke-width="2.6"/><circle cx="${b}" cy="${cys}" r="${nr ? 30 : 28}" fill="none" stroke="var(--crit)" stroke-width="2.6"/><path d="M${cxs - 14} ${cys - 34}l28 68M${cxs + 14} ${cys - 34}l-28 68" stroke="var(--crit)" stroke-width="3"/>`; }
          const ov = u > 62 ? Math.max(0, 1 - (u - 62) / 38) : 1;
          s += `<text x="${cxs}" y="${cys + 64}" class="f54-t f54-s ${u < 48 || u > 62 ? '' : 'f54-m'}" text-anchor="middle" ${u < 48 ? 'fill="var(--crit)"' : u > 62 ? 'fill="var(--warn)"' : ''}>${u < 48 ? 'los filamentos finos chocan' : u > 62 ? (ov <= 0.02 ? 'sin solapamiento: no se forman puentes' : 'el solapamiento disminuye') : 'todas las cabezas se solapan con la actina'}</text>`;
          svg.innerHTML = s; vo.textContent = u < 48 ? 'demasiado corto' : u > 62 ? 'demasiado largo' : 'óptimo';
          capSet(el, u > 62 ? '<b>Estiramiento excesivo.</b> El solapamiento entre actina y miosina disminuye, hasta desaparecer por completo, y no puede formarse ningún puente. [[K1 s. 244]]' : u < 48 ? '<b>Acortamiento excesivo.</b> Los filamentos chocan, la fricción aumenta y el sarcómero se deforma; la contracción no puede continuar. [[K1 s. 244]]' : '<b>Longitud óptima.</b> El solapamiento de las cabezas de miosina con la actina es máximo y se forma el máximo número de puentes cruzados. En el músculo, los sarcómeros están normalmente cerca de esta longitud; por ello, la contribución de la longitud inicial a la tensión suele ser pequeña. [[K1 s. 244]]');
        }
      };
      const onClick = (e) => { const t = e.target.closest('[data-tb]'); if (t) { tab = t.dataset.tb; build(); } };
      const onIn = (e) => { const r = e.target.dataset && e.target.dataset.r; if (!r) return; const v = +e.target.value; if (r === 'g') g = v; else if (r === 'hz') hz = v; else u = v; draw(); };
      el.addEventListener('click', onClick); el.addEventListener('input', onIn); build();
      return () => { el.removeEventListener('click', onClick); el.removeEventListener('input', onIn); };
    });
  };

  /* ---------- 10 · Hastalıklar ---------- */
  VIZ.f54_hastalik = (el) => {
    let hk = 'duchenne';
    const H = {
      duchenne: ['Duchenne', 'Recesiva ligada al X', 'Falta la distrofina: se rompe la unión actina-sarcolema', '3–5 años · debilidad proximal · pseudohipertrofia · insuficiencia respiratoria/cardíaca al final de la adolescencia', '<b>Distrofia muscular de Duchenne.</b> Falta la distrofina: se rompe el eslabón que une la actina al sarcolema mediante la proteína de soporte. Seleccione una enfermedad. [[K1 s. 244]]'],
      becker: ['Becker', 'Recesiva ligada al X', 'Distrofina reducida y de estructura anómala', 'Más leve que Duchenne · inicio en la adolescencia · muerte en la década de los 30 o en la de los 40', '<b>Distrofia muscular de Becker.</b> La distrofina existe, pero está reducida y su estructura es anómala; el cuadro es más leve que la DMD. [[K1 s. 244–245]]'],
      dm: ['Distrofia miotónica', 'Autosómica dominante', 'Repetición de nucleótidos (DM1: trinucleótidos), anticipación · DMPK (DM1) / CNBP (DM2) → canal de Na⁺ o de Cl⁻ anómalo; membrana hiperexcitable → PA repetitivos, contracción sostenida', 'Miotonía, atrofia muscular, resistencia a la insulina, miocardiopatía, trastornos de la conducción', '<b>Distrofia miotónica.</b> Una mutación de DMPK o de CNBP provoca una expresión anómala de canales de Na⁺ o de Cl⁻ en el sarcolema; la membrana es hiperexcitable y los potenciales de acción repetitivos producen una contracción sostenida (miotonía). [[K1 s. 245]]'],
      kon: ['Miotonía congénita', 'Autosómica dominante', 'Canal de cloruro ClC-1', 'Miotonía · sin debilidad generalizada · disfunción palatofaríngea → disfagia', '<b>Miotonía congénita.</b> El defecto está en el canal de cloruro ClC-1 del sarcolema; hay miotonía, pero no debilidad generalizada. [[K1 s. 245]]'],
    };
    return comp(el, (nr) => {
      el.innerHTML = `${segH('Enfermedad', 'h', [['duchenne', 'Duchenne'], ['becker', 'Becker'], ['dm', 'Distrofia miotónica'], ['kon', 'Miotonía congénita']], hk)}<div class="f54-hst"><svg class="f54-svg" viewBox="0 0 400 290" role="img" aria-label="Membrana del miocito: canales y unión actina-distrofina-sarcolema; se marca el punto alterado en la enfermedad seleccionada"><defs><pattern id="f54-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" stroke="var(--muted)" stroke-width="2"/></pattern></defs><g class="f54-hg"></g></svg><div class="f54-card f54-hcard"></div></div>`;
      const g = el.querySelector('.f54-hg'), card = el.querySelector('.f54-hcard');
      const draw = () => {
        const dys = hk === 'duchenne', bek = hk === 'becker', na = hk === 'dm', cl = hk === 'dm' || hk === 'kon', spikes = na || cl;
        const lab = (x, y, t, c = '', a = 'start') => `<text x="${x}" y="${y}" class="f54-t f54-s" fill="${c || 'var(--ink)'}" text-anchor="${a}">${t}</text>`;
        let s = `<rect x="6" y="38" width="388" height="9" rx="3" fill="var(--chip)" stroke="var(--line)" stroke-width="2.4"/>${lab(390, 80, 'sarcolema', 'var(--muted)', 'end')}`;
        s += `<rect x="60" y="28" width="16" height="28" rx="4" fill="${na ? 'var(--crit-soft)' : 'var(--c-basic-soft)'}" stroke="${na ? 'var(--crit)' : 'var(--c-basic)'}" stroke-width="${na ? 3.4 : 2.4}"/>${lab(68, 20, 'Canal de Na⁺', na ? 'var(--crit)' : '', 'middle')}`;
        s += `<rect x="150" y="28" width="16" height="28" rx="4" fill="${cl ? 'var(--crit-soft)' : 'var(--ok-soft)'}" stroke="${cl ? 'var(--crit)' : 'var(--ok)'}" stroke-width="${cl ? 3.4 : 2.4}"/>${lab(158, 20, hk === 'kon' ? 'Canal de Cl⁻ (ClC-1)' : 'Canal de Cl⁻', cl ? 'var(--crit)' : '', 'middle')}`;
        if (spikes) s += `<path d="M10 100l14 0l6-26l6 40l6-14h14l6-26l6 40l6-14h14l6-26l6 40l6-14h40" transform="translate(0 -4)" fill="none" stroke="var(--crit)" stroke-width="2.2"/>${lab(6, 132, 'PA repetitivos', 'var(--crit)')}`;
        const oy = dys ? 22 : 0;
        // distrofin zinciri
        if (dys) s += `<line x1="250" y1="50" x2="250" y2="128" stroke="var(--crit)" stroke-width="3.4" stroke-dasharray="6 6"/>${lab(262, 92, 'Falta la distrofina', 'var(--crit)')}<rect x="150" y="56" width="240" height="68" fill="url(#f54-hatch)" opacity=".28"/>${lab(390, 140, 'tejido fibroso', 'var(--muted)', 'end')}`;
        else if (bek) s += `<path d="M250 50v20M250 84v14M250 112v14" stroke="var(--warn)" stroke-width="3" stroke-linecap="round"/>${lab(262, 92, 'Reducida y de estructura anómala', 'var(--warn)')}`;
        else s += `<path d="M250 50c-8 12 8 20 0 32s8 20 0 34" fill="none" stroke="var(--c-clin)" stroke-width="4"/>${lab(262, 92, 'Distrofina', 'var(--c-clin)')}`;
        s += `<g transform="translate(0 ${oy})"><rect x="214" y="128" width="72" height="22" rx="6" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"/>${lab(250, 144, 'prot. de soporte', '', 'middle')}`;
        s += `<line x1="250" y1="150" x2="250" y2="168" stroke="var(--c-basic)" stroke-width="3"/><line x1="40" y1="176" x2="380" y2="176" stroke="var(--c-basic)" stroke-width="5" stroke-linecap="round"/>${[60, 110, 160, 210, 290, 340].map((x) => `<circle cx="${x}" cy="176" r="5" fill="var(--c-basic)"/>`).join('')}${lab(46, 164, 'Actina', 'var(--c-basic)')}`;
        s += `<g stroke="var(--ink)" stroke-width="2.6" fill="none"><path d="M64 150l5 8l-10 8l10 8l-10 8l10 8l-10 8l5 8"/></g>${lab(76, 154, 'Disco Z')}`;
        s += `<rect x="90" y="196" width="260" height="14" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.2"/>${lab(220, 232, 'miosina (filamento grueso)', 'var(--muted)', 'middle')}</g>`;
        if (dys) s += lab(214, 262 + 8, 'sarcómero desprendido de la membrana', 'var(--crit)');
        g.innerHTML = s;
        const d = H[hk];
        card.innerHTML = `<b>${d[0]}</b><dl class="kv"><dt>Herencia</dt><dd>${d[1]}</dd><dt>Defecto</dt><dd>${d[2]}</dd><dt>Clínica</dt><dd>${d[hk === 'dm' ? 3 : 3]}</dd></dl>`;
        basSec(el, 'h', hk); capSet(el, d[hk === 'dm' ? 5 : 4]);
      };
      const onClick = (e) => { const b = e.target.closest('[data-h]'); if (b) { hk = b.dataset.h; draw(); } };
      el.addEventListener('click', onClick); draw();
      return () => el.removeEventListener('click', onClick);
    });
  };

  /* ---------- 11 · Atrofi ---------- */
  VIZ.f54_atrofi = (el) => {
    let day = 0, playing = false, stopT = null, acc = 0;
    const lo = (n) => 100 * Math.pow(0.96, n), hi = (n) => 100 * Math.pow(0.98, n);
    return comp(el, (nr) => {
      const W = nr ? 360 : 640, Hh = nr ? 430 : 270;
      el.innerHTML = `<div class="btn-row f54-ctl"><button type="button" class="btn" data-play>Reproducir</button></div>
        <label class="f54-rng"><span>Días en cuidados intensivos: <b data-o="d"></b></span><input type="range" min="0" max="21" step="1" value="${day}" data-r aria-label="Días en cuidados intensivos"></label>
        <svg class="f54-svg" viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Masa muscular restante en el corte del músculo y banda de pérdida según los días"></svg>
        <div class="f54-tags"><span class="tag" data-t>Dificultad para el destete ventilatorio</span><span class="tag" data-t>Neumonía asociada a la ventilación mecánica ↑</span><span class="tag" data-t>Tromboembolia venosa ↑</span></div>
        <div class="f54-neden"><b>Causas de atrofia</b><ul><li>Inactividad</li><li>Neurógena (desnervación)</li><li>Caquexia (TNF-α, IFN-γ, IL-6)</li><li>Fármacos (corticoide: músculos proximales)</li><li>Ayuno</li><li>Envejecimiento (sarcopenia)</li></ul></div>`;
      const svg = el.querySelector('svg'), rng = el.querySelector('[data-r]'), pb = el.querySelector('[data-play]');
      const draw = () => {
        const a = lo(day), b = hi(day), mid = (a + b) / 2;
        const cx = nr ? 180 : 120, cy = nr ? 100 : 118, R0 = nr ? 78 : 92, rb = 22, R = Math.sqrt(rb * rb + (R0 * R0 - rb * rb) * mid / 100);
        let s = `<circle cx="${cx}" cy="${cy}" r="${R0}" fill="none" stroke="var(--muted)" stroke-width="2" stroke-dasharray="5 5"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="${rb}" fill="var(--chip)" stroke="var(--line)" stroke-width="3"/><text x="${cx}" y="${cy + 5}" class="f54-t f54-s f54-m" text-anchor="middle">hueso</text>`;
        s += `<text x="${cx}" y="${cy + R0 + 26}" class="f54-t" text-anchor="middle">Músculo restante: ${fmt(a, 1)}–${fmt(b, 1)}%</text>`;
        // grafik
        const gx0 = nr ? 52 : 286, gx1 = nr ? 340 : 620, gy0 = nr ? 262 : 24, gy1 = nr ? 392 : 214;
        const X = (n) => gx0 + (gx1 - gx0) * n / 21, Y = (p) => gy1 - (gy1 - gy0) * (p - 40) / 60;
        let up = '', dn = '', lw = ''; for (let n = 0; n <= 21; n++) { up += (n ? 'L' : 'M') + X(n).toFixed(1) + ' ' + Y(hi(n)).toFixed(1); lw += (n ? 'L' : 'M') + X(n).toFixed(1) + ' ' + Y(lo(n)).toFixed(1); dn = 'L' + X(n).toFixed(1) + ' ' + Y(lo(n)).toFixed(1) + dn; }
        s += `<path d="${up}${dn}Z" fill="var(--crit-soft)" opacity=".9"/><path d="${up}" fill="none" stroke="var(--warn)" stroke-width="2.4"/><path d="${lw}" fill="none" stroke="var(--crit)" stroke-width="2.4"/>`;
        s += `<line x1="${gx0}" y1="${gy1}" x2="${gx1}" y2="${gy1}" stroke="var(--line)" stroke-width="2"/><line x1="${gx0}" y1="${gy0 - 4}" x2="${gx0}" y2="${gy1}" stroke="var(--line)" stroke-width="2"/>`;
        [0, 7, 14, 21].forEach((n) => { s += `<text x="${X(n)}" y="${gy1 + 20}" class="f54-t f54-s f54-m" text-anchor="middle">${n}</text>`; });
        [40, 60, 80, 100].forEach((p) => { s += `<line x1="${gx0 - 4}" y1="${Y(p)}" x2="${gx0}" y2="${Y(p)}" stroke="var(--line)" stroke-width="2"/><text x="${gx0 - 8}" y="${Y(p) + 4}" class="f54-t f54-s f54-m" text-anchor="end">${p}</text>`; });
        s += `<text x="${(gx0 + gx1) / 2}" y="${gy1 + 40}" class="f54-t f54-s f54-m" text-anchor="middle">Día</text><text x="${gx0 + 6}" y="${gy0 - 8}" class="f54-t f54-s f54-m">Masa muscular (%)</text>`;
        s += `<text x="${gx1 - 4}" y="${Y(hi(21)) - 8}" class="f54-t f54-s" fill="var(--warn)" text-anchor="end">2% / día</text><text x="${gx1 - 4}" y="${Y(lo(21)) + 20}" class="f54-t f54-s" fill="var(--crit)" text-anchor="end">4% / día</text>`;
        s += `<line x1="${X(day)}" y1="${gy0 - 4}" x2="${X(day)}" y2="${gy1}" stroke="var(--ink)" stroke-width="2" stroke-dasharray="4 3"/><circle cx="${X(day)}" cy="${Y(hi(day))}" r="4.6" fill="var(--warn)"/><circle cx="${X(day)}" cy="${Y(lo(day))}" r="4.6" fill="var(--crit)"/>`;
        svg.innerHTML = s;
        el.querySelector('[data-o="d"]').textContent = day + ' d';
        el.querySelectorAll('[data-t]').forEach((t) => t.classList.toggle('crit', day >= 7));
        rng.value = day; pb.textContent = playing ? 'Pausar' : 'Reproducir';
        capSet(el, day === 0 ? '<b>Día 0.</b> La masa muscular es del 100%. Aumente el número de días en cuidados intensivos: la pérdida media es del 2–4% al día. [[K1 s. 245]]'
          : `<b>Día ${day}.</b> Masa muscular restante ≈ ${fmt(a, 1)}–${fmt(b, 1)}%. La ICUAW es una debilidad simétrica, flácida, que respeta relativamente los pares craneales; contribuyen los corticoides, los bloqueantes neuromusculares, las citocinas circulantes en la sepsis y la inmovilización. [[K1 s. 245]]` + (day >= 7 ? ' Esta pérdida dificulta el destete ventilatorio; aumenta el riesgo de neumonía asociada a la ventilación mecánica y de tromboembolia venosa. [[K1 s. 245]]' : ''));
      };
      const stop = () => { playing = false; if (stopT) { stopT(); stopT = null; } };
      const play = () => {
        if (playing) { stop(); draw(); return; }
        if (RM) { day = 21; draw(); return; }
        if (day >= 21) day = 0; playing = true; acc = 0;
        stopT = ticker(el, (dt) => { acc += dt; while (acc >= 0.25 && day < 21) { acc -= 0.25; day++; } if (day >= 21) { stop(); } draw(); });
        draw();
      };
      const onClick = (e) => { if (e.target.closest('[data-play]')) play(); };
      const onIn = (e) => { if (e.target.matches('[data-r]')) { stop(); day = +e.target.value; draw(); } };
      el.addEventListener('click', onClick); el.addEventListener('input', onIn); draw();
      return () => { stop(); el.removeEventListener('click', onClick); el.removeEventListener('input', onIn); };
    });
  };
})();
