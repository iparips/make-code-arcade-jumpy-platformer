class LevelLoader {
    constructor(
        private readonly hero: Sprite,
        private readonly enemySpawner: EnemySpawner,
        private readonly coinSpawner: CoinSpawner
    ) {
    }

    load(level: number): void {
        LevelLoader.clearSprites()
        LevelTilemaps.setTilemapFor(level)
        this.populateLevel()
    }

    private static clearSprites(): void {
        [SpriteKind.Bumper, SpriteKind.Coin, SpriteKind.Goal, SpriteKind.Flier].forEach(kind =>
            sprites.allOfKind(kind).forEach(sprite => sprite.destroy()))
    }

    private populateLevel(): void {
        effects.clouds.startScreenEffect()
        const playerStartLocation = tiles.getTilesByType(assets.tile`tile6`)[0]
        tiles.placeOnTile(this.hero, playerStartLocation)
        tiles.setTileAt(playerStartLocation, assets.tile`tile0`)
        this.enemySpawner.spawnEnemies()
        this.coinSpawner.spawnCoins()
    }
}
