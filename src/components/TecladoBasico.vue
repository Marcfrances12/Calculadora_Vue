<script setup>
import BotonCalc from './BotonCalc.vue'

const emit = defineEmits(['tecla'])

const teclas = [
  { etiqueta: 'C', valor: 'C', tipo: 'borrar' },
  { etiqueta: '⌫', valor: 'DEL', tipo: 'borrar' },
  { etiqueta: '±', valor: 'NEG', tipo: 'funcion' },
  { etiqueta: '÷', valor: '/', tipo: 'operador' },
  { etiqueta: '7', valor: '7', tipo: 'numero' },
  { etiqueta: '8', valor: '8', tipo: 'numero' },
  { etiqueta: '9', valor: '9', tipo: 'numero' },
  { etiqueta: '×', valor: '*', tipo: 'operador' },
  { etiqueta: '4', valor: '4', tipo: 'numero' },
  { etiqueta: '5', valor: '5', tipo: 'numero' },
  { etiqueta: '6', valor: '6', tipo: 'numero' },
  { etiqueta: '−', valor: '-', tipo: 'operador' },
  { etiqueta: '1', valor: '1', tipo: 'numero' },
  { etiqueta: '2', valor: '2', tipo: 'numero' },
  { etiqueta: '3', valor: '3', tipo: 'numero' },
  { etiqueta: '+', valor: '+', tipo: 'operador' },
  { etiqueta: '%', valor: '%', tipo: 'funcion' },
  { etiqueta: '0', valor: '0', tipo: 'numero' },
  { etiqueta: '.', valor: '.', tipo: 'numero' },
  { etiqueta: '=', valor: '=', tipo: 'igual' },
]
</script>

<template>
  <div class="grid grid-cols-4 gap-3">
    <BotonCalc
      v-for="t in teclas"
      :key="t.valor"
      :etiqueta="t.etiqueta"
      :tipo="t.tipo"
      @pulsar="emit('tecla', t.valor)"
    />
  </div>
</template>
