const esDigito = (c) => c >= '0' && c <= '9'

const ALIAS_OPERADORES = { '×': '*', '÷': '/', '−': '-' }
const OPERADORES = '+-*/^!%()'

export function tokenizar(texto) {
  const tokens = []
  let i = 0
  while (i < texto.length) {
    const c = texto[i]

    if (c === ' ') {
      i++
      continue
    }

    if (esDigito(c) || (c === '.' && esDigito(texto[i + 1] ?? ''))) {
      let j = i
      while (j < texto.length && esDigito(texto[j])) j++
      if (texto[j] === '.') {
        j++
        while (j < texto.length && esDigito(texto[j])) j++
      }
      if (texto[j] === 'e' || texto[j] === 'E') {
        let k = j + 1
        if (texto[k] === '+' || texto[k] === '-') k++
        if (esDigito(texto[k] ?? '')) {
          j = k
          while (j < texto.length && esDigito(texto[j])) j++
        }
      }
      const fragmento = texto.slice(i, j)
      if (fragmento.split('.').length > 2) throw new Error(`Número mal escrito: ${fragmento}`)
      tokens.push({ tipo: 'numero', valor: Number(fragmento) })
      i = j
      continue
    }

    const op = ALIAS_OPERADORES[c] ?? c
    if (OPERADORES.includes(op)) {
      tokens.push({ tipo: 'op', valor: op })
      i++
      continue
    }

    throw new Error(`Carácter no válido: «${c}»`)
  }
  return tokens
}

function factorial(n) {
  if (!Number.isInteger(n) || n < 0) throw new Error('Factorial de un número no entero o negativo')
  if (n > 170) throw new Error('Resultado demasiado grande')
  let r = 1
  for (let k = 2; k <= n; k++) r *= k
  return r
}

class Analizador {
  constructor(tokens) {
    this.tokens = tokens
    this.pos = 0
  }

  get actual() {
    return this.tokens[this.pos]
  }

  esOp(valor) {
    return this.actual?.tipo === 'op' && this.actual.valor === valor
  }

  avanzar() {
    if (!this.actual) throw new Error('Expresión incompleta')
    return this.tokens[this.pos++]
  }

  expresion() {
    let valor = this.termino()
    while (this.esOp('+') || this.esOp('-')) {
      const op = this.avanzar().valor
      const derecha = this.termino()
      valor = op === '+' ? valor + derecha : valor - derecha
    }
    return valor
  }

  hayMultiplicacionImplicita() {
    return this.actual?.tipo === 'numero' || this.esOp('(')
  }

  termino() {
    let valor = this.unario()
    for (;;) {
      if (this.esOp('*')) {
        this.avanzar()
        valor *= this.unario()
      } else if (this.esOp('/')) {
        this.avanzar()
        const divisor = this.unario()
        if (divisor === 0) throw new Error('División entre cero')
        valor /= divisor
      } else if (this.hayMultiplicacionImplicita()) {
        valor *= this.unario()
      } else {
        return valor
      }
    }
  }

  unario() {
    if (this.esOp('-')) {
      this.avanzar()
      return -this.unario()
    }
    if (this.esOp('+')) {
      this.avanzar()
      return this.unario()
    }
    return this.potencia()
  }

  potencia() {
    const base = this.postfijo()
    if (this.esOp('^')) {
      this.avanzar()
      const exponente = this.unario()
      const r = Math.pow(base, exponente)
      if (Number.isNaN(r)) throw new Error('Potencia no definida en los reales')
      return r
    }
    return base
  }

  postfijo() {
    let valor = this.primario()
    while (this.esOp('!') || this.esOp('%')) {
      const op = this.avanzar().valor
      valor = op === '!' ? factorial(valor) : valor / 100
    }
    return valor
  }

  primario() {
    const t = this.avanzar()

    if (t.tipo === 'numero') return t.valor

    if (t.tipo === 'op' && t.valor === '(') {
      const valor = this.expresion()
      this.cerrarParentesis()
      return valor
    }

    throw new Error(`No se esperaba «${t.valor}»`)
  }

  cerrarParentesis() {
    if (!this.actual) throw new Error('Paréntesis sin cerrar')
    if (!this.esOp(')')) throw new Error(`Se esperaba «)» y llegó «${this.actual.valor}»`)
    this.avanzar()
  }
}

export function evaluar(texto) {
  const tokens = tokenizar(String(texto))
  if (tokens.length === 0) throw new Error('Expresión incompleta')
  const analizador = new Analizador(tokens)
  const valor = analizador.expresion()
  if (analizador.actual) {
    const sobra = analizador.actual.valor
    throw new Error(sobra === ')' ? 'Paréntesis de cierre sin abrir' : `No se esperaba «${sobra}»`)
  }
  if (!Number.isFinite(valor)) throw new Error('Resultado fuera de rango')
  return valor
}
