/** Shortcut Recorder · capture, reset, and clear an accessible keyboard chord. */
export interface Props {
  accent?: string
  defaultShortcut?: string
  onChange?: (shortcut: string | null) => void
}

export function mount(host: HTMLElement, props: Props = {}): void {
  const root = host.shadowRoot ?? host.attachShadow({ mode: 'open' })
  if (props.accent) host.style.setProperty('--facet-accent', props.accent)

  root.innerHTML = /* HTML */ `<style>
    :host {
      --paper: #211f29;
      --well: #17161d;
      --ink: #f8f6ff;
      --muted: #aaa4ba;
      --line: #ffffff1c;
      --accent: var(--facet-accent, #b29afa);
      display: block;
      width: 100%;
      color: var(--ink);
      font: 500 13px/1.45 'Inter Variable', system-ui, sans-serif;
      color-scheme: dark;
    }
    :host([data-theme='light']) {
      --paper: #ffffff;
      --well: #f4f1f8;
      --ink: #211d30;
      --muted: #6d6879;
      --line: #211d301c;
      --accent: var(--facet-accent, #6334c7);
      color-scheme: light;
    }
    * { box-sizing: border-box; }
    button { color: inherit; font: inherit; }
    .panel {
      width: min(100%, 360px);
      margin: auto;
      padding: 17px;
      overflow: hidden;
      border: 1px solid var(--line);
      border-radius: 19px;
      background: radial-gradient(ellipse at 100% 0, color-mix(in srgb, var(--accent) 17%, transparent), transparent 54%), var(--paper);
      box-shadow: inset 0 1px #ffffff12, 0 16px 34px #0004;
      animation: arrive .42s cubic-bezier(.2, 1.15, .3, 1) both;
    }
    header, footer, .actions { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
    header { margin-bottom: 17px; }
    .eyebrow, .state { color: var(--muted); font: 10px ui-monospace, SFMono-Regular, monospace; letter-spacing: .1em; text-transform: uppercase; }
    .state { display: inline-flex; align-items: center; gap: 6px; letter-spacing: .04em; }
    .state::before { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); content: ''; box-shadow: 0 0 10px var(--accent); }
    .field-label { display: block; margin-bottom: 8px; color: var(--muted); font-size: 11px; }
    .shortcut {
      display: flex;
      min-height: 62px;
      align-items: center;
      justify-content: center;
      gap: 7px;
      padding: 10px;
      border: 1px solid var(--line);
      border-radius: 13px;
      background: linear-gradient(135deg, color-mix(in srgb, var(--accent) 12%, var(--well)), var(--well));
    }
    kbd {
      min-width: 32px;
      padding: 6px 9px;
      border: 1px solid color-mix(in srgb, var(--accent) 28%, var(--line));
      border-bottom-width: 3px;
      border-radius: 8px;
      background: var(--paper);
      color: var(--ink);
      font: 650 12px/1.2 ui-monospace, SFMono-Regular, monospace;
      text-align: center;
      box-shadow: 0 4px 12px #0002;
    }
    .plus { color: var(--muted); font: 11px ui-monospace, monospace; }
    .actions { justify-content: flex-start; margin-top: 13px; }
    button {
      min-height: 34px;
      padding: 7px 10px;
      border: 1px solid var(--line);
      border-radius: 9px;
      background: color-mix(in srgb, var(--accent) 12%, var(--paper));
      cursor: pointer;
      transition: transform .22s cubic-bezier(.2, 1.3, .32, 1), border-color .18s, background .18s;
    }
    button:hover { border-color: color-mix(in srgb, var(--accent) 60%, var(--line)); background: color-mix(in srgb, var(--accent) 19%, var(--paper)); }
    button:active { transform: scale(.97); }
    button:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
    #record[aria-pressed='true'] { border-color: var(--accent); background: color-mix(in srgb, var(--accent) 22%, var(--paper)); }
    #reset { background: transparent; color: var(--muted); }
    .hint { min-height: 15px; margin: 10px 0 0; color: var(--muted); font-size: 10px; }
    footer { margin-top: 12px; padding-top: 10px; border-top: 1px solid var(--line); color: var(--muted); font-size: 10px; }
    output { color: var(--accent); font: 10px ui-monospace, SFMono-Regular, monospace; }
    .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; clip-path: inset(50%); }
    .panel[data-recording='true'] .shortcut { border-color: var(--accent); box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 17%, transparent), inset 0 0 22px color-mix(in srgb, var(--accent) 8%, transparent); }
    @keyframes arrive { from { opacity: 0; transform: translate3d(0, 7px, 0) scale(.97); } to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); } }
    @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; } }
  </style>
  <section class="panel" aria-label="Keyboard shortcut setting">
    <header><span class="eyebrow">KEY BINDING / 01</span><span class="state" id="state">SAVED</span></header>
    <span class="field-label">Open command palette</span>
    <div class="shortcut" id="chord" aria-label="Current shortcut"></div>
    <div class="actions">
      <button id="record" type="button" aria-pressed="false" aria-describedby="hint">Record shortcut</button>
      <button id="reset" type="button">Reset</button>
    </div>
    <p class="hint" id="hint">Select Record, then press your key combination. Escape cancels.</p>
    <footer><span>Keyboard accessible · local preview</span><output id="status" aria-live="polite">READY</output></footer>
    <span class="sr-only" id="announcement" aria-live="polite"></span>
  </section>`

  const panel = root.querySelector<HTMLElement>('.panel')!
  const chord = root.querySelector<HTMLElement>('#chord')!
  const record = root.querySelector<HTMLButtonElement>('#record')!
  const reset = root.querySelector<HTMLButtonElement>('#reset')!
  const state = root.querySelector<HTMLElement>('#state')!
  const status = root.querySelector<HTMLOutputElement>('#status')!
  const announcement = root.querySelector<HTMLElement>('#announcement')!
  const hint = root.querySelector<HTMLElement>('#hint')!
  const defaultShortcut = props.defaultShortcut?.trim() || 'Ctrl + K'
  let shortcut: string | null = defaultShortcut
  let recording = false

  const display = (value: string | null) => {
    chord.replaceChildren()
    const parts = value ? value.split(' + ').filter(Boolean) : ['No shortcut']
    parts.forEach((part, index) => {
      if (index) {
        const plus = document.createElement('span')
        plus.className = 'plus'
        plus.textContent = '+'
        plus.setAttribute('aria-hidden', 'true')
        chord.append(plus)
      }
      const key = document.createElement('kbd')
      key.textContent = part
      chord.append(key)
    })
    chord.setAttribute('aria-label', value ? `Current shortcut ${value}` : 'No shortcut assigned')
    announcement.textContent = value ? `Shortcut set to ${value}` : 'Shortcut cleared'
  }
  const finish = (message: string) => {
    recording = false
    panel.dataset.recording = 'false'
    record.setAttribute('aria-pressed', 'false')
    state.textContent = 'SAVED'
    status.textContent = message
    hint.textContent = 'Select Record, then press your key combination. Escape cancels.'
  }
  display(shortcut)

  record.onclick = () => {
    recording = true
    panel.dataset.recording = 'true'
    record.setAttribute('aria-pressed', 'true')
    state.textContent = 'RECORDING'
    status.textContent = 'PRESS KEYS'
    hint.textContent = 'Press a key combination. Escape cancels; Backspace clears.'
    record.focus()
  }
  reset.onclick = () => {
    shortcut = defaultShortcut
    display(shortcut)
    finish('RESET')
    props.onChange?.(shortcut)
  }
  root.addEventListener('keydown', (rawEvent) => {
    const event = rawEvent as KeyboardEvent
    if (!recording || event.isComposing) return
    if (event.key === 'Escape') {
      event.preventDefault()
      finish('CANCELLED')
      return
    }
    if (event.key === 'Tab') {
      finish('CANCELLED')
      return
    }
    if (['Shift', 'Control', 'Alt', 'Meta'].includes(event.key)) {
      status.textContent = 'PRESS A KEY'
      return
    }
    event.preventDefault()
    if (event.key === 'Backspace' || event.key === 'Delete') {
      shortcut = null
    } else {
      const parts: string[] = []
      if (event.ctrlKey) parts.push('Ctrl')
      if (event.altKey) parts.push('Alt')
      if (event.shiftKey) parts.push('Shift')
      if (event.metaKey) parts.push('Meta')
      const special: Record<string, string> = {
        ' ': 'Space', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→', ArrowUp: '↑',
        Backspace: 'Backspace', Delete: 'Delete', Enter: 'Enter', Escape: 'Esc',
      }
      const key = special[event.key] ?? (event.key.length === 1 ? event.key.toUpperCase() : event.key)
      if (!key || ['Dead', 'Process', 'Unidentified'].includes(key)) return
      parts.push(key)
      shortcut = parts.join(' + ')
    }
    display(shortcut)
    finish(shortcut ? 'CAPTURED' : 'CLEARED')
    props.onChange?.(shortcut)
  })
}
