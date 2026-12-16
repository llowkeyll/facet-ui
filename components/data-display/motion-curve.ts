// Motion Curve · Set data-theme on the host to light or dark.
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
        display: flex;
        align-items: center;
        gap: 14px;
        margin: 10px 0;
      }
      svg {
        width: 80px;
        fill: none;
        overflow: visible;
        background:
          linear-gradient(var(--edge) 1px, transparent 1px),
          linear-gradient(90deg, var(--edge) 1px, transparent 1px);
        background-size: 20px 20px;
      }
      label {
        display: block;
        font-size: 11px;
        color: var(--muted);
      }
      input {
        display: block;
        width: 120px;
        margin: 4px 0;
      }
      main {
        height: 4px;
        background: var(--edge);
        position: relative;
        margin: 14px 0 10px;
        border-radius: 5px;
      }
      i {
        display: block;
        width: 12px;
        height: 12px;
        background: #af83ff;
        box-shadow: 0 0 10px #9966ff88;
        border-radius: 50%;
        position: absolute;
        top: -4px;
      }
      output {
        font: 11px monospace;
        user-select: all;
      }
      button {
        font-size: 11px;
        padding: 5px 10px;
      }
      @media (prefers-reduced-motion: reduce) {
        * {
          transition: none !important;
          animation: none !important;
        }
      }
    </style>
    <section>
      <header><b>Motion curve</b><button>Replay ↗</button></header>
      <div>
        <svg viewBox="0 0 100 100" aria-label="Easing curve">
          <path d="M0 100L100 0" stroke-dasharray="4 4" stroke="var(--edge)" />
          <path id="curve" stroke="#b08aff" stroke-width="4" />
        </svg>
        <aside>
          <label>Ease in<input type="range" value="20" /></label
          ><label>Ease out<input type="range" value="60" /></label>
        </aside>
      </div>
      <main><i></i></main>
      <output></output>
    </section>`
  const $ = (s: string) => root.querySelector<HTMLElement>(s)!
  const [a, b] = root.querySelectorAll('input')
  function play() {
    const x = a.valueAsNumber,
      y = 100 - b.valueAsNumber
    const easing = 'cubic-bezier(' + x / 100 + ', 0, ' + y / 100 + ', 1)'
    $('#curve').setAttribute('d', 'M0 100 C' + x + ' 100 ' + y + ' 0 100 0')
    $('output').textContent = easing
    const dot = $('i')
    dot.getAnimations().forEach((animation) => animation.cancel())
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
      dot.animate([{ left: '0%' }, { left: 'calc(100% - 12px)' }], {
        duration: 1100,
        easing,
        fill: 'forwards',
      })
  }
  $('button').onclick = play
  $('section').oninput = play
  play()
}
