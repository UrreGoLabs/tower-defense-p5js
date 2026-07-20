import p5 from 'p5';
import { Bullet } from './bullet.ts';
import { DamageText } from './damage-text/damage-text.ts';
import type { Enemy } from './enemy/enemy.ts';

export class Tower {
  p: p5;
  pos: p5.Vector;
  life: number;
  maxLife: number;
  cooldown: number;
  fireCooldown: number;
  damage: number;
  bulletsPerShot: number;
  regenFraction: number;
  bullets: Bullet[];
  damageTexts: DamageText[];

  constructor(p: p5) {
    this.p = p;
    this.pos = p.createVector(p.width / 2, p.height / 2);
    this.maxLife = 100;
    this.life = this.maxLife;
    this.cooldown = 0;
    this.fireCooldown = 30; // frames between shots
    this.damage = 1; // damage per bullet
    this.bulletsPerShot = 1; // distinct enemies hit per shot
    this.regenFraction = 0; // fraction of maxLife healed per second
    this.bullets = [];
    this.damageTexts = [];
  }

  get r(): number {
    const vmin = Math.min(this.p.windowWidth, this.p.windowHeight);
    return vmin * 0.04;
  }

  update(enemies: Enemy[]) {
    // passive regen (frame-based, assumes ~60fps like the rest of the game)
    if (this.regenFraction > 0 && this.life < this.maxLife) {
      this.life = Math.min(this.maxLife, this.life + (this.maxLife * this.regenFraction) / 60);
    }

    // fire at the nearest distinct enemies on cooldown
    if (this.cooldown > 0) {
      this.cooldown--;
    } else {
      const targets = this.nearestEnemies(enemies, this.bulletsPerShot);
      if (targets.length > 0) {
        for (const t of targets) {
          this.bullets.push(new Bullet(this.p, this.pos.copy(), t.pos, this.damage));
        }
        this.cooldown = this.fireCooldown;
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

  // the n closest distinct enemies, nearest first
  nearestEnemies(enemies: Enemy[], n: number): Enemy[] {
    return enemies
      .filter((e) => e.isTargetable)
      .sort((a, b) => p5.Vector.dist(this.pos, a.pos) - p5.Vector.dist(this.pos, b.pos))
      .slice(0, n);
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
