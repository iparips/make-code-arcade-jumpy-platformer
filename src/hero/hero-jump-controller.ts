class HeroJumpController {
    private canDoubleJump = false

    constructor(private readonly hero: Sprite) {
    }

    jump(): void {
        // else if: either fell off a ledge, or double jumping
        if (this.hero.isHittingTile(CollisionDirection.Bottom)) {
            this.hero.vy = -4 * GameSettings.PIXELS_TO_METERS
        } else if (this.canDoubleJump) {
            this.doubleJump()
        }
    }

    fastFall(): void {
        if (!(this.hero.isHittingTile(CollisionDirection.Bottom))) {
            this.hero.vy += 80
        }
    }

    stopAtCeiling(): void {
        if (this.hero.isHittingTile(CollisionDirection.Top)) {
            this.hero.vy = 0
        }
    }

    resetDoubleJumpWhenGrounded(): void {
        if (this.hero.isHittingTile(CollisionDirection.Bottom)) {
            this.canDoubleJump = true
        }
    }

    private doubleJump(): void {
        let doubleJumpSpeed = -3 * GameSettings.PIXELS_TO_METERS
        if (this.isGoodDoubleJump()) {
            doubleJumpSpeed = -4.5 * GameSettings.PIXELS_TO_METERS
            this.hero.startEffect(effects.trail, 500)
            scene.cameraShake(2, 250)
        }
        this.hero.vy = doubleJumpSpeed
        this.canDoubleJump = false
    }

    private isGoodDoubleJump(): boolean {
        return this.hero.vy >= -40
    }
}
