import '@fontsource-variable/inter/index.css'
import '@fontsource/jetbrains-mono/latin-400.css'
import './style.css'
import facetIcon from './facet.svg'

import { items, cats, icon, source, type Item } from './kit.ts'
const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s)!
const repo = 'https://github.com/llowkeyll/facet-ui'
const store = localStorage
const saved = new Set<string>(JSON.parse(store.saved || '[]'))
let recent: string[] = JSON.parse(store.recent || '[]')
let cat = 'All components',
  limit = 18,
  theme = store.theme || 'dark'
const tool = (name: string, label: string, id = '') =>
  `<button class="tool" aria-label="${label}" title="${label}" ${id ? 'id="' + id + '"' : ''}>${icon(name)}</button>`
const gh =
  '<svg viewBox="0 0 24 24" width="20" fill="currentColor"><path d="M12 1a11 11 0 0 0-3.48 21.44c.55.1.75-.24.75-.53v-2.05c-3.06.67-3.71-1.3-3.71-1.3-.5-1.27-1.22-1.61-1.22-1.61-1-.68.08-.67.08-.67 1.1.08 1.69 1.13 1.69 1.13.98 1.68 2.57 1.2 3.2.92.1-.71.38-1.2.7-1.48-2.44-.28-5.01-1.22-5.01-5.44 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.91 0 0 .92-.3 3.03 1.13a10.6 10.6 0 0 1 5.5 0c2.1-1.43 3.03-1.13 3.03-1.13.6 1.51.22 2.63.11 2.91.7.77 1.13 1.75 1.13 2.95 0 4.23-2.57 5.16-5.02 5.43.4.34.75 1.01.75 2.04v3.03c0 .29.2.64.76.53A11 11 0 0 0 12 1"/></svg>'
$('#app').innerHTML =
  `<aside><a class="brand" href="./"><img src="${facetIcon}" width="33">Facet <em>UI</em></a><nav></nav><a class="git" href="${repo}" target="_blank">${gh} GitHub ${icon('ArrowUpRight', 16)}</a></aside>
<div id="veil"></div><main><header>${tool('Menu', 'Menu', 'menu')}<div class="crumb">${icon('Layers', 19)} Library ${icon('ChevronRight', 15)} <b>Components</b></div>
<label>${icon('Search', 17)}<input type="search" placeholder="Search components..." aria-label="Search components"><kbd>Ctrl K</kbd></label>
${tool('Sun', 'Switch theme', 'theme')}<a href="${repo}" target="_blank" aria-label="GitHub">${gh}</a></header>
<div class="content"><div class="head"><div><h1></h1><p>Explore, customize, and copy interactive TypeScript components.</p></div>
<div class="controls"><label>${icon('ArrowDownUp', 15)}<select aria-label="Sort"><option>Featured</option><option>Name A–Z</option><option>Name Z–A</option></select>${icon('ChevronDown', 15)}</label><div class="switch">${tool('LayoutGrid', 'Grid view', 'grid')}${tool('List', 'List view', 'list')}</div></div></div>
<div id="gallery"></div><button id="more">Load more ${icon('ChevronDown', 16)}</button></div></main>`
const input = $<HTMLInputElement>('input'),
  sort = $<HTMLSelectElement>('select'),
  gallery = $('#gallery')
