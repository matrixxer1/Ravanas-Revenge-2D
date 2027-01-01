# Ravana's Revenge, 2D

A 2D pixel-art action game with an isometric view, set in a mythic Sri Lankan reservoir, a sun-baked rock archive and a court of falling rain. Sahan, a ferryman, follows his sister Nila's trail through 15 places in 3 regions, past 19 kinds of creature and 4 bosses.

This is the pixel version. The 3D game is a separate project.

## Play

`Ravanas_Revenge_2D.html` is the whole game in one file (78 MB): code, songs, sounds, voices and models. It needs nothing beside it, works offline and has nothing to install. Your progress is saved in the browser.

| Device | How to open it |
| --- | --- |
| Windows, Mac, Linux | Double-click the file. Chrome or Edge work best |
| Android | Save the file, tap it in the Files app and choose Chrome. Android may not let a file save your progress. The pause menu says so if that happens |
| iPhone and iPad | Apple does not let a file like this run. Play it from a web link instead (see `python build.py web` below) |

On a phone or tablet, buttons appear with the first touch: a stick under the left thumb, and strike, heavy, dodge, shield, gourd, super and lock-on around the right one. Tap a prompt to use it. They go away as soon as you use a key, the mouse or a pad.

| Action | Keyboard | PlayStation pad |
| --- | --- | --- |
| Move | W A S D | Left stick |
| Strike / heavy | J / K (hold), or mouse buttons | R1 / R2 |
| Dodge, or leap when you run at a gap | Space | Circle |
| Parry | L, or Shift | L1 |
| Super | Q | L2 |
| Drink | R | Square |
| Interact | E | Triangle or Cross |
| Lock on / next target | Tab / F | R3 |
| Close a pop-up | X, or click it | D-pad left |
| Map and journal | M | Touchpad |
| Pause | Esc | Options |

The first two baskets teach you to parry and dodge, with time stopped before each step. Press Esc to skip the lesson. The game asks first.

When you get an item, Sahan holds it up, looks at it and tucks it into his sash, and a wide card at the bottom of the screen says what it does.

Hints and talk you start with E appear in one small box in the top right corner. Close it with X or a click. Talk also closes when you walk away. Options, Large text makes it bigger.

Everything people say to each other shows in a small bubble over their heads. The camera stays with you.

Walk over Shells to pick them up. When a creature's guard breaks, stand close and strike to finish it. Each boss has its own finish.

Story lines wait for you: press E, click, or press Cross to go on. The first press shows the whole line, the next one moves on. Under Pause, Options you can set Dialogue to move by itself. Text speed (Slow, Normal or Instant) shows up once you do.

At an oil lamp your ferryman stands in the middle with his eight slots around him: weapon, armour, super, upgrade, two charms, travel and leave. Choose a slot and everything that fits it opens in a grid beside him, which scrolls when it gets long. Move the cursor to try something on, press E to equip it.

Gear gets stronger and looks stronger from region to region. Region 1 is plain straw, cloth and iron. Region 2 is red lacquer and gold. Region 3 glows and moves: lightning, signs, fire, rain and a turning halo.

The main menu is a real 3D scene drawn as pixel art: Sahan on the jetty in front of Ravana's ten faces, with the menu painted on a torn sail. It changes as you go. After each boss more faces fall asleep and the weather calms. It needs WebGL 2. Without it you get the older menu.

