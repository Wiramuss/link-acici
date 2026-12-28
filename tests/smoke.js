#!/usr/bin/env node
// Gerçek (görünmez) Chromium'da örnek sayfalarla deneme. Bağımlılık yok.
// Kullanım: node tests/smoke.js   (tarayıcı yolu: CHROME_PATH)
"use strict";
const http = require("http");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawn } = require("child_process");

const js = (f) => `<script>${fs.readFileSync(path.join(__dirname, "../extension", f), "utf8")}</script>`;
const sayfa = (govde, son = "", bas = "") =>
  `<!doctype html><meta charset=utf-8><title>Örnek</title>${bas}<style>body{font:18px system-ui;margin:80px auto;max-width:640px}
  .reklam{background:#eee;color:#777;padding:50px;text-align:center;margin:24px 0}button,a{font-size:18px}</style>
  <h1>Örnek kısa link sayfası</h1><div class=reklam>Reklam alanı</div>${govde}${son}`;

const hedef = (ad) => `http://localhost:${port}/hedef/${ad}`; // farklı alan adı: sayfalar 127.0.0.1'de
let port;
const yollar = {
  "/iki/a": () => sayfa(`<form id=form-captcha action=/go/iki><button type=submit>Devam</button></form>`, js("iki-adim.js")),
  "/go/iki": () => sayfa(`<form id=form-go action=${hedef("iki")}><button type=submit>Get Link</button></form>`, js("iki-adim.js")),
  "/form/a": () => sayfa(`<form id=link-view action=/form/b><button type=submit>Devam</button></form>`, js("kisa.js")),
  "/form/b": () => sayfa(`<p>Lütfen bekle…</p><a class="get-link disabled" href="#">Get Link</a>
    <script>setTimeout(()=>{const a=document.querySelector('.get-link');a.href='${hedef("form")}';a.classList.remove('disabled')},2000)</script>`, js("kisa.js")),
  "/sayac/a": () => sayfa(`<div id=main></div><button id=continueButton class="btn-go disabled" data-second=60>Devam</button>
    <script>addEventListener('DOMContentLoaded',()=>{const b=document.querySelector('#continueButton');
    setTimeout(()=>b.classList.remove('disabled'),b.dataset.second*1000);
    b.onclick=()=>document.querySelector('#main').setAttribute('onclick','window.open("${hedef("sayac")}")')})</script>`,
    js("kisa.js"), js("arkaplan.js")),
  "/adim/a": () => sayfa(`<button id=submit-button>Devam</button>
    <script>let n=0;document.querySelector('#submit-button').onclick=()=>{if(++n===2)location='${hedef("adim")}'}</script>`, js("kisa.js")),
  "/kutu/a": () => sayfa(`<form id=link-view action=${hedef("kutu")}><div class=g-recaptcha><textarea name=g-recaptcha-response hidden></textarea>
    <p>☐ Robot değilim</p></div><button type=submit>Devam</button></form>`, js("kisa.js")),
};

const tarayici = [
  process.env.CHROME_PATH, "/usr/bin/google-chrome", "/usr/bin/chromium",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe",
].find((p) => p && fs.existsSync(p));
if (!tarayici) throw new Error("Chromium bulunamadı; CHROME_PATH ver.");

const varan = {};
const sunucu = http.createServer((q, r) => {
  const yol = q.url.split("?")[0];
  r.setHeader("content-type", "text/html; charset=utf-8");
  if (yol.startsWith("/hedef/")) {
    const ad = yol.slice(7);
    if (varan[ad]) varan[ad]();
    return r.end("HEDEF");
  }
  if (!yollar[yol]) r.statusCode = 404;
  r.end(yollar[yol] ? yollar[yol]() : "");
});

function dene(ad, varmali, sure) {
  return new Promise((tamam) => {
    const profil = fs.mkdtempSync(path.join(os.tmpdir(), "link-acici-"));
    const p = spawn(tarayici, ["--headless=new", "--disable-gpu", "--no-first-run", "--no-sandbox", "--remote-debugging-port=0",
      `--user-data-dir=${profil}`, `http://127.0.0.1:${port}/${ad}/a`], { stdio: "ignore" });
    let bitti = false;
    const son = (vardi) => {
      if (bitti) return;
      bitti = true;
      clearTimeout(zaman);
      p.once("exit", () => {
        try { fs.rmSync(profil, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }); } catch {}
        const iyi = vardi === varmali;
        console.log(`${iyi ? "ok  " : "HATA"} ${ad}: ${vardi ? "hedefe vardı" : "hedefe gitmedi"}`);
        tamam(iyi);
      });
      p.kill();
    };
    const zaman = setTimeout(() => son(false), sure);
    varan[ad] = () => son(true);
  });
}

sunucu.listen(process.env.PORT || 0, async () => {
  port = sunucu.address().port;
  if (process.argv[2] === "--serve") return console.log(`http://127.0.0.1:${port}/kutu/a`);
  // "kutu": doğrulama işaretlenmeden form gönderilmemeli.
  const s = await Promise.all([
    dene("iki", true, 25000), dene("form", true, 25000), dene("sayac", true, 25000),
    dene("adim", true, 25000), dene("kutu", false, 12000),
  ]);
  process.exit(s.every(Boolean) ? 0 : 1);
});
