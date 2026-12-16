/** Allocation Mixer. Mount on a dedicated host with data-theme="light" or "dark". */
export interface Props {
  onChange?: (value: readonly number[]) => void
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
        margin: 16px 0;
        height: 13px;
        position: relative;
        overflow: hidden;
        border-radius: 8px;
      }
      i {
        position: absolute;
        inset: 0;
        transform-origin: left;
        transition: transform 0.2s ease;
        background: #805af0;
      }
      i:nth-child(2) {
        background: #fa8961;
      }
      i:last-child {
        background: #26bd93;
      }
      label {
        display: grid;
        grid-template-columns: 46px 1fr 34px;
        align-items: center;
        gap: 6px;
        font-size: 12px;
        margin-top: 8px;
      }
      small {
        text-align: right;
      }
      input {
        padding: 0;
        margin: 0;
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
      <header><b>Portfolio</b><output>100%</output></header>
      <main><i></i><i></i><i></i></main>
      <label>Stocks<input type="range" value="60" /><small></small></label
      ><label>Bonds<input type="range" value="25" /><small></small></label
      ><label>Cash<input type="range" value="15" /><small></small></label>
    </section>`

  const all = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s))

  const sliders = Array.from(root.querySelectorAll('input'))
  function paint() {
    let sum = 0
    const bars = all('i'),
      tags = all('small')
    sliders.forEach((s, i) => {
      bars[i].style.transform = 'translateX(' + sum + '%) scaleX(' + s.valueAsNumber / 100 + ')'
      sum += s.valueAsNumber
      tags[i].textContent = s.value + '%'
    })
  }
  sliders.forEach(
    (s, i) =>
      (s.oninput = () => {
        const a = sliders[(i + 1) % 3],
          b = sliders[(i + 2) % 3],
          remaining = 100 - s.valueAsNumber
        const total = a.valueAsNumber + b.valueAsNumber
        a.valueAsNumber = total
          ? Math.round((remaining * a.valueAsNumber) / total)
          : Math.floor(remaining / 2)
        b.valueAsNumber = remaining - a.valueAsNumber
        paint()
        props.onChange?.(sliders.map((x) => x.valueAsNumber))
      }),
  )
  paint()
}
