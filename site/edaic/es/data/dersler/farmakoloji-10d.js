VERI.sorular = VERI.sorular || {};
VERI.sorular['far10d-1'] = {
  no: 1, kok: 'Evalúe los efectos y la cinética de los AINE.', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 161–163]]',
  onermeler: [
    { t: 'La mayoría de los metabolitos inactivos del diclofenaco se excretan por la bilis.', d: false, n: 'La orina representa el 60% y la bilis el 40%. [[K3 s. 161]]' },
    { t: 'El ketorolaco tiene un efecto analgésico potente.', d: true, n: 'Sus efectos analgésico y antipirético son potentes y su efecto antiinflamatorio es limitado. [[K3 s. 161]]' },
    { t: 'El enantiómero activo del ibuprofeno es la forma R.', d: false, n: 'La forma activa es el S-dexibuprofeno. [[K3 s. 162]]' },
    { t: 'La larga semivida de eliminación del tenoxicam permite una dosis única diaria.', d: true, n: 'La semivida de eliminación es de 72 h. [[K3 s. 162]]' },
    { t: 'El meloxicam se absorbe rápidamente en el intestino.', d: false, n: 'La absorción es lenta y casi completa. [[K3 s. 163]]' },
  ],
};
VERI.sorular['far10d-2'] = {
  no: 2, kok: 'Compare los inhibidores específicos de COX-2.', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 163–166]]',
  onermeler: [
    { t: 'El cociente de inhibición COX-1:COX-2 del celecoxib es 1:30.', d: true, n: 'El libro da un cociente de 1:30 para el celecoxib. [[K3 s. 163]]' },
    { t: 'El propio parecoxib es farmacológicamente activo.', d: false, n: 'El efecto aparece cuando el profármaco se convierte en valdecoxib. [[K3 s. 164–165]]' },
    { t: 'La semivida de eliminación del valdecoxib es de 8 h.', d: true, n: 'Se indican 8 h para el valdecoxib y 20 min para el parecoxib. [[K3 s. 166]]' },
    { t: 'La principal isoenzima en el metabolismo del etoricoxib es CYP3A4.', d: true, n: 'CYP3A4 es la que más contribuye a la oxidación hepática. [[K3 s. 166]]' },
    { t: 'La semivida del etoricoxib se prolonga en la insuficiencia renal aislada.', d: false, n: 'La semivida no cambia en la insuficiencia renal aislada y se prolonga en la insuficiencia hepática. [[K3 s. 166]]' },
  ],
};
VERI.sorular['far10d-3'] = {
  no: 3, kok: 'Evalúe los mecanismos y el seguimiento de los fármacos antirreumáticos.', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 167–168]]',
  onermeler: [
    { t: 'En la artritis reumatoide, el componente activo de la sulfasalazina es el 5-ASA.', d: false, n: 'En la artritis reumatoide, el componente activo es la sulfapiridina y en la enfermedad inflamatoria intestinal, el 5-ASA. [[K3 s. 168]]' },
    { t: 'En su uso reumatológico, el metotrexato se administra una vez por semana.', d: true, n: 'El metotrexato oral o parenteral se administra semanalmente. [[K3 s. 167]]' },
    { t: 'Se recomienda el cribado retiniano en quienes toman hidroxicloroquina a largo plazo.', d: true, n: 'El cribado retiniano forma parte del seguimiento del uso prolongado. [[K3 s. 168]]' },
    { t: 'Los FAME biológicos pueden reactivar la tuberculosis latente.', d: true, n: 'Las infecciones latentes pueden reactivarse y puede aumentar la predisposición a nuevas infecciones. [[K3 s. 168]]' },
    { t: 'En pacientes tratados con tocilizumab, el aumento de la PCR puede retrasarse durante una infección posoperatoria.', d: true, n: 'Al comenzar la infección, la respuesta de la PCR puede no ser todavía evidente. [[K3 s. 168]]' },
  ],
};

