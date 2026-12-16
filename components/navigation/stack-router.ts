/** Stack Router. Mount on a dedicated host with data-theme="light" or "dark". */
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
        overflow: hidden;
        padding: 12px;
      }
      header {
        margin-bottom: 8px;
      }
      main button {
        display: flex;
        justify-content: space-between;
        width: 100%;
        margin: 4px 0;
      }
      main button:after {
        content: '›';
      }
      header button {
        padding: 3px 12px;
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
      <header><button aria-label="Back">‹</button><b></b><small></small></header>
      <main></main>
    </section>`
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!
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

  const routes: Record<string, string[]> = {
    Home: ['Studio', 'Account', 'Help'],
    Studio: ['Library', 'Projects'],
    Account: ['Profile', 'Security'],
    Help: ['Guide', 'Contact'],
  }
  const history = ['Home']
  function draw(dir: number) {
    const here = history.at(-1)!
    $('b').textContent = here
    $('small').textContent = 'Level ' + history.length
    $<HTMLButtonElement>('header button').disabled = history.length === 1
    const main = $('main')
    main.replaceChildren()
    for (const name of routes[here] ?? ['Return home']) {
      const button = document.createElement('button')
      button.textContent = name
      button.onclick = () => {
        if (name === 'Return home') {
          history.splice(1)
          draw(-1)
        } else {
          history.push(name)
          draw(1)
        }
      }
      main.append(button)
    }
    if (dir) {
      $('main button').focus()
      move(main, [{ transform: 'translateX(' + dir * 80 + 'px)' }, { transform: 'none' }])
      props.onChange?.([...history])
    }
  }
  $('header button').onclick = () => {
    if (history.length > 1) {
      history.pop()
      draw(-1)
    }
  }
  $('section').onkeydown = (e) => {
    if (e.key === 'Escape' && history.length > 1) {
      e.stopPropagation()
      $('header button').click()
    }
  }
  draw(0)
}
