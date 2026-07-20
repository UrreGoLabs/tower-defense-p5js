import type { Tower } from '../tower.ts';

export type Upgrade = { label: string; apply: (t: Tower) => void };

// full pool; 3 are drawn at random (equal odds) after each level
export const UPGRADES: Upgrade[] = [
  { label: '+50% damage', apply: (t) => { t.damage *= 1.5; } },
  { label: '-10% cooldown', apply: (t) => { t.fireCooldown *= 0.9; } },
  { label: '+1 bullet', apply: (t) => { t.bulletsPerShot += 1; } },
  { label: '+20% max health', apply: (t) => { const gain = t.maxLife * 0.2; t.maxLife += gain; t.life += gain; } },
  { label: '+1% HP/s regen', apply: (t) => { t.regenFraction += 0.01; } },
];

export const CHOICES_SHOWN = 3;
