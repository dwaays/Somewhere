# Flags and state

A guide for anyone changing `index.html`. Everything the game remembers lives in one object, `state`, saved in the browser. Flags are simple true/false switches in `state.flags`.

## Two clocks

- **`state.day`** is the player's own day count. It goes up by the number of real calendar days since they last played.
- **`worldDay()`** is the shared calendar (days since 2026-01-01, plus `state.devOffset` in test mode). Weather, season, daily events and the daily whisper come from it, so every player sees the same day. Use `dayRand()` for anything shared, never `Math.random()`.

## State fields

`day`, `actionsLeft`, `sceneId`, `flags`, `weather`, `dailyEvent`, `daysAway`, `dayOver`, `history` (journal lines), `myTraces`, `inherited` (journals from slips), `seen` and `visits` (which choices and scenes the player has seen), `endings`, `cycle`, `kept` (keepsakes ever found), `display`, `bare`, `stowed` (what is shown in the room), `v` (save version).

## Flags

**People and story:** `metIvy`, `sawNote` (note under the mattress), `note2` (second note), `knowsS`, `heardName`, `compassWall`, `carvedName`, `checkedPhoto`, `shoutedName`, `endingSeen`, `endingId` (0 Keeper, 1 Stayer, 2 Kept, 3 Follower).

**Things the player has:** `hasBread`, `hasKey` (iron key), `openedDrawer` (found the photograph), `foundFeather`, `featherTaken`, `hasCoin`, `droppedCoin`, `stoleStone`, `hasStoneHidden`, `droppedStone`, `hasCompass`, `hasMusicBox`, `hasFlowers`, `hasBook`, `hasSeeds`, `hasHallKey`, `hasMap`, `coatGiven`, `birdFed`.

**"Not yet" switches (start true, turn false once used):** `notSickYet`, `notMusicBoxYet`, `notHasSeedsYet`, `notBookYet`.

**Health:** `isSick` (a cold, lasts up to 3 days, costs nothing), `lostTime` (shows the "cold has passed" morning text once).

**Garden:** `gardenPlanted`, `gardenWatered`, `gardenGrowth`, `gardenThirst`. Plants wilt but never die. `gardenDead` only exists in very old saves and is cleared on load.

**Book-worlds:** The Yellow Wallpaper uses `ywS1`, `ywS2`, `ywDone`, `ywDay`, `ywMark` ("traced" or "peeled") and the choice flags `ywTrace`, `ywWindow`, `ywTear`, `ywWatch`. Jekyll and Hyde uses `jhS1`, `jhS2`, `jhDone`, `jhDay`, `jhMark` ("hyde" or "knock") and `jhKnock`, `jhWatch`, `jhOpen`, `jhLock`. The `...Day` flags remember which day a visit happened, so the next visit unlocks the day after.

**Letters from W.:** `letterN` (how many have been answered), `letterTone` ("warm" or "careful", the last reply), `letterWarm` (count of warm replies), `hasLetter`, `letterReady` (a letter is waiting).

**Next-round memories:** `cartHasCoat` (the Cart Man wears the coat you gave away in a past round), `ivyStonesMissing` (Ivy has eleven stones because you took one before).

**Traces, slips and UI:** `introSeen` (the opening scene has been read), `taughtDo` (the player has spent an action, so the "do costs one action" hint stops showing), `cardDay` (the day card was copied today), `traceDay` (left a trace today), `legacyResult` (result of showing the Cart Man a slip), `hasInherited`, `hasKept` (the keepsakes option is available).

## Adding a flag

1. Set it with `setFlag: "name"` on a choice, or in an `onAction`.
2. Read it with `requiresFlag`, `hideIfFlag` or in a scene's `getText`.
3. If it should survive into a new cycle, add it to the `keep` object in `startNewCycle()`. Otherwise it resets, which is usually right.
4. Never rename an existing flag. Old saves use it.
5. Add a line here.

## Saves

- **Keys in the browser:** `somewhere_save` (the story), `somewhere_save_unreadable` (a save that could not be read, kept aside and never overwritten), `somewhere_save_backup` (the previous save, kept when a save code is imported), `somewhere_text` (text size, kept even if the story is erased).
- **Every save is checked before it is used** (`sanitizeState`): wrong types are repaired, unknown scene ids go back to the room, and anything unreadable is kept aside.
- **Version:** `v` in the save and `SAVE_VERSION` in the code. When a change to the save needs more than a default value, add `MIGRATIONS[n]` (upgrade from n to n + 1) and raise `SAVE_VERSION`.
