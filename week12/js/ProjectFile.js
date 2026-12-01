export class ProjectFile {
  constructor({ id, title, summary, theme }) {
    Object.assign(this, { id, title, summary, theme });
    this.isOpen = false;
    this.timesOpened = 0;
    this.shedAt = Infinity;
  }
  open()  { this.isOpen = true; this.timesOpened++; return this; }
  close() { this.isOpen = false; return this; }

  tickDelay(load) { return 1000; }
  tick(load)      { return this; }
  isAlert(load)   { return false; }
  status(load) {
    return this.isOpen ? `Open, load ${load}` : 'Closed';
  }
  describe() { return `${this.title}: ${this.summary}`; }
}