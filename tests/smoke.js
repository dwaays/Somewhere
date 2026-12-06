// Smoke test for Somewhere.  Run:  node tests/smoke.js      (Node 18 or newer)
// It loads index.html, fakes the browser, renders every scene in many save states,
// clicks every button, then plays at random for a long time. It fails on any crash,
// broken text ("undefined", "NaN") or dead end (a screen with no buttons).
const fs = require("fs"), path = require("path");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const m = html.match(/<script>([\s\S]*)<\/script>/);
if (!m) { console.error("No <script> block found in index.html"); process.exit(1); }

const mkEl = () => ({ style: { setProperty() {} }, textContent: "", innerHTML: "", children: [], className: "", offsetWidth: 0, disabled: false, appendChild(c) { this.children.push(c); }, setAttribute() {} });
const els = {};
global.document = { body: { style: {} }, documentElement: mkEl(), getElementById: (k) => (els[k] = mkEl()), createElement: mkEl };
const store = {};
global.localStorage = { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: (k) => { delete store[k]; } };
global.window = global; global.addEventListener = () => {}; let scrolls = 0; global.scrollTo = () => { scrolls++; }; global.navigator = {}; global.setInterval = () => {}; global.location = { reload() {}, search: "" };
let lastAlert = ""; global.alert = (m) => { lastAlert = String(m); }; global.confirm = () => true; let promptValue = null; global.prompt = () => promptValue;
eval(m[1] + ";globalThis.G={scenes,get state(){return state},set state(v){state=v},freshState,show,startNewDay,makeLegacy,openMenu,closeMenu,rareAt,beginGame,importSave,setLetters:function(v){LETTERS_ENABLED=v;},setDarkBooks:function(v){DARK_BOOKS_ENABLED=v;}};");
const G = globalThis.G;

