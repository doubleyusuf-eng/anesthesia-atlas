(function () {
  'use strict';
  const VIZ = window.VIZ;
  const sec = (ad, adlar) => ({ id: 'durum', ad, liste: adlar.map(ad => ({ d: ad, ad })) });
  const orta = { a: 'middle', c: 'b' };
  const secEnzim = sec('Actividad de P450', ['Inducción', 'Inhibición']);

  function yol(S, d, dolgu, kenar, w = 2) {
    return `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(kenar)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  function konum(x, y, icerik) {
    return `<g transform="translate(${x} ${y})">${icerik}</g>`;
  }
  function tekrar(n, ciz) {
    return Array.from({ length: n }, (_, i) => ciz(i)).join('');
  }

  VIZ.a04_tur = el => SEKIL.sahne(el, {
    baslik: 'Encuentro de dos soluciones en un equipo común', vb: [600, 258], vbDar: [360, 258], hareket: true,
    secenek: sec('Por el equipo', ['Juntos', 'Solo bicarbonato']),
    metin: p => p.durum === 'Juntos'
      ? 'Cuando el bicarbonato y el calcio coinciden en la línea común, precipita carbonato de calcio. [[K3 s. 40]]'
      : 'Antes de añadir el calcio, por la línea avanza solo la solución de bicarbonato. [[K3 s. 40]]',
    ciz(S, t, p) {
      const x = S.w / 2, karisim = p.durum === 'Juntos';
      const d = 'M-117 47 L-117 63 Q-117 76 -99 84 L-19 119 Q-10 124 -10 137 V221 H10 V137 Q10 124 19 119 L99 84 Q117 76 117 63 V47 H98 V60 Q98 66 87 71 L9 105 Q0 110 -9 105 L-87 71 Q-98 66 -98 60 V47 Z';
      const giris = (isaret, renk) => S.akis([ [isaret*108,49], [isaret*108,67], [isaret*93,77], [0,117] ], t, {renk, n:5, r:3, hiz:0.24});
      return konum(x, 0, yol(S, d, 'basic-soft', 'basic') + giris(-1,'basic') + (karisim ? giris(1,'clin') : '')
        + tekrar(7, i => {
          const u = (t * 0.15 + i / 7) % 1, dx = Math.sin(i * 4 + u) * 4;
          return karisim ? konum(dx, 125 + u * 91, yol(S,'M-3 -3 L1 -5 L4 -1 L2 4 L-3 2Z','warn-soft','warn',1.4))
            : S.daire(dx,125 + u*91,2.7,{renk:'basic',dolgu:'basic'});
        })
        + S.t(-108,32,'Bicarbonato',orta) + S.t(108,32,'Calcio',{...orta,renk:karisim?'clin':'muted'})
        + S.cizgi([ [12,170],[32,157],[42,157] ],{renk:'muted'})
        + S.t(48,159,karisim ? ['Calcio','carbonato'] : ['Bicarbonato','solución'],{c:'b'})
        + S.t(0,247,'Línea común',orta));
    },
  });

  // Fırçamsı kenar iki yanda uzanır, ortada taşıyıcı için bir zar kesiti kalır.
  function epitel(S, x) {
    function firca(bas, son) {
      let d = '';
      for (let i = bas; i + 14 <= son; i += 14) {
        d += ' q3 0 3 -5 v-16 q0 -9 4 -9 t4 9 v16 q0 5 3 5';
      }
      return d + ' H' + son;
    }
    const kenar = 'M6 151' + firca(6,x-31) + ' H' + (x+31) + firca(x+31,S.w-6);
    return yol(S, kenar + ' V254 H6 Z','basic-soft','basic');
  }
  VIZ.a04_pgp = el => SEKIL.sahne(el, {
    baslik: 'Transporte del fármaco desde la membrana del enterocito hacia la luz intestinal', vb:[600,270], vbDar:[360,270], hareket:true,
    secenek: sec('Actividad de PGP',['Inducción','Inhibición']),
    metin: p => p.durum === 'Inducción'
      ? 'La rifampicina o la fenitoína pueden aumentar el eflujo. La biodisponibilidad oral del fármaco sensible puede disminuir. [[K3 s. 41]]'
      : 'La amiodarona o el verapamilo pueden reducir el eflujo. La biodisponibilidad oral del fármaco sensible puede aumentar. [[K3 s. 41]]',
    ciz(S,t,p) {
      const x = S.w / 2, ind = p.durum === 'Inducción';
      const lob = yol(S,'M-6 137 Q-17 111 -29 122 C-40 130 -26 148 -32 161 C-44 189 -17 202 -10 179 Q-5 169 -11 161 Q-16 149 -6 137Z','clin-soft','clin',3);
      const akis = [ [x-40,221], [x-9,197], [x,171], [x,138], [x+6,104], [x+28,78], [x+58,62] ];
      return epitel(S,x) + konum(x,0,lob + '<g transform="scale(-1 1)">'+lob+'</g>')
        + S.ok(akis,{renk:'muted',kesik:true,w:1.4}) + S.akis(akis,t,{renk:'accent',n:ind?8:2,hiz:ind?0.21:0.08})
        + S.t(16,35,'Luz intestinal',{c:'b'}) + S.t(16,242,'Enterocito',{c:'b'})
        + S.t(x+49,189,'PGP',{c:'b',renk:'clin'}) + S.t(x+60,54,'Fármaco',{renk:'accent'});
    },
  });

  function enzim(S) {
    return yol(S,'M-29 -8 C-47 -30 -30 -48 -12 -39 C5 -53 37 -37 35 -17 L26 -9 Q19 -4 13 -13 Q4 -25 -4 -11 Q-13 6 4 11 Q16 14 26 6 C46 14 33 40 11 37 C-6 49 -31 35 -28 21 Q-43 10 -29 -8Z','basic-soft','basic',2.6)
      + yol(S,'M-24 -21 Q-19 -33 -9 -28 M-21 20 Q-14 31 -3 27','none','basic',1.4);
  }
  function molekul(S,x,y,aktif) {
    return konum(x,y,aktif
      ? yol(S,'M-6 -3 L-2 -7 L4 -5 L6 1 L2 6 L-5 4Z','clin','clin')
      : yol(S,'M-6 -2 Q-7 -6 -3 -5 L5 -2 Q9 2 4 5 L-3 3Z','paper','muted'));
  }
  VIZ.a04_enzim = el => SEKIL.sahne(el, {
    baslik:'Efecto de la actividad de P450 sobre un fármaco activo y un profármaco', vb:[600,310],vbDar:[360,310],hareket:true,
    secenek:secEnzim,
    metin:p => p.durum === 'Inducción'
      ? 'La conversión se acelera. El fármaco activo se inactiva con más rapidez, mientras que el profármaco forma más metabolito activo. [[K3 s. 42]]'
      : 'La conversión se enlentece. El nivel del fármaco activo puede aumentar, mientras que el profármaco forma menos metabolito activo. [[K3 s. 42]]',
    ciz(S,t,p) {
      const x=S.w/2, ind=p.durum==='Inducción';
      function sira(y, aktif) {
        const sol=24, sag=S.w-24;
        const iz=[ [sol,y-12], [x-22,y-12], [x,y+12], [x+22,y-12], [sag,y-12] ];
        return S.t(sol,y-41,aktif?'Fármaco activo':'Profármaco',{c:'b'}) + S.t(sag,y-41,aktif?'Producto inactivo':'Metabolito activo',{a:'end',c:'b'})
          + S.ok(iz,{renk:'line'}) + konum(x,y+17,'<g transform="rotate(-90) scale(.78)">'+enzim(S)+'</g>')
          + tekrar(ind?7:3,i=>{
            const u=(t*(ind?0.16:0.06)+i/(ind?7:3))%1;
            const [px,py]=S.boyunca(iz,u);
            return molekul(S,px,py,px<x?aktif:!aktif);
          });
      }
      return S.t(x,23,'P450',orta) + sira(94,true) + S.cizgi([ [20,158],[S.w-20,158] ],{renk:'line',w:1})
        + sira(232,false);
    },
  });

  VIZ.a04_kavsak = el => SEKIL.sahne(el, {
    baslik:'Competencia entre la acetilcolina y un relajante muscular en la placa motora',vb:[600,328],vbDar:[360,328],hareket:true,
    secenek:sec('Bloqueo no despolarizante',['Con neostigmina','Sin neostigmina']),
    metin:p => p.durum==='Con neostigmina'
      ? 'La neostigmina inhibe la acetilcolinesterasa. Al aumentar su concentración en la hendidura sináptica, la acetilcolina compite por el receptor nicotínico y puede desplazar al relajante. [[K3 s. 43]]'
      : 'Cuando la acetilcolinesterasa está activa, la acetilcolina del espacio sináptico se degrada. El relajante no despolarizante puede ocupar el receptor nicotínico. [[K3 s. 43]]',
    ciz(S,t,p) {
      const x=S.w/2, inhibe=p.durum==='Con neostigmina', rx=x+46;
      const asetik=(a,b)=>S.daire(a,b,4.5,{renk:'accent',dolgu:'accent'});
      const vezikul=(a,b)=>S.daire(a,b,11,{renk:'basic',dolgu:'paper'})+asetik(a-3,b-2)+asetik(a+3,b+3);
      const terminal=yol(S,'M-63 4 C-65 30 -93 31 -98 55 C-110 92 -54 92 -24 91 Q-7 91 0 82 Q7 91 24 91 C53 92 109 90 99 60 C93 31 64 29 64 4','basic-soft','basic');
      let plaka='M6 221';
      for(let i=12;i<S.w-30;i+=42) plaka+=' H'+i+' q5 0 5 9 v17 q0 11 5 11 t5 -11 v-17 q0 -9 6 -9';
      const gevsetici=yol(S,'M-10 -4 L-5 -9 L1 -5 L7 -8 L12 -2 L7 5 L0 2 L-6 6Z','clin','clin');
      const ex=x-64;
      return konum(x,0,terminal+vezikul(-46,57)+vezikul(23,63)+vezikul(60,54)+S.t(0,27,'Terminal nervioso',orta))
        + yol(S,plaka+' H'+(S.w-6)+' V285 H6Z','basic-soft','basic')
        + konum(rx,222,yol(S,'M-17 7 L-20 -16 Q-18 -29 -10 -23 L-4 -14 Q0 -8 4 -14 L10 -23 Q18 -29 20 -16 L17 7 Q11 18 4 7 L0 0 L-4 7 Q-11 18 -17 7Z','clin-soft','clin'))
        + konum(ex,156,'<g transform="scale(0.49)">'+enzim(S)+'</g>')
        + (inhibe?konum(ex+6,154,yol(S,'M-7 -4 L2 -10 L9 -4 L4 4 L-2 6Z','warn','warn')):'')
        + S.akis([ [x,89],[x-8,113],[ex+10,152] ],t,{renk:'accent',n:inhibe?2:6,hiz:0.22})
        + (inhibe? S.akis([ [x+4,94],[x+22,143],[rx,205] ],t,{renk:'accent',n:6,hiz:0.22})+asetik(rx,208):'')
        + konum(rx+(inhibe?30:0),inhibe?174+3*Math.sin(t):207,gevsetici)
        + S.t(ex,185,inhibe?['AChE','inhibida']:['AChE','activa'],{...orta,lh:16}) + S.t(rx,280,'Receptor nicotínico',orta)
        + asetik(17,310)+S.t(30,315,'Acetilcolina')+konum(x+6,310,gevsetici)+S.t(x+22,315,'Relajante muscular');
    },
  });

  const izobol = {
    '½': { b: 0.5, ad: 'Aditividad', renk: 'basic', metin: 'A y B juntos logran el efecto deseado con la mitad de la concentración eficaz de cada uno; el punto marcado está sobre la recta de aditividad. [[K3 s. 44]]' },
    '¼': { b: 0.25, ad: 'Sinergia', renk: 'ok', metin: 'Con A fijo, basta la cuarta parte de B; el punto queda por debajo de la recta de aditividad. [[K3 s. 44]]' },
    '¾': { b: 0.75, ad: 'Antagonismo', renk: 'warn', metin: 'Con A fijo, hacen falta tres cuartas partes de B; el punto queda por encima de la recta de aditividad. [[K3 s. 44]]' },
  };
  VIZ.a04_izobol = el => SEKIL.sahne(el, {
    baslik: 'Curva de igual efecto que muestra cuánto B se necesita si A se mantiene a la mitad de su concentración eficaz', vb: [620, 302], vbDar: [360, 302],
    secenek: sec('Fracción de B necesaria para el efecto objetivo', Object.keys(izobol)),
    metin: p => izobol[p.durum].metin,
    ciz(S, t, p) {
      const { b, ad, renk } = izobol[p.durum];
      const X = a => 49 + a * (S.w - 84);
      const Y = b => 242 - 170 * b;
      // Ara çizgi şematiktir. İki uç ve A = ½ noktasında kitaptaki değerlerden geçer.
      const noktalar = Array.from({ length: 49 }, (_, i) => {
        const a = i / 48;
        return [X(a), Y(1 - a + (b - 0.5) * 4 * a * (1 - a))];
      });
      return S.t(X(0), 26, 'Frac. de B', { c: 'b' }) + S.t(X(1), 26, ad, { a: 'end', c: 'b', renk })
        + S.ok([ [X(0),Y(0)],[X(0),48]], { renk: 'muted' })
        + S.ok([ [X(0),Y(0)],[X(1)+17,Y(0)]], { renk: 'muted' })
        + S.cizgi([ [X(0),Y(1)],[X(1),Y(0)]], { renk: 'muted', kesik: true })
        + S.cizgi([ [X(0),Y(b)],[X(0.5),Y(b)],[X(0.5),Y(0)]], { renk, kesik: true })
        + S.cizgi(noktalar, { renk, w: 3 }) + S.daire(X(0.5),Y(b),6,{ renk, dolgu: renk })
        + S.t(X(0)-10,Y(1)+5,'1',{a:'end'}) + S.t(X(0)-10,Y(b)+5,p.durum,{a:'end',c:'b'})
        + S.t(X(0.5),Y(0)+23,'½',orta) + S.t(X(1),Y(0)+23,'1',orta)
        + S.t(X(1),292,'Frac. de A',{a:'end',c:'b'});
    },
  });
})();
