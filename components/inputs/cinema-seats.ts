// Cinema Seats · Set data-theme on the host to light or dark.
export interface Props { onChange?: (value: string) => void; accent?: string }
export function mount(host: HTMLElement, props: Props = {}): void {
  const root = host.shadowRoot ?? host.attachShadow({ mode: 'open' })
  if (props.accent) host.style.setProperty('--facet-accent', props.accent)
  root.innerHTML = /* HTML */ `<style>
      :host {
        --ink: #21212d;
        --paper: white;
        --soft: #f1f1f7;
        --muted: #646478;
        --edge: #dedee8;
        --accent: #6938d8;
        color: var(--ink);
        font:
          500 13px/1.4 'Inter Variable',
          system-ui,
          sans-serif;
      }
      :host([data-theme='dark']) {
        --ink: #fafaff;
        --paper: #202027;
        --soft: #303039;
        --muted: #b5b5c5;
        --edge: #383840;
        --accent: #b79aff;
      }
      * {
        box-sizing: border-box;
      }
      section {
        width: 254px;
        padding: 16px;
        border-radius: 18px;
        background: var(--paper);
        border: 1px solid var(--edge);
        box-shadow: 0 8px 20px #0001;
      }
      button,
      input {
        font: inherit;
        color: inherit;
        accent-color: var(--accent);
      }
      button {
        border: 0;
        background: var(--soft);
        border-radius: 10px;
        padding: 8px 11px;
        cursor: pointer;
        transition: 0.2s;
      }
      button:hover {
        filter: brightness(1.12);
      }
      button:active {
        transform: scale(0.93);
      }
      button:focus-visible,
      input:focus-visible {
        outline: 2px solid var(--accent);
        outline-offset: 2px;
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
        display: grid;
        grid-template-columns: repeat(8, 1fr);
        gap: 5px;
        margin: 14px 0;
      }
      div button {
        background: var(--soft);
        height: 20px;
        border-radius: 6px 6px 3px 3px;
        padding: 0;
        box-shadow: inset 0 -3px #0002;
      }
      div button:nth-child(8n + 4) {
        margin-right: 8px;
      }
      div button:disabled {
        background: var(--edge);
        opacity: 0.45;
        cursor: not-allowed;
      }
      div button[aria-pressed='true'] {
        background: #9662ff;
        transform: translateY(-2px);
        box-shadow: 0 3px 9px #9662ff66;
      }
      output {
        color: var(--accent);
        font-weight: bold;
      }
      footer button {
        padding: 4px 10px;
        font-size: 11px;
      }
      @media (prefers-reduced-motion: reduce) {
        * {
          transition: none !important;
          animation: none !important;
        }
      }
    </style>
    <section>
      <header><b>Choose seats</b><output aria-live="polite"></output></header>
      <div></div>
      <footer><small>£12 per seat</small><button>Clear</button></footer>
    </section>`
  const $ = (s: string) => root.querySelector<HTMLElement>(s)!
  const selected = new Set<number>()
  function total() {
    $('output').textContent = selected.size + ' · £' + selected.size * 12
  }
  for (let i = 0; i < 32; i++) {
    const seat = document.createElement('button')
    seat.ariaLabel = 'Seat ' + 'ABCD'[Math.floor(i / 8)] + ((i % 8) + 1)
    seat.disabled = [3, 10, 11, 17, 22, 23].includes(i)
    seat.setAttribute('aria-pressed', 'false')
    seat.onclick = () => {
      if (selected.has(i)) selected.delete(i)
      else selected.add(i)
      seat.setAttribute('aria-pressed', String(selected.has(i)))
      total()
    }
    $('div').append(seat)
  }
  $('footer button').onclick = () => {
    selected.clear()
    root.querySelectorAll('div button').forEach((b) => b.setAttribute('aria-pressed', 'false'))
    total()
  }
  total()
}
