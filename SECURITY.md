# Güvenlik politikası / Security policy

## Desteklenen sürümler
Yalnızca en son sürüm desteklenir. / Only the latest release is supported.

## Açık bildirme / Reporting a vulnerability
Güvenlik açığı bulduysan lütfen herkese açık issue açma. Bunun yerine bu depodaki
**Security → Report a vulnerability** yolunu kullan.
Please do not open a public issue; use GitHub's private "Report a vulnerability" feature.

## Eklenti neyi yapar / yapmaz
- Uzaktan kod çalıştırmaz, `eval` kullanmaz, dış sunucuya veri göndermez.
- Yalnızca `extension/manifest.json` içindeki sayfalarda çalışır; `permissions` listesi yoktur.
- "Robot değilim" kontrolünü çözmez ya da atlatmaz.
- Hedef sayfanın güvenli olup olmadığını denetlemez.
