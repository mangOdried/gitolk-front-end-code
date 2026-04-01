import { createApp, VueElement } from 'vue'

import App from './pages/App.vue'
import router from './router/router'
import axios from 'axios'
import axiosHelper from '../src/api/axiosHelper'
//全局css
import './style.css'

const app = createApp(App)

//app.config.globalProperties.axios = axios;
app.config.globalProperties.axios = axiosHelper;


app.use(router)

app.mount('#app')