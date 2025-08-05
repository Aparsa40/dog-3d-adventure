import { Scene } from 'three';
import { Dog } from '../components/Dog';
import { Obstacle } from '../components/Obstacle';
import { Enemy } from '../components/Enemy';
import { LifeSystem } from '../game/LifeSystem';
import { Timer } from '../game/Timer';
import { HeartDisplay } from '../components/HeartDisplay';

export class DayScene {
    private scene: Scene;
    private dog: Dog;
    private obstacles: Obstacle[];
    private enemies: Enemy[];
    private lifeSystem: LifeSystem;
    private timer: Timer;
    private heartDisplay: HeartDisplay;

    constructor() {
        this.scene = new Scene();
        this.dog = new Dog();
        this.obstacles = [];
        this.enemies = [];
        this.lifeSystem = new LifeSystem(3); // Start with 3 lives
        this.timer = new Timer(60); // 60 seconds for the level
        this.heartDisplay = new HeartDisplay(this.lifeSystem);
    }

    public init(): void {
        this.setupScene();
        this.spawnObstacles();
        this.spawnEnemies();
        this.startTimer();
    }

    private setupScene(): void {
        // Setup the day sky and ground textures
        // Add the dog to the scene
        this.scene.add(this.dog.getModel());
        this.scene.add(this.heartDisplay.getDisplay());
    }

    private spawnObstacles(): void {
        // Logic to spawn obstacles in the scene
        for (let i = 0; i < 5; i++) {
            const obstacle = new Obstacle();
            this.obstacles.push(obstacle);
            this.scene.add(obstacle.getModel());
        }
    }

    private spawnEnemies(): void {
        // Logic to spawn enemies in the scene
        for (let i = 0; i < 3; i++) {
            const enemy = new Enemy();
            this.enemies.push(enemy);
            this.scene.add(enemy.getModel());
        }
    }

    private startTimer(): void {
        this.timer.start(() => {
            this.endGame();
        });
    }

    public update(): void {
        // Update game elements
        this.dog.update();
        this.enemies.forEach(enemy => enemy.update());
        this.checkCollisions();
    }

    private checkCollisions(): void {
        // Check for collisions between the dog and obstacles/enemies
        this.obstacles.forEach(obstacle => {
            if (this.dog.collidesWith(obstacle)) {
                this.lifeSystem.decreaseLife();
                this.heartDisplay.updateDisplay();
                if (this.lifeSystem.isGameOver()) {
                    this.endGame();
                }
            }
        });

        this.enemies.forEach(enemy => {
            if (this.dog.collidesWith(enemy)) {
                this.lifeSystem.decreaseLife();
                this.heartDisplay.updateDisplay();
                if (this.lifeSystem.isGameOver()) {
                    this.endGame();
                }
            }
        });
    }

    private endGame(): void {
        // Logic to end the game
        console.log("Game Over");
        // Transition to game over scene or restart
    }

    public render(): void {
        // Render the scene
    }
}