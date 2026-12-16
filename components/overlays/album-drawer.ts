/** Album Drawer. Mount on a dedicated host with data-theme="light" or "dark". */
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
        position: relative;
        overflow: hidden;
        height: 186px;
        padding: 0;
        background: linear-gradient(160deg, #103a42, #132433);
        color: white;
      }
      small {
        color: #b1dbeb;
      }
      .open {
        padding: 0;
        background: none;
        position: absolute;
        inset: 0;
        text-align: left;
      }
      .open span {
        display: block;
        margin-left: 124px;
        font-size: 15px;
        font-weight: 700;
      }
      i {
        display: block;
        position: absolute;
        inset: 46px auto auto 15px;
        width: 92px;
        height: 92px;
        background:
          radial-gradient(circle at 35% 32%, #fef7ac 0 11%, transparent 12%),
          repeating-radial-gradient(
            ellipse at 100% 110%,
            #0b4c59 0 6px,
            #369f9f 8px,
            #64d7cb 10px,
            #0b4c59 12px
          );
        border-radius: 13px;
        transition: transform 0.48s var(--spring);
        transform-origin: top left;
      }
      .open[aria-expanded='true'] i {
        transform: translateY(-35px) scale(0.43);
      }
      .open[aria-expanded='true'] span {
        visibility: hidden;
      }
      #songs {
        position: relative;
        padding: 10px 12px;
        pointer-events: none;
      }
      #songs button {
        pointer-events: auto;
        background: #ffffff14;
        color: white;
      }
      header {
        margin-left: 54px;
        height: 40px;
      }
      .track {
        display: block;
        width: 100%;
        text-align: left;
        margin-top: 5px;
      }
      .track[aria-current='true'] {
        color: #88ffee;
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
      <button class="open" aria-expanded="false" aria-controls="songs">
        <i></i><span>Quiet tides<br /><small>3 tracks　 ↑</small></span>
      </button>
      <div id="songs" hidden>
        <header><b>Quiet tides</b><button aria-label="Close">×</button></header>
        <button class="track">01　Shoreline</button><button class="track">02　Waves</button
        ><button class="track">03　Ocean floor</button>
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

  const trigger = $('.open'),
    panel = $('#songs')
  function toggle(open: boolean) {
    trigger.ariaExpanded = String(open)
    panel.hidden = !open
    if (open) {
      move(panel, [{ transform: 'translateY(130px)' }, { transform: 'none' }], 430)
      $('header button').focus()
    } else trigger.focus()
  }
  trigger.onclick = () => toggle(panel.hidden === true)
  $('header button').onclick = () => toggle(false)
  $('section').onkeydown = (e) => {
    if (e.key === 'Escape' && !panel.hidden) {
      e.stopPropagation()
      toggle(false)
    }
  }
  all('.track').forEach(
    (b, i) =>
      (b.onclick = () => {
        all('.track').forEach((t) => (t.ariaCurrent = String(b === t)))
        $('small').textContent = b.innerText.slice(3) + ' ↑'
        toggle(false)
        props.onChange?.(i)
      }),
  )
}
