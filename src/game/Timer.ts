class Timer {
    private timeLeft: number;
    private intervalId: NodeJS.Timeout | null = null;
    private onTimeUp: () => void;

    constructor(initialTime: number, onTimeUp: () => void) {
        this.timeLeft = initialTime;
        this.onTimeUp = onTimeUp;
    }

    start() {
        this.intervalId = setInterval(() => {
            this.timeLeft--;
            if (this.timeLeft <= 0) {
                this.stop();
                this.onTimeUp();
            }
        }, 1000);
    }

    stop() {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
    }

    reset(newTime: number) {
        this.stop();
        this.timeLeft = newTime;
    }

    getTimeLeft() {
        return this.timeLeft;
    }
}