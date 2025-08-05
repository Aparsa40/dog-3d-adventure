import { Vector3 } from 'three';

export class Obstacle {
    position: Vector3;
    size: Vector3;

    constructor(position: Vector3, size: Vector3) {
        this.position = position;
        this.size = size;
    }

    // Method to check collision with the player
    checkCollision(playerPosition: Vector3, playerSize: Vector3): boolean {
        return (
            playerPosition.x < this.position.x + this.size.x &&
            playerPosition.x + playerSize.x > this.position.x &&
            playerPosition.y < this.position.y + this.size.y &&
            playerPosition.y + playerSize.y > this.position.y &&
            playerPosition.z < this.position.z + this.size.z &&
            playerPosition.z + playerSize.z > this.position.z
        );
    }
}