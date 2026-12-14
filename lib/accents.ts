export interface Accent {
  badge: string
  bar: string
  button: string
  border: string
  text: string
}

const green: Accent = {
  badge: 'bg-brand-green-light text-brand-green-dark',
  bar: 'bg-brand-green',
  button: 'bg-brand-green text-white hover:bg-brand-green-dark',
  border: 'border-brand-green',
  text: 'text-brand-green-dark',
}

const purple: Accent = {
  badge: 'bg-brand-purple-light text-brand-purple-dark',
  bar: 'bg-brand-purple',
  button: 'bg-brand-purple text-white hover:bg-brand-purple-dark',
  border: 'border-brand-purple',
  text: 'text-brand-purple-dark',
}

const yellow: Accent = {
  badge: 'bg-brand-yellow-light text-brand-yellow-dark',
  bar: 'bg-brand-yellow',
  button: 'bg-brand-yellow text-slate-900 hover:bg-brand-yellow-dark hover:text-white',
  border: 'border-brand-yellow',
  text: 'text-brand-yellow-dark',
}

const blue: Accent = {
  badge: 'bg-brand-blue-light text-brand-blue-dark',
  bar: 'bg-brand-blue',
  button: 'bg-brand-blue text-white hover:bg-brand-blue-dark',
  border: 'border-brand-blue',
  text: 'text-brand-blue-dark',
}

// Brand order: green, purple, yellow, blue
const ACCENTS: Accent[] = [green, purple, yellow, blue]

export function getAccent(index: number): Accent {
  const safeIndex = ((index % ACCENTS.length) + ACCENTS.length) % ACCENTS.length
  return ACCENTS[safeIndex] ?? green
}