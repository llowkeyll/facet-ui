// Gradient Studio · Set data-theme on the host to light or dark.
export interface Props { onChange?: (value: string) => void; accent?: string }
export function mount(host: HTMLElement, props: Props = {}): void {
  const root = host.shadowRoot ?? host.attachShadow({ mode: 'open' })
  if (props.accent) host.style.setProperty('--facet-accent', props.accent)
  root.innerHTML = /* HTML */ `<style>
      :host {
        --ink: #21212d;
        --paper: white;
        --soft: #f1f1f7;
        --muted: #646478;
        --edge: #dedee8;
        --accent: #6938d8;
        color: var(--ink);
        font:
          500 13px/1.4 'Inter Variable',
          system-ui,
          sans-serif;
      }
      :host([data-theme='dark']) {
        --ink: #fafaff;
        --paper: #202027;
        --soft: #303039;
        --muted: #b5b5c5;
        --edge: #383840;
        --accent: #b79aff;
      }
      * {
        box-sizing: border-box;
      }
      section {
        width: 254px;
        padding: 16px;
        border-radius: 18px;
        background: var(--paper);
        border: 1px solid var(--edge);
        box-shadow: 0 8px 20px #0001;
      }
      button,
      input {
        font: inherit;
        color: inherit;
        accent-color: var(--accent);
      }
      button {
        border: 0;
        background: var(--soft);
        border-radius: 10px;
        padding: 8px 11px;
        cursor: pointer;
        transition: 0.2s;
      }
      button:hover {
        filter: brightness(1.12);
      }
      button:active {
        transform: scale(0.93);
      }
      button:focus-visible,
      input:focus-visible {
        outline: 2px solid var(--accent);
        outline-offset: 2px;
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
      div {
        height: 78px;
        border-radius: 11px;
        background-size: 150%;
        transition: 0.3s;
      }
      div:hover {
        background-position: 100% 0;
      }
      header {
        margin: 10px 0;
      }
      input[type='color'] {
        border: 0;
        padding: 0;
        border-radius: 50%;
        width: 29px;
        height: 29px;
        overflow: hidden;
        cursor: pointer;
      }
      input::-webkit-color-swatch-wrapper {
        padding: 0;
      }
      input::-webkit-color-swatch {
        border: none;
      }
      output {
        display: block;
        font: 11px monospace;
        overflow-wrap: anywhere;
        user-select: all;
        color: var(--muted);
      }
      @media (prefers-reduced-motion: reduce) {
        * {
          transition: none !important;
          animation: none !important;
        }
      }
    </style>
    <section>
      <div></div>
      <header>
        <input type="color" aria-label="Start color" value="#ff914d" /><input
          type="range"
          min="0"
          max="360"
          value="120"
          aria-label="Angle"
        /><input type="color" aria-label="End color" value="#7936ff" />
      </header>
      <output></output>
    </section>`
  const $ = (s: string) => root.querySelector<HTMLElement>(s)!
  const [a, angle, b] = root.querySelectorAll('input')
  function update() {
    const value = 'linear-gradient(' + angle.value + 'deg, ' + a.value + ', ' + b.value + ')'
    $('div').style.backgroundImage = value
    $('output').textContent = value
  }
  $('section').oninput = update
  update()
}
