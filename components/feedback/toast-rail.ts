/** Toast Rail Ã‚Â· A compact, accessible interaction primitive for dark and light surfaces. */
export interface Props {
  onChange?: (value: string) => void
  value?: string
}
export function mount(host: HTMLElement, props: Props = {}): void {
  const root = host.shadowRoot ?? host.attachShadow({ mode: 'open' })
  root.innerHTML = /* HTML */ `<style>
    :host { --ink:#f7f6fb; --muted:#aaa7b8; --paper:#1b1b22; --well:#272631; --line:#393743; --accent:#b59bff; --spring:cubic-bezier(.19,1.42,.36,1); display:block; color:var(--ink); color-scheme:dark; font:500 13px/1.4 'Inter Variable',system-ui,sans-serif; }
    :host([data-theme='light']) { --ink:#211d30; --muted:#686476; --paper:#fff; --well:#f1eff7; --line:#dedbe8; --accent:#6835cc; color-scheme:light; }
    * { box-sizing:border-box; } [hidden] { display:none !important; }
    section { width:min(100%, 330px); min-height:138px; padding:16px; display:grid; gap:12px; border:1px solid var(--line); border-radius:18px; background:linear-gradient(145deg,var(--paper),color-mix(in srgb,var(--paper) 80%,var(--well))); box-shadow:0 18px 42px #0003; overflow:hidden; }
    header,footer { display:flex; align-items:center; justify-content:space-between; gap:10px; } header strong { letter-spacing:-.3px; } small,output { color:var(--muted); font-size:11px; }
    button,input { color:inherit; font:inherit; } button { border:1px solid var(--line); background:var(--well); border-radius:10px; padding:8px 11px; cursor:pointer; transition:transform .32s var(--spring), background .18s, border-color .18s; } button:hover { border-color:var(--accent); } button:active { transform:scale(.97); } button:focus-visible,input:focus-visible { outline:2px solid var(--accent); outline-offset:3px; }
    .primary { background:var(--accent); border-color:transparent; color:#17131f; font-weight:700; } .track { height:7px; border-radius:999px; background:var(--well); overflow:hidden; } .fill { height:100%; width:48%; border-radius:inherit; background:linear-gradient(90deg,var(--accent),#e2d8ff); transform-origin:left; transition:transform .5s var(--spring); } input[type=range] { width:100%; accent-color:var(--accent); } nav { display:flex; gap:5px; padding:4px; border:1px solid var(--line); border-radius:12px; background:var(--well); } nav button { flex:1; border-color:transparent; background:transparent; padding:7px 6px; } nav button[aria-selected='true'] { background:var(--paper); border-color:var(--line); box-shadow:0 4px 12px #0002; }
    .surface { position:relative; isolation:isolate; } .glow { position:absolute; inset:-40%; z-index:-1; background:radial-gradient(circle at var(--x,50%) var(--y,50%),#b59bff2e,transparent 38%); pointer-events:none; transition:opacity .3s; } .digits { font:700 30px/1 'JetBrains Mono',monospace; letter-spacing:-2px; } .orb { width:34px; aspect-ratio:1; border:2px solid var(--accent); border-radius:50%; box-shadow:0 0 0 7px color-mix(in srgb,var(--accent) 15%,transparent), inset 0 0 14px var(--accent); }
    @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none !important;transition:none !important;scroll-behavior:auto !important}}
  </style>
  <section aria-label="Toast Rail"><header><strong>Toast Rail</strong><small>interactive primitive</small></header><div class="surface"><div class="glow"></div><div class="body"></div></div><footer><output aria-live="polite">Ready</output><button class="primary" type="button">Activate</button></footer></section>`
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!
  const button = $<HTMLButtonElement>('button'), output = $('output'), body = $('.body'), glow = $('.glow')
  let value = props.value ?? '0'
  const paint = (next: string) => { value = next; output.textContent = next; props.onChange?.(next) }
  body.innerHTML = `<div style="display:grid;gap:6px"><div style="padding:9px 11px;border:1px solid var(--line);border-radius:10px;background:var(--well)">Changes saved</div><div style="padding:9px 11px;border:1px solid var(--line);border-radius:10px;background:var(--well);opacity:.7">Sync queued</div></div>`
  const range = root.querySelector<HTMLInputElement>('input[type=range]')
  if (range) range.value = props.value ?? range.value
  button.onclick = () => {
    const next = range ? range.value : value === 'Active' ? 'Ready' : 'Active'
    if (range) range.value = String(Math.min(100, Number(range.value) + 10))
    paint(next)
    button.animate([{ transform:'scale(.97)' }, { transform:'scale(1)' }], { duration:360, easing:'cubic-bezier(.19,1.42,.36,1)' })
  }
  root.querySelectorAll<HTMLButtonElement>('[data-value]').forEach((item) => item.onclick = () => paint(item.dataset.value!))
  range?.addEventListener('input', () => paint(range.value + '%'))
  root.addEventListener('pointermove', (event) => { const r = host.getBoundingClientRect(); glow.style.setProperty('--x', (((event as PointerEvent).clientX-r.left)/r.width*100)+'%'); glow.style.setProperty('--y', (((event as PointerEvent).clientY-r.top)/r.height*100)+'%') })
}
