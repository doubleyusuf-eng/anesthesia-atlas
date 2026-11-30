(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = { a: 'middle', c: 'b' };
  const kucuk = { a: 'middle', c: 'k' };
  const sec = (id, ad, liste) => ({ id, ad, liste: liste.map(([d, isim]) => ({ d, ad: isim })) });
  const gerilim = { id: 'v', ad: 'Kaynak gerilimi', min: 3000, max: 5000, adim: 100, deger: 5000, birim: 'V' };
  const evreler = sec('evre', 'Bağlantı', [ ['sarj', 'Şarj'], ['ayri', 'Açık devre'], ['bos', 'Deşarj'] ]);
  const plakaMetni = {
    sarj: 'Mavi noktalar elektronları gösterir. Kaynak sol plakaya elektron verirken sağ plakadan aynı miktarda elektron çeker. [[K6 s. 345–346]]',
    ayri: 'Dış yol açıldığında yük plakalar üzerinde kalır. Alan pozitif plakadan negatif plakaya yönelir. [[K6 s. 346–347]]',
    bos: 'Elektronlar negatif plakadan dış yük üzerinden pozitif plakaya gider. Plakalar boşaldıkça alan zayıflar. [[K6 s. 346–347]]',
  };

  VIZ.fk21a_plaka = el => SEKIL.sahne(el, {
    baslik: 'Dielektrikle ayrılan plakalar ve dış devre', vb: [440, 260], vbDar: [360, 260],
    hareket: true, sure: 6, secenek: evreler,
    ciz(S, t, { evre }) {
      const m = S.w / 2, sol = m - 46, sag = m + 46;
      const dolum = evre === 'sarj', acik = evre === 'ayri';
      const u = Math.min(t / 5, 1);
      const q = acik ? 1 : dolum ? 1 - Math.exp(-5 * u) : Math.exp(-5 * u);
      const kol = (x, uc) => [ [x, 107], [x < m ? 32 : S.w - 32, 107], [x < m ? 32 : S.w - 32, 205], [uc, 205] ];
      const a = kol(sol, m - 16), b = kol(sag, m + 16);
      let g = S.cizgi(a) + S.cizgi(b);
      // Eğimli metal yüzeyler; hava aralığındaki oklar yük taşıyıcısı değildir.
      for (const [x, isaret, renk] of [ [sol, '−', 'basic'], [sag, '+', 'clin'] ]) {
        const yuz = [ [x - 10, 70], [x + 10, 50], [x + 10, 144], [x - 10, 164], [x - 10, 70] ];
        g += S.cizgi(yuz.map(([xx,y]) => [xx + 4, y + 2]), { renk, dolgu: renk })
          + S.cizgi(yuz, { renk, dolgu: renk + '-soft' });
        for (let i = 0; i < Math.ceil(q * 4); i++) g += S.t(x, 80 + i * 21, isaret, { ...orta, renk });
      }
      for (const y of [82, 107, 132]) {
        g += '<g opacity="' + q + '">' + S.ok([ [sag - 14, y], [sol + 18, y] ], { renk: 'accent' }) + '</g>';
      }
      const simge = S.w - 40;
      g += S.cizgi([ [simge - 20,25],[simge - 3,25] ]) + S.cizgi([ [simge - 3,14],[simge - 3,36] ])
        + S.cizgi([ [simge + 3,14],[simge + 3,36] ]) + S.cizgi([ [simge + 3,25],[simge + 20,25] ])
        + S.t(simge,54,'Simge',kucuk) + S.t(m, 30, 'Dielektrik (hava)', orta)
        + S.t(sol - 20, 150, '−', { a: 'end', c: 'b', renk: 'basic' })
        + S.t(sag + 23, 150, '+', { c: 'b', renk: 'clin' });
      if (acik) g += S.cizgi([ [m - 16,205], [m + 10,185] ]) + S.daire(m + 16,205,3);
      else if (dolum) g += S.cizgi([ [m - 16,196], [m - 16,214] ], { w: 4 })
        + S.cizgi([ [m + 16,187], [m + 16,223] ], { w: 3 });
      else g += S.cizgi([ [m - 16,205], [m - 12,195], [m - 6,215], [m,195], [m + 6,215], [m + 12,195], [m + 16,205] ]);
      if (!acik && u < 1) {
        const opts = { renk: 'basic', n: Math.ceil(4 * Math.exp(-3 * u)), r: 4 };
        g += S.akis(a, t, { ...opts, ters: dolum }) + S.akis(b, t, { ...opts, ters: !dolum });
      }
      return g + S.t(m, 248, acik ? 'Açık anahtar' : dolum ? 'Doğru gerilim kaynağı' : 'Dış yük', kucuk);
    },
    metin: p => plakaMetni[p.evre],
  });

  function plakaGerilimi(t, kV) {
    if (t < 0.8) return kV * (1 - Math.exp(-5 * t / 0.8)) / (1 - Math.exp(-5));
    if (t <= 1.25) return kV;
    return kV * Math.exp(-5 * (t - 1.25) / 0.75);
  }
  VIZ.fk21a_gerilim = el => SEKIL.grafik(el, {
    baslik: 'Plaka geriliminin zamana göre değişimi', vb: [640, 295], vbDar: [360, 278],
    x: { min: 0, max: 2, ad: 'Zaman (şematik)' },
    y: { min: 0, max: 6, ad: 'Gerilim (kV)', adimlar: [0,3,5] },
    param: [gerilim],
    bolgeler: () => [{ x1: 0, x2: 0.8, ad: 'Şarj', renk: 'basic-soft' }, { x1: 0.8, x2: 1.25, ad: 'Tam dolu', renk: 'paper' }, { x1: 1.25, x2: 2, ad: 'Deşarj', renk: 'clin-soft' }],
    dikey: () => [{ x: 0.8 }, { x: 1.25 }],
    egriler: [{ f: (t,p) => plakaGerilimi(t,p.v / 1000), renk: 'basic' }],
    noktalar: p => [{ x: 1.25, y: p.v / 1000 }],
    okuma: p => 'Kaynağa bağlı plakalar ' + sayi(p.v) + ' V’a kadar şarj olur. Anahtar yüke geçtiğinde gerilim bu değerden azalmaya başlar. [[K6 s. 345–348]]',
  });

  // 5000 V ve 360 J için türetilen örnek kapasitans (F).
  const kapasite = 2 * 360 / 5000 ** 2;
  const enerji = v => kapasite * v ** 2 / 2;
  const sayi = n => n.toLocaleString('tr-TR', { maximumFractionDigits: 4 });
  VIZ.fk21a_kapasitor = (el) => SEKIL.grafik(el, {
    baslik: 'Sabit kapasitans için enerji ve gerilim', vb: [640, 320], vbDar: [360, 300],
    x: { min: 3000, max: 5000, ad: 'Gerilim (V)', adimlar: [3000, 5000] },
    y: { min: 0, max: 360, ad: 'Enerji (J)', adimlar: [0, 360] },
    param: [{ id: 'v', ad: 'Gerilim', min: 3000, max: 5000, adim: 1, deger: 3000, birim: 'V' }],
    egriler: [{ f: enerji, renk: 'accent' }],
    noktalar: ({ v }) => [{ x: v, y: enerji(v) }],
    okuma: ({ v }) => `Seçilen ${sayi(v)} V gerilimde yük <b>${sayi(kapasite * v * 1000)} mC</b>, enerji <b>${sayi(enerji(v))} J</b> olur. Kapasitans (28,8 µF) kitapta verilmez; 5000 V ve 360 J örneğinden E = ½CV² ile türetilmiştir. [[K6 s. 347–348]]`,
  });

  // Her seçim aynı karar ağacını gösterir; renk yalnız izlenen yolu belirtir.
  function icdAgaci(S, yol) {
    const x = S.w * 0.32, sag = S.w * 0.77;
    const dal = (pts, etkin) => S.ok(pts, { renk: etkin ? 'accent' : 'muted', w: etkin ? 3 : 1.6 });
    const karar = (y, yazi) => S.cizgi([ [x,y - 36], [x + 73,y], [x,y + 36], [x - 73,y], [x,y - 36] ], { renk: 'basic', dolgu: 'basic-soft' })
      + S.t(x, y + (Array.isArray(yazi) ? -3 : 5), yazi, kucuk);
    const atp = yol !== 'sok', sok = yol !== 'basarili';
    return S.t(x, 24, 'VT / VF algılandı', orta)
      + dal([ [x,31], [x,55] ], true) + karar(92, ['Programda','önce ATP?'])
      + dal([ [x,128], [x,165] ], atp) + S.t(x + 10,151,'Evet',{ c:'k' })
      + S.kutu(x - 51,166,102,33,{ yazi:'ATP uygula', dolgu:'basic-soft' })
      + dal([ [x,200], [x,225] ], atp) + karar(262, ['Aritmi','sonlandı mı?'])
      + dal([ [x + 73,92], [sag,92], [sag,230] ], !atp)
      + S.t(sag,80,'Hayır',kucuk)
      + dal([ [x + 73,262], [sag - 47,262] ], yol === 'basarisiz')
      + S.t((x + 73 + sag - 47) / 2,249,'Hayır',kucuk)
      + S.kutu(sag - 45,231,90,48,{ yazi:'Şok ver', renk: sok ? 'accent' : 'line', dolgu:'clin-soft' })
      + dal([ [x,298], [x,325] ], !sok) + S.t(x + 11,316,'Evet',{ c:'k' })
      + S.kutu(x - 70,326,140,34,{ yazi:'İzlemi sürdür', dolgu:'ok-soft' });
  }
  VIZ.fk21a_icd = el => SEKIL.adim(el, {
    baslik: 'ICD programının karar dalları', vb: [480,376], vbDar: [360,376],
    adimlar: [
      { ad:'Doğrudan şok', ciz:S => icdAgaci(S,'sok'), metin:'Program doğrudan şok öngörüyorsa cihaz ATP basamağını atlar. [[K6 s. 349]]' },
      { ad:'ATP başarılı', ciz:S => icdAgaci(S,'basarili'), metin:'ATP aritmiyi sonlandırırsa cihaz ritmi izlemeyi sürdürür. [[K6 s. 349]]' },
      { ad:'ATP başarısız', ciz:S => icdAgaci(S,'basarisiz'), metin:'ATP sonrasında ventriküler aritmi sürüyorsa cihaz şok verir. [[K6 s. 349]]' },
    ],
  });

  VIZ.fk21a_devre = el => SEKIL.sahne(el, {
    baslik:'Aktarıcı anahtarın iki konumunda devre', vb:[460,278], vbDar:[360,278], hareket:true,
    secenek:sec('kol','Anahtar', [ ['sarj','Şarj devresi'], ['bos','Deşarj devresi'] ]),
    ciz(S,t,{kol}) {
      const m = S.w / 2, r = S.w - 43, sarj = kol === 'sarj';
      const solRenk = sarj ? 'basic' : 'muted', sagRenk = sarj ? 'muted' : 'clin';
      const tel = (p,renk) => S.cizgi(p,{renk});
      const bobin = (x,y,n,renk,yon) => '<path d="M'+x+' '+y+('q '+(yon * 14)+' 4 0 10').repeat(n)+'" fill="none" stroke="'+S.renk(renk)+'" stroke-width="2.5"/>';
      const sol = [ [78,107], [78,72], [m - 32,72] ], sag = [ [m + 32,72], [r,72], [r,100] ];
      const ortak = [ [m,142], [m,111], [m + (sarj ? -32 : 32),72] ];
      let g = tel(sol,solRenk) + tel(sag,sagRenk) + tel(ortak,'accent')
        + S.daire(m - 32,72,3) + S.daire(m + 32,72,3)
        + S.t(m,28,sarj ? 'Enerji depolanır' : 'Enerji göğse aktarılır',orta)
        + S.t(83,58,'Doğrultucu',kucuk)
        + S.cizgi([ [98,64], [111,72], [98,80], [98,64] ],{dolgu:solRenk,renk:solRenk})
        + tel([ [112,63], [112,81] ],solRenk)
        + bobin(78,107,6,solRenk,-1) + bobin(47,120,3,solRenk,1)
        + tel([ [60,108],[60,166] ],solRenk) + tel([ [64,108],[64,166] ],solRenk)
        + tel([ [47,120],[22,120],[22,150],[47,150] ],solRenk)
        + S.daire(22,135,12,{renk:solRenk}) + S.t(22,140,'∿',kucuk)
        + tel([ [78,167],[78,215],[m,215] ],solRenk)
        + tel([ [m,215],[r,215],[r,192] ],sagRenk)
        + tel([ [m - 18,142],[m + 18,142] ],'accent') + tel([ [m - 18,151],[m + 18,151] ],'accent')
        + tel([ [m,151],[m,215] ],'accent') + bobin(r,100,4,sagRenk,-1)
        + tel([ [r,140],[r,149] ],sagRenk)
        + S.kutu(r - 17,153,34,35,{dolgu:'clin-soft',renk:'clin',r:12})
        + tel([ [r - 14,151],[r + 14,151] ],sagRenk) + tel([ [r - 14,190],[r + 14,190] ],sagRenk)
        + S.t(60,241,'Trafo',kucuk) + S.t(m,241,'Kapasitör',kucuk) + S.t(r - 2,241,'Pedler',kucuk)
        + S.t(r - 16,124,'Bobin',{ a:'end',c:'k' }) + S.t(60,263,'240 V AC',kucuk);
      const akis = (pts,ters) => S.akis(pts,t,{ renk:sarj?'basic':'clin',n:2,r:3.6,ters });
      return g + akis(ortak,sarj) + (sarj ? akis(sol,false) + akis([ [m,215],[78,215],[78,167] ],false)
        : akis(sag,false) + akis([ [r,192],[r,215],[m,215],[m,151] ],false));
    },
    metin:p => p.kol === 'sarj' ? 'Trafo 240 V AC gerilimi 3000–5000 V’a yükseltir. Doğrultucu üzerinden kapasitör şarj olur. [[K6 s. 348]]' : 'Anahtar kapasitörü pedlere bağlar. İndüktör boşalmayı yaklaşık 3 ms’ye yayar ve göğüsten yaklaşık 30 A geçer. [[K6 s. 348]]',
  });

  // 3) Defibrilatör ve ped yerleşimi (SEKIL.cizim)
  VIZ.fk21a_defib = (el) => SEKIL.cizim(el, {
    baslik: 'Eksternal defibrilatör ve yapışkanlı ped yerleşimi',
    giris: 'Ünite, kablo ve iki temas elektrodunu inceleyin. [[K6 s. 347–349]]',
    gorunumler: [{
      ad: 'Önden yerleşim', resim: 'img/fizik/21a-defib.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 170, y: 407, ad: 'Defibrilatör ünitesi', metin: 'Ünite, kontrollü şok için gereken enerjiyi büyük bir kapasitörde depolar. [[K6 s. 348]]' },
        { x: 540, y: 486, ad: 'Ped kablosu', metin: 'Eksternal ünite göğse uygulanan elektrotlar üzerinden deşarj olur. [[K6 s. 348]]' },
        { x: 661, y: 251, ad: 'Üstteki yapışkanlı ped', metin: 'Kendinden yapışkanlı elektrotlar konumlandırma doğruluğunu ve deriyle teması iyileştirir. [[K6 s. 348]]' },
        { x: 831, y: 432, ad: 'Yandaki yapışkanlı ped', metin: 'Elektrodun yanlış yerleştirilmesi deride yanık oluşturabilir. [[K6 s. 349]]' },
      ],
    }],
  });

  const fazlar = sec('faz','Devre durumu',[ ['sarj','Dolum'], ['ileri','Deşarj · ilk faz'], ['geri','Deşarj · ters faz'] ]);
  const fazMetni = {
    sarj:'Doğrultulmuş kaynak plakaları yükler. Sarı oklar pozitif plakadan negatif plakaya yönelen alanı gösterir. [[K6 s. 345–348]]',
    ileri:'Kapasitör boşalırken alan zayıflar. İlk fazda akım bir pedden dokuya girer ve öteki pedden çıkar. [[K6 s. 346–350]]',
    geri:'İkinci fazda çıkış polaritesi değişir. Akım aynı doku yolunu ters yönde izlerken kapasitörde kalan yük azalmayı sürdürür. [[K6 s. 346–350]]',
  };

  VIZ.fk21a_defib3b = el => {
    // Yedek görünüm de ana sahnenin seçimlerini ve gerilim ayarını kullanır.
    let yedek;
    function yedegiCiz() {
      if (!yedek) return;
      const S = SEKIL.yardim(true);
      const faz = el.querySelector('[data-s][aria-pressed="true"]').dataset.s;
      const v = +el.querySelector('input[data-k="v"]').value;
      const q = v / 5000 * (faz === 'geri' ? 0.3 : faz === 'ileri' ? 0.7 : 1);
      let g = S.t(92,32,'Kapasitör',orta) + S.t(268,32,'Doku ve pedler',orta);
      g += S.kutu(52,58,12,100,{dolgu:'basic',renk:'basic'})
        + S.kutu(116,58,12,100,{dolgu:'clin',renk:'clin'})
        + S.kutu(209,87,115,48,{dolgu:'clin-soft',r:20})
        + S.kutu(205,90,9,38,{dolgu:'basic'}) + S.kutu(319,90,9,38,{dolgu:'clin'});
      for (let i = 0; i < Math.ceil(5*q); i++) g += S.ok([ [112,70+i*18],[70,70+i*18] ],{renk:'accent'});
      g += S.t(58,181,'−',orta) + S.t(123,181,'+',orta);
      if (faz !== 'sarj') g += S.ok(faz === 'ileri' ? [ [218,111],[315,111] ] : [ [315,111],[218,111] ],{renk:'clin',w:3});
      yedek.innerHTML = '<svg class="sk-svg" viewBox="0 0 360 198" role="img" aria-label="Plaka alanı ve pedler arasında akım">'+g+'</svg>';
    }
    const kapat = SEKIL.uc(el, {
      baslik:'Açık defibrilatör gövdesi ve elektrotlar arasındaki doku modeli',
      gorus:{ target:[0,0.25,0], dist:2.60, theta:0.10, phi:0.91, fitAspect:1.7, groundR:1.45 },
      secenek:fazlar, param:[gerilim],
      metin:p => fazMetni[p.faz] + ' Seçilen dolum gerilimi ' + sayi(p.v) + ' V. [[K6 s. 348]]',
      yedek:kutu => {
        yedek = kutu;
        const oynat = el.querySelector('.sk-oyn');
        if (oynat) oynat.hidden = true;
        yedegiCiz();
      },
      kur(K,G,A) {
        const { THREE:T, MAT, put, rbox, std, glass } = K;
        const sicak = std(0xb95328), soguk = std(0x27638e), sari = 0xffaf24;
        const v3 = a => new T.Vector3(...a);
        const parca = (x,y,z,w,h,d,mat,r=0.012) => put(G,rbox(w,h,d,r,mat),x,y,z);
        function kablo(noktalar,mat,r=0.012) {
          const yol = new T.CatmullRomCurve3(noktalar.map(v3));
          put(G,new T.Mesh(new T.TubeGeometry(yol,64,r,9,false),mat));
          return yol;
        }
        // Öndeki duvar kaldırılarak iki plaka ve çıkış katı açığa çıkarılmıştır.
        parca(-0.43,0.075,0,0.94,0.13,0.76,MAT.shell,0.04);
        parca(-0.44,0.25,-0.33,0.92,0.36,0.055,MAT.shell2);
        parca(-0.85,0.20,0,0.05,0.25,0.67,MAT.shell2);
        for (const [x,mat] of [ [-0.65,soguk],[-0.36,sicak] ]) {
          parca(x,0.37,0,0.028,0.43,0.39,mat);
          parca(x,0.17,0,0.083,0.08,0.45,MAT.dark);
        }
        parca(-0.50,0.36,0,0.024,0.38,0.36,glass(0xc4e7ee,0.15));
        const alan = [];
        const alanMalzemesi = std(0xbf7900,0.42);
        const govde = new T.CylinderGeometry(0.005,0.005,0.18,10);
        const uc = new T.ConeGeometry(0.021,0.053,12);
        for(const y of [0.25,0.37,0.49]) for(const z of [-0.11,0.11]) {
          const ok = new T.Group();
          put(G,ok,-0.38,y,z);
          put(ok,new T.Mesh(govde,alanMalzemesi),-0.09,0,0,0,0,Math.PI/2);
          put(ok,new T.Mesh(uc,alanMalzemesi),-0.205,0,0,0,0,Math.PI/2);
          alan.push(ok);
        }
        parca(-0.16,0.20,0.04,0.20,0.13,0.37,MAT.dark);
        kablo([ [-0.36,0.27,0.16],[-0.30,0.26,0.20],[-0.23,0.22,0.18] ],sicak);
        kablo([ [-0.65,0.27,-0.17],[-0.60,0.24,-0.25],[-0.23,0.23,-0.13] ],soguk);
        const kaynak = [ [-0.65,0.5,-0.13],[-0.69,0.51,-0.25],[-0.69,0.40,-0.31],[-0.36,0.40,-0.31],[-0.31,0.48,-0.23],[-0.36,0.50,-0.13] ];
        const dolum = kablo(kaynak,MAT.metal,0.009);
        parca(-0.52,0.40,-0.31,0.19,0.11,0.095,MAT.dark);
        for (const [x,mat,pozitif] of [ [-0.65,soguk,false],[-0.36,sicak,true] ]) {
          parca(x,0.142,0.27,0.105,0.012,0.095,mat,0.004);
          parca(x,0.152,0.27,0.067,0.006,0.012,MAT.shell,0.002);
          if (pozitif) parca(x,0.152,0.27,0.012,0.006,0.063,MAT.shell,0.002);
        }
        // İki elektrot ve aralarında akım yolunun görüldüğü saydam doku kesiti.
        parca(0.53,0.16,0,0.66,0.26,0.55,glass(0xd98c83,0.32),0.065);
        const giris = [0.31,0.30,0.16], cikis = [0.74,0.30,-0.16];
        for(const [x,y,z] of [giris,cikis]) {
          parca(x,y,z,0.18,0.026,0.15,MAT.shell);
          parca(x,y + 0.021,z,0.095,0.025,0.055,MAT.dark);
        }
        const ilk = kablo([ [-0.08,0.23,0.17],[0.02,0.19,0.31],[0.18,0.14,0.32],[0.31,0.322,0.16] ],MAT.rubber);
        const doku = kablo([ giris,[0.39,0.185,0.12],[0.59,0.14,-0.02],cikis ],std(0xb86c6a),0.008);
        const son = kablo([ [0.74,0.322,-0.16],[0.65,0.19,-0.37],[0.16,0.15,-0.38],[-0.08,0.23,-0.10] ],MAT.rubber);
        const tanecik = new T.SphereGeometry(0.017,12,8);
        const akim = new T.MeshBasicMaterial({color:0xffba39});
        const akis = [dolum,ilk,doku,son].map(yol => ({
          yol, noktalar:Array.from({length:4},()=>put(G,new T.Mesh(tanecik,akim))),
        }));
        const yon = new T.ArrowHelper(v3([1,0,-0.6]).normalize(),v3([0.42,0.37,0.07]),0.22,sari,0.055,0.045);
        G.add(yon);
        A.etiket('Plaka alanı',[-0.51,0.66,0]);
        const pedEtiketi = A.etiket('Pedler',[0.54,0.45,0]);
        let onceki = '', baslangic = 0;
        return { upd(dt,t,p) {
          if (onceki !== p.faz) { onceki = p.faz; baslangic = t; }
          const u = ((t - baslangic) % 5) / 5;
          const sarj = p.faz === 'sarj', ters = p.faz === 'geri';
          const q = p.v / 5000 * (sarj ? 0.25 + 0.75*u : (ters ? 0.45 : 1) * Math.exp(-0.8*u));
          alan.forEach(ok => ok.scale.set(q,1,1));
          pedEtiketi.el.textContent = sarj ? 'Pedler · akım yok' : ters ? 'Ters akım' : 'İlk akım';
          yon.visible = !sarj;
          yon.position.copy(v3(ters ? [0.64,0.36,-0.07] : [0.42,0.36,0.07]));
          yon.setDirection(v3(ters ? [-1,0,0.6] : [1,0,-0.6]).normalize());
          akis.forEach(({yol,noktalar},k) => noktalar.forEach((nokta,i) => {
            nokta.visible = sarj === (k === 0);
            if (!nokta.visible) return;
            const s = (t * 0.48 + i/noktalar.length) % 1;
            nokta.position.copy(yol.getPointAt(ters ? 1-s : s));
          }));
        }};
      },
    });
    el.addEventListener('click',yedegiCiz);
    el.addEventListener('input',yedegiCiz);
    return () => {
      el.removeEventListener('click',yedegiCiz);
      el.removeEventListener('input',yedegiCiz);
      kapat();
    };
  };

  // Ankrajlar Şekil 21.5'ten; aradaki eğrilik şematik.
  function mono(t) {
    if (t <= 0 || t >= 10) return 0;
    if (t <= 1.5) return 45 * Math.sin(Math.PI * t / 3);
    return 45 * (Math.exp(-0.34*(t-1.5)) - Math.exp(-0.34*8.5)) / (1 - Math.exp(-0.34*8.5));
  }
  const ilkFaz = t => 30 * Math.exp(-0.13 * t);
  const tersFaz = t => -15 * Math.exp(-0.15 * (t - 5));
  VIZ.fk21a_dalga = el => SEKIL.grafik(el, {
    baslik:'Şok akımının zamana göre yönü ve büyüklüğü', vb:[640,320], vbDar:[360,296],
    x:{min:-1,max:11,ad:'Zaman (ms)',adimlar:[0,5,10]},
    y:{min:-20,max:52,ad:'Akım (A)',adimlar:[-15,0,30,45]},
    secenek:sec('kip','Eğriler',[ ['kars','Karşılaştır'],['mono','Monofazik'],['bi','Bifazik'] ]),
    egriler:[{f:mono,renk:'clin',kesik:true,goster:p=>p.kip !== 'bi'}],
    yatay:()=>[{y:0}],
    ek(S,p,X,Y) {
      const etiket = p.kip !== 'bi' ? S.t(X(3.6),Y(38),'200 J',{...kucuk,renk:'clin'}) : '';
      if (p.kip === 'mono') return etiket;
      const pts = [ [X(-1),Y(0)], [X(0),Y(0)] ];
      for(let i=0;i<=50;i++) pts.push([X(i/10),Y(ilkFaz(i/10))]);
      for(let i=50;i<=100;i++) pts.push([X(i/10),Y(tersFaz(i/10))]);
      pts.push([X(10),Y(0)],[X(11),Y(0)]);
      return etiket + S.cizgi(pts,{renk:'basic',w:3}) + S.t(X(7),Y(tersFaz(7))+20,'150 J',{...kucuk,renk:'basic'});
    },
    okuma:p => p.kip === 'mono' ? 'Monofazik örnekte akım yaklaşık 45 A’e yükselir ve yön değiştirmeden azalır. [[K6 s. 350]]' :
      'Bifazik örnekte akım yaklaşık 30 A ile başlar. Yaklaşık 5 ms’de −15 A’ya geçer ve ikinci faz yaklaşık 10 ms’de biter. [[K6 s. 350]]',
  });
})();
