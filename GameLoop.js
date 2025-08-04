class GameLoop extends Phaser.Scene {
    constructor() {
        super("gameLoop");
    }
    create() {
        this.fruitsSequence = [];
        this.matter.world.setBounds(0, 0, 600, 800);

        this.shapes = this.cache.json.get('shapes');

        this.add.image(0, 0, 'sheet', 'background.png').setOrigin(0, 0);

        const ground = this.matter.add.sprite(0, 0, 'sheet', 'ground.png', { shape: this.shapes.ground });

        this.matter.alignBody(ground, 300, 800, Phaser.Display.Align.BOTTOM_CENTER);

        this.fruits = [
            {
                sprite: 'strawberry.png',
                shape: "strawberry",
            },
            {
                sprite: 'orange.png',
                shape: "orange",
            },
            {
                sprite: 'mango.png',
                shape: "mango",
            },
            {
                sprite: 'watermelon.png',
                shape: "watermelon",
            }
        ]

        this.fruitsCategory = this.matter.world.nextCategory();

        this.randomFruitSequence();

        this.add.rectangle(config.width - 50, 50,100,100,"#5f5f5fc4").setOrigin(0.5, 0.5);
        this.nextFruit = this.add.image(config.width - 50, 50, 'sheet', this.fruitsSequence[0].sprite).setOrigin(0.5, 0.5);

        this.input.on('pointerdown', function (pointer) {
            this.addFruit(pointer.x, pointer.y)
        }, this)

        this.matter.world.on('collisionstart', (event) => {
            let contactsData, bodyA, bodyB;
            event.pairs.forEach((pair) => {
                contactsData = pair.contacts;
                bodyA = pair.bodyA;
                bodyB = pair.bodyB;
            })

            if (
                bodyA.gameObject &&
                bodyB.gameObject &&
                bodyA.gameObject.body.collisionFilter.category === this.fruitsCategory &&
                bodyB.gameObject.body.collisionFilter.category === this.fruitsCategory &&
                bodyA.gameObject.body.label === bodyB.gameObject.body.label
            ) {
                let label = bodyA.gameObject.body.label;
                bodyA.gameObject.destroy();
                bodyB.gameObject.destroy();
                let pos = { x: contactsData[0].vertex.x, y: contactsData[0].vertex.y };
                this.addNextFruit(pos.x, pos.y, `${label}.png`)
            }

        });

    }

    addNextFruit(x, y, fruitName) {
        console.log("fruitName", fruitName)
        let index = -1;
        for (let i = 0; i < this.fruits.length; i++) {
            if (this.fruits[i].sprite === fruitName) {
                index = i;
                break;
            }
        }
        if (index > -1 && index !== this.fruits.length - 1) {
            this.matter.add.image(x, y, 'sheet', this.fruits[index + 1].sprite, { shape: this.shapes[this.fruits[index + 1].shape] }).setCollisionCategory(this.fruitsCategory);
        }
        else if (index === this.fruits.length - 1) {
            return;
        }
    }
    randomFruitSequence() {
        while (this.fruitsSequence.length < 4) {
            this.fruitsSequence.push(Phaser.Utils.Array.GetRandom(this.fruits));
        }
    }

    addFruit(x, y) {
        console.log("this.fruitsSequence", this.fruitsSequence)
        let fruit = this.fruitsSequence.shift();
        this.randomFruitSequence();
        this.nextFruit.setTexture("sheet", this.fruitsSequence[0].sprite);
        this.matter.add.image(x, y, 'sheet', fruit.sprite, { shape: this.shapes[fruit.shape] }).setCollisionCategory(this.fruitsCategory);

    }

}

