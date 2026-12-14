(() => {
  'use strict';
  const fmt = (n, digits = 2) => (Math.abs(n) < 0.5 * 10 ** -digits ? 0 : n)
    .toLocaleString('es-ES', {maximumFractionDigits: digits});
  const param = (id, ad, min, max, adim, deger) => ({id, ad, min, max, adim, deger});
  const axis = (ad, min, max, adimlar) => ({ad, min, max, adimlar});
  const plot = (el, config) => SEKIL.grafik(el, {vb:[600,295], vbDar:[340,245], ...config});
  const scene = (el, config) => SEKIL.sahne(el, {vb:[600,285], vbDar:[340,245], ...config});
  const line = (S, points, renk, w = 2, kesik = false) => S.cizgi(points, {renk, w, kesik});
  const dot = (S, x, y, renk, r = 5) => S.daire(x,y,r,{dolgu:renk, renk:'paper', w:1.7});
  const label = (S,x,y,text,renk = 'ink',a = 'middle') => S.t(x,y,text,{renk,a,c:'k'});
  const samples = (a,b,n,point) => Array.from({length:n+1}, (_,i) => point(a+(b-a)*i/n));
  const tau = 2*Math.PI;
  const arc = (cx,cy,r,a,b) => samples(a,b,48,v => [cx+r*Math.cos(v),cy-r*Math.sin(v)]);
  const shape = (S,d,fill,stroke = 'none') => '<path d="'+d+'" fill="'+S.renk(fill)+'" stroke="'+S.renk(stroke)+'" stroke-width="2" stroke-linejoin="round"/>';
  const area = (S,points,renk) => S.cizgi(points,{renk:'none',dolgu:renk});

  VIZ.fk27_kesir = el => scene(el,{
    baslik:'Aproximación a los decimales de un tercio',
    param:[param('k','Cifras decimales',1,3,1,3)],
    ciz:(S,t,p)=>{
      const l=30, r=S.w-30, width=r-l;
      const digit=(power,value)=>value.toLocaleString('es-ES',{minimumFractionDigits:power,maximumFractionDigits:power});
      let out='';
      for(let level=0;level<p.k;level++){
        const y=35+level*(S.h-65)/3, scale=10**level;
        const lower=Math.floor(scale/3)/scale;
        const a=l+width*0.3, b=l+width*0.4;
        if(level+1<p.k){
          const next=y+(S.h-65)/3;
          out+=area(S,[ [a,y+12],[b,y+12],[r,next-9],[l,next-9] ],'basic-soft');
        }
        out+=line(S,[ [l,y],[r,y] ],'muted',2)+line(S,[ [a,y],[b,y] ],'basic',7);
        for(let i=0;i<=10;i++){
          const x=l+width*i/10;
          out+=line(S,[ [x,y-6],[x,y+6] ],'ink',1);
        }
        out+=label(S,l,y+24,digit(level,lower),'ink','start')+
          label(S,r,y+24,digit(level,lower+1/scale),'ink','end')+dot(S,l+width/3,y,'accent');
      }
      return out;
    },
    metin:p=>'Un tercio queda dentro del intervalo resaltado. '+['0,3','0,33','0,333'][p.k-1]+
      ' muestra el desarrollo decimal hasta la posición '+p.k+'. La siguiente cifra también es 3. [[K6 s. 428]]'
  });

  const hydrogen = ph => 10**(9-ph);
  const phTable = [ [7,100],[7.1,80],[7.4,40],[7.7,20],[8,10] ];
  VIZ.fk27_ph = el => plot(el,{
    baslik:'pH y concentración de iones hidrógeno', x:axis('pH',7,8,[7,7.1,7.4,7.7,8]),
    y:axis('[H⁺] (nmol/L)',0,100,[0,20,40,60,80,100]),
    param:[param('i','Punto de la tabla',1,5,1,2)],
    egriler:[{f:hydrogen,renk:'basic'}],
    ek:(S,p,X,Y)=>{
      const [ph,h]=phTable[p.i-1], ref=40;
      const points=phTable.map(([v,c])=>dot(S,X(v),Y(c),'basic',4)).join('');
      const guide=(v,c,color)=>line(S,[ [X(7),Y(c)],[X(v),Y(c)],[X(v),Y(0)] ],color,1.7,true);
      return guide(7.4,ref,'clin')+guide(ph,h,'accent')+points+
        dot(S,X(7.4),Y(ref),'clin',6)+dot(S,X(ph),Y(h),'accent',6)+
        label(S,X(7.98),Y(91),'pH '+fmt(ph)+'  ·  '+fmt(h)+' nmol/L','ink','end');
    },
    okuma:p=>{const [ph,h]=phTable[p.i-1];return 'En la tabla, el pH '+fmt(ph)+' corresponde a '+h+' nmol/L y el pH 7,4 a 40 nmol/L. El cociente es '+fmt(h/40)+'. La curva muestra los valores calculados y los puntos, los redondeados. [[K6 s. 430]]';}
  });


  const polynomial = (x,p) => p.tip==='kare'?x*x:x;
  VIZ.fk27_egim = el => plot(el,{
    baslik:'De la secante por dos puntos a la tangente en un punto', x:axis('x',0,2,[0,1,2]),y:axis('y',0,4,[0,1,2,3,4]),
    secenek:{id:'tip',liste:[{d:'kare',ad:'y = x²'},{d:'dogru',ad:'y = x'}]},
    param:[param('dx','Δx entre puntos',0,1,0.05,0.75)],
    egriler:[{f:polynomial,renk:'basic'}],
    ek:(S,p,X,Y)=>{
      const x=1+p.dx, y=polynomial(x,p), m=p.tip==='kare'?2:1;
      const a=[X(1),Y(1)], b=[X(x),Y(y)], corner=[X(x),Y(1)];
      return area(S,[a,corner,b],'basic-soft')+line(S,[a,corner,b],'muted',1.5,true)+
        line(S,[ [X(0.5),Y(1-0.5*m)],[X(2),Y(1+m)] ],'clin',2,true)+
        line(S,[a,b],'accent',3)+dot(S,...a,'clin')+dot(S,...b,'accent')+
        label(S,X(0.08),Y(3.65),'Δx = '+fmt(p.dx),'ink','start');
    },
    okuma:p=>{const m=p.tip==='kare'?2:1;return (p.dx?'Pendiente de la secante: '+fmt(m+(p.tip==='kare'?p.dx:0))+'. ':'Los dos puntos coinciden. ')+
      'En x = 1 la pendiente de la tangente es '+m+'. La línea discontinua muestra esta tangente. [[K6 s. 431–432]] [[K6 s. 436]]';}
  });

  VIZ.fk27_ucgen = el => scene(el,{
    baslik:'Cuadrados construidos sobre los lados de un triángulo rectángulo',vb:[600,325],vbDar:[360,320],
    param:[param('aci','Ángulo (°)',1,89,1,40)],
    ciz:(S,t,p)=>{
      const a=p.aci*Math.PI/180, c=Math.cos(a), h=Math.sin(a);
      // Üç kenarın dış tarafına kurulan karelerin köşeleri, hipotenüs biriminde.
      const base=[ [0,0],[c,0],[c,c],[0,c] ];
      const rise=[ [c,0],[c,-h],[c+h,-h],[c+h,0] ];
      const hyp=[ [0,0],[c,-h],[c-h,-h-c],[-h,-c] ];
      const scale=Math.min((S.w-64)/(c+2*h),(S.h-38)/(h+2*c));
      const ox=(S.w-scale*c)/2, oy=(S.h+scale*h)/2;
      const xy=([x,y])=>[ox+scale*x,oy+scale*y];
      const square=(poly,col,tag)=>{
        const points=poly.map(xy);
        const center=points.reduce(([x,y],[a,b])=>[x+a/4,y+b/4],[0,0]);
        return S.cizgi([...points,points[0]],{dolgu:col+'-soft',renk:col,w:2})+
          (Math.hypot(points[1][0]-points[0][0],points[1][1]-points[0][1])>32?label(S,center[0],center[1]+5,tag,col):'');
      };
      const size=Math.min(0.09,c/2,h/2);
      return square(base,'clin','a²')+square(rise,'basic','b²')+square(hyp,'accent','1²')+
        line(S,[ [c-size,0],[c-size,-size],[c,-size] ].map(xy),'ink',1.5)+
        line(S,arc(ox,oy,Math.min(scale*c/2,20),0,a),'ink',2);
    },
    metin:p=>{const a=p.aci*Math.PI/180;return 'Con hipotenusa 1, el cateto adyacente es a = cos θ ≈ '+fmt(Math.cos(a),3)+
      ' y el cateto opuesto es b = sin θ ≈ '+fmt(Math.sin(a),3)+'. La suma de las áreas de los dos cuadrados pequeños es igual al área del cuadrado de la hipotenusa. [[K6 s. 433]]';}
  });

  const sine=x=>Math.sin(Math.PI*x), cosine=x=>Math.cos(Math.PI*x);
  VIZ.fk27_dalga = el => plot(el,{
    baslik:'Desfase entre los picos del seno y del coseno',
    vb:[600,350],vbDar:[350,325], x:axis('Ángulo / π (radianes)',0,2,[0,0.5,1,1.5,2]),y:axis('Amplitud',-1.12,2.35,[-1,0,1]),
    param:[param('u','Ángulo / π',0,2,0.05,0.5)],
    egriler:[{f:sine,renk:'basic'},{f:cosine,renk:'clin',kesik:true}],
    dikey:p=>[{x:p.u}],yatay:()=>[{y:0}],
    ek:(S,p,X,Y)=>{
      const r=22,cx=X(0.24),cy=Y(1.78),x=cx+r*cosine(p.u),y=cy-r*sine(p.u);
      return S.daire(cx,cy,r,{renk:'muted',dolgu:'paper'})+
        line(S,[ [cx,cy],[x,cy] ],'clin',3)+line(S,[ [x,cy],[x,y] ],'basic',3)+
        line(S,[ [cx,cy],[x,y] ],'ink',1.5)+dot(S,x,y,'accent',4)+
        label(S,X(0.62),cy+5,'θ = '+fmt(p.u)+'π','ink','start')+
        line(S,[ [X(0),Y(1.04)],[X(0),Y(1.19)],[X(0.5),Y(1.19)],[X(0.5),Y(1.04)] ],'ink',1.5)+
        label(S,X(0.53),Y(1.19)+3,'π/2','ink','start');
    },
    noktalar:p=>[{x:p.u,y:sine(p.u),renk:'basic'},{x:p.u,y:cosine(p.u),renk:'clin'}],
    okuma:p=>'Para θ = '+fmt(p.u)+'π radianes, el seno (línea continua) vale '+fmt(sine(p.u))+' y el coseno (línea de trazos), '+
      fmt(cosine(p.u))+'. El coseno alcanza el pico π/2 radianes antes. [[K6 s. 434–435]]'
  });

  VIZ.fk27_integral = el => plot(el,{
    baslik:'Sumas inferior y superior de áreas bajo la misma curva', x:axis('x',0,1,[0,0.5,1]),y:axis('f(x) = x²',0,1,[0,0.5,1]),
    param:[param('n','N.º de franjas',1,32,1,4)],
    secenek:{id:'uc',liste:[{d:'orta',ad:'Punto medio'},{d:'sol',ad:'Ext. izq.'},{d:'sag',ad:'Ext. dcho.'}]},
    ek:(S,p,X,Y)=>{
      let out='';
      for(let i=0;i<p.n;i++){
        const a=i/p.n,b=(i+1)/p.n,v=p.uc==='sol'?a:p.uc==='sag'?b:(a+b)/2;
        out+=S.kutu(X(a),Y(v*v),X(b)-X(a),Y(0)-Y(v*v),{r:0,dolgu:'basic-soft',renk:'basic',w:1});
        // Eğri ile örnek yüksekliği arasındaki iki alanı ayrı tara.
        const fillError=(l,r,color)=>area(S,[ [X(l),Y(v*v)],...samples(l,r,8,x=>[X(x),Y(x*x)]),[X(r),Y(v*v)] ],color);
        if(v>a) out+=fillError(a,v,'clin-soft');
        if(v<b) out+=fillError(v,b,'accent-soft');
        if(p.n<=12) out+=dot(S,X(v),Y(v*v),'basic',3);
      }
      return out+line(S,samples(0,1,90,x=>[X(x),Y(x*x)]),'accent',3);
    },
    okuma:p=>{
      const n=p.n, value=p.uc==='orta'?1/3-1/(12*n*n):1/3+(p.uc==='sol'?-1:1)/(2*n)+1/(6*n*n);
      return 'Las bandas de color entre los rectángulos y la curva muestran la diferencia local de área. El área total de los rectángulos es '+fmt(value,5)+' y el área bajo la curva es ⅓. La diferencia es de aproximadamente '+
        fmt(Math.abs(1/3-value),5)+' unidades cuadradas. [[K6 s. 436–437]]';
    }
  });

  const velocity=t=>Math.min(t,1,3-t);
  const distance=t=>t<=1?t*t/2:t<=2?t-0.5:2-(3-t)**2/2;
  VIZ.fk27_araba = el => scene(el,{
    baslik:'Posición del vehículo durante la aceleración, la velocidad constante y el frenado', hareket:true,sure:12,
    secenek:{id:'kip',liste:[{d:'oynat',ad:'Ver movimiento'},{d:'incele',ad:'Elegir instante'}]},
    param:[param('z','Instante elegido (relativo)',0,3,0.05,1.5)],
    ciz:(S,t,p)=>{
      const z=p.kip==='incele'?p.z:t/4, left=46,right=S.w-25, base=S.h-40, top=86;
      const X=v=>left+(right-left)*v/3,Y=v=>base-(base-top)*v;
      const car=45+(S.w-95)*distance(z)/2;
      const marks=[0,...[1,2].filter(v=>v<z),z].map(v=>[X(v),Y(velocity(v))]);
      let out=line(S,[ [15,55],[S.w-15,55] ],'muted',2)+line(S,[ [15,62],[S.w-15,62] ],'line',2,true);
      out+='<g transform="translate('+car+' 51)">'+shape(S,'M-31 -6 L-28 -18 L-17 -20 L-9 -30 Q-6 -33 8 -31 L20 -20 L30 -16 Q34 -13 32 -6 Z','basic','ink')+
        shape(S,'M-13 -21 L-6 -28 H0 V-21 Z M3 -28 L8 -27 L15 -21 H3 Z','paper')+
        [-19,20].map(x=>S.daire(x,-4,7,{dolgu:'ink',renk:'paper'})+S.daire(x,-4,2,{dolgu:'muted',renk:'muted'})).join('')+'</g>';
      out+=area(S,[ [X(0),base],...marks,[X(z),base] ],'basic-soft')+
        line(S,[ [left,top-4],[left,base],[right,base] ],'muted',1.5)+
        line(S,[0,1,2,3].map(v=>[X(v),Y(velocity(v))]),'basic',3)+
        line(S,[ [X(z),top],[X(z),base] ],'accent',1.5,true)+dot(S,X(z),Y(velocity(z)),'accent');
      [0,1,2,3].forEach(v=>{out+=label(S,X(v),base+18,String(v));});
      return out+label(S,left-6,top+5,'vₘₐₓ','muted','end')+label(S,S.w/2,base+36,'Tiempo relativo');
    },
    metin:p=>p.kip==='incele'?'En el instante elegido, la velocidad equivale al '+fmt(100*velocity(p.z),0)+'% de la velocidad máxima y el área sombreada, al '+
      fmt(50*distance(p.z),1)+'% del recorrido total. [[K6 s. 438]]':'El punto del gráfico indica la velocidad instantánea. A medida que el vehículo acelera, el área crece más deprisa. Durante el frenado el vehículo también avanza. [[K6 s. 438]]'
  });

  const flow=u=>Math.sin(tau*u), volume=u=>(1-Math.cos(tau*u))/2;
  VIZ.fk27_solunum = el => scene(el,{
    baslik:'Flujo y cambio neto de volumen en la misma respiración',vb:[600,365],vbDar:[340,350],
    param:[param('u','Fracción completada del ciclo',0,1,0.01,0.65)],
    ciz:(S,t,p)=>{
      const x0=32,X=u=>x0+u*(S.w-x0-18), F=u=>100-55*flow(u), V=u=>S.h-60-72*volume(u);
      const curve=(a,b,f)=>samples(a,b,80,u=>[X(u),f(u)]);
      const fill=(a,b,color)=>area(S,[ [X(a),100],...curve(a,b,F),[X(b),100] ],color);
      const u=p.u, du=0.065, lo=Math.max(0,u-du), hi=Math.min(1,u+du);
      const tangent=v=>F(u)-55*tau*Math.cos(tau*u)*(v-u);
      const phase=u<=0.5?'Inspiración':'Espiración';
      return label(S,X(1),22,phase,'muted','end')+label(S,x0,22,'Flujo (relativo)','ink','start')+label(S,x0,S.h-151,'Cambio de volumen (relativo)','ink','start')+
        Array.from({length:32},(_,i)=>{
          const a=i/32,b=Math.min((i+1)/32,p.u);
          if(b<=a) return '';
          const col=a<0.5?'basic':'clin';
          return fill(a,b,col+'-soft')+line(S,[ [X(a),100],[X(a),F(a)] ],col,0.75);
        }).join('')+
        line(S,[ [x0,100],[X(1),100] ],'muted',1.5)+line(S,[ [x0,V(0)],[X(1),V(0)] ],'muted',1.5)+
        line(S,curve(0,0.5,F),'basic',3)+line(S,curve(0.5,1,F),'clin',3)+line(S,curve(0,1,V),'accent',3)+
        line(S,[ [X(p.u),37],[X(p.u),V(0)] ],'muted',1.5,true)+
        line(S,[ [X(lo),tangent(lo)],[X(hi),tangent(hi)] ],'ink',2.5)+dot(S,X(p.u),F(p.u),p.u<=0.5?'basic':'clin')+dot(S,X(p.u),V(p.u),'accent')+
        label(S,x0-8,105,'0','muted','end')+label(S,x0-8,V(0)+5,'0','muted','end')+
        [0,0.5,1].map(u=>label(S,X(u),V(0)+21,fmt(u))).join('')+label(S,S.w/2,S.h-10,'Fracción completada del ciclo');
    },
    metin:p=>'El cambio neto de volumen equivale al '+fmt(100*volume(p.u),0)+'% del valor al final de la inspiración. El área de flujo positivo aumenta el volumen y la negativa lo reduce. [[K6 s. 439]]'
  });

  const compound=x=>100*1.1**x, simple=x=>100+10*x;
  VIZ.fk27_faiz = el => plot(el,{
    baslik:'Capital y aportaciones anuales de intereses',x:axis('Año',0,10,[0,2,4,6,8,10]),y:axis('Saldo (£)',100,260,[100,150,200,250]),
    secenek:{id:'gor',liste:[{d:'bakiye',ad:'Saldos'},{d:'katki',ad:'Acumulación del interés compuesto'}]},
    param:[param('yil','Años completados',0,10,1,10)],
    ek:(S,p,X,Y)=>{
      const years=Array.from({length:11},(_,i)=>i);
      const points=(list,f)=>list.map(v=>[X(v),Y(f(v))]);
      const selected=years.slice(0,p.yil+1);
      if(p.gor==='katki'){
        let steps='';
        for(const yr of years.slice(1)){
          const before=compound(yr-1), after=compound(yr);
          const l=X(yr-1), r=X(yr), active=yr<=p.yil;
          steps+=line(S,[ [l,Y(before)],[r,Y(before)] ],active?'basic':'muted',1.5,true)+
            S.kutu(l+(r-l)*0.2,Y(after),(r-l)*0.6,Y(before)-Y(after),
              {r:0,renk:active?'basic':'muted',dolgu:active?'basic-soft':'paper'});
        }
        return steps+dot(S,X(p.yil),Y(compound(p.yil)),'accent');
      }
      let out=area(S,[...points(selected,compound),...points(selected.slice().reverse(),simple)],'basic-soft');
      for(const [f,col] of [ [simple,'clin'],[compound,'basic'] ]){
        out+=line(S,points(years,f),col,2.5,f===simple)+years.map(v=>dot(S,X(v),Y(f(v)),col,3.5)).join('');
      }
      return out+line(S,[ [X(p.yil),Y(simple(p.yil))],[X(p.yil),Y(compound(p.yil))] ],'accent',3)+
        [simple,compound].map(f=>dot(S,X(p.yil),Y(f(p.yil)),'accent')).join('');
    },
    okuma:p=>p.gor==='katki'?(p.yil?'En el año elegido, el saldo de '+fmt(compound(p.yil-1))+' £ aumenta un 10%. La aportación anual es de '+fmt(compound(p.yil)-compound(p.yil-1))+' £.':'El saldo inicial es de 100 £. Aún no se han añadido intereses.')+' [[K6 s. 442]]':'Con interés compuesto se acumulan '+fmt(compound(p.yil))+' £ (línea continua) y con interés simple, '+fmt(simple(p.yil))+
      ' £ (línea discontinua). La diferencia de saldo en el año elegido es de '+fmt(compound(p.yil)-simple(p.yil))+' £. [[K6 s. 442]]'
  });

  const remaining=x=>100*2**(-x);
  VIZ.fk27_azalma = el => scene(el,{
    baslik:'Volumen restante y caudal de salida mientras se vacía la bañera',vb:[580,325],vbDar:[350,335],
    param:[param('t','Semividas transcurridas',0,4,0.05,1)],
    ciz:(S,t,p)=>{
      const f=remaining(p.t)/100, cx=S.w/2, l=cx-90, r=cx+90, floor=106;
      const surface=floor-74*f, drain=r-22;
      const tub='M'+l+' 27 V87 Q'+l+' 109 '+(l+20)+' 109 H'+(r-20)+' Q'+r+' 109 '+r+' 87 V27';
      const water='M'+l+' '+surface+' H'+r+' V109 H'+l+' Z';
      let out='<defs><clipPath id="fk27-kuvet"><path d="'+tub+' Z"/></clipPath></defs>'+
        '<g clip-path="url(#fk27-kuvet)">'+shape(S,water,'basic-soft')+
        line(S,[ [l,surface],[r,surface] ],'basic',2)+'</g>'+
        line(S,[ [drain,109],[drain,133],[r+22,133] ],'muted',10)+
        line(S,[ [drain,109],[drain,133],[r+22,133] ],'paper',7)+
        line(S,[ [drain,109],[drain,133],[r+22,133] ],'basic',1+5*f)+
        shape(S,tub,'none','ink')+
        line(S,[ [l-5,27],[l+4,27] ],'ink',4)+line(S,[ [r-4,27],[r+5,27] ],'ink',4)+
        label(S,cx,20,'Vol. restante (%): '+fmt(f*100,1),'basic');
      const x0=48,x1=S.w-25,y0=S.h-45,top=163;
      const X=v=>x0+(x1-x0)*v/4,Y=v=>y0-(y0-top)*v/100;
      out+=line(S,[ [x0,top],[x0,y0],[x1,y0] ],'muted',1.5)+
        label(S,x0,top-7,'Restante (%)','ink','start')+
        line(S,samples(0,4,80,v=>[X(v),Y(remaining(v))]),'basic',3)+
        line(S,[ [x0,Y(f*100)],[X(p.t),Y(f*100)],[X(p.t),y0] ],'accent',1.5,true);
      for(const i of [0,1,2,3,4]) out+=label(S,X(i),y0+19,String(i));
      for(const y of [0,50,100]) out+=label(S,x0-7,Y(y)+5,String(y),'muted','end');
      return out+dot(S,X(p.t),Y(f*100),'accent')+label(S,S.w/2,S.h-5,'Semividas transcurridas');
    },
    metin:p=>'En el modelo, tras '+fmt(p.t)+' semividas queda el '+fmt(remaining(p.t))+'% del volumen inicial. El caudal de salida disminuye en la misma proporción. En la eliminación de fármacos por cinética de primer orden, la concentración sigue la misma curva. [[K6 s. 443–444]]'
  });

})();
