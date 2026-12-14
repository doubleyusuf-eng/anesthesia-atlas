(() => {
  'use strict';
  const VIZ = window.VIZ;
  const orta = {a:'middle', c:'b'};
  const P = (S,d,dolgu,cizgi,w=1.6,ek='') => `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(cizgi)}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${ek}/>`;
  const G = (x,y,k,ic) => `<g transform="translate(${x} ${y}) scale(${k})">${ic}</g>`;
  const ez = u => u<0 ? 0 : u>1 ? 1 : u*u*(3-2*u);
  const lerp = (a,b,u) => a+(b-a)*u;
  const sec = (id,ad,liste) => ({id,ad,liste:liste.map(([d,a])=>({d,ad:a}))});
  const T = (i,k) => KL02D_SEMALAR[i][k][3];
  const tara = (S,x,y,w,h,r,d,c) => `<rect x="${S.f(x)}" y="${S.f(y)}" width="${S.f(w)}" height="${S.f(h)}" rx="${r}" style="fill:${S.renk(d)};stroke:${S.renk(c)};stroke-width:1.2"/>`;
  /* yolun [0..u] kesri */
  const kes = (pts,u) => {
    const seg = []; let L = 0;
    for (let i=1;i<pts.length;i++){ const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]); seg.push(d); L+=d; }
    let s = Math.max(0,Math.min(1,u))*L; const o=[pts[0]];
    for (let i=0;i<seg.length;i++){ if (s>=seg[i]) { o.push(pts[i+1]); s-=seg[i]; } else { const k=s/seg[i]; o.push([lerp(pts[i][0],pts[i+1][0],k),lerp(pts[i][1],pts[i+1][1],k)]); break; } }
    return o;
  };
  /* yolun [a..b] uzunluk aralığı (piksel) */
  const dilim = (pts,a,b) => {
    const o=[]; let L=0;
    for (let i=1;i<pts.length;i++){
      const [x0,y0]=pts[i-1],[x1,y1]=pts[i], d=Math.hypot(x1-x0,y1-y0);
      const s0=Math.max(a,L), s1=Math.min(b,L+d);
      if (s1>s0 && d>0) { const k0=(s0-L)/d,k1=(s1-L)/d; if(!o.length) o.push([lerp(x0,x1,k0),lerp(y0,y1,k0)]); o.push([lerp(x0,x1,k1),lerp(y0,y1,k1)]); }
      L+=d;
    }
    return o;
  };
  const boru = (S,pts,w,dis,ic,soluk) => S.cizgi(pts,{renk:dis,w:w+3,soluk})+S.cizgi(pts,{renk:ic,w,soluk});

  /* ---------- yan kesit: ağız, farenks, larinks, trakea (yerel koordinat) ---------- */
  function sag(S) {
    const omur = [...Array(9)].map((_,i)=>P(S,`M162 ${14+i*34}h28v28h-28z`,'warn-soft','warn',1)).join('');
    const halka = [...Array(7)].map((_,i)=>`<rect x="90" y="${136+i*16}" width="12" height="10" rx="3" style="fill:${S.renk('line')};stroke:${S.renk('muted')};stroke-width:1"/>`).join('');
    return P(S,'M16 -40L196 -40L196 300L58 300C66 240 70 180 74 128C72 100 66 70 58 46L36 54L16 40Z','basic-soft','muted',1.2)
      + omur
      + P(S,'M16 4L150 4L150 90L126 100L126 262L140 296L126 296L114 276L102 296L88 296L102 262L102 100L100 92L100 34L16 34Z','paper','muted',1.6)
      + P(S,'M20 30C24 12 66 8 90 20C102 28 104 44 100 60L72 46C50 40 30 38 20 30Z','clin-soft','clin',1.4)
      + P(S,'M106 96C104 76 108 62 118 58C112 70 112 84 116 98Z','line','muted',1.2)
      + `<ellipse cx="86" cy="67" rx="5" ry="9" style="fill:${S.renk('warn-soft')};stroke:${S.renk('warn')};stroke-width:1.4"/>`
      + P(S,'M84 82L100 80L102 106L86 110Z','line','muted',1.4)
      + P(S,'M88 116L102 114L102 130L90 132Z','line','muted',1.4)
      + P(S,'M126 98L136 100L136 128L126 126Z','line','muted',1.4)
      + halka
      + `<rect x="92" y="107" width="10" height="7" rx="2" style="fill:${S.renk('clin')}"/>`
      + P(S,'M58 46C66 70 72 100 74 128C70 190 66 240 58 300','none','muted',2);
  }
  const TUP_YOL = [[-120,17],[88,17],[100,19],[108,26],[112,38],[114,56],[114,120],[114,200]];

  /* ---------- 1) Seldinger ---------- */
  VIZ.kl02d_tel = el => SEKIL.adim(el,{vb:[580,370],vbDar:[360,370],hareket:true,oto:false,baslik:'Acceso frontal del cuello con el equipo de Seldinger',
    ortak:S => '',
    adimlar:[0,1,2].map(i=>({ad:KL02D_SEMALAR.tel[i][0],metin:T('tel',i),ciz:(S,t)=>{
      const x0 = S.dar ? 150 : 262, y0 = 56, ang = 24, c = [94,111], d = [Math.cos(ang*Math.PI/180),Math.sin(ang*Math.PI/180)];
      const pt = s => [c[0]+d[0]*s, c[1]+d[1]*s];
      const u = ez(t/2.4);
      const ins = ic => `<g transform="translate(${c[0]} ${c[1]}) rotate(${ang})">${ic}</g>`;
      const kateter = s => `<rect x="${s-70}" y="-2.6" width="70" height="5.2" rx="2" style="fill:${S.renk('clin-soft')};stroke:${S.renk('clin')};stroke-width:1.2"/>`
        + `<rect x="${s-78}" y="-5" width="9" height="10" rx="2" style="fill:${S.renk('clin')}"/>`;
      let loc = sag(S), lab = '', wire = [pt(-120),pt(22),[113,130],[114,150],[114,196]];
      if (i===0) {
        const s = lerp(-34,22,u), hava = u>0.8;
        loc += ins(kateter(s)
          + `<rect x="${s-116}" y="-7" width="38" height="14" rx="3" style="fill:${S.renk('paper')};stroke:${S.renk('ink')};stroke-width:1.4"/>`
          + `<path d="M${s-116} 0h-16m0 -6v12" style="stroke:${S.renk('ink')};stroke-width:2;fill:none"/>`
          + (hava ? [0,1,2].map(k=>`<circle cx="${s-104+k*9}" cy="${(k%2)*3-1.5}" r="2" style="fill:${S.renk('accent')}"/>`).join('') : ''));
        lab += S.t(x0+4,y0+160,['Membrana','cricotiroidea'],{a:'end',c:'b k'}) + S.cizgi([[x0+8,y0+146],[x0+88,y0+112]],{renk:'muted',w:1,kesik:true})
          + S.t(x0-70,y0+40,'Jeringa',{a:'end',c:'b k'}) + (hava ? S.rozet(x0-62,y0+300,'Se aspira aire',{dolgu:'accent-soft'}) : '');
      } else if (i===1) {
        const w = ez(t/1.8), geri = ez((t-1.8)/1.6), s = lerp(22,-60,geri);
        loc += ins(kateter(s)) + S.cizgi(kes(wire,w),{renk:'accent',w:2.2})
          + (geri>0.5 ? S.cizgi([[64,92],[72,104]],{renk:'crit',w:3.4}) + S.cizgi([[72,92],[64,104]],{renk:'crit',w:3.4}) : '');
        lab += S.t(x0-70,y0+40,'Catéter',{a:'end',c:'b k'}) + S.t(x0-70,y0+62,'Guía metálica',{a:'end',c:'b k',renk:'accent'})
          + (geri>0.5 ? S.t(x0+8,y0+86,'Incisión',{a:'end',c:'b k',renk:'crit'}) : '');
      } else {
        const yol = [pt(-70),pt(14),[110,128],[114,146],[114,176]], v = ez(t/2.4);
        loc += S.cizgi([pt(-125),pt(-70)],{renk:'accent',w:2.2}) + S.cizgi(wire.slice(1),{renk:'accent',w:2.2,soluk:false})
          + boru(S,kes(yol,v),8,'clin','clin-soft');
        lab += S.t(x0-70,y0+40,['Dilatador +','tubo'],{a:'end',c:'b k',renk:'clin'}) + S.t(x0-70,y0+82,'Guía metálica',{a:'end',c:'b k',renk:'accent'});
      }
      return G(x0,y0,1,loc) + lab + S.t(x0+112,y0+222,'Tráquea',{c:'k m'}) ;
    }}))
  });

  /* ---------- 2) Monitör ---------- */
  VIZ.kl02d_monitor = el => {
    const kapno = (f,A) => f<.30?0 : f<.36?A*(f-.30)/.06 : f<.82?A*(1+.08*(f-.36)/.46) : f<.88?A*1.08*(1-(f-.82)/.06) : 0;
    const paw = (f,A) => 2+(f<.04?A*f/.04 : f<.38?A*(1-.15*(f-.04)/.34) : A*.85*Math.exp(-(f-.38)*9));
    const L = {sat:0,kapd:1,kapu:2,pu:3,pd:4};
    return SEKIL.sahne(el,{vb:[600,310],vbDar:[360,392],hareket:true,sure:8,baslik:'Señal del monitor que cambia',
      secenek:sec('b','Hallazgo cambiante',[['sat','SpO₂ ↓'],['kapd','ETCO₂ ↓'],['kapu','ETCO₂ ↑'],['pu','Presión ↑'],['pd','Presión ↓']]),
      ciz:(S,t,p)=>{
        const k = L[p.b], dar = S.dar, x0 = dar?14:96, W = dar?300:466, bh = 78, per = dar?64:78, ev = x0+W*.45;
        const gy = i => dar ? 12+i*124 : 10+i*98;
        const cur = x0 + (t/8)*W;
        const ram = x => ez((x-ev)/36);
        const dizi = (fn) => { const a=[],b=[]; for(let x=x0;x<=x0+W;x+=3){ const y=fn(x); (x<=cur?a:b).push([x,y]); } return [a,b]; };
        const iz = (i,fn,renk,sec_) => {
          const [a,b] = dizi(fn); let s='';
          if (b.length>1) s += S.cizgi(b,{renk:sec_?'muted':'muted',w:1.6,soluk:true});
          if (a.length>1) s += S.cizgi(a,{renk,w:sec_?3:2.2});
          return s;
        };
        let s = '';
        const bant = (i,ad,ok,renk,fn) => {
          const y = gy(i), sc = ok.includes(k);
          s += tara(S,x0,y+(dar?20:0),W,bh,6,'paper',sc?'accent':'line');
          s += S.t(dar?x0:8,dar?y+14:y+bh/2+6,ad,{c:'b k',renk:sc?'accent':'muted'});
          s += iz(i,x=>fn(x,y+(dar?20:0)),sc?'accent':'basic',sc);
          const ay = y+(dar?20:0)+bh/2+7, degisti = cur>ev+20;
          const yon = sc&&degisti ? ({sat:'↓',kapd:'↓',kapu:'↑',pu:'↑',pd:'↓'})[p.b] : '–';
          s += S.t(dar?x0+W+22:x0+W+30,ay,yon,{a:'middle',c:'b',renk:sc&&degisti?'crit':'muted'});
        };
        bant(0,'SpO₂',[0],'accent',(x,y)=>{ const d=k===0?ram(x)*bh*.5:0; return y+14+d; });
        bant(1,'ETCO₂',[1,2],'accent',(x,y)=>{ const A=k===1?lerp(50,16,ram(x)):k===2?lerp(50,70,ram(x)):50; const f=((x-x0)/per)%1; return y+bh-8-kapno(f,A)*0.98; });
        bant(2,'Presión',[3,4],'accent',(x,y)=>{ const A=k===3?lerp(34,66,ram(x)):k===4?lerp(34,8,ram(x)):34; const f=((x-x0)/per)%1; return y+bh-8-paw(f,A); });
        /* seçili bant vurgusu: SpO₂ 0, ETCO₂ 1-2, basınç 3-4 */
        s += S.cizgi([[ev,gy(0)-2],[ev,gy(2)+(dar?20:0)+bh+2]],{renk:'crit',w:1.4,kesik:true}) + S.t(ev+5,dar?gy(2)+bh+34:gy(2)+bh+18,'cambio',{c:'k',renk:'crit'});
        s += S.cizgi([[cur,gy(0)],[cur,gy(2)+(dar?20:0)+bh]],{renk:'ink',w:1.2,soluk:true});
        return s;
      },
      metin:p=>T('monitor',L[p.b])
    });
  };

  /* ---------- 3) Tüp derinliği ---------- */
  VIZ.kl02d_derinlik = el => SEKIL.sahne(el,{vb:[560,380],vbDar:[360,370],hareket:true,sure:3,baslik:'Posición de la punta del tubo',
    secenek:sec('d','Posición',[['sigl','Muy superficial'],['dogru','Correcta'],['derin','Muy profunda']]),
    ciz:(S,t,p)=>{
      const k = S.dar?.84:1, cx = S.w/2/k, ox = S.w/2, oy = 44, d = p.d;
      const yol = d==='derin' ? [[0,-30],[0,190],[-22,236]] : d==='sigl' ? [[0,-30],[0,46]] : [[0,-30],[0,150]];
      const tup = (pts,w,dis,ic) => boru(S,pts,w,dis,ic);
      let s = '';
      s += P(S,'M-30 118C-124 98-152 186-144 286C-137 326-62 334-30 298Z','basic-soft','basic',1.6,d==='derin'?'':'')
        + P(S,'M30 118C114 98 150 178 142 278C134 318 72 324 34 292Z',d==='derin'?'warn-soft':'basic-soft',d==='derin'?'warn':'basic',1.6);
      s += boru(S,[[0,54],[0,194]],30,'muted','paper') + boru(S,[[0,192],[-36,262]],21,'muted','paper') + boru(S,[[0,192],[72,246]],17,'muted','paper');
      [...Array(7)].forEach((_,i)=>{ s+=S.cizgi([[-15,62+i*19],[15,62+i*19]],{renk:'muted',w:1.4,soluk:true}); });
      s += P(S,'M-26 4L26 4L30 30L0 46L-30 30Z','line','muted',1.6) + P(S,'M-18 48h36v8h-36z','line','muted',1.4);
      s += S.cizgi([[-8,192],[0,200],[8,192]],{renk:'crit',w:2.2});
      const son = yol[yol.length-1], ky = d==='sigl'? 22 : d==='dogru' ? 122 : 168;
      s += tup(yol,9,'clin','clin-soft');
      s += `<ellipse cx="0" cy="${ky}" rx="${d==='sigl'?13:16}" ry="12" style="fill:${S.renk('accent-soft')};stroke:${S.renk('accent')};stroke-width:1.6;opacity:.9"/>`;
      /* hava: tüpten akciğere */
      const sag_ = [[0,-30],[0,190],[-36,262],[-64,300]], sol = [[0,192],[72,246],[100,290]];
      if (d==='derin') s += S.akis([[0,-30],[0,190],[-22,236],[-52,282]],t,{n:5,hiz:.4,r:4.2}); else {
        const yol2 = d==='sigl'?[[0,46],[0,190]]:[[0,150],[0,190]];
        s += S.akis(sag_.slice(1),t,{n:3,hiz:.45,r:3.8}) + S.akis(sol,t,{n:3,hiz:.45,r:3.8});
      }
      if (d==='sigl') s += S.ok([[34,30],[34,6]],{renk:'crit',w:2.6});
      if (d==='dogru') s += S.cizgi([[44,152],[44,192]],{renk:'ink',w:1.4,cift:true}) + S.cizgi([[38,152],[50,152]],{renk:'ink',w:1.4}) + S.cizgi([[38,192],[50,192]],{renk:'ink',w:1.4}) + S.t(54,176,'3 cm',{c:'b k'});
      s += S.t(-96,208,'Derecho',{a:'middle',c:'b',renk:'basic'}) + S.t(100,208,'Izquierdo',{a:'middle',c:'b',renk:d==='derin'?'warn':'basic'});
      s += S.t(54,190,'',{});
      s += S.t(-40,30,'Tiroides',{a:'end',c:'k m'}) + S.t(-24,226,'Carina',{a:'end',c:'k m'});
      if (d==='derin') s += S.rozet(116,236,'sin ruidos',{dolgu:'warn-soft',renk:'warn'});
      if (d==='sigl') s += S.rozet(-96,74,'balón palpable',{dolgu:'crit-soft',renk:'crit'});
      return G(ox,oy,k,s);
    },
    metin:p=>p.d==='derin'?T('derinlik',0):p.d==='sigl'?T('derinlik',1)
      :'La punta se ve con el broncoscopio a unos 3 cm (en el adulto) por encima de la carina. [[K7 s. 616]] Para confirmar la posición se combinan la auscultación torácica, la capnografía de rutina y, si es necesario, la palpación del balón. [[K7 s. 624]]'
  });

  /* ---------- 4) Anestezi düzeyi ---------- */
  VIZ.kl02d_duzey = el => {
    const eslem = [1,0,2];
    return SEKIL.sahne(el,{vb:[600,300],vbDar:[360,400],baslik:'Nivel de anestesia y respuesta refleja',
      secenek:sec('y','Respuesta del paciente',[['0','Tos'],['1','Sin respuesta'],['2','Movimiento dirigido']]),
      ciz:(S,t,p)=>{
        const z = eslem[+p.y], dar = S.dar, Ll = dar?0:150, x0 = Ll+16, W = S.w-x0-16, cw = W/3;
        const renkler = [['basic-soft','basic'],['warn-soft','warn'],['ok-soft','ok']], ad = ['Profundo','Transición','Despierto'];
        let s = '';
        renkler.forEach(([d,c],i)=>{ s += `<rect x="${S.f(x0+i*cw)}" y="30" width="${S.f(cw)}" height="38" style="fill:${S.renk(d)};stroke:${S.renk(c)};stroke-width:${z===i?2.4:1};opacity:${z===i?1:.55}"/>` + S.t(x0+i*cw+cw/2,54,ad[i],{a:'middle',c:'b',renk:z===i?'ink':'muted'}); });
        s += S.ok([[x0,84],[x0+W,84]],{renk:'muted',w:1.6,cift:true}) + S.t(x0,102,'← profundidad anestésica',{c:'k m'}) + S.t(x0+W,102,'vigilia →',{a:'end',c:'k m'});
        const mx = x0+z*cw+cw/2;
        s += S.cizgi([[mx,12],[mx-8,2],[mx+8,2],[mx,12]],{renk:'accent',w:2,dolgu:'accent'});
        const satir = [['Laringoespasmo',1,'crit'],['Tos · presión ↑',2,'clin'],['Aspiración',0,'basic']];
        const ry = dar ? 170 : 140, rh = dar ? 62 : 52;
        s += `<rect x="${S.f(x0+z*cw)}" y="${ry-14}" width="${S.f(cw)}" height="${rh*3+4}" rx="8" style="fill:${S.renk('accent-soft')};opacity:.55"/>`;
        satir.forEach(([ad2,col,renk],i)=>{
          const y = ry+i*rh+rh/2-14;
          s += dar ? S.t(x0,y-14+4,ad2,{c:'b k',renk:'muted'}) : S.t(8,y+5,ad2,{c:'b k',renk:'muted'});
          for (let c=0;c<3;c++) {
            const act = c===col, cxx = x0+c*cw+cw/2, yy = dar?y+8:y;
            s += `<circle cx="${S.f(cxx)}" cy="${S.f(yy)}" r="${act?13:8}" style="fill:${act?S.renk(renk):'none'};stroke:${S.renk(act?renk:'muted')};stroke-width:${act?1.6:1.2};opacity:${act?1:.45}"/>`;
          }
        });
        s += S.t(x0,ry+rh*3+22,'círculo lleno: riesgo que el libro asocia con este periodo',{c:'k m'});
        return s;
      },
      metin:p=>T('duzey',+p.y)
    });
  };

  /* ---------- 5) Ekstübasyon ---------- */
  VIZ.kl02d_cikis = el => SEKIL.adim(el,{vb:[600,370],vbDar:[360,370],hareket:true,oto:false,baslik:'Secuencia de la extubación',
    adimlar:[0,1,2,3].map(i=>({ad:KL02D_SEMALAR.cikis[i][0],metin:T('cikis',i),ciz:(S,t)=>{
      const x0 = S.dar ? 150 : 270, y0 = 56;
      let loc = sag(S), lab = '';
      const yolTup = TUP_YOL, uzun = 330;
      const tupCiz = (a,b,kaf,sol) => boru(S,dilim(yolTup,a,b),9,'clin','clin-soft') + (kaf!==null ? `<ellipse cx="114" cy="${kaf}" rx="${sol?9:16}" ry="${sol?7:12}" style="fill:${S.renk(sol?'none':'accent-soft')};stroke:${S.renk('accent')};stroke-width:1.6"/>` : '');
      const toplam = yolTup.reduce((q,p,k)=>k?q+Math.hypot(p[0]-yolTup[k-1][0],p[1]-yolTup[k-1][1]):0,0);
      if (i===0) {
        loc += tupCiz(120,toplam,172,false);
        const asp = [[-60,10],[104,10],[126,22],[130,40],[130,74]], v = ez(t/1.8);
        loc += S.cizgi(kes(asp,v),{renk:'ok',w:3}) + (v>.95 ? S.akis([[132,76],[132,40],[108,10],[-60,10]],t,{n:5,hiz:.5,r:3.2,renk:'ok'}) : '');
        lab = S.t(x0-70,y0+4,'Aspiración',{a:'end',c:'b k',renk:'ok'}) + S.t(x0-70,y0+24,'faríngea',{a:'end',c:'b k',renk:'ok'});
      } else if (i===1) {
        loc += tupCiz(120,toplam,172,false) + P(S,'M-120 17h-40','none','clin',9);
        loc += `<path d="M-120 17L-150 17Q-176 17 -176 -14" style="fill:none;stroke:${S.renk('muted')};stroke-width:6;stroke-linecap:round"/>` + `<ellipse cx="-176" cy="-34" rx="22" ry="24" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:1.6"/>`;
        loc += S.akis([[-150,17],[88,17],[112,38],[114,100],[114,200],[100,290]],t,{n:6,hiz:.35,r:3.6,renk:'basic'});
        lab = S.rozet(x0-110,y0-30,'100% O₂',{dolgu:'basic-soft',renk:'basic'}) + S.t(x0-70,y0+100,['Tubo colocado','ventilar'],{a:'end',c:'b k'});
      } else if (i===2) {
        const v = ez(t/2.4), kay = v*130;
        loc += S.cizgi([[0,12],[0,26]],{renk:'crit',w:3,kesik:true}) + tupCiz(120-kay,toplam-kay,null,true)
          + (v<.4 ? `<ellipse cx="114" cy="${S.f(172-kay)}" rx="9" ry="7" style="fill:none;stroke:${S.renk('accent')};stroke-width:1.6;stroke-dasharray:3 3"/>` : '');
        lab = S.t(x0-70,y0+100,['Soltar la cinta,','desinflar el balón,','retirar en un solo gesto'],{a:'end',c:'b k'});
      } else {
        const mk = P(S,'M24 -14L-26 -2L-26 46L24 50Z','basic-soft','basic',2);
        loc += mk + S.cizgi([[-26,22],[-70,22],[-100,-8]],{renk:'basic',w:5})
          + S.akis([[-100,-8],[-70,22],[-26,22],[40,22],[90,22],[114,50],[114,180]],t,{n:6,hiz:.35,r:3.6,renk:'basic'});
        lab = S.rozet(x0-110,y0-30,'O₂',{dolgu:'basic-soft',renk:'basic'}) + S.t(x0-70,y0+100,['Mascarilla facial,','también durante el traslado'],{a:'end',c:'b k'});
      }
      return G(x0,y0,1,loc)+lab;
    }}))
  });

  /* ---------- 6) Komplikasyon zamanı ---------- */
  VIZ.kl02d_zaman = el => {
    const satirlar = [['Dientes · partes blandas',[0]],['Colocación errónea',[0,1]],['Perforación del balón',[0]],['Laringoespasmo',[0,2]],['Desplazamiento del tubo',[1]],['Úlcera de la mucosa',[1]],['Obstrucción del tubo',[1]],['Edema · estenosis',[2]],['Disfonía',[2]],['Aspiración',[2]]];
    const evre = ['Intubación','Tubo colocado','Tubo retirado'], oran = [[0,.26],[.26,.74],[.74,1]];
    return SEKIL.sahne(el,{vb:[600,330],vbDar:[360,440],baslik:'Complicaciones según la fase de intubación',
      secenek:sec('e','Periodo',[['0','Intubación'],['1','Tubo colocado'],['2','Tubo retirado']]),
      ciz:(S,t,p)=>{
        const dar = S.dar, Ll = dar?0:150, x0 = Ll+10, W = S.w-x0-10, rh = dar?32:23, y0 = 64, e = +p.e;
        let s = '';
        evre.forEach((ad,i)=>{
          const a = x0+oran[i][0]*W, b = x0+oran[i][1]*W;
          s += `<rect x="${S.f(a)}" y="${y0-8}" width="${S.f(b-a)}" height="${S.f(rh*satirlar.length+10)}" style="fill:${S.renk(i===e?'accent-soft':'paper')};stroke:${S.renk(i===e?'accent':'line')};stroke-width:${i===e?1.8:1};opacity:${i===e?.7:.5}"/>`;
          s += S.t((a+b)/2,24,ad,{a:'middle',c:'b',renk:i===e?'accent':'muted'});
        });
        /* üst şerit: bleyd, tüp, çıkarma */
        const ta = x0+oran[1][0]*W, tb = x0+oran[1][1]*W;
        s += `<rect x="${S.f(ta)}" y="34" width="${S.f(tb-ta)}" height="14" rx="7" style="fill:${S.renk('clin-soft')};stroke:${S.renk('clin')};stroke-width:1.6"/>`
          + `<ellipse cx="${S.f(tb-26)}" cy="41" rx="6" ry="9" style="fill:${S.renk('accent-soft')};stroke:${S.renk('accent')};stroke-width:1.4"/>`
          + S.cizgi([[ta-2,44],[ta-22,38],[ta-34,28]],{renk:'ink',w:3}) + S.ok([[tb+4,41],[tb+24,41]],{renk:'muted',w:2});
        satirlar.forEach(([ad,ev],i)=>{
          const y = y0+i*rh, act = ev.includes(e);
          s += dar ? S.t(x0+4,y+12,ad,{c:'b k',renk:act?'ink':'muted'}) : S.t(8,y+rh/2+4,ad,{c:'b k',renk:act?'ink':'muted'});
          ev.forEach(k=>{
            const a = x0+oran[k][0]*W+6, b = x0+oran[k][1]*W-6, yy = dar?y+16:y+rh/2-6;
            s += `<rect x="${S.f(a)}" y="${S.f(yy)}" width="${S.f(b-a)}" height="${dar?10:12}" rx="5" style="fill:${S.renk(k===e?'crit':'muted')};opacity:${k===e?.9:.3}"/>`;
          });
        });
        return s;
      },
      metin:p=>T('zaman',+p.e)
    });
  };

  /* ---------- 7) Kaf basıncı ve mukoza kan akımı ---------- */
  VIZ.kl02d_perfuzyon = el => SEKIL.sahne(el,{vb:[600,330],vbDar:[360,470],hareket:true,sure:6,baslik:'Presión del balón y flujo sanguíneo de la mucosa',
    secenek:sec('h','Circulación',[['n','Normotenso'],['h','Hipotensión']]),
    param:[{id:'k',ad:'Presión del balón',min:0,max:45,adim:1,deger:20,birim:'mmHg'}],
    ciz:(S,t,p)=>{
      const dar = S.dar, cx = dar?S.w/2:160, cy = dar?132:160, k = dar?.74:1, pr = p.k, hip = p.h==='h';
      const akim = hip ? (pr>=20?0:1) : pr<20 ? 1 : pr<30 ? .25 : 0.05;
      const rc = pr<20 ? lerp(34,70,pr/20) : lerp(70,76,Math.min(1,(pr-20)/25));
      const kiri = akim<.1;
      let s = '';
      /* kıkırdak halka (C): arkada membran */
      s += `<path d="M${-62} ${88} A108 108 0 1 1 ${62} ${88}" style="fill:none;stroke:${S.renk('line')};stroke-width:16;stroke-linecap:round"/>`;
      s += `<path d="M-62 88Q0 112 62 88" style="fill:none;stroke:${S.renk('muted')};stroke-width:4"/>`;
      /* mukoza */
      s += `<circle r="${rc>70?rc+4:80}" style="fill:${S.renk('paper')};stroke:${S.renk(kiri?'ink':'crit')};stroke-width:10;opacity:${kiri?.85:Math.max(.25,akim)}"/>`;
      s += `<circle r="${S.f(rc)}" style="fill:${S.renk('accent-soft')};stroke:${S.renk('accent')};stroke-width:2;opacity:.95"/>`;
      s += `<circle r="24" style="fill:${S.renk('clin-soft')};stroke:${S.renk('clin')};stroke-width:2.4"/><circle r="15" style="fill:${S.renk('paper')};stroke:${S.renk('muted')};stroke-width:1.2"/>`;
      /* kapiller akış */
      const n = Math.round(akim*8), halka = [...Array(25)].map((_,i)=>{ const a=i/24*Math.PI*2; return [Math.cos(a)*84,Math.sin(a)*84]; });
      if (n>0) s += S.akis(halka,t,{n,hiz:.18,r:3.6,renk:'crit'});
      s = G(cx,cy,k,s);
      /* sağ taraf: basınç cetveli */
      const rx = dar?24:330, rw = dar?S.w-48:240, ry = dar?310:150, sx = v => rx+v/45*rw;
      s += `<rect x="${rx}" y="${ry}" width="${S.f(sx(20)-rx)}" height="20" style="fill:${S.renk('ok-soft')};stroke:${S.renk('ok')}"/>`
        + `<rect x="${S.f(sx(20))}" y="${ry}" width="${S.f(sx(30)-sx(20))}" height="20" style="fill:${S.renk('warn-soft')};stroke:${S.renk('warn')}"/>`
        + `<rect x="${S.f(sx(30))}" y="${ry}" width="${S.f(sx(45)-sx(30))}" height="20" style="fill:${S.renk('crit-soft')};stroke:${S.renk('crit')}"/>`;
      s += S.cizgi([[sx(pr),ry-10],[sx(pr)-7,ry-22],[sx(pr)+7,ry-22],[sx(pr),ry-10]],{renk:'ink',w:1.6,dolgu:'ink'});
      s += S.t(sx(0),ry+40,'0',{a:'middle',c:'k m'}) + S.t(sx(20),ry+40,'20',{a:'middle',c:'b k'}) + S.t(sx(30),ry+40,'30',{a:'middle',c:'b k',renk:'crit'}) + S.t(sx(45),ry+40,'45 mmHg',{a:'end',c:'k m'});
      s += S.t(rx,ry-34,'Presión del balón',{c:'b k'});
      /* mukozal akım çubuğu */
      const fy = ry+(dar?62:80);
      s += S.t(rx,fy,'Flujo de la mucosa',{c:'b k'}) + tara(S,rx,fy+8,rw,16,6,'paper','line') + `<rect x="${rx}" y="${fy+8}" width="${S.f(Math.max(2,rw*akim))}" height="16" rx="6" style="fill:${S.renk(akim>.5?'ok':akim>.1?'warn':'crit')}"/>`;
      const durum = hip && pr>=20 ? 'el flujo puede cesar' : pr<20 ? 'por debajo del umbral de sellado' : pr<30 ? 'el flujo cae un 75%' : 'se supera la presión capilar';
      s += S.rozet(rx+rw/2,fy+54,durum,{dolgu:akim>.5?'ok-soft':akim>.1?'warn-soft':'crit-soft',renk:akim>.5?'ok':akim>.1?'warn':'crit'});
      return s;
    },
    metin:p=>p.h==='h'?T('perfuzyon',2):p.k<20?'El libro indica, como presión mínima del balón para lograr el sellado en la ventilación con presión positiva de rutina, generalmente al menos 20 mmHg; para valores inferiores no da cifras. [[K7 s. 623]]':p.k<30?T('perfuzyon',0):T('perfuzyon',1)
  });

  /* ---------- 8) Laringospazm ---------- */
  VIZ.kl02d_spazm = el => SEKIL.adim(el,{vb:[580,310],vbDar:[360,440],hareket:true,oto:false,baslik:'Laringoespasmo: la glotis se cierra y se abre',
    adimlar:[0,1,2].map(i=>({ad:KL02D_SEMALAR.spazm[i][0],metin:T('spazm',i),ciz:(S,t)=>{
      const dar = S.dar, cx = dar?180:150, cy = dar?118:150, R = dar?104:116;
      const th = i===0 ? lerp(30,0,ez(t/2)) : i===1 ? 0 : lerp(0,30,ez((t-.8)/1.6));
      const a = th*Math.PI/180, A = [cx,cy-62], Lc = 112, wd = 16;
      const B = sg => [A[0]+sg*Lc*Math.sin(a), A[1]+Lc*Math.cos(a)], N = sg => [-sg*Math.cos(a)*wd, -Math.sin(a)*wd];
      const cord = sg => { const b = B(sg), n = N(sg); return `M${S.f(A[0])} ${S.f(A[1])}L${S.f(b[0])} ${S.f(b[1])}L${S.f(b[0]+n[0])} ${S.f(b[1]+n[1])}L${S.f(A[0]+n[0]*.5)} ${S.f(A[1]+n[1]*.5)}Z`; };
      let s = `<circle cx="${cx}" cy="${cy}" r="${R}" style="fill:${S.renk('crit-soft')};stroke:${S.renk('muted')};stroke-width:2"/>`;
      s += P(S,`M${cx-72} ${cy-76}Q${cx} ${cy-124} ${cx+72} ${cy-76}Q${cx} ${cy-98} ${cx-72} ${cy-76}Z`,'line','muted',1.4);
      s += P(S,`M${S.f(A[0])} ${S.f(A[1])}L${S.f(B(-1)[0])} ${S.f(B(-1)[1])}L${S.f(B(1)[0])} ${S.f(B(1)[1])}Z`,'ink','ink',1,' opacity=".82"');
      s += P(S,cord(-1),'paper','muted',2) + P(S,cord(1),'paper','muted',2);
      [-1,1].forEach(sg=>{ const b=B(sg); s += `<circle cx="${S.f(b[0]+N(sg)[0]*.5)}" cy="${S.f(b[1])}" r="12" style="fill:${S.renk('line')};stroke:${S.renk('muted')};stroke-width:1.4"/>`; });
      const ix = dar?24:310, iy = dar?270:44;
      if (i===0) {
        s += [0,1,2,3].map(k=>`<circle cx="${cx-30+k*20}" cy="${cy+20+(k%2)*12}" r="3.4" style="fill:${S.renk('warn')};opacity:${.45+.3*Math.sin(t*3+k)}"/>`).join('');
        s += S.t(ix,iy+14,'Estimulación sensitiva',{c:'b k'}) + S.t(ix,iy+36,'del nervio laríngeo superior',{c:'b k'}) + S.ok([[ix+10,iy+54],[ix+10,iy+96]],{renk:'crit',w:2.6}) + S.t(ix+24,iy+120,'Contracción fuerte e',{c:'k'}) + S.t(ix+24,iy+140,'involuntaria de los músculos',{c:'k'});
      } else if (i===1) {
        s += S.rozet(ix+(dar?96:100),iy+24,'O₂ al 100% · presión positiva suave',{dolgu:'basic-soft',renk:'basic',w:dar?310:288});
        s += S.rozet(ix+(dar?96:100),iy+64,'Lidocaína 1–1,5 mg/kg IV',{dolgu:'clin-soft',renk:'clin',w:dar?310:288});
        s += S.ok([[ix+30,iy+150],[ix+30,iy+110]],{renk:'crit',w:3,cift:false}) + S.t(ix+48,iy+120,'Contra una glotis cerrada',{c:'k',renk:'crit'}) + S.t(ix+48,iy+140,'inspiración intensa',{c:'k',renk:'crit'}) + S.t(ix+48,iy+160,'→ edema pulmonar por presión negativa',{c:'k',renk:'crit'});
      } else {
        s += S.rozet(ix+(dar?96:100),iy+30,'Succinilcolina 0,25–0,5 mg/kg',{dolgu:'clin-soft',renk:'clin',w:dar?310:288});
        s += S.ok([[ix+60,iy+60],[ix+60,iy+110]],{renk:'ok',w:3}) + S.t(ix+76,iy+92,'Músculos laríngeos',{c:'b k'}) + S.t(ix+76,iy+114,'se relajan',{c:'b k'}) + S.t(ix+76,iy+142,'→ ventilación controlada',{c:'k'});
      }
      return s;
    }}))
  });

  /* ---------- 9) Apse vakası ---------- */
  VIZ.kl02d_vaka = el => SEKIL.sahne(el,{vb:[600,310],vbDar:[360,470],hareket:true,sure:3,baslik:'Absceso submandibular derecho: hallazgos',
    secenek:sec('v','Hallazgo',[['0','Trismo'],['1','Riesgo de aspirar pus'],['2','Tumefacción del cuello']]),
    ciz:(S,t,p)=>{
      const v = +p.v, dar = S.dar, fx = dar?S.w/2:150, fy = dar?126:146, cx2 = dar?S.w/2:440, cy2 = dar?352:150, k = dar?.84:1;
      const op = i => v===i ? 1 : .3;
      let s = '';
      /* yüz */
      let y = `<ellipse cx="0" cy="0" rx="78" ry="104" style="fill:${S.renk('basic-soft')};stroke:${S.renk('muted')};stroke-width:2"/>`
        + `<circle cx="-28" cy="-34" r="4" style="fill:${S.renk('ink')}"/><circle cx="28" cy="-34" r="4" style="fill:${S.renk('ink')}"/>`
        + S.cizgi([[0,-30],[-6,0],[6,0]],{renk:'muted',w:1.6});
      const gap = 6;
      y += `<g opacity="${op(0)}"><rect x="-26" y="${40-gap/2-8}" width="52" height="${gap+16}" rx="8" style="fill:${S.renk('ink')};opacity:.85"/>`
        + `<rect x="-24" y="${40-gap/2-8}" width="48" height="6" rx="2" style="fill:${S.renk('paper')}"/><rect x="-24" y="${40+gap/2+2}" width="48" height="6" rx="2" style="fill:${S.renk('paper')}"/>`
        + S.cizgi([[34,40-gap/2-8],[34,40+gap/2+8]],{renk:'accent',w:2,cift:true}) + S.t(36,46,'Estrecha',{c:'b k',renk:'accent'}) + `</g>`;
      y += `<g opacity="${op(1)}">` + [0,1,2].map(i=>`<path d="M-22 ${54+((t*30+i*14)%34)}q-5 8 0 12q5 -4 0 -12z" style="fill:${S.renk('warn')}"/>`).join('') + `</g>`;
      y += `<g opacity="${op(2)}"><ellipse cx="-54" cy="66" rx="36" ry="30" style="fill:${S.renk('crit-soft')};stroke:${S.renk('crit')};stroke-width:2"/></g>`;
      y += S.t(-70,-116,'Derecho',{a:'middle',c:'b k',renk:'muted'}) + S.t(70,-116,'Izquierdo',{a:'middle',c:'b k',renk:'muted'});
      s += G(fx,fy,k,y);
      /* BT kesiti */
      let b = `<ellipse rx="112" ry="84" style="fill:${S.renk('ink')};opacity:.14;stroke:${S.renk('muted')};stroke-width:2"/>`
        + P(S,'M-70 -68Q0 -92 70 -68','none','warn',7) + P(S,'M-22 62h44v20h-44z','warn-soft','warn',1.4);
      b += `<g opacity="${op(2)}"><ellipse cx="-50" cy="6" rx="40" ry="30" style="fill:${S.renk('paper')};stroke:${S.renk('crit')};stroke-width:2.4;opacity:.9"/>`
        + S.cizgi([[0,-30],[0,46]],{renk:'muted',w:1.2,kesik:true}) + `<circle cx="30" cy="6" r="13" style="fill:${S.renk('ink')};stroke:${S.renk('basic')};stroke-width:2.4"/>`
        + S.ok([[6,6],[22,6]],{renk:'accent',w:2.6}) + `</g>`;
      b += `<g opacity="${op(1)}">${v===1?S.t(0,-10,'',{}):''}</g>`;
      s += G(cx2,cy2,k*(dar?.9:1),b);
      s += S.t(cx2,dar?cy2+100*k:cy2+112,v===2?['TC: vía aérea desviada a la izq.'] : 'Corte de TC',{a:'middle',c:'b k',renk:v===2?'accent':'muted'});
      if (v===1) s += S.ok([[fx-22,fy+104*k],[fx-22,fy+104*k+20]],{renk:'warn',w:2.6});
      return s;
    },
    metin:p=>T('vaka',+p.v)
  });

  /* ---------- 10) Uyanık entübasyon blokları ---------- */
  VIZ.kl02d_blok = el => SEKIL.sahne(el,{vb:[600,370],vbDar:[360,370],hareket:true,sure:3,baslik:'Lugar del bloqueo según el territorio sensitivo',
    secenek:sec('b','Diana',[['0','Orofaringe'],['1','Laríngeo superior'],['2','Tráquea']]),
    ciz:(S,t,p)=>{
      const b = +p.b, x0 = S.dar?150:262, y0 = 56, u = (t%3)/3;
      const noktalar = [[96,40],[90,81],[100,111]], ig = noktalar[b], bas = [[-30,-4],[24,78],[28,98]][b];
      const bol = [
        'M102 34L150 34L150 74L108 74Z', 'M104 64L150 64L150 90L126 100L102 100Z', 'M102 100L126 100L126 262L102 262Z'
      ][b];
      let loc = sag(S);
      loc += `<path d="${bol}" style="fill:${S.renk('ok')};opacity:.42"/>`;
      if (b===0) loc += `<ellipse cx="96" cy="52" rx="14" ry="22" style="fill:${S.renk('ok')};opacity:.35"/>`;
      /* iğne ve enjektör */
      const ang = Math.atan2(ig[1]-bas[1],ig[0]-bas[0])*180/Math.PI;
      const len = Math.hypot(ig[0]-bas[0],ig[1]-bas[1]);
      loc += `<g transform="translate(${bas[0]} ${bas[1]}) rotate(${S.f(ang)})"><line x1="0" y1="0" x2="${S.f(len)}" y2="0" style="stroke:${S.renk('ink')};stroke-width:2"/>`
        + `<rect x="-44" y="-6" width="44" height="12" rx="3" style="fill:${S.renk('paper')};stroke:${S.renk('ink')};stroke-width:1.4"/></g>`;
      loc += `<circle cx="${ig[0]}" cy="${ig[1]}" r="${S.f(4+u*16)}" style="fill:none;stroke:${S.renk('crit')};stroke-width:2;opacity:${S.f(1-u)}"/><circle cx="${ig[0]}" cy="${ig[1]}" r="3.6" style="fill:${S.renk('crit')}"/>`;
      if (b===1) loc += `<circle cx="86" cy="67" r="3.4" style="fill:${S.renk('warn')}"/>` + S.cizgi([[78,67],[78,80]],{renk:'ink',w:1.4,cift:true});
      if (b===2) loc += [0,1].map(k=>`<circle cx="${107+k*6}" cy="${112+k*4}" r="2" style="fill:${S.renk('accent')}"/>`).join('');
      const ad = [['Base del arco palatogloso','2 mL · en cada lado'],['1 cm por debajo del asta mayor','3 mL de lidocaína al 2% · en cada lado'],['Membrana cricotiroidea','4 mL de lidocaína al 4% · al final de la espiración']][b];
      const lab = S.t(x0+bas[0]-60,y0+bas[1]+(b===0?-18:-26),ad[0],{a:'end',c:'b k',renk:'ink'}) + S.t(x0+bas[0]-60,y0+bas[1]+(b===0?4:-4),ad[1],{a:'end',c:'k',renk:'crit'});
      return G(x0,y0,1,loc)+ lab;
    },
    metin:p=>T('blok',+p.b)
  });

  /* ---------- 11) Kurtarma algoritması ---------- */
  VIZ.kl02d_kurtarma = el => SEKIL.adim(el,{vb:[600,340],vbDar:[360,440],oto:false,baslik:'Flujo de decisiones tras un intento fallido',
    adimlar:[0,1,2].map(i=>({ad:KL02D_SEMALAR.kurtarma[i][0],metin:T('kurtarma',i),ciz:S=>{
      const dar = S.dar, cx = S.w/2, bw = dar?280:300, vurgu = (act)=>act?['accent','accent-soft']:['line','paper'];
      const kutu = (x,y,w,h,yazi,act)=>{ const [c,d]=vurgu(act); return S.kutu(x-w/2,y,w,h,{yazi,renk:c,dolgu:d,yc:'b k'}); };
      const elmas = (x,y,w,h,yazi,act)=>{ const [c,d]=vurgu(act); return P(S,`M${x} ${y}L${x+w/2} ${y+h/2}L${x} ${y+h}L${x-w/2} ${y+h/2}Z`,d,c,act?2.6:1.6)+S.t(x,y+h/2-(yazi.length-1)*8+5,yazi,{a:'middle',c:'b k',lh:17}); };
      const ok = (pts,act)=>S.ok(pts,{renk:act?'accent':'muted',w:act?3:1.6});
      let s = kutu(cx,8,bw,48,['Con VL + introductor','intubación fallida'],i===0);
      s += ok([[cx,56],[cx,78]],i===0) + kutu(cx,78,bw,48,['Mascarilla laríngea','para intubación'],i===0);
      s += ok([[cx,126],[cx,150]],i>=1);
      const dy = 150, dh = dar?84:92;
      s += elmas(cx,dy,dar?200:230,dh,['¿Ventilación con','ML','adecuada?'],i>=1);
      const by = dy+dh+(dar?42:34), lx = dar?cx-84:cx-150, rx = dar?cx+84:cx+150, bw2 = dar?164:230, bh = dar?76:64;
      s += ok([[cx-(dar?100:115),dy+dh/2],[lx,dy+dh/2],[lx,by]],i===1) + ok([[cx+(dar?100:115),dy+dh/2],[rx,dy+dh/2],[rx,by]],i===2);
      s += S.t(lx+8,dy+dh/2-8,'Sí',{c:'b k',renk:i===1?'accent':'muted'}) + S.t(rx-8,dy+dh/2-8,'No',{a:'end',c:'b k',renk:i===2?'accent':'muted'});
      s += kutu(lx,by,bw2,bh,dar?['FBC con TET,','pasarlo por la ML,','ver la carina']:['El FBC con el TET se pasa','por la ML y se ve la carina'],i===1);
      s += kutu(rx,by,bw2,bh,dar?['Imposible intubar y','sin oxigenación:','acceso frontal del cuello']:['Imposible intubar y oxigenar:','acceso frontal del cuello'],i===2);
      return s;
    }}))
  });

  /* ---------- 12) Baş pozisyonu ve tüp ucu ---------- */
  VIZ.kl02d_hareket = el => SEKIL.sahne(el,{vb:[560,310],vbDar:[340,370],hareket:true,sure:3,baslik:'Posición de la cabeza y movimiento relativo de la punta del tubo',
    secenek:sec('yon','Posición de la cabeza',[['fleksiyon','Flexión'],['ekstansiyon','Extensión'],['rotasyon','Rotación lateral']]),
    ciz:(S,t,p)=>{
      const dar = S.dar, hx = dar?90:130, hy = dar?100:120, tx = dar?240:380, u = ez(t/1.2), y0 = 30;
      const son = ({fleksiyon:164,ekstansiyon:110,rotasyon:116})[p.yon], tip = lerp(136,son,u);
      let s = '';
      /* kafa simgesi */
      if (p.yon==='rotasyon') {
        s += `<circle cx="${hx}" cy="${hy}" r="40" style="fill:${S.renk('basic-soft')};stroke:${S.renk('muted')};stroke-width:2"/>` + P(S,`M${hx+36} ${hy-10}L${hx+58} ${hy+4}L${hx+34} ${hy+12}Z`,'basic-soft','muted',2)
          + `<path d="M${hx-30} ${hy-58}A58 58 0 0 1 ${hx+34} ${hy-52}" style="fill:none;stroke:${S.renk('accent')};stroke-width:3"/>` + S.ok([[hx+22,hy-56],[hx+36,hy-50]],{renk:'accent',w:3}) + S.t(hx,hy+80,'vista superior',{a:'middle',c:'k m'});
      } else {
        const r = ({fleksiyon:-30,ekstansiyon:28})[p.yon]*u;
        s += `<rect x="${hx-14}" y="${hy+24}" width="28" height="62" rx="8" style="fill:${S.renk('basic-soft')};stroke:${S.renk('muted')};stroke-width:2"/>`
          + `<g transform="rotate(${S.f(r)} ${hx} ${hy+50})"><circle cx="${hx}" cy="${hy}" r="40" style="fill:${S.renk('basic-soft')};stroke:${S.renk('muted')};stroke-width:2"/>` + P(S,`M${hx-36} ${hy-6}L${hx-58} ${hy+8}L${hx-34} ${hy+16}Z`,'basic-soft','muted',2) + `<circle cx="${hx-12}" cy="${hy-10}" r="3.4" style="fill:${S.renk('ink')}"/></g>`
          + `<path d="M${hx-62} ${hy+8}A66 66 0 0 ${p.yon==='fleksiyon'?0:1} ${hx-62+(p.yon==='fleksiyon'?10:-4)} ${hy+(p.yon==='fleksiyon'?56:-34)}" style="fill:none;stroke:${S.renk('accent')};stroke-width:3;display:none"/>`;
      }
      /* trakea */
      s += boru(S,[[tx,y0],[tx,222]],34,'muted','paper') + boru(S,[[tx,220],[tx-34,276]],22,'muted','paper') + boru(S,[[tx,220],[tx+40,266]],18,'muted','paper');
      [...Array(7)].forEach((_,i)=>{ s+=S.cizgi([[tx-17,y0+16+i*24],[tx+17,y0+16+i*24]],{renk:'muted',w:1.4,soluk:true}); });
      s += S.cizgi([[tx-9,221],[tx,230],[tx+9,221]],{renk:'crit',w:2.4}) + S.cizgi([[tx,234],[tx,290]],{renk:'crit',w:1,kesik:true}) + S.t(tx,304,'Carina',{a:'middle',c:'b k',renk:'crit'});
      /* tüp */
      s += S.cizgi([[tx-22,136],[tx+22,136]],{renk:'muted',w:1.6,kesik:true}) + S.t(tx+28,140,'neutra',{c:'k m'});
      s += boru(S,[[tx,0],[tx,tip]],9,'clin','clin-soft') + `<ellipse cx="${tx}" cy="${S.f(tip-26)}" rx="16" ry="12" style="fill:${S.renk('accent-soft')};stroke:${S.renk('accent')};stroke-width:1.6"/>`;
      const yon = son>136 ? 1 : -1;
      s += S.ok([[tx-46,136],[tx-46,S.f(tip)]],{renk:'accent',w:3}) + S.t(tx-54,Math.min(136,tip)-8,son>136?'hacia la carina':'lejos de la carina',{a:'end',c:'b k',renk:'accent'});
      return s;
    },
    metin:p=>p.yon==='fleksiyon'
      ? 'La flexión del cuello suele hacer avanzar la punta del tubo hacia la carina. [[K7 s. 624]]'
      : 'La extensión y la rotación lateral suelen alejar el tubo de la carina. [[K7 s. 624]]'
  });

  VIZ.kl02d_tel_res = el=>SEKIL.cizim(el,KL02D_RESIMLER.tel_res);
  VIZ.kl02d_blok_res = el=>SEKIL.cizim(el,KL02D_RESIMLER.blok_res);
  VIZ.kl02d_boyun = el=>SEKIL.cizim(el,KL02D_RESIMLER.boyun);
  VIZ.kl02d_stabilizasyon = el=>SEKIL.cizim(el,KL02D_RESIMLER.stabilizasyon);
  VIZ.kl02d_maske = el=>SEKIL.cizim(el,KL02D_RESIMLER.maske);
})();
