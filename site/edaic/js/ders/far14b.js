(function () {
  'use strict';
  const VIZ = window.VIZ;
  const secim = (ad, liste) => ({ id: 'secili', ad, liste: liste.map(ad => ({ d: ad, ad })) });
  const orta = { a: 'middle', c: 'b' };
  const yol = (S, d, dolgu, renk, w = 2) =>
    `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const grup = (x, y, sekil, olcek = 1) => `<g transform="translate(${x} ${y}) scale(${olcek})">${sekil}</g>`;
  const dalga = (t) => (1 - Math.cos(2 * Math.PI * t)) / 2;

  function reseptor(S, t, yuksek, ilac) {
    let zar = '';
    for (let x = -66; x <= 66; x += 12) {
      for (const yon of [-1, 1]) {
        const y = 12 * yon;
        zar += yol(S, `M${x-2} ${y} l-1 ${-9*yon} m5 ${9*yon} l2 ${-9*yon}`, 'none', 'line')
          + S.daire(x, y, 4, { dolgu:'basic-soft', renk:'basic', w:1 });
      }
    }
    const cep = yol(S, 'M-26 -27 Q-16 -33 -13 -21 Q-10 -8 0 -8 Q11 -8 14 -22 Q18 -33 26 -27 C34 -19 19 -9 23 9 Q28 26 16 29 Q8 30 6 17 Q4 11 1 13 Q-4 15 -6 24 Q-12 35 -21 28 Q-27 22 -22 9 Q-18 0 -24 -10 Q-30 -20 -26 -27Z','basic-soft','basic');
    const ligand = (x, y, kismi) => grup(x,y,kismi
      ? yol(S,'M-10 -2 L-4 -10 L8 -7 Q14 0 7 7 L0 11 L-8 6Z','clin','clin')
      : yol(S,'M-9 -4 Q-12 -13 -3 -12 Q4 -13 7 -7 Q16 -1 9 5 L0 12 L-9 5Z','accent','accent'));
    let molecules = '';
    const adet = yuksek ? 5 : 1;
    for (let i=0;i<adet;i++) {
      molecules += ligand(-57 + (i*31)%112, -51 + 5*Math.sin(t+i) - (i%2)*13, false);
    }
    if (ilac || yuksek) molecules += ligand(0,-21 - 19*Math.pow(dalga(t/4),5),ilac);
    const yanit = ilac ? 2 : yuksek ? 4 : 0;
    let sinyal = '';
    for (let i=0;i<yanit;i++) {
      const r = 10 + i*8;
      sinyal += yol(S,`M${-r} ${32+i*6} q${r} ${11+i*2} ${2*r} 0`,'none',ilac?'clin':'accent',2.5);
    }
    return zar + cep + molecules + sinyal;
  }

  VIZ.a14b_tonus = el => SEKIL.sahne(el,{
    baslik:'Parsiyel agonist öncesi ve sonrası', vb:[560,220], vbDar:[360,220], hareket:true, sure:8,
    secenek:secim('Sempatik tonus',['Düşük','Yüksek']),
    ciz:(S,t,{secili}) => [false,true].map((ilac,i)=>{
      const x = S.w*(i ? .75 : .25);
      return S.t(x,23,ilac?'Parsiyel agonistle':'İlaç öncesi',orta)
        + grup(x,108,reseptor(S,t,secili==='Yüksek',ilac))
        + S.t(x,195,ilac?'Kısmi yanıt':secili==='Yüksek'?'Güçlü uyarı':'Az uyarı',orta);
    }).join(''),
    metin:({secili}) => (secili==='Düşük'?'Katekolamin az olduğunda parsiyel agonistin reseptörü uyarması beklenir.':'Tam agonistle yarışan parsiyel agonist daha küçük yanıt oluşturur. Yüksek tonusta net etkinin antagonist yönde olması beklenir.')+' [[K3 s. 230]]'
  });

  function ventrikul(S,kas) {
    const ic = 27 - 12*kas;
    return yol(S,'M-41 -37 Q-30 -55 -10 -44 Q2 -52 16 -45 C44 -40 49 -4 37 27 Q23 58 4 76 Q-5 81 -13 68 C-32 46 -54 2 -41 -37Z','clin-soft','clin')
      + yol(S,`M-4 -34 Q13 -44 ${ic} -27 C${ic+10} -6 ${ic-1} 27 5 55 Q-5 43 -9 19 Q-16 -7 -4 -34Z`,'paper','clin')
      + yol(S,'M-32 -29 Q-19 -40 -16 -24 Q-22 -2 -16 23 Q-36 0 -32 -29Z','paper','clin')
      + yol(S,'M-2 -39 l6 8 7 -9 m4 4 5 8 5 -7','none','clin')
      + yol(S,'M-38 -10 Q-43 13 -22 44 M-37 13 Q-32 39 -10 61 M36 -10 Q44 10 29 35 M32 22 Q23 48 4 66','none','clin',1);
  }
  VIZ.a14b_denge = el => SEKIL.sahne(el,{
    baslik:'Ventrikül ve koroner perfüzyon', vb:[540,212],vbDar:[360,217],hareket:true,sure:8,
    secenek:secim('Durum',['Blokaj öncesi','β-blokaj']),
    ciz:(S,t,{secili})=>{
      const blok = secili==='β-blokaj';
      const faz = (t / (blok?2.8:2))%1;
      const sistol = blok?.32:.4;
      const kas = faz<sistol ? Math.sin(Math.PI*faz/sistol)*(blok?.55:1) : 0;
      const x = S.dar?124:197, son=S.w-22, sinir=x+(son-x)*sistol;
      const arter = [ [x,65],[son,65] ];
      const r = blok?8:12;
      return grup(S.dar?62:96,91,ventrikul(S,kas))
        + S.t(x,31,'Koroner arter',{c:'b'})
        + yol(S,`M${x} 48 H${son} V82 H${x}Z`,'clin-soft','clin')
        + yol(S,`M${x} ${65-r} H${son} V${65+r} H${x}Z`,'paper','clin',1)
        + '<g opacity="'+(faz < sistol ? .2 : 1)+'">'+S.akis(arter,t,{renk:'accent',n:5,hiz:.3})+'</g>'
        + S.t(x,119,'Kalp döngüsü',{c:'b'})
        + yol(S,`M${x} 139 H${sinir}`,'none','clin',10)
        + yol(S,`M${sinir} 139 H${son}`,'none','basic',10)
        + S.daire(x+(son-x)*faz,139,6,{renk:'ink',dolgu:'paper'})
        + S.t((x+sinir)/2,168,'Sistol',{a:'middle',c:'k'})
        + S.t((sinir+son)/2,168,'Diyastol',{a:'middle',c:'k'})
        + S.t(S.w/2,200,blok?'Daha yavaş ve zayıf kasılma':'Başlangıçtaki kasılma',orta);
    },
    metin:({secili})=>(secili==='β-blokaj'?'Diyastol uzadıkça koroner perfüzyona daha fazla zaman kalır. Kasılmanın zayıflaması oksijen gereksinimini azaltır. Koroner β₂ blokajıyla direnç artışı bu yarara karşı koyar.':'Ventrikül kasılırken boşluğu küçülür. Diyastol boyunca koroner perfüzyonu izleyin.')+' [[K3 s. 230]]'
  });

  const kinetik = {
    Asebutolol:[90,40,25], Atenolol:[45,45,5], Metoprolol:[95,50,20], Oksprenolol:[80,40,80],
    Pindolol:[90,90,50], Propranolol:[90,30,90], Sotalol:[85,85,0], Timolol:[90,50,10],
    Labetalol:[70,25,50], Esmolol:[null,null,60]
  };
  VIZ.a14b_kinetik = el => SEKIL.grafik(el,{
    baslik:'Emilim ve oral biyoyararlanım', vb:[580,285],vbDar:[360,285],
    secenek:secim('İlaç',Object.keys(kinetik)),
    x:{min:0,max:100,ad:'Emilim (%)',adimlar:[0,50,100]},y:{min:0,max:100,ad:'Oral biyoyararlanım (%)',adimlar:[0,50,100]},
    egriler:[{f:x=>x,renk:'muted',kesik:true,w:1.5}],
    ek:(S,{secili},X,Y)=>{
      let svg=Object.values(kinetik).filter(([x])=>x!==null).map(([x,y])=>S.daire(X(x),Y(y),4,{dolgu:'basic-soft',renk:'basic'})).join('');
      const [x,y]=kinetik[secili];
      if (x===null) return svg+S.t(X(3),Y(90),'Esmolol · yalnız IV',{c:'b'});
      return svg+S.cizgi([ [X(x),Y(x)],[X(x),Y(y)] ],{renk:'clin',w:3})
        +S.daire(X(x),Y(y),6,{dolgu:'clin',renk:'paper'})
        +S.t(X(3),Y(90),secili+' · %'+x+' / %'+y,{c:'b'});
    },
    okuma:({secili})=>{
      const [x,y,b]=kinetik[secili];
      const oran=x===null?'Esmololde oral emilim ve biyoyararlanım uygulanamaz.':secili+' için emilim %'+x+', oral biyoyararlanım %'+y+'.';
      return oran+' Proteine bağlanma %'+b+'. [[K3 s. 233]]'+(secili==='Sotalol'?' Ana metinde emilim tam, oral biyoyararlanım %90’ın üzerindedir. [[K3 s. 235]]':'');
    }
  });

  const kalan = dakika => 100 * Math.pow(.5,dakika/10);
  VIZ.a14b_esmolol = el => SEKIL.grafik(el,{
    baslik:'Esmololün eliminasyonu', vb:[580,280],vbDar:[360,280],
    x:{min:0,max:10,ad:'Geçen süre (dk)',adimlar:[0,10]},y:{min:0,max:100,ad:'Başlangıca göre kalan (%)',adimlar:[0,50,100]},
    param:[{id:'sure',ad:'Geçen süre',min:0,max:10,adim:1,deger:10,birim:'dk'}],
    egriler:[{f:kalan,renk:'clin'}],
    ek:(S,p,X,Y)=>S.cizgi([ [X(0),Y(kalan(p.sure))],[X(p.sure),Y(kalan(p.sure))],[X(p.sure),Y(0)] ],{renk:'muted',kesik:true,w:1.5}),
    noktalar:p=>[{x:p.sure,y:kalan(p.sure),renk:'clin'}],
    okuma:p=>'Modelde '+p.sure+' dakika sonra kalan miktar başlangıcın yaklaşık %'+Math.round(kalan(p.sure))+' kadarıdır. Eritrosit esterazları esmololü hızla hidrolize eder. [[K3 s. 234]]'
  });

  // Ayna çifti için dört farklı sübstitüenti simgelerle göster; kama öne, taralı bağ arkaya uzanır.
  function kiralMerkez(S,ters) {
    const govde=yol(S,'M0 0 V-32 M0 0 L-33 17','none','ink',3)
      + yol(S,'M0 0 L26 24 L33 16Z','clin','clin')
      + Array.from({length:6},(_,i)=>yol(S,`M${3+i*4} ${-3-i*3} l${1+i*.85} ${1+i*.9}`,'none','ink',1.6)).join('')
      + S.daire(0,-38,8,{dolgu:'basic-soft',renk:'basic'})
      + yol(S,'M-45 13 l10 -5 6 10 -10 6Z','accent-soft','accent')
      + S.daire(34,24,7,{dolgu:'clin',renk:'clin'})
      + yol(S,'M27 -26 l9 0 -3 9Z','paper','ink')
      + S.daire(0,0,7,{dolgu:'paper',renk:'ink'});
    return '<g transform="scale('+(ters?-1:1)+' 1)">'+govde+'</g>';
  }
  VIZ.a14b_izomer = el => SEKIL.sahne(el,{
    baslik:'Kiral merkezlerin ayna ilişkisi',vb:[530,208],vbDar:[360,208],hareket:true,sure:8,
    secenek:secim('Rasemik ilaç',['Propranolol','Sotalol']),
    ciz:(S,t,{secili})=>{
      const prop=secili==='Propranolol', mid=S.w/2;
      return S.cizgi([ [mid,38],[mid,164] ],{renk:'muted',kesik:true,w:1})
        +S.t(mid,25,'Ayna düzlemi',{a:'middle',c:'k m'})
        +[false,true].map((sag,i)=>{
          const x=S.w*(sag?.76:.24);
          const isim=(prop?['S','R']:['D','L'])[i];
          // Merkezler üst üste geldiğinde öne uzanan iki kama karşı yönlerde kalır.
          const merkez = S.lerp(x,mid,dalga(t/8));
          return grup(merkez,89,kiralMerkez(S,sag),1.12)+S.t(x,157,isim+' izomeri',orta)
            +S.t(x,184,(prop?['Etkilerin çoğu','T₄ → T₃ engellenir']:['Sınıf III','Sınıf III + II'])[i],{a:'middle',c:'k'});
        }).join('');
    },
    metin:({secili})=>(secili==='Propranolol'?'S-izomeri etkilerin çoğunu taşır. R-izomeri periferde T₄’ün T₃’e dönüşümünü engeller. [[K3 s. 234]]':'Her iki izomer sınıf III etki gösterir. L-izomerinde ayrıca β-blokaj vardır. [[K3 s. 235]]')
  });

  VIZ.a14b_labetalol = el => SEKIL.sahne(el,{
    baslik:'Labetalolün göreli α₁ ve β blokajı',vb:[540,235],vbDar:[360,235],hareket:true,sure:8,
    secenek:secim('Uygulama yolu',['Oral','İntravenöz']),
    ciz:(S,t,{secili})=>{
      const beta=secili==='Oral'?3:7;
      const x=S.w*.25,y=S.w*.75;
      const genislik = 7 + 9 * Math.min(1,t/2);
      const kenar = genislik+8;
      const damar=yol(S,`M-61 -20 Q0 ${-kenar-5} 61 -20 V20 Q0 ${kenar+5} -61 20Z`,'clin-soft','clin')
        +yol(S,`M-61 -9 Q0 ${-2*genislik+9} 61 -9 V9 Q0 ${2*genislik-9} -61 9Z`,'paper','clin',1)
        +S.cizgi([ [-49,-7],[49,-7] ],{renk:'muted',kesik:true,w:1})
        +S.cizgi([ [-49,7],[49,7] ],{renk:'muted',kesik:true,w:1})
        +S.akis([ [-55,0],[54,0] ],t,{n:5,renk:'accent',hiz:.3});
      const iz=[ [-62,0],[-43,0],[-37,-4],[-31,0],[-22,0],[-18,4],[-14,-24],[-9,10],[-5,0],[7,0],[14,-6],[20,-7],[28,0],[60,0] ];
      const [px,py]=S.boyunca(iz,(t%2)/2);
      return S.t(x,26,'α₁ blokajı',orta)+S.t(y,26,'β blokajı',orta)
        +grup(x,79,damar)+grup(y,79,S.cizgi(iz,{renk:'basic',w:2.5})+S.daire(px,py,4,{renk:'basic',dolgu:'basic'}))
        +S.t(x,128,'Vazodilatasyon',{a:'middle',c:'k'})
        +S.t(y,128,['Refleks taşikardinin','önlenmesi'],{a:'middle',c:'k'})
        +[1,beta].map((n,i)=>Array.from({length:n},(_,j)=>S.daire((i?y:x)+(j-(n-1)/2)*14,173,5,{renk:i?'basic':'clin',dolgu:i?'basic':'clin'})).join('')).join('')
        +S.t(S.w/2,216,'Göreli blokaj   α₁ : β = 1 : '+beta,orta);
    },
    metin:({secili})=>(secili==='Oral'?'Oral uygulamada oran 1:3’tür.':'İntravenöz uygulamada oran 1:7’dir.')+' [[K3 s. 235]] α₁ blokajı periferik vazodilatasyon sağlar, β-blokaj refleks taşikardiyi önler. [[K3 s. 236]]'
  });
})();
