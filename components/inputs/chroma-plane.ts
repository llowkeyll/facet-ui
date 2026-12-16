/** Chroma Plane. Mount on a dedicated host with data-theme="light" or "dark". */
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
      input {
        background: var(--well);
        padding: 9px;
        border: 1px solid var(--line);
        border-radius: 9px;
        min-width: 0;
        width: 100%;
      }
      div {
        height: 80px;
        background:
          linear-gradient(white, transparent 50%, black), linear-gradient(90deg, gray, #6600ff);
        position: relative;
        touch-action: none;
        border-radius: 9px;
        margin-bottom: 10px;
      }
      i {
        position: absolute;
        inset: 0 auto auto 0;
        width: 13px;
        height: 13px;
        border: 2px solid white;
        border-radius: 50%;
        box-shadow: 0 0 0 1px #0006;
        translate: -50% -50%;
      }
      label {
        display: flex;
        gap: 10px;
        font-size: 11px;
      }
      input {
        padding: 0;
        margin: 2px 0 4px auto;
        width: 78%;
      }
      output {
        font: 11px monospace;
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
      <div role="group" aria-label="Drag to choose saturation and lightness"><i></i></div>
      <label>Color<input type="range" aria-label="Saturation" value="68" /></label
      ><label>Light<input type="range" aria-label="Lightness" value="55" /></label><output></output>
    </section>`
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!

  const [x, y] = root.querySelectorAll('input'),
    plane = $('div')
  function draw() {
    $('i').style.transform =
      'translate(' + x.valueAsNumber * 2.22 + 'px,' + (100 - y.valueAsNumber) * 0.8 + 'px)'
    $('output').textContent = 'hsl(264 ' + x.value + '% ' + y.value + '%)'
  }
  function update() {
    draw()
    props.onChange?.($('output').textContent!)
  }
  plane.onpointerdown = (e) => {
    plane.setPointerCapture(e.pointerId)
    adjust(e)
  }
  function adjust(e: PointerEvent) {
    if (!plane.hasPointerCapture(e.pointerId)) return
    const r = plane.getBoundingClientRect()
    x.valueAsNumber = (100 * (e.clientX - r.x)) / r.width
    y.valueAsNumber = (100 * (r.bottom - e.clientY)) / r.height
    update()
  }
  plane.onpointermove = adjust
  $('section').oninput = update
  draw()
}
