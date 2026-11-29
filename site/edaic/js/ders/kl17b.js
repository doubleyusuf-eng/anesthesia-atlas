(function () {
  'use strict';
  const VIZ = window.VIZ;

  function kutuListe(S, x, y, w, baslik, satirlar, o = {}) {
    const lh = o.lh || 18;
    const h = 34 + lh * satirlar.length;
    let s = S.kutu(x, y, w, h, { dolgu: o.dolgu || 'clin-soft', renk: o.renk || 'clin' });
    s += S.t(x + 12, y + 22, baslik, { c: 'b', renk: o.baslikRenk || o.renk || 'ink' });
    satirlar.forEach((l, j) => { s += S.t(x + 12, y + 44 + lh * j, l, { c: o.satirSinif || '' }); });
    return { s, h };
  }

  /* ---------- 1) OA ve RA preoperatif değerlendirme ---------- */
  VIZ.kl17b_ra = (el) => SEKIL.adim(el, {
    baslik: 'Osteoartrit ve romatoid artritte preoperatif tehlikeler',
    vb: [640, 270],
    vbDar: [360, 380],
    oto: false,
    adimlar: [
      {
        ad: 'Osteoartrit & omurga',
        metin: 'Osteoartrit tekrarlayan eklem travmasıyla ilişkili dejeneratif eklem yüzey hastalığıdır; omurgayı da tutabileceğinden entübasyonda boyun manipülasyonu sinir kökü basısı ve disk protrüzyonunu önlemek için en aza indirilir. [[K7 s. 1510]]',
        ciz: (S) => {
          const w = S.w - 24;
          if (S.dar) {
            const a = kutuListe(S, 12, 16, w, 'Osteoartrit (dejeneratif)', ['Kalça, diz ve omurga eklem yüzeyi', 'Etiyoloji: tekrarlayan eklem travması'], { dolgu: 'basic-soft', renk: 'basic' });
            const b = kutuListe(S, 12, 28 + a.h, w, 'Entübasyonda boyun uyarısı', ['Boyun manipülasyonunu en aza indir', 'Risk: sinir kökü basısı / disk protrüzyonu'], { dolgu: 'warn-soft', renk: 'warn' });
            return a.s + b.s;
          }
          const cw = (w - 16) / 2;
          return kutuListe(S, 12, 34, cw, 'Osteoartrit (dejeneratif)', ['Eklem yüzeyi aşınması (kalça, diz)', 'Tekrarlayan eklem travması rolü', 'Omurga tutulumu eşlik edebilir'], { dolgu: 'basic-soft', renk: 'basic' }).s
            + S.ok([[12 + cw + 2, 90], [12 + cw + 14, 90]], { renk: 'warn', w: 2.5 })
            + kutuListe(S, 12 + cw + 16, 34, cw, 'Entübasyonda önlem', ['Boyun manipülasyonu en aza indirilir', 'Sinir kökü basısından kaçınılır', 'Disk protrüzyonu önlenir'], { dolgu: 'warn-soft', renk: 'warn' }).s;
        }
      },
      {
        ad: 'RA sistemik tutulum',
        metin: 'RA immün aracılı kronik sinovit ile seyreder ve el–el bileği–ayak küçük eklemlerinin yanında kalp, akciğer, kan, endokrin ve deriyi etkiler. [[K7 s. 1510–1511]]',
        ciz: (S) => {
          const ogeler = [
            ['Kardiyovasküler', 'Perikard efüzyonu, miyokardit, aort yetersizliği', 'crit'],
            ['Pulmoner', 'Plevral efüzyon, nodül, interstisyel fibrozis', 'basic'],
            ['Hematopoietik', 'Anemi, trombositopeni, aspirin disfonksiyonu', 'warn'],
            ['Endokrin / Deri', 'Steroid adrenal baskılanma, ince atrofik deri', 'clin']
          ];
          if (S.dar) {
            let y = 12, s = '';
            ogeler.forEach(([b, m, r]) => {
              const k = kutuListe(S, 12, y, S.w - 24, b, [m], { dolgu: r + '-soft', renk: r, satirSinif: 'k' });
              s += k.s; y += k.h + 10;
            });
            return s;
          }
          let s = '';
          const cw = (S.w - 38) / 2;
          ogeler.forEach(([b, m, r], idx) => {
            const col = idx % 2, row = Math.floor(idx / 2);
            s += kutuListe(S, 12 + col * (cw + 14), 22 + row * 108, cw, b, [m], { dolgu: r + '-soft', renk: r, satirSinif: 'k' }).s;
          });
          return s;
        }
      },
      {
        ad: 'C1–C2 & hava yolu',
        metin: 'Steroid ya da metotreksat gerektiren ağır RA’da asemptomatik olabilen C1–C2 instabilitesi için fleksiyon–ekstansiyon lateral servikal grafi şarttır; TME kısıtlılığı ve krikoaritenoid artrit hava yolunu daraltır. [[K7 s. 1511–1512]]',
        ciz: (S) => {
          const w = S.w - 24;
          if (S.dar) {
            const a = kutuListe(S, 12, 12, w, 'Atlantoaksiyel (C1–C2) subluksasyon', ['Odontoid foramen magnuma ilerleyebilir', 'Vertebral akım / kord / beyin sapı basısı', 'Grafi: fleksiyon–ekstansiyon lateral', 'Çözüm: eksen içi stabilizasyon + video/FOB'], { dolgu: 'crit-soft', renk: 'crit', satirSinif: 'k' });
            const b = kutuListe(S, 12, 22 + a.h, w, 'TME & Krikoaritenoid artrit', ['TME: çene açılımı kısıtlı, direkt zor', 'Krikoaritenoid: ses kısıklığı / stridor', 'Küçük tüple bile ekstübasyon obstrüksiyonu'], { dolgu: 'warn-soft', renk: 'warn', satirSinif: 'k' });
            return a.s + b.s;
          }
          const cw = (w - 16) / 2;
          return kutuListe(S, 12, 24, cw, 'Atlantoaksiyel (C1–C2) instabilite', ['Asemptomatik olabilir (steroid/MTX → grafi)', 'Odontoid foramen magnuma çıkabilir', 'Kord / beyin sapı / vertebral arter riski', 'Eksen içi stabilizasyon + video / FOB'], { dolgu: 'crit-soft', renk: 'crit', satirSinif: 'k' }).s
            + kutuListe(S, 12 + cw + 16, 24, cw, 'TME ve krikoaritenoid tutulum', ['TME: konvansiyonel entübasyon olanaksız olabilir', 'Krikoaritenoid: ses kısıklığı, stridor', 'Glottis daralması → küçük tüple bile', 'ekstübasyon sonrası hava yolu tıkanıklığı'], { dolgu: 'warn-soft', renk: 'warn', satirSinif: 'k' }).s;
        }
      },
      {
        ad: 'NSAİİ & ilaçlar',
        metin: 'Hem OA hem RA hastaları ağrı için sıkça NSAİİ alır; gastrointestinal kanama, böbrek toksisitesi ve trombosit işlev bozukluğu preoperatif sorgulanmalıdır. [[K7 s. 1512]]',
        ciz: (S) => {
          const l = [
            ['GI kanama', 'NSAİİ’lerin ciddi yan etkilerinden biri', 'warn'],
            ['Böbrek toksisitesi', 'RA ve OA’da sık NSAİİ kullanımına bağlı', 'crit'],
            ['Trombosit disfonksiyonu', 'NSAİİ ve aspirin tedavisine bağlı', 'accent']
          ];
          let y = S.dar ? 24 : 26, s = '';
          l.forEach(([b, m, r]) => {
            const k = kutuListe(S, 16, y, S.w - 32, b, [m], { dolgu: r + '-soft', renk: r, satirSinif: S.dar ? 'k' : '' });
            s += k.s; y += k.h + 12;
          });
          return s;
        }
      }
    ]
  });

  /* ---------- 2) THA özel tipleri ve çıkık ---------- */
  const THA_OPT = {
    standart: {
      ad: 'Standart THA',
      metin: 'Nöroaksiyel anestezi (tek başına veya GA ile) mortaliteyi, enfeksiyonu, akut böbrek hasarını ve tromboembolizmi azaltır; kesi öncesi tek doz IV/topikal TXA kan kaybını düşürür. [[K7 s. 1513]]',
      baslik: 'Standart THA: üç majör tehlike ve koruyucu yaklaşım',
      kart1: ['Üç yaşamı tehdit eden komplikasyon', ['1) Kemik çimentosu implantasyon sendromu', '2) İntraoperatif ve postoperatif kanama', '3) Venöz tromboembolizm (seçilmişte arter kanülü)']],
      kart2: ['Önerilen anestezi ve kan koruma', ['• Nöroaksiyel (± GA): ↓ mortalite, ABH, VTE', '• Nöroaksiyel morfin / hidromorfon analjezisi', '• Kesi öncesi rutin tek doz IV/topikal TXA']]
    },
    yuzey: {
      ad: 'Yüzey yenileme',
      metin: 'Metal–metal yüzey yenilemede revizyon olasılığı ~2 kattır; aseptik gevşeme, femur boynu kırığı (özellikle kadınlarda), psödotümör görülebilir; serum kobalt–krom izlemi önerilir. [[K7 s. 1513–1514]]',
      baslik: 'Kalça yüzey yenileme (metal–metal hibrit)',
      kart1: ['Teknik ve olası üstünlük', ['• Doğal kemiği korur; femur başı yerinde kalır', '• Çoğunlukla posterior yaklaşım (lateral dekübit)', '• 3. ay denge farkı yok; meta-analizde ↑ işlev']],
      kart2: ['Sınırlayıcı komplikasyonlar', ['• Revizyon ~2× (gevşeme, kadın boyun kırığı)', '• Metal artıkları → lokal sıvı / psödotümör', '• Serum kobalt ve krom düzeyi izlemi önerilir']]
    },
    revizyon: {
      ad: 'Bilateral & Revizyon',
      metin: 'Revizyon THA çok daha fazla kanatır; nöroaksiyel blok, normotermi, otolog bağış, kan kurtarma, demir/B12/K vitamini ve pahalı olsa da subkutan eritropoietin transfüzyonu azaltabilir. [[K7 s. 1514–1515]]',
      baslik: 'Bilateral ve revizyon kalça artroplastisi',
      kart1: ['Bilateral tek seans koşulu', ['• Sağlıklı hastada ilk kalçada emboli yoksa güvenli', '• Ekokardiyografi izlemi ve cerrah iletişimi şart', '• Ağır instabilitede ikinci taraf ertelenir']],
      kart2: ['Revizyonda kanama azaltma', ['• Nöroaksiyel (aynı OAB’da bile ↓ kanama)', '• Normotermi + otolog kan + kurtarma', '• B12, K vit, oral/IV demir ve SC EPO']]
    },
    cas: {
      ad: 'CAS & Artroskopi',
      metin: 'Bilgisayar destekli minimal invaziv cerrahi (CAS) 3B görüntü eşleştirme ve optik/kızılötesi takip kullanır ancak sonuç üstünlüğü kanıtlanmamıştır; kalça artroskopisi en çok FAI için kanıt taşır. [[K7 s. 1515–1516]]',
      baslik: 'Minimal invaziv CAS ve kalça artroskopisi',
      kart1: ['Bilgisayar destekli cerrahi (CAS)', ['• BT/MRG 3B modeli + kızılötesi LED takipçi', '• Lateral: ~3 inç · Anterior: supin 2 küçük kesi', '• Çimentosuz implant; sonuç üstünlüğü yok']],
      kart2: ['Kalça artroskopisi endikasyonları', ['• Femoroasetabuler sıkışma (FAI): kanıt var', '• Labrum yırtığı, serbest cisim, osteoartrit', '• FAI dışı endikasyonlarda kanıt yetersiz']]
    },
    cikik: {
      ad: 'Çıkık redüksiyonu',
      metin: 'Primer THA sonrası %3, revizyon sonrası %20 çıkık görülür; aşırı fleksiyon, iç rotasyon ve addüksiyondan kaçınılmalı, kısa IV genel anestezi sonrası redüksiyon radyografiyle doğrulanmalıdır. [[K7 s. 1516]]',
      baslik: 'Protez kalça çıkığı ve kapalı redüksiyon',
      kart1: ['Risk ve pozisyon kısıtlamaları', ['• İnsidans: primer %3 · revizyon %20', '• Protez daha az kuvvetle yerinden çıkabilir', '• Risk: aşırı fleksiyon, iç rotasyon, addüksiyon']],
      kart2: ['Kapalı redüksiyon anestezisi', ['• Acil servis vb. ortamda kısa IV genel anestezi', '• Ağır spazmda geçici süksinilkolin gevşemesi', '• ASA monitör, hava yolu seti + grafi onayı']]
    }
  };
  VIZ.kl17b_tha = (el) => SEKIL.sahne(el, {
    baslik: 'THA alt tipleri, riskler ve çıkık redüksiyonu',
    vb: [640, 260],
    vbDar: [360, 320],
    secenek: { id: 't', ad: 'THA başlığı', liste: Object.keys(THA_OPT).map((d) => ({ d, ad: THA_OPT[d].ad })) },
    ciz: (S, t, p) => {
      const o = THA_OPT[p.t];
      let s = S.t(14, 24, o.baslik, { c: 'b', renk: 'accent' });
      const renk1 = p.t === 'cikik' ? 'crit' : 'clin', renk2 = p.t === 'yuzey' ? 'warn' : 'ok';
      if (S.dar) {
        const a = kutuListe(S, 12, 42, S.w - 24, o.kart1[0], o.kart1[1], { dolgu: renk1 + '-soft', renk: renk1, satirSinif: 'k' });
        const b = kutuListe(S, 12, 54 + a.h, S.w - 24, o.kart2[0], o.kart2[1], { dolgu: renk2 + '-soft', renk: renk2, satirSinif: 'k' });
        return s + a.s + b.s;
      }
      const cw = (S.w - 38) / 2;
      s += kutuListe(S, 12, 46, cw, o.kart1[0], o.kart1[1], { dolgu: renk1 + '-soft', renk: renk1, satirSinif: 'k', lh: 22 }).s;
      s += kutuListe(S, 26 + cw, 46, cw, o.kart2[0], o.kart2[1], { dolgu: renk2 + '-soft', renk: renk2, satirSinif: 'k', lh: 22 }).s;
      return s;
    },
    metin: (p) => THA_OPT[p.t].metin
  });

  /* ---------- 3) Diz artroskopisi ve TKA ---------- */
  VIZ.kl17b_diz = (el) => SEKIL.adim(el, {
    baslik: 'Diz artroskopisi ve TKA yönetim adımları',
    vb: [640, 265],
    vbDar: [360, 360],
    oto: false,
    adimlar: [
      {
        ad: 'Diz artroskopisi',
        metin: 'Günübirlik diz artroskopisinde nöroaksiyel blok taburculuğu geciktirebilir; intraartiküler bupivakain/ropivakain ve adjuvanlar sistemik opioid ihtiyacını azaltır. [[K7 s. 1517–1518]]',
        ciz: (S) => {
          const w = S.w - 24;
          if (S.dar) {
            const a = kutuListe(S, 12, 14, w, 'Günübirlik teknik seçimi', ['GA, periferik blok, intraartiküler ± sedasyon', 'Nöroaksiyel: taburculuk süresi uzayabilir', 'Pnömatik turnike isteğe bağlı'], { dolgu: 'basic-soft', renk: 'basic', satirSinif: 'k' });
            const b = kutuListe(S, 12, 26 + a.h, w, 'Opioid azaltan multimodal ağrı', ['İntraartiküler bupivakain / ropivakain', 'Adjuvan: opioid, klonidin, ketorolak, epi, neostigmin', 'NSAİİ + asetaminofen + bağ cerrahisinde PNB'], { dolgu: 'ok-soft', renk: 'ok', satirSinif: 'k' });
            return a.s + b.s;
          }
          const cw = (w - 16) / 2;
          return kutuListe(S, 12, 30, cw, 'Günübirlik anestezi seçenekleri', ['Genel anestezi, PNB, peri/intraartiküler LA', 'Nöroaksiyel: taburculuk GA’ya göre uzayabilir', 'Turnike kanamayı azaltır ama zorunlu değildir', 'Hedef: erken yürüme, az sedasyon/PONV'], { dolgu: 'basic-soft', renk: 'basic', satirSinif: 'k', lh: 21 }).s
            + kutuListe(S, 28 + cw, 30, cw, 'İntraartiküler & multimodal', ['Bupivakain veya ropivakain birkaç saat analjezi', 'Adjuvanlar: opioid, klonidin, ketorolak, epi, neostigmin', 'Sistemik NSAİİ ve asetaminofen eklenir', 'Bağ rekonstrüksiyonunda tek/sürekli sinir bloğu'], { dolgu: 'ok-soft', renk: 'ok', satirSinif: 'k', lh: 21 }).s;
        }
      },
      {
        ad: 'TKA intraoperatif',
        metin: 'Supin TKA’da turnike ve kesi öncesi TXA kanamayı azaltır; nöroaksiyel anestezi enfeksiyon, ABH, pulmoner–tromboembolik olay ve düşmeleri azaltır; turnike açılınca emboli hipotansiyonu gelişebilir. [[K7 s. 1519]]',
        ciz: (S) => {
          const w = S.w - 24;
          if (S.dar) {
            const a = kutuListe(S, 12, 14, w, 'Nöroaksiyel üstünlük (vs GA)', ['↓ Tüm nedenli enfeksiyon ve ABH/yetmezlik', '↓ Pulmoner / tromboembolik olay ve düşme', 'Supin pozisyon · kesi öncesi rutin TXA'], { dolgu: 'ok-soft', renk: 'ok', satirSinif: 'k' });
            const b = kutuListe(S, 12, 26 + a.h, w, 'İntraoperatif hemodinamik riskler', ['BCIS mümkün ama THA’dan daha az olası', 'Turnike açılmasıyla sistemik emboli salınımı', '→ Sistemik hipotansiyona katkıda bulunabilir'], { dolgu: 'warn-soft', renk: 'warn', satirSinif: 'k' });
            return a.s + b.s;
          }
          const cw = (w - 16) / 2;
          return kutuListe(S, 12, 30, cw, 'Nöroaksiyel anestezi + TXA', ['Supin pozisyon, pnömatik turnikeyle ↓ kan kaybı', '↓ Enfeksiyon, ABH, pulmoner ve VTE olayları', '↓ Hasta düşmesi · kesi öncesi TXA önerilir', 'Parsiyel/kas koruyucu TKA: aynı gün taburculuk'], { dolgu: 'ok-soft', renk: 'ok', satirSinif: 'k', lh: 21 }).s
            + kutuListe(S, 28 + cw, 30, cw, 'Çimento ve turnike gevşetme', ['Femoral protezde BCIS gelişebilir (THA’dan az)', 'Turnike indirilince dolaşıma emboli salınır', 'Emboli salınımı sistemik hipotansiyon yapabilir', 'Turnike intraoperatif kan kaybını sınırlar'], { dolgu: 'warn-soft', renk: 'warn', satirSinif: 'k', lh: 21 }).s;
        }
      },
      {
        ad: 'Analjezi seçimi',
        metin: 'TKA ağrısı THA’dan şiddetlidir; tek taraflıda perinöral kateter epidurale eşit analjeziyi daha az kaşıntı, bulantı, retansiyon ve sersemlikle sunar; intratekal opioid ve periartiküler infiltrasyon da yaygındır. [[K7 s. 1519–1521]]',
        ciz: (S) => {
          const w = S.w - 24;
          if (S.dar) {
            const a = kutuListe(S, 12, 14, w, 'Tek taraflı vs Bilateral TKA', ['Bilateral: antikoagülasyona göre epidural', 'Tek taraflı: perinöral kateter = eşit analjezi', '↓ Kaşıntı, PONV, retansiyon → erken yürüyüş'], { dolgu: 'accent-soft', renk: 'accent', satirSinif: 'k' });
            const b = kutuListe(S, 12, 26 + a.h, w, 'ERAS tamamlayıcı yöntemler', ['İntratekal opioidler ERAS’ta yaygın', 'Cerrahi periartiküler LA infiltrasyonu (± adjuvan)', 'Hedef: uyanık, işbirlikçi fizik tedavi'], { dolgu: 'clin-soft', renk: 'clin', satirSinif: 'k' });
            return a.s + b.s;
          }
          const cw = (w - 16) / 2;
          return kutuListe(S, 12, 30, cw, 'Tek taraflı vs Bilateral TKA', ['TKA ağrısı THA’dan şiddetli ve uzundur', 'Bilateral: profilaksiye göre epidural seçilebilir', 'Tek taraflı: perinöral kateter = epidural analjezi', '↓ Kaşıntı, bulantı, retansiyon, ortostatik sersemlik'], { dolgu: 'accent-soft', renk: 'accent', satirSinif: 'k', lh: 21 }).s
            + kutuListe(S, 28 + cw, 30, cw, 'Fizik tedavi & ek analjezi', ['Erken ROM ve yapışıklığı önlemek için uyanık hasta', 'İntratekal opioid + cerrahi periartiküler infiltrasyon', 'Sürekli PNB kateteri taburculuk süresini kısaltır', 'Kateterler 24/7/365 aktif ekip bakımı ister'], { dolgu: 'clin-soft', renk: 'clin', satirSinif: 'k', lh: 21 }).s;
        }
      },
      {
        ad: 'Blok odası & düşme',
        metin: 'ASA standart monitörizasyonlu blok odası ameliyathane gecikmelerini azaltır; alt ekstremite artroplastisi sonrası en büyük kaygı olan düşmelere karşı her merkezde kapsamlı önleme programı şarttır. [[K7 s. 1519–1521]]',
        ciz: (S) => {
          const w = S.w - 24;
          if (S.dar) {
            const a = kutuListe(S, 12, 14, w, 'Blok odası gereksinimleri', ['Yer: preop bekleme / indüksiyon / PACU', 'ASA standart monitörizasyon + geniş malzeme', 'Ameliyathane gecikmelerini en aza indirir'], { dolgu: 'basic-soft', renk: 'basic', satirSinif: 'k' });
            const b = kutuListe(S, 12, 26 + a.h, w, 'Düşme önleme zorunluluğu', ['Alt ekstremite artroplastisinde en büyük kaygı', 'Rejyonal yapılsın ya da yapılmasın her merkezde', 'kapsamlı düşme önleme programı bulunmalıdır'], { dolgu: 'crit-soft', renk: 'crit', satirSinif: 'k' });
            return a.s + b.s;
          }
          const cw = (w - 16) / 2;
          return kutuListe(S, 12, 30, cw, 'Blok odası düzeni (Şekil 38–6)', ['Preop bekleme, indüksiyon veya PACU’da konumlanır', 'ASA standart monitörizasyon zorunludur', 'Rejyonal ekipman için geniş depolama alanı', 'Ameliyathane akış gecikmelerini azaltır'], { dolgu: 'basic-soft', renk: 'basic', satirSinif: 'k', lh: 21 }).s
            + kutuListe(S, 28 + cw, 30, cw, 'Postoperatif düşme önleme', ['Alt ekstremite artroplastisinde en önemli kaygı', 'Rejyonal anestezi uygulansa da uygulanmasa da', 'her merkezde kapsamlı düşme önleme', 'programının bulunması gerekir'], { dolgu: 'crit-soft', renk: 'crit', satirSinif: 'k', lh: 21 }).s;
        }
      }
    ]
  });

  /* ---------- 4) Şezlong (beach-chair) pozisyonu (SEKIL.cizim) ---------- */
  VIZ.kl17b_beachchair = (el) => SEKIL.cizim(el, {
    baslik: 'Omuz cerrahisinde şezlong (beach-chair) pozisyonu',
    giris: 'Şematik çizim. Numaralı noktalara veya listeye dokunarak şezlong pozisyonu, kan basıncı düzeyi ve omuz analjezisi kurallarını inceleyin. [[K7 s. 1521–1522]]',
    gorunumler: [
      {
        ad: 'Yandan görünüm',
        resim: 'img/klinik/17b-beachchair.webp',
        en: 1024,
        boy: 765,
        noktalar: [
          { x: 315, y: 140, ad: 'Baş ve boyun sabitleme', metin: 'Omuz ameliyatları oturur (şezlong) veya daha seyrek lateral dekübit pozisyonda yapılır; şezlong pozisyonu serebral perfüzyonda azalmaya yol açabilir. [[K7 s. 1521]]' },
          { x: 374, y: 148, ad: 'Dış kulak yolu ağzı (beyin düzeyi)', metin: 'Şezlong pozisyonunda körlük, inme ve hatta beyin ölümü bildirilmiştir; kan basıncı mutlaka beyin düzeyinde doğru değerlendirilmelidir. [[K7 s. 1521]]' },
          { x: 479, y: 148, ad: 'Arteriyel transdüser (beyin sapı hizası)', metin: 'Cerrah kontrollü hipotansiyon isterse intraarteriyel kan basıncı monitörizasyonu kullanılmalı ve transdüser beyin sapı düzeyine (dış kulak yolu ağzı) yerleştirilmelidir. [[K7 s. 1521]]' },
          { x: 376, y: 266, ad: 'Omuz cerrahi alanı ve blok/kateter', metin: 'İnterskalen blok (kateterli/katetersiz) idealdir; üst trunkus, supraklaviküler veya supraskapular–aksiller omuz bloğu seçeneklerdir. Doğrudan glenohumeral eklem içi bupivakain infüzyonu kondroliz nedeniyle önerilmez; subakromiyal ya da perinöral kateter 48–72 saat analjezi sağlar. [[K7 s. 1521–1522]]' },
          { x: 428, y: 292, ad: 'Üst kol NIBP manşonu (tercih edilen)', metin: 'Noninvaziv kan basıncı monitörizasyonunda manşon üst kola uygulanmalıdır. [[K7 s. 1521]]' },
          { x: 348, y: 368, ad: 'Gövde yükseltmesi (oturur pozisyon)', metin: 'Oturur (şezlong) pozisyon serebral perfüzyonu azaltabilir; genel anestezi uygulansa bile periferik sinir/brakiyal pleksus bloğu kas gevşemesi ve etkili intraoperatif–postoperatif analjezi sağlar. [[K7 s. 1521–1522]]' },
          { x: 736, y: 492, ad: 'Baldır NIBP uyarısı (+40 mmHg fark)', metin: 'Aynı hastada baldırdan ölçülen sistolik kan basıncı brakiyal ölçümden 40 mmHg daha yüksek olabileceğinden şezlong pozisyonunda manşon baldıra takılmamalıdır. [[K7 s. 1521]]' }
        ]
      }
    ]
  });

  /* ---------- 5) Yehova şahidi kan koruma olgusu ---------- */
  VIZ.kl17b_yehova = (el) => SEKIL.adim(el, {
    baslik: 'Yehova şahidi hastada hemipelvektomi ve kan koruma',
    vb: [640, 265],
    vbDar: [360, 380],
    oto: false,
    adimlar: [
      {
        ad: 'Olgu & doksorubisin',
        metin: '58 y erkek (osteojenik sarkom, hemipelvektomi, preop Hct %47) 2 ay doksorubisin almıştır; >550 mg/m² kümülatif doz, radyoterapi ve siklofosfamid geri dönüşsüz kardiyomiyopati riskini artırır, ayrıca miyelosupresyon gelişebilir. [[K7 s. 1523, 1525]]',
        ciz: (S) => {
          const w = S.w - 24;
          if (S.dar) {
            const a = kutuListe(S, 12, 14, w, 'Özerklik ve vaka profili', ['58 y erkek · osteojenik sarkom · Hct %47', 'Kutsal Kitap yorumu (Elç. İşl. 15:28,29)', 'Hasta özerkliği + sorumluluk feragat belgesi'], { dolgu: 'basic-soft', renk: 'basic', satirSinif: 'k' });
            const b = kutuListe(S, 12, 26 + a.h, w, 'Doksorubisin toksisiteleri', ['Geçici aritmi / ST–T → KKY ve kardiyomiyopati', 'Risk: >550 mg/m², radyoterapi, siklofosfamid', 'Tanı: EKO, radyonüklid anjiyo, biyopsi', 'Diğer toksisite: miyelosupresyon (anemi/PLT/WBC)'], { dolgu: 'crit-soft', renk: 'crit', satirSinif: 'k' });
            return a.s + b.s;
          }
          const cw = (w - 16) / 2;
          return kutuListe(S, 12, 26, cw, 'Olgu ve etik çerçeve', ['58 y erkek Yehova şahidi · hemipelvektomi', '2 aylık kemoterapi (doksorubisin) · Hct %47', 'Kan reddi dini temellidir; özerkliğe saygı şart', 'Feragat belgesiyle sorumluluk sınırlanır'], { dolgu: 'basic-soft', renk: 'basic', satirSinif: 'k', lh: 21 }).s
            + kutuListe(S, 28 + cw, 26, cw, 'Preoperatif doksorubisin riskleri', ['Kardiyak: aritmi, ST–T, geri dönüşsüz KKY', 'Artırıcılar: >550 mg/m², RT, siklofosfamid', 'Tarama: EKO, radyonüklid anjiyo, biyopsi', 'Hematolojik: trombositopeni, lökopeni, anemi'], { dolgu: 'crit-soft', renk: 'crit', satirSinif: 'k', lh: 21 }).s;
        }
      },
      {
        ad: 'Sıvılar & ANH devresi',
        metin: 'Depolanmış otolog kan reddedilirken; kristalloid, hetastarch ve dekstran kabul edilir; albümin/EPO kişisel karardır. Dolaşımla kesintisiz bağlantılı ≤4 ünite ANH ve kan kurtarma bazı hastalarca kabul edilir. [[K7 s. 1523–1524]]',
        ciz: (S) => {
          const w = S.w - 24;
          if (S.dar) {
            const a = kutuListe(S, 12, 12, w, 'Kan ürünleri & sıvılar', ['Ret: ERT, TDP, PLT, depolanmış otolog kan', 'Kabul: kristalloid, hetastarch, dekstran', 'Gri alan: albümin, EPO, Ig, hemofili ürünleri'], { dolgu: 'warn-soft', renk: 'warn', satirSinif: 'k' });
            const b = kutuListe(S, 12, 22 + a.h, w, 'Kesintisiz devre (ANH & kurtarma)', ['Ameliyat hemen öncesi ≤4 ünite kan alınır', 'Torba vücutla kesintisiz bağlantıda kalır', 'Kabul edilen kolloid/kristalloid yerine konur'], { dolgu: 'ok-soft', renk: 'ok', satirSinif: 'k' });
            return a.s + b.s;
          }
          const cw = (w - 16) / 2;
          return kutuListe(S, 12, 26, cw, 'Kabul, gri alan ve ret', ['Kesin ret: tam kan, ERT, TDP, trombosit', 'Kabul: kristalloidler, hetastarch, dekstran', 'Bireysel karar: albümin, EPO (albümin içerir), Ig', 'Depolanmış preop otolog kan yasaktır'], { dolgu: 'warn-soft', renk: 'warn', satirSinif: 'k', lh: 21 }).s
            + kutuListe(S, 28 + cw, 26, cw, 'Kesintisiz bağlantılı ANH (≤4 ünite)', ['Hasta dolaşımıyla sürekli kapalı hat bağlantısı', 'Antikoagülanlı torbada hastanın yanında tutulur', 'Yerine kristalloid / kolloid verilir, gerekince', 'geri infüze edilir; kan kurtarma da aynı ilkededir'], { dolgu: 'ok-soft', renk: 'ok', satirSinif: 'k', lh: 21 }).s;
        }
      },
      {
        ad: 'İntraop koruma & ağrı',
        metin: 'Internal hemipelvektomide masif kanama riski için intraarteriyel ve SVK takılır; kontrollü hipotansiyon/antifibrinolitik düşünülür; postoperatif epidural analjezi kabul edilebilir seçenek sunar. [[K7 s. 1524–1525]]',
        ciz: (S) => {
          const w = S.w - 24;
          if (S.dar) {
            const a = kutuListe(S, 12, 14, w, 'İnvaziv izlem ve kanama azaltma', ['İnternal hemipelvektomi → masif kanama riski', 'İntraarteriyel kateter + santral venöz kateter', 'Kontrollü hipotansiyon ve aprotinin (güncel: TXA)'], { dolgu: 'clin-soft', renk: 'clin', satirSinif: 'k' });
            const b = kutuListe(S, 12, 26 + a.h, w, 'Postoperatif ağrı yönetimi', ['Zihin değiştirici ilaçlardan genellikle kaçınılır', 'Şiddetli ağrıda hekim reçeteli opioid kabul', 'Epidural kateter (opioidli/opioidsiz LA) uygun'], { dolgu: 'accent-soft', renk: 'accent', satirSinif: 'k' });
            return a.s + b.s;
          }
          const cw = (w - 16) / 2;
          return kutuListe(S, 12, 28, cw, 'İntraoperatif koruma ve izlem', ['İnternal rezeksiyonlarda büyük kan kaybı', 'Arteriyel kanül + santral venöz kateter endike', 'Kontrollü hipotansiyon (ve kitapta aprotinin)', 'Hb <5 g/dL: kalp debisi ve DO₂/VO₂ optimizasyonu'], { dolgu: 'clin-soft', renk: 'clin', satirSinif: 'k', lh: 21 }).s
            + kutuListe(S, 28 + cw, 28, cw, 'Postoperatif analjezi seçimi', ['Zihin değiştirici ilaçlardan kaçınma eğilimi', 'Şiddetli ağrıda reçeteli opioidler kabul edilebilir', 'Opioidli veya opioidsiz epidural kateter', 'güvenilir alternatif analjezi sağlar'], { dolgu: 'accent-soft', renk: 'accent', satirSinif: 'k', lh: 21 }).s;
        }
      },
      {
        ad: 'Şiddetli anemi (Hb <5)',
        metin: 'Normovolemi varsa şiddetli anemide viskozite düşer, SVR azalır, atım hacmiyle kalp debisi yükselir, koroner/serebral akım artar, SvO2 düşer ve dilüsyonel koagülopati sızıntı yapabilir. [[K7 s. 1524–1525]]',
        ciz: (S) => {
          const adimlar = [
            ['↓ Viskozite + Vazodilatasyon', '↓ SVR · kan akımı artar', 'basic'],
            ['↑ Atım hacmi → ↑ Kalp debisi', 'KB ve KH görece korunur', 'ok'],
            ['↑ Koroner / serebral akım', 'KAH/karotis darlığı yoksa artar; ↓ SvO₂', 'accent'],
            ['Aşırı anemi sınırı', 'Dilüsyonel koagülopati → yara sızıntısı', 'crit']
          ];
          if (S.dar) {
            let y = 12, s = '';
            adimlar.forEach(([b, m, r]) => {
              const k = kutuListe(S, 12, y, S.w - 24, b, [m], { dolgu: r + '-soft', renk: r, satirSinif: 'k' });
              s += k.s; y += k.h + 10;
            });
            return s;
          }
          let s = '';
          const cw = (S.w - 38) / 2;
          adimlar.forEach(([b, m, r], idx) => {
            const col = idx % 2, row = Math.floor(idx / 2);
            s += kutuListe(S, 12 + col * (cw + 14), 22 + row * 108, cw, b, [m], { dolgu: r + '-soft', renk: r, satirSinif: 'k' }).s;
          });
          return s;
        }
      }
    ]
  });
})();
