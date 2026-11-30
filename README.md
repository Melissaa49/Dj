# Site DJ M. — Mariages & Événements Privés

Site vitrine premium pour DJ, en **Nuxt 4** (Nuxt SEO, Nuxt Image, Lucide), avec formulaire de réservation envoyé par e-mail (Resend).

## Lancer le projet

```bash
npm install
cp .env.example .env   # puis renseigner les clés
npm run dev            # http://localhost:3000
npm run build          # build de production
```

## Structure

```
app/
  app.vue                    → header + pages + footer
  data/site.ts               → TOUTES les infos du DJ (nom, contact, mixes, FAQ…)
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
2. **Photos** dans `public/images/` (mêmes noms de fichiers, format `.webp`) :
   - `hero.webp` → photo du DJ en action (paysage, 2400 px de large idéalement)
   - `portrait.webp` → portrait (vertical 4:5)
   - `crowd.webp` → photo de piste / foule (paysage)
   - `mix-sunset.webp`, `mix-golden.webp`, `mix-midnight.webp` → pochettes des mixes (carré)
   Les visuels actuels sont des ambiances provisoires.
3. **Mixes** dans `public/audio/` : `sunset-vibes.mp3`, `golden-hour.mp3`, `after-midnight.mp3`
   (titres et durées modifiables dans `app/data/site.ts`). Sans fichier, le lecteur affiche « Extrait bientôt disponible ».
4. **Textes** : relire les prestations, le déroulé et la FAQ avec le DJ.
5. **Pages légales** : compléter les champs `[À COMPLÉTER]`.
6. **Variables d'environnement** (Vercel ou `.env`) :
   - `NUXT_RESEND_API_KEY`
   - `NUXT_CONTACT_TO` (adresse qui reçoit les demandes)
   - `NUXT_CONTACT_FROM` (expéditeur sur un domaine vérifié dans Resend)
7. **Image OG** : remplacer `public/og-image.jpg` (1200 × 630) par un visuel avec la vraie photo.
