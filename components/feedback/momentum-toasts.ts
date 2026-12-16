/** Momentum Toasts. Mount on a dedicated host with data-theme="light" or "dark". */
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
        padding: 10px 13px;
      }
      main {
        display: grid;
        gap: 6px;
        margin-top: 6px;
      }
      article {
        background: var(--well);
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 2px 5px 2px 10px;
        touch-action: pan-y;
        user-select: none;
        border-left: 3px solid #46cba1;
        cursor: grab;
      }
      button {
        padding: 6px 10px;
      }
      article button {
        font-size: 16px;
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
      <header><b>Activity</b><button class="primary">+ Add</button></header>
      <main aria-live="polite"></main>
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

  const list = $('main')
  let count = 0
  function add() {
    const id = ++count
    const toast = document.createElement('article')
    toast.innerHTML =
      'Sync complete · ' + id + '<button aria-label="Dismiss notification ' + id + '">×</button>'
    const close = toast.querySelector('button')!
    let x = 0,
      t = 0,
      speed = 0,
      last = 0,
      active = -1
    function dismiss(sign = 1) {
      if (toast.inert) return
      const keyboard = root.activeElement === close
      toast.inert = true
      function end() {
        toast.remove()
        if (keyboard) $('header button').focus()
        props.onChange?.(id)
      }
      if (reduced()) end()
      else
        toast.animate(
          [
            { transform: toast.style.transform || 'none' },
            { transform: 'translateX(' + sign * 280 + 'px)' },
          ],
          { duration: 180, easing: 'ease-in', fill: 'forwards' },
        ).onfinish = end
    }
    close.onclick = () => dismiss()
    toast.onpointerdown = (e) => {
      if (e.target === close || e.button !== 0) return
      x = last = e.clientX
      t = e.timeStamp
      speed = 0
      active = e.pointerId
      toast.setPointerCapture(active)
    }
    toast.onpointermove = (e) => {
      if (active !== e.pointerId) return
      speed = (e.clientX - last) / Math.max(1, e.timeStamp - t)
      last = e.clientX
      t = e.timeStamp
      toast.style.transform = 'translateX(' + (last - x) + 'px)'
    }
    function restore() {
      active = -1
      const from = toast.style.transform || 'none'
      toast.style.transform = ''
      move(toast, [{ transform: from }, { transform: 'none' }])
    }
    toast.onpointercancel = restore
    toast.onpointerup = (e) => {
      if (e.pointerId !== active) return
      active = -1
      const dx = e.clientX - x
      if (
        Math.abs(dx) > 86 ||
        (Math.abs(dx) > 10 && e.timeStamp - t < 100 && Math.abs(speed) > 0.55)
      )
        dismiss(Math.sign(dx))
      else restore()
    }
    list.prepend(toast)
    if (list.childElementCount > 3) list.lastElementChild!.remove()
    move(toast, [{ transform: 'translateY(-12px) scale(.97)' }, { transform: 'none' }])
  }
  $('header button').onclick = add
  add()
  add()
}
