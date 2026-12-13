/* Fizik ve klinik ölçüm modülü. Kaynak kitap: K6 = Middleton, Phillips & Stacey, Physics in Anaesthesia, 2. baskı (2021).
   SAYFA NUMARALARI kitabın PDF sürümünün fiziksel sayfalarıdır.
   Uzun bölümler kitabın kendi başlıklarına göre birden çok derse bölünür: kimlik 'NN' (tek ders) ya da 'NNa', 'NNb'…
   Ders metinleri, sorular ve şekiller bu atlas için yazılır/üretilir; kitaptan metin ya da şekil kopyalanmaz.
   Bu dosya tools/fizik-uret.py ile tools/fizik-birimler.json'dan üretilir; elle değiştirme. */
window.FIZIK = {
  // b: [bölüm no, bölüm adı, [[ders kimliği, ders adı, ilk sayfa, son sayfa], …]]
  bolumler: [
    [1, 'Átomos y materia', [["01", 'Átomos y materia', 19, 28]]],
    [2, 'Mecánica básica', [["02", 'Mecánica básica: fuerza, presión, viscosidad y tensión superficial', 29, 42]]],
    [3, 'Energía y potencia', [["03", 'Energía y potencia: trabajo respiratorio y trabajo cardiaco', 43, 55]]],
    [4, 'Temperatura y calor', [["04a", 'Calor, temperatura, transferencia de calor y radiación del cuerpo negro', 56, 64], ["04b", 'Regulación de la temperatura corporal, medición de la temperatura y leyes de la termodinámica', 64, 75]]],
    [5, 'Ondas', [["05a", 'Propiedades de las ondas, sonido y ondas electromagnéticas', 76, 85], ["05b", 'Movimiento armónico simple, resonancia y amortiguación, análisis de Fourier y efecto Doppler', 85, 95]]],
    [6, 'Medición de la presión', [["06a", 'Presión absoluta y relativa, manómetros, válvulas de presión y efecto sifón', 96, 112], ["06b", 'Presión arterial: medición no invasiva e invasiva', 112, 120]]],
    [7, 'Humedad', [["07", 'Humedad, humidificación y nebulizadores', 121, 135]]],
    [8, 'Medición del flujo de gases', [["08a", 'Flujo: flujo laminar y turbulento', 136, 146], ["08b", 'Efectos Bernoulli, Venturi y Coanda; medición de volumen y flujo', 146, 158]]],
    [9, 'Leyes de los gases', [["09a", 'Gas ideal, ley de Avogadro y presión parcial', 159, 166], ["09b", 'Leyes de Boyle, Charles y Gay-Lussac; ley combinada y ley universal de los gases', 166, 178]]],
    [10, 'Difusión, ósmosis y solubilidad', [["10", 'Difusión, ósmosis y solubilidad', 179, 194]]],
    [11, 'Medición de concentraciones de gases y vapores', [["11a", 'Monitorización de gases respiratorios, espectroscopia infrarroja y capnografía', 195, 199], ["11b", 'Analizador paramagnético de oxígeno, celdas electroquímicas y electrodos de gases en sangre', 199, 210]]],
    [12, 'Vaporizadores', [["12", 'Vaporizadores', 211, 220]]],
    [13, 'Fuentes de gases medicinales', [["13", 'Fuentes de gases medicinales: cilindros, sistema central, vacío y riesgo de incendio', 221, 237]]],
    [14, 'Circuitos respiratorios y ventilación', [["14a", 'Circuitos respiratorios: sistema circular y clasificación de Mapleson', 238, 252], ["14b", 'Ventiladores y modos ventilatorios', 252, 260]]],
    [15, 'Óptica', [["15a", 'Refracción, fibras ópticas y endoscopios de fibra óptica', 261, 268], ["15b", 'Ley de Beer, espectros de la hemoglobina, pulsioximetría, NIRS y cooximetría', 268, 274]]],
    [16, 'Medición del flujo sanguíneo', [["16", 'Medición del flujo sanguíneo: dilución de indicador, termodilución y Doppler', 275, 289]]],
    [17, 'Gestión de equipos', [["17", 'Gestión de equipos: calibración, limpieza y esterilización', 290, 301]]],
    [18, 'Fundamentos de la electricidad', [["18", 'Fundamentos de la electricidad y puente de Wheatstone', 302, 314]]],
    [19, 'Electromagnetismo y corriente alterna', [["19", 'Electromagnetismo, corriente alterna y transformadores', 315, 328]]],
    [20, 'Descarga eléctrica y seguridad', [["20", 'Descarga eléctrica, toma de tierra, microshock y electrocirugía', 329, 344]]],
    [21, 'Electrocardiografía, estimulación cardiaca y desfibrilación', [["21a", 'Capacitancia y desfibriladores', 345, 351], ["21b", 'Potenciales biológicos: ECG, EMG, EEG y marcapasos', 351, 364]]],
    [22, 'Procesamiento, almacenamiento y presentación de señales', [["22", 'Procesamiento, almacenamiento y presentación de señales', 365, 376]]],
    [23, 'Ultrasonidos', [["23", 'Ultrasonidos', 377, 392]]],
    [24, 'Láseres', [["24", 'Láseres', 393, 401]]],
    [25, 'Resonancia magnética', [["25", 'Resonancia magnética', 402, 411]]],
    [26, 'Física nuclear y radiación', [["26", 'Física nuclear, radiación e imagen', 412, 425]]],
    [27, 'Conceptos matemáticos básicos', [["27", 'Conceptos matemáticos básicos: funciones, cálculo, crecimiento y decaimiento exponenciales', 426, 444]]],
    [28, 'Magnitudes físicas y unidades del SI', [["28", 'Magnitudes físicas y unidades del SI', 445, 451]]],
    [29, 'Estadística', [["29", 'Estadística', 452, 472]]],
  ],
};
