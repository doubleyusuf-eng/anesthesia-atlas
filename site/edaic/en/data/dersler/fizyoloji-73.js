/* Fizyoloji Bölüm 73 · Transfüzyon (K1 İngilizce baskı s. 350–355).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz73-1'] = {
  no: 1, kok: 'For the ABO and Rh blood group systems:', kagit: 'Paper A · physiology, Chapter 73', kaynak: '[[K1 s. 350–351]]',
  onermeler: [
    { t: 'ABO antigens are polypeptides.', d: false, n: 'False. ABO antigens are carbohydrates; they are formed by adding a sugar to the core disaccharide H antigen on every red cell. [[K1 s. 350]]' },
    { t: 'The A antigen is a trisaccharide formed by adding N-acetylgalactosamine to the H antigen.', d: true, n: 'True. In the B antigen, the sugar added to the H antigen is D-galactose. [[K1 s. 350]]' },
    { t: 'Anti-A and anti-B antibodies are absent at birth; they appear in the plasma from about 6 months of age.', d: true, n: 'True. They are thought to develop in response to environmental antigens chemically similar to the ABO antigens. [[K1 s. 350–351]]' },
    { t: 'Anti-A and anti-B antibodies are IgG and cross the placenta.', d: false, n: 'False. They are IgM and cannot cross the placenta; if they could, the red cells of every foetus whose ABO group differed from the mother\'s would be attacked. [[K1 s. 351]]' },
    { t: 'RhD negative individuals make anti-D antibody only after exposure to RhD positive red cells.', d: true, n: 'True. Unlike ABO antibodies, anti-D develops only after exposure through incompatible transfusion or foetal–maternal haemorrhage and is usually IgG. [[K1 s. 351]]' },
  ],
};
VERI.sorular['fiz73-2'] = {
  no: 2, kok: 'For transfusion reactions, crossmatching and blood products:', kagit: 'Paper A · physiology, Chapter 73', kaynak: '[[K1 s. 351–353]]',
  onermeler: [
    { t: 'A delayed haemolytic transfusion reaction appears 7–21 days after transfusion.', d: true, n: 'True. A low-titre antibody left from a previous exposure, undetectable in the laboratory, starts a secondary response; new IgG production takes time. [[K1 s. 351–352]]' },
    { t: 'In the major crossmatch, the recipient\'s red cells are mixed with the donor\'s plasma.', d: false, n: 'False. That is the minor crossmatch. In the major crossmatch, recipient serum is mixed with donor red cells; agglutination means incompatibility. [[K1 s. 352]]' },
    { t: 'Platelets are stored at 4 °C to prevent bacterial growth.', d: false, n: 'False. They are stored at room temperature (shelf life 5 days) because they rapidly lose function at 4 °C; this increases the recipient’s risk of septicaemia. [[K1 s. 353]]' },
    { t: 'Cryoprecipitate is rich in factor VIII, factor XIII, fibrinogen and von Willebrand factor.', d: true, n: 'True. It is used in clotting factor deficiencies and hypofibrinogenaemia. [[K1 s. 352]]' },
    { t: 'Packed red cells have a shelf life of 1 year at 4 °C.', d: false, n: 'False. The shelf life of packed red cells is 42 days; 1 year is the shelf life of FFP stored at –30 °C. [[K1 s. 352]]' },
  ],
};
VERI.sorular['fiz73-3'] = {
  no: 3, kok: 'For transfusion complications and massive transfusion:', kagit: 'Paper A · physiology, Chapter 73', kaynak: '[[K1 s. 353–354]]',
  onermeler: [
    { t: 'A febrile non-haemolytic reaction occurs when antibodies in the donor plasma bind to recipient leucocytes.', d: false, n: 'False. The recipient\'s antibodies react with the antigens of the small number of leucocytes in the donor blood; it has been rare since universal leucocyte depletion. [[K1 s. 353]]' },
    { t: 'In massive transfusion, citrate chelates Ca²⁺ and can cause hypotension and a prolonged QT interval.', d: true, n: 'True. Citrate is highest in FFP and platelet concentrate; treatment is 10 mL of 10% calcium chloride. [[K1 s. 354]]' },
    { t: 'The pH of a unit of packed red cells is higher than that of plasma.', d: false, n: 'False. The pH is ≈ 6.8; lactate accumulates from the anaerobic metabolism of the red cells during storage. [[K1 s. 354]]' },
    { t: 'Acidosis and hypothermia favour hyperkalaemia by preventing K⁺ from re-entering red cells after transfusion.', d: true, n: 'True. K⁺ that leaks out of the red cell during storage returns into the cell after transfusion; this return is impaired in acidosis and hypothermia. [[K1 s. 354]]' },
    { t: 'Hypothermia shifts the oxyhaemoglobin dissociation curve to the left, reducing tissue oxygenation.', d: true, n: 'True. Hypothermia is also associated with coagulopathy, arrhythmia and poor outcome; all blood and fluids should be warmed and the patient actively warmed. [[K1 s. 354]]' },
  ],
};

const D73_NAV = [
  ['d73-abo', 'Antigens and ABO'], ['d73-rh', 'Rh and Rh disease'], ['d73-uyum', 'Compatibility and crossmatching'],
  ['d73-urun', 'Blood products'], ['d73-komp', 'Other complications'], ['d73-salvage', 'Autologous transfusion and cell salvage'],
  ['d73-masif', 'Massive transfusion'], ['d73-ikame', 'Blood substitutes'],
  ['d73-p1', 'Part I'], ['d73-p2', 'Part II'], ['d73-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/73'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 7 · Chapter 73', baslik: 'Transfusion',
  lede: 'Blood transfusion requires checking donor red cell antigens for compatibility with the recipient\'s antibodies. Even when compatibility is achieved, stored blood, non-immune risks and large volumes bring their own problems. [[K1 s. 350–355]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D73_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d73-abo">
  <h2>Red cell antigens and the ABO system</h2>
  <p class="intro">The red cell is a "bag of haemoglobin", but the surface of the bag differs from person to person: genetically determined antigens allow the immune system to recognise the cell. [[K1 s. 350]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Four groups: sugars on the membrane, antibodies in the plasma</h3></div>
    <div data-viz="f73_abo"></div>
    <p class="viz-cap" aria-live="polite"><b>Group O (44%).</b> The red cell carries only the core H antigen; the plasma contains anti-A and anti-B IgM. Choose another group. [[K1 s. 350–351]]</p>
    <p class="viz-foot">Schematic; sugar chains and antibody numbers are representative. Frequencies are for the UK population.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Red cell surface antigens may be polypeptides, polysaccharides or glycoproteins. Of at least 30 systems, the most important are the <b>ABO</b> and <b>Rhesus (Rh)</b> systems; minor systems include Kell, MNS, Lewis, P and Duffy. [[K1 s. 350]]</p>
    <p>ABO was the first to be discovered and is still the most important system for transfusion; its antigens are carbohydrates. Every red cell carries a disaccharide core, the <b>H antigen</b>. In group A, N-acetylgalactosamine is added to it, and in group B, D-galactose, giving two distinct trisaccharides; group O has no additional sugar, and AB carries both. [[K1 s. 350]]</p>
    <p>The immune system makes antibodies against foreign fragments presented by antigen-presenting cells (Chapter 75). There are two routes to an antibody against a red cell antigen: exposure to foreign red cells (transfusion, placental abruption), or environmental antigens (food, bacteria) that are chemically similar to the foreign red cell antigen, that is, cross-reaction. [[K1 s. 350]]</p>
    <p>ABO antibodies arise by the second route: they are absent at birth, appear in the plasma from about 6 months of age, and each person makes antibodies against the antigens they do not carry. These antibodies are <b>IgM</b> and cannot cross the placenta; if they could, the red cells of every foetus whose ABO group differed from the mother's would be attacked. [[K1 s. 350–351]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d73-rh">
  <h2>The Rh system and Rh disease</h2>
  <p class="intro">Rh is the second most important system in transfusion; it differs from ABO in that anti-D forms only after exposure to RhD positive blood, and is an IgG that crosses the placenta. [[K1 s. 350–351]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>RhD negative mother, RhD positive foetus: step by step</h3></div>
    <div data-viz="f73_rh"></div>
    <p class="viz-cap" aria-live="polite"><b>1/5 · First pregnancy.</b> The mother is RhD negative and the foetus RhD positive; the mother has no anti-D. Press the forward button. [[K1 s. 351]]</p>
    <p class="viz-foot">Schematic; cell and antibody numbers are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>It is named after the Rhesus monkey, whose blood was used in its discovery. So far 50 Rh antigens have been found; the most important are D, C, c, E and e. "Rh positive", "Rh factor positive" or "RhD positive" all refer to the <b>D antigen</b>: a large 30 kDa membrane protein thought to be a subunit of an ammonia transporter. About 85% of the UK population is RhD positive. [[K1 s. 350]]</p>
    <p>The 15% who are RhD negative do not make the antibody spontaneously. Anti-D is acquired in two ways: RhD positive blood given to an RhD negative patient, or <b>foetal–maternal haemorrhage</b> (delivery, miscarriage, trauma, placental abruption). These antibodies are usually IgG and cross the placenta. [[K1 s. 351]]</p>
    <p><b>Clinical importance.</b> Anti-D IgG attacks the red cells of an RhD positive foetus in the same or a later pregnancy: severe anaemia develops in the foetus, and if it survives to delivery, haemolytic disease of the newborn (Rh disease) results. An RhD negative mother is given parenteral anti-RhD immunoglobulin once or twice in pregnancy and at delivery; this IgG binds foetal red cells that have entered the maternal circulation and prevents sensitisation. [[K1 s. 351]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d73-uyum">
  <h2>Haemolytic reaction, universal donor and crossmatching</h2>
  <p class="intro">A haemolytic transfusion reaction occurs when the recipient's plasma contains antibodies against donor red cell antigens. [[K1 s. 351]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Match the donor and the recipient</h3></div>
    <div data-viz="f73_uyum"></div>
    <p class="viz-cap" aria-live="polite"><b>O RhD negative → A RhD positive.</b> The donor red cell carries only the H antigen; the recipient's anti-B finds no target to bind: compatible. Change the donor and the recipient. [[K1 s. 351–352]]</p>
    <p class="viz-foot">Schematic; only ABO and RhD are shown. Minor group incompatibilities are not in this model; in reality a full crossmatch is needed.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>In the early days of transfusion many patients died from incompatible blood; the cause was understood once the ABO system was discovered. The recipient's antibodies coat the donor red cells, the antibody–antigen complex activates complement, and the donor red cells are haemolysed. [[K1 s. 351]]</p>
    <p><b>Early (immediate) haemolytic reaction:</b> ABO incompatibility causes rapid <b>intravascular</b> haemolysis; its severity depends on the antibody titre. Urticaria, flushing, chest pain, dyspnoea, jaundice, tachycardia, shock, haemoglobinuria and DIC may occur. RhD incompatible blood, by contrast, more often causes milder, <b>extravascular</b> haemolysis. [[K1 s. 351]]</p>
    <p><b>Delayed haemolytic reaction:</b> caused by minor RhD antigens and minor systems, it appears 7–21 days after transfusion and is difficult to prevent. A previous exposure leaves an antibody at a titre too low to detect in the laboratory; when incompatible blood is given, a secondary response begins, and because new IgG production takes time, the haemolysis is delayed. [[K1 s. 351–352]]</p>
    <p><b>The universal donor is O RhD negative:</b> the red cell carries only the H antigen and is safe for a recipient with anti-A/anti-B; being RhD negative, it is also safe for a recipient with anti-D. In emergencies when there is no time to determine the group (trauma, ruptured aortic aneurysm, obstetric haemorrhage), O negative blood is considered safe; however, minor group reactions can still occur, and a full crossmatch is needed for complete compatibility. <b>The universal recipient is AB RhD positive</b> and is of academic rather than clinical interest: because its red cells carry A, B and D, the plasma contains no anti-A, anti-B or anti-D. Minor antigens may still be incompatible, so a crossmatch is needed. [[K1 s. 352]]</p>
    <p><b>Crossmatching</b> is the compatibility test of donor and recipient blood. <b>Major</b>: recipient serum is mixed with donor red cells, testing the recipient's antibodies against donor antigens; if the red cells agglutinate, the blood is incompatible. <b>Minor</b>: recipient red cells are mixed with donor plasma; it is not done routinely because red cells are now given as packed cells containing a negligible amount of plasma. [[K1 s. 352]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d73-urun">
  <h2>Blood products and storage</h2>
  <p class="intro">The three main products are packed red cells, fresh frozen plasma (FFP) and platelets; each has a different storage temperature and shelf life. [[K1 s. 352–353]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>How red cells change during refrigerated storage</h3></div>
    <div data-viz="f73_saklama"></div>
    <p class="viz-cap" aria-live="polite"><b>Day 28.</b> The K⁺ in the bag has reached 30 mmol/L; ATP and 2,3-DPG have fallen, and some red cells have become spherical. Change the day. [[K1 s. 352]]</p>
    <p class="viz-foot">The curves, the starting K⁺ value and the proportion of red cells that become spherical are schematic; the book gives no value for the dashed K⁺ extension. From the book: 4 °C, 42-day shelf life, K⁺ 30 mmol/L on day 28, 24 hours for 2,3-DPG to return to normal after transfusion.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Because 2,3-DPG is low in packed red cells, their O₂ affinity is higher than that of native blood and O₂ release to the tissues is impaired (Chapter 8); the clinical significance of this is debated. Red cells that become spherical have a shorter lifespan. [[K1 s. 352]]</p>
  </div>
  <div class="tbl-wrap" style="margin-top:14px"><table class="tbl">
    <thead><tr><th>Product</th><th>Preparation</th><th>Storage · shelf life</th><th>Use and notes</th></tr></thead>
    <tbody>
      <tr><td><b>Packed red cells</b></td><td>Whole blood is centrifuged and the plasma removed; the red cells are suspended in the minimum of fluid (Hct &gt;75%); citrate, adenine and glucose are added</td><td>4 °C · 42 days</td><td>Plasma is negligible, so a minor crossmatch is not required</td></tr>
      <tr><td><b>FFP</b></td><td>The separated plasma is cooled to –30 °C within 8 hours of donation</td><td>–30 °C · 1 year</td><td>Replaces clotting factors; must be blood group compatible</td></tr>
      <tr><td><b>Cryoprecipitate</b></td><td>FFP is frozen to –70 °C, thawed and centrifuged, and the precipitate is collected</td><td>—</td><td>Rich in F VIII, F XIII, fibrinogen and vWF; factor deficiencies, hypofibrinogenaemia</td></tr>
      <tr><td><b>F VIII concentrate</b></td><td>From FFP, freeze-dried; also contains a little fibrinogen</td><td>—</td><td>Haemophilia A</td></tr>
      <tr><td><b>F IX concentrate</b></td><td>From FFP, freeze-dried; also contains a little F II, VII and X</td><td>—</td><td>F IX deficiency (Christmas disease)</td></tr>
      <tr><td><b>Platelet concentrate</b></td><td>Pooled from the whole blood of several donors or collected from a single donor by apheresis; irradiated with ultraviolet light to reduce transmission of infection</td><td>Room temperature · 5 days (rapidly loses function at 4 °C)</td><td>Can be given without crossmatching; the count rises more if ABO-specific platelets are given</td></tr>
    </tbody>
  </table></div>
</section>

<section class="wrap blk ders-sec" id="d73-komp">
  <h2>Other serious complications of transfusion</h2>
  <p class="intro">Complications range from mild to fatal and fall into two groups: immunological and non-immunological (infectious or non-infectious). [[K1 s. 353]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Map of complications: who attacks whom?</h3></div>
    <div data-viz="f73_komp"></div>
    <p class="viz-cap" aria-live="polite"><b>Choose a complication above.</b> The boxes show the mechanism and the target. [[K1 s. 353]]</p>
    <p class="viz-foot">Classification scheme; the thickness of the arrows does not indicate frequency.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Immunological.</b> In addition to haemolytic reactions: a <b>febrile non-haemolytic reaction</b> is the reaction of recipient antibodies with the small number of leucocytes in the donor blood; complement is activated and cytokines are released. Since universal leucocyte depletion it is rare and usually mild, but fever is also an early sign of the life-threatening immediate haemolytic reaction. In an <b>allergic reaction</b>, foreign protein in the donor blood reacts with the recipient's IgE; it is mostly mild (urticaria, itching). [[K1 s. 353]]</p>
    <p><b>TRALI</b> (transfusion-related acute lung injury) is the most common cause of death after transfusion. In immune TRALI, antibodies in the donor blood attack the recipient's tissues; in non-immune TRALI, reactive lipids released from the donor red cell membrane activate neutrophils. The result is a spectrum of lung disease indistinguishable from ARDS. In <b>graft-versus-host disease</b>, donor T lymphocytes attack the tissues of an immunosuppressed recipient; since leucocyte depletion it is rare but very severe, and high-risk patients need irradiated blood. [[K1 s. 353]]</p>
    <p><b>Non-immunological.</b> <b>Septicaemia:</b> bacterial contamination; the risk is highest with platelets stored at room temperature, because bacteria can grow in them. <b>Transmission of infection:</b> hepatitis B and C, HIV, CMV, malaria, prion disease. Donors are screened by questionnaire and serology; in the early stage of infection, before antibody has formed, serology remains negative and, rarely, transmission occurs. There is no serological test for prions, and screening relies on the questionnaire alone; the risk has fallen with leucocyte depletion. [[K1 s. 353]]</p>
    <p><b>TACO</b> (transfusion-associated circulatory overload): rapid transfusion causes left ventricular failure in a predisposed patient (heart or renal failure, old age, hypoalbuminaemia); furosemide often accompanies transfusion in these patients. The resulting dyspnoea can be mistaken for a sign of TRALI. <b>Iron overload:</b> the body has no way of excreting excess iron; only absorption is regulated. In patients who are transfused often (thalassaemia, sickle cell disease), haemosiderosis develops; iron accumulates in the liver, heart and endocrine organs and causes damage. [[K1 s. 353]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Atlas note.</b> In UK haemovigilance reports (SHOT), TACO has been reported in recent years as the leading cause of transfusion-related death. The exam may also expect the book's wording (TRALI); know both.</div>
</section>

<section class="wrap blk ders-sec" id="d73-salvage">
  <h2>Allogeneic and autologous transfusion: cell salvage</h2>
  <p class="intro">In allogeneic transfusion, donor blood (usually packed red cells) is given IV to the recipient; in autologous transfusion, blood taken from the patient is returned to the same patient when needed. [[K1 s. 351]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From the surgical field to the vein: the cell salvage cycle</h3></div>
    <div data-viz="f73_salvage"></div>
    <p class="viz-cap" aria-live="polite"><b>1/5 · Collection.</b> Blood spilled into the surgical field is aspirated and collected in a reservoir. Press the forward button. [[K1 s. 353–354]]</p>
    <p class="viz-foot">Schematic; the process steps vary with the device. Shown here are the book's example sequence (centrifugation, washing, normal saline) and the leucocyte depletion filter the book recommends for obstetric and cancer surgery.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Autologous methods: intraoperative cell salvage, preoperative autologous blood donation and acute normovolaemic haemodilution. <b>Cell salvage</b> collects, processes, stores and returns the patient's blood; it reduces the need for allogeneic transfusion and all its risks. It is generally performed during surgery. [[K1 s. 351, 353–354]]</p>
    <p><b>Advantages:</b> it is cost-effective; it does not carry the risks of infection and immune reactions; some Jehovah's Witnesses accept it. <b>Disadvantages:</b> electrolyte disturbances, especially in massive transfusion; clotting factors are lost during processing, and dilutional coagulopathy may develop. In obstetric haemorrhage, amniotic fluid that washing does not fully clear may be returned and trigger amniotic fluid embolism; in cancer surgery, aspirated tumour cells may be returned. In both situations a leucocyte depletion filter markedly reduces the risk; in obstetrics, use with this filter is now considered safe. [[K1 s. 354]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Atlas note (book error).</b> The book states that cell salvage is more cost-effective than "autologous transfusion" and does not carry the risks of "autologous transfusion". Cell salvage is itself autologous; the comparison is with <b>allogeneic</b> transfusion.</div>
</section>

<section class="wrap blk ders-sec" id="d73-masif">
  <h2>Massive transfusion and its additional complications</h2>
  <p class="intro">Massive transfusion is the administration of more than the circulating blood volume of stored blood in 24 hours, or more than half the circulating volume in 4 hours (other similar definitions exist). [[K1 s. 354]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>As the volume given increases: five additional problems</h3></div>
    <div data-viz="f73_masif"></div>
    <p class="viz-cap" aria-live="polite"><b>1 × circulating volume, no warming and no Ca²⁺.</b> Core temperature falls, factors and platelets are diluted, ionised Ca²⁺ decreases, and K⁺ and lactate rise. Change the volume and the measures. [[K1 s. 354]]</p>
    <p class="viz-foot">Qualitative model; indicator levels and the ECG tracing are representative. Volume alone does not make the diagnosis of massive transfusion; duration is also needed. Numbers from the book: unit pH ≈ 6.8, 10 mL of 10% CaCl₂ for treatment, red cells stored at 4 °C.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>All the risks of a single unit persist, and five problems are added. <b>Hypothermia:</b> many cold units lower the core temperature by conduction; it brings coagulopathy, arrhythmia, reduced tissue oxygenation from the leftward shift of the dissociation curve, and a worse outcome. Warming all blood and fluids and actively warming the patient (e.g. with a warm air blanket) reduces the risk. [[K1 s. 354]]</p>
    <p><b>Dilutional coagulopathy:</b> red cells and crystalloid dilute the plasma components, above all the clotting factors and platelets; haemostasis becomes impossible, and bleeding and the need for products increase. Aggressive and pre-emptive replacement with FFP, cryoprecipitate and platelets is required. [[K1 s. 354]]</p>
    <p><b>Hypocalcaemia:</b> the anticoagulant citrate prevents the stored product from clotting by chelating Ca²⁺; it is present in small amounts in packed red cells and in much larger amounts in FFP and platelets. In massive transfusion, citrate in the circulation causes severe hypocalcaemia: hypotension, bradycardia, flattened ST segment, prolonged QT interval. Treatment is 10 mL of 10% calcium chloride. <b>Hyperkalaemia:</b> K⁺ that leaks out of the red cells during storage returns into the cells after transfusion; in acidosis or hypothermia this return is impaired. <b>Acidosis:</b> the pH of the unit is ≈ 6.8, because of lactate from anaerobic metabolism during storage; the liver usually clears the additional lactate quickly. [[K1 s. 354]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d73-ikame">
  <h2>An alternative to blood for oxygen transport: blood substitutes</h2>
  <p class="intro">The O₂-carrying solutions in clinical trials are of two classes: haemoglobin-based and perfluorocarbon-based carriers. [[K1 s. 355]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The two substitute classes and how they load O₂</h3></div>
    <div data-viz="f73_ikame"></div>
    <p class="viz-cap" aria-live="polite"><b>Hb-based carrier.</b> Pure Hb damages the renal tubules; it is therefore cross-linked, polymerised or encapsulated. Choose the other class. [[K1 s. 355]]</p>
    <p class="viz-foot">Particles and curves are schematic; the carriers are not shown with equal capacity, and it is not claimed that substitutes are free of risk or cost. Atlas note: O₂ dissolved in perfluorocarbon rises linearly with PO₂, and there is no sigmoid dissociation curve as for Hb.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Perfluorocarbons are artificial substances that dissolve large amounts of gases, including O₂ and CO₂; because they are hydrophobic, they are prepared as an emulsion in order to mix with blood, and they do not have the complex dissociation kinetics of Hb. Advantages of substitutes: blood is expensive and has immune and non-immune complications; human blood must be kept cool, whereas substitutes can be stored much longer and kept at room temperature (attractive for military trauma); they are likely to be acceptable to Jehovah's Witnesses. [[K1 s. 355]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Atlas note (book inconsistency).</b> On this page the book states that human blood can be stored for only 30 days; in the same chapter the shelf life of packed red cells is given as 42 days. Use 42 days for the exam. [[K1 s. 352, 355]]</div>
</section>

<section class="wrap blk ders-sec" id="d73-p1">
  <h2>In Part I</h2>
  <p class="intro">Topics tested in MTF questions include the structure and frequencies of ABO antigens, the type (IgM / IgG) and development of the antibodies, Rh disease and its prevention, early and delayed haemolytic reactions, universal donor and recipient, major and minor crossmatch, storage conditions of the products, other complications and the additional problems of massive transfusion. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz73-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz73-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz73-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d73-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"You are giving O RhD negative blood to a bleeding trauma patient whose group is unknown. Why is it safe, and what risks remain? After eight units the patient became hypotensive and bradycardic: what cause would you suspect?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Antigens.</b> ≥30 systems; ABO (carbohydrate, H core + A: N-acetylgalactosamine, B: D-galactose) and Rh (D, a 30 kDa membrane protein). [[K1 s. 350]]</li>
    <li><b>Antibodies.</b> Anti-A/anti-B IgM, from 6 months of age, formed against environmental antigens; anti-D only after exposure, IgG, crosses the placenta. [[K1 s. 350–351]]</li>
    <li><b>Haemolysis.</b> Recipient antibody + donor antigen → complement → haemolysis. ABO: immediate intravascular; RhD: milder extravascular; minor systems: delayed at 7–21 days. [[K1 s. 351–352]]</li>
    <li><b>Universal donor.</b> O RhD negative: H antigen only, no D; safe in an emergency, but a full crossmatch is needed for minor incompatibility. Major = recipient serum + donor red cells. [[K1 s. 352]]</li>
    <li><b>Storage.</b> 4 °C, 42 days, Hct &gt;75%; K⁺ 30 mmol/L on day 28, 2,3-DPG low (affinity ↑, recovers in 24 hours), pH ≈ 6.8. [[K1 s. 352, 354]]</li>
    <li><b>Massive transfusion.</b> Definition (one blood volume in 24 hours or half of it in 4 hours); hypothermia, dilutional coagulopathy, hypocalcaemia, hyperkalaemia, acidosis. [[K1 s. 354]]</li>
    <li><b>Case.</b> Hypotension + bradycardia: citrate-related hypocalcaemia (flat ST segment, prolonged QT interval) → 10 mL of 10% CaCl₂; also check K⁺, temperature and clotting, and give FFP/cryoprecipitate/platelets pre-emptively. [[K1 s. 354]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Draw four red cells (O, A, B, AB), mark the H, A and B sugars on their membranes, and write the plasma antibody under each. Next to them add the major crossmatch tube (recipient serum + donor red cells → agglutination yes/no). Below, show the five additional problems of massive transfusion with an arrow diagram. [[K1 s. 350–354]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why does anti-A not cross the placenta? How is Rh disease prevented? Who is the universal recipient? Why is the minor crossmatch not done? Why are platelets stored at room temperature? How are TRALI and TACO distinguished? What are the disadvantages of cell salvage? All the answers are in the sections above. [[K1 s. 350–355]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d73-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>ABO antigens are carbohydrates (H core; in the UK O 44%, A 42%, B 10%, AB 4%); anti-A/anti-B IgM forms spontaneously from 6 months of age and does not cross the placenta. [[K1 s. 350–351]]</li>
    <li>85% of the population is RhD positive. Anti-D is an IgG antibody that develops only after exposure; Rh disease is prevented by anti-RhD immunoglobulin given in pregnancy and at delivery. [[K1 s. 350–351]]</li>
    <li>ABO incompatibility causes immediate intravascular haemolysis and RhD milder extravascular haemolysis; minor systems cause a delayed reaction at 7–21 days. [[K1 s. 351–352]]</li>
    <li>O RhD negative is the universal donor and AB RhD positive the universal recipient; for both, a crossmatch is needed for minor antigens. The major crossmatch tests recipient serum against donor red cells. [[K1 s. 352]]</li>
    <li>Red cells 4 °C / 42 days (K⁺ ↑, 2,3-DPG ↓), FFP –30 °C / 1 year, platelets room temperature / 5 days (highest risk of septicaemia). [[K1 s. 352–353]]</li>
    <li>Febrile reaction, allergy, TRALI and GVHD are immunological; septicaemia, transmission of infection, TACO and iron overload are non-immunological. [[K1 s. 353]]</li>
    <li>Cell salvage is autologous and reduces allogeneic risks; the additional problems of massive transfusion are hypothermia, dilutional coagulopathy, citrate-related hypocalcaemia, hyperkalaemia and acidosis. [[K1 s. 353–354]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="73"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/72">← Chapter 72 · Haemostasis</a>
    <a href="#/dersler/fizyoloji/74">Next: Chapter 74 · Anaemia and polycythaemia →</a>
  </nav>
</section>`,
};
