(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.lt01_yenilik = (el) => SEKIL.cizim(el, {
    baslik: 'Tórax visto de frente y desde el lado izquierdo con dos parches en posición anterolateral',
    giris: 'Para la primera descarga, localice el parche de la cara anterior del tórax y el parche lateral a la altura de la axila izquierda. [[L01 s. 7, 19–20]]',
    gorunumler: [{
      ad: 'Anterolateral', resim: '../img/literatur/01-ped.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 290, y: 268, ad: 'Parche infraclavicular derecho', metin: 'Se sitúa a la derecha del paciente, bajo la clavícula y lateral al esternón. [[L01 s. 19–20]]' },
        { x: 629, y: 478, ad: 'Parche medioaxilar izq.', metin: 'El parche apical se coloca en la pared lateral izquierda del tórax, justo debajo de la axila, sobre la línea axilar media. [[L01 s. 7, 19–20]]' }
      ]
    }]
  });

  VIZ.lt01_havayolu = (el) => SEKIL.cizim(el, {
    baslik: 'Montaje de bolsa-mascarilla con la mascarilla, la válvula del paciente y la bolsa de compresión',
    giris: 'Seleccione, empezando por la mascarilla, las partes del montaje que administra la ventilación. [[L01 s. 8, 25]]',
    gorunumler: [{
      ad: 'Bolsa-mascarilla', resim: '../img/literatur/01-maske.webp', en: 1024, boy: 512,
      noktalar: [
        { x: 125, y: 333, ad: 'Mascarilla facial', metin: 'El contacto hermético con la cara y una vía aérea abierta son necesarios para una ventilación eficaz. [[L01 s. 8, 25]]' },
        { x: 169, y: 217, ad: 'Válvula del paciente', metin: 'En la técnica con dos reanimadores, un reanimador ajusta la mascarilla con ambas manos y mantiene abierta la vía aérea. [[L01 s. 8, 25]]' },
        { x: 450, y: 220, ad: 'Bolsa de compresión', metin: 'El otro reanimador comprime la bolsa. Administra la ventilación en aproximadamente un segundo, con el volumen justo para elevar visiblemente el tórax. [[L01 s. 8, 25]]' }
      ]
    }]
  });

  // Seçilen olgunun yolu kalın, alternatifler ince çizilir.
  function akisPlani(S) {
    const m = S.w / 2, l = m / 2, r = m + l;
    const w = S.dar ? 168 : 228;
    const yazi = (x,y,s,renk='ink') => S.t(x,y,s,{a:'middle',c:'b k',renk});
    const ok = (pts,on=true) => S.ok(pts,{renk:on?'clin':'muted', w:on?3:1.4});
    function karar(x,y,s,on=true) {
      const a = x === m ? (S.dar ? 112 : 144) : w/2;
      return S.cizgi([ [x,y-48],[x+a,y],[x,y+48],[x-a,y],[x,y-48] ],
        {dolgu:on?'basic-soft':'paper',renk:on?'basic':'muted'})
        + yazi(x,y+(Array.isArray(s)?-4:5),s);
    }
    function eylem(x,y,s,on=true,gen=w) {
      return S.kutu(x-gen/2,y-24,gen,48,{yazi:s,yc:'b k',renk:on?'clin':'line',
        dolgu:on?'clin-soft':'paper',w:on?2.4:1.5});
    }
    function ayrim(y,s,dal,sol='Sí',sag='No') {
      const a = S.dar ? 112 : 144;
      return karar(m,y,s,dal!==null) + [l,r].map((x,i)=>{
        const d=i?1:-1, on=dal===i;
        return ok([ [m+d*a,y],[m+d*(l+46),y],[m+d*(l+46),y+48],[x,y+48],[x,y+73] ],on)
          + yazi(x,y+40,i?sag:sol,on?'clin':'muted');
      }).join('');
    }
    return {m,l,r,yazi,ok,karar,eylem,ayrim};
  }

  VIZ.lt01_onleme = (el) => SEKIL.adim(el, {
    baslik:'Evaluación inicial hospitalaria y decisión de desfibrilar', vb:[640,458], vbDar:[380,458], oto:false,
    adimlar:[
      ['Parada · FV','Si no hay signos de vida o son dudosos, se avisa al equipo, se inician las compresiones y se trae el desfibrilador de forma simultánea. En la FV, reanude las compresiones inmediatamente después de la descarga. [[L01 s. 5, 14]]'],
      ['Parada · asistolia','En la asistolia, no administre descargas. Reanude de inmediato las compresiones y administre adrenalina lo antes posible. [[L01 s. 5, 8, 14]]'],
      ['Con signos de vida','Identifique y trate los problemas con el método ABCDE. Monitorice al paciente y, si es necesario, avise al equipo de respuesta rápida. [[L01 s. 14]]']
    ].map(([ad,metin],i)=>({ad,metin,ciz(S){
      const {m,l,r,yazi,ok,ayrim,eylem}=akisPlani(S), arrest=i!==2;
      return yazi(m,19,'Pida ayuda · Valore respuesta y respiración')
        + ok([ [m,26],[m,45] ]) + ayrim(96,['¿Hay signos','de vida?'],arrest?0:1,'No¹','Sí')
        + eylem(l,195,['Inicie RCP','Llame al equipo de parada'],arrest)
        + eylem(r,195,['Aplique ABCDE','Trate los problemas'],!arrest)
        + ok([ [r,219],[r,249] ],!arrest) + eylem(r,275,['Monitorice','Abra vía IV'],!arrest)
        + ok([ [l,219],[l,243],[m,243],[m,279] ],arrest)
        + yazi(l,264,'Ponga parches',arrest?'clin':'muted')
        + ayrim(330,['¿Descarga','indicada?'],arrest?i:null)
        + eylem(l,429,['Descargue','Reanude compresiones'],i===0)
        + eylem(r,429,'Reanude compresiones',i===1);
    }}))
  });

  VIZ.lt01_als = (el) => SEKIL.adim(el, {
    baslik:'Análisis del ritmo, ciclo de RCP de dos minutos y RCE', vb:[640,440], vbDar:[380,440], oto:false,
    adimlar:[
      ['FV / TV sin pulso','Tras una única descarga, reanude las compresiones sin detenerse a comprobar el ritmo. Tras la tercera descarga, administre adrenalina y amiodarona. [[L01 s. 5, 7–8]]'],
      ['AESP / asistolia','Reanude de inmediato las compresiones y administre 1 mg de adrenalina lo antes posible. En ambas ramas, busque y trate las causas reversibles. [[L01 s. 5, 8]]'],
      ['ROSC','Cuando se recupere la circulación espontánea, salga del ciclo de RCP. Evalúe al paciente con el método ABCDE y trate la causa de la parada. [[L01 s. 5]]']
    ].map(([ad,metin],i)=>({ad,metin,ciz(S){
      const {m,l,r,yazi,ok,karar,eylem}=akisPlani(S), devam=i!==2;
      const a=S.dar?112:144, b=S.dar?78:100;
      return yazi(m,20,'RCP · Conecte el desfibrilador')
        + ok([ [m,27],[m,48] ]) + karar(m,99,['¿Es el ritmo','desfibrilable?'],devam)
        + [l,r].map((x,j)=>{
          const d=j?1:-1, on=i===j;
          return ok([ [m+d*a,99],[m+d*(l+46),99],[m+d*(l+46),155],[x,155],[x,185] ],on)
            + yazi(x,145,j?'No':'Sí',on?'clin':'muted')
            + eylem(x,211,j?['AESP / asistolia','Adrenalina precoz']:['FV / TV sin pulso','Una descarga'],on,b*2)
            + ok([ [x,235],[x,263],[m+d*30,263],[m+d*30,281] ],on);
        }).join('')
        + eylem(m,307,'RCP inmediata 2 min',devam,192)
        + ok([ [m-96,307],[9,307],[9,56],[m-55,56],[m-55,75] ],devam)
        + yazi(m-139,346,'Revise ritmo',devam?'clin':'muted')
        + ok([ [m,331],[m,383] ],!devam) + yazi(m+49,363,'ROSC',!devam?'clin':'muted')
        + eylem(m,409,'ABCDE · Trate la causa',!devam,238);
    }}))
  });

  const sonuclar = [
    { ad: 'RCE sostenido', or: 0.89, alt: 0.80, ust: 0.99, yorum: 'Con una estrategia que prioriza la vía IO, la probabilidad de RCE sostenido puede ser menor.' },
    { ad: 'Supervivencia a 30 días', or: 0.99, alt: 0.84, ust: 1.17, yorum: 'No se ha demostrado la superioridad de priorizar la vía IO en la supervivencia a 30 días.' },
    { ad: 'Buen resultado neurológico', or: 1.07, alt: 0.88, ust: 1.30, yorum: 'En la supervivencia con buen resultado neurológico a los treinta días o al alta, el intervalo de confianza incluye el 1.' }
  ];
  const sayi = (n) => n.toFixed(2).replace('.', ',');
  VIZ.lt01_ilac = (el) => SEKIL.grafik(el, {
    baslik: 'OR e intervalos de confianza del 95% para el acceso IO prioritario frente al IV prioritario',
    vb: [640, 316], vbDar: [380, 316],
    secenek: { id: 'sonuc', ad: 'Ver resultado', liste: sonuclar.map((s, i) => ({ d: String(i), ad: s.ad })) },
    x: { min: 0.76, max: 1.34, ad: 'OR (IO primero / IV primero)', adimlar: [0.8, 0.9, 1, 1.1, 1.2, 1.3] },
    y: { min: 0, max: 3.4, ad: '' },
    dikey: () => [{ x: 1, renk: 'muted' }],
    ek(S, p, X, Y) {
      return sonuclar.map((s, i) => {
        const y = Y(2.65 - i);
        const renk = i === +p.sonuc ? 'clin' : 'muted';
        return '<g style="paint-order:stroke;stroke:var(--paper);stroke-width:5px;stroke-linejoin:round">'
          + S.t(X(0.78), y - 18, s.ad + ' · ' + sayi(s.or), { c: 'b k', renk }) + '</g>'
          + S.cizgi([ [X(s.alt), y], [X(s.ust), y] ], { renk, w: 3 })
          + [s.alt, s.ust].map((n) => S.cizgi([ [X(n), y - 5], [X(n), y + 5] ], { renk })).join('')
          + S.kutu(X(s.or) - 5, y - 5, 10, 10, { r: 0, renk, dolgu: renk });
      }).join('');
    },
    okuma(p) {
      const s = sonuclar[p.sonuc];
      return s.ad + ': OR ' + sayi(s.or) + ' (IC del 95% ' + sayi(s.alt) + '–' + sayi(s.ust) + '). ' + s.yorum + ' [[L01 s. 28–29]]';
    }
  });

  VIZ.lt01_aritmi = (el) => SEKIL.adim(el, {
    baslik:'QRS en la taquiarritmia con pulso y riesgo de asistolia en la bradicardia',vb:[640,425],vbDar:[380,425],oto:false,
    adimlar:[
      ['Taquiarritmia inestable','Siga la rama de cardioversión sincronizada en caso de shock, síncope con hipotensión grave o persistente, isquemia miocárdica, insuficiencia cardiaca grave o inmediatamente después del RCE. Si el paciente está consciente, administre sedación o anestesia. [[L01 s. 37]]'],
      ['Estable · QRS ancho','Si el QRS dura 0,12 s o más, siga la rama de QRS ancho. Si el ritmo es irregular, valore la posibilidad de FA preexcitada o TV polimórfica. [[L01 s. 37]]'],
      ['Estable · QRS estrecho','En la taquiarritmia regular de QRS estrecho, comience con maniobras vagales. Si el QRS es estrecho y el ritmo irregular, es probable que se trate de fibrilación auricular. [[L01 s. 37]]'],
      ['Bradi · sin respuesta','Si la atropina está indicada y la respuesta a 500 µg IV es insuficiente, proporcione soporte temporal y avise a un especialista en estimulación transvenosa. Evite la atropina en pacientes con trasplante cardiaco o bloqueo AV de alto grado con QRS ancho. [[L01 s. 10, 38]]'],
      ['Bradi · con riesgo','La asistolia reciente, el bloqueo Mobitz II, el bloqueo completo con QRS ancho o una pausa ventricular de más de 3 s indican riesgo de asistolia. Proporcione soporte temporal y planifique la estimulación transvenosa. [[L01 s. 38]]'],
      ['Bradi · sin riesgo','Si no hay signos que amenacen la vida o se ha obtenido una respuesta adecuada al tratamiento inicial, evalúe el riesgo de asistolia. Si no hay signos de riesgo, observe al paciente. [[L01 s. 38]]']
    ].map(([ad,metin],i)=>({ad,metin,ciz(S){
      const {m,l,r,yazi,ok,ayrim,eylem}=akisPlani(S);
      const bradi=i>=3, ilk=i%3===0;
      return yazi(m,19,bradi?'Bradicardia · Tras el tratamiento inicial':'Taquiarritmia con pulso · ABCDE')
        + ok([ [m,26],[m,45] ])
        + ayrim(96,bradi?['¿Respuesta','insuficiente?']:['¿Hay','inestabilidad?'],ilk?0:1)
        + eylem(l,195,bradi?['Dé soporte temporal','Avise al experto']:['Cardioversión','sincronizada'],ilk)
        + eylem(r,195,bradi?['Valore el riesgo','de asistolia']:['Mida la duración','del QRS'],!ilk)
        + ok([ [r,219],[r,235],[m,235],[m,243] ],!ilk)
        + ayrim(294,bradi?['¿Signos','de riesgo?']:['QRS','≥ 0,12 s?'],ilk?null:i%3-1)
        + eylem(l,393,bradi?['Dé soporte temporal','Avise al experto']:['QRS ancho','Valore regularidad'],i%3===1)
        + eylem(r,393,bradi?'Vigile al paciente':['QRS estrecho','Valore regularidad'],i%3===2);
    }}))
  });
})();
