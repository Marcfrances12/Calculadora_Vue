# Calculadora Neón

Calculadora con estética de neón hecha con Vue 3 y Tailwind CSS. Tiene cuatro modos que comparten la memoria y el historial.

Repositorio: https://github.com/Marcfrances12/Calculadora_Vue

## Modos

| Modo | Qué hace |
|---|---|
| Básico | Suma, resta, multiplicación, división, porcentaje y cambio de signo, con vista previa del resultado |
| Científico | Paréntesis, trigonometría (DEG/RAD), potencias, raíces, logaritmos, factorial, constantes, combinatoria y tecla Ans |
| Programador | Enteros en HEX, DEC, OCT y BIN, tamaños de 8 a 64 bits, operaciones de bits, rotaciones y panel de bits |
| Avanzado | Estadística, ecuación de 2º grado, sistema 2×2, números enteros y conversor de unidades |

Las expresiones se calculan con un analizador propio, sin usar `eval()`.

## Cómo arrancarla

Hace falta Node.js 22.18 o superior de la versión 22, o 24.12 o superior.

```sh
git clone https://github.com/Marcfrances12/Calculadora_Vue.git
cd Calculadora_Vue
npm install
npm run dev
```

Después se abre en el navegador la dirección que sale en la terminal, normalmente http://localhost:5173.

Para la versión de producción:

```sh
npm run build
npm run preview
```

## Teclado

| Tecla | Acción |
|---|---|
| Números y operadores | Escriben en la calculadora |
| Enter o `=` | Calcula |
| Retroceso | Borra un carácter |
| Escape | Lo borra todo |
| A–F | Dígitos hexadecimales en el modo programador |

En el modo avanzado se escribe directamente en los campos.

## Estructura

```
src/
├── App.vue        modo activo y teclado físico
├── lib/           cálculos en funciones de JavaScript, sin Vue
├── composables/   estado de la calculadora, la memoria y el historial
└── components/    pantalla, teclados y paneles
```

## Tecnologías

- Vue 3
- Vite
- Tailwind CSS 3
