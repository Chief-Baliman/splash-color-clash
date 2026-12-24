/* Verbindung der Regie zu Twitch, ohne eigenen Server.
   Anmeldung: Authorization Code mit PKCE (öffentliche Anwendung, kein Client-Secret).
   Ereignisse: EventSub über WebSocket. Es werden nur Leserechte angefragt. */
window.SPLASH_TW = (() => {
  const ID = window.SPLASH_TWITCH;
  const RECHTE = ['moderator:read:followers', 'channel:read:subscriptions', 'bits:read', 'user:read:chat'];
  const OAUTH = 'https://id.twitch.tv/oauth2/', API = 'https://api.twitch.tv/helix/', WS = 'wss://eventsub.wss.twitch.tv/ws';
  const KEY = 'splash-twitch', ziel = location.origin + location.pathname;
  /* Bots, die nicht als Figuren auf der Karte stehen sollen */
  const BOTS = ['nightbot', 'streamelements', 'streamlabs', 'moobot', 'fossabot', 'wizebot', 'sery_bot', 'soundalerts', 'botrixoficial', 'streamstickers', 'kofistreambot'];
  let f = null, tok = null, ich = null, ws = null, wache = 0, pause = 1000, aus = true, fehlen = [], lauf = 0;
  const gesehen = new Set(), abos = new Map();
  const lies = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } };
  const merk = t => { tok = t; try { t ? localStorage.setItem(KEY, JSON.stringify(t)) : localStorage.removeItem(KEY); } catch (e) {} };
  const warte = ms => new Promise(r => setTimeout(r, ms));
  const zufall = n => [...crypto.getRandomValues(new Uint8Array(n))].map(x => 'abcdefghijklmnopqrstuvwxyz0123456789'[x % 36]).join('');
  const melde = (art, text) => f.stand(art, text);
  class Neu extends Error {}

  async function verbinden() {
    const v = zufall(64), state = zufall(24);
    const h = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v)));
    sessionStorage.setItem(KEY, JSON.stringify({ v, state }));
    location.href = OAUTH + 'authorize?' + new URLSearchParams({
      client_id: ID, response_type: 'code', redirect_uri: ziel, scope: RECHTE.join(' '), state, code_challenge_method: 'S256',
      code_challenge: btoa(String.fromCharCode(...h)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
    });
  }
  async function hole(daten) {
    const r = await fetch(OAUTH + 'token', { method: 'POST', body: new URLSearchParams({ client_id: ID, ...daten }) });
    const j = await r.json().catch(() => ({}));
    if (r.status >= 500 || r.status == 429) throw new Error('Twitch antwortet nicht');
    if (!r.ok) throw new Neu(j.message || 'abgelehnt');
    merk({ a: j.access_token, r: j.refresh_token || (tok && tok.r) || null, bis: Date.now() + (j.expires_in || 14000) * 1000 });
  }
  let neuT = null;
  /* Ein Erneuerungsschlüssel gilt nur einmal, deshalb nie zwei Anfragen gleichzeitig */
  const erneuern = () => neuT = neuT || (async () => { if (!tok || !tok.r) throw new Neu(); await hole({ grant_type: 'refresh_token', refresh_token: tok.r }); })().finally(() => neuT = null);
  async function api(pfad, opt = {}, nochmal = true) {
    if (!tok) throw new Neu();
    if (tok.bis - Date.now() < 60000) await erneuern();
    const r = await fetch(API + pfad, { ...opt, headers: { Authorization: 'Bearer ' + tok.a, 'Client-Id': ID, 'Content-Type': 'application/json' } });
    if (r.status == 401 && nochmal) { await erneuern(); return api(pfad, opt, false); }
    if (r.status == 401) throw new Neu();
    return r;
  }
  /* Twitch verlangt, dass eine laufende Anmeldung regelmäßig geprüft wird */
  async function pruefe() {
    const r = await fetch(OAUTH + 'validate', { headers: { Authorization: 'OAuth ' + tok.a } });
    if (r.status == 401) await erneuern();
  }

  const ABOS = () => { const b = { broadcaster_user_id: ich.id };
    return [['channel.follow', '2', { ...b, moderator_user_id: ich.id }, 'Follower'], ['channel.subscribe', '1', b, 'Subs'], ['channel.subscription.message', '1', b, 'Resubs'],
      ['channel.subscription.gift', '1', b, 'verschenkte Subs'], ['channel.cheer', '1', b, 'Cheers'], ['channel.chat.message', '1', { ...b, user_id: ich.id }, 'Chat']]; };
  async function abonniere(session) {
    const e = await Promise.all(ABOS().map(async ([type, version, condition, name]) => {
      const r = await api('eventsub/subscriptions', { method: 'POST', body: JSON.stringify({ type, version, condition, transport: { method: 'websocket', session_id: session } }) });
      return r.ok || r.status == 409 ? null : name;
    }));
    fehlen = e.filter(Boolean);
    if (fehlen.length == ABOS().length) throw new Error('keine Ereignisse');
    melde('ok', 'Verbunden mit ' + ich.name + (fehlen.length ? '. Nicht freigegeben: ' + fehlen.join(', ') : ''));
  }
  /* Ein neuer Sub kann als „subscribe“ und kurz darauf noch einmal als Resub-Nachricht kommen. Er zählt nur einmal. */
  const einmal = id => { const t = Date.now(), alt = abos.get(id) || 0; abos.set(id, t); return t - alt > 6e5; };
  function ereignis(typ, e) {
    if (typ == 'channel.follow') f.ereignis('follow', e.user_name);
    else if (typ == 'channel.subscribe') { if (!e.is_gift && einmal(e.user_id)) f.ereignis('sub', e.user_name); }
    else if (typ == 'channel.subscription.message') { if (einmal(e.user_id)) f.ereignis('sub', e.user_name); }
    else if (typ == 'channel.subscription.gift') f.ereignis('gift', e.is_anonymous ? null : e.user_name, e.total);
    else if (typ == 'channel.cheer') f.ereignis('cheer', e.is_anonymous ? null : e.user_name, e.bits);
    else if (typ == 'channel.chat.message') {
      const t = (e.message && e.message.text || '').trim();
      if (e.source_broadcaster_user_id && e.source_broadcaster_user_id != ich.id) return;
      if (!t || BOTS.includes((e.chatter_user_login || '').toLowerCase()) || /^!(?!\d\b)/.test(t)) return;
      f.chat(e.chatter_user_name, t);
    }
  }
  const spaeter = nr => { if (aus || nr != lauf) return; melde('warte', 'Twitch-Verbindung unterbrochen, wird erneut versucht'); const p = pause; pause = Math.min(30000, pause * 2); setTimeout(() => { if (!aus && nr == lauf) oeffne(WS, null); }, p); };
  const problem = e => { if (e instanceof Neu) { stopp(); merk(null); melde('neu', 'Die Twitch-Anmeldung ist abgelaufen, bitte neu verbinden'); return true; } return false; };
  function oeffne(url, alt) {
    const nr = alt ? lauf : ++lauf, s = new WebSocket(url); let frist = 20;
    ws = s;
    const wach = () => { clearTimeout(wache); wache = setTimeout(() => s.close(), frist * 1000); }; wach();
    s.onmessage = async ev => {
      const m = JSON.parse(ev.data), a = m.metadata, p = m.payload; if (s == ws) wach();
      if (gesehen.has(a.message_id)) return; gesehen.add(a.message_id); if (gesehen.size > 500) gesehen.delete(gesehen.values().next().value);
      if (a.message_type == 'session_welcome') {
        frist = (p.session.keepalive_timeout_seconds || 10) + 10; wach(); pause = 1000;
        if (alt) { alt.onclose = null; alt.close(); return; }
        try { await abonniere(p.session.id); } catch (e) { if (!problem(e)) s.close(); }
      } else if (a.message_type == 'session_reconnect') oeffne(p.session.reconnect_url, s);
      else if (a.message_type == 'notification') ereignis(a.subscription_type, p.event);
      else if (a.message_type == 'revocation') melde('ok', 'Verbunden mit ' + ich.name + '. Twitch hat beendet: ' + p.subscription.type);
    };
    s.onclose = () => { if (s == ws) spaeter(nr); };
  }
  function stopp() { aus = true; lauf++; clearTimeout(wache); if (ws) { ws.onclose = null; ws.close(); ws = null; } }
  async function los() {
    aus = false; melde('warte', 'Verbinde mit Twitch …');
    while (!aus) try {
      const u = (await (await api('users')).json()).data[0]; ich = { id: u.id, name: u.display_name };
      api('channels/followers?first=1&broadcaster_id=' + ich.id).then(r => r.json()).then(j => f.follower(j.data && j.data[0] && j.data[0].user_name)).catch(() => {});
      return oeffne(WS, null);
    } catch (e) { if (problem(e)) return; melde('warte', 'Twitch ist gerade nicht erreichbar, wird erneut versucht'); await warte(5000); }
  }
  async function trennen() {
    const a = tok && tok.a; stopp(); merk(null); melde('aus', 'Nicht mit Twitch verbunden');
    if (a) fetch(OAUTH + 'revoke', { method: 'POST', body: new URLSearchParams({ client_id: ID, token: a }) }).catch(() => {});
  }
  async function start(funktionen) {
    f = funktionen;
    if (!ID) return melde('fehlt', 'Twitch ist noch nicht eingerichtet');
    const q = new URLSearchParams(location.search), code = q.get('code'), alt = JSON.parse(sessionStorage.getItem(KEY) || 'null');
    if (code || q.get('error')) { history.replaceState(null, '', ziel); sessionStorage.removeItem(KEY); }
    /* Zwei offene Regie-Fenster im selben Browser: Nur eines verbindet sich, sonst zählt alles doppelt */
    melde('warte', 'Twitch ist schon in einem anderen Fenster verbunden');
    const dran = async () => {
      tok = lies();
      if (code && alt && q.get('state') === alt.state) try { await hole({ code, code_verifier: alt.v, grant_type: 'authorization_code', redirect_uri: ziel }); }
        catch (e) { merk(null); return melde('aus', 'Die Anmeldung bei Twitch hat nicht geklappt (' + e.message + ')'); }
      else if (q.get('error')) return melde('aus', 'Bei Twitch wurde nichts freigegeben');
      if (!tok) return melde('aus', 'Nicht mit Twitch verbunden');
      setInterval(() => { if (!aus && tok) pruefe().catch(problem); }, 36e5);
      return los();
    };
    if (navigator.locks) navigator.locks.request('splash-twitch', async () => { await dran(); await new Promise(() => {}); }); else dran();
  }
  return { start, verbinden, trennen };
})();
