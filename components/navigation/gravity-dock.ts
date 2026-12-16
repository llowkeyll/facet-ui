/** Gravity Dock. Mount on a dedicated host with data-theme="light" or "dark". */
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

      nav {
        display: flex;
        gap: 8px;
        border-radius: 19px;
        border: 1px solid var(--line);
        background: var(--paper);
        padding: 10px;
        box-shadow: 0 10px 20px #0002;
      }
      button {
        width: 38px;
        height: 38px;
        position: relative;
        padding: 0;
        font-size: 23px;
        line-height: 1;
        background: linear-gradient(#ffffff44, transparent), var(--tile);
        color: white;
        box-shadow: inset 0 1px 2px #fff6;
        transform: translateY(var(--lift, 0)) scale(var(--size, 1));
        transform-origin: bottom;
      }
      button[aria-pressed='true']:after {
        position: absolute;
        content: '';
        inset: auto 44% -7px;
        height: 4px;
        background: var(--accent);
        border-radius: 10px;
      }
      output {
        display: block;
        text-align: center;
        margin-top: 13px;
        color: var(--muted);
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
    <nav aria-label="Tools">
      <button aria-label="Draw" aria-pressed="true" style="--tile:#8150ef">✎</button
      ><button aria-label="Shapes" aria-pressed="false" style="--tile:#e55c41">◈</button
      ><button aria-label="Layers" aria-pressed="false" style="--tile:#137bd6">▤</button
      ><button aria-label="Inspect" aria-pressed="false" style="--tile:#098b83">⌕</button
      ><button aria-label="Export" aria-pressed="false" style="--tile:#ce437d">↗</button>
    </nav>
    <output>Draw</output>`
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!
  const all = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s))
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

  const tools = all('button'),
    nav = $('nav')
  nav.onpointermove = (e) => {
    if (reduced() || e.pointerType !== 'mouse') return
    const local = e.clientX - nav.getBoundingClientRect().x
    tools.forEach((b, i) => {
      const w = Math.exp(-(((local - 30 - i * 46) / 38) ** 2))
      b.style.setProperty('--size', String(1 + 0.34 * w))
      b.style.setProperty('--lift', -9 * w + 'px')
    })
  }
  nav.onpointerleave = () =>
    tools.forEach((b) => {
      b.style.removeProperty('--size')
      b.style.removeProperty('--lift')
    })
  tools.forEach(
    (b) =>
      (b.onclick = () => {
        tools.forEach((t) => (t.ariaPressed = String(t === b)))
        $('output').textContent = b.ariaLabel
        props.onChange?.(b.ariaLabel!)
      }),
  )
}
