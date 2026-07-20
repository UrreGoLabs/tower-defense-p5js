import p5 from 'p5';
import { Tower } from './tower.ts';
import { Enemy } from './enemy.ts';
import { HUD } from './hud/hud.ts';

const SPAWN_INTERVAL = 600; // ponytail: 10s * 60fps; `age` is the difficulty clock — ramp this down later

export class System {
  p: p5;
  tower: Tower;
  enemies: Enemy[];
  age: number;
  hud: HUD;

  constructor(p: p5) {
    this.p = p;
    this.tower = new Tower(p);
    this.enemies = [];
    this.age = 0;
    this.hud = new HUD(p, this.tower);
  }

  resize() {
    this.tower.pos.set(this.p.width / 2, this.p.height / 2); // keep the tower centered
  }

  update() {
    if (this.age % SPAWN_INTERVAL === 0) {
      this.enemies.push(new Enemy(this.p)); // age 0 → first enemy spawns immediately
    }

    this.age += 1;

    this.tower.update(this.enemies); // fires, moves bullets, damages enemies
    for (const e of this.enemies) e.update();

    // cull enemies that died or reached the tower (arriving costs the tower the enemy's damage)
    this.enemies = this.enemies.filter((e) => {
      if (e.life <= 0) return false;
      if (e.reachedTower(this.tower)) {
        this.tower.life -= e.damage;
        return false;
      }
      return true;
    });
  }

  draw() {
    this.p.background(10); // almost black
    this.enemies.forEach((e) => e.draw());
    this.tower.draw(); // after enemies, so bullets and damage numbers sit on top
    this.hud.draw(); // overlay, on top of everything
  }
}
