# Notes for working on The Magic Map

These notes are for anyone (a person or Claude) picking up the game later. The short guide to where files live is in `README.md`.

## What the game is

The Magic Map is a storybook learning game that Kat made for her two children, Livia and Ronan, to play on the family iPad. Each child picks a world from a map, reads short story pages, and plays phonics, reading, spelling and maths mini-games along the way. They earn coins, dress-up items, creatures and pictures as they go.

It's a plain web page with no build step. GitHub Pages serves it straight from the `main` branch of this repository. Opening the site goes to `index.html`, which sends the browser to `Index.html.html`, the game itself. Keep both file names as they are, because the iPad's home-screen icon and the saved progress depend on that address.

## How the files are laid out

- `Index.html.html`: the page. It holds the screens, buttons and shared drawings (the guide characters are `<symbol>`s here), then loads the code files in order.
- `css/style.css`: all the colours, sizes and layout.
- `js/`: code shared by every world (start-up, saves, sounds, mini-games, creatures, the map, the dress-up room, the Dino Den, progress tracking).
- `worlds/`: one file per world, holding its levels, story pages, scene drawings and level map.
- Pictures: all `.webp` files sit in the top folder, named `mm_` plus 10 letters and numbers, for example `mm_86c7581e6e.webp`. The `part_*.png` files are creature body parts for the Dino Den.
- `sw.js`: keeps the game working without internet (see below).
- `preview/`: a test copy of the game (see below).

All the code files share one set of names, so the order of the `<script>` lines in `Index.html.html` matters. A file can use anything from the files above it.

## The worlds

Livia's worlds (princess style): Egypt (`egypt`), Sissi's Palace Gardens (`sissi`), Spooky Wood (`spooky`), Bobbin's Sewing Box (`bobbin`), The Gold and Silver Kingdoms (`goldsilver`), Starlight Sky (`starsky`), Winterhold (`snow`), Ancient Greece (`greece`), Crystal Caves (`crystal`), Elven Kingdom (`elven`), Mermaid Lagoon (`mermaid`), The Rose Castle (`rose`, save name `rsw`; its Beast is `rosebeast`, because `beast` was already taken).

Ronan's worlds (creatures and dinosaurs): Dino World (`dino`), Ocean World (`ocean`), Reptile World (`reptile`), Animal World (`animal`), Robo Sky (`robo`), Shadow Mountains (`shadow`), Ice Age Giants (`ice`), Battle Championship (`battle`), Dino League (`league`), Monster Island (`monster`), Myth Island (`myth`), Mutant Dino Lab (`mutant`), Slime City (`slime`), The Stinky Swamp (`stinky`), Bug Hollow (`bugs`), Ghost Dino Museum (`ghost`), Junkyard Island (`junk`), Deep Sea Dive (`deepsea`), Lava Land (`lava`, save name `lvk`), Fungus Forest (`fungus`, save name `fgk`), Hyena Land (`hyena`, save name `hyk`), Sabre-Tooth Land (`sabretooth`, save name `sbk`; its cats are `megantereon`, `scimitarcat`, `xenosmilus`, `pouchsabre` and `barbourofelis` 1-3, because Ice Age Giants already uses `sabre1`-`sabre4`; its pet Pebble uses `sbpebble`/`sbpebbleS`, because Reptile World already has a Pebble).

Each world's code is in `worlds/<name>.js`. `worlds/palace-rooms.js` adds the palace-room levels to several of Livia's worlds.

## Adding a new world

1. Put the world's levels, pages, scene drawings and map in a new file, `worlds/<name>.js`. A recent world such as `worlds/bugs.js` is a good model.
2. Add `<script src="worlds/<name>.js"></script>` to `Index.html.html`, after the other worlds and before `js/map.js`.
3. Register the world:
   - In `js/map.js`: add it to `WORLDS` (levels, map nodes, map art, title, guide) and give it a button on the world picker.
   - In `js/progress.js`: add it to `LIV_W` or `RON_W` and give it a save name in `WKEY`.
   - In `js/games.js`: add it to `wkey()`, plus `RON()` and the related checks for Ronan's worlds, and `GN()` for the guide's name.
   - Add any special practice-game names to `js/corner.js`, and a card colour to `css/style.css`.
