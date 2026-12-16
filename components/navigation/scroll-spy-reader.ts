/** Scroll Spy Reader. Mount on a dedicated host with data-theme="light" or "dark". */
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
      section {
        padding: 12px;
      }
      nav {
        display: flex;
        position: relative;
      }
      button {
        flex: 1;
        background: none;
        font-size: 12px;
      }
      i {
        position: absolute;
        inset: auto auto 0 0;
        height: 2px;
        width: 33.33%;
        background: var(--accent);
        transition: transform 0.32s var(--spring);
      }
      main {
        height: 120px;
        overflow: auto;
        scroll-snap-type: y mandatory;
        overscroll-behavior: contain;
      }
      article {
        height: 120px;
        scroll-snap-align: start;
        padding: 12px;
      }
      p {
        color: var(--muted);
        margin: 6px 0;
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
      }
    </style>
    <section>
      <nav aria-label="Jump to">
        <i></i><button>Intro</button><button>Build</button><button>Ship</button>
      </nav>
      <main tabindex="0" aria-label="Article">
        <article>
          <b>01 / Explore</b>
          <p>Start with a question and identify the smallest useful change.</p>
        </article>
        <article>
          <b>02 / Prototype</b>
          <p>Connect a real interaction and try it with a keyboard.</p>
        </article>
        <article>
          <b>03 / Release</b>
          <p>Check the production build and share a working example.</p>
        </article>
      </main>
    </section>`
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!
  const all = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s))
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

  const pane = $('main'),
    links = all('button')
  let current = -1
  function update() {
    const n = Math.max(0, Math.min(2, Math.round(pane.scrollTop / 120)))
    if (n === current) return
    $('i').style.transform = 'translateX(' + n * 100 + '%)'
    links.forEach((b, i) => (b.ariaCurrent = String(i === n)))
    if (current >= 0) props.onChange?.(n)
    current = n
  }
  links.forEach(
    (b, i) =>
      (b.onclick = () =>
        pane.scrollTo({ top: i * 120, behavior: reduced() ? 'instant' : 'smooth' })),
  )
  pane.onscroll = update
  update()
}
