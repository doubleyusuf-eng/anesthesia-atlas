/* Farmakoloji modülü. Kaynak kitap: K3 = Peck & Harris, Pharmacology for Anaesthesia and Intensive Care, 5. baskı (2021).
   SAYFA NUMARALARI Türkçe çalışma çevirisinin basılı sayfalarıdır (pdf sayfası − 14); özgün İngilizce baskının sayfalarıyla AYNI DEĞİLDİR
   (fark bölüme göre ≈18–66 sayfa; ör. Diüretikler çeviride s. 328, özgün baskıda s. 299). Uzun bölümler,
   kitabın kendi başlıklarına göre birden çok derse bölünür: kimlik 'NN' (tek ders) ya da 'NNa', 'NNb'…
   Ders metinleri, örnek sorular ve animasyonlar bu atlas için yazılır; kitaptan metin ya da şekil kopyalanmaz.
   Bu dosya tools/farmakoloji-uret.py ile tools/farmakoloji-birimler.json'dan üretilir; elle değiştirme. */
window.FARMAKOLOJI = {
  // b: [bölüm no, bölüm adı, [[ders kimliği, ders adı, ilk sayfa, son sayfa], …]]
  kisimlar: [
    { no: 1, ad: 'Basic principles', b: [
      [1, 'Passage of drugs across the cell membrane', [["01", 'Passage of drugs across the cell membrane', 1, 8]]],
      [2, 'Absorption, distribution, metabolism and excretion', [["02a", 'Absorption and routes of administration', 9, 15], ["02b", 'Distribution and metabolism', 15, 21], ["02c", 'Excretion, disease and the extremes of life', 21, 25]]],
      [3, 'Drug action', [["03a", 'Mechanisms of action and receptor types', 26, 32], ["03b", 'Drug–receptor interaction: agonism, antagonism, tolerance', 32, 39]]],
      [4, 'Drug interactions', [["04", 'Drug interactions', 40, 45]]],
      [5, 'Isomerism', [["05", 'Isomerism', 46, 51]]],
      [6, 'Pharmacokinetic modelling', [["06a", 'Mathematical concepts', 52, 57], ["06b", 'Compartment models', 57, 65], ["06c", 'Non-compartmental models and measurement of parameters', 65, 74]]],
      [7, 'Applied pharmacokinetic models', [["07a", 'Propofol, remifentanil and manual TIVA', 75, 79], ["07b", 'Target-controlled infusion and context-sensitive half-time', 79, 88]]],
      [8, 'Medicinal chemistry', [["08a", 'Chemical structures and drug classes', 89, 95], ["08b", 'Medicinal chemistry mini-glossary', 95, 104]]]
    ] },
    { no: 2, ad: 'Essential drugs in anaesthetic practice', b: [
      [9, 'General anaesthetic agents', [["09a", 'Mechanisms of general anaesthetic action', 105, 108], ["09b", 'Intravenous anaesthetics: barbiturates and propofol', 108, 116], ["09c", 'Ketamine and etomidate', 116, 119], ["09d", 'Inhalational agents: MAC, physical properties and kinetics', 119, 123], ["09e", 'Inhalational agents: pharmacology and individual agents', 123, 133], ["09f", 'Xenon and non-anaesthetic medical gases', 133, 138]]],
      [10, 'Analgesics', [["10a", 'Opioids: physiology, receptors and morphine', 139, 146], ["10b", 'Other opioids and opioid antagonists', 146, 153], ["10c", 'NSAIDs: mechanism of action, non-selective COX inhibitors and paracetamol', 153, 161], ["10d", 'Individual NSAIDs and COX-2 inhibitors', 161, 169]]],
      [11, 'Local anaesthetics', [["11a", 'Physiology, action and toxicity of local anaesthetics', 170, 177], ["11b", 'Individual local anaesthetics', 177, 181]]],
      [12, 'Muscle relaxants and reversal agents', [["12a", 'Neuromuscular junction and monitoring of neuromuscular block', 182, 186], ["12b", 'Depolarising muscle relaxants', 186, 191], ["12c", 'Non-depolarising muscle relaxants', 191, 199], ["12d", 'Reversal agents', 199, 205]]]
    ] },
    { no: 3, ad: 'Cardiovascular drugs', b: [
      [13, 'Sympathomimetics', [["13a", 'Adrenergic physiology and natural catecholamines', 206, 213], ["13b", 'Synthetic sympathomimetics', 213, 220], ["13c", 'Other inotropic agents', 220, 225]]],
      [14, 'Adrenoceptor antagonists', [["14a", 'α-adrenoceptor antagonists', 226, 229], ["14b", 'β-adrenoceptor antagonists', 229, 237]]],
      [15, 'Antiarrhythmics', [["15a", 'Arrhythmias, classification and drugs for supraventricular tachyarrhythmias', 238, 247], ["15b", 'Ventricular and mixed-action antiarrhythmics', 247, 256]]],
      [16, 'Vasodilators', [["16a", 'Nitrovasodilators and potassium channel activators', 257, 262], ["16b", 'Calcium channel antagonists and other vasodilators', 262, 268]]],
      [17, 'Antihypertensives', [["17", 'Antihypertensives', 269, 278]]]
    ] },
    { no: 4, ad: 'Other important drugs', b: [
      [18, 'Central nervous system', [["18a", 'Hypnotics and anxiolytics', 279, 284], ["18b", 'Antidepressants', 284, 289], ["18c", 'Anticonvulsants', 289, 294]]],
      [19, 'Antiemetics and related drugs', [["19a", 'Physiology of nausea and vomiting and dopamine antagonists', 295, 300], ["19b", 'Anticholinergics, antihistamines and other antiemetics', 300, 305]]],
      [20, 'Drugs acting on the gut', [["20", 'Drugs acting on the gut', 306, 312]]],
      [21, 'Intravenous fluids, minerals and nutrition', [["21a", 'Fluid compartments and crystalloids', 313, 319], ["21b", 'Colloids, bicarbonate, minerals and nutrition', 319, 327]]],
      [22, 'Diuretics', [["22", 'Diuretics', 328, 334]]],
      [23, 'Antimicrobials', [["23a", 'Bacteria and principles of antibiotic therapy', 335, 342], ["23b", 'Beta-lactam antibiotics', 342, 347], ["23c", 'Other antibacterial drugs', 347, 359], ["23d", 'Resistance, antivirals and antifungals', 359, 370]]],
      [24, 'Drugs affecting coagulation', [["24a", 'Physiology of coagulation and antiplatelets', 371, 376], ["24b", 'Heparins, protamine and warfarin', 376, 380], ["24c", 'Direct oral anticoagulants and reversal of their effects', 380, 385], ["24d", 'Antifibrinolytics', 385, 388]]],
      [25, 'Drugs used in diabetes mellitus', [["25a", 'Diabetes and insulins', 389, 393], ["25b", 'Oral antidiabetics and perioperative care of the diabetic patient', 393, 400]]],
      [26, 'Corticosteroids and other hormone preparations', [["26a", 'Corticosteroids', 401, 405], ["26b", 'Thyroid drugs and other hormone preparations', 405, 411]]]
    ] },
  ],
};
