/* Verbindung zur Firebase-Datenbank. Wird mit "npm run bau" zu js/netz.js zusammengepackt.
   Ohne Eintrag in config.js bleibt das Spiel auf dem einen Gerät. */
import { initializeApp } from 'firebase/app';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut, connectAuthEmulator } from 'firebase/auth';
import { getDatabase, ref, set, onValue, connectDatabaseEmulator } from 'firebase/database';

const c = window.SPLASH_FIREBASE;
if (c && c.databaseURL) {
  const app = initializeApp(c), datenbank = getDatabase(app), auth = getAuth(app);
  if (c.test) {
    connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
    connectDatabaseEmulator(datenbank, '127.0.0.1', 9000);
  }
  window.SPLASH_NETZ = {
    nutzer: f => onAuthStateChanged(auth, f),
    anmelden: (mail, passwort) => signInWithEmailAndPassword(auth, mail, passwort),
    abmelden: () => signOut(auth),
    verbunden: f => onValue(ref(datenbank, '.info/connected'), s => f(s.val() === true)),
    db: () => ({
      doc: pfad => ({
        set: d => set(ref(datenbank, pfad), d),
        onSnapshot: (f, fehler) => onValue(ref(datenbank, pfad), s => f({
          exists: s.exists(), data: () => s.val(), metadata: { fromCache: false, hasPendingWrites: false }
        }), fehler)
      })
    })
  };
}
