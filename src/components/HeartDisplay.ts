import { Canvas } from 'three';

export class HeartDisplay {
    private hearts: number;
    private canvas: Canvas;
    private context: CanvasRenderingContext2D;

    constructor(canvas: Canvas, initialLives: number) {
        this.canvas = canvas;
        this.context = canvas.getContext('2d');
        this.hearts = initialLives;
        this.drawHearts();
    }

    public updateLives(lives: number) {
        this.hearts = lives;
        this.drawHearts();
    }

    private drawHearts() {
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
        for (let i = 0; i < this.hearts; i++) {
            this.drawHeart(i * 30, 10); // Adjust the position as needed
        }
    }

    private drawHeart(x: number, y: number) {
        this.context.fillStyle = 'red';
        this.context.beginPath();
        this.context.moveTo(x + 15, y + 5);
        this.context.bezierCurveTo(x + 15, y, x, y, x, y + 5);
        this.context.bezierCurveTo(x, y + 10, x + 15, y + 15, x + 15, y + 10);
        this.context.bezierCurveTo(x + 15, y + 15, x + 30, y + 10, x + 30, y + 5);
        this.context.bezierCurveTo(x + 30, y, x + 15, y, x + 15, y + 5);
        this.context.fill();
    }
}