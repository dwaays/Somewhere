# Somewhere

A quiet text game. Three actions a day. It remembers.

**Play:** https://dwaays.github.io/Somewhere/

You wake in a room that isn't yours. Something about it, and about the people nearby, doesn't add up. You get three actions a day, so you come back tomorrow, and the world remembers what you did.

## How it works

- The whole game is **one file**: `index.html`. No server, no build step, no accounts.
- Progress is saved in the player's browser (`localStorage`). Players can **Export** and **Import** a save code.
- Weather, season, daily events and the daily whisper come from the calendar date, so every player sees the same day.
- Players can leave their story with the Cart Man as a short code ("slip of paper") for someone else to read. Codes hold only fixed choices, never typed text.

## Keeping it alive

If you are reading this because the original author is no longer around: the game is meant to keep going. Fork it, keep it free, and add to it in the same spirit.

1. **Hosting.** Copy `index.html` to any static host (GitHub Pages, Netlify, itch.io). It needs nothing else.
2. **Never break saves.** Do not rename scene ids or flag names. Only add new ones. New save fields go into `freshState()` with a default, so old saves still load.
3. **Test quickly.** Add `?dev=1` to the link for "Skip to tomorrow", "Jump to day..." and "Refill actions".
4. **Shared things use the date, not `Math.random()`.** Use `dayRand()` so all players see the same thing.
5. **Never show typed text from other players.** Everything shown from a slip is built from fixed phrases in `LEG_LINES` and the trace lists.
6. **Test before you commit.** Run `node tests/smoke.js` (Node 18 or newer). It renders every scene, clicks every button, plays at random, loads damaged and old saves, checks save import and checks that `FLAGS.md` explains every flag. `FLAGS.md` explains every flag and state field.

### Adding a keepsake or a door

- **Keepsake:** add a line to `KEEPSAKES` and the flags that mean "the player has it" to `KEEP_RULES`. It then shows on the shelf automatically. (There are no totals or counters on purpose: progress is felt, not counted.)
- **Door:** add a room choice with `requiresDay` and a `teaser`, then write the scenes behind it. The hall (Day 7) and attic (Day 14) are examples. A good next door: Day 21.

A keepsake can also be shown in the room: add it to `OWN_RULES`, `SPOT_ITEMS`, `ITEM_NAMES` and `DISPLAY_TEXT`. Every book-world should leave a volume on the shelf (see `ywbook` and `jhbook`).

### Adding a rare day

Add an object to `RARE` with a `name`, a `now` line (shown that morning), an `away` phrase (for players who were away) and a `ledger` line (the permanent record). Rare days come from the calendar, so every player sees the same ones, and the ledger on the shelf shows past ones.

### Adding a letter

Add an object to `LETTERS` with a `day`, the text (`t` for one version, or `w` and `c` for warm and careful versions), and two short replies (`rw`, `rc`). Letters wait for the player, so none are missed.

### Switches at the top of the script

- `LETTERS_ENABLED = false`: W.'s letters are written but held back until the candle link and a voice pass.
- `DARK_BOOKS_ENABLED = false`: The Yellow Wallpaper and Jekyll and Hyde are paused for new players. Anyone already inside one can finish it.

The test script turns both on temporarily to check them.

### Adding a scene

```js
my_scene: {
  text: "What the player reads.",
  choices: [
    C("Do something", "next_scene", false, "do"),   // false = costs one action
    C("Look closer", "my_scene_2", true, "look"),   // true = free
    back("room")
  ]
},
```

Use `getText: function () { ... }` instead of `text:` when the words depend on what the player has done. Unlock things with `requiresDay`, `requiresFlag`, `hideIfFlag`, `dayAfter`. Add `teaser: "..."` next to `requiresDay` to show a dim, untappable line in the story's own words until the day arrives. For repeat visits that should read differently, add lines to `VARIANTS`.

## Principles

Read `VISION.md` first. Its governing sentence decides what gets added and what gets cut.

- Moving between places is free. Only things that change the world cost an action.
- Teach by doing. The start screen stays quiet, hints appear the first time something matters, and How to play lives in the Menu.
- Show only what matters now: hide choices until they are relevant, fold long lists, and show at most one locked teaser per scene.
- Quiet, warm and a little strange. Safe for a child. Mystery over spectacle.
- Never punish a player for being away. No pay-to-win. Any future cosmetics are cosmetic only.
- Add things only if they make the world make more sense, not just more noise.

## Credits and licence

- Written by Dwaays.
- Short passages from public-domain works (Mary Shelley, Charlotte Perkins Gilman, Edgar Allan Poe) appear in the ruined library. The Jekyll and Hyde and Yellow Wallpaper book-worlds are original scenes inspired by those books.
- **Licence:** MIT (see `LICENSE`). Change it before sharing widely if you prefer another.

## Maintainers

- Dwaays (creator)
- *Add a co-maintainer here: name and contact.*
