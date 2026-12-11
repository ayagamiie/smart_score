<script lang="ts" setup>
  import type { UIConfig } from '@/controller/landingController'
  import { computed } from 'vue'

  interface Props {
    config?: UIConfig | null
  }

  const props = defineProps<Props>()

  const footer = computed(() => props.config?.footer)
  const team = computed(() => footer.value?.thesisTeam)
  const year = computed(() => new Date().getFullYear())
</script>

<template>
  <footer v-if="config?.showFooter && footer" class="foot">
    <div class="foot__wrap">
    <div class="foot__inner">
      <div class="foot__brand">
        <p class="foot__name">
          {{ footer.companyName }}
        </p>
        <p class="foot__tagline">
          {{ footer.tagline }}
        </p>
      </div>

      <div v-if="team?.enabled" class="foot__team">
        <p class="foot__heading">
          {{ team.title }}
        </p>
        <ul>
          <li v-for="member in team.members" :key="member.name">
            <span class="foot__member">{{ member.name }}</span>
            <span class="foot__role">{{ member.role }}</span>
          </li>
        </ul>
      </div>
    </div>

    <p class="foot__legal">
      © {{ year }} {{ footer.copyright }}
    </p>
    </div>
  </footer>
</template>

<style scoped>
  .foot {
    width: 100%;
    padding: clamp(40px, 6vw, 64px) 0 28px;
    background: rgb(var(--v-theme-surface));
    border-top: 1px solid rgba(var(--app-color-border-rgb), 0.38);
    color: rgb(var(--v-theme-on-surface));
  }

  .foot__wrap {
    max-width: 1160px;
    margin: 0 auto;
    padding-inline: clamp(20px, 5vw, 48px);
  }

  .foot__inner {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 32px 64px;
  }

  .foot p,
  .foot ul {
    margin: 0;
  }

  .foot ul {
    padding: 0;
    list-style: none;
    display: grid;
    gap: 10px;
  }

  .foot__name {
    font-family: var(--app-font-display);
    font-size: 1.25rem;
    font-weight: 700;
  }

  .foot__tagline {
    margin-top: 6px !important;
    max-width: 36ch;
    line-height: 1.5;
    color: rgb(var(--v-theme-on-surface-variant));
  }

  .foot__heading {
    margin-bottom: 12px !important;
    font-weight: 700;
  }

  .foot__member {
    display: block;
    font-weight: 600;
  }

  .foot__role {
    display: block;
    font-size: 0.875rem;
    color: rgb(var(--v-theme-on-surface-variant));
  }

  .foot__legal {
    margin: 40px 0 0 !important;
    padding-top: 20px;
    border-top: 1px solid rgba(var(--app-color-border-rgb), 0.28);
    font-size: 0.8125rem;
    color: rgb(var(--v-theme-on-surface-variant));
  }
</style>
