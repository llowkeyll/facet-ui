/** Hint Cluster. Mount on a dedicated host with data-theme="light" or "dark". */
export interface Props {
  onChange?: (value: readonly string[]) => void
  delayDuration?: number
  skipDelayDuration?: number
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
      section {
        display: flex;
        width: max-content;
        padding: 7px;
        gap: 4px;
      }
      button {
        position: relative;
        font: 700 19px Georgia;
        width: 45px;
        background: none;
      }
      button:nth-child(2) {
        font-style: italic;
      }
      button:nth-child(3) {
        text-decoration: underline;
      }
      button[aria-pressed='true'] {
        background: var(--well);
        color: var(--accent);
      }
      span {
        position: absolute;
        inset: auto auto calc(100% + 12px) 50%;
        translate: -50%;
        font: 12px system-ui;
        background: var(--ink);
        color: var(--paper);
        border-radius: 8px;
        padding: 6px 9px;
        z-index: 2;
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
    <section role="group" aria-label="Formatting">
      <button aria-label="Bold" aria-pressed="false" aria-describedby="tip0">
        B<span role="tooltip" id="tip0" hidden>Bold</span></button
      ><button aria-label="Italic" aria-pressed="false" aria-describedby="tip1">
        I<span role="tooltip" id="tip1" hidden>Italic</span></button
      ><button aria-label="Underline" aria-pressed="false" aria-describedby="tip2">
        U<span role="tooltip" id="tip2" hidden>Underline</span>
      </button>
    </section>`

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

  let skipUntil = 0,
    timer = 0
  const buttons = all('button')
  function hide() {
    clearTimeout(timer)
    all('span').forEach((t) => {
      if (!t.hidden) skipUntil = performance.now() + (props.skipDelayDuration ?? 350)
      t.hidden = true
    })
  }
  buttons.forEach((b) => {
    const tip = b.querySelector('span')!
    function show() {
      hide()
      timer = window.setTimeout(
        () => {
          tip.hidden = false
          move(tip, [{ transform: 'translateY(4px) scale(.97)' }, { transform: 'none' }])
        },
        performance.now() < skipUntil ? 0 : (props.delayDuration ?? 450),
      )
    }
    b.onfocus = b.onpointerenter = show
    b.onblur = b.onpointerleave = hide
    b.onkeydown = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        hide()
      }
    }
    b.onclick = () => {
      b.ariaPressed = String(b.ariaPressed !== 'true')
      props.onChange?.(buttons.filter((x) => x.ariaPressed === 'true').map((x) => x.ariaLabel!))
    }
  })
}
