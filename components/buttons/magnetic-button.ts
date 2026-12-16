/** Magnetic Button · pointer-field attraction with a spring return. */
export interface Props {
  onChange?: (value: boolean) => void
  strength?: number
}
export function mount(host: HTMLElement, props: Props = {}): void {
  const root = host.shadowRoot ?? host.attachShadow({ mode: 'open' })
  root.innerHTML = /* HTML */ `<style>
    :host{--ink:#f8f7fb;--muted:#aaa7b8;--paper:#1b1b22;--well:#282631;--line:#403c4e;--accent:#b79cff;display:block;color:var(--ink);font:500 13px/1.4 'Inter Variable',system-ui,sans-serif;color-scheme:dark}
    :host([data-theme='light']){--ink:#211d30;--muted:#686476;--paper:#fff;--well:#f1eff7;--line:#dedbe8;--accent:#6936cc;color-scheme:light}
    *{box-sizing:border-box}section{width:min(100%,330px);padding:16px;border:1px solid var(--line);border-radius:18px;background:var(--paper);box-shadow:0 18px 45px #0003}header,footer{display:flex;align-items:center;justify-content:space-between;gap:10px}small,output{color:var(--muted);font-size:11px}.field{position:relative;display:grid;place-items:center;min-height:72px;margin:14px 0;border:1px solid var(--line);border-radius:14px;background:radial-gradient(circle at var(--mx,50%) var(--my,50%),color-mix(in srgb,var(--accent) 22%,transparent),transparent 46%),var(--well);overflow:hidden}.field:after{content:'';position:absolute;inset:12px;border:1px dashed color-mix(in srgb,var(--accent) 35%,transparent);border-radius:10px;pointer-events:none}.magnet{position:relative;z-index:1;display:grid;place-items:center;width:112px;height:40px;border:1px solid color-mix(in srgb,var(--accent) 70%,var(--line));border-radius:11px;background:var(--accent);color:#191522;font-weight:750;cursor:pointer;transform:translate3d(var(--tx,0),var(--ty,0),0) scale(var(--scale,1));transition:transform .5s cubic-bezier(.16,1.4,.32,1),box-shadow .25s;box-shadow:0 8px 20px color-mix(in srgb,var(--accent) 28%,transparent)}.magnet:active{--scale:.97}.magnet:focus-visible{outline:2px solid var(--ink);outline-offset:4px}button{font:inherit} @media(prefers-reduced-motion:reduce){*,*:before,*:after{transition:none!important;animation:none!important}}
  </style><section aria-label="Magnetic Button"><header><strong>Magnetic Button</strong><small>pointer field</small></header><div class="field"><button class="magnet" type="button">Magnetic pull</button></div><footer><output aria-live="polite">Idle</output><small>move toward the field</small></footer></section>`
  const field = root.querySelector<HTMLElement>('.field')!, button = root.querySelector<HTMLButtonElement>('.magnet')!, output = root.querySelector<HTMLOutputElement>('output')!
  const strength = props.strength ?? 0.28
  let active = false
  const reset = () => { button.style.setProperty('--tx','0px'); button.style.setProperty('--ty','0px'); field.style.setProperty('--mx','50%'); field.style.setProperty('--my','50%') }
  field.addEventListener('pointermove', (event) => { const r=field.getBoundingClientRect(); const x=event.clientX-r.left-r.width/2; const y=event.clientY-r.top-r.height/2; field.style.setProperty('--mx',event.clientX-r.left+'px'); field.style.setProperty('--my',event.clientY-r.top+'px'); button.style.setProperty('--tx',Math.max(-22,Math.min(22,x*strength))+'px'); button.style.setProperty('--ty',Math.max(-12,Math.min(12,y*strength))+'px'); output.textContent='Tracking'; active=true })
  field.addEventListener('pointerleave',()=>{reset();output.textContent='Idle';active=false})
  button.addEventListener('click',()=>{output.textContent=active?'Launched':'Activated';props.onChange?.(true)})
  button.addEventListener('keydown',(event)=>{if(event.key==='Escape'){reset();output.textContent='Idle'}})
}
