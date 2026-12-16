// Day & Night · Mount on an empty div, then set data-theme to light or dark.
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
        height: 72px;
        width: 150px;
        background: linear-gradient(#3790e8, #98deff);
        border-radius: 60px;
        position: relative;
        overflow: hidden;
        box-shadow:
          inset 0 4px 8px #0b335b66,
          0 0 0 4px #929ab633,
          0 6px 20px #0002;
      }
      b {
        width: 56px;
        height: 56px;
        background: linear-gradient(130deg, #fff486, #ffb929);
        position: absolute;
        left: 8px;
        border-radius: 50%;
        box-shadow:
          inset 1px 2px 3px #fff8,
          0 3px 5px #0003,
          0 0 0 13px #ffffff29,
          0 0 0 26px #ffffff1c;
        transition: 0.6s cubic-bezier(0.3, 1.5, 0.45, 1);
      }
      i {
        position: absolute;
        width: 53px;
        height: 53px;
        border-radius: 50%;
        background: white;
        right: -16px;
        bottom: -10px;
        box-shadow:
          -30px 14px white,
          -60px 21px white,
          -85px 24px white,
          -9px -11px #c6ecff,
          -39px 4px #c6ecff,
          -71px 11px #c6ecff;
        transition: 0.5s;
      }
      span {
        position: absolute;
        transition: 0.45s;
        translate: -30px -75px;
        color: white;
        letter-spacing: 3px;
      }
      .on {
        background: #17264f;
      }
      .on b {
        translate: 78px;
        rotate: 180deg;
        background:
          radial-gradient(circle at 30% 32%, #acbbd2 0 11%, transparent 12%),
          radial-gradient(circle at 68% 57%, #acbbd2 0 17%, transparent 18%), #e1ecfc;
      }
      .on i {
        translate: 0 90px;
      }
      .on span {
        translate: -30px 0;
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
    <button aria-label="Night mode" aria-pressed="false">
      <i></i
      ><span
        >✦ · ✧<br />
        · ✧ ·</span
      ><b></b>
    </button>`
  const $ = (selector: string) => root.querySelector<HTMLElement>(selector)!

  const b = $('button')
  b.onclick = () => b.setAttribute('aria-pressed', String(b.classList.toggle('on')))
}
