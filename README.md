<div align="center">
  <img src="companion/logo.png" alt="SPACE GAME Credit Companion Logo" width="96" />
  <h1>SPACE GAME Credit Companion</h1>
  <p>
    <strong>by <a href="https://www.youtube.com/channel/UCB1Janux_VswjSvht5AzxTw">Quiq Aerospace</a></strong>
  </p>
  <p>
    <img src="https://img.shields.io/badge/SPACE_GAME-0.6.1--alpha-F5B700?style=flat-square&labelColor=18181B" alt="SPACE GAME 0.6.1-alpha" />
    <img src="https://img.shields.io/badge/100%25_Offline-Kein_Server-22C55E?style=flat-square&labelColor=18181B" alt="100% Offline" />
    <a href="LICENSE"><img src="https://img.shields.io/badge/Lizenz-MIT-A1A1AA?style=flat-square&labelColor=18181B" alt="MIT License" /></a>
    <a href="https://www.youtube.com/channel/UCB1Janux_VswjSvht5AzxTw"><img src="https://img.shields.io/badge/YouTube-Quiq_Aerospace-F5B700?style=flat-square&logo=youtube&logoColor=FF0000&labelColor=18181B" alt="YouTube Quiq Aerospace" /></a>
  </p>
  <p>
    100 % eigenständiges Windows-Overlay (<code>.exe</code>), OBS-Widget &amp; optionale Online-WebApp für <strong>SPACE GAME</strong>.<br />
    Kein Eingriff in den Spielclient – alle Spieldaten, Loadouts &amp; Einstellungen bleiben lokal auf deinem PC.
  </p>
  <p>
    <a href="https://github.com/OvelAlla/spacegame-credit-companion/releases/latest">
      <img src="https://img.shields.io/badge/WINDOWS--OVERLAY_(.EXE)_LADEN-%E2%86%92-F5B700?style=for-the-badge&labelColor=18181B" alt="Windows-Overlay (.exe) laden" />
    </a>
    <a href="https://ovelalla.github.io/spacegame-credit-companion/">
      <img src="https://img.shields.io/badge/ONLINE--WEBAPP_(OPTIONAL)-%E2%86%92-27272A?style=for-the-badge&labelColor=18181B" alt="Online-WebApp starten" />
    </a><br />
    <sub>Overlay-Download: <a href="https://github.com/OvelAlla/spacegame-credit-companion/releases/latest">GitHub Releases (SpaceGameCompanion.exe)</a> · Browser-Version: <a href="https://ovelalla.github.io/spacegame-credit-companion/">ovelalla.github.io/spacegame-credit-companion</a></sub>
  </p>
</div>

---

## Vorschau

<div align="center">
  <a href="https://ovelalla.github.io/spacegame-credit-companion/">
    <img src="docs/screenshots/beste-wege.jpg" alt="Beste Wege — Aktivitäten-Ranking, Frachtraum- & Chargen-Check und Meilensteine" width="100%" />
  </a>
  <br />
  <sub><em>Beste Wege — Aktivitäten-Ranking, Frachtraum- &amp; Chargen-Check &amp; Meilensteine</em></sub>
</div>

<br />

| Einsteiger — Road to Weasel | Fitting-Sim — Energiebilanz &amp; lokale Loadouts |
| :---: | :---: |
| [<img src="docs/screenshots/einsteiger-road-to-weasel.jpg" alt="Einsteiger — Road to Weasel Checkliste & Kampf-Preset" width="100%" />](docs/screenshots/einsteiger-road-to-weasel.jpg) | [<img src="docs/screenshots/fitting-sim-loadouts.jpg" alt="Fitting-Sim — Energiebilanz & lokale Loadouts" width="100%" />](docs/screenshots/fitting-sim-loadouts.jpg) |

---

## So nutzt du die App

