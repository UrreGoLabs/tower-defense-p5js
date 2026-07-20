class Tower {
  constructor() {
    this.pos = createVector(width / 2, height / 2);
    this.r = 50;
    this.life = 100;
    this.cooldown = 0;
  }

  update(enemies, bullets) {
    if (this.cooldown > 0) {
      this.cooldown--;
      return;
    }
    const target = this.nearest(enemies);
    if (target) {
      bullets.push(new Bullet(this.pos.copy(), target.pos));
      this.cooldown = 30; // ponytail: fixed ~0.5s fire rate; spec never gave one
    }
  }

  nearest(enemies) {
    let best = null;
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
    noStroke();
    fill(0, 0, 255); // blue
    circle(this.pos.x, this.pos.y, this.r * 2);
  }
}
