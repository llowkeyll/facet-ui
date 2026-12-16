/** Signal Console. Mount on a dedicated host with data-theme="light" or "dark". */
export interface Props {
  onChange?: (value: string) => void
}
export function mount(host: HTMLElement, props: Props = {}): void {
  const root = host.shadowRoot ?? host.attachShadow({ mode: 'open' })
  root.innerHTML = /* HTML */ `<style>
      :host {
        --ink: #211d30;
        --muted: #605971;
        --paper: #fff;
        --well: #f2f0f8;
        --line: #dedbe9;
        --accent: #6334c7;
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
        --accent: #c0a4ff;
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

      section {
        width: 254px;
        padding: 15px;
        border: 1px solid var(--line);
        border-radius: 18px;
        background: var(--paper);
        box-shadow:
          0 10px 26px #09041a16,
          inset 0 1px #ffffff09;
      }
      small {
        color: var(--muted);
        font-size: 11px;
      }
      input {
        background: var(--well);
        padding: 9px;
        border: 1px solid var(--line);
        border-radius: 9px;
        min-width: 0;
        width: 100%;
      }
      section {
        padding: 9px;
      }
      button {
        display: flex;
        justify-content: space-between;
        width: 100%;
        background: none;
        padding: 6px 10px;
        font-size: 12px;
      }
      button:hover,
      button:focus {
        background: var(--well);
        color: var(--accent);
      }
      input {
        margin-bottom: 6px;
      }
      output {
        display: block;
        text-align: center;
        color: var(--accent);
        font-size: 11px;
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
    <section>
      <input aria-label="Filter commands" placeholder="⌕  Run command…" type="search" />
      <div role="menu" aria-label="Commands">
        <button role="menuitem">New branch <small>01</small></button
        ><button role="menuitem">Open terminal <small>02</small></button
        ><button role="menuitem">Run tests <small>03</small></button
        ><button role="menuitem">Publish build <small>04</small></button>
      </div>
      <output></output>
    </section>`
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!
  const all = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s))
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
  function move(
    el: HTMLElement,
    frames: Keyframe[],
    duration = 380,
    easing = 'cubic-bezier(.2,1.28,.38,1)',
  ) {
    el.getAnimations().forEach((a) => a.cancel())
    if (!reduced()) el.animate(frames, { duration, easing })
  }
  function roving(nodes: HTMLElement[], active: number, select: (i: number) => void) {
    const focus = (i: number) => {
      nodes.forEach((b, j) => (b.tabIndex = i === j ? 0 : -1))
      active = i
    }
    focus(active)
    nodes.forEach((el, i) => {
      el.onclick = () => {
        focus(i)
        select(i)
      }
      el.onkeydown = (e) => {
        let next = active
        if (e.key === 'Home') next = 0
        else if (e.key === 'End') next = nodes.length - 1
        else if (['ArrowRight', 'ArrowDown'].includes(e.key)) next = (i + 1) % nodes.length
        else if (['ArrowLeft', 'ArrowUp'].includes(e.key))
          next = (i + nodes.length - 1) % nodes.length
        else return
        e.preventDefault()
        focus(next)
        nodes[next].focus()
        if (el.getAttribute('role') === 'tab' || el.getAttribute('role') === 'radio') select(next)
      }
    })
  }

  const input = $<HTMLInputElement>('input'),
    buttons = all('button')
  function filter() {
    const q = input.value.trim().toLowerCase()
    const visible = buttons.filter((b) => {
      b.hidden = !b.textContent!.toLowerCase().includes(q)
      return !b.hidden
    })
    $('output').textContent = visible.length ? '' : 'No results'
    visible.forEach((b, i) =>
      move(
        b,
        [
          { transform: 'translateY(' + (-8 - i * 3) + 'px)' },
          { transform: 'translateY(2px)', offset: 0.6 },
          { transform: 'none' },
        ],
        300 + i * 30,
      ),
    )
    roving(visible, 0, (i) => {
      const action = visible[i].firstChild!.textContent!.trim()
      input.value = ''
      filter()
      $('output').textContent = action + ' selected'
      input.focus()
      props.onChange?.(action)
    })
  }
  input.oninput = filter
  input.onkeydown = (e) => {
    const first = buttons.find((b) => !b.hidden)
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      first?.focus()
    }
    if (e.key === 'Enter') first?.click()
  }
  $('section').onkeydown = (e) => {
    if (e.key === 'Escape') {
      e.stopPropagation()
      input.value = ''
      filter()
      input.focus()
    }
  }
  filter()
}
