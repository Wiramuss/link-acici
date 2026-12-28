// Link Açıcı: kısa link sayfaları. Site adına değil sayfanın yapısına bakar;
// hangi sitelerde çalışacağı manifest.json içinde yazar.
// "Robot değilim" kontrolüne dokunmaz: kutu çıkarsa sen işaretlersin, eklenti devam eder.
(() => {
  const $ = (s) => document.querySelector(s);
  const yol = location.pathname;
  if (yol === '/' || $('input[type=password]')) return; // ana sayfa, giriş ve kayıt sayfaları

  let kutu;
  const yaz = (metin) => {
    if (!kutu) {
      kutu = document.createElement('div');
      kutu.style.cssText =
        'position:fixed;top:12px;right:12px;z-index:2147483647;padding:8px 12px;pointer-events:none;' +
        'background:#111;color:#fff;font:13px system-ui;border-radius:8px;opacity:.9';
      document.body.appendChild(kutu);
    }
    kutu.textContent = 'Link Açıcı: ' + metin;
  };

  const bekle = (kosul) =>
    new Promise((tamam) => {
      const bak = () => {
        const sonuc = kosul();
        if (sonuc) tamam(sonuc);
        else setTimeout(bak, 250);
      };
      bak();
    });
  const sure = (ms) => new Promise((r) => setTimeout(r, ms));

  // Yalnız başka siteye giden gerçek http(s) adresi hedef sayılır.
  const hedef = (adres) => {
    try {
      const u = new URL(adres, location.href);
      return /^https?:$/.test(u.protocol) && u.hostname !== location.hostname ? u.href : null;
    } catch {
      return null;
    }
  };
  const git = (adres) => {
    yaz('hedefe geçiliyor…');
    location.href = adres;
  };

  const acik = (b) => b && !b.disabled && !b.classList.contains('disabled');
  const dogrulandi = () => {
    if (!$('.g-recaptcha, .h-captcha, .cf-turnstile, #captchaShortlink, [name$="-response"]')) return true;
    return [...document.querySelectorAll('[name$="-response"]')].some((a) => a.value);
  };

  // Site hata verip sayfayı yenilerse sonsuza kadar denemesin.
  const denemeHakki = () => {
    const ad = 'link-acici:' + yol;
    const n = Number(sessionStorage.getItem(ad) || 0) + 1;
    sessionStorage.setItem(ad, n);
    if (n > 5) yaz('olmadı, elle devam et');
    return n <= 5;
  };

  // Geri sayım, düğme, sonra asıl adres #main içine yazılır.
  const geriSayimli = async () => {
    yaz('geri sayım bekleniyor, başka sekmeye geçebilirsin…');
    const dugme = await bekle(() => {
      const b = $('#continueButton.btn-go');
      return acik(b) && b;
    });
    if (!denemeHakki()) return;
    dugme.click();
    git(await bekle(() => {
      const m = ($('#main')?.getAttribute('onclick') || '').match(/window\.open\("([^"]+)"/);
      return m && hedef(m[1]);
    }));
  };

  // AdLinkFly kullanan siteler, 1. sayfa: doğrulama formu.
  const dogrulama = async (form) => {
    await sure(1000);
    const gorunmez = $('#invisibleCaptchaShortlink'); // tıklanınca kontrolü sitenin kendisi yapar
    if (!gorunmez) {
      if (!dogrulandi()) yaz('doğrulama kutusunu işaretle, gerisi bende');
      await bekle(dogrulandi);
    }
    if (!denemeHakki()) return;
    yaz('devam ediliyor…');
    const dugme = gorunmez || form.querySelector('[type=submit], button');
    if (dugme) dugme.click();
    else form.requestSubmit();
  };

  // AdLinkFly, 2. sayfa: geri sayım bitince düğmeye asıl adres yazılır.
  const hazirLink = async () => {
    yaz('geri sayım bekleniyor…');
    git(await bekle(() => {
      const a = $('a.get-link, a#get-link, .get-link a');
      return acik(a) && hedef(a.getAttribute('href') || '');
    }));
  };

  // Adımlı sayfalar: aynı düğmeye birkaç adımda basılır.
  const adimli = async () => {
    for (let i = 0; i < 4; i++) {
      await sure(1500);
      if (!dogrulandi()) yaz('doğrulama kutusunu işaretle, gerisi bende');
      const dugme = await bekle(() => {
        const b = $('#submit-button, #continue');
        return acik(b) && dogrulandi() && b;
      });
      if (!denemeHakki()) return;
      yaz('devam ediliyor…');
      dugme.click();
    }
  };

  // Ara sayfa: bildirim izni ister, asıl adres sayfanın kodunda yazar. İzin verilmez.
  const bildirim = () => {
    for (const kod of document.scripts) {
      const m = kod.textContent.match(/\burl\s*=\s*['"](https?:[^'"]+)['"]/);
      if (m && hedef(m[1])) return git(hedef(m[1]));
    }
  };

  // Asıl adresi baştan "geç" düğmesinde duran siteler.
  const HAZIR = { 'adfoc.us': '.skip', 'cpmlink.net': '#btn-main', '1ink.cc': '#countingbtn' };
  const hazirSecici = HAZIR[location.hostname.replace(/^www\./, '')];

  if (/(^|\.)bildirim\.(link|vip|online)$/.test(location.hostname)) bildirim();
  else if (hazirSecici) bekle(() => hedef($(hazirSecici)?.getAttribute('href') || '')).then(git);
  else if ($('#continueButton')) geriSayimli();
  else if ($('form#link-view')) dogrulama($('form#link-view'));
  else if ($('.get-link, #get-link')) hazirLink();
  else if ($('#submit-button, #continue')) adimli();
})();
