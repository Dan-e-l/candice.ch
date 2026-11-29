'use strict';
/* Grundkenntnistest Kanton Zürich – Lern-App
   Question IDs are array positions in Q (questions.js). Only ever APPEND new questions. */

const $ = s => document.querySelector(s);
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- topics ---------- */
const TOPICS = {
  D: { ic: '🏛️', de: 'Demokratie & Föderalismus', en: 'Democracy & federalism', gossip: 'Wer hat hier eigentlich das Sagen?' },
  S: { ic: '🤝', de: 'Sozialstaat & Zivilgesellschaft', en: 'Welfare state & civil society', gossip: 'Rechte, Pflichten und wer die Rechnung zahlt' },
  H: { ic: '⚔️', de: 'Geschichte', en: 'History', gossip: 'Legenden, Kriege und Skandale' },
  G: { ic: '🏔️', de: 'Geografie', en: 'Geography', gossip: 'Seen, Berge und wer neben wem wohnt' },
  K: { ic: '🎭', de: 'Kultur & Alltagskultur', en: 'Culture & everyday life', gossip: 'Käse, Böögg und Promi-Klatsch' }
};
const LEVELS = { b: ['Bund', 'federal'], k: ['Kanton', 'canton'], g: ['Gemeinde', 'municipality'] };
const ALL = Q.map((_, i) => i);
const byTopic = t => !t ? ALL : ALL.filter(i => t.length === 1 ? Q[i][0][0] === t : Q[i][0] === t);

function topicOptions(sel) {
  let h = '<option value="">Alle Themen (350)</option>';
  for (const [k, t] of Object.entries(TOPICS)) {
    h += `<option value="${k}">${t.ic} ${t.de} (${byTopic(k).length})</option>`;
    for (const l of 'bkg') { const n = byTopic(k + l).length; if (n) h += `<option value="${k + l}">&nbsp;&nbsp;&nbsp;↳ ${LEVELS[l][0]} (${n})</option>`; }
  }
  sel.innerHTML = h;
}

/* ---------- picture answers ---------- */
const SH = 'M4 2h52v34c0 14-12 22-26 26C16 58 4 50 4 36z';
const IMG = {
  'flag-dk': '<svg viewBox="0 0 74 56"><rect width="74" height="56" fill="#c8102e"/><rect x="22" width="9" height="56" fill="#fff"/><rect y="23" width="74" height="9" fill="#fff"/></svg>',
  'flag-rk': '<svg viewBox="0 0 56 56"><rect width="56" height="56" fill="#fff" stroke="#ddd"/><path d="M20 8h16v12h12v16H36v12H20V36H8V20h12z" fill="#d00"/></svg>',
  'flag-ch': '<svg viewBox="0 0 56 56"><rect width="56" height="56" fill="#ff0000"/><path d="M23 11h10v12h12v10H33v12H23V33H11V23h12z" fill="#fff"/></svg>',
  'flag-wappen': `<svg viewBox="0 0 60 64"><path d="${SH}" fill="#e8413c"/><path d="M42 8h4v5h5v4h-5v5h-4v-5h-5v-4h5z" fill="#fff"/></svg>`,
  'w-a': `<svg viewBox="0 0 60 64"><clipPath id="ca"><path d="${SH}"/></clipPath><g clip-path="url(#ca)"><rect width="60" height="64" fill="#fff"/><rect width="30" height="64" fill="#2a86cf"/></g><path d="${SH}" fill="none" stroke="#bbb"/></svg>`,
  'w-b': `<svg viewBox="0 0 60 64"><clipPath id="cb"><path d="${SH}"/></clipPath><g clip-path="url(#cb)"><rect width="60" height="64" fill="#fff"/><rect y="20" width="60" height="16" fill="#2a86cf"/></g><path d="${SH}" fill="none" stroke="#bbb"/></svg>`,
  'w-zh': `<svg viewBox="0 0 60 64"><clipPath id="cz"><path d="${SH}"/></clipPath><g clip-path="url(#cz)"><rect width="60" height="64" fill="#fff"/><path d="M0 0h4L60 60v4H0z" fill="#2a86cf"/></g><path d="${SH}" fill="none" stroke="#bbb"/></svg>`,
  'w-d': `<svg viewBox="0 0 60 64"><clipPath id="cd"><path d="${SH}"/></clipPath><g clip-path="url(#cd)"><rect width="30" height="64" fill="#e8413c"/><rect x="30" width="30" height="64" fill="#2a86cf"/></g></svg>`
};
const CH = 'M8 52 L20 40 L30 38 L40 28 L58 20 L78 14 L100 12 L118 18 L132 22 L136 34 L124 44 L118 60 L106 64 L96 58 L84 66 L70 78 L56 74 L46 80 L34 78 L22 68 Z';
const mapSvg = (d, hl) => `<svg viewBox="0 0 140 90"><path d="${CH}" fill="var(--card)" stroke="var(--mute)" stroke-width="1.5"/><path d="${d}" fill="${hl}" stroke="var(--ink)" stroke-width="1"/></svg>`;
Object.assign(IMG, {
  'map-w': mapSvg('M22 46 L34 40 L40 46 L36 58 L26 60 Z', '#999'),
  'map-zh': mapSvg('M82 14 L96 14 L100 24 L94 34 L84 32 L80 22 Z', '#999'),
  'map-c': mapSvg('M78 40 L86 38 L88 46 L80 48 Z', '#999'),
  'map-sw': mapSvg('M34 70 L46 62 L64 60 L76 66 L70 78 L56 74 L46 80 Z', '#999')
});
Object.assign(IMG, {
  amphi: '<svg viewBox="0 0 200 110"><rect width="200" height="110" fill="#cfe4f5"/><rect y="78" width="200" height="32" fill="#9cc47a"/><ellipse cx="100" cy="80" rx="88" ry="24" fill="#c9b79a"/><ellipse cx="100" cy="80" rx="70" ry="17" fill="#b39d7a"/><ellipse cx="100" cy="82" rx="48" ry="11" fill="#e3d5b8"/><path d="M14 80v-26h28v8h14v-6h22v4h16v-2h20v4h18v-4h18v6h12v-8h24v24" fill="none" stroke="#a08a68" stroke-width="3"/><g fill="#8a7454"><rect x="30" y="54" width="6" height="18"/><rect x="60" y="60" width="6" height="14"/><rect x="132" y="60" width="6" height="14"/><rect x="164" y="54" width="6" height="18"/></g></svg>',
  matterhorn: '<svg viewBox="0 0 200 120"><rect width="200" height="120" fill="#bcd9f2"/><path d="M0 120L40 78 62 90 92 40 100 14 108 22 118 48 140 72 160 66 200 96V120Z" fill="#6e6a66"/><path d="M92 40L100 14 108 22 112 38 104 34 98 46Z" fill="#fff"/><path d="M118 48l10 14-12-4zM62 90l14-12 4 8z" fill="#fff"/><path d="M0 120L30 100 70 110 120 98 160 108 200 100V120Z" fill="#7fa86a"/></svg>'
});
const isImg = o => o.startsWith('img:');
const EN = i => (typeof QE !== 'undefined' && QE[i]) || null;
const enSpan = t => t ? `<span class="en">${esc(t)}</span>` : '';
const answerEn = i => { const e = EN(i); return e && e[1] ? e[1][Q[i][3]] : ''; };
const picHtml = q => q[4] ? `<div class="qpic">${IMG[q[4].slice(4)]}</div>` : '';
const optHtml = o => isImg(o) ? IMG[o.slice(4)] : esc(o);
const answerText = q => { const o = q[2][q[3]]; return isImg(o) ? ({ 'img:flag-ch': 'Rotes Quadrat mit weissem Kreuz', 'img:w-zh': 'Weiss-blau, schräg geteilt', 'img:map-zh': 'Im Nordosten, an der Grenze zu Deutschland' }[o] || '') : o; };

