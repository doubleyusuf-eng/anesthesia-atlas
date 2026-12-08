/* Kitap rehberi · bölüm bölüm deneme soruları, paket A (Codex): Part I bölüm 5–9 (Paper A) MTF + Part II bölüm 16–19 SOE.
   Sayfalar: SAYFALAR['rehber/sorular/NN']; sorular: VERI.sorular['htp-NN-k'].
   Bütün sorular bu atlas için yazılmıştır; kitaptaki hiçbir sorunun kökü, senaryosu ya da önermesi kullanılmaz. */
VERI.sorular = VERI.sorular || {};

VERI.sorular['htp-05-1'] = {
  no: 1, kagit: 'Paper A · Physiology',
  kok: 'In a lung model, gas enters both compartments. The blood inflow to one of the compartments is closed off. Tidal volume, respiratory rate and connecting tubes are kept constant.', kaynak: '[[K4 s. 72]]',
  onermeler: [
    { t: 'All of the gas delivered to the compartment whose blood inflow is cut off contributes to dead space ventilation.', d: true, n: 'The compartment is ventilated, but no blood arrives to take part in gas exchange. [[K4 s. 72]]' },
    { t: 'This change increases the internal volume of the conducting airways.', d: false, n: 'The part that was changed is the vascular bed. The geometry of the airway is preserved. [[K4 s. 72]]' },
    { t: 'The ventilation that takes part in gas exchange may fall while the minute ventilation of the model is unchanged.', d: true, n: 'A larger part of the gas delivered each minute goes to the unperfused area. [[K4 s. 72]]' },
    { t: 'Measuring the anatomical dead space alone shows the size of this change.', d: false, n: 'The change being sought is in the alveolar component. [[K4 s. 72]]' },
    { t: 'The unperfused compartment should be excluded from the calculation of physiological dead space.', d: false, n: 'The calculation includes both the conducting airways and unperfused alveoli. [[K4 s. 72]]' },
  ],
};

VERI.sorular['htp-05-2'] = {
  no: 2, kagit: 'Paper A · Physiology',
  kok: 'Two samples taken from the same blood are held at the same PO₂ on the sloping part of the oxygen dissociation curve. Only the second sample is warmed. Initially the pH and 2,3-DPG levels are equal, and they stay constant throughout the experiment.', kaynak: '[[K4 s. 75]]',
  onermeler: [
    { t: 'In the second sample, haemoglobin holds oxygen more tightly.', d: false, n: 'Warming reduces the affinity of haemoglobin for oxygen. [[K4 s. 75]]' },
    { t: 'The saturation of the second sample will be lower than that of the first.', d: true, n: 'On a right-shifted curve, the same PO₂ corresponds to a lower saturation. [[K4 s. 75]]' },
    { t: 'To bring both samples to the same saturation, the PO₂ of the warm sample must be lowered.', d: false, n: 'The warm sample needs a higher oxygen partial pressure to reach the same saturation. [[K4 s. 75]]' },
    { t: 'If the pH of the warmed sample were also lowered, these two effects would act in the same direction.', d: true, n: 'Both warming and acidification make it easier for oxygen to be released. [[K4 s. 75]]' },
    { t: 'Cooling the warm sample back to the starting temperature reverses the temperature-dependent shift, provided all other conditions remain constant.', d: true, n: 'When the temperature difference disappears, the difference between these two curves disappears too. [[K4 s. 75]]' },
  ],
};

VERI.sorular['htp-05-3'] = {
  no: 3, kagit: 'Paper A · Physiology',
  kok: 'In a recording from a heart with intact mitral and aortic valves, forward flow through the aortic valve has just ended. For a short time the ventricular pressure falls while the volume curve stays flat.', kaynak: '[[K4 s. 82]] [[K4 s. 84]]',
  onermeler: [
    { t: 'There is an interval between the end of forward flow and the start of mitral flow.', d: true, n: 'The relaxation phase that follows aortic valve closure lasts until the mitral valve opens. [[K4 s. 82]]' },
    { t: 'A constant volume in this interval is consistent with ongoing relaxation.', d: true, n: 'While the muscle relaxes, the closed valves prevent net blood entry into and exit from the ventricle. [[K4 s. 82]]' },
    { t: 'The flat segment marks the phase in which the atrium actively transfers blood to the ventricle.', d: false, n: 'Atrial contraction contributes at the end of filling, while the mitral valve is open. [[K4 s. 82]]' },
    { t: 'For the early filling that follows, the ventricular pressure must exceed the atrial pressure.', d: false, n: 'Blood passes from the atrium to the ventricle, from the side of higher pressure to the side of lower pressure. [[K4 s. 82]]' },
    { t: 'If the ventricle becomes stiff, the onset of atrial fibrillation in the same patient may impair filling further.', d: true, n: 'With low compliance, the atrial contribution in late diastole becomes important. [[K4 s. 82]]' },
  ],
};

VERI.sorular['htp-05-4'] = {
  no: 4, kagit: 'Paper A · Physiology',
  kok: 'In a circulation model, the same flow passes through two vascular beds. The pressure difference between the inlet and outlet of bed X is twice that of bed Y.', kaynak: '[[K4 s. 86]] [[K4 s. 163]]',
  onermeler: [
    { t: 'The resistance of bed X is twice that of bed Y.', d: true, n: 'Resistance is the pressure difference divided by flow. The denominator is the same for the two beds. [[K4 s. 163]]' },
    { t: 'Since the flow is equal, the resistance of the two beds is equal.', d: false, n: 'The pathway that needs a larger pressure difference for the same flow has the higher resistance. [[K4 s. 163]]' },
    { t: 'Comparing only the inlet pressures, without knowing the outlet pressures, gives the same calculation.', d: false, n: 'What determines flow is the difference between the two ends. [[K4 s. 163]]' },
    { t: 'If the resistance of bed Y is constant and the pressure difference doubles, its flow also doubles.', d: true, n: 'At the same resistance, flow is proportional to the applied pressure difference. [[K4 s. 163]]' },
    { t: 'The normal pulmonary circulation corresponds to the high-resistance bed in the model, compared with the systemic circulation.', d: false, n: 'The pulmonary circulation carries the cardiac output with a smaller pressure difference. [[K4 s. 86]]' },
  ],
};

VERI.sorular['htp-05-5'] = {
  no: 5, kagit: 'Paper A · Physiology',
  kok: 'In a volunteer breathing rapidly, the pH rises and spasm begins in the hands. The laboratory at first reports only the total plasma calcium.', kaynak: '[[K4 s. 96]] [[K4 s. 395–396]]',
  onermeler: [
    { t: 'If the total calcium concentration has not fallen, calcium-related spasm can be ruled out.', d: false, n: 'The total value does not show the bound and free fractions separately. [[K4 s. 395]]' },
    { t: 'The measured ionised calcium concentration correlates more directly with the symptoms.', d: true, n: 'Free calcium is the physiologically active fraction in excitable tissues. [[K4 s. 395–396]]' },
    { t: 'When the pH rises, the negative charges on proteins that can bind calcium increase.', d: true, n: 'The loss of protons from proteins opens up more binding sites. [[K4 s. 96]]' },
    { t: 'For this mechanism to operate, the body\'s calcium stores must first be depleted.', d: false, n: 'Shifting between the free and bound pools is enough on its own. [[K4 s. 96]]' },
    { t: 'A decrease in ionised calcium causes spasm by making nerve and muscle harder to excite.', d: false, n: 'When free calcium falls, excitability increases and tetany may develop. [[K4 s. 96]]' },
  ],
};

