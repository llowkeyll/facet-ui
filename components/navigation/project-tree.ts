/** Project Tree. Mount on a dedicated host with data-theme="light" or "dark". */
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
      section {
        interpolate-size: allow-keywords;
        padding: 12px 16px;
      }
      div {
        line-height: 26px;
        cursor: pointer;
      }
      div[role='group'] {
        border-left: 1px solid var(--line);
        margin-left: 7px;
        padding-left: 14px;
        overflow: hidden;
        height: auto;
        transition: height 0.25s;
      }
      div[aria-expanded='false'] > div {
        height: 0;
      }
      span:before {
        content: '›';
        display: inline-block;
        margin: 0 8px 0 3px;
        transition: transform 0.3s;
      }
      [aria-expanded='true'] > span:before {
        transform: rotate(90deg);
      }
      [role='treeitem']:focus-visible {
        outline-offset: -2px;
      }
      output {
        display: block;
        margin-top: 6px;
        color: var(--accent);
        font-size: 11px;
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
      <div role="tree" aria-label="Source files">
        <div role="treeitem" aria-expanded="true" tabindex="0" aria-label="Source">
          <span>Source</span>
          <div role="group">
            <div role="treeitem" aria-expanded="false" tabindex="-1" aria-label="Styles">
              <span>Styles</span>
              <div role="group"><div role="treeitem" tabindex="-1">tokens.css</div></div>
            </div>
            <div role="treeitem" tabindex="-1">index.ts</div>
          </div>
        </div>
        <div role="treeitem" tabindex="-1">README.md</div>
      </div>
      <output>Choose a file</output>
    </section>`
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!
  const all = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s))

  const nodes = all('[role=treeitem]')
  function focus(node: HTMLElement) {
    nodes.forEach((n) => (n.tabIndex = node === n ? 0 : -1))
    node.focus()
  }
  function expand(n: HTMLElement, value: boolean) {
    n.ariaExpanded = String(value)
    ;(n.lastElementChild as HTMLElement).inert = !value
  }
  nodes.forEach((n) => {
    if (n.ariaExpanded === 'false') expand(n, false)
    n.onclick = (e) => {
      e.stopPropagation()
      focus(n)
      if (n.hasAttribute('aria-expanded')) expand(n, n.ariaExpanded !== 'true')
      else {
        $('output').textContent = n.textContent
        props.onChange?.(n.textContent!)
      }
    }
    n.onkeydown = (e) => {
      const visible = nodes.filter((x) => !x.closest('[inert]')),
        i = visible.indexOf(n)
      const parent = n.parentElement?.closest<HTMLElement>('[role=treeitem]')
      switch (e.key) {
        case 'ArrowDown':
          focus(visible[i + 1] || n)
          break
        case 'ArrowUp':
          focus(visible[i - 1] || n)
          break
        case 'Home':
          focus(visible[0])
          break
        case 'End':
          focus(visible.at(-1)!)
          break
        case 'ArrowLeft':
          if (n.ariaExpanded === 'true') expand(n, false)
          else if (parent) focus(parent)
          break
        case 'ArrowRight':
          if (n.ariaExpanded === 'false') expand(n, true)
          else if (n.ariaExpanded === 'true') focus(visible[i + 1])
          break
        case ' ':
        case 'Enter':
          n.click()
          break
        default:
          return
      }
      e.preventDefault()
      e.stopPropagation()
    }
  })
}
