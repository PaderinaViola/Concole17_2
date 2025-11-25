import 'bootstrap/dist/css/bootstrap.min.css';
import Phaser from 'phaser';
import './style.css';

import charImg from './assets/man_without.png';
import MainMenu from './scenes/MainMenu';
import Level1 from './scenes/Level1';
import Level2 from './scenes/Level2';





class MainScene extends Phaser.Scene {
    preload() {
        // 2. LOAD IT
        // Use the variable 'starImg', NOT a string path like './assets/star.png'
        this.load.image('player', playerImg);
    }

    create() {
        const man = this.add.image(400, 300, 'char');
        man.scale = 5.0
    }
}

const config = {
    type: Phaser.AUTO,
    // 1. Set base size (optional if using RESIZE, but good for reference)
    width: window.innerWidth,
    height: window.innerHeight,
    render: {
        pixelArt: true,      // <- critical
        antialias: false
    },
    parent: 'game-container',
    backgroundColor: 0x0C3D57,
    
    // 2. The Critical Part: The Scale Manager
    scale: {
        // RESIZE: The canvas will resize to fit the available space
        mode: Phaser.Scale.RESIZE, 
        // CENTER_BOTH: Centers the game if the window is larger than the game
        autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 }, // 0 gravity for top-down, 300 for platformer
            debug: false
        }
    },
    scene: [MainMenu, Level1, Level2]
};

const game = new Phaser.Game(config);


