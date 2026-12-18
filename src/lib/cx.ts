export const cx = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(' ')
export const money = (n: number, currency = '') => `${currency ? currency + ' ' : ''}${n.toLocaleString('en-US')}`
