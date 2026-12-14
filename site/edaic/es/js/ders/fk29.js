(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = { a: 'middle', c: 'b' };
  const sag = { a: 'end' };
  const tr = x => x.toLocaleString('es-ES', { maximumFractionDigits: 1 });
  const sec = (ad, adlar) => ({ id: 'kip', ad, liste: adlar.map(ad => ({ ad: ({PPV:'VPP', NPV:'VPN'})[ad] ?? ad, d: ad })) });
  const sahne = (el, baslik, ayar) => SEKIL.sahne(el, { baslik, vb: [600, 242], vbDar: [360, 242], ...ayar });
  const grafik = (el, baslik, ayar) => SEKIL.grafik(el, { baslik, vb: [600, 308], vbDar: [360, 290], ...ayar });
  const ciz = (S, x, y, u, v, renk = 'muted', w = 1.5, kesik = false) =>
    S.cizgi([ [x, y], [u, v] ], { renk, w, kesik });
  const nokta = (S, x, y, r, renk) => S.daire(x, y, r, { renk, dolgu: renk, w: 1 });
  const cubuk = (S, x, y, w, h, renk) => S.kutu(x, y, w, h, { r: 1, dolgu: renk, renk, w: 1 });
  const ornekle = (a, b, fn, n = 100) => Array.from({ length: n + 1 }, (_, i) => fn(a + (b - a) * i / n));
  const can = z => Math.exp(-z * z / 2);
  const yogunluk = (x, m, ss) => can((x - m) / ss) / (ss * Math.sqrt(2 * Math.PI));
  const degerEkseni = { min: -4, max: 4, ad: 'Valor medido →' };
  const siklikEkseni = { min: 0, max: 1.18, ad: 'Frec. relativa' };

  VIZ.fk29_hata = el => sahne(el, 'De la aguja a la distribución de medidas', {
    hareket: true, sure: 9, secenek: sec('Tipo de error', ['Aleatorio', 'Sistemático']),
    vb: [600,260], vbDar: [360,355],
    ciz(S,t,p) {
      const cx = S.dar ? 180 : 144, cy = S.dar ? 141 : 169;
      const radius = S.dar ? 96 : 104;
      const polar = (angle,r) => [cx + r*Math.sin(angle), cy - r*Math.cos(angle)];
      const readings = [-1,1,0,-2,1,0,2,-1,0,1,-1,0];
      const count = Math.min(readings.length, 3 + Math.floor(t*1.5));
      const value = i => p.kip === 'Sistemático' ? 1.6 : readings[i];
      const theta = v => v*.40;
      let svg = S.cizgi([ [cx-radius-9,cy+10], ...ornekle(-Math.PI/2,Math.PI/2,a=>polar(a,radius+9)), [cx+radius+9,cy+10], [cx-radius-9,cy+10] ], {renk:'muted',dolgu:'paper',w:3});
      svg += S.cizgi(ornekle(-1.15,1.15,a=>polar(a,radius-4)),{renk:'basic',w:3});
      for(let i=-5;i<=5;i++) svg += S.cizgi([polar(i*.22,radius-4),polar(i*.22,radius-(i%2 ? 12 : 18))],{renk:i?'muted':'clin'});
      const a = theta(value(count-1));
      svg += S.cizgi([polar(a-Math.PI/2,5),polar(a,radius-20),polar(a+Math.PI/2,5),polar(a-Math.PI/2,5)],{renk:'basic',dolgu:'basic'}) +
        nokta(S,cx,cy,8,'ink') + S.t(cx,cy-radius-18,'Referencia',orta);
      const left=S.dar ? 35 : 310, right=S.w-30, mid=(left+right)/2, base=S.dar ? 314 : 197;
      const x=v=>mid+v*(right-left)/5;
      svg += ciz(S,left,base,right,base) + ciz(S,mid,base-102,mid,base,'clin',1.5,true) +
        S.t(mid,base+28,'Valor medido →',orta) + S.t(mid,base-116,'Lecturas acumuladas',orta);
      const stacks=new Map();
      for(let i=0;i<count;i++) {
        const v=value(i), level=stacks.get(v)||0;
        svg += nokta(S,x(v),base-5-level*8,3.8,i===count-1?'clin':'basic');
        stacks.set(v,level+1);
      }
      return svg;
    }, metin: p => (p.kip==='Aleatorio' ? 'La aguja se desvía a ambos lados de la referencia. El centro de las lecturas repetidas se acerca a la referencia.' :
      'Cuando la calibración se desplaza, la aguja se desvía siempre en el mismo sentido. Las repeticiones se acumulan en el mismo valor sesgado.')+' [[K6 s. 453]]',
  });

  const tasarimlar = {
    'Transversal': 'En un mismo momento se registran la presencia o ausencia de enfermedad y otras características. [[K6 s. 454]]',
    'Casos y controles': 'Los casos y los controles se seleccionan hoy. Se investiga su exposición pasada. [[K6 s. 454]]',
    'Cohorte': 'Se realiza un seguimiento prospectivo del grupo con exposición definida y se identifican los casos nuevos. [[K6 s. 454]]',
    'Aleatorizado': 'Los participantes se asignan al azar a dos brazos. Al final del seguimiento se comparan los resultados de la intervención y del control. [[K6 s. 455]]',
  };
  VIZ.fk29_tasarim = el => sahne(el, 'Líneas de tiempo de los estudios', {
    secenek: sec('Diseño', Object.keys(tasarimlar)),
    ciz(S, t, p) {
      const sol = 34, son = S.w - 34, ortaX = S.w / 2;
      const kesit = p.kip === 'Transversal', geri = p.kip === 'Casos y controles', atama = p.kip === 'Aleatorizado';
      let svg = S.ok([ [sol, 203], [son, 203] ]) + S.t(sol, 229, 'Antes') + S.t(son, 229, 'Después', sag);
      if (kesit) svg += cubuk(S, ortaX - 10, 46, 20, 140, 'basic-soft') + S.t(ortaX, 31, 'Al medir', orta);
      else {
        svg += S.t(sol, 31, geri ? 'Exposición previa' : atama ? 'Asignación' : 'Exposición') +
          S.t(son, 31, geri ? 'Caso / control' : 'Resultado', sag);
      }
      for (let i = 0; i < 6; i++) {
        const y = 62 + i * 22, renk = i < 3 ? 'basic' : 'clin';
        const yol = atama ? [ [sol, 116], [sol + 33, 116], [ortaX - 15, y], [son, y] ] : [ [sol, y], [son, y] ];
        svg += kesit ? S.cizgi(yol, { renk: 'line' }) : S.ok(geri ? yol.slice().reverse() : yol, { renk, w: 2 });
        svg += nokta(S, kesit ? ortaX : geri ? son : sol, atama ? 116 : y, 5, renk);
      }
      // Daire katılımcıyı, baklava izlemde saptanan olayı gösterir.
      for (let i=0; i<6; i++) {
        const y=62+i*22, event=geri ? i<3 : i===0 || i===3 || i===4;
        const x=kesit ? ortaX : geri ? son : son-12;
        if(event) svg+=S.cizgi([ [x,y-6],[x+6,y],[x,y+6],[x-6,y],[x,y-6] ],{renk:'clin',dolgu:'clin'});
        else svg+=S.daire(x,y,4.5,{renk:'basic',dolgu:'paper'});
      }
      if (atama) svg += S.t(son, 53, 'Intervención', sag) + S.t(son, 194, 'Control', sag);
      return svg;
    }, metin: p => tasarimlar[p.kip],
  });

  const oranlar = { 'Igual': 1, 'Menos': 0.5, 'Más': 1.5 };
  VIZ.fk29_olum = el => sahne(el, 'Dos escalas de la razón de mortalidad', {
    secenek: sec('Muertes observadas', Object.keys(oranlar)),
    ciz(S, t, p) {
      const ratio=oranlar[p.kip], x=v=>36+(S.w-72)*v/1.5;
      const stop=x(ratio), ref=x(1);
      let svg=S.t(24,28,'RME · observadas / esperadas') + S.t(24,223,'RMEH · escala hospitalaria');
      for(const v of [0,.5,1,1.5]) {
        svg+=ciz(S,x(v),75,x(v),165,'line',1,true) + S.t(x(v),58,tr(v),orta) + S.t(x(v),190,tr(100*v),orta);
      }
      svg+=ciz(S,x(0),75,x(1.5),75)+ciz(S,x(0),165,x(1.5),165)+
        ciz(S,ref,75,ref,165,'muted',2,true)+ciz(S,stop,75,stop,165,'clin',3)+
        nokta(S,stop,75,6,'clin')+nokta(S,stop,165,6,'clin');
      if(ratio!==1) svg+=S.ok([ [ref,119],[stop,119] ],{renk:'basic',w:3});
      return svg;
    }, metin: p => 'Observadas / esperadas = ' + tr(oranlar[p.kip]) + '. La misma razón se multiplica por 100 en la escala hospitalaria. [[K6 s. 455–456]]',
  });

  VIZ.fk29_kanit = el => sahne(el, 'Estimaciones independientes y efecto combinado', {
    secenek: sec('Resultados por estudio', ['Próximos entre sí', 'Más dispersos', 'Estudio C hacia la derecha']),
    ciz(S, t, p) {
      const x = f => 122 + (S.w - 157) * f;
      const tahmin = p.kip === 'Próximos entre sí' ? [0.48, 0.57, 0.66] : p.kip === 'Más dispersos' ? [0.25,0.57,0.89] : [0.48,0.57,0.89];
      const pooled=tahmin.reduce((a,b)=>a+b,0)/tahmin.length;
      let svg = ciz(S, x(pooled), 34, x(pooled), 183, 'muted', 1.5, true);
      tahmin.forEach((v, i) => {
        const y = 42 + i * 39;
        svg += S.t(16, y + 5, 'Estudio ' + ['A', 'B', 'C'][i]) +
          ciz(S, x(v - .1), y, x(v + .1), y, 'basic', 2.5) +
          cubuk(S, x(v) - 5, y - 5, 10, 10, 'basic');
      });
      const m = x(pooled), y = 169, yariGenislik = (x(.1)-x(0))/Math.sqrt(tahmin.length);
      return svg + ciz(S, 15, 143, S.w - 15, 143, 'line') + S.t(16, y + 5, 'Estimación combinada') +
        S.cizgi([ [m-yariGenislik,y], [m,y-7], [m+yariGenislik,y], [m,y+7], [m-yariGenislik,y] ], { renk: 'clin', dolgu: 'clin' }) +
        S.ok([ [x(0), 201], [x(1), 201] ]) + S.t((x(0) + x(1)) / 2, 230, 'Tamaño del efecto', orta);
    }, metin: () => 'Los cuadrados muestran las estimaciones de los estudios independientes y las líneas horizontales, la incertidumbre. En este esquema de pesos iguales, la estimación combinada queda en el centro del rombo. [[K6 s. 456]]',
  });

  VIZ.fk29_veri = el => sahne(el, 'Escalas de razón y ordinal', {
    secenek: sec('Escala', ['Peso', 'Puntuación de dolor']),
    ciz(S, t, p) {
      if (p.kip === 'Peso') {
        const step = S.dar ? 63 : 82;
        return [1,3].map((count,row) => {
          const y=77+row*96, left=S.w/2-step;
          let drawing=S.t(20,y+3,count*40+' kg',{c:'b'});
          for(let j=0;j<count;j++) {
            const x=left+j*step;
            drawing+=S.daire(x,y-20,10,{renk:'basic',dolgu:'paper',w:5})+
              S.cizgi([ [x-15,y-13],[x+15,y-13],[x+24,y+20],[x-24,y+20],[x-15,y-13] ],{renk:'basic',dolgu:'basic-soft'})+
              ciz(S,x-19,y+14,x+19,y+14,'basic');
          }
          return drawing+ciz(S,left-30,y+24,left+(count-1)*step+30,y+24,'muted');
        }).join('');
      }
      let svg = '';
      for (let i = 0; i <= 5; i++) {
        const x = 27 + i * (S.w - 54) / 5, y = 105, renk = i === 2 || i === 4 ? 'clin' : 'muted';
        svg += S.daire(x, y, 18, { renk, dolgu: 'paper' }) + nokta(S,x-6,y-5,1.5,renk) + nokta(S,x+6,y-5,1.5,renk) +
          S.cizgi(ornekle(-1, 1, u => [x + 9*u, y+5+(1-u*u)*(5-2*i)], 16), { renk }) + S.t(x, 146, String(i), orta);
      }
      const pos = i => 27 + i * (S.w - 54) / 5;
      return svg + S.ok([ [pos(4), 166], [pos(2), 166] ], { renk: 'clin' }) + S.t(S.w/2, 212, 'Baja dos puestos', orta);
    }, metin: p => p.kip === 'Peso' ? '120 kg es el triple de 40 kg. Cada parte representa la misma masa. [[K6 s. 457]]' :
      'La puntuación baja de 4 a 2. El cambio de orden no indica que la intensidad del dolor se reduzca a la mitad. [[K6 s. 457–458]]',
  });

  const bicimler = {
    'Simétrica': x => can(x),
    'Asim. positiva': x => can((x + 1.4) / (x < -1.4 ? .53 : 1.75)),
    'Asim. negativa': x => can((x - 1.4) / (x > 1.4 ? .53 : 1.75)),
    'Bimodal': x => can((x+1.45)/.66) + .86*can((x-1.5)/.78),
    'Multimodal': x => .8*can((x+2.1)/.48) + can(x/.53) + .68*can((x-2.2)/.52),
  };
  function alan(S, X, Y, a, b, fn, renk) {
    return S.cizgi([ [X(a), Y(0)], ...ornekle(a,b,x => [X(x),Y(fn(x))]), [X(b),Y(0)] ],
      { dolgu: renk, renk, w: 1 });
  }
  VIZ.fk29_dagilim = el => grafik(el, 'Frecuencia y forma de la distribución', {
    secenek: sec('Distribución', Object.keys(bicimler)), x: degerEkseni, y: siklikEkseni,
    ek(S,p,X,Y) {
      const fn = bicimler[p.kip];
      let bins='';
      for(let k=0;k<28;k++) {
        const lo=-4+8*k/28, hi=lo+8/28, h=fn((lo+hi)/2);
        bins+=cubuk(S,X(lo)+1,Y(h),X(hi)-X(lo)-2,Y(0)-Y(h),'basic-soft');
      }
      return bins + S.cizgi(ornekle(-4,4,x => [X(x),Y(fn(x))]), { renk: 'basic', w: 3 });
    }, okuma: p => ({
      'Simétrica': 'Las frecuencias a ambos lados del centro se reflejan entre sí.',
      'Asim. positiva': 'El pico está a la izquierda y la cola larga se dirige hacia los valores altos.',
      'Asim. negativa': 'El pico está a la derecha y la cola larga se dirige hacia los valores bajos.',
      'Bimodal': 'La frecuencia aumenta alrededor de dos valores distintos.',
      'Multimodal': 'A lo largo de la curva se ven más de dos picos locales.',
    })[p.kip] + ' [[K6 s. 459]]',
  });

  VIZ.fk29_kutu = el => sahne(el, 'Mediciones ordenadas y cinco posiciones', {
    secenek: sec('Sección resaltada', ['Mitad central', 'Cuartil inf.', 'Cuartil sup.', 'Rango']),
    ciz(S,t,p) {
      const x = v => 26 + v*(S.w-52);
      const veri = [0,.10,.15,.20,.23,.27,.34,.38,.43,.46,.49,.52,.55,.59,.63,.65,.69,.75,.8,.89,1];
      const q = [veri[0],veri[5],veri[10],veri[15],veri[20]];
      const sinir = {'Mitad central':[1,3], 'Cuartil inf.':[0,1], 'Cuartil sup.':[3,4], 'Rango':[0,4]}[p.kip];
      const a = q[sinir[0]], b = q[sinir[1]];
      let svg = S.t(22,30,'Mediciones ordenadas') + ciz(S,x(0),65,x(1),65,'line');
      veri.forEach(v => { svg += nokta(S,x(v),65,3.4,v>=a && v<=b ? 'clin' : 'muted'); });
      q.forEach(v => { svg += ciz(S,x(v),76,x(v),132,'line',1.5,true); });
      svg+=S.t(x(q[2]),101,'Mediana',orta);
      return svg + ciz(S,x(0),141,x(1),141) + cubuk(S,x(q[1]),121,x(q[3])-x(q[1]),40,'basic-soft') +
        ciz(S,x(q[1]),121,x(q[1]),161,'basic') + ciz(S,x(q[3]),121,x(q[3]),161,'basic') +
        ciz(S,x(q[2]),121,x(q[2]),161,'ink',3) +
        [0,1].map(v => ciz(S,x(v),129,x(v),153)).join('') + ciz(S,x(a),185,x(b),185,'clin',4) + [a,b].map(v=>ciz(S,x(v),179,x(v),191,'clin',2)).join('') +
        S.t(S.w/2,222,p.kip === 'Mitad central' ? 'Rango intercuartílico' : p.kip,orta);
    }, metin: p => ({
      'Mitad central':'La caja abarca desde el cuartil inferior hasta el superior. La línea interior es la mediana.',
      'Cuartil inf.':'La sección resaltada va del valor mínimo al cuartil inferior.',
      'Cuartil sup.':'La sección resaltada va del cuartil superior al valor máximo.',
      'Rango':'En esta representación, los extremos de los bigotes son las mediciones mínima y máxima.',
    })[p.kip] + ' [[K6 s. 458–459]]',
  });

  VIZ.fk29_normal = el => grafik(el, 'Zona central en la distribución del CI', {
    secenek: sec('Distancia a la media', ['±1 DE','±1,96 DE','±2 DE','±3 DE']),
    x: { min:-3.6,max:3.6,ad:'CI · distancia a la media (DE)',adimlar:[-3,-2,-1,0,1,2,3] }, y: siklikEkseni,
    ek(S,p,X,Y) {
      const [z, yuzde] = normalAlan(p.kip);
      return alan(S,X,Y,-3.6,3.6,can,'clin-soft') + alan(S,X,Y,-z,z,can,'basic-soft') +
        ciz(S,X(0),Y(.54),X(0),Y(1),'muted',1.5,true) + S.cizgi(ornekle(-3.6,3.6,x => [X(x),Y(can(x))]),{renk:'basic',w:3}) +
        [-z,z].map(v => ciz(S,X(v),Y(0),X(v),Y(can(v)),'clin',2)).join('') + S.t(X(0),Y(.45),yuzde + '\x25',orta);
    }, okuma: p => 'Entre los límites seleccionados queda aproximadamente el ' + normalAlan(p.kip)[1] + '% de las observaciones. [[K6 s. 460–461]]',
  });
  function normalAlan(kip) {
    return {'±1 DE':[1,'68'], '±1,96 DE':[1.96,'95'], '±2 DE':[2,'95'], '±3 DE':[3,'99,7']}[kip];
  }

  VIZ.fk29_karar = el => grafik(el, 'Umbral de decisión y las dos áreas de error', {
    secenek: sec('Umbral para rechazar H₀',['Intermedio','Más bajo','Más alto']),
    x: {min:-4,max:6,ad:'Estadístico de prueba →'}, y:{min:0,max:1.32,ad:'Frec. relativa'},
    ek(S,p,X,Y) {
      const esik = {'Intermedio':1,'Más bajo':.4,'Más alto':1.6}[p.kip];
      const alternatif = x => can(x-2);
      return alan(S,X,Y,esik,6,can,'clin-soft') + alan(S,X,Y,-4,esik,alternatif,'basic-soft') +
        S.cizgi(ornekle(-4,6,x => [X(x),Y(can(x))]),{renk:'clin',w:3}) +
        S.cizgi(ornekle(-4,6,x => [X(x),Y(alternatif(x))]),{renk:'basic',w:3,kesik:true}) +
        S.t(X(0),Y(1.06),'H₀',orta) + S.t(X(2),Y(1.06),'H₁',orta) +
        ciz(S,X(esik),Y(0),X(esik),Y(1.18),'muted',1.5) + S.t(X(esik),Y(1.21),'Umbral',orta) +
        S.t(X(esik)-7,Y(.044),'β',sag) + S.t(X(esik)+7,Y(.044),'α') +
        S.ok([ [X(esik)-5,Y(1.16)],[X(-3.4),Y(1.16)] ],{renk:'basic'}) +
        S.ok([ [X(esik)+5,Y(1.16)],[X(5.4),Y(1.16)] ],{renk:'clin'});
    }, okuma: p => (p.kip === 'Más bajo' ? 'Al desplazar el umbral a la izquierda, el área de falsos positivos (α) aumenta y la de falsos negativos (β) disminuye.' :
      p.kip === 'Más alto' ? 'Al desplazar el umbral a la derecha, α disminuye y β aumenta.' : 'A la derecha del umbral, el área bajo H₀ es α; a la izquierda, el área bajo H₁ es β.') + ' [[K6 s. 463–465]]',
  });

  VIZ.fk29_guc = el => sahne(el, 'Diferencia objetivo y muestra total', {
    param: [{id:'gun',ad:'Tiempo meta',min:90,max:98,adim:8,deger:90,birim:'días'}],
    ciz(S,t,p) {
      const target=p.gun, total=target===90 ? 98 : 2474;
      const left=32, right=S.w-32, pos=d=>left+(right-left)*(d-90)/10;
      let svg=S.t(left,26,'Tiempo hasta la misma reducción del IMC') +
        ciz(S,left,68,right,68,'line',4)+ciz(S,pos(target),68,right,68,'clin',6) +
        nokta(S,pos(target),68,6,'clin')+nokta(S,right,68,6,'ink') +
        S.t(left,98,'90 días') + S.t(right,98,'100 días',sag);
      const width=right-left, arm=total/2/2474*width;
      svg+=S.t(left,136,'Muestra total necesaria')+S.t(right,136,tr(total),{a:'end',c:'b'})+
        cubuk(S,left,151,width,25,'line') + cubuk(S,left,151,arm,25,'basic') +
        cubuk(S,left+arm,151,arm,25,'clin') + S.t(left,210,'Dos brazos iguales') + S.t(right,210,'Fin de escala · 2.474',sag);
      return svg;
    }, metin: p => (p.gun===90 ? 'Para una diferencia de 10 días se necesitan 98 personas en total entre los dos brazos (49 por brazo).' :
      'Para detectar una diferencia de 2 días, la muestra total calculada es de 2474 personas.') + ' [[K6 s. 470–471]]',
  });

  const inhaler = kip => kip === 'Separación clara' ? [ [100,20],[2,20] ] : [ [10,20],[5,30] ];
  VIZ.fk29_inhaler = el => grafik(el, 'Distribución del cambio del FEM', {
    secenek: sec('Resultado del ensayo',['Separación clara','Solapamiento']),
    x:{min:-90,max:175,ad:'Cambio del FEM',adimlar:[0,50,100,150]}, y:{min:0,max:.027,ad:'Densidad de probabilidad'},
    ek(S,p,X,Y) {
      const groups=inhaler(p.kip);
      const overlap=x=>Math.min(...groups.map(([m,ss])=>yogunluk(x,m,ss)));
      const shade=alan(S,X,Y,-90,175,overlap,'basic-soft');
      const curves=groups.map(([m,ss],i)=>S.cizgi(ornekle(-90,175,x=>[X(x),Y(yogunluk(x,m,ss))]),{renk:i?'clin':'basic',kesik:!!i,w:3})).join('');
      return shade + curves + groups.map(([m,ss],i) => {
        const renk = i ? 'clin' : 'basic', y = yogunluk(m,m,ss);
        return ciz(S,X(m),Y(0),X(m),Y(y),renk,1,true) +
          S.t(X(m)+(p.kip==='Solapamiento' && i ? -28 : 0),Y(y)-10,i ? 'Placebo' : 'Fármaco',{a:'middle',renk,c:'b'});
      }).join('');
    }, okuma: p => (p.kip === 'Solapamiento' ? 'Fármaco 10 ± 20, placebo 5 ± 30 (media ± DE). La curva más ancha del placebo se solapa con la del grupo del fármaco (p = 0,16).' :
      'Fármaco 100 ± 20, placebo 2 ± 20 (media ± DE). Las curvas tienen la misma anchura y sus centros están separados (p &lt; 0,0001).') + ' [[K6 s. 466–467]]',
  });

  VIZ.fk29_sprey = el => sahne(el, 'Dos grupos en el mismo eje de riesgo', {
    secenek: sec('Muestra',['20 000 focas','100 focas']),
    ciz(S,t,p) {
      const buyuk = p.kip === '20 000 focas', n = buyuk ? 10000 : 50;
      const sayilar = buyuk ? [680,600] : [4,2], x = v => 29 + v*(S.w-65)/8;
      let svg = '';
      const risk = sayilar.map(v => 100*v/n);
      sayilar.forEach((v,i) => {
        const y = 59+i*70, renk = i ? 'clin' : 'basic';
        svg += S.t(22,y-18,(i ? 'Espray' : 'Placebo')+' · '+tr(v)+' / '+tr(n)) +
          cubuk(S,x(0),y-5,x(8)-x(0),10,'line') + cubuk(S,x(0),y-5,x(risk[i])-x(0),10,renk) + nokta(S,x(risk[i]),y,6,renk) +
          ciz(S,x(risk[i]),y+8,x(risk[i]),171,renk,1,true);
      });
      svg += ciz(S,x(risk[1]),171,x(risk[0]),171,'ink',3);
      return svg + ciz(S,x(0),194,x(8),194,'muted') +
        [0,2,4,6,8].map(v => ciz(S,x(v),191,x(v),198) + S.t(x(v),216,v+'\x25',orta)).join('') +
        S.t(S.w/2,234,'Dif. de riesgo · '+tr(risk[0]-risk[1])+' puntos porcentuales',orta);
    }, metin: p => (p.kip === '20 000 focas' ? 'El riesgo de ataque es 6,8% con placebo y 6,0% con el espray (p = 0,02).' :
      'El riesgo de ataque es 8% con placebo y 4% con el espray. En la muestra pequeña se obtiene p = 0,4.') + ' [[K6 s. 468–469]]',
  });

  // Şematik koordinatlar: kalıntıyı yaş eksenine dikleştirerek r = 0,6 elde et.
  const yas = Array.from({length:400},(_,i) => (i-199.5)/117);
  const sum = a => a.reduce((s,v) => s+v,0);
  let tohum = 29;
  const gurultu = yas.map(() => {
    tohum = (Math.imul(tohum, 1664525) + 1013904223) >>> 0;
    const u = (tohum + 1) / 4294967297;
    tohum = (Math.imul(tohum, 1664525) + 1013904223) >>> 0;
    return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*tohum/4294967296);
  });
  const ort = sum(gurultu)/yas.length, xx = sum(yas.map(x => x*x));
  const egim = sum(yas.map((x,i) => x*(gurultu[i]-ort)))/xx;
  const kalan = gurultu.map((v,i) => v-ort-egim*yas[i]);
  const olcek = Math.sqrt(xx/sum(kalan.map(v => v*v)));
  VIZ.fk29_kulak = el => grafik(el, 'Edad y longitud de la oreja ajustada por estatura', {
    secenek: sec('Vista',['Puntos y recta','Solo puntos']),
    x:{min:-1.9,max:1.9,ad:'Edad →'}, y:{min:-4,max:4,ad:'Longitud de la oreja ajustada'},
    ek(S,p,X,Y) {
      const bulut = yas.map((x,i) => nokta(S,X(x),Y(.6*x+.8*kalan[i]*olcek),2.1,'basic')).join('');
      return bulut + (p.kip==='Solo puntos' ? '' : ciz(S,X(-1.7),Y(-1.02),X(1.7),Y(1.02),'clin',3)) +
        S.t(X(-1.7),Y(3.5),'r = 0,6',{c:'b'});
    }, okuma: () => 'Al aumentar la edad, la longitud de la oreja ajustada por estatura tiende a aumentar. El estudio informa r = 0,6. [[K6 s. 469–470]]',
  });

  const olculer = {
    'Sensibilidad':[30,5,'Retiraron la sonda','Con delirium'],
    'Especificidad':[45,20,'No la retiraron','Sin delirium'],
    'PPV':[30,20,'Con delirium','Retiró la sonda'],
    'NPV':[45,5,'Sin delirium','No retiró la sonda'],
  };
  VIZ.fk29_tup = el => sahne(el,'De cien pacientes al numerador y al denominador', {
    secenek: sec('Medida',Object.keys(olculer)),
    ciz(S,t,p) {
      const [a,b,grup]=olculer[p.kip];
      // Sabit dört hücre. Sadece seçilen pay ve paydanın vurgusu değişir.
      const cells=[30,20,5,45], highlight={'Sensibilidad':[0,2],'Especificidad':[3,1],'PPV':[0,1],'NPV':[3,2]}[p.kip];
      const step=Math.min(13,(S.w-120)/21), start=S.w*.28, col=(S.w-start)/2;
      let svg=S.t(start+col*.5,27,'Retiró',orta)+S.t(start+col*1.5,27,'No retiró',orta)+
        S.t(14,70,['Delirium','presente'])+S.t(14,151,['Delirium','ausente'])+
        ciz(S,14,113,S.w-16,113,'line')+ciz(S,start+col,36,start+col,190,'line');
      cells.forEach((count,k)=>{
        const left=start+col*((k%2)+.5)-4.5*step, top=k<2?52:132;
        const ink=k===highlight[0]?'clin':k===highlight[1]?'basic':'line';
        for(let i=0;i<count;i++) svg+=S.daire(left+(i%10)*step,top+Math.floor(i/10)*12,step*.32,{renk:ink,dolgu:k===highlight[0]?ink:'paper',w:1.6});
      });
      return svg+S.t(S.w/2,222,grup+' · '+a+' / '+(a+b)+' ≈ '+tr(100*a/(a+b))+'\x25',orta);
    }, metin: p => 'Los puntos rellenos muestran el numerador. Al añadirles los anillos de color se obtiene el denominador. Cada marca es un paciente. [[K6 s. 471–472]]',
  });
})();
