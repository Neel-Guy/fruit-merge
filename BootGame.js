class BootGame extends Phaser.Scene {
    constructor() {
        super("bootGame");
    }


    preload() {
        // preload all media for the game Project

        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        //  Load sprite sheet generated with TexturePacker
        this.load.atlas('sheet', 'assets/spritesheet.png', 'assets/spritesheet.json');

        //  Load body shapes from JSON file generated using PhysicsEditor
        this.load.json('shapes', 'assets/shapes.json');
    }

    create() {
        this.scene.start("gameLoop");
    }
}