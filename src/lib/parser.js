function esDigito(c) {
  return c >= '0' && c <= '9'
}

function esLetra(c) {
  return (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z')
}

const ALIAS_OPERADORES = { '×': '*', '÷': '/', '−': '-' }
const OPERADORES = '+-*/^!%(),'

const FUNCIONES = [
  'sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'sinh', 'cosh', 'tanh',
  'sqrt', 'cbrt', 'nroot', 'log', 'ln', 'log2', 'logb',
  'abs', 'floor', 'ceil', 'round', 'rand', 'nCr', 'nPr', 'mcd', 'mcm',
]
const DOS_ARGUMENTOS = ['nroot', 'logb', 'nCr', 'nPr', 'mcd', 'mcm']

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

function factorial(n) {
  if (!Number.isInteger(n) || n < 0) throw new Error('Factorial de un número no entero o negativo')
  if (n > 170) throw new Error('Resultado demasiado grande')
  let r = 1
  for (let k = 2; k <= n; k++) r *= k
  return r
}

function aRadianes(x, angulo) {
  if (angulo === 'DEG') return (x * Math.PI) / 180
  return x
}

function aGrados(x, angulo) {
  if (angulo === 'DEG') return (x * 180) / Math.PI
  return x
}

function comprobarLogaritmo(x) {
  if (x <= 0) throw new Error('Logaritmo de cero o de un número negativo')
}

function comprobarEntreMenosUnoYUno(x) {
  if (x < -1 || x > 1) throw new Error('El valor tiene que estar entre -1 y 1')
}

function raizN(x, n) {
  if (n === 0) throw new Error('El índice de la raíz no puede ser 0')
  if (x < 0) {
    if (Math.abs(n % 2) === 1) return -Math.pow(-x, 1 / n)
    throw new Error('Raíz par de un número negativo')
  }
  return Math.pow(x, 1 / n)
}

function comprobarNyR(n, r) {
  if (!Number.isInteger(n) || !Number.isInteger(r) || n < 0 || r < 0 || r > n) {
    throw new Error('n y r tienen que ser enteros con 0 ≤ r ≤ n')
  }
}

function mcd(a, b) {
  if (!Number.isInteger(a) || !Number.isInteger(b)) throw new Error('MCD y mcm solo con enteros')
  a = Math.abs(a)
  b = Math.abs(b)
  while (b !== 0) {
    const resto = a % b
    a = b
    b = resto
  }
  return a
}

function mcm(a, b) {
  if (a === 0 || b === 0) return 0
  return Math.abs(a * b) / mcd(a, b)
}

function llamarFuncion(nombre, args, angulo) {
  const x = args[0]
  const y = args[1]
  switch (nombre) {
    case 'sin':
      return Math.sin(aRadianes(x, angulo))
    case 'cos':
      return Math.cos(aRadianes(x, angulo))
    case 'tan':
      if (angulo === 'DEG' && Math.abs(x % 180) === 90) throw new Error('Tangente no definida')
      return Math.tan(aRadianes(x, angulo))
    case 'asin':
      comprobarEntreMenosUnoYUno(x)
      return aGrados(Math.asin(x), angulo)
    case 'acos':
      comprobarEntreMenosUnoYUno(x)
      return aGrados(Math.acos(x), angulo)
    case 'atan':
      return aGrados(Math.atan(x), angulo)
    case 'sinh':
      return Math.sinh(x)
    case 'cosh':
      return Math.cosh(x)
    case 'tanh':
      return Math.tanh(x)
    case 'sqrt':
      if (x < 0) throw new Error('Raíz cuadrada de un número negativo')
      return Math.sqrt(x)
    case 'cbrt':
      return Math.cbrt(x)
    case 'nroot':
      return raizN(x, y)
    case 'log':
      comprobarLogaritmo(x)
      return Math.log10(x)
    case 'ln':
      comprobarLogaritmo(x)
      return Math.log(x)
    case 'log2':
      comprobarLogaritmo(x)
      return Math.log2(x)
    case 'logb':
      comprobarLogaritmo(x)
      if (y <= 0 || y === 1) throw new Error('La base del logaritmo no es válida')
      return Math.log(x) / Math.log(y)
    case 'abs':
      return Math.abs(x)
    case 'floor':
      return Math.floor(x)
    case 'ceil':
      return Math.ceil(x)
    case 'round':
      return Math.round(x)
    case 'rand':
      return Math.random()
    case 'nCr':
      comprobarNyR(x, y)
      return factorial(x) / (factorial(y) * factorial(x - y))
    case 'nPr':
      comprobarNyR(x, y)
      return factorial(x) / factorial(x - y)
    case 'mcd':
      return mcd(x, y)
    case 'mcm':
      return mcm(x, y)
  }
  throw new Error(`Función desconocida: ${nombre}`)
}

function cuantosArgumentos(nombre) {
  if (nombre === 'rand') return 0
  if (DOS_ARGUMENTOS.includes(nombre)) return 2
  return 1
}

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

  esMod() {
    return this.actual?.tipo === 'nombre' && this.actual.valor === 'mod'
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
      if (op === '+') valor = valor + derecha
      else valor = valor - derecha
    }
    return valor
  }

  hayMultiplicacionImplicita() {
    if (!this.actual) return false
    if (this.actual.tipo === 'numero') return true
    if (this.actual.tipo === 'nombre') return !this.esMod()
    return this.esOp('(')
  }

  termino() {
    let valor = this.unario()
    while (true) {
      if (this.esOp('*')) {
        this.avanzar()
        valor = valor * this.unario()
      } else if (this.esOp('/')) {
        this.avanzar()
        const divisor = this.unario()
        if (divisor === 0) throw new Error('División entre cero')
        valor = valor / divisor
      } else if (this.esMod()) {
        this.avanzar()
        const divisor = this.unario()
        if (divisor === 0) throw new Error('División entre cero')
        valor = valor % divisor
      } else if (this.hayMultiplicacionImplicita()) {
        valor = valor * this.unario()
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
      if (op === '!') valor = factorial(valor)
      else valor = valor / 100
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

    if (t.tipo === 'nombre') {
      if (t.valor === 'pi') return Math.PI
      if (t.valor === 'e') return Math.E
      if (t.valor === 'Ans' || t.valor === 'ans') return this.opciones.ans
      if (!FUNCIONES.includes(t.valor)) throw new Error(`Función desconocida: ${t.valor}`)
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
      const necesita = cuantosArgumentos(t.valor)
      if (args.length !== necesita) {
        throw new Error(`${t.valor} necesita ${necesita} argumento(s)`)
      }
      return llamarFuncion(t.valor, args, this.opciones.angulo)
    }

    throw new Error(`No se esperaba «${t.valor}»`)
  }

  cerrarParentesis() {
    if (!this.actual) throw new Error('Paréntesis sin cerrar')
    if (!this.esOp(')')) throw new Error(`Se esperaba «)» y llegó «${this.actual.valor}»`)
    this.avanzar()
  }
}

export function evaluar(texto, opciones = {}) {
  const op = {
    angulo: opciones.angulo ?? 'RAD',
    ans: opciones.ans ?? 0,
  }
  const tokens = tokenizar(String(texto))
  if (tokens.length === 0) throw new Error('Expresión incompleta')
  const analizador = new Analizador(tokens, op)
  const valor = analizador.expresion()
  if (analizador.actual) {
    const sobra = analizador.actual.valor
    if (sobra === ')') throw new Error('Paréntesis de cierre sin abrir')
    throw new Error(`No se esperaba «${sobra}»`)
  }
  if (!Number.isFinite(valor)) throw new Error('Resultado fuera de rango')
  return valor
}
