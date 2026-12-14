/* Bölüm 76 · Plazma bileşenleri · K1 s. 371–372. */
(function () {
  'use strict';
  const D76_VIZ = window.VIZ;
  const D76_RM = window.VIZ_YARDIM.RM;
  const D76_alb = (S, x, y, r = 15) => S.daire(x, y, r, { dolgu: 'basic-soft', renk: 'basic' }) + S.t(x, y + 5, '−', { a: 'middle', renk: 'basic' });
  const D76_buton = (id, svg, ad) => `<g data-f76="${id}" role="button" tabindex="0" aria-label="${ad}" class="f76-sec">${svg}</g>`;

  D76_VIZ.f76_kan = (el) => {
    const ciz = (S, t, adim) => {
      const i = adim;
      const x = S.dar ? 48 : 100, y = 24, h = S.dar ? 200 : 260, w = 64;
      const u = i === 0 ? 0 : i === 1 ? S.clamp(t / 3, 0, 1) : 1;
      const sinir = y + h * 0.55;
      let s = S.kutu(x, y, w, h, { dolgu: 'accent-soft', renk: 'accent', r: 16 });
      s += `<g opacity="${u}">` + S.kutu(x + 2, sinir, w - 4, h * 0.45 - 2, { dolgu: 'crit-soft', renk: 'crit-soft', r: 12 }) + '</g>';
      if (u === 1) s += S.kutu(x + 2, sinir, w - 4, 6, { dolgu: 'paper', renk: 'muted', r: 0 });
      for (let n = 0; n < 26; n++) {
        const px = x + 10 + (n * 17 % 44), py = y + 12 + (n * 37 % (h - 24));
        const hedef = sinir + 16 + (n * 13 % (h * 0.45 - 28));
        s += S.daire(px, S.lerp(py, hedef, u), 4, { dolgu: 'crit', renk: 'crit' });
      }
      for (let n = 0; n < 4; n++) {
        s += S.daire(x + 12 + n * 13, S.lerp(y + 35 + n * 38, sinir + 3, u), u === 1 ? 2 : 5, { dolgu: 'paper', renk: 'muted' });
        s += S.daire(x + 18 + n * 11, S.lerp(y + 21 + n * 44, sinir + 3, u), 1.5, { dolgu: 'muted', renk: 'muted' });
      }
      if (i === 1 && u < 1) s += S.t(x + 32, y + h + 25, '↻', { a: 'middle', renk: 'accent' });
      if (u === 1) {
        [[y, sinir, 'Plasma 55%'], [sinir, y + h, 'Células 45%']].forEach(([a,b,ad]) => {
          s += S.cizgi([[x+w+7,a],[x+w+15,a],[x+w+15,b],[x+w+7,b]], { renk: 'muted' });
          s += S.t(x+w+24, (a+b)/2+5, ad, { c: 'b' });
        });
      }
      const tx = S.dar ? 24 : 310, ty = S.dar ? 260 : 60;
      const sat = i === 3 ? ['Agua · Electrolitos', 'Gases disueltos: O₂, CO₂', 'Proteínas plasmáticas', 'Hormonas · Glucosa', 'Aminoácidos', 'Proteínas de coagulación', 'Ác. láctico · Urea'] : i === 4 ? ['Eritrocitos', 'Leucocitos', 'Plaquetas'] : i === 2 ? ['Arriba: plasma', 'Capa fina intermedia:', 'leucocitos + plaquetas', 'Abajo: eritrocitos'] : ['Las células se dispersan en el plasma.', 'Se separan por centrifugación.'];
      s += S.t(tx, ty, sat, { lh: 23 });
      if (i >= 3) s += S.ok(S.dar ? [[80, i === 3 ? 90 : 200],[22,i === 3 ? 90 : 200],[22,238],[100,238]] : [[170,i === 3 ? 90 : 230],[285,i === 3 ? 90 : 230]], { renk: i === 3 ? 'accent' : 'crit' });
      return s;
    };
    const temizle = SEKIL.adim(el, { baslik: 'Separación de los componentes de la sangre por centrifugación', vb: [640,320], vbDar: [360,440], hareket: true, sure: 5,
      adimlar: [
        ['Sangre total', 'Las células están mezcladas en el plasma. Seleccione el paso de centrifugación.'],
        ['Centrifugación', 'Las células sedimentan en el fondo y el plasma queda arriba.'],
        ['Capas', 'Aproximadamente el 55% de la sangre es plasma y el 45% son componentes celulares. La fina capa intermedia está incluida en la parte celular.'],
        ['¿Qué hay en el plasma?', 'El plasma contiene agua, electrolitos, gases disueltos, proteínas y otros solutos.'],
        ['¿Qué células hay?', 'La parte celular está formada por eritrocitos, leucocitos y plaquetas.']
      ].map(([ad,metin],i) => ({ ad, metin: metin + ' [[K1 s. 371]]', ciz: (S,t) => ciz(S,t,i) })) });
    if (D76_RM) el.querySelector('[data-i="4"]').click();
    return temizle;
  };

  D76_VIZ.f76_sinif = (el) => {
    const bilgi = {
      alb: 'La albúmina es el 60% de las proteínas plasmáticas; se produce en el hígado.',
      glob: 'Globulinas 35%; se dividen en los subgrupos α, β y γ.',
      gam: 'La γ-globulina es la principal excepción: su grupo más importante, la Ig, procede de las células plasmáticas.',
      fib: 'El fibrinógeno es el 4% de la proteína total; se produce en el hígado.',
      tas: 'Las transportadoras llevan hierro, cobre, lípidos, tiroxina y fármacos.',
      enz: 'La α1-antitripsina es un inhibidor de proteasas.',
      pih: 'El fibrinógeno, la proteína C y la antitrombina III pertenecen al grupo de coagulación–anticoagulación.',
      end: 'Los ejemplos del grupo endocrino en el libro son la ADH y la angiotensina II.',
      imm: 'La IgG y la IgM pertenecen al grupo inmunológico.',
      kar: 'La albúmina es a la vez transportadora y fuente principal de presión oncótica.'
    };
    const kartlar = [
      ['tas','Transportadora',['Transferrina → hierro','Ceruloplasmina → cobre','Lipoproteínas → lípidos','Globulina transportadora de tiroxina','→ tiroxina','α1-glucoproteína ácida','→ fármacos básicos y neutros']],
      ['enz','Inhibidor de enzimas',['α1-antitripsina','(inhibidor de proteasas)']],
      ['pih','Coagulación / anticoagulación',['Fibrinógeno · Proteína C','Antitrombina III']],
      ['end','Endocrina',['ADH · Angiotensina II']],
      ['imm','Inmunológica',['IgG · IgM']],
      ['kar','Función mixta',['Albúmina: transporte','+ presión coloidosmótica']]
    ];
    const temizle = SEKIL.sahne(el, { baslik: 'Las dos clasificaciones de las proteínas plasmáticas', vb: [640,700], vbDar: [360,870],
      secenek: { id:'s', ad:'Clasificación', liste:[{d:'y',ad:'Tradicional'},{d:'i',ad:'Funcional'}] },
      ciz: (S,t,p) => {
        let s = S.t(S.w/2, 27, '60–85 g/L · > 500 proteínas', { a:'middle', c:'b' });
        if (p.s === 'i') {
          kartlar.forEach(([id,ad,sat], i) => {
            const x = S.dar ? 16 : 20 + (i%2)*304;
            const y = S.dar ? (i === 0 ? 48 : 260+(i-1)*118) : 50 + Math.floor(i/2)*210;
            const w = S.dar ? 328 : 288, h = S.dar ? (i === 0 ? 200 : 106) : 200;
            s += D76_buton(id, S.kutu(x,y,w,h,{renk:id==='kar'?'basic':'line'}) + S.t(x+12,y+25,ad,{c:'b k'}) + S.t(x+12,y+49,sat,{lh:20,c:'k'}),ad);
          });
          return s;
        }
        const x = 26, y = 58, len = S.dar ? 280 : 580;
        let off = 0;
        [['alb',60,'basic'],['glob',35,'accent'],['fib',4,'warn'],['reste',1,'line']].forEach(([id,v,col]) => {
          const rect = S.dar ? S.kutu(x,y+off,44,len*v/100,{r:0,dolgu:id==='reste'?'paper':col+'-soft',renk:col,kesik:id==='reste'}) : S.kutu(x+off,y,len*v/100,45,{r:0,dolgu:id==='reste'?'paper':col+'-soft',renk:col,kesik:id==='reste'});
          s += id==='reste'?rect:D76_buton(id,rect, id==='alb'?'Albúmina':id==='glob'?'Globulinas':'Fibrinógeno'); off += len*v/100;
        });
        const tx = S.dar ? 96 : 40, ty = S.dar ? 98 : 145;
        [['alb','Albúmina 60%'],['glob','Globulinas 35%'],['fib','Fibrinógeno 4%']].forEach(([id,ad],i) => {
          s += D76_buton(id,S.kutu(tx,ty+i*66,S.dar?236:260,48,{yazi:ad,renk:id==='alb'?'basic':id==='glob'?'accent':'warn'}),ad);
        });
        const gy = S.dar ? 390 : 380;
        s += S.t(26,gy-22,'Subgrupos de globulinas',{c:'b'});
        ['α','β','γ'].forEach((ad,i) => { const svg = S.kutu(26+i*104,gy,84,48,{yazi:ad,renk:i===2?'clin':'accent'}); s += i===2?D76_buton('gam',svg,'γ-globulin'):svg; });
        s += S.ok([[276,gy+50],[276,gy+84]],{renk:'clin'});
        s += S.t(276,gy+107,['Células','plasmáticas (Ig)'],{a:'middle',renk:'clin'});
        s += S.t(26,gy+170,['Albúmina, α/β-globulina, fibrinógeno:','sobre todo hígado'],{lh:24});
        s += S.t(26,gy+240,['Toque un sector o su etiqueta.'],{c:'m k'});
        return s;
      },
      metin: p => p.s==='y' ? '<b>Clasificación tradicional.</b> Albúmina 60%, globulinas 35% (α, β, γ), fibrinógeno 4%. Todas, salvo la γ-globulina, se producen en el hígado. Toque un sector o pase a la clasificación funcional. [[K1 s. 371]]' : 'Toque una tarjeta de función. Una misma proteína puede cumplir varias funciones. [[K1 s. 371]]'
    });
    const sec = e => {
      const g = e.target.closest('[data-f76]');
      if (!g || (e.type==='keydown' && e.key!=='Enter' && e.key!==' ')) return;
      if (e.type==='keydown') e.preventDefault();
      el.closest('.viz').querySelector('.viz-cap').textContent = bilgi[g.dataset.f76] + ' [[K1 s. 371]]';
      el.querySelectorAll('[data-f76]').forEach(a => a.setAttribute('aria-pressed',a.dataset.f76===g.dataset.f76));
    };
    el.addEventListener('click',sec); el.addEventListener('keydown',sec);
    return () => { temizle(); el.removeEventListener('click',sec); el.removeEventListener('keydown',sec); };
  };

  D76_VIZ.f76_odem = el => SEKIL.sahne(el, {
    baslik:'Permeabilidad capilar y efecto oncótico de la albúmina', vb:[640,360], vbDar:[360,440], hareket:true, sure:8,
    secenek:{id:'h',ad:'Hasta',liste:[{d:'m',ad:'Anciano malnutrido'},{d:'s',ad:'Sepsis grave'}]},
    ciz:(S,t,p) => {
      const siz = p.h==='s', u = S.clamp(t/6,0,1), top=130, bot=230, right=S.w-24;
      let s = S.t(S.w/2,25,'Albúmina sérica: 20 g/L',{a:'middle',c:'b'});
      s += S.t(24,61,'Intersticio',{c:'m'});
      s += S.kutu(24,bot+10,right-24,15+(siz?u*42:0),{dolgu:siz?'crit-soft':'paper',renk:siz?'crit':'line'});
      s += S.kutu(24,top,right-24,bot-top,{r:0,dolgu:'accent-soft',renk:'accent-soft'});
      const gap = siz?36:5, step=(right-24)/5;
      for(let i=0;i<5;i++) for(const yy of [top,bot]) s += S.cizgi([[24+i*step,yy],[24+(i+1)*step-gap,yy]],{renk:siz?'crit':'muted',w:3});
      s += S.ok([[32,181],[right-8,181]],{renk:'accent',soluk:true});
      s += S.akis([[32,181],[right-8,181]],t,{renk:'accent',n:5,r:3});
      for(let i=0;i<10;i++) {
        const col=i%5, row=Math.floor(i/5), x=24+(col+1)*step-gap/2;
        const start=row?208:151, end=row?270:95;
        const k=siz?S.clamp((u-col*0.09)*1.55,0,1):0;
        const yy=siz?S.lerp(start,end,k):start+(row?-1:1)*5*Math.sin(t*2+col);
        s += D76_alb(S,x,yy,12);
      }
      s += S.t(24,113,'Albúmina (−) · 67 kDa',{c:'k',renk:'basic'});
      s += S.ok([[42,210],[42,259]],{renk:'accent',w:siz?4:1.5});
      s += S.ok([[68,259],[68,210]],{renk:'accent',w:1.5,soluk:siz});
      s += S.t(24, S.dar?325:315, siz?'Gradiente oncótico: se pierde':'Gradiente oncótico: se mantiene',{c:'b',renk:siz?'crit':'ok'});
      s += S.t(24,S.dar?352:340,siz?'Edema: marcado':'Edema: mínimo');
      s += S.t(S.dar?24:355,S.dar?395:315,['Albúmina: presión oncótica','intravascular ≈ 80%'],{c:'k',lh:19});
      return s;
    },
    metin:p => (p.h==='m'?'Capilar intacto: la albúmina de 67 kDa permanece en el vaso y se mantiene el gradiente oncótico; el edema es mínimo.':'Fuga capilar: la albúmina escapa al intersticio, se pierde el gradiente oncótico y el edema periférico es marcado.')+' En ambos casos la albúmina sérica es de 20 g/L. [[K1 s. 371]]'
  });

  D76_VIZ.f76_ilac = el => {
    const ciz = (S,t,i) => {
      const u=S.clamp(t/2.5,0,1), by=S.dar?300:100, bx=S.dar?24:370, bw=S.dar?312:240;
      let s=S.t(24,25,'Albúmina: sitio de unión común',{c:'b'});
      s+=S.kutu(24,45,10,10,{r:1,dolgu:'warn',renk:'warn'})+S.t(42,56,'Warfarina',{c:'k'});
      s+=S.cizgi([[166,55],[172,44],[178,55],[166,55]],{dolgu:'clin',renk:'clin'})+S.t(187,56,'AINE',{c:'k'});
      for(let n=0;n<4;n++) {
        const x=74+(n%2)*145, y=112+Math.floor(n/2)*100;
        s+=D76_alb(S,x,y,28)+S.t(x,y+45,'Albúmina',{a:'middle',c:'k'});
        s+=S.kutu(x+20,y-9,17,18,{dolgu:'paper',renk:'basic',r:3});
        const k=i>=3?1:i===2?u:0, wx=x+28+k*40, wy=y-k*30;
        s+=S.kutu(wx-5,wy-5,10,10,{r:1,dolgu:'warn',renk:'warn'});
        if(i>0) {
          const nx=i===1?S.lerp(x-50,x+8,u):i===2?S.lerp(x+8,x+28,u):x+28, ny=y;
          s+=S.cizgi([[nx-6,ny+6],[nx,ny-6],[nx+6,ny+6],[nx-6,ny+6]],{dolgu:'clin',renk:'clin'});
        }
        if(i===2) s+=S.ok([[x+40,y-7],[x+62,y-25]],{renk:'warn'});
      }
      s+=S.kutu(320,166,10,10,{r:1,dolgu:'warn',renk:'warn'});
      const free=i>=3?0.8:i===2?0.2+u*0.6:0.2, inr=i===3?0.2+u*0.6:0.2;
      [['Warfarina libre',free,'warn'],['TP / INR',inr,'crit']].forEach(([ad,val,col],n)=>{
        const y=by+n*75;
        s+=S.t(bx,y,ad,{c:'b'})+S.kutu(bx,y+12,bw,15,{r:3,dolgu:'paper'})+S.kutu(bx,y+12,bw*val,15,{r:3,dolgu:col,renk:col});
        s+=S.t(bx,y+46,'Bajo',{c:'k m'})+S.t(bx+bw,y+46,'Alto',{a:'end',c:'k m'});
      });
      if(i===3) s+=S.t(bx+bw,by-25,'INR ↑',{a:'end',c:'b',renk:'crit'});
      s+=S.t(24,S.dar?473:300,S.dar?['La albúmina transporta además:','Bilirrubina no conjugada','Sales biliares · Electrolitos','Ácidos grasos libres','Digoxina · Tiopental']:['La albúmina transporta además: bilirrubina no conjugada · sales biliares','electrolitos · ácidos grasos libres · digoxina · tiopental'],{c:'k',lh:20});
      return s;
    };
    return SEKIL.adim(el,{baslik:'Competencia entre la warfarina y un AINE por el sitio de unión',vb:[640,345],vbDar:[360,580],hareket:true,sure:5,
      adimlar:[['Equilibrio','La mayor parte de la warfarina está unida a la albúmina; solo la fracción libre produce el efecto.'],['Se da un AINE','El AINE también se acerca al mismo sitio de unión de la albúmina.'],['Competencia','Los dos fármacos compiten por el mismo sitio; la warfarina desplazada queda libre.'],['Resultado','Al aumentar la warfarina libre, el tiempo de protrombina se prolonga y el INR sube; puede aparecer un efecto tóxico.']].map(([ad,metin],i)=>({ad,metin:metin+' [[K1 s. 372]]',ciz:(S,t)=>ciz(S,t,i)}))});
  };

  D76_VIZ.f76_yuk = el => {
    const duzey = a => a>=0.8?'Normal':a>=0.4?'Bajo':'Muy baja';
    const temizle = SEKIL.sahne(el,{baslik:'Carga de la albúmina, hiato aniónico y unión del calcio',vb:[640,560],vbDar:[360,740],
      param:[{id:'a',ad:'Albúmina',min:0,max:1,adim:0.05,deger:1}],
      ciz:(S,t,p)=>{
        const a=p.a, w=S.w-40, h=35+55*a;
        let s=S.t(20,25,'Hiato aniónico',{c:'b'});
        s+=S.kutu(20,48,90,145,{dolgu:'accent-soft',renk:'accent',yazi:['Cationes','Na⁺, K⁺']});
        s+=S.kutu(130,48+h,90,145-h,{dolgu:'paper',yazi:['Cl⁻','HCO₃⁻']});
        s+=S.kutu(130,48,90,h,{dolgu:'basic-soft',renk:'basic'});
        s+=S.t(175,72,'Alb −',{a:'middle',renk:'basic',c:'k'});
        s+=S.cizgi([[225,48],[235,48],[235,48+h],[225,48+h]],{renk:'basic'});
        s+=S.t(244,118,['Hiato','aniónico'],{c:'k',renk:'basic'});
        s+=S.t(20,220,['Caja superior: aniones no medidos','(albúmina + otros)','Albúmina ↓ → hiato aniónico ↓'],{c:'k',lh:21});
        const py=S.dar?280:280;
        s+=S.t(20,py,'Ácido–base: tendencia a alcalosis leve',{c:'b'});
        const cx=S.w/2, extent=(S.w-80)/2;
        s+=S.cizgi([[40,py+35],[S.w-40,py+35]],{renk:'muted'});
        s+=S.cizgi([[cx,py+27],[cx,py+43]],{renk:'muted'});
        const xx=cx+(1-a)*extent/3;
        s+=S.ok([[xx,py+13],[xx,py+33]],{renk:'accent'});
        s+=S.t(40,py+62,'Acidosis',{c:'k'})+S.t(S.w-40,py+62,'Alcalosis',{a:'end',c:'k'});
        s+=S.t(20,py+90,['Stewart: tiene en cuenta la albúmina','(Capítulo 70).'],{c:'k'});
        const cy=S.dar?460:445, r=18+18*a;
        s+=S.t(20,cy-20,'Unión de Ca²⁺',{c:'b'});
        s+=D76_alb(S,80,cy+36,r);
        for(let n=0;n<Math.round(2+4*a);n++) { const ang=n*Math.PI/3; s+=S.daire(80+Math.cos(ang)*r,cy+36+Math.sin(ang)*r,4,{dolgu:'ok',renk:'ok'}); }
        s+=S.t(150,cy+12,['Albúmina (−)','Se une al Ca²⁺.'],{c:'k',lh:20});
        for(let n=0;n<3;n++) s+=S.daire(160+n*34,cy+55,4,{dolgu:'ok',renk:'ok'});
        s+=S.t(150,cy+84,'Ca²⁺ libre',{c:'k',renk:'ok'});
        if(S.dar) s+=S.t(20,cy+125,['La unión reduce el Ca²⁺ libre.','El control deslizante muestra la fracción unida;','no calcula el cambio del Ca²⁺ libre.'],{c:'k',lh:21});
        else s+=S.t(350,cy+12,['La unión reduce el Ca²⁺ libre.','Cambio del Ca²⁺ libre','no se calcula en este modelo.'],{c:'k',lh:21});
        if(S.dar) s+=S.kutu(20,665,w,58,{yazi:['Grupos –SH:','eliminación de radicales libres'],yc:'k'});
        else s+=S.t(350,cy+85,['Grupos –SH:','eliminación de radicales libres'],{c:'k',lh:20});
        return s;
      },
      metin:p => (p.a>=0.8?'Albúmina normal: la albúmina representa una parte importante de los aniones no medidos; una parte del Ca²⁺ está unida a ella.':'Hipoalbuminemia: el hiato aniónico se reduce, aparece una alcalosis metabólica leve y disminuye el Ca²⁺ unido a la albúmina.')+' Los grupos sulfhidrilo (–SH) eliminan radicales libres. [[K1 s. 372]]'
    });
    // Kitin sayısal çıktısını yalnız bu bileşende nitel ve erişilebilir yap.
    const nitel = () => { const input=el.querySelector('[data-k="a"]'); const ad=duzey(+input.value); el.querySelector('[data-o="a"]').textContent=ad; input.setAttribute('aria-valuetext',ad); };
    nitel(); el.addEventListener('input',nitel);
    return () => { temizle(); el.removeEventListener('input',nitel); };
  };
})();
