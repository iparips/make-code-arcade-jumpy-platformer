class HeroAnimations {
    // There is no easy way to play an animation once and stop on its last frame,
    // so a jump repeats its last frame to hold it.
    static readonly JUMP_HOLD_REPEATS = 30

    static attachTo(hero: Sprite): void {
        HeroAnimations.attachAnimation(hero, HeroImages.getRunLeftFrames())
        HeroAnimations.attachAnimation(hero, HeroImages.getRunRightFrames())
        HeroAnimations.attachAnimation(hero, HeroImages.getIdleLeftFrames())
        HeroAnimations.attachAnimation(hero, HeroImages.getIdleRightFrames())
        HeroAnimations.attachAnimation(hero, HeroImages.getCrouchLeftFrames())
        HeroAnimations.attachAnimation(hero, HeroImages.getCrouchRightFrames())
        HeroAnimations.attachAnimation(hero, HeroAnimations.buildJumpFrames(
            HeroImages.getJumpLeftStartFrames(), HeroImages.getJumpLeftHoldFrame()))
        HeroAnimations.attachAnimation(hero, HeroAnimations.buildJumpFrames(
            HeroImages.getJumpRightStartFrames(), HeroImages.getJumpRightHoldFrame()))
    }

    private static attachAnimation(hero: Sprite, frames: Image[]): void {
        const heroAnimation = animation.createAnimation(ActionKind.Walking, 100)
        animation.attachAnimation(hero, heroAnimation)
        frames.forEach(frame => heroAnimation.addAnimationFrame(frame))
    }

    private static buildJumpFrames(startFrames: Image[], holdFrame: Image): Image[] {
        const frames = startFrames.slice(0)
        for (let index = 0; index < HeroAnimations.JUMP_HOLD_REPEATS; index++) {
            frames.push(holdFrame)
        }
        return frames
    }
}
