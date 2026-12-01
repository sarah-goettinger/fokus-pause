# Fokus-Pause 🌬️

**Ein Panel für Claude Code, das die Wartezeit nutzt, während Claude arbeitet.**

Statt zum Handy zu greifen, bekommst du rechts neben dem Chat eine kurze Übung: atmen, bewegen, knobeln, schreiben oder einen nützlichen Claude-Tipp. Ist Claude fertig, holt dich eine kurze Karte zurück zu deinem Thema, damit du bereit bist für die nächste Runde.

Gebaut von **Sarah Göttinger**, als privates Projekt aus eigenem Bedarf.

## Was passiert

- Du schickst Claude einen Auftrag, und rechts öffnet sich das Panel mit einem ruhigen „Ankommen“.
- Dauert es länger als ein paar Sekunden, startet eine Übung aus vier Gruppen, gemischt zu jeder Tageszeit:
  - 🧩 **Rätsel & Spiele**: Knobelrätsel, Wortspiele, Gedächtnis, Kopfrechnen
  - 🌿 **Achtsamkeit & Körper**: Atmen, Bewegen, Wahrnehmen, kleine Check-ins
  - 💡 **Wissen & Claude-Tipps**: praktische Tipps für die Arbeit mit Claude, Fun Facts, schöne Wörter
  - ✍️ **Kreativ & Reflexion**: kurze Schreibimpulse, Menschen, nächster Schritt
- Übungen mit Eingabe warten auf dich. Nichts springt weiter, während du tippst.
- Am Ende: „Gleich geht’s weiter“ mit einer Kurzfassung deines Auftrags und einem Feld für deinen nächsten Prompt. Per Knopf landet er direkt in der Chat-Eingabe.
- Ist Claude fertig, erklingt ein sanfter Ton.
- Bewusst ohne Punkte, Highscores, Blinken oder News.

## Installieren

Du führst zwei kurze Befehle selbst aus, einmalig. Das dauert etwa zwei Minuten.

> **Warum nicht einfach Claude fragen?** Claude installiert Code aus fremden Quellen aus Sicherheitsgründen oft nicht selbst, das ist so gewollt. Schau dir vorher gern an, was du installierst: Der ganze Code liegt hier offen im Repository.

### Mac

1. Öffne das Programm **Terminal** (Cmd + Leertaste, „Terminal“ tippen, Enter).
2. Kopiere diese Zeile hinein und drück Enter:

```bash
C=$(command -v claude || ls -d "$HOME/Library/Application Support/Claude/claude-code/"*/*/claude.app/Contents/MacOS/claude | tail -1); "$C" plugin marketplace add sarah-goettinger/fokus-pause && "$C" plugin install fokus-pause@fokus-pause
```

3. Erscheint ein Apple-Fenster „Entwicklerwerkzeuge installieren“: „Installieren“ klicken, warten, dann Schritt 2 wiederholen. Das braucht der Mac einmalig, um Plugins von GitHub zu laden.
4. Claude-App neu starten und eine **neue Sitzung** im Code-Tab öffnen.

### Windows

1. Öffne **PowerShell** (Windows-Taste, „PowerShell“ tippen, Enter).
2. Gibt es das Claude-Code-Werkzeug dort noch nicht (Fehler „claude wurde nicht als Name eines Cmdlet … erkannt“), installiere es zuerst mit dem offiziellen Befehl von Anthropic:

```powershell
irm https://claude.ai/install.ps1 | iex
```

   Danach PowerShell **schließen und neu öffnen**.
3. Dann diese zwei Befehle, einzeln mit Enter:

```powershell
claude plugin marketplace add sarah-goettinger/fokus-pause
claude plugin install fokus-pause@fokus-pause
```

