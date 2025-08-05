export interface Vector3 {
  x: number;
  y: number;
  z: number;
}

export interface GameObject {
  position: Vector3;
  rotation: Vector3;
  scale: Vector3;
}

export interface Dog extends GameObject {
  health: number;
  speed: number;
  collectBone(): void;
}

export interface Obstacle extends GameObject {
  width: number;
  height: number;
}

export interface Enemy extends GameObject {
  behavior: string;
}

export interface LifeSystem {
  lives: number;
  loseLife(): void;
  isGameOver(): boolean;
}

export interface Timer {
  timeRemaining: number;
  startTimer(duration: number): void;
  updateTimer(): void;
}

export interface Level {
  difficulty: number;
  obstacles: Obstacle[];
  enemies: Enemy[];
  timeLimit: number;
}