<script setup>
import { computed } from 'vue'

const props = defineProps({
  etiqueta: { type: String, required: true },
  tipo: {
    type: String,
    default: 'numero',
    validator: (v) => ['numero', 'operador', 'funcion', 'igual', 'borrar', 'memoria'].includes(v),
  },
  desactivado: { type: Boolean, default: false },
})

const emit = defineEmits(['pulsar'])

// Clases completas (sin concatenar) para que Tailwind las detecte
const estilosPorTipo = {
  numero:
    'text-neon-cyan border-neon-cyan shadow-[0_0_12px_#00f0ff66] hover:bg-neon-cyan/15 focus-visible:ring-neon-cyan',
  operador:
    'text-neon-pink border-neon-pink shadow-[0_0_12px_#ff2bd666] hover:bg-neon-pink/15 focus-visible:ring-neon-pink',
  funcion:
    'text-neon-green border-neon-green shadow-[0_0_12px_#39ff1466] hover:bg-neon-green/15 focus-visible:ring-neon-green',
  igual:
    'bg-neon-yellow text-neon-bg border-neon-yellow font-bold shadow-[0_0_24px_#f5ff00cc] hover:bg-yellow-200 focus-visible:ring-neon-yellow',
  borrar:
    'text-neon-orange border-neon-orange shadow-[0_0_12px_#ff8a0066] hover:bg-neon-orange/15 focus-visible:ring-neon-orange',
  memoria:
    'text-neon-violet border-neon-violet shadow-[0_0_12px_#b026ff66] hover:bg-neon-violet/15 focus-visible:ring-neon-violet',
}

const clases = computed(() => [
  'min-h-12 rounded-full border-2 px-3 py-2 text-lg font-semibold transition',
  'active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-offset-2 focus-visible:ring-offset-neon-bg',
  'disabled:cursor-not-allowed disabled:opacity-30 disabled:active:scale-100',
  estilosPorTipo[props.tipo],
])
</script>

<template>
  <button type="button" :class="clases" :disabled="desactivado" @click="emit('pulsar')">
    {{ etiqueta }}
  </button>
</template>
