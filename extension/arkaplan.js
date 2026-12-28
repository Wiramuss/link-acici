// Geri sayımlı sayfalar: sekme arkaya geçince sayfa geri sayımı durduruyor. Bu haber sayfaya ulaşmaz,
// geri sayım arkada da sürer. Süre kısalmaz. Sayfa kendi dinleyicisini eklemeden yüklenmeli (document_start).
for (const olay of ['visibilitychange', 'blur']) {
  window.addEventListener(olay, (e) => {
    if (e.target === window || e.target === document) e.stopImmediatePropagation();
  }, true);
}

// Bekleme süresi yalnız düğmede: sayaç 1'den başlatılır. Düğme sayfanın kendi koduyla çalışır, siteye giden bilgi değişmez.
// Site erken geçişi kabul etmeyip sayfayı yenilerse ikinci denemede normal süre beklenir.
window.addEventListener('DOMContentLoaded', () => {
  const dugme = document.querySelector('#continueButton[data-second]');
  if (!dugme) return;
  const ad = 'link-acici-hizli:' + location.pathname;
  if (Date.now() - Number(sessionStorage.getItem(ad) || 0) < 60000) return;
  sessionStorage.setItem(ad, Date.now());
  dugme.setAttribute('data-second', '1');
}, true);
