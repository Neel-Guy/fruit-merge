class Example extends Phaser.Scene {
    preload() {
        // this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        //  Load sprite sheet generated with TexturePacker
        this.load.atlas('sheet', 'assets/spritesheet.png', 'assets/spritesheet.json');

        //  Load body shapes from JSON file generated using PhysicsEditor
        this.load.json('shapes', 'assets/shapes.json');
    }

    create() {
        this.matter.world.setBounds(0, 0, 600, 800);

        const shapes = this.cache.json.get('shapes');

        this.add.image(0, 0, 'sheet', 'background.png').setOrigin(0, 0);

        const ground = this.matter.add.sprite(0, 0, 'sheet', 'ground.png', { shape: shapes.ground });

        this.matter.alignBody(ground, 300, 800, Phaser.Display.Align.BOTTOM_CENTER);

        const fruits = [{
            sprite: 'watermelon.png',
            shape: "watermelon",
        },
        {
            sprite: 'mango.png',
            shape: "mango",
        },
        {
            sprite: 'orange.png',
            shape: "orange",
        },
        {
            sprite: 'strawberry.png',
            shape: "strawberry",
        },
        ]

        this.fruitsCategory = this.matter.world.nextCategory();

        this.input.on('pointerdown', function (pointer) {
            const fruit = Phaser.Utils.Array.GetRandom(fruits);
            this.matter.add.image(pointer.x, pointer.y, 'sheet', fruit.sprite, { shape: shapes[fruit.shape] }).setCollisionCategory(this.fruitsCategory);
            
        }, this)

        this.matter.world.on('collisionstart', (event, bodyA, bodyB ) => {
            console.log("BodyA",bodyA)
            // Defensive: check both gameObjects and both are still active in world
            if (
                bodyA.gameObject &&
                bodyB.gameObject &&
                bodyA.gameObject.body.collisionFilter.category === this.fruitsCategory &&
                bodyB.gameObject.body.collisionFilter.category === this.fruitsCategory
            ) {
                console.log("Hello");
            }

        });

    }
}

/*
 *  This example show how to load complex shapes created with PhysicsEditor (https://www.codeandweb.com/physicseditor)
 */

const config = {
    type: Phaser.AUTO,
    parent: 'phaser-example',
    width: 600,
    height: 800,
    scene: Example,
    physics: {
        default: 'matter',
        matter: {
            debug: true
        }
    }
};

const game = new Phaser.Game(config);