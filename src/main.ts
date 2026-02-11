import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import NaiveUIPlugin from "./plugins/naive-ui";

createApp(App).use(NaiveUIPlugin).mount('#app')

createApp(App).mount('#app')
