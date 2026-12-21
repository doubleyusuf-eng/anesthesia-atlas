(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak çizim yardımcıları ---------- */
  const P = (S, d, fill, stroke, w = 2, ek = '') =>
    `<path d="${d}" style="fill:${S.renk(fill || 'none')};stroke:${S.renk(stroke || 'none')};stroke-width:${w}${ek}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const f1 = (v) => Math.round(v * 10) / 10;
  const hex = (S, x, y, r, renk) => {
    const p = [];
    for (let k = 0; k < 6; k++) { const a = Math.PI / 6 + k * Math.PI / 3; p.push(`${f1(x + r * Math.cos(a))} ${f1(y + r * Math.sin(a))}`); }
    return P(S, 'M' + p.join('L') + 'Z', renk + '-soft', renk, 2);
  };
  const elmas = (S, x, y, r, renk) => P(S, `M${f1(x)} ${f1(y - r)}L${f1(x + r)} ${f1(y)}L${f1(x)} ${f1(y + r)}L${f1(x - r)} ${f1(y)}Z`, renk, 'paper', 1.2);
  const nokta = (S, x, y, renk, r = 4) => S.daire(x, y, r, { dolgu: renk, renk: 'paper', w: 1 });
  const lej = (S, x, y, sembol, ad) => sembol + S.t(x + 16, y + 5, ad, { c: 'k' });

  /* ---------- sinaps (presinaptik uç + yarık + postsinaptik hücre) ---------- */
  function geo(cx, hw, y0) {
    const g = { cx, hw, y0, yPre: y0 + 120, yPost: y0 + 160 };
    g.rec = [-0.55, -0.2, 0.15].map((u) => cx + u * hw);
    g.tx = cx + hw * 0.55;
    g.mx = cx + hw * 0.6; g.my = y0 + 88;
    g.ves = [ [cx - hw * 0.45, y0 + 66], [cx - hw * 0.05, y0 + 56], [cx + hw * 0.2, y0 + 84] ];
    return g;
  }
  const postY = (g, x) => { const u = (x - g.cx) / (g.hw + 10); return g.yPost + 8 * u * u; };
  function sinaps(S, g, o = {}) {
    const { cx, hw, y0, yPre, yPost } = g;
    let s = P(S, `M${cx - 26} ${y0} C${cx - 28} ${y0 + 22} ${cx - hw} ${y0 + 18} ${cx - hw} ${y0 + 66} C${cx - hw} ${yPre - 14} ${cx - hw + 28} ${yPre} ${cx - hw + 66} ${yPre} L${cx + hw - 66} ${yPre} C${cx + hw - 28} ${yPre} ${cx + hw} ${yPre - 14} ${cx + hw} ${y0 + 66} C${cx + hw} ${y0 + 18} ${cx + 28} ${y0 + 22} ${cx + 26} ${y0} Z`, 'basic-soft', 'basic', 2);
    s += P(S, `M${cx - hw - 10} ${yPost + 58} L${cx - hw - 10} ${yPost + 8} Q${cx} ${yPost - 8} ${cx + hw + 10} ${yPost + 8} L${cx + hw + 10} ${yPost + 58} Z`, 'clin-soft', 'clin', 2);
    g.ves.forEach(([x, y], k) => {
      s += S.daire(x, y, 15, { dolgu: 'paper', renk: 'basic', w: 1.6 });
      const n = o.dolu ? 5 : 3;
      for (let j = 0; j < n; j++) { const a = j * 2 * Math.PI / n + k; s += nokta(S, x + 7 * Math.cos(a), y + 7 * Math.sin(a), o.amin || 'accent', 2.6); }
    });
    if (o.mito) {
      s += `<ellipse cx="${f1(g.mx)}" cy="${f1(g.my)}" rx="27" ry="12" style="fill:${S.renk('ok-soft')};stroke:${S.renk('ok')};stroke-width:1.8"/>`;
      s += P(S, `M${f1(g.mx - 20)} ${g.my} q4 -8 8 0 t8 0 t8 0 t8 0 t8 0`, 'none', 'ok', 1.4);
      if (o.maoBlok) s += hex(S, g.mx - 13, g.my - 12, 7, 'warn') + hex(S, g.mx + 13, g.my - 12, 7, 'warn');
    }
    if (o.pompa !== false) {
      s += S.kutu(g.tx - 10, yPre - 16, 6, 22, { r: 2, dolgu: 'ok', renk: 'ok', w: 1 }) + S.kutu(g.tx + 4, yPre - 16, 6, 22, { r: 2, dolgu: 'ok', renk: 'ok', w: 1 });
      if (o.pompaBlok) s += hex(S, g.tx, yPre - 4, 7, 'warn');
    }
    g.rec.forEach((x, k) => {
      const y = postY(g, x), on = o.uyari;
      s += P(S, `M${f1(x - 9)} ${f1(y - 14)} L${f1(x - 9)} ${f1(y + 3)} L${f1(x + 9)} ${f1(y + 3)} L${f1(x + 9)} ${f1(y - 14)}`, 'none', on ? 'crit' : 'clin', on ? 4 : 3);
      if (o.recBlok && o.recBlok[k]) s += o.recBlok[k](x, y - 6);
    });
    return s;
  }
  /* yarıktaki serbest amin molekülleri */
  function yarik(S, g, n, t, renk) {
    let s = '';
    for (let i = 0; i < n; i++) {
      const x = g.cx - g.hw * 0.75 + (((i * 37) % 100) / 100) * g.hw * 1.5 + 3 * Math.sin(t * 2 + i);
      const y = g.yPre + 10 + (((i * 53) % 100) / 100) * (g.yPost - g.yPre - 24) + 2 * Math.cos(t * 1.7 + i);
      s += nokta(S, x, y, renk || 'accent', 3.4);
    }
    return s;
  }
  const salim = (g, k) => [ [g.ves[1][0], g.ves[1][1] + 14], [g.ves[1][0], g.yPre + 6], [g.rec[k], postY(g, g.rec[k]) - 12] ];
  const geriAl = (g, ic) => [ [g.rec[2] + 14, g.yPre + 24], [g.tx - 3, g.yPre + 12], [g.tx - 3, g.yPre - 22], ic || [g.tx - 3, g.yPre - 30] ];
  function gosterge(S, x, y, w, h, v, renk, ad, dikey) {
    let s = S.kutu(x, y, w, h, { r: 6, dolgu: 'chip', renk: 'line' });
    if (dikey) { const hh = Math.max(4, h * v); s += S.kutu(x, y + h - hh, w, hh, { r: 6, dolgu: renk, renk }); s += S.t(x + w / 2, y - 10, ad, { a: 'middle', c: 'b k' }); }
    else { s += S.kutu(x, y, Math.max(4, w * v), h, { r: 6, dolgu: renk, renk }); s += S.t(x, y - 9, ad, { c: 'b k' }); }
    return s;
  }

  /* ---------- 1) Antidepresanlar: sinapsta geri alım blokajı ---------- */
  const DEP = {
    normal: { ad: 'Normal sinaps', n: 4, blok: false, musk: false, dol: false, v: 0.3, renk: 'ok',
      metin: 'Sinir ucundan salınan dopamin, norepinefrin ve serotonin reseptöre bağlanır, ardından geri alım pompasıyla uca döner; tedavi depresyonun bu aminlerin eksikliğine ya da reseptör etkinliği değişikliğine bağlı olduğu varsayımına dayanır. [[K7 s. 1164]]' },
    ssri: { ad: 'SSRI', n: 9, blok: true, musk: false, dol: false, v: 0.55, renk: 'basic',
      metin: 'Fluoksetin, sertralin ve paroksetin gibi SSRI’lar serotonin geri alımını seçici bloke eder; antikolinerjik etkileri çok azdır ya da yoktur, kalp iletisini genellikle etkilemezler; başlıca yan etkileri baş ağrısı, ajitasyon ve uykusuzluktur. [[K7 s. 1165]]' },
    tca: { ad: 'TCA', n: 10, blok: true, musk: true, dol: false, v: 0.6, renk: 'warn',
      metin: 'TCA’lar katekolamin ve/veya serotonin geri alımını bloke eder; muskarinik blokaj ağız kuruluğu, bulanık görme, mide boşalmasında gecikme ve idrar retansiyonu yapar (en çok amitriptilin). Kinidin benzeri etkiler taşikardi, T değişikliği ve PR/QRS/QT uzamasıdır (en az doksepin). [[K7 s. 1165]]' },
    dol: { ad: 'TCA + dolaylı vazopresör', n: 18, blok: true, musk: true, dol: true, v: 0.95, renk: 'crit',
      metin: 'TCA alan hastada dolaylı etkili vazopresör ve sempatik uyarı abartılı yanıt verir; hipotansiyonda küçük dozlarda doğrudan etkili vazopresör seçilir. Kronik TCA kardiyak katekolaminleri tüketerek anesteziklerin kardiyak depresan etkisini kuramsal olarak artırabilir. [[K7 s. 1166]]' }
  };
  VIZ.kl09c_depresyon = (el) => SEKIL.sahne(el, {
    baslik: 'Antidepresanların sinapstaki etkisi',
    vb: [640, 290], vbDar: [360, 430], hareket: true,
    secenek: { id: 'k', ad: 'Durum', liste: Object.keys(DEP).map((d) => ({ d, ad: DEP[d].ad })) },
    ciz(S, t, p) {
      const d = DEP[p.k], dar = S.dar;
      const g = geo(dar ? 180 : 215, dar ? 148 : 170, 10);
      let s = sinaps(S, g, { pompaBlok: d.blok, dolu: d.dol });
      if (d.musk) {
        const x = g.cx + g.hw * 0.72, y = postY(g, x);
        s += P(S, `M${f1(x - 10)} ${f1(y - 12)} L${f1(x)} ${f1(y + 3)} L${f1(x + 10)} ${f1(y - 12)}`, 'none', 'warn', 3) + hex(S, x, y - 9, 6, 'warn');
        s += S.t(x, y + 26, 'M', { a: 'middle', c: 'b k', renk: 'warn' });
      }
      [0, 1, 2].forEach((k) => { s += S.akis(salim(g, k), t, { renk: 'accent', n: 2, hiz: 0.45, r: 3.4 }); });
      if (!d.blok) s += S.akis(geriAl(g), t, { renk: 'accent', n: 2, hiz: 0.35, r: 3.4 });
      s += yarik(S, g, d.n, t, 'accent');
      if (d.dol) {
        s += S.akis([ [g.cx - g.hw * 0.9, g.y0 - 4], [g.cx - g.hw * 0.62, g.y0 + 40], [g.ves[0][0], g.ves[0][1] - 18] ], t, { renk: 'crit', n: 2, hiz: 0.3, r: 5 });
        s += S.rozet(g.cx, g.yPost + 38, 'Abartılı KB yanıtı', { dolgu: 'crit-soft', renk: 'crit' });
      }
      s += S.t(g.cx, g.y0 + 33, 'Presinaptik uç', { a: 'middle', c: 'k m' });
      if (!d.dol) s += S.t(g.cx, g.yPost + 44, 'Postsinaptik hücre', { a: 'middle', c: 'k m' });
      s += S.t(g.tx, g.yPre - 24, 'Geri alım', { a: 'middle', c: 'k', renk: 'ok' });
      if (dar) {
        s += gosterge(S, 20, 262, 320, 16, d.v, d.renk, 'Yarıktaki amin (göreli)', false);
        const L = [ [24, 312, nokta(S, 32, 312, 'accent', 5), 'Monoamin'], [190, 312, hex(S, 198, 312, 7, 'warn'), 'Antidepresan'],
          [24, 348, elmas(S, 32, 348, 7, 'crit'), 'Dolaylı ajan'], [190, 348, S.kutu(194, 340, 8, 16, { r: 2, dolgu: 'ok', renk: 'ok' }), 'Geri alım'],
          [24, 384, P(S, 'M24 376 L24 390 L40 390 L40 376', 'none', 'clin', 3), 'Reseptör'], [190, 384, P(S, 'M190 378 L198 392 L206 378', 'none', 'warn', 3), 'Muskarinik (M)'] ];
        L.forEach(([x, y, sym, ad]) => { s += sym + S.t(x + 22, y + 5, ad, { c: 'k' }); });
        return s;
      }
      s += gosterge(S, 430, 50, 30, 180, d.v, d.renk, 'Yarıkta amin', true);
      const L = [ [500, 70, nokta(S, 508, 70, 'accent', 5), 'Monoamin'], [500, 104, hex(S, 508, 104, 7, 'warn'), 'Antidepresan'],
        [500, 138, elmas(S, 508, 138, 7, 'crit'), 'Dolaylı ajan'], [500, 172, S.kutu(504, 164, 8, 16, { r: 2, dolgu: 'ok', renk: 'ok' }), 'Geri alım'],
        [500, 206, P(S, 'M500 198 L500 212 L516 212 L516 198', 'none', 'clin', 3), 'Reseptör'], [500, 240, P(S, 'M500 234 L508 248 L516 234', 'none', 'warn', 3), 'Muskarinik'] ];
      L.forEach(([x, y, sym, ad]) => { s += sym + S.t(x + 24, y + 5, ad, { c: 'k' }); });
      return s;
    },
    metin: (p) => DEP[p.k].metin
  });

  /* ---------- 2) MAO inhibitörleri: mitokondride yıkım, tiramin, süksinilkolin, serotonin sendromu ---------- */
  const maoGeo = (S) => geo(S.dar ? 180 : 215, S.dar ? 148 : 170, 10);
  const pacman = (S, x, y, r, t, renk) => {
    const a = 0.25 + 0.35 * Math.abs(Math.sin(t * 4));
    return P(S, `M${f1(x)} ${f1(y)} L${f1(x - r * Math.cos(a))} ${f1(y - r * Math.sin(a))} A${r} ${r} 0 1 1 ${f1(x - r * Math.cos(a))} ${f1(y + r * Math.sin(a))} Z`, renk + '-soft', renk, 2);
  };
  function damar(S, x1, x2, y, h) {
    return P(S, `M${x1} ${y} C${x1 + (x2 - x1) * 0.3} ${y - 8} ${x1 + (x2 - x1) * 0.7} ${y + 8} ${x2} ${y} L${x2} ${y + h} C${x1 + (x2 - x1) * 0.7} ${y + h + 8} ${x1 + (x2 - x1) * 0.3} ${y + h - 8} ${x1} ${y + h} Z`, 'crit-soft', 'crit', 2);
  }
  function suxAkim(S, x1, x2, y, t, enzimX, kesilen) {
    let s = '';
    const L = x2 - x1 - 30;
    for (let k = 0; k < 7; k++) {
      const x = x1 + 15 + ((t * 34 + k * L / 7) % L), yy = y + 4 * Math.sin(k * 1.7);
      if (x > enzimX && (kesilen || k % 2 === 0)) {
        s += nokta(S, x - 6, yy - 3, 'warn', 4.5) + nokta(S, x + 7, yy + 4, 'warn', 4.5);
      } else {
        s += S.cizgi([ [x - 7, yy], [x + 7, yy] ], { renk: 'warn', w: 2.5 }) + nokta(S, x - 7, yy, 'warn', 5) + nokta(S, x + 7, yy, 'warn', 5);
      }
    }
    return s;
  }
  function maoYan(S, g, v, renk, ad, ekler) {
    let s = '';
    const x = S.dar ? 180 : 520;
    s += gosterge(S, x - (S.dar ? 150 : 94), S.dar ? 264 : 52, S.dar ? 300 : 188, 16, v, renk, ad, false);
    ekler.forEach(([etiket, ton], k) => {
      s += S.t(x, (S.dar ? 316 : 106) + k * 34, etiket, { a: 'middle', c: 'k', renk: ton });
    });
    return s;
  }
  const MAOI_ADIM = [
    {
      ad: 'MAO yıkımı',
      metin: 'MAO doğal aminleri oksidatif deaminasyonla yıkar. MAO-A serotonin, dopamin ve norepinefrin için, MAO-B dopamin ve feniletilamin için seçicidir; seçici MAO-B inhibitörleri Parkinson hastalığında yararlıdır. [[K7 s. 1166]]',
      ciz(S, t) {
        const g = maoGeo(S);
        let s = sinaps(S, g, { mito: true });
        s += S.akis(salim(g, 1), t, { renk: 'accent', n: 2, hiz: 0.45, r: 3.4 });
        s += S.akis(geriAl(g, [g.mx, g.my]), t, { renk: 'accent', n: 3, hiz: 0.35, r: 3.4 });
        s += yarik(S, g, 4, t, 'accent');
        s += S.t(g.mx, g.my - 20, 'MAO', { a: 'middle', c: 'b k', renk: 'ok' });
        return s + maoYan(S, g, 0.3, 'ok', 'Yarıkta amin', [ ['MAO-A: 5-HT · DA · NE', 'basic'], ['MAO-B: DA · feniletilamin', 'clin'] ]);
      }
    },
    {
      ad: 'MAOI blokajı',
      metin: 'Fenelzin, izokarboksazid ve tranilsipromin seçici olmayan ajanlardır; geri dönüşümlü MAO-A inhibitörleri de geliştirilmiştir. Blokajda aminler birikir; yan etkiler ortostatik hipotansiyon, ajitasyon, tremor, nöbet, kas spazmı, idrar retansiyonu, parestezi ve sarılıktır. [[K7 s. 1166–1167]]',
      ciz(S, t) {
        const g = maoGeo(S);
        let s = sinaps(S, g, { mito: true, maoBlok: true, dolu: true });
        s += S.akis(salim(g, 0), t, { renk: 'accent', n: 2, hiz: 0.45, r: 3.4 }) + S.akis(salim(g, 2), t, { renk: 'accent', n: 2, hiz: 0.45, r: 3.4 });
        s += yarik(S, g, 9, t, 'accent');
        for (let i = 0; i < 6; i++) s += nokta(S, g.cx + g.hw * (0.25 + 0.08 * i), g.y0 + 108 - 5 * (i % 2), 'accent', 3.2);
        s += S.t(g.mx, g.my - 24, 'MAO ✕', { a: 'middle', c: 'b k', renk: 'warn' });
        return s + maoYan(S, g, 0.6, 'warn', 'Yarıkta amin', [ ['Fenelzin · izokarboksazid', 'warn'], ['Tranilsipromin', 'warn'] ]);
      }
    },
    {
      ad: 'Tiramin krizi',
      metin: 'En ciddi sonuç peynir ve kırmızı şarap gibi tiraminli gıdaları izleyen hipertansif krizdir. Vazopresörlere ve sempatik uyarıya abartılı yanıt beklenir; vazopresör gerekirse küçük dozlarda doğrudan etkili ajan kullanılır. [[K7 s. 1166–1167]]',
      ciz(S, t) {
        const g = maoGeo(S);
        let s = sinaps(S, g, { mito: true, maoBlok: true, dolu: true });
        s += S.akis([ [g.tx + 3, g.yPre + 40], [g.tx + 3, g.yPre - 24], [g.ves[2][0] + 10, g.ves[2][1] + 10] ], t, { renk: 'crit', n: 3, hiz: 0.4, r: 4.5 });
        [0, 1, 2].forEach((k) => { s += S.akis(salim(g, k), t, { renk: 'accent', n: 3, hiz: 0.6, r: 3.4 }); });
        s += yarik(S, g, 18, t, 'accent');
        s += S.rozet(g.cx, g.yPost + 38, 'Hipertansif kriz', { dolgu: 'crit-soft', renk: 'crit' });
        return s + maoYan(S, g, 0.95, 'crit', 'Kan basıncı', [ ['Tiraminli gıda', 'crit'], ['Küçük doz doğrudan ajan', 'ok'] ]);
      }
    },
    {
      ad: 'Süksinilkolin · meperidin',
      metin: 'Fenelzin plazma kolinesteraz etkinliğini azaltarak süksinilkolinin etkisini uzatabilir. Opioidlere seyrek ama ciddi tepkiler bildirildiğinden opioidler dikkatle verilir; meperidin hipertermi, nöbet ve komaya yol açabileceği için MAOI alan hastaya verilmez. [[K7 s. 1167]]',
      ciz(S, t) {
        const W = S.w, x1 = 16, x2 = W - 16, dar = S.dar;
        const y1 = dar ? 46 : 40, y2 = dar ? 176 : 146, h = 48;
        let s = S.t(x1, y1 - 14, 'Normal plazma kolinesteraz', { c: 'b k' });
        s += damar(S, x1, x2, y1, h);
        const e1 = [0.3, 0.5, 0.7].map((u) => x1 + (x2 - x1) * u);
        s += suxAkim(S, x1, x2, y1 + h / 2, t, e1[0], true);
        e1.forEach((x) => { s += pacman(S, x, y1 + h / 2, 12, t, 'ok'); });
        s += S.t(x1, y2 - 14, dar ? 'Fenelzin: kolinesteraz ↓' : 'Fenelzin: kolinesteraz etkinliği ↓ → süksinilkolin uzar', { c: 'b k', renk: 'warn' });
        s += damar(S, x1, x2, y2, h);
        const e2 = x1 + (x2 - x1) * 0.62;
        s += suxAkim(S, x1, x2, y2 + h / 2, t, e2, false);
        s += pacman(S, e2, y2 + h / 2, 12, t * 0.5, 'ok');
        if (dar) {
          s += S.t(x1, y2 + h + 26, 'Süksinilkolin uzar', { c: 'k', renk: 'warn' });
          s += S.rozet(W / 2, 318, 'Meperidin VERİLMEZ', { w: 202, dolgu: 'crit-soft', renk: 'crit' });
          s += S.t(W / 2, 350, 'Hipertermi · nöbet · koma', { a: 'middle', c: 'k', renk: 'crit' });
          s += lej(S, 24, 386, S.cizgi([ [18, 386], [32, 386] ], { renk: 'warn', w: 2.5 }) + nokta(S, 18, 386, 'warn', 5) + nokta(S, 32, 386, 'warn', 5), 'Süksinilkolin');
          s += lej(S, 200, 386, pacman(S, 206, 386, 9, 0, 'ok'), 'Enzim');
          return s;
        }
        s += S.rozet(W / 2, 236, 'Meperidin VERİLMEZ: hipertermi · nöbet · koma', { dolgu: 'crit-soft', renk: 'crit' });
        s += lej(S, 40, 272, S.cizgi([ [34, 272], [48, 272] ], { renk: 'warn', w: 2.5 }) + nokta(S, 34, 272, 'warn', 5) + nokta(S, 48, 272, 'warn', 5), 'Süksinilkolin (sağlam)');
        s += lej(S, 260, 272, nokta(S, 254, 268, 'warn', 4.5) + nokta(S, 266, 276, 'warn', 4.5), 'Yıkılmış');
        s += lej(S, 420, 272, pacman(S, 426, 272, 9, 0, 'ok'), 'Plazma kolinesteraz');
        return s;
      }
    },
    {
      ad: 'Serotonin sendromu',
      metin: 'Sarı kantaron, MAO inhibitörü veya meperidin alanlarda serotonin sendromu riski artar: ajitasyon, hipertansiyon, hipertermi, tremor, asidoz ve otonom instabilite. Tedavi destekleyici bakım ve siproheptadin gibi bir 5-HT antagonistidir. [[K7 s. 1167]]',
      ciz(S, t) {
        const g = maoGeo(S), ant = (t % 8) > 4;
        const kare = (x, y) => S.kutu(x - 6, y - 6, 12, 12, { r: 2, dolgu: 'ok', renk: 'paper', w: 1 });
        let s = sinaps(S, g, { mito: true, maoBlok: true, dolu: true, uyari: !ant, amin: 'basic', recBlok: ant ? [kare, kare, kare] : null });
        [0, 1, 2].forEach((k) => { s += S.akis(salim(g, k), t, { renk: 'basic', n: 3, hiz: 0.6, r: 3.4 }); });
        s += yarik(S, g, 20, t, 'basic');
        s += S.rozet(g.cx, g.yPost + 38, ant ? '5-HT antagonisti reseptörde' : 'Aşırı 5-HT uyarısı', { w: ant ? 256 : 180, dolgu: ant ? 'ok-soft' : 'crit-soft', renk: ant ? 'ok' : 'crit' });
        return s + maoYan(S, g, ant ? 0.55 : 1, ant ? 'ok' : 'crit', 'Yarıkta 5-HT', [ ['MAOI', 'warn'], ['Sarı kantaron', 'warn'], ['Meperidin', 'warn'], ['Siproheptadin', 'ok'] ]);
      }
    }
  ];
  VIZ.kl09c_maoi = (el) => SEKIL.adim(el, {
    baslik: 'MAO inhibitörleri: sinaps, tiramin ve etkileşimler',
    vb: [640, 290], vbDar: [360, 450], oto: false, hareket: true,
    adimlar: MAOI_ADIM
  });

  /* ---------- 3) Lityum: nefronda Na⁺ ile birlikte geri emilim ve kan düzeyi ---------- */
  const TUBUL = [ [84, 70], [100, 58], [118, 82], [136, 58], [154, 82], [172, 60], [190, 72], [200, 86], [200, 228], [210, 246], [226, 246], [236, 232], [236, 96], [250, 76], [268, 96], [286, 76], [304, 92], [320, 80], [330, 88], [330, 262] ];
  const LIT_BOLGE = [
    { renk: 'ok', bulgu: ['Geri dönüşümlü T dalgası', 'değişikliği · hafif lökositoz'],
      metin: 'İstenen aralık 0,8–1,0 mEq/L’dir: geri dönüşümlü T dalgası değişiklikleri, hafif lökositoz ve seyrek olarak hipotiroidizm ya da vazopressine dirençli diabetes insipidus benzeri tablo görülebilir. MAK ve bazı NMB’ler üzerindeki etkisi pratikte küçüktür. [[K7 s. 1167–1168]]' },
    { renk: 'warn', bulgu: ['Konfüzyon · sedasyon · güçsüzlük', 'tremor · peltek konuşma'],
      metin: 'Toksik düzeyde konfüzyon, sedasyon, kas güçsüzlüğü, tremor ve peltek konuşma çıkar. Kıvrım ya da tiyazid diüretiğine bağlı Na⁺ kaybı böbrekten lityum atılımını azaltır. [[K7 s. 1167–1168]]' },
    { renk: 'crit', bulgu: ['QRS genişlemesi · AV blok', 'hipotansiyon · nöbet'],
      metin: 'Daha yüksek düzeylerde QRS genişlemesi, AV blok, hipotansiyon ve nöbetler gelişir. Düzey perioperatif ölçülür; sıvı kısıtlaması ve aşırı diürezden kaçınılır, lityum dilüsyonlu kalp debisi ölçümü kontrendikedir. [[K7 s. 1167–1168]]' }
  ];
  const litPos = (p) => 0.12 + (p.na / 10) * 0.82;
  const litBolge = (p) => { const u = litPos(p); return u < 1 / 3 ? 0 : u < 2 / 3 ? 1 : 2; };
  VIZ.kl09c_lityum = (el) => SEKIL.sahne(el, {
    baslik: 'Nefronda lityum geri emilimi ve kan düzeyi',
    vb: [640, 316], vbDar: [360, 472], hareket: true,
    param: [{ id: 'na', ad: 'Na⁺ kaybı / diürez (göreli)', min: 0, max: 10, adim: 1, deger: 0 }],
    ciz(S, t, p) {
      const na = p.na / 10, dar = S.dar;
      /* peritübüler kapiller */
      const kap = [ [56, 26], [110, 22], [160, 28], [212, 24], [250, 30] ];
      let s = S.cizgi(kap, { renk: 'crit', w: 14 }) + S.cizgi(kap, { renk: 'crit-soft', w: 9 });
      s += S.akis(kap, t, { renk: 'crit', n: 4, hiz: 0.25, r: 3 });
      /* glomerül ve Bowman kapsülü */
      s += P(S, 'M43 50 C64 34 82 51 85 66 L90 74 C77 102 39 103 35 73 Q34 62 40 56', 'basic-soft', 'basic');
      s += P(S, 'M56 27 Q26 21 30 42 L46 60 M19 46 L44 65', 'none', 'crit', 5);
      s += P(S, 'M46 60 C65 37 87 78 60 82 S46 50 65 62 S48 93 44 65 M46 60 C36 77 73 83 72 67 S45 51 52 73 Q60 89 70 73', 'none', 'crit', 2.5);
      // Yuvarlatılmış tübül lümeni ve aynı hat boyunca ilerleyen filtrat.
      const tubulAkis = [TUBUL[0]];
      TUBUL.slice(1, -1).forEach(([x, y], i) => {
        const [ax, ay] = tubulAkis[tubulAkis.length - 1], [nx, ny] = TUBUL[i + 2];
        for (let j = 1; j <= 6; j++) {
          const u = j / 6, v = 1 - u;
          tubulAkis.push([v*v*ax + 2*u*v*x + u*u*(x+nx)/2, v*v*ay + 2*u*v*y + u*u*(y+ny)/2]);
        }
      });
      tubulAkis.push(TUBUL[TUBUL.length - 1]);
      const yol = 'M' + tubulAkis.map(([x, y]) => f1(x) + ' ' + f1(y)).join('L');
      s += P(S, yol, 'none', 'basic', 15) + P(S, yol, 'none', 'basic-soft', 10);
      const atilan = Math.max(1, Math.round(7 - na * 5));
      s += S.akis(tubulAkis, t, { renk: 'accent', n: atilan, hiz: 0.12, r: 3.6 });
      /* proksimalde Na⁺ ile birlikte Li⁺ geri emilimi */
      const ng = 2 + Math.round(na * 4);
      for (let k = 0; k < ng; k++) {
        const x = 100 + k * (92 / Math.max(1, ng - 1));
        s += S.ok([ [x, 56], [x, 36] ], { renk: 'warn', w: 1.6 });
        s += S.akis([ [x + 5, 58], [x + 5, 30] ], t + k * 0.3, { renk: 'accent', n: 1, hiz: 0.5, r: 3 });
      }
      /* diüretik etki yerleri */
      if (na > 0) {
        s += `<g style="opacity:${f1(0.35 + na * 0.65)}">${hex(S, 236, 170, 8, 'warn')}${hex(S, 286, 108, 8, 'warn')}</g>`;
        s += S.t(250, 174, 'Kıvrım', { c: 'k', renk: 'warn' }) + S.t(286, 132, 'Tiyazid', { a: 'middle', c: 'k', renk: 'warn' });
      }
      /* idrar */
      s += P(S, 'M330 268 C322 282 324 292 330 294 C336 292 338 282 330 268 Z', 'accent-soft', 'accent', 1.6);
      s += S.t(dar ? 320 : 344, dar ? 284 : 288, dar ? 'İdrar Li⁺' : 'İdrarla Li⁺ atılımı', { a: dar ? 'end' : 'start', c: 'k' });
      s += S.t(60, 112, 'Glomerül', { a: 'middle', c: 'k m' });
      s += S.t(96, 12, dar ? 'Kan' : 'Kana geri emilim', { c: 'k', renk: 'crit' });
      s += S.t(135, 136, 'Proksimal tübül', { a: 'middle', c: 'k m' });
      s = '<g transform="translate(0,14)">' + s + '</g>';
      /* kan lityum düzeyi göstergesi */
      const gx = dar ? 20 : 392, gy = dar ? 344 : 150, gw = dar ? 320 : 230, zw = gw / 3, b = litBolge(p), u = litPos(p);
      s += S.t(gx, gy - 40, 'Kan lityum düzeyi', { c: 'b' });
      const ad = [ ['0,8–1,0', 'mEq/L'], ['Toksik'], ['Daha', 'yüksek'] ], rk = ['ok', 'warn', 'crit'];
      rk.forEach((r, k) => {
        s += S.kutu(gx + k * zw + 1, gy, zw - 2, 22, { r: 5, dolgu: k === b ? r : r + '-soft', renk: r, w: k === b ? 2.4 : 1.2 });
        s += S.t(gx + k * zw + zw / 2, gy + 42, ad[k], { a: 'middle', c: k === b ? 'b k' : 'k', renk: k === b ? r : 'muted', lh: 15 });
      });
      const px = gx + u * gw;
      s += P(S, `M${f1(px)} ${gy - 4} l-8 -14 h16 Z`, 'ink', 'paper', 1);
      s += S.t(gx, gy + 90, LIT_BOLGE[b].bulgu, { c: 'b k', renk: LIT_BOLGE[b].renk, lh: 18 });
      return s;
    },
    metin: (p) => LIT_BOLGE[litBolge(p)].metin
  });

  /* ---------- 4) Antipsikotikler: EKG değişiklikleri ve torsades ---------- */
  function vuru(x0, s, by, o) {
    const pts = [], q = x0 + o.pr * s, jt = q + 90 * s, tb = q + (o.qt - 180) * s, te = q + o.qt * s;
    for (let x = x0; x <= x0 + 80 * s; x += 2) pts.push([x, by - 8 * Math.sin(Math.PI * (x - x0) / (80 * s))]);
    pts.push([q, by], [q + 15 * s, by + 6], [q + 40 * s, by - 55], [q + 65 * s, by + 14], [jt, by + o.st]);
    pts.push([tb, by + o.st]);
    for (let x = tb; x <= te; x += 2) { const u = (x - tb) / (te - tb); pts.push([x, by + o.st * (1 - u) - o.ta * Math.sin(Math.PI * u)]); }
    pts.push([x0 + o.rr * s, by]);
    return { pts, q, te };
  }
  const EKG = {
    normal: { ad: 'Normal iz', pr: 160, qt: 380, ta: 16, st: 0, rr: 900,
      metin: 'Karşılaştırma için normal iz: PR ve QT aralıkları kısa, T dalgası belirgindir. Antipsikotikler perioperatif dönemde sürdürülür. [[K7 s. 1168]]' },
    ap: { ad: 'Antipsikotik etkisi', pr: 230, qt: 540, ta: 5, st: 6, rr: 900,
      metin: 'Antipsikotikler T dalgası düzleşmesi, ST depresyonu ve PR ile QT uzamasına yol açabilir; hafif α-blokaj ve antikolinerjik etki, bazı hastalarda azalmış anestezik gereksinimi ve hipotansiyon görülür. [[K7 s. 1168]]' },
    tdp: { ad: 'Torsades riski', pr: 230, qt: 540, ta: 5, st: 6, rr: 780, tdp: true,
      metin: 'PR ve QT uzaması torsades de pointes riskini artırabilir. İlaçlar perioperatif sürdürülürken EKG izlenir. [[K7 s. 1168]]' }
  };
  VIZ.kl09c_antipsikotik = (el) => SEKIL.sahne(el, {
    baslik: 'Antipsikotiklerde EKG değişiklikleri',
    vb: [640, 260], vbDar: [360, 280], hareket: true,
    secenek: { id: 's', ad: 'İz', liste: Object.keys(EKG).map((d) => ({ d, ad: EKG[d].ad })) },
    ciz(S, t, p) {
      const e = EKG[p.s], W = S.w, dar = S.dar, by = 120, x0 = 14, x1 = W - 14;
      let s = '';
      for (let x = x0; x <= x1; x += 20) s += S.cizgi([ [x, 20], [x, 220] ], { renk: 'crit-soft', w: 1 });
      for (let y = 20; y <= 220; y += 20) s += S.cizgi([ [x0, y], [x1, y] ], { renk: 'crit-soft', w: 1 });
      const sc = dar ? 0.3 : 0.32;
      const v = vuru(x0 + 10, sc, by, e);
      let pts = v.pts.slice();
      if (e.tdp) {
        const xs = pts[pts.length - 1][0];
        for (let x = xs; x <= x1; x += 1.5) { const u = x - xs, A = 18 + 30 * Math.abs(Math.sin(Math.PI * u / (dar ? 130 : 200))); pts.push([x, by - 10 - A * Math.sin(2 * Math.PI * u / 16)]); }
      } else {
        let xs = pts[pts.length - 1][0];
        while (xs + e.rr * sc <= x1 + 1) { const w2 = vuru(xs, sc, by, e); pts = pts.concat(w2.pts); xs = w2.pts[w2.pts.length - 1][0]; }
        pts.push([x1, by]);
      }
      s += S.cizgi(pts, { renk: 'ink', w: 2.2 });
      const kz = Math.min(0.999, (t * 0.25) % 1), c = S.boyunca(pts, kz);
      s += S.daire(c[0], c[1], 5, { dolgu: 'accent', renk: 'paper', w: 1.5 });
      const ac = e.qt > 400 ? 'crit' : 'basic';
      s += S.ok([ [x0 + 10, 186], [v.q, 186] ], { renk: ac, cift: true, w: 2 }) + S.t((x0 + 10 + v.q) / 2, 180, e.qt > 400 ? 'PR ↑' : 'PR', { a: 'middle', c: 'b k', renk: ac });
      s += S.ok([ [v.q, 210], [v.te, 210] ], { renk: ac, cift: true, w: 2 }) + S.t((v.q + v.te) / 2, 204, e.qt > 400 ? 'QT ↑' : 'QT', { a: 'middle', c: 'b k', renk: ac });
      if (e.st) {
        s += S.t(v.te - 30, by - 34, 'T düz', { a: 'middle', c: 'k', renk: 'crit' });
        s += S.t(v.q + 110 * sc, by + 30, 'ST ↓', { a: 'middle', c: 'k', renk: 'crit' });
      }
      if (e.tdp) s += S.rozet(dar ? W * 0.68 : W * 0.7, 40, 'Torsades de pointes', { dolgu: 'crit-soft', renk: 'crit' });
      return s;
    },
    metin: (p) => EKG[p.s].metin
  });

  /* ---------- 5) NMS: D2 blokajından ısı, kas ve böbreğe ---------- */
  function termometre(S, x, y, h, v, renk) {
    let s = S.kutu(x - 8, y, 16, h, { r: 8, dolgu: 'paper', renk: 'line', w: 1.8 });
    s += S.daire(x, y + h + 8, 15, { dolgu: renk, renk: 'line', w: 1.8 });
    const hh = (h - 8) * v;
    s += S.kutu(x - 4, y + h - hh, 8, hh + 6, { r: 4, dolgu: renk, renk });
    for (let k = 1; k < 5; k++) s += S.cizgi([ [x + 8, y + k * h / 5], [x + 14, y + k * h / 5] ], { renk: 'muted', w: 1.2 });
    return s;
  }
  // Aynı lif demetini iki durumda da aynı merkezde göster.
  function kasDemeti(S, u) {
    const renk = u > 0.45 ? 'crit' : 'clin';
    let s = P(S, 'M-118 -6 Q-90 -5 -55 -21 L55 -21 Q90 -5 118 -6 V6 Q90 5 55 21 H-55 Q-90 5 -118 6Z', 'chip', 'muted', 1.3);
    s += `<g transform="scale(${1 - 0.26 * u} ${1 + 0.45 * u})">`;
    s += P(S, 'M-102 0 Q0 -65 102 0 Q0 65 -102 0Z', renk + '-soft', renk);
    for (let i = -4; i <= 4; i++) {
      s += P(S, `M-98 0 Q0 ${i * 14} 98 0`, 'none', renk, i % 2 ? 1 : 1.8, ';opacity:.75');
    }
    for (let x = -84; x <= 84; x += 12) {
      const h = 30 * (1 - (x / 100) ** 2);
      s += P(S, `M${x} ${-h} q${x / 10} ${h} 0 ${2 * h}`, 'none', renk, 3, ';opacity:.32');
    }
    return s + '</g>';
  }

  VIZ.kl09c_nms = (el) => SEKIL.sahne(el, {
    baslik: 'Dopamin blokajı, termoregülasyon ve kas rijiditesi',
    vb: [640, 320], vbDar: [360, 570], hareket: true, sure: 6,
    secenek: { id: 'durum', ad: 'Sinaptik iletim', liste: [
      { d: 'nms', ad: 'NMS · dopamin blokajı' }, { d: 'acik', ad: 'Blokaj yok' }
    ] },
    ciz(S, t, p) {
      const blok = p.durum === 'nms', cx = S.dar ? 180 : 148;
      const g = geo(cx, 128, 36);
      const orta = { a: 'middle', c: 'b k' };
      let s = S.t(cx, 21, 'Bazal gangliyonlar ve hipotalamus', orta);
      s += sinaps(S, g, { pompa: false });
      g.rec.forEach((x, k) => {
        const y = postY(g, x) - 6;
        const u = (t / 2 + k / 3) % 1;
        // Blokajda dopamin reseptör cebine giremeden yana sapar.
        if (blok) s += hex(S, x, y, 8, 'warn');
        const v = Math.min(1, u / .65);
        const sapma = blok ? Math.max(0, u - .5) * 61 : 0;
        s += nokta(S, x + sapma, S.lerp(g.yPre, blok ? y - 16 : y, v) - sapma * .42, 'accent', 5);
      });
      s += S.t(cx, 235, blok ? 'Dopamin bağlanamaz' : 'Dopamin bağlanır', { ...orta, renk: blok ? 'warn' : 'clin' });
      s += lej(S, cx - 108, 278, nokta(S, cx - 108, 278, 'accent', 5), 'Dopamin');
      if (blok) s += lej(S, cx + 5, 278, hex(S, cx + 5, 278, 8, 'warn'), 'Antipsikotik');
      s += S.dar ? '<g transform="translate(12 304)">' : '<g transform="translate(294 28)">';
      const u = blok ? .6 + .4 * Math.min(t / 2, 1) : 0;
      const renk = blok ? 'crit' : 'clin';
      s += termometre(S, 22, 24, 168, .32 + .6 * u, renk);
      s += S.t(22, 239, 'Isı', orta);
      s += S.t(192, 28, blok ? 'Hipertermi' : 'Isı dengesi', { ...orta, renk });
      if (blok) {
        for (let x = 144; x <= 240; x += 24) {
          const y = 82 - 9 * Math.sin(t * Math.PI + x);
          s += P(S, `M${x} ${y} q-9 -8 0 -16 t0 -16`, 'none', renk, 2.5);
        }
      }
      s += '<g transform="translate(192 149)">' + kasDemeti(S, u) + '</g>';
      s += S.t(192, 223, blok ? 'Kas rijiditesi' : 'Gevşek kas', { ...orta, renk });
      if (blok) s += S.t(192, 246, 'Rabdomiyoliz · CK sıklıkla ↑', { a: 'middle', c: 'k' });
      return s + '</g>';
    },
    metin: p => p.durum === 'nms'
      ? 'NMS’de dopamin blokajıyla ısı düzenlemesi bozulur. Hipertermi ve kas rijiditesine bilinç değişikliği ve otonom instabilite eşlik edebilir. [[K7 s. 1169]]'
      : 'Blokaj olmadığında dopamin reseptöre bağlanabilir. NMS ile karşılaştırmak için kasın biçimine ve termometreye bakın. [[K7 s. 1169]]'
  });

  /* ---------- 6) Madde kullanımı: anestezik gereksinimi (Tablo 28–4) ---------- */
  const MADDE = [ ['Opioidler', -1, 1], ['Barbitüratlar', -1, 1], ['Alkol', -1, 1], ['Esrar', -1, 0], ['Benzodiazepinler', -1, 1], ['Amfetaminler', 1, -1, true], ['Kokain', 1, 0, true], ['Fensiklidin', -1, null] ];
  const MAD_METIN = {
    iki: 'Aynı madde akut ve kronik maruziyette ters yönde etki edebilir: akutta çoğu madde anestezik gereksinimini azaltır, kronikte çoğu artırır. Esrar ve kokainin kronik etkisi yoktur, fensiklidininki bilinmez. [[K7 s. 1170]]',
    akut: 'Akut maruziyette çoğu madde gereksinimi azaltır; amfetamin ve kokain belirgin sempatik uyarıyla artırır. Akut intoksikasyon ya da yoksunlukta elektif işlem ertelenir; akut kokain hipertansiyon ve aritmi yapabilir. [[K7 s. 1169–1171]]',
    kronik: 'Kronik kullanımda opioid, barbitürat, alkol ve benzodiazepinde gereksinim artar, amfetaminde azalır. Tolerans öngörülemez olduğundan derinliği kolay ayarlanan volatil teknik ve farkındalık izlemi düşünülür; kronik kokain hipotansiyon yapabilir. [[K7 s. 1170–1171]]'
  };
  VIZ.kl09c_madde = (el) => SEKIL.sahne(el, {
    baslik: 'Akut ve kronik madde kullanımında anestezik gereksinimi',
    vb: [640, 340], vbDar: [360, 400], hareket: true, sure: 2, dongu: false,
    secenek: { id: 'm', ad: 'Maruziyet', liste: [{ d: 'iki', ad: 'İkisi birlikte' }, { d: 'akut', ad: 'Akut' }, { d: 'kronik', ad: 'Kronik' }] },
    ciz(S, t, p) {
      const dar = S.dar, W = S.w, lx = dar ? 8 : 20, x0 = dar ? 132 : 210, x1 = W - (dar ? 14 : 30), cx = (x0 + x1) / 2, sx = (x1 - x0) / 2 * 0.78;
      const top = 54, rh = (S.h - top - 40) / MADDE.length, u = Math.min(1, t / 1.2);
      let s = S.kutu(x0, top - 8, cx - x0, S.h - top - 26, { r: 8, dolgu: 'basic-soft', renk: 'basic-soft', w: 1 });
      s += S.kutu(cx, top - 8, x1 - cx, S.h - top - 26, { r: 8, dolgu: 'warn-soft', renk: 'warn-soft', w: 1 });
      s += S.t(x0 + 8, top - 18, dar ? '↓ azalır' : '↓ Gereksinim azalır', { c: 'b k', renk: 'basic' });
      s += S.t(x1 - 8, top - 18, dar ? 'artar ↑' : 'Gereksinim artar ↑', { a: 'end', c: 'b k', renk: 'warn' });
      s += S.cizgi([ [cx, top - 8], [cx, S.h - 34] ], { renk: 'muted', w: 1.5, kesik: true });
      if (!dar) s += S.t(cx, S.h - 16, '0 = değişmez', { a: 'middle', c: 'k m' });
      MADDE.forEach(([ad, ak, kr, sem], k) => {
        const y = top + rh * (k + 0.5);
        s += S.t(lx, y + 5, dar ? ad.replace('Benzodiazepinler', 'Benzodiazepin') : ad, { c: 'k' });
        s += S.cizgi([ [x0 + 6, y], [x1 - 6, y] ], { renk: 'line', w: 1 });
        if (p.m !== 'kronik') {
          const x = cx + ak * sx * u;
          s += S.cizgi([ [cx, y - 4], [x, y - 4] ], { renk: 'clin', w: 3 }) + S.daire(x, y - 4, 7, { dolgu: 'clin', renk: 'paper', w: 1.5 });
          if (sem) s += S.t(x + 12, y, '*', { c: 'b', renk: 'crit' });
        }
        if (p.m !== 'akut') {
          if (kr == null) {
            s += S.t(cx + 10, y + 13, 'Bilinmiyor', { c: 'k', renk: 'basic' });
            return;
          }
          const x = cx + (kr || 0) * sx * u;
          s += S.cizgi([ [cx, y + 5], [x, y + 5] ], { renk: 'basic', w: 3, kesik: true }) + S.daire(x, y + 5, 6, { dolgu: 'paper', renk: 'basic', w: 2.4 });
        }
      });
      const ly = S.h - 16;
      s += S.daire(lx + 6, ly - 4, 6, { dolgu: 'clin', renk: 'paper' }) + S.t(lx + 16, ly, 'Akut', { c: 'k' });
      s += S.daire(lx + 66, ly - 4, 6, { dolgu: 'paper', renk: 'basic', w: 2.4 }) + S.t(lx + 76, ly, 'Kronik', { c: 'k' });
      s += S.t(x1, ly, dar ? '* sempatik' : '* sempatik uyarı', { a: 'end', c: 'k', renk: 'crit' });
      return s;
    },
    metin: (p) => MAD_METIN[p.m]
  });

  /* ---------- 7) EKT: iki fazlı otonom yanıt (kalp hızı–zaman) ---------- */
  const EKT_KH = {
    yok: { ad: 'Müdahale yok', br: 55, ta: 86,
      metin: 'Uyarıdan sonra önce parasempatik deşarj: bradikardi (<30 atım/dk, kimi zaman geçici asistoli) ve sekresyon artışı. Ardından tipik olarak birkaç dakika süren hipertansiyon ve taşikardi; aritmi, T dalgası değişikliği, SKA, KİB, intragastrik ve göz içi basınç geçici artar. [[K7 s. 1172]]' },
    gli: { ad: 'Glikopirolat', br: 20, ta: 86,
      metin: 'Glikopirolat premedikasyonu nöbete eşlik eden bol sekresyonu önler ve bradikardiyi hafifletir; abartılı parasempatik etki atropinle tedavi edilir. [[K7 s. 1173]]' },
    sem: { ad: 'NTG · nifedipin · α/β-bloker', br: 55, ta: 40,
      metin: 'Kardiyovasküler rezervi sınırlı hastada nitrogliserin, nifedipin ve α/β-blokerler sempatik bulguları kontrol eder; yüksek doz β-bloker (esmolol 200 mg) ise nöbet süresini kısaltabilir. [[K7 s. 1173–1174]]' }
  };
  const khEgri = (x, o) => {
    if (x < 20) return 80;
    const u = x - 40;
    return 80 - o.br * Math.exp(-(((x - 32) / 7) ** 2)) + (u > 0 ? o.ta * (1 - Math.exp(-u / 15)) * Math.exp(-u / 140) : 0);
  };
  VIZ.kl09c_ekt_faz = (el) => SEKIL.grafik(el, {
    baslik: 'EKT nöbetinde kalp hızının iki fazlı seyri',
    vb: [640, 320], vbDar: [380, 360],
    x: { min: 0, max: 300, ad: 'Zaman (şematik)', adimlar: [] },
    y: { min: 0, max: 160, ad: 'Kalp hızı (atım/dk)', adimlar: [30] },
    secenek: { id: 'o', ad: 'Müdahale', liste: Object.keys(EKT_KH).map((d) => ({ d, ad: EKT_KH[d].ad })) },
    egriler: [
      { f: (x) => khEgri(x, EKT_KH.yok), renk: 'muted', kesik: true, w: 2, goster: (p) => p.o !== 'yok' },
      { f: (x, p) => khEgri(x, EKT_KH[p.o]), renk: 'crit', w: 3 }
    ],
    yatay: () => [{ y: 30, ad: '30/dk', renk: 'basic' }],
    dikey: () => [{ x: 20, ad: 'Uyarı', renk: 'accent' }],
    ek: (S, p, X, Y) => {
      return S.t(X(68), Y(52), 'Parasempatik', { c: 'b k', renk: 'basic' }) +
        S.t(X(196), Y(149), 'Sempatik (birkaç dk)', { a: 'middle', c: 'b k', renk: 'crit' });
    },
    okuma: (p) => EKT_KH[p.o].metin
  });

  /* ---------- 8) EKT: ajanların nöbet süresine etkisi (EEG + izole kol) ---------- */
  const EKT_AJAN = {
    meto: { ad: 'Metoheksital', yon: 0,
      metin: 'Yeterli preoksijenasyondan sonra en sık metoheksital (0,5–1 mg/kg) seçilir; çok küçük dozda nöbet etkinliğini artırabilir. Amnezi yalnız NMB’den nöbete kadar (1–5 dk) gerekir; süksinilkolin (0,25–0,5 mg/kg) uyarıdan nöbet sonuna dek gevşeme sağlar ve spontan solunuma dek maske ventilasyonu yapılır. [[K7 s. 1172–1173]]' },
    prop: { ad: 'Propofol (yüksek doz)', yon: -1,
      metin: 'Propofol (1–1,5 mg/kg) kullanılabilir, ancak daha yüksek dozlar nöbet süresini azaltır. İndüksiyon ajanlarının çoğu antikonvülzan olduğundan küçük doz verilir. [[K7 s. 1172–1173]]' },
    benzo: { ad: 'Benzodiazepin', yon: -1,
      metin: 'Benzodiazepinler nöbet eşiğini yükseltir ve süreyi kısaltır; ardışık her seansta eşik artışı da sık görülür. [[K7 s. 1173]]' },
    ket: { ad: 'Ketamin', yon: 1,
      metin: 'Ketamin nöbet süresini uzatır, ancak gecikmiş uyanma, bulantı, ataksi ve uyanma halüsinasyonları nedeniyle genellikle kullanılmaz; etomidat da derlenmeyi uzatır. [[K7 s. 1173]]' },
    hv: { ad: 'Hiperventilasyon · kafein', yon: 1,
      metin: 'Hiperventilasyon (kimi merkezde rutin) ve yavaş IV kafein (125–250 mg) uyaranı artırmadan nöbeti uzatabilir. Nöbet işlenmemiş EEG’de ya da süksinilkolinden önce turnike şişirilen kolda izlenir. [[K7 s. 1173]]' },
    esm: { ad: 'Esmolol 200 mg', yon: -1,
      metin: 'Yüksek doz β-bloker (esmolol 200 mg) nöbet süresini azaltabilir. Kalp pili olan hasta EKT görebilir; gerekirse sabit moda geçirmek için mıknatıs hazır tutulur. [[K7 s. 1174]]' }
  };
  VIZ.kl09c_ekt_ilac = (el) => SEKIL.sahne(el, {
    baslik: 'EKT nöbet süresi: EEG ve izole kol',
    vb: [640, 300], vbDar: [360, 310], hareket: true, sure: 10,
    secenek: { id: 'e', ad: 'Ajan', liste: Object.keys(EKT_AJAN).map((d) => ({ d, ad: EKT_AJAN[d].ad })) },
    ciz(S, t, p) {
      const { yon } = EKT_AJAN[p.e], dar = S.dar, x0 = dar ? 64 : 92, x1 = S.w - 16;
      // Birimsiz çizim koordinatları. Ajanlara sayısal nöbet süreleri atama.
      const T = 100, U0 = 8, uzunluk = 55 + yon * 20;
      const X = v => x0 + v / T * (x1 - x0);
      const yE = 86, yM = 186, rk = yon ? 'clin' : 'ok';
      let s = S.t(S.w / 2, 23, 'Hedef nöbet süresi 30–60 s', { a: 'middle', c: 'b k', renk: 'ok' });
      s += S.cizgi([ [X(U0), 40], [X(U0), 228] ], { renk: 'accent', w: 2, kesik: true });
      s += S.t(X(U0), 249, 'Uyarı', { a: 'middle', c: 'k', renk: 'accent' });
      const eeg = [], emg = [];
      for (let x = x0; x <= x1; x += .45) {
        const sec = (x - x0) / (x1 - x0) * T, rel = sec - U0;
        let ye = Math.sin(x * 1.7) * 3 + Math.sin(x * 0.63) * 2, ym = 0;
        if (rel > 0 && rel < uzunluk) {
          const fz = (rel % 2.2) / 2.2;
          ye = (fz < 0.18 ? -32 * Math.sin(Math.PI * fz / 0.18) : 14 * Math.sin(Math.PI * (fz - 0.18) / 0.82)) * (rel < 3 ? rel / 3 : 1);
          ym = rel < uzunluk * 0.3 ? 18 * Math.sin(rel * 4.1) : (Math.sin(rel * 1.6) > 0.3 ? 20 * Math.sin(rel * 3.6) : 0);
        } else if (rel >= uzunluk) ye = Math.sin(x * 1.7) * 0.8;
        eeg.push([x, yE + ye]); emg.push([x, yM + ym]);
      }
      s += S.cizgi(eeg, { renk: 'basic', w: 1.6 }) + S.cizgi(emg, { renk: 'clin', w: 1.4 });
      s += S.cizgi([ [X(U0), 136], [X(U0 + uzunluk), 136] ], { renk: rk, w: 3 });
      s += S.t(X(U0 + uzunluk / 2), 128, ['Kısalır', 'Referans', 'Uzar'][yon + 1], { a: 'middle', c: 'b k', renk: rk });
      s += S.t(8, yE - 4, ['EEG', '(ham)'], { c: 'b k', lh: 16 }) + S.t(8, yM - 4, dar ? ['İzole', 'kol'] : ['İzole kol', '(turnike)'], { c: 'b k', lh: 16 });
      const cx = X(Math.min(T, (t / 10) * T));
      s += S.cizgi([ [cx, 30], [cx, 228] ], { renk: 'muted', w: 1, soluk: true });
      s += S.ok([ [x0, 264], [x1, 264] ], { renk: 'muted' });
      s += S.t(x1, 289, 'Zaman (ölçeksiz)', { a: 'end', c: 'k m' });
      return s;
    },
    metin: (p) => EKT_AJAN[p.e].metin
  });

  VIZ.kl09c_ekt_duzen = (el) => SEKIL.cizim(el, {
    baslik: 'EKT hazırlığı ve izole kol turnikesi tekniği',
    giris: 'Bilateral elektrot yerleşimini, mıknatıs/EKT ünitesi hazırlığını ve süksinilkolin öncesi turnikeyle izole edilen kolu inceleyin. [[K7 s. 1171–1174]]',
    gorunumler: [
      {
        ad: 'Hasta ve ünite düzeni',
        resim: 'img/klinik/09c-ekt-duzen.webp',
        en: 1024, boy: 687,
        noktalar: [
          { x: 840, y: 163, ad: 'Bilateral uyarı elektrotları', metin: 'Elektrik uyarısı bir ya da iki serebral hemisfere verilir; elektrotlar bilateral konduğunda ilerleyici bellek kaybı daha sık görülür. [[K7 s. 1171]]' },
          { x: 811, y: 114, ad: 'Ham EEG elektrotları', metin: 'Nöbet etkinliği bazen işlenmemiş (ham) EEG ile izlenir. [[K7 s. 1173]]' },
          { x: 581, y: 229, ad: 'Turnikeli sağ kol', metin: 'Süksinilkolin enjeksiyonundan önce bir kolun çevresinde turnike şişirilir (resimde manşon); NMB o kola girmez ve kolda konvülsif motor aktivite izlenebilir. [[K7 s. 1173]]' },
          { x: 922, y: 247, ad: 'Maske ve kendiliğinden şişen balon', metin: 'Spontan solunum dönene kadar balon veya halka sistemle kontrollü maske ventilasyonu sürdürülür. [[K7 s. 1173]]' },
          { x: 599, y: 446, ad: 'İV yol', metin: 'Kısa etkili indüksiyon için genellikle metoheksital (0,5–1 mg/kg) ve kas gevşetici süksinilkolin (0,25–0,5 mg/kg) verilir. [[K7 s. 1173]]' },
          { x: 694, y: 241, ad: 'EKG ve nabız oksimetresi', metin: 'İzlem, diğer genel anesteziklerdekine benzer olmalıdır. [[K7 s. 1173]]' },
          { x: 486, y: 115, ad: 'EKT uyarı cihazı', metin: 'Amaç 30–60 saniye süren terapötik jeneralize nöbet oluşturmaktır. [[K7 s. 1171]]' },
          { x: 460, y: 178, ad: 'Mıknatıs (kalp pili için)', metin: 'Kalp pili taşıyan hastada gerektiğinde pili sabit moda geçirebilmek için mıknatıs hazır tutulur. [[K7 s. 1174]]' }
        ]
      },
      {
        ad: 'İzole kol bulgusu',
        resim: 'img/klinik/09c-izole-kol.webp',
        en: 1024, boy: 687,
        noktalar: [
          { x: 315, y: 275, ad: 'Şişirilmiş turnike', metin: 'Süksinilkolin öncesinde bir kolun çevresinde şişirilen turnike, NMB’nin o kola girmesini önler. [[K7 s. 1173]]' },
          { x: 887, y: 370, ad: 'Kasılan önkol ve el', metin: 'Turnikeli kolda NMB’ye karşın konvülsif motor aktivite gözlenir. [[K7 s. 1173]]' },
          { x: 745, y: 145, ad: 'Gevşek karşı kol (NMB etkili)', metin: 'Turnikesiz kollarda NMB kas gevşemesi sağlar; böylece nöbete bağlı kas-iskelet yaralanmaları önlenir. [[K7 s. 1172–1173]]' }
        ]
      }
    ]
  });
})();
