class ContactResolver {
    static resolveBumperContact(hero: Sprite, bumper: Sprite): void {
        if (ContactResolver.isStomp(hero, bumper)) {
            ContactResolver.stompBumper(hero, bumper)
        } else {
            ContactResolver.hurtHero(hero, GameSettings.INVINCIBILITY_PERIOD)
        }
        pause(GameSettings.INVINCIBILITY_PERIOD)
    }

    static resolveFlierContact(hero: Sprite): void {
        ContactResolver.hurtHero(hero, GameSettings.INVINCIBILITY_PERIOD * 1.5)
        pause(GameSettings.INVINCIBILITY_PERIOD * 1.5)
    }

    static collectCoin(coin: Sprite): void {
        coin.destroy(effects.trail, 250)
        coin.y += -3
        info.changeScoreBy(3)
        music.baDing.play()
    }

    private static isStomp(hero: Sprite, bumper: Sprite): boolean {
        return hero.vy > 0 && !(hero.isHittingTile(CollisionDirection.Bottom)) || hero.y < bumper.top
    }

    private static stompBumper(hero: Sprite, bumper: Sprite): void {
        bumper.destroy(effects.ashes, 250)
        bumper.vy = -50
        hero.vy = -2 * GameSettings.PIXELS_TO_METERS
        info.changeScoreBy(1)
        music.powerUp.play()
    }

    private static hurtHero(hero: Sprite, sayDuration: number): void {
        info.changeLifeBy(-1)
        hero.say("Ow!", sayDuration)
        music.powerDown.play()
    }
}
