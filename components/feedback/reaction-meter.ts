// Reaction Meter · Mount on an empty div, then set data-theme to light or dark.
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
        text-align: center;
      }
      div {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        margin: 17px 0;
      }
      button {
        color: var(--c);
      }
      button:hover,
      .on {
        transform: scale(1.3) rotate(-9deg);
        filter: drop-shadow(0 0 8px var(--c));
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
      How was your visit?
      <div>
        <button aria-label="Angry" style="--c:#fb657e">
          <svg
            aria-hidden="true"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M15 12v-1.584" />
            <path d="M17 10a5 5 0 0 0-3 1" />
            <path d="M7 10a5 5 0 0 1 3 1" />
            <path d="M9 12v-1.584" />
            <path d="M9 17a5 5 0 0 1 6.001 0" />
            <circle cx="12" cy="12" r="10" />
          </svg></button
        ><button aria-label="Frown" style="--c:#ff9340">
          <svg
            aria-hidden="true"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M15 10V9" />
            <path d="M9 10V9" />
            <path d="M9 16a5 5 0 0 1 6 0" />
            <circle cx="12" cy="12" r="10" />
          </svg></button
        ><button aria-label="Meh" style="--c:#ffd24d">
          <svg
            aria-hidden="true"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M15 10V9" />
            <path d="M8 16h8" />
            <path d="M9 10V9" />
            <circle cx="12" cy="12" r="10" />
          </svg></button
        ><button aria-label="Smile" style="--c:#91de74">
          <svg
            aria-hidden="true"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M15 10V9" />
            <path d="M16.472 15a6 6 0 0 1-8.943 0" />
            <path d="M9 10V9" />
            <circle cx="12" cy="12" r="10" />
          </svg></button
        ><button aria-label="Laugh" style="--c:#54deb9">
          <svg
            aria-hidden="true"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M15 10V9" />
            <path
              d="M7.084 14.302a5.12 5.12 0 0 0 9.833 0 .24.24 0 0 0-.235-.302H7.32a.24.24 0 0 0-.235.302"
            />
            <path d="M9 10V9" />
            <circle cx="12" cy="12" r="10" />
          </svg>
        </button>
      </div>
      <small>Tap a face to rate</small>
    </section>`
  const $ = (selector: string) => root.querySelector<HTMLElement>(selector)!
  const all = (selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector))
  all('button').forEach(
    (b) =>
      (b.onclick = () => {
        $('small').textContent = 'Rated ' + (all('button').indexOf(b) + 1) + ' out of 5'
        all('button').forEach((x) => x.classList.toggle('on', x === b))
      }),
  )
}
