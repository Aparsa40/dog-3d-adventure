import * as THREE from 'three';

export class Dog {
    private model: THREE.Group;
    private health: number;
    private position: THREE.Vector3;

    constructor(modelUrl: string, initialHealth: number) {
        this.health = initialHealth;
        this.position = new THREE.Vector3(0, 0, 0);
        this.loadModel(modelUrl);
    }

    private loadModel(modelUrl: string) {
        const loader = new THREE.GLTFLoader();
        loader.load(modelUrl, (gltf) => {
            this.model = gltf.scene;
            this.model.position.copy(this.position);
        });
    }

    public move(direction: THREE.Vector3) {
        this.position.add(direction);
        if (this.model) {
            this.model.position.copy(this.position);
        }
    }

    public hit() {
        this.health--;
        if (this.health <= 0) {
            this.die();
        }
    }

    private die() {
        console.log("The dog has died.");
        // Handle game over logic here
    }

    public getHealth(): number {
        return this.health;
    }

    public getModel(): THREE.Group {
        return this.model;
    }
}