4. Meldet Schritt 3 einen Fehler mit „git“: [Git für Windows](https://git-scm.com/download/win) installieren (Standard-Einstellungen passen), PowerShell neu öffnen, Schritt 3 wiederholen.
5. Claude-App neu starten und eine **neue Sitzung** im Code-Tab öffnen.

Hinweis: Auf Windows ist die Fokus-Pause noch wenig getestet. Der Ton am Ende funktioniert nur auf dem Mac. Rückmeldungen helfen sehr.

### Linux oder Claude Code im Terminal

```bash
claude plugin marketplace add sarah-goettinger/fokus-pause
claude plugin install fokus-pause@fokus-pause
```

## Voraussetzungen

- **Claude Code**, am besten im **Code-Tab der Claude Desktop-App** (dort erscheint das Panel mit Grafik rechts neben dem Chat). Im Terminal funktioniert es auch, die Karten erscheinen dort als Text.
- Eine aktuelle Version von Claude Code. Die Technik dahinter (Plugins mit eigener Oberfläche) ist noch neu.
- Im normalen Claude-Chat, auf claude.ai im Browser oder bei anderen KIs läuft das Panel nicht.

## Prüfen, ob es läuft

1. Im Chat `/fokus info` eingeben. Kommt „Fokus-Pause Version … · … Übungen in 4 Gruppen“, läuft es.
2. Claude etwas Längeres fragen. Rechts öffnet sich das Panel.

## Wenn etwas nicht klappt

| Was passiert | Was hilft |
|---|---|
| PowerShell: „claude wurde nicht … erkannt“ | Das Claude-Code-Werkzeug fehlt noch. Windows-Schritt 2 ausführen, PowerShell neu öffnen. |
| `/fokus info` ist ein unbekannter Befehl | Neue Sitzung starten. Hilft das nicht: Claude-App aktualisieren (Menü Claude → Nach Updates suchen). Die Technik ist neu und kommt mit aktuellen Versionen. |
| Installation meldet einen Fehler mit „marketplace“ oder „not allowed“ | Möglicherweise erlaubt deine Firma keine Plugins von außerhalb. Dann bitte die IT fragen. |
| Das Fenster rechts erscheint nicht | Einen Prompt abschicken: Das Fenster öffnet sich beim Abschicken. Liegt rechts ein anderer Bereich davor (Dateien, Browser), nach dem Tab „Fokus-Pause“ schauen. |
| Kein Ton | Der Ton funktioniert nur auf dem Mac. Sonst unter ⚙️ Anpassen prüfen, ob er an ist. |

## Bedienen

- **⚙️ Anpassen** (unter jeder Übung): die vier Gruppen an- und ausschalten, dazu Ton, Rückkehr-Fragen, Prompt-Frage am Ende und eine gelegentliche „Wie bereit fühlst du dich?“-Frage.
- **Andere Übung** springt weiter, **Schließen** gilt nur für die aktuelle Wartezeit.
- Befehle: `/fokus` (an/aus) · `/fokus woche` (Wochen-Rückblick) · `/fokus info`.

## Gut zu wissen

- Deine Einstellungen, Notizen und Statistik bleiben lokal auf deinem Rechner.
- Für die Kurzfassung am Ende wird dein Auftrag an ein kleines Claude-Modell (Haiku) geschickt, über dein eigenes Claude-Konto. Das kostet pro Auftrag nur einen winzigen Bruchteil eines Cents und lässt sich unter ⚙️ Anpassen abschalten.
- Ein Prototyp: Rückmeldungen sind sehr willkommen.

## Lizenz

[PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0/) mit einer zusätzlichen Erlaubnis (siehe [LICENSE.md](LICENSE.md)):

- ✅ Du darfst die Fokus-Pause privat **und für deine eigene Arbeit nutzen, auch im Job**.
- ✅ Du darfst sie für dich anpassen.
- ❌ Nicht ohne Absprache mit Sarah Göttinger: verkaufen, gegen Geld weitergeben oder in kommerzielle Produkte, Dienstleistungen, Trainings oder Programme einbauen.
