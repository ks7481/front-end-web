class Desk extends EventTarget {
  files = new Map();
  order = [];
  timers = new Map();
  notice = '';

  add(file) { this.files.set(file.id, file); return this; }
  get(id) { return this.files.get(id); }
  get load() { return this.order.length; }
  get current() { return this.order.length ? this.files.get(this.order.at(-1)) : null; }
  get alert() { return this.order.some((id) => this.files.get(id).isAlert(this.load)); }

  toggle(id) { return this.files.get(id)?.isOpen ? this.close(id) : this.open(id); }

  open(id) {
    const file = this.files.get(id);
    if (!file || file.isOpen) return;
    file.open();
    this.order.push(id);
    this.#run(file);
    this.notice = '';
    this.#shed();
    this.#emit();
  }

  #shed() {
    let shedder;
    while ((shedder = this.order.map((id) => this.files.get(id)).find((f) => this.load >= f.shedAt))) {
      const victimId = this.order.find((id) => id !== shedder.id);
      if (!victimId) return;
      this.notice = `${shedder.title} closed ${this.files.get(victimId).title} to stabilize the desk.`;
      this.#closeQuietly(victimId);
    }
  }

  #closeQuietly(id) {
    const file = this.files.get(id);
    file.close();
    this.order = this.order.filter((x) => x !== id);
    clearTimeout(this.timers.get(id));
  }

  close(id) {
    const file = this.files.get(id);
    if (!file?.isOpen) return;
    this.#closeQuietly(id);
    this.notice = '';
    this.#emit();
  }

  #run(file) {
    const step = () => {
      if (!file.isOpen) return;
      file.tick(this.load);
      this.#emit();
      this.timers.set(file.id, setTimeout(step, file.tickDelay(this.load)));
    };
    this.timers.set(file.id, setTimeout(step, file.tickDelay(this.load)));
  }

  #emit() { this.dispatchEvent(new Event('change')); }
}
export const desk = new Desk();