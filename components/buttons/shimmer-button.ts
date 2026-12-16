// Shimmer Button · Mount on an empty div, then set data-theme to light or dark.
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
        isolation: isolate;
        position: relative;
        overflow: hidden;
        padding: 15px 30px;
        color: white;
        font-size: 16px;
        font-weight: 600;
        letter-spacing: -0.4px;
        border-radius: 16px;
        background: linear-gradient(#ac87ff, #7441ec 54%, #5827d8);
        box-shadow:
          inset 0 1px 1px 1px #f6dbff91,
          inset 0 -3px 3px #3108a3,
          0 0 0 4px #864aff33,
          0 8px 34px #7a42ff66,
          0 2px 4px #0004;
      }
      button:after {
        content: '';
        position: absolute;
        inset: -20px;
        background: linear-gradient(110deg, transparent 32%, #fff7, transparent 68%);
        animation: shine 3.2s infinite;
      }
      @keyframes shine {
        0%,
        30% {
          translate: -100%;
        }
        70%,
        100% {
          translate: 100%;
        }
      }
      button:hover svg {
        rotate: 18deg;
      }
      svg {
        transition: 0.4s;
      }
      .busy svg {
        animation: spin 0.9s linear infinite;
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
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path
          d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"
        />
        <path d="M20 2v4" />
        <path d="M22 4h-4" />
        <circle cx="4" cy="20" r="2" />
      </svg>
      <span>Generate</span>
    </button>`
  const $ = (selector: string) => root.querySelector<HTMLElement>(selector)!

  const b = $('button')
  b.onclick = () => {
    if (b.classList.contains('busy')) return
    b.classList.add('busy')
    $('span').textContent = 'Creating'
    setTimeout(() => {
      b.classList.remove('busy')
      $('span').textContent = 'Done!'
    }, 1200)
    setTimeout(() => ($('span').textContent = 'Generate'), 2200)
  }
}
