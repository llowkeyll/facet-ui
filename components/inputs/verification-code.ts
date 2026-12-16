// Verification Code · Mount on an empty div, then set data-theme to light or dark.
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
      div {
        display: flex;
        gap: 8px;
      }
      input {
        width: 49px;
        text-align: center;
        font-size: 24px;
      }
      input:valid:not(:placeholder-shown) {
        border-bottom: 3px solid var(--accent);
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
    <div>
      <input maxlength="1" inputmode="numeric" aria-label="Digit 1" /><input
        maxlength="1"
        inputmode="numeric"
        aria-label="Digit 2"
      /><input maxlength="1" inputmode="numeric" aria-label="Digit 3" /><input
        maxlength="1"
        inputmode="numeric"
        aria-label="Digit 4"
      />
    </div>`

  const cells = root.querySelectorAll('input')
  cells.forEach((x, i) => {
    x.oninput = () => {
      x.value = x.value.replace(/[^0-9]/g, '')
      if (x.value) cells[i + 1]?.focus()
    }
    x.onkeydown = (e) => {
      if (e.key === 'Backspace' && !x.value) cells[i - 1]?.focus()
    }
    x.onpaste = (e) => {
      e.preventDefault()
      ;(e.clipboardData?.getData('text') || '')
        .replace(/[^0-9]/g, '')
        .slice(0, 4)
        .split('')
        .forEach((s, j) => (cells[j].value = s))
    }
  })
}
