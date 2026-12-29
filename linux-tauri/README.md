# SPACE GAME Credit Companion — Linux Desktop (Tauri v2)

Dieser Ordner enthält den **Linux-Desktop-Wrapper (Tauri v2)** für den SPACE GAME Credit Companion.
Er greift direkt auf den bestehenden `../companion`-Ordner als Frontend zu (keine doppelte Codebasis).

## Lokal unter Linux bauen (Ubuntu / Debian / SteamOS)

### 1. System-Abhängigkeiten installieren (einmalig)
```bash
sudo apt update
sudo apt install -y libwebkit2gtk-4.1-dev build-essential curl wget file \
  libxdo-dev libssl-dev libayatana-appindicator3-dev librsvg2-dev
```
*(Falls Rust noch nicht installiert ist: `curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh`)*

### 2. App bauen (`.AppImage` & `.deb`)
```bash
cd linux-tauri
npm install
npm run build
```

Die fertigen Pakete liegen anschließend unter:
- `linux-tauri/src-tauri/target/release/bundle/appimage/*.AppImage`
- `linux-tauri/src-tauri/target/release/bundle/deb/*.deb`

## Automatischer Build über GitHub Actions
Im Workflow [build-linux.yml](../.github/workflows/build-linux.yml) baut GitHub die Linux-Pakete automatisch auf `ubuntu-22.04`, sobald ein Release-Tag (`v*`) gepusht oder der Workflow manuell gestartet wird.

## Hinweise zu Linux (X11 vs. Wayland)
- **Offline-Funktion:** Alle Rechner, Guides, Kolonie-Planer, Fitting-Sim, Multibox-Flotte und Pocket Battle laufen 100 % offline.
- **Hangar-Screenshot-OCR:** Bleibt exklusiv für die Windows-`.exe` (nutzt Windows-WinRT-OCR).
- **Always-on-Top:** Funktioniert unter **X11** direkt über die Tauri-Window-API (`set_always_on_top`). Unter **Wayland** regelt das der jeweilige Fenstermanager (z. B. Rechtsklick auf Titelleiste → *„Immer im Vordergrund“*).
