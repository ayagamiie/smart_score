<script lang="ts" setup>
  // Illustrative answer sheet: what a graded paper looks like after SmartScore
  // reads it and a teacher has accepted one answer the key marked wrong.
  const answers = [
    { n: 1, text: 'Photosynthesis' },
    { n: 2, text: 'gas giant' },
    { n: 3, text: '0°C' },
    { n: 4, text: 'four' },
    { n: 5, text: 'gravity', override: true },
  ]
</script>

<template>
  <figure class="sheet" aria-label="Example of a graded answer sheet">
    <div class="sheet__paper">
      <div class="sheet__head">
        <span class="sheet__title">Quiz 3: Short answers</span>
        <span class="sheet__name">Name: Ana R.</span>
      </div>

      <ol class="sheet__lines">
        <li
          v-for="(a, i) in answers"
          :key="a.n"
          class="sheet__line"
          :class="{ 'sheet__line--override': a.override }"
          :style="{ '--i': i }"
        >
          <span class="sheet__num">{{ a.n }}.</span>
          <span class="sheet__answer">
            <mark v-if="a.override">{{ a.text }}</mark>
            <template v-else>{{ a.text }}</template>
          </span>
          <svg
            aria-hidden="true"
            class="sheet__tick"
            viewBox="0 0 40 32"
          >
            <path d="M5 17 L15 27 L35 5" />
          </svg>
        </li>
      </ol>

      <p class="sheet__note">
        Q5: key says “gravitational force”. Accepted.
      </p>

      <svg
        aria-hidden="true"
        class="sheet__score"
        viewBox="0 0 120 84"
      >
        <ellipse cx="60" cy="42" rx="52" ry="33" />
        <text x="60" y="55" text-anchor="middle">5/5</text>
      </svg>
    </div>

    <figcaption class="sheet__caption">
      <span class="sheet__chip sheet__chip--ai">SmartScore: Q5 incorrect</span>
      <span class="sheet__chip sheet__chip--teacher">Teacher: Q5 accepted</span>
    </figcaption>
  </figure>
</template>

