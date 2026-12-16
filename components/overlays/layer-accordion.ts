/** Layer Accordion. Mount on a dedicated host with data-theme="light" or "dark". */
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
      section {
        interpolate-size: allow-keywords;
        padding: 10px;
      }
      button {
        width: 100%;
        text-align: left;
        background: none;
        font-weight: 600;
      }
      button:after {
        content: '+';
        float: right;
        transition: transform 0.3s var(--spring);
      }
      button[aria-expanded='true']:after {
        transform: rotate(45deg);
      }
      div {
        height: 0;
        overflow: hidden;
        transition: height 0.32s ease;
        color: var(--muted);
        font-size: 12px;
        padding-inline: 10px;
        line-height: 2.3;
      }
      button[aria-expanded='true'] + div {
        height: auto;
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
      <button aria-controls="p0" aria-expanded="true">Typography</button>
      <div id="p0">Inter · Medium · 14 px</div>
      <button aria-controls="p1" aria-expanded="false">Spacing</button>
      <div id="p1">Inset · 16 px · Gap 8 px</div>
      <button aria-controls="p2" aria-expanded="false">Effects</button>
      <div id="p2">Blur · 20 px · 16%</div>
    </section>`

  const all = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s))

  const buttons = all('button')
  buttons.forEach(
    (b, i) =>
      (b.onclick = () => {
        const next = b.ariaExpanded === 'true' ? -1 : i
        buttons.forEach((el, j) => {
          el.ariaExpanded = String(j === next)
          el.nextElementSibling!.ariaHidden = String(j !== next)
        })
        props.onChange?.(next)
      }),
  )
}
