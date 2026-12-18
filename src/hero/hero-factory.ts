class HeroFactory {
    static buildHero(): Sprite {
        const hero = sprites.create(HeroImages.getSprite(), SpriteKind.Player)
        hero.ay = GameSettings.GRAVITY
        scene.cameraFollowSprite(hero)
        controller.moveSprite(hero, 100, 0)
        hero.z = 5
        info.setLife(3)
        info.setScore(0)
        return hero
    }
}
