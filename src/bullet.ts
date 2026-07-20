import p5 from 'p5';
import type { Enemy } from './enemy/enemy.ts';

export class Bullet {
  p: p5;
  pos: p5.Vector;
  vel: p5.Vector;
  damage: number;

  constructor(p: p5, pos: p5.Vector, targetPos: p5.Vector, damage: number) {
    this.p = p;
    this.pos = pos;
    this.vel = p5.Vector.sub(targetPos, pos).setMag(6); // ponytail: fixed speed, aimed once at spawn
    this.damage = damage;
  }

  // length ~2% of the smaller screen dimension
  get len(): number {
    const vmin = Math.min(this.p.windowWidth, this.p.windowHeight);
    return vmin * 0.02;
  }

  update() {
    this.pos.add(this.vel);
  }

  offscreen(): boolean {
    return this.pos.x < 0 || this.pos.x > this.p.width || this.pos.y < 0 || this.pos.y > this.p.height;
  }

  // enemy is a square of side enemy.size centered on enemy.pos
  hits(enemy: Enemy): boolean {
    const half = enemy.size / 2;
    return this.p.abs(this.pos.x - enemy.pos.x) < half && this.p.abs(this.pos.y - enemy.pos.y) < half;
  }

  draw() {
    const p = this.p;
    p.stroke(0, 255, 0); // green
    p.strokeWeight(1);
    const tail = p5.Vector.sub(this.pos, this.vel.copy().setMag(this.len));
    p.line(this.pos.x, this.pos.y, tail.x, tail.y);
  }
}
