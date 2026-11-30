<script setup lang="ts">
import { site } from '~/data/site'

useSeoMeta({
  title: 'DJ club, soirées & événements privés',
  description: site.description,
  ogTitle: `${site.name} | DJ club, soirées & événements privés`,
  ogDescription: site.description
})

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'EntertainmentBusiness',
        name: site.name,
        description: site.description,
        url: site.url,
        email: site.email,
        telephone: site.phoneHref,
        image: `${site.url}/og-image.jpg`,
        areaServed: ['FR', 'ES'],
        sameAs: [site.instagram, site.soundcloud]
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
