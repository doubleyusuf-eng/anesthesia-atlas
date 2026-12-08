/* Yoğun bakım modülü. Ana kaynak K7 = Butterworth, Mackey & Wasnick, Morgan & Mikhail's Clinical Anesthesiology, 7. baskı (2022).
   SAYFA NUMARALARI kitabın PDF sürümünün fiziksel sayfalarıdır (İngilizce ve Türkçe çeviri sayfaları birebir aynı).
   Uzun bölümler kitabın kendi başlıklarına göre birden çok derse bölünür: kimlik 'NN' ya da 'NNa', 'NNb'…
   Ders metinleri, sorular ve şekiller bu atlas için yazılır/üretilir; kitaptan metin ya da şekil kopyalanmaz.
   Bu dosya tools/yogun-uret.py ile tools/yogun-birimler.json'dan üretilir; elle değiştirme. */
window.YOGUN = {
  // b: [bölüm no, bölüm adı, [[ders kimliği, ders adı, ilk sayfa, son sayfa], …]]
  bolumler: [
    [1, 'Fluid and electrolyte disorders', [["01a", 'Fluid compartments, osmolality and water balance', 2132, 2147], ["01b", 'Hyperosmolality/hypernatraemia and hypo-osmolality/hyponatraemia', 2147, 2162], ["01c", 'Sodium balance, hypokalaemia and hyperkalaemia', 2162, 2181], ["01d", 'Disorders of calcium, phosphorus and magnesium', 2181, 2198]]],
    [2, 'Acid–base management', [["02a", 'Acid–base chemistry, buffers and compensation', 2202, 2220], ["02b", 'Acidaemia: respiratory and metabolic acidosis', 2220, 2233], ["02c", 'Alkalosis, diagnosis of acid–base disorders and blood gas measurement', 2233, 2244]]],
    [3, 'Perioperative and intensive care nutrition', [["03", 'Perioperative and intensive care nutrition', 2309, 2318]]],
    [4, 'Common clinical problems in intensive care', [["04a", 'Respiratory failure, pulmonary oedema, drowning and smoke inhalation', 2457, 2474], ["04b", 'Azotaemia and acute kidney injury', 2474, 2484], ["04c", 'Intensive care infections and septic shock', 2484, 2500]]],
    [5, 'Inhalation therapy and mechanical ventilation', [["05a", 'Medical gas therapy and oxygen therapy devices', 2503, 2518], ["05b", 'Mechanical ventilation: ventilator classification and modes', 2518, 2532], ["05c", 'Ventilator mechanics, initial settings, weaning and positive airway pressure therapy', 2532, 2548]]],
    [6, 'ECMO and mechanical circulatory support devices (K8 supplement)', [["06a", 'ECMO principles, VV/VA/V-PA indications, bridging concepts, ethics and survival scores (RESP/SAVE)', 1134, 1141, "K8 C2"], ["06b", 'ECMO mechanics, gas exchange physiology (Harlequin syndrome, recirculation), cannulation, anticoagulation (HIT) and weaning', 1142, 1151, "K8 C2"]]],
    [7, 'Neurointensive care and brain death (K8 supplement)', [["07a", 'Neurointensive care: ICP/CPP, severe traumatic brain injury and advanced neuromonitoring (PbtO₂, SjvO₂, microdialysis, NIRS)', 1111, 1123, "K8 C2"], ["07b", 'SAH/vasospasm, ICH, status epilepticus, GBS and myasthenic crisis, CNS infections and diagnostic and ethical principles in brain death', 1123, 1132, "K8 C2"]]],
    [8, 'Organ donor management and organ procurement (K8 supplement)', [["08", 'Pathophysiology of the brain-dead donor, donor management goals (DMG), DCD (Wisconsin), organ retrieval surgery and living donors', 433, 445, "K8 C2"]]],
    [9, 'Bedside POCUS: lung and vascular ultrasound and ultrasound assessment of shock (K8 supplement)', [["09", 'Lung ultrasound (BLUE protocol, pneumothorax, B-lines, effusion) and ICU POCUS (vascular, shock matrix, gastric and optic nerve ultrasound)', 1369, 1372, "K8 C1"]]],
  ],
};
