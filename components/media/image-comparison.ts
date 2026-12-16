// Image Comparison · Mount on an empty div, then set data-theme to light or dark.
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
      section,
      i {
        width: 245px;
        height: 140px;
        border-radius: 14px;
        position: relative;
        background: repeating-radial-gradient(
          ellipse at 15% 110%,
          #ffc447 0 15px,
          #ff8058 16px 30px,
          #6d39f4 31px 45px,
          #151857 46px 60px
        );
      }
      i {
        position: absolute;
        inset: 0;
        filter: grayscale(1);
        clip-path: inset(0 0 0 var(--w, 50%));
      }
      input {
        width: 100%;
        appearance: none;
        background: transparent;
        position: absolute;
        inset: 0;
        margin: 0;
        cursor: ew-resize;
      }
      input::-webkit-slider-thumb {
        appearance: none;
        width: 5px;
        height: 140px;
        background: white;
        box-shadow: 0 0 8px #0004;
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
    <section><i></i><input type="range" aria-label="Reveal" /></section>`
  const $ = (selector: string) => root.querySelector<HTMLElement>(selector)!

  const s = root.querySelector('input')!
  s.oninput = () => $('i').style.setProperty('--w', s.value + '%')
}
