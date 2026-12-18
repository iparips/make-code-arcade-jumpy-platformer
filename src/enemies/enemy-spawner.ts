class EnemySpawner {
    constructor(private readonly flierAnimations: FlierAnimations) {
    }

    spawnEnemies(): void {
        this.spawnBumpers()
        this.spawnFliers()
    }

    private spawnBumpers(): void {
        tiles.getTilesByType(assets.tile`tile4`).forEach(location => {
            const bumper = sprites.create(EnemyImages.getBumperSprite(), SpriteKind.Bumper)
            tiles.placeOnTile(bumper, location)
            tiles.setTileAt(location, assets.tile`tile0`)
            bumper.ay = GameSettings.GRAVITY
            bumper.vx = EnemySpawner.buildRandomBumperSpeed()
        })
    }

    private spawnFliers(): void {
        tiles.getTilesByType(assets.tile`tile7`).forEach(location => {
            const flier = sprites.create(EnemyImages.getFlierSprite(), SpriteKind.Flier)
            tiles.placeOnTile(flier, location)
            tiles.setTileAt(location, assets.tile`tile0`)
            this.flierAnimations.attachTo(flier)
        })
    }

    private static buildRandomBumperSpeed(): number {
        if (Math.percentChance(50)) {
            return Math.randomRange(30, 60)
        }
        return Math.randomRange(-60, -30)
    }
}
