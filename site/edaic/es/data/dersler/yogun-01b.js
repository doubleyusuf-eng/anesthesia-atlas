VERI.sorular = VERI.sorular || {};
VERI.sorular['yb01b-1'] = {
  no: 1, kok: 'Mecanismo y diagnóstico en la hipernatremia', kagit: 'Paper B · Cuidados intensivos', kaynak: '[[K7 s. 2147–2151]]',
  onermeler: [
    {t:'La hiperosmolalidad siempre se acompaña de hipernatremia.', d:false, n:'En la hiperglucemia marcada, el agua sale al espacio extracelular y el sodio plasmático puede descender. [[K7 s. 2147]]'},
    {t:'La hipernatremia puede coexistir con un sodio corporal total disminuido.', d:true, n:'Cuando se pierden agua y sodio a la vez, el sodio plasmático aumenta si la pérdida de agua es proporcionalmente mayor. [[K7 s. 2149]]'},
    {t:'En la diabetes insípida central, la osmolalidad urinaria aumenta al administrar ADH exógena.', d:true, n:'Que el riñón pueda concentrar la orina al reponer la hormona deficitaria confirma el tipo central. [[K7 s. 2150]]'},
    {t:'En la diabetes insípida nefrogénica, el defecto básico es la disminución de la secreción de ADH.', d:false, n:'La secreción de ADH es normal, pero la respuesta de los túbulos a la hormona es insuficiente. [[K7 s. 2150]]'},
    {t:'En la hipernatremia aguda, el agua que entra en la célula provoca la rotura de las venas cerebrales.', d:false, n:'Si el agua sale de las células cerebrales y el cerebro se encoge con rapidez, las venas cerebrales pueden romperse. [[K7 s. 2151]]'}
  ]
};
VERI.sorular['yb01b-2'] = {
  no: 2, kok: 'Diagnóstico diferencial de la hiponatremia', kagit: 'Paper B · Cuidados intensivos', kaynak: '[[K7 s. 2154–2158]]',
  onermeler: [
    {t:'Tras el manitol, la osmolalidad puede estar elevada con el sodio plasmático bajo.', d:true, n:'El manitol es una de las causas en las que la hiponatremia puede coexistir con una osmolalidad plasmática alta. [[K7 s. 2154]]'},
    {t:'En la hiponatremia por vómitos, el sodio urinario es siempre inferior a 10 mEq/L.', d:false, n:'Como el sodio se elimina junto con el bicarbonato, el sodio urinario puede superar los 20 mEq/L. [[K7 s. 2155]]'},
    {t:'En el SIADH, la concentración de ADH medida puede no estar elevada.', d:true, n:'Lo importante es que la secreción de ADH no se suprime lo suficiente para la hipoosmolalidad existente. [[K7 s. 2156]]'},
    {t:'En la pérdida cerebral de sal, la hipovolemia es un hallazgo diferencial.', d:true, n:'En ambos síndromes el sodio urinario puede estar elevado, pero en la pérdida cerebral de sal el volumen disminuye. [[K7 s. 2158]]'},
    {t:'En la insuficiencia cardiaca, la hiponatremia indica que el sodio corporal total está disminuido.', d:false, n:'En el paciente con edemas, el sodio total aumenta, pero el agua total puede aumentar proporcionalmente más. [[K7 s. 2156]]'}
  ]
};
VERI.sorular['yb01b-3'] = {
  no: 3, kok: 'Corrección y riesgo perioperatorio', kagit: 'Paper B · Cuidados intensivos', kaynak: '[[K7 s. 2151–2161]]',
  onermeler: [
    {t:'En la hipernatremia hipovolémica, el déficit de agua se cubre primero con líquido hipotónico.', d:false, n:'El volumen plasmático se corrige primero con líquido isotónico. [[K7 s. 2151]]'},
    {t:'Una corrección demasiado rápida de la hipernatremia puede provocar edema cerebral.', d:true, n:'Un descenso rápido también puede producir convulsiones y daño neurológico permanente. [[K7 s. 2152]]'},
    {t:'La desmielinización por corrección rápida de la hiponatremia también puede aparecer fuera de la protuberancia.', d:true, n:'En la desmielinización osmótica pueden afectarse estructuras pontinas y extrapontinas. [[K7 s. 2160]]'},
    {t:'El NaCl al tres por ciento puede provocar hipotensión transitoria.', d:true, n:'Entre los problemas circulatorios descritos con la solución salina hipertónica están la hipotensión transitoria y el edema pulmonar. [[K7 s. 2161]]'},
    {t:'Incluso una hipernatremia leve se asocia con mayor mortalidad perioperatoria.', d:true, n:'Una elevación leve también se asocia con mayor morbilidad y mortalidad y una estancia hospitalaria más prolongada. [[K7 s. 2153]]'}
  ]
};

