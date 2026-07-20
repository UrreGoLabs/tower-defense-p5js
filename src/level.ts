const BASE_SPAWN_INTERVAL = 300;
const BASE_ENEMIES_TO_KILL = 10; // kills to advance at level 1
const SPAWN_DECAY = 0.9; // spawn interval shrinks 10% per level
const ENEMIES_GROWTH = 1.1; // kills-to-advance grows 10% per level

export class Level {
  level: number;
  killed: number; // enemies killed so far this level

  constructor() {
    this.level = 1;
    this.killed = 0;
  }

  // frames between spawns; float, gets shorter each level (time can be fractional)
  get spawnInterval(): number {
    return BASE_SPAWN_INTERVAL * SPAWN_DECAY ** (this.level - 1);
  }

  // kills needed to advance; always a whole number
  get enemiesToKill(): number {
    return Math.ceil(BASE_ENEMIES_TO_KILL * ENEMIES_GROWTH ** (this.level - 1));
  }

  // fraction of this level's enemies still alive: 1 = none killed yet, →0 as they die
  get remaining(): number {
    return (this.enemiesToKill - this.killed) / this.enemiesToKill;
  }

  // returns true if this kill completed the level
  recordKill(): boolean {
    this.killed += 1;
    if (this.killed >= this.enemiesToKill) {
      this.level += 1;
      this.killed = 0;
      return true;
    }
    return false;
  }
}
