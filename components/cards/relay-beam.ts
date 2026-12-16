/** Relay Beam. Mount on a dedicated host with data-theme="light" or "dark". */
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
      div {
        position: relative;
        border-radius: 20px;
        padding: 2px;
        overflow: hidden;
        isolation: isolate;
        background: var(--line);
        box-shadow: 0 10px 30px #7a41e323;
      }
      div:before {
        content: '';
        position: absolute;
        inset: -110% -50%;
        z-index: -1;
        background: conic-gradient(transparent 50%, #8a67ff 85%, #75ebfe 98%, transparent);
        animation: beam 3s linear infinite;
      }
      @keyframes beam {
        to {
          transform: rotate(360deg);
        }
      }
      div.off:before {
        visibility: hidden;
        animation-play-state: paused;
      }
      small {
        color: var(--accent);
      }
      strong {
        font-size: 25px;
        display: block;
        margin: 12px 0;
        letter-spacing: -1px;
      }
      button {
        width: 100%;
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
      <section>
        <header><b>◉　Relay</b><small>Connected</small></header>
        <strong>EU West</strong><button>Disconnect</button>
      </section>
    </div>`
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!

  $('button').onclick = () => {
    const off = $('div').classList.toggle('off')
    $('button').textContent = off ? 'Connect' : 'Disconnect'
    $('small').textContent = off ? 'Offline' : 'Connected'
    props.onChange?.(!off)
  }
}
