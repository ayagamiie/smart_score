<script lang="ts" setup>
import { computed, onMounted } from 'vue'
import { useDisplay } from 'vuetify'
import { useLandingController } from '@/controller/landingController'
import { useAuthUserStore } from '@/stores/authUser'
import Sidebar1 from '@/components/common/sideBar/Sidebar.vue'
import { useRoute } from 'vue-router'


const { data, fetchLandingData } = useLandingController()

const route = useRoute()
const authStore = useAuthUserStore()
const { mdAndUp } = useDisplay()
const hasSidebar = computed(() => mdAndUp.value && authStore.userData?.role_id != null)
const shouldHideFooter = computed(() => {
  const path = route.path ?? ''
  return path.startsWith('/teachertab/') || path.startsWith('/admin/')
})

onMounted(async () => {
  await fetchLandingData()
})
</script>

<template>
  <v-app>
    <!-- Left Sidebar - Takes full left side -->
    <Sidebar1 />

    <InsideNavbar1
      v-if="data?.ui?.navbarComponent === '1'"
      :config="data?.ui"
    />

    <InsideNavbar2
      v-else-if="data?.ui?.navbarComponent === '2'"
      :config="data?.ui"
    />

    <InsideNavbar3
      v-else-if="data?.ui?.navbarComponent === '3'"
      :config="data?.ui"
    />

    <InsideNavbar4
      v-else-if="data?.ui?.navbarComponent === '4'"
      :config="data?.ui"
    />

    <v-main>
      <slot name="content">
        <router-view />
      </slot>
    </v-main>

    <template v-if="!shouldHideFooter">
      <OuterFooter
        v-if="data?.ui?.footerComponent === '1'"
        :class="{ 'footer-with-sidebar': hasSidebar }"
        :config="data?.ui"
      />
      <OuterFooter2
        v-else-if="data?.ui?.footerComponent === '2'"
        :class="{ 'footer-with-sidebar': hasSidebar }"
        :config="data?.ui"
      />
    </template>
  </v-app>
</template>



<style scoped>
@media (min-width: 960px) {
  .footer-with-sidebar {
    margin-left: 280px;
    width: calc(100% - 280px);
  }
}
</style>
