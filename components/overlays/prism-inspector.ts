/** Prism Inspector. Mount on a dedicated host with data-theme="light" or "dark". */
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
      input {
        background: var(--well);
        padding: 9px;
        border: 1px solid var(--line);
        border-radius: 9px;
        min-width: 0;
        width: 100%;
      }
      i {
        display: block;
        width: 68px;
        height: 68px;
        border-radius: 14px;
        background:
          repeating-radial-gradient(
            ellipse at 12% 15%,
            transparent 0 6px,
            #fff4 7px,
            transparent 8px
          ),
          conic-gradient(from 110deg, #ffb473, #ab56ff, #3b47ef, #41e4ce, #ffb473);
        filter: hue-rotate(var(--hue, 0deg));
      }
      .open {
        padding: 12px 18px 12px 12px;
        background: var(--paper);
        border: 1px solid var(--line);
        border-radius: 20px;
        display: flex;
        gap: 15px;
        align-items: center;
        text-align: left;
        font-size: 16px;
      }
      dialog {
        width: min(88vw, 340px);
        border: 1px solid var(--line);
        background: var(--paper);
        color: var(--ink);
        border-radius: 22px;
        padding: 18px;
      }
      dialog::backdrop {
        background: #09061799;
        backdrop-filter: blur(5px);
      }
      dialog i {
        width: 100%;
        height: 100px;
        margin: 12px 0;
      }
      input {
        padding: 0;
      }
      @media (prefers-reduced-motion: reduce) {
        *,
        *::before,
        *::after {
          animation: none !important;
          transition: none !important;
          scroll-behavior: auto !important;
        }
      }</style
    ><button class="open" aria-haspopup="dialog">
      <i></i> <span>Opaline<br /><small>Inspect material ↗</small></span>
    </button>
    <dialog aria-label="Material inspector">
      <header><b>Opaline</b><button aria-label="Close">×</button></header>
      <i></i><label>Hue<input type="range" min="0" max="360" value="0" /></label>
    </dialog>`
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

  const dialog = $<HTMLDialogElement>('dialog'),
    trigger = $('.open'),
    slider = $<HTMLInputElement>('input')
  trigger.onclick = () => {
    const from = $('i').getBoundingClientRect()
    dialog.showModal()
    const tile = $('dialog i'),
      to = tile.getBoundingClientRect()
    move(dialog, [{ transform: 'scale(.97)' }, { transform: 'scale(1)' }])
    move(
      tile,
      [
        {
          transform:
            'translate(' +
            (from.x - to.x) +
            'px,' +
            (from.y - to.y) +
            'px) scale(' +
            from.width / to.width +
            ',' +
            from.height / to.height +
            ')',
          transformOrigin: '0 0',
        },
        { transform: 'none', transformOrigin: '0 0' },
      ],
      480,
    )
  }
  $('dialog button').onclick = () => dialog.close()
  dialog.onclose = () => trigger.focus()
  slider.oninput = () => {
    all('i').forEach((el) => el.style.setProperty('--hue', slider.value + 'deg'))
    props.onChange?.(slider.valueAsNumber)
  }
}
