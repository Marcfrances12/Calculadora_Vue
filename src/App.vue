<script setup>
import { computed } from 'vue'
import PantallaCalc from './components/PantallaCalc.vue'
import TecladoBasico from './components/TecladoBasico.vue'
import { useCalculadora } from './composables/useCalculadora.js'
import { aPantalla } from './lib/formato.js'

const calc = useCalculadora()

// Arriba: lo que se escribe (o «2+3×4 =» tras calcular). Abajo: resultado o vista previa.
const textoExpresion = computed(() =>
  calc.recienCalculado.value
    ? `${aPantalla(calc.ultimaExpresion.value)} =`
    : aPantalla(calc.expresion.value),
)
const textoResultado = computed(() =>
  calc.recienCalculado.value ? calc.resultado.value : calc.vistaPrevia.value,
)
</script>

<template>
  <main class="min-h-screen bg-neon-bg px-4 py-8 text-white">
    <div class="mx-auto flex max-w-sm flex-col gap-5">
      <h1
        class="text-center text-3xl font-extrabold tracking-wide text-neon-pink [text-shadow:0_0_12px_#ff2bd6]"
      >
        Calculadora Neón
      </h1>
      <PantallaCalc
        :expresion="textoExpresion"
        :resultado="textoResultado"
        :error="calc.error.value"
      />
      <TecladoBasico @tecla="calc.tecla" />
    </div>
  </main>
</template>
