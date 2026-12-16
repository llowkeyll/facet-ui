/** Canvas Context Menu. Mount on a dedicated host with data-theme="light" or "dark". */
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
        background:
          repeating-linear-gradient(45deg, #8258ee22 0 10px, transparent 11px 20px), var(--paper);
      }
      #trigger {
        background: #7447df;
        color: white;
        font-size: 12px;
      }
      div {
        position: absolute;
        inset: 0 auto auto 0;
        background: var(--paper);
        border: 1px solid var(--line);
        padding: 6px;
        border-radius: 12px;
        box-shadow: 0 8px 30px #0003;
      }
      div button {
        display: block;
        font-size: 12px;
        width: 116px;
        text-align: left;
        background: none;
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
      <button id="trigger" aria-haspopup="menu" aria-expanded="false">Right-click canvas</button>
      <div hidden role="menu" aria-label="Actions">
        <button role="menuitem" style="--x:86px;--y:0px">Duplicate</button
        ><button role="menuitem" style="--x:43px;--y:67px">Group</button
        ><button role="menuitem" style="--x:-43px;--y:67px">Flatten</button
        ><button role="menuitem" style="--x:-86px;--y:0px">Delete</button>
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
  function open(x = 62, y = 28) {
    menu.hidden = false
    trigger.ariaExpanded = 'true'
    menu.style.transform =
      'translate(' + Math.max(0, Math.min(122, x)) + 'px,' + Math.max(0, Math.min(48, y)) + 'px)'
    move(menu, [{ scale: '.97' }, { scale: '1' }])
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
  $('section').oncontextmenu = (e) => {
    e.preventDefault()
    const r = $('section').getBoundingClientRect()
    open(e.clientX - r.x, e.clientY - r.y)
  }
}
