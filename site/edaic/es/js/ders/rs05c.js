(function () {
  'use strict';
  const { VIZ, SEKIL } = window;
  const K = n => ` [[K8 C2 s. ${n}]]`;
  const fmt = n => n.toLocaleString('es-ES',{maximumFractionDigits:2});
  const {sin,cos,PI,exp,min,max,floor}=Math;
  const size=(h,compact,baslik)=>({vb:[640,h],vbDar:[360,compact],baslik});
  const choice = (ad,...items) => ({id:'mode',ad,liste:items.map((ad,i)=>({ad,d:String(i)}))});
  const slider = (ad,min,max,adim,deger,birim) => [{id:'v',ad,min,max,adim,deger,birim}];

  // Bütün metinler ölçeklenmemiş koordinatlarda. Doku tonları atlas paletinden.
  const n=v=>Math.round(v*100)/100;
  const rep=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('');
  const color=c=>c.startsWith('color-mix')?c:SEKIL.renk(c);
  const mix=(c,p,b='paper')=>'color-mix(in srgb, '+color(c)+' '+n(p)+'%, '+color(b)+')';
  const g=(x,y,body,s=1,sy=s,r=0)=>'<g transform="translate('+n(x)+' '+n(y)+') rotate('+r+') scale('+n(s)+' '+n(sy)+')">'+body+'</g>';
  const fade=(opacity,body)=>'<g opacity="'+n(opacity)+'">'+body+'</g>';
  const shape=(d,stroke='muted',fill='none',w=1.6,dash='')=>'<path d="'+d+'" stroke="'+color(stroke)+'" fill="'+color(fill)+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>';
  const oval=(x,y,rx,ry,fill,stroke='none',w=1.4)=>'<ellipse cx="'+n(x)+'" cy="'+n(y)+'" rx="'+n(rx)+'" ry="'+n(ry)+'" fill="'+color(fill)+'" stroke="'+color(stroke)+'" stroke-width="'+w+'"/>';
  const rect=(x,y,w,h,r,fill,stroke='none',k=1.4)=>'<rect x="'+n(x)+'" y="'+n(y)+'" width="'+n(w)+'" height="'+n(h)+'" rx="'+r+'" fill="'+color(fill)+'" stroke="'+color(stroke)+'" stroke-width="'+k+'"/>';
  const line=(x,y,X,Y,c='line',w=1.3,dash='')=>shape('M'+n(x)+' '+n(y)+'L'+n(X)+' '+n(Y),c,'none',w,dash);
  const txt=(x,y,value,c='ink',a='middle',fs=15,bold=true)=>{
    const rows=Array.isArray(value)?value:[value];
    return '<text x="'+n(x)+'" y="'+n(y)+'" text-anchor="'+a+'" class="rs05c-t" style="font-size:'+fs+'px;font-weight:'+(bold?700:500)+';fill:'+color(c)+'">'+rows.map((v,i)=>'<tspan x="'+n(x)+'" dy="'+(i?fs+3:0)+'">'+v+'</tspan>').join('')+'</text>';
  };
  const link=(x,y,X,Y,label,a='start',c='muted')=>line(x,y,X,Y,c,1.3)+oval(x,y,2.8,2.8,c,'paper',1)+txt(X+(a==='end'?-5:5),Y+5,label,c,a,14);
  const poly=(count,fn)=>'M'+Array.from({length:count},(_,i)=>fn(i).map(n).join(' ')).join('L');
  const tube=(d,w,edge,inner)=>shape(d,edge,'none',w+3)+shape(d,inner,'none',w)+fade(.48,g(-1,-1,shape(d,'paper','none',max(1,w*.17))));
  const flesh=mix('crit',30,'warn-soft'), muscle=mix('crit',53), bone=mix('warn',16), rib=mix('warn',65,'muted');
  const steel=mix('basic',14,'chip'), metal=mix('basic',25,'muted');
  const glass=mix('basic',14,'screen'), light=mix('ok',50,'screen-ink'), amber=mix('warn',44,'screen-ink');
  const cell=(x,y,s=1)=>g(x,y,oval(0,0,6,4,mix('crit',72),'crit',1)+oval(0,0,3,1.7,mix('crit',36)),s);

  // Dört odacık, AV kapaklar, kaval ve pulmoner dönüş, aort yayı ve pulmoner çıkış.
  function heart(beat=0){
    const ven=mix('basic',55),art=mix('crit',62);
    const chamber=(x,y,d,c,fill)=>g(x,y,shape(d,c,fill,1.6),1-.18*beat,1-.14*beat);
    return tube('M-33 -25V-67M-34 -14Q-39 5 -34 34',14,'basic',ven)
      +tube('M23 -20L56 -30M30 -14L58 -15',8,'crit',art)
      +tube('M10 -38Q4 -53 1 -66M17 -49L18 -70M32 -40L38 -61',7,'crit',art)
      +tube('M5 4C-1 -30 -5 -52 17 -52C42 -52 42 -26 41 4',16,'crit',art)
      +shape('M-47 -23C-39 -40 -24 -42 -9 -32Q11 -40 30 -34C60 -26 58 23 39 49Q26 70 -4 52C-40 34 -63 7 -47 -23Z','crit',muscle,2)
      +shape('M44 -16Q57 19 29 51Q23 57 14 54Q41 40 44 -16Z','none',mix('crit',72))
      +chamber(-28,-13,'M-12 -12Q-3 -27 13 -15Q22 -7 14 10Q5 17 -15 14Q-21 0 -12 -12Z','basic',ven)
      +chamber(24,-17,'M-16 -8Q-4 -20 12 -10Q22 -4 16 11Q2 17 -13 12Q-21 5 -16 -8Z','crit',mix('crit',27))
      +chamber(-13,24,'M-27 -15Q-12 -11 2 -19Q14 -3 24 24Q-13 13 -27 -15Z','basic',ven)
      +chamber(24,21,'M-18 -18Q-4 -13 14 -20C21 -5 9 19 1 24Q-11 9 -18 -18Z','crit',mix('crit',25))
      +tube('M-13 5Q-4 -23 -14 -38Q-26 -47 -48 -43M-14 -38Q1 -43 13 -38',10,'basic',ven)
      +shape('M-40 5Q-34 4 -30 12M-13 1Q-20 3 -22 11M7 -2Q15 0 17 8M39 -3Q28 -1 26 7','paper','none',3)
      +shape('M11 21L17 8L20 23M31 20L26 7L23 25M-17 24L-22 11L-28 18','paper','none',1)
      +shape('M-47 -13Q-51 -1 -42 12M37 32L30 43','crit-soft','none',2.4);
  }

  // Periferik dallar hilustan uzağa doğru incelir. İnce damarlar bronşların
  // yanından geçer. Solunumla renklenen uçlar yalnız hava alan taraftadır.
  function distalBranches(air){
    const tips=[
      [34,-21,-7,-6], [52,-4,3,-6], [62,14,3,-9], [72,29,5,-4],
      [75,43,5,-3], [71,71,6,3], [56,69,4,5], [36,56,-5,5]
    ];
    const rim=mix('crit',60),inside=mix('clin',12+air*32,'paper');
    return tips.map(([x,y,dx,dy])=>{
      const a=x+dx,b=y+dy;
      return line(x,y,a,b,metal,1.8)
        +line(a,b,a+dy*.55,b-dx*.55,metal,1.3)
        +line(a,b,a-dy*.55,b+dx*.55,metal,1.3)
        +oval(a+dy*.55,b-dx*.55,2.2,2.2,inside,rim,.75)
        +oval(a-dy*.55,b+dx*.55,2.1,2.1,inside,rim,.75);
    }).join('');
  }

  // Karina (0,0), loblar ayrı. Akciğerler hilustan dışa doğru genişler.
  function lungs(left=0,right=left,tubeIn=false,windpipe=true){
    let out='';
    for(const side of [-1,1]){
      const air=side<0?left:right;
      const outer=side<0?'M14 -32C25 -62 58 -31 75 8C87 34 100 91 76 92Q45 77 23 79C5 77 7 8 14 -32Z':
        'M14 -32C29 -61 60 -29 72 5C85 35 99 88 79 92Q52 81 26 80Q12 78 19 64C47 42 14 27 12 4Q9 -17 14 -32Z';
      const airway='M0 0Q18 12 35 21L59 54M30 17Q42 11 43 -13M41 30L62 24M53 45L44 65';
      const twigs='M43 -7L34 -21M42 2L52 -4M34 15L26 -7M55 26L62 14M61 24L72 29M56 50L75 43M59 54L71 71M58 53L56 69M48 57L36 56M46 61L49 69';
      let lung=shape(outer,mix('crit',74),mix('crit',22+12*air),1.8)
        +shape('M21 -31Q40 -44 64 4M78 24Q88 56 82 73','paper','none',2.2)
        +shape('M16 13Q48 32 79 10Q56 57 84 84Q63 76 35 75Q53 54 16 13Z','none',mix('crit',31))
        +shape('M18 11Q45 27 60 48L82 81'+(side<0?'M49 36Q63 38 84 30':''),mix('crit',66),'none',1.3)
        +shape('M15 21Q42 38 43 53L32 67M39 43L66 40M22 18L31 0','crit','none',2.4)
        +shape('M16 24Q29 34 38 51L36 70M30 35L30 46M36 45Q59 39 66 61','basic','none',2)
        +shape('M34 10Q37 -2 34 -15M40 6Q51 9 56 2M60 40Q72 40 74 34M67 60L77 64','crit','none',1.35)
        +shape('M28 15Q30 6 35 1M35 18Q49 26 62 19M39 40Q40 52 32 60M62 52L68 65','basic','none',1.35)
        +distalBranches(air)
        +tube(airway,5,metal,'basic-soft')+tube(twigs,1.6,metal,'basic-soft')
        +rep(5,i=>g(9*i+7,6*i+4,shape('M-2 3L2 -3',metal,'none',1.3)));
      if(air>.01)lung+=fade(air,shape(airway,'clin','none',2.6)+shape(twigs,'clin','none',1.6));
      out+=g(0,0,lung,side*(1+.09*air),1+.08*air);
    }
    if(windpipe){
      out+=tube('M0 -66V0M-12 8L0 0L12 8',12,metal,'basic-soft')
        +rep(9,i=>g(0,-62+6.7*i,shape('M-7 0Q0 3 7 0',metal,'none',1.4)));
      if(tubeIn)out+=tube('M-39 -79H-15Q0 -79 0 -62V-20',6,'clin','clin-soft')
        +rect(-43,-86,10,14,2,'clin-soft','clin')+rect(-6,-37,12,10,4,mix('clin',40),'clin');
    }
    return out;
  }

  // Toraksın enine kesiti. Sternum hareket ederken omur yerinde kalır.
  function chest(force=0){
    const d=n(42*force),top=-70+d;
    const wall='M-111 2C-111 -48 -74 -70 -40 '+n(-67+d*.42)+'Q-15 '+top+' 0 '+top+'Q15 '+top+' 40 '+n(-67+d*.42)+'C74 -70 111 -48 111 2C111 55 58 73 0 73C-58 73 -111 55 -111 2Z';
    let out=shape(wall,rib,bone,2)+g(0,1,shape(wall,'warn',flesh,1),.96,.93)
      +g(0,2,shape(wall,mix('crit',70),mix('crit',19),5),.9,.82);
    for(const s of [-1,1]){
      const arc='M17 '+(top+10)+'Q89 '+n(-67+d*.27)+' 98 -6Q102 48 28 53';
      out+=g(0,0,shape(arc,rib,'none',8)+shape(arc,bone,'none',6,'20 5')
        +g(0,4,shape('M46 -54C83 -56 98 -5 85 16C77 33 50 49 31 41Q44 18 33 0Q25 -44 46 -54Z','crit',mix('crit',33))
          +shape('M43 -3L62 -14L65 -32M62 -14L81 -9M44 0L61 13L72 12M61 13L51 30','basic','none',2.6)
          +shape('M42 6Q56 9 62 26M45 -7L53 -22','crit','none',2),1,1-force*.36),s,1);
    }
    // Omur gövdesi ve arkı, paravertebral kas kesitleri.
    for(const side of [-1,1]){
      out+=g(0,0,oval(40,55,14,5,mix('crit',48),mix('crit',70),1)
        +rep(6,i=>oval(31+i*3.4,55,1.2,2.7,flesh,'crit',.45)),side,1);
    }
    return out+shape('M-18 44L-35 59L-10 55L0 70L10 55L35 59L18 44Z',rib,bone)
      +oval(0,42,20,13,bone,rib)
      +shape('M-14 42Q0 30 14 42Q0 54 -14 42ZM-9 39L-4 46L0 37L4 46L9 39',rib,'none',.85)
      +oval(0,57,6,4,'chip',rib)
      +oval(26,32,7,7,muscle,'crit')+oval(-22,27,5,5,'basic-soft','basic')
      +g(1,-10+d*.51,heart(force*.6),.64+force*.05,.65-.33*force)
      +rect(-20,top+3,40,10,5,bone,rib,2)
      +shape('M-7 '+(top-36)+'h14v18h8L0 '+(top-2)+'l-15 -16h8Z','crit','crit',1);
  }

  // Cihaz ve ilaç simgeleri, ölçekten bağımsız yazı alanlarıyla.
  const bolt=(x,y,s=1)=>g(x,y,shape('M-1 -21H11L2 -5H13L-7 21L-3 4H-13Z','warn','accent-soft',2.2),s);
  function syringe(fraction=1,c='clin'){
    const stop=38+96*fraction;
    return line(1,0,27,0,metal,2)+rect(22,-4,15,8,1,steel,metal)
      +rect(36,-13,105,26,2,'basic-soft',metal,2)
      +rect(38,-11,96*fraction,22,1,mix(c,69))
      +rect(stop,-11,6,22,1,'ink')+rect(stop+6,-4,108,8,1,steel,metal)
      +rect(stop+112,-15,6,30,2,steel,metal,2)
      +rect(139,-20,5,40,2,steel,metal)
      +rep(31,i=>line(38+i*3.2,-12,38+i*3.2,i%5?-8:-3,'ink',i%5?.85:1.3))
      +line(39,7,138,7,'paper',2.4);
  }
  function vial(c){
    return shape('M-10 -22V-14Q-17 -11 -17 -6V24Q-17 30 -10 30H10Q17 30 17 24V-6Q17 -11 10 -14V-22Z',metal,'basic-soft',2)
      +rect(-14,0,28,27,3,mix(c,45))+rect(-17,-5,34,21,1,'paper',metal)
      +rect(-13,-30,26,10,2,c,metal)+line(-10,-22,10,-22,'paper',2)
      +line(-10,1,10,1,c,3)+line(-10,8,5,8,'muted',1.8);
  }
  function monitor(w,h){
    return rect(0,0,w,h,14,metal,'muted',2)+rect(4,3,w-8,h-8,11,glass,'screen',1.5)
      +fade(.24,rep(floor((w-24)/20),i=>line(20+i*20,10,20+i*20,h-12,'screen-muted',.8))
        +rep(floor((h-22)/20),i=>line(10,20+i*20,w-10,20+i*20,'screen-muted',.8)))
      +oval(w-17,h-8,3,2,light);
  }
  function defib(active=true,shock=false,energy=false){
    const c=active?'clin':'muted';
    return shape('M22 20V9Q22 2 31 2H86Q95 2 95 9V20',metal,'none',8)
      +rect(0,15,119,89,15,steel,metal,2.2)+rect(4,18,111,80,12,'paper',metal)
      +g(10,23,monitor(99,48))
      +(energy?'':shock?strip(18,47,82,'vf',.49):
        active?shape('M18 48H30L34 43L39 48H45L48 53L52 31L56 60L60 48H68Q74 36 80 48H101',light,'none',2.2):
          shape('M47 48H72M60 36V60','screen-muted','none',4))
      +oval(22,84,8,8,c,metal)+shape('M22 79V84M19 81A4 4 0 1 0 25 81','paper')
      +rep(4,i=>line(40,79+i*3,66,79+i*3,metal,1.3))
      +oval(91,84,12,12,shock?'warn':'chip',shock?'crit':metal,2)+bolt(91,84,.42)
      +rect(110,66,12,10,2,metal)+tube('M122 71C156 71 124 13 151 13Q166 13 166 29M139 42Q130 94 151 97',3,metal,'line')
      +g(163,45,pad(),1,1,14)+g(155,88,pad(),1,1,-12);
  }
  function pad(){
    return rect(-14,-18,28,36,7,'paper',metal,2)+rect(-10,-14,20,28,4,'basic-soft','basic')
      +oval(0,0,6,8,steel,metal)+oval(0,0,3,4,'muted');
  }
  function phone(on){
    return rect(0,0,58,102,10,metal,'ink',2)+rect(4,4,50,93,7,glass)
      +line(22,9,36,9,'screen-muted',3)+line(20,92,38,92,'screen-ink',2)
      +oval(29,52,19,19,on?light:'screen-muted')
      +shape('M16 42L22 39L27 47L24 51Q26 56 31 57L35 54L42 59L39 65Q23 65 16 42Z','screen',glass)
      +(on?shape('M65 29Q76 42 65 56M71 23Q88 42 71 62M78 16Q101 42 78 69','clin','none',3):'');
  }

  // Komşu cihaz panosu için çizim alanı ayrı tanımlanmış doğrusal eksenler.
  function axes(x,y,w,h,xmax,lo,hi,step,xStep,title,unit){
    const X=v=>x+w*v/xmax,Y=v=>y+h*(hi-v)/(hi-lo);
    let svg=txt(x,y-19,title,'ink','start',16);
    for(let v=lo;v<=hi;v+=step)svg+=line(x,Y(v),x+w,Y(v))+txt(x-10,Y(v)+5,fmt(v),'muted','end',14,false);
    if(xStep){
      for(let v=0;v<=xmax;v+=xStep)svg+=line(X(v),y,X(v),y+h)+txt(X(v),y+h+21,v,'muted','middle',14,false);
      svg+=txt(x+w/2,y+h+46,unit);
    }
    return {X,Y,svg:svg+line(x,y,x,y+h,'ink',1.8)+line(x,y+h,x+w,y+h,'ink',1.8)};
  }
  function ambulance(){
    const wheel=x=>oval(x,81,17,17,'muted','ink',2)+oval(x,81,10,10,steel,metal)+oval(x,81,5,5,metal);
    return rect(3,13,131,70,6,'paper',metal,2.3)
      +shape('M134 27H171L191 54L213 61Q219 63 219 70V82H134Z',metal,'chip',2)
      +shape('M142 33H168L182 53H142Z',metal,'basic-soft',2)+shape('M158 35L147 49M165 35L154 49','paper','none',3)
      +rect(5,62,210,9,1,'crit')+rect(1,78,220,6,2,metal)
      +rect(211,62,9,8,2,'warn-soft','warn')+rect(138,17,27,9,3,'basic','basic')
      +shape('M150 11V3M137 12L131 6M163 12L170 6','basic','none',3)
      +rect(15,19,53,42,3,'paper',metal)+rect(20,24,42,23,3,'basic-soft',metal)
      +line(55,53,62,53,'muted',3)+shape('M94 23H106V34H117V46H106V57H94V46H83V34H94Z','crit','crit')
      +wheel(41)+wheel(179)+line(6,99,217,99,'line',2);
  }
  function bedside(){
    return tube('M21 100V8H50V17',3,metal,'chip')
      +rect(39,16,22,33,4,'paper',metal)+rect(42,29,16,17,2,mix('clin',42))
      +shape('M50 49V66Q50 83 75 67',metal)+rect(47,49,6,7,1,'clin')
      +tube('M181 51V100M164 100H198',4,metal,'chip')
      +g(137,1,monitor(87,52)+shape('M10 27H25L30 22L34 27H38L42 30L46 12L50 39L53 27H60Q66 16 72 27H78',light,'none',2))
      +tube('M42 88L98 67M111 88L64 68M28 89H128',4,metal,'chip')
      +shape('M19 44L60 64H154V76H56L15 54Z',metal,'basic-soft',2)
      +shape('M11 34L17 57L55 77H155V56',metal,'none',4)
      +rect(75,53,62,15,5,'paper',metal,2)+line(82,60,130,60,'line',3)
      +[30,126,165,196].map(x=>oval(x,x>150?103:95,6,6,metal,'ink')+oval(x,x>150?103:95,2.5,2.5,'chip')).join('');
  }
  function ring(x,y,r,value,c){
    const theta=2*PI*value/100;
    return oval(x,y,r,r,'paper','chip',9)
      +shape('M'+x+' '+(y-r)+'A'+r+' '+r+' 0 '+(value>50?1:0)+' 1 '+n(x+r*sin(theta))+' '+n(y-r*cos(theta)),c,'none',9)
      +txt(x,y+5,fmt(value)+'\x25',c,'middle',16);
  }

  VIZ.rs05c_sagkalim=el=>SEKIL.sahne(el,{
    ...size(365,490,'Supervivencia al alta, por grupos de edad y años'),
    secenek:choice('Lugar de la parada','Extrahospitalaria','Intrahospitalaria'),
    ciz(S,t,p){
      const inside=+p.mode,d=S.dar;
      const {X,Y,svg}=axes(41,53,d?303:318,d?167:234,3,0,inside?50:10,inside?10:2,0,'Supervivencia al alta (%)');
      let out=svg;
      const data=inside?[24,39]:[3.3,9.1,8.9];
      if(inside)out+=line(X(.62),Y(24),X(2.38),Y(39),'clin',3,'7 5');
      data.forEach((v,i)=>{
        const x=X(inside?.62+1.76*i:i+.5),y=Y(v),c=i?'basic':'accent';
        const label=inside?['2001','2009'][i]:[ ['Lactante','&lt;1 año'],['Niño','1–11 años'],['Adolescente','12–19 años'] ][i];
        out+=(inside?line(x,y,x,Y(0),'clin',1.6,'3 4')+oval(x,y,8,8,'clin','paper',2):
          rect(x-28,y,56,Y(0)-y,3,mix(c,24),c,1.5)+rect(x-28,y,56,6,2,c))
          +txt(x,y-10,fmt(v)+'\x25',inside?'clin':c,'middle',17)+txt(x,Y(0)+24,label);
      });
      const panel=inside?
        txt(120,16,'RCP >35 min')+ring(58,70,35,12,'basic')+ring(174,70,35,60,'clin')
        +txt(58,132,'Alta')+txt(174,132,['Entre los supervivientes','buen resultado neurológico'],'clin','middle',14):
        ring(50,66,39,8.3,'clin')+txt(168,53,['Registros recientes','Todas las edades'],'ink','middle',15)
        +line(102,93,230,93,'clin',2)+txt(168,116,'Extrahospitalaria','muted','middle',14);
      if(d)return out+line(10,278,350,278)+g(4,310,inside?bedside():ambulance(),.73)
        +txt(87,417,inside?'Intrahospitalaria':'2005–2007')+g(194,300,inside?
          txt(73,2,'RCP >35 min')+ring(32,50,28,12,'basic')+ring(119,50,28,60,'clin')
          +txt(30,106,'Alta','basic','middle',14)+txt(119,106,['Entre los','supervivientes, buen','resultado','neurológico'],'clin','middle',14):
          ring(78,48,38,8.3,'clin')+txt(78,122,['Registros recientes','Todas las edades']));
      return out+line(378,19,378,340)+g(397,22,inside?bedside():ambulance())
        +txt(514,159,inside?'Intrahospitalaria':'Extrahospitalaria · 2005–2007','muted')
        +g(392,181,panel);
    },
    metin:p=> (+p.mode?'La supervivencia al alta tras una parada intrahospitalaria pasó del 24% en 2001 al 39% en 2009.':'La supervivencia más baja fue en lactantes (3,3%).'+K(1174)+' En registros más recientes, la tasa conjunta de todas las edades fue del 8,3%.')+K(1174)
  });

  // Ritim örnekleri, karar akışlarının üstündeki monitörler.
  function beat(u,wide=false,svt=false){
    const bump=(a,b)=>exp(-(((u-a)/b)**2));
    return wide?-27*bump(.32,.12)+16*bump(.52,.11)+6*bump(.75,.1):
      (svt?0:-6*bump(.14,.045))+5*bump(.279,.02)-30*bump(.32,.023)+10*bump(.37,.026)-8*bump(.72,.08);
  }
  function strip(x,y,w,type,scale=1){
    const wave=u=>type==='vf'?10*sin(61*u+sin(38*u))+7*cos(97*u)+5*sin(183*u)+4*cos(36*u):
      type==='flat'?0:type==='vt'?beat(u*7%1,true):beat(u*3%1);
    return shape(poly(361,i=>[x+i*w/360,y+scale*wave(i/360)]),type==='vf'||type==='vt'?amber:light,'none',2);
  }
  function cycleClock(){
    return oval(0,0,52,52,steel,metal,2)+oval(0,0,46,46,'paper',metal)
      +rep(24,i=>g(0,0,line(0,-42,0,i%3?-38:-34,'accent',i%3?1:2.4),1,1,i*15))
      +shape('M0 -28A28 28 0 1 1 -18 -21','accent','none',3)
      +shape('M-10 -27L-16 -14L-23 -24Z','accent','accent')+txt(0,6,'2 min','accent','middle',17);
  }
  // Organize elektriksel aktivite tek başına dolaşımı kanıtlamaz.
  // Arter basıncı dalgası ancak nabzın döndüğü son düğümde gösterilir.
  function pressureWave(width){
    const d=poly(361,i=>{
      const u=(i/120+.58)%1;
      const pulse=exp(-(((u-.17)/.085)**2))+.48*exp(-(((u-.32)/.21)**2));
      const notch=.16*exp(-(((u-.31)/.025)**2));
      return [width*i/360,9-16*(pulse-notch)];
    });
    return shape(d,amber,'none',2);
  }
  function alsMonitor(w,node){
    const post=node==='post',organized=['pulse','check'].includes(node);
    const nonShock=node==='nea'||node==='cause';
    let screen=monitor(w,137);
    if(organized){
      return screen+txt(17,28,'Ejemplo de ritmo organizado','screen-ink','start',14)
        +strip(16,74,w-32,'org')+txt(w/2,119,'Control del pulso',amber);
    }
    if(post){
      return screen+txt(16,25,'Ritmo organizado','screen-ink','start',14)
        +strip(15,55,w-30,'org',.76)+line(14,67,w-14,67,'screen-muted',.8)
        +txt(16,86,'Presión arterial',amber,'start',14)+g(15,108,pressureWave(w-30));
    }
    // Şok öncesi ikili karşılaştırma, şoktan sonra VF ve VT örnekleri.
    const second=node==='start'?'flat':nonShock?'org':'vt';
    const label=second==='flat'?'Asistolia':nonShock?'AESP':'TV sin pulso';
    const x=second==='vt'?112:84;
    return screen+txt(16,26,nonShock?'Ejemplo de asistolia':'Ejemplo de FV','screen-ink','start',14)
      +strip(15,56,w-30,nonShock?'flat':'vf',.78)+line(14,82,w-14,82,'screen-muted',.8)
      +txt(16,110,label,'screen-ink','start',14)
      +strip(x,107,w-x-17,second,.52);
  }
  function infusion(){
    return shape('M0 -47V-55Q2 -64 10 -59Q14 -53 9 -50',metal,'none',3)
      +shape('M-19 -40Q-22 -38 -22 -30L-25 14Q-23 22 -14 22H14Q23 22 25 14L22 -30Q22 -38 19 -40L7 -47H-7Z',metal,'basic-soft',2)
      +oval(0,-40,4,2,'paper',metal)
      +shape('M-19 -14Q-8 -19 0 -14Q12 -9 19 -14L21 12Q22 18 13 18H-13Q-22 18 -21 12Z','clin',mix('clin',32))
      +line(-15,-27,-16,7,'paper',3)
      +rep(6,i=>line(17,-28+i*7,10+i%2*3,-28+i*7,metal,1))
      +rect(-6,22,12,9,2,steel,metal)+rect(-5,31,10,16,3,'paper',metal)
      +oval(0,40,2,3,'clin')+shape('M0 47C0 66 30 64 30 40V29',metal,'none',2.6);
  }
  function alsArt(S,node,pair,shocks){
    const d=S.dar,w=d?222:378,at=d?292:552;
    const needsLine=node==='nea'||node==='shock'&&shocks===1;
    const drug=node==='shock'&&shocks>1;
    const icon=needsLine?infusion():drug?g(-24,12,vial('clin'),.85)
      +g(4,47,syringe(.6),.47,.57,-76):g(0,0,heart(),.69);
    const cycle=['start','nea','cause','shock'].includes(node);
    const state=cycle?cycleClock():g(0,0,heart(node==='post'?.68:0),.84);
    let out=g(d?4:17,12,alsMonitor(w,node))+g(at,79,state)
      +txt(at,165,cycle?'Ciclo de RCP':node==='post'?'RCE':'Pulso','accent','middle',14);
    if(!d&&cycle)out+=g(445,79,icon)+txt(445,165,needsLine?'IO/IV':drug?'Fármaco':'Corazón','muted','middle',14);
    if(!d&&!cycle)out+=g(413,82,artery(72,.4,true,false,.84,node!=='post'))
      +txt(449,165,node==='post'?'Flujo':'¿Flujo?','muted','middle',14);
    return out+txt(d?104:209,174,shocks?'N.º de descargas · '+shocks:'Ejemplos de ritmo','muted')
      +rep(min(3,shocks),i=>bolt((d?171:293)+i*17,169,.36));
  }
  function blsArt(S,node,pair){
    const d=S.dar,call=pair||['call','callAfter','watch','team'].includes(node);
    const aed=['aed','shock','direct'].includes(node);
    const pressing=['first','cpr','team','shock','direct'].includes(node);
    const breath=['breath','pulse'].includes(node);
    const x=d?146:262,ax=d?227:414;
    const art=pressing?chest(.58):breath?lungs(.86):heart(.2);
    return g(d?7:40,27,phone(call),d?.82:1.09)
      +g(x,pressing?85:breath?68:84,art,pressing?(d?.51:.84):breath?(d?.59:.79):(d?.91:1))
      +g(ax,d?32:20,defib(aed||call,node==='shock'),d?.69:1.15)
      +txt(d?46:82,166,pair?'Segunda persona':'Llamada móvil',call?'clin':'muted', 'middle',14)
      +txt(x,166,pressing?(node==='team'?'15:2':'Compresión'):breath?'Ventilación':'Pulso','crit')
      +txt(d?290:521,166,aed?'Análisis del ritmo':pair?'Traer el DEA':'DEA',aed||call?'clin':'muted')
      +(d?'':S.ok(call||aed?[ [365,79],[400,79] ]:[ [160,79],[134,79] ],{renk:'accent',w:3}));
  }

  // Her ok, altındaki gerçek düğmenin merkezine iner.
  function branches(S,title,opts){
    const cx=S.w/2,y=295,question=title.endsWith('?'),ry=question?55:28;
    const text=title==='¿≤60/min y mala perfusión?'?['¿≤60/min y mala','perfusión?']:title;
    let out=line(10,186,S.w-10,186)+S.ok([ [cx,218],[cx,y-ry-2] ],{renk:'accent'});
    out+=question?shape('M'+cx+' 240l174 55 -174 55 -174 -55Z','accent','accent-soft',2)
      :rect(cx-125,y-ry,250,ry*2,14,'accent-soft','accent',2);
    out+=txt(cx,y+(Array.isArray(text)?-4:5),text,'ink','middle',16);
    if(!opts.length)return out+g(cx,365,shape('M-23 0L-7 16L25 -16','ok','none',6));
    const labels={
      'Normal, hay pulso':['Normal','hay pulso'],
      'Sin respiración, hay pulso':['Apnea','hay pulso'],
      'Boqueo/apnea, sin pulso':['Apnea/boqueo','sin pulso'],
      'Sí · FV / TV sin pulso':['Sí','FV / TV sin pulso'],
      'No · Asistolia / AESP':['No','Asistolia / AESP'],
      'Ritmo organizado':['Ritmo','organizado'],
      'Movimiento o relevo':['Movimiento','o relevo']
    };
    opts.forEach(([label,next],i)=>{
      const x=S.w*(i+.5)/opts.length,c=['shock','cpr','first','team'].includes(next)?'accent':'basic';
      const mark=next==='shock'?bolt(0,0,1.2):
        next==='seen'?g(0,0,heart(0),.39)+line(-22,23,22,-23,'crit',3):
        ['first','team','cpr','direct'].includes(next)?g(0,0,chest(.6),.31):
        next==='breath'?g(0,-5,lungs(.8),.38):
        ['call','callAfter'].includes(next)?g(-16,-23,phone(true),.4):
        next==='aed'?g(-34,-21,defib(true),.38):
        next==='nea'?g(0,0,infusion(),.42):
        next==='cause'?g(0,0,cycleClock(),.48):
        next==='check'?g(-42,-19,monitor(84,38)+strip(6,20,72,'org',.4)):
        next==='end'?shape('M-18 0L-6 12L20 -14','ok','none',5):
        g(0,0,heart(next==='post'?.6:0),.39);
      out+=S.ok([ [cx,y+ry],[cx,366],[x,366],[x,383] ],{renk:c,w:2})
        +txt(x,labels[label]?400:409,labels[label]||label,c,'middle',S.dar?14:16)
        +g(x,458,mark)+S.ok([ [x,493],[x,510] ],{renk:c,w:2});
    });
    return out;
  }
  // Karar düğümleri gerçek seçimlerle değişir. Geçmiş, döngüleri de saklar.
  function flow(el,advanced,header){
    el.classList.add('sk');
    let pair=false,history=[],node='start',shocks=0,afterNea=false;
    const btn=(id,label)=>'<button type="button" class="btn ghost" data-rs="'+id+'">'+label+'</button>';
    let stop;
    function render(){
      if(stop)stop();
      const k=K(advanced?1179:pair?1176:1175);
      const basic={
        start:['¿Respiración y pulso?','Asegure la escena y, si no responde, pida ayuda en voz alta.'+k+(pair?' La segunda persona pide ayuda y trae el DEA y el equipo mientras la primera permanece con el niño.':' Si es posible, pida ayuda con el teléfono móvil.')+k+' Evalúe la respiración y el pulso a la vez durante un máximo de 10 s.',
          ['Normal, hay pulso','watch'],['Sin respiración, hay pulso','breath'],['Boqueo/apnea, sin pulso',pair?'cpr':'seen']],
        watch:['Vigilancia','Confirme la llamada de ayuda y vigile hasta que llegue el equipo.'],
        breath:['¿≤60/min y mala perfusión?','Administre una ventilación cada 3–5 s (12–20/min).'+k+' Si aún no se ha pedido ayuda, hágalo a los 2 min.',['Sí','cpr'],['No','pulse']],
        pulse:['¿Persiste el pulso?','Mientras continúa con las ventilaciones, compruebe el pulso cada 2 min.',['Sí','breath'],['No','cpr']],
        seen:['¿Súbito y presenciado?','En un colapso súbito es importante llegar pronto al DEA.',['Sí','call'],['No','first']],
        first:['¿Sigue solo?','Primero realice 2 min de RCP 30:2.',['Sí','callAfter'],['No','team']],
        callAfter:['Ayuda y DEA','Si aún no ha llamado, pida ayuda y use el DEA lo antes posible.',['DEA listo','aed'],['Llega la segunda persona','team']],
        call:['Ayuda y DEA','Primero pida ayuda y busque un DEA.',['Volver al niño','cpr']],
        cpr:['RCP · 30:2','Si está solo, empiece con 30 compresiones y 2 ventilaciones.'+k+' Cuando llegue una segunda persona, pase a 15:2.',['DEA listo','aed'],['Llega la segunda persona','team']],
        team:['RCP · 15:2','Con dos reanimadores, aplique 15 compresiones y 2 ventilaciones.',['DEA listo','aed']],
        aed:['¿Se recomienda descarga?','Conecte el DEA en cuanto esté disponible y evalúe el ritmo.',['Sí','shock'],['No','direct']],
        shock:['¿Tras la RCP?','Administre una descarga y reanude de inmediato 2 min de RCP.',['Aviso del DEA','aed'],['Movimiento o relevo','end']],
        direct:['¿Tras la RCP?','Sin administrar descarga, reanude de inmediato 2 min de RCP.',['Aviso del DEA','aed'],['Movimiento o relevo','end']],
        end:['Fin del ciclo','El ciclo termina cuando el equipo avanzado toma el relevo o el niño se mueve.']
      };
      const energy=shocks===1?'2':shocks===2?'4':'≥4';
      const next=['Desfibrilable','shock'];
      const als={
        start:['¿Está indicada la descarga?','Inicie la RCP, administre oxígeno y conecte el monitor/desfibrilador.',['Sí · FV / TV sin pulso','shock'],['No · Asistolia / AESP','nea']],
        shock:['Descarga · '+energy+' J/kg','Administre la descarga y haga de inmediato 2 min de RCP.'+k+' '+(afterNea?'En la Figura 86.13, desde la rama no desfibrilable se pasa al paso 5 o 7.'+k+' Controle el intervalo entre dosis de adrenalina (3–5 min) y, en FV/TV sin pulso refractaria, considere amiodarona o lidocaína.':shocks===1?'Obtenga un acceso IO/IV.':shocks%2===0?'Administre adrenalina cada 3–5 min y considere la vía aérea avanzada.':'Considere amiodarona o lidocaína y trate las causas reversibles.'),next,['No desfibrilable','check']],
        nea:['¿Ritmo a los 2 min?','Durante los 2 min de RCP, obtenga un acceso IO/IV, administre adrenalina cada 3–5 min y considere la vía aérea avanzada.',next,['Asistolia','cause'],['Ritmo organizado','pulse']],
        cause:['¿Ritmo a los 2 min?','Trate las causas reversibles durante la RCP.',next,['No desfibrilable','check']],
        check:['¿Ritmo organizado?','Si hay asistolia o AESP, vuelva a la rama no desfibrilable.',['Sí','pulse'],['No · Asistolia','nea']],
        pulse:['¿Hay pulso?','Compruebe el pulso ante un ritmo organizado.',['Sí','post'],['No · AESP','nea']],
        post:['RCE','Pase a los cuidados posparada.']
      };
      const [title,msg,...opts]=(advanced?als:basic)[node];

      const targets=advanced?
        {shock:shocks===0?'Descarga 2 J/kg':shocks===1?'Descarga 4 J/kg':'Descarga ≥4 J/kg',nea:'RCP + fármaco',cause:'Buscar la causa',check:'Control del ritmo',pulse:'Comprobar el pulso',post:'RCE'}:
        {watch:'Vigilancia',breath:'Ventilar',pulse:'Comprobar el pulso',seen:'¿Presenciado?',first:'Primero RCP',cpr:'RCP 30:2',call:'Primero DEA',callAfter:'Pedir ayuda',team:'RCP 15:2',aed:'Ver el ritmo',shock:'Descarga + RCP',direct:'RCP',end:'Fin del ciclo'};
      const action=advanced?({start:'RCP · O₂ · monitor y desfibrilador',shock:afterNea?'RCP · comprobar cuándo administrar el fármaco':shocks===1?'RCP · acceso IO/IV':shocks%2===0?'RCP · adrenalina':'RCP · amiodarona o lidocaína',nea:'RCP · IO/IV · adrenalina',cause:'Causas reversibles',post:'Cuidados posparada'}[node]||'Control del ritmo y la circulación'):
        ({start:'Respiración y pulso · máx. 10 s',breath:'Ventilación cada 3–5 s',pulse:'Control cada 2 min',first:'2 min de RCP · 30:2',shock:'1 descarga → RCP inmediata 2 min',direct:'RCP inmediata 2 min',team:'Segundo reanimador presente',cpr:'Un reanimador inicia las compresiones'}[node]||'Soporte vital básico');
      // Şok bir eylemdir. Sonraki soru ancak KPR döngüsünden sonra gelir.
      const afterShock=advanced&&node==='shock';
      const prompt=afterShock?'¿Ritmo a los 2 min?':title;
      const status=afterShock?title+' → '+action.replace('comprobar cuándo administrar el fármaco','control de dosis').replace('amiodarona o lidocaína','antiaritmik'):action;
      const controls=opts.map(([label,id],i)=>
        '<button type="button" data-rs="'+i+'" aria-label="'+label+' → '+targets[id]+'"><strong>'+targets[id]+'</strong></button>').join('');
      // Kitin doğrusal gezinmesi yerine yalnız seçilen dalı kur.
      el.innerHTML=(advanced?'':'<div class="seg" role="group" aria-label="Número de reanimadores">'+
        ['Un reanimador','Dos o más'].map((label,i)=>'<button type="button" aria-pressed="'+(!!i===pair)+'" data-rs="'+(i?'pair':'solo')+'">'+label+'</button>').join('')+'</div>')+
        '<div class="rs05c-node"></div><div class="rs05c-choices" role="group" aria-label="'+prompt+'">'+controls+'</div>'+
        '<div class="rs05c-track">'+history.slice(-5).map(h=>h.label).join(' → ')+'</div>'+
        '<div class="rs05c-controls">'+(history.length?btn('back','Atrás'):'')+btn('reset','Volver al inicio')+'</div>';
      const stage=el.querySelector('.rs05c-node');
      const height=opts.length?514:400;
      stop=SEKIL.adim(stage,{
        ...size(height,height,status+' · '+prompt),oto:false,
        adimlar:[{ad:prompt,metin:msg+k,ciz:S=>header(S,node,pair,shocks)
          +txt(S.w/2,207,status,'accent','middle',S.dar&&afterShock?14:15)
          +branches(S,prompt,opts)}]
      });
      stage.classList.remove('sk');
      el.closest('.viz').querySelector('.viz-cap').innerHTML=window.REF(msg+k);
      el.onclick=e=>{
        const b=e.target.closest('[data-rs]');
        if(!b)return;
        const id=b.dataset.rs;
        if(id==='back'){const h=history.pop();node=h.node;shocks=h.shocks;afterNea=h.afterNea;}
        else if(opts[id]){
          history.push({node,shocks,afterNea,label:opts[id][0]});
          afterNea=afterNea||node==='nea'||node==='cause';node=opts[id][1];if(advanced&&node==='shock')shocks++;
        }else{if(id!=='reset')pair=id==='pair';node='start';shocks=0;afterNea=false;history=[];}
        render();
        const focus=el.querySelector('.rs05c-choices button, .rs05c-controls button');
        if(focus&&focus.focus)focus.focus({preventScroll:true});
      };
    }
    render();
    return ()=>{el.onclick=null;stop();};
  }
  VIZ.rs05c_tyd=el=>flow(el,false,blsArt);
  VIZ.rs05c_arrest=el=>flow(el,true,alsArt);

  const pin=(x,y,ad,text,n=1175)=>({x,y,ad,metin:text+K(n)});
  VIZ.rs05c_el = el => SEKIL.cizim(el,{baslik:'Compresión esternal en dos maniquíes',giris:'Seleccione los puntos de compresión y compare las profundidades.'+K(1175),
    gorunumler:[{ad:'Compresión',resim:'../img/resus/05c-el.webp',en:1024,boy:683,kirp:[116,150,780,246],noktalar:[
      pin(242,300,'Lactante · dos dedos','El punto de compresión está en el esternón, justo debajo de la línea intermamilar.'),
      pin(294,260,'Profundidad torácica en el lactante','Al menos un tercio del diámetro anteroposterior, unos 4 cm.'),
      pin(732,242,'Niño · talón de la mano','Se comprime la mitad inferior del esternón con una o dos manos.'),
      pin(666,263,'Profundidad torácica en el niño','Al menos un tercio del diámetro anteroposterior, unos 5 cm.'),
      pin(727,286,'Bajo la zona de compresión','No se comprime la zona xifoidea, en el extremo inferior del esternón.')
    ]}]});
  VIZ.rs05c_suda = el => SEKIL.cizim(el,{baslik:'Reanimación de un maniquí junto a la piscina',giris:'No retrase el oxígeno ni la ventilación.'+K(1180),
    gorunumler:[{ad:'Piscina',resim:'../img/resus/05c-suda.webp',en:1024,boy:683,noktalar:[
      pin(297,396,'Bolsa y mascarilla','Como el primer evento suele ser una parada respiratoria, el oxígeno y la ventilación tempranos son importantes.',1180),
      pin(450,404,'Compresión torácica','El reanimador único hace 2 min de RCP 30:2 antes de pedir ayuda.',1180),
      pin(855,49,'Llamada de ayuda','Si hay varios reanimadores, la ayuda se pide de inmediato.',1180),
      pin(797,555,'Balón del tubo','Como la lesión pulmonar reduce la distensibilidad, se prefiere el tubo con balón.',1180),
      pin(548,438,'Abdomen','La maniobra de Heimlich es inútil, puede retrasar la intubación y aumentar la probabilidad de aspiración.',1180)
    ]}]});


  // Bası ve soluk aynı zaman tabanından türetilir. Tüp varsa saatler bağımsız.
  VIZ.rs05c_ritim=el=>SEKIL.sahne(el,{
    ...size(420,551,'Secuencia temporal de las compresiones torácicas y la expansión pulmonar'),
    hareket:true,sure:24,secenek:choice('Compresión y ventilación','30:2 una persona','15:2 dos personas','Vía aérea avanzada'),
    param:slider('Frecuencia de compresión',100,120,5,110,'/min'),
    ciz(S,t,p){
      const d=S.dar,w=S.w,count=[30,15,0][p.mode],dt=60/p.v,cycle=count?count*dt+3:6;
      const time=t%cycle,breathTime=time-count*dt;
      const pressing=!count||breathTime<0,blowing=breathTime>=0&&breathTime<(count?3:1.5);
      const press=pressing?sin(PI*(count?time:t)/dt)**2:0,air=blowing?sin(PI*breathTime/1.5)**2:0;
      const cx=d?128:155,cy=d?110:120,z=d?.88:1.04;
      const lx=d?249:473,ly=d?262:96,lz=d?.87:1.04;
      let out=g(cx,cy,chest(press),z)
        +link(cx+18*z,cy+(-62+42*press)*z,d?245:273,d?37:40,'Esternón')
        +link(cx+6*z,cy+42*z,d?247:271,d?143:173,'Vértebra')
        +g(lx,ly,lungs(air,air,!count),lz)
        +link(lx+6,ly-35*lz,d?303:562,ly-62*lz,count?'Tráquea':'Tubo')
        +(d?link(lx-47*lz,ly+33*lz,152,ly+69,'Bronquio','end'):link(lx+47*lz,ly+33*lz,576,ly+57*lz,'Bronquio'));
      out+=txt(d?68:156,d?215:224,pressing?'Compresión · '+p.v+'/min':'Pausa de compresión',pressing?'accent':'muted','middle',16)
        +txt(d?79:476,d?276:224,count?'2 ventilaciones':'1 ventilación cada 6 s','basic','middle',16);
      if(d)out+=txt(79,303,count?count+':2':'Compresión continua','muted');
      if(blowing){
        for(const sign of [-1,1]){
          const pts=[ [lx,ly-45*lz],[lx,ly],[lx+35*sign*lz,ly+21*lz],[lx+59*sign*lz,ly+54*lz] ];
          out+=S.akis(pts,t,{renk:'clin',r:3.8,hiz:.85,n:5});
        }
      }
      const y=d?382:251,x=v=>57+(w-75)*v/24;
      out+=txt(49,y+29,'Compresión','accent','end',14)+txt(49,y+88,'Ventilación','basic','end',14)
        +rect(x(0),y,x(24)-x(0),49,3,'accent-soft')+rect(x(0),y+58,x(24)-x(0),49,3,'basic-soft');
      for(let a=0;a<24;a+=cycle){
        if(count){
          for(let j=0;j<count&&a+j*dt<24;j++){
            const at=a+j*dt;
            out+=line(x(at),y+8,x(at),y+41,'accent',d?2.3:4);
          }
          const start=a+count*dt;
          if(start<24)out+=rect(x(start),y,x(min(24,a+cycle))-x(start),49,1,'chip');
        }
        for(let j=0;j<(count?2:1);j++){
          const start=a+count*dt+1.5*j;
          if(start>=24)break;
          const dur=min(1.5,24-start);
          out+=shape(poly(31,i=>[x(start+dur*i/30),y+101-36*sin(PI*dur*i/45)**2])+'V'+(y+101)+'H'+n(x(start))+'Z','basic',mix('basic',38),2.2);
        }
      }
      if(!count)for(let j=0;j*dt<24;j++)out+=line(x(j*dt),y+8,x(j*dt),y+41,'accent',d?2.3:4);
      return out+[0,6,12,18,24].map(v=>line(x(v),y-3,x(v),y+111,'muted',.9,'3 5')+txt(x(v),y+130,v,'muted','middle',14)).join('')
        +txt((x(0)+x(24))/2,y+155,'Tiempo (s)')+line(x(t),y-7,x(t),y+112,'crit',2.6)+oval(x(t),y-7,5,5,'crit','paper');
    },
    metin:p=>['El reanimador único da 2 ventilaciones tras 30 compresiones.'+K(1175),'Con un segundo reanimador, se dan 2 ventilaciones tras cada 15 compresiones.'+K(1176),'En el algoritmo, las compresiones no se interrumpen y se da una ventilación cada 6 s.'+K(1179)+' En el texto el intervalo es de 6–8 s (8–10/min).'+K(1177)][p.mode]
  });


  // İlk şok okuması cihazın ekranında, diğer sınırlar doğrudan eğri
  // renkleriyle eşleşir. Gösterge gerçek cihazın kumandalarını taklit etmez.
  function energyDisplay(d,kg){
    const left=d?8:404,top=d?289:8,k=d?.82:1.12;
    const x=left+60*k,y=top+47*k;
    return g(left,top,defib(true,true,true),k)
      +txt(x,y+5,2*kg+' J',amber,'middle',18);
  }
  VIZ.rs05c_doz=el=>SEKIL.sahne(el,{
    ...size(398,552,'Energías de descarga y adrenalina IV/IO según el peso'),
    param:slider('Peso real',3,30,1,15,'kg'),
    ciz(S,t,p){
      const d=S.dar,v=p.v;
      const {X,Y,svg}=axes(43,45,d?296:309,d?182:277,30,0,300,50,5,'Energía de descarga (J)','Peso (kg)');
      let out=svg+fade(.14,shape('M'+X(0)+' '+Y(0)+'L'+X(30)+' '+Y(120)+'V'+Y(300)+'Z','none','accent'));
      for(let i=1;i<30;i++)out+=line(X(i),Y(4*i),X(i),Y(10*i),'line',1.4);
      out+=line(X(v),Y(300),X(v),Y(0),'muted',1.6,'6 4');
      const colors=['basic','accent','crit'],readX=d?177:456,readY=d?311:158;
      [2,4,10].forEach((k,i)=>{
        const c=colors[i],y=readY+29*i;
        out+=line(X(0),Y(0),X(30),Y(30*k),c,2.8,i===2?'7 5':'')
          +oval(X(v),Y(k*v),d?4.4:5.2,d?4.4:5.2,c,'paper',1.3)
          +line(readX,y-5,readX+20,y-5,c,3,i===2?'4 3':'')
          +txt(readX+28,y,['Primera descarga','Segunda descarga','Límite superior'][i],'ink','start',14)
          +txt(S.w-18,y,k*v+' J',c,'end',17);
      });
      out+=energyDisplay(d,v)
        +txt(d?79:403,d?400:163,v+' kg','ink','middle',17)
        +line(d?10:384,d?414:237,S.w-12,d?414:237)
        +txt(d?180:507,d?441:265,'Adrenalina · IV/IO · 1:10.000','clin')
        +g(d?35:399,d?488:307,vial('clin'),1.05)
        +g(d?75:426,d?488:307,syringe(v/30),d?1.06:.8,d?1.15:1.05)
        +txt(d?180:507,d?541:369,fmt(v/100)+' mg = '+fmt(v/10)+' mL','clin','middle',18);
      if(!d)out+=line(372,20,372,378);
      return out;
    },
    metin:({v})=>'<b>'+v+' kg</b> · Primera descarga '+2*v+' J, segunda '+4*v+' J, siguientes ≥'+4*v+' J (zona rayada), como máximo '+10*v+' J y sin superar la dosis del adulto.'+K(1179)+
      '<br>Adrenalina IV/IO '+fmt(v/100)+' mg = '+fmt(v/10)+' mL (1:10.000).'+K(1179)+'<br>Amiodarona para FV/TV sin pulso refractaria '+5*v+' mg o lidocaína '+v+' mg.'+K(1179)
  });


  // Aynı sütundaki olaylar iki kaynağın aynı sıra numaralı şoklarıdır.
  VIZ.rs05c_erc=el=>SEKIL.sahne(el,{
    ...size(410,548,'Orden de descargas y fármacos en el soporte vital pediátrico de la AHA 2015 y del ERC'),
    secenek:choice('Ritmo','Desfibrilable','No desfibrilable'),
    ciz(S,t,p){
      const d=S.dar,shock=!+p.mode;
      const lead=shock?'Ejemplo de FV':'Ejemplo de asistolia';
      let out=g(6,4,monitor(S.w-12,64)+txt(16,37,lead,'screen-ink','start',14)+strip(127,34,S.w-156,shock?'vf':'flat',.79));
      function event(x,y,art,label,c,dy){
        return g(x,y,art)+txt(x,y+dy,label,c,'middle',14);
      }
      for(let i=0;i<2;i++){
        const c=i?'clin':'basic',name=i?'ERC · Nota del Atlas':'AHA 2015',x=d?90+i*180:0,y=d?0:146+169*i;
        const start=i?g(0,-5,lungs(.78),.41):g(0,0,chest(.66),.42);
        const ratio=i?'15:2':'30:2 o 15:2';
        out+=txt(d?x:12,d?94:y-51,name,c,d?'middle':'start',16)
          +event(d?x:77,d?138:y,start,i?'5 ventilaciones':'Compresión',c,51)
          +txt(d?x:77,d?209:y+71,ratio,'ink','middle',14);
        if(shock){
          const labels=i?['4 J/kg','4 J/kg','4 J/kg']:['2 J/kg','4 J/kg','≥4 J/kg'];
          if(d){
            out+=line(x-64,226,x-64,424,c,2);
            labels.forEach((a,j)=>{
              const yy=247+85*j;
              out+=bolt(x-64,yy,!i&&!j?.73:1)+txt(x+8,yy+5,a,c,'middle',16);
              if(!i&&j===1)out+=g(x-32,yy+28,syringe(.55),.28,.43)+txt(x+6,yy+55,'Adrenalina');
            });
            out+=g(x-41,457,syringe(.68),.36,.57)+g(x+53,455,vial(c),.58)
              +txt(x,500,i?['Adrenalina','+ amiodarona']:['Amiodarona','o lidocaína'],'ink','middle',14);
          }else{
            const xs=[224,382,552];
            out+=S.ok([ [144,y],[604,y] ],{renk:c});
            xs.forEach((ox,j)=>{
              out+=oval(ox,y,28,28,'paper',c,1.5)+bolt(ox,y,!i&&!j?.79:1.15)
                +txt(ox,y-38,'Descarga '+(j+1),'muted','middle',14)
                +txt(ox,y+49,labels[j],c,'middle',16);
            });
            if(!i)out+=g(327,y+71,syringe(.6),.22,.41)+txt(387,y+76,'Adrenalina','ink','start',14);
            out+=g(606,y+3,vial(c),.64)+txt(545,y+72,i?'Adrenalina + amiodarona':'Amiodarona / lidocaína','ink','middle',14);
          }
        }else{
          const pos=d?x:471,yy=d?344:y;
          out+=(d?S.ok([ [x,221],[x,274] ],{renk:c}):S.ok([ [145,y],[315,y] ],{renk:c}))
            +g(pos-(d?56:92),yy,vial(c),d?.96:1.25)
            +g(pos-(d?38:62),yy,syringe(.65,c),d?.49:.84,d?1:1.26)
            +txt(pos,yy+66,'Adrenalina',c,'middle',17)
            +txt(pos,d?449:yy-53,i?'Lo antes posible':'En los primeros 2 min','ink','middle',15);
        }
      }
      return out+(d?line(180,80,180,535):line(13,234,625,234));
    },
    metin:p=>(+p.mode?'La AHA recomienda administrar adrenalina en el primer ciclo de RCP con ritmo no desfibrilable.'+K(1179):
      'Según la AHA, se considera administrar adrenalina 0,01 mg/kg tras la segunda descarga y amiodarona 5 mg/kg o lidocaína 1 mg/kg tras la tercera.'+K(1179))+
      ' Según el ERC, '+(+p.mode?'la adrenalina se administra lo antes posible.':'la adrenalina y la amiodarona siguen a la tercera descarga.')+' (Nota del Atlas, no figura en el libro.)'
  });

  // İki saniyelik pencere. Sinüs taşikardisinde PR değişmez, ardışık iki
  // R-R aralığının toplamı seçilen hızdaki iki vuruşla aynı kalır.
  function phaseAt(time,rate,variable){
    const phase=time*rate/60,mod=(phase%2+2)%2;
    return variable?(mod<1.04?mod:mod-1.04):mod%1;
  }
  // Kayan EKG'deki gerçek R tepeleri arasına pergel. Çizgi uzunluğu
  // ekrandaki R-R aralığıdır, tipik hız eşiğinden bağımsızdır.
  function rrMarks(t,rate,variable,span){
    const period=60/rate,first=floor((t-2)/period);
    const peaks=[];
    for(let k=first;k<=t/period;k++){
      const delay=variable&&k%2!==0?.04:0;
      const when=(k+.32+delay)*period;
      if(when>=t-2&&when<=t)peaks.push(16+span*(when-t+2)/2);
    }
    let out='';
    const start=peaks.findIndex(x=>x>59);
    if(start<0)return out;
    for(let j=start;j<min(start+2,peaks.length-1);j++){
      const a=peaks[j],b=peaks[j+1],c=j===start?amber:'screen-ink';
      out+=line(a,24,b,24,c,1.7)+line(a,20,a,37,c,1.3,'3 3')+line(b,20,b,37,c,1.3,'3 3');
      if(b-a>38)out+=txt((a+b)/2,19,'R-R',c,'middle',14);
    }
    return out;
  }
  function ecg(S,t,rate,wide,svt,variable,arrest=false){
    const w=S.w-12,z=w-116,col=wide?amber:light;
    const points=poly(801,i=>{
      const phase=phaseAt(t-2+i/400,rate,variable);
      return [16+z*i/800,74+beat(phase,wide,svt)];
    });
    return g(6,6,monitor(w,122)+txt(17,27,'ECG',col,'start',15)
      +line(w-88,15,w-88,105,'screen-muted',1)
      +txt(w-46,50,rate+'/min',col,'middle',18)
      +txt(w-46,81,arrest?'Sin pulso':wide?'Ancho':svt?'¿TSV?':variable?'¿Sinusal?':'Hay pulso',arrest?amber:'screen-ink','middle',14)
      +(!wide&&!arrest?rrMarks(t,rate,variable,z):'')
      +shape(points,col,'none',2.1)
      +oval(z+16,74+beat(phaseAt(t,rate,variable),wide,svt),3.2,3.2,col));
  }
  // Boyuna kesitte endotel, kas duvarı ve eritrositler. Hız göreli.
  function artery(width,t,good,arrest,beat,unknown=false){
    const h=arrest?10:good?15+beat*5:11+2*beat;
    let out=rect(0,-h,width,h*2,1,'crit-soft');
    for(const side of [-1,1]){
      const count=floor(width/21);
      out+=g(0,0,rect(0,h,width,10,1,muscle)+line(0,h+10,width,h+10,'crit')
        +rep(count,i=>g((i+.5)*width/count,h,oval(0,0,width/count/2,3.2,flesh,'crit',.7)+oval(0,0,3,1.7,'crit'))),1,side);
    }
    out+=rep(good?10:6,i=>{
      const pos=width<100?floor(i/2)*.2+(i%2)*.09:floor(i/2)/(good?5:3)+(i%2)*.12;
      const x=8+((pos+t*(arrest?0:good?.49:.12))%1)*(width-16);
      return cell(x,(i%2?1:-1)*(h-7),width<100?.68:.85);
    });
    if(unknown)return out+txt(width/2,5,'?','ink','middle',18);
    return out+(arrest?shape('M-8 -8L8 8M8 -8L-8 8','crit','none',3):
      shape('M-21 0H-4L-10 -5M-4 0L-10 5','clin','none',2));
  }
  function fork(S,x,y,question,left,right,yes){
    const rx=S.dar?172:183,ry=52;
    let out=shape('M'+x+' '+(y-ry)+'l'+rx+' '+ry+' -'+rx+' '+ry+' -'+rx+' -'+ry+'Z','basic','basic-soft',2)
      +txt(x,y-3,question,'ink','middle',15);
    for(let i=0;i<2;i++){
      const active=!!i!==yes,c=active?'accent':'muted',xx=x+(i?87:-87);
      out+=S.ok([ [x,y+ry],[xx,y+74],[xx,y+102] ],{renk:c,w:active?3:1.4})
        +txt(xx+(i?31:-31),y+94,i?'No':'Sí',c,'middle',14)
        +rect(xx-79,y+105,158,60,9,active?'accent-soft':'paper',active?'accent':'line',active?2.4:1.5)
        +txt(xx,y+131,i?right:left,active?'ink':'muted','middle',14);
    }
    return out;
  }
  VIZ.rs05c_bradi=el=>SEKIL.sahne(el,{
    ...size(406,549,'Perfusión, pulso y decisión sobre la RCP'),
    hareket:true,sure:12,secenek:choice('Tras oxígeno y ventilación','Mala perfusión','Buena perfusión','Bradicardia persistente y mala perfusión','Pérdida del pulso'),
    param:slider('FC',40,100,5,50,'/min'),
    ciz(S,t,p){
      const d=S.dar,good=p.mode==='1',arrest=p.mode==='3',ongoing=p.mode==='2';
      const press=!good&&!arrest&&p.v<60;
      const u=phaseAt(t,p.v,false);
      const b=arrest?0:exp(-(((u-.49)/.14)**2));
      let out=ecg(S,t,p.v,false,false,false,arrest)
        +g(d?70:122,d?220:218,heart(b*(good?1:.4)),d?1.02:1.04)
        +g(d?170:29,d?218:341,artery(d?175:192,t*p.v/60,good,arrest,b))
        +txt(d?257:125,d?171:301,arrest?'Sin pulso':good?'Buena perfusión':'Mala perfusión',good?'clin':'crit')
        +txt(d?257:125,d?282:393,arrest?'Sin flujo':'Flujo relativo','muted','middle',14);
      const question=arrest?['Ritmo organizado','¿Hay pulso?']:['Mala perfusión','y frecuencia &lt;60/min?'];
      const left=arrest?['Valorar la','perfusión']:['RCP',ongoing?'Adrenalina':'Reevaluar'];
      const right=arrest?['Algoritmo de','parada']:good?['Soporte y vigilancia','Oxígeno']:['Soporte respiratorio',ongoing?'Adrenalina':'Tratar la causa'];
      const x=d?180:441,y=d?363:219;
      return out+txt(x,y-64,arrest?'Control del pulso':'Tras O₂ y ventilación','basic')
        +fork(S,x,y,question,left,right,press);
    },
    metin:p=>{
      if(p.mode==='3')return 'Si se pierde el pulso, pase al algoritmo de parada.'+K(1177);
      if(p.mode==='1')return 'Mantenga permeable la vía aérea y proporcione soporte respiratorio, administre oxígeno, vigile y considere consultar a un especialista.'+K(1177);
      return (p.v<60?'Si, pese al oxígeno y la ventilación, persisten la mala perfusión y una frecuencia &lt;60/min, inicie la RCP.':'No se cumple el criterio de compresión: apoye la respiración y trate la causa.')+K(1177)+
        (p.mode==='2'?' En la bradicardia persistente, considere adrenalina 0,01 mg/kg IV/IO, atropina 0,02 mg/kg IV/IO si hay causa vagal o bloqueo AV primario, y la estimulación cardiaca si procede.'+K(1177):'');
    }
  });

  VIZ.rs05c_taki=el=>SEKIL.sahne(el,{
    ...size(401,527,'Taquicardia: ECG, complejo ampliado y límite de frecuencia según la edad'),
    hareket:true,sure:6,secenek:choice('Edad y QRS','Lactante · estrecho','Niño · estrecho','Lactante · ancho','Niño · ancho'),
    param:slider('FC',140,280,10,200,'/min'),
    ciz(S,t,p){
      const d=S.dar,limit=+p.mode%2?180:220,wide=+p.mode>1,svt=!wide&&p.v>=limit;
      const variable=!wide&&!svt,u=phaseAt(t,p.v,variable),c=wide?'warn':svt?'clin':'basic';
      const y=d?254:228,b=exp(-(((u-.49)/.15)**2)),hx=d?60:116;
      let out=ecg(S,t,p.v,wide,svt,variable)
        +g(hx,y-3,heart(b),d?.9:1)
        +txt(hx,d?342:308,wide?'TV probable':svt?'TSV probable':'Sinusal probable',c);
      const x=d?132:246,w=d?213:369,zero=y+4;
      const Q=x+w*(wide?.12:.25),E=x+w*(wide?.69:.42);
      out+=rect(Q,zero-55,E-Q,97,1,c+'-soft')
        +line(x,zero,x+w,zero,'muted',1)
        +shape(poly(201,i=>[x+i*w/200,zero+beat(i/200,wide,svt)*1.38]),c,'none',2.5)
        +line(Q,zero-58,E,zero-58,c,2)+line(Q,zero-64,Q,zero-51,c,2)+line(E,zero-64,E,zero-51,c,2)
        +txt(x+w/2,zero-75,wide?'QRS >0,09 s':'QRS ≤0,09 s',c,'middle',16)
        +txt(x+w/2,zero+62,wide?'QRS monomorfo':svt?'Sin P · R-R fijo':'Con P · R-R variable','ink','middle',14);
      if(variable)out+=link(x+w*.14,zero-9,x+23,zero-32,'P','end');
      const pos=v=>26+(v-100)*(S.w-52)/200,yy=d?437:351;
      if(d)out+=txt(180,381,wide?'Complejo ancho':(limit===220?'Lactante':'Niño')+' · límite típico '+limit+'/min',c,'middle',15);
      out+=fade(wide?.32:1,line(26,yy,pos(limit),yy,'basic',12)+line(pos(limit),yy,pos(300),yy,'clin',12)
        +txt((pos(100)+pos(limit))/2,yy-19,'Sinusal probable','basic')
        +txt((pos(300)+pos(limit))/2,yy-19,'TSV probable','clin')
        +[100,limit,300].map(v=>line(pos(v),yy-10,pos(v),yy+13,'ink',1.4)+txt(pos(v),yy+31,v)).join('')
        +oval(pos(p.v),yy,9,9,'ink','paper',2));
      return out+txt(S.w/2,d?505:396,wide?'La frecuencia solo permite distinguir ambos ritmos si el QRS es estrecho':'FC (/min)','muted','middle',14);
    },
    metin:p=>(+p.mode>1?'Si hay deterioro con QRS ancho, considere la cardioversión sincronizada.':
      p.v>=(+p.mode%2?180:220)?'Si es probable una TSV en un paciente estable, considere una maniobra vagal y después adenosina 0,1 mg/kg.'+K(1178)+' En el paciente inestable, la cardioversión sincronizada comienza con 0,5–1 J/kg.':
      'Es probable una taquicardia sinusal: busque la causa y trátela.')+K(1178)+' Los límites de frecuencia son valores típicos; interprételos junto con la anamnesis y las ondas P.'+K(1178)
  });


  // Isı kontrol ünitesi, gidiş-dönüş hortumu ve sıvı dolaşan ped.
  function blanket(c){
    return rect(0,0,124,86,10,'chip',metal,2)+rect(4,4,116,78,8,'paper',metal)
      +tube('M-13 22H101Q113 22 113 30Q113 38 101 38H19Q10 38 10 46Q10 54 19 54H101Q113 54 113 62Q113 70 101 70H-13',5,c,c+'-soft')
      +line(14,11,108,11,'line',1.3,'3 4')
      +shape('M39 18L46 22L39 26M67 66L60 70L67 74',c,'none',2.5)
      +rect(-7,16,12,12,2,steel,metal)+rect(-7,64,12,12,2,steel,metal);
  }
  function controller(c,range){
    return shape('M27 17V7Q27 2 36 2H91Q101 2 101 8V17',metal,'none',6)
      +rect(3,15,122,146,12,steel,metal,2)
      +rect(8,18,112,131,8,'paper',metal)
      +g(12,23,monitor(104,64)+txt(52,23,'Objetivo °C','screen-ink','middle',14)
        +txt(52,47,range,c==='basic'?mix('basic',36,'screen-ink'):amber,'middle',16))
      +oval(33,109,14,14,steel,metal,2)+oval(33,109,9,9,'paper',metal)
      +line(33,109,c==='basic'?26:39,102,c,3)
      +rep(4,i=>line(60,99+i*6,105,99+i*6,metal,2))
      +rect(21,132,84,8,4,'chip',metal)+line(25,136,100,136,c,3)
      +[17,107].map(x=>rect(x-4,160,8,11,1,metal)+oval(x,173,7,7,metal,'ink')+oval(x,173,3,3,'chip')).join('');
  }
  VIZ.rs05c_isi=el=>SEKIL.sahne(el,{
    ...size(384,518,'Temperatura objetivo tras la RCE y unidad de control térmico'),
    secenek:choice('Objetivo','Normotermia','Hipotermia → normotermia'),param:slider('Tiempo',0,5,.5,0,'día'),
    ciz(S,t,p){
      const d=S.dar,dual=+p.mode,cold=dual&&p.v<2,c=cold?'basic':'accent';
      const range=cold?'32–34':'36–37,5';
      const {X,Y,svg}=axes(36,43,d?305:342,d?196:264,5,31,39,1,1,'Temperatura objetivo (°C)','Día tras la RCE');
      const band=(a,b,lo,hi,col)=>rect(X(a),Y(hi),X(b)-X(a),Y(lo)-Y(hi),2,col+'-soft',col)
        +line(X(a),Y(hi),X(b),Y(hi),col,2);
      let out=svg+band(0,5,38,39,'crit')+txt(X(2.5),Y(38.5)+5,'Fiebre ≥38 °C','crit')
        +band(dual?2:0,5,36,37.5,'accent')
        +(dual?band(0,2,32,34,'basic')+line(X(2),Y(34),X(2),Y(36),'muted',1.8,'4 4'):'')
        +line(X(p.v),Y(31),X(p.v),Y(cold?34:37.5),'ink',1.5,'5 4')
        +oval(X(p.v),Y(cold?33:36.75),7,7,'ink','paper',2);
      const x=d?15:415,y=d?316:33;
      if(d)out+=line(8,300,352,300);
      else out+=line(397,15,397,363);
      const route=d?'M122 102C166 102 143 50 180 50M122 135C171 135 144 98 180 98':
        'M118 107C191 107 2 185 8 235Q8 254 30 254M119 131C205 131 -50 302 30 302';
      const px=d?193:43,py=d?28:232;
      out+=g(x,y,tube(route,5,metal,c+'-soft')+controller(c,range)+g(px,py,blanket(c))
        +txt(px+62,py+108,'Almohadilla de control térmico','muted','middle',14));
      if(d)out+=txt(266,489,fmt(p.v)+' día',c,'middle',17);
      else out+=g(594,60,thermometer(cold))+txt(592,227,fmt(p.v)+' día',c,'middle',15);
      return out;
    },
    metin:p=>'En el momento seleccionado, el objetivo es '+(+p.mode&&p.v<2?'32–34':'36–37,5')+' °C.'+K(1180)
  });
  function thermometer(cold){
    const c=cold?'basic':'accent',y=cold?91:34;
    return rect(-9,0,18,125,9,'paper',metal,2)+oval(0,124,16,16,'paper',metal,2)
      +line(0,10,0,124,'line',6)+line(0,y,0,124,c,6)+oval(0,124,11,11,c)
      +rep(13,i=>line(12,9+8*i,i%3?18:24,9+8*i,'muted',1.5))
      +shape('M-22 '+(y-5)+'l9 5 -9 5Z',c,c);
  }

  // Hava yolu önden. Üstte supraglottis, altta trakea ve iki ana bronş.
  function airway(S,t,mode,u){
    const partial=mode===0,above=mode===3,below=mode===4,free=below&&u>.8;
    const travel=S.clamp((u-.7)/.3,0,1);
    const x=partial?-11:below?33*travel:0;
    const y=below?123+96*min(1,u/.7)+20*travel:above?61-52*u:61;
    const ventilation=partial||free;
    const breath=ventilation?.5-.5*cos(t*PI):0;
    const branch='M0 80V211Q0 219 -10 225L-45 247M0 210Q0 219 10 225L45 247';
    let out=g(0,217,lungs(breath,free?0:breath,false,false),1.47,1.35)
      +shape(branch,'crit','none',44)+shape(branch,flesh,'none',41)
      +shape(branch,metal,'none',33)+shape(branch,'basic-soft','none',29)
      +rep(11,i=>g(0,102+i*10,shape('M-20 -2Q0 5 20 -2L20 3Q0 10 -20 3Z',metal,steel,1.2)))
      +[1,-1].map(side=>g(0,0,rep(3,i=>g(13+i*11,226+i*7,line(0,-16,0,16,metal,2),1,1,32)),side,1)).join('')
      +shape('M-33 23Q-44 53 -28 85L-19 105Q0 113 19 105L28 85Q44 53 33 23Q0 10 -33 23Z','crit',muscle,1.8)
      +shape('M-24 21Q-34 42 -16 89L-15 105Q0 110 15 105L16 89Q34 42 24 21Z',metal,'basic-soft')
      +shape('M-39 48L-22 55L-17 81L-29 90Q-41 73 -39 48ZM39 48L22 55L17 81L29 90Q41 73 39 48Z',metal,steel,2)
      +shape('M-24 75L-7 86L-19 94Z M24 75L7 86L19 94Z','crit','paper',1.7)
      +shape('M-22 9Q0 -2 22 9Q15 27 5 35L2 45H-2L-5 35Q-15 27 -22 9Z','crit',flesh)
      +shape('M-14 12Q0 6 14 12M0 13V33','crit','none',1.2)
      +shape('M-21 95Q0 102 21 95L20 103Q0 111 -20 103Z',metal,steel);
    if(above)out+=g(0,y,forceps());
    const entry=[ [0,28],...(partial?[ [12,46],[13,63],[9,74] ]:[]) ];
    if(ventilation){
      for(const side of free?[-1]:[-1,1]){
        const path=entry.concat([ [0,86],[0,212],[side*50,247],[side*85,293] ]);
        out+=S.ok(path,{renk:'clin',w:2.7})+S.akis(path,t,{n:8,hiz:.47,r:4,renk:'clin'});
      }
    }else if(!above)out+=S.ok([ [0,18],[0,below?y-19:41] ],{renk:'crit',w:2.6});
    if(below)out+=shape('M0 116V210L34 237','warn','none',2,'4 6');
    return out+g(x,y,food(),partial?.67:below?.84:1);
  }
  function food(){
    return shape('M-13 -11Q-5 -20 6 -16Q19 -12 18 2Q18 18 1 18Q-16 18 -18 4Q-19 -6 -13 -11Z','warn',mix('warn',72),2)
      +shape('M-11 -5Q-7 -13 3 -11','warn-soft','none',3)+oval(8,7,4,3,'warn');
  }
  function forceps(){
    return shape('M-19 9Q-28 -10 -13 -21L-52 -46L-90 -44M19 9Q28 -10 13 -21L-46 -56L-87 -58',metal,'none',5)
      +shape('M-18 9Q-26 -8 -13 -20M19 9Q26 -9 13 -20','paper','none',2)
      +oval(-99,-44,12,7,'none',metal,4)+oval(-96,-62,12,7,'none',metal,4)+oval(-49,-51,4,4,steel,metal);
  }

  // Ayrı optik bakışta ses kıvrımları ve rima glottidis.
  function scope(mode,u){
    const above=mode===3,below=mode===4;
    let out=oval(0,0,86,86,glass,metal,3)+oval(0,0,79,79,muscle,'screen',2)
      +shape('M0 -58C-20 -45 -47 6 -47 36Q-40 56 0 47Q40 56 47 36C47 6 20 -45 0 -58Z','crit',mix('crit',27,'screen'),2)
      +rep(4,i=>g(0,12*i-8,shape('M-'+(15+i*6)+' 0Q0 11 '+(15+i*6)+' 0',mix('crit',44,'screen-ink'),'none',3)));
    for(const s of [-1,1])out+=g(0,0,
      shape('M0 -56Q31 -49 54 -4Q68 18 56 37Q37 42 34 24Q21 -22 0 -56Z','crit',flesh)
      +shape('M1 -54Q20 -38 42 25L29 39Q17 -6 1 -54Z',rib,'paper',1.5)
      +oval(37,41,17,14,muscle,'crit')+oval(37,39,10,8,flesh)
      +shape('M54 -29L63 -9M47 -17L52 -5M23 -47L32 -40','crit','none',1.3),s,1);
    out+=shape('M-56 -33Q0 -90 56 -33Q0 -60 -56 -33Z','crit','warn-soft',1.5);
    if(below&&u<.77)out+=g(0,15,food(),.75-.6*u);
    if(!below){
      const scale=mode===0?1:above?1.5:2;
      const cy=above?4-35*u:4;
      out+=g(mode===0?-20:0,cy,food(),scale);
      if(above)out+=g(0,cy,shape('M-26 8Q-42 -11 -19 -27L-18 -44M26 8Q42 -11 19 -27L18 -44',metal,'none',6));
    }
    return out;
  }
  VIZ.rs05c_yabanci=el=>SEKIL.sahne(el,{
    ...size(409,552,'Posición del cuerpo extraño, laringoscopia y vía aérea permeable'),
    hareket:true,sure:5,secenek:choice('Obstrucción','Tos o sonidos','Sin sonido, responde','Sin respuesta','Por encima de las cuerdas','Por debajo de las cuerdas'),
    ciz(S,t,p){
      const m=+p.mode,d=S.dar,u=S.clamp((t-.35)/3,0,1),x=d?179:204,y=d?61:68,z=d?.87:.94;
      const sx=d?83:510,sy=d?467:147;
      const open=m===0||m===4&&u>.8;
      const title=['Obstrucción parcial','Obstrucción completa','Sin respuesta','Pinza de Magill','Movimiento distal'][m];
      let out=g(x,y,airway(S,t,m,u),z)
        +(m===3?link(x+14*z,y+(61-52*u)*z,x+67,y+9,'Cuerpo extraño'):link(x+14*z,y+14*z,x+67,y+9,'Epiglotis'))
        +link(x-15*z,y+85*z,x-65,y+78,'Cuerdas vocales','end')
        +link(x-18*z,y+135*z,x-65,y+130,'Tráquea','end')
        +link(x+5*z,y+218*z,x+78,y+118,'Carina')
        +link(x-37*z,y+239*z,x-105,y+154,'Bronquio','end')
        +txt(d?(m===3?350:180):510,d?21:26,title,'ink',d&&m===3?'end':'middle',17)
        +g(sx,sy,scope(m,u),d?.84:1.12);
      const tx=d?259:510,ty=d?401:278;
      out+=txt(tx,ty,'Laringoscopia','muted')
        +txt(tx,ty+28,open?'Pasa aire':m===4?'Por debajo de las cuerdas':m===3?'Por encima de las cuerdas':'No pasa aire',open?'clin':'warn','middle',16);
      if(m===2)out+=g(tx-52,ty+80,chest(.5-.5*cos(t*10)),.34)
        +txt(tx+40,ty+67,['30 compresiones','Inspeccionar la vía','2 ventilaciones'],'crit','middle',14);
      else if(m===3)out+=g(tx+42,ty+111,forceps(),.93);
      else{
        const width=d?140:187,half=width/2;
        const trace=poly(121,i=>{
          const sample=t-(120-i)/60;
          const clear=m===0||m===4&&sample>.35+.8*3;
          return [-half+width*i/120,clear?-22*sin(PI*sample)**2:0];
        });
        out+=g(tx,ty+85,line(-half,0,half,0,'line',2)+shape(trace,open?'clin':'crit','none',2.5)+txt(0,23,'Flujo de aire','muted','middle',14));
      }
      return out;
    },
    metin:p=>['Vigile al niño que puede toser o emitir sonidos, sin intervenir.','El libro describe golpes en la espalda o compresiones abdominales en el niño que responde (para el lactante, véase la distinción por edad más abajo).','Tras 30 compresiones, inspeccione la vía aérea e intente 2 ventilaciones; repita si la obstrucción persiste.','Si en la laringoscopia ve el cuerpo extraño por encima de las cuerdas, intente extraerlo con la pinza de Magill.','Intentar empujar distalmente el cuerpo extraño que está por debajo de las cuerdas puede permitir la oxigenación y la ventilación mientras se prepara la vía aérea avanzada.'][p.mode]+K(1180)
  });


  // Miyokart hücresinin zarında kanal proteini ve iyonlar.
  function channel(){
    let out=rect(-96,-32,192,64,8,mix('crit',9));
    for(const side of [-1,1]){
      out+=g(0,0,rep(18,i=>{
        const x=-85+i*10;
        if(Math.abs(x)<26)return '';
        return shape('M'+(x-2)+' 0v11l2 6M'+(x+2)+' 0v11l2 6',rib,'none',1.5)
          +oval(x,19,4.5,4.5,'warn-soft',rib,1);
      }),1,side);
      out+=g(0,0,shape('M11 -17C4 -24 8 -36 22 -32C38 -28 27 -15 28 -5Q30 14 32 24Q24 36 10 28C5 23 14 11 10 3Q8 -6 11 -17Z','clin',mix('clin',38),2)
        +shape('M18 -22Q24 -10 20 9L22 24','clin-soft','none',4)
        +oval(13,7,6,6,'clin-soft','clin'),side,1);
    }
    return out+[-69,-37,-5,35,58,82].map((x,i)=>oval(x,-40-i%2*10,4,4,'basic')).join('')
      +oval(0,-17,4,4,'basic')+line(0,-37,0,-24,'basic',2)+line(-8,4,8,4,'crit',4)
      +oval(-41,42,4,4,'basic')+oval(14,41,4,4,'basic')+oval(78,36,4,4,'basic');
  }
  function family(degree){
    const symbol=(x,y,male,kind)=>{
      const on=degree===kind,c=!kind?'crit':on?'accent':'muted';
      const fill=on?'accent-soft':!kind?'crit-soft':'paper';
      return g(x,y,(on?oval(0,0,23,23,'accent-soft'):'')
        +(male?rect(-14,-14,28,28,1,fill,c,on?3:2):oval(0,0,14,14,fill,c,on?3:2))
        +(!kind?line(-21,21,21,-21,'crit',3.5):''));
    };
    let out=shape('M33 24H123M237 24H327M78 24V58M282 24V58M33 100V58H123V100H237V58H327V100M180 100V163M83 202V163H277V202M180 163V202','muted','none',2.2);
    [33,123,237,327].forEach((x,i)=>{
      out+=symbol(x,24,i%2===0,2)+symbol(x,100,i<2,i===0||i===3?2:1)
        +txt(x,140,['Tío','Padre','Madre','Tía materna'][i],(i===0||i===3?2:1)===degree?'accent':'muted','middle',14);
    });
    return out+symbol(83,202,true,1)+symbol(180,202,true,0)+symbol(277,202,false,1)
      +txt(83,241,'Hermano','muted','middle',14)+txt(180,241,'Niño fallecido','crit','middle',14)+txt(277,241,'Hermano','muted','middle',14);
  }
  VIZ.rs05c_soy=el=>SEKIL.sahne(el,{
    ...size(433,559,'Estudio genético en tres generaciones y proporción de canalopatías en la autopsia'),
    secenek:choice('Parentesco','Primer grado','Segundo grado'),
    ciz(S,t,p){
      const d=S.dar,degree=+p.mode+1;
      const x=d?180:185,y=d?30:38;
      let out=txt(x,20,degree===1?'Madre, padre y hermanos':'Abuelos, tío paterno y tía materna','accent')
        +g(x-180,y,family(degree));
      const cx=d?245:506,cy=d?345:199;
      const hx=d?53:501,hy=d?342:73;
      out+=g(hx,hy,heart(.12),d?.77:.83)
        +g(cx,cy,channel(),d?.94:1.07)
        +txt(cx,cy+(d?64:74),'Canal iónico','clin')
        +(d?line(90,hy+27,145,cy+10,'muted',1.4,'4 4')+line(90,hy-9,145,cy-12,'muted',1.4,'4 4'):
          line(517,91,450,148,'muted',1.4,'4 4')+line(532,91,565,148,'muted',1.4,'4 4')+line(376,27,376,281));
      const top=d?435:312,pos=v=>25+v*(S.w-50)/25;
      out+=txt(S.w/2,top,'Canalopatía en la muerte súbita cardiaca','ink','middle',16);
      [ [2,10,'Lactante y niño','basic'],[14,20,'Adulto joven','clin'] ].forEach(([lo,hi,name,c],i)=>{
        const yy=top+35+i*45;
        out+=line(pos(0),yy,pos(25),yy,'chip',6)+line(pos(lo),yy,pos(hi),yy,c,9)
          +oval(pos(lo),yy,5,5,'paper',c,2)+oval(pos(hi),yy,5,5,'paper',c,2)
          +txt(d?180:pos((lo+hi)/2),yy-12,name+' · '+lo+'–'+hi+'\x25',c,'middle',14);
      });
      return out+[0,5,10,15,20,25].map(v=>txt(pos(v),top+108,v+'\x25','muted','middle',14)).join('');
    },
    metin:p=>(+p.mode?'Los abuelos, el tío paterno y la tía materna representan a los familiares de segundo grado.':'La madre, el padre y los hermanos representan el primer grado.')+K('1180–1181')+' En ambos grupos se recomienda realizar un análisis genético para detectar una canalopatía no diagnosticada.'+K('1180–1181')
  });


  // Üstten iki hemisfer. Elektrotlar ve kablolar yalnız bağlantı şemasıdır.
  function cortex(){
    const half='M5 -99C22 -110 49 -95 53 -81Q75 -75 77 -54Q94 -40 87 -19Q100 0 89 22Q92 44 76 55Q73 75 54 80Q42 105 13 101Q2 100 3 79L2 44Q-2 15 4 -4L2 -51Q0 -87 5 -99Z';
    const gyri=[
      'M5 -81Q20 -74 24 -86M14 -63Q24 -73 45 -63Q63 -52 74 -54',
      'M52 -80Q38 -83 36 -66M9 -36C13 -61 46 -45 37 -25Q18 -8 22 -30',
      'M84 -21C70 -34 52 -14 55 -43M71 -43L66 -27',
      'M4 -4C18 -9 24 8 41 -9Q48 -17 50 -27M87 -16Q64 -18 62 1',
      'M4 22C12 4 32 34 42 10Q53 -4 72 10Q84 17 87 9',
      'M19 15Q34 0 25 -4M11 48Q20 25 39 39Q54 48 65 30Q71 19 87 27',
      'M63 29Q47 29 49 14M4 73Q12 54 29 58Q37 58 40 40',
      'M75 50Q57 47 50 64Q39 84 29 70Q17 66 11 83',
      'M52 80Q40 74 33 88M68 61Q58 62 58 71'
    ];
    let out=oval(0,1,103,116,bone,rib,2)+oval(0,1,97,110,'basic-soft',metal);
    for(const s of [-1,1])out+=g(0,0,shape(half,mix('crit',62),flesh,1.7)
      +gyri.map(path=>shape(path,mix('crit',59),'none',2.4)+g(0,-2,shape(path,'warn-soft','none',1.6))).join('')
      +shape('M2 -91Q8 -44 3 -7T4 94','crit','none',1.5),s,1);
    return out;
  }
  function electrode(x,y,c){
    return oval(x,y,9,9,'paper',metal,1.6)+oval(x,y,5.3,5.3,c,'muted')+oval(x-1,y-2,1.8,1.8,'paper');
  }
  function stimulusIcon(on){
    const c=on?'accent':'muted';
    return shape('M-26 -8H-16L-4 -20V20L-16 8H-26Z',c,on?'accent-soft':'chip',2)
      +shape('M3 -8Q10 0 3 8M10 -14Q23 0 10 14M18 -20Q37 0 18 20',c,'none',on?3:1.8);
  }
  function eegPanel(w,h,t,mode,elapsed){
    const left=22,right=w-16,span=right-left,row=(h-55)/4;
    const tags=['Continuo y reactivo','Discontinuo','Isoeléctrico'];
    let out=monitor(w,h)+txt(17,28,'EEG','screen-ink','start',16)
      +txt(w-18,28,tags[mode],light,'end',15);
    if(elapsed<=4){
      const x=right-span*elapsed/4;
      out+=fade(.13,rect(x,36,min(1.3,elapsed)*span/4,h-52,0,amber))
        +line(x,36,x,h-16,amber,2,'5 3')+txt(84,28,'Estímulo',amber,'start',14);
    }
    for(let i=0;i<4;i++){
      const y=37+(i+.5)*row;
      const wave=poly(481,j=>{
        const past=(480-j)/120,u=t-past,age=elapsed-past;
        const react=mode===0&&age>=0&&age<1.3;
        const level=mode===2?0:mode===1?burstEnvelope(u):react?1.65:1;
        const a=u*(react?69:43)+i;
        const signal=5*sin(a)+3*cos(a*.41+i)+2*sin(a*1.73)+1.6*cos(3*a+i);
        return [left+span*j/480,y+level*signal];
      });
      out+=line(left,y,right,y,'screen-muted',.7)
        +oval(13,y,3.6,3.6,i%2?amber:light)
        +shape(wave,i%2?amber:light,'none',1.6);
    }
    return out;
  }
  function burstEnvelope(t){
    return min(1,max(0,4*sin(4*t)))*1.32;
  }
  VIZ.rs05c_eeg=el=>{
    let stimulus=null,now=0,mode=0;
    const button=document.createElement('button');
    button.type='button';
    button.className='btn ghost';
    button.textContent='Aplicar estímulo';
    let redraw;
    const stop=SEKIL.sahne(el,{
      ...size(385,536,'Cerebro, conexión de electrodos y cuatro canales de EEG'),
      hareket:true,sure:8,secenek:choice('EEG','Continuo y reactivo','Discontinuo','Isoeléctrico'),
      ciz(S,t,p){
        // Duraklatılmış kayıtta uyarandan önceki ve sonraki izi tek karede karşılaştır.
        redraw=()=>{
          const svg=el.querySelector('.sk-svgw svg');
          if(svg)svg.innerHTML=this.ciz(S,t,p);
        };
        if(mode!==+p.mode){mode=+p.mode;stimulus=null;}
        button.disabled=mode===1;
        now=t;
        const elapsed=stimulus===null?Infinity:(t-stimulus+8)%8;
        if(elapsed>4)stimulus=null;
        const d=S.dar,x=d?104:116,y=d?116:154,z=d?.87:1;
        const mx=d?4:261,my=d?244:12,w=d?352:373,h=d?283:347;
        let out=g(x,y,cortex(),z);
        const nodes=[ [-38,-64],[43,-43],[-49,23],[33,69] ];
        nodes.forEach(([dx,dy],i)=>{
          const a=x+dx*z,b=y+dy*z,c=i%2?'accent':'clin';
          const ex=d?mx+40+i*32:mx,ey=d?my:my+37+(i+.5)*(h-55)/4;
          const path=d?'M'+n(a)+' '+n(b)+'C'+n(a-34)+' '+n(b+29)+' '+ex+' 214 '+ex+' '+ey:
            'M'+n(a)+' '+n(b)+'C'+n(a+52)+' '+n(b-17)+' '+(ex-35)+' '+ey+' '+ex+' '+ey;
          out+=shape(path,'paper','none',4)+shape(path,c,'none',2)+electrode(a,b,c);
        });
        const ux=d?281:120,uy=d?103:314;
        out+=g(mx,my,eegPanel(w,h,t,mode,elapsed))
          +g(ux,uy,stimulusIcon(elapsed<1.3))
          +txt(ux,uy+44,mode===1?'Estímulo apagado':elapsed<4?(mode===2?'Sin respuesta':'Con respuesta'):'Estímulo',elapsed<4?'accent':'muted');
        if(d)out+=txt(279,35,'Electrodos')+line(239,43,153,74,'muted',1.4);
        else out+=txt(113,21,'Electrodos');
        return out;
      },
      metin:p=>'En los primeros 7 días, este patrón se asocia a un resultado neurológico '+(+p.mode?'malo':'mejor')+' al alta.'+K(1181)+' No puede ser por sí solo un criterio de decisión.'+K(1181)
    });
    button.onclick=()=>{
      if(mode===1)return;
      const running=el.querySelector('.sk-oyn[aria-pressed="true"]');
      if(running&&!window.VIZ_YARDIM.RM)stimulus=now;
      else{
        stimulus=now-1.2;
        if(redraw)redraw();
      }
    };
    el.querySelector('.sk-alt').appendChild(button);
    const reset=e=>{
      if(e.target.closest('[data-s], .sk-bas'))stimulus=null;
    };
    el.addEventListener('click',reset,true);
    return ()=>{el.removeEventListener('click',reset,true);button.onclick=null;redraw=null;stop();};
  };
})();
