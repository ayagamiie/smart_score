<script lang="ts" setup>
  import { onMounted } from 'vue'
  import { useRouter } from 'vue-router'
  import AnswerSheet from '@/components/landing/AnswerSheet.vue'
  import { useLandingController } from '@/controller/landingController'
  import OuterLayoutWrapper from '@/layouts/OuterLayoutWrapper.vue'

  const router = useRouter()
  const { data, loading, error, fetchLandingData } = useLandingController()

  onMounted(async () => {
    await fetchLandingData()
  })

  function scrollTo (id: string) {
    document.querySelector(`#${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const steps = [
    {
      title: 'Photograph the sheet',
      text: 'Students enter their teacher’s access code, then take a photo or upload one. Flat, well-lit paper with numbered answers reads best.',
    },
    {
      title: 'Read and mark',
      text: 'SmartScore reads the handwriting and compares each answer with the answer key the teacher created.',
    },
    {
      title: 'Review and release',
      text: 'Teachers check each score and can override any answer. Scores, correct answers and explanations stay hidden from students until the teacher releases them.',
    },
  ]

  const teacherPoints = [
    'Create answer keys by typing them or from a photo',
    'Share a quiz with a QR code and an access code',
    'Review each submission next to the photo it came from',
    'Override any answer, or delete a submission',
    'Release feedback when you’re ready',
  ]

  const studentPoints = [
    'Enter your teacher’s access code',
    'Take a photo of your sheet or upload one',
    'Review the answers that were read from it',
    'See your score, the correct answers and explanations once they’re released',
  ]

  const photos = [
    {
      src: '/assets/sample-accepted.svg',
      alt: 'A flat, well-lit answer sheet with numbered handwritten answers',
      status: 'Accepted',
      icon: 'mdi-check-circle',
      tone: 'ok',
      text: 'Clear, well-lit, flat paper. Answers numbered starting at 1.',
    },
    {
      src: '/assets/sample-not-accepted.svg',
      alt: 'A tilted, blurry photo of an answer sheet with no numbering on a busy background',
      status: 'Not accepted',
      icon: 'mdi-close-circle',
      tone: 'bad',
      text: 'Angled or tilted, blurry, no numbering, or a busy background.',
    },
    {
      src: '/assets/sample-not-recommended-real.svg',
      alt: 'An answer sheet with very long sentences and dense text',
      status: 'Not recommended',
      icon: 'mdi-alert',
      tone: 'warn',
      text: 'Very long sentences and dense text are harder to read accurately.',
    },
  ]
</script>

<template>
  <OuterLayoutWrapper>
    <template #content>
      <div class="landing-view lp">
        <v-container
          v-if="loading"
          class="d-flex justify-center align-center"
          style="min-height: 50vh"
        >
          <v-progress-circular color="primary" indeterminate size="48" />
        </v-container>

        <v-container
          v-else-if="error"
          class="d-flex justify-center align-center"
          style="min-height: 50vh"
        >
          <v-alert color="error" icon="mdi-alert-circle" type="error" variant="tonal">
            <v-alert-title>This page didn’t load</v-alert-title>
            {{ error }}. Refresh the page to try again.
          </v-alert>
        </v-container>

        <div v-else-if="data">
          <!-- Hero -->
          <section class="lp-hero">
            <div class="lp-wrap lp-hero__grid">
              <div class="lp-hero__text">
                <h1 class="lp-hero__title">
                  Grade handwritten quizzes from a photo
                </h1>
                <p class="lp-lede">
                  Students photograph their answer sheet. SmartScore reads it and marks it
                  against your answer key. You review every score before anyone sees it.
                </p>
                <div class="lp-actions">
                  <v-btn
                    class="text-none"
                    color="primary"
                    size="large"
                    variant="flat"
                    @click="router.push('/auth')"
                  >
                    Sign in
                  </v-btn>
                  <v-btn
                    class="text-none"
                    size="large"
                    variant="text"
                    @click="scrollTo('features')"
                  >
                    See how it works
                  </v-btn>
                </div>
                <p class="lp-fine">
                  Students can register on the sign-in page. Teacher accounts are set up by an
                  administrator.
                </p>
              </div>

              <AnswerSheet />
            </div>
          </section>

          <!-- How it works -->
          <section id="features" class="lp-band">
            <div class="lp-wrap">
              <h2 class="lp-h2">
                How a quiz gets graded
              </h2>
              <ol class="lp-steps">
                <li v-for="(step, i) in steps" :key="step.title" class="lp-step">
                  <span class="lp-step__n" aria-hidden="true">{{ i + 1 }}</span>
                  <h3 class="lp-h3">
                    {{ step.title }}
                  </h3>
                  <p>{{ step.text }}</p>
                </li>
              </ol>
            </div>
          </section>

          <!-- Audience -->
          <section id="about" class="lp-section">
            <div class="lp-wrap">
              <h2 class="lp-h2">
                Who it’s for
              </h2>
              <div class="lp-aud">
                <div class="lp-aud__col">
                  <h3 class="lp-h3">
                    Teachers
                  </h3>
                  <p class="lp-aud__lede">
                    Create an answer key, collect submissions, and decide what students see.
                  </p>
                  <ul class="lp-list">
                    <li v-for="point in teacherPoints" :key="point">
                      <v-icon aria-hidden="true" icon="mdi-check" size="18" />
                      <span>{{ point }}</span>
                    </li>
                  </ul>
                  <v-btn
                    class="text-none mt-6"
                    color="primary"
                    variant="flat"
                    @click="router.push('/auth')"
                  >
                    Sign in as a teacher
                  </v-btn>
                </div>

                <div class="lp-aud__col">
                  <h3 class="lp-h3">
                    Students
                  </h3>
                  <p class="lp-aud__lede">
                    Submit your paper, then see your results when your teacher releases them.
                  </p>
                  <ul class="lp-list">
                    <li v-for="point in studentPoints" :key="point">
                      <v-icon aria-hidden="true" icon="mdi-check" size="18" />
                      <span>{{ point }}</span>
                    </li>
                  </ul>
                  <v-btn
                    class="text-none mt-6"
                    variant="outlined"
                    @click="router.push({ path: '/auth', query: { mode: 'register' } })"
                  >
                    Create a student account
                  </v-btn>
                </div>
              </div>
            </div>
          </section>

          <!-- Photo guide -->
          <section id="photos" class="lp-band">
            <div class="lp-wrap">
              <h2 class="lp-h2">
                Photos that read well
              </h2>
              <p class="lp-lede lp-lede--tight">
                A clear photo gives the most accurate reading. Compare yours with these
                examples before you submit.
              </p>
              <div class="lp-photos">
                <figure v-for="photo in photos" :key="photo.status" class="lp-photo">
                  <img :alt="photo.alt" loading="lazy" :src="photo.src">
                  <figcaption>
                    <span class="lp-photo__status" :class="`lp-photo__status--${photo.tone}`">
                      <v-icon aria-hidden="true" :icon="photo.icon" size="18" />
                      {{ photo.status }}
                    </span>
                    <span>{{ photo.text }}</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </section>

          <!-- Closing -->
          <section class="lp-section lp-close">
            <div class="lp-wrap lp-close__row">
              <h2 class="lp-h2 lp-close__title">
                Ready to grade, or ready to submit?
              </h2>
              <v-btn
                class="text-none"
                color="primary"
                size="large"
                variant="flat"
                @click="router.push('/auth')"
              >
                Sign in
              </v-btn>
            </div>
          </section>
        </div>
      </div>
    </template>
  </OuterLayoutWrapper>
</template>

<style scoped>
  .lp {
    --lp-rule: rgba(var(--app-color-border-rgb), 0.38);
    --lp-pad: clamp(64px, 9vw, 112px);
    background: rgb(var(--v-theme-background));
    color: rgb(var(--v-theme-on-background));
    overflow-x: clip;
  }

  .lp-wrap {
    width: 100%;
    max-width: 1160px;
    margin: 0 auto;
    padding-inline: clamp(20px, 5vw, 48px);
  }

  /* Hero */
  .lp-hero {
    padding: clamp(112px, 14vw, 152px) 0 var(--lp-pad);
  }

  .lp-hero__grid {
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
    gap: clamp(32px, 6vw, 80px);
    align-items: center;
  }

  .lp-hero__title {
    margin: 0 0 24px;
    font-size: clamp(2.5rem, 5.4vw, 4.25rem) !important;
    font-weight: 700;
    line-height: 1.04;
    letter-spacing: -0.025em;
    max-width: 15ch;
    text-wrap: balance;
  }

  .lp-lede {
    margin: 0 0 32px;
    max-width: 52ch;
    font-size: 1.1875rem;
    line-height: 1.6;
    color: rgb(var(--v-theme-on-surface-variant));
  }

  .lp-lede--tight {
    margin-bottom: 48px;
  }

  .lp-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 16px;
  }

  .lp-fine {
    margin: 24px 0 0;
    max-width: 46ch;
    font-size: 0.875rem;
    line-height: 1.55;
    color: rgb(var(--v-theme-on-surface-variant));
  }

  /* Sections */
  .lp-section {
    padding: var(--lp-pad) 0;
  }

  .lp-band {
    padding: var(--lp-pad) 0;
    background: rgb(var(--v-theme-surface));
    border-block: 1px solid var(--lp-rule);
  }

  .lp-h2 {
    margin: 0 0 40px;
    font-size: clamp(1.75rem, 3.2vw, 2.5rem) !important;
    font-weight: 700;
    line-height: 1.12;
    text-wrap: balance;
  }

  .lp-h3 {
    margin: 0 0 8px;
    font-size: 1.375rem !important;
    font-weight: 650;
    line-height: 1.25;
  }

  /* Steps: a real sequence, so numbered */
  .lp-steps {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .lp-step {
    padding: 0 clamp(20px, 3vw, 40px);
    border-left: 1px solid var(--lp-rule);
  }

  .lp-step:first-child {
    padding-left: 0;
    border-left: 0;
  }

  .lp-step:last-child {
    padding-right: 0;
  }

  .lp-step p {
    margin: 0;
    max-width: 40ch;
    line-height: 1.6;
    color: rgb(var(--v-theme-on-surface-variant));
  }

  .lp-step__n {
    display: block;
    margin-bottom: 16px;
    font-family: var(--app-font-display);
    font-size: 3.5rem;
    font-weight: 700;
    line-height: 1;
    color: rgb(var(--v-theme-primary));
  }

  /* Audience */
  .lp-aud {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: clamp(32px, 6vw, 80px);
  }

  .lp-aud__col + .lp-aud__col {
    padding-left: clamp(32px, 6vw, 80px);
    margin-left: calc(clamp(32px, 6vw, 80px) * -1);
    border-left: 1px solid var(--lp-rule);
  }

  .lp-aud__lede {
    margin: 0 0 24px;
    max-width: 44ch;
    line-height: 1.6;
    color: rgb(var(--v-theme-on-surface-variant));
  }

  .lp-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 12px;
  }

  .lp-list li {
    display: flex;
    gap: 12px;
    align-items: flex-start;
    line-height: 1.5;
  }

  .lp-list .v-icon {
    margin-top: 2px;
    color: rgb(var(--v-theme-primary));
  }

  /* Photo guide */
  .lp-photos {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: clamp(20px, 3vw, 40px);
  }

  .lp-photo {
    margin: 0;
  }

  .lp-photo img {
    display: block;
    width: 100%;
    height: auto;
    border: 1px solid var(--lp-rule);
    border-radius: 4px;
  }

  .lp-photo figcaption {
    display: grid;
    gap: 4px;
    margin-top: 14px;
    font-size: 0.9375rem;
    line-height: 1.5;
    color: rgb(var(--v-theme-on-surface-variant));
  }

  .lp-photo__status {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-weight: 700;
    color: rgb(var(--v-theme-on-surface));
  }

  .lp-photo__status--ok .v-icon { color: rgb(var(--v-theme-success)); }
  .lp-photo__status--bad .v-icon { color: rgb(var(--v-theme-error)); }
  .lp-photo__status--warn .v-icon { color: rgb(var(--v-theme-warning)); }

  /* Closing */
  .lp-close {
    padding-top: clamp(48px, 6vw, 72px);
  }

  .lp-close__row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }

  .lp-close__title {
    margin: 0;
  }

  @media (max-width: 960px) {
    .lp-hero__grid {
      grid-template-columns: 1fr;
    }

    .lp-hero__title {
      max-width: 100%;
    }

    .lp-steps {
      grid-template-columns: 1fr;
      gap: 40px;
    }

    .lp-step,
    .lp-step:first-child,
    .lp-step:last-child {
      padding: 32px 0 0;
      border-left: 0;
      border-top: 1px solid var(--lp-rule);
    }

    .lp-step:first-child {
      padding-top: 0;
      border-top: 0;
    }

    .lp-aud {
      grid-template-columns: 1fr;
    }

    .lp-aud__col + .lp-aud__col {
      padding: 40px 0 0;
      margin-left: 0;
      border-left: 0;
      border-top: 1px solid var(--lp-rule);
    }

    .lp-photos {
      grid-template-columns: 1fr;
      max-width: 520px;
    }
  }

  @media (max-width: 600px) {
    .lp-hero {
      padding: 96px 0 56px;
    }

    .lp-hero__title {
      font-size: clamp(2rem, 9vw, 3rem) !important;
      line-height: 1.1;
    }

    .lp-lede {
      font-size: 1rem;
      margin-bottom: 24px;
    }

    .lp-actions {
      flex-direction: column;
      align-items: stretch;
    }

    .lp-actions :deep(.v-btn) {
      width: 100%;
    }

    .lp-step__n {
      font-size: 2.75rem;
    }

    .lp-photo figcaption {
      font-size: 0.875rem;
    }

    .lp-close__row {
      flex-direction: column;
      align-items: flex-start;
    }
  }
</style>
