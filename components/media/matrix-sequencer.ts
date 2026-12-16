/** Matrix Sequencer. Mount on a dedicated host with data-theme="light" or "dark". */
export interface Props {
  onChange?: (value: readonly boolean[]) => void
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
      section {
        padding: 12px;
      }
      main {
        display: grid;
        grid-template-columns: repeat(8, 1fr);
        gap: 4px;
        margin-top: 12px;
      }
      main button {
        padding: 0;
        height: 25px;
        border-radius: 6px;
      }
      header button {
        font-size: 12px;
        padding: 5px 10px;
      }
      button[aria-pressed='true'] {
        background: var(--tone);
        box-shadow: inset 0 1px #fff6;
      }
      button.current {
        outline: 1px solid var(--accent);
        transform: scale(0.9);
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
      <header><b>Beat grid</b><button>Play</button></header>
      <main></main>
    </section>`
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!
  const all = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s))

  let timer = 0,
    index = 0,
    audio: AudioContext | undefined
  const main = $('main'),
    start = $('header button')
  for (let i = 0; i < 32; i++) {
    const b = document.createElement('button')
    b.ariaLabel = 'Track ' + (1 + Math.floor(i / 8)) + ' step ' + (1 + (i % 8))
    b.ariaPressed = String([0, 3, 6, 10, 14, 17, 21, 24, 28].includes(i))
    b.style.setProperty('--tone', ['#af85ff', '#fb8388', '#ffb33a', '#39d9a4'][Math.floor(i / 8)])
    b.onclick = () => {
      b.ariaPressed = String(b.ariaPressed !== 'true')
      props.onChange?.(all('main button').map((x) => x.ariaPressed === 'true'))
    }
    main.append(b)
  }
  function stop() {
    clearInterval(timer)
    timer = 0
    void audio?.close()
    audio = undefined
    start.textContent = 'Play'
    all('.current').forEach((b) => b.classList.remove('current'))
  }
  function step() {
    if (!host.isConnected) {
      stop()
      return
    }
    all('main button').forEach((b, i) => {
      const active = i % 8 === index
      b.classList.toggle('current', active)
      if (!active || b.ariaPressed !== 'true' || !audio) return
      const osc = audio.createOscillator(),
        gain = audio.createGain(),
        time = audio.currentTime
      osc.frequency.value = [523, 392, 330, 131][Math.floor(i / 8)]
      gain.gain.setValueAtTime(0.035, time)
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.2)
      osc.connect(gain).connect(audio.destination)
      osc.start()
      osc.stop(time + 0.22)
    })
    index = (index + 1) % 8
  }
  start.onclick = () => {
    if (timer) {
      stop()
      return
    }
    audio = new AudioContext()
    index = 0
    start.textContent = 'Stop'
    timer = window.setInterval(step, 210)
    step()
  }
}
