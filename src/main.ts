import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'
import './assets/base.css'
import { Toaster } from 'vue-sonner'

const app = createApp(App)
app.use(createPinia())
app.use(router)
// global provide for toast
app.component('Toaster', Toaster)
app.mount('#app')
