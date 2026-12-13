import { getPermissionForRoute } from '@/utils/navigation';
import type { RouteLocationNormalized, NavigationGuardNext, Router } from 'vue-router';

/**
 * Authentication and role-based page access guard
 */
export const authGuard = async (to: RouteLocationNormalized, from: RouteLocationNormalized, next: NavigationGuardNext) => {
  const isLoggedIn = localStorage.getItem("access_token") !== null;
  const publicPages = ["/", "/auth"];
  const isStudentQuizPage = to.path.startsWith("/student/quiz/");

  // If user is not authenticated and trying to access protected page
  if (to.meta.requiresAuth && !isLoggedIn) {
    /* toast.error("Authentication is required to access this page."); */
    return next("/auth");
  }

  // If user is authenticated and trying to access public/auth pages (except student quiz), redirect to dashboard
  if (isLoggedIn && publicPages.includes(to.path) && !isStudentQuizPage) {
    /*  toast.info("You are already logged in. Redirecting to home."); */
    return next("/account/home");
  }

  // Check role-based page access for authenticated users on protected routes
  if (isLoggedIn && to.meta.requiresAuth && !to.path.startsWith("/account/")) {
    try {
      const [{ useAuthUserStore }, { useUserPagesStore }] = await Promise.all([
        import('@/stores/authUser'),
        import('@/stores/pages'),
      ]);
      const authStore = useAuthUserStore();
      const pagesStore = useUserPagesStore();

      // Get current user data to access role ID from metadata
      const currentUserResult = await authStore.getCurrentUser();

      if (!currentUserResult.user) {
        return next("/forbidden");
      }

      const userRoleId = currentUserResult.user.app_metadata?.role;
      const roleTitle = String(currentUserResult.user.role_title || "").trim().toLowerCase();

      if (!userRoleId) {
        return next("/forbidden");
      }

      // Fetch pages accessible by this role
      const rolePages = await pagesStore.fetchRolePagesByRoleId(userRoleId);
      const defaultTeacherPerms = ['teacher.access', 'teacher.answerkey.manage', 'teacher.students.view'];
      const defaultAdminPerms = [
        'admin.dashboard.view',
        'admin.access',
        'admin.users.manage',
        'admin.roles.manage',
        'admin.announcements.manage',
        ...defaultTeacherPerms,
      ];

      const allowedPages = new Set(rolePages.map(rolePage => rolePage.pages).filter(Boolean) as string[]);
      const defaults = roleTitle === 'teacher' ? defaultTeacherPerms : roleTitle === 'admin' ? defaultAdminPerms : [];
      defaults.forEach((permission) => allowedPages.add(permission));

      // Determine required permissions for the requested path
      const requiredPermissions = getPermissionForRoute(to.path)
      const isPageAllowed =
        requiredPermissions.length === 0 ||
        requiredPermissions.some(permission => allowedPages.has(permission))

      if (!isPageAllowed) {
        return next("/forbidden");
      }
    } catch (error) {
      console.error('Error checking role-based page access:', error);
      return next("/forbidden");
    }
  }

  next();
};

/**
 * Error handler for router errors, particularly dynamic import failures
 */
export const errorHandler = (err: any, to: RouteLocationNormalized) => {
  if (err?.message?.includes?.("Failed to fetch dynamically imported module")) {
    if (!localStorage.getItem("vuetify:dynamic-reload")) {
      console.log("Reloading page to fix dynamic import error");
      localStorage.setItem("vuetify:dynamic-reload", "true");
      location.assign(to.fullPath);
    } else {
      console.error("Dynamic import error, reloading page did not fix it", err);
    }
  } else {
    console.error(err);
  }
};

/**
 * Setup guards for the router instance
 */
export const setupGuards = (router: Router) => {
  // Setup navigation guard
  router.beforeEach(authGuard);

  // Setup error handler
  router.onError(errorHandler);

  // Setup ready handler to clean up dynamic reload flag
  router.isReady().then(() => {
    localStorage.removeItem("vuetify:dynamic-reload");
  });
};