VERI.sorular['htp-06-1'] = {
  no: 1, kagit: 'Paper A · Pharmacology',
  kok: 'The syringe of an infusion pump running at steady state is being changed. In the new solution, the same drug is twice as concentrated. The aim is to maintain the amount of drug delivered per unit time.', kaynak: '[[K4 s. 128]]',
  onermeler: [
    { t: 'It is sufficient to leave the pump’s volumetric flow rate unchanged.', d: false, n: 'Each millilitre now contains twice as much drug, so the mass of drug delivered per unit time increases. [[K4 s. 128]]' },
    { t: 'Halving the volumetric flow rate maintains the original drug delivery rate by mass.', d: true, n: 'Doubling the concentration and halving the volumetric flow rate leaves their product unchanged. [[K4 s. 128]]' },
    { t: 'The pump’s mL/h display alone indicates the mass of drug delivered.', d: false, n: 'The calculation of mass also needs the concentration of the solution and the duration of administration. [[K4 s. 128]]' },
    { t: 'Just before the change, the elimination rate equals the input rate of the drug.', d: true, n: 'At steady state, the total amount in the body does not increase with time. [[K4 s. 128]]' },
    { t: 'To deliver the same mass in the same time, the same volume must be used from the new syringe as from the old one.', d: false, n: 'When the concentration doubles, the same mass is contained in half the volume. [[K4 s. 128]]' },
  ],
};

VERI.sorular['htp-06-2'] = {
  no: 2, kagit: 'Paper A · Pharmacology',
  kok: 'In an experiment, the same local anaesthetic is applied to two identical nerve fibres. With the drug concentration and ambient pH constant, one fibre is stimulated frequently and the other infrequently.', kaynak: '[[K4 s. 129]] [[K4 s. 403]]',
  onermeler: [
    { t: 'The block is expected to develop faster in the frequently stimulated fibre.', d: true, n: 'Repeated channel openings make it easier for the drug to reach its binding site. [[K4 s. 129]]' },
    { t: 'To explain this difference, one must assume that stimulation frequency changes the pKa of the drug.', d: false, n: 'Use-dependent block occurs even when the acid dissociation constant of the drug stays the same. [[K4 s. 129]]' },
    { t: 'Once the drug has reached the inside of the cell, its charged form can act from the inner face of the channel.', d: true, n: 'Crossing the membrane and binding within the channel are separate steps. [[K4 s. 129]]' },
    { t: 'If the experiment is repeated in an acidic medium, the fraction of drug able to cross the membrane falls in both fibres.', d: true, n: 'Protonation of a weak base reduces the uncharged fraction. [[K4 s. 403]]' },
    { t: 'Stimulating the fibres at the same frequency removes the effect of the ambient pH on the distribution of the drug.', d: false, n: 'The ionisation equilibrium is determined by the pH and the pKa. [[K4 s. 403]]' },
  ],
};

VERI.sorular['htp-06-3'] = {
  no: 3, kagit: 'Paper A · Pharmacology',
  kok: 'In a person taking clopidogrel, the active drug metabolite falls after omeprazole is started. The team links the laboratory finding to targets on the platelet.', kaynak: '[[K4 s. 131]]',
  onermeler: [
    { t: 'The first step explaining the finding is that omeprazole occupies the platelet P2Y₁₂ receptor.', d: false, n: 'Omeprazole inhibits CYP2C19, which takes part in the activation of clopidogrel. [[K4 s. 131]]' },
    { t: 'Giving the same amount of clopidogrel does not guarantee that the amount of active metabolite will stay the same.', d: true, n: 'If the conversion of the prodrug slows, exposure to the active product may fall. [[K4 s. 131]]' },
    { t: 'This interaction affects a step before the active molecule is formed.', d: true, n: 'The site of the interaction is the metabolic conversion upstream of the platelet receptor. [[K4 s. 131]]' },
    { t: 'To show the target of aspirin on the platelet, the P2Y₁₂ receptor must be marked.', d: false, n: 'Aspirin irreversibly inactivates platelet cyclo-oxygenase. [[K4 s. 131]]' },
    { t: 'When classified by target, ticagrelor and prasugrel fall under the same heading.', d: true, n: 'Both block ADP-mediated P2Y₁₂ signalling. [[K4 s. 131]]' },
  ],
};

VERI.sorular['htp-06-4'] = {
  no: 4, kagit: 'Paper A · Pharmacology',
  kok: 'During follow-up of a patient started on a thiazide, plasma potassium falls while uric acid rises. A nephron diagram is being prepared for these two changes.', kaynak: '[[K4 s. 134]]',
  onermeler: [
    { t: 'The first change, in sodium and chloride reabsorption, should be marked on the early part of the distal convoluted tubule.', d: true, n: 'The transport directly affected by the thiazide is in this segment. [[K4 s. 134]]' },
    { t: 'Reabsorption of the sodium that reaches more distal parts helps explain the potassium loss.', d: true, n: 'Distal sodium transport may be accompanied by increased potassium secretion. [[K4 s. 134]]' },
    { t: 'Increased secretion of urate into the tubular lumen explains the rise in plasma urate.', d: false, n: 'Competition with the thiazide for tubular secretion reduces renal urate clearance. [[K4 s. 134]]' },
    { t: 'In this patient, the rise in uric acid reduces the tendency to gout.', d: false, n: 'Urate accumulation predisposes to a gout attack. [[K4 s. 134]]' },
    { t: 'A rise in glucose may also be consistent with the metabolic effects of the same drug.', d: true, n: 'Thiazides may reduce insulin release. [[K4 s. 134]]' },
  ],
};

VERI.sorular['htp-06-5'] = {
  no: 5, kagit: 'Paper A · Pharmacology',
  kok: 'In a heart preparation, contractile force increases after dobutamine is given. The experimental report assesses separately the observation in the heart and the vascular response expected in the whole organism.', kaynak: '[[K4 s. 119]]',
  onermeler: [
    { t: 'The observation in the heart can be explained by direct adrenergic receptor stimulation.', d: true, n: 'β₁ stimulation predominates in the positive inotropic effect of dobutamine. [[K4 s. 119]]' },
    { t: 'A stronger contraction predicts a fall in the oxygen requirement of the myocardium.', d: false, n: 'Increased contractility raises the oxygen consumption of the heart. [[K4 s. 119]]' },
    { t: 'The increase in force in the isolated heart also shows that systemic vascular resistance has risen.', d: false, n: 'This set-up does not measure the systemic vascular bed. The β₂ effect of dobutamine may reduce vascular resistance. [[K4 s. 119]]' },
    { t: 'The β₂ response in vascular smooth muscle can occur at the same time as the inotropic response in the heart.', d: true, n: 'The same molecule stimulating receptors in different tissues explains this coexistence. [[K4 s. 119]]' },
    { t: 'It is enough to attribute the end of the drug\'s effect solely to its excretion unchanged in the urine.', d: false, n: 'Dobutamine is a catecholamine and is rapidly metabolised by COMT. [[K4 s. 119]]' },
  ],
};

