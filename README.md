<<<<<<< HEAD
# Dog 3D Adventure

## Overview
Dog 3D Adventure is an engaging 3D game where players control a dog navigating through various levels, collecting bones, and avoiding obstacles and enemies. The game features both day and night scenes, with increasing difficulty as players progress through levels.

## Features
- **3D Models**: The game includes 3D models for the main character (dog), enemies, and obstacles.
- **Audio Effects**: Enjoy immersive audio effects for walking, collecting items, and level transitions.
- **Timer**: Each level has a countdown timer, adding urgency to the gameplay.
- **Life System**: Players have three hearts (lives). Colliding with obstacles reduces lives, and the game ends when all lives are lost.
- **Dynamic Levels**: The game transitions between day and night scenes, with varying challenges and enemy behaviors.

## Project Structure
```
dog-3d-adventure
├── public
│   ├── index.html
│   └── assets
│       ├── models
│       │   ├── dog.glb
│       │   ├── enemy.glb
│       │   └── obstacle.glb
│       ├── textures
│       │   ├── grass.jpg
│       │   ├── night_sky.jpg
│       │   └── day_sky.jpg
│       └── audio
│           ├── dog_walk.ogg
│           ├── collect_bone.ogg
│           ├── level_success.ogg
│           ├── level_fail.ogg
│           └── hit_obstacle.ogg
├── src
│   ├── main.ts
│   ├── game
│   │   ├── GameEngine.ts
│   │   ├── LevelManager.ts
│   │   ├── Timer.ts
│   │   ├── LifeSystem.ts
│   │   └── EnemyManager.ts
│   ├── components
│   │   ├── Dog.ts
│   │   ├── Obstacle.ts
│   │   ├── Enemy.ts
│   │   └── HeartDisplay.ts
│   ├── scenes
│   │   ├── DayScene.ts
│   │   └── NightScene.ts
│   └── types
│       └── index.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Setup Instructions
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd dog-3d-adventure
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Start the development server:
   ```
   npm start
   ```

## Gameplay Instructions
- Use the arrow keys to move the dog.
- Collect bones to increase your score.
- Avoid obstacles and enemies to maintain your lives.
- Complete each level before the timer runs out.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any suggestions or improvements.

## License
This project is licensed under the MIT License.
=======
# dog-3d-adventure
Game dog on the form
>>>>>>> 571199504f166093f87f1be594da9b2d665a8347
