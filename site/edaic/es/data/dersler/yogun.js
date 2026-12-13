/* Yoğun bakım modülü. Ana kaynak K7 = Butterworth, Mackey & Wasnick, Morgan & Mikhail's Clinical Anesthesiology, 7. baskı (2022).
   SAYFA NUMARALARI kitabın PDF sürümünün fiziksel sayfalarıdır (İngilizce ve Türkçe çeviri sayfaları birebir aynı).
   Uzun bölümler kitabın kendi başlıklarına göre birden çok derse bölünür: kimlik 'NN' ya da 'NNa', 'NNb'…
   Ders metinleri, sorular ve şekiller bu atlas için yazılır/üretilir; kitaptan metin ya da şekil kopyalanmaz.
   Bu dosya tools/yogun-uret.py ile tools/yogun-birimler.json'dan üretilir; elle değiştirme. */
window.YOGUN = {
  // b: [bölüm no, bölüm adı, [[ders kimliği, ders adı, ilk sayfa, son sayfa], …]]
  bolumler: [
    [1, 'Trastornos hidroelectrolíticos', [["01a", 'Compartimentos de líquidos, osmolalidad y balance hídrico', 2132, 2147], ["01b", 'Hiperosmolalidad/hipernatremia e hipoosmolalidad/hiponatremia', 2147, 2162], ["01c", 'Balance de sodio, hipopotasemia e hiperpotasemia', 2162, 2181], ["01d", 'Trastornos del calcio, el fósforo y el magnesio', 2181, 2198]]],
    [2, 'Manejo del equilibrio ácido-base', [["02a", 'Química ácido-base, tampones y compensación', 2202, 2220], ["02b", 'Acidemia: acidosis respiratoria y metabólica', 2220, 2233], ["02c", 'Alcalosis, diagnóstico de los trastornos ácido-base y medición de gases en sangre', 2233, 2244]]],
    [3, 'Nutrición perioperatoria y en cuidados intensivos', [["03", 'Nutrición perioperatoria y en cuidados intensivos', 2309, 2318]]],
    [4, 'Problemas clínicos frecuentes en cuidados intensivos', [["04a", 'Insuficiencia respiratoria, edema pulmonar, ahogamiento e inhalación de humo', 2457, 2474], ["04b", 'Azoemia y lesión renal aguda', 2474, 2484], ["04c", 'Infecciones en cuidados intensivos y shock séptico', 2484, 2500]]],
    [5, 'Terapia inhalatoria y ventilación mecánica', [["05a", 'Terapia con gases medicinales y dispositivos de oxigenoterapia', 2503, 2518], ["05b", 'Ventilación mecánica: clasificación de los ventiladores y modos', 2518, 2532], ["05c", 'Mecánica del ventilador, ajustes iniciales, destete y tratamiento con presión positiva en la vía aérea', 2532, 2548]]],
    [6, 'ECMO y dispositivos de soporte circulatorio mecánico (suplemento K8)', [["06a", 'Principios de la ECMO, indicaciones VV/VA/V-PA, conceptos de puente, ética y escalas de supervivencia (RESP/SAVE)', 1134, 1141, "K8 C2"], ["06b", 'Mecánica de la ECMO, fisiología del intercambio gaseoso (síndrome de arlequín, recirculación), canulación, anticoagulación (TIH) y destete', 1142, 1151, "K8 C2"]]],
    [7, 'Cuidados neurointensivos y muerte encefálica (suplemento K8)', [["07a", 'Cuidados neurointensivos: PIC/PPC, traumatismo craneoencefálico grave y neuromonitorización avanzada (PbtO₂, SjvO₂, microdiálisis, NIRS)', 1111, 1123, "K8 C2"], ["07b", 'HSA/vasoespasmo, hemorragia intracerebral, estatus epiléptico, síndrome de Guillain-Barré y crisis miasténica, infecciones del SNC y principios diagnósticos y éticos de la muerte encefálica', 1123, 1132, "K8 C2"]]],
    [8, 'Manejo del donante de órganos y obtención de órganos (suplemento K8)', [["08", 'Fisiopatología del donante en muerte encefálica, objetivos de manejo del donante (DMG), donación tras muerte circulatoria (Wisconsin), cirugía de extracción y donante vivo', 433, 445, "K8 C2"]]],
    [9, 'POCUS a pie de cama: ecografía pulmonar y vascular y evaluación ecográfica del shock (suplemento K8)', [["09", 'Ecografía pulmonar (protocolo BLUE, neumotórax, líneas B, derrame) y POCUS en UCI (vascular, matriz del shock, ecografía gástrica y del nervio óptico)', 1369, 1372, "K8 C1"]]],
  ],
};
