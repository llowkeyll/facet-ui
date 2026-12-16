/** Split Flap Clock. Mount on a dedicated host with data-theme="light" or "dark". */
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
      main {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
        font-size: 23px;
        margin: 13px 0;
      }
      div {
        border-radius: 9px;
        width: 44px;
        height: 57px;
        background: #16161d;
        position: relative;
        overflow: hidden;
        color: #ffc06a;
      }
      span {
        display: block;
        transition: transform 0.56s var(--spring);
      }
      i {
        display: grid;
        place-items: center;
        height: 57px;
        font: bold 34px monospace;
      }
      div:after {
        content: '';
        position: absolute;
        inset: 49% 0 auto;
        height: 2px;
        background: #0b0b10;
      }
      button {
        font-size: 12px;
      }
      output {
        font-size: 11px;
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
      <header><b>Departure</b><small>24h</small></header>
      <main aria-hidden="true">
        <div>
          <span
            ><i>0</i><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i><i>7</i><i>8</i><i>9</i></span
          >
        </div>
        <div>
          <span
            ><i>0</i><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i><i>7</i><i>8</i><i>9</i></span
          >
        </div>
        :
        <div>
          <span
            ><i>0</i><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i><i>7</i><i>8</i><i>9</i></span
          >
        </div>
        <div>
          <span
            ><i>0</i><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i><i>7</i><i>8</i><i>9</i></span
          >
        </div>
      </main>
      <footer><button>−15 min</button><output></output><button>+15 min</button></footer>
    </section>`
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!
  const all = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s))

  let value = 585
  function paint() {
    const digits =
      String(Math.floor(value / 60)).padStart(2, '0') + String(value % 60).padStart(2, '0')
    all('span').forEach(
      (el, i) => (el.style.transform = 'translateY(-' + Number(digits[i]) * 10 + '%)'),
    )
    $('output').textContent = digits.slice(0, 2) + ':' + digits.slice(2)
  }
  all('button').forEach(
    (b, i) =>
      (b.onclick = () => {
        value = (value + 1440 + (i ? 15 : -15)) % 1440
        paint()
        props.onChange?.(value)
      }),
  )
  paint()
}
