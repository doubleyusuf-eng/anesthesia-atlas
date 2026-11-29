(function () {
  'use strict';
  const VIZ = window.VIZ;

  function blok(S, x, y, w, baslik, satirlar, o = {}) {
    const h = 30 + 18 * satirlar.length;
    let s = S.kutu(x, y, w, h, { dolgu: o.dolgu || 'clin-soft', renk: o.renk || 'clin', soluk: false });
    s += S.t(x + 12, y + 21, baslik, { c: 'b', renk: o.baslikRenk });
    satirlar.forEach((l, j) => { s += S.t(x + 12, y + 43 + 18 * j, l, { c: 'k' }); });
    return { s, h };
  }

  /* ---------- 1) Anestezi teknikleri karşılaştırması ---------- */
  const IND = {
    opioid: {
      ad: 'Yüksek doz opioid',
      renk: 'warn', dolgu: 'warn-soft',
      doz: ['Fentanil: 50–100 mcg/kg', 'Sufentanil: 15–25 mcg/kg'],
      art: ['Halotan depresyonundan kaçınır', 'Sufentanil daha erken uyanır'],
      risk: ['12–24 sa solunum depresyonu', 'Farkındalık / rijidite / ileus', 'Korunmuş LV’de HT’yi tutamaz'],
      cap: 'Saf yüksek doz opioid tekniği 12–24 saat solunum depresyonu, artmış farkındalık, kas rijiditesi ve uzamış ileus yapar; benzodiazepinle kombinasyonu hipotansiyon ve miyokard depresyonuna yol açabilir. [[K7 s. 842]]'
    },
    tiva: {
      ad: 'TIVA / TCI',
      renk: 'accent', dolgu: 'accent-soft',
      doz: ['Propofol: 0,5–1,5 mg/kg + 25–100 mcg/kg/dk', 'TCI hedef: 1,5–2 mcg/mL', 'Fentanil 5–7 mcg/kg veya remi 0,25–1 mcg/kg/dk'],
      art: ['Hızlı iyileşme (fast-track)', 'Erken ekstübasyon, kısa YBÜ', 'Derinlik hızlı değişir'],
      risk: ['Remifentanil sonrası', 'postop analjezi gerekir'],
      cap: 'Kısa etkili TIVA ve TCI (hedef kan propofol 1,5–2 mcg/mL) erken ekstübasyon, kısa YBÜ kalışı ve erken taburculukla fast-track yönetimini destekler; remifentanil kesilince postoperatif analjezi gerekir. [[K7 s. 842]]'
    },
    karma: {
      ad: 'Karma İV / inhalasyon',
      renk: 'ok', dolgu: 'ok-soft',
      doz: ['Midazolam 0,05 mg/kg ön sedasyon', 'Propofol 0,5–1,5 veya etomidat 0,1–0,3', 'Volatil 0,5–1,5 MAC + düşük opioid'],
      art: ['1–6 sa erken ekstübasyon', 'İskemik miyokart koruması', 'Fentanil ≤15 / sufentanil ≤5 mcg/kg'],
      risk: ['N₂O hava kabarcığını büyütür', '(genellikle kullanılmaz)'],
      cap: 'Karma İV–inhalasyon tekniğinde izofluran veya sevofluran (0,5–1,5 MAC) iskemik miyokardı korur ve 1–6 saatte ekstübasyona izin verir; N₂O hava kabarcıklarını genişlettiği için kullanılmaz. [[K7 s. 842–843]]'
    },
    ketamin: {
      ad: 'Ketamin–midazolam',
      renk: 'basic', dolgu: 'basic-soft',
      doz: ['Bolus: ketamin 1–2 + midazolam 0,05–0,1', 'İdame: 1,3–1,5 + 0,065–0,075 mg/kg/sa', '(veya propofol / volatil ile)'],
      art: ['Kırılgan hastada stabil hemodinami', 'Güvenilir amnezi ve analjezi', 'Minimal solunum depresyonu'],
      risk: ['Uyarı sonrası HT olursa', 'propofol / opioid / β-bloker / volatil'],
      cap: 'Ketamin–midazolam kombinasyonu hemodinamik bozukluğu olan kırılgan hastalarda stabil hemodinami, güvenilir amnezi/analjezi ve nadir psikotomimetik yan etki sunar. [[K7 s. 844]]'
    }
  };
  VIZ.kl04c_induksiyon = (el) => SEKIL.sahne(el, {
    baslik: 'Kalp cerrahisinde anestezi teknikleri',
    vb: [640, 290], vbDar: [360, 460],
    secenek: { id: 't', ad: 'Teknik', liste: Object.keys(IND).map((d) => ({ d, ad: IND[d].ad })) },
    ciz: (S, t, p) => {
      const x = IND[p.t], W = S.w;
      let s = S.rozet(W / 2, 22, x.ad, { dolgu: x.dolgu, renk: x.renk });
      if (S.dar) {
        const b1 = blok(S, 10, 48, W - 20, 'İndüksiyon ve idame dozları', x.doz, { dolgu: 'paper', renk: 'line' });
        const b2 = blok(S, 10, 58 + b1.h, W - 20, 'Üstünlükler', x.art, { dolgu: 'ok-soft', renk: 'ok' });
        const b3 = blok(S, 10, 68 + b1.h + b2.h, W - 20, 'Dikkat / Sakıncalar', x.risk, { dolgu: 'warn-soft', renk: 'warn' });
        s += b1.s + b2.s + b3.s;
      } else {
        const w = (W - 40) / 3;
        s += blok(S, 10, 54, w, 'Dozlar', x.doz, { dolgu: 'paper', renk: 'line' }).s;
        s += blok(S, 20 + w, 54, w, 'Üstünlükler', x.art, { dolgu: 'ok-soft', renk: 'ok' }).s;
        s += blok(S, 30 + 2 * w, 54, w, 'Dikkat / Sakıncalar', x.risk, { dolgu: 'warn-soft', renk: 'warn' }).s;
        s += S.kutu(10, 204, W - 20, 64, { dolgu: 'clin-soft', renk: 'clin' });
        s += S.t(24, 228, 'Kardiyak indüksiyon ilkesi: ajan değil kademeli dozlama belirleyicidir', { c: 'b' });
        s += S.t(24, 250, 'Bilinç kaybı → airway → idrar sondası → entübasyon (>%20 düşüşte vazopresör)', { c: 'k m' });
      }
      if (S.dar) {
        s += S.kutu(10, 368, W - 20, 74, { dolgu: 'clin-soft', renk: 'clin' });
        s += S.t(22, 392, ['Kardiyak indüksiyon ilkesi:', 'Ajan değil kademeli uyaran sınaması belirler', '>%20 KB düşüşünde vazopresör'], { c: 'k' });
      }
      return s;
    },
    metin: (p) => IND[p.t].cap
  });

  /* ---------- 2) Heparin doz-yanıt eğrisi (Şekil 22-14) ---------- */
  VIZ.kl04c_heparin = (el) => SEKIL.grafik(el, {
    baslik: 'Heparin doz–yanıt eğrisi (Şekil 22–14)',
    vb: [640, 340], vbDar: [380, 370],
    x: { min: 100, max: 600, ad: 'ACT (sn)', adimlar: [100, 200, 300, 400, 500, 600] },
    y: { min: 0, max: 7.5, ad: 'Heparin (mg/kg)', adimlar: [0, 2, 4, 6] },
    param: [
      { id: 'a', ad: 'Başlangıç ACT (A)', min: 100, max: 150, adim: 5, deger: 120, birim: 'sn' },
      { id: 'b', ad: 'Heparin sonrası ACT (B)', min: 280, max: 520, adim: 10, deger: 380, birim: 'sn' },
      { id: 'h', ad: 'İlk heparin dozu', min: 2.5, max: 4.5, adim: 0.5, deger: 3.5, birim: 'mg/kg' },
      { id: 't', ad: 'Hedef ACT (C)', min: 400, max: 500, adim: 20, deger: 460, birim: 'sn' }
    ],
    egriler: [{
      f: (x, p) => Math.max(0, p.h * (x - p.a) / Math.max(1, p.b - p.a)),
      ad: 'A–B doğrusu', renk: 'accent'
    }],
    noktalar: (p) => {
      const ek = p.h * (p.t - p.a) / Math.max(1, p.b - p.a);
      return [
        { x: p.a, y: 0, ad: 'A (Bazal)' },
        { x: p.b, y: p.h, ad: 'B (İlk doz)' },
        { x: p.t, y: Math.min(7.2, ek), ad: 'C (Hedef)' }
      ];
    },
    dikey: (p) => [{ x: 400, ad: '400 sn eşiği' }],
    okuma: (p) => {
      const egim = p.h / Math.max(1, p.b - p.a);
      const hedefDoz = egim * (p.t - p.a);
      const ekDoz = Math.max(0, hedefDoz - p.h);
      const durum = p.b < 400 ? 'ACT <400 sn: ek heparin gerekir (+100 ünite/kg veya eğriden C−B farkı).' : 'ACT ≥400 sn: KPB için yeterli eşik aşıldı.';
      return `<b>${durum}</b> Şekil 22–14’e göre hedef ${p.t} sn için toplam ~${hedefDoz.toFixed(2)} mg/kg, yani <b>ek ~${ekDoz.toFixed(2)} mg/kg</b> heparin öngörülür; baypas sonunda en son ACT üzerinden protamin için kalan heparin etkinliği okunur. [[K7 s. 845]][[K7 s. 850–851]]`;
    }
  });

  /* ---------- 3) KPB kanülasyon resmi (SEKIL.cizim) ---------- */
  VIZ.kl04c_kanulasyon = (el) => SEKIL.cizim(el, {
    baslik: 'KPB kanülasyon yerleri ve devre bağlantısı',
    giris: 'Şematik çizim. Kanüllerin, klemplerin ve KPB devre bileşenlerinin yerleşimini incelemek için numaralı noktalara dokunun. [[K7 s. 847–852]]',
    gorunumler: [{
      ad: 'Kalp ve KPB devresi',
      resim: 'img/klinik/04c-kpb-devre.webp',
      en: 1024, boy: 765,
      noktalar: [
        { x: 355, y: 255, ad: 'Arteriyel giriş kanülü (çıkan aorta)', metin: 'Genellikle önce çıkan aortaya yerleştirilir; sistolik KB 90–100 mmHg’ye düşürülür, hiç hava kabarcığı kalmamalıdır ve jet akımı diseksiyon ya da innominat akıma yol açabilir. [[K7 s. 847]]' },
        { x: 282, y: 294, ad: 'Aort çapraz klempi', metin: 'Çıkan aortaya arteriyel giriş kanülünün proksimalinde konur; ağır aort yetersizliğinde acil klemp ve kardiyopleji gerekebilir. [[K7 s. 848]][[K7 s. 852]]' },
        { x: 294, y: 344, ad: 'Antegrad kardiyopleji kateteri', metin: 'Aort çapraz klempinin proksimalindeki aort kökünden koroner dolaşıma kardiyopleji verir. [[K7 s. 852]]' },
        { x: 268, y: 456, ad: 'İki aşamalı venöz kanül (RA + IVC)', metin: 'Sağ atriyal apendiksten konur; bir açıklığı sağ atriyumda, diğer ucu inferior vena kavadadır (KABG ve aort kapak için genellikle yeterlidir). [[K7 s. 847–848]]' },
        { x: 196, y: 476, ad: 'Retrograd kardiyopleji kateteri', metin: 'Sağ atriyumdan koroner sinüse ilerletilerek miyokarda retrograd kardiyopleji sağlar. [[K7 s. 852]]' },
        { x: 912, y: 650, ad: 'Venöz rezervuar', metin: 'KPB başlatıldığında düzey yükselmeli ve akım artırılmalıdır; düzey düşerse kanül yeri, klemp, kıvrılma veya hava kilidi kontrol edilir. [[K7 s. 848]]' },
        { x: 912, y: 474, ad: 'Ana pompa', metin: 'Erişkinde akım kademeli 2–2,5 L/dk/m² (50–60 mL/kg/dk) düzeyine çıkarılır; 20°C derin hipotermide 1,2 L/dk/m² yeterli olabilir. [[K7 s. 849]][[K7 s. 851]]' },
        { x: 912, y: 336, ad: 'Membran oksijenatör / ısı değiştirici', metin: 'KPB sırasında %0,5–0,75 izofluran oksijenatörden verilebilir; yeniden ısıtmada giriş kanı çekirdekten >2°C sıcak olmamalıdır. [[K7 s. 854]]' },
        { x: 912, y: 198, ad: 'Arteriyel hat filtresi', metin: 'Giriş hattı basıncı <300 mmHg kalmalıdır; >300 mmHg tıkalı filtre, hat tıkanması veya aort diseksiyonunu gösterebilir. [[K7 s. 850]]' }
      ]
    }]
  });

  /* ---------- 4) KPB başlatma ve uyarı eşikleri ---------- */
  const BAS_AD = ['Başlatma sırası', 'Dönüş & boşalma', 'Basınç hedefleri', 'Hat & lab izlemi'];
  const BAS_METIN = [
    'Kanüller sabitlenip ACT onaylanınca ana pompa çalıştırılır; yeterli arteriyel giriş akımı görülünce venöz klemp açılır ve akım kademeli artırılır. [[K7 s. 848]]',
    'Rezervuar düzeyi düşerse unutulmuş klemp, kıvrılma, hava kilidi veya kanül yeri kontrol edilir; tam KPB’de kalp boşalmazsa malpozisyon veya aort yetersizliği düşünülür. [[K7 s. 848]]',
    'Başlangıç hemodilüsyonuyla OAB 30–40 mmHg’ye inebilir (akım + vazopresör); <30 mmHg kalıcı düşüşte aort diseksiyonu, >100–110 mmHg’de akım azaltma / volatil / vazodilatör uygulanır. [[K7 s. 849–850]]',
    'Arteriyel giriş basıncı <300 mmHg, SvO₂ ≥%70, Hct ≥%20 tutulur; ACT başlangıçta ve her 20–30 dk’da ölçülür, kardiyopleji hiperkalemisi furosemidle tedavi edilir. [[K7 s. 850]]'
  ];
  VIZ.kl04c_baslatma = (el) => SEKIL.adim(el, {
    baslik: 'KPB başlatma ve baypasta uyarı eşikleri',
    vb: [640, 290], vbDar: [360, 440], oto: false,
    ortak: (S, ak) => {
      let s = '';
      const w = S.dar ? 165 : 145;
      BAS_AD.forEach((ad, k) => {
        const on = k === ak;
        const x = S.dar ? 10 + (k % 2) * 175 : 8 + k * 158, y = S.dar ? 8 + Math.floor(k / 2) * 46 : 12;
        s += S.kutu(x, y, w, 36, { yazi: ad, dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2.4 : 1.5 });
        if (!S.dar && k < 3) s += S.ok([[x + w + 2, y + 18], [x + 14 + w, y + 18]], { renk: 'muted' });
      });
      return s;
    },
    adimlar: BAS_AD.map((ad, i) => ({
      ad, metin: BAS_METIN[i],
      ciz: (S) => {
        const W = S.w, y0 = S.dar ? 112 : 70;
        if (i === 0) {
          return S.dar
            ? blok(S, 10, y0, W - 20, 'Başlatma akışı', ['1. Kanüller sabit + ACT ≥400–480 sn', '2. Ana KPB pompasını çalıştır', '3. Arteriyel giriş akımını doğrula', '4. Venöz klempi aç ve akımı artır'], { dolgu: 'ok-soft', renk: 'ok' }).s
            : blok(S, 10, y0, W - 20, 'Güvenli KPB başlatma sırası', ['1) Kanüller sabit ve hava yok · ACT >400–480 sn onaylı', '2) Ana pompa çalıştırılır ve arteriyel giriş akımı doğrulanır', '3) Venöz klemp açılır → rezervuar düzeyi yükselir → akım 2–2,5 L/dk/m² artırılır'], { dolgu: 'ok-soft', renk: 'ok' }).s;
        }
        if (i === 1) {
          return S.dar
            ? blok(S, 10, y0, W - 20, 'Zayıf dönüş / Kalp distansiyonu', ['Rezervuar düşerse: klemp, kıvrılma,', 'hava kilidi, kanül yeri bak + akım ↓', 'Kalp boşalmazsa: venöz malpozisyon', 'veya ciddi aort yetersizliği → acil klemp'], { dolgu: 'warn-soft', renk: 'warn' }).s
            : blok(S, 10, y0, 295, 'Zayıf venöz dönüş (rezervuar ↓)', ['Kanül yeri, unutulmuş klemp, kıvrılma', 've hava kilidi ara; akımı azalt,', 'kan veya kolloid ekle'], { dolgu: 'warn-soft', renk: 'warn' }).s
            + blok(S, 325, y0, 305, 'Kalp boşalmıyor / distansiyon', ['Venöz kanül malpozisyonu veya', 'beklenmedik ağır aort yetersizliği', '→ gerekirse acil klemp + kardiyopleji'], { dolgu: 'crit-soft', renk: 'crit' }).s;
        }
        if (i === 2) {
          return S.dar
            ? blok(S, 10, y0, W - 20, 'OAB = Pompa akımı × SVR', ['Başlangıç 30–40 mmHg: hemodilüsyon', '<30 mmHg kalıcı: aort diseksiyonu ara!', 'Erişkin hedefi: 65–80 mmHg', '20–25°C derin hipotermi: 30 mmHg', '>100–110 mmHg: akım ↓ / volatil / VD'], { dolgu: 'clin-soft', renk: 'clin' }).s
            : blok(S, 10, y0, 295, 'Düşük OAB (<30–40 mmHg)', ['Başlangıç 30–40: ani hemodilüsyon', '<30 kalıcı: Aort diseksiyonu → KPB dur!', 'Sağ radiyalde innominat → yalancı HT'], { dolgu: 'crit-soft', renk: 'crit' }).s
            + blok(S, 325, y0, 305, 'Hedef & Yüksek OAB (>100–110)', ['Erişkin hedef: 65–80 mmHg (akım 2–2,5)', '>110 mmHg: diseksiyon / beyin kanaması', 'Tedavi: akım ↓, volatil ↑, klevidipin/NP'], { dolgu: 'warn-soft', renk: 'warn' }).s;
        }
        return S.dar
          ? blok(S, 10, y0, W - 20, 'Baypas içi güvenlik sınırları', ['Giriş hattı basıncı <300 mmHg', 'SvO₂ < %70 / asidoz / oligüri: düşük akım', 'ACT her 20–30 dk (soğuma yarı ömrü ↑)', 'Hct < %20 inmemeli · K⁺ ↑ → furosemid'], { dolgu: 'basic-soft', renk: 'basic' }).s
          : blok(S, 10, y0, W - 20, 'KPB sırası monitörizasyon ve uyarı eşikleri', ['Arteriyel giriş basıncı <300 mmHg (>300 ise tıkalı filtre / obstrüksiyon / diseksiyon)', 'SvO₂ <%70, ilerleyici asidoz veya oligüri → yetersiz pompa akımı', 'ACT her 20–30 dk · Hct genelde <%20 düşürülmez · hiperkalemi → furosemid · glukoz'], { dolgu: 'basic-soft', renk: 'basic' }).s;
      }
    }))
  });

  /* ---------- 5) Hipotermik KPB'de α-stat vs pH-stat ---------- */
  VIZ.kl04c_gaz = (el) => SEKIL.sahne(el, {
    baslik: 'Hipotermik KPB’de α-stat ve pH-stat yönetimi',
    vb: [640, 280], vbDar: [360, 420],
    secenek: { id: 'm', ad: 'Kan gazı yönetimi', liste: [
      { d: 'n', ad: '37°C Normotermi' },
      { d: 'a', ad: '25°C · α-stat (düzeltilmemiş)' },
      { d: 'p', ad: '25°C · pH-stat (düzeltilmiş)' }
    ] },
    ciz: (S, t, p) => {
      const W = S.w;
      const v = {
        n: { bas: '37°C Normotermik Bazal', pco2: '40 mmHg', ph: '7,40', co2ek: 'Hayır', cbf: 'Normal eşleşmiş', oto: 'Korunur', not: 'Ölçüm sıcaklığı hastayla aynıdır (37°C).', d: 'clin-soft', r: 'clin' },
        a: { bas: '25°C · α-stat (Erişkinde kural)', pco2: '~23 mmHg (25°C’de)', ph: '7,60 (25°C’de)', co2ek: 'Hayır (toplam CO₂ sabit)', cbf: 'Düşük/metabolizmaya uyumlu', oto: 'Korunur', not: 'Histidin α-imidazol elektronötralitesi korunur; emboli yükü artmaz.', d: 'ok-soft', r: 'ok' },
        p: { bas: '25°C · pH-stat (DHCA hazırlığı)', pco2: '40 mmHg (düzeltilmiş)', ph: '7,40 (düzeltilmiş)', co2ek: 'Evet (CO₂ eklenebilir)', cbf: 'Tüketime göre aşırı artar', oto: 'Bozulur (basınca bağımlı)', not: 'DHCA öncesi homojen soğuma sağlar; erişkinde beyne ateromatöz emboli taşıyabilir.', d: 'warn-soft', r: 'warn' }
      }[p.m];
      let s = S.rozet(W / 2, 22, v.bas, { dolgu: v.d, renk: v.r });
      if (S.dar) {
        s += blok(S, 10, 52, W - 20, 'Hasta sıcaklığında kan gazı', [`PaCO₂: ${v.pco2}`, `pH: ${v.ph}`, `Oksijenatöre CO₂: ${v.co2ek}`], { dolgu: 'paper', renk: 'line' }).s;
        s += blok(S, 10, 178, W - 20, 'Serebral dolaşım etkisi', [`Serebral kan akımı: ${v.cbf}`, `Otoregülasyon: ${v.oto}`, v.not], { dolgu: v.d, renk: v.r }).s;
      } else {
        s += blok(S, 10, 56, 300, 'Kan gazı ve CO₂ içeriği', [`PaCO₂ (hasta T): ${v.pco2}`, `pH (hasta T): ${v.ph}`, `Oksijenatöre CO₂: ${v.co2ek}`], { dolgu: 'paper', renk: 'line' }).s;
        s += blok(S, 330, 56, 300, 'Serebral fizyoloji ve klinik', [`Serebral kan akımı: ${v.cbf}`, `Otoregülasyon: ${v.oto}`], { dolgu: v.d, renk: v.r }).s;
        s += S.kutu(10, 186, W - 20, 72, { dolgu: 'clin-soft', renk: 'clin' });
        s += S.t(24, 212, v.not, { c: 'b' });
        s += S.t(24, 236, 'Soğudukça Kw azalır (pKw ↑); 25°C’de pH 7,60’ta [H⁺]/[OH⁻] oranı 37°C’dekiyle aynıdır.', { c: 'k m' });
      }
      return s;
    },
    metin: (p) => p.m === 'a'
      ? 'α-stat erişkinde kuraldır: oksijenatöre CO₂ eklenmez, histidin α-imidazol yük dengesi ve serebral otoregülasyon korunur. [[K7 s. 853–854]]'
      : p.m === 'p'
        ? 'pH-stat sıcaklığa göre düzeltme yapıp PaCO₂’yi 40 mmHg ve pH’yi 7,40 tutmak için CO₂ ekleyebilir; DHCA öncesi homojen soğumaya yardım etse de erişkinde beyne ateromatöz emboliyi artırabilir. [[K7 s. 853]]'
        : '37°C’de PaCO₂ 40 mmHg ve pH 7,40 olan kan 25°C’ye soğuduğunda toplam CO₂ içeriği değişmeden ~23 mmHg PaCO₂ ve 7,60 pH olur. [[K7 s. 852–853]]'
  });

  /* ---------- 6) Anestezi ve serebral koruma ---------- */
  const KOR_AD = ['Anestezi ve ısı', 'Nörolojik risk', 'Mekanik koruma', 'DHCA ve ilaçlar'];
  const KOR_METIN = [
    'Hipotermi (<34°C) potensi artırır ama yeniden ısıtmada farkındalık riski doğar; oksijenatörden %0,5–0,75 izofluran veya İV ajan sürdürülür, giriş kanı çekirdekten >2°C sıcak olmamalıdır. [[K7 s. 854]]',
    'İlk haftada nörodavranışsal defisit %80’e ulaşsa da çoğu geçicidir; ≥8 haftada %20–25 defisit ve %2–6 inme görülür. [[K7 s. 854–855]]',
    'Açık kalpte de-airing, baş aşağı, vent, CO₂ alanı ve TEE; koroner baypasta az aort manipülasyonu, dikişsiz cihaz ve en duyarlı/özgül yöntem epiaortik EKO kullanılır. [[K7 s. 855]]',
    'DHCA öncesi metilprednizolon 30 mg/kg + mannitol 0,5 g/kg + başa buz uygulanabilir; nimodipin, remasemid, pegorgotein, tiyopental, propofol, klometiyazol ve tirilazad yararlı bulunmamıştır. [[K7 s. 855]]'
  ];
  VIZ.kl04c_koruma = (el) => SEKIL.adim(el, {
    baslik: 'Baypasta anestezi ve serebral koruma adımları',
    vb: [640, 270], vbDar: [360, 410], oto: false,
    ortak: (S, ak) => {
      let s = '';
      const w = S.dar ? 165 : 145;
      KOR_AD.forEach((ad, k) => {
        const on = k === ak;
        const x = S.dar ? 10 + (k % 2) * 175 : 8 + k * 158, y = S.dar ? 8 + Math.floor(k / 2) * 46 : 12;
        s += S.kutu(x, y, w, 36, { yazi: ad, dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2.4 : 1.5 });
      });
      return s;
    },
    adimlar: KOR_AD.map((ad, i) => ({
      ad, metin: KOR_METIN[i],
      ciz: (S) => {
        const W = S.w, y0 = S.dar ? 112 : 70;
        const ic = [
          ['%0,5–0,75 izofluran (ayrılmadan önce azalt)', 'veya TIVA / midazolam / opioid infüzyonu', 'Yeniden ısıtmada terleme = hipotalamik yanıt', 'Giriş kanı – çekirdek farkı ≤ 2°C'],
          ['1. hafta defisit: ≤%80 (çoğu geçici)', '≥8 hafta defisit: %20–25 · İnme: %2–6', 'Risk: emboli, kombine kapak+KABG,', 'ileri yaş, serebrovasküler hastalık'],
          ['De-airing + baş aşağı + vent + CO₂ alanı', 'TEE ile kalan hava · dikişsiz anastomoz', 'Az aort klempi / manipülasyonu', 'Epiaortik EKO: en duyarlı ve en özgül'],
          ['DHCA: metilprednizolon 30 mg/kg,', 'mannitol 0,5 g/kg, başa buz (göz hariç)', 'Başarısız: nimodipin, remasemid,', 'pegorgotein, tiyopental, propofol, tirilazad']
        ][i];
        return blok(S, 10, y0, W - 20, KOR_AD[i], ic, { dolgu: i === 1 ? 'warn-soft' : 'clin-soft', renk: i === 1 ? 'warn' : 'clin' }).s;
      }
    }))
  });

  /* ---------- 7) KPB sonlandırılması ve 6 ayrılma önkoşulu ---------- */
  const AYR_AD = ['Yeniden ısıtma', 'Ritim & hava tahliyesi', '6 ayrılma ilkesi'];
  const AYR_METIN = [
    'Çok erken ısıtma korumayı kaldırır; aşırı hızlı ısıtma çekirdekte yeniden düşme, beyin hipertermisi ve gaz kabarcığına yol açar; vazodilatör ve minimal ejeksiyon ısıtmayı hızlandırır. [[K7 s. 855–856]]',
    'Klemp öncesi lidokain 100–200 mg + MgSO₄ 1–2 g, VF’de 5–10 J defibrilasyon; baş aşağı pozisyon, TEE ve IMA greftini gözeterek akciğer şişirmeyle hava çıkarılır. [[K7 s. 856]]',
    'Çekirdek ≥37°C, stabil ritim (AV blokta K⁺ bak), KH 80–100/dk, pH ≥7,20 / Ca²⁺ normal / K⁺ ≤5,5 mEq/L, Hct ideal >%22 (ultrafiltrasyon), %100 O₂ ventilasyon ve monitör kalibrasyonu sağlanmalıdır. [[K7 s. 856–857]]'
  ];
  VIZ.kl04c_ayrilma = (el) => SEKIL.adim(el, {
    baslik: 'KPB sonlandırılması ve ayrılma önkoşulları',
    vb: [640, 290], vbDar: [360, 420], oto: false,
    ortak: (S, ak) => {
      let s = '';
      const w = S.dar ? 108 : 194;
      AYR_AD.forEach((ad, k) => {
        const on = k === ak;
        const x = S.dar ? 10 + k * 116 : 12 + k * 210;
        s += S.kutu(x, 12, w, 36, { yazi: ad, dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2.4 : 1.5 });
      });
      return s;
    },
    adimlar: AYR_AD.map((ad, i) => ({
      ad, metin: AYR_METIN[i],
      ciz: (S) => {
        const W = S.w, y0 = 66;
        if (i === 0) {
          return blok(S, 10, y0, W - 20, 'Kontrollü yeniden ısıtma', [
            'Çok erken başlama → hipotermik korumayı kaldırır',
            'Çok hızlı ısıtma → sıcaklık gradyanı / yeniden soğuma',
            'Beyin hipertermisi ve gaz çözünürlüğü ↓ → gaz kabarcığı',
            'Hızlandırıcılar: vazodilatör ve minimal ejeksiyon'
          ], { dolgu: 'warn-soft', renk: 'warn' }).s;
        }
        if (i === 1) {
          return blok(S, 10, y0, W - 20, 'Ritim ve sol kalp havasının boşaltılması', [
            'Klemp açılmadan: lidokain 100–200 mg + MgSO₄ 1–2 g',
            'Isınırken VF gelişirse: 5–10 J doğrudan defibrilasyon',
            'Baş aşağı pozisyon + TEE ile kalan hava denetimi',
            'Cerrah gözetiminde akciğer şişirme (IMA greftine dikkat)'
          ], { dolgu: 'basic-soft', renk: 'basic' }).s;
        }
        return blok(S, 10, y0, W - 20, 'Ayrılma öncesi 6 zorunlu ölçüt', [
          '1) Çekirdek sıcaklık ≥ 37°C',
          '2) Stabil ritim / atriyal senkron pacing (AV blokta K⁺ ölç)',
          '3) Kalp hızı 80–100 atım/dk (SVT’de kardiyoversiyon)',
          '4) pH ≥7,20 · iyonize Ca²⁺ normal · K⁺ ≤5,5 mEq/L',
          '5) İdeal Hct >%22 (<%22 tek başına transfüzyon değil; ultrafiltrasyon)',
          '6) %100 O₂ ventilasyon açık · tüm monitörler kalibre'
        ], { dolgu: 'ok-soft', renk: 'ok' }).s;
      }
    }))
  });
})();
