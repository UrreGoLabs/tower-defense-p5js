class Bullet {
  constructor(pos, targetPos) {
    this.pos = pos;
    this.vel = p5.Vector.sub(targetPos, pos).setMag(6); // ponytail: fixed speed, aimed once at spawn
    this.damage = 20;
    this.len = 10;
  }

  update() {
    this.pos.add(this.vel);
  }

  offscreen() {
    return this.pos.x < 0 || this.pos.x > width || this.pos.y < 0 || this.pos.y > height;
  }

  // enemy is a square of side enemy.size centered on enemy.pos
  hits(enemy) {
    const half = enemy.size / 2;
    return abs(this.pos.x - enemy.pos.x) < half && abs(this.pos.y - enemy.pos.y) < half;
  }

  draw() {
    stroke(0, 255, 0); // green
    strokeWeight(1);
    const tail = p5.Vector.sub(this.pos, this.vel.copy().setMag(this.len));
    line(this.pos.x, this.pos.y, tail.x, tail.y);
  }
}
