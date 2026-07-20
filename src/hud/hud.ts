import p5 from 'p5';
import type { Tower } from '../tower.ts';
import type { Level } from '../level/level.ts';
import { TowerLife } from './tower-life.ts';
import { LevelProgress } from './level-progress.ts';

// on-screen overlay; holds the individual HUD widgets
export class HUD {
  towerLife: TowerLife;
  levelProgress: LevelProgress;

  constructor(p: p5, tower: Tower, level: Level) {
    this.towerLife = new TowerLife(p, tower);
    this.levelProgress = new LevelProgress(p, level);
  }

  draw() {
    this.towerLife.draw();
    this.levelProgress.draw();
  }
}
