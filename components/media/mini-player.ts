// Mini Player · Mount on an empty div, then set data-theme to light or dark.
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
      section {
        display: grid;
        grid-template-columns: 56px 1fr 36px;
        gap: 14px;
        align-items: center;
        padding: 16px;
        width: 254px;
      }
      b {
        letter-spacing: -0.4px;
      }
      small {
        display: block;
        margin-top: 3px;
      }
      i {
        width: 56px;
        height: 56px;
        border-radius: 10px;
        background:
          radial-gradient(circle at 57% 47%, #fff5a5 0 13%, transparent 14%),
          linear-gradient(160deg, #692768, #ff573c 38%, #ffb351 67%, #de4475);
        position: relative;
        overflow: hidden;
      }
      i:after {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(145deg, #ec5454, #301336);
        clip-path: polygon(
          0 44%,
          14% 59%,
          23% 54%,
          46% 71%,
          67% 61%,
          86% 44%,
          100% 50%,
          100% 100%,
          0 100%
        );
      }
      i:before {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(145deg, #ec5454, #301336);
        clip-path: polygon(
          0 44%,
          14% 59%,
          23% 54%,
          46% 71%,
          67% 61%,
          86% 44%,
          100% 50%,
          100% 100%,
          0 100%
        );
        background: #2e112e;
        transform: scaleX(-1) translateY(13%);
        z-index: 1;
      }
      button {
        background: var(--text);
        color: var(--paper);
        border-radius: 50%;
        height: 36px;
      }
      button svg {
        fill: currentColor;
      }
      input {
        margin: 0;
        grid-column: 1/-1;
        width: 100%;
        appearance: none;
        height: 4px;
        background: linear-gradient(90deg, #ff805c var(--p, 36%), var(--line) 0);
        border-radius: 6px;
      }
      input::-webkit-slider-thumb {
        appearance: none;
        background: #ff805c;
        border-radius: 9px;
        width: 9px;
        height: 9px;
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
      <i></i>
      <div><b>Afterglow</b><small>Solar Echo</small></div>
      <button aria-label="Play or pause">
        <svg
          aria-hidden="true"
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path
            d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"
          />
        </svg></button
      ><input type="range" min="0" max="320" value="116" aria-label="Position" />
    </section>`
  const $ = (selector: string) => root.querySelector<HTMLElement>(selector)!

  const bar = root.querySelector('input')!
  const b = $('button')
  let audio: AudioContext | undefined
  let timer = 0
  bar.oninput = () => bar.style.setProperty('--p', bar.valueAsNumber / 3.2 + '%')
  function stop() {
    clearInterval(timer)
    timer = 0
    b.innerHTML =
      '<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg>'
    audio?.close()
  }
  b.onclick = () => {
    if (timer) {
      stop()
      return
    }
    const ctx = (audio = new AudioContext())
    b.innerHTML =
      '<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="14" y="3" width="5" height="18" rx="1"/><rect x="5" y="3" width="5" height="18" rx="1"/></svg>'
    function note() {
      if (!host.isConnected) {
        stop()
        return
      }
      const n = bar.valueAsNumber % 320
      const wave = ctx.createOscillator(),
        gain = ctx.createGain()
      wave.frequency.value = [
        220, 330, 440, 554, 415, 330, 277, 330, 185, 277, 370, 440, 554, 440, 370, 277,
      ][n % 16]
      wave.connect(gain).connect(ctx.destination)
      gain.gain.setValueAtTime(0.04, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.1)
      wave.start()
      wave.stop(ctx.currentTime + 1.2)
      bar.valueAsNumber = n + 1
      bar.dispatchEvent(new Event('input'))
      if (n === 319) stop()
    }
    timer = window.setInterval(note, 360)
    note()
  }
}
