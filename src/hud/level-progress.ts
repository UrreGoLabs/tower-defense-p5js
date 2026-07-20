import p5 from 'p5';
import type { Level } from '../level/level.ts';

// level progress bar, top-left; white fill = enemies still alive this level
export class LevelProgress {
  p: p5;
  level: Level;

  constructor(p: p5, level: Level) {
    this.p = p;
    this.level = level;
  }

  draw() {
    const p = this.p;
    const vmin = Math.min(p.windowWidth, p.windowHeight);
    const w = vmin * 0.4;
    const h = vmin * 0.05;
    const margin = vmin * 0.03;
    const x = margin; // top-left
    const y = margin;

    p.push();
    p.rectMode(p.CORNER);
    p.noStroke();
    p.fill(60); // track
    p.rect(x, y, w, h);
    p.fill(255); // white fill, proportional to enemies still alive
    p.rect(x, y, w * this.level.remaining, h);
    p.fill(0); // black label — readable on the white fill
    p.textAlign(p.CENTER, p.CENTER);
    p.textSize(h * 0.6);
    p.text(`lvl ${this.level.level}`, x + w / 2, y + h / 2);
    p.pop();
  }
}
