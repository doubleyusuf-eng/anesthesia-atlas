/* Ağrı modülü. Ana kaynak K7 = Butterworth, Mackey & Wasnick, Morgan & Mikhail's Clinical Anesthesiology, 7. baskı (2022).
   SAYFA NUMARALARI kitabın PDF sürümünün fiziksel sayfalarıdır (İngilizce ve Türkçe çeviri sayfaları birebir aynı).
   Uzun bölümler kitabın kendi başlıklarına göre birden çok derse bölünür: kimlik 'NN' ya da 'NNa', 'NNb'…
   Ders metinleri, sorular ve şekiller bu atlas için yazılır/üretilir; kitaptan metin ya da şekil kopyalanmaz.
   Bu dosya tools/agri-uret.py ile tools/agri-birimler.json'dan üretilir; elle değiştirme. */
window.AGRI = {
  // b: [bölüm no, bölüm adı, [[ders kimliği, ders adı, ilk sayfa, son sayfa], …]]
  bolumler: [
    [1, 'Chronic pain management', [["01a", 'Definition, classification and pathways of pain', 1964, 1984], ["01b", 'Physiology of nociception, pathophysiology of chronic pain and assessment of pain', 1984, 2000], ["01c", 'Entrapment syndromes, myofascial pain, fibromyalgia and low back pain', 2000, 2016], ["01d", 'Neuropathic pain, herpes zoster, headache, abdominal pain and cancer pain', 2016, 2030], ["01e", 'Pharmacological treatment of chronic pain', 2030, 2042], ["01f", 'Interventional treatment: nerve blocks of the head and neck, and paravertebral blocks', 2042, 2055], ["01g", 'Medial branch, transsacral, pudendal and sympathetic blocks', 2055, 2070], ["01h", 'Intravenous regional block, neurolytic techniques, neuromodulation and multidisciplinary treatment', 2070, 2089]]],
    [2, 'Palliative medicine and end-of-life care (K8 supplement)', [["02a", 'Palliative and hospice care, surgical decisions in the seriously ill patient, cancer recurrence and structured communication (SPIKES/VALUE)', 62, 75, "K8 C2"], ["02b", 'Dying trajectories, end-of-life symptom control, withdrawal of life support and paediatric palliative care', 75, 85, "K8 C2"]]],
    [3, 'Acute postoperative pain and the Inpatient Acute Pain Service (K8 supplement)', [["03a", 'Acute-to-chronic pain transition, preventive analgesia, the NNT chart, IV PCA and CSF pharmacokinetics of neuraxial opioids', 1054, 1064, "K8 C2"], ["03b", 'Continuous epidural/PCEA regimens, equianalgesic conversion in opioid tolerance, OSA safety and the Acute Pain Service (APS)', 1064, 1076, "K8 C2"]]],
  ],
};