4. Add the file to the `SPLIT` list in `sw.js` and change `V` there (see offline play below).

The save name in `WKEY` must stay the same once children have played the world, or their progress in it will look lost.

## Adding pictures

- Shrink each picture to a small `.webp` before adding it. As a guide: backgrounds 960 × 640, level maps 1100 wide, guide characters 600 tall, props up to 460, creatures up to 560, coins about 120. Trim see-through edges off props and creatures first.
- Name it `mm_` plus 10 letters and numbers, and put it in the top folder.
- List it where the game looks it up:
  - `js/pictures.js` for props, dress-up items and body parts (`PROPIMG`, `DRESSIMG`, `PARTIMG`)
  - `js/scenes.js` for backgrounds (`BGIMG`)
  - `js/creatures.js` for creatures (`IMG`)
  - `Index.html.html` for guide characters (a `<symbol>`)
- The `r` number next to a picture is its height divided by its width. Keep it matching the real picture, or the picture will look stretched.
- Add the file name to the `FILES` list in `sw.js` so it's saved for offline play.

## Capes in dress-up

The Royal cape and the Starry night cape are drawn in two pieces so Livia looks like she's wearing them: the whole cape behind her, and its front (collar, clasp and front edges) in front of her. The front pieces are listed in `CAPEFRONT` in `js/dressup.js`; each is the cape picture with the back cut away, at the same size, so both pieces move, resize, turn and flip together. The layer button for a cape goes Wear it (two pieces), All behind, All in front.

## Shoes in dress-up

Each dress picture has Livia's feet in a different place, so shoes are placed by dress: `FEET` in `js/dressup.js` gives, for each dress, the middle of her feet, where her soles touch the floor, the width of the pair and the hem line just above. Shoes are drawn there at that size, and the part above the hem is hidden while they sit near their home spot, so they peek out from under the dress. A new dress needs a `FEET` line. With the mermaid tail, shoes are hidden.

## Saved progress

Progress is saved in the iPad's browser (local storage), under names that start with `lw.`: one per player (`lw.livia`, `lw.ronan`, and one per extra player) plus a few settings. The saves don't depend on how the code files are split, but they do depend on the site address and on the save names in `WKEY`. If Safari clears the site's data, progress is lost, so don't ask anyone to clear site data to fix a problem.

On Jan 1, 2027 Livia and Ronan were given a one-time gift of 200 coins each (in `load()` in `js/core.js`). The save field `gift2027` marks that a save has had it, so it never runs twice. Use a new field name for any later gift.

## The grown-ups progress page

Grown-ups, then "See progress", opens `openProgress()` in `js/progress.js`, with one tab per child. Near the top, "Sounds: nailed and tricky" (`sndGlance()`) groups each phonics sound by how often the child picked the right word first time: nailed (85% or more, at least 3 tries), trips them up (under 70%), getting there, and only tried a little. For Livia it also lists the next sounds in the NSW school order that she hasn't practised yet (`SND_NEXT`).

Since Jan 2027 every sound game calls `noteSnd(sound, word, rightFirstTime)` instead of `noteStat('snd', ...)`. Besides the old totals in `st.snd`, it keeps, inside each player's save: `st.sw[sound][word] = [right first time, missed]`, `st.sd[sound]` = the day the sound was last practised, and `st.swFrom` = the day this recording started. The page shows the missed words next to each tricky sound. New sound games should call `noteSnd` too.

## Backups (Keep saves safe)

Grown-ups, then "Keep saves safe (backup)", opens `js/backup.js`. It can:

