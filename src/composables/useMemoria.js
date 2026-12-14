import { ref } from 'vue'

const memoria = ref(0)

export function useMemoria() {
  function limpiar() {
    memoria.value = 0
  }

  function guardar(valor) {
    memoria.value = valor
  }

  function sumar(valor) {
    memoria.value = memoria.value + valor
  }

  function restar(valor) {
    memoria.value = memoria.value - valor
  }

  return { memoria, limpiar, guardar, sumar, restar }
}
