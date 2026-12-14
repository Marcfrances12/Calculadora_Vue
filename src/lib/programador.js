export const BASES = [
  { nombre: 'HEX', base: 16 },
  { nombre: 'DEC', base: 10 },
  { nombre: 'OCT', base: 8 },
  { nombre: 'BIN', base: 2 },
]

export const TAMANOS = [
  { nombre: 'BYTE', bits: 8 },
  { nombre: 'WORD', bits: 16 },
  { nombre: 'DWORD', bits: 32 },
  { nombre: 'QWORD', bits: 64 },
]

export function mascara(bits) {
  return (1n << BigInt(bits)) - 1n
}

export function ajustar(valor, bits) {
  return valor & mascara(bits)
}

export function conSigno(valor, bits) {
  const n = BigInt(bits)
  const bitAlto = (valor >> (n - 1n)) & 1n
  if (bitAlto === 1n) return valor - (1n << n)
  return valor
}

export function mostrar(valor, base, bits) {
  if (base === 10) return conSigno(valor, bits).toString()
  let texto = valor.toString(base).toUpperCase()
  if (base === 2) {
    while (texto.length % 4 !== 0) texto = '0' + texto
    let agrupado = ''
    for (let i = 0; i < texto.length; i += 4) {
      if (i > 0) agrupado += ' '
      agrupado += texto.slice(i, i + 4)
    }
    texto = agrupado
  }
  return texto
}

export function digitoValido(digito, base) {
  return parseInt(digito, 16) < base
}

export function anadirDigito(valor, digito, base, bits) {
  const nuevo = valor * BigInt(base) + BigInt(parseInt(digito, 16))
  return ajustar(nuevo, bits)
}

export function quitarDigito(valor, base) {
  return valor / BigInt(base)
}

export function operar(a, b, op, bits) {
  const x = conSigno(a, bits)
  const y = conSigno(b, bits)
  let r
  switch (op) {
    case '+':
      r = x + y
      break
    case '-':
      r = x - y
      break
    case '*':
      r = x * y
      break
    case '/':
      if (y === 0n) throw new Error('División entre cero')
      r = x / y
      break
    case 'mod':
      if (y === 0n) throw new Error('División entre cero')
      r = x % y
      break
    case 'AND':
      r = a & b
      break
    case 'OR':
      r = a | b
      break
    case 'XOR':
      r = a ^ b
      break
    case 'NAND':
      r = ~(a & b)
      break
    case 'NOR':
      r = ~(a | b)
      break
    case '<<':
      if (b >= BigInt(bits)) r = 0n
      else r = a << b
      break
    case '>>':
      if (b >= BigInt(bits)) r = 0n
      else r = a >> b
      break
    default:
      throw new Error(`Operación desconocida: ${op}`)
  }
  return ajustar(r, bits)
}

export function operarUno(a, op, bits) {
  const n = BigInt(bits)
  switch (op) {
    case 'NOT':
      return ajustar(~a, bits)
    case 'NEG':
      return ajustar(-a, bits)
    case 'ROL':
      return ajustar((a << 1n) | (a >> (n - 1n)), bits)
    case 'ROR':
      return ajustar((a >> 1n) | ((a & 1n) << (n - 1n)), bits)
  }
  throw new Error(`Operación desconocida: ${op}`)
}

export function invertirBit(valor, posicion) {
  return valor ^ (1n << BigInt(posicion))
}
