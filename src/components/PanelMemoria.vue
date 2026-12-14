<script setup>
import BotonCalc from './BotonCalc.vue'

defineProps({
  memoria: { type: String, default: '0' },
})

const emit = defineEmits(['tecla'])

const teclas = [
  { etiqueta: 'MC', valor: 'MC' },
  { etiqueta: 'MR', valor: 'MR' },
  { etiqueta: 'M+', valor: 'M+' },
  { etiqueta: 'M−', valor: 'M-' },
  { etiqueta: 'MS', valor: 'MS' },
]
</script>

<template>
  <div class="flex flex-col gap-1">
    <div class="grid grid-cols-5 gap-2">
      <BotonCalc
        v-for="t in teclas"
        :key="t.valor"
        :etiqueta="t.etiqueta"
        tipo="memoria"
        @pulsar="emit('tecla', t.valor)"
      />
    </div>
    <p class="text-right text-xs text-neon-violet/80">Memoria: {{ memoria }}</p>
  </div>
</template>