VERI.sorular['htp-07-1'] = {
  no: 1, kagit: 'Paper A · Anatomy',
  kok: 'In an orbit model, the eyeball is elongated backwards. The orbital rim and the optic canal stay in place. The team also marks the sensation and movement of the eyelid on the same model.', kaynak: '[[K4 s. 142]]',
  onermeler: [
    { t: 'The same external bony dimensions do not show that the eyeball has the same axial length.', d: true, n: 'In myopia the globe may be elongated. The bony margin and the posterior surface of the globe are separate references. [[K4 s. 142]]' },
    { t: 'Choosing a shorter needle reduces the likelihood of perforation to zero in an elongated eyeball.', d: false, n: 'Using a shorter needle may reduce the risk. The shape and position of the globe still matter. [[K4 s. 142]]' },
    { t: 'The sheath of the optic nerve provides an anatomical route for the central effects of an injection within the orbit.', d: true, n: 'The meninges around the optic nerve are continuous with the coverings inside the skull. [[K4 s. 142]]' },
    { t: 'The supraorbital nerve, which carries sensation from the upper lid, also provides active closure of the lid.', d: false, n: 'The motor nerve of the muscle that closes the lid is the facial nerve. [[K4 s. 142]]' },
    { t: 'Someone advancing towards the optic canal in the model approaches the base of the pyramid.', d: false, n: 'The wide base of the orbit is in front and its apex is behind. [[K4 s. 142]]' },
  ],
};

VERI.sorular['htp-07-2'] = {
  no: 2, kagit: 'Paper A · Anatomy',
  kok: 'On a coronary angiogram, the posterior interventricular branch is seen to arise from the circumflex artery. The trainee also draws the venous return on the arterial map.', kaynak: '[[K4 s. 147]]',
  onermeler: [
    { t: 'This finding indicates right coronary dominance.', d: false, n: 'Because the posterior interventricular branch arises from the left coronary system, this heart is left dominant. [[K4 s. 147]]' },
    { t: 'Measuring vessel diameters is not necessary when determining dominance.', d: true, n: 'What is decisive is the origin of the relevant branch. [[K4 s. 147]]' },
    { t: 'Seeing connections between the arteries proves that an acute occlusion will not cause ischaemia.', d: false, n: 'Collaterals may develop in chronic stenosis. In sudden occlusion, the protection may be inadequate. [[K4 s. 147]]' },
    { t: 'The coronary sinus should be placed on the venous side of the map.', d: true, n: 'Most of the venous blood returning from the myocardium is collected here. [[K4 s. 147]]' },
    { t: 'On the map, arrows may be drawn from some small cardiac veins directly into the heart chambers.', d: true, n: 'The Thebesian veins may drain without passing through the coronary sinus. [[K4 s. 147]]' },
  ],
};

VERI.sorular['htp-07-3'] = {
  no: 3, kagit: 'Paper A · Anatomy',
  kok: 'After liver transplantation, portal flow continues while hepatic arterial flow is lost. The ultrasound findings and the biliary damage that develops later are assessed together.', kaynak: '[[K4 s. 148]]',
  onermeler: [
    { t: 'Seeing flow in the portal vein does not confirm the arterial supply of the bile ducts.', d: true, n: 'The bile ducts receive their blood from branches of the hepatic artery. [[K4 s. 148]]' },
    { t: 'Blood from the portal vein helps meet the liver’s oxygen requirement.', d: true, n: 'The oxygen supply of the parenchyma is provided jointly by portal flow and the hepatic artery. [[K4 s. 148]]' },
    { t: 'The hepatic vein end of a portosystemic shunt brings arterial blood to the liver.', d: false, n: 'The hepatic vein is the outflow route into the systemic venous return. [[K4 s. 148]]' },
    { t: 'If portal pressure rises, venous dilatation in the lower oesophagus is unrelated to this circulation.', d: false, n: 'The portosystemic connections here may dilate at high portal pressure. [[K4 s. 148]]' },
    { t: 'The dilated veins around the umbilicus and in the lower oesophagus may have a common haemodynamic explanation.', d: true, n: 'In both regions there are communicating pathways between portal and systemic veins. [[K4 s. 148]]' },
  ],
};

VERI.sorular['htp-07-4'] = {
  no: 4, kagit: 'Paper A · Anatomy',
  kok: 'In a patient whose eye movements are impaired after an infection around the orbit, the cavernous sinus is being examined. The radiologist also points out an arterial lumen on the same section.', kaynak: '[[K4 s. 149]]',
  onermeler: [
    { t: 'Seeing an arterial lumen proves that the cavernous sinus has been wrongly identified.', d: false, n: 'The internal carotid artery runs through this venous structure. [[K4 s. 149]]' },
    { t: 'The orbital veins form a route by which infection can reach this region.', d: true, n: 'The connections of the ophthalmic veins allow blood and infection to reach the cavernous sinus. [[K4 s. 149]]' },
    { t: 'The impaired eye movements may be accompanied by sensory loss in the forehead.', d: true, n: 'Next to the cavernous sinus, both the nerves involved in eye movements and the trigeminal branches may be affected. [[K4 s. 149]]' },
    { t: 'The artery within the cavernous sinus should be labelled as the basilar artery.', d: false, n: 'The internal carotid artery runs through the cavernous sinus. The basilar artery is part of the posterior circulation. [[K4 s. 149]]' },
    { t: 'The main route for blood from the dural sinuses to leave the skull is the internal carotid artery.', d: false, n: 'Venous blood returns by the jugular route. The carotid provides arterial inflow. [[K4 s. 149]]' },
  ],
};

