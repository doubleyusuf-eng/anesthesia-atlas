(function () {
  'use strict';
  const VIZ = window.VIZ;

  function kutuBlok(S, x, y, w, baslik, satirlar, o = {}) {
    const lh = o.lh || 19;
    const h = 36 + lh * satirlar.length;
    let s = S.kutu(x, y, w, h, { dolgu: o.dolgu || 'paper', renk: o.renk || 'line', r: 10, w: o.w || 1.6 });
    s += S.t(x + 12, y + 22, baslik, { c: S.dar ? 'b k' : 'b', renk: o.baslikRenk || 'ink' });
    satirlar.forEach((l, j) => {
      s += S.t(x + 12, y + 45 + lh * j, l, { c: o.yc || 'k', renk: o.yaziRenk || 'ink' });
    });
    return { s, h };
  }

  /* ---------- 1) Depresyon ve antidepresan sınıfları ---------- */
  const DEP = {
    ssri: {
      ad: 'SSRI (ve SNRI/NDRI)',
      solBas: 'Seçici geri alım blokajı',
      sol: ['Fluoksetin · sertralin · paroksetin', 'Yan etki: baş ağrısı,', 'ajitasyon ve uykusuzluk'],
      sagBas: 'Kardiyak ve muskarinik etki',
      sag: ['Antikolinerjik etki yok/çok az', 'Kalp iletisini genelde etkilemez', 'SNRI ve NDRI diğer ajanlardır'],
      alt: ['Elektif hastaların şaşırtıcı ölçüde', 'büyük bir kısmı kullanır'],
      renk: 'basic', dolgu: 'basic-soft',
      metin: 'Fluoksetin, sertralin ve paroksetin gibi SSRI’ların antikolinerjik etkisi çok azdır ya da yoktur ve kalp iletisini genellikle etkilemezler; başlıca yan etkileri baş ağrısı, ajitasyon ve uykusuzluktur. [[K7 s. 1165]]'
    },
    tca: {
      ad: 'TCA (trisiklikler)',
      solBas: 'Katekolamin / 5-HT blokajı',
      sol: ['Az sedasyon: desipramin, nortriptilin', 'Çok sedasyon: amitriptilin, imipramin,', 'doksepin, trimipramin, amoksapin', 'OKB için: klomipramin'],
      sagBas: 'Antikolinerjik ve EKG etkileri',
      sag: ['Ağız kuruluğu · bulanık görme · ret.', 'Mide boşalması uzar · en çok: amitriptilin', 'Taşikardi · T düz/ters · PR/QRS/QT↑', 'En az kardiyak etki: doksepin'],
      alt: ['Dolaylı vazopresör ve sempatik', 'uyarıya abartılı yanıt!'],
      renk: 'warn', dolgu: 'warn-soft',
      metin: 'TCA’lar katekolamin ve/veya serotonin geri alımını bloke eder; amitriptilinin antikolinerjik etkisi en belirgin, doksepinin kardiyak etkileri en azdır. [[K7 s. 1165]] Kronik kullanımda kardiyak katekolaminler tükenebilir. [[K7 s. 1166]]'
    },
    kantaron: {
      ad: 'Sarı kantaron (OTC)',
      solBas: 'Reçetesiz bitkisel kullanım',
      sol: ['Karaciğer enzimlerini indükler', 'Diğer ilaç düzeyini düşürür', 'Ciddi komplikasyonlar yapabilir'],
      sagBas: 'Tarama ve etkileşim',
      sag: ['Tüm OTC ürünler sorgulanmalı', 'Serotonerjik ilaçlarla birlikte', 'serotonin sendromu riski artar'],
      alt: ['Preoperatif tüm reçetesiz', 'ürünler gözden geçirilmeli'],
      renk: 'crit', dolgu: 'crit-soft',
      metin: 'Sarı kantaron karaciğer enzimlerini indükleyerek eşzamanlı ilaçların kan düzeyini düşürebilir ve serotonin sendromu riskini artırabilir; tüm reçetesiz ürünler preoperatif sorgulanmalıdır. [[K7 s. 1166–1167]]'
    },
    periop: {
      ad: 'Perioperatif yönetim',
      solBas: 'İlaç devamı ve gereksinim',
      sol: ['Antidepresan genelde sürdürülür', 'Beyin katekolamini ↑ → anestezik', 'gereksinimi artabilir'],
      sagBas: 'Hipotansiyon ve deliryum',
      sag: ['Küçük doz doğrudan vazopresör', 'Dolaylı vazopresörden kaçın', 'Atropin/skopolamin → deliryum,', 'sedasyon, idrar retansiyonu ↑'],
      alt: ['TCA hipotansiyonunda küçük doz', 'doğrudan vazopresör seçilir'],
      renk: 'clin', dolgu: 'clin-soft',
      metin: 'Antidepresanlar genellikle sürdürülür; hipotansiyonda dolaylı ajan yerine küçük doz doğrudan etkili vazopresör seçilir ve merkezi antikolinerjiklerin postoperatif deliryumu artırabileceği gözetilir. [[K7 s. 1166]]'
    }
  };
  VIZ.kl09c_depresyon = (el) => SEKIL.sahne(el, {
    baslik: 'Depresyon tedavileri ve perioperatif kararlar',
    vb: [640, 265], vbDar: [360, 410],
    secenek: { id: 'k', ad: 'İlaç grubu', liste: Object.keys(DEP).map((d) => ({ d, ad: DEP[d].ad })) },
    ciz(S, t, p) {
      const d = DEP[p.k], W = S.w, pad = 12;
      if (S.dar) {
        const b1 = kutuBlok(S, pad, 8, W - 2 * pad, d.solBas, d.sol, { dolgu: d.dolgu, renk: d.renk });
        const y2 = 8 + b1.h + 14;
        const b2 = kutuBlok(S, pad, y2, W - 2 * pad, d.sagBas, d.sag, { dolgu: 'paper', renk: 'line' });
        const y3 = y2 + b2.h + 14;
        return b1.s + S.ok([[W / 2, 8 + b1.h + 1], [W / 2, y2 - 2]], { renk: d.renk }) + b2.s +
          S.kutu(pad, y3, W - 2 * pad, 54, { yazi: d.alt, dolgu: 'accent-soft', renk: 'accent', yc: 'b k', lh: 18 });
      }
      const cw = (W - 2 * pad - 24) / 2;
      const b1 = kutuBlok(S, pad, 12, cw, d.solBas, d.sol, { dolgu: d.dolgu, renk: d.renk });
      const b2 = kutuBlok(S, pad + cw + 24, 12, cw, d.sagBas, d.sag, { dolgu: 'paper', renk: 'line' });
      const altY = Math.max(b1.h, b2.h) + 32;
      return b1.s + S.ok([[pad + cw + 2, 74], [pad + cw + 22, 74]], { renk: d.renk }) + b2.s +
        S.kutu(pad, altY, W - 2 * pad, 48, { yazi: d.alt.join(' '), dolgu: 'accent-soft', renk: 'accent', yc: 'b' });
    },
    metin: (p) => DEP[p.k].metin
  });

  /* ---------- 2) MAO inhibitörleri ve serotonin sendromu ---------- */
  const MAOI_ADIM = [
    {
      ad: 'İzoenzimler',
      metin: 'MAO inhibitörleri doğal aminlerin oksidatif deaminasyonunu bloke eder; MAO-A serotonin, dopamin ve norepinefrin için, MAO-B dopamin ve feniletilamin için seçicidir. [[K7 s. 1166]]',
      ciz(S) {
        const W = S.w, p = 12;
        if (S.dar) {
          const b1 = kutuBlok(S, p, 10, W - 2 * p, 'MAO-A seçiciliği', ['Substrat: 5-HT, dopamin, NE', 'Geri dönüşümlü MAO-A var'], { dolgu: 'basic-soft', renk: 'basic' });
          const y2 = 10 + b1.h + 10;
          const b2 = kutuBlok(S, p, y2, W - 2 * p, 'MAO-B seçiciliği', ['Substrat: dopamin, feniletilamin', 'Seçici MAO-B: Parkinson tedavisi'], { dolgu: 'clin-soft', renk: 'clin' });
          const y3 = y2 + b2.h + 10;
          const b3 = kutuBlok(S, p, y3, W - 2 * p, 'Seçici olmayan (eski grup)', ['Fenelzin · izokarboksazid', 'Tranilsipromin (seyrek kullanılır)'], { dolgu: 'warn-soft', renk: 'warn' });
          return b1.s + b2.s + b3.s;
        }
        const cw = (W - 36) / 2;
        const b1 = kutuBlok(S, p, 12, cw, 'MAO-A (5-HT, DA, NE)', ['Geri dönüşümlü MAO-A ajanları', 'eski ilaçlardan ayrılır'], { dolgu: 'basic-soft', renk: 'basic' });
        const b2 = kutuBlok(S, p + cw + 12, 12, cw, 'MAO-B (DA, feniletilamin)', ['Seçici MAO-B inhibitörleri', 'Parkinson hastalığında yararlıdır'], { dolgu: 'clin-soft', renk: 'clin' });
        const b3 = kutuBlok(S, p, 114, W - 2 * p, 'Seçici olmayan: fenelzin · izokarboksazid · tranilsipromin', [
          'Yan etkiler: ortostatik hipotansiyon, ajitasyon, tremor, nöbetler,',
          'kas spazmları, idrar retansiyonu, parestezi ve sarılık'
        ], { dolgu: 'warn-soft', renk: 'warn' });
        return b1.s + b2.s + b3.s;
      }
    },
    {
      ad: 'Tiramin krizi',
      metin: 'En ciddi sonuç tiramin içeren yiyeceklerin (peynir, kırmızı şarap) alımını izleyen hipertansif krizdir; vazopresör gerekirse küçük doz doğrudan etkili ajan kullanılır. [[K7 s. 1166–1167]]',
      ciz(S) {
        const W = S.w, cx = W / 2;
        if (S.dar) {
          return S.kutu(16, 14, W - 32, 52, { yazi: ['Tiraminli gıda', '(peynir, kırmızı şarap)'], dolgu: 'warn-soft', renk: 'warn', lh: 18, yc: 'b k' }) +
            S.ok([[cx, 68], [cx, 94]], { renk: 'warn' }) +
            S.kutu(16, 96, W - 32, 52, { yazi: ['MAO blokajı altında', 'abartılı norepinefrin yanıtı'], dolgu: 'paper', renk: 'line', lh: 18, yc: 'b k' }) +
            S.ok([[cx, 150], [cx, 176]], { renk: 'crit' }) +
            S.kutu(16, 178, W - 32, 54, { yazi: ['Hipertansif kriz riski', 'Küçük doz doğrudan vazopresör'], dolgu: 'crit-soft', renk: 'crit', lh: 18, yc: 'b k' });
        }
        return S.kutu(18, 44, 174, 62, { yazi: ['Tiraminli gıda', '(peynir · kırmızı şarap)'], dolgu: 'warn-soft', renk: 'warn', lh: 17 }) +
          S.ok([[194, 75], [228, 75]], { renk: 'warn' }) +
          S.kutu(230, 44, 182, 62, { yazi: ['MAO blokajı +', 'abartılı sempatik yanıt'], dolgu: 'paper', renk: 'line', lh: 17 }) +
          S.ok([[414, 75], [448, 75]], { renk: 'crit' }) +
          S.kutu(450, 44, 172, 62, { yazi: ['Hipertansif kriz', '(en ciddi sonuç)'], dolgu: 'crit-soft', renk: 'crit', lh: 17 }) +
          S.kutu(18, 142, W - 36, 46, { yazi: 'Hipotansiyonda dolaylı ajan yerine küçük doz doğrudan vazopresör seçilir', dolgu: 'clin-soft', renk: 'clin' });
      }
    },
    {
      ad: 'Fenelzin ve opioid',
      metin: 'Fenelzin plazma kolinesteraz etkinliğini azaltarak süksinilkolini uzatabilir; MAOI alanlarda opioidlere seyrek ama ciddi tepkiler görüldüğünden meperidin kesinlikle verilmez. [[K7 s. 1167]]',
      ciz(S) {
        const W = S.w, p = 12;
        if (S.dar) {
          const b1 = kutuBlok(S, p, 14, W - 2 * p, 'Fenelzin → Süksinilkolin', ['Plazma kolinesteraz etkinliği ↓', 'Süksinilkolin süresi uzayabilir'], { dolgu: 'warn-soft', renk: 'warn' });
          const y2 = 14 + b1.h + 14;
          const b2 = kutuBlok(S, p, y2, W - 2 * p, 'Meperidin VERİLMEMELİ', ['Hipertermi · nöbet · koma riski', 'Opioidler dikkatle kullanılır'], { dolgu: 'crit-soft', renk: 'crit', baslikRenk: 'crit' });
          return b1.s + b2.s;
        }
        const cw = (W - 36) / 2;
        const b1 = kutuBlok(S, p, 34, cw, 'Fenelzin etkileşimi', ['Plazma kolinesteraz aktivitesi ↓', 'Süksinilkolin süresi uzayabilir'], { dolgu: 'warn-soft', renk: 'warn' });
        const b2 = kutuBlok(S, p + cw + 12, 34, cw, 'Meperidin KONTRENDİKE', ['Hipertermi · nöbet · koma', 'Tüm opioidler dikkatle verilir'], { dolgu: 'crit-soft', renk: 'crit', baslikRenk: 'crit' });
        return b1.s + b2.s + S.rozet(W / 2, 168, 'Küçük doz doğrudan vazopresör hazır', { dolgu: 'basic-soft', renk: 'basic' });
      }
    },
    {
      ad: 'Serotonin sendromu',
      metin: 'Sarı kantaron, MAOI veya meperidin gibi ilaçlarla serotonin sendromu riski artar; ajitasyon, hipertansiyon, hipertermi, tremor, asidoz ve otonom instabilite görülür, destek ve 5-HT antagonisti (siproheptadin) verilir. [[K7 s. 1167]]',
      ciz(S) {
        const W = S.w, p = 12;
        if (S.dar) {
          const b1 = kutuBlok(S, p, 10, W - 2 * p, 'Risk artıran ilaçlar', ['Sarı kantaron · MAOI · meperidin'], { dolgu: 'warn-soft', renk: 'warn' });
          const y2 = 10 + b1.h + 10;
          const b2 = kutuBlok(S, p, y2, W - 2 * p, 'Altı klinik bulgu', ['Ajitasyon · HT · hipertermi', 'Tremor · asidoz · otonom instab.'], { dolgu: 'crit-soft', renk: 'crit' });
          const y3 = y2 + b2.h + 10;
          const b3 = kutuBlok(S, p, y3, W - 2 * p, 'Tedavi', ['Destek bakım + 5-HT antagonisti', '(ör. siproheptadin)'], { dolgu: 'ok-soft', renk: 'ok' });
          return b1.s + b2.s + b3.s;
        }
        const cw = (W - 36) / 2;
        const b1 = kutuBlok(S, p, 16, cw, 'Risk artışı', ['Sarı kantaron · MAOI · meperidin', '(benzer etkili ilaçlar)'], { dolgu: 'warn-soft', renk: 'warn' });
        const b2 = kutuBlok(S, p + cw + 12, 16, cw, 'Klinik bulgular', ['Ajitasyon · hipertansiyon · hipertermi', 'Tremor · asidoz · otonom instabilite'], { dolgu: 'crit-soft', renk: 'crit' });
        return b1.s + b2.s + S.kutu(p, 134, W - 2 * p, 56, { yazi: ['Tedavi: destekleyici bakım +', '5-HT antagonisti (ör. siproheptadin)'], dolgu: 'ok-soft', renk: 'ok', lh: 18 });
      }
    }
  ];
  VIZ.kl09c_maoi = (el) => SEKIL.adim(el, {
    baslik: 'MAO inhibitörleri ve serotonin sendromu',
    vb: [640, 230], vbDar: [360, 290], oto: false,
    adimlar: MAOI_ADIM
  });

  /* ---------- 3) Bipolar bozukluk ve lityum ---------- */
  const LIT_ADIM = [
    {
      ad: '0,8–1,0 mEq/L',
      metin: 'Lityumun dar terapötik aralığı 0,8–1,0 mEq/L’dir; geri dönüşümlü T dalgası değişiklikleri, hafif lökositoz ve seyrek olarak hipotiroidizm veya vazopressine dirençli diabetes insipidus benzeri tablo görülebilir. [[K7 s. 1167]]',
      renk: 'ok', dolgu: 'ok-soft', bolge: 0,
      bas: 'Terapötik aralık: 0,8–1,0 mEq/L',
      satir: ['Geri dönüşümlü T dalgası değişikliği', 'Hafif lökositoz', 'Seyrek: hipotiroidizm / Dİ benzeri tablo']
    },
    {
      ad: 'Toksik düzey',
      metin: 'Toksik lityum kan konsantrasyonları konfüzyon, sedasyon, kas güçsüzlüğü, tremor ve peltek konuşmaya yol açar. [[K7 s. 1167]]',
      renk: 'warn', dolgu: 'warn-soft', bolge: 1,
      bas: 'Toksik kan konsantrasyonları',
      satir: ['Konfüzyon ve sedasyon', 'Kas güçsüzlüğü ve tremor', 'Peltek konuşma']
    },
    {
      ad: 'Çok yüksek düzey',
      metin: 'Daha da yüksek lityum düzeyleri QRS kompleksinin genişlemesi, atriyoventriküler blok, hipotansiyon ve nöbetlerle sonuçlanır. [[K7 s. 1167]]',
      renk: 'crit', dolgu: 'crit-soft', bolge: 2,
      bas: 'Daha yüksek düzeyler',
      satir: ['QRS genişlemesi · AV blok', 'Hipotansiyon', 'Nöbetler']
    },
    {
      ad: 'Sodyum ve ölçüm',
      metin: 'Kıvrım veya tiyazid diüretiklerine ikincil sodyum kaybı böbrekten atılımı azaltıp toksisiteyi tetikleyebilir; sıvı kısıtlaması ve aşırı diürezden kaçınılır, lityum dilüsyonlu kalp debisi ölçümü kontrendikedir. [[K7 s. 1168]]',
      renk: 'clin', dolgu: 'clin-soft', bolge: 1,
      bas: 'Perioperatif kontrol ve uyarılar',
      satir: ['Na⁺ kaybı (diüretik) → atılım ↓ → toksik', 'Sıvı kısıtlaması / aşırı diürezden kaçın', 'Lityum dilüsyonlu kalp debisi KONTRENDİKE']
    }
  ];
  VIZ.kl09c_lityum = (el) => SEKIL.adim(el, {
    baslik: 'Lityum düzeyi ve perioperatif güvenlik',
    vb: [640, 215], vbDar: [360, 240], oto: false,
    ortak(S, i) {
      const W = S.w, bw = (W - 44) / 3, y = 12, st = LIT_ADIM[i];
      const adlar = S.dar ? ['0,8–1,0', 'Toksik', 'Çok yüksek'] : ['0,8–1,0 mEq/L', 'Toksik', 'Çok yüksek'];
      const renkler = ['ok', 'warn', 'crit'];
      let s = '';
      adlar.forEach((ad, k) => {
        const on = st.bolge === k;
        s += S.kutu(16 + k * (bw + 6), y, bw, 36, { yazi: ad, dolgu: on ? renkler[k] + '-soft' : 'paper', renk: on ? renkler[k] : 'line', w: on ? 2.4 : 1.4, yc: S.dar ? 'b k' : 'b' });
      });
      return s;
    },
    adimlar: LIT_ADIM.map((a) => ({
      ad: a.ad, metin: a.metin,
      ciz(S) {
        return kutuBlok(S, 16, 62, S.w - 32, a.bas, a.satir, { dolgu: a.dolgu, renk: a.renk }).s;
      }
    }))
  });

  /* ---------- 4) Şizofreni ve antipsikotikler ---------- */
  const AP = {
    kusak1: {
      ad: '1. kuşak ajanlar',
      d2: 0.9, eps: 'Yüksek EPS riski',
      ek: ['Güçlü dopamin antagonisti etki', 'Kas rijiditesi · tardif diskinezi', 'Akut distoni · parkinsonizm'],
      periop: 'Kilo artışı, sedasyon, hafif anksiyolitik etki; hafif α-blokaj ve antikolinerjik etki. [[K7 s. 1168]]',
      renk: 'warn', dolgu: 'warn-soft'
    },
    kusak2: {
      ad: '2. kuşak ajanlar',
      d2: 0.45, eps: 'Azalmış EPS riski',
      ek: ['Dopamin antagonizması daha azdır', 'Ekstrapiramidal yan etki azalmıştır', 'Etki yine dopamin blokajına bağlı'],
      periop: 'Ortostatik hipotansiyon, sedasyon ve kilo artışı yine görülebilir. [[K7 s. 1168]]',
      renk: 'basic', dolgu: 'basic-soft'
    },
    klozapin: {
      ad: 'Klozapin / risperidon',
      d2: 0.25, eps: 'Çok az EPS aktivitesi',
      ek: ['Risperidon ve klozapinde EPS azdır', 'Klozapin: belirgin granülositopeni', 'riskiyle ilişkilidir'],
      periop: 'Klozapin kullanan hastada granülositopeni olasılığı akılda tutulmalıdır. [[K7 s. 1168]]',
      renk: 'crit', dolgu: 'crit-soft'
    },
    periop: {
      ad: 'Perioperatif ve EKG',
      d2: 0.65, eps: 'İlacı perioperatif sürdür',
      ek: ['T düzleşmesi · ST depresyonu', 'PR ve QT uzaması → torsades riski', 'Anestezik gereksinimi ↓ · hipotansiyon'],
      periop: 'Antipsikotik tedavinin perioperatif sürdürülmesi istenir; QT uzaması ve hipotansiyon izlenir. [[K7 s. 1168]]',
      renk: 'clin', dolgu: 'clin-soft'
    }
  };
  VIZ.kl09c_antipsikotik = (el) => SEKIL.sahne(el, {
    baslik: 'Antipsikotik sınıfları, yan etkiler ve EKG',
    vb: [640, 225], vbDar: [360, 240],
    secenek: { id: 's', ad: 'Grup', liste: Object.keys(AP).map((d) => ({ d, ad: AP[d].ad })) },
    ciz(S, t, p) {
      const a = AP[p.s], W = S.w, pad = 14, barW = W - 2 * pad;
      let s = S.t(pad, 24, S.dar ? 'Dopamin blokajı / EPS yükü (şematik)' : 'Dopamin antagonizması / ekstrapiramidal yük (şematik)', { c: 'b k', renk: 'muted' });
      s += S.kutu(pad, 34, barW, 16, { r: 8, dolgu: 'chip', renk: 'line' });
      s += S.kutu(pad, 34, Math.max(40, barW * a.d2), 16, { r: 8, dolgu: a.renk, renk: a.renk });
      s += S.rozet(W / 2, 70, a.eps, { dolgu: a.dolgu, renk: a.renk });
      s += kutuBlok(S, pad, 94, barW, a.ad, a.ek, { dolgu: 'paper', renk: a.renk }).s;
      return s;
    },
    metin: (p) => AP[p.s].periop
  });

  /* ---------- 5) Nöroleptik malign sendrom ---------- */
  const NMS_ADIM = [
    {
      ad: 'Tetikleyici',
      metin: 'NMS antipsikotik tedavisinden saatler veya haftalar sonra çıkabilir; Parkinson ilaçlarının ani kesilmesi, meperidin ve metoklopramid de tetikleyebilir. [[K7 s. 1169]]',
      ciz: (S) => kutuBlok(S, 14, 48, S.w - 28, 'Tetikleyici etkenler (saat–hafta)', ['Antipsikotik ilaçlar', 'Parkinson ilacının ani kesilmesi', 'Meperidin · metoklopramid'], { dolgu: 'warn-soft', renk: 'warn' }).s
    },
    {
      ad: 'Mekanizma',
      metin: 'Mekanizma bazal gangliyonlar ve hipotalamustaki dopamin blokajı ile termoregülasyonun bozulmasına dayanır. [[K7 s. 1169]]',
      ciz(S) {
        const W = S.w, cx = W / 2;
        return S.kutu(16, 46, W - 32, 50, { yazi: S.dar ? ['Bazal gangliyon ve hipotalamusta', 'dopamin blokajı'] : 'Bazal gangliyonlar ve hipotalamusta dopamin blokajı', dolgu: 'basic-soft', renk: 'basic', yc: S.dar ? 'b k' : 'b', lh: 18 }) +
          S.ok([[cx, 98], [cx, 126]], { renk: 'crit' }) +
          S.kutu(16, 128, W - 32, 50, { yazi: S.dar ? ['Termoregülasyon bozulur', 'Ağır biçimde MH’ye benzer'] : 'Termoregülasyon bozulması → ağır formda MH benzeri tablo', dolgu: 'crit-soft', renk: 'crit', yc: S.dar ? 'b k' : 'b', lh: 18 });
      }
    },
    {
      ad: 'Klinik ve mortalite',
      metin: 'Kas rijiditesi, hipertermi, rabdomiyoliz, otonom instabilite, bilinç değişikliği ve sıklıkla yüksek CK görülür; mortalite %20–30’a yaklaşır (böbrek yetmezliği veya aritmiler). [[K7 s. 1169]]',
      ciz(S) {
        const W = S.w;
        const b1 = kutuBlok(S, 14, 46, W - 28, 'Beş klinik bulgu + CK ↑', ['Kas rijiditesi · hipertermi', 'Rabdomiyoliz · otonom instabilite', 'Bilinç değişikliği · CK yüksekliği'], { dolgu: 'crit-soft', renk: 'crit' });
        return b1.s + S.rozet(W / 2, 46 + b1.h + 22, S.dar ? 'Mortalite %20–30 (böbrek / aritmi)' : 'Mortalite %20–30 (böbrek yetmezliği / aritmi)', { dolgu: 'crit-soft', renk: 'crit' });
      }
    },
    {
      ad: 'Tedavi ve ayrım',
      metin: 'Sorumlu ajan kesilir ve destekleyici bakım başlatılır; dantrolen ve bromokriptin kullanılmıştır. Ayırıcı tanıda serotonin sendromu, malign hipertermi, malign katatoni ve kokain gibi akut intoksikasyonlar vardır. [[K7 s. 1169]]',
      ciz(S) {
        const W = S.w, p = 14;
        if (S.dar) {
          const b1 = kutuBlok(S, p, 44, W - 2 * p, 'Tedavi', ['Sorumlu ajanı kes + destek bakım', 'Dantrolen ve bromokriptin'], { dolgu: 'ok-soft', renk: 'ok' });
          const y2 = 44 + b1.h + 10;
          return b1.s + kutuBlok(S, p, y2, W - 2 * p, 'Ayırıcı tanı', ['Serotonin sendromu · MH', 'Malign katatoni · akut kokain'], { dolgu: 'paper', renk: 'line' }).s;
        }
        const cw = (W - 38) / 2;
        return kutuBlok(S, p, 52, cw, 'Tedavi', ['Sorumlu ajanı kes + destek bakım', 'Dantrolen ve bromokriptin'], { dolgu: 'ok-soft', renk: 'ok' }).s +
          kutuBlok(S, p + cw + 10, 52, cw, 'Ayırıcı tanı', ['Serotonin sendromu · malign hipertermi', 'Malign katatoni · akut kokain'], { dolgu: 'paper', renk: 'line' }).s;
      }
    }
  ];
  VIZ.kl09c_nms = (el) => SEKIL.adim(el, {
    baslik: 'Nöroleptik malign sendrom basamakları',
    vb: [640, 215], vbDar: [360, 275], oto: false,
    ortak(S, i) {
      const W = S.w;
      let s = S.cizgi([[36, 22], [W - 36, 22]], { renk: 'line', w: 2 });
      for (let k = 0; k < 4; k++) {
        const x = 36 + k * (W - 72) / 3;
        s += S.daire(x, 22, k === i ? 9 : 5, { dolgu: k === i ? 'crit' : 'paper', renk: k === i ? 'crit' : 'line' });
      }
      return s;
    },
    adimlar: NMS_ADIM
  });

  /* ---------- 6) Madde kötüye kullanımı ---------- */
  const MAD = {
    akut: {
      ad: 'Akut intoksikasyon',
      bas1: 'Elektif vs acil cerrahi',
      s1: ['Elektif işlem: ERTELENİR', 'Travma/acil: çoklu madde olası', 'Öykü sorulmalı (saklanabilir)'],
      bas2: 'İntraoperatif yaklaşım',
      s2: ['Akut: gereksinim çoğunlukla ↓', 'Amfetamin/kokain akut: ↑ (sempatik)', 'Kronikte çoğunlukla ↑ (tablo)'],
      renk: 'warn', dolgu: 'warn-soft',
      metin: 'Akut intoksikasyon veya yoksunluk belirtisi olan hastalarda elektif işlemler ertelenmelidir; travma hastaları ise sıklıkla akut intoksikasyonla ve çoklu madde almış halde acil cerrahiye gelir. [[K7 s. 1169–1171]]'
    },
    kronik: {
      ad: 'Kronik bağımlılık',
      bas1: 'Tolerans ve derinlik ayarı',
      s1: ['Çoğu anesteziğe tolerans sıktır', 'ancak düzeyi öngörülemez', 'Volatil inhalasyon tekniği yeğlenir'],
      bas2: 'Postoperatif ağrı ve sürdürme',
      s2: ['Kronik opioidte postop ihtiyaç ↑↑', 'Multimodal analjezi güçlü önerilir', 'İdame metadon/buprenorfin sürer'],
      renk: 'basic', dolgu: 'basic-soft',
      metin: 'Kronik kullanıcıda tolerans öngörülemez olduğundan derinliği kolay ayarlanan volatil inhalasyon tekniği ve farkındalık izlemi düşünülür; idame metadon veya buprenorfin mümkünse sürdürülür. [[K7 s. 1170–1171]]'
    },
    yoksunluk: {
      ad: 'Yoksunluk ve ikame',
      bas1: 'Zorunlu cerrahide önlem',
      s1: ['Fiziksel bağımlılık: opioid, barbitürat,', 'alkol ve benzodiazepinlerle sık', 'Sempatik aşırı etkinlik tehlikelidir'],
      bas2: 'İkame ve adjuvan tedavi',
      s2: ['Opioid: herhangi bir opioid verilir', 'Alkol: benzodiazepin + B vit./folat', 'Karma agonist–antag.: yoksunluk yapar', 'Klonidin: postop yoksunlukta adjuvan'],
      renk: 'clin', dolgu: 'clin-soft',
      metin: 'Zorunlu cerrahide yoksunluğu önlemek için opioidde herhangi bir opioid, alkolde benzodiazepin ile B vitamini/folat (Korsakoff önlemi) verilir; klonidin adjuvan olarak yararlıdır. [[K7 s. 1169–1170]]'
    },
    uyarici: {
      ad: 'Kokain ve amfetamin',
      bas1: 'Akut maruziyet (NE/DA ↑)',
      s1: ['Santral NE ve dopamin artışı', 'Perioperatif hipertansiyon ve aritmi', 'Amfetaminde benzer sempatik risk'],
      bas2: 'Kronik kullanım (tükenme)',
      s2: ['Sempatomimetik depolar tükenir', 'Perioperatif hipotansiyon gelişebilir', 'Ağrı ve bağımlılık konsültasyonu'],
      renk: 'crit', dolgu: 'crit-soft',
      metin: 'Akut kokain ve amfetamin intoksikasyonu hipertansiyon ve aritmilere yol açabilirken, kronik kullanımda sempatomimetik nörotransmiterlerin tükenmesi hipotansiyona neden olabilir. [[K7 s. 1171]]'
    }
  };
  VIZ.kl09c_madde = (el) => SEKIL.sahne(el, {
    baslik: 'Madde kötüye kullanımında klinik kararlar',
    vb: [640, 200], vbDar: [360, 290],
    secenek: { id: 'm', ad: 'Durum', liste: Object.keys(MAD).map((d) => ({ d, ad: MAD[d].ad })) },
    ciz(S, t, p) {
      const m = MAD[p.m], W = S.w, pad = 12;
      if (S.dar) {
        const b1 = kutuBlok(S, pad, 10, W - 2 * pad, m.bas1, m.s1, { dolgu: m.dolgu, renk: m.renk });
        const y2 = 10 + b1.h + 12;
        return b1.s + kutuBlok(S, pad, y2, W - 2 * pad, m.bas2, m.s2, { dolgu: 'paper', renk: 'line' }).s;
      }
      const cw = (W - 36) / 2;
      return kutuBlok(S, pad, 18, cw, m.bas1, m.s1, { dolgu: m.dolgu, renk: m.renk }).s +
        kutuBlok(S, pad + cw + 12, 18, cw, m.bas2, m.s2, { dolgu: 'paper', renk: 'line' }).s;
    },
    metin: (p) => MAD[p.m].metin
  });

  /* ---------- 7) Olgu: EKT fizyolojisi ve kontrendikasyonlar ---------- */
  const EKT_ADIM = [
    {
      ad: 'Uygulama ve hedef',
      metin: '64 yaşında dirençli depresyonlu hastada amaç 30–60 s süren nöbet oluşturmaktır; haftada 2–3 seansla toplam 400–700 nöbet saniyesi hedeflenir, bilateral yerleşimde bellek kaybı daha sıktır. [[K7 s. 1171]]',
      faz: 0
    },
    {
      ad: 'Parasempatik faz',
      metin: 'Nöbetin ilk fazında bradikardi (<30 atım/dk, hatta geçici asistoli) ve sekresyon artışı görülür; mortalite 10 000 tedavide 1 ölüm düzeyindedir. [[K7 s. 1172]]',
      faz: 1
    },
    {
      ad: 'Sempatik faz',
      metin: 'Ardından birkaç dakika süren hipertansiyon ve taşikardi gelişir; aritmiler, T dalgası değişiklikleri, serebral kan akımı, KİB, intragastrik ve göz içi basınç artışı oluşur. [[K7 s. 1172]]',
      faz: 2
    },
    {
      ad: 'Kontrendikasyonlar',
      metin: 'Kontrendikasyonlar yakın dönem Mİ (<3 ay), yakın dönem inme (<1 ay), intrakraniyal kitle/anevrizma ve KİB artışıdır; anjina, KKY, akciğer hastalığı, kırık, ağır osteoporoz, gebelik, glokom ve retina dekolmanı görecelidir. [[K7 s. 1172]]',
      faz: 3
    }
  ];
  VIZ.kl09c_ekt_faz = (el) => SEKIL.adim(el, {
    baslik: 'EKT nöbet fizyolojisi ve kontrendikasyonlar',
    vb: [640, 235], vbDar: [360, 290], oto: false,
    adimlar: EKT_ADIM.map((a) => ({
      ad: a.ad, metin: a.metin,
      ciz(S) {
        const W = S.w, pad = 14;
        if (a.faz === 0) {
          return kutuBlok(S, pad, 16, W - 2 * pad, 'Seans hedefleri (64 yaş olgusu)', S.dar ? [
            'Tek nöbet hedefi: 30–60 saniye',
            'Toplam etki: 400–700 nöbet saniyesi',
            'Haftada 2–3 seans (günde 1)',
            'Bilateralda bellek kaybı daha sık',
            'GA + NMB: yaralanma ve anıyı önler'
          ] : [
            'Tek nöbet hedefi: 30–60 saniye',
            'Toplam etki için: 400–700 nöbet saniyesi (haftada 2–3 seans)',
            'Tek/iki hemisfer · bilateralda ilerleyici bellek kaybı daha sık',
            'Genel anestezi + NMB: kas-iskelet hasarını ve uyanık paraliziyi önler'
          ], { dolgu: 'basic-soft', renk: 'basic' }).s;
        }
        if (a.faz === 1 || a.faz === 2) {
          const y0 = 114, x1 = pad, x2 = W - pad, xm = x1 + (x2 - x1) * 0.34;
          const pts = [[x1, y0], [x1 + (xm - x1) * 0.4, y0 + 42], [xm, y0 + 24], [xm + (x2 - xm) * 0.25, y0 - 50], [xm + (x2 - xm) * 0.72, y0 - 42], [x2, y0 - 6]];
          let s = S.cizgi([[x1, y0], [x2, y0]], { renk: 'line', kesik: true, w: 1.5 });
          s += S.cizgi(pts, { renk: a.faz === 1 ? 'basic' : 'crit', w: 3 });
          s += S.t(x1 + 4, 24, 'Şematik otonom KH / KB eğrisi', { c: 'k m' });
          s += S.rozet(S.dar ? W / 2 : 168, y0 + 66, S.dar ? '1. Parasempatik (<30/dk)' : '1. Parasempatik: bradikardi (<30/dk)', { dolgu: a.faz === 1 ? 'basic-soft' : 'chip', renk: a.faz === 1 ? 'basic' : 'line' });
          if (a.faz === 2) {
            s += S.rozet(S.dar ? W / 2 : xm + (x2 - xm) * 0.52, 48, S.dar ? '2. Sempatik: HT · taşikardi' : '2. Sempatik: HT · taşikardi (birkaç dk)', { dolgu: 'crit-soft', renk: 'crit' });
            s += S.t(W / 2, y0 + 104, S.dar ? 'SKA · KİB · mide ve göz basıncı ↑' : 'SKA ↑ · KİB ↑ · intragastrik basınç ↑ · göz içi basıncı ↑', { a: 'middle', c: 'b k', renk: 'crit' });
          } else {
            s += S.t(W / 2, y0 + 104, S.dar ? 'Geçici asistoli · sekresyon artışı' : 'Geçici asistoli ve aşırı sekresyon görülebilir', { a: 'middle', c: 'b k', renk: 'basic' });
          }
          return s;
        }
        if (S.dar) {
          const b1 = kutuBlok(S, pad, 8, W - 2 * pad, 'Kontrendikasyonlar', ['Yakın Mİ (<3 ay) · inme (<1 ay)', 'İntrakraniyal kitle/anevrizma · KİB↑'], { dolgu: 'crit-soft', renk: 'crit' });
          const y2 = 8 + b1.h + 10;
          return b1.s + kutuBlok(S, pad, y2, W - 2 * pad, 'Göreceli kontrendikasyonlar', ['Anjina · KKY · akciğer hastalığı', 'Kırık · ağır osteoporoz · gebelik', 'Glokom · retina dekolmanı'], { dolgu: 'warn-soft', renk: 'warn' }).s;
        }
        const cw = (W - 38) / 2;
        return kutuBlok(S, pad, 20, cw, 'Kontrendikasyonlar', ['Yakın Mİ (genellikle <3 ay)', 'Yakın inme (genellikle <1 ay)', 'İntrakraniyal kitle veya anevrizma', 'Herhangi bir nedenle KİB artışı'], { dolgu: 'crit-soft', renk: 'crit' }).s +
          kutuBlok(S, pad + cw + 10, 20, cw, 'Göreceli kontrendikasyonlar', ['Anjina · kontrolsüz kalp yetmezliği', 'Önemli akciğer hastalığı', 'Kemik kırığı · ağır osteoporoz · gebelik', 'Glokom · retina dekolmanı'], { dolgu: 'warn-soft', renk: 'warn' }).s;
      }
    }))
  });

  /* ---------- 8) EKT'de anestezik ilaçlar, izlem ve kalp pili ---------- */
  const EKT_ILAC = {
    ind: {
      ad: 'İndüksiyon (1–5 dk)',
      bas1: 'Seçilen ajanlar (küçük doz)',
      s1: ['Metoheksital 0,5–1 mg/kg (en sık)', 'Çok küçük doz nöbeti artırabilir', 'Propofol 1–1,5 mg/kg (yüksek: süre ↓)'],
      bas2: 'Diğer ajanlar ve eşik',
      s2: ['Benzodiazepin: eşik ↑, süre ↓', 'Ketamin: süre ↑, halüsinasyon/bulantı', 'Etomidat: derlenmeyi uzatır'],
      renk: 'basic', dolgu: 'basic-soft',
      metin: 'Amnezi yalnız NMB verilmesinden nöbet oluşumuna kadar (1–5 dk) gerekir; metoheksital (0,5–1 mg/kg) en sık seçilir, propofol (1–1,5 mg/kg) yüksek dozda nöbet süresini azaltır. [[K7 s. 1172–1173]]'
    },
    nmb: {
      ad: 'NMB ve ventilasyon',
      bas1: 'Nöromüsküler blokaj',
      s1: ['Uyarı → nöbet sonu kadar gerekir', 'Süksinilkolin 0,25–0,5 mg/kg en sık', 'Ardışık seanslarda nöbet eşiği ↑'],
      bas2: 'Hava yolu ve oksijenasyon',
      s2: ['İşlem öncesi yeterli preoksijenasyon', 'Spontan solunum dönene dek', 'balon veya halka sistemle ventilasyon'],
      renk: 'clin', dolgu: 'clin-soft',
      metin: 'Nöromüsküler blokaj için en sık süksinilkolin (0,25–0,5 mg/kg) kullanılır ve spontan solunum dönünceye dek kontrollü maske ventilasyonu sürdürülür. [[K7 s. 1173]]'
    },
    uzat: {
      ad: 'Uzatma ve izlem',
      bas1: 'Uyaranı artırmadan uzatma',
      s1: ['Hiperventilasyon (kimi merkezde rutin)', 'Yavaş IV kafein (125–250 mg)'],
      bas2: 'Standart + nöbet izlemi',
      s2: ['Standart genel anestezi izlemi', 'İşlenmemiş (ham) EEG kaydı', 'İzole kol: süksinilkolin öncesi turnike'],
      renk: 'ok', dolgu: 'ok-soft',
      metin: 'Hiperventilasyon ve yavaş IV kafein (125–250 mg) nöbet süresini uzatabilir; nöbet işlenmemiş EEG ile ya da süksinilkolin öncesi turnikeyle izole edilen kolda izlenebilir. [[K7 s. 1173]]'
    },
    hemo: {
      ad: 'Hemodinami ve pil',
      bas1: 'Otonom kontrol',
      s1: ['Parasempatik: atropin · glikopirolat', 'Sempatik: NTG · nifedipin · α/β bloker', 'Yüksek doz esmolol (200 mg) süreyi ↓'],
      bas2: 'Kalp pili (pacemaker)',
      s2: ['Kalp pili olan hasta EKT görebilir', 'Gerektiğinde sabit moda geçirmek için', 'mıknatıs hemen hazır bulundurulur'],
      renk: 'crit', dolgu: 'crit-soft',
      metin: 'Glikopirolat sekresyon ve bradikardiyi azaltır; nitrogliserin, nifedipin veya α/β blokerler sempatik yanıtı kontrol eder (esmolol 200 mg süreyi azaltabilir), kalp pilinde mıknatıs hazır tutulur. [[K7 s. 1173–1174]]'
    }
  };
  VIZ.kl09c_ekt_ilac = (el) => SEKIL.sahne(el, {
    baslik: 'EKT anestezisinde ilaçlar, izlem ve kalp pili',
    vb: [640, 205], vbDar: [360, 290],
    secenek: { id: 'e', ad: 'Alan', liste: Object.keys(EKT_ILAC).map((d) => ({ d, ad: EKT_ILAC[d].ad })) },
    ciz(S, t, p) {
      const e = EKT_ILAC[p.e], W = S.w, pad = 12;
      if (S.dar) {
        const b1 = kutuBlok(S, pad, 10, W - 2 * pad, e.bas1, e.s1, { dolgu: e.dolgu, renk: e.renk });
        const y2 = 10 + b1.h + 12;
        return b1.s + kutuBlok(S, pad, y2, W - 2 * pad, e.bas2, e.s2, { dolgu: 'paper', renk: 'line' }).s;
      }
      const cw = (W - 36) / 2;
      return kutuBlok(S, pad, 18, cw, e.bas1, e.s1, { dolgu: e.dolgu, renk: e.renk }).s +
        kutuBlok(S, pad + cw + 12, 18, cw, e.bas2, e.s2, { dolgu: 'paper', renk: 'line' }).s;
    },
    metin: (p) => EKT_ILAC[p.e].metin
  });
})();
