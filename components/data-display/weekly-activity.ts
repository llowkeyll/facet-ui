// Weekly Activity · Mount on an empty div, then set data-theme to light or dark.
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
      div {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      nav {
        display: flex;
        gap: 8px;
        align-items: end;
        margin-top: 15px;
      }
      button {
        flex: 1;
        font-size: 11px;
        flex-direction: column;
      }
      button:before {
        content: '';
        width: 100%;
        height: var(--h);
        border-radius: 5px;
        background: var(--soft);
        transition: 0.3s;
      }
      .on:before,
      button:hover:before {
        background: var(--accent);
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
      <div>Activity <small>Select day</small></div>
      <nav>
        <button style="--h:34px" data-count="34">M</button
        ><button style="--h:66px" data-count="66">T</button
        ><button style="--h:50px" data-count="50">W</button
        ><button style="--h:80px" data-count="80">T</button
        ><button style="--h:54px" data-count="54">F</button
        ><button style="--h:77px" data-count="77">S</button
        ><button style="--h:33px" data-count="33">S</button>
      </nav>
    </section>`
  const $ = (selector: string) => root.querySelector<HTMLElement>(selector)!
  const all = (selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector))
  all('button').forEach(
    (b) =>
      (b.onclick = () => {
        all('button').forEach((x) => x.classList.toggle('on', x === b))
      }),
  )
  all('button').forEach((b) =>
    b.addEventListener('click', () => ($('small').textContent = b.dataset.count + ' min')),
  )
}
