(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = {a:'middle'}, ortaB = {a:'middle',c:'b'}, kucuk = {a:'middle',c:'k'}, kucukB = {a:'middle',c:'k b'};
  const P = (S,d,dolgu,cizgi,w=2,ek='') => `<path d="${d}" style="fill:${S.renk(dolgu)};stroke:${S.renk(cizgi)};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ek}"/>`;
  const G = (ox,oy,k,svg) => `<g transform="translate(${ox} ${oy}) scale(${k})">${svg}</g>`;
  const E = (ox,oy,k) => (x,y) => [ox+x*k, oy+y*k];
  const D = pts => 'M' + pts.map(p => p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L');
  const sig = (x,a,w) => 1/(1+Math.exp(-(x-a)/w));
  const tepe = (x,a,w) => Math.exp(-(((x-a)/w)**2));
  const elips = (cx,cy,rx,ry) => `M${cx-rx} ${cy}a${rx} ${ry} 0 1 0 ${2*rx} 0a${rx} ${ry} 0 1 0 ${-2*rx} 0Z`;
  const sema = (id,i) => KL08A_SEMALAR[id][i][3];
  function dalgali(cx,cy,rx,ry,amp,n) {
    const p = [];
    for (let i=0;i<=180;i++) {
      const a = i/180*Math.PI*2, w = 1 + amp*Math.sin(n*a)*(Math.sin(a)<0.15 ? 1 : 0.35);
      p.push([cx+rx*w*Math.cos(a), cy+ry*w*Math.sin(a)]);
    }
    return D(p)+'Z';
  }
  function tup(S,pts,renk,w) { return P(S,D(pts),'none',renk,w+3) + P(S,D(pts),'none',renk+'-soft',w); }
  function kabarcik(S,pts,t,o={}) {
    let s = ''; const n = o.n || 4;
    for (let k=0;k<n;k++) {
      const u = ((t||0)*(o.hiz||0.2) + k/n) % 1, q = S.boyunca(pts,u);
      s += `<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="${o.r||4}" style="fill:${S.renk('paper')};stroke:${S.renk('ink')};stroke-width:1.2;opacity:.92"/>`;
    }
    return s;
  }
  function karar(S,cx,cy,hw,hh,yazi,o={}) {
    return P(S,`M${cx} ${cy-hh}L${cx+hw} ${cy}L${cx} ${cy+hh}L${cx-hw} ${cy}Z`,o.dolgu||'paper',o.renk||'muted',o.w||1.6)
      + S.t(cx, cy+5-((Array.isArray(yazi)?yazi.length:1)-1)*7, yazi, {a:'middle',c:'k b',lh:14});
  }
  function kart(S,x,y,w,h,yazi,o={}) {
    return S.kutu(x,y,w,h,{renk:o.renk||'line',dolgu:o.dolgu||'paper',w:o.w||1.6})
      + S.t(x+w/2, y+h/2+5-((Array.isArray(yazi)?yazi.length:1)-1)*7, yazi, {a:'middle',c:o.c||'k',lh:14});
  }

  /* ---------- Koronal beyin kesiti (yerel 300×260) ---------- */
  function koronal(S,o={}) {
    const cx=150, cy=128, rx=112, ry=96, k=o.beyin||1, sh=o.kayma||0, vs=o.ventrikul ?? 1;
    let s = P(S,elips(cx,cy,rx+7,ry+7),'accent-soft','none',0);
    s += P(S,elips(cx,cy,rx+17,ry+17)+elips(cx,cy,rx+7,ry+7),'chip','muted',1.6,';fill-rule:evenodd');
    s += P(S,dalgali(cx,cy+(1-k)*ry*.4,rx*k-1,ry*k-1,.035,18),'basic-soft','basic',1.6);
    s += P(S,`M${cx} ${cy-ry-6}C${cx} ${cy-56} ${cx+sh*.4} ${cy-34} ${cx+sh*.7} ${cy-16}`,'none','muted',2.2);
    const vx=cx+sh, vy=cy+4, st=`style="fill:${S.renk('accent-soft')};stroke:${S.renk('accent')};stroke-width:1.4"`;
    s += `<ellipse cx="${vx-15}" cy="${vy}" rx="8" ry="${(20*vs).toFixed(1)}" transform="rotate(24 ${vx-15} ${vy})" ${st}/>`
      + `<ellipse cx="${vx+15}" cy="${vy}" rx="8" ry="${(20*vs).toFixed(1)}" transform="rotate(-24 ${vx+15} ${vy})" ${st}/>`
      + `<ellipse cx="${vx}" cy="${vy+32}" rx="3" ry="${(9*vs).toFixed(1)}" ${st}/>`;
    if (o.kitle) {
      const {x,y,r,odem} = o.kitle;
      if (odem>0) s += P(S,dalgali(x,y,r+odem,r+odem,.07,9),'warn-soft','warn',1.4,';stroke-dasharray:4 3');
      s += P(S,dalgali(x,y,r,r*.92,.06,7),'clin-soft','clin',2);
    }
    return s;
  }

  /* ---------- 1) İKB – kesit ve SKA ---------- */
  const ska = v => v<=30 ? 100 : Math.max(12, 100-(v-30)*4.4);
  VIZ.kl08a_basinc = el => SEKIL.sahne(el,{
    baslik:'Presión intracraneal, edema y flujo sanguíneo cerebral', vb:[640,300], vbDar:[360,560], hareket:true,
    param:[{id:'ikb',ad:'Presión intracraneal',min:5,max:50,adim:1,deger:12,birim:'mmHg'}],
    ciz(S,t,p) {
      const v=p.ikb, s=S.clamp((v-5)/45,0,1), akim=ska(v)/100, dar=S.dar;
      const ox=dar?30:10, oy=dar?10:16, m=E(ox,oy,1);
      const kr=20+9*s, od=5+24*s;
      let g = koronal(S,{kayma:-16*s, ventrikul:1-.45*s, kitle:{x:208,y:98,r:kr,odem:od}});
      const lum = v>30 ? Math.max(2.2,6*akim) : 6;
      const a1=[ [150,262],[150,238],[132,214],[112,188],[98,158] ], a2=[ [132,214],[168,198],[188,176] ];
      g += tup(S,a1,'crit',lum) + tup(S,a2,'crit',lum*.85);
      g += S.akis(a1,t,{renk:'crit',n:4,hiz:.6*akim,r:2.3}) + S.akis(a2,t,{renk:'crit',n:3,hiz:.6*akim,r:2});
      let svg = G(ox,oy,1,g);
      const L = (x,y,s2,o) => { const q=m(x,y); return S.t(q[0],q[1],s2,o); };
      svg += L(208,102,'Masa',kucukB);
      const oq=m(208+(kr+od)*.72,98-(kr+od)*.72), ol=m(272,8);
      svg += S.cizgi([ oq, [ol[0]-4,ol[1]+4] ],{renk:'warn',w:1.2}) + S.t(ol[0],ol[1],'Edema',{c:'k b'});
      svg += L(70,232,'Arteria',kucuk) + L(150-16*s,182,'LCR',kucuk);
      svg += S.rozet(m(56,6)[0], m(56,6)[1], `PIC ${v} mmHg`, {dolgu:v>30?'crit-soft':v>15?'warn-soft':'ok-soft', renk:v>30?'crit':v>15?'warn':'ok'});
      // SKA–İKB grafiği
      const gx=dar?58:372, gy=dar?298:30, gw=dar?280:246, gh=dar?118:120;
      const X=i=>gx+i/50*gw, Y=c=>gy+gh-c/110*gh;
      svg += `<rect x="${X(15)}" y="${gy}" width="${X(30)-X(15)}" height="${gh}" style="fill:${S.renk('warn-soft')};opacity:.55"/>`
        + `<rect x="${X(30)}" y="${gy}" width="${X(50)-X(30)}" height="${gh}" style="fill:${S.renk('crit-soft')};opacity:.55"/>`;
      svg += S.cizgi([ [gx,gy],[gx,gy+gh],[gx+gw,gy+gh] ],{renk:'muted',w:1.4});
      [0,15,30,45].forEach(i => { svg += S.t(X(i),gy+gh+16,String(i),kucuk); });
      svg += S.t(gx+gw/2,gy+gh+33,'PIC (mmHg)',kucuk) + S.t(gx-12,gy+gh/2,'FSC (esquema)',{a:'middle',c:'k',r:-90});
      svg += S.t((X(15)+X(30))/2,gy+14,'>15',kucuk) + S.t((X(30)+X(50))/2,gy+14,'>30: FSC ↓',kucuk);
      const pts=[]; for (let i=0;i<=50;i++) pts.push([X(i),Y(ska(i))]);
      svg += S.cizgi(pts,{renk:'crit',w:2.6}) + S.cizgi([ [X(v),gy+gh],[X(v),Y(ska(v))] ],{renk:'accent',w:1.2,kesik:true})
        + S.daire(X(v),Y(ska(v)),5.5,{renk:'accent',dolgu:'accent-soft',w:2});
      // kısır döngü
      const cx=dar?180:496, cy=dar?520:262, on=v>30, ak=on?Math.floor(t*0.9)%3:-1;
      const dug=[ [cx,cy-24,'Isquemia'],[cx+72,cy+18,'Edema'],[cx-72,cy+18,'PIC ↑'] ];
      svg += S.t(cx,cy-50,on?'Comienza el círculo vicioso':'Círculo vicioso: PIC > 30 mmHg',{a:'middle',c:'k b',renk:on?'crit':'muted'});
      svg += S.ok([ [cx+30,cy-18],[cx+56,cy+4] ],{renk:on?'crit':'line',w:1.6}) + S.ok([ [cx+40,cy+22],[cx-40,cy+22] ],{renk:on?'crit':'line',w:1.6})
        + S.ok([ [cx-56,cy+4],[cx-30,cy-18] ],{renk:on?'crit':'line',w:1.6});
      dug.forEach(([x,y,a],j) => { svg += S.rozet(x,y,a,{dolgu:ak===j?'crit-soft':'paper',renk:on?'crit':'line',w:66}); });
      return svg;
    },
    metin:p => p.ikb<=15
      ? `PIC ${p.ikb} mmHg. Una presión sostenida por encima de 15 mmHg se define como hipertensión intracraneal. [[K7 s. 1108]]`
      : p.ikb<=30
        ? `PIC ${p.ikb} mmHg: hipertensión intracraneal. La masa, el edema, la alteración de la salida del LCR y el aumento del volumen sanguíneo elevan la presión; la reducción progresiva del flujo sanguíneo comienza por encima de 30 mmHg. [[K7 s. 1108]]`
        : `PIC ${p.ikb} mmHg: el flujo sanguíneo cerebral disminuye progresivamente, la isquemia produce edema y el edema aumenta la presión. Si el círculo no se rompe, se produce herniación; la isquemia grave y la acidosis acaban anulando la autorregulación (parálisis vasomotora). [[K7 s. 1108–1109]]`
  });

  /* ---------- 2) Tedavi: hangi bölme küçülür? ---------- */
  const TED = {
    dekza:{i:0, r1:'Dexametasona', r2:'Glucemias frecuentes'},
    hv:{i:1, r1:'PaCO₂ 30–33 mmHg', r2:'Vasoconstricción: riesgo de isquemia'},
    man:{i:2, r1:'Manitol 0,25–1 g/kg', r2:'Objetivo 300–315 mOsm/L'},
    vent:{i:3, r1:'Ventriculostomía', r2:'Antes de la inducción, con anestesia local'}
  };
  VIZ.kl08a_tedavi = el => SEKIL.sahne(el,{
    baslik:'¿Cómo reducen las medidas temporales los compartimentos intracraneales?', vb:[640,310], vbDar:[360,520], hareket:true, sure:6, dongu:false,
    secenek:{id:'s',ad:'Situación clínica',liste:[{d:'dekza',ad:'Edema tumoral'},{d:'hv',ad:'Herniación inminente'},{d:'man',ad:'Tratamiento osmótico'},{d:'vent',ad:'Obstrucción del LCR'}]},
    ciz(S,t,p) {
      const u=S.clamp(t/4,0,1), c=p.s, T=TED[c], dar=S.dar;
      const odem = c==='dekza' ? 24*(1-.75*u) : 24;
      const beyin = c==='man' ? 1-.06*u : 1, vs = c==='vent' ? 1-.5*u : 1, dw = c==='hv' ? 5*(1-.5*u) : 5;
      let g = koronal(S,{kayma:-10,ventrikul:vs,beyin,kitle:{x:208,y:98,r:22,odem}});
      // korteks yüzeyi damarları
      [ [196,226],[236,262],[272,300],[150,186] ].forEach(([a,b]) => {
        const pts=[]; for (let d=a; d<=b; d+=4) { const r=d*Math.PI/180; pts.push([150+104*beyin*Math.cos(r),128+88*beyin*Math.sin(r)]); }
        g += P(S,D(pts),'none','crit',dw);
      });
      g += P(S,'M138 26L162 26L150 42Z','basic-soft','basic',1.6);
      if (c==='man') {
        g += S.akis([ [70,120],[96,70],[146,36] ],t,{renk:'accent',n:4,hiz:.35,r:3})
          + S.akis([ [110,170],[118,100],[150,38] ],t,{renk:'accent',n:3,hiz:.3,r:3});
      }
      if (c==='vent') {
        const kat=[ [262,6],[214,52],[176,100],[157,124] ];
        g += P(S,D(kat),'none','ink',4.5) + P(S,D(kat),'none','paper',2);
        g += S.akis(kat,t,{renk:'accent',n:4,hiz:.35,r:2.6,ters:true}) + S.kutu(254,-14,18,22,{renk:'accent',dolgu:'accent-soft',r:4});
      }
      const ox=dar?30:10, oy=dar?20:22, m=E(ox,oy,1);
      let svg = G(ox,oy,1,g);
      svg += S.rozet(m(150,262)[0], m(150,262)[1], T.r1, {dolgu:'clin-soft',renk:'clin'});
      if (u>.6) svg += S.rozet(m(150,262)[0], m(150,262)[1]+30, T.r2, {dolgu:c==='hv'?'warn-soft':'paper',renk:c==='hv'?'warn':'line'});
      // Monro–Kellie hacim çubuğu (şematik birimler)
      const vol = { beyin: 70-(c==='man'?6*u:0), odem: 10-(c==='dekza'?7*u:0), kan: 10-(c==='hv'?5*u:0), bos: 10-(c==='vent'?6*u:0) };
      const top = vol.beyin+vol.odem+vol.kan+vol.bos;
      const seg = [ ['beyin','Encéfalo','basic-soft','basic'],['odem','Edema','warn-soft','warn'],['kan','Sangre','crit-soft','crit'],['bos','LCR','accent-soft','accent'] ];
      const ikbN = S.clamp((top-82)/18,0,1);
      if (!dar) {
        const bx=380, by=40, bh=220, k=bh/100; let yy=by+bh;
        svg += S.t(bx+28,by-14,'Volumen intracraneal',{a:'middle',c:'k b'});
        seg.forEach(([id,ad,f,r]) => { const h=vol[id]*k; yy-=h; svg += `<rect x="${bx}" y="${yy.toFixed(1)}" width="56" height="${h.toFixed(1)}" style="fill:${S.renk(f)};stroke:${S.renk(r)};stroke-width:1.2"/>` + S.t(bx+64,yy+h/2+4,ad,{c:'k'}); });
        svg += S.kutu(bx-4,by-4,64,bh+8,{renk:'muted',dolgu:'none',kesik:true,r:6});
        svg += gosterge(S,566,170,50,ikbN);
      } else {
        const bx=30, by=346, bw=300, k=bw/100; let xx=bx;
        svg += S.t(180,by-12,'Volumen intracraneal',kucukB);
        seg.forEach(([id,ad,f,r]) => { const w=vol[id]*k; svg += `<rect x="${xx.toFixed(1)}" y="${by}" width="${w.toFixed(1)}" height="30" style="fill:${S.renk(f)};stroke:${S.renk(r)};stroke-width:1.2"/>`; xx+=w; });
        seg.forEach(([id,ad,f,r],j) => { const lx=40+j*80; svg += `<rect x="${lx}" y="${by+42}" width="12" height="12" style="fill:${S.renk(f)};stroke:${S.renk(r)}"/>` + S.t(lx+17,by+53,ad,{c:'k'}); });
        svg += gosterge(S,180,486,48,ikbN);
      }
      return svg;
    },
    metin:p => sema('tedavi',TED[p.s].i)
  });
  function gosterge(S,cx,cy,r,n) {
    const arc=(a0,a1,renk)=>{ const p=a=>[cx+r*Math.cos(Math.PI*(1-a)),cy-r*Math.sin(Math.PI*(1-a))]; const A=p(a0),B=p(a1); return `<path d="M${A[0].toFixed(1)} ${A[1].toFixed(1)}A${r} ${r} 0 0 1 ${B[0].toFixed(1)} ${B[1].toFixed(1)}" style="fill:none;stroke:${S.renk(renk)};stroke-width:10"/>`; };
    const a=Math.PI*(1-(.1+.8*n)), q=[cx+(r-14)*Math.cos(a),cy-(r-14)*Math.sin(a)];
    return arc(0,.33,'ok-soft')+arc(.33,.66,'warn-soft')+arc(.66,1,'crit-soft')
      + S.cizgi([ [cx,cy],q ],{renk:'ink',w:3}) + S.daire(cx,cy,5,{renk:'ink',dolgu:'ink'})
      + S.t(cx,cy+20,'PIC',kucukB) + S.t(cx-r,cy+16,'baja',kucuk) + S.t(cx+r,cy+16,'alta',kucuk);
  }

  /* ---------- 3) Kitlenin yeri: orta hat sagital kesit (yerel 320×300) ---------- */
  const BEYIN='M44 150C24 118 28 66 74 40C118 14 196 10 248 30C288 46 310 88 304 126C300 150 288 166 268 172C252 168 236 164 222 162C208 160 196 164 188 170C172 182 146 190 118 186C92 184 70 178 58 168C52 162 46 156 44 150Z';
  const KALLOZUM='M108 104C134 82 204 78 234 98C242 104 238 116 228 114C202 100 148 100 120 114C108 120 100 110 108 104Z';
  const OLUKLAR='M92 108C116 64 220 56 256 98M170 16C176 44 164 62 172 84M120 30C112 54 124 70 112 90M220 22C214 48 226 64 214 82M266 44C258 66 266 86 256 108';
  const SAP='M180 150C186 160 178 172 176 184C172 200 182 212 188 220C192 236 192 252 192 290L210 290C210 252 212 234 214 218C216 200 214 176 210 158C206 148 200 140 194 136Z';
  const SEREBELLUM='M220 182C242 168 288 170 302 190C314 210 302 236 274 244C250 248 228 238 220 224C214 210 214 194 220 182Z';
  const FOLYA='M226 204C248 196 276 192 300 196M226 210C250 212 280 216 304 214M228 216C246 228 268 234 290 234M232 194C248 182 270 178 292 184';
  const KITLE = [
    {x:118,y:66,r:18,ad:'Supratentorial (hemisferio)',bul:['Convulsión','Hemiplejía','Afasia']},
    {x:270,y:210,r:15,ad:'Infratentorial (cerebelo)',bul:['Ataxia','Nistagmo','Disartria']},
    {x:226,y:180,r:11,ad:'Infratentorial (tronco encefálico)',bul:['Parálisis de pares craneales','Alteración de la consciencia','Respiración anormal']}
  ];
  VIZ.kl08a_kitle = el => SEKIL.sahne(el,{
    baslik:'Localización de la masa y primeras manifestaciones', vb:[640,310], vbDar:[360,450],
    secenek:{id:'y',ad:'Localización',liste:[{d:'0',ad:'Hemisferio'},{d:'1',ad:'Cerebelo'},{d:'2',ad:'Tronco encefálico'}]},
    ciz(S,t,p) {
      const i=+p.y, K=KITLE[i], dar=S.dar, ox=dar?14:16, oy=dar?6:8, m=E(ox,oy,1);
      const vur = j => i===j ? ['clin-soft','clin'] : ['basic-soft','basic'];
      let g = P(S,BEYIN,...vur(0),1.8) + P(S,OLUKLAR,'none','muted',1.1) + P(S,KALLOZUM,'paper','muted',1.2);
      g += P(S,SEREBELLUM,...vur(1),1.8) + P(S,FOLYA,'none',i===1?'clin':'basic',1) + P(S,SAP,...vur(2),1.8);
      g += P(S,'M212 190L228 202L212 216Z','accent-soft','accent',1.2);
      g += P(S,'M304 168C280 174 248 172 216 166','none','accent',2.6,';stroke-dasharray:6 4');
      g += P(S,dalgali(K.x,K.y,K.r,K.r*.9,.08,6),'crit-soft','crit',2);
      let svg = G(ox,oy,1,g);
      const L=(x,y,s,o)=>{ const q=m(x,y); return S.t(q[0],q[1],s,o); };
      svg += L(150,150,'Cerebro',{a:'middle',c:'k m'}) + (dar ? L(306,150,'Tentorio',{a:'end',c:'k',renk:'accent'}) : L(312,162,'Tentorio',{c:'k',renk:'accent'})) + L(162,262,'Tronco encefálico',{a:'end',c:'k m'})
        + L(280,262,'Cerebelo',{a:'middle',c:'k m'}) + L(196,206,'4. V',{a:'end',c:'k',renk:'accent'});
      const km=m(K.x,K.y);
      if (!dar) {
        const hx=430, hy=72;
        svg += S.cizgi([ km,[hx-12,hy-6] ],{renk:'clin',w:1.4,kesik:true}) + S.t(hx,hy,K.ad,{c:'b'});
        K.bul.forEach((b,j) => { svg += S.rozet(hx+80,hy+38+j*36,b,{dolgu:'clin-soft',renk:'clin',w:170}); });
        svg += S.t(hx,hy+150,['Una masa de crecimiento lento puede','permanecer silente aunque sea grande; una masa','de crecimiento rápido da síntomas siendo pequeña.'],{c:'k m',lh:15});
      } else {
        svg += S.t(180,322,K.ad,ortaB);
        K.bul.forEach((b,j) => { svg += S.rozet(180,352+j*32,b,{dolgu:'clin-soft',renk:'clin',w:200}); });
      }
      return svg;
    },
    metin:p => sema('kitle',+p.y)+' Una masa de crecimiento lento puede permanecer silente mucho tiempo; una de crecimiento rápido puede dar síntomas siendo pequeña. [[K7 s. 1111]]'
  });

  /* ---------- 4) İndüksiyon: OAB, İKB ve SPB izi ---------- */
  const IND = {
    denge:{oab:x=>92-12*sig(x,2.3,.25)+6*tepe(x,4.2,.5), ikb:x=>20-2*sig(x,3,.5)},
    hiper:{oab:x=>92-6*sig(x,2.3,.25)+42*sig(x,4,.15)-14*sig(x,6.5,.5), ikb:x=>20+30*sig(x,5.6,.7)},
    hipo:{oab:x=>92-40*sig(x,2.5,.3)+26*sig(x,6.4,.3), ikb:x=>20},
    oksur:{oab:x=>92-10*sig(x,2.3,.25)+18*tepe(x,4.2,.35), ikb:x=>20+32*tepe(x,4.3,.3)}
  };
  const INDM = {
    denge:()=>'La ventilación controlada tras propofol o etomidato, el bloqueo neuromuscular y una intubación con profundidad suficiente limitan las oscilaciones de la presión; se conserva la diferencia entre la PAM y la PIC. [[K7 s. 1113]]',
    hiper:()=>sema('induksiyon',0)+' En la hipertensión pueden emplearse un β₁-bloqueante, propofol adicional o un agente volátil a baja concentración. [[K7 s. 1113]]',
    hipo:()=>sema('induksiyon',1),
    oksur:()=>sema('induksiyon',2)
  };
  VIZ.kl08a_induksiyon = el => SEKIL.sahne(el,{
    baslik:'Presión arterial, PIC y presión de perfusión durante la inducción y la intubación', vb:[640,300], vbDar:[360,350], hareket:true, sure:10,
    secenek:{id:'s',ad:'Evolución',liste:[{d:'denge',ad:'Estable'},{d:'hiper',ad:'Hipertensión'},{d:'hipo',ad:'Hipotensión'},{d:'oksur',ad:'Tos'}]},
    ciz(S,t,p) {
      const F=IND[p.s], dar=S.dar, l=dar?44:56, r=dar?14:24, top=dar?64:54, bot=dar?52:46;
      const W=S.w-l-r, H=S.h-top-bot, X=x=>l+x/10*W, Y=y=>top+H-y/140*H;
      let s='';
      [0,40,80,120].forEach(y => { s += S.cizgi([ [l,Y(y)],[l+W,Y(y)] ],{renk:'line',w:.8}) + S.t(l-6,Y(y)+4,String(y),{a:'end',c:'k'}); });
      s += S.t(l-6,top-10,'mmHg (ejemplo)',{a:'end',c:'k m'});
      const ev = [ [2,dar?'Induc.':'Inducción'],[4,dar?'Intub.':'Laringoscopia'] ];
      if (p.s==='hipo') ev.push([6.4,dar?'Fenil.':'Fenilefrina']);
      ev.forEach(([x,a]) => { s += S.cizgi([ [X(x),top],[X(x),top+H] ],{renk:'muted',w:1,kesik:true}) + S.t(X(x),top+H+18,a,kucuk); });
      s += S.t(l+W/2,top+H+38,'Tiempo (esquema)',{a:'middle',c:'k m'});
      const up=[], dn=[];
      for (let i=0;i<=100;i++) { const x=i/10; up.push([X(x),Y(F.oab(x))]); dn.push([X(x),Y(F.ikb(x))]); }
      s += `<path d="${D(up.concat(dn.slice().reverse()))}Z" style="fill:${S.renk('ok-soft')};opacity:.7"/>`;
      s += S.cizgi(up,{renk:'crit',w:2.6}) + S.cizgi(dn,{renk:'accent',w:2.6});
      s += S.t(X(10)-2,Y(F.oab(10))-8,'PAM',{a:'end',c:'k b',renk:'crit'}) + S.t(X(10)-2,Y(F.ikb(10))-8,'PIC',{a:'end',c:'k b',renk:'accent'});
      s += S.t(X(.9),(Y(F.oab(.9))+Y(F.ikb(.9)))/2+4,'PPC',{a:'middle',c:'k b',renk:'ok'});
      const xc=Math.min(t,10), o=F.oab(xc), k=F.ikb(xc), spb=o-k, kotu=false;
      s += S.cizgi([ [X(xc),top],[X(xc),top+H] ],{renk:'ink',w:1.4}) + S.daire(X(xc),Y(o),4.5,{renk:'crit',dolgu:'crit'}) + S.daire(X(xc),Y(k),4.5,{renk:'accent',dolgu:'accent'});
      const ry=dar?16:20, cx=S.w/2, gap=dar?118:150;
      s += S.rozet(cx-gap,ry,`PAM ${Math.round(o)}`,{dolgu:'crit-soft',renk:'crit',w:dar?104:110}) + S.rozet(cx,ry,`PIC ${Math.round(k)}`,{dolgu:'accent-soft',renk:'accent',w:dar?104:110})
        + S.rozet(cx+gap,ry,`PPC ${Math.round(spb)}`,{dolgu:kotu?'crit-soft':'ok-soft',renk:kotu?'crit':'ok',w:dar?104:110});
      return s;
    },
    metin:p => INDM[p.s]()
  });

  /* ---------- 5) Kapanış ve uyanma: dallanan akış + uçucu ajan eğrisi ---------- */
  const UY = {
    gen:{vb:[640,300], A:[14,10,166,46], B:[196,10,182,46], Dc:[287,100,86,28], F:[10,150,176,84], Gk:[10,248,176,44], C:[198,150,176,44], Ek:[198,214,176,44],
      K:[412,78,206,188], rz:[516,24,236], bol:140},
    dar:{vb:[360,640], A:[20,8,320,44], B:[20,68,320,44], Dc:[180,152,110,30], F:[6,214,170,92], Gk:[6,322,170,50], C:[186,214,168,50], Ek:[186,282,168,50],
      K:[44,454,290,150], rz:[180,398,300], bol:198}
  };
  VIZ.kl08a_uyanma = el => SEKIL.adim(el,{
    baslik:'Del cierre a la exploración neurológica', vb:UY.gen.vb, vbDar:UY.dar.vb, oto:false,
    ortak(S,i) {
      const dar=S.dar, L=dar?UY.dar:UY.gen, st=j=>({renk:i===j?'accent':'line',dolgu:i===j?'accent-soft':'paper'});
      const [ax,ay,aw,ah]=L.A, [bx,by,bw,bh]=L.B, [dx,dy,dhw,dhh]=L.Dc, [cx,cy,cw,ch]=L.C, [ex,ey,ew,eh]=L.Ek, [fx,fy,fw,fh]=L.F, [gx,gy,gw,gh]=L.Gk;
      const ev=i===2, ha=i===3, yb=L.bol;
      let s='';
      s += kart(S,ax,ay,aw,ah,['Cierre de la piel','cabeza aún fijada con clavos'],st(0)) + kart(S,bx,by,bw,bh,['Apósito · mesa recolocada','suspender anestésicos · revertir el bloqueo'],st(1));
      s += dar ? S.ok([ [180,ay+ah],[180,by] ],{renk:'muted'}) + S.ok([ [180,by+bh],[180,dy-dhh] ],{renk:'muted'})
               : S.ok([ [ax+aw,ay+ah/2],[bx,by+bh/2] ],{renk:'muted'}) + S.ok([ [bx+bw/2,by+bh],[dx,dy-dhh] ],{renk:'muted'});
      s += karar(S,dx,dy,dhw,dhh,['¿Despierta en el','tiempo esperado?'],{renk:i>=2?'accent':'muted',dolgu:i>=2?'accent-soft':'paper'});
      // Dallar: karar altından ikiye ayrılır
      const fm=fx+fw/2, cm=cx+cw/2;
      s += S.cizgi([ [dx,dy+dhh],[dx,yb] ],{renk:'muted',w:1.5});
      s += S.ok([ [dx,yb],[fm,yb],[fm,fy] ],{renk:ha?'crit':'muted',w:ha?2.6:1.5}) + S.ok([ [dx,yb],[cm,yb],[cm,cy] ],{renk:ev?'ok':'muted',w:ev?2.6:1.5});
      s += S.t(fm+6,yb-12,'No',{c:'k b',renk:'crit'}) + S.t(cm+6,yb-6,'Sí',{c:'k b',renk:'ok'});
      s += kart(S,cx,cy,cw,ch,['Extubación','exploración neurológica'],{renk:ev?'ok':'line',dolgu:ev?'ok-soft':'paper'}) + S.ok([ [cm,cy+ch],[cm,ey] ],{renk:'muted'})
        + kart(S,ex,ey,ew,eh,['En cuidados intensivos','vigilancia estrecha'],{renk:ev?'ok':'line'});
      s += kart(S,fx,fy,fw,fh,['Exceso de opioide/sedante','volátil > 0,2 CAM','trastorno metabólico','nuevo daño neurológico'],{renk:ha?'crit':'line',dolgu:ha?'crit-soft':'paper'})
        + S.ok([ [fm,fy+fh],[fm,gy] ],{renk:'muted'}) + kart(S,gx,gy,gw,gh,['Imagen urgente','reintervención si es necesario'],{renk:ha?'crit':'line'});
      const [rx,ry,rw]=L.rz;
      s += S.rozet(rx,ry,'Lucha contra el tubo → hemorragia · edema',{dolgu:i===0?'warn-soft':'paper',renk:i===0?'warn':'line',w:rw});
      // Soluk sonu uçucu ajan eğrisi
      const [kx,ky,kw,kh]=L.K, X=u=>kx+u*kw, Y=v=>ky+kh-v*kh;
      s += S.t(kx-14,ky-14,'Volátil al final de la espiración (CAM)',{c:'k b'});
      s += S.cizgi([ [kx,ky],[kx,ky+kh],[kx+kw,ky+kh] ],{renk:'muted',w:1.2}) + S.cizgi([ [kx,Y(.2)],[kx+kw,Y(.2)] ],{renk:'crit',w:1.2,kesik:true})
        + S.t(kx-4,Y(.2)+4,'0,2',{a:'end',c:'k',renk:'crit'}) + S.t(kx-4,Y(1)+4,'1',{a:'end',c:'k'}) + S.t(kx+kw,ky+kh+16,'tiempo (esquema) →',{a:'end',c:'k m'});
      const h=[], y=[];
      for (let j=0;j<=40;j++) { const u=j/40; h.push([X(u),Y(.9*Math.exp(-u*6))]); y.push([X(u),Y(.3+.6*Math.exp(-u*3))]); }
      s += S.cizgi(h,{renk:'ok',w:ev?3:1.8,soluk:ha}) + S.cizgi(y,{renk:'crit',w:ha?3:1.8,soluk:ev});
      s += S.t(X(.6),Y(.05),'descenso rápido',{c:'k',renk:'ok'}) + S.t(X(1),Y(.38),'supera 0,2',{a:'end',c:'k',renk:'crit'});
      return s;
    },
    adimlar:[0,1,2,3].map(i => ({ad:KL08A_SEMALAR.uyanma[i][0], metin:sema('uyanma',i)+(i===3?' El retraso también puede deberse a que la concentración del agente volátil al final de la espiración se mantenga por encima de 0,2 CAM. [[K7 s. 1115]]':'')}))
  });

  /* ---------- Oturur pozisyon resmi ---------- */
  function resim(el,id,dosya,baslik,boy,giris) {
    return SEKIL.cizim(el,{baslik,giris,gorunumler:[{ad:baslik,resim:dosya,en:1024,boy,
      noktalar:KL08A_RESIMLER[id].map(([x,y,ad,metin])=>({x,y,ad,metin}))
    }]});
  }
  VIZ.kl08a_oturus = el => resim(el,'oturus','../img/klinik/08a-oturus.webp','Posición semisentada',683,'Examine los puntos de apoyo del cuello, la espalda, los brazos y las piernas. [[K7 s. 1117]]');

  /* ---------- 6) Venöz hava: açık venden kalbe, akciğere ya da arteriyel tarafa ---------- */
  const RA='M215 158C190 160 176 180 178 200C180 222 198 232 220 232L266 232L266 168C250 160 232 157 215 158Z';
  const RV='M182 240L266 240L266 306C236 308 200 290 182 240Z';
  const LA='M274 168C298 158 330 160 346 178C356 198 352 222 340 232L274 232Z';
  const LV='M274 240L346 240C356 266 330 302 274 310Z';
  const AKC='M200 72C200 40 236 24 290 26C350 28 404 40 404 74C404 108 360 122 300 120C240 118 200 104 200 72Z';
  const V_IC=[ [108,2],[108,40],[50,40],[40,58],[40,188],[56,202],[178,202],[214,204] ];
  const V_PA=[ [214,204],[222,236],[228,266],[196,262],[150,250],[120,226],[120,96],[134,72],[200,70],[250,66],[296,62] ];
  const V_PFO=[ [214,204],[250,196],[290,196],[312,206],[312,262],[340,282],[460,286],[488,262],[496,170],[520,128] ];
  const HAVA = {kucuk:0, hizli:1, kilit:2, pfo:3};
  VIZ.kl08a_hava = el => SEKIL.sahne(el,{
    baslik:'Aire venoso: sitio de entrada, corazón derecho, pulmones y paso paradójico', vb:[640,350], vbDar:[360,300], hareket:true, sure:12,
    secenek:{id:'s',ad:'Situación',liste:[{d:'kucuk',ad:'Entrada de poco aire'},{d:'hizli',ad:'Entrada rápida'},{d:'kilit',ad:'Obstrucción de salida'},{d:'pfo',ad:'FOP'},{d:'n2o',ad:'N₂O'}]},
    ciz(S,t,p) {
      const c=p.s, dar=S.dar, k=dar?.58:1, ox=dar?6:20, oy=dar?20:16, m=E(ox,oy,k);
      const genis = c==='hizli'||c==='kilit';
      let g='';
      g += P(S,AKC,'crit-soft','line',1.4,';fill-opacity:.35');
      [ [250,44],[256,70],[250,100] ].forEach(([x,y]) => { g += P(S,`M200 70Q225 ${(70+y)/2} ${x} ${y}`,'none','basic',2) + P(S,`M${x} ${y}Q330 ${y} 404 74`,'none','crit',2); });
      [ [300,40],[300,58],[300,82],[300,104] ].forEach(([x,y]) => { g += P(S,`M256 70L${x} ${y}`,'none','basic',1) + P(S,`M${x} ${y}L360 ${(y+74)/2}`,'none','crit',1); });
      g += tup(S,[ [404,74],[430,74],[440,96],[440,150],[420,170],[346,184] ],'crit',8);
      g += tup(S,[ [160,40],[50,40],[40,58],[40,188],[56,202],[180,202] ],'basic',12);
      g += P(S,'M100 33L116 33','none','paper',5);
      g += P(S,RA,'basic-soft','basic',2.4) + P(S,LA,'crit-soft','crit',2.4) + P(S,LV,'crit-soft','crit',2.4);
      g += `<g transform="translate(224 272) scale(${genis?1.12:1}) translate(-224 -272)">${P(S,RV,'basic-soft','basic',2.4)}</g>`;
      g += P(S,'M266 164L274 164L274 312L266 312Z','line','muted',1);
      if (c==='pfo') g += P(S,'M265 188L275 188L275 200L265 200Z','basic-soft','none',0) + P(S,'M274 186L286 196','none','muted',2.4);
      g += P(S,'M198 236L214 244M262 236L246 244M278 236L292 244M342 236L326 244','none','muted',2);
      g += P(S,D([ [194,261],[150,250],[120,226],[120,96],[134,72],[200,70] ]),'none','paper',16);
      g += tup(S,[ [196,262],[150,250],[120,226],[120,96],[134,72],[200,70] ],'basic',(c==='hizli'||c==='n2o')?12:10);
      g += tup(S,[ [344,282],[460,286],[488,262],[496,170],[516,134] ],'crit',10);
      // Kabarcıklar
      const r = c==='n2o' ? 3.5+4*Math.min(t/5,1) : 4;
      const tam = V_IC.concat(V_PA.slice(1));
      if (c==='kilit') {
        g += kabarcik(S,V_IC.concat([ [222,236],[228,262] ]),t,{n:7,hiz:.3,r:4});
        const kb=Math.min(t/6,1);
        for (let j=0;j<9;j++) { const a=j*0.7, rr=6+8*kb; g += `<circle cx="${(222+Math.cos(a)*14*kb).toFixed(1)}" cy="${(262+Math.sin(a)*10*kb).toFixed(1)}" r="${rr.toFixed(1)}" style="fill:${S.renk('paper')};stroke:${S.renk('ink')};stroke-width:1;opacity:.9"/>`; }
      } else {
        g += kabarcik(S,tam,t,{n:c==='hizli'?11:c==='kucuk'?3:5,hiz:c==='hizli'?.2:.09,r});
        if (c==='pfo') g += kabarcik(S,V_IC.concat(V_PFO.slice(1)),t+3,{n:4,hiz:.09,r:4});
      }
      [ [282,48,0],[290,64,1.5],[286,96,3] ].forEach(([x,y,f]) => { const op = c==='kucuk' ? .3+.6*Math.abs(Math.cos((t+f)*.6)) : .9; g += `<circle cx="${x}" cy="${y}" r="${c==='n2o'?r:3.5}" style="fill:${S.renk('paper')};stroke:${S.renk('ink')};stroke-width:1;opacity:${op.toFixed(2)}"/>`; });
      let svg = G(ox,oy,k,g);
      const L=(x,y,s,o)=>{ const q=m(x,y); return S.t(q[0],q[1],s,o); };
      svg += L(dar?30:122,dar?-10:22,dar?'Vena abierta':'Seno venoso abierto',{c:'k b'}) + L(224,198,'AD',kucukB) + L(226,282,'VD',kucukB) + L(310,206,'AI',kucukB) + L(306,276,'VI',kucukB);
      if (!dar) svg += L(334,14,'Lecho capilar pulmonar',kucuk) + L(102,150,'AP',{a:'end',c:'k b'}) + S.t(m(6,120)[0],m(6,120)[1],'Herida por encima del nivel del corazón',{a:'middle',c:'k m',r:-90})
        + S.ok([ [m(14,40)[0],m(14,40)[1]],[m(14,200)[0],m(14,200)[1]] ],{renk:'muted',w:1,cift:true});
      const rz=(x,y,a,on,renk) => { const q=m(x,y); return S.rozet(q[0],q[1],a,{dolgu:on?renk+'-soft':'paper',renk:on?renk:'line'}); };
      const bx = dar ? [ [70,250],[180,250],[290,250] ] : null;
      if (dar) {
        svg += S.rozet(bx[0][0],bx[0][1],'EtCO₂ ↓',{dolgu:c==='kucuk'?'paper':'warn-soft',renk:c==='kucuk'?'line':'warn'})
          + S.rozet(bx[1][0],bx[1][1],genis?'PAP ↑ · GC ↓':'PAP',{dolgu:genis?'crit-soft':'paper',renk:genis?'crit':'line'})
          + S.rozet(bx[2][0],bx[2][1],'Arterial',{dolgu:c==='pfo'?'crit-soft':'paper',renk:c==='pfo'?'crit':'line'});
      } else {
        svg += rz(470,24,'EtCO₂ ↓',c!=='kucuk','warn') + rz(60,262,genis?'PAP ↑':'PAP',genis,'crit') + rz(410,318,genis?'Gasto cardiaco ↓':'Gasto cardiaco',genis,'crit')
          + rz(540,112,'Cerebro · coronarias',c==='pfo','crit');
      }
      if (c==='kilit') { const q=m(222,300); svg += S.rozet(q[0],q[1]+(dar?18:24),'Parada circulatoria súbita',{dolgu:'crit-soft',renk:'crit'}); }
      return svg;
    },
    metin:p => p.s==='n2o'
      ? 'Como el N₂O difunde hacia la burbuja y aumenta su volumen, incluso una pequeña cantidad de aire adquiere importancia; en animales de experimentación, el volumen letal de aire se reduce a entre un tercio y la mitad del de los controles. [[K7 s. 1118]]'
      : sema('hava',HAVA[p.s]) + (p.s==='pfo' ? ' La prevalencia del FOP es del 10–25%. [[K7 s. 1118]]' : p.s==='kucuk' ? '' : ' A medida que aumenta el espacio muerto, la EtCO₂ cae bruscamente. [[K7 s. 1120]]')
  });

  /* ---------- 7) Kateter ucu ve intravasküler EKG ---------- */
  const KAT=[ [131,-10],[131,180],[150,230],[196,252],[236,274] ];
  const KAT_L=(()=>{ let L=0; const s=[0]; for (let i=1;i<KAT.length;i++){ L+=Math.hypot(KAT[i][0]-KAT[i-1][0],KAT[i][1]-KAT[i-1][1]); s.push(L);} return {L,s}; })();
  const UJ = 156/KAT_L.L;
  const RA_KESIT='M110 -10L110 146C86 160 72 196 76 236C79 262 92 282 112 292L112 336L148 336L148 298C170 300 206 290 222 262C236 230 228 188 198 164C184 154 166 148 152 146L152 -10Z';
  const RV_KESIT='M222 238C240 228 262 236 268 258C274 290 258 318 232 326C216 304 214 268 222 238Z';
  const bolge = u => u < UJ-.045 ? 'svk' : u <= UJ+.045 ? 'bil' : u < .9 ? 'sa' : 'sv';
  function pDalga(u) {
    const c=Math.exp(-(((u-UJ)/.1)**2));
    return u<=UJ ? {a1:.25+.75*c, a2:.25+.75*c} : {a1:.7+.5*(1-c), a2:c};
  }
  function ekg(x,pd) {
    const b=x%1;
    return pd.a1*.9*tepe(b,.14,.035) - pd.a2*.9*tepe(b,.22,.035) - .15*tepe(b,.37,.01) + 1.5*tepe(b,.41,.012) - .4*tepe(b,.45,.012) + .32*tepe(b,.68,.06);
  }
  const KATM = {
    svk:'Punta en la vena cava superior. El objetivo de un catéter multiperforado es la unión de la vena cava superior con la aurícula derecha; la onda P adquiere su forma bifásica más marcada en la unión. [[K7 s. 1119]]',
    bil:'Onda P bifásica más marcada: punta en la unión cavoauricular. Es la posición más adecuada para recuperar el aire; el método de confirmación más fácil es la ETE. [[K7 s. 1119]]',
    sa:'Cuando el catéter avanza hacia el corazón, la onda P pierde su aspecto bifásico y pasa a ser unidireccional: la punta ha superado la unión. [[K7 s. 1119]]',
    sv:'Si un catéter conectado a un transductor de presión avanza demasiado, puede aparecer la onda del ventrículo derecho o de la arteria pulmonar, pero el trazado de presión no permite localizar la unión. [[K7 s. 1119]]'
  };
  VIZ.kl08a_kateter = el => SEKIL.sahne(el,{
    baslik:'Punta del catéter multiperforado y ECG intravascular', vb:[640,350], vbDar:[360,560], hareket:true, sure:6,
    param:[{id:'k',ad:'Punta del catéter',min:0,max:100,adim:1,deger:12,birim:'%'}],
    ciz(S,t,p) {
      const u=.2+p.k/100*.8, z=bolge(u), dar=S.dar, k=dar?.78:.95, ox=dar?72:20, oy=dar?18:22, m=E(ox,oy,k);
      let g = P(S,RV_KESIT,z==='sv'?'clin-soft':'basic-soft','basic',2) + P(S,RA_KESIT,'basic-soft','basic',2.2);
      g += P(S,'M214 248L232 262M224 236L236 252','none','basic',2);
      g += S.cizgi([ [96,146],[166,146] ],{renk:z==='bil'?'ok':'accent',w:1.6,kesik:true});
      const yol=[]; for (let j=0;j<=60;j++) yol.push(S.boyunca(KAT,u*j/60));
      g += P(S,D(yol),'none','ink',6) + P(S,D(yol),'none','clin-soft',3);
      [.012,.032,.052].forEach(d => { const q=S.boyunca(KAT,Math.max(0,u-d)); g += `<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="2" style="fill:${S.renk('paper')};stroke:${S.renk('ink')};stroke-width:.8"/>`; });
      let svg = G(ox,oy,k,g);
      const L=(x,y,s,o)=>{ const q=m(x,y); return S.t(q[0],q[1],s,o); };
      svg += L(100,40,'VCS',{a:'end',c:'k b'}) + L(68,230,'Aurícula derecha',{a:'end',c:'k b'}) + L(108,330,'VCI',{a:'end',c:'k b'})
        + L(252,334,'VD',{a:'middle',c:'k b'}) + L(172,138,'Unión',{c:'k',renk:z==='bil'?'ok':'accent'});
      // EKG paneli
      const ex=dar?20:300, ey=dar?318:40, ew=dar?320:320, eh=dar?110:130;
      svg += S.kutu(ex,ey,ew,eh,{renk:'line',dolgu:'paper',r:6}) + S.t(ex+8,ey-8,'Catéter con suero salino = derivación V',{c:'k b'});
      const pd=pDalga(Math.min(u,.9)), Y0=ey+eh*.62, A=dar?24:28, pts=[];
      for (let j=0;j<=300;j++) { const x=j/300*3; pts.push([ex+6+j/300*(ew-12), Y0-ekg(x,pd)*A]); }
      svg += S.cizgi(pts,{renk:'ink',w:1.8});
      const cur=((t/2)%3)/3, ci=Math.round(cur*300);
      svg += S.daire(pts[ci][0],pts[ci][1],3.5,{renk:'accent',dolgu:'accent'});
      const pAd = z==='bil'?'P: bifásica más marcada':z==='svk'?'P: bifásica, no la más marcada':'P: unidireccional';
      svg += S.rozet(ex+ew-86,ey+16,pAd,{dolgu:z==='bil'?'ok-soft':'paper',renk:z==='bil'?'ok':'line',w:164});
      // Basınç paneli
      const by=ey+eh+(dar?30:40), bh=dar?70:80;
      svg += S.kutu(ex,by,ew,bh,{renk:'line',dolgu:'paper',r:6}) + S.t(ex+8,by-8,'Trazado de presión',{c:'k b'});
      const bp=[]; for (let j=0;j<=300;j++) { const x=j/300*3, b=x%1; const v = z==='sv' ? (b>.4&&b<.75 ? 1 : .08) : .25+.08*Math.sin(b*Math.PI*4); bp.push([ex+6+j/300*(ew-12), by+bh-10-v*(bh-26)]); }
      svg += S.cizgi(bp,{renk:z==='sv'?'clin':'basic',w:1.8}) + S.t(ex+ew-8,by+18,z==='sv'?'Onda de VD: no identifica la unión':'presión venosa',{a:'end',c:'k',renk:z==='sv'?'clin':'muted'});
      return svg;
    },
    metin:p => KATM[bolge(.2+p.k/100*.8)]
  });
  VIZ.kl08a_kateter_res = el => resim(el,'kateter_res','../img/klinik/08a-kateter.webp','Catéter multiperforado en la unión cavoauricular',1527,'Examine la posición de la punta del catéter multiperforado en la unión de la vena cava superior con la aurícula derecha. [[K7 s. 1107]] [[K7 s. 1119]]');
  VIZ.kl08a_doppler = el => resim(el,'doppler','../img/klinik/08a-doppler.webp','Doppler precordial',936,'Determine de qué lado del esternón está la sonda. [[K7 s. 1120]]');

  /* ---------- 8) Venöz hava embolisinde müdahale: karar akışı ---------- */
  const MU = {
    gen:{vb:[640,440], bas:[320,22,330,30],
      n:[ [18,56,190,50],[225,56,190,50],[432,56,190,50],[18,132,190,50],[225,132,190,50],[432,132,190,50] ],
      peep:[120,252,100,38], yet:[430,252,108,36], bas2:[335,316,190,48], arr:[430,394,100,32], acls:[40,372,220,46]},
    dar:{vb:[360,660], bas:[180,22,330,34],
      n:[ [10,56,165,52],[185,56,165,52],[10,120,165,52],[185,120,165,52],[10,184,165,52],[185,184,165,52] ],
      peep:[180,296,120,36], yet:[180,404,110,34], bas2:[85,456,190,48], arr:[180,548,104,32], acls:[70,598,220,46]}
  };
  const MU_Y = [ ['Avisar al cirujano: salino,','gasa húmeda, cera ósea'],['Retirar N₂O','Ventilar con O₂ al 100%'],['Si hay catéter central','aspirar el aire'],
    ['Fluido IV','presión venosa central ↑'],['En la hipotensión','vasopresor'],['Compresión yugular bilateral','puede mostrar el sitio de entrada'] ];
  VIZ.kl08a_mudahale = el => SEKIL.adim(el,{
    baslik:'Secuencia de actuación ante una embolia gaseosa venosa', vb:MU.gen.vb, vbDar:MU.dar.vb, oto:false,
    ortak(S,i) {
      const L=S.dar?MU.dar:MU.gen, dar=S.dar;
      const durum = j => j===i ? {renk:'accent',dolgu:'accent-soft',w:2.4} : j<i ? {renk:'ok',dolgu:'ok-soft'} : {renk:'line',dolgu:'paper'};
      const [sx,sy,sw,sh]=L.bas;
      let s = S.kutu(sx-sw/2,sy-sh/2,sw,sh,{renk:'crit',dolgu:'crit-soft',r:sh/2}) + S.t(sx,sy+5,dar?['Sospecha de entrada de aire:','Rugido Doppler · EtCO₂ ↓']:'Sospecha de entrada de aire: rugido Doppler · EtCO₂ ↓',{a:'middle',c:'k b',lh:14});
      if (dar) s = S.kutu(sx-sw/2,sy-sh/2,sw,sh+6,{renk:'crit',dolgu:'crit-soft',r:14}) + S.t(sx,sy-1,['Sospecha de entrada de aire:','Rugido Doppler · EtCO₂ ↓'],{a:'middle',c:'k b',lh:14});
      // bağlantılar
      if (!dar) {
        s += S.cizgi([ [113,46],[527,46] ],{renk:'muted',w:1.2}) + S.cizgi([ [sx,sy+sh/2],[sx,46] ],{renk:'muted',w:1.2});
        [113,320,527].forEach(x => { s += S.ok([ [x,46],[x,56] ],{renk:'muted',w:1.2}) + S.ok([ [x,106],[x,132] ],{renk:'muted',w:1.2}); });
        s += S.cizgi([ [113,182],[113,198],[527,198],[527,182] ],{renk:'muted',w:1.2}) + S.cizgi([ [320,182],[320,198] ],{renk:'muted',w:1.2});
        s += S.ok([ [120,198],[120,214] ],{renk:'muted',w:1.2}) + S.ok([ [430,198],[430,216] ],{renk:'muted',w:1.2});
      } else {
        [92,267].forEach(x => { s += S.ok([ [x,46],[x,56] ],{renk:'muted',w:1.2}) + S.ok([ [x,108],[x,120] ],{renk:'muted',w:1.2}) + S.ok([ [x,172],[x,184] ],{renk:'muted',w:1.2}); });
        s += S.cizgi([ [92,236],[92,248],[267,248],[267,236] ],{renk:'muted',w:1.2}) + S.ok([ [180,248],[180,260] ],{renk:'muted',w:1.2});
      }
      L.n.forEach(([x,y,w,h],j) => { s += kart(S,x,y,w,h,MU_Y[j],durum(j)) + S.daire(x+12,y+12,9,{renk:'muted',dolgu:'paper',w:1}) + S.t(x+12,y+16,String(j+1),{a:'middle',c:'k b'}); });
      const [px,py,pw,ph]=L.peep, d6=durum(6);
      s += karar(S,px,py,pw,ph,['Se plantea la PEEP:','¿Hay FOP?'],d6);
      if (!dar) s += S.ok([ [px,py+ph],[px,py+ph+24] ],{renk:i===6?'crit':'muted',w:1.4}) + S.rozet(px,py+ph+40,'Sí → riesgo de embolia paradójica',{dolgu:i===6?'crit-soft':'paper',renk:i===6?'crit':'line',w:220});
      else s += S.ok([ [px,py+ph],[px,py+ph+18] ],{renk:i===6?'crit':'muted',w:1.4}) + S.rozet(px,py+ph+32,'Sí → riesgo de embolia paradójica',{dolgu:i===6?'crit-soft':'paper',renk:i===6?'crit':'line',w:240});
      const [yx,yy,yw,yh]=L.yet;
      if (dar) s += S.ok([ [180,py+ph+46],[180,yy-yh] ],{renk:'muted',w:1.2});
      s += karar(S,yx,yy,yw,yh,['¿Medidas','insuficientes?'],durum(7));
      const [bx,by,bw,bh]=L.bas2;
      s += S.ok(dar?[ [yx,yy+yh],[yx,by] ]:[ [yx,yy+yh],[yx,by] ],{renk:i>=7?'crit':'muted',w:1.6}) + S.t(yx+6,yy+yh+12,'Sí',{c:'k b',renk:'crit'});
      s += kart(S,bx,by,bw,bh,['Cabeza hacia abajo','cerrar la herida rápidamente'],durum(7));
      const [ax,ay,aw,ah]=L.arr;
      s += S.ok([ [bx+bw/2,by+bh],[ax,ay-ah] ],{renk:'muted',w:1.4});
      s += karar(S,ax,ay,aw,ah,'¿Continúa la parada?',durum(8));
      const [cx,cy,cw,ch]=L.acls;
      s += dar ? S.ok([ [ax,ay+ah],[ax,cy] ],{renk:i===8?'crit':'muted',w:1.6}) + S.t(ax+6,ay+ah+12,'Sí',{c:'k b',renk:'crit'})
               : S.ok([ [ax-aw,ay],[cx+cw,ay] ],{renk:i===8?'crit':'muted',w:1.6}) + S.t(ax-aw-6,ay-6,'Sí',{a:'end',c:'k b',renk:'crit'});
      s += kart(S,cx,cy,cw,ch,['Girar a supino','soporte vital cardiaco avanzado'],durum(8));
      return s;
    },
    adimlar:KL08A_SEMALAR.mudahale.map((d,i)=>({ad:d[0], metin:sema('mudahale',i)}))
  });

  /* ---------- 9) Stereotaksi: bilinç düzeyi zaman çizelgesi ---------- */
  const ST = {
    uuu:{evre:[ [0,4.3,'Apertura'],[4.3,8.6,'Mapeo'],[8.6,12,'Cierre'] ], duz:x=>2-2*sig(x,4.4,.15)+2*sig(x,8.7,.15),
      bant:[ ['Mascarilla laríngea',[ [0,4.2],[8.9,12] ],'basic','ML'],['Anestésico local en el cuero cabelludo',[ [0,12] ],'ok','Anest. local'] ],
      m:[()=>sema('stereo',0),()=>sema('stereo',1),()=>sema('stereo',2)]},
    dbs:{evre:[ [0,3,'Preparación'],[3,7.5,'MER'],[7.5,12,'Prueba de estimulación'] ], duz:x=>1-1*sig(x,3.3,.15),
      bant:[ ['Infusión de sedante',[ [0,3] ],'clin','Sedante'] ],
      m:[()=>'Para poder evaluar al paciente, el procedimiento suele realizarse con anestesia local; para la sedación y la amnesia puede usarse una infusión de propofol o dexmedetomidina, y no se sedará si la PIC ya está elevada. [[K7 s. 1121]]',
        ()=>'El registro con microelectrodos (MER) determina la posición del electrodo en la estructura diana; como los sedantes pueden alterar estos potenciales, las infusiones se suspenden durante el MER. [[K7 s. 1121–1122]]',
        ()=>'Se observa el efecto de la estimulación en el paciente; el paciente despierto participa en la comprobación de que el electrodo está en el lugar correcto. [[K7 s. 1122]]']}
  };
  const stEvre = (c,x) => ST[c].evre.findIndex(e => x>=e[0] && x<e[1]);
  VIZ.kl08a_stereo = el => SEKIL.sahne(el,{
    baslik:'Dormido–despierto–dormido y estimulación cerebral profunda', vb:[640,300], vbDar:[360,330], hareket:true, sure:12,
    secenek:{id:'s',ad:'Procedimiento',liste:[{d:'uuu',ad:'Craneotomía con paciente despierto'},{d:'dbs',ad:'Estimulación cerebral profunda'}]},
    ciz(S,t,p) {
      const C=ST[p.s], dar=S.dar, l=dar?88:150, r=14, X=x=>l+x/12*(S.w-l-r);
      const ly=[ [0,'Despierto'],[1,'Sedación'],[2,'Dormido'] ], Y=v=>(dar?62:66)+v*(dar?40:44);
      const xc=Math.min(t,11.99), ei=stEvre(p.s,xc);
      let s='';
      C.evre.forEach(([a,b,ad],j) => { s += `<rect x="${X(a).toFixed(1)}" y="${dar?8:10}" width="${(X(b)-X(a)-2).toFixed(1)}" height="26" rx="6" style="fill:${S.renk(j===ei?'accent-soft':'paper')};stroke:${S.renk(j===ei?'accent':'line')}"/>` + S.t((X(a)+X(b))/2,(dar?8:10)+18,ad,kucukB); });
      ly.forEach(([v,ad]) => { s += S.cizgi([ [l,Y(v)],[S.w-r,Y(v)] ],{renk:'line',w:.8,kesik:true}) + S.t(l-8,Y(v)+4,ad,{a:'end',c:'k'}); });
      const pts=[]; for (let j=0;j<=120;j++) { const x=j/10; pts.push([X(x),Y(C.duz(x))]); }
      s += S.cizgi(pts,{renk:'clin',w:3});
      let by = Y(2)+30;
      C.bant.forEach(([ad,ar,renk,kisa]) => {
        s += S.t(l-8,by+13,dar?kisa:ad,{a:'end',c:'k'});
        ar.forEach(([a,b]) => { s += `<rect x="${X(a).toFixed(1)}" y="${by}" width="${(X(b)-X(a)).toFixed(1)}" height="18" rx="9" style="fill:${S.renk(renk+'-soft')};stroke:${S.renk(renk)}"/>`; });
        by += 30;
      });
      if (p.s==='dbs') {
        const y0=by+22; s += S.t(l-8,y0+4,'MER',{a:'end',c:'k b'});
        const mer=[]; for (let j=0;j<=240;j++) { const x=3+j/240*4.5, sp=(Math.sin(j*12.9898)*43758.5453)%1, a=Math.abs(sp)>.72?18:4*Math.sin(j*1.7); mer.push([X(x),y0-a*(j%2?1:-1)*.8]); }
        s += S.cizgi(mer,{renk:'ink',w:1.1});
        for (let j=0;j<6;j++) { const x0=7.9+j*.65; s += S.cizgi([ [X(x0),y0+8],[X(x0),y0-10],[X(x0+.25),y0-10],[X(x0+.25),y0+8] ],{renk:'clin',w:1.4}); }
        s += S.cizgi([ [X(0),y0],[X(3),y0] ],{renk:'line',w:1,kesik:true}) + S.t(X(1.5),y0+22,'se suspende la infusión →',kucuk);
      }
      s += S.cizgi([ [X(xc),dar?40:42],[X(xc),S.h-8] ],{renk:'accent',w:1.6}) + S.daire(X(xc),Y(C.duz(xc)),5,{renk:'clin',dolgu:'clin'});
      return s;
    },
    metin:(p,t) => ST[p.s].m[Math.max(0,stEvre(p.s,Math.min(t,11.99)))]()
  });
})();