- back up every player's progress, settings and pictures to a file (the iPad share menu, then Save to Files) or to a save code (text that starts with `MAGICMAP1:`)
- restore from a file or a code, after showing what's in it and asking first. What was on the device is kept as a safety copy before anything is replaced, and restored saves get a fresh time stamp `t` so no older copy wins over them
- keep automatic safety copies in IndexedDB (`auto.<date>`, the last 5 days, plus the last 3 `auto.before-…` copies made before a restore). These don't survive Safari clearing the site's data, so a file backup is still the real protection

A backup holds the local storage keys that start with `lw.` (except `lw.dev`, `lw.offline` and `lw.bk.*`) and the IndexedDB `pics.<player>` entries. If a new kind of saved data is added somewhere else, add it to `bkMake` and `bkWrite` too. The Home Screen icon and Safari keep separate saves, so back up from whichever one the children play in.

## Offline play

`sw.js` saves the game and all its pictures on the iPad so it works without internet.

- When online, the page and the code files always load fresh from the site, and pictures come from the saved copy.
- Whenever pictures or code files are added, update the `FILES` or `SPLIT` list in `sw.js` and change the `V` version name. That makes iPads download the new set.

## The test copy

`preview/Index.html.html` is a copy of the game for trying changes on the iPad before they go live. It's at `/Map-magic/preview/Index.html.html` on the site.

- It uses the pictures in the top folder and its own code in `preview/`.
- It doesn't turn on offline saving, so it can't replace the real game's offline copy.
- It shares saved progress with the real game, so anything played there counts.
- After trying it, open the real game once while online.

## Making changes live

Changes are made on a branch and put up as a pull request. They go live, by merging into `main`, only after Kat has tried them on the iPad (usually in the test copy) and said yes. The children play whatever is on `main`, so `main` should always be a working game.

## Ronan's phonics ladder (live since Jan 1, 2027)

Kat asked for Ronan's phonics to go back to the beginning and focus on sounding out three-letter words. In `js/games.js`, `RPH` now starts with seven stages of three-letter words in NSW Kindergarten letter order (s a t p i n, then m d, g o, c k, e u r, h b f l, j v w x y z), then ck, ll, ss, ff, zz, sh, ch, th, ng, wh, qu and the vowel sounds. Stages marked `cvc:1` use the Sound it out game (`blendGame`): tap each letter to hear its sound, tap Blend, then pick the matching picture (emoji in `WPIC`). While Ronan is on those stages, the Pop bubbles, Sound Hunt and the sentence games in his worlds become Sound it out too.

His place on the new ladder is saved in `save.rph2`. The old `save.rph` (the shorter ladder that started at ck) is no longer used. It was left in place so the test copy and the live game could run different ladders side by side without mixing up his place.

## Livia's spelling challenge (live since Jan 1, 2027)

Kat said Livia found the spelling games too easy. In `js/story.js`, `spellGame` now does two extra things in Livia's worlds (not in Tricky words review, not on Extra help, and not when the auto level has stepped down to easier):

- The extra letter tiles are easy-to-mix-up letters (`SPCONF`: vowel swaps, b/d, m/n, c/k/s, a silent e) instead of random ones, one more than before (3 at the normal level, 4 a bit harder, 5 much harder, at most 10 tiles in all).
- Two challenge words go in before the star word (`SPX`, with emoji pictures, picked by `spxPick`): one with a sound she already gets right at least 70% of the time (3+ tries in `st.snd`) or a word with blends, and one "stretch word" with the first sound in `SND_NEXT` she hasn't practised yet. Stretch-word mistakes don't count against her level, and the hint comes after one wrong try. The practice corner adds only the stretch word. Recent challenge words are kept in `save.spx` so they rotate.


## More blending for Ronan, no missing-word sentences (live since Jan 1, 2027)

