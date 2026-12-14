import { ref } from 'vue'

const operaciones = ref([])

export function useHistorial() {
  function agregar(expresion, resultado, numero) {
    operaciones.value.unshift({ expresion, resultado, numero })
    if (operaciones.value.length > 50) operaciones.value.pop()
  }

  function borrarTodo() {
    operaciones.value = []
  }

  return { operaciones, agregar, borrarTodo }
}
