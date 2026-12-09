// Analizador de expresiones propio (sin eval ni new Function).
// Fase 1: tokenizar. Fase 2: descenso recursivo, un nivel por prioridad:
//   expresion → termino → unario → potencia → postfijo → primario

const esDigito = (c) => c >= '0' && c <= '9'
const esLetra = (c) => /[a-zA-Z]/.test(c)

// Símbolos de pantalla que también aceptamos como operadores
const ALIAS_OPERADORES = { '×': '*', '÷': '/', '−': '-' }
const OPERADORES = '+-*/^!%(),'

// ---------- Fase 1: tokenizar ----------
export function tokenizar(texto) {
  const tokens = []
  let i = 0
  while (i < texto.length) {
    const c = texto[i]

    if (c === ' ') {
      i++
      continue
    }

    // Números: 12, 3.5, .5, 1e-7, 2E5
    if (esDigito(c) || (c === '.' && esDigito(texto[i + 1] ?? ''))) {
      let j = i
      while (j < texto.length && esDigito(texto[j])) j++
      if (texto[j] === '.') {
        j++
        while (j < texto.length && esDigito(texto[j])) j++
      }
      // Exponente solo si detrás de la e viene un dígito (o signo y dígito)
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

    // Nombres de funciones y constantes: sin, log2, nCr, Ans, pi
    if (esLetra(c)) {
      let j = i
      while (j < texto.length && (esLetra(texto[j]) || esDigito(texto[j]))) j++
      tokens.push({ tipo: 'nombre', valor: texto.slice(i, j) })
      i = j
      continue
    }

    if (c === 'π') {
      tokens.push({ tipo: 'nombre', valor: 'pi' })
      i++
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

// ---------- Utilidades matemáticas ----------
const aRadianes = (x, op) => (op.angulo === 'DEG' ? (x * Math.PI) / 180 : x)

function factorial(n) {
  if (!Number.isInteger(n) || n < 0) throw new Error('Factorial de un número no entero o negativo')
  if (n > 170) throw new Error('Resultado demasiado grande')
  let r = 1
  for (let k = 2; k <= n; k++) r *= k
  return r
}

function logaritmo(x, fn) {
  if (x <= 0) throw new Error('Logaritmo de cero o de un número negativo')
  return fn(x)
}

// Funciones disponibles: número de argumentos y cálculo
const FUNCIONES = {
  sqrt: {
    args: 1,
    fn: (x) => {
      if (x < 0) throw new Error('Raíz cuadrada de un número negativo')
      return Math.sqrt(x)
    },
  },
  sin: { args: 1, fn: (x, op) => Math.sin(aRadianes(x, op)) },
  cos: { args: 1, fn: (x, op) => Math.cos(aRadianes(x, op)) },
  tan: { args: 1, fn: (x, op) => Math.tan(aRadianes(x, op)) },
  log: { args: 1, fn: (x) => logaritmo(x, Math.log10) },
  ln: { args: 1, fn: (x) => logaritmo(x, Math.log) },
  abs: { args: 1, fn: (x) => Math.abs(x) },
}

const CONSTANTES = {
  pi: () => Math.PI,
  e: () => Math.E,
  ans: (op) => op.ans ?? 0,
}

// ---------- Fase 2: análisis por descenso recursivo ----------
class Analizador {
  constructor(tokens, opciones) {
    this.tokens = tokens
    this.pos = 0
    this.opciones = opciones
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

  // expresion: sumas y restas
  expresion() {
    let valor = this.termino()
    while (this.esOp('+') || this.esOp('-')) {
      const op = this.avanzar().valor
      const derecha = this.termino()
      valor = op === '+' ? valor + derecha : valor - derecha
    }
    return valor
  }

  // ¿Empieza aquí un factor sin operador delante? (2π, 2(3+4), 3sin(30))
  hayMultiplicacionImplicita() {
    const t = this.actual
    if (!t) return false
    if (t.tipo === 'numero') return true
    if (t.tipo === 'nombre') return t.valor.toLowerCase() !== 'mod'
    return t.tipo === 'op' && t.valor === '('
  }

  // termino: productos, divisiones, mod y multiplicación implícita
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
      } else if (this.actual?.tipo === 'nombre' && this.actual.valor.toLowerCase() === 'mod') {
        this.avanzar()
        const divisor = this.unario()
        if (divisor === 0) throw new Error('División entre cero')
        valor = valor % divisor
      } else if (this.hayMultiplicacionImplicita()) {
        valor *= this.unario()
      } else {
        return valor
      }
    }
  }

  // unario: signo delante. Llama a potencia, por eso -2^2 = -(2^2) = -4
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

  // potencia: ^ asociativa por la derecha (2^3^2 = 2^9 = 512)
  potencia() {
    const base = this.postfijo()
    if (this.esOp('^')) {
      this.avanzar()
      const exponente = this.unario() // unario → potencia: recursión por la derecha
      const r = Math.pow(base, exponente)
      if (Number.isNaN(r)) throw new Error('Potencia no definida en los reales')
      return r
    }
    return base
  }

  // postfijo: factorial y porcentaje
  postfijo() {
    let valor = this.primario()
    while (this.esOp('!') || this.esOp('%')) {
      const op = this.avanzar().valor
      valor = op === '!' ? factorial(valor) : valor / 100
    }
    return valor
  }

  // primario: número, constante, función(args) o (expresión)
  primario() {
    const t = this.avanzar()

    if (t.tipo === 'numero') return t.valor

    if (t.tipo === 'op' && t.valor === '(') {
      const valor = this.expresion()
      this.cerrarParentesis()
      return valor
    }

    if (t.tipo === 'nombre') {
      const nombre = t.valor.toLowerCase()
      if (nombre in CONSTANTES) return CONSTANTES[nombre](this.opciones)
      const funcion = FUNCIONES[t.valor] ?? FUNCIONES[nombre]
      if (!funcion) throw new Error(`Función desconocida: ${t.valor}`)
      if (!this.esOp('(')) throw new Error(`Falta el paréntesis después de ${t.valor}`)
      this.avanzar()
      const args = []
      if (!this.esOp(')')) {
        args.push(this.expresion())
        while (this.esOp(',')) {
          this.avanzar()
          args.push(this.expresion())
        }
      }
      this.cerrarParentesis()
      if (args.length !== funcion.args) {
        const plural = funcion.args === 1 ? 'argumento' : 'argumentos'
        throw new Error(`${t.valor} necesita ${funcion.args} ${plural}`)
      }
      return funcion.fn(...args, this.opciones)
    }

    throw new Error(`No se esperaba «${t.valor}»`)
  }

  cerrarParentesis() {
    if (!this.actual) throw new Error('Paréntesis sin cerrar')
    if (!this.esOp(')')) throw new Error(`Se esperaba «)» y llegó «${this.actual.valor}»`)
    this.avanzar()
  }
}

/**
 * Evalúa una expresión matemática.
 * @param {string} texto  p. ej. "2+3*sin(30)"
 * @param {{ angulo?: 'DEG'|'RAD', ans?: number }} opciones
 * @returns {number}
 */
export function evaluar(texto, opciones = {}) {
  const op = { angulo: 'RAD', ans: 0, ...opciones }
  const tokens = tokenizar(String(texto))
  if (tokens.length === 0) throw new Error('Expresión incompleta')
  const analizador = new Analizador(tokens, op)
  const valor = analizador.expresion()
  if (analizador.actual) {
    const sobra = analizador.actual.valor
    throw new Error(sobra === ')' ? 'Paréntesis de cierre sin abrir' : `No se esperaba «${sobra}»`)
  }
  if (!Number.isFinite(valor)) throw new Error('Resultado fuera de rango')
  return valor
}
