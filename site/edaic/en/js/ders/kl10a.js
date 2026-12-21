(function () {
  'use strict';
  const VIZ = window.VIZ;
  let D = {};  // KL10A_DALLAR veri dosyasında; bileşen kurulurken okunur
  /* yol çizimi: d, dolgu, çizgi, kalınlık, ek stil */
  const P = (S, d, dolgu, cizgi, w = 1.6, ek = '') =>
    `<path d="${d}" style="fill:${S.renk(dolgu)};stroke:${S.renk(cizgi)};stroke-width:${w}${ek}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const secim = id => ({ id: 'd', ad: id, liste: D[id].map(([ad], i) => ({ ad, d: String(i) })) });

  /* ---------- 0) Motor son plak (GPT Image resmi) ---------- */
  VIZ.kl10a_plak = el => SEKIL.cizim(el, {
    baslik:'Motor nerve terminal and muscle end plate',
    giris:'Find the receptor on the muscle side and the membrane affected by complement damage. [[K7 s. 1180]]',
    gorunumler:[{ad:'Junction cross-section',resim:'../img/klinik/10a-son-plak.webp',en:1024,boy:683,noktalar:KL10A_PLAK}]
  });

  /* ---------- 1) MGFA sınıfı: kas gruplarının şiddet profili (Tablo 29–2) ---------- */
  VIZ.kl10a_sinif = el => {
    D = KL10A_DALLAR;
    const KAS = ['Eye muscles', 'Limb + axial', 'Oropharynx', 'Respiratory muscles'];
    const DER = ['mild', 'mid', 'severe'];
    // lv: belirleyici şiddet (0–3); ar: "bu düzeye kadar / her şiddet" aralığı
    const profil = (c, alt) => {
      const goz = { lv: 3, ar: 1 };
      if (c === 0) return [goz, { lv: 0 }, { lv: 0 }, { lv: 0 }];
      const bask = { lv: c }, hafif = { lv: c, ar: 1 };
      return alt === 'a' ? [goz, bask, hafif, hafif] : [goz, hafif, bask, bask];
    };
    // kas lifi biçiminde (iğsi) şiddet dilimi, enine çizgili
    const lif = (S, x, y, w, h, dolu, aralik) => {
      const d = `M${x} ${y + h / 2}C${x + w * .22} ${y - 2} ${x + w * .78} ${y - 2} ${x + w} ${y + h / 2}C${x + w * .78} ${y + h + 2} ${x + w * .22} ${y + h + 2} ${x} ${y + h / 2}Z`;
      if (!dolu) return P(S, d, 'paper', 'line', 1.2);
      let s = P(S, d, aralik ? 'clin-soft' : 'clin', 'clin', 1.4, aralik ? ';stroke-dasharray:4 3' : '');
      for (let k = 1; k < 5; k++) { const xx = x + w * k / 5; s += P(S, `M${xx} ${y + 4}Q${xx + 3} ${y + h / 2} ${xx} ${y + h - 4}`, 'none', aralik ? 'clin' : 'paper', 1, ';opacity:.55'); }
      return s;
    };
    const panel = (S, x0, y0, w, prof, baslik, etiketX) => {
      const rh = 34, gw = (w - 8) / 3;
      let s = S.t(x0, y0, baslik, { c: 'b', renk: 'accent' });
      DER.forEach((ad, k) => { s += S.t(x0 + k * (gw + 4) + gw / 2, y0 + 22, ad, { a: 'middle', c: 'k m' }); });
      prof.forEach((r, j) => {
        const y = y0 + 32 + j * rh;
        if (etiketX != null) s += S.t(etiketX, y + 17, KAS[j], { c: 'k' });
        for (let k = 0; k < 3; k++) s += lif(S, x0 + k * (gw + 4), y + 4, gw, 20, k < r.lv, !!r.ar);
        if (j === 0) s += S.t(x0 + w + 4, y + 18, 'any severity', { c: 'k m' });
      });
      return s;
    };
    const tup = (S, cx, y) => { // endotrakeal tüp + trakea kesiti
      const tube = `M${cx - 150} ${y + 18}C${cx - 40} ${y + 14} ${cx + 30} ${y + 40} ${cx + 40} ${y + 110}L${cx + 42} ${y + 168}`;
      let s = '';
      for (let k = 0; k < 7; k++) s += P(S, `M${cx + 14} ${y + 92 + k * 14}Q${cx + 42} ${y + 98 + k * 14} ${cx + 70} ${y + 92 + k * 14}`, 'none', 'line', 3);
      s += P(S, `M${cx + 14} ${y + 84}L${cx + 14} ${y + 196}M${cx + 70} ${y + 84}L${cx + 70} ${y + 196}`, 'none', 'muted', 2);
      s += P(S, tube, 'none', 'basic', 13) + P(S, tube, 'none', 'basic-soft', 8);
      s += `<ellipse cx="${cx + 42}" cy="${y + 150}" rx="22" ry="13" style="fill:${S.renk('accent-soft')};stroke:${S.renk('accent')};stroke-width:1.6;opacity:.85"/>`;
      s += S.kutu(cx - 176, y + 8, 28, 22, { dolgu: 'basic-soft', renk: 'basic', r: 4 });
      return s;
    };
    return SEKIL.sahne(el, {
      baslik:'Severity of weakness by muscle group and MGFA class', vb:[640,262], vbDar:[360,480],
      secenek: { id:'d', ad:'MGFA class', liste: D.sinif.map(([ad], i) => ({ ad:'Class ' + ad, d:String(i) })) },
      ciz(S, t, p) {
        const c = +p.d; let s = '';
        const lej = y => S.dar
          ? lif(S, 10, y - 34, 34, 16, 1, 0) + S.t(50, y - 22, 'determining severity', { c: 'k' }) + lif(S, 10, y - 12, 34, 16, 1, 1) + S.t(50, y, 'up to that level / variable', { c: 'k' })
          : lif(S, 175, y - 12, 34, 16, 1, 0) + S.t(215, y, 'determining severity', { c: 'k' }) + lif(S, 370, y - 12, 34, 16, 1, 1) + S.t(410, y, 'up to that level / variable', { c: 'k' });
        if (c === 4) {
          const cx = S.dar ? 190 : 330, y = S.dar ? 40 : 20;
          s += tup(S, cx, y);
          s += S.t(S.dar ? 16 : 420, S.dar ? 290 : 70, ['Class V: intubation', 'mechanical ventilation', 'whether or not used'], { c: 'b', renk: 'accent' });
          s += S.t(S.dar ? 16 : 420, S.dar ? 352 : 132, ['Routine postoperative intubation', 'does not count towards class V'], { c: 'k m' });
          s += S.rozet(S.dar ? 180 : 500, S.dar ? 410 : 242, 'Feeding tube without intubation → IVb', { dolgu: 'clin-soft', renk: 'clin' });
          return s;
        }
        if (c === 0) {
          s += panel(S, S.dar ? 138 : 175, 24, S.dar ? 150 : 300, profil(0), 'Class I · ocular only', S.dar ? 8 : 16);
          s += S.t(S.dar ? 8 : 175, S.dar ? 220 : 205, 'Eye closure may also be weak. Other muscles are normal.', { c: 'k m' });
          return s + lej(S.dar ? 270 : 246);
        }
        const R = ['II', 'III', 'IV'][c - 1];
        if (S.dar) {
          s += panel(S, 138, 22, 150, profil(c, 'a'), R + 'a · limb/axial predominant', 8);
          s += panel(S, 138, 212, 150, profil(c, 'b'), R + 'b · oropharyngeal/respiratory predominant', 8);
          if (c === 3) s += S.rozet(180, 400, 'Feeding tube, no intubation → IVb', { dolgu: 'clin-soft', renk: 'clin' });
          return s + lej(470);
        }
        KAS.forEach((ad, j) => { s += S.t(16, 24 + 32 + j * 34 + 21, ad, { c: 'k' }); });
        s += panel(S, 175, 24, 170, profil(c, 'a'), R + 'a · limb/axial', null);
        s += panel(S, 425, 24, 170, profil(c, 'b'), R + 'b · oropharyngeal/respiratory', null);
        if (c === 3) s += S.rozet(510, 208, 'Feeding tube, no intubation → IVb', { dolgu: 'clin-soft', renk: 'clin' });
        return s + lej(246);
      },
      metin: p => D.sinif[+p.d][3]
    });
  };

  /* ---------- 2) Solunum pompası: üst hava yolu, göğüs duvarı, kaslar, yutma, ventilasyon (Tablo 29–4) ---------- */
  VIZ.kl10a_solunum = el => {
    D = KL10A_DALLAR;
    const AMP = [0.6, 0.45, 0.35, 0.8, 0.25];
    const anatomi = (S, ox, oy, i, t) => {
      const b = 0.5 - 0.5 * Math.cos(2 * Math.PI * t / 4), a = AMP[i] * b, hl = k => k === i;
      const dy = 18 * a, rot = i === 1 ? 0 : 4 * a, c = i === 0 ? 11 * b : 0;
      let s = `<g transform="translate(${ox} ${oy})">`;
      // yumuşak doku (farinks çevresi)
      s += S.kutu(126, 4, 88, 100, { dolgu: 'clin-soft', renk: 'clin-soft', r: 26 });
      // özofagus (trakeanın arkasında)
      const oz = S.d([ [192, 98], [192, 340] ]);
      s += P(S, oz, 'none', 'line', 13, hl(3) ? '' : ';opacity:.6') + P(S, oz, 'none', hl(3) ? 'warn-soft' : 'paper', 9);
      // akciğerler (inspirasyonda tepe noktasından aşağı ve dışa genişler)
      const tr = `translate(170 118) scale(${S.f(1 + .05 * a)} ${S.f(1 + .09 * a)}) translate(-170 -118)`;
      const sagA = 'M138 118C110 125 70 190 58 250C52 285 60 312 75 318C100 300 130 296 150 300C154 260 152 210 150 175C148 150 146 128 138 118Z';
      const solA = 'M202 118C230 125 270 190 282 250C288 285 280 312 265 318C240 300 215 296 200 300C196 285 212 262 206 240C196 215 190 190 190 175C192 150 194 128 202 118Z';
      s += `<g transform="${tr}">` + P(S, sagA, 'basic-soft', hl(4) ? 'accent' : 'basic', hl(4) ? 3 : 1.8) + P(S, solA, 'basic-soft', hl(4) ? 'accent' : 'basic', hl(4) ? 3 : 1.8);
      if (i === 2) s += `<ellipse cx="252" cy="292" rx="22" ry="11" style="fill:${S.renk('crit-soft')};stroke:${S.renk('crit')};stroke-width:1.2;stroke-dasharray:3 3"/>`;
      s += '</g>';
      // trakea ve ana bronşlar
      s += P(S, S.d([ [170, 112], [170, 188] ]), 'none', 'muted', 25) + P(S, S.d([ [170, 112], [170, 188] ]), 'none', 'paper', 20);
      for (let y = 120; y < 186; y += 9) s += P(S, `M160 ${y}Q170 ${y + 3} 180 ${y}`, 'none', 'muted', 2);
      [[128, 226], [212, 226]].forEach(q => { const d = S.d([ [170, 184], q ]); s += P(S, d, 'none', 'muted', 16) + P(S, d, 'none', 'paper', 11); });
      if (i === 2) [[146, 208], [196, 210], [158, 196]].forEach(q => { s += `<ellipse cx="${q[0]}" cy="${q[1]}" rx="5" ry="3.5" style="fill:${S.renk('warn')}"/>`; });
      // farinks lümeni (üst hava yolu): inspirasyonda içe çöker
      s += P(S, `M152 10C${146 + c} 40 ${148 + c} 70 156 96L184 96C${192 - c} 70 ${194 - c} 40 188 10Z`, 'paper', hl(0) ? 'accent' : 'clin', hl(0) ? 3 : 2);
      // larinks
      s += P(S, 'M154 96L186 96L183 114L157 114Z', 'paper', 'muted', 1.6) + P(S, 'M160 106L170 102L180 106', 'none', 'muted', 1.4);
      // kaburgalar (kova sapı hareketi)
      for (let k = 0; k < 6; k++) {
        const y0 = 138 + k * 30, st = hl(1) ? 'accent' : 'muted', ek = hl(1) ? '' : ';opacity:.55';
        s += `<g transform="rotate(${S.f(rot)} 150 ${y0})">` + P(S, `M150 ${y0}Q70 ${y0 - 14} ${52 + k * 2} ${y0 + 40}`, 'none', st, hl(1) ? 5 : 4.5, ek) + '</g>';
        s += `<g transform="rotate(${S.f(-rot)} 190 ${y0})">` + P(S, `M190 ${y0}Q270 ${y0 - 14} ${288 - k * 2} ${y0 + 40}`, 'none', st, hl(1) ? 5 : 4.5, ek) + '</g>';
      }
      // diyafram kubbesi
      s += P(S, `M48 338C60 308 90 ${296 + dy} 110 ${298 + dy}C135 ${300 + dy} 155 ${314 + dy} 170 ${316 + dy}C185 ${314 + dy} 210 ${302 + dy} 232 ${302 + dy}C252 ${302 + dy} 282 312 292 338`, 'none', hl(2) ? 'accent' : 'clin', 6);
      // aspirasyon: yutulan materyal özofagus yerine trakeaya
      if (i === 3) {
        s += S.akis([ [192, 30], [192, 330] ], t, { renk: 'warn', n: 3, hiz: .25, r: 4 });
        s += S.akis([ [170, 24], [170, 110], [170, 186], [132, 222] ], t, { renk: 'crit', n: 4, hiz: .3, r: 4 });
      }
      // seçili yapı etiketi
      const L = [[[272, 38], [189, 48]], [[262, 176], [230, 196]], [[170, 356], [170, 330]], [[262, 92], [198, 104]], [[64, 104], [100, 168]]][i];
      s += S.cizgi([ L[0], L[1] ], { renk: 'accent', w: 1.4 }) + S.rozet(L[0][0], L[0][1], D.solunum[i][1], { dolgu: 'accent-soft', renk: 'accent' });
      return s + '</g>';
    };
    const spiro = (S, x0, y0, w, h, i, t) => {
      const v = (u, A) => y0 + h - (0.12 + 0.72 * A * (0.5 - 0.5 * Math.cos(2 * Math.PI * u / 4))) * h;
      const X = u => x0 + u / 8 * w;
      const ref = [], cur = [], tum = [];
      for (let u = 0; u <= 8.001; u += .1) { ref.push([X(u), v(u, 1)]); tum.push([X(u), v(u, AMP[i])]); if (u <= t) cur.push([X(u), v(u, AMP[i])]); }
      let s = S.cizgi([ [x0, y0], [x0, y0 + h], [x0 + w, y0 + h] ], { renk: 'muted', w: 1.4 });
      s += S.t(x0, y0 - 8, 'Lung volume (schematic)', { c: 'k b' }) + S.t(x0 + w, y0 + h + 16, 'time →', { a: 'end', c: 'k m' });
      s += S.cizgi(ref, { renk: 'muted', kesik: true, w: 1.4 }) + `<g style="opacity:.3">${S.cizgi(tum, { renk: 'accent', w: 2.2 })}</g>`;
      if (cur.length > 1) s += S.cizgi(cur, { renk: 'accent', w: 2.6 });
      const son = cur[cur.length - 1]; if (son) s += S.daire(son[0], son[1], 4, { dolgu: 'accent', renk: 'paper' });
      return s + S.t(x0 + 6, y0 + h + 32, 'dashed: normal tidal volume', { c: 'k m' });
    };
    const yazi = (S, x, y, i) => {
      const [, bulgu, sonuc] = D.solunum[i];
      return S.t(x, y, 'Impairment', { c: 'k m' }) + S.t(x, y + 18, bulgu, { c: 'b' })
        + S.t(x, y + 46, 'Result', { c: 'k m' }) + S.t(x, y + 64, sonuc.split(' / '), { c: 'b', renk: 'clin', lh: 18 });
    };
    return SEKIL.sahne(el, {
      baslik:'Components of the respiratory pump', vb:[640,372], vbDar:[360,640], hareket:true, sure:8,
      secenek: secim('solunum'),
      ciz(S, t, p) {
        const i = +p.d;
        return S.dar
          ? anatomi(S, 10, 4, i, t) + spiro(S, 40, 400, 290, 90, i, t) + yazi(S, 40, 548, i)
          : anatomi(S, 40, 4, i, t) + spiro(S, 410, 40, 210, 120, i, t) + yazi(S, 410, 228, i);
      },
      metin: p => D.solunum[+p.d][3]
    });
  };

  /* ---------- 3) Edrofonyum testi: kavşakta ACh ve kas gücü (K7 s. 1185) ---------- */
  VIZ.kl10a_kriz = el => {
    D = KL10A_DALLAR;
    const TE = 1.5;
    const guc = (i, u) => {
      if (u < TE) return [0.35, 0.42, 0.4][i];
      const k = (1 - Math.exp(-(u - TE) / .45)) * Math.exp(-(u - TE) / 7);
      return [0.35 + 0.42 * k, 0.42 - 0.24 * k, 0.4 + 0.05 * Math.sin(3.2 * u) * k][i];
    };
    const sinaps = (S, ox, oy, i, t) => {
      const ed = t >= TE;
      let s = `<g transform="translate(${ox} ${oy})">`;
      // sinir ucu
      s += P(S, 'M110 0L190 0L190 26C250 34 288 62 276 90C236 104 64 104 24 90C12 62 50 34 110 26Z', 'warn-soft', 'warn', 1.8);
      [[70, 70], [110, 82], [150, 66], [190, 80], [230, 70], [130, 50], [170, 46]].forEach(q => { s += S.daire(q[0], q[1], 8, { dolgu: 'paper', renk: 'warn', w: 1.2 }) + S.daire(q[0] - 2, q[1] + 1, 1.8, { dolgu: 'warn', renk: 'warn', w: .5 }) + S.daire(q[0] + 3, q[1] - 1, 1.8, { dolgu: 'warn', renk: 'warn', w: .5 }); });
      // kas zarı ve kıvrımlar
      let d = 'M0 236L0 140L30 140';
      for (let k = 0; k < 3; k++) { const x = 30 + 75 * k; d += `C${x + 6} 140 ${x + 9} 152 ${x + 11} 192C${x + 13} 210 ${x + 32} 210 ${x + 34} 192C${x + 36} 152 ${x + 39} 140 ${x + 45} 140L${x + 75} 140`; }
      s += P(S, d + 'L300 140L300 236Z', 'clin-soft', 'clin', 1.8);
      // reseptörler kıvrım tepelerinde
      const tepe = [0, 75, 150, 225];
      let r = 0;
      tepe.forEach(x0 => [x0 + 8, x0 + 20].forEach(x => {
        const kayip = i === 0 && r % 2 === 0, akt = ed ? (i === 0 ? !kayip : i === 2 ? r % 3 !== 0 : 1) : (i === 1 ? 1 : r % 3 === 0 && !kayip);
        const st = i === 1 ? 'crit' : akt ? 'accent' : 'basic';
        s += `<g style="opacity:${kayip ? .35 : 1}">` + S.kutu(x - 4, 127, 3.6, 13, { dolgu: akt ? st : 'basic-soft', renk: st, r: 1.5, w: 1 }) + S.kutu(x + .6, 127, 3.6, 13, { dolgu: akt ? st : 'basic-soft', renk: st, r: 1.5, w: 1 }) + '</g>';
        if (kayip) s += P(S, `M${x} 126L${x} 117M${x} 117L${x - 5} 110M${x} 117L${x + 5} 110`, 'none', 'ink', 2);
        r++;
      }));
      // asetilkolinesteraz (kıvrım ağızlarında); edrofonyum sonrası baskılanır
      [52, 127, 202].forEach(x => {
        s += P(S, `M${x} 150L${x + 7} 145A9 9 0 1 0 ${x + 7} 155Z`, ed ? 'muted' : 'ok', ed ? 'muted' : 'ok', 1, ed ? ';opacity:.5' : '');
        if (ed) s += S.daire(x + 4, 150, 3, { dolgu: 'accent', renk: 'paper', w: 1 });
      });
      // ACh molekülleri yarıktan reseptörlere
      const N = [5, 13, 8][i] + (ed ? 7 : 0);
      for (let k = 0; k < N; k++) { const u = (t * .45 + k / N) % 1, x = 18 + (k * 53) % 264; s += S.daire(x + 4 * Math.sin(u * 6), 100 + u * 30, 3, { dolgu: 'basic', renk: 'paper', w: .8 }); }
      s += S.t(150, 18, 'Nerve terminal', { a: 'middle', c: 'k b' }) + S.t(150, 228, 'End plate (muscle)', { a: 'middle', c: 'k b' });
      return s + '</g>';
    };
    const grafik = (S, x0, y0, w, h, i, t) => {
      const X = u => x0 + u / 8 * w, Y = g => y0 + h - g * h;
      let s = S.cizgi([ [x0, y0], [x0, y0 + h], [x0 + w, y0 + h] ], { renk: 'muted', w: 1.4 });
      s += S.t(x0 - 8, y0 + h / 2, 'Muscle strength', { a: 'middle', c: 'k b', r: -90 }) + S.t(x0 + w, y0 + h + 16, 'time →', { a: 'end', c: 'k m' });
      s += S.cizgi([ [X(TE), y0 - 4], [X(TE), y0 + h] ], { renk: 'clin', kesik: true, w: 1.4 });
      s += S.t(X(TE) + 6, y0 + 8, ['≤ 10 mg IV', 'edrophonium'], { c: 'k b', renk: 'clin', lh: 14 });
      const pts = [], tum = []; for (let u = 0; u <= 8.001; u += .08) { tum.push([X(u), Y(guc(i, u))]); if (u <= t) pts.push([X(u), Y(guc(i, u))]); }
      s += `<g style="opacity:.25">${S.cizgi(tum, { renk: 'accent', w: 2.2 })}</g>`;
      if (pts.length > 1) s += S.cizgi(pts, { renk: 'accent', w: 2.8 });
      const son = pts[pts.length - 1]; if (son) s += S.daire(son[0], son[1], 4.5, { dolgu: 'accent', renk: 'paper' });
      s += S.cizgi([ [x0, Y(guc(i, 0))], [x0 + w, Y(guc(i, 0))] ], { renk: 'line', kesik: true, w: 1 });
      if (t > TE + 1.4) s += S.rozet(x0 + w * .66, y0 + 14, D.kriz[i][2], { dolgu: i === 1 ? 'crit-soft' : 'accent-soft', renk: i === 1 ? 'crit' : 'accent' });
      return s;
    };
    const muskarinik = (S, x0, y0, w) => {
      const g = w / 4; let s = '';
      const c = k => x0 + g * k + g / 2;
      s += S.daire(c(0), y0 + 22, 15, { dolgu: 'basic-soft', renk: 'basic' }) + S.daire(c(0), y0 + 22, 3, { dolgu: 'ink', renk: 'ink' });
      s += P(S, `M${c(1) - 30} ${y0 + 28}L${c(1) - 22} ${y0 + 28}L${c(1) - 19} ${y0 + 6}L${c(1) - 16} ${y0 + 34}L${c(1) - 13} ${y0 + 28}L${c(1) + 20} ${y0 + 28}L${c(1) + 23} ${y0 + 6}L${c(1) + 26} ${y0 + 34}L${c(1) + 29} ${y0 + 28}`, 'none', 'crit', 1.8);
      s += P(S, `M${c(2)} ${y0 + 4}C${c(2) + 4} ${y0 + 16} ${c(2) + 12} ${y0 + 24} ${c(2) + 12} ${y0 + 32}A12 12 0 0 1 ${c(2) - 12} ${y0 + 32}C${c(2) - 12} ${y0 + 24} ${c(2) - 4} ${y0 + 16} ${c(2)} ${y0 + 4}Z`, 'basic-soft', 'basic', 1.6);
      s += P(S, `M${c(3) - 24} ${y0 + 10}C${c(3) - 6} ${y0 - 2} ${c(3) + 6} ${y0 + 22} ${c(3) + 22} ${y0 + 10}M${c(3) - 24} ${y0 + 22}C${c(3) - 6} ${y0 + 10} ${c(3) + 6} ${y0 + 34} ${c(3) + 22} ${y0 + 22}M${c(3) - 24} ${y0 + 34}C${c(3) - 6} ${y0 + 22} ${c(3) + 6} ${y0 + 46} ${c(3) + 22} ${y0 + 34}`, 'none', 'warn', 4.5);
      ['Miosis', 'Bradycardia', 'Salivation ↑', 'Diarrhoea'].forEach((ad, k) => { s += S.t(c(k), y0 + 62, ad, { a: 'middle', c: 'k b' }); });
      return s;
    };
    const kes = (S, x, y) => P(S, `M${x - 26} ${y + 10}L${x + 10} ${y - 16}A13 13 0 0 1 ${x + 26} ${y + 4}L${x - 10} ${y + 30}A13 13 0 0 1 ${x - 26} ${y + 10}Z`, 'clin-soft', 'clin', 1.6)
      + P(S, `M${x - 30} ${y - 18}L${x + 30} ${y + 34}M${x + 30} ${y - 18}L${x - 30} ${y + 34}`, 'none', 'crit', 3);
    return SEKIL.sahne(el, {
      baslik:'Neuromuscular junction and muscle strength during the edrophonium test', vb:[640,350], vbDar:[360,610], hareket:true, sure:8, dongu:false,
      secenek: secim('kriz'),
      ciz(S, t, p) {
        const i = +p.d, dar = S.dar;
        let s = dar ? sinaps(S, 30, 6, i, t) + grafik(S, 50, 270, 285, 140, i, t) : sinaps(S, 8, 18, i, t) + grafik(S, 350, 30, 270, 170, i, t);
        const bx = dar ? 20 : 340, by = dar ? 470 : 250, bw = dar ? 320 : 290;
        if (i === 1 && t > TE) s += muskarinik(S, bx, by, bw);
        if (i === 2 && t > TE + 1.4) s += kes(S, bx + 40, by + 16) + S.t(bx + 86, by + 14, ['Stop all cholinesterase', 'inhibitors;', 'ICU / close observation'], { c: 'k b', lh: 16 });
        if (i === 0 && t > TE) s += S.t(bx, by + 20, ['Edrophonium stops ACh breakdown;', 'the remaining receptors receive more stimulation.'], { c: 'k', lh: 17 });
        return s;
      },
      metin: p => D.kriz[+p.d][3]
    });
  };

  /* ---------- 4) Kas gevşetici yanıtı: twitch–zaman ve TOF (K7 s. 1187–1188) ---------- */
  VIZ.kl10a_blok = el => {
    D = KL10A_DALLAR;
    const sig = (u, a, k) => 1 / (1 + Math.exp(-(u - a) * k));
    const blk = (u, derin, bas, bit, k2 = 25) => 100 * (1 - derin * sig(u, bas, 60) * (1 - sig(u, bit, k2)));
    const EG = [
      [{ f: () => 100, ad: 'Deep volatile anaesthesia, no blocker', renk: 'accent' }],
      [{ f: u => blk(u, 1, .1, .38), ad: 'Patient without myasthenia', renk: 'muted', kesik: 1 },
       { f: u => blk(u, .55, .1, .34), ad: 'MG, same dose (relative resistance)', renk: 'clin', kesik: 1 },
       { f: u => blk(u, 1, .1, .6), ad: 'MG, dose increased to 2 mg/kg', renk: 'accent' }],
      [{ f: u => blk(u, .15, .1, .5, 14), ad: 'Without myasthenia, defasciculating dose', renk: 'muted', kesik: 1 },
       { f: u => blk(u, .96, .1, .82, 12), ad: 'MG, same dose', renk: 'accent' }]
    ];
    const tof = (S, x0, y0, w, h, i, v) => {
      const oran = i === 2 ? Math.pow(v / 100, 1.4) : 1;
      let s = S.t(x0, y0 - 8, 'Nerve stimulator · TOF', { c: 'k b' });
      s += S.cizgi([ [x0, y0 + h], [x0 + w, y0 + h] ], { renk: 'muted', w: 1.2 });
      for (let k = 0; k < 4; k++) {
        const hh = Math.max(2, h * .9 * (v / 100) * (1 - (1 - oran) * k / 3)), x = x0 + 16 + k * (w - 32) / 3;
        s += P(S, `M${x - 9} ${y0 + h}C${x - 4} ${y0 + h} ${x - 3} ${y0 + h - hh} ${x} ${y0 + h - hh}C${x + 3} ${y0 + h - hh} ${x + 4} ${y0 + h} ${x + 9} ${y0 + h}Z`, 'accent-soft', 'accent', 1.6);
        s += S.t(x, y0 + h + 16, 'T' + (k + 1), { a: 'middle', c: 'k m' });
      }
      const not = i === 0 ? 'No block' : i === 1 ? 'Four equal responses' : v > 95 ? 'Full response' : 'Fade present';
      return s + S.t(x0, y0 + h + 38, not, { c: 'k b', renk: 'accent' });
    };
    return SEKIL.sahne(el, {
      baslik:'Muscle relaxant response in myasthenia', vb:[640,318], vbDar:[360,520], hareket:true, sure:10,
      secenek: { id:'d', ad:'Anaesthetic approach', liste: D.blok.map(([ad], i) => ({ ad, d:String(i) })) },
      ciz(S, t, p) {
        const i = +p.d, dar = S.dar, u = Math.min(1, t / 10);
        const x0 = dar ? 46 : 58, y0 = dar ? 26 : 28, w = dar ? 296 : 360, h = dar ? 170 : 190;
        const X = q => x0 + q * w, Y = v => y0 + h - v / 100 * h;
        let s = S.cizgi([ [x0, y0], [x0, y0 + h], [x0 + w, y0 + h] ], { renk: 'muted', w: 1.4 });
        [0, 50, 100].forEach(v => { s += S.t(x0 - 6, Y(v) + 4, String(v), { a: 'end', c: 'k m' }); });
        s += S.t(x0 - 34, y0 + h / 2, 'Twitch response (%)', { a: 'middle', c: 'k b', r: -90 }) + S.t(x0 + w, y0 + h + 16, 'time →', { a: 'end', c: 'k m' });
        if (i === 0) s += S.kutu(x0 + 2, Y(100) - 2, w - 2, 26, { dolgu: 'accent-soft', renk: 'accent-soft', r: 3 }) + S.t(x0 + 10, Y(100) + 16, 'Relaxation from volatile agent', { c: 'k b' });
        else s += S.cizgi([ [X(.1), y0], [X(.1), y0 + h] ], { renk: 'clin', kesik: true, w: 1.2 }) + S.t(X(.1) + 5, y0 + 12, 'blocker', { c: 'k', renk: 'clin' });
        EG[i].forEach(e => { const pts = []; for (let q = 0; q <= 1.0001; q += .01) pts.push([X(q), Y(e.f(q))]); s += S.cizgi(pts, { renk: e.renk, w: e.kesik ? 1.8 : 2.8, kesik: !!e.kesik }); });
        if (i === 1) { const yy = Y(50); s += S.ok([ [X(.38), yy], [X(.6), yy] ], { renk: 'accent', cift: true, w: 1.6 }) + S.t(X(.49), yy - 8, '+5–10 min', { a: 'middle', c: 'k b', renk: 'accent' }); }
        const ana = EG[i][EG[i].length - 1], v = ana.f(u);
        s += S.cizgi([ [X(u), y0], [X(u), y0 + h] ], { renk: 'line', w: 1 }) + S.daire(X(u), Y(v), 5, { dolgu: 'accent', renk: 'paper' });
        // lejant
        const lx = dar ? 20 : 58, ly = dar ? 236 : 262;
        EG[i].forEach((e, k) => { const yy = ly + k * 17; s += S.cizgi([ [lx, yy - 4], [lx + 26, yy - 4] ], { renk: e.renk, w: e.kesik ? 1.8 : 2.8, kesik: !!e.kesik }) + S.t(lx + 32, yy, e.ad, { c: 'k' }); });
        s += dar ? tof(S, 40, 330, 280, 110, i, v) : tof(S, 456, 70, 160, 130, i, v);
        return s;
      },
      metin: p => D.blok[+p.d][3]
    });
  };

  /* ---------- 5) Timektomi eşikleri, gebelik ve yenidoğan zaman çizelgesi (K7 s. 1188) ---------- */
  VIZ.kl10a_derlenme = el => {
    D = KL10A_DALLAR;
    const sig = (u, a, k) => 1 / (1 + Math.exp(-(u - a) * k));
    const gosterge = (S, cx, cy, r, g) => { // yarım daire gösterge, riskli bölge kırmızı
      const A = q => Math.PI * (1 + q), pt = (q, rr) => [cx + rr * Math.cos(A(q)), cy + rr * Math.sin(A(q))];
      const yay = (q1, q2, rr) => { const a = pt(q1, rr), b = pt(q2, rr); return `M${S.f(a[0])} ${S.f(a[1])}A${rr} ${rr} 0 0 1 ${S.f(b[0])} ${S.f(b[1])}`; };
      const q = g.esik;
      let s = P(S, yay(0, 1, r), 'none', 'ok-soft', 12) + P(S, g.yon === '>' ? yay(q, 1, r) : yay(0, q, r), 'none', 'crit', 12, ';opacity:.8');
      const e1 = pt(q, r - 9), e2 = pt(q, r + 9);
      s += S.cizgi([e1, e2], { renk: 'ink', w: 2 });
      const tp = pt(q, r + 20); s += S.t(tp[0], tp[1] + 4, g.esikAd, { a: 'middle', c: 'k b' });
      const ig = g.igne ?? q, n = pt(ig, r - 14);
      s += P(S, `M${cx} ${cy}L${S.f(n[0])} ${S.f(n[1])}`, 'none', 'crit', 3) + S.daire(cx, cy, 5, { dolgu: 'ink', renk: 'ink' });
      return s + S.t(cx, cy + 22, g.ad, { a: 'middle', c: 'k b', lh: 15 }) + S.t(cx, cy + 22 + 15 * g.ad.length, g.alt, { a: 'middle', c: 'k', renk: 'crit' });
    };
    const G = [
      { ad: ['Disease duration'], esik: .5, yon: '>', esikAd: '6 years', alt: '> 6 years' },
      { ad: ['Peak inspiratory', 'pressure'], esik: .375, yon: '>', igne: .5, esikAd: '−25', alt: 'e.g. −20 cmH₂O' },
      { ad: ['Vital capacity'], esik: .33, yon: '<', esikAd: '4 mL/kg', alt: '< 4 mL/kg' },
      { ad: ['Pyridostigmine'], esik: .5, yon: '>', esikAd: '750', alt: '> 750 mg/day' }
    ];
    const akciger = (S, cx, cy) => P(S, `M${cx - 6} ${cy - 30}C${cx - 22} ${cy - 26} ${cx - 34} ${cy} ${cx - 34} ${cy + 16}C${cx - 30} ${cy + 26} ${cx - 14} ${cy + 22} ${cx - 6} ${cy + 22}Z`, 'crit-soft', 'crit', 1.6)
      + P(S, `M${cx + 6} ${cy - 30}C${cx + 22} ${cy - 26} ${cx + 34} ${cy} ${cx + 34} ${cy + 16}C${cx + 30} ${cy + 26} ${cx + 14} ${cy + 22} ${cx + 6} ${cy + 22}Z`, 'crit-soft', 'crit', 1.6)
      + P(S, `M${cx} ${cy - 44}L${cx} ${cy - 22}M${cx} ${cy - 22}L${cx - 6} ${cy - 14}M${cx} ${cy - 22}L${cx + 6} ${cy - 14}`, 'none', 'muted', 4)
      + S.t(cx, cy + 42, ['Coexisting', 'lung disease'], { a: 'middle', c: 'k b', lh: 15 });
    const timektomi = S => {
      let s = S.t(S.dar ? 14 : 20, 22, 'Findings predicting postoperative ventilation', { c: 'b' });
      const yer = S.dar ? [[95, 100], [265, 100], [95, 250], [265, 250]] : [[74, 118], [198, 118], [322, 118], [446, 118]];
      G.forEach((g, k) => { s += gosterge(S, yer[k][0], yer[k][1], 46, g); });
      s += S.dar ? akciger(S, 180, 400) : akciger(S, 568, 112);
      return s;
    };
    const zaman = (S, anne) => {
      const dar = S.dar, x0 = dar ? 16 : 100, x1 = dar ? 344 : 624, X = u => x0 + u * (x1 - x0);
      const ya = dar ? [100, 190] : [72, 150], yb = dar ? [262, 340] : [172, 222], ax = dar ? 380 : 240;
      let s = `<defs><linearGradient id="kl10a-yd" x1="0" x2="1"><stop offset="0" style="stop-color:var(--c-clin);stop-opacity:.75"/><stop offset=".33" style="stop-color:var(--c-clin);stop-opacity:.6"/><stop offset="1" style="stop-color:var(--c-clin);stop-opacity:0"/></linearGradient></defs>`;
      // eksen
      const T = [[0, dar ? 'T1' : '1. trim.'], [.18, dar ? 'T2' : '2. trim.'], [.36, dar ? 'T3' : '3. trim.'], [.56, 'Delivery'], [.7, '1 wk'], [.84, '2 wk'], [.98, '3 wk']];
      s += S.cizgi([ [x0, ax], [x1, ax] ], { renk: 'muted', w: 1.4 });
      T.forEach(([u, ad], k) => { s += S.cizgi([ [X(u), ax - 4], [X(u), ax + 4] ], { renk: 'muted', w: 1.2 }) + S.t(k < 3 ? X(u + .09) : X(u), ax + 18, ad, { a: 'middle', c: 'k' + (k === 3 ? ' b' : '') }); });
      s += S.cizgi([ [X(.56), ya[0] - 6], [X(.56), ax] ], { renk: 'ink', kesik: true, w: 1.2 });
      // anne şeridi
      const w = u => .18 + .62 * sig(u, .42, 28) * (1 - sig(u, .7, 30));
      const pa = []; for (let u = 0; u <= 1.0001; u += .01) pa.push([X(u), ya[1] - w(u) * (ya[1] - ya[0])]);
      s += `<g style="opacity:${anne ? 1 : .3}">` + S.cizgi([ [x0, ya[1]] ].concat(pa, [ [x1, ya[1]] ]), { renk: 'accent-soft', dolgu: 'accent-soft', w: 1 }) + S.cizgi(pa, { renk: 'accent', w: 2.6 });
      s += S.t(dar ? x0 : 16, dar ? ya[0] - 10 : ya[0] + 30, dar ? 'Mother: weakness (schematic)' : ['Mother', 'weakness'], { c: 'k b', lh: 15 });
      if (anne) s += S.rozet(dar ? 180 : X(.78), dar ? 26 : 22, 'Epidural generally preferred', { dolgu: 'accent-soft', renk: 'accent' }) + S.rozet(dar ? 180 : X(.78), dar ? 56 : 50, 'Very high motor block → hypoventilation', { dolgu: 'crit-soft', renk: 'crit' });
      s += '</g>';
      // yenidoğan şeridi: plasentadan geçen antikor, 1–3 hafta geçici myasteni
      s += `<g style="opacity:${anne ? .3 : 1}">` + `<rect x="${X(.56)}" y="${yb[0]}" width="${X(.98) - X(.56)}" height="${yb[1] - yb[0]}" rx="6" style="fill:url(#kl10a-yd);stroke:${S.renk('clin')};stroke-width:1.2"/>`;
      s += S.t(dar ? x0 : 16, dar ? yb[0] - 12 : yb[0] + 24, dar ? 'Neonate: transient myasthenia' : ['New-', 'born'], { c: 'k b', lh: 15 });
      [-0.03, 0, 0.03].forEach((du, k) => {
        const x = X(.56 + du), y1 = ya[1] + 4, y2 = yb[0] - 4;
        s += S.ok([ [x, y1], [x, y2] ], { renk: 'clin', w: 1.3 });
        const ym = (y1 + y2) / 2 + (k - 1) * 6;
        s += P(S, `M${x + 8} ${ym + 6}L${x + 8} ${ym}L${x + 3} ${ym - 6}M${x + 8} ${ym}L${x + 13} ${ym - 6}`, 'none', 'clin', 1.8);
      });
      if (!anne) s += S.rozet(X(.77), (yb[0] + yb[1]) / 2, 'Intubation + MV may be needed', { dolgu: 'paper', renk: 'clin' });
      return s + '</g>';
    };
    return SEKIL.sahne(el, {
      baslik:'Thymectomy, mother and neonate: respiratory risk', vb:[640,262], vbDar:[360,470],
      secenek: secim('derlenme'),
      ciz: (S, t, p) => p.d === '0' ? timektomi(S) : zaman(S, p.d === '1'),
      metin: p => D.derlenme[+p.d][3]
    });
  };

  VIZ.kl10a_timus = el => SEKIL.cizim(el, {
    baslik: 'Anatomy of the anterior mediastinum and thymus (thymectomy field)',
    giris: 'Identify the two-lobed thymus, the neighbouring great vessels and the phrenic nerves beside the pericardium. [[K7 s. 1180, 1185, 1188]]',
    gorunumler: [{
      ad: 'Anterior mediastinum',
      resim: '../img/klinik/10a-timus.webp',
      en: 1024, boy: 687,
      noktalar: [
        { x: 428, y: 392, ad: 'Right lobe of the thymus', metin: 'A thymoma develops in 10–15% of patients with myasthenia gravis, and lymphoid follicular hyperplasia is found in the thymus in ~70%. [[K7 s. 1180]]' },
        { x: 545, y: 405, ad: 'Left lobe of the thymus', metin: 'Even without a tumour, up to 85% of patients younger than 55 years may improve after thymectomy, and the benefit may be delayed by years. [[K7 s. 1185]]' },
        { x: 610, y: 168, ad: 'Left brachiocephalic vein', metin: 'Large vein running obliquely above the thymus (anatomical landmark). Thymic surgery: thymectomy may be considered in patients with myasthenia even without a tumour. [[K7 s. 1185]]' },
        { x: 418, y: 270, ad: 'Superior vena cava', metin: 'Large vein descending beside the thymic lobe on the patient’s right (anatomical landmark). For predictors of the need for ventilation after thymectomy, see the costal cartilage point. [[K7 s. 1188]]' },
        { x: 610, y: 268, ad: 'Aortic arch', metin: 'Large artery lying behind the thymus (anatomical landmark); not discussed separately in the book. [[K7 s. 1180]]' },
        { x: 486, y: 585, ad: 'Pericardium', metin: 'The inferior part of the thymus lies over the pericardium (anatomical landmark); the thymus is the organ associated with myasthenia. [[K7 s. 1180]]' },
        { x: 690, y: 470, ad: 'Phrenic nerve', metin: 'Nerve descending beside the pericardium, innervating the diaphragm (anatomical landmark). Risk of postoperative respiratory failure: disease >6 years, coexisting lung disease. [[K7 s. 1188]]' },
        { x: 300, y: 196, ad: 'Cut edge of the costal cartilage', metin: 'Predictors of the need for ventilation after thymectomy include disease duration >6 years, coexisting lung disease, peak inspiratory pressure of −20 cmH₂O, vital capacity <4 mL/kg and a pyridostigmine dose >750 mg/day. [[K7 s. 1188]]' }
      ]
    }]
  });

  VIZ.kl10a_solunum_res = el => SEKIL.cizim(el, {
    baslik: 'Anatomical components of the respiratory pump and aspiration risk',
    giris: 'Examine the risk of respiratory failure and aspiration by examining how the upper airway, oesophagus, diaphragm and right main bronchus relate anatomically. [[K7 s. 1182–1183]]',
    gorunumler: [{
      ad: 'Respiratory pump',
      resim: '../img/klinik/10a-solunum-pompasi.webp',
      en: 1024, boy: 1527, kirp: [110, 28, 820, 1220],
      noktalar: [
        { x: 500, y: 120, ad: 'Pharynx', metin: 'Bulbar and pharyngeal muscle weakness predispose to upper airway obstruction and obstructive sleep apnoea. [[K7 s. 1182–1183]]' },
        { x: 500, y: 215, ad: 'Larynx', metin: 'Laryngeal weakness impairs speech, cough and airway protection. [[K7 s. 1182]]' },
        { x: 552, y: 375, ad: 'Oesophagus', metin: 'Dysphagia and difficulty clearing secretions increase the risk of pulmonary aspiration. [[K7 s. 1182–1183]]' },
        { x: 500, y: 405, ad: 'Trachea', metin: 'Gas exchange is preserved by airway patency and, if necessary, early intubation/ventilatory support. [[K7 s. 1183]]' },
        { x: 245, y: 695, ad: 'Ribs and intercostal muscles', metin: 'Chest wall muscle weakness and reduced compliance weaken the cough and reduce vital capacity. [[K7 s. 1182–1183]]' },
        { x: 675, y: 1085, ad: 'Diaphragm', metin: 'Weakening of the main inspiratory muscle leads to hypoventilation and hypercapnic respiratory failure. [[K7 s. 1183]]' },
        { x: 265, y: 955, ad: 'Lung base', metin: 'A weak cough and shallow breathing increase the tendency to basal atelectasis and pneumonia. [[K7 s. 1178, 1183]]' },
        { x: 445, y: 690, ad: 'Right main bronchus', metin: 'Difficulty swallowing and clearing secretions may lead to pulmonary aspiration; the tendency for aspirated material to enter the right bronchus is an anatomical observation that the book does not mention. [[K7 s. 1182]]' }
      ]
    }]
  });
})();
