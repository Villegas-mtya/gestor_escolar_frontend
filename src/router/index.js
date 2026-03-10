import { createRouter, createWebHistory } from "vue-router"

import HomeView from "../views/HomeView.vue"
import GradesView from "../views/GradesView.vue"
import LoginView from "../views/LoginView.vue"

const routes = [
  {
    path: "/",
    component: LoginView
  },
  {
    path: "/Home",
    component: HomeView
  },
  {
    path: "/Grades",
    component: GradesView
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router