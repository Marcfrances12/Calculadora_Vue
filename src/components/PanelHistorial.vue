<script setup>
defineProps({
  operaciones: { type: Array, required: true },
})

const emit = defineEmits(['elegir', 'borrar'])
</script>

<template>
  <section
    class="flex flex-col gap-3 rounded-3xl border-2 border-neon-violet/50 bg-black/50 p-4 shadow-[0_0_16px_#b026ff33]"
  >
    <div class="flex items-center justify-between">
      <h2 class="font-bold text-neon-violet">Historial</h2>
      <button
        type="button"
        class="rounded-full border border-neon-orange px-3 py-0.5 text-sm text-neon-orange transition hover:bg-neon-orange/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-neon-orange disabled:opacity-30"
        :disabled="operaciones.length === 0"
        @click="emit('borrar')"
      >
        Borrar
      </button>
    </div>

    <p v-if="operaciones.length === 0" class="text-sm text-white/50">Todavía no hay operaciones.</p>

    <ul v-else class="flex max-h-72 flex-col gap-1 overflow-y-auto">
      <li v-for="(op, i) in operaciones" :key="i">
        <button
          type="button"
          class="w-full rounded-xl px-3 py-1 text-right transition hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-neon-violet"
          @click="emit('elegir', op)"
        >
          <span class="block break-all text-xs text-white/60">{{ op.expresion }}</span>
          <span class="block break-all font-mono text-neon-cyan">{{ op.resultado }}</span>
        </button>
      </li>
    </ul>
  </section>
</template>
