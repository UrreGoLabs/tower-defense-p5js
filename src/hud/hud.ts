import p5 from 'p5';
import type { Tower } from '../tower.ts';
import { TowerLife } from './tower-life.ts';

// on-screen overlay; holds the individual HUD widgets
export class HUD {
  towerLife: TowerLife;

  constructor(p: p5, tower: Tower) {
    this.towerLife = new TowerLife(p, tower);
  }

  draw() {
    this.towerLife.draw();
  }
}
