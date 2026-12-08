import './style.css';
import { scenes } from './scenes.ts';

type Mode = 'mesh' | 'splat';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const tabs = $('tabs');
const modes = $('modes');
const notes = $<HTMLDialogElement>('notes');

tabs.innerHTML = scenes
  .map((s) => `<a role="tab" class="tab" id="tab-${s.slug}" href="#${s.slug}" aria-controls="stage">${s.tab}</a>`)
  .join('');

// The hash is `#<scene>` or `#<scene>/splat`; mesh is the default, so it is left out.
function parse() {
  const [slug, mode] = location.hash.slice(1).split('/');
  return { scene: scenes.find((s) => s.slug === slug) ?? scenes[0], mode: (mode === 'splat' ? 'splat' : 'mesh') as Mode };
}

function show() {
  const { scene, mode } = parse();
  const suffix = mode === 'splat' ? '/splat' : '';
  for (const a of tabs.children) {
    a.setAttribute('aria-selected', String(a.id === `tab-${scene.slug}`));
    a.setAttribute('href', `#${a.id.slice(4)}${suffix}`);
  }
  for (const b of modes.children) b.setAttribute('aria-pressed', String((b as HTMLElement).dataset.mode === mode));
  $('sceneTitle').textContent = scene.title;
  $('scenePlace').textContent = scene.place;
  document.title = `${scene.title} · Photogrammetry`;
  tabs.querySelector('[aria-selected=true]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}

modes.addEventListener('click', (e) => {
  const mode = (e.target as HTMLElement).closest<HTMLElement>('[data-mode]')?.dataset.mode;
  if (mode) location.hash = `${parse().scene.slug}${mode === 'splat' ? '/splat' : ''}`;
});

addEventListener('hashchange', show);
show();

$('notesBtn').addEventListener('click', () => notes.showModal());
$('closeNotes').addEventListener('click', () => notes.close());
notes.addEventListener('click', (e) => e.target === notes && notes.close());