/* ---------- trick questions: the obvious or today's answer is not the catalogue's ---------- */
// id (position in Q) -> [hint de, hint en]
const TRICK = {
  25: ['Ähnliche Frage, andere Antwort: Wer beschliesst Gesetze? → Parlament und Volk (Referendum). Wer beschliesst den Grossteil? → nur Nationalrat und Ständerat.', 'Similar question, different answer: who passes laws → parliament and people (referendum); who passes most laws → only the two chambers.'],
  46: ['Ähnliche Frage, andere Antwort: Den Grossteil beschliessen Nationalrat und Ständerat allein. Bei «Wer beschliesst Gesetze?» gehört das Volk (Referendum) dazu.', 'Similar question, different answer: most laws are passed by the two chambers alone; for “who passes laws” the people (referendum) count too.'],
  40: ['Nicht das Volk: Nationalrat und Ständerat wählen den Bundesrat gemeinsam.', 'Not the people: both chambers of parliament elect the Federal Council together.'],
  56: ['Der Katalog sagt noch «Halbkantone». In der Verfassung heissen sie heute «Kantone mit halber Standesstimme». Im Test diese Antwort wählen.', 'The catalogue still says “half-cantons”; the constitution now speaks of cantons with half a cantonal vote. Pick this answer in the test.'],
  87: ['Militärdienst gilt nur für Schweizer Männer, nicht für Frauen und nicht für Ausländer.', 'Military service applies only to Swiss men, not to women or foreigners.'],
  133: ['Ohne Schweizer Pass darf man auf Bundesebene gar nie abstimmen, auch nicht mit C-Ausweis.', 'Without Swiss citizenship you can never vote at federal level, not even with a C permit.'],
  163: ['Achtung: Kindertagesstätte (Kita) ist nicht Kindergarten. Die Kita ist freiwillig.', 'Careful: a day-care centre (Kita) is not kindergarten. Day care is voluntary.'],
  198: ['Im Kanton Zürich ist der Kindergarten obligatorisch (2 Jahre). Darum dauert die Schulpflicht 11 Jahre.', 'In Zurich kindergarten is compulsory (2 years), which is why compulsory school lasts 11 years.'],
  221: ['Nicht verwechseln: Frauenstimmrecht seit 1971, Gleichberechtigung in der Verfassung seit 1981.', 'Don’t mix up: women’s vote 1971, equality in the constitution 1981.'],
  236: ['Die Antwort laut Katalog ist die Dampfmaschine, auch wenn andere Antworten modern klingen.', 'The catalogue’s answer is the steam engine, even if other options sound more modern.'],
  252: ['Zürich ist seit 1351 bei der Eidgenossenschaft. Den Kanton im modernen Sinn gibt es aber erst seit 1803.', 'Zurich joined the Confederation in 1351, but the modern canton only exists since 1803.'],
  277: ['Zahl aus dem Katalog (Stand 2020). Heute ist sie höher, im Test gilt die Katalog-Zahl.', 'Catalogue figure (2020). It is higher today; in the test the catalogue figure counts.'],
  280: ['Zahl aus dem Katalog (Stand 2020). Heute leben rund 9 Millionen Menschen in der Schweiz, im Test gilt die Katalog-Zahl.', 'Catalogue figure (2020). Today about 9 million people live in Switzerland; in the test the catalogue figure counts.'],
  281: ['Zahl aus dem Katalog (Stand 2020). Heute ist der Anteil etwas höher, im Test gilt die Katalog-Zahl.', 'Catalogue figure (2020). The share is a bit higher today; in the test the catalogue figure counts.'],
  301: ['Zahl aus dem Katalog (Stand 2020). Heute sind es mehr, im Test gilt die Katalog-Zahl.', 'Catalogue figure (2020). There are more today; in the test the catalogue figure counts.'],
  307: ['Gefragt ist ein typisch schweizerischer Sport, nicht ein beliebter. Eishockey ist beliebt, Schwingen ist traditionell.', 'They want a typically Swiss sport, not a popular one: ice hockey is popular, Schwingen is traditional.'],
  327: ['Hier ist es umgekehrt: Gefragt ist, was viele im Winter machen. Das ist Skifahren, nicht Schwingen.', 'The other way round here: what many people do in winter is skiing, not Schwingen.'],
  340: ['In einem Verein am häufigsten: Fussball. Skifahren macht man meist ohne Verein.', 'Most common in a club: football. Skiing is mostly done without a club.'],
  311: ['Bei Sirenenalarm: Radio hören und den Anweisungen folgen. Nicht nach draussen oder auf den Dorfplatz gehen.', 'When the sirens sound: listen to the radio and follow instructions, don’t go outside or to the village square.'],
  317: ['«Wochenzeitung» heisst hier: erscheint 1× pro Woche. Tages-Anzeiger, Blick und NZZ erscheinen täglich.', '“Weekly” means it appears once a week; Tages-Anzeiger, Blick and NZZ are daily.'],
  322: ['Offiziell hat die Schweiz keine Hauptstadt, Bern ist die «Bundesstadt». Im Test gilt trotzdem «Hauptstadt».', 'Officially Switzerland has no capital, Bern is the “federal city”. In the test “capital” is still the answer.']
};
const TRICK_IDS = Object.keys(TRICK).map(Number);
const trickHtml = id => TRICK[id] ? `<div class="trick"><b>Fangfrage:</b> ${esc(TRICK[id][0])}${enSpan(TRICK[id][1])}</div>` : '';

/* ---------- tea facts (spilled per topic) ---------- */
const TEA = {
  D: ['Der Bundesrat hat kein Oberhaupt – der Bundespräsident wechselt jedes Jahr. Chef für 12 Monate. 💅', 'Für eine Volksinitiative braucht es 100 000 Unterschriften in 18 Monaten, für ein Referendum 50 000 in 100 Tagen.', 'Zürich schickt 2 Leute in den Ständerat – genau wie der kleine Kanton Uri. Fair? Föderalismus!', 'Nationalrat: 200 Sitze. Zürich hat am meisten, weil am meisten Leute da wohnen.'],
  S: ['AHV = 1. Säule, Pensionskasse = 2., private Vorsorge = 3. Die Schweiz liebt ihre Säulen. 🏛️', 'Rentenalter: 65 – für Frauen und Männer.', 'Die Krankenkasse ist obligatorisch, aber du wählst sie selbst aus.', 'Schulpflicht: 11 Jahre (inkl. 2 Jahre Kindergarten).'],
  H: ['1291: Uri, Schwyz und Unterwalden schwören auf dem Rütli. Ob\'s genau so war? Spill the tea… 🍵', '1848: Die moderne Schweiz wird Bundesstaat mit Bundesverfassung.', '1971 durften Frauen erstmals national abstimmen. Appenzell Innerrhoden erst 1990 – und nur, weil das Bundesgericht es befahl. 👀', 'Zwingli hat Zürich ab 1519 reformiert – Fasten-Wurstessen inklusive. 🌭'],
  G: ['Die Schweiz: ca. 60 % Alpen, 30 % Mittelland, 10 % Jura.', 'Vier Landessprachen: Deutsch, Französisch, Italienisch, Rätoromanisch.', 'Die Limmat fliesst aus dem Zürichsee, trifft die Sihl und mündet in die Aare.', 'Nachbarn: Frankreich, Italien, Deutschland, Österreich, Liechtenstein.'],
  K: ['Am Sechseläuten verbrennt der Böögg – je schneller sein Kopf explodiert, desto schöner der Sommer. 🔥', 'Gottfried Keller war Schriftsteller UND Zürcher Staatsschreiber. Multitasking!', 'Dada wurde 1916 im Cabaret Voltaire in Zürich erfunden.', 'Die Zünfte sind die Stars am Sechseläuten.']
};
const OK = ['Richtig! Sie kennen den Tee. 💅', 'Treffer! Wie Tell mit dem Apfel. 🍎', 'Exakt. Der Bundesrat nickt anerkennend.', 'Bravo – präzise wie ein Schweizer Uhrwerk. ⌚'];
const BAD = ['Autsch! Der Bundesrat wäre enttäuscht. 👀', 'Fast! Aber der Böögg hat den Kopf verloren.', 'Nope. Das wäre ein Skandal im Tagblatt.', 'Leider falsch – nächstes Mal! 🍵'];
const pick = a => a[Math.random() * a.length | 0];

