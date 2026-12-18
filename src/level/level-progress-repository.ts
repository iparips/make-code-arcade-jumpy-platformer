// Holds which level the hero is on, for the whole game.
class LevelProgressRepository {
    private currentLevel = 0

    constructor() {
    }

    getCurrentLevel(): number {
        return this.currentLevel
    }

    advance(): void {
        this.currentLevel += 1
    }

    hasNextLevel(): boolean {
        return this.currentLevel != GameSettings.LEVEL_COUNT
    }
}
