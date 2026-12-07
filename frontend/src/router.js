import { createRouter, createWebHistory } from "vue-router";
import LandingPage from "./views/LandingPage.vue";
import CustomerPage from "./views/CustomerPage.vue";
import AdminPage from "./views/AdminPage.vue";

const routes = [
  { path: "/", component: LandingPage },
  { path: "/customer", component: CustomerPage },
  { path: "/admin", component: AdminPage },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