Kat asked for Ronan's game to focus more on blending sounds and building words, and for the exercises where a child fills a missing word into a sentence to go, for both children, because even an adult couldn't guess them. Live on Kat's yes (offline version mm-split-20). Ronan's new heart-word packs were still waiting in the test copy then, so only this one heart-word change went into `js/extras.js`:

- Heart words (`heartGame` in `js/extras.js`): the last round used to show a story sentence with a heart word missing. Every round is now listen and find.
- Sound-alike words (`homoGame` in `js/games.js`, Livia): the fill-the-gap sentences are gone, and so is the there / their / they're set, which only had sentences. Each pair now has a picture round for the first word and a "Which spelling means this?" round for the second, with its meaning shown and read out. `save.homo.there` stays in old saves and is ignored.
- Build the word (`wordBuildGame` in `js/games.js`, Ronan): hear a word, then tap its sounds in order to build it. Tiles are whole sounds (`gsplit` keeps ck, sh, ai, igh and the rest together), with 1 or 2 spare tiles from sounds he has learned, never a sound-alike (`SAME`). A wrong tile says its sound and the word again; after two misses the right tile glows. 4 words, mostly from his current ladder stage. `vary()` adds it to every level in Ronan's worlds, after the first counting or adding game.

## Auto level: games follow each child's skill (live Jan 1 2027, offline version mm-split-22)

Kat asked for the games to get harder when a child is cruising and easier when they keep getting things wrong. Each player's save keeps `save.ease` per skill, from -2 (much harder) to 2 (much easier): `math`, `spell`, `read`, `name`, and since Jan 2027 `snd` (Sounds: sound lessons, Sound Hunt, Sound it out, Build the word). Games read it with `E(skill)` and report at the end with `adapt(skill, mistakes)` (or `gWin(msg, skill, mistakes)`), both in `js/core.js`.

The rule in `adapt()`: a game with no mistakes counts toward a step up, and two of them step up one notch (games with one slip in between neither count nor reset). If the level had eased off, one clean game steps it back. A game with 3 or more mistakes eases off one notch at once; a game with 2 mistakes only does if the next game also has 2. Runs are kept in `save.streak` (`streak[skill]` for clean games, `streak[skill+'H']` for 2-mistake games). Maths and spelling can be fixed in Settings instead.

What each level changes: reading picture game 2 / 3 / 4 pictures; sound lesson 2 words instead of 3 when easier; Sound it out and Sound Hunt 2 / 3 / 4 choices; Build the word 1 / 2 / 3 spare tiles (one fewer for long words). Maths and spelling games already scaled numbers and tiles. New games should read `E()` and report with `adapt()` or `gWin()` the same way.

## Who's-playing screen layout (live Jan 2 2027, offline version mm-split-32)

Kat saw the Magic Map logo and the player pictures overlapping on the iPads. The block marked "who's-playing screen (Jan 2027)" at the end of `css/style.css` stacks the logo, heading, cards and Add button in a flex column (with `::before`/`::after` spacers for centring that still scrolls when too tall) and gives the logo and card pictures set heights, because iPad Safari can mis-size SVGs with `height:auto`. A landscape rule shrinks them so the screen fits on an iPad held sideways.

## Ronan's treasure games pay more (live Jan 2 2027, offline version mm-split-32)

Kat asked for bigger rewards in the games Ronan plays outside the worlds. In the treasure games corner (🎲 on each world map) and the Tricky words round, Ronan now gets 5 coins a round instead of 2 (`RON_PRAC_COIN` in `js/corner.js`; games that pay by effort still give a little less after mistakes), plus 5 bonus coins on the end screen for finishing (`RON_PRAC_BONUS`, paid once per go, `PRAC.paid`). `addCoins` in `js/core.js` counts what a corner go earned in `PRAC.got`, so the end screen shows the real amount. Livia's corner rounds still pay 2.

## Livia's "I know it" words (live Jan 2 2027, offline version mm-split-32)

