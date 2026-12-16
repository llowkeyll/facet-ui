/** Agenda Slots. Mount on a dedicated host with data-theme="light" or "dark". */
export interface Props {
  onChange?: (value: readonly [number, number]) => void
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
      small {
        color: var(--muted);
        font-size: 11px;
      }
      header,
      footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      div {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 6px;
        margin: 12px 0;
      }
      button {
        font-size: 12px;
        padding: 10px 5px;
      }
      [aria-pressed='true'] {
        background: #6345da;
        color: white;
        transform: scale(0.97);
      }
      output {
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
      <header><b>Book a call</b><output>0 min</output></header>
      <div>
        <button aria-pressed="false">09:00</button><button aria-pressed="false">09:30</button
        ><button aria-pressed="false">10:00</button><button aria-pressed="false">10:30</button
        ><button aria-pressed="false">11:00</button><button aria-pressed="false">11:30</button>
      </div>
      <small>Pick start and end slots</small>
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

  const slots = all('button')
  let start = -1
  slots.forEach(
    (b, i) =>
      (b.onclick = () => {
        const a = start < 0 ? i : Math.min(start, i),
          z = Math.max(start, i)
        start = start < 0 ? i : -1
        $('small').textContent =
          start < 0 ? 'Range selected · tap to restart' : 'Select the final half hour'
        slots.forEach((el, j) => {
          el.ariaPressed = String(j >= a && j <= z)
          if (j >= a && j <= z)
            move(el, [{ transform: 'scale(.84)' }, { transform: 'scale(.97)' }], 180 + 35 * (j - a))
        })
        $('output').textContent = (z - a + 1) * 30 + ' min'
        props.onChange?.([540 + 30 * a, 570 + 30 * z])
      }),
  )
}
