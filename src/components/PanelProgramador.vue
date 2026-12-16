<script setup>
import BotonCalc from './BotonCalc.vue'
import { TAMANOS, digitoValido } from '../lib/programador.js'

defineProps({
  filas: { type: Array, required: true },
  base: { type: Number, required: true },
  bits: { type: Number, required: true },
  gruposBits: { type: Array, required: true },
})

const emit = defineEmits(['tecla', 'elegirBase', 'elegirTamano', 'cambiarBit'])

const teclas = [
  { etiqueta: 'AND', valor: 'AND', tipo: 'funcion' },
  { etiqueta: 'OR', valor: 'OR', tipo: 'funcion' },
  { etiqueta: 'XOR', valor: 'XOR', tipo: 'funcion' },
  { etiqueta: 'NAND', valor: 'NAND', tipo: 'funcion' },
  { etiqueta: 'NOR', valor: 'NOR', tipo: 'funcion' },
  { etiqueta: 'NOT', valor: 'NOT', tipo: 'funcion' },

  { etiqueta: '<<', valor: '<<', tipo: 'funcion' },
  { etiqueta: '>>', valor: '>>', tipo: 'funcion' },
  { etiqueta: 'ROL', valor: 'ROL', tipo: 'funcion' },
  { etiqueta: 'ROR', valor: 'ROR', tipo: 'funcion' },
  { etiqueta: 'NEG', valor: 'NEG', tipo: 'funcion' },
  { etiqueta: 'mod', valor: 'mod', tipo: 'operador' },

  { etiqueta: 'A', valor: 'A', tipo: 'numero' },
  { etiqueta: 'B', valor: 'B', tipo: 'numero' },
  { etiqueta: '7', valor: '7', tipo: 'numero' },
  { etiqueta: '8', valor: '8', tipo: 'numero' },
  { etiqueta: '9', valor: '9', tipo: 'numero' },
  { etiqueta: '÷', valor: '/', tipo: 'operador' },

  { etiqueta: 'C', valor: 'C', tipo: 'numero' },
  { etiqueta: 'D', valor: 'D', tipo: 'numero' },
  { etiqueta: '4', valor: '4', tipo: 'numero' },
  { etiqueta: '5', valor: '5', tipo: 'numero' },
  { etiqueta: '6', valor: '6', tipo: 'numero' },
  { etiqueta: '×', valor: '*', tipo: 'operador' },

  { etiqueta: 'E', valor: 'E', tipo: 'numero' },
  { etiqueta: 'F', valor: 'F', tipo: 'numero' },
  { etiqueta: '1', valor: '1', tipo: 'numero' },
  { etiqueta: '2', valor: '2', tipo: 'numero' },
  { etiqueta: '3', valor: '3', tipo: 'numero' },
  { etiqueta: '−', valor: '-', tipo: 'operador' },

  { etiqueta: 'CE', valor: 'CLR', tipo: 'borrar' },
  { etiqueta: '⌫', valor: 'DEL', tipo: 'borrar' },
  { etiqueta: '0', valor: '0', tipo: 'numero' },
  { etiqueta: '+', valor: '+', tipo: 'operador' },
  { etiqueta: '=', valor: '=', tipo: 'igual' },
]

function estaDesactivado(tecla, base) {
  if (tecla.tipo !== 'numero') return false
  return !digitoValido(tecla.valor, base)
}
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex flex-col gap-1">
      <button
        v-for="f in filas"
        :key="f.nombre"
        type="button"
        class="flex gap-3 rounded-xl border px-3 py-2 text-left font-mono text-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan"
        :class="
          f.base === base
            ? 'border-neon-cyan bg-neon-cyan/15 text-neon-cyan'
            : 'border-transparent text-white/70 hover:bg-white/5'
        "
        @click="emit('elegirBase', f.base)"
      >
        <span class="w-10 font-bold">{{ f.nombre }}</span>
        <span class="break-all">{{ f.texto }}</span>
      </button>
    </div>

    <div class="grid grid-cols-4 gap-2">
      <button
        v-for="t in TAMANOS"
        :key="t.nombre"
        type="button"
        class="rounded-full border-2 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-neon-yellow"
        :class="
          t.bits === bits
            ? 'border-neon-yellow bg-neon-yellow/20 text-neon-yellow'
            : 'border-neon-yellow/40 text-neon-yellow/70 hover:bg-neon-yellow/10'
        "
        @click="emit('elegirTamano', t.bits)"
      >
        {{ t.nombre }}
      </button>
    </div>

    <div class="grid grid-cols-6 gap-2">
      <BotonCalc
        v-for="t in teclas"
        :key="t.valor"
        :etiqueta="t.etiqueta"
        :tipo="t.tipo"
        :desactivado="estaDesactivado(t, base)"
        :class="{ 'col-span-2': t.valor === '=' }"
        @pulsar="emit('tecla', t.valor)"
      />
    </div>

    <div class="flex flex-wrap justify-center gap-x-3 gap-y-2">
      <div v-for="(grupo, i) in gruposBits" :key="i" class="flex gap-0.5">
        <div v-for="b in grupo" :key="b.posicion" class="flex flex-col items-center">
          <button
            type="button"
            class="h-10 w-8 sm:h-8 sm:w-6 rounded font-mono text-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-neon-green"
            :class="b.bit ? 'bg-neon-green/20 text-neon-green' : 'text-white/50 hover:bg-white/10'"
            @click="emit('cambiarBit', b.posicion)"
          >
            {{ b.bit }}
          </button>
          <span class="text-[10px] text-white/40">{{ b.posicion }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