Kat asked for a way for Livia to show she already knows a word. Live on her yes, in `js/` and the test copy. Livia's heart words and sound lessons show a "⭐ I know it" button under each word (not for Ronan's worlds). Helpers are at the top of the tricky-word code in `progress.js`: `kwMark`, `kwUnmark`, `kwCheck`, and `save.kw[word] = {d: day, src: 'heart'|'sound', ok: 0|1}`.

- Heart words (`heartGame` in `extras.js`): a marked word is swapped for the next unknown heart word, up to 3 a game. It counts as known (`save.hw[word][3]` = 1, or 2 once she gets it right later), and `hwSet` picks a marked, unchecked word as the one review word in her next game. A miss takes the mark off (`hwNote`).
- Sound lessons (`phonGame` in `games.js`): tap to mark, tap again to take it back. A marked word is taken out of the tricky-word review, and `spxPick` in `story.js` skips marked words as spelling challenges. A miss in a later game takes the mark off (`noteWord` calls `kwCheck`).
- The progress page has a "Words she says she knows" section, with ✕ to take a word off. `backup.js` needs no change: `kw` sits inside the player's save, which backups already include.

## Countdown numbers and lighter tracing (live Jan 2 2027, offline version mm-split-32)

Kat heard the voice say "count down from 100" when the game started at 90. In `countGame` (`js/story.js`), the auto level can change the start number, but Livia's levels have fixed tips and win messages that name the original number. When the start number changes, `fixTip` keeps the tip's sentences without numbers and adds "Count down from N!" (with a tens warning), and `fixNum` swaps the number in `countWin` and `winText`. Kat also found tracing the 6 laggy: `traceGame` (`js/progress.js`) now works out the finger-to-picture conversion once per touch, skips tiny moves, redraws the line at most once per screen refresh and pauses the green dot's pulse while the finger is down. Kat then said the 6 took a while to turn gold: a stroke only counted as done when the finger touched its very last dot, and children stop a loop (6, 0, 8, 9) where it meets the line, just short of it. Since Jan 2 (offline version mm-split-41), `strokeOK()` also accepts a stroke once the finger is within 3 dots of its end, checked on every move and when the finger lifts.

## Screens fit the iPad and phones (live Jan 2 2027, offline version mm-split-34)

Kat asked for same-size world thumbnails, no scrolling to see the exercises, a friendlier drawing screen and better phone layouts.

- The page now has a viewport tag (`width=device-width`). Before, iPads and phones laid the game out as a 980-pixel-wide desktop page and shrank it, so the phone rules in `css/style.css` (the `max-width:600px` and `max-height:500px` blocks) never ran and sizes on the iPad were unpredictable. Sizes are now real iPad and phone sizes, so new styles can be checked at those sizes.
- World thumbnails (`.wc svg.face`) are all round and the same size. `squareFaces()` in `js/map.js` gives wide creature pictures a square frame after the cards are drawn.
- Every game and story page fits between the top bar and the guide. The code at the end of `js/story.js` watches `#page` and, when it's taller than the space, shrinks it with the CSS `scale` property (down to 70%, or 55% on a phone held sideways). `scale` doesn't clash with the page's slide-in animation, and taps and tracing still line up. New games need nothing extra, but should still be designed to fit without shrinking where possible. Shorter iPad screens (up to 820 high) get slimmer top and bottom bars.
- The guide button at the bottom gets the class `talk` while it speaks, which is also the welcome screen's speech bubble class. `.tip.talk` now resets the bubble's size and position, which had pushed the map's buttons off an upright iPad.
- Drawing screen (`#paint`): on an iPad held sideways the princess picture gets a tools panel on the right; on an upright iPad, wide pictures (scenes, creatures) get the tool strip above the picture; on a phone held sideways every drawing screen has the tools panel on the right. The rules tell the princess canvas apart with `#paint:has(#psvg[viewBox^="-50"])`.
- Make a scene's Places button showed no backgrounds after the split, because `LSCBG` in `js/den.js` kept only pictures with long addresses. It now keeps every background.
- `preview/fit-check.html` is a test tool: it opens the test copy at iPad and phone sizes in a frame and lists any screen that needs scrolling. For example `preview/fit-check.html?sizes=768x1024,1024x768&t=screens,games,story`. `pause=<screen name>` stops on a screen and lists what sticks out past the edge. It uses the browser's own saved progress, not the iPad's.

