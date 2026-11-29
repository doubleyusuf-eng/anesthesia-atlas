(function () {
  'use strict';
  const VIZ = window.VIZ;

  // Her seçim, o bulguya özgü ilişkiyi ve sonucunu birlikte değiştirir.
  function zincir(S, adlar) {
    const orta = S.w / 2;
    const en = S.dar ? S.w - 32 : 178;
    return adlar.map((ad, i) => {
      const x = S.dar ? orta - en / 2 : 10 + 212 * i;
      const y = S.dar ? 8 + i * 72 : 24;
      const son = i === adlar.length - 1;
      const ok = S.dar ? [[orta, y + 50], [orta, y + 69]] : [[x + en, y + 25], [x + 208, y + 25]];
      return S.kutu(x, y, en, 50, { yazi: ad, renk: son ? 'accent' : 'line', dolgu: son ? 'accent-soft' : 'paper' })
        + (son ? '' : S.ok(ok, { renk: 'accent' }));
    }).join('');
  }
  function dallar(el, baslik, dallar) {
    return SEKIL.sahne(el, {
      baslik, vb: [620, 100], vbDar: [340, 212],
      secenek: { id: 'dal', ad: baslik, liste: dallar.map((d, i) => ({ d: String(i), ad: d.ad })) },
      ciz: (S, t, p) => zincir(S, dallar[p.dal].yol),
      metin: (p) => dallar[p.dal].metin
    });
  }

  VIZ.kl08c_plan = (el) => dallar(el, 'Cerrahi yaklaşımı seçin', [
    { ad: 'Ön servikal', yol: ['Ön servikal girişim', 'Sırtüstü pozisyon', ['Boyun yapılarını', 'koru']], metin: 'Sırtüstü pozisyon anestezi yönetimini kolaylaştırır, ancak hava yolu, özofagus, sinirler ve boyun damarları cerrahi yaralanmaya açıktır. [[K7 s. 1136]]' },
    { ad: 'Transtorasik', yol: ['Torakstan giriş', 'Akciğer ventilasyonu', 'Tek akciğer'], metin: 'Omurgaya göğüs içinden ulaşıldığında tek akciğer ventilasyonu gerekir. [[K7 s. 1136]]' },
    { ad: 'Ön ve arka', yol: ['İlk yaklaşım', ['Ameliyat sırasında', 'yeniden pozisyon'], 'İkinci yaklaşım'], metin: 'Ön ve arka girişim birlikte planlandığında ameliyat sürerken hastanın pozisyonu değiştirilir. [[K7 s. 1136]]' }
  ]);

  VIZ.kl08c_pron = (el) => SEKIL.cizim(el, {
    baslik: 'Yüzüstü hastada baş, göğüs, karın ve kol',
    giris: 'Baş desteğini, göğsün taşıdığı yükü ve karın altındaki boşluğu sırayla inceleyin. [[K7 s. 1137]]',
    gorunumler: [{ ad: 'Yandan', resim: 'img/klinik/08c-pron.webp', en: 1024, boy: 342, kirp: [0, 0, 625, 217],
      noktalar: [
        { x: 71, y: 111, ad: 'Baş yastığı', metin: 'Yüzü aralıklarla kontrol ederek gözlerin, burnun ve kulakların basısız kaldığını doğrulayın. [[K7 s. 1137]]' },
        { x: 253, y: 155, ad: 'Göğüs desteği', metin: 'Göğsün iki yanını paralel destekler taşır, böylece ventilasyon kolaylaşır. [[K7 s. 1137]]' },
        { x: 396, y: 150, ad: 'Serbest karın', metin: 'Karnın serbest kalması epidural venlerdeki basınç artışını hafifletebilir. [[K7 s. 1137]]' },
        { x: 422, y: 106, ad: 'Gövde yanındaki kol', metin: 'Kol gövdenin yanında rahatça tutulabilir veya omuz aşırı abdüksiyona getirilmeden dirsek bükülü uzatılabilir. [[K7 s. 1137]]' }
      ] }]
  });

  VIZ.kl08c_izlem = (el) => dallar(el, 'Omurilik izlem yöntemini seçin', [
    { ad: 'Uyandırma', yol: ['Distraksiyon sonrası', ['Uyandır ve hareketi', 'değerlendir'], ['Hareket korunmuşsa', 'anesteziyi derinleştir']], metin: 'Azot protoksit ve opioid ya da total intravenöz anesteziyle, distraksiyondan sonra motor işlev doğrudan sınanabilir. [[K7 s. 1138]]' },
    { ad: 'Sürekli izlem', yol: [['Somatosensoriyel ve', 'motor potansiyeller'], ['İntravenöz', 'infüzyonlar'], ['Paraliziden ve derin', 'inhalasyondan kaçın']], metin: 'Propofol, opioid veya ketamin infüzyonlarıyla yürütülen sürekli izlem, hastayı ameliyat sırasında uyandırma gereğini ortadan kaldırır. [[K7 s. 1138]]' }
  ]);

  VIZ.kl08c_bulgu = (el) => dallar(el, 'Klinik ipucunu seçin', [
    { ad: 'Amenore ve galaktore', yol: ['Amenore ve galaktore', 'Prolaktin fazlalığı', 'Sekretuar adenom'], metin: 'Vakadaki endokrin bulgular en sık sekretuar adenom tipi olan prolaktin salgılayan adenoma uyar. [[K7 s. 1138–1141]]' },
    { ad: 'Görme alanı kaybı', yol: [['İki temporal alanda', 'görme kaybı'], 'Bitemporal hemianopsi', 'Kiazma basısı'], metin: 'Temporal alanların iki taraflı kaybı, optik kiazmanın kitle tarafından sıkıştırılmasıyla açıklanır. [[K7 s. 1141]]' },
    { ad: 'Hormon kaybı', yol: ['Normal dokuya bası', ['Gonadotropinler', 'ardından GH'], ['Ardından ACTH', 'son olarak TSH']], metin: 'Sağlam dokunun basısında hormon yetersizlikleri genellikle bu sırayla gelişir. [[K7 s. 1141]]' },
    { ad: 'Ani kötüleşme', yol: ['Bez içine kanama', ['Hipofiz', 'apopleksisi'], ['Dolaşım kararsızlığı', 've hipoglisemi']], metin: 'Nadir görülen apopleksi hızla genişleyen kitle bulguları ve akut panhipopitüitarizm ile seyredebilir. [[K7 s. 1141]]' }
  ]);

  VIZ.kl08c_adenom = (el) => dallar(el, 'Hormon ve gelişim evresini seçin', [
    { ad: 'ACTH', yol: [['ACTH salgılayan', 'adenom'], 'Cushing hastalığı', ['Glukoz toleransında', 'bozulma']], metin: 'Cushing hastalığında glukoz toleransı genellikle bozulsa da belirgin diyabet hastaların %20’sinden azında görülür. [[K7 s. 1141]]' },
    { ad: 'GH · epifiz açık', yol: ['Puberte öncesi', 'Tüm iskelette büyüme', 'Gigantizm'], metin: 'Büyüme hormonu fazlalığı epifizler kapanmadan önce tüm iskelette aşırı büyümeye yol açar. [[K7 s. 1141]]' },
    { ad: 'GH · epifiz kapalı', yol: ['Erişkin', ['Yumuşak doku ve', 'uç bölgelerde büyüme'], ['Akromegali', 'Zor entübasyon']], metin: 'Mandibula ve yumuşak dokulardaki büyümenin eşlik ettiği akromegalide en ciddi anestezi sorunu trakeal entübasyon güçlüğüdür. [[K7 s. 1141]]' }
  ]);

  VIZ.kl08c_sella = (el) => SEKIL.cizim(el, {
    baslik: 'Sfenoid sinüs, sella tabanı ve hipofiz',
    giris: 'Sinüs boşluğundan hipofize doğru ilerlerken aradaki kemik sınırı bulun. [[K7 s. 1139–1140]]',
    gorunumler: [{ ad: 'Kemik model', resim: 'img/klinik/08c-sella.webp', en: 1024, boy: 512, kirp: [300, 56, 390, 285],
      noktalar: [
        { x: 468, y: 247, ad: 'Sfenoid sinüs', metin: 'Transsfenoidal girişimde cerrah sellaya sfenoid sinüsün tavanından ulaşır. [[K7 s. 1140]]' },
        { x: 528, y: 183, ad: 'Sella tabanı', metin: 'Sinüs tavanının geçilmesiyle ulaşılan sella tabanı bezin altındaki kemik sınırdır. [[K7 s. 1139–1140]]' },
        { x: 530, y: 154, ad: 'Hipofiz', metin: 'Beyne sapıyla bağlanan hipofiz sfenoid kemikteki sella turcicaya oturur. [[K7 s. 1139]]' }
      ] }]
  });

  VIZ.kl08c_yol = (el) => dallar(el, 'Kitle özelliğini seçin', [
    { ad: 'Çap <10 mm', yol: ['Küçük tümör', ['Genellikle', 'transsfenoidal'], ['Sfenoid sinüsten', 'sella tabanına']], metin: 'Kitap çapı 10 mm’den küçük tümörler için genellikle transsfenoidal yaklaşımı tarif eder. [[K7 s. 1140]]' },
    { ad: 'Belirgin suprasellar uzanım', yol: ['Suprasellar uzanım', 'Belirgin yayılım', 'Bifrontal kraniyotomi'], metin: 'Kitap, daha büyük tümörler ve belirgin suprasellar uzanım gösteren kitleler için bifrontal kraniyotomiyi anlatır. [[K7 s. 1140]]' },
    { ad: 'Vakadaki çap', yol: ['10 mm', ['Küçük tümör ölçütü', '10 mm’nin altı'], ['Suprasellar uzanımı', 'sorgula']], metin: 'Vakadaki çap tam 10 mm’dir. [[K7 s. 1138]] Kitabın küçük tümör için verdiği ölçüt bu sınır değeri içermez. [[K7 s. 1140]]' }
  ]);

  VIZ.kl08c_surec = (el) => SEKIL.adim(el, {
    baslik: 'Transsfenoidal rezeksiyonda anestezinin evreleri', vb: [620, 100], vbDar: [340, 212], oto: false,
    adimlar: [
      { ad: 'Hazırlık', metin: 'İndüksiyon öncesi genellikle intravenöz antibiyotik ve 100 mg hidrokortizon verilir. [[K7 s. 1142]]', ciz: S => zincir(S, ['İndüksiyon öncesi', 'Antibiyotik profilaksisi', ['Glukokortikoid desteği', 'Hidrokortizon 100 mg']]) },
      { ad: 'Diseksiyon', metin: 'Mikroskop altında hareketsizlik etkin nöromüsküler blokla sağlanır. [[K7 s. 1142]]', ciz: S => zincir(S, ['Mikroskopik cerrahi', 'Nöromüsküler blok', 'Hareketsizlik']) },
      { ad: 'Duranın kapatılması', metin: 'Lomber dren, cerrahi görüşe katkısının yanında dura kapatıldıktan sonra BOS kaçağı olasılığını azaltabilir. [[K7 s. 1142]]', ciz: S => zincir(S, ['Lomber dren', ['Kafa içi basınçta', 'azalma'], ['Kapanış sonrası', 'daha az kaçak olasılığı']]) },
      { ad: 'Derlenme', metin: 'Diabetes insipidus en sık ameliyat sonrasında ortaya çıkar ve genellikle geçicidir. [[K7 s. 1140]]', ciz: S => zincir(S, ['Ameliyat sonrası', ['Diabetes insipidus', '%40’a kadar'], 'Genellikle geçici']) }
    ]
  });
})();
