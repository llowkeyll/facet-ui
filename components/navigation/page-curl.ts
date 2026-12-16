/** Page Curl. Mount on a dedicated host with data-theme="light" or "dark". */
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
        perspective: 650px;
        padding: 10px;
      }
      article {
        padding: 13px;
        background: #fee7bc;
        color: #3d2814;
        border-radius: 5px 12px 12px 5px;
        transform-origin: left;
        box-shadow: inset 6px 0 8px #90530b33;
      }
      small {
        color: #815e36;
      }
      b {
        display: block;
        font: italic 23px Georgia;
        margin: 5px 0;
      }
      p {
        font-size: 12px;
        margin: 0;
        min-height: 34px;
      }
      footer {
        margin-top: 8px;
      }
      button {
        padding: 4px 13px;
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
      <article>
        <small></small><b></b>
        <p></p>
      </article>
      <footer><button aria-label="Back">←</button><button aria-label="Forward">→</button></footer>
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

  const pages = [
    ['The crossing', 'The last ferry left before sunset.'],
    ['The signal', 'Three lights appeared over the sea.'],
    ['Return', 'By morning the harbour was full.'],
  ]
  let page = 0
  $('article').ariaLive = 'polite'
  function turn(d: number) {
    page = (page + d + pages.length) % pages.length
    $('small').textContent = 'Page ' + (page + 1) + ' / ' + pages.length
    $('b').textContent = pages[page][0]
    $('p').textContent = pages[page][1]
    if (d) {
      move($('article'), [{ transform: 'rotateY(' + d * 68 + 'deg)' }, { transform: 'none' }], 520)
      props.onChange?.(page)
    }
  }
  all('button').forEach((b, i) => (b.onclick = () => turn(i ? 1 : -1)))
  turn(0)
}
