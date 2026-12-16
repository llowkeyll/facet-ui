// Star Rating · Mount on an empty div, then set data-theme to light or dark.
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
        font-size: 13px;
      }
      div {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      button {
        font-weight: 600;
        color: var(--accent);
      }
      small {
        display: block;
      }
      button {
        color: #f9ae29;
      }
      .on svg {
        fill: currentColor;
        animation: enter 0.3s;
      }
      small {
        text-align: center;
        margin-top: 12px;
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
      <div>
        <button aria-label="1 stars">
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
            <path
              d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"
            />
          </svg></button
        ><button aria-label="2 stars">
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
            <path
              d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"
            />
          </svg></button
        ><button aria-label="3 stars">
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
            <path
              d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"
            />
          </svg></button
        ><button aria-label="4 stars">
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
            <path
              d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"
            />
          </svg></button
        ><button aria-label="5 stars">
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
            <path
              d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"
            />
          </svg>
        </button>
      </div>
      <small>Rate your experience</small>
    </section>`
  const $ = (selector: string) => root.querySelector<HTMLElement>(selector)!
  const all = (selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector))
  all('button').forEach(
    (b, i) =>
      (b.onclick = () => {
        all('button').forEach((x, j) => x.classList.toggle('on', j <= i))
        $('small').textContent = ['Poor', 'Fair', 'Good', 'Great', 'Excellent'][i]
      }),
  )
}
