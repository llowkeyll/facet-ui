export const sources = import.meta.glob<string>('./components/*/*.ts', {
  eager: true,
  query: '?raw',
  import: 'default',
})