/* ---------- state ---------- */
let known = new Set(store.get('gkt-known', []));
const saveKnown = () => store.set('gkt-known', [...known]);
let missed = new Set(store.get('gkt-missed', []));
const saveMissed = () => store.set('gkt-missed', [...missed]);
let right = new Set(store.get('gkt-right', []));
const saveRight = () => store.set('gkt-right', [...right]);
const isLearned = i => (known.has(i) || right.has(i)) && !missed.has(i);
// a missed question leaves "Meine Fehler" only after FIX_N correct answers in a row
const FIX_N = 2;
let fix = store.get('gkt-fix', {});
const saveFix = () => store.set('gkt-fix', fix);
const fixLeft = id => missed.has(id) ? FIX_N - (fix[id] || 0) : 0;
function gotRight(id) { if (!missed.has(id)) return; fix[id] = (fix[id] || 0) + 1; if (fix[id] >= FIX_N) { missed.delete(id); delete fix[id]; } saveMissed(); saveFix(); }
function gotWrong(id) { missed.add(id); fix[id] = 0; saveMissed(); saveFix(); }

/* ---------- EN toggle ---------- */
function setEn(on) { document.body.classList.toggle('no-en', !on); $('#enBtn').setAttribute('aria-pressed', on); store.set('gkt-en', on); }
$('#enBtn').onclick = () => setEn(document.body.classList.contains('no-en'));
setEn(store.get('gkt-en', true));

/* ---------- font size ---------- */
function setFs(v) {
  v = [0.9, 1, 1.15, 1.3].includes(+v) ? +v : 1;
  document.documentElement.style.setProperty('--fs', v); store.set('gkt-fs', v);
  document.querySelectorAll('#fsPanel [data-fs]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.fs === v));
  if (window.syncNavH) syncNavH();
}
/* ---------- settings sheet ---------- */
function sheet(on) { $('#sheet').hidden = !on; if (on) $('#sheet .sheet-in').focus(); else $('#setBtn').focus(); }
$('#setBtn').onclick = () => sheet(true);
$('#sheet').onclick = e => { if (e.target.closest('[data-close]')) sheet(false); };
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#sheet').hidden) sheet(false); });
window.addEventListener('scroll', () => document.body.classList.toggle('scrolled', scrollY > 4), { passive: true });
$('#fsPanel').onclick = e => { const b = e.target.closest('[data-fs]'); if (b) setFs(b.dataset.fs); };
setFs(store.get('gkt-fs', 1));
window.syncNavH = () => document.documentElement.style.setProperty('--navh', $('nav.tabs').offsetHeight + 'px');
window.addEventListener('resize', syncNavH); syncNavH();

/* ---------- tabs ---------- */
// 4 tabs: Start · Lernen · Üben · Suchen. Karten is a sub-view of Üben.
let pageFrom = 'explore', skipPop = false;
const VIEWS = ['explore', 'learn', 'cards', 'quiz', 'list'], TAB_OF = { cards: 'quiz' };
const setView = v => document.querySelectorAll('.view').forEach(e => e.classList.toggle('on', e.id === 'v-' + v));
function show(v) {
  if (v === 'disc') v = 'learn';
  if (!VIEWS.includes(v)) v = 'explore';
  if (history.state && history.state.p) { skipPop = true; history.go(-(history.state.d || 1)); }
  setView(v); document.body.classList.remove('has-lnav'); $('#vList').innerHTML = '';
  document.querySelectorAll('nav.tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.v === (TAB_OF[v] || v)));
  store.set('gkt-view', v); window.scrollTo(0, 0);
  if (v === 'explore') renderExplore();
  if (v === 'learn') renderLearn();
  if (v === 'quiz') renderModes();
}
document.querySelectorAll('nav.tabs button').forEach(b => b.onclick = () => show(b.dataset.v));
$('#homeBtn').onclick = () => show('explore');

/* ---------- start ---------- */
const lessonMeta = l => `${l.cards.length} Karten, ca. ${Math.ceil(l.cards.length * .6)} Min`;
function nextStep() {
  const l = LESSONS.find(x => !lessonsDone.has(x.id));
  if (l) return { k: lessonsDone.size ? 'Nächste Lektion' : 'Hier starten', t: `${TOPICS[l.topic].ic} ${l.title[0]}`, m: lessonMeta(l), b: 'Lektion lesen', go: () => lessonOpen(l.id) };
  if (missed.size) return { k: 'Wiederholen', t: `${missed.size} Fehler üben`, m: 'Fragen, die du falsch beantwortet hast', b: 'Jetzt üben', go: () => { show('quiz'); startQuiz('normal', [...missed]); } };
  const left = Q.length - ALL.filter(isLearned).length;
  if (left) return { k: 'Weiter mit Karten', t: `${left} Fragen offen`, m: 'Karte umdrehen, selbst einschätzen', b: 'Karten lernen', go: () => show('cards') };
  return { k: 'Alles gelernt', t: 'Bereit für die Prüfung', m: '50 Fragen wie im echten Test', b: 'Probeprüfung', go: () => { show('quiz'); setMode('exam'); examIntro(); } };
}
function renderExplore() {
  const learned = ALL.filter(isLearned).length, p = learned / Q.length, C = 2 * Math.PI * 32, n = nextStep();
  $('#heroTxt').textContent = learned || missed.size ? `${learned} von ${Q.length} Fragen sitzen.` : '350 Fragen, 5 Themen. Lies zuerst eine Lektion.';
  $('#cont').innerHTML = `<div><small>${n.k}</small><b>${n.t}</b><span class="cm">${n.m}</span></div>
    <div class="cring" aria-label="${Math.round(p * 100)}% gelernt"><svg viewBox="0 0 76 76" aria-hidden="true"><circle class="tr" cx="38" cy="38" r="32"/><circle class="pr" cx="38" cy="38" r="32" stroke-dasharray="${C}" stroke-dashoffset="${C}"/></svg><span>${Math.round(p * 100)}%</span></div>
    <button class="gob">${n.b}</button>`;
  $('#cont .gob').onclick = n.go;
  requestAnimationFrame(() => requestAnimationFrame(() => { const c = $('#cont .pr'); if (c) c.style.strokeDashoffset = C * (1 - Math.max(p, learned ? .02 : 0)); }));
  const best = store.get('gkt-best', null), ld = LESSONS.filter(l => lessonsDone.has(l.id)).length;
  $('#stats').innerHTML = `<div class="sr"><span>Fragen gelernt</span><b>${learned} von ${Q.length}</b></div>
    <div class="sr"><span>Lektionen gelesen</span><b>${ld} von ${LESSONS.length}</b></div>
    ${missed.size ? `<button class="sr" id="stMissed"><span>Offene Fehler</span><b>${missed.size}</b></button>` : '<div class="sr"><span>Offene Fehler</span><b>0</b></div>'}
    <div class="sr"><span>Bester Rang</span><b>${best != null ? rankOf(best)[1] : 'noch keiner'}</b></div>`;
  if (missed.size) $('#stMissed').onclick = () => { show('quiz'); startQuiz('normal', [...missed]); };
}

/* ---------- lernen: topics and their pages ---------- */
const PAGES = {
  weg: ['🇨🇭', 'Weg zum Pass', 'So läuft die Einbürgerung'], gespraech: ['💬', 'Das Gespräch', 'Worum es geht, wie du dich vorbereitest'], esel: ['🧠', 'Eselsbrücken', 'Merksätze und Abkürzungen'], notruf: ['🚑', 'Notruf', 'Die wichtigsten Nummern'],
  macht: ['🏛️', 'Wer macht was?', 'Parlament, Regierung, Gerichte'], direkt: ['✋', 'Initiative & Referendum', 'Direkte Demokratie'], zahlen: ['🔢', 'Zahlen', 'Sitze, Unterschriften, Fristen'],
  vorsorge: ['🏦', '3 Säulen', 'Altersvorsorge und Versicherungen'],
  zeit: ['📜', 'Zeitstrahl', 'Von den Pfahlbauten bis heute'], videos: ['🎬', 'Videos', 'Schweizer Geschichte zum Anschauen'], wer: ['🎭', 'Wer ist wer?', 'Zuordnungsspiel mit Personen'],
  schweiz: ['🏔️', 'Die Schweiz', 'Landschaft, Sprachen, Nachbarn'], zuerich: ['🌊', 'Kanton Zürich', 'Seen, Flüsse, Städte'], stadt: ['🏙️', 'Stadt Zürich', 'Kreise, Politik, Wahrzeichen'], langnau: ['🏡', 'Langnau am Albis', 'Meine Gemeinde'],
  feste: ['🎉', 'Feste', 'Durchs Jahr'], klatsch: ['🍵', 'Klatsch', 'Wahre Geschichten']
};
// which short reads belong to which exam topic (shown on the topic page)
const TOPIC_PAGES = { D: ['macht', 'direkt', 'zahlen'], S: ['vorsorge'], H: ['zeit', 'videos', 'wer'], G: ['schweiz', 'zuerich', 'stadt', 'langnau'], K: ['feste', 'klatsch'] };
const topicStats = k => { const ids = byTopic(k); return { ids, kn: ids.filter(isLearned).length }; };
const pageRow = id => `<button class="rw" data-p="${id}"><i>${PAGES[id][0]}</i><span><b>${PAGES[id][1]}</b><small>${PAGES[id][2]}</small></span></button>`;
function renderLearn() {
  $('#topicList').innerHTML = Object.entries(TOPICS).map(([k, t]) => {
    const { ids, kn } = topicStats(k), l = LESSONS.find(x => x.topic === k), done = l && lessonsDone.has(l.id);
    return `<button class="rw" data-t="${k}"><i>${t.ic}</i><span><b>${t.de}</b><small>${done ? 'Lektion gelesen, ' : ''}${kn} von ${ids.length} Fragen</small><span class="bar"><i style="width:${kn / ids.length * 100}%"></i></span></span></button>`;
  }).join('');
}
$('#topicList').onclick = e => { const b = e.target.closest('[data-t]'); if (b) topicOpen(b.dataset.t); };
let curTopic = null;
function topicOpen(k) { curTopic = k; openPage('topic'); }
function renderTopic() {
  const k = curTopic, t = TOPICS[k], { ids, kn } = topicStats(k), l = LESSONS.find(x => x.topic === k), done = l && lessonsDone.has(l.id), pc = kn / ids.length * 100;
  $('#p-topic').innerHTML = `<div class="tp-h"><span class="badge">${t.ic}</span><h2>${t.de}</h2></div>
    <div class="tp-p"><span>${kn} von ${ids.length} Fragen sitzen</span><span>${Math.round(pc)} %</span></div>
    <div class="bar"><i style="width:${pc}%"></i></div>
    <h3>Lesen</h3>
    <div class="rows">${l ? `<button class="rw" data-l="${l.id}"><i>📖</i><span><b>Lektion: ${l.title[0]}</b><small${done ? ' class="ok"' : ''}>${done ? '✓ gelesen' : lessonMeta(l)}</small></span></button>` : ''}${(TOPIC_PAGES[k] || []).map(pageRow).join('')}</div>
    <h3>Üben</h3>
    <div class="tp-act"><button class="btn alt" data-a="cards">Karten lernen</button><button class="btn" data-a="quiz">20 Fragen üben</button></div>`;
}
$('#p-topic').onclick = e => {
  const l = e.target.closest('[data-l]'); if (l) return lessonOpen(l.dataset.l);
  const p = e.target.closest('[data-p]'); if (p) return openPage(p.dataset.p);
  const a = e.target.closest('[data-a]'); if (!a) return;
  if (a.dataset.a === 'cards') { $('#fcTopic').value = curTopic; fcBuild(true); show('cards'); }
  else { $('#qTopic').value = curTopic; $('#qN').value = '20'; setMode('normal'); show('quiz'); startQuiz('normal'); }
};
/* ---------- lessons ---------- */
let lessonsDone = new Set(store.get('gkt-lessons', []));
let LS = null;
function lessonOpen(id) { LS = { l: LESSONS.find(x => x.id === id), i: 0 }; openPage('lesson'); lessonRender(); }
function lessonRender() {
  const { l, i } = LS, n = l.cards.length, end = i === n;
  $('#lDots').innerHTML = Array.from({ length: n + 1 }, (_, j) => `<i class="${j <= i ? 'on' : ''}"></i>`).join('');
  if (end) {
    lessonsDone.add(l.id); store.set('gkt-lessons', [...lessonsDone]);
    $('#lCard').innerHTML = `<div class="ldone"><div class="lic">🎉</div><h3>Gelesen!</h3><p>Jetzt prüfen, ob es sitzt: 5 echte Prüfungsfragen zu dieser Lektion.</p></div>`;
    $('#lNext').textContent = 'Jetzt prüfen';
  } else {
    const c = l.cards[i];
    $('#lCard').innerHTML = `<div class="lic">${c.ic}</div><h3>${c.t[0]}<span class="en">${c.t[1]}</span></h3><p>${c.p[0]}<span class="en">${c.p[1]}</span></p>${c.v || ''}`;
    $('#lNext').textContent = 'Weiter';
  }
  $('#lPrev').textContent = i ? 'Zurück' : 'Schliessen';
  window.scrollTo(0, 0);
}
$('#lNext').onclick = () => {
  if (LS.i < LS.l.cards.length) { LS.i++; return lessonRender(); }
  const ids = shuffle(LS.l.q).slice(0, 5); show('quiz'); startQuiz('normal', ids);
};
$('#lPrev').onclick = () => { if (LS.i) { LS.i--; lessonRender(); } else $('#pgBack').click(); };
(() => { let x0 = null; const el = $('#lCard');
  el.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  el.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (dx < -50) $('#lNext').click(); else if (dx > 50 && LS.i) $('#lPrev').click(); }, { passive: true }); })();

