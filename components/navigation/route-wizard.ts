/** Route Wizard. Mount on a dedicated host with data-theme="light" or "dark". */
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
      .primary {
        background: linear-gradient(135deg, #8156f8, #5a32ce);
        color: white;
        box-shadow:
          inset 0 1px 1px #fff5,
          0 4px 13px #7243ff33;
        font-weight: 600;
      }
      section {
        overflow: hidden;
      }
      main {
        margin: 16px 0;
      }
      select {
        width: 100%;
        margin-top: 5px;
        background: var(--well);
        padding: 8px;
        border: 1px solid var(--line);
        border-radius: 9px;
      }
      label {
        font-size: 12px;
        color: var(--muted);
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
      <header><b>New project</b><small></small></header>
      <main>
        <label></label
        ><select></select>
      </main>
      <footer><button>Back</button><button class="primary">Next →</button></footer>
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

  const steps = [
    ['Template', 'Blank', 'Portfolio', 'Blog'],
    ['Audience', 'Personal', 'Team'],
    ['Region', 'Europe', 'Asia', 'Americas'],
  ]
  let step = 0
  const values = steps.map((s) => s[1]),
    select = $<HTMLSelectElement>('select')
  function show(dir: number) {
    step += dir
    const complete = step === steps.length
    $('small').textContent = complete ? 'Done' : step + 1 + ' / 3'
    $('label').textContent = complete ? values.join(' · ') : steps[step][0]
    select.ariaLabel = $('label').textContent
    select.hidden = complete
    if (!complete) {
      select.replaceChildren(...steps[step].slice(1).map((t) => new Option(t, t)))
      select.value = values[step]
    }
    $<HTMLButtonElement>('footer button').disabled = step === 0
    $('.primary').textContent = complete ? 'Start over' : step === 2 ? 'Finish' : 'Next →'
    move($('main'), [{ transform: 'translateX(' + dir * 65 + 'px)' }, { transform: 'none' }])
    if (complete) props.onChange?.([...values])
  }
  $('main').ariaLive = 'polite'
  select.onchange = () => (values[step] = select.value)
  $('footer button').onclick = () => show(-1)
  $('.primary').onclick = () => show(step === 3 ? -3 : 1)
  show(0)
}
