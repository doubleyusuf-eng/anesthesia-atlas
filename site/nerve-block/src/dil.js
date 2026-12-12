// Dil: sayfanın <html lang> değerinden (tr | en | es). Türkçe kök sayfa; en/ ve es/ alt klasörleri.
export const DIL = (() => {
  const l = (document.documentElement.lang || 'tr').slice(0, 2).toLowerCase();
  return ['tr', 'en', 'es'].includes(l) ? l : 'tr';
})();
/** Üç dilli metinden geçerli dildekini seç: L({ tr: '…', en: '…', es: '…' }) */
export const L = (o) => o[DIL] ?? o.tr;
/** Sitenin kök adresi (models/, gorseller/ buna göre; en/ ve es/ sayfalarında da doğru çalışır) */
export const KOK = new URL('../', import.meta.url).href;
/** Ondalık ayırıcı: TR ve ES virgül, EN nokta */
export const ondalik = (s) => (DIL === 'en' ? s : s.replace('.', ','));
