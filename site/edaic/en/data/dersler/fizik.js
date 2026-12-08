/* Fizik ve klinik ölçüm modülü. Kaynak kitap: K6 = Middleton, Phillips & Stacey, Physics in Anaesthesia, 2. baskı (2021).
   SAYFA NUMARALARI kitabın PDF sürümünün fiziksel sayfalarıdır.
   Uzun bölümler kitabın kendi başlıklarına göre birden çok derse bölünür: kimlik 'NN' (tek ders) ya da 'NNa', 'NNb'…
   Ders metinleri, sorular ve şekiller bu atlas için yazılır/üretilir; kitaptan metin ya da şekil kopyalanmaz.
   Bu dosya tools/fizik-uret.py ile tools/fizik-birimler.json'dan üretilir; elle değiştirme. */
window.FIZIK = {
  // b: [bölüm no, bölüm adı, [[ders kimliği, ders adı, ilk sayfa, son sayfa], …]]
  bolumler: [
    [1, 'Atoms and matter', [["01", 'Atoms and matter', 19, 28]]],
    [2, 'Basic mechanics', [["02", 'Basic mechanics: force, pressure, viscosity and surface tension', 29, 42]]],
    [3, 'Energy and power', [["03", 'Energy and power: the work of breathing and the work done by the heart', 43, 55]]],
    [4, 'Temperature and heat', [["04a", 'Heat, temperature, heat transfer and black-body radiation', 56, 64], ["04b", 'Regulation of body temperature, temperature measurement and the laws of thermodynamics', 64, 75]]],
    [5, 'Waves', [["05a", 'Properties of waves, sound and electromagnetic waves', 76, 85], ["05b", 'Simple harmonic motion, resonance and damping, Fourier analysis, the Doppler effect', 85, 95]]],
    [6, 'Pressure measurement', [["06a", 'Absolute and relative pressure, manometers, pressure valves and the siphon effect', 96, 112], ["06b", 'Blood pressure: non-invasive and invasive measurement', 112, 120]]],
    [7, 'Humidity', [["07", 'Humidity, humidification and nebulisers', 121, 135]]],
    [8, 'Measurement of gas flow', [["08a", 'Flow: laminar and turbulent flow', 136, 146], ["08b", 'Bernoulli, Venturi and Coanda effects; measurement of volume and flow', 146, 158]]],
    [9, 'Gas laws', [["09a", 'Ideal gas, Avogadro\'s law and partial pressure', 159, 166], ["09b", 'Boyle\'s, Charles\' and Gay-Lussac\'s laws; the combined and universal gas laws', 166, 178]]],
    [10, 'Diffusion, osmosis and solubility', [["10", 'Diffusion, osmosis and solubility', 179, 194]]],
    [11, 'Measurement of gas and vapour concentrations', [["11a", 'Respiratory gas monitoring, infrared spectroscopy and capnography', 195, 199], ["11b", 'Paramagnetic oxygen analyser, electrochemical cells and blood gas electrodes', 199, 210]]],
    [12, 'Vaporisers', [["12", 'Vaporisers', 211, 220]]],
    [13, 'Medical gas sources', [["13", 'Medical gas sources: cylinders, central gas supply, vacuum and fire risk', 221, 237]]],
    [14, 'Breathing systems and ventilation', [["14a", 'Breathing circuits: circle system and Mapleson classification', 238, 252], ["14b", 'Ventilators and ventilation modes', 252, 260]]],
    [15, 'Optics', [["15a", 'Refraction, optical fibres and fibreoptic endoscopes', 261, 268], ["15b", 'Beer\'s law, haemoglobin spectra, pulse oximetry, NIRS and CO-oximetry', 268, 274]]],
    [16, 'Measurement of blood flow', [["16", 'Measurement of blood flow: indicator dilution, thermodilution and Doppler', 275, 289]]],
    [17, 'Equipment management', [["17", 'Equipment management: calibration, cleaning and sterilisation', 290, 301]]],
    [18, 'Basics of electricity', [["18", 'Basics of electricity and the Wheatstone bridge', 302, 314]]],
    [19, 'Electromagnetism and alternating current', [["19", 'Electromagnetism, alternating current and transformers', 315, 328]]],
    [20, 'Electric shock and safety', [["20", 'Electric shock, earthing, microshock and electrosurgery', 329, 344]]],
    [21, 'Electrocardiography, pacing and defibrillation', [["21a", 'Capacitance and defibrillators', 345, 351], ["21b", 'Biological potentials: ECG, EMG, EEG and pacemakers', 351, 364]]],
    [22, 'Signal processing, storage and display', [["22", 'Signal processing, storage and display', 365, 376]]],
    [23, 'Ultrasound', [["23", 'Ultrasound', 377, 392]]],
    [24, 'Lasers', [["24", 'Lasers', 393, 401]]],
    [25, 'Magnetic resonance imaging', [["25", 'Magnetic resonance imaging', 402, 411]]],
    [26, 'Nuclear physics and radiation', [["26", 'Nuclear physics, radiation and imaging', 412, 425]]],
    [27, 'Basic mathematical concepts', [["27", 'Basic mathematical concepts: functions, calculus, exponential growth and decay', 426, 444]]],
    [28, 'Physical quantities and SI units', [["28", 'Physical quantities and SI units', 445, 451]]],
    [29, 'Statistics', [["29", 'Statistics', 452, 472]]],
  ],
};
