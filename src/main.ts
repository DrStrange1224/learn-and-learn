import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router.ts'
import FilterComponent from './components/FilterComponent.vue'
import CardComponent from './components/CardComponent.vue'

const app = createApp(App)
// app.component('FilterComponent', FilterComponent)
// app.component('CardComponent', CardComponent)
app.use(router)
app.mount('#app')
