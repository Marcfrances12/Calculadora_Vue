<script setup>
defineProps({
  modo: { type: String, required: true },
})

const emit = defineEmits(['cambiar'])

const modos = [
  { id: 'basico', nombre: 'Básico' },
  { id: 'cientifico', nombre: 'Científico' },
  { id: 'programador', nombre: 'Programador' },
  { id: 'avanzado', nombre: 'Avanzado' },
]
</script>

<template>
  <nav class="flex flex-wrap justify-center gap-2">
    <button
      v-for="m in modos"
      :key="m.id"
      type="button"
      class="rounded-full border-2 px-4 py-1 text-sm font-semibold transition focus:outline-none focus-visible:ring-4 focus-visible:ring-neon-pink"
      :class="
        m.id === modo
          ? 'border-neon-pink bg-neon-pink/20 text-neon-pink shadow-[0_0_12px_#ff2bd6aa]'
          : 'border-neon-pink/40 text-neon-pink/70 hover:bg-neon-pink/10'
      "
      @click="emit('cambiar', m.id)"
    >
      {{ m.nombre }}
    </button>
  </nav>
</template>
