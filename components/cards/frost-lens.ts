/** Frost Lens. Mount on a dedicated host with data-theme="light" or "dark". */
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

      input {
        background: var(--well);
        padding: 9px;
        border: 1px solid var(--line);
        border-radius: 9px;
        min-width: 0;
        width: 100%;
      }
      div {
        position: relative;
        width: 250px;
        height: 172px;
        display: grid;
        place-items: center;
        isolation: isolate;
        border-radius: 24px;
        overflow: hidden;
        background: #1b123b;
      }
      i {
        background: conic-gradient(
          from 30deg,
          #ff865f,
          #e747ab,
          #674df6,
          #173852,
          #3ec5ed,
          #ff865f
        );
        width: 202px;
        height: 195px;
        border-radius: 35% 65%;
        position: absolute;
        inset: -7px auto auto -6px;
        animation: roll 9s linear infinite;
        z-index: -1;
      }
      @keyframes roll {
        to {
          transform: rotate(360deg);
        }
      }
      article {
        border: 1px solid #ffffff63;
        border-radius: 17px;
        padding: 18px;
        background: #15102666;
        color: white;
        backdrop-filter: blur(12px);
        box-shadow:
          0 14px 32px #0d043755,
          inset 1px 1px #ffffff22;
        width: 197px;
      }
      b {
        display: block;
        margin-bottom: 18px;
        font-size: 19px;
      }
      output {
        float: right;
      }
      input {
        padding: 0;
        margin: 8px 0 0;
        accent-color: white;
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
      <i></i>
      <article>
        <b>Material</b
        ><label
          >Frost <output>12 px</output
          ><input type="range" value="12" max="30" aria-label="Frost radius"
        /></label>
      </article>
    </div>`
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!

  const input = $<HTMLInputElement>('input')
  input.oninput = () => {
    $('article').style.backdropFilter = 'blur(' + input.value + 'px)'
    $('output').textContent = input.value + ' px'
    props.onChange?.(input.valueAsNumber)
  }
}
