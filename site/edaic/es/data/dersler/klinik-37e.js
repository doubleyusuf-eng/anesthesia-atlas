VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl37e_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (basliklar, satirlar) =>
    `<div class="tbl-wrap"><table class="tbl"><thead><tr>${basliklar.map((b) => `<th>${b}</th>`).join('')}</tr></thead><tbody>${satirlar.map((s) => s.length === 1
      ? `<tr><th colspan="${basliklar.length}">${s[0]}</th></tr>`
      : `<tr>${s.map((h, i) => (i ? `<td>${h}</td>` : `<th scope="row">${h}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['pda', 'Ligadura del DAP'],
    ['koark', 'Coartación aórtica'],
    ['sant', 'Shunt de Blalock–Taussig'],
    ['bant', 'Bandaje pulmonar'],
    ['lab', 'Sala de cateterismo'],
    ['asd', 'Cerrar una CIA'],
    ['vsd', 'Cerrar una CIV'],
    ['dal', 'Estenosis de rama pulmonar'],
    ['kapak', 'Balón y válvulas protésicas'],
    ['acil', 'Espirales y septostomía urgente'],
    ['destek', 'Biopsia, ECMO, híbrido'],
    ['ekkh', 'CCA'],
    ['lezyon', 'TF, Fontan, TGA'],
    ['ep', 'Electrofisiología'],
    ['cihaz', 'Marcapasos, DAI, TRC'],
    ['ie', 'Profilaxis de la endocarditis'],
    ['mrg', 'RM y anestesia fuera de quirófano'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/klinik/37e'] = {
    grup: 'dersler',
    eyebrow: 'Anestesia clínica · Capítulo 37 · Lección 37e · Suplemento de Miller',
    baslik: 'Intervenciones a corazón cerrado (DAP, coartación, cortocircuito (shunt) BT), cateterismo, cardiopatía congénita del adulto (CCA, ACHD), EF pediátrica y RM',
    lede: `La cirugía a corazón cerrado se realiza sin circulación extracorpórea (CEC). ${K8(939)} ¿Qué flujo puede reducir la pinza o el catéter? ${K8('939–941')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl37e-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl37e-pda">
  <h2>Cirugía a corazón cerrado y ligadura del DAP</h2>
  <p class="intro">La ligadura del ductus arterioso persistente (DAP) y la reparación de la coartación son correctoras; el bandaje pulmonar y el cortocircuito de Blalock–Taussig (BT) son intervenciones a corazón cerrado no correctoras. ${K8(939)} A medida que se ha generalizado la reparación precoz en la lactancia, los procedimientos paliativos han disminuido. ${K8(939)}</p>
  ${sekil('pda', 'El conducto roba sangre de la aorta en la diástole', `Esquema; presión y flujo relativos. AD, AI, VD, VI: aurícula y ventrículo derechos/izquierdos. ${K8(939)}`)}
  <p>Al no contar con el respaldo de la circulación extracorpórea, son importantes el acceso venoso y la monitorización intraarterial. ${K8(939)} Junto con la pulsioximetría, la espectroscopia de infrarrojo cercano (NIRS) cerebral y somática es muy valiosa. ${K8(939)}</p>
  <p>Un DAP grande con baja resistencia vascular pulmonar (RVP) suele aumentar en exceso el flujo sanguíneo pulmonar (FSP) y puede provocar insuficiencia cardiaca congestiva (ICC). ${K8(939)} En el recién nacido y el prematuro, la fuga diastólica hacia la arteria pulmonar también puede alterar la perfusión coronaria. ${K8(939)}</p>
  <div class="cols">
    <div class="card"><h3>Niño pequeño asintomático</h3><p>Resultan adecuadas muy diversas técnicas que terminan con la extubación en el quirófano. ${K8(939)}</p></div>
    <div class="card"><h3>Prematuro dependiente del ventilador que recibe apoyo inotrópico</h3><p>La anestesia y los líquidos se controlan con cuidado. ${K8(939)} Primero suelen probarse la indometacina y la restricción de líquidos. ${K8(939)}</p></div>
  </div>
  <p><b>¿Hay que trasladar al lactante o al equipo?</b> Durante el traslado son peligrosas la extubación accidental, la hipotermia y la pérdida de la vía venosa; muchos centros realizan la ligadura en la unidad de cuidados intensivos neonatales. ${K8(939)} En un hospital sin equipo de cirugía cardiaca, se traslada al lactante al centro especializado o el equipo se desplaza al hospital. ${K8(939)}</p>
  <p>En la serie de Gould, el anestesista cardiaco pediátrico, la enfermera anestesista, el cirujano cardiaco, su ayudante y la enfermera de quirófano acudieron a la unidad de cuidados intensivos neonatales. ${K8(939)} En esta serie no se observaron complicaciones atribuibles a la anestesia en ninguno de los dos centros y la frecuencia de complicaciones perioperatorias fue similar. ${K8(939)} El equipo que conoce al lactante sigue atendiéndolo y se ocasionan menos molestias a la familia. ${K8(939)}</p>
  ${sekil('pdayer', 'Conducto desde la toracotomía izquierda: ¿dónde podría colocarse mal el clip?', `Relaciones quirúrgicas y complicaciones. ${K8(939)}`)}
  <p>La vía estándar es la toracotomía izquierda. ${K8(939)} La técnica toracoscópica se generaliza cada vez más: la incisión es pequeña, el dolor es escaso y es posible el alta el mismo día. ${K8(939)}</p>
  <ul>
    <li><b>Complicaciones:</b> ligadura accidental de la arteria pulmonar izquierda o de la aorta descendente, lesión del nervio laríngeo recurrente y hemorragia excesiva por lesión del conducto. ${K8(939)}</li>
    <li><b>Medida de seguridad sencilla:</b> el oxímetro de la extremidad inferior puede avisar si se liga la aorta por error. ${K8(939)}</li>
    <li><b>Tras la ligadura en el prematuro:</b> puede disminuir la distensibilidad (compliancia) pulmonar y aumentar la necesidad de ventilación. ${K8(939)} Sobre todo si ya existía disfunción del ventrículo izquierdo, pueden aparecer signos de aumento agudo de la poscarga. ${K8(939)}</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> El libro describe la ligadura quirúrgica tras el tratamiento farmacológico en el prematuro ${K8(939)}. Hoy, en prematuros que cumplen los criterios, el conducto también se cierra por vía transcatéter con dispositivos diseñados para lactantes pequeños.</div>
</section>

<section class="wrap blk ders-sec" id="kl37e-koark">
  <h2>Coartación aórtica: dos presiones distintas durante el pinzamiento</h2>
  <p class="intro">La coartación es un estrechamiento de la aorta descendente cerca del conducto. ${K8(939)} El cuadro varía desde una estenosis grave que altera la perfusión distal hasta una simple hipertensión leve de la extremidad superior; pueden asociarse anomalías de las válvulas mitral y aórtica. ${K8(939)}</p>
  ${sekil('koark', 'De la pinza a la hipertensión de rebote', `Las curvas son esquemáticas; el rango del 20–25% y los 10–20 mL/kg proceden de la fuente. ${K8(939)}`)}
  <p><b>Recién nacido con coartación grave.</b> La perfusión sistémica depende del flujo de derecha a izquierda por el conducto. La disfunción del ventrículo izquierdo es muy frecuente y se necesita prostaglandina E<sub>1</sub>. ${K8(939)} Dependencia del conducto: <a href="#/dersler/klinik/37a">37a</a>.</p>
  <p><b>Cirugía.</b> Se pinza la aorta mediante toracotomía izquierda; la estenosis se corrige con anastomosis terminoterminal, aortoplastia con parche o colgajo de subclavia. ${K8(939)}</p>
  <p><b>Monitorización.</b> Para el catéter arterial y la vía venosa periférica se recomienda la <b>extremidad superior derecha</b>. ${K8(939)} En la disfunción del ventrículo izquierdo puede ser conveniente colocar un catéter venoso central para monitorizar la presión y administrar inotrópicos. ${K8(939)}</p>
  ${sekil('onarim', 'Tres técnicas de reparación', `Se realiza con toracotomía izquierda y pinzamiento aórtico. ${K8(939)}`)}
  <ol>
    <li><b>Con la pinza colocada:</b> por lo general se permite que la presión proximal suba un 20–25% respecto a la basal. ${K8(939)} Un vasodilatador puede alterar la perfusión distal y aumentar la isquemia medular. ${K8(939)}</li>
    <li><b>Justo antes de retirar la pinza:</b> se administran 10–20 mL/kg de cristaloide. ${K8(939)}</li>
    <li><b>Al retirar la pinza:</b> se reduce el anestésico y se administra más volumen hasta que suba la presión. ${K8(939)}</li>
    <li><b>Tras la reparación:</b> aumenta la actividad barorreceptora; la hipertensión de rebote es frecuente y por lo general requiere fármacos. ${K8(939)}</li>
  </ol>
  ${tablo(['Fármaco', 'Indicación y dosis'], [
    ['Esmolol (β) o labetalol (α/β)', `La opción que más reduce la tensión de la pared aórtica ${K8(939)}`],
    ['Esmolol en Miller, &lt; 6 años', `Inicio con 250–500 µg/kg y después 250–750 µg/kg/min según la presión arterial ${K8(939)}`],
    ['Nitroprusiato sódico o nicardipino', `A pesar del esmolol, el 25–50% de los pacientes siguen por encima del objetivo; estos son los fármacos habituales de segunda línea ${K8(939)}`],
    ['Propranolol', `Útil en el paciente mayor; en lactantes y niños pequeños puede causar bradicardia grave ${K8(939)}`],
    ['Captopril u otro antihipertensivo', `Si la hipertensión persiste durante la recuperación ${K8(940)}`]
  ])}
  <p>El nitroprusiato administrado sin β-bloqueo aumenta la velocidad de ascenso de la presión ventricular (dP/dt) y la tensión de pared calculada. Aun así, en la hipertensión resistente puede ser necesario añadirlo al tratamiento. ${K8('939–940')}</p>
</section>

<section class="wrap blk ders-sec" id="kl37e-sant">
  <h2>Cortocircuito de Blalock–Taussig: primero poco flujo, luego demasiado</h2>
  <p class="intro">Los dos peligros de la cirugía van en sentidos opuestos. ${K8(940)} Durante el pinzamiento disminuye el flujo pulmonar; al abrirse un cortocircuito grande, el pulmón puede recibir demasiada sangre. ${K8(940)}</p>
  ${sekil('bt', 'Pinza, cortocircuito abierto y cortocircuito acodado', `Esquema. El pletismograma y la saturación se muestran por separado. Flujos y saturación relativos. AD, AI, VD, VI: aurícula y ventrículo derechos/izquierdos. ${K8(940)}`)}
  <p>Los cortocircuitos centrales suelen realizarse por esternotomía media y el cortocircuito BT por toracotomía o esternotomía. ${K8(940)} El equilibrio pulmonar–sistémico se ajusta con la PaCO<sub>2</sub>, la PaO<sub>2</sub> y la ventilación. ${K8(940)}</p>
  <ul>
    <li><b>Anastomosis distal.</b> Si el FSP ya es críticamente bajo, colocar una pinza parcial en la arteria pulmonar reduce aún más el flujo y la saturación. ${K8(940)} Se vigila el oxímetro con minuciosidad; si la pinza no altera la arteria, se preserva el FSP. ${K8(940)}</li>
    <li><b>Desaturación grave y bradicardia durante el pinzamiento:</b> la intervención se realiza con circulación extracorpórea. ${K8(940)}</li>
    <li><b>Desaturación grave al cerrar el tórax:</b> por lo general, distorsión de la arteria pulmonar o acodamiento del cortocircuito. ${K8(940)} La hemorragia es la otra complicación intraoperatoria. ${K8(940)}</li>
    <li><b>Edema pulmonar postoperatorio precoz:</b> sobrecarga aguda de volumen por un cortocircuito grande. ${K8(940)}</li>
  </ul>
  <p><b>En el edema por flujo pulmonar excesivo puede ser útil elevar transitoriamente la RVP.</b> ${K8(940)} Los autores describen cómo reducir el oxígeno al nivel del aire ambiente, permitir que suba la PaCO<sub>2</sub> y añadir PEEP. ${K8(940)} Los diuréticos y la digoxina pueden aliviar los signos de ICC. ${K8(940)} En estas condiciones no se recomienda la extubación precoz. ${K8(940)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37e-bant">
  <h2>Bandaje pulmonar: el cirujano aprieta, el anestesista mide</h2>
  <p class="intro">En el lactante cuyo defecto no puede corregirse por completo, se coloca una banda restrictiva en la arteria pulmonar principal. ${K8(940)} En estos lactantes, el FSP excesivo y la baja perfusión sistémica suelen haber provocado ICC. ${K8(940)}</p>
  ${sekil('bant', 'Apriete la banda: ¿cuándo se alcanza el objetivo?', `Modelo esquemático; solo el 25–50%, el Qp/Qs ≈ 1, el O₂ al 21% y los 40 mm Hg proceden de la fuente. AP: arteria pulmonar. AD, AI, VD, VI: aurícula y ventrículo derechos/izquierdos. ${K8(940)}`)}
  <p>No existe un método exacto para determinar cuánto apretar la banda; los equipos deciden juntos. ${K8(940)} Para simular la situación postoperatoria, los autores hacen respirar al paciente <b>O<sub>2</sub> al 21%</b> y mantienen la <b>PCO<sub>2</sub> en 40 mm Hg</b>. ${K8(940)}</p>
  <p>Según la malformación, se elige un objetivo hemodinámico (presión pulmonar distal del 25–50% de la sistémica) o fisiológico (Qp/Qs ≈ 1). ${K8(940)} Si hay una hipoxemia inaceptable, se afloja la banda. ${K8(940)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37e-lab">
  <h2>Laboratorio de cateterismo: datos, intervención, evaluación</h2>
  <p class="intro">El tratamiento con catéter sustituye a algunas operaciones, reduce el riesgo de otras y acorta la estancia hospitalaria. ${K8('940–941')} La preparación es la misma que en el quirófano; la reserva cardiovascular es a veces aún más limitada. ${K8(941)}</p>
  ${sekil('hava', '¿Cómo puede entrar aire por la vaina durante la respiración espontánea?', `Esquema; presiones relativas. ${K8(941)}`)}
  <ol>
    <li><b>Obtención de datos.</b> La necesidad y el alcance de la intervención se determinan con las mediciones hemodinámicas. ${K8(941)} Si es posible, las mediciones se hacen con aire ambiente y con una PaCO<sub>2</sub> fisiológica; una F<sub>i</sub>O<sub>2</sub> alta o una PaCO<sub>2</sub> variable pueden enmascarar los datos. ${K8(941)} Como con aire ambiente puede aparecer una hipoxia potencialmente mortal, el plan de oxígeno se acuerda antes con el cardiólogo intervencionista. ${K8(941)}</li>
    <li><b>Intervención.</b> Al inflarse el balón, el corazón puede sufrir una sobrecarga aguda de presión. ${K8(941)} Un catéter grande que atraviesa la válvula mitral o la tricúspide puede producir insuficiencia aguda y, si la válvula es pequeña, estenosis transitoria. ${K8(941)} Un catéter que entra en un cortocircuito puede reducir mucho el FSP y causar una hipoxemia marcada. ${K8(941)} Son frecuentes la hemorragia importante y los cambios de la función ventricular. ${K8(941)}</li>
    <li><b>Evaluación.</b> Se revisan la presión arterial, la saturación venosa mixta, la presión telediastólica ventricular y, si se dispone del dato, el gasto cardiaco. ${K8(941)} Una alteración grave persistente puede requerir cuidados intensivos y soporte respiratorio o circulatorio. ${K8(941)}</li>
  </ol>
  <p>Lo ideal para obtener los datos es la respiración espontánea, pero no siempre es posible. ${K8(941)} Una vía aérea segura y la ventilación con presión positiva permiten al anestesista centrarse en la hemodinámica y reducen el riesgo de embolia gaseosa; el cardiólogo puede medir la presión en la espiración. ${K8(941)} El relajante muscular reduce el movimiento y facilita la colocación del dispositivo. ${K8(941)}</p>
  <p>Al paciente de alto riesgo con presión del ventrículo derecho suprasistémica se le monitoriza con anestesia general y ventilación controlada. ${K8(941)} Un ejemplo es la evaluación de la hipertensión pulmonar antes del trasplante cardiopulmonar. ${K8(941)}</p>
  ${tablo(['Intervención', '¿Dónde se usa?'], [
    ['Cierre con dispositivo', `Comunicación interauricular (CIA), comunicación interventricular (CIV), DAP, foramen oval permeable ${K8(940)}`],
    ['Embolización con espirales', `Venas de descompresión, colaterales aortopulmonares y cortocircuitos quirúrgicos ${K8(940)}. Fístulas coronarias y algunas malformaciones arteriovenosas ${K8(943)}`],
    ['Valvuloplastia con balón', `Estenosis aórtica, estenosis pulmonar ${K8(940)}`],
    ['Angioplastia con balón', `Estenosis de rama de la arteria pulmonar, coartación aórtica ${K8(940)}`],
    ['Síndrome del corazón izquierdo hipoplásico (SCIH), tras el Norwood', `Estenosis de la arteria pulmonar y obstrucción del arco: angioplastia. ${K8(940)} Trombosis del cortocircuito: dilatación/trombectomía. ${K8(940)} CIA restrictiva: septostomía con balón. ${K8(940)} Colateral: espiral ${K8(940)}`],
    ['Tras Glenn/Fontan', `Vena de descompresión y colateral: espiral. ${K8(940)} Fuga del túnel (deflector): dispositivo/espiral. ${K8(940)} Estenosis/trombosis de vena sistémica: angioplastia/trombectomía. ${K8(940)} Insuficiencia del ventrículo derecho: abrir la fenestración. ${K8(940)} Intolerancia al ejercicio: cerrar la fenestración. ${K8(940)} Cortocircuito de Fontan obstruido: angioplastia de la arteria pulmonar, septostomía con balón ${K8(940)}`],
    ['Transposición de las grandes arterias (TGA)', `Septostomía auricular con balón ${K8(940)}`],
    ['Tetralogía de Fallot (TF)', `Trombosis del cortocircuito: trombectomía. ${K8(940)} Estenosis de la arteria pulmonar: angioplastia. ${K8(940)} Colateral: espiral ${K8(940)}`],
    ['Varios', `Hipertensión pulmonar grave y descompresión del corazón izquierdo en la ECMO: septostomía auricular. ${K8(940)} Estenosis de vasos pulmonares: balón/stent. ${K8(940)} Estenosis/trombosis de vena sistémica: angioplastia/trombectomía ${K8(940)}`]
  ])}
  <p>Los que más se benefician son los pacientes con coartación recurrente y los que presentan CIV muscular o apical de alto riesgo quirúrgico. ${K8('940–941')} En la tetralogía de Fallot con arterias pulmonares hipoplásicas, el balón y el stent preparan la anatomía para la cirugía y reducen la presión de la arteria pulmonar y la presión telediastólica del ventrículo derecho. ${K8(941)}</p>
  <p><b>Las complicaciones</b> son especialmente frecuentes en menores de 6 meses: trombosis arterial, arritmia (en especial bloqueo cardiaco), inestabilidad hemodinámica, embolización del dispositivo o de la espiral, hemorragia, perforación de vasos o del corazón y lesión por reperfusión pulmonar. ${K8(941)} La corrección de electrolitos y del equilibrio ácido–base, junto con una heparinización adecuada, reduce la morbilidad. ${K8(941)} En el lactante con parada cardiaca, la ECMO precoz y una transfusión temprana en cantidad adecuada mejoran el resultado. ${K8(941)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37e-asd">
  <h2>Cierre de la CIA con dispositivo</h2>
  <p class="intro">En la CIA ostium secundum, el abordaje preferido es el cierre con dispositivo. ${K8(941)} Si el tamaño del paciente, la longitud del tabique y el diámetro del dispositivo son adecuados, pueden cerrarse defectos pequeños y medianos. ${K8(941)} La expresión «&lt;8–20 mm» del libro no define un límite de diámetro exacto. ${K8(941)}</p>
  ${sekil('asd', 'Abra paso a paso el doble paraguas', `Cada disco está cubierto de Dacron y tiene seis brazos elásticos. ${K8(941)}`)}
  <p>El dispositivo llega cerrado dentro de una vaina por la vena femoral. ${K8(941)} La colocación se vigila con fluoroscopia biplana y con ecocardiografía transesofágica (ETE) o ecocardiografía intracardiaca. ${K8(941)} Antes de liberarlo se responden dos preguntas: ¿están los brazos izquierdos realmente en la aurícula izquierda? ¿Se mueve libremente la válvula mitral? ${K8(941)}</p>
  ${tablo(['Revisión de 2012', 'Tasa', 'Contenido'], [
    ['Complicación mayor', '1–2,5%', `Embolización o erosión del dispositivo, ictus, endocarditis, taponamiento, trombosis del dispositivo ${K8(941)}`],
    ['Complicación menor', '3,5–6%', `Respuesta inflamatoria por alergia al níquel, arritmia, problemas del sitio de acceso ${K8(941)}`]
  ])}
  <p>Un dispositivo grande para el tamaño corporal, sobre todo si el borde anterosuperior es insuficiente, puede producir erosión y bloqueo cardiaco. ${K8(941)} La trombosis del dispositivo es rara y puede tratarse con fármacos. ${K8(941)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37e-vsd">
  <h2>Cierre de la CIV con catéter: ¿cómo afecta la vaina a la válvula mitral?</h2>
  <p class="intro">En la CIV, el tratamiento preferido es la cirugía. ${K8(942)} La técnica con catéter descrita en el libro suele reservarse para los defectos de la porción media del tabique muscular y defectos apicales, de difícil acceso quirúrgico o que requerirían una ventriculotomía izquierda. ${K8(942)} La ventriculotomía izquierda es la opción menos deseable porque con frecuencia produce disfunción ventricular. ${K8(942)}</p>
  ${sekil('vsd', 'Trayecto del catéter y válvula mitral', `Esquema. AD, AI, VD, VI: aurícula y ventrículo derechos/izquierdos. ${K8(942)}`)}
  <ol>
    <li>Se realiza una septostomía auricular con cuchilla; se hace avanzar un catéter retrógrado desde la arteria femoral hasta la aurícula izquierda. ${K8(942)}</li>
    <li>Este catéter se retira a través del tabique hasta la aurícula derecha y guía el catéter que llega por la vía yugular interna a través de la CIA hasta la aurícula izquierda y, por la válvula mitral, hasta el ventrículo izquierdo. ${K8(942)}</li>
    <li>La vaina grande que porta el dispositivo de doble paraguas se acerca a la CIV desde el lado del ventrículo izquierdo. ${K8(942)}</li>
  </ol>
  <p>Si la vaina mantiene abierta la válvula mitral se produce una <b>insuficiencia aguda</b>; si la CIV es grande o el anillo pequeño, una <b>estenosis aguda grave</b>. ${K8(942)} En la estenosis cae el gasto sistémico y la hipotensión grave es inevitable. ${K8(942)} Para mantener la perfusión coronaria puede ser necesario administrar con cautela un vasoconstrictor y, tras colocar el dispositivo, volumen e inotrópicos. ${K8(942)} La inestabilidad hemodinámica, el bloqueo cardiaco y la pérdida de sangre son otras complicaciones importantes. ${K8(942)}</p>
  <p><b>CIV perimembranosa.</b> El libro considera que el cierre con dispositivo del defecto membranoso sigue en fase de investigación. ${K8(942)} Presenta la técnica especial de doble paraguas descrita antes como limitada a unos pocos centros pediátricos de EE. UU. ${K8(942)} En un metaanálisis de 2015, el éxito del cierre y las complicaciones mayores (muerte, reintervención, marcapasos permanente) fueron similares a los de la cirugía. ${K8(942)} En el grupo percutáneo los pacientes eran de más edad (mediana de 12 frente a 5 años); hubo menos transfusiones y hospitalización más corta. ${K8(942)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37e-dal">
  <h2>Angioplastia con balón en la estenosis de rama pulmonar</h2>
  <p class="intro">La estenosis pulmonar periférica no es apta para la cirugía; se abre con balón y stent. ${K8(942)} En la tetralogía de Fallot, la atresia pulmonar, el ventrículo único y la estenosis posquirúrgica, puede aportar una anatomía aceptable de la arteria pulmonar y reducir la necesidad de cirugía. ${K8(942)} En el ejemplo del libro de atresia pulmonar con CIV, la estenosis bilateral de las ramas al final del conducto remitió tras el stent. ${K8(942)}</p>
  ${sekil('balon', '¿A qué se enfrenta el corazón derecho cuando se infla el balón?', `Esquema; flujo y presión relativos. AD, AI, VD, VI: aurícula y ventrículo derechos/izquierdos. ${K8(942)}`)}
  <p>El centro del balón se sitúa en la estenosis y se infla hasta que desaparece la «cintura». ${K8(942)} El inflado reduce el FSP y el gasto cardiaco y aumenta la poscarga del ventrículo derecho. ${K8(942)} La íntima y la media se desgarran y el vaso cicatriza con un diámetro mayor. ${K8(942)} Para reducir el efecto sobre el flujo y el gasto, lo ideal es abrir primero la lesión más estrecha. ${K8(942)}</p>
  <div class="cols">
    <div class="card"><h3>Si hay una CIA o una CIV</h3><p>Durante el inflado se produce un cortocircuito de derecha a izquierda y desaturación. ${K8(942)}</p></div>
    <div class="card"><h3>Si no hay cortocircuito</h3><p>La poscarga del ventrículo derecho aumenta bruscamente; pueden aparecer hipotensión sistémica e insuficiencia del ventrículo derecho. ${K8(942)}</p></div>
  </div>
  <p>Una vaina grande puede producir insuficiencia tricuspídea; los pacientes con hipertensión ventricular derecha grave la toleran mal. ${K8(942)} Un balón que pasa por un cortocircuito aortopulmonar también reduce de forma notable el FSP. ${K8(942)}</p>
  <p><b>Resultado.</b> El éxito es de aproximadamente el 60%. ${K8(942)} En las primeras publicaciones se comunicaron hipotensión en el 40%, dilatación aneurismática en el 8%, edema por reperfusión unilateral en el 4%, rotura de la arteria pulmonar en el 3% y muerte en el 1,5%; también se observó disfunción transitoria del ventrículo derecho. ${K8(942)} Con la mejora de la técnica y de la selección de pacientes, las complicaciones graves disminuyeron de forma marcada. ${K8(942)}</p>
  <p><b>El anestesista</b> anticipa el cambio de flujo, maneja la hipotensión transitoria y la vía aérea, y reduce al mínimo el riesgo de edema unilateral por alteración del FSP. ${K8(943)}</p>
  <div class="note"><b>Síndrome de Williams.</b> A la estenosis aórtica supravalvular y pulmonar pueden sumarse numerosas estenosis graves de las ramas, estenosis coronaria e hipertrofia biventricular; la presión del ventrículo derecho puede alcanzar o superar el nivel sistémico y la función del ventrículo derecho puede deteriorarse. ${K8(943)} La estenosis aórtica supravalvular, la estenosis de los tractos de salida de ambos ventrículos y la estenosis coronaria aumentan el riesgo perioperatorio. ${K8(943)} El plan habitual es anestesia general, ventilación con presión positiva y cuidados intensivos cardiacos. ${K8(943)} Se preservan la resistencia vascular sistémica, la oxigenación del miocardio y la contractilidad; se evitan la taquicardia y la isquemia subendocárdica. ${K8(943)}</div>
</section>

<section class="wrap blk ders-sec" id="kl37e-kapak">
  <h2>Valvulotomía con balón y válvulas transcatéter</h2>
  <p class="intro">Según Miller, la valvuloplastia con balón está indicada en la estenosis pulmonar o aórtica con un gradiente <b>superior a 50 mm Hg</b>. ${K8(943)} El libro señala que en lactantes y niños bien compensados el procedimiento puede realizarse a menudo sin apoyo anestésico. ${K8(943)}</p>
  ${sekil('kapak', 'El gradiente y el coste hemodinámico del inflado', `Las curvas de presión son esquemáticas; el umbral de 50 mm Hg procede de la fuente. ${K8(943)}`)}
  <p><b>Necesitan anestesia:</b> el recién nacido con estenosis aórtica o pulmonar crítica y el paciente inestable con disfunción ventricular. ${K8(943)}</p>
  ${tablo(['', 'Evolución general y válvula pulmonar', 'Válvula aórtica del recién nacido'], [
    ['Efecto', `Eficaz en la mayoría de los pacientes, salvo en la válvula displásica (p. ej., Noonan); el libro da una tasa de reintervención del 8% sin especificar la válvula ${K8(943)}`, `Como el resultado quirúrgico es malo, el primer tratamiento suele ser el balón; todos los tratamientos son paliativos y la recurrencia es frecuente ${K8(943)}`],
    ['Secuela', `Se espera insuficiencia de la válvula pulmonar; el libro no refiere problemas a medio plazo ${K8(943)}`, `La estenosis o la insuficiencia residual es frecuente ${K8(943)}`],
    ['Peligro', `Se vigila en cuidados intensivos; en la inestabilidad puede necesitarse transfusión ${K8(943)}`, `Insuficiencia aórtica aguda e isquemia coronaria por lesión de la válvula o del tabique subaórtico; hipotensión y bradicardia ${K8(943)}`],
    ['Preparación', '—', `Primero, estabilización con inotrópicos y prostaglandina; cirugía, equipo de perfusión y ECMO preparados ${K8(943)}`]
  ])}
  <p>Para la profilaxis tras la valvuloplastia con balón, véase la sección de endocarditis más abajo. ${K8(943)}</p>
  <p><b>Coartación recurrente.</b> En la estenosis tras la cirugía y en los niños mayores suele preferirse el balón. ${K8(943)} El paciente suele ser hipertenso; se elige sedación profunda o anestesia general. ${K8(943)} Tras el Norwood puede aparecer una coartación en la anastomosis del arco distal. ${K8(943)} Un catéter que avanza hasta la neoaorta de forma anterógrada desde el corazón derecho puede alterar la circulación por insuficiencia tricuspídea y neoaórtica; se requieren una vigilancia estrecha y una intervención rápida. ${K8(943)}</p>
  <h3>Sustitución valvular por vía transcatéter</h3>
  <ul>
    <li><b>Válvula pulmonar:</b> válvula de vena yugular bovina suturada a un stent de platino de Cheatham expandible con balón; el tamaño máximo es de 22 mm. ${K8(943)} El libro condiciona su uso en el tracto de salida del ventrículo derecho aneurismático a futuros avances técnicos. ${K8(943)}</li>
    <li><b>Candidato descrito en el libro para esta válvula:</b> ≥ 5 años, ≥ 30 kg y una estructura adecuada de 16–22 mm de diámetro. ${K8(943)} Por lo general, gradiente medio del tracto de salida del ventrículo derecho &gt; 35 mm Hg e insuficiencia pulmonar moderada–grave, con frecuencia con dilatación o disfunción del ventrículo derecho. ${K8(943)}</li>
    <li><b>Resultado:</b> en un estudio unicéntrico, por debajo de los 17 años funcionó mejor que la válvula quirúrgica. ${K8(943)} Si coexisten estenosis del tracto de salida del ventrículo derecho e insuficiencia pulmonar, puede reducir incluso una insuficiencia tricuspídea grave. ${K8(943)} En un estudio prospectivo aparte, las arterias pulmonares crecieron. ${K8(943)} Su importancia para la selección de pacientes y los resultados a largo plazo es incierta. ${K8(943)}</li>
    <li><b>Válvula aórtica (TAVI):</b> el libro la describe en adultos con estenosis aórtica compleja, de alto riesgo y no aptos para la cirugía; su uso en niños es limitado. ${K8(943)} Algunos autores han utilizado la válvula pulmonar transcatéter en un circuito de alta presión con buenos resultados a corto plazo. ${K8('943–944')}</li>
    <li><b>Complicación:</b> perforación del vaso con la guía, rotura, compresión de la arteria coronaria. ${K8(944)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37e-acil">
  <h2>Embolización con espirales y septostomía con balón urgente</h2>
  <p class="intro">La espiral cierra una conexión vascular indeseada y la septostomía crea una abertura entre las aurículas. La septostomía gana tiempo hasta la cirugía en el lactante dependiente de la mezcla. ${K8('943–944')}</p>
  ${sekil('septostomi', 'Retire el balón a través del tabique', `Esquema; proporciones relativas. ${K8(944)}`)}
  <p><b>La septostomía</b> se realiza en la fisiología de transposición y en el ventrículo único con CIA restrictiva. ${K8(944)} El balón que entra por la vena femoral o umbilical atraviesa el foramen oval hasta la aurícula izquierda, se infla con contraste y se retira hasta lograr una abertura suficiente. ${K8(944)} Puede hacerse a pie de cama con ecografía o en el laboratorio con fluoroscopia. ${K8(944)}</p>
  <ul>
    <li><b>Éxito:</b> las presiones auriculares se igualan y la mezcla es suficiente; mejoran la oxigenación y el drenaje venoso pulmonar. ${K8(944)}</li>
    <li><b>Complicación:</b> perforación auricular; desgarro de la válvula mitral, de la tricúspide o de vasos pulmonares; bajo gasto. ${K8(944)}</li>
    <li><b>En la ECMO:</b> puede realizarse de urgencia para descomprimir el corazón izquierdo. ${K8(944)}</li>
  </ul>
  <h3>Espirales</h3>
  <p>Se cierran el DAP, las colaterales aortopulmonares, los cortocircuitos quirúrgicos, las colaterales venosas del ventrículo único, las fístulas coronarias y algunas malformaciones arteriovenosas como la de la vena de Galeno. ${K8(943)} Si la espiral se desplaza, puede comprometer la perfusión de órganos vitales; por ello a veces se solicita anestesia general con relajación muscular profunda. ${K8(943)} El resultado se confirma con angiografía. ${K8(943)}</p>
  <p>Según la lesión, pueden aparecer cianosis grave, insuficiencia de bajo o alto gasto e isquemia coronaria. ${K8(943)} En la fístula coronaria se preserva el aporte de O<sub>2</sub> al miocardio y se reduce su demanda. ${K8(943)} Se emplean gel (Gelfoam), alcohol y espirales. Algunos de estos materiales pueden provocar reacciones alérgicas que lleguen a causar un colapso. ${K8(943)} Miller recomienda en este procedimiento la profilaxis antibiótica frente a la endocarditis bacteriana. ${K8(943)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37e-destek">
  <h2>Biopsia, cateterismo bajo ECMO y abordaje híbrido</h2>
  <p class="intro">En el abordaje híbrido, el cirujano y el cardiólogo planifican juntos la operación que facilitará la intervención posterior con catéter. ${K8(944)} Se elige en la CIV muscular apical o anterior cuando la cirugía urgente está contraindicada o su riesgo es muy alto. ${K8(944)}</p>
  ${sekil('hibrit', 'Construya la fase 1 híbrida en el SCIH', `Esquema; los tres elementos de la fase 1 proceden de la fuente. AD, AI, VD, VI: aurícula y ventrículo derechos/izquierdos. ${K8(944)}`)}
  ${tablo(['Ejemplo de SCIH del libro', 'Vía híbrida'], [
    ['Fase 1', `Bandaje externo quirúrgico o banda interna por vía transcatéter en las dos arterias pulmonares; stent en el conducto; comunicación auricular ${K8(944)}`],
    ['Fase 2', `Norwood modificado con circulación extracorpórea y Glenn bidireccional ${K8(944)}`],
    ['Fase 3 (Fontan)', `Totalmente por vía transcatéter ${K8(944)}`]
  ])}
  <p>Aunque el stent ductal no suele ser la opción preferida, puede servir de puente en el paciente en quien la cirugía urgente está contraindicada. ${K8(944)} Fases clásicas: <a href="#/dersler/klinik/37a">37a</a>.</p>
  <div class="cols">
    <div class="card"><h3>Biopsia endomiocárdica</h3><p>Cribado del rechazo tras el trasplante; también se realiza para el diagnóstico de miocarditis o miocardiopatía. ${K8(944)} Con el biotomo, que se hace avanzar hasta el corazón derecho por una vaina larga desde la vena yugular interna derecha, suelen obtenerse 5–8 muestras de miocardio. ${K8(944)} En el niño pequeño se necesita sedación o anestesia general; en el mayor puede bastar la anestesia local. ${K8(944)}</p><p><b>En el rechazo agudo el riesgo de arritmia maligna es alto y puede hacer falta reanimación.</b> La fiebre, las molestias digestivas y la arritmia son signos de alerta. ${K8(944)} Complicación: perforación, lesión de la tricúspide, fístula coronaria–ventrículo derecho. ${K8(944)}</p></div>
    <div class="card"><h3>Niño en ECMO</h3><p>Indicaciones: reparación quirúrgica, descompresión del corazón izquierdo, miocarditis/miocardiopatía, evaluación hemodinámica, intervención con catéter, ablación. ${K8(944)} En la serie de Booth destacan la angioplastia con balón de la arteria pulmonar y la biopsia endomiocárdica en el contexto de la hipertensión auricular izquierda y la descompresión del corazón izquierdo. ${K8(944)}</p><p>Antes del traslado se comprueba que estén listos la logística, la sangre y el cirujano, y se logra el bloqueo neuromuscular. ${K8(944)} La anestesia se administra con isoflurano a través del circuito o con un sedante; se mantienen los parámetros de ventilación de reposo pulmonar. ${K8(944)} El anestesista coordina el traslado con los equipos de perfusión y de enfermería y maneja las urgencias mecánicas, cardiorrespiratorias y hematológicas. ${K8(944)}</p></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl37e-ekkh">
  <h2>Adulto con cardiopatía congénita: seis preguntas</h2>
  <p class="intro">La frecuencia de la cardiopatía congénita (CC) es de 3–6 por cada 1000 nacidos vivos. ${K8(944)} Se espera que cerca del 85% de estos niños llegue a la edad adulta. ${K8(944)} La prevalencia aumenta en ambos grupos de edad y los adultos con CC (CCA, ACHD) forman el grupo más numeroso. ${K8(944)} Es cada vez más probable encontrarlos en urgencias. ${K8(945)}</p>
  ${sekil('ekkh', 'Elija la reparación: ¿dónde da problemas el corazón?', `Esquema; solo se señalan las secuelas citadas en la fuente. ${K8('945–946')}`)}
  <p>La conferencia de Bethesda de 2001 clasifica a los pacientes según el diagnóstico en simples, moderados y muy complejos. ${K8(944)} El paciente muy complejo debe seguirse con regularidad en un centro terciario especializado. ${K8(944)} Puede que el paciente no sepa con exactitud qué se le hizo de niño; investigue usted la historia, la reparación y la capacidad actual. ${K8(945)}</p>
  ${tablo(['Pregunta', '¿Por qué y qué hacer?'], [
    ['1. ¿Arritmia?', `Es una de las secuelas más frecuentes: fibrilación o flúter por dilatación auricular. ${K8(945)} Tras la reparación de la TF es frecuente el bloqueo de rama derecha ${K8(945)}`],
    ['2. ¿Hipoxemia?', `Si no hay enfermedad pulmonar, se buscan obstrucción y cortocircuito de derecha a izquierda. ${K8(945)} Se preservan la hidratación, la ventilación y la perfusión pulmonar; se reducen la RVP o el consumo de O₂. ${K8(945)} La SpO₂ preoperatoria es la referencia ${K8(945)}`],
    ['3. ¿Hipertensión pulmonar?', `La sobrecarga crónica de volumen produce hipertrofia de las arteriolas pulmonares; un cortocircuito no tratado puede dar lugar a enfermedad vasooclusiva pulmonar. Si coexiste hipoxemia, se piensa en <a href="#/dersler/klinik/03g">Eisenmenger</a> ${K8(945)}`],
    ['4. ¿Disfunción ventricular?', `La sobrecarga de volumen o de presión puede producir dilatación o hipertrofia. ${K8(945)} Debe sospecharse disfunción en todo paciente. ${K8(945)} En la inducción y el mantenimiento, los fármacos que preservan el rendimiento se titulan con cuidado ${K8(945)}`],
    ['5. ¿Cortocircuito y trombosis?', `En el paciente hipóxico las colaterales pueden estar nutriendo el pulmón; su oclusión es catastrófica. ${K8(945)} El flujo alterado puede producir trombosis en el cortocircuito o en las cavidades cardiacas. ${K8(945)} La anticoagulación se planifica en consecuencia ${K8(945)}`],
    ['6. ¿Profilaxis de la endocarditis?', `Véase la sección siguiente ${K8(945)}`]
  ])}
  <p>En la hipoxemia crónica, para lograr un aporte de O<sub>2</sub> suficiente, el hematocrito supera el 45% en muchos pacientes; la capacidad de transporte también puede haberse aumentado con concentrado de hematíes. ${K8(945)} La cianosis y la policitemia juntas elevan el riesgo de tromboembolia. ${K8(945)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37e-lezyon">
  <h2>Tres adultos especiales: TF, Fontan y transposición</h2>
  <p class="intro">La anatomía de las lesiones está en la lección <a href="#/dersler/klinik/03g">Cardiopatías congénitas</a>. Aquí la pregunta es: ¿qué queda años después de la reparación? ${K8('945–946')}</p>
  ${sekil('fontan', '¿Qué detiene el flujo en el Fontan?', `Esquema; solo la saturación del 95% procede de la fuente. ${K8(946)}`)}
  <h3>Tetralogía de Fallot</h3>
  <p>Según el libro, en la mayoría de los lactantes se realiza una reparación completa en el primer año; a quien no es candidato a la reparación precoz y necesita aumentar el FSP se le coloca un cortocircuito BT modificado. ${K8(945)} Hasta la década de 1970 a muchos pacientes se les había hecho un cortocircuito BT clásico o central. ${K8(945)} Raramente, una estenosis pulmonar protege al pulmón del flujo excesivo y permite un FSP suficiente, de modo que la reparación puede no ser necesaria. ${K8(945)}</p>
  <ul>
    <li><b>La complicación tardía más frecuente es la insuficiencia de la válvula pulmonar.</b> El volumen del ventrículo derecho se sigue con RM; ayuda a decidir el momento de la sustitución valvular. ${K8(945)}</li>
    <li><b>Signos de alerta de la insuficiencia del ventrículo derecho:</b> presión yugular elevada y hepatomegalia. ${K8(945)}</li>
    <li><b>Ritmo:</b> arritmia originada en el ventrículo derecho y bloqueo de rama derecha, sobre todo si hubo ventriculotomía. <b>La cianosis</b> sugiere un FSP insuficiente. ${K8(945)}</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> La traducción describe el defecto de la TF como «CIV de tipo maligno» ${K8(945)}. El término correcto es CIV por desalineación (malalignment).</div>
  <h3>Fontan</h3>
  <p>En el Fontan (conexión cavopulmonar total), la sangre venosa sistémica va directamente a los pulmones y el ventrículo único bombea la sangre oxigenada al cuerpo. ${K8(946)} El flujo pulmonar es pasivo: se tolera mal <b>todo lo que eleve la RVP o reduzca el volumen venoso sistémico</b>. ${K8(946)} También puede haber una sensibilidad excesiva a los depresores del miocardio. ${K8(946)} Según el libro, la saturación esperada es de al menos el <b>95%</b>; en la insuficiencia del Fontan puede ser menor. ${K8(946)}</p>
  <p>La operación se realiza al final de una secuencia de dos o tres etapas, a los 2–4 años. ${K8(946)} En algunos adultos las circulaciones no están totalmente separadas; la cianosis y la disfunción ventricular son variables. ${K8(946)} En el primer método la aurícula se conectaba a la arteria pulmonar; por la dilatación y la arritmia, la conexión se llevó fuera del corazón. ${K8(946)}</p>
  <p>En muchos pacientes la supervivencia disminuye 15 años después de la operación. ${K8(946)} Contribuyen la disfunción sistólica–diastólica y el aumento de la RVP; el tratamiento de la insuficiencia del paciente biventricular puede ser ineficaz aquí. ${K8(946)} Las causas de muerte son la tromboembolia, la insuficiencia cardiaca, la enteropatía pierdeproteínas y la arritmia. ${K8(946)} En quienes tienen antecedentes de tromboembolia o alto riesgo, es frecuente la anticoagulación crónica. ${K8(946)} En estos pacientes la necesidad de anticoagulación se evalúa antes de la operación. ${K8(946)}</p>
  <h3>Transposición de las grandes arterias</h3>
  ${tablo(['', 'Reconexión auricular (Mustard, Senning)', 'Reconexión arterial'], [
    ['¿En quién?', `Método muy usado en la década de 1980 ${K8(946)}`, `Preferido hoy ${K8(946)}`],
    ['Ventrículo sistémico', `El ventrículo derecho bombea la sangre a la aorta. ${K8(946)} Los túneles auriculares dirigen la sangre venosa pulmonar al ventrículo derecho y la sangre venosa sistémica al izquierdo ${K8(946)}`, `El ventrículo izquierdo se conecta a la aorta y el derecho a la arteria pulmonar. ${K8(946)} Las coronarias se trasladan a la neoaorta ${K8(946)}`],
    ['Problemas tardíos', `Arritmia, disfunción del nodo sinusal, muerte súbita; dilatación auricular con obstrucción o fuga del túnel auricular; disfunción del ventrículo derecho, insuficiencia de la válvula auriculoventricular, estenosis subpulmonar, hipertensión pulmonar ${K8(946)}`, `Insuficiencia neoaórtica, isquemia por estenosis del ostium coronario, obstrucción del tracto de salida derecho o izquierdo, cortocircuito residual, disfunción del ventrículo izquierdo ${K8(946)}`]
  ])}
</section>

<section class="wrap blk ders-sec" id="kl37e-ep">
  <h2>Electrofisiología pediátrica: anestesiar sin suprimir la arritmia</h2>
  <p class="intro">En la taquiarritmia por reentrada auricular o ventricular, primero se induce la arritmia y luego se mapea la vía anómala y se aplica la ablación. ${K8(946)} Por ello la anestesia no debe suprimir las catecolaminas circulantes ni la arritmogénesis. ${K8('946–947')}</p>
  ${sekil('ep', 'Encuentre el circuito de reentrada e interrúmpalo', `Las posiciones de los catéteres y los 300–750 kHz proceden de la fuente; los electrogramas son esquemáticos. ${K8('946–947')}`)}
  <p><b>Diagnóstico.</b> El dolor torácico, las palpitaciones, el síncope y el presíncope son episódicos. ${K8(946)} Un monitor portátil de ECG que activa el propio paciente puede captar el ritmo transmitiendo los datos por teléfono. ${K8(946)} Si los métodos no invasivos no bastan, se coloca bajo la piel un registrador en bucle. ${K8(946)} Vigila el ritmo de forma continua y guarda el registro cuando lo activa el paciente o un progenitor, o cuando la frecuencia alcanza el límite inferior o superior; suele implantarse con anestesia general y causa poco dolor. ${K8(946)}</p>
  <p><b>¿A quién?</b> Al paciente con una arritmia resistente y molesta y con un foco o una vía susceptibles de ablación. ${K8(946)} La taquicardia supraventricular (TSV) afecta a uno de cada 250–1000 niños y suele aparecer al final de la infancia; se desarrolla en el 50% de los adultos con CC. ${K8(946)} El acceso a las vías derechas es fácil. ${K8(946)} En las vías izquierdas, que requieren punción transseptal, la tasa de curación es mejor. ${K8(946)}</p>
  <p><b>Los catéteres</b> se colocan por la vena femoral en la orejuela auricular derecha, la región del His, el ápex del ventrículo derecho y el seno coronario; para el seno coronario rara vez se usa la yugular interna derecha. ${K8(946)} En el mapeo, la arritmia se induce con estimulación auricular rápida, a veces con isoprenalina. ${K8(946)}</p>
  <p><b>Energía.</b> La radiofrecuencia es de 300–750 kHz. ${K8(946)} En el caso complejo o cuando la vía está cerca del nodo AV se elige la crioterapia: actúa lentamente y puede interrumpirse ante un bloqueo AV transitorio o un alargamiento del PR. ${K8('946–947')}</p>
  ${tablo(['Decisión', 'Elección y motivo'], [
    ['Técnica', `Anestesia general en el niño: un movimiento inesperado puede desplazar el catéter y quemar tejido de conducción normal ${K8(947)}`],
    ['Mantenimiento', `La TIVA con propofol y la anestesia con un agente volátil a dosis bajas son igualmente adecuadas. En ambos casos puede monitorizarse el índice biespectral para mantener una anestesia ligera ${K8(947)}`],
    ['Volátil', `El isoflurano y el sevoflurano no afectan de forma importante a la conducción en niños con TSV. ${K8(947)} Para el desflurano los datos son contradictorios; puede inhibir la conducción AV ${K8(947)}`],
    ['Evitar', `Fármacos que suprimen la conducción o reducen el tono simpático, incluida la dexmedetomidina; hasta el final del procedimiento ${K8(947)}`],
    ['Catéter arterial', `Necesario: la estimulación auricular rápida y la isoprenalina pueden producir una hipotensión importante ${K8(947)}`],
    ['Náuseas y vómitos', `Aumentan y pueden hacer sangrar el sitio de acceso; se administran antieméticos de dos clases distintas ${K8(947)}`]
  ])}
  <p><b>Complicaciones:</b> radiación, taponamiento, pericarditis, hematoma inguinal, trombosis arterial, bloqueo AV, embolia sistémica, disección coronaria, traumatismo mitral o tricuspídeo, endocarditis. ${K8(947)} La miocardiopatía grave posablación es rarísima; se atribuye a la TSV frecuente, a la estimulación rápida prolongada y al desequilibrio de O<sub>2</sub> por la isoprenalina. ${K8(947)}</p>
  <h3>Taquicardia por reentrada intraauricular (TRIA)</h3>
  <p>Según el libro, es la arritmia más frecuente de la CC y conlleva un riesgo importante de morbilidad y mortalidad. ${K8(947)} Es frecuente tras el <b>Fontan y la reconexión auricular</b> por la incisión, la línea de sutura, la dilatación, la fibrosis y la sobrecarga hemodinámica prolongada. ${K8(947)} El éxito agudo de la ablación es &gt; 90%, pero la arritmia recurre en el 34–54%; el Fontan y la edad avanzada son factores de riesgo. ${K8(947)} A medida que se prolonga la supervivencia, aumentan la TRIA persistente y la fibrilación auricular. ${K8(947)} Para las arritmias de la CCA existe una guía conjunta de la Sociedad de Electrofisiología Pediátrica y Congénita y de la Sociedad del Ritmo Cardiaco. ${K8(947)}</p>
  <ul>
    <li><b>Opciones:</b> antiarrítmico, radiofrecuencia, crioablación, cirugía, estimulación. ${K8(947)} En quien no es apto para la ablación o no responde, la ablación quirúrgica puede combinarse con la reparación de la CC. ${K8(947)}</li>
    <li><b>Crioablación intraoperatoria:</b> con mapeo antes y durante la operación, la aurícula derecha en la TRIA y la izquierda en la fibrilación auricular. ${K8(947)}</li>
    <li><b>Estimulación antitaquicardia auricular:</b> en una cohorte unicéntrica redujo la tasa de cardioversión en la CC; su eficacia es baja en la L-transposición. ${K8(947)}</li>
    <li><b>Anestesia:</b> la arritmia inducida prolongada reduce el gasto. ${K8(947)} Sobre todo en el ventrículo único, el gasto bajo se trata pronto; pueden hacer falta inotrópicos y cuidados intensivos cardiacos. ${K8(947)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37e-cihaz">
  <h2>Marcapasos, desfibrilador automático implantable (DAI) y resincronización</h2>
  <p class="intro">En el niño pequeño las venas son estrechas y el cuerpo es pequeño; por eso varía la posición del generador y del electrodo. ${K8(947)}</p>
  ${sekil('jenerator', '¿Dónde va el generador?', `La posición se elige según la talla corporal y el acceso venoso. ${K8(947)}`)}
  <div class="cols">
    <div class="card"><h3>Marcapasos</h3><ul>
      <li><b>Indicación:</b> bloqueo completo o disfunción del nodo sinusal con bradicardia sintomática y deterioro hemodinámico. ${K8(947)}</li>
      <li><b>Antes de la inducción:</b> se colocan los parches de estimulación transtorácica y se prepara la isoprenalina; la anestesia puede empeorar la bradicardia. ${K8(947)}</li>
      <li><b>Puente:</b> estimulación transtorácica externa, esofágica o transvenosa urgente. ${K8(947)}</li>
      <li><b>Preparativos:</b> una vía periférica de calibre adecuado y sangre (riesgo de hemorragia mayor); presión arterial o pletismografía que muestren el latido mecánico. ${K8(947)}</li>
    </ul></div>
    <div class="card"><h3>DAI</h3><ul>
      <li><b>¿A quién?</b> Síndrome de QT largo, miocardiopatía hipertrófica, displasia arritmogénica del ventrículo derecho. ${K8(947)} En quienes tienen riesgo de arritmia ventricular potencialmente mortal es típico el antecedente de síncope, presíncope o parada cardiaca recuperada. El DAI se utiliza para la prevención primaria o secundaria. ${K8(947)}</li>
      <li><b>La prueba del libro:</b> se induce una fibrilación ventricular. ${K8(947)} En la sala deben estar el desfibrilador externo, la amiodarona, el magnesio y la lidocaína. ${K8(947)}</li>
      <li><b>Técnica:</b> anestesia general, intubación, ventilación controlada, por lo general catéter arterial; anestésico local y opioide de acción corta. ${K8(948)}</li>
      <li><b>Seguimiento según el libro:</b> una noche de telemetría y 24 horas de antibiótico. ${K8(948)}</li>
    </ul></div>
  </div>
  <p><b>Posición.</b> El generador se coloca en el abdomen superior en el niño pequeño y en la región subclavicular en el niño mayor y el adolescente. ${K8(947)} Si las venas son estrechas o no hay acceso transvenoso al corazón (p. ej., Fontan), se usa un electrodo epicárdico. ${K8(947)}</p>
  <p>En el niño, el marcapasos también suele requerir anestesia general con intubación. El marcapasos epicárdico lo implanta el cirujano y lo programa el electrofisiólogo. Si el marcapasos transvenoso se va a implantar en el laboratorio de cateterismo, la posible necesidad quirúrgica se planifica de antemano. ${K8(947)} Códigos de dispositivos: <a href="#/dersler/klinik/38a">38a</a>.</p>
  <h3>Resincronización (TRC)</h3>
  <p>La estimulación biventricular restablece la contracción sincrónica alterada por el bloqueo de rama; su mecanismo está en <a href="#/dersler/klinik/03d">03d</a>. En el bloqueo de rama izquierda mejoran la contractilidad, la función, la tolerancia al ejercicio y la calidad de vida. ${K8(948)}</p>
  <ul>
    <li><b>Estimulación multisitio tras la circulación extracorpórea:</b> los cables epicárdicos temporales unipolares colocados en la aurícula y el ventrículo aumentan precozmente el índice cardiaco y la presión sistólica. ${K8(948)} Puede no ser necesaria en la reparación biventricular de bajo riesgo; se ha convertido en estándar en el ventrículo único, la reintervención y el alto riesgo. ${K8(948)}</li>
    <li><b>Bloqueo de rama derecha:</b> es frecuente tras la cirugía de la CC; pueden asociarse agrandamiento del ventrículo derecho, discinesia y sobrecarga de presión o de volumen. ${K8(948)} La estimulación bicameral estrecha el QRS y aumenta el índice cardiaco. ${K8(948)} El lugar más útil es el que más estrecha el QRS. ${K8(948)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37e-ie">
  <h2>Profilaxis de la endocarditis: ¿qué corazón, qué procedimiento?</h2>
  <p class="intro">En las recomendaciones de 2008 que recoge Miller, se valoran juntas la cardiopatía y el procedimiento. ${K8(948)} La tabla histórica de dosis y la actualización sobre la clindamicina están en <a href="#/dersler/klinik/03f">03f</a>. Las dosis numéricas de Miller son las mismas, pero en algunas filas de dosis orales pediátricas de la Tabla 78.12 la vía de administración es contradictoria. ${K8(945)}</p>
  <div class="note plain"><b>Nota del Atlas.</b> El libro recomienda profilaxis prolongada tras la valvuloplastia ${K8(943)} y define de forma amplia la CC sin reparar ${K8(948)}. En la recomendación de la AHA para los procedimientos dentales, la valvuloplastia con balón sin dejar prótesis no es por sí sola una indicación, y el criterio de CC sin reparar se limita a los pacientes cianóticos.</div>
  ${sekil('ieyer', 'Elija el corazón: ¿está en la lista de profilaxis?', `Lista ACC/AHA de 2008, para procedimientos dentales. AD, AI, VD, VI: aurícula y ventrículo derechos/izquierdos. ${K8(948)}`)}
  <div class="cols">
    <div class="card"><h3>Corazón</h3><ul>
      <li>Válvula protésica ${K8(948)}</li>
      <li>Endocarditis infecciosa previa ${K8(948)}</li>
      <li>CC cianótica sin reparar (incluidos los cortocircuitos paliativos y los conductos) ${K8(948)}</li>
      <li>Los primeros 6 meses tras una reparación completa con material protésico o dispositivo ${K8(948)}</li>
      <li>Reparada, pero con un defecto residual en el sitio del parche o del dispositivo, o junto a él ${K8(948)}</li>
      <li>Receptor de trasplante cardiaco que desarrolla valvulopatía ${K8(948)}</li>
    </ul></div>
    <div class="card"><h3>Procedimiento</h3><ul>
      <li>Manipulación de la encía o de la región periapical, perforación de la mucosa oral ${K8(948)}</li>
      <li>Incisión de la mucosa respiratoria ${K8(948)}</li>
      <li>Infección de la piel, de las estructuras cutáneas o del tejido musculoesquelético ${K8(948)}</li>
      <li><b>No rutinario:</b> procedimiento gastrointestinal y genitourinario. ${K8(948)} La infección urinaria enterocócica se trata antes de un procedimiento electivo; en urgencias, en el grupo de mayor riesgo puede considerarse la profilaxis. ${K8(948)}</li>
    </ul></div>
  </div>
  <p>En la nota al pie de la Tabla 78.12, la vancomicina es la opción en el paciente que no tolera los β-lactámicos o en quien se sospecha <i>S. aureus</i> resistente a la meticilina. ${K8(945)} La lista es orientativa; el plan se individualiza con el cardiólogo del niño. ${K8(948)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37e-mrg">
  <h2>RM cardiaca y paciente cardiópata fuera del quirófano</h2>
  <p class="intro">La RM mide el volumen y la masa del ventrículo asimétrico, sobre todo del derecho. ${K8(948)} La necesidad de anestesia la determina con frecuencia la apnea. ${K8(948)}</p>
  ${sekil('mrg', '¿Cómo altera la respiración la imagen?', `Esquema; no es una imagen real. ${K8(948)}`)}
  <ul>
    <li><b>La apnea</b> puede superar el minuto y requerir preoxigenación. ${K8(948)} Favorece la angiografía y la imagen de realce tardío; por lo general exige anestesia general con intubación y una persona responsable de la anestesia permanece en la sala. ${K8(948)}</li>
    <li><b>El protocolo de respiración libre</b> adquiere muchas imágenes y un algoritmo elimina el artefacto respiratorio; disminuye la necesidad de anestesia general. ${K8(948)}</li>
    <li><b>Sedación o anestesia general:</b> paciente muy pequeño, no colaborador o claustrofóbico. ${K8(948)} La mayoría de los procedimientos son ambulatorios. ${K8(948)}</li>
    <li><b>Equipamiento:</b> la reanimación se realiza con equipos compatibles con el imán; la ASA tiene una recomendación práctica sobre la anestesia en la RM. Se verifica de antemano la compatibilidad con la RM de cada implante y equipo. ${K8(948)} El libro incluye en general el marcapasos, el desfibrilador y el clip de aneurisma entre las contraindicaciones. ${K8(948)} Para los dispositivos condicionales, véase <a href="#/dersler/klinik/21b">21b</a>. Las espirales, los stents y otros clips quirúrgicos pueden producir artefactos en la imagen. ${K8(948)}</li>
    <li><b>Monitorización continua:</b> frecuencia cardiaca, pulsioximetría, capnografía, presión no invasiva. ${K8(949)} Al paciente que se deteriora se le <b>saca del escáner</b> a un lugar donde pueda usarse con seguridad el equipo de reanimación. ${K8(949)}</li>
  </ul>
  <p>El uso de la RM con catéteres compatibles y fluoroscopia reduce la radiación en el paciente que necesita muchos cateterismos y muestra mejor los tejidos blandos. ${K8(949)}</p>
  <h3>Fuera del quirófano</h3>
  <ul>
    <li><b>Evaluación:</b> operaciones previas, hallazgos del cateterismo, estado neurocognitivo, pulmón y riñón. ${K8(949)} Un ecocardiograma reciente muestra la función, las válvulas, el cortocircuito intracardiaco, la permeabilidad del cortocircuito quirúrgico y el líquido pericárdico. ${K8(949)} Si el ecocardiograma es antiguo, cobran peso la historia y la exploración; <b>en el paciente trasplantado es imprescindible un ecocardiograma relativamente reciente</b>. ${K8(949)}</li>
    <li><b>Ayuno:</b> en el ventrículo único, el cortocircuito quirúrgico y la TF sin reparar, la deshidratación es perjudicial. ${K8(949)} Miller fomenta la hidratación oral <b>hasta 2 horas antes</b> del procedimiento programado; si no es posible, se administran líquidos por vía intravenosa. ${K8(949)}</li>
    <li><b>Plan:</b> duración del procedimiento, respiración espontánea o controlada, vía aérea (extubado, mascarilla laríngea, tubo), la ruta de traslado y la conservación del calor. ${K8(949)}</li>
    <li><b>El trayecto:</b> lleve consigo material de reserva para el manejo de la vía aérea y fármacos de reanimación. ${K8(949)} Puede que no haya máquina de anestesia en todas partes; debe haber un carro de anestesia con material para el manejo de la vía aérea y el acceso venoso, además de fármacos. ${K8(949)} Averigüe de antemano dónde está el carro de paradas y cómo pedir ayuda. ${K8(949)}</li>
    <li><b>Intervención urgente en cuidados intensivos</b> (exploración torácica por hemorragia o taponamiento, canulación para ECMO): se comprueban los hemoderivados y se preparan el calentador, los fármacos de urgencia, los electrolitos, las perfusiones y el carro de reanimación con palas de desfibrilación interna. ${K8(949)} Los equipos de cirugía, anestesia, cuidados intensivos, perfusión y enfermería están presentes. ${K8(949)} El anestesista maneja la sedación, la vía aérea, la posición, la preparación de sangre y la reanimación con líquidos y fármacos. ${K8(949)}</li>
    <li><b>Ligadura del DAP en otro hospital:</b> el equipo se desplaza con todo el material de vía aérea y los fármacos, y el concentrado de hematíes se prepara allí. ${K8(949)} El régimen de los autores es opioide a dosis altas, relajante muscular, antibiótico y una perfusión vasoactiva continua. ${K8(949)}</li>
  </ul>
  <p>Principios generales: <a href="#/dersler/klinik/21b">Anestesia fuera del quirófano</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl37e-p1">
  <h2>Part I · Práctica de MTF (Multiple True–False)</h2>
  <p class="intro">Marque cada enunciado por separado como verdadero o falso.</p>
  <div data-viz="mtf" data-q="kl37e-1"></div>
  <div data-viz="mtf" data-q="kl37e-2"></div>
  <div data-viz="mtf" data-q="kl37e-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl37e-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial · Escenario de examen representativo</h3>
    <p>Un niño de cuatro años y 16 kg va a someterse a la reparación de una coartación aórtica. La presión del brazo derecho es alta y la función del ventrículo izquierdo está conservada. El cirujano planea una toracotomía izquierda y una anastomosis terminoterminal. Explique su plan anestésico y cómo manejaría la presión arterial desde el pinzamiento aórtico hasta el despertar.</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Evaluación:</strong> gravedad de la estenosis, función ventricular, anomalía asociada de las válvulas mitral y aórtica. ${K8(939)} En el recién nacido con coartación grave pasarían a primer plano la permeabilidad del conducto y la prostaglandina E<sub>1</sub>. ${K8(939)}</li>
    <li><strong>Monitorización:</strong> catéter arterial y vía venosa periférica en la extremidad superior derecha; pulsioximetría, NIRS cerebral y somática. Si hubiera disfunción ventricular, un catéter venoso central. ${K8(939)}</li>
    <li><strong>Pinza:</strong> se permite un aumento del 20–25% de la presión proximal respecto a la basal. ${K8(939)} Bajarla con un vasodilatador puede comprometer el flujo distal y la médula espinal. ${K8(939)}</li>
    <li><strong>Retirada de la pinza:</strong> justo antes, 10–20 mL/kg de cristaloide (en este niño, 160–320 mL); se reduce la dosis de anestésico y se continúa administrando volumen hasta que suba la presión. ${K8(939)}</li>
    <li><strong>Hipertensión de rebote:</strong> en Miller, para menores de 6 años, esmolol 250–500 µg/kg (4–8 mg), seguido de 250–750 µg/kg/min (4–12 mg/min). ${K8(939)} Si no basta, nitroprusiato o nicardipino; administrar nitroprusiato sin β-bloqueo aumenta la tensión de pared. ${K8('939–940')}</li>
    <li><strong>Después:</strong> en la hipertensión persistente, captopril u otro antihipertensivo. ${K8(940)} Si la coartación reaparece años después, en el niño mayor se prefiere la dilatación con balón. ${K8(943)}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Ponga el tiempo en el eje horizontal; dibuje la presión del brazo derecho y la de la pierna con dos líneas distintas. ${K8(939)} Marque el pinzamiento, el volumen, la retirada de la pinza y la hipertensión de rebote; escriba un tratamiento en cada punto. ${K8(939)}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> (1) Tras un cortocircuito BT, al cerrar el tórax la saturación cae de repente: ¿qué sospecharía? ${K8(940)} (2) En el adulto con circulación de Fontan, ¿qué dos cambios afectan negativamente al gasto? ${K8(946)} (3) En la ablación de una TSV en el niño, ¿administraría dexmedetomidina? ${K8(947)} (4) ¿Por qué acuerda de antemano con el cardiólogo el plan de oxígeno en el cateterismo? ${K8(941)}</div>
</section>

<section class="wrap blk ders-sec" id="kl37e-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li><b>DAP:</b> coloque también el oxímetro en la pierna; en el prematuro, tras la ligadura pueden aumentar la poscarga y la necesidad de ventilación. ${K8(939)}</li>
    <li><b>Coartación:</b> arteria del brazo derecho, permitir un aumento del 20–25% con la pinza, 10–20 mL/kg antes de retirarla, β-bloqueo en la hipertensión de rebote. ${K8(939)}</li>
    <li><b>Cortocircuito BT y bandaje:</b> en el cortocircuito, la desaturación sugiere un problema mecánico y el edema pulmonar, un flujo excesivo; la banda se ajusta con O<sub>2</sub> al 21% y PCO<sub>2</sub> de 40 mm Hg. ${K8(940)}</li>
    <li><b>Cateterismo:</b> primero, datos en condiciones fisiológicas. El balón puede reducir el flujo, la vaina puede alterar la función valvular y la inspiración espontánea puede aspirar aire. ${K8('941–942')}</li>
    <li><b>CCA:</b> arritmia, hipoxemia, hipertensión pulmonar, ventrículo, cortocircuito–trombosis, profilaxis. ${K8(945)} En el Fontan se toleran mal el aumento de la RVP y la pérdida de volumen venoso. ${K8(946)}</li>
    <li><b>Electrofisiología:</b> anestesia general, catéter arterial, dos antieméticos; sin dexmedetomidina hasta el final del procedimiento. ${K8(947)}</li>
    <li><b>RM y fuera del quirófano:</b> saque del escáner al paciente que se deteriora; en quien corre riesgo de deshidratación, planifique la hidratación antes del procedimiento. ${K8(949)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="37e"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/37d">← Salida de la CEC pediátrica (crisis de HAP), hemostasia, neuromorbilidad, soporte mecánico y trasplante cardiaco</a>
    <a href="#/dersler/klinik/38a">Siguiente: Generadores de pulsos cardiacos implantables (DCIE): código NASPE, reconocimiento en la radiografía de tórax, IEM y manejo de Micra/DAI-S →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler };
  }

  VERI.sorular['kl37e-1'] = soru(1, 'Sobre la cirugía a corazón cerrado en el niño:', 'K8 C2 B78 · DAP, coartación, cortocircuito y bandaje', [
    { t: 'Al colocar la pinza aórtica en la reparación de la coartación, la presión proximal debe bajarse con un vasodilatador hasta el valor basal.', d: false, n: 'Falso. Para proteger la perfusión distal y la médula espinal, por lo general se permite un aumento del 20–25% respecto a la basal [[K8 C2 s. 939]].' },
    { t: 'En la ligadura del DAP, el pulsioxímetro colocado en la extremidad inferior puede avisar al equipo si se liga por error la aorta descendente.', d: true, n: 'Verdadero. Ante una ligadura aórtica errónea, la señal de la extremidad inferior puede avisar al anestesista y al cirujano [[K8 C2 s. 939]].' },
    { t: 'Tras un cortocircuito de Blalock–Taussig grande, si el flujo pulmonar es excesivo, se aumenta la F<sub>i</sub>O<sub>2</sub> para reducir la RVP.', d: false, n: 'Falso. Para reducir el flujo pulmonar se eleva la RVP: se utiliza aire ambiente, se permite que aumente la PaCO<sub>2</sub> y se añade PEEP [[K8 C2 s. 940]].' },
    { t: 'Al apretar el bandaje pulmonar, el paciente respira oxígeno al 100% y se mantiene la PCO<sub>2</sub> en 25 mm Hg.', d: false, n: 'Falso. Para simular la situación postoperatoria, los autores administran O<sub>2</sub> al 21% y mantienen la PCO<sub>2</sub> en 40 mm Hg [[K8 C2 s. 940]].' },
    { t: 'En niños menores de seis años, tras la reparación de la coartación, el 25–50% de los pacientes sigue con la presión arterial por encima del objetivo a pesar de la perfusión de esmolol.', d: true, n: 'Verdadero. Estos pacientes necesitan un segundo fármaco; por lo general se elige nitroprusiato o nicardipino [[K8 C2 s. 939]].' }
  ]);

  VERI.sorular['kl37e-2'] = soru(2, 'Sobre el laboratorio de cateterismo en la cardiopatía congénita:', 'K8 C2 B78 · Cateterismo diagnóstico e intervencionista', [
    { t: 'Para reflejar las condiciones fisiológicas durante la obtención de datos, si el paciente lo tolera, las mediciones se hacen con aire ambiente y con una PaCO<sub>2</sub> fisiológica.', d: true, n: 'Verdadero. Una F<sub>i</sub>O<sub>2</sub> aumentada o los cambios de la PaCO<sub>2</sub> pueden enmascarar los datos fisiológicos [[K8 C2 s. 941]].' },
    { t: 'La ventilación con presión positiva aumenta el riesgo de embolia gaseosa en comparación con la respiración espontánea.', d: false, n: 'Falso. La presión positiva reduce el riesgo; en la inspiración espontánea, la marcada caída de la presión intratorácica puede aspirar aire hacia el vaso [[K8 C2 s. 941]].' },
    { t: 'En el paciente con CIV, inflar un balón en una rama de la arteria pulmonar produce cortocircuito de derecha a izquierda y desaturación.', d: true, n: 'Verdadero. Si hay una CIA o una CIV, la poscarga creciente del ventrículo derecho produce un cortocircuito de derecha a izquierda [[K8 C2 s. 942]].' },
    { t: 'Según Miller, la valvuloplastia con balón está indicada en la estenosis pulmonar o aórtica con un gradiente valvular superior a 50 mm Hg.', d: true, n: 'Verdadero. El umbral de la fuente es un valor superior a 50 mm Hg [[K8 C2 s. 943]].' },
    { t: 'Al preparar el traslado de un niño en ECMO a la sala de cateterismo, se omite el bloqueo neuromuscular.', d: false, n: 'Falso. Antes del traslado se logra la relajación muscular; la anestesia puede mantenerse con isoflurano a través del circuito o con un sedante [[K8 C2 s. 944]].' }
  ]);

  VERI.sorular['kl37e-3'] = soru(3, 'Sobre la cardiopatía congénita del adulto, la electrofisiología y la anestesia fuera del quirófano:', 'K8 C2 B78 · CCA, electrofisiología, dispositivos y RM', [
    { t: 'Durante la ablación por radiofrecuencia en el niño se prefiere la dexmedetomidina porque facilita la inducción de la arritmia.', d: false, n: 'Falso. Los fármacos que suprimen la conducción o reducen el tono simpático, incluida la dexmedetomidina, se evitan hasta el final del procedimiento [[K8 C2 s. 947]].' },
    { t: 'Tras la reparación de la tetralogía de Fallot, la complicación a largo plazo más frecuente es la insuficiencia de la válvula pulmonar.', d: true, n: 'Verdadero. El volumen del ventrículo derecho se sigue con RM para determinar el momento de la sustitución valvular [[K8 C2 s. 945]].' },
    { t: 'En la circulación de Fontan no se tolera bien la disminución del volumen venoso sistémico.', d: true, n: 'Verdadero. El flujo pulmonar es pasivo; la pérdida de volumen venoso y el aumento de la RVP reducen el flujo [[K8 C2 s. 946]].' },
    { t: 'En la taquicardia por reentrada intraauricular tratada con ablación, el éxito agudo es superior al 90%, pero la recurrencia es frecuente.', d: true, n: 'Verdadero. Se comunica una recurrencia del 34–54%; la fisiología de Fontan y la edad avanzada son factores de riesgo [[K8 C2 s. 947]].' },
    { t: 'Al paciente cuya hemodinámica se deteriora durante la RM debe sacársele a un entorno donde pueda usarse con seguridad el equipo de reanimación.', d: true, n: 'Verdadero. Se saca al paciente del escáner y la reanimación se realiza en un lugar seguro [[K8 C2 s. 949]].' }
  ]);
})();
