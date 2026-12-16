/** Presence Fan. Mount on a dedicated host with data-theme="light" or "dark". */
export interface Props {
  onChange?: (value: string) => void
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
        justify-content: center;
        margin: 21px 0 14px;
      }
      button {
        border: 3px solid var(--paper);
        width: 52px;
        height: 52px;
        font-size: 22px;
        border-radius: 50%;
        background: linear-gradient(#ffffff44, transparent), var(--c);
        color: white;
        margin-inline: -6px;
        transform: rotate(var(--r));
        position: relative;
        box-shadow: 0 4px 9px #0002;
      }
      button:hover,
      button:focus-visible,
      button[aria-pressed='true'] {
        z-index: 1;
        transform: translateY(-10px) scale(1.15);
      }
      output {
        display: block;
        text-align: center;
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
      <header><b>Collaborators</b><small>4 online</small></header>
      <main>
        <button aria-label="Ari" style="--r:-13deg;--c:#8d68df">A</button
        ><button aria-label="Theo" style="--r:-4deg;--c:#de6245">T</button
        ><button aria-label="Liz" style="--r:5deg;--c:#288492">L</button
        ><button aria-label="Mo" style="--r:14deg;--c:#b6336e">M</button>
      </main>
      <output>Ari · Editing</output>
    </section>`
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!
  const all = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s))

  const people = all('button')
  function inspect(i: number) {
    people.forEach((p, j) => (p.ariaPressed = String(j === i)))
    $('output').textContent =
      people[i].ariaLabel + ' · ' + ['Editing', 'Viewing', 'Reviewing', 'Presenting'][i]
  }
  people.forEach(
    (p, i) =>
      (p.onclick = () => {
        inspect(i)
        props.onChange?.(p.ariaLabel!)
      }),
  )
  inspect(0)
}
