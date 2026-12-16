/** Playback Shuttle. Mount on a dedicated host with data-theme="light" or "dark". */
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
      input {
        background: var(--well);
        padding: 9px;
        border: 1px solid var(--line);
        border-radius: 9px;
        min-width: 0;
        width: 100%;
      }
      div {
        height: 58px;
        display: grid;
        place-items: center;
        margin: 9px 0;
        overflow: hidden;
        border-radius: 10px;
        background: var(--well);
        justify-items: start;
        padding: 12px;
      }
      output {
        font-weight: 650;
        color: var(--accent);
      }
      input {
        padding: 0;
        margin: 0;
      }
      footer {
        padding: 2px 7px;
      }
      em {
        width: 2px;
        height: 7px;
        background: var(--line);
      }
      em.active {
        background: var(--accent);
        transform: scaleY(1.6);
      }
      i {
        width: 27px;
        height: 27px;
        background: #9463ff;
        border-radius: 50%;
        animation: run var(--speed, 2s) infinite alternate ease-in-out;
      }
      @keyframes run {
        to {
          transform: translateX(166px);
        }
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
      <header><b>Playback speed</b><output></output></header>
      <div><i></i></div>
      <input aria-label="Playback speed" type="range" min="0" max="7" value="3" />
      <footer><em></em><em></em><em></em><em></em><em></em><em></em><em></em><em></em></footer>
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

  const values = ['0.25×', '0.5×', '0.75×', '1×', '1.25×', '1.5×', '2×', '3×'],
    input = $<HTMLInputElement>('input')
  function draw() {
    const i = input.valueAsNumber,
      v = values[i]
    $('output').textContent = input.ariaValueText = v
    all('em').forEach((tick, j) => tick.classList.toggle('active', i === j))
    $('div').style.setProperty('--speed', 2 / parseFloat(v) + 's')
  }
  input.oninput = () => {
    draw()
    move(
      $('output'),
      [{ transform: 'scale(.85)' }, { transform: 'scale(1.12)' }, { transform: 'none' }],
      170,
    )
    props.onChange?.(values[input.valueAsNumber])
  }
  draw()
}
