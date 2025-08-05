import * as THREE from 'three';

export class Enemy {
    private model: THREE.Group;
    private health: number;
    private speed: number;
    private position: THREE.Vector3;

    constructor(modelUrl: string, initialPosition: THREE.Vector3) {
        this.health = 100; // Initial health for the enemy
        this.speed = 0.05; // Speed of the enemy
        this.position = initialPosition;

        this.loadModel(modelUrl);
    }

    private loadModel(modelUrl: string) {
        const loader = new THREE.GLTFLoader();
        loader.load(modelUrl, (gltf) => {
            this.model = gltf.scene;
            this.model.position.copy(this.position);
        });
    }

    public update() {
        // Logic for enemy movement or behavior can be added here
        if (this.model) {
            this.model.position.z -= this.speed; // Move the enemy forward
        }
    }

    public takeDamage(amount: number) {
        this.health -= amount;
        if (this.health <= 0) {
            this.destroy();
        }
    }

    private destroy() {
        // Logic for removing the enemy from the scene
        if (this.model) {
            this.model.parent.remove(this.model);
        }
    }

    public getModel(): THREE.Group {
        return this.model;
    }
}