### 1. Windows-Overlay-App (`SpaceGameCompanion.exe`) — empfohlen für Spieler
* Lade **`SpaceGameCompanion.exe`** direkt unter [**GitHub Releases**](https://github.com/OvelAlla/spacegame-credit-companion/releases/latest) herunter und starte sie per Doppelklick.
* **Keine Installation nötig:** Portable Single-File-`.exe` mit eingebauter Laufzeit – kein `.NET`-Install, kein ZIP-Entpacken, kein `cmd.exe` und kein Browser-Hack. *(Nutzt lediglich die in Windows 10/11 enthaltene Edge WebView2-Komponente.)*
* **Wichtige Spiel-Einstellung:** Stelle in *SPACE GAME* unter Grafik **Vollbild (randlos) / Borderless** oder **Fenstermodus** ein *(bei exklusivem Vollbild verdeckt Windows jedes Overlay und fängt `Alt+F8` ab)*.
* **Windows SmartScreen-Hinweis:** Bei einer neuen, nicht kostenpflichtig signierten Open-Source-`.exe` zeigt Windows ggf. *„Der Computer wurde durch Windows geschützt“* → klicke auf **Weitere Informationen → Trotzdem ausführen**.
* **Falls `Alt+F8` nicht reagiert:** Unten rechts in der Windows-Taskleiste erscheint das gelbe **Tray-Icon** (Rechtsklick-Menü steuert Ein-/Ausblenden, Transparenz & Immer im Vordergrund auch per Maus). Belegt NVIDIA/AMD/Discord `Alt+F8` oder läuft das Spiel als Administrator, starte `SpaceGameCompanion.exe` ebenfalls als Administrator.

| Steuerung | Funktion |
| :--- | :--- |
| **`Alt + F8`** | Overlay ein- / ausblenden |
| **`Alt + F9`** | Transparenz wechseln (`100 %` / `85 %` / `70 %` / `55 %`) |
| **`Deckkraft-Slider`** | Stufenlose Live-Transparenz (`40 % – 100 %`) direkt in der Statusleiste |
| **`Alt + F10`** | Immer im Vordergrund (Always-on-Top) an / aus |
| **`Strg + K`** | Globale Schnellsuche (Items, Schiffe, Module, Systeme, Guides) |

### 2. Direkt im Browser (optional — ohne Download)
Öffne **[https://ovelalla.github.io/spacegame-credit-companion/](https://ovelalla.github.io/spacegame-credit-companion/)** auf dem Zweitmonitor, Laptop oder Handy. Alle deine Eingaben, Loadouts und Timer werden lokal in deinem Browser gespeichert.  
*(Hinweis: Systemweite Hotkeys wie `Alt+F8` / `Alt+F9` / `Alt+F10` und das Schweben über dem Spiel funktionieren technisch nur in `SpaceGameCompanion.exe`.)*

### 3. OBS-Widget für Streamer
* Direkt online als **Browser-Quelle** in OBS einbinden:
  `https://ovelalla.github.io/spacegame-credit-companion/companion/obs-widget.html` *(oder lokal via `Start-OBS-Widget.bat`)*.
* Optional direkt per URL-Parameter steuerbar:
  `?title=ROAD%20TO%20WEASEL&current=25000&target=120000&rate=18500`

---

## Module & Features

1. **Einsteiger** – Interaktive *Road to Weasel*-Checkliste (inkl. Wiki-Combat-Preset), *Nach der Weasel* (Sprungantrieb I, Stargate, Sprungtanks & nächste Schiffe), *App-Hilfe & Overlay*, *Erste Schritte & Steuerung*, *Energie & Notfälle* sowie *Systeme & Schiffe*-Atlas.
2. **Beste Wege** – Ranking profitabler Aktivitäten pro Stunde inkl. exakter Berücksichtigung von Abbau-Zyklen und übrigem Frachtraum-Restplatz (verhindert unnötige Leerfahrten).
3. **Optimierer** – Inventar-, Erz-, Raffinerie- und Frachtraum-Optimierer mit 1-Klick-Beispiel-Presets.
4. **Markt & Routen** – Marktpreise mit Min-/Max-Spannen, Handelsrouten, kompletter Modulvergleich sowie Warp- & Sprung-Rechner.
5. **Fitting-Sim** – Schiffs-Ausstattung mit Idle-/Peak-Energiebilanz (CPU, Powergrid, Harness/Akku/Solar) sowie lokalen Loadouts inkl. JSON-Export/-Import.
6. **Ziel-Rechner** – Ressourcen- & Zeitplanung als Multi-Ziel-Warenkorb mit Vergleich für 1 vs. 3 Produktionslinien.
7. **Timer & OBS** – Direkter Route-Timer im Header verknüpft mit gespeicherten Loadouts und Performance-Statistiken, Countdown-Timer (Marktwechsel, Staffel 2, Fabrik/Booster), Session-Log & OBS-Ziele.
8. **Kolonie** – Kolonie-Planer für Module, Arbeitskräfte, Versorgung und Produktion.
9. **PvE-Kampf** – Gegnerwellen-, DPS- und Tank-/Überlebens-Rechner für PvE-Kampfgebiete.

---

## Hinweis & Credits

* **Inoffizielles Community- / Fan-Tool** von [**Quiq Aerospace**](https://www.youtube.com/channel/UCB1Janux_VswjSvht5AzxTw).
* Dieses Tool liest **keinen** Arbeitsspeicher aus, manipuliert keine Netzwerkdaten und greift in keiner Weise in den laufenden Spielclient ein. Alle Berechnungen basieren auf statischen Katalog- und Community-Daten.
* **Datenschutz:** Alle Spieldaten, Loadouts und Timer bleiben zu 100 % lokal in deinem Browser. Die Online-Version auf GitHub Pages nutzt lediglich einen anonymen, **cookie-freien** Aufrufzähler ([GoatCounter](https://www.goatcounter.com)); lokal und im Overlay bleibt die App vollständig offline.
* **SPACE GAME** sowie die verwendeten Schiffs-Icons stammen von **Monkey Cab Studio**.
* Großer Dank an das deutschsprachige [**SPACE GAME Community-Wiki**](https://spacegame-wiki.lomengrace.de/de/) für Einsteiger-Guides, Mechanik-Erklärungen und Referenzdaten.

Lizenziert unter der [MIT License](LICENSE).

---

<details>
<summary>Für Entwickler: Desktop-EXE selbst bauen, Legacy-Skripte &amp; Tests</summary>

* **Self-Contained Desktop-EXE (`.NET 8` + WebView2, `win-x64`) bauen:** Im Ordner `desktop/` liegt das WinForms-WebView2-Projekt. Mit installiertem **.NET 8 SDK** unter Windows einfach `Build-Exe.bat` ausführen (`--self-contained true` Single-File) → erzeugt die eigenständige `SpaceGameCompanion.exe`.
* **Legacy-Skript-Fallbacks (falls gewünscht):** `Start-Overlay.bat` (PowerShell + Edge/Chrome `--app`) und `Start-WebApp.bat` bleiben als schlanke Skript-Varianten im Repo erhalten.
* **Berechnungs-Tests ausführen:**
  ```powershell
  node companion/test-calculator.js
  ```

</details>
