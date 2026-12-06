# Somewhere: vision and direction

> The world is small, it remembers, and it never punishes you for living your life.

**Status:** authoritative. This document replaces the earlier drafts (the first `VISION.md`, DeepSeek's "Vision v0.1" and the "Master Vision" brief). It changes only with the Director's approval. Open questions are not decided here; they live in `DECISIONS.md`.

Every scene, rule and line of writing is checked against the sentence above. If something breaks it, it is cut, even if it is cool.

## 1. What Somewhere is

A small, calm place that slowly becomes yours, keeps going without you, and quietly remembers everyone who has ever stayed.

*A quiet text game about arriving somewhere with nothing, building a life you can leave, and coming back to find the world kept going without you.*

It is a sanctuary. The real world is loud and sad. Somewhere is a peaceful, lucid dream: strange, but never frightening.

**The ambition:** simple to enter, extraordinarily deep to live in, emotionally memorable, and able to evolve for years without losing its soul. Somewhere is not about getting somewhere. It is about having somewhere to be.

## 2. The feeling

**Held.** Twenty minutes in, the player should feel the game noticed them and is quietly keeping their place. Not excited, *settled*. Excitement comes later, in small strange bursts, and lands harder because the ground is calm.

## 3. The five pillars

- **Presence.** Ordinary moments have value. Looking out of a window, or doing nothing, can be an experience. *Today:* free looking and moving, time of day, season, weather, a daily whisper.
- **Discovery.** There is always something to find. Some things are immediate, some need patience or repeat visits, and not everything is explained. *Today:* locked lines that open over days, the hall and attic, keepsakes, rare days.
- **Memory.** The world remembers and changes because of what the player did. *Today:* the journal, callbacks from Ivy and the Cart Man, keepsakes shown in the room, the ledger, the loop.
- **Freedom.** No single correct way to play. Some will explore, some will collect, some will just sit on the porch. *Today:* this is the weakest pillar. There are few verbs beyond looking and talking.
- **Wonder.** Mystery is protected. Not every mystery needs an answer. *Today:* S., the wall, the well, the bird that knows your name.

## 4. The story anchors

These are the emotional core. Do not change their roles without the Director's approval.

**The room.** A room that isn't yours: one window, a bed frame with no mattress, a pin where a picture used to be, a square of unfaded paint. Someone lived here before. People "leave things behind here. That's the whole point of the place."

**S.** *Established in the game:* the previous resident. Left a note under the mattress ("The room is yours now. Feed the bird. Don't trust the man with the cart."), a second note about the tree, and a photograph of the tree when it was straight. Ivy says S. was her brother, that he did not get lost, and that he walked past the wall because he was looking for something. He left the compass in the cellar for whoever came next. *Never:* confirm what he found, or whether he is alive.

**Ivy.** *Established:* the neighbor across the yard, with a lamp she doesn't need. She was expecting you. She keeps twelve stones on her mantelpiece ("one for every year I've been here, or every year I've been waiting"), gives seeds and tea, and is S.'s sister. *Never:* explain why she stays, or what the stones count.

**W.** *Established by the Director:* a person on the other side of the stone wall, passing letters through a crack. W. is the romance and the tragedy. The player should feel a deep longing to connect with her.
*Decided (4 December 2026):* she heard someone walking toward the wall from the player's side for years, and the footsteps stopped before the wall. She does not know who it was. She is not S.'s follower. Her side of the wall has a window and no door, and her last letter comes on Day 28. See `DECISIONS.md`.

**Also part of the world, not to be altered without approval:** the man with the cart (keeps what people leave behind), the bird that knows your name, the grey hare, the well, the stone wall carved with names, and the wall door that is brick until it is not.

### The rule of ambiguity

The central mystery is never fully explained. Players should be able to hold their own interpretation.

- **We may answer** small human things: who a character is to another, what someone felt, what a small object was for.
- **We never answer** what Somewhere is, what lies past the wall, why the room exists, what the Cart Man is, whether S. found what he sought, or W.'s full fate.
- Clues should point at overlapping themes (leaving, waiting, names, what gets kept) so players compare impressions, not solutions.

## 5. What exists today

An honest inventory of the live game (one static file, about 1,500 lines, 108 scenes).

**The loop.** Three actions a day. Looking, talking and moving are free; "do" costs one. Sleep ends the day, and a new day begins at midnight on the player's device. There is no fail state. Sleeping with actions left asks first.

**A shared world.** Weather, season, daily events, a daily whisper and time of day come from the calendar, so every player sees the same day. Rare days are written in a ledger on the shelf, including days nobody saw. After days away, the morning says what happened without you.

**Memory.** A journal with "things I wonder about", callbacks from Ivy and the Cart Man, keepsakes that can be shown on the pin, the sill and the shelf, a daily end-of-day screen, and a shareable day card.

**Progress without counters.** Locked lines in the story's own words ("not yet", with a rough "tomorrow" or "in a few days"), new things marked "new", places and people that open over the first weeks, and a hall and attic.

**Reading and books.** Excerpts in the ruined library. The two lived-in book-worlds (The Yellow Wallpaper, Jekyll and Hyde) are paused for new starters; anyone already inside one can finish it. A gentle replacement is next.

**Connection (simulated or manual).** Traces left in the world are real marks, but other people's traces are written into the game (nothing is live). "Slips of paper" are text codes a finished player can share so a friend can read their journal. This needs no server.

**Ending.** A gate on Day 30: stay, or go through the wall door. Going through no longer restarts the story. Beginning again is an explicit choice made with the Cart Man.

**Utility.** Menu with How to play, Continue, text size, sound toggle, export and import, a safe Erase Memory, an on-screen error message, a "Leave a review" link, a developer mode (`?dev=1`), and a smoke test (`tests/smoke.js`).

**Built but switched off.** The W. letters are in the file but disabled by default (`LETTERS_ENABLED = false`). See `DECISIONS.md`.

**Not present, on purpose.** Themes, rain effects, animated lines, ambient noise, a points system, achievements, accounts, a backend and any generated text. An earlier version had themes and noisy rain and they were removed. They must not be restored.

## 6. Visual and audio identity (preserve)

Somewhere is **text first**. No unnecessary imagery, visual effects or decoration.

**What the look is:** near-black background that shifts very slightly with season, weather and time of day; Georgia serif; generous line spacing; boxed choice buttons; dashed lines for locked choices; a gentle fade-in on new text; sound off by default (one music-box tune and a soft day-end chime, made in the browser).

**Avoid:** animated lines, particles, glows, gradients, rain that doesn't look like rain, noisy synthetic audio, and any motion without a reason.

**Rules:** every animation and sound must justify its existence. Typographic refinements (quotation marks, spacing, tag styling) are welcome as proposals, but no redesign without the Director's approval and reasoning. Imagery is not planned. If it is ever considered, it needs a real artist and Director approval.

## 7. Audience and tone

Safe and welcoming for children, with real depth for adults.

- Warm and strange, like a dream you are not scared in. Kind, a little sad, occasionally funny. Never loud.
- **Romance is gentle:** longing, letters, small kindnesses. **Tragedy is bittersweet:** loss that leaves something behind, never cruelty.
- Nothing explicit, edgy, cynical or frightening. Unease is allowed in small amounts. Horror is not.
- No accounts and no collection of personal data. Other players only appear as fixed phrases, never as typed text.

## 8. What never happens

- **No fail state.** You can't lose or die. The worst outcome is a changed world.
- **No score, levels or XP.** Progress is felt, not counted.
- **No random cruelty.** Everything that happens should feel like it followed from something.
- **No timed pressure.** No streaks, urgency, fear-of-missing-out, or punishment for absence. A missed day is never a lost one.
- **No notifications, no interruptions to sell something.** Anything sold is cosmetic and never changes the story.
- **No chat, friend lists, leaderboards or live strangers.** People appear only through what they leave behind.
- **No surprise restarts.** The story only begins again if the player asks the Cart Man for it.

## 9. How the story is written

- **No AI-generated story text during gameplay.** Everything a player reads is deliberately authored and consistent. AI tools may help draft text offline, but nothing reaches the game unless the Director has approved it.
- One voice. Concrete nouns, plain words, humor rarely. Avoid stacking similes and the habits that make writing read as machine-made (too many "slightly", "almost", "as if").
- Small things often, strange things rarely. Rare things stay rare.
- The Director's own sentences are the standard. A writing pass in the Director's voice is part of the roadmap.

## 10. Feature priority order

Features are earned, not collected. Work in this order and do not skip ahead.

1. **Protect.** Saves keep working. Existing mechanics and the visual identity stay intact.
2. **Make the core feel alive.** Clarity for a first-time player. The room and yard changing permanently because of what the player does, so three actions a day mean something. A writing pass in the Director's voice.
3. **Deepen the story.** The W. arc (after the Director's approval), gentler book-worlds, a second month of content, a collective mystery around S. told through shareable codes.
4. **Optional connection without servers.** More text-code sharing between friends.
5. **Gated: only when the core justifies it.** Real traces between players, cloud saves, accounts, multiplayer, and any backend. Before any of these: players are still returning after two weeks, they are asking for it, and there is a written plan for privacy, safety, cost and a shutdown that leaves the game playable.
6. **Not planned.** Runtime AI generation, points and achievements, interrupting monetisation, notifications, imagery and effects.

## 11. Technical strategy

- One lightweight static file on GitHub Pages, saved in the browser, with export and import.
- **Never break saves.** Only add scenes, flags and fields; never rename an existing flag. New fields get defaults in `freshState()`.
- Shared things use the calendar (`dayRand`), never `Math.random()`.
- Split the file into several only when its size makes editing unsafe, and only with approval. See `README.md` and `FLAGS.md`.
- Introduce infrastructure only through the gate in section 10.

## 12. Working agreement

1. **One editor.** Only one contributor changes the authoritative game source at a time. The Lead Developer holds it by default. Others propose changes as text or a clearly labelled patch, and must not overwrite the same file.
2. **Tests gate everything.** Nothing goes live until `node tests/smoke.js` passes.
3. **Improving tests is a separate task.** Known gaps, to be handled on their own:
   - it runs without a real browser, so layout and touch behaviour are not checked;
   - the start screen, Continue button and Menu are only lightly checked;
   - old and damaged saves are tested with sample saves, not real saves from players;
   - the real midnight rollover and Safari storage limits are not simulated;
   - clipboard and audio are stubbed.
   A GitHub Action that runs the test on every commit would help.
4. **No silent decisions.** Open questions go to the Director with options and a recommendation.
5. **Say what is real.** Never call something live if it is simulated, unfinished or not deployed.
6. **Every change comes with:** a summary, the reason, test results, known limitations, and a commit message.
7. **Do not independently redefine the vision.** Propose changes to this document instead.

## 13. Roadmap

Phases are in priority order. Items marked "pending" depend on `DECISIONS.md`.

- **Phase 0: stabilise and learn (now, about two weeks).** Settle the working agreement, add a simple visitor counter, read the first reviews, decide the three open questions. No new features beyond what is approved.
- **Phase 1: the place changes (weeks 2 to 5).** Permanent changes to the room and yard caused by player actions. A writing pass in the Director's voice. Typography refinements (proposed first). The loop and dark-books decisions (decided and implemented).
- **Phase 2: deepen (months 2 to 3).** W.'s arc finished and tied into the world (canon decided; switched off until the candle link and a voice pass). One or two gentle book-worlds, starting with The Secret Garden. A collective mystery around S. through shareable codes. A second month of content.
- **Phase 3: connect (month 4 onward, gated).** More friend-to-friend codes. A decision on real traces, only if the gate is met.
- **Phase 4: long term, gated.** Accounts, cloud saves, a shared universe, only if justified.

## 14. Decisions

Decided on 4 December 2026 by the Director's delegation, and recorded in `DECISIONS.md`:

1. **The loop:** one continuing world. Beginning again is an explicit choice at the Cart Man.
2. **The dark books:** paused for new starters, to be replaced by gentler books.
3. **W.'s letters:** canon decided; held back until the candle link and a voice pass.

Story answers are in `STORY.md`, section 6.

## If you are reading this after the author is gone

The game is meant to keep going. Fork it, keep it free, and grow it in the same spirit. Read `README.md` for how it works and `FLAGS.md` for how it remembers.

## The final principle

Never sacrifice the soul of Somewhere in pursuit of more features. The experience comes first. The technology supports it. The world grows around it.

A simple beginning. An extraordinary world. An endless possibility.