// Her dalın metni şema yüklenmeden de okunabilir.
const YB01B_DALLAR = {
  hiper: [
    {ad:'Hipovolemia', yol:['Pérdida de agua y Na⁺','Se pierde más agua','Investigue el origen con el Na⁺ urinario'], metin:'Faltan tanto sodio como agua, pero la pérdida relativa de agua es mayor y el paciente suele presentar signos de hipovolemia. [[K7 s. 2149]] En la pérdida hipotónica de origen renal, el Na⁺ urinario suele ser >20 mEq/L; en la de origen extrarrenal, &lt;10 mEq/L. [[K7 s. 2149]]'},
    {ad:'Euvolemia', yol:['Pérdida de agua casi pura','Na⁺ total generalmente normal','¿Puede concentrar la orina?'], metin:'Puede perderse agua casi pura por la piel, las vías respiratorias o el riñón. [[K7 s. 2149]] Si la pérdida no es muy grande, quizá no haya hipovolemia evidente. [[K7 s. 2149]] En un paciente consciente con sodio total normal, la causa más frecuente de hipernatremia es la diabetes insípida. [[K7 s. 2149]]'},
    {ad:'Hipervolemia', yol:['Carga de sodio','Aumento del Na⁺ total','Revise los líquidos administrados'], metin:'La causa más frecuente es la administración de grandes cantidades de solución hipertónica de sodio. [[K7 s. 2150]] Pregunte en especial por la carga de NaCl al 3% y de bicarbonato sódico al 7,5%. [[K7 s. 2150]] En el hiperaldosteronismo primario y en el síndrome de Cushing, los signos de retención de sodio pueden acompañarse de un aumento del sodio sérico. [[K7 s. 2150]]'}
  ],
  di: [
    {ad:'Central', yol:['Poca secreción de ADH','Se administra ADH exógena','Aumenta la osmolalidad urinaria'], metin:'Las lesiones del hipotálamo y del entorno del tallo hipofisario pueden alterar la secreción de ADH. [[K7 s. 2149]] Si la orina se concentra tras administrar la hormona exógena, el riñón responde a la ADH y se confirma la diabetes insípida central. [[K7 s. 2150]]'},
    {ad:'Nefrogénica', yol:['Secreción de ADH normal','Se administra ADH exógena','No se forma orina hipertónica'], metin:'En el tipo nefrogénico, la ADH circula, pero los túbulos renales no responden normalmente a la hormona. [[K7 s. 2150]] Que el riñón no pueda formar orina hipertónica tras la ADH exógena confirma el diagnóstico. [[K7 s. 2150]]'}
  ],
  su: [
    {ad:'Pérdida de agua y sal', yol:['Vol. plasmático bajo','Primero líquido isotónico','Después líquido hipotónico'], metin:'Si la hipernatremia se acompaña de pérdida de sodio total, normalice primero el volumen plasmático circulante con líquido isotónico. [[K7 s. 2151]] Después cubra el déficit de agua restante con líquido hipotónico. [[K7 s. 2151–2152]]'},
    {ad:'Solo pérdida de agua', yol:['Na⁺ total normal','Déficit de agua libre','Agua enteral si es posible'], metin:'Siempre que se pueda, administre el agua libre por vía enteral. [[K7 s. 2151]] Si no es posible, puede elegirse una solución intravenosa hipotónica, como dextrosa al 5% en agua. [[K7 s. 2151]]'},
    {ad:'Exceso de sodio', yol:['Na⁺ total aumentado','Diurético del asa','Dextrosa al 5% i.v.'], metin:'En el paciente con sodio total aumentado, el libro recomienda dextrosa al 5% en agua por vía intravenosa junto con un diurético del asa. [[K7 s. 2151]] En el tratamiento, valore a la vez la alteración del volumen extracelular y el déficit de agua. [[K7 s. 2151–2152]]'}
  ],
  osmol: [
    {ad:'Normal', yol:['Na⁺ plasmático bajo','Osmolalidad normal','Lípidos, proteínas o glicina'], metin:'La hiperlipidemia y la hiperproteinemia marcadas, con osmolalidad plasmática normal, pueden dar una apariencia de hiponatremia asintomática. [[K7 s. 2153]] En cambio, la absorción marcada de glicina en la cirugía transuretral puede cursar con síntomas dentro del mismo grupo de osmolalidad. [[K7 s. 2153–2154]]'},
    {ad:'Alta', yol:['Na⁺ plasmático bajo','Osmolalidad alta','Hiperglucemia o manitol'], metin:'La hiperglucemia o la administración de manitol son situaciones en las que el sodio plasmático se mide bajo y la osmolalidad puede estar alta. [[K7 s. 2154]] El paso de agua al espacio extracelular puede reducir la concentración de sodio en ese compartimento. [[K7 s. 2147]]'},
    {ad:'Baja', yol:['Na⁺ plasmático bajo','Osmolalidad baja','Evalúe la dilución de la orina'], metin:'El agua es excesiva en relación con el sodio del organismo. [[K7 s. 2154]] El agua corporal total puede estar aumentada en términos absolutos, o bien pueden haberse perdido agua y sal con una pérdida de sodio mayor. [[K7 s. 2154]] Clasifique la hiponatremia hipotónica según el sodio corporal total. [[K7 s. 2154]]'}
  ],
  hacim: [
    {ad:'Disminuido', yol:['Pérdida de agua y sal','Disminuye el volumen circulante','Estímulo no osmótico de ADH'], metin:'Cuando el déficit de volumen intravascular se acerca al 5–10%, la pérdida de volumen estimula la liberación de ADH. [[K7 s. 2155]] A medida que avanza la pérdida, este estímulo supera el efecto supresor de la baja osmolalidad y el organismo protege el volumen circulante a costa de la osmolalidad plasmática. [[K7 s. 2155]]'},
    {ad:'Normal', yol:['Sin edema ni pérdida evidentes','Causas endocrinas y fármacos','SIADH si se descartan otras causas'], metin:'Si no hay edema ni hipovolemia, considere polidipsia primaria, déficit de glucocorticoides, hipotiroidismo, fármacos y secreción inadecuada de ADH. [[K7 s. 2155–2156]] En la hipofunción suprarrenal, la liberación de ADH junto con el factor liberador de corticotropina puede contribuir a la hiponatremia. [[K7 s. 2156]]'},
    {ad:'Aumentado', yol:['Edema y Na⁺ total aumentado','El agua total aumenta aún más','Se altera la excreción de agua libre'], metin:'En la insuficiencia cardiaca congestiva, la cirrosis, la insuficiencia renal y el síndrome nefrótico se acumulan agua y sodio. [[K7 s. 2156]] Si la acumulación de agua es proporcionalmente mayor, aparece hiponatremia, cuyo grado suele ir paralelo a la gravedad de la enfermedad de base. [[K7 s. 2156]]'}
  ],
  noral: [
    {ad:'SIADH', yol:['Osmolalidad sérica baja','Generalmente euvolémico','Restrinja el agua libre'], metin:'En el síndrome de antidiuresis inapropiada (SIAD, SIADH), el paciente suele estar euvolémico o con un volumen ligeramente aumentado. [[K7 s. 2156–2158]] Sigue produciendo orina concentrada con el plasma hipotónico y se beneficia de la restricción de agua libre. [[K7 s. 2156–2158]]'},
    {ad:'Pérdida cerebral de sal', yol:['Osmolalidad sérica baja','Poliuria e hipovolemia','Reponga sodio y volumen'], metin:'En la pérdida cerebral de sal, el riñón elimina una cantidad excesiva de sodio y la poliuria se acompaña de hipovolemia. [[K7 s. 2158]] El tratamiento consiste en reponer tanto el volumen como el sodio con solución salina normal o hipertónica. [[K7 s. 2158]]'}
  ],
  tedavi: [
    {ad:'Déficit de volumen', yol:['Pérdida renal o extrarrenal','Solución salina isotónica','Diuresis acuosa espontánea'], metin:'En el paciente con sodio total disminuido, la primera opción suele ser la solución salina isotónica, y el algoritmo indica corregir a la vez el déficit de líquido isotónico y el de sodio. [[K7 s. 2158–2159]] Cuando se corrige el déficit de volumen extracelular, comienza la diuresis acuosa espontánea y el sodio plasmático se normaliza. [[K7 s. 2159]]'},
    {ad:'Volumen normal', yol:['Determine la causa','Restricción hídrica en el SIADH','Reposición si falta una hormona'], metin:'En el paciente con sodio total normal, el planteamiento básico es restringir el agua. [[K7 s. 2159]] Si hay hipofunción suprarrenal o tiroidea, pueden reponerse cortisol u hormona tiroidea. [[K7 s. 2159]] En esta rama del algoritmo, el Na⁺ urinario es >20 mEq/L. [[K7 s. 2159]]'},
    {ad:'Exceso de volumen', yol:['Enfermedad con edemas','Restrinja el agua','Trate la enfermedad de base'], metin:'En el paciente con sodio total aumentado también se restringe el agua. [[K7 s. 2159]] En el algoritmo del libro, la rama de insuficiencia cardiaca, cirrosis y síndrome nefrótico incluye además un diurético del asa, mientras que en la de insuficiencia renal se indica la restricción hídrica. [[K7 s. 2159]] El Na⁺ urinario es &lt;20 mEq/L en el primer grupo y >20 mEq/L en la insuficiencia renal. [[K7 s. 2159]]'}
  ],
  beyin: [
    {ad:'Elevación aguda', yol:['Aumenta la osmolalidad extracelular','El agua sale de la célula cerebral','Volumen cerebral ↓'], metin:'Al interpretar los síntomas de la hipernatremia aguda, tenga en cuenta la velocidad del cambio además del valor de Na⁺. [[K7 s. 2151]] Si el agua sale del cerebro con rapidez, existe riesgo de hemorragia por la reducción de volumen. [[K7 s. 2151]]'},
    {ad:'Adaptación', yol:['La hipernatremia persiste','Solutos intracelulares ↑','Se recupera el agua celular'], metin:'Al cabo de veinticuatro a cuarenta y ocho horas, la concentración de solutos y la osmolalidad intracelular de las células cerebrales empiezan a aumentar. [[K7 s. 2151]] Gracias a esta adaptación, el contenido de agua intracelular vuelve poco a poco a la normalidad aunque la hipernatremia persista. [[K7 s. 2151]]'},
    {ad:'Corrección rápida', yol:['Caída rápida del Na⁺ plasm.','Riesgo de edema cerebral','Convulsiones y daño neurológico'], metin:'Durante el tratamiento, una corrección demasiado rápida del déficit de agua o de la elevación del Na⁺ plasmático también puede dañar el cerebro. [[K7 s. 2151–2152]] Por ello, la evolución de la reposición se vigila con mediciones seriadas. [[K7 s. 2152]]'}
  ],
  idrar: [
    {ad:'Tiazida', yol:['Pérdida renal de sodio','Hipovolemia','Na⁺ urinario >20 mEq/L'], metin:'En un paciente hiponatrémico con hipovolemia que toma tiazidas, un sodio urinario elevado es compatible con una pérdida de origen renal. [[K7 s. 2155]] Un Na⁺ plasmático bajo no explica por sí solo por qué vía se produce la pérdida. [[K7 s. 2154–2155]]'},
    {ad:'Diarrea', yol:['Pérdida intestinal','Hipovolemia','Na⁺ urinario &lt;10 mEq/L'], metin:'En la diarrea se pierden sodio y agua por el aparato digestivo. [[K7 s. 2155]] En el paciente hipovolémico, un Na⁺ urinario bajo apoya este patrón de pérdida extrarrenal. [[K7 s. 2155]]'},
    {ad:'Vómitos', yol:['Excreción de Na⁺ con bicarbonato','El Na⁺ urinario puede estar alto','Cl⁻ urinario generalmente &lt;10 mEq/L'], metin:'Interpretar solo el Na⁺ urinario de un paciente con vómitos puede dar la impresión de que el origen es renal. [[K7 s. 2155]] En este caso, un cloruro urinario bajo es compatible con una pérdida gastrointestinal. [[K7 s. 2155]]'}
  ],
  hiz: [
    {ad:'Leve', yol:['Síntomas leves','Vel. máx. recomendada','0,5 mEq/L/h'], metin:'El libro recoge que, si los síntomas son leves, se recomienda mantener el aumento del sodio plasmático en 0,5 mEq/L/h o menos. [[K7 s. 2160]]'},
    {ad:'Moderada', yol:['Síntomas moderados','Vel. máx. recomendada','1 mEq/L/h'], metin:'Para los síntomas moderados, la recomendación recogida en el libro es un aumento de 1 mEq/L/h como máximo. [[K7 s. 2160]]'},
    {ad:'Grave', yol:['Síntomas graves','Vel. máx. recomendada','1,5 mEq/L/h'], metin:'El libro indica que, si los síntomas son graves, se recomienda una velocidad de 1,5 mEq/L/h o menor. [[K7 s. 2160]] Una corrección demasiado rápida se asocia con secuelas neurológicas transitorias o permanentes. [[K7 s. 2160]]'}
  ]
};
const yb01bSekil = (id, baslik, okuma = '') => `<figure class="viz yb01b-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="yb01b_${id}">${(['hiper','di','osmol'].includes(id) ? [] : YB01B_DALLAR[id] || []).map(d => '<p><b>'+d.ad+'</b> · '+d.yol.join(' → ')+' '+[...new Set(d.metin.match(/\[\[K7 s\. [^\]]+\]\]/g))].join(' ')+'</p><p>'+d.metin+'</p>').join('') || okuma}</div><figcaption class="viz-cap" aria-live="polite"></figcaption></figure>`;
const YB01B_NAV = [
  ['hiper','Hipernatremia'], ['di','Diabetes insípida'], ['su','Déficit de agua'], ['osmol','Sodio bajo'],
  ['hacim','Volumen y orina'], ['noral','SIADH y pérdida de sal'], ['tedavi','Tratamiento según la causa'],
  ['hiz','Velocidad de corrección'], ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']
];
SAYFALAR['dersler/yogun/01b'] = {
  grup:'dersler', eyebrow:'Cuidados intensivos · Capítulo 1 · Lección 01b',
  baslik:'Hiperosmolalidad/hipernatremia e hipoosmolalidad/hiponatremia',
  lede:'El sodio plasmático refleja mejor el equilibrio del agua, mientras que el volumen del líquido extracelular refleja mejor el contenido total de sodio. [[K7 s. 2161]] ¿Por qué se eligen líquidos distintos para dos pacientes con la misma natremia?',
  html:`
<nav class="wrap ders-nav" aria-label="En esta lección">${YB01B_NAV.map(([id,ad]) => '<button type="button" data-scroll="yb01b-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="yb01b-hiper">
<h2>Hipernatremia: ¿falta agua o sobra sodio?</h2>
<p class="intro">Existe hipernatremia cuando el Na⁺ plasmático es >145 mEq/L y casi siempre la pérdida de agua supera a la de sodio, o bien se ha retenido una gran cantidad de sodio. [[K7 s. 2147]]</p>
<table class="tbl"><caption>Signos según la volemia en la hipernatremia</caption><tbody>${YB01B_DALLAR.hiper.map(d => '<tr><th scope="row">'+d.ad+'</th><td><i>'+d.yol.join(' → ')+'</i><br>'+d.metin+'</td></tr>').join('')}</tbody></table>
${yb01bSekil('hiper','Depósitos tisulares de sodio')}
<p>La hiperosmolalidad es el aumento de la cantidad total de solutos respecto al agua corporal total y suele coincidir con la hipernatremia. [[K7 s. 2147]] La hiperglucemia marcada o la acumulación en el plasma de otras sustancias osmóticamente activas puede sacar agua de la célula y reducir la concentración de Na⁺. [[K7 s. 2147]] Por cada 100 mg/dL de aumento de la glucosa, el Na⁺ disminuye unos 1,6 mEq/L. [[K7 s. 2147]]</p>
<details class="card"><summary>¿Cómo puede bajar el sodio mientras sube la glucosa?</summary><p>Primero determine la dirección del agua. Cuando aumenta la glucosa plasmática, el agua pasa del interior de la célula al líquido extracelular. [[K7 s. 2147]] Aunque la carga de solutos del plasma esté aumentada, el agua que llega diluye el sodio de ese compartimento. [[K7 s. 2147]] Por tanto, estas dos mediciones no tienen por qué cambiar en el mismo sentido. [[K7 s. 2147]]</p></details>
<p>El Na⁺ plasmático depende de la relación entre la cantidad de sodio y potasio y el agua corporal total. [[K7 s. 2148]] Esta relación depende de los balances netos de agua, sodio y potasio, y también del intercambio entre el sodio libre y los depósitos tisulares. [[K7 s. 2148–2149]] El sodio unido a proteoglucanos polianiónicos de la piel, el hueso y el cartílago constituye un depósito. [[K7 s. 2147–2149]]</p>
<p>Aunque la capacidad de concentrar la orina esté reducida, quien puede sentir sed y beber suele estar protegido de la hipernatremia. [[K7 s. 2147]] Los pacientes demasiado débiles para beber, las personas de edad muy avanzada, los niños muy pequeños y las personas con alteración de la conciencia están especialmente en riesgo. [[K7 s. 2147]]</p>
<h3>Según el volumen, ¿qué buscar en la anamnesis?</h3>
<ul>
<li><b>Si el volumen está disminuido</b>, busque pérdidas por quemaduras, sudoración, lesiones por calor, vómitos, diarrea y fístulas. [[K7 s. 2147]] También pueden causar estas pérdidas los diuréticos, la diuresis posterior a la resolución de una obstrucción y la diuresis osmótica. [[K7 s. 2147]] La diuresis osmótica puede darse, por ejemplo, en el coma hiperosmolar no cetósico o con la nutrición enteral. [[K7 s. 2147]]</li>
<li><b>Si el volumen está conservado</b>, pregunte por diabetes insípida central o nefrogénica, disminución de la sed, fiebre, hiperventilación y ventilación mecánica. [[K7 s. 2148]] También entran en el diagnóstico diferencial el uso de anfotericina, aminoglucósidos, litio y fenitoína, la drepanocitosis y los tumores supraselares o infraselares. [[K7 s. 2148]]</li>
<li><b>Si el volumen está aumentado</b>, además del síndrome de Cushing y el hiperaldosteronismo, pregunte por hemodiálisis, ingesta de pastillas de sal o agua salada, infusión o enema de solución salina, bicarbonato intravenoso y nutrición enteral. [[K7 s. 2148]]</li>
</ul>
<p>Tras el ejercicio, una convulsión o una rabdomiólisis, el paso de agua al interior de la célula puede causar hipernatremia transitoria. [[K7 s. 2149]] Otra situación infrecuente es la hipernatremia esencial, en la que, en una enfermedad del sistema nervioso central, los osmorreceptores parecen ajustados a una osmolalidad inicial más alta. [[K7 s. 2149]]</p></section>

<section class="wrap blk ders-sec" id="yb01b-di"><h2>Interprete la respuesta a la ADH en la poliuria</h2>
<p class="intro">En la diabetes insípida (DI), la capacidad del riñón para concentrar la orina está claramente alterada. [[K7 s. 2149]]</p>
<table class="tbl"><caption>Al administrar ADH exógena</caption><tbody>${YB01B_DALLAR.di.map(d => '<tr><th scope="row">'+d.ad+'</th><td><i>'+d.yol.join(' → ')+'</i><br>'+d.metin+'</td></tr>').join('')}</tbody></table>
${yb01bSekil('di','Sitio de la respuesta a la ADH · conducto colector')}
<p>La polidipsia, la poliuria que con frecuencia supera los 6 L/día y la ausencia de hiperglucemia sugieren DI. [[K7 s. 2149]] En el periodo perioperatorio, la poliuria marcada sin glucosuria se acompaña de una osmolalidad urinaria inferior a la plasmática. [[K7 s. 2149–2150]] El paciente inconsciente no puede compensar la pérdida bebiendo y puede caer rápidamente en hipovolemia. [[K7 s. 2150]] Para el mecanismo básico, consulte la lección <a href="#/dersler/fizyoloji/69">Regulación renal del equilibrio hidroelectrolítico</a>.</p>
<div class="cols"><div class="card"><h3>DI central</h3>
<p>En la muerte encefálica la DI es frecuente, y tras una neurocirugía o un traumatismo craneoencefálico es habitual una DI transitoria. [[K7 s. 2149]]</p>
<ul><li>Para la DI central aguda, el libro prefiere la vasopresina acuosa y describe 5–10 unidades por vía subcutánea o intramuscular cada 4–6 horas. [[K7 s. 2150]]</li>
<li>La vasopresina en aceite, administrada a razón de 0,3 mL por vía intramuscular al día, tiene un efecto más prolongado, pero con mayor probabilidad de intoxicación hídrica. [[K7 s. 2150]]</li>
<li>La desmopresina (DDAVP), un análogo sintético de la ADH, actúa durante 12–24 horas. [[K7 s. 2150]] En uso ambulatorio o perioperatorio puede darse por vía intranasal, 10–40 microgramos al día en una sola dosis o divididos en dos. [[K7 s. 2150]]</li></ul></div>
<div class="card"><h3>DI nefrogénica</h3>
<p>Puede ser congénita, pero es más frecuente que sea secundaria a enfermedad renal crónica, hipopotasemia, hipercalcemia, drepanocitosis o hiperproteinemia. [[K7 s. 2150]] Entre las causas farmacológicas están la anfotericina B, el litio, la demeclociclina, la ifosfamida y el manitol. [[K7 s. 2150]]</p>
<p>Trate la enfermedad de base y asegure un aporte de líquidos suficiente. [[K7 s. 2150]] Reducir el volumen con una tiazida disminuye el agua que llega al túbulo colector y, paradójicamente, puede reducir la diuresis. [[K7 s. 2150]] La restricción de sodio y de proteínas también puede disminuir el volumen urinario. [[K7 s. 2150]]</p></div></div></section>

<section class="wrap blk ders-sec" id="yb01b-su"><h2>En la hipernatremia, corrija el volumen y calcule el déficit de agua</h2>
<p class="intro">El objetivo del tratamiento es corregir la causa subyacente y normalizar la osmolalidad plasmática. [[K7 s. 2151]]</p>
${yb01bSekil('su','¿Qué líquido y en qué orden?')}
${yb01bSekil('su_res','Elección del líquido a pie de cama','Opciones de agua enteral y de líquido intravenoso en la hipernatremia. [[K7 s. 2151–2153]]')}
${yb01bSekil('beyin','Dirección del agua y tiempo · de la elevación aguda a la corrección')}
<ul><li><b>Elevación aguda.</b> Los hallazgos dependen menos del valor absoluto de Na⁺ que de la rapidez con que el agua abandona las células cerebrales. [[K7 s. 2151]] La inquietud, la letargia y la hiperreflexia pueden evolucionar a convulsiones, coma y muerte. [[K7 s. 2151]] Si el cerebro se encoge con rapidez, las venas cerebrales pueden romperse y producirse una hemorragia intracerebral focal o subaracnoidea. [[K7 s. 2151]] En la hipernatremia aguda con Na⁺ >158 mEq/L son frecuentes las convulsiones y el daño neurológico grave, sobre todo en niños. [[K7 s. 2151]]</li>
<li><b>Adaptación crónica.</b> En el interior de la célula, el inositol y los aminoácidos empiezan a aumentar a las 24–48 horas. [[K7 s. 2151]] Al aumentar la osmolalidad intracelular, el agua intracelular del cerebro se aproxima poco a poco a lo normal y la hipernatremia crónica suele tolerarse mejor. [[K7 s. 2151]]</li>
<li><b>Corrección.</b> El déficit de agua suele cubrirse en 48 horas y se vigila con mediciones seriadas de Na⁺ y osmolalidad. [[K7 s. 2151–2152]] El descenso del Na⁺ plasmático no debe superar en general los 0,5 mEq/L/h. [[K7 s. 2152]] Una corrección rápida o excesiva puede producir edema cerebral, convulsiones, daño neurológico permanente y muerte. [[K7 s. 2151–2152]]</li></ul>
<div class="card"><h3>Caso de cálculo · varón de 70 kg</h3><p>Se mide un Na⁺ plasmático de 160 mEq/L. [[K7 s. 2152]] Para hallar el déficit de agua, ¿qué cantidad considera constante?</p>
${yb01bSekil('acik','Déficit de agua según el Na⁺ medido','Suponiendo solo pérdida de agua: agua total normal × Na⁺ normal = agua total actual × Na⁺ medido. [[K7 s. 2152]]')}
<p>En el ejemplo del libro, la pérdida es solo de agua y el número total de osmoles no cambia. [[K7 s. 2152]] El agua corporal total normal se toma como el 60% del peso y resulta 70 × 0,6 = 42 L. [[K7 s. 2152]] Si se acepta un Na⁺ normal de 140 mEq/L, el agua actual es de unos 36,7 L y la diferencia, de unos 5,3 L. [[K7 s. 2152]]</p>
<details class="card"><summary>¿A qué volumen corresponden los 36,7 L calculados?</summary><p>La incógnita de la ecuación es el agua que queda en el organismo cuando se ha desarrollado la hipernatremia. [[K7 s. 2152]] Para hallar la cantidad que debe administrarse, reste ese volumen del agua total normal. [[K7 s. 2152]] Las barras muestran el resultado de la ecuación, mientras que el ejemplo del libro toma el volumen restante como 36,7 L y da una diferencia de 5,3 L. [[K7 s. 2152]]</p></details>
<p>Este déficit puede cubrirse con pequeñas porciones de agua enteral repartidas en 48 horas o con 5300 mL de dextrosa al 5% en agua por vía intravenosa a unos 110 mL/h. [[K7 s. 2153]] El cálculo no incluye el déficit isotónico concomitante, y si existe debe cubrirse aparte con líquido isotónico. [[K7 s. 2153]]</p></div>
<h3>¿Qué factores modifican la decisión anestésica?</h3>
<p>En estudios con animales, la hipernatremia aumentó la concentración alveolar mínima (CAM) de los anestésicos inhalatorios, pero en la clínica es más importante el déficit de líquidos asociado. [[K7 s. 2153]] La hipovolemia agrava la vasodilatación y la depresión cardiaca inducidas por la anestesia, lo que predispone a hipotensión e hipoperfusión tisular. [[K7 s. 2153]]</p>
<p>Como el volumen de distribución es menor, hay que reducir la dosis de la mayoría de los fármacos intravenosos, y el libro señala que un gasto cardiaco bajo aumenta la captación de los anestésicos inhalatorios. [[K7 s. 2153]] Incluso una hipernatremia leve se asocia con mayor morbilidad y mortalidad perioperatorias y con estancias prolongadas. [[K7 s. 2153]] Si el Na⁺ es >150 mEq/L, debe posponerse la anestesia electiva hasta determinar la causa y corregir el sodio total, el agua o ambos. [[K7 s. 2153]]</p></section>
<section class="wrap blk ders-sec" id="yb01b-osmol"><h2>Interprete la osmolalidad junto con un sodio bajo</h2>
<p class="intro">La hiponatremia es una concentración plasmática de Na⁺ inferior a 135 mEq/L. La hipoosmolalidad casi siempre se acompaña de hiponatremia. [[K7 s. 2153]]</p>
<table class="tbl"><caption>Osmolalidad plasmática con sodio bajo</caption><tbody>${YB01B_DALLAR.osmol.map(d => '<tr><th scope="row">'+d.ad+'</th><td><i>'+d.yol.join(' → ')+'</i><br>'+d.metin+'</td></tr>').join('')}</tbody></table>
${yb01bSekil('osmol','Desplazamiento de agua en la hiperglucemia y sodio medido')}
<p>El libro agrupa bajo el título de pseudohiponatremia las situaciones en que un sodio bajo no refleja hipoosmolalidad. [[K7 s. 2153–2154]] En el paciente hiponatrémico, la medición sistemática de la osmolalidad plasmática descarta con rapidez la pseudohiponatremia. [[K7 s. 2153]]</p>
<h3>¿Puede el riñón eliminar el exceso de agua?</h3>
<ul><li><b>Capacidad de dilución normal.</b> Cuando es necesario, el riñón puede diluir la orina hasta reducir su osmolalidad a 40 mOsm/kg y su densidad a 1,001, y eliminar más de 10 L de agua libre al día. [[K7 s. 2154]]</li>
<li><b>Orina más concentrada de lo esperado.</b> Si, pese a esta gran reserva, se ha desarrollado hiponatremia, lo habitual es que la capacidad del riñón para eliminar agua libre esté limitada. [[K7 s. 2154]] Una osmolalidad urinaria >100 mOsm/kg o una densidad >1,003 indica un defecto de dilución. [[K7 s. 2154]]</li>
<li><b>Dilución conservada.</b> En los raros casos de hiponatremia con osmolalidad urinaria &lt;100 mOsm/kg, se considera la polidipsia primaria o el reajuste del umbral de los osmorreceptores. [[K7 s. 2154]] Ambas situaciones pueden distinguirse por la respuesta a la restricción de agua. [[K7 s. 2154]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb01b-hacim"><h2>Volumen y electrolitos urinarios en la hiponatremia hipotónica</h2>
<p class="intro">El volumen extracelular es directamente proporcional al sodio corporal total: aumenta con un balance de sodio positivo y disminuye con uno negativo. [[K7 s. 2161]]</p>
${yb01bSekil('hacim','Seleccione el sodio total y observe por qué se retiene agua')}
${yb01bSekil('idrar','Origen de la pérdida de volumen · ¿cuándo engaña el sodio urinario?')}
<div class="cols"><div class="card"><h4>Pérdida renal</h4>
<p>El Na⁺ urinario suele ser >20 mEq/L y la causa más frecuente de pérdida renal son los diuréticos tiazídicos. [[K7 s. 2155]] Otras posibilidades son la deficiencia de mineralocorticoides, las nefropatías con pérdida de sal, la diuresis osmótica por glucosa o manitol y la acidosis tubular renal. [[K7 s. 2154]]</p></div>
<div class="card"><h4>Pérdida extrarrenal</h4>
<p>En las pérdidas gastrointestinales sobre todo, el Na⁺ urinario suele ser &lt;10 mEq/L. [[K7 s. 2155]] Además de los vómitos y la diarrea, pregunte por las pérdidas cutáneas por sudoración y quemaduras. [[K7 s. 2154–2155]]</p></div></div>
<p><b>Excepción en los vómitos.</b> La respuesta del riñón a la alcalosis metabólica es la bicarbonaturia, y para conservar la neutralidad eléctrica de la orina se elimina Na⁺ junto con el bicarbonato. [[K7 s. 2155]] Así, aunque la pérdida sea gastrointestinal, el Na⁺ urinario puede ser >20 mEq/L, mientras que el cloruro urinario suele permanecer &lt;10 mEq/L. [[K7 s. 2155]]</p>
<p><b>Mecanismo en el paciente con edemas.</b> A la liberación no osmótica de ADH se suma que llega menos líquido a los segmentos distales de la nefrona que diluyen la orina. [[K7 s. 2156]] A medida que avanza la enfermedad, al riñón le cuesta cada vez más eliminar agua libre. [[K7 s. 2156]]</p></section>

<section class="wrap blk ders-sec" id="yb01b-noral"><h2>Distinga el SIADH de la pérdida cerebral de sal</h2>
<p class="intro">En ambos, la osmolalidad sérica es baja y la osmolalidad y el sodio urinarios son altos, pero la valoración de la volemia orienta hacia dos tratamientos distintos. [[K7 s. 2158]]</p>
${yb01bSekil('noral','En la enfermedad intracraneal, ¿qué hallazgo cambia el tratamiento?')}
<p>Para diagnosticar el SIADH deben descartarse otras causas de hiponatremia y el paciente no debe presentar hipovolemia, edemas, enfermedad suprarrenal, renal o tiroidea. [[K7 s. 2156]] A menudo, la concentración medida de ADH no está elevada, pero su secreción no se suprime lo suficiente dada la hipoosmolalidad plasmática. [[K7 s. 2156]] La osmolalidad urinaria suele ser >100 mOsm/kg y el Na⁺ urinario >40 mEq/L. [[K7 s. 2156]]</p>
<h3>¿Qué causas buscar en el SIADH?</h3>
<ul><li><b>Enfermedades pulmonares.</b> La neumonía, la tuberculosis, el absceso y el asma pueden acompañar al cuadro. [[K7 s. 2156]]</li>
<li><b>Neoplasias y enfermedad del sistema nervioso central.</b> Se ha descrito su asociación con neoplasias de pulmón, del aparato digestivo y del aparato genitourinario. [[K7 s. 2156–2157]] En el sistema nervioso central, las hemorragias, los hematomas, las infecciones y los tumores también figuran entre las causas. [[K7 s. 2157]]</li>
<li><b>Estimulantes de la secreción de arginina vasopresina (AVP).</b> Pertenecen a este grupo la clorpropamida, el clofibrato, la carbamazepina, la vincristina, los inhibidores selectivos de la recaptación de serotonina, el MDMA, la ifosfamida, los antipsicóticos y los opioides. [[K7 s. 2157]]</li>
<li><b>Potenciadores del efecto de la AVP.</b> La clorpropamida, los antiinflamatorios no esteroideos y la ciclofosfamida pueden potenciar el efecto de la AVP. [[K7 s. 2157]]</li>
<li><b>Análogos de la AVP.</b> El libro incluye aquí la desmopresina, la oxitocina y la vasopresina. [[K7 s. 2157]]</li></ul>
<p>La pérdida cerebral de sal puede aparecer con tumores cerebrales, hemorragia subaracnoidea, hematoma subdural, meningitis o traumatismo craneoencefálico. [[K7 s. 2158]] Se han propuesto como mecanismos la secreción excesiva de péptidos natriuréticos y la alteración del estímulo simpático hacia el riñón. [[K7 s. 2158]]</p></section>

<section class="wrap blk ders-sec" id="yb01b-tedavi"><h2>En la hiponatremia, valore a la vez la causa y los signos cerebrales</h2>
<p class="intro">El tratamiento se dirige tanto al valor de Na⁺ plasmático como a la causa que mantiene la hiponatremia. [[K7 s. 2158–2159]]</p>
${yb01bSekil('tedavi','De la volemia al tratamiento dirigido a la causa')}
<p>En la insuficiencia cardiaca pueden ser necesarias medidas que mejoren el gasto cardiaco. [[K7 s. 2159]] Si la restricción de agua por sí sola es insuficiente en el SIADH, el libro describe la demeclociclina, una tetraciclina que bloquea el efecto de la ADH en los túbulos, como tratamiento adyuvante. [[K7 s. 2159]]</p>
<h3>¿Cuándo se agravan los síntomas?</h3>
<ul><li><b>Fase inicial.</b> La entrada de agua en las células causa los signos neurológicos, y su gravedad suele depender de la velocidad de descenso de la osmolalidad extracelular. [[K7 s. 2158]] En la hiponatremia leve o moderada con Na⁺ >125 mEq/L, el paciente suele estar asintomático. [[K7 s. 2158]] La anorexia, las náuseas y la debilidad son síntomas iniciales inespecíficos. [[K7 s. 2158]]</li>
<li><b>Edema progresivo.</b> A medida que aumenta el edema cerebral pueden aparecer letargia, confusión, convulsiones, coma y, finalmente, la muerte. [[K7 s. 2158]] Los signos graves suelen aparecer cuando el Na⁺ plasmático es &lt;120 mEq/L. [[K7 s. 2158]]</li>
<li><b>Adaptación crónica.</b> En la hiponatremia de desarrollo lento, la célula pierde poco a poco Na⁺, K⁺ y osmolitos orgánicos y su volumen se aproxima a lo normal. [[K7 s. 2158]] Probablemente por ello los síntomas son más leves. [[K7 s. 2158]] Los signos neurológicos de los casos crónicos podrían relacionarse más con la alteración del potencial de membrana por el Na⁺ extracelular bajo que con el cambio de volumen. [[K7 s. 2158]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb01b-hiz"><h2>En la hiponatremia sintomática: déficit, velocidad y seguridad</h2>
<p class="intro">La hiponatremia sintomática aguda exige tratamiento sin demora, y elevar el Na⁺ plasmático por encima de 125 mEq/L suele bastar para aliviar los síntomas. [[K7 s. 2160]]</p>
${yb01bSekil('hiz','Compare las velocidades horarias máximas recogidas en el libro')}
<p>Una corrección demasiado rápida puede causar desmielinización de la protuberancia (mielinólisis pontina central). [[K7 s. 2160]] En el síndrome de desmielinización osmótica también pueden afectarse estructuras fuera de la protuberancia, y el déficit neurológico puede ser transitorio o permanente. [[K7 s. 2160]]</p>
<div class="card"><h3>Caso de cálculo · mujer de 80 kg</h3><p>La paciente está letárgica, con un Na⁺ plasmático de 118 mEq/L, y el objetivo elegido en el ejemplo es 130 mEq/L. [[K7 s. 2160]] ¿A cuántos mEq de sodio corresponde el aumento deseado?</p>
${yb01bSekil('sodyum','Cambie el objetivo y obtenga el déficit estimado de sodio','Déficit de Na⁺ (mEq) = agua corporal total (L) × (Na⁺ objetivo − Na⁺ actual). [[K7 s. 2160]]')}
<p>En este ejemplo, el agua total de la mujer se estima en aproximadamente el 50% del peso, es decir, 40 L. [[K7 s. 2160]] Como la diferencia entre el objetivo y la medición es de 12 mEq/L, el déficit estimado es 40 × 12 = 480 mEq. [[K7 s. 2160]]</p>
<p>Como la solución salina isotónica contiene 154 mEq/L de Na⁺, en el ejemplo se necesitan 480 ÷ 154 ≈ 3,12 L. [[K7 s. 2160]] Si la velocidad de aumento elegida es de 0,5 mEq/L/h, esta cantidad se administra en 24 horas, a unos 130 mL/h. [[K7 s. 2160]] El déficit de volumen isotónico concomitante no entra en el cálculo y se repone aparte. [[K7 s. 2160]]</p></div>
<details class="card"><summary>¿Cómo se separan el sodio objetivo, el volumen a administrar y la duración?</summary><p>Multiplicar la diferencia entre dos concentraciones de sodio por el agua corporal total da una cantidad en mEq. [[K7 s. 2160]] Dividir esa cantidad por el sodio que contiene cada litro de la solución da el volumen de la infusión. [[K7 s. 2160]] Dividir el aumento de concentración buscado por el aumento horario elegido da la duración de la infusión en el ejemplo. [[K7 s. 2160]]</p></details>
<h3>Opciones de corrección más rápida y complicaciones</h3>
<p>Provocar una diuresis acuosa con un diurético del asa y reponer con solución salina isotónica el sodio perdido por la orina puede acelerar la corrección. [[K7 s. 2160]] El NaCl al 3% intravenoso puede lograr una corrección más rápida, y el libro lo describe como una posible indicación en los pacientes con síntomas marcados y Na⁺ &lt;110 mEq/L. [[K7 s. 2160–2161]]</p>
<ul><li>El NaCl al 3% debe usarse con cuidado, porque puede causar edema pulmonar, hipopotasemia, acidosis metabólica hiperclorémica e hipotensión transitoria. [[K7 s. 2161]]</li>
<li>Se ha descrito hemorragia asociada con la prolongación del tiempo de protrombina y del tiempo de tromboplastina parcial activada. [[K7 s. 2161]]</li></ul>
<h3>Valoración perioperatoria</h3>
<p>La hiponatremia es el trastorno electrolítico más frecuente y su causa más habitual es el SIADH. [[K7 s. 2161]] Junto con los trastornos subyacentes, aumenta la morbilidad y la mortalidad perioperatorias, prolonga la estancia hospitalaria y eleva el coste. [[K7 s. 2161]]</p>
<p>Para la anestesia general, un Na⁺ >130 mEq/L se considera generalmente seguro, y para la mayoría de las intervenciones electivas el libro recomienda elevar el Na⁺ por encima de ese nivel incluso en ausencia de síntomas neurológicos. [[K7 s. 2161]] Con valores más bajos, un edema cerebral grave puede manifestarse durante la operación como una disminución de la CAM y, tras ella, como agitación, confusión o somnolencia. [[K7 s. 2161]]</p>
<p>En la resección transuretral de próstata pueden absorberse hasta 20 mL/min de agua del líquido de irrigación y desarrollarse rápidamente una intoxicación hídrica aguda grave. [[K7 s. 2161]] Para los hallazgos propios de esta intervención, consulte la lección <a href="#/dersler/klinik/12a">Síndrome de RTUP</a>.</p></section>

<section class="wrap blk ders-sec" id="yb01b-p1"><h2>Part I · Verdadero/falso múltiple</h2>
<div class="viz"><div data-viz="mtf" data-q="yb01b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb01b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb01b-3"></div></div></section>
<section class="wrap blk ders-sec" id="yb01b-p2"><h2>Part II · SOE 4 · Cuidados intensivos y reanimación</h2>
<div class="card soe-soru"><h3>Caso inicial</h3><p>Se mide un Na⁺ plasmático de 118 mEq/L en una mujer letárgica de 80 kg. [[K7 s. 2160]] ¿Cómo explica la alteración de la conciencia? ¿En qué hallazgo basa la elección del líquido y qué complicación neurológica vigila mientras se aproxima al objetivo?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Valore la osmolalidad plasmática medida y relacione la entrada de agua en las células cerebrales en la hipoosmolalidad aguda con la letargia. [[K7 s. 2153–2154]] [[K7 s. 2158]]</li>
<li>Busque déficit de volumen, edema o euvolemia, e interprete el Na⁺ y la osmolalidad urinarios con estos hallazgos. [[K7 s. 2154–2156]]</li>
<li>Valore solución salina isotónica en el paciente con volumen disminuido, y restricción de agua y tratamiento dirigido a la causa si el sodio total es normal o está aumentado. [[K7 s. 2159]]</li>
<li>Con el objetivo de 130 mEq/L del libro, calcule el déficit de 480 mEq y, con el ejemplo de 0,5 mEq/L/h, obtenga una duración de 24 horas. [[K7 s. 2160]]</li>
<li>Aborde sin demora los síntomas agudos y explique la relación de la corrección rápida con el riesgo de desmielinización pontina y extrapontina. [[K7 s. 2160]]</li></ol>
<div class="note"><h3>Dibuje/Explique</h3><p>Partiendo de la hiponatremia hipotónica, dibuje las ramas de volumen extracelular disminuido, normal y aumentado. Indique el primer tratamiento de cada rama y señale el hallazgo de la exploración que distingue la pérdida cerebral de sal del SIADH.</p></div>
<h3>Posibles preguntas adicionales</h3><ul><li>Si en los vómitos el Na⁺ urinario está elevado, ¿qué electrolito urinario ayuda al diagnóstico diferencial?</li><li>¿En qué paciente puede considerarse el NaCl al 3% y qué complicaciones vigilaría?</li><li>En la hiponatremia de desarrollo lento, ¿cómo pueden las células cerebrales conservar su volumen?</li></ul></section>
<section class="wrap blk ders-sec" id="yb01b-ozet"><h2>Resumen</h2><ul class="ozet">
<li>En la hipernatremia con hipovolemia, corrija primero el volumen plasmático con líquido isotónico y después cubra el déficit de agua. [[K7 s. 2151]]</li>
<li>En la poliuria, la respuesta a la ADH permite distinguir la DI central de la nefrogénica. [[K7 s. 2150]]</li>
<li>En la hiponatremia, interprete conjuntamente la osmolalidad plasmática, la volemia y los hallazgos urinarios. [[K7 s. 2153–2156]]</li>
<li>En la enfermedad intracraneal, el SIADH requiere restricción de agua, mientras que en la pérdida cerebral de sal hipovolémica se reponen volumen y sodio. [[K7 s. 2158]]</li>
<li>En la corrección rápida, el peligro de la hipernatremia es el edema cerebral y el de la hiponatremia, la desmielinización osmótica. [[K7 s. 2152]] [[K7 s. 2160]]</li></ul>
<div data-viz="tamam" data-modul="yogun" data-bolum="01b"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/yogun/01a">← Compartimentos de líquidos, osmolalidad y equilibrio hídrico</a><a href="#/dersler/yogun/01c">Siguiente: Equilibrio del sodio, hipopotasemia e hiperpotasemia →</a></nav></section>`
};