VERI.sorular['htp-07-5'] = {
  no: 5, kagit: 'Paper A · Anatomy',
  kok: 'A transverse ultrasound section is taken in the groin, just below the inguinal ligament. The probe is then slid towards the apex of the femoral triangle. Directions in the image are defined relative to the patient.', kaynak: '[[K4 s. 150–151]]',
  onermeler: [
    { t: 'In the first section, the large vessel immediately medial to the femoral artery is consistent with the femoral vein.', d: true, n: 'In the upper part of the triangle, the vein lies on the medial side of the artery. [[K4 s. 150]]' },
    { t: 'In the upper section, the femoral nerve seen lateral to the artery lies in the same femoral sheath as the vessels.', d: false, n: 'The proximal vessels lie within the sheath. The femoral nerve runs outside it. [[K4 s. 150]]' },
    { t: 'At the apex of the triangle, the position of the vein relative to the artery should stay the same as in the first section.', d: false, n: 'Towards the apex, the vein passes behind the artery. [[K4 s. 150]]' },
    { t: 'There is an anatomical link between the femoral nerve in the first section and sensation of the medial border of the foot.', d: true, n: 'The saphenous nerve is a sensory branch of the femoral nerve and reaches the medial foot. [[K4 s. 151]]' },
    { t: 'Nerve compression at the neck of the fibula means direct compression of the trunk of the femoral nerve in this section.', d: false, n: 'The nerve that winds around the neck of the fibula is the common peroneal nerve. [[K4 s. 151]]' },
  ],
};

VERI.sorular['htp-08-1'] = {
  no: 1, kagit: 'Paper A · Physics',
  kok: 'In a pump experiment, the same fluid is passed through two straight, rigid tubes. The flow is laminar. The second tube is twice as long as the first and has twice the internal radius. The pressure differences between the ends are the same.', kaynak: '[[K4 s. 163–164]]',
  onermeler: [
    { t: 'Eight times the flow is expected in the second tube compared with the first.', d: true, n: 'The change in radius multiplies the flow by 16. The change in length divides this gain by two. [[K4 s. 163–164]]' },
    { t: 'The two geometric changes exactly cancel each other.', d: false, n: 'Length enters the equation to the first power and radius to the fourth power. [[K4 s. 163–164]]' },
    { t: 'The resistance of the second tube rises to eight times that of the first.', d: false, n: 'An eightfold increase in flow at an equal pressure difference means the resistance falls to one eighth. [[K4 s. 163–164]]' },
    { t: 'In the second tube, a smaller pressure difference is enough to obtain the flow of the first tube.', d: true, n: 'The pressure difference needed for the same flow is proportional to the resistance. [[K4 s. 163–164]]' },
    { t: 'If the viscosity is increased by the same proportion in both tubes, the ratio of their flows is preserved.', d: true, n: 'Viscosity reduces both flows by the same factor. [[K4 s. 163–164]]' },
  ],
};

VERI.sorular['htp-08-2'] = {
  no: 2, kagit: 'Paper A · Physics',
  kok: 'A hot metal model is used in a laboratory studying heat loss. The model is first placed on a cold surface and then suspended. The temperature of the surface is kept the same.', kaynak: '[[K4 s. 165]]',
  onermeler: [
    { t: 'While suspended, the model cannot transfer energy to the cold surface around it.', d: false, n: 'Even without contact in between, energy transfer by radiation continues. [[K4 s. 165]]' },
    { t: 'When the model is suspended, heat transfer from the model to the cold support by contact is interrupted.', d: true, n: 'Conduction requires physical contact between two surfaces. [[K4 s. 165]]' },
    { t: 'Increasing the speed of cool air passing over the model may increase heat loss by convection.', d: true, n: 'The moving air carries away the energy it takes from the model. [[K4 s. 165]]' },
    { t: 'Evaporation of water on the model gives the model heat.', d: false, n: 'The energy needed for the phase change is taken from the hot surface. [[K4 s. 165]]' },
    { t: 'When studying radiation, it makes sense to keep the temperature of the surrounding surfaces constant.', d: true, n: 'The net exchange of energy by radiation depends on the temperatures of the surfaces facing each other. [[K4 s. 165]]' },
  ],
};

VERI.sorular['htp-08-3'] = {
  no: 3, kagit: 'Paper A · Physics',
  kok: 'In a closed experimental vessel, the air is initially not saturated with water vapour. The volume of the vessel is constant. During cooling, no water is added from outside until the first water droplet is seen.', kaynak: '[[K4 s. 167]]',
  onermeler: [
    { t: 'Until the first condensation, the mass of vapour in the vessel stays the same.', d: true, n: 'In a closed vessel, before a phase change starts, water vapour is neither added nor removed. [[K4 s. 167]]' },
    { t: 'To find the relative humidity, it is enough to know only the mass of water vapour in the vessel.', d: false, n: 'The saturation capacity of the same volume at that temperature is also needed. [[K4 s. 167]]' },
    { t: 'The temperature at which the first droplet appears can be used to determine the dew point.', d: true, n: 'The onset of condensation on a cooled surface is the basis of the dew point method. [[K4 s. 167]]' },
    { t: 'When the first droplet forms, the air next to it has a lower relative humidity than at the start.', d: false, n: 'At the surface where condensation begins, the air has reached saturation. [[K4 s. 167]]' },
    { t: 'A rise in relative humidity proves that water has entered the experimental vessel from outside.', d: false, n: 'A fall in temperature alone brings the air closer to saturation. [[K4 s. 167]]' },
  ],
};

VERI.sorular['htp-08-4'] = {
  no: 4, kagit: 'Paper A · Physics',
  kok: 'A technician is examining a flowmeter with a bobbin-shaped float inside a tapered tube. The gas name on the tube has worn off, but the scale is legible.', kaynak: '[[K4 s. 168]]',
  onermeler: [
    { t: 'The scale being legible proves that the device will give the correct value for oxygen.', d: false, n: 'Calibration is made according to the flow properties of a specific gas. [[K4 s. 168]]' },
    { t: 'As the float rises, the cross-section through which gas can pass around it increases.', d: true, n: 'The tube widens upwards. [[K4 s. 168]]' },
    { t: 'If the scale increases upwards, recording the lower edge of the bobbin gives a falsely high reading.', d: false, n: 'The reference is the top of the bobbin. Choosing the lower edge leads to a smaller value being recorded. [[K4 s. 168]]' },
    { t: 'When examining calibration, the same flow regime should not be assumed at low and high flow rates.', d: true, n: 'At low flow, laminar behaviour predominates, while at high flow turbulence becomes important. [[K4 s. 168]]' },
    { t: 'If the bobbin is stuck to the glass, its staying on the same line is reliable evidence that the flow has stayed constant.', d: false, n: 'The gauge follows flow only if the bobbin moves freely. A conductive coating in the tube limits static charging. [[K4 s. 168]]' },
  ],
};

VERI.sorular['htp-08-5'] = {
  no: 5, kagit: 'Paper A · Physics',
  kok: 'In a teaching demonstration, the team first uses bipolar forceps, then a monopolar active electrode with a large return plate. They draw the current path and show which contacts it passes through in each arrangement.', kaynak: '[[K4 s. 174]] [[K4 s. 177]]',
  onermeler: [
    { t: 'In the bipolar arrangement, the target tissue completes the circuit between the two forceps tips.', d: true, n: 'The tips provide both the outgoing and the return contact. [[K4 s. 174]]' },
    { t: 'The monopolar diagram should show the current path through the patient from the active tip to the return plate.', d: true, n: 'The current reaches the return electrode, far from the entry site, through the body. [[K4 s. 174]]' },
    { t: 'Partial detachment of the monopolar plate poses no thermal risk if the device keeps working.', d: false, n: 'Narrowing of the contact may concentrate the current over a smaller area and cause a burn. [[K4 s. 174]] [[K4 s. 177]]' },
    { t: 'A remote return plate is mandatory for bipolar forceps.', d: false, n: 'The return path is at the other tip of the forceps. [[K4 s. 174]]' },
    { t: 'In a monopolar circuit, assessing the skin contact of the plate is part of investigating a burn that develops away from the active tip.', d: true, n: 'Inadequate return contact may explain tissue damage at the plate site. [[K4 s. 174]]' },
  ],
};

