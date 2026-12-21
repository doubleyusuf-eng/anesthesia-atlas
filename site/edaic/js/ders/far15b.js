(function () {
  'use strict';
  const VIZ = window.VIZ;
  const sec = (ad, liste) => ({id: 'durum', ad, liste: liste.map(ad => ({ad, d: ad}))});
  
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

  const grup = (x,y,icerik) => '<g transform="translate('+x+' '+y+')">'+icerik+'</g>';
  function bicim(d, dolgu, renk='basic', w=2) {
    return '<path d="'+d+'" fill="'+SEKIL.renk(dolgu)+'" stroke="'+SEKIL.renk(renk)+'" stroke-width="'+w+'" stroke-linecap="round"/>';
  }
  // Zarın gözenek hizasındaki kesintisi protein tarafından doldurulur.
  function zar(S, beta) {
    let html = '';
    const lipit = bicim('M-2 3l-1 6 2 5 -2 7 M2 3l2 8 -2 9','none','muted',1.4)
      + S.daire(0,0,4.6,{dolgu:'basic-soft',renk:'basic',w:1.3});
    for (let x=beta?60:48;x<=144;x+=12) {
      for (const yon of [-1,1]) {
        const y=4*Math.sin(x/34);
        html+=grup(yon*x,y-23,lipit)+grup(yon*x,y+23,'<g transform="scale(1 -1)">'+lipit+'</g>');
      }
    }
    return html;
  }
  const ilac = bicim('M-16 -3Q-12 -14 -4 -9L2 -5Q12 -12 16 -2Q19 6 9 9L2 6Q-10 16 -16 -3Z','clin','paper')
    + bicim('M-10 -3l6 4 10 -3','none','paper',1.5);

  function kanal(S,t,hcn,blok) {
    let svg=zar(S,false);
    const govde = bicim('M10 -7 C9 -26 23 -50 40 -43 C59 -36 41 -20 44 -8 S56 22 42 31 Q24 51 16 26 Q8 11 10 -7Z','basic-soft')
      + bicim('M36 -30C14 -2 47 11 30 27','none','basic',8)
      + bicim('M36 -31C14 -3 47 10 30 26','none','basic-soft',2)
      + bicim('M22 -27Q10 -22 10 -4L14 12Q19 17 22 8L19 -7Z','basic')
      + (hcn ? bicim('M20 32C10 53 35 66 51 52S51 25 40 32Q30 41 20 32Z','basic-soft')
        + bicim('M27 44q9 10 19 -2','none','basic',4) : '');
    svg+=govde+'<g transform="scale(-1 1)">'+govde+'</g>';
    const yon=hcn?1:-1, son=blok?-17:82;
    svg+=S.ok([ [0,-82*yon],[0,son*yon]],{renk:'basic',w:1.5});
    const n=blok?2:5;
    for(let i=0;i<n;i++){
      const u=(t*(blok?1:.4)+i/n)%1;
      svg+=grup(0,yon*S.lerp(-82,son,u),S.daire(0,0,6,{renk:'paper',dolgu:'basic'})
        +bicim('M-2.5 0h5 M0 -2.5v5','none','paper',1.3));
    }
    if(blok) svg+=ilac;
    return svg+S.t(18,-64,hcn?'Net Iƒ':'K⁺',{c:'b',renk:'basic'});
  }

  function reseptor(S,t,blok) {
    let svg=zar(S,true);
    // Birbirine halkalarla bağlanan heliksler. L izomeri bağlanma cebinde kalır.
    for(let i=0;i<7;i++){
      const x=-45+i*15, yon=i%2?-1:1;
      if(i<6) svg+=grup(x,0,bicim('M0 '+yon*27+'q7.5 '+yon*25+' 15 0','none','basic',3));
      let heliks='';
      for(let y=-27;y<27;y+=9){
        heliks+=grup(0,y,bicim('M-6 0Q-10 5 5 11Q10 7 6 3Z','basic-soft','basic',1.4));
      }
      svg+=grup(x,0,'<g transform="rotate('+yon*5+')">'+heliks+'</g>');
    }
    const u=Math.min(1,t*1.6);
    return svg+grup(blok?0:65+15*Math.sin(t),blok?-82+59*u:-65,ilac);
  }
  function pacemaker(x, yavas) {
    const egimSuresi = yavas ? .34 : .18;
    const sure = egimSuresi + .16, u = x % sure;
    if (u < egimSuresi) return .12 + .27 * (u / egimSuresi) ** 1.25;
    const v = (u-egimSuresi)/.16;
    if (v < .28) return .39 + .48 * Math.sin(v/.28 * Math.PI/2);
    return .12 + .75 * (1 + Math.cos((v-.28)/.72 * Math.PI))/2;
  }

  // Tüm süreler çizim oranlarıdır. İvabradinde yalnız faz 4 uzar.
  function iz(S,t,hcn,etki) {
    const renk=etki?'clin':'basic';
    const X=u=>u*278, Y=v=>148-119*v;
    const deger=(u,aktif)=>hcn?pacemaker(u,aktif):potansiyel(u,.035,.42,aktif ? .94:.72);
    const dizi=aktif=>Array.from({length:281},(_,i)=>[X(i/280),Y(deger(i/280,aktif))]);
    const once=dizi(false), simdi=dizi(etki);
    let svg=S.t(0,0,hcn?'Sinüs düğümü potansiyeli':'Aksiyon potansiyeli',{c:'b'})
      +S.ok([ [0,25],[0,149],[285,149]],{renk:'muted',w:1.3})
      +S.t(281,169,'Zaman',{c:'k',a:'end'});
    if(etki&&!hcn) svg+=S.cizgi(simdi.concat(once.slice().reverse()),{dolgu:'clin-soft',renk:'none'});
    if(etki) svg+=S.cizgi(once,{renk:'muted',kesik:true,w:2});
    svg+=S.cizgi(simdi,{renk,w:3});
    if(hcn){
      const faz=etki ? .34:.18;
      svg+=S.cizgi(simdi.slice(0,Math.floor(280*faz)+1),{renk:'accent',w:5})
        +S.t(10,169,'Faz 4',{c:'b k',renk:'accent'});
    }
    const u=t/5;
    svg+=S.cizgi([ [X(u),Y(deger(u,etki))],[X(u),149]],{renk,soluk:true})
      +S.daire(X(u),Y(deger(u,etki)),5.5,{dolgu:renk,renk:'paper',w:2});
    const sure=(aktif,y)=>{
      const bas=hcn?(aktif ? .34:.18)+.16*.28:.12;
      const son=hcn?bas+(aktif ? .5:.34):aktif ? .83:.61;
      const r=aktif?renk:'muted';
      return S.cizgi([ [X(bas),y-4],[X(bas),y+4]],{renk:r})
        +S.cizgi([ [X(bas),y],[X(son),y]],{renk:r,kesik:!aktif,w:3})
        +S.cizgi([ [X(son),y-4],[X(son),y+4]],{renk:r});
    };
    if(!etki) return svg+S.t(0,194,hcn?'İki tepe arası':'Refrakter dönem',{c:'b k'})+sure(false,208)+S.t(0,250,'İlaç öncesi',{c:'k',renk});
    return svg+S.t(0,194,hcn?'İki tepe arası':'Refrakter dönem',{c:'b k'})
      +sure(false,208)+sure(true,222)
      +ornek(S,0,250,'İlaç öncesi',true)+ornek(S,150,250,'İlaç etkisi',false);
  }

  function mekanizma(el,tur,adlar,metin) {
    const hcn=tur==='HCN', beta=tur==='β-reseptör';
    return SEKIL.sahne(el,{
      vb:[640,290],vbDar:[350,556],baslik:tur+' ve zar potansiyeli',
      hareket:true,sure:5,secenek:sec(beta?'İzomer':'Durum',adlar),
      ciz(S,t,p){
        const blok=p.durum===adlar[1];
        const ad=beta?'β-reseptör':hcn?'HCN kanalı':'K⁺ kanalı';
        const etiket=beta?(blok?'β-blokaj':'β-blokaj yok'):blok?'Kanal blokajı':hcn?'Net içe akım':'Dışa akım';
        const zarKesiti=S.t(0,-107,ad,{a:'middle',c:'b'})
          +S.t(-146,-51,'Hücre dışı',{c:'k m'})+S.t(-146,62,'Hücre içi',{c:'k m'})
          +(beta?reseptor(S,t,blok):kanal(S,t,hcn,blok))
          +S.t(0,111,etiket,{a:'middle',c:'b',renk:blok?'clin':'basic'});
        return grup(S.dar?175:155,S.dar?130:143,zarKesiti)
          +grup(S.dar?34:340,S.dar?286:25,iz(S,t,hcn,beta||blok));
      },
      metin:p=>metin[adlar.indexOf(p.durum)]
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
