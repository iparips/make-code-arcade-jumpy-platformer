class LevelAdvancer {
    constructor(
        private readonly levelProgressRepository: LevelProgressRepository,
        private readonly levelLoader: LevelLoader
    ) {
    }

    loadCurrentLevel(): void {
        this.levelLoader.load(this.levelProgressRepository.getCurrentLevel())
    }

    advanceOrWin(): void {
        info.changeLifeBy(1)
        this.levelProgressRepository.advance()
        if (this.levelProgressRepository.hasNextLevel()) {
            game.splash("Next level unlocked!")
            this.loadCurrentLevel()
        } else {
            game.setGameOverEffect(true, effects.confetti)
            game.gameOver(true)
        }
    }
}
