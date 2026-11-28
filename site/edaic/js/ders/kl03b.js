(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---- ortak yardımcılar: yazıyı kutuya sarar, kutu yüksekliğini hesaplar ---- */
  const CW = (S, k, b) => (S.dar ? (k ? 8.4 : 9.4) : (k ? 7.3 : 8.1)) * (b ? 1.08 : 1);
  const LH = (S, k) => (S.dar ? (k ? 19 : 21) : (k ? 17 : 18.5));
  function wrapT(S, s, w, k, b) {
    const m = Math.max(3, Math.floor(w / CW(S, k, b)));
    const out = []; let c = '';
    String(s).split(' ').forEach((wd) => { if (c && (c + ' ' + wd).length > m) { out.push(c); c = wd; } else c = c ? c + ' ' + wd : wd; });
    if (c) out.push(c);
    return out;
  }
  /* paras: 'metin' ya da [[metin,{b,k,m}],...]; döner {svg,h,b,cx} */
  function KT(S, x, y, w, paras, o = {}) {
    const P = typeof paras === 'string' ? [[paras, { b: 1 }]] : paras;
    const pad = o.pad ?? 7;
    const lines = [];
    P.forEach(([s, f]) => { wrapT(S, s, w - 14, f.k, f.b).forEach((l) => lines.push([l, f])); });
    let h = pad * 2; lines.forEach(([, f]) => { h += LH(S, f.k); });
    h = Math.max(h, o.h || 0);
    let svg = S.kutu(x, y, w, h, { renk: o.renk, dolgu: o.dolgu, soluk: o.soluk, kesik: o.kesik, w: o.w, r: o.r ?? 8 });
    let yy = y + pad + (S.dar ? 14 : 12);
    const g = [];
    lines.forEach(([l, f]) => {
      g.push(S.t(x + w / 2, yy, l, { a: 'middle', c: ((f.b ? 'b ' : '') + (f.k ? 'k ' : '') + (f.m ? 'm' : '')).trim(), renk: f.renk || o.tr }));
      yy += LH(S, f.k);
    });
    svg += `<g style="opacity:${o.soluk ? 0.3 : 1}">${g.join('')}</g>`;
    return { svg, h, b: y + h, cx: x + w / 2, x, y, w };
  }

  /* ============ 1. Evre ============ */
  VIZ.kl03b_evre = (el) => SEKIL.sahne(el, {
    vb: [640, 360], vbDar: [380, 460], baslik: 'Sistolik ve diyastolik basınca göre hipertansiyon kategorileri',
    param: [
      { id: 'sis', ad: 'Sistolik', min: 90, max: 220, adim: 1, deger: 150, birim: 'mm Hg' },
      { id: 'dia', ad: 'Diyastolik', min: 50, max: 140, adim: 1, deger: 95, birim: 'mm Hg' }
    ],
    secenek: { id: 'org', ad: 'Organ hasarı bulgusu', liste: [{ d: 'yok', ad: 'Organ hasarı bulgusu: yok' }, { d: 'var', ad: 'Organ hasarı bulgusu: var' }] },
    ciz: (S, t, p) => {
      const ml = S.dar ? 50 : 56, mr = 14, mt = 10, mb = S.dar ? 112 : 84;
      const W = S.w - ml - mr, H = S.h - mt - mb;
      const X = (v) => ml + ((v - 90) / 130) * W, Y = (v) => mt + H - ((v - 50) / 90) * H;
      const rc = (x1, x2, d1, d2, c) => `<rect x="${S.f(X(x1))}" y="${S.f(Y(d2))}" width="${S.f(X(x2) - X(x1))}" height="${S.f(Y(d1) - Y(d2))}" style="fill:${S.renk(c)};stroke:${S.renk('muted')};stroke-width:1"/>`;
      const hat = '<defs><pattern id="kl03b-h" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" style="stroke:var(--muted);stroke-width:1.6;opacity:.7"/></pattern></defs>';
      let s = hat + rc(90, 220, 50, 140, 'crit-soft') + rc(90, 180, 50, 120, 'warn-soft') + rc(90, 180, 50, 120, 'none').replace('fill:var(--none)', 'fill:url(#kl03b-h)').replace('fill:none', 'fill:url(#kl03b-h)') + rc(90, 140, 50, 90, 'accent-soft') + rc(90, 130, 50, 80, 'basic-soft') + rc(90, 120, 50, 80, 'ok-soft');
      s += `<path d="M${ml} ${mt}V${mt + H}H${ml + W}" style="fill:none;stroke:${S.renk('muted')};stroke-width:1.5"/>`;
      [120, 140, 180, 220].forEach((v) => { s += S.t(X(v), mt + H + 19, String(v), { a: 'middle', c: 'k m' }); });
      [50, 80, 90, 120, 140].forEach((v) => { s += S.t(ml - 7, Y(v) + 5, String(v), { a: 'end', c: 'k m' }); });
      s += S.t(ml + W / 2, mt + H + 40, 'Sistolik (mm Hg)', { a: 'middle', c: 'k' });
      s += S.t(14, mt + H / 2, 'Diyastolik (mm Hg)', { a: 'middle', c: 'k', r: -90 });
      s += S.t(X(105), Y(65), 'Normal', { a: 'middle', c: 'k b' });
      s += S.t(X(160), Y(60), 'Evre 2', { a: 'middle', c: 'k b' });
      s += S.t(X(200), Y(131), ['Kriz', p.org === 'var' ? 'Acil durum' : 'İvedi durum'], { a: 'middle', c: 'k b', lh: 17 });
      /* eşik çizgileri */
      s += S.cizgi([[X(180), mt], [X(180), mt + H]], { renk: 'crit', w: 2, kesik: true });
      s += S.cizgi([[ml, Y(110)], [ml + W, Y(110)]], { renk: 'crit', w: 2, kesik: true });
      s += S.t(ml + W - 4, Y(110) + 17, S.dar ? 'Risk eşiği 180/110' : 'Perioperatif risk eşiği 180/110', { a: 'end', c: 'k b', renk: 'crit' });
      /* nokta */
      const px = X(p.sis), py = Y(p.dia);
      s += S.daire(px, py, 7, { dolgu: 'accent', renk: 'paper', w: 2.2 });
      s += S.t(p.sis > 190 ? px - 12 : px + 12, py - 10, `${p.sis}/${p.dia}`, { c: 'b', a: p.sis > 190 ? 'end' : 'start' });
      /* gösterge */
      const L = [['Normal', 'ok-soft'], ['Yüksek', 'basic-soft'], ['Evre 1', 'accent-soft'], ['Evre 2', 'warn-soft'], ['Kriz', 'crit-soft']];
      const ly = mt + H + 58;
      L.forEach(([ad, c], i) => {
        const col = S.dar ? i % 3 : i, row = S.dar ? Math.floor(i / 3) : 0;
        const lx = (S.dar ? 14 : 56) + col * (S.dar ? 120 : 108), yy = ly + row * 26;
        s += `<rect x="${lx}" y="${yy - 12}" width="16" height="16" rx="3" style="fill:${S.renk(c)};stroke:${S.renk('muted')};stroke-width:1"/>` + (ad === 'Evre 2' ? `<rect x="${lx}" y="${yy - 12}" width="16" height="16" rx="3" style="fill:url(#kl03b-h)"/>` : '') + S.t(lx + 22, yy + 1, ad, { c: 'k' });
      });
      return s;
    },
    metin: (p) => {
      const sis = +p.sis, dia = +p.dia;
      const kriz = sis > 180 || dia > 120;
      const sc = sis >= 140 ? 3 : sis >= 130 ? 2 : sis >= 120 ? 1 : 0;
      const dc = dia >= 90 ? 3 : dia >= 80 ? 2 : 0;
      const c = Math.max(sc, dc);
      let a;
      if (kriz && p.org === 'var') a = '<b>Hipertansif acil durum.</b> &gt; 180/120 mm Hg ile birlikte sıklıkla papilödem, ensefalopati ya da başka organ hasarı. [[K7 s. 713]]';
      else if (kriz) a = '<b>Hipertansif ivedi durum.</b> &gt; 180/120 mm Hg, organ hasarı bulgusu (ör. hipertansif ensefalopati, kalp yetersizliği) yok. [[K7 s. 713]]';
      else if (c === 3) a = '<b>Evre 2 hipertansiyon.</b> Sistolik ≥ 140 ya da diyastolik ≥ 90 mm Hg (Atlas notu: kitapta &gt; 140 ve &gt; 90). [[K7 s. 713]]';
      else if (c === 2) a = '<b>Evre 1 hipertansiyon.</b> Sistolik 130–139 ya da diyastolik 80–89 mm Hg; bazen tek ilaç yeter, ilaç dışı önlemler yetmezse tiyazid, ACEİ, ARB ya da KKB ile tedavi. [[K7 s. 713–714]]';
      else if (c === 1) a = '<b>Yüksek kan basıncı.</b> Sistolik 120–129, diyastolik &lt; 80 mm Hg. [[K7 s. 713]]';
      else a = '<b>Normal.</b> Sistolik &lt; 120 ve diyastolik &lt; 80 mm Hg. [[K7 s. 713]]';
      const b = sis < 180 && dia < 110
        ? 'Bu düzey artmış perioperatif riskle ilişkilendirilmemiştir. [[K7 s. 712]]'
        : 'Ertelemek ya da intravenöz ajanlarla kontrol ederek ameliyata almak arasında karar gerekir. [[K7 s. 712]]';
      return `${a}<br><b>Perioperatif:</b> ${b}`;
    }
  });

  /* ============ 2. Serebral otoregülasyon ============ */
  const OTO = {
    h: { ad: 'Uzun süreli hipertansif', renk: 'crit', lo: 110, hi: 180, f: (x) => (x < 110 ? (60 * x) / 110 : x <= 180 ? 60 : 60 + (x - 180)) },
    n: { ad: 'Normotansif', renk: 'accent', lo: 60, hi: 150, f: (x) => (x < 60 ? x : x <= 150 ? 60 : 60 + ((x - 150) * 40) / 70) },
    t: { ad: 'Etkili tedavi sonrası', renk: 'ok', lo: 85, hi: 165, f: (x) => (x < 85 ? (60 * x) / 85 : x <= 165 ? 60 : 60 + ((x - 165) * 40) / 55) }
  };
  VIZ.kl03b_otoreg = (el) => SEKIL.grafik(el, {
    vb: [640, 340], vbDar: [380, 380], baslik: 'Serebral otoregülasyon eğrisi: normotansif, hipertansif ve tedavi sonrası',
    x: { min: 0, max: 220, ad: 'Ortalama arter basıncı (mm Hg)', adimlar: [0, 50, 110, 180, 220] },
    y: { min: 0, max: 100, ad: 'Serebral kan akımı (göreli)', adimlar: [0, 50, 100] },
    param: [{ id: 'map', ad: 'Ortalama arter basıncı', min: 40, max: 200, adim: 5, deger: 90, birim: 'mm Hg' }],
    secenek: { id: 'd', ad: 'Hasta grubu', liste: [{ d: 'h', ad: 'Uzun süreli hipertansif' }, { d: 'n', ad: 'Normotansif' }, { d: 't', ad: 'Etkili tedavi sonrası' }] },
    egriler: ['h', 'n', 't'].flatMap((k) => [
      { f: OTO[k].f, renk: OTO[k].renk, w: 4.2, goster: (p) => p.d === k },
      { f: OTO[k].f, renk: OTO[k].renk, w: 1.8, kesik: true, goster: (p) => p.d !== k }
    ]),
    bolgeler: (p) => (p.d === 'h' ? [{ x1: 110, x2: 180, renk: 'crit-soft', ad: 'Plato 110–180 mm Hg' }] : []),
    dikey: (p) => [{ x: p.map, ad: p.map + ' mm Hg', renk: 'muted' }],
    noktalar: (p) => [{ x: p.map, y: OTO[p.d].f(p.map), renk: OTO[p.d].renk }],
    ek: (S, p, X, Y) => ['h', 'n', 't'].map((k, i) => S.t(X(218), Y(40 - i * 13), OTO[k].ad, { a: 'end', c: p.d === k ? 'b k' : 'k m', renk: p.d === k ? OTO[k].renk : undefined })).join(''),
    okuma: (p) => {
      const g = OTO[p.d];
      let a;
      if (p.map < g.lo) a = 'Akım basınca bağlı düşer; aşırı basınç düşüşü serebral perfüzyonu bozabilir. [[K7 s. 718]]';
      else if (p.map <= g.hi) a = 'Akım sabit kalır; hipertansif hasta normal akımı yüksek basınçlarda korur. [[K7 s. 714]]';
      else a = 'Otoregülasyonun üst sınırı aşıldı; akım basınçla artar (şematik).';
      let b = '';
      if (p.d === 'h' && p.map < 110) b = '<br>Bu hastada normalden yüksek ortalama basınç gerekebilir. [[K7 s. 721]]';
      if (p.d === 't') b += '<br>Etkili tedavi kaymayı geciktirebilir, bazen geri döndürebilir. [[K7 s. 714]]';
      return `<b>${g.ad}.</b> ${a}${b}`;
    }
  });

  /* ============ 3. Yan etki → ilaç sınıfı ============ */
  const SINIF = [['t', 'Tiyazid'], ['k', 'Kıvrım diüretiği'], ['kt', 'K⁺ tutucu diüretik'], ['b', 'β-bloker'], ['a1', 'α₁-bloker'], ['a2', 'Santral α₂-agonist'], ['r', 'Rezerpin / guanetidin'], ['kkb', 'KKB'], ['ace', 'ACEİ'], ['arb', 'ARB'], ['v', 'Doğrudan vazodilatör']];
  const YAN = [
    { d: 'y1', ad: 'Hipokalemi', m: { t: '', k: '' }, o: '3–3,5 mEq/L sıktır, sonucu kötüleştirmez; replasman yalnız semptomatik ya da digoksin alan hastada. [[K7 s. 720]]' },
    { d: 'y2', ad: 'Hiperkalemi', m: { kt: '', ace: '', arb: '' }, o: 'Özellikle böbrek bozukluğunda görülür; potasyum ölçülmelidir. [[K7 s. 720]]' },
    { d: 'y3', ad: 'Hipomagnezemi', m: { t: '', k: '' }, o: 'Sıktır ve perioperatif aritmi nedeni olabilir. [[K7 s. 720]]' },
    { d: 'y4', ad: 'Bradikardi / blok', m: { b: '', a2: 'bradikardi', kkb: 'verapamil, diltiazem' }, o: 'İndüksiyonda refleks yanıt zayıflar, vagal etkinlik karşılıksız kalabilir. [[K7 s. 721]]' },
    { d: 'y5', ad: 'Postüral hipotansiyon', m: { a1: '', a2: '', r: '', arb: 'hipotansiyon' }, o: 'Ortostatik ölçüm yapın; ortostatik değişiklik hacim azalması, vazodilatasyon ya da sempatolitik ilaca bağlı olabilir. [[K7 s. 719]]' },
    { d: 'y6', ad: 'Taşikardi', m: { a1: '', kkb: 'nifedipin', ace: 'refleks', v: 'refleks' }, o: 'Taşikardi hipertansiyonla birlikte iskemiyi başlatabilir. [[K7 s. 721]]' },
    { d: 'y7', ad: 'Sıvı tutulumu', m: { a1: '', r: '', ace: '', v: '' }, o: 'Hipertrofik ventrikülde aşırı sıvı pulmoner konjesyon yapabilir. [[K7 s. 721]]' },
    { d: 'y8', ad: 'Bronş tonusu ↑', m: { b: '' }, o: 'Reaktif hava yolunda β-blokaj görece kontrendikedir. [[K7 s. 723]]' },
    { d: 'y9', ad: 'Sedasyon / rebound', m: { a2: 'anestezik gereksinim ↓, rebound', b: 'sedasyon' }, o: 'Klonidin ve metildopa; metildopada pozitif Coombs, hemolitik anemi, hepatit. [[K7 s. 716]][[K7 s. 719]]' },
    { d: 'y10', ad: 'Blok güçlenir', m: { kkb: 'nondepolarizan blok ↑' }, o: 'Kas gevşetici etkisi uzayabilir. [[K7 s. 719]]' },
    { d: 'y11', ad: 'Böbrek bozukluğu', m: { ace: '', arb: 'bilateral renal arter darlığı' }, o: 'Serum kreatinini ölçün. [[K7 s. 720]]' },
    { d: 'y12', ad: 'Öksürük / anjiyoödem', m: { ace: '', arb: '~öksürük daha az' }, o: 'ACEİ’de öksürük ve anjiyoödem; ARB’de öksürük daha az. [[K7 s. 717]][[K7 s. 719]]' }
  ];
  VIZ.kl03b_ilac = (el) => SEKIL.sahne(el, {
    vb: [640, 304], vbDar: [360, 640], baslik: 'Yan etkiye göre antihipertansif ilaç sınıfları',
    secenek: { id: 'y', ad: 'Yan etki', liste: YAN.map((y) => ({ d: y.d, ad: y.ad })) },
    ciz: (S, t, p) => {
      const Y = YAN.find((y) => y.d === p.y);
      const cols = S.dar ? 2 : 4, bw = S.dar ? 166 : 148, gap = S.dar ? 8 : 12;
      const x0 = (S.w - (cols * bw + (cols - 1) * gap)) / 2;
      let s = '';
      const mk = (k, ad) => { const has = Object.prototype.hasOwnProperty.call(Y.m, k); const note = has ? Y.m[k] : ''; const paras = [[ad, { b: 1 }]]; if (note) paras.push([note.replace('~', ''), { k: 1 }]); return { has, note, paras }; };
      const rowH = [];
      SINIF.forEach(([k, ad], i) => { const r = Math.floor(i / cols); rowH[r] = Math.max(rowH[r] || 0, KT(S, 0, 0, bw, mk(k, ad).paras, {}).h); });
      const rowY = []; let yy = 6; rowH.forEach((h, r) => { rowY[r] = yy; yy += h + 8; });
      SINIF.forEach(([k, ad], i) => {
        const x = x0 + (i % cols) * (bw + gap), y = rowY[Math.floor(i / cols)], bh = rowH[Math.floor(i / cols)];
        const { has, note, paras } = mk(k, ad);
        const zayif = has && note.startsWith('~');
        s += KT(S, x, y, bw, paras, { h: bh, dolgu: has ? (zayif ? 'warn-soft' : 'crit-soft') : 'paper', renk: has ? (zayif ? 'warn' : 'crit') : 'line', w: has ? 2.6 : 1.4, soluk: false }).svg;
      });
      return s;
    },
    metin: (p) => {
      const Y = YAN.find((y) => y.d === p.y);
      const ad = SINIF.filter(([k]) => Y.m[k] !== undefined).map(([, a]) => a).join(', ');
      return `<b>${Y.ad}:</b> ${ad}. ${Y.o}`;
    }
  });

  /* ============ 4. Karar ağacı ============ */
  VIZ.kl03b_karar = (el) => SEKIL.sahne(el, {
    vb: [640, 430], vbDar: [360, 765], baslik: 'Ameliyat sabahı yüksek kan basıncı: karar ağacı',
    secenek: {
      id: 's', ad: 'Hasta durumu', liste: [
        { d: 'a', ad: 'Basınç < 180/110' }, { d: 'b', ad: '≥ 180/110, elektif, organ tutulumu olası' },
        { d: 'c', ad: '≥ 180/110, girişim ertelenemez' }, { d: 'd', ad: 'ACEİ/ARB alıyor' }]
    },
    ciz: (S, t, p) => {
      const act = { a: ['root', 'bl', 'leafL'], b: ['root', 'br', 'crit', 'ert', 'strip'], c: ['root', 'br', 'crit', 'al', 'strip'], d: ['root', 'ace'] }[p.s];
      const on = (id) => act.includes(id);
      const nd = (id, x, y, w, paras, o = {}) => KT(S, x, y, w, paras, { dolgu: on(id) ? 'accent-soft' : 'paper', renk: on(id) ? 'accent' : 'line', w: on(id) ? 3 : 1.4, soluk: !on(id), ...o });
      const ar = (a, b, pts) => S.ok(pts, { renk: on(a) && on(b) ? 'accent' : 'muted', w: on(a) && on(b) ? 3 : 1.5, soluk: !(on(a) && on(b)) });
      let s = '';
      const D = S.dar;
      const gap = 22;
      const root = nd('root', D ? 10 : 120, 6, D ? 340 : 400, [['Ölçümü doğrula', { b: 1 }], ['tek ölçüm tanı koymaz; kaygı, ağrı', { k: 1 }]]);
      s += root.svg;
      const by = root.b + gap;
      const bl = nd('bl', 10, by, D ? 165 : 220, [['< 180/110 mm Hg', { b: 1 }]]);
      const br = nd('br', D ? 185 : 250, by, D ? 165 : 380, [['≥ 180/110 mm Hg', { b: 1 }]]);
      s += bl.svg + br.svg;
      s += ar('root', 'bl', [[bl.cx, root.b], [bl.cx, by]]) + ar('root', 'br', [[br.cx, root.b], [br.cx, by]]);
      const ry = Math.max(bl.b, br.b) + gap;
      const leafL = nd('leafL', 10, ry, D ? 165 : 220, [['Ameliyata devam;', { b: 1 }], ['ilaçlar ameliyata dek sürer', { k: 1 }]]);
      s += leafL.svg + ar('bl', 'leafL', [[bl.cx, bl.b], [bl.cx, ry]]);
      let cy, crit;
      if (D) {
        cy = Math.max(leafL.b, br.b) + gap;
        crit = nd('crit', 10, cy, 340, [['Tart: yükselmenin şiddeti', { b: 1 }], ['iskemi, ventrikül disfonksiyonu, serebrovasküler ya da renal tutulum olasılığı', { k: 1 }], ['girişimin doğası ve aciliyeti', { k: 1 }]]);
        s += crit.svg + ar('br', 'crit', [[br.cx, br.b], [br.cx, cy]]);
      } else {
        cy = ry;
        crit = nd('crit', 250, cy, 380, [['Tart: yükselmenin şiddeti', { b: 1 }], ['iskemi, ventrikül disfonksiyonu, serebrovasküler ya da renal tutulum olasılığı', { k: 1 }], ['girişimin doğası ve aciliyeti', { k: 1 }]]);
        s += crit.svg + ar('br', 'crit', [[br.cx, br.b], [br.cx, cy]]);
      }
      const ly = crit.b + gap;
      const lw = D ? 165 : 185;
      const lx1 = D ? 10 : 250, lx2 = D ? 185 : 445;
      const ert = nd('ert', lx1, ly, lw, [['Ertele', { b: 1 }], ['oral tedaviyi düzelt (gecikme riski)', { k: 1 }]], { h: 74 });
      const al = nd('al', lx2, ly, lw, [['Ameliyata al', { b: 1 }], ['hızlı etkili IV ajanlarla kontrol', { k: 1 }]], { h: 74 });
      s += ert.svg + al.svg;
      s += ar('crit', 'ert', [[ert.cx, crit.b], [ert.cx, ly]]) + ar('crit', 'al', [[al.cx, crit.b], [al.cx, ly]]);
      const ny = Math.max(ert.b, al.b) + 18;
      s += S.t(D ? 180 : 440, ny, 'İki yolda kardiyak olay sıklığı benzer olabilir', { a: 'middle', c: 'k m' });
      /* ACEİ/ARB yan kutusu */
      let ay, sy;
      if (D) { ay = ny + 34; } else { ay = leafL.b + 26; }
      const aw = D ? 340 : 220;
      const ax = 10;
      s += S.t(ax + (D ? 0 : 0), ay, D ? 'ACEİ/ARB alıyorsa: ameliyat sabahı kes mi?' : 'ACEİ/ARB alıyorsa:', { c: 'b k', renk: on('ace') ? 'accent' : undefined });
      let ay2 = ay + 8;
      if (!D) { s += S.t(ax, ay + 18, 'ameliyat sabahı kes mi?', { c: 'b k', renk: on('ace') ? 'accent' : undefined }); ay2 = ay + 28; }
      const kes = nd('ace', ax, ay2, aw, [['Kes', { b: 1 }], ['intraoperatif hipotansiyon ↓', { k: 1 }]]);
      const sur = nd('ace', ax, kes.b + 6, aw, [['Sürdür', { b: 1 }], ['perioperatif hipertansiyon ve parenteral ilaç gereksinimi ↓; yeniden başlatmayı unutma riski yok', { k: 1 }]]);
      s += kes.svg + sur.svg;
      const sty = D ? sur.b + gap : Math.max(sur.b, ny + 8) + 12;
      const strip = nd('strip', 10, sty, 620 - (D ? 280 : 0), [['Hızlı normotansiyon hedeflenmez: aşırı düşüş serebral perfüzyonu bozar', { b: 1, k: 1 }]]);
      s += strip.svg;
      return s;
    },
    metin: (p) => ({
      a: '<b>Basınç &lt; 180/110.</b> Bu düzey artmış perioperatif riskle ilişkilendirilmemiştir; antihipertansifler ameliyat sabahına dek sürdürülür. [[K7 s. 712]][[K7 s. 718]]',
      b: '<b>≥ 180/110, elektif, organ tutulumu olası.</b> Sürekli diyastolik &gt; 110 mm Hg hastada erteleme, beklenen yarar riski aştığında seçilir; yol gösteren çalışma azdır. [[K7 s. 718]]',
      c: '<b>≥ 180/110, girişim ertelenemez.</b> Hızlı etkili intravenöz ajanlarla kontrol; preoperatif hipertansiyonu olan hastada intraoperatif hipotansiyon da daha olasıdır. [[K7 s. 712–713]]',
      d: '<b>ACEİ/ARB alıyor.</b> Bazı klinisyenler intraoperatif hipotansiyon nedeniyle keser; kesmek belirgin perioperatif hipertansiyon ve parenteral ilaç gereksinimini artırır, ilacın ameliyat sonrası yeniden başlatılmasını gerektirir. [[K7 s. 718]]'
    }[p.s])
  });

  /* ============ 5. İndüksiyondan entübasyona basınç ============ */
  const IP = [[0, 100], [0.18, 100], [0.30, 65], [0.40, 65], [0.48, 98], [0.56, 100], [0.62, 145], [0.70, 122], [0.78, 100], [1, 100]];
  const IQ = [[0.56, 100], [0.62, 109], [0.68, 106], [0.78, 100], [1, 100]];
  function indGeo(S) {
    const ml = S.dar ? 52 : 58, mt = 10;
    const W = S.dar ? 296 : 336, H = S.dar ? 190 : 236;
    return { ml, mt, W, H, X: (u) => ml + u * W, Y: (v) => mt + H - ((v - 40) / 120) * H };
  }
  function indPart(pts, u) {
    const out = [pts[0]];
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i];
      if (u >= b[0]) out.push(b);
      else { if (u > a[0]) out.push([u, a[1] + ((b[1] - a[1]) * (u - a[0])) / (b[0] - a[0])]); break; }
    }
    return out;
  }
  function indPanel(S, items) {
    const G = indGeo(S);
    let x, w, y;
    if (S.dar) { x = 10; w = 340; y = G.mt + G.H + 70; } else { x = 410; w = 224; y = 10; }
    let s = '';
    items.forEach(([txt, dolgu, renk, k]) => {
      const r = KT(S, x, y, w, [[txt, { k: 1, b: k !== 0 }]], { dolgu, renk });
      s += r.svg; y = r.b + 6;
    });
    return s;
  }
  const ind = (S, uEnd, o = {}) => {
    const G = indGeo(S);
    const pr = (pts, u, c, w, soluk) => {
      const q = indPart(pts, u).map(([a, b]) => [G.X(a), G.Y(b)]);
      return q.length > 1 ? S.cizgi(q, { renk: c, w, soluk }) : '';
    };
    return { G, pr };
  };
  const indAdim = (idx, pEnd, pStart, extra, items) => ({ pEnd, pStart, extra, items, idx });
  function indStep(ad, metin, a, b, qa, qb, dots, panel, ok) {
    return {
      ad, metin,
      ciz: (S, t) => {
        const { G, pr } = ind(S);
        const pg = Math.min(1, t / 1.6);
        const u = a + (b - a) * pg;
        let s = '';
        if (qa == null) s += pr(IP, u, 'accent', 3.6, false);
        else { s += pr(IP, 0.78, 'accent', 2.2, true); s += pr(IQ, qa + (qb - qa) * pg, 'ok', 3.6, false); }
        const head = indPart(qa == null ? IP : IQ, qa == null ? u : qa + (qb - qa) * pg).slice(-1)[0];
        s += S.daire(G.X(head[0]), G.Y(head[1]), 6, { dolgu: dots && u >= dots ? 'crit' : (qa == null ? 'accent' : 'ok'), renk: 'paper', w: 2 });
        if (ok) s += ok(S, G, pg);
        s += indPanel(S, panel);
        return s;
      }
    };
  }
  VIZ.kl03b_induksiyon = (el) => SEKIL.adim(el, {
    vb: [640, 300], vbDar: [360, 475], hareket: true, oto: false, baslik: 'İndüksiyondan entübasyona ortalama basınç seyri (şematik)',
    ortak: (S) => {
      const G = indGeo(S);
      let s = `<rect x="${G.ml}" y="${S.f(G.Y(120))}" width="${G.W}" height="${S.f(G.Y(80) - G.Y(120))}" style="fill:${S.renk('ok-soft')}"/>`;
      s += `<path d="M${G.ml} ${G.mt}V${G.mt + G.H}H${G.ml + G.W}" style="fill:none;stroke:${S.renk('muted')};stroke-width:1.5"/>`;
      s += S.cizgi([[G.ml, G.Y(100)], [G.ml + G.W, G.Y(100)]], { renk: 'muted', w: 1.2, kesik: true });
      [50, 100, 150].forEach((v) => { s += S.t(G.ml - 7, G.Y(v) + 5, String(v), { a: 'end', c: 'k m' }); });
      s += S.t(S.dar ? 14 : 15, G.mt + G.H / 2, S.dar ? 'Basınç (% preop)' : 'Ortalama basınç (% preop)', { a: 'middle', c: 'k', r: -90 });
      s += S.t(G.ml + G.W - 4, G.Y(114), 'Preop ± %20', { a: 'end', c: 'k b', renk: 'ok' });
      [[0.08, 'Preop'], [0.30, 'İndüksiyon'], [0.62, 'Laringoskopi'], [0.90, 'İdame']].forEach(([u, ad]) => { s += S.t(G.X(u), G.mt + G.H + 20, ad, { a: 'middle', c: 'k m' }); });
      s += S.t(G.ml + G.W / 2, G.mt + G.H + 42, 'Zaman (birimsiz)', { a: 'middle', c: 'k m' });
      return s;
    },
    adimlar: [
      indStep('Başlangıç', 'Hedef, basıncı preoperatif düzeyin %20’si içinde tutmaktır; sınırda hipertansiyonu olan hasta normotansif gibi yönetilebilir. [[K7 s. 720–721]]', 0, 0.18, null, null, 9, [['Hedef: preoperatif basıncın ± %20’si içinde', 'ok-soft', 'ok']]),
      indStep('İndüksiyon', 'Preoperatif kontrolden bağımsız olarak indüksiyona abartılı hipotansiyon görülür; ilaçların çoğu vazodilatör ya da kardiyak depresandır, hasta hacmi azalmış gelebilir. [[K7 s. 721]]', 0.18, 0.40, null, null, 0.3,
        [['Vazodilatör / kardiyak depresan ilaçlar', 'crit-soft', 'crit'], ['Hacim eksikliği', 'crit-soft', 'crit'], ['Sempatolitik: vagal etkinlik karşılıksız', 'crit-soft', 'crit']],
        (S, G, pg) => S.t(G.X(0.30), G.Y(65) + 24, 'abartılı düşüş', { a: 'middle', c: 'k b', renk: 'crit' })),
      indStep('Vazopresör', 'Küçük doz doğrudan etkili fenilefrin (25–50 mcg) yararlıdır; sempatolitik alanda efedrine yanıt azalabilir; vazopressin ya da norepinefrin de kullanılabilir. [[K7 s. 722]]', 0.40, 0.56, null, null, 99,
        [['Fenilefrin 25–50 mcg', 'ok-soft', 'ok']],
        (S, G, pg) => S.ok([[G.X(0.40) + 4, G.Y(70)], [G.X(0.50), G.Y(96)]], { renk: 'ok', w: 3 }) + S.t(G.X(0.50) + 8, G.Y(78), 'fenilefrin', { c: 'k b', renk: 'ok' })),
      indStep('Laringoskopi', 'Hava yolu manipülasyonunda ağır hipertansiyon gelişebilir; özellikle taşikardiyle birlikteyse iskemiyi ya da ventrikül disfonksiyonunu tetikleyebilir. [[K7 s. 721]]', 0.56, 0.78, null, null, 0.62,
        [['Hava yolu manipülasyonu: ağır hipertansiyon', 'crit-soft', 'crit']],
        (S, G, pg) => (pg > 0.5 ? S.t(G.X(0.60), G.Y(145) - 12, 'yükselme', { a: 'end', c: 'k b', renk: 'crit' }) : '')),
      indStep('Önleme', 'Entübasyondan önce bu tekniklerden biri yükselmeyi azaltır. [[K7 s. 722]]', 0, 0, 0.56, 0.78, 99,
        [['Volatil ile derinleştir', 'ok-soft', 'ok'], ['Fentanil 2,5–5 mcg/kg · alfentanil 15–25 · sufentanil 0,5–1,0 · remifentanil 0,5–1 mcg/kg', 'ok-soft', 'ok'], ['Lidokain 1,5 mg/kg IV / intratrakeal / topikal', 'ok-soft', 'ok'], ['Esmolol 0,3–1,5 mg/kg · metoprolol 1–5 mg · labetalol 5–20 mg', 'ok-soft', 'ok']]),
      indStep('İdame', 'İdame volatil ya da intravenöz ajanla güvenle yapılır; volatil ajan ya da vazodilatör eklemek kontrolü kolaylaştırır. [[K7 s. 722]]', 0, 0, 0.78, 1, 99,
        [['Volatil ya da IV vazodilatör eklenebilir', 'ok-soft', 'ok']])
    ]
  });

  /* ============ 6. Ajan seçimi ============ */
  const AJ = [['Metoprolol', 'dk / saat'], ['Esmolol', 'dk / dk'], ['Labetalol', 'dk / saat'], ['Nikardipin', 'dk / saat'], ['Klevidipin', 'dk / dk'], ['Nitroprussid', 'sn / dk'], ['Nitrogliserin', 'dk / dk'], ['Fenoldopam', 'dk / dk'], ['Hidralazin', 'dk / saat'], ['Enalaprilat', 'dk / saat']];
  const PROF = {
    a: { ad: 'Hızlı nabız, iyi ventrikül', on: ['Metoprolol', 'Esmolol', 'Labetalol'], kac: ['Hidralazin'], o: 'β-blokaj tek başına ya da ek olarak iyi seçimdir; labetalol α+β blokajla refleks taşikardi yapmaz. [[K7 s. 723]]' },
    b: { ad: 'Bronkospastik hastalık', on: ['Nikardipin', 'Klevidipin'], kac: ['Metoprolol', 'Esmolol', 'Labetalol'], o: 'β-blokaj reaktif hava yolunda görece kontrendikedir; nikardipin ya da klevidipin tercih edilebilir. [[K7 s. 723]]' },
    c: { ad: 'Miyokard iskemisi', on: ['Nitrogliserin'], kac: [], o: 'Nitrogliserin daha az etkili olabilir ama iskemiyi tedavi etmede ve önlemede yararlıdır. [[K7 s. 723]]' },
    d: { ad: 'Orta–ağır, hızlı kontrol', on: ['Nitroprussid'], kac: [], o: 'En hızlı ve etkili ajandır (etkisi saniyeler içinde başlar, dakikalar sürer), ama büyük ölçüde yerini başka ajanlara bırakmıştır. [[K7 s. 723]]' },
    e: { ad: 'Böbrek kan akımı', on: ['Fenoldopam'], kac: [], o: 'Dopaminerjik (D₁) agonisttir, böbrek kan akımını artırır. [[K7 s. 717]][[K7 s. 723]]' },
    f: { ad: 'Yavaş kalp hızı', on: ['Nikardipin', 'Klevidipin', 'Nitroprussid', 'Nitrogliserin'], kac: [], o: 'Vazodilatörler yavaş kalp hızında basıncı kontrol etmede yararlıdır. [[K7 s. 724]]' },
    g: { ad: 'Sürekli kontrol', on: ['Hidralazin'], kac: [], o: 'Sürekli kontrol sağlar ama etkisi gecikir ve refleks taşikardi yapabilir. [[K7 s. 723]]' }
  };
  VIZ.kl03b_ajan = (el) => SEKIL.sahne(el, {
    vb: [640, 330], vbDar: [360, 625], baslik: 'Hasta profiline göre parenteral antihipertansif ajan seçimi',
    secenek: { id: 'p', ad: 'Hasta profili', liste: Object.keys(PROF).map((d) => ({ d, ad: PROF[d].ad })) },
    ciz: (S, t, p) => {
      const D = S.dar, P = PROF[p.p];
      let s = '';
      const g1 = KT(S, D ? 10 : 40, 6, D ? 340 : 560, [['Önce dışla: yetersiz anestezi derinliği · hipoksemi · hiperkapni', { k: 1 }]], { dolgu: 'warn-soft', renk: 'warn', w: 2 });
      s += g1.svg;
      const g2w = D ? 340 : 320;
      const g2 = KT(S, D ? 10 : 160, g1.b + 24, g2w, [['Derinleştirmeye (volatil) yanıt yok', { k: 1 }]], {});
      s += S.ok([[g1.cx, g1.b], [g2.cx, g2.y]], { renk: 'muted', w: 2 }) + g2.svg;
      const cols = D ? 2 : 5, cw = D ? 168 : 122, gp = D ? 4 : 5, ch = D ? 76 : 70;
      const y0 = g2.b + 26;
      s += S.ok([[g2.cx, g2.b], [g2.cx, y0 - 2]], { renk: 'muted', w: 2 });
      AJ.forEach(([ad, sure], i) => {
        const x = (S.w - (cols * cw + (cols - 1) * gp)) / 2 + (i % cols) * (cw + gp), y = y0 + Math.floor(i / cols) * (ch + 8);
        const oner = P.on.includes(ad), kac = P.kac.includes(ad);
        const paras = [[ad, { b: 1 }], [sure, { k: 1, m: 1 }]];
        if (oner) paras.push(['ÖNER', { k: 1, b: 1, renk: 'ok' }]); else if (kac) paras.push(['KAÇIN', { k: 1, b: 1, renk: 'crit' }]);
        s += KT(S, x, y, cw, paras, { h: ch, dolgu: oner ? 'ok-soft' : 'paper', renk: oner ? 'ok' : kac ? 'crit' : 'line', w: oner ? 2.8 : kac ? 2.2 : 1.2, kesik: kac, soluk: !oner && !kac, pad: 6 }).svg;
      });
      const ly = y0 + Math.ceil(AJ.length / cols) * (ch + 8) + 14;
      s += S.t(S.w / 2, ly, D ? ['Yeşil: önerilen · kesik kırmızı: kaçınılan.', 'Çip altı: etki başlangıcı / süresi'] : 'Yeşil: önerilen · kesik kırmızı: kaçınılan · çip altı: etki başlangıcı / süresi', { a: 'middle', c: 'k m', lh: 19 });
      return s;
    },
    metin: (p) => `<b>${PROF[p.p].ad}.</b> ${PROF[p.p].o}`
  });

  /* ============ 7. Derlenmede hipertansiyon ============ */
  VIZ.kl03b_postop = (el) => SEKIL.sahne(el, {
    vb: [640, 300], vbDar: [360, 540], baslik: 'Derlenmede hipertansiyon: nedenler, riskler ve yönetim adımları',
    secenek: { id: 'kh', ad: 'Durum', liste: [{ d: 'y', ad: 'Kalp hızı yüksek' }, { d: 'v', ad: 'Kalp hızı yavaş' }, { d: 'n', ad: 'Nedenler' }] },
    ciz: (S, t, p) => {
      const D = S.dar, neden = p.kh === 'n';
      const B = (x, y, w, tx) => KT(S, x, y, w, [[tx, { b: 1, k: 1 }]], { dolgu: neden ? 'accent-soft' : 'paper', renk: neden ? 'accent' : 'line', w: neden ? 2.6 : 1.4, r: 16, h: 38 });
      let s = '';
      let c, cy;
      if (!D) {
        const b1 = B(10, 8, 200, 'Solunum anormallikleri'), b2 = B(220, 8, 200, 'Kaygı ve ağrı'), b3 = B(430, 8, 200, 'Hacim yüklenmesi');
        cy = 66;
        c = KT(S, 220, cy, 200, [['Derlenmede hipertansiyon', { b: 1 }]], { dolgu: 'crit-soft', renk: 'crit', w: 2.4, h: 58 });
        const b4 = B(10, cy + 10, 170, 'Mesane distansiyonu');
        const b5 = KT(S, 460, cy, 170, [['Kötü bazal kontrol', { b: 1, k: 1 }], ['(beklenmeli)', { k: 1 }]], { dolgu: neden ? 'accent-soft' : 'paper', renk: neden ? 'accent' : 'line', w: neden ? 2.6 : 1.4, r: 16, h: 58 });
        s += b1.svg + b2.svg + b3.svg + b4.svg + b5.svg + c.svg;
        const ac = neden ? 'accent' : 'muted';
        s += S.ok([[b1.cx, b1.b], [c.cx - 40, cy]], { renk: ac, w: 1.8 }) + S.ok([[b2.cx, b2.b], [c.cx, cy]], { renk: ac, w: 1.8 }) + S.ok([[b3.cx, b3.b], [c.cx + 40, cy]], { renk: ac, w: 1.8 });
        s += S.ok([[b4.x + b4.w, b4.y + 19], [c.x, cy + 29]], { renk: ac, w: 1.8 }) + S.ok([[b5.x, cy + 29], [c.x + c.w, cy + 29]], { renk: ac, w: 1.8 });
      } else {
        const b1 = B(10, 6, 168, 'Solunum anormallikleri'), b2 = B(182, 6, 168, 'Kaygı ve ağrı');
        const y3 = Math.max(b1.b, b2.b) + 6;
        const b3 = B(10, y3, 168, 'Hacim yüklenmesi'), b4 = B(182, y3, 168, 'Mesane distansiyonu');
        const b5 = B(10, Math.max(b3.b, b4.b) + 6, 340, 'Kötü bazal kontrol (beklenmeli)');
        s += b1.svg + b2.svg + b3.svg + b4.svg + b5.svg;
        cy = b5.b + 24;
        s += S.ok([[180, b5.b], [180, cy]], { renk: neden ? 'accent' : 'muted', w: 2 });
        c = KT(S, 50, cy, 260, [['Derlenmede hipertansiyon', { b: 1 }]], { dolgu: 'crit-soft', renk: 'crit', w: 2.4, h: 50 });
        s += c.svg;
      }
      /* riskler */
      const ry = c.b + 28;
      s += S.ok([[D ? 180 : c.cx - 30, c.b], [D ? 180 : 160, ry - 12]], { renk: 'crit', w: 1.8 });
      const r1w = 148, r2w = D ? 330 : 262;
      if (!D) {
        s += S.ok([[c.cx + 30, c.b], [440, ry - 12]], { renk: 'crit', w: 1.8 });
        s += S.rozet(150, ry, 'Yara hematomu', { w: r1w, dolgu: 'crit-soft', renk: 'crit' }) + S.rozet(440, ry, 'Vasküler sütür hattı bozulması', { w: r2w, dolgu: 'crit-soft', renk: 'crit' });
      } else {
        s += S.rozet(180, ry, 'Yara hematomu', { w: r1w, dolgu: 'crit-soft', renk: 'crit' }) + S.rozet(180, ry + 32, 'Vasküler sütür hattı bozulması', { w: r2w, dolgu: 'crit-soft', renk: 'crit' });
      }
      /* adım şeridi */
      const sy = D ? ry + 62 : ry + 34;
      const ilac = p.kh === 'y' ? 'IV labetalol' : p.kh === 'v' ? 'Vazodilatör' : null;
      const A1 = [['1 Nedeni düzelt', { b: 1 }]];
      const A2 = [['2 Gerekirse parenteral ajan', { b: 1 }]];
      if (ilac) A2.push([ilac, { b: 1, k: 1, renk: 'ok' }]);
      const A3 = [['3 Oral alımla preop ilaçlara dön', { b: 1 }]];
      if (!D) {
        const st1 = KT(S, 10, sy, 190, A1, { h: 80 }), st2 = KT(S, 225, sy, 190, A2, { h: 80, dolgu: ilac ? 'ok-soft' : 'paper', renk: ilac ? 'ok' : 'line', w: ilac ? 2.6 : 1.4 }), st3 = KT(S, 440, sy, 190, A3, { h: 80 });
        s += st1.svg + st2.svg + st3.svg + S.ok([[200, sy + 40], [225, sy + 40]], { renk: 'muted', w: 2 }) + S.ok([[415, sy + 40], [440, sy + 40]], { renk: 'muted', w: 2 });
      } else {
        const st1 = KT(S, 10, sy, 340, A1, {});
        const st2 = KT(S, 10, st1.b + 16, 340, A2, { dolgu: ilac ? 'ok-soft' : 'paper', renk: ilac ? 'ok' : 'line', w: ilac ? 2.6 : 1.4 });
        const st3 = KT(S, 10, st2.b + 16, 340, A3, {});
        s += st1.svg + st2.svg + st3.svg + S.ok([[180, st1.b], [180, st2.y]], { renk: 'muted', w: 2 }) + S.ok([[180, st2.b], [180, st3.y]], { renk: 'muted', w: 2 });
      }
      return s;
    },
    metin: (p) => ({
      y: '<b>Kalp hızı yüksek.</b> İntravenöz labetalol hipertansiyon ve taşikardiyi birlikte kontrol eder. [[K7 s. 724]]',
      v: '<b>Kalp hızı yavaş.</b> Yavaş kalp hızında vazodilatörler yararlıdır. [[K7 s. 724]]',
      n: '<b>Nedenler.</b> Hipertansiyon çoğu zaman çok etkenlidir; önce katkıda bulunan nedenler düzeltilir, basınç derlenme ünitesinde ve erken dönemde yakından izlenir. [[K7 s. 724]]'
    }[p.kh])
  });
})();
