(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- 1) Volatil anestezikler: MAC -> CMRO2, SKA ve KİB ---------- */
  function volCmr(x, p) {
    const u = Math.min(1, x / 1.5);
    const maxAzalma = p.a === 'hal' ? 22 : (p.a === 'izo' ? 50 : 48);
    return 100 - maxAzalma * (1 - (1 - u) * (1 - u));
  }
  function volCbf(x, p) {
    if (p.a === 'hal') return 100 + 200 * Math.min(1, x);
    if (p.a === 'sev') return 100 + 10 * Math.min(1.5, x);
    return 100 + 20 * Math.min(1.5, x);
  }
  function volIcp(x, p) {
    const dCbf = volCbf(x, p) - 100;
    const k = p.komp === 1 ? 0.55 : (p.komp === 2 ? 0.25 : 0.1);
    const bos = p.a === 'hal' ? 15 * Math.min(1, x) : (p.a === 'izo' ? -8 * Math.min(1, x) : 0);
    return Math.max(85, 100 + dCbf * k + bos);
  }
  const VOL_AD = { izo: 'İzofluran', des: 'Desfluran', sev: 'Sevofluran', hal: 'Halotan' };

  VIZ.kl07a_volatil = (el) => SEKIL.grafik(el, {
    baslik: 'Volatil ajanların MAC düzeyine göre CMRO₂, SKA ve KİB eğilimi',
    vb: [640, 340], vbDar: [380, 360],
    x: { min: 0, max: 2, ad: 'Konsantrasyon (MAC, şematik ölçek)', adimlar: [0, 0.5, 1, 1.5, 2] },
    y: { min: 0, max: 300, ad: 'Bazale göre göreli düzey (%)', adimlar: [0, 50, 100, 150, 200, 250, 300] },
    secenek: {
      id: 'a', ad: 'Volatil ajan',
      liste: [{ d: 'izo', ad: 'İzofluran' }, { d: 'des', ad: 'Desfluran' }, { d: 'sev', ad: 'Sevofluran' }, { d: 'hal', ad: 'Halotan' }]
    },
    param: [
      { id: 'mac', ad: 'Anestezik düzeyi', min: 0.25, max: 2, adim: 0.25, deger: 1, birim: 'MAC' },
      { id: 'komp', ad: 'İntrakraniyal kompliyans (1 düşük, 3 normal)', min: 1, max: 3, adim: 1, deger: 2 }
    ],
    egriler: [
      { f: volCmr, renk: 'basic', w: 3 },
      { f: volCbf, renk: 'clin', w: 3 },
      { f: volIcp, renk: 'crit', w: 2.5, kesik: true }
    ],
    yatay: () => [{ y: 100, ad: 'Bazal (%100)' }],
    dikey: (p) => [{ x: p.mac, ad: String(p.mac).replace('.', ',') + ' MAC' }],
    noktalar: (p) => [
      { x: p.mac, y: volCmr(p.mac, p), renk: 'basic' },
      { x: p.mac, y: volCbf(p.mac, p), renk: 'clin' },
      { x: p.mac, y: volIcp(p.mac, p), renk: 'crit' }
    ],
    ek: (S, p, X, Y) => {
      const bx = X(0.06), by = Y(44), bw = S.dar ? 196 : 230, bh = 38;
      let s = S.kutu(bx, by, bw, bh, { r: 6, dolgu: 'paper', renk: 'line' });
      s += S.cizgi([[bx + 8, by + 13], [bx + 24, by + 13]], { renk: 'basic', w: 3 }) + S.t(bx + 28, by + 17, 'CMRO₂', { c: 'k' });
      s += S.cizgi([[bx + 86, by + 13], [bx + 102, by + 13]], { renk: 'clin', w: 3 }) + S.t(bx + 106, by + 17, 'SKA (CBF)', { c: 'k' });
      s += S.cizgi([[bx + 8, by + 29], [bx + 24, by + 29]], { renk: 'crit', w: 2.5, kesik: true }) + S.t(bx + 28, by + 33, 'KİB eğilimi (şematik)', { c: 'k' });
      return s;
    },
    okuma: (p) => {
      const ad = VOL_AD[p.a], macS = String(p.mac).replace('.', ',');
      const kNot = p.komp === 1 ? 'Düşük kompliyansta SKH artışı (%10–12) KİB’i belirgin yükseltebilir [[K7 s. 1089]].'
        : p.komp === 3 ? 'Normal kompliyansta aynı SKH artışı KİB’i daha az oynatır [[K7 s. 1089]].'
          : 'Orta kompliyansta KİB yanıtı ani SKH artışı, gecikmiş BOS değişikliği ve PaCO₂ dengesine bağlıdır [[K7 s. 1089]].';
      const bosNot = p.a === 'hal' ? 'Halotan BOS emilimini engeller, otoregülasyonu %1 üzerinde neredeyse kaldırır ve eşdeğer MAC’ta SKA’yı %200’e kadar artırır; CMRO₂ azalması <%25’tir [[K7 s. 1087–1089]].'
        : p.a === 'izo' ? 'İzofluran CMRO₂’yi %50’ye kadar azaltır, eşdeğer MAC’ta SKA’yı %20 artırır ve BOS emilimini kolaylaştırarak BOS dinamiklerine olumlu etki yapar [[K7 s. 1087–1089]].'
          : p.a === 'des' ? 'Desfluran CMRO₂’yi izoflurana yakın düzeyde baskılar ve eşdeğer MAC’ta SKA’yı %20 artırır; izoelektrik EEG dozunun üzerinde ek CMRO₂ düşüşü olmaz [[K7 s. 1087–1088]].'
            : 'Sevofluran CMRO₂’yi izofluranla neredeyse aynı oranda azaltır ve volatil ajanlar arasında en az serebral vazodilatasyonu yapar [[K7 s. 1087–1088]].';
      return `<b>${ad} (${macS} MAC).</b> ${bosNot} ${kNot}`;
    }
  });

  /* ---------- 2) İV indüksiyon ajanları profili ---------- */
  const IV_VERI = {
    barb: {
      ad: 'Barbitüratlar',
      cmr: ['↓ %50’ye kadar', '(izoelektrik EEG’de tavan)'],
      ska: '↓ SVDR artışı ile azalır',
      kib: ['↓↓ Çok etkili;', 'BOS emilimini artırır'],
      not: ['Beyinde homojen etki;', 'normal → iskemik akım'],
      dagilim: 'homojen', damar: 'ters_calma', renk: 'ok',
      metin: '<b>Barbitüratlar.</b> Hipnoz, antikonvülzan etki, izoelektrik EEG’de ≈%50’ye varan homojen CMRO₂ azalması ve normal alanlarda vazokonstriksiyonla iskemik alana akım yönlenmesi sağlar; BOS emilimini artırarak KİB’i güçlü düşürür [[K7 s. 1090]].'
    },
    prop: {
      ad: 'Propofol',
      cmr: '↓ (barbitürat/etomidat benzeri)',
      ska: '↓ (CMRO₂ ile paralel azalır)',
      kib: ['↓ KİB yüksekliğinde', 'TİVA seçeneği'],
      not: ['Kısa yarı ömür, antikonvülzan;', 'nöroanestezide en sık indüksiyon'],
      dagilim: 'genel', damar: 'dar', renk: 'ok',
      metin: '<b>Propofol.</b> SKA ve CMRO₂’yi barbitüratlar ve etomidata benzer biçimde azaltır; distonik/koreiform hareketler bildirilse de belirgin antikonvülzan etkisi vardır. Kısa eliminasyon yarı ömrü onu nöroanestezide yararlı kılar; açık ara en sık kullanılan nöroanestezi indüksiyon ajanıdır [[K7 s. 1091]].'
    },
    etom: {
      ad: 'Etomidat',
      cmr: ['↓ Homojen değil:', 'korteks > beyin sapı'],
      ska: '↓ (barbitürata benzer)',
      kib: ['↓ BOS üretimini azaltır,', 'emilimini artırır'],
      not: ['Sık miyoklonus;', 'epilepside kaçınılır'],
      dagilim: 'korteks', damar: 'dar', renk: 'warn',
      metin: '<b>Etomidat.</b> CMRO₂, SKA ve KİB’i barbitüratlara benzer düşürür ancak metabolik baskılanma kortekste beyin sapından fazladır; BOS üretimini azaltıp emilimini artırır. İndüksiyonda sık miyoklonus görülür, ancak normal bireylerde EEG’de nöbet aktivitesi yoktur; nöbet bildirimleri nedeniyle epilepsi öyküsünde kaçınılması uygundur [[K7 s. 1091]].'
    },
    bzd: {
      ad: 'Benzodiyazepinler',
      cmr: ['↓ (barbitürat, propofol', 've etomidattan daha az)'],
      ska: '↓ (daha ılımlı azalma)',
      kib: ['↓ / ± (KB düşerse', 'SPB azalabilir)'],
      not: ['Midazolam tercih edilir;', 'indüksiyonda uyanma uzar'],
      dagilim: 'genel', damar: 'orta', renk: 'basic',
      metin: '<b>Benzodiyazepinler.</b> SKA ve CMRO₂’yi barbitürat, etomidat ve propofole göre daha az düşürür, yararlı antikonvülzan özellik taşır. Kısa yarı ömrü nedeniyle midazolam seçilir; ancak indüksiyon dozu KB ve SPB’yi düşürüp uyanmayı uzatabilir [[K7 s. 1091–1092]].'
    },
    opio: {
      ad: 'Opioidler',
      cmr: '± Minimal (normokapnide)',
      ska: ['± (PaCO₂ ↑ veya ani KB ↓', 'refleks SKA artışı yapabilir)'],
      kib: ['± / ↑ (tümörde ani KB ↓', '→ refleks vazodilatasyon)'],
      not: ['Solunum depresyonu ve', 'hipotansiyondan kaçın (SPB)'],
      dagilim: 'minimal', damar: 'refleks', renk: 'warn',
      metin: '<b>Opioidler.</b> Solunum depresyonuyla PaCO₂ yükselmedikçe SKA, CMRO₂ ve KİB üzerinde minimal etkilidir. Ancak intrakraniyal tümörlü bazı hastalarda ani KB düşüşüyle refleks serebral vazodilatasyon SKH ve KİB’i yükseltebilir; belirgin hipotansiyon SPB’yi bozar [[K7 s. 1091]].'
    }
  };

  function ivCiz(S, t, p) {
    const v = IV_VERI[p.a], dar = S.dar;
    const bx = dar ? 20 : 18, by = dar ? 12 : 14, bw = dar ? 340 : 284, bh = dar ? 184 : 292;
    let s = S.kutu(bx, by, bw, bh, { dolgu: 'paper', renk: 'line' });
    const cx = bx + bw / 2, cy = by + (dar ? 76 : 112);
    const kortDolgu = v.dagilim === 'korteks' ? 'accent-soft' : v.dagilim === 'homojen' ? 'ok-soft' : v.dagilim === 'genel' ? 'basic-soft' : 'chip';
    const sapDolgu = v.dagilim === 'homojen' ? 'ok-soft' : v.dagilim === 'genel' ? 'basic-soft' : 'paper';
    s += S.kutu(cx - 72, cy - 52, 144, 72, { r: 34, dolgu: kortDolgu, renk: 'clin', yazi: 'Korteks', yc: 'b' });
    s += S.kutu(cx - 28, cy + 24, 56, 36, { r: 10, dolgu: sapDolgu, renk: 'muted', yazi: 'Sap', yc: 'k' });
    const vy = by + bh - 46;
    if (v.damar === 'ters_calma') {
      const cw = (bw - 34) / 2;
      s += S.kutu(bx + 12, vy, cw, 34, { dolgu: 'ok-soft', renk: 'ok', yazi: 'Normal: daralır', yc: 'k' });
      s += S.kutu(bx + 22 + cw, vy, cw, 34, { dolgu: 'warn-soft', renk: 'warn', yazi: 'İskemik: akım ↑', yc: 'k' });
      s += S.ok([[bx + 12 + cw, vy + 17], [bx + 22 + cw, vy + 17]], { renk: 'accent', w: 2.5 });
    } else if (v.damar === 'refleks') {
      s += S.rozet(cx, vy + 16, 'Ani KB ↓ → refleks vazodilatasyon', { dolgu: 'warn-soft', renk: 'warn', w: bw - 24 });
    } else {
      const etik = v.damar === 'dar' ? 'Otoregülasyon + CO₂ yanıtı korunur' : 'Ilımlı düşüş; otoregülasyon korunur';
      s += S.rozet(cx, vy + 16, etik, { dolgu: 'basic-soft', renk: 'basic', w: bw - 24 });
    }
    const px = dar ? 20 : 318, py = dar ? 208 : 14, pw = dar ? 340 : 306;
    const satirlar = [
      ['CMRO₂', v.cmr, 'basic'],
      ['SKA (CBF)', v.ska, 'clin'],
      ['KİB ve BOS', v.kib, v.renk],
      ['Klinik özellik', v.not, 'accent']
    ];
    const kh = dar ? 54 : 67, gap = dar ? 7 : 8;
    satirlar.forEach(([bas, ic, r], idx) => {
      const yy = py + idx * (kh + gap);
      s += S.kutu(px, yy, pw, kh, { dolgu: r + '-soft', renk: r });
      s += S.t(px + 12, yy + (dar ? 17 : 20), bas, { c: 'b k', renk: r === 'accent' ? 'accent' : r });
      s += S.t(px + 12, yy + (dar ? 34 : 38), ic, { c: 'k', lh: 15 });
    });
    return s;
  }

  VIZ.kl07a_iv = (el) => SEKIL.sahne(el, {
    baslik: 'İntravenöz indüksiyon ajanlarının serebral fizyoloji profili',
    vb: [640, 320], vbDar: [380, 460], hareket: false,
    secenek: {
      id: 'a', ad: 'İV ajan seçin',
      liste: Object.keys(IV_VERI).map((d) => ({ d, ad: IV_VERI[d].ad }))
    },
    ciz: ivCiz,
    metin: (p) => IV_VERI[p.a].metin
  });

  /* ---------- 3) Ketamin: KİB bağlamı ve NMDA nöroproteksiyon ---------- */
  const KET_AD = ['Tek başına', 'İV ajanla', 'NMDA blokajı', 'Sağkalım'];
  const KET_METIN = [
    'Ketamin serebral damarları genişleten ve SKA’yı (%50–60) artıran tek İV anesteziktir; limbik/retiküler aktivasyon somatosensoriyel/işitsel depresyonla dengelendiğinden toplam CMRO₂ değişmez ve BOS emilimi engellenerek düşük kompliyansta KİB artabilir [[K7 s. 1092]].',
    'Ancak kontrollü ventilasyon altında eşzamanlı propofol veya benzodiyazepin verilen nörolojik bozukluğu olan hastalarda ketamin KİB’i artırmaz; travmatik beyin hasarında da KİB’e zararlı etkisi olmadan kullanılmıştır [[K7 s. 1092]].',
    'Beyin hasarında artan glutamatın aşırı NMDA reseptör uyarımı ketaminle bloke edilir (1); Ca²⁺ girişi azalır, postsinaptik yoğunluk ve kinaz aktivasyonu baskılanır (2), metabolizma ve mitokondriyal potansiyel korunur (3) [[K7 s. 1092–1093]].',
    'Devamında patolojik transkripsiyon faktörleri (4) ve apoptoz proteinleri ile DNA parçalanması azalır (5); sinaptik proteinler korunur, erişkin rejenerasyon büyüme proteinleri artar (6–7) ve hücre sağkalımı desteklenir (8) [[K7 s. 1093]].'
  ];

  function ketOrtak(S, ak) {
    let s = '';
    const w = S.dar ? 164 : 144;
    KET_AD.forEach((ad, k) => {
      const on = k === ak;
      const x = S.dar ? 10 + (k % 2) * 176 : 10 + k * 158;
      const y = S.dar ? 8 + Math.floor(k / 2) * 44 : 10;
      s += S.kutu(x, y, w, 36, { yazi: (k + 1) + '. ' + ad, dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2.4 : 1.6 });
      if (!S.dar && k < 3) s += S.ok([[x + w + 2, y + 18], [x + w + 13, y + 18]], { renk: 'muted' });
    });
    return s;
  }

  function ketAdim(S, i) {
    const dar = S.dar, y0 = dar ? 110 : 68, W = S.w;
    let s = '';
    if (i === 0) {
      if (dar) {
        s += S.kutu(16, y0, W - 32, 68, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Limbik / retiküler aktivasyon (+)', 'Somatosensoriyel / işitsel depresyon (−)', '→ Toplam CMRO₂ değişmez'] });
        s += S.ok([[W / 2, y0 + 68], [W / 2, y0 + 92]], { renk: 'clin' });
        s += S.kutu(16, y0 + 92, W - 32, 64, { dolgu: 'warn-soft', renk: 'warn', yazi: ['SKA +%50–60 · SKH ↑', 'BOS emilimi engellenir (üretim sabit)'] });
        s += S.ok([[W / 2, y0 + 156], [W / 2, y0 + 180]], { renk: 'crit' });
        s += S.kutu(16, y0 + 180, W - 32, 64, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Düşük kompliyansta KİB belirgin artabilir', 'Talamik/limbik nöbet aktivitesi tanımlı'] });
      } else {
        s += S.kutu(20, y0 + 20, 186, 130, { dolgu: 'basic-soft', renk: 'basic', yazi: ['Limbik/retiküler ↑', 'Somatosens./işitsel ↓', 'Toplam CMRO₂ sabit'] });
        s += S.ok([[206, y0 + 85], [234, y0 + 85]], { renk: 'clin', w: 2.4 });
        s += S.kutu(234, y0 + 20, 186, 130, { dolgu: 'warn-soft', renk: 'warn', yazi: ['SKA +%50–60', 'Serebral vazodilatasyon', 'BOS emilimi ↓'] });
        s += S.ok([[420, y0 + 85], [448, y0 + 85]], { renk: 'crit', w: 2.4 });
        s += S.kutu(448, y0 + 20, 172, 130, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Düşük kompliyans:', 'KİB belirgin ↑', 'Talamik/limbik nöbet'] });
      }
    } else if (i === 1) {
      const k1 = ['Kontrollü ventilasyon', 'Hipokapni vazodilatasyonu hafifletir'];
      const k2 = ['Eşzamanlı propofol', 'veya benzodiyazepin'];
      const k3 = ['KİB artışı görülmez', 'Beyin hasarında KİB’e zarar bildirilmedi'];
      if (dar) {
        s += S.kutu(16, y0, W - 32, 64, { dolgu: 'basic-soft', renk: 'basic', yazi: k1 });
        s += S.ok([[W / 2, y0 + 64], [W / 2, y0 + 90]], { renk: 'ok' });
        s += S.kutu(16, y0 + 90, W - 32, 64, { dolgu: 'clin-soft', renk: 'clin', yazi: k2 });
        s += S.ok([[W / 2, y0 + 154], [W / 2, y0 + 180]], { renk: 'ok' });
        s += S.kutu(16, y0 + 180, W - 32, 64, { dolgu: 'ok-soft', renk: 'ok', yazi: k3 });
      } else {
        s += S.kutu(20, y0 + 35, 184, 110, { dolgu: 'basic-soft', renk: 'basic', yazi: k1 });
        s += S.ok([[204, y0 + 90], [232, y0 + 90]], { renk: 'ok', w: 2.4 });
        s += S.kutu(232, y0 + 35, 176, 110, { dolgu: 'clin-soft', renk: 'clin', yazi: k2 });
        s += S.ok([[408, y0 + 90], [436, y0 + 90]], { renk: 'ok', w: 2.4 });
        s += S.kutu(436, y0 + 35, 184, 110, { dolgu: 'ok-soft', renk: 'ok', yazi: k3 });
      }
    } else if (i === 2) {
      const b1 = ['1 · Beyin hasarı → Glutamat ↑', '*NMDA reseptör blokajı → Ca²⁺ ↓'];
      const b2 = ['2 · Postsinaptik yoğunluk ve', 'protein kinaz aktivasyonu ↓'];
      const b3 = ['3 · *Metabolizma korunur', '*Mitokondri potansiyeli korunur'];
      if (dar) {
        s += S.kutu(16, y0, W - 32, 68, { dolgu: 'clin-soft', renk: 'clin', yazi: b1 });
        s += S.ok([[W / 2, y0 + 68], [W / 2, y0 + 92]], { renk: 'accent' });
        s += S.kutu(16, y0 + 92, W - 32, 66, { dolgu: 'basic-soft', renk: 'basic', yazi: b2 });
        s += S.ok([[W / 2, y0 + 158], [W / 2, y0 + 182]], { renk: 'ok' });
        s += S.kutu(16, y0 + 182, W - 32, 68, { dolgu: 'ok-soft', renk: 'ok', yazi: b3 });
        s += S.t(W / 2, y0 + 282, '*S(+)-ketamin üstünlüğü bildirilen basamaklar', { a: 'middle', c: 'k m' });
      } else {
        s += S.kutu(18, y0 + 30, 190, 115, { dolgu: 'clin-soft', renk: 'clin', yazi: ['1 · Glutamat ↑ →', '*NMDA blokajı', 'Ca²⁺ girişi ↓'] });
        s += S.ok([[208, y0 + 88], [230, y0 + 88]], { renk: 'accent', w: 2.4 });
        s += S.kutu(230, y0 + 30, 182, 115, { dolgu: 'basic-soft', renk: 'basic', yazi: ['2 · Postsinaptik', 'yoğunluk ve', 'kinaz sinyali ↓'] });
        s += S.ok([[412, y0 + 88], [434, y0 + 88]], { renk: 'ok', w: 2.4 });
        s += S.kutu(434, y0 + 30, 188, 115, { dolgu: 'ok-soft', renk: 'ok', yazi: ['3 · *Metabolizma ve', '*mitokondri', 'potansiyeli korunur'] });
        s += S.t(W / 2, y0 + 190, '*Yalnız S(+)-ketaminin üstünlük gösterdiği basamaklar [[K7 s. 1093]]', { a: 'middle', c: 'k m' });
      }
    } else {
      const c1 = ['4–5 · Transkripsiyon faktörleri ↓', '*Apoptoz proteinleri ↓, DNA parçalanması ↓'];
      const c2 = ['6–7 · Sinaptik proteinler korunur', 'Erişkin büyüme proteinleri ↑'];
      const c3 = ['8 · *Hücre sağkalımı', '*Hücre bütünlüğü ve *rejenerasyon'];
      if (dar) {
        s += S.kutu(16, y0, W - 32, 68, { dolgu: 'basic-soft', renk: 'basic', yazi: c1 });
        s += S.ok([[W / 2, y0 + 68], [W / 2, y0 + 92]], { renk: 'ok' });
        s += S.kutu(16, y0 + 92, W - 32, 68, { dolgu: 'clin-soft', renk: 'clin', yazi: c2 });
        s += S.ok([[W / 2, y0 + 160], [W / 2, y0 + 184]], { renk: 'ok' });
        s += S.kutu(16, y0 + 184, W - 32, 68, { dolgu: 'ok-soft', renk: 'ok', yazi: c3 });
        s += S.t(W / 2, y0 + 284, '*S(+)-ketamin üstünlüğü bildirilen basamaklar', { a: 'middle', c: 'k m' });
      } else {
        s += S.kutu(18, y0 + 30, 190, 115, { dolgu: 'basic-soft', renk: 'basic', yazi: ['4–5 · Transkripsiyon', '*Apoptoz proteini ↓', 'DNA parçalanması ↓'] });
        s += S.ok([[208, y0 + 88], [230, y0 + 88]], { renk: 'ok', w: 2.4 });
        s += S.kutu(230, y0 + 30, 182, 115, { dolgu: 'clin-soft', renk: 'clin', yazi: ['6–7 · Sinaptik', 'protein korunur', 'Büyüme proteini ↑'] });
        s += S.ok([[412, y0 + 88], [434, y0 + 88]], { renk: 'ok', w: 2.4 });
        s += S.kutu(434, y0 + 30, 188, 115, { dolgu: 'ok-soft', renk: 'ok', yazi: ['8 · *Sağkalım', '*Hücre bütünlüğü', '*Rejenerasyon'] });
        s += S.t(W / 2, y0 + 190, '*Yalnız S(+)-ketaminin üstünlük gösterdiği basamaklar [[K7 s. 1093]]', { a: 'middle', c: 'k m' });
      }
    }
    return s;
  }

  VIZ.kl07a_ketamin = (el) => SEKIL.adim(el, {
    baslik: 'Ketaminin KİB bağlamı ve NMDA nöroproteksiyon yolu',
    vb: [640, 320], vbDar: [360, 450], oto: false, hareket: false,
    ortak: ketOrtak,
    adimlar: KET_AD.map((ad, i) => ({ ad, metin: KET_METIN[i], ciz: (S) => ketAdim(S, i) }))
  });

  /* ---------- 4) Vazopresörler, vazodilatörler, NMB ve otoregülasyon ---------- */
  const VAZO_METIN = {
    oto: (m) => m < 55
      ? `<b>OAB ${m} mmHg (alt sınırın altı).</b> Otoregülasyon ve KBB sağlamken vazopresör yalnız OAB 50–60 mmHg altında ya da 150–160 mmHg üzerindeyken SKA’yı artırır; aşırı KB artışı KBB’yi bozabilir [[K7 s. 1094]].`
      : m > 155
        ? `<b>OAB ${m} mmHg (üst sınırın üstü).</b> OAB 150–160 mmHg üzerine çıktığında otoregülasyon aşılır, vazopresör SKA’yı artırır ve aşırı basınç KBB’yi bozabilir [[K7 s. 1094]].`
        : `<b>OAB ${m} mmHg (otoregülasyon platosu).</b> Sağlam otoregülasyon ve KBB varlığında OAB 50–60 ile 150–160 mmHg arasındayken vazopresörler SKA’yı artırmaz [[K7 s. 1094]].`,
    bozuk: (m) => `<b>Otoregülasyon yok (OAB ${m} mmHg).</b> Otoregülasyon kaybolduğunda vazopresörler SPB üzerindeki etkileriyle SKA’yı doğrudan artırır; CMRO₂ değişiklikleri genellikle kan akımına paraleldir [[K7 s. 1094]].`,
    kbb: (m) => `<b>Kan–beyin bariyeri bozuk (OAB ${m} mmHg).</b> KBB bozulduğunda β-adrenerjik ajanların beyin üzerindeki etkisi artar; santral β₁-reseptör uyarılması CMRO₂ ve SKA’yı yükseltir, β-blokerlerin ise doğrudan etkisi yoktur [[K7 s. 1094]].`,
    vdil: (m) => `<b>Vazodilatör etkisi (OAB ${m} mmHg).</b> Hipotansiyon yokken çoğu vazodilatör serebral vazodilatasyonla SKA’yı doza bağlı artırır; KB düştüğünde bile SKA genellikle korunur ya da artabilir ve SKH artışı düşük kompliyansta KİB’i yükseltebilir [[K7 s. 1094]].`,
    nmb: () => `<b>NMB ve entübasyon yanıtı.</b> NMB’lerin beyne doğrudan etkisi yoktur; süksinilkolin KİB’i minimal ve klinik açıdan önemsiz artırır. KİB yükselmelerinin çoğu yüzeyel anestezide laringoskopi/entübasyon hipertansiyonundandır; uzamış apnede hiperkapni/hipoksemi ve histamin aracılı vazodilatasyon da KİB’i artırır, histamin ya da gangliyon blokajına bağlı hipotansiyon SPB’yi düşürür [[K7 s. 1095]].`
  };

  function vazoCbf(map, m) {
    if (m === 'oto') {
      if (map < 55) return 22 + (map - 30) * (28 / 25);
      if (map <= 155) return 50;
      return 50 + (map - 155) * 1.1;
    }
    if (m === 'bozuk') return 20 + (map - 30) * 0.48;
    if (m === 'kbb') return 32 + (map - 30) * 0.52;
    if (m === 'vdil') return 62 + Math.max(0, map - 55) * 0.22;
    return 50;
  }

  function vazoCiz(S, t, p) {
    const dar = S.dar, m = p.m, map = p.map;
    // Grafik koordinatları
    const gx0 = dar ? 54 : 58, gx1 = dar ? 356 : 362, gy0 = dar ? 24 : 26, gy1 = dar ? 206 : 246;
    const X = (v) => gx0 + ((v - 30) / 150) * (gx1 - gx0);
    const Y = (v) => gy1 - (S.clamp(v, 0, 100) / 100) * (gy1 - gy0);
    let s = '';
    if (m !== 'nmb') {
      s += S.kutu(X(55), gy0, X(155) - X(55), gy1 - gy0, { r: 0, dolgu: 'ok-soft', renk: 'none' });
      s += S.cizgi([[gx0, gy0], [gx0, gy1], [gx1, gy1]], { renk: 'ink', w: 1.6 });
      s += S.cizgi([[X(55), gy0], [X(55), gy1]], { renk: 'muted', w: 1.4, kesik: true });
      s += S.cizgi([[X(155), gy0], [X(155), gy1]], { renk: 'muted', w: 1.4, kesik: true });
      s += S.t(X(55), gy1 + 17, '50–60', { a: 'middle', c: 'k m' });
      s += S.t(X(155), gy1 + 17, '150–160', { a: 'middle', c: 'k m' });
      s += S.t((gx0 + gx1) / 2, gy1 + 34, 'OAB (mmHg)', { a: 'middle', c: 'k' });
      s += S.t(16, (gy0 + gy1) / 2, 'SKA (şematik)', { a: 'middle', c: 'k', r: -90 });
      // Referans platoyu soluk çiz
      const ref = []; for (let v = 30; v <= 180; v += 5) ref.push([X(v), Y(vazoCbf(v, 'oto'))]);
      if (m !== 'oto') s += S.cizgi(ref, { renk: 'muted', w: 2, kesik: true, soluk: true });
      const pts = []; for (let v = 30; v <= 180; v += 5) pts.push([X(v), Y(vazoCbf(v, m))]);
      const eRenk = m === 'oto' ? 'ok' : (m === 'bozuk' ? 'crit' : 'warn');
      s += S.cizgi(pts, { renk: eRenk, w: 3 });
      const cy = Y(vazoCbf(map, m));
      s += S.cizgi([[X(map), gy0], [X(map), gy1]], { renk: 'accent', w: 1.5, kesik: true });
      s += S.daire(X(map), cy, 7, { dolgu: 'accent', renk: 'paper', w: 2 });
    } else {
      // NMB mekanizma kutuları
      const nw = dar ? 356 : 316, nx = dar ? 12 : 34, ny = dar ? 18 : 26;
      s += S.kutu(nx, ny, nw, 54, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Doğrudan beyin etkisi: YOK', 'Süksinilkolin → KİB artışı minimal/önemsiz'] });
      s += S.ok([[nx + nw / 2, ny + 54], [nx + nw / 2, ny + 76]], { renk: 'warn' });
      s += S.kutu(nx, ny + 76, nw, 68, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Asıl KİB artış nedenleri:', '• Yüzeyel entübasyon hipertansiyonu', '• Uzamış apnede PaCO₂ ↑ / SpO₂ ↓'] });
      s += S.kutu(nx, ny + 158, nw, 56, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Histamin / gangliyon blokajı:', 'Vazodilatasyon veya hipotansiyon'] });
    }
    // Sağ veya alt özet kartı
    const kx = dar ? 12 : 382, ky = dar ? 260 : 26, kw = dar ? 356 : 242, kh = dar ? 184 : 254;
    const baslik = { oto: 'Sağlam otoregülasyon', bozuk: 'Otoregülasyon kaybı', kbb: 'KBB bozuk + β₁ etkisi', vdil: 'Vazodilatör yanıtı', nmb: 'NMB ikincil etkileri' }[m];
    const satirlar = m === 'oto' ? [
      `Seçili OAB: ${map} mmHg`,
      map < 55 ? 'SKA düşer; vazopresör ↑' : map > 155 ? 'SKA artar; KBB hasar riski' : 'Plato: vazopresör SKA artırmaz',
      'Kalp debisi ↓ → SKA ↓',
      'β-bloker doğrudan etki yapmaz'
    ] : m === 'bozuk' ? [
      `Seçili OAB: ${map} mmHg`,
      'SKA doğrudan SPB/OAB izler',
      'Vazopresör → SPB ↑ → SKA ↑',
      'CMRO₂ genelde SKA’ya paralel'
    ] : m === 'kbb' ? [
      `Seçili OAB: ${map} mmHg`,
      'KBB bozuk → β-adrenerjik etki ↑',
      'Santral β₁ → CMRO₂ ve SKA ↑',
      'Aşırı KB artışı KBB’yi bozar'
    ] : m === 'vdil' ? [
      `Seçili OAB: ${map} mmHg`,
      'Hipotansiyon yoksa SKA doza bağlı ↑',
      'KB düşse bile SKA korunur / ↑',
      'SKH ↑ → düşük kompliyansta KİB ↑'
    ] : [
      'Defasikülasyon dozu artışı hafifletebilir',
      'Ancak klinik olarak gereksizdir',
      'Derin anestezi yanıtı önler',
      'Apnede PaCO₂ ve SpO₂ korunmalı'
    ];
    const renk = m === 'oto' ? 'ok' : (m === 'bozuk' ? 'crit' : 'clin');
    s += S.kutu(kx, ky, kw, kh, { dolgu: renk + '-soft', renk });
    s += S.t(kx + 14, ky + 26, baslik, { c: 'b', renk });
    satirlar.forEach((l, k) => {
      s += S.t(kx + 14, ky + 56 + k * (dar ? 28 : 38), l, { c: 'k' });
    });
    return s;
  }

  VIZ.kl07a_vazo = (el) => SEKIL.sahne(el, {
    baslik: 'OAB, otoregülasyon, KBB ve vazoaktif/NMB yanıtı',
    vb: [640, 320], vbDar: [380, 460], hareket: false,
    secenek: {
      id: 'm', ad: 'Klinik durum',
      liste: [
        { d: 'oto', ad: 'Sağlam otoregülasyon' },
        { d: 'bozuk', ad: 'Otoregülasyon yok' },
        { d: 'kbb', ad: 'KBB bozuk + β₁' },
        { d: 'vdil', ad: 'Vazodilatör' },
        { d: 'nmb', ad: 'NMB ve entübasyon' }
      ]
    },
    param: [{ id: 'map', ad: 'Ortalama arter basıncı (OAB)', min: 30, max: 180, adim: 10, deger: 90, birim: 'mmHg' }],
    ciz: vazoCiz,
    metin: (p) => VAZO_METIN[p.m](p.map)
  });
})();
