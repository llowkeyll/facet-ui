// Confetti Launch · Mount on an empty div, then set data-theme to light or dark.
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
        background: var(--text);
        color: var(--paper);
        padding: 10px 16px;
        border-radius: 30px;
        font-weight: 600;
        background: #ffb236;
        color: #381402;
        position: relative;
      }
      i {
        position: absolute;
        width: 6px;
        height: 10px;
        pointer-events: none;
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
    <button>
      <svg
        aria-hidden="true"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M10 2.015a3 3 0 0 1 .836 3.216" />
        <path
          d="M14.53 8.849c0-.798.37-1.596 1.755-1.596 1.126 0 1.855-.515 1.855-1.684C18.153 2.948 20.6 2 22 2"
        />
        <path d="M15 2h.01" />
        <path d="M21 16h.01" />
        <path d="M22 11.764a3 3 0 0 0-4.246.247" />
        <path d="M22 7h.01" />
        <path d="M3.828 15.828 8.13 20.13" />
        <path d="m5.46 11.462 7.001 7" />
        <path d="M6 3h.01" />
        <path
          d="M6.591 8.465a1 1 0 0 1 1.585-.249l7.595 7.454a1 1 0 0 1-.341 1.646l-12.134 4.68A1 1 0 0 1 2 20.713L6.54 8.579z"
        />
      </svg>
      Celebrate
    </button>`
  const $ = (selector: string) => root.querySelector<HTMLElement>(selector)!

  const b = $('button')
  b.onclick = () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      b.textContent = 'Cheers!'
      return
    }
    for (let n = 0; n < 36; n++) {
      const dot = document.createElement('i')
      dot.style.background = 'hsl(' + n * 41 + ' 88% 65%)'
      b.append(dot)
      dot.animate(
        [
          { transform: 'scale(0)' },
          {
            transform:
              'translate(' +
              Math.cos(n) * 115 +
              'px,' +
              Math.sin(n) * 94 +
              'px) rotate(' +
              n * 40 +
              'deg)',
            opacity: 0,
          },
        ],
        { duration: 600 + Math.random() * 420, easing: 'ease-out' },
      ).onfinish = () => dot.remove()
    }
  }
}
