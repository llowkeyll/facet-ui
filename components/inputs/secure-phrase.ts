/** Secure Phrase. Mount on a dedicated host with data-theme="light" or "dark". */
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
      .primary {
        background: linear-gradient(135deg, #8156f8, #5a32ce);
        color: white;
        box-shadow:
          inset 0 1px 1px #fff5,
          0 4px 13px #7243ff33;
        font-weight: 600;
      }
      input {
        margin: 9px 0;
        font-size: 14px;
      }
      input[aria-invalid='true'] {
        border-color: #eb5a70;
      }
      output {
        font-size: 11px;
        color: var(--muted);
      }
      footer {
        margin-top: 6px;
      }
      meter {
        width: 100%;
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
      <form novalidate>
        <label
          >Passphrase<input
            type="password"
            placeholder="12+ characters"
            autocomplete="new-password"
            aria-describedby="msg" /></label
        ><meter min="0" max="16" aria-label="Strength"></meter>
        <footer>
          <output role="status" id="msg"></output><button class="primary">Set</button>
        </footer>
      </form>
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
  function shake(el: HTMLElement) {
    move(
      el,
      [0, -10, 10, -6, 6, -3, 3, 0].map((x) => ({ transform: 'translateX(' + x + 'px)' })),
      400,
      'linear',
    )
  }

  const field = $<HTMLInputElement>('input'),
    message = 'Use 12+ characters with more variety'
  function validate(ok: boolean) {
    field.ariaInvalid = String(!ok)
    $('output').textContent = ok ? 'Accepted' : message
    if (!ok) {
      shake(field)
      field.focus()
    } else props.onChange?.(field.value)
  }
  $('form').onsubmit = (e) => {
    e.preventDefault()
    validate(field.value.length >= 12 && new Set(field.value).size >= 6)
  }
  field.oninput = () => {
    field.removeAttribute('aria-invalid')
    $<HTMLMeterElement>('meter').value = Math.min(field.value.length, new Set(field.value).size * 2)
    $('output').textContent = field.value.length + ' characters'
  }
}
