class JumpyPlatformer {
    static start(): void {
        const hero = HeroFactory.buildHero()
        Sky.show()
        HeroAnimations.attachTo(hero)

        const jumpController = new HeroJumpController(hero)
        const heroAnimator = new HeroAnimator(hero)
        const flierMover = new FlierMover(hero)
        const levelLoader = new LevelLoader(hero, new EnemySpawner(new FlierAnimations()), new CoinSpawner())
        const levelAdvancer = new LevelAdvancer(new LevelProgressRepository(), levelLoader)

        controller.up.onEvent(ControllerButtonEvent.Pressed, () => jumpController.jump())
        controller.A.onEvent(ControllerButtonEvent.Pressed, () => jumpController.jump())
        controller.down.onEvent(ControllerButtonEvent.Pressed, () => jumpController.fastFall())
        sprites.onOverlap(SpriteKind.Player, SpriteKind.Bumper, (sprite, otherSprite) =>
            ContactResolver.resolveBumperContact(sprite, otherSprite))
        sprites.onOverlap(SpriteKind.Player, SpriteKind.Coin, (sprite, otherSprite) =>
            ContactResolver.collectCoin(otherSprite))
        sprites.onOverlap(SpriteKind.Player, SpriteKind.Flier, (sprite, otherSprite) =>
            ContactResolver.resolveFlierContact(sprite))
        scene.onOverlapTile(SpriteKind.Player, assets.tile`tile1`, (sprite, location) =>
            levelAdvancer.advanceOrWin())

        levelAdvancer.loadCurrentLevel()
        Introduction.give()

        game.onUpdate(() => {
            jumpController.stopAtCeiling()
            heroAnimator.update()
        })
        game.onUpdate(() => flierMover.steerFliers())
        game.onUpdate(() => jumpController.resetDoubleJumpWhenGrounded())
        game.onUpdate(() => BumperMover.reverseAtWalls())
    }
}
