class GameEngine {
    private isRunning: boolean;
    private currentLevel: number;
    private timer: Timer;
    private lifeSystem: LifeSystem;
    private enemyManager: EnemyManager;

    constructor() {
        this.isRunning = false;
        this.currentLevel = 0;
        this.timer = new Timer();
        this.lifeSystem = new LifeSystem(3); // Start with 3 lives
        this.enemyManager = new EnemyManager();
    }

    public startGame(): void {
        this.isRunning = true;
        this.currentLevel = 0;
        this.timer.start(60); // Start with 60 seconds
        this.enemyManager.spawnEnemies(this.currentLevel);
        this.gameLoop();
    }

    public stopGame(): void {
        this.isRunning = false;
        console.log("Game Over");
    }

    private gameLoop(): void {
        if (!this.isRunning) return;

        this.update();
        this.render();

        requestAnimationFrame(() => this.gameLoop());
    }

    private update(): void {
        if (this.timer.isTimeUp()) {
            this.stopGame();
            return;
        }

        // Update game elements like player, enemies, and obstacles
        this.enemyManager.updateEnemies();
        // Check for collisions and update lives
        this.checkCollisions();
    }

    private render(): void {
        // Render the current game state
    }

    private checkCollisions(): void {
        // Logic to check for collisions between the player and obstacles/enemies
        // If collision detected, decrease life
        if (/* collision detected */) {
            this.lifeSystem.decreaseLife();
            if (this.lifeSystem.isGameOver()) {
                this.stopGame();
            }
        }
    }
}

export default GameEngine;