const dialog = $<HTMLDialogElement>('dialog')
const nav = () => {
  const link = (name: string, i: string, n: number) =>
    `<button class="${name === cat ? 'active' : ''}" data-cat="${name}">${icon(i, 17)}${name}<span>${n}</span></button>`
  $('nav').innerHTML =
    '<h4>Workspace</h4>' +
    link('All components', 'LayoutGrid', items.length) +
    link('Saved', 'Bookmark', saved.size) +
    link('Recent', 'History', recent.length) +
    '<h4>Categories</h4>' +
    Object.entries(cats)
      .map(([k, i]) => link(k, i, items.filter((x) => x.cat === k).length))
      .join('')
}
const edited = (x: Item) => store['draft-' + x.id] != null
let timeout = 0
export function notify(msg: string) {
  $('#toast').textContent = msg
  $('#toast').classList.add('show')
  clearTimeout(timeout)
  timeout = window.setTimeout(() => $('#toast').classList.remove('show'), 2000)
}
export async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    notify('Code copied')
  } catch {
    notify('Clipboard unavailable. Select code in the editor.')
  }
}
function view(list: boolean) {
  gallery.classList.toggle('list', list)
  $('#grid').classList.toggle('active', !list)
  $('#list').classList.toggle('active', list)
}
function applyTheme() {
  document.documentElement.dataset.theme = store.theme = theme
  $('#theme').innerHTML = icon(theme === 'dark' ? 'Sun' : 'Moon')
  document.querySelectorAll<HTMLElement>('.example').forEach((el) => (el.dataset.theme = theme))
}
async function open(x: Item) {
  recent = [x.id, ...recent.filter((id) => id !== x.id)].slice(0, 20)
  store.recent = JSON.stringify(recent)
  nav()
  dialog.innerHTML = '<div class="empty">Opening editor…</div>'
  dialog.showModal()
  try {
    const { editor } = await import('./editor.ts')
    if (dialog.open)
      await editor(dialog, x, theme, () => {
        nav()
        render()
      })
  } catch (e) {
    dialog.close()
    notify(String(e))
  }
}
function render() {
  const q = input.value.toLowerCase().trim().split(/\s+/)
  let matched = items.filter(
    (x) =>
      (cat === 'All components' ||
        cat === x.cat ||
        (cat === 'Saved' && saved.has(x.id)) ||
        (cat === 'Recent' && recent.includes(x.id))) &&
      q.every((t) => (x.name + ' ' + x.cat).toLowerCase().includes(t)),
  )
  if (sort.selectedIndex)
    matched.sort((a, b) => a.name.localeCompare(b.name) * (sort.selectedIndex === 1 ? 1 : -1))
  else if (cat === 'Recent') matched.sort((a, b) => recent.indexOf(a.id) - recent.indexOf(b.id))
  $('h1').innerHTML = (input.value ? 'Search results' : cat) + ' <span>' + matched.length + '</span>'
  gallery.replaceChildren()
  for (const x of matched.slice(0, limit)) {
    const el = document.createElement('article')
    el.className = x.span ? `span-${x.span}` : ''
    el.innerHTML = `<div class="stage"><div class="example" data-theme="${theme}"></div></div><button class="save tool" aria-label="Save ${x.name}" aria-pressed="${saved.has(x.id)}">${icon('Bookmark', 17)}</button>
  <footer><button class="title">${x.name}${edited(x) ? ' •' : ''}<small>${x.cat}</small></button>${tool('CodeXml', 'Edit ' + x.name)}${tool('Copy', 'Copy ' + x.name)}</footer>`
    const host = el.querySelector<HTMLElement>('.example')!
    // Only bundled examples execute in the page. Edited drafts always use the sandbox.
    x.mount(host)
    el.onclick = async (e) => {
      if (e.composedPath().includes(host)) return
      const button = (e.target as HTMLElement).closest('button')
      if (button?.classList.contains('save')) {
        if (saved.has(x.id)) saved.delete(x.id)
        else saved.add(x.id)
        store.saved = JSON.stringify([...saved])
        button.setAttribute('aria-pressed', String(saved.has(x.id)))
        nav()
        if (cat === 'Saved') render()
      } else if (button?.title.startsWith('Copy')) copy(store['draft-' + x.id] ?? (await source(x)))
      else open(x)
    }
    gallery.append(el)
  }
  if (!matched.length)
    gallery.innerHTML =
      '<div class="empty">' +
      icon('Box', 34) +
      '<h2>' +
      (input.value ? 'No matches' : cat === 'Saved' ? 'Save your favorites' : 'No recent components') +
      '</h2><button>Browse all components</button></div>'
  $('#more').hidden = matched.length <= limit
}
function choose(value: string) {
  cat = value
  input.value = ''
  limit = 18
  nav()
  render()
  scrollTo(0, 0)
  document.body.classList.remove('menu')
}
$('nav').onclick = (e) => {
  const b = (e.target as Element).closest('button')
  if (b) choose(b.dataset.cat!)
}
gallery.addEventListener('click', (e) => {
  if ((e.target as Element).closest('.empty button')) choose('All components')
})
$('#theme').onclick = () => {
  theme = theme === 'dark' ? 'light' : 'dark'
  applyTheme()
}
$('#menu').onclick = $('#veil').onclick = () => document.body.classList.toggle('menu')
$('#grid').onclick = () => view(false)
$('#list').onclick = () => view(true)
$('#more').onclick = () => {
  limit += 18
  render()
}
input.oninput = sort.onchange = () => {
  limit = 18
  render()
  scrollTo(0, 0)
}
window.onkeydown = (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'k' && !dialog.open) {
    e.preventDefault()
    input.focus()
    input.select()
  }
  if (e.key === 'Escape') document.body.classList.remove('menu')
}
nav()
applyTheme()
view(false)
render()
