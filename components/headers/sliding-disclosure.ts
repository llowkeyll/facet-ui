/** Sliding Disclosure. Mount on a dedicated host with data-theme="light" or "dark". */
export interface Props {
  onChange?: (value: string) => void
}
export function mount(host: HTMLElement, props: Props = {}): void {
  const root = host.shadowRoot ?? host.attachShadow({ mode: 'open' })
  root.innerHTML = /* HTML */ `<style>
      :host {
        --ink: #211d30;
        --muted: #605971;
        --paper: #fff;
        --well: #f2f0f8;
        --line: #dedbe9;
        --accent: #6334c7;
        --spring: cubic-bezier(0.19, 1.42, 0.36, 1);
        font:
          500 13px/1.4 'Inter Variable',
          system-ui,
          sans-serif;
        color: var(--ink);
        color-scheme: light;
      }
      :host([data-theme='dark']) {
        --ink: #faf9ff;
        --muted: #c2bdd2;
        --paper: #212129;
        --well: #30303b;
        --line: #43414e;
        --accent: #c0a4ff;
        color-scheme: dark;
      }
      * {
        box-sizing: border-box;
      }
      [hidden] {
        display: none !important;
      }
      button,
      input,
      select {
        font: inherit;
        color: inherit;
        accent-color: var(--accent);
      }
      button {
        cursor: pointer;
        background: var(--well);
        border: 0;
        border-radius: 10px;
        padding: 8px 11px;
        transition: transform 0.28s var(--spring);
        touch-action: manipulation;
      }
      button:active:not(:disabled) {
        transform: scale(0.97);
      }
      button:disabled {
        cursor: default;
        opacity: 0.55;
      }
      :focus-visible {
        outline: 2px solid var(--accent);
        outline-offset: 2px;
      }

      section {
        width: 254px;
        padding: 15px;
        border: 1px solid var(--line);
        border-radius: 18px;
        background: var(--paper);
        box-shadow:
          0 10px 26px #09041a16,
          inset 0 1px #ffffff09;
      }
      header,
      footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      section {
        background: #d2fb60;
        color: #1a2e17;
        border-radius: 12px;
        padding: 12px;
      }
      b {
        font-size: 18px;
        letter-spacing: -1px;
      }
      button {
        background: #142617;
        color: white;
      }
      nav button {
        width: 100%;
        text-align: left;
        background: none;
        color: inherit;
        border-top: 1px solid #14261740;
        border-radius: 0;
        margin-top: 4px;
        transition: transform 0.25s;
      }
      nav button:hover {
        transform: translateX(5px);
      }
      @media (prefers-reduced-motion: reduce) {
        *,
        *::before,
        *::after {
          animation: none !important;
          transition: none !important;
          scroll-behavior: auto !important;
        }
      }
    </style>
    <section>
      <header>
        <b>◩ Orbit</b><button aria-controls="nav" aria-expanded="false">Browse +</button>
      </header>
      <nav id="nav" hidden>
        <button>01　Typeface</button><button>02　Assets</button><button>03　Patterns</button>
      </nav>
    </section>`
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!
  const all = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s))
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
  function move(
    el: HTMLElement,
    frames: Keyframe[],
    duration = 380,
    easing = 'cubic-bezier(.2,1.28,.38,1)',
  ) {
    el.getAnimations().forEach((a) => a.cancel())
    if (!reduced()) el.animate(frames, { duration, easing })
  }

  const trigger = $('header button'),
    menu = $('nav')
  function show(open: boolean) {
    trigger.ariaExpanded = String(open)
    trigger.textContent = open ? 'Close ×' : 'Browse +'
    menu.hidden = !open
    if (open)
      all('nav button').forEach((b, i) =>
        move(b, [{ transform: 'translateX(-32px)' }, { transform: 'none' }], 280 + i * 90),
      )
    else trigger.focus()
  }
  trigger.onclick = () => show(!!menu.hidden)
  menu.onkeydown = (e) => {
    if (e.key === 'Escape') {
      e.stopPropagation()
      show(false)
    }
  }
  all('nav button').forEach(
    (b) =>
      (b.onclick = () => {
        const text = b.innerText.slice(2).trim()
        $('b').textContent = text
        show(false)
        props.onChange?.(text)
      }),
  )
}