VERI.sorular['htp-09-1'] = {
  no: 1, kagit: 'Paper A · Statistics',
  kok: 'In the data form of a recovery unit, the mask model used, the severity of shivering (none, mild, severe), the number of shivering episodes and the body temperature are recorded in separate columns.', kaynak: '[[K4 s. 189]]',
  onermeler: [
    { t: 'Numerical codes for mask models do not by themselves imply any ordering of the categories.', d: true, n: 'The codes are merely labels that distinguish the models from one another. [[K4 s. 189]]' },
    { t: 'Ordering severity from none to severe defines numerically the difference between mild and severe.', d: false, n: 'Ordinal categories indicate rank. The distance between categories is undefined. [[K4 s. 189]]' },
    { t: 'The number of episodes is a discrete variable.', d: true, n: 'Completed events are counted as whole numbers. [[K4 s. 189]]' },
    { t: 'A thermometer\'s rounding of the temperature does not change the continuous nature of the underlying temperature variable.', d: true, n: 'The resolution of the measuring instrument limits the digits that are recorded. [[K4 s. 189]]' },
    { t: 'The arithmetic mean of the codes for mild and severe shivering is necessarily a defined clinical class.', d: false, n: 'Numbers given to ordered codes do not form an equally spaced measurement. [[K4 s. 189]]' },
  ],
};

VERI.sorular['htp-09-2'] = {
  no: 2, kagit: 'Paper A · Statistics',
  kok: 'In a graph showing two independent samples, the error bars are stated to be the standard error of the mean. The second sample is four times as large as the first. The sample standard deviations in the two groups are equal.', kaynak: '[[K4 s. 186–187]] [[K4 s. 189]]',
  onermeler: [
    { t: 'The error bar of the second group should be the same length as that of the first group.', d: false, n: 'The standard error is found by dividing the standard deviation by the square root of the sample size. [[K4 s. 187]]' },
    { t: 'The standard error of the second group is half that of the first.', d: true, n: 'Multiplying the sample size by four doubles the denominator of the formula. [[K4 s. 187]]' },
    { t: 'The shorter bar shows that the individuals in the second group are more similar to one another.', d: false, n: 'The standard deviations, which show individual spread, are equal in this example. [[K4 s. 187]]' },
    { t: 'If the standard deviation rather than the standard error were plotted in the two groups, the bar lengths would be equal.', d: true, n: 'The individual measurements of the groups have the same standard deviation. [[K4 s. 187]]' },
    { t: 'These error bars are designed to cover 95% of the individual observations around the mean.', d: false, n: 'The standard error measures the variability of the estimate of the mean. [[K4 s. 186–187]]' },
  ],
};

VERI.sorular['htp-09-3'] = {
  no: 3, kagit: 'Paper A · Statistics',
  kok: 'In a study comparing two active methods, the participants do not know which method they received. The person who determines the symptom score by interview, however, can see the allocation.', kaynak: '[[K4 s. 188]] [[K4 s. 191]]',
  onermeler: [
    { t: 'The assessor knowing the allocation may be a source of bias in measuring the outcome.', d: true, n: 'The assessor\'s expectation may influence the interview or the scoring. [[K4 s. 188]]' },
    { t: 'Using an active intervention in the comparison group is compatible with blinding.', d: true, n: 'Standard treatment can be used in the control arm. Blinding concerns who knows the treatment allocation. [[K4 s. 188]]' },
    { t: 'The participant being blinded shows that the scorer is blinded too.', d: false, n: 'The access of the two people to the allocation is assessed separately. [[K4 s. 188]]' },
    { t: 'Deciding which analysis will be primary after seeing the results is equivalent to planning in advance.', d: false, n: 'An analysis chosen after the results are seen cannot be interpreted like a prespecified test. [[K4 s. 191]]' },
    { t: 'In a small study, allocating with completed balanced blocks can limit the divergence of group sizes.', d: true, n: 'The allocation within each block follows a prespecified plan. Independent coin tosses do not guarantee such a balance. [[K4 s. 191]]' },
  ],
};

VERI.sorular['htp-09-4'] = {
  no: 4, kagit: 'Paper A · Statistics',
  kok: 'A team repeats the same research design on a computer under two conditions. In the first condition there is no true treatment difference. In the second, the difference anticipated in the design truly exists.', kaynak: '[[K4 s. 190]]',
  onermeler: [
    { t: 'Reporting that a difference was detected in the first condition is a Type II error.', d: false, n: 'Rejecting a true null hypothesis is a Type I error. [[K4 s. 190]]' },
    { t: 'The proportion of repeats that detect the difference in the second condition estimates the power of the test.', d: true, n: 'Power is the probability of rejecting the null hypothesis when the stated true effect exists. [[K4 s. 190]]' },
    { t: 'The repeats that miss the difference in the second condition contribute to the estimate of β.', d: true, n: 'Failing to reject the null hypothesis when a true difference exists is a Type II error. [[K4 s. 190]]' },
    { t: 'The proportion of repeats that do not reject the null hypothesis in the first condition is the power of the test.', d: false, n: 'Power is evaluated under a true effect. Here the null hypothesis is true. [[K4 s. 190]]' },
    { t: 'If β increases in the second condition, power increases too.', d: false, n: 'The sum of power and β is one. [[K4 s. 190]]' },
  ],
};

VERI.sorular['htp-09-5'] = {
  no: 5, kagit: 'Paper A · Statistics',
  kok: 'The calibration software of a pressure sensor adds the same positive constant to all measurements. No observation is deleted and no rounding is done.', kaynak: '[[K4 s. 186–187]] [[K4 s. 189]]',
  onermeler: [
    { t: 'The corrected mean increases by the same constant.', d: true, n: 'Adding an equal amount to every term raises the sum by the number of observations times that amount. [[K4 s. 187]]' },
    { t: 'The difference of each observation from its own group mean increases.', d: false, n: 'Because the measurements and the mean shift together, the differences are preserved. [[K4 s. 189]]' },
    { t: 'With this correction, the unit of the variance becomes the unit of pressure.', d: false, n: 'Variance is calculated from squared deviations. The measurements retain their original units, so the variance retains the corresponding squared units. [[K4 s. 189]]' },
    { t: 'The median also rises by the added constant.', d: true, n: 'The order does not change and the central values shift by the same amount. [[K4 s. 189]]' },
    { t: 'If the initial distribution is symmetric, it is still symmetric after the translation.', d: true, n: 'The distances on both sides of the centre are preserved. [[K4 s. 186–187]]' },
  ],
};

