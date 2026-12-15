(function () {
  'use strict';
  const VIZ = window.VIZ;
  /* Ortak küçük yardımcılar (yalnız bu ders). Metinler site/data/dersler/klinik-24a.js içindeki KL24A_DALLAR'dan gelir. */
  const yol = (S, d, dolgu, cizgi, w = 2, ek = '') => `<path d="${d}" style="fill:${S.renk(dolgu)};stroke:${S.renk(cizgi)};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ek}"/>`;
  const rad = (a) => a * Math.PI / 180;
  const pol = (cx, cy, r, a) => [cx + r * Math.cos(rad(a)), cy + r * Math.sin(rad(a))];
  const bez = (a, b, c, d, n = 24) => Array.from({ length: n + 1 }, (_, k) => {
    const u = k / n, v = 1 - u;
    return [v*v*v*a[0] + 3*v*v*u*b[0] + 3*v*u*u*c[0] + u*u*u*d[0], v*v*v*a[1] + 3*v*v*u*b[1] + 3*v*u*u*c[1] + u*u*u*d[1]];
  });
  const metinBul = (ad, etiket) => (KL24A_DALLAR[ad].find((d) => d[0] === etiket) || KL24A_DALLAR[ad][0])[3];
  const yumusak = (u) => { const v = Math.max(0, Math.min(1, u)); return v * v * (3 - 2 * v); };

  /* ---------- 1) ERAS çarkı (K7 Şekil 48–1) + sonuç ölçütleri ---------- */
  VIZ.kl24a_program = (el) => {
    const DONEM = [
      { d: 'on', ad: 'Preoperatorio', kisa: 'Antes', renk: 'basic', ogeler: ['Educación, optimización', 'Sin preparación intestinal', 'Carga de HC, ayuno corto', 'Dejar de fumar'] },
      { d: 'sira', ad: 'Intraoperatorio', kisa: 'Durante', renk: 'clin', ogeler: ['Premedicación corta/ninguna', 'Anestésico de acción corta', 'Normotermia', 'Anestesia regional', 'Cirugía mínimamente invasiva', 'Profilaxis de NVPO', 'Manejo de líquidos y sangre'] },
      { d: 'son', ad: 'Posoperatorio', kisa: 'Después', renk: 'accent', ogeler: ['Profilaxis de TVP', 'Alimentación/movilización precoz', 'Analgesia multimodal', 'Revisar catéteres/drenajes', 'Prevenir el íleo', 'Auditoría de adhesión y resultados', 'Plan de alta'] },
    ];
    const SONUC = [['Estancia hospitalaria', 'factores administrativos', true], ['Complicaciones', 'frecuencia, gravedad', false], ['Reingreso', 'disminuye', false], ['Resultado oncológico', 'posible beneficio', true]];
    const toplam = DONEM.reduce((s, d) => s + d.ogeler.length, 0), adim = 360 / toplam;
    const halka = (cx, cy, r1, r2, a1, a2) => {
      const [x1, y1] = pol(cx, cy, r2, a1), [x2, y2] = pol(cx, cy, r2, a2), [x3, y3] = pol(cx, cy, r1, a2), [x4, y4] = pol(cx, cy, r1, a1);
      const b = a2 - a1 > 180 ? 1 : 0;
      return `M${x1} ${y1}A${r2} ${r2} 0 ${b} 1 ${x2} ${y2}L${x3} ${y3}A${r1} ${r1} 0 ${b} 0 ${x4} ${y4}Z`;
    };
    return SEKIL.sahne(el, {
      baslik: 'Componentes de ERAS y medidas de resultado', vb: [640, 400], vbDar: [360, 490], hareket: true, sure: 6,
      secenek: { id: 'g', ad: 'Periodo', liste: [...DONEM.map((d) => ({ d: d.d, ad: d.ad })), { d: 'olcut', ad: 'Medidas de resultado' }] },
      ciz(S, t, p) {
        const dar = S.dar, cx = dar ? 180 : 320, cy = dar ? 150 : 200, r1 = dar ? 40 : 54, r2 = dar ? 116 : 124, rn = dar ? 96 : 100;
        const olcut = p.g === 'olcut';
        let s = '', i0 = 0, akis = '', etiket = '';
        DONEM.forEach((D) => {
          const a1 = -90 + i0 * adim, a2 = a1 + D.ogeler.length * adim, etkin = olcut || p.g === D.d;
          s += yol(S, halka(cx, cy, r1, r2, a1 + 0.8, a2 - 0.8), etkin ? D.renk + '-soft' : 'paper', etkin ? D.renk : 'line', etkin ? 2.2 : 1.4);
          const [lx, ly] = pol(cx, cy, (r1 + rn) / 2 - (dar ? 0 : 4), (a1 + a2) / 2);
          s += S.t(lx, ly + 5, D.kisa, { a: 'middle', c: 'b k', renk: etkin ? D.renk : 'muted' });
          D.ogeler.forEach((og, k) => {
            const a = a1 + (k + 0.5) * adim, [x, y] = pol(cx, cy, rn, a);
            s += S.daire(x, y, dar ? 9 : 7, { dolgu: etkin ? D.renk : 'paper', renk: etkin ? D.renk : 'line', w: 1.6 });
            if (etkin && !olcut) {
              akis += S.akis([[x, y], [cx, cy]], t + k * 0.17, { n: 1, hiz: 0.45, r: 3.4, renk: D.renk });
              if (dar) s += S.t(x, y + 5, String(k + 1), { a: 'middle', c: 'b k', renk: 'paper' });
              else {
                const [ex, ey] = pol(cx, cy, r2 + 9, a), sag = Math.cos(rad(a)) >= 0;
                etiket += S.cizgi([pol(cx, cy, r2 - 2, a), [ex, ey]], { renk: D.renk, w: 1.2 });
                etiket += S.t(ex + (sag ? 4 : -4), ey + 5 + Math.sin(rad(a)) * 6, og, { a: sag ? 'start' : 'end', c: 'k' });
              }
            }
          });
          i0 += D.ogeler.length;
        });
        s += akis;
        const nab = 1 + 0.05 * Math.sin(t * 2.4);
        s += S.daire(cx, cy, (r1 - 7) * nab, { dolgu: 'accent-soft', renk: 'accent', w: 2.4 });
        s += S.t(cx, cy + 1, 'ERAS', { a: 'middle', c: 'b' }) + S.t(cx, cy + 17, 'acumulación', { a: 'middle', c: 'k m' });
        s += etiket;
        if (dar && !olcut) {
          const D = DONEM.find((z) => z.d === p.g);
          s += S.t(20, 284, D.ad + ' componentes', { c: 'b k', renk: D.renk });
          D.ogeler.forEach((og, k) => {
            const y = 304 + k * 26;
            s += S.daire(30, y, 9, { dolgu: D.renk, renk: D.renk }) + S.t(30, y + 5, String(k + 1), { a: 'middle', c: 'b k', renk: 'paper' }) + S.t(48, y + 5, og, { c: 'k' });
          });
        }
        if (olcut) {
          const yer = dar ? [[90, 300], [270, 300], [90, 410], [270, 410]] : [[96, 56], [544, 56], [96, 344], [544, 344]];
          SONUC.forEach(([ad, alt, kesik], k) => {
            const [bx, by] = yer[k], ux = bx - cx, uy = by - cy, L = Math.hypot(ux, uy);
            const bas = [cx + ux / L * (r2 + 4), cy + uy / L * (r2 + 4)], son = [bx - ux / L * (dar ? 34 : 50), by - uy / L * (dar ? 28 : 22)];
            s += S.ok([bas, son], { renk: kesik ? 'muted' : 'clin', w: 2.2, kesik });
            s += S.akis([bas, son], t + k * 0.25, { n: 2, hiz: 0.4, r: 3.2, renk: kesik ? 'muted' : 'clin' });
            s += S.rozet(bx, by, ad, { dolgu: kesik ? 'paper' : 'clin-soft', renk: kesik ? 'muted' : 'clin' }) + S.t(bx, by + 30, alt, { a: 'middle', c: 'k m' });
          });
        }
        return s;
      },
      metin(p) {
        if (p.g === 'olcut') return 'La estancia hospitalaria se sigue con facilidad, pero el día del alta también depende de factores administrativos; la frecuencia y la gravedad de las complicaciones y el reingreso son otras medidas. [[K7 s. 2098]] El beneficio oncológico se basa solo en datos prometedores (flecha discontinua). [[K7 s. 2098]]';
        const D = DONEM.find((z) => z.d === p.g);
        return `<b>${D.ad}:</b> ${D.ogeler.length} componentes (K7 Figura 48–1). [[K7 s. 2097]] Cada uno aporta por sí solo un beneficio limitado; aplicados en conjunto, sus efectos se suman o se refuerzan (acumulación de ganancias marginales). [[K7 s. 2096]]`;
      },
    });
  };

  /* ---------- 2) Perioperatif cerrahi ev: kararından birinci basamağa ---------- */
  VIZ.kl24a_ekip = (el) => {
    const D = KL24A_DALLAR.ekip;
    const ISTASYON = ['Decisión quirúrgica', 'Quirófano', 'Planta, reanimación', 'Atención primaria'];
    const ETKIN = [[0], [1, 2], [3]];
    const ikon = (S, k, x, y, e) => {
      const c = e ? 'clin' : 'muted', d = e ? 'clin-soft' : 'paper';
      if (k === 0) return yol(S, `M${x-22} ${y-28}h30l14 14v44h-44Z`, d, c) + yol(S, `M${x+8} ${y-28}v14h14`, 'none', c, 1.6)
        + [-10, -2, 6, 14].map((v) => S.cizgi([[x-14, y+v], [x+12, y+v]], { renk: c, w: 1.4 })).join('')
        + yol(S, `M${x-6} ${y-18}l4 4 8-9`, 'none', c, 2);
      if (k === 1) return S.cizgi([[x, y-40], [x, y-30]], { renk: c, w: 2 }) + yol(S, `M${x-24} ${y-20}Q${x} ${y-42} ${x+24} ${y-20}Z`, d, c)
        + yol(S, `M${x-18} ${y-19}L${x-30} ${y}H${x+30}L${x+18} ${y-19}Z`, 'accent-soft', 'none', 0, ';opacity:.45')
        + yol(S, `M${x-34} ${y}h68a3 3 0 0 1 0 8h-68a3 3 0 0 1 0-8Z`, d, c) + S.kutu(x-5, y+8, 10, 16, { dolgu: d, renk: c, r: 2 })
        + yol(S, `M${x-18} ${y+30}L${x-12} ${y+24}H${x+12}L${x+18} ${y+30}Z`, d, c);
      if (k === 2) return S.kutu(x-36, y-22, 7, 44, { dolgu: d, renk: c, r: 3 }) + S.kutu(x-29, y-2, 66, 12, { dolgu: d, renk: c, r: 4 })
        + yol(S, `M${x-25} ${y-3}c2-9 18-9 20 0Z`, 'paper', c, 1.6) + S.cizgi([[x-29, y+14], [x+37, y+14]], { renk: c, w: 2 })
        + S.cizgi([[x+33, y+10], [x+33, y+22]], { renk: c, w: 2 }) + S.daire(x-24, y+24, 4, { dolgu: d, renk: c }) + S.daire(x+30, y+24, 4, { dolgu: d, renk: c });
      return yol(S, `M${x-32} ${y-4}L${x} ${y-32}L${x+32} ${y-4}Z`, d, c) + S.kutu(x-24, y-4, 48, 34, { dolgu: d, renk: c, r: 2 })
        + S.kutu(x-6, y+12, 12, 18, { dolgu: 'paper', renk: c, r: 2 }) + S.daire(x+14, y+6, 6, { dolgu: 'paper', renk: c, w: 1.3 })
        + S.cizgi([[x+11, y+6], [x+17, y+6]], { renk: c, w: 1.6 }) + S.cizgi([[x+14, y+3], [x+14, y+9]], { renk: c, w: 1.6 });
    };
    return SEKIL.adim(el, {
      baslik: 'Recorrido del paciente en la casa quirúrgica perioperatoria', vb: [640, 300], vbDar: [360, 470], hareket: true, oto: false,
      ortak(S, i, t) {
        const dar = S.dar;
        const yer = dar ? [[236, 62], [236, 164], [236, 266], [236, 368]] : [[86, 178], [238, 178], [392, 178], [552, 178]];
        const hub = dar ? [62, 214] : [320, 54];
        const yolNok = dar ? bez([150, 34], [110, 160], [190, 280], [150, 420], 40) : bez([30, 258], [220, 230], [420, 290], [612, 252], 40);
        let s = '';
        // PSH şemsiyesi
        if (dar) s += yol(S, `M346 40V410`, 'none', 'line', 1.6) + S.t(346, 444, 'PSH: decisión → traspaso', { a: 'end', c: 'k m' });
        else s += yol(S, `M30 282V290H612V282`, 'none', 'line', 1.6) + S.t(321, 299, 'Casa quirúrgica perioperatoria (PSH): de la decisión a la atención primaria', { a: 'middle', c: 'k m' });
        s += S.cizgi(yolNok, { renk: 'line', w: 12 }) + S.cizgi(yolNok, { renk: 'paper', w: 7 }) + S.cizgi(yolNok, { renk: 'line', w: 1, kesik: true });
        // eşgüdüm kolları
        yer.forEach(([x, y], k) => {
          const e = i === 1;
          s += S.cizgi([hub, dar ? [x - 40, y] : [x, y - 46]], { renk: e ? 'accent' : 'line', w: e ? 2 : 1.2, kesik: true });
          if (e) s += S.akis([hub, dar ? [x - 40, y] : [x, y - 46]], t + k * 0.3, { n: 1, hiz: 0.5, r: 3, renk: 'accent' });
        });
        s += S.daire(hub[0], hub[1], dar ? 34 : 30, { dolgu: i === 1 ? 'accent-soft' : 'paper', renk: 'accent', w: 2 })
          + S.t(hub[0], hub[1] - 2, 'Anestesiólogo', { a: 'middle', c: 'b k' }) + S.t(hub[0], hub[1] + 14, 'coordinación', { a: 'middle', c: 'k m' });
        yer.forEach(([x, y], k) => {
          const e = ETKIN[i].includes(k);
          s += ikon(S, k, x, y, e) + S.t(x, y + (dar ? 48 : 52), ISTASYON[k], { a: 'middle', c: e ? 'b k' : 'k m' });
        });
        // hasta: yol boyunca ilerleyen işaret
        const ar = dar ? [[0, 0.12], [0.12, 0.62], [0.62, 1]][i] : [[0, 0.2], [0.2, 0.72], [0.72, 1]][i];
        const u = ar[0] + (ar[1] - ar[0]) * yumusak(t / 3);
        const [px, py] = S.boyunca(yolNok, u);
        s += S.daire(px, py, 13 + 2 * Math.sin(t * 4), { dolgu: 'none', renk: 'clin', w: 1.2 }) + S.daire(px, py, 8, { dolgu: 'clin', renk: 'paper', w: 2 });
        return s;
      },
      adimlar: D.map(([ad, , , metin]) => ({ ad, metin })),
    });
  };

  /* ---------- 3) Nosiseptif iletim, blok yeri ve stres yanıtı (K7 Şekil 48–2 ile ilişkili) ---------- */
  VIZ.kl24a_stres = (el) => {
    const SEC = [{ d: 'yok', ad: 'Sin bloqueo' }, { d: 'Bloqueo periférico', ad: 'Bloqueo periférico' }, { d: 'Bloqueo neuroaxial', ad: 'Bloqueo neuroaxial' }, { d: 'Manejo de líquidos', ad: 'Balance hídrico' }];
    const HEDEF = { yok: [1, 1, 1, 1], 'Bloqueo periférico': [1, 1, 1, 0.35], 'Bloqueo neuroaxial': [0.4, 0.4, 0.4, 0.35] };
    const CUBUK = ['Metabólica', 'Inflamatoria', 'Neuroendocrina', 'Necesidad de opioides sistémicos'];
    const sinir = bez([112, 242], [190, 268], [258, 214], [338, 140], 40);
    const yukari = bez([380, 116], [380, 60], [420, 44], [458, 52], 20);
    const anatomi = (S, t, g) => {
      const cx = 380, cy = 150, kord = yol(S, `M${cx} ${cy-8}C${cx-6} ${cy-26} ${cx-26} ${cy-30} ${cx-24} ${cy-14}C${cx-22} ${cy-4} ${cx-14} ${cy} ${cx-16} ${cy+8}C${cx-20} ${cy+22} ${cx-8} ${cy+24} ${cx} ${cy+10}C${cx+8} ${cy+24} ${cx+20} ${cy+22} ${cx+16} ${cy+8}C${cx+14} ${cy} ${cx+22} ${cy-4} ${cx+24} ${cy-14}C${cx+26} ${cy-30} ${cx+6} ${cy-26} ${cx} ${cy-8}Z`, 'basic-soft', 'basic', 1.6);
      let s = '';
      // doku ve kesi
      s += yol(S, 'M20 214Q60 202 100 212T190 210V300H20Z', 'warn-soft', 'warn', 1.6) + yol(S, 'M20 224Q60 212 100 222T190 220', 'none', 'warn', 1, ';opacity:.5');
      s += yol(S, 'M92 211L100 240L108 211', 'paper', 'crit', 2.4) + S.t(100, 316, 'Daño tisular quirúrgico', { a: 'middle', c: 'k' });
      [[-14, 18], [0, 22], [14, 18]].forEach(([dx, dy]) => { s += S.cizgi([[112, 242], [100 + dx, 240 - dy + 18]], { renk: 'basic', w: 1.4 }); });
      // periferik sinir (iki kenarlı boru) ve arka kök gangliyonu
      s += S.cizgi(sinir, { renk: 'basic', w: 11 }) + S.cizgi(sinir, { renk: 'basic-soft', w: 6 });
      s += `<ellipse cx="318" cy="156" rx="13" ry="9" transform="rotate(-40 318 156)" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:1.6"/>`;
      // dura kesesi, omurilik, gri cevher
      const noraks = g === 'Bloqueo neuroaxial', periferik = g === 'Bloqueo periférico';
      s += `<ellipse cx="${cx}" cy="${cy}" rx="64" ry="52" style="fill:${S.renk(noraks ? 'clin-soft' : 'paper')};stroke:${S.renk(noraks ? 'clin' : 'muted')};stroke-width:1.6;stroke-dasharray:6 4"/>`;
      s += `<ellipse cx="${cx}" cy="${cy}" rx="44" ry="34" style="fill:${S.renk('paper')};stroke:${S.renk('ink')};stroke-width:1.6"/>` + kord;
      s += S.t(cx, cy + 74, 'Corte de médula', { a: 'middle', c: 'k' });
      s += S.cizgi([[338, 140], [356, 136]], { renk: 'basic', w: 3 });
      // yukarı çıkan yol
      s += S.ok(yukari, { renk: g === 'yok' ? 'crit' : 'line', w: 2.4 });
      // lokal anestezik bulutu ve iğne
      if (periferik) {
        s += `<ellipse cx="214" cy="236" rx="32" ry="20" style="fill:${S.renk('clin-soft')};stroke:${S.renk('clin')};stroke-width:1.4;stroke-dasharray:4 3;opacity:.92"/>`;
        s += S.cizgi([[262, 168], [222, 228]], { renk: 'ink', w: 2.4 }) + S.t(268, 164, 'Anestésico local', { c: 'b k', renk: 'clin' });
      }
      if (noraks) s += S.cizgi([[cx, 40], [cx, 96]], { renk: 'ink', w: 2.4 }) + yol(S, `M${cx-3} 96L${cx} 104L${cx+3} 96Z`, 'ink', 'ink', 1) + S.t(cx + 8, 50, 'AL epidural/espinal', { c: 'b k', renk: 'clin' });
      // impulslar: blok yerinde durur
      const kes = periferik ? 0.46 : noraks ? 0.93 : 1.01;
      for (let k = 0; k < 5; k++) {
        const u = ((t * 0.45) + k / 5) % 1;
        if (u > kes) continue;
        const [x, y] = S.boyunca(sinir, u);
        s += S.daire(x, y, 4, { dolgu: 'crit', renk: 'paper', w: 1.2 });
      }
      if (g === 'yok') s += S.akis(yukari, t, { n: 3, hiz: 0.5, r: 3.6, renk: 'crit' });
      return s;
    };
    const cubuklar = (S, t, g, x0, y0, en) => {
      const h = HEDEF[g], u = yumusak(t / 1.6);
      let s = S.t(x0, y0, 'Respuesta al estrés quirúrgico', { c: 'b k' });
      CUBUK.forEach((ad, k) => {
        const y = y0 + 22 + k * 46 + (k === 3 ? 18 : 0), v = 1 + (h[k] - 1) * u, soluk = g === 'Bloqueo periférico' && k < 3;
        if (k === 3) s += S.t(x0, y - 8, 'Opioide', { c: 'b k' });
        s += S.t(x0, y + 8, ad, { c: 'k' + (soluk ? ' m' : '') });
        s += S.kutu(x0, y + 15, en, 14, { dolgu: 'paper', renk: 'line', r: 7 }) + S.kutu(x0, y + 15, Math.max(14, en * v), 14, { dolgu: k === 3 ? 'warn' : 'crit', renk: 'none', r: 7, soluk });
      });
      return s;
    };
    const sivi = (S, t, x0, y0, W, H) => {
      const X = (v) => x0 + v * W, Y = (r) => y0 + H - r * H;
      const r = (v) => 0.12 + 3.2 * (v - 0.5) * (v - 0.5);
      let s = yol(S, `M${x0} ${y0}V${y0 + H}H${x0 + W}`, 'none', 'ink', 1.6);
      s += `<rect x="${X(0.36)}" y="${y0}" width="${X(0.64) - X(0.36)}" height="${H}" style="fill:${S.renk('ok-soft')};opacity:.7"/>`;
      const pts = Array.from({ length: 41 }, (_, k) => [X(k / 40), Y(r(k / 40))]);
      s += S.cizgi(pts, { renk: 'crit', w: 3 });
      [['Muy restrictiva', 0.16], ['Por objetivos', 0.5], ['Excesiva', 0.86]].forEach(([ad, v]) => { s += S.t(X(v), y0 + H + 20, ad, { a: 'middle', c: 'k' }); });
      s += S.t(x0 + W / 2, y0 + H + 40, 'Volumen de líquidos perioperatorio', { a: 'middle', c: 'k m' });
      s += S.t(x0 - 10, y0 + H / 2, 'Frecuencia y gravedad del íleo', { a: 'middle', c: 'k m', r: -90 });
      const v = 0.5 + 0.46 * Math.sin(t * 0.9);
      s += S.daire(X(v), Y(r(v)), 8, { dolgu: 'accent', renk: 'paper', w: 2 });
      return { s, risk: r(v) };
    };
    const bagirsak = (S, x, y, risk, sc) => {
      const w = 8 + 16 * Math.min(1, risk);
      const d = `M${x} ${y}c${30*sc} ${-30*sc} ${60*sc} ${30*sc} ${90*sc} 0s${60*sc} ${30*sc} ${90*sc} 0`;
      const d2 = `M${x} ${y + 34*sc}c${30*sc} ${-30*sc} ${60*sc} ${30*sc} ${90*sc} 0s${60*sc} ${30*sc} ${90*sc} 0`;
      return [d, d2].map((q) => yol(S, q, 'none', 'warn', w + 3) + yol(S, q, 'none', 'warn-soft', w)).join('') + S.t(x + 90 * sc, y + 74 * sc, 'Edema de la pared intestinal (esquemático)', { a: 'middle', c: 'k m' });
    };
    return SEKIL.sahne(el, {
      baslik: 'Transmisión nociceptiva, lugar del bloqueo y respuesta al estrés', vb: [640, 330], vbDar: [360, 520], hareket: true, sure: 7,
      secenek: { id: 'g', ad: 'Intervención', liste: SEC },
      ciz(S, t, p) {
        if (p.g === 'Manejo de líquidos') {
          if (S.dar) { const g = sivi(S, t, 40, 30, 300, 220); return g.s + bagirsak(S, 30, 360, g.risk, 1.6); }
          const g = sivi(S, t, 60, 30, 330, 230); return g.s + bagirsak(S, 440, 150, g.risk, 1);
        }
        if (S.dar) return `<g transform="translate(-4 -14) scale(0.76)">${anatomi(S, t, p.g)}</g>` + cubuklar(S, t, p.g, 20, 276, 320);
        return anatomi(S, t, p.g) + cubuklar(S, t, p.g, 472, 30, 150);
      },
      metin(p) {
        if (p.g === 'yok') return 'El estímulo quirúrgico llega a la médula espinal mediante la transmisión nociceptiva; la magnitud de la respuesta al estrés depende de la intensidad del estímulo, de la hipotermia y del estrés psicológico. [[K7 s. 2094]] El bloqueo neural y una cirugía menos invasiva pueden atenuar la respuesta. [[K7 s. 2094]]';
        if (p.g === 'Bloqueo periférico') return metinBul('stres', p.g) + ' Al describir este bloqueo, el libro se centra en la necesidad de opioides y no en la respuesta al estrés (barras pálidas). [[K7 s. 2094]]';
        if (p.g === 'Manejo de líquidos') return 'Tanto la fluidoterapia excesiva como la demasiado restringida aumentan la frecuencia y la gravedad del íleo. [[K7 s. 2095]] ' + metinBul('stres', p.g);
        return metinBul('stres', p.g) + ' La analgesia epidural reduce el uso de opioides y facilita la movilización precoz y el regreso a la alimentación oral. [[K7 s. 2094]]';
      },
    });
  };

  /* ---------- 4) Risk değerlendirmesi: hasta puanı, kurum karşılaştırması, süregelen tedavi ---------- */
  VIZ.kl24a_risk = (el) => {
    const D = KL24A_DALLAR.risk;
    const kalp = (S, x, y, e) => yol(S, `M${x} ${y+16}C${x-26} ${y} ${x-22} ${y-20} ${x-8} ${y-18}C${x-3} ${y-17} ${x} ${y-13} ${x} ${y-10}C${x} ${y-13} ${x+3} ${y-17} ${x+8} ${y-18}C${x+22} ${y-20} ${x+26} ${y} ${x} ${y+16}Z`, e ? 'crit-soft' : 'paper', e ? 'crit' : 'muted');
    const bisturi = (S, x, y, e) => yol(S, `M${x-26} ${y+8}L${x-2} ${y-2}L${x} ${y+4}L${x-24} ${y+14}Z`, e ? 'basic-soft' : 'paper', e ? 'basic' : 'muted') + yol(S, `M${x} ${y+4}L${x-2} ${y-2}C${x+12} ${y-10} ${x+26} ${y-8} ${x+28} ${y-4}C${x+18} ${y+2} ${x+10} ${y+4} ${x} ${y+4}Z`, 'paper', e ? 'ink' : 'muted', 1.6);
    const tup = (S, x, y, e) => yol(S, `M${x-8} ${y-22}V${y+10}a8 8 0 0 0 16 0V${y-22}`, 'paper', e ? 'ink' : 'muted', 1.8) + yol(S, `M${x-8} ${y-2}V${y+10}a8 8 0 0 0 16 0V${y-2}Z`, e ? 'clin-soft' : 'paper', 'none', 0) + S.cizgi([[x-11, y-22], [x+11, y-22]], { renk: e ? 'ink' : 'muted', w: 2 });
    const bina = (S, x, y) => yol(S, `M${x-24} ${y+22}V${y-14}H${x-8}V${y-24}H${x+8}V${y-14}H${x+24}V${y+22}Z`, 'paper', 'ink', 1.6) + S.cizgi([[x, y-21], [x, y-13]], { renk: 'crit', w: 2.4 }) + S.cizgi([[x-4, y-17], [x+4, y-17]], { renk: 'crit', w: 2.4 }) + S.kutu(x-5, y+8, 10, 14, { dolgu: 'line', renk: 'ink', r: 1 });
    const kapsul = (S, x, y, r1, r2) => yol(S, `M${x-14} ${y-7}h14v14h-14a7 7 0 0 1 0-14Z`, r1, 'ink', 1.4) + yol(S, `M${x} ${y-7}h14a7 7 0 0 1 0 14h-14Z`, r2, 'ink', 1.4);
    return SEKIL.sahne(el, {
      baslik: 'Tres objetivos de la evaluación del riesgo', vb: [640, 320], vbDar: [360, 470], hareket: true, sure: 8,
      secenek: { id: 'g', ad: 'Objetivo de la evaluación', liste: D.map(([ad]) => ({ d: ad, ad })) },
      ciz(S, t, p) {
        const dar = S.dar;
        let s = '';
        if (p.g === D[0][0]) {
          const gir = dar ? [[60, 70], [180, 70], [300, 70]] : [[70, 70], [70, 160], [70, 250]];
          const adlar = ['Comorbilidad', 'Tipo de cirugía', 'Bioquímica'], ciz = [kalp, bisturi, tup];
          const mx = dar ? [180, 200] : [290, 160];
          gir.forEach(([x, y], k) => {
            const yolk = dar ? bez([x, y + 44], [x, y + 90], [mx[0], mx[1] - 70], [mx[0], mx[1] - 30], 16) : bez([x + 38, y], [x + 110, y], [mx[0] - 110, mx[1]], [mx[0] - 46, mx[1]], 16);
            s += S.cizgi(yolk, { renk: 'line', w: 2 }) + S.akis(yolk, t + k * 0.3, { n: 2, hiz: 0.4, r: 3.4, renk: ['crit', 'basic', 'clin'][k] });
            s += ciz[k](S, x, y, true) + S.t(x, y + (dar ? 40 : 42), adlar[k], { a: 'middle', c: 'k' });
          });
          s += yol(S, `M${mx[0]-44} ${mx[1]}l22-26h44l22 26-22 26h-44Z`, 'accent-soft', 'accent', 2) + S.t(mx[0], mx[1] - 2, 'Puntuación', { a: 'middle', c: 'b k' }) + S.t(mx[0], mx[1] + 15, 'por intervención', { a: 'middle', c: 'k' });
          const gc = dar ? [180, 400] : [500, 210], gr = dar ? 92 : 104;
          s += S.ok(dar ? [[mx[0], mx[1] + 28], [mx[0], gc[1] - gr - 14]] : [[mx[0] + 46, mx[1]], [gc[0] - gr - 10, mx[1]]], { renk: 'accent', w: 2.2 });
          [['ok', 180, 240], ['warn', 240, 300], ['crit', 300, 360]].forEach(([r, a1, a2]) => {
            const [x1, y1] = pol(gc[0], gc[1], gr, a1), [x2, y2] = pol(gc[0], gc[1], gr, a2), [x3, y3] = pol(gc[0], gc[1], gr - 22, a2), [x4, y4] = pol(gc[0], gc[1], gr - 22, a1);
            s += yol(S, `M${x1} ${y1}A${gr} ${gr} 0 0 1 ${x2} ${y2}L${x3} ${y3}A${gr - 22} ${gr - 22} 0 0 0 ${x4} ${y4}Z`, r + '-soft', r, 1.6);
          });
          const ai = 180 + 112 * yumusak(t / 2.5) + 6 * Math.sin(t * 1.5) * yumusak(t / 2.5), [nx, ny] = pol(gc[0], gc[1], gr - 30, ai);
          s += S.cizgi([gc, [nx, ny]], { renk: 'ink', w: 3 }) + S.daire(gc[0], gc[1], 7, { dolgu: 'ink', renk: 'ink' });
          s += S.t(gc[0] - gr, gc[1] + 20, 'baja', { a: 'middle', c: 'k m' }) + S.t(gc[0] + gr, gc[1] + 20, 'alta', { a: 'middle', c: 'k m' });
          s += S.t(gc[0], gc[1] + (dar ? 44 : 42), 'Morbilidad y mortalidad previstas', { a: 'middle', c: 'b k' });
          return s;
        }
        if (p.g === D[1][0]) {
          const faz = yumusak((t - 3) / 1.5), sat = dar ? [74, 196] : [96, 226];
          const oran = [[15, 0.42], [6, 0.78]];
          s += S.t(dar ? 20 : 30, 24, 'Esquema: misma calidad de atención, distinto riesgo del paciente', { c: 'k m' });
          sat.forEach((y, m) => {
            const bx = dar ? 40 : 60;
            s += bina(S, bx, y) + S.t(bx, y + 44, m ? 'Centro B' : 'Centro A', { a: 'middle', c: 'b k' });
            for (let k = 0; k < 20; k++) {
              const dx = (dar ? 84 : 108) + (k % 5) * 16, dy = y - 24 + Math.floor(k / 5) * 16;
              s += S.daire(dx, dy, 5.5, { dolgu: k < oran[m][0] ? 'ok' : 'crit', renk: 'paper', w: 1 });
            }
            const x0 = dar ? 184 : 230, en = dar ? 150 : 150, ham = oran[m][1], duz = 0.55;
            if (dar) {
              s += S.kutu(x0, y - 22, en * ham, 14, { dolgu: 'muted', renk: 'none', r: 4, soluk: faz > 0.5 }) + S.kutu(x0, y + 4, en * (ham + (duz - ham) * faz), 14, { dolgu: 'clin', renk: 'none', r: 4, soluk: faz < 0.05 });
            } else {
              s += S.kutu(x0, y - 18, en * ham, 16, { dolgu: 'muted', renk: 'none', r: 4 });
              s += S.kutu(440, y - 18, en * duz * faz + 2, 16, { dolgu: 'clin', renk: 'none', r: 4 });
            }
          });
          if (dar) {
            s += S.t(184, 286, 'gris: tasa bruta', { c: 'k m' }) + S.t(184, 306, 'azul: ajustado por riesgo', { c: 'k', renk: 'clin' });
            s += S.daire(30, 350, 6, { dolgu: 'ok', renk: 'paper' }) + S.t(44, 355, 'paciente de bajo riesgo', { c: 'k' }) + S.daire(30, 378, 6, { dolgu: 'crit', renk: 'paper' }) + S.t(44, 383, 'paciente de alto riesgo', { c: 'k' });
            s += S.t(20, 420, 'NSQIP, base de datos de la STS', { c: 'b k', renk: 'accent' });
          } else {
            s += S.t(230, 290, 'Tasa bruta de complicaciones', { c: 'k m' }) + S.t(440, 290, 'Ajustada por riesgo', { c: 'k', renk: 'clin' });
            s += yol(S, 'M392 70L424 96V226L392 252Z', 'accent-soft', 'accent', 1.6) + S.t(408, 166, 'Ajuste por riesgo', { a: 'middle', c: 'b k', r: -90 });
            s += S.akis([[384, 161], [432, 161]], t, { n: 2, hiz: 0.5, r: 3, renk: 'accent' });
            s += S.t(615, 24, 'NSQIP, STS', { a: 'end', c: 'b k', renk: 'accent' });
          }
          return s;
        }
        const x0 = dar ? 86 : 150, x1 = dar ? 346 : 620, W = x1 - x0, ft = [['Preoperatorio', 'Antes'], ['Operación', 'Operación'], ['Posoperatorio', 'Después']];
        ft.forEach(([uzun, kisa], k) => {
          const a = x0 + W * k / 3;
          s += S.kutu(a + 2, 40, W / 3 - 4, 24, { dolgu: k === 1 ? 'clin-soft' : 'basic-soft', renk: 'none', r: 6 }) + S.t(a + W / 6, 57, dar ? kisa : uzun, { a: 'middle', c: 'b k' });
        });
        const kur = x0 + W * ((t / 8) % 1);
        [['Betabloqueante', 120, 'Mantener'], ['Estatina', 220, 'Mantener']].forEach(([ad, y, not], m) => {
          s += kapsul(S, dar ? 34 : 56, y, m ? 'ok-soft' : 'clin-soft', 'paper') + S.t(dar ? 20 : 30, y - 20, ad, { c: 'b k' });
          s += S.kutu(x0, y - 8, W, 16, { dolgu: 'ok-soft', renk: 'ok', r: 8 });
          for (let k = 1; k < 12; k++) s += S.cizgi([[x0 + W * k / 12, y - 5], [x0 + W * k / 12, y + 5]], { renk: 'ok', w: 1.4 });
          s += S.t(x0, y + 30, '✓ ' + not + (m ? ' (complicaciones CV ↓)' : ''), { c: 'k', renk: 'ok' });
          if (m) {
            const kx = x0 + W * 0.36;
            s += S.cizgi([[kx, y + 44], [kx + W * 0.3, y + 44]], { renk: 'crit', w: 3, kesik: true }) + S.t(kx + W * 0.15, y + 66, '✗ no suspender bruscamente', { a: 'middle', c: 'k', renk: 'crit' });
          }
        });
        s += S.cizgi([[kur, 70], [kur, 296]], { renk: 'accent', w: 2 }) + S.daire(kur, 70, 5, { dolgu: 'accent', renk: 'paper' });
        return s;
      },
      metin: (p) => metinBul('risk', p.g),
    });
  };

  /* ---------- 5) Sigara ve alkol: programın zamanlaması ve kazanım ---------- */
  VIZ.kl24a_aliskanlik = (el) => {
    const D = KL24A_DALLAR.aliskanlik;
    const sigara = (S, x, y) => S.kutu(x - 34, y - 6, 52, 12, { dolgu: 'paper', renk: 'ink', r: 2 }) + S.kutu(x + 18, y - 6, 16, 12, { dolgu: 'warn-soft', renk: 'ink', r: 2 })
      + yol(S, `M${x-40} ${y-10}c-6-8 4-12-2-20`, 'none', 'muted', 1.6) + S.cizgi([[x - 46, y - 22], [x + 42, y + 20]], { renk: 'crit', w: 3 });
    const sise = (S, x, y) => yol(S, `M${x-5} ${y-34}h10v12c8 4 10 10 10 18v30h-30v-30c0-8 2-14 10-18Z`, 'warn-soft', 'ink', 1.6) + S.cizgi([[x - 22, y - 34], [x + 22, y + 30]], { renk: 'crit', w: 3 });
    const yara = (S, x, y) => yol(S, `M${x-24} ${y}q24-10 48 0`, 'none', 'warn', 3) + [-12, -4, 4, 12].map((d) => S.cizgi([[x + d, y - 9], [x + d, y + 3]], { renk: 'ink', w: 1.4 })).join('');
    const akc = (S, x, y) => yol(S, `M${x-4} ${y-18}C${x-10} ${y-20} ${x-22} ${y-6} ${x-22} ${y+10}C${x-22} ${y+20} ${x-10} ${y+20} ${x-4} ${y+14}Z`, 'basic-soft', 'basic', 1.6)
      + yol(S, `M${x+4} ${y-18}C${x+10} ${y-20} ${x+22} ${y-6} ${x+22} ${y+10}C${x+22} ${y+20} ${x+10} ${y+20} ${x+4} ${y+14}Z`, 'basic-soft', 'basic', 1.6) + S.cizgi([[x, y - 26], [x, y - 12]], { renk: 'basic', w: 2.4 });
    return SEKIL.sahne(el, {
      baslik: 'Programa de deshabituación y beneficio', vb: [640, 320], vbDar: [360, 500], hareket: true, sure: 8,
      secenek: { id: 'g', ad: 'Tema de la consulta', liste: D.map(([ad]) => ({ d: ad, ad })) },
      ciz(S, t, p) {
        const dar = S.dar, sig = p.g === 'Tabaco';
        const x0 = dar ? 30 : 60, x1 = dar ? 316 : 400, X = (w) => x0 + (w + 4) / 4 * (x1 - x0);
        let s = sig ? sigara(S, dar ? 310 : 360, 30) : sise(S, dar ? 320 : 380, 44);
        s += S.t(x0, 30, 'Semanas antes de la operación', { c: 'b k' });
        const ya = dar ? 214 : 250;
        s += S.cizgi([[x0, ya], [x1, ya]], { renk: 'ink', w: 1.6 });
        [-4, -3, -2, -1, 0].forEach((w) => { s += S.cizgi([[X(w), ya], [X(w), ya + 6]], { renk: 'ink', w: 1.4 }) + S.t(X(w), ya + 24, w ? String(w).replace('-', '−') : 'Operación', { a: 'middle', c: 'k' + (w ? ' m' : ' b') }); });
        const ilerle = yumusak(t / 4);
        const lanes = sig ? [['Asesoramiento', 'clin'], ['Sustitución con nicotina', 'basic'], ['Consejo breve, único', 'muted']] : [['Apoyo psicológico', 'clin'], ['Apoyo farmacológico', 'basic']];
        lanes.forEach(([ad, r], k) => {
          const y = (dar ? 74 : 78) + k * (dar ? 44 : 52);
          s += S.t(x0, y - 10, ad, { c: 'k', renk: r === 'muted' ? 'muted' : 'ink' });
          if (r === 'muted') { s += S.daire(X(-0.3), y + 4, 7, { dolgu: 'paper', renk: 'muted', w: 2 }); return; }
          s += S.kutu(X(-4), y - 3, (X(-3) - X(-4)), 14, { dolgu: r + '-soft', renk: r, r: 6, kesik: true });
          s += S.kutu(X(-3), y - 3, (X(0) - X(-3)) * Math.max(0.02, ilerle), 14, { dolgu: r + '-soft', renk: r, r: 6 });
          if (r === 'clin') [-4, -3, -2, -1].forEach((w) => { if (X(w) <= X(-4) + (X(0) - X(-4)) * ilerle + 2) s += S.daire(X(w) + 6, y + 4, 5, { dolgu: r, renk: 'paper' }); });
        });
        s += yol(S, `M${X(-4)} ${ya - 14}V${ya - 6}H${X(0)}V${ya - 14}`, 'none', 'accent', 1.6) + S.t((X(-4) + X(0)) / 2, ya - 20, 'Programa intensivo de 3–4 semanas', { a: 'middle', c: 'b k', renk: 'accent' });
        const px = dar ? 30 : 450, py = dar ? 284 : 40, pw = dar ? 300 : 170, ph = dar ? 160 : 210;
        if (sig) {
          const v = 1 - 0.41 * yumusak((t - 2) / 2), bw = dar ? 60 : 44;
          s += S.t(px, py + (dar ? 0 : 0), 'Complicaciones posoperatorias (relativas)', { c: 'b k' });
          const taban = py + ph - 20, yuk = ph - 70;
          [['Siguen fumando', 1, 'muted'], ['Dejan de fumar', v, 'ok']].forEach(([ad, h, r], k) => {
            const bx = px + (dar ? 10 : 10) + k * (bw + (dar ? 30 : 24));
            s += S.kutu(bx, taban - yuk * h, bw, yuk * h, { dolgu: r === 'ok' ? 'ok-soft' : 'chip', renk: r, r: 4 }) + S.t(bx + bw / 2, taban + 18, ad, { a: 'middle', c: 'k' }) + S.t(bx + bw / 2, taban - yuk * h - 8, String(Math.round(100 * h)), { a: 'middle', c: 'b k' });
          });
          s += S.rozet(px + (dar ? 240 : 150), taban - yuk * (dar ? 0.9 : 0.8), '−41%', { dolgu: 'ok-soft', renk: 'ok' });
          const iy = dar ? py + 26 : py + ph + 30;
          s += dar ? yara(S, px + 210, taban - 24) + akc(S, px + 280, taban - 28) : yara(S, px + 30, iy) + S.t(px + 62, iy + 5, 'herida', { c: 'k m' }) + akc(S, px + 118, iy - 4) + S.t(px + 146, iy + 5, 'pulmón', { c: 'k m' });
        } else {
          s += S.t(px, py, 'Riesgo de síndrome de abstinencia alcohólica (esquemático)', { c: 'b k' });
          const gx = px + 10, gy = py + 20, gw = pw - 20, gh = ph - 50;
          s += yol(S, `M${gx} ${gy}V${gy + gh}H${gx + gw}`, 'none', 'ink', 1.4);
          const pts = Array.from({ length: 31 }, (_, k) => [gx + gw * k / 30, gy + gh - gh * (0.15 + 0.75 * Math.exp(-3 * k / 30))]);
          const yd = Array.from({ length: 31 }, (_, k) => [gx + gw * k / 30, gy + gh - gh * 0.9]);
          s += S.cizgi(yd, { renk: 'crit', w: 2, kesik: true }) + S.t(gx + gw, gy + gh * 0.1 - 8, 'sin apoyo', { a: 'end', c: 'k', renk: 'crit' });
          const n = Math.max(2, Math.round(30 * yumusak(t / 4)) + 1);
          s += S.cizgi(pts.slice(0, n), { renk: 'ok', w: 3 }) + S.t(gx + gw, gy + gh - 8, 'con apoyo', { a: 'end', c: 'k', renk: 'ok' });
          s += S.t(gx + gw / 2, gy + gh + 18, 'Tiempo', { a: 'middle', c: 'k m' });
        }
        return s;
      },
      metin(p) {
        if (p.g === 'Tabaco') return 'Dejar de fumar antes de la operación redujo un 41% las complicaciones posoperatorias, con independencia del tipo de cirugía; la ganancia es mayor en las complicaciones de la herida y las pulmonares. [[K7 s. 2101]] ' + metinBul('aliskanlik', p.g);
        return metinBul('aliskanlik', p.g);
      },
    });
  };

  /* ---------- 6) Karbonhidrat içeceği: tür, cerrahi ve içme hızı ---------- */
  VIZ.kl24a_icecek = (el) => {
    const D = KL24A_DALLAR.icecek;
    const DIRENC = { 'Cirugía abierta': 0.55, 'Mínimamente invasiva': 1, 'Azúcar simple': 0.88, 'Toma durante horas': 1 };
    return SEKIL.sahne(el, {
      baslik: 'Bebida de hidratos de carbono y resistencia a la insulina', vb: [640, 310], vbDar: [360, 520], hareket: true, sure: 8,
      secenek: { id: 'g', ad: 'Condición que modifica el hallazgo', liste: D.map(([ad]) => ({ d: ad, ad })) },
      ciz(S, t, p) {
        const dar = S.dar, yudum = p.g === 'Toma durante horas', basit = p.g === 'Azúcar simple';
        const ic = yudum ? Math.min(1, t / 7) : yumusak(t / 1.4);
        // bardak
        const gx = dar ? 64 : 80, gy = dar ? 150 : 150;
        const ust = gy - 70, alt = gy + 50, sev = alt - (1 - ic) * 104 - 0, seviye = Math.max(ust + 16, alt - (1 - ic) * 104);
        let s = `<clipPath id="kl24a-bardak"><path d="M${gx-34} ${ust}L${gx-24} ${alt}H${gx+24}L${gx+34} ${ust}Z"/></clipPath>`;
        s += `<rect x="${gx-40}" y="${seviye}" width="80" height="${alt - seviye + 2}" clip-path="url(#kl24a-bardak)" style="fill:${S.renk(basit ? 'warn-soft' : 'clin-soft')}"/>`;
        s += yol(S, `M${gx-34} ${ust}L${gx-24} ${alt}H${gx+24}L${gx+34} ${ust}`, 'none', 'ink', 2);
        if (sev < alt) s += S.cizgi([[gx - 30 + (1 - (alt - seviye) / 120) * 6, seviye], [gx + 30 - (1 - (alt - seviye) / 120) * 6, seviye]], { renk: basit ? 'warn' : 'clin', w: 1.6 });
        s += S.t(gx, alt + 22, basit ? 'HC simples' : 'Maltodextrina', { a: 'middle', c: 'b k' });
        s += S.t(gx, alt + 40, yudum ? 'a sorbos durante horas' : 'en poco tiempo', { a: 'middle', c: 'k m' });
        s += S.rozet(dar ? 92 : gx, dar ? 20 : ust - 34, p.g === 'Mínimamente invasiva' ? 'Mínimamente invasiva' : 'Abdominal abierta', { dolgu: p.g === 'Mínimamente invasiva' ? 'basic-soft' : 'crit-soft', renk: p.g === 'Mínimamente invasiva' ? 'basic' : 'crit' });
        // insülin eğrisi (şematik)
        const cx0 = dar ? 128 : 190, cx1 = dar ? 344 : 420, cy0 = dar ? 52 : 40, cy1 = dar ? 236 : 240;
        const ins = (u) => yudum ? 0.28 * (1 - Math.exp(-u * 5)) : 0.95 * Math.pow(u * 4, 1.6) * Math.exp(-u * 4 * 1.25) / 0.54;
        s += yol(S, `M${cx0} ${cy0}V${cy1}H${cx1}`, 'none', 'ink', 1.6);
        s += S.t(cx0 - 10, (cy0 + cy1) / 2, 'Insulina plasmática', { a: 'middle', c: 'k m', r: -90 }) + S.t((cx0 + cx1) / 2, cy1 + 20, 'Tiempo', { a: 'middle', c: 'k m' });
        const esik = cy1 - 0.5 * (cy1 - cy0);
        s += S.cizgi([[cx0, esik], [cx1, esik]], { renk: 'ok', w: 1.6, kesik: true }) + S.t(cx1, esik - 8, 'respuesta suficiente', { a: 'end', c: 'k', renk: 'ok' });
        const n = Math.max(2, Math.round(60 * Math.min(1, t / 6)));
        const pts = Array.from({ length: n }, (_, k) => { const u = k / 59; return [cx0 + u * (cx1 - cx0), cy1 - Math.min(1, ins(u)) * (cy1 - cy0)]; });
        s += S.cizgi(pts, { renk: basit ? 'warn' : 'clin', w: 3 });
        // direnç çubukları
        const bx = dar ? 40 : 470, by = dar ? 300 : 40, bw = dar ? 300 : 150;
        s += S.t(bx, by, 'Resistencia a la insulina posoperatoria', { c: 'b k' });
        const hedef = DIRENC[p.g], v = 1 + (hedef - 1) * yumusak((t - 2) / 2);
        if (dar) {
          [['Ayuno', 1, 'crit'], ['Bebida', v, basit ? 'warn' : 'clin']].forEach(([ad, h, r], k) => {
            const y = by + 30 + k * 60;
            s += S.t(bx, y, ad, { c: 'k' }) + S.kutu(bx, y + 10, bw, 18, { dolgu: 'paper', renk: 'line', r: 9 }) + S.kutu(bx, y + 10, bw * h, 18, { dolgu: r + '-soft', renk: r, r: 9 });
          });
        } else {
          const taban = by + 220, yuk = 170;
          [['Ayuno', 1, 'crit'], ['Bebida', v, basit ? 'warn' : 'clin']].forEach(([ad, h, r], k) => {
            const x = bx + 14 + k * 76;
            s += S.kutu(x, taban - yuk * h, 50, yuk * h, { dolgu: r + '-soft', renk: r, r: 4 }) + S.t(x + 25, taban + 18, ad, { a: 'middle', c: 'k' });
          });
        }
        return s;
      },
      metin: (p) => metinBul('icecek', p.g),
    });
  };

  /* ---------- 7) İndüksiyondan geriye sayım: 24 saatlik kadran + zaman şeridi (gece yarısı NPO ile 2 saat kuralı) ---------- */
  VIZ.kl24a_zaman = (el) => {
    const dilim = (cx, cy, r1, r2, a1, a2) => {
      const [x1, y1] = pol(cx, cy, r2, a1), [x2, y2] = pol(cx, cy, r2, a2), [x3, y3] = pol(cx, cy, r1, a2), [x4, y4] = pol(cx, cy, r1, a1);
      const b = a2 - a1 > 180 ? 1 : 0;
      return `M${x1} ${y1}A${r2} ${r2} 0 ${b} 1 ${x2} ${y2}L${x3} ${y3}A${r1} ${r1} 0 ${b} 0 ${x4} ${y4}Z`;
    };
    const aci = (h) => -90 + (h % 24) / 24 * 360;
    return SEKIL.sahne(el, {
      baslik: 'Tiempo sin líquidos respecto a la hora de la inducción', vb: [640, 300], vbDar: [360, 492], hareket: true, sure: 6,
      param: [{ id: 'ind', ad: 'Inducción planificada (hora)', min: 7, max: 16, adim: 1, deger: 9 }],
      ciz(S, t, p) {
        const dar = S.dar, ind = 24 + p.ind;
        const SERIT = [
          { ad: dar ? 'NPO desde medianoche' : 'NPO después de medianoche', parca: [[18, 24, 'ok'], [24, ind, 'crit']] },
          { ad: dar ? 'Basado en la evidencia' : 'Basado en la evidencia (bajo riesgo de aspiración)', parca: [[18, ind - 3, 'ok'], [ind - 3, ind - 2, 'clin'], [ind - 2, ind, 'crit']] },
        ];
        let s = '';
        /* 24 saatlik kadran: dış halka NPO, iç halka kanıta dayalı öneri */
        const cx = dar ? 180 : 116, cy = dar ? 122 : 150, R = dar ? [[62, 80], [42, 58]] : [[72, 92], [48, 68]];
        s += S.daire(cx, cy, R[0][1] + 6, { dolgu: 'paper', renk: 'line', w: 1.4 });
        for (let h = 0; h < 24; h++) {
          const a = aci(h), uz = h % 6 === 0;
          s += S.cizgi([pol(cx, cy, R[0][1] + 6, a), pol(cx, cy, R[0][1] + (uz ? -2 : 2), a)], { renk: uz ? 'ink' : 'line', w: uz ? 1.8 : 1 });
        }
        [[0, '00'], [6, '06'], [12, '12'], [18, '18']].forEach(([h, ad]) => { const [x, y] = pol(cx, cy, R[0][1] + 18, aci(h)); s += S.t(x, y + 5, ad, { a: 'middle', c: 'k m' }); });
        SERIT.forEach(({ parca }, k) => {
          const [r1, r2] = R[k];
          s += yol(S, dilim(cx, cy, r1, r2, aci(ind) + 0.01, aci(ind) + (42 - ind) / 24 * 360), 'paper', 'line', 1, ';stroke-dasharray:3 3');
          parca.forEach(([a, b, r]) => { s += yol(S, dilim(cx, cy, r1, r2, aci(a) + 0.6, aci(a) + (b - a) / 24 * 360 - 0.6), r + '-soft', r, 1.6); });
        });
        // akrep: 18:00'den indüksiyona süpürür
        const u = yumusak(t / 4.5), hNow = 18 + (ind - 18) * u, [hx, hy] = pol(cx, cy, R[0][1] + 2, aci(hNow));
        s += S.cizgi([pol(cx, cy, R[1][0] - 6, aci(hNow)), [hx, hy]], { renk: 'accent', w: 2.6 }) + S.daire(hx, hy, 4.5, { dolgu: 'accent', renk: 'paper', w: 1.4 });
        const [ix, iy] = pol(cx, cy, R[0][1] + 6, aci(ind));
        s += S.daire(ix, iy, 6, { dolgu: 'accent', renk: 'paper', w: 2 });
        const [mx, my] = pol(cx, cy, R[0][1] + 20, aci(0) + 22);
        s += yol(S, `M${mx+4} ${my-11}a12 12 0 1 0 7 20a9 9 0 1 1-7-20Z`, 'warn-soft', 'warn', 1.4);
        s += S.t(cx, cy - 8, `NPO: ${p.ind} h`, { a: 'middle', c: 'b k', renk: 'crit' }) + S.t(cx, cy + 12, 'Evidencia: 2 h', { a: 'middle', c: 'b k', renk: 'ok' });
        if (!dar) s += S.t(cx, cy + R[0][1] + 44, 'anillo externo NPO · anillo interno basado en la evidencia', { a: 'middle', c: 'k m' });
        /* doğrusal zaman şeridi */
        const x0 = dar ? 18 : 260, x1 = dar ? 342 : 620, X = (h) => x0 + (h - 18) / 24 * (x1 - x0), ay = dar ? 444 : 248;
        s += S.cizgi([[x0, ay], [x1, ay]], { renk: 'ink', w: 1.6 });
        [[18, '18:00'], [24, '00:00'], [30, '06:00'], [36, '12:00'], [42, '18:00']].forEach(([h, ad]) => { s += S.cizgi([[X(h), ay], [X(h), ay + 6]], { renk: 'ink' }) + S.t(X(h), ay + 24, ad, { a: 'middle', c: 'k m' }); });
        const ys = dar ? [278, 344] : [74, 146];
        SERIT.forEach(({ ad, parca }, k) => {
          const y = ys[k];
          s += S.t(x0, y - 10, ad, { c: 'b k' });
          parca.forEach(([a, b, r]) => {
            s += yol(S, `M${X(a) + 4} ${y}H${X(b) - 4}a4 4 0 0 1 4 4V${y + 18}a4 4 0 0 1-4 4H${X(a) + 4}a4 4 0 0 1-4-4V${y + 4}a4 4 0 0 1 4-4Z`, r + '-soft', r, 1.4);
            if (r === 'crit' && b - a >= 2) s += S.t((X(a) + X(b)) / 2, y + 16, k ? '2 h' : `${p.ind} h de ayuno total`, { a: 'middle', c: 'b k' });
            if (r === 'ok' && k === 1 && b - a > 8) s += S.t((X(a) + X(b)) / 2, y + 16, 'líquidos claros permitidos', { a: 'middle', c: 'b k' });
          });
        });
        // 50 g maltodekstrin bardağı ve notu
        const m1 = X(ind - 3), m2 = X(ind - 2), cyb = ys[1] + 30;
        s += yol(S, `M${(m1 + m2) / 2 - 9} ${cyb}l3 22h12l3-22Z`, 'clin-soft', 'clin', 1.6);
        s += dar ? S.t(x0, cyb + 14, ['50 g de maltodextrina', '−3 a −2 h'], { c: 'k', renk: 'clin' }) : S.t(x0, cyb + 16, '50 g de maltodextrina, de −3 a −2 h', { c: 'k', renk: 'clin' });
        // indüksiyon çizgisi
        s += S.cizgi([[X(ind), ys[0] - 26], [X(ind), ay]], { renk: 'accent', w: 2.4 }) + S.rozet(Math.min(X(ind), x1 - 46), ys[0] - 36, 'Inducción', { dolgu: 'accent-soft', renk: 'accent' });
        return s;
      },
      metin: (p) => `Si la inducción es a las ${p.ind}:00, la indicación de NPO desde medianoche deja al paciente <b>${p.ind} h</b> sin comer ni beber; en la recomendación basada en la evidencia, los líquidos claros se permiten hasta <b>2 h</b> antes de la inducción. [[K7 s. 2102–2103]] ` + KL24A_DALLAR.zaman[0][3],
    });
  };

  /* ---------- 8) MR çalışması: mide hacmi gece açlığı ile 400 mL içecek sonrası ---------- */
  VIZ.kl24a_mide = (el) => {
    const D = KL24A_DALLAR.mide;
    const mide = 'M232 30L228 95C200 62 140 62 128 112C116 170 140 252 210 264C258 272 298 256 322 238L346 238L346 214L320 214C298 230 252 234 232 212C212 190 228 150 254 120L254 95L252 30Z';
    const seviye = (v) => 262 - (10 + 120 * Math.sqrt(v / 400));
    return SEKIL.sahne(el, {
      baslik: 'Volumen gástrico residual por RM', vb: [640, 320], vbDar: [360, 520], hareket: true, sure: 9,
      secenek: { id: 'g', ad: 'Condición examinada por RM', liste: D.map(([ad]) => ({ d: ad, ad })) },
      ciz(S, t, p) {
        const dar = S.dar, icecek = p.g === 'Bebida con HC';
        let v = 21, dk = null;
        if (icecek) {
          if (t < 1.2) v = 21 + 379 * yumusak(t / 1.2);
          else { const u = Math.min(1, (t - 1.2) / 6.3); v = 21 + 379 * Math.exp(-4.2 * u) * (1 - u * 0.02); dk = Math.round(120 * u / 10) * 10; }
        }
        const lv = seviye(v);
        let g = `<clipPath id="kl24a-mide-k"><path d="${mide}"/></clipPath>`;
        g += yol(S, mide, 'paper', 'ink', 2);
        g += `<rect x="100" y="${lv}" width="260" height="${280 - lv}" clip-path="url(#kl24a-mide-k)" style="fill:${S.renk(icecek ? 'clin-soft' : 'basic-soft')}"/>`;
        g += `<path d="M100 ${lv}H360" clip-path="url(#kl24a-mide-k)" style="stroke:${S.renk(icecek ? 'clin' : 'basic')};stroke-width:2"/>`;
        g += yol(S, mide, 'none', 'ink', 2.4);
        g += S.t(150, 56, 'Fondo gástrico', { a: 'middle', c: 'k m' }) + S.t(290, 278, 'Antro', { a: 'middle', c: 'k m' }) + S.t(346, 204, 'Píloro', { a: 'end', c: 'k m' }) + S.t(262, 26, 'Esófago', { c: 'k m' });
        if (icecek && t < 1.2) g += S.akis([[242, 32], [240, 96], [220, 140]], t, { n: 4, hiz: 1.2, r: 4, renk: 'clin' });
        if (icecek && t >= 1.2 && t < 7.5) g += S.akis([[300, 230], [330, 226], [360, 226]], t, { n: 3, hiz: 0.8, r: 3.4, renk: 'clin' });
        // saat
        const sx = dar ? 84 : 50, sy = dar ? 50 : 60, aci = -90 + 360 * (dk ?? 0) / 60;
        g += S.daire(sx, sy, 24, { dolgu: 'paper', renk: 'ink', w: 1.8 }) + S.cizgi([[sx, sy], pol(sx, sy, 17, aci)], { renk: 'accent', w: 2.4 }) + S.cizgi([[sx, sy], pol(sx, sy, 11, -90 + 30 * (dk ?? 0) / 60)], { renk: 'ink', w: 2.4 });
        g += S.t(sx, sy + 44, icecek ? (dk == null ? 'se bebe' : `${dk} min`) : 'nocturno', { a: 'middle', c: 'b k' });
        const durum = !icecek ? 'Tras el ayuno, media de 21 mL' : t < 1.2 ? '400 mL de maltodextrina al 12,5%' : dk >= 120 ? '2 h: similar al volumen en ayunas' : 'Vaciado por el píloro';
        let s = dar ? `<g transform="translate(-40 6)">${g}</g>` : `<g transform="translate(0 12)">${g}</g>`;
        s += S.t(dar ? 180 : 240, dar ? 316 : 316, durum, { a: 'middle', c: 'b k', renk: icecek ? 'clin' : 'basic' });
        // MR halkası ve karşılaştırma
        const px = dar ? 24 : 430, py = dar ? 350 : 40;
        const mx = dar ? 300 : 580, my = dar ? 392 : 70;
        s += `<ellipse cx="${mx}" cy="${my}" rx="34" ry="34" style="fill:${S.renk('chip')};stroke:${S.renk('ink')};stroke-width:1.8"/><ellipse cx="${mx}" cy="${my}" rx="16" ry="16" style="fill:${S.renk('paper')};stroke:${S.renk('ink')};stroke-width:1.6"/>`;
        s += S.kutu(mx - 50, my + 2, 100, 7, { dolgu: 'line', renk: 'ink', r: 3 }) + S.t(mx, my + 52, 'MR', { a: 'middle', c: 'b k' });
        s += S.t(px, py + (dar ? 0 : 10), 'Volumen gástrico residual', { c: 'b k' });
        const bw = dar ? 200 : 110, yuk = 36;
        const son = icecek ? (dk != null && dk >= 120 ? 1 : 0) : 1;
        [['Ayuno nocturno', 'basic', 1, 'media: 21 mL'], ['Bebida + 2 h', 'clin', son, son ? 'similar' : '…']].forEach(([ad, r, op, val], k) => {
          const y = py + (dar ? 22 : 100) + k * (dar ? 44 : 70);
          s += S.t(px, y, ad, { c: 'k' }) + S.kutu(px, y + 8, bw, 18, { dolgu: 'paper', renk: 'line', r: 9 });
          if (op) s += S.kutu(px, y + 8, yuk, 18, { dolgu: r + '-soft', renk: r, r: 9 }) + S.t(px + yuk + 8, y + 22, val, { c: 'b k', renk: r });
          else s += S.t(px + 8, y + 22, val, { c: 'k m' });
        });
        return s;
      },
      metin: (p) => metinBul('mide', p.g) + (p.g === 'Ayuno nocturno' ? '' : ' La seguridad también se ha probado en pacientes con diabetes tipo 2 sin complicaciones, sin que se detectara un aumento del riesgo de aspiración. [[K7 s. 2103]]'),
    });
  };

  /* ---------- Resimler (Gemini) ---------- */
  VIZ.kl24a_mobilizasyon = (el) => SEKIL.cizim(el, {
    baslik: 'Movilización precoz el día 1 del posoperatorio',
    giris: 'Marcha sin sonda nasogástrica ni drenajes, con bomba de epidural torácica. [[K7 s. 2094–2095]]',
    gorunumler: [{ ad: 'Vista lateral · día 1', resim: '../img/klinik/24a-mobilizasyon.webp', en: 1024, boy: 687, noktalar: [
      { x: 478, y: 222, ad: 'Catéter epidural torácico', metin: 'En la cirugía abdominal abierta, la analgesia epidural torácica continua reduce el íleo y facilita el movimiento. [[K7 s. 2094]]' },
      { x: 650, y: 315, ad: 'Bomba de infusión (AL + opioide a dosis baja)', metin: 'La solución de anestésico local con opioide a dosis baja proporciona mejor analgesia que el opioide sistémico, en reposo y en movimiento. [[K7 s. 2094]]' },
      { x: 522, y: 132, ad: 'Sin sonda nasogástrica', metin: 'La sonda nasogástrica se evita siempre que sea posible o se usa durante muy poco tiempo. [[K7 s. 2095]]' },
      { x: 465, y: 535, ad: 'Movilización precoz', metin: 'El ahorro de opioides y la analgesia epidural permiten que el paciente se mueva antes. [[K7 s. 2094]]' },
      { x: 525, y: 322, ad: 'Cánula IV / líquidos', metin: 'Tanto la fluidoterapia excesiva como la demasiado restringida aumentan el íleo; el manejo de líquidos dirigido por objetivos puede ser útil. [[K7 s. 2095]]' }
    ] }]
  });

  VIZ.kl24a_karbonhidrat = (el) => SEKIL.cizim(el, {
    baslik: 'Bebida preoperatoria con hidratos de carbono',
    giris: 'En pacientes con bajo riesgo de aspiración, pueden administrarse líquidos claros y bebidas con hidratos de carbono hasta 2 h antes de la inducción. [[K7 s. 2102]]',
    gorunumler: [{ ad: 'Preparación preop.', resim: '../img/klinik/24a-karbonhidrat.webp', en: 1024, boy: 687, noktalar: [
      { x: 392, y: 290, ad: 'Bebida clara de hidratos de carbono', metin: 'Por ejemplo, 50 g de maltodextrina 2–3 h antes de la inducción son seguros; reducen la resistencia a la insulina, el hambre, la fatiga y las NVPO. [[K7 s. 2102]]' },
      { x: 508, y: 178, ad: 'Beber en poco tiempo', metin: 'La bebida debe tomarse en poco tiempo; beberla a sorbos durante horas no genera una respuesta insulínica suficiente para reducir la resistencia a la insulina. [[K7 s. 2102]]' },
      { x: 312, y: 118, ad: 'Líquidos claros hasta 2 h antes de la inducción', metin: 'Con bajo riesgo de aspiración, los líquidos claros y la bebida de hidratos de carbono se permiten hasta 2 h antes; la seguridad se ha demostrado en estudios de RM. [[K7 s. 2102]]' }
    ] }]
  });

  VIZ.kl24a_gorusme = (el) => SEKIL.cizim(el, {
    baslik: 'Educación preoperatoria del paciente y su familia',
    giris: 'Para que el ERP sea eficaz, el paciente y su familia deben participar activamente; la explicación debe ser sencilla. [[K7 s. 2100]]',
    gorunumler: [{ ad: 'Consulta', resim: '../img/klinik/24a-gorusme.webp', en: 1024, boy: 687, noktalar: [
      { x: 415, y: 255, ad: 'Participación del paciente y la familia', metin: 'Para que el ERP sea eficaz, el paciente y su familia deben colaborar y participar activamente; en la explicación no se usa jerga médica. [[K7 s. 2100]]' },
      { x: 570, y: 368, ad: 'Material impreso / vídeo / en línea', metin: 'Los materiales impresos, en vídeo y en línea preparados en la lengua materna del paciente son útiles para presentar el ERP. [[K7 s. 2100]]' },
      { x: 635, y: 428, ad: 'Mensajes de texto y aplicación de orientación', metin: 'Los mensajes de texto del teléfono inteligente y las aplicaciones de orientación del paciente ayudan a organizar el proceso. [[K7 s. 2100–2101]]' },
      { x: 282, y: 425, ad: 'Coordina el anestesista', metin: 'El anestesiólogo coordina la atención durante todo el periodo perioperatorio para garantizar su continuidad. [[K7 s. 2099]]' }
    ] }]
  });
})();
