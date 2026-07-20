import p5 from 'p5';
import type { Tower } from './tower.ts';

export class Enemy {
  p: p5;
  life: number;
  pos: p5.Vector;
  vel: p5.Vector;

  constructor(p: p5) {
    this.p = p;
    this.life = 100;
    const center = p.createVector(p.width / 2, p.height / 2);
    // spawn just off a random edge via polar coords, then head for the center
    const angle = p.random(p.TWO_PI);
    const radius = Math.hypot(p.width, p.height) / 2 + this.size; // clears whatever the canvas size is
    this.pos = p5.Vector.fromAngle(angle).mult(radius).add(center);
    this.vel = p5.Vector.sub(center, this.pos).setMag(1.2); // ponytail: fixed speed
  }

  get size(): number {
    const vmin = Math.min(this.p.windowWidth, this.p.windowHeight);
    return vmin * 0.05;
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
