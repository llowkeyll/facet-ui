/**
 * Shortcut Recorder · assign a keyboard chord to one named action.
 * Record starts capture; Escape cancels; Backspace clears the binding.
 */
export interface Props {
  accent?: string;
  label?: string;
  defaultShortcut?: string;
  onChange?: (shortcut: string | null) => void;
}

type CaptureState =
  "ready" | "recording" | "captured" | "cleared" | "cancelled" | "reset";

const activeMounts = new WeakMap<HTMLElement, AbortController>();

export function mount(host: HTMLElement, props: Props = {}): void {
  activeMounts.get(host)?.abort();
  const controller = new AbortController();
  activeMounts.set(host, controller);

  const root = host.shadowRoot ?? host.attachShadow({ mode: "open" });
  if (props.accent) host.style.setProperty("--facet-accent", props.accent);

  root.innerHTML = /* HTML */ `<style>
      :host {
        --surface: rgba(20, 23, 31, 0.88);
        --surface-raised: #1b1f2a;
        --surface-inset: rgba(8, 9, 12, 0.72);
        --ink: #f4f2fa;
        --muted: #9ca3af;
        --quiet: #6b7280;
        --line: rgba(255, 255, 255, 0.08);
        --line-hover: rgba(255, 255, 255, 0.16);
        --accent: var(--facet-accent, #7936ff);
        --accent-bright: #9775ff;
        --accent-soft: rgba(121, 54, 255, 0.18);
        --accent-glow: rgba(121, 54, 255, 0.35);
        --success: #10b981;
        --warning: #f59e0b;
        --danger: #f43f5e;
        --space-1: 4px;
        --space-2: 8px;
        --space-3: 12px;
        --space-4: 16px;
        --radius-sm: 8px;
        --radius-md: 12px;
        --radius-lg: 16px;
        --hairline: 1px solid var(--line);
        position: relative;
        display: grid;
        width: 100%;
        height: clamp(222px, 16.8vw, 268px);
        place-items: center;
        overflow: hidden;
        color: var(--ink);
        background:
          radial-gradient(
              circle,
              rgba(255, 255, 255, 0.09) 1.15px,
              transparent 1.2px
            )
            center / 14px 14px,
          #08090c;
        font:
          500 12px/1.4 Inter,
          "Inter Variable",
          system-ui,
          sans-serif;
        color-scheme: dark;
        container-type: inline-size;
      }
      :host([data-theme="light"]) {
        --surface: rgba(250, 249, 253, 0.92);
        --surface-raised: #fff;
        --surface-inset: rgba(241, 239, 247, 0.82);
        --ink: #211e2b;
        --muted: #666477;
        --quiet: #817e8e;
        --line: rgba(27, 24, 38, 0.1);
        --line-hover: rgba(27, 24, 38, 0.18);
        --accent: var(--facet-accent, #6733df);
        --accent-bright: #6d42db;
        --accent-soft: rgba(121, 54, 255, 0.12);
        --accent-glow: rgba(121, 54, 255, 0.2);
        --success: #087c58;
        --warning: #956006;
        --danger: #c52e4d;
        color-scheme: light;
        background:
          radial-gradient(
              circle,
              rgba(22, 20, 30, 0.1) 1.15px,
              transparent 1.2px
            )
            center / 14px 14px,
          #f7f6fa;
      }
      *,
      *::before,
      *::after {
        box-sizing: border-box;
      }
      button {
        color: inherit;
        font: inherit;
      }
      [hidden] {
        display: none !important;
      }

      .favorite-safe-zone {
        position: absolute;
        z-index: 0;
        top: 0;
        right: 0;
        width: 48px;
        height: 48px;
        pointer-events: none;
      }
      .panel {
        position: relative;
        z-index: 1;
        display: grid;
        width: min(75%, 460px);
        height: 82%;
        min-height: 182px;
        max-height: calc(100% - 12px);
        grid-template-rows: auto minmax(44px, 1fr) auto auto;
        gap: var(--space-2);
        padding: var(--space-3) 18px var(--space-3) 14px;
        overflow: hidden;
        border: var(--hairline);
        border-radius: var(--radius-lg);
        background: var(--surface);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
      }
      header {
        display: flex;
        min-width: 0;
        flex-direction: column;
        justify-content: center;
        gap: 3px;
      }
      .eyebrow {
        color: var(--muted);
        font:
          600 9px/1.2 "JetBrains Mono",
          ui-monospace,
          monospace;
        letter-spacing: 0.08em;
        text-transform: uppercase;
      }
      h2 {
        margin: 0;
        overflow: hidden;
        color: var(--ink);
        font-size: 13px;
        font-weight: 650;
        letter-spacing: -0.02em;
        line-height: 1.25;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .binding {
        display: grid;
        min-width: 0;
        min-height: 44px;
        place-items: center;
        padding: var(--space-2);
        border: var(--hairline);
        border-radius: var(--radius-md);
        background: var(--surface-inset);
        transition:
          border-color 160ms cubic-bezier(0.2, 0, 0.4, 1),
          background-color 160ms cubic-bezier(0.2, 0, 0.4, 1);
      }
      .panel[data-state="recording"] .binding {
        border-color: color-mix(in srgb, var(--accent-bright) 72%, var(--line));
        background: color-mix(in srgb, var(--accent) 10%, var(--surface-inset));
      }
      .chord {
        display: flex;
        min-width: 0;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 6px;
      }
      kbd {
        display: inline-grid;
        min-width: 29px;
        min-height: 27px;
        place-items: center;
        padding: 0 7px;
        border: var(--hairline);
        border-bottom-color: color-mix(in srgb, var(--accent) 45%, var(--line));
        border-bottom-width: 2px;
        border-radius: var(--radius-sm);
        background: var(--surface-raised);
        color: var(--ink);
        font:
          650 10px/1 "JetBrains Mono",
          ui-monospace,
          monospace;
        font-variant-numeric: tabular-nums;
      }
      .keycap--new {
        animation: key-arrive 180ms cubic-bezier(0.2, 0, 0.4, 1) both;
      }
      .plus,
      .empty {
        color: var(--muted);
        font:
          10px "JetBrains Mono",
          ui-monospace,
          monospace;
      }
      .empty {
        font-family: Inter, "Inter Variable", system-ui, sans-serif;
      }

      .actions {
        display: flex;
        min-width: 0;
        align-items: center;
        gap: 4px;
      }
      .primary,
      .icon-action {
        display: inline-flex;
        min-height: 32px;
        align-items: center;
        justify-content: center;
        border: var(--hairline);
        border-radius: var(--radius-sm);
        background: var(--surface-raised);
        cursor: pointer;
        touch-action: manipulation;
        transition:
          transform 150ms cubic-bezier(0.2, 0, 0.4, 1),
          border-color 150ms cubic-bezier(0.2, 0, 0.4, 1),
          background-color 150ms cubic-bezier(0.2, 0, 0.4, 1),
          color 150ms cubic-bezier(0.2, 0, 0.4, 1);
      }
      .primary {
        min-width: 0;
        flex: 1 1 auto;
        justify-content: flex-start;
        gap: 7px;
        padding: 0 8px;
        border-color: color-mix(in srgb, var(--accent) 42%, var(--line));
        background: var(--accent-soft);
        color: var(--ink);
        font-size: 10px;
        font-weight: 650;
        white-space: nowrap;
      }
      .primary:hover:not(:disabled),
      .icon-action:hover:not(:disabled) {
        border-color: var(--line-hover);
        background: color-mix(
          in srgb,
          var(--accent) 22%,
          var(--surface-raised)
        );
      }
      .primary:active:not(:disabled),
      .icon-action:active:not(:disabled) {
        transform: scale(0.97);
      }
      .primary:focus-visible,
      .icon-action:focus-visible {
        outline: 2px solid var(--accent-bright);
        outline-offset: 2px;
      }
      .primary:disabled,
      .icon-action:disabled {
        cursor: default;
        opacity: 0.42;
      }
      .record-dot,
      .status-dot {
        width: 6px;
        height: 6px;
        flex: 0 0 6px;
        border-radius: 50%;
        background: var(--accent-bright);
      }
      .panel[data-state="recording"] .record-dot,
      .panel[data-state="recording"] .status-dot {
        background: var(--warning);
        box-shadow: 0 0 0 3px
          color-mix(in srgb, var(--warning) 16%, transparent);
        animation: live-pulse 1s ease-in-out infinite;
      }
      .icon-action {
        width: 28px;
        min-width: 28px;
        min-height: 28px;
        flex: 0 0 28px;
        padding: 0;
        color: var(--muted);
      }
      .icon-action:disabled {
        color: var(--quiet);
      }
      .icon-action svg {
        width: 12px;
        height: 12px;
        fill: none;
        stroke: currentColor;
        stroke-linecap: round;
        stroke-linejoin: round;
        stroke-width: 1.5;
      }
      .action-label {
        display: none;
      }
      .footer {
        display: flex;
        min-width: 0;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        color: var(--muted);
        font-size: 9px;
        line-height: 1.3;
      }
      .status {
        display: inline-flex;
        flex: 0 0 auto;
        align-items: center;
        gap: 6px;
        color: var(--muted);
        font:
          600 9px/1.2 "JetBrains Mono",
          ui-monospace,
          monospace;
        letter-spacing: 0.04em;
      }
      output {
        color: inherit;
        font: inherit;
      }
      .panel[data-state="captured"] .status,
      .panel[data-state="reset"] .status {
        color: var(--success);
      }
      .panel[data-state="captured"] .status-dot,
      .panel[data-state="reset"] .status-dot {
        background: var(--success);
      }
      .panel[data-state="cleared"] .status {
        color: var(--danger);
      }
      .panel[data-state="cleared"] .status-dot {
        background: var(--danger);
      }
      .hint {
        min-width: 0;
        overflow: hidden;
        color: var(--muted);
        text-align: right;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      @container (max-width: 280px) {
        .panel {
          padding-right: 22px;
        }
      }
      @container (min-width: 360px) {
        .actions {
          gap: 6px;
        }
        .primary {
          gap: 8px;
          padding-inline: 10px;
          font-size: 11px;
        }
        .icon-action {
          width: auto;
          min-width: 62px;
          flex: 0 0 auto;
          gap: 5px;
          padding-inline: 8px;
        }
        .action-label {
          display: inline;
          font-size: 10px;
        }
        .icon-action svg {
          width: 11px;
          height: 11px;
        }
      }
      @keyframes key-arrive {
        from {
          opacity: 0.55;
          transform: translate3d(0, 2px, 0) scale(0.9);
        }
        to {
          opacity: 1;
          transform: translate3d(0, 0, 0) scale(1);
        }
      }
      @keyframes live-pulse {
        50% {
          opacity: 0.55;
          transform: scale(0.78);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        *,
        *::before,
        *::after {
          animation-duration: 0.01ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: 0.01ms !important;
        }
      }
    </style>
    <span class="favorite-safe-zone" aria-hidden="true"></span>
    <section class="panel" data-state="ready" aria-labelledby="label">
      <header>
        <span class="eyebrow">INPUT / 177</span>
        <h2 id="label">Keyboard shortcut</h2>
      </header>
      <div class="binding">
        <div
          class="chord"
          id="chord"
          role="group"
          aria-label="Current shortcut"
        ></div>
      </div>
    <div class="actions" role="group" aria-label="Shortcut controls">
        <button
          class="primary"
          id="record"
          type="button"
          aria-label="Record shortcut"
          aria-pressed="false"
          aria-describedby="hint"
        >
          <span class="record-dot" aria-hidden="true"></span>
          <span id="record-label">Record</span>
        </button>
        <button
          class="icon-action"
          id="clear"
          type="button"
          aria-label="Clear shortcut"
          title="Clear shortcut"
        >
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path
              d="M3 4.5h10M6 4.5V3h4v1.5M5 6.5v5.2c0 .7.5 1.3 1.2 1.3h3.6c.7 0 1.2-.6 1.2-1.3V6.5M6.5 7.2v4M9.5 7.2v4"
            />
          </svg>
          <span class="action-label">Clear</span>
        </button>
        <button
          class="icon-action"
          id="reset"
          type="button"
          aria-label="Restore default shortcut"
          title="Restore default shortcut"
        >
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3.1 6.4A5 5 0 1 1 3 9M3 3.8v3.3h3.3" />
          </svg>
          <span class="action-label">Reset</span>
        </button>
      </div>
      <div class="footer">
        <span class="status">
          <span class="status-dot" aria-hidden="true"></span>
          <output id="status" aria-live="polite">READY</output>
        </span>
        <span class="hint" id="hint">Esc cancels · ⌫ clears</span>
      </div>
    </section>`;

  const panel = root.querySelector<HTMLElement>(".panel")!;
  const title = root.querySelector<HTMLElement>("#label")!;
  const chord = root.querySelector<HTMLElement>("#chord")!;
  const record = root.querySelector<HTMLButtonElement>("#record")!;
  const recordLabel = root.querySelector<HTMLElement>("#record-label")!;
  const clear = root.querySelector<HTMLButtonElement>("#clear")!;
  const reset = root.querySelector<HTMLButtonElement>("#reset")!;
  const status = root.querySelector<HTMLOutputElement>("#status")!;
  const hint = root.querySelector<HTMLElement>("#hint")!;
  const label = props.label?.trim() || "Keyboard shortcut";
  const defaultShortcut = props.defaultShortcut?.trim() || "Ctrl + K";
  let shortcut: string | null = defaultShortcut;
  let recording = false;

  title.textContent = label;

  const display = (value: string | null, animate = false) => {
    chord.replaceChildren();
    const parts = value ? value.split(" + ").filter(Boolean) : [];

    if (parts.length === 0) {
      const empty = document.createElement("span");
      empty.className = "empty";
      empty.textContent = "No shortcut assigned";
      chord.append(empty);
    } else {
      parts.forEach((part, index) => {
        if (index > 0) {
          const plus = document.createElement("span");
          plus.className = "plus";
          plus.textContent = "+";
          plus.setAttribute("aria-hidden", "true");
          chord.append(plus);
        }

        const key = document.createElement("kbd");
        key.className =
          animate && index === parts.length - 1 ? "keycap--new" : "";
        key.textContent = part;
        key.setAttribute("aria-hidden", "true");
        chord.append(key);
      });
    }

    chord.setAttribute(
      "aria-label",
      value ? "Current shortcut " + value : "No shortcut assigned",
    );
    clear.disabled = value === null;
    reset.disabled = value === defaultShortcut;
  };

  const finish = (
    next: Exclude<CaptureState, "ready" | "recording">,
    message: string,
  ) => {
    recording = false;
    panel.dataset.state = next;
    record.setAttribute("aria-pressed", "false");
    recordLabel.textContent = "Record";
    status.textContent = message;
    hint.textContent = "Esc cancels · ⌫ clears";
  };

  const clearShortcut = () => {
    shortcut = null;
    display(shortcut, true);
    finish("cleared", "CLEARED");
    props.onChange?.(null);
  };

  const startRecording = () => {
    recording = true;
    panel.dataset.state = "recording";
    record.setAttribute("aria-pressed", "true");
    recordLabel.textContent = "Listening…";
    status.textContent = "LISTENING";
    hint.textContent = "Press a shortcut · Esc cancels · ⌫ clears";
    record.focus();
  };

  const specialKeys: Record<string, string> = {
    " ": "Space",
    ArrowDown: "↓",
    ArrowLeft: "←",
    ArrowRight: "→",
    ArrowUp: "↑",
    Backspace: "Backspace",
    Delete: "Delete",
    Enter: "Enter",
    Home: "Home",
    End: "End",
    PageDown: "Page Down",
    PageUp: "Page Up",
    Tab: "Tab",
  };

  display(shortcut);

  record.addEventListener(
    "click",
    () => {
      if (recording) {
        finish("cancelled", "CANCELLED");
        return;
      }
      startRecording();
    },
    { signal: controller.signal },
  );

  clear.addEventListener("click", clearShortcut, {
    signal: controller.signal,
  });
  reset.addEventListener(
    "click",
    () => {
      shortcut = defaultShortcut;
      display(shortcut, true);
      finish("reset", "RESET");
      props.onChange?.(shortcut);
    },
    { signal: controller.signal },
  );

  root.addEventListener(
    "keydown",
    (rawEvent) => {
      const event = rawEvent as KeyboardEvent;
      if (!recording || event.isComposing) return;

      if (event.key === "Escape") {
        event.preventDefault();
        finish("cancelled", "CANCELLED");
        return;
      }
      if (event.key === "Tab") {
        finish("cancelled", "CANCELLED");
        return;
      }
      if (["Shift", "Control", "Alt", "Meta"].includes(event.key)) {
        status.textContent = "WAIT FOR KEY";
        return;
      }

      const hasModifier =
        event.ctrlKey || event.altKey || event.shiftKey || event.metaKey;
      if (["Backspace", "Delete"].includes(event.key) && !hasModifier) {
        event.preventDefault();
        clearShortcut();
        return;
      }

      const key =
        specialKeys[event.key] ??
        (event.key.length === 1 ? event.key.toUpperCase() : event.key);
      if (!key || ["Dead", "Process", "Unidentified"].includes(key)) return;

      event.preventDefault();
      const parts: string[] = [];
      if (event.ctrlKey) parts.push("Ctrl");
      if (event.altKey) parts.push("Alt");
      if (event.shiftKey) parts.push("Shift");
      if (event.metaKey) parts.push("Meta");
      parts.push(key);
      shortcut = parts.join(" + ");

      display(shortcut, true);
      finish("captured", "CAPTURED");
      props.onChange?.(shortcut);
    },
    { signal: controller.signal },
  );
}
