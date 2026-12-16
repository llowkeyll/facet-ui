// Audio Pads · Mount on an empty div, then set data-theme to light or dark.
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
      div {
        display: flex;
        gap: 7px;
      }
      button {
        width: 50px;
        height: 77px;
        background: linear-gradient(#fefefe, #d6cfe9);
        color: #392956;
        box-shadow: 0 5px #afa4d1;
        border-radius: 10px;
        align-items: end;
        padding: 9px;
      }
      button:active {
        translate: 0 4px;
        background: #a995ff;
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
    <div><button>C</button><button>D</button><button>E</button><button>G</button></div>`

  const all = (selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector))
  all('button').forEach(
    (b, i) =>
      (b.onclick = () => {
        const ctx = new AudioContext(),
          o = ctx.createOscillator(),
          g = ctx.createGain()
        o.frequency.value = [262, 294, 330, 392][i]
        o.connect(g).connect(ctx.destination)
        g.gain.value = 0.08
        g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5)
        o.start()
        o.stop(ctx.currentTime + 0.6)
        o.onended = () => ctx.close()
      }),
  )
}
