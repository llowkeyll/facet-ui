/** Waveform Trimmer. Mount on a dedicated host with data-theme="light" or "dark". */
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
        height: 62px;
        display: flex;
        gap: 2px;
        align-items: center;
        margin: 10px 0;
      }
      i {
        flex: 1;
        border-radius: 4px;
        background: var(--line);
        transform: scaleY(0.66);
        transition: transform 0.23s;
      }
      i.on {
        background: linear-gradient(#6abaff, #956aff);
        transform: none;
      }
      label {
        display: flex;
        align-items: center;
        font-size: 11px;
      }
      input {
        width: 82%;
        padding: 0;
        margin: 4px 0 4px auto;
      }
      output {
        font-size: 12px;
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
      <header><b>Trim clip</b><output></output></header>
      <div></div>
      <label>In<input type="range" min="0" max="29" value="4" /></label
      ><label>Out<input type="range" min="1" max="30" value="24" /></label>
    </section>`
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!
  const all = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s))

  for (let i = 0; i < 60; i++) {
    const bar = document.createElement('i')
    bar.style.height = 8 + 49 * Math.abs(Math.sin(i * 0.61) * Math.cos(i * 0.18)) + 'px'
    $('div').append(bar)
  }
  const [a, b] = root.querySelectorAll('input')
  function update() {
    const start = a.valueAsNumber,
      end = b.valueAsNumber
    all('i').forEach((bar, i) => bar.classList.toggle('on', i >= start * 2 && i < end * 2))
    $('output').textContent = start + '–' + end + 's · ' + (end - start) + 's'
  }
  $('section').oninput = (e) => {
    if (a.valueAsNumber >= b.valueAsNumber) {
      if (e.target === a) b.valueAsNumber = a.valueAsNumber + 1
      else a.valueAsNumber = b.valueAsNumber - 1
    }
    update()
    props.onChange?.([a.valueAsNumber, b.valueAsNumber])
  }
  update()
}
