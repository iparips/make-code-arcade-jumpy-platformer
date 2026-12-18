class Introduction {
    static give(): void {
        game.setDialogFrame(DialogImages.getFrame())
        game.setDialogCursor(DialogImages.getCursor())
        Introduction.showInstruction("Move with the left and right buttons.")
        Introduction.showInstruction("Jump with the up or A button.")
        Introduction.showInstruction("Double jump by pressing jump again.")
    }

    private static showInstruction(text: string): void {
        game.showLongText(text, DialogLayout.Bottom)
        music.baDing.play()
        info.changeScoreBy(1)
    }
}
