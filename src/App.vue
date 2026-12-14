<script setup>
import { ref, computed } from 'vue'
import SelectorModo from './components/SelectorModo.vue'
import PantallaCalc from './components/PantallaCalc.vue'
import TecladoBasico from './components/TecladoBasico.vue'
import TecladoCientifico from './components/TecladoCientifico.vue'
import PanelProgramador from './components/PanelProgramador.vue'
import PanelAvanzado from './components/PanelAvanzado.vue'
import { useCalculadora } from './composables/useCalculadora.js'
import { useProgramador } from './composables/useProgramador.js'
import { aPantalla } from './lib/formato.js'

const calc = useCalculadora()
const prog = useProgramador()
const modo = ref('basico')

const textoExpresion = computed(() => {
  if (modo.value === 'programador') return prog.textoOperacion.value
  if (calc.recienCalculado.value) return aPantalla(calc.ultimaExpresion.value) + ' ='
  return aPantalla(calc.expresion.value)
})

const textoResultado = computed(() => {
  if (modo.value === 'programador') return prog.textoValor.value
  if (calc.recienCalculado.value) return calc.resultado.value
  return calc.vistaPrevia.value
})

const indicador = computed(() => {
  if (modo.value === 'cientifico') return calc.angulo.value
  if (modo.value === 'programador') return prog.nombreBase.value + ' · ' + prog.nombreTamano.value
  return ''
})

const textoError = computed(() => {
  if (modo.value === 'programador') return prog.error.value
  return calc.error.value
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
        v-if="modo !== 'avanzado'"
        :expresion="textoExpresion"
        :resultado="textoResultado"
        :error="textoError"
        :indicador="indicador"
      />
      <TecladoCientifico
        v-if="modo === 'cientifico'"
        :angulo="calc.angulo.value"
        @tecla="calc.tecla"
      />
      <PanelProgramador
        v-if="modo === 'programador'"
        :filas="prog.filas.value"
        :base="prog.base.value"
        :bits="prog.bits.value"
        :grupos-bits="prog.gruposBits.value"
        @tecla="prog.tecla"
        @elegir-base="prog.elegirBase"
        @elegir-tamano="prog.elegirTamano"
        @cambiar-bit="prog.cambiarBit"
      />
      <PanelAvanzado v-if="modo === 'avanzado'" />
      <TecladoBasico v-if="modo === 'basico' || modo === 'cientifico'" @tecla="calc.tecla" />
    </div>
  </main>
</template>
