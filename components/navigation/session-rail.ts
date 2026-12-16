/** Session Rail. Mount on a dedicated host with data-theme="light" or "dark". */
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
        margin: 10px 0 0 6px;
        position: relative;
        border-left: 2px solid var(--line);
      }
      button {
        display: flex;
        width: 100%;
        height: 37px;
        align-items: center;
        justify-content: space-between;
        padding-left: 20px;
        background: none;
        color: var(--muted);
      }
      button[aria-pressed='true'] {
        color: var(--accent);
        font-weight: 700;
      }
      i {
        position: absolute;
        inset: 13px auto auto -7px;
        background: var(--accent);
        height: 12px;
        width: 12px;
        border-radius: 50%;
        box-shadow: 0 0 0 5px #8969ff33;
        transition: transform 0.42s var(--spring);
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
      <header><b>Session history</b><small>3 versions</small></header>
      <main>
        <button aria-pressed="true">Current draft<small>Now</small></button
        ><button aria-pressed="false">Auto save<small>12:45</small></button
        ><button aria-pressed="false">Original<small>11:00</small></button><i></i>
      </main>
    </section>`
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!
  const all = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s))

  const versions = all('button')
  versions.forEach(
    (b, i) =>
      (b.onclick = () => {
        versions.forEach((v) => (v.ariaPressed = String(b === v)))
        $('i').style.transform = 'translateY(' + 37 * i + 'px)'
        props.onChange?.(i)
      }),
  )
}
