VERI.sorular = VERI.sorular || {};

VERI.sorular['an02b-1'] = {
  no: 1, kok: 'Cardiac septation and the aortic arches', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 92–95]]',
  onermeler: [
    { t: 'The septum secundum develops to the left of the septum primum.', d: false, n: 'The secundum develops to the right of the primum, and its free lower edge covers the opening in the primum. [[K5 s. 92]]' },
    { t: 'The part of the right atrial wall containing pectinate muscles develops from the primitive atrium.', d: true, n: 'The primitive atrium gives rise to the trabeculated wall. The part derived from the sinus venosus remains smooth. [[K5 s. 93]]' },
    { t: 'The muscular part of the interventricular septum grows towards the apex.', d: false, n: 'The muscular part rises from the apex towards the endocardial cushions. [[K5 s. 93]]' },
    { t: 'The right recurrent laryngeal nerve loops around the right subclavian artery.', d: true, n: 'The distal right sixth arch regresses and the nerve stays around the derivative of the fourth arch. [[K5 s. 94]]' },
    { t: 'The fifth arch forms the left pulmonary artery in the adult.', d: false, n: 'The fifth arch regresses; the pulmonary arteries develop from the sixth arches. [[K5 s. 94]]' },
  ],
};

VERI.sorular['an02b-2'] = {
  no: 2, kok: 'Fetal flow and the transition at birth', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 95–97]]',
  onermeler: [
    { t: 'The valve of the inferior vena cava directs blood towards the foramen ovale.', d: true, n: 'This pattern of flow limits mixing of the two caval streams in the right atrium. [[K5 s. 95]]' },
    { t: 'In the fetus most of the blood leaving the right ventricle passes through the ductus arteriosus into the descending aorta.', d: true, n: 'Flow reaching the lungs is limited; the ductus is the main outflow route of the pulmonary trunk. [[K5 s. 96]]' },
    { t: 'Pulmonary vascular resistance rises at birth.', d: false, n: 'As the lungs expand, the pulmonary vessels straighten and resistance falls rapidly. [[K5 s. 96]]' },
    { t: 'Rising oxygen tension constricts the wall of the ductus arteriosus.', d: true, n: 'Constriction produces functional closure; complete obliteration takes place over the next 2–3 months. [[K5 s. 96]]' },
    { t: 'In tetralogy of Fallot the aorta lies over the left ventricle only.', d: false, n: 'The wide aorta overrides the outflow of both ventricles and also receives blood from the right ventricle. [[K5 s. 97]]' },
  ],
};

VERI.sorular['an02b-3'] = {
  no: 3, kok: 'Great veins of the neck and the central venous catheter', kagit: 'Paper A · Anatomy', kaynak: '[[K5 s. 99–103]]',
  onermeler: [
    { t: 'The cervical sympathetic chain runs inside the carotid sheath.', d: false, n: 'The chain ascends immediately behind the sheath. [[K5 s. 99]]' },
    { t: 'Injury to the external jugular vein where it pierces the deep fascia can cause air embolism.', d: true, n: 'Where the vein passes through the fascia, its lumen tends to remain open and air can be drawn in. [[K5 s. 100]]' },
    { t: 'The right phrenic nerve passes between the right brachiocephalic vein and the pleura.', d: true, n: 'The nerve descends along the lateral surface of the vein. [[K5 s. 100]]' },
    { t: 'The left brachiocephalic vein receives the thymic vein.', d: true, n: 'The thymic vein and the left superior intercostal vein are additional tributaries on the left. [[K5 s. 101]]' },
    { t: 'A central venous catheter inserted via the jugular route is aimed at the superior vena cava where the vein enters the right atrium.', d: true, n: 'For both jugular and subclavian access, K5 places the catheter tip within the superior vena cava at this junction. [[K5 s. 103]]' },
  ],
};

