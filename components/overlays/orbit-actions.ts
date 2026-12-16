/** Orbit Actions. Mount on a dedicated host with data-theme="light" or "dark". */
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
      section {
        height: 204px;
        position: relative;
        display: grid;
        place-items: center;
        border-radius: 50%;
        background:
          radial-gradient(circle, transparent 50%, #9965ff33 51%, transparent 52%), var(--paper);
      }
      #trigger {
        background: #7447df;
        color: white;
        font-size: 12px;
        width: 58px;
        height: 58px;
        border-radius: 50%;
        padding: 0;
      }
      div {
        position: absolute;
        inset: 50% auto auto 50%;
      }
      div button {
        display: block;
        font-size: 12px;
        position: absolute;
        translate: calc(var(--x) - 50%) calc(var(--y) - 50%);
        padding: 7px 9px;
      }
      div button:focus,
      div button:hover {
        background: var(--accent);
        color: var(--paper);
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
      <button id="trigger" aria-haspopup="menu" aria-expanded="false">Tools</button>
      <div hidden role="menu" aria-label="Actions">
        <button role="menuitem" style="--x:86px;--y:0px">Brush</button
        ><button role="menuitem" style="--x:43px;--y:67px">Pen</button
        ><button role="menuitem" style="--x:-43px;--y:67px">Fill</button
        ><button role="menuitem" style="--x:-86px;--y:0px">Erase</button
        ><button role="menuitem" style="--x:-43px;--y:-67px">Text</button
        ><button role="menuitem" style="--x:43px;--y:-67px">Crop</button>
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
  function roving(nodes: HTMLElement[], active: number, select: (i: number) => void) {
    const focus = (i: number) => {
      nodes.forEach((b, j) => (b.tabIndex = i === j ? 0 : -1))
      active = i
    }
    focus(active)
    nodes.forEach((el, i) => {
      el.onclick = () => {
        focus(i)
        select(i)
      }
      el.onkeydown = (e) => {
        let next = active
        if (e.key === 'Home') next = 0
        else if (e.key === 'End') next = nodes.length - 1
        else if (['ArrowRight', 'ArrowDown'].includes(e.key)) next = (i + 1) % nodes.length
        else if (['ArrowLeft', 'ArrowUp'].includes(e.key))
          next = (i + nodes.length - 1) % nodes.length
        else return
        e.preventDefault()
        focus(next)
        nodes[next].focus()
        if (el.getAttribute('role') === 'tab' || el.getAttribute('role') === 'radio') select(next)
      }
    })
  }

  const trigger = $('#trigger'),
    menu = $('div'),
    options = all('div button')
  function close() {
    menu.hidden = true
    trigger.ariaExpanded = 'false'
    trigger.focus()
  }
  function open() {
    menu.hidden = false
    trigger.ariaExpanded = 'true'
    options.forEach((b) =>
      move(b, [
        { transform: 'translate(calc(-1 * var(--x)),calc(-1 * var(--y))) scale(.5)' },
        { transform: 'none' },
      ]),
    )
    roving(options, 0, (i) => {
      const action = options[i].textContent!
      trigger.textContent = action
      close()
      props.onChange?.(action)
    })
    options[0].focus()
  }
  trigger.onclick = () => (menu.hidden ? open() : close())
  $('section').onkeydown = (e) => {
    if (e.key === 'Escape' && !menu.hidden) {
      e.stopPropagation()
      close()
    }
  }
  $('section').addEventListener('focusout', () =>
    queueMicrotask(() => {
      if (!root.activeElement) {
        menu.hidden = true
        trigger.ariaExpanded = 'false'
      }
    }),
  )
}
