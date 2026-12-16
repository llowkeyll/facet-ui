/** Crop Framer. Mount on a dedicated host with data-theme="light" or "dark". */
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
      header,
      footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      section {
        padding: 10px;
      }
      main {
        height: 123px;
        overflow: hidden;
        border-radius: 10px;
        display: grid;
        place-items: center;
        background:
          radial-gradient(circle at 55% 40%, #ffeb9e 9%, transparent 10%),
          linear-gradient(148deg, transparent 54%, #3a2851 55%),
          linear-gradient(205deg, transparent 60%, #78446a 61%), linear-gradient(#dd4376, #faaa58);
      }
      i {
        width: 100px;
        height: 100px;
        border: 1px solid white;
        box-shadow: 0 0 0 150px #160d2a9c;
        transition: transform 0.44s var(--spring);
        background: linear-gradient(
          90deg,
          transparent 32%,
          #fff8 33%,
          transparent 34% 65%,
          #fff8 66%,
          transparent 67%
        );
      }
      footer {
        margin-top: 9px;
      }
      button {
        flex: 1;
        padding: 6px;
      }
      [aria-pressed='true'] {
        background: var(--ink);
        color: var(--paper);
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
      <main><i></i></main>
      <footer><button>1:1</button><button>4:3</button><button>16:9</button></footer>
    </section>`
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!
  const all = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s))

  const buttons = all('button')
  function crop(i: number) {
    $('i').style.transform = 'scaleX(' + [1, 4 / 3, 16 / 9][i] + ')'
    buttons.forEach((b, j) => (b.ariaPressed = String(i === j)))
  }
  buttons.forEach(
    (b, i) =>
      (b.onclick = () => {
        crop(i)
        props.onChange?.([1, 4 / 3, 16 / 9][i])
      }),
  )
  crop(1)
}
