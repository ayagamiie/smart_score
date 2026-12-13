<script lang="ts" setup>
  import type { UIConfig } from '@/controller/landingController'
  import { computed, onUnmounted, ref, watch } from 'vue'
  import { useRouter } from 'vue-router'
  import { useDisplay } from 'vuetify'
  import { useTheme } from '@/composables/useTheme'
  import { useUserPermissions } from '@/composables/useUserPermissions'
  import SlugName from './SlugName.vue'

  interface Props {
    config?: UIConfig | null
  }

  const props = defineProps<Props>()
  const router = useRouter()
  const { mdAndUp, xs } = useDisplay()
  const drawer = ref(false)
  const { toggleTheme, getCurrentTheme, isLoadingTheme } = useTheme()
  const { getFilteredNavigationGroups } = useUserPermissions()

  const navbarConfig = computed(() => props.config?.navbar)
  const navigationGroups = computed(() => getFilteredNavigationGroups())
  const currentTheme = computed(() => getCurrentTheme())
  const themeIcon = computed(() => currentTheme.value === 'dark' ? 'mdi-white-balance-sunny' : 'mdi-weather-night')
  const themeLabel = computed(() => `Switch to ${currentTheme.value === 'dark' ? 'light' : 'dark'} theme`)

  function lockBodyScroll (locked: boolean) {
    if (typeof document === 'undefined') return
    document.body.style.overflow = locked ? 'hidden' : ''
  }

  watch(drawer, open => {
    lockBodyScroll(open && !mdAndUp.value)
  })

  watch(mdAndUp, large => {
    if (large && drawer.value) drawer.value = false
  })

  watch(() => router.currentRoute.value.fullPath, () => {
    drawer.value = false
  })

  onUnmounted(() => {
    lockBodyScroll(false)
  })
</script>

<template>
  <div v-if="config?.showNavbar && navbarConfig">
    <v-app-bar
      app
      class="inner-nav"
      color="surface"
      flat
      height="64"
    >
      <v-app-bar-nav-icon
        v-if="!mdAndUp"
        aria-label="Open menu"
        icon="mdi-menu"
        @click="drawer = true"
      />

      <router-link v-if="!mdAndUp" class="inner-nav__brand" to="/">
        <img
          v-if="navbarConfig.logo?.src"
          alt=""
          class="inner-nav__logo"
          height="34"
          :src="navbarConfig.logo.src"
          width="34"
        >
        <span class="inner-nav__title">{{ navbarConfig.title }}</span>
      </router-link>

      <v-spacer />

      <template v-if="mdAndUp">
        <v-btn
          :aria-label="themeLabel"
          :icon="themeIcon"
          :loading="isLoadingTheme"
          variant="text"
          @click="toggleTheme()"
        />
        <SlugName class="ms-2" />
      </template>
    </v-app-bar>

    <v-navigation-drawer
      v-if="!mdAndUp && drawer"
      v-model="drawer"
      class="inner-mobile-drawer"
      location="end"
      temporary
      touchless
      :width="xs ? '100%' : 320"
    >
      <div class="d-flex align-center justify-space-between pa-4">
        <router-link class="inner-nav__brand" to="/" @click="drawer = false">
          <img
            v-if="navbarConfig.logo?.src"
            alt=""
            class="inner-nav__logo"
            height="36"
            :src="navbarConfig.logo.src"
            width="36"
          >
          <span class="inner-nav__title">{{ navbarConfig.title }}</span>
        </router-link>
        <v-btn
          aria-label="Close menu"
          icon="mdi-close"
          size="small"
          variant="text"
          @click="drawer = false"
        />
      </div>

      <v-divider />

      <v-list nav class="py-2">
        <template v-for="group in navigationGroups" :key="group.title">
          <v-list-group :value="group.title">
            <template #activator="{ props: activatorProps }">
              <v-list-item
                v-bind="activatorProps"
                :prepend-icon="group.icon"
                :title="group.title"
                rounded="lg"
                class="mx-2"
              />
            </template>
            <v-list-item
              v-for="item in group.children"
              :key="item.route"
              :prepend-icon="item.icon"
              :title="item.title"
              :to="item.route"
              rounded="lg"
              class="mx-2 ms-4"
              @click="drawer = false"
            />
          </v-list-group>
        </template>

        <v-list-item
          v-if="navigationGroups.length === 0"
          disabled
          prepend-icon="mdi-lock-outline"
          title="No pages available"
        />

        <v-divider class="my-2 mx-4" />

        <v-list-item
          :prepend-icon="themeIcon"
          :subtitle="`Current: ${currentTheme === 'dark' ? 'Dark' : 'Light'} mode`"
          title="Theme"
          rounded="lg"
          class="mx-2"
          @click="toggleTheme()"
        />
      </v-list>

      <template #append>
        <v-divider class="mx-4" />
        <div class="pa-4">
          <SlugName />
        </div>
      </template>
    </v-navigation-drawer>
  </div>
</template>

<style scoped>
  .inner-nav {
    border-bottom: 1px solid rgba(var(--app-color-border-rgb), 0.32) !important;
  }

  .inner-nav__brand {
    display: inline-flex;
    min-width: 0;
    align-items: center;
    gap: 10px;
    color: inherit;
    text-decoration: none;
  }

  .inner-nav__logo {
    display: block;
    flex: none;
  }

  .inner-nav__title {
    overflow: hidden;
    font-family: var(--app-font-display);
    font-size: 1.125rem;
    font-weight: 700;
    letter-spacing: -0.01em;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .inner-mobile-drawer {
    position: fixed !important;
    top: 0 !important;
    z-index: 1100 !important;
    height: 100% !important;
    max-width: 100% !important;
    overflow-x: hidden;
  }
</style>
