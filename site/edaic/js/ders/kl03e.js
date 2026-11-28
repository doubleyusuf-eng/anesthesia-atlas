(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak yardımcılar ---------- */
  const elp = (S, x, y, rx, ry, o = {}) => `<ellipse cx="${S.f(x)}" cy="${S.f(y)}" rx="${S.f(rx)}" ry="${S.f(ry)}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'ink')};stroke-width:${o.w || 1.6};opacity:${o.soluk ? 0.3 : 1}${o.kesik ? ';stroke-dasharray:5 4' : ''}"/>`;
  const kapali = (S, pts, o) => S.cizgi(pts.concat([pts[0]]), o);
  const sar = (s, n) => { const r = []; let c = ''; s.split(' ').forEach((w) => { if ((c + ' ' + w).trim().length > n) { r.push(c); c = w; } else c = (c + ' ' + w).trim(); }); if (c) r.push(c); return r; };
  const gs = (x, c, w, a) => a * Math.exp(-0.5 * ((x - c) / w) ** 2);
  const kisi = (S, x, y, o = {}) => S.daire(x, y - 24, 10, { dolgu: 'paper', renk: o.renk || 'ink' }) + S.cizgi([[x, y - 14], [x, y + 22]], { renk: o.renk || 'ink', w: 3 }) + S.cizgi([[x - 14, y - 4], [x, y], [x + 14, y - 4]], { renk: o.renk || 'ink', w: 3 }) + S.cizgi([[x - 10, y + 44], [x, y + 22], [x + 10, y + 44]], { renk: o.renk || 'ink', w: 3 });

  /* ---------- 1) değerlendirme: gövde şeması ---------- */
  const DEG = {
    sol: 'S3 galo ve pulmoner raller sol kalp yetersizliğini gösterir. [[K7 s. 755]]',
    sag: 'Juguler venöz dolgunluk, hepatojuguler reflü, hepatosplenomegali ve ayak ödemi sağ kalp yetersizliğini gösterir. [[K7 s. 755]]',
    noro: 'Nörolojik defisit çoğunlukla emboliktir ve belgelenmelidir; bazı kapak lezyonları tromboembolik olaylarla ilişkilidir. [[K7 s. 755]]',
    kc: 'Ağır ya da kronik sağ yetersizlikte pasif konjesyon karaciğer işlev bozukluğu yapar; karaciğer işlev testleri bunu gösterir. [[K7 s. 755–756]]',
    ort: 'Aşırı vazodilatör tedavi egzersiz kapasitesini bozar ve çoğu kez önce ortostatik hipotansiyonla belli olur. [[K7 s. 755]]'
  };
  function govde(S, g) {
    const cx = S.w / 2, d = 95;
    const sol = g === 'sol', sag = g === 'sag', noro = g === 'noro', kc = g === 'kc';
    let s = '';
    s += kapali(S, [[cx - 50, 72], [cx + 50, 72], [cx + 46, 195], [cx + 40, 210], [cx + 48, 300], [cx + 14, 300], [cx, 220], [cx - 14, 300], [cx - 48, 300], [cx - 40, 210], [cx - 46, 195]], { dolgu: 'paper', renk: 'muted', w: 2 });
    s += S.cizgi([[cx - 9, 55], [cx - 9, 72]], { renk: 'muted', w: 2 }) + S.cizgi([[cx + 9, 55], [cx + 9, 72]], { renk: 'muted', w: 2 });
    s += S.daire(cx, 34, 21, { dolgu: 'paper', renk: 'muted', w: 2 });
    s += elp(S, cx, 32, 13, 10, { dolgu: noro ? 'warn-soft' : 'basic-soft', renk: noro ? 'warn' : 'muted', soluk: !noro });
    s += elp(S, cx - 27, 108, 19, 30, { dolgu: sol ? 'crit-soft' : 'basic-soft', renk: sol ? 'crit' : 'muted', soluk: !sol });
    s += elp(S, cx + 27, 108, 19, 30, { dolgu: sol ? 'crit-soft' : 'basic-soft', renk: sol ? 'crit' : 'muted', soluk: !sol });
    s += elp(S, cx - 6, 120, 13, 16, { dolgu: 'clin-soft', renk: 'clin' }) + elp(S, cx + 10, 126, 15, 18, { dolgu: 'crit-soft', renk: 'crit' });
    s += elp(S, cx - 24, 162, 22, 13, { dolgu: sag || kc ? 'warn-soft' : 'basic-soft', renk: sag || kc ? 'warn' : 'muted', soluk: !(sag || kc), w: 2 });
    s += elp(S, cx + 30, 160, 10, 13, { dolgu: sag ? 'warn-soft' : 'basic-soft', renk: sag ? 'warn' : 'muted', soluk: !sag, w: 2 });
    s += S.cizgi([[cx - 9, 57], [cx - 9, 70]], { renk: sag ? 'crit' : 'muted', w: sag ? 5 : 2, soluk: !sag });
    [-26, 26].forEach((o) => { s += elp(S, cx + o, 290, 14, 5, { renk: sag ? 'crit' : 'muted', w: sag ? 3 : 1.6, soluk: !sag }); });
    if (sol) {
      s += S.cizgi([[cx - d + 30, 150], [cx - 33, 128]], { renk: 'crit', w: 1.5 }) + S.rozet(cx - d, 158, 'Raller', { dolgu: 'crit-soft', renk: 'crit' });
      s += S.cizgi([[cx + d - 30, 118], [cx + 24, 126]], { renk: 'crit', w: 1.5 }) + S.rozet(cx + d, 118, 'S3', { dolgu: 'crit-soft', renk: 'crit' });
    }
    if (sag) {
      s += S.cizgi([[cx - d + 28, 60], [cx - 12, 62]], { renk: 'crit', w: 1.5 }) + S.rozet(cx - d, 60, 'JVD', { dolgu: 'crit-soft', renk: 'crit' });
      s += S.cizgi([[cx - d + 28, 160], [cx - 42, 162]], { renk: 'crit', w: 1.5 }) + S.rozet(cx - d, 160, 'HJR', { dolgu: 'crit-soft', renk: 'crit' });
      s += S.cizgi([[cx + d - 28, 175], [cx + 36, 164]], { renk: 'crit', w: 1.5 }) + S.rozet(cx + d, 178, 'HSM', { dolgu: 'crit-soft', renk: 'crit' });
      s += S.cizgi([[cx - d + 28, 290], [cx - 42, 290]], { renk: 'crit', w: 1.5 }) + S.rozet(cx - d, 290, 'Ödem', { dolgu: 'crit-soft', renk: 'crit' });
    }
    if (noro) {
      s += S.ok([[cx + 14, 110], [cx + 44, 78], [cx + 28, 50]], { renk: 'warn', w: 3, kesik: true });
      s += S.rozet(cx + d, 70, 'Emboli', { dolgu: 'warn-soft', renk: 'warn' });
    }
    if (kc) s += S.cizgi([[cx - d + 28, 164], [cx - 44, 163]], { renk: 'warn', w: 1.5 }) + S.rozet(cx - d, 164, 'KCFT', { dolgu: 'warn-soft', renk: 'warn' });
    return s;
  }
  function ortostatik(S) {
    const L = S.w * 0.2, R = S.w * 0.78, cx = S.w / 2;
    let s = S.daire(L - 6, 175, 14, { dolgu: 'paper', renk: 'muted', w: 2 }) + S.kutu(L + 10, 163, 88, 24, { r: 12, dolgu: 'paper', renk: 'muted' });
    s += S.t(L + 40, 215, 'Yatar', { a: 'middle', c: 'b' });
    s += kisi(S, R, 150, { renk: 'muted' }) + S.t(R, 240, 'Ayakta', { a: 'middle', c: 'b' });
    s += S.ok([[L + 40, 150], [cx, 100], [R - 40, 120]], { renk: 'accent', w: 3 });
    s += S.kutu(cx - 55, 20, 110, 30, { yazi: 'Vazodilatör', dolgu: 'warn-soft', renk: 'warn' }) + S.ok([[cx, 52], [cx, 84]], { renk: 'warn', w: 2 });
    s += S.rozet(R, 70, 'Tansiyon ↓', { dolgu: 'crit-soft', renk: 'crit' });
    return s;
  }
  VIZ.kl03e_degerlendirme = (el) => SEKIL.sahne(el, {
    vb: [640, 330], vbDar: [360, 330], baslik: 'Kapak hastalığı olan hastada muayene bulguları',
    secenek: { id: 'g', ad: 'Bulgu grubu', liste: [{ d: 'sol', ad: 'Sol yetersizlik' }, { d: 'sag', ad: 'Sağ yetersizlik' }, { d: 'noro', ad: 'Nörolojik defisit' }, { d: 'kc', ad: 'Karaciğer' }, { d: 'ort', ad: 'Ortostatik hipotansiyon' }] },
    ciz: (S, t, p) => (p.g === 'ort' ? ortostatik(S) : govde(S, p.g)),
    metin: (p) => DEG[p.g]
  });

  /* ---------- 2) üfürümden karara ---------- */
  const UFU = [
    ['Üfürüm duyuldu', 'Üfürüm, darlık ya da yetersizlik olan dar açıklıktan hızlanarak geçen kandan doğar; daha önce saptanmamış bir üfürümü bazen anestezi ekibi bulur. [[K7 s. 756–757]]'],
    ['Asıl kaygı', 'Tanınmamış kritik aort darlığı bölgesel ya da genel anestezide hemodinamik kollapsa yol açabilir; 60 yaş üstü elektif cerrahi hastalarında aort darlığı sıklığı bir çalışmada %2,4 bulunmuştur. [[K7 s. 756]]'],
    ['Hekimle görüşme', 'Hastanın hekimiyle görüşmek ekokardiyografi gereğine karar vermeye yardım eder; ileri inceleme yalnız sonucu tedaviyi değiştirecekse istenir. [[K7 s. 756–757]]'],
    ['Ekokardiyografi', 'Birçok merkezde ekokardiyografi ameliyat öncesi alanda, çoğu kez anestezi ekibinden biri tarafından hemen yapılabilir; noninvaziv incelemeler çoğu kez kateterizasyonu gereksiz kılar. [[K7 s. 756–757]]'],
    ['5 soru', 'İleri inceleme bu beş soruyu yanıtlar; KAH kuşkusu varsa kateterizasyon yine gerekebilir. [[K7 s. 756]]']
  ];
  function ufZemin(S, i) {
    const ad = ['Üfürüm', 'Kaygı', 'Görüş', 'Eko', '5 soru']; let s = '';
    ad.forEach((a, k) => {
      const st = k === i ? 'a' : k < i ? 'g' : 'f';
      const o = { yazi: a, dolgu: st === 'a' ? 'accent-soft' : st === 'g' ? 'ok-soft' : 'paper', renk: st === 'a' ? 'accent' : st === 'g' ? 'ok' : 'line', soluk: st === 'f' };
      if (S.dar) { s += S.kutu(30, 8 + k * 46, 300, 34, o); if (k < 4) s += S.ok([[180, 43 + k * 46], [180, 53 + k * 46]], { renk: 'muted', soluk: k >= i }); }
      else { s += S.kutu(14 + k * 124, 14, 108, 44, o); if (k < 4) s += S.ok([[124 + k * 124, 36], [136 + k * 124, 36]], { renk: 'muted', soluk: k >= i }); }
    });
    return s;
  }
  VIZ.kl03e_ufurum = (el) => SEKIL.adim(el, {
    vb: [640, 300], vbDar: [360, 450], baslik: 'Yeni üfürümden karara', hareket: true, oto: false,
    ortak: (S, i) => ufZemin(S, i),
    adimlar: UFU.map(([ad, metin], i) => ({
      ad, metin,
      ciz: (S, t) => {
        const cx = S.w / 2, cy = S.dar ? 340 : 175; let s = '';
        if (i === 0) {
          const w1 = [[cx - 130, cy - 45], [cx - 20, cy - 45], [cx - 8, cy - 8]], w2 = [[cx + 8, cy - 8], [cx + 20, cy - 45], [cx + 130, cy - 45]];
          s += S.cizgi(w1, { w: 4, renk: 'muted' }) + S.cizgi(w2, { w: 4, renk: 'muted' });
          s += S.cizgi(w1.map((q) => [q[0], 2 * cy - q[1]]), { w: 4, renk: 'muted' }) + S.cizgi(w2.map((q) => [q[0], 2 * cy - q[1]]), { w: 4, renk: 'muted' });
          s += S.akis([[cx - 125, cy], [cx + 125, cy]], t, { n: 6, hiz: 0.5, renk: 'accent' });
          s += S.t(cx, cy - 58, 'Dar açıklık', { a: 'middle', c: 'b' }) + S.t(cx + 78, cy + 74, 'Hızlı akım, üfürüm', { a: 'middle', c: 'k m' });
        } else if (i === 1) {
          s += S.kutu(cx - (S.dar ? 160 : 230), cy - 15, 110, 34, { yazi: 'Bölgesel', dolgu: 'paper', renk: 'warn' }) + S.kutu(cx + (S.dar ? 50 : 120), cy - 15, 110, 34, { yazi: 'Genel', dolgu: 'paper', renk: 'warn' });
          s += S.ok([[cx - (S.dar ? 50 : 120), cy + 2], [cx - 42, cy + 2]], { renk: 'warn' }) + S.ok([[cx + (S.dar ? 50 : 120), cy + 2], [cx + 42, cy + 2]], { renk: 'warn' });
          s += S.rozet(cx, cy + 2, 'Kollaps?', { dolgu: 'crit-soft', renk: 'crit' });
          s += S.t(cx, cy + 56, 'Tanınmamış kritik aort darlığı', { a: 'middle', c: 'b' });
        } else if (i === 2) {
          const a = cx - (S.dar ? 85 : 120), b = cx + (S.dar ? 85 : 120);
          s += kisi(S, a, cy - 8, {}) + kisi(S, b, cy - 8, { renk: 'accent' }) + S.ok([[a + 24, cy - 8], [b - 24, cy - 8]], { renk: 'accent', cift: true });
          s += S.t(a, cy + 62, 'Anestezi ekibi', { a: 'middle', c: 'k' }) + S.t(b, cy + 62, 'Hastanın hekimi', { a: 'middle', c: 'k' });
        } else if (i === 3) {
          s += S.kutu(cx - 130, cy - 16, 66, 32, { yazi: 'Prob', dolgu: 'basic-soft', renk: 'basic' });
          s += kapali(S, [[cx - 64, cy], [cx + 70, cy - 60], [cx + 70, cy + 60]], { dolgu: 'accent-soft', renk: 'accent', w: 2 });
          s += S.daire(cx + 22, cy, 24, { dolgu: 'crit-soft', renk: 'crit' }) + S.t(cx, cy + 82, 'Ameliyat öncesi alanda, hemen', { a: 'middle', c: 'k' });
        } else {
          const x0 = S.dar ? 36 : cx - 120, y0 = S.dar ? 262 : 100;
          ['En önemli lezyon?', 'Lezyon ne kadar ağır?', 'Ventrikül işlevi?', 'Öteki bozuklukların önemi?', 'KAH kanıtı?'].forEach((q, k) => {
            s += S.kutu(x0, y0 + k * 30, 20, 20, { yazi: '✓', dolgu: 'ok-soft', renk: 'ok', r: 4, yc: 'k b' }) + S.t(x0 + 30, y0 + 15 + k * 30, q, { c: 'b' });
          });
        }
        return s;
      }
    }))
  });

  /* ---------- 3) MD akım ---------- */
  const KAPAK = { n: 2.2, b: 0.35, a: 0.25 };
  function mdModel(p) {
    const kap = p.k[0], af = p.k[1] === '1', a = KAPAK[kap];
    const d = S_clamp(0.75 - 0.0045 * (p.hr - 50), 0.35, 0.8);
    const q = p.co / (d * (af ? 0.75 : 1));
    const g = (q / a) ** 2;
    let fr = S_clamp(g / 60, 0, 1);
    if (kap === 'n') fr = Math.min(fr, 0.15);
    const la = S_clamp(0.1 + 0.9 * fr, 0, 1);
    return { kap, af, a, d, q, fr, la };
  }
  function S_clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  VIZ.kl03e_md_akim = (el) => SEKIL.sahne(el, {
    vb: [640, 320], vbDar: [360, 530], baslik: 'Mitral darlıkta diyastolik akım, gradyan ve sol atriyum basıncı', hareket: true,
    param: [{ id: 'hr', ad: 'Kalp hızı', min: 50, max: 140, adim: 1, deger: 70, birim: 'vuru/dk' }, { id: 'co', ad: 'Kalp debisi (göreli)', min: 1, max: 2, adim: 0.1, deger: 1 }],
    secenek: { id: 'k', ad: 'Kapak alanı ve ritim', liste: [{ d: 'n0', ad: 'Normal' }, { d: 'b0', ad: 'Belirgin MD' }, { d: 'a0', ad: 'Ağır MD' }, { d: 'n1', ad: 'Normal + AF' }, { d: 'b1', ad: 'Belirgin + AF' }, { d: 'a1', ad: 'Ağır + AF' }] },
    ciz: (S, t, p) => {
      const m = mdModel(p), P = (60 / p.hr) * 3, ph = (t % P) / P, sist = ph < 1 - m.d;
      const cx = 120, dar = S.dar, pw = dar ? 320 : 280;
      let s = `<g transform="translate(${dar ? 20 : 10},${dar ? 6 : 10})">`;
      s += elp(S, cx, 50, 46 + 22 * m.la, 34 + 12 * m.la, { dolgu: m.la > 0.6 ? 'crit-soft' : 'basic-soft', renk: m.la > 0.6 ? 'crit' : 'muted', w: 2 });
      s += elp(S, cx, 172, 56, 44, { dolgu: 'basic-soft', renk: 'muted', w: 2 });
      s += S.t(cx, 55, 'Sol atriyum', { a: 'middle', c: 'k' }) + S.t(cx, 190, 'Sol ventrikül', { a: 'middle', c: 'k' });
      s += S.t(cx + 62, 106, 'Mitral kapak', { c: 'k b' });
      const ow = m.kap === 'n' ? 40 : m.kap === 'b' ? 12 : 7, w = m.kap === 'n' ? 4 : 6;
      if (sist) {
        s += S.cizgi([[cx - 36, 106], [cx, 116]], { w, renk: 'ink' }) + S.cizgi([[cx + 36, 106], [cx, 116]], { w, renk: 'ink' });
      } else {
        s += S.cizgi([[cx - 36, 106], [cx - ow / 2, 136]], { w, renk: 'ink' }) + S.cizgi([[cx + 36, 106], [cx + ow / 2, 136]], { w, renk: 'ink' });
        s += S.akis([[cx, 40], [cx, 108], [cx, 168]], t, { n: 4, hiz: 0.25 + 0.3 * S_clamp(m.q / 7, 0, 1), renk: 'accent' });
      }
      if (m.af) s += S.daire(cx + 46 + 12 * m.la, 28, 9, { dolgu: 'crit', renk: 'paper', w: 2 }) + S.t(cx + 66 + 12 * m.la, 22, 'Trombüs', { c: 'k b', renk: 'crit' });
      s += '</g>';
      const px = dar ? 20 : 340, py = dar ? 236 : 14;
      s += `<g transform="translate(${px},${py})">`;
      s += S.t(0, 12, 'Bir kalp döngüsü (şematik)', { c: 'k m' });
      const ws = (1 - m.d) * pw;
      s += `<rect x="0" y="22" width="${S.f(ws)}" height="30" style="fill:${S.renk('line')}"/><rect x="${S.f(ws)}" y="22" width="${S.f(pw - ws)}" height="30" style="fill:${S.renk('accent-soft')}"/>`;
      if (!m.af) s += `<rect x="${S.f(pw - 0.2 * m.d * pw)}" y="22" width="${S.f(0.2 * m.d * pw)}" height="30" style="fill:${S.renk('ok')};opacity:.55"/>`;
      s += S.t(ws / 2, 42, 'Sistol', { a: 'middle', c: 'k' }) + S.t(ws + (pw - ws) / 2, 42, 'Diyastol', { a: 'middle', c: 'k' });
      s += S.cizgi([[ph * pw, 18], [ph * pw, 56]], { renk: 'ink', w: 2.5 });
      s += S.t(0, 74, m.af ? 'Atriyal sistol: yok (AF)' : 'Yeşil: atriyal sistol', { c: 'k', renk: m.af ? 'crit' : 'ok' });
      if (m.af) s += S.rozet(pw / 2, 96, 'Atriyal katkı %20–30 kayıp', { dolgu: 'crit-soft', renk: 'crit' });
      const bars = [['Diyastolik akım hızı', S_clamp(m.q / 8, 0, 1)], ['Transvalvüler gradyan', m.fr], ['Sol atriyum basıncı', m.la]];
      bars.forEach(([ad, v], k) => {
        const y = 128 + k * 50, bad = k > 0 && v > 0.6;
        s += S.t(0, y, ad, { c: 'k' }) + `<rect x="0" y="${y + 8}" width="${pw}" height="16" rx="4" style="fill:${S.renk('line')};opacity:.5"/><rect x="0" y="${y + 8}" width="${S.f(Math.max(4, v * pw))}" height="16" rx="4" style="fill:${S.renk(bad ? 'crit' : 'accent')}"/>`;
      });
      if (m.la > 0.7) s += S.rozet(pw / 2, 276, 'Pulmoner ödem riski', { dolgu: 'crit-soft', renk: 'crit' });
      return s + '</g>';
    },
    metin: (p) => {
      const m = mdModel(p);
      let s = 'Kalp hızı arttıkça diyastol kısalır; aynı hacim daha kısa sürede geçmek zorunda kalır ve gradyan yükselir. [[K7 s. 757–758]]';
      if (m.af) s += ' Atriyal sistolün kaybı aynı debi için daha yüksek diyastolik akım gerektirir; atriyumdaki staz sol atriyal apendikste trombüs oluşturur. [[K7 s. 758]]';
      if (m.kap === 'n') s += ' Normal 4–6 cm² kapakta anlamlı gradyan oluşmaz; belirtiler alan 1,5 cm²’nin altına inince başlar. [[K7 s. 757]]';
      return s;
    }
  });

  /* ---------- 4) MD zinciri ---------- */
  const ZIN = [
    ['Akciğer kapilleri', 'Sol atriyum basıncının ani artışı kapillerlere iletilir; ortalama kapiller basınç belirgin yükselirse transüdasyon pulmoner ödem yapar. [[K7 s. 758]]'],
    ['Pulmoner damarlar', 'Kronik artışı lenf akımı bir süre dengeler; sonunda PVR geri dönüşsüz artar, pulmoner hipertansiyon gelişir; kompliyans azalır, solunum işi artar. [[K7 s. 758]]'],
    ['Sağ kalp', 'Sağ ventrikül art yükü arttıkça RV yetersizliği gelişir; belirgin genişleme triküspit ya da pulmoner yetersizlik yapar. [[K7 s. 758]]'],
    ['Emboli', 'MD ile AF’de embolik olaylar sıktır; pıhtı çoğunlukla beyne gider. [[K7 s. 758]]'],
    ['Ağrı ve ses', 'Göğüs ağrısı KAH olmadan %10–15 hastada görülür (koroner emboli ya da akut RV basınç yüklenmesi olabilir); genişlemiş LA sol rekürren laringeal siniri sıkıştırıp ses kısıklığı yapabilir. [[K7 s. 758]]'],
    ['Az dolan LV', 'LV kronik olarak az dolar; nöraksiyel ya da genel anestezinin vazodilatasyonu venöz göllenmeyle LV dolumunu azaltıp kollaps yapabilir. LV işlevi çoğu hastada korunur, %25’e varan hastada bozuktur. [[K7 s. 758–759]]']
  ];
  function zincirZemin(S, i) {
    const cx = S.w / 2, lx = S.dar ? 85 : 150, h = S.h;
    let s = '';
    [-1, 1].forEach((k) => { s += elp(S, cx + k * lx, 105, S.dar ? 50 : 58, 36, { dolgu: i === 0 && k === 1 ? 'accent-soft' : 'basic-soft', renk: 'muted' }); });
    s += S.t(cx - lx, 70, 'Akciğer', { a: 'middle', c: 'k m' }) + (i === 0 ? '' : S.t(cx + lx, 70, 'Akciğer', { a: 'middle', c: 'k m' }));
    s += elp(S, cx, 30, 36, 20, { dolgu: i === 3 ? 'crit-soft' : 'basic-soft', renk: i === 3 ? 'crit' : 'muted' }) + S.t(cx, 35, 'Beyin', { a: 'middle', c: 'k' });
    s += S.cizgi([[cx - lx, 125], [cx - 30, 148], [cx + 25, 170]], { renk: 'muted', w: 3 }) + S.cizgi([[cx + lx, 125], [cx + 72, 150]], { renk: 'muted', w: 3 });
    s += elp(S, cx - 52, 175, 28, 24, { dolgu: 'clin-soft', renk: 'clin', w: 2 }) + elp(S, cx + 55, 172, 36, 28, { dolgu: 'crit-soft', renk: 'crit', w: 2 });
    s += elp(S, cx - 42, 235, i === 2 ? 38 : 30, i === 2 ? 46 : 38, { dolgu: 'clin-soft', renk: i === 2 ? 'crit' : 'clin', w: i === 2 ? 3 : 2 });
    s += elp(S, cx + 48, 240, i === 5 ? 22 : 32, i === 5 ? 26 : 40, { dolgu: 'crit-soft', renk: 'crit', w: 2 });
    s += S.t(cx - 52, 179, 'RA', { a: 'middle', c: 'k' }) + S.t(cx + 55, 176, 'LA', { a: 'middle', c: 'k b' }) + S.t(cx - 42, 240, 'RV', { a: 'middle', c: 'k' });
    if (i !== 5) s += S.t(cx + 48, 245, 'LV', { a: 'middle', c: 'k' });
    return s;
  }
  VIZ.kl03e_md_zincir = (el) => SEKIL.adim(el, {
    vb: [640, 380], vbDar: [360, 470], baslik: 'Mitral darlıkta sol atriyumdan yayılan sonuçlar', hareket: true, oto: false,
    ortak: (S, i) => zincirZemin(S, i),
    adimlar: ZIN.map(([ad, metin], i) => ({
      ad, metin,
      ciz: (S, t) => {
        const cx = S.w / 2, lx = S.dar ? 85 : 150; let s = '';
        if (i === 0) {
          s += S.akis([[cx + 55, 172], [cx + 72, 150], [cx + lx, 125]], t, { n: 4, hiz: 0.35 });
          [[-18, 112], [8, 120], [-6, 98], [20, 104]].forEach((q) => { s += S.daire(cx + lx + q[0], q[1], 3.5, { dolgu: 'accent', renk: 'paper', w: 1 }); });
          s += S.t(cx + lx, 66, 'Transüdasyon', { a: 'middle', c: 'k b', renk: 'accent' });
        } else if (i === 1) {
          s += S.cizgi([[cx + lx - 34, 112], [cx + lx + 34, 100]], { renk: 'crit', w: 7 }) + S.rozet(cx + lx, 150, 'PVR ↑', { dolgu: 'crit-soft', renk: 'crit' });
        } else if (i === 2) {
          s += S.ok([[cx - 48, 214], [cx - 48, 194]], { renk: 'crit', w: 3 }) + S.ok([[cx - 28, 205], [cx - 60, 150]], { renk: 'crit', w: 3 });
          s += S.t(cx, 312, 'Triküspit / pulmoner yetersizlik', { a: 'middle', c: 'b' });
        } else if (i === 3) {
          s += S.daire(cx + 88, 150, 8, { dolgu: 'crit', renk: 'paper', w: 2 }) + S.ok([[cx + 92, 142], [cx + 110, 76], [cx + 36, 36]], { renk: 'crit', w: 3, kesik: true });
          s += S.t(cx, 312, ['Pulmoner emboli / enfarktüs', 'Hemoptizi', 'Yineleyen bronşit'], { a: 'middle', c: 'b' });
        } else if (i === 4) {
          s += S.cizgi([[cx + 46, 146], [cx + 30, 100], [cx + 12, 62]], { renk: 'warn', w: 3 }) + S.daire(cx + 46, 146, 7, { dolgu: 'warn', renk: 'paper', w: 2 });
          s += S.t(cx + 24, 66, 'Ses kısıklığı', { c: 'b', renk: 'warn' });
          s += S.rozet(cx, 314, '%10–15', { dolgu: 'warn-soft', renk: 'warn' }) + S.t(cx, 346, 'Göğüs ağrısı, KAH olmadan', { a: 'middle', c: 'b' });
        } else {
          const y = S.h - 84;
          s += S.kutu(cx - 55, y, 110, 38, { yazi: 'Bacaklar', dolgu: 'basic-soft', renk: 'muted', yc: 'k b' });
          [[-30, 28], [-12, 30], [8, 28], [26, 30]].forEach((q) => { s += S.daire(cx + q[0], y + q[1], 3.5, { dolgu: 'accent', renk: 'paper', w: 1 }); });
          s += S.akis([[cx, 292], [cx, y - 2]], t, { n: 3, hiz: 0.3 });
          s += S.rozet(cx, S.h - 22, 'Vazodilatasyon → kollaps', { dolgu: 'crit-soft', renk: 'crit' });
        }
        return s;
      }
    }))
  });

  /* ---------- 5) izler ---------- */
  const dalga = {
    kama: (x) => 0.3 + gs(x, 0.12, 0.035, 0.16) + gs(x, 0.26, 0.02, 0.05) - gs(x, 0.34, 0.04, 0.08) + gs(x, 0.56, 0.05, 0.14) - gs(x, 0.8, 0.05, 0.12),
    kamaMD: (x) => 0.42 + gs(x, 0.12, 0.035, 0.4) + gs(x, 0.26, 0.02, 0.04) - gs(x, 0.34, 0.04, 0.06) + gs(x, 0.56, 0.06, 0.16) - gs(x, 0.82, 0.09, 0.04),
    cvp: (x) => 0.25 + gs(x, 0.12, 0.035, 0.12) + gs(x, 0.26, 0.02, 0.04) - gs(x, 0.34, 0.04, 0.07) + gs(x, 0.56, 0.05, 0.1) - gs(x, 0.8, 0.05, 0.1),
    cvpTY: (x) => 0.3 + gs(x, 0.12, 0.035, 0.1) + gs(x, 0.42, 0.13, 0.32) - gs(x, 0.84, 0.05, 0.13),
    ekg: (x) => 0.35 + gs(x, 0.125, 0.03, 0.12) - gs(x, 0.27, 0.006, 0.04) + gs(x, 0.3, 0.012, 0.55) - gs(x, 0.325, 0.01, 0.1) + gs(x, 0.55, 0.06, 0.12),
    ekgMD: (x) => 0.35 + gs(x, 0.105, 0.018, 0.12) + gs(x, 0.15, 0.018, 0.12) - gs(x, 0.27, 0.006, 0.04) + gs(x, 0.3, 0.012, 0.55) - gs(x, 0.325, 0.01, 0.1) + gs(x, 0.55, 0.06, 0.12)
  };
  const IZ = {
    kama: { ad: 'Kama basıncı (sinüs ritmi)', n: 'kama', m: 'kamaMD', metin: 'Sinüs ritminde kama basıncında belirgin a dalgası ve küçülmüş y inişi görülür; kama basıncı LV diyastol sonu basıncını değil kapak boyunca gradyanı yansıtır. [[K7 s. 760]]' },
    cvp: { ad: 'Santral venöz basınç', n: 'cvp', m: 'cvpTY', metin: 'Belirgin cv dalgası genellikle ikincil triküspit yetersizliğini gösterir. [[K7 s. 760]]' },
    ekg: { ad: 'EKG (sinüs ritmi)', n: 'ekg', m: 'ekgMD', metin: 'Sinüs ritmindeki hastada EKG’de çentikli P dalgası tipiktir. [[K7 s. 760]]' }
  };
  VIZ.kl03e_md_iz = (el) => SEKIL.sahne(el, {
    vb: [640, 300], vbDar: [360, 380], baslik: 'Mitral darlıkta kama basıncı, santral venöz basınç ve EKG izleri', hareket: true, sure: 4, dongu: false,
    secenek: { id: 'z', ad: 'İz', liste: [{ d: 'kama', ad: 'Kama basıncı' }, { d: 'cvp', ad: 'Santral venöz basınç' }, { d: 'ekg', ad: 'EKG' }] },
    ciz: (S, t, p) => {
      const c = IZ[p.z], u = Math.min(1, t / 3.2), X0 = 26, X1 = S.w - 26, bw = (X1 - X0) / 2, yb = S.dar ? 330 : 262, H = S.dar ? 210 : 170;
      const X = (b, ph) => X0 + (b + ph) * bw, Y = (v) => yb - v * H;
      let s = kapali(S, [[6, 6], [S.w - 6, 6], [S.w - 6, S.h - 6], [6, S.h - 6]], { dolgu: 'paper', renk: 'line', w: 2 });
      for (let k = 1; k < 8; k++) s += S.cizgi([[X0 + (k * (X1 - X0)) / 8, 40], [X0 + (k * (X1 - X0)) / 8, yb + 8]], { renk: 'line', w: 1, soluk: true });
      s += S.t(X0, 28, c.ad, { c: 'b' }) + S.t(S.w - 14, 28, 'kesik: normal', { a: 'end', c: 'k m' });
      const N = 240, norm = [], abn = [];
      for (let k = 0; k <= N; k++) { const b = (2 * k) / N, bt = Math.min(1, Math.floor(b)), ph = b - bt; if (b <= 2 * u) { abn.push([X(bt, ph), Y(dalga[c.m](ph))]); } norm.push([X(bt, ph), Y(dalga[c.n](ph))]); }
      s += S.cizgi(norm, { renk: 'muted', w: 2, kesik: true, soluk: false });
      if (abn.length > 1) s += S.cizgi(abn, { renk: p.z === 'cvp' ? 'clin' : p.z === 'kama' ? 'crit' : 'accent', w: 3.5 });
      const L = (ph, ad, v, o = {}) => (u * 2 >= ph ? S.t(X(0, ph), Y(v) + (o.alt || -10), ad, { a: 'middle', c: 'b', renk: o.renk }) : '');
      if (p.z === 'kama') {
        s += L(0.12, 'a', dalga.kamaMD(0.12), { renk: 'crit' }) + L(0.26, 'c', dalga.kamaMD(0.26), { renk: 'muted' }) + L(0.34, 'x', dalga.kamaMD(0.34), { alt: 20, renk: 'muted' }) + L(0.56, 'v', dalga.kamaMD(0.56), { renk: 'muted' }) + L(0.82, 'y', dalga.kamaMD(0.82), { alt: 22, renk: 'warn' });
        if (u > 0.2) s += S.t(X(0, 0.12) + 14, Y(0.9) - 6, 'a yüksek', { c: 'k b', renk: 'crit' });
        if (u > 0.85) s += S.t(X(0, 0.82), Y(0.18) + 40, 'y sığ, yavaş', { a: 'middle', c: 'k b', renk: 'warn' });
      } else if (p.z === 'cvp') {
        s += L(0.12, 'a', dalga.cvpTY(0.12), { renk: 'muted' }) + L(0.42, 'cv', dalga.cvpTY(0.42), { renk: 'clin' }) + L(0.84, 'y', dalga.cvpTY(0.84), { alt: 20, renk: 'muted' });
        if (u > 0.4) s += S.t(X(0, 0.42), Y(0.7) - 22, 'c ve v birleşti', { a: 'middle', c: 'k b', renk: 'clin' });
      } else if (u * 2 >= 0.2) {
        s += S.daire(X(0, 0.127), Y(0.43), 22, { dolgu: 'none', renk: 'warn', w: 3 }) + S.t(X(0, 0.127), Y(0.43) - 32, 'P çentikli', { a: 'middle', c: 'b', renk: 'warn' });
      }
      return s;
    },
    metin: (p) => IZ[p.z].metin
  });

  /* ---------- 6) yönetim karar ağacı ---------- */
  const YON = [
    { d: 'tasi', ad: 'Taşikardi', mud: 'Anesteziyi opioidle derinleştir (meperidin hariç) ya da β-bloker ver: esmolol, metoprolol.', ger: 'Diyastol uzar, LV dolar, gradyan düşer.', k: '[[K7 s. 760]]' },
    { d: 'af', ad: 'AF, hızlı yanıt', mud: 'Ventrikül hızını denetle.', ger: 'Atriyal katkı yok; dolum yalnız diyastol süresine bağlı.', k: '[[K7 s. 758]] [[K7 s. 761]]' },
    { d: 'svt', ad: 'Ani SVT, bozulma', mud: 'Kardiyoversiyon.', ger: 'Ani SVT belirgin hemodinamik bozulmaya yol açıyor.', k: '[[K7 s. 761]]', kritik: true },
    { d: 'hipo', ad: 'İndüksiyon sonrası hipotansiyon', mud: 'Fenilefrin kullan (efedrin değil); vazopressin ya da norepinefrin de olur.', ger: 'Fenilefrinin β-agonist etkisi yoktur, taşikardi yapmaz.', k: '[[K7 s. 760–761]]' },
    { d: 'sivi', ad: 'Sıvı yönetimi', mud: 'İnvaziv izlem, TEE ya da noninvaziv debi monitörü kullan; sıvıyı dikkatle ver.', ger: 'Fazlası pulmoner ödem, azı LV’yi boş bırakır.', k: '[[K7 s. 760]]' }
  ];
  const YNOT = 'Nöraksiyel blok: epidural, yavaş sempatik blok nedeniyle kuramsal olarak daha kolay yönetilir.';
  VIZ.kl03e_md_yonetim = (el) => SEKIL.sahne(el, {
    vb: [640, 340], vbDar: [360, 560], baslik: 'Mitral darlık hastasında ameliyathane kararları',
    secenek: { id: 'y', ad: 'Durum', liste: [{ d: 'tasi', ad: 'Taşikardi' }, { d: 'af', ad: 'AF' }, { d: 'svt', ad: 'Ani SVT' }, { d: 'hipo', ad: 'Hipotansiyon' }, { d: 'sivi', ad: 'Sıvı' }] },
    ciz: (S, t, p) => {
      const sel = YON.findIndex((q) => q.d === p.y), Y = YON[sel], dar = S.dar, wr = dar ? 33 : 40;
      let s = '';
      if (!dar) {
        s += S.kutu(10, 110, 108, 64, { yazi: ['MD hastası,', 'anestezi altında'], dolgu: 'basic-soft', renk: 'basic', yc: 'k b' });
        YON.forEach((q, k) => {
          const yc = 33 + k * 52, a = k === sel;
          s += S.cizgi([[118, 142], [134, 142], [134, yc], [150, yc]], { renk: a ? 'accent' : 'line', w: a ? 2.5 : 1.5, soluk: !a });
          s += S.kutu(150, yc - 19, 156, 38, { yazi: q.ad.length > 18 ? sar(q.ad, 17) : q.ad, lh: 15, dolgu: a ? 'accent-soft' : 'paper', renk: a ? 'accent' : 'line', soluk: !a, yc: 'k b' });
        });
        const yc = 33 + sel * 52;
        s += S.ok([[306, yc], [320, yc], [320, 79], [336, 79]], { renk: 'accent', w: 2.5 });
        s += S.kutu(336, 14, 294, 130, { dolgu: Y.kritik ? 'crit-soft' : 'ok-soft', renk: Y.kritik ? 'crit' : 'ok' }) + S.t(348, 34, 'Müdahale', { c: 'k m' }) + S.t(348, 58, sar(Y.mud, wr - 4), { c: 'b', lh: 18 });
        s += S.ok([[483, 146], [483, 166]], { renk: 'muted' });
        s += S.kutu(336, 170, 294, 96, { dolgu: 'paper', renk: 'line' }) + S.t(348, 190, 'Gerekçe', { c: 'k m' }) + S.t(348, 214, sar(Y.ger, wr - 4), { lh: 18 });
        s += S.kutu(10, 282, 620, 48, { dolgu: 'paper', renk: 'line', kesik: true }) + S.t(24, 304, sar(YNOT, 78), { c: 'k', lh: 17 });
      } else {
        s += S.kutu(10, 6, 340, 30, { yazi: 'MD hastası, anestezi altında', dolgu: 'basic-soft', renk: 'basic', yc: 'k b' });
        YON.forEach((q, k) => { const a = k === sel; s += S.kutu(10, 48 + k * 38, 340, 30, { yazi: q.ad, dolgu: a ? 'accent-soft' : 'paper', renk: a ? 'accent' : 'line', soluk: !a, yc: 'k b' }); });
        s += S.ok([[180, 238], [180, 256]], { renk: 'accent', w: 2.5 });
        const ml = sar(Y.mud, wr + 1), gl = sar(Y.ger, wr + 1);
        s += S.kutu(10, 260, 340, 34 + ml.length * 19, { dolgu: Y.kritik ? 'crit-soft' : 'ok-soft', renk: Y.kritik ? 'crit' : 'ok' }) + S.t(22, 280, 'Müdahale', { c: 'k m' }) + S.t(22, 302, ml, { c: 'b', lh: 19 });
        const y2 = 260 + 34 + ml.length * 19 + 12;
        s += S.kutu(10, y2, 340, 34 + gl.length * 19, { dolgu: 'paper', renk: 'line' }) + S.t(22, y2 + 20, 'Gerekçe', { c: 'k m' }) + S.t(22, y2 + 42, gl, { lh: 19 });
        const y3 = y2 + 34 + gl.length * 19 + 12, nl = sar(YNOT, wr + 2);
        s += S.kutu(10, y3, 340, 20 + nl.length * 17, { dolgu: 'paper', renk: 'line', kesik: true }) + S.t(22, y3 + 20, nl, { c: 'k', lh: 17 });
      }
      return s;
    },
    metin: (p) => { const Y = YON.find((q) => q.d === p.y); return `<b>${Y.ad}.</b> ${Y.mud} ${Y.ger} ${Y.k}`; }
  });

  /* ---------- 7) MY sınıflaması ---------- */
  const SIN = {
    kr: { ad: 'Kronik', md: ['Romatizmal ateş (çoğu kez MD ile)', 'Kapak aygıtının konjenital ya da gelişimsel bozukluğu', 'Anulusun genişlemesi, yıkımı ya da kireçlenmesi'], metin: 'Kronik MY çoğunlukla romatizmal ateşin (sıklıkla eşlik eden MD ile), kapak aygıtının konjenital ya da gelişimsel bozukluğunun veya anulusun genişlemesi, yıkımı ya da kireçlenmesinin sonucudur. [[K7 s. 761]]' },
    ak: { ad: 'Akut', md: ['Miyokart iskemisi ya da enfarktüsü: papiller kas işlev bozukluğu, korda yırtılması', 'İnfektif endokardit', 'Göğüs travması'], metin: 'Akut MY genellikle miyokart iskemisi ya da enfarktüsüne (papiller kas işlev bozukluğu veya korda tendinea yırtılması), infektif endokardite ya da göğüs travmasına bağlıdır. [[K7 s. 761]]' },
    pr: { ad: 'Primer', kutu: 'Kapak aygıtının en az bir bileşeni bozuk: yapıyı düzeltmek hastalığı düzeltir.', metin: 'ACC/AHA’ya göre kapak aygıtının bir ya da birkaç bileşeni kapak yetersizliğine katkıda bulunuyorsa MY primerdir; kapağın yapısını düzeltmek altta yatan hastalık sürecini de düzeltir. [[K7 s. 761]]' },
    se: { ad: 'Sekonder', kutu: 'Ventrikül genişlemesi koaptasyonu engeller: onarım tek başına küratif değil; altta yatan hastalık da tedavi edilir.', metin: 'ACC/AHA, ventrikül genişlemesi yaprakçıkların koaptasyonunu engelliyorsa MY’yi sekonder sayar; bu durumda kapak onarımı tek başına küratif değildir, altta yatan hastalık sürecine de yönelmek gerekir. [[K7 s. 761]]' }
  };
  function aygit(S, g, ox, oy) {
    const cx = 130, V = 'ink', W = (c) => (c ? 'warn' : 'ink');
    const kr = g === 'kr', ak = g === 'ak', pr = g === 'pr', se = g === 'se';
    const yap = kr || pr, rx = se ? 124 : 104, gap = se ? 15 : 7;
    let s = `<g transform="translate(${ox},${oy})">`;
    s += elp(S, cx, 168, rx, 88, { dolgu: 'basic-soft', renk: 'muted', w: 2 }) + elp(S, cx, 38, 80, 30, { dolgu: 'basic-soft', renk: 'muted', w: 2 });
    s += S.t(cx, 24, 'Sol atriyum', { a: 'middle', c: 'k m' }) + S.t(cx, 232, 'Sol ventrikül', { a: 'middle', c: 'k m' });
    s += S.daire(cx - 64, 100, 6, { dolgu: kr ? 'warn' : 'paper', renk: kr ? 'warn' : V, w: 2 }) + S.daire(cx + 64, 100, 6, { dolgu: kr ? 'warn' : 'paper', renk: kr ? 'warn' : V, w: 2 });
    s += S.cizgi([[cx - 64, 100], [cx - 30, 112], [cx - gap, 126]], { renk: W(yap), w: 5 }) + S.cizgi([[cx + 64, 100], [cx + 30, 112], [cx + gap, 126]], { renk: W(yap), w: 5 });
    const my = ak ? 'crit' : 'muted', pmx = se ? [78, 182] : [96, 164];
    pmx.forEach((px, k) => {
      s += S.kutu(px - 15, 178, 30, 40, { dolgu: ak ? 'crit-soft' : 'warn-soft', renk: ak ? 'crit' : 'muted', r: 12 });
      const tip = [k ? cx + gap : cx - gap, 126];
      if (ak && k === 0) s += S.cizgi([[tip[0], tip[1]], [px + 8, 148]], { renk: 'crit', w: 2 }) + S.cizgi([[px + 2, 162], [px, 180]], { renk: 'crit', w: 2 });
      else s += S.cizgi([tip, [px, 180]], { renk: ak ? 'crit' : 'muted', w: 1.6 });
    });
    if (ak) s += S.t(cx - 62, 160, 'Kopuk korda', { a: 'end', c: 'k b', renk: 'crit' });
    if (se) s += S.t(cx, 148, 'Koaptasyon boşluğu', { a: 'middle', c: 'k b', renk: 'warn' });
    return s + '</g>';
  }
  VIZ.kl03e_my_siniflama = (el) => SEKIL.sahne(el, {
    vb: [640, 300], vbDar: [360, 520], baslik: 'Mitral yetersizlik nedenleri ve primer–sekonder ayrımı',
    secenek: { id: 'g', ad: 'Grup', liste: [{ d: 'kr', ad: 'Kronik' }, { d: 'ak', ad: 'Akut' }, { d: 'pr', ad: 'Primer' }, { d: 'se', ad: 'Sekonder' }] },
    ciz: (S, t, p) => {
      const G = SIN[p.g], dar = S.dar, tx = dar ? 14 : 300, ty = dar ? 270 : 40, wr = dar ? 36 : 40;
      let s = aygit(S, p.g, dar ? 50 : 10, dar ? 4 : 20) + S.t(tx, ty, G.ad + (p.g === 'pr' || p.g === 'se' ? ' MY (ACC/AHA)' : ' MY'), { c: 'b', renk: 'accent' });
      if (G.md) G.md.forEach((m, k) => { const l = sar(m, wr), y0 = ty + 30 + G.md.slice(0, k).reduce((a, q) => a + sar(q, wr).length * 19 + 12, 0); s += S.t(tx, y0, l.map((x, j) => (j ? '   ' : '• ') + x), { lh: 19 }); });
      else { const l = sar(G.kutu, wr - 4), h = 24 + l.length * 19; s += S.kutu(tx, ty + 16, dar ? 332 : 330, h, { dolgu: p.g === 'pr' ? 'ok-soft' : 'warn-soft', renk: p.g === 'pr' ? 'ok' : 'warn' }) + S.t(tx + 12, ty + 42, l, { c: 'b', lh: 19 }); }
      return s;
    },
    metin: (p) => SIN[p.g].metin
  });

  /* ---------- 8) basınç–hacim halkası ---------- */
  const HAL = {
    n: { pts: [[0.3, 0.04], [0.6, 0.1], [0.6, 0.55], [0.55, 0.72], [0.45, 0.75], [0.35, 0.72], [0.3, 0.65]] },
    md: { pts: [[0.28, 0.03], [0.48, 0.07], [0.48, 0.5], [0.44, 0.68], [0.38, 0.72], [0.32, 0.68], [0.28, 0.6]], esv: 0.28, edv: 0.48, et: 'LV az dolar, atım hacmi düşebilir', ok: 'Mitral darlıkta LV kronik olarak az dolar ve atım hacmi azalabilir; halka küçülür ve sola kayar. [[K7 s. 759]]' },
    my1: { pts: [[0.3, 0.04], [0.85, 0.1], [0.8, 0.4], [0.68, 0.6], [0.5, 0.62], [0.36, 0.45], [0.3, 0.12]], esv: 0.3, edv: 0.85, et: 'EDV ↑, ESV normal', ok: 'Kronik MY’de LV genişleyip diyastol sonu hacmini artırır; geri kaçışa karşın sistol sonu hacmi başlangıçta normal kalır. [[K7 s. 761]]' },
    my2: { pts: [[0.48, 0.06], [0.95, 0.14], [0.9, 0.42], [0.78, 0.56], [0.62, 0.58], [0.52, 0.4], [0.48, 0.2]], esv: 0.48, edv: 0.95, et: 'ESV de artar, kontraktilite azalır', ok: 'İlerlemiş kronik MY’de sistol sonu hacmi de artar; bu, kontraktilitenin azaldığını gösterir. [[K7 s. 761–762]]' }
  };
  VIZ.kl03e_pvhalka = (el) => SEKIL.grafik(el, {
    vb: [640, 340], vbDar: [380, 380], baslik: 'Basınç–hacim halkaları',
    x: { min: 0, max: 1, ad: 'Sol ventrikül hacmi (şematik)', adimlar: [] }, y: { min: 0, max: 0.9, ad: 'Sol ventrikül basıncı (şematik)', adimlar: [] },
    secenek: { id: 'h', ad: 'Halka', liste: [{ d: 'n', ad: 'Normal' }, { d: 'md', ad: 'Mitral darlık' }, { d: 'my1', ad: 'Kronik MY (erken)' }, { d: 'my2', ad: 'Kronik MY (ilerlemiş)' }] },
    ek: (S, p, X, Y) => {
      const H = HAL[p.h], poly = (pts, o) => kapali(S, pts.map((q) => [X(q[0]), Y(q[1])]), o);
      let s = p.h !== 'n' ? poly(HAL.n.pts, { renk: 'muted', w: 2, kesik: true }) : '';
      s += poly(H.pts, { renk: 'accent', dolgu: 'accent-soft', w: 3.5 });
      if (p.h === 'n') s += S.t(X(0.45), Y(0.4), 'Normal', { a: 'middle', c: 'b', renk: 'accent' });
      else {
        s += S.cizgi([[X(H.esv), Y(0)], [X(H.esv), Y(0.82)]], { renk: 'muted', w: 1.5, kesik: true }) + S.cizgi([[X(H.edv), Y(0)], [X(H.edv), Y(0.82)]], { renk: 'muted', w: 1.5, kesik: true });
        s += S.t(X(H.esv), Y(0.86), 'ESV', { a: 'middle', c: 'k b' }) + S.t(X(H.edv), Y(0.86), 'EDV', { a: 'middle', c: 'k b' });
        s += S.t(X(0.02), Y(0.3), sar(H.et, S.dar ? 14 : 22), { c: 'b', renk: 'accent' });
        s += S.t(X(0.55), Y(0.045), 'kesik: normal halka', { c: 'k m' });
      }
      return s;
    },
    okuma: (p) => (p.h === 'n' ? 'Normal halka: diyastolde dolum, izovolümik kasılma, ejeksiyon ve izovolümik gevşeme. Seçtiğiniz lezyonun halkası bunun üzerine kesik çizgiyle karşılaştırılır. [[K7 s. 759]]' : HAL[p.h].ok)
  });

  /* ---------- 9) geri kaçan pay ---------- */
  VIZ.kl03e_my_fraksiyon = (el) => SEKIL.sahne(el, {
    vb: [640, 340], vbDar: [360, 420], baslik: 'Mitral yetersizlikte geri kaçan pay', hareket: true,
    param: [{ id: 'svr', ad: 'SVR (% normal)', min: 50, max: 150, adim: 5, deger: 100 }, { id: 'hr', ad: 'Kalp hızı', min: 50, max: 110, adim: 1, deger: 75, birim: 'vuru/dk' }, { id: 'or', ad: 'Açıklık (0 küçük, 1 orta, 2 büyük)', min: 0, max: 2, adim: 1, deger: 1 }],
    secenek: { id: 'a', ad: 'Atriyum', liste: [{ d: 'ak', ad: 'Akut (kompliyans normal/azalmış)' }, { d: 'kr', ad: 'Kronik (genişlemiş, esnek)' }] },
    ciz: (S, t, p) => {
      const RF = S_clamp(18 + 17 * p.or + 0.2 * (p.svr - 100) + 0.3 * (90 - p.hr), 5, 85), IP = 100 - RF;
      const dar = S.dar, cx = dar ? 120 : 190, ph = (t * 1.2) % 1, sq = 1 - 0.1 * Math.sin(Math.PI * Math.min(1, ph * 1.6));
      let s = elp(S, cx, 240, 62 * sq, 56 * sq, { dolgu: 'basic-soft', renk: 'muted', w: 2.5 }) + S.t(cx, 244, 'Sol ventrikül', { a: 'middle', c: 'k' });
      const kr = p.a === 'kr';
      s += elp(S, cx - (dar ? 60 : 92), 62, kr ? (dar ? 52 : 62) : 34, kr ? 40 : 28, { dolgu: 'basic-soft', renk: 'crit', w: kr ? 1.6 : 6 }) + S.t(cx - (dar ? 60 : 92), 66, 'Sol atriyum', { a: 'middle', c: 'k' });
      s += S.t(cx + (dar ? 70 : 100), 36, 'Aort', { a: 'middle', c: 'k b' });
      const pf = [[cx + 22, 190], [cx + 56, 130], [cx + (dar ? 70 : 100), 54]], pb = [[cx - 22, 190], [cx - 50, 130], [cx - (dar ? 60 : 92), 92]];
      s += S.ok(pf, { renk: 'ok', w: 3 + (IP / 100) * 14 }) + S.ok(pb, { renk: 'crit', w: 3 + (RF / 100) * 14 });
      s += S.akis(pf, t, { n: 3, hiz: 0.5, renk: 'ok', r: 4 }) + S.akis(pb, t, { n: 1 + Math.round(RF / 25), hiz: 0.5, renk: 'crit', r: 4 });
      s += S.t(cx + (dar ? 58 : 84), 148, ['İleri', '%' + Math.round(IP)], { c: 'b', renk: 'ok' }) + S.t(cx - (dar ? 58 : 84), 156, ['Geri', '%' + Math.round(RF)], { a: 'end', c: 'b', renk: 'crit' });
      s += S.t(cx, 318, kr ? 'Düşük debi bulguları öndedir' : 'Pulmoner konjesyon öndedir', { a: 'middle', c: 'k b' });
      const bx = dar ? 262 : 520, by = 20, bh = 290, Yb = (v) => by + bh * (1 - v / 100);
      s += `<rect x="${bx}" y="${Yb(30)}" width="40" height="${S.f(bh * 0.3)}" style="fill:${S.renk('ok-soft')}"/><rect x="${bx}" y="${Yb(60)}" width="40" height="${S.f(bh * 0.3)}" style="fill:${S.renk('warn-soft')}"/><rect x="${bx}" y="${by}" width="40" height="${S.f(bh * 0.4)}" style="fill:${S.renk('crit-soft')}"/>`;
      s += S.t(bx - 6, Yb(30) + 5, '30', { a: 'end', c: 'k' }) + S.t(bx - 6, Yb(60) + 5, '60', { a: 'end', c: 'k' });
      s += S.t(bx + 48, Yb(15) + 5, 'hafif', { c: 'k' }) + S.t(bx + 48, Yb(45) + 5, 'orta', { c: 'k' }) + S.t(bx + 48, Yb(80) + 5, 'ağır', { c: 'k' });
      s += S.cizgi([[bx - 8, Yb(RF)], [bx + 40, Yb(RF)]], { renk: 'ink', w: 4 }) + S.t(bx + 20, by - 6, 'Geri kaçış %', { a: 'middle', c: 'k m' });
      return s;
    },
    metin: (p) => {
      const RF = S_clamp(18 + 17 * p.or + 0.2 * (p.svr - 100) + 0.3 * (90 - p.hr), 5, 85);
      let s = `<b>${RF < 30 ? 'Hafif' : RF <= 60 ? 'Orta' : 'Ağır'} düzey (geri kaçış yaklaşık %${Math.round(RF)}).</b> SVR’nin azalması geri kaçışı azaltır, ileri atımı artırır. [[K7 s. 762]] [[K7 s. 764]]`;
      if (p.hr < 80) s += ' Bradikardi EDV’yi artırıp anulusu genişleterek geri kaçışı artırır. [[K7 s. 764]]';
      else if (p.hr <= 100) s += ' Kalp hızı kitabın hedef aralığındadır (80–100). [[K7 s. 764]]';
      s += p.a === 'ak' ? ' Akut: pulmoner konjesyon ve ödem öndedir. [[K7 s. 762]]' : ' Kronik: düşük kalp debisi bulguları öndedir. [[K7 s. 762]]';
      return s;
    }
  });

  /* ---------- 10) yaprakçık hareketi ---------- */
  const YAP = {
    n: 'Normal harekette yaprakçıklar anulus düzleminde birleşir. [[K7 s. 762]]',
    p: 'Sistolde yaprakçık kapak düzlemini aşıp LA’ya ilerler; jet eksantriktir. [[K7 s. 762–764]]',
    r: 'Restriktif harekette yaprakçıklar birleşemez; jet santraldir. [[K7 s. 764]]'
  };
  VIZ.kl03e_my_yaprak = (el) => SEKIL.sahne(el, {
    vb: [640, 320], vbDar: [360, 400], baslik: 'Mitral yaprakçık hareketi, şematik TEE görünümü', hareket: true,
    secenek: { id: 'y', ad: 'Hareket tipi', liste: [{ d: 'n', ad: 'Normal' }, { d: 'p', ad: 'Prolapsus' }, { d: 'r', ad: 'Restriktif' }] },
    ciz: (S, t, p) => {
      const cx = S.w / 2, yp = 160, hw = S.dar ? 100 : 130;
      let s = kapali(S, [[cx, 6], [cx + hw + 40, 308], [cx - hw - 40, 308]], { dolgu: 'basic-soft', renk: 'line', w: 1.5 });
      s += S.cizgi([[cx - hw - 12, yp], [cx + hw + 12, yp]], { renk: 'muted', w: 1.5, kesik: true }) + S.t(cx + hw + 14, yp - 6, 'Anulus düzlemi', { a: 'end', c: 'k m' });
      s += S.t(cx, 60, 'Sol atriyum', { a: 'middle', c: 'k' }) + S.t(cx, 300, 'Sol ventrikül', { a: 'middle', c: 'k' });
      s += S.daire(cx - hw, yp, 6, { dolgu: 'ink', renk: 'paper' }) + S.daire(cx + hw, yp, 6, { dolgu: 'ink', renk: 'paper' });
      const jet = (pts) => S.akis(pts, t, { n: 4, hiz: 0.5, renk: 'crit', r: 4 }) + S.akis(pts, t + 1, { n: 4, hiz: 0.5, renk: 'accent', r: 3.5 });
      if (p.y === 'n') {
        s += S.cizgi([[cx - hw, yp], [cx - hw / 2, yp + 8], [cx, yp + 2]], { w: 5 }) + S.cizgi([[cx + hw, yp], [cx + hw / 2, yp + 8], [cx, yp + 2]], { w: 5 });
        s += S.t(cx, 215, 'Yaprakçıklar düzlemde birleşir', { a: 'middle', c: 'k b' });
      } else if (p.y === 'p') {
        s += S.cizgi([[cx - hw, yp], [cx - hw / 2, yp + 8], [cx - 4, yp + 2]], { w: 5 }) + S.cizgi([[cx + hw, yp], [cx + hw * 0.72, yp - 38], [cx + hw * 0.3, yp - 42], [cx + 4, yp + 2]], { w: 5, renk: 'warn' });
        s += jet([[cx - 4, yp], [cx - 42, yp - 40], [cx - hw * 0.8, yp - 82]]);
        s += S.t(cx + hw * 0.5, yp - 56, 'Prolabe yaprakçık', { a: 'middle', c: 'k b', renk: 'warn' }) + S.t(cx - hw * 0.8, yp - 94, 'Eksantrik jet', { a: 'middle', c: 'k b', renk: 'crit' });
      } else {
        s += S.cizgi([[cx - hw, yp], [cx - hw * 0.55, yp + 38], [cx - 16, yp + 52]], { w: 5, renk: 'warn' }) + S.cizgi([[cx + hw, yp], [cx + hw * 0.55, yp + 38], [cx + 16, yp + 52]], { w: 5, renk: 'warn' });
        s += S.cizgi([[cx - 16, yp + 52], [cx - 34, 270]], { renk: 'muted', w: 1.5 }) + S.cizgi([[cx + 16, yp + 52], [cx + 34, 270]], { renk: 'muted', w: 1.5 });
        s += jet([[cx, yp + 52], [cx, yp - 10], [cx, yp - 66]]);
        s += S.t(cx + 30, yp + 90, 'Gergin yaprakçıklar, boşluk', { c: 'k b', renk: 'warn' }) + S.t(cx + 14, yp - 70, 'Santral jet', { c: 'k b', renk: 'crit' });
      }
      return s;
    },
    metin: (p) => YAP[p.y]
  });

  /* ---------- 11) hedefler tablosu ---------- */
  const HAD = ['Kalp hızı', 'Ön yük', 'Art yük', 'Kontraktilite', 'Ritim'];
  const HED = {
    md: { ad: 'MD', satir: [
      { ok: 0, no: [2], n: 'Düşük-normal; taşikardiden kaçın, AF’de hızı denetle.', k: '[[K7 s. 760–761]]' },
      { ok: 1, no: [0, 2], n: 'Ne hipovolemi ne sıvı yüklenmesi.', k: '[[K7 s. 760]]' },
      { ok: 1, no: [], n: 'Damar tonusunu koru; vazopressör (fenilefrin).', k: '[[K7 s. 760–761]]' },
      { ok: 1, no: [2], n: 'Büyük artıştan kaçın.', k: '[[K7 s. 760]]' },
      { ok: 1, no: [], n: 'Sinüs ritmini koru; ani SVT + bozulmada kardiyoversiyon.', k: '[[K7 s. 760–761]]' }] },
    my: { ad: 'MY', satir: [
      { ok: 2, no: [0], n: 'Yüksek-normal, 80–100 vuru/dk; bradikardiden kaçın.', k: '[[K7 s. 764]]' },
      { soluk: true, n: 'Kitapta ayrı hedef yok.' },
      { ok: 0, no: [2], n: 'Ani artıştan kaçın; azalması yararlı.', k: '[[K7 s. 762]] [[K7 s. 764]]' },
      { ok: 2, no: [], n: 'Kötü işlevde milrinon (inodilatör).', k: '[[K7 s. 765]]' },
      { soluk: true, n: 'Kitapta ayrı hedef yok.' }] },
    mkp: { ad: 'MKP', satir: [
      { soluk: true, n: 'Kitapta ayrı hedef yok.' },
      { ok: 1, no: [0], n: 'Hipovolemiden kaçın.', k: '[[K7 s. 767]]' },
      { ok: 1, no: [0], n: 'Azalmasından kaçın; saf α-agonist.', k: '[[K7 s. 767]]' },
      { ok: 1, no: [2], n: 'Boşalmayı artıran etkenlerden kaçın.', k: '[[K7 s. 767]]' },
      { n: 'Ventriküler aritmide lidokain ya da β-bloker.', k: '[[K7 s. 766]]' }] }
  };
  VIZ.kl03e_hedefler = (el) => SEKIL.sahne(el, {
    vb: [640, 350], vbDar: [360, 500], baslik: 'Mitral lezyonlarda hemodinamik hedefler',
    secenek: { id: 'l', ad: 'Lezyon', liste: [{ d: 'md', ad: 'MD' }, { d: 'my', ad: 'MY' }, { d: 'mkp', ad: 'MKP' }] },
    ciz: (S, t, p) => {
      const L = HED[p.l], dar = S.dar, tx = dar ? [150, 200, 250] : [172, 214, 256], wr = dar ? 38 : 44;
      let s = ['↓', 'koru', '↑'].map((a, k) => S.t(tx[k], 20, a, { a: 'middle', c: 'k m' })).join('');
      L.satir.forEach((r, k) => {
        const y = 36 + k * (dar ? 80 : 54), ym = y + 18, sl = r.soluk;
        s += S.t(10, ym + 5, HAD[k], { c: 'b', renk: sl ? 'muted' : 'ink' }) + S.cizgi([[tx[0], ym], [tx[2], ym]], { renk: 'line', w: 3 });
        tx.forEach((x) => { s += S.daire(x, ym, 4.5, { dolgu: 'paper', renk: 'line' }); });
        if (r.ok != null) s += S.daire(tx[r.ok], ym, 10, { dolgu: 'ok', renk: 'paper', w: 2.5 });
        (r.no || []).forEach((q) => { s += S.daire(tx[q], ym, 10, { dolgu: 'paper', renk: 'warn', w: 3 }) + S.t(tx[q], ym + 5, '×', { a: 'middle', c: 'b', renk: 'warn' }); });
        s += S.t(dar ? 10 : 292, dar ? y + 52 : y + 12, sar(r.n, wr), { c: 'k', lh: 16, renk: sl ? 'muted' : 'ink' });
      });
      const hy = dar ? 452 : 322;
      s += S.t(dar ? 10 : 10, hy, sar('Yeşil: hedef; çarpılı halka: kaçınılacak yön. MY ile MKP’de art yük okları ters yöndedir.', dar ? 40 : 100), { c: 'k m', lh: 17 });
      return s;
    },
    metin: (p) => { const L = HED[p.l]; return `<b>${L.ad}.</b> ` + L.satir.map((r, k) => (r.k ? `${HAD[k]} ${r.k}` : '')).filter(Boolean).join('; ') + '.'; }
  });

  /* ---------- 12) prolabe kapak resmi ---------- */
  VIZ.kl03e_mkp_resim = (el) => SEKIL.cizim(el, {
    baslik: 'Prolabe mitral kapak, sistolde yandan kesit', giris: 'Bir numaraya ya da ada dokunun. [[K7 s. 766]]',
    gorunumler: [{ ad: 'Sistolde yandan kesit', resim: 'img/klinik/03e-prolapsus.webp', en: 1024, boy: 683, noktalar: [
      { x: 88, y: 186, ad: 'Anulus (kesit)', metin: 'Anulus da genişleyebilir; iki halka kesitini birleştiren çizgi anulus düzlemidir. [[K7 s. 766]]' },
      { x: 300, y: 205, ad: 'Ön yaprakçık', metin: 'Ön yaprakçık arka yaprakçıktan daha seyrek tutulur. [[K7 s. 766]]' },
      { x: 720, y: 135, ad: 'Arka yaprakçık (prolabe kısım)', metin: 'Sistolde anulus düzlemini aşıp sol atriyuma kabarır; prolapsusta en sık tutulan yaprakçıktır. [[K7 s. 762]] [[K7 s. 766]]' },
      { x: 512, y: 243, ad: 'Koaptasyon bölgesi', metin: 'Prolapsusta yaprakçığın serbest kenarı anulus düzlemini aşar ve jet eksantrik olur; üfürümü olanlarda çoğu kez bir derece yetersizlik vardır. [[K7 s. 763–764]] [[K7 s. 766]]' },
      { x: 690, y: 360, ad: 'Korda tendinealar', metin: 'Çoğu hastada yaprakçıklarda fazlalık ya da miksomatöz dejenerasyon vardır; küçük bir kısımda dejenerasyon ilerler. [[K7 s. 766]]' },
      { x: 258, y: 600, ad: 'Papiller kas', metin: 'Yaprakçıklar korda tendinealarla papiller kaslara bağlıdır; ventrikül küçüldükçe prolapsus artar. [[K7 s. 766–767]]' },
      { x: 938, y: 182, ad: 'Anulus (karşı kesit)', metin: 'İki anulus kesitini birleştiren düzlem prolapsusun ölçütüdür: yaprakçığın bu düzlemi aşması. [[K7 s. 762]]' }
    ] }]
  });

  /* ---------- 13) önyük ve prolapsus ---------- */
  const ONY = {
    s0: { ad: 'Başlangıç (dolu)', h: 0.8, metin: 'Kaydırıcıyı sola çekerek ventrikülü küçültün ya da bir etken seçin: ventrikül küçüldükçe prolapsus ve geri kaçış artar. [[K7 s. 766–767]]' },
    hv: { ad: 'Hipovolemi', h: 0.45, c: 'warn', metin: 'Hipovolemi ventrikülü küçültür, prolapsusu ve yetersizliği artırır. [[K7 s. 766–767]]' },
    ay: { ad: 'Art yükü azaltan ilaç', h: 0.55, c: 'warn', metin: 'Art yükün azalması ve boşalmanın artması ventrikülü küçültür. [[K7 s. 767]]' },
    ba: { ad: 'β-agonist vazopressör', h: 0.55, c: 'warn', metin: 'Ağırlıklı β-agonistler boşalmayı artırır. [[K7 s. 767]]' },
    fe: { ad: 'Fenilefrin (saf α)', h: 0.85, c: 'ok', metin: 'Saf α-agonist tercih edilebilir. [[K7 s. 767]]' },
    sy: { ad: 'Sempatik uyarı', h: null, c: 'warn', metin: 'Sempatik uyarı sonrası ventriküler aritmi: lidokain ya da β-bloker. [[K7 s. 766]]' }
  };
  VIZ.kl03e_mkp_onyuk = (el) => {
    let son = null;
    return SEKIL.sahne(el, {
      vb: [640, 320], vbDar: [360, 400], baslik: 'Ventrikül hacmi ve mitral kapak prolapsusu', hareket: true,
      param: [{ id: 'hacim', ad: 'Ventrikül hacmi (küçük ↔ dolu)', min: 0.4, max: 1, adim: 0.05, deger: 0.8 }],
      secenek: { id: 'o', ad: 'Ne yapıldı?', liste: Object.keys(ONY).map((d) => ({ d, ad: ONY[d].ad })) },
      ciz: (S, t, p) => {
        if (p.o !== son) {
          son = p.o;
          const h = ONY[p.o].h;
          if (h != null) { p.hacim = h; const r = el.querySelector('[data-k="hacim"]'), b = el.querySelector('[data-o="hacim"]'); if (r) r.value = h; if (b) b.textContent = h.toFixed(2).replace('.', ','); }
        }
        const cx = S.w / 2, ph = (t / 3) % 1, sist = ph < 0.45, sv = sist ? Math.sin(Math.PI * (ph / 0.45)) : 0;
        const ry = 38 + 46 * p.hacim, rx = 52 + 38 * p.hacim, cyv = 138 + ry * (1 - 0.06 * sv), D = 38 * (1 - p.hacim) * sv;
        let s = elp(S, cx, 70, 82, 48, { dolgu: 'basic-soft', renk: 'muted', w: 2 }) + elp(S, cx, cyv, rx, ry * (1 - 0.06 * sv), { dolgu: 'basic-soft', renk: 'muted', w: 2 });
        s += S.t(cx, 40, 'Sol atriyum', { a: 'middle', c: 'k m' }) + S.t(cx, cyv + 20, 'Sol ventrikül', { a: 'middle', c: 'k m' });
        s += S.cizgi([[cx - 80, 132], [cx + 80, 132]], { renk: 'muted', w: 1.5, kesik: true }) + S.t(cx - 84, 126, 'Anulus düzlemi', { a: 'end', c: 'k m' });
        s += S.daire(cx - 62, 132, 5, { dolgu: 'ink', renk: 'paper' }) + S.daire(cx + 62, 132, 5, { dolgu: 'ink', renk: 'paper' });
        if (sist) {
          s += S.cizgi([[cx - 62, 132], [cx - 30, 138], [cx - 3, 140]], { w: 5 });
          s += S.cizgi([[cx + 62, 132], [cx + 42, 132 - D], [cx + 14, 132 - D * 0.9], [cx + 3, 140 - D * 0.15]], { w: 5, renk: D > 8 ? 'warn' : 'ink' });
          if (D > 8) s += S.akis([[cx, 132], [cx - 22, 104], [cx - 40, 78]], t, { n: Math.min(6, 2 + Math.round(D / 7)), hiz: 0.7, renk: 'crit', r: 2 + D / 9 });
          if (D > 8) s += S.t(cx - 50, 72, 'Geri kaçan jet', { a: 'end', c: 'k b', renk: 'crit' });
        } else {
          s += S.cizgi([[cx - 62, 132], [cx - 40, 168]], { w: 5 }) + S.cizgi([[cx + 62, 132], [cx + 40, 168]], { w: 5 });
        }
        s += S.t(S.w - 16, 22, sist ? 'Sistol' : 'Diyastol', { a: 'end', c: 'b' });
        const o = ONY[p.o];
        if (p.o !== 's0') s += S.rozet(S.w - (S.dar ? 90 : 120), 52, o.ad, { dolgu: (o.c || 'accent') + '-soft', renk: o.c || 'accent', w: o.ad.length * 7.4 + 16 });
        if (p.o === 'sy') s += S.rozet(cx + rx + 6, cyv + 10, 'VES/VT', { dolgu: 'crit-soft', renk: 'crit' });
        return s;
      },
      metin: (p) => ONY[p.o].metin
    });
  };
})();
