/* Resüsitasyon modülü. Ana kaynak K7 = Butterworth, Mackey & Wasnick, Morgan & Mikhail's Clinical Anesthesiology, 7. baskı (2022).
   SAYFA NUMARALARI kitabın PDF sürümünün fiziksel sayfalarıdır (İngilizce ve Türkçe çeviri sayfaları birebir aynı).
   Uzun bölümler kitabın kendi başlıklarına göre birden çok derse bölünür: kimlik 'NN' ya da 'NNa', 'NNb'…
   Ders metinleri, sorular ve şekiller bu atlas için yazılır/üretilir; kitaptan metin ya da şekil kopyalanmaz.
   Bu dosya tools/resus-uret.py ile tools/resus-birimler.json'dan üretilir; elle değiştirme. */
window.RESUS = {
  // b: [bölüm no, bölüm adı, [[ders kimliği, ders adı, ilk sayfa, son sayfa], …]]
  bolumler: [
    [1, 'Anestesia en trauma y cirugía de urgencia', [["01a", 'Valoración primaria y reanimación en el trauma', 1528, 1545], ["01b", 'Intervenciones definitivas en el trauma, traumatismo craneoencefálico y lesión medular', 1545, 1555], ["01c", 'Quemaduras y nuevos enfoques en la atención al trauma', 1555, 1567]]],
    [2, 'Reanimación cardiopulmonar', [["02a", 'RCP: vía aérea, respiración y circulación', 2376, 2392], ["02b", 'Desfibrilación y fármacos de reanimación', 2392, 2405], ["02c", 'Algoritmos de reanimación y cuidados tras la parada cardiaca', 2405, 2418]]],
    [3, 'Atención de urgencias prehospitalaria y toxidromes (suplemento K8)', [["03", 'Modelos de SEM prehospitalarios, intervenciones precoces en trauma (ATX, REBOA), toxidromes y criterios de derivación a centros de quemados', 596, 607, "K8 C2"]]],
    [4, 'Medicina de catástrofes, amenazas QBRN y pandemias (suplemento K8)', [["04a", 'Desastres naturales, síndrome de aplastamiento, triaje de víctimas de explosiones y de incidentes con múltiples víctimas, y gestión del mando hospitalario de incidentes', 608, 618, "K8 C2"], ["04b", 'Amenazas QBRN (agentes nerviosos, vesicantes, radiológicos/biológicos), descontaminación, EPI y pandemias de alta transmisibilidad', 618, 632, "K8 C2"]]],
    [5, 'Reanimación avanzada, DAVI/RCPE y RCP pediátrica/ERC (suplemento K8)', [["05a", 'Monitorización fisiológica de la RCP de alta calidad (EtCO₂, presión de perfusión coronaria), manejo de la parada en el paciente con DAVI y RCPE (ECMO-RCP)', 1153, 1164, "K8 C2"], ["05b", 'Parada cardiaca en circunstancias especiales (opioides, ictus agudo), vías de atención al IAMCEST y a las arritmias y pronóstico neurológico multimodal a las 72 h de la parada', 1164, 1174, "K8 C2"], ["05c", 'Reanimación pediátrica (SVB/SVA), cuerpo extraño, ahogamiento y diferencias entre las guías ERC ALS/PLS', 1174, 1182, "K8 C2"]]],
    [6, 'Atención aguda y anestesia de la lesión por quemadura (suplemento K8)', [["06a", 'Fisiopatología de la quemadura, inhalación/broncoscopia, Lund–Browder/objetivos de fluidoterapia y quemaduras especiales (eléctricas, ácido fluorhídrico, SSJ/NET)', 1186, 1199, "K8 C2"], ["06b", 'Vía aérea difícil en la cirugía de quemados, cambios farmacocinéticos y farmacodinámicos, respuesta a los BNM (succinilcolina y resistencia al rocuronio) y dolor/prurito de la quemadura', 1199, 1211, "K8 C2"]]],
  ],
};
