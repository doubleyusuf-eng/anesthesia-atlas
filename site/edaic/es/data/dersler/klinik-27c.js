VERI.sorular = VERI.sorular || {};
VERI.sorular['kl27c-1'] = {
  no: 1, kok: 'Conciencia intraoperatoria y pérdida visual posoperatoria', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 2347–2349]]',
  onermeler: [
    { t: 'La monitorización con BIS ha reducido la incidencia de conciencia intraoperatoria en comparación con el uso de una concentración adecuada de agente volátil.', d: false, n: 'Esta superioridad no se ha demostrado en ensayos aleatorizados. [[K7 s. 2348]]' },
    { t: 'Puede aparecer neuropatía óptica isquémica con la cabeza fijada con clavos craneales y sin presión sobre los ojos.', d: true, n: 'Se ha descrito NOI incluso sin presión directa sobre el ojo. [[K7 s. 2349]]' },
    { t: 'En los cuidados anestésicos monitorizados con sedación moderada, cabe esperar que el paciente recuerde el procedimiento.', d: true, n: 'Esta posibilidad debe explicarse al paciente antes del procedimiento. [[K7 s. 2347]]' },
    { t: 'En la neuropatía óptica isquémica, los síntomas visuales comienzan siempre en el momento del despertar.', d: false, n: 'Aunque los síntomas suelen verse al despertar, hay casos notificados 12 días después de la operación. [[K7 s. 2349]]' },
    { t: 'La abrasión corneal suele producir un daño permanente.', d: false, n: 'La mayoría de las abrasiones cicatrizan en 72 horas. [[K7 s. 2349]]' },
  ],
};
VERI.sorular['kl27c-2'] = {
  no: 2, kok: 'Parada cardiaca y pérdida auditiva en la anestesia espinal', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 2350–2351]]',
  onermeler: [
    { t: 'En la primera serie de paradas cardiacas con anestesia espinal, el pulso y la presión descendieron progresivamente antes de la parada.', d: true, n: 'Esta evolución se observó en los 14 pacientes de la serie. [[K7 s. 2350]]' },
    { t: 'A todos los pacientes de esta serie se les administró una sobredosis de anestésico local.', d: false, n: 'El bloqueo que alcanzó T4 se produjo con dosis adecuadas de anestésico local. [[K7 s. 2350]]' },
    { t: 'Un bloqueo simpático extenso puede favorecer el predominio del tono vagal.', d: true, n: 'Este mecanismo se ha asociado con la bradicardia profunda de la anestesia espinal. [[K7 s. 2350]]' },
    { t: 'Tras una punción dural puede aparecer pérdida auditiva en frecuencias bajas.', d: true, n: 'Esta pérdida se ha atribuido a la fuga de LCR. [[K7 s. 2351]]' },
    { t: 'En la pérdida auditiva tras anestesia general puede considerarse el barotraumatismo del oído medio.', d: true, n: 'Otras causas posibles son el daño vascular y la ototoxicidad farmacológica. [[K7 s. 2351]]' },
  ],
};
VERI.sorular['kl27c-3'] = {
  no: 3, kok: 'Hipersensibilidad perioperatoria', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 2352–2361]]',
  onermeler: [
    { t: 'En la reacción de tipo IV, lo determinante es el entrecruzamiento de IgE en la superficie celular.', d: false, n: 'La respuesta de tipo IV se desarrolla con linfocitos T CD4+ sensibilizados al antígeno. [[K7 s. 2352]]' },
    { t: 'Una triptasa elevada, junto con hallazgos compatibles, sugiere activación mastocitaria.', d: true, n: 'La triptasa sérica se usa para apoyar el diagnóstico de anafilaxia. [[K7 s. 2353]]' },
    { t: 'La inhibición de la ECA acelera la degradación de la bradicinina.', d: false, n: 'Como la ECA inactiva la bradicinina, su inhibición puede provocar la acumulación de bradicinina. [[K7 s. 2355]]' },
    { t: 'Los síntomas de la anafilaxia por látex pueden comenzar más de una hora después del primer contacto.', d: true, n: 'El retraso puede llevar a atribuir erróneamente la reacción a un fármaco o a un hemoderivado. [[K7 s. 2360]]' },
    { t: 'En la reacción anafilactoide a la protamina pueden coincidir hipertensión pulmonar e hipotensión sistémica.', d: true, n: 'Esta combinación es un cuadro distinto de la hipotensión por vasodilatación que la protamina causa con mayor frecuencia. [[K7 s. 2361]]' },
  ],
};
SAYFALAR['dersler/klinik/27c'] = {
  grup: 'dersler', eyebrow: 'Anestesia clínica · Capítulo 27 · Lección 27c',
  baslik: 'Conciencia intraoperatoria, pérdida visual posoperatoria (PVP), parada cardiaca durante la anestesia espinal y anafilaxia',
  lede: '¿Qué le preguntaría a un paciente que dice recordar la operación? ¿Cómo modificaría su actuación si el pulso se enlenteciera durante la anestesia espinal o apareciera broncoespasmo tras la inducción?',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">
<button type="button" data-scroll="kl27c-fark">Conciencia</button>
<button type="button" data-scroll="kl27c-kornea">Córnea</button>
<button type="button" data-scroll="kl27c-povl">Pérdida visual</button>
<button type="button" data-scroll="kl27c-spinal">Parada en raquianestesia</button>
<button type="button" data-scroll="kl27c-isitme">Audición</button>
<button type="button" data-scroll="kl27c-tip">Hipersensibilidad</button>
<button type="button" data-scroll="kl27c-odem">Angioedema</button>
<button type="button" data-scroll="kl27c-ana">Anafilaxia</button>
<button type="button" data-scroll="kl27c-tetik">Desencadenantes</button>
<button type="button" data-scroll="kl27c-p1">Part I</button>
<button type="button" data-scroll="kl27c-p2">Part II</button>
<button type="button" data-scroll="kl27c-ozet">Resumen</button>
</nav>
<section class="wrap blk ders-sec kl27c-ders" id="kl27c-fark">
<h2>¿Qué se puede recordar durante la anestesia general?</h2>
<p class="intro">Percibir el entorno durante la parálisis sin poder manifestarlo es uno de los principales temores de los pacientes ante la anestesia general. [[K7 s. 2346]]</p>
<div class="viz"><div class="viz-head"><h3>¿Cómo pueden favorecer la conciencia intraoperatoria el orden de administración de los fármacos y el aporte del anestésico volátil?</h3></div>
<div data-viz="kl27c_fark"><p><b>Anestesia general.</b> Si el paciente recuerda algo ocurrido durante la anestesia general, revise el aporte del agente volátil, un posible fallo del vaporizador y el registro de administración de fármacos. [[K7 s. 2347–2348]]</p>
<p><b>Parálisis con conciencia.</b> Que el bloqueante neuromuscular se haya administrado antes de la inducción sugiere sobre todo un error de etiquetado y de administración de fármacos. [[K7 s. 2347]]</p>
<p><b>Sedación.</b> Durante la sedación en cuidados anestésicos monitorizados puede conservarse la percepción; antes del procedimiento debe aclararse la expectativa del paciente. [[K7 s. 2347]]</p></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Los medios de comunicación han contribuido a extender este temor. [[K7 s. 2346]] Tras un episodio de conciencia intraoperatoria involuntaria pueden aparecer síntomas que van desde una ansiedad leve hasta el trastorno de estrés postraumático. [[K7 s. 2346]] En la visita posoperatoria se puede preguntar por trastornos del sueño, pesadillas y dificultades en la vida social. [[K7 s. 2346]]</p>
<h3>¿Con qué denominador deben leerse las cifras?</h3>
<ul>
<li><b>Expedientes cerrados.</b> Es difícil medir la frecuencia real. [[K7 s. 2346]] Alrededor del 2% de los expedientes de reclamación cerrados de la base de datos de la ASA se refieren a conciencia intraoperatoria. [[K7 s. 2346–2347]] En los registros del NHS de Inglaterra, de 93 reclamaciones relacionadas entre 1995 y 2007, 19 correspondían a parálisis con conciencia. [[K7 s. 2347]]</li>
<li><b>Tipo de cirugía.</b> Las intervenciones que más se asocian a la conciencia intraoperatoria son las de cirugía por traumatismo grave, cirugía obstétrica y cirugía cardiaca mayor. [[K7 s. 2347]] A veces el paciente solo tolera una anestesia superficial, lo que puede explicar la conciencia intraoperatoria. [[K7 s. 2347]] En estudios antiguos, la tasa de recuerdo de la operación en cirugía de traumatismo mayor llegó al 43%. [[K7 s. 2347]] Se han descrito tasas de conciencia intraoperatoria del 1,5% en cirugía cardiaca y del 0,4% en cesáreas. [[K7 s. 2347]]</li>
<li><b>Lo que vivió el paciente.</b> En aproximadamente el 20% de los 79 expedientes reunidos por la ASA hasta 1999, el paciente estaba paralizado y despierto. [[K7 s. 2347]] El resto de las reclamaciones se refiere al recuerdo de sucesos bajo anestesia general. [[K7 s. 2347]] Posteriormente se añadieron 71 casos más a la base de datos. [[K7 s. 2347]]</li>
</ul>
<h3>Distinga primero la causa y la expectativa</h3>
<ul>
<li><b>Fármaco y equipo.</b> La mayoría de los expedientes de parálisis con conciencia se atribuyeron a un error de etiquetado o en el orden de administración, como administrar el relajante muscular antes de la inducción. [[K7 s. 2347]] El aporte insuficiente de anestésico inhalado por un fallo del vaporizador es también una causa específica. [[K7 s. 2347]]</li>
<li><b>Requerimientos.</b> El consumo prolongado de sustancias puede aumentar el requerimiento anestésico y, si no se compensa, puede aparecer conciencia intraoperatoria. [[K7 s. 2347]] Las reclamaciones por recuerdo fueron más frecuentes en mujeres que recibieron anestesia general sin agente volátil. [[K7 s. 2347]]</li>
<li><b>Consentimiento.</b> Algunos clínicos explican en el consentimiento de la anestesia general la posibilidad de recuerdo y las medidas que tomarán para reducirla. [[K7 s. 2347]] Esta conversación es especialmente útil en las intervenciones que más se asocian a la conciencia intraoperatoria. [[K7 s. 2347]]</li>
<li><b>Sedación.</b> En la anestesia local o regional, hable de antemano con el paciente sobre lo que desea oír o recordar. [[K7 s. 2347]] Con sedación moderada o cuidados anestésicos monitorizados cabe esperar que se perciba el entorno. [[K7 s. 2347]] En cambio, un paciente que quiere observar el procedimiento y mantener el control puede sentirse incómodo si la sedación borra sus recuerdos. [[K7 s. 2347]]</li>
</ul>
<h3>Prevención durante la operación y entrevista posterior</h3>
<p>Administre el agente volátil en un nivel que produzca amnesia. [[K7 s. 2347]] Si no se alcanza ese nivel, puede considerarse una benzodiazepina, escopolamina o ambas. [[K7 s. 2347–2348]] El movimiento del paciente puede indicar profundidad anestésica insuficiente. [[K7 s. 2348]] Si dispone de ellas, registre las concentraciones de gas anestésico al final de la espiración y las dosis de fármacos amnésicos administradas. [[K7 s. 2348]]</p>
<p>El índice biespectral (BIS) y otros monitores similares pueden ayudar. [[K7 s. 2348]] En ensayos aleatorizados, el BIS no redujo la incidencia de conciencia intraoperatoria en comparación con el uso de una concentración adecuada de agente volátil. [[K7 s. 2348]]</p>
<p>En la visita posoperatoria, si el paciente recuerda un suceso, permítale describir la experiencia con detalle y con sus propias palabras, muestre empatía, responda a sus preguntas y derívelo a asesoramiento psicológico si es necesario. [[K7 s. 2348]] La mayoría de los pacientes que comunicaron su experiencia al registro norteamericano de conciencia intraoperatoria no quedó satisfecha con la forma en que se atendió su inquietud. [[K7 s. 2348]]</p>
</section>
<section class="wrap blk ders-sec kl27c-ders" id="kl27c-kornea">
<h2>¿Cómo se protege la superficie ocular?</h2>
<p class="intro">La lesión ocular perioperatoria más frecuente es la abrasión corneal, que suele ser transitoria. [[K7 s. 2348]]</p>
<div class="viz"><div class="viz-head"><h3>¿Cuándo y cómo protege los párpados?</h3></div>
<div data-viz="kl27c_goz"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>En la serie de la ASA, las reclamaciones por abrasión corneal son pocas. [[K7 s. 2348]] Solo en el 20% de estos expedientes se identificó una causa y en el 16% se notificó daño permanente. [[K7 s. 2348]] En los expedientes de ceguera relacionada con el movimiento del paciente en cirugía oftálmica hay sucesos tanto bajo anestesia general como durante cuidados anestésicos monitorizados. [[K7 s. 2348]]</p>
<ul>
<li><b>Inducción y traslado.</b> Tras la pérdida de conciencia y antes de la intubación, cierre los párpados con seguridad con cinta o un apósito adhesivo transparente. [[K7 s. 2348]] Evite que la mascarilla de oxígeno, los campos, las líneas y las almohadillas toquen los ojos. [[K7 s. 2348]] Preste especial atención a este contacto durante los cuidados anestésicos monitorizados, durante el traslado y en posiciones distintas del decúbito supino. [[K7 s. 2348]]</li>
<li><b>Cirugía ocular.</b> En la anestesia general, logre la profundidad que impida el movimiento y, en la mayoría de los casos, la relajación muscular. [[K7 s. 2348]] En los cuidados anestésicos monitorizados, explique al paciente el peligro de moverse. [[K7 s. 2348]] Para que pueda colaborar, solo puede administrarse una sedación mínima. [[K7 s. 2348]]</li>
<li><b>Despertar y seguimiento.</b> La pomada lubricante que queda en el ojo puede causar visión borrosa y esta, el deseo de frotarse el ojo. [[K7 s. 2348–2349]] El libro cita como tratamiento inicial de la abrasión un anestésico tópico, profilaxis antibiótica y gotas lubricantes. [[K7 s. 2349]] La mayoría de las abrasiones cicatrizan en 72 horas. [[K7 s. 2349]] Si la cicatrización se retrasa o las molestias aumentan, se precisa una valoración oftalmológica. [[K7 s. 2349]]</li>
</ul>
</section>
<section class="wrap blk ders-sec kl27c-ders" id="kl27c-povl">
<h2>Pérdida visual posoperatoria (PVP)</h2>
<p class="intro">La pérdida que va desde la reducción de la agudeza visual hasta la ceguera total se ha notificado sobre todo tras la circulación extracorpórea, la disección radical del cuello y la cirugía de columna en decúbito prono. [[K7 s. 2349]]</p>
<div class="viz"><div class="viz-head"><h3>Examine la relación entre ojo y abdomen en el paciente en decúbito prono</h3></div>
<div data-viz="kl27c_pron"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>La <b>neuropatía óptica isquémica (NOI)</b> es la causa más frecuente de pérdida visual posoperatoria. [[K7 s. 2349]] En 83 de los 93 casos enviados al registro de pérdida visual de la ASA, la causa se identificó como NOI. [[K7 s. 2349]] Los síntomas suelen estar presentes en cuanto el paciente despierta, pero se han notificado incluso 12 días después de la operación. [[K7 s. 2349]]</p>
<ul>
<li><b>Sustrato vascular.</b> En los casos notificados llaman la atención los antecedentes de hipertensión, diabetes, enfermedad arterial coronaria y tabaquismo. [[K7 s. 2349]] Esto sugiere que pueden intervenir alteraciones vasculares previas a la operación. [[K7 s. 2349]]</li>
<li><b>Aporte de oxígeno.</b> En la cirugía de columna, la hipotensión controlada y la anemia se han asociado con NOI porque pueden reducir el aporte de oxígeno. [[K7 s. 2349]] En los pacientes con instrumentación se halló relación entre NOI y una duración de la operación superior a 6 h y una pérdida de sangre superior a 1 L. [[K7 s. 2349]]</li>
<li><b>Retorno venoso.</b> Permanecer en decúbito prono o cabeza abajo y la compresión abdominal pueden dificultar el drenaje venoso, y en estas posiciones una operación prolongada puede contribuir al riesgo. [[K7 s. 2349]] En Trendelenburg, el aumento de la presión venosa puede reducir el flujo sanguíneo del nervio óptico. [[K7 s. 2349]] También se ha visto NOI en casos con la cabeza fijada con clavos craneales y sin presión sobre los ojos. [[K7 s. 2349]]</li>
<li><b>Límites de la prevención.</b> Es difícil evitar todos los riesgos. [[K7 s. 2349]] Pueden limitarse el grado y la duración de la hipotensión controlada y puede considerarse la transfusión en el paciente de riesgo con anemia grave. [[K7 s. 2349]] Si el riesgo es alto, hable con el cirujano sobre la posibilidad de una intervención por etapas para acortar el tiempo ininterrumpido de operación. [[K7 s. 2349]]</li>
<li><b>Otras causas.</b> La hipoperfusión profunda o la carga embólica pueden producir ceguera cortical, con una probabilidad de recuperación mayor que en otras causas de pérdida visual perioperatoria. [[K7 s. 2349]] También deben considerarse el glaucoma de ángulo cerrado, la embolia cortical o retiniana y el síndrome de encefalopatía posterior reversible (PRES). [[K7 s. 2350]] El PRES se asocia con edema cerebral en las regiones parietooccipitales. [[K7 s. 2350]] La pérdida visual de nueva aparición exige una valoración urgente. [[K7 s. 2350]]</li>
</ul>
</section>
<section class="wrap blk ders-sec kl27c-ders" id="kl27c-spinal">
<h2>Si el pulso y la presión descienden a la vez en la anestesia espinal</h2>
<p class="intro">En una anestesia espinal de apariencia rutinaria, la parada súbita es rara, pero la bradicardia y la hipotensión progresivas previas a la parada ofrecen una oportunidad de intervenir. [[K7 s. 2350]]</p>
<div class="viz"><div class="viz-head"><h3>Con un bloqueo que alcanza T4, la frecuencia cardiaca y la presión descienden juntas</h3></div>
<div data-viz="kl27c_spinal"><p><b>Aviso precoz.</b> El descenso progresivo de la presión junto con la frecuencia cardiaca es la evolución descrita antes de la parada. [[K7 s. 2350]]</p>
<p><b>Bradicardia.</b> La atropina precoz puede cortar el círculo de bradicardia cada vez más grave. [[K7 s. 2350]]</p>
<p><b>Hipotensión.</b> El libro describe dosis escalonadas de efedrina, adrenalina u otros fármacos vasoactivos para la hipotensión. [[K7 s. 2350]]</p>
<p><b>Parada.</b> En este cuadro de parada durante la anestesia espinal, K7 refiere atropina y adrenalina a dosis plenas de reanimación sin demora, junto con ventilación y RCP. [[K7 s. 2350]]</p></div><p class="viz-cap" aria-live="polite"></p></div>
<div class="card"><h3>Caso clínico · 14 expedientes cerrados</h3>
<p>En la primera serie, la edad media de los pacientes era de 36 años y su estado físico, ASA I–II. [[K7 s. 2350]] A pesar de las dosis adecuadas de anestésico local, el bloqueo había alcanzado el nivel T4 antes de la parada. [[K7 s. 2350]] Entre la inducción espinal y la parada transcurrieron en promedio 36 minutos y en todos los casos la frecuencia cardiaca y la presión arterial habían descendido progresivamente antes. [[K7 s. 2350]] Inmediatamente antes de la parada, lo más frecuente fueron bradicardia, hipotensión y cianosis. [[K7 s. 2350]]</p>
<p>Se aplicaron soporte ventilatorio, efedrina, atropina, reanimación cardiopulmonar y adrenalina. [[K7 s. 2350]] La reanimación duró en promedio 10,9 minutos, 10 pacientes quedaron en coma y los 4 que recuperaron la conciencia presentaron un déficit neurológico importante. [[K7 s. 2350]]</p>
</div>
<p>En el primer análisis se pensó que los sedantes podían contribuir mediante insuficiencia respiratoria e hipercapnia. [[K7 s. 2350]] El estudio posterior señaló que la relación con la sedación era débil y que el tono vagal sin oposición bajo un bloqueo simpático extenso producía la bradicardia profunda. [[K7 s. 2350]] La corrección rápida de la bradicardia y la hipotensión puede reducir la probabilidad de progresión a bradicardia grave, bloqueo cardiaco completo o parada. [[K7 s. 2350]]</p>
</section>
<section class="wrap blk ders-sec kl27c-ders" id="kl27c-isitme">
<h2>Si la audición disminuye tras la operación</h2>
<p class="intro">La pérdida auditiva perioperatoria suele ser transitoria y puede pasar inadvertida. [[K7 s. 2351]]</p>
<div class="viz"><div class="viz-head"><h3>Del orificio dural al oído interno: vía posible según los antecedentes</h3></div>
<div data-viz="kl27c_isitme"><p><b>Punción dural.</b> Si la pérdida auditiva en frecuencias bajas persiste tras una punción dural, el parche hemático epidural puede aliviar los síntomas. [[K7 s. 2351]]</p>
<p><b>Anestesia general.</b> Además del barotraumatismo y el daño vascular, investigue la exposición a fármacos como los aminoglucósidos o los diuréticos de asa. [[K7 s. 2351]]</p></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Tras una punción dural, hasta el 50% de los pacientes pueden presentar pérdida auditiva en frecuencias bajas. [[K7 s. 2351]] Una posible causa es la fuga de líquido cefalorraquídeo (LCR) y, si persiste la hipoacusia, un parche hemático epidural puede proporcionar alivio. [[K7 s. 2351]]</p>
<p>La pérdida tras la anestesia general es menos predecible. [[K7 s. 2351]] Se consideran el barotraumatismo del oído medio, el daño vascular o la ototoxicidad farmacológica. [[K7 s. 2351]] Los aminoglucósidos, los diuréticos de asa, los antiinflamatorios no esteroideos y los antineoplásicos figuran entre los ejemplos de ototóxicos. [[K7 s. 2351]]</p>
</section>
<section class="wrap blk ders-sec kl27c-ders" id="kl27c-tip">
<h2>En la hipersensibilidad, ¿qué vía inmunitaria está activa?</h2>
<p class="intro">La hipersensibilidad es una respuesta inmunitaria exagerada al encuentro con un antígeno en una persona previamente sensibilizada. [[K7 s. 2351]]</p>
<div class="viz"><div class="viz-head"><h3>Mecanismo celular de los cuatro tipos de reacción</h3></div>
<div data-viz="kl27c_tip"><p><b>Tipo I.</b> En la urticaria inmediata, el antígeno puede unir moléculas de IgE vecinas sobre el mastocito y desencadenar la liberación de mediadores. [[K7 s. 2351–2353]]</p>
<p><b>Tipo II.</b> La reacción hemolítica transfusional es un ejemplo de reacción citotóxica dirigida a la superficie celular. [[K7 s. 2351]]</p>
<p><b>Tipo III.</b> Como en la enfermedad del suero, los inmunocomplejos que precipitan pueden dañar el tejido mediante el complemento y los neutrófilos. [[K7 s. 2351–2352]]</p>
<p><b>Tipo IV.</b> La dermatitis de contacto es uno de los ejemplos de reacción celular tardía. [[K7 s. 2352]]</p></div><p class="viz-cap" aria-live="polite"></p></div>
<p>El alérgeno puede ser una proteína, un polipéptido o una molécula más pequeña. [[K7 s. 2351]] La sustancia que inicia la respuesta es a veces el compuesto original y a veces su metabolito o producto de degradación. [[K7 s. 2351]] El encuentro con el antígeno puede producirse por las vías respiratoria y digestiva, en el ojo o en la piel. [[K7 s. 2351]] Las administraciones previas intravenosas, intramusculares y peritoneales son también vías de exposición. [[K7 s. 2351]] Un único alérgeno como el látex puede causar reacciones de distintos tipos. [[K7 s. 2351]]</p>
<ul>
<li><b>Tipo I · Inmediato.</b> El antígeno establece puentes entre moléculas de IgE sobre el mastocito y se liberan mediadores inflamatorios. [[K7 s. 2351]] La atopia, la urticaria, el angioedema y la anafilaxia son ejemplos de este grupo. [[K7 s. 2352]]</li>
<li><b>Tipo II · Citotóxico.</b> La IgG que se une al antígeno de superficie celular fija C1, activa la vía clásica del complemento y puede producirse lisis celular. [[K7 s. 2351]] La reacción hemolítica transfusional, la anemia hemolítica autoinmune y la trombocitopenia inducida por heparina se incluyen en este grupo. [[K7 s. 2351–2352]]</li>
<li><b>Tipo III · Inmunocomplejos.</b> Los complejos de antígeno con IgG o IgM se depositan en el tejido y activan el complemento. [[K7 s. 2351]] Los neutrófilos atraídos por factores quimiotácticos liberan enzimas lisosomales y productos tóxicos que dañan el tejido. [[K7 s. 2351–2352]] La reacción de Arthus, la enfermedad del suero y la neumonitis aguda por hipersensibilidad son ejemplos. [[K7 s. 2352]]</li>
<li><b>Tipo IV · Tardío.</b> Los linfocitos T CD4+ sensibilizados en un encuentro previo median la respuesta celular. [[K7 s. 2352]] La dermatitis de contacto, la respuesta de tipo tuberculínico y la neumonitis crónica por hipersensibilidad pertenecen a este grupo. [[K7 s. 2352]] Este tipo de reacción se observa también en la tuberculosis, la histoplasmosis, la esquistosomiasis y algunas enfermedades autoinmunes. [[K7 s. 2352]]</li>
</ul>
<h3>Del primer encuentro a la reexposición</h3>
<p>En la persona sensible, el primer encuentro provoca la liberación de linfocinas por los linfocitos T CD4+ y los linfocitos B específicos se transforman en células plasmáticas. [[K7 s. 2352]] El extremo Fc de la IgE específica producida se une a los receptores de alta afinidad de los mastocitos tisulares y de los basófilos circulantes. [[K7 s. 2352]]</p>
<p>Cuando el mismo antígeno vuelve a llegar, une los extremos Fab de moléculas de IgE vecinas. [[K7 s. 2353]] En el mastocito, junto con la degranulación, se liberan mediadores lipídicos y citocinas adicionales. [[K7 s. 2353]] Entre los productos liberados figuran la histamina, la triptasa, las carboxipeptidasas y, entre los proteoglucanos, la heparina y el sulfato de condroitina. [[K7 s. 2353]] Una triptasa sérica elevada con hallazgos compatibles indica activación del mastocito y es la prueba de elección para confirmar la anafilaxia. [[K7 s. 2353]]</p>
<p>En el esquema del libro sobre el mecanismo, una molécula pequeña de fármaco puede unirse a un transportador como la albúmina y participar en la respuesta de anticuerpos mediante el macrófago. [[K7 s. 2354]] La prednisona se muestra en el punto donde suprime el desarrollo de las células productoras de anticuerpos. [[K7 s. 2354]] La isoprenalina, la teofilina, la adrenalina y el cromoglicato pueden suprimir en parte la liberación de mediadores, y los antihistamínicos una parte de la respuesta del órgano diana. [[K7 s. 2354]] Las cininas, los leucotrienos, las prostaglandinas, la serotonina y el factor activador de plaquetas liberados participan también en la respuesta del órgano diana. [[K7 s. 2354]]</p>
</section>
<section class="wrap blk ders-sec kl27c-ders" id="kl27c-odem">
<h2>Decisión sobre la vía aérea en la urticaria y el angioedema</h2>
<p class="intro">El angioedema que afecta a la mucosa de la faringe o la laringe puede estrechar la vía aérea con rapidez y es una causa frecuente de aviso al equipo de anestesia en urgencias. [[K7 s. 2355]]</p>
<div class="viz"><div class="viz-head"><h3>Tras la vía aérea: ¿cinina o mastocito? (Figura 54–8)</h3></div>
<div data-viz="kl27c_odem"><p><b>Signos de activación mastocitaria.</b> Asegure la vía aérea si es necesario y, ante signos de activación mastocitaria, retire el posible desencadenante y valore la adrenalina y el soporte con líquidos. [[K7 s. 2356]]</p>
<p><b>Déficit de C1-INH.</b> Si se sospecha un déficit del inhibidor de C1, destacan el reemplazo de C1-INH y las opciones dirigidas al receptor de bradicinina o a la calicreína. [[K7 s. 2355–2356]]</p>
<p><b>Inhibidor de la ECA / ARA-II.</b> En el ataque asociado a un inhibidor de la ECA o a un antagonista de los receptores de la angiotensina II (ARA-II), se suspende el fármaco responsable y se maneja la vía aérea según las necesidades del paciente. [[K7 s. 2356]]</p></div><p class="viz-cap" aria-live="polite"></p></div>
<div class="viz"><div class="viz-head"><h3>Corte de la vía aérea superior en el angioedema</h3></div><div data-viz="kl27c_odem_resim"></div><p class="viz-cap" aria-live="polite">Lengua edematosa, paladar blando, epiglotis y glotis estrechada. [[K7 s. 2355]]</p></div>
<p>La respuesta atópica de tipo I afecta sobre todo a la piel o a las vías respiratorias; sus ejemplos son la rinitis alérgica, la dermatitis atópica y el asma alérgica. [[K7 s. 2354]] La reacción leve no atópica puede verse como urticaria en la piel, la de gravedad moderada como angioedema bajo la piel y la reacción grave y generalizada como anafilaxia con riesgo vital. [[K7 s. 2354–2355]]</p>
<p>La placa de urticaria es de bordes netos y muy pruriginosa, con el borde rojo y elevado y el centro pálido. [[K7 s. 2355]] En el angioedema, la dilatación de los vasos subcutáneos y el aumento de la permeabilidad producen una hinchazón profunda que no deja fóvea. [[K7 s. 2355]] En la afectación extensa puede pasar fuera de los vasos una cantidad importante de líquido. [[K7 s. 2355]]</p>
<ul>
<li><b>Si hay signos de activación mastocitaria.</b> La urticaria, el prurito, el enrojecimiento, la hipotensión o la sensación de desvanecimiento apoyan esta vía. [[K7 s. 2356]] Identifique y retire el desencadenante, como un fármaco, un antiinflamatorio no esteroideo, un contraste o el látex. [[K7 s. 2356]] El esquema del libro incluye acceso venoso, adrenalina, líquidos IV, salbutamol inhalado, antihistamínicos y glucocorticoides. [[K7 s. 2356]]</li>
<li><b>Si el inhibidor de C1 es insuficiente.</b> La insuficiencia del inhibidor de C1 funcional (C1-INH) puede causar angioedema hereditario. [[K7 s. 2355]] El icatibant bloquea el receptor de bradicinina, el reemplazo de C1-INH reduce la síntesis de cininas y la ecalantida, un inhibidor de la calicreína, reduce la producción de bradicinina. [[K7 s. 2355]] El esquema ofrece icatibant 30 mg por vía subcutánea, proteína de reemplazo de C1-INH 20 U/kg y ecalantida 30 mg por vía subcutánea. [[K7 s. 2356]] Cuando no se dispone de reemplazo, se ha notificado éxito con plasma fresco congelado, aunque se señala que en teoría podría agravar el ataque. [[K7 s. 2356]]</li>
<li><b>Si interviene un inhibidor de la ECA o un antagonista de los receptores de la angiotensina II.</b> La ECA inactiva normalmente la bradicinina, por lo que su inhibición puede producir acumulación de bradicinina y angioedema. [[K7 s. 2355]] Se suspende el fármaco responsable. [[K7 s. 2356]] En este mecanismo pueden usarse adrenalina, antihistamínicos y glucocorticoides, aunque su eficacia no está demostrada. [[K7 s. 2356]] Si se piensa en la contribución de la inhibición de la ECA, puede administrarse plasma fresco congelado para aumentar el nivel de ECA. [[K7 s. 2355]] La mejoría con plasma o con reemplazo de C1-INH se basa en casos notificados. [[K7 s. 2356]]</li>
</ul>
<aside class="note plain"><b>Nota del Atlas.</b> En el esquema del libro sobre el angioedema, si no hay reemplazo de C1-INH se indica duplicar la dosis de «andrógeno o fibrinolítico». [[K7 s. 2356]] La expresión «fibrinolítico» es errónea; el grupo usado en el angioedema hereditario son los antifibrinolíticos (p. ej., el ácido tranexámico).</aside>
</section>
<section class="wrap blk ders-sec kl27c-ders" id="kl27c-ana">
<h2>¿Cómo se reconoce y se trata la anafilaxia?</h2>
<p class="intro">En una persona sensibilizada, minutos después del encuentro con el antígeno específico puede aparecer una dificultad respiratoria aguda, un shock circulatorio o ambos. [[K7 s. 2356]]</p>
<div class="viz"><div class="viz-head"><h3>¿Cómo provocan los mediadores el estrechamiento de la vía aérea y la dilatación vascular?</h3></div>
<div data-viz="kl27c_ana"><p><b>Vía aérea superior.</b> El edema de la vía aérea superior puede progresar hasta la asfixia. [[K7 s. 2356–2357]]</p>
<p><b>Vía aérea inferior.</b> La contracción mediada por el receptor H1 y el edema mucoso limitan el paso del aire. [[K7 s. 2357]]</p>
<p><b>Circulación.</b> Si la hipoxemia arterial acompaña a la hipoperfusión coronaria, pueden aparecer isquemia y arritmia. [[K7 s. 2357]]</p></div><p class="viz-cap" aria-live="polite"></p></div>
<p>La reacción de tipo I mediada por IgE frente a un antibiótico es un ejemplo de este cuadro. [[K7 s. 2356]] La muerte puede deberse a la asfixia o a un shock circulatorio irreversible. [[K7 s. 2356]] La frecuencia estimada de anafilaxia durante la anestesia es de un caso por cada 3.500–20.000 anestesias. [[K7 s. 2356]] En el estudio de 789 casos que incluía reacciones anafilácticas y anafilactoides, las fuentes más frecuentes fueron los bloqueantes neuromusculares (58%), el látex (17%) y los antibióticos (15%). [[K7 s. 2356]]</p>
<h3>Lea los hallazgos por órganos y sistemas</h3>
<ul>
<li><b>Circulación.</b> Pueden verse hipotensión, taquicardia y arritmia. [[K7 s. 2357]] La fuga de líquido hacia la piel y las vísceras produce hipovolemia, y la dilatación de las arteriolas, un descenso de la resistencia vascular sistémica. [[K7 s. 2357]] La hipoperfusión coronaria y la hipoxemia arterial favorecen la isquemia miocárdica y la arritmia. [[K7 s. 2357]] Los leucotrienos y las prostaglandinas pueden causar también espasmo coronario. [[K7 s. 2357]] En el shock prolongado progresa la acidosis láctica y se produce daño isquémico en los órganos vitales. [[K7 s. 2357]]</li>
<li><b>Respiración.</b> El edema de la faringe, la laringe y la tráquea estrecha la vía aérea superior; el broncoespasmo y el edema de la mucosa, la inferior. [[K7 s. 2357]] La tos, la disnea, el edema pulmonar, el edema de laringe y la hipoxia pueden acompañar al cuadro. [[K7 s. 2357]]</li>
<li><b>Piel.</b> Pueden verse urticaria, edema facial y prurito. [[K7 s. 2357]] Bajo anestesia general llaman la atención sobre todo la hipotensión, el broncoespasmo y la urticaria. [[K7 s. 2357]]</li>
</ul>
<h3>De un mediador a varios hallazgos</h3>
<p>La histamina, los leucotrienos, la calicreína de los basófilos (BK-A) y el factor activador de plaquetas aumentan la permeabilidad vascular y contribuyen a la contracción del músculo liso. [[K7 s. 2356–2357]] El efecto de la histamina a través del receptor H1 contrae el músculo liso bronquial. [[K7 s. 2357]] La estimulación H2 se asocia con vasodilatación, secreción de moco, taquicardia y aumento de la fuerza de contracción miocárdica. [[K7 s. 2357]]</p>
<p>La BK-A libera bradicinina a partir del cininógeno y así se producen dilatación vascular, aumento de la permeabilidad y contracción del músculo liso. [[K7 s. 2357]] La activación del factor de Hageman puede iniciar la coagulación intravascular. [[K7 s. 2357]] Los factores quimiotácticos de eosinófilos y neutrófilos y el leucotrieno B4 atraen células inflamatorias a la zona y el daño tisular puede aumentar. [[K7 s. 2357]]</p>
<h3>¿Cómo se desarrolla el mismo cuadro sin IgE?</h3>
<p>El libro denomina <i>anafilactoides</i> las reacciones que cursan con hallazgos similares sin interacción IgE-antígeno. [[K7 s. 2351]] La activación del complemento, directa o mediante IgG, puede llevar a la liberación de mediadores similares. [[K7 s. 2351]] Un fármaco también puede liberar histamina directamente del mastocito; la urticaria tras una dosis alta de sulfato de morfina es un ejemplo. [[K7 s. 2357]] Ambos cuadros suelen ser indistinguibles en la clínica y ambos ponen en peligro la vida. [[K7 s. 2357–2358]]</p>
<h3>Tratamiento agudo en K7 · Tabla 54–8</h3>
<div class="viz"><div class="viz-head"><h3>Pasos del tratamiento agudo y equipo utilizado</h3></div>
<div data-viz="kl27c_tedavi"><p><b>Exposición.</b> La triptasa sérica apoya el diagnóstico y el tratamiento se inicia de inmediato según la gravedad de la reacción. [[K7 s. 2358]]</p>
<p><b>Adrenalina.</b> El libro vincula la elección de la dosis y la vía de administración con la gravedad de la reacción, y en el adulto puede ser necesaria una perfusión de adrenalina. [[K7 s. 2358–2359]]</p>
<p><b>Soporte.</b> La tabla del tratamiento agudo del libro incluye, junto con la valoración de la vía aérea, un bolo de líquido intravenoso. [[K7 s. 2358]]</p>
<p><b>Tratamiento complementario.</b> K7 enumera los antihistamínicos y los corticoides después de la adrenalina, el oxígeno y el soporte de la vía aérea y de líquidos. [[K7 s. 2358–2359]]</p></div><p class="viz-cap" aria-live="polite"></p></div>
<div class="viz"><div class="viz-head"><h3>Disposición del equipo en el tratamiento agudo de la anafilaxia</h3></div><div data-viz="kl27c_tedavi_resim"></div><p class="viz-cap" aria-live="polite">Suspensión del desencadenante, oxígeno al 100%, líquidos a presión, adrenalina y fármacos complementarios. [[K7 s. 2358–2359]]</p></div>
<p>El tratamiento se inicia de inmediato y la vía y la dosis de adrenalina se eligen según la gravedad de la reacción. [[K7 s. 2358–2359]]</p>
<ul>
<li><b>Exposición y oxígeno.</b> Suspenda la administración del fármaco responsable y administre oxígeno al 100%. [[K7 s. 2358]]</li>
<li><b>Adrenalina y circulación.</b> La tabla de K7 da para la adrenalina un intervalo de 0,01–0,5 mg IV o IM. [[K7 s. 2358]] En el adulto puede ser necesaria una perfusión de 1–5 microgramos/min. [[K7 s. 2359]] Valore la necesidad de intubación y administre un bolo de líquido intravenoso. [[K7 s. 2358]]</li>
<li><b>Fármacos complementarios.</b> En la tabla de K7 figuran difenhidramina 50–75 mg IV y ranitidina 150 mg IV. [[K7 s. 2358]] Las opciones de esteroide son hidrocortisona, como máximo 200 mg IV, o metilprednisolona 1–2 mg/kg. [[K7 s. 2359]]</li>
</ul>
<aside class="note plain"><b>Nota del Atlas.</b> El libro enumera las dosis IV e IM de la adrenalina en un intervalo común y la ranitidina como 150 mg IV. [[K7 s. 2358–2359]] En las recomendaciones actuales, la dosis IM en el adulto es de 0,5 mg y la dosis IV bajo anestesia es un bolo titulado de 50 microgramos; la dosis IV de ranitidina era de 50 mg y el fármaco se retiró del mercado en 2020.</aside>
</section>
<section class="wrap blk ders-sec kl27c-ders" id="kl27c-tetik">
<h2>¿Qué desencadenante sugiere la historia de exposición?</h2>
<p class="intro">La verdadera anafilaxia a los anestésicos es rara y el libro señala que las reacciones anafilactoides son más frecuentes. [[K7 s. 2359]]</p>
<div class="viz"><div class="viz-head"><h3>Proporción, frecuencia y momento de inicio de los desencadenantes</h3></div>
<div data-viz="kl27c_tetik"><p><b>Relajante muscular.</b> Se ha propuesto la posibilidad de sensibilización por iones de amonio presentes en otros productos, incluso en quien recibe un relajante muscular por primera vez. [[K7 s. 2359]]</p>
<p><b>Látex.</b> Una reacción que comienza más de una hora después del primer contacto con látex puede atribuirse erróneamente a fármacos o hemoderivados. [[K7 s. 2360]]</p>
<p><b>Vancomicina.</b> Además del enrojecimiento y la hipotensión durante la perfusión de vancomicina, existe la posibilidad de una anafilaxia verdadera. [[K7 s. 2361]]</p></div><p class="viz-cap" aria-live="polite"></p></div>
<p>El sexo femenino, la atopia, las alergias conocidas y las exposiciones anestésicas previas se han asociado con hipersensibilidad. [[K7 s. 2359]] Durante la anamnesis, es importante preguntar tanto por los fármacos usados antes como por los procedimientos repetidos y los contactos de la vida diaria. [[K7 s. 2359–2360]]</p>
<h3>Causas en K7 · Tabla 54–7</h3>
<ul>
<li><b>Polipéptidos y alérgenos naturales.</b> Son ejemplos los venenos de abejas y otros himenópteros, de hormigas de fuego, de serpientes y de medusas, el polen, el moho, la caspa animal y el látex. [[K7 s. 2358]] Entre los alimentos se citan el cacahuete, la leche, el huevo, los productos del mar y los cereales. [[K7 s. 2358]]</li>
<li><b>Productos biológicos.</b> Pueden ser responsables enzimas como la tripsina, la estreptocinasa, la quimopapaína y la asparaginasa, o sueros heterólogos como la antitoxina tetánica, la globulina antilinfocítica y el antiveneno. [[K7 s. 2358]] Los ejemplos de origen humano son la insulina, la corticotropina, la vasopresina y las proteínas del suero y del líquido seminal. [[K7 s. 2358]]</li>
<li><b>Hapteno y transportador.</b> La penicilina, la cefalosporina, la sulfonamida, el óxido de etileno, la clorhexidina y, entre los anestésicos locales, la procaína, se enumeran en este grupo. [[K7 s. 2358]]</li>
<li><b>Ejemplos anafilactoides.</b> En la tabla figuran sustancias poliiónicas como los medios de contraste radiológico y la polimixina B, la morfina, la petidina, el propofol, el tiopental, el rocuronio, la succinilcolina y el cisatracurio. [[K7 s. 2358]] También se citan las membranas sintéticas de diálisis, los antiinflamatorios no esteroideos, los sulfitos y benzoatos conservantes, la protamina, el dextrano y los esteroides. [[K7 s. 2358]] También se han notificado cuadros relacionados con el ejercicio e idiopáticos. [[K7 s. 2358]]</li>
</ul>
<h3>Cuando se notifica una reacción a un fármaco anestésico</h3>
<ul>
<li><b>Relajantes musculares.</b> La reacción alérgica ocurre en aproximadamente uno de cada 6.500 pacientes y muchos no habían recibido antes el agente responsable. [[K7 s. 2359]] Se ha propuesto que los iones de amonio terciarios o cuaternarios de medicamentos sin receta, cosméticos y alimentos pueden sensibilizar previamente a las personas susceptibles. [[K7 s. 2359]]</li>
<li><b>Hipnóticos y opioides.</b> Se ha notificado anafilaxia en uno de cada 60.000 con propofol y en uno de cada 30.000 con tiopental. [[K7 s. 2359]] La reacción alérgica al etomidato, la ketamina y las benzodiazepinas es extremadamente rara. [[K7 s. 2359]] Con los opioides, la liberación de histamina independiente de la respuesta inmunitaria es mucho más frecuente que la anafilaxia verdadera. [[K7 s. 2359]] No se espera que los anestésicos volátiles desencadenen anafilaxia. [[K7 s. 2359]]</li>
<li><b>Anestésicos locales.</b> La respuesta vasovagal, la toxicidad por inyección intravascular accidental o los efectos de la adrenalina absorbida o administrada por vía intravascular son más frecuentes que la anafilaxia verdadera. [[K7 s. 2359]] En los ésteres como la procaína y la benzocaína se ha descrito una respuesta mediada por IgE al ácido paraaminobenzoico, metabolito de estos anestésicos. [[K7 s. 2359]] En los agentes de tipo amida, la anafilaxia verdadera es muy rara y la reacción cruzada entre ellos parece baja. [[K7 s. 2359]] Se han atribuido algunas reacciones aparentemente anafilactoides a conservantes como los parabenos o el metilparabeno. [[K7 s. 2359]] <a href="#/dersler/farmakoloji/11a">Efecto y toxicidad de los anestésicos locales →</a></li>
</ul>
<h3>Reconozca el riesgo de alergia al látex antes de la operación</h3>
<p>El contacto con látex puede causar cuadros diversos, desde una dermatitis de contacto leve hasta anafilaxia con riesgo vital. [[K7 s. 2359]] Al retirar los productos de látex del entorno sanitario, la anafilaxia por látex durante la anestesia se ha vuelto mucho más rara. [[K7 s. 2359–2360]] En la mayoría de las reacciones graves se considera una respuesta de IgE directa a los polipéptidos del látex natural. [[K7 s. 2360]]</p>
<ul>
<li><b>Antecedentes cutáneos.</b> Las sustancias químicas añadidas durante la fabricación pueden causar dermatitis de contacto de tipo IV. [[K7 s. 2360]] Se ha propuesto que puede existir una relación entre haber tenido una dermatitis de contacto y la probabilidad de anafilaxia futura. [[K7 s. 2360]]</li>
<li><b>Contacto repetido.</b> La atopia y la exposición crónica aumentan el riesgo de sensibilización. [[K7 s. 2360]] Están en riesgo los profesionales sanitarios y los pacientes sometidos a sondajes vesicales repetidos o a enema de bario. [[K7 s. 2360]] La alergia al látex es claramente más frecuente en la espina bífida, la lesión medular y las anomalías genitourinarias congénitas. [[K7 s. 2360]] Se ha estimado que la anafilaxia por látex en niños es de aproximadamente uno por cada 10.000. [[K7 s. 2360]]</li>
<li><b>Entrevista.</b> Pregunte a todos los pacientes antes de la anestesia si han tenido síntomas alérgicos al contacto con látex. [[K7 s. 2360]] El mango, el kiwi, la castaña, el aguacate, la fruta de la pasión y el plátano pueden reaccionar de forma cruzada con el látex. [[K7 s. 2360]] Los polimorfismos de nucleótido único de IL-18 e IL-13 pueden influir en la sensibilidad y en la respuesta alérgica. [[K7 s. 2360]]</li>
<li><b>Momento.</b> Como los síntomas pueden empezar más de una hora después del primer contacto, el cuadro puede atribuirse erróneamente a un fármaco o a un hemoderivado. [[K7 s. 2360]] El tratamiento agudo es el mismo que en otras reacciones anafilácticas. [[K7 s. 2360]]</li>
<li><b>Preparación.</b> En el paciente sensibilizado, evite por completo el látex. [[K7 s. 2360]] Aunque se ha propuesto que los antagonistas H1 y H2 y los esteroides antes de la operación pueden dar una protección parcial, su uso es controvertido. [[K7 s. 2360]] Aunque la mayoría de los dispositivos no contienen látex, compruebe la etiqueta del fabricante y elija solo el producto del que se sepa que no contiene látex. [[K7 s. 2360]] Son ejemplos los guantes de polivinilo o neopreno, los tubos endotraqueales o mascarillas laríngeas de silicona y las mascarillas faciales de plástico. [[K7 s. 2360]]</li>
</ul>
<h3>En los antibióticos, ¿qué antecedente cambia la proporción?</h3>
<ul>
<li><b>Betalactámicos.</b> Una parte importante de las verdaderas alergias a fármacos en los pacientes quirúrgicos se debe a antibióticos como la penicilina y la cefalosporina. [[K7 s. 2360]] Mientras que se notifica reacción alérgica en el 1–4% de las administraciones de betalactámicos, el libro señala que el 0,004–0,015% de estas reacciones acaba en anafilaxia. [[K7 s. 2360–2361]] En la población general se notifica alergia a la penicilina de hasta el 2% y el 0,01% de las administraciones de penicilina acaba en anafilaxia. [[K7 s. 2361]]</li>
<li><b>Sensibilidad cruzada.</b> En la alergia a la penicilina, la sensibilidad cruzada a la cefalosporina se ha estimado en un 2–7% y se ha notificado hasta un 50% en quienes tienen antecedentes de anafilaxia por penicilina. [[K7 s. 2361]] Estas cifras probablemente sobrestiman la reacción cruzada mediada por IgE con algunas cefalosporinas estructuralmente distintas de la penicilina, como la cefazolina. [[K7 s. 2361]] La vancomicina, elegida como alternativa, puede suponer en algunos pacientes un riesgo mayor que la cefalosporina. [[K7 s. 2361]]</li>
<li><b>Sulfonamidas.</b> La alergia a las sulfonamidas es relativamente frecuente en los pacientes quirúrgicos. [[K7 s. 2361]] El libro cita, junto con los antibióticos sulfonamídicos, la furosemida, la hidroclorotiazida y el captopril, e indica que la reacción cruzada entre estos agentes es rara. [[K7 s. 2361]]</li>
<li><b>Vancomicina.</b> La vancomicina, de uso frecuente en la profilaxis quirúrgica, puede causar prurito intenso en la cabeza y la parte superior del tronco, enrojecimiento, eritema e hipotensión arterial. [[K7 s. 2361]] El libro denomina este cuadro de perfusión síndrome del «hombre rojo» o del «cuello rojo». [[K7 s. 2361]] En la hipotensión aislada, la liberación de histamina parece ser el mecanismo principal y la administración previa de antagonistas H1 y H2 puede prevenir la hipotensión incluso con una perfusión rápida. [[K7 s. 2361]] También puede producirse una verdadera reacción anafiláctica o anafilactoide a la vancomicina. [[K7 s. 2361]]</li>
<li><b>Protamina.</b> Lo más frecuente es la hipotensión por vasodilatación. [[K7 s. 2361]] En el cuadro anafilactoide, más raro, coinciden hipertensión pulmonar e hipotensión sistémica. [[K7 s. 2361]]</li>
</ul>
<aside class="note plain"><b>Nota del Atlas.</b> El libro cita el captopril junto con las sulfonamidas. [[K7 s. 2361]] El captopril es un inhibidor de la ECA con grupo sulfhidrilo y no pertenece a la clase de las sulfonamidas.</aside>
<h3>Dos cuadros distintos relacionados con los hemoderivados y la heparina</h3>
<p>La hipersensibilidad desencadenada por anticuerpos del plasma del donante puede causar infiltración e hipoxemia en la lesión pulmonar aguda asociada a transfusión. [[K7 s. 2361]] La IgG dirigida al complejo de heparina con el factor plaquetario 4 (PF4) conduce a la activación plaquetaria, a la trombosis y a la trombocitopenia inducida por heparina. [[K7 s. 2361]]</p>
</section>
<section class="wrap blk ders-sec" id="kl27c-p1"><h2>Part I · Verdadero/Falso múltiple</h2>
<div class="viz"><div data-viz="mtf" data-q="kl27c-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl27c-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl27c-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl27c-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card"><h3>Apertura del caso · Pulso que se enlentece tras el bloqueo espinal</h3>
<p>En la serie de casos de K7, tras una anestesia espinal con dosis adecuada, el bloqueo alcanzó T4 y la frecuencia cardiaca y la presión arterial descendieron juntas. [[K7 s. 2350]] Si se añade cianosis, ¿cómo explicaría el mecanismo probable y su actuación?</p></div>
<details><summary>Esquema de respuesta</summary><ol>
<li>Relacione la extensión del bloqueo con la disminución del soporte simpático y con el tono vagal sin oposición. [[K7 s. 2350]] En la primera serie se consideró también como posible contribución la hipercapnia por sedantes. [[K7 s. 2350]]</li>
<li>Aborde la bradicardia con atropina precoz y la hipotensión con dosis escalonadas de efedrina, adrenalina u otros fármacos vasoactivos. [[K7 s. 2350]]</li>
<li>Cuando se produzca la parada, inicie sin demora el soporte ventilatorio y la RCP. [[K7 s. 2350]] La descripción de K7 de esta serie incluye también adrenalina y atropina a dosis plenas de reanimación. [[K7 s. 2350]]</li>
</ol></details>
<p><b>Dibuje/Explique.</b> Dibuje el camino desde el bloqueo simpático extenso hasta la bradicardia profunda y la parada, y señale los puntos en que podría intervenir mientras descienden la frecuencia cardiaca y la presión. [[K7 s. 2350]]</p>
<h3>Preguntas adicionales</h3>
<details><summary>Si la pérdida auditiva en frecuencias bajas persiste, ¿qué mecanismo y qué tratamiento consideraría?</summary><p>Se piensa en una fuga de LCR por la punción dural y el parche hemático epidural puede aliviarla. [[K7 s. 2351]]</p></details>
<details><summary>Si la hipotensión se acompaña de broncoespasmo y urticaria, ¿qué cuadro investiga?</summary><p>Estos tres hallazgos ayudan a reconocer la anafilaxia bajo anestesia general. [[K7 s. 2357]] La triptasa apoya el diagnóstico y el tratamiento se inicia sin demora. [[K7 s. 2358]]</p></details>
<details><summary>¿Cómo se explica la pérdida visual sin presión sobre los ojos tras una intervención de columna en decúbito prono?</summary><p>La neuropatía óptica isquémica puede aparecer incluso sin presión; la anemia, la hipotensión y la dificultad del drenaje venoso pueden contribuir a su aparición. [[K7 s. 2349]]</p></details></section>
<section class="wrap blk ders-sec" id="kl27c-ozet"><h2>Resumen</h2><ul>
<li>Valore el antecedente de recuerdo junto con la técnica anestésica que recibió el paciente y escuche con detalle lo que vivió. [[K7 s. 2347–2348]]</li>
<li>Proteja los párpados tras la pérdida de conciencia y antes de la intubación. [[K7 s. 2348]] La pérdida visual de nueva aparición exige una valoración urgente. [[K7 s. 2350]]</li>
<li>En el bloqueo espinal, la intervención precoz ante el descenso del pulso y de la presión puede evitar la progresión a bradicardia profunda y parada. [[K7 s. 2350]]</li>
<li>En el angioedema, valore la vía aérea; en la anafilaxia, suspenda el desencadenante y no retrase el oxígeno, la adrenalina ni el soporte circulatorio. [[K7 s. 2356–2358]]</li>
</ul></section>
<div data-viz="tamam" data-modul="klinik" data-bolum="27c"></div>
<nav class="wrap kl27c-gecis" aria-label="Navegación entre lecciones"><a href="#/dersler/klinik/27b">← Mortalidad, canulación, equipo, vía aérea y posicionamiento/lesiones nerviosas</a>
<a href="#/dersler/klinik/27d">Siguiente: Gestión de la calidad, riesgos laborales y caso de taquicardia intraoperatoria →</a></nav>
`,
};
