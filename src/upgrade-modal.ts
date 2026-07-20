import p5 from 'p5';

// paused-game overlay: dims the screen and shows a single column of upgrade cards
export class UpgradeModal {
  p: p5;
  labels: string[];

  constructor(p: p5, labels: string[]) {
    this.p = p;
    this.labels = labels;
  }

  cardBounds(i: number): { x: number; y: number; w: number; h: number } {
    const p = this.p;
    const vmin = Math.min(p.windowWidth, p.windowHeight);
    const w = vmin * 0.5;
    const h = vmin * 0.12;
    const gap = vmin * 0.04;
    const n = this.labels.length;
    const totalH = n * h + (n - 1) * gap;
    const x = p.width / 2 - w / 2;
    const y = p.height / 2 - totalH / 2 + i * (h + gap);
    return { x, y, w, h };
  }

  // index of the card under (mx, my), or -1
  pick(mx: number, my: number): number {
    for (let i = 0; i < this.labels.length; i++) {
      const b = this.cardBounds(i);
      if (mx >= b.x && mx <= b.x + b.w && my >= b.y && my <= b.y + b.h) return i;
    }
    return -1;
  }

  draw() {
    const p = this.p;
    const vmin = Math.min(p.windowWidth, p.windowHeight);
    const hovered = this.pick(p.mouseX, p.mouseY);

    p.push();
    p.rectMode(p.CORNER);
    p.textAlign(p.CENTER, p.CENTER);

    // dim the frozen game
    p.noStroke();
    p.fill(0, 180);
    p.rect(0, 0, p.width, p.height);

    // prompt above the cards
    p.fill(255);
    p.textSize(vmin * 0.04);
    p.text('Choose an upgrade', p.width / 2, this.cardBounds(0).y - vmin * 0.06);

    for (let i = 0; i < this.labels.length; i++) {
      const b = this.cardBounds(i);
      p.stroke(255);
      p.strokeWeight(2);
      p.fill(hovered === i ? 70 : 40); // brighten the hovered card
      p.rect(b.x, b.y, b.w, b.h, vmin * 0.02);
      p.noStroke();
      p.fill(255);
      p.textSize(vmin * 0.035);
      p.text(this.labels[i], b.x + b.w / 2, b.y + b.h / 2);
    }
    p.pop();
  }
}
