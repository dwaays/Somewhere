# Decision brief 001: the loop, the dark books and W.'s letters

**For:** the Director. **From:** the Lead Developer. **Status:** decided on 4 December 2026, by the Director's delegation (see the log). The options below are kept as the record. Each decision can still be revised.

Each decision lists how it works now, why it exists, the options, a recommendation, and whether it can be changed later without harming players.

## Decision log (4 December 2026)

The Director asked the Lead Developer to provide the best answers and proceed. These are recorded as decided and are implemented in the game. Each can still be revised.

1. **The loop: Option C.** Leaving through the wall door no longer resets the story. After the two "leave" endings the player stops at the threshold and returns to the room. Beginning again happens only if the player asks the Cart Man for it, with a clear warning. The door can be used again. *Implemented.*
2. **The dark books: Option D.** The Yellow Wallpaper and Jekyll and Hyde are paused for new starters (`DARK_BOOKS_ENABLED = false`). Anyone already inside one can finish it. Nothing is deleted. The first gentle book-world (The Secret Garden) is next and needs new writing. *Pause implemented; replacement pending.*
3. **W.'s letters: Option B, then C.** The canon is decided (below) and the letters were revised to match. They stay switched off (`LETTERS_ENABLED = false`) until a candle left at the foot of the wall is linked to W. and the Director has done a voice pass. *Canon decided; shipping pending.*

**W.'s canon (decided):** a person on the other side of the stone wall who writes through a crack. For years she heard someone walking toward the wall from the player's side. The footsteps stopped a little before the wall and never resumed. She does not know who it was and has decided it was someone kind. She is **not** S.'s follower. Her side of the wall has a window and no door. She is waiting without knowing for what. Her last letter comes on Day 28. What the wall is, and what is past it, is never explained. This replaces the earlier draft in which W. followed S.

---

## Summary

| Decision | Recommended | Reversible later? | Decide by |
|---|---|---|---|
| 1. The loop | C: one continuing world, with an optional "begin again" | Yes, with some rewriting | Before the first players reach Day 30 (about 27 December, if they began on 28 November and play daily) |
| 2. The dark books | D: pause both for new players, start gentle books | Yes, easily | Soon. The Yellow Wallpaper opens on Day 6, which early players reach about now |
| 3. W.'s letters | B, then C: revise as canon, link to the world, then ship | Ship-time text can change; canon cannot | Before the first players reach Day 9 (about 6 December). Nothing breaks if the letters simply stay unreleased |

**If you decide nothing:** the loop and both books stay as they are, and the letters stay unreleased. Nothing breaks.

---

## Decision 1: the loop (what happens when you leave)

### How it works now
On Day 30 a path opens at the stone wall. The player can **stay** or **go through the door**.
- **Stay** gives one of two endings (The Keeper if a plant has bloomed, otherwise The Stayer). The world continues, and the door remains available.
- **Go through** needs the compass. Without it the door is only brick, and the player can try again later. With it, the player gets one of two endings (The Kept if they gave their coat to the Cart Man, otherwise The Follower), then a short scene, and wakes in the same room with a note in their own handwriting. The story resets to Day 1.
- **What carries over:** keepsakes, the record of endings found, traces left, and journals. The previous self becomes a journal the Cart Man keeps ("in your own handwriting"). If the coat was given away, the Cart Man wears it. If a stone was taken, Ivy has eleven stones.
- **What resets:** the day count, story progress, items, and the room.

### Its purpose
- It supports the lore: S.'s note and the book in the room both say "the room is yours now", and S. may be what a player becomes.
- It gives replay value (four endings), and ties into the slip codes.
- It makes "arriving with nothing" happen more than once.

### The tension with the vision
The vision says: no fail state, you can't be "sent back to the start", and "the player just lives in the room". The reset is chosen by the player and is framed as a threshold, but it is still a restart.

### Options

**A. Keep as it is.**
- *For:* already built and tested; replayable; rich in lore.
- *Against:* contradicts "never sent back to the start"; players may feel they lost 30 days; repeats the same 30 days.

