// Funciones puras de presentación (sin Vue)

// Lo que se guarda en la expresión → lo que se ve en pantalla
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
  return String(n)
}
