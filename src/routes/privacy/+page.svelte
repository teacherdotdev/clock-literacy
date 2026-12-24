<script lang="ts">
  import Header from '$lib/components/Header.svelte';
  import Seo from '$lib/components/Seo.svelte';
  import { t } from '$lib/i18n/index.svelte';
</script>

<Seo
  title={t('privacy.pageTitle')}
  description={t('privacy.pageDescription')}
/>

<main class="min-h-screen bg-cream px-5 py-5 text-ink sm:px-8 lg:px-12">
  <div class="mx-auto max-w-7xl">
    <Header />

    <div class="mx-auto max-w-3xl py-10">
      <h1 class="text-4xl font-semibold tracking-[-0.035em]">{t('privacy.title')}</h1>
      <p class="mt-2 text-ink/60">{t('privacy.lede')}</p>

      <section class="mt-8 rounded-3xl border border-ink/12 bg-white/65 p-6 sm:p-8">
        <p class="text-sm leading-relaxed text-ink/70">
          {t('privacy.body.beforeLink')}<a
            href="https://www.cloudflare.com/privacypolicy/"
            target="_blank"
            rel="noopener noreferrer"
            class="font-semibold text-orange underline-offset-4 hover:underline"
          >{t('privacy.body.link')}</a>{t('privacy.body.afterLink')}
        </p>
        <p class="mt-5 text-sm leading-relaxed text-ink/70">
          {t('privacy.contact.before')}<a
            href={`mailto:support@teacher.dev?subject=${encodeURIComponent(t('privacy.emailSubject'))}`}
            class="font-semibold text-orange underline-offset-4 hover:underline"
          >{t('privacy.contact.email')}</a>{t('privacy.contact.after')}
        </p>
      </section>
    </div>
  </div>
</main>
