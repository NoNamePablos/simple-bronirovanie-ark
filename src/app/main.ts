import { createApp } from 'vue'
import App from '@/app/App.vue'

import { createAppRouter } from '@/app/providers/router'

import { createAppStore } from '@/app/providers/store'
import '@/app/styles/base.css'
import '@/app/styles/main.scss'

const app = createApp(App)

app.use(createAppStore())
app.use(createAppRouter())

app.mount('#app')
