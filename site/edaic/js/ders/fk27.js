(() => {
  'use strict';
  const fmt = (n, digits = 2) => (Math.abs(n) < 0.5 * 10 ** -digits ? 0 : n)
    .toLocaleString('tr-TR', {maximumFractionDigits: digits});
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
    baslik:'Aynı kesrin daire ve sayı doğrusundaki yeri',
    param:[param('pay','Seçilen üçte birlerin sayısı',1,3,1,1)],
    ciz:(S,t,p)=>{
      const cx=S.w/2, cy=S.dar?78:91, r=S.dar?58:72;
      const base=S.h-45, start=S.w*0.12, unit=(S.w-2*start)/3;
      let out='';
      for(let i=0;i<3;i++){
        const startAngle=Math.PI/2-i*tau/3;
        out+=S.cizgi([ [cx,cy],...arc(cx,cy,r,startAngle,startAngle-tau/3),[cx,cy] ],
          {dolgu:i<p.pay?'basic':'basic-soft',renk:'paper',w:3});
      }
      out+=line(S,[ [start,base],[start+3*unit,base] ],'line',4);
      out+=line(S,[ [start,base],[start+p.pay*unit,base] ],'basic',5);
      ['0','⅓','⅔','1'].forEach((v,i)=>{
        const x=start+unit*i;
        out+=line(S,[ [x,base-7],[x,base+7] ],'ink',1.5)+label(S,x,base+27,v);
      });
      return out+dot(S,start+p.pay*unit,base,'basic',7);
    },
    metin:p=>['Bir dilim bütünün ⅓’üdür. Ondalık karşılığı 0,333… olarak sürer.',
      'İki dilimin toplamı ⅔’tür. Ondalık karşılığı 0,666… olarak sürer.',
      'Üç dilim bir bütünü tamamlar. Sayı doğrusunda 3/3 ile 1 aynı noktadır.'][p.pay-1]+' [[K6 s. 426–428]]'
  });

  const hydrogen = ph => 10**(9-ph);
  const phTable = [ [7,100],[7.1,80],[7.4,40],[7.7,20],[8,10] ];
  VIZ.fk27_ph = el => plot(el,{
    baslik:'pH ve hidrojen iyonu derişimi', x:axis('pH',7,8,[7,7.1,7.4,7.7,8]),
    y:axis('[H⁺] (nmol/L)',0,100,[0,20,40,80,100]),
    param:[param('ph','pH',7,8,0.1,7.1)],
    egriler:[{f:hydrogen,renk:'basic'}],
    ek:(S,p,X,Y)=>{
      const y=Y(hydrogen(p.ph)), x=X(p.ph);
      return line(S,[ [X(7),y],[x,y],[x,Y(0)] ],'accent',1.8,true)+
        phTable.map(([ph,h])=>S.daire(X(ph),Y(h),4,{dolgu:'paper',renk:'basic'})).join('');
    },
    noktalar:p=>[{x:p.ph,y:hydrogen(p.ph)}],
    okuma:p=>'Halkalar tablodaki yuvarlanmış değerlerdir. pH '+fmt(p.ph)+' için eğri yaklaşık '+
      fmt(hydrogen(p.ph))+' nmol/L verir. Bu, pH 7,4’teki derişimin '+fmt(hydrogen(p.ph)/hydrogen(7.4))+' katıdır. [[K6 s. 430]]'
  });

  const polynomial = (x,p) => p.tip==='kare'?x*x:x;
  VIZ.fk27_egim = el => plot(el,{
    baslik:'Teğet boyunca yatay ve düşey değişim', x:axis('x',0,2,[0,1,2]),y:axis('y',0,4,[0,1,2,3,4]),
    secenek:{id:'tip',liste:[{d:'kare',ad:'y = x²'},{d:'dogru',ad:'y = x'}]},
    param:[param('x','Teğet noktası x',0,2,0.1,1)],
    egriler:[{f:polynomial,renk:'basic'}],
    ek:(S,p,X,Y)=>{
      const m=p.tip==='kare'?2*p.x:1, y=polynomial(p.x,p);
      const lo=Math.max(0,p.x-0.65,m?p.x-y/m:0), hi=Math.min(2,p.x+0.65,m?p.x+(4-y)/m:2);
      const a=[X(lo),Y(y+m*(lo-p.x))], b=[X(hi),Y(y+m*(hi-p.x))], corner=[b[0],a[1]];
      return area(S,[a,corner,b],'clin-soft')+line(S,[a,corner,b],'clin',2,true)+line(S,[a,b],'clin',2.5);
    },
    noktalar:p=>[{x:p.x,y:polynomial(p.x,p),renk:'basic'}],
    okuma:p=>'Teğet üzerindeki düşey değişimin yatay değişime oranı yerel eğimdir. x = '+fmt(p.x)+
      ' noktasında dy/dx = '+fmt(p.tip==='kare'?2*p.x:1)+'. [[K6 s. 431–432]] [[K6 s. 436]]'
  });

  VIZ.fk27_ucgen = el => scene(el,{
    baslik:'Birim hipotenüsün yatay ve düşey izdüşümleri',
    param:[param('aci','Açı (°)',1,89,1,45)],
    ciz:(S,t,p)=>{
      const a=p.aci*Math.PI/180, r=S.dar?145:182, x0=S.w/2-r*0.63,y0=S.h-55;
      const x=x0+r*Math.cos(a),y=y0-r*Math.sin(a), c=Math.min(10,(x-x0)/2,(y0-y)/2);
      const origin=[x0,y0], foot=[x,y0], tip=[x,y];
      return line(S,arc(x0,y0,r,0,Math.PI/2),'line',2,true)+area(S,[origin,foot,tip],'basic-soft')+
        line(S,[origin,[x0,y0-r]],'line',1)+line(S,[origin,[x0+r,y0]],'line',1)+
        line(S,[origin,foot],'clin',4)+line(S,[foot,tip],'basic',4)+line(S,[origin,tip],'ink',3)+
        line(S,[ [x-c,y0],[x-c,y0-c],[x,y0-c] ],'muted',1)+
        line(S,arc(x0,y0,23,0,a),'accent')+dot(S,x,y,'ink')+
        label(S,x0-8,y0+20,p.aci+'°','accent','end')+
        label(S,x0+r*0.55,y0+35,'Komşu · cos θ','clin')+
        label(S,x0+r+10,y0-r*0.45,'Karşı','basic','start')+
        label(S,x0+r+10,y0-r*0.45+18,'sin θ','basic','start');
    },
    metin:p=>{const a=p.aci*Math.PI/180;return 'Hipotenüs 1 iken komşu kenar '+fmt(Math.cos(a),3)+
      ', karşı kenar '+fmt(Math.sin(a),3)+' olur. Karşı kenarın komşuya oranı tan θ ≈ '+fmt(Math.tan(a),3)+'. [[K6 s. 433]]';}
  });

  const sine=x=>Math.sin(Math.PI*x), cosine=x=>Math.cos(Math.PI*x);
  VIZ.fk27_dalga = el => plot(el,{
    baslik:'Sinüs ve kosinüs tepeleri arasındaki faz farkı',
    x:axis('Açı / π (radyan)',0,2,[0,0.5,1,1.5,2]),y:axis('Genlik',-1.1,1.4,[-1,0,1]),
    param:[param('u','Açı / π',0,2,0.05,0.5)],
    egriler:[{f:sine,renk:'basic'},{f:cosine,renk:'clin',kesik:true}],
    dikey:p=>[{x:p.u}],yatay:()=>[{y:0}],
    ek:(S,p,X,Y)=>line(S,[ [X(0),Y(1.04)],[X(0),Y(1.19)],[X(0.5),Y(1.19)],[X(0.5),Y(1.04)] ],'ink',1.5)+
      label(S,X(0.25),Y(1.19)-4,'π/2')+dot(S,X(0),Y(1),'clin',4)+dot(S,X(0.5),Y(1),'basic',4),
    noktalar:p=>[{x:p.u,y:sine(p.u),renk:'basic'},{x:p.u,y:cosine(p.u),renk:'clin'}],
    okuma:p=>'Açı '+fmt(p.u)+'π radyan iken sürekli sinüs eğrisi '+fmt(sine(p.u))+', kesikli kosinüs eğrisi '+
      fmt(cosine(p.u))+' değerini alır. Kosinüs tepeye π/2 radyan önce ulaşır. [[K6 s. 434–435]]'
  });

  VIZ.fk27_integral = el => plot(el,{
    baslik:'Aynı eğri altında alt ve üst alan toplamları', x:axis('x',0,1,[0,0.5,1]),y:axis('f(x) = x²',0,1,[0,0.5,1]),
    param:[param('n','Dilim sayısı',1,32,1,4)],
    secenek:{id:'uc',liste:[{d:'orta',ad:'Orta nokta'},{d:'sol',ad:'Sol uç'},{d:'sag',ad:'Sağ uç'}]},
    ek:(S,p,X,Y)=>{
      let out='';
      for(let i=0;i<p.n;i++){
        const a=i/p.n,b=(i+1)/p.n,v=p.uc==='sol'?a:p.uc==='sag'?b:(a+b)/2;
        out+=S.kutu(X(a),Y(v*v),X(b)-X(a),Y(0)-Y(v*v),{r:0,dolgu:'basic-soft',renk:'basic',w:1});
        if(p.n<=12) out+=dot(S,X(v),Y(v*v),'basic',3);
      }
      return out+line(S,samples(0,1,90,x=>[X(x),Y(x*x)]),'accent',3);
    },
    okuma:p=>{
      const n=p.n, value=p.uc==='orta'?1/3-1/(12*n*n):1/3+(p.uc==='sol'?-1:1)/(2*n)+1/(6*n*n);
      return 'Dikdörtgenlerin toplam alanı '+fmt(value,5)+', eğrinin altında kalan alan ⅓’tür. Aradaki fark yaklaşık '+
        fmt(Math.abs(1/3-value),5)+' birim karedir. [[K6 s. 436–437]]';
    }
  });

  const velocity=t=>Math.min(t,1,3-t);
  const distance=t=>t<=1?t*t/2:t<=2?t-0.5:2-(3-t)**2/2;
  VIZ.fk27_araba = el => scene(el,{
    baslik:'Hızlanma, sabit hız ve frenleme boyunca araç konumu', hareket:true,sure:12,
    secenek:{id:'kip',liste:[{d:'oynat',ad:'Hareketi izle'},{d:'incele',ad:'Zamanı seç'}]},
    param:[param('z','İnceleme zamanı (göreli)',0,3,0.05,1.5)],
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
      return out+label(S,left-6,top+5,'vₘₐₓ','muted','end')+label(S,S.w/2,base+36,'Göreli zaman');
    },
    metin:p=>p.kip==='incele'?'Seçilen anda hız, en yüksek hızın %'+fmt(100*velocity(p.z),0)+'’i, taralı alan toplam yolun %'+
      fmt(50*distance(p.z),1)+'’idir. [[K6 s. 438]]':'Grafikteki nokta anlık hızı gösterir. Araç hızlandıkça alan daha hızlı büyür. Frenleme sırasında da araç ileri gider. [[K6 s. 438]]'
  });

  const flow=u=>Math.sin(tau*u), volume=u=>(1-Math.cos(tau*u))/2;
  VIZ.fk27_solunum = el => scene(el,{
    baslik:'Aynı nefeste akım ve net hacim değişimi',vb:[600,345],vbDar:[340,330],
    param:[param('u','Döngünün tamamlanan kesri',0,1,0.01,0.65)],
    ciz:(S,t,p)=>{
      const x0=32,X=u=>x0+u*(S.w-x0-18), F=u=>100-55*flow(u), V=u=>S.h-60-72*volume(u);
      const curve=(a,b,f)=>samples(a,b,80,u=>[X(u),f(u)]);
      const fill=(a,b,color)=>area(S,[ [X(a),100],...curve(a,b,F),[X(b),100] ],color);
      return label(S,x0,22,'Akım (göreli)','ink','start')+label(S,x0,S.h-151,'Hacim değişimi (göreli)','ink','start')+
        fill(0,Math.min(p.u,0.5),'basic-soft')+(p.u>0.5?fill(0.5,p.u,'clin-soft'):'')+
        line(S,[ [x0,100],[X(1),100] ],'muted',1.5)+line(S,[ [x0,V(0)],[X(1),V(0)] ],'muted',1.5)+
        line(S,curve(0,0.5,F),'basic',3)+line(S,curve(0.5,1,F),'clin',3)+line(S,curve(0,1,V),'accent',3)+
        line(S,[ [X(p.u),37],[X(p.u),V(0)] ],'muted',1.5,true)+
        dot(S,X(p.u),F(p.u),p.u<=0.5?'basic':'clin')+dot(S,X(p.u),V(p.u),'accent')+
        label(S,x0-8,105,'0','muted','end')+label(S,x0-8,V(0)+5,'0','muted','end')+
        [0,0.5,1].map(u=>label(S,X(u),V(0)+21,fmt(u))).join('')+label(S,S.w/2,S.h-10,'Döngünün tamamlanan kesri');
    },
    metin:p=>'Net hacim değişimi inspirasyon sonu değerinin %'+fmt(100*volume(p.u),0)+'’idir. Pozitif akım alanı hacmi artırır, negatif alan azaltır. [[K6 s. 439]]'
  });

  const compound=x=>100*1.1**x, simple=x=>100+10*x;
  VIZ.fk27_faiz = el => plot(el,{
    baslik:'Tam yıl bakiyeleri ve aralarındaki fark',x:axis('Yıl',0,10,[0,2,4,6,8,10]),y:axis('Bakiye (£)',100,260,[100,150,200,250]),
    param:[param('yil','Tamamlanan yıl',0,10,1,10)],
    ek:(S,p,X,Y)=>{
      const years=Array.from({length:11},(_,i)=>i);
      const points=(list,f)=>list.map(v=>[X(v),Y(f(v))]);
      const selected=years.slice(0,p.yil+1);
      let out=area(S,[...points(selected,compound),...points(selected.slice().reverse(),simple)],'basic-soft');
      for(const [f,col] of [ [simple,'clin'],[compound,'basic'] ]){
        out+=line(S,points(years,f),col,2.5,f===simple)+years.map(v=>dot(S,X(v),Y(f(v)),col,3.5)).join('');
      }
      return out+line(S,[ [X(p.yil),Y(simple(p.yil))],[X(p.yil),Y(compound(p.yil))] ],'accent',3)+
        [simple,compound].map(f=>dot(S,X(p.yil),Y(f(p.yil)),'accent')).join('');
    },
    okuma:p=>'Bileşik faizle '+fmt(compound(p.yil))+' £ (sürekli çizgi), basit faizle '+fmt(simple(p.yil))+
      ' £ (kesikli çizgi) birikir. Seçilen yıldaki bakiye farkı '+fmt(compound(p.yil)-simple(p.yil))+' £ olur. [[K6 s. 442]]'
  });

  const remaining=x=>100*2**(-x);
  VIZ.fk27_azalma = el => plot(el,{
    baslik:'Eşit sürede kalan derişimin yarılanması',x:axis('Geçen yarı ömür sayısı',0,4,[0,1,2,3,4]),y:axis('Kalan derişim (%)',0,100,[0,25,50,75,100]),
    param:[param('t','Geçen yarı ömür sayısı',0,4,0.1,2)],
    egriler:[{f:remaining,renk:'basic'}],
    ek:(S,p,X,Y)=>{
      let out='';
      for(let i=0;i<4;i++){
        const a=remaining(i),b=a/2,col=i<Math.floor(p.t)?'clin':'muted';
        out+=line(S,[ [X(i),Y(a)],[X(i+1),Y(a)],[X(i+1),Y(b)] ],col,1.5,true)+dot(S,X(i+1),Y(b),'basic',4);
      }
      return out+line(S,[ [X(0),Y(remaining(p.t))],[X(p.t),Y(remaining(p.t))],[X(p.t),Y(0)] ],'accent',1.5);
    },
    noktalar:p=>[{x:p.t,y:remaining(p.t)}],
    okuma:p=>'Başlangıç derişiminin %'+fmt(remaining(p.t))+' kadarı kalır. Basamakların genişliği sabittir. Her düşey basamak bir öncekinin yarısı kadardır. [[K6 s. 443–444]]'
  });
})();
