# Splash – a Color Clash Game

Stream-Spiel für den Browser. Eigenständig: eigenes Repository, eigene Datenbank, kein Server nötig.

- `/` ist die Regie (mit Anmeldung)
- `/stream` ist die Stream-Ansicht für OBS (ohne Anmeldung, zeigt nur an)

## Aufbau

- `index.html`, `js/`: das Spiel
- `config.js`: Angaben des Firebase-Projekts. Sie sind öffentlich und kein Geheimnis. Ist dort `null` eingetragen, läuft das Spiel nur auf dem einen Gerät.
- `database.rules.json`: Regeln der Realtime Database. Nur das Regie-Konto darf den Spielstand ändern.
- `quelle/netz.js`: Verbindung zu Firebase. Nach einer Änderung `npm install` und `npm run bau` ausführen, das erzeugt `js/netz.js`.
- `js/twitch.js`: liest Follower, Subs, Cheers und Chat direkt von Twitch (nur Leserechte, kein Client-Secret)
- `fonts/`: Schriften liegen selbst hier, es wird nichts von fremden Seiten geladen.

Passwörter und Dienstkonto-Schlüssel gehören nie in dieses Repository.
