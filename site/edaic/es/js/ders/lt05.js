(function () {
  'use strict';
  const VIZ = window.VIZ;
  const sayi = n => n.toLocaleString('es-ES', { maximumFractionDigits: 1 });

  function dalOku(S,yol, x, y, ad, secili) {
    const renk = secili ? 'basic' : 'muted';
    return S.ok(yol,{renk,w:secili ? 3.6 : 1.5,kesik:!secili})
      + S.t(x,y,ad,{a:'middle',c:'k b',renk});
  }
  function hedef(S,grup,sonuc,x,y,i) {
    const w = S.dar ? 140 : Math.min(182,S.w/(grup.sorular.length+1)-12), etkin = sonuc === i;
    return S.kutu(x-w/2,y-29,w,58,{r:14,renk:etkin?'clin':'line',
      dolgu:etkin?'clin-soft':'paper',w:etkin?3:1.5,
      yazi:grup.sonuclar[i][0],yc:etkin?'b k':'k'});
  }

  // Her düğümün ilk yanıtı bir eyleme, ikincisi sonraki soruya gider.
  function dallar(S, grup, sonuc) {
    const n = grup.sorular.length, dar = S.dar;
    const aralik = S.w / (n + 1), r = dar ? 84 : Math.min(106, aralik/2 - 21);
    let svg = '';
    grup.sorular.forEach(([soru,yan,ileri],i)=>{
      const x = dar ? 88 : (i+.5)*aralik, y = dar ? 56+i*142 : 60;
      const son = i === n-1, etkin = i <= sonuc;
      svg += S.cizgi([ [x-r,y],[x,y-51],[x+r,y],[x,y+51],[x-r,y] ],
        {renk:etkin?'basic':'line',dolgu:etkin?'basic-soft':'paper',w:etkin?2.5:1.5})
        + S.t(x,y-4,soru,{a:'middle',c:'k b'});
      if (dar) {
        svg += dalOku(S,[ [x+r,y],[214,y] ],193,y-10,yan,i===sonuc) + hedef(S,grup,sonuc,286,y,i)
          + dalOku(S,[ [x,y+51],[x,y+(son?96:90)] ],x+37,y+76,ileri,i<sonuc);
        if (son) svg += hedef(S,grup,sonuc,x,y+126,n);
      } else {
        svg += dalOku(S,[ [x,y+51],[x,169] ],x+29,145,yan,i===sonuc) + hedef(S,grup,sonuc,x,200,i);
        const yol = son ? [ [x+r,y],[x+aralik,y],[x+aralik,169] ] :
          [ [x+r,y],[x+aralik-r-1,y] ];
        svg += dalOku(S,yol,x+aralik/2+(son?r/2:0),y-9,ileri,i<sonuc);
        if (son) svg += hedef(S,grup,sonuc,x+aralik,200,n);
      }
    });
    return svg;
  }

  function sec(panel) {
    const kutular = Array.from(panel.querySelectorAll('select'));
    const ilk = kutular.findIndex(k=>k.selectedIndex===0);
    const sonuc = ilk<0 ? kutular.length : ilk;
    kutular.forEach((k,j)=>{ k.disabled=j>sonuc; });
    return sonuc;
  }

  function algoritma(el,baslik,gruplar) {
    const alan = document.createElement('div');
    alan.className = 'lt05-secim';
    const paneller = gruplar.map(g=>{
      const panel = document.createElement('div');
      panel.innerHTML = g.sorular.map(([soru,yan,ileri])=>
        '<label>'+soru.join(' ')+'<select><option>'+yan+'</option><option selected>'+ileri+'</option></select></label>'
      ).join('');
      alan.append(panel);
      return panel;
    });
    const temizle = SEKIL.adim(el,{
      baslik,oto:false,
      vb:dar=>{
        const i = Number(el.querySelector('[data-i][aria-pressed="true"]').dataset.i);
        return dar ? [360,142*gruplar[i].sorular.length+76] : [720,240];
      },
      adimlar:gruplar.map((g,i)=>({
        ad:g.ad,
        get metin(){return g.sonuclar[sec(paneller[i])][1]+' '+g.not;},
        ciz:S=>{
          paneller.forEach((p,j)=>{p.hidden=i!==j;});
          return dallar(S,g,sec(paneller[i]));
        }
      }))
    });
    el.querySelector('.sk-ust').after(alan);
    if(gruplar.length===1) el.querySelector('.sk-ust').hidden=true;
    el.querySelector('.sk-alt').hidden=true;
    alan.onchange=()=>el.querySelector('[data-i][aria-pressed="true"]').click();
    return temizle;
  }

  VIZ.lt05_zaman = el => SEKIL.sahne(el, {
    vb:[640,195], vbDar:[360,205], baslik:'Los treinta días previos a la cirugía',
    param:[{id:'gun', ad:'Primera consulta · tiempo hasta la cirugía',min:1,max:30,adim:1,deger:30,birim:'días'}],
    ciz(S,t,p) {
      const sol=20, sag=S.w-24, X=d=>sag-(sag-sol)*d/30;
      let svg=S.t(sol,27,'Ventana de evaluación',{c:'b'})
        + S.t(sag,27,'Cirugía',{a:'end',c:'b'});
      for(let d=30;d>0;d--) {
        const w=(sag-sol)/30;
        svg+=S.kutu(X(d),68,w-1,34,{r:2,renk:'line',dolgu:d<=2?'clin':d<=p.gun?'basic-soft':'paper'});
      }
      const x=X(p.gun);
      svg+=S.daire(x,58,5,{dolgu:'basic',renk:'basic'})
        + S.cizgi([ [x,59],[x,105] ],{renk:'basic'})
        + S.ok([ [sag,37],[sag,66] ],{renk:'ink'})
        + S.t(sol,125,'30 días antes',{c:'k'})
        + S.cizgi([ [X(2),104],[X(2),151],[sag-126,151] ],{renk:'clin'})
        + S.t(sag-131,156,'Últimas 48 h',{a:'end',c:'b',renk:'clin'});
      const y=181;
      svg+=S.cizgi([ [x,y-7],[x,y],[sag,y],[sag,y-7] ],{renk:'basic',w:2.5})
        +S.t(Math.min((x+sag)/2,sag-40),y-8,p.gun+' días',{a:'middle',c:'b',renk:'basic'});
      return svg;
    },
    metin:p=>'Tiempo desde la primera consulta elegida hasta la cirugía: '+p.gun+' días. Ver al paciente de alto riesgo al comienzo de la ventana deja tiempo para ajustar el tratamiento. En las últimas 48 horas, el anestesista que se hace cargo del caso actualiza la evaluación. [[L11 s. 6]]'
  });

  const vo2 = d => 0.43*d+9.6;
  VIZ.lt05_risk = el => SEKIL.grafik(el, {
    baslik:'Puntuación DASI y consumo de oxígeno estimado', vb:[640,305], vbDar:[360,295],
    x:{min:0,max:58.2,ad:'DASI (puntos)',adimlar:[0,20,34,50,58.2]},
    y:{min:0,max:40,ad:'VO₂ máx. estimado (mL/kg/min)',adimlar:[0,10,20,30,40]},
    param:[{id:'d',ad:'DASI',min:0,max:58.2,adim:0.1,deger:34,birim:'puntos'}],
    bolgeler:()=>[{x1:0,x2:34,renk:'clin-soft'}], dikey:()=>[{x:34,renk:'clin'}],
    egriler:[{f:vo2,renk:'basic'}], noktalar:p=>[{x:p.d,y:vo2(p.d),renk:'clin'}],
    okuma:p=>'DASI '+sayi(p.d)+' puntos: VO₂ máx. estimado '+sayi(vo2(p.d))+' mL/kg/min, capacidad estimada '+sayi(vo2(p.d)/3.5)+' MET. El intervalo sombreado (≤34 puntos) se asoció a complicaciones en el estudio recogido en la guía. [[L11 s. 10]]'
  });

  VIZ.lt05_solunum = el => SEKIL.cizim(el, {
    baslik:'Exploración de la apertura bucal y la orofaringe',
    giris:'La apertura entre los incisivos y la clasificación de Mallampati aportan información distinta. [[L11 s. 14]]',
    gorunumler:[{ad:'Frontal',resim:'../img/literatur/05-havayolu.webp',en:1024,boy:936,noktalar:[
      {x:466,y:266,ad:'Incisivo superior',metin:'En la exploración de la apertura bucal se evalúa la distancia entre los incisivos superiores e inferiores. [[L11 s. 14]]'},
      {x:545,y:791,ad:'Incisivo inferior',metin:'Una apertura entre los incisivos inferior a 3 cm se registra en la evaluación de la vía aérea. [[L11 s. 14]]'},
      {x:512,y:402,ad:'Úvula',metin:'En la exploración de Mallampati se evalúa la visibilidad de la orofaringe. El plan de vía aérea se basa en el resultado de varias pruebas. [[L11 s. 13–14]]'}
    ]}]
  });

  VIZ.lt05_antikoag = el => algoritma(el,'Anticoagulantes orales y riesgo hemorrágico',[
    {ad:'Riesgo hemorrágico menor',
      sorular:[ [ ['¿Dos','dosis al día?'],'Sí','No'] ],
      sonuclar:[
        [ ['Dosis nocturna','puede omitirse'],'Puede omitirse la dosis nocturna de dabigatrán o apixabán prevista para 24 h antes de la cirugía. [[L11 s. 18]]'],
        [ ['Mantener la toma única','la DAPT'],'Se mantiene el tratamiento con rivaroxabán o edoxabán una vez al día. [[L11 s. 18]]']
      ],not:'Esta rama corresponde a los anticoagulantes orales de acción directa (ACOD). [[L11 s. 18]]'},
    {ad:'Riesgo hemorrágico bajo',
      sorular:[ [ ['¿Es','un ACOD?'],'Sí','No'] ],
      sonuclar:[
        [ ['24 h','de pausa'],'El anticoagulante oral de acción directa se suspende 24 h antes de la cirugía. [[L11 s. 18]]'],
        [ ['INR bajo','o pausa breve'],'El antagonista de la vitamina K (AVK) puede mantenerse con un INR bajo o suspenderse durante un periodo breve. [[L11 s. 18]]']
      ],not:''},
    {ad:'Riesgo hemorrágico alto',
      sorular:[
        [ ['¿Válvula mecánica','y AVK?'],'Sí','No'],
        [ ['¿Riesgo trombótico','alto?'],'No','Sí'],
        [ ['¿Es posible','aplazar?'],'Sí','No']
      ],
      sonuclar:[
        [ ['AVK:','terapia puente'],'El paciente que toma un AVK por una prótesis valvular mecánica pasa directamente a la rama de terapia puente. [[L11 s. 18]]'],
        [ ['ACOD: 48 h','de pausa'],'Si el riesgo trombótico es bajo, la interrupción de 48 h solo se indica para los ACOD. [[L11 s. 18]]'],
        [ ['Cirugía:','aplazar'],'Si el riesgo trombótico es alto, primero se valora si es posible aplazar la cirugía. [[L11 s. 18]]'],
        [ ['AVK / ACOD','terapia puente'],'Si no es posible aplazar la cirugía, la Figura 1 de la guía indica terapia puente para los AVK o los ACOD. [[L11 s. 18]]']
      ],not:'Se sigue la rama de alto riesgo en caso de ictus en los últimos 3 meses, alto riesgo de recurrencia de tromboembolia venosa, trombo apical del ventrículo izquierdo o fibrilación auricular con riesgo muy alto de ictus. [[L11 s. 18]]'}
  ]);

  VIZ.lt05_ikili = el => algoritma(el,'Doble antiagregación plaquetaria y cirugía',[
    {ad:'Terapia doble',
      sorular:[
        [ ['¿Riesgo hemorrágico','alto?'],'No','Sí'],
        [ ['¿Riesgo trombótico','alto?'],'No','Sí'],
        [ ['¿Sensible','al tiempo?'],'No','Sí']
      ],
      sonuclar:[
        [ ['Mantener','la DAPT'],'Si el riesgo hemorrágico no es alto, se mantiene la doble antiagregación. [[L11 s. 20]]'],
        [ ['Mantener AAS','Suspender P2Y₁₂'],'Si el riesgo hemorrágico es alto y el trombótico bajo, se mantiene el ácido acetilsalicílico y se suspende el inhibidor de P2Y₁₂. [[L11 s. 20]]'],
        [ ['Cirugía:','aplazar'],'Si ambos riesgos son altos y la cirugía no es sensible al tiempo, se aplaza. [[L11 s. 20]]'],
        [ ['Puente con','IGP / cangrelor'],'Si ambos riesgos son altos y la cirugía es sensible al tiempo, la Figura 2 indica terapia puente con IGP o cangrelor. [[L11 s. 20]]']
      ],not:'Se elige la rama de alto riesgo trombótico si han transcurrido menos de 6 meses desde la ICP o menos de 12 meses desde el síndrome coronario agudo, o si el riesgo de trombosis del stent es alto. [[L11 s. 20]]'}
  ]);

  VIZ.lt05_bakim = el => SEKIL.cizim(el, {
    baslik:'Observación de la marcha en la consulta preoperatoria',
    giris:'El rendimiento de la marcha y el equilibrio forman parte de la exploración de la fragilidad física. [[L11 s. 22–23]]',
    gorunumler:[{ad:'Perfil',resim:'../img/literatur/05-kirilganlik.webp',en:1024,boy:683,noktalar:[
      {x:222,y:609,ad:'Marcha',metin:'La lentitud al caminar es uno de los hallazgos de la fragilidad física. [[L11 s. 22–23]]'},
      {x:337,y:287,ad:'Paciente',metin:'También se evalúan la actividad diaria, el agotamiento y la pérdida de peso involuntaria. [[L11 s. 23]]'},
      {x:785,y:188,ad:'Clínico evaluador',metin:'Si la exploración muestra un fenotipo de fragilidad, se usa la Escala de Fragilidad Clínica y se solicita una evaluación geriátrica. [[L11 s. 7]]'}
    ]}]
  });

  VIZ.lt05_mide = el => algoritma(el,'Agonista del GLP-1, última dosis y día del procedimiento',[
    {ad:'Última dosis',
      sorular:[
        [ ['¿Una','dosis al día?'],'Sí','No'],
        [ ['¿Para el','control glucémico?'],'Sí','No']
      ],
      sonuclar:[
        [ ['Última dosis','el día anterior'],'Con el tratamiento diario por vía oral o subcutánea se omite la dosis del día del procedimiento. [[L11 s. 7, 26–27]]'],
        [ ['Al menos 1 semana','antes'],'Si se administra una inyección semanal para el control glucémico, la última dosis se administra al menos una semana antes del procedimiento. [[L11 s. 26–27]]'],
        [ ['Al menos 2 semanas','antes'],'Si se administra una inyección semanal para la obesidad, la última dosis se administra al menos dos semanas antes del procedimiento. [[L11 s. 26–27]]']
      ],not:'En ambos casos se valora una dieta de líquidos claros durante las 24 h previas al procedimiento. [[L11 s. 7, 26]]'},
    {ad:'Día del procedimiento',
      sorular:[
        [ ['¿Urgente y','no aplazable?'],'Sí','No'],
        [ ['¿Eco gástrica','aplazar?'],'No','Sí'],
        [ ['¿Sólidos o exceso','de líquido en la ecografía?'],'Sí','No']
      ],
      sonuclar:[
        [ ['ISR e','intubación'],'Si la intervención urgente no puede aplazarse, explique el riesgo de aspiración y realice una intubación endotraqueal con inducción de secuencia rápida. [[L11 s. 7, 26–27]]'],
        [ ['Explique el riesgo','Realice una ISR'],'Si no es posible realizar una ecografía gástrica, la guía indica que se explique el riesgo de aspiración y se realice la intubación con inducción de secuencia rápida. [[L11 s. 27]]'],
        [ ['Comente el riesgo','de aspiración'],'Si la ecografía muestra contenido sólido o exceso de líquido, comente con el paciente el alto riesgo de aspiración antes de decidir continuar con sedación o anestesia general. [[L11 s. 7, 26]]'],
        [ ['Contenido','no detectado'],'En la ecografía se buscan sólidos o un exceso de líquido. [[L11 s. 27]]']
      ],not:'La ausencia de síntomas gastrointestinales no descarta que el estómago esté lleno. [[L11 s. 7, 26–27]]'}
  ]);

  VIZ.lt05_keton = el => SEKIL.sahne(el, {
    baslik:'Transporte de sodio y glucosa en el borde en cepillo del túbulo proximal',
    vb:[640,280],vbDar:[360,280],hareket:true,sure:6,
    secenek:{id:'durum',ad:'Transportador',liste:[{d:'blok',ad:'Inhibición de SGLT2'},{d:'acik',ad:'Reabsorción'}]},
    ciz(S,t,p) {
      const x=S.w/2, blok=p.durum==='blok';
      let svg=S.t(12,24,'Luz tubular',{c:'b'});
      // Apikal yüzeyi tek konturda çizen mikrovilluslar, ortada taşıyıcıya yer bırakır.
      let zar='M0 165';
      for(let k=2;k<S.w-12;k+=14){
        if(Math.abs(k-x)<38) continue;
        zar+=' L'+k+' 165 v-29 q0 -10 5 -10 t5 10 v29';
      }
      svg+='<path d="'+zar+' H'+S.w+' V275 H0 Z" fill="'+S.renk('basic-soft')+'" stroke="'+S.renk('basic')+'" stroke-width="1.8"/>';
      for(const yon of [-1,1]) {
        svg+='<g transform="translate('+x+' 157) scale('+yon+' 1)"><path d="M6 -26 C18 -38 36 -20 28 -4 C21 9 34 22 19 33 Q9 41 6 26 Q13 8 4 -3 Q-4 -13 6 -26Z" fill="'+S.renk('clin-soft')+'" stroke="'+S.renk('clin')+'" stroke-width="3"/></g>';
      }
      const yol=blok?[ [x-84,50],[x-15,93],[x+12,112],[x+98,57] ]:[ [x-84,50],[x-12,102],[x,147],[x,184],[x+45,215] ];
      svg+=S.ok(yol,{renk:'muted',w:1.5,kesik:true});
      for(let i=0;i<3;i++){
        const [gx,gy]=S.boyunca(yol,(t/6+i/3)%1);
        svg+=S.daire(gx-5,gy-5,4,{dolgu:'basic',renk:'basic'})
          +'<path d="m'+(gx+3)+' '+gy+' 3 -5 h6 l3 5 -3 5 h-6Z" fill="'+S.renk('accent')+'"/>';
      }
      if(blok) svg+='<path d="M'+(x-12)+' 125 q-7 -15 3 -18 q6 -2 12 6 l12 -4 q11 0 7 10 l-6 10 -10 -2 -6 8Z" fill="'+S.renk('warn')+'" stroke="'+S.renk('ink')+'"/>';
      svg+=S.t(12,258,'Célula del túbulo proximal',{c:'b'})
        +S.t(x+40,190,'SGLT2',{c:'k b',renk:'clin'})
        +S.t(S.w-10,24,'Na⁺  ●    Glucosa  ⬢',{a:'end',c:'k'});
      return svg;
    },
    metin:p=>p.durum==='blok'
      ?'Cuando se inhibe el transportador, disminuye la reabsorción de sodio y glucosa. La glucemia puede mantenerse relativamente normal mientras se desarrolla cetoacidosis. [[L11 s. 27]]'
      :'El SGLT2 del túbulo proximal media la reabsorción desde la luz del sodio y la glucosa filtrados. [[L11 s. 27]]'
  });
})();
