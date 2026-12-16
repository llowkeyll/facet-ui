/** Threshold Gauge. Mount on a dedicated host with data-theme="light" or "dark". */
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
      input {
        background: var(--well);
        padding: 9px;
        border: 1px solid var(--line);
        border-radius: 9px;
        min-width: 0;
        width: 100%;
      }
      main {
        position: relative;
        width: 148px;
        height: 74px;
        margin: 14px auto 6px;
        overflow: hidden;
      }
      main:before {
        content: '';
        display: block;
        border-radius: 50%;
        width: 148px;
        height: 148px;
        background:
          radial-gradient(circle, var(--paper) 54%, transparent 55%),
          conic-gradient(from -90deg, #22b991 0 30%, #ffb035 30% 42%, #ff6570 42%);
      }
      i {
        position: absolute;
        width: 55px;
        height: 4px;
        border-radius: 6px;
        background: var(--ink);
        inset: auto auto 0 19px;
        transform-origin: right;
        transition: transform 0.46s var(--spring);
      }
      input {
        padding: 0;
      }
      small {
        text-align: center;
        display: block;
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
      <header><b>Capacity</b><output></output></header>
      <main><i></i></main>
      <input type="range" aria-label="Utilization" value="64" /><small role="status"></small>
    </section>`
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!

  const range = $<HTMLInputElement>('input')
  function update() {
    const n = range.valueAsNumber
    $('output').textContent = n + '%'
    $('i').style.transform = 'rotate(' + n * 1.8 + 'deg)'
    $('small').textContent = n >= 84 ? 'Near limit' : n >= 60 ? 'Elevated' : 'Normal'
  }
  range.oninput = () => {
    update()
    props.onChange?.(range.valueAsNumber)
  }
  update()
}
