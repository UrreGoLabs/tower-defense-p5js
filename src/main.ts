import p5 from 'p5';
import { Tower } from './tower.ts';
import { Enemy } from './enemy.ts';

const spawnInterval = 600; // ponytail: 10s * 60fps, constant for now — ramp down later for difficulty

new p5((p: p5) => {
  let tower: Tower;
  const enemies: Enemy[] = [];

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

    tower.update(enemies); // tower owns its bullets: fires, moves them, resolves hits
    tower.draw();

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
