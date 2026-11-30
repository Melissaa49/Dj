<script setup lang="ts">
import { navLinks, site } from '~/data/site'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="footer__inner container">
      <div class="footer__brand">
        <NuxtLink to="/" class="footer__logo display">{{ site.name }}</NuxtLink>
        <p class="footer__tagline">{{ site.tagline }}</p>
        <p class="signature" aria-hidden="true">{{ site.signature }}</p>
      </div>

      <nav class="footer__col" aria-label="Pied de page">
        <span class="eyebrow">Navigation</span>
        <NuxtLink v-for="link in navLinks" :key="link.to" :to="link.to">{{ link.label }}</NuxtLink>
      </nav>

      <div class="footer__col">
        <span class="eyebrow">Contact</span>
        <a :href="`mailto:${site.email}`">{{ site.email }}</a>
        <a :href="`tel:${site.phoneHref}`">{{ site.phone }}</a>
        <span>{{ site.zone }}</span>
        <div class="footer__social">
          <a :href="site.instagram" target="_blank" rel="noopener" aria-label="Instagram">Instagram</a>
          <a :href="site.soundcloud" target="_blank" rel="noopener" aria-label="SoundCloud">SoundCloud</a>
        </div>
      </div>
    </div>

    <div class="footer__bottom container">
      <span>© {{ year }} {{ site.name }} — Tous droits réservés</span>
      <div class="footer__legal">
        <NuxtLink to="/mentions-legales">Mentions légales</NuxtLink>
        <NuxtLink to="/politique-confidentialite">Confidentialité</NuxtLink>
        <a href="https://www.alerya.fr" target="_blank" rel="noopener">Site créé par Alerya</a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  border-top: 1px solid var(--line-soft);
  background: var(--bg);
  padding-top: clamp(64px, 8vw, 100px);
}

.footer__inner {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr;
  gap: 48px;
  padding-bottom: 64px;
}

.footer__logo {
  font-size: 2.6rem;
  font-style: normal;
}

.footer__tagline {
  margin: 10px 0 18px;
  font-size: 0.7rem;
  letter-spacing: 0.34em;
  text-transform: uppercase;
  color: var(--muted);
  max-width: 30ch;
}

.footer__col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  font-size: 0.95rem;
  color: var(--muted);
}

.footer__col .eyebrow {
  margin-bottom: 6px;
}

.footer__col a {
  transition: color 0.3s;
}

.footer__col a:hover {
  color: var(--gold-light);
}

.footer__social {
  display: flex;
  gap: 20px;
  margin-top: 8px;
  font-size: 0.7rem;
  letter-spacing: 0.24em;
  text-transform: uppercase;
}

.footer__bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 16px;
  padding-block: 28px;
  border-top: 1px solid var(--line-soft);
  font-size: 0.78rem;
  color: rgba(178, 165, 148, 0.8);
}

.footer__legal {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.footer__legal a:hover {
  color: var(--gold-light);
}

@media (max-width: 860px) {
  .footer__inner {
    grid-template-columns: 1fr 1fr;
  }

  .footer__brand {
    grid-column: 1 / -1;
  }
}

@media (max-width: 520px) {
  .footer__inner {
    grid-template-columns: 1fr;
  }
}
</style>
