<script lang="ts">
  import { resolve } from "$app/paths";

  import Header from "$lib/components/Header.svelte";
  import ClockFace from "$lib/components/ClockFace.svelte";
  import Seo from "$lib/components/Seo.svelte";
  import { t } from "$lib/i18n/index.svelte";

  const levels = [
    {
      id: "easy",
      nameKey: "level.easy.name",
      detailKey: "level.easy.detail",
      minute: 0,
      hour: 2,
    },
    {
      id: "medium",
      nameKey: "level.medium.name",
      detailKey: "level.medium.detail",
      minute: 30,
      hour: 3,
    },
    {
      id: "hard",
      nameKey: "level.hard.name",
      detailKey: "level.hard.detail",
      minute: 12,
      hour: 2,
    },
  ] as const;
</script>

<Seo title={t("home.pageTitle")} description={t("home.pageDescription")} />

<main
  class="relative min-h-screen overflow-hidden bg-cream px-5 py-5 sm:px-8 lg:px-12"
>
  <div
    class="pointer-events-none absolute inset-0 opacity-55"
    aria-hidden="true"
  >
    <div
      class="absolute -top-20 left-[42%] h-52 w-52 rounded-full border border-orange/15"
    ></div>
    <div
      class="absolute right-[6%] bottom-[10%] h-28 w-28 rounded-full bg-mint/35 blur-2xl"
    ></div>
  </div>

  <div
    class="relative mx-auto flex min-h-[calc(100vh-2.5rem)] max-w-7xl flex-col"
  >
    <Header />

    <section
      class="grid flex-1 items-center gap-10 py-12 lg:grid-cols-[1.02fr_0.98fr] lg:py-10"
    >
      <div class="relative z-10 max-w-2xl">
        <h1
          class="max-w-3xl text-[clamp(2.8rem,11.5vw,3.5rem)] leading-[0.94] font-semibold tracking-[-0.04em] text-ink sm:text-[clamp(3.5rem,7vw,6.7rem)] sm:leading-[0.92] sm:tracking-[-0.045em]"
        >
          <span class="block">{t("home.titleLine1")}</span>
          <span class="block">{t("home.titleLine2")}</span>
        </h1>
        <p
          class="mt-5 max-w-lg text-lg leading-relaxed text-ink/68 sm:mt-8 sm:text-xl"
        >
          {t("home.lede")}
        </p>

        <div class="mt-5 sm:mt-9">
          <a
            href={resolve("/practice")}
            class="group inline-flex min-h-14 items-center gap-4 rounded-full bg-ink px-7 py-4 text-base font-bold text-white shadow-[0_12px_30px_rgba(23,37,44,0.18)] transition hover:-translate-y-0.5 hover:bg-orange focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-orange"
          >
            {t("common.startPracticing")}
            <span
              class="grid size-7 place-items-center rounded-full bg-white/15 transition-transform group-hover:translate-x-1"
              aria-hidden="true">→</span
            >
          </a>
        </div>
      </div>

      <div
        class="relative mx-auto w-full max-w-[560px] lg:ml-auto"
        aria-label={t("home.clockLabel")}
      >
        <div
          class="absolute -inset-7 rounded-full border-2 border-dashed border-ink/20 sm:-inset-10"
        ></div>
        <div
          class="absolute -top-6 -right-2 rotate-6 rounded-full bg-orange px-4 py-2 text-xs font-bold tracking-wide text-white uppercase shadow-lg sm:right-4"
        >
          {t("home.badge")}
        </div>

        <div
          class="relative rounded-full shadow-[0_24px_60px_rgba(0,0,0,0.18)]"
        >
          <ClockFace time={{ hour: 10, minute: 10 }} />
        </div>
      </div>
    </section>
  </div>

  <section
    class="relative mx-auto my-8 max-w-7xl border-t border-ink/12 py-14 sm:py-18"
    aria-labelledby="how-it-works"
  >
    <div class="mx-auto max-w-5xl">
      <div class="text-center">
        <h2
          id="how-it-works"
          class="text-3xl font-semibold tracking-[-0.035em] sm:text-4xl"
        >
          {t("home.levelsTitle")}
        </h2>
      </div>

      <ol class="mt-10 grid gap-4 md:grid-cols-3">
        {#each levels as item (item.id)}
          <li
            class="relative flex items-center gap-5 rounded-3xl border border-ink/12 bg-white/45 p-5 sm:p-6 md:flex-col md:text-center"
          >
            <div class="size-24 shrink-0 sm:size-28" aria-hidden="true">
              <ClockFace time={{ hour: item.hour, minute: item.minute }} />
            </div>
            <div>
              <h3 class="text-lg font-bold">{t(item.nameKey)}</h3>
              <p class="mt-1 text-sm text-ink/55">{t(item.detailKey)}</p>
            </div>
          </li>
        {/each}
      </ol>

      <div
        class="mt-8 grid gap-4 border-t border-ink/12 pt-8 sm:grid-cols-2 sm:gap-10"
      >
        <div class="flex gap-4">
          <span class="text-2xl text-orange" aria-hidden="true">↔</span>
          <div>
            <h3 class="font-bold">{t("home.questionsTitle")}</h3>
            <p class="mt-1 text-sm leading-relaxed text-ink/55">
              {t("home.questionsBody")}
            </p>
          </div>
        </div>
        <div class="flex gap-4">
          <svg
            viewBox="0 0 24 24"
            class="mt-0.5 size-5 shrink-0 text-orange"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            aria-hidden="true"
          >
            <path
              d="M7 9V4h10v5M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M7 14h10v6H7z"
            />
          </svg>
          <div>
            <h3 class="font-bold">{t("home.reportTitle")}</h3>
            <p class="mt-1 text-sm leading-relaxed text-ink/55">
              {t("home.reportBody")}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</main>