**B. Leaving opens something new instead of resetting.** Going through the door continues the same world and unlocks a new area or phase (what it is would be for the Director to decide).
- *For:* fits the vision exactly; progress is never lost; gives a reason to keep playing past Day 30.
- *Against:* needs new content that doesn't exist yet; the "arrive with nothing" cycle is lost; the self-journal idea would change.

**C. One continuing world, with an optional, clearly named "begin again".** The reset only happens if the player explicitly asks the Cart Man for a new beginning. Leaving through the wall continues the world (and later can lead to B).
- *For:* nobody is ever sent back by surprise; keeps the self-journal and replay for those who want it; minimal code changes.
- *Against:* still needs something to happen after Day 30; the "leave" endings need new closing scenes.

**D. Remove "leave" entirely.** Only staying exists.
- *For:* simplest; fully consistent with "lives in the room".
- *Against:* removes the wall door, the compass and S.'s path, which are core story; weakens the mystery.

### Recommendation
**C.** It removes the surprise restart while keeping everything players have already enjoyed. It also leaves the door open to B later without redoing work. It matches the vision with the least rewriting.

### Can it change later?
Yes. A save that has already looped keeps working under any option, because the old fields (`cycle`, `endings`, `kept`, the self-journal) are harmless. The one risk is story continuity: lines that say "in another life" (the Cart Man's coat, Ivy's stones) would need new wording. **Cheapest to decide before the first player reaches Day 30**, because afterwards some players will have already looped.

---

## Decision 2: the dark books

### How it works now
- **The ruined library** (opens Day 3) has short excerpts from Frankenstein, The Yellow Wallpaper and Poe's "The Raven", all in the public domain.
- **Two book-worlds**, each a three-visit mini story, one visit a day:
  - *The Yellow Wallpaper* (opens Day 6). The player sits in a barred nursery and either traces or pulls at the paper. Afterward, a yellow pattern or a curled strip of paper appears in the room. It fades after about 10 to 24 days.
  - *Jekyll and Hyde* (opens after the first is finished). The player waits at a blistered door, then chooses to open a cabinet or leave it locked. Afterward, either a journal line leans the wrong way, or something knocks twice at night. This fades too.
- Each leaves a volume on the shelf, and Ivy comments on the yellow one.

### Its purpose
"Living inside a book" was the Director's idea. It makes the world feel larger, gives literary depth, a three-day arc to return for, and a mark that leaks back into the room (memory).

### The tension with the vision
The vision describes a peaceful sanctuary, safe for children, "warm and strange, like a dream you are not scared in". These two are **uneasy**: confinement, a woman behind the wallpaper with the player's hands, a "small and unkind" second self, a figure with no face. The writing is mild, but the tone is the darkest in the game. The Yellow Wallpaper is about a woman's confinement and breakdown, which is heavy for a children-safe game.

### Options

**A. Keep both as they are.**
- *For:* built and tested; strong literary flavor.
- *Against:* the biggest tonal mismatch; some players may find it unsettling; weaker for children.

**B. Keep the books, soften the writing.** Same structure, gentler scenes (strange, not threatening).
- *For:* keeps the feature and the effort.
- *Against:* a softened Yellow Wallpaper loses what the story is about; still the wrong source for this tone.

**C. Replace both with gentle books.** Pre-1928 candidates (check each for rights before use): The Secret Garden (1911), Alice's Adventures in Wonderland (1865), The Wind in the Willows (1908), Anne of Green Gables (1908). I'd avoid Peter Pan, which I believe has special rights in the UK.
- *For:* matches the tone; The Secret Garden pairs with the garden you already have.
- *Against:* needs new writing; the first two scenes already written are discarded.

**D. Pause both for new players, keep the code, and start with a gentle book.** Players already part-way through can finish. Nothing is deleted.
- *For:* keeps everything reversible; matches the tone now; gives time to decide whether either dark book returns later, perhaps as a late optional book.
- *Against:* leaves a gap in the library until a gentle book is written.

**E. Remove book-worlds entirely.**
- *For:* simplest.
- *Against:* drops a feature you wanted, and a source of memory and depth.

### Recommendation
**D**, leading to **C** over time. Pause the two dark books for anyone who hasn't started, let anyone in progress finish, and write one gentle book-world first (The Secret Garden). Nothing is lost, and it brings the tone in line with the vision immediately.

