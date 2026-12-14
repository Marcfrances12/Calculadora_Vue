import { formatearNumero } from './formato.js'

export function comprobarNumeros(lista) {
  for (const x of lista) {
    if (typeof x !== 'number' || Number.isNaN(x)) throw new Error('Rellena todos los campos con números')
  }
}

export function segundoGrado(a, b, c) {
  comprobarNumeros([a, b, c])

  if (a === 0) {
    if (b === 0) {
      if (c === 0) return [{ nombre: 'Solución', valor: 'Cualquier x (0 = 0)' }]
      return [{ nombre: 'Solución', valor: 'No tiene solución' }]
    }
    return [
      { nombre: 'Tipo', valor: 'Ecuación lineal (a = 0)' },
      { nombre: 'x', valor: formatearNumero(-c / b) },
    ]
  }

  const discriminante = b * b - 4 * a * c
  const vx = -b / (2 * a)
  const vy = a * vx * vx + b * vx + c
  const filas = [{ nombre: 'Discriminante', valor: formatearNumero(discriminante) }]

  if (discriminante > 0) {
    const x1 = (-b + Math.sqrt(discriminante)) / (2 * a)
    const x2 = (-b - Math.sqrt(discriminante)) / (2 * a)
    filas.push({ nombre: 'x₁', valor: formatearNumero(x1) })
    filas.push({ nombre: 'x₂', valor: formatearNumero(x2) })
  } else if (discriminante === 0) {
    filas.push({ nombre: 'Raíz doble', valor: formatearNumero(vx) })
  } else {
    const imaginaria = Math.sqrt(-discriminante) / (2 * a)
    filas.push({ nombre: 'x₁', valor: `${formatearNumero(vx)} + ${formatearNumero(Math.abs(imaginaria))}i` })
    filas.push({ nombre: 'x₂', valor: `${formatearNumero(vx)} − ${formatearNumero(Math.abs(imaginaria))}i` })
  }

  filas.push({ nombre: 'Vértice', valor: `(${formatearNumero(vx)}, ${formatearNumero(vy)})` })
  return filas
}

export function sistema2x2(a1, b1, c1, a2, b2, c2) {
  comprobarNumeros([a1, b1, c1, a2, b2, c2])

  const det = a1 * b2 - a2 * b1
  const detX = c1 * b2 - c2 * b1
  const detY = a1 * c2 - a2 * c1

  if (det === 0) {
    if (detX === 0 && detY === 0) return [{ nombre: 'Sistema', valor: 'Compatible indeterminado' }]
    return [{ nombre: 'Sistema', valor: 'Incompatible' }]
  }

  return [
    { nombre: 'Determinante', valor: formatearNumero(det) },
    { nombre: 'x', valor: formatearNumero(detX / det) },
    { nombre: 'y', valor: formatearNumero(detY / det) },
  ]
}
