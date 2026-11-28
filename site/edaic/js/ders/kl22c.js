(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = { a: 'middle', c: 'b' };
  function resim(el, id, dosya, baslik, boy, koordinatlar, giris) {
    return SEKIL.cizim(el, { baslik, giris,
      gorunumler: [{ ad: baslik, en: 1024, boy, resim: dosya,
        noktalar: koordinatlar.map(([x, y, ad], i) => ({ x, y, ad, metin: KL22C_OKUMA[id][i] })) }]
    });
  }
  VIZ.kl22c_oturus = el => resim(el, 'oturus', 'img/klinik/22c-oturus.webp', 'Oturur pozisyonda fleksiyon', 936, [
    [300,365,'Lomber fleksiyon'], [535,384,'Dirseğin uylukta desteği']
  ], 'Fleksiyonla giriş için kullanılabilen aralık genişler. [[K7 s. 1817–1819]]');
  VIZ.kl22c_giris = el => resim(el, 'giris', 'img/klinik/22c-giris.webp', 'Paramedian pencere, arkadan görünüm', 683, [
    [510,277,'Üst spinöz çıkıntı'], [613,429,'Alt vertebranın laminası'], [599,331,'Paramedian iğne']
  ], 'İğnenin orta hatta göre yönünü ve alt laminayla komşuluğunu inceleyin. [[K7 s. 1821–1823]]');
  VIZ.kl22c_uclar = el => resim(el, 'uclar', 'img/klinik/22c-uclar.webp', 'Spinal iğnelerin uçları', 512, [
    [759,95,'Quincke · açık kesici uç'], [657,265,'Whitacre · yan açıklık'], [651,423,'Sprotte · uzun yan açıklık']
  ], 'Kesici ucun terminal açıklığını kalem uçların yan açıklıklarıyla karşılaştırın. [[K7 s. 1824]]');

  function secimli(el, id, ad, secenekler, yukseklik, ciz) {
    return SEKIL.sahne(el, {
      baslik: ad, vb: [560, yukseklik], vbDar: [340, yukseklik],
      secenek: { id: 'durum', ad, liste: secenekler.map((ad,i) => ({ ad, d: String(i) })) },
      ciz: (S,t,p) => ciz(S, Number(p.durum)),
      metin: p => KL22C_OKUMA[id][Number(p.durum)]
    });
  }
  function kutu(S, y, ad, vurgu) {
    return S.kutu(16,y,S.w-32,39,{ yazi:ad, dolgu:vurgu?'accent-soft':'paper', renk:vurgu?'accent':'line' });
  }
  VIZ.kl22c_temas = el => secimli(el,'temas','Kemik temasında engeli ve düzeltmeyi seçin',
    ['Orta hat · yüzeysel','Orta hat · derin','Paramedian · yüzeysel','Paramedian · derin'],184,(S,i) => {
      const engel = ['Alt spinöz çıkıntı','Üst spinöz çıkıntı veya lamina','Alt laminanın medial bölümü','Alt laminanın lateral bölümü'][i];
      const duzeltme = ['İğneyi yeniden yönlendir','Orta hattı kontrol et, yönü değiştir','Yukarı, gerekirse biraz laterale','Orta hatta doğru, hafif kraniyale'][i];
      const ortaX = S.w/2;
      return kutu(S,5,i < 2?'Orta hat girişi':'Paramedian giriş') +
        S.ok([[ortaX,45],[ortaX,62]],{renk:'accent'}) + kutu(S,64,engel,true) +
        S.ok([[ortaX,105],[ortaX,125]],{renk:'accent'}) + kutu(S,128,duzeltme);
    });

  VIZ.kl22c_barisite = el => secimli(el,'barisite','Pozisyonu değiştirin',
    ['Baş aşağı','Baş yukarı','Yan yatış'],225,(S,i) => {
      const yon = [['Sefale','Kaudale'],['Kaudale','Sefale'],['Alt tarafa','Üst tarafa']][i];
      const x = S.w/2;
      const sol = x-80, sag = x+80;
      return S.t(sol,26,'Hiperbarik',orta) + S.t(sag,26,'Hipobarik',orta) +
        S.ok([[sol,49],[sol,116]],{renk:'clin',w:4}) + S.ok([[sag,116],[sag,49]],{renk:'basic',w:4}) +
        S.t(sol,146,yon[0],orta) + S.t(sag,146,yon[1],orta) +
        kutu(S,171,'İzobarik → enjeksiyon düzeyi',true);
    });

  VIZ.kl22c_sure = el => secimli(el,'sure','Sade mepivakain dozu',
    ['30 mg','45 mg','60 mg'],176,(S,i) => {
      const vakit = [[1,2],[1.5,3],[2,3.5]][i];
      const konum = h => 38+(S.w-76)*(h-1)/2.5;
      const [bas,son] = vakit.map(konum);
      const saat = h => String(h).replace('.',',')+' sa';
      return kutu(S,5,'Duyusal düzey · '+['T9','T6','T5'][i],true) +
        S.t(S.w/2,77,'Bildirilen süre aralığı',orta) +
        S.cizgi([[konum(1),110],[konum(3.5),110]],{renk:'line',w:3}) +
        S.cizgi([[bas,110],[son,110]],{renk:'accent',w:8}) +
        S.daire(bas,110,6,{dolgu:'paper',renk:'accent'}) + S.daire(son,110,6,{dolgu:'paper',renk:'accent'}) +
        S.t(bas,145,saat(vakit[0]),orta) + S.t(son,145,saat(vakit[1]),orta);
    });

  VIZ.kl22c_hedef = el => secimli(el,'hedef','Hiperbarik ilaçta hedef ve konum',
    ['Eyer bloğu','Sefalik yayılım','Tek taraflı blok'],187,(S,i) => {
      const yazi = [
        ['Oturarak enjeksiyon','3–5 dakika oturarak','Alt lomber ve sakral sinirler'],
        ['Oturarak enjeksiyon','Hemen sırtüstü','Torakolomber eğriye yayılım'],
        ['Ameliyat tarafı altta','Yaklaşık 5 dakika yan yatış','Altta daha yoğun ve yüksek blok']
      ][i];
      const x = S.w/2;
      return kutu(S,5,yazi[0]) + S.ok([[x,45],[x,63]],{renk:'accent'}) +
        kutu(S,65,yazi[1]) + S.ok([[x,106],[x,125]],{renk:'accent'}) + kutu(S,128,yazi[2],true);
    });
})();
