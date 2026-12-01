import { desk } from './desk.js';

export class ProjectFileElement extends HTMLElement {
  static observedAttributes = ['project'];

  connectedCallback() {
    this.#render();
    desk.addEventListener('change', this.#update);
    this.addEventListener('keydown', this.#keys);
  }
  disconnectedCallback() { desk.removeEventListener('change', this.#update); }
  attributeChangedCallback() { if (this.isConnected) this.#render(); }

  #render() {
    this.entity = desk.get(this.getAttribute('project'));
    if (!this.entity) { this.textContent = 'Unknown project'; return; }
    this.style.setProperty('--tab', this.entity.theme['--accent']);
    this.innerHTML = '<button type="button" class="tab" aria-pressed="false"><span class="name"></span><span class="status"></span></button>';
    this.button = this.querySelector('button');
    this.querySelector('.name').textContent = this.entity.title;
    this.button.addEventListener('click', () => desk.toggle(this.entity.id));
    this.#update();
  }

  #update = () => {
    if (!this.entity) return;
    this.button.setAttribute('aria-pressed', String(this.entity.isOpen));
    this.querySelector('.status').textContent = this.entity.status(desk.load);
  };

  #keys = (e) => {
    const all = [...document.querySelectorAll('project-file')];
    const i = all.indexOf(this);
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') all[(i + 1) % all.length].button.focus();
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') all[(i - 1 + all.length) % all.length].button.focus();
    else if (e.key === 'Escape') desk.close(this.entity.id);
    else return;
    e.preventDefault();
  };
}