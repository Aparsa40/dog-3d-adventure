export class LevelManager {
    private currentLevel: number;
    private levels: Array<{ difficulty: number, obstacles: number, enemies: number }>;
    private maxLevels: number;

    constructor() {
        this.currentLevel = 0;
        this.levels = [
            { difficulty: 1, obstacles: 3, enemies: 1 },
            { difficulty: 2, obstacles: 5, enemies: 2 },
            { difficulty: 3, obstacles: 7, enemies: 3 },
            { difficulty: 4, obstacles: 10, enemies: 4 },
            { difficulty: 5, obstacles: 15, enemies: 5 },
        ];
        this.maxLevels = this.levels.length;
    }

    public loadLevel(): { difficulty: number, obstacles: number, enemies: number } {
        if (this.currentLevel < this.maxLevels) {
            return this.levels[this.currentLevel];
        } else {
            this.endGame();
            return { difficulty: 0, obstacles: 0, enemies: 0 }; // Game over
        }
    }

    public nextLevel(): void {
        this.currentLevel++;
    }

    public resetLevels(): void {
        this.currentLevel = 0;
    }

    private endGame(): void {
        console.log("Game Over! You've completed all levels.");
    }
}