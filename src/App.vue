<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import SelectorModo from './components/SelectorModo.vue'
import PantallaCalc from './components/PantallaCalc.vue'
import TecladoBasico from './components/TecladoBasico.vue'
import TecladoCientifico from './components/TecladoCientifico.vue'
import PanelProgramador from './components/PanelProgramador.vue'
import PanelAvanzado from './components/PanelAvanzado.vue'
import PanelMemoria from './components/PanelMemoria.vue'
import PanelHistorial from './components/PanelHistorial.vue'
import { useCalculadora } from './composables/useCalculadora.js'
import { useProgramador } from './composables/useProgramador.js'
import { useMemoria } from './composables/useMemoria.js'
import { useHistorial } from './composables/useHistorial.js'
import { aPantalla, formatearNumero } from './lib/formato.js'

const calc = useCalculadora()
const prog = useProgramador()
const memoria = useMemoria()
const historial = useHistorial()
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
  const partes = []
  if (memoria.memoria.value !== 0) partes.push('M')
  if (modo.value === 'cientifico') partes.push(calc.angulo.value)
  if (modo.value === 'programador') partes.push(prog.nombreBase.value + ' · ' + prog.nombreTamano.value)
  return partes.join(' · ')
})

const textoError = computed(() => {
  if (modo.value === 'programador') return prog.error.value
  return calc.error.value
})

function valorActual() {
  if (modo.value === 'programador') return prog.valorDecimal()
  return calc.valorActual()
}

function teclaMemoria(t) {
  if (t === 'MC') memoria.limpiar()
  else if (t === 'MS') memoria.guardar(valorActual())
  else if (t === 'M+') memoria.sumar(valorActual())
  else if (t === 'M-') memoria.restar(valorActual())
  else if (t === 'MR') {
    if (modo.value === 'programador') prog.ponerValor(memoria.memoria.value)
    else calc.insertarNumero(memoria.memoria.value)
  }
}

function elegirDelHistorial(op) {
  if (op.numero === null) return
  if (modo.value === 'programador') {
    prog.ponerValor(op.numero)
    return
  }
  if (modo.value === 'avanzado') modo.value = 'basico'
  calc.insertarNumero(op.numero)
}

function guardarAvanzado(expresion, resultado) {
  historial.agregar(expresion, resultado, null)
}

function teclaCalculadora(k) {
  if (k === 'Enter' || k === '=') calc.tecla('=')
  else if (k === 'Backspace') calc.tecla('DEL')
  else if (k === 'Escape') calc.tecla('C')
  else if (k.length === 1 && '0123456789.+-*/^()%!,'.includes(k)) calc.tecla(k)
  else return false
  return true
}

function teclaProgramador(k) {
  const mayuscula = k.toUpperCase()
  if (k === 'Enter' || k === '=') prog.tecla('=')
  else if (k === 'Backspace') prog.tecla('DEL')
  else if (k === 'Escape') prog.tecla('CLR')
  else if (k.length === 1 && '0123456789ABCDEF'.includes(mayuscula)) prog.tecla(mayuscula)
  else if (k.length === 1 && '+-*/'.includes(k)) prog.tecla(k)
  else return false
  return true
}

function alPulsarTecla(evento) {
  const etiqueta = evento.target.tagName
  if (etiqueta === 'INPUT' || etiqueta === 'SELECT' || etiqueta === 'TEXTAREA') return
  if (evento.ctrlKey || evento.altKey || evento.metaKey) return

  let gestionada = false
  if (modo.value === 'basico' || modo.value === 'cientifico') gestionada = teclaCalculadora(evento.key)
  if (modo.value === 'programador') gestionada = teclaProgramador(evento.key)
  if (gestionada) evento.preventDefault()
}

onMounted(() => {
  window.addEventListener('keydown', alPulsarTecla)
})

onUnmounted(() => {
  window.removeEventListener('keydown', alPulsarTecla)
})
</script>

<template>
  <main class="min-h-screen bg-neon-bg px-4 py-8 text-white">
    <div class="mx-auto flex max-w-md flex-col gap-5 lg:max-w-4xl">
      <h1
        class="text-center text-3xl font-extrabold tracking-wide text-neon-pink [text-shadow:0_0_12px_#ff2bd6]"
      >
        Calculadora Neón
      </h1>
      <SelectorModo :modo="modo" @cambiar="modo = $event" />
      <div class="grid gap-5 lg:grid-cols-[3fr_2fr] lg:items-start">
        <div class="flex min-w-0 flex-col gap-5">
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
          <PanelAvanzado v-if="modo === 'avanzado'" @guardar="guardarAvanzado" />
          <TecladoBasico v-if="modo === 'basico' || modo === 'cientifico'" @tecla="calc.tecla" />
        </div>
        <aside class="flex min-w-0 flex-col gap-5">
          <PanelMemoria
            v-if="modo !== 'avanzado'"
            :memoria="formatearNumero(memoria.memoria.value)"
            @tecla="teclaMemoria"
          />
          <PanelHistorial
            :operaciones="historial.operaciones.value"
            @elegir="elegirDelHistorial"
            @borrar="historial.borrarTodo"
          />
        </aside>
      </div>
    </div>
  </main>
</template>
