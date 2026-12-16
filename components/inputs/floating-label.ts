// Floating Label · Mount on an empty div, then set data-theme to light or dark.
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
      label {
        display: grid;
        gap: 9px;
        width: 234px;
      }
      input,
      textarea,
      select {
        width: 100%;
        border: 1px solid var(--line);
        border-radius: 12px;
        padding: 12px;
        background: var(--paper);
        outline-color: var(--accent);
      }
      input[type='range'] {
        padding: 0;
        accent-color: var(--accent);
      }
      label {
        position: relative;
      }
      span {
        position: absolute;
        left: 12px;
        top: 13px;
        color: var(--muted);
        transition: 0.25s;
        background: var(--paper);
        padding: 0 4px;
      }
      input:focus + span,
      input:not(:placeholder-shown) + span {
        translate: 0 -22px;
        font-size: 12px;
        color: var(--accent);
      }
      input:invalid:not(:placeholder-shown) {
        border-color: #fb786d;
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
    <label><input type="email" placeholder=" " required /><span>Email address</span></label>`
}
