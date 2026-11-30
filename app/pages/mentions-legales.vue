<script setup lang="ts">
import { site } from '~/data/site'

const { t, locale } = useI18n()
const localePath = useLocalePath()

useSeoMeta({
  title: () => t('pages.legal.title'),
  description: () => t('pages.legal.description', { name: site.name }),
  robots: 'noindex, follow'
})
</script>

<template>
  <div>
    <UiPageHero :eyebrow="t('pages.legal.eyebrow')" :title="t('pages.legal.title')" />
    <section class="section">
      <!-- ───────── FRANÇAIS ───────── -->
      <div v-if="locale === 'fr'" class="container legal">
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
          <NuxtLink :to="localePath('/politique-confidentialite')">politique de confidentialité</NuxtLink>.
        </p>
      </div>

      <!-- ───────── ENGLISH ───────── -->
      <div v-else-if="locale === 'en'" class="container legal">
        <h2>Website publisher</h2>
        <p>
          [À COMPLÉTER : nom et prénom ou raison sociale]<br>
          Legal status: [À COMPLÉTER]<br>
          SIRET number: [À COMPLÉTER]<br>
          Address: [À COMPLÉTER]<br>
          Email: <a :href="`mailto:${site.email}`">{{ site.email }}</a><br>
          Phone: {{ site.phone }}
        </p>
        <p>Publication director: [À COMPLÉTER]</p>

        <h2>Design & development</h2>
        <p>Website by <a href="https://www.alerya.fr" target="_blank" rel="noopener">Alerya</a>.</p>

        <h2>Hosting</h2>
        <p>[À COMPLÉTER : hosting provider name, address and contact, e.g. Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA]</p>

        <h2>Intellectual property</h2>
        <p>
          All content on this website (texts, photographs, videos, music excerpts, logo) is the exclusive property of
          {{ site.name }} or of their respective authors. Any reproduction, even partial, is prohibited without prior
          permission.
        </p>

        <h2>Personal data</h2>
        <p>
          Information submitted through the contact form is processed in accordance with our
          <NuxtLink :to="localePath('/politique-confidentialite')">privacy policy</NuxtLink>.
        </p>

        <p><em>This translation is provided for information purposes; the French version prevails.</em></p>
      </div>

      <!-- ───────── ITALIANO ───────── -->
      <div v-else class="container legal">
        <h2>Editore del sito</h2>
        <p>
          [À COMPLÉTER : nom et prénom ou raison sociale]<br>
          Forma giuridica: [À COMPLÉTER]<br>
          Numero SIRET: [À COMPLÉTER]<br>
          Indirizzo: [À COMPLÉTER]<br>
          E-mail: <a :href="`mailto:${site.email}`">{{ site.email }}</a><br>
          Telefono: {{ site.phone }}
        </p>
        <p>Direttore della pubblicazione: [À COMPLÉTER]</p>

        <h2>Progettazione & sviluppo</h2>
        <p>Sito realizzato da <a href="https://www.alerya.fr" target="_blank" rel="noopener">Alerya</a>.</p>

        <h2>Hosting</h2>
        <p>[À COMPLÉTER : nome, indirizzo e contatto del fornitore di hosting, ad esempio Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA]</p>

        <h2>Proprietà intellettuale</h2>
        <p>
          Tutti i contenuti di questo sito (testi, fotografie, video, estratti musicali, logo) sono di proprietà
          esclusiva di {{ site.name }} o dei rispettivi autori. È vietata qualsiasi riproduzione, anche parziale, senza
          autorizzazione preventiva.
        </p>

        <h2>Dati personali</h2>
        <p>
          Le informazioni trasmesse tramite il modulo di contatto sono trattate in conformità con la nostra
          <NuxtLink :to="localePath('/politique-confidentialite')">informativa sulla privacy</NuxtLink>.
        </p>

        <p><em>Questa traduzione è fornita a titolo informativo; fa fede la versione francese.</em></p>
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
