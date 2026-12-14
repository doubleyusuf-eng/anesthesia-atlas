(function () {
  'use strict';
  const VIZ = window.VIZ;
  const sec = (ad, liste) => ({id: 'durum', ad, liste: liste.map(ad => ({ad, d: ad}))});
  const orta = {a: 'middle', c: 'k'};
  const boyut = {vb: [640, 264], vbDar: [370, 264]};
  const esikler = [4, 5, 10];
  const bulgular = ['Signos centrales precoces', 'Confusión, coma, convulsiones', 'Toxicidad cardiovascular'];
  VIZ.a15b_vent = el => SEKIL.grafik(el, {
    ...boyut, baslik: 'Umbrales plasmáticos de toxicidad de la lidocaína',
    secenek: sec('Umbral superado (µg/ml)', ['> 4', '> 5', '> 10']),
    x: {min: 3, max: 11.5, ad: 'Lidocaína plasmática (µg/ml)', adimlar: esikler},
    y: {min: 0, max: 3, ad: ''},
    ek(S, p, X, Y) {
      return esikler.map((esik, i) => {
        const y = Y(2.4 - i * 0.9);
        const renk = esik <= Number(p.durum.slice(2)) ? 'clin' : 'muted';
        return S.t(X(3.2), y - 12, bulgular[i], {renk, c: 'k'})
          + S.ok([ [X(esik), y], [X(11.45), y]], {renk, w: 3})
          + S.daire(X(esik), y, 4.5, {renk, dolgu: 'paper', w: 2});
      }).join('');
    },
    okuma: p => ({
      '> 4': 'Los primeros signos centrales son hormigueo perioral, mareo y parestesias. [[K3 s. 247]]',
      '> 5': 'La toxicidad central progresa a confusión, coma y convulsiones. [[K3 s. 247]]',
      '> 10': 'Se hacen evidentes el bloqueo AV y la hipotensión refractaria por depresión miocárdica. También puede contribuir la depresión del bulbo raquídeo. [[K3 s. 247]]'
    })[p.durum]
  });

  // Zaman ve potansiyel yalnız çizim koordinatlarıdır. Üç seçenek yükseliş,
  // plato ve dinlenime dönüşün göreli zamanlarını belirler.
  function potansiyel(x, yuks = .035, plato = .42, son = .72) {
    const bas = .12, tepe = bas + yuks, centik = tepe + .043;
    if (x < bas || x >= son) return .12;
    if (x < tepe) return .12 + .8 * (x - bas) / yuks;
    if (x < centik) return .92 - .16 * Math.sin((x - tepe) / .043 * Math.PI / 2);
    if (x < plato) return .76 - .07 * ((x - centik) / (plato - centik)) ** 2;
    const u = (x - plato) / (son - plato);
    return .12 + .57 * (1 + Math.cos(Math.PI * u)) / 2;
  }
  function ornek(S, x, y, ad, temel) {
    return S.cizgi([ [x, y - 4], [x + 24, y - 4]], {renk: temel ? 'muted' : 'clin', kesik: temel, w: 3})
      + S.t(x + 31, y, ad, {c: 'k'});
  }
  function karsilastir(el, adlar, ayar, metin, ia) {
    return SEKIL.grafik(el, {
      vb: [640, 315], vbDar: [370, 315], baslik: 'Potencial de acción y periodo refractario',
      secenek: sec('Fármaco', adlar),
      x: {min: 0, max: 1, ad: 'Tiempo →'}, y: {min: -.42, max: 1.26, ad: 'Pot. de membrana'},
      egriler: [
        {f: (x,p) => potansiyel(x, ...ayar[p.durum]), renk: 'clin', w: 3.5},
        {f: x => potansiyel(x), renk: 'muted', kesik: true, w: 2}
      ],
      ek(S,p,X,Y) {
        const uzar = ia || p.durum === 'Propafenona';
        const aralik = (son, y, temel) => {
          const renk = temel ? 'muted' : 'clin';
          return S.cizgi([ [X(.12),y-3], [X(.12),y+3]], {renk})
            + S.cizgi([ [X(.12),y], [X(son),y]], {renk, kesik: temel, w: 2.5})
            + S.cizgi([ [X(son),y-3], [X(son),y+3]], {renk});
        };
        return ornek(S,X(.01),Y(1.16),'Estado basal',true)
          + ornek(S,X(.51),Y(1.16),p.durum,false)
          + S.t(X(.12),Y(-.04),'Periodo refractario',{c:'k'})
          + aralik(.61,Y(-.16),true) + aralik(uzar ? .82 : .61,Y(-.29),false);
      },
      okuma: p => metin[p.durum]
    });
  }
  VIZ.a15b_iletim = el => karsilastir(el, ['Flecainida','Propafenona'],
    {'Flecainida': [.115,.42,.72], 'Propafenona': [.115,.57,.9]}, {
      'Flecainida': 'La fase 0 asciende más despacio. La duración del potencial de acción y del periodo refractario no cambia. [[K3 s. 250]]',
      'Propafenona': 'La fase 0 se enlentece. Sobre todo en el tejido de conducción se alargan tanto el potencial de acción como el periodo refractario. [[K3 s. 252]]'
    }, false);
  VIZ.a15b_ia = el => karsilastir(el, ['Procainamida','Disopiramida'],
    {'Procainamida': [.105,.42,.72], 'Disopiramida': [.105,.54,.89]}, {
      'Procainamida': 'Según el libro, la duración del potencial de acción se mantiene mientras el periodo refractario se alarga. [[K3 s. 251]]',
      'Disopiramida': 'La prolongación del periodo refractario se acompaña de alargamiento del potencial de acción. [[K3 s. 251–252]]'
    }, true);

  // Çift tabakanın her yaprağında kutupsal başlar sıvıya, kuyruklar içe bakar.
  function zar(S) {
    let svg = '';
    for (let x = -144; x <= 144; x += 12) {
      for (const yon of [-1,1]) {
        const y = yon * 17;
        svg += '<g transform="translate(' + x + ' ' + y + ') scale(1 ' + yon + ')">'
          + '<path d="M-2 -3q-3 -4 0 -7l-2 -5 M2 -3l2 -5 -2 -6" fill="none" stroke="var(--muted)" stroke-width="1.5"/>'
          + S.daire(0,0,4,{dolgu:'basic-soft',renk:'basic',w:1.2}) + '</g>';
      }
    }
    return svg;
  }
  function kanal(S,t,iceri,blok) {
    let svg = zar(S);
    for (const yon of [-1,1]) {
      svg += '<g transform="scale(' + yon + ' 1)"><path d="M8 -7 C8 -19 17 -36 30 -32 Q44 -29 34 -16 Q28 -5 33 9 Q43 29 29 32 Q19 34 14 20 Q7 8 8 -7Z" fill="var(--c-basic-soft)" stroke="var(--c-basic)" stroke-width="2.5"/><path d="M26 -24 Q14 -5 24 21" fill="none" stroke="var(--c-basic)" stroke-width="3"/></g>';
    }
    const dir = iceri ? 1 : -1;
    const yol = [ [0,-53*dir], [0,blok ? -10*dir : 54*dir]];
    svg += S.ok(yol,{renk:'basic',w:1.8}) + S.akis(yol,t,{n:blok ? 2 : 4,renk:'basic',r:3.8,hiz:.42});
    if (blok) svg += '<path d="M-12 -4l7 -7 13 2 6 8 -8 7 -11 -2Z" fill="var(--c-clin)" stroke="var(--paper)" stroke-width="1.6"/>';
    return svg;
  }
  function reseptor(S,blok) {
    let svg = zar(S);
    // Şematik yedi transmembran heliks ve bağlantı halkaları.
    for (let i=0;i<7;i++) {
      const x = -38 + i*12, yon = i%2 ? -1 : 1;
      if (i<6) svg += '<path d="M'+x+' '+(yon*19)+' q6 '+(yon*19)+' 12 0" fill="none" stroke="var(--c-basic)" stroke-width="3"/>';
      svg += '<g transform="translate('+x+' 0) rotate('+ (yon*6) +')"><rect x="-4" y="-22" width="8" height="44" rx="4" fill="var(--c-basic-soft)" stroke="var(--c-basic)" stroke-width="2"/></g>';
    }
    if (blok) svg += '<path d="M-20 -23l9 -7 13 3 5 10 -8 6 -11 -2Z" fill="var(--c-clin)" stroke="var(--paper)" stroke-width="2"/>';
    return svg;
  }
  function pacemaker(x, yavas) {
    const egimSuresi = yavas ? .34 : .18;
    const sure = egimSuresi + .16, u = x % sure;
    if (u < egimSuresi) return .12 + .27 * (u / egimSuresi) ** 1.25;
    const v = (u-egimSuresi)/.16;
    if (v < .28) return .39 + .48 * Math.sin(v/.28 * Math.PI/2);
    return .12 + .75 * (1 + Math.cos((v-.28)/.72 * Math.PI))/2;
  }
  function mekanizma(el, tur, adlar, metin) {
    const hcn = tur === 'HCN', beta = tur === 'Receptor β';
    return SEKIL.sahne(el, {
      vb: [640, 260], vbDar: [370, 420], baslik: tur + ' y potencial de membrana',
      hareket: !beta, secenek: sec(beta ? 'Isómero' : 'Estado',adlar),
      ciz(S,t,p) {
        const blok = p.durum === adlar[1];
        const cx = S.dar ? 185 : 156, cy = S.dar ? 96 : 123;
        const x = S.dar ? 35 : 331, y = S.dar ? 240 : 60, w = S.dar ? 305 : 275, h = 110;
        const ilac = beta || blok;
        const dalga = (tedavi,kesik) => {
          const pts = [];
          for (let i=0;i<=220;i++) {
            const u=i/220;
            const v=hcn ? pacemaker(u,tedavi) : potansiyel(u,.035,.42,tedavi ? .94 : .72);
            pts.push([x+w*u,y+h*(1-v)]);
          }
          return S.cizgi(pts,{renk:kesik ? 'muted' : ilac ? 'clin' : 'basic',kesik,w:kesik ? 1.8 : 3});
        };
        const mekanik = beta ? reseptor(S,blok) : kanal(S,t,hcn,blok);
        let svg = '<g transform="translate('+cx+' '+cy+')">'+mekanik+'</g>';
        svg += S.t(cx,cy-66,beta ? 'Receptor β' : hcn ? 'HCN · Iƒ neta' : 'Canal de K⁺', {a:'middle',c:'b'})
          + S.t(cx-139,cy-32,'Extracelular',{c:'k m'}) + S.t(cx-139,cy+45,'Intracelular',{c:'k m'})
          + S.t(cx,cy+78,blok ? (beta ? 'Bloqueo β' : 'Bloqueo del canal') : (beta ? 'Sin bloqueo β' : hcn ? 'Entrada' : 'Salida'),orta)
          + S.t(x,y-16,hcn ? 'Potencial del nodo sinusal' : 'Potencial de acción',{c:'b k'})
          + S.ok([ [x,y+2], [x,y+h], [x+w+4,y+h]],{renk:'muted',w:1.2})
          + dalga(ilac,false);
        if (ilac) svg += dalga(false,true);
        return svg + S.t(x+w,y+h+20,'Tiempo',{a:'end',c:'k'})
          + S.t(x,y+h+44,ilac ? 'Trazo discontinuo · basal' : 'Estado basal', {c:'k m'});
      },
      metin: p => metin[adlar.indexOf(p.durum)]
    });
  }
  VIZ.a15b_amio = el => mekanizma(el,'Canal de K⁺',['Estado basal','Amiodarona'],[
    'La corriente de K⁺ contribuye a la repolarización. [[K3 s. 249]]',
    'Con el bloqueo de los canales de K⁺ la repolarización se enlentece. Se alargan el potencial de acción y el periodo refractario. [[K3 s. 249]]'
  ]);
  VIZ.a15b_sotalol = el => mekanizma(el,'Receptor β',['Isómero D','Isómero L'],[
    'El efecto de clase III del isómero D alarga el potencial de acción y el periodo refractario efectivo. [[K3 s. 253]]',
    'En el isómero L se añade al mismo efecto de clase III un bloqueo β no selectivo. [[K3 s. 253]]'
  ]);
  VIZ.a15b_dugum = el => mekanizma(el,'HCN',['Estado basal','Ivabradina'],[
    'Los iones Na⁺ y K⁺ transportan la corriente neta de entrada a través del canal HCN, que se abre con la hiperpolarización. El AMPc intracelular regula esta corriente. [[K3 s. 254]]',
    'La ivabradina inhibe la corriente Iƒ. La fase 4 se enlentece y aumenta el intervalo entre latidos. La duración del potencial de acción y la inotropía se conservan. [[K3 s. 254]]'
  ]);
})();
