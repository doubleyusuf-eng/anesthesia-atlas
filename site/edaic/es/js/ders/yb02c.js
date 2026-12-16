(function () {
  'use strict';
  const VIZ = window.VIZ;
  const ortada = { a: 'middle', c: 'b' };
  const bicim = n => n.toLocaleString('es-ES', { maximumFractionDigits: 1 });
  const secim = (id, ad, adlar) => ({
    id, ad, liste: adlar.map((ad, i) => ({ d: String(i), ad })),
  });

  function iyonYolu(S, t, x, bas, son, iyon, renk) {
    const yol = [ [x, bas], [x, son] ];
    return S.ok(yol, { renk, w: 3 }) + S.akis(yol, t, { renk, n: 2, hiz: .35 }) +
      S.t(x, bas < son ? bas - 9 : bas + 19, iyon, { ...ortada, renk });
  }

  VIZ.yb02c_etki = el => SEKIL.sahne(el, {
    baslik: 'Iones que atraviesan la membrana celular en la alcalosis', vb: [560, 244], vbDar: [360, 244], hareket: true,
    secenek: secim('iyon', 'Ion estudiado', ['Ambos', 'Sale H⁺', 'Entra K⁺']),
    ciz: (S, t, p) => {
      const w = S.w;
      let s = '<path d="M4 113 Q' + w/2 + ' 75 ' + (w-4) + ' 113 V232 H4Z" fill="var(--c-basic-soft)"/>';
      // Eğri çift katmanın hidrofilik başları dışa, kuyrukları birbirine bakar.
      for (let x = 10; x < w-6; x += 12) {
        const y = 91 + 18 * ((x-w/2)/(w/2)) ** 2;
        for (const yon of [1, -1]) {
          const bas = yon === 1 ? y : y + 32;
          s += S.cizgi([ [x-2,bas], [x-4,bas+7*yon], [x-1,bas+14*yon] ], { renk: 'basic', w: 1.5 }) +
            S.cizgi([ [x+2,bas], [x+4,bas+8*yon], [x+3,bas+14*yon] ], { renk:'basic', w:1.5 }) +
            S.daire(x,bas,4.4,{dolgu:'basic-soft',renk:'basic'});
        }
      }
      if (p.iyon !== '2') s += iyonYolu(S,t,w*.34,176,48,'H⁺','clin');
      if (p.iyon !== '1') s += iyonYolu(S,t,w*.66,52,179,'K⁺','accent');
      return s + S.t(10,23,'Extracelular', {c:'b'}) + S.t(10,219,'Intracelular',{c:'b'});
    },
    metin: p => [
      'En la alcalosis, el H⁺ sale de la célula mientras el K⁺ entra en ella. [[K7 s. 2233]]',
      'El H⁺ pasa del interior de la célula al líquido extracelular. [[K7 s. 2233]]',
      'Cuando el K⁺ entra en la célula, el potasio plasmático puede descender. [[K7 s. 2233]]',
    ][p.iyon],
  });

  VIZ.yb02c_klorur = el => SEKIL.sahne(el, {
    baslik: 'Transporte neto de iones a través del epitelio tubular', vb: [560,278], vbDar:[360,278], hareket:true,
    secenek: secim('tip','Alcalosis metabólica',['Pérdida de volumen','Exceso de mineralocorticoides']),
    ciz: (S,t,p) => {
      const w = S.w, sayi = S.dar ? 6 : 10, en = (w-8)/sayi;
      let s = '';
      for (let i=0; i<sayi; i++) {
        const x=4+i*en;
        s += '<g transform="translate('+x+' 81)"><path d="M0 8 Q'+en/2+' -4 '+en+' 8 L'+(en-2)+' 41 Q'+(en+2)+' 62 '+en+' 88 Q'+en/2+' 97 0 88 L2 57Z" fill="var(--c-basic-soft)" stroke="var(--c-basic)" stroke-width="1.5"/><ellipse cx="'+en*.26+'" cy="66" rx="7" ry="10" fill="var(--c-basic)" opacity=".48"/></g>';
      }
      const tasima = p.tip === '0' ?
        [ ['Na⁺',true], ['HCO₃⁻',true], ['H⁺',false], ['K⁺',false] ] :
        [ ['Na⁺',true], ['H⁺',false], ['K⁺',false] ];
      tasima.forEach(([ad,emilim],i) => {
        s += iyonYolu(S,t,w*(i+.5)/tasima.length,emilim?61:193,emilim?195:59,ad,emilim?'basic':'clin');
      });
      return s + S.t(8,23,'Luz tubular',{c:'b'}) + S.t(8,243,'Intersticio',{c:'b'}) +
        S.t(w-7,23,p.tip==='0'?'Cl⁻ urinario <10 mEq/L':'Cl⁻ urinario >20 mEq/L',{a:'end',c:'b',renk:'clin'});
    },
    metin: p => p.tip === '0'
      ? 'En la pérdida de volumen aumentan la reabsorción de Na⁺ y HCO₃⁻ y la secreción de H⁺ y K⁺. El cloruro urinario suele ser bajo. [[K7 s. 2236]]'
      : 'El efecto mineralocorticoide aumenta la retención de Na⁺ y la secreción de H⁺ y K⁺. Mientras el volumen extracelular se expande, el cloruro urinario suele permanecer alto. [[K7 s. 2237]]',
  });

  function karar(S, soru, evet, hayir) {
    const x=S.w/2, kol=S.w/4, y=71, r=130;
    const elmas=[ [x,8], [x+r,y], [x,134], [x-r,y], [x,8] ];
    let s=S.cizgi(elmas,{renk:'basic',dolgu:'basic-soft'}) + S.t(x,y-4,soru,ortada);
    [evet,hayir].forEach((sonuc,i) => {
      const yon=i?1:-1, hedef=x+yon*kol;
      s+=S.ok([ [x+yon*r,y], [x+yon*(r+16),y], [x+yon*(r+16),151], [hedef,151], [hedef,185] ],{renk:'basic'}) +
        S.t(hedef+8,175,i?'No':'Sí',{c:'b',renk:'basic'}) +
        S.kutu(hedef-kol+5,190,2*kol-10,54,{yazi:sonuc,dolgu:'paper',renk:'basic'});
    });
    return s;
  }
  VIZ.yb02c_tani = el => SEKIL.adim(el, {
    baslik:'Árbol de decisión gasométrica',vb:[520,254],vbDar:[360,254],oto:false,
    adimlar:[
      { ad:'Dx. inicial', ciz:S=>karar(S,['¿El cambio de PaCO₂','explica el pH?'],['Identificar el componente','respiratorio'],['Examinar el cambio','del HCO₃⁻']), metin:'Con el pH arterial, determine si hay acidemia o alcalemia. Establezca el diagnóstico preliminar con los cambios de la PaCO₂ y del HCO₃⁻. [[K7 s. 2238–2239]]' },
      { ad:'Sentido', ciz:S=>karar(S,['¿PaCO₂ y HCO₃⁻','en sentidos opuestos?'],['Diagnosticar','trastorno mixto'],['Valorar el grado','de compensación']), metin:'Los cambios en sentido opuesto indican un trastorno mixto. [[K7 s. 2239]]' },
      { ad:'Magnitud', ciz:S=>karar(S,['¿Respuesta de la','magnitud esperada?'],['Valorar si encaja','con un trastorno simple'],['Diagnosticar','trastorno mixto']), metin:'Si la compensación es menor o mayor de lo esperado, existe un segundo proceso primario. [[K7 s. 2239]]' },
      { ad:'Tipo metabólico', ciz:S=>karar(S,['¿Hay acidosis','metabólica?'],['Calcular el hiato','aniónico plasmático'],['En la alcalosis,','medir Cl⁻ en orina']), metin:'Cuando hay componente metabólico, evalúe el hiato aniónico plasmático en la acidosis y el cloruro urinario en la alcalosis. [[K7 s. 2239]]' },
    ],
  });

  const beklenen = (x, katsayi) => 24 - (40-x)*katsayi/10;
  VIZ.yb02c_beklenen = el => SEKIL.grafik(el, {
    baslik:'HCO₃⁻ esperado en la alcalosis respiratoria aguda y crónica',vb:[580,290],vbDar:[360,290],
    x:{min:11,max:40,ad:'PaCO₂ (mmHg)',adimlar:[11,23,35,40]},
    y:{min:10,max:26,ad:'HCO₃⁻ (mEq/L)',adimlar:[12,16,20,24]},
    secenek:secim('tip','Valorar el grado',['Aguda','Crónica']),
    param:[{id:'co2',ad:'PaCO₂',birim:'mmHg',min:11,max:40,deger:23,adim:1}],
    egriler:[{f:x=>beklenen(x,2),renk:'basic',ad:'Aguda',adYer:.22},
      {f:x=>beklenen(x,4),renk:'clin',kesik:true}],
    dikey:p=>[{x:p.co2}],
    ek:(S,p,X,Y)=>S.t(X(18),Y(beklenen(18,4))+21,'Crónica',{...ortada,renk:'clin'}),
    noktalar:p=>[{x:p.co2,y:beklenen(p.co2,p.tip==='0'?2:4),renk:p.tip==='0'?'basic':'clin'}],
    okuma:p=>'PaCO₂ de '+p.co2+' mmHg: en la respuesta '+(p.tip==='0'?'aguda':'crónica')+', el HCO₃⁻ esperado es de '+bicim(beklenen(p.co2,p.tip==='0'?2:4))+' mEq/L. [[K7 s. 2239]][[K7 s. 2242–2243]]',
  });
  VIZ.yb02c_ornek = el => SEKIL.cizim(el, {
    baslik: 'Jeringa de gasometría cerrada y sin aire',
    giris: 'Examine la muestra en la jeringa cerrada o elija la vista sobre hielo. [[K7 s. 2240]]',
    gorunumler: [{ ad: 'Vista lateral', resim: '../img/yogun/02c-kan-gazi.webp', en: 1024, boy: 1208, kirp: [0,205,1024,270],
      noktalar: [
        { x: 65, y: 344, ad: 'Tapón', metin: 'Tras eliminar las burbujas de aire, se cierra la punta de la jeringa. [[K7 s. 2240]]' },
        { x: 340, y: 344, ad: 'Muestra de sangre', metin: 'La muestra debe analizarse lo antes posible. [[K7 s. 2240]]' },
        { x: 706, y: 342, ad: 'Cuerpo de jeringa', metin: 'La muestra se suele extraer en una jeringa heparinizada. [[K7 s. 2240]] El exceso de heparina reduce la PaCO₂ en proporción a la dilución. [[K7 s. 2241]]' },
      ],
    }, {
      ad:'Sobre hielo', resim:'../img/yogun/02c-kan-gazi.webp', en:1024, boy:1208, kirp:[0,683,1024,525],
      noktalar:[
        { x:163, y:946, ad:'Punta cerrada', metin:'Tras eliminar las burbujas, se cierra la punta para limitar el contacto de la muestra con la atmósfera. [[K7 s. 2240]]' },
        { x:461, y:941, ad:'Muestra de sangre', metin:'La muestra se analiza lo antes posible. [[K7 s. 2240]]' },
        { x:548, y:1024, ad:'Hielo', metin:'El libro describe cómo se coloca la jeringa cerrada con la muestra sobre hielo para limitar el consumo de gases por las células sanguíneas. [[K7 s. 2240]]' },
      ],
    }],
  });
  const ornekler = ['Primera muestra','Tras la diuresis','En 24 h'];
  const seriler = [
    {ad:'HCO₃⁻',renk:'basic',veri:[7.7,18,26.8]},
    {ad:'Lactato',renk:'clin',veri:[14.4,13.2,2.7]},
  ];
  VIZ.yb02c_olgu = el => SEKIL.grafik(el, {
    baslik:'Bicarbonato y lactato en tres muestras de sangre',vb:[560,310],vbDar:[360,310],
    x:{min:-.25,max:2.25,ad:'Orden de muestras',adimlar:[]},
    y:{min:0,max:32,ad:'Concentración (mEq/L)',adimlar:[0,10,20,30]},
    secenek:secim('evre','Momento de toma',ornekler),
    dikey:p=>[{x:+p.evre}],
    ek:(S,p,X,Y)=>{
      let s=ornekler.map((ad,i)=>S.t(X(i),Y(0)+20,['Primera','Diuresis','≤24 h'][i],{a:'middle'})).join('');
      seriler.forEach(({ad,renk,veri},j)=>{
        const yol=veri.map((v,i)=>[X(i),Y(v)]);
        s+=S.cizgi(yol,{renk,w:3,kesik:!!j}) +
          S.t(X(1.51),Y((veri[1]+veri[2])/2)+(j?22:-12),ad,{...ortada,renk});
        yol.forEach(([x,y],i)=>{
          const aktif=i===+p.evre;
          s+=S.daire(x,y,aktif?7:4,{renk,dolgu:aktif?renk:'paper'});
          if (aktif) s+=S.t(x,y+(veri[i]<seriler[1-j].veri[i] && veri[i]>5?22:-12),bicim(veri[i]),{...ortada,renk});
        });
      });
      return s;
    },
    okuma:p=>[
      'En la primera muestra, con un pH de 7,47, el HCO₃⁻ es de 7,7 mEq/L y el lactato, de 14,4 mEq/L. [[K7 s. 2241–2242]]',
      'Tras la diuresis, el pH sube a 7,52 y el HCO₃⁻ a 18 mEq/L. Que el lactato siga en 13,2 mEq/L sugiere una alcalosis metabólica que enmascara la acidosis láctica. [[K7 s. 2243–2244]]',
      'En las 24 h posteriores a la administración de concentrado de hematíes en suero salino, el lactato desciende a 2,7 mEq/L. Con un pH de 7,51 y un HCO₃⁻ de 26,8 mEq/L, la alcalosis metabólica es evidente. [[K7 s. 2244]]',
    ][p.evre],
  });
})();