const A10D_NAV = [
  ['agri','Diclofenaco y otros AINE'], ['oksikam','Oxicams'], ['cox','Selectividad por COX-2'],
  ['pare','Parecoxib'], ['dmard','FAME convencionales'], ['ameliyat','Manejo perioperatorio'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen'],
];
SAYFALAR['dersler/farmakoloji/10d'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 2 · Capítulo 10 · Lección 10d',
  baslik: 'AINE individuales e inhibidores de la COX-2',
  lede: 'El ketorolaco proporciona una analgesia potente, pero su efecto sobre la inflamación es limitado. [[K3 s. 161]] Los fármacos antirreumáticos, en cambio, pueden reducir el dolor al modificar el curso de la enfermedad. [[K3 s. 167]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A10D_NAV.map(([id, ad]) => `<button type="button" data-scroll="a10d-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a10d-agri">
  <h2>Diclofenaco, ketorolaco, fenilbutazona e ibuprofeno</h2>
  <p class="intro">La potencia analgésica, el efecto antiinflamatorio y la toxicidad pesan de forma distinta en estos cuatro fármacos. [[K3 s. 161–162]]</p>
  <ul class="ozet">
    <li><b>Diclofenaco.</b> Se utiliza en el dolor posoperatorio y en el cólico renal. [[K3 s. 161]]</li>
    <li><b>Ketorolaco.</b> Su efecto analgésico es potente y su efecto antiinflamatorio es limitado. [[K3 s. 161]]</li>
    <li><b>Fenilbutazona.</b> Su potente efecto antiinflamatorio se acompaña de un riesgo hematológico grave. [[K3 s. 162]]</li>
    <li><b>Ibuprofeno.</b> En comparación con muchos otros AINE, causa menos efectos adversos y su efecto antiinflamatorio es más débil. [[K3 s. 162]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>¿Qué imagen especular del ibuprofeno es la activa?</h3></div><div data-viz="a10d_profil"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Proyección de Fischer del centro quiral. [[K3 s. 162]]</p></div>
  <h3>Diclofenaco</h3>
  <ul class="ozet">
    <li><b>Uso.</b> Este derivado del ácido fenilacético puede usarse solo en el dolor posoperatorio leve o moderado y, en el dolor intenso, para reducir la necesidad de opioides. [[K3 s. 161]] Resulta especialmente útil en el cólico renal. [[K3 s. 161]]</li>
    <li><b>Presentación y dosis.</b> Se administra por vía oral, rectal o parenteral. [[K3 s. 161]] En el adulto el límite superior es de 150 mg/día en dosis fraccionadas; en el niño, en el dolor de cirugía menor (amigdalectomía, herniotomía inguinal), es de 1 mg/kg tres veces al día. [[K3 s. 161]]</li>
    <li><b>Efectos sobre órganos.</b> En la cirugía mayor los efectos adversos limitan su uso, y en particular puede alterarse la función renal. [[K3 s. 161]] Como en el uso crónico el aumento del riesgo de eventos coronarios es similar al de los inhibidores de COX-2, el libro no recomienda usarlo como primera opción. [[K3 s. 161]] La irritación gástrica es menor que con la indometacina y la aspirina. [[K3 s. 161]]</li>
    <li><b>Inyección.</b> La inyección intramuscular de esta preparación irritante puede ser muy dolorosa y se asocia con lesión muscular. [[K3 s. 161]] La inyección intravenosa provoca trombosis local. [[K3 s. 161]]</li>
    <li><b>Interacciones.</b> Pueden aumentar los niveles de litio y digoxina. [[K3 s. 161]] Los anticoagulantes orales y los hipoglucemiantes orales no suelen verse afectados, pero hay notificaciones aisladas que apoyan una vigilancia estrecha. [[K3 s. 161]]</li>
    <li><b>Cinética.</b> Se absorbe bien en el intestino, se une en un 99% a proteínas y su volumen de distribución es pequeño (0,15 L/kg). [[K3 s. 161]] De los metabolitos inactivos formados en el hígado por hidroxilación y conjugación, el 60% se excreta por la orina y el 40% por la bilis. [[K3 s. 161]]</li>
  </ul>
  <div class="cols">
    <div class="card"><h3>Ketorolaco</h3><p>Es un derivado del ácido acético, analgésico y antipirético potente pero con efecto antiinflamatorio limitado. [[K3 s. 161]] Puede administrarse por vía oral o parenteral y su efecto dura hasta 6 h. [[K3 s. 161–162]] Comparte los efectos adversos de los demás AINE. [[K3 s. 162]]</p></div>
    <div class="card"><h3>Fenilbutazona</h3><p>El riesgo de agranulocitosis y anemia aplásica limita su uso a pacientes con espondilitis anquilosante tratados en el hospital. [[K3 s. 162]] Se une en gran medida a las proteínas e interacciona con otros fármacos con un alto grado de unión a proteínas. [[K3 s. 162]] Pueden aparecer disfunción hepática, exantema y retención de sodio y agua. [[K3 s. 162]]</p></div>
  </div>
  <h3>Ibuprofeno</h3><ul class="ozet">
    <li><b>Forma activa.</b> Como otros propionatos, es una mezcla racémica con un centro quiral y dos enantiómeros. [[K3 s. 162]] La isomerasa del intestino y del hígado convierte la mayor parte de la forma R inactiva en S-dexibuprofeno activo. [[K3 s. 162]]</li>
    <li><b>Uso y presentación.</b> El uso del ibuprofeno ha aumentado a medida que se han hecho más evidentes los efectos adversos de otros AINE. [[K3 s. 162]] El libro enumera comprimidos, suspensión oral y preparados tópicos, y señala que no existe forma parenteral ni rectal. [[K3 s. 162]]</li>
    <li><b>Dosis.</b> En el adulto se administran 400 mg tres veces al día y, si es necesario, 800 mg tres veces al día. [[K3 s. 162]] La dosis pediátrica es de 10 mg/kg tres veces al día. [[K3 s. 162]]</li>
    <li><b>Efecto y riesgo.</b> A dosis bajas no se asocia con el aumento de eventos protrombóticos que cambió el enfoque de la prescripción de AINE. [[K3 s. 162]] En comparación con muchos AINE, causa menos efectos adversos y su efecto antiinflamatorio es más débil. A dosis inferiores a 1,2 g/día puede ser insuficiente en las enfermedades inflamatorias crónicas. [[K3 s. 162]]</li>
    <li><b>Cinética.</b> Se absorbe rápidamente en el intestino y se une en gran medida a las proteínas. [[K3 s. 162]] En el hígado el citocromo P450 forma metabolitos hidroxilados y carboxilados inactivos, y la contribución de la glucuronidación es pequeña. [[K3 s. 162]] Todos los metabolitos se excretan por vía renal. [[K3 s. 162]]</li></ul>
  <div class="note plain"><b>Nota del Atlas.</b> El libro dice que no existen preparados parenterales ni rectales de ibuprofeno. Existen preparados de ibuprofeno intravenoso y rectal; su disponibilidad varía según el país.</div>
</section>
<section class="wrap blk ders-sec" id="a10d-oksikam">
  <h2>Tenoxicam y meloxicam</h2>
  <p class="intro">Las ventajas perioperatorias del tenoxicam son el inicio rápido de la acción por vía intravenosa y su efecto prolongado; la característica distintiva del meloxicam es que inhibe preferentemente COX-2. [[K3 s. 162–163]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Por qué vía se excretan los metabolitos inactivos?</h3></div><div data-viz="a10d_atilim"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El grosor de la rama indica la proporción de excreción notificada en la fuente. [[K3 s. 163]]</p></div>
  <div class="cols"><div class="card"><h3>Tenoxicam</h3><ul>
    <li>Comparte muchas características con los demás AINE. [[K3 s. 162]] Por vía intravenosa actúa con rapidez, y su semivida de eliminación de 72 h prolonga su efecto y permite administrarlo una vez al día. [[K3 s. 162]] Cuando se hacen evidentes los efectos adversos, la acción prolongada puede ser una desventaja. [[K3 s. 162]]</li>
    <li>Se absorbe bien en el intestino, tiene una biodisponibilidad oral alta y se une en un 99% a las proteínas plasmáticas. [[K3 s. 163]] La dosis es de 20 mg/día. [[K3 s. 163]]</li></ul></div>
  <div class="card"><h3>Meloxicam</h3><ul>
    <li>La dosis inicial en comprimidos o supositorios es de 7,5 mg/día y puede duplicarse. [[K3 s. 163]] Se notifica una potencia 3–50 veces mayor frente a COX-2, pero su selectividad es limitada. [[K3 s. 163]]</li>
    <li>Los efectos adversos renales parecen similares a los de otros AINE, pero a la dosis de 7,5 mg/día el perfil gastrointestinal es más favorable que el del diclofenaco. [[K3 s. 163]]</li>
    <li>Se absorbe de forma lenta y casi completa y su biodisponibilidad oral es del 90%. [[K3 s. 163]] Se une en un 99% a las proteínas, principalmente a la albúmina, y su semivida de eliminación es de 20 h. [[K3 s. 163]]</li></ul></div></div>
</section>
<section class="wrap blk ders-sec" id="a10d-cox">
  <h2>Inhibidores específicos de COX-2</h2>
  <p class="intro">El beneficio gastrointestinal esperado con la selectividad por COX-2 fue limitado y los eventos vasculares mayores se hicieron evidentes. [[K3 s. 163]]</p>
  <div class="viz"><div class="viz-head"><h3>Inhibición de COX-2 respecto a COX-1</h3></div><div data-viz="a10d_oran"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Cocientes de inhibición COX-1:COX-2. [[K3 s. 163–164]] [[K3 s. 166]]</p></div>
  <p>El descubrimiento de COX-2 en 1988 generó la expectativa de un AINE sin efectos adversos gastrointestinales. [[K3 s. 163]] El rofecoxib, el primer agente autorizado, se prescribió a 80 millones de pacientes en cinco años y generó unos ingresos de 2,5 mil millones de dólares estadounidenses al año. [[K3 s. 163]] El fármaco se retiró en 2004 y el fabricante pagó cientos de millones de dólares en indemnizaciones, acuerdos y sanciones. [[K3 s. 163]]</p>
  <div class="note"><b>Riesgo vascular.</b> El Comité de Seguridad de Medicamentos citado por el libro considera contraindicaciones la cardiopatía isquémica, la enfermedad cerebrovascular, la insuficiencia cardíaca leve y la enfermedad vascular periférica. [[K3 s. 163]] La hipertensión, la hiperlipidemia, la diabetes y el tabaquismo deben valorarse con cuidado antes del tratamiento. [[K3 s. 163]]</div>
  <h3>Celecoxib</h3><ul class="ozet">
    <li><b>Uso.</b> En el libro figura como comprimido de 100 mg. [[K3 s. 163]] En el dolor crónico por artrosis y artritis reumatoide se utilizan como máximo 200 mg dos veces al día, y también ha resultado eficaz en el posoperatorio. [[K3 s. 163]]</li>
    <li><b>CLASS.</b> Las complicaciones ulcerosas fueron tan frecuentes como con los AINE inespecíficos, aunque la aspirina concomitante pudo haber influido en el resultado. [[K3 s. 164]] Mientras que el ictus y el infarto de miocardio no aumentaron, los metaanálisis que examinaron la clase mostraron un aumento de los eventos coronarios. [[K3 s. 164]] El libro recomienda evitar el celecoxib en quienes tienen cardiopatía isquémica o enfermedad cerebrovascular y en quienes presentan riesgo. [[K3 s. 164]]</li>
    <li><b>Cinética.</b> El pico plasmático se alcanza a las 2–3 h y la semivida de eliminación es de 8–12 h. [[K3 s. 164]] La unión a proteínas es del 97% y el volumen de distribución es de 5,7 L/kg. [[K3 s. 164]] La CYP2C9 hepática forma metabolitos inactivos y en la orina aparece una pequeña cantidad de fármaco sin cambios. [[K3 s. 164]]</li>
    <li><b>Interacciones y alergia.</b> Como ejemplos, el libro cita el omeprazol, que aumenta los niveles por inhibición de CYP2C9, y la carbamazepina, que los reduce por inducción. [[K3 s. 164]] Como contiene un grupo sulfonamida, el libro indica que no debe usarse en la alergia a las sulfonamidas. [[K3 s. 164]]</li></ul>
  <h3>Etoricoxib</h3><ul class="ozet">
    <li><b>Perfil.</b> Es una metilsulfona muy selectiva por COX-2 y ha proporcionado una analgesia eficaz en comparación con los inhibidores de COX-1. [[K3 s. 166]] El libro indica que está autorizado en el Reino Unido y no está aprobado en EE. UU. [[K3 s. 166]]</li>
    <li><b>Cinética.</b> Se absorbe bien, su biodisponibilidad oral es &gt;95%, su volumen de distribución es de 1,5 L/kg y su unión a proteínas es del 90%. [[K3 s. 166]] La semivida de eliminación es de 22 h, se prolonga en la insuficiencia hepática y no cambia en la insuficiencia renal aislada. [[K3 s. 166]]</li>
    <li><b>Enzimas.</b> En la oxidación hepática por P450 predomina CYP3A4; si esta se inhibe de forma específica, puede aumentar la contribución de otras isoenzimas. [[K3 s. 166]] El etoricoxib inhibe débilmente CYP2D6, CYP3A y CYP2C9. [[K3 s. 166]]</li>
    <li><b>Seguridad.</b> La irritación gástrica es similar a la del placebo y significativamente menor que con los inhibidores de COX-1, pero esta ventaja disminuye en tratamientos de más de 9–12 meses. [[K3 s. 166]] Los datos limitados sugieren que el riesgo de eventos vasculares mayores es similar al del diclofenaco. [[K3 s. 166]]</li></ul>
  <div class="note plain"><b>Nota del Atlas.</b> La Figura 10.6 del libro muestra un grupo sulfonamida en el etoricoxib. La estructura correcta contiene una metilsulfona, como también se indica en el texto.</div>
</section>
<section class="wrap blk ders-sec" id="a10d-pare">
  <h2>Del parecoxib al valdecoxib</h2>
  <p class="intro">El parecoxib parenteral es un profármaco inactivo y su efecto depende de su conversión en valdecoxib en el hígado. [[K3 s. 164–165]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Qué grupo se separa en la hidrólisis del parecoxib?</h3></div><div data-viz="a10d_hidroliz"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Estructura parcial esquemática. Ar representa el esqueleto aromático común. [[K3 s. 164–166]]</p></div>
  <ul class="ozet">
    <li><b>Preparación y dosis.</b> El parecoxib, antagonista parenteral de COX-2, se reconstituye con solución salina al 0,9%. [[K3 s. 164]] Se administran 40 mg al inicio y después 20–40 mg cada 6–12 h, con un máximo de 80 mg/día. [[K3 s. 164]]</li>
    <li><b>Función orgánica.</b> Por su eliminación hepática, la disfunción renal no afecta a la cinética y no se recomienda su uso en la disfunción hepática grave. [[K3 s. 165]]</li>
    <li><b>Fármacos administrados conjuntamente.</b> El fluconazol inhibe CYP2C9, por lo que se reduce la dosis. [[K3 s. 165]] Con ketoconazol o con midazolam, sustrato de CYP3A4, no se necesita ajuste de dosis. [[K3 s. 165]]</li>
    <li><b>Fármacos sobre los que actúa el valdecoxib.</b> Por la inhibición de CYP2D6 pueden aumentar los niveles plasmáticos de flecainida y metoprolol, y por la de CYP2C19 los de omeprazol, fenitoína y diazepam. [[K3 s. 165–166]]</li>
    <li><b>Reacciones cutáneas.</b> El valdecoxib se retiró del mercado en abril de 2005 por efectos adversos dermatológicos graves. [[K3 s. 164]] Que no se haya observado una asociación similar con el parecoxib, que sigue en uso, puede deberse a su uso de corta duración. [[K3 s. 164]]</li>
    <li><b>Hipersensibilidad.</b> En personas sensibles a las sulfonamidas se han notificado con valdecoxib dermatitis exfoliativa, síndrome de Stevens–Johnson, necrólisis epidérmica tóxica y angioedema. [[K3 s. 166]] La frecuencia global notificada es de aproximadamente ocho por millón y el valdecoxib está contraindicado en este grupo de pacientes. [[K3 s. 166]]</li>
    <li><b>Estructura.</b> El grupo sulfonamida no aromático del parecoxib se parece al de la furosemida y la tolbutamida. [[K3 s. 166]] El libro señala que la furosemida y la tolbutamida no están contraindicadas en la sensibilidad a las sulfonamidas. [[K3 s. 166]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a10d-dmard">
  <h2>Fármacos antirreumáticos convencionales</h2>
  <p class="intro">Los fármacos antirreumáticos modificadores de la enfermedad (FAME) suprimen la inmunidad y reducen el dolor al modificar el curso de la enfermedad dolorosa. [[K3 s. 167]]</p>
  <div class="viz"><div class="viz-head"><h3>Componente activo de la sulfasalazina según la enfermedad</h3></div><div data-viz="a10d_bilesen"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Estructuras parciales esquemáticas. Los extremos ondulados indican las partes de los componentes que quedan fuera del dibujo. [[K3 s. 168]]</p></div>
  <p>Las indicaciones de los FAME incluyen la artritis reumatoide, la vasculitis y la enfermedad inflamatoria intestinal. [[K3 s. 167]] El metotrexato, la leflunomida, la hidroxicloroquina y la sulfasalazina son fármacos convencionales que se utilizan desde hace mucho tiempo, y la ciclofosfamida, la ciclosporina y el tacrolimus también pertenecen a este grupo. [[K3 s. 167]]</p>
  <h3>Metotrexato</h3><ul class="ozet">
    <li><b>Administración.</b> La dosis oral o parenteral es semanal; los errores de prescripción han causado en el pasado errores graves de medicación. [[K3 s. 167]]</li>
    <li><b>Vía del folato.</b> Por su similitud estructural con el folato, compite con el dihidrofolato por unirse a la dihidrofolato reductasa. [[K3 s. 167]] Disminuye el folato activo disponible para el metabolismo de purinas y pirimidinas y para la síntesis de aminoácidos y poliaminas. [[K3 s. 167]]</li>
    <li><b>Adenosina.</b> La desfosforilación extracelular de los nucleósidos de adenina aumenta el nivel extracelular de adenosina, un potente antiinflamatorio. [[K3 s. 167]] El metotrexato también tiene efectos amplios sobre los linfocitos T y las células mononucleares. [[K3 s. 167]]</li>
    <li><b>Embarazo y toxicidad orgánica.</b> Por su teratogenicidad debe evitarse durante el embarazo y al planificarlo. [[K3 s. 167]] Su efecto embriotóxico directo se ha utilizado en el tratamiento del embarazo ectópico. [[K3 s. 167]] Está contraindicado en la enfermedad renal y puede producir toxicidad pulmonar y hepática. [[K3 s. 167]]</li>
    <li><b>Seguimiento.</b> Por la posibilidad de supresión brusca de la médula ósea se necesitan análisis de sangre periódicos. [[K3 s. 167]] Deben notificarse los signos de infección, los hematomas, las úlceras bucales y la disnea, que pueden indicar supresión medular, infección o problemas de la mucosa gastrointestinal. [[K3 s. 167–168]] El aporte de folato puede aliviar los síntomas sin reducir la eficacia de la dosis. [[K3 s. 168]]</li></ul>
  <div class="cols"><div class="card"><h3>Sulfasalazina</h3><p>Su mecanismo de acción no está del todo aclarado. [[K3 s. 168]] El insomnio, la alteración del gusto y el tinnitus son frecuentes. [[K3 s. 168]] Por la agranulocitosis, rara pero grave, se vigila periódicamente el hemograma y se pide notificar hematomas inexplicados, hemorragias y signos de infección. [[K3 s. 168]]</p></div>
  <div class="card"><h3>Hidroxicloroquina</h3><p>Es un antipalúdico también útil en la artritis reumatoide y el lupus sistémico. [[K3 s. 168]] El dolor abdominal, la diarrea y la labilidad emocional son frecuentes, y en el uso prolongado se recomienda el cribado retiniano. [[K3 s. 168]]</p>
  <p>La sobredosis es extremadamente tóxica. [[K3 s. 168]] El bloqueo de los canales de sodio provoca signos neurológicos, incluido el coma, y signos cardíacos precoces (prolongación del QTc, torsades de pointes, parada cardíaca). [[K3 s. 168]] La gravedad de la toxicidad se relaciona estrechamente con la dosis ingerida y con el grado de hipopotasemia en el momento de la consulta. [[K3 s. 168]]</p></div></div>
</section>
<section class="wrap blk ders-sec" id="a10d-ameliyat">
  <h2>Agentes biológicos y manejo perioperatorio</h2>
  <p class="intro">En el paciente que toma FAME, la decisión de reiniciarlos tras la cirugía depende de la cicatrización de la herida y de los signos de infección. [[K3 s. 168]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Se puede reiniciar en la segunda semana?</h3></div><div data-viz="a10d_yara"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Árbol de decisión esquemático y cualitativo, según el enfoque del libro. [[K3 s. 168]]</p></div>
  <ul class="ozet">
    <li><b>Dianas.</b> Los nuevos FAME biológicos actúan sobre etapas específicas de la respuesta inmunitaria. [[K3 s. 168]] Pueden interferir en la función, la señalización o la producción de citocinas, suprimir la activación de los linfocitos T o inducir la depleción de linfocitos B. [[K3 s. 168]]</li>
    <li><b>Riesgos.</b> En todos pueden aparecer mielosupresión potencialmente mortal y sus manifestaciones, reactivación de infecciones latentes (incluida la tuberculosis) y predisposición a nuevas infecciones. [[K3 s. 168]] La cicatrización de las heridas puede alterarse. [[K3 s. 168]]</li>
    <li><b>Antes de la cirugía.</b> El esquema del libro indica en semanas los tiempos de suspensión de determinados fármacos y, en la cirugía abdominal de alto riesgo y la artroplastia de revisión, multiplica esos tiempos por 2,5. [[K3 s. 167]]</li>
    <li><b>Vigilancia de la infección.</b> El libro indica que el tocilizumab suprime la producción de IL-6, importante para la producción de PCR, y interpreta las siglas PCR como «péptido C reactivo». [[K3 s. 168]] En la infección posoperatoria el aumento de la PCR puede retrasarse. [[K3 s. 168]]</li></ul>
  <div class="note plain"><b>Nota del Atlas.</b> El libro dice que el tocilizumab suprime la producción de IL-6 y denomina péptido a la PCR. El tocilizumab bloquea la señal a través de los receptores de IL-6 solubles y unidos a la membrana, y la PCR es la proteína C reactiva.</div>
</section>

<section class="wrap blk ders-sec" id="a10d-p1">
  <h2>Part I · Verdadero/falso múltiple</h2><p>Evalúe cada enunciado de forma independiente.</p>
  <div class="viz"><div data-viz="mtf" data-q="far10d-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far10d-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far10d-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a10d-p2">
  <h2>Part II · SOE 2 · Farmacología</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p>Explique el parecoxib parenteral desde su preparación hasta su eliminación. ¿Cómo influyen la función orgánica y los fármacos concomitantes en su decisión?</p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
    <li>Se reconstituye con solución salina al 0,9% y la primera dosis es de 40 mg. [[K3 s. 164]] Después se administran 20–40 mg cada 6–12 h, sin superar un total de 80 mg/día. [[K3 s. 164]]</li>
    <li>El profármaco inactivo tiene una semivida plasmática de 20 min y la hidrólisis hepática forma valdecoxib activo. [[K3 s. 164–165]]</li>
    <li>La semivida de eliminación del valdecoxib es de 8 h. [[K3 s. 166]] Uno de los metabolitos formados por CYP2C9, CYP3A4 y glucuronidación es un antagonista de COX-2. [[K3 s. 165]]</li>
    <li>La disfunción renal no afecta a la cinética y no se recomienda su uso en la disfunción hepática grave. [[K3 s. 165]]</li>
    <li>Con fluconazol se reduce la dosis; con ketoconazol o midazolam no se necesita cambiar la dosis. [[K3 s. 165]]</li>
    <li>Por la inhibición de CYP2D6 y CYP2C19, el valdecoxib puede aumentar los niveles de algunos fármacos administrados conjuntamente. [[K3 s. 165–166]]</li>
  </ol>
  <div class="note"><b>Dibuje.</b> Dibuje la flecha de hidrólisis hepática del parecoxib al valdecoxib, señale las dos semividas y distinga entre los metabolitos el que actúa sobre COX-2. [[K3 s. 164–166]]</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué se retiró el valdecoxib del mercado? [[K3 s. 164]] ¿Qué reacciones se han notificado en la sensibilidad a las sulfonamidas? [[K3 s. 166]] ¿Qué dificultó la interpretación de los resultados sobre úlceras en el estudio CLASS? [[K3 s. 164]]</div>
</section>
<section class="wrap blk ders-sec" id="a10d-ozet">
  <h2>Resumen</h2><ul class="ozet">
    <li>El diclofenaco es útil en el cólico renal, pero puede alterar la función renal en la cirugía mayor. [[K3 s. 161]]</li>
    <li>En el ibuprofeno, la mayor parte de la forma R se convierte en la forma S activa. [[K3 s. 162]]</li>
    <li>En el tenoxicam, la semivida de 72 h puede convertirse en desventaja cuando aparecen efectos adversos. [[K3 s. 162]]</li>
    <li>La selectividad por COX-2 exige valorar el riesgo vascular. [[K3 s. 163–164]]</li>
    <li>El parecoxib se convierte por hidrólisis hepática en valdecoxib activo. [[K3 s. 165]]</li>
    <li>Para reiniciar los FAME se valoran conjuntamente la cicatrización de la herida y los signos de infección. [[K3 s. 168]]</li></ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="10d"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/10c">← 10c · AINE: mecanismo de acción, inhibidores inespecíficos de COX y paracetamol</a><a href="#/dersler/farmakoloji/11a">Siguiente: 11a · Fisiología, acción y toxicidad de los anestésicos locales →</a></nav>
</section>`,
};
