(function () {
  'use strict';
  const VIZ = window.VIZ;

  const tekrar = (n, fn) => Array.from({length:n}, (_,i) => fn(i)).join('');
  const grup = (x,y,icerik) => `<g transform="translate(${x} ${y})">${icerik}</g>`;
  const yol = (d, renk='basic', dolgu='none', w=2, op=1) =>
    `<path d="${d}" stroke="${SEKILrenk(renk)}" fill="${SEKILrenk(dolgu)}" stroke-width="${w}" opacity="${op}" stroke-linecap="round" stroke-linejoin="round"/>`;
  function SEKILrenk(r) {
    return r === 'none' ? r : 'var(--' + (/^(basic|clin)/.test(r) ? 'c-' : '') + r + ')';
  }
  const etiket = (S,y,ad,renk='ink') => S.t(155,y,ad,{a:'middle',c:'b',renk});
  const tane = (S,x,y,r,renk) => S.daire(x,y,r,{dolgu:renk,renk});

  // Aynı zaman ekseni üzerinde yan yana, telefonda alt alta iki kesit.
  function cift(el, adlar, ciz, notlar, sure=5) {
    return SEKIL.sahne(el,{
      baslik:adlar.join(' ve '), vb:[640,244], vbDar:[320,500], hareket:true, sure,
      secenek:{id:'an',ad:'Fase observada',liste:[
        {d:'ak',ad:'Ciclo'}, {d:'ilk',ad:'Fase inicial'}, {d:'son',ad:'Fase final'}]},
      ciz(S,t,p) {
        const u = p.an==='ak' ? t/sure : p.an==='ilk' ? .12 : .87;
        return adlar.map((ad,i)=>grup(5+(S.dar?0:i*320),S.dar?i*256:0,
          etiket(S,20,ad,i?'clin':'basic')+ciz(S,u,i,p.an))).join('');
      },
      metin:p=>notlar[p.an==='ilk'?0:1]
    });
  }

  function kavsak(S,u,tip) {
    const lems=tip==='lems', toksin=tip==='toksin';
    let g=yol('M129 34 V46 C126 67 48 50 37 109 Q32 144 72 145 H238 Q278 144 273 109 C262 50 184 67 181 46 V34','basic','basic-soft');
    g+=etiket(S,84,lems?'Ac contra el canal de Ca²⁺':toksin?'Toxina botulínica':'Terminal nervioso');
    g+=yol('M10 191 H38 '+ 'q10 0 10 16 t10 0 t10 -16 h30 '.repeat(4)+'H300 V218 H10Z','clin','clin-soft');
    g+=tekrar(4,i=>{
      const x=64+i*55, engel=toksin || (lems && i!==2);
      const v=engel?0:Math.min(1,u*2);
      const y=109+v*32;
      let s=grup(x+26,145,yol('M-4 -8 Q0 0 -4 8 H-8 V-8Z M4 -8 Q0 0 4 8 H8 V-8Z','basic','basic',1));
      if(engel && lems) s+=grup(x+26,154,yol('M-6 0 L0 9 L6 0 M0 9 V24','crit','none',4));
      if(toksin) s+=grup(x,129,yol('M-9 -3 Q-3 -12 1 -4 Q14 -9 9 2 Q4 9 -2 4 Q-14 8 -9 -3Z','crit','crit-soft'));
      if(v<1) s+=S.daire(x,y,15,{renk:'basic',dolgu:'paper',w:2});
      else s+=grup(x,145,yol('M-9 0 C-29 -33 29 -33 9 0','basic','paper'));
      return s+tekrar(5,j=>{
        const a=j*2*Math.PI/5, f=engel?0:Math.max(0,(u-.5)*2);
        return tane(S,x+Math.cos(a)*(7+f*9),y+Math.sin(a)*7+f*40,2.6,'accent');
      });
    });
    return g+etiket(S,237,lems?'Menor liberación':toksin?'Liberación bloqueada':'ACh → músculo');
  }
  VIZ.kl10b_para = el => cift(el,['Transmisión normal','Lambert–Eaton'],
    (S,u,i)=>kavsak(S,u,i?'lems':''),[
      'En el SMLE, los anticuerpos se unen a los canales de Ca²⁺ dependientes del voltaje del terminal nervioso. [[K7 s. 1189]]',
      'Las partículas de colores representan la acetilcolina. En el SMLE llega menos acetilcolina al músculo. [[K7 s. 1189]]']);
  VIZ.kl10b_enf = el => cift(el,['Transmisión normal','Botulismo'],
    (S,u,i)=>kavsak(S,u,i?'toksin':''),[
      'La toxina botulínica actúa en el terminal nervioso. [[K7 s. 1192]]',
      'La toxina bloquea la liberación de acetilcolina. [[K7 s. 1192]] A la debilidad de los músculos faciales y bulbares puede seguirle una parálisis flácida descendente. [[K7 s. 1192]]']);

  function yayilim(S,u,i) {
    const id='kl10b-vucut'+i;
    const yarim='M0 32 C16 31 16 54 9 58 L10 64 Q34 68 34 77 L49 116 Q57 135 51 133 L44 126 L27 90 Q19 109 24 124 Q28 142 20 161 Q23 174 14 197 L21 205 H6 L4 168 L0 139';
    const form=grup(155,0,yol(yarim,'muted','paper',1)+'<g transform="scale(-1 1)">'+yol(yarim,'muted','paper',1)+'</g>');
    const h=34+138*u;
    return `<defs><clipPath id="${id}"><rect x="85" y="${i?32:205-h}" width="140" height="${h}"/></clipPath></defs>`+
      form+`<g clip-path="url(#${id})">`+form.replaceAll('var(--paper)',S.renk(i?'clin':'basic'))+'</g>'+
      tekrar(2,j=>grup(155,0,`<g transform="scale(${j?-1:1} 1)">`+
        yol('M4 73 Q29 68 18 88 Q6 92 4 84Z M5 127 Q26 117 14 157 Q5 148 5 127 M12 166 Q19 159 13 186 M24 76 L30 88 M4 96 V114','muted','none',1,.65)+'</g>'))+
      S.ok([ [236,i?48:193],[236,i?193:48] ],{renk:i?'clin':'basic',w:3})+
      etiket(S,234,i?'Desde la cara ↓':'Ascenso simétrico');
  }
  VIZ.kl10b_noron = el => cift(el,['Guillain-Barré','Botulismo'],yayilim,[
    'En el síndrome de Guillain-Barré se afectan los nervios periféricos y las raíces nerviosas. [[K7 s. 1194]] El botulismo puede comenzar en los músculos faciales y bulbares. [[K7 s. 1192]]',
    'El color indica en qué dirección se extiende la debilidad. En el síndrome de Guillain-Barré la parálisis es ascendente. [[K7 s. 1194]] En el botulismo es descendente. [[K7 s. 1192]]']);

  VIZ.kl10b_distrofi = el => SEKIL.cizim(el,{
    baslik:'Pseudohipertrofia de la pantorrilla',giris:'Localice el tejido adiposo entre las fibras musculares. [[K7 s. 1195]]',
    gorunumler:[{ad:'Posterior',resim:'../img/klinik/10b-baldir.webp',en:1024,boy:683,noktalar:[
      {x:244,y:204,ad:'Músculo de referencia',metin:'Compare el contorno del músculo de la izquierda con el de la pantorrilla aumentada de tamaño de la derecha. [[K7 s. 1195]]'},
      {x:674,y:202,ad:'Infiltración grasa',metin:'Las zonas amarillas muestran el tejido adiposo que infiltra el músculo. [[K7 s. 1195]]'},
      {x:800,y:239,ad:'Pseudohipertrofia',metin:'A medida que aumenta el volumen de la pantorrilla, la fuerza muscular proximal puede disminuir de forma simétrica. [[K7 s. 1195]]'}
    ]}]
  });

  function akciger(S,u,i,an) {
    if(an!=='ak') u=an==='ilk'?0:.5;
    const faz=(1-Math.cos(2*Math.PI*u))/2;
    const k=faz*(i?.23:1), dy=40*k;
    let g=yol('M145 36 V89 L104 114 L114 127 L155 102 L196 127 L206 114 L165 89 V36','muted','paper');
    g+=tekrar(6,j=>yol('M146 '+(40+j*8)+' q9 3 18 0','muted','none',1));
    g+=tekrar(2,j=>grup(155,60,`<g transform="scale(${(j?-1:1)*(1+.12*k)} ${1+.32*k})">`+
      yol('M-12 19 C-30 -24 -89 31 -93 103 Q-94 122 -75 111 Q-50 98 -17 101 C-1 96 -25 78 -13 62 Z',i?'clin':'basic',i?'clin-soft':'basic-soft')+
      yol('M-6 36 L-42 56 L-56 89 M-38 54 L-45 31 M-42 56 L-70 66 M-49 72 L-34 84 M-45 42 L-58 44','muted','none',3)+
      yol('M-15 62 Q-38 89 -89 91','muted','none',1,.6)+'</g>'));
    g+=yol(`M42 ${193+dy*.8} Q155 ${129+dy*1.1} 268 ${193+dy*.8}`,'accent','none',5);
    return g+S.akis([ [155,32],[155,91] ],u*4,{renk:'accent',n:i?2:5,ters:u>.5})+
      etiket(S,239,i?'Capacidad vital &lt; 30%':'Capacidad vital prevista');
  }
  VIZ.kl10b_anestezi = el => cift(el,['Referencia','Duchenne / Becker'],akciger,[
    'Compare los cambios de volumen pulmonar. El umbral se expresa en función de la capacidad vital prevista. [[K7 s. 1198]]',
    'Si la capacidad vital es inferior al 30% del valor previsto, suele ser necesaria la ventilación mecánica transitoria tras la cirugía. [[K7 s. 1198]]']);

  function kas(S,k) {
    const a=119-32*k, b=32+12*k;
    return grup(155,0,`<g transform="scale(${a/120} ${b/32})">`+
      yol('M-120 -5 C-69 -5 -69 -33 0 -33 S70 -5 120 -5 V5 C70 5 69 33 0 33 S-70 5 -120 5Z','clin','clin-soft')+
      tekrar(11,j=>yol(`M-114 0 C-55 0 -73 ${(j-5)*8} 0 ${(j-5)*5.8} S62 0 114 0`,'clin','none',1.4,.8))+
      tekrar(19,j=>{const x=(j-9)*10,h=29*Math.cos(x/68);return yol(`M${x} ${-h} v${2*h}`,'clin','none',1,.45);})+'</g>');
  }
  VIZ.kl10b_miyotoni = el => cift(el,['Fenómeno de calentamiento','Paramiotonía'],(S,u,i)=>{
    const faz=(u*4+.19)%1, sert=i?u:1-u;
    const k=Math.max(0,1-Math.max(0,faz-.2)/( .21+.94*sert));
    return grup(0,119,kas(S,k))+etiket(S,55,'Movimiento repetido')+
      S.ok([ [36,187],[274,187] ],{renk:'muted',cift:true})+
      tekrar(2,j=>yol(`M${155+(j?1:-1)*(119-32*k)} 174 v25`,'accent','none',4))+
      etiket(S,228,i?'Rigidez ↑':'La rigidez puede ceder');
  },['En la distrofia miotónica puede haber rigidez al iniciar el movimiento. [[K7 s. 1197]] En la paramiotonía, el frío puede desencadenarla. [[K7 s. 1200]]',
    'Las marcas indican los extremos del músculo. Al proseguir el movimiento, la relajación puede resultar más fácil en la distrofia miotónica. [[K7 s. 1197]] En la paramiotonía aumenta la rigidez. [[K7 s. 1200]]'],9);

  VIZ.kl10b_paralizi = el => cift(el,['Ataque hipopotasémico','Ataque hiperpotasémico'],(S,u,i)=>{
    const renk=i?'clin':'basic';
    let g=etiket(S,53,i?'K⁺ extracelular alto':'K⁺ extracelular bajo');
    g+=tekrar(2,j=>tekrar(22,n=>n>=10 && n<=11 ? '' : grup(8+n*14,j?129:96,
      yol('M-2 0 v'+(j?-15:15)+' M2 0 v'+(j?-15:15),'muted','none',1.5)+tane(S,0,0,5,'muted'))));
    g+=tekrar(2,j=>grup(155,112,`<g transform="scale(${j?-1:1} 1)">`+
      yol(`M-29 -28 Q-7 -40 -7 -22 L${i?-11:-2} 0 L-7 22 Q-9 38 -29 28 Q-20 0 -29 -28Z`,renk,renk+'-soft')+'</g>'));
    g+=tekrar(i?6:1,j=>tane(S,155,73+79*(i?(u+j/6)%1:1-u),4,renk));
    return g+S.t(202,80,i?'Na⁺ ↓':'K⁺ ↑',{renk,c:'b'})+etiket(S,175,'Fibra muscular')+
      etiket(S,204,i?'Conductancia de Na⁺ ↑':'Conductancia de K⁺ ↓',renk)+etiket(S,233,'Membrana inexcitable');
  },['Durante el ataque, el K⁺ sérico cambia en sentidos opuestos en las dos formas. [[K7 s. 1201]]',
    'Las partículas representan el paso de iones. En ambos casos, la membrana muscular no responde a la estimulación directa ni indirecta. [[K7 s. 1201]]']);

  VIZ.kl10b_vaka = el => SEKIL.cizim(el, {
    baslik: 'Territorio muscular y cutáneo en la biopsia de cuádriceps',
    giris: 'En la biopsia muscular puede bastar el bloqueo femoral; para la piel anterolateral puede hacer falta un bloqueo adicional. [[K7 s. 1204]]',
    gorunumler: [{
      ad: 'Muslo de frente', resim: '../img/klinik/10b-uyluk.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 251, y: 264, ad: 'Cuádriceps', metin: 'El bloqueo del nervio femoral puede proporcionar una buena anestesia para la biopsia del músculo cuádriceps. [[K7 s. 1204]]' },
        { x: 669, y: 277, ad: 'Piel anterolateral', metin: 'Para anestesiar la piel anterolateral del muslo puede necesitarse una inyección adicional alrededor del nervio cutáneo lateral del muslo. [[K7 s. 1204]]' },
      ],
    }],
  });
})();
