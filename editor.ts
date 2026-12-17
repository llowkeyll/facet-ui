import { basicSetup } from 'codemirror'
import { EditorView, keymap } from '@codemirror/view'
import { javascript } from '@codemirror/lang-javascript'
import { oneDark } from '@codemirror/theme-one-dark'
import { transform } from 'sucrase'
import { source, icon, type Item } from './kit.ts'

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

export async function editor(
  dialog: HTMLDialogElement,
  item: Item,
  theme: string,
  finish: () => void,
) {
  const key = 'draft-' + item.id
  const initial = await source(item)
  if (!dialog.open) return

  const $ = <T extends HTMLElement = HTMLElement>(s: string) => dialog.querySelector<T>(s)!

  dialog.innerHTML = `<div class="bar"><strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(item.id)}.ts</small><button id="mode" aria-label="Toggle preview theme"></button><button id="reset">${icon('RotateCcw', 15)} Reset</button><button aria-label="Close" id="close">${icon('X', 16)}</button></div>
 <div class="work"><div class="demo"><div id="palette"></div><iframe sandbox="allow-scripts" title="Live component"></iframe><output></output></div><div class="code"></div></div>
 <div class="actions"><small role="status"></small><button id="download">${icon('Download', 15)} Download .ts</button><button class="primary">${icon('Copy', 15)} Copy code</button></div>`

  const frame = $<HTMLIFrameElement>('iframe')
  let timer = 0

  function status(s: string) {
    $('.actions small').textContent = s
  }

  function persistDraft(docText: string, announce = true): boolean {
    try {
      if (docText === initial) {
        localStorage.removeItem(key)
        if (announce) status('Original component')
      } else {
        localStorage.setItem(key, docText)
        if (announce) status('Draft saved locally')
      }
      return true
    } catch {
      if (announce) status('Storage full • download to keep changes')
      return false
    }
  }

  function runNow() {
    clearTimeout(timer)
    timer = 0
    refresh()
  }

  const view = new EditorView({
    doc: localStorage.getItem(key) ?? initial,
    parent: $('.code'),
    extensions: [
      basicSetup,
      javascript({ typescript: true }),
      EditorView.lineWrapping,
      keymap.of([
        {
          key: 'Mod-s',
          run: () => {
            const ok = persistDraft(view.state.doc.toString(), false)
            runNow()
            status(ok ? 'Preview updated • draft saved' : 'Preview updated • storage full')
            return true
          },
        },
        {
          key: 'Mod-Enter',
          run: () => {
            runNow()
            status('Preview updated')
            return true
          },
        },
      ]),
      theme === 'dark'
        ? oneDark
        : EditorView.theme({ '&': { background: '#fff', color: '#303035' } }),
      EditorView.updateListener.of((u) => {
        if (u.docChanged) {
          const s = u.state.doc.toString()
          persistDraft(s, true)
          clearTimeout(timer)
          timer = window.setTimeout(refresh, 380)
        }
      }),
    ],
  })

  function replaceHex(targetHex: string, nextHex: string) {
    const normalizedNext = nextHex.toLowerCase()
    const pattern = new RegExp(`#${targetHex.slice(1)}(?![0-9a-fA-F])`, 'gi')
    const edits = Array.from(view.state.doc.toString().matchAll(pattern), (m) => ({
      from: m.index!,
      to: m.index! + 7,
      insert: normalizedNext,
    }))
    if (edits.length) {
      view.dispatch({
        changes: edits,
        selection: { anchor: edits[0].from },
        scrollIntoView: true,
      })
    }
  }

  function palette() {
    const node = $('#palette')
    node.replaceChildren()
    const text = view.state.doc.toString()
    const matches = Array.from(text.matchAll(/#[0-9a-fA-F]{6}\b/g))
    const accent = Array.from(
      text.matchAll(/--accent\s*:[^;\n]*?(#[0-9a-fA-F]{6})\b/g),
      (m) => m[1].toLowerCase(),
    )
    const colors = [...new Set([...accent, ...matches.map((m) => m[0].toLowerCase())])].slice(
      0,
      8,
    )
    node.hidden = !colors.length

    for (const hex of colors) {
      let activeHex = hex
      const input = document.createElement('input')
      input.type = 'color'
      input.value = hex
      input.title = 'Replace ' + hex
      input.ariaLabel = input.title
      input.oninput = () => {
        replaceHex(activeHex, input.value)
        activeHex = input.value.toLowerCase()
        input.title = 'Replace ' + activeHex
        input.ariaLabel = input.title
      }
      node.append(input)
    }
  }

  function refresh() {
    palette()
    const isDark = theme === 'dark'
    frame.style.colorScheme = theme
    $('#mode').innerHTML = icon(isDark ? 'Sun' : 'Moon', 16)
    $('.demo').style.backgroundColor = isDark ? '#131318' : '#fafafa'
    $('.demo').style.setProperty('--dot', isDark ? '#29292f' : '#dedee8')
    $('output').textContent = ''

    try {
      const js = transform(view.state.doc.toString(), { transforms: ['typescript'] }).code.replaceAll(
        /<\/script/gi,
        '<\\/script',
      )
      const bg = isDark ? '#131318' : '#fafafa'
      const dot = isDark ? '#29292f' : '#dedee8'

      frame.srcdoc = `<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data: blob:"><style>html{background:${bg} radial-gradient(${dot} .85px,transparent 1px) center/16px 16px}body{margin:0;display:grid;place-items:center;min-height:100vh;color-scheme:${theme}}</style><div data-theme="${theme}"></div><script>const report=m=>{try{parent.postMessage(String(m),'*')}catch{}};window.onerror=m=>report(m);window.onunhandledrejection=e=>report(e&&e.reason?e.reason:'Unhandled promise rejection')</script><script type="module">${js}\nmount(document.querySelector('div'))</script>`
    } catch (e) {
      $('output').textContent = String(e)
    }
  }

  function onMessage(e: MessageEvent) {
    if (e.source === frame.contentWindow && typeof e.data === 'string') {
      $('output').textContent = e.data.slice(0, 250)
    }
  }

  window.addEventListener('message', onMessage)

  $('#mode').onclick = () => {
    theme = theme === 'dark' ? 'light' : 'dark'
    refresh()
  }

  $('#close').onclick = () => dialog.close()

  $('#reset').onclick = () => {
    view.dispatch({
      changes: { from: 0, to: view.state.doc.length, insert: initial },
      selection: { anchor: 0 },
    })
    persistDraft(initial, false)
    runNow()
    status('Reset to original')
  }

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
    const text = view.state.doc.toString()
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = item.id + '.ts'
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 2000)
    status(`Downloaded ${item.id}.ts`)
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
    localStorage.getItem(key) === null
      ? 'Live preview • edits saved locally'
      : 'Draft saved locally',
  )
  refresh()
  view.focus()
}