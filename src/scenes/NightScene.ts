import { Scene } from 'three';
import { Dog } from '../components/Dog';
import { Obstacle } from '../components/Obstacle';
import { Enemy } from '../components/Enemy';
import { LifeSystem } from '../game/LifeSystem';
import { Timer } from '../game/Timer';
import { EnemyManager } from '../game/EnemyManager';

export class NightScene {
    private scene: Scene;
    private dog: Dog;
    private obstacles: Obstacle[];
    private enemies: Enemy[];
    private lifeSystem: LifeSystem;
    private timer: Timer;
    private enemyManager: EnemyManager;

    constructor() {
        this.scene = new Scene();
        this.dog = new Dog();
        this.obstacles = [];
        this.enemies = [];
        this.lifeSystem = new LifeSystem(3); // Start with 3 lives
        this.timer = new Timer(60); // 60 seconds for the level
        this.enemyManager = new EnemyManager();
        this.setupScene();
    }

    private setupScene() {
        // Set up the night sky background
        const nightSkyTexture = new THREE.TextureLoader().load('/assets/textures/night_sky.jpg');
        this.scene.background = nightSkyTexture;

        // Initialize obstacles and enemies
        this.createObstacles();
        this.createEnemies();
    }

    private createObstacles() {
        // Logic to create obstacles and add them to the scene
        for (let i = 0; i < 5; i++) {
            const obstacle = new Obstacle();
            this.obstacles.push(obstacle);
            this.scene.add(obstacle.mesh);
        }
    }

    private createEnemies() {
        // Logic to create enemies and add them to the scene
        for (let i = 0; i < 3; i++) {
            const enemy = new Enemy();
            this.enemies.push(enemy);
            this.scene.add(enemy.mesh);
        }
    }

    public update() {
        // Update the dog, obstacles, enemies, and check for collisions
        this.dog.update();
        this.enemies.forEach(enemy => enemy.update());
        this.checkCollisions();
        this.timer.update();
    }

    private checkCollisions() {
        // Logic to check for collisions between the dog, obstacles, and enemies
        this.obstacles.forEach(obstacle => {
            if (this.dog.collidesWith(obstacle)) {
                this.lifeSystem.decreaseLife();
                if (this.lifeSystem.isGameOver()) {
                    this.endGame();
                }
            }
        });

        this.enemies.forEach(enemy => {
            if (this.dog.collidesWith(enemy)) {
                this.lifeSystem.decreaseLife();
                if (this.lifeSystem.isGameOver()) {
                    this.endGame();
                }
            }
        });
    }

    private endGame() {
        // Logic to handle game over
        console.log("Game Over");
    }
}