SAYFALAR['rehber/sorular/05'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Book guide · Chapter 5 · Paper A',
  baslik: 'Physiology · practice questions',
  lede: 'Interpret dead space, oxygen transport and the cardiac cycle from experimental recordings. Calculate vascular resistance and relate the change in pH to muscle excitability. [[K4 s. 54–103]]',
  html: `
<section class="wrap blk">
<div class="viz" data-viz="mtf" data-q="htp-05-1"></div>
<div class="viz" data-viz="mtf" data-q="htp-05-2"></div>
<div class="viz" data-viz="mtf" data-q="htp-05-3"></div>
<div class="viz" data-viz="mtf" data-q="htp-05-4"></div>
<div class="viz" data-viz="mtf" data-q="htp-05-5"></div>
</section>
<section class="wrap blk"><h2>Study in the atlas</h2>
<p><a href="#/dersler/fizyoloji/11">Ventilation and dead space</a> · <a href="#/dersler/fizyoloji/08">Oxygen transport</a> · <a href="#/dersler/fizyoloji/28">Cardiac cycle</a></p>
<p class="small"><a href="#/rehber/sorular">← All chapters</a> · <a href="#/rehber/sorular/06">Next chapter →</a></p></section>`,
};

SAYFALAR['rehber/sorular/06'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Book guide · Chapter 6 · Paper A',
  baslik: 'Pharmacology · practice questions',
  lede: 'Calculate the amount of drug given in an infusion. In the examples of nerve block, platelet inhibition, diuresis and inotropy, match the observation to the drug\'s site of action. [[K4 s. 104–137]]',
  html: `
<section class="wrap blk">
<div class="viz" data-viz="mtf" data-q="htp-06-1"></div>
<div class="viz" data-viz="mtf" data-q="htp-06-2"></div>
<div class="viz" data-viz="mtf" data-q="htp-06-3"></div>
<div class="viz" data-viz="mtf" data-q="htp-06-4"></div>
<div class="viz" data-viz="mtf" data-q="htp-06-5"></div>
</section>
<section class="wrap blk"><h2>Study in the atlas</h2>
<p><a href="#/dersler/farmakoloji/06b">Compartment models</a> · <a href="#/dersler/farmakoloji/11a">Local anaesthetics</a> · <a href="#/dersler/farmakoloji/22">Diuretics</a></p>
<p class="small"><a href="#/rehber/sorular">← All chapters</a> · <a href="#/rehber/sorular/07">Next chapter →</a></p></section>`,
};

SAYFALAR['rehber/sorular/07'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Book guide · Chapter 7 · Paper A',
  baslik: 'Anatomy · practice questions',
  lede: 'In five cases extending from the orbit to the femoral triangle, trace the relations of vessels and nerves. From the location in the image, decide which function may be affected. [[K4 s. 138–151]]',
  html: `
<section class="wrap blk">
<div class="viz" data-viz="mtf" data-q="htp-07-1"></div>
<div class="viz" data-viz="mtf" data-q="htp-07-2"></div>
<div class="viz" data-viz="mtf" data-q="htp-07-3"></div>
<div class="viz" data-viz="mtf" data-q="htp-07-4"></div>
<div class="viz" data-viz="mtf" data-q="htp-07-5"></div>
</section>
<section class="wrap blk"><h2>Study in the atlas</h2>
<p><a href="#/hazirlik/part1">Part I study plan</a> · <a href="#/sinav/part1">Part I exam format</a></p>
<p class="small"><a href="#/rehber/sorular">← All chapters</a> · <a href="#/rehber/sorular/08">Next chapter →</a></p></section>`,
};

SAYFALAR['rehber/sorular/08'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Book guide · Chapter 8 · Paper A',
  baslik: 'Physics · practice questions',
  lede: 'Predict the changes in the flow, heat and humidity experiments. Then interpret the scale of the flowmeter and the contact points in the electrosurgical circuit. [[K4 s. 152–181]]',
  html: `
<section class="wrap blk">
<div class="viz" data-viz="mtf" data-q="htp-08-1"></div>
<div class="viz" data-viz="mtf" data-q="htp-08-2"></div>
<div class="viz" data-viz="mtf" data-q="htp-08-3"></div>
<div class="viz" data-viz="mtf" data-q="htp-08-4"></div>
<div class="viz" data-viz="mtf" data-q="htp-08-5"></div>
</section>
<section class="wrap blk"><h2>Study in the atlas</h2>
<p><a href="#/hazirlik/part1">Part I study plan</a> · <a href="#/sinav/part1">Part I exam format</a></p>
<p class="small"><a href="#/rehber/sorular">← All chapters</a> · <a href="#/rehber/sorular/09">Next chapter →</a></p></section>`,
};

SAYFALAR['rehber/sorular/09'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Book guide · Chapter 9 · Paper A',
  baslik: 'Statistics · practice questions',
  lede: 'Examine a data form, error bars and the design of a clinical study. Separate the spread of the measurements from the uncertainty of the estimate of the mean. [[K4 s. 182–191]]',
  html: `
<section class="wrap blk">
<div class="viz" data-viz="mtf" data-q="htp-09-1"></div>
<div class="viz" data-viz="mtf" data-q="htp-09-2"></div>
<div class="viz" data-viz="mtf" data-q="htp-09-3"></div>
<div class="viz" data-viz="mtf" data-q="htp-09-4"></div>
<div class="viz" data-viz="mtf" data-q="htp-09-5"></div>
</section>
<section class="wrap blk"><h2>Study in the atlas</h2>
<p><a href="#/hazirlik/part1">Part I study plan</a> · <a href="#/sinav/part1">Part I exam format</a></p>
<p class="small"><a href="#/rehber/sorular">← All chapters</a> · <a href="#/rehber/sorular/10">Next chapter →</a></p></section>`,
};

