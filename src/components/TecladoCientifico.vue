<script setup>
import BotonCalc from './BotonCalc.vue'

defineProps({
  angulo: { type: String, default: 'DEG' },
})

const emit = defineEmits(['tecla'])

const teclas = [
  { etiqueta: 'sin', valor: 'sin(', tipo: 'funcion' },
  { etiqueta: 'cos', valor: 'cos(', tipo: 'funcion' },
  { etiqueta: 'tan', valor: 'tan(', tipo: 'funcion' },
  { etiqueta: 'sin⁻¹', valor: 'asin(', tipo: 'funcion' },
  { etiqueta: 'cos⁻¹', valor: 'acos(', tipo: 'funcion' },
  { etiqueta: 'tan⁻¹', valor: 'atan(', tipo: 'funcion' },
  { etiqueta: 'sinh', valor: 'sinh(', tipo: 'funcion' },
  { etiqueta: 'cosh', valor: 'cosh(', tipo: 'funcion' },
  { etiqueta: 'tanh', valor: 'tanh(', tipo: 'funcion' },
  { etiqueta: 'DEG', valor: 'ANGULO', tipo: 'borrar' },

  { etiqueta: 'x²', valor: '^2', tipo: 'funcion' },
  { etiqueta: 'x³', valor: '^3', tipo: 'funcion' },
  { etiqueta: 'xʸ', valor: '^', tipo: 'operador' },
  { etiqueta: '√x', valor: 'sqrt(', tipo: 'funcion' },
  { etiqueta: '∛x', valor: 'cbrt(', tipo: 'funcion' },
  { etiqueta: 'ⁿ√x', valor: 'nroot(', tipo: 'funcion' },
  { etiqueta: '1/x', valor: '^(-1)', tipo: 'funcion' },
  { etiqueta: '10ˣ', valor: '10^(', tipo: 'funcion' },
  { etiqueta: 'eˣ', valor: 'e^(', tipo: 'funcion' },
  { etiqueta: 'log', valor: 'log(', tipo: 'funcion' },

  { etiqueta: 'ln', valor: 'ln(', tipo: 'funcion' },
  { etiqueta: 'log₂', valor: 'log2(', tipo: 'funcion' },
  { etiqueta: 'logb', valor: 'logb(', tipo: 'funcion' },
  { etiqueta: 'π', valor: 'π', tipo: 'numero' },
  { etiqueta: 'e', valor: 'e', tipo: 'numero' },
  { etiqueta: 'n!', valor: '!', tipo: 'funcion' },
  { etiqueta: '|x|', valor: 'abs(', tipo: 'funcion' },
  { etiqueta: 'mod', valor: ' mod ', tipo: 'operador' },
  { etiqueta: 'EXP', valor: 'E', tipo: 'funcion' },
  { etiqueta: 'Ans', valor: 'Ans', tipo: 'numero' },

  { etiqueta: '⌊x⌋', valor: 'floor(', tipo: 'funcion' },
  { etiqueta: '⌈x⌉', valor: 'ceil(', tipo: 'funcion' },
  { etiqueta: 'rnd', valor: 'round(', tipo: 'funcion' },
  { etiqueta: 'rand', valor: 'rand()', tipo: 'funcion' },
  { etiqueta: 'nCr', valor: 'nCr(', tipo: 'funcion' },
  { etiqueta: 'nPr', valor: 'nPr(', tipo: 'funcion' },
  { etiqueta: 'MCD', valor: 'mcd(', tipo: 'funcion' },
  { etiqueta: 'mcm', valor: 'mcm(', tipo: 'funcion' },
  { etiqueta: '(', valor: '(', tipo: 'operador' },
  { etiqueta: ')', valor: ')', tipo: 'operador' },
  { etiqueta: ',', valor: ',', tipo: 'operador' },
]

function etiquetaDe(tecla, angulo) {
  if (tecla.valor === 'ANGULO') return angulo
  return tecla.etiqueta
}
</script>

<template>
  <div class="grid grid-cols-5 gap-2">
    <BotonCalc
      v-for="t in teclas"
      :key="t.valor"
      :etiqueta="etiquetaDe(t, angulo)"
      :tipo="t.tipo"
      @pulsar="emit('tecla', t.valor)"
    />
  </div>
</template>
