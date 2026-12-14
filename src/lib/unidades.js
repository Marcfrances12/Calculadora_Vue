import { formatearNumero } from './formato.js'

export const CATEGORIAS = {
  longitud: {
    nombre: 'Longitud',
    unidades: [
      { id: 'm', nombre: 'metro', factor: 1 },
      { id: 'km', nombre: 'kilómetro', factor: 1000 },
      { id: 'cm', nombre: 'centímetro', factor: 0.01 },
      { id: 'mm', nombre: 'milímetro', factor: 0.001 },
      { id: 'mi', nombre: 'milla', factor: 1609.344 },
      { id: 'yd', nombre: 'yarda', factor: 0.9144 },
      { id: 'ft', nombre: 'pie', factor: 0.3048 },
      { id: 'in', nombre: 'pulgada', factor: 0.0254 },
    ],
  },
  masa: {
    nombre: 'Masa',
    unidades: [
      { id: 'kg', nombre: 'kilogramo', factor: 1 },
      { id: 'g', nombre: 'gramo', factor: 0.001 },
      { id: 'mg', nombre: 'miligramo', factor: 0.000001 },
      { id: 't', nombre: 'tonelada', factor: 1000 },
      { id: 'lb', nombre: 'libra', factor: 0.45359237 },
      { id: 'oz', nombre: 'onza', factor: 0.028349523125 },
    ],
  },
  temperatura: {
    nombre: 'Temperatura',
    unidades: [
      { id: 'C', nombre: 'grado Celsius' },
      { id: 'F', nombre: 'grado Fahrenheit' },
      { id: 'K', nombre: 'kelvin' },
    ],
  },
  tiempo: {
    nombre: 'Tiempo',
    unidades: [
      { id: 's', nombre: 'segundo', factor: 1 },
      { id: 'min', nombre: 'minuto', factor: 60 },
      { id: 'h', nombre: 'hora', factor: 3600 },
      { id: 'd', nombre: 'día', factor: 86400 },
      { id: 'sem', nombre: 'semana', factor: 604800 },
    ],
  },
  datos: {
    nombre: 'Datos',
    unidades: [
      { id: 'B', nombre: 'byte', factor: 1 },
      { id: 'bit', nombre: 'bit', factor: 0.125 },
      { id: 'KB', nombre: 'kilobyte', factor: 1000 },
      { id: 'MB', nombre: 'megabyte', factor: 1000000 },
      { id: 'GB', nombre: 'gigabyte', factor: 1000000000 },
      { id: 'KiB', nombre: 'kibibyte', factor: 1024 },
      { id: 'MiB', nombre: 'mebibyte', factor: 1048576 },
      { id: 'GiB', nombre: 'gibibyte', factor: 1073741824 },
    ],
  },
  velocidad: {
    nombre: 'Velocidad',
    unidades: [
      { id: 'm/s', nombre: 'metro por segundo', factor: 1 },
      { id: 'km/h', nombre: 'kilómetro por hora', factor: 1 / 3.6 },
      { id: 'mph', nombre: 'milla por hora', factor: 0.44704 },
      { id: 'kn', nombre: 'nudo', factor: 1852 / 3600 },
    ],
  },
}

function aCelsius(valor, unidad) {
  if (unidad === 'F') return ((valor - 32) * 5) / 9
  if (unidad === 'K') return valor - 273.15
  return valor
}

function desdeCelsius(celsius, unidad) {
  if (unidad === 'F') return (celsius * 9) / 5 + 32
  if (unidad === 'K') return celsius + 273.15
  return celsius
}

export function convertir(valor, categoria, desde) {
  if (typeof valor !== 'number' || Number.isNaN(valor)) throw new Error('Escribe un número')
  const unidades = CATEGORIAS[categoria].unidades
  const filas = []

  if (categoria === 'temperatura') {
    const celsius = aCelsius(valor, desde)
    if (celsius < -273.15) throw new Error('Por debajo del cero absoluto')
    for (const u of unidades) {
      filas.push({ nombre: u.nombre, valor: formatearNumero(desdeCelsius(celsius, u.id)) + ' ' + u.id })
    }
    return filas
  }

  const origen = unidades.find((u) => u.id === desde)
  const valorBase = valor * origen.factor
  for (const u of unidades) {
    filas.push({ nombre: u.nombre, valor: formatearNumero(valorBase / u.factor) + ' ' + u.id })
  }
  return filas
}
