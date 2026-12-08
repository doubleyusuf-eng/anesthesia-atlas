/* Resüsitasyon modülü. Ana kaynak K7 = Butterworth, Mackey & Wasnick, Morgan & Mikhail's Clinical Anesthesiology, 7. baskı (2022).
   SAYFA NUMARALARI kitabın PDF sürümünün fiziksel sayfalarıdır (İngilizce ve Türkçe çeviri sayfaları birebir aynı).
   Uzun bölümler kitabın kendi başlıklarına göre birden çok derse bölünür: kimlik 'NN' ya da 'NNa', 'NNb'…
   Ders metinleri, sorular ve şekiller bu atlas için yazılır/üretilir; kitaptan metin ya da şekil kopyalanmaz.
   Bu dosya tools/resus-uret.py ile tools/resus-birimler.json'dan üretilir; elle değiştirme. */
window.RESUS = {
  // b: [bölüm no, bölüm adı, [[ders kimliği, ders adı, ilk sayfa, son sayfa], …]]
  bolumler: [
    [1, 'Anaesthesia for trauma and emergency surgery', [["01a", 'Primary survey and resuscitation in trauma', 1528, 1545], ["01b", 'Definitive trauma procedures, traumatic brain injury and spinal cord injury', 1545, 1555], ["01c", 'Burns and new approaches in trauma care', 1555, 1567]]],
    [2, 'Cardiopulmonary resuscitation', [["02a", 'CPR: airway, breathing and circulation', 2376, 2392], ["02b", 'Defibrillation and resuscitation drugs', 2392, 2405], ["02c", 'Resuscitation algorithms and post-cardiac arrest care', 2405, 2418]]],
    [3, 'Pre-hospital emergency care and toxidromes (K8 supplement)', [["03", 'Pre-hospital EMS models, early trauma interventions (TXA, REBOA), toxidromes and burns centre referral criteria', 596, 607, "K8 C2"]]],
    [4, 'Disaster medicine, CBRN threats and pandemics (K8 supplement)', [["04a", 'Natural disasters, crush syndrome, triage for blast injuries and mass casualty incidents, and hospital incident command', 608, 618, "K8 C2"], ["04b", 'CBRN threats (nerve agents, vesicants, radiological/biological), decontamination, PPE and highly contagious pandemics', 618, 632, "K8 C2"]]],
    [5, 'Advanced resuscitation, LVAD/ECPR and paediatric CPR/ERC (K8 supplement)', [["05a", 'Physiological monitoring of high-quality CPR (ETCO₂, CPP), management of arrest in the LVAD patient and ECPR (ECMO-CPR)', 1153, 1164, "K8 C2"], ["05b", 'Cardiac arrest in special circumstances (opioids, acute stroke), STEMI and arrhythmia pathways, and multimodal neuroprognostication at 72 hours after cardiac arrest', 1164, 1174, "K8 C2"], ["05c", 'Paediatric resuscitation (BLS/ALS), foreign body, drowning and ERC ALS/PLS guideline differences', 1174, 1182, "K8 C2"]]],
    [6, 'Acute care and anaesthesia for patients with acute burns (K8 supplement)', [["06a", 'Burn pathophysiology, inhalation injury and bronchoscopy, Lund–Browder/fluid targets and special burns (electrical, hydrofluoric acid, SJS/TEN)', 1186, 1199, "K8 C2"], ["06b", 'Difficult airway in burn surgery, PK/PD changes, responses to neuromuscular blockers (suxamethonium and resistance to rocuronium) and burn pain/itch', 1199, 1211, "K8 C2"]]],
  ],
};
