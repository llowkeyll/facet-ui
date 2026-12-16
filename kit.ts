import {
  MousePointerClick,
  PanelsTopLeft,
  PanelTop,
  TextCursorInput,
  ToggleRight,
  MessageSquareText,
  ChartNoAxesCombined,
  PlayCircle,
  PanelTopDashed,
  PanelBottomDashed,
  Layers,
  Loader,
  Sun,
  Moon,
  ArrowUpRight,
  Menu,
  ChevronRight,
  Search,
  ArrowDownUp,
  ChevronDown,
  LayoutGrid,
  List,
  History,
  Bookmark,
  CodeXml,
  Copy,
  Box,
  RotateCcw,
  X,
  Download,
} from 'lucide'
const icons = {
  MousePointerClick,
  PanelsTopLeft,
  PanelTop,
  TextCursorInput,
  ToggleRight,
  MessageSquareText,
  ChartNoAxesCombined,
  PlayCircle,
  PanelTopDashed,
  PanelBottomDashed,
  Layers,
  Loader,
  Sun,
  Moon,
  ArrowUpRight,
  Menu,
  ChevronRight,
  Search,
  ArrowDownUp,
  ChevronDown,
  LayoutGrid,
  List,
  History,
  Bookmark,
  CodeXml,
  Copy,
  Box,
  RotateCcw,
  X,
  Download,
}
export const cats = {
  Buttons: 'MousePointerClick',
  Cards: 'PanelsTopLeft',
  Navigation: 'PanelTop',
  Inputs: 'TextCursorInput',
  Toggles: 'ToggleRight',
  Feedback: 'MessageSquareText',
  'Data display': 'ChartNoAxesCombined',
  Media: 'PlayCircle',
  Headers: 'PanelTopDashed',
  Footers: 'PanelBottomDashed',
  Overlays: 'Layers',
  Loaders: 'Loader',
}
export type Category = keyof typeof cats
export function icon(name: string, size = 18) {
  const shape = (icons as any)[name]
  if (!shape || !Array.isArray(shape)) throw Error('Unknown icon ' + name)
  return (
    `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">` +
    shape
      .map(
        ([tag, attrs]: any) =>
          '<' +
          tag +
          ' ' +
          Object.entries(attrs)
            .map(([k, v]) => k + '="' + v + '"')
            .join(' ') +
          '/>',
      )
      .join('') +
    '</svg>'
  )
}
import entries from './catalog.json'
const modules = import.meta.glob<(host: HTMLElement) => void>('./components/*/*.ts', {
  eager: true,
  import: 'mount',
})
export const items = entries.map((x) => ({ ...x, mount: modules[x.path] }))
export type Item = (typeof items)[number]
export async function source(item: Item) {
  return (await import('./sources.ts')).sources[item.path]
}