const problems = {};
const flag = (k) => { problems[k] = (problems[k] || 0) + 1; };
const checkScreen = (where) => {
  const txt = els.text.textContent;
  if (!txt.trim()) flag("EMPTY TEXT in " + where);
  if (/undefined|NaN|\[object/.test(txt)) flag("BAD TEXT in " + where + ": " + txt.slice(0, 60));
  if (!els.choices.children.length) flag("DEAD END in " + where);
};

// 1. Every scene, in several states, with every button clicked once
const FLAGS = ["metIvy", "birdFed", "hasKey", "openedDrawer", "hasCompass", "compassWall", "coatGiven", "hasMusicBox", "hasBread", "stoleStone", "hasStoneHidden", "foundFeather", "hasCoin", "hasSeeds", "gardenPlanted", "ywS1", "ywS2", "ywDone", "jhS1", "jhS2", "jhDone", "jhOpen", "ywTear", "endingSeen", "hasBook", "note2", "hasFlowers", "knowsS", "heardName", "sawNote", "hasInherited", "hasHallKey", "hasMap", "hasLetter", "letterReady"];
let renders = 0, clicks = 0;
for (const id of Object.keys(G.scenes)) {
  for (const mode of [0, 1, 2]) {
    const make = () => {
      const s = G.freshState();
      s.day = mode === 0 ? 1 : 60; s.sceneId = id; s.tracePlace = "well";
      s.myTraces = [{ place: "well", obj: "candle", day: 3 }];
      s.inherited = [{ d: 5, e: 1, f: [true, false, true], t: [{ p: "well", o: "candle", d: 2 }] }];
      if (mode > 0) FLAGS.forEach((k) => (s.flags[k] = true));
      if (mode === 2) { s.flags.isSick = true; s.flags.endingId = 2; s.dailyEvent = "gift"; s.weather = "rain"; s.cycle = 2; }
      return s;
    };
    try {
      G.state = make(); G.show(); renders++; checkScreen(id + " (state " + mode + ")");
      const n = els.choices.children.length;
      for (let i = 0; i < n; i++) {
        G.state = make(); G.show();
        const b = els.choices.children[i];
        if (b && b.onclick) { b.onclick(); clicks++; G.show(); }
      }
    } catch (e) { flag("CRASH in " + id + " (state " + mode + "): " + e.message); }
  }
}

// 2. Random play for a long time, with days passing
const RUNS = 60, STEPS = 2500;
for (let r = 0; r < RUNS; r++) {
  G.state = G.freshState();
  for (let i = 0; i < STEPS; i++) {
    try {
      if (i % 45 === 44) G.startNewDay(1 + (Math.random() < 0.1 ? 2 : 0));
      G.show();
      const st = G.state;
      checkScreen(st.sceneId);
      if (st.actionsLeft < 0) flag("NEGATIVE ACTIONS");
      if (!G.scenes[st.sceneId]) flag("MISSING SCENE " + st.sceneId);
      const b = els.choices.children.filter((c) => !c.disabled);
      if (!b.length) continue;
      if (Math.random() < 0.03) promptValue = Math.random() < 0.5 ? G.makeLegacy() : "junk";
      b[Math.floor(Math.random() * b.length)].onclick();
    } catch (e) { flag("CRASH during random play: " + e.message + " @ " + G.state.sceneId); break; }
  }
}

// 3. A brand-new player: intro -> room -> sleep -> next morning -> room
const press = (txt) => {
  const b = els.choices.children.find((c) => c.innerHTML.toLowerCase().indexOf(txt.toLowerCase()) > -1 && !c.disabled);
  if (!b) throw new Error('no button "' + txt + '" among: ' + els.choices.children.map((c) => c.innerHTML.replace(/<[^>]+>/g, "")).join(" | "));
  b.onclick();
};
try {
  G.state = G.freshState(); G.show();
  if (G.state.sceneId !== "intro") flag("NEW PLAYER does not start on the intro");
  press("Look around"); if (G.state.sceneId !== "room") flag("INTRO does not lead to the room");
  press("Sleep");
  if (G.state.sceneId !== "sleep_confirm") flag("SLEEP with actions left does not ask first");
  press("Sleep until tomorrow");
  if (!G.state.dayOver) flag("SLEEP did not end the day");
  G.startNewDay(1); G.show();
  if (G.state.sceneId !== "morning") flag("NEXT DAY does not start with the morning scene");
  press("Eat it"); press("Get up");
  if (G.state.sceneId !== "room") flag("MORNING does not lead back to the room");
} catch (e) { flag("NEW PLAYER FLOW CRASH: " + e.message); }

G.setLetters(true);
try {
  const sl = G.freshState(); sl.flags.introSeen = true; sl.day = 9; sl.sceneId = "room"; G.state = sl; G.show();
  press("Read the new letter"); if (G.state.sceneId !== "letter") flag("LETTER not reachable on day 9");
  press("Hello"); if ((G.state.flags.letterN || 0) !== 1) flag("LETTER reply did not count");
  G.state.day = 13; G.show(); press("Read the new letter"); press("tree");
  G.state.day = 17; G.show(); press("Read the new letter"); press("waiting");
  G.state.day = 21; G.show(); press("Read the new letter"); press("candle");
  G.state.day = 24; G.show(); press("Read the new letter"); press("forget");
  G.state.day = 28; G.show(); press("Read the new letter"); press("Thank you");
  if (G.state.flags.letterN !== 6) flag("LETTERS: expected 6 answered, got " + G.state.flags.letterN);
  G.state.sceneId = "room"; G.show();
  if (els.choices.children.some((c) => c.innerHTML.indexOf("new letter") > -1)) flag("LETTER offered again after the last one");
} catch (e) { flag("LETTER FLOW CRASH: " + e.message); }
G.setLetters(false);
try {
  const so = G.freshState(); so.flags.introSeen = true; so.day = 9; so.sceneId = "room"; G.state = so; G.show();
  if (els.choices.children.some((c) => c.innerHTML.indexOf("new letter") > -1)) flag("LETTERS are visible although they are switched off");
} catch (e) { flag("LETTER OFF CHECK CRASH: " + e.message); }

try { G.openMenu(); G.closeMenu(); } catch (e) { flag("MENU CRASH: " + e.message); }

try {
  let rare = 0;
  for (let wd = 0; wd < 365; wd++) { const a = G.rareAt(wd), b = G.rareAt(wd); if (!!a !== !!b) flag("RARE DAY not repeatable"); if (a) rare++; }
  if (rare < 12 || rare > 60) flag("RARE DAYS per year out of range: " + rare);
} catch (e) { flag("RARE CRASH: " + e.message); }

// 4. Damaged, old and imported saves must never stop the game or lose data
const clearStore = () => { for (const k of Object.keys(store)) delete store[k]; };
const tryStart = (label, saveText, check) => {
  try {
    clearStore(); if (saveText !== undefined) store.somewhere_save = saveText;
    G.state = G.freshState(); G.beginGame(); G.show();
    if (check) check();
  } catch (e) { flag("SAVE TEST '" + label + "' crashed: " + e.message); }
};
tryStart("corrupted text", "{not json", () => { if (!store.somewhere_save_unreadable) flag("a corrupted save was not kept aside"); });
tryStart("empty string", "");
tryStart("flags is null", JSON.stringify({ day: 5, sceneId: "room", flags: null }));
tryStart("unknown scene id", JSON.stringify({ day: 5, sceneId: "zzz", flags: {} }), () => { if (!G.scenes[G.state.sceneId]) flag("unknown scene id was not repaired"); });
tryStart("journal is a string", JSON.stringify({ day: 5, sceneId: "journal", flags: {}, history: "oops" }));
tryStart("trace menu without a place", JSON.stringify({ day: 3, sceneId: "trace_menu", flags: {} }));
tryStart("old format save", JSON.stringify({ day: 4, actionsLeft: 2, lastPlayedAt: Date.now(), sceneId: "room", flags: { metIvy: true }, history: ["Day 1: I met Ivy."] }), () => { if (!G.state.flags.metIvy || G.state.day !== 4 || G.state.history.length !== 1) flag("an old save lost data"); });
tryStart("40 days away", JSON.stringify({ day: 5, actionsLeft: 0, lastPlayedAt: Date.now() - 40 * 86400000, sceneId: "room", flags: { metIvy: true }, history: [] }), () => { if (G.state.day !== 45) flag("40 days away gave day " + G.state.day); });

const codeFor = (o) => Buffer.from(unescape(encodeURIComponent(JSON.stringify(o)))).toString("base64");
try {
  clearStore(); const good = JSON.stringify(G.freshState()); store.somewhere_save = good;
  promptValue = "not a save code"; G.importSave();
  if (store.somewhere_save !== good) flag("a bad import code changed the current save");
  promptValue = codeFor({ hello: 1 }); G.importSave();
  if (store.somewhere_save !== good) flag("a code without a story changed the current save");
  const s2 = G.freshState(); s2.day = 12; s2.history = ["Day 3: I fed the little brown bird."]; s2.kept = ["feather"]; s2.sceneId = "zzz";
  s2.inherited = [{ d: 5, e: 1, f: [true], t: [{ p: "well", o: "candle", d: 2 }] }];
  promptValue = codeFor(s2); G.importSave();
  const got = JSON.parse(store.somewhere_save);
  if (got.day !== 12 || got.history.length !== 1 || got.kept[0] !== "feather" || got.inherited.length !== 1) flag("a valid import lost data");
  if (!G.scenes[got.sceneId]) flag("an import with an unknown scene id was not repaired");
  if (store.somewhere_save_backup !== good) flag("the previous save was not backed up before importing");
} catch (e) { flag("IMPORT TEST CRASH: " + e.message); }
promptValue = null; clearStore();

// 5. Documentation must keep up with the code: every flag used in index.html is explained in FLAGS.md
try {
  const flagsMd = fs.readFileSync(path.join(__dirname, "..", "FLAGS.md"), "utf8");
  const code = m[1], used = new Set();
  for (const mm of code.matchAll(/(?:setFlag|clearFlag|requiresFlag|hideIfFlag|hideIfToday|dayAfter): "(\w+)"/g)) used.add(mm[1]);
  for (const mm of code.matchAll(/(?:requiresAllFlags|requiresAny): \[([^\]]*)\]/g)) for (const x of mm[1].matchAll(/"(\w+)"/g)) used.add(x[1]);
  for (const mm of code.matchAll(/\b(?:f|state\.flags)\.(\w+)/g)) used.add(mm[1]);
  const notFlags = new Set(["forEach", "map", "filter", "some", "every", "slice", "join", "push", "length", "indexOf", "includes", "find"]);
  const missing = [...used].filter((x) => !notFlags.has(x) && flagsMd.indexOf(x) < 0);
  if (missing.length) flag("FLAGS.md is missing: " + missing.join(", "));
} catch (e) { flag("FLAGS CHECK CRASH: " + e.message); }

