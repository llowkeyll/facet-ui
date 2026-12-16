/** Radar Skills. Mount on a dedicated host with data-theme="light" or "dark". */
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
      input {
        background: var(--well);
        padding: 9px;
        border: 1px solid var(--line);
        border-radius: 9px;
        min-width: 0;
        width: 100%;
      }
      section {
        display: grid;
        grid-template-columns: 1fr 87px;
        gap: 8px;
        align-items: center;
      }
      svg {
        width: 100%;
        fill: none;
        stroke: var(--muted);
        stroke-width: 0.7;
      }
      #area {
        stroke: #ac83fe;
        fill: #8553fa66;
        stroke-width: 2;
      }
      label {
        display: block;
        font-size: 11px;
      }
      input {
        display: block;
        margin: 1px 0 6px;
        padding: 0;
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
      <svg viewBox="-60 -60 120 120" aria-label="Skill levels" role="img">
        <polygon points="0,-52 52,0 0,52 -52,0" />
        <polygon points="0,-26 26,0 0,26 -26,0" />
        <path d="M0 -52V52M-52 0H52" />
        <polygon id="area" />
      </svg>
      <main>
        <label>Design<input type="range" value="90" /></label
        ><label>Motion<input type="range" value="65" /></label
        ><label>Code<input type="range" value="82" /></label
        ><label>Testing<input type="range" value="50" /></label>
      </main>
    </section>`
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!

  const sliders = Array.from(root.querySelectorAll('input'))
  function paint() {
    const values = sliders.map((s) => s.valueAsNumber)
    $('#area').setAttribute(
      'points',
      values
        .map((v, i) =>
          [Math.sin((i * Math.PI) / 2) * v * 0.52, -Math.cos((i * Math.PI) / 2) * v * 0.52].join(
            ',',
          ),
        )
        .join(' '),
    )
    return values
  }
  $('section').oninput = () => props.onChange?.(paint())
  paint()
}
