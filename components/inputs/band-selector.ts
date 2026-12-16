/** Band Selector. Mount on a dedicated host with data-theme="light" or "dark". */
export interface Props {
  onChange?: (value: readonly [number, number]) => void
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
      div {
        height: 40px;
        background: repeating-linear-gradient(90deg, var(--line) 0 2px, transparent 2px 6px);
        margin: 12px 0;
        overflow: hidden;
      }
      i {
        display: block;
        height: 100%;
        background: linear-gradient(100deg, #7b4fffaa, #22b898cc);
        transform-origin: left;
        transition: transform 0.14s;
      }
      label {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 11px;
        margin: 6px 0;
      }
      input {
        padding: 0;
        width: 79%;
        margin-left: auto;
      }
      output {
        font-size: 11px;
        color: var(--accent);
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
      <header><b>Frequency</b><output></output></header>
      <div><i></i></div>
      <label>Low<input type="range" min="0" max="99" value="20" /></label
      ><label>High<input type="range" min="1" max="100" value="80" /></label>
    </section>`
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!

  const [low, high] = root.querySelectorAll('input')
  function paint() {
    const a = low.valueAsNumber,
      b = high.valueAsNumber
    $('i').style.transform = 'translateX(' + a + '%) scaleX(' + (b - a) / 100 + ')'
    $('output').textContent = a + ' – ' + b + ' Hz'
    low.ariaValueText = a + ' Hz'
    high.ariaValueText = b + ' Hz'
  }
  low.oninput = () => {
    low.valueAsNumber = Math.min(low.valueAsNumber, high.valueAsNumber - 1)
    paint()
  }
  high.oninput = () => {
    high.valueAsNumber = Math.max(high.valueAsNumber, low.valueAsNumber + 1)
    paint()
  }
  $('section').oninput = () => props.onChange?.([low.valueAsNumber, high.valueAsNumber])
  paint()
}
