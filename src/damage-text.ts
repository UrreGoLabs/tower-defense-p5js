import p5 from 'p5';

const LIFE = 60; // ponytail: ~1s at 60fps

export class DamageText {
  p: p5;
  pos: p5.Vector;
  amount: number;
  life: number;

  constructor(p: p5, pos: p5.Vector, amount: number) {
    this.p = p;
    this.pos = pos;
    this.amount = amount;
    this.life = LIFE;
  }

  update() {
    this.pos.y -= 0.5; // drift upward
    this.life--;
  }

  done(): boolean {
    return this.life <= 0;
  }

  draw() {
    const p = this.p;
    const vmin = Math.min(p.windowWidth, p.windowHeight);
    p.push();
    p.noStroke();
    p.fill(255, (this.life / LIFE) * 255); // white, fading out with remaining life
    p.textAlign(p.CENTER, p.CENTER);
    p.textSize(vmin * 0.03);
    p.text(`-${this.amount}`, this.pos.x, this.pos.y);
    p.pop();
  }
}
