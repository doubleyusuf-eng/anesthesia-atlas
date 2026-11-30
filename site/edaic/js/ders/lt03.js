(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.lt03_tarama = (el) => SEKIL.grafik(el, {
    baslik: 'İlk üç saatte önerilen en az kristalloid hacminin ağırlıkla ilişkisi',
    vb: [640, 285], vbDar: [360, 260],
    x: {min: 40, max: 120, ad: 'Hesapta kullanılan ağırlık (kg)', adimlar: [40, 60, 80, 100, 120]},
    y: {min: 0, max: 4, ad: 'Kristalloid (L)', adimlar: [0, 1, 2, 3, 4]},
    param: [{id: 'kg', ad: 'Ağırlık', min: 40, max: 120, adim: 1, deger: 70, birim: 'kg'}],
    egriler: [{f: kg => kg * 0.030, renk: 'basic', ad: '30 mL/kg', adYer: 0.72}],
    noktalar: p => [{x: p.kg, y: p.kg * 0.030, renk: 'clin'}],
    ek: (S, p, X, Y) => S.cizgi([ [X(40), Y(p.kg * 0.030)], [X(p.kg), Y(p.kg * 0.030)], [X(p.kg), Y(0)] ], {renk: 'clin', kesik: true, w: 1.5}),
    okuma: p => 'Sepsise bağlı hipoperfüzyon veya septik şokta ' + p.kg + ' kg için ilk 3 saatte önerilen başlangıç hacmi en az <b>' + (p.kg * 0.030).toLocaleString('tr-TR') + ' L</b> kristalloiddir (koşullu öneri). [[L08 s. 18]] Gerçek ağırlık kullanılır. BKİ >30 kg/m² ise ideal veya düzeltilmiş ağırlık da seçilebilir. Hacim gereksinimi sık aralıklarla yeniden değerlendirilir. [[L08 s. 18]]'
  });

  // Her olguda kararın iki olası sonucu görünür. Seçili olgunun yolu vurgulanır.
  function karar(S, olgu) {
    const orta = S.w / 2, yarim = S.dar ? 144 : 165;
    const kol = S.w / 4, gen = S.dar ? 170 : 246;
    const merkez = 74, alt = 136, sonuc = 203;
    let svg = S.cizgi([ [orta, 12], [orta + yarim, merkez], [orta, alt], [orta - yarim, merkez], [orta, 12] ],
      {renk: 'basic', dolgu: 'basic-soft'});
    svg += S.t(orta, merkez - (olgu.soru.length - 1) * 9 + 5, olgu.soru, {a: 'middle', c: 'b', lh: 18});
    [olgu.evet, olgu.hayir].forEach((etiket, i) => {
      const x = i ? orta + kol : orta - kol;
      const secili = i === olgu.yol, renk = secili ? 'clin' : 'muted';
      svg += S.ok([ [orta, alt], [orta, 151], [x, 151], [x, sonuc - 3] ], {renk, kesik: !secili, w: secili ? 3 : 1.5});
      svg += S.t(x + (i ? -9 : 9), 181, i ? 'Hayır' : 'Evet', {a: i ? 'end' : 'start', c: 'k', renk});
      svg += S.kutu(x - gen / 2, sonuc, gen, 58, {renk, dolgu: secili ? 'clin-soft' : 'paper', yazi: etiket, yc: 'b k'});
    });
    return svg;
  }

  function kararSekli(el, baslik, olgular) {
    return SEKIL.adim(el, {baslik, vb: [640, 275], vbDar: [360, 275], oto: false,
      adimlar: olgular.map(o => ({ad: o.ad, metin: o.metin, ciz: S => karar(S, o)}))});
  }

  const acil = {
    soru: ['Septik şok veya', 'kuvvetle muhtemel /', 'kesin sepsis?'],
    evet: ['Hemen başla', 'İdeal süre ≤1 saat'], hayir: ['Olasılığı hızla', 'değerlendir']
  };
  const kusku = {
    soru: ['Şoksuz hastada', 'hızlı inceleme sonrası', 'kuşku sürüyor mu?'],
    evet: ['İlk kuşkudan', 'itibaren ≤3 saat'], hayir: ['Düşük olasılıkta', 'ertele, yakından izle']
  };
  VIZ.lt03_enfeksiyon = (el) => kararSekli(el, 'Enfeksiyon olasılığı ve şoka göre antimikrobiyal tedavi', [
    {...acil, ad: 'Septik şok', yol: 0, metin: 'Olası, kuvvetle muhtemel veya kesin septik şokta antimikrobiyal tedaviye hemen, ideal olarak tanımadan itibaren bir saat içinde başlanır. Şoksuz ama kuvvetle muhtemel veya kesin sepsiste de aynı zamanlama geçerlidir. [[L08 s. 22–23]]'},
    {...acil, ad: 'Şoksuz, olası sepsis', yol: 1, metin: 'Sepsis yalnızca olasıysa ve şok yoksa enfeksiyöz ve enfeksiyon dışı nedenler hızla araştırılır. [[L08 s. 22–23]]'},
    {...kusku, ad: 'Kuşku sürüyor', yol: 0, metin: 'Şoksuz olası sepsiste hızlı inceleme sonrasında kuşku sürüyorsa ilk sepsis kuşkusundan itibaren üç saat içinde antimikrobiyal verilmesi önerilir. [[L08 s. 22–23]]'},
    {...kusku, ad: 'Düşük olasılık', yol: 1, metin: 'Şok yoksa ve enfeksiyon olasılığı düşükse yakın izlem altında antimikrobiyal tedavi ertelenebilir. [[L08 s. 22–23]]'}
  ]);

  VIZ.lt03_dolasim = (el) => kararSekli(el, 'Septik şokta vazopresör gereksinimine göre ilaç eklenmesi', [
    {ad: 'Norepinefrin altında', soru: ['Norepinefrin', 'gereksinimi', 'artıyor mu?'], evet: ['Vazopressin ekle'], hayir: ['OAB ve perfüzyonu', 'izlemeyi sürdür'], yol: 0,
      metin: 'İlk vazopresör norepinefrindir. Gereken doz giderek artıyorsa vazopressin eklenmesi koşullu olarak önerilir. [[L08 s. 41]]'},
    {ad: 'İki vazopresör altında', soru: ['İki ilaca rağmen', 'OAB hedefin', 'altında mı?'], evet: ['Epinefrin ekle'], hayir: ['OAB ve perfüzyonu', 'izlemeyi sürdür'], yol: 0,
      metin: 'Norepinefrin ve vazopressine rağmen OAB yetersizse epinefrin eklenmesi koşullu olarak önerilir. Vazopressin bulunmuyorsa epinefrin doğrudan norepinefrine eklenebilir. [[L08 s. 41]]'}
  ]);

  VIZ.lt03_solunum = (el) => SEKIL.cizim(el, {
    baslik: 'Yüksek akımlı nazal kanülün hastadaki yerleşimi',
    giris: 'Sepsise bağlı akut hipoksemik solunum yetersizliğinde PaO₂/FiO₂ <200 veya SpO₂/FiO₂ <235 ise konvansiyonel oksijen yerine yüksek akımlı nazal kanül önerilir. [[L08 s. 47]]',
    gorunumler: [{ad: 'Nazal arayüz', resim: 'img/literatur/03-kanul.webp', en: 1024, boy: 683, noktalar: [
      {x: 586, y: 279, ad: 'Nazal uçlar', metin: 'Yüksek akımlı gaz hastaya nazal kanülle ulaştırılır. [[L08 s. 47–48]]'},
      {x: 372, y: 493, ad: 'Gaz iletim hortumu', metin: 'Yüksek akımlı sistem konvansiyonel oksijen tedavisine göre daha yüksek akım ve oksijen fraksiyonu sağlayabilir. [[L08 s. 48]]'}
    ]}]
  });

  const bobrek = {soru: ['Akut böbrek hasarında', 'kesin replasman', 'endikasyonu var mı?'],
    evet: ['Sürekli veya aralıklı', 'yöntem seç'], hayir: ['Rutin replasman', 'başlama']};
  VIZ.lt03_destek = (el) => kararSekli(el, 'Sepsiste akut böbrek hasarı ve renal replasman kararı', [
    {...bobrek, ad: 'Kesin endikasyon yok', yol: 1, metin: 'Sepsis veya septik şoka akut böbrek hasarı eşlik ettiğinde, kesin endikasyon yoksa renal replasman başlanmaması önerilir (koşullu, orta kanıt). [[L08 s. 56]]'},
    {...bobrek, ad: 'Replasman gerekiyor', yol: 0, metin: 'Akut böbrek hasarı nedeniyle renal replasman gerekiyorsa sürekli veya aralıklı yöntem kullanılabilir (koşullu, düşük kanıt). [[L08 s. 56]]'}
  ]);

  VIZ.lt03_iyilesme = (el) => SEKIL.cizim(el, {
    baslik: 'Taburculuk sonrasında gözetimli yürüme çalışması',
    giris: 'Sepsis yatışında 48 saatten uzun invaziv mekanik ventilasyon alan sağkalanlara taburculuk sonrasında fiziksel rehabilitasyon sunulması önerilir (koşullu, düşük kanıt). [[L08 s. 62]]',
    gorunumler: [{ad: 'Yürüme çalışması', resim: 'img/literatur/03-rehabilitasyon.webp', en: 1024, boy: 683, noktalar: [
      {x: 617, y: 606, ad: 'Adım çalışması', metin: 'Yürüme çalışması fiziksel rehabilitasyona bir örnektir. Programın biçimi ve yoğunluğu hastanın gereksinimlerine göre değişebilir. [[L08 s. 62]]'},
      {x: 269, y: 180, ad: 'Fizyoterapist', metin: 'Rehabilitasyon hizmetinin süresi ve uygulanma biçimi yerel olanaklara ve hastaya göre belirlenir. [[L08 s. 62]]'}
    ]}]
  });
})();
