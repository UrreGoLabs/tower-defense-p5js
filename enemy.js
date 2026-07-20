class Enemy {
  constructor() {
    this.size = 40;
    this.life = 100;
    const center = createVector(width / 2, height / 2);
    // spawn on the edge via polar coords, then head straight for the center
    const angle = random(TWO_PI);
    this.pos = p5.Vector.fromAngle(angle).mult(510).add(center); // 510 clears the corner (~500)
    this.vel = p5.Vector.sub(center, this.pos).setMag(1.2); // ponytail: fixed speed, spec never gave one
  }

  update() {
    this.pos.add(this.vel);
  }

  reachedTower(tower) {
    return p5.Vector.dist(this.pos, tower.pos) < tower.r;
  }

  draw() {
    noStroke();
    fill(255, 0, 0); // red
    rectMode(CENTER);
    square(this.pos.x, this.pos.y, this.size);
  }
}
