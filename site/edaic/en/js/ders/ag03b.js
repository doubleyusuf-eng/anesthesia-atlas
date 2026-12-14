/* Ağrı 03b · K8 C2 s. 1064–1076. Anatomik kesitler ve cihazlar ölçekli değildir. */
(function () {
  'use strict';
  const { VIZ, SEKIL } = window;
  const boyut = { vb:[640,344], vbDar:[360,558] };
  const {sin,cos,PI} = Math;
  const sec = (ad,liste) => ({id:'kip',ad,liste:liste.map((ad,i)=>({ad,d:String(i)}))});
  const dizi = (n,f) => Array.from({length:n},(_,i)=>f(i)).join('');
  const sayi = n => String(Math.round(n*10000)/10000);
  const N = n => Math.round(n*10)/10;
  const renk = c => /^(none|paper|ink|line|chip|muted|accent|basic|clin|warn|crit|ok)(-soft)?$/.test(c)
    ? SEKIL.renk(c) : 'var(--ag03b-'+c+')';
  const g = (x,y,s,r=0,k=1,ky=k) => '<g transform="translate('+N(x)+' '+N(y)+') rotate('+r+') scale('+k+' '+ky+')">'+s+'</g>';
  const op = (a,s) => '<g opacity="'+a+'">'+s+'</g>';
  const yol = (d,c='ink',w=1.6,f='none',a=1) =>
    '<path d="'+d+'" fill="'+renk(f)+'" stroke="'+renk(c)+'" stroke-width="'+w+'" opacity="'+a+'" stroke-linejoin="round" stroke-linecap="round"/>';
  const oval = (x,y,a,b,f,c='none',w=1.5) =>
    '<ellipse cx="'+N(x)+'" cy="'+N(y)+'" rx="'+N(a)+'" ry="'+N(b)+'" stroke="'+renk(c)+'" fill="'+renk(f)+'" stroke-width="'+w+'"/>';
  const daire = (x,y,r,f,c,w) => oval(x,y,r,r,f,c,w);
  const kutu = (x,y,w,h,r,f,c='none',sw=1.5) =>
    '<rect x="'+N(x)+'" y="'+N(y)+'" width="'+N(w)+'" height="'+N(h)+'" rx="'+r+'" fill="'+renk(f)+'" stroke="'+renk(c)+'" stroke-width="'+sw+'"/>';
  const hat = (x,y,u,v,c='line',w=1.4) => yol('M'+x+' '+y+'L'+u+' '+v,c,w);
  const yazi = (S,x,y,s,c='ink',a='middle',stil='b') => S.t(x,y,s,{a,c:stil,renk:renk(c),lh:18});
  const ufak = (S,x,y,s,c='muted',a='middle') => yazi(S,x,y,s,c,a,'k b');
  const iri = (S,x,y,s,c='ink',a='middle') => yazi(S,x,y,s,c,a,'buyuk');
  function kilavuz(S,x,y,ad,px,py,a='start',c='ink') {
    // Alttaki etiketlerde çizgi metnin üstünde biter.
    const alt=py<y-8, dy=alt?-15:5, ux=x+Math.min(88,ad.length*6)*(a==='end'?-1:1);
    const d='M'+x+' '+(y+dy)+'H'+N(ux)+'L'+px+' '+py;
    return yol(d,'paper',3,'none',.65)+yol(d,'muted',1.2)+
      daire(px,py,3,'ink','paper',1)+ufak(S,x,y,ad,c,a);
  }
  const cift = (S,sol,sag,sonuc,c='clin') => {
    // Her iki çizim de 320 × 254. Dar ekranda başlıklar kendi kesitleriyle taşınır.
    const d=S.dar, k=d?1.015:1;
    return g(d?17.6:0,d?1:28,sol,0,k)+g(d?17.6:320,d?264:28,sag,0,k)+
      hat(12,S.h-34,S.w-12,S.h-34)+iri(S,S.w/2,S.h-10,sonuc,c);
  };
  const halka = (x,y,r,oran,c,w,bas=-90) =>
    '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" transform="rotate('+bas+' '+x+' '+y+')" fill="none" stroke="'+renk(c)+'" stroke-width="'+w+'" stroke-dasharray="'+(2*PI*r*oran)+' '+(2*PI*r+1)+'"/>';
  const boru = (d,w,duvar,ic) => yol(d,duvar,w+3)+yol(d,ic,w)+g(0,-w*.19,yol(d,'white',w*.18,'none',.52));
  const alyuvar = (x,y,r,a) => g(x,y,oval(0,0,r,r*.68,'muscle','red',1)+oval(0,0,r*.48,r*.31,'pink'),a);
  function damar(en,ven=false) {
    const c=ven?'blue':'red',ic=ven?'vein':'rose',n=Math.floor(en/22);
    let s=kutu(0,0,en,50,3,ic,c,1.7)+kutu(0,8,en,34,1,ven?'glass':'crit-soft',c,1);
    for(const y of [8,42]) s+=dizi(n,j=>oval((j+.5)*en/n,y,9,2.8,ic,c,.7)+oval((j+.5)*en/n,y,3,1.4,c));
    return s+dizi(n,j=>alyuvar((j+.5)*en/n,25+6*sin(j*2),6,j%2?22:-19));
  }
  // Aksiyel kesitte korpus, pediküller, laminalar, sinir kökleri ve dural kese.
  function omur(kateter=true) {
    let s=yol('M-37 -27Q-35 -40 -24 -42H24Q35 -39 37 -27L32 -5Q39 4 60 -3Q70 -5 67 4Q65 9 45 12L31 21Q25 35 12 36L7 56Q0 66 -7 56L-12 36Q-25 35 -31 21L-45 12Q-65 9 -67 4Q-70 -5 -60 -3Q-39 4 -32 -5Z','rim',1.8,'bone')+
      oval(0,-21,34,22,'peach','rim')+oval(0,-22,30,17,'bone','rim',.9)+
      dizi(9,j=>hat(-21+j*5,-30+sin(j)*4,-19+j*5,-13+cos(j)*3,'skin',1.1))+
      yol('M-29 6Q0 -6 29 6Q24 32 0 34Q-24 32 -29 6Z','rim',1.4,'fat');
    for(const m of [-1,1])s+=g(0,0,
      oval(31,16,9,6,'bone','rim')+hat(24,20,38,12,'rim')+
      boru('M6 15Q21 10 35 5L55 -12M41 -1L57 5',4,'rim','fat')+
      oval(33,6,6,4,'nerve','rim',1),0,m,1);
    s+=oval(0,15,22,15,'glass','steel')+oval(0,14,13,10,'peach','rim')+
      yol('M0 13Q-12 4 -8 13L-10 19Q-6 21 0 16Q6 21 10 19L8 13Q12 4 0 13Z','muscle',.8,'rose');
    if(kateter)s+=boru('M55 54Q37 32 14 30Q3 32 -9 29',4,'blue','white')+daire(-9,29,2,'teal');
    return s;
  }
  function enjektor(kesir=1,c='teal',sivi='fluid') {
    // Piston ve renkli sütun birlikte hareket eder. Sütun yalnız göreli paydır.
    const x=207-131*kesir;
    return kutu(17,-5,x-15,10,2,'metal','steel')+hat(19,-2,x,-2,'white',2)+
      kutu(10,-22,9,44,3,'metal','steel')+
      yol('M60 -24H208Q218 -24 222 -8H239V8H222Q218 24 208 24H60Z','steel',1.8,'white')+
      yol('M'+x+' -20H207Q215 -20 220 -4H234V4H220Q215 20 207 20H'+x+'Z',c,1,sivi)+
      kutu(x-12,-21,13,42,3,'case','screen')+hat(x-7,-18,x-7,18,'grey',2)+
      kutu(53,-32,7,64,3,'metal','steel')+kutu(232,-10,22,20,3,'glass','steel')+
      kutu(254,-5,19,10,1,'grey','steel')+dizi(4,j=>hat(235+j*5,-7,235+j*5,7,'steel',1))+
      yol('M273 -1H303L299 1H273Z','steel',1,'metal')+
      dizi(21,j=>hat(81+j*6,-22,81+j*6,j%5?-16:-10,'case',1.2))+
      hat(68,14,211,14,'white',2.5)+hat(81,23,209,23,'grey',1.8);
  }
  function kapsul(c='blue',acik=false) {
    return yol('M-23 -13H23A13 13 0 0 1 23 13H-23A13 13 0 0 1 -23 -13Z','steel',1.6,'white')+
      yol('M-23 -12H0V12H-23A12 12 0 0 1 -23 -12Z',c,1,c)+
      (acik?dizi(11,j=>daire(5+(j%4)*6,Math.floor(j/4)*6-6,2.4,j%2?'nerve':c)):'')+
      yol('M-30 -6Q-26 -9 -19 -9H-6','white',2.5,'none',.8)+
      yol('M-30 7Q-26 10 -20 10H21Q29 10 31 6','grey',2.2,'none',.6)+hat(1,-11,1,11,'steel',1);
  }
  function sise(c='blue',surup=false) {
    return kutu(-24,-62,48,30,6,'glass','steel')+
      yol('M-23 -46C-23 -31 -44 -39 -44 -12V51Q-44 64 -32 64H32Q44 64 44 51V-12C44 -39 23 -31 23 -46Z','steel',2,'white')+
      yol('M-39 -15Q-9 -23 12 -16T39 -15V53Q39 60 30 60H-32Q-39 60 -39 52Z',surup?'rim':'grey',1,surup?'fat':'glass')+
      (!surup?dizi(7,j=>g((j%3-1)*22+4,50-Math.floor(j/3)*23,kapsul(c),j*64,.36)):'')+
      kutu(-45,-8,90,46,3,'white','steel')+kutu(-44,-7,88,8,1,c)+
      yol('M-32 -14Q-34 -26 -21 -28M-35 40V51Q-35 55 -30 55','white',4)+
      kutu(-30,-69,60,24,4,c,'case')+dizi(11,j=>hat(-25+j*5,-65,-25+j*5,-51,'white',1.3))+
      hat(-27,-46,27,-46,'case',3)+hat(-32,29,32,29,c,2);
  }
  function yama() {
    return kutu(-59,-41,118,85,12,'grey','steel')+kutu(-61,-44,118,85,12,'bone','rim')+
      kutu(-50,-35,96,65,7,'peach','rim',1)+
      dizi(8,j=>dizi(5,k=>daire(-41+11.5*j,-26+k*12,2,'skin')))+
      yol('M-59 -6L-47 -9M-59 1L-47 -2M-59 8L-47 5','rim',1)+
      yol('M9 41Q39 33 57 -6Q50 26 34 41Z','rim',1.3,'skin')+
      yol('M9 41Q23 26 20 10Q43 16 57 -6Q43 34 9 41Z','steel',1.4,'white');
  }

  // Pompa kasasının önünde ekran ve tuşlar, saydam kapak altında kaset ve çıkış.
  function pompa(S,t,ad,deger,alt,hiz=.18,dugme=false,durum='teal') {
    let s=yol('M83 20V7Q83 -2 94 -2H164Q176 -2 176 7V20','case',11)+
      yol('M83 19V7Q83 -2 94 -2H164Q176 -2 176 7V19','grey',6)+
      kutu(36,14,197,198,19,'steel','case',2)+kutu(26,10,198,197,18,'metal','case',2)+
      kutu(30,14,190,112,15,'steel','grey',2)+kutu(40,23,170,66,8,'case','grey',2)+
      kutu(45,28,160,56,5,'screen','case')+
      (ad ? ufak(S,56,46,ad,'glass','start')+iri(S,56,72,deger,'mint','start') :
        yol('M60 44H92V50H124V56H156V62H188','mint',5)+yol('M60 70H190','grey',2))+
      kutu(178,37,17,9,1,'none','mint',1)+hat(197,40,197,43,'mint',2)+dizi(3,j=>kutu(180+j*5,39,3,5,0,'mint'))+
      dizi(2,j=>kutu(47+j*109,96,47,22,7,'case')+kutu(47+j*109,94,47,21,6,'metal','case')+
        g(70+j*109,104,yol('M-5 -3L0 3L5 -3','case',2.6),180*j))+
      daire(125,106,14,'case')+daire(125,104,12,'white','grey',2)+daire(125,104,8,'metal','steel',1)+
      hat(124,103,129,98,'steel',2)+kutu(37,129,176,66,7,'grey','steel')+
      kutu(45,133,160,57,5,'glass','case')+
      yol('M50 153Q84 147 123 152T200 151V184H50Z','teal',1,'fluid')+
      dizi(8,j=>hat(61+j*18,135,61+j*18,j%2?141:146,'steel',1.2))+
      yol('M51 174V138H116M167 185H201V166','white',3,'none',.8)+
      (alt?ufak(S,125,175,alt,'case'):'')+kutu(29,146,10,33,3,'steel','case')+
      kutu(206,142,15,39,3,'metal','case')+dizi(4,j=>hat(210,151+j*6,217,151+j*6,'steel'))+
      kutu(48,201,29,14,3,'grey','steel')+kutu(55,211,15,12,2,'metal','steel');
    const hatlar=[ [62,223],[62,229],[58,235],[51,237],[6,237] ];
    s+=boru(S.d(hatlar),7,'steel','glass')+S.akis(hatlar,t,{n:3,hiz,renk:'ag03b-teal',r:2.8});
    if(dugme)s+=boru('M232 74C253 72 244 105 245 164S286 229 283 164',4,'case','steel')+
      kutu(224,65,15,18,3,'grey','case')+dizi(3,j=>hat(229+j*4,68,229+j*4,80,'case'))+
      yol('M264 143L257 88C249 41 315 40 309 88L301 143Q299 170 283 170Q266 170 264 143Z','case',2,'metal')+
      yol('M265 99L270 143Q272 156 280 159','white',4)+daire(283,84,23,'steel','white',2)+
      daire(283,84,17,durum,'case')+yol('M272 78Q278 69 288 72','white',2.5)+
      dizi(4,j=>hat(273,122+j*6,293,122+j*6,'grey',2));
    return s;
  }
  // Aynı zaman eksenini kullanan iki kanal. İzler ölçü veya doz ölçeği taşımaz.
  function monitor(S,kanallar,kisa=false) {
    let s=kutu(40,181,238,13,5,'case','steel')+kutu(5,3,310,185,17,'steel','case',2)+
      kutu(5,1,306,180,15,'case','grey',2)+kutu(13,9,289,150,9,'screen','steel',1.5)+
      dizi(15,j=>hat(24+19*j,16,24+19*j,153,'grid',.65))+
      dizi(9,j=>hat(19,21+16*j,296,21+16*j,'grid',.65))+
      hat(15,84,300,84,'steel',1)+
      dizi(6,j=>kutu(23+j*28,165,23,8,3,j===0?'teal':'steel','grey',1))+
      dizi(5,j=>hat(215+j*6,165,215+j*6,173,'screen',2))+
      daire(267,170,7,'screen','grey',1)+hat(267,169,270,165,'white',1)+daire(289,169,3,'mint');
    // Dolaşım kesitine yer açarken ekranın yalnız kasası ve ızgarası sıkışır.
    const oran=kisa ? .78 : 1;
    if(kisa)s=g(0,0,s,0,1,oran);
    kanallar.forEach(([ad,c,f,not],i)=>{
      const y=(18+i*70)*oran, h=kisa?22:35;
      const pts=Array.from({length:161},(_,j)=>[23+j*1.66,y+55*oran-h*f(j/160)]);
      s+=ufak(S,23,y+12,ad,c,'start')+ufak(S,291,y+12,not,'white','end')+
        yol(S.d(pts),c,2.4)+daire(...pts[160],3.6,c,'screen',1);
    });
    return s;
  }

  // Torakal ve lomber segmentlerin arkadan görünümü. Lomber korpuslar daha geniştir.
  function omurga(S,aralik,kateter=true) {
    const merkez=aralik.map(([x,y])=>[x,y]);
    let s=boru(S.d(merkez),23,'rim','bone')+
      yol(S.d(merkez),'skin',16)+yol(S.d(merkez),'bone',8);
    for(let j=0;j<aralik.length;j++){
      const [x,y,k,aktif]=aralik[j], c=aktif?'teal':'rim',dolgu=aktif?'fluid':'bone';
      let v=kutu(-21,-11,42,24,7,'glass','steel',1)+
        yol('M-23 -8Q0 -14 23 -8L25 6Q0 14 -25 6Z','rim',1.2,'bone');
      for(const m of [-1,1])v+=g(0,0,
        boru('M8 7Q24 13 35 8L55 1M42 6L56 11',3.5,aktif?'teal':'rim',aktif?'fluid':'fat')+
        oval(30,9,6,3,aktif?'teal':'nerve',c,1)+
        yol('M4 -6Q14 -14 20 -7L36 -10Q48 -9 42 -3L23 2Q19 11 11 6L3 10Z',c,1.2,dolgu)+
        oval(17,-4,6,5,dolgu,c,1)+hat(12,0,21,-2,c,1)+
        yol('M22 -4L36 -7','white',1.6),0,m,1);
      s+=g(x,y,v+yol('M-12 -5Q0 -10 12 -5L6 5L4 14Q0 18 -4 14L-6 5Z',c,1.4,dolgu)+
        yol('M-7 -4Q-1 -6 3 -4M0 1V10','white',2),0,k,S.dar?1.14:k);
    }
    if(kateter) {
      const etkin=aralik.filter(v=>v[3]);
      if(etkin.length){
        const [x,y]=etkin[Math.floor((etkin.length-1)/2)];
        s+=boru('M7 '+(y+29)+'Q29 '+(y+31)+' '+(x-32)+' '+(y+13)+'T'+(x-2)+' '+(y+10),5,'blue','white')+
          daire(x-2,y+10,3,'blue','white',1)+kutu(3,y+22,18,14,3,'glass','blue');
      }
    }
    return s;
  }

  // Akciğer hacmi ve frenik kubbeler aynı soluk fazıyla yer değiştirir.
  function akciger(S,faz,derinlik,etiket=true) {
    const u=(1+sin(faz))/2*derinlik,z=N(21*u);
    const sag='M137 79C133 40 113 15 95 19C58 26 36 81 26 120Q13 161 19 191Q22 200 37 194Q81 169 124 179C153 171 146 147 138 123Z';
    const sol='M183 72C187 32 207 9 230 21C267 36 288 100 299 159Q308 205 290 196Q252 175 219 180Q210 177 214 165C222 120 180 123 183 72Z';
    let s=yol(sag,'deep',2,'pink')+yol(sol,'deep',2,'pink')+
      yol('M20 190Q33 147 75 108L128 179Q79 167 37 194Q24 200 20 190Z','muscle',1.2,'rose')+
      yol('M75 108L130 103Q133 143 141 151Q140 170 128 179Z','deep',1.2,'skin')+
      yol('M29 109Q82 115 130 103M75 110Q104 144 128 179','deep',1.6)+
      yol('M215 135Q264 118 283 98C302 156 314 211 288 194Q250 176 218 180Q211 173 215 165Z','muscle',1.4,'rose')+
      yol('M205 120Q261 110 282 94','deep',1.7)+
      yol('M36 103Q66 22 99 25M230 28Q257 39 278 100','white',4,'none',.65);
    const yollar=[
      ['M160 8V66',20],['M160 65Q140 84 110 100M160 65L223 95',13],
      ['M115 98L88 78L92 45M88 78L57 89M110 98L76 127L55 161M109 99L118 144L107 161',8],
      ['M218 92L214 64L233 44M214 64L205 48M222 96L250 123L244 160M248 123L270 151',8],
      ['M91 56L77 50M90 69L110 51M71 84L66 71M75 127L43 133M60 154L38 163M60 154L66 170M117 135L96 135M117 144L133 153',4],
      ['M226 51L239 62M215 69L249 78L251 65M249 78L261 85M237 111L247 92L260 90M258 135L278 128M270 151L285 160M244 150L231 159M246 140L257 167',4]
    ];
    // Pulmoner damarlar bronşların arkasında seyreder.
    for(const m of [1,-1])s+=g(160,0,
      yol('M-20 104Q-63 89 -74 46M-44 96Q-63 135 -105 150M-56 120L-62 161M-59 73L-92 69','blue',3.1)+
      yol('M-23 109Q-58 109 -98 100M-59 107L-87 153M-70 104L-88 85','red',2.6)+
      yol('M-75 143L-89 162M-96 100L-109 111M-60 106Q-64 83 -50 61M-69 117L-103 120','red',1.35)+
      yol('M-82 138L-112 135M-86 142L-94 176M-84 70L-79 54M-98 147L-123 152','blue',1.3),0,m,1);
    s+=yol('M115 109Q120 140 109 166M120 127L132 143M224 121L230 151L241 166','red',2);
    for(const [d,w] of yollar)s+=yol(d,'steel',w+2.6);
    for(const [d,w] of yollar)s+=yol(d,'white',w);
    s+=dizi(7,j=>yol('M150 '+(8+7*j)+'q10 4 20 0','grey',2.2));
    for(const pts of [ [ [160,7],[160,65],[110,99],[76,127],[55,161] ],
      [ [160,7],[160,65],[222,95],[249,123],[270,151] ] ]){
      // Parçacıklar inspiryum sonunda aynı yoldan geri döner.
      for(let j=0;j<5;j++)s+=daire(...S.boyunca(pts,(j+u)/5),derinlik>.5?3.1:2.3,'blue');
    }
    const kubbe='M15 '+(202+z)+'Q77 '+(158+z)+' 160 '+(194+z)+'Q236 '+(161+z)+' 305 '+(204+z);
    const lifler=dizi(2,j=>dizi(16,k=>{
      const f=(k+.5)/16,v=1-f;
      const x=j?160+145*f:15+145*f;
      const y=z+(j?194*v*v+322*v*f+204*f*f:202*v*v+316*v*f+194*f*f);
      return hat(x-1,y-2,x+1,y+3,'deep',1);
    }));
    const resim=g(0,0,s,0,1,1+z/190)+boru(kubbe,9,'deep','muscle')+op(.63,lifler);
    if(!etiket)return resim;
    return resim+
      kilavuz(S,4,28,'Bronchus',81,80)+kilavuz(S,315,28,'Trachea',164,35,'end')+
      kilavuz(S,82,246,'Diaphragm',113,188+z,'start','crit');
  }

  // Kesi tablosundaki örnek ameliyatın organı, düzey ekseninden ayrı bir alanda.
  // İnsetler girişim yolunu veya çıkarılacak doku miktarını tarif etmez.
  function mide() {
    const dis='M103 4L103 22Q106 35 114 26C125 1 163 2 177 28C195 60 183 108 145 133Q98 165 58 125Q41 106 30 117Q20 123 26 143L6 150C-10 112 18 87 43 90Q69 96 77 86C90 75 90 52 84 36L81 4';
    const ic='M89 4L93 33C101 59 96 82 80 95Q70 106 39 98C17 95 5 116 13 144L19 142Q8 108 30 106Q47 103 70 126C99 154 153 129 166 96C188 41 155 0 129 23C114 44 97 44 96 23L96 4';
    return yol(dis,'deep',2.8,'rose')+yol(ic,'muscle',2,'peach')+
      yol('M79 107C112 87 89 74 115 45Q127 31 140 36Q155 40 159 57C165 100 112 136 79 107Z','rim',1.9,'skin')+
      dizi(5,j=>g(68+j*9,113+j*3,yol('M0 0q5 -8 16 -6t11 -14t11 -15t11 -13t4 -21','muscle',3.3)+
        yol('M0 -1q6 -9 15 -6t11 -14t11 -15t11 -13t4 -21','bone',1.2),j*2-5))+
      yol('M103 29Q114 36 121 22Q138 -2 165 18M52 127Q91 174 151 136Q179 118 190 76','red',3.7)+
      yol('M80 143L85 132M108 150L111 134M137 143L134 130M165 125L156 115M180 102L169 95','red',2.1)+
      yol('M118 26Q146 -11 177 33','white',3.4,'none',.67);
  }
  function bobrek() {
    const kabuk='M113 62C143 36 110 -3 68 6C11 17 -5 81 24 126C55 172 118 146 108 112Q105 101 97 96Q87 79 113 62Z';
    let s=yol(kabuk,'deep',3,'muscle')+
      yol('M99 51C128 28 88 6 60 20C23 38 12 78 32 116Q57 153 94 127Q107 116 88 101Q67 78 99 51Z','deep',1.5,'skin')+
      yol('M89 54Q59 45 52 75Q47 96 78 109L90 98Q75 74 95 65Z','rim',1.6,'fat')+
      yol('M85 64Q79 79 88 92L107 102Q130 116 126 149H137Q140 96 112 88Q99 85 98 69Z','rim',2,'bone');
    for(const [x,y,a] of [ [86,33,5],[58,38,-35],[40,60,-65],[36,86,-104],[51,113,-139],[80,122,-175] ]){
      s+=g(x,y,yol('M-12 -8Q0 -16 12 -8L2 16H-2Z','deep',1.4,'muscle')+
        dizi(4,j=>hat(-7+j*5,-7,-2+j,11,'pink',1.2))+
        yol('M-6 13Q0 20 6 13L4 21L0 27L-4 21Z','rim',1,'bone'),a);
    }
    return s+boru('M177 54Q147 46 107 69L91 61M104 68L87 86',8,'red','rose')+
      boru('M178 76Q150 69 109 79L91 73',10,'blue','vein')+
      oval(178,76,3,5,'blue','case',1)+oval(177,54,3,4,'red','deep',1)+
      yol('M25 48Q37 16 74 11','pink',4);
  }
  function kolon() {
    const yolak='M26 120Q19 88 21 40Q20 18 38 23Q77 45 125 30C170 13 166 23 164 69Q162 103 142 104Q119 103 116 124L117 144';
    let s=boru(yolak,30,'deep','pink')+
      yol('M15 131Q3 146 23 150Q30 149 28 142','deep',5)+
      yol('M25 36Q63 59 79 74Q111 48 149 38M80 74L115 123','rim',4)+
      boru('M83 50L81 78M81 61Q70 53 54 49M81 62Q108 53 112 42M81 74Q49 66 28 94M80 75Q97 88 136 90',3.5,'red','rose');
    const keseler=[ [25,121,0],[22,105,0],[21,86,0],[20,67,0],[21,46,0],[26,26,34],
      [45,27,-64],[62,33,-81],[80,36,-86],[99,36,84],[119,32,77],[138,26,69],
      [157,23,-41],[165,41,0],[165,61,0],[161,80,14],[151,99,48],[133,105,68],[119,119,16] ];
    for(const [x,y,a] of keseler)s+=g(x,y,
      yol('M-12 -8Q-21 1 -11 11Q0 15 12 10Q22 1 13 -9','muscle',2.3,'skin')+
      yol('M-11 -6Q-16 0 -10 6','bone',3),a);
    return s+yol(yolak,'deep',2.6,'none',.67)+g(0,-2,yol(yolak,'white',2,'none',.5));
  }
  function cerrahiAlan(S,i) {
    if(i===0)return g(-59,-42,akciger(S,0,.26,false),0,.37);
    if(i===4)return g(-53,-43,diz(),0,.36);
    return g(-51,-42,[mide,bobrek,kolon][i-1](),0,.55);
  }
  // Beyin sapı, serebellum, spinal kanal ve kökler. Hareket yalnız yayılım yönünü gösterir.
  function noraks(S,t,uzak) {
    let s=yol('M139 69Q158 93 146 110Q132 125 139 155L140 241H177V150L187 77Z','steel',2,'glass')+
      yol('M146 77Q167 93 146 116L150 240H164V112L187 87Z','rim',1.6,'bone');
    for(let j=0;j<6;j++){
      const y=127+19*j;
      s+=g(157,y,boru('M-4 0L-29 7M7 0L31 7',3,'rim','fat')+
        yol('M-23 -6H-14V5H-24Q-32 2 -36 9H-45L-31 -3Z','rim',1.3,'bone')+
        kutu(21,-8,40,15,4,'bone','rim')+hat(29,-5,31,3,'skin',2)+hat(53,-6,51,3,'skin',2));
    }
    s+=yol('M121 78Q145 92 142 100Q132 105 141 114L149 134H164L170 108Q190 98 189 72Z','rim',1.7,'skin')+
      yol('M68 74C47 48 80 9 113 14Q137 -2 155 11Q183 3 202 17Q227 15 237 40C261 67 228 89 202 81Q177 80 165 91L124 83Q93 102 68 74Z','deep',1.8,'pink')+
      yol('M75 58Q86 43 99 53T127 51T144 66M83 31Q96 27 101 38L121 33Q139 33 136 17M155 13Q170 29 154 42T169 61L202 57Q220 60 221 46M200 18Q192 42 177 34M241 52Q211 40 216 28M81 84Q82 65 112 72T155 73','muscle',2.3)+
      oval(199,96,34,21,'skin','deep')+dizi(5,j=>yol('M174 '+(87+5*j)+'q21 7 50 0','deep',1))+
      boru('M22 212H90Q112 212 121 198T141 190',6,'blue','white')+
      kutu(17,201,28,22,4,'glass','steel')+dizi(4,j=>hat(21+5*j,203,21+5*j,221,'steel'))+
      S.akis([ [142,190],[141,149],[141,122],[148,111],[150,93] ].slice(0,uzak?5:2),t,{n:uzak?9:4,hiz:uzak ? .19 : .4,r:3.5,renk:'clin'})+
      kilavuz(S,6,107,'Brainstem',152,105)+kilavuz(S,309,149,'CSF',171,163,'end')+
      kilavuz(S,4,181,'Catheter',76,211,'start','basic');
    if(uzak)s+=S.ok([ [94,176],[94,127] ],{renk:'clin',w:3})+daire(151,102,18,'none','teal',2.5);
    return s;
  }

  // Yüzeyden derine kesit. Kıl folikülü, ter bezi, dermal damar ağı ve yağ lobülleri.
  function cilt(iltihap=false) {
    let s=yol('M4 42Q41 38 84 44T162 43T241 41T316 43V157H4Z','rim',1.4,'peach')+
      dizi(2,k=>dizi(13,j=>{
        const x=16+24*j,y=125+20*k+sin(j*5)*2;
        return oval(x,y,11.5,10,'fat','rim',.8)+oval(x-3,y-2,6,5,'bone')+oval(x+7,y+3,2,3,'rim');
      }))+
      yol('M4 42Q41 38 84 44T162 43T241 41T316 43V59'+
        'q-6 -8 -13 1q-7 7 -13 0'.repeat(12)+'V42Z','rim',1.3,iltihap?'rose':'skin')+
      yol('M5 45Q41 41 84 47T162 46T241 44T315 46','bone',2.6)+
      dizi(25,j=>oval(14+12*j,52+2*sin(j*.52),4,2.6,'rim'))+
      dizi(11,j=>g(12+27*j,74+j%3*9,yol('M0 0q6 -6 15 -1t11 0','skin',2)+oval(11,-2,3,1.4,'rim'),j%2?-15:18));
    for(let j=0;j<2;j++){
      const c=j?'blue':'red',ic=j?'vein':'rose';
      s+=boru('M9 '+(103+j*7)+'q44 -8 75 1t80 0t75 0t69 1',3.5,c,ic);
      s+=dizi(5,k=>g(13+k*65+6*j,103+j*7,
        yol('M0 0Q12 -7 6 -18T'+(j?-2:4)+' '+(-32-j*7),c,1.6)));
    }
    for(const [x,a] of [ [60,-18],[189,19] ]){
      s+=g(x,44,yol('M-5 0L-9 43Q-9 61 2 57Q10 57 7 39L4 0','deep',1.3,'pink')+
        oval(0,45,6,10,'muscle')+dizi(4,j=>oval(8+5*(j%2),19+6*Math.floor(j/2),4,5,'fat','rim',1))+
        yol('M-1 45Q1 -10 -9 -30Q5 -9 2 45Z','case',1,'case'),a);
    }
    const bez='M258 44q-7 6 0 12t0 12t0 11c-32 12 20 34 15 10s-35 5 -15 10s20 -28 2 -19s15 22 6 4';
    return s+boru(bez,2.6,'rim','bone')+
      (iltihap?oval(116,50,39,17,'rose','red',2)+dizi(9,j=>daire(86+7*j,48+7*sin(j*2),3.6,'pink','red',1)):'');
  }
  function basil(x,y,a=0,k=1) {
    return g(x,y,yol('M-9 0Q-15 -7 -18 0T-26 4','red',1.3)+
      kutu(-10,-5,22,10,5,'pink','red',1.7)+yol('M-6 0L-3 -2L1 2L5 -1','red',1.4)+
      daire(8,0,1,'deep'),a,k);
  }
  function lokosit(x,y,a) {
    return g(x,y,daire(0,0,13,'white','muscle',1.2)+
      yol('M-6 -7Q0 -10 1 -5Q8 -7 9 0Q8 5 4 4Q3 12 -4 9Q-8 5 -5 1Q-11 -2 -6 -7Z','blue',1,'vein')+
      dizi(5,j=>daire(10*cos(j),10*sin(j),1,'rose')),a);
  }
  function buyutec(i) {
    let s=boru('M224 169L286 227',21,'case','steel')+
      yol('M233 169L246 181','metal',8)+daire(155,114,103,'metal','steel',2)+
      daire(155,114,96,'peach','case',2);
    if(!i){
      s+=g(155,114,yol('M-90 -30H90V30H-90Z','steel',1.4,'glass')+
        kutu(-94,-16,188,32,1,'white','blue')+hat(-85,0,85,0,'vein',3)+
        dizi(5,j=>basil(-65+30*j,-39,j%2?18:-20))+
        dizi(4,j=>basil(-42+30*j,40,-20+j*10))+basil(-19,-61,-42)+basil(16,-54,9),22);
    }else if(i===1){
      s+=yol('M69 75Q146 47 241 76L249 108Q182 97 138 111Q79 125 60 106Z','deep',1.3,'rose')+
        dizi(8,j=>oval(78+22*j,92+5*cos(j),10,7,'pink','red',1.2))+
        g(74,121,damar(162),-2)+lokosit(112,117,4)+lokosit(168,118,50)+lokosit(133,181,32);
    }else{
      s+=yol('M90 105Q80 50 129 64T189 53Q236 64 217 114T194 169Q132 201 98 160Q69 139 90 105Z','red',4,'fat')+
        dizi(9,j=>lokosit(154+66*cos(.7*j),113+62*sin(.7*j),40*j))+
        dizi(6,j=>basil(132+23*(j%3),89+j*10,j*53,.8));
    }
    return s+yol('M82 62Q104 29 141 28','white',4,'none',.78)+daire(155,114,96,'none','steel',2);
  }

  // Periferik sinirde dış kılıf, fasiküller, miyelinli lifler ve epinöral damarlar.
  function sinir() {
    let s=yol('M62 67L205 16C271 -8 325 114 272 150L124 222Z','rim',2,'fat')+
      yol('M89 81Q103 59 225 21Q292 37 288 115L151 179Z','none',0,'bone')+
      dizi(9,j=>yol('M122 '+(85+14*j)+'Q189 '+(59+13*j)+'  '+(257+27*sin(j/3))+' '+(35+14*j),'rim',1.2,'none',.55))+
      boru('M108 159Q165 107 215 111T282 91M195 110Q219 86 232 84',3.5,'red','rose')+
      boru('M124 175Q159 137 190 139T279 119',3.8,'blue','vein')+
      yol('M189 19Q230 9 249 35Q295 91 262 152L230 169Q266 96 223 46Q210 30 189 29Z','teal',1.7,'fluid',.83)+
      g(94,145,oval(0,0,80,85,'fat','rim',2)+oval(0,0,74,80,'bone','rim',1.5),-22);
    for(const [x,y,k] of [ [62,111,.88],[119,106,.85],[57,171,.88],[120,172,1.13] ]){
      s+=g(x,y,oval(0,0,29,31,'skin','rim',1.6)+oval(0,0,26,28,'fat','rim',1)+
        dizi(10,j=>{
          const a=j*PI/5,b=j%2?19:17;
          return daire(b*cos(a),b*sin(a),5,'white','rim',.9)+daire(b*cos(a),b*sin(a),2.4,'nerve');
        })+daire(0,0,8,'white','rim')+daire(0,0,4,'nerve'),12,k);
    }
    return s+oval(91,138,5,7,'red','deep')+oval(102,136,6,5,'vein','blue')+
      dizi(4,j=>daire(81+j*6,211+3*sin(j),3,'fat','rim',.8));
  }
  // Karın duvarında lif yönleri farklı üç kas katı. İki derin tabaka arasındaki plan açılır.
  function tap() {
    let s=g(2,0,cilt(),0,1,.42);
    for(let j=0;j<3;j++){
      const y=[71,114,187][j];
      s+=g(5,y,yol('M0 0Q90 -7 157 0T310 0V35Q238 42 157 35T0 35Z','deep',1.7,'rose')+
        yol('M1 6Q80 -1 158 6T309 6M1 30Q90 23 158 30T309 30','muscle',2)+
        (j===2?dizi(6,k=>yol('M4 '+(5+5*k)+'q90 -6 154 0t147 0','deep',1)):
          dizi(27,k=>g(13+10.8*k,17-3*sin(k*.24),
            yol('M-10 -13Q-3 -11 10 13Q-2 11 -10 -13Z','deep',.8,'muscle')+
            hat(-7,-9,6,9,'pink',1.2),0,j?-1:1,1))));
    }
    return s+yol('M9 163Q93 146 162 154T311 163Q244 186 157 178T9 163Z','teal',1.7,'fluid')+
      boru('M24 165Q103 154 150 166T278 167',5,'rim','fat')+dizi(5,j=>daire(122+18*j,162+3*sin(j),3,'nerve'));
  }
  function diz() {
    // Önden protez kesiti, femoral kalkan ve tibial tabla.
    return yol('M113 4Q116 61 83 87C49 118 68 157 114 150L152 136L187 150Q249 165 227 94Q195 59 195 4','rim',2,'bone')+
      yol('M131 4Q140 58 104 91L150 100L206 92Q171 59 177 4','skin',1.5,'peach')+
      dizi(7,j=>yol('M'+(113+j*11)+' 58q-11 19 -9 42m-7 -24l17 17','skin',1.4))+
      yol('M76 161L222 162L197 202L188 239H112L105 203Z','rim',2,'bone')+
      yol('M97 170L202 170Q170 202 174 239H127Q130 199 97 170Z','skin',1.7,'peach')+
      yol('M77 94Q101 79 120 100L149 111L182 100Q220 77 231 99L237 134Q221 161 181 149L151 134L121 149Q70 164 63 130Z','case',2,'grey')+
      yol('M75 119Q81 90 110 103L141 118L122 141Q61 158 75 119ZM159 118L190 102Q217 91 225 124Q226 154 185 142Z','steel',2,'metal')+
      yol('M82 121Q88 102 106 109M184 112Q211 95 217 125','white',4)+
      yol('M75 147Q105 160 130 145L150 139L170 145Q200 160 224 147V164H75Z','steel',1.6,'glass')+
      yol('M72 164H227V172H166L157 226H142L133 172H72Z','case',1.8,'grey')+
      hat(79,168,222,168,'white',2)+hat(142,177,148,215,'white',2)+
      dizi(2,j=>g(150,0,yol('M-61 66C-124 88 -99 121 -105 159Q-102 188 -62 208L-79 172Q-95 111 -61 66Z','teal',1.5,'fluid')+
        dizi(7,k=>daire(-83-12*sin(k*.6),84+17*k,3.2,'teal','white',1)),0,j?-1:1,1));
  }

  // Blisterin folyolu gözleri ve soyulan yama, ilaç yolunu belirtir.
  function blister(c) {
    let s=kutu(-64,-41,128,86,9,'grey','steel')+kutu(-66,-44,128,86,9,'metal','steel')+
      dizi(4,j=>hat(-56,-33+j*20,52,-33+j*20,'white',.8))+
      dizi(12,j=>hat(-54+9*j,-39,-54+9*j,37,'grey',.6));
    for(let j=0;j<6;j++)s+=g(-41+40*(j%3),-21+40*Math.floor(j/3),
      oval(0,0,23,15,'glass','grey')+g(0,0,kapsul(c),0,.51)+
      yol('M-18 -6Q-12 -14 3 -12','white',2),-32);
    return s;
  }
  function takvim(S,gun) {
    let s=kutu(12,35,298,172,10,'grey','steel',2)+kutu(8,30,298,171,9,'white','steel')+
      kutu(9,31,296,41,7,'case')+hat(9,71,305,71,'case',3)+
      iri(S,157,59,'Regular use','white');
    for(let j=0;j<7;j++){
      const x=31+42*j,aldi=j<gun;
      s+=daire(x,37,4,'screen','grey',1)+boru('M'+(x-5)+' 28v-8q5 -10 10 0v15',4,'steel','metal')+
        kutu(x-18,82,35,87,4,aldi?'glass':'white',aldi?'blue':'grey',1)+
        ufak(S,x,105,j+1,'case')+hat(x-14,113,x+14,113,'grey',1)+
        (aldi?daire(x,140,13,'teal')+yol('M'+(x-7)+' 140l5 6 9 -13','white',3):daire(x,140,11,'white','grey'))+
        hat(x-17,184,x+15,184,aldi?'teal':'metal',6);
    }
    return s+iri(S,160,243,gun===7?'One week completed':'Less than one week',gun===7?'clin':'warn');
  }
  // Silindirik şırınganın önündeki doğrusal ölçek bir hacim kalibrasyonu değildir.
  function surucu(S,pay,deger) {
    const x=248-1.77*pay;
    let s=kutu(8,62,304,157,16,'steel','case',2)+kutu(5,58,300,152,14,'metal','case',2)+
      kutu(14,70,281,71,9,'case','grey')+kutu(20,76,173,59,6,'screen','steel')+
      ufak(S,31,96,'Basal share (%)   '+pay,'glass','start')+iri(S,31,122,deger,'mint','start')+
      dizi(6,j=>kutu(203+30*(j%3),80+26*Math.floor(j/3),24,21,4,'grey','screen')+
        kutu(203+30*(j%3),78+26*Math.floor(j/3),24,20,4,j===5?'fluid':'white','steel'))+
      yol('M210 88H220M240 88H250M245 83V93M271 113L275 118L281 109','case',2)+
      kutu(18,150,273,44,7,'steel','case')+hat(30,172,280,172,'metal',11)+hat(30,169,280,169,'white',2)+
      kutu(65,154,186,35,2,'white','case')+
      kutu(x,157,249-x,29,2,'fluid','teal',1)+kutu(x-10,156,10,31,2,'case')+
      kutu(49,165,x-58,13,2,'metal','steel')+hat(52,168,x-13,168,'white',2)+
      kutu(38,153,17,39,4,'grey','case')+kutu(247,162,26,20,4,'glass','case')+
      kutu(262,157,13,30,2,'metal','steel')+hat(275,172,312,172,'case',8)+hat(275,172,312,172,'glass',4)+
      dizi(21,j=>hat(71+j*8.85,155,71+j*8.85,j%5?160:164,'steel',1.2))+
      hat(82,184,242,184,'white',2);
    return s+yol('M'+x+' 191l-6 9h12Z','case',1,'case')+
      hat(71,211,71,228,'muted')+hat(159.5,211,159.5,228,'muted')+
      ufak(S,71,245,'100%')+ufak(S,159.5,245,'50%');
  }

  // Oral ölçü kaşığı, iğnesiz venöz kanül ve sinir kesiti.
  function kasik() {
    return yol('M-17 -26C-16 -49 19 -49 19 -26Q22 -7 7 5L10 62Q0 75 -9 62L-6 5Q-24 -8 -17 -26Z','steel',2,'glass')+
      oval(1,-21,15,21,'white','steel')+oval(1,-19,12,15,'fat','rim')+
      yol('M-7 -19Q-8 -29 2 -30M-3 10V56','white',2.4);
  }
  function kanul() {
    return g(6,73,damar(161,true))+
      yol('M48 15Q26 12 26 30V82Q27 96 50 92L75 69L102 91Q126 93 125 78V29Q125 12 100 16L75 37Z','teal',1.4,'fluid',.85)+
      boru('M7 44H56Q91 44 104 76L114 95H151',6,'steel','white')+
      kutu(8,33,30,22,3,'glass','steel')+kutu(32,29,13,30,3,'grey','steel')+
      dizi(4,j=>hat(11+5*j,35,11+5*j,53,'steel'))+kutu(48,28,52,33,6,'fluid','teal')+
      daire(75,43,19,'white','teal')+daire(75,43,14,'teal')+
      yol('M66 40Q69 32 78 34','white',2)+daire(40,79,4,'white','teal')+daire(114,27,4,'white','teal');
  }

  // Yalnızca farinksin iç yapıları. Posterior duvar sağda, dil kökü solda.
  function farinks(S,t,i) {
    const kapali=i!==0,b=kapali?242:N(188+4*sin(2*t));
    let s=yol('M236 16Q234 82 242 136L246 229H276V16Z','deep',1.7,'pink')+
      yol('M256 17L266 227M246 18L256 226','muscle',3)+
      dizi(5,j=>g(268,17+42*j,kutu(0,0,44,36,6,'bone','rim')+
        kutu(5,35,34,8,2,'glass','steel',1)+dizi(5,k=>hat(7+7*k,5,11+7*k,29,'skin',1.2))))+
      yol('M91 33Q142 29 170 42Q204 55 193 99Q185 105 180 94Q174 70 158 66L91 64Z','deep',1.7,'pink')+
      yol('M91 33Q136 30 164 42L166 55L91 54Z','rim',1.5,'bone')+
      yol('M157 62Q177 63 188 91','muscle',3)+
      dizi(6,j=>yol('M'+(103+10*j)+' 37l-3 12','skin',1.3))+
      dizi(12,j=>g(244+j*.45,24+j*17,yol('M-3 0l7 8 7 -5','rose',1.4)+oval(-2,7,1.6,3.9,'muscle')))+
      yol('M23 121C39 76 104 85 153 107C179 117 '+b+' 100 '+b+' 139Q'+b+' 162 172 195L154 231L18 227Z','deep',2,'rose')+
      yol('M24 122Q45 97 91 99T153 114Q'+(b-32)+' 124 '+(b-12)+' 137','pink',6)+
      dizi(8,j=>yol('M'+(31+j*13)+' 215Q'+(69+j*11)+' 136 '+N(56+(b-71)*j/8)+' '+(109+j*5),'muscle',2))+
      yol('M24 216Q41 173 53 182T89 187Q108 181 153 217L149 227L24 223Z','muscle',1.5,'pink')+
      yol('M27 213Q57 174 67 192T121 201M29 219Q64 189 76 202T133 214','muscle',1.4)+
      yol('M164 229Q203 214 185 184Q185 164 198 175Q228 214 187 229Z','teal',2,'fluid')+
      yol('M193 181Q209 204 184 228','white',2.6);
    const ust=[ [110,16],[161,16],[192,22],[212,38],[218,63],[218,94],[218,109] ];
    const akim=kapali?ust:ust.concat([ [218,147],[224,189],[228,228] ]);
    if(i===2)s+=boru('M10 17H94Q109 17 110 24',8,'teal','white')+
      S.akis([ [10,17],[95,17] ],t,{renk:'ag03b-teal',n:5,r:3,hiz:.35})+ufak(S,11,46,'O₂','clin','start');
    for(const j of [-1,0,1]){
      const noktalar=akim.map(([x,y],n)=>[x+(n>1?j*6:0),y+(n<3?-j*6:0)]);
      const ilerleme=kapali?(sin(t*2)+1)*.04:(1+sin(t*2))*.15;
      for(let k=0;k<8;k++)s+=daire(...S.boyunca(noktalar,(k/8+ilerleme)%1),2.8,i===2?'clin':'basic');
    }
    if(kapali)s+=yol('M240 125Q244 133 241 150','red',5)+
      S.ok([ [192,137],[231,137] ],{renk:'ag03b-red',w:3})+S.ok([ [268,137],[248,137] ],{renk:'ag03b-red',w:3});
    return s+kilavuz(S,5,77,'Palate',168,59)+
      ufak(S,82,163,'Tongue base','case')+kilavuz(S,138,247,'Epiglottis',198,191,'end')+
      ufak(S,313,249,kapali?'Collapse':'Open lumen',kapali?'crit':'basic','end');
  }
  function kalp(t,atak) {
    const b=(1+sin(t*5))/2, k=1-b*(atak ? .07 : .17);
    const s=boru('M-34 -71V-24M-37 43V-4',12,'blue','vein')+
      boru('M14 4Q-10 -50 13 -61Q49 -79 50 -32V22M12 -60L8 -80M24 -64L25 -84M35 -60L43 -77',10,'red','rose')+
      boru('M23 -15L65 -30M23 -10L68 -13',7,'red','pink')+
      yol('M-37 -36Q-57 -24 -47 13C-42 40 9 68 31 64C57 48 59 -12 34 -36Q10 -45 -5 -35Q-26 -46 -37 -36Z','deep',2,'muscle')+
      boru('M-12 8Q-6 -18 -7 -39Q-15 -49 -53 -45M-7 -38L46 -46',9,'blue','vein')+
      yol('M-37 -30Q-49 -15 -40 2Q-22 6 -15 0L-16 -28Q-24 -37 -37 -30Z','blue',2,'vein')+
      yol('M7 -29Q-1 -16 7 -6Q23 -1 39 -10Q42 -33 23 -34Z','deep',2,'pink')+
      g(-16,25,yol('M-24 -14L5 -16Q18 0 27 27Q-12 15 -24 -14Z','blue',2,'vein'),0,k)+
      g(25,24,yol('M-20 -20L16 -24Q22 11 0 27Q-13 9 -20 -20Z','deep',2,'pink'),0,k)+
      yol('M-40 6L-27 11L-14 5M5 0L18 6L39 -5','white',3)+
      yol('M-33 18Q-18 39 9 47M45 5Q46 39 30 50','pink',2.2);
    return s+alyuvar(22,-65,3.8,0)+alyuvar(50,-26,3.8,90);
  }

  function pankreas() {
    // Duodenumun C kıvrımı içinde baş, dalağa uzanan lobüle gövde ve kuyruk.
    const kontur='M50 121C38 103 48 79 67 80Q76 64 98 74Q106 61 126 74Q139 55 157 65Q179 46 191 59Q202 45 224 52Q242 43 259 53Q279 68 262 83Q259 102 240 96Q226 109 209 101Q190 117 173 108Q157 123 139 119Q124 134 108 131C108 176 77 186 59 167Q41 165 50 121Z';
    let s=yol('M279 32Q306 29 310 65Q319 110 282 127C248 137 240 111 255 92Q284 78 266 59Q254 35 279 32Z','deep',2,'muscle')+
      yol('M280 39Q299 39 304 66','pink',4)+
      boru('M98 22Q101 55 47 55Q18 55 18 97V142Q18 201 74 201Q142 201 142 163L144 140Q145 129 167 144L205 187',30,'rim','peach')+
      dizi(8,j=>g(18,85+10*j,yol('M-12 0Q0 4 12 0','skin',2)))+
      boru('M272 80Q213 42 142 85L84 100L89 25',11,'blue','vein')+
      boru('M120 29Q136 47 158 43T197 39Q218 33 230 40T265 46',6,'red','rose')+
      yol(kontur,'rim',2,'fat');
    for(let j=0;j<12;j++)s+=g(67+16*j,97-3.2*j,
      oval(0,0,11,13,'skin','rim',.9)+oval(1,19,10,11,'peach','rim',.9)+
      yol('M-7 -5Q0 -12 5 -5','bone',2.8),13);
    return s+oval(76,142,25,28,'rose','deep')+oval(81,116,24,21,'pink','deep')+
      boru('M42 131Q102 106 143 98T258 69M88 111L71 91M98 109L84 150M170 94L152 73M209 83L228 95',3,'rim','bone')+
      dizi(7,j=>g(72+20*j,121-5*j,yol('M-7 -5L-2 -11L4 -6L10 -13','red',2)));
  }
  function dosya(S,kalite) {
    const c=kalite?'rim':'blue',satir=kalite?['Staff','Equipment','Drugs','Quality assurance']:['Pain','Movement','Breathing','Side effects'];
    let s=kutu(26,14,246,230,14,'steel','case',2)+kutu(29,9,240,228,12,'metal','steel')+
      g(38,25,kutu(0,0,222,205,2,'bone','grey'),-3)+kutu(39,23,220,204,2,'white','steel')+
      yol('M100 37V14H130Q134 -6 153 4Q161 7 162 14H197V37Z','case',2,'grey')+
      daire(146,14,5,'white','case')+hat(105,30,192,30,'metal',4)+
      iri(S,148,63,kalite?'Service audit':'Bedside',c)+hat(51,74,246,74,'grey');
    satir.forEach((ad,j)=>{
      const y=97+32*j;
      s+=kutu(56,y-14,18,18,3,'glass','steel')+yol('M59 '+(y-6)+'l5 6 13 -17',c,3)+
        yazi(S,87,y,ad,'case','start')+hat(52,y+11,238,y+11,'metal');
    });
    return s+g(264,140,yol('M-9 -84H9V54L0 79L-9 54Z','case',1.5,'bone')+
      kutu(-9,-88,18,142,3,c,'case')+kutu(-10,-80,20,16,2,'metal','case')+
      hat(-4,-61,-4,47,'white',2)+yol('M-4 69L0 79L4 69Z','case',1,'case'),19);
  }
  function klasor(S,kalite) {
    return yol('M15 51H84L97 70H304V236H15Z','rim',2,'fat')+
      g(25,23,kutu(0,0,242,196,5,'white','grey')+hat(17,12,182,12,'metal',3),-4)+
      g(50,24,kutu(0,0,236,190,4,'white','steel')+
        kutu(12,12,29,29,5,'teal')+yol('M26 18V35M18 26H35','white',4)+
        yazi(S,137,32,kalite?'In-service training':'Daily note','case')+
        dizi(4,j=>hat(16,56+j*12,j===3?165:214,56+j*12,'metal',3))+
        yol('M32 2V19Q24 26 20 18V-4Q24 -11 29 -5V14','steel',2),3)+
      yol('M5 130H104Q113 130 119 143H314L295 240H23Z','rim',2,'fat')+
      yol('M10 137H101L112 150H304M32 231H285','bone',3)+
      iri(S,160,183,kalite?'Policies and procedures':'Protocol-based','case')+
      yazi(S,160,210,kalite?'Quality improvement':'Order set','case');
  }
  function kapsam(S,i) {
    const ad=['RAAS','PAS','APS'],renkler=['clin','basic','accent'];
    let s='';
    for(let j=2;j>=0;j--){
      const c=j>=i?renkler[j]:'muted',y=183-26*j;
      s+=oval(159,y,66+42*j,49+28*j,j>=i?c+'-soft':'paper',c,2)+
        yazi(S,159,[184,103,50][j],ad[j],c);
      if(j===i){
        const y0=[206,119,66][j];
        s+=daire(159,y0,8,c,'paper',1.5)+yol('M155 '+y0+'l3 3 5 -6','paper',2.2);
      }
    }
    return s;
  }

  VIZ.ag03b_vas = el => SEKIL.sahne(el, {
    vb:[640,350], vbDar:[360,560], baslik:'Mean VAS and number of observations by day',
    param:[{id:'gun',ad:'Postoperative day',min:0,max:4,adim:1,deger:1}],
    ciz(S,t,p) {
      // Aynı günün açık ve dolu noktalarını ortalama ve n okumalarına bağla.
      const par=[29,32.5,29,14,12], epi=[17,21,20,11.5,9.5];
      const nPar=[1104,2635,1496,794,536], nEpi=[1010,2618,1527,822,566];
      const d=S.dar,i=p.gun,w=d?360:387, h=d?253:342;
      const X=j=>47+j*(w-77)/4, Y=v=>h-57-(h-102)*v/40;
      let s=iri(S,12,22,'Mean VAS (mm)','ink','start')+
        yazi(S,w-14,22,i+' d','accent','end')+
        kutu(X(i)-13,36,26,Y(0)-31,6,'accent-soft');
      for(const v of [0,10,20,30,40])s+=hat(33,Y(v),w-13,Y(v))+
        ufak(S,26,Y(v)+5,v,'muted','end');
      s+=yol('M33 35V'+Y(0)+'H'+(w-13),'muted')+
        dizi(5,j=>ufak(S,X(j),Y(0)+21,j,i===j?'accent':'muted'))+
        yazi(S,w/2,h-9,'Postoperative day');
      s+=op(.62,yol(S.d(par.map((v,j)=>[X(j),Y(v)]).concat(epi.map((v,j)=>[X(j),Y(v)]).reverse()))+'Z','none',0,'chip'));
      let okuma='';
      for(const [k,seri,n,c,ad] of [ [0,par,nPar,'crit','Parenteral'],[1,epi,nEpi,'basic','Epidural'] ]) {
        const puan=seri[i],pts=seri.map((z,j)=>[X(j),Y(z)]);
        s+=yol(S.d(pts),c,3)+dizi(5,j=>daire(...pts[j],j===i?6:4,k?c:'paper',c,2.2));
        // Ortak sıfır tabanlı sütunlarda bütün günlerin gözlem sayıları.
        const simge=k?g(d?72:53,39,omur(),0,.69):g(0,73,enjektor(1,'red','pink'),d?-22:-29,d ? .48 : .38);
        const tx=d?168:116,dx=d?66:48;
        okuma+=g(0,k*(d?153:167),simge+daire(tx+8,24,5,k?c:'paper',c,2)+
          yazi(S,tx+21,29,ad,c,'start')+iri(S,tx,54,'≈ '+sayi(puan)+' mm',c,'start')+
          ufak(S,tx,77,'n = '+n[i],'ink','start')+
          dizi(5,j=>{
            const x=23+dx*j,boy=39*n[j]/2635;
            return kutu(x-13,128-boy,26,boy,2,j===i?c:c+'-soft',c,1)+
              ufak(S,x,146,j,j===i?c:'muted');
          })+hat(6,128,40+4*dx,128,'muted'));
      }
      return s+g(d?23:397,d?255:6,okuma);
    },
    metin:p=>{
      const gun=[
        'On the day of surgery the mean pain score is lower in the epidural group. [[K8 C2 s. 1064]]',
        'The day on which both means are highest is also the day with the most observations in both groups. [[K8 C2 s. 1064]]',
        'On the second day the mean pain score in the parenteral opioid group approaches its level on the day of surgery. [[K8 C2 s. 1064]]',
        'From the second to the third day the means of both groups fall and the gap between them narrows. [[K8 C2 s. 1064]]',
        'On the fourth day the number of observations in both groups is lower than on the first day. [[K8 C2 s. 1064]]'
      ];
      return gun[p.gun]+' For the selected day, n is the number of patient observations. [[K8 C2 s. 1064]] VAS values were read approximately from the axis of Figure 81.2. [[K8 C2 s. 1064]]';
    }
  });

  VIZ.ag03b_seviye = el => {
    const alan=['Thorax','Upper abdomen','Mid abdomen','Lower abdomen','Lower limb'];
    const dilim=[ [4,8],[6,8],[7,11],[8,11],[13,16] ];
    const ornek=['Thoracotomy','Gastrectomy','Nephrectomy','Colectomy','Knee replacement'];
    const etiket=n=>n>12?'L'+(n-12):'T'+n;
    return SEKIL.sahne(el,{
      vb:[640,422],vbDar:[360,560],baslik:'Thoracic and lumbar levels by incision',
      secenek:sec('Incision',alan),
      ciz(S,t,p){
        const i=+p.kip, [a,b]=dilim[i], d=S.dar;
        const dy=d?30:26, Y=n=>(d?140:66)+(n-4)*dy, X=j=>d?159+j*43.5:207+j*52;
        const kod=d?114:162, son=d?352:440;
        const siralar=Array.from({length:13},(_,j)=>[ (d?56:85)+4*sin(j*.4),Y(j+4),
          (d ? .71 : .92)+(j>=9 ? .11 : 0),j+4>=a&&j+4<=b ]);
        let s=iri(S,d?232:226,d?41:24,alan[i]+'   ·   '+etiket(a)+'–'+etiket(b),'clin')+
          kutu(kod-13,Y(a)-dy*.47,son-kod+13,(b-a+.94)*dy,7,'clin-soft')+
          omurga(S,siralar);
        for(let n=4;n<=16;n++){
          const aktif=n>=a&&n<=b,y=Y(n);
          s+=hat(kod+23,y,son,y,aktif?'clin':'line',.8)+
            ufak(S,kod,y+5,etiket(n),aktif?'clin':'ink');
          if(n===13)s+=hat(kod-18,y-dy/2,son,y-dy/2,'muted',2);
        }
        dilim.forEach(([u,v],j)=>{
          const x=X(j),c=j===i?'clin':'muted';
          s+=hat(x,Y(u),x,Y(v),c,j===i?16:7);
          for(let n=u;n<=v;n++)s+=daire(x,Y(n),j===i?5:3.8,'paper',c,1.3);
          s+=ufak(S,x,Y(16)+36,['Thorax','Upper','Intermediate','Alt','Leg'][j],c);
        });
        if(d){
          s+=g(68,56,cerrahiAlan(S,i),0,1.16)+yazi(S,232,71,ornek[i])+hat(8,115,352,115);
        }else{
          s+=hat(452,13,452,402)+g(546,93,cerrahiAlan(S,i),0,1.52)+
            iri(S,547,185,ornek[i])+hat(464,207,632,207)+
            g(545,302,omur(),0,1.24)+
            kilavuz(S,471,234,'Nerve root',504,309)+kilavuz(S,622,398,'Catheter',568,341,'end','basic');
        }
        return s+ufak(S,d?52:85,Y(16)+36,'Catheter','basic');
      },
      metin:p=>ornek[p.kip]+': the highlighted range shows the catheter level that matches the incision. [[K8 C2 s. 1065]] The upper, intermediate and lower levels refer to abdominal incisions. [[K8 C2 s. 1065]]'
    });
  };

  VIZ.ag03b_akciger = el => {
    return SEKIL.sahne(el,{
      ...boyut,baslik:'Thoracic epidural, deep breathing and diaphragm movement',hareket:true,
      secenek:sec('Compare',['Breathing limited by pain','Effective thoracic analgesia']),
      ciz(S,t,p){
        const etkin=+p.kip===1, a=etkin?1:.26, faz=t*2;
        const soluk=x=>(1+sin(faz+(x-1)*17))/2*a;
        const ekran=monitor(S,[
          ['Breath depth','mint',soluk,etkin?'Increases':'Limited'],
          ['Diaphragm','amber',x=>1-soluk(x),'Position']
        ]);
        const sag=yazi(S,160,19,etkin?'Effective thoracic analgesia':'Incisional pain')+
          g(0,33,ekran)+yazi(S,160,249,etkin?'Deep breathing becomes easier':'Deep breathing is limited',etkin?'clin':'crit');
        return cift(S,akciger(S,faz,a),sag,etkin?'Effective coughing may become easier':'Diaphragm movement may be restricted',etkin?'clin':'crit');
      },
      metin:p=>+p.kip?
        'Less pain and less spinal reflex inhibition of the diaphragm may preserve lung function. [[K8 C2 s. 1068]]':
        'Pain can limit deep breathing and coughing. [[K8 C2 s. 1068]] The traces and diaphragm movement are schematic. [[K8 C2 s. 1068]]'
    });
  };

  VIZ.ag03b_yan = el => SEKIL.sahne(el,{
    vb:[640,366],vbDar:[360,556],baslik:'Frequencies of side effects and confidence intervals',
    secenek:sec('Highlight',['Hypotension','Epidural pruritus','IV PCA pruritus']),
    ciz(S,t,p) {
      const i=+p.kip, d=S.dar, w=d?360:382, h=d?300:355;
      const X=v=>22+(w-46)*v/20;
      const veriler=[ ['Epidural · hypotension',3,5.6,10.2],['Epidural · pruritus',12.8,16.1,20],['IV PCA · pruritus',10.7,13.8,17.5] ];
      let s=iri(S,w/2,20,'Mean and 95% confidence interval');
      const Y=j=>53+j*(h-72)/3;
      s+=kutu(5,Y(i)-18,w-10,(h-76)/3,7,'clin-soft');
      for(const z of [0,5,10,15,20])s+=hat(X(z),Y(0)+9,X(z),h-37,'line',1)+ufak(S,X(z),h-13,z+'\x25');
      veriler.forEach(([ad,a,v,b],j)=>{
        const y=Y(j),c=j===i?'clin':'muted';
        s+=yazi(S,12,y,ad,c,'start')+iri(S,w-14,y,sayi(v)+'\x25',c,'end')+
          hat(X(a),y+25,X(b),y+25,c,3.5)+hat(X(a),y+17,X(a),y+33,c,2)+hat(X(b),y+17,X(b),y+33,c,2)+
          daire(X(v),y+25,j===i?8:6,j===i?c:'paper',c,2)+ufak(S,X(a),y+50,sayi(a),'ink')+ufak(S,X(b),y+50,sayi(b),'ink');
      });
      const c=i?'basic':'crit';
      let kesit='';
      if(!i){
        // Manometre körüğü, bağlantı hortumu ve kadran.
        kesit=boru('M111 159C105 212 207 207 207 147V114',6,'case','steel')+
          yol('M201 127C185 120 181 73 203 65C229 58 238 104 218 125Z','case',2,'steel')+
          yol('M196 95Q194 79 206 74','grey',4)+kutu(198,126,21,16,3,'metal','case')+
          kutu(103,129,19,34,4,'grey','case')+daire(111,89,69,'steel','case',2)+
          daire(111,89,63,'metal','white',2)+daire(111,89,56,'white','case')+
          dizi(29,j=>g(111,89,yol('M0 -51V'+(j%4?-46:-40),j<8?'red':'steel',j%4?1.5:3),j*9-126))+
          yol('M118 95L74 103L107 85Z','red',1,'red')+daire(111,89,6,'case','grey')+
          ufak(S,111,124,'Pressure','case')+yazi(S,133,217,'Sympathetic block possible',c);
      }else if(i===1)kesit=g(126,102,omur(),0,1.67)+
        kilavuz(S,11,25,'Nerve root',65,110)+kilavuz(S,235,219,'Catheter',164,155,'end','basic');
      else kesit=g(12,23,enjektor(),0,.71)+
        boru('M227 23Q256 20 246 63L226 96L147 136',6,'steel','glass')+
        g(6,104,damar(243,true))+
        boru('M226 96L149 131H82',6,'steel','white')+kutu(219,82,17,17,3,'fluid','teal')+
        kilavuz(S,12,75,'Vein',49,112)+kilavuz(S,238,198,'IV catheter',153,128,'end','basic');
      return s+g(d?53:383,d?304:29,kesit+iri(S,128,244,i?'Pruritus':'Hypotension',c));
    },
    metin:p=>[
      'If hypotension occurs during epidural analgesia, look for bleeding and volume loss as well as sympathetic block. [[K8 C2 s. 1066]]',
      'This mean includes different epidural regimens and does not represent the rate in patients given a neuraxial opioid alone. [[K8 C2 s. 1066]]',
      'The confidence interval for pruritus with IV PCA overlaps that of the epidural group. [[K8 C2 s. 1066]]'
    ][p.kip]
  });

  VIZ.ag03b_solunum = el => SEKIL.sahne(el,{
    ...boyut,baslik:'Opioid properties and respiratory monitoring',hareket:true,
    secenek:sec('Opioid',['Lipophilic','Hydrophilic','After naloxone']),
    ciz(S,t,p) {
      const i=+p.kip;
      const sol=i===2?g(34,24,pompa(S,t,'Naloxone','Infusion','Monitor the response')):noraks(S,t,i===1);
      const iz=x=>{
        const u=((x-1)*3.8+t*.27+5)%1;
        const dalga=sin(PI*Math.min(1,u*1.3))**2;
        const gecikme=S.clamp((x-(i===1 ? .47 : .12))*4,0,1);
        return dalga*(i===2 ? .24+.76*gecikme : 1-.73*gecikme);
      };
      // Riskin erken veya geç belirmesi bir zaman ölçümü değildir.
      const sag=iri(S,160,20,['Lipophilic opioid','Hydrophilic opioid','After naloxone'][i])+
        g(0,34,monitor(S,[
          ['Breathing',i===2?'mint':'alert',iz,i===2?'Possible response':'Depression'],
          ['Relative depth','amber',x=>i===2 ? .2+.72*S.clamp((x-.12)*4,0,1) : .92-.72*S.clamp((x-(i===1 ? .47 : .12))*4,0,1),i===1?'Delayed':i?'Reassess':'Early']
        ]))+yazi(S,160,249,['Fentanyl or sufentanil','Morphine · mostly in the first 12 h','An infusion may be needed'][i],'basic');
      return cift(S,sol,sag,['Respiratory rate alone is not enough','Delayed risk with cranial spread','The effect of naloxone may be shorter'][i],'crit');
    },
    metin:p=>[
      'Lipophilic opioids can cause marked respiratory depression early on. [[K8 C2 s. 1067]]',
      'Delayed respiratory depression after morphine usually occurs within the first 12 hours. [[K8 C2 s. 1067]]',
      'The effect of naloxone may be shorter, and airway management is added if needed. [[K8 C2 s. 1067]]'
    ][p.kip]+' The traces are schematic and do not show a diagnostic threshold. [[K8 C2 s. 1067]]'
  });

  VIZ.ag03b_pompa = el => SEKIL.cizim(el,{
    baslik:'Patient-controlled epidural analgesia pump',
    giris:'Examine the basal infusion and the extra dose requested by the patient separately. [[K8 C2 s. 1067]]',
    gorunumler:[{ad:'Front view',resim:'../img/agri/03b-hkea.webp',en:1024,boy:683,
      noktalar:[
        {x:362,y:171,ad:'Pump programme',metin:'In a PCEA regimen, the basal infusion rate and the lockout time are separate settings. [[K8 C2 s. 1067]]'},
        {x:362,y:496,ad:'Solution',metin:'A low-concentration local anaesthetic and a lipophilic opioid may be used together. [[K8 C2 s. 1067]]'},
        {x:878,y:194,ad:'Demand button',metin:'By requesting an extra dose the patient can adapt analgesia to their needs. [[K8 C2 s. 1067]]'},
        {x:204,y:566,ad:'Infusion outlet',metin:'A continuous epidural infusion may be given in addition to the demand dose. [[K8 C2 s. 1067]]'}
      ]}]
  });

  VIZ.ag03b_rejim = el => {
    // Diziler bazal hız, ihtiyaç ve kilit sütunlarını aynı satırda tutar.
    const satirlar=[
      ['General B 0.05%','F 4','4','2','10–20'],
      ['General B 0.0625%','F 5','4–6','3–4','10–20'],
      ['General B 0.1%','F 5','6','2','10–20'],
      ['General R 0.2%','F 5','5','2','20'],
      ['Thorax B 0.0625%','F 5','3–4','2–3','10–20'],
      ['Abdomen B 0.0625%','F 5','4–6','3–4','10–20'],
      ['Abdomen B 0.125%','S 0,5','3–5','2–3','10–20'],
      ['Abdomen R 0.1–0.2%','F 2','3–5','2–3','10–20'],
      ['Leg B 0.0625–0.125%','F 5','4–6','3–4','10–20']
    ];
    return SEKIL.sahne(el,{
      ...boyut,baslik:'Example PCEA settings, basal rate and lockout status according to the time since the last dose',hareket:true,secenek:sec('Regimen',satirlar.map(r=>r[0])),
      param:[{id:'dk',ad:'After the last dose given on demand',min:0,max:20,adim:1,deger:10,birim:'min'}],
      ciz(S,t,p) {
        const [ad,ilac,baz,tal,kilit]=satirlar[p.kip];
        const zaman=p.dk, sabit=kilit==='20', bitti=zaman===20, bagli=!sabit&&zaman>=10&&!bitti;
        const c=bitti?'clin':bagli?'warn':'crit', boya=bitti?'teal':bagli?'nerve':'red';
        const sol=g(0,10,pompa(S,t,'Basal rate',baz+' mL/h',ilac+' µg/mL',Number(baz.split('–')[0])/22,true,boya))+
          kilavuz(S,310,250,'Demand dose · '+tal,284,150,'end',c);
        // Geçen süre için ayrı ibre. Aralık verilmişse taralı bölüm tek ayar değildir.
        const aci=-125+250*zaman/20;
        let sag=iri(S,160,18,ad+' + '+ilac)+
          daire(160,131,100,'metal','steel',2)+daire(160,131,93,'paper','case',2.4)+
          halka(160,131,77,250/360,'line',12,145)+
          halka(160,131,77,250/360*zaman/20,c,12,145)+
          dizi(21,j=>g(160,131,yol('M0 -89V'+(j%5?-85:-78),'muted',j%5?1.2:2.3),-125+j*12.5))+
          ufak(S,41,190,'0')+ufak(S,278,190,'20')+
          g(160,131,yol('M-5 -61L0 -79L5 -61Z','ink',1.2,'ink'),aci)+
          iri(S,160,112,zaman+' min',c)+ufak(S,160,133,'Elapsed time')+
          g(160,170,yol(bitti?'M-10 -4V-17A10 10 0 0 1 10 -17V-15':'M-10 -4V-17A10 10 0 0 1 10 -17V-4',c,4)+
            kutu(-18,-6,36,26,4,c+'-soft',c,2)+(bagli?iri(S,0,13,'?',c):daire(0,4,3,c)+hat(0,6,0,12,c,3)))+
          yazi(S,160,248,'Lockout time · '+kilit+' min',c);
        if(!sabit)sag+=dizi(26,j=>g(160,131,hat(-2,-82,2,-72,'muted',1.1),j*5))+
          ufak(S,160,87,'10','ink');
        return cift(S,sol,sag,bitti?'Upper limit reached':bagli?'Depends on the selected lockout time':'Lockout still active',c);
      },
      metin:p=>{
        const [ad,ilac,baz,tal,kilit]=satirlar[p.kip];
        const yorum=p.dk===20?'The longest lockout time in the table has elapsed. ':
          kilit==='20'||p.dk<10?'The lockout is still active at this point. ':
          'Within this range, whether a new demand is met depends on the programmed lockout time. ';
        return yorum+'[[K8 C2 s. 1067]] '+ad+' and '+ilac+' µg/mL: basal rate '+baz+' mL/h, demand dose '+tal+', lockout '+kilit+' min. [[K8 C2 s. 1067]] The flow is schematic and the unit of the demand-dose column is not stated. [[K8 C2 s. 1067]]';
      }
    });
  };

  VIZ.ag03b_kateter = el => SEKIL.sahne(el,{
    ...boyut,baslik:'Surface findings, catheter culture and deep infection',
    secenek:sec('Finding',['Colonisation','Superficial inflammation','Serious infection']),
    ciz(S,t,p) {
      const i=+p.kip;
      let sol=cilt(i===1)+kutu(4,157,312,65,3,'bone','rim')+
        dizi(2,j=>g(0,159+j*8,yol('M4 0H95L111 7H4ZM315 0H154L139 7H315Z','rim',1.1,'skin')))+
        yol('M4 214Q98 208 169 216T316 211V228H4Z','steel',1.7,'glass')+
        yol('M7 221Q119 214 192 222T314 218','blue',1.2);
      if(i===2)sol+=oval(242,198,46,17,'rose','red',2)+oval(241,199,35,13,'fat','red',1)+basil(222,198,-18)+basil(259,199,16);
      sol+=boru('M6 14H85Q117 14 117 46V156Q117 190 154 190H270',11,'steel','white')+
        yol('M7 15H85Q117 15 117 46V156Q117 190 154 190H270','blue',2.5)+
        dizi(3,j=>daire(243+10*j,188,1.8,'case'));
      if(!i)sol+=dizi(5,j=>basil(165+j*21,179,10*j-20,.67));
      const [x,y]=[ [212,180],[117,48],[238,198] ][i];
      sol+=daire(x,y,27,'none','accent',2.5)+
        S.cizgi([ [x+24,y-12],[309,95],[317,95] ],{renk:'accent',kesik:true})+
        kilavuz(S,311,18,'Epidermis',291,48,'end')+
        kilavuz(S,7,248,'Epidural space',60,190)+kilavuz(S,310,248,'Dura',280,214,'end');
      const sag=buyutec(i)+iri(S,152,246,['20–35%','4–14%','Fewer than 1 in 10,000'][i],'crit');
      return cift(S,sol,sag,['Colonisation · positive culture','Superficial inflammation or cellulitis','Serious infection · spinal abscess example'][i],i===2?'crit':'accent');
    },
    metin:p=>[
      'Colonisation may increase with longer duration but is a poor predictor of deep infection. [[K8 C2 s. 1069]]',
      'In infusions shorter than four days, superficial inflammation or cellulitis is more common than serious infection. [[K8 C2 s. 1069]]',
      'Prolonged catheterisation and immunosuppression stand out in series reporting a high abscess rate. [[K8 C2 s. 1069]]'
    ][p.kip]+' The sections show types of finding, not successive stages. [[K8 C2 s. 1069]]'
  });

  VIZ.ag03b_alternatif = el => SEKIL.sahne(el,{
    ...boyut,baslik:'Reported time ranges in peripheral analgesia',
    secenek:sec('Method',['Single-injection peripheral block','TAP','Knee infiltration']),
    ciz(S,t,p){
      const i=+p.kip,c=['basic','clin','accent'][i];
      const cizimler=[sinir,tap,diz], adlar=['Peripheral block','TAP','Knee replacement'];
      let sol=cizimler[i]();
      if(!i)sol+=kilavuz(S,5,22,'Fascicle',62,108)+kilavuz(S,311,208,'Local anaesthetic',251,140,'end','clin')+
        kilavuz(S,302,243,'Nerve sheath',161,188,'end');
      else if(i===1)sol+=kilavuz(S,310,248,'TAP',251,167,'end','clin')+ufak(S,8,248,'Abdominal wall muscles','ink','start');
      else sol+=kilavuz(S,4,31,'Infiltration',58,100,'start','clin')+kilavuz(S,316,221,'Prosthesis',193,168,'end');
      let sag=iri(S,160,19,'Reported duration (h)');
      // İşaretler aynı zaman ölçeğini paylaşır, klinik sonlanımları farklıdır.
      [24,24,72].forEach((saat,j)=>{
        const y=65+j*68,son=82+2.75*saat,r=i===j?c:'muted';
        sag+=op(i===j?1:.55,g(7,y-27,cizimler[j](),0,.21))+
          yazi(S,80,y-5,adlar[j],r,'start')+
          hat(82,y+12,280,y+12,'line',2)+hat(82,y+12,son,y+12,r,i===j?10:4)+
          daire(son,y+12,6,i===j?r:'paper',r,2)+ufak(S,son+12,y+17,saat,r,'start');
      });
      return cift(S,sol,sag,['Analgesia for up to 24 hours','Possible benefit in the first 24 hours','Less pain for up to 72 hours'][i],c);
    },
    metin:p=>[
      'The duration of analgesia from a single injection varies and may extend to 24 hours. [[K8 C2 s. 1070]]',
      'Early benefit from a TAP block is seen in the first 24 hours. [[K8 C2 s. 1070]]',
      'In knee replacement, infiltration has been found to reduce pain and opioid requirement for up to 72 hours. [[K8 C2 s. 1071]]'
    ][p.kip]+' The results of different studies are shown side by side. [[K8 C2 s. 1070]] [[K8 C2 s. 1071]]'
  });

  VIZ.ag03b_tolerans = el => {
    const adlar=['Morphine','Fentanyl','Oxycodone','Hydromorphone','Oxymorphone'];
    const miktar=['60','25','30','8','25'];
    const tab=['30 mg','16.5 µg/h','20 mg','7.5 mg','10 mg'];
    return SEKIL.sahne(el,{
      ...boyut,baslik:'Regular use in the definition of tolerance and the equivalent dose in the table',
      secenek:sec('Agent',adlar),
      param:[{id:'gun',ad:'Regular use (days)',min:1,max:7,adim:1,deger:7}],
      ciz(S,t,p){
        const i=+p.kip, td=i===1, birim=td?' µg/h':' mg/day';
        const renkler=['blue','teal','muscle','steel','deep'];
        const sunum=td?g(154,91,yama(),-9,1.18):
          g(103,95,blister(renkler[i]),-12,1.15)+g(230,91,sise(renkler[i]),0,.96)+g(230,104,kapsul(renkler[i]),-10,.49);
        const sag=iri(S,160,20,(td?'Transdermal ':'Oral ')+adlar[i].toLocaleLowerCase('en'))+
          sunum+iri(S,160,182,'At least '+miktar[i]+birim,'clin')+
          hat(10,194,310,194)+ufak(S,160,216,'Table 81.7 · equivalent to oral morphine 30 mg')+
          iri(S,160,241,tab[i],'basic');
        return cift(S,takvim(S,p.gun),sag,'The exposure threshold and equianalgesia are separate','accent');
      },
      metin:p=>(p.gun===7?'The duration of regular use has reached one week. [[K8 C2 s. 1071]] ':'Even at the dose shown, the one-week criterion has not yet been met. [[K8 C2 s. 1071]] ')+adlar[p.kip]+': the regular exposure criterion is shown above. [[K8 C2 s. 1071]] The value below is the approximate equivalent of oral morphine 30 mg. [[K8 C2 s. 1072]]'
    });
  };

  VIZ.ag03b_donusum = el => {
    const ajan=['Morphine','Hydromorphone','Fentanyl'];
    const oran=[10,1.5,.1];
    const doz=(i,yuzde)=>60*oran[i]/30*yuzde/100;
    return SEKIL.sahne(el,{
      ...boyut,baslik:'Two-step calculation with Table 81.7',
      secenek:sec('Parenteral equivalent',ajan),
      param:[{id:'pay',ad:'Basal share (%)',min:50,max:100,adim:1,deger:50}],
      ciz(S,t,p){
        const i=+p.kip, pay=p.pay,tam=doz(i,100),baz=doz(i,pay);
        const sol=g(57,79,sise(),0,.9)+g(57,92,kapsul(),-12,.48)+
          g(119,92,kapsul(),-31,.76)+
          yazi(S,210,33,'Oral morphine')+iri(S,210,57,'60 mg/day','basic')+
          S.ok([ [180,78],[180,132] ],{renk:'clin',w:2.7})+
          iri(S,195,110,'× '+sayi(oran[i])+' / 30','clin','start')+
          g(0,173,enjektor())+yazi(S,162,223,'The parenteral '+ajan[i].toLocaleLowerCase('en'))+
          iri(S,162,246,'≈ '+sayi(tam)+' mg/day','clin');
        const sag=iri(S,160,22,'Basal requirement')+
          ufak(S,160,45,sayi(tam)+' mg/day × basal share (%) '+pay,'muted')+surucu(S,pay,sayi(baz)+' mg/day');
        return cift(S,sol,sag,'Incisional pain is assessed separately','accent');
      },
      metin:p=>{
        const i=+p.kip;
        return 'The example of oral morphine 60 mg/day is taken from the definition of tolerance. [[K8 C2 s. 1071]] '+
          'The parenteral '+ajan[i].toLocaleLowerCase('en')+' equivalent is about '+sayi(doz(i,100))+' mg/day. The selected share of '+p.pay+'% works out to '+sayi(doz(i,p.pay))+' mg/day. [[K8 C2 s. 1072]] '+
          'This is a table exercise; the dose is titrated to the individual response. [[K8 C2 s. 1072]] Incomplete cross-tolerance may strengthen the response to a new opioid. [[K8 C2 s. 1073]]';
      }
    });
  };

  VIZ.ag03b_gecis = el => SEKIL.sahne(el,{
    ...boyut,baslik:'Regular and as-needed shares after pain control',
    param:[{id:'uzun',ad:'Long-acting share (%)',min:50,max:75,adim:1,deger:50}],
    secenek:sec('Long-acting option',['Sustained-release','Transdermal fentanyl']),
    ciz(S,t,p){
      const a=p.uzun,td=+p.kip===1;
      const sol=iri(S,160,18,'High-rate basal IV infusion')+
        g(11,30,pompa(S,0,'','','',.2),0,.36)+
        kilavuz(S,113,61,'Taper gradually',77,81,'start','clin')+
        (td?g(267,99,yama(),-12,.6):g(266,99,kapsul('blue',true),-26,1.04))+
        hat(21,132,21,219,'muted')+S.ok([ [21,219],[302,219] ],{renk:'muted'})+
        yol('M22 136H63C134 136 154 209 274 209H290','clin',3.8)+
        yol('M22 211H68C183 211 167 137 289 137','basic',3.8)+
        ufak(S,31,166,'IV rate falls','clin','start')+ufak(S,289,167,'Effect begins','basic','end')+
        yazi(S,160,246,'Transition period');
      const aci=2*PI*a/100;
      const sag=iri(S,160,18,td?'Transdermal fentanyl':'Sustained-release opioid')+
        daire(160,119,78,'paper','clin',25)+halka(160,119,78,a/100,'basic',25)+
        daire(160+78*sin(aci),119-78*cos(aci),6,'white','case',1.6)+
        (td?g(160,119,yama(),-15,.85):g(160,119,blister('blue'),-12,.78))+
        yazi(S,160,228,'Regular (%) '+a,'basic')+yazi(S,160,249,'As needed (%) '+(100-a),'clin');
      return cift(S,sol,sag,'Taper the IV infusion gradually','accent');
    },
    metin:p=>'Once pain is largely controlled, one option is to allocate '+p.uzun+'% of the approximate equivalent dose to a long-acting formulation and the remaining '+(100-p.uzun)+'% to a short-acting formulation as needed. [[K8 C2 s. 1073]] The curves are schematic and no exact rate of transition is defined. [[K8 C2 s. 1073]]'
  });

  VIZ.ag03b_cocuk = el => SEKIL.sahne(el,{
    ...boyut,baslik:'Pain severity and suitable routes of administration in children',
    secenek:sec('Pain',['Mild','Intermediate','Severe']),
    ciz(S,t,p) {
      const k=+p.kip,oral=k<2,iv=k>0;
      const sol=iri(S,160,19,'Pain severity')+
        dizi(3,j=>{
          const y=60+72*j,aktif=j===k;
          return (aktif?kutu(6,y-23,305,47,9,'accent-soft'):'')+
            dizi(3,l=>kutu(13+l*10,y+13-l*8-10,7,10+8*l,2,l<=j?(aktif?'accent':'muted'):'line'))+
            yazi(S,53,y+5,['Mild','Intermediate','Severe'][j],aktif?'accent':'muted','start')+
            (aktif?S.ok([ [124,y],[157,y] ],{renk:'accent',w:2.8}):'');
        })+
        hat(180,60,180,132,oral?'basic':'line',12)+hat(267,132,267,204,iv?'clin':'line',12)+
        dizi(2,j=>daire(180,60+72*j,9,k===j?'basic':'paper',oral?'basic':'muted',2))+
        dizi(2,j=>daire(267,132+72*j,9,k===j+1?'clin':'paper',iv?'clin':'muted',2))+
        ufak(S,180,244,'Oral',oral?'basic':'muted')+ufak(S,266,244,'IV / regional',iv?'clin':'muted');
      const sag=op(oral?1:.48,g(69,64,sise('blue',true),0,.82)+g(69,75,kapsul(),0,.44)+g(140,53,kasik(),19,.9))+
        kilavuz(S,306,47,'Oral route',149,36,'end',oral?'basic':'muted')+
        hat(9,125,311,125)+op(iv?1:.48,g(5,130,kanul(),0,.78)+g(161,130,sinir(),0,.46))+
        ufak(S,77,248,'IV cannula',iv?'clin':'muted')+ufak(S,231,248,'Nerve block',iv?'clin':'muted');
      return cift(S,sol,sag,['The oral route is preferred','The level at which the two routes overlap','IV or regional analgesia'][k]);
    },
    metin:p=>[
      'In mild pain the oral route is preferred. [[K8 C2 s. 1074]]',
      'For moderate pain, oral, IV or regional analgesia may be considered. [[K8 C2 s. 1074]]',
      'In severe pain, IV or regional analgesia is appropriate. [[K8 C2 s. 1074]]'
    ][p.kip]+' The pain and variable absorption of intramuscular injection limit its use. [[K8 C2 s. 1074]]'
  });

  VIZ.ag03b_osa = el => SEKIL.sahne(el,{
    ...boyut,baslik:'Pharyngeal collapse and airflow during sleep, comparing an open lumen with an obstructive episode',hareket:true,
    secenek:sec('Airway',['Open lumen','Obstructive episode','Episode and supplemental oxygen']),
    ciz(S,t,p) {
      const i=+p.kip,atak=i!==0;
      const akim=x=>.5+.47*cos((x-1)*PI*7+t*2)*(atak?S.clamp((.36-x)*19,0,1):1);
      const ekran=monitor(S,[
        ['Airflow',atak?'alert':'mint',akim,atak?'Interrupted':'Open'],
        ['Cardiac output','amber',x=>.81-(atak ? .51*S.clamp((x-.34)*5,0,1) : 0),'Relative']
      ],true);
      const sag=ekran+g(59,210,kalp(t,atak),0,.61)+
        yol('M74 226L127 188H297','muted',1.2)+daire(74,226,3,'case','white',1)+ufak(S,297,182,'Left ventricle','ink','end')+
        yazi(S,214,214,atak?'Output may fall':'Flow continues',atak?'crit':'clin')+
        ufak(S,214,239,atak?'Pressure may rise':'Pharynx open');
      return cift(S,farinks(S,t,i),sag,['Airflow during sleep','Obstructive episode','Desaturation may occur even with supplemental O₂'][i],atak?'crit':'clin');
    },
    metin:p=>[
      'The trace shows airflow schematically. [[K8 C2 s. 1075]]',
      'With obstruction, hypoxia, arrhythmia, ischaemia and a rise in pressure may be seen. [[K8 C2 s. 1075]]',
      'A morbidly obese patient may desaturate despite supplemental oxygen. [[K8 C2 s. 1075]]'
    ][p.kip]
  });

  VIZ.ag03b_aps = el => {
    const olgu=['Postoperative catheter','Perioperative drug','Pancreatitis flare'];
    const kapsar=['RAPS, PPS and APS','PPS and APS','APS'];
    const aciklama=[
      'A patient in whom the anaesthetist has placed a postoperative analgesia catheter falls within the scope of all three services. [[K8 C2 s. 1075]]',
      'Perioperative drug therapy without a catheter falls within the scope of PPS and APS. [[K8 C2 s. 1075]]',
      'Of the services shown, the APS manages acute pain unrelated to surgery. [[K8 C2 s. 1075]]'
    ];
    return SEKIL.sahne(el,{
      ...boyut,baslik:'How the scope of the service varies with the patient',
      secenek:sec('Scope and operation',[...olgu,'Records','Audit']),
      ciz(S,t,p){
        const i=+p.kip;
        if(i>=3)return cift(S,dosya(S,i===4),klasor(S,i===4),
          i===4?'Education and quality assurance':'Assessment and orders','accent');
        let sol=iri(S,160,19,olgu[i]);
        if(i===0)sol+=g(138,120,omur(),0,1.73)+
          boru('M232 213Q290 251 291 190V148',5,'blue','white')+
          kutu(279,118,24,38,6,'glass','steel')+kutu(283,104,16,16,3,'white','steel')+
          dizi(4,j=>hat(285,125+6*j,297,125+6*j,'blue',2))+
          kilavuz(S,17,238,'Epidural catheter',164,172,'start','basic');
        if(i===1)sol+=g(10,99,enjektor(),-9,.94)+g(41,127,kanul(),0,.96)+
          boru('M291 54Q316 55 305 93Q293 125 148 119H51Q13 119 22 156Q25 170 48 170',6,'steel','glass')+
          kilavuz(S,304,215,'IV line',175,217,'end','clin');
        if(i===2)sol+=g(1,26,pankreas(),0,1,.92)+kilavuz(S,302,237,'Pancreas',170,115,'end');
        return cift(S,sol,kapsam(S,i),kapsar[i],['clin','basic','accent'][i]);
      },
      metin:p=>p.kip==='3'?
        'Bedside assessment is completed by a daily consultation note and protocol-based orders. [[K8 C2 s. 1076]] The monitoring areas are schematic examples. [[K8 C2 s. 1066]] [[K8 C2 s. 1072]]':
        p.kip==='4'?
        'In addition to staff, equipment and drug costs, nursing roles, in-service training and quality assurance are planned. [[K8 C2 s. 1075]] [[K8 C2 s. 1076]]':
        aciklama[p.kip]+' How the service is organised depends on local resources and the patient group. [[K8 C2 s. 1075]]'
    });
  };
})();
