import { basicSetup } from 'codemirror'
import { EditorView } from '@codemirror/view'
import { javascript } from '@codemirror/lang-javascript'
import { oneDark } from '@codemirror/theme-one-dark'
import { transform } from 'sucrase'
import { source, icon, type Item } from './kit.ts'

export async function editor(dialog: HTMLDialogElement, item: Item, theme: string, finish: () => void) {
  const key = 'draft-' + item.id,
    initial = await source(item)
  if (!dialog.open) return
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => dialog.querySelector<T>(s)!
  dialog.innerHTML = `<div class="bar"><strong>${item.name}</strong><small>${item.id}.ts</small><button id="mode" aria-label="Toggle preview theme"></button><button id="reset">${icon('RotateCcw', 15)} Reset</button><button aria-label="Close" id="close">${icon('X', 16)}</button></div>
 <div class="work"><div class="demo"><div id="palette"></div><iframe sandbox="allow-scripts" title="Live component"></iframe><output></output></div><div class="code"></div></div>
 <div class="actions"><small role="status"></small><button id="download">${icon('Download', 15)} Download .ts</button><button class="primary">${icon('Copy', 15)} Copy code</button></div>`
  const frame = $<HTMLIFrameElement>('iframe')
  let timer = 0
  function status(s: string) {
    $('.actions small').textContent = s
  }
  const view = new EditorView({
    doc: localStorage.getItem(key) ?? initial,
    parent: $('.code'),
    extensions: [
      basicSetup,
      javascript({ typescript: true }),
      EditorView.lineWrapping,
      theme === 'dark' ? oneDark : EditorView.theme({ '&': { background: '#fff', color: '#303035' } }),
      EditorView.updateListener.of((u) => {
        if (u.docChanged) {
          const s = u.state.doc.toString()
          try {
            if (s === initial) localStorage.removeItem(key)
            else localStorage.setItem(key, s)
            status(s === initial ? 'Original component' : 'Draft saved locally')
          } catch {
            status('Storage full • download to keep changes')
          }
          clearTimeout(timer)
          timer = window.setTimeout(refresh, 380)
        }
      }),
    ],
  })
  function palette() {
    const node = $('#palette')
    node.replaceChildren()
    const text = view.state.doc.toString()
    const matches = Array.from(text.matchAll(/#[0-9a-fA-F]{6}\b/g))
    const accent = Array.from(text.matchAll(/--accent\s*:[^;\n]*?(#[0-9a-fA-F]{6})\b/g), (m) => m[1])
    const colors = [...new Set([...accent, ...matches.map((m) => m[0])])].slice(0, 8)
    node.hidden = !colors.length
    for (const hex of colors) {
      const input = document.createElement('input')
      input.type = 'color'
      input.value = hex
      input.title = 'Replace ' + hex
      input.ariaLabel = input.title
      input.onchange = () => {
        const edits = Array.from(
          view.state.doc.toString().matchAll(new RegExp(hex + '\\b', 'g')),
          (m) => ({ from: m.index!, to: m.index! + 7, insert: input.value }),
        )
        if (edits.length)
          view.dispatch({ changes: edits, selection: { anchor: edits[0].from }, scrollIntoView: true })
      }
      node.append(input)
    }
  }
  function refresh() {
    palette()
    frame.style.colorScheme = theme
    $('#mode').innerHTML = icon(theme === 'dark' ? 'Sun' : 'Moon', 16)
    $('.demo').style.backgroundColor = theme === 'dark' ? '#131318' : '#fafafa'
    $('.demo').style.setProperty('--dot', theme === 'dark' ? '#29292f' : '#dedee8')
    $('output').textContent = ''
    try {
      const js = transform(view.state.doc.toString(), { transforms: ['typescript'] }).code.replaceAll(
        /<\/script/gi,
        '<\\/script',
      )
      frame.srcdoc = `<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data: blob:"><style>html{background:${theme === 'dark' ? '#131318' : '#fafafa'} radial-gradient(${theme === 'dark' ? '#29292f' : '#dedee8'} .85px,transparent 1px) center/16px 16px}body{margin:0;display:grid;place-items:center;min-height:100vh;color-scheme:${theme}}</style><div data-theme="${theme}"></div><script>window.onerror=m=>parent.postMessage(String(m),'*')</script><script type="module">${js}\nmount(document.querySelector('div'))</script>`
    } catch (e) {
      $('output').textContent = String(e)
    }
  }
  function onMessage(e: MessageEvent) {
    if (e.source === frame.contentWindow && typeof e.data === 'string')
      $('output').textContent = e.data.slice(0, 250)
  }
  window.addEventListener('message', onMessage)
  $('#mode').onclick = () => {
    theme = theme === 'dark' ? 'light' : 'dark'
    refresh()
  }
  $('#close').onclick = () => dialog.close()
  $('#reset').onclick = () =>
    view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: initial } })
  $('.primary').onclick = async () => {
    try {
      await navigator.clipboard.writeText(view.state.doc.toString())
      status('Copied to clipboard')
    } catch {
      view.focus()
      view.dispatch({ selection: { anchor: 0, head: view.state.doc.length } })
      status('Press Ctrl+C to copy')
    }
  }
  $('#download').onclick = () => {
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([view.state.doc.toString()], { type: 'text/plain' }))
    link.download = item.id + '.ts'
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 2000)
  }
  dialog.onclick = (e) => {
    if (e.target === dialog) dialog.close()
  }
  dialog.onclose = () => {
    clearTimeout(timer)
    window.removeEventListener('message', onMessage)
    view.destroy()
    dialog.replaceChildren()
    finish()
  }
  status(
    localStorage.getItem(key) === null ? 'Live preview • edits saved locally' : 'Draft saved locally',
  )
  refresh()
}
