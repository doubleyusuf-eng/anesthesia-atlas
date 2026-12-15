(function () {
  'use strict';
  const VIZ = window.VIZ;
  const secim = (ad, adlar) => ({ id: 'durum', ad, liste: adlar.map((ad, i) => ({ ad, d: String(i) })) });
  const yol = (S, d, dolgu, kenar, w = 2) =>
    `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(kenar)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const etiket = (S, x, y, ad) => S.t(x, y, ad, { a: 'middle', c: 'b' });
  const sahne = { vb: [460, 242], vbDar: [360, 242], hareket: true };
  const ortala = (S, svg) => `<g transform="translate(${(S.w - 360) / 2} 0)">${svg}</g>`;

  VIZ.kl40a_yaklasim = (el) => SEKIL.cizim(el, {
    baslik: 'Elección del vaso para la cordocentesis', giris: 'Identifique a qué vaso llega la aguja en un corte del cordón próximo a su inserción en la placenta. [[K8 C2 s. 485]]',
    gorunumler: [{ ad: 'Corte del cordón', resim: '../img/klinik/40a-kord.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 734, y: 218, ad: 'Vena umbilical', metin: 'Esta luz es el objetivo para la toma de sangre y la transfusión de hematíes. [[K8 C2 s. 485]]' },
        { x: 632, y: 283, ad: 'Punta de aguja', metin: 'Durante la infusión, el Doppler ayuda a comprobar que la punta permanece dentro del vaso. [[K8 C2 s. 485]]' },
        { x: 516, y: 479, ad: 'Arteria umbilical', metin: 'La punción arterial puede causar sangrado prolongado y bradicardia fetal por espasmo. [[K8 C2 s. 485]]' },
        { x: 798, y: 470, ad: 'Segunda arteria umbilical', metin: 'En el corte del cordón, las dos arterias se sitúan junto a la misma vena. [[K8 C2 s. 485]]' }
      ] }]
  });

  VIZ.kl40a_figsit = (el) => SEKIL.sahne(el, {
    ...sahne, baslik: 'Del ápex al anillo aórtico', secenek: secim('Balón', ['Desinflado', 'Dilatación con balón']),
    ciz(S, t, p) {
      const acik = p.durum === '1';
      const genislik = acik ? 3 + 6 * (1 - Math.cos(t * 2)) / 2 : 2.8;
      const kapak = acik ? genislik : 2;
      let s = yol(S, 'M92 213 C66 175 71 116 114 85 Q143 64 167 84 L206 59 L238 23 Q255 8 274 24 L286 39 Q267 35 257 52 L228 88 C227 157 189 201 99 224 Z', 'clin-soft', 'clin');
      s += yol(S, 'M103 200 C100 151 114 103 149 102 Q173 111 192 89 L231 56 L246 69 L212 108 C202 146 163 172 103 200Z', 'paper', 'clin');
      s += yol(S, `M208 72 Q214 74 ${219-kapak} ${79-kapak} M235 92 Q228 83 ${222+kapak} ${81+kapak}`, 'none', 'clin', 5);
      s += yol(S, 'M52 240 L179 121', 'none', 'muted', 6) + yol(S, 'M52 240 L179 121', 'none', 'paper', 2);
      s += yol(S, 'M76 217 L238 63 Q256 37 268 39', 'none', 'ink');
      s += `<ellipse cx="221" cy="80" rx="27" ry="${genislik}" transform="rotate(-44 221 80)" stroke="${S.renk('accent')}" fill="${S.renk('accent-soft')}"/>`;
      s += etiket(S, 74, 55, 'VI') + S.cizgi([ [81,62],[125,111] ], {renk:'muted',w:1});
      s += etiket(S, 293, 134, 'Balón') + S.cizgi([ [290,119],[242,84] ], {renk:'muted',w:1});
      s += etiket(S, 242, 206, 'Ápex') + S.cizgi([ [213,201],[106,207] ], {renk:'muted',w:1});
      return ortala(S,s);
    },
    metin: p => p.durum === '0' ? 'La guía atraviesa la válvula estenótica. El eje de la cánula, que se prolonga hasta el tracto de salida desde el ápex, dirige el balón hacia el anillo. [[K8 C2 s. 486]]' : 'El balón inflado en el anillo ensancha la apertura valvular. Durante el procedimiento el balón se infla y se desinfla varias veces. [[K8 C2 s. 486]]'
  });

  VIZ.kl40a_luto = (el) => SEKIL.cizim(el, {
    baslik: 'Electrodo de radiofrecuencia para la TRAP', giris: 'Siga el eje largo del dispositivo y localice la parte que aplica la ablación. [[K8 C2 s. 488]]',
    gorunumler: [{ad:'Electrodo',resim:'../img/klinik/40a-rfa.webp',en:1024,boy:683,noktalar:[
      {x:953,y:98,ad:'Electrodo con puntas abiertas',metin:'En el gemelo acardio se actúa sobre el tejido de la base del cordón. En la zona donde se aplica la energía puede aumentar la ecogenicidad en la ecografía. [[K8 C2 s. 488]]'},
      {x:517,y:350,ad:'Cuerpo del electrodo percutáneo',metin:'El electrodo se avanza bajo guía ecográfica. El criterio de éxito es que cese el flujo hacia el gemelo acardio. [[K8 C2 s. 488]]'}
    ]}]
  });

  VIZ.kl40a_ttts = (el) => SEKIL.sahne(el, {
    ...sahne, baslik:'Retorno venoso del cotiledón', secenek: secim('Conexión vascular',['Emparejado','AV entre gemelos','Tras el láser']),
    ciz(S,t,p) {
      const normal = p.durum === '0', kapali = p.durum === '2';
      let s = yol(S,'M12 115 Q76 82 159 96 T348 106 Q350 172 318 179 Q300 188 277 178 Q233 211 193 184 Q151 210 114 184 Q42 206 12 154Z','clin-soft','clin');
      const giris = [ [52,63],[66,89],[110,107],[142,126],[154,153] ];
      const cikis = normal ? [ [198,152],[177,119],[133,96],[88,79],[79,61] ] : [ [198,152],[216,121],[251,103],[290,90],[307,61] ];
      for (const [hat,renk] of [ [giris,'basic'],[cikis,'clin'] ]) {
        s += S.cizgi(hat,{renk,w:10}) + S.cizgi(hat,{renk:renk+'-soft',w:6});
        if (!kapali) s += S.akis(hat,t,{renk,n:3,r:2.7});
      }
      for(let i=0;i<4;i++) s += yol(S,`M154 153 Q${157+i*6} ${119+i*15} 177 ${145+i*6} T198 152`,'none','accent',2);
      if(kapali) s += yol(S,'M108 96l-8 19 M118 101l-8 19','none','warn',4);
      s += etiket(S,65,43,'Gemelo A') + etiket(S,299,43,'Gemelo B') + etiket(S,180,224,'Cotiledón placentario');
      return ortala(S,s);
    },
    metin:p=>['La entrada arterial y el retorno venoso pertenecen al mismo gemelo. La sangre vuelve tras el intercambio de gases y nutrientes en el cotiledón. [[K8 C2 s. 489]]','La sangre de la arteria del donante pasa por el cotiledón a la vena del receptor. Si este flujo unidireccional no se compensa lo suficiente, puede aparecer el STFF. [[K8 C2 s. 489]]','El láser cierra el vaso común y se detiene el paso de sangre entre los gemelos por esa vía. En el tratamiento selectivo se intenta preservar la circulación de los cotiledones normales. [[K8 C2 s. 490]]'][p.durum]
  });

  VIZ.kl40a_feto = (el) => SEKIL.sahne(el, {
    ...sahne, baslik:'Salida del líquido pulmonar fetal',secenek:secim('Tráquea',['Abierta','Balón colocado','Balón retirado']),
    ciz(S,t,p) {
      const kapali = p.durum === '1', genis = p.durum !== '0';
      let s = '';
      for(const taraf of [1,-1]) {
        s += `<g transform="translate(180 0) scale(${taraf * (genis ? 1.06 : 0.83)} 1)">`;
        s += yol(S,'M-20 93 C-36 67 -76 99 -91 136 Q-111 182 -105 200 Q-87 210 -59 193 Q-29 182 -17 165 Q-10 147 -18 128Z','basic-soft','basic');
        for(const d of ['M0 100Q-18 119 -53 143L-73 173','M-38 135Q-67 134 -77 148','M-54 143L-48 168','M-25 125Q-35 112 -47 107']) s += yol(S,d,'none','basic',4);
        s += '</g>';
      }
      s += yol(S,'M172 26L172 93L145 120L153 129L180 104L207 129L215 120L188 93L188 26','paper','basic');
      for(let y=30;y<92;y+=9) s += yol(S,`M173 ${y} Q180 ${y+2} 187 ${y}`,'none','line',2);
      for(const x of [150,210]) s += S.akis([ [x,124],[180,98],[180,kapali?75:22] ],t,{renk:'basic',n:4,r:2.5});
      if(kapali) s += `<ellipse cx="180" cy="64" rx="8.5" ry="15" fill="${S.renk('warn-soft')}" stroke="${S.renk('warn')}" stroke-width="2"/>`;
      s += etiket(S,272,63,kapali?'Balón':'Salida de líquido')+S.cizgi([ [232,67],[191,64] ],{renk:'muted',w:1});
      return ortala(S,s);
    },metin:p=>['El líquido secretado por los pulmones fetales pasa por la tráquea a la cavidad amniótica. [[K8 C2 s. 492]]','Cuando el balón cierra la salida, el líquido queda retenido en el pulmón. El aumento de la presión hidrostática favorece la expansión del pulmón hipoplásico. [[K8 C2 s. 492]]','Retirar el balón antes del parto reabre la salida del líquido. La función de los neumocitos de tipo II y la producción de surfactante pueden mejorar. [[K8 C2 s. 492–493]]'][p.durum]
  });

  VIZ.kl40a_mmc = (el) => SEKIL.sahne(el, {
    ...sahne,baslik:'Cobertura del tejido neural expuesto',secenek:secim('Defecto',['Abierta','Cubierto']),
    ciz(S,t,p) {
      const ortulu = p.durum === '1';
      let s = yol(S,'M12 82 Q65 69 113 79L140 95 Q180 117 221 94L246 77Q300 68 348 81 L348 194Q180 230 12 194Z','clin-soft','clin');
      s += yol(S,'M118 160Q115 130 99 117L104 105Q134 111 143 140Q179 160 217 139Q226 112 255 103L261 115Q239 129 238 161Q219 187 180 187Q138 187 118 160Z','warn-soft','warn',3);
      s += yol(S,'M136 101 Q148 87 165 98 Q179 106 194 97 Q211 87 224 101Q213 120 180 120Q149 120 136 101Z','accent-soft','accent',3);
      if(ortulu) s += yol(S,'M112 80Q145 67 181 74T248 77L245 86Q213 90 179 84T113 88Z','clin-soft','clin',3);
      for(const x of [152,180,208]) s += S.akis([ [x,38],[x-4,53],[x,ortulu?66:91] ],t,{renk:'basic',n:2});
      s += etiket(S,180,26,'Líquido amniótico')+etiket(S,180,235,'Corte vertebral');
      s += S.t(14,54,ortulu?'Capa':'Tejido neural',{c:'k'}) + S.cizgi([ [79,51],[ortulu?135:150,ortulu?76:102] ],{renk:'muted',w:1});
      return ortala(S,s);
    },metin:p=>p.durum==='0'?'El defecto de las estructuras óseas posteriores y de los tejidos de recubrimiento deja expuestas las meninges y la médula espinal. El contacto con el líquido y el traumatismo mecánico son posibles causas de daño secundario. [[K8 C2 s. 493]]':'El cierre prenatal separa el tejido neural del medio amniótico. El objetivo es limitar el daño progresivo que se suma al defecto del desarrollo. [[K8 C2 s. 493–494]]'
  });
})();
