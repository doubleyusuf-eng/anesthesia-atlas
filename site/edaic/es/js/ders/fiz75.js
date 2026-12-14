/* Bölüm 75 · Bağışıklık sistemi: özgün, şematik SEKIL bileşenleri. */
(function () {
  'use strict';
  const D75_TEXT = {
  "sistem": {
    "ag": '<b>Antígeno, hapteno, alérgeno.</b> El antígeno es una proteína o un polisacárido; los anticuerpos se unen a él de forma específica. El hapteno solo estimula la respuesta cuando está unido a una proteína transportadora. El alérgeno es un antígeno ambiental, generalmente inocuo, que provoca una respuesta intensa. Abra las demás pestañas. [[K1 s. 360]]',
    "dogal": '<b>Inmunidad innata.</b> Primera línea de defensa: inmediata, inespecífica, sin necesidad de un encuentro previo. Consta de barreras, inflamación, complemento, células y proteínas de fase aguda. [[K1 s. 360]]',
    "kaz": '<b>Inmunidad adquirida.</b> Más lenta, pero específica del microbio y con memoria. Los linfocitos T citotóxicos conducen la inmunidad celular; los linfocitos B y T cooperadores, la humoral (anticuerpos). [[K1 s. 360]]'
  },
  "hucreler": {
    "neu": '<b>Neutrófilo.</b> Los neutrófilos representan el 60% de los leucocitos. Fagocitan (engullen y digieren) bacterias y hongos. Cada uno fagocita ≈ 5–20 bacterias antes de morir. Elija otra célula. [[K1 s. 360]]',
    "mak": '<b>Macrófago.</b> Deriva del monocito que pasa de la sangre al tejido; engulle microorganismos y restos celulares, hasta 100 bacterias antes de morir. [[K1 s. 361]]',
    "eoz": '<b>Eosinófilo.</b> Mata organismos pluricelulares como helmintos y parásitos; junto con los mastocitos participa en la alergia y el asma, y en ambas aumenta el recuento sérico de eosinófilos. [[K1 s. 361]]',
    "baz": '<b>Basófilo.</b> El leucocito menos abundante; es como un mastocito circulante y lleva histamina y heparina en sus gránulos. Alergia y defensa frente a parásitos. [[K1 s. 361]]',
    "nk": '<b>Célula NK.</b> Es un linfocito, pero, a diferencia de los linfocitos B y T, no es específica; destruye células tumorales y células infectadas por virus. Se cree que en la gestante participa en suprimir la inmunidad de la madre para evitar el ataque al feto. [[K1 s. 361]]',
    "mast": '<b>Mastocito.</b> En la lesión tisular y la infección se degranula y libera histamina y otros mediadores inflamatorios; con la IgE es el centro de la hipersensibilidad de tipo I. [[K1 s. 360–361, 367]]'
  },
  "inflamasyon": [
    '<b>1 · Reconocimiento.</b> En el traumatismo se rompe el vaso y los mastocitos se degranulan; en la infección, el macrófago tisular reconoce el microbio, lo engulle y libera IL-1, IL-6 y TNF-α. Avance paso a paso. [[K1 s. 361]]',
    '<b>2 · Vasodilatación.</b> En respuesta a la histamina, las arteriolas se dilatan; aumenta el flujo sanguíneo y llegan a la zona leucocitos y proteínas plasmáticas: enrojecimiento y calor. [[K1 s. 361]]',
    '<b>3 · Fuga venular.</b> Las vénulas poscapilares, de pared fina, se hinchan por el TNF-α y la histamina y se abren los espacios endoteliales; el plasma pasa al intersticio junto con el complemento, las proteínas de la coagulación y, después, los anticuerpos: edema. El complemento vuelve a degranular el mastocito y opsoniza el microbio. [[K1 s. 361]]',
    '<b>4 · Transmigración.</b> La permeabilidad por sí sola no basta: el endotelio muestra moléculas de adhesión, los neutrófilos y macrófagos se frenan, atraviesan el espacio entre las células endoteliales y se dirigen al foco guiados por moléculas quimiotácticas. [[K1 s. 361–362]]',
    '<b>5 · Respuesta sistémica.</b> En la inflamación grave, o cuando el microbio escapa, las citocinas pasan a la circulación: la fiebre aumenta la fagocitosis y perturba la multiplicación bacteriana; se liberan neutrófilos desde la médula y proteínas de fase aguda desde el hígado; la PCR se correlaciona con el grado de inflamación. [[K1 s. 362]]'
  ],
  "kompleman": [
    '<b>1 · Activación.</b> Vía alternativa: contacto con la pared celular de cierto tipo de bacteria. Vía clásica: complejo anticuerpo–antígeno. Avance paso a paso. [[K1 s. 362]]',
    '<b>2 · Lisis celular.</b> Muchas proteínas del complemento forman el complejo de ataque a la membrana y la perforan; el agua entra por el gradiente osmótico y la bacteria se hincha y estalla. [[K1 s. 363]]',
    '<b>3 · Opsonización.</b> Los fragmentos del complemento recubren el microbio y sirven de punto de anclaje para neutrófilos y macrófagos; la fagocitosis es más eficaz. [[K1 s. 363]]',
    '<b>4 · Quimiotaxis.</b> Los fragmentos del complemento dirigen hacia el foco de infección a los leucocitos que han pasado de la circulación al tejido. [[K1 s. 363]]',
    '<b>5 · Degranulación del mastocito.</b> El complemento desencadena la liberación de mediadores vasoactivos como la histamina por los mastocitos locales y aumenta la inflamación. [[K1 s. 363]]'
  ],
  "timus": '<b>La selección continúa.</b> Cada linfocito T llega con un TCR aleatorio; el epitelio tímico muestra todas las proteínas del organismo y la célula que se une con fuerza a una proteína propia muere por apoptosis. Se elimina aproximadamente el 98% y madura el 2%. [[K1 s. 363]]',
  "antikor": [
    '<b>1 · Fagocitosis.</b> El macrófago o la célula dendrítica (en conjunto: célula presentadora de antígenos, CPA) engulle la bacteria y muestra en su superficie pequeños fragmentos (antígeno) con el CMH de clase II. Avance paso a paso. [[K1 s. 365]]',
    '<b>2 · Búsqueda.</b> La CPA va al tejido linfoide cercano, con frecuencia un ganglio linfático; presenta el antígeno a innumerables linfocitos B y T cooperadores, con receptores distintos (BCR en los linfocitos B y TCR en los T cooperadores), y al final encuentra los que encajan exactamente. [[K1 s. 365]]',
    '<b>3 · Clon de T cooperadores.</b> El linfocito T cooperador CD4+ cuyo TCR coincide (el CD4 interactúa con el CMH de clase II) se transforma en blasto, prolifera con rapidez y forma un clon específico del mismo antígeno; una pequeña parte de las células se convierte en linfocitos T cooperadores de memoria latentes. [[K1 s. 365]]',
    '<b>4 · Cerrojo de seguridad.</b> El linfocito B se activa cuando coincide su Ig de superficie (BCR), pero (por lo general) requiere el apoyo del linfocito T cooperador compatible: el antígeno debe encajar exactamente con los receptores de dos células distintas. [[K1 s. 365]]',
    '<b>5 · Células plasmáticas y células de memoria.</b> El linfocito B activado produce un clon con la misma Ig de membrana; la mayoría de las células hijas se diferencia en células plasmáticas y el resto en células de memoria. [[K1 s. 365]]',
    '<b>6 · Producción de anticuerpos.</b> Cada célula plasmática produce ≈ 2000 anticuerpos por segundo; como lo hace a costa de su propia síntesis proteica, vive aproximadamente una semana. Los anticuerpos viajan por la circulación hasta el foco y se unen al antígeno. [[K1 s. 365]]'
  ],
  "yanit": {
    "p": '<b>Respuesta primaria.</b> Desde la entrada del patógeno hasta la producción de anticuerpos pasan ≈ 5 días; sobre todo IgM y después algo de IgG. En los 5 días posteriores a la eliminación del patógeno muere la mayoría de las células plasmáticas y de los linfocitos T cooperadores. Elija «Segundo encuentro». [[K1 s. 365]]',
    "s": '<b>Respuesta secundaria.</b> Se activan los linfocitos T cooperadores y B de memoria; los anticuerpos se producen en horas, la mayoría IgG y poca IgM. La respuesta es tan rápida que el patógeno se elimina antes de que la persona enferme: inmunidad activa. La vacuna prepara esta respuesta de antemano. [[K1 s. 365–366]]'
  },
  "tc": [
    '<b>1 · Escaparate.</b> Todas las células del organismo toman muestras de sus proteínas intracelulares, las procesan y las muestran en la membrana sobre el CMH de clase I; en la célula infectada, la proteína extraña también sale al escaparate. Avance paso a paso. [[K1 s. 366]]',
    '<b>2 · Reconocimiento.</b> El linfocito T citotóxico CD8+ que patrulla (el CD8 interactúa con el CMH de clase I) reconoce con su TCR la proteína extraña. Como del timo solo salen Tc que no se unen a proteínas propias, es muy probable que la célula reconocida esté infectada. [[K1 s. 366]]',
    '<b>3 · Apoptosis.</b> El Tc inicia la apoptosis de la célula huésped; el patógeno queda dentro de la célula. Los macrófagos tisulares engullen la célula muerta y el patógeno intracelular también muere. [[K1 s. 367]]',
    '<b>4 · Clon y patrulla.</b> El Tc se divide con rapidez y produce células hijas con el mismo TCR, que buscan en la circulación otras células infectadas. No hacen falta anticuerpos ni complemento. Por la misma vía se induce la apoptosis de las células malignas que muestran una proteína anómala. [[K1 s. 367]]'
  ],
  "ig": {
    "yapi": '<b>Estructura básica.</b> La región variable (Fab) reconoce el antígeno y se une a él; el Fab de cada anticuerpo es distinto. La región constante (Fc) se une a los fagocitos y al complemento; el Fc de todos los anticuerpos del mismo tipo (IgG, IgM …) es igual. Elija un tipo de Ig. [[K1 s. 367]]',
    "M": '<b>IgM.</b> La Ig mayor, formada por cinco subunidades en Y; es el primer anticuerpo que se produce en la respuesta primaria y se une especialmente bien a los antígenos grandes. [[K1 s. 367]]',
    "G": '<b>IgG.</b> Una sola Y; la Ig más abundante y la única que puede atravesar la placenta. [[K1 s. 367]]',
    "A": '<b>IgA.</b> Dímero de dos Y; en las mucosas (vía aérea, intestino), la saliva, las lágrimas y la leche materna. [[K1 s. 367]]',
    "E": '<b>IgE.</b> Monómero en la superficie del mastocito; al unirse el antígeno, el mastocito se degranula (hipersensibilidad de tipo I). Es baja en el plasma; aumenta en la atopia, la infección parasitaria y la hipersensibilidad. [[K1 s. 367]]',
    "D": '<b>IgD.</b> Monómero situado junto a la IgM en la membrana del linfocito B virgen; su función es incierta. Desaparece cuando el linfocito B se activa y la membrana queda cubierta solo por IgM. [[K1 s. 367]]'
  },
  "hiper": {
    "1": '<b>Tipo I · inmediata.</b> En el primer encuentro se forma IgE específica del alérgeno, que recubre los mastocitos; en una nueva exposición, el alérgeno se une a la IgE y el mastocito se degranula con rapidez y libera histamina, leucotrienos y prostaglandinas. Elija los demás tipos. [[K1 s. 368]]',
    "2": '<b>Tipo II · citotóxica.</b> Los anticuerpos se unen a antígenos de la superficie de las propias células del organismo; el complejo activa el complemento, y siguen la inflamación y la fagocitosis por macrófagos. [[K1 s. 369]]',
    "3": '<b>Tipo III · inmunocomplejos.</b> El anticuerpo (por lo general IgG) se une al antígeno; los complejos circulantes se alojan en los vasos pequeños, las articulaciones y los glomérulos y producen inflamación. [[K1 s. 369]]',
    "4": '<b>Tipo IV · retardada.</b> Mediada por linfocitos T, no por anticuerpos; se desarrolla en 2–3 días. Los linfocitos T cooperadores reconocen el antígeno presentado por la CPA, proliferan y liberan citocinas; el daño lo producen los macrófagos activados. [[K1 s. 369]]'
  },
  "yetmezlik": {
    "p": '<b>Primaria.</b> Defecto del desarrollo del sistema inmunitario: linfocitos T (DiGeorge), linfocitos B y T combinados (inmunodeficiencia combinada grave), linfocitos B (agammaglobulinemia ligada al X), déficit de complemento. Toque una rama. [[K1 s. 367]]',
    "s": '<b>Secundaria.</b> Lo más frecuente es la causa iatrogénica (esteroides, quimioterapia, radioterapia, inmunosupresores de trasplante); también la producen el envejecimiento, la malnutrición, el cáncer (sobre todo leucemia y mieloma) y el SIDA. [[K1 s. 367]]'
  },
  "anestezi": {
    "ale": '<b>Alérgenos (NAP6).</b> La incidencia de anafilaxia en anestesia general es de 1/10 000 y el 4% de los casos son mortales. Causas: antibióticos 47% (sobre todo penicilinas, teicoplanina), relajantes musculares 33% (sobre todo succinilcolina (suxametonio)), antisépticos 9% (incluidos los catéteres centrales impregnados de clorhexidina). Abra las demás pestañas. [[K1 s. 369]]',
    "eng": '<b>Barreras.</b> En el campo quirúrgico se abren la piel o la mucosa; la intubación endotraqueal y el gas seco alteran la función ciliar traqueobronquial y predisponen a la neumonía. [[K1 s. 369]]',
    "bas": '<b>Supresión.</b> La respuesta al estrés, los opioides, los anestésicos volátiles, la transfusión alogénica y la hipotermia suprimen la inmunidad; el propofol no tiene efecto sobre la actividad de las NK. [[K1 s. 369–370]]'
  }
};
  const D75_VIZ = window.VIZ;
  const D75_RM = !!window.VIZ_YARDIM.RM;
  const D75_sec = (pairs) => ({ id:'d', ad:'Vista', liste:pairs.map(([d,ad])=>({d,ad})) });
  const D75_u = (t, seconds=4) => D75_RM ? 1 : Math.min(1,t/seconds);
  const D75_wrap = (text, n=29) => {
    const lines=[]; let line='';
    text.split(' ').forEach(word=>{ if(line && (line+' '+word).length>n){lines.push(line);line=word;}else line+=(line?' ':'')+word; });
    if(line) lines.push(line); return lines;
  };
  const D75_box = (S,x,y,w,text,color='basic',h) => {
    const lines=Array.isArray(text)?text:D75_wrap(text,Math.floor(w/8.5));
    return S.kutu(x,y,w,h||lines.length*19+24,{renk:color,dolgu:color+'-soft',yazi:lines,lh:19,yc:''});
  };
  const D75_Y = (S,x,y,r=15,color='accent',angle=0) => '<g transform="rotate('+angle+' '+x+' '+y+')">'+S.cizgi([[x-r,y-r],[x,y],[x+r,y-r]],{renk:color,w:3})+S.cizgi([[x,y],[x,y+r]],{renk:color,w:3})+'</g>';
  const D75_cell = (S,x,y,label,r=30,color='basic',dead=false) => S.daire(x,y,r,{renk:dead?'muted':color,dolgu:dead?'paper':color+'-soft',soluk:dead})+S.t(x,y+5,label,{a:'middle',c:'b',renk:dead?'muted':color});
  const D75_bug = (S,x,y,r=12) => S.kutu(x-r,y-r/2,2*r,r,{renk:'crit',dolgu:'crit-soft',r:r/2,w:2.5});
  const D75_star = (S,x,y,r=18,color='crit') => S.cizgi(Array.from({length:17},(_,k)=>{const a=k*Math.PI/8,rr=k%2?r*.5:r;return [x+Math.cos(a)*rr,y+Math.sin(a)*rr];}),{renk:color,dolgu:color==='muted'?'paper':color+'-soft'});
  const D75_dots = (S,x,y,u,color='warn',n=10) => Array.from({length:n},(_,i)=>{const a=i*2*Math.PI/n,r=32+u*40;return S.daire(x+Math.cos(a)*r,y+Math.sin(a)*r,3,{renk:color,dolgu:color});}).join('');
  // Vertical flow on phones; paired columns on wide screens. Lines are wrapped before drawing.
  const D75_flow = (S,items,y=20,color='basic',arrows=true) => {
    let out='',yy=y; const w=S.w-48;
    items.forEach((item,i)=>{const lines=D75_wrap(item,Math.floor(w/8.5)),h=lines.length*19+24;
      if(i && arrows)out+=S.ok([ [S.w/2,yy-20],[S.w/2,yy-3]],{renk:color});
      out+=D75_box(S,24,yy,w,lines,color,h); yy+=h+26;
    });return out;
  };
  const D75_scene = (el,name,pairs,ciz,options={}) => SEKIL.sahne(el,{baslik:name,vb:[640,600],vbDar:[360,700],secenek:D75_sec(pairs),ciz,metin:p=>D75_TEXT[name][p.d],...options});
  const D75_steps = (el,name,names,ciz,options={}) => SEKIL.adim(el,{baslik:name,vb:[640,400],vbDar:[360,500],hareket:true,adimlar:names.map((ad,i)=>({ad,metin:D75_TEXT[name][i],ciz:(S,t)=>ciz(S,i,t)})),...options});

  D75_VIZ.f75_sistem = el => D75_scene(el,'sistem',[['ag','Antígeno–hapteno'],['dogal','Innata'],['kaz','Adquirida']],(S,t,p)=>{
    if(p.d==='dogal')return D75_flow(S,[ 'Inmunidad innata: inmediata, inespecífica; no requiere encuentro previo', 'Barreras: piel; sistema de transporte mucociliar; pH gástrico bajo; peristaltismo, bilis; lisozima (saliva, lágrimas): disuelve la pared bacteriana; transferrina mucosa: hierro ↓, proliferación ↓', 'Inflamación · Complemento', 'Células: neutrófilo, macrófago, NK, mastocito, basófilo, eosinófilo', 'Proteínas de fase aguda: PCR, α1-antitripsina' ],20,'basic',false);
    if(p.d==='kaz')return D75_flow(S,['Adquirida: más lenta, específica; gracias a la memoria, mucho más rápida en el segundo encuentro','Celular: T citotóxico (Tc) → patógeno intracelular y célula anómala del huésped','Humoral: B + T cooperador → anticuerpo → patógeno en líquidos corporales'],20,'accent');
    let out=''; const w=S.dar?312:192;
    ['Antígeno','Hapteno','Alérgeno'].forEach((a,i)=>{const x=S.dar?24:16+i*208,y=S.dar?16+i*210:25,c=x+w/2;
      out+=S.kutu(x,y,w,196)+S.t(c,y+26,a,{a:'middle',c:'b'});
      if(i===0)out+=D75_star(S,c,y+84,30)+D75_Y(S,c-25,y+70)+D75_Y(S,c+25,y+70)+S.t(c,y+143,['Proteína o','polisacárido'],{a:'middle'});
      if(i===1)out+=D75_star(S,c-54,y+65,10,'warn')+S.t(c+10,y+70,'Sin respuesta',{c:'m'})+D75_cell(S,c-35,y+117,'',23,'basic')+D75_star(S,c-17,y+107,10,'warn')+S.ok([[c,y+116],[c+28,y+116]])+D75_Y(S,c+48,y+116)+S.t(c,y+157,['Responde con portador','También se une al hapteno libre'],{a:'middle',c:'k'});
      if(i===2)out+=D75_star(S,c-40,y+82,20,'ok')+S.ok([[c-12,y+82],[c+12,y+82]],{renk:'warn'})+D75_star(S,c+45,y+82,28,'warn')+S.t(c,y+143,['Inocuo, pero','respuesta intensa'],{a:'middle'});
    }); return out;
  },{vb:[640,570],vbDar:[360,720]});

  D75_VIZ.f75_hucreler = el => D75_scene(el,'hucreler',[['neu','Neutrófilo'],['mak','Macrófago'],['eoz','Eosinófilo'],['baz','Basófilo'],['nk','Célula NK'],['mast','Mastocito']],(S,t,p)=>{
    const u=D75_u(t,5),phag=['neu','mak'].includes(p.d),x=S.w/2-70,y=150;
    let out=S.t(S.w/2,28,p.d==='neu'?'60% de los leucocitos':p.d==='mak'?'Monocito → macrófago tisular':'Inmunidad innata',{a:'middle',c:'b'});
    if(p.d==='neu')out+=S.kutu(30,44,S.w-60,9,{dolgu:'line',renk:'line'})+S.kutu(30,44,(S.w-60)*.6,9,{dolgu:'basic',renk:'basic'});
    out+=D75_cell(S,x,y,'',p.d==='mak'?55:46,'basic',phag&&u===1);
    const lobes=p.d==='neu'?3:p.d==='eoz'?2:1;
    for(let i=0;i<lobes;i++)out+=S.daire(x+(i-(lobes-1)/2)*18,y,12,{renk:'basic',dolgu:'basic',soluk:phag&&u===1});
    if(phag){ const cap=p.d==='neu'?12:100,count=Math.min(cap,Math.floor(u*cap));
      if(u<1)out+=D75_bug(S,x+60+(1-(t%1))*70,y-20);
      out+=S.t(S.w/2,240,`${count} bacterias engullidas${u===1?' · la célula muere':''}`,{a:'middle',c:'b'});
      out+=D75_box(S,24,275,S.w-48,p.d==='neu'?['Fagocitosis de bacterias y hongos','≈ 5–20 bacterias antes de morir','Este ciclo: 12 bacterias']:['Microorganismos y restos celulares','≤ 100 bacterias antes de morir']);
    }else if(p.d==='nk'){
      out+=D75_cell(S,x+145,y-40,'Con virus',38,'crit',u>.5)+D75_cell(S,x+145,y+50,'Tumor',38,'clin',u>.8)+S.ok([[x+45,y],[x+107,y-30]],{renk:'accent'})+S.ok([[x+45,y],[x+107,y+45]],{renk:'accent'});
      out+=D75_box(S,24,280,S.w-48,['Linfocito inespecífico','Contacto → muerte de la célula diana']);
    }else{
      out+=D75_dots(S,x,y,u,'warn');
      if(p.d==='eoz')out+=S.cizgi([[x+85,y-40],[x+130,y-25],[x+105,y],[x+145,y+25],[x+120,y+45]],{renk:'crit',w:12});
      for(let i=0;i<9;i++)out+=S.daire(x-25+(i%3)*23,y-27+Math.floor(i/3)*25,4,{dolgu:'warn',renk:'warn'});
      out+=D75_box(S,24,280,S.w-48,p.d==='eoz'?['Gránulos → helminto / parásito','Eosinófilos ↑ en alergia y asma']:p.d==='baz'?['Histamina + heparina','Leucocito menos abundante','Alergia y defensa frente a parásitos']:['Histamina y mediadores inflamatorios','Lesión tisular / infección','IgE → hipersensibilidad de tipo I']);
    } return out;
  },{hareket:true,sure:6,vb:[640,420],vbDar:[360,430]});

  D75_VIZ.f75_inflamasyon = el => D75_steps(el,'inflamasyon',['Reconocimiento','Vasodilatación','Fuga venular','Transmigración','Respuesta sistémica'],(S,i,t)=>{
    const w=S.w,u=D75_u(t),ys=70,dh=i===1?20+u*18:20;
    let out=S.t(16,28,'Arteriola',{c:'b'})+S.t(w*.43,28,'Capilar',{a:'middle'})+S.t(w-12,28,['Vénula','poscapilar'],{a:'end'});
    out+=S.cizgi([[16,ys-dh],[w*.31,ys-dh],[w*.43,60],[w-16,60]],{renk:'line',w:4})+S.cizgi([[16,ys+dh],[w*.31,ys+dh],[w*.43,90],[w*.63,90]],{renk:'line',w:4});
    for(let k=0;k<3;k++)out+=S.cizgi([[w*.66+k*(w*.09),90],[w*.66+k*w*.09+w*.06,90]],{renk:'line',w:2});
    out+=S.akis([[20,ys],[w-20,ys]],t,{renk:'crit',n:i===1?10:5,hiz:i===1?.65:.3})+S.kutu(12,122,w-24,S.h-135,{renk:'line',dolgu:i===2?'accent-soft':'paper'})+S.t(24,147,'Intersticio',{c:'m'});
    const cx=w/2;
    if(i===0){out+=S.t(30,184,'Traumatismo',{c:'b'})+S.cizgi([[30,205],[70,205],[80,220],[90,195],[105,205]],{renk:'crit'})+D75_cell(S,75,275,'Mastoc.',27)+D75_dots(S,75,275,u)+S.t(w-24,184,'Infección',{a:'end',c:'b'})+D75_cell(S,w-85,235,'CPA',30)+D75_bug(S,w-55-u*20,230)+S.ok([[w-85,274],[cx,310]],{renk:'warn'})+S.t(cx,352,['IL-1 · IL-6 · TNF-α','→ mastocito'],{a:'middle'});}
    if(i===1)out+=D75_flow(S,['Histamina → la arteriola se dilata','Flujo sanguíneo ↑','Enrojecimiento y calor'],172,'warn');
    if(i===2)out+=S.akis([[w*.79,80],[w*.79,174]],t,{renk:'accent',n:5})+D75_flow(S,['Plasma → edema','Complemento · proteína de coagulación · anticuerpo (después)','Complemento → degranulación del mastocito + opsonización del microbio'],190,'accent');
    if(i===3){ const path=[[w*.55,76],[w*.8,76],[w*.8,130],[w*.7,240],[w*.48,315]],pos=S.boyunca(path,u); out+=S.ok(path,{renk:'ok',kesik:true})+D75_cell(S,pos[0],pos[1],'',13)+S.t(26,185,['Adhesión → frenado','Paso entre células endoteliales'],{})+S.t(26,263,['Señal quimiotáctica','→ Va al foco'],{});for(let k=0;k<4;k++)out+=S.cizgi([[w*.7+k*15,87],[w*.7+k*15,98]],{renk:'ok',w:3}); out+=D75_star(S,w*.48,340,20);}
    if(i===4)out+=D75_flow(S,['Fiebre: fagocitosis ↑, multiplicación bacteriana ↓','Médula ósea → neutrófilos','Hígado → proteínas de fase aguda; PCR ∝ inflamación'],170,'clin');
    return out;
  },{vb:[640,470],vbDar:[360,520]});

  const D75_sirsParams=[{id:'t',ad:'Temperatura',min:34,max:41,adim:.1,deger:37,birim:'°C'},{id:'kh',ad:'FC',min:50,max:160,adim:1,deger:80,birim:'/min'},{id:'sh',ad:'FR',min:8,max:40,adim:1,deger:14,birim:'/min'},{id:'wbc',ad:'Leucocitos',min:1,max:25,adim:.5,deger:8,birim:'× 10⁹/L'}];
  const D75_criteria=p=>[p.t<36||p.t>38,p.kh>90,p.sh>20,p.wbc<4||p.wbc>12];
  const D75_n=p=>D75_criteria(p).filter(Boolean).length;
  const D75_f=n=>Number(n).toFixed(1).replace('.',',');
  D75_VIZ.f75_sirs=el=>SEKIL.sahne(el,{baslik:'Criterios de SRIS y sus consecuencias sistémicas',vb:[640,1040],vbDar:[360,1280],param:D75_sirsParams,ciz:(S,t,p)=>{
    const n=D75_n(p),flags=D75_criteria(p),bounds=[[36,38],[50,90],[8,20],[4,12]];let out=S.rozet(S.w/2,25,`${n}/4 criterios · ${n>=2?'SRIS':'sin SRIS'}`,{renk:n>=2?'crit':'ok',dolgu:n>=2?'crit-soft':'ok-soft'});
    D75_sirsParams.forEach((q,i)=>{const y=75+i*85,X=v=>30+(v-q.min)/(q.max-q.min)*(S.w-60),b=bounds[i];
      out+=S.t(24,y,`${q.ad}: ${i===0||i===3?D75_f(p[q.id]):p[q.id]} ${q.birim}${flags[i]?' ✓':''}`,{c:'b',renk:flags[i]?'warn':'ink'})+S.cizgi([[30,y+24],[S.w-30,y+24]],{renk:'line',w:9})+S.cizgi([[X(b[0]),y+24],[X(b[1]),y+24]],{renk:'ok-soft',w:9});
      b.forEach((v,j)=>{if(i===1||i===2){if(j===0)return;}out+=S.cizgi([[X(v),y+12],[X(v),y+34]],{renk:'muted',kesik:true})+S.t(X(v),y+53,String(v),{a:'middle'});});
      out+=S.daire(X(p[q.id]),y+24,6,{dolgu:flags[i]?'warn':'ok',renk:'ink'});
    });
    out+='<g opacity="'+(n>=2?1:.38)+'">'+D75_flow(S,['Vasodilatación generalizada → hipotensión sistémica; fuga venular → pérdida de líquido intravascular','Migración de neutrófilos a órganos distantes; estado procoagulante → trombosis microvascular','Depresión miocárdica: retraso en la captación / liberación de Ca²⁺ del RS','Disfunción mitocondrial → fosforilación oxidativa insuficiente','Estas alteraciones → aporte de O₂ a los tejidos ↓','→ Disfunción multiorgánica: isquemia macro + microvascular','→ Más común: pulmón → SDRA'],420,'clin',false)+'</g>';
    out+=S.t(24,S.h-65,D75_wrap('Desencadenante: lo más frecuente, infección grave (sobre todo gramnegativos); también pancreatitis aguda, traumatismo grave',S.dar?34:65),{c:'m'});return out;
  },metin:p=>`<b>${D75_n(p)}/4 criterios.</b> Temperatura de ${D75_f(p.t)} °C, frecuencia cardiaca de ${p.kh}/min, frecuencia respiratoria de ${p.sh}/min, leucocitos ${D75_f(p.wbc)} × 10⁹/L: SRIS ${D75_n(p)>=2?'presente. El patrón de la inflamación local se extiende a todo el organismo; el aporte de O₂ disminuye y puede aparecer disfunción multiorgánica.':'ausente. Mueva los deslizadores; cuando se cumplen dos criterios se iluminan las consecuencias sistémicas.'} [[K1 s. 362]]`});

  D75_VIZ.f75_kompleman=el=>D75_steps(el,'kompleman',['Activación','Complejo de ataque a la membrana','Opsonización','Quimiotaxis','Mastocito'],(S,i,t)=>{
    const x=S.w/2,y=180,u=D75_u(t); let out=S.t(x,28,'Complemento: 25 proteínas',{a:'middle',c:'b'});
    if(i===0){out+=D75_box(S,24,48,S.w-48,['Alternativa: contacto con la pared bacteriana','Clásica: complejo anticuerpo–antígeno'],'ok');out+=D75_bug(S,x,y+25,42)+D75_Y(S,x+27,y+6)+S.ok([[x-75,y],[x-40,y+15]],{renk:'ok'});}
    if(i===1){if(u<.85)out+=D75_bug(S,x,y,35+u*20);else for(let k=0;k<6;k++)out+=D75_bug(S,x+Math.cos(k)*65,y+Math.sin(k)*45,8);
      out+=S.daire(x-35,y,14,{renk:'ok',w:5})+S.ok([[x-110,y],[x-12,y]],{renk:'basic'})+S.akis([[x-110,y],[x-12,y]],t,{renk:'basic'})+S.t(x,290,['Complejo de ataque a la membrana → poro','Entrada de agua → hinchazón → lisis'],{a:'middle'});}
    if(i===2){const bx=x+55-75*u;out+=D75_cell(S,x-65,y,'Macrófago',55)+D75_bug(S,bx,y,24);for(let k=0;k<8;k++)out+=S.daire(bx+Math.cos(k*Math.PI/4)*30,y+Math.sin(k*Math.PI/4)*20,4,{renk:'ok',dolgu:'ok'});out+=S.t(x,290,['Bacteria recubierta de complemento','Anclaje → fagocitosis'],{a:'middle'});}
    if(i===3){for(let k=0;k<7;k++)out+=S.daire(45+k*(S.w-90)/6,y,3+k,{renk:'ok',dolgu:'ok',soluk:k<3});out+=S.ok([[35,y+60],[S.w-40,y+60]],{renk:'ok'})+D75_cell(S,45+u*(S.w-130),y-35,'',20)+D75_star(S,S.w-45,y-30)+S.t(x,290,['Densidad de señal creciente →','El leucocito va al foco de infección'],{a:'middle'});}
    if(i===4)out+=D75_cell(S,x,y,'Mastoc.',43)+D75_dots(S,x,y,u)+S.t(x,290,['Complemento → degranulación','Histamina → inflamación ↑'],{a:'middle'});
    if(i===0)for(let k=0;k<12;k++)out+=S.daire(x+Math.cos(k*Math.PI/6)*90,y+25+Math.sin(k*Math.PI/6)*50,4,{renk:'ok',dolgu:'ok'});
    return out;
  },{vb:[640,360],vbDar:[360,360]});

  D75_VIZ.f75_timus=el=>SEKIL.sahne(el,{baslik:'Selección tímica',vb:[640,680],vbDar:[360,730],hareket:true,sure:10,metin:()=>D75_TEXT.timus,ciz:(S,t)=>{
    const u=D75_u(t,9),n=Math.min(50,Math.floor(u*50)),m=n===50?1:0,x=S.w/2;
    let out=D75_box(S,24,18,S.w-48,['Médula ósea · progenitor linfoide común','B: madura en la médula, se prueba su autorreactividad','→ se almacena en el tejido linfoide'],'accent')+S.ok([[x,110],[x,140]],{renk:'accent'})+S.t(x,162,'Linfocitos T → Timo',{a:'middle',c:'b'});
    out+=S.kutu(24,185,S.w-48,220,{renk:'basic',dolgu:'basic-soft'});
    for(let k=0;k<3;k++){const xx=65+k*(S.w-130)/2;out+=D75_cell(S,xx,235,'Epitelio',28)+D75_star(S,xx,273,8,k===1?'ok':'basic');}
    out+=S.t(x,307,'Encuentro con proteínas propias',{a:'middle'});
    for(let k=0;k<10;k++){const cx=45+k*(S.w-90)/9;out+=D75_cell(S,cx,350,'',8,'accent',k<9&&n>k*5)+D75_star(S,cx,337,4,'accent');}
    out+=S.t(x,390,'Autorreactividad fuerte → apoptosis',{a:'middle'});
    out+=D75_box(S,24,428,S.w-48,[`Entran: ${n}`,`Eliminados: ${n-m} (≈ 98%)`,`Maduran: ${m} (≈ 2%)`],'accent')+S.t(x,550,'≈ 100 millones de TCR distintos',{a:'middle',c:'b'})+D75_box(S,24,575,S.w-48,'DiGeorge: defecto congénito de la línea media; aplasia del timo → el linfocito T no madura → inmunodeficiencia grave','clin');return out;
  }});

  D75_VIZ.f75_antikor=el=>D75_steps(el,'antikor',['Fagocitosis','Viaje al ganglio linfático','Activación de Th','Doble coincidencia','Clon y diferenciación','Fábrica de anticuerpos'],(S,i,t)=>{
    const x=S.w/2,u=D75_u(t),y=175;let out=S.t(x,25,i===0?'Foco de infección':i===5?'Ganglio linfático → circulación → foco':'Ganglio linfático',{a:'middle',c:'b'})+S.kutu(16,55,S.w-32,255,{renk:i===0?'crit':'accent',dolgu:'paper'});
    if(i===0||i===1){const ax=i===0?x:x-70+u*70;out+=D75_cell(S,ax,y,'CPA',42)+D75_bug(S,ax+65-u*35,y-25)+D75_Y(S,ax+37,y-42,12)+D75_star(S,ax+37,y-57,6);out+=S.t(x,280,'Fragmento de antígeno + CMH II',{a:'middle'});if(i===1)out+=D75_cell(S,x+95,110,'Th',25,'accent')+D75_cell(S,x+95,225,'B',25,'accent');}
    if(i===2){out+=D75_cell(S,x-85,125,'CPA',30)+S.ok([[x-48,125],[x-12,125]],{renk:'accent'})+D75_cell(S,x+25,125,'CD4+',32,'accent')+S.t(x,70,'CMH II ↔ CD4 · TCR ↔ antígeno',{a:'middle'});for(let k=0;k<6;k++)out+=D75_cell(S,x-110+k*44,230,k===5?'mTh':'Th',19,'accent');out+=S.t(x,282,'Clon específico + Th de memoria',{a:'middle'});}
    if(i===3)out+=D75_cell(S,x,y,'B',36,'accent')+D75_Y(S,x-35,y-30)+D75_star(S,x-48,y-48,9)+D75_cell(S,x+100,y,'Th',28,'accent')+S.ok([[x+67,y],[x+40,y]],{renk:'accent'})+S.t(x,100,'BCR + antígeno ✓',{a:'middle'})+S.t(x,265,'Ayuda de Th compatible ✓',{a:'middle'});
    if(i===4){out+=D75_cell(S,x,110,'B',28,'accent');for(let k=0;k<4;k++){const xx=x-108+k*72;out+=S.ok([[x,143],[xx,194]],{renk:'accent'})+D75_cell(S,xx,230,k===3?'mB':'P',27,'accent');}out+=S.t(x,290,'P: plasmática · mB: B de memoria',{a:'middle'});}
    if(i===5){out+=D75_cell(S,x-85,y,'P',40,'accent')+S.ok([[x-40,y],[x+80,y]],{renk:'accent'});for(let k=0;k<4;k++)out+=D75_Y(S,x-25+((D75_RM?k/4:(t*.2+k/4)%1))*120,y,10);out+=D75_bug(S,x+110,y,17)+S.t(x,90,'≈ 2000 anticuerpos/s',{a:'middle',c:'b'})+S.t(x,270,'Vida de la célula plasmática ≈ 1 semana',{a:'middle'});}
    out+=D75_box(S,24,340,S.w-48,[['CPA: macrófago / célula dendrítica','Fagocitosis → presentación de antígeno'],['Entre distintos BCR y TCR,','se seleccionan las células que coinciden con el antígeno'],['CD4: interactúa con el CMH II','TCR: reconoce el antígeno presentado'],['Encaje en dos células','Seguridad para la activación de B'],['Hijas de igual especificidad','La mayoría plasmáticas, algunas de memoria'],['Los anticuerpos vuelven al foco por la circulación','Unión específica al antígeno']][i],'accent');return out;
  },{vb:[640,440],vbDar:[360,450]});

  const D75_g=(x,m,s)=>Math.exp(-Math.pow((x-m)/s,2));
  const D75_gate=(x,start,span)=>{const u=Math.max(0,Math.min(1,(x-start)/span));return u*u*(3-2*u);};
  D75_VIZ.f75_yanit=el=>SEKIL.grafik(el,{baslik:'Respuesta de anticuerpos primaria y secundaria',vb:[640,340],vbDar:[380,380],secenek:D75_sec([['p','Primer encuentro'],['s','Segundo encuentro']]),x:{min:0,max:40,ad:'Tiempo (días)',adimlar:[0,10,20,30,40]},y:{min:0,max:100,ad:'Nivel relativo de anticuerpos',adimlar:[0,50,100]},egriler:[{renk:'accent',goster:p=>p.d==='p',f:x=>30*D75_g(x,9,3.5)*D75_gate(x,4.5,1.5)},{renk:'basic',goster:p=>p.d==='p',f:x=>12*D75_g(x,14,5)*D75_gate(x,5,2)},{renk:'accent-soft',goster:p=>p.d==='s',f:x=>30*D75_g(x,9,3.5)*D75_gate(x,4.5,1.5)},{renk:'basic-soft',goster:p=>p.d==='s',f:x=>12*D75_g(x,14,5)*D75_gate(x,5,2)},{renk:'basic',goster:p=>p.d==='s',f:x=>95*D75_g(x,25,4)*D75_gate(x,20,.5)},{renk:'accent',goster:p=>p.d==='s',f:x=>15*D75_g(x,23,2.5)*D75_gate(x,20,.5)}],dikey:p=>p.d==='s'?[{x:0},{x:20}]:[{x:0},{x:5}],bolgeler:p=>p.d==='s'?[{x1:20,x2:20.5}]:[{x1:0,x2:5}],ek:(S,p,X,Y)=>S.t(X(39),Y(88),['IgM','IgG'],{a:'end',renk:'muted'})+S.cizgi([[X(31),Y(90)],[X(34),Y(90)]],{renk:'accent',w:3})+S.cizgi([[X(31),Y(90)+17],[X(34),Y(90)+17]],{renk:'basic',w:3})+S.t(X(1),Y(94),p.d==='p'?['1.er encuentro','≈ 5 días de latencia']:['1.er encuentro','Día 20: 2.º encuentro','Respuesta: en horas'],{c:'k'}),okuma:p=>D75_TEXT.yanit[p.d]});

  D75_VIZ.f75_tc=el=>D75_steps(el,'tc',['Escaparate','Patrulla y reconocimiento','Apoptosis y limpieza','Expansión clonal'],(S,i,t)=>{
    const x=S.w/2,u=D75_u(t);let out=S.t(x,27,'CMH I ↔ CD8 · antígeno ↔ TCR',{a:'middle',c:'b'});
    if(i<3){out+=D75_cell(S,x-65,170,i===2?'Célula muerta':'Huésped',i===2?48-15*u:55,'basic',i===2)+D75_star(S,x-80,145,9)+D75_star(S,x-45,190,7)+D75_Y(S,x-12,150,12,'muted',90)+D75_star(S,x,150,7,i===0&&u<.4?'ok':'crit');
      if(i===0)out+=S.ok([[x-55,130],[x-5,140]],{renk:'crit'})+S.t(x,275,['Proteína intracelular → superficie','Muestra de proteína propia / extraña'],{a:'middle'});
      if(i===1)out+=D75_cell(S,x+115-u*65,170,'CD8+',32,'accent')+S.t(x,275,['El Tc se acerca → el TCR coincide','Se reconoce la célula infectada'],{a:'middle'});
      if(i===2)out+=D75_cell(S,x+95-u*40,170,'Macrófago',47)+S.t(x,275,['El patógeno queda dentro de la célula muerta','El macrófago la engulle → el patógeno muere'],{a:'middle'});
    }else{const n=u<.25?1:u<.5?2:u<.75?4:8;for(let k=0;k<n;k++)out+=D75_cell(S,x-105+(k%4)*70,90+Math.floor(k/4)*65,'Tc',23,'accent');out+=S.ok([[x,205],[x,245]],{renk:'accent'})+D75_box(S,24,255,S.w-48,['Nueva célula infectada / tumoral','Proteína anómala → reconocimiento → apoptosis'],'clin');}
    out+=S.t(x,370,['Ejemplos de patógenos intracelulares: algunos virus,','parásitos, levaduras, M. tuberculosis'],{a:'middle',c:'k'});return out;
  },{vb:[640,420],vbDar:[360,420]});

  D75_VIZ.f75_ig=el=>D75_scene(el,'ig',[['yapi','Estructura'],['M','IgM'],['G','IgG'],['A','IgA'],['E','IgE'],['D','IgD']],(S,t,p)=>{
    const x=S.w/2,y=165;let out='';
    if(p.d==='yapi'){
      out+=S.t(x,25,['2 cadenas pesadas + 2 ligeras','Dos sitios de unión al antígeno'],{a:'middle',c:'b'});
      [-1,1].forEach(sign=>{out+=S.cizgi([[x+sign*8,y+85],[x+sign*8,y],[x+sign*65,y-65]],{renk:'basic',w:7})+S.cizgi([[x+sign*29,y-5],[x+sign*83,y-62]],{renk:'accent',w:5})+S.cizgi([[x+sign*52,y-50],[x+sign*65,y-65]],{renk:'accent-soft',w:9})+S.cizgi([[x+sign*70,y-49],[x+sign*83,y-62]],{renk:'accent-soft',w:7})+S.cizgi([[x+sign*31,y-25],[x+sign*44,y-20]],{renk:'warn',w:3});});
      out+=S.cizgi([[x-8,y+10],[x+8,y+10]],{renk:'warn',w:3})+S.cizgi([[x-8,y+22],[x+8,y+22]],{renk:'warn',w:3});
      out+=S.t(x,285,'Fc: unión al complemento y a los fagocitos',{a:'middle',c:'k'})+D75_box(S,24,320,S.w-48,['Fab: brazos; se une al antígeno','Regiones variables en los extremos','Cadena pesada: azul · ligera: color de acento','Enlaces amarillos: puentes disulfuro'],'accent');
    }else{
      if(p.d==='M')for(let k=0;k<5;k++){const a=k*2*Math.PI/5;out+=D75_Y(S,x+Math.sin(a)*62,y-Math.cos(a)*62,28,'accent',k*72)+S.cizgi([[x,y],[x+Math.sin(a)*34,y-Math.cos(a)*34]],{renk:'line'});}
      if(p.d==='A')out+=D75_Y(S,x-60,y,34,'accent',-90)+D75_Y(S,x+60,y,34,'accent',90)+S.cizgi([[x-26,y],[x+26,y]],{renk:'line',w:3});
      if(p.d==='G')out+=D75_Y(S,x,y,62);
      if(p.d==='E'||p.d==='D'){out+=S.kutu(35,y+50,S.w-70,75,{renk:'basic',dolgu:'basic-soft'})+S.t(x,y+97,p.d==='E'?'Mastocito':'Linfocito B virgen',{a:'middle'})+D75_Y(S,x-40,y+17,33)+S.t(x-40,y-32,p.d==='E'?'IgE':'IgD',{a:'middle'});if(p.d==='D')out+=D75_Y(S,x+45,y+17,33)+S.t(x+45,y-32,'IgM',{a:'middle'});}
      const label={M:['Pentámero · 5 Y','Primera en la respuesta primaria; la Ig mayor'],G:['Monómero · la Ig más abundante','Atraviesa la placenta'],A:['Dímero · 2 Y','Mucosas, saliva, lágrimas, leche materna'],E:['Monómero · unida al mastocito por el Fc','Antígeno → degranulación'],D:['Monómero · junto a la IgM','Membrana del linf. B virgen']};out+=D75_box(S,24,325,S.w-48,label[p.d],'accent');
    }return out;
  },{vb:[640,470],vbDar:[360,470]});

  const D75_examples={
    '1':['Asma: alérgeno inhalado → broncoespasmo (histamina, leucotrienos)','Rinitis alérgica: polen → picor ocular, inflamación mucosa, moco ↑','Anafilaxia: alérgeno circulante → vasodilatación, broncoespasmo, extravasación de líquido; la más grave con entrada intravascular'],
    '2':['PTI: la IgG recubre plaquetas y megacariocitos → los macrófagos del bazo / hígado los engullen → plaquetas ↓','Goodpasture: IgG → colágeno de tipo IV (glomérulo, alvéolo) → lesión renal aguda, hemorragia pulmonar'],
    '3':['LES: anticuerpo antinuclear + antígeno nuclear → piel, glomérulo, articulación','Pulmón del granjero: esporas de moho inhaladas → depósito de complejos en el pulmón'],
    '4':['Tuberculosis: granuloma caseificante; el paciente con SIDA sin linfocitos T cooperadores es sensible a M. tuberculosis','Níquel → dermatitis de contacto: reacción cutánea retardada']
  };
  D75_VIZ.f75_hiper=el=>D75_scene(el,'hiper',[['1','Tipo I'],['2','Tipo II'],['3','Tipo III'],['4','Tipo IV']],(S,t,p)=>{
    const x=S.w/2,u=D75_u(t,5);let out='';
    if(p.d==='1')out+=D75_cell(S,x,125,'Mastoc.',40)+D75_Y(S,x-25,86)+D75_Y(S,x+25,86)+S.cizgi([[x-25,67],[x+25,67]],{renk:'ok',w:3})+D75_star(S,x,60,12,'ok')+D75_dots(S,x,125,u)+S.t(x,225,['Entrecruzamiento de IgE → degranulación','Histamina · leucotrieno · prostaglandina'],{a:'middle'});
    if(p.d==='2')out+=D75_cell(S,x-65,125,'Plaqueta',39,'basic')+D75_Y(S,x-35,90)+D75_dots(S,x-65,125,0,'ok',6)+D75_cell(S,x+100-u*40,125,'Macrófago',43)+S.t(x,225,['Antígeno de superficie + IgG → complemento','Inflamación + fagocitosis'],{a:'middle'});
    if(p.d==='3'){out+=S.cizgi([[25,75],[S.w-25,75]],{renk:'line',w:3})+S.cizgi([[25,155],[S.w-25,155]],{renk:'line',w:3});for(let k=0;k<3;k++){const xx=65+k*(S.w-130)/2,yy=95+u*55;out+=D75_Y(S,xx,yy,12)+D75_star(S,xx-12,yy-13,6)+S.daire(xx,160,20,{renk:'warn',soluk:u<.7});}out+=S.t(x,225,['Se depositan complejos antígeno–IgG','Vaso pequeño · articulación · glomérulo'],{a:'middle'});}
    if(p.d==='4'){out+=D75_cell(S,x-105,78,'CPA',25)+S.ok([[x-75,78],[x-45,78]],{renk:'accent'})+D75_cell(S,x-12,78,'Th',27,'accent')+S.ok([[x+20,78],[x+65,110]],{renk:'warn'});for(let k=0;k<6;k++)out+=D75_cell(S,x+70+Math.cos(k*Math.PI/3)*29,150+Math.sin(k*Math.PI/3)*29,'',15);out+=D75_star(S,x+70,150,10,'muted')+S.t(x,225,['Th → citocina → macrófago','Células gigantes; necrosis central'],{a:'middle'});}
    out+=D75_flow(S,D75_examples[p.d],275,'clin',false);
    out+=S.cizgi([[35,S.h-55],[S.w-35,S.h-55]],{renk:'line',w:4})+S.daire(p.d==='1'?40:p.d==='4'?S.w-40:S.w/2,S.h-55,6,{renk:'accent',dolgu:'accent'})+S.t(24,S.h-25,'Minutos',{c:'k'})+S.t(S.w-24,S.h-25,'2–3 días',{a:'end',c:'k'});return out;
  },{hareket:true,sure:6,vb:[640,740],vbDar:[360,860]});

  D75_VIZ.f75_yetmezlik=el=>D75_scene(el,'yetmezlik',[['p','Primaria'],['s','Secundaria']],(S,t,p)=>{
    let out=D75_box(S,24,15,S.w-48,'Inmunodeficiencia: sistema inmunitario alterado / ausente → infecciones oportunistas y algunos cánceres ↑','clin');
    const y=S.dar?145:110;out+=S.ok([ [S.w/2,y-30],[S.w*.26,y]],{renk:'clin',soluk:p.d!=='p'})+S.ok([ [S.w/2,y-30],[S.w*.74,y]],{renk:'clin',soluk:p.d!=='s'})+S.rozet(S.w*.26,y+20,'Primaria',{renk:p.d==='p'?'clin':'muted',dolgu:p.d==='p'?'clin-soft':'paper'})+S.rozet(S.w*.74,y+20,'Secundaria',{renk:p.d==='s'?'clin':'muted',dolgu:p.d==='s'?'clin-soft':'paper'});
    const rows=p.d==='p'?['Linfocito T: DiGeorge → aplasia del timo','B + T: inmunodeficiencia combinada grave','Linfocito B: agammaglobulinemia ligada al X → sin síntesis de anticuerpos','Complemento: déficit de una proteína → infección / enfermedad autoinmune']:['Iatrogénica: esteroides, quimioterapia, radioterapia, inmunosupresores de trasplante','Envejecimiento, malnutrición → función general ↓','Enfermedad: cáncer (leucemia, mieloma), SIDA'];return out+D75_flow(S,rows,y+65,'clin',false);
  },{vb:[640,650],vbDar:[360,710]});

  D75_VIZ.f75_anestezi=el=>D75_scene(el,'anestezi',[['ale','Alérgenos (NAP6)'],['eng','Barreras'],['bas','Supresión']],(S,t,p)=>{
    const x=S.w/2;
    if(p.d==='ale'){let out=S.t(x,26,['1/10 000 anestesias generales','El 4% de los casos son mortales'],{a:'middle',c:'b'});
      [['Antibiótico',47,'Penicilina, teicoplanina'],['Relajante muscular',33,'Succinilcolina'],['Antiséptico',9,'Clorhexidina; catéter central impregnado']].forEach(([name,n,note],i)=>{const y=95+i*125,w=S.w-100;out+=S.t(25,y,name,{c:'b'})+S.kutu(25,y+14,w,18,{renk:'line',dolgu:'paper',r:3})+S.kutu(25,y+14,w*n/50,18,{renk:'clin',dolgu:'clin',r:3})+S.t(35+w*n/50,y+29,n+'\x25',{c:'b'})+S.t(25,y+60,D75_wrap(note,S.dar?34:65),{c:'k'});});
      out+=S.t(25,485,'Escala: 0–50%',{c:'m'})+D75_box(S,24,520,S.w-48,'Raros: látex, coloide, hemoderivado, anestésico local de tipo amida, agente de inducción','clin');return out;
    }
    if(p.d==='eng')return D75_cell(S,x,65,'',28)+S.kutu(x-55,100,110,150,{renk:'line',dolgu:'basic-soft'})+S.cizgi([[x-55,120],[x-95,210]],{renk:'line',w:9})+S.cizgi([[x+55,120],[x+95,210]],{renk:'line',w:9})+D75_star(S,x+25,175,15)+S.cizgi([[x,64],[x,143],[x-25,163]],{renk:'crit',w:4})+D75_flow(S,['Campo quirúrgico: piel / mucosa abierta → vía de entrada de microbios','Tubo endotraqueal + gas seco → función ciliar ↓ → neumonía'],290,'clin');
    return D75_flow(S,['Respuesta al estrés → función linfocitaria y fagocitosis ↓','Opioides → función de macrófagos, neutrófilos y NK; proliferación linfocitaria y liberación de citocinas ↓','Anestésico volátil → NK ↓; propofol → sin efecto sobre la actividad NK','Transfusión alogénica (TRIM) → supresión transitoria; supervivencia del injerto ↑ en el trasplante renal','Hipotermia → inmunidad innata + adquirida ↓','NK: mata células tumorales que el cirujano no extirpa → importante en cirugía oncológica'],18,'clin',false);
  },{vb:[640,730],vbDar:[360,850]});
})();
