/**
 * Shortcut Recorder · capture a keyboard chord for one named action.
 * Click Record and press a key combination; Escape cancels, Backspace clears.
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
        --surface: #111016;
        --surface-raised: #191720;
        --surface-inset: #0b0a0f;
        --ink: #f5f3fb;
        --muted: #a09aad;
        --line: #ffffff19;
        --accent: var(--facet-accent, #a78bfa);
        --success: #62d8a7;
        --warning: #efc16f;
        --danger: #f08c9a;
        --space-1: 4px;
        --space-2: 8px;
        --space-3: 12px;
        --space-4: 16px;
        --radius-sm: 8px;
        --radius-md: 12px;
        --radius-lg: 16px;
        --border: 1px solid var(--line);
        display: block;
        width: 100%;
        color: var(--ink);
        font:
          500 13px/1.45 "Inter Variable",
          system-ui,
          sans-serif;
        color-scheme: dark;
      }
      :host([data-theme="light"]) {
        --surface: #fff;
        --surface-raised: #f6f4fb;
        --surface-inset: #f0edf6;
        --ink: #252330;
        --muted: #716d7d;
        --line: #25233024;
        --accent: var(--facet-accent, #6544c7);
        --success: #17845c;
        --warning: #9b6708;
        --danger: #bd4158;
        color-scheme: light;
      }
      * {
        box-sizing: border-box;
      }
      button {
        color: inherit;
        font: inherit;
      }
      [hidden] {
        display: none !important;
      }

      .panel {
        width: 100%;
        padding: var(--space-4);
        border: var(--border);
        border-radius: var(--radius-lg);
        background: var(--surface);
        animation: enter 0.24s ease-out both;
      }
      header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: var(--space-3);
        margin-bottom: var(--space-4);
      }
      .eyebrow {
        display: block;
        margin-bottom: var(--space-1);
        color: var(--muted);
        font:
          600 10px/1.2 ui-monospace,
          SFMono-Regular,
          monospace;
        letter-spacing: 0.1em;
        text-transform: uppercase;
      }
      h2 {
        margin: 0;
        color: var(--ink);
        font-size: 14px;
        font-weight: 650;
        line-height: 1.35;
      }
      .state {
        display: inline-flex;
        flex: 0 0 auto;
        align-items: center;
        gap: 6px;
        min-height: 24px;
        padding: 3px 8px;
        border: var(--border);
        border-radius: 999px;
        color: var(--muted);
        font:
          600 9px/1 ui-monospace,
          SFMono-Regular,
          monospace;
        letter-spacing: 0.06em;
      }
      .dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--muted);
      }
      .panel[data-state="recording"] .dot {
        background: var(--warning);
      }
      .panel[data-state="captured"] .dot,
      .panel[data-state="reset"] .dot {
        background: var(--success);
      }
      .panel[data-state="cleared"] .dot {
        background: var(--danger);
      }

      .binding {
        display: grid;
        min-height: 66px;
        place-items: center;
        padding: var(--space-3);
        border: var(--border);
        border-radius: var(--radius-md);
        background: var(--surface-inset);
        transition:
          border-color 0.16s ease,
          background 0.16s ease;
      }
      .panel[data-state="recording"] .binding {
        border-color: color-mix(in srgb, var(--accent) 68%, var(--line));
        background: color-mix(in srgb, var(--accent) 8%, var(--surface-inset));
      }
      .chord {
        display: flex;
        min-width: 0;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: var(--space-2);
      }
      kbd {
        display: inline-grid;
        min-width: 32px;
        min-height: 32px;
        place-items: center;
        padding: 0 9px;
        border: var(--border);
        border-bottom: 2px solid
          color-mix(in srgb, var(--accent) 42%, var(--line));
        border-radius: var(--radius-sm);
        background: var(--surface-raised);
        color: var(--ink);
        font:
          650 12px/1 ui-monospace,
          SFMono-Regular,
          monospace;
      }
      .keycap--new {
        animation: key-pop 0.18s cubic-bezier(0.2, 1.25, 0.35, 1) both;
      }
      .plus,
      .empty {
        color: var(--muted);
        font:
          11px ui-monospace,
          SFMono-Regular,
          monospace;
      }
      .empty {
        font-family: "Inter Variable", system-ui, sans-serif;
      }

      .actions {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--space-2);
        margin-top: var(--space-3);
      }
      button {
        min-height: 34px;
        padding: 0 11px;
        border: var(--border);
        border-radius: var(--radius-sm);
        background: var(--surface-raised);
        cursor: pointer;
        transition:
          transform 0.16s ease,
          background 0.16s ease,
          border-color 0.16s ease,
          color 0.16s ease;
        touch-action: manipulation;
      }
      button:hover:not(:disabled) {
        border-color: color-mix(in srgb, var(--accent) 50%, var(--line));
      }
      button:active:not(:disabled) {
        transform: scale(0.97);
      }
      button:focus-visible {
        outline: 2px solid var(--accent);
        outline-offset: 2px;
      }
      button:disabled {
        cursor: default;
        opacity: 0.42;
      }
      .primary {
        display: inline-flex;
        min-width: 142px;
        align-items: center;
        justify-content: center;
        gap: 7px;
        border-color: color-mix(in srgb, var(--accent) 38%, var(--line));
        background: color-mix(
          in srgb,
          var(--accent) 16%,
          var(--surface-raised)
        );
        color: var(--ink);
        font-weight: 600;
      }
      .record-icon {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: var(--accent);
      }
      .panel[data-state="recording"] .record-icon {
        background: var(--warning);
      }
      .utilities {
        display: flex;
        gap: var(--space-1);
      }
      .utility {
        color: var(--muted);
        font-size: 11px;
      }
      .hint {
        min-height: 15px;
        margin: var(--space-2) 0 0;
        color: var(--muted);
        font-size: 10px;
        line-height: 1.4;
      }
      output {
        color: inherit;
      }
      @keyframes enter {
        from {
          opacity: 0;
          transform: translate3d(0, 5px, 0) scale(0.99);
        }
        to {
          opacity: 1;
          transform: translate3d(0, 0, 0) scale(1);
        }
      }
      @keyframes key-pop {
        from {
          opacity: 0.5;
          transform: translate3d(0, 2px, 0) scale(0.86);
        }
        to {
          opacity: 1;
          transform: translate3d(0, 0, 0) scale(1);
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
    <section class="panel" data-state="ready" aria-labelledby="label">
      <header>
        <div>
          <span class="eyebrow">INPUT / SHORTCUT</span>
          <h2 id="label">Keyboard shortcut</h2>
        </div>
        <span class="state"
          ><span class="dot" aria-hidden="true"></span
          ><output id="status" aria-live="polite">READY</output></span
        >
      </header>
      <div class="binding">
        <div
          class="chord"
          id="chord"
          role="group"
          aria-label="Current shortcut"
        ></div>
      </div>
      <div class="actions">
        <button
          class="primary"
          id="record"
          type="button"
          aria-pressed="false"
          aria-describedby="hint"
        >
          <span class="record-icon" aria-hidden="true"></span
          ><span id="record-label">Record shortcut</span>
        </button>
        <div class="utilities">
          <button
            class="utility"
            id="clear"
            type="button"
            aria-label="Clear shortcut"
          >
            Clear
          </button>
          <button class="utility" id="reset" type="button">Reset</button>
        </div>
      </div>
      <p class="hint" id="hint">
        Choose Record, then press a key combination. Esc cancels; Backspace
        clears.
      </p>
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
    if (!parts.length) {
      const empty = document.createElement("span");
      empty.className = "empty";
      empty.textContent = "No shortcut assigned";
      chord.append(empty);
    } else {
      parts.forEach((part, index) => {
        if (index) {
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
    recordLabel.textContent = "Record shortcut";
    status.textContent = message;
    hint.textContent =
      "Choose Record, then press a key combination. Esc cancels; Backspace clears.";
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
    hint.textContent =
      "Press a key combination now. Esc cancels; Backspace clears.";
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

  clear.addEventListener("click", clearShortcut, { signal: controller.signal });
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
