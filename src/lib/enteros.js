export function mcd(a, b) {
  if (!Number.isInteger(a) || !Number.isInteger(b)) throw new Error('MCD y mcm solo con enteros')
  a = Math.abs(a)
  b = Math.abs(b)
  while (b !== 0) {
    const resto = a % b
    a = b
    b = resto
  }
  return a
}

export function mcm(a, b) {
  if (a === 0 || b === 0) return 0
  return Math.abs(a * b) / mcd(a, b)
}

export function esPrimo(n) {
  if (n < 2) return false
  for (let d = 2; d * d <= n; d++) {
    if (n % d === 0) return false
  }
  return true
}

const SUPERINDICES = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹']

function superindice(numero) {
  let texto = ''
  for (const c of String(numero)) texto += SUPERINDICES[Number(c)]
  return texto
}

export function factorizar(n) {
  if (Math.abs(n) < 2) return String(n)
  let texto = ''
  if (n < 0) {
    texto = '−1 · '
    n = -n
  }
  const partes = []
  for (let d = 2; d * d <= n; d++) {
    let veces = 0
    while (n % d === 0) {
      n = n / d
      veces++
    }
    if (veces === 1) partes.push(String(d))
    if (veces > 1) partes.push(d + superindice(veces))
  }
  if (n > 1) partes.push(String(n))
  return texto + partes.join(' · ')
}

export function analizarEnteros(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') throw new Error('Rellena los dos números')
  if (!Number.isInteger(a) || !Number.isInteger(b)) throw new Error('Los dos números tienen que ser enteros')
  if (Math.abs(a) > 1e12 || Math.abs(b) > 1e12) throw new Error('Número demasiado grande')

  const filas = [
    { nombre: 'MCD', valor: String(mcd(a, b)) },
    { nombre: 'mcm', valor: String(mcm(a, b)) },
  ]
  if (b === 0) {
    filas.push({ nombre: 'Cociente y resto', valor: 'No se puede dividir entre 0' })
  } else {
    filas.push({ nombre: 'Cociente', valor: String(Math.trunc(a / b)) })
    filas.push({ nombre: 'Resto', valor: String(a % b) })
  }
  filas.push({ nombre: `¿${a} es primo?`, valor: esPrimo(a) ? 'Sí' : 'No' })
  filas.push({ nombre: `¿${b} es primo?`, valor: esPrimo(b) ? 'Sí' : 'No' })
  filas.push({ nombre: `${a} =`, valor: factorizar(a) })
  filas.push({ nombre: `${b} =`, valor: factorizar(b) })
  return filas
}
