<div align="center">
  <img src="companion/logo.png" alt="SPACE GAME Credit Companion Logo" width="96" />
  <h1>SPACE GAME Credit Companion</h1>
  <p>
    <strong>by <a href="https://www.youtube.com/channel/UCB1Janux_VswjSvht5AzxTw">Quiq Aerospace</a></strong>
  </p>
  <p>
    <a href="https://github.com/OvelAlla/spacegame-credit-companion/releases/latest"><img src="https://img.shields.io/github/v/release/OvelAlla/spacegame-credit-companion?include_prereleases&label=Release&color=F5B700&style=flat-square&labelColor=18181B" alt="Aktuelles Release" /></a>
    <a href="https://github.com/OvelAlla/spacegame-credit-companion/releases"><img src="https://img.shields.io/github/downloads/OvelAlla/spacegame-credit-companion/total?label=Downloads&color=22C55E&style=flat-square&labelColor=18181B" alt="GitHub Downloads" /></a>
    <img src="https://img.shields.io/badge/SPACE_GAME-0.7.3--alpha-F5B700?style=flat-square&labelColor=18181B" alt="SPACE GAME 0.7.3-alpha" />
    <img src="https://img.shields.io/badge/100%25_Offline--Kern-Kein_Server-22C55E?style=flat-square&labelColor=18181B" alt="100% Offline-Kern" />
    <a href="LICENSE"><img src="https://img.shields.io/badge/Lizenz-Freeware_(No--Clone)-A1A1AA?style=flat-square&labelColor=18181B" alt="Community Freeware (No-Clone)" /></a>
    <a href="https://www.youtube.com/channel/UCB1Janux_VswjSvht5AzxTw"><img src="https://img.shields.io/badge/YouTube-Quiq_Aerospace-F5B700?style=flat-square&logo=youtube&logoColor=FF0000&labelColor=18181B" alt="YouTube Quiq Aerospace" /></a>
  </p>
  <p>
    100 % eigenständiges Windows-Overlay (<code>.exe</code>), Linux-Desktop-App (<code>.AppImage</code> / <code>.deb</code>), OBS-Widget &amp; optionale Online-WebApp für <strong>SPACE GAME</strong>.<br />
    Kein Eingriff in den Spielclient – alle Spieldaten, Loadouts &amp; Einstellungen bleiben lokal auf deinem PC.
  </p>
  <p>
    <a href="https://github.com/OvelAlla/spacegame-credit-companion/releases/latest">
      <img src="https://img.shields.io/badge/WINDOWS--OVERLAY_(.EXE)_LADEN-%E2%86%92-F5B700?style=for-the-badge&labelColor=18181B" alt="Windows-Overlay (.exe) laden" />
    </a>
    <a href="https://github.com/OvelAlla/spacegame-credit-companion/releases/latest">
      <img src="https://img.shields.io/badge/LINUX_(.APPIMAGE_%2F_.DEB)_TEST-%E2%86%92-38BDF8?style=for-the-badge&labelColor=18181B" alt="Linux AppImage/deb laden" />
    </a>
    <a href="https://ovelalla.github.io/spacegame-credit-companion/">
      <img src="https://img.shields.io/badge/ONLINE--WEBAPP_(OPTIONAL)-%E2%86%92-27272A?style=for-the-badge&labelColor=18181B" alt="Online-WebApp starten" />
    </a><br />
    <sub>Downloads: <a href="https://github.com/OvelAlla/spacegame-credit-companion/releases/latest">GitHub Releases (.exe / .AppImage / .deb)</a> · Browser-Version: <a href="https://ovelalla.github.io/spacegame-credit-companion/">ovelalla.github.io/spacegame-credit-companion</a></sub>
  </p>
</div>

---

## Highlights der aktuellen Version (`v0.8.0`)

