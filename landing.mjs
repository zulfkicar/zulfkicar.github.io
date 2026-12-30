import { sections } from './selected-projects.mjs?v=svg-concepts-20261231';
import { escape } from './workbench/content.mjs?v=20261105-curated';

function links(p) {
  const action = p.open ? `<a class="study-pill primary" href="${escape(p.open)}">${escape(p.action)} <span aria-hidden="true">↗</span></a>` : '';
  const more = p.more ? `<a class="study-pill" href="${escape(p.more)}">${escape(p.moreLabel)} <span aria-hidden="true">↗</span></a>` : '';
  const repo = p.repo ? `<a class="study-pill" href="${escape(p.repo)}" aria-label="Read ${escape(p.title)} on GitHub">GitHub <span aria-hidden="true">↗</span></a>` : '';
  return `<div class="study-links">${action}${more}${repo}</div>`;
}

function project(p) {
  const label = escape(p.title);
  const url = escape(p.open || p.repo);
  const body = `<div class="study-copy"><p class="study-kind">${escape(p.type)}</p>
      <h3><a href="${url}">${label}</a></h3>
      <p>${escape(p.summary)}</p></div>`;
  return `<article class="study-feature">
    <a class="study-figure" href="${url}" aria-label="Open ${label}">
      <img loading="lazy" src="/assets/studies/${escape(p.image)}" alt="${escape(p.alt)}">
    </a>
    ${body}${links(p)}
  </article>`;
}

const showcase = document.querySelector('#selected-work');
const tabs = sections.map(({name,id},i) => `<button type="button" role="tab"
    id="tab-${id}" data-topic="${id}" aria-selected="${i===0}"
    aria-controls="panel-${id}" tabindex="${i===0?0:-1}">${escape(name)}</button>`);
const panels = sections.map(({items,id},i) => `<div id="panel-${id}" role="tabpanel"
    aria-labelledby="tab-${id}" data-topic="${id}" ${i?'hidden':''}>
    <div class="study-features">${items.map(project).join('')}</div>
  </div>`);
showcase.innerHTML = `<div class="showcase-tabs" role="tablist" aria-label="Selected work">${tabs.join('')}</div>${panels.join('')}`;

const showcaseTabs=[...showcase.querySelectorAll('[role=tab]')];
function selectShowcase(tab, updateURL = true) {
  if (updateURL) history.replaceState(history.state, '', '#projects/' + tab.dataset.topic);
  for (const item of showcaseTabs) {
    const selected = item === tab;
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
    document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
  }
}

for (const tab of showcaseTabs) {
  tab.addEventListener('click', () => selectShowcase(tab));
  tab.addEventListener('keydown', event => {
    const index = showcaseTabs.indexOf(tab);
    const count = showcaseTabs.length;
    const next = {
      ArrowRight: (index + 1) % count,
      ArrowLeft: (index + count - 1) % count,
      Home: 0,
      End: count - 1
    }[event.key];
    if (!Number.isInteger(next)) return;
    event.preventDefault();
    selectShowcase(showcaseTabs[next]);
    showcaseTabs[next].focus();
  });
}

function openLinkedSection() {
  const alias = { '#projects/algorithms': '#projects/vision' }[location.hash] || location.hash;
  const tab = showcaseTabs.find(item => alias === '#projects/' + item.dataset.topic);
  if (!tab) return;
  selectShowcase(tab, false);
  document.getElementById('projects').scrollIntoView({ behavior: 'instant' });
}
window.addEventListener('hashchange', openLinkedSection);
openLinkedSection();
