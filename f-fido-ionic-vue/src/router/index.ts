import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import megaRouter from './megaRouter'

const projectRoutes =  megaRouter
const routes: Array<RouteRecordRaw> = projectRoutes
const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
