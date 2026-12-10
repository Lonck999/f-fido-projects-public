import { createRouter, createWebHistory, RouteRecordRaw } from "vue-router";
import tcbRouter from "./tcbRouter";


const projectRoutes =  tcbRouter
const routes: Array<RouteRecordRaw> = projectRoutes
const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
