// Spectrum Card · Mount on an empty div, then set data-theme to light or dark.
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
        width: 249px;
        height: 150px;
        display: block;
        text-align: left;
        border-radius: 16px;
        padding: 18px;
        position: relative;
        overflow: hidden;
        color: white;
        isolation: isolate;
        background: #181332;
        box-shadow: 0 10px 22px #08022033;
        transition: 0.55s;
      }
      button:before {
        content: '';
        position: absolute;
        inset: -70%;
        z-index: -1;
        background:
          repeating-radial-gradient(
            ellipse at 70% 12%,
            transparent 0 4px,
            #fff2 5px,
            transparent 6px
          ),
          conic-gradient(
            from 85deg at 32% 56%,
            #39128e,
            #a64bff,
            #ff9d81,
            #fe467d,
            #542db4,
            #0c1239,
            #39128e
          );
        rotate: -26deg;
        transition: 0.8s;
      }
      button:hover {
        transform: perspective(600px) rotateY(-12deg) rotateX(8deg);
      }
      button.on:before {
        rotate: 23deg;
      }
      div {
        display: flex;
        gap: 6px;
        align-items: center;
        font-weight: 600;
        font-size: 16px;
      }
      svg + svg {
        margin-left: auto;
      }
      b {
        display: block;
        margin: 32px 0 10px;
        font: 15px monospace;
        letter-spacing: 1px;
      }
      div:last-child {
        font-size: 10px;
        letter-spacing: 1px;
        justify-content: space-between;
      }
      strong {
        font-size: 19px;
        font-style: italic;
        letter-spacing: -1px;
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
      <div>
        <svg
          aria-hidden="true"
          width="23"
          height="23"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="m14.31 8 5.74 9.94" />
          <path d="M9.69 8h11.48" />
          <path d="m7.38 12 5.74-9.94" />
          <path d="M9.69 16 3.95 6.06" />
          <path d="M14.31 16H2.83" />
          <path d="m16.62 12-5.74 9.94" />
        </svg>
        Forma
        <svg
          aria-hidden="true"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M6 8.32a7.43 7.43 0 0 1 0 7.36" />
          <path d="M9.46 6.21a11.76 11.76 0 0 1 0 11.58" />
          <path d="M12.91 4.1a15.91 15.91 0 0 1 .01 15.8" />
          <path d="M16.37 2a20.16 20.16 0 0 1 0 20" />
        </svg>
      </div>
      <b>••••　••••　••••　4289</b>
      <div>JAMIE PARK <strong>VISA</strong></div>
    </button>`
  const $ = (selector: string) => root.querySelector<HTMLElement>(selector)!

  $('button').onclick = () => {
    $('b').textContent = $('button').classList.toggle('on')
      ? '4242  4242  4242  4289'
      : '••••　••••　••••　4289'
  }
}
