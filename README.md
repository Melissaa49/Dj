# Site DJ Nino — Clubs, Soirées & Événements Privés

Site vitrine premium pour DJ, en **Nuxt 4** (Nuxt SEO, Nuxt Image, Lucide), avec formulaire de réservation envoyé par e-mail (Resend).

## Lancer le projet

```bash
npm install
cp .env.example .env   # puis renseigner les clés
npm run dev            # http://localhost:3000
npm run build          # build de production
```

## Langues (FR / EN / IT)

Le site est traduit en **français** (par défaut, `/`), **anglais** (`/en/…`) et **italien** (`/it/…`) avec `@nuxtjs/i18n`.

- Textes d'interface (menus, boutons, titres, formulaire, SEO) : `i18n/locales/fr.json`, `en.json`, `it.json`
- Contenus (prestations, déroulé, FAQ, références, types d'événement, alt des photos) : `app/data/content/fr.ts`, `en.ts`, `it.ts`
- Pages légales : un bloc par langue directement dans `app/pages/mentions-legales.vue` et `politique-confidentialite.vue`
- Sélecteur de langue : `app/components/layout/LangSwitcher.vue` (header + menu mobile)
- Les visiteurs arrivant sur `/` sont redirigés vers leur langue de navigateur (cookie `nino_lang`).
- SEO : `lang`, balises `hreflang` + `x-default`, `og:locale` et sitemap par langue générés automatiquement.
- Les demandes du formulaire arrivent toujours en français, avec la langue du visiteur indiquée dans l'e-mail.

Pour modifier un texte, le changer dans les **3 fichiers** de la langue concernée (même clé / même ordre).

## Structure

```
app/
  app.vue                    → header + pages + footer
  data/site.ts               → infos fixes du DJ (nom, contact, liens, photos, mixes)
  data/content/              → contenus traduits (fr.ts, en.ts, it.ts)
i18n/locales/                → textes d'interface traduits (fr.json, en.json, it.json)
  assets/css/main.css        → design system (couleurs, typo, boutons, formulaires)
  components/layout/         → AppHeader, AppFooter
  components/home/           → sections de l'accueil (Hero, About, Experience, Mixes, FAQ, CTA)
  components/ui/             → PageHero, ArrowIcon
  pages/                     → accueil, contact, mentions légales, confidentialité
  plugins/reveal.ts          → apparition des éléments au scroll (v-reveal)
server/api/contact.post.ts   → envoi du formulaire via Resend
public/                      → images, audio, favicons, manifest, robots, image OG
```

## À faire avant la mise en ligne

1. **Infos du DJ** dans `app/data/site.ts` : nom de scène, nom de domaine, e-mail, téléphone, zone, Instagram, SoundCloud.
2. **Photos** : le site utilise pour l'instant des photos libres d'Unsplash (licence gratuite, usage commercial autorisé),
   chargées depuis leur CDN. Pour mettre les vraies photos du DJ : les déposer dans `public/images/`
   (format `.webp`), puis remplacer l'adresse correspondante dans `photos` (`app/data/site.ts`) par `/images/nom.webp`.
3. **Mixes** dans `public/audio/` : `sunset-vibes.mp3`, `golden-hour.mp3`, `after-midnight.mp3`
   (titres et durées modifiables dans `app/data/site.ts`). Sans fichier, le lecteur affiche « Extrait bientôt disponible ».
4. **Textes** : relire les prestations, le déroulé et la FAQ avec le DJ.
5. **Pages légales** : compléter les champs `[À COMPLÉTER]`.
6. **Variables d'environnement** (Vercel ou `.env`) :
   - `NUXT_RESEND_API_KEY`
   - `NUXT_CONTACT_TO` (adresse qui reçoit les demandes)
   - `NUXT_CONTACT_FROM` (expéditeur sur un domaine vérifié dans Resend)
7. **Image OG** : remplacer `public/og-image.jpg` (1200 × 630) par un visuel avec la vraie photo.
