import { ref, computed } from 'vue'
import { evaluar } from '../lib/parser.js'
import { formatearNumero } from '../lib/formato.js'

const empiezaConOperador = (texto) => /^[+\-*/^!%]/.test(texto)

export function useCalculadora() {
  const expresion = ref('')
  const ans = ref(0)
  const resultado = ref('')
  const error = ref('')
  const recienCalculado = ref(false)
  const ultimaExpresion = ref('')

  const vistaPrevia = computed(() => {
    if (!expresion.value) return ''
    try {
      return formatearNumero(evaluar(expresion.value))
    } catch {
      return ''
    }
  })

  const ansComoTexto = () => {
    const t = formatearNumero(ans.value)
    return ans.value < 0 ? `(${t})` : t
  }

  function pulsar(texto) {
    error.value = ''
    if (recienCalculado.value) {
      expresion.value = empiezaConOperador(texto) ? ansComoTexto() : ''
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

    expresion.value = expresion.value.slice(0, -1)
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
      const valor = evaluar(expresion.value)
      ans.value = valor
      resultado.value = formatearNumero(valor)
      ultimaExpresion.value = expresion.value
      recienCalculado.value = true
      error.value = ''
    } catch (e) {
      error.value = e.message
    }
  }

  const acciones = {
    C: borrar,
    DEL: retroceso,
    NEG: cambiarSigno,
    '=': calcular,
  }

  function tecla(valor) {
    const accion = acciones[valor]
    if (accion) accion()
    else pulsar(valor)
  }

  return {
    expresion,
    ans,
    resultado,
    error,
    recienCalculado,
    ultimaExpresion,
    vistaPrevia,
    pulsar,
    borrar,
    retroceso,
    cambiarSigno,
    calcular,
    tecla,
  }
}
