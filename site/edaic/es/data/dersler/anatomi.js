/* Anatomi modülü. Kaynak kitap: K5 = Ellis & Lawson, Anatomy for Anaesthetists, 9. baskı (2014); kullanıcının Türkçe çevirisi.
   Çeviri özgün baskının sayfalamasını korur; SAYFA NUMARALARI basılı kitap sayfasıdır (pdf sayfası − 18).
   Uzun bölümler kitabın kendi başlıklarına göre birden çok derse bölünür: kimlik 'NN' (tek ders) ya da 'NNa', 'NNb'…
   Ders metinleri, sorular ve şekiller bu atlas için yazılır/üretilir; kitaptan metin ya da şekil kopyalanmaz.
   Bu dosya tools/anatomi-uret.py ile tools/anatomi-birimler.json'dan üretilir; elle değiştirme. */
window.ANATOMI = {
  // b: [bölüm no, bölüm adı, [[ders kimliği, ders adı, ilk sayfa, son sayfa], …]]
  bolumler: [
    [1, 'Vía aérea, pulmones, pared torácica y diafragma', [["01a", 'Boca, paladar y nariz', 3, 15], ["01b", 'Faringe y deglución', 15, 24], ["01c", 'Laringe', 24, 42], ["01d", 'Tráquea, bronquios principales, pleura y pared torácica', 42, 56], ["01e", 'Mediastino y pulmones', 56, 72], ["01f", 'Diafragma', 72, 78]]],
    [2, 'Corazón y grandes venas del cuello', [["02a", 'Pericardio y corazón', 81, 92], ["02b", 'Desarrollo del corazón, circulación fetal y grandes venas del cuello', 92, 105]]],
    [3, 'Canal vertebral y estructuras que contiene', [["03a", 'Vértebras cervicales, torácicas y lumbares', 109, 120], ["03b", 'Sacro, anomalías vertebrales y ligamentos intervertebrales', 120, 130], ["03c", 'Meninges espinales, LCR y médula espinal', 130, 146]]],
    [4, 'Nervios periféricos', [["04a", 'Nervios espinales, plexo cervical y ganglio estrellado', 149, 165], ["04b", 'Plexo braquial: formación, relaciones y abordajes para el bloqueo', 165, 174], ["04c", 'Ramas del plexo braquial e inervación segmentaria del miembro superior', 174, 190], ["04d", 'Nervios torácicos y plexo lumbar', 190, 201], ["04e", 'Plexo sacro y nervio ciático', 201, 209], ["04f", 'Fosa poplítea, nervios de la pierna y el pie, y dermatomas del miembro inferior', 209, 221]]],
    [5, 'Sistema nervioso autónomo', [["05", 'Sistema nervioso autónomo', 225, 241]]],
    [6, 'Pares craneales', [["06a", 'Introducción a los pares craneales y nervios I–IV', 245, 254], ["06b", 'Nervio trigémino: ganglio, ramas oftálmica y maxilar', 254, 268], ["06c", 'Nervio mandibular y bloqueos relacionados', 268, 275], ["06d", 'Nervios abducens, facial y vestibulococlear', 275, 281], ["06e", 'Nervios glosofaríngeo, vago, accesorio e hipogloso', 281, 291]]],
    [7, 'Otras áreas de interés', [["07a", 'Abertura torácica superior y fosa antecubital', 295, 303], ["07b", 'Órbita y su contenido', 303, 314], ["07c", 'Pared abdominal', 314, 320]]],
    [8, 'Anatomía del dolor', [["08", 'Anatomía del dolor', 323, 333]]],
  ],
};
