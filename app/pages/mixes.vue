<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: () => t('pages.mixes.title'),
  description: () => t('pages.mixes.description')
})
</script>

<template>
  <div>
    <UiPageHero :eyebrow="t('pages.mixes.eyebrow')" :title="t('pages.mixes.heroTitle')" :intro="t('pages.mixes.description')" />
    <HomeMixesSection />
    <HomeCtaSection />
  </div>
</template>