The pause menu is a 3D scene too, a different one for each of the 15 areas and one for Ravana. The six words (Resume, Journal, I'm stuck, Options, Controls, Save and quit) are part of the scene: burned into an oar, woven into cloth, poured in bronze. While you fight a hidden boss, that boss is in the scene. The scenes are built and drawn beside the game, in a thread of their own, so pausing and changing areas do not wait for them. On a slow device, set Options, Pause screen to Still: the scene is then one picture, drawn again only when you choose another word. Look around with the mouse or the right stick. On a phone you look by tilting it, where the browser allows motion sensors (the page has to come from an https address, and iPhones ask first). The game has no touch buttons, so on a phone you need a pad or a keyboard to play.

Press M for a map of the place you are in. It fills in as you walk. The pedlar also sells a small map for the corner of the screen, for 420 Shells. Options can hide it.

An attack you cannot parry marks the ground red. When the red flashes and chimes, dodge. That is the moment for a perfect dodge. Each one gives back some stamina and fills a third of your super.

## Fights and difficulty

48 groups of creatures stand in the wide areas: 13 in Region 1, 16 in Region 2 and 19 in Region 3. A group has up to three waves, with three creatures at most in each. When there are three waves, the second has only two.

Region 3 is tougher. In each of its four wide areas, one group has four waves, and two other groups send four creatures in their third wave.

25 chests are sealed: eight in Region 1, eight in Region 2 and nine in Region 3. A chest opens once every wave of the group guarding it is beaten, and it always holds a weapon, a piece of armour or a charm.

### What the puzzles do

Every puzzle has an outcome. Most lead to a weapon, a hidden boss, a rescue or a shortcut. These ones are easy to miss:

| Puzzle | Outcome |
| --- | --- |
| Nila's cord, area 1 | Pull it twice, quickly. A bag with 40 Shells slides down the line |
| Three scratches, area 9 | In the fight with the Gilt Kite, chalk marks the safe side of each stone block when it opens its mirrors |
| Bronze spoons, area 12 | Three true doors give 45 Shells and cross out the false ones |
| Loom, area 13 | The Rain Mantle, and red covered stairs down to the first lamp of area 11 |
| Woven strip, area 13 | The order for the four red threads. The next one to cut glows gold |
| Clay model, area 14 | It lights a hollow wall. Break it for the Founder's Wire: 30% more damage while Ravana stands open |

### After the credits

A gate of still water stands in area 15. Step up to it to fight any boss you have beaten again, hidden ones too, on the difficulty you choose. You go there at once and come back when it is over. Nothing you do in there changes your save, except a small mark in the gate for each win.

### Pairs

There are 10 weapons and 10 pieces of armour. Five weapons have a piece of armour made for them, and wearing both gives you an extra ability.

| Pair | Ability |
| --- | --- |
| Feather Fan, Dancer's Silk | The first light strike after a dodge throws three steel feathers |
| Storm Urumi, Rain Mantle | Every fifth blow that lands calls down lightning, which jumps to two more creatures |
| Weaver's Needle, Thread Shroud | Every blow sews a thread, and a heavy attack drags everything sewn to your blade |
| Night Scythe, Coat of Ten Faces | Up to three masks, not two. They bite what you hit, and scream when they break |
| Bell Cleaver, Halo Mail | Every blow lights one of ten signs, and with all ten lit a heavy attack brings down a burning bell |

The Coat of Ten Faces works with any weapon. Five marks wake a mask, which circles you and takes one whole blow. A kill fills one mark. A perfect parry, a perfect dodge or a fully charged heavy attack that lands fills two.

| Difficulty | Time to parry | Time for a perfect dodge | Damage you take |
| --- | --- | --- | --- |
| Gentle | 0.27 s | 0.23 s | 55% |
| Steady | 0.17 s | 0.13 s | 70% |
| Merciless | 0.12 s | 0.08 s | 100% |

## Shells

Tougher creatures pay more. There are three things to spend Shells on:

- **Upgrades** at a lamp: health, stamina and strength, eight levels each. Every level costs more than the last.
- **Sharpening** at a lamp: every weapon goes up to +5, for 4% more damage a step.
- **The pedlar**, who stands near six of the lamps. He sells rare charms, a bigger gourd, charts that mark the chests, and whispers about the hidden bosses.

Beating every group once pays for about 85% of it all. Blessed Oil gives one free upgrade. There is one in each region, well hidden.

## Region 3

The rain court is one huge temple, torn into pieces that hang in the air. It has gaps to leap. Some stones come and go with the bell, some fall soon after you land, and some crossings are swept by swinging bells. A fall costs a little health and puts you back on the last ledge, and it never kills you.

Many worshippers in Region 3 are held by red threads. Beat every wave around them and they take off their blindfolds and run.

## Hidden minibosses

Regions 1 and 2 hide one each and Region 3 hides two, each in its own small arena under a mist. The people nearby and the marks on the ground tell you where. Each mist clears in its own way: break the wall in Region 1, turn sunlight on it in Region 2, and in Region 3 cut four red threads in the right order, or ring all four bells at once. You can skip them all. The Thread Weaver drops a weapon; each of the others drops the item that makes that region's boss easier.

| Region | Miniboss | Drops | Use it when |
| --- | --- | --- | --- |
| 1 | Chain Tender | Still Water | the Gate Ox draws in the water |
| 2 | Screen Captain | True Image | the Gilt Kite has copies out |
| 3 | Thread Weaver | Weaver's Needle | any time: it is a weapon |
| 3 | Ash Smith | Last Silence | the Bell Mother is in the middle of her song |

Used at that moment, the three items stun the boss. All three also work on the king, each in its matching phase.

Keys can be changed under Pause, Controls. If you ever get stuck, choose Pause, "I'm stuck".

## What is in here

| Path | What it is |
| --- | --- |
| `Ravanas_Revenge_2D.html` | The finished game |
| `src/` | The game code, joined in file-name order |
| `src/07b_icons.js` | Every icon, drawn in code: weapons, armour, supers, items, notes, places |
| `src/06d_land.js`, `src/06e_big1.js` | The kit for wide areas, and Region 1 laid out with it |
| `src/09f_life.js`, `src/09g_big1.js` | Villagers, their work, animals, and what is hidden in Region 1 |
| `src/06f_palace.js`, `src/06g_big2.js` | Palace buildings and props, and Region 2 laid out with them |
| `src/09i_court.js`, `src/09j_big2.js` | Palace people, the mixed animals, and what is hidden in Region 2 |
| `src/06i_temple.js` | The temple kit: torn floors, painted walls, halls, bell towers, gates, carpets and carvings |
| `src/06j_big3.js`, `src/09l_big3.js` | Region 3 laid out with it, and what is hidden there |
| `src/06k_shrine.js` | The red and gold shrine door from area 14 to the Bell Mother |
| `src/06h_big3.js` | Smaller Region 3 props: altars, vats, mask poles, ropes |
| `src/09k_faith.js`, `src/09m_dread.js` | The bell worshippers, their threads and animals, and the eyes in the dark |
| `src/08h_leap.js` | Leaping, timed stones, falling planks, swinging bells and the thread lock |
| `src/10c_weave.js` | The masked dancer and the Thread Weaver |
| `src/08g_sun.js` | Mist, sunbeams and mirrors, floating stones, reflections with a will of their own |
| `src/04d_gear2.js` | The newest weapons and armour, and gear worn in story scenes |
| `src/08i_sets.js` | The five pairs, their abilities and effects, and the Coat of Ten Faces |
| `src/07e_bubble.js` | Speech bubbles |
| `src/09n_trader.js` | The pedlar and what he sells |
| `src/10b_gear.js` | The lamp screen |
| `src/08d_finds.js` | Charms, new gear and the map |
| `src/07d_pop.js` | The pop-up box |
| `src/08e_waves.js` | Waves, how each creature arrives, and Shells on the ground |
| `src/08f_rip.js` | The finishing moves |
| `src/09h_tutor.js` | The parry and dodge lesson |
| `src/10e_dodge.js` | The flash and chime that tell you when to dodge |
| `src/10f_mini.js` | The small map in the corner |
| `src/10i_got.js` | Holding up an item you just got, and its card |
| `src/10j_look.js` | Looking around in the pause scenes with the mouse, the stick or a phone |
| `src/10l_touch.js` | The touch controls |
| `src/10k_again.js` | The gate of still water, where you fight bosses again |
| `src/12a_scene_eng.js` to `src/12z_scene_end.js` | The 3D pixel engine, the main menu and the 16 pause scenes |
| `src/12zz_scene_thread.js` | Runs those scenes in a thread of their own. Where a browser cannot do that, they run inside the game as before |
| `sculpt/` | The scripts that shaped the 3D figures. `hd_all.py` makes `models.js` from pictures. Its input pictures and AI models are not included, so the paths at the top of each script need changing before you run it. `body/` makes Sahan's body and hand for area 8, and packs all of `models.js` |
| `models.js` | The finest pause scene models: Sahan with his body and hand, Gate Ox, Gilt Kite and Ravana |
| `voice/` | 284 recorded lines and grunts, with their timings |
| `assets/` | Colour palette, pixel fonts and packed 3D models |
| `build.py` | Joins all of the above into the one HTML file |
| `tests/` | Robot players that check the game |

## Change and rebuild

1. Edit a file in `src/`.
2. Run `python build.py` (Python 3, nothing else needed). `python build.py web` also makes a `web` folder for a web page, which loads the songs and models as it needs them. Put the `music` folder inside it.
3. Open `Ravanas_Revenge_2D.html` again.

## Tests

They need Google Chrome and `pip install playwright`. Run them from the `tests` folder.

| Command | What it checks |
| --- | --- |
| `python traps.py` | Every area: no spot you can enter but not leave |
| `python fuzz.py` | A careless player: never off the ground, only portals change area |
| `python reach.py` | Every item, exit and creature in the wide areas can be reached |
| `python leapnet.py` | The same for Region 3, with leaps counted |
| `python folk.py` | Every villager talks, and takes cover from danger |
| `python people.py` | Villagers and animals are there however you arrive |
| `python tut.py` | The parry and dodge lesson, start to finish |
| `python enter.py` | How easily you can walk into each side entrance |
| `python apart.py` | Creatures and waves have room, and keep away from people |
| `python stepback.py` | After a finishing move he stays where he is, in every armour |
| `python stepback_alive.py` | The same when the enemy survives it |
| `python ripwall.py` | A finishing move never leaves him behind a wall, in any area |
| `python leapoff.py` | He jumps clear when a guardian dies under him |
| `python ghosts.py` | The masks of the coat: how they fill, block, save and look |
| `python glow.py out` | Pictures of the light around him in eight places |
| `python killrip.py` | A finishing move that kills a boss leads on to the right scene |
| `python popt.py 1440 810` | The pop-up box with a real mouse and keyboard |
| `python ruin.py` | The special items stun each boss at the right moment only |
| `python reg1.py` | Region 1 start to finish with every side path. Add `1 '{"skip":1}'` for the main road only |
| `python reg2.py` | Portals, shortcuts, lamps, saves, story replays |
| `python again.py` | Every boss through the gate of still water, and the save afterwards |
| `python stairs.py` | The red stairs between areas 11 and 13, both ways |
| `python bugs16.py` | Sixteen old bugs in saves, charms, lamps, chests and boss scenes stay fixed |
| `python sets.py` | Every rule of the five pairs |
| `python setfuzz.py` | Random fights with every pair, checking that nothing leaves the ground |
| `python ray.py` | Each sunbeam opens its lock, then goes out and stays out |
| `python ray2.py` | The ray puzzle played by hand: no ray in the yard during the fight, after dying, or after loading |
| `python seen.py all 80` | How much of each lamp, chest, ring, trader and person the camera can see. Lists what is under 80 % |
| `python folkseen.py all` | People and animals hidden by scenery, before and after everything is solved |
| `python ringway.py` | No ring stands in the only way through |
| `python shrinewalk.py` | The shrine door of area 14 opens, lets him walk in and out, and leaves the hollow wall beside it free |
| `python dodgesup.py` | A perfect dodge fills a third of the super |
| `python dodgecue.py` | Dodging on the flash gives a perfect dodge, for 23 attacks |
| `python puz.py` | Solves the puzzles above by hand and checks each outcome |
| `python lampout.py` | You can walk away from every lamp you wake at |
| `python arr.py` | Every ring puts you down in a free spot |
| `python pmenu.py` | Every word in every pause scene, by keyboard |
| `python pmouse.py` | The same with the mouse, and a real click |
| `python pstill.py` | The still pause screen: nothing is drawn while it rests, and one picture for each word you choose |
| `python palone.py` | The one file alone in an empty folder, in three browser engines: nothing is asked for beside it, and every song opens |
| `python ptouch.py` | The game by finger on a phone and a tablet: menus, walking, every button, lamp and pause |
| `python pthread.py` | The pause menus as a player gets them: the game running, real keys and a real mouse |
| `python whole.py 1` | The whole game, start to finish. 0, 1 or 2 is the difficulty |
| `python quiet.py` | How many voices and sounds play beside worshippers, in a fight, and while falling again and again |
| `python place.py` | Every group keeps to the wave rules, and every chest is guarded and can be reached |
| `python waves.py` | Region 3: every wave of every group arrives complete |
| `python chests.py` | Every sealed chest opens from any side, and gives what is inside |
| `python steps.py` | Region 3: every stone and plank connects with the ground beside it |
| `python eco.py` | What one full clear pays against everything Shells can buy |
| `python hid.py C1,C2,C3,C4` | How much of the ground is hidden behind buildings |
| `python curtain.py` | Dying in the feast fight starts it again from the first wave |
| `python wake.py` | Worshippers wake up when their group is beaten |
| `python seal.py` | A sealed chest opens only when its group is beaten |
| `python lampscr.py` | The lamp screen with far more gear than there is, scrolled by key and wheel |
| `python lampsafe.py` | No creature notices you while you rest at a lamp |
| `python lampback.py` | Dying, continuing and travelling bring you back to the right lamp |
| `python beastgap.py` | Region 2 animals keep well away from every creature |
| `python man.py` | Every story scene, moving on by click and by itself |
| `python whole.py` | The whole game, first lamp to ending, on three difficulties |
| `python wins.py ox,kite,mother,king` | How often the robot beats each boss |

The robot does not always win on hard.

## Versions

Each earlier version is its own commit, so you can go back to any of them.

All three regions are at their full size.

See `CREDITS.md` for the voices and fonts.
