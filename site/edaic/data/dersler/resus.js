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
    [3, "Hastane öncesi acil bakım ve toksidromlar (K8 ek)", [["03", "Hastane öncesi EMS modelleri, erken travma girişimleri (TXA, REBOA), toksidromlar ve yanık merkezi sevk ölçütleri", 596, 607, "K8 C2"]]],
    [4, "Afet tıbbı, KBRN tehditleri ve pandemiler (K8 ek)", [["04a", "Doğal afetler, ezilme sendromu, patlama/kitlesel yaralanma triyajı ve hastane olay komuta yönetimi", 608, 618, "K8 C2"], ["04b", "KBRN tehditleri (sinir gazları, vezikan, radyolojik/biyolojik), dekontaminasyon, KKE ve yüksek bulaşıcılıklı pandemiler", 618, 632, "K8 C2"]]],
    [5, "İleri resüsitasyon, LVAD/EKPR ve pediatrik KPR/ERC (K8 ek)", [["05a", "Yüksek kaliteli KPR fizyolojik izlemi (ETCO₂, CPP), LVAD hastasında arrest yönetimi ve EKPR (ECMO-KPR)", 1153, 1164, "K8 C2"], ["05b", "Özel arrestler (opioid, akut inme), STEMI/aritmi yolakları ve 72. saat çoklu arrest sonrası nöroprognoz", 1164, 1174, "K8 C2"], ["05c", "Pediatrik resüsitasyon (TYD/İYD), yabancı cisim, suda boğulma ve ERC ALS/PLS kılavuz farkları", 1174, 1182, "K8 C2"]]],
    [6, "Yanık yaralanmasının akut bakımı ve anestezisi (K8 ek)", [["06a", "Yanık patofizyolojisi, inhalasyon/bronkoskopi, Lund–Browder/sıvı hedefleri ve özel yanıklar (elektrik, HF asit, SJS/TEN)", 1186, 1199, "K8 C2"], ["06b", "Yanık cerrahisinde zor hava yolu, PK/PD değişimleri, NMB direnci (süksinilkolin/roküronyum) ve yanık ağrısı/kaşıntısı", 1199, 1211, "K8 C2"]]],
  ],
};
