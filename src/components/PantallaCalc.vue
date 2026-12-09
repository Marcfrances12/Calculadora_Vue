<script setup>
defineProps({
  expresion: { type: String, default: '' },
  resultado: { type: String, default: '' },
  error: { type: String, default: '' },
  indicador: { type: String, default: '' },
})
</script>

<template>
  <div
    class="flex min-h-32 flex-col justify-between rounded-3xl border-2 border-neon-cyan/60 bg-black/60 px-5 py-4 text-right shadow-[0_0_20px_#00f0ff44,inset_0_0_20px_#00f0ff22]"
  >
    <div class="flex items-start justify-between gap-3 text-sm">
      <span class="font-bold text-neon-green">{{ indicador }}</span>
      <span class="break-all font-mono text-neon-cyan/80">{{ expresion || '&nbsp;' }}</span>
    </div>
    <output
      aria-live="polite"
      class="mt-2 block break-all font-mono text-4xl font-bold"
      :class="
        error
          ? 'text-xl text-neon-orange [text-shadow:0_0_10px_#ff8a00]'
          : 'text-white [text-shadow:0_0_12px_#00f0ff,0_0_24px_#00f0ff]'
      "
    >
      {{ error || resultado || '0' }}
    </output>
  </div>
</template>
