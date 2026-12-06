(function () {
  'use strict';
  const VIZ = window.VIZ;
  const f1 = (v) => String(Math.round(v * 10) / 10);
  const P = (S, d, o = {}) =>
    `<path d="${d}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w ?? 1.6};opacity:${o.op ?? 1};stroke-linejoin:round;stroke-linecap:round${o.kesik ? ';stroke-dasharray:5 4' : ''}"/>`;
  const EL = (S, x, y, rx, ry, o = {}) =>
    `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w ?? 1.4};opacity:${o.op ?? 1}"/>`;
  const C = (S, x, y, r, o = {}) =>
    `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w ?? 1.6};opacity:${o.op ?? 1}"/>`;

  /* ---------- 1) Üst hava yolu anatomik karşılaştırması (SEKIL.cizim) ---------- */
  VIZ.kl19a_havayolu = (el) => SEKIL.cizim(el, {
    baslik: 'Erişkin ve bebek üst hava yolunun sagittal anatomik karşılaştırması',
    giris: 'Sol kesitteki bebek ile sağ kesitteki erişkin üst hava yolu arasındaki anatomik farkları incelemek için numaralı noktalara dokunun [[K7 s. 1673–1674]].',
    gorunumler: [
      {
        ad: 'Bebek (sol) vs Erişkin (sağ)',
        resim: 'img/klinik/19a-havayolu.webp',
        en: 1024,
        boy: 765,
        noktalar: [
          { x: 425, y: 250, ad: 'Bebek: oransal olarak büyük baş', metin: 'Bebekte baş, erişkine göre oransal olarak daha büyüktür [[K7 s. 1673]].' },
          { x: 160, y: 325, ad: 'Bebek: dar nazal pasajlar (~5 aya zorunlu burun solunumu)', metin: 'Dar burun geçitleri nedeniyle yenidoğan ve küçük bebekler yaklaşık 5 aylık olana dek zorunlu burun solunumu yapar [[K7 s. 1670, 1673]].' },
          { x: 190, y: 405, ad: 'Bebek: oransal olarak büyük dil', metin: 'Bebekte dil, erişkine göre oransal olarak daha büyüktür [[K7 s. 1673]].' },
          { x: 245, y: 447, ad: 'Bebek: uzun epiglot', metin: 'Bebekte epiglot erişkine göre daha uzun; trakea ve boyun daha kısadır [[K7 s. 1673]].' },
          { x: 247, y: 492, ad: 'Bebek: yüksek anterior larinks (C4 düzeyi)', metin: 'Glottis bebekte C4 düzeyindeyken erişkinde C6 düzeyindedir; bu yüzden laringeal giriş daha yukarıda ve öndedir [[K7 s. 1673]].' },
          { x: 252, y: 540, ad: 'Bebek: en dar nokta = krikoid kıkırdak (<5 yaş)', metin: '5 yaşın altında hava yolunun en dar yeri subglottik krikoid halkadır; küçük çap nedeniyle 1 mm ödem bile akımı çok düşürür [[K7 s. 1673]].' },
          { x: 660, y: 395, ad: 'Erişkin: oransal olarak küçük dil', metin: 'Erişkinde dil oransal olarak daha küçük, burun geçitleri daha geniştir [[K7 s. 1673]].' },
          { x: 745, y: 500, ad: 'Erişkin: aşağı/posterior larinks (C6) ve glottis darlığı', metin: 'Erişkinde glottis C6 vertebra düzeyindedir ve hava yolunun en dar noktası ses telleri (glottis) açıklığıdır [[K7 s. 1673]].' },
          { x: 752, y: 650, ad: 'Erişkin: daha uzun trakea ve boyun', metin: 'Erişkinde trakea ve boyun daha uzun, trakea çapı daha geniştir; 1 mm mukoza ödemi kesit alanını bebektekinden daha az daraltır [[K7 s. 1673]].' }
        ]
      }
    ]
  });

  /* ---------- 2) Solunum mekaniği, trakea ödemi, hız bağımlı kalp debisi & ekstübasyon ---------- */
  VIZ.kl19a_solunum_kardiyo = (el) => SEKIL.sahne(el, {
    baslik: 'Yenidoğan ve bebekte solunum mekaniği, kalp debisi ve ekstübasyon riski',
    vb: [640, 320],
    vbDar: [360, 480],
    hareket: true,
    sure: 6,
    secenek: {
      id: 'sis',
      ad: 'Fizyolojik eksen',
      liste: [
        { d: 'sol', ad: 'Solunum & 1 mm ödem' },
        { d: 'kard', ad: 'Hız bağımlı kalp debisi' },
        { d: 'ekst', ad: 'Ekstübasyon & ÜSYE' }
      ]
    },
    param: [{ id: 'kah', ad: 'Kalp hızı (kardiyak görünümde)', min: 60, max: 180, adim: 10, deger: 140, birim: '/dk' }],
    ciz: (S, t, p) => {
      const dar = S.dar;
      let s = '';
      if (p.sis === 'sol') {
        const insp = 0.5 + 0.5 * Math.sin(t * 2.4);
        /* Sol panel: Bebek vs Erişkin akciğer ve göğüs duvarı kesiti */
        const ax = 16, ay = 14, aw = dar ? 328 : 302, ah = dar ? 216 : 292;
        s += S.kutu(ax, ay, aw, ah, { dolgu: 'paper', renk: 'line', r: 10 });
        s += S.t(ax + 14, ay + 22, 'Göğüs duvarı, FRC ve O₂ tüketimi', { c: 'b k' });
        const cx1 = ax + aw * 0.28, cx2 = ax + aw * 0.74, cy = ay + 110;
        const rInf = 28 + insp * 5, rAd = 38 + insp * 9;
        /* Bebek akciğeri ve esnek kıkırdak kosta çizgisi (inspiryumda hafif içe çekilme) */
        const cekme = insp * 4;
        s += P(S, `M${f1(cx1 - 42 + cekme)} ${cy - 42} Q${f1(cx1 - 48 + cekme)} ${cy} ${f1(cx1 - 38 + cekme)} ${cy + 40} M${f1(cx1 + 42 - cekme)} ${cy - 42} Q${f1(cx1 + 48 - cekme)} ${cy} ${f1(cx1 + 38 - cekme)} ${cy + 40}`, { renk: 'warn', w: 3, kesik: true });
        s += P(S, `M${f1(cx1)} ${cy - 54} V${cy - 22}`, { renk: 'muted', w: 5 });
        s += P(S, `M${f1(cx1 - 4)} ${cy - 26} C${f1(cx1 - 24)} ${cy - 30} ${f1(cx1 - rInf)} ${cy + 16} ${f1(cx1 - 28)} ${cy + 34} Q${f1(cx1 - 12)} ${cy + 36} ${f1(cx1 - 4)} ${cy + 20} Z`, { dolgu: 'warn-soft', renk: 'warn', w: 1.8 });
        s += P(S, `M${f1(cx1 + 4)} ${cy - 26} C${f1(cx1 + 24)} ${cy - 30} ${f1(cx1 + rInf)} ${cy + 16} ${f1(cx1 + 28)} ${cy + 34} Q${f1(cx1 + 12)} ${cy + 36} ${f1(cx1 + 4)} ${cy + 20} Z`, { dolgu: 'warn-soft', renk: 'warn', w: 1.8 });
        s += S.t(cx1, cy + 56, 'Bebek: düşük FRC', { a: 'middle', c: 'b k', renk: 'warn' });
        s += S.t(cx1, cy + 74, 'VO₂ 6–8 mL/kg/dk', { a: 'middle', c: 'k', renk: 'crit' });
        /* Erişkin akciğer */
        s += P(S, `M${f1(cx2 - 50)} ${cy - 46} Q${f1(cx2 - 56)} ${cy} ${f1(cx2 - 46)} ${cy + 44} M${f1(cx2 + 50)} ${cy - 46} Q${f1(cx2 + 56)} ${cy} ${f1(cx2 + 46)} ${cy + 44}`, { renk: 'basic', w: 2.6 });
        s += P(S, `M${f1(cx2)} ${cy - 54} V${cy - 22}`, { renk: 'muted', w: 6 });
        s += P(S, `M${f1(cx2 - 4)} ${cy - 28} C${f1(cx2 - 28)} ${cy - 34} ${f1(cx2 - rAd)} ${cy + 20} ${f1(cx2 - 34)} ${cy + 40} Q${f1(cx2 - 14)} ${cy + 42} ${f1(cx2 - 4)} ${cy + 24} Z`, { dolgu: 'basic-soft', renk: 'basic', w: 1.8 });
        s += P(S, `M${f1(cx2 + 4)} ${cy - 28} C${f1(cx2 + 28)} ${cy - 34} ${f1(cx2 + rAd)} ${cy + 20} ${f1(cx2 + 34)} ${cy + 40} Q${f1(cx2 + 14)} ${cy + 42} ${f1(cx2 + 4)} ${cy + 24} Z`, { dolgu: 'basic-soft', renk: 'basic', w: 1.8 });
        s += S.t(cx2, cy + 56, 'Erişkin: yüksek FRC', { a: 'middle', c: 'b k', renk: 'basic' });
        s += S.t(cx2, cy + 74, 'VO₂ 3–4 mL/kg/dk', { a: 'middle', c: 'k', renk: 'muted' });
        s += S.t(ax + aw / 2, cy + 98, 'TV ve ölü boşluk/kg ≈ sabit', { a: 'middle', c: 'k m' });
        if (!dar) {
          s += S.rozet(ax + aw / 2, ay + ah - 22, 'Alveol ~8 yaş · Hipoksi deprese edebilir', { dolgu: 'crit-soft', renk: 'crit', w: aw - 16 });
        }
        /* Sağ / alt panel: 1 mm mukoza ödeminin trakea kesit alanına etkisi */
        const rx = dar ? 16 : 332, ry = dar ? 242 : 14, rw = dar ? 328 : 292, rh = dar ? 224 : 292;
        s += S.kutu(rx, ry, rw, rh, { dolgu: 'paper', renk: 'line', r: 10 });
        s += S.t(rx + 14, ry + 22, '1 mm mukoza ödeminin lümene etkisi', { c: 'b k' });
        const tx1 = rx + rw * 0.27, tx2 = rx + rw * 0.73, ty = ry + 102;
        const odem = 0.5 + 0.5 * Math.sin(t * 1.8);
        /* Bebek küçük halka (dış r=24, ödemle iç r=10..20) */
        s += C(S, tx1, ty, 24, { dolgu: 'crit-soft', renk: 'crit', w: 2 });
        s += C(S, tx1, ty, 20 - odem * 10, { dolgu: 'paper', renk: 'ink', w: 1.6 });
        s += S.t(tx1, ty + 44, 'Bebek trakeası', { a: 'middle', c: 'b k' });
        s += S.t(tx1, ty + 62, 'Kesit alanı çok daralır', { a: 'middle', c: 'k', renk: 'crit' });
        /* Erişkin geniş halka (dış r=42, ödemle iç r=34..38) */
        s += C(S, tx2, ty, 42, { dolgu: 'basic-soft', renk: 'basic', w: 2 });
        s += C(S, tx2, ty, 38 - odem * 6, { dolgu: 'paper', renk: 'ink', w: 1.6 });
        s += S.t(tx2, ty + 56, 'Erişkin trakeası', { a: 'middle', c: 'b k' });
        s += S.t(tx2, ty + 74, 'Daralma görece azdır', { a: 'middle', c: 'k', renk: 'muted' });
        s += S.rozet(rx + rw / 2, ry + rh - 22, 'Tip I kas lifi az → diyafram çabuk yorulur', { dolgu: 'warn-soft', renk: 'warn', w: rw - 18 });
        return s;
      }
      if (p.sis === 'kard') {
        const kah = p.kah;
        const beat = Math.pow(Math.max(0, Math.sin(t * (kah / 30))), 4);
        const ax = 16, ay = 14, aw = dar ? 328 : 310, ah = dar ? 216 : 292;
        s += S.kutu(ax, ay, aw, ah, { dolgu: 'paper', renk: 'line', r: 10 });
        s += S.t(ax + 14, ay + 22, 'İmmatür sert sol ventrikül (sabit atım hacmi)', { c: 'b k' });
        const hx = ax + aw * 0.45, hy = ay + 128;
        const sc = 1 - 0.06 * beat;
        /* Kalp kesiti ve kalın ventrikül duvarı */
        s += P(S, `M${hx - 54 * sc} ${hy - 28 * sc} C${hx - 62} ${hy - 72} ${hx + 16} ${hy - 72} ${hx + 34 * sc} ${hy - 26 * sc} C${hx + 66 * sc} ${hy + 14} ${hx + 24} ${hy + 68} ${hx - 12} ${hy + 74} C${hx - 56} ${hy + 66} ${hx - 62} ${hy + 12} ${hx - 54 * sc} ${hy - 28 * sc} Z`, { dolgu: 'crit-soft', renk: 'crit', w: 2.2 });
        /* Küçük sert iç lümen */
        s += P(S, `M${hx - 18} ${hy - 14} C${hx + 18} ${hy - 18} ${hx + 22} ${hy + 32} ${hx - 6} ${hy + 44} C${hx - 24} ${hy + 34} ${hx - 26} ${hy + 4} ${hx - 18} ${hy - 14} Z`, { dolgu: 'paper', renk: 'crit', w: 1.6 });
        /* Aort çıkışı ve hız bağımlı akış */
        s += P(S, `M${hx + 6} ${hy - 48} C${hx + 14} ${hy - 90} ${hx + 58} ${hy - 94} ${hx + 72} ${hy - 64}`, { renk: 'crit', w: 10 });
        s += P(S, `M${hx + 6} ${hy - 48} C${hx + 14} ${hy - 90} ${hx + 58} ${hy - 94} ${hx + 72} ${hy - 64}`, { renk: 'crit-soft', w: 6 });
        const akHiz = 0.1 + 0.5 * ((kah - 60) / 120);
        s += S.akis([ [hx + 6, hy - 48], [hx + 22, hy - 78], [hx + 56, hy - 84], [hx + 72, hy - 64] ], t, { renk: 'crit', n: 4, hiz: akHiz, r: 3.2 });
        s += S.t(hx, hy + 94, `KAH: ${kah}/dk (yenidoğan bazal ~140/dk)`, { a: 'middle', c: 'b k', renk: kah < 100 ? 'crit' : 'ok' });
        /* Sağ / alt panel: Kalp debisi göstergesi ve hipovolemi ipucu */
        const rx = dar ? 16 : 340, ry = dar ? 242 : 14, rw = dar ? 328 : 284, rh = dar ? 224 : 292;
        s += S.kutu(rx, ry, rw, rh, { dolgu: 'paper', renk: 'line', r: 10 });
        s += S.t(rx + 14, ry + 22, 'Kalp debisi = Atım hacmi (sabit) × KAH', { c: 'b k' });
        const debiOran = S.clamp((kah - 40) / 150, 0.12, 0.96);
        const barX = rx + 18, barY = ry + 48, barW = rw - 36;
        s += S.kutu(barX, barY, barW, 20, { dolgu: 'paper', renk: 'line', r: 10 });
        s += S.kutu(barX, barY, Math.max(16, barW * debiOran), 20, { dolgu: kah < 100 ? 'crit' : 'ok', renk: kah < 100 ? 'crit' : 'ok', r: 10 });
        s += S.t(barX, barY + 42, kah < 100 ? 'Bradikardi → ani debi düşüşü / asistoli riski' : 'Yeterli KAH → kalp debisi korunur', { c: 'b k', renk: kah < 100 ? 'crit' : 'ok' });
        s += S.t(barX, barY + 68, '• Vagal uyarı, hipoksi veya aşırı doz bradikardi yapar', { c: 'k' });
        s += S.t(barX, barY + 88, '• İmmatür baroreseptör & künt katekolamin yanıtı', { c: 'k' });
        s += S.t(barX, barY + 108, '• Miyokard volatil & opioide yüksek duyarlılık gösterir', { c: 'k' });
        s += S.rozet(rx + rw / 2, ry + rh - 24, 'Hipovolemi: TAŞİKARDİSİZ hipotansiyon görülebilir', { dolgu: 'warn-soft', renk: 'warn', w: rw - 20 });
        return s;
      }
      /* ekst: Anestezi derinlik skalası ve glottis laringospazm animasyonu */
      const ph = (t % 6) / 6;
      const duzlem = ph < 0.33 ? 0 : ph < 0.68 ? 1 : 2; // 0: derin, 1: geçiş (spazm), 2: tam uyanık
      const bx = 18, by = 18, bw = S.w - 36, bh = dar ? 442 : 284;
      s += S.kutu(bx, by, bw, bh, { dolgu: 'paper', renk: 'line', r: 10 });
      s += S.t(bx + 16, by + 24, 'Ekstübasyon düzlemi ve laringospazm riski (şematik)', { c: 'b k' });
      const sx = bx + 20, sw = bw - 40, sy = by + 54;
      s += S.kutu(sx, sy, sw * 0.32, 26, { dolgu: 'ok-soft', renk: 'ok', r: 6 });
      s += S.kutu(sx + sw * 0.33, sy, sw * 0.34, 26, { dolgu: 'crit-soft', renk: 'crit', r: 6 });
      s += S.kutu(sx + sw * 0.68, sy, sw * 0.32, 26, { dolgu: 'ok-soft', renk: 'ok', r: 6 });
      s += S.t(sx + sw * 0.16, sy + 18, 'Derin anestezi', { a: 'middle', c: 'b k', renk: 'ok' });
      s += S.t(sx + sw * 0.50, sy + 18, 'Yüzeyel geçiş (!)', { a: 'middle', c: 'b k', renk: 'crit' });
      s += S.t(sx + sw * 0.84, sy + 18, 'Tam uyanık', { a: 'middle', c: 'b k', renk: 'ok' });
      const indX = sx + ph * sw;
      s += P(S, `M${f1(indX)} ${sy - 6} l-6 -10 h12 Z`, { dolgu: duzlem === 1 ? 'crit' : 'ok', renk: 'ink', w: 1 });
      /* Ses telleri (glottis) kesiti */
      const gx = dar ? S.w / 2 : bx + bw * 0.28, gy = by + 178;
      const gap = duzlem === 1 ? 3 : 20;
      s += C(S, gx, gy, 54, { dolgu: 'clin-soft', renk: 'clin', w: 2 });
      s += P(S, `M${gx - 6} ${gy - 42} Q${gx - 28 + (20 - gap)} ${gy} ${gx - 6} ${gy + 42} L${gx - 42} ${gy} Z`, { dolgu: 'paper', renk: 'clin', w: 2 });
      s += P(S, `M${gx + 6} ${gy - 42} Q${gx + 28 - (20 - gap)} ${gy} ${gx + 6} ${gy + 42} L${gx + 42} ${gy} Z`, { dolgu: 'paper', renk: 'clin', w: 2 });
      s += EL(S, gx, gy, gap, 32, { dolgu: duzlem === 1 ? 'crit' : 'ok-soft', renk: duzlem === 1 ? 'crit' : 'ok', w: 1.6 });
      s += S.t(gx, gy + 72, duzlem === 1 ? 'Laringospazm düzlemi!' : 'Glottis açık / güvenli uç', { a: 'middle', c: 'b k', renk: duzlem === 1 ? 'crit' : 'ok' });
      /* Sağ / alt uyarılar */
      const ix = dar ? bx + 20 : bx + bw * 0.52, iy = dar ? by + 276 : by + 114;
      s += S.t(ix, iy, 'Son 2–4 haftada viral ÜSYE varsa:', { c: 'b k', renk: 'warn' });
      s += S.t(ix, iy + 24, '• Hırıltı (wheezing) riski ↑', { c: 'k' });
      s += S.t(ix, iy + 44, '• Laringospazm riski ↑', { c: 'k' });
      s += S.t(ix, iy + 64, '• Hipoksemi ve atelektazi ↑', { c: 'k' });
      s += S.t(ix, iy + 92, 'Genel anestezi riski yaşla ters orantılıdır', { c: 'k m' });
      return s;
    },
    metin: (p) => {
      if (p.sis === 'sol') return 'Düşük FRC ve 6–8 mL/kg/dk yüksek O₂ tüketimi apnede hızlı hipoksemiye yol açar; küçük trakea çapında 1 mm ödem akımı dramatik düşürür [[K7 s. 1670, 1673]].';
      if (p.sis === 'kard') return 'İmmatür ventrikülde atım hacmi sabit olduğundan kalp debisi doğrudan kalp hızına bağımlıdır; hipovolemi taşikardisiz hipotansiyonla ortaya çıkabilir [[K7 s. 1675–1676]].';
      return 'Son 2–4 haftadaki viral ÜSYE GA + ETT sonrası hırıltı, laringospazm, hipoksemi ve atelektazi riskini artırır; ekstübasyon tam uyanık ya da derin planda yapılır [[K7 s. 1671–1672]].';
    }
  });

  /* ---------- 3) Termoregülasyon, nemlendirme, mikrodamla büret ve sıvı disiplini (SEKIL.cizim) ---------- */
  VIZ.kl19a_termo_renal = (el) => SEKIL.cizim(el, {
    baslik: 'Pediatrik ısı koruma donanımı, mikrodamla büret ve düşük ölü boşluklu hat',
    giris: 'Kilogram başına geniş yüzey alanı ve dar sıvı hata marjı nedeniyle kullanılan koruyucu ekipmanları incelemek için numaralı noktalara dokunun [[K7 s. 1670–1672, 1676–1677]].',
    gorunumler: [
      {
        ad: 'Isı ve sıvı koruma istasyonu',
        resim: 'img/klinik/19a-isi-buret.webp',
        en: 1024,
        boy: 687,
        noktalar: [
          { x: 270, y: 500, ad: 'Konvektif ısıtma battaniyesi', metin: 'Geniş yüzey alanı/kg, ince deri ve az yağ nedeniyle ısı kaybı hızlıdır; hafif hipotermi bile PVR artışı, aritmi, solunum depresyonu ve gecikmiş uyanma yapar [[K7 s. 1671, 1676–1677]].' },
          { x: 560, y: 425, ad: 'Basınçlı sıcak hava ünitesi & ortam ısısı', metin: 'Yetersiz ısıtılmış ameliyathane ısı kaybını artırır; kahverengi yağ termogenezi (titremesiz) prematüre/hasta bebekte sınırlıdır ve volatillerle inhibe edilir [[K7 s. 1676–1677]].' },
          { x: 426, y: 205, ad: 'Isıtılmış ve nemlendirilmiş solunum devresi', metin: 'Nemlendirilmemiş soğuk anestezik gazlar ısı kaybını artırır; nemsiz gaz ısı kaybını artıran etkenlerdendir, bu nedenle ısıtılmış–nemlendirilmiş devre mantıklıdır [[K7 s. 1670, 1676]].' },
          { x: 340, y: 312, ad: 'Sıcaklık probu', metin: 'Malign hipertermi ve perioperatif hipotermi/hipertermi riski daha yüksek olduğundan sıcaklık yakından izlenmelidir [[K7 s. 1672]].' },
          { x: 830, y: 235, ad: 'İnline IV sıvı ısıtıcısı', metin: 'Oda sıcaklığındaki IV ve irrigasyon sıvıları hipotermiyi ağırlaştırır; bu nedenle ısıtılmış sıvı kullanılır [[K7 s. 1670, 1676]].' },
          { x: 790, y: 340, ad: 'Mikrodamla büret (böbrek & glukoz)', metin: 'Mikrodamla hazneli büret doğru ölçüm sağlar; sıvı hata payı dardır. Böbrek 6. ayda normale yaklaşsa da tam olgunlaşma 2 yaşa uzayabilir (prematürede Na, HCO₃, glukoz ve konsantrasyon zayıf). Prematüre, SGA, TPN ve diyabetik anne bebekleri hipoglisemi riskindedir [[K7 s. 1677]].' },
          { x: 840, y: 445, ad: 'Programlı pompa & kısa düşük ölü boşluklu hat', metin: 'Küçük çocuklarda hata payı dar olduğundan doğru ölçüm için programlanabilir pompa veya mikrodamla büret yararlıdır; ilaçlar gereksiz sıvı yükünü önlemek için düşük ölü boşluklu hatla itilir [[K7 s. 1672, 1677]].' }
        ]
      }
    ]
  });

  /* ---------- 4) Pediatrik MAC eğrileri (Tablo 42–4) & PK özeti (SEKIL.grafik) ---------- */
  const YAS_AD = ['Yenidoğan (0–1 ay)', 'Bebek (1–12 ay)', 'Küçük çocuk (2–12 yaş)', 'Erişkin'];
  const MAC_VERI = {
    des: [8.5, 9.5, 7.5, 6.0],
    sevo: [3.2, 3.2, 2.5, 2.0],
    izo: [1.6, 1.85, 1.45, 1.2],
    hal: [0.9, 1.15, 0.9, 0.75]
  };
  const MAC_METIN = {
    des: ['8–9', '9–10', '7–8', '6'],
    sevo: ['3,2', '3,2', '2,5', '2'],
    izo: ['1,6', '1,8–1,9', '1,3–1,6', '1,2'],
    hal: ['0,90', '1,1–1,2', '0,9', '0,75']
  };
  const interp = (arr, x) => {
    const i = Math.min(2, Math.max(0, Math.floor(x))), u = x - i;
    return arr[i] + (arr[i + 1] - arr[i]) * u;
  };
  VIZ.kl19a_inh_iv = (el) => SEKIL.grafik(el, {
    baslik: 'Yaşa göre yaklaşık pediatrik MAC değerleri (Tablo 42–4) ve PK farklar',
    vb: [640, 340],
    vbDar: [380, 420],
    x: { min: 0, max: 3, ad: 'Yaş grubu (0: YD · 1: Bebek · 2: Çocuk · 3: Erişkin)', adimlar: [0, 1, 2, 3] },
    y: { min: 0, max: 16, ad: 'MAC (% atm)', adimlar: [0, 2, 4, 6, 8, 10, 12, 14] },
    secenek: {
      id: 'mod',
      ad: 'Odak',
      liste: [
        { d: 'tumu', ad: 'Tüm volatiller (MAC)' },
        { d: 'sevo', ad: 'Sevofluran istisnası' },
        { d: 'iv', ad: 'İV ajan & kompartman farkı' }
      ]
    },
    param: [{ id: 'yas', ad: 'Yaş grubu', min: 0, max: 3, adim: 1, deger: 1, birim: '' }],
    dikey: (p) => [{ x: p.yas, ad: YAS_AD[p.yas].split(' ')[0], renk: 'accent' }],
    egriler: [
      { f: (x) => interp(MAC_VERI.des, x), ad: 'Desfluran', adYer: 0.72, renk: 'warn', w: 2.4, goster: (p) => p.mod !== 'sevo' },
      { f: (x) => interp(MAC_VERI.sevo, x), ad: 'Sevofluran (plato!)', adYer: 0.22, renk: 'ok', w: 3.4 },
      { f: (x) => interp(MAC_VERI.izo, x), ad: 'İzofluran', adYer: 0.50, renk: 'basic', w: 2.2, goster: (p) => p.mod !== 'sevo' },
      { f: (x) => interp(MAC_VERI.hal, x), ad: 'Halotan', adYer: 0.85, renk: 'muted', kesik: true, w: 2.0, goster: (p) => p.mod !== 'sevo' }
    ],
    noktalar: (p) => [
      { x: p.yas, y: MAC_VERI.sevo[p.yas], renk: 'ok' },
      ...(p.mod !== 'sevo' ? [
        { x: p.yas, y: MAC_VERI.des[p.yas], renk: 'warn' },
        { x: p.yas, y: MAC_VERI.izo[p.yas], renk: 'basic' },
        { x: p.yas, y: MAC_VERI.hal[p.yas], renk: 'muted' }
      ] : [])
    ],
    ek: (S, p, X, Y) => {
      const bw = S.dar ? 196 : 234, bx = Math.min(X(3) - bw - 4, S.dar ? X(0.95) : X(1.5)), by = Y(15.8);
      let s = S.kutu(bx, by, bw, 104, { dolgu: 'paper', renk: 'line', r: 8 });
      if (p.mod === 'iv') {
        s += S.t(bx + 10, by + 18, 'Pediatrik PK & İV ajanlar', { c: 'b k', renk: 'clin' });
        s += S.t(bx + 10, by + 37, '• Su %70–75 (erişkin %50–60)', { c: 'k' });
        s += S.t(bx + 10, by + 55, '• Serbest bupivakain ↑ (prot ↓)', { c: 'k' });
        s += S.t(bx + 10, by + 73, '• Tiyopental: 3–4 vs 5–6 mg/kg', { c: 'k' });
        s += S.t(bx + 10, by + 91, '• Propofol YBÜ: PRIS riski!', { c: 'k', renk: 'crit' });
      } else {
        s += S.t(bx + 10, by + 18, YAS_AD[p.yas], { c: 'b k', renk: 'accent' });
        s += S.t(bx + 10, by + 37, `Des: %${MAC_METIN.des[p.yas]} · Sevo: %${MAC_METIN.sevo[p.yas]}`, { c: 'k' });
        s += S.t(bx + 10, by + 55, `İzo: %${MAC_METIN.izo[p.yas]} · Hal: %${MAC_METIN.hal[p.yas]}`, { c: 'k' });
        s += S.t(bx + 10, by + 74, 'Sevo: yenidoğan = bebek (%3,2)', { c: 'b k', renk: 'ok' });
        s += S.t(bx + 10, by + 92, 'MV/FRC ↑ → hızlı FA/FI', { c: 'k m' });
      }
      return s;
    },
    okuma: (p) => {
      if (p.mod === 'sevo') {
        return `${YAS_AD[p.yas]}: Sevofluran MAC'ı %${MAC_METIN.sevo[p.yas]}; diğer halojenlilerin aksine yenidoğan ile bebek arasında MAC artışı gösterilemez ve yüksek terapötik indeksiyle indüksiyonda tercih edilir [[K7 s. 1671, 1684–1685]].`;
      }
      if (p.mod === 'iv') {
        return `Yenidoğanlarda %70–75 toplam vücut suyu suda çözünen ilaçların Vd'sini büyütür; düşük protein bağlanması serbest bupivakain toksisitesini artırır, YBÜ'de uzun süreli propofol sedasyonu PRIS nedeniyle önerilmez [[K7 s. 1683, 1685–1686]].`;
      }
      return `${YAS_AD[p.yas]}: Desfluran %${MAC_METIN.des[p.yas]}, Sevofluran %${MAC_METIN.sevo[p.yas]}, İzofluran %${MAC_METIN.izo[p.yas]}, Halotan %${MAC_METIN.hal[p.yas]} (Tablo 42–4; N₂O çocukta sevo/desfluran MAC'ını daha az düşürür görünür) [[K7 s. 1684]].`;
    }
  });

  /* ---------- 5) Kas gevşetici seçimi ve süksinilkolin güvenliği (dallanan karar ağacı) ---------- */
  VIZ.kl19a_kasgevsetici = (el) => SEKIL.adim(el, {
    baslik: 'Pediatrik kas gevşetici seçimi ve süksinilkolin güvenlik algoritması',
    vb: [640, 365],
    vbDar: [360, 495],
    oto: false,
    ortak: (S, i) => {
      const dar = S.dar, x = S.w / 2, hw = dar ? 80 : 76;
      const eskenar = (cx, cy, metin, on) =>
        `<path d="M${cx} ${cy - 28} l${hw} 28 -${hw} 28 -${hw} -28 Z" style="fill:${S.renk(on ? 'accent-soft' : 'paper')};stroke:${S.renk(on ? 'accent' : 'muted')};stroke-width:${on ? 2.2 : 1.4};stroke-linejoin:round"/>`
        + S.t(cx, cy - (metin.length > 1 ? 3 : -4), metin, { a: 'middle', c: 'k b', lh: 14 });
      const kutu = (cx, y, w, h, metin, col, on) =>
        S.kutu(cx - w / 2, y, w, h, { yazi: metin, yc: 'k b', lh: 14, dolgu: on ? col + '-soft' : 'paper', renk: on ? col : 'line', w: on ? 2.2 : 1.4 });
      const lx = dar ? 92 : 162, rx = dar ? 268 : 484;
      let s = '';
      /* Karar 1 */
      s += eskenar(x, 38, ['Dolu mide RSI /', 'dirençli spazm?'], true);
      s += S.ok([ [x - hw, 38], [lx, 38], [lx, 90] ], { renk: i <= 1 ? 'ok' : 'muted', w: i <= 1 ? 2.6 : 1.5 });
      s += S.ok([ [x + hw, 38], [rx, 38], [rx, 90] ], { renk: i >= 2 ? 'warn' : 'muted', w: i >= 2 ? 2.6 : 1.5 });
      s += S.t(dar ? 18 : lx + 6, 31, 'Hayır (rutin)', { c: 'k' }) + S.t(dar ? 342 : rx - 6, 31, 'Evet (acil)', { a: 'end', c: 'k b' });
      /* Sol dal: Karar 2 (Yenidoğan hepatik immatürite?) */
      s += eskenar(lx, 120, ['Yenidoğan mı?', '(hepatik immat.)'], i <= 1);
      const slx = 76, srx = 240;
      if (dar) {
        s += S.ok([ [lx - 40, 148], [86, 174] ], { renk: i === 1 ? 'basic' : 'muted', w: i === 1 ? 2.4 : 1.4 });
        s += kutu(86, 176, 156, 52, ['Atrakuryum / sisatrak.', 'Karaciğer bağımsız'], 'basic', i === 1);
        s += S.ok([ [lx + 40, 148], [268, 174] ], { renk: i === 0 ? 'ok' : 'muted', w: i === 0 ? 2.4 : 1.4 });
        s += kutu(268, 176, 156, 52, ['Rokuronyum 0,6 mg/kg IV', 'En hızlı nondepolarizan'], 'ok', i === 0);
      } else {
        s += S.ok([ [lx - hw, 120], [slx, 120], [slx, 184] ], { renk: i === 1 ? 'basic' : 'muted', w: i === 1 ? 2.6 : 1.5 });
        s += S.t(slx + 6, 158, 'Evet', { c: 'k' });
        s += kutu(slx, 186, 138, 54, ['Atrakuryum / sisatrak.', 'Karaciğer bağımsız', '(ED95 0,25 / 0,05)'], 'basic', i === 1);
        s += S.ok([ [lx, 148], [lx, 170], [srx, 170], [srx, 184] ], { renk: i === 0 ? 'ok' : 'muted', w: i === 0 ? 2.6 : 1.5 });
        s += S.t(srx - 6, 164, 'Hayır (büyük çocuk)', { a: 'end', c: 'k' });
        s += kutu(srx, 186, 146, 54, ['Rokuronyum 0,6 mg/kg', 'Rutin entübasyon', 'Sugammadeks + PNS'], 'ok', i === 0);
      }
      /* Sağ dal: Karar 3 (IV yol var mı?) */
      s += eskenar(rx, 120, ['IV damar yolu', 'mevcut mu?'], i >= 2);
      if (dar) {
        s += S.ok([ [rx - 30, 148], [88, 258] ], { renk: i === 2 ? 'clin' : 'muted', w: i === 2 ? 2.4 : 1.4 });
        s += kutu(88, 260, 156, 62, ['IV: Rok 0,9–1,2', 'veya ≥0,1 mg atropin +', 'Süks 2–3 / 1–1,5 mg/kg'], 'clin', i === 2);
        s += S.ok([ [rx + 30, 148], [268, 258] ], { renk: i === 2 ? 'warn' : 'muted', w: i === 2 ? 2.4 : 1.4 });
        s += kutu(268, 260, 156, 62, ['İM: Süks 4–6 (+atr 0,02)', '/ 2 intralingual ya da', 'Rok 1,0–1,5 mg/kg İM'], 'warn', i === 2);
      } else {
        const alx = 396, arx = 556;
        s += S.ok([ [rx - hw, 120], [alx, 120], [alx, 184] ], { renk: i === 2 ? 'clin' : 'muted', w: i === 2 ? 2.6 : 1.5 });
        s += S.t(alx + 6, 158, 'Evet', { c: 'k' });
        s += kutu(alx, 186, 142, 64, ['Rok 0,9–1,2 (≤90 dk)', 'veya ≥0,1 atropin + Süks', '(2–3 / 1–1,5 mg/kg)'], 'clin', i === 2);
        s += S.ok([ [rx, 148], [rx, 170], [arx, 170], [arx, 184] ], { renk: i === 2 ? 'warn' : 'muted', w: i === 2 ? 2.6 : 1.5 });
        s += S.t(arx - 4, 164, 'Hayır', { a: 'end', c: 'k' });
        s += kutu(arx, 186, 144, 64, ['Süks 4–6 İM + atr 0,02', '/ 2 intralingual ya da', 'Rok 1,0–1,5 İM (3–4 dk)'], 'warn', i === 2);
      }
      /* Alt güvenlik bandı: Hiperkalemik arrest + Geri döndürme */
      const ay = dar ? 344 : 272, ah = dar ? 138 : 82;
      s += S.kutu(14, ay, S.w - 28, ah, { dolgu: i === 3 ? 'crit-soft' : 'paper', renk: i === 3 ? 'crit' : 'line', r: 10, w: i === 3 ? 2.2 : 1.4 });
      s += S.t(26, ay + 22, 'Süksinilkolin uyarısı & nöromüsküler geri döndürme', { c: 'b k', renk: 'crit' });
      s += S.t(26, ay + 44, dar ? ['• Arrest → derhal K⁺ tedavisi + uzun KPR/KPB', '• Rutin çocukta kaçın (distrofi skolyoz riski ↑)', '• PNS izlemi · Rok/vek için sugammadeks tercih', '• Neostigmin 0,03–0,07 + antikolinerjik'] : ['• Süksinilkolin sonrası arrest → derhal hiperkalemi tedavisi + gerekirse KPB dâhil uzun KPR', '• PNS izlemi şart · Rok/vek için sugammadeks tercih · Neostigmin 0,03–0,07 mg/kg + antikolinerjik'], { c: 'k', lh: 19 });
      return s;
    },
    adimlar: [
      { ad: '1. Rutin elektif seçim', metin: 'Çocuklarda kısa dolaşım süresiyle etki %50’ye dek hızlı başlar; rutin elektif entübasyonda süksinilkolinden kaçınılır; birçok klinisyen rokuronyumu (0,6 mg/kg IV) tercih eder [[K7 s. 1686–1688]].', ciz: () => '' },
      { ad: '2. Yenidoğan farkı', metin: 'Yenidoğanda karaciğer immatüritesi rokuronyum, vekuronyum ve pankuronyumu uzatırken atrakuryum (ED95 0,25) ve sisatrakuryum (0,05 mg/kg) kısa–orta etkiyi korur [[K7 s. 1687–1688]].', ciz: () => '' },
      { ad: '3. Acil RSI / İM yollar', metin: 'Genel kabul gören süksinilkolin endikasyonları dolu mide RSI ve PBV’ye yanıtsız laringospazmdır; sinüs arrestini önlemek için önceden ≥0,1 mg atropin verilir; IV süksinilkolin bebekte 2–3, çocukta 1–1,5 mg/kg [[K7 s. 1671, 1686–1688]].', ciz: () => '' },
      { ad: '4. Arrest & geri döndürme', metin: 'Süksinilkolin sonrası kardiyak arrestte derhal hiperkalemi tedavisi + uzun KPR/KPB gerekir; blok PNS ile izlenir ve rokuronyum/vekuronyumda sugammadeks tercih edilir [[K7 s. 1671, 1688]].', ciz: () => '' }
    ]
  });
})();
