(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = {a: 'middle', c: 'b'};
  const sec = (ad, adlar) => ({id: 'durum', ad, liste: adlar.map(ad => ({ad, d: ad}))});
  const grup = (x, y, icerik) => `<g transform="translate(${x} ${y})">${icerik}</g>`;
  function bicim(S, d, dolgu, renk, w = 2) {
    return `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }

  // Boyuna kesitte sabit dış çeper ve damar tonusuyla değişen iç sınır.
  function arter(S, yariCap, t) {
    let svg = bicim(S, 'M0 -33 Q78 -39 156 -33 L156 33 Q78 39 0 33Z', 'clin-soft', 'clin');
    svg += bicim(S, `M0 -18 C45 -18 45 ${-yariCap} 78 ${-yariCap} S123 -18 156 -18 V18 C120 18 112 ${yariCap} 78 ${yariCap} S34 18 0 18Z`, 'paper', 'clin');
    for (let i = 0; i < 5; i++) {
      const x = 14 + i * 31;
      for (const y of [-29, 29]) {
        svg += bicim(S, `M${x} ${y} q7 -4 16 0 q-7 4 -16 0Z`, 'clin', 'none');
      }
    }
    for (let i = 0; i < 5; i++) {
      const x = 7 + ((i / 5 + t * 0.22) % 1) * 142;
      const y = i % 2 ? -3 : 3;
      svg += grup(x, y, bicim(S, 'M-6 0 Q-6 -4 0 -3 Q7 -4 7 0 Q6 4 0 3 Q-6 4 -6 0Z', 'clin', 'none'));
    }
    return svg;
  }

  VIZ.a13b_yol = el => SEKIL.sahne(el, {
    baslik: 'Fenilefrinin arteriyol etkisi ve uygulama yoluna göre zaman aralığı',
    vb: [640, 200], vbDar: [360, 260], hareket: true,
    secenek: sec('Uygulama yolu', ['IV bolus', 'Kas içi / deri altı']),
    ciz(S, t, p) {
      const iv = p.durum === 'IV bolus';
      const x = S.dar ? 26 : 224, y = S.dar ? 189 : 104;
      const olcek = (S.w - x - 32) / 75;
      const konum = dk => x + dk * olcek;
      let svg = grup(S.dar ? 102 : 23, S.dar ? 57 : 100, arter(S, 8, t));
      svg += S.t(S.dar ? 180 : 101, S.dar ? 114 : 157, 'α₁ · Lümen daralır', orta);
      svg += S.t(x, y - 45, iv ? 'Hızlı başlangıç' : '15 dk sonra başlangıç', {c: 'b'});
      svg += S.cizgi([ [x,y], [konum(75),y] ], {renk: 'line', w: 3});
      const bas = konum(iv ? 0 : 15);
      const son = konum(iv ? 10 : 75);
      svg += S.cizgi([ [bas,y], [son,y] ], {renk:'clin', w:8});
      if (iv) svg += S.cizgi([ [konum(5),y-8], [konum(5),y+8] ], {renk:'ink'});
      svg += S.daire(bas,y,5,{dolgu:'paper',renk:'clin'});
      svg += S.t(x, y+30, 'Uygulama', {c:'k'});
      svg += S.t(iv ? x : son, y-15, iv ? '5–10 dk' : '1 saate kadar', {a: iv ? 'start' : 'end', renk:'clin', c:'b'});
      return svg;
    },
    metin: p => p.durum === 'IV bolus'
      ? 'IV bolustan sonra basınç hızla yükselir. Çizgideki çentik 5 dakikayı, renkli bölümün sonu 10 dakikayı gösterir. [[K3 s. 215]]'
      : 'İlk aralık etki başlayana kadar geçen 15 dakikayı, renkli bölüm etkinin sürebileceği 1 saati gösterir. [[K3 s. 215]]',
  });

  function katekol(S) {
    return bicim(S, 'M0 -20 L18 -10 V11 L0 21 L-18 11 V-10Z M-13 -8 V8 M1 15 L12 9 M2 -14 L12 -8 M18 11 L32 18 M-18 -10 L-31 -17 M0 -20 V-30', 'none', 'basic') +
      S.t(0,-35,'OH',{a:'middle',renk:'basic'}) + S.t(-34,-14,'HO',{a:'end',renk:'basic'}) + S.t(35,24,'R',{renk:'basic'});
  }

  function solKalp(S,t) {
    const kasilma = (1 - Math.cos(t * 5)) / 2;
    return bicim(S,'M41 50 C30 43 19 30 23 17 C29 -3 60 1 68 15 Q77 28 66 44 L63 54Z','clin-soft','clin') +
      bicim(S,'M32 44 C12 50 14 84 27 104 Q47 133 68 148 Q99 124 101 75 Q103 51 84 36 L81 12 Q75 1 67 9 L68 37 Q60 52 52 48Z','clin-soft','clin',3) +
      bicim(S,`M33 55 Q52 67 66 48 L74 35 L80 43 Q91 61 ${87-9*kasilma} 86 Q82 109 68 ${129-16*kasilma} Q45 108 ${33+7*kasilma} 85 Q25 69 33 55Z`,'paper','clin') +
      bicim(S,'M33 52 Q41 54 46 65 L51 55 M55 53 L60 61 L65 48','none','clin') +
      bicim(S,'M46 70 L52 89 L47 82 M60 65 L71 92 L71 83','none','clin',1.3) +
      S.ok([ [66,97],[76,74],[76,52] ], {renk:'clin'});
  }

  VIZ.a13b_debi = el => SEKIL.sahne(el,{
    baslik:'Üç sentetik katekolaminin ortak halkası ve dolaşım etkileri',
    vb:[640,250], vbDar:[360,315], hareket:true,
    secenek:sec('Katekolamin',['İzoprenalin','Dobutamin','Dopeksamin']),
    ciz(S,t,p) {
      const dob = p.durum === 'Dobutamin', dop = p.durum === 'Dopeksamin';
      const hx = S.dar ? 12 : 192, vx = S.dar ? 174 : 443, ust = S.dar ? 98 : 44;
      return grup(S.dar ? 87 : 96,S.dar ? 57 : 122,katekol(S)) +
        S.t(S.dar ? 165 : 96,S.dar ? 55 : 180,'Katekol halkası',S.dar ? {c:'b'} : orta) +
        grup(hx,ust,solKalp(S,t)) + grup(vx,ust+82,arter(S,dob ? 20 : 25,t)) +
        S.t(hx+65,ust+175,dop ? 'β₂ · İnotropi ↑' : 'β₁ · İnotropi ↑',orta) +
        S.t(vx+78,ust+145,dob ? 'Direnç hafif ↓' : dop ? 'Artyük ↓' : 'Direnç azalabilir',orta) +
        S.t(vx+78,ust+174,dob ? 'Basınç genellikle ↑' : dop ? 'Basınç düşebilir' : 'Basınç değişken',{a:'middle',renk:'clin'});
    },
    metin:p=>({
      'İzoprenalin':'β₁ uyarısı debiyi artırır. β₂ aracılı vazodilatasyon basıncın korunmasını güçleştirebilir. [[K3 s. 215]]',
      'Dobutamin':'β₁ etkisi baskındır. Periferik dirençteki sınırlı düşüşe rağmen basınç genellikle yükselir. [[K3 s. 216]]',
      'Dopeksamin':'Kardiyak β₂ uyarısı kasılmayı güçlendirir. Periferik β₂ uyarısı artyükü azaltır ve basınç düşebilir. [[K3 s. 217]]',
    })[p.durum],
  });

  // Çift tabakada başlar sıvı bölmeye, lipit kuyrukları zarın iç yüzüne bakar.
  function zar(S,sol,sag,y) {
    let svg = '';
    for (let x=sol;x<=sag;x+=12) {
      for (const yon of [-1,1]) {
        svg += bicim(S,`M${x-1} ${y+yon*12} l-2 ${-yon*9} l2 ${-yon*3} M${x+2} ${y+yon*12} l2 ${-yon*11}`,'none','basic',1.4);
        svg += S.daire(x,y+yon*15,4,{renk:'basic',dolgu:'basic-soft'});
      }
    }
    return svg;
  }

  VIZ.a13b_doku = el => SEKIL.sahne(el,{
    baslik:'Hücre zarında potasyumun içeri taşınması', vb:[640,232],vbDar:[360,250],hareket:true,
    secenek:sec('Pompa etkinliği',['Salbutamolle uyarılmış','Bazal']),
    ciz(S,t,p) {
      const uyar = p.durum !== 'Bazal', cx=S.w/2, y=120;
      let svg=zar(S,12,cx-35,y)+zar(S,cx+37,S.w-10,y);
      svg+=grup(cx,y,bicim(S,'M-32 -17 Q-40 -45 -20 -41 Q-8 -40 -9 -19 Q-11 -4 -3 4 Q4 15 -6 34 Q-18 50 -30 36 Q-35 28 -28 14 Q-23 1 -32 -17Z','basic-soft','basic')+
        bicim(S,'M4 -27 Q9 -47 26 -38 Q41 -31 31 -15 Q24 -3 33 10 Q43 26 26 37 Q12 47 6 30 Q13 13 4 1 Q-2 -9 4 -27Z','basic-soft','basic'));
      const yol=[ [cx+22,y-78],[cx-2,y-39],[cx-3,y-12],[cx+2,y+14],[cx-2,y+40],[cx-22,y+78] ];
      svg+=S.akis(yol,t,{n:uyar ? 6 : 3,hiz:uyar ? 0.32 : 0.14,r:5,renk:'clin'});
      svg+=S.ok([ [cx+39,y-78],[cx+29,y-59] ],{renk:'clin'});
      svg+=S.t(cx+43,y-78,'K⁺',{renk:'clin',c:'b'})+S.t(12,34,'Hücre dışı',{c:'b'})+S.t(12,211,'Hücre içi',{c:'b'});
      svg+=S.t(cx+44,y+55,'Na⁺/K⁺ ATPaz',{c:'k',renk:'basic'});
      return svg;
    },
    metin:p=>p.durum==='Bazal' ? 'Potasyumun hücreye taşınma yönünü izleyin. [[K3 s. 218]]' :
      'Salbutamol pompayı uyarır. K⁺ hücre içine kaydıkça kandaki potasyum düzeyi düşer. [[K3 s. 218]]',
  });

  VIZ.a13b_karma = el => SEKIL.sahne(el,{
    baslik:'Sinir ucundaki depo ile efedrinin dolaylı etkisi',vb:[640,252],vbDar:[360,265],hareket:true,
    secenek:sec('Noradrenalin deposu',['Dolu','Azalmış']),
    ciz(S,t,p) {
      const cx=S.w/2, dolu=p.durum==='Dolu';
      let svg=bicim(S,'M-44 0 L-40 27 C-42 44 -92 43 -103 74 Q-120 118 -75 130 Q-36 141 5 134 Q44 145 85 126 C122 111 113 71 82 58 Q48 45 48 27 L50 0','basic-soft','basic');
      for (const [x,y] of [ [-52,83],[9,72],[59,98],[-17,111] ]) {
        svg+=S.daire(x,y,15,{dolgu:'paper',renk:'basic'});
        for (const [dx,dy] of (dolu ? [ [-6,-3],[4,-6],[6,4],[-3,7] ] : [ [0,3] ]))
          svg+=S.daire(x+dx,y+dy,2.8,{dolgu:'clin',renk:'clin'});
      }
      for (const x of (dolu ? [-56,0,58] : [0])) {
        svg+=S.akis([ [x,135],[x+4,150],[x-2,168],[x,183] ],t,{renk:'clin',n:dolu ? 3 : 1,hiz:0.35,r:3.8});
      }
      svg+=bicim(S,'M-160 204 Q-70 184 0 192 T160 196 L160 211 Q72 224 0 207 T-160 217Z','basic-soft','basic');
      for (const x of [-56,0,58])
        svg+=grup(x,191,bicim(S,'M-9 11 V-10 Q-10 -18 -6 -20 Q-4 -7 0 -7 Q5 -7 6 -20 Q11 -18 10 -10 L7 11Z','clin-soft','clin'));
      return grup(cx,0,svg)+S.t(cx+(S.dar ? 62 : 78),26,'Sinir ucu',{c:'b'})+
        S.t(cx,244,'Hedef hücre · adrenoseptörler',orta);
    },
    metin:p=>p.durum==='Dolu' ? 'Renkli noktalar noradrenalini gösterir. Efedrinin dolaylı etkisi sempatik sinir ucundaki depoya bağlıdır. [[K3 s. 219]]' :
      'Depo azaldıkça salınabilecek noradrenalin azalır. Efedrine yanıtın giderek zayıflaması taşifilaksidir. [[K3 s. 219]]',
  });
})();
