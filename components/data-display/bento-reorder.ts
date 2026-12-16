/** Bento Reorder. Mount on a dedicated host with data-theme="light" or "dark". */
export interface Props {
  onChange?: (value: readonly string[]) => void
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
      section {
        padding: 12px;
      }
      main {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 6px;
        margin: 9px 0;
      }
      button {
        touch-action: none;
        user-select: none;
        position: relative;
        height: 51px;
        text-align: left;
        font-size: 12px;
        background: linear-gradient(140deg, #fff3, transparent), var(--tone);
        color: white;
        font-weight: 650;
      }
      button:first-child {
        grid-column: span 2;
      }
      button[aria-pressed='true'] {
        outline: 2px solid var(--accent);
        outline-offset: -2px;
      }
      button.dragging {
        z-index: 2;
        box-shadow: 0 10px 22px #0005;
        transition: none;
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
      <header><b>Arrange tiles</b></header>
      <main>
        <button style="--tone:#9966ed">Photos</button><button style="--tone:#ed7845">Maps</button
        ><button style="--tone:#338cca">Notes</button><button style="--tone:#129c8b">Clock</button
        ><button style="--tone:#d25094">Focus</button>
      </main>
      <small role="status">Drag or select two to swap</small>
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

  let held: HTMLElement | null = null
  const list = $('main')
  function swap(a: HTMLElement, b: HTMLElement) {
    const nodes = all('button'),
      i = nodes.indexOf(a),
      j = nodes.indexOf(b)
    const old = nodes.map((n) => n.getBoundingClientRect())
    const order = nodes.slice()
    order[i] = b
    order[j] = a
    list.replaceChildren(...order)
    const bounds = nodes.map((n) => n.getBoundingClientRect())
    nodes.forEach((n, k) => {
      const r = old[k],
        to = bounds[k]
      n.ariaPressed = 'false'
      if (n === a || n === b)
        move(n, [
          {
            transform:
              'translate(' +
              (r.x - to.x) +
              'px,' +
              (r.y - to.y) +
              'px) scaleX(' +
              r.width / to.width +
              ')',
            transformOrigin: 'left',
          },
          { transform: 'none', transformOrigin: 'left' },
        ])
    })
    a.focus({ preventScroll: true })
    held = null
    $('small').textContent = a.textContent + ' moved to ' + (j + 1)
    props.onChange?.(order.map((n) => n.textContent!.trim()))
  }
  all('button').forEach((b) => {
    b.ariaPressed = 'false'
    let x = 0,
      y = 0,
      id = -1,
      dragged = false,
      targets: DOMRect[] = []
    b.onpointerdown = (e) => {
      if (!e.isPrimary || e.button !== 0) return
      targets = all('button').map((n) => n.getBoundingClientRect())
      x = e.clientX
      y = e.clientY
      id = e.pointerId
      dragged = false
      b.setPointerCapture(id)
    }
    b.onpointermove = (e) => {
      if (e.pointerId !== id) return
      const dx = e.clientX - x,
        dy = e.clientY - y
      if (Math.hypot(dx, dy) < 5 && !dragged) return
      dragged = true
      b.classList.add('dragging')
      b.style.transform = 'translate3d(' + dx + 'px,' + dy + 'px,0)'
    }
    function reset() {
      id = -1
      b.style.removeProperty('transform')
      b.classList.remove('dragging')
    }
    b.onpointercancel = b.onlostpointercapture = reset
    b.onpointerup = (e) => {
      if (e.pointerId !== id) return
      reset()
      if (!dragged) return
      const i = targets.findIndex(
        (r) =>
          e.clientX >= r.left &&
          e.clientX <= r.right &&
          e.clientY >= r.top &&
          e.clientY <= r.bottom,
      )
      if (i >= 0) swap(b, all('button')[i])
    }
    b.onclick = (e) => {
      if (dragged && e.detail) return
      if (held && held !== b) {
        swap(held, b)
        return
      }
      held = held ? null : b
      b.ariaPressed = String(!!held)
      $('small').textContent = held ? 'Select a destination' : 'Selection cleared'
    }
    b.onkeydown = (e) => {
      if (e.key === 'Escape' && held) {
        e.stopPropagation()
        held.ariaPressed = 'false'
        held = null
        $('small').textContent = 'Selection cleared'
      }
    }
  })
}