SAYFALAR['rehber/sorular/16'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Book guide · Chapter 16 · SOE',
  baslik: 'Applied physiology · oral practice',
  lede: 'Draw the course of intracranial pressure as a mass enlarges. In the second practice, explain why the blood leaving two regions of the lung is oxygenated differently. [[K4 s. 381–397]]',
  html: `
<section class="wrap blk">
<div class="cols">
<article class="card soe-soru" id="htp-16-1">
<h3>The same volume increase, a different pressure response</h3>
<p><b>Opening question.</b> A slowly growing mass is being monitored in a closed skull. In two successive examinations, the mass volume increases by an equal amount. In the first interval the intracranial pressure hardly changes, whereas in the second it rises rapidly. How would you explain this by drawing a curve?</p>
<h4>Follow-up questions</h4>
<ol>
<li>What would you write on the axes of your drawing?</li>
<li>Which contents are displaced initially to make room for the mass?</li>
<li>If the mean arterial pressure at brain level is constant, how does the perfusion pressure change in the second interval?</li>
</ol>
<details><summary>Outline of the expected answer</summary>
<ul class="iskelet">
<li>The horizontal axis shows the added volume and the vertical axis shows the intracranial pressure. The gently sloping initial segment corresponds to the preserved volume reserve. [[K4 s. 388–389]]</li>
<li>In a rigid skull, the space occupied by the mass can initially be accommodated by a reduction in CSF and intracranial blood volume. [[K4 s. 388]]</li>
<li>As the reserve is exhausted, the curve steepens. The same volume increase now produces a larger pressure rise. [[K4 s. 389]]</li>
<li>Intracranial pressure is subtracted from the mean arterial pressure at brain level. When arterial pressure is constant, the difference becomes smaller. [[K4 s. 389]]</li>
</ul></details>
</article>
<article class="card soe-soru" id="htp-16-2">
<h3>Different gas exchange in two lung regions</h3>
<p><b>Opening question.</b> In an experiment, the air entry to the first lung region is completely closed while blood flow continues. In the second region, both air and blood flow are preserved while the tissue between the alveolus and the capillary thickens. Which mechanisms limit the oxygenation of the blood leaving the two regions?</p>
<h4>Follow-up questions</h4>
<ol>
<li>What happens when the blood going to the first region mixes with arterial blood?</li>
<li>What local response could reduce blood flow to the first region?</li>
<li>In the second region, how do membrane thickness and gas solubility affect the rate of reaching equilibrium?</li>
</ol>
<details><summary>Outline of the expected answer</summary>
<ul class="iskelet">
<li>In the first region, perfusion continues while ventilation is zero. This blood leaves without meeting a ventilated alveolus and forms a shunt. [[K4 s. 390–391]]</li>
<li>When blood leaves this region without being oxygenated and mixes with blood from the rest of the lung, arterial PO₂ falls. [[K4 s. 391]]</li>
<li>Alveolar hypoxia constricts the small pulmonary arteries. Part of the flow is redirected to the ventilated regions. [[K4 s. 392]]</li>
<li>In the second region, the distance the gas must cross is increased. At the same pressure difference, CO₂, which has the higher solubility, equilibrates faster than oxygen. [[K4 s. 391]]</li>
</ul></details>
</article>
</div>
</section>
<section class="wrap blk"><h2>Study in the atlas</h2>
<p><a href="#/dersler/fizyoloji/49">Intracranial pressure</a> · <a href="#/dersler/fizyoloji/14">Hypoxia and shunts</a> · <a href="#/dersler/fizyoloji/10">Alveolar diffusion</a></p>
<p class="small"><a href="#/rehber/sorular">← All chapters</a> · <a href="#/rehber/sorular/17">Next chapter →</a></p></section>`,
};

SAYFALAR['rehber/sorular/17'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Book guide · Chapter 17 · SOE',
  baslik: 'Applied pharmacology · oral practice',
  lede: 'Separate the speed of onset of a volatile agent from its potency. Describe how the drug record and the pathway of drug breakdown change your interpretation in prolonged neuromuscular block. [[K4 s. 398–423]]',
  html: `
<section class="wrap blk">
<div class="cols">
<article class="card soe-soru" id="htp-17-1">
<h3>Two agent curves with the labels erased</h3>
<p><b>Opening question.</b> In a simulator, two volatile agents are given at the same inspired partial pressure. With ventilation and cardiac output equal, the alveolar partial pressure of X approaches the target more quickly. A trainee concludes from this observation that X is more potent. How do you assess this inference?</p>
<h4>Follow-up questions</h4>
<ol>
<li>How is an agent that is more soluble in blood taken up from the alveolus?</li>
<li>In a second experiment to compare potency, which endpoint would you choose?</li>
<li>How does placing patients receiving opioids only in the X group affect this comparison?</li>
</ol>
<details><summary>Outline of the expected answer</summary>
<ul class="iskelet">
<li>A kinetic experiment shows the speed of reaching the target partial pressure. Speed alone is not a measure of potency. [[K4 s. 411–412]]</li>
<li>The more soluble agent accumulates more in the blood at the same partial pressure. Uptake of the agent by the blood slows the rise in its alveolar partial pressure. [[K4 s. 411]]</li>
<li>A standard surgical stimulus is applied under the same conditions. The alveolar concentration at which half of the patients remain motionless is determined for each agent. A lower MAC corresponds to a higher potency. [[K4 s. 412]]</li>
<li>Opioids reduce the MAC requirement. The concomitant drug may account for part of the difference between groups. [[K4 s. 412]]</li>
</ul></details>
</article>
<article class="card soe-soru" id="htp-17-2">
<h3>Why the drug record matters in prolonged block</h3>
<p><b>Opening question.</b> At the end of a long procedure, the patient's temperature is low and the blood gas shows acidosis. The expected recovery is not seen after the last dose of the muscle relaxant. In the handover notes, the names atracurium and rocuronium have been confused. Why do you clarify this distinction?</p>
<h4>Follow-up questions</h4>
<ol>
<li>If atracurium was given, what do the temperature and pH record explain?</li>
<li>If rocuronium was given, how does sugammadex reduce the free drug?</li>
<li>When neostigmine is used, which mechanism that can affect heart rate comes into play?</li>
</ol>
<details><summary>Outline of the expected answer</summary>
<ul class="iskelet">
<li>Hypothermia and acidosis slow the spontaneous Hofmann elimination of atracurium. The block may last longer. [[K4 s. 420]] [[K4 s. 422]]</li>
<li>Atracurium is a benzylisoquinolinium and rocuronium is an aminosteroid. The administration record is verified to determine which drug sugammadex will bind. [[K4 s. 419–421]]</li>
<li>Sugammadex holds rocuronium within its cavity. In this way, free rocuronium is reduced. [[K4 s. 421]]</li>
<li>Neostigmine reduces the breakdown of acetylcholine. Because muscarinic stimulation can cause bradycardia, an antimuscarinic is given with neostigmine. [[K4 s. 420–421]]</li>
</ul></details>
</article>
</div>
</section>
<section class="wrap blk"><h2>Study in the atlas</h2>
<p><a href="#/dersler/farmakoloji/09d">Kinetics of inhalational agents</a> · <a href="#/dersler/farmakoloji/12c">Non-depolarising muscle relaxants</a> · <a href="#/dersler/farmakoloji/12d">Reversal agents</a></p>
<p class="small"><a href="#/rehber/sorular">← All chapters</a> · <a href="#/rehber/sorular/18">Next chapter →</a></p></section>`,
};

