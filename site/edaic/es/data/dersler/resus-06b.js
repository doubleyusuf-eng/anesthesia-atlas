VERI.sorular = VERI.sorular || {};
VERI.sorular['rs06b-1'] = {
  no: 1, kok: 'Respiración y vía aérea en las quemaduras', kagit: 'Paper B · Reanimación', kaynak: '[[K8 C2 s. 1199–1204]]',
  onermeler: [
    { t: 'Si en un niño escaldado se descarta la lesión por inhalación, también se descarta la insuficiencia respiratoria asociada a la reanimación.', d: false, n: 'Puede aparecer insuficiencia respiratoria durante o después de la reanimación incluso sin lesión por inhalación. [[K8 C2 s. 1199]]' },
    { t: 'La flexión fija del cuello puede dificultar la colocación de la mascarilla laríngea.', d: true, n: 'El dispositivo puede apoyarse contra la pared torácica. [[K8 C2 s. 1202]]' },
    { t: 'La apertura glótica se mide directamente por la fuga que aparece al desinflar el balón.', d: false, n: 'La fuga es un hallazgo indirecto. [[K8 C2 s. 1204]]' },
    { t: 'En un adulto con una quemadura extensa, la ventilación minuto puede superar los 20 L/min.', d: true, n: 'En la fase hipermetabólica puede aumentar la producción de dióxido de carbono. [[K8 C2 s. 1204]]' },
    { t: 'La menor distensibilidad abdominal impide que el gas pase al estómago con una ML.', d: false, n: 'El volumen puede dirigirse al estómago y favorecer la regurgitación. [[K8 C2 s. 1203]]' }
  ]
};
VERI.sorular['rs06b-2'] = {
  no: 2, kok: 'Respuesta a fármacos y bloqueo neuromuscular', kagit: 'Paper B · Reanimación', kaynak: '[[K8 C2 s. 1204–1208]]',
  onermeler: [
    { t: 'El aumento de la AAG reduce la fracción libre de algunos fármacos catiónicos.', d: true, n: 'Cuando la AAG aumenta en la fase aguda, se incrementa la unión de estos fármacos. [[K8 C2 s. 1204]]' },
    { t: 'En la fase hiperdinámica disminuye el aclaramiento de propofol.', d: false, n: 'En una quemadura extensa, en esta fase aumentan tanto el aclaramiento como el volumen de distribución. [[K8 C2 s. 1205]]' },
    { t: 'El aumento de receptores extrajuncionales puede incrementar la salida de potasio con succinilcolina.', d: true, n: 'La hiperpotasemia producida por la despolarización puede progresar a parada cardiaca. [[K8 C2 s. 1207]]' },
    { t: 'La resistencia al atracurio se explica únicamente por el aumento del aclaramiento hepático.', d: false, n: 'La reducción del efecto pese a una eliminación independiente del órgano respalda un componente farmacodinámico. [[K8 C2 s. 1207]]' },
    { t: 'En la figura 87.5, en el grupo con quemaduras el inicio de acción con 0,9 mg/kg de rocuronio supera los 120 s.', d: true, n: 'El inicio de acción de la misma dosis en el control es de 60 s o menos. [[K8 C2 s. 1208]]' }
  ]
};
VERI.sorular['rs06b-3'] = {
  no: 3, kok: 'Escisión y cicatrización', kagit: 'Paper B · Reanimación', kaynak: '[[K8 C2 s. 1207–1211]]',
  onermeler: [
    { t: 'La escisión fascial causa más hemorragia que la escisión tangencial.', d: false, n: 'En el abordaje fascial la pérdida de sangre es menor. [[K8 C2 s. 1209]]' },
    { t: 'La zona de la que se toma piel de espesor parcial puede doler más que el lecho del injerto.', d: true, n: 'Puede ser necesario incluir una zona donante distinta en el plan de bloqueo. [[K8 C2 s. 1207]]' },
    { t: 'El temblor puede desplazar un injerto reciente.', d: true, n: 'El temblor puede mover el injerto y aumentar el consumo de oxígeno. [[K8 C2 s. 1209]]' },
    { t: 'Los líquidos administrados por vía subcutánea pueden contribuir al edema pulmonar tardío.', d: true, n: 'La absorción del líquido tumescente puede tardar horas. [[K8 C2 s. 1208]]' },
    { t: 'El prurito puede persistir una vez cicatrizada por completo la herida.', d: true, n: 'El prurito suele disminuir, pero también puede ser permanente. [[K8 C2 s. 1211]]' }
  ]
};

