<script setup>
import { ref, computed, watch } from 'vue'
import { leerLista, estadisticas } from '../lib/estadistica.js'
import { segundoGrado, sistema2x2 } from '../lib/ecuaciones.js'
import { analizarEnteros } from '../lib/enteros.js'
import { CATEGORIAS, convertir } from '../lib/unidades.js'

const claseTarjeta =
  'flex flex-col gap-3 rounded-3xl border-2 border-neon-green/50 bg-black/50 p-4 shadow-[0_0_16px_#39ff1433]'
const claseCampo =
  'w-full min-w-0 rounded-xl border border-neon-cyan/50 bg-black/60 px-2 py-1 font-mono text-neon-cyan focus:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan'

const claseBoton =
  'rounded-full border border-neon-violet px-3 py-0.5 text-xs text-neon-violet transition hover:bg-neon-violet/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-neon-violet'

const lista = ref('4, 8, 15, 16, 23, 42, 8')

const a = ref(1)
const b = ref(-3)
const c = ref(2)

const a1 = ref(2)
const b1 = ref(1)
const c1 = ref(5)
const a2 = ref(1)
const b2 = ref(-1)
const c2 = ref(1)

const enteroA = ref(84)
const enteroB = ref(36)

const cantidad = ref(1)
const categoria = ref('longitud')
const desde = ref('mi')

watch(categoria, (nueva) => {
  desde.value = CATEGORIAS[nueva].unidades[0].id
})

function intentar(calculo) {
  try {
    return { filas: calculo(), aviso: '' }
  } catch (e) {
    return { filas: [], aviso: e.message }
  }
}

const resEstadistica = computed(() => intentar(() => estadisticas(leerLista(lista.value))))
const resEcuacion = computed(() => intentar(() => segundoGrado(a.value, b.value, c.value)))
const resSistema = computed(() =>
  intentar(() => sistema2x2(a1.value, b1.value, c1.value, a2.value, b2.value, c2.value)),
)
const resEnteros = computed(() => intentar(() => analizarEnteros(enteroA.value, enteroB.value)))
const emit = defineEmits(['guardar'])

function guardar(titulo, resultado) {
  if (resultado.aviso) return
  const partes = []
  for (const f of resultado.filas.slice(0, 3)) partes.push(f.nombre + ' ' + f.valor)
  emit('guardar', titulo, partes.join(' · '))
}

const resConversor = computed(() => intentar(() => convertir(cantidad.value, categoria.value, desde.value)))
</script>

