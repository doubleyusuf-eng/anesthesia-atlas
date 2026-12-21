(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak çizim yardımcıları ---------- */
  const yol = (S, d, o = {}) => `<path d="${d}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w || 1.6};opacity:${o.op ?? 1};stroke-linejoin:round;stroke-linecap:round${o.kesik ? ';stroke-dasharray:5 4' : ''}"/>`;
  const elips = (S, cx, cy, rx, ry, o = {}) => `<ellipse cx="${S.f(cx)}" cy="${S.f(cy)}" rx="${S.f(rx)}" ry="${S.f(ry)}" style="fill:${S.renk(o.dolgu || 'paper')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w || 1.4};opacity:${o.op ?? 1}"${o.r ? ` transform="rotate(${o.r} ${S.f(cx)} ${S.f(cy)})"` : ''}/>`;
  const grup = (x, y, k, ic) => `<g transform="translate(${x} ${y}) scale(${k})">${ic}</g>`;
  // iki kenarlı boru (damar, sinir): dış çizgi + açık iç
  const boru = (S, d, renk, w, ic) => yol(S, d, { renk, w }) + yol(S, d, { renk: ic || renk + '-soft', w: Math.max(1, w - 5) });
  const cubuk = (S, x, y, w, ad, v, renk) => S.t(x, y, ad, { c: 'k' })
    + `<rect x="${S.f(x)}" y="${S.f(y + 8)}" width="${S.f(w)}" height="10" rx="5" style="fill:${S.renk('chip')}"/>`
    + `<rect x="${S.f(x)}" y="${S.f(y + 8)}" width="${S.f(Math.max(6, w * S.clamp(v, 0, 1)))}" height="10" rx="5" style="fill:${S.renk(renk)}"/>`;
  const sst = (a, b, t) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
  const ayna = (d, m) => d.replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g, (_, x, y) => `${2 * m - x} ${y}`);
  const kalpYolu = 'M-30 -40 C-58 -30 -62 10 -44 36 C-28 58 -6 70 8 76 C24 60 46 36 50 4 C54 -26 36 -46 10 -46 C-4 -46 -18 -46 -30 -40Z';
  const kalp = (S, x, y, k, dolgu = 'crit-soft') => grup(x, y, k, yol(S, kalpYolu, { dolgu, renk: 'crit', w: 2.4 })
    + yol(S, 'M2 -42 C-2 0 2 40 8 72', { renk: 'crit', w: 1.6, op: 0.5 }));
  // dar ekranda numara + alt lejant, geniş ekranda yerinde etiket
  const etiketler = (S, liste, m, lejY) => {
    if (!S.dar) return liste.map((e) => S.t(e.x != null ? m(e.lx ?? e.x, e.ly ?? e.y)[0] : 0, m(e.lx ?? e.x, e.ly ?? e.y)[1], e.ad, { a: e.a, c: 'k' })).join('');
    return liste.map((e, i) => { const [x, y] = m(e.x, e.y); return S.rozet(x, y, String(i + 1), { w: 22, dolgu: 'paper', renk: 'ink' }); }).join('')
      + liste.map((e, i) => S.t(20, lejY + i * 22, `<tspan class="sk-b">${i + 1}</tspan>  ${e.ad}`, { c: 'k' })).join('');
  };

  /* ---------- 1) Parkinson: nigrostriatal devre (koronal kesit) ---------- */
  const BEYIN_K = 'M180 22 C104 22 34 62 24 128 C16 188 52 236 112 252 C138 258 152 262 160 276 L164 300 L196 300 L200 276 C208 262 222 258 248 252 C308 236 344 188 336 128 C326 62 256 22 180 22Z';
  const PUTAMEN = 'M236 118 C258 110 272 136 264 170 C257 192 236 188 232 166 C228 146 228 126 236 118Z';
  const KAUDAT = 'M198 96 C214 90 222 102 216 118 C210 128 197 122 196 110Z';
  const VENTRIKUL = 'M184 92 C196 92 200 104 192 116 L184 124Z';
  const PALLIDUS = 'M222 140 C232 136 236 160 229 176 C221 182 214 166 216 152Z';
  const PD = {
    hastalik: { ad: 'Enfermedad no tratada', uret: 0.3, rozet: ['Bradicinesia, rigidez, temblor', 'warn'],
      m: 'En la vía nigroestriada disminuye la dopamina y los núcleos gabaérgicos de los ganglios basales se vuelven más activos. El tálamo se inhibe y disminuye el estímulo del tálamo a la corteza motora. [[K7 s. 1154]]' },
    tedavi: { ad: 'Se mantiene la levodopa', uret: 0.8, rozet: ['Déficit de dopamina corregido en parte', 'ok'],
      m: 'La levodopa, precursor de la dopamina, compensa en parte el déficit de dopamina del estriado. Como su semivida es corta, los fármacos se mantienen, incluida la mañana de la intervención. [[K7 s. 1154–1155]]' },
    kesildi: { ad: 'Dosis matutina omitida', uret: 0.12, rozet: ['Rigidez: la ventilación puede dificultarse', 'crit'],
      m: 'Si la levodopa se suspende de forma brusca, el efecto de la dopamina cae con rapidez. El aumento de la rigidez muscular puede dificultar la ventilación. [[K7 s. 1155]]' },
    antag: { ad: 'Fármaco antidopaminérgico', uret: 0.8, blok: true, rozet: ['Los síntomas pueden empeorar', 'crit'],
      m: 'Aunque se produzca dopamina, las fenotiazinas, las butirofenonas como el droperidol y la metoclopramida pueden agravar los síntomas por su efecto antidopaminérgico, por lo que se evitan. [[K7 s. 1155]]' }
  };
  VIZ.kl09b_parkinson = (el) => SEKIL.sahne(el, {
    baslik: 'Circuito de los ganglios basales en la enfermedad de Parkinson', vb: [640, 312], vbDar: [380, 560], hareket: true, sure: 20,
    secenek: { id: 'd', ad: 'Estado', liste: Object.keys(PD).map((d) => ({ d, ad: PD[d].ad })) },
    ciz(S, t, p) {
      const s = PD[p.d], eff = s.blok ? 0.15 : s.uret, gaba = 1 - 0.75 * eff, rij = 1 - eff;
      const ox = S.dar ? 10 : 8, oy = 6;
      let g = yol(S, BEYIN_K, { dolgu: 'paper', renk: 'basic-soft', w: 14 }) + yol(S, BEYIN_K, { renk: 'line', w: 1.6 })
        + yol(S, 'M180 24 L180 88', { renk: 'line', w: 1.4 })
        + yol(S, 'M196 24 C246 26 288 44 314 74', { renk: 'accent', w: 10, op: 0.2 + 0.8 * eff });
      [VENTRIKUL, ayna(VENTRIKUL, 180)].forEach((d) => { g += yol(S, d, { dolgu: 'accent-soft', renk: 'line', w: 1.2 }); });
      [180, 0].forEach((m, i) => {
        const A = (d) => (i ? d : ayna(d, 180));
        g += yol(S, A(PUTAMEN), { dolgu: 'basic-soft', renk: 'basic', w: 1.6 }) + yol(S, A(KAUDAT), { dolgu: 'basic-soft', renk: 'basic', w: 1.6 })
          + yol(S, A(PALLIDUS), { dolgu: 'crit-soft', renk: 'crit', w: 1.4 + 1.6 * gaba });
      });
      g += elips(S, 196, 166, 16, 22, { dolgu: 'warn-soft', renk: 'warn' }) + elips(S, 164, 166, 16, 22, { dolgu: 'warn-soft', renk: 'warn' })
        + elips(S, 200, 242, 10, 4, { dolgu: 'ink', op: 0.25 + 0.6 * s.uret, r: -25 }) + elips(S, 160, 242, 10, 4, { dolgu: 'ink', op: 0.25 + 0.6 * s.uret, r: 25 });
      const nigro = [ [200, 238], [214, 222], [232, 200], [244, 178]].map((q) => q);
      const kortex = [ [202, 150], [214, 118], [244, 80], [282, 52]];
      g += yol(S, 'M200 238 C214 222 232 200 244 178', { renk: 'basic', w: 2, op: 0.6 })
        + S.akis(nigro, t, { renk: 'basic', n: Math.max(1, Math.round(7 * s.uret)), hiz: 0.35, r: 3.6 })
        + S.ok([ [221, 162], [211, 164]].map((q) => q), { renk: 'crit', w: 1.5 + 4 * gaba })
        + yol(S, 'M202 150 C214 118 244 80 282 52', { renk: 'accent', w: 2, op: 0.5 })
        + S.akis(kortex, t, { renk: 'accent', n: Math.max(1, Math.round(7 * eff)), hiz: 0.3, r: 3.6 });
      if (s.blok) g += [ [240, 166], [252, 154], [247, 180]].map(([x, y]) => yol(S, `M${x - 5} ${y - 5} L${x + 5} ${y + 5} M${x + 5} ${y - 5} L${x - 5} ${y + 5}`, { renk: 'crit', w: 2.6 })).join('');
      const m = (x, y) => [ox + x, oy + y];
      let svg = grup(ox, oy, 1, g)
        + S.t(...m(350, 16), 'Corteza motora', { a: 'end', c: 'k' })
        + S.t(...m(96, 154), 'Estriado', { a: 'end', c: 'k' })
        + S.t(...m(180, 214), 'Tálamo', { a: 'middle', c: 'k' })
        + S.cizgi([m(211, 268), m(203, 248)], { renk: 'muted', w: 1 }) + S.t(...m(214, 278), 'Sustancia negra', { c: 'k' });
      const x0 = S.dar ? 16 : 396, w = S.dar ? 348 : 228, y0 = S.dar ? 334 : 34;
      svg += S.t(x0, y0 - 8, s.ad, { c: 'b' })
        + cubuk(S, x0, y0 + 14, w, 'Efecto dopaminérgico estriatal', eff, 'basic')
        + cubuk(S, x0, y0 + 62, w, 'Núcleos gabaérgicos → tálamo (inhibición)', gaba, 'crit')
        + cubuk(S, x0, y0 + 110, w, 'Tálamo → corteza motora', eff, 'accent')
        + cubuk(S, x0, y0 + 158, w, 'Rigidez muscular', rij, rij > 0.75 ? 'crit' : 'warn')
        + S.rozet(x0 + w / 2, y0 + 214, s.rozet[0], { dolgu: s.rozet[1] + '-soft', renk: s.rozet[1] });
      return svg;
    },
    metin: (p) => PD[p.d].m
  });

  /* ---------- 2) Demans: antikolinerjik ve kan–beyin bariyeri ---------- */
  const AK = {
    atropin: { ad: 'Atropina', gecer: true, m: 'El efecto anticolinérgico central de la atropina puede contribuir a la confusión posoperatoria. Los autores evitan la premedicación en el paciente con demencia siempre que es posible. [[K7 s. 1157]]' },
    skop: { ad: 'Escopolamina', gecer: true, m: 'La escopolamina también actúa a nivel central y puede contribuir a la confusión posoperatoria en el paciente anciano con demencia. [[K7 s. 1157]]' },
    gliko: { ad: 'Glicopirrolato', gecer: false, m: 'El glicopirrolato no atraviesa la barrera hematoencefálica. Por ello se prefiere cuando se necesita un anticolinérgico fuera de la reanimación. [[K7 s. 1157]]' }
  };
  VIZ.kl09b_demans = (el) => SEKIL.sahne(el, {
    baslik: 'Paso de los anticolinérgicos por la barrera hematoencefálica', vb: [640, 300], vbDar: [380, 330], hareket: true, sure: 30,
    secenek: { id: 'i', ad: 'Anticolinérgico', liste: Object.keys(AK).map((d) => ({ d, ad: AK[d].ad })) },
    ciz(S, t, p) {
      const W = S.w, H = S.h, a = AK[p.i];
      let s = `<rect x="0" y="40" width="${W}" height="60" style="fill:${S.renk('crit-soft')};opacity:.55"/>`
        + `<rect x="0" y="124" width="${W}" height="${H - 164}" style="fill:${S.renk('basic-soft')};opacity:.45"/>`;
      for (let x = -20; x < W; x += 64) {
        [ [100, 'alt'], [26, 'ust']].forEach(([y]) => {
          s += yol(S, `M${x + 4} ${y} h56 q5 0 5 7 q0 7 -5 7 h-56 q-5 0 -5 -7 q0 -7 5 -7Z`, { dolgu: 'paper', renk: 'crit', w: 1.2 })
            + elips(S, x + 32, y + 7, 9, 3.4, { dolgu: 'crit', op: 0.35 })
            + `<rect x="${x + 62}" y="${y + 1}" width="3" height="12" style="fill:${S.renk('ink')}"/>`;
        });
      }
      s += yol(S, `M0 120 L${W} 120`, { renk: 'muted', w: 1.2, kesik: true });
      const noron = (x, y) => {
        const r = a.gecer ? 'crit' : 'basic';
        return yol(S, `M${x - 40} ${y - 30} L${x - 8} ${y - 6} M${x + 36} ${y - 34} L${x + 8} ${y - 6} M${x - 34} ${y + 22} L${x - 8} ${y + 6} M${x + 6} ${y + 10} L${x + 60} ${y + 34}`, { renk: r, w: 2.2 })
          + yol(S, `M${x - 12} ${y + 2} C${x - 14} ${y - 14} ${x + 10} ${y - 16} ${x + 12} ${y} C${x + 12} ${y + 12} ${x - 10} ${y + 14} ${x - 12} ${y + 2}Z`, { dolgu: r + '-soft', renk: r, w: 2 });
      };
      const n1 = [W * 0.3, 196], n2 = [W * 0.74, 210];
      s += noron(...n1) + noron(...n2) + S.akis([ [0, 70], [W, 70]], t, { renk: 'clin', n: Math.round(W / 60), hiz: 0.06, r: 4 });
      const girisX = [W * 0.18, W * 0.5, W * 0.82];
      if (a.gecer) {
        s += S.akis([ [girisX[0], 66], [girisX[0] + 8, 108], [girisX[0] + 30, 150], n1], t, { renk: 'clin', n: 2, hiz: 0.3, r: 4 })
          + S.akis([ [girisX[1], 66], [girisX[1] + 4, 108], [girisX[1] + 30, 160], n2], t, { renk: 'clin', n: 2, hiz: 0.25, r: 4 })
          + S.akis([ [girisX[2], 66], [girisX[2] - 6, 108], [n2[0] + 10, 170], n2], t, { renk: 'clin', n: 2, hiz: 0.28, r: 4 });
      } else {
        girisX.forEach((x) => {
          s += S.akis([ [x - 16, 60], [x, 94], [x + 16, 60]], t, { renk: 'clin', n: 1, hiz: 0.5, r: 4 })
            + yol(S, `M${x - 6} ${S.f(97)} L${x + 6} 109 M${x + 6} 97 L${x - 6} 109`, { renk: 'crit', w: 2.4 });
        });
      }
      s += S.t(12, 60, 'Luz capilar', { c: 'k b' }) + S.t(12, 140, 'Endotelio y uniones estrechas', { c: 'k' })
        + S.t(W - 12, H - 52, 'Tejido cerebral', { a: 'end', c: 'k' })
        + S.rozet(W / 2, H - 20, a.gecer ? `${a.ad}: atraviesa la barrera → contribuye a la confusión` : 'Glicopirrolato: no atraviesa la barrera', { dolgu: a.gecer ? 'crit-soft' : 'ok-soft', renk: a.gecer ? 'crit' : 'ok' });
      return s;
    },
    metin: (p) => AK[p.i].m
  });

  /* ---------- 3) MS: demiyelinize aksonda sıcaklığa duyarlı ileti ---------- */
  VIZ.kl09b_ms = (el) => SEKIL.sahne(el, {
    baslik: 'Conducción y temperatura en un axón desmielinizado', vb: [640, 290], vbDar: [380, 320], hareket: true, sure: 5,
    param: [{ id: 'T', ad: 'Temperatura corporal', min: 36.5, max: 39, adim: 0.1, deger: 37, birim: '°C' }],
    ciz(S, t, p) {
      const W = S.w, a = S.dar ? 20 : 40, b = W - (S.dar ? 46 : 70), seg = (b - a) / 7;
      const x = (n) => a + seg * n, y1 = S.dar ? 86 : 82, y2 = S.dar ? 210 : 196;
      const yavas = 1 + (p.T - 36.5) * 1.2, v = (3 * seg) / (1.3 * yavas), blok = p.T >= 38;
      const aks = (y, demiy) => {
        let s = yol(S, `M${a} ${y} L${b + 8} ${y}`, { renk: 'ink', w: 3 });
        for (let n = 0; n < 7; n++) {
          const kayip = demiy && n >= 2 && n <= 4;
          s += kayip ? yol(S, `M${x(n) + 6} ${y - 9} h${seg - 12} M${x(n) + 6} ${y + 9} h${seg - 12}`, { renk: 'warn', w: 1.4, kesik: true })
            : `<rect x="${S.f(x(n) + 5)}" y="${y - 10}" width="${S.f(seg - 10)}" height="20" rx="10" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:1.4"/>`;
        }
        if (demiy) s = `<rect x="${S.f(x(2))}" y="${y - 22}" width="${S.f(3 * seg)}" height="44" rx="12" style="fill:${S.renk('warn-soft')};opacity:.7"/>` + s;
        return s + yol(S, `M${b + 8} ${y - 12} C${b + 30} ${y - 12} ${b + 30} ${y + 12} ${b + 8} ${y + 12}Z`, { dolgu: 'accent-soft', renk: 'accent' });
      };
      const tt = t % 5, atla = 0.22;
      const xT = x(Math.min(7, Math.floor(tt / atla)));
      let xB, amp = 1, ulasti = false;
      if (tt < 2 * atla + atla) xB = x(Math.min(2, Math.floor(tt / atla)));
      else {
        const t2 = tt - 3 * atla, dx = v * t2;
        const D = seg * (0.5 + 1.4 * (39.2 - p.T) / 1.2);
        if (blok && dx >= D) { xB = null; }
        else if (dx < 3 * seg) { xB = x(2) + dx; amp = blok ? 1 - dx / D : 1 - 0.35 * (p.T - 36.5) / 1.5; }
        else { xB = x(Math.min(7, 5 + Math.floor((t2 - 3 * seg / v) / atla))); ulasti = xB >= x(7); }
      }
      const darbe = (xx, y, k) => (xx == null ? '' : `<circle cx="${S.f(xx)}" cy="${y}" r="${S.f(15 * k)}" style="fill:${S.renk('accent')};opacity:.22"/><circle cx="${S.f(xx)}" cy="${y}" r="${S.f(Math.max(2, 7 * k))}" style="fill:${S.renk('accent')}"/>`);
      let s = aks(y1, false) + aks(y2, true) + darbe(xT, y1, 1) + darbe(xB, y2, Math.max(0.15, amp));
      s += S.t(a, y1 - 30, 'Mielina intacta: conducción saltatoria de nodo a nodo', { c: 'k' })
        + S.t(a, y2 - 34, 'Segmento desmielinizado (placa)', { c: 'k' })
        + S.t(x(3.5), y2 + 40, blok ? 'Calor: bloqueo de conducción' : 'La conducción se enlentece pero continúa', { a: 'middle', c: 'k b', renk: blok ? 'crit' : 'warn' })
        + S.rozet(S.dar ? W / 2 : W - 110, S.dar ? y2 + 80 : y2 + 72, blok ? 'Los síntomas empeoran' : (ulasti || tt > 4 ? 'Impulso en destino' : 'En tránsito'), { dolgu: blok ? 'crit-soft' : 'ok-soft', renk: blok ? 'crit' : 'ok' });
      return s;
    },
    metin: (p) => (p.T >= 38
      ? `Temperatura ${String(p.T.toFixed(1)).replace('.', ',')} °C: el axón desmielinizado puede no mantener la conducción y los síntomas empeoran. Por eso se evita el aumento de temperatura en todas las técnicas. [[K7 s. 1158–1159]]`
      : 'El axón desmielinizado todavía puede conducir el estímulo, pero esa conducción es especialmente sensible a la temperatura. Suba la temperatura con el control deslizante. [[K7 s. 1158]]')
  });

  /* ---------- 4) ALS ve GBS: motor yolun hangi parçası? ---------- */
  const KORDON = 'M260 186 C250 172 236 170 232 182 C230 192 240 198 246 200 C238 204 228 212 232 222 C238 232 252 222 260 214 C268 222 282 232 288 222 C292 212 282 204 274 200 C280 198 290 192 288 182 C284 170 270 172 260 186Z';
  VIZ.kl09b_motor = (el) => SEKIL.sahne(el, {
    baslik: 'Vía motora en la ELA y en el síndrome de Guillain–Barré', vb: [640, 350], vbDar: [380, 430], hareket: true, sure: 8,
    secenek: { id: 'h', ad: 'Enfermedad', liste: [{ d: 'als', ad: 'ELA' }, { d: 'gbs', ad: 'Guillain–Barré' }] },
    ciz(S, t, p) {
      const als = p.h === 'als', k = S.dar ? 0.58 : 1, ox = S.dar ? 4 : 0, oy = S.dar ? 4 : 0;
      const m = (x, y) => [ox + x * k, oy + y * k];
      let g = yol(S, 'M20 64 C60 20 140 18 182 48', { renk: 'basic-soft', w: 18 })
        + yol(S, 'M100 66 C100 150 150 190 232 196', { renk: als ? 'muted' : 'basic', w: 3, kesik: als, op: als ? 0.6 : 1 })
        + yol(S, 'M100 44 L111 67 L89 67Z', { dolgu: als ? 'paper' : 'basic-soft', renk: als ? 'muted' : 'basic', w: 2 }) + yol(S, 'M100 44 L100 28', { renk: 'basic', w: 2 })
        + elips(S, 260, 200, 48, 36, { dolgu: 'paper', renk: 'line', w: 1.6 }) + yol(S, KORDON, { dolgu: 'chip', renk: 'muted', w: 1.2 })
        + `<circle cx="280" cy="218" r="6" style="fill:${S.renk(als ? 'paper' : 'clin-soft')};stroke:${S.renk(als ? 'muted' : 'clin')};stroke-width:2"/>`
        + yol(S, 'M286 222 C304 236 318 240 336 240 L500 240', { renk: 'ink', w: 3 });
      for (let i = 0; i < 6; i++) {
        const x = 338 + i * 27, bozuk = !als && (i === 1 || i === 2 || i === 4);
        g += bozuk ? `<rect x="${x}" y="231" width="23" height="18" rx="9" style="fill:none;stroke:${S.renk('crit')};stroke-width:1.4;stroke-dasharray:3 3"/>`
          + yol(S, `M${x + 6} 228 l0 -7 M${x + 6} 221 l-4 -5 M${x + 6} 221 l4 -5`, { renk: 'clin', w: 1.8 })
          : `<rect x="${x}" y="231" width="23" height="18" rx="9" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:1.4"/>`;
      }
      const ince = als ? 10 : 0;
      g += yol(S, 'M500 232 L512 232 L512 248 L500 248', { renk: 'clin', w: 2 })
        + yol(S, `M512 240 C540 ${202 + ince} 600 ${206 + ince} 626 240 C600 ${274 - ince} 540 ${278 - ince} 512 240Z`, { dolgu: 'crit-soft', renk: 'crit', w: 2 })
        + [0, 1, 2].map((i) => yol(S, `M${530 + i * 10} ${232 + i} C560 ${228 + i * 3} 590 ${228 + i * 3} 615 240`, { renk: 'crit', w: 1, op: 0.4 })).join('');
      g += als ? S.akis([ [100, 66], [104, 130], [150, 180], [232, 196]], t, { renk: 'muted', n: 1, hiz: 0.2, r: 3.5 }) + S.akis([ [286, 222], [336, 240], [505, 240]], t, { renk: 'muted', n: 1, hiz: 0.2, r: 3.5 })
        : S.akis([ [100, 66], [104, 130], [150, 180], [232, 196]], t, { renk: 'accent', n: 3, hiz: 0.35, r: 3.5 }) + S.akis([ [286, 222], [336, 240], [400, 240]], t, { renk: 'accent', n: 2, hiz: 0.3, r: 3.5 });
      let s = grup(ox, oy, k, g) + etiketler(S, [
        { x: 60, y: 34, ad: 'Corteza motora', lx: 190, ly: 40 },
        { x: 100, y: 120, ad: als ? 'Motoneurona superior (pérdida)' : 'Motoneurona superior', lx: 116, ly: 124 },
        { x: 280, y: 218, ad: als ? 'Asta anterior, motoneurona inferior (pérdida)' : 'Asta anterior, motoneurona inferior', lx: 260, ly: 270, a: 'middle' },
        { x: 418, y: 240, ad: als ? 'Nervio periférico y mielina' : 'Ataque inmunitario a la mielina', lx: 418, ly: 214, a: 'middle' },
        { x: 570, y: 240, ad: als ? 'Músculo: atrofia, fasciculaciones' : 'Músculo', lx: 570, ly: 198, a: 'middle' }
      ], m, 198);
      // tutulum şeridi
      const sx = S.dar ? 16 : 40, sw = S.dar ? 348 : 560, sy = S.dar ? 330 : 300, u = (t % 8) / 8;
      const sira = [0, 1, 2], adlar = ['Pierna', 'Brazo', 'Bulbar, respiratoria'];
      s += S.t(sx, sy - 8, als ? 'Inicio asimétrico; en 2–3 años afecta a toda la musculatura esquelética y bulbar' : 'Parálisis ascendente de inicio súbito y arreflexia', { c: 'k b' });
      adlar.forEach((ad, i) => {
        const bx = sx + i * sw / 3, dol = als ? S.clamp(u * 1.3, 0, 1) : S.clamp(u * 3.3 - sira[i], 0, 1);
        s += `<rect x="${S.f(bx + 2)}" y="${sy}" width="${S.f(sw / 3 - 4)}" height="26" rx="6" style="fill:${S.renk('chip')}"/>`
          + `<rect x="${S.f(bx + 2)}" y="${sy}" width="${S.f((sw / 3 - 4) * dol)}" height="26" rx="6" style="fill:${S.renk(i === 2 ? 'crit-soft' : 'warn-soft')}"/>`
          + S.t(bx + sw / 6, sy + 18, ad, { a: 'middle', c: 'k b' });
      });
      s += S.rozet(S.dar ? S.w / 2 : 520, S.dar ? 386 : 22, 'Succinilcolina: riesgo de hiperpotasemia → evitar', { dolgu: 'crit-soft', renk: 'crit' });
      return s;
    },
    metin: (p) => (p.h === 'als'
      ? 'La ELA causa una pérdida rápida de motoneuronas tanto superiores como inferiores. La debilidad de los músculos respiratorios favorece la aspiración. Siempre que es posible, se extuba al paciente despierto. En fases avanzadas puede resultar difícil el destete de la ventilación mecánica. [[K7 s. 1159]]'
      : 'En el SGB, la respuesta inmunitaria contra la mielina del nervio periférico afecta sobre todo a las motoneuronas inferiores. La afectación bulbar y de los músculos respiratorios es frecuente, y la labilidad autonómica puede causar respuestas hipotensoras o hipertensoras exageradas durante la anestesia. [[K7 s. 1159–1160]]')
  });

  /* ---------- 5) GBS alt tipleri: miyelin mi akson mu? ---------- */
  const GBS = {
    aidp: { ad: 'Desmielinizante (PDIA)', m: 'En la polineuropatía desmielinizante inflamatoria aguda el daño reside en la mielina del nervio periférico. Aproximadamente el 75% de los casos es de este tipo. [[K7 s. 1159–1160]]' },
    aman: { ad: 'Axonal motora (NAMA)', m: 'En la neuropatía axonal motora aguda hay anticuerpos contra los gangliósidos y el daño está en los axones motores. [[K7 s. 1159]]' },
    amsan: { ad: 'Axonal sensitivomotora (NASMA)', m: 'En la neuropatía axonal sensitivomotora aguda se afectan tanto los axones motores como los sensitivos. [[K7 s. 1159]]' }
  };
  VIZ.kl09b_gbs = (el) => SEKIL.sahne(el, {
    baslik: 'Localización del daño en los subtipos de Guillain–Barré', vb: [640, 300], vbDar: [380, 320], hareket: true, sure: 40,
    secenek: { id: 'g', ad: 'Subtipo', liste: Object.keys(GBS).map((d) => ({ d, ad: GBS[d].ad })) },
    ciz(S, t, p) {
      const W = S.w, a = S.dar ? 44 : 64, b = W - (S.dar ? 56 : 84), y1 = 92, y2 = 188, aidp = p.g === 'aidp';
      const kopuk = { m: p.g !== 'aidp', d: p.g === 'amsan' }, kx = a + (b - a) * 0.55;
      const lif = (y, tur) => {
        const kop = kopuk[tur];
        let s = kop ? yol(S, `M${a} ${y} L${kx - 8} ${y} M${kx + 8} ${y} L${b} ${y}`, { renk: 'ink', w: 3 }) + yol(S, `M${kx - 8} ${y} L${kx + 8} ${y}`, { renk: 'crit', w: 3, kesik: true })
          : yol(S, `M${a} ${y} L${b} ${y}`, { renk: 'ink', w: 3 });
        const n = Math.floor((b - a - 30) / 34);
        for (let i = 0; i < n; i++) {
          const x = a + 26 + i * 34, soy = aidp && (i % 2 === 1 || (tur === 'm' && i % 3 === 0));
          s += soy ? `<rect x="${S.f(x)}" y="${y - 9}" width="28" height="18" rx="9" style="fill:none;stroke:${S.renk('crit')};stroke-width:1.3;stroke-dasharray:3 3"/>`
            : `<rect x="${S.f(x)}" y="${y - 9}" width="28" height="18" rx="9" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:1.3"/>`;
          if (soy && i % 4 === 1) s += yol(S, `M${x + 4} ${y + 12} c4 -8 18 -8 20 0 c4 8 -6 14 -12 10 c-6 4 -12 -2 -8 -10Z`, { dolgu: 'clin-soft', renk: 'clin', w: 1.2 });
        }
        if (kop) [-22, -6, 10, 26].forEach((d) => { s += yol(S, `M${kx + d} ${y - 12} l0 -7 M${kx + d} ${y - 19} l-4 -5 M${kx + d} ${y - 19} l4 -5`, { renk: 'clin', w: 1.8 }); });
        return s;
      };
      let s = `<rect x="6" y="54" width="${a - 22}" height="176" rx="14" style="fill:${S.renk('paper')};stroke:${S.renk('line')};stroke-width:1.4"/>`
        + S.t(a / 2 - 5, 142, 'Médula espinal', { a: 'middle', c: 'k', r: -90 })
        + lif(y1, 'm') + lif(y2, 'd')
        + elips(S, a + 10, y2, 12, 9, { dolgu: 'warn-soft', renk: 'warn' })
        + yol(S, `M${b} ${y1} L${b + 6} ${y1} M${b + 8} ${y1} C${b + 20} ${y1 - 24} ${W - 18} ${y1 - 24} ${W - 6} ${y1} C${W - 18} ${y1 + 24} ${b + 20} ${y1 + 24} ${b + 8} ${y1}Z`, { dolgu: 'crit-soft', renk: 'crit', w: 1.8 })
        + yol(S, `M${b} ${y2} l18 -12 M${b} ${y2} l20 0 M${b} ${y2} l18 12`, { renk: 'warn', w: 2 })
        + yol(S, `M${W - 30} ${y2 - 30} L${W - 30} ${y2 + 30}`, { renk: 'warn-soft', w: 8 });
      s += S.akis(kopuk.m ? [ [a, y1], [kx - 10, y1]] : [ [a, y1], [b, y1]], t, { renk: 'accent', n: aidp ? 2 : 3, hiz: aidp ? 0.05 : 0.12, r: 4 })
        + S.akis(kopuk.d ? [ [kx + 10, y2], [b, y2]] : [ [a, y2], [b, y2]], t, { renk: 'accent', n: aidp ? 2 : 3, hiz: aidp ? 0.05 : 0.12, r: 4, ters: true });
      s += S.t(a + 4, y1 - 22, 'Axón motor → músculo', { c: 'k b' }) + S.t(a + 4, y2 - 22, 'Axón sensitivo ← piel', { c: 'k b' });
      const by = 248, bw = W - 2 * a + 40, bx = a - 20, aw = bw * 0.75;
      s += `<rect x="${bx}" y="${by}" width="${S.f(aw)}" height="28" rx="6" style="fill:${S.renk(aidp ? 'clin-soft' : 'chip')};stroke:${S.renk(aidp ? 'clin' : 'line')};stroke-width:1.4"/>`
        + `<rect x="${S.f(bx + aw + 3)}" y="${by}" width="${S.f(bw - aw - 3)}" height="28" rx="6" style="fill:${S.renk(aidp ? 'chip' : 'clin-soft')};stroke:${S.renk(aidp ? 'line' : 'clin')};stroke-width:1.4"/>`
        + S.t(bx + aw / 2, by + 19, 'Desmielinizante ≈ 75%', { a: 'middle', c: 'k b' }) + S.t(bx + aw + (bw - aw) / 2, by + 19, 'Axonal', { a: 'middle', c: 'k b' });
      return s;
    },
    metin: (p) => GBS[p.g].m
  });

  /* ---------- 6) Disotonomide hipotansiyon: dolaşım ve arter basıncı izi ---------- */
  const OT = {
    noraks: { ad: 'Bloqueo neuroaxial', dus: 0.45, wa: 10, gol: 0.9, kas: 1, m: 'La mayoría de los pacientes presenta hipovolemia crónica. Si el déficit de volumen no se corrige antes, la vasodilatación causada por la anestesia espinal o epidural se tolera mal. [[K7 s. 1161]]' },
    genel: { ad: 'Anestesia general + VPP', dus: 0.45, wa: 8, gol: 0.6, kas: 0.55, m: 'Si a los efectos vasodilatadores y depresores cardiacos de los anestésicos generales se suma la presión positiva en la vía aérea, puede aparecer hipotensión grave. Es útil la monitorización continua de la presión intraarterial. [[K7 s. 1161]]' },
    kanama: { ad: 'Hemorragia', dus: 0.42, wa: 5, gol: 0.1, kas: 1, m: 'La pérdida de sangre suele tolerarse mal. La hipotensión se trata con líquidos y, preferiblemente, con un vasopresor de acción directa. [[K7 s. 1161]]' }
  };
  const otBasinc = (p) => {
    const s = OT[p.d], P = 1 - s.dus * (1 - 0.6 * p.f / 100), v = 0.32 * p.v / 100;
    return { s, P, orta: P + v, alt: P + v * 0.4, ust: P + v * 1.6 };
  };
  VIZ.kl09b_otonom = (el) => SEKIL.sahne(el, {
    baslik: 'Origen de la hipotensión y presión arterial en la disautonomía', vb: [640, 300], vbDar: [380, 540], hareket: true, sure: 600,
    secenek: { id: 'd', ad: 'Condición', liste: Object.keys(OT).map((d) => ({ d, ad: OT[d].ad })) },
    param: [{ id: 'f', ad: 'Corrección del déficit de volumen', min: 0, max: 100, adim: 5, deger: 0, birim: '%' },
      { id: 'v', ad: 'Vasopresor directo', min: 0, max: 100, adim: 5, deger: 0, birim: '%' }],
    ciz(S, t, p) {
      const B = otBasinc(p), s = B.s, hacim = s.gol < 0.5 ? 0.35 + 0.5 * p.f / 100 : 0.6 + 0.3 * p.f / 100;
      const wa = Math.max(3, s.wa - 5 * p.v / 100), wv = 10 + 10 * s.gol, atis = 1 + 0.06 * s.kas * Math.max(0, Math.sin(t * 7));
      const ox = S.dar ? 10 : 6, oy = S.dar ? 4 : 10;
      let g = boru(S, 'M334 262 L150 262 C120 262 104 246 100 222', 'basic', wv)
        + boru(S, 'M100 128 C96 96 110 72 140 70 L262 70', 'crit', 16);
      [272, 298, 324].forEach((x) => { g += boru(S, `M262 70 C${x} 72 ${x} 88 ${x} 106 L${x} 240 C${x} 252 ${x + 2} 258 ${x + 4} 262`, 'crit', wa + 3); });
      g += `<g transform="translate(90 172) scale(${S.f(atis)})">${yol(S, kalpYolu, { dolgu: 'crit-soft', renk: 'crit', w: 2.4 })}${yol(S, 'M2 -42 C-2 0 2 40 8 72', { renk: 'crit', w: 1.6, op: 0.5 })}</g>`;
      g += S.akis([ [100, 128], [104, 90], [140, 70], [262, 70], [298, 110], [298, 238]], t, { renk: 'crit', n: 5, hiz: 0.12 * B.orta, r: 3.6 })
        + S.akis([ [334, 262], [150, 262], [100, 222]], t, { renk: 'basic', n: Math.round(2 + 6 * hacim), hiz: 0.1 * B.orta, r: 3.6 });
      if (p.d === 'genel') g += S.rozet(64, 100, 'VPP', { dolgu: 'warn-soft', renk: 'warn' });
      const m = (x, y) => [ox + x, oy + y];
      let svg = grup(ox, oy, 1, g) + S.t(...m(190, 52), 'Aorta', { a: 'middle', c: 'k' }) + S.t(...m(352, 160), 'Arteriolas', { a: 'middle', c: 'k', r: -90 })
        + S.t(...m(206, 296), s.gol > 0.5 ? 'Estancamiento venoso' : 'Volumen circulante reducido', { a: 'middle', c: 'k' }) + S.t(...m(40, 262), 'Corazón', { a: 'middle', c: 'k' });
      // arter basıncı monitörü
      const mx = S.dar ? 14 : 392, mw = S.dar ? 352 : 236, my = S.dar ? 320 : 24, mh = S.dar ? 200 : 236;
      const Y = (P) => my + mh - 20 - (P - 0.3) / 1.05 * (mh - 50);
      svg += `<rect x="${mx}" y="${my}" width="${mw}" height="${mh}" rx="10" style="fill:${S.renk('paper')};stroke:${S.renk('line')};stroke-width:1.4"/>`
        + S.t(mx + 12, my + 22, 'Presión arterial (invasiva)', { c: 'k b' })
        + S.cizgi([ [mx + 8, Y(1)], [mx + mw - 8, Y(1)]], { renk: 'muted', w: 1, kesik: true }) + S.t(mx + mw - 10, Y(1) - 5, 'basal', { a: 'end', c: 'k m' })
        + S.cizgi([ [mx + 8, Y(0.7)], [mx + mw - 8, Y(0.7)]], { renk: 'crit', w: 1, kesik: true }) + S.t(mx + mw - 10, Y(0.7) - 5, 'flujo cerebral y coronario en riesgo', { a: 'end', c: 'k', renk: 'crit' });
      if (p.v > 0) svg += `<rect x="${mx + 8}" y="${S.f(Y(B.ust))}" width="${mw - 16}" height="${S.f(Y(B.alt) - Y(B.ust))}" style="fill:${S.renk('warn-soft')};opacity:.8"/>`;
      const nok = [];
      for (let i = 0; i <= 90; i++) {
        const xx = mx + 10 + (mw - 20) * i / 90, ph = (((xx - mx) / 52 - t * 1.1) % 1 + 1) % 1;
        const gg = ph < 0.14 ? Math.sin(ph / 0.14 * Math.PI / 2) : Math.exp(-(ph - 0.14) * 3) + 0.14 * Math.exp(-(((ph - 0.4) / 0.05) ** 2));
        nok.push([xx, Y(B.orta) - (gg - 0.5) * 34 * B.orta]);
      }
      svg += S.cizgi(nok, { renk: 'crit', w: 2.2 });
      const r = B.ust > 1.15 && p.v > 0 ? ['La HTA también es perjudicial', 'warn'] : B.orta < 0.7 ? ['Hipotensión grave', 'crit'] : ['Presión mantenida', 'ok'];
      svg += S.rozet(mx + mw / 2, my + mh + (S.dar ? 4 : 22) - (S.dar ? 0 : 0), r[0], { dolgu: r[1] + '-soft', renk: r[1] });
      return svg;
    },
    metin: (p) => {
      const B = otBasinc(p);
      let m = B.s.m;
      if (p.v > 0) m += ' La banda amarilla indica que la denervación puede modificar la relación dosis–respuesta del vasopresor. [[K7 s. 1161]]';
      if (B.ust > 1.15 && p.v > 0) m += ' La hipertensión marcada también puede ser tan perjudicial como la hipotensión. [[K7 s. 1161]]';
      return m;
    }
  });

  /* ---------- 7) Edinsel disotonominin dağılımı: sinir sistemi haritası ---------- */
  const NED = {
    izole: { ad: 'Aislada', ornek: 'Fallo autonómico puro', kes: [0.62, 0.66], m: 'En el fallo autonómico puro, la disfunción autonómica adquirida está aislada y no se acompaña de otro proceso neurológico. [[K7 s. 1160]]' },
    yaygin: { ad: 'Degeneración generalizada', ornek: 'Parkinson, Shy–Drager, AOPC', kes: [0.04, 0.04], m: 'En los procesos degenerativos generalizados, como el síndrome de Shy–Drager, la enfermedad de Parkinson y la atrofia olivopontocerebelosa (AOPC), aparecen signos autonómicos asociados. [[K7 s. 1160]]' },
    segment: { ad: 'Segmentaria', ornek: 'Lesión medular, EM', kes: [0.36, 0.3], m: 'La EM, la siringomielia, la distrofia simpática refleja y la lesión medular pueden causar disfunción autonómica segmentaria. [[K7 s. 1160–1161]]' },
    periferik: { ad: 'Nervio periférico', ornek: 'Diabetes, SGB, amiloidosis', kes: [0.85, 0.85], m: 'El SGB, la diabetes, el consumo crónico de alcohol, la amiloidosis y la porfiria pueden causar disfunción autonómica a través de los nervios periféricos. [[K7 s. 1161]]' }
  };
  const kes = (S, pts, u) => {
    const out = [pts[0]]; let L = 0; const seg = [];
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
    let kalan = u * L;
    for (let i = 0; i < seg.length; i++) { if (kalan <= seg[i]) { out.push(S.boyunca([pts[i], pts[i + 1]], kalan / seg[i])); return out; } kalan -= seg[i]; out.push(pts[i + 1]); }
    return out;
  };
  VIZ.kl09b_neden = (el) => SEKIL.sahne(el, {
    baslik: 'Localización de la disfunción autonómica adquirida', vb: [640, 312], vbDar: [380, 520], hareket: true, sure: 60,
    secenek: { id: 'n', ad: 'Afectación', liste: Object.keys(NED).map((d) => ({ d, ad: NED[d].ad })) },
    ciz(S, t, p) {
      const o = NED[p.n], ox = S.dar ? 10 : 8, oy = 6, H = (k) => (p.n === k ? 'crit' : null);
      let g = yol(S, 'M40 60 C40 20 110 4 160 16 C200 24 220 50 214 78 C210 96 190 104 170 102 L150 102 C140 110 132 112 126 108 C110 112 90 110 70 100 C50 94 40 80 40 60Z', { dolgu: H('yaygin') ? 'crit-soft' : 'paper', renk: H('yaygin') || 'line', w: 1.8 })
        + yol(S, 'M76 30 C90 50 84 70 100 84 M120 20 C124 40 140 52 136 76 M168 30 C164 52 182 64 176 88', { renk: H('yaygin') || 'line', w: 1.2, op: 0.7 })
        + yol(S, 'M150 102 C156 122 188 124 196 100 C184 104 166 104 150 102Z', { dolgu: 'chip', renk: 'line', w: 1.2 })
        + yol(S, 'M128 104 L132 132 L148 132 L150 104', { dolgu: H('yaygin') ? 'crit-soft' : 'paper', renk: H('yaygin') || 'line', w: 1.6 })
        + `<rect x="133" y="130" width="14" height="164" rx="7" style="fill:${S.renk('paper')};stroke:${S.renk('line')};stroke-width:1.6"/>`;
      if (p.n === 'segment') g += `<rect x="129" y="196" width="22" height="34" rx="6" style="fill:${S.renk('crit-soft')};stroke:${S.renk('crit')};stroke-width:2"/>`;
      g += yol(S, 'M176 148 L176 290', { renk: H('izole') || 'muted', w: 1.6 });
      for (let y = 150; y <= 286; y += 17) g += yol(S, `M147 ${y} L170 ${y}`, { renk: 'muted', w: 1.1 }) + elips(S, 176, y, 6, 5, { dolgu: H('izole') ? 'crit-soft' : 'warn-soft', renk: H('izole') || 'warn', w: 1.4 });
      const sin = { renk: H('periferik') || 'warn', w: 2, kesik: p.n === 'periferik' };
      g += yol(S, 'M182 184 C220 184 240 160 280 154', sin) + yol(S, 'M182 252 C220 252 250 248 282 248', sin)
        + boru(S, 'M282 150 L352 150', 'crit', 14)
        + boru(S, 'M284 238 C300 220 334 224 336 246 C338 268 300 274 290 258', 'warn', 11);
      const P1 = [ [140, 96], [140, 184], [176, 184], [220, 182], [280, 154]], P2 = [ [140, 96], [140, 252], [176, 252], [230, 250], [282, 248]];
      const iz1 = kes(S, P1, o.kes[0]), iz2 = kes(S, P2, o.kes[1]);
      g += S.akis(iz1, t, { renk: 'accent', n: 3, hiz: 0.25, r: 3.5 }) + S.akis(iz2, t, { renk: 'accent', n: 3, hiz: 0.22, r: 3.5 });
      [iz1[iz1.length - 1], iz2[iz2.length - 1]].forEach(([x, y]) => { g += yol(S, `M${x - 6} ${y - 6} L${x + 6} ${y + 6} M${x + 6} ${y - 6} L${x - 6} ${y + 6}`, { renk: 'crit', w: 2.6 }); });
      const m = (x, y) => [ox + x, oy + y];
      let s = grup(ox, oy, 1, g) + S.t(...m(126, 210), 'Médula espinal', { a: 'end', c: 'k' }) + S.t(...m(186, 136), 'Cadena simpática', { c: 'k' })
        + S.t(...m(316, 136), 'Vaso', { a: 'middle', c: 'k' }) + S.t(...m(312, 294), 'Víscera', { a: 'middle', c: 'k' }) + S.t(...m(126, 6 + 4), 'Cerebro', { a: 'middle', c: 'k' });
      const x0 = S.dar ? 16 : 392, y0 = S.dar ? 330 : 40;
      Object.keys(NED).forEach((k, i) => {
        const sec = k === p.n, y = y0 + i * 46;
        s += `<circle cx="${x0 + 7}" cy="${y - 5}" r="6" style="fill:${S.renk(sec ? 'crit' : 'chip')}"/>`
          + S.t(x0 + 20, y, NED[k].ad, { c: sec ? 'b' : '' }) + S.t(x0 + 20, y + 19, NED[k].ornek, { c: sec ? 'k' : 'k m' });
      });
      return s;
    },
    metin: (p) => NED[p.n].m
  });

  /* ---------- 8) Yaralanma düzeyi: sagital omurga ---------- */
  const DUZ = {
    c2: { ad: 'C2', i: 1.5, d: 'crit', u: 'crit', a: 'crit', son: 'Soporte ventilatorio + cuadriplejia', m: 'En las secciones por encima de los segmentos C3–5, que inervan el diafragma, se necesita soporte ventilatorio para mantener la vida. La sección por encima de T1 causa cuadriplejia. [[K7 s. 1162]]' },
    c56: { ad: 'C5–6', i: 4.5, d: 'ok', u: 'crit', a: 'crit', son: 'Cuadriplejia', m: 'C5–6 es una de las localizaciones más afectadas y, al estar por encima de T1, se espera cuadriplejia. En las secciones altas se alteran los reflejos de la vía aérea, y la reducción de la CRF y la atelectasia predisponen a la hipoxemia. [[K7 s. 1162–1163]]' },
    t4: { ad: 'T4', i: 10, d: 'ok', u: 'ok', a: 'crit', son: 'Paraplejia', m: 'Las secciones en T2 o por debajo causan paraplejia. En las secciones en T5 o por encima, la hiperactividad simpática es frecuente en la fase crónica. [[K7 s. 1162–1163]]' },
    t12: { ad: 'T12–L1', i: 18.6, d: 'ok', u: 'ok', a: 'crit', son: 'Paraplejia', m: 'T12–L1, junto con C5–6, es una de las localizaciones más afectadas. La sección en T2 o por debajo causa paraplejia; la lesión torácica baja también puede presentarse como cuadro de cola de caballo o de cono medular. [[K7 s. 1162]]' },
    l3: { ad: 'L3', i: 21, d: 'ok', u: 'ok', a: 'warn', son: 'Síndrome de cola de caballo', m: 'En la lesión lumbar, el libro describe con frecuencia una lesión incompleta de las raíces nerviosas, y el cuadro puede verse como síndrome de cola de caballo. [[K7 s. 1162]]' }
  };
  const SEG = ['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12', 'L1', 'L2', 'L3', 'L4', 'L5'];
  VIZ.kl09b_duzey = (el) => SEKIL.sahne(el, {
    baslik: 'Pérdida según el nivel de la lesión', vb: [640, 350], vbDar: [380, 470],
    secenek: { id: 'l', ad: 'Nivel', liste: Object.keys(DUZ).map((d) => ({ d, ad: DUZ[d].ad })) },
    ciz(S, t, p) {
      const o = DUZ[p.l], cx = S.dar ? 74 : 130, yy = (i) => 22 + i * 13, yL = yy(o.i) + 6, yK = yy(19.6);
      let s = '';
      SEG.forEach((ad, i) => {
        s += `<rect x="${cx - 46}" y="${yy(i) + 1}" width="${i > 18 ? 36 : i > 6 ? 32 : 28}" height="11" rx="4" style="fill:${S.renk('paper')};stroke:${S.renk('line')};stroke-width:1.2"/>`;
        if (i % (S.dar ? 3 : 1) === 0 || ad === 'T1') s += S.t(cx - 52, yy(i) + 10, ad, { a: 'end', c: 'k m' });
      });
      s += yol(S, `M${cx - 4} 16 L${cx - 4} ${yK - 4} L${cx} ${yK + 8} L${cx + 4} ${yK - 4} L${cx + 4} 16`, { dolgu: 'basic-soft', renk: 'basic', w: 1.6 });
      for (let k = -3; k <= 3; k++) s += yol(S, `M${cx + k * 0.8} ${yK + 4} L${cx + k * 3.2} 336`, { renk: 'basic', w: 1.1 });
      s += `<rect x="${cx - 6}" y="${S.f(yL)}" width="12" height="${S.f(Math.max(0, Math.min(yK + 8, 340) - yL))}" style="fill:${S.renk('crit-soft')};opacity:.85"/>`
        + `<rect x="${cx - 50}" y="${S.f(yL - 3)}" width="66" height="6" rx="3" style="fill:${S.renk('crit')}"/>`
        + S.t(cx + 20, yL + 4, 'Sección', { c: 'k b', renk: 'crit' });
      // frenik sinir, pleksuslar
      const dx = S.dar ? 170 : 250, dw = S.dar ? 150 : 190, dyy = 214;
      s += yol(S, `M${cx + 4} ${yy(3.5)} C${cx + 60} ${yy(4)} ${dx + 10} ${yy(8)} ${dx + dw / 2} ${dyy - 40}`, { renk: o.d === 'crit' ? 'crit' : 'basic', w: 1.8, kesik: o.d === 'crit' })
        + yol(S, `M${dx} ${dyy} C${dx + 20} ${dyy - 60} ${dx + dw - 20} ${dyy - 60} ${dx + dw} ${dyy}`, { renk: o.d, w: 7 }) + yol(S, `M${dx} ${dyy} C${dx + 20} ${dyy - 60} ${dx + dw - 20} ${dyy - 60} ${dx + dw} ${dyy}`, { renk: o.d + '-soft', w: 3 })
        + S.t(dx + dw / 2, dyy + 22, 'Diafragma (frénico: C3–5)', { a: 'middle', c: 'k b' });
      const ux = S.dar ? 300 : 520, uy = 92, ay = 312;
      s += yol(S, `M${cx + 4} ${yy(6)} C${cx + 80} ${yy(6)} ${ux - 120} ${uy} ${ux - 66} ${uy}`, { renk: o.u, w: 1.8, kesik: o.u !== 'ok' })
        + yol(S, `M${cx + 6} ${yy(21.5)} C${cx + 80} ${yy(22)} ${ux - 120} ${ay} ${ux - 70} ${ay}`, { renk: o.a, w: 1.8, kesik: o.a !== 'ok' })
        + S.rozet(ux, uy, 'Miembro superior', { dolgu: o.u + '-soft', renk: o.u }) + S.rozet(ux, ay, 'Miembro inferior', { dolgu: o.a + '-soft', renk: o.a });
      const ry = S.dar ? 380 : 30, rx = S.dar ? 20 : dx;
      s += S.t(rx, ry, `${document.documentElement.lang === 'tr' ? 'kesisi' : 'Sección en'} ${o.ad}: <tspan style="fill:${S.renk('crit')}">${o.son}</tspan>`, { c: 'b' })
        + S.t(rx, ry + 22, 'Localizaciones más frecuentes: C5–6 y T12–L1', { c: 'k m' });
      return s;
    },
    metin: (p) => DUZ[p.l].m
  });

  /* ---------- 9) Zaman çizelgesi: süksinilkolin, spinal şok, refleks dönüşü ---------- */
  VIZ.kl09b_zaman = (el) => SEKIL.sahne(el, {
    baslik: 'Riesgos tras la lesión', vb: [640, 300], vbDar: [380, 400],
    param: [{ id: 'g', ad: 'Tras la lesión', min: 0, max: 42, adim: 0.5, deger: 0.5, birim: 'día' }],
    ciz(S, t, p) {
      const dar = S.dar, x0 = dar ? 18 : 170, x1 = S.w - 16, X = (d) => x0 + (x1 - x0) * Math.sqrt(d / 42);
      const ly = dar ? [24, 104, 184, 264] : [28, 90, 152, 214], hh = 32, by = (i) => (dar ? ly[i] + 8 : ly[i]);
      const adlar = ['Succinilcolina', 'Riesgo de salida de K⁺', 'Shock espinal (flácido)', 'Reflejos, espasmo, actividad simpática'];
      let s = `<defs><linearGradient id="kl09b-sok" x1="0" x2="1"><stop offset="0" style="stop-color:${S.renk('warn')};stop-opacity:.55"/><stop offset="1" style="stop-color:${S.renk('warn')};stop-opacity:0"/></linearGradient></defs>`;
      adlar.forEach((ad, i) => { s += dar ? S.t(x0, ly[i], ad, { c: 'k b' }) : S.t(x0 - 12, ly[i] + 21, ad, { a: 'end', c: 'k b' }); });
      // şerit 1
      s += `<rect x="${x0}" y="${by(0)}" width="${S.f(X(1) - x0 - 2)}" height="${hh}" rx="6" style="fill:${S.renk('ok-soft')};stroke:${S.renk('ok')};stroke-width:1.4"/>`
        + `<rect x="${S.f(X(1))}" y="${by(0)}" width="${S.f(x1 - X(1))}" height="${hh}" rx="6" style="fill:${S.renk('crit-soft')};stroke:${S.renk('crit')};stroke-width:1.4"/>`
        + S.t((x0 + X(1)) / 2, by(0) + 21, '24 h', { a: 'middle', c: 'k b' }) + S.t((X(1) + x1) / 2, by(0) + 21, 'Evitar: hiperpotasemia', { a: 'middle', c: 'k b' });
      // şerit 2: K salınımı (şematik)
      const kp = []; for (let d = 1; d <= 42; d += 0.5) kp.push([X(d), by(1) + hh - (hh - 4) * sst(1, 7, d)]);
      s += S.cizgi([ [X(1), by(1) + hh], ...kp, [x1, by(1) + hh]], { renk: 'crit', w: 1.8, dolgu: 'crit-soft' }) + S.cizgi([ [x0, by(1) + hh], [x1, by(1) + hh]], { renk: 'line', w: 1 })
        + S.t(X(7), by(1) - 3, 'primera semana', { a: 'middle', c: 'k m' });
      // şerit 3: spinal şok
      s += `<rect x="${x0}" y="${by(2)}" width="${S.f(X(7) - x0)}" height="${hh}" rx="6" style="fill:${S.renk('warn-soft')};stroke:${S.renk('warn')};stroke-width:1.4"/>`
        + `<rect x="${S.f(X(7))}" y="${by(2)}" width="${S.f(X(21) - X(7))}" height="${hh}" style="fill:url(#kl09b-sok)"/>`
        + S.t(x0 + 8, by(2) + 21, dar ? 'PA↓, FC↓' : 'Hipotensión, bradicardia', { c: 'k b' }) + S.t((X(7) + X(21)) / 2, by(2) + hh + 14, '1–3 semanas', { a: 'middle', c: 'k m' });
      // şerit 4: refleks dönüşü
      const rp = []; for (let d = 0; d <= 42; d += 0.5) rp.push([X(d), by(3) + hh - (hh - 4) * sst(7, 35, d)]);
      s += S.cizgi([ [x0, by(3) + hh], ...rp, [x1, by(3) + hh]], { renk: 'accent', w: 1.8, dolgu: 'accent-soft' }) + S.cizgi([ [x0, by(3) + hh], [x1, by(3) + hh]], { renk: 'line', w: 1 });
      // eksen
      const ay = dar ? 330 : 268;
      s += S.cizgi([ [x0, ay], [x1, ay]], { renk: 'ink', w: 1.4 });
      [ [0, '0'], [1, '1 g'], [7, '7 g'], [21, '21 g'], [42, '42 g']].forEach(([d, e]) => { s += S.cizgi([ [X(d), ay], [X(d), ay + 5]], { renk: 'ink', w: 1.2 }) + S.t(X(d), ay + 20, e, { a: 'middle', c: 'k' }); });
      s += S.cizgi([ [X(p.g), 14], [X(p.g), ay]], { renk: 'ink', w: 2 }) + `<circle cx="${S.f(X(p.g))}" cy="${ay}" r="6" style="fill:${S.renk('ink')}"/>`;
      if (dar) s += S.t(x1, ay + 44, 'eje de tiempo en escala de raíz cuadrada', { a: 'end', c: 'k m' });
      return s;
    },
    metin: (p) => (p.g <= 1
      ? 'Según el libro, la succinilcolina puede usarse en las primeras 24 h. El shock espinal puede causar hipotensión y bradicardia antes de administrar anestésicos; es útil la monitorización directa de la presión arterial. [[K7 s. 1163]]'
      : p.g <= 7 ? 'Pasadas las primeras 24 h no se usa succinilcolina: a medida que los receptores de acetilcolina proliferan fuera de la unión, puede aparecer hiperpotasemia durante la primera semana. Por debajo de la lesión persiste la parálisis flácida. [[K7 s. 1162–1163]]'
        : p.g <= 21 ? 'El shock espinal, con parálisis flácida, suele durar 1–3 semanas. La succinilcolina sigue sin usarse. [[K7 s. 1162–1163]]'
          : 'Mientras los reflejos vuelven lentamente aparecen espasmos musculares e hiperactividad simpática. En la fase crónica el riesgo de hiperpotasemia persiste. [[K7 s. 1162–1164]]')
  });

  /* ---------- 10) Otonom hiperrefleksi: uyarı → sempatik boşalım → barorefleks ---------- */
  VIZ.kl09b_refleks = (el) => SEKIL.sahne(el, {
    baslik: 'Hiperreflexia autonómica', vb: [640, 350], vbDar: [380, 600], hareket: true, sure: 10,
    secenek: { id: 'l', ad: 'Nivel de la sección crónica', liste: [{ d: 't4', ad: 'T4 (T5 y superiores)' }, { d: 't12', ad: 'T12 (por debajo de T10)' }] },
    ciz(S, t, p) {
      const I = p.l === 't4' ? 1 : 0.22, yL = p.l === 't4' ? 150 : 272, tt = t % 10;
      const ox = S.dar ? 10 : 6, oy = 4;
      const sym = sst(2, 4, tt), baro = sst(5, 7, tt), kb = 0.3 + 0.5 * I * sst(2, 5, tt), kh = 0.62 - 0.3 * I * baro;
      let g = yol(S, 'M30 40 C30 12 90 0 130 10 C160 18 172 36 166 56 C160 70 140 74 124 72 L112 72 C100 76 70 74 52 66 C36 60 30 52 30 40Z', { dolgu: 'paper', renk: 'line', w: 1.8 })
        + yol(S, 'M104 72 L106 96 L116 96 L118 72', { dolgu: 'paper', renk: 'line', w: 1.6 })
        + `<rect x="104" y="94" width="14" height="230" rx="7" style="fill:${S.renk('paper')};stroke:${S.renk('line')};stroke-width:1.6"/>`
        + `<circle cx="111" cy="84" r="5" style="fill:${S.renk('accent')}"/>`
        + `<rect x="100" y="${yL - 3}" width="22" height="6" rx="3" style="fill:${S.renk('crit')}"/>`;
      g += S.akis([ [111, 90], [111, yL - 6]], t, { renk: 'accent', n: 3, hiz: 0.5, r: 3 });
      // karotis, kalp, vagus
      g += boru(S, 'M206 96 C206 80 210 60 212 30', 'crit', 10) + elips(S, 211, 58, 8, 12, { dolgu: 'warn-soft', renk: 'warn', w: 1.6 })
        + yol(S, 'M203 58 C170 60 140 70 118 82', { renk: 'warn', w: 1.6, kesik: true })
        + yol(S, 'M118 88 C170 96 220 84 266 70', { renk: 'basic', w: 1.8, kesik: true });
      if (baro > 0.05 && I > 0.5) g += S.akis([ [203, 58], [160, 64], [118, 82]], t, { renk: 'warn', n: 2, hiz: 0.6, r: 3 }) + S.akis([ [118, 88], [190, 92], [266, 70]], t, { renk: 'basic', n: 2, hiz: 0.6, r: 3 });
      const atis = 1 + 0.07 * Math.max(0, Math.sin(tt * (4 + 8 * kh)));
      g += `<g transform="translate(296 58) scale(${S.f(0.45 * atis)})">${yol(S, kalpYolu, { dolgu: 'crit-soft', renk: 'crit', w: 4 })}</g>`;
      // damarlar
      [112, 200, 250, 300].forEach((y) => {
        const alt = y > yL, w = alt ? 13 - 7 * I * sym : 13 + 5 * I * baro;
        g += yol(S, `M118 ${y} C140 ${y} 150 ${y} 168 ${y}`, { renk: 'clin', w: 1.4, kesik: true, op: alt ? 1 : 0.5 })
          + boru(S, `M178 ${y} L346 ${y}`, 'crit', w + 4)
          + S.t(346, y - 12, alt ? (sym > 0.3 && I > 0.5 ? 'se contrae' : '') : (baro > 0.3 && I > 0.5 ? 'se dilata' : ''), { a: 'end', c: 'k b', renk: alt ? 'crit' : 'basic' });
        if (alt && I > 0.5) g += S.akis([ [111, y], [168, y]], t * sym, { renk: 'clin', n: 2, hiz: 0.8, r: 3 });
      });
      g += yol(S, 'M28 300 C28 276 72 276 72 300 C72 322 58 332 50 332 C42 332 28 322 28 300Z', { dolgu: 'warn-soft', renk: 'warn', w: 1.8 })
        + yol(S, 'M72 300 C86 300 94 306 104 306', { renk: 'warn', w: 1.8 });
      if (tt < 3) g += S.akis([ [50, 300], [72, 300], [104, 306]], t, { renk: 'warn', n: 3, hiz: 0.8, r: 3.2 });
      const m = (x, y) => [ox + x, oy + y];
      let s = grup(ox, oy, 1, g) + S.t(...m(98, yL + 4), 'Sección', { a: 'end', c: 'k b', renk: 'crit' })
        + S.t(...m(200, 20), 'Barorreceptor carotídeo', { a: 'middle', c: 'k' }) + S.t(...m(326, 64), 'Corazón', { c: 'k' })
        + S.t(...m(50, 352), 'Estímulo cutáneo / visceral', { a: 'middle', c: 'k' }) + S.t(...m(30, 120), 'Inhibición descendente', { c: 'k', renk: 'accent' });
      // monitör
      const mx = S.dar ? 14 : 392, mw = S.dar ? 352 : 236, my = S.dar ? 384 : 22, mh = S.dar ? 200 : 300;
      const faz = tt < 2 ? 'Estímulo' : tt < 5 ? 'Descarga simpática' : 'Respuesta barorrefleja';
      s += `<rect x="${mx}" y="${my}" width="${mw}" height="${mh}" rx="10" style="fill:${S.renk('paper')};stroke:${S.renk('line')};stroke-width:1.4"/>`
        + S.t(mx + 12, my + 22, faz, { c: 'b' });
      const gx = (u) => mx + 14 + (mw - 28) * u / 10, kbY = (v) => my + mh * 0.5 - v * mh * 0.4, khY = (v) => my + mh - 14 - v * mh * 0.36;
      const kbN = [], khN = [];
      for (let u = 0; u <= tt; u += 0.1) { kbN.push([gx(u), kbY(0.3 + 0.5 * I * sst(2, 5, u))]); khN.push([gx(u), khY(0.62 - 0.3 * I * sst(5, 7, u))]); }
      if (kbN.length > 1) s += S.cizgi(kbN, { renk: 'crit', w: 2.4 }) + S.cizgi(khN, { renk: 'basic', w: 2.4 });
      s += S.t(mx + mw - 12, kbY(kb) - 8 < my + 36 ? my + 40 : kbY(kb) - 8, 'Presión arterial', { a: 'end', c: 'k b', renk: 'crit' })
        + S.t(mx + mw - 12, khY(kh) - 8, 'FC', { a: 'end', c: 'k b', renk: 'basic' })
        + S.cizgi([ [gx(tt), my + 30], [gx(tt), my + mh - 8]], { renk: 'muted', w: 1, kesik: true });
      return s;
    },
    metin: (p, t) => {
      const tt = t % 10;
      const on = p.l === 't12' ? 'En las lesiones por debajo de T10 la hiperactividad simpática es infrecuente y la respuesta es pequeña. [[K7 s. 1163]] ' : '';
      return on + (tt < 2 ? 'El estímulo cutáneo o visceral por debajo de la lesión llega a la médula. Como las vías inhibitorias descendentes están seccionadas, la respuesta no se puede suprimir. [[K7 s. 1163]]'
        : tt < 5 ? 'Por debajo de la lesión, la descarga simpática contrae los vasos y la presión arterial aumenta. [[K7 s. 1163]]'
          : 'Con la respuesta mediada por barorreceptores aparecen vasodilatación y bradicardia por encima de la lesión, y las arritmias son frecuentes. La vasoconstricción persiste por debajo de la lesión. [[K7 s. 1163]]');
    }
  });

  /* ---------- 11) Ensefalit: kafa içi basınç ve perfüzyon (şematik) ---------- */
  VIZ.kl09b_ensefalit = (el) => SEKIL.sahne(el, {
    baslik: 'Edema cerebral y perfusión en la encefalitis', vb: [640, 310], vbDar: [380, 480], hareket: true, sure: 60,
    secenek: { id: 'e', ad: 'Mecanismo', liste: [{ d: 'enf', ad: 'Infeccioso' }, { d: 'oto', ad: 'Autoinmune' }] },
    param: [{ id: 'o', ad: 'Edema cerebral', min: 0, max: 100, adim: 5, deger: 30, birim: '%' }],
    ciz(S, t, p) {
      const u = p.o / 100, cx = S.dar ? 190 : 170, cy = 150, sk = 0.8 + 0.15 * u;
      const nok = [];
      for (let i = 0; i <= 120; i++) { const a = i / 120 * Math.PI * 2, r = 1 + 0.035 * Math.sin(a * 11) + 0.02 * Math.sin(a * 5); nok.push([cx + Math.cos(a) * 128 * sk * r, cy + Math.sin(a) * 100 * sk * r]); }
      let s = elips(S, cx, cy, 138, 110, { dolgu: 'accent-soft', renk: 'none' })
        + S.cizgi(nok, { renk: 'basic', w: 1.8, dolgu: u > 0.6 ? 'crit-soft' : 'basic-soft' })
        + yol(S, `M${cx} ${cy - 100 * sk} L${cx} ${cy + 40}`, { renk: 'basic', w: 1.2, op: 0.6 })
        + elips(S, cx, cy, 146, 118, { dolgu: 'none', renk: 'muted', w: 12 });
      const ak = Math.max(1, Math.round(5 * (1 - 0.8 * u)));
      [ [-40, 0], [40, 1]].forEach(([dx]) => {
        const pts = [ [cx + dx, 300], [cx + dx * 0.9, 262], [cx + dx * 0.6, cy + 30]];
        s += boru(S, `M${cx + dx} 300 L${cx + dx * 0.9} 262 L${S.f(cx + dx * 0.6)} ${cy + 30}`, 'crit', 10) + S.akis(pts, t, { renk: 'crit', n: ak, hiz: 0.35 * (1 - 0.7 * u), r: 3.4 });
      });
      const isaret = p.e === 'enf'
        ? (x, y) => yol(S, `M${x - 5} ${y - 3} l10 6`, { renk: 'clin', w: 4 })
        : (x, y) => yol(S, `M${x} ${y + 6} l0 -6 M${x} ${y} l-5 -6 M${x} ${y} l5 -6`, { renk: 'clin', w: 2 });
      [ [-60, -40], [30, -60], [70, 10], [-80, 20], [-20, 40], [50, 50], [0, -20]].forEach(([dx, dy]) => { s += isaret(cx + dx * sk, cy + dy * sk); });
      s += S.t(cx, 18, 'Cráneo cerrado', { a: 'middle', c: 'k' });
      const x0 = S.dar ? 16 : 360, w = S.dar ? 348 : 262, y0 = S.dar ? 326 : 60;
      const kib = 0.2 + 0.75 * u, perf = 1 - 0.7 * u;
      s += S.t(x0, y0, p.e === 'enf' ? 'Encefalitis asociada a infección' : 'Encefalitis autoinmune', { c: 'b' })
        + cubuk(S, x0, y0 + 26, w, 'Presión intracraneal', kib, kib > 0.6 ? 'crit' : 'warn')
        + cubuk(S, x0, y0 + 74, w, 'Perfusión cerebral', perf, perf < 0.5 ? 'crit' : 'ok')
        + S.rozet(x0 + w / 2, y0 + 134, 'Precaución: aumento de la PIC e hipoperfusión', { dolgu: 'clin-soft', renk: 'clin' });
      return s;
    },
    metin: (p) => `Mecanismo: ${p.e === 'enf' ? 'Infeccioso' : 'Autoinmune'}. El paciente con encefalitis recibe los mismos cuidados que los pacientes en quienes puede aumentar la presión intracraneal y que presentan riesgo de hipoperfusión cerebral. [[K7 s. 1164]]`
  });

  /* ---------- 12–13) Resimler ---------- */
  VIZ.kl09b_duzey_res = el => SEKIL.cizim(el, {
    baslik: 'Niveles anatómicos en la lesión medular',
    giris: 'Seleccione C3–5 y T12–L1 para comparar el nivel que afecta a la respiración con las zonas lesionadas con más frecuencia. [[K7 s. 1162]]',
    gorunumler: [{
      resim: '../img/klinik/09b-omurga-duzey.webp', en: 1024, boy: 1536, kirp: [94, 68, 840, 1380],
      noktalar: [
        { x: 381, y: 300, ad: 'Raíces frénicas C3–5', metin: 'En las lesiones por encima del nivel C3–5 se necesita soporte ventilatorio. [[K7 s. 1162]]' },
        { x: 293, y: 859, ad: 'Diafragma', metin: 'La inervación del diafragma procede del nivel C3–5. [[K7 s. 1162]]' },
        { x: 455, y: 274, ad: "C5–6", metin: 'Es una de las dos regiones donde las lesiones de la columna son más frecuentes. [[K7 s. 1162]]' },
        { x: 479, y: 364, ad: "T1", metin: 'La sección por encima de T1 causa cuadriplejia. [[K7 s. 1162]]' },
        { x: 524, y: 577, ad: "T6", metin: 'En las lesiones medulares crónicas por encima de T6 se espera hiperreflexia autonómica. [[K7 s. 1164]]' },
        { x: 450, y: 912, ad: "T12–L1", metin: 'La unión toracolumbar es la otra región lesionada con frecuencia. [[K7 s. 1162]]' },
        { x: 507, y: 952, ad: 'Cono medular', metin: 'En la lesión torácica baja o lumbar puede afectarse la región del cono. [[K7 s. 1162]]' },
        { x: 522, y: 1186, ad: 'Cola de caballo', metin: 'El síndrome de esta región se asocia sobre todo a una lesión parcial de las raíces nerviosas. [[K7 s. 1162]]' }
      ]
    }]
  });

  VIZ.kl09b_refleks_res = el => SEKIL.cizim(el, {
    baslik: 'Hallazgos clínicos durante la hiperreflexia autonómica',
    giris: 'Compare los hallazgos cutáneos a ambos lados de la lesión y localice dónde se monitoriza la presión arterial. [[K7 s. 1163–1164]]',
    gorunumler: [{
      resim: '../img/klinik/09b-hiperrefleksi.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 286, y: 349, ad: 'Sección torácica alta', metin: 'En una lesión crónica por encima de T6, el estímulo quirúrgico puede desencadenar hiperreflexia. [[K7 s. 1164]]' },
        { x: 616, y: 476, ad: 'Sonda vesical', metin: 'El estímulo cutáneo o visceral por debajo de la lesión puede desencadenar un reflejo autonómico intenso (la sonda representa el estímulo vesical). [[K7 s. 1163]]' },
        { x: 885, y: 372, ad: 'Palidez bajo la lesión', metin: 'La descarga simpática causa vasoconstricción por debajo de la lesión. [[K7 s. 1163]]' },
        { x: 183, y: 329, ad: 'Rubor por encima de la lesión', metin: 'La respuesta barorrefleja al aumento de presión causa vasodilatación por encima de la lesión. [[K7 s. 1163]]' },
        { x: 452, y: 385, ad: 'Catéter arterial radial', metin: 'Es útil la monitorización directa de la presión arterial (el libro lo indica para el shock espinal). [[K7 s. 1163]]' }
      ]
    }]
  });

  VIZ.kl09b_maske = el => SEKIL.cizim(el,{
    baslik:'Mascarilla laríngea', giris:'La mascarilla laríngea usada para controlar la vía aérea se retira al pasar a la evaluación con el paciente despierto. [[K7 s. 1156]]',
    gorunumler:[{ad:'Cara laríngea',resim:'../img/klinik/09b-larengeal-maske.webp',en:1024,boy:683,noktalar:[
      {x:290,y:316,ad:'Tubo de la vía aérea',metin:'Durante la anestesia general con infusión de propofol y remifentanilo, el control de la vía aérea puede lograrse con una mascarilla laríngea. [[K7 s. 1156]]'},
      {x:849,y:594,ad:'Mascarilla',metin:'Al abrirse el campo quirúrgico se detienen las infusiones intravenosas y se retira la mascarilla; una vez colocados los electrodos puede volver a anestesiarse al paciente. [[K7 s. 1156]]'}
    ]}]
  });
  VIZ.kl09b_sirinks = el => SEKIL.cizim(el,{
    baslik:'Corte de la médula cervical', giris:'En la siringomielia se forma dentro de la médula una cavidad que se ensancha progresivamente. [[K7 s. 1161]]',
    gorunumler:[{ad:'Corte transversal',resim:'../img/klinik/09b-sirinks.webp',en:1024,boy:732,noktalar:[
      {x:512,y:365,ad:'Cavidad central',metin:'El aumento de la presión del canal central puede provocar su dilatación o la formación de divertículos y, después, de una cavidad. [[K7 s. 1161]]'},
      {x:900,y:340,ad:'Médula espinal cervical',metin:'La afectación cervical típica causa pérdida motora y sensitiva en los miembros superiores. [[K7 s. 1161]]'}
    ]}]
  });
})();
