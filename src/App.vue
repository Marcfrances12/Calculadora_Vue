<script setup>
import BotonCalc from './components/BotonCalc.vue'

const botonesPrueba = [
  { etiqueta: '7', tipo: 'numero' },
  { etiqueta: '+', tipo: 'operador' },
  { etiqueta: 'sin', tipo: 'funcion' },
  { etiqueta: '=', tipo: 'igual' },
  { etiqueta: 'C', tipo: 'borrar' },
  { etiqueta: 'MR', tipo: 'memoria' },
]
</script>

<template>
  <main class="min-h-screen bg-neon-bg p-8 text-white">
    <h1 class="mb-6 text-3xl font-bold text-neon-pink">Calculadora Neón</h1>
    <div class="flex flex-wrap gap-4">
      <BotonCalc
        v-for="b in botonesPrueba"
        :key="b.etiqueta"
        :etiqueta="b.etiqueta"
        :tipo="b.tipo"
        class="w-16"
        @pulsar="console.log(b.etiqueta)"
      />
    </div>
  </main>
</template>
