import p5 from 'p5';
import { Tower } from './tower.ts';
import { Enemy } from './enemy.ts';
import { Level } from './level.ts';
import { HUD } from './hud/hud.ts';
import { UpgradeModal } from './upgrade-modal.ts';

// same three choices after every level
const UPGRADES: { label: string; apply: (t: Tower) => void }[] = [
  { label: '+50% damage', apply: (t) => { t.damage *= 1.5; } },
  { label: '-10% cooldown', apply: (t) => { t.fireCooldown *= 0.9; } },
  { label: '+1 bullet', apply: (t) => { t.bulletsPerShot += 1; } },
];

export class System {
  p: p5;
  tower: Tower;
  enemies: Enemy[];
  level: Level;
  spawnTimer: number;
  hud: HUD;
  modal: UpgradeModal;
  paused: boolean;

  constructor(p: p5) {
    this.p = p;
    this.tower = new Tower(p);
    this.enemies = [];
    this.level = new Level();
    this.spawnTimer = this.level.spawnInterval; // start "due" so the first enemy spawns immediately
    this.hud = new HUD(p, this.tower, this.level);
    this.modal = new UpgradeModal(p, UPGRADES.map((u) => u.label));
    this.paused = false;
  }

  resize() {
    this.tower.pos.set(this.p.width / 2, this.p.height / 2); // keep the tower centered
  }

  // while paused, clicking a card applies its upgrade and resumes play
  handleClick(mx: number, my: number) {
    if (!this.paused) return;
    const i = this.modal.pick(mx, my);
    if (i >= 0) {
      UPGRADES[i].apply(this.tower);
      this.paused = false;
    }
  }

  update() {
    if (this.paused) return; // frozen until the player picks an upgrade

    this.spawnTimer += 1;
    if (this.spawnTimer >= this.level.spawnInterval) {
      this.enemies.push(new Enemy(this.p, this.level.level));
      this.spawnTimer = 0;
    }

    this.tower.update(this.enemies); // fires, moves bullets, damages enemies
    for (const e of this.enemies) e.update();

    this.enemies = this.enemies.filter((e) => {
      // both deaths count toward the level: shot down, or spent hitting the tower
      if (e.life <= 0) {
        if (this.level.recordKill()) this.paused = true;
        return false;
      }
      if (e.reachedTower(this.tower)) {
        this.tower.life -= e.damage; // reaching the tower costs it the enemy's damage
        if (this.level.recordKill()) this.paused = true;
        return false;
      }
      return true;
    });
  }

  draw() {
    this.p.background(10); // almost black
    this.enemies.forEach((e) => e.draw());
    this.tower.draw(); // after enemies, so bullets and damage numbers sit on top
    this.hud.draw(); // overlay, on top of everything
    if (this.paused) this.modal.draw(); // upgrade picker, on top of the HUD
  }
}
