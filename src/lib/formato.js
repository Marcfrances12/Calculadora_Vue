const SIMBOLOS_PANTALLA = {
  '*': '×',
  '/': '÷',
  '-': '−',
}

const patronSimbolos = new RegExp(
  Object.keys(SIMBOLOS_PANTALLA)
    .sort((a, b) => b.length - a.length)
    .map((s) => s.replace(/[.*+?^${}()|[\]\\/-]/g, '\\$&'))
    .join('|'),
  'g',
)

export function aPantalla(expresion) {
  return expresion.replace(patronSimbolos, (s) => SIMBOLOS_PANTALLA[s])
}

export function formatearNumero(n) {
  if (Math.abs(n) < 1e-12) return '0'
  return String(Number(n.toPrecision(12)))
}
