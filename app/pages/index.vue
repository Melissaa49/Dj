<script setup lang="ts">
import { site } from '~/data/site'

const { t } = useI18n()
const content = useContent()

useSeoMeta({
  title: () => t('pages.home.title'),
  description: () => content.value.description,
  ogTitle: () => `${site.name} | ${t('pages.home.title')}`,
  ogDescription: () => content.value.description
})

useHead(() => ({
  script: [
    {
      key: 'person-schema',
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: site.name,
        description: content.value.description,
        url: site.url,
        jobTitle: content.value.jobTitle,
        sameAs: [site.instagram, site.mixcloud, site.youtube, site.appleMusic, site.soundcloud]
      })
    }
  ]
}))
</script>

<template>
  <div>
    <HomeHeroSection />
    <HomeAboutSection />
    <HomeExperienceSection />
    <HomeMixesSection />
    <HomeFaqSection />
    <HomeCtaSection />
  </div>
</template>
