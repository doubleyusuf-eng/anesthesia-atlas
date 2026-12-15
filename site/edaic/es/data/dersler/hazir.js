/* Kendi dosyası olan, yazılmış fizyoloji bölümleri ve ek dersler (Bölüm 1 fizyoloji.js içindedir).
   Bir bölüm sayfası ilk açıldığında css/fizX.css, data/dersler/fizyoloji-X.js ve js/ders/fizX.js yüklenir (js/app.js).
   Kimlik: bölüm için 'NN' (02…89), ek ders için 'ekNN' (NN = ardından geldiği bölüm). */
window.FIZ_HAZIR = ['02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', 'ek22', '23', '24', '25', '26', '27', '28', '29', '30', '31', '32', '33', '34', '35', '36', '37', 'ek37', '38', '39', '40', '41', '42', '43', '44', '45', 'ek45', '46', '47', '48', '49', '50', '51', '52', '53', '54', '55', 'ek55', '56', '57', '58', '59', '60', 'ek60', '61', '62', '63', '64', '65', '66', '67', '68', '69', '70', 'ek70', '71', '72', '73', '74', '75', 'ek75', '76', '77', '78', '79', '80', '81', '82', '83', '84', '85', '86', '87', '88', 'ek88', '89', 'ek89'];

/* Farmakoloji: kimlik 'NN' ya da 'NNa'… (data/dersler/farmakoloji.js içindekiler). Dosyalar: css/farX.css, data/dersler/farmakoloji-X.js, js/ders/farX.js. */
window.FAR_HAZIR = ['01', '02a', '02b', '02c', '03a', '03b', '04', '05', '06a', '06b', '06c', '07a', '07b', '08a', '08b', '09a', '09b', '09c', '09d', '09e', '09f', '10a', '10b', '10c', '10d', '11a', '11b', '12a', '12b', '12c', '12d', '13a', '13b', '13c', '14a', '14b', '15a', '15b', '16a', '16b', '17', '22', '18a', '18b', '18c', '19a', '19b', '20', '21a', '21b', '23a', '23b', '23c', '23d', '24a', '24b', '24c', '24d', '25a', '25b', '26a', '26b'];

/* Anatomi: kimlik 'NN' ya da 'NNa'… (data/dersler/anatomi.js içindekiler). Dosyalar: css/anX.css, data/dersler/anatomi-X.js, js/ders/anX.js. */
/* Fizik: kimlik 'NN' ya da 'NNa'… (data/dersler/fizik.js içindekiler). Dosyalar: css/fkX.css, data/dersler/fizik-X.js, js/ders/fkX.js. */
window.FK_HAZIR = ['01', '02', '03', '04a', '04b', '05a', '05b', '06a', '06b', '07', '08a', '08b', '09a', '09b', '10', '11a', '11b', '12', '13', '14a', '14b', '15a', '15b', '16', '17', '18', '19', '20', '21a', '21b', '22', '23', '24', '25', '26', '27', '28', '29'];
/* Klinik: kimlik 'NN' ya da 'NNa'… (data/dersler/klinik.js içindekiler). Dosyalar: css/klX.css, data/dersler/klinik-X.js, js/ders/klX.js. */
window.KL_HAZIR = ['01a', '01b', '02a', '02b', '02c', '02d', '03a', '03b', '03c', '03d', '03e', '03f', '03g', '03h', '04a', '04b', '04c', '04d', '04e', '04f', '04g', '05a', '05b', '05c', '06a', '06b', '06c', '06d', '07a', '07b', '08a', '08b', '08c', '09a', '09b', '09c', '10a', '10b', '11a', '11b', '11c', '12a', '12b', '13a', '13b', '13c', '14a', '14b', '14c', '15a', '15b', '16a', '16b', '17a', '17b', '18a', '18b', '18c', '18d', '18e', '19a', '19b', '19c', '19d', '20a', '20b', '21a', '21b', '22a', '22b', '22c', '22d', '22e', '23a', '23b', '23c', '23d', '23e', '23f', '23g', '23h', '24a', '24b', '24c', '25a', '25b', '25c', '26', '27a', '27b', '27c', '27d', '28a', '28b', '28c', '29', '30a', '30b', '31', '32a', '32b', '32c', '33a', '33b', '33c', '34a', '34b', '34c', '35a', '35b', '36a', '36b', '36c', '36d', '36e', '37a', '37b', '37c', '37d', '37e', '38a', '38b', '39a', '39b', '39c', '40a', '40b', '41a', '41b', '41c'];
window.AN_HAZIR = ['01a', '01b', '01c', '01d', '01e', '01f', '02a', '02b', '03a', '03b', '03c', '04a', '04b', '04c', '04d', '04e', '04f', '05', '06a', '06b', '06c', '06d', '06e', '07a', '07b', '07c', '08'];
/* Yoğun bakım: kimlik 'NN' ya da 'NNa'… (data/dersler/yogun.js içindekiler). Dosyalar: css/ybX.css, data/dersler/yogun-X.js, js/ders/ybX.js. */
window.YB_HAZIR = ['01a', '01b', '01c', '01d', '02a', '02b', '02c', '03', '04a', '04b', '04c', '05a', '05b', '05c', '06a', '06b', '07a', '07b', '08', '09'];
/* Resüsitasyon: kimlik 'NNa'… (data/dersler/resus.js içindekiler). Dosyalar: css/rsX.css, data/dersler/resus-X.js, js/ders/rsX.js. */
window.RS_HAZIR = ['01a', '01b', '01c', '02a', '02b', '02c', '03', '04a', '04b', '05a', '05b', '05c', '06a', '06b'];
/* Ağrı: kimlik 'NNa'… (data/dersler/agri.js içindekiler). Dosyalar: css/agX.css, data/dersler/agri-X.js, js/ders/agX.js. */
window.AG_HAZIR = ['01a', '01b', '01c', '01d', '01e', '01f', '01g', '01h', '02a', '02b', '03a', '03b'];
/* Güncel literatür: kimlik 'NN' (data/dersler/literatur.js içindekiler). Dosyalar: css/ltX.css, data/dersler/literatur-X.js, js/ders/ltX.js. */
window.LT_HAZIR = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10'];
