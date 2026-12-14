import { ref, computed } from 'vue'
import { evaluar } from '../lib/parser.js'
import { formatearNumero, aPantalla } from '../lib/formato.js'
import { useHistorial } from './useHistorial.js'

function empiezaConOperador(texto) {
  return '+-*/^!%'.includes(texto[0]) || texto === ' mod '
}

const PALABRAS = [
  'asin(', 'acos(', 'atan(', 'sinh(', 'cosh(', 'tanh(', 'sin(', 'cos(', 'tan(',
  'sqrt(', 'cbrt(', 'nroot(', 'log2(', 'logb(', 'log(', 'ln(',
  'abs(', 'floor(', 'ceil(', 'round(', 'rand()', 'nCr(', 'nPr(', 'mcd(', 'mcm(',
  ' mod ', 'Ans',
]

function cerrarParentesis(texto) {
  let abiertos = 0
  for (const c of texto) {
    if (c === '(') abiertos++
    if (c === ')') abiertos--
  }
  return texto + ')'.repeat(Math.max(abiertos, 0))
}

export function useCalculadora() {
  const historial = useHistorial()
  const expresion = ref('')
  const ans = ref(0)
  const resultado = ref('')
  const error = ref('')
  const recienCalculado = ref(false)
  const ultimaExpresion = ref('')
  const angulo = ref('DEG')

  function opciones() {
    return { angulo: angulo.value, ans: ans.value }
  }

  const vistaPrevia = computed(() => {
    if (!expresion.value) return ''
    try {
      return formatearNumero(evaluar(expresion.value, opciones()))
    } catch {
      return ''
    }
  })

  function ansComoTexto() {
    const t = formatearNumero(ans.value)
    if (ans.value < 0) return `(${t})`
    return t
  }

  function pulsar(texto) {
    error.value = ''
    if (recienCalculado.value) {
      if (empiezaConOperador(texto)) expresion.value = ansComoTexto()
      else expresion.value = ''
      recienCalculado.value = false
    }
    expresion.value += texto
  }

  function borrar() {
    expresion.value = ''
    resultado.value = ''
    error.value = ''
    recienCalculado.value = false
  }

  function retroceso() {
    error.value = ''
    if (recienCalculado.value) return borrar()

    const e = expresion.value
    for (const palabra of PALABRAS) {
      if (e.endsWith(palabra)) {
        expresion.value = e.slice(0, -palabra.length)
        return
      }
    }
    expresion.value = e.slice(0, -1)
  }

  function cambiarSigno() {
    error.value = ''
    if (recienCalculado.value) {
      expresion.value = ansComoTexto()
      recienCalculado.value = false
    }
    const e = expresion.value
    if (/\(-[\d.]+\)$/.test(e)) {
      expresion.value = e.replace(/\(-([\d.]+)\)$/, '$1')
    } else if (/[\d.]+$/.test(e)) {
      expresion.value = e.replace(/([\d.]+)$/, '(-$1)')
    }
  }

  function calcular() {
    if (!expresion.value || recienCalculado.value) return
    try {
      const completa = cerrarParentesis(expresion.value)
      const valor = evaluar(completa, opciones())
      ans.value = valor
      resultado.value = formatearNumero(valor)
      ultimaExpresion.value = completa
      expresion.value = completa
      recienCalculado.value = true
      error.value = ''
      historial.agregar(aPantalla(completa), resultado.value, valor)
    } catch (e) {
      error.value = e.message
    }
  }

  function valorActual() {
    if (recienCalculado.value) return ans.value
    if (!expresion.value) return 0
    try {
      return evaluar(cerrarParentesis(expresion.value), opciones())
    } catch {
      return 0
    }
  }

  function insertarNumero(n) {
    const texto = formatearNumero(n)
    if (n < 0) pulsar(`(${texto})`)
    else pulsar(texto)
  }

  function cambiarAngulo() {
    if (angulo.value === 'DEG') angulo.value = 'RAD'
    else angulo.value = 'DEG'
  }

  function tecla(valor) {
    if (valor === 'C') borrar()
    else if (valor === 'DEL') retroceso()
    else if (valor === 'NEG') cambiarSigno()
    else if (valor === '=') calcular()
    else if (valor === 'ANGULO') cambiarAngulo()
    else pulsar(valor)
  }

  return {
    expresion,
    ans,
    resultado,
    error,
    recienCalculado,
    ultimaExpresion,
    angulo,
    vistaPrevia,
    pulsar,
    borrar,
    retroceso,
    cambiarSigno,
    calcular,
    cambiarAngulo,
    valorActual,
    insertarNumero,
    tecla,
  }
}
