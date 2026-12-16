/** Time Reels. Mount on a dedicated host with data-theme="light" or "dark". */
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
      main {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 12px;
        margin-top: 7px;
        font-size: 24px;
      }
      main b {
        display: block;
        font: 700 28px monospace;
        padding: 4px;
        color: var(--accent);
      }
      button {
        font-size: 16px;
        padding: 2px;
        width: 60px;
      }
      div {
        text-align: center;
      }
      output {
        color: var(--muted);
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
      <header><b>Alarm</b><output></output></header>
      <main>
        <div>
          <button aria-label="Increase Hours">⌃</button
          ><b role="spinbutton" aria-label="Hours" tabindex="0" aria-valuemin="0"></b
          ><button aria-label="Decrease Hours">⌄</button>
        </div>
        <strong>:</strong>
        <div>
          <button aria-label="Increase Minutes">⌃</button
          ><b role="spinbutton" aria-label="Minutes" tabindex="0" aria-valuemin="0"></b
          ><button aria-label="Decrease Minutes">⌄</button>
        </div>
      </main>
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

  const digits = [7, 30]
  all('main b').forEach((b, i) => {
    const limit = i ? 60 : 24
    b.ariaValueMax = String(limit - 1)
    function set(n: number) {
      digits[i] = (digits[i] + n + limit) % limit
      b.textContent = String(digits[i]).padStart(2, '0')
      b.ariaValueNow = String(digits[i])
      const value = digits.map((v) => String(v).padStart(2, '0')).join(':')
      $('output').textContent = value
      if (n) {
        move(b, [{ transform: 'translateY(' + Math.sign(n) * 12 + 'px)' }, { transform: 'none' }])
        props.onChange?.(value)
      }
    }
    b.onkeydown = (e) => {
      if (['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) {
        e.preventDefault()
        set(
          e.key === 'Home'
            ? -digits[i]
            : e.key === 'End'
              ? limit - 1 - digits[i]
              : e.key === 'ArrowUp'
                ? 1
                : -1,
        )
      }
    }
    ;(b.previousElementSibling as HTMLElement).onclick = () => set(1)
    ;(b.nextElementSibling as HTMLElement).onclick = () => set(-1)
    set(0)
  })
}
