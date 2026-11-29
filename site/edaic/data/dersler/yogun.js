/* Yoğun bakım modülü. Ana kaynak K7 = Butterworth, Mackey & Wasnick, Morgan & Mikhail's Clinical Anesthesiology, 7. baskı (2022).
   SAYFA NUMARALARI kitabın PDF sürümünün fiziksel sayfalarıdır (İngilizce ve Türkçe çeviri sayfaları birebir aynı).
   Uzun bölümler kitabın kendi başlıklarına göre birden çok derse bölünür: kimlik 'NN' ya da 'NNa', 'NNb'…
   Ders metinleri, sorular ve şekiller bu atlas için yazılır/üretilir; kitaptan metin ya da şekil kopyalanmaz.
   Bu dosya tools/yogun-uret.py ile tools/yogun-birimler.json'dan üretilir; elle değiştirme. */
window.YOGUN = {
  // b: [bölüm no, bölüm adı, [[ders kimliği, ders adı, ilk sayfa, son sayfa], …]]
  bolumler: [
    [1, "Sıvı ve elektrolit bozuklukları", [["01a", "Sıvı kompartmanları, osmolalite ve su dengesi", 2132, 2147], ["01b", "Hiperosmolalite/hipernatremi ve hipoosmolalite/hiponatremi", 2147, 2162], ["01c", "Sodyum dengesi, hipokalemi ve hiperkalemi", 2162, 2181], ["01d", "Kalsiyum, fosfor ve magnezyum bozuklukları", 2181, 2198]]],
    [2, "Asit–baz yönetimi", [["02a", "Asit–baz kimyası, tamponlar ve kompansasyon", 2202, 2220], ["02b", "Asidemi: solunumsal ve metabolik asidoz", 2220, 2233], ["02c", "Alkaloz, asit–baz bozukluklarının tanısı ve kan gazı ölçümü", 2233, 2244]]],
    [3, "Perioperatif ve yoğun bakımda beslenme", [["03", "Perioperatif ve yoğun bakımda beslenme", 2309, 2318]]],
    [4, "Yoğun bakımda sık karşılaşılan klinik sorunlar", [["04a", "Solunum yetmezliği, pulmoner ödem, boğulma ve duman inhalasyonu", 2457, 2474], ["04b", "Azotemi ve akut böbrek hasarı", 2474, 2484], ["04c", "Yoğun bakım enfeksiyonları ve septik şok", 2484, 2500]]],
    [5, "İnhalasyon tedavisi ve mekanik ventilasyon", [["05a", "Medikal gaz tedavisi ve oksijen tedavisi cihazları", 2503, 2518], ["05b", "Mekanik ventilasyon: ventilatör sınıflaması ve modlar", 2518, 2532], ["05c", "Ventilatör mekaniği, başlangıç ayarları, ayırma ve pozitif hava yolu basıncı tedavisi", 2532, 2548]]],
    [6, "ECMO ve mekanik dolaşım destek cihazları (K8 ek)", [["06a", "ECMO ilkeleri, VV/VA/V-PA endikasyonları, köprü kavramları, etik ve sağkalım skorları (RESP/SAVE)", 1134, 1141, "K8 C2"], ["06b", "ECMO mekaniği, gaz değişim fizyolojisi (Harlequin, resirkülasyon), kanülasyon, antikoagülasyon (HIT) ve weaning", 1142, 1151, "K8 C2"]]],
    [7, "Nöroyoğun bakım ve beyin ölümü (K8 ek)", [["07a", "Nöroyoğun bakım: İKB/SPB, ağır travmatik beyin hasarı ve ileri nöromonitörizasyon (PbtO₂, SjvO₂, mikrodiyaliz, NIRS)", 1111, 1123, "K8 C2"], ["07b", "SAK/vazospazm, İSH, status epileptikus, GBS/MG krizi, SSS enfeksiyonları ve beyin ölümü tanı/etik ilkeleri", 1123, 1132, "K8 C2"]]],
    [8, "Organ donörü yönetimi ve organ tedariki (K8 ek)", [["08", "Beyin ölümü donör patofizyolojisi, donör yönetim hedefleri (DYH), DCD (Wisconsin), alım cerrahisi ve canlı verici", 433, 445, "K8 C2"]]],
    [9, "Yatak başı POCUS: akciğer, vasküler ve şok ultrasonu (K8 ek)", [["09", "Akciğer ultrasonu (BLUE protokolü, pnömotoraks, B-çizgileri, efüzyon) ve YBÜ POCUS (vasküler, şok matrisi, gastrik/optik US)", 1369, 1372, "K8 C1"]]],
  ],
};
