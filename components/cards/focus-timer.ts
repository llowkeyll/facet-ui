// Focus Timer · Set data-theme on the host to light or dark.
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
      section {
        padding: 12px 16px;
      }
      div {
        margin: 6px auto;
        width: 96px;
        height: 96px;
        display: grid;
        place-items: center;
        position: relative;
      }
      svg {
        position: absolute;
        width: 100%;
        transform: rotate(-90deg);
        fill: none;
        stroke: var(--soft);
        stroke-width: 6;
      }
      #ring {
        stroke: #fa7955;
        stroke-dasharray: 100;
        transition: stroke-dashoffset 0.4s;
      }
      time {
        font-size: 21px;
        letter-spacing: -1px;
        font-variant-numeric: tabular-nums;
      }
      footer button {
        flex: 1;
        padding: 6px;
      }
      button:first-child {
        background: #ff7850;
        color: #28100d;
        font-weight: 700;
      }
      .running #ring {
        animation: pulse 2s infinite alternate;
      }
      @keyframes pulse {
        to {
          stroke: #ffb255;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        * {
          transition: none !important;
          animation: none !important;
        }
      }
    </style>
    <section>
      <header><b>Focus session</b><small>25 min</small></header>
      <div>
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="46" />
          <circle id="ring" cx="50" cy="50" r="46" pathLength="100" /></svg
        ><time>25:00</time>
      </div>
      <footer><button>Start</button><button>Reset</button></footer>
    </section>`
  const $ = (s: string) => root.querySelector<HTMLElement>(s)!
  let left = 1500000,
    end = 0,
    timer = 0
  const start = $('button')
  function render() {
    const seconds = Math.ceil(left / 1000)
    $('time').textContent =
      String(Math.floor(seconds / 60)).padStart(2, '0') +
      ':' +
      String(seconds % 60).padStart(2, '0')
    $('#ring').style.strokeDashoffset = String(100 - left / 15000)
    start.textContent = timer
      ? 'Pause'
      : left === 0
        ? 'Restart'
        : left === 1500000
          ? 'Start'
          : 'Resume'
    $('section').classList.toggle('running', !!timer)
  }
  function stop() {
    clearInterval(timer)
    timer = 0
  }
  function tick() {
    left = Math.max(0, end - Date.now())
    if (!left || !host.isConnected) stop()
    render()
  }
  start.onclick = () => {
    if (timer) {
      tick()
      stop()
    } else {
      end = Date.now() + (left || 1500000)
      timer = window.setInterval(tick, 200)
      tick()
    }
    render()
  }
  $('button:last-child').onclick = () => {
    stop()
    left = 1500000
    render()
  }
}
