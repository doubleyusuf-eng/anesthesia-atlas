/* Bölüm 83 · Fetal fizyoloji — SEKIL kiti bileşenleri */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const REF = window.REF || ((s) => s);

  /* 1) Plasenta mimarisi, işlevleri ve preeklampsi (4 adım) */
  VIZ.f83_plasenta = (el) => SEKIL.adim(el, {
    vb: [640, 270], vbDar: [380, 320], hareket: false, oto: false,
    baslik: 'Estructura y funciones de la placenta, y preeclampsia',
    adimlar: [
      {
        ad: 'Estructura y flujo',
        metin: REF('La decidua materna y el corion fetal (sincitio- y citotrofoblasto) se unen; 2 arterias umbilicales llevan la sangre a las vellosidades y 1 vena umbilical la devuelve al feto; a término el flujo uterino es de 750 mL/min (~85% a la placenta). [[K1 s. 411]]'),
        ciz: (S) => {
          const cx = S.w / 2, bw = S.dar ? 340 : 520, bx = cx - bw / 2;
          let s = '';
          s += S.kutu(bx, 22, bw, 62, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Madre · Decidua y arterias espirales', 'A término 750 mL/min (10×) · ~85% a la placenta'], yc: 'b k', lh: 19 });
          s += S.rozet(cx, 114, S.dar ? 'Barrera coriónica (la sangre no se mezcla)' : 'Endotelio fetal + 2 capas coriónicas (la sangre no se mezcla)', { dolgu: 'paper', renk: 'muted', w: S.dar ? 280 : 370 });
          s += S.kutu(bx, 144, bw, 72, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Feto · Vellosidades coriónicas (el corazón late desde la semana 5)', '2 arterias umbilicales → capilares de las vellosidades → 1 vena umbilical'], yc: 'b k', lh: 19 });
          return s;
        },
      },
      {
        ad: 'Función endocrina',
        metin: REF('Las células del sincitiotrofoblasto sintetizan hormonas peptídicas y esteroideas: β-hCG, hPL, estrógenos y progesterona. [[K1 s. 411]]'),
        ciz: (S) => {
          const cx = S.w / 2, bw = S.dar ? 336 : 480, bx = cx - bw / 2;
          let s = '';
          s += S.kutu(bx, 26, bw, 54, { dolgu: 'basic-soft', renk: 'basic', yazi: 'Sincitiotrofoblasto (células endocrinas placentarias)', yc: 'b k' });
          s += S.ok([[cx, 82], [cx, 118]], { renk: 'basic', w: 2 });
          if (!S.dar) {
            s += S.kutu(bx, 122, 228, 72, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Hormonas peptídicas', 'β-hCG · hPL'], yc: 'b k', lh: 20 });
            s += S.kutu(bx + bw - 228, 122, 228, 72, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Hormonas esteroideas', 'Estrógenos · Progesterona'], yc: 'b k', lh: 20 });
          } else {
            s += S.kutu(bx, 122, bw, 58, { dolgu: 'accent-soft', renk: 'accent', yazi: 'Péptidos: β-hCG · hPL', yc: 'b k' });
            s += S.kutu(bx, 194, bw, 58, { dolgu: 'ok-soft', renk: 'ok', yazi: 'Esteroides: estrógenos · progesterona', yc: 'b k' });
          }
          return s;
        },
      },
      {
        ad: 'Tolerancia inmunitaria e IgG',
        metin: REF('Los trofoblastos se ocultan por la pérdida de CMH y una cubierta de mucoproteínas; la inmunidad fetal madura 6 meses después del nacimiento; el feto depende solo de la IgG materna, la única que atraviesa la placenta (riesgo de hemólisis por incompatibilidad RhD, MG transitoria, bloqueo cardíaco por anti-Ro). [[K1 s. 412]]'),
        ciz: (S) => {
          const cx = S.w / 2, bw = S.dar ? 340 : 520, bx = cx - bw / 2;
          let s = '';
          s += S.kutu(bx, 22, bw, 68, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Tolerancia inmunitaria', 'CMH ↓ + cubierta de mucoproteínas + barrera coriónica'], yc: 'b k', lh: 19 });
          s += S.kutu(bx, 108, bw, 68, { dolgu: 'clin-soft', renk: 'clin', yazi: ['Solo pasa la IgG (endocitosis)', 'La inmunidad fetal madura 6 meses después del nacimiento'], yc: 'b k', lh: 19 });
          s += S.rozet(cx, 212, S.dar ? 'Riesgo: anti-RhD · anti-RACh · anti-Ro' : 'Riesgo clínico: anti-RhD (hemólisis) · anti-RACh (MG) · anti-Ro (bloqueo cardíaco)', { dolgu: 'crit-soft', renk: 'crit', w: S.dar ? 315 : 490 });
          return s;
        },
      },
      {
        ad: 'Preeclampsia',
        metin: REF('Posible patogenia: disfunción de las arterias espirales → el sincitiotrofoblasto hipóxico libera citocinas, eicosanoides y sVEGFR-1 y sufre apoptosis → daño endotelial/orgánico materno generalizado; el único tratamiento definitivo es el parto. [[K1 s. 411–412]]'),
        ciz: (S) => {
          const cx = S.w / 2, bw = S.dar ? 340 : 500, bx = cx - bw / 2;
          let s = '';
          s += S.kutu(bx, 18, bw, 46, { dolgu: 'warn-soft', renk: 'warn', yazi: 'Disfunción de las arterias espirales (hipoxia placentaria)', yc: 'b k' });
          s += S.ok([[cx, 66], [cx, 88]], { renk: 'crit', w: 2 });
          s += S.kutu(bx, 90, bw, 52, { dolgu: 'crit-soft', renk: 'crit', yazi: S.dar ? 'Citocinas · eicosanoides · sVEGFR-1 ↑' : 'Mayor liberación de citocinas, eicosanoides y sVEGFR-1 · mayor apoptosis', yc: 'b k' });
          s += S.ok([[cx, 144], [cx, 166]], { renk: 'crit', w: 2 });
          s += S.kutu(bx, 168, bw, 50, { dolgu: 'crit-soft', renk: 'crit', yazi: 'Daño endotelial materno · HTA + proteinuria · HELLP', yc: 'b k' });
          s += S.rozet(cx, 248, 'Único tratamiento definitivo: alumbramiento de la placenta', { dolgu: 'ok-soft', renk: 'ok', w: 325 });
          return s;
        },
      },
    ],
  });

  /* 2) Plasental geçiş ve ilaçlar */
  VIZ.f83_transfer = (el) => SEKIL.sahne(el, {
    vb: [640, 290], vbDar: [380, 360], hareket: true, sure: 6,
    baslik: 'Transferencia placentaria de nutrientes, anticuerpos y fármacos',
    secenek: {
      id: 'm', ad: 'Tema',
      liste: [
        { d: 'besin', ad: '5 mecanismos de paso' },
        { d: 'ilac', ad: 'Fármacos anestésicos' },
        { d: 'tuzak', ad: 'Atrapamiento iónico y norpetidina' },
      ],
    },
    ciz: (S, t, p) => {
      const cx = S.w / 2, bw = S.dar ? 340 : 540, bx = cx - bw / 2;
      let s = '';
      if (p.m === 'besin') {
        const rows = [
          ['Difusión simple', 'O₂, CO₂ (gradiente de concentración)', 'ok'],
          ['Difusión facilitada', 'Glucosa (GLUT-1, GLUT-3, independientes de la insulina)', 'accent'],
          ['Transporte activo', 'Aminoácidos (transporte dependiente de Na⁺; serina → glicina)', 'basic'],
          ['Transcitosis / Flujo masivo', 'IgG (vesícula) · Agua y solutos (flujo osmótico)', 'clin'],
        ];
        rows.forEach(([h, sub, col], i) => {
          const y = 18 + i * (S.dar ? 78 : 64);
          s += S.kutu(bx, y, bw, S.dar ? 68 : 54, { dolgu: col + '-soft', renk: col, r: 10, yazi: [h, sub], yc: 'b k', lh: 19 });
        });
      } else if (p.m === 'ilac') {
        s += S.kutu(bx, 18, bw, 56, { dolgu: 'basic-soft', renk: 'basic', yazi: S.dar ? 'Madre · pasan las moléculas <500 Da, sin carga y lipofílicas' : 'Circulación materna (<500 Da · sin carga · lipofílico · baja unión a proteínas)', yc: 'b k' });
        s += S.kutu(bx, 102, bw, 28, { dolgu: 'paper', renk: 'line', kesik: true, yazi: 'Barrera placentaria rica en lípidos', yc: 'k m' });
        s += S.akis([[cx - 90, 76], [cx - 90, 168]], t, { renk: 'ok', n: 3, hiz: 0.55, r: 4 });
        if (!S.dar) {
          s += S.kutu(bx, 152, 260, 114, { dolgu: 'ok-soft', renk: 'ok', yazi: ['PASAN', 'Atropina · anestésicos IV', 'Opioides · lidocaína'], yc: 'b k', lh: 22 });
          s += S.kutu(bx + 280, 152, 260, 114, { dolgu: 'crit-soft', renk: 'crit', yazi: ['NO PASAN (con carga)', 'Relajantes musculares', 'Glicopirrolato (sal NH₄⁺)'], yc: 'b k', lh: 22 });
        } else {
          s += S.kutu(bx, 152, bw, 84, { dolgu: 'ok-soft', renk: 'ok', yazi: ['PASAN: atropina · anestésicos IV', 'Opioides · lidocaína (baja unión a proteínas)'], yc: 'b k', lh: 20 });
          s += S.kutu(bx, 250, bw, 84, { dolgu: 'crit-soft', renk: 'crit', yazi: ['NO PASAN (moléculas con carga)', 'Relajantes musculares · glicopirrolato'], yc: 'b k', lh: 20 });
        }
      } else {
        s += S.kutu(bx, 20, bw, 60, { dolgu: 'basic-soft', renk: 'basic', yazi: 'Madre: anestésico local sin carga o petidina', yc: 'b k' });
        s += S.akis([[cx, 82], [cx, 134]], t, { renk: 'warn', n: 3, hiz: 0.55, r: 4.5 });
        s += S.kutu(bx, 138, bw, S.dar ? 104 : 88, { dolgu: 'crit-soft', renk: 'crit', yazi: S.dar ? ['Feto acidémico: pH bajo → ionización', 'Difusión de vuelta ✗ (atrapamiento iónico)', 'Petidina → norpetidina (se acumula)'] : ['Feto acidémico: el pH bajo ioniza el anestésico local → difusión de vuelta ✗ (atrapamiento iónico)', 'En el feto la petidina se convierte en norpetidina, menos lipofílica → no puede volver, se acumula'], yc: 'b k', lh: 21 });
        s += S.rozet(cx, S.dar ? 286 : 256, S.dar ? 'Riesgo: toxicidad por AL · depresión respiratoria' : 'Consecuencia: toxicidad fetal por AL · depresión respiratoria y dificultad para alimentarse en el recién nacido', { dolgu: 'warn-soft', renk: 'warn', w: S.dar ? 336 : 515 });
      }
      return s;
    },
    metin: (p) => {
      if (p.m === 'besin') return REF('<b>Cinco mecanismos de transferencia.</b> Los gases pasan por difusión simple, la glucosa por GLUT-1/3, los aminoácidos por transporte activo dependiente de Na⁺, la IgG por transcitosis y el agua y los solutos pequeños por flujo masivo. [[K1 s. 412–413]]');
      if (p.m === 'ilac') return REF('<b>Fármacos anestésicos.</b> Los relajantes musculares con carga y el glicopirrolato no pasan; la atropina sin carga, los anestésicos IV lipofílicos (se redistribuyen rápido) y los opioides pasan con facilidad. [[K1 s. 413]]');
      return REF('<b>Atrapamiento iónico y norpetidina.</b> En el feto acidémico, el pH bajo ioniza el anestésico local e impide la difusión de vuelta; la norpetidina, metabolito menos lipofílico de la petidina, también se acumula en el feto. [[K1 s. 413]]');
    },
  });

  /* 3) HbF vs HbA ayrışma eğrileri ve Çift Bohr etkisi */
  VIZ.f83_gaz = (el) => SEKIL.grafik(el, {
    vb: [640, 310], vbDar: [380, 330],
    baslik: 'Curvas de disociación de la oxihemoglobina de la HbF y la HbA',
    secenek: { id: 'm', ad: 'Tema', liste: [{ d: 'baz', ad: 'HbF frente a HbA (2,3-DPG)' }, { d: 'bohr', ad: 'Doble Bohr (paso de CO₂)' }] },
    x: { min: 0, max: 16, ad: 'PO₂ (kPa)', adimlar: [0, 2.7, 6.7, 10, 13.3] },
    y: { min: 0, max: 100, ad: 'Sat. de la Hb con O₂ (%)', adimlar: [0, 25, 50, 75, 100] },
    dikey: () => [
      { x: 2.7, ad: 'AU 2,7', renk: 'crit' },
      { x: 6.7, renk: 'basic' },
    ],
    egriler: [
      {
        renk: 'accent', w: 3,
        f: (x, p) => { const p50 = p.m === 'bohr' ? 2.1 : 2.5; const n = 2.6; return (100 * Math.pow(x, n)) / (Math.pow(x, n) + Math.pow(p50, n)); },
      },
      {
        renk: 'basic', w: 3,
        f: (x, p) => { const p50 = p.m === 'bohr' ? 4.3 : 3.6; const n = 2.7; return (100 * Math.pow(x, n)) / (Math.pow(x, n) + Math.pow(p50, n)); },
      },
    ],
    ek: (S, p, X, Y) => {
      let s = '';
      /* İV 6,7 etiketi eğrilerin altında boş alanda */
      s += S.t(X(6.95), Y(72), 'Interv. 6,7', { c: 'k', renk: 'basic' });
      /* HbF / HbA etiketleri sağdaki boş alanda kısa renk çizgileriyle */
      const lx = X(S.dar ? 9.4 : 10.2), ly1 = Y(69), ly2 = ly1 + 24;
      const boxW = S.dar ? 124 : 140;
      s += S.kutu(lx - 10, ly1 - 18, boxW, 56, { dolgu: 'paper', renk: 'line', r: 8 });
      s += S.cizgi([[lx, ly1 - 4], [lx + 18, ly1 - 4]], { renk: 'accent', w: 3 });
      s += S.t(lx + 24, ly1, 'HbF (izq.)', { c: 'b k', renk: 'accent' });
      s += S.cizgi([[lx, ly2 - 4], [lx + 18, ly2 - 4]], { renk: 'basic', w: 3 });
      s += S.t(lx + 24, ly2, 'HbA (der.)', { c: 'b k', renk: 'basic' });
      s += (p.m === 'bohr'
        ? S.rozet(X(10.5), Y(24), S.dar ? 'HbF ← izq. · HbA → der.' : 'CO₂ (6,7→4,9 kPa): HbF ← izquierda, HbA → derecha', { dolgu: 'warn-soft', renk: 'warn', w: S.dar ? 215 : 325 })
        : S.rozet(X(10.5), Y(24), 'Al nacer HbF ~18 g/dL', { dolgu: 'ok-soft', renk: 'ok', w: 195 }));
      return s;
    },
    okuma: (p) => REF(p.m === 'baz'
      ? '<b>HbF frente a HbA.</b> El 2,3-DPG se une a la β-globina de la HbA materna y desplaza la curva a la derecha, pero se une débilmente a la γ-globina de la HbF; con el amplio gradiente de PO₂ de 6,7 → 2,7 kPa el O₂ pasa al feto. [[K1 s. 413–414]]'
      : '<b>Doble Bohr y doble Haldane.</b> A medida que el CO₂ pasa del feto (6,7 kPa) a la madre (4,9 kPa), la HbF se desplaza a la izquierda y la HbA a la derecha (doble Bohr); la HbA que cede O₂ capta más CO₂ y la HbF que se une al O₂ libera CO₂ (doble Haldane). [[K1 s. 414]]'),
  });

  /* 4) Fetal dolaşım ve üç şant (4 adım) */
  VIZ.f83_dolasim = (el) => SEKIL.adim(el, {
    vb: [640, 300], vbDar: [380, 350], hareket: true, oto: false,
    baslik: 'Circulación fetal y recorrido de los tres cortocircuitos',
    adimlar: [
      {
        ad: 'VU y conducto venoso',
        metin: REF('La sangre oxigenada de la placenta (PO₂ 4,0–5,0 kPa, saturación ~80–90%) se reparte: 40% al hígado fetal y 60% directamente a la VCI por el conducto venoso. [[K1 s. 415–416]]'),
        ciz: (S, t) => {
          const cx = S.w / 2, bw = S.dar ? 336 : 480, bx = cx - bw / 2;
          let s = '';
          s += S.kutu(cx - 105, 22, 210, 44, { dolgu: 'ok-soft', renk: 'ok', yazi: 'VCI → AD', yc: 'b k' });
          s += S.akis([[cx - 40, 174], [cx - 40, 68]], t, { renk: 'ok', n: 3, hiz: 0.6, r: 4.5 });
          s += S.rozet(cx - (S.dar ? 75 : 105), 120, 'CV: 60% de desvío', { dolgu: 'ok-soft', renk: 'ok', w: 145 });
          s += S.kutu(cx + (S.dar ? 22 : 52), 96, S.dar ? 136 : 165, 50, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Hígado', 'Flujo 40%'], yc: 'b k', lh: 17 });
          s += S.kutu(bx, 184, bw, 64, { dolgu: 'accent-soft', renk: 'accent', yazi: ['Vena umbilical (de la placenta)', 'PO₂ 4,0–5,0 kPa · Saturación ~80–90%'], yc: 'b k', lh: 19 });
          return s;
        },
      },
      {
        ad: 'Válvula de Eustaquio y FO',
        metin: REF('La válvula de Eustaquio de la aurícula derecha dirige la sangre oxigenada del CV por el foramen oval hacia la aurícula izquierda, el ventrículo izquierdo y la aorta ascendente (PaO₂ ~3,5 kPa, 65% → cerebro y corazón). [[K1 s. 415–416]]'),
        ciz: (S, t) => {
          const cx = S.w / 2;
          let s = '';
          s += S.kutu(cx - 130, 18, 260, 50, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Aorta ascendente → Cerebro y corazón', 'PaO₂ ~3,5 kPa · Saturación 65%'], yc: 'b k', lh: 18 });
          s += S.kutu(cx - (S.dar ? 156 : 210), 118, S.dar ? 130 : 165, 68, { dolgu: 'basic-soft', renk: 'basic', yazi: ['AD', '(Válvula de Eustaquio)'], yc: 'b k', lh: 18 });
          s += S.kutu(cx + (S.dar ? 26 : 45), 118, S.dar ? 130 : 165, 68, { dolgu: 'ok-soft', renk: 'ok', yazi: ['AI', '→ VI'], yc: 'b k', lh: 18 });
          s += S.akis([[cx - 26, 152], [cx + 26, 152]], t, { renk: 'ok', n: 3, hiz: 0.65, r: 4.5 });
          s += S.rozet(cx, 218, 'Foramen oval (AD → AI)', { dolgu: 'accent-soft', renk: 'accent', w: 230 });
          s += S.ok([[cx + (S.dar ? 90 : 125), 116], [cx + 40, 70]], { renk: 'ok', w: 2.2 });
          return s;
        },
      },
      {
        ad: 'VD, VPH y conducto arterioso',
        metin: REF('La sangre poco oxigenada de la VCS y la segmento inferior de la VCI (PO₂ ~2,5 kPa, 40%) sale del VD a la arteria pulmonar; por la RVP alta (VPH) solo el 10% va a los pulmones y el 90% pasa por el conducto arterioso a la aorta descendente. [[K1 s. 415–416]]'),
        ciz: (S, t) => {
          const cx = S.w / 2, bw = S.dar ? 340 : 500, bx = cx - bw / 2;
          let s = '';
          s += S.kutu(bx, 18, bw, 52, { dolgu: 'basic-soft', renk: 'basic', yazi: 'VCS + seno coronario + segmento inferior de la VCI (PO₂ ~2,5 kPa · 40%) → VD → AP', yc: 'b k' });
          if (!S.dar) {
            s += S.kutu(bx, 118, 220, 76, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Pulmones: solo 10%', 'RVP alta (VPH)'], yc: 'b k', lh: 19 });
            s += S.kutu(bx + bw - 245, 118, 245, 76, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Conducto arterioso: 90%', '→ Aorta descendente (PO₂ ~3 kPa, 50%)'], yc: 'b k', lh: 19 });
          } else {
            s += S.kutu(bx, 102, bw, 66, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Pulmones: solo 10%', '(RVP alta / VPH)'], yc: 'b k', lh: 18 });
            s += S.kutu(bx, 184, bw, 72, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Conducto arterioso: 90% → Aorta descendente', '(PO₂ ~3 kPa · 50% → mitad inferior + 2 AU)'], yc: 'b k', lh: 18 });
          }
          s += S.akis([[cx, 72], [cx, S.dar ? 102 : 118]], t, { renk: 'crit', n: 2, hiz: 0.6, r: 4 });
          return s;
        },
      },
      {
        ad: 'Retorno a la placenta',
        metin: REF('La sangre menos oxigenada, que sale de la aorta descendente, vuelve a la placenta por las dos arterias umbilicales y se reoxigena. [[K1 s. 415–416]]'),
        ciz: (S, t) => {
          const cx = S.w / 2, bw = S.dar ? 336 : 480, bx = cx - bw / 2;
          let s = '';
          s += S.kutu(bx, 28, bw, 58, { dolgu: 'crit-soft', renk: 'crit', yazi: 'Aorta descendente (PO₂ ~3 kPa · Saturación 50%)', yc: 'b k' });
          s += S.akis([[cx - 45, 88], [cx - 45, 166]], t, { renk: 'crit', n: 3, hiz: 0.6, r: 4.5 });
          s += S.akis([[cx + 45, 88], [cx + 45, 166]], t, { renk: 'crit', n: 3, hiz: 0.6, r: 4.5 });
          s += S.rozet(cx, 128, '2 arterias umbilicales (AU)', { dolgu: 'warn-soft', renk: 'warn', w: 200 });
          s += S.kutu(bx, 172, bw, 66, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Placenta', 'Reoxigenación y eliminación de CO₂'], yc: 'b k', lh: 19 });
          return s;
        },
      },
    ],
  });

  /* 5) KTG: erken vs geç deselerasyon */
  VIZ.f83_kalp = (el) => SEKIL.grafik(el, {
    vb: [640, 310], vbDar: [380, 330],
    baslik: 'Deceleraciones precoz y tardía en la CTG durante el parto',
    secenek: { id: 'd', ad: 'Deceleración', liste: [{ d: 'erken', ad: 'Deceleración precoz' }, { d: 'gec', ad: 'Deceleración tardía (peligrosa)' }] },
    x: { min: 0, max: 120, ad: 'Tiempo (s)', adimlar: [0, 30, 60, 90, 120] },
    y: { min: 70, max: 170, ad: 'FC fetal (lpm)', adimlar: [80, 110, 140, 160] },
    bolgeler: () => [{ x1: 25, x2: 75, renk: 'warn-soft', ad: 'Contracción uterina' }],
    yatay: () => [
      { y: 110, ad: 'Límite inferior (110)', renk: 'muted' },
      { y: 160, ad: 'Límite superior (160)', renk: 'muted' },
    ],
    egriler: [
      {
        renk: 'basic', w: 3, ad: 'Precoz (vagal)', adYer: 0.42,
        goster: (p) => p.d === 'erken',
        f: (x) => 140 - 30 * Math.exp(-Math.pow((x - 50) / 14, 2)) + 2.5 * Math.sin(x * 0.6),
      },
      {
        renk: 'crit', w: 3, ad: 'Tardía (hipoxia → barorreceptor)', adYer: 0.68,
        goster: (p) => p.d === 'gec',
        f: (x) => 140 - 46 * Math.exp(-Math.pow((x - 80) / 16, 2)) + 1.5 * Math.sin(x * 0.5),
      },
    ],
    okuma: (p) => REF(p.d === 'erken'
      ? '<b>Deceleración precoz.</b> Descenso de la frecuencia cardíaca de origen parasimpático, justo después del inicio de la contracción, por hipoxemia leve o compresión de la cabeza fetal; puede verse en un feto sano. [[K1 s. 416]]'
      : '<b>Deceleración tardía.</b> En la hipoxemia grave, los quimiorreceptores periféricos producen vasoconstricción; la hipertensión resultante genera una bradicardia retardada por el reflejo barorreceptor. [[K1 s. 416]]'),
  });

  /* 6) Doğumda geçiş vs geçiş dolaşımı */
  VIZ.f83_dogum = (el) => SEKIL.sahne(el, {
    vb: [640, 290], vbDar: [380, 360], hareket: true, sure: 6,
    baslik: 'Transición normal al nacer y retorno a la circulación de transición',
    secenek: { id: 'm', ad: 'Escenario', liste: [{ d: 'norm', ad: 'Transición normal al nacer' }, { d: 'gecis', ad: 'Circulación de transición (círculo vicioso)' }] },
    ciz: (S, t, p) => {
      const cx = S.w / 2, bw = S.dar ? 340 : 540, bx = cx - bw / 2;
      let s = '';
      if (p.m === 'norm') {
        const steps = [
          ['1 · Primera respiración → O₂ alveolar', 'La VPH se resuelve, la RVP cae rápidamente · Flujo pulmonar ↑', 'ok'],
          ['2 · Se separa la placenta (pinzamiento tardío 40–60 s)', 'RVS ↑ · Retorno venoso a la AD ↓ → el CV se cierra en 1–3 h', 'basic'],
          ['3 · Presión de la AI > presión de la AD', 'La válvula cierra el foramen oval (FO)', 'accent'],
          ['4 · Conducto arterioso (10 h)', 'PaO₂ ↑ + prostaglandinas ↓ + bradicinina → el CA se cierra', 'clin'],
        ];
        steps.forEach(([h, sub, col], i) => {
          const y = 16 + i * (S.dar ? 80 : 66);
          s += S.kutu(bx, y, bw, S.dar ? 70 : 56, { dolgu: col + '-soft', renk: col, r: 10, yazi: [h, sub], yc: 'b k', lh: 19 });
        });
      } else {
        s += S.rozet(cx, 34, S.dar ? 'Hipoxia · Hipercapnia · Acidosis · Hipotermia' : 'Desencadenantes: hipoxia · hipercapnia · acidosis · hipotermia', { dolgu: 'crit-soft', renk: 'crit', w: S.dar ? 340 : 450 });
        s += S.akis([[cx, 54], [cx, 96]], t, { renk: 'crit', n: 2, hiz: 0.65, r: 4.5 });
        s += S.kutu(bx, 98, bw, 58, { dolgu: 'crit-soft', renk: 'crit', yazi: ['VPH → RVP alta · Presión de la AD ↑, presión de la AI ↓', 'El FO se reabre · El CA sigue abierto'], yc: 'b k', lh: 19 });
        s += S.akis([[cx, 158], [cx, 198]], t, { renk: 'crit', n: 2, hiz: 0.65, r: 4.5 });
        s += S.kutu(bx, 200, bw, 54, { dolgu: 'warn-soft', renk: 'warn', yazi: 'Cortocircuito derecha → izquierda → Empeoran la hipoxemia y la acidosis (círculo vicioso)', yc: 'b k' });
        s += S.rozet(cx, S.dar ? 304 : 274, S.dar ? 'Tratamiento: surfactante · O₂/CPAP/VM · NO inhalado' : 'Tratamiento: surfactante (SDR) · O₂ / CPAP / VM · NO inhalado para la RVP', { dolgu: 'ok-soft', renk: 'ok', w: S.dar ? 340 : 475 });
      }
      return s;
    },
    metin: (p) => REF(p.m === 'norm'
      ? '<b>Transición normal.</b> Cuando el O₂ llega a los alvéolos con la primera respiración, la VPH se resuelve y la RVP cae rápidamente; al separarse la placenta aumenta la RVS, el CV se cierra en 1–3 h, el FO cuando la presión de la AI supera la de la AD y el CA en las 10 h siguientes. [[K1 s. 416–417]]'
      : '<b>Circulación de transición.</b> La hipoxia, la hipercapnia, la acidosis y la hipotermia elevan la RVP (VPH en la hipoxemia); el FO se reabre, el CA no se cierra y el cortocircuito de derecha a izquierda forma un círculo vicioso. En el tratamiento se usan surfactante, O₂, CPAP/VM y NO inhalado. [[K1 s. 417]]'),
  });
})();
