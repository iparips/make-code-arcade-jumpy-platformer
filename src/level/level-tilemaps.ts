class LevelTilemaps {
    static setTilemapFor(level: number): void {
        tiles.setTilemap(LevelTilemaps.getTilemaps()[level])
    }

    private static getTilemaps(): tiles.TileMapData[] {
        return [
            tilemap`level`,
            tilemap`level_0`,
            tilemap`level_1`,
            tilemap`level_2`,
            tilemap`level_3`,
            tilemap`level_4`,
            tilemap`level_5`,
            tilemap`level_6`
        ]
    }
}
