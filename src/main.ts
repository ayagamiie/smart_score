/**
 * main.ts
 *
 * Bootstraps Vuetify and other plugins then mounts the App`
 */

// Plugins
import { registerPlugins } from '@/plugins'
import "vue-toastification/dist/index.css";
// Components
import App from './App.vue'

// Composables
import { createApp } from 'vue'
// Styles
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/public-sans'
import '@fontsource-variable/caveat'
import '@/styles/index.css'
import '@/styles/auth.css'
import '@/styles/typography.css'

const app = createApp(App)

registerPlugins(app)

app.mount('#app')
