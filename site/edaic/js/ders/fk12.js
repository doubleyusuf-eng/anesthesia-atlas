(function () {
  'use strict';
  const VIZ = window.VIZ;
  const sec = (ad, liste) => ({ id: 'secim', ad, liste: liste.map(([d, ad]) => ({ d, ad })) });
  const nokta = (x, y, ad, metin) => ({ x, y, ad, metin });
  const boyut = { vb: [360, 232], vbDar: [360, 232], hareket: true };
  const tr = v => v.toLocaleString('tr-TR', { maximumFractionDigits: 1 });
  const ajanlar = { Sevofluran: [21, 58.6], Halotan: [32, 50.2], İzofluran: [33, 48.5], Desfluran: [88.5, 22.8] };
  const oran = { id: 'oran', ad: 'Hazne akımı / baypas akımı', min: 0, max: 2, adim: 0.1, deger: 0.2 };
  const etiket = (S, x, y, ad) => S.t(x, y, ad, { a: 'middle', c: 'k b' });
  function bicim(S, d, dolgu = 'none', kenar = 'muted', w = 2) {
    return `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(kenar)}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  }
  function boru(S, yol, w = 15) {
    return S.cizgi(yol, { renk: 'muted', w }) + S.cizgi(yol, { renk: 'basic-soft', w: w - 3 });
  }
  function akis(S, yol, t, renk = 'basic', n = 7, hiz = 0.22) {
    return n ? S.akis(yol, t, { renk, n, hiz, r: 3 }) : '';
  }

  VIZ.fk12_denge = el => SEKIL.sahne(el, {
    ...boyut, baslik: 'Sıvı yüzeyinde molekül alışverişi',
    secenek: sec('Kap', [ ['acik', 'Açık şişe'], ['kapali', 'Kapalı kapta denge'] ]),
    ciz(S, t, p) {
      const kapali = p.secim === 'kapali';
      let s = bicim(S, 'M128 52 V82 C128 99 88 97 88 123 V201 Q88 214 102 214 H220 Q234 214 234 201 V123 C234 97 194 99 194 82 V52', 'basic-soft');
      s += bicim(S, 'M91 158 Q121 151 161 157 T231 157 V200 Q231 211 220 211 H102 Q91 211 91 200Z', 'warn-soft', 'warn');
      for (let i = 0; i < 36; i++) {
        const x = 100 + (i % 12) * 11 + 2 * Math.sin(i + t);
        s += S.daire(x, 168 + Math.floor(i / 12) * 15 + 2 * Math.cos(i - t), 3, { dolgu: 'warn', renk: 'warn' });
      }
      s += bicim(S, 'M124 52 H132 M190 52 H198', 'none', 'muted', 5);
      if (kapali) s += bicim(S, 'M122 49 V39 Q122 35 127 35 H195 Q200 35 200 40 V49Z', 'muted');
      for (let i = 0; i < 5; i++) {
        const yol = kapali ? [ [105+i*22,155], [119+i*18,118], [137+i*10,68], [130+i*17,116], [119+i*22,155] ] :
          [ [105+i*22,155], [118+i*19,119], [138+i*11,78], [138+i*11,49], [86+i*41,12] ];
        s += akis(S, yol, t+i, 'warn', 2, 0.19);
      }
      return s + etiket(S, 288, 115, 'Buhar') + etiket(S, 289, 184, 'Sıvı') +
        bicim(S, 'M240 110 H259 M240 179 H259', 'none', 'line');
    },
    metin: p => p.secim === 'acik' ? 'Yüzeyden ayrılan moleküller şişenin ağzından çevreye yayılır. [[K6 s. 211–212]]' :
      'Dengede yüzeyden ayrılan ve sıvıya dönen moleküllerin hızları eşittir. Buharın parsiyel basıncı SVP’ye ulaşır. [[K6 s. 212]]',
  });

  VIZ.fk12_konum = el => SEKIL.sahne(el, {
    ...boyut, baslik: 'Taze gaz girişi ve vaporizatörün konumu',
    secenek: sec('Yerleşim', [ ['vic','Devre içi · VIC'], ['voc','Devre dışı · VOC'] ]),
    ciz(S,t,p) {
      const ic = p.secim === 'vic', x = ic ? 186 : 65;
      const giris = [ [13,95], [125,95] ], ileri = [ [125,95], [125,60], [251,60], [269,95] ];
      const geri = [ [269,95], [251,165], [125,165], [125,95] ];
      const y = ic ? 60 : 95;
      let s = boru(S, giris) + boru(S, ileri) + boru(S, geri) + boru(S, [ [269,95],[302,95],[302,118] ]);
      s += akis(S,giris,t) + akis(S,ileri,t,ic ? 'basic' : 'clin') + akis(S,geri,t,'clin');
      s += akis(S,ic ? [ [x,60],[251,60],[269,95],[302,95],[302,118] ] : [ [x,95],[125,95] ],t,'clin');
      s += bicim(S,'M301 117 C293 112 277 131 277 153 Q277 167 292 159 Q301 155 301 145Z M305 117 C314 112 329 131 329 153 Q329 167 314 159 Q305 155 305 145Z','clin-soft','clin');
      s += `<g transform="translate(${x} ${y})">` + bicim(S,'M-22 -7 Q-22 -13 -14 -13 H14 Q22 -13 22 -7 V28 Q22 34 16 34 H-16 Q-22 34 -22 28Z','paper') +
        bicim(S,'M-18 16 Q-8 12 2 16 T18 16 V28 H-18Z','warn-soft','warn') + bicim(S,'M-9 -14 V-21 H9 V-14Z','muted') + '</g>';
      return s + etiket(S,x,y-31,'Vaporizatör') + etiket(S,48,151,'Taze gaz') + etiket(S,190,198,'Solunum devresi') + etiket(S,304,184,'Hasta');
    },
    metin: p => p.secim === 'vic' ? 'Gaz devreye girer, ardından vaporizatörden geçip hastaya ulaşır. [[K6 s. 212–213]]' : 'Vaporizatör taze gaza devreye girişten önce buhar katar. [[K6 s. 212–213]]',
  });

  function bolunme(S,t,r) {
    const pay = r/(1+r);
    const ust = [ [60,83],[81,55],[274,55],[298,83] ];
    const alt = [ [60,83],[86,103],[99,135],[259,135],[274,104],[298,83] ];
    let s = bicim(S,'M73 91 Q73 78 86 78 H270 Q283 78 283 91 V191 Q283 204 270 204 H86 Q73 204 73 191Z','paper');
    s += bicim(S,'M77 169 Q126 162 180 169 T279 169 V191 Q279 200 268 200 H88 Q77 200 77 191Z','warn-soft','warn');
    for (const x of [122,158,194,230]) {
      s += bicim(S,`M${x} 186 v-64 q4 -4 8 0 v64Z`,'warn-soft','warn');
      for (let y=129; y<183; y+=7) s += bicim(S,`M${x+1} ${y+4} l6 -4`,'none','warn',1);
    }
    s += boru(S,ust) + boru(S,[ [14,83],[60,83] ]) + boru(S,[ [298,83],[345,83] ]);
    s += bicim(S,'M60 77 L89 96 L102 114 M57 89 L79 108 L88 119 M255 112 L269 98 L295 77 M269 118 L280 109 L301 89');
    s += akis(S,[ [14,83],[60,83] ],t) + akis(S,ust,t,'basic',Math.round(15*(1-pay))) + akis(S,alt,t,'basic',Math.round(15*pay));
    if (r) s += akis(S,[ [162,160],[177,143],[255,137],[274,104],[298,83],[345,83] ],t,'warn',Math.ceil(8*pay));
    return s + akis(S,[ [298,83],[345,83] ],t,'basic',4) + etiket(S,180,34,'Baypas %'+tr(100*(1-pay))) + etiket(S,179,226,'Hazne %'+tr(100*pay));
  }
  VIZ.fk12_bolunme = el => SEKIL.sahne(el, {
    ...boyut, baslik: 'Taze gazın iki kola bölünmesi', param: [oran],
    ciz: (S,t,p) => bolunme(S,t,p.oran),
    metin: p => 'Giren taze gazın %'+tr(100*p.oran/(1+p.oran))+' kadarı fitillerin üzerinden geçer. İki kol çıkışta birleşir. [[K6 s. 213–214]]',
  });

  VIZ.fk12_plenum3b = el => {
    let yedek, sonParam;
    function yedekCiz() {
      if (yedek && sonParam) {
        yedek.innerHTML = '<svg viewBox="0 0 360 232" role="img" aria-label="Baypas ve fitilli haznede akım payları">' +
          bolunme(SEKIL.yardim(true), 0, sonParam.oran) + '</svg>';
      }
    }
    return SEKIL.uc(el, {
      baslik: 'Değişken baypaslı vaporizatörün içindeki akım',
      gorus: { target: [0,.43,0], dist: 2.45, theta: .14, phi: 1.32, fitAspect: 1.75 },
      param: [oran], secenek: sec('20 °C’de ajan', Object.keys(ajanlar).filter(a => a !== 'Desfluran').map(a => [a,a])),
      yedek: kutu => {
        yedek = kutu;
        const oynatma = el.querySelector('.sk-oyn');
        if (oynatma) oynatma.hidden = true;
        yedekCiz();
      },
      metin(p) {
        sonParam = p; yedekCiz();
        const svp = ajanlar[p.secim][0], hazne = p.oran/(1+p.oran);
        const buhar = hazne * svp / (101.3 - svp);
        return `${p.secim} için SVP ${tr(svp)} kPa’dır. [[K6 s. 216–217]] Mavi noktalar taze gazı, kehribar noktalar fitillerden katılan buharı gösterir. 101,3 kPa’da doygun hazne varsayımıyla çıkışta hacimce %${tr(100*buhar/(1+buhar))} ajan bulunur. [[K6 s. 212–214]]`;
      },
      kur(K,G) {
        const { THREE:T, put, MAT, glass, std, cylG } = K;
        const kutu = (w,h,d,m,x,y,z) => put(G,new T.Mesh(new T.BoxGeometry(w,h,d),m),x,y,z);
        const govde = glass(0xc6e4eb,.16), sivi = glass(0xedaa44,.70), fitil = std(0xc9af85,.94);
        kutu(.99,.05,.48,MAT.dark,0,.045,0);
        kutu(.95,.09,.43,sivi,0,.115,0);
        for (const z of [-.23,.23]) kutu(.98,.50,.012,govde,0,.32,z);
        for (const x of [-.48,.48]) kutu(.016,.50,.46,govde,x,.32,0);
        // İki yan port taşıyıcı gaza açık kalır.
        kutu(.70,.045,.47,MAT.metal,0,.58,0);
        for (const z of [-.155,.155]) {
          for (const x of [-.422,.422]) kutu(.145,.045,.15,MAT.metal,x,.58,z);
        }
        put(G,new T.Mesh(cylG(.028,.028,.19,18),MAT.chrome),0,.70,0);
        for (const x of [-.3,-.1,.1,.3]) {
          kutu(.034,.28,.29,fitil,x,.25,0);
          for (let y=.14; y<.39; y+=.032) kutu(.038,.005,.295,MAT.metal,x,y,0);
        }
        put(G,new T.Mesh(cylG(.11,.12,.08,32),MAT.dark),0,.84,0);
        const yollar = [
          [ [-.89,.67],[-.55,.67] ],
          [ [-.55,.67],[-.39,.76],[.39,.76],[.55,.67] ],
          [ [-.55,.67],[-.4,.53],[-.37,.45],[0,.41],[.37,.45],[.4,.53],[.55,.67] ],
          [ [0,.31],[.04,.42],[.37,.45],[.4,.53],[.55,.67] ],
          [ [.55,.67],[.89,.67] ],
        ].map(yol => new T.CatmullRomCurve3(yol.map(([x,y]) => new T.Vector3(x,y,0))));
        for (const i of [0,1,4]) put(G,new T.Mesh(new T.TubeGeometry(yollar[i],48,.042,12,false),govde));
        for (const yon of [-1,1]) {
          const dirsek = new T.CatmullRomCurve3([ [.55,.67],[.47,.62],[.42,.58],[.4,.53] ]
            .map(([x,y]) => new T.Vector3(yon*x,y,0)));
          put(G,new T.Mesh(new T.TubeGeometry(dirsek,20,.042,12,false),govde));
        }
        for (const x of [-.87,.87,-.55,.55]) put(G,new T.Mesh(cylG(.049,.049,.045,24),MAT.metal),x,.67,0,0,0,Math.PI/2).castShadow = false; // yerde havada duran gölge parçalarını önler
        const tane = new T.SphereGeometry(.014,10,8), gaz = std(0x347feb,.35), ajan = std(0xe09119,.4);
        const konum = new T.Vector3(), matris = new T.Matrix4();
        function dizi(yol,malzeme,ofset=0) {
          const grup = new T.InstancedMesh(tane,malzeme,40);
          grup.frustumCulled = false; G.add(grup);
          return (n,t) => {
            grup.count = n;
            for (let i=0;i<n;i++) {
              yol.getPointAt((t*.24+i/n+ofset)%1,konum);
              matris.makeTranslation(konum.x,konum.y,konum.z+ofset*.1);
              grup.setMatrixAt(i,matris);
            }
            grup.instanceMatrix.needsUpdate = true;
          };
        }
        const ciz = yollar.map((y,i) => dizi(y,i===3 ? ajan : gaz));
        const cikis = dizi(yollar[4],ajan,.2);
        return { upd(dt,t,p) {
          const pay = p.oran/(1+p.oran), svp = ajanlar[p.secim][0], buhar = pay*svp/(101.3-svp);
          const adet = [7, Math.round(22*(1-pay)), Math.round(32*pay), Math.ceil(35*buhar), 7];
          ciz.forEach((g,i)=>g(adet[i],t)); cikis(Math.ceil(10*buhar),t);
        } };
      },
    });
  };

  VIZ.fk12_telafi = el => SEKIL.sahne(el, {
    ...boyut, baslik: 'Valf yatağı ve sıcaklığa duyarlı eleman',
    secenek: sec('Eleman', [ ['cubuk','Metal çubuk'],['koruk','Sıvılı körük'],['serit','Bimetalik şerit'] ]),
    param: [{id:'isi',ad:'Bağıl ısınma',min:0,max:1,adim:.1,deger:.5}],
    ciz(S,t,p) {
      const u = p.isi, uc = 195+36*u, koruk = p.secim==='koruk', serit = p.secim==='serit';
      let s = bicim(S,'M38 82 H248 L264 95 H330 V103 H269 L249 115 H238 L232 99 H38Z','basic-soft');
      s += bicim(S,'M38 160 H232 L238 142 H249 L270 154 H330 V162 H264 L248 176 H38Z','basic-soft');
      s += bicim(S,'M47 117 V161 H62 V117Z','muted');
      if (serit) {
        const y=150-25*u;
        s += bicim(S,`M62 122 Q150 126 239 ${y}`,'none','basic',7) + bicim(S,`M62 128 Q150 132 239 ${y+6}`,'none','warn',5);
      } else {
        if (koruk) {
          const dx = (uc-85)/16;
          const kenar = Array.from({length:17},(_,i)=>[62+dx*i, i%2 ? 108 : 119]);
          s += S.cizgi([...kenar,...kenar.map(([x,y])=>[x,257-y]).reverse(),kenar[0]],{dolgu:'clin-soft',renk:'clin'});
        } else s += bicim(S,`M62 119 H${uc-18} V139 H62Z`,'basic-soft','basic');
        s += bicim(S,`M${uc-24} 115 L${uc+6} 127 V131 L${uc-24} 143Z`,'muted');
      }
      const yol = [ [28,107],[143,107],[207,109],[243,119],[273,126],[332,126] ];
      s += akis(S,yol,t,'basic',Math.round(11-7*u));
      return s + etiket(S,77,56,'Taşıyıcı gaz') + etiket(S,276,56,'Hazneye →') + etiket(S,182,204,serit?'İki metal tabakası':koruk?'Sıvıyla dolu körük':'Genleşen metal çubuk');
    },
    metin: p => ({cubuk:'Isınan çubuk uzadıkça konik uç valf yatağına yaklaşır.',koruk:'Körüğün içindeki sıvı genleşince kıvrımlar açılır ve valf ucu ilerler.',serit:'İki tabakanın farklı genleşmesi şeridi büker ve gazın geçebildiği açıklığı değiştirir.'})[p.secim]+' Sıcaklık yükseldikçe hazneye gereken akım payı azalır. [[K6 s. 215–216]]',
  });

  // SVP eğrisi: ln SVP, 1/T ile doğrusal kabul edilerek her ajanın iki kaynak noktasından (20 °C ve normal kaynama noktası) geçirilir; ara değerler kitapta sayısal verilmez.
  const svpEgri = ([svp,kay]) => { const a = 1/293.15, b = 1/(kay+273.15), m = Math.log(101.3/svp)/(b-a); return T => T > kay ? NaN : svp*Math.exp(m*(1/(T+273.15)-a)); };
  const egriAd = { Sevofluran:.55, Halotan:.4, İzofluran:.75, Desfluran:.5 };
  VIZ.fk12_ajan = el => SEKIL.grafik(el, {
    vb:[640,310], vbDar:[360,300], baslik:'Sıcaklık ve doymuş buhar basıncı',
    x:{min:16,max:64,ad:'Sıcaklık (°C)',adimlar:[20,40,60]},
    y:{min:0,max:118,ad:'SVP (kPa)',adimlar:[0,50,100]},
    secenek:sec('Ajan',Object.keys(ajanlar).map(a=>[a,a])),
    yatay:()=>[{y:101.3,ad:'Atmosfer basıncı'}],
    egriler:Object.keys(ajanlar).flatMap(a => [
      { f:svpEgri(ajanlar[a]), renk:'muted', w:1.5, goster:p=>p.secim!==a, ad:a, adYer:egriAd[a] },
      { f:svpEgri(ajanlar[a]), renk:'accent', w:3.5, goster:p=>p.secim===a, ad:a, adYer:egriAd[a] },
    ]),
    noktalar:p=>[{x:20,y:ajanlar[p.secim][0],renk:'basic'},{x:ajanlar[p.secim][1],y:101.3,renk:'warn'}],
    okuma:p=>`${p.secim} için 20 °C’de SVP ${tr(ajanlar[p.secim][0])} kPa’dır. ${tr(ajanlar[p.secim][1])} °C’de SVP atmosfer basıncına (101,3 kPa) ulaşır ve ajan kaynar. [[K6 s. 212]] [[K6 s. 216–217]] SVP sıcaklıkla artar. [[K6 s. 217]] Eğri şematiktir: kitap yalnız bu iki değeri verir, ara değerler iki noktayı birleştiren yaklaşımdır.`,
  });

  VIZ.fk12_sunum = el => SEKIL.sahne(el, {
    ...boyut, baslik:'Ajanın taze gazla birleştiği yer',
    secenek:sec('Yöntem',[ ['enj','Doğrudan enjeksiyon'],['cift','Çift devre'] ]),
    param:[{id:'akim',ad:'Bağıl taze gaz akımı',min:1,max:3,adim:1,deger:1}],
    ciz(S,t,p) {
      const cift = p.secim==='cift', ana = [ [20,174],[340,174] ], hiz = .12*p.akim;
      let s = boru(S,ana,29);
      s += bicim(S,'M74 157 V143 H94 V157 M82 143 V130 M70 130 H94','none','muted',4) +
        bicim(S,'M74 159 L91 181 L86 185 L69 163Z','muted');
      const x = cift ? 255 : 222;
      s += bicim(S,`M${x-29} 82 V50 Q${x-29} 35 ${x} 35 Q${x+29} 35 ${x+29} 50 V82 Q${x+29} 96 ${x} 96 Q${x-29} 96 ${x-29} 82Z`,'paper');
      s += bicim(S,`M${x-26} 70 Q${x-14} 66 ${x} 70 T${x+26} 70 V82 Q${x+26} 92 ${x} 92 Q${x-26} 92 ${x-26} 82Z`,'warn-soft','warn');
      if (cift) {
        const yan = [ [280,52],[316,52],[316,174] ];
        s += boru(S,yan,11) + akis(S,yan,t,'warn',4+p.akim,hiz);
        s += bicim(S,'M306 94 L326 108 V94 L306 108Z','paper','clin');
        s += bicim(S,'M231 101 q4 -7 8 0 t8 0 t8 0 t8 0 t8 0','none','warn',3);
        s += S.cizgi([ [119,160],[119,113],[143,113] ],{kesik:true,renk:'muted'}) +
          S.cizgi([ [316,140],[166,140],[166,131] ],{kesik:true,renk:'muted'}) +
          S.ok([ [183,111],[212,111],[212,121],[294,121],[302,105] ],{kesik:true,renk:'clin'});
        s += S.daire(163,111,19,{dolgu:'paper',renk:'clin'}) + bicim(S,'M150 114 Q156 103 163 112 T177 108','none','clin');
        s += etiket(S,120,82,'Transdüser') + etiket(S,241,21,'39 °C · 200 kPa');
      } else {
        s += boru(S,[ [x,96],[x,133] ],14) + bicim(S,'M208 133 H236 L226 155 H218Z','muted');
        for (let i=0;i<3+p.akim;i++) {
          const a = i/(2+p.akim);
          s += akis(S,[ [222,156],[213+31*a,165],[219+43*a,180] ],t+i,'warn',2,hiz*2);
        }
        s += etiket(S,222,22,'Sıvı ajan') + etiket(S,283,139,'Meme');
      }
      s += akis(S,ana,t,'basic',8+p.akim*2,hiz);
      s += akis(S,[ [cift?316:249,176],[340,176] ],t+.3,'warn',cift?2:4,hiz);
      return s + etiket(S,65,210,'Taze gaz') + etiket(S,295,210,'Karışım →');
    },
    metin:p=>p.secim==='cift'?'Isıtılmış hazneden buhar ayrı bir kolla gelir. Transdüser iki koldaki basınç farkını ölçer ve buhar kolundaki düzeltme valfini denetler. [[K6 s. 218–219]]':'Dereceli valf taze gaz akımını ayarlar. Akım arttığında meme daha fazla sıvı püskürtür ve verilen konsantrasyon korunur. [[K6 s. 218]]',
  });

  VIZ.fk12_kesit = (el) => SEKIL.cizim(el, {
    baslik: 'Değişken baypaslı vaporizatör kesiti', giris: 'Taşıyıcı gaz hazneden geçerken baypas gazı üst kanalı izler. [[K6 s. 213–214]]',
    gorunumler: [{ ad: 'Plenum', resim: 'img/fizik/12-plenum.webp', en: 1024, boy: 525, noktalar: [
      nokta(90, 155, 'Taze gaz girişi', 'Makinedeki pozitif basınç gazı vaporizatörden geçirir. [[K6 s. 214]]'),
      nokta(490, 157, 'Baypas kanalı', 'Taze gazın bir bölümü hazneye uğramadan çıkışa gider. [[K6 s. 213]]'),
      nokta(495, 315, 'Vaporizasyon haznesi', 'Taşıyıcı gaza burada anestezik buhar katılır. [[K6 s. 213–214]]'),
      nokta(315, 354, 'Fitil', 'Sıvıyı emen fitil buharlaşma yüzeyini genişletir. [[K6 s. 214]]'),
      nokta(535, 445, 'Sıvı ajan', 'Taşınan buhar sıvı rezervuarından yenilenir. [[K6 s. 214]]'),
      nokta(595, 79, 'Metal gövde', 'Gövde çevreden anesteziğe ısı iletir. [[K6 s. 215]]'),
      nokta(943, 155, 'Karışım çıkışı', 'Baypas gazı ile hazneden gelen gaz birleşerek hastaya gider. [[K6 s. 213]]'),
    ] }],
  });

  VIZ.fk12_boyle = (el) => SEKIL.cizim(el, {
    baslik: 'Boyle şişesi ve ılık su banyosu', giris: 'Başlık, gelen gazı sıvının yüzeyine yöneltir. [[K6 s. 214]]',
    gorunumler: [{ ad: 'Boyle şişesi', resim: 'img/fizik/12-boyle.webp', en: 1024, boy: 1121, noktalar: [
      nokta(509, 122, 'Elle ayarlanan piston', 'Piston hareketi gazın sıvı yüzeyine ne kadar yaklaşacağını belirler. [[K6 s. 214]]'),
      nokta(496, 790, 'Yönlendirici başlık', 'Başlık, gazı uçucu sıvının üzerinden geçirir. [[K6 s. 214]]'),
      nokta(573, 933, 'Sıvı anestezik', 'Ajan şişe içinde buharlaşırken ısı kaybeder. [[K6 s. 214]]'),
      nokta(167, 899, 'Ilık su banyosu', 'Şişe, buharlaşmaya bağlı ısı kaybını karşılamak üzere ılık suya yerleştirilebilirdi. [[K6 s. 214–215]]'),
    ] }],
  });

  VIZ.fk12_doygunluk = (el) => SEKIL.grafik(el, {
    vb: [640, 315], vbDar: [360, 290], baslik: 'Hazne gazında parsiyel basınç ve yüzde',
    x: { min: 21, max: 88.5, ad: 'Ajanın parsiyel basıncı (kPa)', adimlar: [21, 33, 88.5] },
    y: { min: 0, max: 100, ad: 'Haznede buhar (%)', adimlar: [0, 50, 100] },
    param: [{ id: 'kismi', ad: 'Buharın parsiyel basıncı', min: 21, max: 88.5, adim: 0.1, deger: 21, birim: 'kPa' }],
    egriler: [{ f: (basinc) => 100 * basinc / 101.3 }],
    noktalar: (p) => [{ x: p.kismi, y: 100 * p.kismi / 101.3 }],
    okuma: (p) => 'Seçilen parsiyel basınçta buharın hazne gazındaki payı yaklaşık %' + tr(100 * p.kismi / 101.3) + ' olarak hesaplanır. [[K6 s. 216–217]] [[K6 s. 219]]',
  });

  // C / C₀ = P₀ / P. İki eksen de deniz seviyesi değerine göre normalleştirilir.
  const bagil = (basincYuzdesi) => 10000 / basincYuzdesi;
  VIZ.fk12_basinc = (el) => SEKIL.grafik(el, {
    vb: [640, 310], vbDar: [360, 290], baslik: 'Ortam basıncı ve bağıl buhar konsantrasyonu',
    x: { min: 50, max: 200, ad: 'Basınç (deniz seviyesinin %’si)', adimlar: [50, 100, 200] },
    y: { min: 50, max: 200, ad: 'Bağıl konsantrasyon (%)', adimlar: [50, 100, 200] },
    param: [{ id: 'oran', ad: 'Deniz seviyesine göre basınç', min: 50, max: 200, adim: 1, deger: 100, birim: '%' }],
    egriler: [{ f: bagil }], noktalar: (p) => [{ x: p.oran, y: bagil(p.oran) }],
    okuma: (p) => 'Ortam basıncı ' + tr(101.3 * p.oran / 100) + ' kPa olduğunda, deniz seviyesi %100 kabul edilirse aynı parsiyel basınçtaki bağıl konsantrasyon %' + tr(bagil(p.oran)) + ' olur. [[K6 s. 219]]',
  });
})();
