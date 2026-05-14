import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import { vAutofocus } from './directives/autofocus'
import './assets/main.css'

const app = createApp(App)

const pinia = createPinia()
app.use(pinia)
app.use(router)

// Register custom directive
app.directive('autofocus', vAutofocus)

app.mount('#app')

// Init theme after mount
import { useThemeStore } from './stores/theme'
const themeStore = useThemeStore()
themeStore.initTheme()
