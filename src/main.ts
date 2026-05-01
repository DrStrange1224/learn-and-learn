import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router.ts'
import InputTextBlockComponent from '@/components/add-material-page/InputTextBlockComponent.vue';
import InputQuestionBlockComponent from '@/components/add-material-page/InputQuestionBlockComponent.vue';

const app = createApp(App)
app.use(router)
app.component('InputTextBlockComponent', InputTextBlockComponent)
app.component('InputQuestionBlockComponent', InputQuestionBlockComponent)
app.mount('#app')
