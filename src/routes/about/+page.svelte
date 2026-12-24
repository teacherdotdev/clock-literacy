<script lang="ts">
  import { base } from '$app/paths';
  import Header from '$lib/components/Header.svelte';
  import Seo from '$lib/components/Seo.svelte';
  import { t } from '$lib/i18n/index.svelte';
</script>

<Seo
  title={t('about.pageTitle')}
  description={t('about.pageDescription')}
/>

<main class="min-h-screen bg-cream px-5 py-5 text-ink sm:px-8 lg:px-12">
  <div class="mx-auto max-w-7xl">
    <Header />

    <div class="mx-auto max-w-3xl py-10">
      <h1 class="text-4xl font-semibold tracking-[-0.035em]">{t('about.title')}</h1>
      <p class="mt-2 text-ink/60">
        {t('about.lede')}
      </p>

      <section class="mt-8 rounded-3xl border border-ink/12 bg-white/65 p-6 sm:p-8">
        <div class="flex items-center gap-3">
          <img src={`${base}/logo.svg`} alt="" class="size-11 shrink-0" />
          <h2 class="text-xl font-semibold">{t('about.originTitle')}</h2>
        </div>
        <p class="mt-4 text-sm leading-relaxed text-ink/70">
          {t('about.origin.beforeLink')}<a
            href="https://edtechathon.com"
            target="_blank"
            rel="noopener noreferrer"
            class="font-semibold text-orange underline-offset-4 hover:underline"
          >{t('about.origin.link')}</a>{t('about.origin.afterLink')}<a
            href="https://edtechathon.com"
            target="_blank"
            rel="noopener noreferrer"
            class="font-semibold text-orange underline-offset-4 hover:underline"
          >{t('about.origin.domain')}</a>{t('about.origin.afterDomain')}
        </p>

        <figure
          class="mx-auto mt-7 w-full max-w-xl -rotate-1 rounded-sm bg-white p-3 pb-6 shadow-lg ring-1 ring-ink/10"
        >
          <img
            src={`${base}/2026participants.jpg`}
            alt={t('about.photoAlt')}
            class="w-full bg-cream"
          />
          <figcaption class="pt-5 text-center text-lg text-ink/70">{t('about.photoCaption')}</figcaption>
        </figure>
      </section>

      <section class="mt-6 rounded-3xl border border-ink/12 bg-white/65 p-6 sm:p-8">
        <h2 class="text-xl font-semibold">{t('about.promiseTitle')}</h2>
        <ul class="mt-3 space-y-2 text-sm leading-relaxed text-ink/70">
          <li class="font-semibold">{t('about.promisePaywalls')}</li>
          <li class="font-semibold">{t('about.promiseAds')}</li>
          <li class="font-semibold">{t('about.promiseTracking')}</li>
        </ul>
      </section>

      <section class="mt-6 rounded-3xl border border-ink/12 bg-white/65 p-6 sm:p-8">
        <h2 class="text-xl font-semibold">{t('about.feedbackTitle')}</h2>
        <p class="mt-3 text-sm leading-relaxed text-ink/70">
          {t('about.feedbackBody')}
        </p>
        <a
          href={`mailto:support@teacher.dev?subject=${encodeURIComponent(t('about.emailSubject'))}`}
          class="mt-5 inline-flex min-h-12 items-center rounded-full bg-ink px-5 py-3 text-sm font-bold text-white transition hover:bg-orange"
        >
          {t('about.email')}
        </a>
      </section>
    </div>
  </div>
</main>
