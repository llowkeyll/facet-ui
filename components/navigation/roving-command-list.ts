/** Roving Command List · a compact command palette list with roving keyboard focus. */
export interface Props {
  accent?: string
  onChange?: (value: string) => void
}

export function mount(host: HTMLElement, props: Props = {}): void {
  const root = host.shadowRoot ?? host.attachShadow({ mode: 'open' })
  if (props.accent) host.style.setProperty('--facet-accent', props.accent)
  root.innerHTML = /* HTML */ `<style>
    :host{display:block;width:100%;color:#f4f1fb;font:500 12px/1.45 'Inter Variable',system-ui,sans-serif;color-scheme:dark;--a:var(--facet-accent,#88aaff)}
    *{box-sizing:border-box}.panel{width:min(100%,360px);margin:auto;padding:10px;border:1px solid #ffffff20;border-radius:18px;background:radial-gradient(ellipse at 0 0,#88aaff20,transparent 52%),linear-gradient(145deg,#24212d,#17161e);box-shadow:inset 0 1px #ffffff12,0 14px 30px #0004}
    header{display:flex;align-items:center;justify-content:space-between;padding:7px 9px 11px;color:#aaa4ba;font-size:10px;letter-spacing:.08em;text-transform:uppercase}kbd{padding:3px 6px;border:1px solid #ffffff20;border-radius:5px;background:#ffffff09;color:#c8c3d3;font:10px ui-monospace,monospace}
    .commands{display:grid;gap:3px;padding:4px;border-radius:12px;background:#11101670}button{display:flex;align-items:center;gap:10px;width:100%;min-height:38px;padding:0 10px;border:1px solid transparent;border-radius:8px;background:transparent;color:inherit;text-align:left;font:inherit;cursor:pointer;transition:background .18s,transform .22s cubic-bezier(.2,1.3,.3,1),border-color .18s}button:hover,[aria-selected=true]{border-color:#ffffff13;background:color-mix(in srgb,var(--a) 15%,#ffffff04)}button:active{transform:scale(.985)}:focus-visible{outline:2px solid var(--a);outline-offset:2px}.glyph{display:grid;place-items:center;width:22px;height:22px;border:1px solid #ffffff18;border-radius:6px;color:var(--a);font-size:12px}.label{flex:1}.hint{color:#918a9f;font:10px ui-monospace,monospace}.foot{display:flex;align-items:center;justify-content:space-between;padding:10px 7px 1px;color:#9b95a9;font-size:10px}.foot output{color:var(--a)}
    @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important}}
  </style>
  <section class="panel"><header><span>QUICK ACTIONS</span><kbd>⌘ K</kbd></header>
    <div class="commands" role="listbox" aria-label="Quick actions">
      <button type="button" role="option" aria-selected="true" tabindex="0"><span class="glyph" aria-hidden="true">⌕</span><span class="label">Search components</span><span class="hint">⌘ F</span></button>
      <button type="button" role="option" aria-selected="false" tabindex="-1"><span class="glyph" aria-hidden="true">＋</span><span class="label">Create workspace</span><span class="hint">⌘ N</span></button>
      <button type="button" role="option" aria-selected="false" tabindex="-1"><span class="glyph" aria-hidden="true">◷</span><span class="label">Recent activity</span><span class="hint">⌘ R</span></button>
      <button type="button" role="option" aria-selected="false" tabindex="-1"><span class="glyph" aria-hidden="true">⚙</span><span class="label">Preferences</span><span class="hint">⌘ ,</span></button>
    </div><div class="foot"><span>↑↓ to navigate · Enter to run</span><output aria-live="polite">4 actions</output></div>
  </section>`
  const list = root.querySelector<HTMLElement>('.commands')!
  const options = [...root.querySelectorAll<HTMLButtonElement>('[role="option"]')]
  let selected = 0
  const choose = (index: number, focus: boolean) => {
    selected = (index + options.length) % options.length
    options.forEach((option, i) => {
      option.setAttribute('aria-selected', String(i === selected))
      option.tabIndex = i === selected ? 0 : -1
    })
    if (focus) options[selected].focus()
  }
  list.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      choose(selected + (event.key === 'ArrowDown' ? 1 : -1), true)
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault()
      choose(event.key === 'Home' ? 0 : options.length - 1, true)
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      options[selected].click()
    }
  })
  options.forEach((option, index) => {
    option.addEventListener('focus', () => choose(index, false))
    option.addEventListener('click', () => {
      choose(index, false)
      root.querySelector('output')!.textContent = `${option.querySelector('.label')!.textContent} selected`
      props.onChange?.(option.querySelector('.label')!.textContent ?? '')
    })
  })
}
