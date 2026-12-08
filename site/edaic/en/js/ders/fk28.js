(function () {
  'use strict';
  const VIZ = window.VIZ;
  const secim = (ad, adlar) => ({id:'secili', ad, liste:adlar.map(ad => ({d:ad, ad}))});
  const ortada = {a:'middle', c:'b'};
  const sayi = n => n.toLocaleString('en-GB', {useGrouping:false, maximumFractionDigits:4});
  const usYaz = n => String(n).split('').map(c => c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(c)]).join('');
  const yol = (S, d, dolgu, kenar) => '<path d="'+d+'" fill="'+S.renk(dolgu)+'" stroke="'+S.renk(kenar)+'" stroke-width="2" stroke-linejoin="round"/>';

  VIZ.fk28_sabit = el => SEKIL.sahne(el, {
    baslik:'Ratio of circumference to diameter', vb:[640,232], vbDar:[360,212], hareket:true, sure:7,
    secenek:secim('Wheel', ['Large diameter','Small diameter']),
    ciz:(S,t,p) => {
      const r = (S.dar ? 35 : 57) * (p.secili === 'Large diameter' ? 1 : 0.7);
      const zemin = S.h-75, bas = S.dar ? 48 : 80;
      const oran = Math.min(t/5, 1), bitis = bas+2*Math.PI*r, x = bas+(bitis-bas)*oran;
      const cy = zemin-r, aci = oran*360;
      const kollar = Array.from({length:8}, (_,i) => '<g transform="rotate('+i*45+')">'+
        yol(S,'M -3 -5 L -2 '+(-r+6)+' L 2 '+(-r+6)+' L 3 -5 Z','basic-soft','muted')+'</g>').join('');
      let cetvel = '';
      for (let i=0; i<=3; i++) {
        const cx = bas+2*r*i;
        cetvel += S.cizgi([ [cx,zemin+6],[cx,zemin+17] ],{renk:'muted'})+
          S.t(cx,zemin+37,i ? i+'d' : '0',{a:'middle'});
      }
      return S.cizgi([ [bas,zemin+3],[bitis,zemin+3] ],{renk:'line',w:5})+
        S.cizgi([ [bas,zemin+3],[x,zemin+3] ],{renk:'accent',w:5})+cetvel+
        '<g transform="translate('+x+' '+cy+') rotate('+aci+')">'+
        S.daire(0,0,r,{renk:'ink',dolgu:'basic-soft',w:4})+S.daire(0,0,r-5,{renk:'basic',dolgu:'paper'})+
        kollar+S.cizgi([ [0,-r],[0,r] ],{renk:'accent',w:3})+
        S.daire(0,0,4,{dolgu:'ink'})+S.daire(0,r-2,4,{dolgu:'accent',renk:'paper'})+'</g>'+
        S.t(S.w-12,22,'Circumference / diameter ≈ 3.1415927',{a:'end',c:'b'})+
        S.t(bas,zemin+63,'d = diameter of the wheel',{c:'k m'});
    },
    metin:()=>'The book gives the constant π as 3.1415927. [[K6 s. 445]] The wheel in the figure illustrates that the ratio of circumference to diameter stays the same at both diameters. The atlas uses this rolling wheel to illustrate the value of π. The example does not appear in the book.',
  });

  VIZ.fk28_birim = el => SEKIL.sahne(el, {
    baslik:'Piston force, cross-sectional area and distance travelled', vb:[640,228], vbDar:[360,228],
    secenek:secim('Quantity',['Pressure','Work']),
    param:[{id:'kat',ad:'Multiple of the starting value',min:1,max:3,adim:1,deger:1}],
    ciz:(S,t,p) => {
      const basinc = p.secili === 'Pressure', cx = S.w*0.34;
      const r = 32*Math.sqrt(basinc ? p.kat : 1), y = basinc ? 107 : 72+28*p.kat;
      const sag = S.w-16;
      const govde = yol(S,'M '+(cx-r-5)+' 60 v 139 h '+(2*r+10)+' V 60 h -5 v 132 h '+(-2*r)+' V 60 Z','line','muted');
      const piston = S.kutu(cx-6,y-42,12,42,{r:2,dolgu:'line',renk:'muted'})+
        S.kutu(cx-r,y,2*r,14,{r:3,dolgu:'basic-soft',renk:'basic'})+
        S.cizgi([ [cx-r+2,y+9],[cx+r-2,y+9] ],{renk:'basic'});
      let oklar = '';
      if (basinc) {
        for (let i=-2;i<=2;i++) {
          const x = cx+i*r/2.5;
          oklar += S.ok([ [x,y+18],[x,y+18+37/p.kat] ],{renk:'basic'});
        }
      } else {
        oklar = S.cizgi([ [cx-r,72],[cx+r,72] ],{renk:'muted',kesik:true})+
          S.ok([ [cx+r+16,72],[cx+r+16,y] ],{renk:'basic',cift:true});
      }
      return S.kutu(cx-r,y+13,2*r,192-y-13,{r:0,dolgu:'basic-soft',renk:'basic-soft'})+
        govde+oklar+piston+S.ok([ [cx,y-73],[cx,y-44] ],{renk:'accent',w:4})+
        S.t(cx+12,y-55,'F',{c:'b',renk:'accent'})+
        S.t(sag,78,basinc?'P = F / A':'W = F · x',{a:'end',c:'b'})+
        S.t(sag,115,(basinc?'Area':'Distance')+' × '+p.kat,{a:'end'})+
        S.t(sag,143,(basinc?'Pressure ÷ ':'Work × ')+p.kat,{a:'end',renk:'basic'})+
        S.t(cx,222,basinc?'Piston cross-section':'Displacement of the piston',ortada);
    },
    metin:p=>p.secili==='Pressure'?'With force constant, pressure falls as piston area increases. Pa = N/m² = kg·m⁻¹·s⁻². [[K6 s. 447]]':'As the piston advances in the direction of the force, the work done is proportional to the distance moved. J = N·m = kg·m²·s⁻². [[K6 s. 446–447]]',
  });

  const onekler = ['a','f','p','n','μ','m','','k','M','G','T','P','E'];
  const basincBirimi = us => onekler[(us+18)/3]+'Pa';
  VIZ.fk28_onek = el => SEKIL.grafik(el, {
    baslik:'Exponents of the prefix and the numerical value for one pascal', vb:[640,270], vbDar:[360,272],
    x:{min:-18,max:18,ad:'Exponent of the unit multiplier',adimlar:[-18,-9,0,9,18]},
    y:{min:-18,max:18,ad:'Exponent of the numerical value',adimlar:[-18,-9,0,9,18]},
    param:[{id:'us',ad:'Exponent of the prefix',min:-18,max:18,adim:3,deger:3}],
    egriler:[{f:x=>-x,renk:'basic'}],
    ek:(S,p,X,Y)=>onekler.map((o,i)=>{
      const x = 3*(i-6);
      return S.daire(X(x),Y(-x),3,{renk:'basic',dolgu:'paper'});
    }).join('')+S.t(X(p.us)+(p.us>0?-9:9),Y(-p.us)+(p.us<0?22:-11),basincBirimi(p.us),
      {a:p.us>0?'end':'start',c:'b',renk:'accent'}),
    dikey:p=>[{x:p.us}], yatay:p=>[{y:-p.us}], noktalar:p=>[{x:p.us,y:-p.us}],
    okuma:p=>'1 Pa = '+(p.us ? '10'+usYaz(-p.us) : '1')+' '+basincBirimi(p.us)+'. As the exponent of the unit multiplier increases, the exponent of the numerical value decreases by the same amount. [[K6 s. 448–449]]',
  });

  VIZ.fk28_basinc = el => SEKIL.grafik(el, {
    baslik:'The same partial pressure in kPa and mmHg', vb:[600,280], vbDar:[350,260],
    x:{min:0,max:1,ad:'Partial pressure (kPa)',adimlar:[0,1]},
    y:{min:0,max:7.5,ad:'Partial pressure (mmHg)',adimlar:[0,7.5]},
    param:[{id:'kpa',ad:'Partial pressure',min:0,max:1,adim:0.001,deger:1,birim:'kPa'}],
    egriler:[{f:x => 7.5*x,renk:'accent'}],
    noktalar:p => [{x:p.kpa,y:p.kpa*7.5}], dikey:p => [{x:p.kpa}], yatay:p => [{y:p.kpa*7.5}],
    okuma:p => sayi(p.kpa)+' kPa = '+sayi(p.kpa*1000)+' Pa ≈ '+sayi(p.kpa*7.5)+' mmHg. [[K6 s. 449]]',
  });

  VIZ.fk28_simge = el => SEKIL.sahne(el, {
    baslik:'Notation for carbon dioxide by sample site',vb:[640,254],vbDar:[360,254],
    secenek:secim('Sample site',['Alveolar gas','Arterial blood']),
    ciz:(S,t,p)=>{
      const gaz = p.secili === 'Alveolar gas';
      const sol = S.w*0.26, sag = S.w*0.75, cx = S.w/2;
      const hedef = gaz ? sol : sag;
      const alveol = yol(S,'M -12 3 V 27 C -14 40 -47 39 -50 62 C -56 88 -30 99 -13 94 C 5 109 33 99 37 87 C 66 84 63 52 40 43 C 26 36 12 39 12 26 V 3','basic-soft','basic');
      const damar = yol(S,'M -58 46 Q -3 30 57 47 L 57 83 Q 0 65 -58 83 Z','clin-soft','clin')+
        '<path d="M -58 51 Q -3 35 57 52 M -58 78 Q 0 60 57 78" fill="none" stroke="var(--c-clin)" opacity=".65"/>';
      const hucreler = [-35,12,37].map((x,i)=>'<g transform="translate('+x+' '+(i===1?55:63)+') rotate('+(-18+15*i)+')">'+
        '<ellipse rx="9" ry="5" fill="var(--c-clin-soft)" stroke="var(--c-clin)" stroke-width="2"/><ellipse rx="4" ry="1.5" fill="var(--c-clin)"/></g>').join('');
      const ornekY = gaz ? 80 : 76;
      const harf = gaz ? 'A' : 'a';
      return '<g transform="translate('+sol+' 14)" opacity="'+(gaz?1:0.6)+'">'+alveol+'</g>'+
        '<g transform="translate('+sag+' 14)" opacity="'+(gaz?0.6:1)+'">'+damar+hucreler+'</g>'+
        S.daire(hedef,ornekY,7,{renk:'accent',dolgu:'paper',w:3})+
        S.daire(hedef,ornekY,2,{renk:'accent',dolgu:'accent'})+
        S.cizgi([ [hedef,ornekY+8],[hedef,115],[cx,156] ],{renk:'accent',w:1.5})+
        S.t(sol,16,'Alveolar gas',{a:'middle',c:'b',renk:'basic'})+
        S.t(sag,16,'Arterial blood',{a:'middle',c:'b',renk:'clin'})+
        '<g class="fk28-formul">'+S.t(cx-10,183,'<tspan font-style="italic">P</tspan>',{a:'end'})+
        S.t(cx,191,harf,{a:'middle',renk:'accent'})+S.t(cx+11,191,'CO₂')+'</g>'+
        S.cizgi([ [cx-22,190],[cx-47,213],[cx-83,213] ],{renk:'muted',w:1})+
        S.cizgi([ [cx,197],[cx,214] ],{renk:'accent',w:1.5})+
        S.cizgi([ [cx+31,196],[cx+50,213],[cx+88,213] ],{renk:'muted',w:1})+
        S.t(cx-90,237,'Partial pressure',{a:'middle'})+S.t(cx,237,'Site',{a:'middle',renk:'accent'})+
        S.t(cx+94,237,'Compound',{a:'middle'});
    },
    metin:p=>p.secili==='Alveolar gas'?'P denotes partial pressure. In the subscript, capital A denotes alveolar gas and CO₂ denotes carbon dioxide. [[K6 s. 450]]':'For an arterial blood sample the site symbol becomes lower-case a. The variable measured is still partial pressure and the compound is still carbon dioxide. [[K6 s. 450]]',
  });
})();
