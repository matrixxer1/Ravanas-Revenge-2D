# Ravana's Revenge, 2D

A 2D pixel-art action game with an isometric view, set in a mythic Sri Lankan reservoir, a sun-baked rock archive and a court of falling rain. Sahan, a ferryman, follows his sister Nila's trail through 15 places in 3 regions, past 18 kinds of creature and 4 bosses.

This is the pixel version. The 3D game is a separate project.

## Play

Open `Ravanas_Revenge_2D.html` in Chrome or Edge. Everything is inside that one file, so it works offline with nothing to install. Your progress is saved in the browser.

| Action | Keyboard | PlayStation pad |
| --- | --- | --- |
| Move | W A S D | Left stick |
| Strike / heavy | J / K (hold), or mouse buttons | R1 / R2 |
| Dodge | Space | Circle |
| Parry | L, or Shift | L1 |
| Super | Q | L2 |
| Drink | R | Square |
| Interact | E | Triangle or Cross |
| Lock on / next target | Tab / F | R3 |
| Journal | M | |
| Pause | Esc | Options |

Story lines wait for you: press E, click, or press Cross to go on. The first press shows the whole line, the next one moves on. Under Pause, Options you can set Dialogue to move by itself, and Text speed to Slow, Normal or Instant.

At an oil lamp you see your ferryman beside everything you own. Move the cursor to try something on, press E to equip it.

Keys can be changed under Pause, Controls. If you ever get stuck, choose Pause, "I'm stuck".

## What is in here

| Path | What it is |
| --- | --- |
| `Ravanas_Revenge_2D.html` | The finished game |
| `src/` | The game code, joined in file-name order |
| `src/07b_icons.js` | Every icon, drawn in code: weapons, armour, supers, items, notes, places |
| `voice/` | 143 recorded lines and grunts, with their timings |
| `assets/` | Colour palette and pixel fonts |
| `build.py` | Joins all of the above into the one HTML file |
| `tests/` | Robot players that check the game |

## Change and rebuild

1. Edit a file in `src/`.
2. Run `python build.py` (Python 3, nothing else needed).
3. Open `Ravanas_Revenge_2D.html` again.

## Tests

They need Google Chrome and `pip install playwright`. Run them from the `tests` folder.

| Command | What it checks |
| --- | --- |
| `python traps.py` | Every area: no spot you can enter but not leave |
| `python fuzz.py` | A careless player: never off the ground, only portals change area |
| `python reg2.py` | Portals, shortcuts, lamps, saves, story replays |
| `python nav.py` | The lamp screen with keyboard, mouse and controller |
| `python man.py` | Every story scene, moving on by click and by itself |
| `python whole.py` | The whole game, first lamp to ending, on three difficulties |
| `python wins.py ox,kite,mother,king` | How often the robot beats each boss |

The robot does not always win on hard. In `whole.py` it can lose to the Bell Mother when it arrives already hurt.

## Versions

Each earlier version is its own commit, so you can go back to any of them.

See `CREDITS.md` for the voices and fonts.
