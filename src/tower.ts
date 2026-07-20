import p5 from 'p5';
import { Bullet } from './bullet.ts';
import type { Enemy } from './enemy.ts';

export class Tower {
  p: p5;
  pos: p5.Vector;
  r: number;
  life: number;
  cooldown: number;

  constructor(p: p5) {
    this.p = p;
    this.pos = p.createVector(p.width / 2, p.height / 2);
    this.r = 50;
    this.life = 100;
    this.cooldown = 0;
  }

  update(enemies: Enemy[], bullets: Bullet[]) {
    if (this.cooldown > 0) {
      this.cooldown--;
      return;
    }
    const target = this.nearest(enemies);
    if (target) {
      bullets.push(new Bullet(this.p, this.pos.copy(), target.pos));
      this.cooldown = 30; // ponytail: fixed ~0.5s fire rate
    }
  }

  nearest(enemies: Enemy[]): Enemy | null {
    let best: Enemy | null = null;
    let bestD = Infinity;
    for (const e of enemies) {
      const d = p5.Vector.dist(this.pos, e.pos);
      if (d < bestD) {
        bestD = d;
        best = e;
      }
    }
    return best;
  }

  draw() {
    const p = this.p;
    p.noStroke();
    p.fill(0, 0, 255); // blue
    p.circle(this.pos.x, this.pos.y, this.r * 2);
  }
}
