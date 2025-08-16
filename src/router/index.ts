import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', component: () => import('../pages/Home.vue') },
  { path: '/draw', component: () => import('../features/draw/DrawView.vue') },
  { path: '/check', component: () => import('../pages/Check.vue') },
]

export default createRouter({
  history: createWebHistory(),
  routes
})
