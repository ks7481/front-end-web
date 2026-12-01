import { desk } from './desk.js';
import { createFile } from './subclasses.js';
import { ProjectFileElement } from './project-file-element.js';

const { defaultTheme, projects } = await (await fetch('data/projects.json')).json();
projects.forEach((p) => desk.add(createFile(p)));
customElements.define('project-file', ProjectFileElement);

const screen = document.querySelector('#screen');
const title = document.querySelector('#screen-title');
const summary = document.querySelector('#screen-summary');
const load = document.querySelector('#screen-load');
const notice = document.querySelector('#screen-notice');

function paint() {
  const file = desk.current;
  const theme = file?.theme ?? defaultTheme;
  for (const [key, value] of Object.entries(theme)) screen.style.setProperty(key, value);
  title.textContent = file ? file.title : 'Nothing open';
  summary.textContent = file ? file.summary : 'Pick a file below.';
  load.textContent = `Load: ${desk.load} of ${desk.files.size}`;
  notice.textContent = desk.notice;
  screen.toggleAttribute('data-alert', desk.alert);
}
desk.addEventListener('change', paint);
paint();

window.desk = desk;