// Design tokens, the single source for every shell. Web turns them into CSS variables
// (see cssVariables, injected by src/layouts/Base.astro); a mini program or native shell
// imports the same object. Every colour is from Radix Colors v3, light theme:
// https://www.radix-ui.com/colors . Blue is the brand hue, slate the neutral,
// red, amber and green the states. Text on a tinted background uses step 12.

export const palette = {
  'slate-1': '#fcfcfd',
  'slate-2': '#f9f9fb',
  'slate-3': '#f0f0f3',
  'slate-4': '#e8e8ec',
  'slate-6': '#d9d9e0',
  'slate-9': '#8b8d98',
  'slate-11': '#60646c',
  'slate-12': '#1c2024',
  'blue-3': '#e6f4fe',
  'blue-7': '#8ec8f6',
  'blue-9': '#0090ff',
  'blue-11': '#0d74ce',
  'blue-12': '#113264',
  'red-3': '#feebec',
  'red-11': '#ce2c31',
  'red-12': '#641723',
  'amber-3': '#fff7c2',
  'amber-9': '#ffc53d',
  'amber-11': '#ab6400',
  'amber-12': '#4f3422',
  'green-3': '#e6f6eb',
  'green-11': '#218358',
  'green-12': '#193b2d',
} as const;

/** Semantic names used by components. Values point into the palette or are literals. */
export const semantic = {
  'ink': 'var(--slate-12)',
  'muted': 'var(--slate-11)',
  'line': 'var(--slate-6)',
  'line-strong': 'var(--slate-9)',
  'bg': '#ffffff',
  'soft': 'var(--slate-2)',
  'hover': 'var(--slate-3)',
  'card': '#ffffff',
  'on-accent': '#ffffff',
  'navy': 'var(--blue-12)',
  'accent': 'var(--blue-11)',
  'accent-dark': 'var(--blue-12)',
  'gold': 'var(--amber-9)',
  'green': 'var(--green-12)',
  'green-line': 'var(--green-11)',
  'green-bg': 'var(--green-3)',
  'red': 'var(--red-11)',
  'red-text': 'var(--red-12)',
  'red-bg': 'var(--red-3)',
  'amber': 'var(--amber-12)',
  'amber-line': 'var(--amber-11)',
  'amber-bg': 'var(--amber-3)',
  'blue-bg': 'var(--blue-3)',
  'on-navy': 'var(--slate-4)',
  'on-navy-line': 'var(--blue-7)',
  'radius': '6px',
} as const;

export const font = "'Public Sans Variable', 'Public Sans', 'Source Sans 3', system-ui, -apple-system, 'Segoe UI', Roboto, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Noto Sans SC', sans-serif";

/** Resolves var(--x) references so native shells get plain values. */
export function resolved(): Record<string, string> {
  const all: Record<string, string> = { ...palette, ...semantic };
  const get = (v: string): string => v.replace(/var\(--([a-z0-9-]+)\)/g, (_, k) => get(all[k] ?? ''));
  return Object.fromEntries(Object.entries(all).map(([k, v]) => [k, get(v)]));
}

/** The tokens as a CSS :root block for the web shell. */
export const cssVariables = () =>
  `:root{${Object.entries({ ...palette, ...semantic }).map(([k, v]) => `--${k}:${v}`).join(';')};--font:${font};color-scheme:light}`;
