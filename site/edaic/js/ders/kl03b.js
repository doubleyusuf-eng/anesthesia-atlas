(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.kl03b_karar_atlas22 = el => SEKIL.cizim(el, {
    baslik: "Kan basıncı ölçümü ve muayene",
    giris: "Oturarak ve ayakta ölçümü karşılaştırın. [[K7 s. 719–720]]",
    gorunumler: [{ ad: "Kan basıncı ölçümü ve muayene", resim: 'img/klinik/03b-muayene.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 270, y: 194, ad: "Oturur pozisyonda ölçüm", metin: "Üst kol manşonunu ve kolun altındaki desteği bulun. [[K7 s. 719–720]]" },
        { x: 716, y: 136, ad: "Ayakta ölçüm", metin: "İkinci ölçüm pozisyon değişikliğinin etkisini gösterir. [[K7 s. 719–720]]" },
        { x: 184, y: 512, ad: "Oftalmoskop", metin: "Göz dibi muayenesinde retina damarları değerlendirilir. [[K7 s. 719–720]]" },
        { x: 586, y: 624, ad: "Stetoskop", metin: "Kalp ve akciğer seslerini dinlemek için kullanılır. [[K7 s. 719–720]]" },
        { x: 788, y: 602, ad: "EKG elektrotları", metin: "Yapışkan elektrotlar kalbin elektriksel aktivitesini kaydetmek için cilde yerleştirilir. [[K7 s. 719–720]]" }
      ]
    }]
  });

  VIZ.kl03b_postop_atlas22 = el => SEKIL.cizim(el, {
    baslik: "Derlenmede kan basıncı yükselirse",
    giris: "Olası nedenleri yatak başındaki ipuçlarıyla eşleştirin. [[K7 s. 724]]",
    gorunumler: [{ ad: "Derlenmede kan basıncı yükselirse", resim: 'img/klinik/03b-derlenme.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 284, y: 222, ad: "Oksijen maskesi", metin: "Maskenin konumunu ve hastanın solunumunu değerlendirin. [[K7 s. 724]]" },
        { x: 558, y: 232, ad: "Basınç transdüseri", metin: "Basınç hattını bilekten transdüsere kadar izleyin. [[K7 s. 724]]" },
        { x: 108, y: 144, ad: "Monitör", metin: "Kan basıncı değişimini kalp hızıyla birlikte yorumlayın. [[K7 s. 724]]" },
        { x: 890, y: 78, ad: "İntravenöz sıvı", metin: "Verilen sıvı miktarını ve hacim yüklenmesi olasılığını gözden geçirin. [[K7 s. 724]]" },
        { x: 432, y: 330, ad: "Cerrahi pansuman", metin: "Ağrı ve yara yerinde hematom olasılığını değerlendirin. [[K7 s. 724]]" },
        { x: 602, y: 578, ad: "İdrar torbası", metin: "Drenajın durması mesane distansiyonunu akla getirir. [[K7 s. 724]]" },
        { x: 520, y: 414, ad: "Oksimetre probu", metin: "Parmak probu oksijen satürasyonunun izlenmesini sağlar. [[K7 s. 724]]" }
      ]
    }]
  });

  const P = (S, d, fill, stroke, w = 2, ek = '') => `<path d="${d}" style="fill:${S.renk(fill)};stroke:${S.renk(stroke)};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ek}"/>`;
  const boru = (S, pts, c, w) => S.cizgi(pts, { renk: c, w }) + S.cizgi(pts, { renk: c + '-soft', w: w - 5 });
  const kesit = (pts, u) => {
    const out = [pts[0]];
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i];
      if (u >= b[0]) out.push(b);
      else { if (u > a[0]) out.push([u, a[1] + ((b[1] - a[1]) * (u - a[0])) / (b[0] - a[0])]); break; }
    }
    return out;
  };
  const ara = (pts, u) => { const k = kesit(pts, u); return k[k.length - 1][1]; };
  /* arter basıncı dalgası: 0..1 (diyastol → sistol), dikrotik çentikli */
  const dalga = (q) => {
    if (q < 0.1) return 0.5 - 0.5 * Math.cos((Math.PI * q) / 0.1);
    if (q < 0.32) return 1 - 0.4 * ((q - 0.1) / 0.22);
    if (q < 0.36) return 0.6 - 0.08 * ((q - 0.32) / 0.04);
    if (q < 0.42) return 0.52 + 0.06 * ((q - 0.36) / 0.06);
    return 0.58 * Math.exp(-(q - 0.42) * 3.4);
  };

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
      s += S.cizgi([[X(180), mt], [X(180), mt + H]], { renk: 'crit', w: 2, kesik: true });
      s += S.cizgi([[ml, Y(110)], [ml + W, Y(110)]], { renk: 'crit', w: 2, kesik: true });
      s += S.t(ml + W - 4, Y(110) + 17, S.dar ? 'Risk eşiği 180/110' : 'Perioperatif risk eşiği 180/110', { a: 'end', c: 'k b', renk: 'crit' });
      const px = X(p.sis), py = Y(p.dia);
      s += S.daire(px, py, 7, { dolgu: 'accent', renk: 'paper', w: 2.2 });
      s += S.t(p.sis > 190 ? px - 12 : px + 12, py - 10, `${p.sis}/${p.dia}`, { c: 'b', a: p.sis > 190 ? 'end' : 'start' });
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

  /* ============ 3. Antihipertansiflerin etki yerleri (nefron, sempatik uç–arteriyol, kalp, RAAS) ============ */
  const SINIF = { t: 'Tiyazid', k: 'Kıvrım diüretiği', kt: 'K⁺ tutucu diüretik', b: 'β-bloker', a1: 'α₁-bloker', a2: 'Santral α₂-agonist', r: 'Rezerpin / guanetidin', kkb: 'KKB', ace: 'ACEİ', arb: 'ARB', v: 'Doğrudan vazodilatör' };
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
    { d: 'y12', ad: 'Öksürük / anjiyoödem', m: { ace: '', arb: '~öksürük daha az' }, o: 'ACEİ’de öksürük ve anjiyoödem (bradikinin yıkımı azalır); ARB’de öksürük daha az. [[K7 s. 717]][[K7 s. 719]]' }
  ];
  /* etki yeri: k sınıf, x/y panel içi (320×190), etiket konumu */
  const YER = {
    A: [{ k: 'k', x: 148, y: 118, lx: 157, ly: 123, la: 'start', l: 'Kıvrım' }, { k: 't', x: 182, y: 76, lx: 182, ly: 56, la: 'middle', l: 'Tiyazid' }, { k: 'kt', x: 224, y: 128, lx: 236, ly: 133, la: 'start', l: 'K⁺ tutucu' }],
    B: [{ k: 'a2', x: 306, y: 26, lx: 296, ly: 18, la: 'end', l: 'Santral α₂' }, { k: 'r', x: 162, y: 60, lx: 150, ly: 52, la: 'end', l: ['Rezerpin /', 'guanetidin'] }, { k: 'a1', x: 196, y: 92, lx: 210, ly: 86, la: 'start', l: 'α₁-bloker' },
      { k: 'kkb', v: 'd', x: 70, y: 144, lx: 74, ly: 168, la: 'middle', l: ['KKB', '(dihidropiridin)'] }, { k: 'v', x: 240, y: 144, lx: 240, ly: 168, la: 'middle', l: ['Doğrudan', 'vazodilatör'] }],
    C: [{ k: 'b', x: 100, y: 62, lx: 40, ly: 44, la: 'middle', l: 'β-bloker' }, { k: 'kkb', v: 'k', x: 160, y: 100, lx: 252, ly: 92, la: 'start', l: ['KKB', 'verapamil', 'diltiazem'], kol: true }],
    D: [{ k: 'ace', x: 232, y: 63, lx: 244, ly: 68, la: 'start', l: 'ACEİ' }, { k: 'arb', x: 300, y: 134, lx: 300, ly: 172, la: 'middle', l: 'ARB' }]
  };
  function yerAcik(Y, z) {
    if (!Object.prototype.hasOwnProperty.call(Y.m, z.k)) return 0;
    const n = Y.m[z.k];
    if (z.v === 'd' && /verapamil/.test(n)) return 0;
    if (z.v === 'k' && /nifedipin/.test(n)) return 0;
    return n.startsWith('~') ? 2 : 1;
  }
  function panelA(S, t) {
    const tub = [[58, 58], [68, 50], [78, 62], [88, 50], [98, 62], [108, 50], [118, 58], [124, 72], [124, 140], [128, 155], [136, 161], [144, 155], [148, 140], [148, 92], [152, 78], [162, 70], [172, 82], [182, 70], [192, 82], [202, 72], [214, 70], [222, 74], [224, 88], [224, 166]];
    let s = boru(S, [[0, 36], [22, 46], [32, 54]], 'crit', 8) + boru(S, [[34, 64], [18, 80], [0, 86]], 'crit', 7);
    s += boru(S, tub, 'basic', 13);
    s += S.daire(40, 58, 21, { dolgu: 'basic-soft', renk: 'basic', w: 3 });
    [[33, 52], [43, 49], [48, 59], [40, 66], [31, 62], [39, 57]].forEach(([x, y]) => { s += S.daire(x, y, 5.2, { dolgu: 'crit-soft', renk: 'crit', w: 1.3 }); });
    s += S.akis(tub, t, { renk: 'clin', n: 7, hiz: 0.1, r: 3 });
    s += S.t(88, 38, 'Na⁺', { a: 'middle', c: 'k b', renk: 'clin' });
    s += S.t(6, 108, ['renin', '(JG)'], { c: 'k m', lh: 15 });
    s += S.t(8, 184, 'Nefron', { c: 'k b m' });
    return s;
  }
  function panelB(S, t) {
    let s = `<rect x="0" y="96" width="320" height="54" style="fill:${S.renk('warn-soft')}"/>`;
    s += `<rect x="0" y="108" width="320" height="30" style="fill:${S.renk('crit-soft')}"/>`;
    for (let x = 6; x < 320; x += 16) {
      s += `<ellipse cx="${x}" cy="102" rx="7" ry="3.3" style="fill:${S.renk('paper')};stroke:${S.renk('warn')};stroke-width:1.1"/>`;
      s += `<ellipse cx="${x + 8}" cy="144" rx="7" ry="3.3" style="fill:${S.renk('paper')};stroke:${S.renk('warn')};stroke-width:1.1"/>`;
    }
    s += S.cizgi([[0, 96], [320, 96]], { renk: 'warn', w: 2 }) + S.cizgi([[0, 150], [320, 150]], { renk: 'warn', w: 2 });
    s += S.cizgi([[0, 108], [320, 108]], { renk: 'crit', w: 1.4 }) + S.cizgi([[0, 138], [320, 138]], { renk: 'crit', w: 1.4 });
    s += S.akis([[0, 123], [320, 123]], t, { renk: 'crit', n: 8, hiz: 0.14, r: 4.5 });
    s += S.cizgi([[312, 34], [280, 40], [240, 48], [206, 60]], { renk: 'basic', w: 4 });
    s += `<ellipse cx="184" cy="68" rx="25" ry="15" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:2"/>`;
    [[175, 63], [185, 61], [194, 67], [180, 72], [190, 74]].forEach(([x, y]) => { s += S.daire(x, y, 3.6, { dolgu: 'paper', renk: 'basic', w: 1.2 }); });
    s += S.akis([[180, 84], [176, 95]], t, { renk: 'basic', n: 2, hiz: 0.6, r: 2.6 }) + S.akis([[192, 84], [196, 95]], t + 0.4, { renk: 'basic', n: 2, hiz: 0.6, r: 2.6 });
    [170, 196].forEach((x) => { s += S.cizgi([[x, 97], [x, 91]], { renk: 'clin', w: 2 }) + S.cizgi([[x - 4, 87], [x, 91], [x + 4, 87]], { renk: 'clin', w: 2 }); });
    s += S.t(8, 16, 'Sempatik uç · arteriyol', { c: 'k b m' });
    s += S.t(206, 32, 'NE', { c: 'k m' });
    return s;
  }
  function panelC(S, t) {
    /* önden dört odacık kesiti; tepe hastanın soluna (ekranda sağ alta) bakar */
    const kalp = 'M92 54C68 64 62 100 80 126C100 152 152 170 214 174C236 170 248 150 246 122C244 88 226 58 196 46C170 38 118 42 92 54Z';
    const ps = 1 + 0.025 * Math.max(0, Math.sin(2 * Math.PI * t * 1.2));
    let s = boru(S, [[168, 50], [166, 24], [184, 10], [214, 14]], 'crit', 13) + boru(S, [[140, 52], [136, 26], [112, 16]], 'basic', 11);
    s += boru(S, [[96, 56], [92, 30]], 'basic', 10);
    let h = P(S, kalp, 'warn-soft', 'crit', 2.4);
    h += P(S, 'M86 76C88 60 112 54 130 60C142 68 142 92 128 100C108 104 86 96 86 76Z', 'basic-soft', 'basic', 1.4);
    h += P(S, 'M176 58C182 48 214 50 224 64C228 76 216 86 198 86C182 84 172 70 176 58Z', 'crit-soft', 'crit', 1.4);
    h += P(S, 'M90 116C108 108 150 106 168 114C176 132 182 150 190 164C146 158 104 140 90 116Z', 'basic-soft', 'basic', 1.4);
    h += P(S, 'M190 102C204 96 222 102 226 116C230 134 224 152 212 158C204 144 194 126 190 102Z', 'crit-soft', 'crit', 1.4);
    h += P(S, 'M152 52C160 80 172 120 204 172', 'none', 'crit', 2.2);
    h += P(S, 'M80 104C120 100 180 96 240 94', 'none', 'muted', 1.2, ';stroke-dasharray:4 4');
    s += `<g transform="translate(160 110) scale(${S.f(ps * 100) / 100}) translate(-160 -110)">${h}</g>`;
    s += S.t(250, 150, ['kalın SV', 'duvarı'], { c: 'k m', lh: 15 });
    s += S.t(8, 16, 'Kalp', { c: 'k b m' });
    return s;
  }
  function panelD(S, t) {
    const bon = (x0, y, n, c) => { let s = ''; for (let i = 0; i < n; i++) s += S.daire(x0 + i * 9, y, 4.2, { dolgu: c + '-soft', renk: c, w: 1.2 }); return s; };
    let s = S.t(8, 16, 'Renin–anjiyotensin', { c: 'k b m' });
    s += bon(12, 40, 12, 'basic') + S.t(70, 60, 'Anjiyotensinojen', { a: 'middle', c: 'k m' });
    s += S.ok([[120, 40], [144, 40]], { renk: 'muted', w: 2 }) + S.t(132, 30, 'renin', { a: 'middle', c: 'k m' });
    s += bon(150, 40, 10, 'clin') + S.t(190, 60, 'Anj I', { a: 'middle', c: 'k m' });
    s += S.ok([[232, 48], [232, 78]], { renk: 'muted', w: 2 });
    s += bon(215, 88, 8, 'crit') + S.t(247, 108, 'Anj II', { a: 'middle', c: 'k m' });
    s += bon(12, 88, 9, 'warn') + S.t(48, 108, 'Bradikinin', { a: 'middle', c: 'k m' });
    s += S.ok([[92, 88], [138, 88]], { renk: 'muted', w: 2, kesik: true }) + S.t(115, 80, 'ACE', { a: 'middle', c: 'k m' }) + S.t(144, 93, 'inaktif', { c: 'k m' });
    for (let x = 142; x < 318; x += 7) { s += S.daire(x, 128, 2.8, { dolgu: 'basic-soft', renk: 'basic', w: 0.9 }) + S.daire(x, 141, 2.8, { dolgu: 'basic-soft', renk: 'basic', w: 0.9 }); }
    let d = 'M250 150'; for (let i = 0; i < 7; i++) { const x = 250 + i * 6; d += i % 2 ? `L${x} 150L${x + 6} 150` : `L${x} 118L${x + 6} 118`; }
    s += P(S, d, 'none', 'clin', 3);
    s += S.akis([[279, 94], [272, 114]], t, { renk: 'crit', n: 1, hiz: 0.5, r: 4.2 });
    s += S.t(150, 166, ['vazokonstriksiyon', 'aldosteron ↑'], { a: 'middle', c: 'k m', lh: 15 });
    return s;
  }
  const PANEL = { A: panelA, B: panelB, C: panelC, D: panelD };
  VIZ.kl03b_ilac = (el) => SEKIL.sahne(el, {
    vb: [640, 386], vbDar: [360, 776], hareket: true, baslik: 'Antihipertansif ilaçların etki yerleri ve yan etkiye göre sorumlu sınıflar',
    secenek: { id: 'y', ad: 'Yan etki', liste: YAN.map((y) => ({ d: y.d, ad: y.ad })) },
    ciz: (S, t, p) => {
      const Y = YAN.find((y) => y.d === p.y);
      const kon = S.dar ? { A: [20, 0], B: [20, 194], C: [20, 388], D: [20, 582] } : { A: [0, 0], B: [320, 0], C: [0, 194], D: [320, 194] };
      let s = S.dar
        ? [194, 388, 582].map((y) => S.cizgi([[10, y - 2], [350, y - 2]], { renk: 'line', w: 1 })).join('')
        : S.cizgi([[320, 6], [320, 380]], { renk: 'line', w: 1 }) + S.cizgi([[6, 192], [634, 192]], { renk: 'line', w: 1 });
      Object.keys(PANEL).forEach((k) => {
        let g = PANEL[k](S, t);
        YER[k].forEach((z) => {
          const a = yerAcik(Y, z), c = a === 2 ? 'warn' : 'crit';
          if (z.kol && a) g += S.cizgi([[z.x + 8, z.y], [z.lx - 6, z.ly - 5]], { renk: c, w: 1.4 });
          if (a) {
            const r = 9 + (S.RM ? 0 : 3 * (0.5 + 0.5 * Math.sin(t * 5)));
            g += `<circle cx="${z.x}" cy="${z.y}" r="${S.f(r + 4)}" style="fill:none;stroke:${S.renk(c)};stroke-width:2;opacity:.45"/>` + S.daire(z.x, z.y, 8, { dolgu: c, renk: 'paper', w: 2 });
          } else g += S.daire(z.x, z.y, 5.5, { dolgu: 'paper', renk: 'muted', w: 1.4 });
          g += S.t(z.lx, z.ly, z.l, { a: z.la, c: a ? 'k b' : 'k m', renk: a ? c : undefined, lh: 15 });
        });
        s += `<g transform="translate(${kon[k][0]} ${kon[k][1]})">${g}</g>`;
      });
      return s;
    },
    metin: (p) => {
      const Y = YAN.find((y) => y.d === p.y);
      const ad = Object.keys(SINIF).filter((k) => Y.m[k] !== undefined).map((k) => SINIF[k] + (Y.m[k] ? ` (${Y.m[k].replace('~', '')})` : '')).join(', ');
      return `<b>${Y.ad}:</b> ${ad}. ${Y.o}`;
    }
  });

  /* ============ 4. Karar algoritması ============ */
  VIZ.kl03b_karar = (el) => SEKIL.sahne(el, {
    vb: [640, 360], vbDar: [360, 596], baslik: 'Ameliyat sabahı yüksek kan basıncı: karar algoritması',
    secenek: {
      id: 's', ad: 'Hasta durumu', liste: [
        { d: 'a', ad: 'Basınç < 180/110' }, { d: 'b', ad: '≥ 180/110, elektif, organ tutulumu olası' },
        { d: 'c', ad: '≥ 180/110, girişim ertelenemez' }, { d: 'd', ad: 'ACEİ/ARB alıyor' }]
    },
    ciz: (S, t, p) => {
      const act = { a: ['d1', 'd1h', 'a1'], b: ['d1', 'd1e', 'd2', 'd2e', 'a2', 'not'], c: ['d1', 'd1e', 'd2', 'd2h', 'a3', 'not'], d: ['d3', 'k1', 'k2'] }[p.s];
      const on = (id) => act.includes(id);
      const D = S.dar;
      const elmas = (id, cx, cy, w, h, sat) => P(S, `M${cx} ${cy - h / 2}L${cx + w / 2} ${cy}L${cx} ${cy + h / 2}L${cx - w / 2} ${cy}Z`, on(id) ? 'accent-soft' : 'paper', on(id) ? 'accent' : 'line', on(id) ? 2.6 : 1.4)
        + `<g style="opacity:${on(id) ? 1 : 0.45}">${S.t(cx, cy - 3, sat, { a: 'middle', c: 'k b', lh: 16 })}</g>`;
      const eylem = (id, x, y, w, h, sat, c = 'ok') => S.kutu(x, y, w, h, { dolgu: on(id) ? c + '-soft' : 'paper', renk: on(id) ? c : 'line', w: on(id) ? 2.6 : 1.3, r: 14 })
        + `<g style="opacity:${on(id) ? 1 : 0.45}">${S.t(x + w / 2, y + 21, sat, { a: 'middle', c: 'k', lh: 16 }).replace('<tspan', '<tspan font-weight="700"')}</g>`;
      const kol = (id, pts, et, ex, ey, ea) => S.ok(pts, { renk: on(id) ? 'accent' : 'muted', w: on(id) ? 2.8 : 1.4, soluk: !on(id) }) + (et ? S.t(ex, ey, et, { a: ea, c: 'k b', renk: on(id) ? 'accent' : 'muted' }) : '');
      let s = '';
      const c1 = D ? 130 : 250, dw = D ? 200 : 220, dh = 70;
      s += elmas('d1', c1, 42, dw, dh, ['Yinelenen ölçüm', '≥ 180/110 mm Hg?']);
      if (D) {
        s += kol('d1h', [[c1 + dw / 2, 42], [298, 42], [298, 84]], 'Hayır', c1 + dw / 2 + 6, 34, 'start');
        s += eylem('a1', 240, 86, 116, 68, ['Devam', 'ilaçlar', 'sürer']);
      } else {
        s += kol('d1h', [[c1 - dw / 2, 42], [70, 42], [70, 96]], 'Hayır', c1 - dw / 2 - 6, 34, 'end');
        s += eylem('a1', 10, 98, 120, 68, ['Ameliyata devam', 'ilaçlar sabaha', 'dek sürer']);
      }
      const y2 = D ? 172 : 152;
      s += kol('d1e', [[c1, 42 + dh / 2], [c1, y2 - dh / 2]], 'Evet', c1 + 8, 42 + dh / 2 + 22, 'start');
      s += elmas('d2', c1, y2, dw, dh, ['Elektif ve organ', 'tutulumu olası?']);
      const ay = y2 + dh / 2 + 34;
      if (D) {
        s += kol('d2e', [[c1, y2 + dh / 2], [c1 - 40, y2 + dh / 2 + 18], [c1 - 40, ay]], 'Evet', c1 - 46, y2 + dh / 2 + 22, 'end');
        s += kol('d2h', [[c1 + dw / 2, y2], [262, y2], [262, ay]], 'Hayır', c1 + dw / 2 + 4, y2 - 8, 'start');
        s += eylem('a2', 10, ay, 160, 70, ['Ertele', 'oral tedaviyi', 'düzelt'], 'warn');
        s += eylem('a3', 186, ay, 164, 70, ['Ameliyata al', 'hızlı etkili', 'IV ajanla kontrol']);
      } else {
        s += kol('d2e', [[c1 - dw / 2, y2], [c1 - dw / 2, ay]], 'Evet', c1 - dw / 2 - 6, y2 + 30, 'end');
        s += kol('d2h', [[c1 + dw / 2, y2], [c1 + dw / 2, ay]], 'Hayır', c1 + dw / 2 + 6, y2 + 30, 'start');
        s += eylem('a2', 66, ay, 150, 70, ['Ertele', 'oral tedaviyi düzelt', '(gecikme riski)'], 'warn');
        s += eylem('a3', 284, ay, 160, 70, ['Ameliyata al', 'hızlı etkili', 'IV ajanla kontrol']);
      }
      const ny = ay + 92;
      s += S.t(D ? 180 : 255, ny, D ? 'İki yolda kardiyak olay sıklığı benzer olabilir' : 'İki yolda kardiyak olay sıklığı benzer olabilir', { a: 'middle', c: 'k m' });
      s += S.rozet(D ? 180 : 255, ny + 26, D ? 'Hızlı normotansiyon hedeflenmez' : 'Hızlı normotansiyon hedeflenmez: serebral perfüzyon', { dolgu: on('not') ? 'crit-soft' : 'paper', renk: on('not') ? 'crit' : 'line', w: D ? 290 : 380 });
      /* ACEİ / ARB */
      const c3 = D ? 180 : 525, y3 = D ? ny + 96 : 42;
      s += elmas('d3', c3, y3, D ? 220 : 210, dh, ['ACEİ / ARB', 'alıyor mu?']);
      const ky = y3 + dh / 2 + 34;
      const kx1 = D ? 10 : 425, kx2 = D ? 186 : 530, kw = D ? 164 : 100;
      s += kol('k1', [[c3, y3 + dh / 2], [c3, y3 + dh / 2 + 14], [kx1 + kw / 2, y3 + dh / 2 + 14], [kx1 + kw / 2, ky]], 'Evet', c3 + 6, y3 + dh / 2 + 12, 'start');
      s += kol('k2', [[c3, y3 + dh / 2 + 14], [kx2 + kw / 2, y3 + dh / 2 + 14], [kx2 + kw / 2, ky]], '', 0, 0);
      s += eylem('k1', kx1, ky, kw, 86, D ? ['Sabah kes', 'intraop', 'hipotansiyon ↓'] : ['Sabah kes', 'intraop', 'hipotansiyon ↓'], 'warn');
      s += eylem('k2', kx2, ky, kw, 86, D ? ['Sürdür', 'periop HT ve', 'IV ilaç ↓'] : ['Sürdür', 'periop HT', 've IV ilaç ↓']);
      if (!D) s += S.t(c3 + 16, ky + 112, ['Kesilirse ameliyat sonrası', 'yeniden başlatılmalı'], { a: 'middle', c: 'k m', lh: 16 });
      return s;
    },
    metin: (p) => ({
      a: '<b>Basınç &lt; 180/110.</b> Bu düzey artmış perioperatif riskle ilişkilendirilmemiştir; antihipertansifler ameliyat sabahına dek sürdürülür. [[K7 s. 712]][[K7 s. 718]]',
      b: '<b>≥ 180/110, elektif, organ tutulumu olası.</b> Kararı şiddet, iskemi, ventrikül disfonksiyonu, serebrovasküler ya da renal tutulum olasılığı ve girişimin aciliyeti belirler; sürekli diyastolik &gt; 110 mm Hg hastada erteleme, beklenen yarar riski aştığında seçilir; yol gösteren çalışma azdır. [[K7 s. 718]]',
      c: '<b>≥ 180/110, girişim ertelenemez.</b> Hızlı etkili intravenöz ajanlarla kontrol; preoperatif hipertansiyonu olan hastada intraoperatif hipotansiyon da daha olasıdır. [[K7 s. 712–713]]',
      d: '<b>ACEİ/ARB alıyor.</b> Bazı klinisyenler intraoperatif hipotansiyon nedeniyle keser; kesmek belirgin perioperatif hipertansiyon ve parenteral ilaç gereksinimini artırır, ilacın ameliyat sonrası yeniden başlatılmasını gerektirir. [[K7 s. 718]]'
    }[p.s])
  });

  /* ============ 5. İndüksiyondan entübasyona arter basıncı dalgası ============ */
  const IP = [[0, 100], [0.18, 100], [0.30, 65], [0.40, 65], [0.48, 98], [0.56, 100], [0.62, 145], [0.70, 122], [0.78, 100], [1, 100]];
  const IQ = [[0, 100], [0.56, 100], [0.62, 109], [0.68, 106], [0.78, 100], [1, 100]];
  function indGeo(S) {
    const ml = S.dar ? 46 : 58, mt = 40;
    const W = S.w - ml - (S.dar ? 10 : 20), H = S.dar ? 206 : 196;
    return { ml, mt, W, H, X: (u) => ml + u * W, Y: (v) => mt + H - ((v - 30) / 160) * H };
  }
  function iz(S, G, tr, u0, u1, renk, w, soluk) {
    if (u1 <= u0) return '';
    const nb = 26, pts = [];
    for (let u = u0; u <= u1 + 1e-9; u += 1 / (nb * 22)) {
      const M = ara(tr, u), dp = 0.4 * M;
      pts.push([G.X(u), G.Y(M - dp * 0.42 + dp * dalga((u * nb) % 1))]);
    }
    return S.cizgi(pts, { renk, w, soluk });
  }
  function indStep(ad, metin, a, b, alt, ek) {
    return {
      ad, metin,
      ciz: (S, t) => {
        const G = indGeo(S);
        const pg = Math.min(1, t / 1.6), u = a + (b - a) * pg;
        let s = '';
        if (!alt) {
          s += iz(S, G, IP, 0, u, 'crit', 2.2);
          s += S.cizgi(kesit(IP, u).map(([x, y]) => [G.X(x), G.Y(y)]), { renk: 'ink', w: 1.6, kesik: true, soluk: true });
          const M = ara(IP, u);
          s += S.daire(G.X(u), G.Y(M), 5.5, { dolgu: 'crit', renk: 'paper', w: 2 });
        } else {
          s += iz(S, G, IP, 0, 0.56, 'crit', 2.2) + iz(S, G, IP, 0.56, 0.78, 'crit', 1.6, true);
          s += iz(S, G, IQ, 0.56, u, 'ok', 2.4);
          s += S.daire(G.X(u), G.Y(ara(IQ, u)), 5.5, { dolgu: 'ok', renk: 'paper', w: 2 });
        }
        if (ek) s += ek(S, G, pg);
        return s;
      }
    };
  }
  VIZ.kl03b_induksiyon = (el) => SEKIL.adim(el, {
    vb: [640, 300], vbDar: [360, 296], hareket: true, oto: false, baslik: 'İndüksiyondan entübasyona arter basıncı dalgası (şematik)',
    ortak: (S) => {
      const G = indGeo(S);
      let s = `<rect x="${G.ml}" y="${S.f(G.Y(120))}" width="${S.f(G.W)}" height="${S.f(G.Y(80) - G.Y(120))}" style="fill:${S.renk('ok-soft')}"/>`;
      [50, 100, 150].forEach((v) => { s += S.cizgi([[G.ml, G.Y(v)], [G.ml + G.W, G.Y(v)]], { renk: 'line', w: 1 }) + S.t(G.ml - 7, G.Y(v) + 5, String(v), { a: 'end', c: 'k m' }); });
      s += `<path d="M${G.ml} ${G.mt}V${G.mt + G.H}H${G.ml + G.W}" style="fill:none;stroke:${S.renk('muted')};stroke-width:1.5"/>`;
      s += S.t(S.dar ? 12 : 15, G.mt + G.H / 2, S.dar ? 'Basınç (% preop)' : 'Arter basıncı (% preop)', { a: 'middle', c: 'k', r: -90 });
      s += S.t(G.ml + G.W - 4, G.Y(80) - 6, 'preop ± %20', { a: 'end', c: 'k b', renk: 'ok' });
      [[0.18, 'İndüksiyon'], [0.56, 'Laringoskopi']].forEach(([u, ad]) => {
        s += S.cizgi([[G.X(u), G.mt - 4], [G.X(u), G.mt + G.H]], { renk: 'muted', w: 1.2, kesik: true });
        s += S.rozet(G.X(u), G.mt - 20, ad, { dolgu: 'paper', renk: 'muted' });
      });
      s += S.t(G.X(0.06), G.mt + G.H + 20, 'Preop', { a: 'middle', c: 'k m' }) + S.t(G.X(0.92), G.mt + G.H + 20, 'İdame', { a: 'middle', c: 'k m' });
      if (!S.dar) s += S.t(G.ml + G.W / 2, G.mt + G.H + 42, 'Zaman · kırmızı: arter basıncı dalgası, kesik: ortalama basınç', { a: 'middle', c: 'k m' });
      return s;
    },
    adimlar: [
      indStep('Başlangıç', 'Hedef, basıncı preoperatif düzeyin %20’si içinde tutmaktır; sınırda hipertansiyonu olan hasta normotansif gibi yönetilebilir. [[K7 s. 720–721]]', 0, 0.18),
      indStep('İndüksiyon', 'Preoperatif kontrolden bağımsız olarak indüksiyona abartılı hipotansiyon görülür: ilaçların çoğu vazodilatör ya da kardiyak depresandır, hasta hacmi azalmış gelebilir, sempatolitik alanda vagal etkinlik karşılıksız kalır. [[K7 s. 721]]', 0.18, 0.40, false,
        (S, G) => S.t(G.X(0.35), G.Y(40) + 2, 'abartılı düşüş', { a: 'middle', c: 'k b', renk: 'crit' })),
      indStep('Vazopresör', 'Küçük doz doğrudan etkili fenilefrin (25–50 mcg) yararlıdır; sempatolitik alanda efedrine yanıt azalabilir; vazopressin ya da norepinefrin de kullanılabilir. [[K7 s. 722]]', 0.40, 0.56, false,
        (S, G) => S.ok([[G.X(0.41), G.Y(42)], [G.X(0.47), G.Y(72)]], { renk: 'ok', w: 2.6 }) + S.rozet(G.X(0.41), G.Y(36), 'fenilefrin', { dolgu: 'ok-soft', renk: 'ok' })),
      indStep('Laringoskopi', 'Hava yolu manipülasyonunda ağır hipertansiyon gelişebilir; özellikle taşikardiyle birlikteyse iskemiyi ya da ventrikül disfonksiyonunu tetikleyebilir. [[K7 s. 721]]', 0.56, 0.78, false,
        (S, G, pg) => (pg > 0.5 ? S.t(G.X(0.68), G.Y(176), 'abartılı yükselme', { a: 'start', c: 'k b', renk: 'crit' }) : '')),
      indStep('Önleme', 'Entübasyondan önce bir teknik seçilir: volatil ajanla derinleştirme; fentanil 2,5–5 mcg/kg (alfentanil 15–25, sufentanil 0,5–1,0, remifentanil 0,5–1 mcg/kg); lidokain 1,5 mg/kg; esmolol 0,3–1,5 mg/kg, metoprolol 1–5 mg ya da labetalol 5–20 mg. Yeşil dalga bantta kalır. [[K7 s. 721–722]]', 0.56, 0.78, true,
        (S, G) => S.rozet(G.X(0.5), G.Y(168), S.dar ? 'opioid · lidokain · β-bl.' : 'volatil · opioid · lidokain · β-bloker', { dolgu: 'ok-soft', renk: 'ok' })),
      indStep('İdame', 'İdame volatil ya da intravenöz ajanla güvenle yapılır; volatil ajan ya da vazodilatör eklemek kontrolü kolaylaştırır. [[K7 s. 722]]', 0.78, 1, true)
    ]
  });

  /* ============ 6. Parenteral ajanlar: başlangıç ve süre (Tablo 21–5) ============ */
  const AJ = [
    ['Nitroprussid', 30, 60, 60, 300, '30–60 sn', '1–5 dk'], ['Nitrogliserin', 60, 60, 180, 300, '1 dk', '3–5 dk'], ['Fenoldopam', 300, 300, 300, 300, '5 dk', '5 dk'],
    ['Klevidipin', 60, 180, 300, 900, '1–3 dk', '5–15 dk'], ['Esmolol', 60, 60, 720, 1200, '1 dk', '12–20 dk'], ['Nikardipin', 60, 300, 10800, 14400, '1–5 dk', '3–4 sa'],
    ['Enalaprilat', 360, 900, 14400, 21600, '6–15 dk', '4–6 sa'], ['Labetalol', 60, 120, 14400, 28800, '1–2 dk', '4–8 sa'], ['Metoprolol', 60, 300, 18000, 28800, '1–5 dk', '5–8 sa'],
    ['Hidralazin', 300, 1200, 14400, 28800, '5–20 dk', '4–8 sa']
  ];
  const PROF = {
    z: { ad: 'Tümü', on: [], kac: [], o: 'Çubuk etkinin başlangıcından bitimine uzanır (logaritmik zaman). Nitroprussid saniyeler içinde başlar ve dakikalar içinde biter; labetalol, metoprolol ve hidralazin saatlerce sürer. [[K7 s. 723]]' },
    a: { ad: 'Hızlı nabız, iyi ventrikül', on: ['Metoprolol', 'Esmolol', 'Labetalol'], kac: ['Hidralazin'], o: 'β-blokaj tek başına ya da ek olarak iyi seçimdir; labetalol α+β blokajla refleks taşikardi yapmaz, hidralazin yapabilir. [[K7 s. 723]]' },
    b: { ad: 'Bronkospazm', on: ['Nikardipin', 'Klevidipin'], kac: ['Metoprolol', 'Esmolol', 'Labetalol'], o: 'β-blokaj reaktif hava yolunda görece kontrendikedir; nikardipin ya da klevidipin tercih edilebilir. [[K7 s. 723]]' },
    c: { ad: 'Miyokard iskemisi', on: ['Nitrogliserin'], kac: [], o: 'Nitrogliserin daha az etkili olabilir ama iskemiyi tedavi etmede ve önlemede yararlıdır. [[K7 s. 723]]' },
    d: { ad: 'Orta–ağır, hızlı', on: ['Nitroprussid'], kac: [], o: 'En hızlı ve etkili ajandır (etkisi saniyeler içinde başlar, dakikalar sürer), ama büyük ölçüde yerini başka ajanlara bırakmıştır. [[K7 s. 723]]' },
    e: { ad: 'Böbrek kan akımı', on: ['Fenoldopam'], kac: [], o: 'Dopaminerjik (D₁) agonisttir, böbrek kan akımını artırır. [[K7 s. 717]][[K7 s. 723]]' },
    f: { ad: 'Yavaş kalp hızı', on: ['Nikardipin', 'Klevidipin', 'Nitroprussid', 'Nitrogliserin'], kac: [], o: 'Vazodilatörler yavaş kalp hızında basıncı kontrol etmede yararlıdır; kitap tek tek ajan adı vermez, vurgulanan çubuklar vazodilatör örnekleridir (Atlas notu). [[K7 s. 724]]' },
    g: { ad: 'Sürekli kontrol', on: ['Hidralazin'], kac: [], o: 'Sürekli kontrol sağlar ama etkisi gecikir ve refleks taşikardi yapabilir. [[K7 s. 723]]' }
  };
  VIZ.kl03b_ajan = (el) => SEKIL.sahne(el, {
    vb: [640, 446], vbDar: [360, 600], baslik: 'Parenteral antihipertansiflerin etki başlangıcı ve süresi, hasta profiline göre seçim',
    secenek: { id: 'p', ad: 'Hasta profili', liste: Object.keys(PROF).map((d) => ({ d, ad: PROF[d].ad })) },
    ciz: (S, t, p) => {
      const D = S.dar, Pr = PROF[p.p];
      const x0 = D ? 12 : 118, x1 = D ? 348 : 500, y0 = D ? 50 : 44, rh = D ? 46 : 34;
      const X = (sn) => x0 + (Math.log(sn / 10) / Math.log(43200 / 10)) * (x1 - x0);
      let s = '';
      const tk = D ? [[10, '10 sn'], [60, '1 dk'], [600, '10 dk'], [3600, '1 sa'], [43200, '12 sa']] : [[10, '10 sn'], [60, '1 dk'], [600, '10 dk'], [3600, '1 sa'], [14400, '4 sa'], [43200, '12 sa']];
      const yb = y0 + AJ.length * rh;
      tk.forEach(([sn, ad], i) => {
        s += S.cizgi([[X(sn), y0 - 8], [X(sn), yb - 6]], { renk: 'line', w: 1, kesik: true });
        s += S.t(X(sn), y0 - 16, ad, { a: D && i === 0 ? 'start' : D && i === tk.length - 1 ? 'end' : 'middle', c: 'k m' });
      });
      AJ.forEach(([ad, o1, o2, d1, d2, ot, dt], i) => {
        const on = Pr.on.includes(ad), kac = Pr.kac.includes(ad), tum = p.p === 'z';
        const c = on ? 'ok' : kac ? 'crit' : tum ? 'clin' : 'muted';
        const soluk = !on && !kac && !tum;
        const y = y0 + i * rh, by = D ? y + 10 : y + 4, bh = D ? 16 : 20;
        const ad2 = (on ? '✓ ' : kac ? '✕ ' : '') + ad;
        if (D) {
          s += S.t(x0, y + 2, ad2, { c: soluk ? 'k m' : 'k b', renk: on || kac ? c : undefined });
          s += S.t(x1, y + 2, `${ot} · ${dt}`, { a: 'end', c: 'k m' });
        } else {
          s += S.t(x0 - 8, by + 15, ad2, { a: 'end', c: soluk ? 'k m' : 'k b', renk: on || kac ? c : undefined });
          s += S.t(x1 + 12, by + 15, `${ot} · ${dt}`, { c: 'k m' });
        }
        const g = (a, b, f, op) => `<rect x="${S.f(X(a))}" y="${by}" width="${S.f(Math.max(3, X(b) - X(a)))}" height="${bh}" rx="4" style="fill:${S.renk(f)};opacity:${op}"/>`;
        let b = g(o1, Math.max(o2, o1 * 1.15), c + '-soft', 1);
        b += g(o2, o1 + d1, c, 0.9) + (o2 + d2 > o1 + d1 ? g(o1 + d1, o2 + d2, c, 0.4) : '');
        b += `<rect x="${S.f(X(o1))}" y="${by}" width="${S.f(Math.max(3, X(o2 + d2) - X(o1)))}" height="${bh}" rx="4" style="fill:none;stroke:${S.renk(c)};stroke-width:${on || kac ? 2.2 : 1.2}${kac ? ';stroke-dasharray:5 4' : ''}"/>`;
        s += `<g style="opacity:${soluk ? 0.35 : 1}">${b}</g>`;
      });
      const ly = yb + (D ? 10 : 22);
      const lg = [['clin-soft', 1, 'başlangıç aralığı'], ['clin', 0.9, 'etki'], ['clin', 0.4, 'süre aralığı']];
      lg.forEach(([f, op, ad], i) => {
        const lx = D ? (i === 1 ? 220 : 12) : 118 + i * 150, lyy = D && i === 2 ? ly + 22 : ly;
        s += `<rect x="${lx}" y="${lyy - 11}" width="22" height="13" rx="3" style="fill:${S.renk(f)};opacity:${op}"/>` + S.t(lx + 28, lyy, ad, { c: 'k m' });
      });
      if (!D) s += S.t(320, ly + 24, 'Zaman ekseni logaritmik · ✓ önerilen · ✕ kaçınılan (kesik)', { a: 'middle', c: 'k m' });
      else s += S.t(12, ly + 46, '✓ önerilen · ✕ kaçınılan · log zaman', { c: 'k m' });
      return s;
    },
    metin: (p) => `<b>${PROF[p.p].ad}.</b> ${PROF[p.p].o}`
  });

  /* ============ 7. Derlenmede hipertansiyon: monitör + sütür hattı ============ */
  const NEDEN = [['Ağrı/kaygı', -14, -6, -12, -2], ['Solunum', -10, -4, -6, -2], ['Hacim yükü', -6, -3, 0, 0], ['Mesane', -8, -4, -4, -1]];
  function poDurum(p) {
    let sb = 196, db = 108, hr = p.kh === 'y' ? 118 : 54;
    for (let i = 0; i < Math.min(4, p.n); i++) { sb += NEDEN[i][1]; db += NEDEN[i][2]; hr += p.kh === 'y' ? NEDEN[i][3] : NEDEN[i][4]; }
    if (p.n >= 5) { if (p.kh === 'y') { sb -= 22; db -= 11; hr -= 22; } else { sb -= 24; db -= 12; hr += 8; } }
    return { sb, db, hr, map: Math.round(db + (sb - db) / 3) };
  }
  function monitor(S, t, x0, y0, w, h, d) {
    let s = S.kutu(x0, y0, w, h, { dolgu: 'paper', renk: 'line', r: 12, w: 1.6 });
    const D = S.dar;
    const tx0 = x0 + 40, tx1 = D ? x0 + w - 12 : x0 + w - 118, ty0 = D ? y0 + 40 : y0 + 14, ty1 = y0 + h - 14;
    const Y = (v) => ty1 - ((v - 40) / 180) * (ty1 - ty0);
    [80, 120, 160, 200].forEach((v) => { s += S.cizgi([[tx0, Y(v)], [tx1, Y(v)]], { renk: 'line', w: 1, kesik: true }) + S.t(tx0 - 6, Y(v) + 5, String(v), { a: 'end', c: 'k m' }); });
    const pts = [], win = 4;
    for (let x = tx0; x <= tx1; x += 1.5) {
      const tau = t - win + ((x - tx0) / (tx1 - tx0)) * win;
      const q = (((tau * d.hr) / 60) % 1 + 1) % 1;
      pts.push([x, Y(d.db + (d.sb - d.db) * dalga(q))]);
    }
    s += S.cizgi(pts, { renk: 'crit', w: 2.4 });
    s += S.t(x0 + 10, y0 + 22, 'ABP', { c: 'k b', renk: 'crit' });
    if (D) {
      s += S.t(x0 + w - 12, y0 + 24, `${d.sb}/${d.db} (${d.map}) · KH ${d.hr}`, { a: 'end', c: 'b', renk: 'crit' });
    } else {
      const rx = x0 + w - 104;
      s += S.cizgi([[rx - 6, y0 + 12], [rx - 6, y0 + h - 12]], { renk: 'line', w: 1 });
      s += S.t(rx, y0 + 40, 'mm Hg', { c: 'k m' }) + `<text x="${rx}" y="${y0 + 72}" class="sk-t sk-b" style="font-size:26px;fill:${S.renk('crit')}">${d.sb}/${d.db}</text>` + S.t(rx, y0 + 96, `ort. ${d.map}`, { c: 'k b', renk: 'crit' });
      s += S.t(rx, y0 + 134, 'KH /dk', { c: 'k m' }) + `<text x="${rx}" y="${y0 + 164}" class="sk-t sk-b" style="font-size:26px;fill:${S.renk('ok')}">${d.hr}</text>`;
    }
    return s;
  }
  function damar(S, t, x0, y0, w, d) {
    const cx = x0 + w / 2, yt = y0 + 40, yb = y0 + 82;
    const R = S.clamp((d.sb - 150) / 46, 0, 1) * 30;
    let s = S.t(x0, y0 + 14, 'Vasküler sütür hattı', { c: 'k b m' });
    if (R > 1) s += `<ellipse cx="${cx}" cy="${S.f(yb + 6 + R * 0.35)}" rx="${S.f(R * 1.9)}" ry="${S.f(R * 0.8)}" style="fill:${S.renk('crit')};opacity:.4"/>`;
    s += P(S, `M${x0} ${yt}L${cx - 4} ${yt - 3}L${cx - 4} ${yb + 3}L${x0} ${yb}Z`, 'crit-soft', 'crit', 2.4);
    s += P(S, `M${cx + 4} ${yt - 3}L${x0 + w} ${yt}L${x0 + w} ${yb}L${cx + 4} ${yb + 3}Z`, 'crit-soft', 'crit', 2.4);
    s += `<ellipse cx="${x0}" cy="${(yt + yb) / 2}" rx="7" ry="${(yb - yt) / 2}" style="fill:${S.renk('crit')};opacity:.35;stroke:${S.renk('crit')};stroke-width:2"/>`;
    s += `<ellipse cx="${x0 + w}" cy="${(yt + yb) / 2}" rx="7" ry="${(yb - yt) / 2}" style="fill:${S.renk('crit-soft')};stroke:${S.renk('crit')};stroke-width:2"/>`;
    s += S.cizgi([[x0 + 6, yt + 6], [cx - 8, yt + 4]], { renk: 'paper', w: 3, soluk: true }) + S.cizgi([[cx + 8, yt + 4], [x0 + w - 8, yt + 6]], { renk: 'paper', w: 3, soluk: true });
    for (let y = yt - 2; y <= yb + 2; y += 8) s += S.cizgi([[cx - 9, y], [cx + 9, y + 5]], { renk: 'ink', w: 1.6 });
    s += S.akis([[x0 + 4, (yt + yb) / 2], [x0 + w - 4, (yt + yb) / 2]], t, { renk: 'crit', n: 6, hiz: (0.12 * d.hr) / 80, r: 4.5 });
    if (d.sb > 168) s += S.akis([[cx, yb + 2], [cx + 4, yb + 14]], t, { renk: 'crit', n: 2, hiz: 0.8, r: 2.6 });
    if (R > 8) s += S.t(cx + R * 1.9 + 6, yb + 14 + R * 0.35, 'hematom', { c: 'k b', renk: 'crit' });
    return s;
  }
  VIZ.kl03b_postop = (el) => SEKIL.sahne(el, {
    vb: [640, 300], vbDar: [360, 470], hareket: true, baslik: 'Derlenmede hipertansiyon: arter basıncı izi, katkıda bulunan nedenler ve sütür hattı',
    secenek: { id: 'kh', ad: 'Kalp hızı', liste: [{ d: 'y', ad: 'Kalp hızı yüksek' }, { d: 'v', ad: 'Kalp hızı yavaş' }] },
    param: [{ id: 'n', ad: 'Uygulanan basamak (0–5)', min: 0, max: 5, adim: 1, deger: 0 }],
    ciz: (S, t, p) => {
      const d = poDurum(p), D = S.dar;
      let s = D ? monitor(S, t, 10, 8, 340, 196, d) : monitor(S, t, 10, 8, 390, 196, d);
      NEDEN.forEach(([ad], i) => {
        const ok = p.n > i;
        const x = D ? (i % 2 ? 265 : 95) : 60 + i * 95, y = D ? 228 + Math.floor(i / 2) * 32 : 232;
        s += S.rozet(x, y, (ok ? '✓ ' : '') + ad, { dolgu: ok ? 'ok-soft' : 'crit-soft', renk: ok ? 'ok' : 'crit', w: D ? 150 : 88 });
      });
      const ilac = p.n >= 5 ? (p.kh === 'y' ? 'IV labetalol' : 'Vazodilatör') : null;
      const iy = D ? 296 : 270;
      s += S.rozet(D ? 180 : 205, iy, ilac ? '5 · ' + ilac : '5 · Parenteral ajan (gerekirse)', { dolgu: ilac ? 'ok-soft' : 'paper', renk: ilac ? 'ok' : 'line', w: D ? 320 : 300 });
      s += D ? damar(S, t, 20, 322, 320, d) : damar(S, t, 418, 30, 212, d);
      if (!D) s += S.t(524, 196, d.sb > 168 ? 'yüksek basınç: sızıntı' : 'basınç denetimde', { a: 'middle', c: 'k m' });
      return s;
    },
    metin: (p) => {
      const d = poDurum(p);
      if (p.n === 0) return `<b>${d.sb}/${d.db} mm Hg.</b> Derlenmede hipertansiyon çoğu zaman çok etkenlidir: solunum anormallikleri, kaygı ve ağrı, hacim yüklenmesi, mesane distansiyonu. Kötü bazal kontrolü olan hastada beklenir. [[K7 s. 724]]`;
      if (p.n < 5) return `<b>${p.n} neden düzeltildi: ${d.sb}/${d.db} mm Hg.</b> Önce katkıda bulunan nedenler düzeltilir; belirgin ve süren yükselme yara hematomuna ve vasküler sütür hattının bozulmasına katkıda bulunabilir. [[K7 s. 724]]`;
      return p.kh === 'y'
        ? `<b>IV labetalol: ${d.sb}/${d.db}, KH ${d.hr}.</b> Hipertansiyon ve taşikardiyi birlikte kontrol eder. Hasta ağızdan almaya başlayınca preoperatif ilaçlar yeniden başlanır. [[K7 s. 724]]`
        : `<b>Vazodilatör: ${d.sb}/${d.db}, KH ${d.hr}.</b> Yavaş kalp hızında basıncı kontrol etmede yararlıdır. Hasta ağızdan almaya başlayınca preoperatif ilaçlar yeniden başlanır. [[K7 s. 724]]`;
    }
  });
})();