## Orangutan Jungle (live since Jan 2 2027, offline version mm-split-35)

Ronan's primate world, built from Kat's 30 pictures and her plan. World key `orangutan`, save name `ogk`, code in `worlds/orangutan.js`. Guide Dr Sari (`sariS`), pet Peep the tarsier (`ogpeep`/`ogpeepS`), story character baby Jambu (prop `og_jambu`), boss Raja (`raja`). Families `orangutan`, `gibbon`, `proboscis`, `slowloris` and `sumatran` 1-3 (new names on purpose, because Animal World already uses `monkey1`-`monkey4`). Backgrounds `rainforest_rescue`, `school`, `river`, `night`, `wild`; props `og_fruit`, `og_nest`, `og_milk`, `og_trophy` (the Golden Tree), coin `og_coin`, map `og_mapimg`.

Level 5 ends in a long-call contest, not a fight: its level has `call:1`, which makes `battleGame` in `js/battle-game.js` talk about calling (Pick your caller, SUPER CALL, out of puff, a drink of water) and drop the punch, dizzy and impact pictures. Any future friendly contest can use `call:1` too. Kat's picture originals and the build scripts are in the project files under primate-world/.

## Livia's palace rooms show only her own things (live Jan 2 2027, offline version mm-split-37)

Livia didn't like Ronan's characters (baby Jambu, the troll, the astronaut and the rest) turning up in her palace rooms. The Things picker in the palace rooms and in her Make a scene comes from `LSCPROPS()` in `js/den.js`, which is now a keep-list: furniture (`fur_`), pictures whose names start with one of Livia's world prefixes (`LIVPFX`), and `prop_` pictures that aren't in `RONPROP` (the everyday props used only in Ronan's worlds). Ronan's new worlds need nothing. A new world for Livia with its own prefix needs adding to `LIVPFX`. Things already placed in a saved room still show there, and Livia can take them out with ❌. Ronan's Make a scene and Build a creature are unchanged.

## What they love: interests picker (live Jan 2 2027, offline version mm-split-37)

Kat asked for the game to follow each child's interests. Live on her yes. Grown-ups has "⭐ What <name> loves" (`openLikes()` at the end of `extras.js`), with 16 interests (`LIKES`) to tick. They're saved per player in `save.likes`.

- World list: `likesSort()` (called at the end of `openWorlds()` in `map.js`) moves worlds whose tags in `WTAGS` match to the top of each section, in their usual order otherwise, and adds a ⭐. No world is hidden. A new world needs an entry in `WTAGS`.
- Word games: `likeFirst()` puts words with a matching picture (`LIKEW`) first about 60% of the time in Sound it out and Build the word (Ronan), and `spxPick` in `story.js` prefers them for Livia's spelling challenges. Words only come from the sound being learned, so this only shows when such a word exists.

## Sounds level setting (live Jan 2 2027, offline version mm-split-38)

Kat asked for a way for a parent to place a child on sounds, so an older child doesn't start at s a t p. Live on her yes. Grown-ups has a "Sounds" dropdown (`SNDLV` in `games.js`, saved as `save.set.sndLv`, default `auto`). Picking a level other than Auto does two things:

- Creature worlds: `sndPlace()` moves the child to that step of Ronan's ladder (`save.rph2 = {s, w: 0}`) once, at the moment it's picked. After that the ladder moves on as usual. Going back to Auto keeps their place.
- Princess worlds: `phonPick()` (used by `phonGame`) swaps a level's sound lesson whose sound is in a skipped stage (`PSTAGE`) for the next sound, in stage order, that the child hasn't nailed (85% right first time, 3+ tries), taken from another princess level. Only the lesson game changes; the story's coloured words stay the level's own sound.

Auto changes nothing, so Livia's and Ronan's progress stays as it is. The grown-ups page also now uses the child's own name in the voice test and the Testing mode note, and neutral wording elsewhere.

## Ronan's golden levels cut back to one per world (test copy only, Jan 2 2027)

Kat said Ronan wasn't enjoying a whole extra world of golden levels, and a golden creature didn't feel like enough of a prize. In `preview/js/extras.js` each of the 10 worlds in `GOLDSET` now gets one golden level (the first creature in its list) instead of five. On the map (`preview/js/map.js`) there's no separate gold map any more: once the world is finished, a "✨ Golden level" button starts it straight away, and shows a tick once it's done. The other four golden creatures per world stay defined with `retired:1`, so any he already won still show in his Den, and unwon ones don't show as locked. His saved progress isn't changed; a world number past the end just counts as the golden level done. The golden level's prize may change once Kat picks a new reward.

## Brave mode (live since Jan 2 2027, offline version mm-split-39)

Kat asked for a Grown-ups setting that keeps out anything too scary for a child who frightens easily. Live on her yes, in `js/brave.js` (loaded last) plus a tick box in `grownPanel()` in `js/map.js`, and the same in the test copy. It is saved per player as `save.set.brave` (`'true'` or `'false'`, off by default), so nothing changes for a player until a grown-up ticks it. It changes nothing in saves, so unticking brings everything back. When it is on:

- Fierce creature forms are drawn as their baby picture, turned gold with sparkles (the `goldF` filter and `GOLDSPK` from `extras.js`) and made as big as the fierce form. That is every stage 3 and 4 in the families in `BRAVE_FAM`, the young forms in `BRAVE_YOUNG` that already show teeth, and Ice Age Giants' sabre3 and sabre4 (`BRAVE_SUB`). Their names read "Golden ..." (a getter on `SPECIES[sp].n`). `drawDino` is wrapped, so the Den, battles, story pictures, world thumbnails and rewards all follow. `gold_` rewards of those creatures use the same golden baby.
- End-of-world bosses (`BRAVE_STANDIN`: Magma Dragon, Bug Queen, Junk Golem, Toadstool Giant, Hyena Queen, Sabre King, King Stinkbottom, Slime King, plus Bone King and Trench Beast) show a golden baby from their own world until friendly boss paintings are added to `BRAVE_BOSSPIC` as `{boss: IMG key}`.
- Every battle runs as a friendly calling contest (`call:1`, as in Orangutan Jungle level 5), set just for that game and taken off again.
- `BRAVE_HIDE` worlds (Spooky Halloween, Ghost Dino Museum, Shadow Mountains, Deep Sea Dive, Mutant Dino Lab) are hidden from the world list (`braveWorlds()`, run after `likesSort()`).

A new world with a fierce top form needs its family added to `BRAVE_FAM`, and a new boss needs a `BRAVE_STANDIN` entry.

## Characters standing on the ground (test copy only, Jan 2 2027)
- Story scenes: `groundShade` in js/scenes.js draws a soft shadow under each standing picture. `GBASE` lists, per picture file (name without mm_ and .webp), how far in from the left and right its solid bottom is (in %), plus any empty space under it (in 1/1000 of the height). The shadow is sized to that base and sits mostly behind the feet. Made by measuring each picture's bottom 12% (alpha over 60, columns at least 60% solid). New pictures without a GBASE entry still get a shadow, just a plainer one; re-measure and add them when convenient.
- No shadows at all on backgrounds matched by `/^(robo_storm|robo_space|egypt_nile)$/` (sky, space, open water). Mark a picture `data-flat="1"` for no shadow, or `data-fly` on a nested svg to drop its own shadow.
- Livia's worn treasures in the worlds (`livSym` in js/core.js) are now placed exactly like the dress-up room (`accGeo`): shoes sit at FEET and peek out under the hem, two-piece capes keep their front and back layers.
- Egypt: new background `egypt_nile_bank` (mm_4f563de7a1.webp, a sandy front bank made from Kat's Nile and desert paintings) for pages where people stand by the Nile (p4, p5, r5). The sailing pages r1 to r4 show Kat's painted reed boat (`prop_boat`) on open water, with people standing inside it: `BOATF` in worlds/egypt.js draws the hull's front again over them. Old drawn floor patches removed in Egypt p1 and Greece gk4; the crystal fish in cv14 now swims in the lake.
- Test tool: preview/ground-check.html?kid=livia&worlds=egypt,sissi (add &cmp=1 for before and after, &line=1 for red lines at the shadows, &wear={...} to dress Livia). It changes no saves.
- Going live also needs mm_4f563de7a1.webp added to FILES in sw.js.

## Palace tables (live Jan 2 2027, offline version mm-split-40)

Kat painted five tables for Livia's palace rooms: `fur_table_tea`, `fur_table_banquet`, `fur_table_dressing`, `fur_table_marble` and `fur_table_flowers` in `PROPIMG` (`js/pictures.js`), right after `fur_table`. They're new furniture, not swaps: Livia's Things list (`LSCPROPS` in `js/den.js`) shows every `fur_` picture, so a new `fur_` painting needs only its `PROPIMG` line and its `sw.js` entry. Kat's originals are in the project's files under props/palace-tables.

## The Rose Castle (live since Jan 2 2027, offline version mm-split-42)

Livia's new world, built from Kat's 25 pictures and her plan, in the same pattern as the Snow Queen's Ice Palace. World key `rose`, save name `rsw`, code in `worlds/rose.js`. Live on Kat's yes. Guide Princess Rosalind (`rosalindS`, scene picture `rosalind`), pet the firefly (`rosefireflyS`, picture `firefly`, called "Firefly" in the sentence games), characters `rosebeast` (the Beast; not `beast`, which the game already uses), `prince_leo`, `rose_fairy` and `papa`. Backgrounds `rose_forest`, `rose_hall`, `rose_garden`, `rose_library`, `rose_mirror_room`, `rose_ballroom`; props `prop_rosetree`, `prop_rosetree_glow`, `prop_magicmirror`, `prop_rosebook`, `prop_watercan`, `prop_birdfeeder`, `prop_rosering`; map `rose_mapimg`.

- Levels and map stops: The Rose Forest, The Castle Hall, The Rose Garden, The Mirror Tower, The Rose Ball. Sounds igh, ea, ar, ow (cow), ce. Kat's five facts are word for word.
- Rewards in order: `acc_rosetiara`, `acc_roseslippers`, `acc_rosenecklace`, `acc_rosewings` (ACC in `js/dressup.js`, pictures in `DRESSIMG`) and the dress `rose` (`livP_rose` symbol, `FEET.rose`, hair recolouring uses the default mask like the Snow gown).
- Story rules from Kat: only her own names, nothing from films, the Beast gentle and silly-grumpy, a story about kindness. The Beast is Prince Leo after a flower spell from a magic book went wrong; a true friend's kindness undoes it at the ball.
- Livia's Things: `LIVPFX` in `js/den.js` now also keeps the six character pictures by exact name; `LSCBG` keeps `rose_` backgrounds. Brave mode needs nothing (no fierce forms, world not hidden).
- Build scripts and Kat's originals are in the project files under rose-world/ (`tools/port_rose.py CODE_DIR INDEX PICS_JSON ROSE_JS [SW_JS]` applies the whole world to live or test files; run it on the live files to go live, then copy `worlds/rose.js`, add the pictures to `sw.js` and bump `V`, which the script does when given `sw.js`).
