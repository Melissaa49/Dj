<script setup lang="ts">
// Balises de langue : <html lang>, liens hreflang (fr / en / it / x-default), og:locale.
const head = useLocaleHead({ seo: true })

useHead(() => ({
  htmlAttrs: { lang: head.value.htmlAttrs?.lang },
  link: [...(head.value.link ?? [])],
  meta: [...(head.value.meta ?? [])]
}))
</script>

<template>
  <div class="app">
    <a class="skip-link" href="#contenu">{{ $t('a11y.skip') }}</a>
    <LayoutAppHeader />
    <main id="contenu">
      <NuxtPage />
    </main>
    <LayoutAppFooter />
  </div>
</template>

<style>
.skip-link {
  position: absolute;
  left: 16px;
  top: -60px;
  z-index: 100;
  padding: 10px 18px;
  background: var(--cream);
  color: var(--bg);
  font-size: 0.8rem;
  transition: top 0.2s;
}

.skip-link:focus {
  top: 16px;
}
</style>
