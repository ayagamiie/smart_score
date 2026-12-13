import { setupLayouts } from "virtual:generated-layouts";
import { createRouter, createWebHistory } from "vue-router";

import Hero from "@/pages/index.vue";

const Auth = () => import("@/pages/Auth.vue");
const Dashboard = () => import("@/pages/HomeView.vue");
const NotFound = () => import("@/pages/NotFound.vue");
const ForbiddenView = () => import("@/pages/ForbiddenView.vue");
const AdminUserRolesView = () => import("@/pages/admin/AdminUserRolesView.vue");
const UserManagementView = () => import("@/pages/admin/UserManagementView.vue");
const AnnouncementsView = () => import("@/pages/admin/AnnouncementsView.vue");
const SettingsView = () => import("@/pages/account/SettingsView.vue");
const MyResultsView = () => import("@/pages/account/MyResultsView.vue");
const TeacherAnswerKeyView = () => import("@/pages/teachertab/TeacherAnswerKeyView.vue");
const TeacherStudentsView = () => import("@/pages/teachertab/TeacherStudentsView.vue");
const StudentView = () => import("@/pages/student/StudentView.vue");

/**
 * Route definitions for the application
 */
const routes = setupLayouts([
  {
    path: "/",
    component: Hero,
  },
  {
    path: "/auth",
    component: Auth,
  },

  {
    path: "/account/home",
    component: Dashboard,
    meta: { requiresAuth: true },
  },
  {
    path: "/account/settings",
    component: SettingsView,
    meta: { requiresAuth: true },
  },
  {
    path: "/account/results",
    component: MyResultsView,
    meta: { requiresAuth: true },
  },
  {
    path: "/admin/user-roles",
    component: AdminUserRolesView,
    meta: { requiresAuth: true },
  },
  {
    path: "/admin/user-management",
    component: UserManagementView,
    meta: { requiresAuth: true }
  },
  {
    path: "/admin/announcements",
    component: AnnouncementsView,
    meta: { requiresAuth: true }
  },
  {
    path: "/teachertab/teacher-answer-key",
    component: TeacherAnswerKeyView,
    meta: { requiresAuth: true }
  },
  {
    path: "/teachertab/teacher-students",
    component: TeacherStudentsView,
    meta: { requiresAuth: true }
  },
  {
    path: "/student/quiz/:id",
    name: "StudentQuiz",
    component: StudentView,
    // Note: This is a public route (no requiresAuth) for student quiz access
  },
  {
    path: "/forbidden",
    component: ForbiddenView,
  },
  {
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    component: NotFound,
  },
]);

/**
 * Create and configure the router instance
 */
export const createAppRouter = () => {
  return createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
  });
};