SAYFALAR['rehber/sorular/18'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Book guide · Chapter 18 · SOE',
  baslik: 'Applied anatomy · oral practice',
  lede: 'Going from hemidiaphragm movement to a nerve lesion, and from an abdominal wall section to the distribution of sensation, describe the anatomical location aloud. [[K4 s. 424–449]]',
  html: `
<section class="wrap blk">
<div class="cols">
<article class="card soe-soru" id="htp-18-1">
<h3>A lesion in the neck and the hemidiaphragm</h3>
<p><b>Opening question.</b> After a lesion on the right side of the neck, ultrasound shows that the right hemidiaphragm does not move adequately in inspiration. The patient also describes pain on the same side that may arise from around the diaphragm. How do you separate the motor finding from the sensory finding anatomically?</p>
<h4>Follow-up questions</h4>
<ol>
<li>Which nerve and roots do you match with the motor loss?</li>
<li>If the lesion is unilateral, why may movement of the opposite dome be preserved?</li>
<li>Would you assume the same nerve for pain coming from the edge of the diaphragm?</li>
</ol>
<details><summary>Outline of the expected answer</summary>
<ul class="iskelet">
<li>The motor fibres of the right phrenic nerve reach the right dome. Damage in the neck can produce a motor finding in the thorax. [[K4 s. 438]]</li>
<li>The phrenic nerve takes fibres from the C3–C5 roots. The main source of these fibres is the C4 root. [[K4 s. 438]]</li>
<li>The motor innervation of each dome is from its own side. An isolated right phrenic lesion does not interrupt the motor pathway on the left. [[K4 s. 438]]</li>
<li>Sensation from the central diaphragmatic coverings is carried by the phrenic nerve. The lower intercostal and subcostal nerves carry sensation from the periphery of the diaphragm. [[K4 s. 438–439]]</li>
</ul></details>
</article>
<article class="card soe-soru" id="htp-18-2">
<h3>Two different sections of the abdominal wall</h3>
<p><b>Opening question.</b> A trainee mixes up transverse ultrasound sections of the anterior abdominal wall. In one, the two rectus muscles are adjacent in the midline, and in the other, the lateral muscle layers are stacked. How would you label the images using the course of the nerves?</p>
<h4>Follow-up questions</h4>
<ol>
<li>What names would you give to the line separating the two recti and to the lateral edge of the rectus?</li>
<li>In the lateral section, between which two muscles do you look for the thoracoabdominal nerves?</li>
<li>Which L1 branch is consistent with a sensory change in the suprapubic skin?</li>
</ol>
<details><summary>Outline of the expected answer</summary>
<ul class="iskelet">
<li>Between the two recti lies the linea alba, where the aponeuroses join. The linea semilunaris marks the lateral border of rectus abdominis. [[K4 s. 441]]</li>
<li>In the lateral section, the most superficial muscle is the external oblique and the deepest is the transversus abdominis. The internal oblique lies between them. [[K4 s. 440–442]]</li>
<li>The lateral course of the thoracoabdominal nerves is between the internal oblique and the transversus. Branches running more medially reach the rectus sheath. [[K4 s. 442–443]]</li>
<li>The suprapubic area is related to the iliohypogastric nerve. The ilioinguinal branch of L1 origin supplies part of the external genital region and the adjacent thigh. [[K4 s. 443]]</li>
</ul></details>
</article>
</div>
</section>
<section class="wrap blk"><h2>Study in the atlas</h2>
<p><a href="#/hazirlik/part2">Preparing for the oral exam</a> · <a href="#/sinav/part2">Part II exam format</a></p>
<p class="small"><a href="#/rehber/sorular">← All chapters</a> · <a href="#/rehber/sorular/19">Next chapter →</a></p></section>`,
};

SAYFALAR['rehber/sorular/19'] = {
  grup: 'rehber', sekme: 'rehber/sorular', eyebrow: 'Book guide · Chapter 19 · SOE',
  baslik: 'Clinical measurements · oral practice',
  lede: 'Interpret pulse oximeter and nerve stimulator recordings. Explain which quantity each device measures and what conclusion you can draw from the value on the screen. [[K4 s. 450–472]]',
  html: `
<section class="wrap blk">
<div class="cols">
<article class="card soe-soru" id="htp-19-1">
<h3>Changing blood gas values despite stable oxygen saturation</h3>
<p><b>Opening question.</b> During monitoring of an anaemic patient receiving oxygen, the finger probe shows a regular waveform and a high SpO₂. In the arterial blood gas, CO₂ is gradually rising. Explain how these three findings can coexist.</p>
<h4>Follow-up questions</h4>
<ol>
<li>Which quantity does the percentage given by the probe estimate?</li>
<li>What does this percentage not tell you about oxygen-carrying capacity?</li>
<li>If the waveform weakens when the finger becomes cold, how does your confidence in the new reading change?</li>
</ol>
<details><summary>Outline of the expected answer</summary>
<ul class="iskelet">
<li>The probe estimates the proportion of haemoglobin that is oxygenated from the different absorption of red and infrared light. [[K4 s. 453–455]]</li>
<li>A high saturation does not show that the amount of haemoglobin is adequate. In anaemia, at the same saturation, the oxygen content of the blood is lower. [[K4 s. 384]] [[K4 s. 456]]</li>
<li>Under oxygen supplementation, saturation may be maintained while ventilation is inadequate. The blood gas provides separate information on CO₂ accumulation. [[K4 s. 456]]</li>
<li>Peripheral vasoconstriction reduces the pulsatile signal. When the waveform is weak, it becomes harder to regard the percentage on the screen as a reliable arterial measurement. [[K4 s. 456]]</li>
</ul></details>
</article>
<article class="card soe-soru" id="htp-19-2">
<h3>The same number of twitches, different recovery</h3>
<p><b>Opening question.</b> A simulator shows train-of-four recordings of two patients recovering from rocuronium-induced neuromuscular block. In both recordings there are four twitches. In the first, the last twitch is half the first, while in the other, the amplitudes of the four twitches are equal. Why do you interpret the recordings differently despite the same number of responses?</p>
<h4>Follow-up questions</h4>
<ol>
<li>How do you calculate the train-of-four ratio in each recording?</li>
<li>In which recording is there fade?</li>
<li>For this comparison, is a single-twitch measurement before the drug needed?</li>
</ol>
<details><summary>Outline of the expected answer</summary>
<ul class="iskelet">
<li>The count says how many responses are seen. For the ratio, the amplitude of the last response in the same series is divided by the amplitude of the first response. [[K4 s. 470]]</li>
<li>In the first recording, the ratio is 0.5. Fade across successive responses is consistent with residual non-depolarising block, even though four responses have returned. [[K4 s. 470–471]]</li>
<li>In the second recording, the ratio is 1. There is no fade in this series, and this is what shows more advanced neuromuscular recovery than in the first recording. [[K4 s. 470–471]]</li>
<li>In the train-of-four, the first twitch is the reference for the others. In single-twitch stimulation, however, a pre-block control is needed to interpret the amplitude. [[K4 s. 470]]</li>
</ul></details>
</article>
</div>
</section>
<section class="wrap blk"><h2>Study in the atlas</h2>
<p><a href="#/hazirlik/part2">Preparing for the oral exam</a> · <a href="#/sinav/part2">Part II exam format</a></p>
<p class="small"><a href="#/rehber/sorular">← All chapters</a> · <a href="#/rehber/sorular/20">Next chapter →</a></p></section>`,
};
