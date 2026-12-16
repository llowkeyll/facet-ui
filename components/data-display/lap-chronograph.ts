/** Lap Chronograph. Mount on a dedicated host with data-theme="light" or "dark". */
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
      header,
      footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .primary {
        background: linear-gradient(135deg, #8156f8, #5a32ce);
        color: white;
        box-shadow:
          inset 0 1px 1px #fff5,
          0 4px 13px #7243ff33;
        font-weight: 600;
      }
      time {
        font: 35px monospace;
        display: block;
        margin: 8px 0;
        text-align: center;
      }
      button {
        padding: 6px 10px;
      }
      footer button {
        flex: 1;
      }
      output {
        display: block;
        margin-top: 6px;
        font: 12px monospace;
        color: var(--muted);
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
      <header><b>Chronograph</b><button>Clear</button></header>
      <time>00:00.00</time>
      <footer><button class="primary">Start</button><button disabled>Lap</button></footer>
      <output></output>
    </section>`
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!

  let since = 0,
    total = 0,
    frame = 0,
    laps = 0
  const go = $('.primary'),
    lap = $<HTMLButtonElement>('footer button:last-child')
  function elapsed() {
    return total + (frame ? performance.now() - since : 0)
  }
  function clock(ms: number) {
    const pair = (n: number) => String(Math.floor(n)).padStart(2, '0')
    return pair(ms / 60000) + ':' + pair((ms / 1000) % 60) + '.' + pair((ms / 10) % 100)
  }
  function tick() {
    if (!host.isConnected) {
      frame = 0
      return
    }
    $('time').textContent = clock(elapsed())
    frame = requestAnimationFrame(tick)
  }
  function pause() {
    total = elapsed()
    cancelAnimationFrame(frame)
    frame = 0
    go.textContent = 'Start'
    lap.disabled = true
  }
  go.onclick = () => {
    if (frame) pause()
    else {
      since = performance.now()
      frame = requestAnimationFrame(tick)
      go.textContent = 'Stop'
      lap.disabled = false
    }
  }
  lap.onclick = () => {
    const ms = elapsed()
    $('output').textContent = 'Lap ' + ++laps + ' · ' + clock(ms)
    props.onChange?.(ms)
  }
  $('header button').onclick = () => {
    pause()
    laps = total = 0
    $('time').textContent = clock(0)
    $('output').textContent = ''
  }
}
