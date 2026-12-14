(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = { a: 'middle', c: 'b' };
  const kucuk = { a: 'middle', c: 'k' };
  const sec = (id, ad, liste) => ({ id, ad, liste: liste.map(([d, isim]) => ({ d, ad: isim })) });
  const gerilim = { id: 'v', ad: 'Tensión de la fuente', min: 3000, max: 5000, adim: 100, deger: 5000, birim: 'V' };
  const evreler = sec('evre', 'Conexión', [ ['sarj', 'Carga'], ['ayri', 'Circuito abierto'], ['bos', 'Descarga'] ]);
  const plakaMetni = {
    sarj: 'Los puntos azules representan electrones. Mientras la fuente aporta electrones a la placa izquierda, retira la misma cantidad de la placa derecha. [[K6 s. 345–346]]',
    ayri: 'Al abrirse la vía externa, la carga permanece en las placas. El campo se dirige de la placa positiva a la negativa. [[K6 s. 346–347]]',
    bos: 'Los electrones van de la placa negativa a la positiva a través de la carga externa. A medida que las placas se descargan, el campo se debilita. [[K6 s. 346–347]]',
  };

  VIZ.fk21a_plaka = el => SEKIL.sahne(el, {
    baslik: 'Placas separadas por un dieléctrico y circuito externo', vb: [440, 260], vbDar: [360, 260],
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
        + S.t(simge,54,'Símbolo',kucuk) + S.t(m, 30, 'Dieléctrico (aire)', orta)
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
      return g + S.t(m, 248, acik ? 'Interruptor abierto' : dolum ? 'Fuente de tensión continua' : 'Carga externa', kucuk);
    },
    metin: p => plakaMetni[p.evre],
  });

  function plakaGerilimi(t, kV) {
    if (t < 0.8) return kV * (1 - Math.exp(-5 * t / 0.8)) / (1 - Math.exp(-5));
    if (t <= 1.25) return kV;
    return kV * Math.exp(-5 * (t - 1.25) / 0.75);
  }
  VIZ.fk21a_gerilim = el => SEKIL.grafik(el, {
    baslik: 'Variación de la tensión de las placas en el tiempo', vb: [640, 295], vbDar: [360, 278],
    x: { min: 0, max: 2, ad: 'Tiempo (esquemático)' },
    y: { min: 0, max: 6, ad: 'Tensión (kV)', adimlar: [0,3,5] },
    param: [gerilim],
    bolgeler: () => [{ x1: 0, x2: 0.8, ad: 'Carga', renk: 'basic-soft' }, { x1: 0.8, x2: 1.25, ad: 'Carga completa', renk: 'paper' }, { x1: 1.25, x2: 2, ad: 'Descarga', renk: 'clin-soft' }],
    dikey: () => [{ x: 0.8 }, { x: 1.25 }],
    egriler: [{ f: (t,p) => plakaGerilimi(t,p.v / 1000), renk: 'basic' }],
    noktalar: p => [{ x: 1.25, y: p.v / 1000 }],
    okuma: p => 'Las placas conectadas a la fuente se cargan hasta ' + sayi(p.v) + ' V. Cuando el interruptor pasa a la carga, la tensión empieza a descender desde este valor. [[K6 s. 345–348]]',
  });

  // 5000 V ve 360 J için türetilen örnek kapasitans (F).
  const kapasite = 2 * 360 / 5000 ** 2;
  const enerji = v => kapasite * v ** 2 / 2;
  const sayi = n => n.toLocaleString('es-ES', { maximumFractionDigits: 4 });
  VIZ.fk21a_kapasitor = (el) => SEKIL.grafik(el, {
    baslik: 'Energía y tensión para una capacitancia constante', vb: [640, 320], vbDar: [360, 300],
    x: { min: 3000, max: 5000, ad: 'Tensión (V)', adimlar: [3000, 5000] },
    y: { min: 0, max: 360, ad: 'Energía (J)', adimlar: [0, 360] },
    param: [{ id: 'v', ad: 'Tensión', min: 3000, max: 5000, adim: 1, deger: 3000, birim: 'V' }],
    egriler: [{ f: enerji, renk: 'accent' }],
    noktalar: ({ v }) => [{ x: v, y: enerji(v) }],
    okuma: ({ v }) => `A la tensión seleccionada de ${sayi(v)} V, la carga es de <b>${sayi(kapasite * v * 1000)} mC</b> y la energía, de <b>${sayi(enerji(v))} J</b>. La capacitancia (28,8 µF) no figura en el libro; se ha deducido del ejemplo de 5000 V y 360 J con E = ½CV². [[K6 s. 347–348]]`,
  });

  // Her seçim aynı karar ağacını gösterir; renk yalnız izlenen yolu belirtir.
  function icdAgaci(S, yol) {
    const x = S.w * 0.32, sag = S.w * 0.77;
    const dal = (pts, etkin) => S.ok(pts, { renk: etkin ? 'accent' : 'muted', w: etkin ? 3 : 1.6 });
    const karar = (y, yazi) => S.cizgi([ [x,y - 36], [x + 73,y], [x,y + 36], [x - 73,y], [x,y - 36] ], { renk: 'basic', dolgu: 'basic-soft' })
      + S.t(x, y + (Array.isArray(yazi) ? -3 : 5), yazi, kucuk);
    const atp = yol !== 'sok', sok = yol !== 'basarili';
    return S.t(x, 24, 'TV / FV detectada', orta)
      + dal([ [x,31], [x,55] ], true) + karar(92, ['¿Se programa','ATP primero?'])
      + dal([ [x,128], [x,165] ], atp) + S.t(x + 10,151,'Sí',{ c:'k' })
      + S.kutu(x - 51,166,102,33,{ yazi:'Aplicar ATP', dolgu:'basic-soft' })
      + dal([ [x,200], [x,225] ], atp) + karar(262, ['¿Cesó la','arritmia?'])
      + dal([ [x + 73,92], [sag,92], [sag,230] ], !atp)
      + S.t(sag,80,'No',kucuk)
      + dal([ [x + 73,262], [sag - 47,262] ], yol === 'basarisiz')
      + S.t((x + 73 + sag - 47) / 2,249,'No',kucuk)
      + S.kutu(sag - 45,231,90,48,{ yazi:'Dar choque', renk: sok ? 'accent' : 'line', dolgu:'clin-soft' })
      + dal([ [x,298], [x,325] ], !sok) + S.t(x + 11,316,'Sí',{ c:'k' })
      + S.kutu(x - 70,326,140,34,{ yazi:'Seguir vigilando', dolgu:'ok-soft' });
  }
  VIZ.fk21a_icd = el => SEKIL.adim(el, {
    baslik: 'Ramas de decisión del programa del DAI', vb: [480,376], vbDar: [360,376],
    adimlar: [
      { ad:'Descarga directa', ciz:S => icdAgaci(S,'sok'), metin:'Si el programa prevé la descarga directa, el dispositivo omite el paso de la ATP. [[K6 s. 349]]' },
      { ad:'ATP eficaz', ciz:S => icdAgaci(S,'basarili'), metin:'Si la ATP termina la arritmia, el dispositivo sigue vigilando el ritmo. [[K6 s. 349]]' },
      { ad:'ATP ineficaz', ciz:S => icdAgaci(S,'basarisiz'), metin:'Si tras la ATP persiste la arritmia ventricular, el dispositivo administra una descarga. [[K6 s. 349]]' },
    ],
  });

  VIZ.fk21a_devre = el => SEKIL.sahne(el, {
    baslik:'Circuito en las dos posiciones del conmutador', vb:[460,278], vbDar:[360,278], hareket:true,
    secenek:sec('kol','Conmutador', [ ['sarj','Circ. de carga'], ['bos','Circ. de descarga'] ]),
    ciz(S,t,{kol}) {
      const m = S.w / 2, r = S.w - 43, sarj = kol === 'sarj';
      const solRenk = sarj ? 'basic' : 'muted', sagRenk = sarj ? 'muted' : 'clin';
      const tel = (p,renk) => S.cizgi(p,{renk});
      const bobin = (x,y,n,renk,yon) => '<path d="M'+x+' '+y+('q '+(yon * 14)+' 4 0 10').repeat(n)+'" fill="none" stroke="'+S.renk(renk)+'" stroke-width="2.5"/>';
      const sol = [ [78,107], [78,72], [m - 32,72] ], sag = [ [m + 32,72], [r,72], [r,100] ];
      const ortak = [ [m,142], [m,111], [m + (sarj ? -32 : 32),72] ];
      let g = tel(sol,solRenk) + tel(sag,sagRenk) + tel(ortak,'accent')
        + S.daire(m - 32,72,3) + S.daire(m + 32,72,3)
        + S.t(m,28,sarj ? 'Se almacena energía' : 'Energía transferida al tórax',orta)
        + S.t(83,58,'Rectificador',kucuk)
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
        + S.t(60,241,'Transf.',kucuk) + S.t(m,241,'Condensador',kucuk) + S.t(r - 2,241,'Parches',kucuk)
        + S.t(r - 16,124,'Bobina',{ a:'end',c:'k' }) + S.t(60,263,'240 V AC',kucuk);
      const akis = (pts,ters) => S.akis(pts,t,{ renk:sarj?'basic':'clin',n:2,r:3.6,ters });
      return g + akis(ortak,sarj) + (sarj ? akis(sol,false) + akis([ [m,215],[78,215],[78,167] ],false)
        : akis(sag,false) + akis([ [r,192],[r,215],[m,215],[m,151] ],false));
    },
    metin:p => p.kol === 'sarj' ? 'El transformador eleva los 240 V CA a 3000–5000 V. El condensador se carga a través del rectificador. [[K6 s. 348]]' : 'El conmutador conecta el condensador a los parches. El inductor prolonga la descarga hasta unos 3 ms y por el tórax pasan unos 30 A. [[K6 s. 348]]',
  });

  // 3) Defibrilatör ve ped yerleşimi (SEKIL.cizim)
  VIZ.fk21a_defib = (el) => SEKIL.cizim(el, {
    baslik: 'Desfibrilador externo y colocación de los parches adhesivos',
    giris: 'Examine la unidad, el cable y los dos electrodos de contacto. [[K6 s. 347–349]]',
    gorunumler: [{
      ad: 'Vista frontal', resim: '../img/fizik/21a-defib.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 170, y: 407, ad: 'Unidad del desfibrilador', metin: 'La unidad almacena en un gran condensador la energía necesaria para una descarga controlada. [[K6 s. 348]]' },
        { x: 540, y: 486, ad: 'Cable de parches', metin: 'La unidad externa se descarga a través de los electrodos aplicados al tórax. [[K6 s. 348]]' },
        { x: 661, y: 251, ad: 'Parche adhesivo superior', metin: 'Los electrodos autoadhesivos mejoran la precisión de la colocación y el contacto con la piel. [[K6 s. 348]]' },
        { x: 831, y: 432, ad: 'Parche adhesivo lateral', metin: 'La colocación incorrecta del electrodo puede causar quemaduras en la piel. [[K6 s. 349]]' },
      ],
    }],
  });

  const fazlar = sec('faz','Estado del circuito',[ ['sarj','Carga'], ['ileri','Descarga · primera fase'], ['geri','Descarga · fase inversa'] ]);
  const fazMetni = {
    sarj:'La fuente rectificada carga las placas. Las flechas amarillas indican el campo dirigido de la placa positiva a la negativa. [[K6 s. 345–348]]',
    ileri:'Al descargarse el condensador, el campo se debilita. En la primera fase la corriente entra en el tejido por un parche y sale por el otro. [[K6 s. 346–350]]',
    geri:'En la segunda fase cambia la polaridad de salida. La corriente sigue la misma vía tisular en sentido contrario mientras la carga restante del condensador continúa disminuyendo. [[K6 s. 346–350]]',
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
      let g = S.t(92,32,'Condensador',orta) + S.t(268,32,'Tejido y parches',orta);
      g += S.kutu(52,58,12,100,{dolgu:'basic',renk:'basic'})
        + S.kutu(116,58,12,100,{dolgu:'clin',renk:'clin'})
        + S.kutu(209,87,115,48,{dolgu:'clin-soft',r:20})
        + S.kutu(205,90,9,38,{dolgu:'basic'}) + S.kutu(319,90,9,38,{dolgu:'clin'});
      for (let i = 0; i < Math.ceil(5*q); i++) g += S.ok([ [112,70+i*18],[70,70+i*18] ],{renk:'accent'});
      g += S.t(58,181,'−',orta) + S.t(123,181,'+',orta);
      if (faz !== 'sarj') g += S.ok(faz === 'ileri' ? [ [218,111],[315,111] ] : [ [315,111],[218,111] ],{renk:'clin',w:3});
      yedek.innerHTML = '<svg class="sk-svg" viewBox="0 0 360 198" role="img" aria-label="Campo entre las placas y corriente entre los parches">'+g+'</svg>';
    }
    const kapat = SEKIL.uc(el, {
      baslik:'Desfibrilador abierto y modelo de tejido entre los electrodos',
      gorus:{ target:[0,0.25,0], dist:2.60, theta:0.10, phi:0.91, fitAspect:1.7, groundR:1.45 },
      secenek:fazlar, param:[gerilim],
      metin:p => fazMetni[p.faz] + ' Tensión de carga seleccionada ' + sayi(p.v) + ' V. [[K6 s. 348]]',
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
        A.etiket('Campo eléctrico',[-0.51,0.66,0]);
        const pedEtiketi = A.etiket('Parches',[0.54,0.45,0]);
        let onceki = '', baslangic = 0;
        return { upd(dt,t,p) {
          if (onceki !== p.faz) { onceki = p.faz; baslangic = t; }
          const u = ((t - baslangic) % 5) / 5;
          const sarj = p.faz === 'sarj', ters = p.faz === 'geri';
          const q = p.v / 5000 * (sarj ? 0.25 + 0.75*u : (ters ? 0.45 : 1) * Math.exp(-0.8*u));
          alan.forEach(ok => ok.scale.set(q,1,1));
          pedEtiketi.el.textContent = sarj ? 'Parches · sin corriente' : ters ? 'I inversa' : 'I inicial';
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
    baslik:'Sentido y magnitud de la corriente de descarga en el tiempo', vb:[640,320], vbDar:[360,296],
    x:{min:-1,max:11,ad:'Tiempo (ms)',adimlar:[0,5,10]},
    y:{min:-20,max:52,ad:'Corriente (A)',adimlar:[-15,0,30,45]},
    secenek:sec('kip','Curvas',[ ['kars','Comparar'],['mono','Monofásica'],['bi','Bifásica'] ]),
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
    okuma:p => p.kip === 'mono' ? 'En el ejemplo monofásico, la corriente sube hasta unos 45 A y disminuye sin cambiar de sentido. [[K6 s. 350]]' :
      'En el ejemplo bifásico, la corriente empieza en unos 30 A. Hacia los 5 ms pasa a −15 A y la segunda fase termina a los 10 ms aproximadamente. [[K6 s. 350]]',
  });
})();
