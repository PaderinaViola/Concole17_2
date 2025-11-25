import 'bootstrap/dist/css/bootstrap.min.css';
import Phaser from 'phaser';
import './style.css';

import charImg from './assets/man_without.png';

//class MainScene extends Phaser.Scene {
//    create() {
//        this.add.text(100, 100, 'Phaser + Django + Vitej!', { fill: '#0f0' });
//    }
//}


class MainScene extends Phaser.Scene {
    preload() {
        // 2. LOAD IT
        // Use the variable 'starImg', NOT a string path like './assets/star.png'
        this.load.image('char', charImg);
    }

    create() {
        // 3. USE IT
        // Use the key 'star' you defined in preload
        this.add.image(400, 300, 'char');
        
        this.add.text(100, 100, 'Assets are working!', { fill: '#0f0' });
    }
}

const config = {
    type: Phaser.AUTO,
    // 1. Set base size (optional if using RESIZE, but good for reference)
    width: window.innerWidth,
    height: window.innerHeight,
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
            gravity: { y: 200 }
        }
    },
    scene: MainScene
};

const game = new Phaser.Game(config);


