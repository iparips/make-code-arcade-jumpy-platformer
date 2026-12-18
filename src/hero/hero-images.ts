class HeroImages {
    static getSprite(): Image {
        return img`
            . . . . . . . . . . . . . . . .
            . . . f f f f f f f f f f . . .
            . . f e e e e e e e e e e f . .
            . f e e e e e e e e e e e e f .
            . f d e e d d d d d d d d d f .
            . f d e d d f d d d d f d d f .
            . f e d d d f d d d d f d d f .
            . . f d d d f d d d d f d d f .
            . . f d d d d d d d d d d d f .
            . . f b a c c c c c c c c a f .
            . . f d d d c c c c c c d d f .
            . . f d d f f f b b f f f d f .
            . . f b a a a a a a a a a f . .
            . . . f b a a f f b a a f . . .
            . . . f b a a f f b a a f . . .
            . . . . f f f . . f f f . . . .
        `
    }

    static getRunLeftFrames(): Image[] {
        return [
            img`
                . . . . . . . . . . . . . . . .
                . . . f f f f f f f . . . . . .
                . . f e e e e e e e f . . . . .
                . f e e e e e e e e e f . . . .
                . f d d d d e d d e e f . . . .
                . f d d f d d e d e e f . . . .
                . f d d f d d d e e e f . . . .
                . f d d f d d d d d d f . . . .
                . f d d d d d d d d d f . . . .
                . . f c c c a a c c b f . . . .
                . . f c c d d d c c b f . . . .
                . . f b f f d d f f f f . . . .
                . . f a a a a a a a b f . . . .
                . . . f a a a a b f f . . . . .
                . . . f a a a a b f . . . . . .
                . . . . f f f f f . . . . . . .
            `,
            img`
                . . . . . . . . . . . . . . . .
                . . . . . . . . . . . . . . . .
                . . . f f f f f f f . . . . . .
                . . f e e e e e e e f . . . . .
                . f e e e e e e e e e f . . . .
                . f d d d d e d d e e f . . . .
                . f d d f d d e d e e f . . . .
                . f d d f d d d e e e f . . . .
                . f d d f d d d d d d f . . . .
                . f d d d d d d d d d f . . . .
                . . f c c c c a a c b f . . . .
                . . f c c c c d d c b f . . . .
                . . f b f f d d d f f f f . . .
                . . f a a a a a a a a b f f . .
                . . . f a a b f f a a a f f . .
                . . . . f f f . f f f f f . . .
            `,
            img`
                . . . . . . . . . . . . . . . .
                . . . f f f f f f f . . . . . .
                . . f e e e e e e e f . . . . .
                . f e e e e e e e e e f . . . .
                . f d d d d e d d e e f . . . .
                . f d d f d d e d e e f . . . .
                . f d d f d d d e e e f . . . .
                . f d d f d d d d d d f . . . .
                . f d d d d d d d d d f . . . .
                . . f c c c a a c c b f . . . .
                . . f c c d d d c c b f . . . .
                . . f b f f d d f f f f . . . .
                . . f a a a a a a a b f . . . .
                . . . f a a a a b f f . . . . .
                . . . f a a a a b f . . . . . .
                . . . . f f f f f . . . . . . .
            `,
            img`
                . . . . . . . . . . . . . . . .
                . . . . . . . . . . . . . . . .
                . . . f f f f f f f . . . . . .
                . . f e e e e e e e f . . . . .
                . f e e e e e e e e e f . . . .
                . f d d d d e d d e e f . . . .
                . f d d f d d e d e e f . . . .
                . f d d f d d d e e e f . . . .
                . f d d f d d d d d d f . . . .
                . f d d d d d d d d d f . . . .
                . . f c a a c c c c b f . . . .
                . f d d d b c c c c b f . . . .
                f f f d d f f f f f f f . . . .
                f f f a a a a a a a b f . . . .
                . f a a b f a a b f f . . . . .
                . f f f f . f f f . . . . . . .
            `
        ]
    }

    static getRunRightFrames(): Image[] {
        return [
            img`
                . . . . . . . . . . . . . . . .
                . . . . . . f f f f f f f . . .
                . . . . . f e e e e e e e f . .
                . . . . f e e e e e e e e e f .
                . . . . f e e d d e d d d d f .
                . . . . f e e d e d d f d d f .
                . . . . f e e e d d d f d d f .
                . . . . f d d d d d d f d d f .
                . . . . f d d d d d d d d d f .
                . . . . f b c c a a c c c f . .
                . . . . f b c c d d d c c f . .
                . . . . f f f f d d f f b f . .
                . . . . f b a a a a a a a f . .
                . . . . . f f b a a a a f . . .
                . . . . . . f b a a a a f . . .
                . . . . . . . f f f f f . . . .
            `,
            img`
                . . . . . . . . . . . . . . . .
                . . . . . . . . . . . . . . . .
                . . . . . . f f f f f f f . . .
                . . . . . f e e e e e e e f . .
                . . . . f e e e e e e e e e f .
                . . . . f e e d d e d d d d f .
                . . . . f e e d e d d f d d f .
                . . . . f e e e d d d f d d f .
                . . . . f d d d d d d f d d f .
                . . . . f d d d d d d d d d f .
                . . . . f b c a a c c c c f . .
                . . . . f b c d d c c c c f . .
                . . . f f f f d d d f f b f . .
                . . f f b a a a a a a a a f . .
                . . f f a a a f f b a a f . . .
                . . . f f f f . . f f f . . . .
            `,
            img`
                . . . . . . . . . . . . . . . .
                . . . . . . f f f f f f f . . .
                . . . . . f e e e e e e e f . .
                . . . . f e e e e e e e e e f .
                . . . . f e e d d e d d d d f .
                . . . . f e e d e d d f d d f .
                . . . . f e e e d d d f d d f .
                . . . . f d d d d d d f d d f .
                . . . . f d d d d d d d d d f .
                . . . . f b c c a a c c c f . .
                . . . . f b c c d d d c c f . .
                . . . . f f f f d d f f b f . .
                . . . . f b a a a a a a a f . .
                . . . . . f f b a a a a f . . .
                . . . . . . f b a a a a f . . .
                . . . . . . . f f f f f . . . .
            `,
            img`
                . . . . . . . . . . . . . . . .
                . . . . . . . . . . . . . . . .
                . . . . . . f f f f f f f . . .
                . . . . . f e e e e e e e f . .
                . . . . f e e e e e e e e e f .
                . . . . f e e d d e d d d d f .
                . . . . f e e d e d d f d d f .
                . . . . f e e e d d d f d d f .
                . . . . f d d d d d d f d d f .
                . . . . f d d d d d d d d d f .
                . . . . f b c c c c a a c f . .
                . . . . f b c c c c b d d d f .
                . . . . f f f f f f f d d f f f
                . . . . f b a a a a a a a f f f
                . . . . . f f b a a f b a a f .
                . . . . . . . f f f . f f f . .
            `
        ]
    }

    static getIdleLeftFrames(): Image[] {
        return [
            img`
                . . . . . . . . . . . . . . . .
                . . . f f f f f f f f f f . . .
                . . f e e e e e e e e e e f . .
                . f e e e e e e e e e e e e f .
                . f d d d d d d d d d e e d f .
                . f d d f d d d d f d d e d f .
                . f d d f d d d d f d d d e f .
                . f d d f d d d d f d d d f . .
                . f d d d d d d d d d d d f . .
                . f a c c c c c c c c a b f . .
                . f d d c c c c c c d d d f . .
                . f d f f f b b f f f d d f . .
                . . f a a a a a a a a a b f . .
                . . . f a a b f f a a b f . . .
                . . . f a a b f f a a b f . . .
                . . . . f f f . . f f f . . . .
            `
        ]
    }

    static getIdleRightFrames(): Image[] {
        return [
            img`
                . . . . . . . . . . . . . . . .
                . . . f f f f f f f f f f . . .
                . . f e e e e e e e e e e f . .
                . f e e e e e e e e e e e e f .
                . f d e e d d d d d d d d d f .
                . f d e d d f d d d d f d d f .
                . f e d d d f d d d d f d d f .
                . . f d d d f d d d d f d d f .
                . . f d d d d d d d d d d d f .
                . . f b a c c c c c c c c a f .
                . . f d d d c c c c c c d d f .
                . . f d d f f f b b f f f d f .
                . . f b a a a a a a a a a f . .
                . . . f b a a f f b a a f . . .
                . . . f b a a f f b a a f . . .
                . . . . f f f . . f f f . . . .
            `
        ]
    }

    static getCrouchLeftFrames(): Image[] {
        return [
            img`
                . . . . . . . . . . . . . . . .
                . . . . . . . . . . . . . . . .
                . . . . . . . . . . . . . . . .
                . . . f f f f f f f f f f . . .
                . . f e e e e e e e e e e f . .
                . f e e e e e e e e e e e e f .
                . f d d d d d d d d d e e d f .
                . f d d f d d d d f d d e d f .
                . f d d f d d d d f d d d e f .
                . f d d f d d d d f d d d f . .
                . f d d d d d d d d d d d f . .
                . f a c c c c c c c c a b f . .
                . f d c c c c c c c c c d d f .
                f d d f f f b b f f f f d d f .
                . f f a a a a a a a a a b f . .
                . . . f f f f . f f f f f . . .
            `
        ]
    }

    static getCrouchRightFrames(): Image[] {
        return [
            img`
                . . . . . . . . . . . . . . . .
                . . . . . . . . . . . . . . . .
                . . . . . . . . . . . . . . . .
                . . . f f f f f f f f f f . . .
                . . f e e e e e e e e e e f . .
                . f e e e e e e e e e e e e f .
                . f d e e d d d d d d d d d f .
                . f d e d d f d d d d f d d f .
                . f e d d d f d d d d f d d f .
                . . f d d d f d d d d f d d f .
                . . f d d d d d d d d d d d f .
                . . f b a c c c c c c c c a f .
                . f d d c c c c c c c c c d f .
                . f d d f f f f b b f f f d d f
                . . f b a a a a a a a a a f f .
                . . . f f f f f . f f f f . . .
            `
        ]
    }

    static getJumpLeftStartFrames(): Image[] {
        return [
            img`
                . . . . . . . . . . . . . . . .
                . . . f f f f f f f f f f . . .
                . . f e e e e e e e e e e f . .
                . f e e e e e e e e e e e e f .
                . f d d d d d d d d d e e d f .
                . f d d f d d d d f d d e d f .
                . f d d f d d d d f d d d e f .
                . f d d f d d d d f d d d f . .
                . f d d d d d d d d d d d f . .
                . f a c c c c c c c c a b f . .
                . f d d c c c c c c d d d f . .
                . f d f f f b b f f f d d f . .
                . . f a a a a a a a a a b f . .
                . . . f a a b f f a a b f . . .
                . . . f a a b f f a a b f . . .
                . . . . f f f . . f f f . . . .
            `,
            img`
                . . . . . . . . . . . . . . . .
                . . . f f f f f f f f f f . . .
                . . f e e e e e e e e e e f . .
                . f e e e e e e e e e e e e f .
                . f d d d d d d d d d e e d f .
                . f d d f d d d d f d d e d f .
                . f d d f d d d d f d d d e f .
                . f d d f d d d d f d d d f . .
                . f d d d d d d d d d d d f . .
                . f a c c c c c c c c a b f . .
                . f d d c c c c c c d d d f . .
                . f d f f f b b f f f d d f . .
                . . f a a a a a a a a a b f . .
                . . . f a a b f f a a b f . . .
                . . . . f f f . . f f f . . . .
                . . . . . . . . . . . . . . . .
            `
        ]
    }

    static getJumpLeftHoldFrame(): Image {
        return img`
            . . . . . . . . . . . . . . . .
            . . . f f f f f f f f f f . . .
            . . f e e e e e e e e e e f . .
            . f e e e e e e e e e e e e f .
            . f d d d d d d d d d e e d f .
            . f d d f d d d d f d d e d f .
            . f d d f d d d d f d d d e f .
            . f d d f d d d d f d d d f . .
            . f d d d d d d d d d d d f f .
            . d a b c c c c c c c c b a d .
            . d a c c c c c c c c c c a d .
            . f f f f f b b f f f f f f f .
            . . f a a a a a a a a a b f . .
            . . . f a a b f f a a b f . . .
            . . . . f f f . . f f f . . . .
            . . . . . . . . . . . . . . . .
        `
    }

    static getJumpRightStartFrames(): Image[] {
        return [
            img`
                . . . . . . . . . . . . . . . .
                . . . f f f f f f f f f f . . .
                . . f e e e e e e e e e e f . .
                . f e e e e e e e e e e e e f .
                . f d e e d d d d d d d d d f .
                . f d e d d f d d d d f d d f .
                . f e d d d f d d d d f d d f .
                . . f d d d f d d d d f d d f .
                . . f d d d d d d d d d d d f .
                . . f b a c c c c c c c c a f .
                . . f d d d c c c c c c d d f .
                . . f d d f f f b b f f f d f .
                . . f b a a a a a a a a a f . .
                . . . f b a a f f b a a f . . .
                . . . f b a a f f b a a f . . .
                . . . . f f f . . f f f . . . .
            `,
            img`
                . . . . . . . . . . . . . . . .
                . . . f f f f f f f f f f . . .
                . . f e e e e e e e e e e f . .
                . f e e e e e e e e e e e e f .
                . f d e e d d d d d d d d d f .
                . f d e d d f d d d d f d d f .
                . f e d d d f d d d d f d d f .
                . . f d d d f d d d d f d d f .
                . . f d d d d d d d d d d d f .
                . . f b a c c c c c c c c a f .
                . . f d d d c c c c c c d d f .
                . . f d d f f f b b f f f d f .
                . . f b a a a a a a a a a f . .
                . . . f b a a f f b a a f . . .
                . . . . f f f . . f f f . . . .
                . . . . . . . . . . . . . . . .
            `
        ]
    }

    static getJumpRightHoldFrame(): Image {
        return img`
            . . . . . . . . . . . . . . . .
            . . . f f f f f f f f f f . . .
            . . f e e e e e e e e e e f . .
            . f e e e e e e e e e e e e f .
            . f d e e d d d d d d d d d f .
            . f d e d d f d d d d f d d f .
            . f e d d d f d d d d f d d f .
            . . f d d d f d d d d f d d f .
            . f f d d d d d d d d d d d f .
            . d a b c c c c c c c c b a d .
            . d a c c c c c c c c c c a d .
            . f f f f f f f b b f f f f f .
            . . f b a a a a a a a a a f . .
            . . . f b a a f f b a a f . . .
            . . . . f f f . . f f f . . . .
            . . . . . . . . . . . . . . . .
        `
    }
}
