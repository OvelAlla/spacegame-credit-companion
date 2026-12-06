<div align="center">
  <img src="companion/logo.png" alt="SPACE GAME Credit Companion Logo" width="96" />
  <h1>SPACE GAME Credit Companion</h1>
  <p>
    <strong>by <a href="https://www.youtube.com/channel/UCB1Janux_VswjSvht5AzxTw">Quiq Aerospace</a></strong>
    &nbsp;·&nbsp; Spieldaten-Stand: <code>0.6.1-alpha</code>
  </p>
  <p>
    100 % Offline-WebApp, Windows-Overlay &amp; OBS-Widget für <strong>SPACE GAME</strong>.<br />
    Kein Server, keine Telemetrie, kein Eingriff in den Spielclient – alle Daten bleiben lokal in deinem Browser.
  </p>
  <p>
    <strong><a href="https://ovelalla.github.io/spacegame-credit-companion/">🚀 Live-WebApp direkt im Browser öffnen → https://ovelalla.github.io/spacegame-credit-companion/</a></strong>
  </p>
</div>

---

## So nutzt du die App

### 1. Direkt im Browser (empfohlen – ohne Download)
Öffne einfach **[https://ovelalla.github.io/spacegame-credit-companion/](https://ovelalla.github.io/spacegame-credit-companion/)** – die App läuft sofort auf dem PC, Zweitmonitor oder Handy. Alle deine Eingaben, Loadouts und Timer werden lokal in deinem Browser gespeichert.

### 2. Als Windows-Overlay über dem Spiel (Always-on-Top)
* Klicke oben rechts auf dieser Seite auf **Code → Download ZIP** und entpacke den Ordner.
* Starte **`Start-Overlay.bat`** per Doppelklick *(nutzt Microsoft Edge oder Google Chrome im kompakten App-Fenster)*.
* *(Wer die App lieber lokal im normalen Browser öffnet, startet einfach `Start-WebApp.bat`.)*

| Tastenkombination | Funktion |
| :--- | :--- |
| **`Alt + F8`** | Overlay ein- / ausblenden |
| **`Alt + F9`** | Transparenz wechseln (~95 % / ~78 % / ~61 %) |
| **`Alt + F10`** | Immer im Vordergrund (Always-on-Top) an / aus |
| **`Strg + K`** | Globale Schnellsuche (Items, Schiffe, Module, Systeme, Guides) |

### 3. OBS-Widget für Streamer
* Direkt online als **Browser-Quelle** in OBS einbinden:
  `https://ovelalla.github.io/spacegame-credit-companion/companion/obs-widget.html` *(oder lokal via `Start-OBS-Widget.bat`)*.
* Optional direkt per URL-Parameter steuerbar:
  `?title=ROAD%20TO%20WEASEL&current=25000&target=120000&rate=18500`

---

## Module & Features

1. **Einsteiger** – Interaktive *Road to Weasel*-Checkliste (inkl. Wiki-Combat-Preset), *Erste Schritte & Steuerung*, *Energie & Notfälle* sowie *Systeme & Schiffe*-Atlas.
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
* **SPACE GAME** wird entwickelt von **Monkey Cab Studio**.
* Großer Dank an das deutschsprachige [**SPACE GAME Community-Wiki**](https://spacegame-wiki.lomengrace.de/de/) für Einsteiger-Guides, Mechanik-Erklärungen und Referenzdaten.

Lizenziert unter der [MIT License](LICENSE).

---

<details>
<summary>Für Entwickler: Desktop-EXE selbst bauen &amp; Tests ausführen</summary>

* **Desktop-App (`.NET 8` + WebView2) bauen:** Im Ordner `desktop/` liegt das WinForms-WebView2-Projekt. Mit installiertem **.NET 8 SDK** unter Windows einfach `Build-Exe.bat` ausführen → erzeugt eine portable `SpaceGameCompanion.exe`.
* **Berechnungs-Tests ausführen:**
  ```powershell
  node companion/test-calculator.js
  ```

</details>
