import './style.css'

import { createApp } from 'vue'
import App from './App.vue'
import { evaluar } from './lib/parser.js'

if (import.meta.env.DEV) window.evaluar = evaluar

createApp(App).mount('#app')
