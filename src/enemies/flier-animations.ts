class FlierAnimations {
    private readonly flierFlying: animation.Animation
    private readonly flierIdle: animation.Animation

    constructor() {
        this.flierFlying = FlierAnimations.buildAnimation(EnemyImages.getFlierFlyingFrames())
        this.flierIdle = FlierAnimations.buildAnimation(EnemyImages.getFlierIdleFrames())
    }

    attachTo(flier: Sprite): void {
        animation.attachAnimation(flier, this.flierFlying)
        animation.attachAnimation(flier, this.flierIdle)
    }

    private static buildAnimation(frames: Image[]): animation.Animation {
        const flierAnimation = animation.createAnimation(ActionKind.Walking, 100)
        frames.forEach(frame => flierAnimation.addAnimationFrame(frame))
        return flierAnimation
    }
}
