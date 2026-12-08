/* Anatomi modülü. Kaynak kitap: K5 = Ellis & Lawson, Anatomy for Anaesthetists, 9. baskı (2014); kullanıcının Türkçe çevirisi.
   Çeviri özgün baskının sayfalamasını korur; SAYFA NUMARALARI basılı kitap sayfasıdır (pdf sayfası − 18).
   Uzun bölümler kitabın kendi başlıklarına göre birden çok derse bölünür: kimlik 'NN' (tek ders) ya da 'NNa', 'NNb'…
   Ders metinleri, sorular ve şekiller bu atlas için yazılır/üretilir; kitaptan metin ya da şekil kopyalanmaz.
   Bu dosya tools/anatomi-uret.py ile tools/anatomi-birimler.json'dan üretilir; elle değiştirme. */
window.ANATOMI = {
  // b: [bölüm no, bölüm adı, [[ders kimliği, ders adı, ilk sayfa, son sayfa], …]]
  bolumler: [
    [1, 'Respiratory tract, lungs, chest wall and diaphragm', [["01a", 'Mouth, palate and nose', 3, 15], ["01b", 'Pharynx and swallowing', 15, 24], ["01c", 'Larynx', 24, 42], ["01d", 'Trachea, main bronchi, pleura and chest wall', 42, 56], ["01e", 'Mediastinum and lungs', 56, 72], ["01f", 'Diaphragm', 72, 78]]],
    [2, 'Heart and great veins of the neck', [["02a", 'Pericardium and heart', 81, 92], ["02b", 'Development of the heart, fetal circulation and great veins of the neck', 92, 105]]],
    [3, 'Vertebral canal and its contents', [["03a", 'Cervical, thoracic and lumbar vertebrae', 109, 120], ["03b", 'Sacrum, vertebral anomalies and intervertebral ligaments', 120, 130], ["03c", 'Spinal meninges, CSF and spinal cord', 130, 146]]],
    [4, 'Peripheral nerves', [["04a", 'Spinal nerves, cervical plexus and stellate ganglion', 149, 165], ["04b", 'Brachial plexus: formation, relations and approaches to brachial plexus block', 165, 174], ["04c", 'Branches of the brachial plexus and segmental innervation of the upper limb', 174, 190], ["04d", 'Thoracic nerves and lumbar plexus', 190, 201], ["04e", 'Sacral plexus and sciatic nerve', 201, 209], ["04f", 'Popliteal fossa, nerves of the leg and foot, and dermatomes of the lower limb', 209, 221]]],
    [5, 'Autonomic nervous system', [["05", 'Autonomic nervous system', 225, 241]]],
    [6, 'Cranial nerves', [["06a", 'Introduction to the cranial nerves and nerves I–IV', 245, 254], ["06b", 'Trigeminal nerve: ganglion, ophthalmic and maxillary branches', 254, 268], ["06c", 'Mandibular nerve and related blocks', 268, 275], ["06d", 'Abducens, facial and vestibulocochlear nerves', 275, 281], ["06e", 'Glossopharyngeal, vagus, accessory and hypoglossal nerves', 281, 291]]],
    [7, 'Other areas of interest', [["07a", 'Thoracic inlet and antecubital fossa', 295, 303], ["07b", 'Orbit and its contents', 303, 314], ["07c", 'Abdominal wall', 314, 320]]],
    [8, 'Anatomy of pain', [["08", 'Anatomy of pain', 323, 333]]],
  ],
};
