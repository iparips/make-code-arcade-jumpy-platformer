# Vocabulary

The words the code under src/ settles on. Use them when naming anything new.

## Sprites

| Term   | Sprite kind | Meaning                                                            |
|--------|-------------|--------------------------------------------------------------------|
| hero   | Player      | The one player sprite, held in the global hero                     |
| bumper | Bumper      | Ground enemy that walks, turns at walls and can be stomped         |
| flier  | Flier       | Flying enemy that chases the hero when close and cannot be stomped |
| coin   | Coin        | Spinning pickup worth 3 points, spawned by CoinSpawner             |
| goal   | Goal        | Declared and cleared between levels, but never created             |

Bumper, Goal, Coin and Flier are custom kinds made with SpriteKind.create (Arcade). Player is built in.

## Tile Roles

A level marks where things go by painting marker tiles. On load, the code spawns a sprite on each marker and repaints it with tile0, so markers never show.

| Tile  | Role                                               |
|-------|----------------------------------------------------|
| tile0 | Empty: replaces every marker after spawning        |
| tile1 | Level exit: touching it advances to the next level |
| tile2 | Terrain art, not named in code                     |
| tile3 | Terrain art, not named in code                     |
| tile4 | Bumper spawn                                       |
| tile5 | Coin spawn                                         |
| tile6 | Hero start: the first one found is used            |
| tile7 | Flier spawn                                        |

## Physics And Timing

These are static fields on GameSettings (Game).

- PIXELS_TO_METERS - 30. The scale that turns metre-like numbers into pixels, so a jump of 4 means 120 pixels per second.
- GRAVITY - 9.81 times PIXELS_TO_METERS, about 294 pixels per second squared. Applied to the hero and every bumper as vertical acceleration.
- INVINCIBILITY_PERIOD - 600 ms. The pause after the hero is hit, so one enemy cannot drain several lives in one contact.
- double jump - a second jump in mid-air, allowed once until the hero lands.
- good double jump - a double jump pressed while the hero is still rising slowly or falling. It is stronger and adds a trail and a camera shake.

## Levels

- level - an index from 0 to 7 held in LevelProgressRepository (Game). GameSettings.LEVEL_COUNT is 8.
- tilemap names - level 0 loads tilemap`level`, level N loads tilemap`level_(N-1)`. The list lives in LevelTilemaps (Game).

## Animation Actions

ActionKind lists twelve actions, such as RunningLeft and JumpingRight. The code creates and sets every animation with ActionKind.Walking only. See [3-runtime.md](3-runtime.md) for what that does to the hero.
