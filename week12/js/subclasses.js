import { ProjectFile } from './ProjectFile.js';

export class ArcadeFile extends ProjectFile {
  score = 0;
  tick(load) { this.score += 10 * load; return this; }
  status() { return this.isOpen ? `Score ${this.score}` : 'Closed'; }
}

export class RaceFile extends ProjectFile {
  laps = 0;
  tickDelay(load) { return Math.max(120, 900 - load * 220); }
  tick() { this.laps++; return this; }
  status() { return this.isOpen ? `Lap ${this.laps}. No finish line.` : 'Closed'; }
}

export class ReviewFile extends ProjectFile {
  reviews = 0;
  tickDelay() { return 1500; }
  tick(load) { if (load >= 2) this.reviews++; return this; }
  status() { return this.isOpen ? `${this.reviews} new reviews` : 'Closed'; }
}

export class ConsoleFile extends ProjectFile {
  shedAt = 4;
  isAlert(load) { return this.isOpen && load >= 3; }
  status(load) {
    if (!this.isOpen) return 'Closed';
    return this.isAlert(load) ? 'Warning: unstable' : 'Systems nominal';
  }
}

export class TerminalFile extends ProjectFile {
  log = [];
  tickDelay() { return 1500; }
  tick(load) { this.log = [...this.log, `> load ${load}`].slice(-3); return this; }
  status() { return this.isOpen ? (this.log.at(-1) ?? '> ready') : 'Closed'; }
}

const kinds = { arcade: ArcadeFile, race: RaceFile, review: ReviewFile, console: ConsoleFile, terminal: TerminalFile };
export const createFile = (data) => new (kinds[data.kind] ?? ProjectFile)(data);