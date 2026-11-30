<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: () => t('pages.presentation.title'),
  description: () => t('pages.presentation.description')
})
</script>

<template>
  <div>
    <UiPageHero :eyebrow="t('pages.presentation.eyebrow')" :title="t('pages.presentation.heroTitle')" :intro="t('pages.presentation.description')" />
    <HomeAboutSection />
    <HomeCtaSection />
  </div>
</template>