SAYFALAR['dersler/anatomi/02b'] = {
  grup: 'dersler', eyebrow: 'Anatomy · Chapter 2 · Lesson 02b',
  baslik: 'Development of the heart, fetal circulation and great veins of the neck',
  lede: 'By which route does blood from the placenta reach the brain? Which vessels meet at the junction that a catheter passes through on its way from the neck?',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">
  <button type="button" data-scroll="an02b-kalp"><span>01</span>Heart tube</button>
  <button type="button" data-scroll="an02b-ark"><span>02</span>Aortic arches</button>
  <button type="button" data-scroll="an02b-fetus"><span>03</span>Fetal circulation</button>
  <button type="button" data-scroll="an02b-anomali"><span>04</span>Congenital anomalies</button>
  <button type="button" data-scroll="an02b-juguler"><span>05</span>Jugular veins</button>
  <button type="button" data-scroll="an02b-birlesim"><span>06</span>Thoracic inlet</button>
  <button type="button" data-scroll="an02b-kateter"><span>07</span>Central catheter</button>
  <button type="button" data-scroll="an02b-p1"><span>08</span>Part I</button>
  <button type="button" data-scroll="an02b-p2"><span>09</span>Part II</button>
  <button type="button" data-scroll="an02b-ozet"><span>10</span>Summary</button>
</nav>
<section class="wrap blk ders-sec" id="an02b-kalp">
  <h2>From the heart tube to four chambers</h2>
  <p class="intro">At first the venous inflow and arterial outflow lie one after the other in a single tube; as the tube loops they acquire an anterior–posterior relationship. [[K5 s. 92]]</p>
  <div class="viz"><div class="viz-head"><h3>How are the common chambers divided?</h3></div><div data-viz="an02b_bolunme"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>The grooves on the outside of the tube mark off, from back to front, the sinus venosus, atrium, ventricle and bulbus cordis. [[K5 s. 92]] In the growing tube the caudal venous end passes behind the cephalic arterial end. [[K5 s. 92]] The sinus is incorporated into the atrium and the bulbus into the ventricle. [[K5 s. 92]] For this reason in the adult the atria and great veins lie behind the ventricles and the roots of the great arteries. [[K5 s. 92]]</p>
  <h3>The atrial septum after birth</h3>
  <p>The foramen ovale usually closes completely, leaving the fossa ovalis on the septal surface of the right atrium. [[K5 s. 92–93]] According to K5, in about 10% of adults the passage is functionally closed but a probe can still be passed through the opening. [[K5 s. 93]]</p>
  <h3>The temporary interventricular foramen</h3>
  <p>The muscular septum rises from the apex towards the cushions. [[K5 s. 93]] The temporary interventricular foramen remaining above its free upper edge closes when the small membranous part of the septum forms. [[K5 s. 93]] The spiral course of the two great arteries around each other results from the spiral division of the common outflow. [[K5 s. 93]]</p>
  <div class="cols"><div class="card"><h3>Wall of the right atrium</h3><p>The atrial surface derived from the sinus venosus is smooth, and the two venae cavae, which previously drained into the sinus, now open into the atrium through separate orifices. [[K5 s. 93]] The part ridged by the pectinate muscles derives from the primitive atrium. [[K5 s. 93]]</p></div>
  <div class="card"><h3>Wall of the left atrium</h3><p>When the initial single pulmonary venous trunk is incorporated into the atrium, the smooth-walled part and the four separate pulmonary vein orifices appear. [[K5 s. 93]] The trabeculated part originates from the wall of the primitive atrium. [[K5 s. 93]]</p></div></div>

</section>
<section class="wrap blk ders-sec" id="an02b-ark">
  <h2>Aortic arches and the recurrent laryngeal nerves</h2>
  <p class="intro">Which part of the arch persists on each side determines which vessel the recurrent laryngeal nerve will loop around. [[K5 s. 94–95]]</p>
  <div class="viz"><div class="viz-head"><h3>Trace where the right and left nerves turn</h3></div><div data-viz="an02b_ark"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>The truncus arteriosus emerging from the bulbus cordis gives rise to six pairs of arches. [[K5 s. 93–94]] These arches, equivalent to the arteries supplying the gill clefts in fish, curve backwards on either side of the pharynx. [[K5 s. 94]] On each side they open into a longitudinal dorsal aorta, and the two dorsal aortae fuse distally to form the descending aorta. [[K5 s. 94]]</p>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Arch</th><th>Fate</th></tr></thead><tbody>
  <tr><th>First, second and fifth</th><td>The first and second disappear, and the rudimentary fifth also regresses. [[K5 s. 94]]</td></tr>
  <tr><th>Third pair</th><td>The carotid arteries develop. [[K5 s. 94]]</td></tr>
  <tr><th>Right fourth</th><td>K5 relates the brachiocephalic artery and the right subclavian artery to this arch. [[K5 s. 94]]</td></tr>
  <tr><th>Left fourth</th><td>Forms the definitive aortic arch, gives rise to the left subclavian artery and joins the descending aorta distally. [[K5 s. 94]]</td></tr>
  <tr><th>Sixth pair</th><td>When the truncus divides longitudinally into the ascending aorta and the pulmonary trunk, the sixth arches remain connected to the pulmonary trunk and give rise to the two pulmonary arteries. [[K5 s. 94]] The dorsal connection on the left is the ductus arteriosus in the fetus and the ligamentum arteriosum in the adult. [[K5 s. 94]]</td></tr>
  </tbody></table></div>
  <p>Early on, the vagus lies lateral to the pharynx, with the aortic arches between them. [[K5 s. 94]] The branches that will supply the larynx pass medially from the caudal side of the arches. [[K5 s. 94]] As the neck elongates and the heart descends, the parts of the nerves passing under the arches are also pulled down. [[K5 s. 94]]</p>
  <p>When the ductus arteriosus remains open, the left recurrent nerve lies immediately next to this vessel. [[K5 s. 98]]</p>
</section>
<section class="wrap blk ders-sec" id="an02b-fetus">
  <h2>From the placenta to the brain and back to the placenta</h2>
  <p class="intro">Blood from the inferior and superior venae cavae enters the right atrium, but because the caval streams are directed differently, mixing remains limited. [[K5 s. 95]]</p>
  <div class="viz"><div class="viz-head"><h3>Compare the two shunts in the fetus and after birth</h3></div><div data-viz="an02b_fetus"></div><p class="viz-cap" aria-live="polite"></p></div>
  <div class="cols"><div class="card"><h3>Route to the heart and brain</h3><p>Most of the oxygenated blood arriving from the placenta in the umbilical vein bypasses the liver through the ductus venosus and reaches the inferior vena cava. [[K5 s. 95]] The valve at the mouth of the cava directs this stream to the foramen ovale. [[K5 s. 95]] In the left atrium a small amount of poorly oxygenated blood returning from the lungs joins this stream. [[K5 s. 95–96]]</p><p>Blood passing from the left ventricle into the ascending aorta reaches the brain through the vertebral and carotid arteries and the heart through the coronary arteries. [[K5 s. 96]]</p></div>
  <div class="card"><h3>Route to the lower body</h3><p>The poorly oxygenated blood of the superior vena cava is directed through the tricuspid valve into the right ventricle. [[K5 s. 95]] Because the fetal lungs are not yet functioning, most of the blood in the pulmonary trunk passes through the ductus arteriosus into the descending aorta. [[K5 s. 96]]</p><p>This blood supplies the abdominal organs and lower limbs and returns to the placenta for re-oxygenation through the umbilical arteries, which are branches of the internal iliac arteries. [[K5 s. 96]]</p></div></div>
  <h3>Which pressures change with the first breath?</h3>
  <p>As the lungs expand, the pulmonary vessels straighten, pulmonary resistance falls rapidly and pulmonary arterial flow increases. [[K5 s. 96]] While systemic resistance rises, right atrial pressure falls and left atrial pressure increases. [[K5 s. 96]] The pressure difference presses the two septa together and functionally closes the foramen ovale. [[K5 s. 96]]</p>
  <p>Rising oxygen tension constricts the muscular wall of the ductus arteriosus and first produces functional closure. [[K5 s. 96]] Complete obliteration takes place over the next 2–3 months. [[K5 s. 96]] After the cord is cut, thrombosis and obliteration of the umbilical vessels develop over 3–4 weeks, but immediately after birth these vessels can be used for transfusion. [[K5 s. 96]]</p>
  <details class="an02b-okuma"><summary>Distinguish the two fetal ducts by identifying where each begins and ends.</summary><p>If you are following the blood returning from the placenta, the shunt you are looking for is at the level of the liver and reaches the inferior vena cava. [[K5 s. 95]] If you are following the blood leaving the right ventricle, the shunt extends from the pulmonary trunk to the descending aorta. [[K5 s. 96]] In the same fetus the first route brings relatively well-oxygenated blood to the heart, while the second directs most of the poorly oxygenated blood to the lower body. [[K5 s. 95–96]]</p></details>
</section>
<section class="wrap blk ders-sec" id="an02b-anomali">
  <h2>Site of the opening and the narrowing in congenital anomalies</h2>
  <p class="intro">Developmental disorders of the heart and great arteries may affect a single structure or occur together. [[K5 s. 96]]</p>
  <p><b>Position.</b> In dextroposition the heart and the vessels leaving it are a mirror image of the usual arrangement. [[K5 s. 96]] All the abdominal organs may also be transposed (situs inversus). [[K5 s. 96]]</p>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Defect</th><th>Distinguishing feature</th></tr></thead><tbody>
  <tr><th>Persistent patent foramen ovale</th><td>Seen in about 10% of people and counted among the septal defects. [[K5 s. 96]]</td></tr>
  <tr><th>Ostium secundum</th><td>The atrial septal defect is high up and surgical closure is relatively easy. [[K5 s. 96]]</td></tr>
  <tr><th>Ostium primum</th><td>The defect lies just above the atrioventricular junction and a defect may also be present in the membranous ventricular septum, so repair is more difficult. [[K5 s. 96]]</td></tr>
  <tr><th>Ventricular septal defect</th><td>A large opening can turn the two ventricles into a single cavity, producing a three-chambered heart. [[K5 s. 96]]</td></tr>
  <tr><th>Pulmonary stenosis</th><td>The narrowing may be in the pulmonary trunk, at the valve or in the infundibulum of the right ventricle. [[K5 s. 96]] If the pressure in the hypertrophic right ventricle rises sufficiently, blood passes to the left through an accompanying septal defect and the child may be cyanotic at birth. [[K5 s. 96–97]]</td></tr>
  <tr><th>Patent ductus arteriosus</th><td>The left recurrent laryngeal nerve passes close to the open ductus. [[K5 s. 98]] If this relatively common defect is not corrected, progressive left heart hypertrophy and pulmonary hypertension develop. [[K5 s. 97]]</td></tr>
  </tbody></table></div>
  <div class="viz"><div class="viz-head"><h3>Find the four features of tetralogy of Fallot on the section</h3></div><div data-viz="an02b_fallot"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>K5 describes tetralogy of Fallot as the most common combination of congenital anomalies causing cyanosis. [[K5 s. 97]] The spiral septum divides the outflow unequally; beside the narrow pulmonary trunk, the wide aorta overrides both ventricles. [[K5 s. 97]] The displaced septum cannot close the ventricular opening, and the pulmonary stenosis leads to right ventricular hypertrophy. [[K5 s. 97]]</p>
  <h3>In coarctation, where does the lower body get its blood?</h3>
  <p>Coarctation is thought to be associated with a disorder in the process that closes the ductus. [[K5 s. 97]] A diffuse narrowing may extend from the left subclavian artery to a widely open ductus, and the ductus supplies the lower body. [[K5 s. 97]] These infants often have other defects and early death is common. [[K5 s. 97]]</p>
  <p>The more common short narrowing is at the level of the ligamentum arteriosum or a patent ductus. [[K5 s. 97]] Connections of the arteries around the scapula with the intercostals, and of the internal thoracic arteries with the inferior epigastrics, maintain the circulation of the lower limbs. [[K5 s. 97–98]] Dilated vessels can be felt along the borders of the scapula, and enlarged intercostal arteries cause notching of the lower borders of the ribs on the radiograph. [[K5 s. 98]]</p>
  <p><b>Other arterial anomalies.</b> The arch may be right-sided or double. [[K5 s. 98]] An anomalous right subclavian artery arising from the dorsal aorta and passing behind the oesophagus may rarely cause dysphagia lusoria. [[K5 s. 98]] If division of the truncus arteriosus is incomplete, a rare congenital fistula between the aorta and the pulmonary artery, the aortopulmonary window, may remain. [[K5 s. 98]]</p>
  <details class="an02b-okuma"><summary>How would you explain cyanosis in a child without simply listing the names of the four features?</summary><p>First point to the narrowing that makes it difficult for the right ventricle to empty. [[K5 s. 96–97]] Then follow the two separate outflows. [[K5 s. 97]] Desaturated blood may pass through the ventricular opening to the left ventricle, and it may also pass directly from the right ventricle into the wide aorta that straddles both ventricles. [[K5 s. 97]] In this way you can see where the blood mixing into the systemic circulation comes from. [[K5 s. 97]]</p></details>
</section>
<section class="wrap blk ders-sec" id="an02b-juguler">
  <h2>Recognising the internal jugular vein in section</h2>
  <p class="intro">The internal jugular vein, the continuation of the sigmoid sinus, extends from the jugular foramen to its junction with the subclavian vein behind the sternal end of the clavicle. [[K5 s. 98]]</p>
  <div class="viz"><div class="viz-head"><h3>Right carotid sheath · transverse view from below</h3></div><div data-viz="an02b_kilif"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>In the carotid sheath the vein lies lateral to the internal carotid above and to the common carotid below. [[K5 s. 99]] In the anterior triangle it passes superficial to the external carotid, where the pulsation of the artery can usually be both seen and felt. [[K5 s. 99]] Lower down the vein passes deep to the sternocleidomastoid muscle. [[K5 s. 99]]</p>
  <ul class="ozet">
  <li><b>Nerves.</b> The vagus lies between the two vessels, slightly posteriorly, and the sympathetic chain ascends immediately behind the sheath. [[K5 s. 99]] Because of this proximity, the two vessels and two nerves share their relations to the surrounding structures. [[K5 s. 99]]</li>
  <li><b>Lymph nodes.</b> The deep cervical chain lies close to the vein, and in malignant or inflammatory involvement the nodes may adhere firmly to the vein wall. [[K5 s. 99]]</li>
  <li><b>Direct tributaries.</b> The pharyngeal venous plexus, common facial vein, lingual vein and superior and middle thyroid veins drain into the internal jugular. [[K5 s. 99]]</li></ul>
  <h3>Follow the superficial veins from their junctions</h3>
  <p>The pattern of the superficial veins is variable. [[K5 s. 99]] In the usual pattern the superficial temporal vein joins the maxillary vein draining the pterygoid plexus to form the retromandibular vein. [[K5 s. 99–100]] After its division within the parotid, the anterior branch joins the facial vein, and the resulting common facial vein opens into the internal jugular. [[K5 s. 99–100]] The posterior branch continues as the external jugular vein. [[K5 s. 99–100]] The posterior auricular vein is also part of this usual superficial pattern. [[K5 s. 100]]</p>
  <div class="cols"><div class="card"><h3>External jugular</h3><p>It crosses the sternocleidomastoid within the superficial fascia and passes across the roof of the posterior triangle. [[K5 s. 100]] It pierces the deep fascia 2.5 cm above the clavicle and drains into the subclavian vein. [[K5 s. 100]] Because the fascia can hold the lumen open, air can enter a vein torn at exactly this point and cause embolism. [[K5 s. 100]]</p></div>
  <div class="card"><h3>Anterior jugular</h3><p>A vein on each side of the midline descends and crosses the thyroid isthmus. [[K5 s. 100]] Just above the sternum it communicates with the opposite side, then turns laterally deep to the sternocleidomastoid and opens into the external jugular. [[K5 s. 100]]</p></div></div>
  <details class="an02b-okuma"><summary>Going from superficial to deep in the neck, how do you distinguish the two jugular veins?</summary><p>First find the sternocleidomastoid muscle. [[K5 s. 99–100]] The vessel crossing over the muscle is the external jugular and heads towards the roof of the posterior triangle. [[K5 s. 100]] The vessel deep to the muscle, descending with the carotid, is the internal jugular. [[K5 s. 99]] On the section, mark first the artery and the vein, then the vagus behind them, and last the sympathetic chain behind the common sheath. [[K5 s. 99]]</p></details>
</section>
<section class="wrap blk ders-sec" id="an02b-birlesim">
  <h2>From the subclavian vein to the superior vena cava</h2>
  <p class="intro">On both sides the venous junction lies behind the sternoclavicular joint, but the length and direction of the routes from here to the superior vena cava differ. [[K5 s. 100–101]]</p>
  <div class="viz"><div class="viz-head"><h3>Great veins of the root of the neck · anterior view</h3></div><div data-viz="an02b_venler"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>The axillary vein becomes the subclavian vein at the outer border of the first rib. [[K5 s. 100]] It makes a shallow groove on the upper surface of the rib, first arching upwards and then passing medially, downwards and slightly forwards. [[K5 s. 100]] It joins the internal jugular at the medial border of scalenus anterior. [[K5 s. 100]]</p>
  <ul class="ozet">
  <li><b>In front of the subclavian vein.</b> The clavicle and subclavius muscle lie in front of the vessel. [[K5 s. 100]] On the left the terminal part of the thoracic duct opens into the subclavian vein. [[K5 s. 100]]</li>
  <li><b>Brachiocephalic (innominate) veins.</b> Both lie lateral to the common carotid and in front of scalenus anterior. [[K5 s. 100]] They receive the vertebral, inferior thyroid and internal thoracic veins, tributaries which correspond to the branches arising from the first part of the subclavian artery. [[K5 s. 100]]</li>
  <li><b>Right route.</b> The right brachiocephalic vein, about 3 cm long, descends vertically behind the right border of the manubrium. [[K5 s. 100]] The right phrenic nerve descending lateral to it separates the vein from the pleura. [[K5 s. 100]]</li>
  <li><b>Left route.</b> The left vein, about 6 cm long, descends obliquely behind the manubrium, passing above the aortic arch and in front of the left common carotid, the trachea and the brachiocephalic artery. [[K5 s. 101]] It also receives the thymic vein and the left superior intercostal vein. [[K5 s. 101]]</li>
  <li><b>Junction.</b> At the lower border of the first costal cartilage the two veins form the superior vena cava, and the point where the azygos vein opens is below this junction. [[K5 s. 101]]</li></ul>
  <div class="note"><b>Pleural dome.</b> The dome, covered by Sibson's fascia, rises 2.5 cm above the medial third of the clavicle. [[K5 s. 101]] The bulge seen on the radiograph is due to the slope of the superior thoracic aperture. [[K5 s. 101]] Because the pleura lies immediately behind the internal jugular and brachiocephalic veins, a needle in this region can pierce the pleura and cause a pneumothorax. [[K5 s. 101]]</div>
  <details class="an02b-okuma"><summary>If the side labels in the anterior view were hidden, how would you find right and left?</summary><p>Locate the junction of the internal jugular and subclavian veins on each side, then trace each route to the origin of the superior vena cava. [[K5 s. 100–101]] The long, oblique route crossing the midline behind the manubrium is on the patient's left. [[K5 s. 101]] The short vein opposite stays on the right and, as it descends, the right phrenic nerve accompanies it along its lateral surface. [[K5 s. 100]]</p></details>
</section>
<section class="wrap blk ders-sec" id="an02b-kateter">
  <h2>Route and tip position of the central venous catheter</h2>
  <p class="intro">In jugular access, ultrasound shows the needle tip. [[K5 s. 102–103]] The position of a catheter left in place is checked by radiography. [[K5 s. 102]]</p>
  <div class="viz"><div class="viz-head"><h3>Needle tip in the neck and catheter tip in the thorax</h3></div><div data-viz="an02b_kesit"></div><p class="viz-cap" aria-live="polite"></p></div>
  <h3>For what purpose, by which route?</h3>
  <p>Access to the veins of the neck and upper mediastinum is used in high-risk surgery and intensive care, and also in high-dependency units and on wards. [[K5 s. 101]] Central venous pressure monitoring, right heart catheterisation and, when necessary, measurement of cardiac output and mixed venous oxygen saturation (SvO₂) with a pulmonary artery catheter can be performed by this route. [[K5 s. 101]]</p>
  <p>Other uses are rapid blood transfusion, long-term parenteral nutrition, intravenous drug therapy and cardiac pacing. [[K5 s. 98]] [[K5 s. 101]] Multilumen catheters are used in theatre and intensive care. [[K5 s. 102]] The most common routes are the jugular and subclavian veins. [[K5 s. 102]] A long cannula advanced from the antecubital fossa can coil on itself or turn upwards and enter the internal jugular. [[K5 s. 102]]</p>
  <div class="cols"><div class="card"><h3>Subclavian route</h3>
  <p>This route is preferred for long-term tunnelled catheters such as the Hickman. [[K5 s. 103]] The infection risk is lower than with the jugular and especially the femoral route, and there are findings suggesting that other major complications may also be reduced. [[K5 s. 103]] The head does not need to be turned, the entry site is more comfortable and it is easier to keep the catheter fixed for a long time. [[K5 s. 103]]</p>
  <p>In the most commonly used infraclavicular approach, the entry point is at the junction of the middle and medial thirds of the clavicle, just below the bone. [[K5 s. 103]] The needle is advanced under ultrasound guidance towards the suprasternal notch until blood is aspirated. [[K5 s. 103]] The vein is often 1–2 cm below the clavicle. [[K5 s. 103]]</p>
  <p>In the Seldinger technique a guidewire is passed through the needle, the track is dilated and the catheter is advanced over the wire. [[K5 s. 103]] With right subclavian access, a shorter 15 cm catheter is often used to reduce the likelihood of advancing into the right atrium. [[K5 s. 103]]</p>
  <p>It may be difficult to find the vein with ultrasound, and the risk of pneumothorax increases during mechanical ventilation. [[K5 s. 103]] If the subclavian artery is entered accidentally, pressure cannot be applied to the vessel, and on the left side the thoracic duct may also be injured. [[K5 s. 103–104]]</p></div>
  <div class="card"><h3>Internal jugular route</h3>
  <p>It is commonly chosen for short-term catheters in intensive care and when the subclavian route is unsuitable. [[K5 s. 104]] Of the high and low entry points, the low approach is used more often. [[K5 s. 104]] In the supine patient the head is turned to the opposite side and, if safe, a 10–20° head-down tilt is given to distend the veins. [[K5 s. 104]]</p>
  <p>The surface landmark is the midpoint between the mastoid and sternal attachments of the sternocleidomastoid. [[K5 s. 104]] The carotid pulse is felt just medial to the medial border of the muscle. [[K5 s. 104]] The vein lies lateral to this, usually deep to the belly of the muscle, and in an experienced hand can be felt as a soft, fluid-filled structure. [[K5 s. 104]]</p>
  <p>Lower down the vein passes deep to the groove between the sternal and clavicular heads of the muscle. [[K5 s. 104–105]] The classical direction is towards the ipsilateral nipple, and the needle may make an angle of about 30–40° with the skin. [[K5 s. 105]] As the needle advances, continuous aspiration is used to detect entry into the vein. In adults the vein is often 1–2 cm deep. [[K5 s. 105]] The guidewire is passed through the needle. [[K5 s. 105]]</p></div></div>
  <h3>Confirming the position</h3>
  <p>K5 recommends two-dimensional ultrasound for all central venous catheter placements; the device can be used for subclavian and jugular access, and in the real-time image neighbouring structures and the needle tip can be followed. [[K5 s. 102–103]] Real-time guidance is widely used for jugular access. [[K5 s. 105]] K5 describes venous blood as dark in colour with non-pulsatile flow. [[K5 s. 103]] Catheters are radiopaque, and the position of a cannula left in place is checked by radiography. [[K5 s. 102]]</p>
  <h3>Relate each complication to the anatomy</h3>
  <p>Because serious morbidity and death have been reported, especially in inexperienced hands, K5 stresses knowing the complications and seeking a definite indication. [[K5 s. 102]]</p>
  <ul class="ozet">
  <li><b>Vessel and pleura.</b> A large haematoma may develop after anticoagulation. [[K5 s. 102]] The rates K5 reports for blind techniques are 3% for pneumothorax and 9.4% for carotid puncture. [[K5 s. 102]] Haemothorax, carotid vasospasm or embolism and arteriovenous fistula have also been reported. [[K5 s. 102]]</li>
  <li><b>Catheter and surrounding tissues.</b> Air or catheter embolism, thrombophlebitis, accidental entry into the right ventricle, tamponade due to haemopericardium and puncture of the tracheal tube cuff may be seen. [[K5 s. 102]] Late torticollis has been reported in infants. [[K5 s. 102]] Fluids and drugs leaking into the tissues of the neck or chest from a partly withdrawn cannula can cause chemical damage. [[K5 s. 102]]</li>
  <li><b>Infection.</b> K5 gives catheter-related sepsis as the most common complication, reporting its frequency as up to 10% and mortality, when it develops, as about 20%. [[K5 s. 102]] Unless circumstances are exceptional, insertion requires full aseptic technique, and many catheters are antibiotic-coated. [[K5 s. 102]]</li></ul>
  <details class="an02b-okuma"><summary>Do aspiration of venous blood and the position of the catheter tip answer the same question?</summary><p>In jugular access, aspiration is used to assess whether the vein lumen has been reached as the needle advances. [[K5 s. 105]] The final position of the catheter is a separate anatomical question, because a catheter advanced over the guidewire can reach the right atrium. [[K5 s. 103]] Therefore, when describing the tip target, state both the name of the vessel and the level. [[K5 s. 103]]</p></details>
</section>
<section class="wrap blk ders-sec" id="an02b-p1">
  <h2>Part I · Multiple true–false</h2><p>Answer each statement independently.</p>
  <div class="viz"><div data-viz="mtf" data-q="an02b-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="an02b-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="an02b-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="an02b-p2">
  <h2>Part II · SOE 1 · Applied anatomy</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p>You are going to place a central catheter through the right internal jugular vein. How do you recognise the vein on a transverse section of the neck? Describe the route the catheter will follow, its target and the relationship of this route to the pleura.</p></div>
  <h3>Answer outline</h3><ol class="iskelet">
  <li>In the lower neck the vein lies deep to the groove between the two heads of the sternocleidomastoid. [[K5 s. 104–105]]</li>
  <li>The vein lies lateral to the common carotid; the vagus lies between the two vessels and slightly posteriorly, and the sympathetic chain lies immediately behind the sheath. [[K5 s. 99]]</li>
  <li>With real-time ultrasound the relationship of the needle tip and neighbouring structures can be observed. [[K5 s. 102–103]]</li>
  <li>The vein joins the subclavian vein behind the sternoclavicular joint, and the right brachiocephalic vein descends behind the right border of the manubrium. [[K5 s. 100]]</li>
  <li>The pleura lies immediately behind the veins, and its dome rises 2.5 cm above the medial third of the clavicle. [[K5 s. 101]] Puncture of the pleura can cause a pneumothorax. [[K5 s. 101]]</li>
  <li>The target is inside the superior vena cava at the level of its entry to the right atrium. [[K5 s. 103]] The position of a catheter that will stay in place is checked on the radiograph. [[K5 s. 102]]</li></ol>
  <div class="cols"><div class="note"><b>Draw.</b> First show the carotid sheath and the two nerves on a section of the right neck. Then, in the anterior view, join the two brachiocephalic veins and mark the catheter tip. [[K5 s. 99–101]] [[K5 s. 103]]</div>
  <div class="note plain"><b>Further questions.</b> Which lymphatic structure is at risk with left subclavian access? Why can tearing the external jugular vein where it pierces the fascia cause air embolism? [[K5 s. 100]] [[K5 s. 103–104]]</div></div>
</section>
<section class="wrap blk ders-sec" id="an02b-ozet">
  <h2>Summary</h2><ul class="ozet">
  <li>Overlap of the two atrial septa forms a valve in the fetus that opens from right to left. [[K5 s. 92–93]]</li>
  <li>Asymmetric regression of the arches leaves the right recurrent nerve around the subclavian artery and the left around the ligamentum arteriosum. [[K5 s. 94–95]]</li>
  <li>In the fetus, the direction of the caval streams sends highly oxygenated blood first to the brain and heart. [[K5 s. 95–96]]</li>
  <li>In tetralogy of Fallot, blood passing from the right ventricle both through the septal defect and into the overriding aorta contributes to cyanosis. [[K5 s. 97]]</li>
  <li>Each brachiocephalic vein arises from the junction of the internal jugular and subclavian veins of its own side; the right is short and vertical, the left long and oblique. [[K5 s. 100–101]]</li>
  <li>In venous access, ultrasound allows the operator to track the needle tip, and the final position of a radiopaque catheter left in place is checked by radiography. [[K5 s. 102–103]]</li></ul>
  <div data-viz="tamam" data-modul="anatomi" data-bolum="02b"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/anatomi/02a">← Pericardium and heart</a><a href="#/dersler/anatomi/03a">Next: Cervical, thoracic and lumbar vertebrae →</a></nav>
</section>`,
};
