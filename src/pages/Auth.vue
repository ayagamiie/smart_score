
<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";
import LoginForm from "@/components/auth/LoginForm.vue";
import RegisterForm from "@/components/auth/RegisterForm.vue";
import { useAuthUserStore } from "@/stores/authUser";
import { useTheme } from "@/composables/useTheme";
import { useAuthPageController } from "@/controller/authPageController";

// Composables
const router = useRouter();
const route = useRoute();
const authStore = useAuthUserStore();
const { isThemeLoaded, themeLoadError, isLoadingTheme, initializeTheme } = useTheme();
const { data: authPageData, loading: authPageLoading, error: authPageError, fetchAuthPageData } = useAuthPageController();

// Reactive state
const isLoginMode = ref(true);

// Methods
const switchToRegister = () => {
  isLoginMode.value = false;
  // Update URL without navigation
  router.replace({ query: { mode: "register" } });
};

const switchToLogin = () => {
  isLoginMode.value = true;
  // Update URL without navigation
  router.replace({ query: { mode: "login" } });
};

const toggleMode = () => {
  if (isLoginMode.value) {
    switchToRegister();
  } else {
    switchToLogin();
  }
};

const navigateHome = () => {
  router.push("/");
};

// Lifecycle
onMounted(async () => {
  // Load auth page data first
  await fetchAuthPageData();

  // Initialize dynamic theme configuration
  await initializeTheme();

  // Set initial mode based on query parameter
  const mode = route.query.mode;
  if (mode === "register") {
    isLoginMode.value = false;
  } else {
    isLoginMode.value = true;
  }
});

// This page uses the default layout and doesn't require authentication
</script>



<template>
  <!-- Theme Loading State -->
  <v-overlay
    v-if="isLoadingTheme || authPageLoading"
    class="auth-loading-overlay d-flex align-center justify-center"
  >
    <div class="auth-loading-content">
      <v-progress-circular
        indeterminate
        size="64"
        color="primary"
      />
      <div class="text-h6 mt-4">
        {{ isLoadingTheme ? 'Loading theme...' : 'Loading page data...' }}
      </div>
    </div>
  </v-overlay>

  <!-- Error State -->
  <v-alert
    v-if="(themeLoadError || authPageError) && !isLoadingTheme && !authPageLoading"
    type="error"
    class="auth-error-alert"
    closable
  >
    <v-alert-title>Loading Error</v-alert-title>
    {{ themeLoadError || authPageError }}
  </v-alert>

  <div v-if="!isLoadingTheme && !authPageLoading && authPageData" class="auth">
    <header class="auth__top">
      <a class="auth__brand" href="/" @click.prevent="navigateHome">
        <img alt="" height="28" src="/assets/logo.svg" width="28">
        <span>CSU-SmartScore</span>
      </a>
      <v-btn
        class="text-none"
        prepend-icon="mdi-arrow-left"
        size="small"
        variant="text"
        @click="navigateHome"
      >
        Back to home
      </v-btn>
    </header>

    <main class="auth__main">
      <v-card class="auth__card" elevation="0">
        <v-card-text class="pa-6">
          <transition name="auth-fade" mode="out-in">
            <div v-if="isLoginMode" key="login">
              <LoginForm @switch-to-register="switchToRegister" />
            </div>
            <div v-else key="register">
              <RegisterForm @switch-to-login="switchToLogin" />
            </div>
          </transition>
        </v-card-text>
      </v-card>

      <p class="auth__note">
        Teacher accounts are set up by an administrator.
      </p>
    </main>
  </div>
</template>
