(function () {
  'use strict';
  const VIZ = window.VIZ;
  const secim = (ad, liste) => ({ id: 'secili', ad, liste: liste.map(ad => ({ d: ad, ad })) });
  const ortada = { a: 'middle', c: 'b' };

  function kontur(S, d, dolgu, kenar, w = 1.6) {
    return `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(kenar)}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  }
  function oval(S, x, y, rx, ry, dolgu, kenar) {
    return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${S.renk(dolgu)}" stroke="${S.renk(kenar)}"/>`;
  }
  function grup(x, y, icerik, olcek = 1) {
    return `<g transform="translate(${x} ${y}) scale(${olcek})">${icerik}</g>`;
  }

  VIZ.a11b_metabolizma = el => SEKIL.sahne(el, {
    baslik: 'Órganos del metabolismo, vista anterior', vb: [640, 270], vbDar: [360, 270],
    secenek: secim('Fármaco', ['Lidocaína', 'Prilocaína']),
    ciz: (S, t, p) => {
      const cok = p.secili === 'Prilocaína';
      const renk = cok ? 'clin' : 'muted';
      const dolgu = cok ? 'clin-soft' : 'bg';
      const govde = kontur(S, 'M78 8 Q79 24 66 27 L35 36 Q15 41 11 62 L1 131 L20 135 L31 87 Q26 122 35 160 Q43 190 30 230 Q64 246 95 244 Q133 246 162 230 Q148 189 156 158 Q165 120 160 87 L171 135 L190 131 L179 62 Q175 41 155 36 L124 27 Q110 24 112 8', 'bg', 'line');
      const ak = kontur(S, 'M85 38 C73 27 44 62 41 94 Q39 113 46 118 Q61 109 78 111 Q88 108 89 91 Z M105 38 C116 28 145 60 150 96 Q153 112 147 118 Q129 110 115 110 Q104 103 111 94 Q116 86 102 79 Z', dolgu, renk)
        + kontur(S, 'M95 30 V64 M95 60 Q87 75 72 82 L59 97 M72 82 L68 64 M95 60 Q110 74 127 83 L139 99 M127 83 L129 68', 'none', renk, 2);
      const kar = kontur(S, 'M40 125 C46 108 72 109 91 113 Q110 117 130 113 Q136 117 121 128 Q103 134 91 143 Q83 150 72 148 L49 158 Q40 162 39 149 Z', 'clin-soft', 'clin', 2)
        + kontur(S, 'M91 115 Q87 127 90 140 M49 132 Q62 119 81 120', 'none', 'clin');
      const bobrek = kontur(S, 'M69 164 C55 155 47 173 51 188 C55 204 67 205 72 193 Q75 187 68 183 Q63 179 70 174 Q76 169 69 164 Z M121 154 C135 147 144 165 139 181 C134 196 123 197 119 186 Q116 181 122 176 Q128 171 120 167 Q114 159 121 154 Z', dolgu, renk);
      const etiket = (x, y, son, ad, aktif) =>
        S.cizgi([ [x,y], [177,y], [192,son] ], {renk: aktif ? 'clin' : 'line'})
        + S.t(199, son + 5, ad, {c: 'b', renk: aktif ? 'clin' : 'muted'});
      return grup((S.w - 321) / 2, 8, govde + ak + bobrek + kar
        + etiket(137, 75, 61, 'Pulmón', cok) + etiket(113, 126, 130, 'Hígado', true)
        + etiket(136, 176, 197, 'Riñón', cok));
    },
    metin: p => p.secili === 'Lidocaína'
      ? 'La lidocaína sufre desalquilación en el hígado. Algunos de sus metabolitos son antiarrítmicos y otros pueden potenciar las convulsiones asociadas a la lidocaína. [[K3 s. 177]]'
      : 'La prilocaína se metaboliza en el hígado, el riñón y el pulmón. Es la amida de metabolismo más rápido. A dosis altas, la o-toluidina puede desencadenar metahemoglobinemia. [[K3 s. 179]]',
  });

  function deri(S, emla) {
    const doku = kontur(S, 'M8 57 Q49 52 88 56 T162 55 T228 53 V119 Q173 125 111 119 T8 122 Z', 'warn-soft', 'warn')
      + kontur(S, 'M8 57 Q49 52 88 56 T162 55 T228 53 V72 Q216 70 208 77 T187 75 T165 77 T142 75 T119 79 T92 75 T70 78 T48 77 T25 78 T8 76 Z', 'crit-soft', 'crit')
      + kontur(S, 'M19 107 Q60 113 89 102 T145 104 T216 98 M53 110 Q66 102 69 91 M141 104 Q155 96 156 87', 'none', 'crit', 3);
    const krem = kontur(S, 'M41 54 Q48 45 67 44 Q92 35 112 41 Q130 43 150 39 Q174 37 192 53 Q152 59 113 55 Q81 51 41 54 Z', 'clin-soft', 'clin');
    const ortu = emla ? kontur(S, 'M16 54 L31 54 Q49 36 82 35 Q103 32 127 35 T170 34 Q185 36 201 50 L220 50', 'none', 'basic', 3) : '';
    return doku + krem + ortu + S.t(118, 18, emla ? 'Bajo apósito oclusivo' : 'Tetracaína 4% en crema', ortada);
  }

  VIZ.a11b_bekleme = el => SEKIL.sahne(el, {
    baslik: 'Aplicación de la crema y dial de espera', vb: [640, 204], vbDar: [360, 315],
    secenek: secim('Preparado', ['EMLA', 'Tetracaína']),
    ciz: (S, t, p) => {
      const emla = p.secili === 'EMLA';
      const kadran = oval(S, 0, 0, 52, 52, 'paper', 'line')
        + kontur(S, emla ? 'M0 -45 A45 45 0 1 1 -0.1 -45' : 'M0 -45 A45 45 0 0 1 0 45', 'none', 'clin', 7)
        + kontur(S, emla ? 'M0 0 V-34' : 'M0 0 V34', 'none', 'clin', 3)
        + oval(S, 0, 0, 4, 4, 'clin', 'clin')
        + S.t(0, 80, emla ? 'Mín. 60 min' : '30 min', ortada);
      return grup(S.dar ? 51 : 38, S.dar ? 8 : 32, deri(S, emla), S.dar ? 1.09 : 1.22)
        + grup(S.dar ? 180 : 483, S.dar ? 218 : 87, kadran);
    },
    metin: p => p.secili === 'EMLA'
      ? 'Para una anestesia adecuada en piel intacta, EMLA debe permanecer al menos 60 min bajo un apósito. [[K3 s. 177]]'
      : 'La crema de tetracaína proporciona anestesia adecuada a los 30 min y puede retirarse. Su efecto dura 4–6 h. [[K3 s. 180]]',
  });

  function lif(S, y, miyelin, korunur, t) {
    const w = S.w - 64, r = miyelin ? 9 : 4;
    let govde = kontur(S, `M0 ${-r} Q${w/3} ${-r-3} ${w} ${-r} V${r} Q${w/2} ${r-3} 0 ${r} Z`, 'basic-soft', 'basic');
    if (miyelin) {
      const n = S.dar ? 3 : 5, ara = w/n;
      for (let i = 0; i < n; i++) {
        const uzun = ara - 16;
        const kilif = kontur(S, `M0 -18 Q${uzun/2} -24 ${uzun} -18 V18 Q${uzun/2} 24 0 18 Q-10 0 0 -18Z`, 'basic-soft', 'basic')
          + oval(S, uzun, 0, 7, 18, 'paper', 'basic') + oval(S, uzun, 0, 4.6, 13, 'basic-soft', 'basic')
          + oval(S, uzun, 0, 3, 8, 'warn-soft', 'basic')
          + kontur(S, `M9 -17 Q18 -1 10 17 M17 -18 Q26 -2 18 18`, 'none', 'basic', 1);
        govde += grup(i*ara + 5, 0, kilif);
      }
    }
    // Hareketin eriştiği uzaklık yalnızca göreli blok farkını simgeler.
    const son = korunur ? w : w * .49;
    const u = (t * .46 + .25) % 1;
    const iz = [ [0,31], [son,31] ];
    govde += S.ok(iz, {renk: korunur ? 'basic' : 'clin', w:2})
      + oval(S, u * son, 31, 5, 5, korunur ? 'basic' : 'clin', 'paper');
    if (!korunur) govde += kontur(S, `M${son+3} 24 v14`, 'none', 'clin', 3);
    return grup(32, y, govde);
  }
  VIZ.a11b_lif = el => SEKIL.sahne(el, {
    baslik: 'Conducción por tipo de fibra con ropivacaína', vb: [640, 255], vbDar: [360, 255], hareket:true,
    secenek: secim('Fase de infusión', ['Inicio', 'Infusión continua']),
    ciz: (S,t,p) => {
      const erken = p.secili === 'Inicio';
      return S.t(28, 24, 'Aβ · fibra mielínica grande', {c:'b'}) + lif(S, 62, true, erken, t)
        + S.t(32, 118, erken ? 'Conducción más conservada' : 'Bloqueo similar al de C', {c:'k'})
        + S.t(28, 163, 'C · fibra amielínica pequeña', {c:'b'}) + lif(S, 183, false, false, t)
        + S.t(32, 240, erken ? 'Bloqueo más marcado' : 'Bloqueo similar al de Aβ', {c:'k'});
    },
    metin: p => p.secili === 'Inicio'
      ? 'La baja liposolubilidad de la ropivacaína puede reducir al principio su paso a las fibras mielínicas grandes. [[K3 s. 179]]'
      : 'Al continuar la infusión, también se bloquean las fibras mielínicas grandes. Los grados de bloqueo de ambos grupos de fibras se aproximan. [[K3 s. 179]]',
  });

  VIZ.a11b_kokain = el => SEKIL.sahne(el, {
    baslik:'Vasoconstricción local en un vaso mucoso', vb:[640, 224], vbDar:[360, 224], hareket:true,
    secenek: secim('Vaso', ['Cocaína tópica', 'Antes de aplicar']),
    ciz: (S,t,p) => {
      const daralir = p.secili === 'Cocaína tópica';
      const w = S.w - 52, orta = w/2, y = 109;
      // Damar duvarının her iki kenarı aynı düz kas kasılmasına eşlik eder.
      const yaricap = x => 35 - (daralir ? 21 : 0) * Math.exp(-Math.pow((x-orta)/(w*.25),2));
      const bant = (ic, dis) => {
        const kenar = [];
        for (let i=0; i<=40; i++) { const x=w*i/40; kenar.push([x,ic(yaricap(x))]); }
        for (let i=40; i>=0; i--) { const x=w*i/40; kenar.push([x,dis(yaricap(x))]); }
        return S.d(kenar) + 'Z';
      };
      let damar = kontur(S,bant(r=>-r,r=>r),'crit-soft','crit');
      for (const yon of [-1,1]) {
        damar += kontur(S,bant(r=>yon*r,r=>yon*(r+15)),'warn-soft','warn');
        for (let x=8; x<w-9; x+=21) {
          const h=yon*(yaricap(x)+7);
          damar += kontur(S,`M${x} ${h+3} q5 -8 13 -5 q-4 6 -13 5Z`,'warn','none');
        }
      }
      for (let i=0; i<6; i++) {
        const x=((t*.09+i/6+.04)%1)*(w-20)+10;
        const h=Math.sin(i*2.5)*(yaricap(x)-9);
        damar += grup(x,h,oval(S,0,0,9,4.5,'crit-soft','crit') + oval(S,0,0,3.5,1.4,'crit','none'));
      }
      return S.t(S.w/2,24,'Vaso mucoso · corte longitudinal',ortada)
        + grup(26,y,damar)
        + S.cizgi([ [S.w/2,y+yaricap(orta)], [S.w/2,181] ],{renk:'muted'})
        + S.t(S.w/2,208,daralir ? 'Se reduce la luz' : 'Luz inicial',ortada);
    },
    metin: p => p.secili === 'Cocaína tópica'
      ? 'La cocaína produce vasoconstricción y anestesia tópica en la zona de aplicación. [[K3 s. 180]]'
      : 'Se muestra el mismo vaso antes de la aplicación para comparar el efecto vasoconstrictor local de la cocaína. [[K3 s. 180]]',
  });
})();
