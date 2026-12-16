(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = { a: 'middle', c: 'b' };
  const sayi = n => n.toLocaleString('es-ES', { maximumFractionDigits: 1 });

  // Dikey hat bir sonraki karara, yan dal ise o koşulun eylemine gider.
  function kararAgaci(S, satirlar, son, secili) {
    const x = S.dar ? 86 : 166, r = S.dar ? 78 : 110;
    const sag = S.dar ? 223 : 386, kutuEn = S.w - sag - 6;
    const aralik = 104;
    let svg = '';
    function eylem(x0, y, en, etiket, etkin) {
      return S.kutu(x0, y - 26, en, 52, {
        yazi: etiket, yc: 'k b', renk: etkin ? 'clin' : 'line',
        dolgu: etkin ? 'clin-soft' : 'paper', w: etkin ? 3 : 1.5
      });
    }
    satirlar.forEach(([soru, yanit, devam, sonuc], i) => {
      const y = 46 + i * aralik, etkin = secili === i || secili == null;
      svg += S.cizgi([ [x-r,y], [x,y-40], [x+r,y], [x,y+40], [x-r,y] ], {
        dolgu: 'basic-soft', renk: 'basic'
      }) + S.t(x, y - (soru.length-1)*8 + 4, soru, { ...orta, c: 'k b' });
      svg += S.ok([ [x+r,y], [sag-3,y] ], { renk: etkin ? 'clin' : 'muted' })
        + S.t((x+r+sag)/2, y-8, yanit, { a:'middle', c:'k' })
        + eylem(sag,y,kutuEn,sonuc,etkin);
      const alt = i === satirlar.length-1 ? y+aralik-26 : y+aralik-40;
      svg += S.ok([ [x,y+40], [x,alt] ], { renk:'basic' })
        + S.t(x+9,y+58,devam,{c:'k'});
    });
    return svg + eylem(6,46+satirlar.length*aralik,2*x-12,son,secili == null || secili === satirlar.length);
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

  VIZ.lt05_antikoag = el => SEKIL.adim(el, {
    vb:dar=>[dar ? 360 : 640, el.querySelector('[data-i="2"]')?.getAttribute('aria-pressed') === 'true' ? 390 : 190],baslik:'Decisión sobre la anticoagulación oral según el riesgo hemorrágico',oto:false,
    adimlar:[
      {ad:'Riesgo hemorrágico menor',metin:'En el caso de dabigatrán y apixabán, puede omitirse la dosis de la noche anterior, 24 horas antes de la cirugía. Rivaroxabán y edoxabán, de una toma diaria, se mantienen. [[L11 s. 18]]',
        ciz:S=>kararAgaci(S,[ [
          ['¿ACOD con dos','dosis al día?'],'Sí','No',['Dosis nocturna','puede omitirse']
        ]],['Mantener una toma'])},
      {ad:'Riesgo hemorrágico bajo',metin:'El anticoagulante oral directo se suspende 24 horas. El antagonista de la vitamina K puede mantenerse con INR bajo o suspenderse durante un periodo breve. [[L11 s. 18]]',
        ciz:S=>kararAgaci(S,[ [ ['¿El fármaco','es un ACOD?'],'Sí','No',['24 h','de pausa']]],['AVK: INR bajo','o pausa breve'])},
      {ad:'Riesgo hemorrágico alto',metin:'El paciente con válvula mecánica que toma un AVK va directamente a la rama de terapia puente. En los demás pacientes con alto riesgo trombótico, primero se valora si es posible aplazar la intervención. Si no lo es, se indica terapia puente tanto si toman un AVK como si toman un ACOD. [[L11 s. 18]]',
        ciz:S=>kararAgaci(S,[
          [ ['¿Válvula mecánica','y AVK?'],'Sí','No',['AVK:','terapia puente'] ],
          [ ['¿Riesgo trombótico','alto?'],'No','Sí',['ACOD: 48 h','de pausa'] ],
          [ ['¿Es posible','aplazar?'],'Sí','No',['Cirugía:','aplazar'] ]
        ],['AVK o ACOD:','terapia puente'])}
    ]
  });

  VIZ.lt05_ikili = el => SEKIL.adim(el, {
    baslik:'Cuatro vías de decisión en el doble tratamiento antiagregante',vb:[640,390],vbDar:[360,390],oto:false,
    ortak:(S,i)=>kararAgaci(S,[
      [ ['¿Riesgo hemorrágico','alto?'],'No','Sí',['Mantener','la DAPT'] ],
      [ ['¿Riesgo trombótico','alto?'],'No','Sí',['Mantener AAS','Suspender P2Y12'] ],
      [ ['¿Sensible','al tiempo?'],'No','Sí',['Cirugía:','aplazar'] ]
    ],['Puente con','IGP / cangrelor'],i),
    adimlar:[
      {ad:'Sigue la DAPT',metin:'Si no hay riesgo hemorrágico alto, se mantiene el tratamiento doble. [[L11 s. 20]]'},
      {ad:'Sigue el AAS',metin:'Si el riesgo hemorrágico alto se acompaña de riesgo trombótico bajo, se mantiene el ácido acetilsalicílico y se suspende el inhibidor de P2Y12. [[L11 s. 20]]'},
      {ad:'Aplazamiento',metin:'Se sigue esta rama si han pasado menos de 6 meses desde la ICP o menos de 12 meses desde el síndrome coronario agudo, o si hay un riesgo alto de trombosis del stent. La cirugía no sensible al tiempo se aplaza. [[L11 s. 20]]'},
      {ad:'Terapia puente',metin:'Si ambos riesgos son altos y el procedimiento es sensible al tiempo, el esquema de la guía remite a la terapia puente con IGP o cangrelor. [[L11 s. 20]]'}
    ]
  });

  VIZ.lt05_bakim = el => SEKIL.cizim(el, {
    baslik:'Observación de la marcha en la consulta preoperatoria',
    giris:'El rendimiento de la marcha y el equilibrio forman parte de la exploración de la fragilidad física. [[L11 s. 22–23]]',
    gorunumler:[{ad:'Perfil',resim:'../img/literatur/05-kirilganlik.webp',en:1024,boy:683,noktalar:[
      {x:222,y:609,ad:'Marcha',metin:'La lentitud al caminar es uno de los hallazgos de la fragilidad física. [[L11 s. 22–23]]'},
      {x:337,y:287,ad:'Paciente',metin:'También se evalúan la actividad diaria, el agotamiento y la pérdida de peso involuntaria. [[L11 s. 23]]'},
      {x:785,y:188,ad:'Clínico evaluador',metin:'Si la exploración muestra un fenotipo de fragilidad, se usa la Escala de Fragilidad Clínica y se solicita una evaluación geriátrica. [[L11 s. 7]]'}
    ]}]
  });

  VIZ.lt05_mide = el => SEKIL.adim(el, {
    baslik:'Última dosis de un agonista del GLP-1 y riesgo de aspiración',vb:[640,288],vbDar:[360,288],oto:false,
    adimlar:[
      {ad:'Última dosis',metin:'En el tratamiento diario se omite la dosis del día del procedimiento. La última dosis de la inyección semanal es al menos una semana antes para el control glucémico y al menos dos semanas antes para la obesidad. [[L11 s. 26–27]]',
        ciz:S=>kararAgaci(S,[
          [ ['¿Se usa','a diario?'],'Sí','Semanal',['Última dosis','día anterior'] ],
          [ ['¿Para el','control glucémico?'],'Sí','Obesidad',['Última dosis ≥','1 semana antes'] ]
        ],['Última dosis ≥','2 semanas antes'])},
      {ad:'Día del procedimiento',metin:'Puede quedar contenido gástrico también en el paciente sin síntomas. Se considera una dieta de líquidos claros durante las 24 horas previas y, si es posible, una ecografía gástrica el día del procedimiento. Si se ve contenido, el riesgo de aspiración se comenta con el paciente antes de decidir si se continúa. [[L11 s. 7, 26–27]]',
        ciz:S=>kararAgaci(S,[
          [ ['¿Urgente y','no aplazable?'],'Sí','No',['ISR','e intubación'] ],
          [ ['¿Contenido en','la ecografía?'],'Sí','No',['Tratar con el paciente','el riesgo de aspiración'] ]
        ],['Valorar riesgo','clínico'])}
    ]
  });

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
