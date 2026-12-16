/** Week Navigator. Mount on a dedicated host with data-theme="light" or "dark". */
export interface Props {
  onChange?: (value: Date) => void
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
        padding: 12px;
      }
      main {
        display: flex;
        gap: 3px;
        margin: 12px 0;
      }
      main button {
        flex: 1;
        padding: 6px 0;
        font-size: 11px;
      }
      span {
        display: block;
        font-weight: bold;
        margin-top: 5px;
        font-size: 13px;
      }
      [aria-checked='true'] {
        background: #6f43ed;
        color: white;
        transform: translateY(-3px);
      }
      output {
        font-size: 12px;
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
      <header>
        <button aria-label="Previous week">‹</button><b></b
        ><button aria-label="Next week">›</button>
      </header>
      <main role="radiogroup" aria-label="Day">
        <button role="radio">M<span></span></button><button role="radio">T<span></span></button
        ><button role="radio">W<span></span></button><button role="radio">T<span></span></button
        ><button role="radio">F<span></span></button><button role="radio">S<span></span></button
        ><button role="radio">S<span></span></button>
      </main>
      <output></output>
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

  const date = new Date(),
    buttons = all('main button')
  let day = (date.getDay() + 6) % 7
  date.setHours(12, 0, 0, 0)
  date.setDate(date.getDate() - day)
  function at(i: number) {
    const d = new Date(date)
    d.setDate(d.getDate() + i)
    return d
  }
  function refresh(dir: number) {
    date.setDate(date.getDate() + dir * 7)
    $('b').textContent = at(day).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
    buttons.forEach((b, i) => {
      b.querySelector('span')!.textContent = String(at(i).getDate())
      b.ariaLabel = at(i).toDateString()
      b.ariaChecked = String(day === i)
    })
    $('output').textContent = at(day).toDateString()
    if (dir)
      move($('main'), [{ transform: 'translateX(' + dir * 28 + 'px)' }, { transform: 'none' }])
  }
  roving(buttons, day, (i) => {
    day = i
    refresh(0)
    props.onChange?.(at(i))
  })
  all('header button').forEach(
    (b, i) =>
      (b.onclick = () => {
        refresh(i ? 1 : -1)
        props.onChange?.(at(day))
      }),
  )
  refresh(0)
}
