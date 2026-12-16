/** Postcard Stack. Mount on a dedicated host with data-theme="light" or "dark". */
export interface Props {
  onChange?: (value: number) => void
}
export function mount(host: HTMLElement, props: Props = {}): void {
  const root = host.shadowRoot ?? host.attachShadow({ mode: 'open' })
  root.innerHTML = /* HTML */ `<style>
      :host {
        position: relative;
        z-index: 0;
        isolation: isolate;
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

      header,
      footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      div {
        width: 244px;
        height: 139px;
        touch-action: pan-y;
        user-select: none;
        cursor: grab;
        position: relative;
      }
      main {
        position: absolute;
        inset: 6px 18px;
        display: flex;
      }
      article {
        flex: 0 0 100%;
        position: absolute;
        inset: 0;
        box-shadow: 0 4px 10px #0003;
        border: 1px solid #fff4;
        border-radius: 16px;
        display: grid;
        align-items: end;
        padding: 16px;
        background:
          radial-gradient(circle at 68% 33%, #ffefbd 0 10%, transparent 10.5%),
          linear-gradient(146deg, transparent 55%, #21153699 55.3%),
          linear-gradient(204deg, transparent 55%, #15153788 55.3%),
          linear-gradient(125deg, var(--shade), #f6a979);
        color: white;
      }
      b {
        font: italic 30px Georgia;
      }
      footer {
        margin: 9px auto 0;
        width: 196px;
      }
      button {
        padding: 5px 13px;
      }
      output {
        font-size: 11px;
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
    <div
      tabindex="0"
      role="region"
      aria-roledescription="carousel"
      aria-label="Swipe or use arrow keys"
    >
      <main>
        <article style="--shade:#e35264"><b>Monaco</b></article>
        <article style="--shade:#577328"><b>Kyoto</b></article>
        <article style="--shade:#037c98"><b>Havana</b></article>
        <article style="--shade:#e46128"><b>Venice</b></article>
      </main>
    </div>
    <footer>
      <button class="back" aria-label="Previous">â†</button><output></output
      ><button class="next" aria-label="Next">â†’</button>
    </footer>`
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!
  const all = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s))

  const surface = $('div'),
    count = 4
  let index = 0
  const cards = all('article')
  function paint(x: number) {
    cards.forEach((c, i) => {
      const d = (i - index + count) % count
      c.style.zIndex = String(count - d)
      c.ariaHidden = String(d !== 0)
      c.style.transition = active === null ? 'transform .46s var(--spring)' : 'none'
      c.style.transform = d
        ? 'rotate(' +
          (d % 2 ? 4 : -4) +
          'deg) translateY(' +
          d * 3 +
          'px) scale(' +
          (1 - d * 0.034) +
          ')'
        : 'translate3d(' + x + 'px,0,0) rotate(' + x / 14 + 'deg)'
    })
  }
  let start = 0,
    previous = 0,
    time = 0,
    velocity = 0,
    active: number | null = null
  surface.onpointerdown = (e) => {
    if (active !== null || e.button !== 0) return
    active = e.pointerId
    surface.setPointerCapture(active)
    start = previous = e.clientX
    time = e.timeStamp
    velocity = 0
  }
  surface.onpointermove = (e) => {
    if (active !== e.pointerId) return
    const dx = e.clientX - start
    velocity = 0.25 * velocity + (0.75 * (e.clientX - previous)) / Math.max(1, e.timeStamp - time)
    previous = e.clientX
    time = e.timeStamp
    const over = Math.abs(dx)
    const edge = (index === 0 && dx > 0) || (index === count - 1 && dx < 0)
    paint(edge ? Math.sign(dx) * 64 * (over / (over + 150)) : dx)
  }
  surface.onpointerup = (e) => {
    if (active !== e.pointerId) return
    active = null
    const dx = e.clientX - start
    const projected = dx + (e.timeStamp - time < 85 ? velocity * 125 : 0)
    go(index + (Math.abs(dx) > 6 && Math.abs(projected) > 55 ? -Math.sign(projected) : 0))
  }
  surface.onlostpointercapture = surface.onpointercancel = () => {
    if (active !== null) {
      active = null
      go(index)
    }
  }
  surface.onkeydown = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault()
      go(index + (e.key === 'ArrowRight' ? 1 : -1))
    }
  }
  const back = $<HTMLButtonElement>('.back'),
    next = $<HTMLButtonElement>('.next')
  back.onclick = () => go(index - 1)
  next.onclick = () => go(index + 1)
  function go(n: number) {
    const last = index
    index = Math.max(0, Math.min(count - 1, n))
    paint(0)
    $('output').textContent = index + 1 + ' of ' + count
    back.disabled = !index
    next.disabled = index === count - 1
    if (index !== last) props.onChange?.(index)
  }
  go(0)
}
