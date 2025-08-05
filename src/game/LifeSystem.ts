export class LifeSystem {
    private lives: number;
    private maxLives: number;

    constructor(maxLives: number) {
        this.maxLives = maxLives;
        this.lives = maxLives;
    }

    public loseLife(): void {
        if (this.lives > 0) {
            this.lives--;
            this.checkGameOver();
        }
    }

    public gainLife(): void {
        if (this.lives < this.maxLives) {
            this.lives++;
        }
    }

    public getLives(): number {
        return this.lives;
    }

    private checkGameOver(): void {
        if (this.lives <= 0) {
            this.endGame();
        }
    }

    private endGame(): void {
        console.log("Game Over! You have lost all your lives.");
        // Additional logic to handle game over state can be added here
    }
}