import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "dashboard",
      component: () => import("@/views/DashboardView.vue"),
    },
    {
      path: "/products",
      name: "products",
      component: () => import("@/views/ProductsView.vue"),
    },
    {
      path: "/products/add",
      name: "product-add",
      component: () => import("@/views/ProductFormView.vue"),
    },
    {
      path: "/products/edit/:id",
      name: "product-edit",
      component: () => import("@/views/ProductFormView.vue"),
    },
    {
      path: "/history",
      name: "history",
      component: () => import("@/views/HistoryView.vue"),
    },
  ],
});

export default router;
