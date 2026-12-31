# Map-magic

The Magic Map: a storybook learning game for Livia and Ronan, played on the iPad.

## Where things live

- `Index.html.html` is the page itself: the screens, buttons and shared drawings. It loads the files below in order.
- `css/style.css` holds all the colours, sizes and layout.
- `worlds/` holds one file per world (its levels, story pages, pictures and map). To change a world, edit only its file.
- `js/` holds the parts every world shares:
  - `pictures.js`: the lists of picture files
  - `core.js`: start-up, saved progress, sounds, voices and players
  - `scenes.js`: backgrounds and scene helpers
  - `games.js`, `story.js`, `battle-game.js`: the mini-games and the story pages
  - `creatures.js`: dinosaurs and other creatures
  - `map.js`: the list of worlds, the world picker and the level map
  - `den.js`, `dressup.js`, `corner.js`: the Dino Den, the dress-up room and the treasure games corner
  - `progress.js`, `extras.js`: progress tracking, the grown-ups page, bonus levels and extra games
- `sw.js` keeps the game working without internet. When you add a new code file, add it to the `SPLIT` list there and change `V`.

All files share one set of names, so the order in `Index.html.html` matters: a file can use things from files above it. Saved progress is kept in the browser under the `lw.` names and is not affected by how the files are split.
