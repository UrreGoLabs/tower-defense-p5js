import p5 from 'p5';
import { Tower } from './tower.ts';
import { Enemy } from './enemy.ts';
import type { Bullet } from './bullet.ts';

const spawnInterval = 600; // ponytail: 10s * 60fps, constant for now — ramp down later for difficulty

new p5((p: p5) => {
  let tower: Tower;
  const enemies: Enemy[] = [];
  const bullets: Bullet[] = [];

  p.setup = () => {
    p.createCanvas(p.windowWidth, p.windowHeight);
    tower = new Tower(p);
  };

  p.windowResized = () => {
    p.resizeCanvas(p.windowWidth, p.windowHeight);
    tower.pos.set(p.width / 2, p.height / 2); // keep the tower centered
  };

  p.draw = () => {
    p.background(10); // almost black

    if (p.frameCount % spawnInterval === 0) {
      enemies.push(new Enemy(p));
    }

    tower.update(enemies, bullets);
    tower.draw();

    for (let i = bullets.length - 1; i >= 0; i--) {
      const b = bullets[i];
      b.update();
      b.draw();
      let hit = false;
      for (const e of enemies) {
        if (b.hits(e)) {
          e.life -= b.damage;
          hit = true;
          break;
        }
      }
      if (hit || b.offscreen()) bullets.splice(i, 1);
    }

    for (let i = enemies.length - 1; i >= 0; i--) {
      const e = enemies[i];
      e.update();
      e.draw();
      if (e.life <= 0) {
        enemies.splice(i, 1);
        continue;
      }
      if (e.reachedTower(tower)) {
        tower.life -= 10;
        enemies.splice(i, 1);
      }
    }
  };
});
