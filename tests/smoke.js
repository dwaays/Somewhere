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
global.window = global; global.addEventListener = () => {}; global.scrollTo = () => {}; global.navigator = {}; global.setInterval = () => {}; global.location = { reload() {}, search: "" };
global.alert = () => {}; global.confirm = () => true; let promptValue = null; global.prompt = () => promptValue;
eval(m[1] + ";globalThis.G={scenes,get state(){return state},set state(v){state=v},freshState,show,startNewDay,makeLegacy,openMenu,closeMenu,rareAt};");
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

try { G.openMenu(); G.closeMenu(); } catch (e) { flag("MENU CRASH: " + e.message); }

try {
  let rare = 0;
  for (let wd = 0; wd < 365; wd++) { const a = G.rareAt(wd), b = G.rareAt(wd); if (!!a !== !!b) flag("RARE DAY not repeatable"); if (a) rare++; }
  if (rare < 12 || rare > 60) flag("RARE DAYS per year out of range: " + rare);
} catch (e) { flag("RARE CRASH: " + e.message); }

console.log("Rendered " + renders + " screens, clicked " + clicks + " buttons, played " + RUNS + " random games.");
const keys = Object.keys(problems);
if (keys.length) { console.log("PROBLEMS:"); keys.forEach((k) => console.log("  " + k + "  x" + problems[k])); process.exit(1); }
console.log("All good: no crashes, broken text or dead ends.");