function openPage(id, fromHistory) {
  if (id !== 'videos') $('#vList').innerHTML = '';
  if (id) {
    const cur = document.querySelector('.view.on');
    if (!fromHistory) { if (cur && cur.id !== 'v-page') pageFrom = cur.id.slice(2); history.pushState({ p: id, t: curTopic, d: ((history.state && history.state.d) || 0) + 1 }, ''); }
    else if (history.state && history.state.t) curTopic = history.state.t;
    setView('page');
    document.querySelectorAll('.pg').forEach(a => a.hidden = a.id !== 'p-' + id);
    if (id === 'videos') renderVideos();
    if (id === 'topic') renderTopic();
  } else { setView(pageFrom); if (pageFrom === 'explore') renderExplore(); if (pageFrom === 'learn') renderLearn(); }
  document.body.classList.toggle('has-lnav', id === 'lesson');
  window.scrollTo(0, 0);
}
document.querySelectorAll('[data-p]').forEach(b => b.onclick = () => openPage(b.dataset.p));
/* ---------- videos ---------- */
const ytId = u => { const m = String(u).match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})/); return m ? m[1] : /^[\w-]{11}$/.test(u) ? u : null; };
function renderVideos() {
  const vs = (typeof VIDEOS !== 'undefined' ? VIDEOS : []).map(v => ({ id: ytId(v[0]), t: v[1] || '', e: v[2] || '', len: v[3] || '' })).filter(v => v.id);
  $('#vNote').hidden = !vs.length;
  if (!vs.length) { $('#vList').innerHTML = `<div class="empty"><b>Noch keine Videos</b>Bald gibt es hier Videos zur Schweizer Geschichte.</div>`; return; }
  const off = !navigator.onLine;
  $('#vList').innerHTML = (off ? `<div class="card" style="background:var(--sand-soft)">📡 Du bist offline. Videos brauchen Internet.</div>` : '')
    + vs.map((v, i) => `<div class="vid"><button class="vframe" data-yt="${v.id}" aria-label="Abspielen: ${esc(v.t)}"><img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="" loading="lazy"><span class="vplay"></span>${v.len ? `<span class="vlen">${esc(v.len)}</span>` : ''}</button>
      <div class="vinfo"><span><b${v.t ? '' : ` data-ytt="${v.id}"`}>${esc(v.t || 'Video ' + (i + 1))}</b>${v.e ? `<span class="en">${esc(v.e)}</span>` : ''}</span><a href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">YouTube ↗</a></div></div>`).join('');
  document.querySelectorAll('#vList img').forEach(img => { if (img.complete && !img.naturalWidth) img.remove(); else img.addEventListener('error', () => img.remove()); });
  // fill empty titles from YouTube (only the video link is sent)
  document.querySelectorAll('#vList [data-ytt]').forEach(el => fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent('https://www.youtube.com/watch?v=' + el.dataset.ytt)}`)
    .then(r => r.ok ? r.json() : null).then(j => { if (j && j.title) el.textContent = j.title; }).catch(() => {}));
}
$('#vList').onclick = e => {
  const b = e.target.closest('[data-yt]'); if (!b) return;
  const f = document.createElement('div'); f.className = 'vframe';
  f.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&playsinline=1&rel=0" title="${esc(b.getAttribute('aria-label'))}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  b.replaceWith(f);
};
$('#pgBack').onclick = () => history.state && history.state.p ? history.back() : openPage(null);
window.addEventListener('popstate', e => {
  if (skipPop) { skipPop = false; return; }
  const p = e.state && e.state.p;
  if (p) openPage(p, true); else if ($('#v-page').classList.contains('on')) openPage(null, true);
});
/* ---------- acronyms ---------- */
const ACR = [
  ['FIDÖL', 'Nachbarländer', ['Frankreich', 'Italien', 'Deutschland', 'Österreich', 'Liechtenstein']],
  ['DFIR', 'Landessprachen', ['Deutsch', 'Französisch', 'Italienisch', 'Rätoromanisch']],
  ['USU', 'Rütli-Kantone 1291', ['Uri', 'Schwyz', 'Unterwalden']],
  ['AMJ', 'Landschaften', ['Alpen 60%', 'Mittelland 30%', 'Jura 10%']],
  ['LEJ', 'Gewaltenteilung', ['Legislative', 'Exekutive', 'Judikative']],
  ['BKG', 'Staatsebenen', ['Bund', 'Kanton', 'Gemeinde']],
  ['WSIRP', 'Politische Rechte', ['Wahlrecht', 'Stimmrecht', 'Initiative', 'Referendum', 'Petition']],
  ['ABP', '3 Säulen Vorsorge', ['AHV', 'Beruf (BVG)', 'Privat']],
  ['PFAT', 'Notruf 117–145', ['Polizei 117', 'Feuerwehr 118', 'Ambulanz 144', 'Tox 145']],
  ['ZGP', 'Seen im Kanton ZH', ['Zürichsee', 'Greifensee', 'Pfäffikersee']],
  ['SLA', 'Flüsse', ['Sihl', 'Limmat', 'Aare']],
  ['ZWU', 'Grösste Städte ZH', ['Zürich', 'Winterthur', 'Uster']],
  ['GEA', 'Käse', ['Gruyère', 'Emmentaler', 'Appenzeller']],
  ['DEFÖR', 'Wiener Kongress 1815: Neutralität', ['Deutschland', 'England', 'Frankreich', 'Österreich', 'Russland']],
  ['OZS', 'Gesetzbücher', ['OR (Obligationenrecht)', 'ZGB (Zivilgesetzbuch)', 'StGB (Strafgesetzbuch)']],
  ['UAP', 'Hügel am Zürichsee', ['Uetliberg', 'Albis', 'Pfannenstiel']],
  ['KPS', 'Schule: 11 Jahre', ['Kindergarten 2', 'Primar 6', 'Sekundar 3']]
];
function renderAcr() {
  const test = $('#acrTest').checked;
  $('#acrList').innerHTML = ACR.map(([a, t, w], i) => `<div class="card"><b style="font:700 18px/1.2 var(--head)">${a}</b> <span class="muted">${t}</span>
    <div class="acr ${test ? 'test' : ''}">${[...a].map((c, j) => `<div style="text-align:center"><button class="lt" data-i="${i}-${j}">${c}</button><div class="acr-w" id="aw${i}-${j}">${esc(w[j])}</div></div>`).join('')}</div></div>`).join('');
}
$('#acrList').onclick = e => { const b = e.target.closest('.lt'); if (b) $('#aw' + b.dataset.i).classList.toggle('show'); };
$('#acrTest').onchange = renderAcr;
renderAcr();

/* ---------- matching game ---------- */
const PEOPLE = [
  ['Ulrich Zwingli', 'Reformator in Zürich'], ['Gottfried Keller', 'Zürcher Schriftsteller'], ['Johanna Spyri', 'erfand «Heidi»'],
  ['Henry Dunant', 'gründete das Rote Kreuz'], ['Alfred Escher', 'ETH, Eisenbahn, Credit Suisse'], ['Elisabeth Kopp', 'erste Bundesrätin'],
  ['Emilie Lieberherr', 'kämpfte fürs Frauenstimmrecht'], ['Max Frisch', 'Schriftsteller (wie Dürrenmatt)'], ['Napoleon', 'Zentralstaat 1798'],
  ['Wilhelm Tell', 'Sagenheld der Innerschweiz'], ['Lindt & Suchard', 'Schokoladefabriken'], ['Roger Federer', 'Tennis-Legende'],
  ['Pipilotti Rist', 'Künstlerin'], ['Helvetia', 'Frau auf der 2-Franken-Münze']
];
let MT = null;
function matchNew() {
  const set = shuffle(PEOPLE).slice(0, 6);
  MT = { set, done: 0, sel: null, miss: 0 };
  const L = set.map((p, i) => `<button data-s="l" data-i="${i}">${esc(p[0])}</button>`), Rr = shuffle(set.map((p, i) => `<button data-s="r" data-i="${i}">${esc(p[1])}</button>`));
  $('#match').innerHTML = L.map((l, i) => l + Rr[i]).join('');
  $('#matchMsg').textContent = '';
}
$('#match').onclick = e => {
  const b = e.target.closest('button'); if (!b || b.classList.contains('done')) return;
  if (!MT.sel || MT.sel.dataset.s === b.dataset.s) { if (MT.sel) MT.sel.classList.remove('sel'); MT.sel = b; b.classList.add('sel'); return; }
  const a = MT.sel; a.classList.remove('sel'); MT.sel = null;
  if (a.dataset.i === b.dataset.i) { a.classList.add('done'); b.classList.add('done'); MT.done++; }
  else { MT.miss++; [a, b].forEach(x => { x.classList.remove('no'); void x.offsetWidth; x.classList.add('no'); }); }
  if (MT.done === MT.set.length) $('#matchMsg').innerHTML = `${MT.miss ? `Geschafft mit ${MT.miss} Fehlgriff${MT.miss > 1 ? 'en' : ''}.` : 'Perfekt! Du kennst den ganzen Klatsch. 💅'} <button class="btn alt sm" data-new>Neue Runde</button>`;
};
$('#matchMsg').onclick = e => { if (e.target.closest('[data-new]')) matchNew(); };
matchNew();

/* ---------- flashcards ---------- */
let fcDeck = [], fcPos = 0;
topicOptions($('#fcTopic'));
function fcBuild(shuf) {
  const ids = byTopic($('#fcTopic').value);
  fcDeck = ids.filter(i => !$('#fcHide').checked || !known.has(i));
  if (shuf) fcDeck = shuffle(fcDeck);
  fcPos = 0; fcRender();
}
function fcRender() {
  const ids = byTopic($('#fcTopic').value), kn = ids.filter(i => known.has(i)).length;
  $('#fcBar').style.width = (kn / ids.length * 100) + '%';
  $('#fcCount').textContent = `${kn}/${ids.length} gewusst · ${Math.max(fcDeck.length - fcPos, 0)} übrig`;
  const fc = $('#fc'); fc.classList.remove('flip'); fcReveal(false);
  const f = fc.querySelector('.fc-f'), b = fc.querySelector('.fc-b');
  if (fcPos >= fcDeck.length) {
    f.innerHTML = `<div class="fc-q">🎉 Fertig!</div><div>Alle Karten in diesem Stapel durch.</div><button class="btn" data-reshuffle>Nochmal mischen</button>`;
    b.innerHTML = ''; $('#fcShow').hidden = true; return;
  }
  const q = Q[fcDeck[fcPos]], t = TOPICS[q[0][0]];
  const img = isImg(q[2][0]);
  const id = fcDeck[fcPos], e = EN(id);
  f.innerHTML = `<span class="tag">${t.ic} ${t.de}, ${LEVELS[q[0][1]][0]}</span>${picHtml(q)}<div class="fc-q">${esc(q[1])}${enSpan(e && e[0])}</div><div class="hint">Antippen zum Umdrehen</div>`;
  b.innerHTML = `<div class="hint">${esc(q[1])}</div><div class="fc-a">${img ? `<div style="max-width:120px">${IMG[q[2][q[3]].slice(4)]}</div>` : ''}${esc(answerText(q))}${enSpan(answerEn(id))}</div>${trickHtml(id)}`;
}
function fcReveal(on) { $('#fcShow').hidden = on; $('#fcRate').hidden = !on; }
$('#fc').onclick = e => { if (e.target.closest('[data-reshuffle]')) return fcBuild(true); if (e.target.closest('button') || fcPos >= fcDeck.length) return; const on = $('#fc').classList.toggle('flip'); if (on) fcReveal(true); };
$('#fcShow').onclick = () => { $('#fc').classList.add('flip'); fcReveal(true); };
$('#fcKnow').onclick = () => { if (fcPos < fcDeck.length) { known.add(fcDeck[fcPos]); gotRight(fcDeck[fcPos]); saveKnown(); fcPos++; fcRender(); } };
$('#fcAgain').onclick = () => { if (fcPos < fcDeck.length) { const id = fcDeck.splice(fcPos, 1)[0]; known.delete(id); saveKnown(); fcDeck.splice(Math.min(fcPos + 5, fcDeck.length), 0, id); fcRender(); } };
$('#fcShuffle').onclick = () => fcBuild(true);
$('#fcQuit').onclick = () => show('quiz');
$('#fcTopic').onchange = $('#fcHide').onchange = () => fcBuild(true);
fcBuild(true);

/* ---------- quiz ---------- */
const RANKS = [[0, 'Tourist/in 🧳'], [50, 'Neuzuzüger/in 📦'], [70, 'Gemeinderat/-rätin 🏘️'], [85, 'Regierungsrat/-rätin 🏛️'], [100, 'Bundesrat/-rätin 🇨🇭']];
const rankOf = p => RANKS.filter(r => p >= r[0]).pop();
function renderLadder(p) { $('#myRank').textContent = p != null ? rankOf(p)[1] : ''; $('#ladder').innerHTML = RANKS.slice().reverse().map(r => `<li class="${p != null && rankOf(p) === r ? 'me' : ''}"><span>${r[1]}</span><span>${r[0]}%</span></li>`).join(''); }
renderLadder(store.get('gkt-best', null));
topicOptions($('#qTopic'));

const MODE_INFO = {
  exam: 'Bestanden ab 30 richtigen. Ziel: 40, dann bist du sicher.',
  normal: '', cards: '',
  trick: 'Nach jeder Antwort siehst du, worauf es ankommt.',
  blitz: '20 richtige = Bundesrat.'
};
const MODE_UI = { cards: ['🃏', 'Karteikarten', 'Umdrehen und selbst einschätzen'], exam: ['📋', 'Probeprüfung', '50 Fragen, Auswertung am Schluss'], normal: ['🎯', 'Fragen üben', 'Thema wählen, sofort Feedback'], blitz: ['⚡', 'Blitz', '60 Sekunden'], trick: ['⚠️', 'Fangfragen', `${TRICK_IDS.length} Fragen, bei denen man leicht danebenliegt`], missed: ['↺', 'Meine Fehler', `Raus nach ${FIX_N}× richtig in Folge`] };
function renderModes() {
  const m = $('#qMode').value;
  $('#qModes').innerHTML = [...$('#qMode').options].map(o => { const u = MODE_UI[o.value]; return `<button class="mode" data-m="${o.value}" aria-pressed="${o.value === m}"><i>${u[0]}</i><b>${u[1]}${o.value === 'missed' ? ` (${missed.size})` : ''}</b><span>${u[2]}</span></button>`; }).join('');
}
function setMode(m) { $('#qMode').value = m; syncMode(); }
function syncMode() { const m = $('#qMode').value; $('#qNormalOpts').hidden = m !== 'normal' && m !== 'cards'; $('#qN').hidden = $('#qNl').hidden = m !== 'normal'; $('#qModeInfo').textContent = MODE_INFO[m]; renderModes(); }
$('#qModes').onclick = e => { const b = e.target.closest('.mode'); if (b) setMode(b.dataset.m); };
$('#qMode').onchange = syncMode; syncMode();

let QZ = null;
// official split (Handbuch Einbürgerungen, Kanton Zürich): 35 Bund, 10 Kanton, 5 Gemeinde
const EXAM_SPLIT = { b: 35, k: 10, g: 5 };
function examDeck() {
  // per level the official count; inside a level the topics in proportion to the pool
  let deck = [];
  for (const [lv, total] of Object.entries(EXAM_SPLIT)) {
    const groups = {}; ALL.filter(i => Q[i][0][1] === lv).forEach(i => (groups[Q[i][0]] ||= []).push(i));
    const size = Object.values(groups).reduce((s, g) => s + g.length, 0);
    const quota = Object.keys(groups).map(k => ({ k, exact: groups[k].length / size * total }));
    quota.forEach(o => o.n = Math.floor(o.exact));
    let rest = total - quota.reduce((s, o) => s + o.n, 0);
    quota.sort((a, b) => (b.exact - b.n) - (a.exact - a.n)).forEach(o => { if (rest > 0) { o.n++; rest--; } });
    quota.forEach(o => deck.push(...shuffle(groups[o.k]).slice(0, o.n)));
  }
  return shuffle(deck);
}
function startQuiz(mode, ids) {
  if (QZ && QZ.tick) clearInterval(QZ.tick);
  let deck;
  if (ids) deck = shuffle(ids);
  else if (mode === 'exam') deck = examDeck();
  else if (mode === 'blitz') deck = shuffle(ALL);
  else { deck = shuffle(byTopic($('#qTopic').value)); const n = +$('#qN').value; if (n) deck = deck.slice(0, n); }
  QZ = { mode, deck, pos: 0, right: 0, streak: 0, best: 0, wrong: [], answered: 0, end: mode === 'blitz' ? Date.now() + 60000 : 0 };
  $('#qSetup').hidden = true; $('#qRes').hidden = true; $('#qRun').hidden = false;
  if (QZ.end) QZ.tick = setInterval(() => { const s = Math.max(0, Math.ceil((QZ.end - Date.now()) / 1000)); $('#qTimer').textContent = '⏱ ' + s; if (!s) finish(); }, 250);
  else $('#qTimer').textContent = '';
  renderQ();
}
function renderQ() {
  if (QZ.pos >= QZ.deck.length) { if (QZ.mode === 'blitz') { QZ.deck.push(...shuffle(ALL)); } else return finish(); }
  const id = QZ.deck[QZ.pos], q = Q[id];
  QZ.order = shuffle([0, 1, 2, 3]);
  const total = QZ.mode === 'blitz' ? '' : ' / ' + QZ.deck.length;
  $('#qPos').textContent = (QZ.mode === 'blitz' ? `✓ ${QZ.right}` : `Frage ${QZ.pos + 1}${total}`);
  $('#qBar').style.width = QZ.mode === 'blitz' ? '0' : (QZ.pos / QZ.deck.length * 100) + '%';
  $('#qStreak').textContent = QZ.streak >= 5 ? `🔥 ${QZ.streak} Hopp Schwiiz!` : QZ.streak >= 2 ? `🔥 ${QZ.streak}` : '';
  const e = EN(id);
  $('#qQ').innerHTML = picHtml(q) + esc(q[1]) + enSpan(e && e[0]);
  const img = isImg(q[2][0]);
  $('#qOpts').className = 'opts' + (img ? ' img' : '');
  $('#qOpts').innerHTML = QZ.order.map((o, j) => `<button class="opt" data-o="${o}"><span class="k">${'ABCD'[j]}</span><span>${optHtml(q[2][o])}${!img && e && e[1] ? enSpan(e[1][o]) : ''}</span></button>`).join('');
  $('#qFb').innerHTML = ''; nextBar(null);
}
$('#qOpts').onclick = e => {
  const b = e.target.closest('.opt'); if (!b || b.disabled) return;
  const id = QZ.deck[QZ.pos], q = Q[id], ok = +b.dataset.o === q[3];
  QZ.answered++;
  const wasMissed = missed.has(id);
  if (ok) { QZ.right++; QZ.streak++; QZ.best = Math.max(QZ.best, QZ.streak); gotRight(id); }
  else { QZ.streak = 0; QZ.wrong.push(id); gotWrong(id); }
  if (ok) right.add(id); else right.delete(id);
  saveRight();
  if (QZ.mode === 'exam') { QZ.pos++; return renderQ(); }
  document.querySelectorAll('#qOpts .opt').forEach(x => { x.disabled = true; if (+x.dataset.o === q[3]) x.classList.add('ok'); });
  if (!ok) b.classList.add('bad');
  if (QZ.mode === 'blitz') { setTimeout(() => { if (QZ && QZ.end) { QZ.pos++; renderQ(); } }, ok ? 350 : 1200); return; }
  const left = fixLeft(id);
  $('#qFb').innerHTML = (ok && wasMissed ? `<p class="fixnote">${left ? `Noch ${left}× richtig, dann ist die Frage aus «Meine Fehler» raus.` : 'Aus «Meine Fehler» raus.'}</p>` : '')
    + (TRICK[id] ? trickHtml(id) : `<div class="tea">🍵 ${pick(TEA[q[0][0]])}</div>`);
  nextBar(ok);
  const good = document.querySelector('#qOpts .opt.ok'); if (good) good.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
};
function nextBar(ok) {
  const bar = $('#qBarNext'); document.body.classList.toggle('has-next', ok !== null);
  bar.hidden = ok === null; if (ok === null) return;
  bar.className = 'nextbar ' + (ok ? 'ok' : 'bad');
  $('#qMsg').innerHTML = ok ? `✓ ${pick(OK)}` : `✗ Leider falsch. Richtig ist grün markiert.`;
  $('#qNext').focus({ preventScroll: true });
}
$('#qNext').onclick = () => { QZ.pos++; renderQ(); window.scrollTo(0, 0); };
$('#qQuit').onclick = () => { if (QZ && QZ.answered && QZ.mode !== 'blitz' && !confirm('Wirklich beenden?')) return; finish(true); };
$('#qStart').onclick = () => startQuiz($('#qMode').value);

function finish(quit) {
  if (!QZ) return;
  clearInterval(QZ.tick); const z = QZ; QZ = null;
  $('#qRun').hidden = true; nextBar(null);
  if (quit && !z.answered) { $('#qSetup').hidden = false; return; }
  let p, head, sub = '', byTopicHtml = '';
  if (z.mode === 'blitz') {
    p = Math.min(100, Math.round(z.right / 20 * 100));
    head = `<div class="big">${z.right}</div><div>richtige in 60 Sekunden</div>`;
  } else {
    const n = z.mode === 'exam' && !quit ? z.deck.length : z.answered;
    p = Math.round(z.right / n * 100);
    head = quit ? `<div class="rank">Abgebrochen</div><p style="margin:6px 0 0">${z.right} von ${n} richtig</p>`
      : `<div class="big">${p}%</div><div>${z.right} von ${n} richtig · längste Serie 🔥 ${z.best}</div>`;
    if (z.mode === 'exam' && !quit) {
      sub = z.right >= 40 ? `<div class="fb ok">✅ Sicher bestanden. Du bist bereit.</div>`
        : z.right >= 30 ? `<div class="fb mid">🟡 Bestanden, aber knapp. Offiziell reichen 30, für den Ernstfall ist 40 ein gutes Polster.</div>`
        : `<div class="fb bad">❌ Nicht bestanden. Weiterüben, den echten Test darfst du wiederholen.</div>`;
      const wrong = new Set(z.wrong);
      const per = Object.keys(TOPICS).map(k => { const ids = z.deck.filter(i => Q[i][0][0] === k); return { k, n: ids.length, r: ids.filter(i => !wrong.has(i)).length }; }).filter(o => o.n);
      const weak = per.filter(o => o.r < o.n).sort((a, b) => a.r / a.n - b.r / b.n)[0];
      byTopicHtml = `<h3 class="sec-h">Nach Thema</h3><div class="rows">${per.map(o => `<div class="sr"><span>${TOPICS[o.k].ic} ${TOPICS[o.k].de}</span><b>${o.r} von ${o.n}</b></div>`).join('')}</div>`
        + (weak ? `<button class="btn alt" id="qWeak" data-t="${weak.k}" style="width:100%;margin:10px 0 14px">${TOPICS[weak.k].de} wiederholen</button>` : '<div style="height:14px"></div>');
    }
  }
  const ranked = !quit && (z.mode === 'blitz' || z.answered >= 10);
  const r = rankOf(p); const best = store.get('gkt-best', 0); if (ranked && p > best) store.set('gkt-best', p);
  renderLadder(ranked ? Math.max(p, best) : best || null);
  const wrongList = z.wrong.length ? `<div class="card"><b>Falsch beantwortet</b>${z.wrong.map(i => `<div class="sl-item"><div class="q">${esc(Q[i][1])}${enSpan(EN(i) && EN(i)[0])}</div><div class="a">→ ${esc(answerText(Q[i]))}${enSpan(answerEn(i))}</div>${trickHtml(i)}</div>`).join('')}</div>` : '';
  $('#qRes').innerHTML = `<div class="card" style="text-align:center">${head}${sub}${ranked ? `<p style="margin:14px 0 4px">Dein Rang:</p><div class="rank">${r[1]}</div>` : quit ? '' : `<p class="muted" style="margin:12px 0 0">Rang ab 10 Fragen.</p>`}</div>
    <div class="row" style="margin-bottom:14px">${z.wrong.length ? `<button class="btn" id="qRetry">↺ Fehler wiederholen (${z.wrong.length})</button>` : ''}<button class="btn alt" id="qBack">Neues Quiz</button></div>${byTopicHtml}${wrongList}`;
  $('#qRes').hidden = false; window.scrollTo(0, 0);
  if (z.wrong.length) $('#qRetry').onclick = () => startQuiz('normal', z.wrong);
  if ($('#qWeak')) $('#qWeak').onclick = e => { $('#qRes').hidden = true; $('#qSetup').hidden = false; topicOpen(e.currentTarget.dataset.t); };
  $('#qBack').onclick = () => { $('#qRes').hidden = true; $('#qSetup').hidden = false; addMissedOption(); };
}
function addMissedOption() {
  const sel = $('#qMode'); const ex = sel.querySelector('[value=missed]');
  if (missed.size && !ex) sel.insertAdjacentHTML('beforeend', `<option value="missed">↺ Meine Fehler wiederholen</option>`);
  if (ex) ex.textContent = `↺ Meine Fehler wiederholen (${missed.size})`;
  if (!missed.size && ex) { if (sel.value === 'missed') sel.value = 'cards'; ex.remove(); }
  syncMode();
}
MODE_INFO.missed = '';
function examIntro() { $('#qSetup').hidden = true; $('#qRes').hidden = true; $('#qIntro').hidden = false; window.scrollTo(0, 0); }
$('#qIntroGo').onclick = () => { $('#qIntro').hidden = true; startQuiz('exam'); };
$('#qIntroBack').onclick = () => { $('#qIntro').hidden = true; $('#qSetup').hidden = false; };
const origStart = () => { const m = $('#qMode').value;
  if (m === 'cards') { $('#fcTopic').value = $('#qTopic').value; fcBuild(true); show('cards'); }
  else if (m === 'exam') examIntro(); else startQuiz(m); };
$('#qStart').onclick = () => { const m = $('#qMode').value;
  if (m === 'missed') return missed.size ? startQuiz('normal', [...missed]) : null;
  if (m === 'trick') return startQuiz('normal', TRICK_IDS);
  origStart(); };
addMissedOption();

/* ---------- study list ---------- */
topicOptions($('#slTopic'));
const GLOSS = [
  ['Bund', 'der Staat Schweiz als Ganzes (oberste Ebene)', 'the federal state'],
  ['Kanton', 'einer der 26 Gliedstaaten der Schweiz', 'one of the 26 member states'],
  ['Gemeinde', 'unterste politische Ebene, z. B. Stadt Zürich oder Uster', 'municipality'],
  ['Eidgenossenschaft', 'anderer Name für die Schweiz (lateinisch: Confoederatio Helvetica, CH)', 'Swiss Confederation'],
  ['Föderalismus', 'Macht ist auf Bund, Kantone und Gemeinden verteilt', 'federalism'],
  ['Gewaltenteilung', 'Legislative, Exekutive und Judikative sind getrennt', 'separation of powers'],
  ['Nationalrat', 'grosse Kammer des Parlaments, 200 Sitze, vertritt das Volk', 'National Council'],
  ['Ständerat', 'kleine Kammer, 46 Sitze, vertritt die Kantone', 'Council of States'],
  ['Bundesversammlung', 'Nationalrat und Ständerat zusammen (246)', 'Federal Assembly'],
  ['Bundesrat', 'Regierung der Schweiz, 7 Mitglieder', 'Federal Council'],
  ['Kollegialitätsprinzip', 'der Bundesrat entscheidet gemeinsam und tritt geschlossen auf', 'collegiality'],
  ['Kantonsrat', 'Parlament des Kantons Zürich, 180 Sitze', 'cantonal parliament'],
  ['Regierungsrat', 'Regierung des Kantons, 7 Mitglieder, vom Volk gewählt', 'cantonal government'],
  ['Gemeinderat', 'in der Stadt Zürich das Parlament (125); in vielen Gemeinden die Regierung', 'city parliament / municipal council'],
  ['Stadtrat', 'Regierung der Stadt Zürich, 9 Mitglieder', 'city government'],
  ['Gemeindeversammlung', 'Versammlung der Stimmberechtigten in kleinen Gemeinden', 'municipal assembly'],
  ['Initiative', 'Volk verlangt eine Verfassungsänderung, 100 000 Unterschriften', 'popular initiative'],
  ['Referendum', 'Volk stimmt über ein neues Gesetz ab, 50 000 Unterschriften', 'referendum'],
  ['Petition', 'Bittschrift an eine Behörde, darf jede Person einreichen', 'petition'],
  ['Volksmehr', 'Mehrheit der Stimmenden in der ganzen Schweiz', 'popular majority'],
  ['Ständemehr', 'Mehrheit der Kantone', 'majority of cantons'],
  ['Stimmrecht', 'Recht, bei Abstimmungen mitzumachen', 'right to vote on issues'],
  ['Wahlrecht', 'Recht, Personen zu wählen und gewählt zu werden', 'right to elect'],
  ['Milizsystem', 'Bürger übernehmen öffentliche Aufgaben neben dem Beruf', 'citizen militia/volunteer system'],
  ['AHV', 'Alters- und Hinterlassenenversicherung, 1. Säule', 'state pension'],
  ['IV', 'Invalidenversicherung', 'disability insurance'],
  ['ALV', 'Arbeitslosenversicherung', 'unemployment insurance'],
  ['Pensionskasse', 'berufliche Vorsorge (BVG), 2. Säule', 'occupational pension'],
  ['Ergänzungsleistungen', 'Zusatzgeld, wenn AHV oder IV nicht zum Leben reicht', 'supplementary benefits'],
  ['Sozialhilfe', 'Hilfe der Gemeinde in einer Notlage', 'social assistance'],
  ['RAV', 'Regionales Arbeitsvermittlungszentrum', 'job centre'],
  ['Einwohnerkontrolle', 'Amt der Gemeinde für An- und Abmeldung', 'residents\' registration office'],
  ['Zivilstandsamt', 'Amt für Geburt, Heirat und Tod', 'civil registry office'],
  ['Zunft', 'traditionelle Handwerkervereinigung, wichtig am Sechseläuten', 'guild'],
  ['Böögg', 'Schneemann-Figur, die am Sechseläuten verbrannt wird', 'snowman effigy'],
  ['Chilbi', 'Jahrmarkt mit Bahnen und Ständen', 'funfair'],
  ['Röstigraben', 'kulturelle Grenze zwischen Deutsch- und Westschweiz', 'German/French cultural divide'],
  ['Romandie', 'französischsprachige Schweiz, auch Welschland', 'French-speaking Switzerland'],
  ['Bezirk', 'Verwaltungseinheit zwischen Kanton und Gemeinde (Zürich: 12)', 'district']
];
const glItem = ([t, d, e]) => `<div class="gl"><b>${esc(t)}</b>${esc(d)}<span class="en">${esc(e)}</span></div>`;
const glMatch = term => GLOSS.filter(g => !term || (g[0] + ' ' + g[1] + ' ' + g[2]).toLowerCase().includes(term));
let slMode = 'q';   // q = Fragen, g = Begriffe
$('#v-list .seg').onclick = e => {
  const b = e.target.closest('[data-sm]'); if (!b) return; slMode = b.dataset.sm;
  document.querySelectorAll('#v-list .seg button').forEach(x => x.setAttribute('aria-pressed', x === b)); renderList();
};
function renderList() {
  const term = $('#slQ').value.trim().toLowerCase();
  $('#slTopic').hidden = slMode === 'g';
  if (slMode === 'g') {
    const gs = glMatch(term); $('#glHits').innerHTML = '';
    $('#slCount').textContent = gs.length ? `${gs.length} Begriffe` : '';
    $('#sl').innerHTML = gs.length ? gs.map(glItem).join('') : `<div class="empty"><b>Nichts gefunden</b>Versuch ein anderes Wort.</div>`;
    return;
  }
  if (!term && !$('#slTopic').value) {
    $('#glHits').innerHTML = ''; $('#slCount').textContent = '';
    $('#sl').innerHTML = `<div class="empty"><b>Was suchst du?</b>Gib ein Wort ein oder wähle ein Thema.</div>`; return;
  }
  const ids = byTopic($('#slTopic').value).filter(i => !term || (Q[i][1] + ' ' + answerText(Q[i]) + ' ' + ((EN(i) || [''])[0]) + ' ' + answerEn(i)).toLowerCase().includes(term));
  // find matches in the raw text first, then escape each piece (never mark inside &amp; etc.)
  const re = term ? new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi') : null;
  const hl = s => {
    s = String(s); if (!re) return esc(s);
    let out = '', last = 0;
    for (const m of s.matchAll(re)) { out += esc(s.slice(last, m.index)) + `<mark>${esc(m[0])}</mark>`; last = m.index + m[0].length; }
    return out + esc(s.slice(last));
  };
  const gh = term ? glMatch(term).slice(0, 4) : [];
  $('#glHits').innerHTML = gh.length ? `<p class="muted" style="margin:12px 0 6px">Begriffe</p>` + gh.map(glItem).join('') : '';
  $('#slCount').textContent = ids.length ? `${ids.length} Fragen` : '';
  if (!ids.length && gh.length) { $('#sl').innerHTML = ''; return; }
  if (!ids.length) { $('#sl').innerHTML = `<div class="empty"><b>Nichts gefunden</b>Versuch ein anderes Wort oder «Alle Themen».</div>`; return; }
  $('#sl').innerHTML = ids.slice(0, 400).map(i => { const q = Q[i]; return `<div class="sl-item"><span class="tag">${TOPICS[q[0][0]].ic} ${TOPICS[q[0][0]].de}, ${LEVELS[q[0][1]][0]}${known.has(i) ? ' ✓' : ''}</span><div class="q">${hl(q[1])}${EN(i) ? `<span class="en">${hl(EN(i)[0])}</span>` : ''}</div><div class="a">→ ${hl(answerText(q))}${answerEn(i) ? `<span class="en">${hl(answerEn(i))}</span>` : ''}</div></div>`; }).join('');
}
$('#slQ').oninput = renderList; $('#slTopic').onchange = renderList; renderList();

/* ---------- share ---------- */
const SHARE_URL = 'https://dan-e-l.github.io/candice.ch/';
$('#shareBtn').addEventListener('click', async () => {
  const b = $('#shareSub');
  const text = 'Lernhilfe für den Grundkenntnistest Kanton Zürich: alle 350 offiziellen Fragen, Lektionen, Karteikarten und Probeprüfung. Gratis, ohne Anmeldung, offline nutzbar.\n\n'
    + 'Als App installieren:\n'
    + 'iPhone: Link in Safari öffnen → Teilen → «Zum Home-Bildschirm»\n'
    + 'Android: Link in Chrome öffnen → ⋮ → «Zum Startbildschirm hinzufügen»\n';
  if (navigator.share) {
    try { await navigator.share({ title: 'Grundkenntnistest Zürich', text, url: SHARE_URL }); } catch (_) {}
    return;
  }
  try { await navigator.clipboard.writeText(text + '\n' + SHARE_URL); b.textContent = 'Link kopiert ✓'; }
  catch (_) { b.textContent = SHARE_URL; }
  setTimeout(() => { b.textContent = 'Link an Freunde schicken'; }, 4000);
});

/* ---------- boot ---------- */
if (history.state && history.state.p) history.replaceState(null, '');
show(store.get('gkt-view', 'explore'));
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
