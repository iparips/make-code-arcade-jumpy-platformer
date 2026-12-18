# Levels And Entities

Levels are tilemaps drawn in the MakeCode tilemap editor. Marker tiles in each map say where the hero, enemies and coins appear; the code turns markers into sprites at load time.

## Loading A Level

LevelLoader.load (Game) takes a level index and does three things.

1. It destroys every bumper, coin, goal and flier left from the previous level.
2. LevelTilemaps.setTilemapFor (Game) picks the tilemap by index, from tilemap`level` for level 0 to tilemap`level_6` for level 7.
3. It starts the cloud screen effect, moves the hero to the first tile6, then calls EnemySpawner.spawnEnemies and CoinSpawner.spawnCoins (Game).

Each spawner scans for its marker tile, creates a sprite on every match, and repaints the marker with tile0. The tile roles are listed in [2-vocabulary.md](2-vocabulary.md).

Adding a level needs three changes: draw the tilemap, append it to the list in LevelTilemaps (Game), and raise GameSettings.LEVEL_COUNT (Game).

## Finishing A Level

Touching tile1 runs LevelAdvancer.advanceOrWin (Game). It adds a life and advances LevelProgressRepository (Game). If another level remains, a splash shows and the next level loads. Otherwise the game ends in a win, with confetti.

Lives and score carry over between levels. The game ends in a loss when lives reach 0, through the info (Arcade) module's default behaviour.

## Bumper

A ground enemy spawned on tile4.

- Spawns with gravity and a random horizontal speed of 30 to 60 pixels per second, in a random direction.
- On hitting a wall, it turns round with a new random speed in that range.
- Stomp: if the hero is falling and not standing on a tile, or is above the bumper's top edge, the bumper is destroyed. The hero bounces up at 60 pixels per second and scores 1.
- Otherwise the hero loses a life, says "Ow!" and pauses for 600 ms.

## Flier

A flying enemy spawned on tile7. It ignores gravity and cannot be stomped.

- When the hero is within 60 pixels horizontally, the flier steers towards it at 25 pixels per second on each axis. A 5-pixel dead zone per axis stops it jittering when aligned.
- Otherwise it drifts upwards at 20 pixels per second and stops moving sideways.
- Touching it costs a life and pauses that handler for 900 ms, one and a half times the invincibility period.

## Coin

A spinning pickup spawned on tile5 by CoinSpawner (Game). Touching it destroys it with a trail effect and scores 3. Coins do not move.

## Jumping

HeroJumpController.jump (Game) runs on up or A.

| Hero state                      | Result                                                          |
|---------------------------------|-----------------------------------------------------------------|
| Standing on a tile              | Jump at 120 pixels per second                                   |
| In the air, double jump unused  | Jump at 90 pixels per second, and use up the double jump        |
| As above, vertical speed >= -40 | Good double jump: 135 pixels per second, trail and camera shake |
| In the air, double jump used    | Nothing                                                         |

Walking off a ledge leaves the double jump unused, so the hero gets one mid-air jump.
