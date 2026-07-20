import p5 from 'p5';
import { Tower } from './tower.ts';
import { Enemy } from './enemy.ts';
import { Level } from './level.ts';
import { HUD } from './hud/hud.ts';

export class System {
  p: p5;
  tower: Tower;
  enemies: Enemy[];
  level: Level;
  spawnTimer: number;
  hud: HUD;

  constructor(p: p5) {
    this.p = p;
    this.tower = new Tower(p);
    this.enemies = [];
    this.level = new Level();
    this.spawnTimer = this.level.spawnInterval; // start "due" so the first enemy spawns immediately
    this.hud = new HUD(p, this.tower, this.level);
  }

  resize() {
    this.tower.pos.set(this.p.width / 2, this.p.height / 2); // keep the tower centered
  }

  update() {
    this.spawnTimer += 1;
    if (this.spawnTimer >= this.level.spawnInterval) {
      this.enemies.push(new Enemy(this.p));
      this.spawnTimer = 0;
    }

    this.tower.update(this.enemies); // fires, moves bullets, damages enemies
    for (const e of this.enemies) e.update();

    this.enemies = this.enemies.filter((e) => {
      if (e.life <= 0) {
        this.level.recordKill(); // destroyed by the tower → counts toward advancing
        return false;
      }
      if (e.reachedTower(this.tower)) {
        this.tower.life -= e.damage; // reaching the tower costs it the enemy's damage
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
