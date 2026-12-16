(function () {
  'use strict';
  const VIZ = window.VIZ;
  const kaynak = (s) => ' [[K8 C2 s. ' + s + ']]';

  function resim(el, dosya, baslik, sayfa, noktalar) {
    return SEKIL.cizim(el, {
      baslik, giris: 'Seleccione uno de los números de la escena.' + kaynak(sayfa),
      gorunumler: [{ ad: baslik, en: 1024, boy: 683, resim: '../img/agri/02a-' + dosya + '.webp', noktalar }]
    });
  }

  VIZ.ag02a_palyatif = (el) => resim(el, 'hospis', 'Visita de hospicio a domicilio', 67, [
    { x: 103, y: 225, ad: 'Apoyo de enfermería a domicilio', metin: 'La enfermera vigila la atención clínica en el domicilio. La familia puede solicitar apoyo de enfermería por teléfono a cualquier hora del día.' + kaynak(67) },
    { x: 376, y: 295, ad: 'Paciente', metin: 'El paciente con síntomas que no se logran controlar tiene derecho a cuidados continuos y a un ingreso hospitalario de corta duración.' + kaynak(67) },
    { x: 242, y: 443, ad: 'Cama ajustable', metin: 'El equipamiento médico, como la cama y el andador, está cubierto por el seguro de hospicio.' + kaynak(67) },
    { x: 880, y: 327, ad: 'Apoyo a la familia en duelo', metin: 'La familia tiene derecho a recibir asesoramiento en el duelo durante un año tras el fallecimiento.' + kaynak(67) }
  ]);

  const senaryolar = [
    { ad: 'Mejor', etiket: ['Paso a residencia', 'Posible vuelta a casa'], metin: 'En el ejemplo de la fuente, incluso el mejor resultado quirúrgico incluye una operación larga, 1–3 semanas de UCI y después el traslado a una residencia. Con cuidados de soporte, el paciente podría controlar el dolor, despedirse y volver a casa.' },
    { ad: 'Más probable', etiket: ['Estancia larga en UCI', 'Tiempo en familia'], metin: 'El resultado probable de la cirugía se aproxima al peor escenario. En el ejemplo, la estancia en la UCI dura 2–6 semanas y la esperanza de vida es de 2–3 meses. Con cuidados de soporte puede persistir la astenia, pero puede haber tiempo para controlar el dolor y para reunir a la familia.' },
    { ad: 'Peor', etiket: ['Muerte en UCI', 'Muerte cercana'], metin: 'Las complicaciones tras la cirugía pueden llevar a que el paciente muera en cuidados intensivos sin poder ver a su familia. En el peor escenario con cuidados de soporte, el tiempo restante es muy corto.' }
  ];
  VIZ.ag02a_karar = (el) => SEKIL.sahne(el, {
    baslik: 'Rangos de resultados de cirugía y cuidados de soporte', vb: [640, 290], vbDar: [360, 290],
    secenek: { id: 'sonuc', ad: 'Escenario', liste: senaryolar.map((s, i) => ({ d: String(i), ad: s.ad })) },
    ciz(S, t, p) {
      const secili = Number(p.sonuc);
      return ['Cirugía', 'Cuidados de soporte'].map((ad, k) => {
        const x = k * S.w / 2 + (S.dar ? 19 : 36);
        const etiketX = x + (S.dar ? 22 : 36);
        const ys = [70, k ? 142 : 195, 255];
        const renk = k ? 'basic' : 'clin';
        const ayrinti = k ? ['Control del dolor', 'Astenia', 'Poco tiempo'] : ['UCI: 1–3 semanas', 'UCI: 2–6 semanas', 'Complicaciones'];
        const simgeler = [
          '<path d="M0 -12 L3.5 -4 L13 -4 L5.5 2 L8 12 L0 6 L-8 12 L-5.5 2 L-13 -4 L-3.5 -4Z"/>',
          '<ellipse rx="10" ry="5"/>',
          '<rect x="-7" y="-7" width="14" height="14"/>'
        ];
        return S.t(x - 10, 24, ad, { c: 'b', renk })
          + S.cizgi([ [x, ys[0]], [x, ys[2]] ], { renk, w: 2 })
          + ys.map((y, j) => {
            const halka = j === secili ? S.daire(x, y, 16, { renk, dolgu: renk + '-soft' }) : '';
            return halka + '<g transform="translate(' + x + ' ' + y + ')" fill="' + S.renk(renk) + '">' + simgeler[j] + '</g>'
              + S.t(etiketX, y - 1, senaryolar[j].etiket[k], { c: 'b k' })
              + S.t(etiketX, y + 17, ayrinti[j], { c: 'k m' });
          }).join('');
      }).join('');
    },
    metin: (p) => senaryolar[p.sonuc].metin + kaynak(69)
  });

  VIZ.ag02a_iletisim = (el) => SEKIL.adim(el, {
    baslik: 'Cómo desea el paciente recibir la información', vb: [640, 360], vbDar: [360, 360], oto: false,
    adimlar: [
      { ad: 'Preguntar qué prefiere', metin: 'Si la familia desea ocultar el diagnóstico, escuche primero su preocupación. Después pregunte al propio paciente cómo desea recibir la información.' + kaynak(72) },
      { ad: 'Quiere saberlo', metin: 'Si el paciente desea recibir la información directamente, determine el nivel de detalle que quiere y compártala en un lenguaje que pueda entender.' + kaynak('72–74') },
      { ad: 'Elige representante', metin: 'El paciente puede preferir que un familiar reciba la información y tome las decisiones. También puede designar a un representante para tomar decisiones en su nombre.' + kaynak(72) }
    ],
    ortak(S, i) {
      const x = S.w / 2;
      const sol = x * 0.49, sag = x * 1.49;
      const soru = (cx, cy, w, h, satir, renk) =>
        S.cizgi([ [cx, cy-h], [cx+w, cy], [cx, cy+h], [cx-w, cy], [cx, cy-h] ], { renk, dolgu: renk + '-soft' })
        + S.t(cx, cy - 4, satir, { a: 'middle', c: 'b k' });
      const dogrudan = i === 1 ? 'basic' : 'muted';
      const vekil = i === 2 ? 'clin' : 'muted';
      return soru(x, 62, 84, 54, ['¿Quiere saberlo', 'personalmente?'], 'accent')
        + S.ok([ [x-84, 62], [sol, 62], [sol, 143] ], { renk: dogrudan })
        + S.t(sol+8, 131, 'Sí', { c: 'b k', renk: dogrudan })
        + S.kutu(sol-71, 147, 142, 49, { yazi: ['Informarle con el', 'detalle que desee'], yc: 'b k', renk: dogrudan })
        + S.ok([ [x+84, 62], [sag, 62], [sag, 143] ], { renk: vekil })
        + S.t(sag+8, 131, 'No', { c: 'b k', renk: vekil })
        + soru(sag, 196, S.dar ? 82 : 96, 50, ['¿Elige a un', 'familiar?'], 'clin')
        + S.ok([ [sag, 247], [sag, 292] ], { renk: vekil })
        + S.t(sag+8, 279, 'Sí', { c: 'b k', renk: vekil })
        + S.kutu(sag-71, 297, 142, 49, { yazi: ['Invitar a la reunión', 'al familiar elegido'], yc: 'b k', renk: vekil })
        + S.ok([ [sag-(S.dar ? 82 : 96), 196], [sol, 243], [sol, 292] ], { renk: 'muted' })
        + S.t(sol+8, 278, 'No', { c: 'b k' })
        + S.kutu(sol-71, 297, 142, 49, { yazi: ['Preguntar cómo', 'desea participar'], yc: 'b k', renk: 'muted' });
    }
  });

  VIZ.ag02a_protokol = (el) => resim(el, 'gorusme', 'Entorno de una conversación sobre enfermedad grave', '72–74', [
    { x: 695, y: 230, ad: 'Puerta cerrada · privacidad', metin: 'Antes de la conversación SPIKES, prepare un lugar tranquilo y privado donde quepan todos.' + kaynak(74) },
    { x: 133, y: 308, ad: 'Paciente · qué desea saber', metin: 'Pregunte primero cómo entiende el paciente su enfermedad. A continuación averigüe cuánto detalle desea.' + kaynak('73–74') },
    { x: 410, y: 305, ad: 'Familiar · valores del paciente', metin: 'Pregunte al familiar qué valora el paciente en su vida. Deje tiempo para la respuesta y escuche lo que quiera añadir.' + kaynak(74) },
    { x: 730, y: 482, ad: 'Médico · respuesta empática', metin: 'Reconozca la emoción. Resuma las prioridades del paciente y explique el siguiente paso acordado conjuntamente.' + kaynak('73–74') }
  ]);

  const gruplar = {
    sagkalim: { ad: 'Supervivencia', hemsire: [45, 38, 17], hekim: [14, 57, 29], n: '26 y 7', sekil: '52.8' },
    kalite: { ad: 'Calidad de vida', hemsire: [41, 44, 15], hekim: [32, 59, 9], n: '45 y 26', sekil: '52.9' }
  };
  VIZ.ag02a_prognoz = (el) => SEKIL.grafik(el, {
    baslik: 'Autoevaluación de los pacientes vivos a los seis meses', vb: [640, 328], vbDar: [360, 325],
    secenek: { id: 'grup', ad: 'Resultado que el equipo ponía en duda', liste: Object.entries(gruplar).map(([d, g]) => ({ d, ad: g.ad })) },
    x: { min: 0, max: 3, ad: 'Valoración de los pacientes sobre su propio estado' },
    y: { min: 0, max: 70, ad: 'Respondientes (%)', adimlar: [0, 20, 40, 60] },
    ek(S, p, X, Y) {
      const g = gruplar[p.grup], w = (X(1) - X(0)) * 0.25;
      return ['Bueno', 'Regular', 'Malo'].map((ad, j) => {
        const orta = X(j + 0.5);
        return S.t(orta, Y(0) + 20, ad, { a: 'middle', c: 'b' }) + [g.hemsire[j], g.hekim[j]].map((v, k) => {
          const x = orta + (k ? 0.62 : -0.62) * w, renk = k ? 'clin' : 'basic';
          return S.kutu(x - w / 2, Y(v), w, Y(0) - Y(v), { dolgu: renk, renk, r: 2 })
            + S.t(x, Y(v) - 7, String(v), { a: 'middle', c: 'b k' });
        }).join('');
      }).join('');
    },
    okuma(p) {
      const g = gruplar[p.grup];
      return 'Cada par muestra los grupos en los que se dudaba del beneficio del tratamiento. A la izquierda figura el grupo definido por la enfermera y a la derecha, el definido por el médico (respectivamente ' + g.n + ' pacientes). Los porcentajes son la distribución de las respuestas de los supervivientes a los seis meses.' + kaynak(75);
    }
  });
})();
