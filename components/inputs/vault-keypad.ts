/** Vault Keypad. Mount on a dedicated host with data-theme="light" or "dark". */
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
        width: 204px;
        padding: 12px;
      }
      header {
        padding: 0 4px 8px;
      }
      div {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 5px;
      }
      button {
        padding: 5px;
        font-weight: 650;
      }
      button:last-child {
        background: #6c40e7;
        color: white;
      }
      output {
        letter-spacing: 3px;
        color: var(--accent);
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
      <header><b>PIN</b><output aria-live="polite"></output></header>
      <div>
        <button aria-label="1">1</button><button aria-label="2">2</button
        ><button aria-label="3">3</button><button aria-label="4">4</button
        ><button aria-label="5">5</button><button aria-label="6">6</button
        ><button aria-label="7">7</button><button aria-label="8">8</button
        ><button aria-label="9">9</button><button aria-label="Delete">⌫</button
        ><button aria-label="0">0</button><button aria-label="Confirm">✓</button>
      </div>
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
  function shake(el: HTMLElement) {
    move(
      el,
      [0, -10, 10, -6, 6, -3, 3, 0].map((x) => ({ transform: 'translateX(' + x + 'px)' })),
      400,
      'linear',
    )
  }

  let value = ''
  const view = $('output')
  function enter(k: string) {
    if (k === '⌫') value = value.slice(0, -1)
    else if (k === '✓') {
      if (value.length !== 4) {
        view.textContent = '4 digits'
        shake($('div'))
        return
      }
      props.onChange?.(value)
      value = ''
      view.textContent = 'Entered'
      return
    } else if (value.length < 4) value += k
    view.textContent = '●'.repeat(value.length) + '○'.repeat(4 - value.length)
  }
  enter('')
  all('button').forEach((b) => (b.onclick = () => enter(b.textContent!.trim())))
  $('section').onkeydown = (e) => {
    if (/^[0-9]$/.test(e.key) || e.key === 'Backspace') {
      e.preventDefault()
      enter(e.key === 'Backspace' ? '⌫' : e.key)
    }
  }
}
