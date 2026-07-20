import p5 from 'p5';
import type { Tower } from '../tower.ts';

// health bar for the tower, centered along the top of the screen
export class TowerLife {
  p: p5;
  tower: Tower;

  constructor(p: p5, tower: Tower) {
    this.p = p;
    this.tower = tower;
  }

  draw() {
    const p = this.p;
    const vmin = Math.min(p.windowWidth, p.windowHeight);
    const w = vmin * 0.4;
    const h = vmin * 0.05;
    const margin = vmin * 0.03;
    const x = p.width - w - margin; // top-right
    const y = margin;

    const life = Math.max(0, this.tower.life);
    const pct = life / this.tower.maxLife;

    p.push();
    p.rectMode(p.CORNER);
    p.noStroke();
    p.fill(60); // track
    p.rect(x, y, w, h);
    p.fill(0, 200, 0); // green fill, proportional to remaining life
    p.rect(x, y, w * pct, h);
    p.fill(255); // white label
    p.textAlign(p.CENTER, p.CENTER);
    p.textSize(h * 0.6);
    p.text(`${Math.ceil(life)}/${Math.round(this.tower.maxLife)}`, x + w / 2, y + h / 2);
    p.pop();
  }
}
