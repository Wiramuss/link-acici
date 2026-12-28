<div align="center">

# Link Açıcı

**Gets you through the ad pages on shortened links.**

[Türkçe](README.md) · [Download](https://github.com/Wiramuss/link-acici/releases/latest) · [Report a problem](https://github.com/Wiramuss/link-acici/issues/new/choose)

![Link Açıcı on a sample page](docs/screenshots/ornek.png)

<sub>Taken on the sample page used by the tests.</sub>

</div>

A small extension for Chrome, Brave and Edge. When you open a shortened link, it handles the "wait", "continue" and "get link" steps and opens the real page. On-page messages are in Turkish.

- Presses the buttons and moves on once the destination is ready.
- Shortens the wait on some pages; on others it waits for the timer to finish.
- **If an "I'm not a robot" box appears, you tick it.** The extension does not solve it; it continues afterwards.

## Installation

1. Download **`link-acici-<version>.zip`** from [Releases](https://github.com/Wiramuss/link-acici/releases/latest).
2. Extract it to a permanent folder; the browser reads the extension from there.
3. Open `brave://extensions` (`chrome://extensions`, `edge://extensions`) and switch on **Developer mode**.
4. Click **Load unpacked** and pick the folder containing `manifest.json`.

## Security / virus scanning

- The [VirusTotal](https://www.virustotal.com) report for a release zip is added to the release notes once it has been scanned.
- Each release ships `SHA256SUMS.txt`; compare it with `Get-FileHash .\link-acici-1.2.0.zip -Algorithm SHA256`.
- No remote code, no `eval`, no data sent anywhere, no `permissions`. It runs only on the pages listed in `extension/manifest.json`.
- It does **not** check whether the destination page is safe.

## Note

An independent personal-use project, not affiliated with any link shortening service. Following the terms of the sites you use is up to you.

## License

[MIT](LICENSE)
