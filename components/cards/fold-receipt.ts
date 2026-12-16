/** Fold Receipt. Mount on a dedicated host with data-theme="light" or "dark". */
export interface Props {
  onChange?: (value: boolean) => void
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
      section {
        interpolate-size: allow-keywords;
        font: 13px monospace;
        border-radius: 6px;
        mask:
          linear-gradient(black 0 0) top/100% calc(100% - 5px) no-repeat,
          radial-gradient(6px at 50% 0, black 94%, transparent) bottom/12px 6px repeat-x;
        padding-bottom: 20px;
      }
      header {
        padding-bottom: 12px;
      }
      div {
        overflow: hidden;
        height: auto;
        transition: height 0.32s ease;
      }
      div[inert] {
        height: 0;
      }
      p {
        margin: 4px 0;
        color: var(--muted);
      }
      p b {
        float: right;
      }
      small {
        color: var(--accent);
      }
      footer {
        border-top: 1px dashed var(--muted);
        padding-top: 10px;
      }
      footer b {
        font-size: 19px;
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
      <header><b>Market #018</b><small>PAID</small></header>
      <div id="lines" inert>
        <p>Matcha <b>£4.00</b></p>
        <p>Pastry <b>£3.50</b></p>
        <p>Service <b>£0.75</b></p>
      </div>
      <footer>
        <b>£8.25</b><button aria-controls="lines" aria-expanded="false">Itemize ↓</button>
      </footer>
    </section>`
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
  function move(
    el: HTMLElement,
    frames: Keyframe[],
    duration = 380,
    easing = 'cubic-bezier(.2,1.28,.38,1)',
  ) {
    el.getAnimations().forEach((a) => a.cancel())
    if (!reduced()) el.animate(frames, { duration, easing })
  }

  const b = $('button'),
    lines = $('#lines')
  b.onclick = () => {
    const show = lines.inert
    lines.inert = !show
    b.ariaExpanded = String(show)
    b.textContent = show ? 'Fold ↑' : 'Itemize ↓'
    if (show)
      move(lines, [
        { transform: 'perspective(300px) rotateX(-76deg)', transformOrigin: 'top' },
        { transform: 'none', transformOrigin: 'top' },
      ])
    props.onChange?.(show)
  }
}
