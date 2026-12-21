// Strukturierte Patchnotes & Hervorgehobene Highlights (tab-changelogs)
(function (root) {
  'use strict';

  const CHANGELOG_RELEASES = [
    {
      version: '0.7.3-alpha',
      date: '20.12.2026',
      title: 'Orden-Verleihung, Weasel-Nerf (2 High-Slots), Kampfbeute & Belt-Respawn',
      isLatest: true,
      highlights: [
        {
          badge: 'Neues Feature',
          badgeCls: 'good',
          title: 'Orden-Verleihung & Sammelordner im Profil',
          text: 'Verdiente Medaillen und Mission Patches lassen beim Andocken das Profilbild oben links pulsieren und werden feierlich verliehen. Im Profil öffnet ein Klick den Sammelordner (Medaillen & Patches getrennt, inkl. Maus-Zoom).'
        },
        {
          badge: 'Weasel-Nerf',
          badgeCls: 'warn',
          title: 'Weasel hat jetzt 2 statt 3 High-Slots',
          text: 'Damit die Weasel die Tyr nicht ohne Weiteres besiegt, wurde der dritte High-Slot entfernt. Überzählige Module wandern in freie Slots, ins Stationsinventar oder in den Frachtraum.'
        },
        {
          badge: 'Mining-Buff',
          badgeCls: 'good',
          title: 'tau Ceti & Alpha Centauri: 2 Eisen-Gürtel + 1 Min. Respawn',
          text: 'In beiden Startsystemen gibt es nun zwei Eisen-Nickel-Gürtel statt einem. Abgeerntete Gürtel spawnen nach 1 Minute statt ~1 Stunde neu.'
        },
        {
          badge: 'Kampf & Beute',
          badgeCls: 'warn',
          title: 'Kampflohn ab Procyon & Kampfbeute-Preise normalisiert',
          text: 'Alien-Gebiete zahlen in Procyon ~25 % und ab Austrini bis Luytens Stern ~44 % weniger (PvP-Prämie bleibt doppelt). Kampfbeute fällt zurück auf Normalpreis (z. B. Alien-Bruchstück ~5.000 statt 15.000 Cr).'
        }
      ],
      categories: [
        {
          name: 'Schiffe, Mining & Logistik',
          items: [
            'Weasel: 2 statt 3 High-Slots. Ein zuvor im 3. Slot verbautes Modul rückt nach oder landet im Stationsinventar bzw. Frachtraum.',
            'Eisen-Nickel in tau Ceti und Alpha Centauri: Jetzt 2 Gürtel statt 1; abgeerntete Gürtel spawnen nach 1 Minute neu (bisher ~1 Stunde).',
            'Frachtkiste der Argonaut: Pilotenliste und Name bleiben beim Aufnehmen und Abstellen erhalten; beim Ausbauen in der Station werden beide gelöscht.'
          ]
        },
        {
          name: 'Kampf, Wirtschaft & Ranglisten',
          items: [
            'Kampflohn ab Procyon: Procyon zahlt ~25 % weniger, Austrini, Wolf 359, epsilon Eridani und Luytens Stern ~44 % weniger. Rumpfreparatur, Spielautomat (Höchsteinsatz & Topf) und Hacken-Frachtdaten sinken dort mit.',
            'epsilon Eridani: Händler führen weniger Stille Augen und Xeno-Datenkerne im Lager.',
            'Kampfbeute: Normalpreise wiederhergestellt (z. B. Alien-Bruchstück ~5.000 statt 15.000 Cr); Ankauf wird entsprechend günstiger.',
            'Burps List: Konten von Mitwirkenden am Spiel können aus allen Listen herausgenommen werden.'
          ]
        },
        {
          name: 'Profil & Auszeichnungen',
          items: [
            'Verleihung: Pulsierendes Profilbild beim Andocken bei neuen Medaillen/Mission Patches (inkl. älterer Auszeichnungen beim ersten Mal).',
            'Sammelordner: Medaillen (u. a. Battle of Luyten 2026, Burps 2026, Xmas 2026) & Mission Patches (Alpha Pioneer) getrennt durchblätterbar.'
          ]
        }
      ]
    },
    {
      version: '0.7.2-alpha',
      date: '18.12.2026',
      title: 'Balance-Patch: Prämien, Luytens Stern, Dreadnought & Nachschub',
      isLatest: false,
      highlights: [
        {
          badge: 'Prämien +33 %',
          badgeCls: 'good',
          title: 'Höhere Abschussprämien in 40 Eridani B & Sirius',
          text: 'In den leichten Alien-Gebieten zahlt ein Abschuss jetzt so viel wie in tau Ceti und Alpha Centauri: ein Schwärmer bringt 1.200 Cr statt 900 Cr (Beute bleibt).'
        },
        {
          badge: 'Sprungantrieb',
          badgeCls: 'good',
          title: 'Schnellerer Händler-Nachschub (25 statt 66 Min.)',
          text: 'Was auf dem Weg nach vorn gekauft wird, füllen Händler schneller auf, je mehr Piloten im System sind. Bei Kessler ist ein Sprungantrieb bei wenigen Piloten nach rund 25 statt 66 Minuten wieder da.'
        },
        {
          badge: 'Luytens Stern',
          badgeCls: 'warn',
          title: 'Beute, Prämie & Kosten in Luytens Stern angepasst',
          text: 'Alien-Gebiete zahlen rund die Hälfte an Beute und Prämie (Prämie bleibt doppelt so hoch wie in epsilon Eridani). Rumpfreparatur, Hacken-Frachtdaten und Spielautomat (bis 500 Cr/Linie) sinken mit.'
        },
        {
          badge: 'QoL',
          badgeCls: '',
          title: 'Andocken ab der Hälfte überspringbar',
          text: 'Ab der Hälfte der Andock-Szene erscheint unten rechts „Überspringen“ (auch Escape), genau wie beim Ablegen.'
        }
      ],
      categories: [
        {
          name: 'Kampf, Systeme & Wirtschaft',
          items: [
            'Abschussprämie in 40 Eridani B und Sirius: Leichte Alien-Gebiete zahlen wie in tau Ceti und Alpha Centauri (Schwärmer 1.200 statt 900 Cr); Beute unverändert.',
            'Luytens Stern: Alien-Gebiete zahlen rund die Hälfte an Beute und Prämie (Prämie bleibt doppelt so hoch wie in epsilon Eridani). Rumpfreparatur, Frachtdaten beim Hacken und Spielautomat (bis 500 Cr je Linie) sinken mit.',
            'Dreadnought: Fliegt ihr Ziel aus der Waffenreichweite und ist ein anderer Pilot darin, nimmt sie ihn ins Visier und hält das neue Ziel, bis jede Waffe einmal schießen konnte.',
            'Sprungantrieb & Nachschub: Händler füllen gekaufte Ware schneller auf, je mehr Piloten im System sind (Sprungantrieb bei Kessler ~25 statt ~66 Min. bei wenig Betrieb).'
          ]
        },
        {
          name: 'Module & Bedienung',
          items: [
            'Großer Sammler: Mehrere Sammler stapeln ihre Reichweite nicht mehr. Es zählt nur noch einer, ein zweiter lässt sich nicht einbauen; überzählige sind ausbaubar.',
            'Andocken: Ab der Hälfte der Szene unten rechts „Überspringen“ oder Escape nutzbar (wie beim Ablegen).'
          ]
        }
      ]
    },
    {
      version: '0.7.1-alpha',
      date: '17.12.2026',
      title: 'Kolonie-Umzug nach Sirius, neue Schiffspreise & Dreadnought-Gebiete',
      isLatest: false,
      highlights: [
        {
          badge: 'Schiffspreise',
          badgeCls: 'warn',
          title: 'Schiffspreise komplett neu gestaffelt',
          text: 'Tyr 65.000 Cr · Maulwurf 73.800 Cr · Argonaut 100.000 Cr · Weasel 500.000 Cr · Moskva, Armadillo & GX3 je 1.475.300 Cr. Über Tyr, Maulwurf oder Argonaut kommt man früher zur Weasel!'
        },
        {
          badge: 'Sprungantrieb',
          badgeCls: 'good',
          title: 'Sprungantrieb I deutlich günstiger (130k / 14,9k)',
          text: 'Bei Kessler 130.000 Cr statt 200.000 Cr. Die Baugebühr in der Fabrik sinkt von 38.500 auf 14.900 Cr – Eigenbau bleibt günstiger.'
        },
        {
          badge: 'Kolonie-Umzug',
          badgeCls: 'warn',
          title: 'Procyon verliert Kolonie → Sirius übernimmt!',
          text: 'Der Weltraumlift ist nach Sirius umgezogen (Sirius hat jetzt Fabrik mit Bausätzen, Deuterium aus der Raffinerie, Kometenfeld & Kolonie wie 40 Eridani B). Procyon behält Helium-3 & Metall-Ankauf.'
        },
        {
          badge: 'Gruppen-PvE',
          badgeCls: '',
          title: 'Austrini & Wolf 359: 3er-Gebiete mit Dreadnoughts',
          text: 'Je ein schweres Gruppengebiet für drei Piloten mit Dreadnoughts und hohem Lohn.'
        }
      ],
      categories: [
        {
          name: 'Schiffe, Bergbau & Märkte',
          items: [
            'Schiffspreise neu gestaffelt: Tyr 65.000 Cr, Maulwurf 73.800 Cr, Argonaut 100.000 Cr, Weasel 500.000 Cr, Moskva/Armadillo/GX3 je 1.475.300 Cr.',
            'Sprungantrieb: Bei Kessler 130.000 statt 200.000 Cr; Baugebühr von 38.500 auf 14.900 Cr gesenkt.',
            'Eisen-Nickel in tau Ceti & Alpha Centauri: Kleiner Gürtel für ca. zwei Bergleute (wächst nicht mit). Viel Eisen-Nickel weiterhin in 40 Eridani B & Sirius.',
            'Schrottfelder: In tau Ceti & Alpha Centauri ~1,5-facher Ertrag, in 40 Eridani B & Sirius ~doppelter Ertrag.',
            'Sirius gebaut wie 40 Eridani B (Fabrik mit Bausätzen, Deuterium-Raffinerie, Kometenfeld, Weltraumlift mit Kolonie).',
            'Procyon: Weltraumlift nach Sirius umgezogen (keine Kolonie mehr); Helium-3 & Metall-Ankauf bleiben.',
            'Märkte: Herkunft & Aufschläge neu gerechnet – Kolonie-Waren kommen jetzt aus 40 Eridani B und Sirius.'
          ]
        },
        {
          name: 'Fixes',
          items: [
            'Sprung durchs Tor: Kein Durchschimmern beim Aufblenden; Warp-Effekt bleibt nach Warp nicht mehr eingefroren.',
            'Launcher: Alte Anmeldeseite oder „Konto im Browser verwalten“ endet nicht mehr mit „Seite nicht erreichbar“.'
          ]
        }
      ]
    },
    {
      version: '0.7.0-alpha',
      date: '17.12.2026',
      title: 'Großes Weihnachts- & Phase-2-Update (Neue Schiffe, Sternenkarte, WASD, Aufträge)',
      isLatest: false,
      highlights: [
        {
          badge: '3 Neue Schiffe',
          badgeCls: 'good',
          title: 'Sicrox Tyr, Vidar „Maulwurf“ & HMV Argonaut',
          text: 'Alle ohne Sprung-Slot: Tyr (Jäger, Deflektor +25 %, Täuschkörper, 2× Raketenwerfer), Maulwurf (Mining +15 %, Kabelbaum M, Tarnfeld [V]) & Argonaut (Frachter mit abstellbarer 2.000 m³ Frachtkiste, -50 % Warp-Sprit/-Verschleiß).'
        },
        {
          badge: '9 Systeme',
          badgeCls: 'good',
          title: 'Neue Sternenkarte: 5 neue Systeme & 2× PvP',
          text: 'Neu: Alpha Centauri (2. Startsystem mit Rita auf Passat), Sirius (Zonda), Austrini (Harmattan), Wolf 359 (Pampero) & Luytens Stern. Beide äußeren Systeme (epsilon Eridani & Luytens Stern) sind PvP-Zonen!'
        },
        {
          badge: 'WASD & Flotten',
          badgeCls: '',
          title: 'WASD-Kurssteuerung, 3 Ziele & 10er-Flotten',
          text: 'W/S/A/D verschieben die Kursmarke (Linke Alt = 3× schneller). Bis zu 3 Ziele aufschaltbar, 10 Piloten pro Flotte & 4-stufiges Schiffs-Aufrüsten an der Werft (ab 1 Mio. Cr, ×5 je Stufe).'
        },
        {
          badge: 'Sprung & Warp',
          badgeCls: 'good',
          title: '10 % Sprung-Verschleiß & 1/3 Warp-Treibstoff',
          text: 'Sprung-Socket verschleißt nur noch 10 % je Sprung (reicht bis Luytens Stern & zurück). Antrieb I/II brauchen 1/3 Warp-Sprit & 1/4 Verschleiß. Neu: Warp-Notsignal + Warp-Reparaturmodul!'
        }
      ],
      categories: [
        {
          name: 'Schiffe, Fitting & Werft',
          items: [
            'Drei neue Schiffe (ohne Sprung-Slot): Sicrox Tyr (Leichter Jäger, +25 % Deflektor, Täuschkörper, 2× Raketenwerfer), Vidar Cohort „Maulwurf“ (Mining, +15 % Ertrag, Tarnfeld [V], Kabelbaum M) & HMV Argonaut (Frachter mit 2.000 m³ abkoppelbarer Frachtkiste, halber Warp-Sprit/-Verschleiß).',
            'Schiffe aufrüsten: An der Werft in 4 Stufen (CPU, Energienetz, Frachtraum oder Ablator/Struktur); Stufe 1 = 1 Mio. Cr, jede weitere ×5 (geht bei Zerstörung/Einpacken verloren).',
            'Werft: Rollenboni unter Schiffsbeschreibung sichtbar; Kauf-Reiter „SCHIFFE“; ohne Antrieb legt kein Schiff ab.',
            'Schiffsfenster getrennt in „FITTING“, „DETAILS“ & „AUFRÜSTEN“; Module zeigen Größenklasse S/M/L, lassen sich per X oder Ziehen ausbauen bzw. tauschen.',
            'RTS-42 Frachtkiste: Im All abstellbar & wieder aufnehmbar (2.000 m³ eigenes Inventar, 48h Haltbarkeit).',
            'Neue Schiffsgrößen (Maulwurf ~130 m, Argonaut ~120 m, Tyr ~47 m, GX3 ~96 m), eigenes Flugtaxi, Kesslers neuer Gleiter & Masse auf verpackten Schiffen.',
            'Schiffswrack: Bei Zerstörung bleiben 30–70 % von Fracht & Modulen im Wrackcontainer.'
          ]
        },
        {
          name: 'Sternenkarte, Systeme & Stationen',
          items: [
            'Neue Systeme & Tore: Alpha Centauri → Sirius ↔ 40 Eridani B; Procyon → Austrini; Wolf 359/Austrini → epsilon Eridani → Luytens Stern (kein Direkttor S2 → S4 mehr!).',
            'Startsystem-Auswahl beim Neustart (tau Ceti mit Kessler auf Mistral / Alpha Centauri mit Rita auf Passat).',
            'Neue Hauptstationen & Läden: Zonda (Sirius, Hank), Harmattan (Austrini, Margit), Pampero (Wolf 359, Vince), neue Turmstationen Mistral & Passat.',
            'Eigene Himmel, Planeten, Bar-Farben & Stationsdurchsagen; Schwierigkeitsgrad auf Sternenkarte per Innenkreis sichtbar.',
            'Anflugschneisen: Leitbojen und Leitlampen haben keine Kollision mehr (kein Hängenbleiben vor Stationen/Fabriken).'
          ]
        },
        {
          name: 'Wirtschaft, Märkte & Hacken',
          items: [
            'Marktaufträge: Kauf-/Verkaufsaufträge mit Treuhand, Suchfeld, Maklergebühr, Umsatzsteuer, 7 Tagen Laufzeit & optional „nur für Freunde“ (max. 10 Piloten).',
            'Markterholung: Gleichmäßige Erholung (50 % in 45 Min.), Lager wachsen mit Pilotenzahl; Neustart setzt Gürtel/Märkte passend wieder auf.',
            'Märkte in Sirius, Austrini, Wolf 359 & Luytens Stern: Jede Woche eine extra gesuchte Ware; Grundmaterial ohne Aufschlag; epsilon Eridani senkt Munition/Naniten/Panzerplatte I um ~20 %; Procyon nimmt Metall langsam ab.',
            'Automaten: Höhere Einsätze (Austrini/Wolf 359 bis 400 Cr, epsilon Eridani bis 500 Cr, Luytens Stern bis 1.000 Cr).',
            'Rumpfreparatur nach System: Start/S2/Sirius ≤ 0,25×, Procyon ~2/3×, epsilon/Austrini/Wolf 359 = 1,7×, Luytens Stern = 3,5×.',
            'Station hacken: In Luytens Stern & Wolf 359 – zahlt Frachtdaten zum Festpreis; bei Alarm jagen Abfangjäger.',
            'Weihnachtspäckchen: Funkelnde Päckchen im All (1–10 Funkelsterne à 200 Cr Ankauf + Schrottfunde) + Weihnachts-Rubrik im Burps Magazine.'
          ]
        },
        {
          name: 'Sprungantrieb, Warp & Mining',
          items: [
            'Sprung-Socket: Verschleißt halb so schnell (10 % statt 20 % je Sprung; Werft braucht doppelt so viel Material je %, Gesamtkosten bleiben gleich).',
            'Warp-Sprit & -Verschleiß: Antrieb I/II verbrauchen 1/3 Sprit (außer Matsushima +206 % am Rumpf) und 1/4 Warp-Socket-Verschleiß (Reparatur +10 Cr/%).',
            'Warp-Notsignal: Bei 0 % Warp-Socket Notsignal in Lokal-Chat senden; Helfer reparieren per Kabel-Rätsel mit Warp-Reparaturmodul auf 15 %.',
            'Sprung durchs Tor: 10s Wolkentunnel in den Farben beider Systeme mit Sprungschutz.',
            'Mining & Fliegen: Bis zu 12 Gürtel bei viel Betrieb in Startsystemen; kleinerer Laser-Kegel; Nachbrenner & Stasis-Netz bremsen weich ab; Warp an Gebäuden blockiert nicht mehr.'
          ]
        },
        {
          name: 'Steuerung, Flotten, HUD & Audio',
          items: [
            'WASD-Kurssteuerung (W/S/A/D, Linke Alt = 3× schneller) & freie Tastaturbelegung (High 1–8, Mid Q/E/Alt oder „Klassisch“; AZERTY-Support).',
            '3 Ziele gleichzeitig aufschalten; 10er-Flotten mit Flottenwarp, Anführerbefehlen & Rechtsklick-Einladung im Raum.',
            'Lesezeichen im Raum (★, bis 50 je System), Inventar-Filter & Sortierung, Container-Rahmenauswahl & Piloten-Flüstern.',
            'Kameraansichten (N: FPV / TPV / Frei / Ziel), Einführung „Der erste Flug“ per Funk & Medaillen im Profil.',
            'Audio: Lautstärkeregler je Kategorie, neuer Warp-/Triebwerks-/Kampf-Klang (inkl. Flaggschiff/Dreadnought) & 3 neue Radio-Songs.',
            'Streamer-Werkzeuge (F8), Tastatur-/Maus-Overlay (Umschalt+F8) & Presse-Konto („(Press)“).'
          ]
        }
      ]
    },
    {
      version: '0.6.2-alpha',
      date: '14.12.2026',
      title: 'Schlacht um die Grenze & Flotten-Performance',
      isLatest: false,
      highlights: [
        {
          badge: 'Event',
          badgeCls: 'warn',
          title: 'Schlacht um die Grenze (17.12., 20 Uhr)',
          text: 'Grüne Event-Tore neben jeder Hauptstation führen direkt an offene Fronten (auch ohne Sprungantrieb). Werft in tau Ceti verkaufte temporär alle Schiffe/Module.'
        },
        {
          badge: 'Performance',
          badgeCls: 'good',
          title: 'Große Kämpfe mehrfach schneller',
          text: 'Server und Client berechnen Massenschlachten deutlich schneller und mit rund einem Viertel der Datenmenge.'
        }
      ],
      categories: [
        {
          name: 'Verbesserungen & Launcher 1.5.0',
          items: [
            'Updates vorab laden: Große Patches können im Launcher unter „NÄCHSTES UPDATE → VORAB LADEN“ vorgeladen werden.',
            'Gegenseitiges Umkreisen & Orbit um fliegende Schiffe stabilisiert (kein Wegtreiben außer Waffenreichweite mehr).',
            'Windows auf ARM (Snapdragon X): Startet mit DirectX 12 statt Vulkan.'
          ]
        }
      ]
    },
    {
      version: '0.6.1-alpha',
      date: '30.11.2026',
      title: 'Energie teilen, Markt-Vorschau & Abschlepp-Fix',
      isLatest: false,
      highlights: [
        {
          badge: 'Batterie-Hilfe',
          badgeCls: 'good',
          title: 'Energie teilen bei Blackout',
          text: 'Im Fenster „Energie & Treibstoff“ 1 kWh als Item abzapfen (mind. 1/5 bleibt im Akku) und per „Fracht geben“ → „⚡ LADEN“ leere Schiffe retten.'
        }
      ],
      categories: [
        {
          name: 'Änderungen',
          items: [
            'Markt zeigt vorab Gesamtkosten/-erlös und Durchschnittspreis je Stück.',
            'Gürtelfelder zeigen Abbaustand und Verschwindens-Timer; Not-Ausloggen bei 0 % Warp schleppt nach 5 Min. zur nächsten Werft.',
            'Weasel, Moskva und Märzbach legen ohne Antrieb nicht mehr ab; Kolonien füllen Protein nach.'
          ]
        }
      ]
    }
  ];

  function initChangelogsUI(ctx) {
    const filterSel = document.getElementById('changelog-version-filter');
    const searchInp = document.getElementById('changelog-search');
    const onlyHighlightsChk = document.getElementById('changelog-only-highlights');

    if (filterSel) {
      filterSel.innerHTML = `<option value="all">Alle Versionen (${CHANGELOG_RELEASES.length})</option>` +
        CHANGELOG_RELEASES.map((r) => `<option value="${ctx.esc(r.version)}">${ctx.esc(r.version)} (${ctx.esc(r.date)})</option>`).join('');
      filterSel.addEventListener('change', () => renderChangelogs(ctx));
    }
    if (searchInp) {
      searchInp.addEventListener('input', () => renderChangelogs(ctx));
    }
    if (onlyHighlightsChk) {
      onlyHighlightsChk.addEventListener('change', () => renderChangelogs(ctx));
    }

    renderChangelogs(ctx);
  }

  function renderChangelogs(ctx) {
    const { esc } = ctx;
    const container = document.getElementById('changelog-list-content');
    if (!container) return;

    const verFilter = document.getElementById('changelog-version-filter')?.value || 'all';
    const query = (document.getElementById('changelog-search')?.value || '').trim().toLowerCase();
    const onlyHighlights = Boolean(document.getElementById('changelog-only-highlights')?.checked);

    const filtered = CHANGELOG_RELEASES.filter((rel) => {
      if (verFilter !== 'all' && rel.version !== verFilter) return false;
      if (!query) return true;
      const hay = [
        rel.version,
        rel.title,
        ...rel.highlights.map((h) => `${h.badge} ${h.title} ${h.text}`),
        ...rel.categories.flatMap((c) => [c.name, ...c.items])
      ].join(' ').toLowerCase();
      return hay.includes(query);
    });

    if (!filtered.length) {
      container.innerHTML = `<div class="panel"><div class="muted">Keine Patchnotes für „${esc(query)}“ gefunden.</div></div>`;
      return;
    }

    container.innerHTML = filtered.map((rel) => {
      const highlightsHtml = rel.highlights.map((h) => `
        <div class="act-card" style="border-left: 3px solid var(--accent);">
          <div class="act-card-head" style="margin-bottom:4px;">
            <strong>${esc(h.title)}</strong>
            <span class="tag ${esc(h.badgeCls || '')}">${esc(h.badge)}</span>
          </div>
          <div class="muted">${esc(h.text)}</div>
        </div>
      `).join('');

      const categoriesHtml = onlyHighlights ? '' : `
        <div class="grid-2col" style="margin-top:12px;">
          ${rel.categories.map((cat) => `
            <div class="step-block no-divider" style="margin-top:0;">
              <h3>${esc(cat.name)}</h3>
              <ul class="muted" style="margin:6px 0 0 18px;padding:0;line-height:1.55;">
                ${cat.items.map((it) => `<li style="margin-bottom:5px;">${esc(it)}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      `;

      return `
        <div class="panel" style="margin-bottom:14px;">
          <div class="panel-head">
            <div>
              <h2 style="display:inline-flex;align-items:center;gap:8px;">
                <span>SPACE GAME ${esc(rel.version)}</span>
                ${rel.isLatest ? '<span class="badge green">Aktuell</span>' : ''}
              </h2>
              <div class="muted" style="margin-top:2px;">${esc(rel.title)} · Stand ${esc(rel.date)}</div>
            </div>
            <span class="badge">${rel.highlights.length} Highlights</span>
          </div>

          <div class="step-block no-divider" style="margin-top:6px;">
            <h3 style="color:var(--accent);margin-bottom:8px;">★ Patch-Highlights</h3>
            <div class="card-list">
              ${highlightsHtml}
            </div>
          </div>

          ${categoriesHtml}
        </div>
      `;
    }).join('');
  }

  root.SpaceGameChangelogsUI = {
    CHANGELOG_RELEASES,
    initChangelogsUI,
    renderChangelogs
  };
})(typeof window !== 'undefined' ? window : globalThis);
