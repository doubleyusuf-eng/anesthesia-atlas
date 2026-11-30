/* K3 · Sıvı kompartımanları ve kristalloidler */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const secim = (ad, adlar) => ({ id: 'secili', ad, liste: adlar.map(d => ({ d, ad: d })) });
  const etiket = (S, x, y, ad, renk = 'ink') => S.t(x, y, ad, { a: 'middle', c: 'b', renk });
  const yol = (S, d, dolgu, kenar = 'none', kalinlik = 1.6) =>
    `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(kenar)}" stroke-width="${kalinlik}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const grup = (x, y, k, svg) => `<g transform="translate(${x} ${y}) scale(${k})">${svg}</g>`;
  const akis = (S, noktalar, t, renk, n = 3) =>
    S.ok(noktalar, { renk, w: 2 }) + S.akis(noktalar, t, { renk, n, r: 3.5, hiz: 0.32 });

  function hucre(S, x, y, k, dolgu) {
    return grup(x, y, k,
      yol(S, 'M-51 1C-54-19-37-33-15-34C7-35 17-27 35-24C55-20 61-1 48 17C39 32 19 33 0 31C-21 29-47 24-51 1Z', dolgu, 'basic', 2.8)
      + yol(S, 'M-19 0C-19-12-4-18 9-12C22-7 20 6 9 12C-4 19-18 13-19 0Z', 'basic-soft', 'basic')
      + yol(S, 'M-40-9Q-35-21-24-22M25 21Q37 19 42 12', 'none', 'basic'));
  }
  function kapiller(S, y, t, gliko, dolgu = 'clin-soft') {
    const w = S.w, l = 14, r = w - l, boy = 53;
    let svg = yol(S, `M${l} ${y}Q${w / 2} ${y + 7} ${r} ${y}v${boy}Q${w / 2} ${y + boy + 7} ${l} ${y + boy}Z`, dolgu);
    for (const dy of [0, boy]) {
      const count = S.dar ? 6 : 10;
      const dx = (r - l) / count;
      for (let i = 0; i < count; i++) {
        const x = l + i * dx, yy = y + dy + 3 * Math.sin(Math.PI * i / count);
        svg += yol(S, `M${x} ${yy}q${dx * 0.45} -8 ${dx} 0q${-dx * 0.45} 9 ${-dx} 0Z`, 'clin-soft', 'clin')
          + `<ellipse cx="${x + dx * 0.47}" cy="${yy}" rx="5" ry="2" fill="${S.renk('clin')}"/>`;
      }
    }
    if (gliko) {
      for (let x = l + 4; x < r - 4; x += 8) {
        const yy = y + boy + 3 * Math.sin(Math.PI * (x-l)/(r-l));
        svg += yol(S, `M${x} ${yy - 2}l2 -10m-1 6l-4 -4m5 1l3 -4`, 'none', 'ok', 1.4);
      }
    }
    const n = S.dar ? 4 : 7;
    for (let i = 0; i < n; i++) {
      const x = l + 17 + ((i / n + t * 0.056) % 1) * (r - l - 34);
      svg += grup(x, y + 24 + 3 * Math.sin(i), 1,
        '<g transform="rotate(-12)">' + yol(S, 'M-14 0C-13-8-2-7 3-5C11-7 17-3 14 2C10 10-14 9-14 0Z', 'clin', 'clin')
        + yol(S, 'M-8 0Q0 5 8-1', 'none', 'clin-soft', 2.6) + '</g>');
    }
    return svg;
  }
  const bolmeler = ['Hücre içi', 'İnterstisyum', 'Plazma'];
  const litre = [30, 12, 3];
  const palet = ['basic', 'ok', 'clin'];
  VIZ.a21a_kompartiman = el => SEKIL.sahne(el, {
    baslik: 'Doku kesitinde vücut suyu', vb: [640, 284], vbDar: [360, 284],
    secenek: secim('Bölme', bolmeler),
    ciz: (S, t, p) => {
      const i = bolmeler.indexOf(p.secili), w = S.w;
      let s = yol(S, `M14 41Q${w/3} 34 ${w-14} 41V179H14Z`, i === 1 ? 'ok-soft' : 'bg');
      for (const f of (S.dar ? [0.24, 0.72] : [0.16, 0.49, 0.8])) {
        s += hucre(S, w * f, 87, 1, i === 0 ? 'basic-soft' : 'paper');
      }
      s += kapiller(S, 138, 0, false, i === 2 ? 'clin-soft' : 'paper');
      const x = w * [S.dar ? 0.24 : 0.16, 0.49, 0.7][i], hedef = [63, 123, 167][i];
      s += S.cizgi([ [x, 29], [x, hedef] ], { renk: palet[i], w: 1.6 })
        + S.daire(x, hedef, 3, { dolgu: palet[i], renk: palet[i] })
        + etiket(S, x, 22, p.secili, palet[i]);
      s += S.t(14, 224, 'Toplam vücut suyu', { c: 'b' }) + S.t(w-14, 224, '45 L', { a: 'end', c: 'b' });
      let sol = 14;
      litre.forEach((v, j) => {
        const dx = (w - 28) * v / 45;
        s += `<rect x="${sol}" y="236" width="${dx}" height="12" fill="${S.renk(palet[j])}" opacity="${i === j ? 1 : 0.52}"/>`
          + etiket(S, sol + dx / 2, 270, v + ' L');
        sol += dx;
      });
      return s;
    },
    metin: p => ({
      'Hücre içi': '75 kg erkekte 45 L vücut suyunun 30 L’si hücrelerin içindedir. [[K3 s. 313]]',
      'İnterstisyum': 'Hücreler ile kapiller arasındaki sıvı 12 L’dir. Elektrolit bileşimi plazmaya benzer. [[K3 s. 313]]',
      'Plazma': 'Eritrositlerin çevresindeki 3 L plazma, 15 L ekstraselüler sıvının damar içindeki bölümüdür. [[K3 s. 313]]',
    })[p.secili],
  });

  function bobrek(S) {
    return yol(S, 'M4-32C-22-42-35-14-32 9C-30 30-10 42 5 30C17 18-3 11 0 2C4-8 19-5 19-16C19-24 13-30 4-32Z', 'clin-soft', 'clin', 2.5)
      + yol(S, 'M1-24C-14-27-26-10-24 9Q-20 28-8 28M-17-11L-4 0L-19 10M-10 19L-4 0Q6 3 9 12V38', 'none', 'clin', 2);
  }
  const modeller = ['Revize', 'Geleneksel', 'Düşük Pc', 'Hacim kinetiği'];
  VIZ.a21a_starling = el => SEKIL.sahne(el, {
    baslik: 'Kapiller sıvı değişimi ve hacim kinetiği', vb: [640, 294], vbDar: [360, 294],
    hareket: true, secenek: secim('Model', modeller),
    ciz: (S, t, p) => {
      const w = S.w, kinetik = p.secili === modeller[3], klasik = p.secili === modeller[1];
      let s = etiket(S, w*0.23, 30, kinetik ? 'İV sıvı' : 'Arteriyoler uç')
        + etiket(S, w*0.77, 30, kinetik ? 'V₁ · Plazma' : 'Venöz uç')
        + kapiller(S, 67, t, !klasik && !kinetik);
      if (kinetik) {
        s += akis(S, [ [w*.23, 36], [w*.23, 89] ], t, 'basic')
          + hucre(S, w*.14, 193, .64, 'basic-soft') + hucre(S, w*.47, 204, .65, 'basic-soft')
          + akis(S, [ [w*.32, 104], [w*.32, 206] ], t, 'basic')
          + etiket(S, w*.29, 253, 'V₂ · İnterstisyum')
          + grup(w*.76, 186, .9, bobrek(S))
          + akis(S, [ [w*.77, 105], [w*.77, 148] ], t, 'clin')
          + akis(S, [ [w*.785, 216], [w*.785, 235] ], t, 'clin', 1)
          + etiket(S, w*.78, 253, 'İdrar');
        return s;
      }
      const dusuk = p.secili === modeller[2];
      for (const f of [.22,.76]) {
        const x = w*f, ters = klasik && f > .5;
        const hat = [ [x, 98], [x, dusuk ? 132 : 181] ];
        s += dusuk ? S.cizgi(hat, { renk:'muted', kesik:true }) : akis(S, ters ? hat.reverse() : hat, t, ters ? 'clin' : 'basic');
      }
      s += etiket(S, w*.5, 210, dusuk ? 'Jv ≈ 0' : 'İnterstisyum');
      if (!klasik && !dusuk) {
        s += yol(S, `M${w*.22} 237Q${w*.21} 219 ${w*.35} 225Q${w*.55} 238 ${w*.88} 224v19Q${w*.60} 255 ${w*.38} 245Q${w*.25} 240 ${w*.22} 237Z`, 'ok-soft', 'ok')
          + akis(S, [ [w*.26, 187], [w*.28, 230], [w*.52, 237], [w*.85, 234] ], t, 'ok', 5)
          + etiket(S, w*.59, 274, 'Lenfatik dönüş', 'ok');
      }
      if (!klasik) s += S.t(w*.5, 155, 'Glikokaliks', { a:'middle', c:'k', renk:'ok' })
        + S.cizgi([ [w*.5,139], [w*.52,116] ], { renk:'ok', w:1.4 });
      return s;
    },
    metin: p => ({
      'Revize':'Revize modelde venöz uçta da sıvı dışarı çıkar. İnterstisyuma geçen sıvı lenf yoluyla dolaşıma döner. [[K3 s. 314]]',
      'Geleneksel':'Geleneksel model, arteriyoler uçta filtrasyon ve venöz uçta plazmaya geri emilim öngörür. [[K3 s. 314]]',
      'Düşük Pc':'Hipovolemide veya indüksiyon sırasında Pc düşünce damar dışına net akış sıfıra yaklaşabilir. [[K3 s. 314–315]]',
      'Hacim kinetiği':'İnfüzyon V₁’e girer. V₂, interstisyumun genişleyebilen bölümüdür. Sıvı, idrarla vücuttan çıkar. [[K3 s. 314–315]]',
    })[p.secili],
  });

  // Na⁺, Cl⁻ (mmol/L), hesaplanan ozmolarite (mOsm/L), etkin ozmolalite (mOsm/kg).
  const sivi = {
    Hartmann: [131,111,278,256], '%0,9 NaCl': [154,154,308,286],
    'Plasma-lyte': [140,98,295,271], '%5 glukoz': [0,0,278,0],
  };
  const sayi = n => n.toLocaleString('tr-TR', { maximumFractionDigits: 2 });
  VIZ.a21a_kristalloid = el => SEKIL.grafik(el, {
    baslik:'Çözelti hacmi ve iyon miktarı', vb:[640,300], vbDar:[380,292],
    secenek:secim('Çözelti', Object.keys(sivi)),
    param:[{id:'hacim', ad:'Çözelti hacmi', min:0, max:1, adim:.05, deger:1, birim:'L'}],
    x:{ min:0,max:1,ad:'Çözelti hacmi (L)',adimlar:[0,.5,1] },
    y:{ min:0,max:160,ad:'İyon miktarı (mmol)',adimlar:[0,50,100,150] },
    egriler:[
      { f:(x,p)=>x*sivi[p.secili][0], ad:'Na⁺', adYer:.72, renk:'basic', w:5 },
      { f:(x,p)=>x*sivi[p.secili][1], renk:'clin', kesik:true, w:2.6 },
    ],
    ek:(S,p,X,Y)=>S.t(X(.35), Y(.35*sivi[p.secili][1]) + (sivi[p.secili][1] ? 18 : -12),
      'Cl⁻', { a:'middle', c:'b k', renk:'clin' }),
    dikey:p=>[{x:p.hacim}],
    noktalar:p=>sivi[p.secili].slice(0,2).map((v,i)=>({x:p.hacim,y:p.hacim*v,renk:i?'clin':'basic'})),
    okuma:p=>`${sayi(p.hacim)} L ${p.secili} içinde ${sayi(p.hacim*sivi[p.secili][0])} mmol Na⁺ ve ${sayi(p.hacim*sivi[p.secili][1])} mmol Cl⁻ bulunur. [[K3 s. 316]]`,
  });

  function karaciger(S) {
    return yol(S,'M-57 15C-58-8-52-27-32-32C-8-42 15-25 42-26Q64-28 56-15C46-1 23 0 9 13C-2 23-11 28-26 26C-43 24-51 39-56 28Z','clin-soft','clin',2.8)
      + yol(S,'M6-27Q6-11-5 9M-41-23Q-30-30-19-29M-32 13Q-15 2-4 0Q11-7 29-14','none','clin',1.7);
  }
  const anyonlar = ['Laktat','Asetat','Glukonat'];
  VIZ.a21a_anyon = el => SEKIL.sahne(el, {
    baslik:'Organik anyonların dönüşümü ve atılımı', vb:[640,250], vbDar:[360,260],
    secenek:secim('Anyon',anyonlar), hareket:true,
    ciz:(S,t,p)=>{
      const w=S.w, renal=p.secili==='Glukonat', asetat=p.secili==='Asetat';
      const cx=w*.5;
      let s = kapiller(S, 31, t, false)
        + etiket(S,w*.22,20,p.secili)
        + akis(S,[ [cx,69],[cx,114] ],t,'basic');
      if (renal) {
        return s + grup(cx,151,1,bobrek(S))
          + akis(S,[ [cx+9,186],[cx+9,209] ],t,'clin',2)
          + etiket(S,cx,238,'İdrar · değişmeden');
      }
      s += grup(cx,148,.93,karaciger(S));
      if (asetat) {
        s += hucre(S,w*.79,150,.5,'basic-soft')
          + akis(S,[ [w*.79,69],[w*.79,122] ],t,'basic')
          + akis(S,[ [w*.79,177],[w*.69,207] ],t,'basic')
          + akis(S,[ [cx,179],[w*.59,207] ],t,'basic')
          + etiket(S,w*.65,239,'HCO₃⁻');
      } else {
        s += akis(S,[ [cx-8,178],[w*.32,211] ],t,'basic')
          + akis(S,[ [cx+8,178],[w*.68,211] ],t,'basic')
          + etiket(S,w*.32,239,'CO₂') + etiket(S,w*.68,239,'Glukoneogenez');
      }
      return s;
    },
    metin:p=>({
      Laktat:'İşlevsel karaciğer laktatı saatte 100 mmol’e kadar metabolize edebilir. İki yol CO₂ oluşumu ve glukoneogenezdir. [[K3 s. 317]]',
      Asetat:'Asetat karaciğerde ve diğer dokularda bikarbonata dönüşür. Metabolizma hızı saatte 300 mmol’e kadar çıkabilir. [[K3 s. 317]]',
      Glukonat:'Glukonatın çoğu böbrekten değişmeden atılıyor görünmektedir. Olası ozmotik diürezin klinik sonucu belirsizdir. [[K3 s. 317]]',
    })[p.secili],
  });

  VIZ.a21a_tonisite = el => SEKIL.sahne(el, {
    baslik:'Etkin ozmolalite ve hücre zarından su geçişi', vb:[640,256],vbDar:[360,270],
    hareket:true, secenek:secim('Çözelti',['%0,9 NaCl','%5 glukoz','Hartmann','Plasma-lyte']),
    ciz:(S,t,p)=>{
      const w=S.w, izo=p.secili==='%0,9 NaCl', cx=w*.69, cy=147;
      const [, ,hesap,etkin]=sivi[p.secili];
      let s = etiket(S,w*.26,29,'Çözeltide')+etiket(S,w*.75,29,'İn vivo')
        + etiket(S,w*.26,54,hesap+' mOsm/L','clin')+etiket(S,w*.75,54,etkin+' mOsm/kg','basic')
        + S.cizgi([ [16,74],[w-16,74] ],{renk:'line',w:1})
        + hucre(S,cx,cy,izo?1.2:1.45,'basic-soft')
        + etiket(S,cx,231,'Hücre içi')
        + etiket(S,w*.23,231,'Hücre dışı');
      const x=w*.24, hedef=cx-25;
      s += akis(S,[ [x,cy-13],[hedef,cy-13] ],t,'basic');
      if (izo) s += akis(S,[ [hedef,cy+14],[x,cy+14] ],t,'basic');
      return s + S.t(x,cy-30,'H₂O',{c:'b',renk:'basic'});
    },
    metin:p=>{
      if(p.secili==='%0,9 NaCl') return '286 mOsm/kg plazma aralığındadır (275–295 mOsm/kg). Karşılıklı oklar net su geçişinin olmadığı izotonik durumu gösterir. [[K3 s. 318]]';
      if(p.secili==='%5 glukoz') return 'Glukoz metabolize olunca geriye kalan su hücre içine de dağılır. Çözeltinin etkin ozmolalitesi 0 mOsm/kg’dır. [[K3 s. 316]] [[K3 s. 318]]';
      return `${p.secili} için etkin ozmolalite ${sivi[p.secili][3]} mOsm/kg’dır. Hipotonik sıvı hücre içine su geçişine yol açabilir. [[K3 s. 316]] [[K3 s. 318]]`;
    },
  });
})();
