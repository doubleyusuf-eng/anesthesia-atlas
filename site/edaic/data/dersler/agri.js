/* Ağrı modülü. Ana kaynak K7 = Butterworth, Mackey & Wasnick, Morgan & Mikhail's Clinical Anesthesiology, 7. baskı (2022).
   SAYFA NUMARALARI kitabın PDF sürümünün fiziksel sayfalarıdır (İngilizce ve Türkçe çeviri sayfaları birebir aynı).
   Uzun bölümler kitabın kendi başlıklarına göre birden çok derse bölünür: kimlik 'NN' ya da 'NNa', 'NNb'…
   Ders metinleri, sorular ve şekiller bu atlas için yazılır/üretilir; kitaptan metin ya da şekil kopyalanmaz.
   Bu dosya tools/agri-uret.py ile tools/agri-birimler.json'dan üretilir; elle değiştirme. */
window.AGRI = {
  // b: [bölüm no, bölüm adı, [[ders kimliği, ders adı, ilk sayfa, son sayfa], …]]
  bolumler: [
    [1, "Kronik ağrı tedavisi", [["01a", "Ağrının tanımı, sınıflaması ve ağrı yolları", 1964, 1984], ["01b", "Nosisepsiyon fizyolojisi, kronik ağrı patofizyolojisi ve ağrının değerlendirilmesi", 1984, 2000], ["01c", "Tuzak sendromları, miyofasiyal ağrı, fibromiyalji ve bel ağrısı", 2000, 2016], ["01d", "Nöropatik ağrı, herpes zoster, baş ağrısı, karın ve kanser ağrısı", 2016, 2030], ["01e", "Kronik ağrıda farmakolojik tedavi", 2030, 2042], ["01f", "Girişimsel tedavi: baş-boyun ve paravertebral sinir blokları", 2042, 2055], ["01g", "Medial dal, transsakral, pudendal ve sempatik bloklar", 2055, 2070], ["01h", "İntravenöz rejyonal blok, nörolitik teknikler, nöromodülasyon ve multidisipliner tedavi", 2070, 2089]]],
    [2, "Palyatif tıp ve yaşam sonu bakımı (K8 ek)", [["02a", "Palyatif ve hospis bakımı, ciddi hastada cerrahi kararları, kanser rekürrensi ve yapılandırılmış iletişim (SPIKES/VALUE)", 62, 75, "K8 C2"], ["02b", "Ölüm yörüngeleri, yaşam sonu semptom kontrolü, yaşam desteğinin kesilmesi ve pediatrik palyatif bakım", 75, 85, "K8 C2"]]],
    [3, "Akut postoperatif ağrı ve Yatan Hasta Akut Ağrı Servisi (K8 ek)", [["03a", "Akut–kronik ağrı dönüşümü, preventif analjezi, NNT grafiği, İV HKA ve nöroaksiyel opioid BOS farmakokinetiği", 1054, 1064, "K8 C2"], ["03b", "Devamlı epidural/HKEA rejimleri, opioid toleransında eşanaljezik dönüşüm, OSA güvenliği ve Akut Ağrı Servisi (APS)", 1064, 1076, "K8 C2"]]],
  ],
};
