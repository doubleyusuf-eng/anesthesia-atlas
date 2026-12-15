(function () {
  'use strict';

  VERI.sorular = VERI.sorular || {};

  function sekil(id, baslik, ekstra) {
    const ic = Array.isArray(ekstra)
      ? `<p class="viz-alt-metin">${baslik}:</p><ul>${ekstra.map((m) => `<li>${m}</li>`).join('')}</ul>`
      : `<p class="viz-alt-metin">${ekstra || baslik}</p>`;
    return `<div class="viz"><div class="viz-baslik">${baslik}</div><div data-viz="${id}">${ic}</div><p class="viz-cap" aria-live="polite"></p></div>`;
  }

  SAYFALAR['dersler/klinik/19c'] = {
    grup: 'dersler',
    eyebrow: 'Anestesia clínica · Capítulo 19 · Lección 19c',
    baslik: 'Fluidoterapia pediátrica, anestesia regional, recuperación y laringoespasmo',
    lede: 'Mantenimiento 4-2-1 y cálculo del déficit preoperatorio, fisiología HbF→HbA con reposición de pérdidas sanguíneas y de líquidos al tercer espacio, bloqueos caudal y periféricos, sedación fuera del quirófano, algoritmo del laringospasmo, crup postintubación y analgesia pediátrica.',
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">
  <a href="#/dersler/klinik/19c" data-scroll="kl19c-sivi">Reposición de líquidos y sangre</a>
  <a href="#/dersler/klinik/19c" data-scroll="kl19c-kaudal">Anestesia regional y caudal</a>
  <a href="#/dersler/klinik/19c" data-scroll="kl19c-sedasyon">Técnicas de sedación</a>
  <a href="#/dersler/klinik/19c" data-scroll="kl19c-laringospazm">Recuperación y laringospasmo</a>
  <a href="#/dersler/klinik/19c" data-scroll="kl19c-krup-agri">Crup y dolor posoperatorio</a>
  <a href="#/dersler/klinik/19c" data-scroll="kl19c-p1">Part I</a>
  <a href="#/dersler/klinik/19c" data-scroll="kl19c-p2">Part II</a>
  <a href="#/dersler/klinik/19c" data-scroll="kl19c-ozet">Resumen</a>
</nav>

<section class="wrap blk ders-sec" id="kl19c-sivi">
  <h2>Necesidades perioperatorias de líquidos, déficit de ayuno y transfusión</h2>
  <p class="intro">En los niños pequeños el margen de error en el aporte y la pérdida de líquidos es mínimo; para evitar una sobrecarga innecesaria se emplean bombas de infusión programables, buretas con cámara de microgoteo y líneas de lavado de fármacos con poco espacio muerto [[K7 s. 1701–1702]].</p>

  <p>En neonatos y lactantes en quienes la fluidoterapia intravenosa no se controla con rigor, la <strong>sobrecarga de líquidos</strong> puede instaurarse con rapidez; venas clínicamente marcadas, enrojecimiento de la piel, aumento de la presión arterial, descenso del sodio sérico y <strong>desaparición del pliegue cutáneo de los párpados superiores</strong> son signos característicos del exceso de líquido [[K7 s. 1702]]. La fluidoterapia perioperatoria se planifica en tres componentes: <strong>mantenimiento</strong>, <strong>déficits preoperatorios</strong> y <strong>reposición de pérdidas (sangre y líquidos al tercer espacio)</strong> [[K7 s. 1702]].</p>

  <p><strong>Necesidades de líquido de mantenimiento (regla 4:2:1):</strong> la velocidad horaria de mantenimiento se calcula como <code>4 mL/kg/h</code> para los primeros <code>10 kg</code> de peso, <code>2 mL/kg/h</code> para los siguientes <code>10 kg</code> y <code>1 mL/kg/h</code> por cada kilogramo por encima de <code>20 kg</code> [[K7 s. 1702]]. Aunque la elección del líquido de mantenimiento sigue siendo controvertida, con <code>20 mEq/L de KCl</code> añadidos, <strong><code>D5 1/2 SF</code></strong> aporta glucosa y electrolitos suficientes a estas velocidades; en cambio, como la capacidad del neonato para eliminar la carga de sodio es limitada, <strong><code>D5 1/4 SF</code></strong> puede ser más adecuado [[K7 s. 1702]]. Para mantener la euglucemia (<code>40–125 mg/dL</code>), los niños de hasta <code>8 años</code> necesitan <code>6 mg/kg/min</code> de glucosa y los neonatos prematuros <code>6–8 mg/kg/min</code>; en niños mayores y adultos, aun con líquidos sin glucosa, la glucogenólisis y la gluconeogénesis hepáticas mantienen la normoglucemia [[K7 s. 1702]]. Como la producción hepática de glucosa es muy variable en la cirugía mayor y la enfermedad crítica, sobre todo en neonatos y lactantes durante intervenciones largas, la velocidad de infusión de glucosa debe ajustarse según mediciones frecuentes de glucemia para evitar tanto la hipoglucemia como la hiperglucemia [[K7 s. 1702]].</p>

  <div class="note plain"><b>Nota del Atlas · Guía actual.</b> El libro recomienda para el mantenimiento D5 1/2 SF, hipotónico. Las guías pediátricas actuales, por el riesgo de hiponatremia, recomiendan para el mantenimiento perioperatorio una solución isotónica (equilibrada) de electrolitos con glucosa.</div>

  <p><strong>Déficit preoperatorio de líquidos:</strong> además de la infusión de mantenimiento, debe reponerse el déficit acumulado durante el ayuno preoperatorio; por ejemplo, en un lactante de <code>5 kg</code> que lleva <code>4 h</code> sin recibir líquidos se acumula un déficit de <code>5 kg × 4 mL/kg/h × 4 h = 80 mL</code> [[K7 s. 1702]]. A diferencia de los adultos, los lactantes responden a la deshidratación <strong>con una caída de la presión arterial sin aumento de la frecuencia cardiaca</strong> [[K7 s. 1702]]. Los déficits preoperatorios se añaden con frecuencia al mantenimiento horario y se administran en fracciones: <strong>en la 1.ª hora el <code>50%</code> y el <code>25%</code> tanto en la 2.ª como en la 3.ª hora</strong> (en el ejemplo de <code>5 kg</code>, la primera hora <code>80/2 + 20 = 60 mL</code> y la segunda y la tercera <code>80/4 + 20 = 40 mL</code>) [[K7 s. 1702]]. Para no desencadenar hiperglucemia no deben administrarse en bolo soluciones con glucosa; los déficits suelen reponerse con soluciones salinas equilibradas o hipotónicas como el <strong>lactato de Ringer</strong> o <code>SF 1/2</code>, porque el suero fisiológico tiene el inconveniente de producir acidosis hiperclorémica [[K7 s. 1702–1703]].</p>

  <p><strong>Pérdida de sangre, transición HbF→HbA y transfusión:</strong> la volemia por kilogramo del niño es proporcionalmente mayor que la del adulto (<code>65–75 mL/kg</code>): <code>100 mL/kg</code> en el neonato prematuro, <code>85–90 mL/kg</code> en el neonato a término y <code>80 mL/kg</code> en el lactante [[K7 s. 1703]]. El hematocrito inicial del <code>55%</code> del neonato sano a término desciende fisiológicamente hasta el <code>30% a los 3 meses</code> y vuelve a subir al <code>35% a los 6 meses</code>; en el mismo periodo, la hemoglobina fetal que al nacer es del <code>75%</code> (<strong>HbF</strong>, con alta afinidad por el O2, baja PaO2 y mala liberación de oxígeno a los tejidos) cede su lugar <code>a los 6 meses</code> a casi el <code>100%</code> de hemoglobina del adulto (<strong>HbA</strong>, con baja afinidad por el O2 y buena liberación de oxígeno a los tejidos) [[K7 s. 1703]]. Tradicionalmente, cada <code>1 mL</code> de sangre perdida hasta el límite inferior de hematocrito establecido se reponía con <code>3 mL</code> de lactato de Ringer sin glucosa o <code>1 mL de albúmina al 5%</code>; hoy, para evitar la sobrecarga de líquidos, la pérdida de sangre suele compensarse con coloides (albúmina) o directamente con concentrado de hematíes [[K7 s. 1703]].</p>

  <p>El hematocrito objetivo para la transfusión puede mantenerse en un umbral alto, como el <code>40%</code>, en neonatos prematuros y enfermos, mientras que en niños mayores sanos suele tolerarse bien un hematocrito del <code>20–26%</code> [[K7 s. 1703]]. Como el volumen intravascular de neonatos y lactantes es pequeño, las transfusiones rápidas de sangre aumentan el riesgo de alteraciones electrolíticas como hiperglucemia, hiperpotasemia e hipocalcemia [[K7 s. 1703]]. Cuando la pérdida de sangre supera <code>1–2</code> volemias deben administrarse <code>10–15 mL/kg</code> de plasma fresco congelado (PFC) y plaquetas; sobre todo en las hemorragias traumáticas, el enfoque actual favorece administrar antes el plasma y las plaquetas dentro del protocolo de transfusión masiva [[K7 s. 1703]]. Por cada <code>10 kg</code>, <code>1 unidad</code> de plaquetas aumenta el recuento en unas <code>50.000/µL</code>, y la dosis pediátrica de crioprecipitado es también <code>1 unidad / 10 kg</code> [[K7 s. 1703]]. La <strong>pérdida de líquido al tercer espacio</strong> no puede medirse y se estima según el traumatismo quirúrgico (hoy es discutible su existencia y si se debe a un exceso de líquido): se recomiendan <code>0–2 mL/kg/h</code> de lactato de Ringer en una intervención atraumática (p. ej., cirugía del estrabismo) y <code>6–10 mL/kg/h</code> en las traumáticas (p. ej., absceso abdominal) [[K7 s. 1704]].</p>

  <table class="tablo kl19c-tablo">
    <thead>
      <tr>
        <th>Parámetro</th>
        <th>Valor o fórmula pediátrica</th>
        <th>Énfasis en el manejo clínico</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Mantenimiento y glucosa</td>
        <td>Regla <code>4:2:1</code> · <code>≤8 años</code>: <code>6 mg/kg/min</code>, prematuro: <code>6–8 mg/kg/min</code> [[K7 s. 1702]]</td>
        <td>En el neonato, dada la limitada tolerancia a la carga de sodio, se prefiere <code>D5 1/4 SF</code>; no se administran bolos de glucosa [[K7 s. 1702]]</td>
      </tr>
      <tr>
        <td>Volumen sanguíneo estimado (VSE)</td>
        <td>Prematuro <code>100</code>, a término <code>85–90</code>, lactante <code>80</code>, adulto <code>65–75 mL/kg</code> [[K7 s. 1703]]</td>
        <td>Hto objetivo: hasta el <code>40%</code> en el enfermo/prematuro frente al <code>20–26%</code> en el niño sano [[K7 s. 1703]]</td>
      </tr>
      <tr>
        <td>Componentes sanguíneos en la hemorragia masiva</td>
        <td>PFC / plaquetas: <code>10–15 mL/kg</code> · Plaquetas / crioprecipitado: <code>1 U / 10 kg</code> [[K7 s. 1703]]</td>
        <td>En la transfusión rápida deben vigilarse de cerca la hiperpotasemia, la hipocalcemia y la hiperglucemia [[K7 s. 1703]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl19c_sivi_hesap', 'Calculadora pediátrica interactiva de mantenimiento 4-2-1, déficit de ayuno y VSE/transfusión', [
    'La regla 4-2-1 calcula de forma dinámica el mantenimiento horario (4/2/1 mL/kg/h) y la velocidad horaria de reposición del déficit de ayuno al 50%-25%-25%.',
    'La sobrecarga de líquidos se reconoce por venas marcadas, enrojecimiento, hipertensión, hiponatremia y pérdida del pliegue del párpado superior; se evitan los bolos de glucosa.',
    'El prematuro tiene un VSE de 100, el neonato a término de 85–90 y el lactante de 80 mL/kg; con una pérdida >1–2 volemias se administran 10–15 mL/kg de PFC/plaquetas y 1 U/10 kg de crioprecipitado.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19c-kaudal">
  <h2>Anestesia regional pediátrica, bloqueo caudal y técnicas periféricas</h2>
  <p class="intro">En los niños los bloqueos regionales suelen añadirse a la anestesia general, con lo que reducen la necesidad de anestésico general y mejoran la analgesia posoperatoria; la mayoría de los bloqueos periféricos se realizan con seguridad bajo guía ecográfica en niños anestesiados [[K7 s. 1704, 1706]].</p>

  <p>El <strong>bloqueo epidural caudal</strong> es un método frecuente y eficaz para la circuncisión, la reparación de hernia inguinal, la reparación de hipospadias, la cirugía anal, el pie zambo (<em>pie equinovaro</em>) y otras intervenciones infraumbilicales [[K7 s. 1704]]. Está contraindicado si hay infección, coagulopatía o una anomalía anatómica alrededor del hiato sacro; el paciente suele colocarse en decúbito lateral bajo anestesia ligera o sedación [[K7 s. 1704]]. Técnicamente se usa una aguja de <code>22 G</code> de bisel corto; si se aplica la pérdida de resistencia, por el posible riesgo de <strong>embolia gaseosa</strong> la jeringa de vidrio debe llenarse con <strong>suero salino</strong> y no con aire [[K7 s. 1704]]. Tras la característica sensación de «chasquido» (<em>resalte</em>) que indica que se ha atravesado la membrana sacrococcígea, se reduce el ángulo de entrada de la aguja y esta solo se avanza unos milímetros para no penetrar en el <strong>saco dural</strong> ni en el cuerpo anterior del sacro [[K7 s. 1704]].</p>

  <p>Tras avanzar la aguja, se aspira para comprobar si se obtiene sangre o LCR y el anestésico local se inyecta lentamente; que la dosis de prueba de <code>2 mL</code> con adrenalina <code>1:200.000</code> no produzca taquicardia ayuda a descartar la colocación intravascular [[K7 s. 1704–1705]]. Los agentes más usados son la <strong>bupivacaína al <code>0,125–0,25%</code></strong> o la <strong>ropivacaína al <code>0,2%</code></strong>, que tiene menor toxicidad cardiaca por miligramo; añadir adrenalina a la solución aumenta el grado de bloqueo motor, y la clonidina también se usa con frecuencia sola o combinada [[K7 s. 1705]]. La <strong>morfina (<code>25 mcg/kg</code>)</strong> o la <strong>hidromorfona (<code>6 mcg/kg</code>)</strong>, añadidas para prolongar la analgesia en pacientes hospitalizados, aumentan el riesgo de <strong>depresión respiratoria posoperatoria tardía</strong> [[K7 s. 1705]]. El volumen de anestésico local varía según el nivel dermatómico buscado: se necesitan <strong><code>0,5 mL/kg</code> para un bloqueo sacro</strong> y <strong><code>1,25 mL/kg</code> para un bloqueo torácico medio</strong>; una sola inyección suele actuar durante <code>4–12 h</code> y la retención urinaria no es un problema tras una sola dosis caudal [[K7 s. 1705]]. Para un bloqueo prolongado pueden administrarse en infusión continua por un catéter caudal de <code>20G</code> bupivacaína al <code>0,125%</code> o ropivacaína al <code>0,1%</code> (<code>0,2–0,4 mg/kg/h</code>) o fentanilo (<code>2 mcg/mL</code>, a razón de <code>0,6 mcg/kg/h</code>); las complicaciones raras son la toxicidad sistémica del anestésico local (convulsiones, hipotensión, arritmia), el bloqueo espinal y la depresión respiratoria [[K7 s. 1705]].</p>

  <p><strong>Otros bloqueos centrales y periféricos:</strong> en niños anestesiados pueden colocarse catéteres epidurales lumbares y torácicos por línea media o paramediana con pérdida de resistencia estándar; en niños pequeños se han avanzado hasta el nivel torácico, con confirmación radiográfica, catéteres introducidos por vía caudal [[K7 s. 1705]]. Para la analgesia de la pared abdominal son eficaces el <strong>bloqueo TAP unilateral</strong> tras la reparación de una hernia inguinal, el <strong>bloqueo TAP bilateral</strong> en la incisión infraumbilical de la línea media y los <strong>bloqueos de la vaina del recto</strong> en las incisiones de la línea media del abdomen superior [[K7 s. 1705]]. En algunos centros se emplea la <strong>anestesia espinal</strong> en las intervenciones infraumbilicales de neonatos y lactantes: en los niños la hipotensión por simpatectomía es mínima, tras la anestesia espinal se canaliza con facilidad una vía IV en el pie y su uso se va generalizando a medida que crece la preocupación por la neurotoxicidad de los anestésicos generales [[K7 s. 1705–1706]].</p>

  <p>Como la mayoría de los niños no toleran los bloqueos estando despiertos, los bloqueos nerviosos periféricos se realizan y los catéteres se colocan generalmente bajo anestesia y bajo guía ecográfica [[K7 s. 1704, 1706]]. En la cirugía del miembro superior destacan los bloqueos del plexo braquial axilar, supraclavicular e infraclavicular; en cambio, como en adultos anestesiados se han descrito casos raros de <strong>inyección intramedular accidental</strong>, el <strong>bloqueo interescalénico</strong> en niños anestesiados solo debe hacerse en manos con experiencia en ecografía y en cirugías de la parte alta del hombro en las que otro bloqueo no bastaría [[K7 s. 1706]]. En el miembro inferior se realizan con facilidad los bloqueos del nervio femoral, del canal de los aductores y del nervio ciático (por vía glútea o poplítea), en dosis única o en infusión continua, además de bloqueos de nervios terminales como el peneano, ilioinguinal, digital, mediano y occipital [[K7 s. 1704, 1706]]. En los bloqueos la guía ecográfica se usa con más frecuencia que la neuroestimulación [[K7 s. 1704]].</p>

  ${sekil('kl19c_kaudal', 'Anatomía de la anestesia caudal pediátrica y técnica de avance de la aguja', [
    'Se usa una aguja de bisel corto de 22G y una jeringa de pérdida de resistencia con suero salino para evitar la embolia gaseosa; tras el «chasquido» de la membrana sacrococcígea se reduce el ángulo.',
    'Para no entrar en el saco dural ni en el cuerpo anterior del sacro, tras la membrana la aguja se avanza solo unos milímetros; la taquicardia con la dosis de prueba (2 mL de adrenalina 1:200.000) indica colocación IV.',
    'El volumen es de 0,5 mL/kg en el bloqueo sacro y de 1,25 mL/kg en el torácico medio (efecto de 4–12 h); con una sola dosis caudal la retención urinaria no es un problema.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19c-sedasyon">
  <h2>Sedación pediátrica en procedimientos dentro y fuera del quirófano</h2>
  <p class="intro">En los procedimientos no quirúrgicos como los estudios de imagen, la broncoscopia, la endoscopia, el cateterismo cardiaco o el enyesado, rigen los mismos estándares de seguridad anestésica en todo el espectro, desde la ansiólisis mínima hasta la sedación profunda [[K7 s. 1706]].</p>

  <p>Al sedar a pacientes pediátricos dentro o fuera del quirófano, los anestesiólogos están sujetos también en la sedación moderada y profunda a <strong>los mismos estándares de preparación preoperatoria (p. ej., reglas de ayuno), evaluación, monitorización y cuidados posoperatorios</strong> que en la anestesia general [[K7 s. 1706]]. En procedimientos como los estudios de imagen, la broncoscopia, la endoscopia digestiva, el cateterismo cardiaco, el cambio de apósitos, el enyesado y la aspiración de médula ósea, según el paciente y el procedimiento, la necesidad puede variar desde la ansiólisis mínima hasta la sedación moderada/consciente y analgesia, la sedación profunda y la anestesia general completa [[K7 s. 1706]]. Las complicaciones más frecuentes durante la sedación moderada o profunda son la <strong>obstrucción de la vía aérea y la hipoventilación</strong>; en la sedación profunda y la anestesia general se suma el riesgo de depresión cardiovascular y, cuando se combinan varios sedantes, deben reducirse las dosis por la depresión respiratoria y circulatoria sinérgica [[K7 s. 1706–1707]]. Con todos los agentes es obligatorio aportar oxígeno suplementario y vigilar de cerca la vía aérea, la ventilación y los signos vitales [[K7 s. 1707]].</p>

  <table class="tablo kl19c-tablo">
    <thead>
      <tr>
        <th>Agente sedante</th>
        <th>Vía de administración y dosis</th>
        <th>Eficacia y advertencia de seguridad</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Hidrato de cloral</td>
        <td>Oral o rectal <code>25–100 mg/kg</code> (agente histórico) [[K7 s. 1707]]</td>
        <td>Es una mala elección por su inicio lento, que llega hasta <code>60 min</code>, la somnolencia prolongada con una semivida de <code>8–11 h</code> y la <strong>tendencia a la arritmia cardiaca</strong> con dosis de sedación moderada [[K7 s. 1707]]</td>
      </tr>
      <tr>
        <td>Midazolam</td>
        <td>Oral <code>0,5 mg/kg</code> o IV <code>0,1–0,15 mg/kg</code> [[K7 s. 1707]]</td>
        <td>Su efecto se revierte con rapidez con <strong>flumazenilo</strong>; al combinar varios fármacos deben reducirse las dosis por la depresión respiratoria y CV sinérgica [[K7 s. 1707]]</td>
      </tr>
      <tr>
        <td>Propofol</td>
        <td>Titulación IV o infusión TCI (<em>Diprifusor</em>) [[K7 s. 1707]]</td>
        <td>Con diferencia, es el agente más útil, pero no está aprobado para la sedación en la UCI pediátrica ni para personal sin formación en anestesia general; con dosis altas la ML se tolera bien, y son imprescindibles el O2 y la vigilancia estrecha [[K7 s. 1707]]</td>
      </tr>
      <tr>
        <td>Dexmedetomidina</td>
        <td>Administración intranasal (sin necesidad de vía IV) [[K7 s. 1707]]</td>
        <td>Es útil sobre todo para los estudios de imagen en lactantes que no tienen vía IV o no la necesitan [[K7 s. 1707]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl19c_sedasyon', 'Manejo de la sedación pediátrica en procedimientos dentro y fuera del quirófano', [
    'En la sedación moderada/profunda los estándares de ayuno, evaluación, monitorización y cuidados posoperatorios son los mismos que en la anestesia general; los problemas más frecuentes son la obstrucción de la vía aérea y la hipoventilación.',
    'El hidrato de cloral (semivida de 8–11 h, arritmia) es una mala elección; el midazolam se revierte con flumazenilo y el propofol TCI (Diprifusor) solo lo administra un equipo formado, con O2 y vigilancia respiratoria.',
    'La dexmedetomidina intranasal es eficaz en la sedación para estudios de imagen de lactantes sin acceso IV.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19c-laringospazm">
  <h2>Despertar, momento de la extubación y algoritmo del laringospasmo</h2>
  <p class="intro">Los niños son especialmente propensos a dos complicaciones frecuentes tras la anestesia, el laringospasmo y el crup postintubación; el dolor posoperatorio exige también una vigilancia estrecha, como en el adulto [[K7 s. 1707]].</p>

  <p>El lugar donde se extuba a los niños tras la anestesia general varía según el centro: en algunos hospitales pediátricos todos los niños se trasladan a la unidad de recuperación posanestésica (URPA) con el TET o la ML colocados y la enfermera de la URPA los extuba cuando cumplen unos criterios establecidos, mientras que en otros centros casi todos se extuban en el quirófano; con ambos protocolos se comunica una seguridad elevada [[K7 s. 1707]].</p>

  <p>El <strong>laringospasmo</strong> es un espasmo intenso e involuntario de los músculos de la laringe por la estimulación del <strong>nervio laríngeo superior</strong>; puede aparecer sin tubo endotraqueal en la inducción, en el despertar o en cualquier momento intermedio (si ocurre con el tubo colocado, pasa inadvertido) [[K7 s. 1708]]. Es claramente más frecuente en los niños pequeños que en los adultos (<strong>aproximadamente <code>1:50</code> anestesias</strong>) y se observa sobre todo en <strong>lactantes de <code>1–3 meses</code></strong>; una infección respiratoria alta reciente o la <strong>exposición pasiva al humo de tabaco</strong> aumentan el riesgo de forma notable [[K7 s. 1708]].</p>

  <p>Para prevenir el laringospasmo debe extubarse al paciente <strong>completamente despierto</strong> (cuando abre los ojos) o <strong>bajo anestesia profunda</strong> (respira espontáneamente pero no deglute ni tose); aunque no hay pruebas firmes de la superioridad de uno de estos dos extremos sobre el otro, se acepta de forma general que la <strong>extubación en un plano superficial</strong> entre ambos es más peligrosa [[K7 s. 1708]]. Aunque el laringospasmo suele aparecer justo tras la extubación, también puede desarrollarse cuando el niño que despierta en la sala de recuperación se ahoga con sus secreciones faríngeas; por ello, todos los pacientes pediátricos somnolientos deben vigilarse en <strong>decúbito lateral</strong> para que las secreciones orales fluyan lejos de las cuerdas vocales, y la presencia de los padres junto a la cama mientras el niño despierta puede reducir su ansiedad [[K7 s. 1708]].</p>

  <div class="card">
    <p><strong>Protocolo de tratamiento urgente escalonado del laringospasmo:</strong></p>
    <ul>
      <li><strong>Paso 1 (apertura mecánica):</strong> se aplican ventilación suave con presión positiva (VPP) y subluxación mandibular (<em>avance mandibular</em>) [[K7 s. 1708]].</li>
      <li><strong>Paso 2 (profundización farmacológica):</strong> profundizar la anestesia con propofol IV o administrar lidocaína IV (<code>1–1,5 mg/kg</code>) [[K7 s. 1708]].</li>
      <li><strong>Paso 3 (resolución del espasmo con un relajante muscular):</strong> parálisis y ventilación controlada con succinilcolina IV (<code>0,5–1 mg/kg</code>) o rocuronio IV (<code>0,4 mg/kg</code>); si no hay acceso IV y las medidas conservadoras fracasan, se administra succinilcolina IM (<code>4–6 mg/kg</code>) junto con atropina [[K7 s. 1708]].</li>
    </ul>
  </div>

  ${sekil('kl19c_laringospazm', 'Prevención del laringospasmo y algoritmo de tratamiento urgente paso a paso', [
    'Aparece por estimulación del nervio laríngeo superior en ~1:50 anestesias (sobre todo a los 1–3 meses; infección respiratoria alta y tabaquismo pasivo↑); se debe extubar al paciente completamente despierto o bajo anestesia profunda.',
    'Tratamiento: VPP suave + subluxación mandibular → propofol IV / lidocaína IV (1–1,5 mg/kg) → succinilcolina IV (0,5–1 mg/kg) o rocuronio (0,4 mg/kg).',
    'Sin vía IV se elige succinilcolina IM (4–6 mg/kg) con atropina; en la URPA el niño somnoliento se coloca en decúbito lateral para el drenaje de secreciones.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19c-krup-agri">
  <h2>Crup postintubación y manejo del dolor posoperatorio</h2>
  <p class="intro">El edema de la mucosa a nivel del cartílago cricoides puede causar un cuadro de crup en las primeras 3 h tras la extubación; en la analgesia posoperatoria, las estrategias multimodales que combinan técnicas regionales y analgésicos no opioides y los protocolos de PCA adaptados a la edad reducen la carga de opioides [[K7 s. 1708–1709]].</p>

  <p>El <strong>crup postintubación</strong> se debe al edema glótico o traqueal y, como el punto más estrecho de la vía aérea pediátrica es el <strong>cartílago cricoides</strong>, se desarrolla con más frecuencia allí [[K7 s. 1708]]. Cuando se usa un TET de tamaño adecuado que permite una ligera fuga de aire a una presión de <code>10–25 cm H2O</code>, el riesgo de crup es claramente menor; en cambio, la <strong>primera infancia (<code>1–4 años</code>)</strong>, los intentos repetidos de intubación, un TET demasiado grande, la cirugía prolongada, las intervenciones de cabeza y cuello y el movimiento excesivo del tubo colocado (tos o giro de la cabeza del paciente) aumentan el riesgo [[K7 s. 1708–1709]]. El cuadro de crup aparece más tarde que el laringospasmo, pero casi siempre se manifiesta <strong>en las <code>3 h</code> siguientes a la extubación</strong> [[K7 s. 1709]]. En la prevención, la <strong>dexametasona IV (<code>0,25–0,5 mg/kg</code>)</strong> puede reducir el desarrollo del edema, mientras que para tratar los síntomas ya instaurados suele ser eficaz la <strong>inhalación de adrenalina racémica nebulizada</strong> (<code>0,25–0,5 mL</code> de una solución al <code>2,25%</code> en <code>2,5 mL</code> de suero fisiológico) [[K7 s. 1709]].</p>

  <p><strong>Manejo del dolor posoperatorio:</strong> el uso de bloqueos regionales y de técnicas con catéter ha aumentado con rapidez en el control eficaz del dolor pediátrico [[K7 s. 1709]]. Los opioides parenterales de uso frecuente son el <strong>fentanilo (<code>1–2 mcg/kg</code>)</strong>, la <strong>morfina (<code>0,05–0,1 mg/kg</code>)</strong> y la <strong>hidromorfona (<code>15 mcg/kg</code>)</strong>, y las pautas multimodales con <strong>ketorolaco (<code>0,5–0,75 mg/kg</code>)</strong>, <strong>dexmedetomidina IV</strong> y <strong>paracetamol</strong> oral, rectal o IV reducen de forma notable la necesidad de opioides (el paracetamol es una buena alternativa al ketorolaco) [[K7 s. 1709]].</p>

  <p>Según la madurez y la educación previa a la intervención, la <strong>analgesia controlada por el paciente (PCA), incluso en niños desde los <code>5 años</code></strong>, puede usarse con éxito [[K7 s. 1709]]. En la PCA, con un intervalo de bloqueo de <code>10 min</code>, la dosis a demanda recomendada es de <code>20 mcg/kg</code> para la morfina y de <code>5 mcg/kg</code> para la hidromorfona; añadir una infusión basal continua, como en los adultos (morfina <code>0–12 mcg/kg/h</code>, hidromorfona <code>0–3 mcg/kg/h</code>), aumenta el riesgo de depresión respiratoria, y la morfina también puede administrarse por vía subcutánea [[K7 s. 1709]]. La analgesia controlada por la enfermera y por los padres, aunque sigue siendo controvertida, es una opción muy usada en la práctica clínica [[K7 s. 1709]]. En la analgesia epidural continua se suele añadir a soluciones de bupivacaína al <code>0,1–0,125%</code> o ropivacaína al <code>0,1–0,2%</code> fentanilo a <code>2–2,5 mcg/mL</code> (o morfina/hidromorfona equivalente) y se infunde a <code>0,1–0,4 mL/kg/h</code> según el lugar del catéter y el peso del paciente; las infusiones continuas de bloqueo nervioso periférico se utilizan con menos frecuencia que en los adultos [[K7 s. 1709]].</p>

  <table class="tablo kl19c-tablo">
    <thead>
      <tr>
        <th>Área de recuperación / dolor</th>
        <th>Agente o protocolo aplicado</th>
        <th>Momento y nota crítica de seguridad</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Crup postintubación</td>
        <td>Prevención: dexametasona IV <code>0,25–0,5 mg/kg</code> · Tratamiento: adrenalina racémica nebulizada (<code>0,25–0,5 mL al 2,25%</code> en <code>2,5 mL</code> de SF) [[K7 s. 1709]]</td>
        <td>Se debe al edema del cartílago cricoides; es frecuente a los <code>1–4 años</code> y si no hay fuga a <code>10–25 cm H2O</code>; casi siempre aparece <code>≤3 h</code> tras la extubación [[K7 s. 1708–1709]]</td>
      </tr>
      <tr>
        <td>Analgesia multimodal y PCA</td>
        <td>Fentanilo <code>1–2 mcg/kg</code>, morfina <code>0,05–0,1 mg/kg</code>, hidromorfona <code>15 mcg/kg</code> · Ketorolaco <code>0,5–0,75 mg/kg</code> + dexmedetomidina + paracetamol [[K7 s. 1709]]</td>
        <td>PCA en niños de <code>≥5 años</code> (bloqueo de 10 min: morfina <code>20 mcg/kg</code>, hidromorfona <code>5 mcg/kg</code>); la infusión continua aumenta la depresión respiratoria [[K7 s. 1709]]</td>
      </tr>
      <tr>
        <td>Infusión epidural continua</td>
        <td>Bupivacaína al <code>0,1–0,125%</code> o ropivacaína al <code>0,1–0,2%</code> + fentanilo <code>2–2,5 mcg/mL</code> (<code>0,1–0,4 mL/kg/h</code>) [[K7 s. 1709]]</td>
        <td>Se ajusta al nivel del catéter y al tamaño del paciente; los catéteres de bloqueo nervioso periférico continuo son menos frecuentes en niños que en adultos [[K7 s. 1709]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl19c_krup_agri', 'Tratamiento del crup tras la intubación y protocolos de analgesia multimodal pediátrica', [
    'El crup postintubación (1–4 años, TET grande/intentos repetidos de intubación/movimiento de la cabeza) aparece en las 3 h siguientes a la extubación; para la prevención se usa dexametasona IV 0,25–0,5 mg/kg y para el tratamiento, adrenalina racémica nebulizada.',
    'Analgesia multimodal: el ketorolaco (0,5–0,75 mg/kg), el paracetamol (VO/rectal/IV) y la dexmedetomidina IV reducen la necesidad de opioides; la PCA puede usarse desde los 5 años.',
    'PCA (bloqueo de 10 min): morfina 20 mcg/kg o hidromorfona 5 mcg/kg (la infusión basal aumenta la depresión respiratoria); infusión epidural de bupivacaína al 0,1–0,125%/ropivacaína al 0,1–0,2% + fentanilo 0,1–0,4 mL/kg/h.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19c-p1">
  <h2>Part I · Práctica de MTF (preguntas múltiples de verdadero o falso)</h2>
  <p class="intro">3 preguntas V/F de cinco afirmaciones sobre los protocolos del Capítulo 42 de K7: líquidos y transfusión pediátricos, anestesia caudal/regional, sedación, laringospasmo y crup/dolor.</p>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19c-1"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19c-2"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19c-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl19c-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <p><strong>Escenario.</strong> En un lactante varón de 3 meses y 5 kg que, tras 4 h de ayuno, va a someterse a una reparación electiva de hipospadias, se coloca un catéter IV después de la inducción con sevoflurano y se planea un bloqueo caudal para la analgesia posquirúrgica. Al final de la intervención, justo tras la extubación, aparecen estridor inspiratorio, obstrucción completa de la vía aérea y desaturación de oxígeno.</p>
    <p><strong>Pregunta.</strong> Explique en este lactante de 5 kg el plan perioperatorio de líquidos de las primeras 3 h (mantenimiento + déficit de ayuno), la situación fisiológica del hematocrito/Hb a los 3 meses, la técnica segura del bloqueo caudal y el tratamiento escalonado del laringospasmo que aparece tras la extubación.</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Cálculo del mantenimiento 4-2-1 y del déficit de ayuno:</strong> en un lactante de 5 kg el mantenimiento horario es 5 × 4 = 20 mL/h y el déficit de 4 h de ayuno es 20 × 4 = 80 mL [[K7 s. 1702]]. El déficit se repone con la regla del 50%–25%–25%: 80/2 + 20 = 60 mL en la 1.ª hora y 80/4 + 20 = 40 mL en la 2.ª y la 3.ª; para evitar la hiperglucemia no se administran bolos de glucosa, y se elige lactato de Ringer o SF 1/2 para el déficit y D5 1/2 SF + 20 mEq/L de KCl para el mantenimiento (D5 1/4 SF en el neonato por su tolerancia limitada al sodio) [[K7 s. 1702–1703]].</li>
    <li><strong>Fisiología del hematocrito y de la volemia a los 3 meses:</strong> en el lactante el VSE es de 80 mL/kg (400 mL) [[K7 s. 1703]]. El hematocrito del 55% del neonato sano a término desciende fisiológicamente hasta el 30% a los 3 meses. El 75% de HbF da paso a ~100% de HbA a los 6 meses y el Hto sube al 35%; los lactantes responden a la deshidratación con hipotensión sin taquicardia [[K7 s. 1702–1703]].</li>
    <li><strong>Bloqueo caudal seguro:</strong> con una aguja de 22G de bisel corto y, para evitar la embolia gaseosa, una jeringa llena de suero salino, tras la sensación de «chasquido» al atravesar la membrana sacrococcígea se reduce el ángulo y la aguja solo se avanza unos milímetros; tras aspirar para comprobar si se obtiene sangre o LCR, la ausencia de taquicardia con una dosis de prueba de 2 mL con adrenalina 1:200.000 ayuda a descartar la colocación IV; para una intervención sacra/infraumbilical se inyectan lentamente 0,5 mL/kg (bupivacaína al 0,125–0,25% o ropivacaína al 0,2%) (con una sola dosis la retención urinaria no es un problema) [[K7 s. 1704–1705]].</li>
    <li><strong>Tratamiento del laringospasmo tras la extubación:</strong> es más frecuente en lactantes de 1–3 meses; se aplican de inmediato VPP suave + subluxación mandibular (avance mandibular), si no hay respuesta se profundiza con propofol IV o lidocaína IV (1–1,5 mg/kg) y, si no se resuelve, se pasa a la ventilación controlada con succinilcolina IV (0,5–1 mg/kg) o rocuronio (0,4 mg/kg) (sin vía IV, succinilcolina IM 4–6 mg/kg con atropina) [[K7 s. 1708]].</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> En el examen oral enuncie con claridad la distribución horaria de 60–40–40 mL del déficit de 80 mL, por qué se reduce el ángulo de la aguja tras la membrana sacrococcígea y el tratamiento del laringospasmo en 3 pasos.</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> Si 2 h después de la extubación aparece estridor, el examinador puede preguntar cuál es el diagnóstico (crup postintubación, en ≤3 h) y su tratamiento (dexametasona IV 0,25–0,5 mg/kg + adrenalina racémica nebulizada).</div>
</section>

<section class="wrap blk ders-sec" id="kl19c-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>El mantenimiento pediátrico se calcula con la <strong>regla 4-2-1</strong> (<code>≤8 años 6 mg/kg/min</code> de glucosa; <code>D5 1/4 SF</code> en el neonato); el déficit de 4 h de ayuno se reparte al <code>50%–25%–25%</code> y no se administran bolos de glucosa; la sobrecarga de líquidos produce pérdida del pliegue del párpado e hiponatremia [[K7 s. 1702]].</li>
    <li>La volemia es de <code>100</code> en el prematuro, <code>85–90</code> en el neonato a término y <code>80 mL/kg</code> en el lactante; a los 3 meses el Hto fisiológico baja al <code>30%</code>; en la pérdida masiva se administran <code>10–15 mL/kg</code> de PFC/plaquetas y <code>1 U/10 kg</code> de crioprecipitado (en la transfusión rápida, hiperpotasemia/hipocalcemia) [[K7 s. 1703]].</li>
    <li>En la caudal se reduce el ángulo tras el «chasquido» con una aguja de bisel corto de <code>22G</code> y una jeringa con suero salino (¡evite el saco dural!); bloqueo sacro <code>0,5 mL/kg</code> → torácico medio <code>1,25 mL/kg</code> de bupivacaína al <code>0,125–0,25%</code> o ropivacaína al <code>0,2%</code>; el bloqueo interescalénico bajo anestesia exige experiencia y una indicación estricta [[K7 s. 1704–1706]].</li>
    <li>En la sedación rigen los estándares de la anestesia general; el hidrato de cloral (arritmia, 8–11 h) es una mala elección, el midazolam se revierte con flumazenilo, el propofol lo administra un equipo formado con vigilancia estrecha y la dexmedetomidina IN es eficaz en los estudios de imagen [[K7 s. 1706–1707]].</li>
    <li>El laringospasmo (<code>1:50</code>, sobre todo a los <code>1–3 meses</code>) se previene extubando al paciente completamente despierto o bajo anestesia profunda y se trata con VPP + avance mandibular → propofol/lidocaína → succinilcolina IV <code>0,5–1 mg/kg</code>; el crup aparece en <code>≤3 h</code> y se maneja con <strong>dexametasona + adrenalina racémica nebulizada</strong> [[K7 s. 1708–1709]].</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="19c"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/19b">← Anterior: Riesgo pediátrico, preparación preoperatoria, inducción y vía aérea</a>
    <a href="#/dersler/klinik/19d">Siguiente: Urgencias quirúrgicas neonatales (HDC, FTE, píloro) y situaciones pediátricas especiales →</a>
  </nav>
</section>
`,
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler };
  }

  VERI.sorular['kl19c-1'] = soru(
    1,
    '¿Cuáles de las siguientes afirmaciones sobre la fluidoterapia perioperatoria pediátrica, el volumen sanguíneo y los principios de transfusión son verdaderas?',
    'K7 Capítulo 42 · Anestesia pediátrica',
    [
      {
        t: 'En un lactante de 5 kg que lleva 4 h sin recibir líquidos, según la regla 4:2:1 se acumula un déficit de ayuno de 80 mL y en la primera hora se administran en total 60 mL, al añadir la mitad al mantenimiento.',
        d: true,
        n: 'Verdadero. 5 kg × 4 mL/kg/h × 4 h = 80 mL de déficit; en la primera hora se suman la mitad (40 mL) y el mantenimiento horario (20 mL) para dar 60 mL, y en la 2.ª y la 3.ª horas se administran 40 mL en cada una [[K7 s. 1702]].'
      },
      {
        t: 'Los lactantes responden a la deshidratación como los adultos, primero con taquicardia marcada, y la presión arterial solo desciende en una fase muy tardía.',
        d: false,
        n: 'Falso. A diferencia de los adultos, los lactantes responden a la deshidratación con una caída de la presión arterial sin aumento de la frecuencia cardiaca [[K7 s. 1702]].'
      },
      {
        t: 'Como la capacidad del neonato para eliminar la carga de sodio es limitada, en el mantenimiento la solución D5 1/4 SF puede ser más adecuada que la D5 1/2 SF.',
        d: true,
        n: 'Verdadero. Por la capacidad limitada del neonato para manejar el sodio, en el mantenimiento se considera más adecuada la D5 1/4 SF [[K7 s. 1702]].'
      },
      {
        t: 'En un lactante sano nacido a término, el hematocrito del 55% al nacer desciende fisiológicamente hasta cerca del 30% a los 3 meses.',
        d: true,
        n: 'Verdadero. El hematocrito del 55% del neonato a término desciende al 30% a los 3 meses y sube al 35% a los 6 meses; en el mismo proceso la HbF cede su lugar a la HbA [[K7 s. 1703]].'
      },
      {
        t: 'En un paciente pediátrico, 1 unidad de plaquetas por cada 10 kg de peso aumenta el recuento de plaquetas en unas 5.000/µL.',
        d: false,
        n: 'Falso. Por cada 10 kg de peso, 1 unidad de plaquetas aumenta el recuento en unas 50.000/µL; la dosis de crioprecipitado es también 1 unidad/10 kg [[K7 s. 1703]].'
      }
    ]
  );

  VERI.sorular['kl19c-2'] = soru(
    2,
    '¿Cuáles de las siguientes afirmaciones sobre la anestesia caudal pediátrica, los bloqueos regionales y la sedación fuera del quirófano son verdaderas?',
    'K7 Capítulo 42 · Anestesia pediátrica',
    [
      {
        t: 'Tras la anestesia caudal con una sola dosis, la retención urinaria es un problema que exige el sondaje urinario sistemático en casi todos los niños.',
        d: false,
        n: 'Falso. Según K7, la retención urinaria no es un problema tras la anestesia caudal con una sola dosis [[K7 s. 1705]].'
      },
      {
        t: 'En el bloqueo caudal pediátrico, si se usa la técnica de pérdida de resistencia, la jeringa de vidrio debe llenarse con suero salino y no con aire para evitar la embolia gaseosa.',
        d: true,
        n: 'Verdadero. Por el riesgo de embolia gaseosa, en la pérdida de resistencia se usa suero salino y no aire; tras la membrana sacrococcígea se reduce el ángulo de la aguja y se avanza unos milímetros [[K7 s. 1704]].'
      },
      {
        t: 'Añadir 25 mcg/kg de morfina a la solución anestésica local caudal prolonga la analgesia en los pacientes hospitalizados y no aumenta el riesgo de depresión respiratoria tardía.',
        d: false,
        n: 'Falso. La morfina (25 mcg/kg) o la hidromorfona (6 mcg/kg) prolongan la analgesia, pero aumentan el riesgo de depresión respiratoria posoperatoria tardía [[K7 s. 1705]].'
      },
      {
        t: 'En niños anestesiados, por el riesgo de inyección intramedular, aunque sea infrecuente, el bloqueo interescalénico es sistemáticamente la primera opción, por delante del axilar.',
        d: false,
        n: 'Falso. Se recomiendan los bloqueos axilar, supraclavicular e infraclavicular; el interescalénico, por la rara inyección intramedular descrita en adultos, solo debe realizarlo personal con experiencia en ecografía y únicamente cuando sea imprescindible, como en la cirugía de la parte superior del hombro [[K7 s. 1706]].'
      },
      {
        t: 'El hidrato de cloral no es una buena opción en la sedación pediátrica por su larga semivida de 8–11 h y su tendencia a producir arritmia con dosis de sedación moderada.',
        d: true,
        n: 'Verdadero. El hidrato de cloral tiene un inicio lento (≤60 min), causa somnolencia prolongada y tiende a producir arritmia cardiaca con dosis altas [[K7 s. 1707]].'
      }
    ]
  );

  VERI.sorular['kl19c-3'] = soru(
    3,
    '¿Cuáles de las siguientes afirmaciones sobre el laringospasmo pediátrico, el crup postintubación y el manejo del dolor posoperatorio son verdaderas?',
    'K7 Capítulo 42 · Anestesia pediátrica',
    [
      {
        t: 'En cuanto al riesgo de laringospasmo, el momento más seguro para extubar es el plano superficial entre la anestesia profunda y el despertar completo.',
        d: false,
        n: 'Falso. En general, se considera más peligroso extubar en el plano superficial intermedio entre la anestesia profunda y el despertar completo [[K7 s. 1708]].'
      },
      {
        t: 'El laringospasmo aparece en aproximadamente 1 de cada 50 anestesias pediátricas y es más frecuente en lactantes de 1–3 meses.',
        d: true,
        n: 'Verdadero. El laringospasmo aparece por estimulación del nervio laríngeo superior con una frecuencia de ~1:50 y sobre todo en lactantes de 1–3 meses [[K7 s. 1708]].'
      },
      {
        t: 'La analgesia controlada por el paciente (PCA) solo es segura en niños mayores de 12 años, por lo que en los niños pequeños debe elegirse únicamente la infusión continua de opioides.',
        d: false,
        n: 'Falso. La PCA puede usarse con éxito incluso en niños desde los 5 años si tienen la madurez y la educación adecuadas; la infusión continua aumenta el riesgo de depresión respiratoria [[K7 s. 1709]].'
      },
      {
        t: 'Si no hay acceso intravenoso y el laringospasmo no se resuelve con medidas conservadoras, pueden administrarse 4–6 mg/kg de succinilcolina intramuscular junto con atropina.',
        d: true,
        n: 'Verdadero. Sin acceso IV, la succinilcolina IM (4–6 mg/kg) con atropina es la opción de rescate aceptada [[K7 s. 1708]].'
      },
      {
        t: 'El crup postintubación aparece más tarde que el laringospasmo, pero casi siempre se desarrolla en las 3 h siguientes a la extubación.',
        d: true,
        n: 'Verdadero. El crup aparece por edema cricoideo, generalmente a los 1–4 años, en las primeras 3 h tras la extubación; se maneja con dexametasona IV y adrenalina racémica nebulizada [[K7 s. 1708–1709]].'
      }
    ]
  );
})();
