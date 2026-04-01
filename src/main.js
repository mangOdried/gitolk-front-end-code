import { createApp } from 'vue'
import App from './pages/App.vue'
import router from './router/router'
import axiosHelper from './api/axiosHelper'
import './style.css'

const app = createApp(App)

app.config.globalProperties.axios = axiosHelper;

app.use(router)
app.mount('#app')
