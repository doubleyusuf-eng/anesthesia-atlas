/* Farmakoloji modülü. Kaynak kitap: K3 = Peck & Harris, Pharmacology for Anaesthesia and Intensive Care, 5. baskı (2021).
   SAYFA NUMARALARI Türkçe çalışma çevirisinin basılı sayfalarıdır (pdf sayfası − 14); özgün İngilizce baskının sayfalarıyla AYNI DEĞİLDİR
   (fark bölüme göre ≈18–66 sayfa; ör. Diüretikler çeviride s. 328, özgün baskıda s. 299). Uzun bölümler,
   kitabın kendi başlıklarına göre birden çok derse bölünür: kimlik 'NN' (tek ders) ya da 'NNa', 'NNb'…
   Ders metinleri, örnek sorular ve animasyonlar bu atlas için yazılır; kitaptan metin ya da şekil kopyalanmaz.
   Bu dosya tools/farmakoloji-uret.py ile tools/farmakoloji-birimler.json'dan üretilir; elle değiştirme. */
window.FARMAKOLOJI = {
  // b: [bölüm no, bölüm adı, [[ders kimliği, ders adı, ilk sayfa, son sayfa], …]]
  kisimlar: [
    { no: 1, ad: 'Principios básicos', b: [
      [1, 'Paso de los fármacos a través de la membrana celular', [["01", 'Paso de los fármacos a través de la membrana celular', 1, 8]]],
      [2, 'Absorción, distribución, metabolismo y excreción', [["02a", 'Absorción y vías de administración', 9, 15], ["02b", 'Distribución y metabolismo', 15, 21], ["02c", 'Excreción, enfermedad y extremos de la vida', 21, 25]]],
      [3, 'Acción de los fármacos', [["03a", 'Mecanismos de acción y tipos de receptores', 26, 32], ["03b", 'Interacción fármaco-receptor: agonismo, antagonismo y tolerancia', 32, 39]]],
      [4, 'Interacciones farmacológicas', [["04", 'Interacciones farmacológicas', 40, 45]]],
      [5, 'Isomería', [["05", 'Isomería', 46, 51]]],
      [6, 'Modelización farmacocinética', [["06a", 'Conceptos matemáticos', 52, 57], ["06b", 'Modelos compartimentales', 57, 65], ["06c", 'Modelos no compartimentales y medición de parámetros', 65, 74]]],
      [7, 'Modelos farmacocinéticos aplicados', [["07a", 'Propofol, remifentanilo y TIVA manual', 75, 79], ["07b", 'Perfusión controlada por concentración objetivo y semivida sensible al contexto', 79, 88]]],
      [8, 'Química medicinal', [["08a", 'Estructuras químicas y clases de fármacos', 89, 95], ["08b", 'Minidiccionario de química medicinal', 95, 104]]]
    ] },
    { no: 2, ad: 'Fármacos básicos en la práctica anestésica', b: [
      [9, 'Agentes anestésicos generales', [["09a", 'Mecanismos del efecto anestésico general', 105, 108], ["09b", 'Anestésicos intravenosos: barbitúricos y propofol', 108, 116], ["09c", 'Ketamina y etomidato', 116, 119], ["09d", 'Agentes inhalatorios: CAM, propiedades físicas y cinética', 119, 123], ["09e", 'Farmacología de los agentes inhalatorios y agentes individuales', 123, 133], ["09f", 'Xenón y gases medicinales no anestésicos', 133, 138]]],
      [10, 'Analgésicos', [["10a", 'Opioides: fisiología, receptores y morfina', 139, 146], ["10b", 'Otros opioides y antagonistas opioides', 146, 153], ["10c", 'AINE: mecanismo de acción, inhibidores no selectivos de la COX y paracetamol', 153, 161], ["10d", 'AINE individuales e inhibidores de la COX-2', 161, 169]]],
      [11, 'Anestésicos locales', [["11a", 'Fisiología, acción y toxicidad de los anestésicos locales', 170, 177], ["11b", 'Anestésicos locales individuales', 177, 181]]],
      [12, 'Relajantes musculares y agentes de reversión', [["12a", 'Unión neuromuscular y monitorización del bloqueo', 182, 186], ["12b", 'Relajantes musculares despolarizantes', 186, 191], ["12c", 'Relajantes musculares no despolarizantes', 191, 199], ["12d", 'Agentes de reversión', 199, 205]]]
    ] },
    { no: 3, ad: 'Fármacos cardiovasculares', b: [
      [13, 'Simpaticomiméticos', [["13a", 'Fisiología adrenérgica y catecolaminas naturales', 206, 213], ["13b", 'Simpaticomiméticos sintéticos', 213, 220], ["13c", 'Otros agentes inotrópicos', 220, 225]]],
      [14, 'Antagonistas de los adrenoceptores', [["14a", 'Antagonistas de los adrenoceptores α', 226, 229], ["14b", 'Antagonistas de los adrenoceptores β', 229, 237]]],
      [15, 'Antiarrítmicos', [["15a", 'Arritmias, clasificación y fármacos para las taquiarritmias supraventriculares', 238, 247], ["15b", 'Antiarrítmicos ventriculares y de acción mixta', 247, 256]]],
      [16, 'Vasodilatadores', [["16a", 'Nitrovasodilatadores y activadores de los canales de potasio', 257, 262], ["16b", 'Antagonistas de los canales de calcio y otros vasodilatadores', 262, 268]]],
      [17, 'Antihipertensivos', [["17", 'Antihipertensivos', 269, 278]]]
    ] },
    { no: 4, ad: 'Otros fármacos importantes', b: [
      [18, 'Sistema nervioso central', [["18a", 'Hipnóticos y ansiolíticos', 279, 284], ["18b", 'Antidepresivos', 284, 289], ["18c", 'Anticonvulsivos', 289, 294]]],
      [19, 'Antieméticos y fármacos relacionados', [["19a", 'Fisiología de las náuseas y los vómitos y antagonistas de la dopamina', 295, 300], ["19b", 'Anticolinérgicos, antihistamínicos y otros antieméticos', 300, 305]]],
      [20, 'Fármacos con acción sobre el intestino', [["20", 'Fármacos con acción sobre el intestino', 306, 312]]],
      [21, 'Líquidos intravenosos, minerales y nutrición', [["21a", 'Compartimentos de líquidos y cristaloides', 313, 319], ["21b", 'Coloides, bicarbonato, minerales y nutrición', 319, 327]]],
      [22, 'Diuréticos', [["22", 'Diuréticos', 328, 334]]],
      [23, 'Antimicrobianos', [["23a", 'Bacterias y principios del tratamiento antibiótico', 335, 342], ["23b", 'Antibióticos betalactámicos', 342, 347], ["23c", 'Otros fármacos antibacterianos', 347, 359], ["23d", 'Resistencia, antivirales y antifúngicos', 359, 370]]],
      [24, 'Fármacos que afectan a la coagulación', [["24a", 'Fisiología de la coagulación y antiagregantes', 371, 376], ["24b", 'Heparinas, protamina y warfarina', 376, 380], ["24c", 'Anticoagulantes orales directos y reversión de sus efectos', 380, 385], ["24d", 'Antifibrinolíticos', 385, 388]]],
      [25, 'Fármacos utilizados en la diabetes mellitus', [["25a", 'Diabetes e insulinas', 389, 393], ["25b", 'Antidiabéticos orales y atención perioperatoria del paciente diabético', 393, 400]]],
      [26, 'Corticoesteroides y otros preparados hormonales', [["26a", 'Corticoesteroides', 401, 405], ["26b", 'Fármacos tiroideos y otros preparados hormonales', 405, 411]]]
    ] },
  ],
};
