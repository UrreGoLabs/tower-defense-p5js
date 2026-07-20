import p5 from 'p5';
import { Bullet } from './bullet.ts';
import { DamageText } from './damage-text.ts';
import type { Enemy } from './enemy.ts';

export class Tower {
  p: p5;
  pos: p5.Vector;
  life: number;
  maxLife: number;
  cooldown: number;
  bullets: Bullet[];
  damageTexts: DamageText[];

  constructor(p: p5) {
    this.p = p;
    this.pos = p.createVector(p.width / 2, p.height / 2);
    this.maxLife = 100;
    this.life = this.maxLife;
    this.cooldown = 0;
    this.bullets = [];
    this.damageTexts = [];
  }

  get r(): number {
    const vmin = Math.min(this.p.windowWidth, this.p.windowHeight);
    return vmin * 0.04;
  }

  update(enemies: Enemy[]) {
    // fire at the nearest enemy on cooldown
    if (this.cooldown > 0) {
      this.cooldown--;
    } else {
      const target = this.nearest(enemies);
      if (target) {
        this.bullets.push(new Bullet(this.p, this.pos.copy(), target.pos));
        this.cooldown = 30; // ponytail: fixed ~0.5s fire rate
      }
    }

    // move bullets, apply damage on hit, cull spent/offscreen ones
    for (let i = this.bullets.length - 1; i >= 0; i--) {
      const b = this.bullets[i];
      b.update();
      let hit = false;
      for (const e of enemies) {
        if (b.hits(e)) {
          e.life -= b.damage;
          this.damageTexts.push(new DamageText(this.p, b.pos.copy(), b.damage)); // popup where the bullet died
          hit = true;
          break;
        }
      }
      if (hit || b.offscreen()) this.bullets.splice(i, 1);
    }

    // age floating damage numbers, drop the finished ones
    for (let i = this.damageTexts.length - 1; i >= 0; i--) {
      this.damageTexts[i].update();
      if (this.damageTexts[i].done()) this.damageTexts.splice(i, 1);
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
    for (const b of this.bullets) b.draw();
    for (const t of this.damageTexts) t.draw();
  }
}
