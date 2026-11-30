<script setup lang="ts">
useSeoMeta({ title: 'Expérience & références', description: 'Découvrez les programmations et collaborations de NINO ARANGIO, DJ et producteur house en Loire-Atlantique.' })
const references = [
  { title: 'Les Krapados', place: 'Saint-Lyphard', date: '2026-10-30', dateLabel: '30 octobre 2026', type: 'Programmation · Halloween Party', text: 'DJ set annoncé pour la soirée Halloween du restaurant, entre cocktails, buffet et ambiance festive.', image: 'photo-1470225620780-dba8ba36b745', source: 'https://www.jds.fr/saint-nazaire/manifestations/halloween/halloween-party-1825474_A', sourceLabel: 'Voir la programmation' },
  { title: 'Les Nantais – La Carrière', place: 'Saint-Herblain', date: '2026-09-27', dateLabel: '27 septembre 2026', type: 'Programmation · Guinguette', text: 'DJ set programmé de 16 h à 20 h pour la clôture de saison de la guinguette.', image: 'photo-1602212356541-b9b31ea96a42', source: 'https://www.bigcitynantes.fr/que-faire-a-nantes/week-end-de-cloture-de-la-guinguette-les-nantais/', sourceLabel: 'Voir la programmation' },
  { title: 'KOLLAB – Live @ DB7 Autos', place: 'Guérande', date: '2021', dateLabel: '2021', type: 'Collaboration artistique', text: 'Un DJ set en collaboration avec Chris Da Goya, enregistré dans un lieu insolite.', image: 'photo-1571266028243-d220c6a7edbf', source: 'https://www.youtube.com/watch?v=akdFLWsOG5I', sourceLabel: 'Découvrir le live' }
]
</script>

<template>
  <div>
    <UiPageHero eyebrow="Expérience" title="Des soirées à votre image" intro="Mariages, événements professionnels, clubs, bars et discothèques en France et en Sicile." />
    <section class="section theme-light references" aria-labelledby="references-title">
      <div class="container">
        <header class="references__head">
          <span class="eyebrow">Parcours & collaborations</span>
          <h2 id="references-title" class="display title-lg">Des lieux, des rencontres,<br>des histoires musicales.</h2>
          <p class="lead">Une sélection de programmations publiques et de collaborations artistiques de NINO ARANGIO en Loire-Atlantique.</p>
        </header>
        <div class="references__grid">
          <article v-for="item in references" :key="item.title" class="reference">
            <div class="reference__media">
              <UiPhoto :src="'https://images.unsplash.com/' + item.image" alt="" loading="lazy" fetchpriority="low" sizes="(max-width: 700px) 90vw, (max-width: 1000px) 45vw, 350px" :widths="[320, 480, 720]" />
              <span class="reference__credit">Visuel d’illustration · Unsplash</span>
            </div>
            <div class="reference__body">
              <span class="reference__meta"><time :datetime="item.date">{{ item.dateLabel }}</time> · {{ item.place }}</span>
              <h3 class="display title-md">{{ item.title }}</h3>
              <p class="reference__type">{{ item.type }}</p>
              <p class="reference__text">{{ item.text }}</p>
              <a :href="item.source" target="_blank" rel="noopener noreferrer" class="reference__link">{{ item.sourceLabel }} <span class="sr-only"> : {{ item.title }} (nouvel onglet)</span><UiArrowIcon /></a>
            </div>
          </article>
        </div>
      </div>
    </section>
    <HomeExperienceSection />
    <HomeCtaSection />
  </div>
</template>

<style scoped>
.references__head { display:grid; gap:18px; margin-bottom:clamp(32px,5vw,64px); }
.references__head .lead { margin:0; }
.references__grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:clamp(20px,3vw,40px); }
.reference { min-width:0; display:flex; flex-direction:column; border-bottom:1px solid var(--line); }
.reference__media { position:relative; aspect-ratio:4/3; overflow:hidden; background:var(--sand); }
.reference__media :deep(img) { width:100%; height:100%; object-fit:cover; filter:grayscale(1); }
.reference__credit { position:absolute; bottom:0; right:0; background:#151515; color:#fff; padding:4px 8px; font-size:.65rem; }
.reference__body { display:flex; flex-direction:column; align-items:flex-start; gap:12px; padding:24px 0; flex:1; }
.reference__meta { font-size:.8rem; color:var(--muted); }
.reference__type { font-size:.8rem; font-weight:500; color:var(--text); margin:0; }
.reference__text { color:var(--muted); margin:0; }
.reference__link { display:inline-flex; align-items:center; gap:12px; margin-top:auto; padding:10px 0; text-decoration:underline; text-underline-offset:4px; font-size:.85rem; color:var(--text); }
@media(max-width:1000px){.references__grid{grid-template-columns:repeat(2,minmax(0,1fr));}}
@media(max-width:700px){.references__grid{grid-template-columns:minmax(0,1fr);}}
</style>
