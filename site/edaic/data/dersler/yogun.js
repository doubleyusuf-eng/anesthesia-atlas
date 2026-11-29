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
  ],
};