<style scoped>
  .sheet {
    --paper: #ffffff;
    --rule: #b7cdea;
    --ink: #14214f;
    --pen: #d3263b;
    --marker: #ffe27a;
    --line-h: 56px;

    margin: 0;
    width: min(100%, 500px);
    justify-self: center;
  }

  .sheet__paper {
    position: relative;
    background: var(--paper);
    color: var(--ink);
    border-radius: 6px;
    padding: 20px 32px 84px 68px;
    transform: rotate(-1.6deg);
    box-shadow:
      0 1px 0 rgba(20, 33, 79, 0.08),
      0 18px 40px -18px rgba(20, 33, 79, 0.45);
    /* ruled lines + red margin */
    background-image:
      linear-gradient(to right, transparent 47px, rgba(211, 38, 59, 0.55) 47px, rgba(211, 38, 59, 0.55) 49px, transparent 49px),
      repeating-linear-gradient(
        to bottom,
        transparent 0,
        transparent calc(var(--line-h) - 2px),
        var(--rule) calc(var(--line-h) - 2px),
        var(--rule) var(--line-h)
      );
    background-position: 0 0, 0 74px;
    background-repeat: no-repeat, repeat-y;
  }

  .sheet__head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 12px;
    height: var(--line-h);
    padding-bottom: 6px;
    font-family: var(--app-font-body);
    font-size: 0.8125rem;
    font-weight: 600;
    color: #3f4b78;
  }

  .sheet__name {
    font-family: var(--app-font-hand);
    font-size: 1.5rem;
    font-weight: 500;
    color: var(--ink);
  }

  .sheet__lines {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .sheet__line {
    position: relative;
    display: flex;
    align-items: flex-end;
    gap: 10px;
    height: var(--line-h);
    padding-bottom: 4px;
    font-family: var(--app-font-hand);
    font-size: 2.25rem;
    line-height: 1;
    color: var(--ink);
  }

  .sheet__num {
    width: 1.6rem;
    flex: none;
    color: #3f4b78;
  }

  .sheet__answer mark {
    background: linear-gradient(transparent 38%, var(--marker) 38%, var(--marker) 92%, transparent 92%);
    color: inherit;
    padding: 0 4px;
    margin: 0 -4px;
  }

  .sheet__tick {
    position: absolute;
    right: -4px;
    bottom: 2px;
    width: 40px;
    height: 32px;
    fill: none;
    stroke: var(--pen);
    stroke-width: 4;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-dasharray: 60;
    stroke-dashoffset: 60;
    animation: draw 0.45s ease-out forwards;
    animation-delay: calc(0.5s + var(--i) * 0.28s);
  }

  .sheet__note {
    margin: 10px 0 0;
    max-width: 56%;
    font-family: var(--app-font-hand);
    font-size: 1.375rem;
    line-height: 1.1;
    color: var(--pen);
    transform: rotate(-1deg);
  }

  .sheet__score {
    position: absolute;
    right: 22px;
    bottom: 12px;
    width: 128px;
    height: 90px;
    overflow: visible;
    transform: rotate(-6deg);
  }

  .sheet__score ellipse {
    fill: none;
    stroke: var(--pen);
    stroke-width: 3.5;
    stroke-linecap: round;
    stroke-dasharray: 260;
    stroke-dashoffset: 260;
    animation: draw 0.7s ease-out forwards;
    animation-delay: 2.1s;
  }

  .sheet__score text {
    fill: var(--pen);
    font-family: var(--app-font-hand);
    font-size: 34px;
    font-weight: 600;
    opacity: 0;
    animation: fade 0.3s ease-out forwards;
    animation-delay: 2.1s;
  }

  .sheet__caption {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 22px;
  }

  .sheet__chip {
    display: inline-flex;
    align-items: center;
    min-height: 28px;
    padding: 0 10px;
    border-radius: 4px;
    font-family: var(--app-font-body);
    font-size: 0.8125rem;
    font-weight: 600;
    background: rgb(var(--v-theme-surface));
    color: rgb(var(--v-theme-on-surface));
    border: 1px solid rgba(var(--app-color-border-rgb), 0.5);
  }

  .sheet__chip--teacher {
    border-color: rgb(var(--v-theme-primary));
    background: rgb(var(--v-theme-primary));
    color: rgb(var(--v-theme-on-primary));
  }

  @keyframes draw {
    to { stroke-dashoffset: 0; }
  }

  @keyframes fade {
    to { opacity: 1; }
  }

  @media (prefers-reduced-motion: reduce) {
    .sheet__tick,
    .sheet__score ellipse {
      animation: none;
      stroke-dashoffset: 0;
    }
    .sheet__score text {
      animation: none;
      opacity: 1;
    }
  }

  @media (max-width: 480px) {
    .sheet {
      --line-h: 46px;
      width: 100%;
    }
    .sheet__paper {
      padding: 14px 16px 72px 48px;
      transform: none;
      background-image:
        linear-gradient(to right, transparent 35px, rgba(211, 38, 59, 0.55) 35px, rgba(211, 38, 59, 0.55) 37px, transparent 37px),
        repeating-linear-gradient(
          to bottom,
          transparent 0,
          transparent calc(var(--line-h) - 2px),
          var(--rule) calc(var(--line-h) - 2px),
          var(--rule) var(--line-h)
        );
      background-position: 0 0, 0 62px;
    }
    .sheet__head {
      height: auto;
      min-height: var(--line-h);
      flex-wrap: wrap;
      gap: 4px 8px;
      align-items: flex-start;
      padding-top: 8px;
    }
    .sheet__name { font-size: 1.25rem; }
    .sheet__line { font-size: 1.5rem; gap: 8px; }
    .sheet__num { width: 1.2rem; }
    .sheet__tick { width: 28px; height: 24px; right: -2px; }
    .sheet__score { width: 92px; height: 66px; right: 6px; bottom: 6px; }
    .sheet__note { max-width: 60%; font-size: 1.05rem; }
    .sheet__caption { gap: 6px; }
  }
</style>
