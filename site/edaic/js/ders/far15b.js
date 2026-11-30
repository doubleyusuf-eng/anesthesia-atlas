(function () {
  'use strict';
  const VIZ = window.VIZ;
  const sec = (ad, liste) => ({id: 'durum', ad, liste: liste.map(ad => ({ad, d: ad}))});
  const orta = {a: 'middle', c: 'k'};
  const boyut = {vb: [640, 264], vbDar: [370, 264]};
  const esikler = [4, 5, 10];
  const bulgular = ['Erken santral bulgular', 'Konfüzyon, koma, nöbet', 'Kardiyovasküler toksisite'];
  VIZ.a15b_vent = el => SEKIL.grafik(el, {
    ...boyut, baslik: 'Lidokain toksisitesinin plazma eşikleri',
    secenek: sec('Aşılan eşik (µg/ml)', ['> 4', '> 5', '> 10']),
    x: {min: 3, max: 11.5, ad: 'Plazma lidokaini (µg/ml)', adimlar: esikler},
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
      '> 4': 'İlk santral bulgular ağız çevresinde karıncalanma, baş dönmesi ve parestezidir. [[K3 s. 247]]',
      '> 5': 'Santral toksisite konfüzyon, koma ve nöbetlere ilerler. [[K3 s. 247]]',
      '> 10': 'AV blok ve miyokard depresyonuna bağlı dirençli hipotansiyon belirginleşir. Santral medüller depresyon da katkıda bulunabilir. [[K3 s. 247]]'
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
      vb: [640, 315], vbDar: [370, 315], baslik: 'Aksiyon potansiyeli ve refrakter dönem',
      secenek: sec('İlaç', adlar),
      x: {min: 0, max: 1, ad: 'Zaman →'}, y: {min: -.42, max: 1.26, ad: 'Zar potansiyeli'},
      egriler: [
        {f: (x,p) => potansiyel(x, ...ayar[p.durum]), renk: 'clin', w: 3.5},
        {f: x => potansiyel(x), renk: 'muted', kesik: true, w: 2}
      ],
      ek(S,p,X,Y) {
        const uzar = ia || p.durum === 'Propafenon';
        const aralik = (son, y, temel) => {
          const renk = temel ? 'muted' : 'clin';
          return S.cizgi([ [X(.12),y-3], [X(.12),y+3]], {renk})
            + S.cizgi([ [X(.12),y], [X(son),y]], {renk, kesik: temel, w: 2.5})
            + S.cizgi([ [X(son),y-3], [X(son),y+3]], {renk});
        };
        return ornek(S,X(.01),Y(1.16),'İlaç öncesi',true)
          + ornek(S,X(.51),Y(1.16),p.durum,false)
          + S.t(X(.12),Y(-.04),'Refrakter dönem',{c:'k'})
          + aralik(.61,Y(-.16),true) + aralik(uzar ? .82 : .61,Y(-.29),false);
      },
      okuma: p => metin[p.durum]
    });
  }
  VIZ.a15b_iletim = el => karsilastir(el, ['Flekainid','Propafenon'],
    {Flekainid: [.115,.42,.72], Propafenon: [.115,.57,.9]}, {
      Flekainid: 'Faz 0 daha yavaş yükselir. Aksiyon potansiyelinin süresi ve refrakter dönemin uzunluğu değişmez. [[K3 s. 250]]',
      Propafenon: 'Faz 0 yavaşlar. Özellikle ileti dokusunda hem aksiyon potansiyeli hem refrakter dönem uzar. [[K3 s. 252]]'
    }, false);
  VIZ.a15b_ia = el => karsilastir(el, ['Prokainamid','Disopiramid'],
    {Prokainamid: [.105,.42,.72], Disopiramid: [.105,.54,.89]}, {
      Prokainamid: 'Kitaba göre aksiyon potansiyeli süresi korunurken refrakter dönem uzar. [[K3 s. 251]]',
      Disopiramid: 'Refrakter dönemdeki uzamaya aksiyon potansiyelinde uzama eşlik eder. [[K3 s. 251–252]]'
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
    const hcn = tur === 'HCN', beta = tur === 'β-reseptör';
    return SEKIL.sahne(el, {
      vb: [640, 260], vbDar: [370, 420], baslik: tur + ' ve zar potansiyeli',
      hareket: !beta, secenek: sec(beta ? 'İzomer' : 'Durum',adlar),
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
        svg += S.t(cx,cy-66,beta ? 'β-reseptör' : hcn ? 'HCN · net Iƒ akımı' : 'K⁺ kanalı', {a:'middle',c:'b'})
          + S.t(cx-139,cy-32,'Hücre dışı',{c:'k m'}) + S.t(cx-139,cy+45,'Hücre içi',{c:'k m'})
          + S.t(cx,cy+78,blok ? (beta ? 'β-blokaj' : 'Kanal blokajı') : (beta ? 'β-blokaj yok' : hcn ? 'İçe akım' : 'Dışa akım'),orta)
          + S.t(x,y-16,hcn ? 'Sinüs düğümü potansiyeli' : 'Aksiyon potansiyeli',{c:'b k'})
          + S.ok([ [x,y+2], [x,y+h], [x+w+4,y+h]],{renk:'muted',w:1.2})
          + dalga(ilac,false);
        if (ilac) svg += dalga(false,true);
        return svg + S.t(x+w,y+h+20,'Zaman',{a:'end',c:'k'})
          + S.t(x,y+h+44,ilac ? 'Kesikli iz · ilaç öncesi' : 'İlaç öncesi', {c:'k m'});
      },
      metin: p => metin[adlar.indexOf(p.durum)]
    });
  }
  VIZ.a15b_amio = el => mekanizma(el,'K⁺ kanalı',['İlaç öncesi','Amiodaron'],[
    'K⁺ akımı repolarizasyona katkıda bulunur. [[K3 s. 249]]',
    'K⁺ kanal blokajıyla repolarizasyon yavaşlar. Aksiyon potansiyeli ve refrakter dönem uzar. [[K3 s. 249]]'
  ]);
  VIZ.a15b_sotalol = el => mekanizma(el,'β-reseptör',['D-izomeri','L-izomeri'],[
    'D-izomerinin sınıf III etkisi aksiyon potansiyelini ve efektif refrakter dönemi uzatır. [[K3 s. 253]]',
    'L-izomerinde aynı sınıf III etkiye nonselektif β-blokaj eklenir. [[K3 s. 253]]'
  ]);
  VIZ.a15b_dugum = el => mekanizma(el,'HCN',['İlaç öncesi','İvabradin'],[
    'Hiperpolarizasyonla açılan HCN kanalındaki net içe akımı Na⁺ ve K⁺ taşır. Hücre içi cAMP bu akımı düzenler. [[K3 s. 254]]',
    'İvabradin Iƒ akımını baskılar. Faz 4 yavaşlar ve atımların arası açılır. Aksiyon potansiyeli süresi ve inotropi korunur. [[K3 s. 254]]'
  ]);
})();
