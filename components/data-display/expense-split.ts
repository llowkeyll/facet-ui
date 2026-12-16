// Expense Split · Mount on an empty div, then set data-theme to light or dark.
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
      }
      i {
        width: 90px;
        height: 90px;
        background: conic-gradient(#9875ff 50%, #faba59 50% 80%, #32caac 80%);
        border-radius: 50%;
      }
      button {
        display: block;
        margin: 6px;
        padding-left: 9px;
        border-left: 4px solid var(--c);
      }
      small {
        display: block;
        margin-top: 12px;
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
      <div><i></i><span></span></div>
      <small>Total · £1,200</small>
    </section>`
  const $ = (selector: string) => root.querySelector<HTMLElement>(selector)!
  const all = (selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector))
  const values = ['Rent', 'Food', 'Travel']
  $('span').innerHTML = values
    .map(
      (v, i) =>
        '<button style="--c:' + ['#9875ff', '#faba59', '#32caac'][i] + '">' + v + '</button>',
    )
    .join('')
  all('button').forEach(
    (b, i) =>
      (b.onclick = () => ($('small').textContent = values[i] + ' · £' + [600, 360, 240][i])),
  )
}
