/** Spotlight Blueprint. Mount on a dedicated host with data-theme="light" or "dark". */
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

      small {
        color: var(--muted);
        font-size: 11px;
      }
      button {
        position: relative;
        text-align: left;
        isolation: isolate;
        width: 238px;
        height: 148px;
        background: linear-gradient(100deg, #101935, #0b1025);
        color: #fff;
        border-radius: 20px;
        overflow: hidden;
        padding: 20px;
        border: 1px solid #7096da66;
      }
      button:after {
        position: absolute;
        inset: 0;
        content: '';
        background:
          repeating-linear-gradient(90deg, #85c5ff22 0 1px, transparent 1px 16px),
          repeating-linear-gradient(#85c5ff22 0 1px, transparent 1px 16px);
        z-index: -1;
      }
      i {
        position: absolute;
        inset: -100px auto auto -100px;
        width: 200px;
        height: 200px;
        transform: translate3d(170px, 65px, 0);
        background: radial-gradient(#4783eecc, transparent 70%);
        z-index: -2;
        transition: transform 0.18s ease-out;
      }
      small {
        color: #d5ebff;
        letter-spacing: 1px;
      }
      b {
        display: block;
        font-size: 26px;
        letter-spacing: -1px;
        margin: 20px 0 5px;
      }
      span {
        font-size: 12px;
      }
      @media (prefers-reduced-motion: reduce) {
        *,
        *::before,
        *::after {
          animation: none !important;
          transition: none !important;
          scroll-behavior: auto !important;
        }
      }</style
    ><button aria-pressed="false">
      <i></i><small>FIELD NOTES　 /　 01</small><b>Blueprint</b><span>Move to illuminate</span>
    </button>`
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

  const b = $('button')
  b.onpointermove = (e) => {
    if (reduced() || b.ariaPressed === 'true') return
    const r = b.getBoundingClientRect()
    $('i').style.transform =
      'translate3d(' + (e.clientX - r.x) + 'px,' + (e.clientY - r.y) + 'px,0)'
  }
  b.onclick = () => {
    const lock = b.ariaPressed !== 'true'
    b.ariaPressed = String(lock)
    $('span').textContent = lock ? 'Light pinned' : 'Move to illuminate'
    props.onChange?.(lock)
  }
}
