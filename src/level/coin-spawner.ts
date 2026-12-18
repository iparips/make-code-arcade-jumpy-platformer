class CoinSpawner {
    private readonly coinAnimation: animation.Animation

    constructor() {
        this.coinAnimation = animation.createAnimation(ActionKind.Walking, 200)
        CoinImages.getSpinFrames().forEach(frame => this.coinAnimation.addAnimationFrame(frame))
    }

    spawnCoins(): void {
        tiles.getTilesByType(assets.tile`tile5`).forEach(location => {
            const coin = sprites.create(CoinImages.getSprite(), SpriteKind.Coin)
            tiles.placeOnTile(coin, location)
            animation.attachAnimation(coin, this.coinAnimation)
            animation.setAction(coin, ActionKind.Walking)
            tiles.setTileAt(location, assets.tile`tile0`)
        })
    }
}
