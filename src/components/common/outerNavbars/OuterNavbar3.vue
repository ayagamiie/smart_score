<script lang="ts" setup>
  import type { CTAButton, NavigationItem, UIConfig } from '@/controller/landingController'
  import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
  import { useRouter } from 'vue-router'
  import { useDisplay } from 'vuetify'
  import { useTheme } from '@/composables/useTheme'

  interface Props {
    config?: UIConfig | null
  }

  const props = defineProps<Props>()
  const router = useRouter()
  const { mdAndUp } = useDisplay()
  const { toggleTheme, getCurrentTheme } = useTheme()

  const drawer = ref(false)
  const isScrolled = ref(false)

  const navbarConfig = computed(() => props.config?.navbar)
  const isDark = computed(() => getCurrentTheme() === 'dark')
  const themeLabel = computed(() => `Switch to ${isDark.value ? 'light' : 'dark'} theme`)

  function onScroll () {
    isScrolled.value = window.scrollY > 8
  }

  function lockBodyScroll (locked: boolean) {
    if (typeof document === 'undefined') return
    document.body.style.overflow = locked ? 'hidden' : ''
  }

  watch(mdAndUp, matches => {
    if (matches) {
      drawer.value = false
      lockBodyScroll(false)
    }
  })

  watch(drawer, open => {
    lockBodyScroll(open && !mdAndUp.value)
  })

  onMounted(() => {
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', onScroll)
    lockBodyScroll(false)
  })

  function run (action: NavigationItem['action'] | CTAButton['action'], target: string) {
    drawer.value = false
    if (action === 'scroll') {
      if (router.currentRoute.value.path !== '/') {
        router.push('/').then(() => {
          document.querySelector(`#${target}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        })
        return
      }
      document.querySelector(`#${target}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else if (action === 'navigate') {
      router.push(target)
    } else {
      window.open(target, '_blank', 'noopener,noreferrer')
    }
  }
</script>

<template>
  <div v-if="config?.showNavbar && navbarConfig">
    <v-app-bar
      class="nav"
      :class="{ 'nav--scrolled': isScrolled }"
      color="transparent"
      flat
      height="64"
      position="fixed"
    >
      <div class="nav__inner">
        <a
          class="nav__brand"
          href="/"
          @click.prevent="router.push('/')"
        >
          <img
            v-if="navbarConfig.logo?.src"
            alt=""
            class="nav__logo"
            height="32"
            :src="navbarConfig.logo.src"
            width="32"
          >
          <span class="nav__title">{{ navbarConfig.title }}</span>
        </a>

        <v-spacer />

        <template v-if="mdAndUp">
          <v-btn
            v-for="item in navbarConfig.navigationItems"
            :key="item.label"
            class="text-none"
            variant="text"
            @click="run(item.action, item.target)"
          >
            {{ item.label }}
          </v-btn>

          <v-btn
            :aria-label="themeLabel"
            class="mx-1"
            :icon="isDark ? 'mdi-white-balance-sunny' : 'mdi-weather-night'"
            variant="text"
            @click="toggleTheme()"
          />

          <v-btn
            v-if="navbarConfig.ctaButton"
            class="text-none ms-2"
            color="primary"
            variant="flat"
            @click="run(navbarConfig.ctaButton.action, navbarConfig.ctaButton.target)"
          >
            {{ navbarConfig.ctaButton.label }}
          </v-btn>
        </template>

        <template v-else>
          <v-btn
            aria-label="Open menu"
            icon="mdi-menu"
            variant="text"
            @click="drawer = true"
          />
        </template>
      </div>
    </v-app-bar>

    <v-navigation-drawer
      v-if="drawer"
      v-model="drawer"
      class="nav__drawer"
      location="end"
      temporary
      touchless
      :scrim="true"
      :width="mdAndUp ? 288 : '100%'"
    >
      <div class="d-flex align-center justify-space-between pa-4">
        <span class="nav__title">{{ navbarConfig.title }}</span>
        <v-btn
          aria-label="Close menu"
          icon="mdi-close"
          size="small"
          variant="text"
          @click="drawer = false"
        />
      </div>
      <v-divider />

      <v-list class="py-2" nav>
        <v-list-item
          v-for="item in navbarConfig.navigationItems"
          :key="item.label"
          :title="item.label"
          @click="run(item.action, item.target)"
        />
        <v-list-item
          :prepend-icon="isDark ? 'mdi-white-balance-sunny' : 'mdi-weather-night'"
          :title="isDark ? 'Light theme' : 'Dark theme'"
          @click="toggleTheme()"
        />
      </v-list>

      <template #append>
        <div class="pa-4">
          <v-btn
            v-if="navbarConfig.ctaButton"
            block
            class="text-none"
            color="primary"
            size="large"
            variant="flat"
            @click="run(navbarConfig.ctaButton.action, navbarConfig.ctaButton.target)"
          >
            {{ navbarConfig.ctaButton.label }}
          </v-btn>
        </div>
      </template>
    </v-navigation-drawer>
  </div>
</template>

<style scoped>
  .nav__drawer {
    top: 0 !important;
    height: 100% !important;
    max-width: 100% !important;
    overflow-x: hidden;
    z-index: 1100 !important;
  }

  /* Hide closed off-canvas drawer from mobile pinch-zoom panning */
  .nav__drawer:not(.v-navigation-drawer--active) {
    visibility: hidden !important;
  }

  .nav {
    transition: background-color 0.2s ease, border-color 0.2s ease;
    border-bottom: 1px solid transparent !important;
  }

  .nav--scrolled {
    background: rgb(var(--v-theme-surface)) !important;
    border-bottom-color: rgba(var(--app-color-border-rgb), 0.38) !important;
  }

  .nav__inner {
    display: flex;
    align-items: center;
    width: 100%;
    max-width: 1160px;
    margin: 0 auto;
    padding-inline: clamp(12px, 4vw, 40px);
  }

  .nav__brand {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    color: inherit;
    text-decoration: none;
  }

  .nav__logo {
    display: block;
  }

  .nav__title {
    font-family: var(--app-font-display);
    font-size: 1.1875rem;
    font-weight: 700;
    letter-spacing: -0.01em;
  }
</style>
