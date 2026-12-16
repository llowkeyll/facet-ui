// Bill Splitter · Set data-theme on the host to light or dark.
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
      label {
        color: var(--muted);
        font-size: 11px;
        flex: 1;
        min-width: 0;
      }
      input {
        display: block;
        width: 100%;
        padding: 8px;
        margin-top: 4px;
        color: var(--ink);
        background: var(--soft);
        border-radius: 8px;
        border: 1px solid var(--edge);
        font-size: 15px;
      }
      div {
        display: flex;
        align-items: center;
        gap: 7px;
        margin: 12px 0;
      }
      small {
        flex: 1;
      }
      button {
        font-size: 12px;
        padding: 6px 10px;
      }
      button[aria-pressed='true'] {
        background: #43e7ad;
        color: #102b23;
      }
      footer {
        border-top: 1px dashed var(--edge);
        padding-top: 10px;
      }
      output {
        font-size: 20px;
        letter-spacing: -0.6px;
        font-weight: 700;
      }
      @media (prefers-reduced-motion: reduce) {
        * {
          transition: none !important;
          animation: none !important;
        }
      }
    </style>
    <section>
      <header>
        <label>Bill (£)<input type="number" min="0" step=".01" value="60" /></label
        ><label>People<input type="number" min="1" max="100" value="3" /></label>
      </header>
      <div>
        <small>Tip</small><button>0%</button><button aria-pressed="true">10%</button
        ><button>15%</button>
      </div>
      <footer>Each pays <output></output></footer>
    </section>`
  const $ = (s: string) => root.querySelector<HTMLElement>(s)!
  const [bill, people] = root.querySelectorAll('input')
  let tip = 10
  function update() {
    const valid =
      bill.value !== '' && people.value !== '' && bill.validity.valid && people.validity.valid
    const pennies = Math.round(bill.valueAsNumber * 100)
    if (!valid) {
      $('output').textContent = '—'
      return
    }
    const total = Math.round((pennies * (100 + tip)) / 100)
    const n = people.valueAsNumber
    const lower = Math.floor(total / n),
      extra = total % n
    const price = (v: number) => '£' + (v / 100).toFixed(2)
    $('output').textContent = extra
      ? extra + ' × ' + price(lower + 1) + ' + ' + (n - extra) + ' × ' + price(lower)
      : price(lower)
    $('output').style.fontSize = extra ? '12px' : ''
  }
  const options = root.querySelectorAll('button')
  options.forEach(
    (b) =>
      (b.onclick = () => {
        options.forEach((o) => o.setAttribute('aria-pressed', String(o === b)))
        tip = parseInt(b.innerText)
        update()
      }),
  )
  $('section').oninput = update
  update()
}
