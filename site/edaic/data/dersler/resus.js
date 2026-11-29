/* Resüsitasyon modülü. Ana kaynak K7 = Butterworth, Mackey & Wasnick, Morgan & Mikhail's Clinical Anesthesiology, 7. baskı (2022).
   SAYFA NUMARALARI kitabın PDF sürümünün fiziksel sayfalarıdır (İngilizce ve Türkçe çeviri sayfaları birebir aynı).
   Uzun bölümler kitabın kendi başlıklarına göre birden çok derse bölünür: kimlik 'NN' ya da 'NNa', 'NNb'…
   Ders metinleri, sorular ve şekiller bu atlas için yazılır/üretilir; kitaptan metin ya da şekil kopyalanmaz.
   Bu dosya tools/resus-uret.py ile tools/resus-birimler.json'dan üretilir; elle değiştirme. */
window.RESUS = {
  // b: [bölüm no, bölüm adı, [[ders kimliği, ders adı, ilk sayfa, son sayfa], …]]
  bolumler: [
    [1, "Travma ve acil cerrahide anestezi", [["01a", "Travmada birincil değerlendirme ve resüsitasyon", 1528, 1545], ["01b", "Kesin travma girişimleri, travmatik beyin hasarı ve omurilik yaralanması", 1545, 1555], ["01c", "Yanıklar ve travma bakımında yeni yaklaşımlar", 1555, 1567]]],
    [2, "Kardiyopulmoner resüsitasyon", [["02a", "KPR: hava yolu, solunum ve dolaşım", 2376, 2392], ["02b", "Defibrilasyon ve resüsitasyon ilaçları", 2392, 2405], ["02c", "Resüsitasyon algoritmaları ve kardiyak arrest sonrası bakım", 2405, 2418]]],
  ],
};
