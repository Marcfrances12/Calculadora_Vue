import { formatearNumero } from './formato.js'

export function leerLista(texto) {
  const partes = texto.split(/[\s,;]+/)
  const numeros = []
  for (const parte of partes) {
    if (parte === '') continue
    const n = Number(parte)
    if (Number.isNaN(n)) throw new Error(`«${parte}» no es un número`)
    numeros.push(n)
  }
  if (numeros.length === 0) throw new Error('Escribe al menos un número')
  return numeros
}

function calcularModa(numeros) {
  const veces = {}
  let maximo = 0
  for (const n of numeros) {
    veces[n] = (veces[n] ?? 0) + 1
    if (veces[n] > maximo) maximo = veces[n]
  }
  if (maximo === 1) return 'No hay moda'
  const modas = []
  for (const n in veces) {
    if (veces[n] === maximo) modas.push(n)
  }
  return modas.join(', ')
}

export function estadisticas(numeros) {
  const n = numeros.length
  const ordenados = [...numeros].sort((a, b) => a - b)

  let suma = 0
  for (const x of numeros) suma += x
  const media = suma / n

  let mediana
  if (n % 2 === 1) mediana = ordenados[(n - 1) / 2]
  else mediana = (ordenados[n / 2 - 1] + ordenados[n / 2]) / 2

  const minimo = ordenados[0]
  const maximo = ordenados[n - 1]

  let sumaCuadrados = 0
  for (const x of numeros) sumaCuadrados += (x - media) ** 2
  const varianzaPoblacion = sumaCuadrados / n

  const filas = [
    { nombre: 'n', valor: String(n) },
    { nombre: 'Suma', valor: formatearNumero(suma) },
    { nombre: 'Media', valor: formatearNumero(media) },
    { nombre: 'Mediana', valor: formatearNumero(mediana) },
    { nombre: 'Moda', valor: calcularModa(numeros) },
    { nombre: 'Mínimo', valor: formatearNumero(minimo) },
    { nombre: 'Máximo', valor: formatearNumero(maximo) },
    { nombre: 'Rango', valor: formatearNumero(maximo - minimo) },
    { nombre: 'Varianza (población)', valor: formatearNumero(varianzaPoblacion) },
    { nombre: 'Desviación (población)', valor: formatearNumero(Math.sqrt(varianzaPoblacion)) },
  ]

  if (n > 1) {
    const varianzaMuestra = sumaCuadrados / (n - 1)
    filas.push({ nombre: 'Varianza (muestra)', valor: formatearNumero(varianzaMuestra) })
    filas.push({ nombre: 'Desviación (muestra)', valor: formatearNumero(Math.sqrt(varianzaMuestra)) })
  } else {
    filas.push({ nombre: 'Varianza (muestra)', valor: 'Hacen falta 2 datos' })
  }

  return filas
}
