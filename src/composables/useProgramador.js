import { ref, computed } from 'vue'
import {
  BASES,
  TAMANOS,
  ajustar,
  conSigno,
  mostrar,
  digitoValido,
  anadirDigito,
  quitarDigito,
  operar,
  operarUno,
  invertirBit,
} from '../lib/programador.js'
import { useHistorial } from './useHistorial.js'

const valor = ref(0n)
const acumulado = ref(0n)
const pendiente = ref('')
const base = ref(10)
const bits = ref(32)
const nuevoNumero = ref(false)
const error = ref('')

const OPERACIONES_DOS = ['+', '-', '*', '/', 'mod', 'AND', 'OR', 'XOR', 'NAND', 'NOR', '<<', '>>']
const OPERACIONES_UNA = ['NOT', 'NEG', 'ROL', 'ROR']

export function useProgramador() {
  const historial = useHistorial()

  const filas = computed(() => {
    const lista = []
    for (const b of BASES) {
      lista.push({ nombre: b.nombre, base: b.base, texto: mostrar(valor.value, b.base, bits.value) })
    }
    return lista
  })

  const textoValor = computed(() => mostrar(valor.value, base.value, bits.value))

  const textoOperacion = computed(() => {
    if (!pendiente.value) return ''
    return mostrar(acumulado.value, base.value, bits.value) + ' ' + pendiente.value
  })

  const nombreBase = computed(() => BASES.find((b) => b.base === base.value).nombre)
  const nombreTamano = computed(() => TAMANOS.find((t) => t.bits === bits.value).nombre)

  const gruposBits = computed(() => {
    const grupos = []
    for (let alto = bits.value - 1; alto >= 0; alto -= 4) {
      const grupo = []
      for (let pos = alto; pos > alto - 4; pos--) {
        const bit = (valor.value >> BigInt(pos)) & 1n
        grupo.push({ posicion: pos, bit: Number(bit) })
      }
      grupos.push(grupo)
    }
    return grupos
  })

  function pulsarDigito(digito) {
    if (!digitoValido(digito, base.value)) return
    error.value = ''
    if (nuevoNumero.value) {
      valor.value = 0n
      nuevoNumero.value = false
    }
    valor.value = anadirDigito(valor.value, digito, base.value, bits.value)
  }

  function pulsarOperacion(op) {
    error.value = ''
    if (pendiente.value && !nuevoNumero.value) {
      try {
        valor.value = operar(acumulado.value, valor.value, pendiente.value, bits.value)
      } catch (e) {
        error.value = e.message
        return
      }
    }
    acumulado.value = valor.value
    pendiente.value = op
    nuevoNumero.value = true
  }

  function pulsarOperacionUna(op) {
    error.value = ''
    valor.value = operarUno(valor.value, op, bits.value)
    nuevoNumero.value = true
  }

  function igual() {
    if (!pendiente.value) return
    error.value = ''
    const texto =
      mostrar(acumulado.value, base.value, bits.value) +
      ' ' + pendiente.value + ' ' +
      mostrar(valor.value, base.value, bits.value)
    try {
      valor.value = operar(acumulado.value, valor.value, pendiente.value, bits.value)
    } catch (e) {
      error.value = e.message
      return
    }
    historial.agregar(texto + ' (' + nombreBase.value + ')', textoValor.value, valorDecimal())
    pendiente.value = ''
    nuevoNumero.value = true
  }

  function borrar() {
    valor.value = 0n
    acumulado.value = 0n
    pendiente.value = ''
    nuevoNumero.value = false
    error.value = ''
  }

  function retroceso() {
    error.value = ''
    valor.value = quitarDigito(valor.value, base.value)
  }

  function elegirBase(nueva) {
    base.value = nueva
    nuevoNumero.value = true
  }

  function elegirTamano(nuevos) {
    bits.value = nuevos
    valor.value = ajustar(valor.value, nuevos)
    acumulado.value = ajustar(acumulado.value, nuevos)
  }

  function cambiarBit(posicion) {
    valor.value = invertirBit(valor.value, posicion)
  }

  function valorDecimal() {
    return Number(conSigno(valor.value, bits.value))
  }

  function ponerValor(n) {
    valor.value = ajustar(BigInt(Math.trunc(n)), bits.value)
    nuevoNumero.value = true
  }

  function tecla(t) {
    if (t === '=') igual()
    else if (t === 'CLR') borrar()
    else if (t === 'DEL') retroceso()
    else if (OPERACIONES_DOS.includes(t)) pulsarOperacion(t)
    else if (OPERACIONES_UNA.includes(t)) pulsarOperacionUna(t)
    else pulsarDigito(t)
  }

  return {
    valor,
    base,
    bits,
    error,
    filas,
    textoValor,
    textoOperacion,
    nombreBase,
    nombreTamano,
    gruposBits,
    tecla,
    elegirBase,
    elegirTamano,
    cambiarBit,
    valorDecimal,
    ponerValor,
  }
}
