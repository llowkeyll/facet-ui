// Equalizer · Mount on an empty div, then set data-theme to light or dark.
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
      button {
        gap: 3px;
        height: 90px;
      }
      i {
        width: 4px;
        height: 76px;
        background: linear-gradient(#bb6fff, #6ad9ff);
        border-radius: 5px;
        animation: pulse 0.65s var(--d) alternate infinite;
      }
      @keyframes pulse {
        to {
          scale: 1 0.09;
        }
      }
      .on i {
        animation-play-state: paused;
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
    <button aria-label="Pause equalizer">
      <i style="--d:0s"></i><i style="--d:-0.91s"></i><i style="--d:-0.13s"></i
      ><i style="--d:-1.04s"></i><i style="--d:-0.26s"></i><i style="--d:-1.17s"></i
      ><i style="--d:-0.39s"></i><i style="--d:-1.3s"></i><i style="--d:-0.52s"></i
      ><i style="--d:-1.4300000000000002s"></i><i style="--d:-0.65s"></i
      ><i style="--d:-1.56s"></i><i style="--d:-0.78s"></i><i style="--d:0s"></i
      ><i style="--d:-0.91s"></i><i style="--d:-0.13s"></i><i style="--d:-1.04s"></i
      ><i style="--d:-0.26s"></i><i style="--d:-1.17s"></i><i style="--d:-0.39s"></i
      ><i style="--d:-1.3s"></i><i style="--d:-0.52s"></i
      ><i style="--d:-1.4300000000000002s"></i><i style="--d:-0.65s"></i
      ><i style="--d:-1.56s"></i><i style="--d:-0.78s"></i><i style="--d:0s"></i
      ><i style="--d:-0.91s"></i>
    </button>`
  const $ = (selector: string) => root.querySelector<HTMLElement>(selector)!

  $('button').onclick = () => $('button').classList.toggle('on')
}