### Can it change later?
Yes, very easily. Saves store only flags (`ywDone`, `jhDone` and so on). Hiding the entrances doesn't touch them. Players who finished a book keep its shelf volume. Players mid-way need a way to finish, so hiding applies only to new starters. Bringing a book back later is just removing the hide.

---

## Decision 3: W.'s letters

### How it works now (built and tested, **switched off by default**)
- Six letters, unlocked on Days 9, 13, 17, 21, 24 and 28, one at a time and in order. Letters wait if the player is away, so none are missed.
- A folded paper appears under the door, and "Read the new letter" appears in the room.
- Each letter ends with two fixed replies to choose from (a warm one and a careful one). Their count shapes the tone of the next letter. There is no typed text.
- A bundle of letters becomes a keepsake shown on the shelf. The journal gets a line. A new "thing I wonder about" appears: "Who writes the letters?"
- Staying at the wall (Keeper or Stayer) adds a closing paragraph: with three or more warm replies, "every night you leave a candle at the foot of the wall... it is enough, and it is not enough"; otherwise "the letters stopped, politely".
- Test coverage: the full six-letter flow passes the automated tests.

### What is established and what is invented
- **Established by the Director:** W. is a person on the other side of the stone wall, passing letters through a crack, the romance and the tragedy, and the player should feel a longing to connect.
- **Drafted earlier (superseded by the decided canon in the log above):** the signature "W."; her side of the wall having a window and no door; that she came looking for someone who walked past the wall (which implies S.); that the wall closed behind her; the Day 28 final letter ("I was only ever a window"). These shape canon and need your approval.

### Its purpose
It is the emotional core: longing, and a reason to return across Days 9 to 28, where the game is thin. It answers the request from a tester for "romance or even tragedy after the mystery".

### Limitations and concerns
- The canon above is unapproved, and tying W. to S. could conflict with your intent.
- The player's agency is small: two replies per letter. Longing needs more than reading.
- The letter asks for a candle at the foot of the wall, but the existing candle trace isn't linked to W.
- It ends on a fixed Day 28, two days before the wall opens, and its story interacts with the loop decision.
- The writing is mine, not yet in the Director's voice, and so is more likely to read as machine-written.
- Tone check: gentle romance and bittersweet loss, safe for children.

### Options

**A. Ship as drafted.**
- *For:* ready now; fills the thin middle of the game; matches the request.
- *Against:* locks unapproved canon into players' saves; written outside your voice.

**B. Revise first.** You approve or rewrite W.'s canon and the letter text, then ship.
- *For:* canon and voice are right; avoids rewriting after players have read it.
- *Against:* takes a few days.

**C. Hold until the world changes, then tie W. into it.** Link the candle to the existing wall traces, let the player pass a keepsake through the crack, and have the room react.
- *For:* deeper longing, stronger agency, fits the vision ("the world reacts").
- *Against:* delays W. longer; the thin middle stays thin.

**D. Ship a short teaser (the first three letters) and hold the rest.**
- *For:* gets W. in front of players sooner, with less canon locked in.
- *Against:* players are left on a cliffhanger; the first letters already set canon.

**E. Drop the letters.**
- *For:* no canon risk.
- *Against:* loses your stated emotional core.

### Recommendation
**B, then C.** Approve or rewrite W.'s canon and the letters in your own voice, add the candle and keepsake link, and only then ship. Do not ship as drafted. Because the letters are not live, waiting costs nothing and nothing breaks.

### Can it change later?
Mostly, with one hard limit.
- **Safe to change after shipping:** the wording of a letter (saves store only how many have been answered and a tone count), adding more letters, changing the replies, and the closing paragraphs.
- **Not safe:** changing W.'s canon after players have read it. Players will remember what they were told, and a change would contradict their own story. **Lock canon before shipping.**
- Removing the letters after shipping would strand the keepsake and the "Who writes the letters?" question, so it is possible but untidy.

---

## What I need from the Director

1. **Loop:** A, B, C or D?
2. **Dark books:** A, B, C, D or E?
3. **W. letters:** A, B, C, D or E? And, if B, please confirm or correct the drafted canon above.

Once these are answered I will list the work for each choice, and nothing will be implemented until you approve it.
