/* Kortikosteroidler · K3 s. 401–405 */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const merkez = { a: 'middle', c: 'b' };
  const durum = (ad, ilk, ikinci) => ({
    id: 'durum', ad, liste: [{ d: 'ilk', ad: ilk }, { d: 'ikinci', ad: ikinci }],
  });
  function yol(S, d, dolgu, kenar, kalinlik = 2) {
    return `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(kenar)}" stroke-width="${kalinlik}" stroke-linejoin="round" stroke-linecap="round"/>`;
  }
  function yer(x, y, icerik, olcek = 1) {
    return `<g transform="translate(${x} ${y}) scale(${olcek})">${icerik}</g>`;
  }
  function akim(S, noktalar, t, renk, n) {
    return S.ok(noktalar, { renk }) + S.akis(noktalar, t, { renk, n, hiz: 0.22 });
  }

  VIZ.a26a_metab = el => SEKIL.sahne(el, {
    baslik: 'Movimiento de la glucosa entre hígado, sangre y músculo',
    vb: [640, 263], vbDar: [360, 263], hareket: true,
    secenek: durum('Estado metabólico', 'Efecto glucocorticoide', 'Basal'),
    metin: p => p.durum === 'ilk'
      ? 'El hígado libera más glucosa a la sangre mientras disminuye la captación de glucosa por el músculo. Ambos efectos elevan la glucemia. [[K3 s. 401]]'
      : 'Vista de comparación sin efecto glucocorticoide: la liberación hepática y la captación periférica se indican con flechas, sin énfasis. El libro describe estos dos procesos solo como efecto glucocorticoide. [[K3 s. 401]]',
    ciz(S, t, p) {
      const etkin = p.durum === 'ilk', w = S.w, sol = w * 0.25, sag = w * 0.75;
      const karaciger = yol(S, 'M-65 -6 Q-62 -40 -24 -42 Q4 -43 29 -34 Q48 -29 69 -31 Q59 -10 40 -3 Q22 0 8 13 Q-16 37 -51 41 Q-67 28 -65 -6Z', 'clin-soft', 'clin')
        + yol(S, 'M7 -37 Q-1 -18 4 -5 Q9 1 4 13 M-48 32 Q-26 28 -9 13', 'none', 'clin', 1.5);
      let kas = yol(S, 'M-66 24 Q-52 15 -39 -4 Q-15 -35 19 -28 Q33 -25 61 -37 L69 -29 Q48 -15 38 2 Q18 29 -17 25 Q-40 22 -60 32Z', 'crit-soft', 'crit');
      for (let i = 0; i < 5; i++) {
        kas += yol(S, `M${-52+i*3} ${19+i*1.3} Q-20 ${-14+i*7} 0 ${-18+i*7} T${50+i} ${-26+i*1.5}`, 'none', 'crit', 1.2);
      }
      const kan = yol(S, `M10 175 Q${w/2} 165 ${w-10} 175 V224 Q${w/2} 214 10 224Z`, 'basic-soft', 'basic')
        + yol(S, `M12 181 Q${w/2} 171 ${w-12} 181 M12 218 Q${w/2} 208 ${w-12} 218`, 'none', 'basic', 1);
      return S.t(sol, 25, 'Hígado', merkez) + S.t(sag, 25, 'Músc. esquel.', merkez)
        + yer(sol, 82, karaciger) + yer(sag, 82, kas) + kan
        + akim(S, [ [sol, 125], [sol, 193] ], t, 'clin', etkin ? 6 : 3)
        + akim(S, [ [sag, 193], [sag, 121] ], t, 'accent', etkin ? 1 : 3)
        + S.t(sol - 10, 151, etkin ? 'Lib. ↑' : 'Lib.', { a: 'end' })
        + S.t(sag + 10, 151, etkin ? 'Capt. ↓' : 'Capt.')
        + S.akis([ [17, 199], [w-17, 199] ], t, { renk: 'clin', n: etkin ? 14 : 6, hiz: 0.07 })
        + S.t(w/2, 249, etkin ? 'Glucemia ↑' : 'Glucemia', merkez);
    },
  });

  VIZ.a26a_anti = el => SEKIL.sahne(el, {
    baslik: 'Actividad de la fosfolipasa A₂ y efecto inhibidor de la lipocortina',
    vb: [640, 285], vbDar: [360, 285], hareket: true,
    secenek: durum('Actividad enzimática', 'Fosfolipasa A₂ activa', 'Efecto de la lipocortina'),
    metin: p => p.durum === 'ilk'
      ? 'La fosfolipasa A₂ libera ácido araquidónico de los fosfolípidos de membrana. Este ácido graso es precursor de mediadores inflamatorios. [[K3 s. 401]]'
      : 'La lipocortina, estimulada por los glucocorticoides, inhibe la fosfolipasa A₂. Se suprime la producción de prostaglandinas, leucotrienos y factor activador de plaquetas. [[K3 s. 401]]',
    ciz(S, t, p) {
      const baski = p.durum === 'ikinci', w = S.w, x = Math.round(w * 0.38 / 16) * 16;
      const u = (t * 0.28) % 1, hedef = x + 32;
      let zar = '';
      for (let i = 16; i < w-8; i += 16) {
        for (const alt of [false, true]) {
          const y = alt ? 242 : 186, isaret = alt ? -1 : 1;
          zar += yer(i, y, `<g transform="scale(1 ${isaret})">`
            + yol(S, 'M3 4 L5 25', 'none', 'basic', 2)
            + (alt || i !== hedef ? yol(S, 'M-3 4 L-4 16 L-7 22 L-5 26', 'none', 'basic', 2)
              : baski || u < 0.12 ? yol(S, 'M-3 4 L-4 16 L-7 22 L-5 26', 'none', 'warn', 3) : '')
            + S.daire(0, 0, 5.6, { dolgu: 'basic-soft', renk: 'basic' }) + '</g>');
        }
      }
      const enzim = yol(S, 'M-42 -2 Q-52 -17 -36 -27 Q-27 -41 -11 -35 Q4 -41 13 -30 Q39 -32 43 -13 Q47 -1 31 8 L16 4 Q4 0 1 14 L-3 23 Q-18 28 -26 14 Q-39 11 -42 -2Z', 'clin-soft', 'clin');
      const acil = yol(S, 'M0 0 l8 -5 6 4 8 -6 6 4 8 -5', 'none', 'warn', 3);
      const salim = [ [hedef, 180], [hedef+20, 139], [w-78, 54] ];
      let sekil = zar + yer(x, 156, enzim)
        + S.t(x - 8, 105, 'Fosfolipasa A₂', merkez)
        + S.t(w/2, 272, 'Fosfolípidos de membrana', merkez);
      if (baski) {
        sekil += yer(x+22, 146, yol(S, 'M-13 11 Q-2 -2 9 3 Q23 9 33 -4 Q45 -13 51 -2 Q60 17 35 25 Q17 30 2 21 Q-15 35 -20 26Z', 'crit-soft', 'crit'))
          + S.t(x+45, 47, 'Lipocortina', merkez)
          + S.cizgi([ [x+48, 55], [x+53, 135] ], { renk: 'crit', kesik: true });
      } else {
        const konum = S.boyunca(salim, Math.max(0, (u-0.12)/0.88));
        sekil += S.ok(salim, { renk: 'warn' });
        if (u >= 0.12) sekil += yer(konum[0], konum[1], acil);
      }
      return sekil + S.t(w-15, 23, baski ? 'Ác. araquidónico ↓' : 'Ác. araquidónico', { a: 'end', c: 'b' })
        + yer(w-76, 52, acil);
    },
  });

  VIZ.a26a_diger = el => SEKIL.sahne(el, {
    baslik: 'Retroalimentación entre hipotálamo, hipófisis anterior y corteza suprarrenal',
    vb: [640, 345], vbDar: [360, 345], hareket: true,
    secenek: durum('Estado del eje', 'Bucle fisiológico', 'Corticoterapia crónica'),
    metin: p => p.durum === 'ilk'
      ? 'Figura 26.1: entre el hipotálamo, la hipófisis anterior y la corteza suprarrenal hay un bucle de retroalimentación que regula la producción de cortisol. El cortisol ejerce retroalimentación negativa sobre CRH y ACTH. [[K3 s. 402]]'
      : 'El uso prolongado de esteroides exógenos suprime la liberación de CRH y ACTH. La atrofia suprarrenal puede persistir durante meses tras suspender el tratamiento. [[K3 s. 402]]',
    ciz(S, t, p) {
      const baski = p.durum === 'ikinci', x = S.w * 0.50, sol = S.dar ? 24 : 86;
      const beyin = yol(S, 'M-40 0 Q-50 -13 -36 -25 Q-25 -39 -1 -35 Q22 -37 35 -18 Q44 -5 31 7 Q18 13 12 22 L1 22 L-4 13 Q-27 20 -40 0Z', 'basic-soft', 'basic')
        + yol(S, 'M-28 -7 Q-26 -24 -6 -23 Q11 -26 20 -15 M-17 -4 Q-7 -13 9 -7', 'none', 'basic', 1.5)
        + yol(S, 'M-8 6 Q6 0 16 7 L10 19 L1 20Z', 'accent-soft', 'accent');
      const hipofiz = yol(S, 'M-5 -24 L4 -24 Q1 -13 10 -10 Q29 -8 22 9 Q16 20 -1 16 Q-20 23 -27 10 Q-32 -5 -14 -11 Q-4 -14 -5 -24Z', 'clin-soft', 'clin')
        + yol(S, 'M5 -10 Q-2 -2 3 6 Q7 13 0 16', 'none', 'clin');
      const bobrek = yol(S, 'M-16 -14 Q6 -27 18 -8 Q25 3 14 10 Q8 15 16 21 Q24 31 11 40 Q-8 52 -23 31 Q-36 9 -16 -14Z', 'clin-soft', 'clin');
      const adrenal = yol(S, 'M-25 4 Q-18 -17 -8 -22 Q4 -16 23 -7 L27 1 Q12 -3 -4 -6 Q-14 -4 -25 4Z', 'warn-soft', 'warn')
        + yol(S, 'M-16 -2 Q-9 -11 -6 -13 L11 -6', 'none', 'warn', 1);
      const negatif = baski ? 'crit' : 'accent';
      let s = yer(x, 50, beyin) + yer(x, 146, hipofiz) + yer(x, 249, bobrek)
        + yer(x, 233, adrenal, baski ? 0.65 : 1)
        + S.t(x+51, 55, 'Hipotálamo') + S.t(x+40, 152, 'Adenohipófisis')
        + S.t(x+38, 228, baski ? ['Corteza suprarrenal', 'Atrofia'] : 'Corteza suprarrenal')
        + S.t(x+15, 103, baski ? 'CRH ↓' : 'CRH', { c: 'b' })
        + S.t(x+15, 193, baski ? 'ACTH ↓' : 'ACTH', { c: 'b' })
        + akim(S, [ [x, 77], [x, 119] ], t, 'basic', baski ? 1 : 3)
        + akim(S, [ [x, 167], [x, 207] ], t, 'clin', baski ? 1 : 3);
      const dal = x-51;
      s += S.cizgi([ [x-8, baski ? 308 : 228], [sol, baski ? 308 : 228], [sol, 54], [dal, 54] ], { renk: negatif })
        + S.cizgi([ [sol, 147], [dal, 147] ], { renk: negatif });
      for (const y of [54,147]) s += S.cizgi([ [dal, y-7], [dal, y+7] ], { renk: negatif, w: 4 });
      return s + S.t((sol+dal)/2, 109, 'Inhib.', { a: 'middle', renk: negatif })
        + (baski ? S.t(x, 330, 'Glucocorticoide exógeno', merkez) : S.t((x+sol)/2, 253, 'Cortisol', merkez));
    },
  });

  const cerrahiDallar = [
    { ad: 'Con ingesta oral', metin: 'Cuando se reanuda la ingesta oral, la dosis de hidrocortisona se duplica durante 24–48 h. Tras cirugía mayor, este período puede prolongarse hasta una semana. [[K3 s. 404]]' },
    { ad: 'Sin ingesta oral', metin: 'Si hay náuseas y vómitos posoperatorios o dieta absoluta, se mantienen 200 mg de hidrocortisona IV en 24 h. La alternativa es hidrocortisona 50 mg IM cuatro veces al día. [[K3 s. 404]]' },
  ];
  VIZ.a26a_periop = el => SEKIL.adim(el, {
    baslik: 'Vía de administración de la hidrocortisona tras la cirugía en la insuficiencia suprarrenal primaria o secundaria',
    vb: [640, 255], vbDar: [360, 255], oto: false,
    adimlar: cerrahiDallar,
    ortak(S, secili) {
      const x = S.w/2, dis = S.w/4, yarim = S.dar ? 81 : 117;
      let s = yol(S, `M${x} 10 l103 48 -103 48 -103 -48Z`, 'basic-soft', 'basic')
        + S.t(x, 55, ['¿Ya hay', 'ingesta oral?'], { ...merkez, lh: 17 });
      for (const i of [0, 1]) {
        const yon = i ? 1 : -1, cx = x + yon*dis, aktif = i === secili;
        const renk = aktif ? 'accent' : 'muted';
        s += S.ok([ [x+yon*49, 83], [cx, 117], [cx, 155] ], { renk, w: aktif ? 3 : 1.5, kesik: !aktif })
          + S.t(cx+yon*12, 137, i ? 'No' : 'Sí', { a: i ? 'start' : 'end', renk })
          + S.kutu(cx-yarim, 159, yarim*2, 77, { renk, dolgu: aktif ? 'accent-soft' : 'paper',
            yazi: i ? ['Hidrocortisona IV', '200 mg / 24 h'] : ['Hidrocortisona oral', 'Dosis habitual × 2'], lh: 23 });
      }
      return s;
    },
  });
})();
