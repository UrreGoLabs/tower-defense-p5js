import p5 from 'p5';
import type { Tower } from './tower.ts';

export class Enemy {
  p: p5;
  life: number;
  damage: number;
  pos: p5.Vector;
  vel: p5.Vector;

  constructor(p: p5) {
    this.p = p;
    this.life = 10;
    this.damage = 10; // life removed from the tower on contact
    const center = p.createVector(p.width / 2, p.height / 2);
    // pick a random direction, then land on the visible edge (inset by half size so it's fully on-screen)
    const dir = p5.Vector.fromAngle(p.random(p.TWO_PI));
    const halfW = p.width / 2 - this.size / 2;
    const halfH = p.height / 2 - this.size / 2;
    const reach = Math.min(halfW / Math.abs(dir.x), halfH / Math.abs(dir.y));
    this.pos = dir.mult(reach).add(center);
    const vmin = Math.min(p.width, p.height);
    this.vel = p5.Vector.sub(center, this.pos).setMag(vmin * 0.001);
  }

  get size(): number {
    const vmin = Math.min(this.p.windowWidth, this.p.windowHeight);
    return vmin * 0.04;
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
