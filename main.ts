// Kala and the Three Bronze Bells: copy game/ and screenshots/ to /output and
// write the dossier make.fun's own library builds from them. The dossier caps
// below match this bounty's gate (4 screenshots, 256 KiB each).
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { buildDossier } from './vendor/makefun-game.ts';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
cpSync('game', `${out}/game`, { recursive: true });
cpSync('screenshots', `${out}/screenshots`, { recursive: true });
writeFileSync(`${out}/dossier.json`, buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
}));