<template>
  <div class="grid gap-4">
    <section :class="claseTarjeta">
      <div class="flex items-center justify-between gap-2">
        <h2 class="font-bold text-neon-green">Estadística</h2>
        <button type="button" :class="claseBoton" @click="guardar('Estadística: ' + lista, resEstadistica)">
          Guardar
        </button>
      </div>
      <label class="text-sm text-white/70">
        Números separados por comas
        <input v-model="lista" type="text" :class="claseCampo" />
      </label>
      <p v-if="resEstadistica.aviso" class="text-neon-orange">{{ resEstadistica.aviso }}</p>
      <dl v-else class="grid grid-cols-2 gap-x-3 text-sm">
        <template v-for="f in resEstadistica.filas" :key="f.nombre">
          <dt class="text-white/60">{{ f.nombre }}</dt>
          <dd class="break-all text-right font-mono text-neon-cyan">{{ f.valor }}</dd>
        </template>
      </dl>
    </section>

    <section :class="claseTarjeta">
      <div class="flex items-center justify-between gap-2">
        <h2 class="font-bold text-neon-green">Ecuación de 2º grado: ax² + bx + c = 0</h2>
        <button type="button" :class="claseBoton" @click="guardar(`${a}x² + ${b}x + ${c} = 0`, resEcuacion)">
          Guardar
        </button>
      </div>
      <div class="grid grid-cols-3 gap-2 text-sm text-white/70">
        <label>a <input v-model.number="a" type="number" :class="claseCampo" /></label>
        <label>b <input v-model.number="b" type="number" :class="claseCampo" /></label>
        <label>c <input v-model.number="c" type="number" :class="claseCampo" /></label>
      </div>
      <p v-if="resEcuacion.aviso" class="text-neon-orange">{{ resEcuacion.aviso }}</p>
      <dl v-else class="grid grid-cols-2 gap-x-3 text-sm">
        <template v-for="f in resEcuacion.filas" :key="f.nombre">
          <dt class="text-white/60">{{ f.nombre }}</dt>
          <dd class="break-all text-right font-mono text-neon-cyan">{{ f.valor }}</dd>
        </template>
      </dl>
    </section>

    <section :class="claseTarjeta">
      <div class="flex items-center justify-between gap-2">
        <h2 class="font-bold text-neon-green">Sistema 2×2 (regla de Cramer)</h2>
        <button type="button" :class="claseBoton" @click="guardar(`${a1}x + ${b1}y = ${c1}; ${a2}x + ${b2}y = ${c2}`, resSistema)">
          Guardar
        </button>
      </div>
      <div class="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-1 text-sm text-white/70">
        <input v-model.number="a1" type="number" :class="claseCampo" aria-label="a1" />
        <span>x +</span>
        <input v-model.number="b1" type="number" :class="claseCampo" aria-label="b1" />
        <span>y =</span>
        <input v-model.number="c1" type="number" :class="claseCampo" aria-label="c1" />
        <input v-model.number="a2" type="number" :class="claseCampo" aria-label="a2" />
        <span>x +</span>
        <input v-model.number="b2" type="number" :class="claseCampo" aria-label="b2" />
        <span>y =</span>
        <input v-model.number="c2" type="number" :class="claseCampo" aria-label="c2" />
      </div>
      <p v-if="resSistema.aviso" class="text-neon-orange">{{ resSistema.aviso }}</p>
      <dl v-else class="grid grid-cols-2 gap-x-3 text-sm">
        <template v-for="f in resSistema.filas" :key="f.nombre">
          <dt class="text-white/60">{{ f.nombre }}</dt>
          <dd class="break-all text-right font-mono text-neon-cyan">{{ f.valor }}</dd>
        </template>
      </dl>
    </section>

    <section :class="claseTarjeta">
      <div class="flex items-center justify-between gap-2">
        <h2 class="font-bold text-neon-green">Números enteros</h2>
        <button type="button" :class="claseBoton" @click="guardar(`Enteros ${enteroA} y ${enteroB}`, resEnteros)">
          Guardar
        </button>
      </div>
      <div class="grid grid-cols-2 gap-2 text-sm text-white/70">
        <label>a <input v-model.number="enteroA" type="number" step="1" :class="claseCampo" /></label>
        <label>b <input v-model.number="enteroB" type="number" step="1" :class="claseCampo" /></label>
      </div>
      <p v-if="resEnteros.aviso" class="text-neon-orange">{{ resEnteros.aviso }}</p>
      <dl v-else class="grid grid-cols-2 gap-x-3 text-sm">
        <template v-for="f in resEnteros.filas" :key="f.nombre">
          <dt class="text-white/60">{{ f.nombre }}</dt>
          <dd class="break-all text-right font-mono text-neon-cyan">{{ f.valor }}</dd>
        </template>
      </dl>
    </section>

    <section :class="claseTarjeta">
      <div class="flex items-center justify-between gap-2">
        <h2 class="font-bold text-neon-green">Conversor de unidades</h2>
        <button type="button" :class="claseBoton" @click="guardar(`${cantidad} ${desde}`, resConversor)">
          Guardar
        </button>
      </div>
      <div class="grid grid-cols-3 gap-2 text-sm text-white/70">
        <label>Valor <input v-model.number="cantidad" type="number" :class="claseCampo" /></label>
        <label>
          Tipo
          <select v-model="categoria" :class="claseCampo">
            <option v-for="(cat, id) in CATEGORIAS" :key="id" :value="id">{{ cat.nombre }}</option>
          </select>
        </label>
        <label>
          Desde
          <select v-model="desde" :class="claseCampo">
            <option v-for="u in CATEGORIAS[categoria].unidades" :key="u.id" :value="u.id">
              {{ u.id }}
            </option>
          </select>
        </label>
      </div>
      <p v-if="resConversor.aviso" class="text-neon-orange">{{ resConversor.aviso }}</p>
      <dl v-else class="grid grid-cols-2 gap-x-3 text-sm">
        <template v-for="f in resConversor.filas" :key="f.nombre">
          <dt class="text-white/60">{{ f.nombre }}</dt>
          <dd class="break-all text-right font-mono text-neon-cyan">{{ f.valor }}</dd>
        </template>
      </dl>
    </section>
  </div>
</template>
