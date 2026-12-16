// Revenue Chart · Mount on an empty div, then set data-theme to light or dark.
// Includes Lucide icons (ISC) · https://lucide.dev/license
export interface Props { onChange?: (value: string) => void; accent?: string }
export function mount(host: HTMLElement, props: Props = {}): void {
  const root = host.shadowRoot ?? host.attachShadow({ mode: 'open' })
  if (props.accent) host.style.setProperty('--facet-accent', props.accent)
  root.innerHTML = /* HTML */ `<style>
      :host {
        --paper: #fff;
        --text: #17171d;
        --muted: #737382;
        --line: #dddde6;
        --soft: #f1f1f6;
        --accent: #7146e6;
        color: var(--text);
        font:
          500 14px/1.4 'Inter Variable',
          system-ui,
          sans-serif;
      }
      :host([data-theme='dark']) {
        --paper: #212127;
        --text: #fafaff;
        --muted: #acacb9;
        --line: #383840;
        --soft: #303038;
        --accent: #b29afa;
      }
      * {
        box-sizing: border-box;
      }
      button,
      input,
      select,
      textarea {
        font: inherit;
        color: inherit;
        min-width: 0;
      }
      button {
        cursor: pointer;
        border: 0;
        background: none;
        padding: 0;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        transition: 0.22s;
      }
      button:hover {
        filter: brightness(1.12);
      }
      button:active {
        transform: scale(0.94);
      }
      button:disabled {
        cursor: default;
        opacity: 0.55;
      }
      svg {
        flex-shrink: 0;
        vertical-align: middle;
      }
      small {
        color: var(--muted);
        font-size: 12px;
      }
      [hidden] {
        display: none !important;
      }
      @keyframes enter {
        from {
          transform: translateY(6px) scale(0.95);
          opacity: 0;
        }
      }
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
      section {
        background: var(--paper);
        border: 1px solid var(--line);
        border-radius: 18px;
        padding: 18px;
        width: 260px;
        box-shadow: 0 10px 24px #0001;
      }
      div {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        color: var(--muted);
        font-size: 12px;
      }
      button {
        background: var(--soft);
        padding: 4px 8px;
        border-radius: 7px;
        font-size: 11px;
      }
      strong {
        display: inline-block;
        font-size: 24px;
        letter-spacing: -1px;
        margin: 3px 4px 0 0;
      }
      small {
        color: #21ba86;
      }
      section > svg {
        display: block;
        width: 100%;
        height: 72px;
        margin-top: 6px;
        background: repeating-linear-gradient(transparent 0 23px, var(--line) 23px 24px);
      }
      path {
        transition: d 0.6s;
      }
      @media (prefers-reduced-motion: reduce) {
        *,
        *::before,
        *::after {
          animation-duration: 0.01ms !important;
          animation-iteration-count: 1 !important;
          transition: none !important;
        }
      }
    </style>
    <section>
      <div>
        Revenue<button>
          7 days
          <svg
            aria-hidden="true"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </div>
      <strong>$12,840</strong> <small>↗ 18.2%</small
      ><svg viewBox="0 0 225 80">
        <defs>
          <linearGradient id="fade" x2="0" y2="1">
            <stop stop-color="#42e3ad" stop-opacity=".42" />
            <stop offset="1" stop-color="#42e3ad" stop-opacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 66 L14 57 23 59 38 41 47 46 54 43 67 55 76 45 88 42 104 22 116 30 122 28 133 37 140 33 154 46 170 22 180 27 194 12 204 16 214 7 222 9V80H0Z"
          fill="url(#fade)"
        />
        <path
          d="M0 66 L14 57 23 59 38 41 47 46 54 43 67 55 76 45 88 42 104 22 116 30 122 28 133 37 140 33 154 46 170 22 180 27 194 12 204 16 214 7 222 9"
          stroke="#31d39a"
          fill="none"
          stroke-width="2.5"
        />
      </svg>
    </section>`
  const $ = (selector: string) => root.querySelector<HTMLElement>(selector)!
  const all = (selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector))
  const button = $('button')
  button.onclick = () => {
    const on = button.classList.toggle('on')
    button.innerHTML =
      (on ? '30 days' : '7 days') +
      ' <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>'
    $('strong').textContent = on ? '$46,239' : '$12,840'
    $('small').textContent = on ? '↗ 11.3%' : '↗ 18.2%'
    const d = on
      ? 'M0 70 L14 39 23 49 38 33 47 41 54 37 67 42 76 34 88 30 104 39 116 44 122 36 133 29 140 31 154 22 170 30 180 14 194 17 204 10 214 16 222 5'
      : 'M0 66 L14 57 23 59 38 41 47 46 54 43 67 55 76 45 88 42 104 22 116 30 122 28 133 37 140 33 154 46 170 22 180 27 194 12 204 16 214 7 222 9'
    all('path')
      .slice(-2)
      .forEach((p, i) => p.setAttribute('d', d + (i ? '' : 'V80H0Z')))
  }
}