SAYFALAR['dersler/resus/06b'] = {
  grup: 'dersler',
  eyebrow: 'Reanimación · Capítulo 6 · Lección 06b · suplemento de Miller',
  baslik: 'Vía aérea difícil en la cirugía de quemados, cambios farmacocinéticos y farmacodinámicos, resistencia al BNM, succinilcolina y rocuronio y dolor/prurito de la quemadura',
  lede: 'El tiempo transcurrido desde la quemadura modifica tanto la obstrucción de la vía aérea como la respuesta al relajante muscular. [[K8 C2 s. 1202]] [[K8 C2 s. 1207]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">
<button type="button" data-scroll="rs06b-cocuk"><span>01</span>Grupos especiales</button>
<button type="button" data-scroll="rs06b-enf"><span>02</span>Infección</button>
<button type="button" data-scroll="rs06b-enerji"><span>03</span>Metabolismo</button>
<button type="button" data-scroll="rs06b-hava"><span>04</span>Vía aérea difícil</button>
<button type="button" data-scroll="rs06b-karar"><span>05</span>Inducción</button>
<button type="button" data-scroll="rs06b-kaf"><span>06</span>Ventilación y monitorización</button>
<button type="button" data-scroll="rs06b-pk"><span>07</span>FC y FD</button>
<button type="button" data-scroll="rs06b-bag"><span>08</span>Proteínas</button>
<button type="button" data-scroll="rs06b-opioid"><span>09</span>Analgesia</button>
<button type="button" data-scroll="rs06b-ketamin"><span>10</span>Ketamina y bloqueos</button>
<button type="button" data-scroll="rs06b-nmb"><span>11</span>Resistencia a los BNM</button>
<button type="button" data-scroll="rs06b-roku"><span>12</span>Rocuronio</button>
<button type="button" data-scroll="rs06b-kan"><span>13</span>Pérdida de sangre</button>
<button type="button" data-scroll="rs06b-cerrahi"><span>14</span>Escisión y temperatura</button>
<button type="button" data-scroll="rs06b-agri"><span>15</span>Recuperación y prurito</button>
<button type="button" data-scroll="rs06b-p1"><span>16</span>Part I</button>
<button type="button" data-scroll="rs06b-p2"><span>17</span>Part II</button>
<button type="button" data-scroll="rs06b-ozet"><span>18</span>Resumen</button>
</nav>
<section class="wrap blk ders-sec rs06b-ders" id="rs06b-cocuk">
<h2>Vía aérea estrecha en el niño, reserva limitada en el anciano</h2>
<p class="intro">En el niño escaldado puede aparecer insuficiencia respiratoria durante o después del tratamiento con líquidos, aunque no haya lesión por inhalación. [[K8 C2 s. 1199]]</p>
<div class="viz"><div class="viz-head"><h3>Traqueotomía precoz en un niño con edema facial y cervical</h3></div><div data-viz="rs06b_cocuk"></div><p class="viz-cap" aria-live="polite"></p></div>
<p class="note plain"><strong>Caso · Figura 87.4</strong> En un niño con quemaduras en la cara y el cuello, el equipo realizó una traqueotomía precoz por la tumefacción excesiva de la vía aérea. [[K8 C2 s. 1203]]</p>
<p>Considere este caso junto con los apartados sobre los <a href="#/dersler/resus/01c">cuidados básicos del quemado</a> y la <a href="#/dersler/yogun/04a">inhalación de humo</a>. [[K8 C2 s. 1199]] Al valorar la dificultad respiratoria tras una quemadura, también importan la edad del niño y los cambios durante el tratamiento con líquidos. [[K8 C2 s. 1199]]</p>
<p>En la vía aérea pequeña del niño, el edema estrecha rápidamente la luz y aumenta la resistencia. [[K8 C2 s. 1199]] Los lactantes y los niños pequeños tienen menos reserva pulmonar que los niños mayores y los adultos. [[K8 C2 s. 1199]] El estridor y el tiraje sugieren deterioro de la respiración y necesidad de intubación. [[K8 C2 s. 1199]]</p>
<p>El humo puede agravar el asma, frecuente en los niños. [[K8 C2 s. 1199]] El broncoespasmo, que acompaña con frecuencia a la lesión por inhalación, exige una intervención precoz y eficaz. [[K8 C2 s. 1199]]</p>
<table class="tbl"><thead><tr><th>Valoración</th><th>Lo que puede pasar inadvertido en el niño</th></tr></thead><tbody>
<tr><th scope="row">Piel y temperatura</th><td>La piel fina puede sufrir quemaduras profundas incluso a baja temperatura. [[K8 C2 s. 1199]] Una herida que parece de espesor parcial puede ser de espesor total desde el principio o profundizarse después. [[K8 C2 s. 1199]] Como la relación entre superficie y masa es alta, aumentan la evaporación, la necesidad de líquidos por unidad de peso y el riesgo de hipotermia. [[K8 C2 s. 1199]]</td></tr>
<tr><th scope="row">Pérdida de calor</th><td>Vigile de cerca la temperatura, caliente la sala de exploración y use líquidos intravenosos (IV) tibios, mantas calientes y, si es necesario, un colchón de agua calentado. [[K8 C2 s. 1199]] Evite los líquidos fríos y los apósitos húmedos y fríos. [[K8 C2 s. 1199]]</td></tr>
<tr><th scope="row">Circulación</th><td>La reserva contráctil del lactante es limitada y la frecuencia cardiaca determina en gran medida el gasto cardiaco. [[K8 C2 s. 1199]] En el lactante pequeño, la capacidad del riñón para concentrar la orina también es baja. [[K8 C2 s. 1199]]</td></tr>
<tr><th scope="row">Sobrecarga de líquidos</th><td>Para evitar la sobrecarga, sobre todo en el niño pequeño, incluya en el cómputo los volúmenes de lavado, de los fármacos y de sus vehículos. [[K8 C2 s. 1199]] Sume el líquido tumescente administrado por vía subcutánea para elevar la zona donante y el lecho de la quemadura. [[K8 C2 s. 1199]]</td></tr>
<tr><th scope="row">Catéter</th><td>El movimiento y el edema pueden sacar de la vena un catéter periférico corto. [[K8 C2 s. 1199]] Un catéter central puede limitar la circulación de la extremidad. [[K8 C2 s. 1199]] La mala posición de una aguja intraósea, su desplazamiento o una fuga a su alrededor pueden causar síndrome compartimental y pérdida de la extremidad. [[K8 C2 s. 1199]]</td></tr>
<tr><th scope="row">Conciencia</th><td>El edema cerebral asociado a la reanimación puede progresar a convulsiones o herniación. [[K8 C2 s. 1199]] Los datos experimentales sugieren que, en una quemadura grande, la barrera hematoencefálica puede alterarse con más facilidad en el niño. [[K8 C2 s. 1199]] Un niño que debería llorar y está sin respuesta o con muy poca respuesta sugiere un shock que requiere intervención urgente. [[K8 C2 s. 1199]]</td></tr>
<tr><th scope="row">Cura</th><td>En el niño que no puede expresar sus molestias, use escalas de dolor y de ansiedad adecuadas a la edad. [[K8 C2 s. 1199]] En el niño pequeño la tolerancia a los opioides puede desarrollarse más rápido. [[K8 C2 s. 1199]] En el niño que rechaza el cuidado de la herida, la ketamina y las benzodiacepinas son opciones. [[K8 C2 s. 1199]] Como el efecto del fármaco puede superar la duración del procedimiento, vigile especialmente la sedación excesiva cuando termine el estímulo doloroso. [[K8 C2 s. 1199]]</td></tr>
</tbody></table>
<p>El <strong>maltrato o la negligencia</strong> pueden explicar hasta el 20% de las quemaduras infantiles. [[K8 C2 s. 1199]] Despiertan sospecha una quemadura que no concuerda con la historia, lesiones de distintas fechas o una consulta tardía. [[K8 C2 s. 1199]]</p>
<p>Busque lesiones de bordes netos y profundidad uniforme, una distribución simétrica aislada en las nalgas y las extremidades inferiores, la preservación de los pliegues y la ausencia de marcas de salpicadura. [[K8 C2 s. 1199]] También son señales de alarma otras heridas, el miedo, el retraimiento o la pasividad. [[K8 C2 s. 1199]] Ante la sospecha, contacte con el equipo de protección infantil. [[K8 C2 s. 1199]]</p>
<h3>Objetivos y alta en el paciente anciano</h3>
<p>Además del porcentaje de la superficie corporal total quemada (SCTQ), el factor que más determina el resultado es la edad. [[K8 C2 s. 1199]] La pérdida de visión, de destreza manual, de coordinación y de movilidad aumenta el riesgo de quemarse y dificulta la huida. [[K8 C2 s. 1199]] La capacidad de compensación disminuye, las complicaciones se agravan y aumenta el riesgo de muerte. [[K8 C2 s. 1199]]</p>
<p>En las quemaduras cutáneas extensas, sobre todo si hay además lesión por inhalación, la mortalidad puede superar el 90%. [[K8 C2 s. 1199–1200]] Al decidir sobre la reanimación, indague los deseos expresados previamente por el paciente y consulte pronto con su representante legal y su familia. [[K8 C2 s. 1199–1200]]</p>
<p>No hay pruebas de que el anciano sienta menos dolor, y el dolor suele tratarse de forma insuficiente. [[K8 C2 s. 1200]] Valore de antemano quién puede ofrecer en casa el cuidado de las heridas, el transporte y el apoyo. [[K8 C2 s. 1200]]</p>
<table class="tbl"><thead><tr><th>Ámbito</th><th>Enfoque en el paciente anciano</th></tr></thead><tbody>
<tr><th scope="row">Corazón y pulmón</th><td>Las enfermedades múltiples y los fármacos pueden atenuar la respuesta al estrés. [[K8 C2 s. 1199]] En la cardiopatía y la neumopatía, el tratamiento con líquidos puede provocar edema pulmonar, insuficiencia cardiaca congestiva y neumonía, por lo que se debe vigilar de cerca la circulación y la respiración. [[K8 C2 s. 1199]]</td></tr>
<tr><th scope="row">Reserva orgánica</th><td>Una reserva pulmonar baja puede exigir antes el soporte ventilatorio. [[K8 C2 s. 1200]] La nefropatía aumenta la sensibilidad a los fármacos nefrotóxicos, y la inmunidad variable y alterada aumenta la sensibilidad a la infección. [[K8 C2 s. 1200]]</td></tr>
<tr><th scope="row">Zona donante</th><td>La piel adelgazada es propensa a quemaduras profundas. [[K8 C2 s. 1200]] La lenta regeneración de la epidermis y la dermis puede impedir sobre todo una nueva extracción de injerto. [[K8 C2 s. 1200]]</td></tr>
<tr><th scope="row">Nutrición</th><td>El metabolismo en reposo, ya de por sí bajo, puede no aumentar lo suficiente tras la quemadura. [[K8 C2 s. 1200]] Incluso en una quemadura pequeña, el soporte nutricional y la corrección de la nutrición antes de la cirugía pueden ser útiles. [[K8 C2 s. 1200]] Ante una alteración de la conciencia, extreme la precaución con la aspiración durante la nutrición enteral. [[K8 C2 s. 1200]]</td></tr>
</tbody></table>
<h3>En la obesidad, ¿qué peso?</h3>
<p>En la obesidad mórbida resultan más difíciles la medición de la superficie, el cálculo de líquidos, el ajuste del ventilador, la dosis de fármacos, la movilización y los objetivos nutricionales. [[K8 C2 s. 1200]] Alcanzar los objetivos de reanimación y corregir las alteraciones metabólicas puede llevar más tiempo. [[K8 C2 s. 1200]] La acidosis metabólica persistente y la insuficiencia multiorgánica grave contribuyen al riesgo de muerte. [[K8 C2 s. 1200]]</p>
<p>No está claro cuál es mejor, si el peso real o el ideal. [[K8 C2 s. 1200]] El volumen calculado con el peso real puede resultar excesivo. [[K8 C2 s. 1200]] El libro plantea utilizar el peso real y la SCTQ como punto de partida y reducir la velocidad según la necesidad horaria. [[K8 C2 s. 1200]] Se desconoce el motivo de la mejor supervivencia descrita en la obesidad leve. [[K8 C2 s. 1200]]</p>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-enf">
<h2>¿Cómo llega el antibiótico a la superficie de la herida?</h2>
<p class="intro">El edema y los coágulos que obstruyen los vasos pequeños pueden impedir que el fármaco administrado por vía sistémica alcance una concentración suficiente en la herida. [[K8 C2 s. 1200]]</p>
<div class="viz"><div class="viz-head"><h3>Microtrombos y trayecto del fármaco hasta la herida</h3></div><div data-viz="rs06b_enf"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Los puntos verdes representan el fármaco. El número de partículas del esquema no mide la concentración en el tejido. [[K8 C2 s. 1200]]</p></div>
<p>En la figura, cambie la vía de administración y observe la zona a la que llega primero el principio activo. [[K8 C2 s. 1200]] El agente que llega por la circulación debe atravesar los vasos que rodean la herida. [[K8 C2 s. 1200]] En el agente aplicado en superficie, la cuestión principal es cuánto penetra el principio activo en la escara. [[K8 C2 s. 1200]]</p>
<p>La infección es una de las principales causas de enfermedad y muerte tras una quemadura. [[K8 C2 s. 1200]] Se pierde la barrera cutánea, cambia la inmunidad, la inhalación lesiona la superficie de la vía aérea y se altera la permeabilidad intestinal. [[K8 C2 s. 1200]] El tubo endotraqueal (TET) y los catéteres vasculares y urinarios superan la defensa natural. [[K8 C2 s. 1200]]</p>
<p>La infección hospitalaria puede proceder de la flora del paciente, del entorno o del personal. [[K8 C2 s. 1200]] En las infecciones del torrente sanguíneo, que suelen aparecer en la primera semana, investigue como posibles focos la neumonía, el catéter central y la herida. [[K8 C2 s. 1200]]</p>
<table class="tbl"><thead><tr><th>Objetivo</th><th>Camino a seguir</th></tr></thead><tbody>
<tr><th scope="row">Reducir la colonización</th><td>La escisión precoz de la escara mejora la perfusión local. [[K8 C2 s. 1200]] Limite el uso de dispositivos invasivos y aplique apósitos antimicrobianos y las normas de control de la infección. [[K8 C2 s. 1200]]</td></tr>
<tr><th scope="row">Tratamiento sistémico</th><td>Evite la profilaxis sistémica sistemática para no seleccionar microorganismos resistentes. [[K8 C2 s. 1200]] En la elección empírica, base la decisión en la frecuencia y la sensibilidad de los microorganismos de la unidad y, en la infección confirmada, en el cultivo. [[K8 C2 s. 1200]] Ajuste la dosis según la función orgánica y vigile los niveles con regularidad, porque en muchos pacientes no se alcanza el objetivo. [[K8 C2 s. 1200]]</td></tr>
<tr><th scope="row">Tratamiento tópico</th><td>Los agentes tópicos buscan reducir la contaminación y la infección de la herida con una alta concentración local. [[K8 C2 s. 1200]] Sopese conjuntamente la penetración en la escara, la seguridad, el espectro de acción, la tolerancia y la duración del uso. [[K8 C2 s. 1200]]</td></tr>
<tr><th scope="row">Plata</th><td>El nitrato de plata, la sulfadiazina de plata y los apósitos con plata son de uso frecuente. [[K8 C2 s. 1200]] La plata actúa con rapidez y cubre bacterias grampositivas y gramnegativas y hongos. [[K8 C2 s. 1200]]</td></tr>
<tr><th scope="row">Mafenida</th><td>Su penetración en la escara supone una ventaja en la quemadura profunda. [[K8 C2 s. 1200]] Se han descrito reacciones raras en la alergia a sulfonamidas y acidosis metabólica por inhibición de la anhidrasa carbónica. [[K8 C2 s. 1200]]</td></tr>
</tbody></table>
<h3>¿Infección o respuesta sistémica a la quemadura?</h3>
<p>El diagnóstico y el tratamiento precoces pueden mejorar la supervivencia, pero la circulación hiperdinámica, el hipermetabolismo y la inflamación dificultan la distinción. [[K8 C2 s. 1200]] Con independencia de la infección y de la estabilidad clínica, más del 90% de los pacientes cumplen los criterios de respuesta inflamatoria sistémica. [[K8 C2 s. 1200]]</p>
<p>En la definición de <strong>sepsis</strong> específica del quemado que recoge el libro, la <strong>infección confirmada se acompaña de al menos tres de los seis hallazgos siguientes</strong>. [[K8 C2 s. 1200–1201]]</p>
<ul>
<li>Temperatura &gt;39 °C o &lt;36,5 °C. [[K8 C2 s. 1200]]</li>
<li>Frecuencia cardiaca &gt;110 lpm o más de dos desviaciones estándar por encima de la media para la edad. [[K8 C2 s. 1200]]</li>
<li>Taquipnea progresiva, &gt;25/min en respiración espontánea o el aumento equivalente en ventilación mecánica. [[K8 C2 s. 1200–1201]]</li>
<li>Hiperglucemia sin diabetes. [[K8 C2 s. 1201]]</li>
<li>Trombocitopenia después de 3 días desde la reanimación inicial. [[K8 C2 s. 1201]]</li>
<li>Imposibilidad de mantener la nutrición enteral durante más de 24 h. [[K8 C2 s. 1201]]</li>
</ul>
<p class="note plain"><strong>Nota del Atlas.</strong> El libro imprime «≥230 mg/mL» para la hiperglucemia y «≤100.000 µ/L» para la trombocitopenia. [[K8 C2 s. 1201]] Las unidades correctas son mg/dL y /µL, y los umbrales deben leerse como ≥230 mg/dL y ≤100.000/µL.</p>
<p>También son señales de alarma el aumento de la necesidad de líquidos, la hipotensión, el cambio cognitivo y el empeoramiento de la función renal. [[K8 C2 s. 1201]] La valoración conjunta de los hallazgos puede aumentar la sensibilidad y la especificidad del diagnóstico precoz. [[K8 C2 s. 1201]]</p>
<p>El riesgo de tétanos en el quemado es alto. [[K8 C2 s. 1201]] El libro no describe tratamiento adicional en el paciente con vacunación completa; si la vacunación es incompleta o se desconoce, indica inmunoglobulina antitetánica junto con toxoide tetánico. [[K8 C2 s. 1201]]</p>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-enerji">
<h2>¿Vuelve a la normalidad la necesidad de energía cuando se cierra la herida?</h2>
<p class="intro">Cuando la SCTQ supera el 40%, la tasa metabólica puede superar el 180% de lo normal al ingreso e incluso el 150% con la cicatrización completa. [[K8 C2 s. 1201]]</p>
<div class="viz"><div class="viz-head"><h3>Metabolismo en reposo en la quemadura extensa</h3></div><div data-viz="rs06b_enerji"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Las flechas indican que los valores descritos pueden superarse. El movimiento del corazón y del músculo es esquemático. [[K8 C2 s. 1201]]</p></div>
<p>Al pasar del ingreso a la cicatrización, la referencia del indicador permanece siempre igual. [[K8 C2 s. 1201]] La comparación se hace con la tasa metabólica normal, y el valor de la vista de cicatrización no se lee como porcentaje de la tasa al ingreso. [[K8 C2 s. 1201]]</p>
<p>Sobre todo en los niños con quemaduras extensas, los cambios metabólicos e inflamatorios pueden observarse incluso tres años después. [[K8 C2 s. 1201]] Una respuesta más grave y prolongada que en otros traumatismos consume la masa muscular magra y dificulta la recuperación. [[K8 C2 s. 1201]]</p>
<p>Se piensa que el aumento persistente de la secreción de catecolaminas, glucocorticoides, glucagón y dopamina desencadena el catabolismo. [[K8 C2 s. 1201]] El papel de los patrones moleculares asociados al daño no está claro. [[K8 C2 s. 1201]]</p>
<p>Aumentan el gasto energético en reposo, el consumo de oxígeno del miocardio, la temperatura corporal y la frecuencia cardiaca. [[K8 C2 s. 1201]] Se aceleran la glucólisis, la proteólisis, la lipólisis y los ciclos fútiles de sustratos. [[K8 C2 s. 1201]]</p>
<p>Pueden acompañar al cuadro la resistencia prolongada a la insulina, la hepatomegalia por esteatosis, las alteraciones hormonales, los problemas de crecimiento y el riesgo de fracturas. [[K8 C2 s. 1201]] Puede aumentar el trabajo cardiaco, alterarse la función cardiaca y la fuerza muscular y elevarse el riesgo de infección. [[K8 C2 s. 1201]]</p>
<table class="tbl"><thead><tr><th>Fase hipermetabólica</th><th>Limitar el catabolismo</th></tr></thead><tbody>
<tr><th scope="row">Enfoque básico</th><td>Se han probado la escisión y el injerto precoces, el control de la temperatura y el soporte enteral intensivo precoz. [[K8 C2 s. 1201]]</td></tr>
<tr><th scope="row">Propranolol</th><td>El bloqueo beta no selectivo puede influir favorablemente en la frecuencia cardiaca, el gasto energético en reposo, el consumo de oxígeno y el balance neto de proteínas musculares. [[K8 C2 s. 1201]]</td></tr>
<tr><th scope="row">Insulina</th><td>Protege el músculo sin aumentar la síntesis hepática de triglicéridos, acelera la cicatrización de la zona donante y reduce la inflamación. [[K8 C2 s. 1201]]</td></tr>
<tr><th scope="row">Oxandrolona</th><td>Este andrógeno sintético, incluido en las guías que recoge el libro, puede aumentar la síntesis de proteínas musculares, la fuerza y el contenido mineral óseo. [[K8 C2 s. 1201]] A pesar del tratamiento, la pérdida muscular puede persistir durante años. [[K8 C2 s. 1201]]</td></tr>
</tbody></table>
<p class="note plain"><strong>Nota del Atlas.</strong> El libro recoge la oxandrolona como recomendación vigente de las guías. En EE. UU. la autorización del fármaco se retiró en 2023; antes de usarlo, consulte la situación de autorización local.</p>
<h3>Plan nutricional y día de la cirugía</h3>
<p>La necesidad puede llegar hasta el 200% de la energía basal. [[K8 C2 s. 1201]] Las fórmulas pueden conducir a una alimentación insuficiente en el periodo de mayor intensidad y excesiva en el periodo tardío. [[K8 C2 s. 1201]] Para determinar la necesidad individual, mida el gasto energético en reposo mediante calorimetría indirecta. [[K8 C2 s. 1201]]</p>
<p>El soporte precoz limita la respuesta de las hormonas del estrés, el hipermetabolismo y la pérdida de proteínas musculares, protege la mucosa, acelera la cicatrización y reduce el riesgo de úlcera de estrés. [[K8 C2 s. 1201]] El retraso puede predisponer a atrofia de la mucosa, translocación microbiana, sepsis e insuficiencia multiorgánica. [[K8 C2 s. 1201]]</p>
<ul>
<li>Al elegir la <a href="#/dersler/yogun/03">vía de nutrición</a>, la ingesta oral adecuada es más barata y tiene menos complicaciones. [[K8 C2 s. 1201]] En el traumatismo grave la ingesta puede ser insuficiente y puede requerirse soporte enteral por sonda. [[K8 C2 s. 1201]] Reserve el soporte parenteral para el íleo prolongado o la intolerancia enteral. [[K8 C2 s. 1201]]</li>
<li>Se piensa que la alimentación durante el shock puede conllevar riesgo de necrosis intestinal. [[K8 C2 s. 1201]] El íleo gástrico precoz facilita la aspiración. [[K8 C2 s. 1201]] El soporte excesivo puede causar desequilibrio de líquidos y electrolitos, hiperglucemia y esteatosis hepática. [[K8 C2 s. 1201]]</li>
<li>En las cirugías repetidas, interrumpir la alimentación cada vez a medianoche puede crear un déficit calórico importante. [[K8 C2 s. 1201]] Se ha descrito que la alimentación pospilórica se mantuvo con éxito durante toda la cirugía cuando la vía aérea estaba asegurada con un TET con balón o una cánula de traqueotomía. [[K8 C2 s. 1201]]</li>
<li>Es prudente interrumpir la alimentación cuando la presión intraabdominal pueda aumentar, como en decúbito prono o en la cirugía abdominal, y en intervenciones sobre la vía aérea como la traqueotomía. [[K8 C2 s. 1201]]</li>
</ul>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-hava">
<h2>¿Se abre la boca? ¿Se puede adelantar la mandíbula?</h2>
<p class="intro">El edema agudo y, más tarde, la cicatriz y la contractura pueden limitar tanto la apertura bucal como el movimiento de la mandíbula. [[K8 C2 s. 1202]]</p>
<div class="viz"><div class="viz-head"><h3>Margen de movimiento de la mascarilla laríngea con flexión fija</h3></div><div data-viz="rs06b_hava"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Durante la cirugía precoz pueden persistir los desplazamientos de líquidos, la inestabilidad circulatoria y la insuficiencia respiratoria. [[K8 C2 s. 1201–1202]] El objetivo de retirar el tejido muerto y cerrar la herida, temporal o definitivamente, es reducir la colonización y la carga de sepsis sistémica. [[K8 C2 s. 1201–1202]]</p>
<h3>Entrevista preoperatoria</h3>
<ul>
<li><strong>Lesión</strong> — Registre la edad, las enfermedades asociadas, el mecanismo, el tiempo transcurrido, la superficie quemada, la profundidad, la localización y las lesiones añadidas. [[K8 C2 s. 1202]] Valore la <a href="#/dersler/resus/06a">lesión por inhalación</a>, la función pulmonar y la permeabilidad de la vía aérea. [[K8 C2 s. 1202]]</li>
<li><strong>Reanimación</strong> — Compruebe los líquidos administrados, el tratamiento en curso, la respuesta y la localización y accesibilidad de las vías venosas. [[K8 C2 s. 1202]] Pregunte por la estasis gástrica, la tolerancia enteral y la última ingesta. [[K8 C2 s. 1202]]</li>
<li><strong>Riesgo actual</strong> — Busque alteración de la conciencia, dolor, ansiedad, cambios en la respuesta a los fármacos, disfunción orgánica, infección o predisposición a ella, anemia y coagulopatía. [[K8 C2 s. 1202]]</li>
<li><strong>Plan compartido</strong> — Pida a la enfermera del paciente información actualizada y comparta con el equipo quirúrgico los objetivos de la unidad de cuidados intensivos (UCI). [[K8 C2 s. 1202]] Según la extensión y la duración de la intervención, prevea la pérdida de sangre, solicite los hemoderivados y planifique el acceso venoso, la monitorización invasiva y la protección térmica. [[K8 C2 s. 1202]]</li>
</ul>
<h3>De la mascarilla a la vía aérea quirúrgica</h3>
<p>Distinga la anomalía preexistente, la lesión nueva y los signos de estenosis glótica. [[K8 C2 s. 1202]] Palpe el cuello y la región submentoniana. [[K8 C2 s. 1202]] Los tejidos tensos pueden impedir que la lengua se desplace hacia el espacio submentoniano durante la laringoscopia. [[K8 C2 s. 1202]]</p>
<p>La herida facial es dolorosa, el exudado y el antibiótico tópico pueden desplazar la mascarilla, y los apósitos y la sonda nasogástrica pueden crear fugas. [[K8 C2 s. 1202]] En la fase tardía, busque cicatrices en la cara, la boca, la nariz, el cuello y el tórax. [[K8 C2 s. 1202]] Entre las secuelas están el estrechamiento de las narinas, la estenosis subglótica, la traqueomalacia, los granulomas y la flexión fija del cuello. [[K8 C2 s. 1202]]</p>
<p><strong>El caso de la imagen</strong> representa a un paciente en el que se pudo aplicar anestesia general con ML pese a una contractura cervical grave. [[K8 C2 s. 1202]] Que se haya usado en este caso no demuestra que el dispositivo vaya a colocarse en toda contractura. [[K8 C2 s. 1202]] Localice en la imagen los dos obstáculos mecánicos distintos para el éxito: la estrechez de la entrada por la boca y el apoyo del dispositivo contra el tórax. [[K8 C2 s. 1202]]</p>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-karar">
<h2>¿Cuándo conservar la respiración espontánea?</h2>
<p class="intro">Si la ventilación con mascarilla es dudosa, puede plantearse confirmar la ventilación antes de la apnea o mantener la respiración espontánea durante toda la intubación. [[K8 C2 s. 1202]]</p>
<div class="viz"><div class="viz-head"><h3>De la valoración de la mascarilla y la colaboración al abordaje con fibroscopio</h3></div><div data-viz="rs06b_karar"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El esquema destaca el camino que puede valorarse en la situación elegida. [[K8 C2 s. 1202–1203]]</p></div>
<p>En el esquema, valore primero si la ventilación con mascarilla es suficiente y después si el paciente podrá colaborar durante la intervención con fibroscopio. [[K8 C2 s. 1202–1203]] La última rama muestra las opciones de inducción que buscan mantener la respiración espontánea. [[K8 C2 s. 1202–1203]]</p>
<table class="tbl"><thead><tr><th>Pregunta</th><th>Decisión específica en el quemado</th></tr></thead><tbody>
<tr><th scope="row">¿Es difícil ventilar con mascarilla?</th><td>Valore desde el principio si pueden aplicarse los métodos habituales: cánulas orales y nasales, elevación o protrusión mandibular y sujeción de la mascarilla con las dos manos. [[K8 C2 s. 1202]] La microstomía puede impedir la colocación de la cánula oral y la cicatriz nasal, la de la cánula nasal. [[K8 C2 s. 1202]] Si la extensión del cuello y el avance de la mandíbula están limitados, puede que no se puedan aplicar las maniobras mandibulares. [[K8 C2 s. 1202]]</td></tr>
<tr><th scope="row">¿Cabe la mascarilla laríngea (ML)?</th><td>La ML supraglótica puede ser alternativa a la intubación, dispositivo de rescate o apoyo de la intubación con fibroscopio, y puede reducir el traumatismo laríngeo añadido. [[K8 C2 s. 1202]] Valore por separado el paso por la boca y el espacio con el tórax. [[K8 C2 s. 1202]] Una contractura grave puede requerir liberación quirúrgica con anestesia local antes de la intubación. [[K8 C2 s. 1202]]</td></tr>
<tr><th scope="row">¿Hay dudas sobre la permeabilidad de la vía aérea o la movilidad?</th><td>Si hay inquietud por la ventilación con mascarilla, la permeabilidad de la vía aérea o la movilidad, plantee la <a href="#/dersler/klinik/02c">intubación con fibroscopio</a> con respiración espontánea. [[K8 C2 s. 1202–1203]] Si no se logra la colaboración, la inducción inhalatoria o la ketamina, que conserva la respiración espontánea, pueden facilitar el avance del broncoscopio. [[K8 C2 s. 1202–1203]]</td></tr>
<tr><th scope="row">¿Cómo se manejan los reflejos?</th><td>Evite las arcadas y el laringoespasmo. [[K8 C2 s. 1203]] Se describen lidocaína nebulizada o en gargarismos antes de la inducción y, después, su pulverización directa sobre las cuerdas vocales con el fibroscopio. [[K8 C2 s. 1203]] La videolaringoscopia es una alternativa que muestra también la hipofaringe y la glotis. [[K8 C2 s. 1203]]</td></tr>
<tr><th scope="row">¿Qué opciones hay en el niño?</th><td>El libro no considera adecuada la intubación con el niño despierto. [[K8 C2 s. 1203]] Puede plantearse la intubación con fibroscopio con ketamina, que conserva el tono faríngeo. [[K8 C2 s. 1203]] También se describe la traqueotomía con anestesia local. [[K8 C2 s. 1203]] Como la anatomía puede dificultar tanto la traqueotomía electiva como la urgente, debe haber un cirujano experimentado, preparado para una intervención difícil. [[K8 C2 s. 1203]]</td></tr>
<tr><th scope="row">¿Hay riesgo de aspiración?</th><td>El vaciamiento gástrico puede no estar alterado, pero la sepsis, el edema intestinal y los opioides pueden retrasarlo. [[K8 C2 s. 1203]] Ante la sospecha de íleo, suele requerirse la intubación de secuencia rápida. [[K8 C2 s. 1203]] Si la distensibilidad (compliancia) torácica o abdominal está reducida, el volumen administrado con ML puede dirigirse al estómago y causar regurgitación. [[K8 C2 s. 1203]]</td></tr>
</tbody></table>
<p>En la quemadura facial, las cintas y ataduras habituales pueden irritar el tejido o dañar el injerto. [[K8 C2 s. 1203]] Para evitar que se salga el TET pueden usarse una atadura alrededor de la cabeza, la fijación con alambre a un diente o una barra de arco dental. [[K8 C2 s. 1203]]</p>
<p>Las complicaciones de la intubación translaríngea prolongada pueden requerir una traqueotomía, pero el momento óptimo y las indicaciones precisas no están claros. [[K8 C2 s. 1203]] Si se espera una ventilación prolongada por lesión por inhalación, edad avanzada, neumopatía crónica, enfermedad grave añadida o quemadura extensa, puede plantearse una traqueotomía precoz. [[K8 C2 s. 1203]]</p>
<p>Atravesar tejido quemado o edematoso, sobre todo en condiciones de urgencia, puede aumentar el riesgo de complicaciones. [[K8 C2 s. 1203]] Se han descrito disfagia, disfonía y otras patologías laríngeas. [[K8 C2 s. 1203]]</p>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-kaf">
<h2>El tubo y los monitores mientras cambia el edema</h2>
<p class="intro">A medida que cambia el edema de la laringe, la tráquea y los bronquios, con el mismo tubo pueden aparecer fugas en la ventilación o una presión excesiva del balón. [[K8 C2 s. 1203]]</p>
<div class="viz"><div class="viz-head"><h3>Trayecto del aire al desinflar el balón</h3></div><div data-viz="rs06b_kaf"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Los puntos azules indican el aire dentro del tubo y los amarillos la fuga. Los diámetros y las velocidades de flujo son esquemáticos. [[K8 C2 s. 1203–1204]]</p></div>
<p>El libro respalda el uso de TET con balón en quirófano y en la UCI en niños con quemaduras de cualquier edad. [[K8 C2 s. 1203]] Para evitar la fuga y la traqueomalacia por presión alta, puede ser necesario reajustar la presión del balón de forma intermitente. [[K8 C2 s. 1203]]</p>
<p>Junto con la lesión por inhalación, los mediadores inflamatorios, la reanimación y la infección contribuyen a la insuficiencia respiratoria. [[K8 C2 s. 1203–1204]] Para limitar el barotrauma, el enfoque de <a href="#/dersler/yogun/05c">ventilación protectora</a> de la UCI se mantiene también en cirugía, aunque el libro señala que este enfoque no se ha probado específicamente en el quemado. [[K8 C2 s. 1203–1204]]</p>
<p>En el hipermetabolismo, que comienza hacia las 48–72 h, aumentan el consumo de oxígeno y la producción de dióxido de carbono. [[K8 C2 s. 1203–1204]] En un adulto con una quemadura extensa, la ventilación minuto puede superar los 20 L/min. [[K8 C2 s. 1204]]</p>
<p>En la escisión y el injerto grandes, la absorción del líquido tumescente y la liberación de bacterias y citocinas pueden deteriorar la función pulmonar y requerir ventilación posoperatoria. [[K8 C2 s. 1204]] Si hay inestabilidad circulatoria, trastorno metabólico grave, hipotermia, sepsis o empeoramiento de la función pulmonar, se pospone la extubación. [[K8 C2 s. 1204]]</p>
<p>Valore por separado el edema de la vía aérea superior y de la glotis. [[K8 C2 s. 1204]] Una fuga suficiente al desinflar el balón es un indicador indirecto de la permeabilidad glótica. [[K8 C2 s. 1204]] Antes de una extubación programada, con frecuencia se explora mediante laringoscopia directa o broncoscopia flexible con fibroscopio. [[K8 C2 s. 1204]]</p>
<h3>Monitorizar sin perder el acceso venoso</h3>
<p>La hipovolemia, la anatomía alterada y el edema de la reanimación dificultan el acceso venoso, sobre todo en el niño. [[K8 C2 s. 1203]] En previsión de una hemorragia súbita durante la escisión y el injerto, establezca antes de la cirugía un número suficiente de accesos. [[K8 C2 s. 1203]] La ecografía puede ayudar a localizar los vasos periféricos y centrales. [[K8 C2 s. 1203]]</p>
<ul>
<li>A veces el catéter se pasa a través de tejido quemado y el cirujano puede tener que limpiar la zona de entrada justo antes. [[K8 C2 s. 1203]] Si no hay acceso IV, a cualquier edad una vía intraósea temporal puede evitar en urgencias la necesidad de una disección venosa quirúrgica. [[K8 C2 s. 1203]]</li>
<li>La incompatibilidad de los líquidos de reanimación con fármacos y sangre, y el soporte nutricional intensivo, pueden exigir un catéter central multilumen. [[K8 C2 s. 1203]] En la cirugía repetida, cuando se necesita un acceso nuevo, pueden usarse sucesivamente las regiones yugular, subclavia y femoral. [[K8 C2 s. 1203]]</li>
<li>El libro indica que, con una asepsia meticulosa en la colocación y en cada uso, un catéter central puede permanecer más de 7–14 días sin recambio. [[K8 C2 s. 1203]]</li>
</ul>
<p>Elija la monitorización según la fisiología del paciente y la magnitud de la cirugía. [[K8 C2 s. 1204]] Proteja todos los tubos y catéteres de la contaminación externa. [[K8 C2 s. 1204]]</p>
<table class="tbl"><thead><tr><th>Monitorización</th><th>Si no se puede usar la zona estándar</th></tr></thead><tbody>
<tr><th scope="row">ECG y oximetría</th><td>Si el exudado y las cremas impiden que se adhieran los electrodos, pueden considerarse electrodos de aguja, grapas quirúrgicas o zonas que queden bajo el paciente, como la espalda. [[K8 C2 s. 1204]] Para la oximetría pueden usarse la oreja, la nariz o la lengua. [[K8 C2 s. 1204]]</td></tr>
<tr><th scope="row">Presión</th><td>Si no se puede evitar el manguito sobre una herida o un injerto nuevo, use un manguito estéril y proteja el tejido subyacente. [[K8 C2 s. 1204]] En la hemorragia rápida o grave, considere un catéter arterial para la medición continua y la extracción de muestras. [[K8 C2 s. 1204]]</td></tr>
<tr><th scope="row">Forma de onda</th><td>La onda arterial y su variación respiratoria aportan información sobre el gasto cardiaco y la respuesta a líquidos, y pueden orientar el tratamiento con líquidos y vasoactivos. [[K8 C2 s. 1204]] El catéter multilumen permite monitorizar la presión venosa central y administrar tratamiento simultáneo. [[K8 C2 s. 1204]]</td></tr>
<tr><th scope="row">Temperatura y función muscular</th><td>Vigile la hipotermia; un aumento de &gt;2 °C durante una transfusión puede sugerir una reacción. [[K8 C2 s. 1204]] Rara vez se necesita la administración continua de un relajante muscular, pero por la variabilidad de la dosis, cuando se aplique un bloqueo, monitorice la función neuromuscular. [[K8 C2 s. 1204]]</td></tr>
</tbody></table>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-pk">
<h2>¿Por qué la misma dosis produce efectos distintos?</h2>
<p class="intro">En las primeras 0–48 h disminuye la eliminación de algunos fármacos, mientras que en la fase hiperdinámica posterior a la reanimación puede aumentar el aclaramiento de los fármacos sensibles al flujo. [[K8 C2 s. 1204]]</p>
<div class="viz"><div class="viz-head"><h3>Flujo sanguíneo de los órganos y depuración del fármaco</h3></div><div data-viz="rs06b_pk"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Los tamaños de los órganos, la velocidad del flujo y la longitud de las barras son esquemáticos. [[K8 C2 s. 1204]]</p></div>
<p>La gravedad de la quemadura y el tiempo transcurrido modifican tanto la farmacocinética (FC) como la farmacodinamia (FD). [[K8 C2 s. 1204]] A los cambios en la circulación, el pulmón, el hígado, el riñón y las proteínas plasmáticas se suma el efecto de las hormonas y de los ligandos exógenos sobre los receptores. [[K8 C2 s. 1204]]</p>
<p>La rápida pérdida de líquido desde el interior de los vasos reduce el gasto cardiaco y la perfusión tisular. [[K8 C2 s. 1204]] A pesar de una reanimación adecuada, pueden persistir un gasto bajo y un flujo renal y hepático reducido. [[K8 C2 s. 1204]] Cuando disminuye la perfusión intestinal, se retrasa la absorción oral. [[K8 C2 s. 1204]]</p>
<p>Cuando se instaura la circulación hiperdinámica, aumenta el gasto cardiaco y llega más sangre al riñón y al hígado. [[K8 C2 s. 1204]] Entonces, para que un fármaco que se elimina según el flujo del órgano mantenga el mismo efecto, puede ser necesario aumentar su dosis. [[K8 C2 s. 1204]]</p>
<p><strong>Al leer el esquema</strong>, compare el flujo lento de la fase precoz con la mayor llegada de sangre a los mismos órganos tras la reanimación. [[K8 C2 s. 1204]] Esta diferencia es especialmente importante para los fármacos que el hígado extrae en gran proporción. [[K8 C2 s. 1204]]</p>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-bag">
<h2>¿Por qué conviene distinguir entre la cantidad total de fármaco y su fracción libre?</h2>
<p class="intro">Tras la quemadura, las dos principales proteínas plasmáticas que fijan los fármacos cambian en sentidos opuestos. [[K8 C2 s. 1204]]</p>
<div class="viz"><div class="viz-head"><h3>Unión a la albúmina y a la α₁-glucoproteína ácida (AAG)</h3></div><div data-viz="rs06b_bag"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">En el esquema se usa el mismo número de símbolos de fármaco. Las proporciones de unión y las formas de las proteínas son representativas. [[K8 C2 s. 1204]]</p></div>
<p>Los símbolos que se mueven representan el fármaco libre y los que están sobre la proteína, el fármaco unido. [[K8 C2 s. 1204]] En la vista de la AAG, observe la unión de un fármaco catiónico como la lidocaína o el propranolol. [[K8 C2 s. 1204]] A medida que aumenta la abundancia de proteína, disminuye la fracción de ese fármaco que queda libre en la circulación. [[K8 C2 s. 1204]]</p>
<table class="tbl"><thead><tr><th>Determinante</th><th>Cambio esperado y ejemplo</th></tr></thead><tbody>
<tr><th scope="row">Albúmina</th><td>Disminuye la albúmina, que fija los fármacos ácidos y neutros. [[K8 C2 s. 1204]] Este descenso y la fuga de líquido desde la herida o durante la reanimación pueden contribuir al aumento del volumen de distribución de propofol, fentanilo y relajantes musculares. [[K8 C2 s. 1204]]</td></tr>
<tr><th scope="row">α₁-glucoproteína ácida (AAG)</th><td>La AAG, reactante de fase aguda, puede al menos duplicarse. [[K8 C2 s. 1204]] Aumenta la unión de lidocaína catiónica, propranolol, relajantes musculares y algunos opioides, y disminuye su fracción libre. [[K8 C2 s. 1204]]</td></tr>
<tr><th scope="row">Extracción hepática alta</th><td>El aclaramiento de propofol y fentanilo lo determina sobre todo el flujo sanguíneo hepático. [[K8 C2 s. 1204]] El efecto de la unión a proteínas es relativamente pequeño. [[K8 C2 s. 1204]] El aclaramiento puede disminuir en la hipotensión y la hipovolemia y aumentar en la fase hiperdinámica. [[K8 C2 s. 1204]]</td></tr>
<tr><th scope="row">Extracción hepática baja</th><td>Como solo se metaboliza el fármaco libre, el aclaramiento es sensible a los cambios de las proteínas y poco afectado por el flujo hepático. [[K8 C2 s. 1204–1205]]</td></tr>
<tr><th scope="row">Riñón</th><td>En el hipermetabolismo aumentan el flujo sanguíneo renal y la filtración glomerular. [[K8 C2 s. 1204]] La gentamicina, las cefalosporinas y la ranitidina pueden eliminarse más rápido. [[K8 C2 s. 1204]]</td></tr>
<tr><th scope="row">Metabolismo</th><td>La oxidación, la reducción, la hidroxilación y la desmetilación de fase I pueden verse alteradas (diazepam). [[K8 C2 s. 1205]] La conjugación, la glucuronidación y la sulfatación de fase II se afectan menos (lorazepam). [[K8 C2 s. 1205]]</td></tr>
<tr><th scope="row">Otras pérdidas</th><td>El fármaco sistémico puede filtrarse por la herida y la hemorragia durante la cirugía puede aumentar su pérdida. [[K8 C2 s. 1205]]</td></tr>
</tbody></table>
<p>El <strong>ejemplo del fentanilo</strong> muestra por qué importa pensar por separado en la distribución y en la eliminación. [[K8 C2 s. 1204–1205]] La hipovolemia precoz puede reducir el flujo hepático y el aclaramiento de fentanilo. [[K8 C2 s. 1204–1205]] En la fase hiperdinámica, en cambio, el aumento del aclaramiento y la ampliación del volumen de distribución pueden contribuir juntos a una mayor necesidad. [[K8 C2 s. 1204–1205]]</p>
<p>En un fármaco de extracción baja, el mismo cambio de flujo no afecta al aclaramiento en la misma medida. [[K8 C2 s. 1204–1205]] Entonces, pregúntese qué factores modifican la fracción que no está unida a proteínas y está disponible para el metabolismo. [[K8 C2 s. 1204–1205]]</p>
<p>Como en el órgano diana también cambia la interacción entre el fármaco y el receptor, la respuesta puede ser impredecible. [[K8 C2 s. 1204]] Por ello a veces es necesario cambiar la dosis e incluso evitar por completo un fármaco como la succinilcolina. [[K8 C2 s. 1204]]</p>
<h3>Inducción y mantenimiento</h3>
<p>Al elegir un agente IV o inhalatorio, sopese conjuntamente la hemodinámica, el pulmón y la dificultad para asegurar la vía aérea. [[K8 C2 s. 1205]] El sevoflurano, rápido y de olor no irritante, facilita la inducción inhalatoria en el niño, en el adulto con vía aérea anormal o cuando no hay acceso venoso. [[K8 C2 s. 1205]]</p>
<p>La elección del agente volátil no parece modificar notablemente el resultado. [[K8 C2 s. 1205]] Se desconoce el efecto a largo plazo de las anestesias repetidas en el niño. [[K8 C2 s. 1205]] En la fase hiperdinámica, como aumentan tanto el volumen de distribución como el aclaramiento de propofol, puede necesitarse un bolo o una perfusión mayores para alcanzar la concentración objetivo. [[K8 C2 s. 1205]] Al aumentar la dosis, vigile los efectos circulatorios. [[K8 C2 s. 1205]]</p>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-opioid">
<h2>¿Basta el mismo plan para el dolor de la cura y el dolor continuo?</h2>
<p class="intro">Para el dolor continuo puede ser más adecuado un agente de acción prolongada; para una intervención breve, uno de inicio rápido y duración corta. [[K8 C2 s. 1205]]</p>
<div class="viz"><div class="viz-head"><h3>Dolor continuo y estímulo añadido durante el procedimiento</h3></div><div data-viz="rs06b_opioid"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">La intensidad del dolor y los intervalos de tiempo del esquema son ejemplos. [[K8 C2 s. 1205]] [[K8 C2 s. 1210]]</p></div>
<p>Los <a href="#/dersler/farmakoloji/10a">opioides</a> ofrecen analgesia potente, sedación dependiente de la dosis, distintas vías y duraciones de acción. [[K8 C2 s. 1205]] Que el equipo conozca bien sus beneficios y riesgos es una ventaja importante en el cuidado de las heridas. [[K8 C2 s. 1205]] No está claro qué agente produce menos efectos adversos. [[K8 C2 s. 1205]]</p>
<ul>
<li>En la fase aguda se administran por vía IV sulfato de morfina, hidromorfona o fentanilo y se ajustan según la respuesta. [[K8 C2 s. 1205]] Como ejemplos se citan, para el dolor continuo, la morfina de liberación prolongada, el parche de fentanilo y la metadona, y para el procedimiento, el fentanilo y el alfentanilo IV. [[K8 C2 s. 1205]]</li>
<li>No interrumpa las perfusiones de opioides y sedantes existentes, para mantener un efecto estable. [[K8 C2 s. 1205]] Para la analgesia de la cirugía puede ser necesario aumentar la velocidad o cambiar a otro agente. [[K8 C2 s. 1205]]</li>
<li>El fentanilo se usa con frecuencia para la analgesia en quirófano y la sedación en la unidad de quemados. [[K8 C2 s. 1205]] En un estudio con morfina disminuyeron el volumen de distribución y el aclaramiento, y se esperaba una semivida más larga. [[K8 C2 s. 1205]] En otro estudio en adultos no se halló una diferencia farmacocinética significativa. [[K8 C2 s. 1205]]</li>
<li>La analgesia IV controlada por el paciente ha resultado eficaz y segura para el dolor agudo y el del procedimiento, tanto en niños como en adultos. [[K8 C2 s. 1205]] También da al paciente cierto control sobre su cuidado. [[K8 C2 s. 1205]]</li>
</ul>
<h3>Opciones de sedación y analgesia</h3>
<p>Las opciones que da el libro en la Tabla 87.2 varían según la fase del paciente, el soporte ventilatorio y si el objetivo es la ansiedad o el dolor. [[K8 C2 s. 1206]]</p>
<table class="tbl"><thead><tr><th>Situación y objetivo</th><th>Cuidado continuo</th><th>Durante el procedimiento</th></tr></thead><tbody>
<tr><th scope="row">Agudo, con ventilador · ansiedad</th><td>Perfusión de midazolam, dexmedetomidina o propofol, antipsicóticos [[K8 C2 s. 1206]]</td><td>Bolo de midazolam, perfusión más rápida de dexmedetomidina, antipsicóticos o bolos de propofol [[K8 C2 s. 1206]]</td></tr>
<tr><th scope="row">Agudo, con ventilador · dolor</th><td>Perfusión de morfina [[K8 C2 s. 1206]]</td><td>Bolo de morfina, ketamina IV [[K8 C2 s. 1206]]</td></tr>
<tr><th scope="row">Agudo, sin ventilador · ansiedad</th><td>Administración pautada de lorazepam oral o IV o de dexmedetomidina [[K8 C2 s. 1206]]</td><td>Lorazepam oral o IV [[K8 C2 s. 1206]]</td></tr>
<tr><th scope="row">Agudo, sin ventilador · dolor</th><td>Morfina oral o IV pautada [[K8 C2 s. 1206]]</td><td>Morfina oral o IV [[K8 C2 s. 1206]]</td></tr>
<tr><th scope="row">Cronificado · ansiedad</th><td>Administración pautada de lorazepam oral o de un antipsicótico [[K8 C2 s. 1206]]</td><td>Lorazepam oral o antipsicótico [[K8 C2 s. 1206]]</td></tr>
<tr><th scope="row">Cronificado · dolor</th><td>Administración pautada de morfina o metadona [[K8 C2 s. 1206]]</td><td>Morfina u oxicodona orales [[K8 C2 s. 1206]]</td></tr>
</tbody></table>
<h3>Cuando aumenta la tolerancia</h3>
<p>La disminución del mismo efecto analgésico con la exposición repetida se denomina tolerancia. [[K8 C2 s. 1205]] Puede empezar en la primera semana de uso ininterrumpido y puede ser necesario superar con mucho las dosis habituales. [[K8 C2 s. 1205]] En animales quemados se han descrito desensibilización y disminución del número de receptores μ-opioides, y aumento de la proteína cinasa C-γ y de los receptores NMDA. [[K8 C2 s. 1205]]</p>
<p>El aumento de receptores NMDA puede explicar que se eleve la necesidad de ketamina para la anestesia. [[K8 C2 s. 1205]] El aumento rápido de dosis, la depresión respiratoria, la tolerancia aguda y la hiperalgesia hacen importante dirigirse a la vez a distintos mecanismos. [[K8 C2 s. 1205]] En la tolerancia avanzada a la morfina han resultado útiles la clonidina, la dexmedetomidina, la ketamina y la metadona. [[K8 C2 s. 1205]]</p>
<table class="tbl"><thead><tr><th>Agente adyuvante</th><th>Beneficio y límite</th></tr></thead><tbody>
<tr><th scope="row">Paracetamol y AINE</th><td>Pueden ser la primera opción en la quemadura pequeña, pero el efecto techo limita su utilidad en solitario en el dolor intenso. [[K8 C2 s. 1205]] Por sus complicaciones hemorrágicas, digestivas, cardiacas y renales, en la quemadura extensa suelen evitarse los antiinflamatorios no esteroideos. [[K8 C2 s. 1205]]</td></tr>
<tr><th scope="row">Agonistas α₂</th><td>La clonidina y la dexmedetomidina pueden contribuir a la analgesia sin deprimir la respiración. [[K8 C2 s. 1205–1206]] No deben usarse en el paciente con circulación inestable, sobre todo por el riesgo de hipotensión en la hipovolemia y a dosis altas. [[K8 C2 s. 1205–1206]]</td></tr>
<tr><th scope="row">Dexmedetomidina</th><td>Puede reducir la necesidad de opioides y, en la UCI, el riesgo de delirio, sobre todo frente a las benzodiacepinas. [[K8 C2 s. 1206]] Se desconoce la importancia clínica del aumento de la excitabilidad de los nociceptores cutáneos sensibles al calor con los agonistas α₂. [[K8 C2 s. 1206]]</td></tr>
<tr><th scope="row">Benzodiacepinas</th><td>La ansiedad puede aumentar el dolor agudo. [[K8 C2 s. 1206]] Añadir una benzodiacepina al opioide antes de la cura puede ser útil, sobre todo si el dolor inicial o la ansiedad del procedimiento son elevados. [[K8 C2 s. 1206]] El uso prolongado de midazolam puede aumentar la tolerancia a los opioides. [[K8 C2 s. 1206]]</td></tr>
<tr><th scope="row">Gabapentina</th><td>Este anticonvulsivo se usa en el dolor crónico y neuropático, y puede modular la sensibilización central y la hiperalgesia. [[K8 C2 s. 1206]] En algunos estudios se ha descrito beneficio al añadirlo al opioide. [[K8 C2 s. 1206]]</td></tr>
</tbody></table>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-ketamin">
<h2>¿Por qué puede bajar la presión tras un bolo de ketamina?</h2>
<p class="intro">En una quemadura grande, los niveles persistentemente altos de catecolaminas pueden desensibilizar los β-adrenoceptores y reducir su número, y puede hacerse evidente el efecto depresor miocárdico directo de la ketamina. [[K8 C2 s. 1206]]</p>
<div class="viz"><div class="viz-head"><h3>Respuesta a las catecolaminas y depresión miocárdica</h3></div><div data-viz="rs06b_ketamin"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El trazado de presión arterial, el número de receptores y la amplitud de la contracción son esquemáticos. [[K8 C2 s. 1206]]</p></div>
<p>Al interpretar el efecto de la <a href="#/dersler/farmakoloji/09c">ketamina</a>, piense por separado en la cantidad de catecolaminas liberada y en la capacidad del miocardio para responder a ese estímulo. [[K8 C2 s. 1206]] En el esquema, el estímulo persiste en ambos casos, pero en la célula desensibilizada el mismo estímulo tiene menos efecto. [[K8 C2 s. 1206]]</p>
<p>Aunque la ketamina libere catecolaminas, en algunos pacientes un bolo puede producir hipotensión. [[K8 C2 s. 1206]] Aun así, la circulación relativamente conservada, el mantenimiento de las respuestas a la hipoxia y la hipercapnia y la menor resistencia de la vía aérea pueden suponer una ventaja en la inducción y el mantenimiento. [[K8 C2 s. 1206]]</p>
<ul>
<li>En el estado cataléptico, en el que se disocian las funciones límbicas y corticales, aparecen rápidamente sedación profunda, analgesia y amnesia. [[K8 C2 s. 1206]] Se piensa que el antagonismo no competitivo de los receptores NMDA podría reducir la tolerancia y la hiperalgesia al limitar la sensibilización central y el aumento de respuesta con la estimulación repetida (wind-up). [[K8 C2 s. 1206]]</li>
<li>Puede usarse sola o como complemento en cualquier fase. [[K8 C2 s. 1206]] Por vía IV, su inicio rápido y su efecto breve por distribución son útiles en procedimientos que requieren sedación profunda, como la cura y el acceso venoso. [[K8 C2 s. 1206]]</li>
<li>La conservación del tono muscular y de los reflejos protectores puede reducir la intervención sobre la vía aérea en un injerto facial nuevo, al retirar un stent o un apósito, en cambios breves de catéter y en la necrólisis epidérmica tóxica. [[K8 C2 s. 1206]]</li>
<li>El efecto antiinflamatorio puede ser útil en la sepsis o la quemadura, y la vasoconstricción periférica en el riesgo de hipotermia. [[K8 C2 s. 1206]] No está claro si en la quemadura grande se produce vasoconstricción ni si reduce la hemorragia. [[K8 C2 s. 1206]]</li>
<li>El libro indica que, en el paso de la UCI a la planta, la perfusión IV puede mantenerse y que tras un uso prolongado puede retirarse rápidamente. [[K8 C2 s. 1206]] Con el tiempo puede desarrollarse tolerancia. [[K8 C2 s. 1206]]</li>
<li>Sobre todo si la ketamina se administra sola, a dosis altas o con rapidez, pueden aparecer náuseas, vómitos, alucinaciones, cambios del estado de ánimo, sueños extraños y delirio. [[K8 C2 s. 1206]] Añadir una benzodiacepina puede reducir su frecuencia y gravedad. [[K8 C2 s. 1206]]</li>
</ul>
<h3>Valore por separado la zona donante</h3>
<p>La zona de la que se toma piel de espesor parcial suele doler más que la herida injertada. [[K8 C2 s. 1207]] Si las zonas receptora y donante están en regiones distintas, un único bloqueo puede no cubrir ambas. [[K8 C2 s. 1207]] Las técnicas regionales también pueden usarse como anestesia principal, pero con más frecuencia se añaden para reducir el consumo de opioides y mejorar la analgesia posoperatoria. [[K8 C2 s. 1207]]</p>
<table class="tbl"><thead><tr><th>Zona</th><th>Método y limitación</th></tr></thead><tbody>
<tr><th scope="row">Zona donante</th><td>Antes de tomar la piel pueden considerarse anestesia local tumescente, perfusión por catéter subcutáneo o bloqueo periférico o central. [[K8 C2 s. 1206–1207]]</td></tr>
<tr><th scope="row">Extremidad inferior</th><td>Tanto la anestesia raquídea como la epidural pueden ser eficaces, pero la cobertura puede resultar insuficiente si el injerto está en la pierna y la zona donante en el brazo o el tronco. [[K8 C2 s. 1207]] El anestésico local o el opioide epidural pueden reducir el dolor continuo y el del procedimiento. [[K8 C2 s. 1207]] También pueden lograrse un bloqueo simpático y una vasodilatación periférica. [[K8 C2 s. 1207]]</td></tr>
<tr><th scope="row">Tronco</th><td>El bloqueo paravertebral o el <a href="#/dersler/klinik/23h">bloqueo del plano del músculo transverso del abdomen</a> pueden proporcionar analgesia de la zona donante. [[K8 C2 s. 1207]] En ambas técnicas, el catéter puede prolongar la duración. [[K8 C2 s. 1207]]</td></tr>
<tr><th scope="row">Muslo</th><td>Para la cara lateral del muslo, de uso frecuente, resulta adecuado el <a href="#/dersler/klinik/23d">bloqueo del nervio cutáneo femoral lateral</a>, que es exclusivamente sensitivo. [[K8 C2 s. 1207]] Si también se va a obtener una gran extensión de piel de las caras anterior y medial del muslo, puede considerarse el bloqueo del compartimento de la fascia ilíaca. [[K8 C2 s. 1207]]</td></tr>
</tbody></table>
<p>Avanzar una aguja neuroaxial a través de una quemadura colonizada genera preocupación por la contaminación de las meninges. [[K8 C2 s. 1207]] Aunque se ha descrito un aumento de infecciones en catéteres vasculares próximos a la quemadura, no hay datos de que el absceso epidural sea más frecuente. [[K8 C2 s. 1207]]</p>
<p>El libro no recoge casos descritos que confirmen la preocupación teórica por la infección con los catéteres del tronco. [[K8 C2 s. 1207]] Señala que las posibles consecuencias podrían ser más leves que las del absceso epidural. [[K8 C2 s. 1207]]</p>
<p>La función hepática, la unión a proteínas y el volumen de distribución pueden modificar el efecto de los anestésicos locales. [[K8 C2 s. 1207]] Aunque la tolerancia o la frecuencia de efectos adversos no parezcan claramente distintas, en el paciente grave se debe prestar atención a la toxicidad nerviosa y cardiaca. [[K8 C2 s. 1207]] La lidocaína y la bupivacaína liposomales, que pueden actuar más tiempo localmente, son opciones aún no investigadas en la quemadura según el libro. [[K8 C2 s. 1207]]</p>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-nmb">
<h2>Un cambio de receptores, dos peligros distintos</h2>
<p class="intro">Cuando se multiplican los receptores de acetilcolina extrajuncionales, la despolarización con succinilcolina puede provocar una salida excesiva de potasio, hiperpotasemia y parada cardiaca. [[K8 C2 s. 1207]]</p>
<div class="viz"><div class="viz-head"><h3>Receptores que se extienden fuera de la unión en la membrana muscular</h3></div><div data-viz="rs06b_nmb"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Las formas de los canales, el número de receptores y el flujo iónico son esquemáticos. [[K8 C2 s. 1207]]</p></div>
<p>En el esquema, localice primero la zona donde el terminal nervioso se encuentra con el músculo. [[K8 C2 s. 1207]] En la vista tras la quemadura, hay receptores de acetilcolina también fuera de la unión. [[K8 C2 s. 1207]] Al elegir succinilcolina, los símbolos que avanzan por los canales hacia fuera del músculo representan el potasio. [[K8 C2 s. 1207]]</p>
<p>Al elegir un agente no despolarizante, en cambio, céntrese en cómo ese mismo aumento de receptores dificulta producir el bloqueo neuromuscular (BNM). [[K8 C2 s. 1207]] Al aumento del número de receptores se suma la unión a proteínas, que puede reducir el agente libre en la circulación. [[K8 C2 s. 1207]]</p>
<p>El libro usa la expresión <strong>evitar la succinilcolina durante 48–72 h</strong> tras la quemadura. [[K8 C2 s. 1207]] Como en la misma página se indica que la respuesta puede superar el año, este plazo no da un momento seguro para reanudar su uso. [[K8 C2 s. 1207]]</p>
<p class="note plain"><strong>Nota del Atlas.</strong> La expresión del libro «durante 48–72 h» puede entenderse al revés: el periodo de evitación <em>empieza</em> unas 24–48 h después de la quemadura. La <a href="#/dersler/resus/01c">lección 01c</a> indica que el riesgo puede durar hasta dos años, y la <a href="#/dersler/farmakoloji/12b">lección de farmacología</a>, hasta 18 meses.</p>
<ul>
<li>La duración de la respuesta hiperpotasémica puede depender de la gravedad de la lesión, de la enfermedad crítica añadida y de la recuperación del músculo. [[K8 C2 s. 1207]] La falta de uso por contractura, el reposo prolongado en cama, la desnutrición y una posible miopatía del paciente crítico pueden aumentar el riesgo. [[K8 C2 s. 1207]]</li>
<li>En niños se ha descrito resistencia a los relajantes musculares no despolarizantes incluso después de <strong>463 días</strong>. [[K8 C2 s. 1207]] Este hallazgo indirecto sugiere que el riesgo de hiperpotasemia con succinilcolina puede durar más de un año, pero se desconoce si en esa fase alcanza un nivel mortal. [[K8 C2 s. 1207]]</li>
<li>Las pruebas son insuficientes para afirmar que una dosis pequeña de succinilcolina (0,1 mg/kg) para el laringoespasmo cause menos hiperpotasemia. [[K8 C2 s. 1207]]</li>
</ul>
<h3>¿Por qué se debilita el bloqueo no despolarizante?</h3>
<p>En la quemadura se prefieren por lo general los relajantes musculares no despolarizantes. [[K8 C2 s. 1207]] La sensibilidad a estos agentes disminuye de forma aproximadamente paralela a la tendencia a la respuesta hiperpotasémica. [[K8 C2 s. 1207]] La dosis necesaria aumenta, el inicio se retrasa y la parálisis puede durar menos. [[K8 C2 s. 1207]] La resistencia está estrechamente relacionada con la extensión de la quemadura y con el tiempo transcurrido. [[K8 C2 s. 1207]]</p>
<ul>
<li><strong>FD</strong> — En la membrana muscular aumentan los receptores de acetilcolina, incluidos los de tipo fetal y neuronal α7. [[K8 C2 s. 1207]] Que también disminuya el efecto del atracurio, que se degrada con independencia del órgano por eliminación de Hofmann, respalda que una parte importante de la resistencia procede del tejido diana. [[K8 C2 s. 1207]]</li>
<li><strong>FC</strong> — Aumentan la unión a la AAG y la eliminación por el riñón y el hígado. [[K8 C2 s. 1207]]</li>
<li>No se recoge ningún estudio directo sobre el efecto del cisatracurio tras la quemadura. [[K8 C2 s. 1208]] Se infiere que la farmacodinamia podría cambiar y que podría ser necesario ajustar la dosis. [[K8 C2 s. 1208]]</li>
</ul>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-roku">
<h2>¿Cuánto se acelera el inicio al aumentar la dosis?</h2>
<p class="intro">Si la succinilcolina está contraindicada y se necesita parálisis rápida, se prefiere el rocuronio, y en la quemadura grave se han propuesto 1,2–1,5 mg/kg para la intubación de secuencia rápida. [[K8 C2 s. 1207]]</p>
<div class="viz"><div class="viz-head"><h3>Descenso de la respuesta muscular con el tiempo tras el rocuronio</h3></div><div data-viz="rs06b_roku"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Las curvas y barras, leídas aproximadamente de la figura 87.5, muestran la respuesta residual. Los tiempos de inicio proceden del pie de figura del libro. El registro de estimulación es esquemático. [[K8 C2 s. 1208]]</p></div>
<p><strong>Lectura de la curva</strong> — El eje vertical muestra el cociente TOF decreciente, como en el gráfico del libro. [[K8 C2 s. 1208]] La línea descendente indica que se deprime la respuesta muscular. [[K8 C2 s. 1208]] Las líneas se han leído de forma aproximada de la figura impresa; para una comparación numérica del inicio, use los valores del pie de figura que aparecen más abajo. [[K8 C2 s. 1208]]</p>
<ul>
<li>Compare primero los dos grupos que reciben 0,9 mg/kg. [[K8 C2 s. 1208]] Como con la misma dosis la curva de los adultos quemados queda más a la derecha, alcanzar una depresión similar lleva más tiempo. [[K8 C2 s. 1208]]</li>
<li>Después, observe solo los grupos con quemaduras. [[K8 C2 s. 1208]] Subir la dosis a 1,5 mg/kg acelera el inicio, pero la curva no coincide con la de 0,9 mg/kg del grupo sin quemaduras. [[K8 C2 s. 1208]]</li>
<li>Lleve el marcador de tiempo a las posiciones de 60, 90 y 120 s. [[K8 C2 s. 1208]] Observe en qué grupo disminuye antes la respuesta muscular y en cuál persiste durante más tiempo. [[K8 C2 s. 1208]]</li>
</ul>
<p>En la figura 87.5 hay unos 25 adultos en cada grupo. [[K8 C2 s. 1208]] El grupo con una SCTQ media del 40% se estudió al menos una semana después de la lesión. [[K8 C2 s. 1208]] El libro define el cociente de tren de cuatro (TOF) con las respuestas registradas en el músculo durante una estimulación nerviosa a 2 Hz. [[K8 C2 s. 1208]]</p>
<table class="tbl"><thead><tr><th>Grupo y dosis</th><th>Inicio según el pie de la figura 87.5</th></tr></thead><tbody>
<tr><th scope="row">Sin quemadura · 0,9 mg/kg</th><td>La depresión del 95% de la sacudida evocada se observa en ≤60 s. [[K8 C2 s. 1208]]</td></tr>
<tr><th scope="row">Quemadura · 0,9 mg/kg</th><td>Con la misma dosis, el tiempo hasta el inicio del efecto es de &gt;120 s. [[K8 C2 s. 1208]]</td></tr>
<tr><th scope="row">Quemadura · 1,5 mg/kg</th><td>La curva se desplaza a la izquierda, pero el tiempo hasta el inicio del efecto sigue siendo de &gt;90 s. [[K8 C2 s. 1208]]</td></tr>
</tbody></table>
<p>El texto principal describe la relajación eficaz con la dosis alta en unos 90 s y en el control en menos de 60 s. [[K8 C2 s. 1207]] Esto no determina el momento en que un paciente concreto está listo para la intubación. [[K8 C2 s. 1207]]</p>
<p>Incluso con dosis altas, la duración del efecto puede variar mucho. [[K8 C2 s. 1207]] Valore la necesidad de dosis y la adecuación de la reversión con monitorización neuromuscular. [[K8 C2 s. 1207]] Los primeros datos sugieren que, con sugammadex, una ciclodextrina modificada que revierte el bloqueo por rocuronio y vecuronio, la función muscular puede recuperarse en un tiempo similar al de otros pacientes. [[K8 C2 s. 1207]]</p>
<p>No se describe ninguna dificultad específica de la quemadura para la reversión con inhibidores de la acetilcolinesterasa como la neostigmina. [[K8 C2 s. 1208]] Incluso con concentraciones séricas que deprimen el 100% de la sacudida en pacientes sin quemaduras, en pacientes quemados se observó que el bloqueo revertía. [[K8 C2 s. 1208]]</p>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-kan">
<h2>¿Cómo influye la superficie escindida en la pérdida de sangre?</h2>
<p class="intro">Según las estimaciones publicadas, por cada 1% de superficie corporal total que se escinde puede perderse el 3,5–5% del volumen sanguíneo circulante. [[K8 C2 s. 1208]]</p>
<div class="viz"><div class="viz-head"><h3>Pérdida estimada de volumen sanguíneo por superficie escindida</h3></div><div data-viz="rs06b_kan"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El corte de la piel es esquemático. Las dos líneas muestran el equivalente proporcional de las estimaciones descritas para el 1% de la superficie corporal total. [[K8 C2 s. 1208]]</p></div>
<p>En el gráfico, el eje horizontal muestra el porcentaje de la superficie corporal total que se escinde y el vertical, el porcentaje del volumen sanguíneo que se pierde. [[K8 C2 s. 1208]] Las líneas inferior y superior representan los dos extremos de las estimaciones publicadas. [[K8 C2 s. 1208]] Distinga estos porcentajes, que tienen denominadores distintos. [[K8 C2 s. 1208]]</p>
<p>La circulación hiperdinámica y la hiperemia inflamatoria aumentan la hemorragia. [[K8 C2 s. 1208]] En la escisión de una quemadura de espesor parcial, la pérdida puede ser mayor que en la escisión de espesor total o fascial. [[K8 C2 s. 1208]] Que el cirujano use como señal de fin la hemorragia difusa que indica viabilidad también puede aumentar la pérdida. [[K8 C2 s. 1208]]</p>
<ul>
<li><strong>Antes de empezar</strong> — Corrija el volumen intravascular antes de la inducción y deje preparados los hemoderivados antes de una escisión amplia. [[K8 C2 s. 1208]] Acuerde con el cirujano la superficie, la duración, el método de hemostasia y el volumen tumescente. [[K8 C2 s. 1208]] La retirada rápida de la escara puede causar hipovolemia e hipotensión. [[K8 C2 s. 1208]]</li>
<li><strong>Al medir</strong> — No toda la sangre va al aspirador, las compresas quirúrgicas pueden haber absorbido antes hemostáticos y los apósitos grandes pueden ocultar una hemorragia en curso. [[K8 C2 s. 1208]] Tanto la falta como el exceso de líquidos pueden aumentar las complicaciones posoperatorias. [[K8 C2 s. 1208]]</li>
<li><strong>Al decidir</strong> — Un único criterio no basta. [[K8 C2 s. 1208]] Valore conjuntamente la perfusión mediante el déficit de bases y el lactato, además de la cantidad de hematíes, la coagulación, el pulso y la onda arterial. [[K8 C2 s. 1208]] En la normovolemia resulta útil la hemoglobina seriada. [[K8 C2 s. 1208]] La necesidad fisiológica y la pérdida que se espera que continúe pueden requerir transfusión antes de que se desarrolle una anemia grave. [[K8 C2 s. 1208]]</li>
<li><strong>En el niño pequeño</strong> — Reduzca al mínimo el volumen tumescente administrado en la zona donante y de la quemadura. [[K8 C2 s. 1208]] Pasadas unas horas, la absorción puede causar edema pulmonar. [[K8 C2 s. 1208]]</li>
</ul>
<h3>Hemorragia masiva y hemostasia</h3>
<p>Entre los criterios de <a href="#/dersler/klinik/25c">hemorragia masiva</a>, el libro cita la pérdida del volumen sanguíneo total en 24 h, la administración de 4 unidades de hematíes en una hora y una pérdida continua &gt;150 mL/min. [[K8 C2 s. 1208]]</p>
<p>En el traumatismo civil y militar se ha descrito una menor mortalidad con la administración precoz e intensiva de plasma fresco congelado. [[K8 C2 s. 1208]] La situación del quemado tras la reanimación no es del todo comparable a la del paciente con shock hemorrágico traumático. [[K8 C2 s. 1208]] Que el plasma pueda prevenir la coagulopatía en la hemorragia masiva del quemado es una suposición basada en esa experiencia. [[K8 C2 s. 1208]]</p>
<p>En la pérdida grave pueden necesitarse plaquetas, pero los objetivos no están claros. [[K8 C2 s. 1208]] Guiarse por la tromboelastometría para decidir el hemoderivado necesario puede reducir las transfusiones. [[K8 C2 s. 1208]] Como un mayor número de transfusiones se asocia a peores resultados, son importantes la hemostasia quirúrgica y acortar la duración del procedimiento. [[K8 C2 s. 1208]]</p>
<p>En la quemadura o la zona donante puede aplicarse adrenalina diluida por vía tópica o subcutánea. [[K8 C2 s. 1208]] La elevación de la extremidad, el torniquete de la extremidad, el apósito compresivo, la trombina tópica y el fibrinógeno son otras opciones. [[K8 C2 s. 1208]]</p>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-cerrahi">
<h2>¿Hasta el tejido viable o hasta la fascia?</h2>
<p class="intro">En la escisión tangencial, el cirujano retira capas finas hasta el lecho viable del injerto; en la escisión fascial, retira la piel y el tejido subcutáneo hasta la fascia muscular. [[K8 C2 s. 1209]]</p>
<div class="viz"><div class="viz-head"><h3>Tejido restante tras la escisión tangencial y fascial</h3></div><div data-viz="rs06b_cerrahi"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El grosor y el número de las capas y la velocidad de retirada son esquemáticos. [[K8 C2 s. 1209]]</p></div>
<p>En el corte, siga la línea de la fascia que recubre el músculo situado más abajo. [[K8 C2 s. 1209]] En la opción tangencial, la escara se retira por capas y queda la mayor cantidad posible de tejido sano. [[K8 C2 s. 1209]] En la opción fascial, como también se retira el tejido subcutáneo, el lecho del injerto es más profundo. [[K8 C2 s. 1209]]</p>
<p>La superficie, la localización, la profundidad, el estado del paciente y los medios del equipo determinan el plan. [[K8 C2 s. 1209]] La primera escisión suele hacerse en las primeras 72 h. [[K8 C2 s. 1209]] En la quemadura grande, la limpieza precoz de la necrosis se asocia a menos infección, transfusión, hipermetabolismo y muerte, y a mejor función cardiaca. [[K8 C2 s. 1209]]</p>
<p>Puede esperarse para estabilizar al paciente o para distinguir la zona que cicatrizará espontáneamente. [[K8 C2 s. 1209]] El primer objetivo suele ser la mayor zona de quemadura profunda que pueda retirarse con seguridad y cubrirse de inmediato, con frecuencia en la cara anterior o posterior del tronco o en las extremidades. [[K8 C2 s. 1209]]</p>
<ul>
<li>En pacientes seleccionados se ha descrito la escisión de hasta el 50% de la superficie corporal total en una sola sesión, con menor pérdida de sangre e hipotermia. [[K8 C2 s. 1209]] Si hay una enfermedad asociada o inestabilidad sistémica, puede ser más seguro avanzar con intervenciones pequeñas separadas por varios días hasta completar la escisión de la quemadura de espesor total. [[K8 C2 s. 1209]]</li>
<li>En cada etapa, prepare autoinjerto o aloinjerto suficiente. [[K8 C2 s. 1209]] El cierre inmediato favorece la hemostasia. [[K8 C2 s. 1209]] El cirujano y el anestesiólogo deben mantenerse en comunicación continua y poder detener el procedimiento si el paciente se inestabiliza. [[K8 C2 s. 1209]]</li>
<li>El abordaje tangencial conserva el tejido viable y suele dar un mejor resultado estético. [[K8 C2 s. 1209]] El abordaje fascial, usado en la quemadura que amenaza la vida y exige rapidez, también se observa en ancianos. [[K8 C2 s. 1209]] La disección es más fácil, hay menos hemorragia y la fascia, rica en vasos, es favorable para el injerto. [[K8 C2 s. 1209]]</li>
<li>El precio de la escisión fascial puede ser la alteración del contorno, la pérdida sensitiva total permanente y un linfedema distal por la retirada de los vasos linfáticos. [[K8 C2 s. 1209]]</li>
</ul>
<p>El lecho abierto predispone a infección invasiva y a pérdida de líquidos, electrolitos y proteínas. [[K8 C2 s. 1209]] La cobertura ideal es el autoinjerto. [[K8 C2 s. 1209]] En una quemadura muy extensa, hasta disponer de autoinjerto pueden usarse aloinjerto o sustitutos cutáneos. [[K8 C2 s. 1209]]</p>
<p>La cobertura temporal reduce el traumatismo mecánico, la pérdida de agua y calor por evaporación y el paso de bacterias. [[K8 C2 s. 1209]] También se usa para aliviar el dolor, favorecer la epitelización o proteger la superficie mientras continúa la cicatrización bajo injertos amplios. [[K8 C2 s. 1209]] No existe un sustituto cutáneo ideal, incluidas las células epiteliales cultivadas y los análogos dérmicos. [[K8 C2 s. 1209]]</p>
<h3>¿Por qué la hipotermia es tan grave?</h3>
<p>La inflamación eleva el punto de ajuste hipotalámico de la temperatura y el metabolismo se acelera para alcanzarlo. [[K8 C2 s. 1209]] La vasodilatación por la anestesia y la preparación del campo con alcohol pueden aumentar la pérdida de calor. [[K8 C2 s. 1209]] El enfriamiento aumenta aún más la necesidad de oxígeno y el catabolismo. [[K8 C2 s. 1209]]</p>
<table class="tbl"><thead><tr><th>Periodo</th><th>Consecuencia y medida</th></tr></thead><tbody>
<tr><th scope="row">Escisión</th><td>Puede disminuir el gasto cardiaco, pueden aparecer arritmias y puede alterarse la vasoconstricción pulmonar hipóxica. La curva de disociación de la hemoglobina se desplaza a la izquierda. [[K8 C2 s. 1209]] Pueden alterarse la coagulación, las funciones hepática y renal y la respuesta inotrópica. [[K8 C2 s. 1209]]</td></tr>
<tr><th scope="row">&lt;36,0 °C</th><td>En cirugía, una hipotermia de este nivel se asocia a más pérdida de sangre, infección de la herida y lesión pulmonar aguda. [[K8 C2 s. 1209]]</td></tr>
<tr><th scope="row">Recuperación</th><td>La hipotermia puede alterar la eliminación de fármacos y enmascarar la hipovolemia. [[K8 C2 s. 1209]] El temblor puede mover el injerto, aumentar el consumo de oxígeno hasta en un 500% y modificar la carga cardiaca y respiratoria y la necesidad nutricional. [[K8 C2 s. 1209]]</td></tr>
<tr><th scope="row">Entorno</th><td>Caliente la sala antes de la inducción y use mantas calientes en el traslado. [[K8 C2 s. 1209]] El libro indica en el quirófano, según la edad y la gravedad, generalmente 27–38 °C (80–100 °F). [[K8 C2 s. 1209]] Aunque al personal le resulte caluroso, puede ser necesario para el paciente. [[K8 C2 s. 1209]]</td></tr>
<tr><th scope="row">Superficie</th><td>Vigile de cerca la temperatura, reduzca la exposición innecesaria y envuelva la cabeza y las extremidades con plástico o material aislante. [[K8 C2 s. 1209]] Use manta de aire caliente, calentador de sangre y líquidos y, sobre todo, el colchón de agua calentado, que puede ser especialmente eficaz. [[K8 C2 s. 1209]] El niño pierde calor más rápido. [[K8 C2 s. 1209]]</td></tr>
</tbody></table>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-agri">
<h2>¿Cómo cambian el dolor y el prurito al cerrarse la herida?</h2>
<p class="intro">La escisión reciente y la zona donante pueden causar dolor intenso; durante la cicatrización, rascarse puede dañar el epitelio fino y el injerto y aumentar de nuevo el dolor. [[K8 C2 s. 1210–1211]]</p>
<div class="viz"><div class="viz-head"><h3>Estímulo repetido, sensibilización y epitelio nuevo</h3></div><div data-viz="rs06b_agri"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">En el esquema, los puntos en movimiento muestran la conducción sensitiva. Su frecuencia no tiene valor de medida. [[K8 C2 s. 1210–1211]]</p></div>
<p>El dolor con la movilización puede resultar más molesto que el dolor continuo en reposo. [[K8 C2 s. 1210]] El dolor irruptivo y el que se añade durante la cura, la escisión, el injerto, la fisioterapia y el acceso venoso pueden cronificarse con el tiempo. [[K8 C2 s. 1210]] Sobre todo en el cuidado de la herida y la cura, el tratamiento suele ser insuficiente tanto en niños como en adultos. [[K8 C2 s. 1210]]</p>
<p>La lesión del tejido y de los nervios desencadena la inflamación. [[K8 C2 s. 1210]] La producción excesiva de péptido relacionado con el gen de la calcitonina y de sustancia P, con la activación de los receptores NMDA, puede sensibilizar las fibras Aδ y C. [[K8 C2 s. 1210]] Con la hiperalgesia primaria y secundaria cambia el efecto del estímulo, e incluso la piel sana puede volverse hipersensible. [[K8 C2 s. 1210]]</p>
<p>El traumatismo tisular repetido, con infección e inflamación, puede causar cambios plásticos en las <a href="#/dersler/fizyoloji/60">vías del dolor</a>. [[K8 C2 s. 1210]] La hiperexcitabilidad del asta posterior de la médula espinal puede reforzar la misma entrada y contribuir al dolor persistente. [[K8 C2 s. 1210]]</p>
<h3>Regreso a la UCI</h3>
<p>Llame a la unidad de quemados antes de terminar la cirugía y deje tiempo para calentar la sala y preparar el ventilador y las perfusiones. [[K8 C2 s. 1209–1210]] Planifique conjuntamente la extubación, el traslado seguro, el traspaso del paciente al equipo receptor y la analgesia. [[K8 C2 s. 1209–1210]]</p>
<ul>
<li><strong>Extubación</strong> — Además de los criterios estándar, valore la permeabilidad de la vía aérea, el estado metabólico, los líquidos administrados, la hemorragia en curso y el momento de la siguiente cirugía. [[K8 C2 s. 1210]] En el paciente previamente ventilado, el soporte suele continuar. [[K8 C2 s. 1210]] También puede requerirse ventilación para proteger de movimientos un injerto sensible de la cara o del cuello en los primeros días. [[K8 C2 s. 1210]]</li>
<li><strong>Traslado</strong> — Asegure en ambos sentidos monitor adecuado, oxígeno, soporte respiratorio, protección térmica, personal suficiente, fármacos de reanimación y un acceso IV de fácil alcance. [[K8 C2 s. 1210]] En ventilación mecánica se necesitan para la respiración, la monitorización y los fármacos al menos dos profesionales de anestesia, o uno de anestesia y un especialista. [[K8 C2 s. 1210]]</li>
<li><strong>Transferencia</strong> — Al pasar entre camilla, cama y mesa, mantenga sedación y analgesia suficientes para evitar la agitación y la salida de tubos. [[K8 C2 s. 1210]] Como a la vuelta el paciente puede estar más inestable, coordine con cuidado el traspaso de la monitorización y del soporte respiratorio y circulatorio. [[K8 C2 s. 1210]]</li>
<li><strong>Primeras horas</strong> — Busque hemorragia bajo el apósito, hipotermia, delirio al despertar y aumento de la necesidad de analgésicos. [[K8 C2 s. 1210]] En una sala precalentada pueden ser útiles un calentador radiante, un calentador de líquidos y mantas calientes. [[K8 C2 s. 1210]] Se han descrito hipertensión y edema pulmonar por la absorción tardía de líquidos y vasopresores administrados por vía subcutánea. [[K8 C2 s. 1210]]</li>
<li><strong>Dolor resistente</strong> — Cuando se desarrolla tolerancia, la necesidad de sedantes y analgésicos puede superar con mucho lo esperado. [[K8 C2 s. 1210]] En el dolor posoperatorio continuo que parece no responder a los opioides, un <strong>bolo de ketamina IV de aproximadamente 0,25 mg/kg</strong> ha resultado útil en algunos casos. [[K8 C2 s. 1210]]</li>
</ul>
<h3>Ansiedad, abstinencia y prurito</h3>
<p>El control insuficiente del dolor y la ansiedad puede alterar la circulación, la adaptación al ventilador, la cicatrización y el estado mental. [[K8 C2 s. 1210]] El miedo puede dificultar el cuidado agudo y la rehabilitación, prolongar el ingreso y aumentar la morbilidad y la mortalidad. [[K8 C2 s. 1210]] En la quemadura grave con tratamiento insuficiente se han descrito tasas de trastorno de estrés postraumático de hasta el 30%. [[K8 C2 s. 1210]]</p>
<ul>
<li>Haga mediciones coherentes y adecuadas a la edad. [[K8 C2 s. 1210]] Individualice los opioides y otros analgésicos según la variabilidad farmacocinética y farmacodinámica. [[K8 C2 s. 1210]] En un protocolo estándar, explique la elección del fármaco, la dosis y los escalones de aumento, use una lista limitada de fármacos conocidos por el equipo y revise el protocolo con frecuencia. [[K8 C2 s. 1210]]</li>
<li>En el cuidado agudo y la rehabilitación, la terapia cognitivo-conductual, la distracción, la relajación, la realidad virtual y la hipnosis pueden aportar beneficio adicional. [[K8 C2 s. 1210]]</li>
<li>El anestesiólogo puede mejorar el protocolo, coordinar las distintas disciplinas y formar al paciente y al equipo. [[K8 C2 s. 1210–1211]] Las visitas del especialista y la formación en el propio lugar de trabajo, que abordan la medición del dolor, su control, los fármacos y el manejo de los efectos adversos, pueden mejorar la analgesia. [[K8 C2 s. 1210–1211]]</li>
<li>La necesidad disminuye a medida que se cierra la herida. [[K8 C2 s. 1211]] Reduzca gradualmente los opioides y otros sedantes para mantener la analgesia y el control de la ansiedad y prevenir la abstinencia. [[K8 C2 s. 1211]] También puede ser posible una extubación segura mientras continúa la perfusión de opioides. [[K8 C2 s. 1211]]</li>
</ul>
<p>El dolor puede acompañarse de prurito, que durante la cicatrización pasa a ser un problema frecuente. [[K8 C2 s. 1210–1211]] Puede alterar el sueño y las actividades diarias. [[K8 C2 s. 1210–1211]] Los opioides, el calor, el movimiento y el estrés pueden desencadenarlo o agravarlo. [[K8 C2 s. 1210–1211]] Con frecuencia disminuye de forma progresiva, pero puede persistir incluso tras la cicatrización completa. [[K8 C2 s. 1210–1211]]</p>
<p>Pueden usarse loción hidratante, ropa holgada y antihistamínicos sistémicos. [[K8 C2 s. 1211]] La gabapentina y la pregabalina también pueden aliviar. [[K8 C2 s. 1211]]</p>
<p>A pesar de los avances en reanimación, cierre de heridas, tratamiento de la infección y de la lesión por inhalación, la quemadura grande afecta a casi todos los órganos y conlleva un riesgo grave de muerte. [[K8 C2 s. 1211]] Como la disminución de la frecuencia de casos en los países desarrollados limita la experiencia clínica, la formación mantiene su importancia, desde la primera intervención sobre la vía aérea hasta los cuidados intensivos y el manejo del dolor. [[K8 C2 s. 1211]]</p>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-p1">
<h2>Part I · Verdadero o falso</h2>
<p>Valore cada afirmación de forma independiente y después compruebe la justificación.</p>
<div data-viz="mtf" data-q="rs06b-1"></div>
<div data-viz="mtf" data-q="rs06b-2"></div>
<div data-viz="mtf" data-q="rs06b-3"></div>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-p2">
<h2>Part II · SOE 4 · Reanimación y urgencias</h2>
<div class="note plain"><strong>Apertura del caso</strong><p>En un niño con quemaduras en la cara y el cuello se desarrolla un edema grave de la vía aérea. [[K8 C2 s. 1203]] ¿Cómo aseguraría la vía aérea y cómo planificaría el traspaso posoperatorio del paciente?</p></div>
<h3>Esquema de respuesta</h3>
<ol>
<li>Valoro la presencia de estridor y tiraje, el nivel de conciencia y los signos de shock. [[K8 C2 s. 1199]] Compruebo la apertura bucal, el movimiento de la mandíbula y el sellado de la mascarilla. [[K8 C2 s. 1202]]</li>
<li>Si la ventilación es dudosa, considero el abordaje con fibroscopio conservando la respiración espontánea. [[K8 C2 s. 1202]] Explico la opción de la ketamina en el niño y la preparación de una traqueotomía difícil con un cirujano experimentado. [[K8 C2 s. 1203]]</li>
<li>En el niño del libro se realizó una traqueotomía precoz por la intensa tumefacción. [[K8 C2 s. 1203]] De este caso no puedo extraer un momento fijo válido para todos. [[K8 C2 s. 1203]]</li>
<li>Vigilo todos los líquidos administrados, la posición de los catéteres y la pérdida de calor. [[K8 C2 s. 1199]] Aviso a la unidad y preparo antes del traslado el soporte respiratorio, el calentamiento, la analgesia y el personal. [[K8 C2 s. 1210]]</li>
</ol>
<p class="note plain"><strong>Dibuje/Explique</strong> En el estudio en adultos, dibuje la curva de 0,9 mg/kg de rocuronio para los grupos sin y con quemadura, y después añada la curva de 1,5 mg/kg en la quemadura. [[K8 C2 s. 1208]]</p>
<h3>Posibles preguntas adicionales</h3>
<ul><li>¿De qué riesgo asociado a la succinilcolina aporta indicios indirectos la observación del día 463?</li><li>¿Por qué se vuelve a valorar la sedación en el niño al terminar la cura?</li><li>¿Cómo puede afectar el prurito al injerto mientras disminuye el dolor en la zona donante?</li></ul>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-ozet">
<h2>Resumen</h2>
<ul>
<li>El edema y la contractura pueden crear el mismo problema en distintos momentos; revalore el movimiento de la mandíbula y del cuello. [[K8 C2 s. 1202]]</li>
<li>Piense conjuntamente en el flujo de los órganos, la unión a proteínas y la respuesta del tejido diana. [[K8 C2 s. 1204]]</li>
<li>Destacan la hiperpotasemia con la succinilcolina y el bloqueo retardado con los no despolarizantes; para la intubación de secuencia rápida se han propuesto 1,2–1,5 mg/kg de rocuronio. [[K8 C2 s. 1207]]</li>
<li>En el traspaso del paciente, indique la hemorragia oculta bajo el apósito y la absorción tardía de líquidos. [[K8 C2 s. 1210]]</li>
<li>Al reducir gradualmente los fármacos durante la cicatrización, pregunte cómo afecta el prurito al sueño y a la piel nueva. [[K8 C2 s. 1211]]</li>
</ul>
<div data-viz="tamam" data-modul="resus" data-bolum="06b"></div>
<nav class="ders-gec" aria-label="Entre lecciones">
<a href="#/dersler/resus/06a">← Fisiopatología de las quemaduras, inhalación/broncoscopia, Lund–Browder/objetivos de líquidos y quemaduras especiales (eléctricas, ácido fluorhídrico, SSJ/NET)</a>
<a href="#/dersler/resus">Índice →</a>
</nav>
</section>`
};