* **Großes Kolonie-Rechner-Upgrade *(Robnex-Edition + Ingame-Tests)*:**
  * **Exakte Spielregeln:** Gänge &amp; Gangknoten zählen **nicht** mehr ins 35er-Gebäudelimit; Protein-Verbrauch rechnet exakt nach `min(Bedarf, Produktion)`; Warnung bei **&gt; 5 Klonkammern je Klonzentrum** (kein künstliches Luftkuppel-Limit).
  * **Besetzung je Gebäude-Instanz:** Stelle Arbeitsklone pro Gebäude einzeln ein (z. B. `5/6`) oder verteile sie per **„Vorschlag setzen“** optimal.
  * **Speichern, Vergleichen &amp; Warenkorb:** Speichere Setups, vergleiche **Basis → Ziel**, plane mit **„Nur Upgrade“**, hake `fertig / gesamt`, **T1-Rohstoffe** und **T2/T3-Zwischenprodukte** ab (inkl. getrennter Fabrik- vs. Raffinerie-Kosten) und exportiere per **JSON** oder **Discord-Markdown**.
  * **`Alt` / `Shift` Hover-Infoboxen:** Halte `Alt` oder `Shift` gedrückt und fahre über Gebäude, Erzeugnisse oder Bauteile für Rezepte, *„Verwendet für“*, Raten &amp; **Herstellkosten vs. Direktkauf**.
* **NEU: Multibox-Flotten-Rechner (1–3 Accounts · MinMax-Planer):** Plane deine 2er- oder 3er-Flotte für **Mining &amp; Logistik** (inkl. Zero-Downtime-Check, Argonaut `-50 %` Warp-Bonus &amp; Solo-Vergleich) oder **3er-Kampf-Squads** (Gesamt-DPS/EHP &amp; Dreadnought-Ready-Check) — inkl. 4 Schnell-Presets &amp; MinMax-Guide.
* **NEU: Linux Desktop-Version (Tauri v2 · `.AppImage` &amp; `.deb` — Tester gesucht!):** Eigener Wrapper im Ordner `linux-tauri/` mit automatischem GitHub-Actions-Build. Linux- und Steam-Deck-Tester sind herzlich willkommen!
* **`0.7.3-alpha` Daten-Sync &amp; Changelogs:** Weasel auf **2 High-Slots** angepasst, Kampflohn ab Procyon (`-25 %` / `-44 %`) &amp; normalisierte Kampfbeute-Preise übernommen sowie vollständige **`0.7.3-alpha`**-Patchnotes (Orden-Verleihung, Sammelordner, 2 Eisen-Gürtel in tau Ceti/Alpha Centauri) im Changelogs-Tab ergänzt.
* **Discord-Markdown-Export &amp; Fitting-Fixes *(Robnex / DeSorcer)*:** Fitting-Sim exportiert Builds direkt als Discord-Markdown; Schiffs-Presets enthalten passende Batterien inkl. Abdock-Warnung.
* **„Liquid Glass × Deep-Space HUD“, Startseite &amp; `F9` Mini-HUD:** Transluzente Rauchglas-Panels, feste 2-Spalten-Desktop-Sidebar, Kachel-Startseite mit Auto-Fortsetzen, **`F9` Mini-HUD**, 4 App-Themes (`🎨`) und chronologischer **Ziel-Rechner** (*Phase 1: Raffinerie → Phase 2: Fabrik*).

---

## Vorschau

| Startseite „Mission Control“ (Mechanic - Blau) | Einsteiger — Road to Weasel (Standard - Gelb) |
| :---: | :---: |
| [<img src="docs/screenshots/startseite-mission-control.jpg" alt="Startseite — Mission Control im Liquid-Glass-Design (Mechanic - Blau)" width="100%" />](docs/screenshots/startseite-mission-control.jpg) | [<img src="docs/screenshots/einsteiger-road-to-weasel.jpg" alt="Einsteiger — Road to Weasel Checkliste im Standard-Gelb-Theme" width="100%" />](docs/screenshots/einsteiger-road-to-weasel.jpg) |
| **Beste Wege (Verse - Lila)** | **Chronologischer Ziel-Rechner (Medic - Rot)** |
| [<img src="docs/screenshots/beste-wege.jpg" alt="Beste Wege — Frachtraum- & Chargen-Check im Verse-Lila-Theme" width="100%" />](docs/screenshots/beste-wege.jpg) | [<img src="docs/screenshots/ziel-rechner-chronologisch.jpg" alt="Ziel-Rechner — Chronologischer Bauplan im Medic-Rot-Theme" width="100%" />](docs/screenshots/ziel-rechner-chronologisch.jpg) |
| **Markt-Börse &amp; Reset-Analyse** | **Virtueller Kolonie-Layout-Builder** |
| [<img src="docs/screenshots/markt-boerse.jpg" alt="Markt & Routen — Interstellare Börse & Zyklus-Reset-Chart" width="100%" />](docs/screenshots/markt-boerse.jpg) | [<img src="docs/screenshots/kolonie-layout-builder.jpg" alt="Kolonie — Virtueller Kolonie-Layout-Builder" width="100%" />](docs/screenshots/kolonie-layout-builder.jpg) |

