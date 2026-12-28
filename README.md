<div align="center">

# Link Açıcı

**Kısaltma linklerindeki reklam sayfalarını senin yerine geçer.**

[![Sürüm](https://img.shields.io/github/v/release/Wiramuss/link-acici?label=s%C3%BCr%C3%BCm)](https://github.com/Wiramuss/link-acici/releases/latest)
[![Lisans](https://img.shields.io/github/license/Wiramuss/link-acici)](LICENSE)
[![CI](https://github.com/Wiramuss/link-acici/actions/workflows/ci.yml/badge.svg)](https://github.com/Wiramuss/link-acici/actions/workflows/ci.yml)
[![CodeQL](https://github.com/Wiramuss/link-acici/actions/workflows/codeql.yml/badge.svg)](https://github.com/Wiramuss/link-acici/actions/workflows/codeql.yml)

[English](README.en.md) · [İndir](https://github.com/Wiramuss/link-acici/releases/latest) · [Sorun bildir](https://github.com/Wiramuss/link-acici/issues/new/choose)

![Link Açıcı örnek sayfada](docs/screenshots/ornek.png)

<sub>Görüntü, testlerdeki örnek sayfadan alınmıştır.</sub>

</div>

Chrome, Brave ve Edge için küçük bir eklenti. Kısaltılmış bir linke tıkladığında "bekle", "devam et", "linki al" adımlarını kendisi yapar ve asıl sayfayı açar.

## Özellikler

- Düğmelere kendisi basar, hedef adres hazır olunca oraya geçer.
- Bazı sayfalarda bekleme süresini kısaltır; diğerlerinde sürenin bitmesini bekler.
- Sağ üstte ne yaptığını yazan küçük bir kutu gösterir.
- Ayar, hesap ya da kayıt yoktur.

**"Robot değilim" kutusu çıkarsa onu sen işaretlersin.** Eklenti bu kontrolü çözmez; sen işaretleyince devam eder.

## Kurulum

Eklenti mağazada değildir; elle yüklenir (1 dakika).

1. [Releases](https://github.com/Wiramuss/link-acici/releases/latest) sayfasından **`link-acici-<sürüm>.zip`** dosyasını indir.
2. Zip'i **kalıcı bir klasöre çıkar**. Yükledikten sonra klasörü silme ya da taşıma; tarayıcı eklentiyi oradan okur.
3. Adres çubuğuna `brave://extensions` yaz (Chrome: `chrome://extensions`, Edge: `edge://extensions`) ve **Geliştirici modu**nu aç.
4. **Paketlenmemiş öğe yükle**'ye tıkla ve içinde `manifest.json` olan klasörü seç.

**Güncelleme:** yeni zip'i eski klasörün üzerine çıkar, sonra eklentiler sayfasında **yenile** düğmesine bas.

## Güvenlik / virüs taraması

- Sürüm zip'inin [VirusTotal](https://www.virustotal.com) raporu, tarandığında sürüm notlarına eklenir.
- Her sürümle birlikte **`SHA256SUMS.txt`** yayınlanır. İndirdiğin dosyayı PowerShell'de doğrulayabilirsin:

  ```powershell
  Get-FileHash .\link-acici-1.2.0.zip -Algorithm SHA256
  ```

- Uzaktan kod yoktur, `eval` kullanılmaz, hiçbir sunucuya veri gönderilmez.
- `permissions` listesi yoktur: geçmişine, sekmelerine ya da çerezlerine erişim istemez. Yalnızca `extension/manifest.json` içindeki sayfalarda çalışır.
- Eklenti, açılan hedef sayfanın güvenli olup olmadığını **denetlemez**. Tanımadığın linklere yine dikkat et.

## Sık sorulanlar

**Bir linkte çalışmadı.** Siteler sayfalarını sık değiştirir. [Hata bildirimi](https://github.com/Wiramuss/link-acici/issues/new/choose) aç ve linki ekle.

**"Olmadı, elle devam et" yazıyor.** Site sayfayı birkaç kez yeniledi; sonsuz döngüye girmemek için eklenti durur. Adımları elle tamamla.

**Firefox / mobil?** Şimdilik yalnızca Chromium tabanlı masaüstü tarayıcılar.

## Geliştirme

```
node tests/smoke.js      # örnek sayfalarla tarayıcı testi
node scripts/package.js  # dist/ içine zip üretir
```

Katkı için bkz. [CONTRIBUTING.md](CONTRIBUTING.md).

## Not

Kişisel kullanım için yapılmış, bağımsız bir projedir; hiçbir link kısaltma hizmetiyle bağlantısı yoktur. Kullandığın sitelerin koşullarına uymak sana aittir.

## Lisans

[MIT](LICENSE)
