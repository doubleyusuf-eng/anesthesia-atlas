/* Antifibrinolitikler · K3 s. 385–386. Molekül yüzeyleri şematiktir. */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const etiket = (S, x, y, ad) => S.t(x, y, ad, { a: 'middle', c: 'b' });

  // Bir lif demetinin iki yarısı. Plazmin temasından sonra kesik uçlar ayrılır.
  function lif(S, x, y, en, aralik) {
    const iplikler = [];
    for (const yon of [-1, 1]) {
      const son = en / 2 - 10;
      // Demetin yan dalları ana liften ayrılıp komşu liflere uzanır.
      let yarim = `<g fill="none" stroke="${S.renk('accent')}" stroke-linecap="round">
        <path d="M${son * .30} 6 Q${son * .50} 4 ${son * .66} -9 T${son} -17 M${son * .70} -11 Q${son * .82} -9 ${son * .92} -3" stroke-width="2.5"/>
        <path d="M${son * .23} 7 Q${son * .41} 20 ${son * .54} 19 T${son} 24 M${son * .63} 19 Q${son * .76} 15 ${son * .84} 8" stroke-width="2.3"/>
      </g>`;
      for (let i = 0; i < 5; i++) {
        const d = 'M0 ' + (i * 2.6) + ' Q28 ' + (16 - i * 3)
          + ' ' + son * 0.48 + ' ' + (i * 2 - 2)
          + ' T' + son + ' ' + (12 - i * 2.7);
        yarim += '<path d="' + d + '" stroke="' + S.renk(i % 2 ? 'accent-soft' : 'accent') + '" stroke-width="3.6"/>';
      }
      iplikler.push('<g transform="translate(' + (yon * aralik) + ' 0) scale(' + yon + ' 1)">' + yarim + '</g>');
    }
    return '<g transform="translate(' + x + ' ' + y + ')" fill="none" stroke-linecap="round">' + iplikler.join('') + '</g>';
  }

  // İki lob arasındaki oluk life bakar.
  function plazmin(S, x, y, oran) {
    return `<g transform="translate(${x} ${y}) scale(${oran})" stroke-linejoin="round">
      <path d="M-9 21 C-12 33 -23 39 -38 31 C-57 35 -66 19 -59 5 C-68 -10 -59 -28 -45 -29 C-39 -45 -18 -47 -7 -37 C3 -51 25 -48 32 -35 C50 -40 62 -27 59 -14 C73 -2 62 15 49 18 C45 32 29 39 17 29 L9 16 Q-1 6 -9 21Z" fill="${S.renk('basic-soft')}" stroke="${S.renk('basic')}" stroke-width="2.6"/>
      <path d="M-49 12 Q-57 -2 -43 -11 T-25 -26 M-34 21 Q-26 20 -23 9 T-8 -6 M10 -31 Q23 -34 30 -21 T47 -12 M15 9 Q24 0 36 2" fill="none" stroke="${S.renk('basic')}" stroke-opacity=".58" stroke-width="2.8" stroke-linecap="round"/>
    </g>`;
  }

  function kringle(S, x, y, bagli, ilerleme) {
    let halkalar = '';
    for (let i = 0; i < 5; i++) {
      const otele = bagli ? -25 * (1 - ilerleme) : 0;
      halkalar += `<g transform="translate(${(i - 2) * 29} ${Math.abs(2 - i) * -3})">
        <path d="M-16 2 C-21 -13 -3 -28 8 -18 C21 -7 7 13 -3 11 C-13 9 -8 -6 1 -4 Q11 -1 16 4" fill="none" stroke="${S.renk('basic')}" stroke-width="4" stroke-linecap="round"/>
        ${bagli ? `<path transform="translate(0 ${otele})" d="M-6 -8 l3 -5 h6 l3 5 -3 5 h-6Z" fill="${S.renk('clin-soft')}" stroke="${S.renk('clin')}" stroke-width="2.4"/>` : ''}
      </g>`;
    }
    return `<g transform="translate(${x} ${y})">${halkalar}</g>`;
  }

  VIZ.a24d_txa = el => SEKIL.sahne(el, {
    baslik: 'Los dos puntos de acción del ácido tranexámico sobre la fibrinólisis',
    vb: [640, 258], vbDar: [360, 370], hareket: true, sure: 5, dongu: false,
    secenek: { id: 'durum', ad: 'Ácido tranexámico', liste: [
      { d: 'var', ad: 'Con ATX' }, { d: 'yok', ad: 'Sin fármaco' }, { d: 'yuksek', ad: 'Concentración alta' },
    ] },
    ciz(S, t, p) {
      const etkin = p.durum !== 'yok', yuksek = p.durum === 'yuksek';
      const u = S.clamp(t / 1.4, 0, 1), ayrilma = etkin ? S.clamp((t - 1) / 1.5, 0, 1) : 0;
      const x = S.dar ? 180 : 153, y = S.dar ? 146 : 172;
      const px = S.dar ? 180 : 490, py = S.dar ? 297 : 156;
      const kesik = p.durum === 'yok' ? 12 * S.clamp((t - 1.7) / 2, 0, 1) : 0;
      let c = etiket(S, x, S.dar ? 24 : 39, 'Plasminógeno')
        + S.t(x, S.dar ? 47 : 63, 'Bucles kringle', { a: 'middle', c: 'm' })
        + lif(S, x, y, 210, 0) + kringle(S, x, y - 7 - 38 * ayrilma, etkin, u)
        + etiket(S, x, y + 37, 'Fibrina');
      const a = S.dar ? [57, 151] : [266, 127], b = S.dar ? [57, 237] : [380, 127];
      c += S.ok([a, b], { renk: etkin ? 'clin' : 'basic', kesik: etkin });
      if (etkin) c += S.dar ? S.cizgi([ [48, 231], [66, 231] ], { renk: 'clin', w: 4 })
        : S.cizgi([ [373, 117], [373, 137] ], { renk: 'clin', w: 4 });
      c += etiket(S, px, S.dar ? 218 : 39, 'Plasmina')
        + '<g opacity="' + (etkin && !yuksek ? 0.35 : 1) + '">'
        + plazmin(S, px, py - (etkin ? 8 : 10 * (1 - u)), 0.9) + '</g>'
        + lif(S, px, py + 18, 208, kesik)
        + etiket(S, px, py + 56, etkin ? 'Fibrina intacta' : 'Fibrina degradada');
      if (yuksek) {
        c += S.t(px, S.dar ? 245 : 69, 'Bloqueo no competitivo', { a: 'middle', renk: 'clin' })
          + S.cizgi([ [px + 44, py - 31], [px + 57, py - 45] ], { renk: 'clin', w: 3 })
          + S.cizgi([ [px + 37, py - 37], [px + 51, py - 25] ], { renk: 'clin', w: 3 });
      }
      return c;
    },
    metin(p) {
      if (p.durum === 'yok') return 'El plasminógeno unido a la fibrina se convierte en plasmina. La plasmina degrada la fibrina. [[K3 s. 385]]';
      if (p.durum === 'yuksek') return 'A concentración alta, además de su acción sobre el plasminógeno, el ácido tranexámico bloquea la plasmina de forma no competitiva. [[K3 s. 385]]';
      return 'El ácido tranexámico (ATX) se fija a los cinco sitios de unión a lisina. El plasminógeno se separa de la fibrina. La flecha discontinua indica la inhibición competitiva de su conversión en plasmina. [[K3 s. 385]] El nombre kringle procede de un pastel escandinavo al que se parecen los bucles. [[K3 s. 385]]';
    },
  });

  VIZ.a24d_aprotinin = el => SEKIL.sahne(el, {
    baslik: 'Interacción entre la plasmina y una fibra de fibrina',
    vb: [640, 262], vbDar: [360, 270], hareket: true, sure: 5, dongu: false,
    secenek: { id: 'ilac', ad: 'Aprotinina', liste: [
      { d: 'var', ad: 'Con aprotinina' }, { d: 'yok', ad: 'Sin fármaco' },
    ] },
    ciz(S, t, p) {
      const varMi = p.ilac === 'var', x = S.w / 2;
      const u = S.clamp(t / 2, 0, 1);
      const y = varMi ? 104 : 104 + u * 56;
      const aralik = varMi ? 0 : 18 * S.clamp((t - 2) / 1.5, 0, 1);
      let c = etiket(S, x, 32, 'Plasmina') + plazmin(S, x, y, 1.3);
      if (varMi) {
        const dx = x + 70 * (1 - u), dy = y + 38 + 19 * (1 - u);
        c += `<g transform="translate(${dx} ${dy})">
          <path d="M-24 0 Q-20 -11 -10 -9 Q0 -31 9 -12 Q14 -6 20 -6 Q33 -2 24 11 Q20 23 7 19 Q-2 28 -14 18 Q-31 17 -24 0Z" fill="${S.renk('clin-soft')}" stroke="${S.renk('clin')}" stroke-width="2.6"/>
          <path d="M-17 6 Q-7 -2 0 4 T18 6" fill="none" stroke="${S.renk('clin')}" stroke-width="2"/></g>`
          + S.cizgi([ [x - 72, y + 55], [dx - 28, dy + 10] ], { renk: 'clin', w: 1 })
          + S.t(x - 76, y + 59, 'Aprotinina', { a: 'end', renk: 'clin', c: 'b' });
      }
      return c + lif(S, x, 185, S.dar ? 296 : 470, aralik)
        + etiket(S, x, 238, varMi ? 'Fibra de fibrina intacta' : 'Fibra de fibrina cortada');
    },
    metin: p => p.ilac === 'var'
      ? 'La aprotinina inhibe la plasmina. Este efecto suprime la degradación de la fibrina. [[K3 s. 386]]'
      : 'La acción proteolítica de la plasmina degrada la fibra de fibrina. [[K3 s. 385–386]]',
  });
})();
