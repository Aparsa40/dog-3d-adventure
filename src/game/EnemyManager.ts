class EnemyManager {
    private enemies: Enemy[];
    private spawnRate: number;
    private lastSpawnTime: number;

    constructor(spawnRate: number) {
        this.enemies = [];
        this.spawnRate = spawnRate;
        this.lastSpawnTime = 0;
    }

    update(currentTime: number) {
        if (currentTime - this.lastSpawnTime > this.spawnRate) {
            this.spawnEnemy();
            this.lastSpawnTime = currentTime;
        }

        this.enemies.forEach(enemy => enemy.update());
        this.enemies = this.enemies.filter(enemy => !enemy.isOutOfBounds());
    }

    private spawnEnemy() {
        const enemy = new Enemy();
        this.enemies.push(enemy);
    }

    getEnemies() {
        return this.enemies;
    }
}