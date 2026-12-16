/** Pixel Loupe. Mount on a dedicated host with data-theme="light" or "dark". */
export interface Props {
  onChange?: (value: number) => void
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
      section {
        padding: 11px;
      }
      main {
        height: 129px;
        border-radius: 10px;
        position: relative;
        overflow: hidden;
        touch-action: none;
        cursor: crosshair;
      }
      main,
      i:before {
        background: repeating-conic-gradient(
            from 45deg,
            #9a68ed 0 25%,
            #f7b1a0 0 50%,
            #4c35a2 0 75%,
            #ffcb57 0
          )
          0 0/32px 32px;
      }
      i {
        position: absolute;
        inset: 0 auto auto 0;
        display: block;
        width: 64px;
        height: 64px;
        overflow: hidden;
        border-radius: 50%;
        outline: 3px solid white;
        box-shadow: 0 5px 16px #12043177;
        pointer-events: none;
      }
      i:before {
        content: '';
        position: absolute;
        inset: 0;
        width: 230px;
        height: 129px;
        transform-origin: 0 0;
        transform: var(--zoom);
      }
      footer {
        margin-top: 8px;
      }
      button {
        padding: 5px 12px;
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
      <main tabindex="0" role="group" aria-label="Magnifier. Use arrows to move"><i></i></main>
      <footer><small>Arrow keys to pan</small><button>2×</button></footer>
    </section>`
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!

  const pad = $('main'),
    lens = $('i')
  let x = 104,
    y = 68,
    z = 2
  function draw() {
    x = Math.min(230, Math.max(0, x))
    y = Math.min(129, Math.max(0, y))
    lens.style.transform = 'translate3d(' + (x - 32) + 'px,' + (y - 32) + 'px,0)'
    lens.style.setProperty(
      '--zoom',
      'translate(' + (32 - x * z) + 'px,' + (32 - y * z) + 'px) scale(' + z + ')',
    )
  }
  pad.onpointermove = (e) => {
    const r = pad.getBoundingClientRect()
    x = e.clientX - r.x
    y = e.clientY - r.y
    draw()
  }
  pad.onkeydown = (e) => {
    if (!e.key.startsWith('Arrow')) return
    e.preventDefault()
    x += e.key === 'ArrowRight' ? 8 : e.key === 'ArrowLeft' ? -8 : 0
    y += e.key === 'ArrowUp' ? -8 : e.key === 'ArrowDown' ? 8 : 0
    draw()
  }
  $('button').onclick = () => {
    z = z === 2 ? 3 : 2
    $('button').textContent = z + '×'
    draw()
    props.onChange?.(z)
  }
  draw()
}
