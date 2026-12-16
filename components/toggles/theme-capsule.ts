/** Theme Capsule. Mount on a dedicated host with data-theme="light" or "dark". */
export interface Props {
  onChange?: (value: 'light' | 'system' | 'dark') => void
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
      header,
      footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .theme-switching * {
        transition: none !important;
      }
      section[data-mode='dark'] {
        --paper: #151423;
        --ink: #fff;
        --muted: #c1bcda;
        --well: #302f41;
      }
      section[data-mode='light'] {
        --paper: white;
        --well: #f3f1fc;
        --ink: #211731;
        --muted: #625476;
      }
      div {
        display: flex;
        gap: 4px;
        margin-top: 14px;
      }
      button {
        flex: 1;
        font-size: 12px;
        padding: 9px 7px;
      }
      [aria-checked='true'] {
        background: #7347ed;
        color: white;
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
      <header><b>Appearance</b><small></small></header>
      <div role="radiogroup" aria-label="Preview theme">
        <button role="radio">Light</button><button role="radio">System</button
        ><button role="radio">Dark</button>
      </div>
    </section>`
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!
  const all = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s))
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

  const panel = $('section'),
    modes = ['light', 'system', 'dark'] as const
  function set(i: number) {
    const mode = modes[i]
    panel.classList.add('theme-switching')
    panel.dataset.mode =
      mode === 'system'
        ? matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light'
        : mode
    all('button').forEach((b, j) => (b.ariaChecked = String(i === j)))
    $('small').textContent = panel.dataset.mode
    requestAnimationFrame(() =>
      requestAnimationFrame(() => panel.classList.remove('theme-switching')),
    )
  }
  const initial = host.dataset.theme === 'dark' ? 2 : 0
  set(initial)
  roving(all('button'), initial, (i) => {
    set(i)
    props.onChange?.(modes[i])
  })
}
