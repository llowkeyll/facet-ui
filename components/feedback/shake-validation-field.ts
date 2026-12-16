/** Shake Validation Field · accessible validation feedback with a short, reduced-motion-aware shake. */
export interface Props {
  accent?: string
  onChange?: (valid: boolean) => void
}

export function mount(host: HTMLElement, props: Props = {}): void {
  const root = host.shadowRoot ?? host.attachShadow({ mode: 'open' })
  if (props.accent) host.style.setProperty('--facet-accent', props.accent)
  root.innerHTML = /* HTML */ `<style>
    :host{display:block;width:100%;color:#f4f1fb;font:500 13px/1.45 'Inter Variable',system-ui,sans-serif;color-scheme:dark;--a:var(--facet-accent,#f28a9c)}
    *{box-sizing:border-box}form{width:min(100%,360px);margin:auto;padding:18px;border:1px solid #ffffff20;border-radius:20px;background:radial-gradient(ellipse at 100% 0,#f28a9c20,transparent 50%),linear-gradient(145deg,#24212c,#17161d);box-shadow:inset 0 1px #ffffff12,0 14px 30px #0004}
    header{display:flex;justify-content:space-between;align-items:center;margin-bottom:18px}small{color:#aaa4ba;font-size:10px;letter-spacing:.08em;text-transform:uppercase}h3{margin:5px 0 0;font-size:16px;letter-spacing:-.03em}
    label{display:block;margin-bottom:7px;color:#c9c3d3;font-size:11px}input{width:100%;height:40px;padding:0 12px;border:1px solid #ffffff25;border-radius:10px;background:#111016;color:inherit;font:inherit;outline:none;transition:border-color .2s,transform .2s}input:focus-visible{border-color:var(--a);box-shadow:0 0 0 3px color-mix(in srgb,var(--a) 22%,transparent)}input[aria-invalid=true]{border-color:#ff7387}
    .row{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:15px}button{padding:9px 13px;border:0;border-radius:9px;background:var(--a);color:#24121a;font:700 12px inherit;cursor:pointer;transition:transform .22s cubic-bezier(.2,1.3,.3,1),filter .18s}button:hover{filter:brightness(1.08)}button:active{transform:scale(.97)}:focus-visible{outline:2px solid var(--a);outline-offset:3px}.message{min-height:16px;color:#ff8b9d;font-size:11px}.message[hidden]{display:none}
    @keyframes invalid-shake{0%,100%{transform:translateX(0)}18%{transform:translateX(-10px)}36%{transform:translateX(10px)}54%{transform:translateX(-6px)}72%{transform:translateX(6px)}88%{transform:translateX(-3px)}}
    form.shake{animation:invalid-shake .42s ease both}@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important}}
  </style>
  <form id="form" novalidate>
    <header><div><small>VALIDATION / 06</small><h3>Project name</h3></div><span aria-hidden="true">↗</span></header>
    <label for="entry">Workspace slug</label><input id="entry" name="entry" autocomplete="off" placeholder="e.g. facet-studio" aria-describedby="message" required>
    <div class="row"><span class="message" id="message" role="status" aria-live="polite" hidden>Enter a workspace slug to continue.</span><button type="submit">Continue <span aria-hidden="true">→</span></button></div>
  </form>`
  const form = root.querySelector<HTMLFormElement>('#form')!
  const entry = root.querySelector<HTMLInputElement>('#entry')!
  const message = root.querySelector<HTMLElement>('#message')!
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    const valid = entry.value.trim().length >= 3
    entry.setAttribute('aria-invalid', String(!valid))
    message.hidden = valid
    if (!valid) {
      form.classList.remove('shake')
      void form.offsetWidth
      form.classList.add('shake')
      entry.focus()
    } else {
      message.textContent = 'Workspace name is ready.'
      message.hidden = false
      message.style.color = '#71dcb6'
    }
    props.onChange?.(valid)
  })
  entry.addEventListener('input', () => {
    entry.removeAttribute('aria-invalid')
    message.hidden = true
  })
  form.addEventListener('animationend', () => form.classList.remove('shake'))
}