// 6. The quiet opening, the hint that appears when it matters, and phone behavior
try {
  const startHtml = (html.match(/<div id="start-screen">([\s\S]*?)<\/div>/) || [0, ""])[1];
  if (startHtml.indexOf("Three actions") > -1) flag("the start screen still says Three actions a day");
  if (startHtml.indexOf("How to play") > -1) flag("the start screen still shows How to play");
  const menuHtml = (html.match(/<div id="menu"[\s\S]*?<\/div>/) || [""])[0];
  if (menuHtml.indexOf("Tap an option") < 0) flag("the How to play text is missing from the Menu");
  G.scenes.well.choices.filter((c) => ["Shout your name into it", "Drop a coin in"].indexOf(c.label) > -1).forEach((c) => { if (!c.free) flag("'" + c.label + "' costs an action but is only flavor"); });

  const sh = G.freshState(); sh.flags.introSeen = true; sh.sceneId = "yard"; G.state = sh; G.show();
  if (els.actions.textContent.indexOf("costs one action") < 0) flag("the 'do costs one action' hint is missing before the first action");
  press("Pick up the feather"); G.show();
  if (!G.state.flags.taughtDo) flag("spending an action did not mark the hint as taught");
  if (els.actions.textContent.indexOf("costs one action") > -1) flag("the hint still shows after the first action");

  G.state.sceneId = "room"; G.show();
  const before = scrolls; press("Go out to the yard");
  if (scrolls <= before) flag("a new scene did not scroll to the top");
  G.state.sceneId = "room"; G.show();
  const before2 = scrolls; press("Look around");
  if (scrolls !== before2) flag("opening a fold scrolled the page");
} catch (e) { flag("OPENING/HINT TEST CRASH: " + e.message); }

