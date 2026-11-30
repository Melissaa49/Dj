<script setup lang="ts">
import { site } from '~/data/site'

useSeoMeta({
  title: 'DJ & producteur house à Nantes',
  description: site.description,
  ogTitle: `${site.name} | DJ & producteur house à Nantes`,
  ogDescription: site.description
})

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: site.name,
        description: site.description,
        url: site.url,
        jobTitle: 'DJ et producteur de musique',
        sameAs: [site.instagram, site.mixcloud, site.youtube, site.appleMusic]
      })
    }
  ]
})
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
