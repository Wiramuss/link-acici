// Link Açıcı: iki adımlı kısa link sayfalarını kendisi geçer.
// 1. adım (/XXXX): "I'm a human" formu. Cloudflare kontrolü görünmez şekilde
//    kendiliğinden tamamlanır; tamamlanınca butona basılır. Kontrol kutu
//    olarak çıkarsa sen tıklarsın, eklenti sonra devam eder.
// 2. adım (/go/XXXX): "Get Link" formu sayaç beklenmeden gönderilir.
(() => {
  const submitForm = (form) => {
    const btn = form.querySelector('button[type=submit], #btn-main');
    if (btn) btn.click();
    else HTMLFormElement.prototype.submit.call(form);
  };

  const label = (text) => {
    const el = document.createElement('div');
    el.textContent = text;
    el.style.cssText =
      'position:fixed;top:12px;right:12px;z-index:2147483647;padding:8px 12px;' +
      'background:#111;color:#fff;font:13px system-ui;border-radius:8px;opacity:.9';
    document.body.appendChild(el);
  };

  const goForm = document.querySelector('#form-go, form[action*="/xreallcygo/"]');
  if (goForm) {
    label('Link Açıcı: hedefe geçiliyor…');
    submitForm(goForm);
    return;
  }

  const capForm = document.querySelector('#form-captcha, form[action*="/go/"]');
  if (!capForm) return;

  label('Link Açıcı: doğrulama bekleniyor…');
  const started = Date.now();
  const timer = setInterval(() => {
    const ts = capForm.querySelector('[name="cf-turnstile-response"]');
    const rc = capForm.querySelector('[name="g-recaptcha-response"]');
    const ready = (!ts || ts.value) && (!rc || rc.value);
    // Doğrulama alanı hiç yoksa 1 sn sonra gönder; varsa dolmasını bekle.
    if (ready && (ts || rc || Date.now() - started > 1000)) {
      clearInterval(timer);
      submitForm(capForm);
    }
  }, 300);
})();
