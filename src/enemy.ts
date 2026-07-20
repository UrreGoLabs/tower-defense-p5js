import p5 from 'p5';
import type { Tower } from './tower.ts';

const BASE_LIFE = 2;
const LIFE_GROWTH = 1.2; // enemy life ×1.2 per level

export class Enemy {
  p: p5;
  life: number;
  damage: number;
  pos: p5.Vector;
  vel: p5.Vector;

  constructor(p: p5, level: number) {
    this.p = p;
    this.life = BASE_LIFE * LIFE_GROWTH ** (level - 1);
    this.damage = 1;
    const center = p.createVector(p.width / 2, p.height / 2);

    // spawn on a circle of radius vmax/2 around the center, at a random angle
    const dir = p5.Vector.fromAngle(p.random(p.TWO_PI));
    const vmax = Math.max(p.width, p.height);
    const vmin = Math.min(p.width, p.height);

    this.pos = dir.mult(vmax / 2).add(center);
    const speed = vmin * 0.001 * p.random(0.5, 1.5);
    this.vel = p5.Vector.sub(center, this.pos).setMag(speed);
  }

  get size(): number {
    const vmin = Math.min(this.p.windowWidth, this.p.windowHeight);
    return vmin * 0.02;
  }

  // only enemies at least partly on-screen can be shot
  get isTargetable(): boolean {
    const half = this.size / 2;

    return (
      this.pos.x + half > 0 &&
      this.pos.x - half < this.p.width &&
      this.pos.y + half > 0 &&
      this.pos.y - half < this.p.height
    );
  }

  update() {
    this.pos.add(this.vel);
  }

  reachedTower(tower: Tower): boolean {
    return p5.Vector.dist(this.pos, tower.pos) < tower.r;
  }

  draw() {
    const p = this.p;
    p.noStroke();
    p.fill(255, 0, 0); // red
    p.rectMode(p.CENTER);
    p.square(this.pos.x, this.pos.y, this.size);
  }
}
