/** Inline Rename. Mount on a dedicated host with data-theme="light" or "dark". */
export interface Props {
  value?: string
  maxLength?: number
  accent?: string
  onChange?: (value: string) => void
}

const activeMounts = new WeakMap<HTMLElement, AbortController>()

export function mount(host: HTMLElement, props: Props = {}): void {
  activeMounts.get(host)?.abort()
  const controller = new AbortController()
  activeMounts.set(host, controller)
  const root = host.shadowRoot ?? host.attachShadow({ mode: 'open' })
  if (props.accent && /^#[\da-f]{3}(?:[\da-f]{3})?$/i.test(props.accent)) {
    host.style.setProperty('--facet-accent', props.accent)
  }

  const maxLength = Math.max(1, Math.floor(props.maxLength ?? 32))
  let name = props.value?.trim() || 'Quarterly report'

  root.innerHTML = /* HTML */ `<style>
      :host {
        --ink: #211d30;
        --muted: #605971;
        --paper: #fff;
        --well: #f2f0f8;
        --line: #dedbe9;
        --accent: var(--facet-accent, #6334c7);
        --danger: #d9415c;
        --spring: cubic-bezier(0.19, 1.42, 0.36, 1);
        font:
          500 13px/1.4 'Inter Variable',
          system-ui,
          sans-serif;
        color: var(--ink);
        color-scheme: light;
      }
      :host([data-theme='dark']) {
        --ink: #faf9ff;
        --muted: #c2bdd2;
        --paper: #212129;
        --well: #30303b;
        --line: #43414e;
        --accent: var(--facet-accent, #c0a4ff);
        --danger: #ff8093;
        color-scheme: dark;
      }
      * {
        box-sizing: border-box;
      }
      [hidden] {
        display: none !important;
      }
      button,
      input,
      select {
        font: inherit;
        color: inherit;
        accent-color: var(--accent);
      }
      button {
        cursor: pointer;
        background: var(--well);
        border: 0;
        border-radius: 10px;
        padding: 8px 11px;
        transition: transform 0.28s var(--spring);
        touch-action: manipulation;
      }
      button:active:not(:disabled) {
        transform: scale(0.97);
      }
      button:disabled {
        cursor: default;
        opacity: 0.55;
      }
      :focus-visible {
        outline: 2px solid var(--accent);
        outline-offset: 2px;
      }
      ::selection {
        background: color-mix(in srgb, var(--accent) 32%, transparent);
      }

      section {
        width: 254px;
        padding: 15px;
        border: 1px solid var(--line);
        border-radius: 18px;
        background: var(--paper);
        box-shadow:
          0 10px 26px #09041a16,
          inset 0 1px #ffffff09;
        transition: border-color 0.3s;
      }
      section[data-state='saved'] {
        border-color: color-mix(in srgb, var(--accent) 55%, var(--line));
      }
      section[data-state='error'] {
        border-color: color-mix(in srgb, var(--danger) 55%, var(--line));
      }
      header,
      footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      header {
        margin-bottom: 10px;
      }
      footer {
        margin-top: 10px;
        color: var(--muted);
        font-size: 11px;
      }
      output {
        color: var(--muted);
        font-size: 11px;
      }
      section[data-state='saved'] output {
        color: var(--accent);
      }
      section[data-state='error'] output {
        color: var(--danger);
      }
      .count {
        font-size: 11px;
        font-variant-numeric: tabular-nums;
      }
      input {
        background: var(--well);
        padding: 9px;
        border: 1px solid var(--line);
        border-radius: 9px;
        min-width: 0;
        width: 100%;
      }
      .row {
        display: flex;
        width: 100%;
        height: 46px;
        align-items: center;
        gap: 9px;
        padding: 0 8px 0 7px;
        border: 1px solid var(--line);
        border-radius: 12px;
        background: var(--well);
        text-align: left;
        animation: swap-in 0.22s var(--spring);
      }
      .row:hover {
        border-color: color-mix(in srgb, var(--accent) 45%, var(--line));
      }
      .row:active {
        transform: scale(0.985);
      }
      .glyph {
        display: grid;
        width: 30px;
        height: 30px;
        flex: none;
        place-items: center;
        border-radius: 9px;
        background: color-mix(in srgb, var(--accent) 15%, var(--paper));
        color: var(--accent);
      }
      .glyph svg {
        width: 15px;
        height: 15px;
      }
      .text {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        font-size: 14px;
        font-weight: 600;
        letter-spacing: -0.01em;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .pencil {
        width: 14px;
        height: 14px;
        flex: none;
        color: var(--muted);
        opacity: 0.75;
        transition:
          color 0.2s,
          opacity 0.2s;
      }
      .row:hover .pencil,
      .row:focus-visible .pencil {
        color: var(--accent);
        opacity: 1;
      }
      .glyph svg,
      .pencil,
      .editor svg {
        fill: none;
        stroke: currentColor;
        stroke-linecap: round;
        stroke-linejoin: round;
      }
      .glyph svg {
        stroke-width: 1.5;
      }
      .pencil {
        stroke-width: 1.6;
      }
      .editor {
        padding: 0 6px;
      }
      .editor input {
        height: 32px;
        flex: 1;
        padding: 0 9px;
        border-radius: 9px;
        background: var(--paper);
        font-size: 14px;
        font-weight: 600;
      }
      .editor input:focus {
        border-color: var(--accent);
        outline: none;
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 20%, transparent);
      }
      .editor input[aria-invalid='true'] {
        border-color: var(--danger);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--danger) 18%, transparent);
      }
      .editor button {
        display: grid;
        width: 32px;
        height: 32px;
        flex: none;
        place-items: center;
        padding: 0;
        border-radius: 9px;
      }
      .editor svg {
        width: 14px;
        height: 14px;
        stroke-width: 2;
      }
      .primary {
        background: linear-gradient(135deg, #8156f8, #5a32ce);
        color: white;
        box-shadow:
          inset 0 1px 1px #fff5,
          0 4px 13px #7243ff33;
        font-weight: 600;
      }
      .primary:active:not(:disabled) {
        transform: scale(0.94);
      }
      .cancel {
        border: 1px solid var(--line);
        background: var(--paper);
        color: var(--muted);
      }
      @keyframes swap-in {
        from {
          opacity: 0;
          transform: scale(0.97);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        *,
        *::before,
        *::after {
          animation: none !important;
          transition: none !important;
          scroll-behavior: auto !important;
        }
      }
    </style>
    <section data-state="idle">
      <header><b>Rename</b><output role="status" id="status"></output></header>
      <button class="row" id="name" type="button">
        <span class="glyph" aria-hidden="true"
          ><svg viewBox="0 0 16 16">
            <path d="M9.3 2H4.4C3.6 2 3 2.6 3 3.4v9.2c0 .8.6 1.4 1.4 1.4h7.2c.8 0 1.4-.6 1.4-1.4V5.7z" />
            <path d="M9.3 2v3.7H13" /></svg
        ></span>
        <span class="text" id="text"></span>
        <svg class="pencil" aria-hidden="true" viewBox="0 0 16 16">
          <path d="M11.1 2.9a1.4 1.4 0 0 1 2 2L5.6 12.4 3 13l.6-2.6z" />
        </svg>
      </button>
      <form class="row editor" id="editor" novalidate hidden>
        <input
          id="input"
          type="text"
          autocomplete="off"
          autocapitalize="off"
          spellcheck="false"
          aria-label="File name"
          aria-describedby="hint"
        />
        <button class="primary" type="submit" aria-label="Save name" title="Save name">
          <svg aria-hidden="true" viewBox="0 0 16 16"><path d="m3.5 8.5 3 3 6-6.5" /></svg>
        </button>
        <button class="cancel" type="button" aria-label="Cancel rename" title="Cancel rename">
          <svg aria-hidden="true" viewBox="0 0 16 16"><path d="m4.5 4.5 7 7m0-7-7 7" /></svg>
        </button>
      </form>
      <footer>
        <small id="hint">Enter saves · Esc cancels</small
        ><small class="count" id="count" aria-hidden="true"></small>
      </footer>
    </section>`

  const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!
  const section = $('section')
  const nameButton = $<HTMLButtonElement>('#name')
  const text = $('#text')
  const form = $<HTMLFormElement>('#editor')
  const input = $<HTMLInputElement>('#input')
  const status = $<HTMLOutputElement>('#status')
  const count = $('#count')
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
  let resetTimer = 0

  function move(el: HTMLElement, frames: Keyframe[], duration: number, easing: string) {
    el.getAnimations().forEach((a) => a.cancel())
    if (!reduced()) el.animate(frames, { duration, easing })
  }
  function shake(el: HTMLElement) {
    move(
      el,
      [0, -8, 8, -5, 5, -2, 2, 0].map((x) => ({ transform: 'translateX(' + x + 'px)' })),
      360,
      'linear',
    )
  }
  function setStatus(message: string, state: 'idle' | 'editing' | 'saved' | 'error') {
    clearTimeout(resetTimer)
    status.textContent = message
    section.dataset.state = state
    if (state === 'saved') {
      resetTimer = window.setTimeout(() => {
        if (section.dataset.state === 'saved') setStatus('', 'idle')
      }, 1800)
    }
  }
  function paint() {
    text.textContent = name
    nameButton.setAttribute('aria-label', 'Rename ' + name)
    count.textContent = name.length + ' / ' + maxLength
  }

  function start() {
    input.maxLength = maxLength
    input.value = name
    input.removeAttribute('aria-invalid')
    count.textContent = name.length + ' / ' + maxLength
    nameButton.hidden = true
    form.hidden = false
    setStatus('Editing', 'editing')
    input.focus({ preventScroll: true })
    input.select()
  }
  function stop(focusBack = true) {
    form.hidden = true
    nameButton.hidden = false
    if (focusBack) nameButton.focus({ preventScroll: true })
  }
  function commit() {
    const next = input.value.trim().replace(/\s+/g, ' ')
    if (!next) {
      setStatus('Name required', 'error')
      input.setAttribute('aria-invalid', 'true')
      shake(input)
      input.focus({ preventScroll: true })
      return
    }
    stop()
    if (next === name) return setStatus('Unchanged', 'idle')
    name = next
    paint()
    setStatus('Saved', 'saved')
    props.onChange?.(name)
  }
  function cancel() {
    stop()
    setStatus('Cancelled', 'idle')
  }

  nameButton.addEventListener('click', start, { signal: controller.signal })
  form.addEventListener(
    'submit',
    (event) => {
      event.preventDefault()
      commit()
    },
    { signal: controller.signal },
  )
  $('.cancel').addEventListener('click', cancel, { signal: controller.signal })
  input.addEventListener(
    'input',
    () => {
      const next = input.value.trim()
      input.removeAttribute('aria-invalid')
      count.textContent = next.length + ' / ' + maxLength
      if (!next) return setStatus('Name required', 'error')
      setStatus(next === name ? 'Unchanged' : 'Unsaved changes', 'editing')
    },
    { signal: controller.signal },
  )
  root.addEventListener(
    'keydown',
    (rawEvent) => {
      const event = rawEvent as KeyboardEvent
      if (event.key !== 'Escape' || form.hidden) return
      event.preventDefault()
      event.stopPropagation()
      cancel()
    },
    { signal: controller.signal },
  )

  paint()
}
