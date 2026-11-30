(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak yardımcılar ---------- */
  const yol = (S, d, dolgu, cizgi, w = 1.8, ekstra = '') =>
    `<path d="${d}" style="fill:${S.renk(dolgu)};stroke:${S.renk(cizgi)};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ekstra}"/>`;
  const karar = (S, cx, cy, hw, hh, yazi, acik) =>
    yol(S, `M${cx - hw} ${cy}L${cx} ${cy - hh}L${cx + hw} ${cy}L${cx} ${cy + hh}Z`, acik ? 'accent-soft' : 'paper', acik ? 'accent' : 'muted', acik ? 2.4 : 1.6)
    + S.t(cx, cy + 5 - ((yazi.length - 1) * 16) / 2, yazi, { a: 'middle', c: 'b k', lh: 16 });
  const eylem = (S, x, y, w, h, yazi, ren, acik, lh = 16) =>
    S.kutu(x, y, w, h, { yazi, yc: 'k', lh, renk: acik ? ren : 'line', dolgu: acik ? ren + '-soft' : 'paper', w: acik ? 2.2 : 1.4 });
  const dal = (S, pts, acik, ren = 'accent') => S.ok(pts, { renk: acik ? ren : 'muted', w: acik ? 3 : 1.4, soluk: !acik });
  const bebek = (S, x, y, col) =>
    S.daire(x, y, 12, { dolgu: 'warn-soft', renk: col, w: 2.4 })
    + `<circle cx="${S.f(x - 4)}" cy="${S.f(y - 2)}" r="1.7" style="fill:${S.renk('ink')}"/><circle cx="${S.f(x + 4)}" cy="${S.f(y - 2)}" r="1.7" style="fill:${S.renk('ink')}"/>`
    + `<path d="M${S.f(x - 5)} ${S.f(y + 4)}Q${S.f(x)} ${S.f(y + 8)} ${S.f(x + 5)} ${S.f(y + 4)}" style="fill:none;stroke:${S.renk('ink')};stroke-width:1.4;stroke-linecap:round"/>`;

  /* ---------- 1) Doğum zaman eşikleri: iki zaman çizelgesi ---------- */
  function serit(S, o) {
    const X = (v) => o.x0 + ((o.x1 - o.x0) * v) / o.max;
    const e = X(o.esik), R = S.renk, v = Math.min(o.deger * o.u, o.max);
    const zon = v <= o.esik ? 'ok' : o.sag;
    let s = `<defs><clipPath id="${o.id}"><rect x="${o.x0}" y="${o.y}" width="${o.x1 - o.x0}" height="${o.h}" rx="9"/></clipPath></defs>`;
    s += `<g style="opacity:${o.soluk ? 0.3 : 1}"><g clip-path="url(#${o.id})">`
      + `<rect x="${o.x0}" y="${o.y}" width="${S.f(e - o.x0)}" height="${o.h}" style="fill:${R('ok-soft')}"/>`
      + `<rect x="${S.f(e)}" y="${o.y}" width="${S.f(o.x1 - e)}" height="${o.h}" style="fill:${R(o.sag + '-soft')}"/></g>`
      + `<rect x="${o.x0}" y="${o.y}" width="${o.x1 - o.x0}" height="${o.h}" rx="9" style="fill:none;stroke:${R('muted')};stroke-width:1.4"/>`;
    s += `<line x1="${S.f(e)}" x2="${S.f(e)}" y1="${o.y - 6}" y2="${o.y + o.h + 6}" style="stroke:${R(o.sag)};stroke-width:2.4;stroke-dasharray:5 3"/>`;
    o.adimlar.forEach((a) => {
      const bold = a === o.esik;
      s += `<line x1="${S.f(X(a))}" x2="${S.f(X(a))}" y1="${o.y + o.h}" y2="${o.y + o.h + 5}" style="stroke:${R('muted')};stroke-width:1.2"/>`
        + S.t(X(a), o.y + o.h + 20, String(a).replace('.', ','), { a: 'middle', c: bold ? 'b k' : 'k m', renk: bold ? o.sag : undefined });
    });
    s += S.t(o.x1, o.y + o.h + 36, 'dakika', { a: 'end', c: 'k m' });
    s += S.cizgi([[X(0) + 4, o.y + o.h / 2], [X(v), o.y + o.h / 2]], { renk: zon, w: 4 });
    s += bebek(S, X(v), o.y + o.h / 2, zon);
    s += S.t(X(v), o.y - 12, S.f(o.deger * Math.min(o.u, 1)).replace('.', ',') + ' dk', { a: 'middle', c: 'b k', renk: zon });
    return s + '</g>';
  }

  VIZ.kl18c_secim = (el) => SEKIL.sahne(el, {
    baslik: 'Doğum zaman eşikleri: indüksiyon–doğum ve uterus insizyonu–doğum',
    vb: [640, 316],
    vbDar: [360, 440],
    hareket: true,
    secenek: {
      id: 'teknik',
      ad: 'Anestezi',
      liste: [
        { d: 'ga', ad: 'Genel anestezi' },
        { d: 'rej', ad: 'Rejyonal (spinal / epidural)' }
      ]
    },
    param: [
      { id: 'ind', ad: 'İndüksiyon → doğum', min: 2, max: 20, adim: 1, deger: 8, birim: 'dk' },
      { id: 'ins', ad: 'Uterus insizyonu → doğum', min: 0.5, max: 8, adim: 0.5, deger: 2, birim: 'dk' }
    ],
    ciz: (S, t, p) => {
      const d = S.dar, ga = p.teknik === 'ga';
      const u = Math.min(1, (t % 7) / 4.5);
      const x0 = d ? 18 : 24, x1 = d ? 342 : 616;
      const A = { S, id: 'kl18c-kA', x0, x1, h: 30, max: 20, esik: 10, adimlar: [0, 5, 10, 15, 20], sag: 'warn', deger: p.ind, u, soluk: !ga };
      const B = { S, id: 'kl18c-kB', x0, x1, h: 30, max: 8, esik: 3, adimlar: [0, 1, 2, 3, 4, 5, 6, 7, 8], sag: 'crit', deger: p.ins, u };
      const aOk = p.ind <= 10, bOk = p.ins <= 3;
      const ya = d ? 62 : 66, yb = d ? 196 : 176;
      let s = S.t(x0, ya - 32, 'İndüksiyon → doğum' + (ga ? '' : ' (yalnız genel anestezi)'), { c: 'b' })
        + serit(S, { ...A, y: ya })
        + S.t(x0, yb - 32, 'Uterus insizyonu → doğum (her teknik)', { c: 'b' })
        + serit(S, { ...B, y: yb });
      const av = !ga ? ['Rejyonal teknikte geçerli değil', '(eşik GA indüksiyonu içindir)'] : aOk ? ['≤10 dk: fetal ilaç depresyonu', 'genellikle klinik önemsiz'] : ['>10 dk: önemsizlik güvencesi', 'geçerli değil'];
      const bv = bOk ? ['≤3 dk: eşik içinde', 'Apgar ve pH korunur'] : ['>3 dk: Apgar skorları', 've pH daha düşük'];
      if (d) {
        s += S.kutu(14, 290, 332, 62, { yazi: av, yc: 'k b', renk: !ga ? 'line' : aOk ? 'ok' : 'warn', dolgu: !ga ? 'paper' : aOk ? 'ok-soft' : 'warn-soft', soluk: !ga })
          + S.kutu(14, 364, 332, 62, { yazi: bv, yc: 'k b', renk: bOk ? 'ok' : 'crit', dolgu: bOk ? 'ok-soft' : 'crit-soft' });
      } else {
        s += S.kutu(24, 244, 290, 58, { yazi: av, yc: 'k b', renk: !ga ? 'line' : aOk ? 'ok' : 'warn', dolgu: !ga ? 'paper' : aOk ? 'ok-soft' : 'warn-soft', soluk: !ga })
          + S.kutu(326, 244, 290, 58, { yazi: bv, yc: 'k b', renk: bOk ? 'ok' : 'crit', dolgu: bOk ? 'ok-soft' : 'crit-soft' });
      }
      return s;
    },
    metin: (p) => {
      const rej = p.teknik === 'rej'
        ? 'Rejyonal teknikte fetüs depresan ilaçlara daha az maruz kalır [[K7 s. 1625]]; indüksiyon eşiği yalnız genel anestezi için anlamlıdır. '
        : 'Genel anestezide doğum indüksiyondan sonra <code>10 dk</code> içinde olursa ilaca bağlı yenidoğan depresyonu genellikle klinik önemsizdir [[K7 s. 1626]]. ';
      return rej + 'Anestezi türü ne olursa olsun uterus insizyonundan <code>3 dk</code> sonra doğan bebeklerde Apgar skorları ve pH daha düşüktür [[K7 s. 1626]].';
    }
  });

  VIZ.kl18c_lud = (el) => SEKIL.cizim(el, {
    baslik: 'Sezaryende sol uterin yer değiştirme (LUD) ve aortokaval dekompresyon',
    giris: 'Sağ kalça altına konulan kamanın uterusu sola kaydırarak damar basısını nasıl kaldırdığını incelemek için numaralı noktalara dokunun [[K7 s. 1626, 1633]].',
    gorunumler: [
      {
        ad: 'Aksiyal L3–L4 kesiti',
        resim: 'img/klinik/18c-lud.webp',
        en: 1024,
        boy: 765,
        noktalar: [
          { x: 180, y: 560, ad: 'Sağ kalça altı kama', metin: 'Hastanın sağ kalçası altına yerleştirilen kama gövdeyi sola eğerek sol uterin yer değiştirme (LUD) sağlar [[K7 s. 1626, 1633]].' },
          { x: 429, y: 443, ad: 'Vena kava inferior (dekomprese)', metin: 'Sırtüstü gebede uterus sola deplase edilir; sağ kalça kaması bunu sağlar [[K7 s. 1626, 1633]]. Kava basısının fizyolojisi Gebelikte maternal fizyoloji dersindedir (şematik).' },
          { x: 649, y: 511, ad: 'Abdominal aort', metin: 'Aort omurganın önünde ve hafif solunda yer alır (şematik kesit); aortokaval basıyı azaltmak için uterus sola kaydırılır [[K7 s. 1626, 1633]].' },
          { x: 610, y: 300, ad: 'Sola yer değiştirmiş gebe uterus', metin: 'Spinal enjeksiyondan sonra sırtüstü pozisyonda sola deplase edilir ve %40–50 ek oksijen verilmelidir [[K7 s. 1626]].' },
          { x: 520, y: 471, ad: 'Lomber vertebra korpusu', metin: 'Büyük damarlar lomber vertebra korpusunun önünde yer alır; kama ile pelvis sağdan yükselir (şematik kesit) [[K7 s. 1633]].' },
          { x: 830, y: 675, ad: 'Ameliyat masası düzeyi', metin: 'Rejyonal anestezide hafif Trendelenburg T4 duyu düzeyine ulaşmayı kolaylaştırabilir; aşırı Trendelenburg gaz değişimini bozabilir [[K7 s. 1626]].' }
        ]
      }
    ]
  });

  VIZ.kl18c_hava_res = (el) => SEKIL.cizim(el, {
    baslik: 'Obez gebede düz sırtüstü ve rampa pozisyonları',
    giris: 'Üst paneldeki çene-boyun ilişkisini, alt panelde omuzlar desteklendiğinde oluşan pozisyonla karşılaştırın [[K7 s. 1629–1630]].',
    gorunumler: [{
      ad: 'Yandan karşılaştırma', resim: 'img/klinik/18c-rampa.webp', en: 1024, boy: 768,
      noktalar: [
        { x: 88, y: 105, ad: 'Baş · düz', metin: 'Düz sırtüstü yatış baş ekstansiyonunu kısıtlayabilir [[K7 s. 1630]].' },
        { x: 149, y: 196, ad: 'Atlanto-oksipital bölge · düz', metin: 'Kafa tabanındaki bu eklemde ekstansiyon sınırlı kalabilir [[K7 s. 1629–1630]].' },
        { x: 256, y: 312, ad: 'Omuz altında düz masa', metin: 'Üst panelde omzu yükselten ek destek yoktur [[K7 s. 1630]].' },
        { x: 214, y: 177, ad: 'Boyun · düz', metin: 'Kısa boyun zor entübasyonu öngördüren bulgulardandır [[K7 s. 1629]].' },
        { x: 661, y: 103, ad: 'Gebe karın · düz', metin: 'Karın konturu iki pozisyonda da görülebilir. Karşılaştırılan değişken baş ve boynun konumudur [[K7 s. 1629–1630]].' },
        { x: 89, y: 471, ad: 'Baş · rampa', metin: 'Omuzlar yükseldiğinde baş daha kolay ekstansiyona gelir [[K7 s. 1630]].' },
        { x: 150, y: 561, ad: 'Atlanto-oksipital bölge · rampa', metin: 'Çenenin yükselmesi kafa tabanındaki ekstansiyonu gösterir [[K7 s. 1630]].' },
        { x: 162, y: 672, ad: 'Omuz altı destek', metin: 'Katlanmış örtü omuzları yükseltir [[K7 s. 1630]].' },
        { x: 218, y: 551, ad: 'Boyun · rampa', metin: 'Servikal omurga hafif fleksiyondayken baş ekstansiyona gelir [[K7 s. 1629–1630]].' },
        { x: 661, y: 518, ad: 'Gebe karın · rampa', metin: 'Karın düzeyinde destek yoktur. Rampa üst gövdeyi yükseltir [[K7 s. 1630]].' }
      ]
    }]
  });

  VIZ.kl18c_alg_res = (el) => SEKIL.cizim(el, {
    baslik: 'Obstetrik zor hava yolu arabası',
    giris: 'Zor hava yolu için hazır bulundurulan araçları inceleyin [[K7 s. 1629–1631]].',
    gorunumler: [{
      ad: 'Araba üzerindeki donanım', resim: 'img/klinik/18c-havayolu-arabasi.webp', en: 1024, boy: 768,
      noktalar: [
        { x: 277, y: 91, ad: 'Videolaringoskop', metin: 'Ekranlı laringoskop zor entübasyon için hazır tutulur [[K7 s. 1629–1630]].' },
        { x: 478, y: 145, ad: 'Kısa saplı laringoskop', metin: 'Büyük memeler uzun sapın hareketini kısıtlayabilir. Kısa sap ve farklı bleydler hazır tutulur [[K7 s. 1629]].' },
        { x: 258, y: 254, ad: 'Stileli 6 mm tüp', metin: 'En az bir yedek 6 mm endotrakeal tüp stilesi takılı olarak hazırlanır [[K7 s. 1629]].' },
        { x: 484, y: 260, ad: 'Magill pensi', metin: 'Nazal entübasyonda tüpü yönlendirmeye yardımcı olur [[K7 s. 1629]].' },
        { x: 603, y: 278, ad: 'Laringeal maske (LMA)', metin: 'Başarısız entübasyonda ventilasyon için kullanılabilir [[K7 s. 1631]].' },
        { x: 741, y: 285, ad: 'Entübasyon LMA’sı', metin: 'Bu laringeal maske entübasyon için tasarlanmıştır [[K7 s. 1629]].' },
        { x: 186, y: 351, ad: 'Fiberoptik bronkoskop', metin: 'Zor hava yolu öngörüldüğünde uyanık fiberoptik entübasyon düşünülebilir [[K7 s. 1630]].' },
        { x: 460, y: 341, ad: 'Transtrakeal jet ventilasyon seti', metin: 'Zor hava yolu donanımı transtrakeal jet ventilasyona olanak sağlamalıdır [[K7 s. 1630]].' },
        { x: 669, y: 367, ad: 'Özofagotrakeal Combitube', metin: 'Gerektiğinde hemen erişilebilir bulundurulabilecek hava yolu aracıdır [[K7 s. 1629–1630]].' },
        { x: 630, y: 469, ad: 'Krikotirotomi seti', metin: 'Ventilasyon sağlanamadığında cerrahi hava yolu gerekebilir [[K7 s. 1631]].' }
      ]
    }]
  });

  /* ---------- 3) Rampa (omuz yükseltme) pozisyonu: yandan görünüm ---------- */
  VIZ.kl18c_hava = (el) => SEKIL.sahne(el, {
    baslik: 'Obez gebede rampa (omuz yükseltme) pozisyonu',
    vb: [640, 270],
    vbDar: [360, 330],
    param: [{ id: 'e', ad: 'Omuz altı yükseltme', min: 0, max: 100, adim: 5, deger: 0, birim: '%' }],
    ciz: (S, t, p) => {
      const d = S.dar, e = p.e / 100, h = 38 * e, ang = 26 * e, f = S.f;
      const cilt = 'warn-soft';
      const govde = [
        // masa
        S.kutu(30, 214, 590, 16, { dolgu: 'chip', renk: 'muted', r: 4 }),
        // omuz altı destek (rampa)
        h > 0.5 ? yol(S, `M204 214L204 ${f(214 - h)}L338 ${f(214 - h)}L374 214Z`, 'basic-soft', 'basic', 2) : '',
        // boyun
        `<path d="M150 184L228 ${f(178 - h)}" style="fill:none;stroke:${S.renk('muted')};stroke-width:33;stroke-linecap:round"/>`,
        `<path d="M150 184L228 ${f(178 - h)}" style="fill:none;stroke:${S.renk(cilt)};stroke-width:29;stroke-linecap:round"/>`,
        // gövde
        yol(S, `M214 ${f(214 - h)}L214 ${f(178 - h)}C214 ${f(160 - h)} 244 ${f(152 - h)} 282 ${f(150 - h * 0.9)}C340 ${f(148 - h * 0.6)} 384 138 440 134C500 132 540 146 580 160C602 168 618 172 626 178L626 214L384 214C364 214 354 ${f(214 - h)} 338 ${f(214 - h)}Z`, 'clin-soft', 'clin', 2),
        // başın başlangıç (düz) konumu, soluk
        e > 0.05 ? `<circle cx="118" cy="176" r="33" style="fill:none;stroke:${S.renk('muted')};stroke-width:1.2;stroke-dasharray:4 4;opacity:.7"/>` : '',
        // baş (atlanto-oksipital eklem etrafında dönüyor)
        `<g transform="rotate(${f(-ang)} 150 184)">`
          + yol(S, 'M108 146Q118 124 128 146Z', cilt, 'muted', 1.6)
          + S.daire(118, 176, 33, { dolgu: cilt, renk: 'muted', w: 1.8 })
          + yol(S, 'M138 192C146 202 160 200 162 188C163 180 154 176 146 180Z', cilt, 'muted', 1.6)
          + `<circle cx="104" cy="170" r="2.4" style="fill:${S.renk('ink')}"/>`
          + `</g>`,
        // atlanto-oksipital eklem işareti
        `<circle cx="150" cy="184" r="6" style="fill:${S.renk('accent')};stroke:${S.renk('paper')};stroke-width:2"/>`
      ].join('');
      const durum = e < 0.2 ? { y: 'A · Düz sırtüstü', d: 'crit-soft', r: 'crit' } : e >= 0.6 ? { y: 'B · Rampa', d: 'ok-soft', r: 'ok' } : { y: 'Ara konum', d: 'warn-soft', r: 'warn' };
      const bar = (x, y, w, ad, v, col) =>
        S.t(x, y, ad, { c: 'k b' })
        + `<rect x="${x}" y="${y + 6}" width="${w}" height="10" rx="5" style="fill:${S.renk('paper')};stroke:${S.renk('muted')};stroke-width:1.2"/>`
        + (v > 0.02 ? `<rect x="${x}" y="${y + 6}" width="${f(w * v)}" height="10" rx="5" style="fill:${S.renk(col)}"/>` : '');
      const ext = e >= 0.6 ? 'ok' : 'clin';
      if (d) {
        return `<g transform="translate(0,14) scale(0.5625)">${govde}</g>`
          + S.rozet(180, 172, durum.y, { dolgu: durum.d, renk: durum.r })
          + bar(24, 206, 312, 'Servikal fleksiyon', e, 'clin')
          + bar(24, 252, 312, 'Atlanto-oksipital ekstansiyon', e, ext)
          + S.t(24, 306, 'Soluk daire: başın düz sırtüstü konumu', { c: 'k m' });
      }
      return govde
        + S.rozet(110, 30, durum.y, { dolgu: durum.d, renk: durum.r })
        + S.t(150, 258, 'A–O eklem', { a: 'middle', c: 'k m' })
        + S.t(272, 258, 'omuz altı destek', { a: 'middle', c: 'k m' })
        + bar(400, 22, 216, 'Servikal fleksiyon', e, 'clin')
        + bar(400, 66, 216, 'Atlanto-oksipital ekstansiyon', e, ext);
    },
    metin: (p) => (p.e < 20
      ? 'Düz sırtüstü pozisyonda baş ekstansiyonu kısıtlıdır ve kısa boyunlu obez gebede entübasyon zorlaşır [[K7 s. 1630]]. Kaydırıcıyı sağa çekerek omuz altını yükseltin.'
      : 'Omuz yükselince servikal omurga hafif fleksiyona gelir, atlanto-oksipital eklemde ekstansiyon artar ve entübasyon kolaylaşır [[K7 s. 1630]]. Büyük memeler standart laringoskop sapını engelleyebileceğinden kısa saplı laringoskop ve videolaringoskop hazır tutulur [[K7 s. 1629–1631]].')
  });

  /* ---------- 4) Başarısız entübasyon algoritması (Şekil 41–3 mantığı) ---------- */
  VIZ.kl18c_alg = (el) => SEKIL.adim(el, {
    baslik: 'Obstetrik başarısız entübasyon algoritması',
    vb: [640, 340],
    vbDar: [360, 396],
    oto: false,
    ortak: (S, i) => {
      const d = S.dar;
      const yol0 = i <= 1; // ventilasyon yeterli dalı
      const etk = (x, y, a, ak) => S.t(x, y, a, { c: 'b k', renk: ak ? 'accent' : 'muted', a: 'middle' });
      if (!d) {
        return eylem(S, 150, 6, 340, 44, ['Başarısız entübasyon:', 'krikoid bası + maske veya LMA ile ventilasyon'], 'warn', true)
          + dal(S, [ [320, 50], [320, 74] ], true)
          + karar(S, 320, 110, 124, 36, ['Maske / LMA ile', 'ventilasyon yeterli mi?'], true)
          + dal(S, [ [196, 110], [165, 110], [165, 158] ], yol0, 'ok') + etk(180, 102, 'Evet', yol0)
          + karar(S, 165, 194, 120, 36, ['Fetal distres', 'var mı?'], yol0)
          + dal(S, [ [45, 194], [45, 266] ], i === 0, 'basic') + etk(30, 236, 'Hayır', i === 0)
          + dal(S, [ [285, 194], [285, 266] ], i === 1, 'crit') + etk(300, 236, 'Evet', i === 1)
          + eylem(S, 2, 266, 166, 68, ['Hastayı uyandır:', 'uyanık entübasyon veya', 'rejyonal anestezi'], 'basic', i === 0, 15)
          + eylem(S, 174, 266, 166, 68, ['O2 + sevofluran,', 'krikoid bası, doğum;', 'LMA ile entübasyon düşün'], 'crit', i === 1, 15)
          + dal(S, [ [444, 110], [530, 110], [530, 156] ], i === 2, 'crit') + etk(480, 102, 'Hayır', i === 2)
          + eylem(S, 430, 156, 200, 56, ['Cerrahi dışı kurtarma:', 'TTJV · Combitube'], 'warn', i === 2)
          + dal(S, [ [530, 212], [530, 266] ], i === 2, 'crit') + etk(560, 244, 'olmazsa', i === 2)
          + eylem(S, 430, 266, 200, 68, ['Cerrahi hava yolu:', 'krikotirotomi / trakeostomi', 'bebeği doğurt'], 'crit', i === 2, 15);
      }
      return eylem(S, 2, 4, 236, 44, ['Başarısız entübasyon:', 'krikoid bası + maske/LMA'], 'warn', true)
        + dal(S, [ [120, 48], [120, 70] ], true)
        + karar(S, 120, 106, 100, 36, ['Maske/LMA ile', 'vent. yeterli mi?'], true)
        + dal(S, [ [120, 142], [120, 176] ], yol0, 'ok') + etk(146, 164, 'Evet', yol0)
        + karar(S, 120, 212, 100, 36, ['Fetal distres', 'var mı?'], yol0)
        + dal(S, [ [20, 212], [20, 292] ], i === 0, 'basic') + etk(46, 262, 'Hayır', i === 0)
        + dal(S, [ [220, 212], [220, 292] ], i === 1, 'crit') + etk(196, 262, 'Evet', i === 1)
        + eylem(S, 2, 292, 176, 100, ['Hastayı uyandır:', 'uyanık entübasyon', 'veya rejyonal', 'anestezi'], 'basic', i === 0, 15)
        + eylem(S, 184, 292, 174, 100, ['O2 + sevofluran,', 'krikoid bası, doğum;', 'LMA ile', 'entübasyon düşün'], 'crit', i === 1, 15)
        + dal(S, [ [220, 106], [258, 106] ], i === 2, 'crit') + etk(240, 94, 'Hayır', i === 2)
        + eylem(S, 258, 72, 100, 68, ['Cerrahi dışı', 'kurtarma:', 'TTJV, Combitube'], 'warn', i === 2, 15)
        + dal(S, [ [308, 140], [308, 176] ], i === 2, 'crit')
        + eylem(S, 258, 176, 100, 84, ['Krikotirotomi', 'veya trakeostomi,', 'bebeği doğurt'], 'crit', i === 2, 15);
    },
    adimlar: [
      { ad: 'Yeterli ventilasyon, distres yok', metin: 'Krikoid basılı maske ya da LMA ile ventilasyon yeterli ve fetal distres yoksa hasta uyandırılır; uyanık entübasyon (topikal/rejyonal) ya da rejyonal anestezi uygulanır [[K7 s. 1631]].' },
      { ad: 'Yeterli ventilasyon, distres var', metin: 'Ventilasyon yeterli ama fetal distres varsa doğum başlatılır: oksijenle güçlü volatil ajan (en az solunum baskılayan sevofluran olabilir), doğumdan sonra N2O eklenerek volatil azaltılır; Fastrach (entübasyon LMA) hazır bulundurulacak gereçler arasındadır, kullanımı şekildeki öneridir [[K7 s. 1629–1631]].' },
      { ad: 'Ventilasyon yetersiz', metin: 'Maske ya da LMA ile ventilasyon da sağlanamıyorsa transtrakeal jet ventilasyon ya da hemen krikotirotomi / trakeostomi gerekir [[K7 s. 1631]]; Combitube hazır tutulacak gereçlerdendir [[K7 s. 1630]]. Bebeğin doğurtulması şekil kurgusudur.' }
    ]
  });

  /* ---------- 5) 10 adımlık GA: anestezi kaydı çizelgesi ---------- */
  const FAZ = [
    { k: '1–3', ad: 'Hazırlık', o2: '%100 O2', vol: 0, vl: '', n2o: 0, nl: '', ilac: ['LUD kaması', 'Na sitrat'], dr: ['LUD kaması, Na sitrat'] },
    { k: '4–5', ad: 'İndüksiyon', o2: '', vol: 0.5, vl: '', ramp: true, n2o: 0, nl: '', ilac: ['Propofol 2 mg/kg', '(veya ketamin 1–2)', 'SCh 1,5 mg/kg'], dr: ['Propofol 2 mg/kg', 'SCh 1,5 mg/kg'] },
    { k: '6', ad: 'Doğuma dek', o2: '%50 hava', vol: 1, vl: '≤1 MAC', n2o: 0, nl: '', ilac: ['PaCO2 ≥25', 'orta etkili', 'gevşetici'], dr: ['PaCO2 ≥25 tut', 'orta etkili gevşetici'] },
    { k: '6–7', ad: 'Doğum sonrası', o2: '%50 hava', vol: 0.75, vl: '0,75 MAC', n2o: 0.7, nl: '≤%70', ilac: ['Oksitosin 0,3–1 IU', '(1 dk) → 5–10 IU/sa', '× 4 saat'], dr: ['Oksitosin 0,3–1 IU', '→ 5–10 IU/sa × 4 sa'] },
    { k: '8', ad: 'Atoni', o2: '', vol: 0.75, vl: '0,75 MAC', n2o: 0, nl: '', ilac: ['atoni yoksa', 'atlanır'], dr: ['atoni yoksa atlanır'], at: ['opioid +', 'metilergonovin', '0,2 mg ya da', 'PGF2α 0,25 mg'], atd: ['opioid + metilergonovin', '0,2 mg / PGF2α 0,25 mg'] },
    { k: '9–10', ad: 'Çıkış', o2: '', vol: 0, vl: '', n2o: 0, nl: '', ilac: ['aspirasyon', 'tam reversal', 'uyanık', 'ekstübasyon'], dr: ['mide aspirasyonu', 'uyanık ekstübasyon'] }
  ];
  VIZ.kl18c_rsi = (el) => SEKIL.sahne(el, {
    baslik: 'Sezaryende 10 adımlık genel anestezi: anestezi kaydı çizelgesi',
    vb: [640, 326],
    vbDar: [360, 416],
    hareket: true,
    secenek: { id: 'atoni', ad: 'Uterus', liste: [{ d: 'yok', ad: 'Normal kasılıyor' }, { d: 'var', ad: 'Atoni (kasılmıyor)' }] },
    param: [{ id: 'faz', ad: 'Aşama', min: 1, max: 6, adim: 1, deger: 1, birim: '/6' }],
    ciz: (S, t, p) => {
      const d = S.dar, a = +p.faz - 1, atoni = p.atoni === 'var', f = S.f, R = S.renk;
      const veri = FAZ.map((z, k) => {
        if (k === 4 && atoni) return { ...z, vol: 0, vl: 'kes', ilac: z.at, dr: z.atd };
        return z;
      });
      const nb = 2 + Math.sin(t * 4) * 0.8;
      if (d) {
        let s = '';
        veri.forEach((z, k) => {
          const y = 6 + k * 67, ak = k === a;
          s += S.kutu(4, y, 352, 61, { dolgu: ak ? 'accent-soft' : 'paper', renk: ak ? 'accent' : 'line', w: ak ? nb : 1.2, r: 8 });
          s += S.t(12, y + 22, 'Adım ' + z.k, { c: 'b k', renk: ak ? 'accent' : undefined }) + S.t(12, y + 42, z.ad, { c: 'k b' });
          const bar = (yy, ad, v, ren) => S.t(124, yy, ad, { c: 'k m' })
            + `<rect x="124" y="${yy + 10}" width="84" height="8" rx="4" style="fill:${R('paper')};stroke:${R('muted')};stroke-width:1"/>`
            + (v > 0 ? `<rect x="124" y="${yy + 10}" width="${f(84 * v)}" height="8" rx="4" style="fill:${R(ren)}"/>` : '');
          s += bar(y + 15, 'Volatil ' + z.vl, z.vol, 'clin') + bar(y + 39, 'N2O ' + z.nl, z.n2o, 'basic');
          s += S.t(222, y + 22, z.dr, { c: 'k', lh: 15 });
        });
        return s;
      }
      const cw = [70, 125, 100, 130, 95, 80], cx = [];
      let acc = 20; cw.forEach((w) => { cx.push(acc); acc += w; });
      let s = `<rect x="${cx[a]}" y="4" width="${cw[a]}" height="312" rx="8" style="fill:${R('accent-soft')};opacity:.55"/>`;
      const lane = (y, h, ad) => S.t(20, y - 6, ad, { c: 'k m' }) + `<rect x="20" y="${y}" width="600" height="${h}" rx="8" style="fill:none;stroke:${R('line')};stroke-width:1.2"/>`;
      s += lane(70, 26, 'Oksijen') + lane(114, 48, 'Volatil ajan') + lane(182, 48, 'Nitröz oksit') + lane(250, 66, 'İlaç / uterotonik');
      veri.forEach((z, k) => {
        const x = cx[k], w = cw[k], ak = k === a;
        s += S.kutu(x + 2, 6, w - 4, 42, { yazi: ['Adım ' + z.k, z.ad], yc: 'k b', renk: ak ? 'accent' : 'line', dolgu: ak ? 'accent-soft' : 'paper', w: ak ? nb : 1.2, r: 8, lh: 15 });
        if (k) s += `<line x1="${x}" x2="${x}" y1="70" y2="316" style="stroke:${R('line')};stroke-width:1;stroke-dasharray:3 4"/>`;
        if (z.o2) s += S.t(x + w / 2, 87, z.o2, { a: 'middle', c: 'k b', renk: 'ok' });
        if (z.vol > 0) {
          const bh = 28 * z.vol;
          if (z.ramp) s += yol(S, `M${x} 162L${x + w} ${f(162 - 28)}L${x + w} 162Z`, 'clin-soft', 'clin', 1.4, ';stroke-dasharray:4 3');
          else s += `<rect x="${x + 8}" y="${f(162 - bh)}" width="${w - 16}" height="${f(bh)}" rx="4" style="fill:${R('clin-soft')};stroke:${R('clin')};stroke-width:1.6"/>`;
        }
        if (z.vl) s += S.t(x + w / 2, 134, z.vl, { a: 'middle', c: 'k b', renk: z.vl === 'kes' ? 'crit' : 'clin' });
        if (z.n2o > 0) {
          const bh = 28 * z.n2o;
          s += `<rect x="${x + 8}" y="${f(230 - bh)}" width="${w - 16}" height="${f(bh)}" rx="4" style="fill:${R('basic-soft')};stroke:${R('basic')};stroke-width:1.6"/>`;
          s += S.t(x + w / 2, 202, z.nl, { a: 'middle', c: 'k b', renk: 'basic' });
        }
        s += S.t(x + w / 2, 268 - ((z.ilac.length - 1) * 14) / 2 + (z.ilac.length < 3 ? 6 : 0), z.ilac, { a: 'middle', c: 'k' + (k === 4 && atoni ? ' b' : ''), lh: 14, renk: k === 4 && atoni ? 'crit' : undefined });
      });
      return s;
    },
    metin: (p) => {
      const a = +p.faz, atoni = p.atoni === 'var';
      const m = [
        'Hasta sırtüstü, sağ kalça altında kamayla sola yer değiştirmiş; indüksiyondan 30–45 dk önce 30 mL 0,3 M sodyum sitrat verilmiş olmalı, monitör bağlanırken 3–5 dk %100 O2 ile denitrojenasyon yapılır ve cerrahi alan örtülür [[K7 s. 1629, 1633]].',
        'Cerrahlar hazır olunca krikoid basıyla propofol 2 mg/kg (hipovolemide ketamin 1–2 mg/kg) + süksinilkolin 1,5 mg/kg verilir; tüp doğrulanmadan cerrahi başlamaz ve PaCO2 <25 mm Hg olacak kadar hiperventilasyondan kaçınılır [[K7 s. 1633]].',
        'Bebek doğana dek %50 hava / O2 ile en çok 1 MAC volatil ajan; orta etkili gevşetici (magnezyum alanlarda blok uzayabilir) kullanılır [[K7 s. 1633]].',
        'Doğumdan sonra %70\'e dek N2O eklenir, volatil 0,75 MAC\'e iner (amneziyi korur, uterus kasılmasını bozmaz). Düşük riskli elektif olguda 1 dk içinde yavaş 0,3–1 IU oksitosin bolusu, ardından 4 saat 5–10 IU/sa infüzyon verilir [[K7 s. 1633]].',
        atoni
          ? 'Uterus kolay kasılmazsa opioid verilir ve halojenli ajan kesilir; metilergonovin 0,2 mg (100 mL SF içinde 10 dk) ya da 15-metil PGF2α 0,25 mg IM eklenebilir [[K7 s. 1633–1634]].'
          : 'Uterus iyi kasılıyorsa bu basamak atlanır; kasılmazsa opioid verilip halojenli ajan kesilir, metilergonovin ya da 15-metil PGF2α eklenir [[K7 s. 1633–1634]]. Atoni için üstteki kutudan "Atoni" seçin.',
        'Uyanmadan önce orogastrik tüple mide aspire edilir; gevşetici tamamen geri döndürülür, tüp çıkarılır ve hasta tam uyanıkken ekstübe edilir [[K7 s. 1634]].'
      ];
      return `<b>Aşama ${a}.</b> ${m[a - 1]}`;
    }
  });

  /* ---------- 6) Acil sezaryen karar ağacı ---------- */
  VIZ.kl18c_acil = (el) => SEKIL.adim(el, {
    baslik: 'Acil sezaryen: gerçek acil mi, ek süre var mı?',
    vb: [640, 344],
    vbDar: [360, 424],
    oto: false,
    ortak: (S, i) => {
      const d = S.dar;
      const GA = i === 0 || i === 2, RJ = i === 1;
      const etk = (x, y, a, ak) => S.t(x, y, a, { c: 'b k', renk: ak ? 'accent' : 'muted', a: 'middle' });
      if (!d) {
        return eylem(S, 130, 6, 380, 38, ['Acil sezaryen: obstetrisyenle anlık iletişim'], 'warn', true)
          + dal(S, [ [320, 44], [320, 62] ], true)
          + karar(S, 320, 98, 132, 36, ['Anne ve/veya fetüs', 'hemen tehlikede mi?'], true)
          + dal(S, [ [452, 98], [536, 98], [536, 150] ], i === 0, 'crit') + etk(494, 90, 'Evet', i === 0)
          + dal(S, [ [188, 98], [150, 98], [150, 132] ], i !== 0, 'accent') + etk(168, 90, 'Hayır', i !== 0)
          + karar(S, 150, 170, 128, 38, ['Ek süre var mı?', 'FKH ameliyathanede teyit'], i !== 0)
          + dal(S, [ [150, 208], [150, 252] ], RJ, 'ok') + etk(172, 236, 'Evet', RJ)
          + dal(S, [ [278, 170], [370, 170], [370, 196], [436, 196] ], i === 2, 'crit') + etk(322, 162, 'Hayır', i === 2)
          + eylem(S, 436, 150, 200, 92, ['Hızlı GA (RSI)', '4 maksimal soluk %100 O2', 'ketamin 1 mg/kg (hipovolemi)', 'Videolaringoskop hazır'], 'crit', GA, 16)
          + eylem(S, 2, 252, 300, 86, ['Hızlı rejyonal anestezi', 'Epidural: %3 kloroprokain ya da', 'alkalileştirilmiş %2 lidokain', 'veya spinal'], 'ok', RJ, 16)
          + S.kutu(316, 262, 320, 70, { dolgu: 'paper', renk: 'muted', kesik: true, r: 8, yazi: ['Rejyonal özellikle savunulur:', 'zor hava yolu / yüksek aspirasyon riski', 'Ağır hipovolemide sorunlu olabilir'], yc: 'k', lh: 15 });
      }
      return eylem(S, 10, 4, 340, 44, ['Acil sezaryen:', 'obstetrisyenle anlık iletişim'], 'warn', true)
        + dal(S, [ [110, 48], [110, 64] ], true)
        + karar(S, 110, 100, 104, 36, ['Hemen', 'tehlikede mi?'], true)
        + dal(S, [ [214, 100], [232, 100] ], i === 0, 'crit') + etk(200, 88, 'Evet', i === 0)
        + eylem(S, 232, 60, 126, 128, ['Hızlı GA (RSI)', '4 maksimal soluk', '%100 O2', 'ketamin 1 mg/kg', '(hipovolemide)', 'VL hazır'], 'crit', GA, 16)
        + dal(S, [ [110, 136], [110, 170] ], i !== 0, 'accent') + etk(134, 158, 'Hayır', i !== 0)
        + karar(S, 110, 206, 104, 36, ['Ek süre', 'var mı?'], i !== 0)
        + dal(S, [ [214, 206], [290, 206], [290, 190] ], i === 2, 'crit') + etk(252, 226, 'Hayır', i === 2)
        + dal(S, [ [110, 242], [110, 276] ], RJ, 'ok') + etk(134, 266, 'Evet', RJ)
        + eylem(S, 4, 276, 352, 58, ['Hızlı rejyonal: epidural %3 kloroprokain', 'ya da alkalileştirilmiş %2 lidokain; veya spinal'], 'ok', RJ, 17)
        + S.kutu(4, 346, 352, 66, { dolgu: 'paper', renk: 'muted', kesik: true, r: 8, yazi: ['Rejyonal özellikle savunulur: zor hava yolu', 'veya yüksek aspirasyon riski; ağır hipovolemide', 'ya da hipotansiyonda sorunlu olabilir'], yc: 'k', lh: 15 });
    },
    adimlar: [
      { ad: 'Gerçek acil', metin: 'Anne, fetüs ya da ikisi hemen tehlikedeyse (masif kanama, kord prolapsusu, şiddetli fetal distres) genel anestezi seçilir: monitör bağlanırken 4 maksimal soluk %100 O2, hipotansif/hipovolemik hastada propofol yerine ketamin 1 mg/kg; videolaringoskop ve alternatif hava yolu gereçleri hazır tutulur [[K7 s. 1634]].' },
      { ad: 'Süre var: rejyonal', metin: 'Hemen doğum şart değilse ve ameliyathanede izlem ek süre olduğunu gösteriyorsa epidural (%3 kloroprokain ya da alkalileştirilmiş %2 lidokain) veya spinal uygun olabilir; zor hava yolu ya da yüksek aspirasyon riskinde özellikle savunulur, ağır hipovolemi/hipotansiyonda sorunlu olabilir [[K7 s. 1634–1635]].' },
      { ad: 'Süre yok: GA', metin: 'Fetal kalp hızı örüntülerinin yalancı pozitifliği yüksektir; skalp pH ya da fetal nabız oksimetrisi ve ameliyathanede sürdürülen izlem gereksiz genel anesteziyi azaltabilir, ancak ek süre yoksa hızlı GA uygulanır [[K7 s. 1634–1635]].' }
    ]
  });
})();
