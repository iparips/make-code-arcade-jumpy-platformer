# Runtime

JumpyPlatformer.start (Game) runs top to bottom once, called from test.ts. It builds the objects, registers callbacks with the Arcade runtime, loads level 0 and shows the introduction. After that, the runtime drives everything: button events, sprite overlaps, and four per-frame update loops.

## Startup Order

1. HeroFactory.buildHero (Game) creates the hero with gravity, horizontal controls at 100 pixels per second, camera follow, 3 lives and a score of 0.
2. Sky.show (Game) sets the background, and HeroAnimations.attachTo (Game) gives the hero its eight animations.
3. JumpyPlatformer.start builds the controllers, spawners, loader and advancer, then registers the button and overlap handlers.
4. LevelAdvancer.loadCurrentLevel (Game) loads level 0.
5. Introduction.give (Game) shows three instruction dialogs. Each one awards a point.
6. JumpyPlatformer.start registers the four per-frame loops.

```mermaid
sequenceDiagram
    participant Main as JumpyPlatformer.start [Game]
    participant Advancer as LevelAdvancer [Game]
    participant Loader as LevelLoader [Game]
    participant Tilemaps as LevelTilemaps [Game]

    Main->>Advancer: loadCurrentLevel
    Advancer->>Loader: load
    Loader->>Loader: clearSprites
    Loader->>Tilemaps: setTilemapFor
    Loader->>Loader: populateLevel
```

Arrows: uses-relationship (client to supplier).

## Event Handlers

| Event                  | Handler                                                                       |
|------------------------|-------------------------------------------------------------------------------|
| up or A pressed        | HeroJumpController.jump: ground jump, or one double jump in the air           |
| down pressed           | HeroJumpController.fastFall: in the air, adds 80 to the hero's downward speed |
| hero overlaps a bumper | ContactResolver.resolveBumperContact: stomp or get hurt                       |
| hero overlaps a coin   | ContactResolver.collectCoin: destroy the coin, +3 score, chime                |
| hero overlaps a flier  | ContactResolver.resolveFlierContact: -1 life, then pause 900 ms               |
| hero overlaps tile1    | LevelAdvancer.advanceOrWin: +1 life, advance a level or win the game          |

All classes in the table are in the Game system. Each hurt handler ends with pause (Arcade). The pause blocks that handler, so it cannot fire again for the same contact until it ends. That pause is the whole invincibility mechanism.

## Per-Frame Loops

Four game.onUpdate (Arcade) callbacks run every frame, in registration order.

1. HeroJumpController.stopAtCeiling, then HeroAnimator.update (Game): stop upward speed on a ceiling hit, track which way the hero faces, and pick an animation.
2. FlierMover.steerFliers (Game): steer each flier, see [4-levels-and-entities.md](4-levels-and-entities.md).
3. HeroJumpController.resetDoubleJumpWhenGrounded (Game): allow a double jump again once the hero stands on a tile.
4. BumperMover.reverseAtWalls (Game): reverse a bumper with a new random speed when it hits a wall.

## Known Quirk: One Animation Action

Every animation is created with ActionKind.Walking, and every setAction call asks for ActionKind.Walking. The hero gets eight animations attached under that one action, so it cannot switch between run, idle, jump or crouch.

HeroAnimator.selectAction (Game) already chooses by state and facing, passing a left and a right action to selectForFacing. Fixing it means creating each animation in HeroAnimations (Game) with its own ActionKind, such as ActionKind.RunningLeft, and passing those values in selectAction.

## State

Three objects hold state across frames:

- HeroJumpController (Game) - whether the double jump is still available.
- HeroAnimator (Game) - which way the hero last faced.
- LevelProgressRepository (Game) - the current level.

Score and lives live in the info (Arcade) module.
