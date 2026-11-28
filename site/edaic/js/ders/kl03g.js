(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak yardımcılar ---------- */
  const G = (S, ox, oy, sc) => ({ S, sc, P: (x, y) => [ox + x * sc, oy + y * sc] });
  const LP = (g, a) => a.map((p) => g.P(p[0], p[1]));
  const boru = (g, pts, col, w, o = {}) => {
    const S = g.S, P = LP(g, pts), ww = (w || 13) * g.sc;
    return S.cizgi(P, { renk: o.cizgi || 'muted', w: ww + 3, soluk: o.soluk }) + S.cizgi(P, { renk: col, w: ww, soluk: o.soluk });
  };
  const tx = (g, x, y, s, o) => { const p = g.P(x, y); return g.S.t(p[0], p[1], s, o); };
  const okg = (g, pts, renk, w, o = {}) => g.S.ok(LP(g, pts), Object.assign({ renk, w: w || 3 }, o));
  const akg = (g, pts, t, renk, o) => g.S.akis(LP(g, pts), t, Object.assign({ renk }, o));
  const rz = (g, x, y, s, o) => { const p = g.P(x, y); return g.S.rozet(p[0], p[1], s, o); };
  const ell = (S, cx, cy, rx, ry, o = {}) => `<ellipse cx="${S.f(cx)}" cy="${S.f(cy)}" rx="${S.f(rx)}" ry="${S.f(ry)}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'ink')};stroke-width:${o.w || 1.6};opacity:${o.soluk ? 0.3 : 1}${o.kesik ? ';stroke-dasharray:5 4' : ''}"/>`;
  const ellg = (g, cx, cy, rx, ry, o) => { const p = g.P(cx, cy); return ell(g.S, p[0], p[1], rx * g.sc, ry * g.sc, o); };
  const wrap = (s, n) => { const out = []; let c = ''; s.split(' ').forEach((x) => { if ((c + ' ' + x).trim().length > n) { out.push(c); c = x; } else c = (c + ' ' + x).trim(); }); if (c) out.push(c); return out; };
  const gost = (S, x, y, w, txt, renk) => { const l = wrap(txt, Math.floor((w - 16) / 7.2)); const h = l.length * 17 + 16; return { s: S.kutu(x, y, w, h, { yazi: l, yc: 'k', dolgu: renk + '-soft', renk, lh: 17 }), h }; };
  const Z = (S) => (S.dar ? { g: G(S, 50, 30, 1.25), px: 12, py: 296, pw: 356 } : { g: G(S, 70, 32, 1.4), px: 392, py: 24, pw: 238 });
  const satir = (S, x, y, lines, o) => S.t(x, y, lines, Object.assign({ lh: 19 }, o || {}));
  // panelde alt alta rozetler
  const rozetler = (S, z, items, renk, y0) => { let s = '', y = (y0 == null ? z.py + 12 : y0); items.forEach((m) => { const w = Math.min(z.pw, Math.round(m.length * 7.6 + 16)); s += S.rozet(z.px + w / 2, y, m, { w, dolgu: (renk || 'ok') + '-soft', renk: renk || 'ok' }); y += 34; }); return s; };

  /* ---------- ortak kalp şeması (hastaya karşıdan bakış) ---------- */
  const V = { SVC: [[24, 24], [24, 80]], IVC: [[6, 184], [6, 98], [24, 98]], PV: [[210, 90], [172, 90]], Ao: [[111, 118], [111, 46], [132, 32], [158, 40]], PA: [[88, 118], [88, 54], [70, 38], [50, 40]] };
  const ODA = [['RA', 15, 68, 65, 44, 'basic-soft'], ['LA', 124, 68, 61, 44, 'crit-soft'], ['RV', 20, 116, 78, 64, 'basic-soft'], ['LV', 102, 116, 78, 64, 'crit-soft']];
  function kalp(g, o = {}) {
    const S = g.S, sc = g.sc, r = o.renk || {}, sol = o.soluk || {}, cv = o.cerceve || {}, yok = o.yok || [];
    const yol = (k) => (o.swap && (k === 'Ao' || k === 'PA') ? V[k === 'Ao' ? 'PA' : 'Ao'] : V[k]);
    let s = '';
    [['SVC', 'basic-soft', 13], ['IVC', 'basic-soft', 13], ['PV', 'crit-soft', 24], ['Ao', 'crit-soft', 13], ['PA', 'basic-soft', 13]].forEach(([k, d, w]) => {
      if (!yok.includes(k)) s += boru(g, yol(k), r[k] || d, w, { soluk: sol[k] });
    });
    ODA.forEach(([k, x, y, w, h, d]) => {
      const p = g.P(x, y);
      s += S.kutu(p[0], p[1], w * sc, h * sc, { dolgu: r[k] || d, renk: cv[k] || 'muted', w: cv[k] ? 3.5 : 1.6, r: 10, soluk: sol[k] });
    });
    if (o.etiket !== false) {
      const kisa = S.dar || o.kisa, gz = o.gizle || [], pos = o.pos || {};
      const L = (k, x, y, str, a) => (gz.includes(k) ? '' : tx(g, (pos[k] || [x, y])[0], (pos[k] || [x, y])[1], str, { a, c: 'k' }));
      s += L('RA', 47, 93, kisa ? 'Sağ A' : 'Sağ atriyum', 'middle') + L('LA', 154, 93, kisa ? 'Sol A' : 'Sol atriyum', 'middle');
      s += L('RV', 59, 149, kisa ? 'Sağ V' : 'Sağ ventrikül', 'middle') + L('LV', 141, 149, kisa ? 'Sol V' : 'Sol ventrikül', 'middle');
      s += L('SVC', -6, 10, kisa ? 'SVK' : 'Süperior vena kava', 'start') + L('IVC', -6, 198, kisa ? 'İVK' : 'İnferior vena kava', 'start');
      s += L('PV', 198, 95, 'PV', 'middle');
      s += L('PA', 40, 26, o.swap ? (kisa ? 'Aort' : 'Aort') : (kisa ? 'PA' : 'Pulmoner arter'), 'start');
      s += L('Ao', 140, 20, o.swap ? (kisa ? 'PA' : 'Pulmoner arter') : 'Aort', 'start');
    }
    return s;
  }
  // sağ ventrikül hipertrofisi: kalın duvar + dar lümen
  const hiper = (g, etiket) => { const p = g.P(27, 123); return g.S.kutu(p[0], p[1], 64 * g.sc, 50 * g.sc, { dolgu: 'basic-soft', renk: 'muted', r: 6, w: 1.2 }) + (etiket === false ? '' : tx(g, 59, 152, g.S.dar ? 'Sağ V' : 'Sağ ventrikül', { a: 'middle', c: 'k' })); };
  // çıkış yolu daralması (n: 0–6,5 taban birimi)
  const daralma = (g, n, y0) => {
    const y = y0 || 108, S = g.S;
    if (n >= 6.4) return S.cizgi(LP(g, [[80, y], [96, y]]), { renk: 'warn', w: 5 * g.sc });
    return S.cizgi(LP(g, [[81.5, y - 9], [81.5 + n, y], [81.5, y + 9]]), { renk: 'warn', dolgu: 'warn', w: 1.5 }) + S.cizgi(LP(g, [[94.5, y - 9], [94.5 - n, y], [94.5, y + 9]]), { renk: 'warn', dolgu: 'warn', w: 1.5 });
  };
  const PDA = (g, o = {}) => boru(g, [[111, 66], [88, 66]], o.renk || 'accent-soft', 10, { soluk: o.soluk, cizgi: o.cizgi });

  /* ---------- 1. sınıflama ---------- */
  const SN = {
    o: [{ h: 'Sol ventrikül çıkışı' }, { t: 'Aort koarktasyonu ★', s: 1 }, { t: 'Aort stenozu' }, { h: 'Sağ ventrikül çıkışı' }, { t: 'Pulmoner kapak stenozu ★', s: 1 }],
    s: [{ t: 'VSD ★', s: 1 }, { t: 'PDA ★', s: 1 }, { t: 'ASD (sekundum ★)', s: 1 }, { t: 'Endokardiyal yastık defekti' }, { t: 'Parsiyel anormal pulmoner venöz dönüş' }],
    a: [{ t: 'Fallot tetralojisi' }, { t: 'Pulmoner atrezi' }, { t: 'Triküspit atrezisi' }],
    b: [{ t: 'Büyük damar transpozisyonu' }, { t: 'Trunkus arteriyozus' }, { t: 'Tek ventrikül' }, { t: 'Çift çıkışlı sağ ventrikül' }, { t: 'Total anormal pulmoner venöz dönüş' }, { t: 'Hipoplastik sol kalp' }],
    e: [{ t: 'Aort koarktasyonu ★', s: 1 }, { t: 'Pulmoner kapak stenozu ★', s: 1 }, { t: 'VSD ★', s: 1 }, { t: 'PDA ★', s: 1 }, { t: 'ASD (sekundum ★)', s: 1 }]
  };
  const SNM = {
    o: 'Sol ventrikül çıkışını tıkayan defektler konjestif kalp yetersizliği yapabilir. [[K7 s. 779]] Sınıflama: [[K7 s. 780]]',
    s: 'Oksijenli kan sağ kalbe döner, pulmoner akım belirgin artarsa kalp yetersizliği öne çıkar. [[K7 s. 779–780]]',
    a: 'Oksijensiz kan sistemik dolaşıma geçer ve siyanoz yapar; bu lezyonlarda pulmoner akım azalır. [[K7 s. 779]] [[K7 s. 781]]',
    b: 'Bazı karmaşık lezyonlar sağdan sola şanta karşın pulmoner akımı artırır. [[K7 s. 779–781]]',
    e: 'Tedavisiz erişkinliğe ulaşabilen defektler: biküspit aort kapağı, aort koarktasyonu, pulmoner kapak stenozu, ostium sekundum ASD, VSD ve PDA. [[K7 s. 779]]'
  };
  function chips(S, items, x0, y, W, vurgu) {
    let x = x0, s = '';
    const rh = 32;
    items.forEach((it) => {
      if (it.h) { if (x > x0) { x = x0; y += rh; } s += S.t(x0, y + 5, it.h, { c: 'b m' }); y += rh - 6; x = x0; return; }
      const w = Math.round(it.t.length * 7.6 + 18);
      if (x + w > x0 + W && x > x0) { x = x0; y += rh; }
      const v = vurgu && it.s;
      s += S.rozet(x + w / 2, y, it.t, { w, dolgu: v ? 'accent-soft' : 'paper', renk: v ? 'accent' : 'line' });
      x += w + 8;
    });
    return { s, y: y + rh };
  }
  VIZ.kl03g_siniflama = (el) => SEKIL.sahne(el, {
    vb: [640, 345], vbDar: [380, 500],
    secenek: { id: 'k', ad: 'Grup', liste: [{ d: 'o', ad: 'Obstrüksiyon' }, { d: 's', ad: 'Soldan sağa' }, { d: 'a', ad: 'Sağdan sola, akım azalmış' }, { d: 'b', ad: 'Sağdan sola, akım artmış' }, { d: 'e', ad: 'Erişkine ulaşanlar' }] },
    ciz: (S, t, p) => {
      const k = p.k, d = S.dar;
      const bx = (x, y, w, h, yz, act) => S.kutu(x, y, w, h, { yazi: yz, dolgu: act ? 'accent-soft' : 'paper', renk: act ? 'accent' : 'line', w: act ? 3 : 1.6, lh: 16 });
      let s = '', cy;
      const A0 = k === 'o', A1 = k === 's', A2 = k === 'a' || k === 'b';
      if (!d) {
        s += S.cizgi([[145, 56], [145, 71]], { renk: 'muted' }) + S.cizgi([[110, 71], [530, 71]], { renk: 'muted' }) +
          [110, 320, 530].map((x) => S.cizgi([[x, 71], [x, 84]], { renk: 'muted' })).join('') +
          S.cizgi([[530, 124], [530, 133]], { renk: 'muted' }) + S.cizgi([[425, 133], [565, 133]], { renk: 'muted' }) + S.cizgi([[425, 133], [425, 142]], { renk: 'muted' }) + S.cizgi([[565, 133], [565, 142]], { renk: 'muted' });
        s += S.kutu(10, 8, 270, 48, { yazi: ['Konjenital kalp hastalığı', 'canlı doğumların ≈ %1’i'], lh: 16 });
        s += bx(10, 84, 200, 40, 'Çıkış obstrüksiyonu', A0) + bx(220, 84, 200, 40, 'Soldan sağa şant', A1) + bx(430, 84, 200, 40, 'Sağdan sola şant', A2);
        s += bx(360, 142, 130, 44, ['Pulmoner akım', 'azalmış'], k === 'a') + bx(500, 142, 130, 44, ['Pulmoner akım', 'artmış'], k === 'b');
        if (k === 'e') s += S.rozet(410, 32, 'Biküspit aort kapağı ★', { w: 206, dolgu: 'accent-soft', renk: 'accent' });
        cy = 222;
      } else {
        s += S.cizgi([[5, 56], [5, 180]], { renk: 'muted' }) + [102, 146, 190].map((y) => S.cizgi([[5, y], [12, y]], { renk: 'muted' })).join('');
        s += S.kutu(10, 8, 360, 48, { yazi: ['Konjenital kalp hastalığı', 'canlı doğumların ≈ %1’i'], lh: 16 });
        s += bx(10, 84, 360, 36, 'Çıkış obstrüksiyonu', A0) + bx(10, 128, 360, 36, 'Soldan sağa şant', A1) + bx(10, 172, 360, 36, 'Sağdan sola şant', A2);
        s += S.cizgi([[190, 208], [190, 216]], { renk: 'muted' }) + S.cizgi([[97, 216], [283, 216]], { renk: 'muted' }) + S.cizgi([[97, 216], [97, 224]], { renk: 'muted' }) + S.cizgi([[283, 216], [283, 224]], { renk: 'muted' });
        s += bx(10, 224, 175, 44, ['Pulmoner akım', 'azalmış'], k === 'a') + bx(195, 224, 175, 44, ['Pulmoner akım', 'artmış'], k === 'b');
        cy = 296;
      }
      let items = SN[k].slice();
      if (k === 'e' && d) items.push({ t: 'Biküspit aort kapağı ★', s: 1 });
      const r = chips(S, items, 10, cy, d ? 360 : 620, k === 'e');
      if (k !== 'e' && items.some((i) => i.s)) s += S.t(10, r.y + 4, '★ tedavisiz erişkinliğe ulaşabilen', { c: 'k m' });
      return s + r.s;
    },
    metin: (p) => SNM[p.k]
  });

  /* ---------- 2. eritrositoz ---------- */
  const eKap = (x) => 20 + 1.5 * (x - 40), eVis = (x) => Math.min(100, 10 * Math.exp(0.045 * (x - 40))), eSun = (x) => Math.max(0, eKap(x) * (1 - 1.4 * eVis(x) / 100));
  VIZ.kl03g_eritrositoz = (el) => SEKIL.grafik(el, {
    vb: [640, 340], vbDar: [380, 380],
    x: { min: 40, max: 80, ad: 'Hematokrit (%)', adimlar: [40, 50, 60, 65, 70, 80] }, y: { min: 0, max: 100, ad: 'Göreli değer (şematik)', adimlar: [0, 50, 100] },
    param: [{ id: 'h', ad: 'Hematokrit', min: 40, max: 80, adim: 1, deger: 58, birim: '%' }],
    secenek: { id: 'b', ad: 'Hiperviskozite belirtisi', liste: [{ d: '0', ad: 'Belirti yok' }, { d: '1', ad: 'Belirti var' }] },
    egriler: [{ f: eKap, ad: 'Oksijen taşıma kapasitesi', renk: 'ok' }, { f: eVis, ad: 'Kan viskozitesi', renk: 'warn' }, { f: eSun, ad: 'Oksijen sunumu', renk: 'accent', w: 4 }],
    noktalar: (p) => [{ x: p.h, y: eSun(p.h), ad: 'Seçili' }],
    dikey: () => [{ x: 65, ad: '%65' }],
    okuma: (p) => {
      const rz2 = (a, c) => `<b style="color:var(--${c})">${a}.</b> `;
      const not = '<br><small>Eritropoetin ↑ (böbrek) → eritrosit kitlesi ↑ [[K7 s. 780]]</small>';
      if (p.b === '1') return rz2('Dekompanse eritrositoz', 'crit') + 'Denge kurulamamıştır; hiperviskozite belirtileri ve tromboz, özellikle inme riski vardır. Dehidratasyon riski artırır; en büyük risk 4 yaşından küçük çocuklardadır. [[K7 s. 780]]' + not;
      if (p.h < 65) return rz2('Kompanse eritrositoz', 'ok') + 'Doku oksijenlenmesi normale dönmüştür, hematokrit sabit ve genellikle %65’in altındadır; flebotomi genellikle önerilmez. [[K7 s. 780]]' + not;
      return rz2('Sınırda', 'warn') + 'Kitaptaki flebotomi önerilmeme ölçütü belirtisizlik ile %65’in altındaki hematokritin birlikte bulunmasıdır; bu hastada ikinci ölçüt karşılanmıyor. [[K7 s. 780]]' + not;
    }
  });

  /* ---------- 3. risk ---------- */
  const GRP = [['g1', ['1  Düzeltilmiş,', 'başka ameliyat yok']], ['g2', ['2  Yalnız palyatif', 'cerrahi']], ['g3', ['3  Hiç ameliyat', 'edilmemiş']], ['g4', ['4  Ameliyat edilemez /', 'nakil bekliyor']]];
  const SORUN = ['Aritmi', 'Hipoksemi', 'Pulmoner hipertansiyon', 'Süren şant', 'Paradoksal emboli', 'Bakteriyel endokardit'];
  const YUKS = ['Primer ya da sekonder pulmoner hipertansiyon', 'Siyanotik konjenital kalp hastalığı', 'NYHA sınıf III–IV', 'Ağır sistemik ventrikül disfonksiyonu (EF < %35)', 'Ağır sol kalp obstrüktif lezyonu'];
  const ORTA = ['Protez kapak ya da kondüit', 'İntrakardiyak şant', 'Orta sol kalp obstrüksiyonu', 'Orta sistemik ventrikül disfonksiyonu'];
  const RISKM = {
    g1: 'Yönetim normal hastadaki gibi olabilir; profilaktik antibiyotik gereksinimi ayrıca değerlendirilir. [[K7 s. 781]]',
    g2: 'Bu hastaların bakımı defektin karmaşık patofizyolojisini bilmeyi gerektirir. [[K7 s. 781]] Sorun listesi: [[K7 s. 782]]',
    g3: 'Bu hastaların bakımı defektin karmaşık patofizyolojisini bilmeyi gerektirir. [[K7 s. 781]] Sorun listesi: [[K7 s. 782]]',
    g4: 'Bu hastaların bakımı defektin karmaşık patofizyolojisini bilmeyi gerektirir. Kalp nakli bekliyor olabilir. [[K7 s. 781]] Sorun listesi: [[K7 s. 782]]',
    yr: 'Yüksek risk ölçütleri: pulmoner hipertansiyon, siyanotik hastalık, NYHA III–IV, ağır sistemik ventrikül disfonksiyonu ve ağır sol kalp obstrüksiyonu. [[K7 s. 782]]',
    or: 'Orta risk ölçütleri: protez kapak ya da kondüit, intrakardiyak şant, orta sol kalp obstrüksiyonu ve orta sistemik ventrikül disfonksiyonu. [[K7 s. 782]]'
  };
  VIZ.kl03g_risk = (el) => SEKIL.sahne(el, {
    vb: [640, 410], vbDar: [380, 580],
    secenek: { id: 'r', ad: 'Grup ya da risk', liste: [{ d: 'g1', ad: 'Grup 1' }, { d: 'g2', ad: 'Grup 2' }, { d: 'g3', ad: 'Grup 3' }, { d: 'g4', ad: 'Grup 4' }, { d: 'yr', ad: 'Yüksek risk' }, { d: 'or', ad: 'Orta risk' }] },
    ciz: (S, t, p) => {
      const d = S.dar, k = p.r;
      let s = '';
      GRP.forEach(([id, yz], i) => {
        const a = k === id;
        s += S.kutu(10, 10 + i * 54, d ? 360 : 300, 46, { yazi: yz, dolgu: a ? 'accent-soft' : 'paper', renk: a ? 'accent' : 'line', w: a ? 3 : 1.6, lh: 16 });
      });
      const rx = d ? 10 : 340, rw = d ? 360 : 290, ry = d ? 230 : 10;
      s += S.kutu(rx, ry, rw, 46, { yazi: 'Yüksek risk', dolgu: 'crit-soft', renk: k === 'yr' ? 'accent' : 'crit', w: k === 'yr' ? 4 : 1.6 });
      s += S.kutu(rx, ry + 54, rw, 46, { yazi: 'Orta risk', dolgu: 'warn-soft', renk: k === 'or' ? 'accent' : 'warn', w: k === 'or' ? 4 : 1.6 });
      const y0 = d ? 350 : 246;
      if (k === 'g2' || k === 'g3' || k === 'g4') {
        s += S.t(10, y0, k === 'g2' ? 'Cerrahiden sağ kalanlarda sık sorunlar' : 'Defekte bağlı olası sorunlar', { c: 'b' });
        let x = 10, y = y0 + 32;
        SORUN.forEach((m) => {
          const w = Math.round(m.length * 7.6 + 18);
          if (x + w > (d ? 370 : 630) && x > 10) { x = 10; y += 34; }
          s += S.rozet(x + w / 2, y, m, { w, dolgu: 'warn-soft', renk: 'warn' }); x += w + 8;
        });
      } else if (k === 'yr' || k === 'or') {
        s += S.t(10, y0, k === 'yr' ? 'Yüksek riskli hastada (ölçütlerden biri yeter)' : 'Orta riskli hastada (ölçütlerden biri yeter)', { c: 'b' });
        let y = y0 + 28;
        (k === 'yr' ? YUKS : ORTA).forEach((m) => { const l = wrap(m, d ? 40 : 70); s += S.t(14, y, l.map((z, i) => (i ? '   ' : '• ') + z), { lh: 18 }); y += l.length * 18 + 8; });
      }
      return s;
    },
    metin: (p) => RISKM[p.r]
  });

  /* ---------- 4. pulmoner stenoz ---------- */
  VIZ.kl03g_ps = (el) => SEKIL.sahne(el, {
    vb: [640, 320], vbDar: [380, 500],
    secenek: { id: 'k', ad: 'Görünüm', liste: [{ d: 'a', ad: 'Anatomi' }, { d: 'h', ad: 'Anestezi hedefi' }] },
    ciz: (S, t, p) => {
      const { g, px, py, pw } = Z(S);
      let s = kalp(g, { renk: { RV: 'warn-soft' }, cerceve: { RV: 'warn' }, gizle: ['RV'] }) + hiper(g);
      // kubbeleşen pulmoner kapak
      s += S.cizgi(LP(g, [[78, 120], [82, 110], [88, 106]]), { renk: 'warn', w: 3.5 }) + S.cizgi(LP(g, [[98, 120], [94, 110], [88, 106]]), { renk: 'warn', w: 3.5 });
      // poststenotik genişleme
      const b = g.P(88, 62); s += S.daire(b[0], b[1], 12 * g.sc, { dolgu: 'basic-soft', renk: 'muted', w: 1.6 });
      // PFO/ASD ve sağdan sola şant
      const q = g.P(100, 106);
      s += okg(g, [[66, 106], [134, 106]], 'basic', 2.5);
      s += S.kutu(q[0] - 5 * g.sc, q[1] - 9 * g.sc, 10 * g.sc, 18 * g.sc, { r: 3, dolgu: 'paper', renk: 'basic', kesik: true, w: 1.4 });
      if (p.k === 'a') {
        [[1, 30, 134], [2, 68, 122], [3, 98, 62], [4, 100, 94]].forEach(([n, x, y]) => { s += rz(g, x, y, String(n), { w: 22, dolgu: 'warn-soft', renk: 'warn' }); });
        const L = ['1  Konsantrik hipertrofi', '2  Pulmoner kapak (sistolde kubbeleşme)', '3  Poststenotik genişleme', '4  PFO/ASD: sağdan sola şant (olabilir)'];
        const lines = []; L.forEach((z) => wrap(z, S.dar ? 46 : 28).forEach((m, i) => lines.push(i ? '    ' + m : m)));
        s += S.rozet(px + (S.dar ? 90 : 78), py - 4, '> 60–80 mm Hg', { w: 150, dolgu: 'warn-soft', renk: 'warn' });
        s += S.t(px + (S.dar ? 180 : 0), S.dar ? py - 0 : py + 4, S.dar ? ['Ağır stenozda', 'kapak gradyanı'] : '', { c: 'k m', lh: 15 });
        s += satir(S, px, py + 34, lines, { c: 'k' });
      } else {
        let y = py;
        [['Kalp hızı', 'normal–hafif ↑ (aşırı ↑ dolumu bozar)', 'ok'], ['Ön yük', '↑', 'ok'], ['PVR', '↑’den kaçın (hipoksemi, hiperkarbi)', 'warn']].forEach(([a, b2, c]) => {
          const r = gost(S, px, y, pw, a + ': ' + b2, c); s += r.s; y += r.h + 8;
        });
      }
      return s;
    },
    metin: (p) => (p.k === 'a' ? 'Kapak genellikle deforme, biküspit ya da trikuspittir; yaprakçıklar kısmen yapışık, ekoda sistolik kubbeleşme. Ağır stenozda gradyan yaşa göre 60–80 mm Hg’yi aşar. [[K7 s. 783]]' : 'Kalp debisi yüksek kalp hızına bağımlıdır, ama aşırı artış ventrikül dolumunu bozar. Belirtili hastada ilk tedavi genellikle perkütan balon valvüloplastidir. [[K7 s. 783]]')
  });

  /* ---------- 5. SVR/PVR dengesi ---------- */
  VIZ.kl03g_denge = (el) => SEKIL.sahne(el, {
    vb: [640, 430], vbDar: [380, 440], hareket: true, sure: 10,
    param: [{ id: 'd', ad: 'Defekt (0 küçük – 1 büyük)', min: 0, max: 1, adim: 0.05, deger: 0.2 }, { id: 'o', ad: 'SVR/PVR oranı', min: 0.5, max: 4, adim: 0.1, deger: 2.5 }],
    ciz: (S, t, p) => {
      const D = S.dar, W = S.w, cx = W / 2, rest = p.d < 0.4, o = p.o;
      const lx = D ? 6 : 20, lw = cx - lx - 4, rx = cx + 4, y0 = 132, y1 = 280, my = 206;
      const gh = 12 + p.d * 70;
      let s = '';
      // terazi
      const dy = Math.max(-22, Math.min(22, Math.log2(o) * 14)), bx1 = D ? 97 : 150, bx2 = D ? 283 : 490;
      s += S.cizgi([[cx - 10, 100], [cx, 66], [cx + 10, 100]], { renk: 'muted', dolgu: 'line' });
      s += S.cizgi([[bx1, 66 + dy], [bx2, 66 - dy]], { renk: 'ink', w: 4 });
      s += S.cizgi([[bx1, 66 + dy], [bx1, 74 + dy]], { renk: 'muted' }) + S.cizgi([[bx2, 66 - dy], [bx2, 74 - dy]], { renk: 'muted' });
      s += S.kutu(bx1 - 40, 74 + dy, 80, 28, { yazi: 'SVR', dolgu: 'crit-soft', renk: 'crit' }) + S.kutu(bx2 - 40, 74 - dy, 80, 28, { yazi: 'PVR', dolgu: 'basic-soft', renk: 'basic' });
      // sütunlar ve septum
      s += S.kutu(lx, y0, lw, y1 - y0, { dolgu: 'crit-soft', renk: 'muted', r: 6 }) + S.kutu(rx, y0, lw, y1 - y0, { dolgu: 'basic-soft', renk: 'muted', r: 6 });
      s += S.kutu(cx - 4, y0, 8, my - gh / 2 - y0, { r: 0, dolgu: 'muted', renk: 'muted' }) + S.kutu(cx - 4, my + gh / 2, 8, y1 - my - gh / 2, { r: 0, dolgu: 'muted', renk: 'muted' });
      s += S.t(lx + lw / 2, 154, D ? ['Sol taraf', '(sistemik)'] : 'Sol taraf (sistemik)', { a: 'middle', c: 'b' }) + S.t(rx + lw / 2, 154, D ? ['Sağ taraf', '(pulmoner)'] : 'Sağ taraf (pulmoner)', { a: 'middle', c: 'b' });
      // şant oku
      let dir = 1, w, col = 'crit', cift = false;
      if (rest) { w = 2 + p.d * 10; } else if (o > 1.1) { w = Math.min(15, 3 + (o - 1) * 4); } else if (o < 0.9) { dir = -1; col = 'basic'; w = 3 + (1 / o - 1) * 4; } else { cift = true; col = 'accent'; w = 4; }
      const a = D ? 80 : 190, b = D ? 300 : 450, pts = dir > 0 ? [[a, my], [b, my]] : [[b, my], [a, my]];
      s += S.ok(pts, { renk: col, w, cift });
      if (!cift) s += S.akis(pts, t, { renk: col, n: 5, hiz: 0.3, r: 3 });
      const q = rest ? 1 + p.d * 1.5 : o;
      s += S.t(cx, 304, rest ? 'Restriktif (küçük) defekt' : 'Restriktif olmayan (büyük) defekt', { a: 'middle', c: 'b' });
      s += S.t(cx, 328, 'Qp/Qs ≈ ' + S.f(q).replace('.', ','), { a: 'middle', c: 'b a' });
      s += S.t(cx, 350, q > 1.05 ? '> 1: soldan sağa' : q >= 0.95 ? '= 1: şant yok ya da dengeli iki yönlü' : '< 1: sağdan sola', { a: 'middle', c: 'k' });
      s += S.kutu(10, 366, W - 20, 50, { yazi: ['Her şantta: sıvılarda hava/partikül yok', '→ paradoksal emboli önlenir'], yc: 'k', dolgu: 'warn-soft', renk: 'warn', lh: 17 });
      return s;
    },
    metin: (p) => {
      if (p.d < 0.4) return 'Küçük bağlantıda akımı açıklığın büyüklüğü belirler. [[K7 s. 784]]';
      if (p.o > 1.1) return 'SVR’nin PVR’ye göre artması soldan sağa şantı artırır; sağ ventrikül ardyükü normalde sol ventrikülün %5’i olduğundan küçük basınç farkı bile pulmoner akımı çok artırır. [[K7 s. 783–784]]';
      if (p.o < 0.9) return 'PVR’nin SVR’ye göre artması sağdan sola şantı kolaylaştırır. [[K7 s. 784]]';
      return 'SVR ile PVR birbirine yakınsa restriktif olmayan defektte akım iki yönlü ve dengelidir. [[K7 s. 783–784]]';
    }
  });

  /* ---------- 6. Eisenmenger ---------- */
  VIZ.kl03g_eisenmenger = (el) => SEKIL.adim(el, {
    vb: [640, 300], vbDar: [380, 440], hareket: true, oto: false,
    adimlar: [
      { ad: 'Soldan sağa şant', metin: 'Sol taraf basıncı yüksek olduğu için kan soldan sağa akar, pulmoner akım artar. [[K7 s. 783]]' },
      { ad: 'Akciğer konjesyonu', metin: 'Ekstravasküler akciğer suyu artar; genişleyen sol atriyum sol bronşa, gerilen damarlar küçük bronşlara bası yapar. [[K7 s. 784]]' },
      { ad: 'PVR geri dönüşsüz ↑', metin: 'Yıllar içinde damar değişiklikleri PVR’yi geri dönüşsüz yükseltir; sağ ventrikül hipertrofiye olur. [[K7 s. 784]]' },
      { ad: 'Şant tersine döner', metin: 'Sağ kalp basıncı sol kalbi aşınca şant sağdan sola döner: Eisenmenger sendromu. [[K7 s. 784]]' }
    ],
    ortak: (S, i, t) => {
      const d = S.dar;
      const A = d ? { lv: [10, 70, 165, 80], rv: [195, 70, 165, 80], sx: 175, la: [10, 8, 165, 44], br: [[200, 30], [350, 30]], la2: [[177, 30], [198, 30]], pipe: [[300, 150], [300, 216]], lc: [190, 252], lrx: 150, lry: 48, v: [190, 252], gy: 110, arr: [[110, 110], [270, 110]], tl: [20, 360, 410], rzp: [[190, 324], [190, 352], [190, 380]], pv: [190, 252] }
        : { lv: [20, 84, 150, 86], rv: [190, 84, 150, 86], sx: 170, la: [20, 12, 150, 48], br: [[215, 34], [330, 34]], la2: [[172, 38], [212, 36]], pipe: [[340, 127], [415, 127]], lc: [510, 127], lrx: 95, lry: 72, v: [510, 127], gy: 127, arr: [[100, 127], [270, 127]], tl: [40, 600, 268], rzp: [[290, 225], [425, 225], [545, 225]], pv: [510, 127] };
      let s = '';
      const hip = i >= 2;
      // septum
      s += S.kutu(A.sx, A.lv[1], 20, A.gy - 15 - A.lv[1], { r: 0, dolgu: 'muted', renk: 'muted' }) + S.kutu(A.sx, A.gy + 15, 20, A.lv[1] + A.lv[3] - A.gy - 15, { r: 0, dolgu: 'muted', renk: 'muted' });
      s += S.kutu(A.lv[0], A.lv[1], A.lv[2], A.lv[3], { dolgu: 'crit-soft', renk: 'muted', r: 8 });
      s += S.kutu(A.rv[0], A.rv[1], A.rv[2], A.rv[3], { dolgu: hip ? 'warn-soft' : 'basic-soft', renk: hip ? 'warn' : 'muted', w: hip ? 6 : 1.6, r: 8 });
      s += S.t(A.lv[0] + A.lv[2] / 2 - 10, A.lv[1] + 22, 'Sol ventrikül', { a: 'middle', c: 'b k' }) + S.t(A.rv[0] + A.rv[2] / 2 + 10, A.rv[1] + 22, hip ? ['Sağ ventrikül', '(hipertrofi)'] : 'Sağ ventrikül', { a: 'middle', c: 'b k', lh: 15 });
      // akciğer
      s += S.cizgi(A.pipe, { renk: 'muted', w: 13 }) + S.cizgi(A.pipe, { renk: 'basic-soft', w: 9 });
      s += ell(S, A.lc[0], A.lc[1], A.lrx, A.lry, { dolgu: 'paper', renk: 'muted', w: 1.8 }) + S.t(A.lc[0], A.lc[1] - A.lry + 18, 'Akciğer', { a: 'middle', c: 'k m' });
      const lum = hip ? 8 : 18;
      s += S.daire(A.v[0], A.v[1] + 6, 26, { dolgu: hip ? 'warn-soft' : 'paper', renk: 'muted' }) + S.daire(A.v[0], A.v[1] + 6, lum, { dolgu: i === 3 ? 'accent-soft' : 'basic-soft', renk: 'muted', w: 1.2 });
      if (i === 1) {
        [[-48, -12], [-38, 30], [40, -22], [50, 26], [-8, 40], [12, -44]].forEach(([dx, dy]) => { s += S.daire(A.v[0] + dx, A.v[1] + 6 + dy, 4.5, { dolgu: 'basic-soft', renk: 'basic', w: 1.2 }); });
        s += S.rozet(A.rzp[0][0], A.rzp[0][1], 'Gaz alışverişi ↓', { w: 138, dolgu: 'warn-soft', renk: 'warn' }) + S.rozet(A.rzp[1][0], A.rzp[1][1], 'Kompliyans ↓', { w: 108, dolgu: 'warn-soft', renk: 'warn' }) + S.rozet(A.rzp[2][0], A.rzp[2][1], 'Solunum işi ↑', { w: 122, dolgu: 'warn-soft', renk: 'warn' });
        s += S.kutu(A.la[0], A.la[1], A.la[2], A.la[3], { yazi: 'Sol atriyum (genişlemiş)', yc: 'b k', dolgu: 'crit-soft', renk: 'muted' });
        s += S.cizgi(A.br, { renk: 'muted', w: 15 }) + S.cizgi(A.br, { renk: 'paper', w: 11 }) + S.t((A.br[0][0] + A.br[1][0]) / 2, A.br[0][1] - 16, 'Sol bronş', { a: 'middle', c: 'k m' });
        s += S.ok(A.la2, { renk: 'warn', w: 3 });
      }
      if (i === 2) s += S.rozet(A.v[0] + (d ? 0 : 0), A.v[1] + (d ? 52 : 44), 'PVR ↑', { w: 70, dolgu: 'warn-soft', renk: 'warn' }) ;
      if (i === 3) s += S.rozet(A.lv[0] + A.lv[2] / 2 - 10, A.lv[1] + 58, 'Siyanoz', { w: 80, dolgu: 'crit-soft', renk: 'crit' });
      // şant oku
      const pts = i === 3 ? [A.arr[1], A.arr[0]] : A.arr;
      if (i === 0 || i === 3) { const col = i === 0 ? 'crit' : 'basic'; s += S.ok(pts, { renk: col, w: i === 0 ? 9 : 6 }) + S.akis(pts, t, { renk: col, n: 5, hiz: 0.35, r: 3.5 }); }
      else s += S.ok(A.arr, { renk: 'crit', w: i === 1 ? 6 : 3, soluk: true });
      // zaman şeridi
      const [x0, x1, ty] = A.tl.length === 3 && d ? [A.tl[0], A.tl[1], A.tl[2]] : [A.tl[0], A.tl[1], A.tl[2]];
      s += S.ok([[x0, ty], [x1, ty]], { renk: 'muted', w: 2 });
      s += S.t(x0, ty + 20, 'Doğum', { c: 'k' }) + S.t((x0 + x1) / 2, ty + 20, 'birkaç yıl', { a: 'middle', c: 'k' }) + S.t(x1, ty + 20, 'ileri hastalık', { a: 'end', c: 'k' });
      s += S.daire(x0 + [0.08, 0.4, 0.7, 0.93][i] * (x1 - x0), ty, 7, { dolgu: 'accent', renk: 'accent' });
      return s;
    }
  });

  /* ---------- 7. ASD ---------- */
  const ASDM = { s: 'En sık tip; genellikle izole. [[K7 s. 784]]', v: 'Sağ pulmoner venlerden biri ya da birkaçı sıklıkla superior vena kavaya açılır. [[K7 s. 784–785]]', p: 'Şant sıklıkla büyüktür, belirgin mitral yetersizliği gelişebilir. [[K7 s. 785]]' };
  VIZ.kl03g_asd = (el) => SEKIL.sahne(el, {
    vb: [640, 350], vbDar: [380, 400],
    secenek: { id: 'k', ad: 'ASD tipi', liste: [{ d: 's', ad: 'Sekundum' }, { d: 'v', ad: 'Sinüs venozus' }, { d: 'p', ad: 'Primum' }] },
    ciz: (S, t, p) => {
      const d = S.dar, K = d ? 0.78 : 1, ox = d ? 10 : 20, oy = d ? 6 : 0, k = p.k;
      const T = (x, y) => [ox + x * K, oy + y * K];
      const E = (cx, cy, rx, ry, o) => { const q = T(cx, cy); return ell(S, q[0], q[1], rx * K, ry * K, o); };
      const X = (x, y, str, o) => { const q = T(x, y); return S.t(q[0], q[1], str, o); };
      const OK = (pts, o) => S.ok(pts.map((q) => T(q[0], q[1])), o);
      const hole = (id, cx, cy, r) => E(cx, cy, r, r, k === id ? { dolgu: 'accent', renk: 'accent', w: 2 } : { renk: 'muted', kesik: true, w: 1.4 });
      let s = E(230, 160, 150, 130, { dolgu: 'basic-soft', renk: 'muted', w: 2 });
      s += E(262, 52, 22, 22, { dolgu: 'paper', renk: 'muted' }) + X(262, 22, 'SVC girişi', { a: 'middle', c: 'k' });
      s += E(150, 252, 24, 18, { dolgu: 'paper', renk: 'muted' }) + X(150, 285, 'IVC girişi', { a: 'middle', c: 'k' });
      s += E(235, 150, 38, 30, { renk: 'muted', kesik: true, w: 1.2 }) + X(278, 154, 'Fossa ovalis', { c: 'k m' });
      s += E(205, 232, 38, 13, { renk: 'ok', w: 2.5 }) + E(300, 228, 34, 12, { renk: 'ok', w: 2.5, kesik: true });
      s += X(205, 236, 'Triküspit', { a: 'middle', c: 'k m' }) + X(300, 232, 'Mitral', { a: 'middle', c: 'k m' });
      if (k === 's') {
        s += hole('s', 235, 150, 16) + E(214, 164, 6, 6, { dolgu: 'accent', renk: 'accent' }) + E(256, 166, 6, 6, { dolgu: 'accent', renk: 'accent' });
        s += OK([[435, 118], [335, 122]], { renk: 'crit', w: 3 });
      } else s += hole('s', 235, 150, 16);
      s += hole('v', 262, 92, 14) + hole('p', 225, 204, 13);
      if (k === 'v') s += OK([[435, 70], [292, 56]], { renk: 'crit', w: 3 });
      if (k === 'p') s += S.cizgi([[275, 208], [326, 208]].map((q) => T(q[0], q[1])), { renk: 'warn', w: 4 }) + S.daire(...T(168, 232), 5, { dolgu: 'warn', renk: 'warn' });
      const px = d ? 12 : 440, py = d ? 250 : 40, wn = d ? 46 : 24;
      const A = {
        s: ['Tek ya da çok sayıda (fenestre)', '→ Sağ üst PV: parsiyel anormal dönüş (bazen)'],
        v: ['Delik septumun en üstünde, SVC ağzının yanında', '→ Sağ PV’ler SVC’ye açılır (bir ya da birkaçı)'],
        p: ['Delik septumun en altında, AV halkaların hemen üstünde', 'Mitral ön yaprakçıkta yarık (çoğu hasta)', 'Triküspitte anormal septal yaprakçık (bazıları)']
      }[k];
      const lines = []; A.forEach((z) => wrap(z, wn).forEach((m, i) => lines.push(i ? '   ' + m : '• ' + m)));
      s += satir(S, px, py, lines, { c: 'k' });
      const by = d ? 340 : 318;
      s += S.kutu(10, by, S.w - 20, 40, { yazi: ['Anestezi: kalp yetersizliği yoksa ajanlara yanıt değişmez', 'SVR’de büyük artıştan kaçın'], yc: 'k', dolgu: 'ok-soft', renk: 'ok', lh: 16 });
      return s;
    },
    metin: (p) => ASDM[p.k]
  });

  /* ---------- 8. VSD ---------- */
  const VSDM = {
    m: 'En sık; arka konumda, triküspit septal yaprakçığının önünde (infrakristal). [[K7 s. 785]]',
    u: 'İkinci sıklıkta; küçük olanlar çocuklukta kapanabilir. [[K7 s. 785]]',
    s: 'Sağ koroner kapakçık defekte prolabe olabilir. [[K7 s. 785]]',
    i: 'Gelişim ve yer bakımından AV septal defektlere benzer. [[K7 s. 785]]'
  };
  VIZ.kl03g_vsd = (el) => SEKIL.sahne(el, {
    vb: [640, 400], vbDar: [380, 450],
    secenek: { id: 'k', ad: 'VSD yeri', liste: [{ d: 'm', ad: 'Membranöz' }, { d: 'u', ad: 'Müsküler' }, { d: 's', ad: 'Suprakristal' }, { d: 'i', ad: 'İnlet' }] },
    ciz: (S, t, p) => {
      const d = S.dar, K = d ? 0.8 : 1, ox = d ? 8 : 70, oy = d ? 40 : 40, k = p.k;
      const T = (x, y) => [ox + x * K, oy + y * K];
      const E = (cx, cy, rx, ry, o) => { const q = T(cx, cy); return ell(S, q[0], q[1], rx * K, ry * K, o); };
      const X = (x, y, str, o) => { const q = T(x, y); return S.t(q[0], q[1], str, o); };
      const hole = (id, cx, cy, r) => E(cx, cy, r, r, k === id ? { dolgu: 'accent', renk: 'accent', w: 2 } : { renk: 'muted', kesik: true, w: 1.4 });
      let s = S.rozet(S.w / 2, 18, 'VSD = KKH’nin %25–35’ine kadar', { w: 250, dolgu: 'accent-soft', renk: 'accent' });
      s += S.cizgi([[90, 35], [340, 35], [380, 120], [260, 285], [150, 250], [90, 150]].map((q) => T(q[0], q[1])), { dolgu: 'basic-soft', renk: 'muted', w: 2 });
      s += S.cizgi([[84, 60], [78, 100], [84, 150]].map((q) => T(q[0], q[1])), { renk: 'ok', w: 5 }) + X(74, 106, ['Triküspit', 'kapak'], { a: 'end', c: 'k m', lh: 14 });
      s += E(345, 45, 16, 14, { dolgu: 'paper', renk: 'muted' }) + X(345, 28, 'Pulmoner kapak', { a: 'middle', c: 'k m' });
      s += S.cizgi([[215, 80], [352, 102]].map((q) => T(q[0], q[1])), { renk: 'warn', kesik: true, w: 2 }) + X(250, 92, 'Krista', { c: 'k m' });
      s += hole('m', 135, 92, 13) + hole('s', 300, 74, 12) + hole('i', 140, 205, 15);
      [[215, 150, 9], [258, 190, 8], [225, 222, 9], [178, 182, 8], [282, 138, 7]].forEach(([x, y, r]) => { s += hole('u', x, y, r); });
      const lab = { m: [135, 124, 'Membranöz'], u: [250, 250, 'Müsküler'], s: [300, 56, 'Suprakristal'], i: [140, 232, 'İnlet'] }[k];
      s += X(lab[0], lab[1], lab[2], { a: 'middle', c: 'b a' });
      if (k === 's') { s += E(262, 26, 22, 8, { dolgu: 'crit-soft', renk: 'crit' }) + S.ok([T(262, 32), T(296, 66)], { renk: 'crit', w: 2.5 }) + (d ? '' : X(150, 20, '', {})); s += S.rozet(...T(250, 5), 'Aort yetersizliği', { w: 150, dolgu: 'crit-soft', renk: 'crit' }); }
      const L = d ? ['Küçük: medikal + EKG (sağ ventrikül', 'hipertrofisi) ve eko izlemi', 'Büyük: Eisenmenger’den önce cerrahi kapatma'] : ['Küçük: medikal + EKG (sağ ventrikül hipertrofisi) ve eko izlemi', 'Büyük: Eisenmenger’den önce cerrahi kapatma'];
      s += S.kutu(10, S.h - 12 - (L.length * 16 + 14), S.w - 20, L.length * 16 + 14, { yazi: L, yc: 'k', dolgu: 'ok-soft', renk: 'ok', lh: 16 });
      return s;
    },
    metin: (p) => VSDM[p.k] + (p.k === 's' ? '' : '')
  });

  /* ---------- 9. AVSD, PDA, PAPVR ---------- */
  VIZ.kl03g_diger = (el) => SEKIL.sahne(el, {
    vb: [640, 320], vbDar: [380, 520], hareket: true, sure: 12,
    secenek: { id: 'k', ad: 'Lezyon', liste: [{ d: 'v', ad: 'AV septal defekt' }, { d: 'p', ad: 'PDA' }, { d: 'a', ad: 'PAPVR' }] },
    ciz: (S, t, p) => {
      const { g, px, py, pw } = Z(S), k = p.k;
      let s = kalp(g, k === 'a' ? {} : {});
      let notes = [], roz = [];
      if (k === 'v') {
        s += S.cizgi(LP(g, [[22, 114], [180, 114]]), { renk: 'warn', w: 3 });
        s += ellg(g, 100, 114, 16, 9, { renk: 'accent', kesik: true, w: 2 });
        s += okg(g, [[140, 94], [66, 94]], 'crit', 3) + okg(g, [[140, 134], [66, 134]], 'crit', 3);
        s += akg(g, [[140, 94], [66, 94]], t, 'crit', { n: 3, hiz: 0.3, r: 3 }) + akg(g, [[140, 134], [66, 134]], t, 'crit', { n: 3, hiz: 0.3, r: 3 });
        s += okg(g, [[162, 132], [162, 102]], 'warn', 2.5) + okg(g, [[38, 132], [38, 102]], 'warn', 2.5);
        notes = ['Çok anormal AV kapaklar (sarı çizgi) ve iki düzeyde soldan sağa şant', 'Ok geri: mitral ve triküspit yetersizliği']; roz = ['Down sendromunda sık'];
      } else if (k === 'p') {
        s += PDA(g, { renk: 'accent-soft', cizgi: 'accent' }) + okg(g, [[108, 66], [92, 66]], 'crit', 2.5);
        notes = ['Aort ile ana pulmoner arter arasında kısa tüp; aorttan PA’ya şant']; roz = ['Prematürelerde kötüleşme nedeni', 'İleri yaşta torakoskopik kapatma'];
      } else {
        const gir = [[16, 84, 'Sağ atriyum', [[-26, 84], [16, 84]]], [24, 50, 'SVC', [[-26, 50], [24, 50]]], [6, 150, 'İVC', [[-26, 150], [6, 150]]], [58, 108, 'Koroner sinüs', [[-26, 108], [58, 108]]]];
        const ix = Math.floor(t / 3) % 4, sec = gir[ix];
        s += boru(g, sec[3], 'crit-soft', 9) + tx(g, -26, sec[3][0][1] - 10, 'Sağ akciğer', { c: 'k' });
        gir.forEach((q, j) => { const c = g.P(q[0], q[1]); s += S.daire(c[0], c[1], j === ix ? 6 : 4.5, { dolgu: j === ix ? 'crit' : 'paper', renk: j === ix ? 'crit' : 'muted', w: 1.4 }); });
        notes = ['Sağ akciğerden bir pulmoner ven dört yerden birine bağlanır (nokta). Şimdi: ' + sec[2]];
      }
      const lines = []; notes.forEach((z) => wrap(z, S.dar ? 46 : 28).forEach((m, i) => lines.push(i ? '   ' + m : '• ' + m)));
      s += satir(S, px, py, lines, { c: 'k' });
      s += rozetler(S, { px, pw, py }, roz, 'warn', py + lines.length * 19 + 22);
      return s;
    },
    metin: (p) => ({
      v: 'Şant önce soldan sağadır; pulmoner hipertansiyon arttıkça belirgin siyanozla Eisenmenger gelişir. [[K7 s. 786]]',
      p: 'Restriktif ya da restriktif olmayan soldan sağa şant; hedefler ASD ve VSD’deki gibi. [[K7 s. 786]]',
      a: 'Değişken soldan sağa şant; seyir genellikle mükemmel, sekundum ASD’ye benzer. Obstrüktif total anormal dönüş doğumdan hemen sonra acil cerrahidir. [[K7 s. 786]]'
    }[p.k])
  });

  /* ---------- 10. obstrüksiyon şantı sabitler ---------- */
  VIZ.kl03g_karmasik = (el) => SEKIL.sahne(el, {
    vb: [640, 320], vbDar: [380, 470], hareket: true, sure: 8,
    param: [{ id: 'ob', ad: 'Çıkış obstrüksiyonu', min: 0, max: 100, adim: 5, deger: 40, birim: '%' }, { id: 'o', ad: 'SVR/PVR oranı', min: 0.5, max: 3, adim: 0.1, deger: 1.5 }],
    ciz: (S, t, p) => {
      const { g, px, py, pw } = Z(S), ob = p.ob, at = ob >= 100;
      const nt = { RA: 'paper', RV: 'paper', LA: 'paper', LV: 'paper' };
      let s = kalp(g, { renk: nt, pos: { RV: [59, 126], LV: [141, 126] } });
      s += PDA(g, { soluk: !at, renk: 'accent-soft', cizgi: at ? 'accent' : 'muted' });
      s += daralma(g, ob / 100 * 6.5, 108);
      if (at) { s += tx(g, 100, 100, '', {}) + okg(g, [[108, 66], [92, 66]], 'accent', 3); s += rz(g, 56, 100, 'Atrezi', { w: 62, dolgu: 'warn-soft', renk: 'warn' }); }
      s += ellg(g, 100, 150, 5, 12, { renk: 'muted', kesik: true, w: 1.2 });
      const fw = ob / 100 * 10, v = (3 - p.o) / 2.5, vw = 10 * (1 - ob / 100) * Math.max(0, v);
      if (fw > 0.3) s += okg(g, [[44, 146], [158, 146]], 'basic', Math.max(1.5, fw));
      if (vw > 0.3 && !at) s += okg(g, [[44, 162], [158, 162]], 'basic', Math.max(1.5, vw), { soluk: true });
      s += akg(g, [[44, 154], [158, 154]], t, 'basic', { n: 4, hiz: 0.3, r: 3 });
      // gösterge
      const sw = S.dar ? 130 : 0;
      s += S.cizgi([[px, py + 10], [px + 38, py + 10]], { renk: 'basic', w: 6 }) + S.t(px + 48, py + 15, 'Sabit kısım', { c: 'k' });
      s += S.cizgi([[px + (S.dar ? 180 : 0), py + (S.dar ? 10 : 36)], [px + 38 + (S.dar ? 180 : 0), py + (S.dar ? 10 : 36)]], { renk: 'basic', w: 6, soluk: true }) + S.t(px + 48 + (S.dar ? 180 : 0), py + (S.dar ? 15 : 41), 'Değişken kısım', { c: 'k' });
      s += S.t(px, py + (S.dar ? 44 : 72), ['Obstrüksiyon: %' + ob, 'SVR/PVR: ' + S.f(p.o).replace('.', ',')], { c: 'k m', lh: 17 });
      if (at) { const r = gost(S, px, py + (S.dar ? 84 : 112), pw, 'Yaşam distal şanta bağlı: PDA, PFO, ASD ya da VSD', 'warn'); s += r.s; }
      return s;
    },
    metin: (p) => (p.ob < 30 ? 'Hafif obstrüksiyonda şantın miktarını SVR/PVR oranı etkiler. [[K7 s. 787]]' : p.ob < 100 ? 'Obstrüksiyon arttıkça şantın yönü ve büyüklüğü sabitlenir. [[K7 s. 787]]' : 'Atrezide şant atrezik kapağın proksimalinde ve tümüyle sabittir; distal şantta kan ters yönde akar. [[K7 s. 787]]')
  });

  /* ---------- 11. Fallot ---------- */
  const fAo = (g, col) => boru(g, [[103, 138], [111, 112], [111, 46], [132, 32], [158, 40]], col, 13);
  const fKalp = (g, o = {}) => kalp(g, Object.assign({ yok: ['Ao'], renk: { RV: 'warn-soft' }, cerceve: { RV: 'warn' }, gizle: ['RV'] }, o.k || {}));
  const fHeart = (g, aoCol, n) => fAo(g, aoCol).replace(/^/, '') ;
  function fallotHeart(g, aoCol, n, etiket) {
    let s = boru(g, [[103, 138], [111, 112], [111, 46], [132, 32], [158, 40]], aoCol, 13);
    s += kalp(g, { yok: ['Ao'], renk: { RV: 'warn-soft' }, cerceve: { RV: 'warn' }, gizle: ['RV'], etiket });
    // Ao borusu ventriküllerin arkasında kalmasın: tekrar çiz (üst kısım)
    s += hiper(g, etiket) + daralma(g, n, 108);
    s += boru(g, [[111, 110], [111, 46], [132, 32], [158, 40]], aoCol, 13);
    s += S0(g);
    return s;
  }
  const S0 = (g) => g.S.kutu(...g.P(96, 126), 8 * g.sc, 24 * g.sc, { r: 2, dolgu: 'accent-soft', renk: 'accent', kesik: true, w: 1.4 });
  VIZ.kl03g_fallot = (el) => SEKIL.adim(el, {
    vb: [640, 330], vbDar: [380, 500], oto: false,
    adimlar: [
      { ad: 'Dört bileşen', metin: 'En az %20–25’inde pulmoner stenoz, küçük bir kısmında supravalvüler obstrüksiyon da vardır; kapak sıklıkla biküspit, seyrek olarak atreziktir. [[K7 s. 787]]' },
      { ad: 'Sabit ve değişken şant', metin: 'Aorta hem oksijensiz hem oksijenli kan atılır. [[K7 s. 787]]' },
      { ad: 'Dinamik obstrüksiyon', metin: 'Sempatik tonus infundibüler obstrüksiyonu artırır; çok küçük hastalardaki hipersiyanotik nöbetlerden büyük olasılıkla bu sorumludur. [[K7 s. 787]]' },
      { ad: 'Cerrahi', metin: 'Palyasyonda pulmoner akımı artırmak için sentetik greft subklavyen arter ile aynı taraf pulmoner arter arasına konur. [[K7 s. 787–788]]' },
      { ad: 'Anestezi hedefleri', metin: 'Sağdan sola şant inhalasyon ajanlarının alımını yavaşlatır, intravenöz ajanların etkisini hızlandırabilir; oksijenlenme indüksiyondan sonra sıklıkla düzelir. [[K7 s. 788]]' },
      { ad: 'Hipersiyanotik nöbet', metin: 'Fenilefrin SVR’yi artırarak, sıvı hacmi koruyarak şantı azaltır; β-blokerler infundibüler spazmı çözebilir. [[K7 s. 788]] [[K7 s. 784]]' }
    ],
    ortak: (S, i, t) => {
      const d = S.dar;
      let s = '';
      if (i === 5) {
        const bx = (x, y, w, h, yz, c) => S.kutu(x, y, w, h, { yazi: yz, dolgu: c + '-soft', renk: c, lh: 16 });
        if (!d) {
          s += bx(10, 70, 150, 64, ['Hipersiyanotik', 'nöbet'], 'crit') + bx(210, 30, 210, 50, 'İntravenöz sıvı', 'ok') + bx(210, 124, 210, 50, ['Fenilefrin 5 mcg/kg i.v.'], 'ok') + bx(460, 62, 170, 80, ['β-bloker', '(ör. propranolol):', 'infundibüler spazm'], 'warn');
          s += S.ok([[160, 102], [185, 102], [185, 55], [208, 55]], { renk: 'muted' }) + S.ok([[185, 102], [185, 149], [208, 149]], { renk: 'muted' }) + S.ok([[420, 55], [440, 55], [440, 102], [458, 102]], { renk: 'muted' }) + S.ok([[420, 149], [440, 149], [440, 102]], { renk: 'muted' });
          s += S.kutu(10, 210, 620, 62, { yazi: ['Sıvı hacmi korur; fenilefrin SVR’yi artırarak şantı azaltır;', 'β-bloker infundibüler spazmı çözebilir'], yc: 'k', dolgu: 'paper', renk: 'line', lh: 17 });
        } else {
          s += bx(60, 10, 260, 50, ['Hipersiyanotik nöbet'], 'crit') + S.ok([[190, 60], [190, 84]], { renk: 'muted' }) + bx(10, 86, 175, 56, ['İntravenöz sıvı'], 'ok') + bx(195, 86, 175, 56, ['Fenilefrin', '5 mcg/kg i.v.'], 'ok');
          s += S.ok([[97, 142], [97, 166], [190, 166], [190, 184]], { renk: 'muted' }) + S.cizgi([[282, 142], [282, 166], [190, 166]], { renk: 'muted' });
          s += bx(40, 186, 300, 80, ['β-bloker', '(ör. propranolol):', 'infundibüler spazm'], 'warn');
          s += S.kutu(10, 292, 360, 62, { yazi: ['Sıvı hacmi korur; fenilefrin SVR’yi', 'artırarak şantı azaltır; β-bloker', 'infundibüler spazmı çözebilir'], yc: 'k', dolgu: 'paper', renk: 'line', lh: 17 });
        }
        return s;
      }
      if (i === 3) {
        const sc = d ? 0.8 : 1, y0 = 22;
        const g1 = G(S, d ? 6 : 40, y0 + (d ? 14 : 20), sc), g2 = G(S, d ? 196 : 350, y0 + (d ? 14 : 20), sc);
        s += fallotHeart(g1, 'accent-soft', 4, false);
        s += boru(g1, [[140, 38], [140, 2], [50, 2], [50, 38]], 'ok', 7);
        s += kalp(g2, { etiket: false, cerceve: {}, gizle: [] });
        s += boru(g2, [[111, 118], [111, 46], [132, 32], [158, 40]], 'crit-soft', 13) + kalp(g2, { etiket: false, yok: ['Ao'] }).slice(0, 0);
        s += g2.S.cizgi(LP(g2, [[100, 124], [100, 150]]), { renk: 'ok', w: 6 * sc });
        const ty = d ? 205 : 250;
        s += S.t(d ? 90 : 140, ty, 'a  Modifiye BTT şantı', { a: 'middle', c: 'b' }) + S.t(d ? 286 : 450, ty, 'b  Tam düzeltme', { a: 'middle', c: 'b' });
        s += S.t(d ? 205 : 350, ty + 24, d ? ['VSD yaması', 'İnfundibüler kas çıkarılmış', 'Gerekirse valvülotomi /', 'valvüloplasti'] : ['VSD yaması · infundibüler kas çıkarılmış', 'gerekirse valvülotomi/valvüloplasti'], { c: 'k', lh: 17 });
        s += S.t(d ? 10 : 40, ty + 24, ['Subklavyen arter →', 'aynı taraf pulmoner arter'], { c: 'k', lh: 17 });
        return s;
      }
      const { g, px, py, pw } = Z(S);
      const aoCol = i === 0 ? 'accent-soft' : i === 2 ? 'basic-soft' : 'accent-soft';
      s += fallotHeart(g, aoCol, i === 2 ? 6 : 3.5, true);
      if (i === 0) {
        [[1, 88, 100], [2, 30, 134], [3, 100, 134], [4, 111, 76]].forEach(([n, x, y]) => { s += rz(g, x, y, String(n), { w: 22, dolgu: 'warn-soft', renk: 'warn' }); });
        const L = ['1  Sağ ventrikül çıkış obstrüksiyonu (infundibüler stenoz, krista ventrikülaris)', '2  Sağ ventrikül hipertrofisi', '3  VSD', '4  Ata binen aort'];
        const lines = []; L.forEach((z) => wrap(z, d ? 46 : 28).forEach((m, k) => lines.push(k ? '    ' + m : m)));
        s += satir(S, px, py + 8, lines, { c: 'k' });
      } else if (i === 1) {
        s += okg(g, [[58, 158], [92, 148], [107, 128], [107, 80]], 'basic', 3) + okg(g, [[140, 158], [118, 140], [116, 90]], 'crit', 3);
        s += tx(g, 128, 62, 'karışık', { c: 'k a' });
        s += rozetler(S, { px, pw, py }, ['Sabit: obstrüksiyonun ağırlığı', 'Değişken: SVR ve PVR'], 'accent');
      } else if (i === 2) {
        const b = [[44, 96], [38, 110], [43, 110], [37, 124], [50, 106], [45, 106], [49, 96]];
        s += S.cizgi(LP(g, b), { renk: 'warn', dolgu: 'warn', w: 1 });
        s += rozetler(S, { px, pw, py }, ['Sempatik tonus ↑', 'İnfundibüler daralma ↑'], 'warn');
      } else if (i === 4) {
        let y = py;
        [['Hacim: koru', 'ok'], ['SVR: koru / ↑ (ketamin i.m./i.v.)', 'ok'], ['PVR: ↑’den kaçın (asidoz, yüksek hava yolu basıncı)', 'warn']].forEach(([m, c]) => { const r = gost(S, px, y, pw, m, c); s += r.s; y += r.h + 8; });
        s += S.t(px, y + 14, 'Histamin salgılatan gevşetici yok', { c: 'k m' });
      }
      return s;
    }
  });

  /* ---------- 12. triküspit atrezisi ve Fontan ---------- */
  VIZ.kl03g_fontan = (el) => SEKIL.adim(el, {
    vb: [640, 320], vbDar: [380, 430], hareket: true, oto: false,
    adimlar: [
      { ad: 'Doğum', metin: 'Siyanoz doğumda belirgindir, ağırlığı pulmoner akıma bağlıdır. [[K7 s. 788]]' },
      { ad: 'Modifiye BTT şantı', metin: 'Ağır siyanozda erken dönemde gerekir. [[K7 s. 788]]' },
      { ad: 'İki yönlü Glenn', metin: 'Bazı merkezlerde Fontan’dan önce ya da onun yerine yapılır. [[K7 s. 788]]' },
      { ad: 'Modifiye Fontan', metin: 'Sistemik venöz kan sağ ventrikül yardımı olmadan akciğerden sol atriyuma akar; başarısız Fontan’da kalp nakli gerekebilir. [[K7 s. 788]]' }
    ],
    ortak: (S, i, t) => {
      const { g, px, py, pw } = Z(S);
      const yok = i === 2 ? ['SVC'] : i === 3 ? ['SVC', 'IVC'] : [];
      let s = kalp(g, { kisa: true, yok, renk: { RV: 'line', PA: i === 0 ? 'accent-soft' : 'basic-soft' }, gizle: i === 1 ? ['PA', 'Ao'] : [], soluk: i === 1 ? {} : {} });
      if (i === 2 || i === 3) s += boru(g, [[24, 24], [24, 46]], 'basic-soft', 13);
      if (i === 3) s += boru(g, [[6, 184], [6, 46], [24, 46]], 'basic-soft', 13);
      // atrezi plağı ve PFO
      s += S.cizgi(LP(g, [[17, 114], [78, 114]]), { renk: 'warn', w: 6 * g.sc / 1.4 }) + tx(g, 47, 130, 'Atrezi', { a: 'middle', c: 'k b', renk: 'warn' });
      s += okg(g, [[70, 100], [134, 100]], 'basic', 2.5);
      if (i === 0) { s += PDA(g, { renk: 'accent-soft', cizgi: 'accent' }) + okg(g, [[92, 66], [108, 66]], 'accent', 2.5); }
      if (i === 1) { s += PDA(g, { soluk: true }) + boru(g, [[146, 38], [146, -4], [50, -4], [50, 38]], 'ok', 7); }
      if (i === 2) s += boru(g, [[24, 46], [50, 41]], 'ok', 8);
      if (i === 3) {
        s += boru(g, [[6, 150], [6, 46], [24, 46], [50, 41]], 'ok', 8);
        s += akg(g, [[6, 176], [6, 46], [24, 46], [50, 41], [70, 38]], t, 'basic', { n: 4, hiz: 0.18, r: 3 });
        s += akg(g, [[24, 30], [24, 46], [50, 41]], t, 'basic', { n: 2, hiz: 0.18, r: 3 });
      }
      const R = [['PGE1 infüzyonu: PDA açık', '± balon atriyal septostomi'], ['Greft: subklavyen → PA'], ['SVC doğrudan PA’ya'], ['Sistemik venöz basınç yüksek', 'PVR düşük', 'Sol atriyal basınç düşük']][i];
      s += rozetler(S, { px, pw, py }, R, i === 3 ? 'ok' : 'accent', S.dar ? py + 6 : py + 6);
      return s;
    }
  });

  /* ---------- 13. TGA, onarımlar, trunkus ---------- */
  VIZ.kl03g_tga = (el) => SEKIL.sahne(el, {
    vb: [640, 330], vbDar: [380, 500],
    secenek: { id: 'k', ad: 'Dolaşım ya da onarım', liste: [{ d: 't', ad: 'TGA (onarımsız)' }, { d: 'a', ad: 'Arteriyel switch' }, { d: 's', ad: 'Senning' }, { d: 'r', ad: 'Rastelli' }, { d: 'x', ad: 'Trunkus' }] },
    param: [{ id: 'v', ad: 'VSD var (0 yok, 1 var)', min: 0, max: 1, adim: 1, deger: 0 }],
    ciz: (S, t, p) => {
      const { g, px, py, pw } = Z(S), k = p.k;
      let s = '', not = [];
      if (k === 't') {
        s += kalp(g, { swap: true, renk: { Ao: 'basic-soft', PA: 'crit-soft' } });
        s += okg(g, [[70, 150], [88, 124], [88, 76]], 'basic', 3) + okg(g, [[141, 150], [111, 124], [111, 76]], 'crit', 3);
        s += PDA(g, { renk: 'accent-soft', cizgi: 'accent' }) + okg(g, [[108, 66], [92, 66]], 'accent', 2.5) + okg(g, [[66, 100], [134, 100]], 'accent', 2.5);
        if (p.v >= 1) s += okg(g, [[93, 138], [109, 138]], 'accent', 2.5) + ellg(g, 100, 138, 6, 10, { renk: 'accent', kesik: true });
        not = ['Sistemik döngü: vücut → sağ A → sağ V → Ao', 'Pulmoner döngü: akciğer → sol A → sol V → PA', 'Karışım: foramen ovale, PDA' + (p.v >= 1 ? ', VSD' : '')];
      } else if (k === 'a') {
        s += kalp(g, {});
        s += S.cizgi(LP(g, [[98, 92], [124, 92]]), { renk: 'warn', kesik: true, w: 2.5 }) + S.cizgi(LP(g, [[74, 90], [100, 90]]), { renk: 'warn', kesik: true, w: 2.5 });
        s += g.S.daire(...g.P(106, 104), 4 * g.sc, { dolgu: 'ok', renk: 'ok' }) + g.S.daire(...g.P(117, 104), 4 * g.sc, { dolgu: 'ok', renk: 'ok' });
        s += S.cizgi(LP(g, [[100, 124], [100, 150]]), { renk: 'ok', w: 6 });
        not = ['1  Büyük damarlar kesilir, yer değiştirir (Ao → sol V, PA → sağ V)', '2  Koroner arter düğmeleri eski PA köküne (yeni aort) taşınır', '3  VSD varsa yamayla kapatılır'];
      } else if (k === 's') {
        s += kalp(g, { swap: true, renk: { Ao: 'crit-soft', PA: 'basic-soft' } });
        s += okg(g, [[152, 96], [101, 108], [62, 138]], 'crit', 3) + okg(g, [[45, 96], [103, 108], [142, 138]], 'basic', 3);
        s += S.cizgi(LP(g, [[28, 84], [70, 80], [130, 104], [172, 96]]), { renk: 'ok', w: 4 });
        s += okg(g, [[70, 150], [88, 124], [88, 76]], 'crit', 3);
        not = ['Atriyum içinde baffle (yeşil çizgi): pulmoner venöz kan sağ ventriküle, sistemik venöz kan sol ventriküle yönlenir', 'Sağ ventrikül → aort'];
      } else if (k === 'r') {
        s += kalp(g, { swap: true, renk: { Ao: 'crit-soft', PA: 'basic-soft' } });
        s += S.cizgi(LP(g, [[104, 118], [118, 118]]), { renk: 'warn', w: 5 }) + S.cizgi(LP(g, [[98, 120], [104, 150]]), { renk: 'ok', w: 6 });
        s += S.cizgi(LP(g, [[104, 96], [118, 110]]), { renk: 'ink', w: 3 }) + S.cizgi(LP(g, [[118, 96], [104, 110]]), { renk: 'ink', w: 3 });
        s += boru(g, [[62, 120], [62, 60], [100, 60], [118, 50]], 'ok', 8);
        not = ['1  VSD yaması sol ventrikülü aorta bağlar', '2  Sol ventrikül çıkışında darlık (sarı); proksimal PA bağlanır (✕)', '3  Sağ V → PA kapaklı kondüit (yeşil)'];
      } else {
        s += kalp(g, { yok: ['Ao', 'PA'], renk: {} });
        s += boru(g, [[100, 120], [100, 62]], 'accent-soft', 15) + boru(g, [[100, 62], [132, 32], [158, 40]], 'accent-soft', 13) + boru(g, [[100, 70], [70, 52], [48, 56]], 'accent-soft', 13);
        s += tx(g, 120, 56, 'Trunkus', { c: 'k b' }) + ellg(g, 100, 138, 6, 12, { renk: 'accent', kesik: true });
        const ch = ['PVR ↓ → pulmoner akım ↑', 'kalp yetersizliği', 'tedavisizse: PVR ↑, siyanoz', 'Eisenmenger'];
        let y = py;
        ch.forEach((m, j) => { const r = gost(S, px, y, pw, m, j === 3 ? 'crit' : 'warn'); s += r.s; y += r.h + 8; if (j < 3) s += S.ok([[px + pw / 2, y - 7], [px + pw / 2, y + 1]], { renk: 'muted', w: 1.5 }); });
        not = [];
        s += satir(S, px, y + 8, wrap('Onarım: VSD yaması, PA gövdeden ayrılır, sağ V → PA kondüit', S.dar ? 46 : 31), { c: 'k m', lh: 17 });
      }
      if (k !== 'x') {
        // renk anahtarı
        const lg = [['basic', 'Oksijensiz'], ['crit', 'Oksijenli'], ['accent', 'Karışım']];
        lg.forEach(([c, m], j) => { const x = px + (S.dar ? j * 120 : 0), y = py + (S.dar ? 0 : j * 22); s += S.daire(x + 6, y, 6, { dolgu: c, renk: c }) + S.t(x + 18, y + 5, m, { c: 'k' }); });
        const ls = []; not.forEach((z) => wrap(z, S.dar ? 46 : 28).forEach((m, i) => ls.push(i ? '    ' + m : (/^\d/.test(m) ? m : '• ' + m))));
        s += satir(S, px, py + (S.dar ? 30 : 76), ls, { c: 'k' });
      }
      return s;
    },
    metin: (p) => ({
      t: 'Yaşam foramen ovale ve PDA üzerinden karışıma bağlıdır; VSD karışımı artırır, hipoksemiyi azaltır; genellikle PGE1 gerekir. [[K7 s. 789]]',
      a: 'Koroner arterler eski pulmoner arter köküne yeniden yerleştirilir; varsa VSD kapatılır. [[K7 s. 789]]',
      s: 'Arteriyel switch mümkün değilse; sağ ventrikül sistemik ventrikül olarak kalır. [[K7 s. 789]]',
      r: 'Fallot’u taklit eder ama obstrüksiyon sol ventrikül çıkışındadır. [[K7 s. 789]]',
      x: 'VSD üzerinde tek gövde; iki ventrikül de ona atar, PA dalları gövdeden çıkar. Doğumdan sonra PVR düşünce pulmoner akım artar. [[K7 s. 789]]'
    }[p.k])
  });

  /* ---------- 14. HLHS ---------- */
  VIZ.kl03g_hlhs = (el) => SEKIL.sahne(el, {
    vb: [640, 320], vbDar: [380, 460],
    secenek: { id: 'k', ad: 'Yaklaşım', liste: [{ d: 'd', ad: 'Doğal anatomi' }, { d: 'n', ad: 'Norwood' }, { d: 'h', ad: 'Hibrit' }] },
    ciz: (S, t, p) => {
      const { g, px, py, pw } = Z(S), k = p.k;
      const ng = k === 'n';
      let s = kalp(g, { kisa: true, yok: ['Ao'], renk: { LV: 'line', LA: 'line', PA: 'accent-soft' }, gizle: ng ? ['PA', 'Ao'] : [], pos: { LV: [141, 149] } });
      if (!ng) s += boru(g, V.Ao, 'accent-soft', 5);
      s += S.cizgi(LP(g, [[104, 118], [118, 118]]), { renk: 'warn', w: 5 });
      let not = [];
      if (k === 'd') {
        s += PDA(g, { renk: 'accent-soft', cizgi: 'accent' }) + okg(g, [[92, 66], [108, 66]], 'accent', 2.5);
        not = ['Sol V hipoplazik, aort kapağı atrezik (sarı)', 'Aort akımının tamamı ya da tamamına yakını PDA’dan'];
      } else if (k === 'n') {
        s += boru(g, [[88, 118], [88, 54], [100, 44], [132, 32], [158, 40]], 'accent-soft', 15, { cizgi: 'ok' });
        s += boru(g, [[146, 38], [146, -4], [50, -4], [50, 38]], 'ok', 7);
        not = ['Ana PA hipoplastik aortla birleşip yeni aort olur', 'Sağ V → yeni aort', 'BTT şantı PA dallarını besler'];
      } else {
        s += PDA(g, { renk: 'ok-soft', cizgi: 'ok' });
        for (let j = 0; j < 4; j++) s += S.cizgi(LP(g, [[92 + j * 5, 61], [97 + j * 5, 71]]), { renk: 'ok', w: 1.6 });
        s += okg(g, [[92, 66], [108, 66]], 'accent', 2.5);
        s += g.S.daire(...g.P(62, 39), 9 * g.sc, { dolgu: 'none', renk: 'warn', w: 4 }) + g.S.daire(...g.P(80, 47), 9 * g.sc, { dolgu: 'none', renk: 'warn', w: 4 });
        not = ['İki PA dalında bant (sarı halka): pulmoner akım ↓', 'PDA içinde stent (yeşil ağ): sistemik akım'];
      }
      const kaynak = { d: 'PDA', n: 'yeni aort', h: 'stentli PDA' }[k];
      s += S.rozet(px + (S.dar ? 120 : 119), py + 8, 'Aorta giden akım: ' + kaynak, { w: Math.min(pw, 30 * 7.6 + 16), dolgu: 'accent-soft', renk: 'accent' });
      const ls = []; not.forEach((z) => wrap(z, S.dar ? 46 : 28).forEach((m, i) => ls.push(i ? '    ' + m : '• ' + m)));
      s += satir(S, px, py + 40, ls, { c: 'k' });
      return s;
    },
    metin: (p) => ({
      d: 'Sol ventrikül ve çıkan aort hipoplaziktir; sistemik dolaşım PDA üzerinden pulmoner arterden beslenir. [[K7 s. 790]]',
      n: 'Ana pulmoner arter ve hipoplastik aort birleştirilerek yeni aort yapılır; sağ ventrikül sistemik pompadır. [[K7 s. 790]]',
      h: 'İki pulmoner dala bant konur, PDA stentle açık tutulur; sistemik akım stentli PDA’dan sağlanır. [[K7 s. 790]]'
    }[p.k])
  });
})();
