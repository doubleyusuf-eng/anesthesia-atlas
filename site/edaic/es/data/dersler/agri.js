/* Ağrı modülü. Ana kaynak K7 = Butterworth, Mackey & Wasnick, Morgan & Mikhail's Clinical Anesthesiology, 7. baskı (2022).
   SAYFA NUMARALARI kitabın PDF sürümünün fiziksel sayfalarıdır (İngilizce ve Türkçe çeviri sayfaları birebir aynı).
   Uzun bölümler kitabın kendi başlıklarına göre birden çok derse bölünür: kimlik 'NN' ya da 'NNa', 'NNb'…
   Ders metinleri, sorular ve şekiller bu atlas için yazılır/üretilir; kitaptan metin ya da şekil kopyalanmaz.
   Bu dosya tools/agri-uret.py ile tools/agri-birimler.json'dan üretilir; elle değiştirme. */
window.AGRI = {
  // b: [bölüm no, bölüm adı, [[ders kimliği, ders adı, ilk sayfa, son sayfa], …]]
  bolumler: [
    [1, 'Tratamiento del dolor crónico', [["01a", 'Definición, clasificación y vías del dolor', 1964, 1984], ["01b", 'Fisiología de la nocicepción, fisiopatología del dolor crónico y evaluación del dolor', 1984, 2000], ["01c", 'Síndromes de atrapamiento, dolor miofascial, fibromialgia y lumbalgia', 2000, 2016], ["01d", 'Dolor neuropático, herpes zóster, cefalea, dolor abdominal y dolor oncológico', 2016, 2030], ["01e", 'Tratamiento farmacológico del dolor crónico', 2030, 2042], ["01f", 'Tratamiento intervencionista: bloqueos nerviosos de cabeza y cuello, y bloqueos paravertebrales', 2042, 2055], ["01g", 'Bloqueos del ramo medial, transacro, pudendo y simpáticos', 2055, 2070], ["01h", 'Bloqueo regional intravenoso, técnicas neurolíticas, neuromodulación y tratamiento multidisciplinar', 2070, 2089]]],
    [2, 'Medicina paliativa y cuidados al final de la vida (suplemento K8)', [["02a", 'Cuidados paliativos y de hospicio, decisiones quirúrgicas en el paciente grave, recurrencia del cáncer y comunicación estructurada (SPIKES/VALUE)', 62, 75, "K8 C2"], ["02b", 'Trayectorias de la muerte, control de síntomas al final de la vida, retirada del soporte vital y cuidados paliativos pediátricos', 75, 85, "K8 C2"]]],
    [3, 'Dolor postoperatorio agudo y servicio de dolor agudo para pacientes ingresados (suplemento K8)', [["03a", 'Transición del dolor agudo al crónico, analgesia preventiva, gráfico de NNT, PCA IV y farmacocinética de los opioides neuroaxiales en el LCR', 1054, 1064, "K8 C2"], ["03b", 'Pautas de epidural continua/PCEA, conversión equianalgésica en la tolerancia a opioides, seguridad en la AOS y servicio de dolor agudo (APS)', 1064, 1076, "K8 C2"]]],
  ],
};
