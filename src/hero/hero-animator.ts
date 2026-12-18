class HeroAnimator {
    private heroFacingLeft = false

    constructor(private readonly hero: Sprite) {
    }

    update(): void {
        this.updateFacing()
        animation.setAction(this.hero, this.selectAction())
    }

    private updateFacing(): void {
        if (this.hero.vx < 0) {
            this.heroFacingLeft = true
        } else if (this.hero.vx > 0) {
            this.heroFacingLeft = false
        }
    }

    private selectAction(): ActionKind {
        if (controller.down.isPressed()) {
            return this.selectForFacing(ActionKind.Walking, ActionKind.Walking)
        } else if (this.isAirborne()) {
            return this.selectForFacing(ActionKind.Walking, ActionKind.Walking)
        } else if (this.hero.vx < 0) {
            return ActionKind.Walking
        } else if (this.hero.vx > 0) {
            return ActionKind.Walking
        }
        return this.selectForFacing(ActionKind.Walking, ActionKind.Walking)
    }

    private selectForFacing(left: ActionKind, right: ActionKind): ActionKind {
        return this.heroFacingLeft ? left : right
    }

    private isAirborne(): boolean {
        return this.hero.vy < 20 && !(this.hero.isHittingTile(CollisionDirection.Bottom))
    }
}
