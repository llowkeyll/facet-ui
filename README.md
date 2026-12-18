# Facet UI

A local playground for 178 standalone TypeScript components. Try the interaction, adjust the colors, and copy a complete file into your project.

![Facet component gallery](docs/gallery.png)

## Run locally

Use Node.js 24 and npm.

```sh
git clone https://github.com/llowkeyll/facet-ui.git
cd facet-ui
npm ci
npm run dev -- --host 127.0.0.1
```

Open [Facet on localhost](http://127.0.0.1:5180). Vite prints a different port if 5180 is already in use.

## Deploy to GitHub Pages

The workflow in `.github/workflows/pages.yml` builds and deploys the site whenever changes are pushed to `main`, or when started manually from the Actions tab. In the repository's **Settings → Pages**, set the build and deployment source to **GitHub Actions**. The project site is published at `https://llowkeyll.github.io/facet-ui/`.

## Explore

- Press **Ctrl K** or **âŒ˜ K** to search. Filter by category, sort by name, or switch to a list.
- Interact with a component in place. Select the title, background, or code icon to open its editor.
- Edit TypeScript or choose a color swatch on desktop. The preview updates automatically. Use the sun or moon to preview another theme.
- Copy the current draft or download a `.ts` file. Reset restores the original. Saved items, recent history, and drafts live in this browser on this origin. The gallery shows the original demos.

![Live TypeScript editor and preview](docs/editor.png)

## Use a component

Each [component](components/) exports a `mount` function and contains its own markup, styles, icons, and event handlers. Place a `<div id="example"></div>` in your page and import the downloaded file in a TypeScript project.

```ts
import { mount } from './shortcut-recorder'

const host = document.querySelector<HTMLElement>('#example')!
host.dataset.theme = 'dark'
mount(host, {
  defaultShortcut: 'Ctrl + K',
  onChange: (shortcut) => console.log(shortcut ?? 'Shortcut cleared'),
})
```

`Shortcut Recorder` captures modifier and key combinations for a named action inside a centered, responsive glass panel. Its dotted canvas leaves a 48px favorite-button clearance at the top right. Escape cancels recording; Backspace or Clear removes the binding; Reset restores the default. Set `label`, `defaultShortcut`, or `accent` through its typed `Props` interface, and use `onChange` to receive the new chord or `null`.

`Inline Rename` turns a file name into an editable row. Select the row to start editing; Enter or the check button saves, Escape or the cancel button restores the previous name. Blank names shake the field and are rejected, and a live counter tracks the `maxLength` limit. Set `value`, `maxLength`, or `accent` through its typed `Props` interface, and use `onChange` to receive each saved name.

Set `host.dataset.theme` to `light` to switch themes. The component uses a shadow root to keep its CSS local. Retain the [Lucide license notices](LUCIDE-LICENSE) when redistributing icons.

The examples use local state and illustrative data. Connect your own services for uploads, subscriptions, billing, persistence, and other backend actions. The mini player synthesizes audio in the browser. Use trusted code in the editor. Its sandbox blocks network requests, but an infinite loop can still stall the tab.

## Library

| Controls | Layout | Display | States |
| --- | --- | --- | --- |
| [Buttons](components/buttons) | [Headers](components/headers) | [Cards](components/cards) | [Feedback](components/feedback) |
| [Inputs](components/inputs) | [Footers](components/footers) | [Media](components/media) | [Overlays](components/overlays) |
| [Toggles](components/toggles) | [Navigation](components/navigation) | [Data display](components/data-display) | [Loaders](components/loaders) |

New modules starting with Flux Launch accept optional typed props, including an `onChange` callback. Inspect the exported `Props` interface in each file for its event type.

## Develop

Add a TypeScript module under `components/<category>/` and register its name, unique ID, category, and path in [catalog.json](catalog.json). The gallery and source viewer both read that file.

```sh
npm run build
npm test
npm run preview
```

The build checks strict TypeScript and generates a static site in `dist/`. Tests use a local installation of Google Chrome via Playwright Core and start a temporary preview server. They check the gallery in both themes, exported modules, editing, copying, draft persistence, and mobile navigation.
