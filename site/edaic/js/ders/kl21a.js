(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* metni satır genişliğine göre sar */
  function sar(str, max) {
    const words = String(str).split(' ');
    const lines = [];
    let cur = '';
    words.forEach((w) => {
      if (!cur) cur = w;
      else if (cur.length + 1 + w.length <= max) cur += ' ' + w;
      else { lines.push(cur); cur = w; }
    });
    if (cur) lines.push(cur);
    return lines;
  }

  /* ortak kutu yardımcısı */
  function kart(S, x, y, w, h, baslik, satirlar, o = {}) {
    let s = S.kutu(x, y, w, h, { dolgu: o.dolgu || 'paper', renk: o.renk || 'line', w: o.w || 1.6, kesik: o.kesik });
    s += S.t(x + 12, y + 22, baslik, { c: 'b', renk: o.baslikRenk || 'ink' });
    satirlar.forEach((l, k) => {
      s += S.t(x + 12, y + 44 + 18 * k, l, { c: o.kc || '' });
    });
    return s;
  }

  /* ---------- 1) günübirlik cerrahi ortamı ---------- */
  const ORTAM = {
    ofis: {
      ad: 'Muayenehane temelli',
      kisa: ['Muayenehane', 'temelli'],
      hasta: ['ASA ve öyküyle seçilmiş hastalar', 'Zor hava yolu uygun değildir', 'Estetik ve diş işlemleri sıktır'],
      kaynak: ['Acil ekipman ve nakil protokolü şart', 'ACLS, dantrolen ve İV lipid hazır', 'Cerrahın yakında yatış yetkisi olmalı'],
      denge: ['Yüksek kolaylık, düşük maliyet; yerinde hastane desteği yok', 'Komplikasyonda yakındaki hastaneye nakil gerekir'],
      renk: 'warn',
      metin: 'Muayenehane temelli anestezi sıklıkla estetik ve diş işlemlerinde uygulanır; zor hava yolu aday değildir. Akreditasyon acil ekipman, ACLS ilaçları, dantrolen, İV lipid emülsiyonu, nakil protokolü ve yakındaki hastanede yatış/kabul düzenlemesi zorunlu kılar. [[K7 s. 1754–1755]][[K7 s. 1771]]'
    },
    bagimsiz: {
      ad: 'Bağımsız ASC',
      kisa: 'Bağımsız ASC',
      hasta: ['ASA 1–2 ve iyi kontrollü ASA 3', '(DM, HTN, stabil KAH) kabul edilir', 'Düşük kanama ve hava yolu riski'],
      kaynak: ['Zor hava yolu: entübasyon LMA’sı,', 'videolaringoskop, ek deneyimli ekip ve', 'acil cerrahi hava yolu varsa'],
      denge: ['<24 saatte eve taburculuk hedeflenir', 'Kardiyak kateter lab gibi hastane olanakları anında bulunmaz'],
      renk: 'accent',
      metin: 'Bağımsız günübirlik cerrahi merkezinde (ASC) iyi kontrollü ASA 3 hastalar kabul edilebilir; zor hava yolu yalnızca tam donanım ve acil trakeostomi/krikotiroidotomi olanağı varsa yönetilir. [[K7 s. 1754–1756]]'
    },
    hastane_asc: {
      ad: 'Hastane içi ASC',
      kisa: 'Hastane içi ASC',
      hasta: ['Stabil olmayan komorbiditede', '(dekompanse KKY, kontrolsüz HTN)', 'bağımsız merkeze göre yeğlenir'],
      kaynak: ['Tam hastane kaynakları erişilebilir', 'Kardiyoloji / acil konsültasyon ve', 'hava yolu kurtarma desteği yakındır'],
      denge: ['Günübirlik kolaylık ve hastane güvencesi bir aradadır', 'Gerektiğinde yatış mümkündür; hastane maliyeti daha yüksektir'],
      renk: 'ok',
      metin: 'Hastane bünyesindeki ASC hem günübirlik kolaylığı hem de hastane kaynaklarını birleştirir; ek bakım gerekirse hastaneye yatış mümkündür, ancak maliyet artar. [[K7 s. 1756]]'
    },
    yatak: {
      ad: 'Hastane / yatan',
      kisa: 'Hastane / yatan',
      hasta: ['ASA 4 ve 5 hastalar genellikle', 'günübirlik cerrahi adayı değildir', '24 saat refakatçi yoksa uygun değil'],
      kaynak: ['Hava yolu kaygısı ya da özel', 'postoperatif bakım gereksinimi varsa', 'hasta hastanede daha iyi yönetilir'],
      denge: ['Tam destek ve sürekli izlem olanağı', 'Kateter lab, hava yolu kurtarma ve konsültasyon hazırdır'],
      renk: 'crit',
      metin: 'ASA 4–5 hastalar, hava yolu yönetiminde kaygı duyulanlar, kanama riski yüksek veya özel postoperatif bakım gerektiren işlemler günübirlik yerine hastane ortamında yönetilir. [[K7 s. 1755–1756]]'
    }
  };
  const ORT_SIR = ['ofis', 'bagimsiz', 'hastane_asc', 'yatak'];
  function ortamCiz(S, t, p) {
    const W = S.w, dar = S.dar, o = ORTAM[p.m];
    let s = '';
    ORT_SIR.forEach((k, i) => {
      const on = k === p.m;
      const bw = dar ? 174 : 148, bh = dar ? 44 : 48;
      const bx = dar ? 12 + (i % 2) * 182 : 12 + i * 156;
      const by = dar ? 10 + Math.floor(i / 2) * 52 : 12;
      s += S.kutu(bx, by, bw, bh, { yazi: ORTAM[k].kisa, dolgu: on ? ORTAM[k].renk + '-soft' : 'paper', renk: on ? ORTAM[k].renk : 'line', w: on ? 2.4 : 1.4, lh: 16 });
    });
    if (dar) {
      const ds = o.denge.flatMap((l) => sar(l, 33));
      s += kart(S, 12, 122, W - 24, 96, 'Hasta ve işlem seçimi', o.hasta, { dolgu: 'clin-soft', renk: 'clin' });
      s += kart(S, 12, 228, W - 24, 96, 'Hava yolu ve acil kaynak', o.kaynak, { dolgu: o.renk + '-soft', renk: o.renk });
      s += kart(S, 12, 334, W - 24, 52 + ds.length * 18, 'Yarar–risk ve maliyet dengesi', ds, { dolgu: 'paper', renk: 'line' });
    } else {
      const ds = o.denge.flatMap((l) => sar(l, 66));
      s += kart(S, 12, 78, 302, 104, 'Hasta ve işlem seçimi', o.hasta, { dolgu: 'clin-soft', renk: 'clin' });
      s += kart(S, 326, 78, 302, 104, 'Hava yolu ve acil kaynak', o.kaynak, { dolgu: o.renk + '-soft', renk: o.renk });
      s += kart(S, 12, 196, 616, 102, 'Yarar–risk ve maliyet dengesi', ds, { dolgu: 'paper', renk: 'line' });
    }
    return s;
  }
  VIZ.kl21a_ortam = (el) => SEKIL.sahne(el, {
    baslik: 'Günübirlik cerrahi ortamı seçimi', vb: [640, 312], vbDar: [380, 466],
    secenek: { id: 'm', ad: 'Bakım ortamı', liste: ORT_SIR.map((d) => ({ d, ad: ORTAM[d].ad })) },
    ciz: ortamCiz,
    metin: (p) => ORTAM[p.m].metin
  });

  /* ---------- 2) STOP-Bang ve SAMBA OSA karar ağacı ---------- */
  const SB_KOD = [
    ['S', 'Horlama (yüksek)', 'Horlama'],
    ['T', 'Gündüz yorgunluğu', 'Yorgunluk'],
    ['O', 'Gözlenen apne', 'Apne'],
    ['P', 'Hipertansiyon', 'Tansiyon'],
    ['B', 'VKİ >35 kg/m²', 'VKİ >35'],
    ['A', 'Yaş >50 yıl', 'Yaş >50'],
    ['N', 'Boyun >40 cm', 'Boyun >40'],
    ['G', 'Erkek cinsiyet', 'Erkek']
  ];
  const SAMBA_SEN = {
    bilinen_ok: {
      ad: 'Bilinen OSA + CPAP',
      yol: 'Bilinen OSA tanısı',
      kosul: ['Eşlik eden hastalıklar optimize', 'Taburculuk sonrası CPAP kullanabiliyor'],
      karar: ['Günübirlik cerrahiye devam'],
      kararAlt: ['Reçete PAP ayarını sürdür; opioid azalt'],
      renk: 'ok',
      metin: 'SAMBA uzlaşı bildirisine göre bilinen OSA hastasında eşlik eden hastalıklar optimize edilmişse ve taburculuk sonrasında CPAP kullanabiliyorsa günübirlik cerrahiye devam edilebilir. [[K7 s. 1763]]'
    },
    olasi_ok: {
      ad: 'Olası OSA (opioidsiz)',
      yol: 'Olası OSA (tanı konmamış)',
      kosul: ['Eşlik eden hastalıklar optimize', 'Ağrı ağırlıklı opioidsiz kontrol edilir'],
      karar: ['Günübirlik cerrahiye devam'],
      kararAlt: ['Dikkatli izlem; cerrah ve hastayı bilgilendir'],
      renk: 'ok',
      metin: 'SAMBA bildirisine göre olası OSA hastasında eşlik eden hastalıklar en uygun duruma getirilmiş ve postoperatif ağrı ağırlıklı olarak opioid dışı analjeziyle kontrol edilebiliyorsa dikkatle günübirlik cerrahiye devam edilebilir. [[K7 s. 1763]]'
    },
    kontrolsuz: {
      ad: 'Komorbidite kontrolsüz',
      yol: 'Bilinen veya olası OSA',
      kosul: ['HTN, aritmi, KKY, SVH veya', 'metabolik sendrom optimize değil'],
      karar: ['Günübirlik cerrahi için', 'uygun değildir'],
      kararAlt: ['Tanı ve tedaviden yarar görebilir'],
      renk: 'crit',
      metin: 'Eşlik eden hastalıkları (hipertansiyon, aritmi, kalp yetersizliği, serebrovasküler hastalık, metabolik sendrom) optimize edilmemiş OSA hastası günübirlik cerrahi için uygun değildir; tanı ve tedaviden yarar görebilir. [[K7 s. 1763]]'
    },
    hipov: {
      ad: 'Hipoventilasyon / PHT',
      yol: 'SASM ek değerlendirme ölçütleri',
      kosul: ['Hipoventilasyon, ağır PHT veya', 'açıklanamayan istirahat hipoksemisi'],
      karar: ['Ek kardiyopulmoner', 'değerlendirme gerekir'],
      kararAlt: ['Preoperatif optimizasyon için erteleme düşün'],
      renk: 'crit',
      metin: 'SASM kılavuzuna göre yalnız OSA şüphesi nedeniyle PSG için cerrahi geciktirilmez; ancak hipoventilasyon sendromu, ağır pulmoner hipertansiyon veya başka neden olmadan istirahat hipoksemisi varsa preoperatif kardiyopulmoner optimizasyon için ek değerlendirme düşünülmelidir. [[K7 s. 1761–1762]]'
    }
  };
  function stopbangCiz(S, t, p) {
    const dar = S.dar, W = S.w, sn = SAMBA_SEN[p.d];
    const sbRenk = p.sb >= 5 ? 'crit' : p.sb >= 3 ? 'warn' : 'ok';
    const sbYazi = p.sb >= 5 ? '5–8: Orta–ağır OSA olasılığı yüksek' : p.sb >= 3 ? '≥3: Yüksek OSA riski' : '<3: Düşük OSA riski';
    let s = '';
    if (dar) {
      s += S.kutu(12, 10, W - 24, 200, { dolgu: 'paper', renk: 'line' });
      s += S.t(24, 30, 'STOP-Bang taraması: ' + p.sb + ' / 8 pozitif', { c: 'b' });
      SB_KOD.forEach(([k, , kisa], i) => {
        const on = i < p.sb;
        const bx = 22 + (i % 2) * 170, by = 40 + Math.floor(i / 2) * 30;
        s += S.kutu(bx, by, 162, 24, { r: 6, dolgu: on ? sbRenk + '-soft' : 'chip', renk: on ? sbRenk : 'line', w: on ? 1.8 : 1 });
        s += S.t(bx + 8, by + 17, k + ' · ' + kisa, { c: on ? 'b k' : 'k m' });
      });
      s += S.rozet(W / 2, 186, p.sb >= 5 ? '5–8: Orta–ağır OSA olasılığı' : sbYazi, { dolgu: sbRenk + '-soft', renk: sbRenk, w: 300 });
      const ry = 222;
      s += S.kutu(12, ry, W - 24, 268, { dolgu: 'clin-soft', renk: 'clin' });
      s += S.t(24, ry + 22, 'SAMBA / SASM karar ağacı', { c: 'b' });
      s += S.kutu(24, ry + 34, W - 48, 36, { yazi: sn.yol, dolgu: 'paper', renk: 'basic' });
      s += S.ok([[W / 2, ry + 70], [W / 2, ry + 90]], { renk: 'accent' });
      s += S.kutu(24, ry + 92, W - 48, 60, { yazi: sn.kosul, dolgu: 'paper', renk: 'line' });
      s += S.ok([[W / 2, ry + 152], [W / 2, ry + 172]], { renk: sn.renk });
      s += S.kutu(24, ry + 174, W - 48, 78, { yazi: sn.karar.concat(sn.kararAlt), dolgu: sn.renk + '-soft', renk: sn.renk, w: 2.2, lh: 17 });
    } else {
      s += S.kutu(12, 12, 276, 326, { dolgu: 'paper', renk: 'line' });
      s += S.t(24, 34, 'STOP-Bang: ' + p.sb + ' / 8 pozitif', { c: 'b' });
      SB_KOD.forEach(([k, ad], i) => {
        const on = i < p.sb;
        const by = 48 + i * 31;
        s += S.kutu(22, by, 256, 26, { r: 6, dolgu: on ? sbRenk + '-soft' : 'chip', renk: on ? sbRenk : 'line', w: on ? 1.8 : 1 });
        s += S.t(32, by + 18, k + ' — ' + ad, { c: on ? 'b k' : 'k m' });
      });
      s += S.rozet(150, 316, sbYazi, { dolgu: sbRenk + '-soft', renk: sbRenk, w: 256 });
      s += S.kutu(302, 12, 326, 326, { dolgu: 'clin-soft', renk: 'clin' });
      s += S.t(316, 34, 'SAMBA / SASM karar ağacı', { c: 'b' });
      s += S.kutu(316, 50, 298, 44, { yazi: sn.yol, dolgu: 'paper', renk: 'basic' });
      s += S.ok([[465, 94], [465, 118]], { renk: 'accent' });
      s += S.kutu(316, 120, 298, 72, { yazi: sn.kosul, dolgu: 'paper', renk: 'line' });
      s += S.ok([[465, 192], [465, 218]], { renk: sn.renk });
      s += S.kutu(316, 220, 298, 96, { yazi: sn.karar.concat(sn.kararAlt), dolgu: sn.renk + '-soft', renk: sn.renk, w: 2.2, lh: 18 });
    }
    return s;
  }
  VIZ.kl21a_stopbang = (el) => SEKIL.sahne(el, {
    baslik: 'STOP-Bang taraması ve SAMBA OSA karar ağacı', vb: [640, 350], vbDar: [380, 502],
    secenek: { id: 'd', ad: 'Klinik senaryo', liste: Object.keys(SAMBA_SEN).map((d) => ({ d, ad: SAMBA_SEN[d].ad })) },
    param: [{ id: 'sb', ad: 'STOP-Bang pozitif yanıt sayısı', min: 0, max: 8, adim: 1, deger: 2, birim: 'puan' }],
    ciz: stopbangCiz,
    metin: (p) => {
      const tier = p.sb >= 5 ? '5–8 pozitif yanıt orta–ağır OSA olasılığının yüksek olduğunu gösterir. [[K7 s. 1761]]' : p.sb >= 3 ? '3 veya daha fazla pozitif yanıt yüksek OSA riski gösterir. [[K7 s. 1761]]' : '3’ten az pozitif yanıt düşük OSA riski gösterir. [[K7 s. 1761]]';
      return tier + ' ' + SAMBA_SEN[p.d].metin;
    }
  });

  /* ---------- 3) CIED, kardiyak ilaçlar, glukoz ve MH ---------- */
  const CIED = {
    stent: {
      ad: 'Stent / ilaçlar',
      b1: ['Antitrombosit (stent)', 'Hasta, kardiyolog ve cerrah görüşmeden kesilmez; cerrahi gereklilik ve kesme riski tartılır.'],
      b2: ['β-blokerler', 'Perioperatif dönemde β-bloker tedavisine devam edilir.'],
      b3: ['ACEi ve ARB', 'İndüksiyonda geçici hipotansiyon yapabilir; devam/kesme tartışmalıdır, basınç gerektiğinde düzeltilir.'],
      r3: 'warn',
      metin: 'Stentli hastalarda antitrombositler hasta, kardiyolog ve cerrah görüşülmeden kesilmez. β-blokerler sürdürülür; ACEi ve ARB’lerin devamı ya da kesilmesi tartışmalıdır. [[K7 s. 1764]]'
    },
    icd: {
      ad: 'ICD + elektrocerrahi',
      b1: ['Preop / monitörizasyon', 'Elektrocerrahiyle elektromanyetik girişim (EMI) olasıysa antitaşikardi işlevleri askıya alınır.'],
      b2: ['İntraop elektrocerrahi', 'Olanaklıysa bipolar tercih edilir; monopolar pedi akımı cihaz ve kablolardan uzak tutacak biçimde konur.'],
      b3: ['Zorunlu güvenlik', 'Antitaşikardi askıdayken hasta monitörize kalır ve harici defibrilatör HER ZAMAN hazır bulundurulur.'],
      r3: 'crit',
      metin: '2020 ASA kılavuzuna göre EMI olasılığında ICD antitaşikardi işlevleri monitörize ortamda askıya alınır ve harici defibrilatör her zaman hazır bulundurulur. [[K7 s. 1764–1765]]'
    },
    pacer: {
      ad: 'Pil bağımlı + monopolar',
      b1: ['Umbilikus üstü monopolar', 'Kalp piline bağımlı hastada umbilikus üstü monopolar elektrocerrahide kalp pili asenkron moda ayarlanır.'],
      b2: ['Akım yolu', 'Mümkünse bipolar kullanılır; monopolar ise dağıtıcı ped, akım cihaz/kablo yakınından geçmeyecek biçimde konur.'],
      b3: ['İzlem', 'İşlem süresince monitörizasyon sürdürülür ve gerekirse postoperatif cihaz sorgulaması planlanır.'],
      r3: 'warn',
      metin: 'Umbilikus üzerinde monopolar elektrocerrahi planlanan kalp piline bağımlı hastalarda kalp pili asenkron moda alınmalı, mümkünse bipolar tercih edilmelidir. [[K7 s. 1765]]'
    },
    sorgu: {
      ad: 'Postop CIED sorgusu',
      b1: ['Acil / devre dışı şüphesi', 'Değerlendirme olmadan acil cerrahi yapılmışsa veya antitaşikardi işlevinin devre dışı kaldığından kuşkulanılıyorsa.'],
      b2: ['Antitaşikardi tedavisi', 'Perioperatif dönemde antitaşikardi tedavisi uygulandığı gözlenmişse veya bundan kuşkulanılıyorsa.'],
      b3: ['İşlev bozukluğu kaygısı', 'CIED yakınında önemli EMI, jeneratör/kablo yakınında invaziv işlem veya büyük sıvı kaymaları olmuşsa sorgulanır.'],
      r3: 'crit',
      metin: 'ASA, değerlendirilmemiş acil cerrahi, devre dışı veya uygulanmış antitaşikardi şüphesi ve yakın EMI, yakın invaziv işlem ya da büyük sıvı kaymasında postoperatif CIED sorgusu önerir. [[K7 s. 1765]]'
    },
    dm_mh: {
      ad: 'Glukoz ve MH',
      b1: ['Glukoz kontrolü (SAMBA)', 'Günübirlikte güçlü öneri için kanıt yetersizdir; yatan hastaya paralel intraoperatif hedef <180 mg/dL’dir.'],
      b2: ['Malign hipertermi (MH)', 'MH öyküsü olan hastalara tetikleyici olmayan anestezikler güvenle verilir ve günübirlik taburcu edilebilir.'],
      b3: ['Dantrolen kuralı', 'MH öykülü hastalarda profilaktik dantrolen uygulanmaz; ancak acil tedavi için dantrolen hazır bulunmalıdır.'],
      r3: 'ok',
      metin: 'Günübirlikte intraoperatif kan glukozu hedefi <180 mg/dL’dir. Malign hipertermi öyküsü olanlara tetikleyici olmayan anestezikle günübirlik cerrahi güvenlidir; profilaktik dantrolen verilmez. [[K7 s. 1765]][[K7 s. 1771]]'
    }
  };
  function ciedCiz(S, t, p) {
    const W = S.w, dar = S.dar, c = CIED[p.c];
    const items = [
      [c.b1[0], c.b1[1], 'basic'],
      [c.b2[0], c.b2[1], 'clin'],
      [c.b3[0], c.b3[1], c.r3]
    ];
    let s = '';
    items.forEach(([bas, acik, rnk], i) => {
      if (dar) {
        const sat = sar(acik, 33);
        const y = 12 + i * 136;
        s += kart(S, 12, y, W - 24, 124, (i + 1) + '. ' + bas, sat, { dolgu: rnk + '-soft', renk: rnk });
      } else {
        const sat = sar(acik, 44);
        const y = 14 + i * 94, h = 82;
        s += S.kutu(12, y, 184, h, { yazi: sar(bas, 19), dolgu: rnk + '-soft', renk: rnk, lh: 17 });
        s += S.ok([[196, y + h / 2], [216, y + h / 2]], { renk: rnk });
        s += S.kutu(218, y, 410, h, { dolgu: 'paper', renk: 'line' });
        sat.forEach((l, k) => { s += S.t(232, y + (sat.length === 1 ? 46 : sat.length === 2 ? 34 : 26) + k * 19, l); });
      }
    });
    return s;
  }
  VIZ.kl21a_cied = (el) => SEKIL.sahne(el, {
    baslik: 'Kardiyak cihazlar, ilaçlar, glukoz ve malign hipertermi', vb: [640, 300], vbDar: [380, 424],
    secenek: { id: 'c', ad: 'Durum seçin', liste: Object.keys(CIED).map((d) => ({ d, ad: CIED[d].ad })) },
    ciz: ciedCiz,
    metin: (p) => CIED[p.c].metin
  });

  /* ---------- 4) İntraoperatif teknik ve ameliyathane güvenliği ---------- */
  const TEK = {
    sevo: {
      ad: 'Sevofluran',
      hiz: ['Hızlı uyanma', 'ok', 'TIVA’ya kıyasla uyanmayı hızlandırabilir'],
      ponv: ['PONV riski', 'warn', 'Ek profilaktik ilaç verilmezse PONV daha yüksek'],
      analj: ['Analjezi ve çıkış', 'basic', 'Multimodal analjezi ve antiemetikle dengelenir'],
      uyari: 'Tromboembolizm riski artmış hastalarda pnömatik kompresyon ve farmakolojik profilaksi uygulanır.',
      uRenk: 'clin',
      metin: 'Sevofluran TIVA’ya kıyasla uyanmayı hızlandırabilir, ancak ek profilaktik ilaç uygulanmazsa PONV olasılığı daha yüksek olabilir. Riskli hastalarda tromboembolizm profilaksisi unutulmamalıdır. [[K7 s. 1766]]'
    },
    tiva: {
      ad: 'TIVA / propofol',
      hiz: ['Uyanma profili', 'basic', 'Sevofluran uyanmada daha hızlı olabilir'],
      ponv: ['Düşük PONV eğilimi', 'ok', 'Profilaksisiz sevoflurana göre PONV daha düşük olabilir'],
      analj: ['OSA uyarısı', 'warn', 'İşlemsel sedasyonda propofol OSA’da hipoksi riskini artırabilir'],
      uyari: 'Multimodal analjezi (lokal anestezik, asetaminofen, NSAİİ) opioid ve PONV yükünü azaltır.',
      uRenk: 'clin',
      metin: 'Ek profilaktik ilaç verilmeyen sevoflurana kıyasla TIVA’da PONV olasılığı daha düşük olabilir; ancak OSA hastalarında işlemsel sedasyon için propofol kullanımı hipoksi riskini artırabilir. [[K7 s. 1764]][[K7 s. 1766]]'
    },
    rejyonal: {
      ad: 'Rejyonal anestezi',
      hiz: ['Taburculuk hızı', 'ok', 'Genel anesteziye göre taburculuğu hızlandırır'],
      ponv: ['PONV ve opioid', 'ok', 'PONV insidansını ve opioid gereksinimini azaltır'],
      analj: ['Ağrı kontrolü', 'ok', 'Multimodal analjezinin temel bileşenidir'],
      uyari: 'Ofis/ASC ortamında lokal anestezik sistemik toksisitesi (LAST) için İV lipid emülsiyonu hazır olmalıdır.',
      uRenk: 'ok',
      metin: 'Çok sayıda çalışma günübirlik hastalarda rejyonal anestezinin PONV’yi ve opioid gereksinimini azaltarak genel anesteziye kıyasla taburculuğu hızlandırdığını göstermiştir. [[K7 s. 1766–1767]][[K7 s. 1771]]'
    },
    n2o: {
      ad: 'N₂O + antiemetik',
      hiz: ['Multimodal analjezi', 'basic', 'Lokal anestezik, asetaminofen, NSAİİ opioidi azaltır'],
      ponv: ['PONV etkisi', 'warn', 'N₂O PONV’yi artırır; profilaktik antiemetik bunu aşar'],
      analj: ['Kombine profilaksi', 'basic', 'Yüksek riskte ondansetron + deksametazon kombinasyonu'],
      uyari: 'N₂O’nun PONV artırıcı etkisi profilaktik bir antiemetik ajan eklenerek aşılabilir.',
      uRenk: 'warn',
      metin: 'Nitröz oksit PONV olasılığını artırır, ancak profilaktik bir antiemetik ajan eklenerek bu etki aşılabilir. [[K7 s. 1766–1767]]'
    },
    mac: {
      ad: 'MAC (baş–boyun)',
      hiz: ['Ameliyathane yangını', 'crit', 'Ek O₂ koterle tutuşan O₂-zengin ortam yaratır'],
      ponv: ['Oksijen sınırı', 'warn', 'Nazal kanül / maskeyle en düşük O₂ (mümkünse sıfır)'],
      analj: ['Örtü düzeni', 'crit', 'Örtülerin hasta başı çevresinde çadırlaşması önlenmelidir'],
      uyari: 'Baş–boyun MAC’ta yüksek O₂, koter ve örtü çadırlaşması birleşince yangın tehlikesi doğar!',
      uRenk: 'crit',
      metin: 'Monitörize anestezi bakımında (MAC), özellikle baş–boyun cerrahisinde ek oksijen koterle tutuşabilen oksijenden zengin bir ortam yaratır; mümkün olan en az ek O₂ verilmeli ve örtülerin baş çevresinde çadırlaşması önlenmelidir. [[K7 s. 1766]]'
    }
  };
  function teknikCiz(S, t, p) {
    const W = S.w, dar = S.dar, tk = TEK[p.t];
    const satirlar = [tk.hiz, tk.ponv, tk.analj];
    let s = '';
    satirlar.forEach(([bas, rnk, acik], i) => {
      if (dar) {
        const sat = sar(acik, 33);
        const y = 12 + i * 96;
        s += kart(S, 12, y, W - 24, 86, bas, sat, { dolgu: rnk + '-soft', renk: rnk });
      } else {
        const sat = sar(acik, 46);
        const y = 14 + i * 66;
        s += S.kutu(12, y, 178, 56, { yazi: bas, dolgu: rnk + '-soft', renk: rnk });
        s += S.kutu(202, y, 426, 56, { dolgu: 'paper', renk: 'line' });
        sat.forEach((l, k) => { s += S.t(216, y + (sat.length === 1 ? 33 : 24 + k * 18), l); });
      }
    });
    const uy = dar ? 302 : 216, uh = dar ? 114 : 84;
    const uSat = sar(tk.uyari, dar ? 33 : 66);
    s += kart(S, 12, uy, W - 24, uh, 'Güvenlik ve profilaksi notu', uSat, { dolgu: tk.uRenk + '-soft', renk: tk.uRenk, w: 2 });
    return s;
  }
  VIZ.kl21a_teknik = (el) => SEKIL.sahne(el, {
    baslik: 'İntraoperatif teknik seçimi ve güvenlik', vb: [640, 314], vbDar: [380, 428],
    secenek: { id: 't', ad: 'Anestezi yaklaşımı', liste: Object.keys(TEK).map((d) => ({ d, ad: TEK[d].ad })) },
    ciz: teknikCiz,
    metin: (p) => TEK[p.t].metin
  });

  /* ---------- 5) Derlenme evreleri ve Modifiye Aldrete ---------- */
  const DER_AD = ['Erken derlenme', 'PONV ve ağrı', 'Modifiye Aldrete', 'Ara ve geç evre'];
  const DER_METIN = [
    'Erken derlenme uyanma ve yaşamsal reflekslerin geri dönmesidir; preoperatif hazırlanan standardize ağrı ve PONV planı derlenmeyi ve taburculuğu hızlandırır. [[K7 s. 1766–1767]]',
    'Yüksek PONV riskinde kombinasyon profilaksisi (örneğin ondansetron + deksametazon) monoterapiden etkilidir; ağrı yönetiminde rejyonal, asetaminofen, NSAİİ ve gerektiğinde gabapentinoidlerle opioid yükü azaltılır. [[K7 s. 1767]]',
    'Modifiye Aldrete puanlama sistemi aktivite, solunum, dolaşım, bilinç ve oksijen satürasyonunu (her biri 0–2 puan, toplam en yüksek 10) değerlendirir; PACU çıkışı için ≥9 puan gerekir. [[K7 s. 1767–1768]]',
    'Ara derlenme hemen gerçekleşen klinik derlenme ve eve gitmeye hazır olmadır; geç derlenme ise tam psikolojik derlenmeyi ifade eder. [[K7 s. 1767]]'
  ];
  function derOrtak(S, ak) {
    const dar = S.dar;
    let s = '';
    DER_AD.forEach((ad, k) => {
      const on = k === ak;
      const bw = dar ? 174 : 145, bh = 38;
      const bx = dar ? 12 + (k % 2) * 182 : 10 + k * 158;
      const by = dar ? 10 + Math.floor(k / 2) * 46 : 12;
      s += S.kutu(bx, by, bw, bh, { yazi: ad, dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2.4 : 1.4 });
      if (!dar && k < 3) s += S.ok([[bx + bw + 1, by + 19], [bx + bw + 12, by + 19]], { renk: 'muted' });
    });
    return s;
  }
  function derDetay(S, i) {
    const W = S.w, dar = S.dar, y0 = dar ? 114 : 72;
    if (i === 0) {
      return kart(S, 12, y0, W - 24, dar ? 148 : 130, 'Evre 1 · Erken derlenme (Tablo 44–5)', [
        'Uyanma ve yaşamsal reflekslerin geri dönmesi',
        'Preoperatif standardize ağrı ve PONV planı',
        'Amaç: güvenli derlenme ve taburculuk hazırlığı'
      ], { dolgu: 'basic-soft', renk: 'basic' });
    }
    if (i === 1) {
      if (dar) {
        return kart(S, 12, y0, W - 24, 122, 'Multimodal PONV profilaksisi', ['Yüksek riskte kombinasyon:', 'ondansetron + deksametazon', 'Opioid azaltma PONV’yi düşürür'], { dolgu: 'warn-soft', renk: 'warn' })
          + kart(S, 12, y0 + 134, W - 24, 134, 'Multimodal ağrı yönetimi', ['Rejyonal + oral/rektal/İV', 'asetaminofen veya NSAİİ', 'Gabapentinoidler yararlı olabilir'], { dolgu: 'ok-soft', renk: 'ok' });
      }
      return kart(S, 12, y0, 302, 160, 'Multimodal PONV profilaksisi', ['Yüksek riskte kombinasyon:', 'ondansetron + deksametazon', 'Monoterapiden daha etkilidir', 'Opioid azaltma PONV’yi düşürür'], { dolgu: 'warn-soft', renk: 'warn' })
        + kart(S, 326, y0, 302, 160, 'Multimodal ağrı yönetimi', ['Rejyonal teknikler + en az opioid', 'Oral, rektal veya İV asetaminofen', 've/veya NSAİİ kombinasyonu', 'Gabapentin / pregabalin eklenebilir'], { dolgu: 'ok-soft', renk: 'ok' });
    }
    if (i === 2) {
      const maddeler = dar ? [
        'Aktivite: 4 ekst. (2) · 2 ekst. (1) · yok (0)',
        'Solunum: derin/öksürük (2) · yüzeyel (1)',
        'Dolaşım: ±20 (2) · ±20–50 (1) · >±50 mmHg (0)',
        'Bilinç: uyanık (2) · sesle (1) · yanıtsız (0)',
        'SpO₂: >%92 oda (2) · >%90 O₂ (1) · <%90 (0)',
        'PACU çıkışı: ≥9 puan gerekir'
      ] : [
        'Aktivite: 4 ekstremite (2) · 2 ekstremite (1) · yok (0)',
        'Solunum: derin soluk/öksürük (2) · yüzeyel (1) · apne (0)',
        'Dolaşım: ±20 mmHg (2) · ±20–50 (1) · >±50 mmHg (0)',
        'Bilinç: tamamen uyanık (2) · sesle (1) · yanıt yok (0)',
        'O₂ sat.: oda havası >%92 (2) · O₂ ile >%90 (1) · <%90 (0)',
        'PACU çıkışı: en yüksek 10, ≥9 puan gerekir'
      ];
      return kart(S, 12, y0, W - 24, dar ? 226 : 190, 'Modifiye Aldrete (PACU çıkışı)', maddeler, { dolgu: 'clin-soft', renk: 'clin' });
    }
    if (dar) {
      return kart(S, 12, y0, W - 24, 118, 'Ara derlenme', ['Hemen gerçekleşen klinik derlenme', 'Eve gitmeye hazır olma (PADS / Korttila)'], { dolgu: 'ok-soft', renk: 'ok' })
        + kart(S, 12, y0 + 130, W - 24, 118, 'Geç derlenme', ['Tam derlenme', 'Psikolojik derlenme'], { dolgu: 'paper', renk: 'line' });
    }
    return kart(S, 12, y0, 302, 144, 'Ara derlenme (Tablo 44–5)', ['Hemen gerçekleşen klinik derlenme', 'Eve gitmeye hazır olma aşaması', 'PADS ve Korttila ile değerlendirilir'], { dolgu: 'ok-soft', renk: 'ok' })
      + kart(S, 326, y0, 302, 144, 'Geç derlenme (Tablo 44–5)', ['Tam derlenme', 'Psikolojik derlenmenin tamamlanması'], { dolgu: 'paper', renk: 'line' });
  }
  VIZ.kl21a_derlenme = (el) => SEKIL.adim(el, {
    baslik: 'Derlenme evreleri ve Modifiye Aldrete', vb: [640, 290], vbDar: [380, 404], oto: false,
    ortak: (S, i) => derOrtak(S, i),
    adimlar: DER_AD.map((ad, i) => ({ ad, metin: DER_METIN[i], ciz: (S) => derDetay(S, i) }))
  });

  /* ---------- 6) Etkileşimli PADSS hesaplayıcısı ---------- */
  const PADS_ET = [
    ['v', 'Yaşamsal bulgu', ['>%40 sapma', '%20–40 sapma', '≤%20 sapma']],
    ['a', 'Aktivite', ['Yürüyemiyor', 'Yardım gerekli', 'Dengeli yürüyüş']],
    ['n', 'Bulantı / kusma', ['Şiddetli / sürüyor', 'Orta (İM ilaç)', 'Minimal (PO)']],
    ['p', 'Ağrı kabulü', ['', 'Hayır (kabul dışı)', 'Evet (PO kontrol)']],
    ['k', 'Cerrahi kanama', ['Şiddetli (>3 pans.)', 'Orta (≤2 pans.)', 'Minimal (yok)']]
  ];
  function padssCiz(S, t, p) {
    const W = S.w, dar = S.dar;
    const skor = p.v + p.a + p.n + p.p + p.k;
    const hazir = skor >= 9 && p.r === 'var';
    const refEksik = skor >= 9 && p.r === 'yok';
    const dRenk = hazir ? 'ok' : refEksik ? 'warn' : 'crit';
    const dYazi = hazir
      ? (dar ? ['Taburculuğa uygun (PADS ≥ 9)', 'Yazılı talimat ve refakatçi ile taburcu'] : ['Taburculuğa uygun', '(PADS ≥ 9)', 'Yazılı talimat ve refakatçi ile'])
      : refEksik
        ? (dar ? ['PADS ≥ 9 ancak refakatçi yok', 'Sorumlu erişkin eşlik etmeden çıkamaz'] : ['PADS ≥ 9: refakatçi yok', 'Sorumlu erişkin olmadan', 'taburcu edilmez'])
        : (dar ? ['Taburculuğa hazır değil (PADS < 9)', 'Yetersiz ağrı ve PONV en sık yatış nedenidir'] : ['Henüz hazır değil', '(PADS < 9)', 'Yetersiz ağrı ve PONV', 'en sık yatış nedenidir']);
    let s = '';
    PADS_ET.forEach(([id, ad, lab], i) => {
      const val = p[id], rnk = val === 2 ? 'ok' : val === 1 ? 'warn' : 'crit';
      const y = 12 + i * (dar ? 40 : 48), bw = dar ? W - 24 : 374, bh = dar ? 34 : 40;
      s += S.kutu(12, y, bw, bh, { dolgu: rnk + '-soft', renk: rnk, w: 1.5 });
      s += S.t(22, y + (dar ? 22 : 25), ad + ': ' + lab[val], { c: dar ? 'k' : '' });
      s += S.rozet(12 + bw - 26, y + bh / 2, val + ' p', { dolgu: 'paper', renk: rnk, w: 42 });
    });
    if (dar) {
      const sy = 218;
      s += S.kutu(12, sy, W - 24, 52, { yazi: 'Toplam PADS: ' + skor + ' / 10 (Eşik ≥ 9)', dolgu: 'clin-soft', renk: 'clin', w: 2 });
      s += S.kutu(12, sy + 62, W - 24, 72, { yazi: dYazi, dolgu: dRenk + '-soft', renk: dRenk, w: 2.2 });
    } else {
      s += S.kutu(400, 12, 228, 100, { dolgu: 'clin-soft', renk: 'clin', w: 2 });
      s += S.t(514, 42, 'Toplam PADS puanı', { a: 'middle', c: 'b' });
      s += S.t(514, 78, skor + ' / 10', { a: 'middle', c: 'b a' });
      s += S.t(514, 100, 'Taburculuk eşiği ≥ 9', { a: 'middle', c: 'k m' });
      s += S.kutu(400, 124, 228, 124, { yazi: dYazi, dolgu: dRenk + '-soft', renk: dRenk, w: 2.2, lh: 18 });
    }
    return s;
  }
  VIZ.kl21a_padss = (el) => SEKIL.sahne(el, {
    baslik: 'Etkileşimli PADSS hesaplayıcısı', vb: [640, 268], vbDar: [380, 366],
    secenek: { id: 'r', ad: 'Sorumlu erişkin refakatçi', liste: [{ d: 'var', ad: 'Refakatçi var' }, { d: 'yok', ad: 'Refakatçi yok' }] },
    param: [
      { id: 'v', ad: 'Yaşamsal bulgular', min: 0, max: 2, adim: 1, deger: 2, birim: 'puan' },
      { id: 'a', ad: 'Aktivite düzeyi', min: 0, max: 2, adim: 1, deger: 2, birim: 'puan' },
      { id: 'n', ad: 'Bulantı ve kusma', min: 0, max: 2, adim: 1, deger: 2, birim: 'puan' },
      { id: 'p', ad: 'Ağrı kabulü (1 Hayır, 2 Evet)', min: 1, max: 2, adim: 1, deger: 2, birim: 'puan' },
      { id: 'k', ad: 'Cerrahi kanama', min: 0, max: 2, adim: 1, deger: 2, birim: 'puan' }
    ],
    ciz: padssCiz,
    metin: (p) => {
      const skor = p.v + p.a + p.n + p.p + p.k;
      if (skor >= 9 && p.r === 'var') return `Toplam PADS ${skor}/10 (≥9) ve sorumlu erişkin refakatçi var: hasta yazılı talimatlar, reçeteler ve iletişim bilgisiyle eve taburculuğa uygundur. [[K7 s. 1769–1771]]`;
      if (skor >= 9) return `Toplam PADS ${skor}/10 (≥9) ancak sorumlu, hastanın bakımını üstlenen yetişkin bir refakatçi eşlik edip evde kalmadan taburculuk yapılmaz. [[K7 s. 1769]][[K7 s. 1771]]`;
      return `Toplam PADS ${skor}/10 (<9): hasta henüz eve taburculuğa hazır değildir. Yeterince kontrol edilemeyen ağrı ve PONV, günübirlik merkezlerden plansız hastaneye yatışın en sık iki nedenidir. [[K7 s. 1770–1771]]`;
    }
  });
})();
