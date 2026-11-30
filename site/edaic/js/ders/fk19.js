(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = { a: 'middle', c: 'b' };
  const kucuk = { a: 'middle', c: 'k' };
  const fmt = (v) => (Math.round(+v * 10) / 10).toString().replace('.', ',');
  const sec = (id, ad, list) => ({ id, ad, liste: list.map(([d, l]) => ({ d, ad: l })) });

  // SVG parçaları kitin tema renklerini kullanır; koordinatlar yerel parça eksenindedir.
  function yol(S, d, dolgu = 'none', renk = 'ink', w = 1.8) {
    return `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  const tası = (x, y, svg) => `<g transform="translate(${x} ${y})">${svg}</g>`;

  VIZ.fk19_pusula = (el) => SEKIL.sahne(el, {
    baslik: 'Telin uç kesiti ve pusulanın kuzey ucu', vb: [640, 238], vbDar: [360, 228],
    secenek: sec('devre', 'Anahtar', [ ['kapali', 'Kapalı'], ['acik', 'Açık'] ]),
    ciz(S, t, { devre }) {
      const aktif = devre === 'kapali', merkez = S.w / 2;
      let halka = '';
      if (aktif) for (const r of [32, 54, 78]) {
        halka += S.daire(0, 0, r, { dolgu: 'none', renk: 'basic' })
          + yol(S, `M4 ${-r-4} l-8 4 8 4`, 'none', 'basic');
      }
      const tel = S.daire(0, 0, 16, { dolgu: 'warn-soft', renk: 'warn', w: 4 })
        + S.daire(0, 0, 5, { dolgu: aktif ? 'ink' : 'paper', renk: aktif ? 'ink' : 'paper' });
      let kadran = S.daire(0, 0, 42, { dolgu: 'paper', renk: 'muted', w: 5 });
      for (let a = 0; a < 360; a += 30) kadran += `<g transform="rotate(${a})">${yol(S, 'M0 -33v-5','none','muted')}</g>`;
      kadran += `<g transform="rotate(${aktif ? 28 : 0})">`
        + yol(S,'M0 -31L7 0 0 5 -7 0Z','clin','clin') + yol(S,'M0 31L7 0 0 -4 -7 0Z','basic-soft','basic')
        + '</g>' + S.daire(0,0,3,{dolgu:'ink'});
      return tası(merkez-55, 101, halka + tel) + tası(merkez+44, 139, kadran)
        + S.t(merkez-62, 201, aktif ? 'Akım gözlemciye doğru' : 'Akım yok', kucuk)
        + S.t(merkez+75, 216, 'Pusula', orta);
    },
    metin: ({devre}) => devre === 'kapali'
      ? 'Telin kesitindeki nokta gözlemciye doğru akımı gösterir. Tel çevresindeki alan pusulanın kuzey ucunu saptırır. [[K6 s. 316]]'
      : 'Devre açıkken pusulanın kuzey ucu manyetik kuzeye yönelir. [[K6 s. 316]]',
  });

  const maddeler = {
    ferro: ['Demir', -26, 'Güçlü çekim', 'Demir, nikel ve kobalt alan kaldırıldığında mıknatıslanmanın bir bölümünü koruyabilir. [[K6 s. 317–318]]'],
    para: ['Oksijen', -9, 'Zayıf çekim', 'Oksijen dış alana doğru zayıfça çekilir. [[K6 s. 318]]'],
    diya: ['Bakır', 9, 'Zayıf itme', 'Bakır dış alandan zayıfça itilir. [[K6 s. 318]]'],
  };
  VIZ.fk19_alan = (el) => SEKIL.sahne(el, {
    baslik: 'Mıknatıs yanında asılı örneğin sapması', vb: [640, 244], vbDar: [360, 244], hareket:true, sure:4, dongu:false,
    secenek: sec('sinif', 'Malzeme', [ ['ferro','Ferromanyetik'], ['para','Paramanyetik'], ['diya','Diyamanyetik'] ]),
    ciz(S,t,{sinif}) {
      const [ad, aci, etki] = maddeler[sinif];
      let alan = '';
      for (const r of [27,49,69]) {
        alan += yol(S,`M110 120 C${116+r} ${120-r},${10-r/2} ${120-r*1.6},22 120 M110 122 C${116+r} ${122+r},${10-r/2} ${122+r*1.6},22 122`,'none','basic',1.2);
      }
      const miknatis = yol(S,'M20 105l9 -6h86l-7 6Z','chip','muted')
        + yol(S,'M20 105h45v34H20Z','basic-soft','basic') + yol(S,'M65 105h44v34H65Z','clin-soft','clin')
        + yol(S,'M109 105l7 -6v33l-7 7Z','clin','clin')
        + S.t(42,128,'S',orta) + S.t(88,128,'N',orta);
      const ornek = sinif === 'para'
        ? yol(S,'M-8 -16h16v8q12 15 8 22q-2 6 -16 6t-16 -6q-4 -7 8 -22Z','basic-soft','basic')
        : yol(S,'M-13 -12l7 -5h20v25l-7 6h-20Z',sinif === 'diya' ? 'warn-soft' : 'chip','ink')
          + yol(S,'M-13 -12H7l7 -5 M7 -12v26','none','muted');
      return tası((S.w-320)/2,0,alan + miknatis + yol(S,'M185 23h69m-60 -5l-5 5m17 -5l-5 5m17 -5l-5 5','none','muted')
        + S.cizgi([ [217,24],[217,165] ],{kesik:true,renk:'line'})
        + `<g transform="rotate(${-aci * Math.min(1, t / 1.3)} 217 25)">` + yol(S,'M217 25v95','none','ink')
        + tası(217,133,ornek) + '</g>' + S.daire(217,25,3,{dolgu:'ink'})
        + S.t(218,185,ad,orta) + S.t(218,211,etki,kucuk) + S.t(69,211,'Çubuk mıknatıs',kucuk));
    },
    metin: p => maddeler[p.sinif][3],
  });

  VIZ.fk19_dinamo = (el) => SEKIL.sahne(el, {
    baslik: 'Kutup pabuçları arasındaki döner bobin', vb:[640,272], vbDar:[360,272], hareket:true, sure:4,
    secenek: sec('kip','Çalışma kipi',[ ['dinamo','Dinamo'],['motor','Motor'] ]),
    ciz(S,t,{kip}) {
      const a = t*Math.PI/2, dx = 37*Math.cos(a), dy = 13*Math.sin(a);
      const kutup = (x, harf, renk, yon) => tası(x,0,
        `<g transform="scale(${yon} 1)">` + yol(S,'M0 67h32l12 -10v103l-12 -9H0Z',renk+'-soft',renk)
        + yol(S,'M0 67l9 -9h25l10 -1 -12 10Z','chip',renk) + '</g>' + S.t(yon*17,117,harf,orta));
      let alan = '';
      for (const y of [82,108,134]) alan += S.ok([ [-78,y],[78,y] ],{renk:'basic',w:1,soluk:true});
      let bobin = '';
      for (let n = 0; n < 3; n++) {
        const w = dx*(1-n*.09), h = 37-n*2;
        bobin += yol(S,`M${-w} ${104-h-dy}l${2*w} ${2*dy}v${2*h}l${-2*w} ${-2*dy}Z`,'none','warn',2.8);
      }
      const ibre = 33*Math.sin(a+Math.PI/2);
      const gosterge = yol(S,'M-54 237a54 54 0 0 1 108 0Z','paper','muted')
        + yol(S,'M-39 228l5 -3 M0 195v5 M39 228l-5 -3','none','muted')
        + yol(S,`M0 235l${ibre} ${-Math.sqrt(40**2-ibre**2)}`,'none','accent',3)
        + S.daire(0,235,3,{dolgu:'ink'});
      return tası(S.w/2,0,kutup(-126,'N','clin',1)+kutup(126,'S','basic',-1)+alan
        + yol(S,'M-3 45h6v129h-6Z','chip','muted')+bobin
        + S.t(0,30,'Mil',kucuk) + (kip === 'dinamo' ? gosterge+S.t(0,260,'İndüklenen gerilim',kucuk)
          : S.t(0,224,'Akım verilen sargı mili döndürür',kucuk)));
    },
    metin: p => p.kip === 'dinamo' ? 'Mil döndürüldüğünde göstergenin ibresi her turda bir çevrim tamamlar. [[K6 s. 319–320]]'
      : 'Motor kipinde bobine verilen akım elektromanyetik kuvvet oluşturarak mili döndürür. [[K6 s. 318–319]]',
  });
  const sebeke = sec('ulke', 'Şebeke', [ ['bk', 'Birleşik Krallık'], ['ka', 'Kuzey Amerika']]);
  const etkin = p => p.ulke === 'bk' ? 240 : 120;
  const frekans = p => p.ulke === 'bk' ? 50 : 60;
  const gerilim = (ms, p) => etkin(p) * Math.SQRT2 * Math.sin(2 * Math.PI * frekans(p) * ms / 1000);
  VIZ.fk19_ac = (el) => SEKIL.grafik(el, {
    baslik: 'Şebekede bir anın gerilimi', vb: [640, 310], vbDar: [360, 310],
    x: { min: 0, max: 40, ad: 'Zaman (ms)', adimlar: [0, 10, 20, 30, 40] },
    y: { min: -340, max: 340, ad: 'V', adimlar: [-240, 0, 240] },
    secenek: sebeke,
    param: [{ id: 'ms', ad: 'Zaman', min: 0, max: 40, adim: 0.5, deger: 5, birim: 'ms' }],
    egriler: [{ f: gerilim, renk: 'accent' }],
    noktalar: p => [{ x: p.ms, y: gerilim(p.ms, p) }],
    yatay: p => [{ y: etkin(p), renk: 'ok', ad: 'Etkin gerilim' }],
    okuma: p => `${frekans(p)} Hz ve ${etkin(p)} V RMS için tepe ${fmt(etkin(p) * Math.SQRT2)} V, işaretli andaki gerilim ${fmt(gerilim(p.ms, p))} V’tur. [[K6 s. 320–321]] [[K6 s. 325]]`,
  });

  const kare = ms => (240 * Math.SQRT2 * Math.sin(ms * Math.PI / 10)) ** 2;
  VIZ.fk19_rms = (el) => SEKIL.grafik(el, {
    baslik: 'Bir çevrimde gerilim karelerinin ortalaması', vb:[640,296], vbDar:[380,312],
    x:{min:0,max:20,ad:'Zaman (ms)',adimlar:[0,5,10,15,20]},
    y:{min:0,max:120,ad:'',adimlar:[0,57.6,115.2]},
    param:[{id:'ms',ad:'Örnekleme anı',min:0,max:20,adim:0.5,deger:15,birim:'ms'}],
    egriler:[{f:x=>kare(x)/1000,renk:'basic'}],
    yatay:()=>[{y:57.6,renk:'clin'}],
    noktalar:p=>[{x:p.ms,y:kare(p.ms)/1000}],
    ek(S,p,X,Y) {
      const alan = Array.from({length:121},(_,i)=>[X(i/6),Y(kare(i/6)/1000)]);
      return `<path d="${S.d(alan)} L${X(20)} ${Y(0)} Z" fill="${S.renk('basic')}" opacity=".10"/>`
        + S.t(X(0)+4,Y(116),'10³ V²',{c:'k'})
        + S.t(X(10),Y(57.6)-6,'Ortalama',{...kucuk,renk:'clin'});
    },
    okuma:p=>`Seçili anda gerilim ${fmt(240*Math.SQRT2*Math.sin(p.ms*Math.PI/10))} V, karesi ${Math.round(kare(p.ms)).toLocaleString('tr-TR')} V²’dir. [[K6 s. 321]] Bir çevrimde karelerin ortalaması 57 600 V², bunun karekökü 240 V RMS’tir. [[K6 s. 321]]`,
  });

  function sargi(S,x,yon,adet,renk) {
    const ust=69, adim=82/adet;
    const dis = yon*20, ic = -dis;
    let tel = yol(S,`M${yon*63} ${ust}H${dis} M${dis} ${ust+82}H${yon*63}`,'none',renk,3.5);
    for (let i=0;i<adet;i++) {
      const y=ust+i*adim, arka=y+adim/2, alt=y+adim;
      // Arka yarım tur yalnızca çekirdeğin iki yanından görünür.
      tel += yol(S,`M${dis} ${y} Q${dis} ${y-3} ${yon*13} ${y-3} M${-yon*13} ${arka-3} Q${ic} ${arka-3} ${ic} ${arka}`,'none',renk,3.5);
      const on = `M${ic} ${arka} C${ic} ${arka+4} ${dis} ${alt+4} ${dis} ${alt}`;
      tel += yol(S,on,'none',renk,3.5)+yol(S,on,'none','paper',0.7);
    }
    return tası(x,0,tel);
  }
  VIZ.fk19_trafo = (el) => SEKIL.sahne(el, {
    baslik:'İki sargı arasında değişen çekirdek akısı',vb:[640,238],vbDar:[360,238],hareket:true,sure:4,
    param:[{id:'oran',ad:'Sekonder / primer sarım oranı',min:0.5,max:2,adim:0.5,deger:0.5}],
    ciz(S,t,{oran}) {
      let sac='';
      for (let i=-2;i<=2;i++) {
        const pay=i*4;
        sac+=yol(S,`M${-84-pay} ${44-pay}h${168+2*pay}v${118+2*pay}h${-168-2*pay}Z`,'none','muted',1);
      }
      const genlik=Math.cos(t*Math.PI/2);
      const yon=genlik>0 ? 1 : -1;
      return tası(S.w/2,0,yol(S,'M-84 44H84V162H-84Z','none','chip',27)+sac
        + `<g opacity="${Math.abs(genlik)}">` + S.ok([ [-47*yon,44],[47*yon,44] ],{renk:'accent',w:3})
        + S.ok([ [47*yon,162],[-47*yon,162] ],{renk:'accent',w:3})+'</g>'
        + sargi(S,-84,-1,8,'basic')+sargi(S,84,1,8*oran,'clin')
        + S.t(0,104,['Manyetik','akı'],kucuk)
        + S.t(-84,200,['Primer','240 V'],orta)+S.t(84,200,['Sekonder',fmt(240*oran)+' V'],orta));
    },
    metin:({oran})=>`Sarım oranı ${fmt(oran)} olduğunda sekonder gerilimi ${fmt(240*oran)} V, ideal çıkış akımı ise giriş akımının ${(1/oran).toLocaleString('tr-TR',{maximumFractionDigits:2})} katıdır. [[K6 s. 322–323]]`,
  });

  function direk(S,x,y) {
    return tası(x,y,yol(S,'M-16 83L0 0 16 83 M-10 61l21 12 -18 -29 14 7 -10 -25 M10 61l-21 12 18 -29 -14 7 10 -25 M-22 25L0 14l22 11Z M-16 12L0 4l16 8Z','none','muted',1.8)
      + yol(S,'M-21 26v6m42 -6v6m-36 -20v5m30 -5v5','none','basic',3));
  }
  function hatTrafosu(S,x) {
    let govde=yol(S,'M-14 128h28v24h-28Z','basic-soft','basic')
      + yol(S,'M-9 128v-15m18 15v-15m-22 2h8m-8 4h8m10 -4h8m-8 4h8','none','basic',2);
    for (let i=-8;i<=8;i+=4) govde+=yol(S,`M${i} 134v12`,'none','basic',1);
    return tası(x,0,govde);
  }
  VIZ.fk19_iletim = (el) => SEKIL.sahne(el,{
    baslik:'Santral, yükseltici, havai hat ve alçaltıcı trafo',vb:[640,246],vbDar:[360,252],hareket:true,sure:5,
    secenek:sec('yuk','Tüketici',[ ['ev','Ev'],['hastane','Hastanede güçlü cihaz'] ]),
    ciz(S,t,{yuk}) {
      const w=S.w, sol=S.dar?74:128, sag=w-sol, ortaX=w/2, aciklik=S.dar?42:93;
      const a=ortaX-aciklik,b=ortaX+aciklik;
      const santral=yol(S,'M7 150l5 -50h10l4 36 12 -8v9l11 -8v23H7Z','chip','ink')
        + yol(S,'M13 109h9m-10 5h11M32 143h4m6 0h4','none','muted',2);
      const tuketici=yuk==='ev'
        ? yol(S,'M-23 132l21 -21 22 21h-5v20H-17v-20Z','clin-soft','clin')+yol(S,'M-5 152v-15h9v15','none','clin')
        : yol(S,'M-22 152v-35h13v-13h27v48Z','clin-soft','clin')+yol(S,'M-1 117h11m-5 -5v10M-15 130h5m11 0h6m-22 9h5m11 0h6','none','clin',3);
      let teller='';
      for (const [ofset, kot] of [ [-21,76],[-15,61] ]) {
        const ilk = a+ofset, son = b+ofset;
        const d = `M${sol+8} 113 Q${ilk} 102 ${ilk} ${kot} Q${(ilk+son)/2} ${kot+20} ${son} ${kot} Q${son+16} 96 ${sag-8} 113`;
        teller += yol(S,d,'none','basic',1.8);
        if (kot === 61) {
          const u = t/5;
          teller += S.daire(ilk+(son-ilk)*u,kot+40*u*(1-u),3.5,{dolgu:'accent',renk:'paper'});
        }
      }
      return S.t(ortaX,26,'İletim hattı · ≈ 400 kV',orta)
        + direk(S,a,44)+direk(S,b,44)+teller+santral+hatTrafosu(S,sol)+hatTrafosu(S,sag)
        + tası(w-28,0,tuketici)+yol(S,`M49 143H${sol-14} M${sag+14} 143H${w-48}`,'none','basic',2)
        + S.t(9,178,'Santral',{c:'b'})+S.t(w-9,178,yuk==='ev'?'Ev':'Hastane',{a:'end',c:'b'})
        + S.t(9,199,'Birkaç yüz V',{c:'k'})+S.t(w-9,199,yuk==='ev'?'240 V':'415 V',{a:'end',c:'k'})
        + S.t(ortaX,233,'Yükseltici trafo → Hat → Alçaltıcı trafo',kucuk);
    },
    metin:({yuk})=>`Santral ucunda gerilim yükseltilince aynı güç daha düşük akımla taşınır ve hat kaybı azalır. [[K6 s. 324]] Alçaltıcı trafo ${yuk==='ev'?'evi 240 V ile':'bazı güçlü hastane cihazlarını 415 V ile'} besler. [[K6 s. 324–325]]`,
  });
  VIZ.fk19_kayip = (el) => SEKIL.grafik(el, {
    baslik: 'Aynı kabloda akım ve ısı kaybı', vb: [640, 260], vbDar: [360, 260],
    x: { min: 0, max: 1, ad: 'Akım / başlangıç akımı', adimlar: [0, 0.5, 1] },
    y: { min: 0, max: 1, ad: 'Kayıp oranı', adimlar: [0, 0.5, 1] },
    param: [{ id: 'akim', ad: 'Başlangıca göre akım', min: 0, max: 1, adim: 0.05, deger: 0.5 }],
    egriler: [{ f: x => x * x, renk: 'accent' }],
    noktalar: p => [{ x: p.akim, y: p.akim ** 2 }],
    okuma: p => `Kablo direnci sabitken akım başlangıcın %${(100 * p.akim).toLocaleString('tr-TR')}’i düzeyindedir. [[K6 s. 324]] Kablodaki ısı kaybı başlangıç kaybının %${(100 * p.akim ** 2).toLocaleString('tr-TR')}’i olur. [[K6 s. 324]]`,
  });

  // 6) BS 1363 fiş bağlantıları (SEKIL.cizim)
  VIZ.fk19_fis = (el) => SEKIL.cizim(el, {
    baslik: 'Üç pimli BS 1363 şebeke fişinin iç yapısı',
    giris: 'Pimlere, renkli tellere ve sigortaya dokunun. [[K6 s. 325–327]]',
    gorunumler: [{
      ad: 'İç görünüm', resim: 'img/fizik/19-fis.webp', en: 1024, boy: 1024,
      noktalar: [
        { x: 503, y: 170, ad: 'Toprak pimi', metin: 'Toprak pimi yerel toprak bağlantısına gider, bu bağlantı genellikle binanın dışına gömülü bir metal kazıktır. [[K6 s. 326]]' },
        { x: 264, y: 241, ad: 'Toprak teli (sarı-yeşil)', metin: 'Güvenlik amacıyla hatalı veya kaçak akımları toprağa iletir. [[K6 s. 326–327]]' },
        { x: 332, y: 575, ad: 'Nötr pimi', metin: 'Sol alt pim cihazdan dönen akımın trafo merkezine gidiş ucudur. [[K6 s. 326–327]]' },
        { x: 470, y: 596, ad: 'Nötr teli (mavi)', metin: 'Pasif dönüş yoludur; yüksüzken 0 V’ta kalır ve trafo merkezindeki toprak bağlantısı gibidir. [[K6 s. 326–327]]' },
        { x: 744, y: 488, ad: 'Kartuş sigorta', metin: 'Sigorta, BS 1363 fişinin gövdesi içindedir. [[K6 s. 325]]' },
        { x: 636, y: 689, ad: 'Canlı/faz teli (kahverengi)', metin: 'Santralden gelen etkin bağlantı olup dokunulduğunda elektrik çarpmasına yol açan en tehlikeli teldir. [[K6 s. 326–327]]' },
        { x: 648, y: 575, ad: 'Canlı/faz pimi', metin: 'Bu pim, cihazı prizin aktif faz bağlantısına bağlar. [[K6 s. 325–327]]' },
      ],
    }],
  });
})();
