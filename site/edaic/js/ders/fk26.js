(function () {
  'use strict';
  const VIZ = window.VIZ;
  const sahne = { vb: [360, 218], vbDar: [360, 218], hareket: true, sure: 5 };
  const orta = { a: 'middle', c: 'b' };
  const secim = (ad, adlar) => ({
    id: 'secim', ad, liste: adlar.map((etiket, i) => ({ d: String(i), ad: etiket }))
  });
  const nokta = (x, y, ad, metin) => ({ x, y, ad, metin });
  const yuzde = t => 100 * Math.pow(0.5, t / 110);
  const yol = (S, d, dolgu, renk = 'none', w = 1.5) =>
    '<path fill-rule="evenodd" d="' + d + '" fill="' + S.renk(dolgu) + '" stroke="' + S.renk(renk) +
    '" stroke-width="' + w + '" stroke-linejoin="round" stroke-linecap="round"/>';
  const grup = (donus, ic) => '<g transform="' + donus + '">' + ic + '</g>';
  const saydam = (op, ic) => '<g opacity="' + op + '">' + ic + '</g>';
  const dizi = (n, ciz) => Array.from({ length: n }, (_, i) => ciz(i)).join('');
  const konum = (x, y) => 'translate(' + x + ' ' + y + ')';
  const daire = (S, x, y, r, renk) => S.daire(x, y, r, { dolgu: renk, renk });
  const parcacik = (S, x, y, r, renk) => daire(S, x, y, r, renk) +
    saydam(.55, yol(S, 'M' + (x-r*.64) + ' ' + (y-r*.12) + ' q0 -' + r*.52 + ' ' + r*.52 + ' -' + r*.52, 'none', 'paper', 2));

  VIZ.fk26_izotop = el => SEKIL.sahne(el, {
    ...sahne, baslik: 'Hidrojen izotoplarının çekirdeklerini karşılaştırın',
    secenek: secim('Vurgulanan izotop', ['Hidrojen-1', 'Döteryum', 'Trityum']),
    ciz: (S, t, p) => {
      const atom = i => {
        const x = 60 + 120*i, y = 88;
        const a = t * Math.PI*2/5;
        const renk = i === +p.secim ? 'accent' : 'muted';
        const cekirdek = (i ? parcacik(S,7,-5,10,'muted') : '') +
          (i === 2 ? parcacik(S,6,10,10,'muted') : '') +
          parcacik(S,i ? -8 : 0,0,10,'clin');
        return grup(konum(x,y),
          S.daire(0,0,47,{dolgu:'basic-soft',renk,w:i === +p.secim ? 2.8 : 1}) +
          yol(S,'M-45 0 C-45 -22 45 -22 45 0 S-45 22 -45 0Z','none','basic') +
          cekirdek + parcacik(S,45*Math.cos(a),16.5*Math.sin(a),4,'basic')) +
          S.t(x,157,['¹H','²H','³H'][i],orta) + S.t(x,179,i+' nötron',{a:'middle'});
      };
      return dizi(3,atom) + daire(S,81,204,5,'clin') + S.t(92,209,'Proton') +
        daire(S,163,204,5,'muted') + S.t(174,209,'Nötron') +
        daire(S,247,204,4,'basic') + S.t(258,209,'Elektron');
    },
    metin: p => ['Hidrojen-1’in çekirdeğinde yalnız bir proton vardır. [[K6 s. 412]]',
      'Döteryumun kararlı çekirdeğinde bir proton ve bir nötron bulunur. [[K6 s. 412–413]]',
      'Trityumun çekirdeğinde bir proton ve iki nötron bulunur. Bu izotop radyoaktiftir. [[K6 s. 413]]'][p.secim]
  });

  VIZ.fk26_engel = el => SEKIL.sahne(el, {
    ...sahne, baslik:'Kâğıt, alüminyum ve kurşunda giricilik',
    secenek:secim('Vurgulanan iz',['Alfa','Beta','Gama']),
    ciz:(S,t,p) => {
      const levha = (x,kalin,renk,dolgu) => grup(konum(x,32),
        yol(S,'M0 0 l18 -11 v130 l-18 11Z',dolgu,renk) +
        yol(S,'M18 -11 h'+kalin+' v130 l-18 11 H0 l18 -11Z',renk,renk) +
        yol(S,'M0 0 l18 -11 h'+kalin+' l-18 11Z',dolgu,renk));
      const son = [101,196,306];
      return levha(98,1,'muted','paper') + levha(192,6,'basic','basic-soft') +
        levha(283,30,'muted','line') + dizi(3,i => {
          const y = 57+43*i, x = son[i], secili = i === +p.secim;
          const px = 40+(x-40)*Math.min(1,t/3.5);
          const paket = i === 0 ? parcacik(S,-3,-2,3,'clin')+parcacik(S,2,-2,3,'muted')+
            parcacik(S,-3,3,3,'muted')+parcacik(S,2,3,3,'clin') : i === 1 ? parcacik(S,0,0,4,'basic') :
            yol(S,'M-9 0 q3 -9 6 0 t6 0 t6 0','none','accent',2);
          return S.t(19,y+5,['α','β','γ'][i],orta) + saydam(secili ? 1 : .55,
            S.cizgi([ [38,y],[x,y] ],{renk:'accent',w:secili?2.7:1.4}) +
            grup(konum(px,y),paket) + yol(S,'M'+x+' '+(y-5)+'v10','none','accent',2));
        }) + S.t(105,191,'Kâğıt',orta)+S.t(201,191,'Alüminyum',orta)+S.t(304,191,'Kurşun',orta);
    },
    metin:p => ['Alfa parçacığını tek yaprak kâğıt durdurabilir. [[K6 s. 413]]',
      'Beta parçacığı kâğıdı geçer. Birkaç milimetre alüminyum onu durdurabilir. [[K6 s. 413]]',
      'Gama ışınlarını zayıflatmak için kalın kurşun veya beton gerekir. İzler şematiktir. [[K6 s. 413–414]]'][p.secim]
  });

  VIZ.fk26_yari = (el) => SEKIL.grafik(el, {
    baslik: 'Flor-18’in üstel bozunması', vb: [550, 310], vbDar: [360, 290],
    x: { min: 0, max: 330, ad: 'Geçen süre (dk)', adimlar: [0,110,220,330] },
    y: { min: 0, max: 100, ad: 'Kalan (%)', adimlar: [0,25,50,75,100] },
    param: [{ id: 'sure', ad: 'Geçen süre', min: 0, max: 330, deger: 110, adim: 1, birim: 'dk' }],
    egriler: [{ f: yuzde, renk: 'accent' }],
    noktalar: p => [{ x: p.sure, y: yuzde(p.sure) }],
    dikey: p => [{ x: p.sure }], yatay: p => [{ y: yuzde(p.sure) }],
    okuma: p => p.sure + ' dakika sonra başlangıçtaki flor-18 çekirdeklerinin yaklaşık %' +
      yuzde(p.sure).toLocaleString('tr-TR', { maximumFractionDigits: 1 }) + ' kadarı kalır. [[K6 s. 415–416]] [[K6 s. 423]]'
  });

  VIZ.fk26_iyon = el => SEKIL.sahne(el, {
    ...sahne, baslik:'Dış kabuktan elektron kopması',
    secenek:secim('Foton',['X-ışını / gama','Görünür ışık']),
    ciz:(S,t,p) => {
      const yuksek = p.secim === '0';
      const ilerleme = S.clamp((t-2)/1.6,0,1);
      const serbest = yuksek && t >= 2;
      const x = 117 + (serbest ? 108*ilerleme : 0);
      const y = 84 - (serbest ? 50*ilerleme : 0);
      const frekans = yuksek ? 7 : 18;
      const foton = dizi(24,i => (i ? ' L' : 'M')+(i-23)+' '+(4*Math.sin(i*2*Math.PI/frekans)));
      return S.daire(180,113,69,{dolgu:'basic-soft',renk:'basic'}) +
        parcacik(S,180,113,13,'clin') + S.t(180,118,'+',orta) +
        S.t(180,207,serbest ? 'Pozitif iyon' : 'Nötr atom',orta) +
        S.cizgi([ [27,84],[117,84] ],{kesik:true,renk:'muted',w:1}) +
        (!yuksek || t<2 ? grup(konum(yuksek ? 34+83*t/2 : 34+290*t/5,84),yol(S,foton,'none','accent',2.5)) : '') +
        (serbest ? S.cizgi([ [117,84],[x,y] ],{kesik:true,renk:'basic'}) : '') +
        parcacik(S,x,y,7,'basic') + S.t(x+13,y-6,'e⁻',{c:'b'}) +
        S.t(19,116,'Foton') + (serbest ? S.t(237,65,'Kopan elektron',{c:'k'}) : '');
    },
    metin:p => p.secim === '0' ?
      'Yüksek enerjili foton bir dış elektronu koparabilir. Oluşan iyonun başlattığı kimyasal tepkimeler hücreye veya DNA’ya zarar verebilir. [[K6 s. 417]]' :
      'Görünür ışıkta foton enerjisi düşüktür. Bu örnekte dış elektron atoma bağlı kalır. [[K6 s. 416–417]]'
  });

  // Aksiyel toraks: göğüs duvarı, iki akciğer, mediasten ve arkada omur.
  function toraks(S) {
    const akciger = 'M-13 -29 C-32 -47 -68 -28 -72 -3 C-77 17 -60 33 -34 30 Q-15 29 -13 13 Q-24 -3 -13 -17Z';
    return yol(S,'M0 -40 C35 -48 77 -37 84 -8 C96 20 67 40 30 42 Q0 46 -30 42 C-67 40 -96 20 -84 -8 C-77 -37 -35 -48 0 -40Z','clin-soft','clin',2) +
      yol(S,akciger,'basic-soft','basic') + grup('scale(-1 1)',yol(S,akciger,'basic-soft','basic')) +
      yol(S,'M-9 -17 C0 -25 21 -19 26 -5 Q33 13 13 20 Q-4 22 -13 9 Q-21 -2 -9 -17Z','clin-soft','clin') +
      yol(S,'M-10 25 Q0 19 10 25 L9 34 L3 35 L0 42 L-3 35 L-9 34Z','paper','muted') +
      dizi(2,i => grup('scale('+(i?-1:1)+' 1)',yol(S,'M-20 -1 l-18 -7 -13 -9 m13 9 l-13 5 M-20 -1 l-22 12 -13 1','none','basic',1.4)));
  }

  VIZ.fk26_tedavi = el => SEKIL.sahne(el, {
    ...sahne, baslik:'Toraks kesitinde dıştan ışınlama',
    secenek:secim('Işın alanı',['Farklı açılar','Tek yol']),
    ciz:(S,t,p) => {
      const acilar = p.secim === '0' ? [-128,180,128] : [180];
      const alan = a => {
        const cikis = a === 180 ? 150 : 87;
        return grup('translate(216 111) rotate('+a+')',
        saydam(.20,yol(S,'M-100 -5 L'+cikis+' -12 V12 L-100 5Z','accent')) +
        yol(S,'M-119 -14 h13 l9 7 v14 l-9 7 h-13 q-5 -14 0 -28Z','muted','ink') +
        yol(S,'M-106 -7 h9 v14 h-9Z','paper','muted') +
        S.akis([ [-96,0],[cikis,0] ],t,{n:3,r:2,hiz:.36,renk:'accent'}));
      };
      return grup('translate(180 111) scale(1.28)',toraks(S)) + acilar.map(alan).join('') +
        grup('translate(216 111)',yol(S,'M-9 -4 Q-8 -12 0 -9 Q6 -13 10 -5 Q15 2 7 8 Q2 14 -5 9 Q-14 9 -9 -4Z','warn-soft','warn',2)) +
        S.cizgi([ [211,119],[188,172],[152,172] ],{renk:'muted',w:1}) + S.t(146,177,'Tümör',{a:'end',c:'b'}) +
        S.t(14,20,'Toraks · enine kesit',{c:'k'});
    },
    metin:p => p.secim === '0' ? 'Farklı yönlerden gelen demetler tümörde örtüşür. Hedef, çevresindeki dokuya göre daha yüksek doz alır. [[K6 s. 418]]' :
      'Tek demet tümöre ulaşırken yolundaki sağlıklı dokuyu da ışınlar. Alan genişlikleri şematiktir. [[K6 s. 418]]'
  });

  VIZ.fk26_tup = (el) => SEKIL.cizim(el, {
    baslik: 'Röntgen tüpünün kesiti', giris: 'Filamandan başlayarak elektronun hedefini ve X-ışınının çıkış yolunu bulun. [[K6 s. 419]]',
    gorunumler: [{ ad:'Yan kesit', resim:'img/fizik/26-tup.webp', en:1024, boy:525, noktalar:[
      nokta(332,163,'Tungsten filaman','Katot ısındığında vakuma elektron salar. [[K6 s. 419]]'),
      nokta(450,150,'Vakum','Elektronlar vakumda pozitif anoda doğru hızlandırılır. [[K6 s. 419]]'),
      nokta(562,205,'Eğimli anot hedefi','Elektronların çarptığı metal hedefte X-ışınları oluşur. [[K6 s. 419]]'),
      nokta(836,172,'Soğutma bölümü','Elektronların hedefte yavaşlamasıyla açığa çıkan ısı uzaklaştırılmalıdır. [[K6 s. 419]]'),
      nokta(256,305,'Kurşun zırh','Kalın zırh tüpten radyasyon sızmasını sınırlamayı amaçlar. [[K6 s. 419]]'),
      nokta(538,346,'Çıkış penceresi','Zırhtaki küçük açıklık demetin geçmesine izin verir. [[K6 s. 419]]'),
      nokta(550,445,'Filtre dizisi','Dar demet çıkışta bir dizi filtreden geçer. [[K6 s. 419]]')
    ] }]
  });

  VIZ.fk26_spect = el => SEKIL.sahne(el, {
    ...sahne, baslik:'Organ kesitinde izleyici dağılımı ve gama kamerası',
    secenek:secim('İnceleme',['Beyin','Streste miyokart']),
    ciz:(S,t,p) => {
      const beyin = p.secim === '0';
      const yarim = 'M-3 -41 C-21 -50 -51 -32 -51 -4 C-56 29 -34 47 -10 43 Q-3 43 -2 30Z';
      const kivrim = 'M-6 -29 q-10 -5 -16 8 t-16 7 M-7 -8 q-9 9 -20 1 M-41 4 q9 -4 15 7 t17 6 M-33 28 q11 -1 18 8';
      const doku = beyin ? dizi(2,i => grup('scale('+(i?-1:1)+' 1)',yol(S,yarim,'basic-soft','basic') +
        yol(S,kivrim,'none','basic',1.4))) :
        yol(S,'M-46 -8 C-44 -41 -12 -48 18 -38 C49 -29 54 4 35 29 C17 51 -21 50 -40 29 Q-51 14 -46 -8Z M-22 -4 Q-19 -26 4 -22 Q28 -20 26 2 Q24 27 0 26 Q-25 24 -22 -4Z','clin-soft','clin');
      const izler = [];
      for(let i=0;i<48;i++) {
        const a=i*2.4, r=beyin ? Math.sqrt((i+.5)/48) : .68+.28*((i*7)%13)/12;
        const x=(beyin?48:45)*Math.cos(a)*r, y=40*Math.sin(a)*r;
        if ((beyin && Math.abs(x)<4) || (!beyin && x>15 && i%4)) continue;
        izler.push([x,y]);
      }
      const kaynak = izler[Math.floor(t)%izler.length];
      const merkez = [153,127], sx=merkez[0]+kaynak[0], sy=merkez[1]+kaynak[1];
      const faz=t%1;
      return grup(konum(...merkez),doku+dizi(izler.length,i=>daire(S,...izler[i],2.2,'accent'))) +
        yol(S,'M88 17 H218 l-5 17 H92Z','muted','ink') +
        dizi(23,i=>yol(S,'M'+(96+5*i)+' 25 v9','none','paper',1.6)) +
        S.t(226,28,'Gama kamerası',{c:'k'}) +
        S.cizgi([ [sx,sy],[sx,35] ],{renk:'accent',kesik:true,w:1.2}) +
        parcacik(S,sx,S.lerp(sy,35,faz),4,'accent') +
        S.t(180,205,beyin?'Beyinde izleyici tutulumu':'Miyokartta bölgesel tutulum',orta);
    },
    metin:p => p.secim === '0' ? 'Noktalar izleyiciyi gösterir. ⁹⁹ᵐTc-HMPAO’nun beyin dokusuna alınma hızı kan akımıyla orantılıdır. Kamera yayılan gama fotonlarını algılar. [[K6 s. 421]]' :
      'Stres altında az kanlanan miyokart bölgesinde daha az izleyici tutulur. Seyrek noktalar bu bölgeyi gösterir. [[K6 s. 421]]'
  });

  VIZ.fk26_pet = el => SEKIL.sahne(el, {
    ...sahne, baslik:'Yok oluş ve dedektör çiftinin eşzamanlı kaydı',
    secenek:secim('Algılama',['Eşzamanlı çift','Tek kayıt']),
    param:[{id:'yon',ad:'Foton çiftinin yönü',min:0,max:180,adim:10,deger:20,birim:'°'}],
    ciz:(S,t,p) => {
      const u=S.clamp((t-.85)/2.0,0,1), cift=p.secim==='0';
      const indis=Math.round(p.yon/10)%36;
      const halka=dizi(36,i => {
        const etkin=u===1 && (i===indis || (cift && i===(indis+18)%36));
        return grup('rotate('+i*10+')',yol(S,'M81 -6 L93 -7 V7 L81 6Z',
          etkin?'accent':'basic-soft',etkin?'accent':'basic',1));
      });
      const izler=dizi(2,i => grup('rotate('+(p.yon+180*i)+')',
        S.cizgi([ [0,0],[81,0] ],{renk:'accent',w:1.4,kesik:true}) +
        (t>=.85 ? parcacik(S,u*81,0,3.5,'accent') : '')));
      const carp = t<.85 ? parcacik(S,-10*(1-t/.85),0,3,'clin') + parcacik(S,9*(1-t/.85),0,3,'basic') :
        yol(S,'M-4 -4 l8 8 m0 -8 l-8 8','none','warn',2);
      return grup('translate(180 101)',grup('scale(.77)',toraks(S))+halka+izler+carp) +
        S.t(180,211,u===1 ? (cift?'Karşılıklı çift kaydedildi':'Yalnız bir kayıt') : (t<.85?'Pozitron ve elektron':'Zıt yönlü gama fotonları'),orta);
    },
    metin:p=>p.secim==='0' ? 'Pozitron ve elektron yok olduğunda iki gama fotonu zıt yönlere gider. Eşzamanlı kayıt, ortak kökeni iki dedektör arasındaki doğruyla ilişkilendirir. [[K6 s. 422–423]]' :
      'Yok oluş yine iki foton üretir. Yalnız bir dedektör sinyal verdiğinde koinsidans kaydı oluşmaz. [[K6 s. 422]]'
  });

  VIZ.fk26_tarama = el => SEKIL.sahne(el, {
    ...sahne, hareket:false, baslik:'Toraks kesitinden geçen yelpaze demet',
    param:[{id:'aci',ad:'Tüpün halka üzerindeki açısı',min:0,max:360,adim:1,deger:0,birim:'°'}],
    ciz:(S,t,p) => {
      const fan=yol(S,'M0 -75 L49 63 Q0 98 -49 63Z','accent');
      const isinlar=dizi(9,i=>{
        const a=(i-4)*.15;
        return S.cizgi([ [0,-75],[81*Math.sin(a),81*Math.cos(a)] ],{renk:'accent',w:.8});
      });
      const duzenek=yol(S,'M-19 -92 h38 l3 10 -12 6 H-9 l-13 -6Z','muted','ink') +
        yol(S,'M-7 -80 h14 l-3 5 h-8Z','paper','ink') +
        dizi(13,i=>grup('rotate('+((i-6)*6)+')',yol(S,'M-4 81 h8 l.6 7 h-9Z','basic-soft','basic',1)));
      return grup('translate(180 104)',S.daire(0,0,91,{dolgu:'none',renk:'line',w:11}) +
        grup('scale(.79)',toraks(S)) + grup('rotate('+p.aci+')',saydam(.17,fan)+saydam(.75,isinlar)+duzenek)) +
        S.t(180,212,'Tüp ve karşı dedektör dizisi',orta);
    },
    metin:p=>'Seçili açı '+p.aci+'°. Tüp ve karşısındaki dedektör birlikte döner. Aynı kesitten farklı yönlerde alınan ölçümler kesit görüntüsünü oluşturur. [[K6 s. 423–424]]'
  });

  VIZ.fk26_bt = (el) => SEKIL.cizim(el, {
    baslik:'BT halkasının önden kesiti', giris:'Tüpü bulun, sonra halkanın karşı tarafındaki dedektörü seçin. [[K6 s. 424]]',
    gorunumler:[{ad:'Önden',resim:'img/fizik/26-bt.webp',en:1024,boy:936,noktalar:[
      nokta(511,157,'X-ışını tüpü','Tüp tarama sırasında hasta çevresinde döner. [[K6 s. 424]]'),
      nokta(697,698,'Dedektör','Dedektör tüpün karşısında kalacak biçimde onunla birlikte döner. [[K6 s. 424]]'),
      nokta(509,646,'Hasta masası','Masadaki hasta halkaya göre ilerlerken sürekli spiral tarama elde edilir. [[K6 s. 424]]'),
      nokta(858,460,'Tarayıcı halkası','Tarama sırasında hasta halka açıklığından geçer. [[K6 s. 424]]')
    ]}]
  });
})();
