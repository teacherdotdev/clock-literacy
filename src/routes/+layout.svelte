<script lang="ts">
  import "../app.css";
  import { onMount } from "svelte";
  import Footer from "$lib/components/Footer.svelte";
  import { current, initializeLanguage } from "$lib/i18n/index.svelte";

  let { children } = $props();

  onMount(initializeLanguage);

  $effect(() => {
    document.documentElement.lang = current().locale;
  });
</script>

{@render children()}
<Footer />
