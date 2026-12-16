(function () {
  'use strict';
  const VIZ = window.VIZ;
  const middle = { a: 'middle', c: 'b' };
  const size = h => ({ vb: [560, h], vbDar: [370, h] });
  const choice = (ad, names) => ({
    id: 'durum', ad, liste: names.map((name, i) => ({ ad: name, d: String(i) })),
  });
  const pin = (x, y, ad, metin) => ({ x, y, ad, metin });

  VIZ.rs01c_derinlik = el => SEKIL.cizim(el, {
    baslik: 'Profundidad del daño en un corte de piel',
    giris: 'Los puntos muestran la profundidad que puede alcanzar cada grado de quemadura en un corte de piel sana. [[K7 s. 1556]]',
    gorunumler: [{ ad: 'Corte de piel', resim: '../img/resus/01c-deri.webp', en: 1024, boy: 683,
      noktalar: [
        pin(200, 144, 'I · Epidermis', 'El daño de primer grado se limita a la epidermis. [[K7 s. 1556]]'),
        pin(505, 288, 'II · Parte de la dermis', 'El daño de segundo grado penetra en la dermis y afecta a una parte de ella. [[K7 s. 1556]]'),
        pin(815, 498, 'III · Borde inferior dérmico', 'En la quemadura de espesor total el daño alcanza toda la dermis y pueden destruirse los vasos profundos y los nervios. [[K7 s. 1556]]'),
      ] }],
  });

  VIZ.rs01c_sok = el => SEKIL.sahne(el, {
    ...size(203), hareket: true, baslik: 'Tono vascular y perfusión tras la quemadura',
    secenek: choice('Fase', RS01C_OKUMA.sok.map(row => row[0])),
    ciz(S, t, p) {
      const i = +p.durum, w = S.w, y = 100;
      const radius = [14, 30, 35][i];
      const wall = side => {
        const edge = y + side * 36, mid = y + side * radius;
        return `M18 ${edge} C${w*.23} ${edge} ${w*.29} ${mid} ${w*.48} ${mid} S${w*.77} ${edge} ${w-18} ${edge}`;
      };
      let svg = S.t(w/2, 27, ['Vasoconstricción', 'Recuperación con cristaloides', 'Circulación hiperdinámica'][i], middle);
      svg += `<path d="${wall(-1)} L${w-18} 136 C${w*.77} 136 ${w*.67} ${y+radius} ${w*.48} ${y+radius} S${w*.23} 136 18 136Z" fill="var(--crit-soft)"/>`;
      for (const side of [-1, 1]) {
        svg += `<path d="${wall(side)}" fill="none" stroke="var(--crit)" stroke-width="9"/><path d="${wall(side)}" fill="none" stroke="var(--paper)" stroke-width="2"/>`;
      }
      const count = [5, 9, 13][i];
      for (let k = 0; k < count; k++) {
        const u = (k/count + t*[.09,.16,.23][i]) % 1;
        const x = 25 + u*(w-50), cy = y + Math.sin(k*2.7) * (radius-8);
        svg += `<g transform="translate(${x} ${cy}) rotate(-13)"><ellipse rx="8" ry="4" fill="var(--crit)"/><ellipse rx="4" ry="1.5" fill="var(--crit-soft)"/></g>`;
      }
      return svg + S.t(w/2, 181, ['Descenso del GC de hasta 50%', 'La función cardiaca se normaliza', 'Aumenta la demanda metabólica'][i], middle);
    },
    metin: p => RS01C_OKUMA.sok[+p.durum][1],
  });

  VIZ.rs01c_alan = el => {
    const sites = [
      [266,61,'Cabeza · ant.','4,5%'], [755,61,'Cabeza · post.','4,5%'],
      [183,192,'Brazo · ant.','4,5%'], [836,192,'Brazo · post.','4,5%'],
      [266,202,'Tronco · ant.','18%'], [754,202,'Tronco · post.','18%'],
      [229,391,'Pierna · ant.','9%'], [791,393,'Pierna · post.','9%'],
      [266,330,'Periné','1%'],
    ];
    return SEKIL.cizim(el, { baslik: 'Regla de los nueves · adulto',
      giris: 'Seleccione una región en las caras anterior y posterior del adulto. Las proporciones del brazo y de la pierna corresponden a la cara elegida de una sola extremidad. [[K7 s. 1558]]',
      gorunumler: [{ ad: 'Ant. y post.', resim: '../img/resus/01c-alan.webp', en: 1024, boy: 683,
        noktalar: sites.map(([x,y,ad,pay]) => pin(x,y,ad+' '+pay, ad+' representa el '+pay+' de la superficie corporal total. [[K7 s. 1558]]')) }],
    });
  };

  const total = p => (p.durum === '0' ? 4 : 2) * p.alan;
  VIZ.rs01c_hacim = el => SEKIL.grafik(el, {
    ...size(310), baslik: 'Volumen acumulado planificado tras la quemadura',
    secenek: choice('Protocolo', ['Parkland','Brooke modificada']),
    param: [{ id:'alan', ad:'Área de grado II–III', min:20, max:100, adim:1, deger:40, birim:'%' }],
    x:{ min:0, max:24, ad:'Tras la quemadura (h)', adimlar:[0,8,16,24] },
    y:{ min:0, max:400, ad:'Volumen (mL/kg)', adimlar:[0,100,200,300,400] },
    egriler:[{ f:(h,p) => total(p)*(h <= 8 ? h/16 : .5+(h-8)/32), renk:'clin' }],
    noktalar:p => [{ x:8,y:total(p)/2 }, { x:24,y:total(p) }],
    dikey:() => [{x:8}],
    okuma:p => `Si se supone una velocidad constante en cada periodo, a las 8 horas se acumulan ${total(p)/2} mL/kg y a las 24 horas ${total(p)} mL/kg. En la práctica, la velocidad de infusión se ajusta según la diuresis. [[K7 s. 1557]]`,
  });

  VIZ.rs01c_mesane = el => SEKIL.cizim(el, {
    baslik: 'De la sonda de Foley al transductor', giris: 'La conexión lateral de la línea de drenaje de la sonda permite medir la presión. [[K7 s. 1559]]',
    gorunumler: [{ ad: 'Conexiones externas', resim: '../img/resus/01c-mesane.webp', en: 1024, boy: 683,
      noktalar: [ [275, 247], [511, 195], [835, 245], [790, 555] ].map(([x, y], i) => {
        const [ad, metin] = RS01C_OKUMA.mesane[i];
        return { x, y, ad, metin };
      }),
    }],
  });

  function decision(el, question, outcomes, readings) {
    return SEKIL.adim(el, {
      ...size(208), baslik: question.join(' '), oto: false,
      adimlar: readings.map(([ad, metin, yes]) => ({ ad, metin, ciz(S) {
        const w = S.w, x = w/2;
        let svg = S.cizgi([ [x,5], [x+96,56], [x,107], [x-96,56], [x,5] ],
          { renk:'basic', dolgu:'basic-soft' }) + S.t(x,53,question,middle);
        outcomes.forEach((lines,j) => {
          const active = Number(yes) === j;
          const c = active ? 'clin' : 'muted', end = w*(j ? .75 : .25);
          const via = j ? w-22 : 22;
          svg += S.ok([ [x+(j ? 96 : -96),56], [via,56], [via,122], [end,122], [end,145] ], {renk:c,w:active ? 3 : 1.5});
          svg += S.t(via+(j ? -8 : 8),101,j ? 'Sí' : 'No',{a:j ? 'end' : 'start',renk:c});
          svg += S.kutu(end-w*.235,148,w*.47,53,{yazi:lines,renk:c,dolgu:active ? 'clin-soft' : 'paper'});
        });
        return svg;
      } })),
    });
  }

  VIZ.rs01c_hava = el => decision(el, ['¿Signos de urgencia','en la vía aérea?'],
    [ ['Proseguir','el examen'], ['Asegurar la vía aérea','O₂ y ventilación'] ],
    RS01C_OKUMA.hava.map(([ad,metin],i) => [ad,metin,i>0]));

  VIZ.rs01c_dusme = el => SEKIL.sahne(el, {
    ...size(205), baslik:'Riesgo de muerte con igual gravedad del traumatismo',
    secenek:choice('Indicador',['Riesgo relativo de morir','% por caídas']),
    ciz(S,t,p) {
      const w = S.w, left = 100, span = w-left-56;
      if (p.durum === '1') {
        const margin = 22, full = w-2*margin;
        return S.t(w/2,41,'Lesiones en mayores de 65 años',middle) +
          S.kutu(margin,78,full,37,{r:2,dolgu:'basic-soft'}) +
          S.kutu(margin,78,full*.9,37,{r:2,dolgu:'basic',renk:'basic'}) +
          S.t(margin,152,'Caída desde la propia altura · 90%',{c:'b',renk:'basic'});
      }
      let svg = S.t(w/2,33,'A igual gravedad de la lesión',middle);
      ['<65 años','>65 años'].forEach((ad,i) => {
        const y = 64+i*62, bar = span*(i+1)/2;
        svg += S.t(left-12,y+22,ad.replace('<','&lt;'),{a:'end'}) +
          S.kutu(left,y,bar,30,{r:2,dolgu:i ? 'clin' : 'basic',renk:i ? 'clin' : 'basic'}) +
          S.t(left+bar+8,y+22,(i+1)+'×',{c:'b'});
      });
      return svg + S.t(w/2,190,'Riesgo de muerte (respecto a menores de 65 años)',{a:'middle'});
    },
    metin:p => p.durum === '0' ? 'En algunos estudios, con igual gravedad de la lesión, el riesgo de muerte del grupo mayor de 65 años fue el doble. [[K7 s. 1562]]' :
      'El 90% de las lesiones en mayores de 65 años se asocia con caídas desde la propia altura. [[K7 s. 1562]]',
  });

  VIZ.rs01c_triyaj = el => decision(el, ['¿La afluencia','supera la capacidad?'],
    [ ['Reasignar','recursos'], ['Hacer triaje','Derivar a centros'] ],
    RS01C_OKUMA.triyaj.map(([ad,metin],i) => [ad,metin,i===1]));

  function bag(x,y,colour) {
    return `<g transform="translate(${x} ${y})"><path d="M-9 4 Q0 -4 9 4 L17 10 Q20 13 19 22 L17 58 Q16 65 7 67 L5 75 H0 V68 H-5 V73 H-10 V66 Q-17 65 -18 58 L-20 18 Q-20 9 -9 4Z" fill="var(--paper)" stroke="var(--muted)" stroke-width="1.8"/><path d="M-16 24 Q-7 20 0 23 T16 23 L14 57 Q13 63 4 63 H-6 Q-14 62 -14 56Z" fill="${colour}"/><circle cy="7" r="2.5" fill="var(--muted)"/></g>`;
  }

  VIZ.rs01c_vaka = el => SEKIL.sahne(el, {
    ...size(190), baslik:'Proporción de unidades por componente en el caso',
    secenek:choice('Fase del caso',['Primer lote','Tras TEG/ROTEM']),
    ciz(S,t,p) {
      const n = p.durum === '0' ? 1 : 3;
      const centres = [S.w*.24, S.w*.59, S.w*.85];
      let svg = S.t(S.w/2,28,'Hematíes / plasma / plaquetas',middle);
      ['crit','warn','basic'].forEach((colour,i) => {
        const units = i === 0 ? n : 1;
        for (let k=0; k<units; k++) svg += bag(centres[i]+(k-(units-1)/2)*42,51,S.renk(colour));
        svg += S.t(centres[i],153,['Hematíes','Plasma','Plaquetas'][i],middle) +
          S.t(centres[i],176,units+' unidades',{a:'middle'});
      });
      return svg;
    },
    metin:p => p.durum === '0' ? 'En este caso se administra inicialmente el mismo número de unidades de concentrado de hematíes, plasma fresco congelado y plaquetas. [[K7 s. 1565–1566]]' :
      'Al detectarse una Hb de 7,0 g/dL y un patrón de hipercoagulabilidad, la proporción de unidades en el caso se modifica a 3:1:1. [[K7 s. 1566]]',
  });
})();