---

## So nutzt du die App

### 1. Windows-Overlay-App (`SpaceGameCompanion.exe`) — empfohlen für Spieler
* Lade **`SpaceGameCompanion.exe`** direkt unter [**GitHub Releases**](https://github.com/OvelAlla/spacegame-credit-companion/releases/latest) herunter und starte sie per Doppelklick.
* **Keine Installation nötig:** Portable Single-File-`.exe` mit eingebauter Laufzeit – kein `.NET`-Install, kein ZIP-Entpacken, kein `cmd.exe` und kein Browser-Hack. *(Nutzt lediglich die in Windows 10/11 enthaltene Edge WebView2-Komponente.)*
* **Immer aktuell:** Der **Update-Button oben rechts** und der Menüpunkt *„Nach Updates suchen“* im Tray-Icon prüfen auf Wunsch bzw. beim Start automatisch gegen GitHub Releases und verlinken direkt auf das neue Release (ohne riskante Selbst-Überschreibung).
* **Single-Instance & Tray-Icon:** Ein erneuter Doppelklick auf die `.exe` holt ein ausgeblendetes Overlay sofort wieder nach vorn. Unten rechts in der Windows-Taskleiste steuert das gelbe **Tray-Icon** Ein-/Ausblenden, Transparenz, *Immer im Vordergrund* und den Update-Check jederzeit per Maus.
* **Wichtige Spiel-Einstellung:** Stelle in *SPACE GAME* unter Grafik **Vollbild (randlos) / Borderless** oder **Fenstermodus** ein *(bei exklusivem Vollbild überdeckt Windows jedes Overlay und fängt systemweite Hotkeys ab)*.
* **Hotkey-Konflikte (NVIDIA App / GeForce Experience / AMD / Discord):** Sind `Alt + F8 / F9 / F10` bereits durch ein anderes Programm belegt, weicht das Overlay automatisch auf **`Strg + Alt + F8 / F9 / F10`** aus und zeigt den aktuell aktiven Hotkey im UI an. Läuft das Spiel als Administrator, starte `SpaceGameCompanion.exe` ebenfalls als Administrator.
* **Windows SmartScreen-Hinweis:** Bei einer neuen, nicht kostenpflichtig signierten Freeware-`.exe` zeigt Windows ggf. *„Der Computer wurde durch Windows geschützt“* → klicke auf **Weitere Informationen → Trotzdem ausführen**.

| Steuerung | Funktion |
| :--- | :--- |
| **`Alt + F8`** *(Fallback: `Strg + Alt + F8`)* | Overlay ein- / ausblenden |
| **`Alt + F9`** *(Fallback: `Strg + Alt + F9`)* | Transparenz wechseln (`100 %` / `85 %` / `70 %` / `55 %`) |
| **`Deckkraft-Slider`** | Stufenlose Live-Transparenz (`40 % – 100 %`) direkt in der Statusleiste |
| **`Alt + F10`** *(Fallback: `Strg + Alt + F10`)* / **Pin-Button** | Immer im Vordergrund (Always-on-Top) an / aus (inkl. Titelzeilen-Hinweis `[Immer im Vordergrund]`) |
| **Update-Button (oben rechts)** | Manuelle Prüfung gegen GitHub Releases + Anzeige verfügbarer Updates *(grün = aktuell, rot pulsierend = Update verfügbar)* |
| **`Strg + K`** | Globale Schnellsuche (Items, Schiffe, Module, Systeme, Guides) |

### 2. Linux Desktop-App (`.AppImage` / `.deb` — Testbuild)
* Lade das `.AppImage` oder `.deb` direkt unter [**GitHub Releases**](https://github.com/OvelAlla/spacegame-credit-companion/releases/latest) herunter (gebaut über Tauri v2 / `WebKitGTK` aus `linux-tauri/`).
* **`.AppImage` starten:** Datei ausführbar machen (`chmod +x *.AppImage`) und per Doppelklick oder Terminal starten.
* **`.deb` (Ubuntu / Debian):** `sudo apt install ./spacegame-companion_*.deb`
* **Tester gesucht:** Feedback zu Ubuntu, Arch, Fedora oder Steam Deck (SteamOS) gerne im SPACE GAME Discord teilen!

### 3. Direkt im Browser (optional — ohne Download)
Öffne **[https://ovelalla.github.io/spacegame-credit-companion/](https://ovelalla.github.io/spacegame-credit-companion/)** auf dem Zweitmonitor, Laptop oder Handy. Alle deine Eingaben, Loadouts und Timer werden lokal in deinem Browser gespeichert (inkl. Update-Hinweis in der Titelzeile).  
*(Hinweis: Systemweite Hotkeys wie `Alt + F8 / F9 / F10` und das Schweben über dem Spiel funktionieren technisch nur in `SpaceGameCompanion.exe`.)*

### 4. OBS-Widget für Streamer
* Direkt online als **Browser-Quelle** in OBS einbinden:
  `https://ovelalla.github.io/spacegame-credit-companion/companion/obs-widget.html` *(oder lokal via `Start-OBS-Widget.bat`)*.
* Optional direkt per URL-Parameter steuerbar:
  `?title=ROAD%20TO%20WEASEL&current=25000&target=120000&rate=18500`

---

## Module & Features

0. **Startseite (Landingpage)** – Kachel-Übersicht über alle 12 Module für den ersten App-Start; danach setzt die App automatisch deinen letzten geöffneten Tab und alle Einstellungen fort.
1. **Einsteiger** – Interaktive *Road to Weasel*-Checkliste (`500.000 Cr` + Zwischenschritte *Tyr / Maulwurf / Argonaut*), *Nach der Weasel* (Sprungantrieb I, Stargate, Sprungtanks & alle 9 Systeme), *App-Hilfe & Overlay*, *Erste Schritte & Steuerung* (inkl. WASD), *Energie & Notfälle* sowie *Systeme & Schiffe*-Atlas.
2. **Beste Wege** – Aktivitäten-Ranking (`Cr/h`) inkl. Warp-Verschleiß, Sprit, Linsen, exakter 30s-Abbau-Zyklen und Frachtraum-Restplatz-Check – plus **direkter Fabrik- & Verkaufsplan** in `#1 Empfehlung für dein Setup`, dynamische High-Slots (bis 4× Laser, z. B. auf der Moskva) und Meilenstein-Roadmap.
3. **Optimierer** – Inventar-, Erz-, Raffinerie- und Frachtraum-Optimierer mit 1-Klick-Beispiel-Presets, automatischem Lagerabgleich mit dem Rezepte-Rechner sowie **experimentellem Hangar-Screenshot-Import (Windows-OCR mit Vorschau, exklusiv in `SpaceGameCompanion.exe`)**.
4. **Markt & Routen** – Fünf Unterbereiche: **Börse & Preis-Chart** (interaktives offline SVG-Börsendiagramm für *Zyklus- & Reset-Verlauf* und *Lagerstand-Kurve 0–300 %*, **Stack-Verkaufs-Optimizer**, **Markt-Reset-Radar** und **System-Bestpreis**), **Rezepte & Rechner** (`1×–20×` Batch, Top-20-Ranking, Bewertungs-Modi *Markt / Eigenbau / Gefarmt*, `40 Eridani B`-Toggle, Lager-Check), **Erz-Vergleich** (*Roh vs. Raffinerie 90 % vs. Bord-Schmelze 70 %*), **Handelsrouten (alle 9 Systeme)** sowie **Eigene Marktlage-Flags** (*Knapp / Normal / Voll*).
5. **Fitting-Sim** – Schiffs-Ausstattung für alle **9 Spielerschiffe** mit **umschaltbarem Layout (Klassik-Dropdowns oder Kachel-Ansicht by Robnex)**, Idle-/Peak-Energiebilanz (CPU, Powergrid, Kabelbaum/Akku/Solar) und lokalen Loadouts inkl. JSON-Export/-Import – plus **Modulvergleich** (alle 68+ Module) und **Warp- & Sprung-Rechner** (`10 %` Sprung-Verschleiß, `1/3` Warp-Sprit).
6. **Ziel-Rechner** – Zwei Unterbereiche: **Bauplan & Ressourcen** (rekursive Ressourcen- & Zeitplanung bis zum Roherz als Multi-Ziel-Warenkorb mit Farming-Checkliste) und **Zeit-Planer (X Min.)** (optimale Produktion für dein verfügbares Zeitfenster).
7. **Timer & OBS** – Direkter Route-Timer im Header verknüpft mit gespeicherten Loadouts und Leistungsstatistiken, Status-Anzeige (**Staffel 2: AKTIV (After Wipe)** & wöchentlicher Marktwechsel Di 11:00), Produktions-Timer, Session-Log, OBS-Ziele sowie Schnellstart-Button ins **Pocket Battle**-Minigame.
8. **Kolonie** – **Kolonie-Rechner (Robnex-Edition)** (für *tau Ceti*, *40 Eridani B* & *Sirius* bis 35 Gebäude *ohne Gänge*, Protein-Fix, max. 5 Klonkammern/Zentrum, Einzel-Besetzung, Speichern & Vergleichen, Erweiterungs-Warenkorb mit Abhaken, `Alt`/`Shift`-Hover-Infoboxen, JSON/Discord-Export) sowie **Virtueller Kolonie-Layout-Builder** mit 2D-Gangnetz, automatischer Gangstück-/Gangknoten-Verknüpfung (max. 10 geradeaus, 90°-Check) und 1-Klick-Übernahme.
9. **Multibox-Flotte (MinMax-Planer)** – Plane bis zu 3 Accounts gleichzeitig für **Mining & Logistik** (Zero-Downtime-Check, Argonaut `-50 %` Warp-Bonus, Solo-Vergleich) oder **3er-Kampf-Squads** (DPS/EHP & Dreadnought-Ready-Check) inkl. 4 Schnell-Presets & MinMax-Guide.
10. **PvE-Kampf** – Kampfgebiete (inkl. Dreadnought-Gebiete in *Austrini* & *Wolf 359* sowie *Luytens Stern*), Gegnerwellen-, Schadensarten-Matrix-, DPS- und Tank-/Überlebens-Rechner.
11. **Pocket Battle (Minigame)** – Retro-Pixel-Schiffskampf im Pokémon-Stil mit 6 Pixel-Art-Schiffen, fairem Gegner-Matchmaking, Win-Streak-System, Run-Upgrades und lokaler Hall of Fame (Top 10).
12. **Changelogs** – Alle offiziellen Patchnotes bis **`0.7.3-alpha`** logisch sortiert nach Kategorien, mit hervorgehobenen **★ Patch-Highlights**, Versions-Filter und Suchfunktion.

---

## Hinweis & Credits

* **Inoffizielles Community- / Fan-Tool** von [**Quiq Aerospace**](https://www.youtube.com/channel/UCB1Janux_VswjSvht5AzxTw).
* Dieses Tool liest **keinen** Arbeitsspeicher aus, manipuliert keine Netzwerkdaten und greift in keiner Weise in den laufenden Spielclient ein. Alle Berechnungen basieren auf statischen Katalog- und Community-Daten.
* **Datenschutz:** Alle Spieldaten, Loadouts und Timer bleiben zu 100 % lokal auf deinem Gerät. Für den optionalen Update-Check fragt die App anonym und lesend lediglich das neueste öffentliche GitHub-Release (`api.github.com`) ab – ohne Nutzerdaten oder Cookies; ohne Internet funktioniert die gesamte App uneingeschränkt offline. Die Online-WebApp auf GitHub Pages nutzt zusätzlich einen anonymen, **cookie-freien** Aufrufzähler ([GoatCounter](https://www.goatcounter.com)).
* **SPACE GAME** sowie die verwendeten Schiffs-Icons stammen von **Monkey Cab Studio**.
* Großer Dank an das deutschsprachige [**SPACE GAME Community-Wiki**](https://spacegame-wiki.lomengrace.de/de/) für Einsteiger-Guides, Mechanik-Erklärungen und Referenzdaten.
* **Community-Ideengeber:** Vielen Dank an **Robnex** (Kachel-Layout-Ansicht & Discord-Export im Fitting-Sim, Virtueller Kolonie-Layout-Builder, Kolonie-Rechner-Erweiterung & Ingame-Messungen, `Alt`/`Shift`-Hover-Infoboxen), **DeSorcer** (Fitting-Batterie-Check) und **GamePadToaster** (Chronologischer Ziel-Rechner) sowie an alle Spieler aus dem SPACE GAME Discord für Feedback und Vorschläge.

Lizenziert als kostenlose **Community-Freeware** (Alle Rechte am App-Code vorbehalten – kein Klonen / Re-Hosting) – Details siehe [LICENSE](LICENSE).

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
