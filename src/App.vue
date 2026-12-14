<script setup>
import { ref, computed } from 'vue'
import SelectorModo from './components/SelectorModo.vue'
import PantallaCalc from './components/PantallaCalc.vue'
import TecladoBasico from './components/TecladoBasico.vue'
import TecladoCientifico from './components/TecladoCientifico.vue'
import { useCalculadora } from './composables/useCalculadora.js'
import { aPantalla } from './lib/formato.js'

const calc = useCalculadora()
const modo = ref('basico')

const textoExpresion = computed(() => {
  if (calc.recienCalculado.value) return aPantalla(calc.ultimaExpresion.value) + ' ='
  return aPantalla(calc.expresion.value)
})

const textoResultado = computed(() => {
  if (calc.recienCalculado.value) return calc.resultado.value
  return calc.vistaPrevia.value
})

const indicador = computed(() => {
  if (modo.value === 'cientifico') return calc.angulo.value
  return ''
})
</script>

<template>
  <main class="min-h-screen bg-neon-bg px-4 py-8 text-white">
    <div class="mx-auto flex max-w-md flex-col gap-5">
      <h1
        class="text-center text-3xl font-extrabold tracking-wide text-neon-pink [text-shadow:0_0_12px_#ff2bd6]"
      >
        Calculadora Neón
      </h1>
      <SelectorModo :modo="modo" @cambiar="modo = $event" />
      <PantallaCalc
        :expresion="textoExpresion"
        :resultado="textoResultado"
        :error="calc.error.value"
        :indicador="indicador"
      />
      <TecladoCientifico
        v-if="modo === 'cientifico'"
        :angulo="calc.angulo.value"
        @tecla="calc.tecla"
      />
      <TecladoBasico @tecla="calc.tecla" />
    </div>
  </main>
</template>
