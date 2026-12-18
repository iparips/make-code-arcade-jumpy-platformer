class FlierMover {
    constructor(private readonly hero: Sprite) {
    }

    steerFliers(): void {
        sprites.allOfKind(SpriteKind.Flier).forEach(flier => this.steerFlier(flier))
    }

    private steerFlier(flier: Sprite): void {
        if (Math.abs(flier.x - this.hero.x) < 60) {
            this.steerHorizontallyTowardsHero(flier)
            this.steerVerticallyTowardsHero(flier)
        } else {
            flier.vy = -20
            flier.vx = 0
        }
        animation.setAction(flier, ActionKind.Walking)
    }

    private steerHorizontallyTowardsHero(flier: Sprite): void {
        if (flier.x - this.hero.x < -5) {
            flier.vx = 25
        } else if (flier.x - this.hero.x > 5) {
            flier.vx = -25
        }
    }

    private steerVerticallyTowardsHero(flier: Sprite): void {
        if (flier.y - this.hero.y < -5) {
            flier.vy = 25
        } else if (flier.y - this.hero.y > 5) {
            flier.vy = -25
        }
    }
}
