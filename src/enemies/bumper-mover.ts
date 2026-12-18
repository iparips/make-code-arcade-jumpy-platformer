class BumperMover {
    static reverseAtWalls(): void {
        sprites.allOfKind(SpriteKind.Bumper).forEach(bumper => BumperMover.reverseAtWall(bumper))
    }

    private static reverseAtWall(bumper: Sprite): void {
        if (bumper.isHittingTile(CollisionDirection.Left)) {
            bumper.vx = Math.randomRange(30, 60)
        } else if (bumper.isHittingTile(CollisionDirection.Right)) {
            bumper.vx = Math.randomRange(-60, -30)
        }
    }
}
