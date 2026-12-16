/** Flux Launch. Mount on a dedicated host with data-theme="light" or "dark". */
export interface Props {
  onChange?: (value: boolean) => void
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

      div {
        padding: 32px;
      }
      button {
        position: relative;
        isolation: isolate;
        overflow: hidden;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 14px 28px;
        border-radius: 40px;
        background: linear-gradient(#9264ff, #5520c4);
        color: white;
        box-shadow:
          inset 0 1px 2px #ffffffcc,
          0 0 0 5px #8960ff29,
          0 9px 32px #6126d854;
        font-size: 16px;
        font-weight: 700;
      }
      i {
        font: 24px system-ui;
        transition: transform 0.5s var(--spring);
      }
      button[aria-pressed='true'] i {
        transform: rotate(135deg) scale(1.35);
      }
      button:before {
        position: absolute;
        content: '';
        width: 110px;
        height: 110px;
        inset: -55px auto auto -55px;
        transform: translate3d(var(--x, 50px), var(--y, 0px), 0);
        background: radial-gradient(#ffffff61, transparent 68%);
        z-index: -1;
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
    <div>
      <button aria-pressed="false"><i>✦</i> <span>Launch</span></button>
    </div>`
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

  const pad = $('div'),
    button = $('button')
  pad.onpointermove = (e) => {
    if (reduced() || e.pointerType !== 'mouse') return
    const r = pad.getBoundingClientRect(),
      x = e.clientX - r.x,
      y = e.clientY - r.y
    button.style.translate = (x - r.width / 2) * 0.16 + 'px ' + (y - r.height / 2) * 0.18 + 'px'
    button.style.setProperty('--x', x - 32 + 'px')
    button.style.setProperty('--y', y - 32 + 'px')
  }
  pad.onpointerleave = () => {
    button.style.translate = 'none'
    button.style.removeProperty('--x')
    button.style.removeProperty('--y')
  }
  button.onclick = () => {
    const on = button.ariaPressed !== 'true'
    button.ariaPressed = String(on)
    $('span').textContent = on ? 'In orbit' : 'Launch'
    props.onChange?.(on)
  }
}
