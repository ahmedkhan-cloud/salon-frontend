import { createRouter, createWebHistory } from "vue-router";
import SignUp from "../views/SignUp.vue";
import Login from "../views/login.vue";
import Profile from "../views/Profile.vue";
import Home from "../views/Home.vue";
import Admin from "../views/Admin.vue";
import AllSlots from "../views/AllSlots.vue";
import Requests from "../views/Requests.vue";

const routes = [
  { path: "/signup", component: SignUp },
  { path: "/login", component: Login },
  { path: "/profile", component: Profile, meta: { auth: true } },
  { path: "/", component: Home, meta: { auth: true } },
  { path: "/admin", component: Admin, meta: { auth: true, role: "admin" } },
  {
    path: "/all-slots",
    component: AllSlots,
    meta: { auth: true, role: "admin" },
  },
  {
    path: "/requests",
    component: Requests,
    meta: { auth: true, role: "admin" },
  },
  { path: "/home", redirect: "/" },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  if (to.meta.auth && localStorage.getItem("auth") !== "true") {
    return next("/login");
  }
  if (
    localStorage.getItem("auth") == "true" &&
    (to.fullPath == "/login" || to.fullPath == "/signup")
  ) {
    return next(from.fullPath);
  }
  if (to.meta.role === "admin" && localStorage.getItem("role") !== "admin") {
    return next(from.fullPath);
  }
  return next();
});

export default router;
