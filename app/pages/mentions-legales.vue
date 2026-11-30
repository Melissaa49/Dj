<script setup lang="ts">
import { site } from '~/data/site'

useSeoMeta({
  title: 'Mentions légales',
  description: `Mentions légales du site ${site.name}.`,
  robots: 'noindex, follow'
})
</script>

<template>
  <div>
    <UiPageHero eyebrow="Informations" title="Mentions légales" />
    <section class="section">
      <div class="container legal">
        <h2>Éditeur du site</h2>
        <p>
          [À COMPLÉTER : nom et prénom ou raison sociale]<br>
          Statut : [À COMPLÉTER : micro-entreprise, société…]<br>
          SIRET : [À COMPLÉTER]<br>
          Adresse : [À COMPLÉTER]<br>
          E-mail : <a :href="`mailto:${site.email}`">{{ site.email }}</a><br>
          Téléphone : {{ site.phone }}
        </p>
        <p>Directeur de la publication : [À COMPLÉTER]</p>

        <h2>Conception & développement</h2>
        <p>Site créé par <a href="https://www.alerya.fr" target="_blank" rel="noopener">Alerya</a>.</p>

        <h2>Hébergement</h2>
        <p>[À COMPLÉTER : nom, adresse et contact de l'hébergeur, par exemple Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis]</p>

        <h2>Propriété intellectuelle</h2>
        <p>
          L'ensemble des contenus de ce site (textes, photographies, vidéos, extraits musicaux, logo) est la propriété
          exclusive de {{ site.name }} ou de leurs auteurs respectifs. Toute reproduction, même partielle, est interdite
          sans autorisation préalable.
        </p>

        <h2>Données personnelles</h2>
        <p>
          Les informations transmises via le formulaire de contact sont traitées conformément à notre
          <NuxtLink to="/politique-confidentialite">politique de confidentialité</NuxtLink>.
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.legal {
  max-width: 820px;
  color: var(--muted);
}

.legal h2 {
  margin: 48px 0 14px;
  font-family: var(--font-display);
  font-style: italic;
  font-weight: 400;
  font-size: 1.8rem;
  color: var(--cream);
}

.legal h2:first-child {
  margin-top: 0;
}

.legal p,
.legal li {
  margin: 0 0 12px;
}

.legal a {
  color: var(--gold);
  text-decoration: underline;
  text-underline-offset: 3px;
}
</style>
