/** Liquid Workspace. Mount on a dedicated host with data-theme="light" or "dark". */
export interface Props {
  onChange?: (value: number) => void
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
      nav {
        position: relative;
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        padding: 4px;
        border-radius: 18px;
        background: var(--well);
      }
      i {
        position: absolute;
        inset: 4px auto 4px 4px;
        width: calc((100% - 8px) / 3);
        border-radius: 14px;
        background: linear-gradient(120deg, #885bff, #6331d2);
        transition: transform 0.45s var(--spring);
        box-shadow: 0 4px 10px #683cdc44;
      }
      button {
        background: none;
        position: relative;
        padding: 9px 4px;
      }
      button[aria-selected='true'] {
        color: white;
      }
      #panel {
        padding: 17px 4px 3px;
        font-size: 15px;
        font-weight: 650;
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
      <nav role="tablist" aria-label="Workspace">
        <i></i><button id="t0" role="tab" aria-controls="panel" aria-selected="true">Plan</button
        ><button id="t1" role="tab" aria-controls="panel" aria-selected="false">Design</button
        ><button id="t2" role="tab" aria-controls="panel" aria-selected="false">Ship</button>
      </nav>
      <div id="panel" role="tabpanel" tabindex="0" aria-labelledby="t0">Priorities · 5 tasks</div>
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

  const tabs = all('button'),
    panel = $('#panel')
  let current = 0
  roving(tabs, 0, (i) => {
    $('i').style.transform = 'translateX(' + 100 * i + '%)'
    tabs.forEach((t, n) => (t.ariaSelected = String(i === n)))
    panel.setAttribute('aria-labelledby', 't' + i)
    panel.textContent = ['Priorities · 5 tasks', 'Artboards · 12 files', 'Releases · 3 builds'][i]
    move(panel, [
      { transform: 'translateX(' + Math.sign(i - current) * 24 + 'px)' },
      { transform: 'none' },
    ])
    current = i
    props.onChange?.(i)
  })
}
