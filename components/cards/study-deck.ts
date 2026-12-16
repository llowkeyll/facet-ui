// Study Deck · Set data-theme on the host to light or dark.
export interface Props { onChange?: (value: string) => void; accent?: string }
export function mount(host: HTMLElement, props: Props = {}): void {
  const root = host.shadowRoot ?? host.attachShadow({ mode: 'open' })
  if (props.accent) host.style.setProperty('--facet-accent', props.accent)
  root.innerHTML = /* HTML */ `<style>
      :host {
        --ink: #21212d;
        --paper: white;
        --soft: #f1f1f7;
        --muted: #646478;
        --edge: #dedee8;
        --accent: #6938d8;
        color: var(--ink);
        font:
          500 13px/1.4 'Inter Variable',
          system-ui,
          sans-serif;
      }
      :host([data-theme='dark']) {
        --ink: #fafaff;
        --paper: #202027;
        --soft: #303039;
        --muted: #b5b5c5;
        --edge: #383840;
        --accent: #b79aff;
      }
      * {
        box-sizing: border-box;
      }
      section {
        width: 254px;
        padding: 16px;
        border-radius: 18px;
        background: var(--paper);
        border: 1px solid var(--edge);
        box-shadow: 0 8px 20px #0001;
      }
      button,
      input {
        font: inherit;
        color: inherit;
        accent-color: var(--accent);
      }
      button {
        border: 0;
        background: var(--soft);
        border-radius: 10px;
        padding: 8px 11px;
        cursor: pointer;
        transition: 0.2s;
      }
      button:hover {
        filter: brightness(1.12);
      }
      button:active {
        transform: scale(0.93);
      }
      button:focus-visible,
      input:focus-visible {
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
      section {
        perspective: 750px;
        padding: 12px;
      }
      .deck {
        padding: 0;
        width: 100%;
        height: 112px;
        position: relative;
        transform-style: preserve-3d;
        transition: transform 0.5s cubic-bezier(0.3, 0.8, 0.3, 1);
        background: none;
      }
      .deck:hover {
        filter: none;
      }
      .deck[aria-pressed='true'] {
        transform: rotateY(180deg);
      }
      span {
        position: absolute;
        inset: 0;
        backface-visibility: hidden;
        display: grid;
        place-items: center;
        padding: 20px 16px;
        border-radius: 12px;
        color: white;
        font-weight: 650;
        letter-spacing: -0.5px;
        font-size: 18px;
        background:
          radial-gradient(ellipse at 100% 120%, #ff9481 0%, transparent 58%),
          linear-gradient(120deg, #4331b1, #9d64f0);
      }
      span:after {
        content: 'Tap to reveal';
        font-size: 10px;
        position: absolute;
        bottom: 8px;
        font-weight: 500;
        letter-spacing: 0.1px;
      }
      span + span {
        transform: rotateY(180deg);
        background: linear-gradient(120deg, #115665, #158370);
        font-size: 14px;
      }
      span + span:after {
        content: 'Tap to return';
      }
      footer {
        margin-top: 9px;
      }
      footer button {
        padding: 4px 12px;
      }
      @media (prefers-reduced-motion: reduce) {
        * {
          transition: none !important;
          animation: none !important;
        }
      }
    </style>
    <section>
      <button class="deck" aria-pressed="false"><span></span><span></span></button>
      <footer>
        <button aria-label="Previous card">←</button><small aria-live="polite"></small
        ><button aria-label="Next card">→</button>
      </footer>
    </section>`
  const $ = (s: string) => root.querySelector<HTMLElement>(s)!
  const cards = [
    ['What is kerning?', 'Spacing between individual letter pairs.'],
    ['What is leading?', 'Vertical spacing between baselines of text.'],
    ['What is tracking?', 'Spacing across a whole range of letters.'],
  ]
  let index = 0
  const deck = $('.deck')
  function flip(answer: boolean) {
    deck.setAttribute('aria-pressed', String(answer))
    deck.setAttribute(
      'aria-label',
      cards[index][answer ? 1 : 0] + (answer ? ' Show question' : ' Show answer'),
    )
  }
  function show(n: number) {
    index = (n + cards.length) % cards.length
    flip(false)
    $('span').textContent = cards[index][0]
    $('span+span').textContent = cards[index][1]
    $('small').textContent = 'Typography · ' + (index + 1) + ' / ' + cards.length
  }
  deck.onclick = () => flip(deck.getAttribute('aria-pressed') !== 'true')
  $('footer button').onclick = () => show(index - 1)
  $('footer button:last-child').onclick = () => show(index + 1)
  show(0)
}
