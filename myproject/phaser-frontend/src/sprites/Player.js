import Phaser from 'phaser';

export default class Player extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y) {
        // 'player' is the key we load in MainMenu.js
        super(scene, x, y, 'man_without'); 

        // Add to scene and physics
        scene.add.existing(this);
        scene.physics.add.existing(this);

        // SETTINGS
        this.setScale(2); // Make the sprite 2x bigger
        this.setCollideWorldBounds(true); // Can't walk off screen
        
        // Input Keys
        this.cursors = scene.input.keyboard.createCursorKeys();
    }

    update() {
        // Stop moving if no key is pressed
        this.setVelocity(0);

        if (this.cursors.left.isDown) {
            this.setVelocityX(-300);
        } else if (this.cursors.right.isDown) {
            this.setVelocityX(300);
        }

    }
}