// 7. The three story decisions: the loop never restarts by surprise, the dark books are paused, the letters stay off
try {
  const sl2 = G.freshState(); sl2.flags.introSeen = true; sl2.day = 31; sl2.flags.compassWall = true; sl2.sceneId = "ending_leave"; G.state = sl2; G.show();
  press("Keep walking");
  if (G.state.sceneId !== "ending_threshold") flag("leaving does not lead to the threshold scene");
  if ((G.state.cycle || 1) !== 1 || G.state.day !== 31) flag("leaving through the wall reset the story");
  press("Go back to the room"); if (G.state.sceneId !== "room") flag("the threshold scene does not lead back to the room");
  const showing = (txt) => els.choices.children.some((c) => c.innerHTML.toLowerCase().indexOf(txt) > -1);
  G.state.sceneId = "yard_cart"; G.show(); if (!showing("begin again")) press("Talk"); press("begin again");
  if (G.state.sceneId !== "begin_again") flag("the Cart Man's begin-again choice is missing");
  press("Not yet"); if (G.state.sceneId !== "yard_cart") flag("'Not yet' does not return to the cart");
  if (!showing("begin again")) press("Talk"); press("begin again"); press("Begin again"); press("Get up");
  if (G.state.cycle !== 2 || G.state.day !== 1) flag("beginning again did not start a new round");
  if (!G.state.endings.length) flag("beginning again lost the endings");
} catch (e) { flag("LOOP TEST CRASH: " + e.message); }
try {
  const sb = G.freshState(); sb.flags.introSeen = true; sb.day = 7; sb.sceneId = "library"; G.state = sb; G.show();
  if (els.choices.children.some((c) => c.innerHTML.indexOf("The Yellow Wallpaper") > -1 && c.innerHTML.indexOf("Step into") > -1)) flag("a new player can start The Yellow Wallpaper although the books are paused");
  const sp = G.freshState(); sp.flags.introSeen = true; sp.day = 7; sp.flags.ywS1 = true; sp.flags.ywDay = 6; sp.sceneId = "library"; G.state = sp; G.show();
  if (!els.choices.children.some((c) => c.innerHTML.indexOf("yellow nursery") > -1)) flag("a player already inside the yellow book cannot finish it");
  G.setDarkBooks(true);
  const sd = G.freshState(); sd.flags.introSeen = true; sd.day = 7; sd.sceneId = "library"; G.state = sd; G.show();
  if (!els.choices.children.some((c) => c.innerHTML.indexOf("Step into") > -1)) flag("the dark books cannot be switched back on");
  G.setDarkBooks(false);
} catch (e) { flag("DARK BOOKS TEST CRASH: " + e.message); }

console.log("Rendered " + renders + " screens, clicked " + clicks + " buttons, played " + RUNS + " random games.");
const keys = Object.keys(problems);
if (keys.length) { console.log("PROBLEMS:"); keys.forEach((k) => console.log("  " + k + "  x" + problems[k])); process.exit(1); }
console.log("All good: no crashes, broken text or dead ends.");
